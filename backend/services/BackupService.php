<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/database.php';

class BackupService
{
    public static function createBackup(PDO $pdo, string $prefix = 'backup'): array
    {
        ensurePrivateDirectories();
        $safePrefix = preg_replace('/[^a-zA-Z0-9_-]/', '', $prefix) ?: 'backup';
        $filename = $safePrefix . '_' . date('Ymd_His') . '_' . substr(bin2hex(random_bytes(3)), 0, 6) . '.sqlite';
        $dest = BACKUP_DIR . DIRECTORY_SEPARATOR . $filename;

        // SQLite VACUUM INTO creates a consistent transactional snapshot even in WAL mode
        $quoted = $pdo->quote($dest);
        $pdo->exec("VACUUM INTO {$quoted}");

        return [
            'filename' => $filename,
            'size' => file_exists($dest) ? filesize($dest) : 0,
            'created_at' => date('Y-m-d H:i:s'),
        ];
    }

    public static function listBackups(): array
    {
        ensurePrivateDirectories();
        $files = glob(BACKUP_DIR . DIRECTORY_SEPARATOR . '*.sqlite') ?: [];
        usort($files, fn($a, $b) => filemtime($b) <=> filemtime($a));
        return array_map(fn($f) => [
            'filename' => basename($f),
            'size' => filesize($f),
            'created_at' => date('Y-m-d H:i:s', filemtime($f)),
        ], $files);
    }

    public static function resolveBackupPath(string $filename): ?string
    {
        $base = basename($filename);
        if (!preg_match('/^[a-zA-Z0-9_.-]+\.sqlite$/', $base)) {
            return null;
        }
        $full = BACKUP_DIR . DIRECTORY_SEPARATOR . $base;
        return file_exists($full) ? $full : null;
    }

    public static function restoreBackup(PDO $pdo, string $filename): bool
    {
        $src = self::resolveBackupPath($filename);
        if (!$src) {
            return false;
        }

        // Create safety pre-restore snapshot first
        self::createBackup($pdo, 'pre_restore');
        Database::resetConnection();

        $ok = @copy($src, DB_PATH);
        // Remove stale WAL/SHM files so SQLite opens the restored snapshot cleanly
        @unlink(DB_PATH . '-wal');
        @unlink(DB_PATH . '-shm');
        return $ok;
    }
}
