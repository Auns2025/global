<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/SecurityService.php';

class SeoController
{
    public static function index(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $rows = $pdo->query('SELECT * FROM seo_settings ORDER BY entity_type ASC, slug ASC')->fetchAll();
        jsonResponse(['seo' => $rows]);
    }

    public static function save(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'seo.manage');
        $body = getJsonBody();
        $id = isset($body['id']) ? (int) $body['id'] : 0;
        $entityType = trim((string) ($body['entity_type'] ?? 'page'));
        $slug = '/' . ltrim(trim((string) ($body['slug'] ?? '/')), '/');
        if ($slug === '//') $slug = '/';
        $entityKey = trim((string) ($body['entity_key'] ?? $slug));
        $metaTitle = trim((string) ($body['meta_title'] ?? ''));

        if ($metaTitle === '') {
            jsonResponse(['error' => 'Meta title is required'], 422);
        }

        $metaDesc = trim((string) ($body['meta_description'] ?? ''));
        $canonical = trim((string) ($body['canonical_url'] ?? ''));
        $ogTitle = trim((string) ($body['og_title'] ?? $metaTitle));
        $ogDesc = trim((string) ($body['og_description'] ?? $metaDesc));
        $ogImage = trim((string) ($body['og_image'] ?? ''));
        $imgAlt = trim((string) ($body['image_alt'] ?? ''));
        $robots = trim((string) ($body['robots'] ?? 'index, follow'));
        $schemaJson = is_array($body['schema_json'] ?? null) ? json_encode($body['schema_json']) : ($body['schema_json'] ?? '{}');

        if ($id > 0) {
            $pdo->prepare(
                "UPDATE seo_settings SET entity_type = ?, entity_key = ?, meta_title = ?, meta_description = ?, slug = ?,
                 canonical_url = ?, og_title = ?, og_description = ?, og_image = ?, image_alt = ?, robots = ?, schema_json = ?,
                 updated_at = datetime('now') WHERE id = ?"
            )->execute([$entityType, $entityKey, $metaTitle, $metaDesc, $slug, $canonical, $ogTitle, $ogDesc, $ogImage, $imgAlt, $robots, $schemaJson, $id]);
        } else {
            $pdo->prepare(
                "INSERT INTO seo_settings (entity_type, entity_key, meta_title, meta_description, slug, canonical_url, og_title, og_description, og_image, image_alt, robots, schema_json)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                 ON CONFLICT(entity_key) DO UPDATE SET
                   meta_title = excluded.meta_title, meta_description = excluded.meta_description, slug = excluded.slug,
                   canonical_url = excluded.canonical_url, og_title = excluded.og_title, og_description = excluded.og_description,
                   og_image = excluded.og_image, image_alt = excluded.image_alt, robots = excluded.robots,
                   schema_json = excluded.schema_json, updated_at = datetime('now')"
            )->execute([$entityType, $entityKey, $metaTitle, $metaDesc, $slug, $canonical, $ogTitle, $ogDesc, $ogImage, $imgAlt, $robots, $schemaJson]);
        }

        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'seo_saved', 'seo', $entityKey, $metaTitle);
        self::index($pdo);
    }

    public static function sitemapXml(PDO $pdo): never
    {
        $scheme = isHttpsRequest() ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? 'optimizersglobal.com';
        $base = "{$scheme}://{$host}";

        $urls = [];
        $seoPages = $pdo->query("SELECT slug, robots, updated_at FROM seo_settings WHERE robots NOT LIKE '%noindex%' ORDER BY slug ASC")->fetchAll();
        foreach ($seoPages as $sp) {
            $urls[$sp['slug']] = substr((string) $sp['updated_at'], 0, 10);
        }

        $projects = $pdo->query("SELECT slug, updated_at FROM projects WHERE status = 'published' ORDER BY sort_order ASC")->fetchAll();
        foreach ($projects as $pr) {
            $urls['/projects/' . $pr['slug']] = substr((string) $pr['updated_at'], 0, 10);
        }

        header('Content-Type: application/xml; charset=utf-8');
        echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        foreach ($urls as $path => $lastmod) {
            $loc = htmlspecialchars($base . $path, ENT_XML1, 'UTF-8');
            $mod = htmlspecialchars($lastmod ?: date('Y-m-d'), ENT_XML1, 'UTF-8');
            echo "  <url>\n    <loc>{$loc}</loc>\n    <lastmod>{$mod}</lastmod>\n  </url>\n";
        }
        echo '</urlset>';
        exit;
    }

    public static function robotsTxt(): never
    {
        $scheme = isHttpsRequest() ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? 'optimizersglobal.com';
        header('Content-Type: text/plain; charset=utf-8');
        echo "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: {$scheme}://{$host}/api/public/sitemap.xml\n";
        exit;
    }
}
