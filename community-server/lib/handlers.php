<?php
declare(strict_types=1);

function viewerId(): int
{
    $u = currentUser();
    return $u ? (int)$u['id'] : 0;
}

function pick(array $in, string $key, string $default = ''): string
{
    return isset($in[$key]) && is_scalar($in[$key]) ? trim((string)$in[$key]) : $default;
}

function ensureDate(string $d, string $field): string
{
    $ok = (bool)preg_match('/^\d{4}-\d{2}-\d{2}$/', $d) && checkdate((int)substr($d, 5, 2), (int)substr($d, 8, 2), (int)substr($d, 0, 4));
    if (!$ok) {
        fail(422, $field, 'تاریخ نامعتبر است.');
    }
    return $d;
}

function requireTextRange(string $text, int $min, int $max, string $field, string $message): string
{
    $len = mb_strlen($text);
    if ($len < $min || $len > $max) {
        fail(422, $field, $message);
    }
    return $text;
}

/* ---------------- health and accounts ---------------- */

function hHealth(): void
{
    jsonOut(['ok' => true, 'version' => 1]);
}

function hRegister(): void
{
    $in = body();
    if (empty($in['accept'])) {
        fail(422, 'accept', 'برای ساخت حساب باید قوانین گفتگو را بپذیرید.');
    }
    $handle = pick($in, 'handle');
    if (!validHandle($handle)) {
        fail(422, 'handle', 'نام مستعار باید ۳ تا ۲۴ نویسه باشد و فقط حرف، عدد یا _ داشته باشد.');
    }
    $pass = (string)($in['password'] ?? '');
    if (mb_strlen($pass) < 8 || mb_strlen($pass) > 200) {
        fail(422, 'password', 'رمز عبور باید حداقل ۸ نویسه باشد.');
    }
    rateLimit('ip:' . ipKey(), 'register', 5, 3600, 'از این شبکه حساب‌های زیادی ساخته شده است. بعداً دوباره تلاش کنید.');
    $key = mb_strtolower($handle);
    if (Db::one('SELECT id FROM users WHERE handle_key = ?', [$key])) {
        fail(409, 'handle_taken', 'این نام مستعار قبلاً گرفته شده است.');
    }
    $id = Db::insert(
        'INSERT INTO users (handle, handle_key, pass_hash, role, status, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        [$handle, $key, password_hash($pass, PASSWORD_DEFAULT), 'user', 'active', now()]
    );
    $u = Db::one('SELECT * FROM users WHERE id = ?', [$id]);
    jsonOut(['token' => issueSession($id), 'user' => userOut($u)], 201);
}

function hLogin(): void
{
    $in = body();
    $handle = pick($in, 'handle');
    $pass = (string)($in['password'] ?? '');
    $ipk = 'ip:' . ipKey();
    $hk = 'h:' . mb_strtolower($handle);
    if (rateCount($ipk, 'login_fail', 900) >= 30 || rateCount($hk, 'login_fail', 900) >= 8) {
        fail(429, 'rate_limited', 'تلاش‌های ناموفق زیاد بود. ۱۵ دقیقه بعد دوباره تلاش کنید.');
    }
    $u = $handle === '' ? null : Db::one('SELECT * FROM users WHERE handle_key = ?', [mb_strtolower($handle)]);
    if (!$u || $u['pass_hash'] === '' || !password_verify($pass, $u['pass_hash'])) {
        rateHit($ipk, 'login_fail');
        rateHit($hk, 'login_fail');
        fail(401, 'bad_login', 'نام مستعار یا رمز عبور درست نیست.');
    }
    if ($u['status'] === 'banned') {
        fail(403, 'banned', 'این حساب محدود شده است. برای بررسی با تیم گفتگو تماس بگیرید.');
    }
    if ($u['status'] !== 'active') {
        fail(401, 'bad_login', 'نام مستعار یا رمز عبور درست نیست.');
    }
    jsonOut(['token' => issueSession((int)$u['id']), 'user' => userOut($u)]);
}

function hLogout(): void
{
    $t = sessionTokenFromRequest();
    if ($t !== '') {
        Db::run('DELETE FROM sessions WHERE token_hash = ?', [hash('sha256', $t)]);
    }
    jsonOut(['ok' => true]);
}

function unreadCount(array $u): int
{
    $since = $u['notif_seen_at'] ?: $u['created_at'];
    return (int)Db::val(
        "SELECT COUNT(*) FROM comments c JOIN posts p ON p.id = c.post_id
         WHERE p.user_id = ? AND c.user_id <> ? AND c.status = 'published' AND c.created_at > ?",
        [$u['id'], $u['id'], $since]
    );
}

function hMe(): void
{
    $u = requireUser();
    jsonOut([
        'user' => userOut($u),
        'unread' => unreadCount($u),
        'blocked' => count(blockedIds((int)$u['id'])),
        'is_staff' => isStaff($u),
    ]);
}

function hSeen(): void
{
    $u = requireUser();
    Db::run('UPDATE users SET notif_seen_at = ? WHERE id = ?', [now(), $u['id']]);
    jsonOut(['ok' => true, 'unread' => 0]);
}

function hNotifications(): void
{
    $u = requireUser();
    $since = $u['notif_seen_at'] ?: $u['created_at'];
    $blocked = blockedIds((int)$u['id']);
    $rows = Db::all(
        COMMENT_SELECT . " JOIN posts p ON p.id = c.post_id
         WHERE p.user_id = ? AND c.user_id <> ? AND c.status = 'published' AND c.created_at > ?
         ORDER BY c.created_at DESC, c.id DESC LIMIT 30",
        [$u['id'], $u['id'], $since]
    );
    $items = [];
    foreach ($rows as $r) {
        if ($r['author_status'] !== 'active' || in_array((int)$r['author_id'], $blocked, true)) {
            continue;
        }
        $post = Db::one('SELECT title FROM posts WHERE id = ?', [$r['post_id']]);
        $items[] = [
            'comment_id' => (int)$r['id'],
            'post_id' => (int)$r['post_id'],
            'post_title' => $post['title'] ?? '',
            'author' => authorOut($r),
            'body' => $r['body'],
            'created_at' => $r['created_at'],
        ];
    }
    jsonOut(['items' => $items]);
}

function hDeleteMe(): void
{
    $u = requireUser();
    $in = body();
    if (!password_verify((string)($in['password'] ?? ''), $u['pass_hash'])) {
        fail(401, 'bad_password', 'رمز عبور درست نیست.');
    }
    $uid = (int)$u['id'];
    Db::tx(function () use ($uid) {
        $targets = Db::all('SELECT DISTINCT target_type, target_id FROM reactions WHERE user_id = ?', [$uid]);
        Db::run('DELETE FROM reactions WHERE user_id = ?', [$uid]);
        foreach ($targets as $t) {
            $t['target_type'] === 'post' ? recountPost((int)$t['target_id']) : recountComment((int)$t['target_id']);
        }
        $postIds = array_map(static fn($r) => (int)$r['id'], Db::all('SELECT id FROM posts WHERE user_id = ?', [$uid]));
        $commentPosts = Db::all('SELECT DISTINCT post_id FROM comments WHERE user_id = ?', [$uid]);
        Db::run("UPDATE posts SET status = 'removed', title = '', body = '' WHERE user_id = ?", [$uid]);
        Db::run("UPDATE comments SET status = 'removed', body = '' WHERE user_id = ?", [$uid]);
        foreach ($postIds as $pid) {
            recountPost($pid);
        }
        foreach ($commentPosts as $cp) {
            recountPost((int)$cp['post_id']);
        }
        Db::run('DELETE FROM blocks WHERE blocker_id = ? OR blocked_id = ?', [$uid, $uid]);
        Db::run('DELETE FROM buddies WHERE requester_id = ? OR addressee_id = ?', [$uid, $uid]);
        Db::run('DELETE FROM challenge_checkins WHERE user_id = ?', [$uid]);
        Db::run('DELETE FROM challenge_members WHERE user_id = ?', [$uid]);
        Db::run('DELETE FROM sessions WHERE user_id = ?', [$uid]);
        Db::run(
            "UPDATE users SET status = 'deleted', handle = ?, handle_key = ?, pass_hash = '' WHERE id = ?",
            ['deleted' . $uid, 'deleted' . $uid, $uid]
        );
    });
    jsonOut(['deleted' => true]);
}

