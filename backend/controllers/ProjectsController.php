<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/SecurityService.php';

class ProjectsController
{
    private static function formatRow(array $row): array
    {
        $row['id'] = (int) $row['id'];
        $row['is_featured'] = (int) $row['is_featured'] === 1;
        $row['show_on_homepage'] = isset($row['show_on_homepage']) ? ((int) $row['show_on_homepage'] === 1) : true;
        $row['sort_order'] = (int) $row['sort_order'];
        $row['card_title'] = ($row['card_title'] ?? '') !== '' ? $row['card_title'] : $row['title'];
        $row['project_year'] = ($row['project_year'] ?? '') !== '' ? $row['project_year'] : (substr((string) ($row['completion_date'] ?? ''), 0, 4) ?: '2026');
        $row['image_alt'] = ($row['image_alt'] ?? '') !== '' ? $row['image_alt'] : $row['title'];
        $row['gallery'] = json_decode($row['gallery_json'] ?: '[]', true) ?: [];
        $row['technologies'] = json_decode($row['technologies_json'] ?: '[]', true) ?: [];
        $row['services'] = json_decode($row['services_json'] ?: '[]', true) ?: [];
        unset($row['gallery_json'], $row['technologies_json'], $row['services_json']);
        return $row;
    }

    public static function listPublic(PDO $pdo): void
    {
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        $where = ["status = 'published'"];
        $params = [];

        if (!empty($_GET['category']) && $_GET['category'] !== 'All') {
            $where[] = 'category_name = ?';
            $params[] = (string) $_GET['category'];
        }
        if (!empty($_GET['search'])) {
            $q = '%' . trim((string) $_GET['search']) . '%';
            $where[] = '(title LIKE ? OR card_title LIKE ? OR short_description LIKE ? OR industry LIKE ?)';
            array_push($params, $q, $q, $q, $q);
        }
        if (!empty($_GET['featured_home'])) {
            $where[] = 'show_on_homepage = 1';
            $where[] = "category_name IN ('Website Development', 'WordPress', 'Shopify', 'Custom Development')";
            $maxHome = (int) ($pdo->query("SELECT setting_value FROM website_settings WHERE setting_key = 'homepage_max_projects'")->fetchColumn() ?: 3);
            $limit = min(3, max(1, $maxHome));
        } else {
            $limit = isset($_GET['limit']) ? max(1, min(100, (int) $_GET['limit'])) : 50;
        }

        $sql = 'SELECT * FROM projects WHERE ' . implode(' AND ', $where) . ' ORDER BY sort_order ASC, created_at DESC LIMIT ' . $limit;
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $rows = array_map([self::class, 'formatRow'], $stmt->fetchAll());

        $cats = $pdo->query('SELECT id, name, slug FROM project_categories ORDER BY sort_order ASC')->fetchAll();

        jsonResponse(['projects' => $rows, 'categories' => $cats]);
    }

    public static function showPublic(PDO $pdo, string $slug): void
    {
        $stmt = $pdo->prepare("SELECT * FROM projects WHERE slug = ? AND status = 'published'");
        $stmt->execute([$slug]);
        $row = $stmt->fetch();
        if (!$row) {
            jsonResponse(['error' => 'Project not found'], 404);
        }
        $project = self::formatRow($row);

        $relStmt = $pdo->prepare("SELECT * FROM projects WHERE status = 'published' AND slug != ? ORDER BY sort_order ASC, created_at DESC LIMIT 3");
        $relStmt->execute([$slug]);
        $related = array_map([self::class, 'formatRow'], $relStmt->fetchAll());

        jsonResponse(['project' => $project, 'related' => $related]);
    }

    public static function adminIndex(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $rows = array_map([self::class, 'formatRow'], $pdo->query('SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC')->fetchAll());
        $cats = $pdo->query('SELECT id, name, slug FROM project_categories ORDER BY sort_order ASC')->fetchAll();
        jsonResponse(['projects' => $rows, 'categories' => $cats]);
    }

