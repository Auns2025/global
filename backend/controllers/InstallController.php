<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../migrations/seed.php';
require_once __DIR__ . '/../services/SecurityService.php';
require_once __DIR__ . '/../services/GeoIpService.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class InstallController
{
    public static function status(): void
    {
        $initialized = Database::isInitialized();
        $hasAdmin = false;
        if ($initialized) {
            $pdo = Database::getConnection();
            $hasAdmin = (int) $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn() > 0;
        }
        jsonResponse([
            'initialized' => $initialized,
            'needsSetup' => !$hasAdmin,
            'phpVersion' => PHP_VERSION,
            'pdoSqlite' => extension_loaded('pdo_sqlite'),
            'writablePrivate' => is_writable(PRIVATE_ROOT) || is_writable(APP_ROOT),
        ]);
    }

    public static function setup(): void
    {
        $pdo = Database::getConnection();
        runDatabaseMigrationsAndSeed($pdo);

        // Permanently lock initial setup once at least one user exists
        $existingUsers = (int) $pdo->query('SELECT COUNT(*) FROM users')->fetchColumn();
        if ($existingUsers > 0) {
            jsonResponse(['error' => 'Initial setup has already been completed and is locked.'], 403);
        }

        $body = getJsonBody();
        $fullName = trim((string) ($body['full_name'] ?? ''));
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');

        if (strlen($fullName) < 2) {
            jsonResponse(['error' => 'Full name must be at least 2 characters.'], 422);
        }
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            jsonResponse(['error' => 'Valid email address is required.'], 422);
        }
        if (strlen($password) < 10) {
            jsonResponse(['error' => 'Password must be at least 10 characters.'], 422);
        }

        $roleId = (int) $pdo->query("SELECT id FROM roles WHERE slug = 'super_admin'")->fetchColumn();
        $hash = SecurityService::hashPassword($password);

        $stmt = $pdo->prepare('INSERT INTO users (role_id, full_name, email, password_hash) VALUES (?, ?, ?, ?)');
        $stmt->execute([$roleId, $fullName, $email, $hash]);
        $userId = (int) $pdo->lastInsertId();

        $ipHash = SecurityService::hashIp(GeoIpService::getClientIp());
        SecurityService::logAudit($pdo, $userId, $email, 'initial_setup_completed', 'user', (string) $userId, 'Super Admin created', $ipHash);

        jsonResponse(['success' => true, 'message' => 'Super Admin account created and installer locked.'], 201);
    }
}
