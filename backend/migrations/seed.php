<?php
require_once __DIR__ . '/../config/database.php';

function runDatabaseMigrationsAndSeed(PDO $pdo): void
{
    $schemaSql = file_get_contents(__DIR__ . '/schema.sql');
    $pdo->exec($schemaSql);

    // 1. Seed Roles
    $roles = [
        ['Super Admin', 'super_admin', 'Full system access including security, users, and backups'],
        ['Content Manager', 'content_manager', 'Manage pages, services, portfolio projects, media, and navigation'],
        ['Marketing Manager', 'marketing_manager', 'Manage SEO, analytics, campaigns, and theme appearance'],
        ['Sales Manager', 'sales_manager', 'Manage CRM leads, pipeline stages, notes, and exports'],
        ['Viewer', 'viewer', 'Read-only access to dashboard, analytics, and content previews'],
    ];
    $roleStmt = $pdo->prepare('INSERT OR IGNORE INTO roles (name, slug, description) VALUES (?, ?, ?)');
    foreach ($roles as $r) {
        $roleStmt->execute($r);
    }

    // 2. Seed Permissions & Role Mapping
    $perms = [
        ['dashboard.view', 'View Dashboard & Analytics'],
        ['leads.view', 'View CRM Leads'],
        ['leads.manage', 'Create, Edit, Move & Export Leads'],
        ['cms.view', 'View CMS Content'],
        ['cms.manage', 'Edit Pages, Services, Projects & Media'],
        ['theme.manage', 'Customize & Publish Global Theme'],
        ['seo.manage', 'Manage SEO & Sitemaps'],
        ['admin.users', 'Manage Users & Roles'],
        ['admin.security', 'Manage Security, Backups & Settings'],
    ];
    $permStmt = $pdo->prepare('INSERT OR IGNORE INTO permissions (slug, label) VALUES (?, ?)');
    foreach ($perms as $p) {
        $permStmt->execute($p);
    }

    $roleIds = $pdo->query('SELECT slug, id FROM roles')->fetchAll(PDO::FETCH_KEY_PAIR);
    $permIds = $pdo->query('SELECT slug, id FROM permissions')->fetchAll(PDO::FETCH_KEY_PAIR);
    $rpStmt = $pdo->prepare('INSERT OR IGNORE INTO role_permissions (role_id, permission_id) VALUES (?, ?)');

    $matrix = [
        'super_admin' => array_keys($permIds),
        'content_manager' => ['dashboard.view', 'cms.view', 'cms.manage'],
        'marketing_manager' => ['dashboard.view', 'leads.view', 'cms.view', 'theme.manage', 'seo.manage'],
        'sales_manager' => ['dashboard.view', 'leads.view', 'leads.manage'],
        'viewer' => ['dashboard.view', 'leads.view', 'cms.view'],
    ];
    foreach ($matrix as $rSlug => $pSlugs) {
        if (!isset($roleIds[$rSlug])) continue;
        foreach ($pSlugs as $pSlug) {
            if (isset($permIds[$pSlug])) {
                $rpStmt->execute([$roleIds[$rSlug], $permIds[$pSlug]]);
            }
        }
    }

    // 3. Seed 11 Project Categories
    $categories = [
        ['Website Development', 'website-development', 1],
        ['WordPress', 'wordpress', 2],
        ['Shopify', 'shopify', 3],
        ['Custom Development', 'custom-development', 4],
        ['Graphic Design', 'graphic-design', 5],
        ['Branding', 'branding', 6],
        ['Social Media Marketing', 'social-media-marketing', 7],
        ['AI Video Production', 'ai-video-production', 8],
        ['Reels and Video Editing', 'reels-and-video-editing', 9],
        ['Digital Marketing', 'digital-marketing', 10],
        ['Advertising Campaigns', 'advertising-campaigns', 11],
    ];
    $catStmt = $pdo->prepare('INSERT OR IGNORE INTO project_categories (name, slug, sort_order) VALUES (?, ?, ?)');
    foreach ($categories as $c) {
        $catStmt->execute($c);
    }

    // 4. Seed Existing 3 Portfolio Projects from src/data/projects.js (idempotent)
    $catMap = $pdo->query('SELECT slug, id FROM project_categories')->fetchAll(PDO::FETCH_KEY_PAIR);
    $existingProjectsCount = (int) $pdo->query('SELECT COUNT(*) FROM projects')->fetchColumn();
    if ($existingProjectsCount === 0) {
        $projStmt = $pdo->prepare(
            'INSERT INTO projects (
                category_id, title, slug, client_name, industry, category_name,
                short_description, detailed_description, cover_image, desktop_screenshot,
                mobile_screenshot, gallery_json, live_url, technologies_json, services_json,
                completion_date, seo_title, seo_description, is_featured, status, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $initialProjects = [
            [
                $catMap['website-development'] ?? null,
                'Tripline Businessmen Services',
                'tripline-businessmen-services',
                'Tripline Businessmen Services',
                'Corporate & Business Setup',
                'Website Development',
                'Business setup and corporate consultancy firm based in the UAE (primarily operating in Ajman and Dubai).',
                'Complete digital presence engineered for Tripline Businessmen Services, featuring clear service pathways for UAE company formation, PRO services, and consultation lead capture.',
                '/images/projects/tripline-businessmen-services.jpg',
                '/images/projects/tripline-businessmen-services.jpg',
                '/images/projects/tripline-businessmen-services.jpg',
                json_encode(['/images/projects/tripline-businessmen-services.jpg']),
                'https://optimizersglobal.com',
                json_encode(['React', 'JavaScript', 'Tailwind CSS']),
                json_encode(['Website Development', 'UI/UX Design', 'Technical SEO']),
                '2026-02-01',
                'Tripline Businessmen Services | Optimizers Global Case Study',
                'Corporate business setup website built for Tripline Businessmen Services in the UAE.',
                1,
                'published',
                1,
            ],
            [
                $catMap['website-development'] ?? null,
                'PERG Building Contracting',
                'perg-building-contracting',
                'PERG Building Contracting LLC',
                'Construction & MEP Engineering',
                'Website Development',
                'Corporate website for PERG Building Contracting LLC in Dubai, UAE, showcasing electromechanical engineering, MEP contracting and technical services.',
                'B2B corporate engineering website designed for PERG Building Contracting LLC in Dubai, highlighting MEP capabilities, project standards, and inquiry channels.',
                '/images/projects/perg-building-contracting.jpg',
                '/images/projects/perg-building-contracting.jpg',
                '/images/projects/perg-building-contracting.jpg',
                json_encode(['/images/projects/perg-building-contracting.jpg']),
                'https://optimizersglobal.com',
                json_encode(['React', 'JavaScript', 'Tailwind CSS']),
                json_encode(['Website Development', 'Corporate Branding', 'SEO Foundations']),
                '2026-03-01',
                'PERG Building Contracting LLC | Optimizers Global Portfolio',
                'Corporate MEP engineering website built for PERG Building Contracting LLC in Dubai, UAE.',
                1,
                'published',
                2,
            ],
            [
                $catMap['website-development'] ?? null,
                'Floor Crafts',
                'floor-crafts',
                'Floor Crafts',
                'Commercial Flooring & Interiors',
                'Website Development',
                'Professional website for Floor Crafts featuring commercial flooring solutions, smart flooring options for modern office and commercial spaces.',
                'Modern commercial catalog and consultation website for Floor Crafts, organizing smart flooring solutions for office and commercial interiors.',
                '/images/projects/floor-crafts.jpg',
                '/images/projects/floor-crafts.jpg',
                '/images/projects/floor-crafts.jpg',
                json_encode(['/images/projects/floor-crafts.jpg']),
                'https://optimizersglobal.com',
                json_encode(['React', 'JavaScript', 'Tailwind CSS']),
                json_encode(['Website Development', 'Product Presentation', 'Lead Capture']),
                '2026-04-01',
                'Floor Crafts | Commercial Flooring Website Portfolio',
                'Commercial and smart flooring website designed by Optimizers Global.',
                1,
                'published',
                3,
            ],
        ];
        foreach ($initialProjects as $proj) {
            $projStmt->execute($proj);
        }
    }

    // 5. Seed Default Published Theme (matches existing Optimizers Global design tokens)
    $themeCount = (int) $pdo->query('SELECT COUNT(*) FROM theme_settings')->fetchColumn();
    if ($themeCount === 0) {
        $defaultTheme = [
            'primaryColor' => '#E26D22',
            'secondaryColor' => '#3DADEC',
            'accentColor' => '#FF4D0A',
            'backgroundColor' => '#FAF9F6',
            'headingColor' => '#111111',
            'paragraphColor' => '#555555',
            'headingFont' => 'Montserrat',
            'bodyFont' => 'Montserrat',
            'baseFontSize' => '16px',
            'buttonRadius' => '9999px',
            'cardRadius' => '16px',
            'sectionSpacing' => '96px',
            'headerStyle' => 'sticky-glass',
            'footerStyle' => 'light-editorial',
            'logoUrl' => '/images/logo_global.png',
            'faviconUrl' => '/images/logo.png',
            'animationIntensity' => 'balanced',
            'sectionVisibility' => [
                'hero' => true,
                'consultation' => true,
                'expertise' => true,
                'services' => true,
                'webdev' => true,
                'process' => true,
                'coverage' => true,
                'industries' => true,
                'portfolio' => true,
                'insights' => true,
                'clients' => true,
                'tech' => true,
                'faq' => true,
                'cta' => true,
            ],
        ];
        $json = json_encode($defaultTheme, JSON_UNESCAPED_SLASHES);
        $pdo->prepare('INSERT INTO theme_settings (status, settings_json) VALUES (?, ?)')->execute(['published', $json]);
        $pdo->prepare('INSERT INTO theme_settings (status, settings_json) VALUES (?, ?)')->execute(['draft', $json]);
        $pdo->prepare('INSERT INTO theme_revisions (settings_json, note) VALUES (?, ?)')->execute([$json, 'Initial Optimizers Global Default Theme']);
    }

    // 6. Seed Default Website Settings & Contact/WhatsApp Configuration
    $defaults = [
        'site_name' => 'Optimizers Global LLC',
        'site_tagline' => 'Digital Strategy, Creative Excellence & Performance',
        'contact_email' => 'info@optimizersglobal.com',
        'contact_phone' => '+971 4 123 4567',
        'whatsapp_number' => '+97141234567',
        'whatsapp_url' => 'https://wa.me/97141234567',
        'office_location' => 'Dubai, United Arab Emirates',
        'social_linkedin' => 'https://www.linkedin.com',
        'social_instagram' => 'https://www.instagram.com',
        'social_facebook' => 'https://www.facebook.com',
        'cta_primary_label' => 'Get Free Consultation',
        'cta_primary_href' => '/contact',
        'email_notifications_enabled' => '1',
        'notification_email' => 'info@optimizersglobal.com',
        'privacy_consent_required' => '1',
    ];
    $wsStmt = $pdo->prepare('INSERT OR IGNORE INTO website_settings (setting_key, setting_value) VALUES (?, ?)');
    foreach ($defaults as $k => $v) {
        $wsStmt->execute([$k, $v]);
    }

    // 7. Seed Navigation (replacing Blog with Projects)
    $navCount = (int) $pdo->query('SELECT COUNT(*) FROM navigation')->fetchColumn();
    if ($navCount === 0) {
        $navItems = [
            ['header', 'Home', '/', 1, 1],
            ['header', 'Services', '/services', 1, 2],
            ['header', 'About', '/about-us', 1, 3],
            ['header', 'Case Studies', '#case-studies', 1, 4],
            ['header', 'Projects', '/projects', 1, 5],
            ['header', 'Contact', '/contact', 1, 6],
            ['footer', 'About Us', '/about-us', 1, 1],
            ['footer', 'Services', '/services', 1, 2],
            ['footer', 'Projects', '/projects', 1, 3],
            ['footer', 'Contact', '/contact', 1, 4],
            ['footer', 'Privacy Policy', '/privacy-policy', 1, 5],
            ['footer', 'Terms & Conditions', '/terms-and-conditions', 1, 6],
        ];
        $nStmt = $pdo->prepare('INSERT INTO navigation (location, label, href, is_visible, sort_order) VALUES (?, ?, ?, ?, ?)');
        foreach ($navItems as $n) {
            $nStmt->execute($n);
        }
    }

    // 8. Seed Core Pages & CMS Sections
    $pagesCount = (int) $pdo->query('SELECT COUNT(*) FROM pages')->fetchColumn();
    if ($pagesCount === 0) {
        $corePages = [
            ['Homepage', '/', 'home', 'published', 1],
            ['Services', '/services', 'services', 'published', 2],
            ['Projects', '/projects', 'projects', 'published', 3],
            ['About Us', '/about-us', 'about', 'published', 4],
            ['Contact', '/contact', 'contact', 'published', 5],
            ['Privacy Policy', '/privacy-policy', 'legal', 'published', 6],
            ['Terms & Conditions', '/terms-and-conditions', 'legal', 'published', 7],
        ];
        $pStmt = $pdo->prepare('INSERT INTO pages (title, slug, template, status, sort_order) VALUES (?, ?, ?, ?, ?)');
        foreach ($corePages as $pg) {
            $pStmt->execute($pg);
        }
    }

    $secCount = (int) $pdo->query('SELECT COUNT(*) FROM page_sections')->fetchColumn();
    if ($secCount === 0) {
        $sections = [
            ['/', 'hero', 'Digital Strategy, Creative Excellence & Performance', 'Rooted in the UAE with a global outlook.', ['ctaText' => 'Get Free Consultation', 'ctaHref' => '/contact'], 1],
            ['/', 'portfolio', 'Featured Digital Solutions We Build.', 'Explore some of our recent work across web development, e-commerce, custom web apps, and performance marketing in UAE.', ['eyebrow' => 'OUR PORTFOLIO'], 2],
            ['/', 'testimonials', 'Trusted by Ambitious Businesses', 'Client partnerships across UAE and international markets.', ['items' => []], 3],
            ['/', 'case-studies', 'Selected Growth Outcomes', 'Strategy, creative execution, and technical delivery.', ['items' => []], 4],
            ['/', 'client-logos', 'Organizations We Support', 'Approved partner and client marks.', ['items' => []], 5],
            ['/', 'faqs', 'Frequently Asked Questions', 'Clear answers on strategy, timelines, and retainers.', ['items' => [
                ['q' => 'How does Optimizers Global approach a new project?', 'a' => 'We start with commercial discovery, technical audits, and clear channel priorities before recommending budgets or builds.'],
                ['q' => 'Do you work with businesses outside the UAE?', 'a' => 'Yes. While our primary hub is in Dubai, UAE, we support international businesses across regions.'],
            ]], 6],
            ['/about-us', 'about-hero', 'Built for Ambitious Brands. Driven by Meaningful Growth.', 'Optimizers Global brings strategy, creativity, technology and performance together.', ['eyebrow' => 'ABOUT OPTIMIZERS GLOBAL'], 1],
            ['/contact', 'contact-hero', 'Every Great Partnership Starts With a Conversation.', 'Share your business goals with our team.', ['eyebrow' => 'GET IN TOUCH'], 1],
        ];
        $sStmt = $pdo->prepare(
            'INSERT INTO page_sections (page_slug, section_key, title, subtitle, content_json, sort_order) VALUES (?, ?, ?, ?, ?, ?)'
        );
        foreach ($sections as $s) {
            $sStmt->execute([$s[0], $s[1], $s[2], $s[3], json_encode($s[4]), $s[5]]);
        }
    }

    // 9. Seed Core SEO Settings
    $seoCount = (int) $pdo->query('SELECT COUNT(*) FROM seo_settings')->fetchColumn();
    if ($seoCount === 0) {
        $seoRows = [
            ['page', '/', 'Optimizers Global | Digital Strategy, Creative Excellence & Performance', 'Optimizers Global is an international digital marketing and business growth agency rooted in the UAE.', '/', '/images/hero-optimized.webp', 'index, follow'],
            ['page', '/services', 'Digital Marketing Services | Optimizers Global', 'Explore digital marketing, SEO, paid media, branding and web development services from Optimizers Global.', '/services', '/images/services/gallery/service-01-strategy.webp', 'index, follow'],
            ['page', '/projects', 'Projects & Portfolio | Optimizers Global', 'Explore websites, Shopify stores, WordPress platforms and custom web applications built by Optimizers Global.', '/projects', '/images/projects/tripline-businessmen-services.jpg', 'index, follow'],
            ['page', '/about-us', 'About Optimizers Global | International Digital Marketing Agency', 'Meet Optimizers Global, an international digital marketing agency bringing together strategy, SEO, paid media, branding and web development.', '/about-us', '/images/hero-optimized.webp', 'index, follow'],
            ['page', '/contact', 'Contact Optimizers Global | Digital Marketing Consultation', 'Contact Optimizers Global to discuss SEO, paid advertising, branding, social media marketing and website development.', '/contact', '/images/hero-optimized.webp', 'index, follow'],
            ['page', '/services/wordpress-development', 'WordPress Development Dubai, UAE | Optimizers Global', 'Custom WordPress development in Dubai and the UAE. Build responsive, SEO-ready websites and WooCommerce stores with Optimizers Global.', '/services/wordpress-development', '/images/services/gallery/service-05-web.webp', 'index, follow'],
            ['page', '/services/shopify-development', 'Shopify Development Dubai, UAE | Optimizers Global', 'Custom Shopify development in Dubai and the UAE. Build responsive, SEO-ready online stores with tailored themes and integrations.', '/services/shopify-development', '/images/services/shopify/shopify-fashion-store.webp', 'index, follow'],
            ['page', '/services/custom-web-development', 'Custom Web Development Services | Optimizers Global', 'Custom web development services by Optimizers Global. Build bespoke websites, web apps, portals, dashboards and API integrations.', '/services/custom-web-development', '/images/services/gallery/service-05-web.webp', 'index, follow'],
        ];
        $seoStmt = $pdo->prepare(
            'INSERT INTO seo_settings (entity_type, entity_key, meta_title, meta_description, slug, og_image, robots) VALUES (?, ?, ?, ?, ?, ?, ?)'
        );
        foreach ($seoRows as $sr) {
            $seoStmt->execute($sr);
        }
    }
}
