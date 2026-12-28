<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/GeoIpService.php';
require_once __DIR__ . '/../services/SecurityService.php';

class DashboardController
{
    public static function trackPublicEvent(PDO $pdo): void
    {
        $body = getJsonBody();
        $path = substr(trim((string) ($body['path'] ?? '/')), 0, 250);
        $referrer = substr(trim((string) ($body['referrer'] ?? '')), 0, 500);
        $utmSource = substr(trim((string) ($body['utm_source'] ?? '')), 0, 120);
        $utmMedium = substr(trim((string) ($body['utm_medium'] ?? '')), 0, 120);
        $utmCampaign = substr(trim((string) ($body['utm_campaign'] ?? '')), 0, 120);
        $eventType = preg_replace('/[^a-z0-9_-]/i', '', (string) ($body['event_type'] ?? 'pageview')) ?: 'pageview';

        // Skip tracking admin routes
        if (str_starts_with($path, '/admin')) {
            jsonResponse(['ok' => true]);
        }

        $ip = GeoIpService::getClientIp();
        $loc = GeoIpService::detectLocation($ip);
        $ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
        $device = GeoIpService::detectDevice($ua);
        $source = GeoIpService::classifyTrafficSource($referrer, $utmSource, $utmMedium);
        $sessionHash = hash('sha256', SecurityService::hashIp($ip) . '|' . date('Y-m-d'));

        $pdo->prepare(
            'INSERT INTO analytics_events (
                event_type, path, referrer, traffic_source, utm_source, utm_medium, utm_campaign,
                country, country_code, device_category, session_hash
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        )->execute([
            $eventType,
            $path,
            $referrer,
            $source,
            $utmSource,
            $utmMedium,
            $utmCampaign,
            $loc['country'],
            $loc['country_code'],
            $device,
            $sessionHash,
        ]);

        jsonResponse(['ok' => true]);
    }

