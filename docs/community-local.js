/*
 * موتور گفتگو روی همین دستگاه (بدون سرور).
 * همان مسیرها و شکل پاسخ‌های سرور PHP (community-server) را پیاده‌سازی می‌کند،
 * تا رابط کاربری یکسان کار کند. داده‌ها فقط در localStorage همین مرورگر/دستگاه ذخیره می‌شوند.
 * وقتی سرور اختصاصی راه‌اندازی شود و COMMUNITY_API تنظیم شود، رابط به سرور وصل می‌شود.
 */
(function (root) {
  'use strict';

  var KEY = 'protocolsOs.community.local.v1';
  var HELD_TERMS = [
    'قطع دارو', 'داروهایم را قطع', 'دوز بالا', 'دوز زیاد', 'بدون نسخه', 'بدون پزشک',
    'تزریق', 'استروئید', 'فروش', 'خرید و فروش', 'واتس‌اپ', 'واتساپ', 'تلگرام', 'اینستاگرام',
    'شماره تماس', 'whatsapp', 'telegram', 'instagram', 'steroid', 'prescription', 'dosage'
  ];
  var REPORT_REASONS = ['harassment', 'medical_risk', 'spam', 'sexual', 'personal_info', 'self_harm', 'other'];
  var MOD_REASONS = {
    harassment: 'این محتوا آزار یا تحقیر دیگران را دربردارد.',
    medical_risk: 'این محتوا توصیهٔ پزشکی خطرناک یا ادعای درمان قطعی دارد.',
    spam: 'این محتوا تبلیغ، فروش یا هرزنامه است.',
    sexual: 'این محتوا با قوانین گفتگو دربارهٔ محتوای جنسی در تضاد است.',
    personal_info: 'این محتوا اطلاعات شخصی یک فرد را بدون اجازه منتشر می‌کند.',
    self_harm: 'این محتوا آسیب به خود را تشویق یا عادی‌سازی می‌کند.',
    other: 'این محتوا با قوانین گفتگو در تضاد است.',
    review: 'این محتوا تا بررسی تیم گفتگو نمایش داده نمی‌شود.',
    auto_hidden: 'این محتوا به‌دلیل گزارش‌های متعدد، موقتاً پنهان شده و در حال بررسی است.'
  };
  var AUTO_HIDE_AT = 3;

  /* ---------- storage ---------- */
  function emptyDb() {
    return { nextId: 1, users: [], sessions: {}, posts: [], comments: [], reactions: [], reports: [], blocks: [], buddies: [], seen: {} };
  }
  function load() {
    try {
      var raw = root.localStorage.getItem(KEY);
      return raw ? Object.assign(emptyDb(), JSON.parse(raw)) : emptyDb();
    } catch (e) { return emptyDb(); }
  }
  function save(db) { root.localStorage.setItem(KEY, JSON.stringify(db)); }
  function nextId(db) { return db.nextId++; }

  /* ---------- helpers ---------- */
  function nowStr() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' +
      p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  function fail(status, code, message) {
    var e = new Error(message); e.status = status; e.code = code; e.message = message; throw e;
  }
  function cleanText(s) {
    s = String(s == null ? '' : s).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
    s = s.replace(/\n{3,}/g, '\n\n');
    return s.trim();
  }
  function textRange(s, min, max, msg) {
    var n = Array.from(s).length;
    if (n < min || n > max) fail(422, 'invalid', msg);
    return s;
  }
  function normalizeFa(s) {
    s = String(s).toLowerCase().replace(/[يك]/g, function (c) { return c === 'ي' ? 'ی' : 'ک'; })
      .replace(/ۀ/g, 'ه').replace(/\u200C/g, ' ')
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x6F0); });
    return s.replace(/\s+/g, ' ').trim();
  }
  function holdReasons(text) {
    var reasons = [], norm = normalizeFa(text);
    for (var i = 0; i < HELD_TERMS.length; i++) {
      if (norm.indexOf(normalizeFa(HELD_TERMS[i])) !== -1) { reasons.push('term'); break; }
    }
    if (/(https?:\/\/|www\.)|\b[a-z0-9-]+\.(com|net|org|ir|io|co|me|ly)\b/i.test(text)) reasons.push('link');
    return reasons;
  }
  function validHandle(h) {
    return /^[\p{L}\p{N}_]{3,24}$/u.test(h) && !/^[0-9_]+$/.test(h);
  }
  function validProto(p) { return /^[a-z0-9-]{2,40}$/.test(p); }
  function scoreOrNull(v) {
    if (v === null || v === undefined || v === '') return null;
    var f = Number(v);
    if (!isFinite(f) || f < 1 || f > 5) fail(422, 'score', 'امتیاز باید بین ۱ و ۵ باشد.');
    return Math.round(f * 10) / 10;
  }
  function wilson(up, down) {
    var n = up + down;
    if (n === 0) return 0;
    var z = 1.96, p = up / n;
    return (p + z * z / (2 * n) - z * Math.sqrt((p * (1 - p) + z * z / (4 * n)) / n)) / (1 + z * z / n);
  }
  function hex(bytes) {
    return Array.prototype.map.call(bytes, function (b) { return (b < 16 ? '0' : '') + b.toString(16); }).join('');
  }
  function randomHex(n) {
    var a = new Uint8Array(n); root.crypto.getRandomValues(a); return hex(a);
  }
  function hashPassword(pass, saltHex) {
    var enc = new TextEncoder();
    return root.crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return root.crypto.subtle.deriveBits({
        name: 'PBKDF2', hash: 'SHA-256', iterations: 100000,
        salt: enc.encode(saltHex)
      }, k, 256);
    }).then(function (bits) { return hex(new Uint8Array(bits)); });
  }

  /* ---------- lookups ---------- */
  function userById(db, id) { return db.users.find(function (u) { return u.id === id; }) || null; }
  function authorOut(db, uid) {
    var u = userById(db, uid);
    var deleted = !u || u.status === 'deleted';
    return { id: uid, handle: deleted ? 'کاربر حذف‌شده' : u.handle, deleted: deleted };
  }
  function blockedIds(db, viewer) {
    if (!viewer) return [];
    var out = [];
    db.blocks.forEach(function (b) {
      if (b.blocker === viewer) out.push(b.blocked);
      if (b.blocked === viewer) out.push(b.blocker);
    });
    return out;
  }
  function reactionsFor(db, viewer, type, id) {
    if (!viewer) return [];
    return db.reactions.filter(function (r) { return r.uid === viewer && r.type === type && r.id === id; }).map(function (r) { return r.kind; });
  }
  function countsFor(db, type, id) {
    var c = { done: 0, up: 0, down: 0 };
    db.reactions.forEach(function (r) { if (r.type === type && r.id === id && c[r.kind] !== undefined) c[r.kind]++; });
    return c;
  }
  function commentsOf(db, postId) { return db.comments.filter(function (c) { return c.post_id === postId; }); }

  function postVisible(db, p, viewer) {
    if (viewer && p.user_id === viewer) return true;
    if (p.status !== 'published') return false;
    var a = userById(db, p.user_id);
    if (!a || a.status !== 'active') return false;
    return blockedIds(db, viewer).indexOf(p.user_id) === -1;
  }

  function postOut(db, p, viewer) {
    var mine = p.user_id === viewer;
    var c = countsFor(db, 'post', p.id);
    return {
      id: p.id, kind: p.kind, protocol_id: p.protocol_id, challenge_id: null,
      title: p.title, body: p.body, status: p.status,
      mod_note: mine ? p.mod_note : null,
      author: authorOut(db, p.user_id),
      duration_days: p.duration_days, before_avg: p.before_avg, after_avg: p.after_avg,
      counts: {
        done: c.done, up: c.up, down: c.down, score: c.up - c.down,
        comments: commentsOf(db, p.id).filter(function (x) { return x.status === 'published'; }).length
      },
      mine: mine,
      my_reactions: reactionsFor(db, viewer, 'post', p.id),
      created_at: p.created_at, updated_at: p.updated_at
    };
  }

  function commentOut(db, c, viewer, placeholder) {
    var mine = c.user_id === viewer;
    var k = countsFor(db, 'comment', c.id);
    return {
      id: c.id, post_id: c.post_id, parent_id: c.parent_id,
      body: placeholder ? null : c.body, status: c.status, placeholder: placeholder,
      is_best: !!c.is_best, author: authorOut(db, c.user_id),
      counts: { up: k.up, down: k.down, score: k.up - k.down },
      my_reactions: reactionsFor(db, viewer, 'comment', c.id),
      mine: mine, created_at: c.created_at, replies: []
    };
  }

  function commentTree(db, postId, viewer) {
    var rows = commentsOf(db, postId).slice().sort(function (a, b) {
      return a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : a.id - b.id;
    });
    var blocked = blockedIds(db, viewer), tops = [], kids = {};
    rows.forEach(function (r) {
      var own = r.user_id === viewer;
      var au = userById(db, r.user_id);
      if (!own && ((blocked.indexOf(r.user_id) !== -1) || (au && au.status === 'banned'))) return;
      if (!own && r.status === 'pending') return;
      var placeholder = !own && (r.status === 'hidden' || r.status === 'removed');
      var item = commentOut(db, r, viewer, placeholder);
      if (r.parent_id === null) tops.push(item);
      else (kids[r.parent_id] = kids[r.parent_id] || []).push(item);
    });
    var rank = function (a, b) {
      if (a.is_best !== b.is_best) return a.is_best ? -1 : 1;
      var wa = wilson(a.counts.up, a.counts.down), wb = wilson(b.counts.up, b.counts.down);
      if (Math.abs(wa - wb) > 1e-9) return wa < wb ? 1 : -1;
      return a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : 0;
    };
    var out = [];
    tops.forEach(function (t) {
      t.replies = (kids[t.id] || []).sort(rank);
      if (t.placeholder && !t.replies.length) return;
      out.push(t);
    });
    return out.sort(rank);
  }

  function visiblePostOrFail(db, id, viewer) {
    var p = db.posts.find(function (x) { return x.id === id && postVisible(db, x, viewer); });
    if (!p) fail(404, 'not_found', 'این پست پیدا نشد یا دیگر در دسترس نیست.');
    return p;
  }

  function reactionTarget(db, type, id, viewer) {
    var t;
    if (type === 'post') {
      t = db.posts.find(function (x) { return x.id === id && postVisible(db, x, viewer); });
    } else {
      t = db.comments.find(function (x) { return x.id === id; });
      if (t) {
        var p = db.posts.find(function (x) { return x.id === t.post_id && postVisible(db, x, viewer); });
        var au = userById(db, t.user_id);
        if (!p || t.status !== 'published' || blockedIds(db, viewer).indexOf(t.user_id) !== -1 || !au || au.status !== 'active') t = null;
      }
    }
    if (!t) fail(404, 'not_found', 'این مورد پیدا نشد یا دیگر در دسترس نیست.');
    return t;
  }

  function requireUser(db, token) {
    var uid = token && db.sessions[token];
    var u = uid ? userById(db, uid) : null;
    if (!u || u.status !== 'active') fail(401, 'auth_required', 'برای این کار ابتدا وارد شوید.');
    return u;
  }
  function userOut(u) { return { id: u.id, handle: u.handle, created_at: u.created_at }; }
  function unreadCount(db, u) {
    var since = db.seen[u.id] || u.created_at;
    var blocked = blockedIds(db, u.id);
    return db.comments.filter(function (c) {
      if (c.status !== 'published' || c.user_id === u.id || c.created_at <= since) return false;
      var p = db.posts.find(function (x) { return x.id === c.post_id; });
      return p && p.user_id === u.id && blocked.indexOf(c.user_id) === -1;
    }).length;
  }

  function validatePost(input, existing) {
    var kind = existing ? existing.kind : input.kind;
    if (['experience', 'question', 'discussion'].indexOf(kind) === -1) fail(422, 'kind', 'نوع پست نامعتبر است.');
    var protocol = existing ? existing.protocol_id : (input.protocol_id || null);
    if (protocol !== null && !validProto(protocol)) fail(422, 'protocol', 'پروتکل نامعتبر است.');
    if (kind === 'experience' && protocol === null) fail(422, 'protocol', 'برای ثبت تجربه، یک پروتکل انتخاب کنید.');
    var title = textRange(cleanText(input.title), 5, 160, 'عنوان باید بین ۵ تا ۱۶۰ نویسه باشد.');
    var body = textRange(cleanText(input.body),
      kind === 'experience' ? 40 : 10, 4000,
      kind === 'experience' ? 'تجربه باید بین ۴۰ تا ۴۰۰۰ نویسه باشد.' : 'متن باید بین ۱۰ تا ۴۰۰۰ نویسه باشد.');
    var out = { kind: kind, protocol: protocol, title: title, body: body, duration: null, before: null, after: null };
    if (kind === 'experience') {
      var d = parseInt(input.duration_days, 10) || 0;
      if ([7, 14, 21, 30].indexOf(d) === -1) fail(422, 'duration', 'مدت آزمایش باید ۷، ۱۴، ۲۱ یا ۳۰ روز باشد.');
      out.duration = d;
      out.before = scoreOrNull(input.before_avg);
      out.after = scoreOrNull(input.after_avg);
    }
    return out;
  }

  /* ---------- routes ---------- */
  var ROUTES = [];
  function route(method, pattern, fn) { ROUTES.push({ method: method, re: new RegExp('^' + pattern + '$'), fn: fn }); }

  route('POST', 'auth/register', function (db, a) {
    if (!a.body.accept) fail(422, 'accept', 'برای ساخت حساب باید قوانین گفتگو را بپذیرید.');
    var handle = String(a.body.handle || '').trim();
    if (!validHandle(handle)) fail(422, 'handle', 'نام مستعار باید ۳ تا ۲۴ نویسه باشد و فقط حرف، عدد یا _ داشته باشد.');
    var pass = String(a.body.password || '');
    if (Array.from(pass).length < 8 || pass.length > 200) fail(422, 'password', 'رمز عبور باید حداقل ۸ نویسه باشد.');
    var key = handle.toLowerCase();
    if (db.users.some(function (u) { return u.handle_key === key; })) fail(409, 'handle_taken', 'این نام مستعار قبلاً گرفته شده است.');
    var salt = randomHex(16);
    return hashPassword(pass, salt).then(function (hash) {
      var u = { id: nextId(db), handle: handle, handle_key: key, salt: salt, hash: hash, status: 'active', created_at: nowStr() };
      db.users.push(u);
      var token = randomHex(32);
      db.sessions[token] = u.id;
      return { status: 201, body: { token: token, user: userOut(u) } };
    });
  });

  route('POST', 'auth/login', function (db, a) {
    var handle = String(a.body.handle || '').trim();
    var u = db.users.find(function (x) { return x.handle_key === handle.toLowerCase(); });
    if (!u || u.status !== 'active') fail(401, 'bad_login', 'نام مستعار یا رمز عبور درست نیست.');
    return hashPassword(String(a.body.password || ''), u.salt).then(function (hash) {
      if (hash !== u.hash) fail(401, 'bad_login', 'نام مستعار یا رمز عبور درست نیست.');
      var token = randomHex(32);
      db.sessions[token] = u.id;
      return { body: { token: token, user: userOut(u) } };
    });
  });

  route('POST', 'auth/logout', function (db, a) {
    if (a.token) delete db.sessions[a.token];
    return { body: { ok: true } };
  });

  route('GET', 'me', function (db, a) {
    var u = requireUser(db, a.token);
    return { body: { user: userOut(u), unread: unreadCount(db, u), blocked: blockedIds(db, u.id).length, is_staff: false } };
  });

  route('POST', 'me/seen', function (db, a) {
    var u = requireUser(db, a.token);
    db.seen[u.id] = nowStr();
    return { body: { ok: true, unread: 0 } };
  });

  route('POST', 'me/delete', function (db, a) {
    var u = requireUser(db, a.token);
    return hashPassword(String(a.body.password || ''), u.salt).then(function (hash) {
      if (hash !== u.hash) fail(401, 'bad_password', 'رمز عبور درست نیست.');
      var uid = u.id;
      db.reactions = db.reactions.filter(function (r) { return r.uid !== uid; });
      db.posts.forEach(function (p) { if (p.user_id === uid) { p.status = 'removed'; p.title = ''; p.body = ''; } });
      db.comments.forEach(function (c) { if (c.user_id === uid) { c.status = 'removed'; c.body = ''; } });
      db.blocks = db.blocks.filter(function (b) { return b.blocker !== uid && b.blocked !== uid; });
      db.buddies = db.buddies.filter(function (b) { return b.requester !== uid && b.addressee !== uid; });
      Object.keys(db.sessions).forEach(function (t) { if (db.sessions[t] === uid) delete db.sessions[t]; });
      u.status = 'deleted'; u.handle = 'کاربر حذف‌شده'; u.handle_key = 'deleted-' + uid; u.hash = ''; u.salt = '';
      return { body: { deleted: true } };
    });
  });

  route('GET', 'notifications', function (db, a) {
    var u = requireUser(db, a.token);
    var since = db.seen[u.id] || u.created_at;
    var blocked = blockedIds(db, u.id);
    var items = db.comments.filter(function (c) {
      if (c.status !== 'published' || c.user_id === u.id || c.created_at <= since) return false;
      var p = db.posts.find(function (x) { return x.id === c.post_id; });
      return p && p.user_id === u.id && blocked.indexOf(c.user_id) === -1;
    }).sort(function (x, y) { return x.created_at < y.created_at ? 1 : -1; }).slice(0, 50).map(function (c) {
      var p = db.posts.find(function (x) { return x.id === c.post_id; });
      return { post_id: p.id, post_title: p.title, body: c.body, created_at: c.created_at, author: authorOut(db, c.user_id) };
    });
    return { body: { items: items } };
  });

  route('GET', 'users/([^/]+)', function (db, a, handle) {
    var key = decodeURIComponent(handle).toLowerCase();
    var t = db.users.find(function (x) { return x.handle_key === key && x.status === 'active'; });
    if (!t || blockedIds(db, a.token ? db.sessions[a.token] : 0).indexOf(t.id) !== -1) fail(404, 'not_found', 'کاربر پیدا نشد.');
    var viewer = a.token ? (db.sessions[a.token] || 0) : 0;
    var published = db.posts.filter(function (p) { return p.user_id === t.id && p.status === 'published' && postVisible(db, p, viewer); });
    var likes = published.reduce(function (s, p) { return s + countsFor(db, 'post', p.id).up; }, 0);
    var myComments = db.comments.filter(function (c) { return c.user_id === t.id && c.status === 'published'; });
    var comments = myComments.filter(function (c) {
      var p = db.posts.find(function (x) { return x.id === c.post_id; });
      return p && postVisible(db, p, viewer);
    }).sort(function (x, y) { return x.created_at < y.created_at ? 1 : -1; }).slice(0, 20).map(function (c) {
      var p = db.posts.find(function (x) { return x.id === c.post_id; });
      return { id: c.id, body: c.body, created_at: c.created_at, post: { id: p.id, title: p.title, protocol_id: p.protocol_id } };
    });
    var posts = published.slice().sort(function (x, y) { return x.created_at < y.created_at ? 1 : -1; }).slice(0, 10)
      .map(function (p) { return postOut(db, p, viewer); });
    var buddy = 'none';
    if (viewer) {
      var row = buddyRow(db, viewer, t.id);
      if (row) {
        if (row.status === 'accepted') buddy = 'accepted';
        else buddy = row.requester === viewer ? 'pending_out' : 'pending_in';
      }
    }
    return {
      body: {
        user: { id: t.id, handle: t.handle, joined: t.created_at.slice(0, 10) },
        stats: { posts: published.length, likes: likes, comments: myComments.length },
        posts: posts, comments: comments,
        is_me: viewer === t.id,
        buddy: buddy
      }
    };
  });

  route('GET', 'blocks', function (db, a) {
    var u = requireUser(db, a.token);
    var items = db.blocks.filter(function (b) { return b.blocker === u.id; }).reverse().map(function (b) {
      var x = userById(db, b.blocked);
      return { id: b.blocked, handle: x.status === 'deleted' ? 'کاربر حذف‌شده' : x.handle };
    });
    return { body: { items: items } };
  });

  route('POST', 'users/(\\d+)/block', function (db, a, id) {
    var u = requireUser(db, a.token);
    var target = +id;
    if (target === u.id) fail(422, 'self', 'نمی‌توانید خودتان را مسدود کنید.');
    if (!userById(db, target)) fail(404, 'not_found', 'کاربر پیدا نشد.');
    if (!db.blocks.some(function (b) { return b.blocker === u.id && b.blocked === target; })) {
      db.blocks.push({ blocker: u.id, blocked: target, created_at: nowStr() });
    }
    return { body: { blocked: true } };
  });

  route('DELETE', 'users/(\\d+)/block', function (db, a, id) {
    var u = requireUser(db, a.token);
    db.blocks = db.blocks.filter(function (b) { return !(b.blocker === u.id && b.blocked === +id); });
    return { body: { blocked: false } };
  });

  function buddyRow(db, a, b) {
    return db.buddies.find(function (x) { return (x.requester === a && x.addressee === b) || (x.requester === b && x.addressee === a); }) || null;
  }

  route('GET', 'buddies', function (db, a) {
    var u = requireUser(db, a.token);
    var blocked = blockedIds(db, u.id);
    var items = [];
    db.buddies.slice().reverse().forEach(function (b) {
      if (b.requester !== u.id && b.addressee !== u.id) return;
      var outgoing = b.requester === u.id;
      var otherId = outgoing ? b.addressee : b.requester;
      var other = userById(db, otherId);
      if (!other || other.status !== 'active' || blocked.indexOf(otherId) !== -1) return;
      items.push({
        user: { id: otherId, handle: other.handle },
        status: b.status,
        direction: b.status === 'pending' ? (outgoing ? 'out' : 'in') : 'both',
        created_at: b.created_at
      });
    });
    return { body: { items: items } };
  });

  route('POST', 'buddies/(\\d+)', function (db, a, id) {
    var u = requireUser(db, a.token);
    var target = +id;
    if (target === u.id) fail(422, 'self', 'نمی‌توانید خودتان را همراه خود کنید.');
    if (!userById(db, target) || userById(db, target).status !== 'active') fail(404, 'not_found', 'کاربر پیدا نشد.');
    if (blockedIds(db, u.id).indexOf(target) !== -1) fail(403, 'blocked', 'امکان ارسال درخواست به این کاربر نیست.');
    var row = buddyRow(db, u.id, target);
    if (row) {
      if (row.status === 'accepted') fail(409, 'exists', 'شما از قبل همراه هستید.');
      if (row.requester === u.id) fail(409, 'pending', 'درخواست شما قبلاً فرستاده شده است.');
      row.status = 'accepted'; row.accepted_at = nowStr();
      return { body: { status: 'accepted' } };
    }
    db.buddies.push({ requester: u.id, addressee: target, status: 'pending', created_at: nowStr() });
    return { status: 201, body: { status: 'pending' } };
  });

  route('POST', 'buddies/(\\d+)/accept', function (db, a, id) {
    var u = requireUser(db, a.token);
    var row = db.buddies.find(function (x) { return x.requester === +id && x.addressee === u.id && x.status === 'pending'; });
    if (!row) fail(404, 'not_found', 'درخواستی پیدا نشد.');
    row.status = 'accepted'; row.accepted_at = nowStr();
    return { body: { status: 'accepted' } };
  });

  route('DELETE', 'buddies/(\\d+)', function (db, a, id) {
    var u = requireUser(db, a.token);
    var before = db.buddies.length;
    db.buddies = db.buddies.filter(function (x) {
      return !((x.requester === u.id && x.addressee === +id) || (x.requester === +id && x.addressee === u.id));
    });
    if (db.buddies.length === before) fail(404, 'not_found', 'این همراهی پیدا نشد.');
    return { body: { removed: true } };
  });

  route('GET', 'posts', function (db, a) {
    var viewer = a.token ? (db.sessions[a.token] || 0) : 0;
    var q = a.query, sort = q.sort || 'new';
    if (['new', 'hot', 'top', 'week'].indexOf(sort) === -1) sort = 'new';
    if (q.kind && ['experience', 'question', 'discussion'].indexOf(q.kind) === -1) fail(422, 'kind', 'نوع پست نامعتبر است.');
    var protocol = q.protocol && validProto(q.protocol) ? q.protocol : '';
    var text = String(q.q || '').slice(0, 80).toLowerCase();
    var weekAgo = new Date(Date.now() - 7 * 86400000);
    var weekStr = weekAgo.getFullYear() + '-' + ('0' + (weekAgo.getMonth() + 1)).slice(-2) + '-' + ('0' + weekAgo.getDate()).slice(-2) + ' 00:00:00';
    var rows = db.posts.filter(function (p) {
      if (!postVisible(db, p, viewer)) return false;
      if (q.kind && p.kind !== q.kind) return false;
      if (protocol && p.protocol_id !== protocol) return false;
      if (text && (p.title + '\n' + p.body).toLowerCase().indexOf(text) === -1) return false;
      if (sort === 'week' && p.created_at < weekStr) return false;
      return true;
    });
    var score = function (p) { var c = countsFor(db, 'post', p.id); return c.up - c.down; };
    var hot = function (p) {
      var s = score(p), sign = s > 0 ? 1 : (s < 0 ? -1 : 0);
      var secs = Date.parse(p.created_at.replace(' ', 'T')) / 1000 - 1134028003;
      return sign * Math.log10(Math.max(1, Math.abs(s))) + secs / 45000;
    };
    rows.sort(function (x, y) {
      if (sort === 'new') return x.created_at < y.created_at ? 1 : x.created_at > y.created_at ? -1 : y.id - x.id;
      var d = sort === 'hot' ? hot(y) - hot(x) : score(y) - score(x);
      if (Math.abs(d) > 1e-9) return d;
      return x.created_at < y.created_at ? 1 : x.created_at > y.created_at ? -1 : y.id - x.id;
    });
    var limit = Math.max(1, Math.min(50, parseInt(q.limit, 10) || 20));
    var offset = Math.max(0, parseInt(q.offset, 10) || 0);
    return { body: { items: rows.slice(offset, offset + limit).map(function (p) { return postOut(db, p, viewer); }) } };
  });

  route('POST', 'posts', function (db, a) {
    var u = requireUser(db, a.token);
    var v = validatePost(a.body, null);
    var reasons = holdReasons(v.title + '\n' + v.body);
    var pending = reasons.length > 0;
    var ts = nowStr();
    var p = {
      id: nextId(db), user_id: u.id, kind: v.kind, protocol_id: v.protocol, challenge_id: null,
      title: v.title, body: v.body, duration_days: v.duration, before_avg: v.before, after_avg: v.after,
      status: pending ? 'pending' : 'published', mod_note: pending ? MOD_REASONS.review : null,
      created_at: ts, updated_at: ts
    };
    db.posts.push(p);
    return {
      status: 201,
      body: {
        post: postOut(db, p, u.id),
        message: pending ? 'پست شما ثبت شد و پس از بررسی تیم گفتگو نمایش داده می‌شود.' : 'پست شما منتشر شد.'
      }
    };
  });

  route('GET', 'posts/(\\d+)', function (db, a, id) {
    var viewer = a.token ? (db.sessions[a.token] || 0) : 0;
    var p = visiblePostOrFail(db, +id, viewer);
    var out = postOut(db, p, viewer);
    out.comments = commentTree(db, p.id, viewer);
    return { body: { post: out } };
  });

  route('PATCH', 'posts/(\\d+)', function (db, a, id) {
    var u = requireUser(db, a.token);
    var p = db.posts.find(function (x) { return x.id === +id && x.user_id === u.id; });
    if (!p) fail(404, 'not_found', 'این پست پیدا نشد.');
    if (['published', 'pending'].indexOf(p.status) === -1) fail(409, 'locked', 'این پست توسط تیم گفتگو محدود شده و قابل ویرایش نیست.');
    var v = validatePost(a.body, p);
    var held = holdReasons(v.title + '\n' + v.body).length > 0;
    var pending = p.status === 'pending' || held;
    Object.assign(p, {
      title: v.title, body: v.body, duration_days: v.duration, before_avg: v.before, after_avg: v.after,
      status: pending ? 'pending' : 'published', mod_note: pending ? MOD_REASONS.review : null, updated_at: nowStr()
    });
    return { body: { post: postOut(db, p, u.id), message: pending ? 'ویرایش شما پس از بررسی نمایش داده می‌شود.' : 'تغییرات ذخیره شد.' } };
  });

  route('DELETE', 'posts/(\\d+)', function (db, a, id) {
    var u = requireUser(db, a.token);
    var pid = +id;
    if (!db.posts.some(function (x) { return x.id === pid && x.user_id === u.id; })) fail(404, 'not_found', 'این پست پیدا نشد.');
    var cids = commentsOf(db, pid).map(function (c) { return c.id; });
    db.reactions = db.reactions.filter(function (r) {
      return !(r.type === 'post' && r.id === pid) && !(r.type === 'comment' && cids.indexOf(r.id) !== -1);
    });
    db.comments = db.comments.filter(function (c) { return c.post_id !== pid; });
    db.reports = db.reports.filter(function (r) { return !(r.target_type === 'post' && r.target_id === pid); });
    db.posts = db.posts.filter(function (x) { return x.id !== pid; });
    return { body: { deleted: true } };
  });

  route('POST', 'posts/(\\d+)/appeal', function (db, a, id) {
    var u = requireUser(db, a.token);
    var p = db.posts.find(function (x) { return x.id === +id && x.user_id === u.id; });
    if (!p || ['hidden', 'removed'].indexOf(p.status) === -1) fail(404, 'not_found', 'این پست پیدا نشد.');
    if (db.reports.some(function (r) { return r.reporter === u.id && r.target_type === 'post' && r.target_id === p.id && r.status === 'open'; })) {
      fail(409, 'duplicate', 'درخواست بررسی مجدد شما قبلاً ثبت شده است.');
    }
    var note = cleanText(a.body.note);
    textRange(note, 10, 500, 'توضیح درخواست باید حداقل ۱۰ نویسه باشد.');
    db.reports.push({ reporter: u.id, target_type: 'post', target_id: p.id, reason: 'appeal', note: note, status: 'open', created_at: nowStr() });
    return { status: 201, body: { message: 'درخواست بررسی مجدد ثبت شد.' } };
  });

  route('POST', 'posts/(\\d+)/comments', function (db, a, id) {
    var u = requireUser(db, a.token);
    var p = visiblePostOrFail(db, +id, u.id);
    var text = cleanText(a.body.body);
    textRange(text, 1, 1000, 'دیدگاه باید بین ۱ تا ۱۰۰۰ نویسه باشد.');
    var parentId = a.body.parent_id !== undefined && a.body.parent_id !== null && a.body.parent_id !== '' ? +a.body.parent_id : null;
    if (parentId !== null) {
      var parent = db.comments.find(function (c) { return c.id === parentId && c.post_id === p.id; });
      if (!parent || parent.parent_id !== null || ['published', 'pending'].indexOf(parent.status) === -1) {
        fail(422, 'parent', 'امکان پاسخ به این دیدگاه نیست. پاسخ‌ها فقط یک سطح دارند.');
      }
    }
    var pending = holdReasons(text).length > 0;
    var ts = nowStr();
    var c = {
      id: nextId(db), post_id: p.id, user_id: u.id, parent_id: parentId, body: text,
      status: pending ? 'pending' : 'published', mod_note: pending ? MOD_REASONS.review : null,
      is_best: false, created_at: ts, updated_at: ts
    };
    db.comments.push(c);
    return {
      status: 201,
      body: {
        comment: commentOut(db, c, u.id, false),
        message: pending ? 'دیدگاه شما پس از بررسی نمایش داده می‌شود.' : null
      }
    };
  });

  route('DELETE', 'comments/(\\d+)', function (db, a, id) {
    var u = requireUser(db, a.token);
    var c = db.comments.find(function (x) { return x.id === +id && x.user_id === u.id; });
    if (!c) fail(404, 'not_found', 'این دیدگاه پیدا نشد.');
    var hasReplies = db.comments.some(function (x) { return x.parent_id === c.id; });
    if (hasReplies) {
      c.status = 'removed'; c.body = '';
    } else {
      db.reactions = db.reactions.filter(function (r) { return !(r.type === 'comment' && r.id === c.id); });
      db.comments = db.comments.filter(function (x) { return x.id !== c.id; });
    }
    return { body: { deleted: true } };
  });

  route('POST', 'comments/(\\d+)/best', function (db, a, id) {
    var u = requireUser(db, a.token);
    var c = db.comments.find(function (x) { return x.id === +id; });
    var p = c && db.posts.find(function (x) { return x.id === c.post_id; });
    if (!c || !p || p.user_id !== u.id || p.kind !== 'question') fail(403, 'forbidden', 'فقط نویسندهٔ سؤال می‌تواند پاسخ مفید را مشخص کند.');
    if (c.status !== 'published') fail(409, 'locked', 'این دیدگاه قابل انتخاب نیست.');
    var makeBest = !c.is_best;
    db.comments.forEach(function (x) { if (x.post_id === p.id) x.is_best = false; });
    if (makeBest) c.is_best = true;
    return { body: { is_best: makeBest } };
  });

  route('POST', 'react', function (db, a) {
    var u = requireUser(db, a.token);
    var type = a.body.target_type, kind = a.body.kind;
    var allowed = type === 'post' ? ['done', 'up', 'down'] : ['up', 'down'];
    if (['post', 'comment'].indexOf(type) === -1 || allowed.indexOf(kind) === -1) fail(422, 'react', 'واکنش نامعتبر است.');
    var id = +a.body.target_id || 0;
    var t = reactionTarget(db, type, id, u.id);
    if (t.user_id === u.id) fail(422, 'own', 'به محتوای خودتان نمی‌توانید واکنش بدهید.');
    var existing = db.reactions.findIndex(function (r) { return r.uid === u.id && r.type === type && r.id === id && r.kind === kind; });
    if (existing !== -1) {
      db.reactions.splice(existing, 1);
    } else {
      if (kind === 'up' || kind === 'down') {
        var opposite = kind === 'up' ? 'down' : 'up';
        db.reactions = db.reactions.filter(function (r) { return !(r.uid === u.id && r.type === type && r.id === id && r.kind === opposite); });
      }
      db.reactions.push({ uid: u.id, type: type, id: id, kind: kind });
    }
    var c = countsFor(db, type, id);
    var counts = type === 'post'
      ? { done: c.done, up: c.up, down: c.down, score: c.up - c.down }
      : { up: c.up, down: c.down, score: c.up - c.down };
    return { body: { counts: counts, my_reactions: reactionsFor(db, u.id, type, id) } };
  });

  route('POST', 'reports', function (db, a) {
    var u = requireUser(db, a.token);
    var type = a.body.target_type, reason = a.body.reason;
    if (['post', 'comment'].indexOf(type) === -1) fail(422, 'target', 'نوع مورد نامعتبر است.');
    if (REPORT_REASONS.indexOf(reason) === -1) fail(422, 'reason', 'دلیل گزارش را انتخاب کنید.');
    var id = +a.body.target_id || 0;
    var t = reactionTarget(db, type, id, u.id);
    if (t.user_id === u.id) fail(422, 'own', 'نمی‌توانید محتوای خودتان را گزارش کنید.');
    if (db.reports.some(function (r) { return r.reporter === u.id && r.target_type === type && r.target_id === id && r.status === 'open'; })) {
      fail(409, 'duplicate', 'این مورد را قبلاً گزارش کرده‌اید.');
    }
    db.reports.push({ reporter: u.id, target_type: type, target_id: id, reason: reason, note: cleanText(a.body.note).slice(0, 500), status: 'open', created_at: nowStr() });
    var reporters = {};
    db.reports.forEach(function (r) {
      if (r.target_type === type && r.target_id === id && r.status === 'open' && r.reason !== 'appeal') reporters[r.reporter] = true;
    });
    if (Object.keys(reporters).length >= AUTO_HIDE_AT && t.status === 'published') {
      t.status = 'hidden';
      t.mod_note = MOD_REASONS.auto_hidden;
    }
    return { status: 201, body: { message: 'گزارش شما ثبت شد. تیم گفتگو آن را بررسی می‌کند.' } };
  });

  /* Challenges are created by the team on the server; this device has none. */
  route('GET', 'challenges', function () { return { body: { items: [] } }; });
  route('GET', 'challenges/(\\d+)/posts', function () { return { body: { items: [] } }; });

  /* ---------- demo data (this device only) ----------
     Sample accounts, posts, comments and reactions so the discussion space can be tried
     before the shared server exists. Nothing here is sent anywhere. */
  var DEMO_PASS = 'demo1234';
  var DEMO_VIEWER = 'کاربر_نمونه';
  var DEMO_USERS = ['سارا_م', 'علی_ر', 'نگار_ن', 'مهدی_ک', 'آرش_ب'];
  function fmtDate(d) {
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' +
      p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }
  function stampAgo(hours) { return fmtDate(new Date(Date.now() - hours * 3600000)); }

  function seedDemo(db) {
    if (db.demo_seeded) return Promise.resolve(false);
    var salt = randomHex(16);
    return hashPassword(DEMO_PASS, salt).then(function (hash) {
      var uid = {};
      DEMO_USERS.concat([DEMO_VIEWER]).forEach(function (h) {
        var u = { id: nextId(db), handle: h, handle_key: h.toLowerCase(), salt: salt, hash: hash, status: 'active', created_at: stampAgo(600) };
        db.users.push(u);
        uid[h] = u.id;
      });
      function post(author, o) {
        var p = {
          id: nextId(db), user_id: uid[author], kind: o.kind, protocol_id: o.protocol || null, challenge_id: null,
          title: o.title, body: o.body, duration_days: o.days || null,
          before_avg: o.before == null ? null : o.before, after_avg: o.after == null ? null : o.after,
          status: 'published', mod_note: null, created_at: stampAgo(o.ago), updated_at: stampAgo(o.ago)
        };
        db.posts.push(p);
        return p;
      }
      function comment(author, p, body, ago, parent, best) {
        var c = {
          id: nextId(db), post_id: p.id, user_id: uid[author], parent_id: parent ? parent.id : null, body: body,
          status: 'published', mod_note: null, is_best: !!best, created_at: stampAgo(ago), updated_at: stampAgo(ago)
        };
        db.comments.push(c);
        return c;
      }
      function react(who, type, target, kind) {
        db.reactions.push({ uid: uid[who], type: type, id: target.id, kind: kind });
      }

      var mine = post(DEMO_VIEWER, {
        kind: 'experience', protocol: 'sleep-3', days: 7, before: 3, after: 4, ago: 30,
        title: 'یک هفته کم‌کردن نور صفحه‌ها پیش از خواب',
        body: 'از یک هفته پیش یک ساعت قبل از خواب گوشی را کنار گذاشته‌ام و نور شدید صفحه را نمی‌بینم. اولش سخت بود، اما حالا زودتر خوابم می‌برد. هنوز بعضی شب‌ها دیر می‌شود، ولی الگو بهتر شده است.'
      });
      var c1 = comment('سارا_م', mine, 'من هم همین را امتحان کردم. مطالعهٔ کاغذی کمک بزرگی بود.', 20);
      comment('نگار_ن', mine, 'اگر ساعت خواب ثابت باشد، اثرش سریع‌تر دیده می‌شود.', 10);
      react('سارا_م', 'post', mine, 'up');
      react('نگار_ن', 'post', mine, 'up');
      react('علی_ر', 'post', mine, 'done');
      react('علی_ر', 'comment', c1, 'up');

      var a = post('سارا_م', {
        kind: 'experience', protocol: 'sleep-1', days: 14, before: 2.5, after: 4, ago: 72,
        title: 'دو هفته نور صبح؛ خوابم بهتر شده است',
        body: 'از دو هفته پیش هر روز بعد از بیدار شدن حدود ده دقیقه بیرون می‌روم و به نور صبح نگاه می‌کنم. زودتر خوابم می‌برد و صبح‌ها کمتر خواب‌آلودم. هنوز بعضی روزها دیر می‌خوابم، ولی الگو بهتر شده است.'
      });
      var a1 = comment('علی_ر', a, 'در زمستان که آفتاب کم است، من همان ده دقیقه را کنار پنجره می‌گذرانم و نتیجه هم گرفته‌ام.', 60, null, true);
      var a2 = comment('نگار_ن', a, 'شما ساعت بیدار شدن را هم ثابت نگه داشته‌اید؟', 50);
      comment('سارا_م', a, 'بله، حتی آخر هفته‌ها هم حدود یک ساعت تفاوت دارد، نه بیشتر.', 45, a2);
      react('نگار_ن', 'post', a, 'done');
      react('علی_ر', 'post', a, 'done');
      react('مهدی_ک', 'post', a, 'done');
      react('علی_ر', 'post', a, 'up');
      react('مهدی_ک', 'post', a, 'up');
      react('مهدی_ک', 'comment', a1, 'up');
      react('نگار_ن', 'comment', a1, 'up');

      var q = post('مهدی_ک', {
        kind: 'question', protocol: 'ex-1', ago: 40,
        title: 'برای شروع ورزش صبحگاهی قبل یا بعد از صبحانه؟',
        body: 'تازه شروع کرده‌ام و نمی‌دانم بهتر است قبل از صبحانه ورزش کنم یا بعدش. تجربهٔ شما چیست؟ اگر روش خاصی دارید بگویید.'
      });
      comment('سارا_م', q, 'من بعد از صبحانه‌ی سبک شروع می‌کنم و شدت را پایین نگه می‌دارم. این‌طور انرژی‌ام تا ظهر می‌ماند.', 35, null, true);
      comment('آرش_ب', q, 'قبل از صبحانه فقط راه رفتن سبک می‌روم و تمرین اصلی را بعد از صبحانه انجام می‌دهم.', 30);
      react('سارا_م', 'post', q, 'up');
      react('نگار_ن', 'post', q, 'up');

      var s = post('آرش_ب', {
        kind: 'experience', protocol: 'stress-1', days: 21, before: 4, after: 3, ago: 100,
        title: 'تنفس آرام وسط روز برای کاهش فشار کاری',
        body: 'هر روز ساعت دو بعدازظهر، وسط کار، سه دقیقه تنفس آرام انجام می‌دهم. اثرش در روزهای شلوغ بیشتر دیده می‌شود. هنوز کاملاً آرام نمی‌شوم، اما واکنش‌هایم کندتر و سنجیده‌تر شده است.'
      });
      comment('مهدی_ک', s, 'من هم یادآور ساعت دو گذاشته‌ام. بدون یادآور فراموش می‌کنم.', 80);
      var s2 = comment('نگار_ن', s, 'کدام الگوی تنفس را استفاده می‌کنید؟ دم و بازدم بلندتر؟', 70);
      comment('آرش_ب', s, 'بازدم را کمی بلندتر از دم می‌کنم. ساده است و آرام‌تر می‌کند.', 65, s2);
      react('سارا_م', 'post', s, 'done');
      react('علی_ر', 'post', s, 'up');

      var d = post('نگار_ن', {
        kind: 'discussion', protocol: 'nut-2', ago: 20,
        title: 'زمان اولین وعدهٔ غذا بعد از بیداری؛ نظر شما؟',
        body: 'معمولاً حدود یک ساعت بعد از بیدار شدن صبحانه می‌خورم و تمرکز صبحم بهتر شده است. به نظر شما بهترین فاصله چقدر است؟'
      });
      comment('علی_ر', d, 'برای من بیست دقیقه کافی است، اگر زود گرسنه شوم.', 15);
      react('مهدی_ک', 'post', d, 'up');

      var e = post('علی_ر', {
        kind: 'experience', protocol: 'focus-1', days: 7, before: 2, after: 3, ago: 50,
        title: 'یک هفته ساعت‌های اول روز بدون پیام‌ها',
        body: 'هر روز دو ساعت اول کاری گوشی را بی‌صدا گذاشتم و فقط به یک کار مشخص پرداختم. تمرکزم بهتر شد، ولی روز سوم وسوسه شدم و چند بار سرک کشیدم.'
      });
      react('نگار_ن', 'post', e, 'up');
      react('مهدی_ک', 'post', e, 'up');

      var l = post('مهدی_ک', {
        kind: 'question', protocol: 'light-1', ago: 12,
        title: 'نور صبح در روزهای ابری هم مؤثر است؟',
        body: 'در روزهای ابری که خورشید دیده نمی‌شود، آیا باز هم بیرون رفتن چند دقیقه فایده دارد؟ دوست دارم تجربهٔ کسانی را بشنوم که این روزها را هم امتحان کرده‌اند.'
      });
      comment('سارا_م', l, 'به تجربهٔ من حتی روز ابری از داخل خانه بهتر است، ولی مدت بیشتری لازم دارد.', 8);

      var g = post('سارا_م', {
        kind: 'discussion', ago: 5,
        title: 'چطور انگیزه را در روزهای سخت حفظ می‌کنید؟',
        body: 'هر کس روش خودش را دارد؛ بعضی با یادداشت کوتاه، بعضی با همراهی یک دوست. دوست دارم تجربه‌تان را بشنوم.'
      });
      comment('آرش_ب', g, 'من فقط یک کار کوچک را برای امروز نگه می‌دارم. کمتر فشار می‌آورد.', 3);

      db.demo_seeded = true;
      return true;
    });
  }
  route('POST', 'demo/seed', function (db) {
    return seedDemo(db).then(function (added) { return { body: { seeded: added } }; });
  });
  route('POST', 'demo/login', function (db) {
    return seedDemo(db).then(function () {
      var u = db.users.find(function (x) { return x.handle_key === DEMO_VIEWER.toLowerCase(); });
      var token = randomHex(32);
      db.sessions[token] = u.id;
      return { body: { token: token, user: userOut(u) } };
    });
  });

  /* ---------- dispatcher ---------- */
  function request(routeName, opts) {
    opts = opts || {};
    var method = (opts.method || 'GET').toUpperCase();
    var path = String(routeName || '').replace(/^\/+|\/+$/g, '');
    var token = opts.token || '';
    var query = opts.query || {};
    var body = opts.body || {};
    return Promise.resolve().then(function () {
      var db = load();
      for (var i = 0; i < ROUTES.length; i++) {
        var r = ROUTES[i];
        if (r.method !== method) continue;
        var m = r.re.exec(path);
        if (!m) continue;
        var args = m.slice(1);
        var res = r.fn(db, { token: token, query: query, body: body }, args[0], args[1]);
        return Promise.resolve(res).then(function (out) {
          save(db);
          return out.body;
        }, function (err) {
          throw err;
        });
      }
      fail(404, 'not_found', 'این مسیر پیدا نشد.');
    });
  }

  var api = { request: request, KEY: KEY };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CommunityLocal = api;
})(typeof window !== 'undefined' ? window : globalThis);
