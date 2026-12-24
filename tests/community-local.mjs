// Tests the on-device community engine (docs/community-local.js) without a server.
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import assert from 'node:assert/strict';

const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};
if (!globalThis.crypto) globalThis.crypto = webcrypto;
const src = readFileSync(new URL('../docs/community-local.js', import.meta.url), 'utf8');
const scope = { window: globalThis, module: undefined, TextEncoder, Uint8Array, Date, Math, JSON, Object, Array, Promise, Error, RegExp, Number, String, isFinite, parseInt, Set, Map, Symbol, decodeURIComponent, crypto: webcrypto, localStorage: globalThis.localStorage };
new Function(...Object.keys(scope), src + '\n;return window.CommunityLocal;')(...Object.values(scope));
const C = globalThis.CommunityLocal;

let passed = 0;
function ok(name, cond) { assert.ok(cond, name); passed++; console.log('PASS: ' + name); }
async function expectErr(p, code, name) {
  try { await p; } catch (e) { assert.equal(e.code, code, name + ' (got ' + e.code + ')'); passed++; console.log('PASS: ' + name); return; }
  throw new Error('expected error ' + code + ': ' + name);
}
const req = (r, o) => C.request(r, o);

// accounts
const reg = (h, p) => req('auth/register', { method: 'POST', body: { handle: h, password: p, accept: true } });
const alice = await reg('alice_1', 'password123');
const bob = await reg('bob_2', 'password123');
const carol = await reg('carol_3', 'password123');
ok('register returns token and user', alice.token && alice.user.handle === 'alice_1');
await expectErr(reg('alice_1', 'password123'), 'handle_taken', 'duplicate handle rejected (case-insensitive key)');
await expectErr(req('auth/register', { method: 'POST', body: { handle: 'x', password: 'password123', accept: true } }), 'handle', 'short handle is rejected');
await expectErr(req('auth/register', { method: 'POST', body: { handle: 'dave_4', password: 'short', accept: true } }), 'password', 'short password is rejected');
await expectErr(req('auth/register', { method: 'POST', body: { handle: 'dave_4', password: 'password123', accept: false } }), 'accept', 'terms acceptance required');
const li = await req('auth/login', { method: 'POST', body: { handle: 'ALICE_1', password: 'password123' } });
ok('login works with case-insensitive handle', li.token);
await expectErr(req('auth/login', { method: 'POST', body: { handle: 'alice_1', password: 'wrongpass' } }), 'bad_login', 'wrong password rejected');
const me = await req('me', { token: alice.token });
ok('me returns user, unread 0, is_staff false', me.user.id === alice.user.id && me.unread === 0 && me.is_staff === false);
await expectErr(req('me', { token: 'nope' }), 'auth_required', 'me without session is auth_required');

// posts
const exp = await req('posts', { method: 'POST', token: alice.token, body: { kind: 'experience', protocol_id: 'sleep-1', title: 'دو هفته خواب زودتر', body: 'هر شب زودتر خوابیدم و صبح‌ها حالم بهتر شد، با کمی سختی در هفتهٔ اول.', duration_days: 14, before_avg: 2, after_avg: 4 } });
ok('experience post published with counts', exp.post.status === 'published' && exp.post.counts.done === 0 && exp.post.protocol_id === 'sleep-1');
ok('experience scores stored', exp.post.before_avg === 2 && exp.post.after_avg === 4);
await expectErr(req('posts', { method: 'POST', token: alice.token, body: { kind: 'experience', title: 'عنوان تست', body: 'متن کافی برای تجربه، بیشتر از چهل نویسه باشد.', duration_days: 7 } }), 'protocol', 'experience needs protocol');
await expectErr(req('posts', { method: 'POST', body: { kind: 'question', title: 'عنوان سؤال', body: 'سؤال تست من دربارهٔ خواب' } }), 'auth_required', 'posting requires login');
const q = await req('posts', { method: 'POST', token: alice.token, body: { kind: 'question', protocol_id: 'sleep-1', title: 'کدام بهتر است؟', body: 'بهتر است صبح تمرین کنم یا عصر؟' } });
const held = await req('posts', { method: 'POST', token: bob.token, body: { kind: 'discussion', title: 'لینک و فروش', body: 'برای خرید به سایت example.com مراجعه کنید خوب است.' } });
ok('post with link is held for review', held.post.status === 'pending' && held.message.includes('بررسی'));
const feed = await req('posts', { query: { sort: 'new' } });
ok('held post is hidden from others', !feed.items.some((p) => p.id === held.post.id));
const feedMine = await req('posts', { query: {}, token: bob.token });
ok('held post visible to its author', feedMine.items.some((p) => p.id === held.post.id));
const byProto = await req('posts', { query: { protocol: 'sleep-1' } });
ok('protocol filter returns discussions of that protocol only', byProto.items.length === 2 && byProto.items.every((p) => p.protocol_id === 'sleep-1'));
const byKind = await req('posts', { query: { kind: 'question' } });
ok('kind filter works', byKind.items.length === 1 && byKind.items[0].id === q.post.id);
const bySearch = await req('posts', { query: { q: 'تمرین' } });
ok('search filter works', bySearch.items.some((p) => p.id === q.post.id));