/* ---------------- profiles and blocks ---------------- */

function hProfile(string $handle): void
{
    $viewer = viewerId();
    $t = Db::one("SELECT * FROM users WHERE handle_key = ? AND status = 'active'", [mb_strtolower(rawurldecode($handle))]);
    if (!$t || ($viewer && in_array((int)$t['id'], blockedIds($viewer), true))) {
        fail(404, 'not_found', 'کاربر پیدا نشد.');
    }
    $stats = Db::one(
        "SELECT COUNT(*) AS posts, COALESCE(SUM(up_count), 0) AS likes FROM posts WHERE user_id = ? AND status = 'published'",
        [$t['id']]
    );
    [$vis, $vp] = visiblePostSql($viewer);
    $rows = Db::all(
        POST_SELECT . " WHERE p.user_id = ? AND p.status = 'published' AND $vis ORDER BY p.created_at DESC LIMIT 10",
        array_merge([$t['id']], $vp)
    );
    jsonOut([
        'user' => ['id' => (int)$t['id'], 'handle' => $t['handle'], 'joined' => substr((string)$t['created_at'], 0, 10)],
        'stats' => [
            'posts' => (int)$stats['posts'],
            'likes' => (int)$stats['likes'],
            'comments' => (int)Db::val("SELECT COUNT(*) FROM comments WHERE user_id = ? AND status = 'published'", [$t['id']]),
        ],
        'posts' => array_map(static fn($r) => postOut($r, $viewer), $rows),
        'comments' => profileComments((int)$t['id'], $viewer),
        'is_me' => $viewer === (int)$t['id'],
        'buddy' => $viewer ? buddyState($viewer, (int)$t['id']) : 'none',
    ]);
}

/* Recent published comments by a user, on posts the viewer can see (same visibility rules as posts). */
function profileComments(int $userId, int $viewer): array
{
    [$vis, $vp] = visiblePostSql($viewer);
    $rows = Db::all(
        "SELECT c.id, c.body, c.created_at, p.id AS post_id, p.title AS post_title, p.protocol_id
         FROM comments c
         JOIN posts p ON p.id = c.post_id
         JOIN users u ON u.id = p.user_id
         WHERE c.user_id = ? AND c.status = 'published' AND $vis
         ORDER BY c.created_at DESC LIMIT 20",
        array_merge([$userId], $vp)
    );
    return array_map(static fn($r) => [
        'id' => (int)$r['id'],
        'body' => $r['body'],
        'created_at' => $r['created_at'],
        'post' => ['id' => (int)$r['post_id'], 'title' => $r['post_title'], 'protocol_id' => $r['protocol_id']],
    ], $rows);
}

function hBlocks(): void
{
    $u = requireUser();
    $rows = Db::all(
        "SELECT u.id, u.handle, u.status FROM blocks b JOIN users u ON u.id = b.blocked_id WHERE b.blocker_id = ? ORDER BY b.created_at DESC",
        [$u['id']]
    );
    jsonOut(['items' => array_map(static fn($r) => ['id' => (int)$r['id'], 'handle' => $r['status'] === 'deleted' ? 'کاربر حذف‌شده' : $r['handle']], $rows)]);
}

function hBlock(string $id): void
{
    $u = requireUser();
    $target = (int)$id;
    if ($target === (int)$u['id']) {
        fail(422, 'self', 'نمی‌توانید خودتان را مسدود کنید.');
    }
    if (!Db::one("SELECT id FROM users WHERE id = ? AND status = 'active'", [$target])) {
        fail(404, 'not_found', 'کاربر پیدا نشد.');
    }
    if (!Db::one('SELECT 1 FROM blocks WHERE blocker_id = ? AND blocked_id = ?', [$u['id'], $target])) {
        Db::run('INSERT INTO blocks (blocker_id, blocked_id, created_at) VALUES (?, ?, ?)', [$u['id'], $target, now()]);
    }
    jsonOut(['blocked' => true]);
}

function hUnblock(string $id): void
{
    $u = requireUser();
    Db::run('DELETE FROM blocks WHERE blocker_id = ? AND blocked_id = ?', [$u['id'], (int)$id]);
    jsonOut(['blocked' => false]);
}

/* ---------------- posts ---------------- */

function hFeed(): void
{
    $viewer = viewerId();
    $kind = pick($_GET, 'kind');
    $protocol = pick($_GET, 'protocol');
    $sort = pick($_GET, 'sort', 'new');
    if (!in_array($sort, ['new', 'hot', 'top', 'week'], true)) {
        $sort = 'new';
    }
    if ($kind !== '' && !in_array($kind, ['experience', 'question', 'discussion'], true)) {
        fail(422, 'kind', 'نوع پست نامعتبر است.');
    }
    if ($protocol !== '' && !preg_match('/^[a-z0-9-]{2,40}$/', $protocol)) {
        $protocol = '';
    }
    $q = mb_substr(pick($_GET, 'q'), 0, 80);
    $items = feedList($viewer, [
        'kind' => $kind,
        'protocol' => $protocol,
        'q' => $q,
        'sort' => $sort,
        'offset' => (int)($_GET['offset'] ?? 0),
        'limit' => (int)($_GET['limit'] ?? 20),
    ]);
    jsonOut(['items' => $items]);
}

function validatePostFields(array $in, ?array $existing = null): array
{
    $kind = $existing['kind'] ?? pick($in, 'kind');
    if (!in_array($kind, ['experience', 'question', 'discussion'], true)) {
        fail(422, 'kind', 'نوع پست نامعتبر است.');
    }
    $protocol = $existing['protocol_id'] ?? (pick($in, 'protocol_id') ?: null);
    if ($protocol !== null && !preg_match('/^[a-z0-9-]{2,40}$/', $protocol)) {
        fail(422, 'protocol', 'پروتکل نامعتبر است.');
    }
    if ($kind === 'experience' && $protocol === null) {
        fail(422, 'protocol', 'برای ثبت تجربه، یک پروتکل انتخاب کنید.');
    }
    $title = requireTextRange(cleanText((string)($in['title'] ?? '')), 5, 160, 'title', 'عنوان باید بین ۵ تا ۱۶۰ نویسه باشد.');
    $min = $kind === 'experience' ? 40 : 10;
    $body = requireTextRange(
        cleanText((string)($in['body'] ?? '')),
        $min,
        4000,
        'body',
        $kind === 'experience' ? 'تجربه باید بین ۴۰ تا ۴۰۰۰ نویسه باشد.' : 'متن باید بین ۱۰ تا ۴۰۰۰ نویسه باشد.'
    );
    $out = ['kind' => $kind, 'protocol' => $protocol, 'title' => $title, 'body' => $body,
            'duration' => null, 'before' => null, 'after' => null, 'challenge' => null];
    if ($kind === 'experience') {
        $d = (int)($in['duration_days'] ?? 0);
        if (!in_array($d, [7, 14, 21, 30], true)) {
            fail(422, 'duration', 'مدت آزمایش باید ۷، ۱۴، ۲۱ یا ۳۰ روز باشد.');
        }
        $out['duration'] = $d;
        $out['before'] = scoreOrNull($in['before_avg'] ?? null);
        $out['after'] = scoreOrNull($in['after_avg'] ?? null);
    }
    if (isset($in['challenge_id']) && $in['challenge_id'] !== '' && $in['challenge_id'] !== null) {
        if ($kind !== 'discussion') {
            fail(422, 'challenge', 'گفتگوی چالش فقط از نوع گفتگو است.');
        }
        $out['challenge'] = (int)$in['challenge_id'];
    }
    return $out;
}

