<?php
/**
 * Optimizers Global LLC — PHP 8.2+ REST API Front Controller
 */

require_once __DIR__ . '/../../backend/config/config.php';
require_once __DIR__ . '/../../backend/config/database.php';
require_once __DIR__ . '/../../backend/migrations/seed.php';
require_once __DIR__ . '/../../backend/middleware/AuthMiddleware.php';
require_once __DIR__ . '/../../backend/controllers/InstallController.php';
require_once __DIR__ . '/../../backend/controllers/AuthController.php';
require_once __DIR__ . '/../../backend/controllers/DashboardController.php';
require_once __DIR__ . '/../../backend/controllers/LeadsController.php';
require_once __DIR__ . '/../../backend/controllers/ProjectsController.php';
require_once __DIR__ . '/../../backend/controllers/CmsController.php';
require_once __DIR__ . '/../../backend/controllers/ThemeController.php';
require_once __DIR__ . '/../../backend/controllers/SeoController.php';
require_once __DIR__ . '/../../backend/controllers/MediaController.php';
require_once __DIR__ . '/../../backend/controllers/AdminController.php';

// Security Headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('Permissions-Policy: geolocation=(), microphone=(), camera=()');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com;");

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$route = preg_replace('#^/api#', '', $uriPath);
$route = '/' . ltrim($route, '/');
if ($route !== '/') {
    $route = rtrim($route, '/');
}

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

