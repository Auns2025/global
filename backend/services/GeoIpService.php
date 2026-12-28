<?php
require_once __DIR__ . '/../config/config.php';

class GeoIpService
{
    public static function getClientIp(): string
    {
        $remote = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
        if (in_array($remote, TRUSTED_PROXIES, true)) {
            // Hostinger / Cloudflare / reverse proxy headers only trusted from configured proxy
            if (!empty($_SERVER['HTTP_CF_CONNECTING_IP']) && filter_var($_SERVER['HTTP_CF_CONNECTING_IP'], FILTER_VALIDATE_IP)) {
                return $_SERVER['HTTP_CF_CONNECTING_IP'];
            }
            if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
                $parts = array_map('trim', explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']));
                if (!empty($parts[0]) && filter_var($parts[0], FILTER_VALIDATE_IP)) {
                    return $parts[0];
                }
            }
        }
        return filter_var($remote, FILTER_VALIDATE_IP) ? $remote : '0.0.0.0';
    }

    /**
     * Detect approximate country from IP without blocking form submission.
     * Supports Cloudflare CF-IPCountry header when behind trusted proxy, or lightweight lookup.
     */
    public static function detectLocation(string $ip): array
    {
        $fallback = ['country' => 'Unknown', 'country_code' => 'XX', 'region' => ''];

        // Trusted CDN country header if present
        $remote = $_SERVER['REMOTE_ADDR'] ?? '';
        if (in_array($remote, TRUSTED_PROXIES, true) && !empty($_SERVER['HTTP_CF_IPCOUNTRY'])) {
            $cc = strtoupper(trim($_SERVER['HTTP_CF_IPCOUNTRY']));
            $map = self::countryMap();
            if (isset($map[$cc])) {
                return ['country' => $map[$cc], 'country_code' => $cc, 'region' => ''];
            }
        }

        if ($ip === '127.0.0.1' || $ip === '::1' || filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) === false) {
            return $fallback;
        }

        // Non-blocking quick lookup (1.5s timeout) via ip-api.com (no API key required for server-side low-volume)
        try {
            $ctx = stream_context_create(['http' => ['timeout' => 1.5, 'ignore_errors' => true]]);
            $raw = @file_get_contents('http://ip-api.com/json/' . urlencode($ip) . '?fields=status,country,countryCode,regionName', false, $ctx);
            if ($raw) {
                $data = json_decode($raw, true);
                if (($data['status'] ?? '') === 'success' && !empty($data['country'])) {
                    return [
                        'country' => (string) $data['country'],
                        'country_code' => strtoupper((string) ($data['countryCode'] ?? 'XX')),
                        'region' => (string) ($data['regionName'] ?? ''),
                    ];
                }
            }
        } catch (Throwable $e) {
            // Fall through gracefully
        }

        return $fallback;
    }

    public static function detectDevice(string $ua): string
    {
        $uaLower = strtolower($ua);
        if (preg_match('/ipad|tablet|playbook|silk/i', $uaLower)) {
            return 'tablet';
        }
        if (preg_match('/mobile|iphone|ipod|android.*mobile|windows phone/i', $uaLower)) {
            return 'mobile';
        }
        return 'desktop';
    }

    public static function classifyTrafficSource(string $referrer, string $utmSource, string $utmMedium): string
    {
        $src = strtolower(trim($utmSource));
        $med = strtolower(trim($utmMedium));
        $ref = strtolower(trim($referrer));

        if ($src !== '') {
            if (str_contains($src, 'google') && ($med === 'cpc' || $med === 'ppc' || str_contains($med, 'paid'))) return 'Google Ads';
            if (str_contains($src, 'google')) return 'Google Search';
            if (str_contains($src, 'facebook') || $src === 'fb') return 'Facebook';
            if (str_contains($src, 'instagram') || $src === 'ig') return 'Instagram';
            if (str_contains($src, 'linkedin')) return 'LinkedIn';
            return 'Other Campaigns';
        }

        if ($ref === '') {
            return 'Direct Traffic';
        }
        if (str_contains($ref, 'google.')) return 'Google Search';
        if (str_contains($ref, 'facebook.') || str_contains($ref, 'fb.com')) return 'Facebook';
        if (str_contains($ref, 'instagram.')) return 'Instagram';
        if (str_contains($ref, 'linkedin.')) return 'LinkedIn';
        return 'Referral Traffic';
    }

    private static function countryMap(): array
    {
        return [
            'AE' => 'United Arab Emirates',
            'PK' => 'Pakistan',
            'IN' => 'India',
            'US' => 'United States',
            'GB' => 'United Kingdom',
            'SA' => 'Saudi Arabia',
            'QA' => 'Qatar',
            'OM' => 'Oman',
            'KW' => 'Kuwait',
            'BH' => 'Bahrain',
            'CA' => 'Canada',
            'AU' => 'Australia',
            'DE' => 'Germany',
            'FR' => 'France',
            'SG' => 'Singapore',
        ];
    }
}