function hPostCreate(): void
{
    $u = requireUser();
    $in = body();
    $v = validatePostFields($in);
    if ($v['challenge'] !== null) {
        $ch = Db::one("SELECT * FROM challenges WHERE id = ? AND status = 'active'", [$v['challenge']]);
        if (!$ch || !Db::one('SELECT 1 FROM challenge_members WHERE challenge_id = ? AND user_id = ?', [$ch['id'], $u['id']])) {
            fail(403, 'challenge', 'برای گفتگو در این چالش ابتدا به آن بپیوندید.');
        }
    }
    rateLimit('u:' . $u['id'], 'post', 1, 60, 'هر یک دقیقه فقط یک پست می‌توانید بفرستید.');
    rateLimit('u:' . $u['id'], 'post_day', 40, 86400, 'به سقف پست‌های امروز رسیده‌اید. فردا دوباره بفرستید.');

    $reasons = holdReasons($v['title'] . "\n" . $v['body']);
    $priorPosts = (int)Db::val('SELECT COUNT(*) FROM posts WHERE user_id = ?', [$u['id']]);
    $firstReview = $priorPosts < (int)(cfg()['auto_review_first_posts'] ?? 2);
    $pending = $reasons || $firstReview;
    $status = $pending ? 'pending' : 'published';
    $note = $pending ? MOD_REASONS['review'] : null;
    $ts = now();
    $id = Db::insert(
        'INSERT INTO posts (user_id, kind, protocol_id, challenge_id, title, body, duration_days, before_avg, after_avg, status, mod_note, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [$u['id'], $v['kind'], $v['protocol'], $v['challenge'], $v['title'], $v['body'], $v['duration'], $v['before'], $v['after'], $status, $note, $ts, $ts]
    );
    $row = Db::one(POST_SELECT . ' WHERE p.id = ?', [$id]);
    jsonOut([
        'post' => postOut($row, (int)$u['id']),
        'message' => $pending ? 'پست شما ثبت شد و پس از بررسی تیم گفتگو نمایش داده می‌شود.' : 'پست شما منتشر شد.',
    ], 201);
}

function hPostShow(string $id): void
{
    $viewer = viewerId();
    $row = visiblePost((int)$id, $viewer);
    if (!$row) {
        fail(404, 'not_found', 'این پست پیدا نشد یا دیگر در دسترس نیست.');
    }
    $kinds = reactionsMap($viewer, 'post', [$row['id']]);
    $out = postOut($row, $viewer, $kinds[(int)$row['id']] ?? []);
    $out['comments'] = commentTree((int)$row['id'], $viewer);
    jsonOut(['post' => $out]);
}

function hPostEdit(string $id): void
{
    $u = requireUser();
    $row = Db::one(POST_SELECT . ' WHERE p.id = ?', [(int)$id]);
    if (!$row || (int)$row['user_id'] !== (int)$u['id']) {
        fail(404, 'not_found', 'این پست پیدا نشد.');
    }
    if (!in_array($row['status'], ['published', 'pending'], true)) {
        fail(409, 'locked', 'این پست توسط تیم گفتگو محدود شده و قابل ویرایش نیست.');
    }
    $v = validatePostFields(array_merge(body(), ['kind' => $row['kind']]), $row);
    $held = holdReasons($v['title'] . "\n" . $v['body']);
    $status = ($row['status'] === 'pending' || $held) ? 'pending' : 'published';
    Db::run(
        'UPDATE posts SET title = ?, body = ?, duration_days = ?, before_avg = ?, after_avg = ?, status = ?, mod_note = ?, updated_at = ? WHERE id = ?',
        [$v['title'], $v['body'], $v['duration'], $v['before'], $v['after'], $status, $status === 'pending' ? MOD_REASONS['review'] : null, now(), (int)$id]
    );
    $fresh = Db::one(POST_SELECT . ' WHERE p.id = ?', [(int)$id]);
    jsonOut(['post' => postOut($fresh, (int)$u['id'])]);
}

function hPostDelete(string $id): void
{
    $u = requireUser();
    $pid = (int)$id;
    $row = Db::one('SELECT * FROM posts WHERE id = ?', [$pid]);
    if (!$row || (int)$row['user_id'] !== (int)$u['id']) {
        fail(404, 'not_found', 'این پست پیدا نشد.');
    }
    Db::tx(function () use ($pid) {
        Db::run("DELETE FROM reactions WHERE target_type = 'comment' AND target_id IN (SELECT id FROM comments WHERE post_id = ?)", [$pid]);
        Db::run('DELETE FROM reactions WHERE target_type = ? AND target_id = ?', ['post', $pid]);
        Db::run('DELETE FROM comments WHERE post_id = ?', [$pid]);
        Db::run('DELETE FROM posts WHERE id = ?', [$pid]);
    });
    jsonOut(['deleted' => true]);
}

function hAppeal(string $id): void
{
    $u = requireUser();
    $row = Db::one('SELECT * FROM posts WHERE id = ?', [(int)$id]);
    if (!$row || (int)$row['user_id'] !== (int)$u['id'] || !in_array($row['status'], ['hidden', 'removed'], true)) {
        fail(404, 'not_found', 'این پست پیدا نشد.');
    }
    if (Db::one("SELECT id FROM reports WHERE reporter_id = ? AND target_type = 'post' AND target_id = ? AND status = 'open'", [$u['id'], $row['id']])) {
        fail(409, 'duplicate', 'درخواست بررسی مجدد شما قبلاً ثبت شده است.');
    }
    $note = requireTextRange(cleanText((string)(body()['note'] ?? '')), 10, 500, 'note', 'توضیح درخواست باید حداقل ۱۰ نویسه باشد.');
    Db::run(
        "INSERT INTO reports (reporter_id, target_type, target_id, reason, note, status, created_at) VALUES (?, 'post', ?, 'appeal', ?, 'open', ?)",
        [$u['id'], $row['id'], $note, now()]
    );
    jsonOut(['message' => 'درخواست بررسی مجدد ثبت شد.'], 201);
}

/* ---------------- comments and reactions ---------------- */