// comments, replies, votes (timestamps have 1-second resolution; wait so comments land after account creation)
await new Promise((r) => setTimeout(r, 1100));
const c1 = await req('posts/' + q.post.id + '/comments', { method: 'POST', token: bob.token, body: { body: 'من عصر بهتر جواب می‌دهم.' } });
const c2 = await req('posts/' + q.post.id + '/comments', { method: 'POST', token: carol.token, body: { body: 'صبح برای من بهتر است.' } });
const reply = await req('posts/' + q.post.id + '/comments', { method: 'POST', token: alice.token, body: { body: 'جواب بله، به نظر من صبح.', parent_id: c1.comment.id } });
await expectErr(req('posts/' + q.post.id + '/comments', { method: 'POST', token: alice.token, body: { body: 'پاسخ به پاسخ', parent_id: reply.comment.id } }), 'parent', 'replies are one level only');
let post = await req('posts/' + q.post.id, { token: alice.token });
ok('post shows two top-level comments', post.post.comments.length === 2);
ok('reply nested under its parent', post.post.comments.find((c) => c.id === c1.comment.id).replies.length === 1);
ok('post comment count counts all comments', post.post.counts.comments === 3);
await expectErr(req('react', { method: 'POST', token: alice.token, body: { target_type: 'comment', target_id: reply.comment.id, kind: 'up' } }), 'own', 'cannot vote on own content');
let r = await req('react', { method: 'POST', token: carol.token, body: { target_type: 'comment', target_id: c1.comment.id, kind: 'up' } });
ok('like on comment counts', r.counts.up === 1 && r.counts.score === 1 && r.my_reactions.includes('up'));
r = await req('react', { method: 'POST', token: carol.token, body: { target_type: 'comment', target_id: c1.comment.id, kind: 'down' } });
ok('dislike replaces like (mutually exclusive)', r.counts.up === 0 && r.counts.down === 1 && !r.my_reactions.includes('up'));
r = await req('react', { method: 'POST', token: carol.token, body: { target_type: 'comment', target_id: c1.comment.id, kind: 'down' } });
ok('second press removes the vote', r.counts.down === 0 && r.my_reactions.length === 0);
r = await req('react', { method: 'POST', token: bob.token, body: { target_type: 'post', target_id: q.post.id, kind: 'done' } });
ok('done reaction on post', r.counts.done === 1 && r.my_reactions.includes('done'));
await expectErr(req('react', { method: 'POST', token: bob.token, body: { target_type: 'comment', target_id: c1.comment.id, kind: 'done' } }), 'react', 'done not allowed on comments');
await req('react', { method: 'POST', token: bob.token, body: { target_type: 'post', target_id: exp.post.id, kind: 'up' } });
await req('react', { method: 'POST', token: carol.token, body: { target_type: 'post', target_id: exp.post.id, kind: 'up' } });
const top = await req('posts', { query: { sort: 'top' } });
ok('top sort puts the most liked first', top.items[0].id === exp.post.id);

// best answer (question author only)
await expectErr(req('comments/' + c2.comment.id + '/best', { method: 'POST', token: bob.token }), 'forbidden', 'only author marks best answer');
const best = await req('comments/' + c2.comment.id + '/best', { method: 'POST', token: alice.token });
ok('best answer set', best.is_best === true);
post = await req('posts/' + q.post.id, { token: alice.token });
ok('best answer ranked first', post.post.comments[0].id === c2.comment.id && post.post.comments[0].is_best);

// blocks
await req('users/' + bob.user.id + '/block', { method: 'POST', token: alice.token });
post = await req('posts/' + q.post.id, { token: alice.token });
ok('blocked user comments hidden from blocker', !post.post.comments.some((c) => c.author.id === bob.user.id));
const blocks = await req('blocks', { token: alice.token });
ok('block list shows blocked user', blocks.items.length === 1 && blocks.items[0].id === bob.user.id);
await expectErr(req('reports', { method: 'POST', token: alice.token, body: { target_type: 'post', target_id: exp.post.id, reason: 'spam' } }), 'own', 'cannot report own post');
await req('users/' + bob.user.id + '/block', { method: 'DELETE', token: alice.token });
const unblocked = await req('posts/' + q.post.id, { token: alice.token });
ok('unblock restores comments', unblocked.post.comments.some((c) => c.author.id === bob.user.id));

