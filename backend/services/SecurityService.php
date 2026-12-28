<?php
require_once __DIR__ . '/../config/config.php';

class SecurityService
{
    public static function hashPassword(string $password): string
    {
        if (defined('PASSWORD_ARGON2ID')) {
            return password_hash($password, PASSWORD_ARGON2ID, [
                'memory_cost' => 65536,
                'time_cost' => 4,
                'threads' => 2,
            ]);
        }
        return password_hash($password, PASSWORD_DEFAULT);
    }

    public static function verifyPassword(string $password, string $hash): bool
    {
        return password_verify($password, $hash);
    }

    public static function hashIp(string $ip): string
    {
        return hash('sha256', $ip . '|og_salt_v1');
    }

    public static function generateToken(int $bytes = 32): string
    {
        return bin2hex(random_bytes($bytes));
    }

    public static function setSessionCookie(string $sessionId, int $ttl = SESSION_TTL_SECONDS): void
    {
        $secure = isHttpsRequest();
        setcookie(SESSION_COOKIE_NAME, $sessionId, [
            'expires' => time() + $ttl,
            'path' => '/',
            'domain' => '',
            'secure' => $secure,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    }

    public static function clearSessionCookie(): void
    {
        $secure = isHttpsRequest();
        setcookie(SESSION_COOKIE_NAME, '', [
            'expires' => time() - 3600,
            'path' => '/',
            'domain' => '',
            'secure' => $secure,
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    }

    public static function logAudit(PDO $pdo, ?int $userId, string $email, string $action, string $entityType = '', string $entityId = '', string $details = '', string $ipHash = ''): void
    {
        try {
            $stmt = $pdo->prepare(
                'INSERT INTO audit_logs (user_id, user_email, action, entity_type, entity_id, details, ip_hash) VALUES (?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([$userId, $email, $action, $entityType, $entityId, $details, $ipHash]);
        } catch (Throwable $e) {
            // Never crash primary action due to audit write
        }
    }

    public static function slugify(string $text): string
    {
        $text = strtolower(trim($text));
        $text = preg_replace('/[^a-z0-9]+/', '-', $text);
        return trim($text, '-') ?: 'item-' . substr(bin2hex(random_bytes(3)), 0, 6);
    }

    /**
     * Sanitize SVG XML to strip scripts, event handlers, javascript: URIs, and foreignObject.
     */
    public static function sanitizeSvg(string $svgContent): ?string
    {
        if (stripos($svgContent, '<svg') === false) {
            return null;
        }
        // Strip script, foreignObject, iframe, object, embed tags
        $cleaned = preg_replace('#<(script|foreignObject|iframe|object|embed|link|meta)[^>]*>.*?</\1>#is', '', $svgContent);
        $cleaned = preg_replace('#<(script|foreignObject|iframe|object|embed|link|meta)[^>]*/?>#is', '', $cleaned);
        // Strip on* event handlers
        $cleaned = preg_replace('/\s+on[a-z]+\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $cleaned);
        // Strip javascript: or data:text/html URIs
        $cleaned = preg_replace('/(href|xlink:href|src)\s*=\s*["\']\s*(?:javascript:|data:text\/html)[^"\']*["\']/i', '', $cleaned);
        return $cleaned;
    }

    // ---- Pure PHP RFC 6238 TOTP (Base32 + HMAC-SHA1) ----
    public static function generateTotpSecret(int $length = 16): string
    {
        $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
        $secret = '';
        for ($i = 0; $i < $length; $i++) {
            $secret .= $alphabet[random_int(0, 31)];
        }
        return $secret;
    }

    private static function base32Decode(string $secret): string
    {
        $alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
        $secret = strtoupper(preg_replace('/[^A-Z2-7]/', '', $secret));
        $binary = '';
        foreach (str_split($secret) as $char) {
            $pos = strpos($alphabet, $char);
            if ($pos === false) continue;
            $binary .= str_pad(decbin($pos), 5, '0', STR_PAD_LEFT);
        }
        $bytes = '';
        foreach (str_split($binary, 8) as $chunk) {
            if (strlen($chunk) === 8) {
                $bytes .= chr(bindec($chunk));
            }
        }
        return $bytes;
    }

    public static function getTotpCode(string $secret, ?int $timeSlice = null): string
    {
        $timeSlice = $timeSlice ?? (int) floor(time() / 30);
        $key = self::base32Decode($secret);
        $timeBytes = pack('N*', 0) . pack('N*', $timeSlice);
        $hm = hash_hmac('sha1', $timeBytes, $key, true);
        $offset = ord(substr($hm, -1)) & 0x0F;
        $hashpart = substr($hm, $offset, 4);
        $value = unpack('N', $hashpart)[1] & 0x7FFFFFFF;
        return str_pad((string) ($value % 1000000), 6, '0', STR_PAD_LEFT);
    }

    public static function verifyTotp(string $secret, string $code): bool
    {
        $code = preg_replace('/\s+/', '', $code);
        if (!preg_match('/^\d{6}$/', $code)) {
            return false;
        }
        $currentSlice = (int) floor(time() / 30);
        for ($i = -1; $i <= 1; $i++) {
            if (hash_equals(self::getTotpCode($secret, $currentSlice + $i), $code)) {
                return true;
            }
        }
        return false;
    }
}