function hCommentCreate(string $postId): void
{
    $u = requireUser();
    $post = visiblePost((int)$postId, (int)$u['id']);
    if (!$post) {
        fail(404, 'not_found', 'این پست پیدا نشد یا دیگر در دسترس نیست.');
    }
    $in = body();
    $text = requireTextRange(cleanText((string)($in['body'] ?? '')), 1, 1000, 'body', 'دیدگاه باید بین ۱ تا ۱۰۰۰ نویسه باشد.');
    $parentId = isset($in['parent_id']) && $in['parent_id'] !== '' ? (int)$in['parent_id'] : null;
    if ($parentId !== null) {
        $parent = Db::one('SELECT * FROM comments WHERE id = ? AND post_id = ?', [$parentId, $post['id']]);
        if (!$parent || $parent['parent_id'] !== null || !in_array($parent['status'], ['published', 'pending'], true)) {
            fail(422, 'parent', 'امکان پاسخ به این دیدگاه نیست. پاسخ‌ها فقط یک سطح دارند.');
        }
    }
    rateLimit('u:' . $u['id'], 'comment', 1, 15, 'هر ۱۵ ثانیه فقط یک دیدگاه می‌توانید بفرستید.');
    rateLimit('u:' . $u['id'], 'comment_day', 300, 86400, 'به سقف دیدگاه‌های امروز رسیده‌اید.');
    $pending = holdReasons($text) !== [];
    $ts = now();
    $id = Db::insert(
        'INSERT INTO comments (post_id, user_id, parent_id, body, status, mod_note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [$post['id'], $u['id'], $parentId, $text, $pending ? 'pending' : 'published', $pending ? MOD_REASONS['review'] : null, $ts, $ts]
    );
    recountPost((int)$post['id']);
    $row = Db::one(COMMENT_SELECT . ' WHERE c.id = ?', [$id]);
    jsonOut([
        'comment' => commentOut($row, (int)$u['id'], [], false),
        'message' => $pending ? 'دیدگاه شما پس از بررسی نمایش داده می‌شود.' : null,
    ], 201);
}

function hCommentDelete(string $id): void
{
    $u = requireUser();
    $c = Db::one('SELECT * FROM comments WHERE id = ?', [(int)$id]);
    if (!$c || (int)$c['user_id'] !== (int)$u['id']) {
        fail(404, 'not_found', 'این دیدگاه پیدا نشد.');
    }
    $cid = (int)$id;
    Db::tx(function () use ($c, $cid) {
        $hasReplies = (int)Db::val('SELECT COUNT(*) FROM comments WHERE parent_id = ?', [$cid]) > 0;
        if ($hasReplies) {
            Db::run("UPDATE comments SET status = 'removed', body = '' WHERE id = ?", [$cid]);
        } else {
            Db::run("DELETE FROM reactions WHERE target_type = 'comment' AND target_id = ?", [$cid]);
            Db::run('DELETE FROM comments WHERE id = ?', [$cid]);
        }
        recountPost((int)$c['post_id']);
    });
    jsonOut(['deleted' => true]);
}

function hBest(string $id): void
{
    $u = requireUser();
    $c = Db::one('SELECT * FROM comments WHERE id = ?', [(int)$id]);
    $post = $c ? Db::one('SELECT * FROM posts WHERE id = ?', [$c['post_id']]) : null;
    if (!$c || !$post || (int)$post['user_id'] !== (int)$u['id'] || $post['kind'] !== 'question') {
        fail(403, 'forbidden', 'فقط نویسندهٔ سؤال می‌تواند پاسخ مفید را مشخص کند.');
    }
    if ($c['status'] !== 'published') {
        fail(409, 'locked', 'این دیدگاه قابل انتخاب نیست.');
    }
    $makeBest = (int)$c['is_best'] !== 1;
    Db::tx(function () use ($post, $c, $makeBest) {
        Db::run('UPDATE comments SET is_best = 0 WHERE post_id = ?', [$post['id']]);
        if ($makeBest) {
            Db::run('UPDATE comments SET is_best = 1 WHERE id = ?', [$c['id']]);
        }
    });
    jsonOut(['is_best' => $makeBest]);
}

function reactionTarget(string $type, int $id, int $viewer): array
{
    if ($type === 'post') {
        $t = visiblePost($id, $viewer);
    } else {
        $t = Db::one(COMMENT_SELECT . ' WHERE c.id = ?', [$id]);
        if ($t) {
            $post = visiblePost((int)$t['post_id'], $viewer);
            $blocked = blockedIds($viewer);
            if (!$post || $t['status'] !== 'published' || in_array((int)$t['user_id'], $blocked, true) || $t['author_status'] !== 'active') {
                $t = null;
            }
        }
    }
    if (!$t) {
        fail(404, 'not_found', 'این مورد پیدا نشد یا دیگر در دسترس نیست.');
    }
    return $t;
}

function hReact(): void
{
    $u = requireUser();
    $in = body();
    $type = pick($in, 'target_type');
    $kind = pick($in, 'kind');
    $allowed = $type === 'post' ? ['done', 'up', 'down'] : ['up', 'down'];
    if (!in_array($type, ['post', 'comment'], true) || !in_array($kind, $allowed, true)) {
        fail(422, 'react', 'واکنش نامعتبر است.');
    }
    $id = (int)($in['target_id'] ?? 0);
    $t = reactionTarget($type, $id, (int)$u['id']);
    if ((int)$t['user_id'] === (int)$u['id']) {
        fail(422, 'own', 'به محتوای خودتان نمی‌توانید واکنش بدهید.');
    }
    rateLimit('u:' . $u['id'], 'react', 120, 60, 'واکنش‌ها خیلی سریع ثبت می‌شوند. کمی صبر کنید.');
    Db::tx(function () use ($u, $type, $id, $kind) {
        $existing = Db::one('SELECT id FROM reactions WHERE user_id = ? AND target_type = ? AND target_id = ? AND kind = ?', [$u['id'], $type, $id, $kind]);
        if ($existing) {
            Db::run('DELETE FROM reactions WHERE id = ?', [$existing['id']]);
        } else {
            // لایک و دیسلایک با هم نیستند: انتخاب یکی، دیگری را برمی‌دارد
            if ($kind === 'up' || $kind === 'down') {
                $opposite = $kind === 'up' ? 'down' : 'up';
                Db::run('DELETE FROM reactions WHERE user_id = ? AND target_type = ? AND target_id = ? AND kind = ?', [$u['id'], $type, $id, $opposite]);
            }
            Db::run('INSERT INTO reactions (user_id, target_type, target_id, kind, created_at) VALUES (?, ?, ?, ?, ?)', [$u['id'], $type, $id, $kind, now()]);
        }
    });
    if ($type === 'post') {
        recountPost($id);
        $row = Db::one('SELECT done_count, up_count, down_count FROM posts WHERE id = ?', [$id]);
    } else {
        recountComment($id);
        $row = Db::one('SELECT up_count, down_count FROM comments WHERE id = ?', [$id]);
    }
    $mine = reactionsMap((int)$u['id'], $type, [$id]);
    jsonOut([
        'counts' => $type === 'post'
            ? ['done' => (int)$row['done_count'], 'up' => (int)$row['up_count'], 'down' => (int)$row['down_count'], 'score' => (int)$row['up_count'] - (int)$row['down_count']]
            : ['up' => (int)$row['up_count'], 'down' => (int)$row['down_count'], 'score' => (int)$row['up_count'] - (int)$row['down_count']],
        'my_reactions' => $mine[$id] ?? [],
    ]);
}

/* ---------------- reports ---------------- */

