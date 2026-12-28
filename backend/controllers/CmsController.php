<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/SecurityService.php';

class CmsController
{
    public static function publicBootstrap(PDO $pdo): void
    {
        $nav = $pdo->query('SELECT * FROM navigation WHERE is_visible = 1 ORDER BY location ASC, sort_order ASC')->fetchAll();
        $settings = $pdo->query('SELECT setting_key, setting_value FROM website_settings')->fetchAll(PDO::FETCH_KEY_PAIR);
        $sections = $pdo->query("SELECT page_slug, section_key, title, subtitle, content_json, is_visible FROM page_sections WHERE status = 'published' ORDER BY sort_order ASC")->fetchAll();
        foreach ($sections as &$s) {
            $s['content'] = json_decode($s['content_json'] ?: '{}', true) ?: [];
            $s['is_visible'] = (int) $s['is_visible'] === 1;
            unset($s['content_json']);
        }
        jsonResponse(['navigation' => $nav, 'settings' => $settings, 'sections' => $sections]);
    }

    // ---- Pages ----
    public static function listPages(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $pages = $pdo->query('SELECT * FROM pages ORDER BY sort_order ASC, id ASC')->fetchAll();
        jsonResponse(['pages' => $pages]);
    }

    private static function normalizePageTarget(string $raw): string
    {
        $val = trim($raw);
        if ($val === '') return '';
        if (str_starts_with($val, '#') || str_starts_with($val, '/#')) return $val;
        if (preg_match('#^https?://#i', $val)) return $val;
        return '/' . ltrim($val, '/');
    }

    public static function savePage(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();
        $id = isset($body['id']) ? (int) $body['id'] : 0;
        $title = trim((string) ($body['title'] ?? ''));
        $rawSlug = (string) ($body['slug'] ?? '');
        $rawLink = (string) ($body['link_url'] ?? $rawSlug);
        $slug = self::normalizePageTarget($rawSlug);
        $linkUrl = self::normalizePageTarget($rawLink);
        if ($slug === '') $slug = $linkUrl;
        if ($linkUrl === '') $linkUrl = $slug;

        if ($title === '' || $slug === '') {
            jsonResponse(['error' => 'Title and URL slug / link are required.'], 422);
        }

        // Validate external URLs if provided
        if (preg_match('#^https?://#i', $linkUrl) && !filter_var($linkUrl, FILTER_VALIDATE_URL)) {
            jsonResponse(['error' => 'Please enter a valid external URL (starting with http:// or https://).'], 422);
        }

        // Prevent UNIQUE constraint 500 error on duplicate slug
        $dupStmt = $pdo->prepare('SELECT id FROM pages WHERE slug = ? AND id != ? LIMIT 1');
        $dupStmt->execute([$slug, $id]);
        if ($dupStmt->fetchColumn()) {
            jsonResponse(['error' => "A page with the slug '{$slug}' already exists."], 422);
        }

        $subtitle = trim((string) ($body['subtitle'] ?? ''));
        $status = ($body['status'] ?? 'published') === 'draft' ? 'draft' : 'published';
        $template = trim((string) ($body['template'] ?? 'standard'));
        $contentJson = is_array($body['content'] ?? null) ? json_encode($body['content']) : ($body['content_json'] ?? '{}');

        if ($id > 0) {
            $oldStmt = $pdo->prepare('SELECT slug, link_url FROM pages WHERE id = ?');
            $oldStmt->execute([$id]);
            $old = $oldStmt->fetch();
            if (!$old) {
                jsonResponse(['error' => 'Page not found'], 404);
            }

            $pdo->prepare("UPDATE pages SET title = ?, slug = ?, link_url = ?, subtitle = ?, template = ?, status = ?, content_json = ?, updated_by = ?, updated_at = datetime('now') WHERE id = ?")
                ->execute([$title, $slug, $linkUrl, $subtitle, $template, $status, $contentJson, $session['user_id'], $id]);

            // Sync matching navigation links if the old slug/link changed
            $oldHref = $old['link_url'] ?: $old['slug'];
            if ($oldHref && $oldHref !== $linkUrl) {
                $pdo->prepare('UPDATE navigation SET href = ? WHERE href = ?')->execute([$linkUrl, $oldHref]);
            }

            SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'page_updated', 'page', (string) $id, "{$title} -> {$linkUrl}");
        } else {
            $order = ((int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) FROM pages')->fetchColumn()) + 1;
            $pdo->prepare('INSERT INTO pages (title, slug, link_url, subtitle, template, status, content_json, sort_order, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
                ->execute([$title, $slug, $linkUrl, $subtitle, $template, $status, $contentJson, $order, $session['user_id']]);
            $id = (int) $pdo->lastInsertId();
            SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'page_created', 'page', (string) $id, $title);
        }
        $row = $pdo->query("SELECT * FROM pages WHERE id = {$id}")->fetch();
        jsonResponse(['page' => $row]);
    }

