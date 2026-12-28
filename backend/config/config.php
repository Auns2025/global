<?php
/**
 * Optimizers Global LLC — Backend Configuration
 * Compatible with Hostinger shared/cloud PHP 8.2+ hosting and local PHP CLI server.
 */

define('APP_ROOT', dirname(__DIR__, 2));
define('BACKEND_ROOT', dirname(__DIR__));
define('PRIVATE_ROOT', APP_ROOT . DIRECTORY_SEPARATOR . 'private');
define('DB_PATH', getenv('OPTIMIZERS_DB_PATH') ?: (PRIVATE_ROOT . DIRECTORY_SEPARATOR . 'database' . DIRECTORY_SEPARATOR . 'optimizers.sqlite'));
define('BACKUP_DIR', PRIVATE_ROOT . DIRECTORY_SEPARATOR . 'backups');
define('LOG_DIR', PRIVATE_ROOT . DIRECTORY_SEPARATOR . 'logs');
define('PUBLIC_ROOT', is_dir(APP_ROOT . DIRECTORY_SEPARATOR . 'public_html')
    ? APP_ROOT . DIRECTORY_SEPARATOR . 'public_html'
    : APP_ROOT . DIRECTORY_SEPARATOR . 'public');
define('UPLOAD_DIR', PUBLIC_ROOT . DIRECTORY_SEPARATOR . 'uploads');

define('SESSION_COOKIE_NAME', 'og_admin_session');
define('SESSION_TTL_SECONDS', 60 * 60 * 8); // 8 hours
define('MAX_LOGIN_ATTEMPTS', 5);
define('LOGIN_LOCKOUT_SECONDS', 900); // 15 minutes
define('MAX_UPLOAD_BYTES', 10 * 1024 * 1024); // 10 MB default

// Trusted proxy IPs (add Cloudflare/Hostinger reverse proxy CIDRs in production if needed)
define('TRUSTED_PROXIES', ['127.0.0.1', '::1']);

function isHttpsRequest(): bool
{
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        return true;
    }
    if (($_SERVER['SERVER_PORT'] ?? null) == 443) {
        return true;
    }
    $remote = $_SERVER['REMOTE_ADDR'] ?? '';
    if (in_array($remote, TRUSTED_PROXIES, true) && ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https') {
        return true;
    }
    return false;
}

function ensurePrivateDirectories(): void
{
    foreach ([dirname(DB_PATH), BACKUP_DIR, LOG_DIR, UPLOAD_DIR] as $dir) {
        if (!is_dir($dir)) {
            @mkdir($dir, 0750, true);
        }
    }
}