function targetExists(string $type, int $id): array
{
    if ($type === 'post') {
        $row = Db::one('SELECT id, user_id, status FROM posts WHERE id = ?', [$id]);
    } else {
        $row = Db::one('SELECT id, user_id, status, post_id FROM comments WHERE id = ?', [$id]);
    }
    if (!$row) {
        fail(404, 'not_found', 'این مورد پیدا نشد.');
    }
    return $row;
}

function hReport(): void
{
    $u = requireUser();
    $in = body();
    $type = pick($in, 'target_type');
    $reason = pick($in, 'reason');
    if (!in_array($type, ['post', 'comment'], true)) {
        fail(422, 'target', 'نوع مورد نامعتبر است.');
    }
    if (!isset(REPORT_REASONS[$reason]) || $reason === 'appeal') {
        fail(422, 'reason', 'دلیل گزارش را انتخاب کنید.');
    }
    $id = (int)($in['target_id'] ?? 0);
    $t = reactionTarget($type, $id, (int)$u['id']);
    if ((int)$t['user_id'] === (int)$u['id']) {
        fail(422, 'own', 'نمی‌توانید محتوای خودتان را گزارش کنید.');
    }
    if (Db::one("SELECT id FROM reports WHERE reporter_id = ? AND target_type = ? AND target_id = ? AND status = 'open'", [$u['id'], $type, $id])) {
        fail(409, 'duplicate', 'این مورد را قبلاً گزارش کرده‌اید.');
    }
    rateLimit('u:' . $u['id'], 'report', 20, 86400, 'تعداد گزارش‌های امروز شما به سقف رسیده است.');
    $note = mb_substr(cleanText((string)($in['note'] ?? '')), 0, 500);
    Db::run(
        "INSERT INTO reports (reporter_id, target_type, target_id, reason, note, status, created_at) VALUES (?, ?, ?, ?, ?, 'open', ?)",
        [$u['id'], $type, $id, $reason, $note, now()]
    );
    $distinct = (int)Db::val(
        "SELECT COUNT(DISTINCT reporter_id) FROM reports WHERE target_type = ? AND target_id = ? AND status = 'open' AND reason <> 'appeal'",
        [$type, $id]
    );
    if ($distinct >= (int)(cfg()['report_auto_hide_threshold'] ?? 3) && $t['status'] === 'published') {
        applyModAction($type, $id, 'hide', 'auto_hidden', 0);
    }
    jsonOut(['message' => 'گزارش شما ثبت شد. تیم گفتگو آن را بررسی می‌کند.'], 201);
}

/* ---------------- challenges ---------------- */

function challengeOut(array $c, int $uid): array
{
    $today = today();
    $days = (int)round((strtotime($c['ends_on']) - strtotime($c['starts_on'])) / 86400) + 1;
    $joined = $uid > 0 && Db::one('SELECT 1 FROM challenge_members WHERE challenge_id = ? AND user_id = ?', [$c['id'], $uid]);
    $checkins = $uid > 0
        ? array_map(static fn($r) => $r['day'], Db::all('SELECT day FROM challenge_checkins WHERE challenge_id = ? AND user_id = ? ORDER BY day', [$c['id'], $uid]))
        : [];
    $inRange = $c['starts_on'] <= $today && $today <= $c['ends_on'];
    return [
        'id' => (int)$c['id'],
        'title' => $c['title'],
        'description' => $c['description'],
        'protocol_id' => $c['protocol_id'],
        'starts_on' => $c['starts_on'],
        'ends_on' => $c['ends_on'],
        'days' => $days,
        'members' => (int)Db::val('SELECT COUNT(*) FROM challenge_members WHERE challenge_id = ?', [$c['id']]),
        'joined' => (bool)$joined,
        'checkins' => $checkins,
        'done_days' => count($checkins),
        'today_checked' => in_array($today, $checkins, true),
        'can_checkin' => (bool)$joined && $inRange && !in_array($today, $checkins, true),
        'is_upcoming' => $c['starts_on'] > $today,
    ];
}

function hChallenges(): void
{
    $uid = viewerId();
    $rows = Db::all("SELECT * FROM challenges WHERE status = 'active' AND ends_on >= ? ORDER BY starts_on ASC, id ASC", [today()]);
    jsonOut(['items' => array_map(static fn($c) => challengeOut($c, $uid), $rows)]);
}

function activeChallenge(int $id): array
{
    $c = Db::one("SELECT * FROM challenges WHERE id = ? AND status = 'active' AND ends_on >= ?", [$id, today()]);
    if (!$c) {
        fail(404, 'not_found', 'این چالش فعال نیست.');
    }
    return $c;
}

function hJoin(string $id): void
{
    $u = requireUser();
    $c = activeChallenge((int)$id);
    if (!Db::one('SELECT 1 FROM challenge_members WHERE challenge_id = ? AND user_id = ?', [$c['id'], $u['id']])) {
        Db::run('INSERT INTO challenge_members (challenge_id, user_id, joined_at) VALUES (?, ?, ?)', [$c['id'], $u['id'], now()]);
    }
    jsonOut(['challenge' => challengeOut($c, (int)$u['id'])]);
}

function hLeave(string $id): void
{
    $u = requireUser();
    $c = activeChallenge((int)$id);
    Db::tx(function () use ($c, $u) {
        Db::run('DELETE FROM challenge_checkins WHERE challenge_id = ? AND user_id = ?', [$c['id'], $u['id']]);
        Db::run('DELETE FROM challenge_members WHERE challenge_id = ? AND user_id = ?', [$c['id'], $u['id']]);
    });
    jsonOut(['challenge' => challengeOut($c, (int)$u['id'])]);
}

function hCheckin(string $id): void
{
    $u = requireUser();
    $c = activeChallenge((int)$id);
    if (!Db::one('SELECT 1 FROM challenge_members WHERE challenge_id = ? AND user_id = ?', [$c['id'], $u['id']])) {
        fail(403, 'not_joined', 'برای ثبت روزانه ابتدا به چالش بپیوندید.');
    }
    $today = today();
    if ($today < $c['starts_on']) {
        fail(422, 'not_started', 'این چالش هنوز شروع نشده است.');
    }
    if (!Db::one('SELECT 1 FROM challenge_checkins WHERE challenge_id = ? AND user_id = ? AND day = ?', [$c['id'], $u['id'], $today])) {
        Db::run('INSERT INTO challenge_checkins (challenge_id, user_id, day, created_at) VALUES (?, ?, ?, ?)', [$c['id'], $u['id'], $today, now()]);
    }
    jsonOut(['challenge' => challengeOut($c, (int)$u['id'])]);
}

function hUncheckin(string $id): void
{
    $u = requireUser();
    $c = activeChallenge((int)$id);
    Db::run('DELETE FROM challenge_checkins WHERE challenge_id = ? AND user_id = ? AND day = ?', [$c['id'], $u['id'], today()]);
    jsonOut(['challenge' => challengeOut($c, (int)$u['id'])]);
}

function hChallengePosts(string $id): void
{
    $viewer = viewerId();
    $items = feedList($viewer, ['challenge' => (int)$id, 'sort' => 'new', 'limit' => 50, 'offset' => 0]);
    jsonOut(['items' => $items]);
}

/* ---------------- moderation (staff) ---------------- */