    public static function deletePage(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $pdo->prepare('DELETE FROM pages WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'page_deleted', 'page', (string) $id);
        jsonResponse(['success' => true]);
    }

    // ---- Page Sections (Homepage, Hero, About, Case Studies, Testimonials, FAQs, etc.) ----
    public static function listSections(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $rows = $pdo->query('SELECT * FROM page_sections ORDER BY page_slug ASC, sort_order ASC')->fetchAll();
        foreach ($rows as &$r) {
            $r['content'] = json_decode($r['content_json'] ?: '{}', true) ?: [];
            $r['is_visible'] = (int) $r['is_visible'] === 1;
            unset($r['content_json']);
        }
        jsonResponse(['sections' => $rows]);
    }

    public static function saveSection(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();
        $id = isset($body['id']) ? (int) $body['id'] : 0;
        $pageSlug = trim((string) ($body['page_slug'] ?? '/'));
        $sectionKey = SecurityService::slugify((string) ($body['section_key'] ?? 'section'));
        $title = trim((string) ($body['title'] ?? ''));
        $subtitle = trim((string) ($body['subtitle'] ?? ''));
        $isVisible = !empty($body['is_visible']) ? 1 : 0;
        $status = ($body['status'] ?? 'published') === 'draft' ? 'draft' : 'published';
        $contentJson = json_encode($body['content'] ?? []);

        if ($id > 0) {
            $pdo->prepare("UPDATE page_sections SET title = ?, subtitle = ?, content_json = ?, is_visible = ?, status = ?, revision = revision + 1, updated_at = datetime('now') WHERE id = ?")
                ->execute([$title, $subtitle, $contentJson, $isVisible, $status, $id]);
            SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'section_updated', 'page_section', (string) $id, "{$pageSlug}#{$sectionKey}");
        } else {
            $order = ((int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) FROM page_sections')->fetchColumn()) + 1;
            $pdo->prepare(
                "INSERT INTO page_sections (page_slug, section_key, title, subtitle, content_json, is_visible, status, sort_order)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                 ON CONFLICT(page_slug, section_key) DO UPDATE SET
                   title = excluded.title, subtitle = excluded.subtitle, content_json = excluded.content_json,
                   is_visible = excluded.is_visible, status = excluded.status, revision = revision + 1, updated_at = datetime('now')"
            )->execute([$pageSlug, $sectionKey, $title, $subtitle, $contentJson, $isVisible, $status, $order]);
            $id = (int) $pdo->lastInsertId();
            SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'section_saved', 'page_section', (string) $id, "{$pageSlug}#{$sectionKey}");
        }
        self::listSections($pdo);
    }

