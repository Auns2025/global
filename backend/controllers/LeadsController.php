<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/GeoIpService.php';
require_once __DIR__ . '/../services/PhoneService.php';
require_once __DIR__ . '/../services/SecurityService.php';

class LeadsController
{
    public const PIPELINE_STAGES = [
        'New',
        'Contacted',
        'Qualified',
        'Proposal Sent',
        'Negotiation',
        'Converted',
        'Lost',
    ];

    public static function submitPublic(PDO $pdo): void
    {
        $body = getJsonBody();
        $fullName = trim((string) ($body['full_name'] ?? $body['name'] ?? ''));
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $phone = trim((string) ($body['phone'] ?? ''));
        $company = trim((string) ($body['company_name'] ?? $body['company'] ?? ''));
        $service = trim((string) ($body['requested_service'] ?? $body['service'] ?? 'General Consultation'));
        $budget = trim((string) ($body['budget'] ?? ''));
        $message = trim((string) ($body['message'] ?? ''));
        $landingPage = substr(trim((string) ($body['landing_page'] ?? '/')), 0, 250);
        $formSource = substr(trim((string) ($body['form_source'] ?? 'website')), 0, 80);
        $referrer = substr(trim((string) ($body['referrer'] ?? '')), 0, 500);
        $utmSource = substr(trim((string) ($body['utm_source'] ?? '')), 0, 120);
        $utmMedium = substr(trim((string) ($body['utm_medium'] ?? '')), 0, 120);
        $utmCampaign = substr(trim((string) ($body['utm_campaign'] ?? '')), 0, 120);

        if (strlen($fullName) < 2) {
            jsonResponse(['error' => 'Please enter your full name.'], 422);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            jsonResponse(['error' => 'Please enter a valid email address.'], 422);
        }
        $parsedPhone = PhoneService::parse(
            $phone,
            isset($body['phone_iso_code']) ? (string) $body['phone_iso_code'] : null,
            isset($body['phone_country_code']) ? (string) $body['phone_country_code'] : null
        );
        if (!$parsedPhone['valid']) {
            jsonResponse(['error' => 'Please enter a valid international phone or WhatsApp number.'], 422);
        }

        $ip = GeoIpService::getClientIp();
        $loc = GeoIpService::detectLocation($ip);
        $ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
        $device = GeoIpService::detectDevice($ua);
        $trafficSource = GeoIpService::classifyTrafficSource($referrer, $utmSource, $utmMedium);

        // Duplicate detection (same email within 24 hours or matching email)
        $dupStmt = $pdo->prepare('SELECT id FROM leads WHERE email = ? LIMIT 1');
        $dupStmt->execute([$email]);
        $isDuplicate = $dupStmt->fetchColumn() ? 1 : 0;

        $stmt = $pdo->prepare(
            'INSERT INTO leads (
                full_name, email, phone, phone_original, phone_e164, phone_country_code,
                phone_country_name, phone_iso_code, company_name, requested_service, budget, message,
                landing_page, form_source, country, country_code, ip_country, ip_country_code,
                country_detection_source, region, traffic_source, referrer, utm_source, utm_medium,
                utm_campaign, device_category, status, is_duplicate
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $fullName,
            $email,
            $parsedPhone['e164'] ?: $phone,
            $parsedPhone['original'],
            $parsedPhone['e164'],
            $parsedPhone['country_code'],
            $parsedPhone['country_name'],
            $parsedPhone['iso_code'],
            $company,
            $service,
            $budget,
            $message,
            $landingPage,
            $formSource,
            $loc['country'],
            $loc['country_code'],
            $loc['country'],
            $loc['country_code'],
            $parsedPhone['source'],
            $loc['region'],
            $trafficSource,
            $referrer,
            $utmSource,
            $utmMedium,
            $utmCampaign,
            $device,
            'New',
            $isDuplicate,
        ]);
        $leadId = (int) $pdo->lastInsertId();

        $pdo->prepare('INSERT INTO lead_activity (lead_id, action, details) VALUES (?, ?, ?)')
            ->execute([$leadId, 'lead_created', "Captured via {$formSource} from {$loc['country']}"]);

        // Admin notification bell entry
        $pdo->prepare('INSERT INTO notifications (type, title, message, link) VALUES (?, ?, ?, ?)')
            ->execute([
                'lead',
                'New Lead Received',
                "{$fullName} inquired about {$service} ({$loc['country']}).",
                '/admin/leads',
            ]);