function targetPreview(string $type, int $id): ?array
{
    if ($type === 'post') {
        $r = Db::one(POST_SELECT . ' WHERE p.id = ?', [$id]);
        if (!$r) {
            return null;
        }
        return ['type' => 'post', 'id' => $id, 'title' => $r['title'], 'body' => mb_substr((string)$r['body'], 0, 400),
                'status' => $r['status'], 'kind' => $r['kind'], 'protocol_id' => $r['protocol_id'],
                'author' => authorOut($r), 'author_banned' => $r['author_status'] === 'banned'];
    }
    $r = Db::one(COMMENT_SELECT . ' WHERE c.id = ?', [$id]);
    if (!$r) {
        return null;
    }
    return ['type' => 'comment', 'id' => $id, 'post_id' => (int)$r['post_id'], 'title' => null,
            'body' => mb_substr((string)$r['body'], 0, 400), 'status' => $r['status'],
            'author' => authorOut($r), 'author_banned' => $r['author_status'] === 'banned'];
}

function hAdminOverview(): void
{
    requireStaff();
    jsonOut([
        'open_reports' => (int)Db::val("SELECT COUNT(*) FROM reports WHERE status = 'open'"),
        'pending_posts' => (int)Db::val("SELECT COUNT(*) FROM posts WHERE status = 'pending'"),
        'pending_comments' => (int)Db::val("SELECT COUNT(*) FROM comments WHERE status = 'pending'"),
        'hidden_items' => (int)Db::val("SELECT COUNT(*) FROM posts WHERE status = 'hidden'") + (int)Db::val("SELECT COUNT(*) FROM comments WHERE status = 'hidden'"),
        'users' => (int)Db::val("SELECT COUNT(*) FROM users WHERE status <> 'deleted'"),
        'banned' => (int)Db::val("SELECT COUNT(*) FROM users WHERE status = 'banned'"),
        'active_challenges' => (int)Db::val("SELECT COUNT(*) FROM challenges WHERE status = 'active' AND ends_on >= ?", [today()]),
    ]);
}

function hAdminReports(): void
{
    requireStaff();
    $status = pick($_GET, 'status', 'open');
    if (!in_array($status, ['open', 'actioned', 'dismissed'], true)) {
        $status = 'open';
    }
    $rows = Db::all(
        "SELECT r.*, ru.handle AS reporter_handle FROM reports r JOIN users ru ON ru.id = r.reporter_id
         WHERE r.status = ? ORDER BY r.created_at DESC, r.id DESC LIMIT 100",
        [$status]
    );
    $items = [];
    foreach ($rows as $r) {
        $items[] = [
            'id' => (int)$r['id'],
            'reason' => $r['reason'],
            'reason_label' => REPORT_REASONS[$r['reason']] ?? $r['reason'],
            'note' => $r['note'],
            'reporter' => $r['reporter_handle'],
            'created_at' => $r['created_at'],
            'status' => $r['status'],
            'target' => targetPreview($r['target_type'], (int)$r['target_id']),
            'open_reports_for_target' => (int)Db::val(
                "SELECT COUNT(*) FROM reports WHERE target_type = ? AND target_id = ? AND status = 'open'",
                [$r['target_type'], $r['target_id']]
            ),
        ];
    }
    jsonOut(['items' => $items]);
}

/** Applies a moderation decision to a post or comment and records it. */
function applyModAction(string $type, int $id, string $action, string $code, int $modId): void
{
    $table = $type === 'post' ? 'posts' : 'comments';
    $row = Db::one("SELECT * FROM $table WHERE id = ?", [$id]);
    if (!$row) {
        fail(404, 'not_found', 'این مورد پیدا نشد.');
    }
    $note = MOD_REASONS[$code] ?? MOD_REASONS['other'];
    switch ($action) {
        case 'hide':
            Db::run("UPDATE $table SET status = 'hidden', mod_note = ?, updated_at = ? WHERE id = ?", [$note, now(), $id]);
            break;
        case 'remove':
        case 'reject':
            Db::run("UPDATE $table SET status = 'removed', mod_note = ?, updated_at = ? WHERE id = ?", [$note, now(), $id]);
            break;
        case 'restore':
        case 'approve':
            Db::run("UPDATE $table SET status = 'published', mod_note = NULL, updated_at = ? WHERE id = ?", [now(), $id]);
            break;
        case 'dismiss':
            break;
        default:
            fail(422, 'action', 'کار نامعتبر است.');
    }
    if ($type === 'post') {
        recountPost($id);
    } else {
        recountPost((int)$row['post_id']);
    }
    Db::run('INSERT INTO mod_log (mod_id, target_type, target_id, action, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        [$modId, $type, $id, $action, $code, now()]);
}

function banUser(int $uid, string $code, int $modId): void
{
    $u = Db::one('SELECT * FROM users WHERE id = ?', [$uid]);
    if (!$u || $u['role'] === 'admin') {
        fail(422, 'ban', 'این کاربر قابل محدودسازی نیست.');
    }
    Db::tx(function () use ($uid, $code, $modId) {
        Db::run("UPDATE users SET status = 'banned', ban_reason = ? WHERE id = ?", [MOD_REASONS[$code] ?? MOD_REASONS['other'], $uid]);
        Db::run('DELETE FROM sessions WHERE user_id = ?', [$uid]);
        Db::run('INSERT INTO mod_log (mod_id, target_type, target_id, action, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)',
            [$modId, 'user', $uid, 'ban', $code, now()]);
    });
}

function hAdminResolve(string $reportId): void
{
    $staff = requireStaff();
    $r = Db::one('SELECT * FROM reports WHERE id = ?', [(int)$reportId]);
    if (!$r) {
        fail(404, 'not_found', 'گزارش پیدا نشد.');
    }
    $in = body();
    $action = pick($in, 'action');
    $code = pick($in, 'reason_code', in_array($r['reason'], array_keys(MOD_REASONS), true) ? $r['reason'] : 'other');
    if (!isset(MOD_REASONS[$code])) {
        $code = 'other';
    }
    if ($action === 'ban') {
        $owner = $r['target_type'] === 'post'
            ? Db::one('SELECT user_id FROM posts WHERE id = ?', [$r['target_id']])
            : Db::one('SELECT user_id FROM comments WHERE id = ?', [$r['target_id']]);
        if (!$owner) {
            fail(404, 'not_found', 'این مورد پیدا نشد.');
        }
        banUser((int)$owner['user_id'], $code, (int)$staff['id']);
        $status = 'actioned';
    } elseif (in_array($action, ['hide', 'remove', 'restore', 'dismiss'], true)) {
        if ($action !== 'dismiss') {
            applyModAction($r['target_type'], (int)$r['target_id'], $action, $code, (int)$staff['id']);
        }
        $status = $action === 'dismiss' ? 'dismissed' : 'actioned';
    } else {
        fail(422, 'action', 'کار نامعتبر است.');
    }
    Db::run(
        "UPDATE reports SET status = ?, resolved_at = ?, resolved_by = ? WHERE target_type = ? AND target_id = ? AND status = 'open'",
        [$status, now(), $staff['id'], $r['target_type'], $r['target_id']]
    );
    jsonOut(['ok' => true]);
}

function hAdminReview(): void
{
    requireStaff();
    $items = [];
    foreach (Db::all(POST_SELECT . " WHERE p.status = 'pending' ORDER BY p.created_at ASC LIMIT 100") as $p) {
        $items[] = ['type' => 'post', 'id' => (int)$p['id'], 'title' => $p['title'], 'body' => $p['body'],
                    'kind' => $p['kind'], 'protocol_id' => $p['protocol_id'], 'author' => authorOut($p),
                    'created_at' => $p['created_at'], 'reasons' => holdReasons($p['title'] . "\n" . $p['body'])];
    }
    foreach (Db::all(COMMENT_SELECT . " WHERE c.status = 'pending' ORDER BY c.created_at ASC LIMIT 100") as $c) {
        $items[] = ['type' => 'comment', 'id' => (int)$c['id'], 'post_id' => (int)$c['post_id'], 'title' => null,
                    'body' => $c['body'], 'author' => authorOut($c), 'created_at' => $c['created_at'],
                    'reasons' => holdReasons($c['body'])];
    }
    jsonOut(['items' => $items]);
}

function hAdminContent(string $type, string $id): void
{
    $staff = requireStaff();
    $action = pick(body(), 'action');
    $code = pick(body(), 'reason_code', 'other');
    if ($action === 'ban') {
        $table = $type === 'post' ? 'posts' : 'comments';
        $row = Db::one("SELECT user_id FROM $table WHERE id = ?", [(int)$id]);
        if (!$row) {
            fail(404, 'not_found', 'این مورد پیدا نشد.');
        }
        banUser((int)$row['user_id'], $code, (int)$staff['id']);
    } else {
        applyModAction($type, (int)$id, $action, $code, (int)$staff['id']);
    }
    jsonOut(['ok' => true]);
}

function hAdminUsers(): void
{
    requireStaff();
    $q = mb_substr(pick($_GET, 'q'), 0, 40);
    $sql = "SELECT id, handle, role, status, ban_reason, created_at FROM users WHERE status <> 'deleted'";
    $params = [];
    if ($q !== '') {
        $sql .= " AND handle_key LIKE ? ESCAPE '!'";
        $params[] = '%' . mb_strtolower(str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $q)) . '%';
    }
    $sql .= ' ORDER BY created_at DESC LIMIT 100';
    $rows = Db::all($sql, $params);
    jsonOut(['items' => array_map(static fn($r) => [
        'id' => (int)$r['id'], 'handle' => $r['handle'], 'role' => $r['role'], 'status' => $r['status'],
        'ban_reason' => $r['ban_reason'], 'created_at' => substr((string)$r['created_at'], 0, 10),
        'posts' => (int)Db::val('SELECT COUNT(*) FROM posts WHERE user_id = ?', [$r['id']]),
    ], $rows)]);
}

