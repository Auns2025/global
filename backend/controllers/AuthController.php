<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../services/SecurityService.php';
require_once __DIR__ . '/../services/GeoIpService.php';
require_once __DIR__ . '/../middleware/AuthMiddleware.php';

class AuthController
{
    public static function login(PDO $pdo): void
    {
        $body = getJsonBody();
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');
        $totpCode = trim((string) ($body['totp_code'] ?? ''));

        $ip = GeoIpService::getClientIp();
        $ipHash = SecurityService::hashIp($ip);
        $ua = substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 250);

        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $password === '') {
            jsonResponse(['error' => 'Email and password are required.'], 422);
        }

        // Brute-force / rate-limit check
        $lockCutoff = date('Y-m-d H:i:s', time() - LOGIN_LOCKOUT_SECONDS);
        $failStmt = $pdo->prepare(
            'SELECT COUNT(*) FROM login_attempts WHERE (email = ? OR ip_hash = ?) AND success = 0 AND created_at >= ?'
        );
        $failStmt->execute([$email, $ipHash, $lockCutoff]);
        if ((int) $failStmt->fetchColumn() >= MAX_LOGIN_ATTEMPTS) {
            jsonResponse(['error' => 'Too many failed login attempts. Please wait 15 minutes before retrying.'], 429);
        }

        $uStmt = $pdo->prepare(
            'SELECT u.*, r.name AS role_name, r.slug AS role_slug FROM users u JOIN roles r ON r.id = u.role_id WHERE u.email = ?'
        );
        $uStmt->execute([$email]);
        $user = $uStmt->fetch();

        if (!$user || (int) $user['is_active'] !== 1 || !SecurityService::verifyPassword($password, $user['password_hash'])) {
            $pdo->prepare('INSERT INTO login_attempts (email, ip_hash, success, user_agent) VALUES (?, ?, 0, ?)')->execute([$email, $ipHash, $ua]);
            SecurityService::logAudit($pdo, $user ? (int) $user['id'] : null, $email, 'login_failed', 'auth', '', 'Invalid credentials', $ipHash);
            jsonResponse(['error' => 'Invalid email or password.'], 401);
        }

        // TOTP 2FA verification if enabled
        if ((int) $user['totp_enabled'] === 1 && !empty($user['totp_secret'])) {
            if ($totpCode === '') {
                jsonResponse(['requiresTotp' => true, 'message' => 'Two-factor authentication code required.'], 200);
            }
            if (!SecurityService::verifyTotp($user['totp_secret'], $totpCode)) {
                $pdo->prepare('INSERT INTO login_attempts (email, ip_hash, success, user_agent) VALUES (?, ?, 0, ?)')->execute([$email, $ipHash, $ua]);
                jsonResponse(['error' => 'Invalid 2FA verification code.'], 401);
            }
        }

        // Regenerate session ID & create DB session
        $sessionId = SecurityService::generateToken(32);
        $csrfToken = SecurityService::generateToken(24);
        $expiresAt = date('Y-m-d H:i:s', time() + SESSION_TTL_SECONDS);

        $pdo->prepare('INSERT INTO sessions (id, user_id, csrf_token, user_agent, ip_hash, expires_at) VALUES (?, ?, ?, ?, ?, ?)')
            ->execute([$sessionId, $user['id'], $csrfToken, $ua, $ipHash, $expiresAt]);

        $pdo->prepare("UPDATE users SET last_login_at = datetime('now') WHERE id = ?")->execute([$user['id']]);
        $pdo->prepare('INSERT INTO login_attempts (email, ip_hash, success, user_agent) VALUES (?, ?, 1, ?)')->execute([$email, $ipHash, $ua]);

        SecurityService::setSessionCookie($sessionId);
        SecurityService::logAudit($pdo, (int) $user['id'], $email, 'login_success', 'auth', (string) $user['id'], 'Admin session started', $ipHash);

        $permStmt = $pdo->prepare(
            'SELECT p.slug FROM permissions p JOIN role_permissions rp ON rp.permission_id = p.id WHERE rp.role_id = ?'
        );
        $permStmt->execute([$user['role_id']]);

        jsonResponse([
            'user' => [
                'id' => (int) $user['id'],
                'full_name' => $user['full_name'],
                'email' => $user['email'],
                'role_name' => $user['role_name'],
                'role_slug' => $user['role_slug'],
                'totp_enabled' => (int) $user['totp_enabled'] === 1,
                'permissions' => $permStmt->fetchAll(PDO::FETCH_COLUMN),
            ],
            'csrfToken' => $csrfToken,
        ]);
    }

    public static function logout(PDO $pdo): void
    {
        $session = getAuthenticatedSession($pdo);
        if ($session) {
            $pdo->prepare('DELETE FROM sessions WHERE id = ?')->execute([$session['session_id']]);
            SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'logout', 'auth', (string) $session['user_id']);
        }
        SecurityService::clearSessionCookie();
        jsonResponse(['success' => true]);
    }

    public static function me(PDO $pdo): void
    {
        $session = getAuthenticatedSession($pdo);
        if (!$session) {
            jsonResponse(['authenticated' => false], 200);
        }
        jsonResponse([
            'authenticated' => true,
            'csrfToken' => $session['csrf_token'],
            'user' => [
                'id' => (int) $session['user_id'],
                'full_name' => $session['full_name'],
                'email' => $session['email'],
                'role_name' => $session['role_name'],
                'role_slug' => $session['role_slug'],
                'totp_enabled' => (int) $session['totp_enabled'] === 1,
                'permissions' => $session['permissions'],
            ],
        ]);
    }

    public static function changePassword(PDO $pdo): void
    {
        $session = requireAuth($pdo);
        $body = getJsonBody();
        $current = (string) ($body['current_password'] ?? '');
        $next = (string) ($body['new_password'] ?? '');

        if (strlen($next) < 10) {
            jsonResponse(['error' => 'New password must be at least 10 characters.'], 422);
        }

        $stmt = $pdo->prepare('SELECT password_hash FROM users WHERE id = ?');
        $stmt->execute([$session['user_id']]);
        $hash = $stmt->fetchColumn();
        if (!$hash || !SecurityService::verifyPassword($current, $hash)) {
            jsonResponse(['error' => 'Current password is incorrect.'], 401);
        }

        $newHash = SecurityService::hashPassword($next);
        $pdo->prepare("UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?")
            ->execute([$newHash, $session['user_id']]);

        // Invalidate other sessions for security
        $pdo->prepare('DELETE FROM sessions WHERE user_id = ? AND id != ?')->execute([$session['user_id'], $session['session_id']]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'password_changed', 'user', (string) $session['user_id']);

        jsonResponse(['success' => true]);
    }

    public static function setupTotp(PDO $pdo): void
    {
        $session = requireAuth($pdo);
        $secret = SecurityService::generateTotpSecret(16);
        $pdo->prepare('UPDATE users SET totp_secret = ? WHERE id = ?')->execute([$secret, $session['user_id']]);
        $issuer = rawurlencode('Optimizers Global Admin');
        $account = rawurlencode($session['email']);
        $otpauth = "otpauth://totp/{$issuer}:{$account}?secret={$secret}&issuer={$issuer}";

        jsonResponse(['secret' => $secret, 'otpauthUrl' => $otpauth]);
    }

    public static function verifyAndEnableTotp(PDO $pdo): void
    {
        $session = requireAuth($pdo);
        $body = getJsonBody();
        $code = (string) ($body['code'] ?? '');

        $stmt = $pdo->prepare('SELECT totp_secret FROM users WHERE id = ?');
        $stmt->execute([$session['user_id']]);
        $secret = (string) $stmt->fetchColumn();

        if (!$secret || !SecurityService::verifyTotp($secret, $code)) {
            jsonResponse(['error' => 'Invalid TOTP verification code.'], 422);
        }

        $pdo->prepare('UPDATE users SET totp_enabled = 1 WHERE id = ?')->execute([$session['user_id']]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'totp_enabled', 'user', (string) $session['user_id']);
        jsonResponse(['success' => true, 'totp_enabled' => true]);
    }

    public static function disableTotp(PDO $pdo): void
    {
        $session = requireAuth($pdo);
        $pdo->prepare('UPDATE users SET totp_enabled = 0, totp_secret = NULL WHERE id = ?')->execute([$session['user_id']]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'totp_disabled', 'user', (string) $session['user_id']);
        jsonResponse(['success' => true, 'totp_enabled' => false]);
    }

    public static function requestPasswordReset(PDO $pdo): void
    {
        $body = getJsonBody();
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            jsonResponse(['error' => 'Valid email is required.'], 422);
        }

        $stmt = $pdo->prepare('SELECT id, full_name FROM users WHERE email = ? AND is_active = 1');
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user) {
            $token = SecurityService::generateToken(24);
            $tokenHash = hash('sha256', $token);
            $expires = date('Y-m-d H:i:s', time() + 3600);
            $pdo->prepare('INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, ?)')
                ->execute([$user['id'], $tokenHash, $expires]);

            // On Hostinger PHP hosting, mail() sends recovery link if configured; also log non-sensitive reset event
            $resetLink = (isHttpsRequest() ? 'https://' : 'http://') . ($_SERVER['HTTP_HOST'] ?? 'localhost') . '/admin?reset_token=' . $token;
            @mail($email, 'Optimizers Global Admin — Password Reset', "Use this link within 1 hour to reset your password:\n{$resetLink}");
            SecurityService::logAudit($pdo, (int) $user['id'], $email, 'password_reset_requested', 'auth', (string) $user['id']);
        }

        jsonResponse(['success' => true, 'message' => 'If an active account matches that email, recovery instructions have been sent.']);
    }

    public static function confirmPasswordReset(PDO $pdo): void
    {
        $body = getJsonBody();
        $token = trim((string) ($body['token'] ?? ''));
        $newPass = (string) ($body['new_password'] ?? '');
        if ($token === '' || strlen($newPass) < 10) {
            jsonResponse(['error' => 'Valid reset token and a 10+ character password are required.'], 422);
        }

        $tokenHash = hash('sha256', $token);
        $stmt = $pdo->prepare(
            "SELECT pr.id, pr.user_id, u.email FROM password_resets pr JOIN users u ON u.id = pr.user_id
             WHERE pr.token_hash = ? AND pr.used_at IS NULL AND pr.expires_at > datetime('now')"
        );
        $stmt->execute([$tokenHash]);
        $row = $stmt->fetch();
        if (!$row) {
            jsonResponse(['error' => 'Reset token is invalid or expired.'], 400);
        }

        $hash = SecurityService::hashPassword($newPass);
        $pdo->prepare("UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?")->execute([$hash, $row['user_id']]);
        $pdo->prepare("UPDATE password_resets SET used_at = datetime('now') WHERE id = ?")->execute([$row['id']]);
        $pdo->prepare('DELETE FROM sessions WHERE user_id = ?')->execute([$row['user_id']]);
        SecurityService::logAudit($pdo, (int) $row['user_id'], $row['email'], 'password_reset_completed', 'user', (string) $row['user_id']);

        jsonResponse(['success' => true]);
    }
}
