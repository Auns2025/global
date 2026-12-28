# Optimizers Global — CMS, CRM & Hostinger Deployment Guide

## Architecture Overview

- **Frontend:** React 19, Vite, Tailwind CSS, Framer Motion, GSAP, Recharts, Lucide React
- **Backend:** PHP 8.2+ REST API (`public/api/index.php` + `backend/`)
- **Database:** SQLite via PHP PDO (`private/database/optimizers.sqlite`) with WAL mode enabled
- **Hosting Target:** Hostinger Shared / Cloud PHP hosting (no permanently running Node.js server required in production)

---

## Directory Structure

```text
e:\Agency\
├── backend/
│   ├── config/          # config.php, database.php (PDO SQLite WAL)
│   ├── controllers/     # Install, Auth, Dashboard, Leads, Projects, Cms, Theme, Seo, Media, Admin
│   ├── middleware/      # AuthMiddleware.php (Session, CSRF, RBAC)
│   ├── migrations/      # schema.sql (24 tables) & seed.php (idempotent)
│   └── services/        # SecurityService.php, GeoIpService.php, BackupService.php
├── private/             # Protected by .htaccess (Require all denied)
│   ├── backups/         # SQLite VACUUM INTO backups
│   ├── database/        # optimizers.sqlite
│   └── logs/
├── public/
│   ├── .htaccess        # Apache SPA routing + /api/* + security headers
│   ├── api/index.php    # PHP 8.2+ REST API front controller
│   └── uploads/         # Media Library uploads (image-only, sanitized SVG)
└── src/
    ├── pages/admin/     # AdminApp.jsx (/admin)
    ├── pages/           # ProjectsPage.jsx (/projects), ProjectDetailPage.jsx (/projects/:slug)
    ├── components/admin/# Dashboard, CRM Leads, Projects, CMS, Theme, Media, SEO, System
    ├── hooks/           # useSiteTheme.js (DB CSS variables + analytics tracking)
    └── utils/api.js     # Fetch client with CSRF header & credentials
```

---

## Database Schema Summary (24 Tables)

1. `roles`, `permissions`, `role_permissions`, `users`, `user_sessions`, `password_resets`, `login_attempts`, `activity_logs`
2. `leads`, `lead_notes`, `analytics_events`
3. `project_categories`, `projects`, `project_images`
4. `pages`, `page_sections`, `services`, `navigation_items`
5. `theme_settings`, `seo_settings`, `media_files`, `website_settings`, `notifications`, `backups`

---

## REST API Endpoints

### Public & Setup
- `GET /api/install/status` — Checks PHP 8.2+, `pdo_sqlite`, and whether Super Admin setup is required
- `POST /api/install/setup` — One-time Super Admin creation (locks permanently once completed)
- `GET /api/public/bootstrap` — Returns published theme, navigation, and public settings
- `GET /api/public/theme` — Returns active published theme tokens
- `GET /api/public/projects` — Lists published projects (supports `?limit=3&featured_home=1&category=`)
- `GET /api/public/projects/:slug` — Single project details + related projects
- `POST /api/public/leads` — Submits consultation / contact form inquiries to CRM
- `POST /api/public/analytics/track` — Records page views, device type, referrer, UTM, and country
- `GET /api/sitemap.xml` & `GET /api/robots.txt` — Dynamic XML sitemap and robots rules

### Authentication & Admin (CSRF + HTTP-only Session Cookie + RBAC)
- `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `POST /api/auth/password`, `POST /api/auth/totp/setup|enable|disable`
- `POST /api/auth/recovery/request|confirm`
- `GET /api/admin/dashboard?range=daily|weekly|monthly|yearly`
- `GET /api/admin/search?q=`, `GET /api/admin/notifications`, `POST /api/admin/notifications/read`
- `GET|PATCH|DELETE /api/admin/leads`, `GET /api/admin/leads/export`, `POST /api/admin/leads/:id/notes`
- `GET|POST|PUT|DELETE /api/admin/projects`, `POST /api/admin/projects/reorder`, `POST /api/admin/projects/:id/duplicate`
- `GET|POST|DELETE /api/admin/pages`, `/api/admin/sections`, `/api/admin/services`, `/api/admin/navigation`
- `GET /api/admin/theme`, `POST /api/admin/theme/draft|publish|reset|restore/:id`
- `GET|POST /api/admin/seo`, `GET /api/admin/media`, `POST /api/admin/media/upload`, `PUT|DELETE /api/admin/media/:id`
- `GET|POST|DELETE /api/admin/users`, `GET /api/admin/logs`, `GET|POST /api/admin/backups`, `POST /api/admin/backups/restore`, `GET|POST /api/admin/settings`

---

## Local Development

1. Ensure PHP 8.2+ with `pdo_sqlite`, `mbstring`, and `openssl` is installed.
2. Start the local PHP API server:
   ```powershell
   php -S 127.0.0.1:8085 -t public scratch/php_router.php
   ```
3. Start Vite (proxies `/api` and `/uploads` to `127.0.0.1:8085`):
   ```powershell
   npm run dev
   ```
4. Visit `http://localhost:5173/admin` to complete the one-time Super Admin setup wizard.

---

## Hostinger Production Deployment

1. Run `npm run build` locally to generate `dist/`.
2. Upload the contents of `dist/` to `public_html/` (includes `.htaccess`, `api/index.php`, `uploads/`, `images/`, `assets/`).
3. Upload `backend/` and `private/` **one level above** `public_html/` (or inside `public_html/` if your Hostinger plan restricts parent access; `.htaccess` blocks direct HTTP access to `backend/`, `private/`, and `*.sqlite`).
4. In Hostinger hPanel:
   - Set **PHP Version** to **8.2** or **8.3**.
   - Verify **pdo_sqlite**, **sqlite3**, **openssl**, and **mbstring** extensions are enabled.
   - Ensure `private/database/`, `private/backups/`, `private/logs/`, and `public/uploads/` are writable (`755`).
5. Visit `https://yourdomain.com/admin` to create your Super Admin account via the setup wizard.

---

## Security Checklist

- [x] No hardcoded admin credentials in source code; one-time setup locks after first Super Admin
- [x] Passwords hashed with Argon2id / `password_hash()`
- [x] HTTP-only, SameSite=Lax cookies + `X-CSRF-Token` validation on state-changing routes
- [x] Login rate limiting + audit logging (`login_attempts` & `activity_logs`)
- [x] RFC 6238 TOTP 2FA support
- [x] PDO prepared statements across all queries
- [x] Strict upload MIME verification + SVG script sanitization
- [x] `/private`, `/backend`, and `*.sqlite` blocked via `.htaccess`
- [x] `/admin` marked `noindex, nofollow`