function hAdminUser(string $id): void
{
    $staff = requireStaff();
    $uid = (int)$id;
    if ($uid === (int)$staff['id']) {
        fail(422, 'self', 'این کار را روی حساب خودتان نمی‌توانید انجام دهید.');
    }
    $action = pick(body(), 'action');
    $code = pick(body(), 'reason_code', 'other');
    $target = Db::one("SELECT * FROM users WHERE id = ? AND status <> 'deleted'", [$uid]);
    if (!$target) {
        fail(404, 'not_found', 'کاربر پیدا نشد.');
    }
    switch ($action) {
        case 'ban':
            banUser($uid, $code, (int)$staff['id']);
            break;
        case 'unban':
            Db::run("UPDATE users SET status = 'active', ban_reason = NULL WHERE id = ?", [$uid]);
            Db::run('INSERT INTO mod_log (mod_id, target_type, target_id, action, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)',
                [$staff['id'], 'user', $uid, 'unban', null, now()]);
            break;
        case 'make_mod':
        case 'remove_mod':
            if ($staff['role'] !== 'admin') {
                fail(403, 'forbidden', 'فقط مدیر می‌تواند نقش تیم تعدیل را تغییر دهد.');
            }
            $role = $action === 'make_mod' ? 'mod' : 'user';
            Db::run('UPDATE users SET role = ? WHERE id = ?', [$role, $uid]);
            Db::run('INSERT INTO mod_log (mod_id, target_type, target_id, action, reason, created_at) VALUES (?, ?, ?, ?, ?, ?)',
                [$staff['id'], 'user', $uid, $action, null, now()]);
            break;
        default:
            fail(422, 'action', 'کار نامعتبر است.');
    }
    jsonOut(['ok' => true]);
}

function hAdminLog(): void
{
    requireStaff();
    $rows = Db::all(
        'SELECT l.*, u.handle AS mod_handle FROM mod_log l LEFT JOIN users u ON u.id = l.mod_id ORDER BY l.created_at DESC, l.id DESC LIMIT 200'
    );
    jsonOut(['items' => array_map(static fn($r) => [
        'mod' => $r['mod_id'] == 0 ? 'سامانه' : ($r['mod_handle'] ?? 'نامشخص'),
        'target_type' => $r['target_type'], 'target_id' => (int)$r['target_id'],
        'action' => $r['action'], 'reason' => $r['reason'], 'created_at' => $r['created_at'],
    ], $rows)]);
}

function hAdminChallenges(): void
{
    requireStaff();
    $rows = Db::all('SELECT * FROM challenges ORDER BY starts_on DESC, id DESC LIMIT 100');
    jsonOut(['items' => array_map(static fn($c) => challengeOut($c, 0), $rows)]);
}

function hAdminChallengeCreate(): void
{
    $staff = requireStaff();
    $in = body();
    $title = requireTextRange(cleanText((string)($in['title'] ?? '')), 3, 120, 'title', 'عنوان چالش باید بین ۳ تا ۱۲۰ نویسه باشد.');
    $desc = requireTextRange(cleanText((string)($in['description'] ?? '')), 10, 1000, 'description', 'توضیح چالش باید بین ۱۰ تا ۱۰۰۰ نویسه باشد.');
    $start = ensureDate(pick($in, 'starts_on'), 'starts_on');
    $end = ensureDate(pick($in, 'ends_on'), 'ends_on');
    $days = (int)round((strtotime($end) - strtotime($start)) / 86400) + 1;
    if ($days < 1 || $days > 60) {
        fail(422, 'ends_on', 'مدت چالش باید بین ۱ تا ۶۰ روز باشد.');
    }
    $protocol = pick($in, 'protocol_id') ?: null;
    if ($protocol !== null && !preg_match('/^[a-z0-9-]{2,40}$/', $protocol)) {
        fail(422, 'protocol', 'پروتکل نامعتبر است.');
    }
    $id = Db::insert(
        "INSERT INTO challenges (title, description, protocol_id, starts_on, ends_on, status, created_by, created_at) VALUES (?, ?, ?, ?, ?, 'active', ?, ?)",
        [$title, $desc, $protocol, $start, $end, $staff['id'], now()]
    );
    jsonOut(['id' => $id], 201);
}

function hAdminChallengeSet(string $id): void
{
    requireStaff();
    $action = pick(body(), 'action');
    if (!in_array($action, ['archive', 'activate'], true)) {
        fail(422, 'action', 'کار نامعتبر است.');
    }
    Db::run('UPDATE challenges SET status = ? WHERE id = ?', [$action === 'archive' ? 'archived' : 'active', (int)$id]);
    jsonOut(['ok' => true]);
}

/* ---------------- buddies (همراهی متقابل، اختیاری) ---------------- */

function buddyState(int $viewer, int $other): string
{
    $row = buddyRow($viewer, $other);
    if (!$row) {
        return 'none';
    }
    if ($row['status'] === 'accepted') {
        return 'accepted';
    }
    return (int)$row['requester_id'] === $viewer ? 'pending_out' : 'pending_in';
}

function buddyRow(int $a, int $b): ?array
{
    return Db::one(
        'SELECT * FROM buddies WHERE (requester_id = ? AND addressee_id = ?) OR (requester_id = ? AND addressee_id = ?)',
        [$a, $b, $b, $a]
    );
}

