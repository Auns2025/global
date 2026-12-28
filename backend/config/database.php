<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/../migrations/migrate.php';

class Database
{
    private static ?PDO $instance = null;
    private static bool $migrated = false;

    public static function getConnection(): PDO
    {
        if (self::$instance !== null) {
            return self::$instance;
        }

        ensurePrivateDirectories();

        $dsn = 'sqlite:' . DB_PATH;
        $pdo = new PDO($dsn, null, null, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);

        $pdo->exec('PRAGMA foreign_keys = ON;');
        $pdo->exec('PRAGMA busy_timeout = 5000;');
        @$pdo->exec('PRAGMA journal_mode = WAL;');

        self::$instance = $pdo;
        if (!self::$migrated) {
            self::$migrated = true;
            runSchemaMigrations($pdo);
        }
        return self::$instance;
    }

    public static function resetConnection(): void
    {
        self::$instance = null;
    }

    public static function isInitialized(): bool
    {
        try {
            $pdo = self::getConnection();
            $stmt = $pdo->query("SELECT name FROM sqlite_master WHERE type='table' AND name='users'");
            return (bool) $stmt->fetchColumn();
        } catch (Throwable $e) {
            return false;
        }
    }
}