        // Optional Hostinger email notification
        $wsStmt = $pdo->query("SELECT setting_key, setting_value FROM website_settings WHERE setting_key IN ('email_notifications_enabled', 'notification_email')");
        $ws = $wsStmt->fetchAll(PDO::FETCH_KEY_PAIR);
        if (($ws['email_notifications_enabled'] ?? '0') === '1' && !empty($ws['notification_email'])) {
            $subject = "New Lead: {$fullName} ({$service})";
            $bodyText = "Name: {$fullName}\nEmail: {$email}\nPhone: {$phone}\nService: {$service}\nBudget: {$budget}\nCountry: {$loc['country']}\nSource: {$trafficSource}\nMessage:\n{$message}";
            @mail($ws['notification_email'], $subject, $bodyText);
        }

        jsonResponse([
            'success' => true,
            'leadId' => $leadId,
            'message' => 'Thank you. Your inquiry has been received by our team.',
        ], 201);
    }

    public static function index(PDO $pdo): void
    {
        requireAuth($pdo, 'leads.view');

        $where = ['1=1'];
        $params = [];

        if (!empty($_GET['search'])) {
            $q = '%' . trim((string) $_GET['search']) . '%';
            $where[] = '(l.full_name LIKE ? OR l.email LIKE ? OR l.phone LIKE ? OR l.company_name LIKE ?)';
            array_push($params, $q, $q, $q, $q);
        }
        if (!empty($_GET['status'])) {
            $where[] = 'l.status = ?';
            $params[] = (string) $_GET['status'];
        }
        if (!empty($_GET['country'])) {
            $where[] = '(l.phone_country_name = ? OR l.ip_country = ? OR l.country = ?)';
            $cVal = (string) $_GET['country'];
            array_push($params, $cVal, $cVal, $cVal);
        }
        if (!empty($_GET['phone_country'])) {
            $where[] = 'l.phone_country_name = ?';
            $params[] = (string) $_GET['phone_country'];
        }
        if (!empty($_GET['ip_country'])) {
            $where[] = '(l.ip_country = ? OR l.country = ?)';
            $cVal = (string) $_GET['ip_country'];
            array_push($params, $cVal, $cVal);
        }
        if (!empty($_GET['service'])) {
            $where[] = 'l.requested_service = ?';
            $params[] = (string) $_GET['service'];
        }
        if (!empty($_GET['from'])) {
            $where[] = 'date(l.created_at) >= ?';
            $params[] = (string) $_GET['from'];
        }
        if (!empty($_GET['to'])) {
            $where[] = 'date(l.created_at) <= ?';
            $params[] = (string) $_GET['to'];
        }

        $sql = 'SELECT l.*, u.full_name AS assigned_name
                FROM leads l
                LEFT JOIN users u ON u.id = l.assigned_user_id
                WHERE ' . implode(' AND ', $where) . '
                ORDER BY l.created_at DESC';
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $leads = $stmt->fetchAll();

        $phoneCountries = $pdo->query("SELECT DISTINCT phone_country_name FROM leads WHERE phone_country_name != '' ORDER BY phone_country_name ASC")->fetchAll(PDO::FETCH_COLUMN);
        $ipCountries = $pdo->query("SELECT DISTINCT COALESCE(NULLIF(ip_country, ''), country) AS c FROM leads ORDER BY c ASC")->fetchAll(PDO::FETCH_COLUMN);
        $countries = array_values(array_unique(array_filter(array_merge($phoneCountries, $ipCountries))));
        sort($countries);
        $services = $pdo->query('SELECT DISTINCT requested_service FROM leads ORDER BY requested_service ASC')->fetchAll(PDO::FETCH_COLUMN);
        $team = $pdo->query('SELECT id, full_name, email FROM users WHERE is_active = 1 ORDER BY full_name ASC')->fetchAll();

        jsonResponse([
            'leads' => $leads,
            'stages' => self::PIPELINE_STAGES,
            'filters' => [
                'countries' => $countries,
                'phoneCountries' => $phoneCountries,
                'ipCountries' => $ipCountries,
                'services' => $services,
            ],
            'team' => $team,
        ]);
    }

    public static function show(PDO $pdo, int $id): void
    {
        requireAuth($pdo, 'leads.view');

        $stmt = $pdo->prepare(
            'SELECT l.*, u.full_name AS assigned_name FROM leads l LEFT JOIN users u ON u.id = l.assigned_user_id WHERE l.id = ?'
        );
        $stmt->execute([$id]);
        $lead = $stmt->fetch();
        if (!$lead) {
            jsonResponse(['error' => 'Lead not found'], 404);
        }

        $notesStmt = $pdo->prepare(
            'SELECT n.*, u.full_name AS author_name FROM lead_notes n LEFT JOIN users u ON u.id = n.user_id WHERE n.lead_id = ? ORDER BY n.created_at DESC'
        );
        $notesStmt->execute([$id]);

        $actStmt = $pdo->prepare(
            'SELECT a.*, u.full_name AS actor_name FROM lead_activity a LEFT JOIN users u ON u.id = a.user_id WHERE a.lead_id = ? ORDER BY a.created_at DESC'
        );
        $actStmt->execute([$id]);

        jsonResponse([
            'lead' => $lead,
            'notes' => $notesStmt->fetchAll(),
            'activity' => $actStmt->fetchAll(),
        ]);
    }

    public static function update(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'leads.manage');
        $body = getJsonBody();

        $existing = $pdo->prepare('SELECT * FROM leads WHERE id = ?');
        $existing->execute([$id]);
        $lead = $existing->fetch();
        if (!$lead) {
            jsonResponse(['error' => 'Lead not found'], 404);
        }

        $status = $body['status'] ?? $lead['status'];
        if (!in_array($status, self::PIPELINE_STAGES, true)) {
            jsonResponse(['error' => 'Invalid pipeline stage'], 422);
        }

        $assignedId = array_key_exists('assigned_user_id', $body)
            ? ($body['assigned_user_id'] ? (int) $body['assigned_user_id'] : null)
            : $lead['assigned_user_id'];

        $pdo->prepare("UPDATE leads SET status = ?, assigned_user_id = ?, updated_at = datetime('now') WHERE id = ?")
            ->execute([$status, $assignedId, $id]);

        if ($status !== $lead['status']) {
            $pdo->prepare('INSERT INTO lead_activity (lead_id, user_id, action, details) VALUES (?, ?, ?, ?)')
                ->execute([$id, $session['user_id'], 'status_changed', "Moved from {$lead['status']} to {$status}"]);
        }
        if ($assignedId !== $lead['assigned_user_id']) {
            $pdo->prepare('INSERT INTO lead_activity (lead_id, user_id, action, details) VALUES (?, ?, ?, ?)')
                ->execute([$id, $session['user_id'], 'lead_assigned', 'Updated team assignment']);
        }

        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'lead_updated', 'lead', (string) $id, "Status: {$status}");
        self::show($pdo, $id);
    }

    public static function addNote(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'leads.manage');
        $body = getJsonBody();
        $note = trim((string) ($body['note'] ?? ''));
        if ($note === '') {
            jsonResponse(['error' => 'Note text is required'], 422);
        }

        $pdo->prepare('INSERT INTO lead_notes (lead_id, user_id, note) VALUES (?, ?, ?)')->execute([$id, $session['user_id'], $note]);
        $pdo->prepare('INSERT INTO lead_activity (lead_id, user_id, action, details) VALUES (?, ?, ?, ?)')
            ->execute([$id, $session['user_id'], 'note_added', substr($note, 0, 120)]);

        self::show($pdo, $id);
    }

    public static function destroy(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'leads.manage');
        $pdo->prepare('DELETE FROM leads WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'lead_deleted', 'lead', (string) $id);
        jsonResponse(['success' => true]);
    }

    public static function exportCsv(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'leads.manage', false);
        $rows = $pdo->query('SELECT id, full_name, email, phone, company_name, requested_service, budget, country, traffic_source, device_category, status, created_at FROM leads ORDER BY created_at DESC')->fetchAll();

        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'leads_exported_csv', 'lead', 'all');

        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename="optimizers-leads-' . date('Ymd-His') . '.csv"');
        $out = fopen('php://output', 'w');
        fputcsv($out, ['ID', 'Full Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Country', 'Traffic Source', 'Device', 'Status', 'Created At']);
        foreach ($rows as $r) {
            fputcsv($out, array_values($r));
        }
        fclose($out);
        exit;
    }
}
