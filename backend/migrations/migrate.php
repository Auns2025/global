<?php

function tableHasColumn(PDO $pdo, string $table, string $column): bool
{
    $stmt = $pdo->query("PRAGMA table_info({$table})");
    foreach ($stmt->fetchAll() as $col) {
        if (($col['name'] ?? '') === $column) {
            return true;
        }
    }
    return false;
}

function tableExists(PDO $pdo, string $table): bool
{
    $stmt = $pdo->prepare("SELECT name FROM sqlite_master WHERE type='table' AND name=?");
    $stmt->execute([$table]);
    return (bool) $stmt->fetchColumn();
}

/**
 * Non-destructive schema migrations for existing SQLite databases.
 */
function runSchemaMigrations(PDO $pdo): void
{
    // 1. Projects table additions
    if (tableExists($pdo, 'projects')) {
        if (!tableHasColumn($pdo, 'projects', 'card_title')) {
            $pdo->exec("ALTER TABLE projects ADD COLUMN card_title TEXT DEFAULT ''");
            $pdo->exec("UPDATE projects SET card_title = title WHERE card_title = ''");
        }
        if (!tableHasColumn($pdo, 'projects', 'project_year')) {
            $pdo->exec("ALTER TABLE projects ADD COLUMN project_year TEXT DEFAULT '2026'");
            $pdo->exec("UPDATE projects SET project_year = CASE WHEN length(completion_date) >= 4 THEN substr(completion_date, 1, 4) ELSE '2026' END");
        }
        if (!tableHasColumn($pdo, 'projects', 'image_alt')) {
            $pdo->exec("ALTER TABLE projects ADD COLUMN image_alt TEXT DEFAULT ''");
            $pdo->exec("UPDATE projects SET image_alt = title WHERE image_alt = ''");
        }
        if (!tableHasColumn($pdo, 'projects', 'show_on_homepage')) {
            $pdo->exec("ALTER TABLE projects ADD COLUMN show_on_homepage INTEGER NOT NULL DEFAULT 1");
        }
    }

    // 2. Leads table additions (Phone country vs IP country kept separate)
    if (tableExists($pdo, 'leads')) {
        $leadCols = [
            'phone_original' => "TEXT DEFAULT ''",
            'phone_e164' => "TEXT DEFAULT ''",
            'phone_country_code' => "TEXT DEFAULT ''",
            'phone_country_name' => "TEXT DEFAULT 'Unknown'",
            'phone_iso_code' => "TEXT DEFAULT 'XX'",
            'ip_country' => "TEXT DEFAULT 'Unknown'",
            'ip_country_code' => "TEXT DEFAULT 'XX'",
            'country_detection_source' => "TEXT DEFAULT 'none'",
        ];
        foreach ($leadCols as $col => $def) {
            if (!tableHasColumn($pdo, 'leads', $col)) {
                $pdo->exec("ALTER TABLE leads ADD COLUMN {$col} {$def}");
            }
        }
        $pdo->exec("UPDATE leads SET ip_country = country, ip_country_code = country_code WHERE ip_country = 'Unknown' AND country != 'Unknown'");
        $pdo->exec("UPDATE leads SET phone_original = phone WHERE phone_original = '' AND phone != ''");
    }

    // 3. Pages table additions (prevent missing column errors on update)
    if (tableExists($pdo, 'pages')) {
        if (!tableHasColumn($pdo, 'pages', 'subtitle')) {
            $pdo->exec("ALTER TABLE pages ADD COLUMN subtitle TEXT DEFAULT ''");
        }
        if (!tableHasColumn($pdo, 'pages', 'link_url')) {
            $pdo->exec("ALTER TABLE pages ADD COLUMN link_url TEXT DEFAULT ''");
            $pdo->exec("UPDATE pages SET link_url = slug WHERE link_url = ''");
        }
    }

    // 4. Ensure homepage_max_projects = 3
    if (tableExists($pdo, 'website_settings')) {
        $pdo->prepare("INSERT INTO website_settings (setting_key, setting_value) VALUES ('homepage_max_projects', '3') ON CONFLICT(setting_key) DO UPDATE SET setting_value = '3'")
            ->execute();
    }
}