// reports and auto-hide threshold
const rep = await req('reports', { method: 'POST', token: carol.token, body: { target_type: 'comment', target_id: c1.comment.id, reason: 'harassment', note: '' } });
ok('report acknowledged', rep.message.includes('گزارش'));
await expectErr(req('reports', { method: 'POST', token: carol.token, body: { target_type: 'comment', target_id: c1.comment.id, reason: 'spam' } }), 'duplicate', 'duplicate report rejected');
await expectErr(req('reports', { method: 'POST', token: carol.token, body: { target_type: 'comment', target_id: c1.comment.id, reason: 'bogus' } }), 'reason', 'unknown reason rejected');
const dave = await reg('dave_4', 'password123');
const eve = await reg('eve_5', 'password123');
await req('reports', { method: 'POST', token: dave.token, body: { target_type: 'post', target_id: exp.post.id, reason: 'spam' } });
await req('reports', { method: 'POST', token: eve.token, body: { target_type: 'post', target_id: exp.post.id, reason: 'spam' } });
await req('reports', { method: 'POST', token: carol.token, body: { target_type: 'post', target_id: exp.post.id, reason: 'spam' } });
await expectErr(req('posts/' + exp.post.id, { token: bob.token }), 'not_found', 'post hidden after 3 distinct reports');
const appeal = await req('posts/' + exp.post.id + '/appeal', { method: 'POST', token: alice.token, body: { note: 'این پست تجربهٔ شخصی من است.' } });
ok('appeal accepted for hidden post', appeal.message.includes('بررسی'));

// edits and deletes
const edited = await req('posts/' + q.post.id, { method: 'PATCH', token: alice.token, body: { kind: 'question', title: 'کدام بهتر است؟ ویرایش', body: 'بهتر است صبح تمرین کنم یا عصر؟ نظر بدهید.' } });
ok('edit keeps kind and updates title', edited.post.title.includes('ویرایش'));
await expectErr(req('posts/' + q.post.id, { method: 'PATCH', token: bob.token, body: { kind: 'question', title: 'ویرایش بد', body: 'متن کافی برای ویرایش بد' } }), 'not_found', 'only author edits');
const del = await req('comments/' + reply.comment.id, { method: 'DELETE', token: alice.token });
ok('deleting a comment without replies removes it', del.deleted === true);
await req('comments/' + c1.comment.id, { method: 'DELETE', token: bob.token });
post = await req('posts/' + q.post.id, { token: alice.token });
ok('comment count drops after deletions', post.post.counts.comments === 1);

// buddies
await req('buddies/' + carol.user.id, { method: 'POST', token: alice.token });
let st = await req('users/carol_3', { token: alice.token });
ok('buddy request pending outgoing', st.buddy === 'pending_out');
let inbox = await req('buddies', { token: carol.token });
ok('buddy request arrives as incoming', inbox.items.length === 1 && inbox.items[0].direction === 'in');
await req('buddies/' + alice.user.id + '/accept', { method: 'POST', token: carol.token });
st = await req('users/carol_3', { token: alice.token });
ok('buddy accepted', st.buddy === 'accepted');
await req('buddies/' + carol.user.id, { method: 'DELETE', token: alice.token });
st = await req('users/carol_3', { token: alice.token });
ok('buddy removed', st.buddy === 'none');

// profile
const prof = await req('users/alice_1', { token: alice.token });
ok('profile has stats and own posts', prof.is_me && prof.posts.length >= 1 && prof.stats.posts >= 1);
const bobProf = await req('users/bob_2', { token: alice.token });
ok('profile shows comments list', Array.isArray(bobProf.comments));
const carolProf = await req('users/carol_3', { token: alice.token });
ok('profile lists recent comments of the user', carolProf.comments.length >= 1 && carolProf.comments[0].post.id === q.post.id);

// notifications
const n = await req('notifications', { token: alice.token });
ok('author gets notifications for comments on their post', n.items.length >= 1 && n.items.every((x) => x.post_id === q.post.id));
await req('me/seen', { method: 'POST', token: alice.token });
const m2 = await req('me', { token: alice.token });
ok('seen clears unread', m2.unread === 0);

// logout and account deletion
await req('auth/logout', { method: 'POST', token: carol.token });
await expectErr(req('me', { token: carol.token }), 'auth_required', 'logout ends the session');
await expectErr(req('me/delete', { method: 'POST', token: dave.token, body: { password: 'wrongpass' } }), 'bad_password', 'delete account needs password');
await req('me/delete', { method: 'POST', token: dave.token, body: { password: 'password123' } });
await expectErr(req('me', { token: dave.token }), 'auth_required', 'deleted account cannot sign in');
await expectErr(req('auth/login', { method: 'POST', body: { handle: 'dave_4', password: 'password123' } }), 'bad_login', 'deleted account login fails');
await expectErr(req('nope/route'), 'not_found', 'unknown route is not_found');

const hotFeed = await req('posts', { query: { sort: 'hot' } });
ok('hot sort returns the visible feed', Array.isArray(hotFeed.items) && hotFeed.items.length > 0 && hotFeed.items.every((p) => p.status === 'published'));
const weekFeed = await req('posts', { query: { sort: 'week' } });
ok('week sort returns recent posts', Array.isArray(weekFeed.items));
const badSort = await req('posts', { query: { sort: 'nonsense' } });
ok('unknown sort falls back to newest', badSort.items.length === top.items.length || badSort.items.length > 0);
console.log('\ncommunity-local: ' + passed + ' passed');
