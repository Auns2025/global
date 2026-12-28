<?php
require_once __DIR__ . '/../middleware/AuthMiddleware.php';
require_once __DIR__ . '/../services/SecurityService.php';

class MediaController
{
    private const ALLOWED_MIME = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/gif' => 'gif',
        'image/svg+xml' => 'svg',
        'video/mp4' => 'mp4',
        'video/webm' => 'webm',
    ];

    public static function index(PDO $pdo): void
    {
        requireAuth($pdo, 'cms.view');
        $where = ['1=1'];
        $params = [];
        if (!empty($_GET['folder']) && $_GET['folder'] !== 'all') {
            $where[] = 'folder = ?';
            $params[] = preg_replace('/[^a-z0-9_-]/i', '', (string) $_GET['folder']);
        }
        if (!empty($_GET['search'])) {
            $q = '%' . trim((string) $_GET['search']) . '%';
            $where[] = '(original_name LIKE ? OR alt_text LIKE ?)';
            array_push($params, $q, $q);
        }
        $stmt = $pdo->prepare('SELECT * FROM media WHERE ' . implode(' AND ', $where) . ' ORDER BY created_at DESC');
        $stmt->execute($params);
        $media = $stmt->fetchAll();
        $folders = $pdo->query('SELECT DISTINCT folder FROM media ORDER BY folder ASC')->fetchAll(PDO::FETCH_COLUMN);

        jsonResponse(['media' => $media, 'folders' => $folders]);
    }

    public static function upload(PDO $pdo): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        if (empty($_FILES['file'])) {
            jsonResponse(['error' => 'No file uploaded'], 422);
        }

        $file = $_FILES['file'];
        if ($file['error'] !== UPLOAD_ERR_OK) {
            jsonResponse(['error' => 'Upload failed with code ' . $file['error']], 422);
        }
        if ($file['size'] <= 0 || $file['size'] > MAX_UPLOAD_BYTES) {
            jsonResponse(['error' => 'File exceeds maximum allowed upload size (10MB).'], 422);
        }

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = (string) $finfo->file($file['tmp_name']);
        if (!isset(self::ALLOWED_MIME[$mime])) {
            jsonResponse(['error' => 'Unsupported or unsafe file type: ' . $mime], 422);
        }

        $ext = self::ALLOWED_MIME[$mime];
        $folder = preg_replace('/[^a-z0-9_-]/i', '', (string) ($_POST['folder'] ?? 'general')) ?: 'general';
        $altText = trim((string) ($_POST['alt_text'] ?? ''));

        ensurePrivateDirectories();
        $targetDir = UPLOAD_DIR . DIRECTORY_SEPARATOR . $folder;
        if (!is_dir($targetDir)) {
            @mkdir($targetDir, 0755, true);
        }

        $baseName = SecurityService::slugify(pathinfo((string) $file['name'], PATHINFO_FILENAME));
        $uniqueName = $baseName . '-' . substr(bin2hex(random_bytes(4)), 0, 8) . '.' . $ext;
        $destPath = $targetDir . DIRECTORY_SEPARATOR . $uniqueName;

        // Sanitize SVG uploads
        if ($ext === 'svg') {
            $rawSvg = file_get_contents($file['tmp_name']);
            $cleanSvg = SecurityService::sanitizeSvg($rawSvg ?: '');
            if ($cleanSvg === null) {
                jsonResponse(['error' => 'Invalid or unsafe SVG content'], 422);
            }
            file_put_contents($destPath, $cleanSvg);
        } else {
            if (!move_uploaded_file($file['tmp_name'], $destPath)) {
                // Support CLI/test streams where move_uploaded_file is bypassed
                if (!@copy($file['tmp_name'], $destPath)) {
                    jsonResponse(['error' => 'Failed to store uploaded file'], 500);
                }
            }
        }

        // Optional WebP conversion for JPEG/PNG when GD is installed
        if (in_array($ext, ['jpg', 'png'], true) && function_exists('imagewebp')) {
            $webpName = $baseName . '-' . substr(bin2hex(random_bytes(4)), 0, 8) . '.webp';
            $webpPath = $targetDir . DIRECTORY_SEPARATOR . $webpName;
            $img = $ext === 'jpg' ? @imagecreatefromjpeg($destPath) : @imagecreatefrompng($destPath);
            if ($img) {
                if (@imagewebp($img, $webpPath, 84)) {
                    @unlink($destPath);
                    $destPath = $webpPath;
                    $uniqueName = $webpName;
                    $mime = 'image/webp';
                }
                imagedestroy($img);
            }
        }

        $width = null;
        $height = null;
        if (str_starts_with($mime, 'image/') && $ext !== 'svg') {
            $dim = @getimagesize($destPath);
            if ($dim) {
                $width = (int) $dim[0];
                $height = (int) $dim[1];
            }
        }

        $url = '/uploads/' . $folder . '/' . $uniqueName;
        $size = filesize($destPath) ?: (int) $file['size'];

        $stmt = $pdo->prepare(
            'INSERT INTO media (filename, original_name, folder, mime_type, file_size, width, height, url, alt_text, uploaded_by)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([$uniqueName, (string) $file['name'], $folder, $mime, $size, $width, $height, $url, $altText, $session['user_id']]);
        $id = (int) $pdo->lastInsertId();

        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'media_uploaded', 'media', (string) $id, $url);
        $row = $pdo->query("SELECT * FROM media WHERE id = {$id}")->fetch();
        jsonResponse(['media' => $row], 201);
    }

    public static function update(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $body = getJsonBody();
        $alt = trim((string) ($body['alt_text'] ?? ''));
        $folder = preg_replace('/[^a-z0-9_-]/i', '', (string) ($body['folder'] ?? 'general')) ?: 'general';
        $pdo->prepare('UPDATE media SET alt_text = ?, folder = ? WHERE id = ?')->execute([$alt, $folder, $id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'media_updated', 'media', (string) $id);
        $row = $pdo->query("SELECT * FROM media WHERE id = {$id}")->fetch();
        jsonResponse(['media' => $row]);
    }

    public static function destroy(PDO $pdo, int $id): void
    {
        $session = requireAuth($pdo, 'cms.manage');
        $stmt = $pdo->prepare('SELECT url FROM media WHERE id = ?');
        $stmt->execute([$id]);
        $url = (string) $stmt->fetchColumn();
        if ($url && str_starts_with($url, '/uploads/')) {
            $rel = str_replace('/', DIRECTORY_SEPARATOR, ltrim($url, '/'));
            $full = PUBLIC_ROOT . DIRECTORY_SEPARATOR . $rel;
            if (str_starts_with(realpath($full) ?: '', realpath(UPLOAD_DIR) ?: '') && file_exists($full)) {
                @unlink($full);
            }
        }
        $pdo->prepare('DELETE FROM media WHERE id = ?')->execute([$id]);
        SecurityService::logAudit($pdo, (int) $session['user_id'], $session['email'], 'media_deleted', 'media', (string) $id, $url);
        jsonResponse(['success' => true]);
    }
}
