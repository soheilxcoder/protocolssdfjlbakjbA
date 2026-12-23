<?php
/*
 * راه‌اندازی یک‌باره: ساخت جدول‌ها و اولین مدیر.
 * بعد از موفقیت، فایل data/setup.lock ساخته می‌شود و این صفحه دیگر کار نمی‌کند.
 * پس از نصب، این فایل را از هاست حذف کنید.
 */
declare(strict_types=1);
require __DIR__ . '/lib/util.php';
require __DIR__ . '/lib/Db.php';
require __DIR__ . '/lib/rules.php';
require __DIR__ . '/lib/auth.php';

header('Content-Type: text/html; charset=utf-8');
header('X-Robots-Tag: noindex');

function page(string $title, string $content): void
{
    echo '<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>' . htmlspecialchars($title) . '</title>
    <style>body{font-family:Tahoma,Vazirmatn,sans-serif;background:#070b14;color:#e8eefc;margin:0;padding:24px;line-height:1.8}
    main{max-width:520px;margin:0 auto;background:#0e1626;border:1px solid #1f2b44;border-radius:14px;padding:24px}
    h1{font-size:20px;margin:0 0 12px}label{display:block;margin:14px 0 6px;color:#9fb0cc}
    input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #2a3a5c;background:#0a1120;color:#e8eefc}
    button{margin-top:18px;padding:11px 18px;border:0;border-radius:10px;background:#22d3ee;color:#04111a;font-weight:700;cursor:pointer}
    .note{color:#9fb0cc;font-size:14px}.ok{color:#3ecf8e}.err{color:#ff8a8a}</style></head><body><main>' . $content . '</main></body></html>';
    exit;
}

function e(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

$lock = __DIR__ . '/data/setup.lock';
if (is_file($lock)) {
    page('نصب انجام شده', '<h1>نصب انجام شده است</h1><p class="note">این صفحه دیگر فعال نیست. فایل setup.php را از هاست حذف کنید.</p>');
}
$cfg = cfg();
$token = (string)($_REQUEST['token'] ?? '');
if ($token === '' || !hash_equals((string)$cfg['setup_token'], $token) || str_starts_with((string)$cfg['setup_token'], 'REPLACE_')) {
    page('راه‌اندازی گفتگو', '<h1>راه‌اندازی گفتگو</h1><p class="note">برای ادامه، آدرس این صفحه را با پارامتر token از فایل config.php باز کنید.</p>');
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $handle = trim((string)($_POST['handle'] ?? ''));
    $pass = (string)($_POST['password'] ?? '');
    if (!validHandle($handle)) {
        $error = 'نام مستعار مدیر باید ۳ تا ۲۴ نویسه و فقط حرف، عدد یا _ باشد.';
    } elseif (mb_strlen($pass) < 12) {
        $error = 'رمز عبور مدیر باید حداقل ۱۲ نویسه باشد.';
    } else {
        try {
            $pdo = Db::pdo();
            $schema = file_get_contents(__DIR__ . '/lib/schema.sql');
            $auto = Db::$driver === 'sqlite' ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT AUTO_INCREMENT PRIMARY KEY';
            $engine = Db::$driver === 'sqlite' ? '' : 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4';
            $schema = str_replace(['{PK}', '{ENGINE}'], [$auto, $engine], $schema);
            foreach (array_filter(array_map('trim', explode(';', $schema))) as $stmt) {
                try {
                    $pdo->exec($stmt);
                } catch (PDOException $ex) {
                    // فهرست‌هایی که از قبل وجود دارند نادیده گرفته می‌شوند
                    if (stripos($ex->getMessage(), 'already exists') === false && stripos($ex->getMessage(), 'duplicate key') === false) {
                        throw $ex;
                    }
                }
            }
            $key = mb_strtolower($handle);
            $exists = Db::one('SELECT id FROM users WHERE handle_key = ?', [$key]);
            if ($exists) {
                $error = 'این نام مستعار از قبل وجود دارد.';
            } else {
                Db::run(
                    "INSERT INTO users (handle, handle_key, pass_hash, role, status, created_at) VALUES (?, ?, ?, 'admin', 'active', ?)",
                    [$handle, $key, password_hash($pass, PASSWORD_DEFAULT), now()]
                );
                if (!is_dir(__DIR__ . '/data')) {
                    mkdir(__DIR__ . '/data', 0755, true);
                }
                file_put_contents($lock, 'installed ' . now());
                page('نصب انجام شد', '<h1 class="ok">نصب انجام شد</h1>
                  <p>جدول‌ها ساخته شد و حساب مدیر ایجاد شد.</p>
                  <p class="note">حالا این فایل (setup.php) را از هاست حذف کنید. سپس وارد پنل مدیریت شوید: <code>admin/</code></p>');
            }
        } catch (Throwable $ex) {
            error_log('community setup: ' . $ex->getMessage());
            $error = 'اتصال به پایگاه داده برقرار نشد. مقادیر config.php را بررسی کنید.';
        }
    }
}

$msg = $error !== '' ? '<p class="err">' . e($error) . '</p>' : '';
page('ساخت مدیر', '<h1>ساخت حساب مدیر</h1>' . $msg . '
  <form method="post">
    <input type="hidden" name="token" value="' . e($token) . '">
    <label for="h">نام مستعار مدیر</label><input id="h" name="handle" required maxlength="24">
    <label for="p">رمز عبور (حداقل ۱۲ نویسه)</label><input id="p" name="password" type="password" required minlength="12">
    <button type="submit">ساخت جدول‌ها و مدیر</button>
  </form>
  <p class="note">این صفحه فقط یک‌بار کار می‌کند.</p>');