    public static function store(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();

        $title = trim((string) ($body['title'] ?? ''));
        if ($title === '') {
            jsonResponse(['error' => 'Project title is required'], 422);
        }

        $slug = SecurityService::slugify((string) ($body['slug'] ?? $title));
        $check = $pdo->prepare('SELECT id FROM projects WHERE slug = ?');
        $check->execute([$slug]);
        if ($check->fetchColumn()) {
            $slug .= '-' . substr(bin2hex(random_bytes(2)), 0, 4);
        }

        $catName = trim((string) ($body['category_name'] ?? 'Website Development'));
        $catIdStmt = $pdo->prepare('SELECT id FROM project_categories WHERE name = ?');
        $catIdStmt->execute([$catName]);
        $catId = $catIdStmt->fetchColumn() ?: null;

        $nextOrder = isset($body['sort_order']) && $body['sort_order'] !== ''
            ? (int) $body['sort_order']
            : (((int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) FROM projects')->fetchColumn()) + 1);
        $showHome = array_key_exists('show_on_homepage', $body) ? (!empty($body['show_on_homepage']) ? 1 : 0) : 1;
        $cardTitle = trim((string) ($body['card_title'] ?? '')) ?: $title;
        $projectYear = trim((string) ($body['project_year'] ?? '')) ?: '2026';
        $imageAlt = trim((string) ($body['image_alt'] ?? '')) ?: $title;

        $stmt = $pdo->prepare(
            'INSERT INTO projects (
                category_id, title, card_title, slug, client_name, industry, category_name,
                short_description, detailed_description, cover_image, image_alt, desktop_screenshot,
                mobile_screenshot, gallery_json, live_url, technologies_json, services_json,
                completion_date, project_year, seo_title, seo_description, is_featured, show_on_homepage, status, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $catId,
            $title,
            $cardTitle,
            $slug,
            '',
            trim((string) ($body['industry'] ?? '')),
            $catName,
            trim((string) ($body['short_description'] ?? '')),
            trim((string) ($body['detailed_description'] ?? '')),
            trim((string) ($body['cover_image'] ?? '')),
            $imageAlt,
            trim((string) ($body['desktop_screenshot'] ?? '')),
            trim((string) ($body['mobile_screenshot'] ?? '')),
            json_encode($body['gallery'] ?? []),
            trim((string) ($body['live_url'] ?? '')),
            json_encode($body['technologies'] ?? []),
            json_encode($body['services'] ?? []),
            trim((string) ($body['completion_date'] ?? $projectYear)),
            $projectYear,
            trim((string) ($body['seo_title'] ?? $title)),
            trim((string) ($body['seo_description'] ?? '')),
            !empty($body['is_featured']) ? 1 : 0,
            $showHome,
            ($body['status'] ?? 'published') === 'draft' ? 'draft' : 'published',
            $nextOrder,
        ]);
        $id = (int) $pdo->lastInsertId();
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'project_created', 'project', (string) $id, $title);

        $row = $pdo->query("SELECT * FROM projects WHERE id = {$id}")->fetch();
        jsonResponse(['project' => self::formatRow($row)], 201);
    }