function hBuddies(): void
{
    $u = requireUser();
    $uid = (int)$u['id'];
    $rows = Db::all(
        "SELECT b.*, ru.handle AS r_handle, ru.status AS r_status, au.handle AS a_handle, au.status AS a_status
         FROM buddies b
         JOIN users ru ON ru.id = b.requester_id
         JOIN users au ON au.id = b.addressee_id
         WHERE (b.requester_id = ? OR b.addressee_id = ?) AND ru.status = 'active' AND au.status = 'active'
         ORDER BY b.created_at DESC",
        [$uid, $uid]
    );
    $items = [];
    $blocked = blockedIds($uid);
    foreach ($rows as $r) {
        $outgoing = (int)$r['requester_id'] === $uid;
        $other = $outgoing
            ? ['id' => (int)$r['addressee_id'], 'handle' => $r['a_handle']]
            : ['id' => (int)$r['requester_id'], 'handle' => $r['r_handle']];
        if (in_array($other['id'], $blocked, true)) {
            continue;
        }
        $items[] = [
            'user' => $other,
            'status' => $r['status'],
            'direction' => $r['status'] === 'pending' ? ($outgoing ? 'out' : 'in') : 'both',
            'created_at' => $r['created_at'],
        ];
    }
    jsonOut(['items' => $items]);
}

function hBuddyRequest(string $id): void
{
    $u = requireUser();
    $uid = (int)$u['id'];
    $target = (int)$id;
    if ($target === $uid) {
        fail(422, 'self', 'نمی‌توانید خودتان را همراه خود کنید.');
    }
    if (!Db::one("SELECT id FROM users WHERE id = ? AND status = 'active'", [$target])) {
        fail(404, 'not_found', 'کاربر پیدا نشد.');
    }
    if (in_array($target, blockedIds($uid), true)) {
        fail(403, 'blocked', 'امکان ارسال درخواست به این کاربر نیست.');
    }
    $row = buddyRow($uid, $target);
    if ($row) {
        if ($row['status'] === 'accepted') {
            fail(409, 'exists', 'شما از قبل همراه هستید.');
        }
        if ((int)$row['requester_id'] === $uid) {
            fail(409, 'pending', 'درخواست شما قبلاً فرستاده شده است.');
        }
        // این کاربر قبلاً به ما درخواست داده: با پذیرش خودکار، همراهی برقرار می‌شود
        Db::run("UPDATE buddies SET status = 'accepted', accepted_at = ? WHERE requester_id = ? AND addressee_id = ?", [now(), $target, $uid]);
        jsonOut(['status' => 'accepted']);
    }
    rateLimit('u:' . $uid, 'buddy', 20, 86400, 'تعداد درخواست همراهی امروز شما به سقف رسیده است.');
    Db::run("INSERT INTO buddies (requester_id, addressee_id, status, created_at) VALUES (?, ?, 'pending', ?)", [$uid, $target, now()]);
    jsonOut(['status' => 'pending'], 201);
}

function hBuddyAccept(string $id): void
{
    $u = requireUser();
    $uid = (int)$u['id'];
    $row = buddyRow($uid, (int)$id);
    if (!$row || $row['status'] !== 'pending' || (int)$row['addressee_id'] !== $uid) {
        fail(404, 'not_found', 'درخواست همراهی پیدا نشد.');
    }
    Db::run("UPDATE buddies SET status = 'accepted', accepted_at = ? WHERE requester_id = ? AND addressee_id = ?", [now(), (int)$id, $uid]);
    jsonOut(['status' => 'accepted']);
}

function hBuddyRemove(string $id): void
{
    $u = requireUser();
    $uid = (int)$u['id'];
    $row = buddyRow($uid, (int)$id);
    if (!$row) {
        fail(404, 'not_found', 'این همراهی پیدا نشد.');
    }
    Db::run('DELETE FROM buddies WHERE requester_id = ? AND addressee_id = ?', [$row['requester_id'], $row['addressee_id']]);
    jsonOut(['removed' => true]);
}

/* ---------------- تشخیص سلامت (فقط مدیر) ---------------- */

function hAdminDiagnose(): void
{
    requireAdmin();
    $checks = [];
    $add = static function (string $name, bool $ok, string $detail = '') use (&$checks) {
        $checks[] = ['name' => $name, 'ok' => $ok, 'detail' => $detail];
    };
    $cfg = cfg();
    $driver = (string)($cfg['db']['driver'] ?? '');
    $add('نسخهٔ PHP (حداقل ۸٫۱)', version_compare(PHP_VERSION, '8.1.0', '>='), PHP_VERSION);
    foreach (['pdo', 'json', 'mbstring'] as $ext) {
        $add('افزونهٔ ' . $ext, extension_loaded($ext));
    }
    $add('درایور پایگاه داده', in_array($driver, ['mysql', 'sqlite'], true), $driver);
    if ($driver === 'mysql') {
        $add('افزونهٔ pdo_mysql', extension_loaded('pdo_mysql'));
    }
    $add('setup.php حذف شده', !file_exists(__DIR__ . '/../setup.php'), '');
    $add('setup_token تغییر کرده', !str_starts_with((string)$cfg['setup_token'], 'REPLACE_') && strlen((string)$cfg['setup_token']) >= 16);
    $add('ip_salt تغییر کرده', !str_starts_with((string)$cfg['ip_salt'], 'REPLACE_') && strlen((string)$cfg['ip_salt']) >= 16);
    $add('پوشهٔ data قابل نوشتن', is_writable(__DIR__ . '/../data'));

    try {
        $pdo = Db::pdo();
        $version = $driver === 'sqlite' ? Db::val('SELECT sqlite_version()') : Db::val('SELECT VERSION()');
        $add('اتصال به پایگاه داده', true, (string)$version);
        $tables = ['users', 'sessions', 'posts', 'comments', 'reactions', 'reports', 'blocks', 'mod_log',
                   'rate_events', 'challenges', 'challenge_members', 'challenge_checkins', 'buddies'];
        $missing = [];
        foreach ($tables as $t) {
            try {
                Db::val("SELECT COUNT(*) FROM $t");
            } catch (Throwable $e) {
                $missing[] = $t;
            }
        }
        $add('جدول‌های لازم', !$missing, $missing ? 'ناموجود: ' . implode(', ', $missing) : 'همه ساخته شده‌اند');
        // نوشتن و خواندن واقعی؛ تغییرات در پایان برگردانده می‌شوند
        $roundTrip = false;
        $pdo->beginTransaction();
        try {
            Db::run('INSERT INTO rate_events (k, act, created_at) VALUES (?, ?, ?)', ['diagnose', 'diagnose', now()]);
            $roundTrip = (int)Db::val("SELECT COUNT(*) FROM rate_events WHERE k = 'diagnose'") >= 1;
        } finally {
            $pdo->rollBack();
        }
        $add('نوشتن و خواندن از پایگاه داده', $roundTrip);
    } catch (Throwable $e) {
        error_log('community diagnose: ' . $e->getMessage());
        $add('اتصال به پایگاه داده', false, 'اتصال برقرار نشد. مقادیر db در config.php را بررسی کنید.');
    }
    $ok = !array_filter($checks, static fn($c) => !$c['ok']);
    jsonOut(['ok' => $ok, 'checks' => $checks, 'time' => now()]);
}
