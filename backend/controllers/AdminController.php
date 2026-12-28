<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/SecurityService.php';
require_once __DIR__ . '/../services/BackupService.php';

class AdminController
{
    public static function globalSearch(PDO $pdo): void
    {
        requireAuth($pdo, 'dashboard.view');
        $q = trim((string) ($_GET['q'] ?? ''));
        if (strlen($q) < 2) {
            jsonResponse(['results' => []]);
        }
        $like = "%{$q}%";

        $leads = $pdo->prepare("SELECT id, full_name AS title, email AS subtitle, 'lead' AS type, '/admin/leads' AS route FROM leads WHERE full_name LIKE ? OR email LIKE ? LIMIT 5");
        $leads->execute([$like, $like]);

        $projects = $pdo->prepare("SELECT id, title, category_name AS subtitle, 'project' AS type, '/admin/projects' AS route FROM projects WHERE title LIKE ? OR client_name LIKE ? LIMIT 5");
        $projects->execute([$like, $like]);

        $pages = $pdo->prepare("SELECT id, title, slug AS subtitle, 'page' AS type, '/admin/pages' AS route FROM pages WHERE title LIKE ? OR slug LIKE ? LIMIT 5");
        $pages->execute([$like, $like]);

        $results = array_merge($leads->fetchAll(), $projects->fetchAll(), $pages->fetchAll());
        jsonResponse(['results' => $results]);
    }

    public static function listNotifications(PDO $pdo): void
    {
        requireAuth($pdo);
        $rows = $pdo->query('SELECT * FROM notifications ORDER BY created_at DESC LIMIT 20')->fetchAll();
        $unread = (int) $pdo->query('SELECT COUNT(*) FROM notifications WHERE is_read = 0')->fetchColumn();
        jsonResponse(['notifications' => $rows, 'unread' => $unread]);
    }

    public static function markNotificationsRead(PDO $pdo): void
    {
        requireAuth($pdo);
        $pdo->exec('UPDATE notifications SET is_read = 1 WHERE is_read = 0');
        jsonResponse(['success' => true]);
    }

    // ---- Users & Roles ----
    public static function listUsers(PDO $pdo): void
    {
        requireAuth($pdo, 'admin.users');
        $users = $pdo->query(
            'SELECT u.id, u.full_name, u.email, u.role_id, u.is_active, u.totp_enabled, u.last_login_at, u.created_at,
                    r.name AS role_name, r.slug AS role_slug
             FROM users u JOIN roles r ON r.id = u.role_id ORDER BY u.id ASC'
        )->fetchAll();
        $roles = $pdo->query('SELECT * FROM roles ORDER BY id ASC')->fetchAll();
        jsonResponse(['users' => $users, 'roles' => $roles]);
    }

    public static function saveUser(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'admin.users');
        $body = getJsonBody();
        $id = isset($body['id']) ? (int) $body['id'] : 0;
        $fullName = trim((string) ($body['full_name'] ?? ''));
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $roleId = (int) ($body['role_id'] ?? 5);
        $isActive = array_key_exists('is_active', $body) ? (!empty($body['is_active']) ? 1 : 0) : 1;
        $password = (string) ($body['password'] ?? '');

        if ($fullName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            jsonResponse(['error' => 'Valid full name and email are required'], 422);
        }

        if ($id > 0) {
            $pdo->prepare("UPDATE users SET full_name = ?, email = ?, role_id = ?, is_active = ?, updated_at = datetime('now') WHERE id = ?")
                ->execute([$fullName, $email, $roleId, $isActive, $id]);
            if ($password !== '') {
                if (strlen($password) < 10) {
                    jsonResponse(['error' => 'Password must be at least 10 characters'], 422);
                }
                $pdo->prepare('UPDATE users SET password_hash = ? WHERE id = ?')->execute([SecurityService::hashPassword($password), $id]);
            }
            SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'user_updated', 'user', (string) $id, $email);
        } else {
            if (strlen($password) < 10) {
                jsonResponse(['error' => 'New user password must be at least 10 characters'], 422);
            }
            $hash = SecurityService::hashPassword($password);
            $pdo->prepare('INSERT INTO users (role_id, full_name, email, password_hash, is_active) VALUES (?, ?, ?, ?, ?)')
                ->execute([$roleId, $fullName, $email, $hash, $isActive]);
            $id = (int) $pdo->lastInsertId();
            SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'user_created', 'user', (string) $id, $email);
        }
        self::listUsers($pdo);
    }

    public static function deleteUser(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'admin.users');
        if ($id === (int) $session['user_id']) {
            jsonResponse(['error' => 'You cannot delete your own active account'], 422);
        }
        $pdo->prepare('DELETE FROM users WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'user_deleted', 'user', (string) $id);
        jsonResponse(['success' => true]);
    }

    // ---- Audit & Login History ----
    public static function listLogs(PDO $pdo): void
    {
        requireAuth($pdo, 'admin.security');
        $audit = $pdo->query('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100')->fetchAll();
        $logins = $pdo->query('SELECT * FROM login_attempts ORDER BY created_at DESC LIMIT 60')->fetchAll();
        jsonResponse(['auditLogs' => $audit, 'loginHistory' => $logins]);
    }

    // ---- Database Backups ----
    public static function listBackups(PDO $pdo): void
    {
        requireAuth($pdo, 'admin.security');
        jsonResponse(['backups' => BackupService::listBackups()]);
    }

    public static function createBackup(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'admin.security');
        $info = BackupService::createBackup($pdo, 'manual');
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'backup_created', 'backup', $info['filename']);
        jsonResponse(['backup' => $info, 'backups' => BackupService::listBackups()], 201);
    }

    public static function restoreBackup(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'admin.security');
        $body = getJsonBody();
        $filename = (string) ($body['filename'] ?? '');
        if (!BackupService::restoreBackup($pdo, $filename)) {
            jsonResponse(['error' => 'Invalid backup file or restore failed'], 400);
        }
        $newPdo = Database::getConnection();
        SecurityService::logAudit($newPdo, (int) $session['user_id'], $session['email'], 'backup_restored', 'backup', $filename);
        jsonResponse(['success' => true, 'backups' => BackupService::listBackups()]);
    }

    // ---- Website Settings ----
    public static function getSettings(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $rows = $pdo->query('SELECT setting_key, setting_value FROM website_settings ORDER BY setting_key ASC')->fetchAll(PDO::FETCH_KEY_PAIR);
        jsonResponse(['settings' => $rows]);
    }

    public static function saveSettings(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'admin.security');
        $body = getJsonBody();
        $settings = $body['settings'] ?? [];
        if (!is_array($settings)) {
            jsonResponse(['error' => 'Invalid settings payload'], 422);
        }
        $stmt = $pdo->prepare(
            "INSERT INTO website_settings (setting_key, setting_value, updated_at) VALUES (?, ?, datetime('now'))
             ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value, updated_at = datetime('now')"
        );
        foreach ($settings as $k => $v) {
            $cleanKey = preg_replace('/[^a-z0-9_]/i', '', (string) $k);
            if ($cleanKey !== '') {
                $stmt->execute([$cleanKey, (string) $v]);
            }
        }
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'settings_updated', 'website_settings', 'batch');
        self::getSettings($pdo);
    }
}