    public static function update(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();

        $cur = $pdo->prepare('SELECT * FROM projects WHERE id = ?');
        $cur->execute([$id]);
        $existing = $cur->fetch();
        if (!$existing) {
            jsonResponse(['error' => 'Project not found'], 404);
        }

        $title = trim((string) ($body['title'] ?? $existing['title']));
        if ($title === '') {
            jsonResponse(['error' => 'Project title is required'], 422);
        }
        $slug = SecurityService::slugify((string) ($body['slug'] ?? $existing['slug']));
        $dup = $pdo->prepare('SELECT id FROM projects WHERE slug = ? AND id != ?');
        $dup->execute([$slug, $id]);
        if ($dup->fetchColumn()) {
            jsonResponse(['error' => "Slug '{$slug}' is already used by another project."], 422);
        }

        $catName = trim((string) ($body['category_name'] ?? $existing['category_name']));
        $catIdStmt = $pdo->prepare('SELECT id FROM project_categories WHERE name = ?');
        $catIdStmt->execute([$catName]);
        $catId = $catIdStmt->fetchColumn() ?: null;

        $cardTitle = array_key_exists('card_title', $body) ? (trim((string) $body['card_title']) ?: $title) : ($existing['card_title'] ?? $title);
        $projectYear = array_key_exists('project_year', $body) ? (trim((string) $body['project_year']) ?: '2026') : ($existing['project_year'] ?? '2026');
        $imageAlt = array_key_exists('image_alt', $body) ? (trim((string) $body['image_alt']) ?: $title) : ($existing['image_alt'] ?? $title);
        $showHome = array_key_exists('show_on_homepage', $body) ? (!empty($body['show_on_homepage']) ? 1 : 0) : (int) ($existing['show_on_homepage'] ?? 1);
        $sortOrder = array_key_exists('sort_order', $body) && $body['sort_order'] !== '' ? (int) $body['sort_order'] : (int) $existing['sort_order'];

        $stmt = $pdo->prepare(
            "UPDATE projects SET
                category_id = ?, title = ?, card_title = ?, slug = ?, industry = ?, category_name = ?,
                short_description = ?, detailed_description = ?, cover_image = ?, image_alt = ?, desktop_screenshot = ?,
                mobile_screenshot = ?, gallery_json = ?, live_url = ?, technologies_json = ?, services_json = ?,
                completion_date = ?, project_year = ?, seo_title = ?, seo_description = ?, is_featured = ?,
                show_on_homepage = ?, status = ?, sort_order = ?, updated_at = datetime('now')
             WHERE id = ?"
        );
        $stmt->execute([
            $catId,
            $title,
            $cardTitle,
            $slug,
            trim((string) ($body['industry'] ?? $existing['industry'])),
            $catName,
            trim((string) ($body['short_description'] ?? $existing['short_description'])),
            trim((string) ($body['detailed_description'] ?? $existing['detailed_description'])),
            trim((string) ($body['cover_image'] ?? $existing['cover_image'])),
            $imageAlt,
            trim((string) ($body['desktop_screenshot'] ?? $existing['desktop_screenshot'])),
            trim((string) ($body['mobile_screenshot'] ?? $existing['mobile_screenshot'])),
            array_key_exists('gallery', $body) ? json_encode($body['gallery']) : $existing['gallery_json'],
            trim((string) ($body['live_url'] ?? $existing['live_url'])),
            array_key_exists('technologies', $body) ? json_encode($body['technologies']) : $existing['technologies_json'],
            array_key_exists('services', $body) ? json_encode($body['services']) : $existing['services_json'],
            trim((string) ($body['completion_date'] ?? $existing['completion_date'])),
            $projectYear,
            trim((string) ($body['seo_title'] ?? $existing['seo_title'])),
            trim((string) ($body['seo_description'] ?? $existing['seo_description'])),
            array_key_exists('is_featured', $body) ? (!empty($body['is_featured']) ? 1 : 0) : $existing['is_featured'],
            $showHome,
            ($body['status'] ?? $existing['status']) === 'draft' ? 'draft' : 'published',
            $sortOrder,
            $id,
        ]);

        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'project_updated', 'project', (string) $id, $title);
        $row = $pdo->query("SELECT * FROM projects WHERE id = {$id}")->fetch();
        jsonResponse(['project' => self::formatRow($row)]);
    }

    public static function reorder(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();
        $orderedIds = $body['ordered_ids'] ?? [];
        if (!is_array($orderedIds)) {
            jsonResponse(['error' => 'ordered_ids array required'], 422);
        }
        $pdo->beginTransaction();
        $stmt = $pdo->prepare('UPDATE projects SET sort_order = ? WHERE id = ?');
        foreach ($orderedIds as $idx => $pid) {
            $stmt->execute([$idx + 1, (int) $pid]);
        }
        $pdo->commit();
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'projects_reordered', 'project', 'batch');
        jsonResponse(['success' => true]);
    }

    public static function duplicate(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $stmt = $pdo->prepare('SELECT * FROM projects WHERE id = ?');
        $stmt->execute([$id]);
        $orig = $stmt->fetch();
        if (!$orig) {
            jsonResponse(['error' => 'Project not found'], 404);
        }
        $newSlug = $orig['slug'] . '-copy-' . substr(bin2hex(random_bytes(2)), 0, 4);
        $newTitle = $orig['title'] . ' (Copy)';
        $ins = $pdo->prepare(
            'INSERT INTO projects (
                category_id, title, slug, client_name, industry, category_name,
                short_description, detailed_description, cover_image, desktop_screenshot,
                mobile_screenshot, gallery_json, live_url, technologies_json, services_json,
                completion_date, seo_title, seo_description, is_featured, status, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $ins->execute([
            $orig['category_id'], $newTitle, $newSlug, $orig['client_name'], $orig['industry'], $orig['category_name'],
            $orig['short_description'], $orig['detailed_description'], $orig['cover_image'], $orig['desktop_screenshot'],
            $orig['mobile_screenshot'], $orig['gallery_json'], $orig['live_url'], $orig['technologies_json'], $orig['services_json'],
            $orig['completion_date'], $orig['seo_title'], $orig['seo_description'], 0, 'draft', ((int) $orig['sort_order']) + 1,
        ]);
        $newId = (int) $pdo->lastInsertId();
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'project_duplicated', 'project', (string) $newId, $newTitle);
        $row = $pdo->query("SELECT * FROM projects WHERE id = {$newId}")->fetch();
        jsonResponse(['project' => self::formatRow($row)], 201);
    }

    public static function destroy(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $pdo->prepare('DELETE FROM projects WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'project_deleted', 'project', (string) $id);
        jsonResponse(['success' => true]);
    }
}