    public static function overview(PDO $pdo): void
    {
        requireAuth($pdo, 'dashboard.view');

        $range = $_GET['range'] ?? 'monthly';
        $days = match ($range) {
            'daily' => 1,
            'weekly' => 7,
            'yearly' => 365,
            default => 30,
        };
        $cutoff = date('Y-m-d H:i:s', time() - ($days * 86400));

        $totalLeads = (int) $pdo->query('SELECT COUNT(*) FROM leads')->fetchColumn();
        $newLeads = (int) $pdo->query("SELECT COUNT(*) FROM leads WHERE status = 'New'")->fetchColumn();
        $convertedLeads = (int) $pdo->query("SELECT COUNT(*) FROM leads WHERE status = 'Converted'")->fetchColumn();
        $pendingLeads = (int) $pdo->query("SELECT COUNT(*) FROM leads WHERE status IN ('New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation')")->fetchColumn();
        $publishedProjects = (int) $pdo->query("SELECT COUNT(*) FROM projects WHERE status = 'published'")->fetchColumn();

        $totalVisitors = (int) $pdo->query("SELECT COUNT(DISTINCT session_hash) FROM analytics_events WHERE event_type = 'pageview'")->fetchColumn();
        $todayVisitors = (int) $pdo->query("SELECT COUNT(DISTINCT session_hash) FROM analytics_events WHERE event_type = 'pageview' AND date(created_at) = date('now')")->fetchColumn();
        $monthlyVisitors = (int) $pdo->query("SELECT COUNT(DISTINCT session_hash) FROM analytics_events WHERE event_type = 'pageview' AND created_at >= datetime('now', '-30 days')")->fetchColumn();

        $uvStmt = $pdo->prepare("SELECT COUNT(DISTINCT session_hash) FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?");
        $uvStmt->execute([$cutoff]);
        $uniqueVisitors = (int) $uvStmt->fetchColumn();

        $pvStmt = $pdo->prepare("SELECT COUNT(*) FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ?");
        $pvStmt->execute([$cutoff]);
        $totalPageViews = (int) $pvStmt->fetchColumn();

        $conversionRate = $totalLeads > 0 ? round(($convertedLeads / $totalLeads) * 100, 1) : 0.0;

        // Lead conversion funnel
        $funnelRows = $pdo->query("SELECT status, COUNT(*) AS count FROM leads GROUP BY status")->fetchAll(PDO::FETCH_KEY_PAIR);
        $funnel = [];
        foreach (['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Converted'] as $stage) {
            $funnel[] = ['stage' => $stage, 'count' => (int) ($funnelRows[$stage] ?? 0)];
        }

        // Top-performing services by lead count
        $topServices = $pdo->query(
            "SELECT requested_service AS service, COUNT(*) AS count
             FROM leads
             GROUP BY requested_service
             ORDER BY count DESC
             LIMIT 6"
        )->fetchAll();

        // Lead trend & Traffic trend grouped by date
        $groupFormat = $days >= 365 ? '%Y-%m' : '%Y-%m-%d';
        $leadTrendStmt = $pdo->prepare(
            "SELECT strftime(?, created_at) AS period, COUNT(*) AS leads
             FROM leads
             WHERE created_at >= ?
             GROUP BY period
             ORDER BY period ASC"
        );
        $leadTrendStmt->execute([$groupFormat, $cutoff]);
        $leadTrend = $leadTrendStmt->fetchAll();

        $trafficTrendStmt = $pdo->prepare(
            "SELECT strftime(?, created_at) AS period,
                    COUNT(*) AS pageviews,
                    COUNT(DISTINCT session_hash) AS visitors
             FROM analytics_events
             WHERE event_type = 'pageview' AND created_at >= ?
             GROUP BY period
             ORDER BY period ASC"
        );
        $trafficTrendStmt->execute([$groupFormat, $cutoff]);
        $trafficTrend = $trafficTrendStmt->fetchAll();

        // Visitors by IP country
        $visCountryStmt = $pdo->prepare(
            "SELECT country, country_code, COUNT(*) AS pageviews, COUNT(DISTINCT session_hash) AS visitors
             FROM analytics_events
             WHERE event_type = 'pageview' AND created_at >= ?
             GROUP BY country, country_code
             ORDER BY visitors DESC"
        );
        $visCountryStmt->execute([$cutoff]);
        $visitorsByCountry = $visCountryStmt->fetchAll();

        // Most visited pages
        $pagesStmt = $pdo->prepare(
            "SELECT path, COUNT(*) AS pageviews, COUNT(DISTINCT session_hash) AS visitors
             FROM analytics_events
             WHERE event_type = 'pageview' AND created_at >= ?
             GROUP BY path
             ORDER BY pageviews DESC
             LIMIT 10"
        );
        $pagesStmt->execute([$cutoff]);
        $mostVisitedPages = $pagesStmt->fetchAll();

        // Leads by IP country & Phone country
        $leadsByCountry = $pdo->query(
            "SELECT COALESCE(NULLIF(ip_country, ''), country) AS country,
                    COALESCE(NULLIF(ip_country_code, ''), country_code) AS country_code,
                    COUNT(*) AS count
             FROM leads
             GROUP BY 1, 2
             ORDER BY count DESC"
        )->fetchAll();

        $leadsByPhoneCountry = $pdo->query(
            "SELECT COALESCE(NULLIF(phone_country_name, ''), 'Unknown') AS country,
                    COALESCE(NULLIF(phone_iso_code, ''), 'XX') AS country_code,
                    COUNT(*) AS count
             FROM leads
             GROUP BY 1, 2
             ORDER BY count DESC"
        )->fetchAll();

        // Acquisition sources (analytics + fallback from leads)
        $sourcesStmt = $pdo->prepare(
            "SELECT traffic_source AS source, COUNT(*) AS count
             FROM analytics_events
             WHERE created_at >= ?
             GROUP BY traffic_source
             ORDER BY count DESC"
        );
        $sourcesStmt->execute([$cutoff]);
        $sources = $sourcesStmt->fetchAll();

        // Device breakdown
        $devicesStmt = $pdo->prepare(
            "SELECT device_category AS device, COUNT(*) AS count
             FROM analytics_events
             WHERE created_at >= ?
             GROUP BY device_category
             ORDER BY count DESC"
        );
        $devicesStmt->execute([$cutoff]);
        $devices = $devicesStmt->fetchAll();

        $recentLeads = $pdo->query(
            'SELECT id, full_name, email, phone, phone_country_name, phone_iso_code, ip_country, ip_country_code, requested_service, country, country_code, status, created_at
             FROM leads ORDER BY created_at DESC LIMIT 6'
        )->fetchAll();

        $recentProjects = $pdo->query(
            'SELECT id, title, card_title, slug, category_name, status, cover_image, show_on_homepage, created_at
             FROM projects ORDER BY created_at DESC LIMIT 5'
        )->fetchAll();

        $recentActivity = $pdo->query(
            'SELECT id, user_email, action, entity_type, details, created_at
             FROM audit_logs ORDER BY created_at DESC LIMIT 8'
        )->fetchAll();

        jsonResponse([
            'range' => $range,
            'stats' => [
                'totalLeads' => $totalLeads,
                'newLeads' => $newLeads,
                'convertedLeads' => $convertedLeads,
                'pendingLeads' => $pendingLeads,
                'publishedProjects' => $publishedProjects,
                'totalVisitors' => $totalVisitors,
                'todayVisitors' => $todayVisitors,
                'monthlyVisitors' => $monthlyVisitors,
                'uniqueVisitors' => $uniqueVisitors,
                'totalPageViews' => $totalPageViews,
                'conversionRate' => $conversionRate,
            ],
            'funnel' => $funnel,
            'topServices' => $topServices,
            'leadTrend' => $leadTrend,
            'trafficTrend' => $trafficTrend,
            'visitorsByCountry' => $visitorsByCountry,
            'leadsByCountry' => $leadsByCountry,
            'leadsByPhoneCountry' => $leadsByPhoneCountry,
            'mostVisitedPages' => $mostVisitedPages,
            'sources' => $sources,
            'devices' => $devices,
            'recentLeads' => $recentLeads,
            'recentProjects' => $recentProjects,
            'recentActivity' => $recentActivity,
        ]);
    }
}
