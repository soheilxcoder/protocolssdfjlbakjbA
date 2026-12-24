<?php
declare(strict_types=1);

const POST_SELECT = 'SELECT p.*, u.handle AS author_handle, u.status AS author_status, u.id AS author_id
                     FROM posts p JOIN users u ON u.id = p.user_id';

const COMMENT_SELECT = 'SELECT c.*, u.handle AS author_handle, u.status AS author_status, u.id AS author_id
                        FROM comments c JOIN users u ON u.id = c.user_id';

/** Posts visible to a viewer: published, active author, not blocked either way, or the viewer's own. */
function visiblePostSql(int $v): array
{
    return [
        "((p.status = 'published' AND u.status = 'active'
           AND p.user_id NOT IN (SELECT blocked_id FROM blocks WHERE blocker_id = ?)
           AND p.user_id NOT IN (SELECT blocker_id FROM blocks WHERE blocked_id = ?))
          OR p.user_id = ?)",
        [$v, $v, $v],
    ];
}

function blockedIds(int $viewer): array
{
    if ($viewer <= 0) {
        return [];
    }
    $rows = Db::all(
        'SELECT blocked_id AS id FROM blocks WHERE blocker_id = ? UNION SELECT blocker_id AS id FROM blocks WHERE blocked_id = ?',
        [$viewer, $viewer]
    );
    return array_map(static fn($r) => (int)$r['id'], $rows);
}

function reactionsMap(int $viewer, string $type, array $ids): array
{
    $ids = array_values(array_unique(array_map('intval', $ids)));
    if ($viewer <= 0 || !$ids) {
        return [];
    }
    $in = implode(',', array_fill(0, count($ids), '?'));
    $rows = Db::all(
        "SELECT target_id, kind FROM reactions WHERE user_id = ? AND target_type = ? AND target_id IN ($in)",
        array_merge([$viewer, $type], $ids)
    );
    $map = [];
    foreach ($rows as $r) {
        $map[(int)$r['target_id']][] = $r['kind'];
    }
    return $map;
}

function recountPost(int $id): void
{
    Db::run(
        "UPDATE posts SET
           done_count = (SELECT COUNT(*) FROM reactions WHERE target_type = 'post' AND target_id = ? AND kind = 'done'),
           up_count = (SELECT COUNT(*) FROM reactions WHERE target_type = 'post' AND target_id = ? AND kind = 'up'),
           down_count = (SELECT COUNT(*) FROM reactions WHERE target_type = 'post' AND target_id = ? AND kind = 'down'),
           comment_count = (SELECT COUNT(*) FROM comments WHERE post_id = ? AND status = 'published')
         WHERE id = ?",
        [$id, $id, $id, $id, $id]
    );
}

function recountComment(int $id): void
{
    Db::run(
        "UPDATE comments SET
           up_count = (SELECT COUNT(*) FROM reactions WHERE target_type = 'comment' AND target_id = ? AND kind = 'up'),
           down_count = (SELECT COUNT(*) FROM reactions WHERE target_type = 'comment' AND target_id = ? AND kind = 'down')
         WHERE id = ?",
        [$id, $id, $id]
    );
}

/** امتیاز Wilson (کران پایین فاصلهٔ اطمینان ۹۵٪) برای رتبه‌بندی منصفانهٔ دیدگاه‌ها. */
function wilsonScore(int $up, int $down): float
{
    $n = $up + $down;
    if ($n === 0) {
        return 0.0;
    }
    $z = 1.96;
    $p = $up / $n;
    return ($p + $z * $z / (2 * $n) - $z * sqrt(($p * (1 - $p) + $z * $z / (4 * $n)) / $n)) / (1 + $z * $z / $n);
}

/** امتیاز داغ‌بودن (شبیه رتبه‌بندی Reddit): لگاریتم امتیاز + تازگی. */
function hotScore(array $p): float
{
    $s = (int)$p['up_count'] - (int)$p['down_count'];
    $sign = $s <=> 0;
    $order = log(max(1, abs($s)), 10);
    $secs = strtotime((string)$p['created_at']) - 1134028003;
    return $sign * $order + $secs / 45000;
}

function authorOut(array $row, string $prefix = 'author_'): array
{
    $deleted = ($row[$prefix . 'status'] ?? '') === 'deleted';
    return [
        'id' => (int)$row[$prefix . 'id'],
        'handle' => $deleted ? 'کاربر حذف‌شده' : (string)$row[$prefix . 'handle'],
        'deleted' => $deleted,
    ];
}

function postOut(array $p, int $viewer, array $kinds = []): array
{
    // پست‌های در انتظار، پنهان یا حذف‌شده فقط برای نویسنده قابل مشاهده‌اند (بقیه 404 می‌گیرند).
    $mine = (int)$p['user_id'] === $viewer;
    return [
        'id' => (int)$p['id'],
        'kind' => $p['kind'],
        'protocol_id' => $p['protocol_id'],
        'challenge_id' => $p['challenge_id'] !== null ? (int)$p['challenge_id'] : null,
        'title' => $p['title'],
        'body' => $p['body'],
        'status' => $p['status'],
        'mod_note' => $mine ? $p['mod_note'] : null,
        'author' => authorOut($p),
        'duration_days' => $p['duration_days'] !== null ? (int)$p['duration_days'] : null,
        'before_avg' => $p['before_avg'] !== null ? (float)$p['before_avg'] : null,
        'after_avg' => $p['after_avg'] !== null ? (float)$p['after_avg'] : null,
        'counts' => [
            'done' => (int)$p['done_count'],
            'up' => (int)$p['up_count'],
            'down' => (int)$p['down_count'],
            'score' => (int)$p['up_count'] - (int)$p['down_count'],
            'comments' => (int)$p['comment_count'],
        ],
        'mine' => $mine,
        'my_reactions' => $kinds,
        'created_at' => $p['created_at'],
        'updated_at' => $p['updated_at'],
    ];
}

