<?php

class PhoneService
{
    // Canadian NPA area codes for accurate +1 disambiguation
    private const CANADA_NPA = [
        '204', '226', '236', '249', '250', '263', '289', '306', '343', '354', '365', '367',
        '368', '403', '416', '418', '431', '437', '438', '450', '468', '474', '506', '514',
        '519', '548', '579', '581', '587', '604', '613', '639', '647', '672', '683', '705',
        '709', '742', '753', '778', '780', '782', '807', '819', '825', '867', '873', '902',
        '905',
    ];

    private const DIALING_CODES = [
        '971' => ['AE', 'United Arab Emirates', '+971', 9, 9],
        '966' => ['SA', 'Saudi Arabia', '+966', 9, 9],
        '974' => ['QA', 'Qatar', '+974', 8, 8],
        '973' => ['BH', 'Bahrain', '+973', 8, 8],
        '965' => ['KW', 'Kuwait', '+965', 8, 8],
        '968' => ['OM', 'Oman', '+968', 8, 8],
        '962' => ['JO', 'Jordan', '+962', 9, 9],
        '961' => ['LB', 'Lebanon', '+961', 7, 8],
        '972' => ['IL', 'Israel', '+972', 8, 9],
        '977' => ['NP', 'Nepal', '+977', 8, 10],
        '880' => ['BD', 'Bangladesh', '+880', 10, 10],
        '92'  => ['PK', 'Pakistan', '+92', 10, 10],
        '91'  => ['IN', 'India', '+91', 10, 10],
        '44'  => ['GB', 'United Kingdom', '+44', 10, 10],
        '61'  => ['AU', 'Australia', '+61', 9, 9],
        '49'  => ['DE', 'Germany', '+49', 7, 12],
        '33'  => ['FR', 'France', '+33', 9, 9],
        '39'  => ['IT', 'Italy', '+39', 8, 11],
        '34'  => ['ES', 'Spain', '+34', 9, 9],
        '31'  => ['NL', 'Netherlands', '+31', 9, 9],
        '41'  => ['CH', 'Switzerland', '+41', 9, 9],
        '46'  => ['SE', 'Sweden', '+46', 7, 10],
        '47'  => ['NO', 'Norway', '+47', 8, 8],
        '45'  => ['DK', 'Denmark', '+45', 8, 8],
        '65'  => ['SG', 'Singapore', '+65', 8, 8],
        '60'  => ['MY', 'Malaysia', '+60', 9, 10],
        '62'  => ['ID', 'Indonesia', '+62', 8, 12],
        '63'  => ['PH', 'Philippines', '+63', 10, 10],
        '66'  => ['TH', 'Thailand', '+66', 9, 9],
        '81'  => ['JP', 'Japan', '+81', 9, 10],
        '82'  => ['KR', 'South Korea', '+82', 9, 10],
        '86'  => ['CN', 'China', '+86', 11, 11],
        '20'  => ['EG', 'Egypt', '+20', 9, 10],
        '27'  => ['ZA', 'South Africa', '+27', 9, 9],
        '234' => ['NG', 'Nigeria', '+234', 10, 10],
        '254' => ['KE', 'Kenya', '+254', 9, 9],
        '90'  => ['TR', 'Turkey', '+90', 10, 10],
        '55'  => ['BR', 'Brazil', '+55', 10, 11],
        '52'  => ['MX', 'Mexico', '+52', 10, 10],
        '64'  => ['NZ', 'New Zealand', '+64', 8, 10],
        '353' => ['IE', 'Ireland', '+353', 9, 9],
        '7'   => ['RU', 'Russia', '+7', 10, 10],
    ];

    /**
     * Parse and validate an international phone number server-side.
     */
    public static function parse(string $rawPhone, ?string $frontendIso = null, ?string $frontendDial = null): array
    {
        $trimmed = trim($rawPhone);
        $digits = preg_replace('/\D+/', '', $trimmed) ?? '';

        if ($trimmed === '' || strlen($digits) < 7 || strlen($digits) > 16) {
            return [
                'valid' => false,
                'original' => $trimmed,
                'e164' => '',
                'country_code' => '',
                'country_name' => 'Unknown',
                'iso_code' => 'XX',
                'source' => 'invalid',
            ];
        }

        // Handle 00 international prefix -> +
        $normalizedInput = str_starts_with($trimmed, '00') ? '+' . substr($digits, 2) : $trimmed;
        if (!str_starts_with($normalizedInput, '+') && $frontendDial) {
            $dialDigits = preg_replace('/\D+/', '', $frontendDial);
            $national = ltrim($digits, '0');
            $digits = $dialDigits . $national;
            $e164 = '+' . $digits;
        } else {
            $e164 = '+' . $digits;
        }

        // +1 North American Numbering Plan disambiguation (US vs Canada vs Caribbean)
        if (str_starts_with($digits, '1') && strlen($digits) === 11) {
            $npa = substr($digits, 1, 3);
            if (in_array($npa, self::CANADA_NPA, true)) {
                return [
                    'valid' => true,
                    'original' => $trimmed,
                    'e164' => $e164,
                    'country_code' => '+1',
                    'country_name' => 'Canada',
                    'iso_code' => 'CA',
                    'source' => 'server_nanp_parse',
                ];
            }
            if ($frontendIso && strtoupper($frontendIso) === 'CA') {
                return [
                    'valid' => true,
                    'original' => $trimmed,
                    'e164' => $e164,
                    'country_code' => '+1',
                    'country_name' => 'Canada',
                    'iso_code' => 'CA',
                    'source' => 'client_hint',
                ];
            }
            return [
                'valid' => true,
                'original' => $trimmed,
                'e164' => $e164,
                'country_code' => '+1',
                'country_name' => 'United States',
                'iso_code' => 'US',
                'source' => 'server_nanp_parse',
            ];
        }

        // Match longest prefix first
        $codes = self::DIALING_CODES;
        uksort($codes, fn($a, $b) => strlen((string) $b) <=> strlen((string) $a));

        foreach ($codes as $prefix => [$iso, $name, $dial, $minLen, $maxLen]) {
            $prefixStr = (string) $prefix;
            if (str_starts_with($digits, $prefixStr)) {
                $national = substr($digits, strlen($prefixStr));
                $len = strlen($national);
                if ($len < max(6, $minLen - 1) || $len > $maxLen + 1) {
                    return [
                        'valid' => false,
                        'original' => $trimmed,
                        'e164' => $e164,
                        'country_code' => $dial,
                        'country_name' => $name,
                        'iso_code' => $iso,
                        'source' => 'server_length_check',
                    ];
                }
                return [
                    'valid' => true,
                    'original' => $trimmed,
                    'e164' => $e164,
                    'country_code' => $dial,
                    'country_name' => $name,
                    'iso_code' => $iso,
                    'source' => 'server_prefix_parse',
                ];
            }
        }

        return [
            'valid' => strlen($digits) >= 7,
            'original' => $trimmed,
            'e164' => $e164,
            'country_code' => $frontendDial ?: '',
            'country_name' => 'Unknown',
            'iso_code' => strtoupper($frontendIso ?: 'XX'),
            'source' => $frontendIso ? 'client_hint' : 'fallback',
        ];
    }
}
