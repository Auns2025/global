<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/SecurityService.php';

class ThemeController
{
    public static function defaultTheme(): array
    {
        return [
            'primaryColor' => '#FF4D0A',
            'secondaryColor' => '#3DADEC',
            'accentColor' => '#E26D22',
            'backgroundColor' => '#FAF9F6',
            'cardBackground' => '#FFFFFF',
            'headingColor' => '#111111',
            'paragraphColor' => '#666666',
            'buttonColor' => '#E26D22',
            'borderColor' => '#EAEAEA',
            'headingFont' => 'Montserrat',
            'bodyFont' => 'Montserrat',
            'baseFontSize' => '16px',
            'buttonRadius' => '9999px',
            'cardRadius' => '16px',
            'sectionSpacing' => '96px',
            'headerStyle' => 'sticky-glass',
            'footerStyle' => 'light-editorial',
            'logoUrl' => '/images/logo_global.png',
            'faviconUrl' => '/images/logo.png',
            'animationIntensity' => 'balanced',
            'sectionVisibility' => [
                'hero' => true,
                'consultation' => true,
                'expertise' => true,
                'services' => true,
                'webdev' => true,
                'process' => true,
                'coverage' => true,
                'industries' => true,
                'portfolio' => true,
                'insights' => true,
                'clients' => true,
                'tech' => true,
                'faq' => true,
                'cta' => true,
            ],
        ];
    }

    public static function getPublic(PDO $pdo): void
    {
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        $raw = $pdo->query("SELECT settings_json FROM theme_settings WHERE status = 'published' ORDER BY id DESC LIMIT 1")->fetchColumn();
        $saved = $raw ? (json_decode($raw, true) ?: []) : [];
        $theme = array_merge(self::defaultTheme(), $saved);
        jsonResponse(['theme' => $theme]);
    }

    public static function getAdmin(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $pubRaw = $pdo->query("SELECT settings_json, updated_at FROM theme_settings WHERE status = 'published' ORDER BY id DESC LIMIT 1")->fetch();
        $draftRaw = $pdo->query("SELECT settings_json, updated_at FROM theme_settings WHERE status = 'draft' ORDER BY id DESC LIMIT 1")->fetch();
        $revs = $pdo->query('SELECT id, note, created_at FROM theme_revisions ORDER BY id DESC LIMIT 15')->fetchAll();

        jsonResponse([
            'published' => $pubRaw ? json_decode($pubRaw['settings_json'], true) : self::defaultTheme(),
            'draft' => $draftRaw ? json_decode($draftRaw['settings_json'], true) : self::defaultTheme(),
            'revisions' => $revs,
        ]);
    }

    public static function saveDraft(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'theme.manage');
        $body = getJsonBody();
        $settings = $body['settings'] ?? [];
        if (!is_array($settings)) {
            jsonResponse(['error' => 'Invalid theme settings payload'], 422);
        }
        $merged = array_merge(self::defaultTheme(), $settings);
        $json = json_encode($merged, JSON_UNESCAPED_SLASHES);

        $exists = $pdo->query("SELECT id FROM theme_settings WHERE status = 'draft' LIMIT 1")->fetchColumn();
        if ($exists) {
            $pdo->prepare("UPDATE theme_settings SET settings_json = ?, updated_by = ?, updated_at = datetime('now') WHERE id = ?")
                ->execute([$json, $session['user_id'], $exists]);
        } else {
            $pdo->prepare('INSERT INTO theme_settings (status, settings_json, updated_by) VALUES (?, ?, ?)')
                ->execute(['draft', $json, $session['user_id']]);
        }
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'theme_draft_saved', 'theme', 'draft');
        jsonResponse(['success' => true, 'draft' => $merged]);
    }

    public static function publish(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'theme.manage');
        $body = getJsonBody();
        $settings = $body['settings'] ?? null;
        if (!is_array($settings)) {
            $draftRaw = $pdo->query("SELECT settings_json FROM theme_settings WHERE status = 'draft' ORDER BY id DESC LIMIT 1")->fetchColumn();
            $settings = $draftRaw ? json_decode($draftRaw, true) : self::defaultTheme();
        }
        $merged = array_merge(self::defaultTheme(), $settings);
        $json = json_encode($merged, JSON_UNESCAPED_SLASHES);
        $note = trim((string) ($body['note'] ?? 'Published theme update'));

        $pdo->beginTransaction();
        $pubId = $pdo->query("SELECT id FROM theme_settings WHERE status = 'published' LIMIT 1")->fetchColumn();
        if ($pubId) {
            $pdo->prepare("UPDATE theme_settings SET settings_json = ?, updated_by = ?, updated_at = datetime('now') WHERE id = ?")
                ->execute([$json, $session['user_id'], $pubId]);
        } else {
            $pdo->prepare('INSERT INTO theme_settings (status, settings_json, updated_by) VALUES (?, ?, ?)')
                ->execute(['published', $json, $session['user_id']]);
        }
        $draftId = $pdo->query("SELECT id FROM theme_settings WHERE status = 'draft' LIMIT 1")->fetchColumn();
        if ($draftId) {
            $pdo->prepare("UPDATE theme_settings SET settings_json = ?, updated_by = ?, updated_at = datetime('now') WHERE id = ?")
                ->execute([$json, $session['user_id'], $draftId]);
        }
        $pdo->prepare('INSERT INTO theme_revisions (settings_json, note, created_by) VALUES (?, ?, ?)')
            ->execute([$json, $note, $session['user_id']]);
        $pdo->commit();

        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'theme_published', 'theme', 'published', $note);
        self::getAdmin($pdo);
    }

    public static function resetDefault(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'theme.manage');
        $json = json_encode(self::defaultTheme(), JSON_UNESCAPED_SLASHES);
        $pdo->prepare("UPDATE theme_settings SET settings_json = ?, updated_by = ?, updated_at = datetime('now') WHERE status IN ('published', 'draft')")
            ->execute([$json, $session['user_id']]);
        $pdo->prepare('INSERT INTO theme_revisions (settings_json, note, created_by) VALUES (?, ?, ?)')
            ->execute([$json, 'Reset to Optimizers Global Default Theme', $session['user_id']]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'theme_reset_default', 'theme', 'default');
        self::getAdmin($pdo);
    }

    public static function restoreRevision(PDO $pdo, int $revId): void
    {
        $session = requireAuth($pdo, 'theme.manage');
        $stmt = $pdo->prepare('SELECT settings_json FROM theme_revisions WHERE id = ?');
        $stmt->execute([$revId]);
        $json = $stmt->fetchColumn();
        if (!$json) {
            jsonResponse(['error' => 'Revision not found'], 404);
        }
        $pdo->prepare("UPDATE theme_settings SET settings_json = ?, updated_by = ?, updated_at = datetime('now') WHERE status IN ('published', 'draft')")
            ->execute([$json, $session['user_id']]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'theme_revision_restored', 'theme_revision', (string) $revId);
        self::getAdmin($pdo);
    }
}