    public static function deleteSection(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $pdo->prepare('DELETE FROM page_sections WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'section_deleted', 'page_section', (string) $id);
        jsonResponse(['success' => true]);
    }

    // ---- Navigation (Header & Footer) ----
    public static function listNavigation(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $items = $pdo->query('SELECT * FROM navigation ORDER BY location ASC, sort_order ASC')->fetchAll();
        jsonResponse(['navigation' => $items]);
    }

    public static function saveNavigationItem(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();
        $id = isset($body['id']) ? (int) $body['id'] : 0;
        $location = ($body['location'] ?? 'header') === 'footer' ? 'footer' : 'header';
        $label = trim((string) ($body['label'] ?? ''));
        $href = trim((string) ($body['href'] ?? '/'));
        $isVisible = array_key_exists('is_visible', $body) ? (!empty($body['is_visible']) ? 1 : 0) : 1;

        if ($label === '') {
            jsonResponse(['error' => 'Label is required'], 422);
        }

        if ($id > 0) {
            $pdo->prepare('UPDATE navigation SET location = ?, label = ?, href = ?, is_visible = ? WHERE id = ?')
                ->execute([$location, $label, $href, $isVisible, $id]);
        } else {
            $order = ((int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) FROM navigation')->fetchColumn()) + 1;
            $pdo->prepare('INSERT INTO navigation (location, label, href, is_visible, sort_order) VALUES (?, ?, ?, ?, ?)')
                ->execute([$location, $label, $href, $isVisible, $order]);
        }
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'navigation_saved', 'navigation', (string) $id, $label);
        self::listNavigation($pdo);
    }

    public static function reorderNavigation(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();
        $ids = $body['ordered_ids'] ?? [];
        if (is_array($ids)) {
            $stmt = $pdo->prepare('UPDATE navigation SET sort_order = ? WHERE id = ?');
            foreach ($ids as $idx => $nid) {
                $stmt->execute([$idx + 1, (int) $nid]);
            }
        }
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'navigation_reordered', 'navigation', 'batch');
        self::listNavigation($pdo);
    }

    public static function deleteNavigationItem(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $pdo->prepare('DELETE FROM navigation WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'navigation_deleted', 'navigation', (string) $id);
        jsonResponse(['success' => true]);
    }

    // ---- Services CMS ----
    public static function listServices(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $rows = $pdo->query('SELECT * FROM services ORDER BY sort_order ASC, id ASC')->fetchAll();
        jsonResponse(['services' => $rows]);
    }

    public static function saveService(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();
        $id = isset($body['id']) ? (int) $body['id'] : 0;
        $title = trim((string) ($body['title'] ?? ''));
        $catTitle = trim((string) ($body['category_title'] ?? 'Web Development'));
        $catSlug = SecurityService::slugify($catTitle);
        $slug = SecurityService::slugify((string) ($body['slug'] ?? $title));
        $route = trim((string) ($body['route'] ?? '/services/' . $slug));
        $desc = trim((string) ($body['short_description'] ?? ''));
        $img = trim((string) ($body['featured_image'] ?? ''));
        $pub = array_key_exists('is_published', $body) ? (!empty($body['is_published']) ? 1 : 0) : 1;

        if ($title === '') {
            jsonResponse(['error' => 'Service title is required'], 422);
        }

        if ($id > 0) {
            $pdo->prepare("UPDATE services SET category_slug = ?, category_title = ?, title = ?, slug = ?, route = ?, short_description = ?, featured_image = ?, is_published = ?, updated_at = datetime('now') WHERE id = ?")
                ->execute([$catSlug, $catTitle, $title, $slug, $route, $desc, $img, $pub, $id]);
        } else {
            $order = ((int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) FROM services')->fetchColumn()) + 1;
            $pdo->prepare('INSERT INTO services (category_slug, category_title, title, slug, route, short_description, featured_image, is_published, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
                ->execute([$catSlug, $catTitle, $title, $slug, $route, $desc, $img, $pub, $order]);
        }
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'service_saved', 'service', (string) $id, $title);
        self::listServices($pdo);
    }

    public static function deleteService(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $pdo->prepare('DELETE FROM services WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'service_deleted', 'service', (string) $id);
        jsonResponse(['success' => true]);
    }
}
