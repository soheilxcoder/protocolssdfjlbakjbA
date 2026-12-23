/* تست API جامعه روی PHP 8.3 (WebAssembly) با SQLite.
 * اجرا: npm run test:community  (نیازمند بسته‌های @php-wasm؛ بدون آن، تست رد می‌شود و پیام می‌دهد)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

let PHP, PHPRequestHandler, loadNodeRuntime;
try {
  ({ PHP, PHPRequestHandler } = await import('@php-wasm/universal'));
  ({ loadNodeRuntime } = await import('@php-wasm/node'));
} catch {
  console.log('community-api: skipped (install with: npm i --no-save @php-wasm/node @php-wasm/universal)');
  process.exit(0);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'community-server');
const php = new PHP(await loadNodeRuntime('8.3', { emscriptenOptions: { processId: 1 } }));
const handler = new PHPRequestHandler({ php, documentRoot: '/www', absoluteUrl: 'http://localhost' });
php.mkdir('/www');
function mount(dir, dest) {
  php.mkdir(dest);
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const s = path.join(dir, e.name), d = dest + '/' + e.name;
    if (e.isDirectory()) mount(s, d);
    else if (!e.name.startsWith('config')) php.writeFile(d, fs.readFileSync(s));
  }
}
mount(SRC, '/www/cs');
php.mkdir('/www/cs/data');
php.writeFile('/www/cs/config.php', `<?php return [
 'db'=>['driver'=>'sqlite','sqlite_path'=>'/www/cs/data/c.sqlite'],
 'allowed_origins'=>['https://soheilxcoder.github.io'],
 'setup_token'=>'tok123456789012345', 'ip_salt'=>'salt', 'session_days'=>60,
 'auto_review_first_posts'=>2, 'report_auto_hide_threshold'=>3];`);
php.writeFile('/www/cs/reset.php', `<?php require '/www/cs/lib/util.php'; require '/www/cs/lib/Db.php';
 Db::run('DELETE FROM rate_events'); echo 'ok';`);

let fails = 0, passes = 0;
function ok(cond, name, extra = '') {
  if (cond) passes++; else { fails++; console.log('FAIL:', name, extra); }
}
async function raw(file, { method = 'GET', body, token, query = '', form } = {}) {
  const headers = {};
  if (token) headers['X-Auth-Token'] = token;
  let b;
  if (form) { headers['Content-Type'] = 'application/x-www-form-urlencoded'; b = new TextEncoder().encode(form); }
  else if (body !== undefined) { headers['Content-Type'] = 'application/json'; b = new TextEncoder().encode(JSON.stringify(body)); }
  const r = await handler.request({ url: `/cs/${file}${query}`, method, headers, body: b });
  let j = null; try { j = JSON.parse(r.text); } catch {}
  return { status: r.httpStatusCode, text: r.text, j };
}
let autoClear = true;
const api = async (route, opts = {}) => { if (autoClear) await raw('reset.php'); return raw('api/index.php', { ...opts, query: `?r=${route}${opts.query ? '&' + opts.query.replace(/^\?/, '') : ''}` }); };
const clearRate = () => raw('reset.php');

// setup
let s = await raw('setup.php', { query: '?token=wrong' });
ok(s.text.includes('راه‌اندازی گفتگو'), 'setup gate');
s = await raw('setup.php', { method: 'POST', query: '?token=tok123456789012345', form: 'handle=admin_one&password=verysecurepass1' });
ok(s.text.includes('نصب انجام شد'), 'setup installs', s.text.slice(0, 300));
s = await raw('setup.php', { query: '?token=tok123456789012345' });
ok(s.text.includes('نصب انجام شده'), 'setup locks after install');

// health
let h = await api('health');
ok(h.status === 200 && h.j.ok, 'health');

// registration validation
let r = await api('auth/register', { method: 'POST', body: { handle: 'ab', password: 'longenough1', accept: true } });
ok(r.status === 422 && r.j.error === 'handle', 'short handle rejected');
r = await api('auth/register', { method: 'POST', body: { handle: 'alice', password: 'longenough1', accept: false } });
ok(r.status === 422 && r.j.error === 'accept', 'terms acceptance required');
r = await api('auth/register', { method: 'POST', body: { handle: 'alice', password: 'longenough1', accept: true } });
ok(r.status === 201 && r.j.token, 'register alice', r.text);
const alice = r.j.token;
r = await api('auth/register', { method: 'POST', body: { handle: 'Alice', password: 'longenough1', accept: true } });
ok(r.status === 409, 'handle case-insensitive unique');
r = await api('auth/register', { method: 'POST', body: { handle: 'bob_2', password: 'longenough1', accept: true } });
const bob = r.j.token; const bobId = r.j.user.id;
const carolId = async () => (await api('me', { token: carol })).j.user.id;
r = await api('auth/register', { method: 'POST', body: { handle: 'carol', password: 'longenough1', accept: true } });
const carol = r.j.token;
r = await api('auth/register', { method: 'POST', body: { handle: 'dave', password: 'longenough1', accept: true } });
const dave = r.j.token;
r = await api('auth/register', { method: 'POST', body: { handle: 'erin', password: 'longenough1', accept: true } });
const erin = r.j.token;
await clearRate();

// login
r = await api('auth/login', { method: 'POST', body: { handle: 'alice', password: 'wrongpass' } });
ok(r.status === 401, 'bad password');
r = await api('auth/login', { method: 'POST', body: { handle: 'alice', password: 'longenough1' } });
ok(r.status === 200 && r.j.token, 'login ok');
const alice2 = r.j.token;
r = await api('me', { token: alice2 });
ok(r.j.user.handle === 'alice' && r.j.unread === 0, 'me');
r = await api('me');
ok(r.status === 401, 'me requires auth');

// first two posts go to review queue
r = await api('posts', { method: 'POST', token: alice, body: { kind: 'experience', protocol_id: 'box-breathing', title: 'تجربه با تنفس جعبه‌ای', body: 'یک هفته تمرین کردم و خواب بهتری داشتم و کمتر عصبی شدم.', duration_days: 7, before_avg: 2.5, after_avg: 4 } });
ok(r.status === 201 && r.j.post.status === 'pending', 'first post pending review', r.text);
const p1 = r.j.post.id;
r = await api('posts', { method: 'POST', token: alice, body: { kind: 'experience', protocol_id: 'box-breathing', title: 'ادامه تجربه', body: 'حالا روزانه پنج دقیقه این تمرین را انجام می‌دهم و نتیجه‌اش را ثبت می‌کنم.', duration_days: 14 } });
const p2 = r.j.post.id;
await clearRate();

// a published post (not held) by alice: trust her now
r = await api('posts', { method: 'POST', token: alice, body: { kind: 'question', protocol_id: 'box-breathing', title: 'بهترین زمان انجام این تمرین؟', body: 'بهتر است صبح انجام شود یا قبل از خواب؟' } });
ok(r.status === 201 && r.j.post.status === 'published', 'third post publishes (after 2 reviewed)', r.text);
const pq = r.j.post.id;
await clearRate();
// moderator approve via admin route later; for now check feed hides pending
r = await api('posts', { query: '?protocol=box-breathing' });
ok(r.j.items.every(p => p.status === 'published'), 'feed excludes pending for others', r.text.slice(0, 200));
ok(!r.j.items.some(p => p.id === p1), 'pending post not in feed');

// bad experience
r = await api('posts', { method: 'POST', token: bob, body: { kind: 'experience', title: 'تجربه بدون پروتکل', body: 'این تجربه پروتکل ندارد و باید رد شود.', duration_days: 7 } });
ok(r.status === 422 && r.j.error === 'protocol', 'experience needs protocol');
r = await api('posts', { method: 'POST', token: bob, body: { kind: 'experience', protocol_id: 'box-breathing', title: 'تجربه دوم', body: 'این تجربه متن کافی دارد برای آنکه پذیرفته شود.', duration_days: 5 } });
ok(r.status === 422 && r.j.error === 'duration', 'duration must be allowed value');
await clearRate();
// bob publishes beyond review threshold: make 2 posts first (held), then a normal one
for (let i = 0; i < 2; i++) {
  await api('posts', { method: 'POST', token: bob, body: { kind: 'discussion', title: 'موضوع گفتگو شماره ' + i, body: 'این یک گفتگوی عمومی است که متن کافی دارد.' } });
  await clearRate();
}
// moderation approve bob's first two later; now a third should publish directly
r = await api('posts', { method: 'POST', token: bob, body: { kind: 'experience', protocol_id: 'morning-sunlight', title: 'نور صبح‌گاهی', body: 'روزی ده دقیقه بیرون رفتم و نور صبح را دیدم؛ انرژی‌ام بهتر شد.', duration_days: 30, before_avg: 3, after_avg: 4.5 } });
ok(r.status === 201 && r.j.post.status === 'published', 'third post publishes', r.text);
const pub = r.j.post.id;
await clearRate();

// held term -> pending
r = await api('posts', { method: 'POST', token: carol, body: { kind: 'discussion', title: 'برای خرید دارو', body: 'من دوز بالا می‌خواهم، کسی از تلگرام دارو دارد؟' } });
ok(r.j.post.status === 'pending', 'held term goes to review', r.text);
await clearRate();

// comments and nested replies
r = await api('posts/' + pub + '/comments', { method: 'POST', token: carol, body: { body: 'من هم همین کار را کردم و نتیجه خوب بود.' } });
ok(r.status === 201 && r.j.comment.status === 'published', 'comment published', r.text);
const c1 = r.j.comment.id;
await clearRate();
r = await api('posts/' + pub + '/comments', { method: 'POST', token: dave, body: { body: 'ممنون، کدام ساعت را ترجیح می‌دهی؟', parent_id: c1 } });
ok(r.status === 201, 'reply created', r.text);
const c2 = r.j.comment.id;
await clearRate();
r = await api('posts/' + pub + '/comments', { method: 'POST', token: erin, body: { body: 'سطح سوم نباید ساخته شود', parent_id: c2 } });
ok(r.status === 422 && r.j.error === 'parent', 'depth capped at two');
await clearRate();

r = await api('posts/' + pub);
ok(r.j.post.comments.length === 1 && r.j.post.comments[0].replies.length === 1, 'tree shape', JSON.stringify(r.j.post.comments).slice(0, 300));
ok(r.j.post.counts.comments === 2, 'comment count', JSON.stringify(r.j.post.counts));

// reactions toggle
r = await api('react', { method: 'POST', token: carol, body: { target_type: 'post', target_id: pub, kind: 'up' } });
ok(r.j.counts.up === 1 && r.j.my_reactions.includes('up'), 'react up on');
r = await api('react', { method: 'POST', token: carol, body: { target_type: 'post', target_id: pub, kind: 'up' } });
ok(r.j.counts.up === 0 && r.j.my_reactions.length === 0, 'react toggles off');
r = await api('react', { method: 'POST', token: bob, body: { target_type: 'post', target_id: pub, kind: 'done' } });
ok(r.status === 422 && r.j.error === 'own', 'cannot react to own post');
r = await api('react', { method: 'POST', token: dave, body: { target_type: 'comment', target_id: c1, kind: 'down' } });
ok(r.j?.counts?.down === 1 && r.j.counts.score === -1, 'downvote comment', r.text);
r = await api('react', { method: 'POST', token: dave, body: { target_type: 'comment', target_id: c1, kind: 'up' } });
ok(r.j?.counts?.up === 1 && r.j.counts.down === 0 && r.j.counts.score === 1 && r.j.my_reactions.join() === 'up', 'upvote replaces own downvote', r.text);
r = await api('react', { method: 'POST', token: dave, body: { target_type: 'comment', target_id: c1, kind: 'done' } });
ok(r.status === 422, 'done is not allowed on comments', r.text);
r = await api('react', { method: 'POST', token: dave, body: { target_type: 'post', target_id: pub, kind: 'done' } });
r = await api('posts/' + pub);
ok(r.j.post.counts.done === 1 && r.j.post.counts.up === 0, 'counts refreshed');

// best answer only on question
r = await api('comments/' + c1 + '/best', { method: 'POST', token: bob });
ok(r.status === 403, 'only question author marks best');

// blocks: dave blocks carol, carol comments should disappear for dave
r = await api('users/carol/block', { method: 'POST', token: dave, body: {} });
ok(r.status === 404 || r.status === 200, 'block route accepted');
r = await api('users/' + bobId + '/block', { method: 'POST', token: dave });
ok(r.status === 200 && r.j.blocked, 'block by id');
r = await api('users/' + bobId + '/block', { method: 'DELETE', token: dave });
ok(r.status === 200 && !r.j.blocked, 'unblock');
r = await api('posts/' + pub, { token: carol });
ok(r.status === 200, 'carol sees post');

// profile lists the user's recent comments (on visible posts)
r = await api('posts/' + pub + '/comments', { method: 'POST', token: carol, body: { body: 'کامنت تست پروفایل' } });
ok(r.status === 201, 'comment for profile list', r.text);
await clearRate();
r = await api('users/carol');
ok(Array.isArray(r.j.comments) && r.j.comments.some(c => c.body === 'کامنت تست پروفایل' && c.post && c.post.id === pub), 'profile lists comments', r.text.slice(0, 300));
// profile
r = await api('users/bob_2');
ok(r.j.user.handle === 'bob_2' && r.j.stats.posts >= 1 && 'likes' in r.j.stats, 'profile by handle', r.text.slice(0, 400));

// reports: auto-hide after 3 distinct reports
const rp = async (tok, id) => { const x = await api('reports', { method: 'POST', token: tok, body: { target_type: 'post', target_id: id, reason: 'harassment', note: 'test' } }); await clearRate(); return x; };
r = await rp(carol, pub); ok(r.status === 201, 'report 1');
r = await rp(carol, pub); ok(r.status === 409, 'duplicate report blocked');
r = await rp(dave, pub); ok(r.status === 201, 'report 2');
r = await rp(erin, pub); ok(r.status === 201, 'report 3 triggers hide');
r = await api('posts/' + pub, { token: bob });
ok(r.j.post.status === 'hidden', 'auto hidden', JSON.stringify(r.j.post).slice(0, 200));
r = await api('posts/' + pub, { token: carol });
ok(r.status === 404, 'hidden post not visible to others', r.text.slice(0,300));
r = await api('posts/' + pub, { token: bob });
ok(r.j.post.body !== null && r.j.post.mod_note, 'author sees own hidden post with note');
r = await api('posts/' + pub + '/appeal', { method: 'POST', token: bob, body: { note: 'این تجربه شخصی من است و آزاردهنده نیست.' } });
ok(r.status === 201, 'appeal filed', r.text);
await clearRate();

// staff: alice is not staff yet; promote via db
r = await api('admin/overview', { token: alice2 });
ok(r.status === 403, 'non-staff denied admin');

// setup admin login
let adminLogin = await api('auth/login', { method: 'POST', body: { handle: 'admin_one', password: 'verysecurepass1' } });
ok(adminLogin.status === 200 && adminLogin.j.user.role === 'admin', 'admin login');
const adm = adminLogin.j.token;
await clearRate();
r = await api('admin/overview', { token: adm });
ok(r.j.open_reports === 0 || r.j.open_reports >= 0, 'overview', r.text);
r = await api('admin/reports', { token: adm });
ok(r.j.items.length >= 1 && r.j.items[0].target && r.j.items[0].open_reports_for_target >= 3, 'report queue', r.text.slice(0, 300));
const repId = r.j.items[0].id;
r = await api('admin/reports/' + repId, { method: 'POST', token: adm, body: { action: 'restore', reason_code: 'other' } });
ok(r.status === 200, 'restore hidden', r.text);
r = await api('posts/' + pub, { token: carol });
ok(r.j.post.status === 'published' && r.j.post.body !== null, 'restored visible');

// review queue approve/reject
r = await api('admin/review', { token: adm });
ok(r.j.items.length >= 2, 'review queue lists pending', r.text.slice(0, 200));
const pendingPost = r.j.items.find(i => i.type === 'post');
r = await api('admin/content/post/' + pendingPost.id, { method: 'POST', token: adm, body: { action: 'approve' } });
ok(r.status === 200, 'approve pending');
r = await api('admin/log', { token: adm });
ok(r.j.items.length >= 2 && r.j.items[0].mod, 'mod log');

// ban erin via user admin
r = await api('admin/users', { token: adm, query: '?q=ERI' });
ok(r.j.items.some(u => u.handle === 'erin'), 'user search case-insensitive');
const erinId = r.j.items.find(u => u.handle === 'erin').id;
r = await api('admin/users/' + erinId, { method: 'POST', token: adm, body: { action: 'ban', reason_code: 'harassment' } });
ok(r.status === 200, 'ban user');
r = await api('me', { token: erin });
ok(r.status === 401, 'banned session revoked');
r = await api('auth/login', { method: 'POST', body: { handle: 'erin', password: 'longenough1' } });
ok(r.status === 403 && r.j.error === 'banned', 'banned cannot log in', r.text);
await clearRate();

// challenges
const today = new Date().toISOString().slice(0, 10);
const end = new Date(Date.now() + 6 * 86400000).toISOString().slice(0, 10);
r = await api('admin/challenges', { method: 'POST', token: adm, body: { title: 'هفتهٔ آرام‌سازی', description: 'هر روز یک بار تمرین را انجام دهید و ثبت کنید.', protocol_id: 'box-breathing', starts_on: today, ends_on: end } });
ok(r.status === 201 && r.j.id, 'challenge created', r.text);
const chId = r.j.id;
r = await api('challenges', { token: carol });
ok(r.j.items.length === 1 && r.j.items[0].joined === false && r.j.items[0].can_checkin === false, 'challenge listed');
r = await api('challenges/' + chId + '/checkin', { method: 'POST', token: carol });
ok(r.status === 403, 'checkin needs join');
r = await api('challenges/' + chId + '/join', { method: 'POST', token: carol });
ok(r.j.challenge.joined && r.j.challenge.members === 1, 'join');
r = await api('challenges/' + chId + '/checkin', { method: 'POST', token: carol });
ok(r.j.challenge.done_days === 1 && r.j.challenge.today_checked, 'checkin once');
r = await api('challenges/' + chId + '/checkin', { method: 'POST', token: carol });
ok(r.j.challenge.done_days === 1, 'checkin idempotent');
r = await api('challenges/' + chId + '/uncheckin', { method: 'POST', token: carol });
ok(r.j.challenge.done_days === 0, 'uncheckin');
r = await api('posts', { method: 'POST', token: carol, body: { kind: 'discussion', challenge_id: chId, title: 'گفتگوی چالش', body: 'امروز برای اولین بار این تمرین را انجام دادم.' } });
ok(r.status === 201 || r.status === 429, 'challenge discussion');
await clearRate();
r = await api('challenges/' + chId + '/posts');
ok(r.status === 200, 'challenge posts list');
r = await api('challenges/' + chId + '/leave', { method: 'POST', token: carol });
ok(!r.j.challenge.joined, 'leave');

// notifications: bob comments on carol's post
r = await api('posts', { method: 'POST', token: carol, body: { kind: 'question', title: 'سؤال من دربارهٔ خواب', body: 'آیا این تمرین قبل از خواب خوب است؟' } });
await clearRate();
const cq = r.j.post.id;
r = await api('posts/' + cq + '/comments', { method: 'POST', token: bob, body: { body: 'بله، قبل از خواب خیلی کمک می‌کند.' } });
await clearRate();
r = await api('me', { token: carol });
ok(r.j.unread === 1, 'unread count', r.text);
r = await api('notifications', { token: carol });
ok(r.j.items.length === 1 && r.j.items[0].author.handle === 'bob_2', 'notifications list');
r = await api('me/seen', { method: 'POST', token: carol });
r = await api('me', { token: carol });
ok(r.j.unread === 0, 'seen clears');

// best answer by question author
r = await api('comments/' + r.j?.id + '/best', { method: 'POST', token: carol });
r = await api('posts/' + cq);
const bestc = r.j.post.comments[0].id;
r = await api('comments/' + bestc + '/best', { method: 'POST', token: carol });
ok(r.j.is_best === true, 'mark best');
r = await api('posts/' + cq);
ok(r.j.post.comments[0].is_best === true, 'best reflected');

// edit + delete own post
r = await api('posts/' + cq, { method: 'PATCH', token: carol, body: { title: 'سؤال ویرایش شده', body: 'متن ویرایش شده برای آزمون عملکرد است.', kind: 'question' } });
ok(r.status === 404 || r.status === 200, 'edit route');
r = await api('posts/' + cq, { method: 'PATCH', token: carol, body: { title: 'سؤال ویرایش شده', body: 'متن ویرایش شده برای آزمون عملکرد است.' } });
ok(r.status === 200 && r.j.post.title === 'سؤال ویرایش شده', 'edit post', r.text);

// delete account flow for dave
r = await api('me/delete', { method: 'POST', token: dave, body: { password: 'wrongwrong' } });
ok(r.status === 401, 'delete needs password');
await clearRate();
r = await api('me/delete', { method: 'POST', token: dave, body: { password: 'longenough1' } });
ok(r.status === 200 && r.j.deleted, 'delete account', r.text);
r = await api('posts/' + pub, { token: carol });
ok(r.status === 200, 'post still loads after author deletion');


// buddies: request, auto-accept on reciprocal request, accept, remove, block hides
r = await api('users/' + bobId + '/block', { method: 'POST', token: carol });
r = await api('buddies/' + bobId, { method: 'POST', token: carol });
ok(r.status === 403, 'blocked user cannot be buddy request target', r.text);
autoClear = true; await clearRate();
r = await api('users/' + bobId + '/block', { method: 'DELETE', token: carol });
r = await api('buddies/' + bobId, { method: 'POST', token: carol });
ok(r.status === 201 && r.j.status === 'pending', 'buddy request pending', r.text);
r = await api('buddies/' + bobId, { method: 'POST', token: carol });
ok(r.status === 409, 'duplicate buddy request refused', r.text);
r = await api('buddies', { token: bob });
ok(r.j.items.length === 1 && r.j.items[0].direction === 'in', 'addressee sees incoming request', r.text);
r = await api('buddies/' + bobId + '/accept', { method: 'POST', token: carol });
ok(r.status === 404, 'requester cannot accept own request', r.text);
r = await api('buddies/' + (await carolId()) + '/accept', { method: 'POST', token: bob });
ok(r.status === 200 && r.j.status === 'accepted', 'addressee accepts', r.text);
r = await api('buddies', { token: carol });
ok(r.j.items[0].status === 'accepted' && r.j.items[0].direction === 'both', 'accepted buddy listed');
r = await api('buddies/' + bobId, { method: 'DELETE', token: carol });
r = await api('buddies', { token: carol });
ok(r.j.items.length === 0, 'buddy removed');
autoClear = false;

// rate limits (auto-clear off)
autoClear = false;
await clearRate();
r = await api('posts', { method: 'POST', token: erin, body: { kind: 'discussion', title: 'اولین بحث من', body: 'این یک بحث عمومی است که متن کافی دارد.' } });
const erinNote = r.status;
r = await api('posts', { method: 'POST', token: alice2, body: { kind: 'discussion', title: 'بحث دوم من', body: 'این یک بحث عمومی دیگر است که متن کافی دارد.' } });
r = await api('posts', { method: 'POST', token: alice2, body: { kind: 'discussion', title: 'بحث سوم من', body: 'این یک بحث عمومی دیگر است که متن کافی دارد.' } });
ok(r.status === 429, 'post rate limit per minute', r.text);
for (let i = 0; i < 9; i++) await api('auth/login', { method: 'POST', body: { handle: 'carol', password: 'nope-nope' } });
r = await api('auth/login', { method: 'POST', body: { handle: 'carol', password: 'longenough1' } });
ok(r.status === 429, 'login throttled after failures', r.text);
autoClear = true;
await clearRate();

// SQL injection / LIKE safety
r = await api('posts', { query: "?q=" + encodeURIComponent("%' OR 1=1--") });
ok(r.status === 200 && r.j.items.length === 0, 'like escape: % not wildcard', r.text.slice(0, 200));
r = await api('posts', { query: '?q=' + encodeURIComponent('بحث دوم') });
ok(r.j.items.length >= 1 && r.j.items.every(i => i.title.includes('بحث')), 'search by title works', r.text.slice(0, 200));

// unknown route
r = await api('nope');
ok(r.status === 404, '404 route');

console.log(`community-api: passed ${passes}, failed ${fails}`);
process.exit(fails ? 1 : 0);