function commentOut(array $c, int $viewer, array $kinds, bool $placeholder): array
{
    $mine = (int)$c['user_id'] === $viewer;
    return [
        'id' => (int)$c['id'],
        'post_id' => (int)$c['post_id'],
        'parent_id' => $c['parent_id'] !== null ? (int)$c['parent_id'] : null,
        'body' => $placeholder ? null : $c['body'],
        'status' => $c['status'],
        'placeholder' => $placeholder,
        'is_best' => (int)$c['is_best'] === 1,
        'author' => authorOut($c),
        'counts' => [
            'up' => (int)$c['up_count'],
            'down' => (int)$c['down_count'],
            'score' => (int)$c['up_count'] - (int)$c['down_count'],
        ],
        'my_reactions' => $kinds,
        'mine' => $mine,
        'created_at' => $c['created_at'],
        'replies' => [],
    ];
}

/** Two-level comment tree. Hidden or removed comments stay as placeholders only when they have visible replies. */
function commentTree(int $postId, int $viewer): array
{
    $rows = Db::all(COMMENT_SELECT . ' WHERE c.post_id = ? ORDER BY c.created_at ASC, c.id ASC', [$postId]);
    $blocked = blockedIds($viewer);
    $kinds = reactionsMap($viewer, 'comment', array_map(static fn($r) => $r['id'], $rows));
    $tops = [];
    $kids = [];
    foreach ($rows as $r) {
        $own = (int)$r['author_id'] === $viewer;
        if (!$own && (in_array((int)$r['author_id'], $blocked, true) || $r['author_status'] === 'banned')) {
            continue;
        }
        if (!$own && $r['status'] === 'pending') {
            continue;
        }
        $placeholder = !$own && in_array($r['status'], ['hidden', 'removed'], true);
        $item = commentOut($r, $viewer, $kinds[(int)$r['id']] ?? [], $placeholder);
        if ($r['parent_id'] === null) {
            $tops[(int)$r['id']] = $item;
        } else {
            $kids[(int)$r['parent_id']][] = $item;
        }
    }
    $out = [];
    foreach ($tops as $id => $item) {
        $item['replies'] = $kids[$id] ?? [];
        if ($item['placeholder'] && !$item['replies']) {
            continue;
        }
        $out[] = $item;
    }
    $rank = static function (array $a, array $b): int {
        if ($a['is_best'] !== $b['is_best']) {
            return $a['is_best'] ? -1 : 1;
        }
        $wa = wilsonScore($a['counts']['up'], $a['counts']['down']);
        $wb = wilsonScore($b['counts']['up'], $b['counts']['down']);
        if (abs($wa - $wb) > 1e-9) {
            return $wa < $wb ? 1 : -1;
        }
        return strcmp($a['created_at'], $b['created_at']);
    };
    foreach ($out as &$top) {
        usort($top['replies'], $rank);
    }
    unset($top);
    usort($out, $rank);
    return $out;
}

function visiblePost(int $id, int $viewer): ?array
{
    [$vis, $vp] = visiblePostSql($viewer);
    return Db::one(POST_SELECT . " WHERE p.id = ? AND $vis", array_merge([$id], $vp)) ?: null;
}

function feedList(int $viewer, array $f): array
{
    [$vis, $vp] = visiblePostSql($viewer);
    $where = [$vis];
    $params = $vp;
    if (!empty($f['kind'])) {
        $where[] = 'p.kind = ?';
        $params[] = $f['kind'];
    }
    if (!empty($f['protocol'])) {
        $where[] = 'p.protocol_id = ?';
        $params[] = $f['protocol'];
    }
    if (!empty($f['challenge'])) {
        $where[] = 'p.challenge_id = ?';
        $params[] = (int)$f['challenge'];
    }
    if (!empty($f['q'])) {
        $like = '%' . str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $f['q']) . '%';
        $where[] = "(p.title LIKE ? ESCAPE '!' OR p.body LIKE ? ESCAPE '!')";
        $params[] = $like;
        $params[] = $like;
    }
    if (($f['sort'] ?? 'new') === 'week') {
        $where[] = 'p.created_at >= ?';
        $params[] = date('Y-m-d H:i:s', time() - 7 * 86400);
    }
    $sort = $f['sort'] ?? 'new';
    $limit = max(1, min(50, (int)($f['limit'] ?? 20)));
    $offset = max(0, (int)($f['offset'] ?? 0));
    if ($sort === 'hot') {
        // داغ‌ترین: امتیاز با کاهش وزنِ قدیمی‌ها (روی حدود ۳۰۰ پست تازه محاسبه می‌شود)
        $pool = Db::all(POST_SELECT . ' WHERE ' . implode(' AND ', $where) . ' ORDER BY p.created_at DESC, p.id DESC LIMIT 300', $params);
        usort($pool, static fn($a, $b) => hotScore($b) <=> hotScore($a));
        $rows = array_slice($pool, $offset, $limit);
    } else {
        $order = $sort === 'new'
            ? 'p.created_at DESC, p.id DESC'
            : '(p.up_count - p.down_count) DESC, p.created_at DESC, p.id DESC';
        $rows = Db::all(POST_SELECT . ' WHERE ' . implode(' AND ', $where) . " ORDER BY $order LIMIT $limit OFFSET $offset", $params);
    }
    $kinds = reactionsMap($viewer, 'post', array_map(static fn($r) => $r['id'], $rows));
    return array_map(static fn($r) => postOut($r, $viewer, $kinds[(int)$r['id']] ?? []), $rows);
}
