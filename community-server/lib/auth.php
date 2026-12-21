<?php
declare(strict_types=1);

function sessionTokenFromRequest(): string
{
    $t = (string)($_SERVER['HTTP_X_AUTH_TOKEN'] ?? '');
    return preg_match('/^[a-f0-9]{64}$/', $t) ? $t : '';
}

function currentUser(): ?array
{
    static $cached = false;
    if ($cached !== false) {
        return $cached;
    }
    $t = sessionTokenFromRequest();
    if ($t === '') {
        return $cached = null;
    }
    $u = Db::one(
        "SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ? AND u.status = 'active'",
        [hash('sha256', $t), now()]
    );
    return $cached = $u;
}

function requireUser(): array
{
    $u = currentUser();
    if ($u === null) {
        fail(401, 'auth_required', 'برای این کار ابتدا وارد حساب خود شوید.');
    }
    return $u;
}

function isStaff(array $u): bool
{
    return in_array($u['role'], ['admin', 'mod'], true);
}

function requireStaff(): array
{
    $u = requireUser();
    if (!isStaff($u)) {
        fail(403, 'forbidden', 'دسترسی ندارید.');
    }
    return $u;
}

function requireAdmin(): array
{
    $u = requireUser();
    if ($u['role'] !== 'admin') {
        fail(403, 'forbidden', 'این بخش فقط برای مدیر است.');
    }
    return $u;
}

function issueSession(int $userId): string
{
    $token = bin2hex(random_bytes(32));
    $days = (int)(cfg()['session_days'] ?? 60);
    Db::run(
        'INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)',
        [hash('sha256', $token), $userId, now(), date('Y-m-d H:i:s', time() + $days * 86400)]
    );
    return $token;
}

function userOut(array $u): array
{
    return [
        'id' => (int)$u['id'],
        'handle' => $u['handle'],
        'role' => $u['role'],
        'created_at' => substr((string)$u['created_at'], 0, 10),
    ];
}
