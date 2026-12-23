<?php
declare(strict_types=1);

require __DIR__ . '/../lib/util.php';
require __DIR__ . '/../lib/Db.php';
require __DIR__ . '/../lib/rules.php';
require __DIR__ . '/../lib/auth.php';
require __DIR__ . '/../lib/content.php';
require __DIR__ . '/../lib/handlers.php';

function corsHeaders(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && in_array($origin, cfg()['allowed_origins'] ?? [], true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Headers: Content-Type, X-Auth-Token');
        header('Access-Control-Allow-Methods: GET, POST, PATCH, DELETE, OPTIONS');
        header('Access-Control-Max-Age: 600');
    }
}

/* [method, path pattern, handler] */
const ROUTES = [
    ['GET', 'health', 'hHealth'],
    ['POST', 'auth/register', 'hRegister'],
    ['POST', 'auth/login', 'hLogin'],
    ['POST', 'auth/logout', 'hLogout'],
    ['GET', 'me', 'hMe'],
    ['POST', 'me/delete', 'hDeleteMe'],
    ['POST', 'me/seen', 'hSeen'],
    ['GET', 'notifications', 'hNotifications'],
    ['GET', 'users/([^/]+)', 'hProfile'],
    ['GET', 'blocks', 'hBlocks'],
    ['GET', 'buddies', 'hBuddies'],
    ['POST', 'buddies/(\d+)', 'hBuddyRequest'],
    ['POST', 'buddies/(\d+)/accept', 'hBuddyAccept'],
    ['DELETE', 'buddies/(\d+)', 'hBuddyRemove'],
    ['POST', 'users/(\d+)/block', 'hBlock'],
    ['DELETE', 'users/(\d+)/block', 'hUnblock'],
    ['GET', 'posts', 'hFeed'],
    ['POST', 'posts', 'hPostCreate'],
    ['GET', 'posts/(\d+)', 'hPostShow'],
    ['PATCH', 'posts/(\d+)', 'hPostEdit'],
    ['DELETE', 'posts/(\d+)', 'hPostDelete'],
    ['POST', 'posts/(\d+)/comments', 'hCommentCreate'],
    ['POST', 'posts/(\d+)/appeal', 'hAppeal'],
    ['POST', 'comments/(\d+)/best', 'hBest'],
    ['DELETE', 'comments/(\d+)', 'hCommentDelete'],
    ['POST', 'react', 'hReact'],
    ['POST', 'reports', 'hReport'],
    ['GET', 'challenges', 'hChallenges'],
    ['POST', 'challenges/(\d+)/join', 'hJoin'],
    ['POST', 'challenges/(\d+)/leave', 'hLeave'],
    ['POST', 'challenges/(\d+)/checkin', 'hCheckin'],
    ['POST', 'challenges/(\d+)/uncheckin', 'hUncheckin'],
    ['GET', 'challenges/(\d+)/posts', 'hChallengePosts'],
    ['GET', 'admin/overview', 'hAdminOverview'],
    ['GET', 'admin/reports', 'hAdminReports'],
    ['POST', 'admin/reports/(\d+)', 'hAdminResolve'],
    ['GET', 'admin/review', 'hAdminReview'],
    ['POST', 'admin/content/(post|comment)/(\d+)', 'hAdminContent'],
    ['GET', 'admin/users', 'hAdminUsers'],
    ['POST', 'admin/users/(\d+)', 'hAdminUser'],
    ['GET', 'admin/log', 'hAdminLog'],
    ['GET', 'admin/diagnose', 'hAdminDiagnose'],
    ['GET', 'admin/challenges', 'hAdminChallenges'],
    ['POST', 'admin/challenges', 'hAdminChallengeCreate'],
    ['POST', 'admin/challenges/(\d+)', 'hAdminChallengeSet'],
];

corsHeaders();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
$path = trim((string)($_GET['r'] ?? ''), '/');

try {
    foreach (ROUTES as [$rm, $pattern, $handler]) {
        if ($rm !== $method) {
            continue;
        }
        if (preg_match('~^' . $pattern . '$~', $path, $m)) {
            array_shift($m);
            $handler(...$m);
        }
    }
} catch (PDOException $e) {
    error_log('community: ' . $e->getMessage());
    fail(500, 'server', 'خطای سرور رخ داد. کمی بعد دوباره تلاش کنید.');
}
fail(404, 'not_found', 'این مسیر پیدا نشد.');
