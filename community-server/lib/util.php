<?php
declare(strict_types=1);

date_default_timezone_set('Europe/Amsterdam');

function cfg(): array
{
    static $c = null;
    if ($c === null) {
        $path = dirname(__DIR__) . '/config.php';
        if (!is_file($path)) {
            http_response_code(500);
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode(['error' => 'config', 'message' => 'فایل config.php هنوز ساخته نشده است.'], JSON_UNESCAPED_UNICODE);
            exit;
        }
        $c = require $path;
    }
    return $c;
}

function now(): string { return date('Y-m-d H:i:s'); }
function today(): string { return date('Y-m-d'); }

function jsonOut($data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function fail(int $status, string $code, string $message): void
{
    jsonOut(['error' => $code, 'message' => $message], $status);
}

function body(): array
{
    static $b = null;
    if ($b !== null) {
        return $b;
    }
    $raw = file_get_contents('php://input');
    $j = is_string($raw) && $raw !== '' ? json_decode($raw, true) : null;
    $b = is_array($j) ? $j : $_POST;
    return $b;
}

function cleanText(string $s): string
{
    $s = str_replace(["\r\n", "\r"], "\n", $s);
    $s = preg_replace('/[\x{0000}-\x{0008}\x{000B}\x{000C}\x{000E}-\x{001F}\x{007F}]/u', '', $s) ?? $s;
    $s = preg_replace("/\n{3,}/", "\n\n", $s) ?? $s;
    return trim($s);
}

function ipKey(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return hash_hmac('sha256', $ip, (string)cfg()['ip_salt']);
}

/* ---------- rate limiting (stored in the database) ---------- */

function rateCount(string $key, string $act, int $windowSec): int
{
    $since = date('Y-m-d H:i:s', time() - $windowSec);
    return (int)Db::val('SELECT COUNT(*) FROM rate_events WHERE k = ? AND act = ? AND created_at >= ?', [$key, $act, $since]);
}

function rateHit(string $key, string $act): void
{
    Db::run('INSERT INTO rate_events (k, act, created_at) VALUES (?, ?, ?)', [$key, $act, now()]);
    if (random_int(1, 100) === 1) {
        Db::run('DELETE FROM rate_events WHERE created_at < ?', [date('Y-m-d H:i:s', time() - 3 * 86400)]);
    }
}

/** Fails with 429 when $max events happened in the window; otherwise records this attempt. */
function rateLimit(string $key, string $act, int $max, int $windowSec, string $message = 'تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.'): void
{
    if (rateCount($key, $act, $windowSec) >= $max) {
        fail(429, 'rate_limited', $message);
    }
    rateHit($key, $act);
}

function scoreOrNull($v): ?float
{
    if ($v === null || $v === '') {
        return null;
    }
    if (!is_numeric($v)) {
        fail(422, 'score', 'امتیاز باید عددی بین ۱ و ۵ باشد.');
    }
    $f = (float)$v;
    if ($f < 1 || $f > 5) {
        fail(422, 'score', 'امتیاز باید بین ۱ و ۵ باشد.');
    }
    return round($f, 1);
}
