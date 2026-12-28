<?php
require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../services/SecurityService.php';

function jsonResponse(mixed $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function getJsonBody(): array
{
    $raw = file_get_contents('php://input');
    if (!$raw) {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function getAuthenticatedSession(PDO $pdo): ?array
{
    $sid = $_COOKIE[SESSION_COOKIE_NAME] ?? '';
    if (!$sid || !preg_match('/^[a-f0-9]{64}$/', $sid)) {
        return null;
    }

    $stmt = $pdo->prepare(
        "SELECT s.id AS session_id, s.csrf_token, s.expires_at,
                u.id AS user_id, u.full_name, u.email, u.is_active, u.totp_enabled,
                r.id AS role_id, r.name AS role_name, r.slug AS role_slug
         FROM sessions s
         JOIN users u ON u.id = s.user_id
         JOIN roles r ON r.id = u.role_id
         WHERE s.id = ? AND s.expires_at > datetime('now')"
    );
    $stmt->execute([$sid]);
    $row = $stmt->fetch();
    if (!$row || (int) $row['is_active'] !== 1) {
        return null;
    }

    $permStmt = $pdo->prepare(
        'SELECT p.slug FROM permissions p
         JOIN role_permissions rp ON rp.permission_id = p.id
         WHERE rp.role_id = ?'
    );
    $permStmt->execute([$row['role_id']]);
    $row['permissions'] = $permStmt->fetchAll(PDO::FETCH_COLUMN);
    return $row;
}

function requireAuth(PDO $pdo, ?string $requiredPermission = null, bool $verifyCsrf = true): array
{
    $session = getAuthenticatedSession($pdo);
    if (!$session) {
        jsonResponse(['error' => 'Authentication required'], 401);
    }

    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($verifyCsrf && in_array($method, ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
        $csrfHeader = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
        if (!$csrfHeader || !hash_equals($session['csrf_token'], $csrfHeader)) {
            jsonResponse(['error' => 'Invalid or missing CSRF token'], 403);
        }
    }

    if ($requiredPermission !== null && !in_array($requiredPermission, $session['permissions'], true)) {
        jsonResponse(['error' => 'Forbidden: insufficient role permissions'], 403);
    }

    return $session;
}