try {
    // Installation endpoints (safe before DB exists)
    if ($route === '/install/status' && $method === 'GET') {
        InstallController::status();
    }
    if ($route === '/install/setup' && $method === 'POST') {
        InstallController::setup();
    }

    $pdo = Database::getConnection();
    if (!Database::isInitialized()) {
        runDatabaseMigrationsAndSeed($pdo);
    }

    // ---- PUBLIC ENDPOINTS ----
    if ($route === '/public/bootstrap' && $method === 'GET') CmsController::publicBootstrap($pdo);
    if ($route === '/public/theme' && $method === 'GET') ThemeController::getPublic($pdo);
    if ($route === '/public/projects' && $method === 'GET') ProjectsController::listPublic($pdo);
    if (preg_match('#^/public/projects/([a-zA-Z0-9_-]+)$#', $route, $m) && $method === 'GET') {
        ProjectsController::showPublic($pdo, $m[1]);
    }
    if ($route === '/public/leads' && $method === 'POST') LeadsController::submitPublic($pdo);
    if ($route === '/public/analytics/track' && $method === 'POST') DashboardController::trackPublicEvent($pdo);
    if (($route === '/public/sitemap.xml' || $route === '/sitemap.xml') && $method === 'GET') SeoController::sitemapXml($pdo);
    if (($route === '/public/robots.txt' || $route === '/robots.txt') && $method === 'GET') SeoController::robotsTxt();

    // ---- AUTH ENDPOINTS ----
    if ($route === '/auth/login' && $method === 'POST') AuthController::login($pdo);
    if ($route === '/auth/logout' && $method === 'POST') AuthController::logout($pdo);
    if ($route === '/auth/me' && $method === 'GET') AuthController::me($pdo);
    if ($route === '/auth/password' && $method === 'POST') AuthController::changePassword($pdo);
    if ($route === '/auth/totp/setup' && $method === 'POST') AuthController::setupTotp($pdo);
    if ($route === '/auth/totp/enable' && $method === 'POST') AuthController::verifyAndEnableTotp($pdo);
    if ($route === '/auth/totp/disable' && $method === 'POST') AuthController::disableTotp($pdo);
    if ($route === '/auth/recovery/request' && $method === 'POST') AuthController::requestPasswordReset($pdo);
    if ($route === '/auth/recovery/confirm' && $method === 'POST') AuthController::confirmPasswordReset($pdo);

    // ---- DASHBOARD & SEARCH ----
    if ($route === '/admin/dashboard' && $method === 'GET') DashboardController::overview($pdo);
    if ($route === '/admin/search' && $method === 'GET') AdminController::globalSearch($pdo);
    if ($route === '/admin/notifications' && $method === 'GET') AdminController::listNotifications($pdo);
    if ($route === '/admin/notifications/read' && $method === 'POST') AdminController::markNotificationsRead($pdo);

    // ---- CRM LEADS ----
    if ($route === '/admin/leads' && $method === 'GET') LeadsController::index($pdo);
    if ($route === '/admin/leads/export' && $method === 'GET') LeadsController::exportCsv($pdo);
    if (preg_match('#^/admin/leads/(\d+)$#', $route, $m)) {
        $id = (int) $m[1];
        if ($method === 'GET') LeadsController::show($pdo, $id);
        if ($method === 'PATCH' || $method === 'PUT') LeadsController::update($pdo, $id);
        if ($method === 'DELETE') LeadsController::destroy($pdo, $id);
    }
    if (preg_match('#^/admin/leads/(\d+)/notes$#', $route, $m) && $method === 'POST') {
        LeadsController::addNote($pdo, (int) $m[1]);
    }

    // ---- PORTFOLIO PROJECTS ----
    if ($route === '/admin/projects' && $method === 'GET') ProjectsController::adminIndex($pdo);
    if ($route === '/admin/projects' && $method === 'POST') ProjectsController::store($pdo);
    if ($route === '/admin/projects/reorder' && $method === 'POST') ProjectsController::reorder($pdo);
    if (preg_match('#^/admin/projects/(\d+)/duplicate$#', $route, $m) && $method === 'POST') {
        ProjectsController::duplicate($pdo, (int) $m[1]);
    }
    if (preg_match('#^/admin/projects/(\d+)$#', $route, $m)) {
        $id = (int) $m[1];
        if ($method === 'PUT' || $method === 'PATCH') ProjectsController::update($pdo, $id);
        if ($method === 'DELETE') ProjectsController::destroy($pdo, $id);
    }

    // ---- CMS: PAGES, SECTIONS, SERVICES, NAVIGATION ----
    if ($route === '/admin/pages' && $method === 'GET') CmsController::listPages($pdo);
    if ($route === '/admin/pages' && $method === 'POST') CmsController::savePage($pdo);
    if (preg_match('#^/admin/pages/(\d+)$#', $route, $m) && $method === 'DELETE') CmsController::deletePage($pdo, (int) $m[1]);

    if ($route === '/admin/sections' && $method === 'GET') CmsController::listSections($pdo);
    if ($route === '/admin/sections' && $method === 'POST') CmsController::saveSection($pdo);
    if (preg_match('#^/admin/sections/(\d+)$#', $route, $m) && $method === 'DELETE') CmsController::deleteSection($pdo, (int) $m[1]);

    if ($route === '/admin/services' && $method === 'GET') CmsController::listServices($pdo);
    if ($route === '/admin/services' && $method === 'POST') CmsController::saveService($pdo);
    if (preg_match('#^/admin/services/(\d+)$#', $route, $m) && $method === 'DELETE') CmsController::deleteService($pdo, (int) $m[1]);

    if ($route === '/admin/navigation' && $method === 'GET') CmsController::listNavigation($pdo);
    if ($route === '/admin/navigation' && $method === 'POST') CmsController::saveNavigationItem($pdo);
    if ($route === '/admin/navigation/reorder' && $method === 'POST') CmsController::reorderNavigation($pdo);
    if (preg_match('#^/admin/navigation/(\d+)$#', $route, $m) && $method === 'DELETE') CmsController::deleteNavigationItem($pdo, (int) $m[1]);

    // ---- THEME CUSTOMIZER ----
    if ($route === '/admin/theme' && $method === 'GET') ThemeController::getAdmin($pdo);
    if ($route === '/admin/theme/draft' && $method === 'POST') ThemeController::saveDraft($pdo);
    if ($route === '/admin/theme/publish' && $method === 'POST') ThemeController::publish($pdo);
    if ($route === '/admin/theme/reset' && $method === 'POST') ThemeController::resetDefault($pdo);
    if (preg_match('#^/admin/theme/restore/(\d+)$#', $route, $m) && $method === 'POST') {
        ThemeController::restoreRevision($pdo, (int) $m[1]);
    }

    // ---- SEO MANAGER ----
    if ($route === '/admin/seo' && $method === 'GET') SeoController::index($pdo);
    if ($route === '/admin/seo' && $method === 'POST') SeoController::save($pdo);

    // ---- MEDIA LIBRARY ----
    if ($route === '/admin/media' && $method === 'GET') MediaController::index($pdo);
    if ($route === '/admin/media/upload' && $method === 'POST') MediaController::upload($pdo);
    if (preg_match('#^/admin/media/(\d+)$#', $route, $m)) {
        if ($method === 'PUT' || $method === 'PATCH') MediaController::update($pdo, (int) $m[1]);
        if ($method === 'DELETE') MediaController::destroy($pdo, (int) $m[1]);
    }

    // ---- ADMINISTRATION: USERS, LOGS, BACKUPS, SETTINGS ----
    if ($route === '/admin/users' && $method === 'GET') AdminController::listUsers($pdo);
    if ($route === '/admin/users' && $method === 'POST') AdminController::saveUser($pdo);
    if (preg_match('#^/admin/users/(\d+)$#', $route, $m) && $method === 'DELETE') AdminController::deleteUser($pdo, (int) $m[1]);

    if ($route === '/admin/logs' && $method === 'GET') AdminController::listLogs($pdo);
    if ($route === '/admin/backups' && $method === 'GET') AdminController::listBackups($pdo);
    if ($route === '/admin/backups' && $method === 'POST') AdminController::createBackup($pdo);
    if ($route === '/admin/backups/restore' && $method === 'POST') AdminController::restoreBackup($pdo);

    if ($route === '/admin/settings' && $method === 'GET') AdminController::getSettings($pdo);
    if ($route === '/admin/settings' && $method === 'POST') AdminController::saveSettings($pdo);

    jsonResponse(['error' => 'API endpoint not found: ' . $route], 404);
} catch (Throwable $e) {
    ensurePrivateDirectories();
    @file_put_contents(LOG_DIR . DIRECTORY_SEPARATOR . 'api_error.log', '[' . date('c') . '] ' . $e->getMessage() . "\n", FILE_APPEND);
    jsonResponse(['error' => 'Internal server error'], 500);
}
