/* گفتگوی پروتکل‌ها — رابط کاربری (فقط فارسی). داده‌ها روی سرور شخصی ذخیره می‌شوند. */
(function () {
  'use strict';
  var API = window.COMMUNITY_API;
  var TOKEN_KEY = 'protocolsOs.community.token';
  var PAGE = 20;

  var st = {
    token: localStorage.getItem(TOKEN_KEY) || '',
    me: null,
    unread: 0,
    isStaff: false,
    stack: [],
    feed: { sort: 'hot', kind: '', protocol: '', q: '' },
    items: [],
    hasMore: false,
    loading: false,
    down: false,
    bootstrapped: false
  };

  /* ---------- helpers ---------- */
  var root = null;
  function $(s, r) { return (r || root || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || root || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  function fa(n) { return String(n).replace(/[0-9]/g, function (d) { return FA_DIGITS[+d]; }); }
  function faDate(s) {
    var d = new Date(String(s).replace(' ', 'T'));
    if (isNaN(d)) return '';
    var diff = (Date.now() - d.getTime()) / 1000;
    if (diff < 60) return 'همین حالا';
    if (diff < 3600) return fa(Math.floor(diff / 60)) + ' دقیقه پیش';
    if (diff < 86400) return fa(Math.floor(diff / 3600)) + ' ساعت پیش';
    if (diff < 7 * 86400) return fa(Math.floor(diff / 86400)) + ' روز پیش';
    try { return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long' }).format(d); }
    catch (e) { return fa(d.toISOString().slice(0, 10)); }
  }
  function num(n) { return fa(n || 0); }
  function protos() { return typeof PROTOCOLS !== 'undefined' ? PROTOCOLS : []; }
  function protoName(id) {
    if (!id) return '';
    var p = protos().find(function (x) { return x.id === id; });
    return p ? p.title : id;
  }
  function protoCat(id) {
    var p = protos().find(function (x) { return x.id === id; });
    return p ? (CAT_FA[p.cat] || '') : '';
  }
  var KIND = { experience: 'تجربه', question: 'پرسش', discussion: 'گفتگو' };
  var REASONS = {
    harassment: 'آزار، تحقیر یا تهدید',
    medical_risk: 'توصیهٔ پزشکی خطرناک یا ادعای درمان قطعی',
    spam: 'تبلیغ، فروش یا هرزنامه',
    sexual: 'محتوای جنسی',
    personal_info: 'افشای اطلاعات شخصی',
    self_harm: 'تشویق به آسیب به خود',
    other: 'سایر موارد'
  };
  var DONE = { k: 'done', label: 'انجام دادم', icon: 'check' };
  var UP = { k: 'up', label: 'لایک', icon: 'up' };
  var DOWN = { k: 'down', label: 'دیسلایک', icon: 'down' };
  var EXTRA = {
    up: '<g transform="rotate(0 12 12)"><path d="M7 10v11"/><path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H7V10l4.5-7.4a2 2 0 0 1 3.5 1.3z"/></g>',
    down: '<g transform="rotate(180 12 12)"><path d="M7 10v11"/><path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H7V10l4.5-7.4a2 2 0 0 1 3.5 1.3z"/></g>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    send: '<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4z"/>',
    more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
    message: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.9A8 8 0 1 1 21 12z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>'
  };
  function ic(name) {
    var p = EXTRA[name] || (typeof P24 !== 'undefined' && P24[name]) || '';
    return '<svg class="ic cm-ic" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  }

  /* ---------- api ---------- */
  function api(route, opts) {
    opts = opts || {};
    if (!API) {
      /* بدون سرور اختصاصی: همان مسیرها روی همین دستگاه اجرا می‌شوند (community-local.js). */
      if (!window.CommunityLocal) return Promise.reject(Object.assign(new Error('گفتگو در دسترس نیست.'), { code: 'unavailable', status: 503 }));
      return window.CommunityLocal.request(route, { method: opts.method, query: opts.query, body: opts.body, token: st.token })
        .catch(function (e) {
          var err = new Error((e && e.message) || 'خطا در گفتگو.');
          err.code = (e && e.code) || 'error';
          err.status = (e && e.status) || 500;
          throw err;
        });
    }
    var url = API + '?r=' + encodeURIComponent(route);
    if (opts.query) {
      Object.keys(opts.query).forEach(function (k) {
        if (opts.query[k] !== '' && opts.query[k] != null) url += '&' + encodeURIComponent(k) + '=' + encodeURIComponent(opts.query[k]);
      });
    }
    var h = { 'Accept': 'application/json' };
    if (st.token) h['X-Auth-Token'] = st.token;
    var init = { method: opts.method || 'GET', headers: h, credentials: 'omit' };
    if (opts.body !== undefined) {
      h['Content-Type'] = 'application/json';
      init.body = JSON.stringify(opts.body);
    }
    return fetch(url, init).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (j) {
        if (!res.ok) {
          var err = new Error(j.message || 'خطا در ارتباط با گفتگو.');
          err.code = j.error || 'error';
          err.status = res.status;
          throw err;
        }
        return j;
      });
    }, function () {
      var err = new Error('اتصال به گفتگو برقرار نشد. اینترنت خود را بررسی کنید.');
      err.code = 'network';
      throw err;
    });
  }
  function say(msg) {
    if (typeof window.toast === 'function') window.toast(msg);
  }
  function fail(e) {
    if (e && e.code === 'auth_required') { signOut(true); openAuth('login'); return; }
    say((e && e.message) || 'خطای ناشناخته');
  }
  function setToken(t) {
    st.token = t || '';
    if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY);
  }
  function signOut(silent) {
    if (st.token && !silent) api('auth/logout', { method: 'POST' }).catch(function () {});
    setToken('');
    st.me = null; st.unread = 0; st.isStaff = false;
    updateBadge();
  }
  function loadMe() {
    if (!st.token) return Promise.resolve(null);
    return api('me').then(function (j) {
      st.me = j.user; st.unread = j.unread; st.isStaff = j.is_staff;
      updateBadge();
      return j;
    }).catch(function (e) {
      if (e.code === 'auth_required' || e.status === 401) signOut(true);
      return null;
    });
  }
  function updateBadge() {
    var b = document.getElementById('tabCommunityBadge');
    if (!b) return;
    b.hidden = !(st.me && st.unread > 0);
    b.textContent = st.unread > 9 ? '۹+' : fa(st.unread);
  }

  /* ---------- navigation ---------- */
  function go(view, params) {
    st.stack.push({ view: view, params: params || {} });
    render();
  }
  function back() {
    if (st.stack.length > 1) st.stack.pop(); else st.stack = [{ view: 'list', params: {} }];
    render();
  }
  function reset(view, params) { st.stack = [{ view: view || 'list', params: params || {} }]; render(); }
  function top() { return st.stack[st.stack.length - 1]; }
  function header(title, showBack) {
    return '<header class="cm-head">' +
      (showBack ? '<button class="cm-iconbtn" data-cm="back" aria-label="بازگشت">' + ic('chevron') + '</button>' : '') +
      '<h2>' + esc(title) + '</h2></header>';
  }

  /* ---------- feed ---------- */
  function feedCard(p) {
    var meta = [];
    if (p.kind === 'experience') meta.push('<span class="cm-tag cm-tag-exp">' + KIND.experience + '</span>');
    else if (p.kind === 'question') meta.push('<span class="cm-tag cm-tag-q">' + KIND.question + '</span>');
    else meta.push('<span class="cm-tag">' + KIND.discussion + '</span>');
    if (p.status === 'pending') meta.push('<span class="cm-tag cm-tag-wait">در انتظار بررسی</span>');
    var proto = p.protocol_id ? '<p class="cm-proto">' + esc(protoName(p.protocol_id)) + '</p>' : '';
    var exp = '';
    if (p.kind === 'experience' && p.duration_days) {
      exp = '<p class="cm-exp">' + num(p.duration_days) + ' روز آزمایش' +
        (p.before_avg != null && p.after_avg != null ? ' · از ' + fa(p.before_avg) + ' به ' + fa(p.after_avg) + ' از ۵' : '') + '</p>';
    }
    return '<article class="cm-card" data-open="' + p.id + '" tabindex="0">' +
      '<div class="cm-row">' + meta.join('') + '<span class="cm-muted">' + esc(faDate(p.created_at)) + '</span></div>' +
      proto +
      '<h3>' + esc(p.title) + '</h3>' +
      '<p class="cm-excerpt">' + esc(p.body) + '</p>' +
      exp +
      '<div class="cm-foot"><span>' + ic('check') + num(p.counts.done) + '</span>' +
      '<span>' + ic('up') + num(p.counts.score) + '</span>' +
      '<span>' + ic('message') + num(p.counts.comments) + '</span>' +
      '<span class="cm-author">' + esc(p.author.handle) + '</span></div>' +
      '</article>';
  }

  var CAT_FA = { sleep: 'خواب', exercise: 'ورزش', stress: 'استرس', nutrition: 'تغذیه', light: 'نور', focus: 'تمرکز', growth: 'رشد' };
  var SORTS = [['hot', 'داغ‌ترین'], ['new', 'تازه‌ترین'], ['top', 'برترین'], ['week', 'برترین این هفته']];
  var KINDS = [['', 'همه'], ['experience', 'تجربه‌ها'], ['question', 'پرسش‌ها'], ['discussion', 'گفتگوها']];

  function protoOptions(selected) {
    var groups = {};
    var order = [];
    protos().forEach(function (p) {
      var c = p.cat || 'other';
      if (!groups[c]) { groups[c] = []; order.push(c); }
      groups[c].push(p);
    });
    var html = '<option value="">همهٔ پروتکل‌ها</option>';
    order.forEach(function (c) {
      html += '<optgroup label="' + esc(CAT_FA[c] || 'سایر') + '">' + groups[c].map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (selected === p.id ? ' selected' : '') + '>' + esc(p.title) + '</option>';
      }).join('') + '</optgroup>';
    });
    return html;
  }

  function renderList(el) {
    var f = st.feed;
    var sortChips = SORTS.map(function (c) {
      return '<button class="cm-chip' + (f.sort === c[0] ? ' sel' : '') + '" data-sort="' + c[0] + '" aria-pressed="' + (f.sort === c[0]) + '">' + c[1] + '</button>';
    }).join('');
    var kindChips = KINDS.map(function (c) {
      return '<button class="cm-chip' + (f.kind === c[0] ? ' sel' : '') + '" data-kind="' + c[0] + '" aria-pressed="' + (f.kind === c[0]) + '">' + c[1] + '</button>';
    }).join('');
    el.innerHTML =
      '<div class="cm-hero">' +
        '<div><h2>گفتگوی پروتکل‌ها</h2><p>تجربه‌های واقعی، پرسش و گفتگو دربارهٔ هر پروتکل.</p></div>' +
        (st.me ? '<button class="cm-iconbtn" data-cm="me" aria-label="حساب من">' + ic('user') + (st.unread ? '<span class="cm-dot"></span>' : '') + '</button>'
               : '<button class="btn-primary small" data-cm="login">ورود</button>') +
      '</div>' +
      (API ? '' : '<div class="cm-rules-note">فعلاً گفتگوها فقط روی همین دستگاه ذخیره می‌شوند. وقتی سرور گفتگو راه‌اندازی شود، همهٔ کاربران آن‌ها را می‌بینند.</div>') +
      '<div class="cm-rules-note">گفتگوها برای تجربهٔ شخصی است و جایگزین مشاورهٔ پزشک نیست. قوانین گفتگو را رعایت کنید.</div>' +
      '<div id="cmChallenges"></div>' +
      '<div class="cm-search">' + ic('search') + '<input id="cmQ" type="search" placeholder="جستجو در تجربه‌ها و گفتگوها" value="' + esc(f.q) + '" aria-label="جستجو"></div>' +
      '<div class="cm-filter-label">مرتب‌سازی</div>' +
      '<div class="cm-chips cm-sortbar" role="group" aria-label="مرتب‌سازی">' + sortChips + '</div>' +
      '<div class="cm-filter-label">نوع گفتگو</div>' +
      '<div class="cm-chips" role="group" aria-label="نوع گفتگو">' + kindChips + '</div>' +
      '<div class="cm-filter-label">پروتکل</div>' +
      '<select id="cmProto" class="cm-select" aria-label="فیلتر پروتکل">' + protoOptions(f.protocol) + '</select>' +
      '<div class="cm-count" id="cmCount"></div>' +
      '<div id="cmFeed" class="cm-feed"></div>' +
      '<div class="cm-more" id="cmMore"></div>' +
      '<button class="cm-fab" data-cm="compose">' + ic('pen') + '<span>ثبت تجربه یا پرسش</span></button>';
    bindList(el);
    renderChallengeStrip();
    loadFeed(true);
  }

  function bindList(el) {
    el.querySelectorAll('[data-sort]').forEach(function (b) {
      b.onclick = function () { st.feed.sort = b.dataset.sort; reRenderList(); };
    });
    el.querySelectorAll('[data-kind]').forEach(function (b) {
      b.onclick = function () { st.feed.kind = b.dataset.kind; reRenderList(); };
    });
    var q = el.querySelector('#cmQ');
    var qt = null;
    q.oninput = function () {
      clearTimeout(qt);
      qt = setTimeout(function () { st.feed.q = q.value.trim(); loadFeed(true); }, 350);
    };
    el.querySelector('#cmProto').onchange = function (e) { st.feed.protocol = e.target.value; loadFeed(true); };
  }
  function reRenderList() { render(); }

  function loadFeed(reset) {
    if (st.loading) return;
    var offset = reset ? 0 : st.items.length;
    st.loading = true;
    var listEl = document.getElementById('cmFeed');
    if (reset) { st.items = []; if (listEl) listEl.innerHTML = '<p class="cm-muted cm-center">در حال بارگذاری…</p>'; }
    api('posts', { query: { sort: st.feed.sort, kind: st.feed.kind, protocol: st.feed.protocol, q: st.feed.q, offset: offset, limit: PAGE } })
      .then(function (j) {
        st.items = st.items.concat(j.items);
        st.hasMore = j.items.length === PAGE;
        st.down = false;
        drawFeed();
      })
      .catch(function (e) {
        st.down = true;
        if (listEl) listEl.innerHTML = '<div class="cm-empty"><p>' + esc(e.message) + '</p><button class="btn-ghost small-btn" data-cm="retry">تلاش دوباره</button></div>';
      })
      .then(function () { st.loading = false; });
  }
  function drawFeed() {
    var listEl = document.getElementById('cmFeed');
    var countEl = document.getElementById('cmCount');
    if (countEl) countEl.textContent = st.items.length ? (num(st.items.length) + (st.hasMore ? '+' : '') + ' گفتگو') : '';
    if (!listEl) return;
    if (!st.items.length) {
      listEl.innerHTML = '<div class="cm-empty"><p>هنوز چیزی اینجا نیست. اولین تجربه را شما ثبت کنید.</p>' + demoButton('btn-ghost') + '</div>';
    } else {
      listEl.innerHTML = st.items.map(feedCard).join('');
    }
    var more = document.getElementById('cmMore');
    if (more) more.innerHTML = st.hasMore ? '<button class="btn-ghost small-btn" data-cm="more">موارد بیشتر</button>' : '';
  }

  function renderChallengeStrip() {
    var box = document.getElementById('cmChallenges');
    if (!box) return;
    api('challenges').then(function (j) {
      if (!j.items.length) { box.innerHTML = ''; return; }
      box.innerHTML = '<h3 class="cm-section">چالش‌های فعال</h3><div class="cm-chal-row">' + j.items.map(function (c) {
        var pct = c.days ? Math.round((c.done_days / c.days) * 100) : 0;
        return '<button class="cm-chal" data-challenge="' + c.id + '"><strong>' + esc(c.title) + '</strong>' +
          '<span class="cm-muted">' + num(c.members) + ' نفر · ' + num(c.days) + ' روز</span>' +
          '<span class="cm-bar"><i style="width:' + pct + '%"></i></span></button>';
      }).join('') + '</div>';
    }).catch(function () { box.innerHTML = ''; });
  }

  /* ---------- post detail ---------- */
  function voteBtn(target, type, r) {
    var on = (target.my_reactions || []).indexOf(r.k) !== -1;
    return '<button class="cm-vote cm-vote-' + r.k + (on ? ' on' : '') + '" data-react="' + r.k + '" data-type="' + type +
      '" data-id="' + target.id + '" aria-pressed="' + on + '">' + ic(r.icon) + '<span>' + r.label + '</span></button>';
  }

  function reactBar(target, type) {
    var c = target.counts || {};
    var mine = target.my_reactions || [];
    var doneOn = mine.indexOf('done') !== -1;
    var done = type === 'post'
      ? '<button class="cm-react-btn' + (doneOn ? ' on' : '') + '" data-react="done" data-type="post" data-id="' + target.id + '" aria-pressed="' + doneOn + '">' +
        ic('check') + '<span>انجام دادم</span><b>' + num(c.done) + '</b></button>'
      : '';
    return '<div class="cm-react" role="group" aria-label="رأی و واکنش">' + done +
      '<div class="cm-vote-group">' + voteBtn(target, type, UP) +
      '<span class="cm-score" aria-live="polite">' + num(c.score) + '</span>' + voteBtn(target, type, DOWN) + '</div></div>';
  }

  function commentVote(c) {
    var mine = c.my_reactions || [];
    function b(r) {
      var on = mine.indexOf(r.k) !== -1;
      return '<button class="cm-mini' + (on ? ' on' : '') + '" data-react="' + r.k + '" data-type="comment" data-id="' + c.id +
        '" aria-pressed="' + on + '" aria-label="' + r.label + '">' + ic(r.icon) + '<span>' + r.label + '</span></button>';
    }
    return '<span class="cm-vote-mini" role="group" aria-label="رأی">' + b(UP) + '<b class="cm-score">' + num((c.counts || {}).score) + '</b>' + b(DOWN) + '</span>';
  }

  function commentHtml(c, post, isReply) {
    var badge = c.is_best ? '<span class="cm-tag cm-tag-exp">پاسخ برتر</span>' : '';
    var body = c.placeholder
      ? '<p class="cm-removed">این دیدگاه توسط تیم گفتگو محدود شده است.</p>'
      : '<p class="cm-body">' + esc(c.body) + '</p>';
    var tools = '';
    if (!c.placeholder) {
      tools += '<button class="cm-mini" data-cm="reply" data-id="' + c.id + '">پاسخ</button>';
      tools += commentVote(c);
      if (post.mine && post.kind === 'question' && !isReply) {
        tools += '<button class="cm-mini" data-best="' + c.id + '">' + (c.is_best ? 'لغو پاسخ برتر' : 'پاسخ برتر') + '</button>';
      }
      if (c.mine) tools += '<button class="cm-mini" data-cm="del-comment" data-id="' + c.id + '">حذف</button>';
      else tools += '<button class="cm-mini" data-cm="report" data-type="comment" data-id="' + c.id + '">گزارش</button>';
    }
    var kids = (c.replies || []).map(function (r) { return commentHtml(r, post, true); }).join('');
    return '<div class="cm-comment' + (isReply ? ' reply' : '') + (c.is_best ? ' best' : '') + '">' +
      '<div class="cm-row"><button class="cm-author-link" data-profile="' + esc(c.author.handle) + '">' + esc(c.author.handle) + '</button>' + badge +
      '<span class="cm-muted">' + esc(faDate(c.created_at)) + '</span></div>' +
      body + '<div class="cm-tools">' + tools + '</div>' + kids + '</div>';
  }

  function renderPost(el, id) {
    el.innerHTML = header('گفتگو', true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('posts/' + id).then(function (j) {
      var p = j.post;
      var exp = '';
      if (p.kind === 'experience') {
        exp = '<div class="cm-stats"><div><b>' + num(p.duration_days) + '</b><span>روز</span></div>' +
          (p.before_avg != null ? '<div><b>' + fa(p.before_avg) + '</b><span>قبل از ۵</span></div>' : '') +
          (p.after_avg != null ? '<div><b>' + fa(p.after_avg) + '</b><span>بعد از ۵</span></div>' : '') + '</div>';
      }
      var review = p.status === 'pending' ? '<div class="cm-notice">این پست در انتظار بررسی تیم گفتگو است و فقط شما می‌بینید.</div>' : '';
      var moderation = (p.mine && p.mod_note) ? '<div class="cm-notice">' + esc(p.mod_note) + '</div>' : '';
      var comments = p.comments.map(function (c) { return commentHtml(c, p, false); }).join('');
      var proto = p.protocol_id
        ? '<button class="cm-proto-link" data-cm="proto" data-id="' + esc(p.protocol_id) + '">' + esc(protoName(p.protocol_id)) + '</button>' : '';
      el.innerHTML = header(KIND[p.kind] || 'گفتگو', true) +
        '<article class="cm-post">' +
          '<div class="cm-row"><span class="cm-tag">' + KIND[p.kind] + '</span>' + proto +
          '<span class="cm-muted">' + esc(faDate(p.created_at)) + '</span></div>' +
          '<h3 class="cm-title">' + esc(p.title) + '</h3>' +
          '<div class="cm-by"><button class="cm-author-link" data-profile="' + esc(p.author.handle) + '">' + esc(p.author.handle) + '</button>' +
          (p.mine ? '<span class="cm-muted">· شما</span>' : '') + '</div>' +
          review + moderation +
          '<p class="cm-body">' + esc(p.body) + '</p>' +
          exp +
          reactBar(p, 'post') +
          '<div class="cm-tools cm-post-tools">' +
            (p.mine ? '<button class="cm-mini" data-cm="edit" data-id="' + p.id + '">ویرایش</button>' + ((p.status === 'hidden' || p.status === 'removed') ? '<button class="cm-mini" data-cm="appeal" data-id="' + p.id + '">' + ic('flag') + ' درخواست بررسی مجدد</button>' : '') + '<button class="cm-mini" data-cm="del-post" data-id="' + p.id + '">حذف</button>'
                    : '<button class="cm-mini" data-cm="report" data-type="post" data-id="' + p.id + '">گزارش</button><button class="cm-mini" data-cm="block" data-handle="' + esc(p.author.handle) + '" data-uid="' + p.author.id + '">مسدود کردن</button>') +
          '</div>' +
        '</article>' +
        '<section class="cm-thread"><h3 class="cm-section">دیدگاه‌ها (' + num(p.counts.comments) + ')</h3>' +
          (st.me ? '<form id="cmComposeC" class="cm-reply-form"><textarea id="cmCBody" rows="2" maxlength="1000" placeholder="دیدگاه خود را بنویسید"></textarea><input type="hidden" id="cmParent" value=""><div class="cm-reply-actions"><span id="cmReplyTo" class="cm-muted"></span><button class="btn-primary small" type="submit">' + ic('send') + ' ارسال</button></div></form>'
                 : '<div class="cm-notice">برای دیدگاه گذاشتن <button class="cm-link" data-cm="login">وارد شوید</button>.</div>') +
          (comments || '<p class="cm-muted cm-center">هنوز دیدگاهی نیست.</p>') +
        '</section>';
      bindPost(el, p);
    }).catch(function (e) {
      el.innerHTML = header('گفتگو', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>';
    });
  }

  function bindPost(el, p) {
    var f = el.querySelector('#cmComposeC');
    if (f) f.onsubmit = function (e) {
      e.preventDefault();
      var body = el.querySelector('#cmCBody').value.trim();
      var parent = el.querySelector('#cmParent').value;
      if (body.length < 1) return;
      var btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      api('posts/' + p.id + '/comments', { method: 'POST', body: { body: body, parent_id: parent || null } })
        .then(function (j) {
          say(j.message || 'دیدگاه ثبت شد.');
          renderPost(root.querySelector('.cm-screen'), p.id);
        })
        .catch(fail).then(function () { btn.disabled = false; });
    };
  }

  /* ---------- reactions, best, delete, report, block ---------- */
  function onReact(btn) {
    if (!st.me) { openAuth('login'); return; }
    var type = btn.dataset.type, id = btn.dataset.id, kind = btn.dataset.react;
    api('react', { method: 'POST', body: { target_type: type, target_id: +id, kind: kind } })
      .then(function (j) {
        if (type === 'post') {
          var top = document.querySelector('.cm-react');
          if (top) {
            var post = { id: +id, counts: j.counts, my_reactions: j.my_reactions };
            top.outerHTML = reactBar(post, 'post');
          }
        } else {
          var wrap = btn.closest('.cm-vote-mini');
          if (wrap) wrap.outerHTML = commentVote({ id: +id, counts: j.counts, my_reactions: j.my_reactions });
        }
      })
      .catch(fail);
  }

  function openReport(type, id) {
    if (!st.me) { openAuth('login'); return; }
    var opts = Object.keys(REASONS).map(function (k) {
      return '<label class="cm-radio"><input type="radio" name="reason" value="' + k + '"><span>' + REASONS[k] + '</span></label>';
    }).join('');
    openSheetSafe(
      '<div class="sheet-close-row"><div><h3>گزارش</h3><p class="sheet-sub">گزارش شما محرمانه است و تیم گفتگو آن را بررسی می‌کند.</p></div><button class="icon-btn" data-close aria-label="بستن">' + ic('x') + '</button></div>' +
      '<form id="cmReport" class="cm-sheet-form">' + opts +
      '<textarea name="note" rows="2" maxlength="500" placeholder="توضیح کوتاه (اختیاری)"></textarea>' +
      '<button class="btn-primary" type="submit">ارسال گزارش</button></form>'
    );
    document.querySelector('#cmReport').onsubmit = function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      var reason = fd.get('reason');
      if (!reason) { say('یک دلیل را انتخاب کنید.'); return; }
      api('reports', { method: 'POST', body: { target_type: type, target_id: +id, reason: reason, note: fd.get('note') || '' } })
        .then(function (j) { closeSheetSafe(); say(j.message); })
        .catch(fail);
    };
  }

  function confirmBox(title, text, label, fn) {
    openSheetSafe(
      '<div class="sheet-close-row"><div><h3>' + esc(title) + '</h3><p class="sheet-sub">' + esc(text) + '</p></div></div>' +
      '<button class="btn-primary" id="cmConfirm">' + esc(label) + '</button>' +
      '<button class="btn-ghost" data-close style="width:100%;margin-top:10px">انصراف</button>'
    );
    document.getElementById('cmConfirm').onclick = function () { closeSheetSafe(); fn(); };
  }

  /* Sample account for trying the discussion space on this device (only without a server). */
  function demoButton(cls) {
    return API ? '' : '<button class="' + cls + '" type="button" data-cm="demo">ورود با حساب نمونه</button>';
  }
  function openSheetSafe(html) { if (typeof window.openSheet === 'function') window.openSheet(html); }
  function closeSheetSafe() { if (typeof window.closeSheet === 'function') window.closeSheet(); }

  /* ---------- compose ---------- */
  function renderCompose(el, params) {
    params = params || {};
    var edit = params.edit || null;
    if (!st.me) { openAuth('login', function () { reset('compose', params); }); return; }
    var kind = edit ? edit.kind : (params.challenge ? 'discussion' : 'experience');
    var preProto = edit ? edit.protocol_id : (params.proto || '');
    var protoOpts = '<option value="">انتخاب پروتکل</option>' + protos().map(function (p) {
      return '<option value="' + esc(p.id) + '"' + (preProto === p.id ? ' selected' : '') + '>' + esc(p.title) + '</option>';
    }).join('');
    el.innerHTML = header(edit ? 'ویرایش' : 'ثبت', true) +
      '<form id="cmCompose" class="cm-compose">' +
        '<div class="cm-seg-row" role="radiogroup">' +
          ['experience:تجربه', 'question:پرسش', 'discussion:گفتگو'].map(function (x) {
            var s = x.split(':');
            return '<label class="cm-seg' + (kind === s[0] ? ' sel' : '') + '"><input type="radio" name="kind" value="' + s[0] + '"' + (kind === s[0] ? ' checked' : '') + (edit ? ' disabled' : '') + '>' + s[1] + '</label>';
          }).join('') +
        '</div>' +
        '<label class="cm-label" for="cmProtoSel">پروتکل</label>' +
        '<select id="cmProtoSel" name="protocol_id" class="cm-select">' + protoOpts + '</select>' +
        '<div id="cmExpFields">' +
          '<label class="cm-label">مدت آزمایش</label>' +
          '<div class="cm-seg-row">' + [7, 14, 21, 30].map(function (d) {
            return '<label class="cm-seg' + (edit && edit.duration_days === d ? ' sel' : '') + '"><input type="radio" name="duration_days" value="' + d + '"' + (edit && edit.duration_days === d ? ' checked' : '') + '>' + fa(d) + ' روز</label>';
          }).join('') + '</div>' +
          '<div class="cm-two">' +
            '<label><span class="cm-label">حال شما پیش از شروع (۱ تا ۵)</span><input name="before_avg" type="number" min="1" max="5" step="0.5" inputmode="decimal"></label>' +
            '<label><span class="cm-label">حال شما بعد از آزمایش (۱ تا ۵)</span><input name="after_avg" type="number" min="1" max="5" step="0.5" inputmode="decimal"></label>' +
          '</div>' +
        '</div>' +
        '<label class="cm-label" for="cmTitle">عنوان</label>' +
        '<input id="cmTitle" name="title" maxlength="160" required value="' + esc(edit ? edit.title : '') + '" placeholder="مثلاً: دو هفته تمرین صبحگاهی">' +
        '<label class="cm-label" for="cmBody">متن</label>' +
        '<textarea id="cmBody" name="body" rows="7" maxlength="4000" required placeholder="چه کردید، چه تغییری دیدید و چه چیزی سخت بود؟">' + esc(edit ? edit.body : '') + '</textarea>' +
        '<p class="cm-muted cm-small">این بخش تجربهٔ شخصی است و توصیهٔ پزشکی نیست. درمان یا قطع دارو را به تنهایی تغییر ندهید و با پزشک مشورت کنید. اطلاعات شخصی، شماره تماس و لینک فروش را ننویسید.</p>' +
        '<button class="btn-primary" type="submit">' + (edit ? 'ذخیرهٔ تغییرات' : 'ارسال') + '</button>' +
      '</form>';
    var form = el.querySelector('#cmCompose');
    if (edit) {
      if (edit.before_avg != null) form.before_avg.value = edit.before_avg;
      if (edit.after_avg != null) form.after_avg.value = edit.after_avg;
    }
    function syncKind() {
      var k = form.querySelector('input[name=kind]:checked').value;
      form.querySelector('#cmExpFields').hidden = k !== 'experience';
      form.querySelector('#cmProtoSel').required = k === 'experience';
      $$('.cm-seg input', form).forEach(function (i) { i.parentNode.classList.toggle('sel', i.checked); });
    }
    $$('input[name=kind]', form).forEach(function (i) { i.onchange = syncKind; });
    syncKind();
    form.onsubmit = function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var k = fd.get('kind');
      var body = { kind: k, title: fd.get('title'), body: fd.get('body') };
      if (k === 'experience') {
        body.protocol_id = fd.get('protocol_id') || '';
        body.duration_days = +fd.get('duration_days');
        if (!body.duration_days) { say('مدت آزمایش را انتخاب کنید.'); return; }
        if (fd.get('before_avg')) body.before_avg = +fd.get('before_avg');
        if (fd.get('after_avg')) body.after_avg = +fd.get('after_avg');
        if (!body.protocol_id) { say('برای ثبت تجربه، یک پروتکل انتخاب کنید.'); return; }
      } else if (fd.get('protocol_id')) {
        body.protocol_id = fd.get('protocol_id');
      }
      if (params.challenge && !edit) body.challenge_id = +params.challenge;
      var btn = form.querySelector('button[type=submit]'); btn.disabled = true;
      var req = edit
        ? api('posts/' + edit.id, { method: 'PATCH', body: body })
        : api('posts', { method: 'POST', body: body });
      req.then(function (j) {
        say(j.message || 'ذخیره شد.');
        reset('post', { id: j.post.id });
      }).catch(fail).then(function () { btn.disabled = false; });
    };
  }

  /* ---------- challenges ---------- */
  function renderChallenges(el) {
    el.innerHTML = header('چالش‌ها', true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('challenges').then(function (j) {
      if (!j.items.length) { el.innerHTML = header('چالش‌ها', true) + '<div class="cm-empty"><p>در حال حاضر چالش فعالی نیست.</p></div>'; return; }
      el.innerHTML = header('چالش‌ها', true) + j.items.map(function (c) {
        var pct = c.days ? Math.round((c.done_days / c.days) * 100) : 0;
        var btn = !c.joined
          ? '<button class="btn-primary small" data-cm="join" data-id="' + c.id + '">' + (st.me ? 'پیوستن' : 'ورود و پیوستن') + '</button>'
          : (c.today_checked
              ? '<button class="btn-ghost small-btn" data-cm="uncheck" data-id="' + c.id + '">ثبت امروز را لغو کنید</button>'
              : (c.can_checkin ? '<button class="btn-primary small" data-cm="checkin" data-id="' + c.id + '">' + ic('check') + ' امروز انجام دادم</button>'
                               : '<span class="cm-muted">' + (c.is_upcoming ? 'از ' + faDate(c.starts_on) + ' شروع می‌شود' : 'چالش به پایان رسیده') + '</span>')) +
            ' <button class="btn-ghost small-btn" data-cm="challenge-posts" data-id="' + c.id + '">گفتگو</button>';
        return '<article class="cm-card cm-challenge">' +
          '<h3>' + esc(c.title) + '</h3><p class="cm-excerpt">' + esc(c.description) + '</p>' +
          '<div class="cm-row"><span class="cm-muted">' + num(c.members) + ' شرکت‌کننده</span><span class="cm-muted">' + num(c.days) + ' روز</span></div>' +
          (c.joined ? '<div class="cm-bar big"><i style="width:' + pct + '%"></i></div><p class="cm-muted cm-small">' + num(c.done_days) + ' از ' + num(c.days) + ' روز ثبت شده</p>' : '') +
          '<div class="cm-chal-actions">' + btn + '</div></article>';
      }).join('');
    }).catch(function (e) { el.innerHTML = header('چالش‌ها', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>'; });
  }
  function challengeAction(action, id) {
    if (!st.me) { openAuth('login'); return; }
    var method = action === 'uncheck' ? 'uncheckin' : action === 'checkin' ? 'checkin' : action === 'join' ? 'join' : 'leave';
    api('challenges/' + id + '/' + method, { method: 'POST' }).then(function () {
      if (action === 'join') say('به چالش پیوستید.');
      if (action === 'checkin') say('ثبت شد. ادامه بدهید.');
      renderChallenges(root.querySelector('.cm-screen'));
    }).catch(fail);
  }

  /* ---------- profile / me / protocol ---------- */
  function buddyButton(u, state) {
    if (!st.me) return '';
    var map = {
      none: '<button class="cm-mini" data-cm="buddy-ask" data-uid="' + u.id + '">' + ic('users') + ' درخواست همراهی</button>',
      pending_out: '<span class="cm-muted cm-small">درخواست همراهی ارسال شده است</span>',
      pending_in: '<button class="cm-mini" data-cm="buddy-accept" data-uid="' + u.id + '">' + ic('check') + ' پذیرش همراهی</button>',
      accepted: '<span class="cm-tag cm-tag-exp">همراه شما</span>'
    };
    return map[state] || '';
  }

  function renderBuddies(el) {
    el.innerHTML = header('همراهان', true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('buddies').then(function (j) {
      var intro = '<p class="cm-muted cm-small">همراهی اختیاری است. همراه، فقط ببیند که شما امروز ثبت کرده‌اید یا نه؛ جزئیات دیگری نمی‌بیند. هر زمان می‌توانید همراهی را لغو کنید.</p>';
      if (!j.items.length) { el.innerHTML = header('همراهان', true) + intro + '<div class="cm-empty"><p>هنوز همراهی ندارید. از صفحهٔ یک کاربر می‌توانید درخواست همراهی بفرستید.</p></div>'; return; }
      el.innerHTML = header('همراهان', true) + intro + '<div class="cm-list">' + j.items.map(function (b) {
        var label = b.status === 'accepted' ? 'همراه' : (b.direction === 'in' ? 'درخواست دریافتی' : 'درخواست ارسالی');
        var acts = (b.direction === 'in' ? '<button class="cm-mini" data-cm="buddy-accept" data-uid="' + b.user.id + '">پذیرش</button>' : '') +
          '<button class="cm-mini" data-cm="buddy-remove" data-uid="' + b.user.id + '">' + (b.direction === 'in' ? 'رد' : (b.status === 'accepted' ? 'لغو همراهی' : 'لغو درخواست')) + '</button>';
        return '<div class="cm-row-btn"><button class="cm-author-link" data-profile="' + esc(b.user.handle) + '">' + esc(b.user.handle) + '</button><span class="cm-muted">' + label + '</span><span class="cm-buddy-acts">' + acts + '</span></div>';
      }).join('') + '</div>';
    }).catch(function (e) { el.innerHTML = header('همراهان', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>'; });
  }

  function renderProfile(el, handle) {
    el.innerHTML = header(handle, true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('users/' + encodeURIComponent(handle)).then(function (j) {
      var u = j.user;
      el.innerHTML = header(u.handle, true) +
        '<div class="cm-profile"><div class="cm-avatar">' + esc(u.handle.charAt(0)) + '</div><div><h3>' + esc(u.handle) + '</h3>' +
        '<p class="cm-muted">عضو از ' + esc(faDate(u.joined)) + '</p></div></div>' +
        '<div class="cm-stats"><div><b>' + num(j.stats.posts) + '</b><span>پست</span></div><div><b>' + num(j.stats.likes) + '</b><span>لایک دریافتی</span></div><div><b>' + num(j.stats.comments) + '</b><span>دیدگاه</span></div></div>' +
        (j.is_me ? '' : '<div class="cm-tools">' + buddyButton(u, j.buddy) + '<button class="cm-mini" data-cm="block" data-handle="' + esc(u.handle) + '" data-uid="' + u.id + '">مسدود کردن</button></div>') +
        '<h3 class="cm-section">پست‌ها</h3>' +
        (j.posts.length ? j.posts.map(feedCard).join('') : '<p class="cm-muted cm-center">هنوز پستی نیست.</p>') +
        '<h3 class="cm-section">دیدگاه‌ها</h3>' +
        ((j.comments || []).length
          ? (j.comments || []).map(function (c) {
              return '<article class="cm-card cm-comment-card" data-open="' + c.post.id + '" tabindex="0">' +
                '<div class="cm-row"><span class="cm-tag">دیدگاه</span><span class="cm-muted">' + esc(faDate(c.created_at)) + '</span></div>' +
                '<p class="cm-proto">' + esc(c.post.title) + '</p>' +
                '<p class="cm-excerpt">' + esc(c.body) + '</p></article>';
            }).join('')
          : '<p class="cm-muted cm-center">هنوز دیدگاهی نیست.</p>');
    }).catch(function (e) { el.innerHTML = header('کاربر', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>'; });
  }

  function renderMeScreen(el) {
    if (!st.me) {
      el.innerHTML = header('حساب گفتگو', false) +
        '<div class="cm-empty cm-signin"><p>برای ثبت تجربه، گفتگو و واکنش، وارد شوید یا حساب بسازید.</p>' +
        '<button class="btn-primary" data-cm="login">ورود یا ساخت حساب</button>' + demoButton('btn-ghost') + '</div>' + rulesBlock();
      return;
    }
    el.innerHTML = header('حساب من', false) +
      '<div class="cm-profile"><div class="cm-avatar">' + esc(st.me.handle.charAt(0)) + '</div><div><h3>' + esc(st.me.handle) + '</h3>' +
      '<p class="cm-muted">عضو از ' + esc(faDate(st.me.created_at)) + '</p></div></div>' +
      '<div class="cm-list">' +
        '<button class="cm-row-btn" data-cm="notifs">' + ic('bell') + '<span>اعلان‌ها</span>' + (st.unread ? '<b class="cm-count">' + num(st.unread) + '</b>' : '') + '</button>' +
        '<button class="cm-row-btn" data-profile="' + esc(st.me.handle) + '">' + ic('user') + '<span>صفحهٔ من</span></button>' +
        '<button class="cm-row-btn" data-cm="buddies">' + ic('users') + '<span>همراهان</span></button>' +
        '<button class="cm-row-btn" data-cm="blocks">' + ic('lock') + '<span>کاربران مسدود</span></button>' +
        (st.isStaff ? '<a class="cm-row-btn" href="' + esc(API.replace(/api\/index\.php$/, 'admin/')) + '" target="_blank" rel="noopener">' + ic('award') + '<span>پنل تیم گفتگو</span></a>' : '') +
      '</div>' +
      '<div class="cm-list">' +
        '<button class="cm-row-btn" data-cm="logout">' + ic('logout') + '<span>خروج از حساب</span></button>' +
        '<button class="cm-row-btn danger" data-cm="delete-account">' + ic('trash') + '<span>حذف حساب و محتوای من</span></button>' +
      '</div>' + rulesBlock();
  }
  function rulesBlock() {
    return '<div class="cm-list">' +
      '<button class="cm-row-btn" data-cm="rules">' + ic('shield') + '<span>قوانین گفتگو</span></button>' +
      '<button class="cm-row-btn" data-cm="contact">' + ic('info') + '<span>تماس با تیم گفتگو</span></button>' +
    '</div>';
  }
  function showRules() {
    openSheetSafe(
      '<div class="sheet-close-row"><div><h3>قوانین گفتگو</h3></div><button class="icon-btn" data-close aria-label="بستن">' + ic('x') + '</button></div>' +
      '<ol class="cm-rules">' +
        '<li>با احترام بنویسید. آزار، تحقیر و تهدید ممنوع است.</li>' +
        '<li>تجربهٔ شخصی بنویسید. توصیهٔ پزشکی، ادعای درمان قطعی یا تشویق به قطع دارو ممنوع است.</li>' +
        '<li>تبلیغ، فروش، هرزنامه و لینک خرید ممنوع است.</li>' +
        '<li>اطلاعات شخصی خود و دیگران، از جمله شماره تماس و نشانی، را منتشر نکنید.</li>' +
        '<li>محتوای جنسی و هر چیزی که آسیب به خود را تشویق کند، ممنوع است.</li>' +
        '<li>موارد ناقض را گزارش یا مسدود کنید. تیم گفتگو گزارش‌ها را بررسی و در صورت تخلف محتوا را حذف یا حساب را محدود می‌کند.</li>' +
      '</ol>' +
      '<p class="cm-muted cm-small">تصمیم‌های تیم گفتگو را می‌توانید از همان پست با گزینهٔ «درخواست بررسی مجدد» به چالش بکشید.</p>'
    );
  }
  function showContact() {
    openSheetSafe(
      '<div class="sheet-close-row"><div><h3>تماس با تیم گفتگو</h3></div><button class="icon-btn" data-close aria-label="بستن">' + ic('x') + '</button></div>' +
      '<p>برای گزارش، درخواست بررسی یا پرسش دربارهٔ حساب، از دکمه‌های گزارش داخل برنامه استفاده کنید. نشانی ایمیل پشتیبانی به‌زودی اعلام می‌شود.</p>'
    );
  }

  function renderNotifs(el) {
    el.innerHTML = header('اعلان‌ها', true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('notifications').then(function (j) {
      el.innerHTML = header('اعلان‌ها', true) + (j.items.length
        ? j.items.map(function (n) {
            return '<button class="cm-card cm-notif" data-open="' + n.post_id + '"><p><b>' + esc(n.author.handle) + '</b> در «' + esc(n.post_title) + '» دیدگاه گذاشت.</p><p class="cm-excerpt">' + esc(n.body) + '</p><span class="cm-muted">' + esc(faDate(n.created_at)) + '</span></button>';
          }).join('')
        : '<div class="cm-empty"><p>اعلان جدیدی نیست.</p></div>');
      if (st.unread) api('me/seen', { method: 'POST' }).then(function () { st.unread = 0; updateBadge(); }).catch(function () {});
    }).catch(function (e) { el.innerHTML = header('اعلان‌ها', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>'; });
  }

  function renderBlocks(el) {
    el.innerHTML = header('کاربران مسدود', true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('blocks').then(function (j) {
      el.innerHTML = header('کاربران مسدود', true) + (j.items.length
        ? '<div class="cm-list">' + j.items.map(function (u) {
            return '<div class="cm-row-btn"><span>' + esc(u.handle) + '</span><button class="cm-mini" data-cm="unblock" data-uid="' + u.id + '">رفع انسداد</button></div>';
          }).join('') + '</div>'
        : '<div class="cm-empty"><p>کاربری را مسدود نکرده‌اید.</p></div>');
    }).catch(function (e) { el.innerHTML = header('کاربران مسدود', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>'; });
  }

  /* Discussion block inside a protocol page. navigate(view, params) opens a community screen. */
  function mountProto(id, box, navigate, onReady) {
    if (!box) return;
    box.onclick = null;
    api('posts', { query: { protocol: id, sort: 'top', limit: 5 } }).then(function (j) {
      var items = j.items || [];
      box.innerHTML =
        '<div class="cm-actions-row"><button class="btn-primary small" data-cm="compose-proto" data-id="' + esc(id) + '">' + ic('pen') + ' ثبت تجربه یا پرسش</button></div>' +
        (items.length ? items.map(feedCard).join('') : '<div class="cm-empty"><p>هنوز گفتگویی دربارهٔ این پروتکل نیست. اولین نفر باشید.</p></div>') +
        (items.length ? '<div class="cm-actions-row"><button class="btn-ghost small" data-cm="proto-all">همهٔ گفتگوهای این پروتکل</button></div>' : '');
      box.onclick = function (e) {
        var el;
        if ((el = e.target.closest('[data-cm="compose-proto"]'))) { navigate('compose', { proto: id }); return; }
        if ((el = e.target.closest('[data-cm="proto-all"]'))) { navigate('proto', { id: id }); return; }
        if ((el = e.target.closest('[data-open]'))) { navigate('post', { id: +el.dataset.open }); }
      };
      if (onReady) onReady();
    }).catch(function () { box.innerHTML = ''; });
  }

  function renderProto(el, id) {
    el.innerHTML = header(protoName(id), true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('posts', { query: { protocol: id, sort: 'top', limit: 20 } }).then(function (j) {
      el.innerHTML = header(protoName(id), true) +
        '<div class="cm-row"><span class="cm-muted">' + esc(protoCat(id)) + '</span></div>' +
        '<div class="cm-actions-row"><button class="btn-primary small" data-cm="compose-proto" data-id="' + esc(id) + '">' + ic('pen') + ' ثبت تجربه با این پروتکل</button></div>' +
        '<h3 class="cm-section">تجربه‌ها و گفتگوها</h3>' +
        (j.items.length ? j.items.map(feedCard).join('') : '<div class="cm-empty"><p>هنوز گفتگویی دربارهٔ این پروتکل نیست.</p></div>');
    }).catch(function (e) { el.innerHTML = header('پروتکل', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>'; });
  }

  /* ---------- auth ---------- */
  function openAuth(mode, after) {
    var isLogin = mode !== 'register';
    openSheetSafe(
      '<div class="sheet-close-row"><div><h3>' + (isLogin ? 'ورود به گفتگو' : 'ساخت حساب') + '</h3>' +
      '<p class="sheet-sub">' + (isLogin ? 'نام مستعار و رمز عبور خود را وارد کنید.' : 'نام مستعار دلخواه انتخاب کنید. نام واقعی لازم نیست.') + '</p></div>' +
      '<button class="icon-btn" data-close aria-label="بستن">' + ic('x') + '</button></div>' +
      '<form id="cmAuth" class="cm-sheet-form">' +
        '<label class="cm-label" for="cmH">نام مستعار</label>' +
        '<input id="cmH" name="handle" autocomplete="username" required minlength="3" maxlength="24" pattern="[\\p{L}\\p{N}_]{3,24}">' +
        '<label class="cm-label" for="cmP">رمز عبور</label>' +
        '<input id="cmP" name="password" type="password" autocomplete="' + (isLogin ? 'current-password' : 'new-password') + '" required minlength="8" maxlength="200">' +
        (isLogin ? '' : '<label class="cm-check"><input type="checkbox" name="accept" required> <span>قوانین گفتگو را خوانده‌ام و می‌پذیرم.</span></label><button class="cm-link" type="button" data-cm="rules">مشاهدهٔ قوانین</button>') +
        '<p class="cm-err" id="cmAuthErr" role="alert"></p>' +
        '<button class="btn-primary" type="submit">' + (isLogin ? 'ورود' : 'ساخت حساب') + '</button>' +
        '<button class="btn-ghost" type="button" id="cmSwitch" style="width:100%;margin-top:10px">' + (isLogin ? 'حساب ندارید؟ بسازید' : 'حساب دارید؟ وارد شوید') + '</button>' +
        (isLogin && !API ? '<button class="btn-ghost" type="button" id="cmDemoAuth" style="width:100%;margin-top:10px">ورود با حساب نمونه</button>' : '') +
      '</form>'
    );
    document.getElementById('cmSwitch').onclick = function () { openAuth(isLogin ? 'register' : 'login', after); };
    var demoBtn = document.getElementById('cmDemoAuth');
    if (demoBtn) demoBtn.onclick = function () { demoLogin(after); };
    var rulesBtn = document.querySelector('#cmAuth [data-cm="rules"]');
    if (rulesBtn) rulesBtn.onclick = function () { showRules(); };
    document.getElementById('cmAuth').onsubmit = function (e) {
      e.preventDefault();
      var f = e.target;
      var err = document.getElementById('cmAuthErr');
      var body = { handle: f.handle.value.trim(), password: f.password.value };
      if (!isLogin) body.accept = f.accept.checked;
      var btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      api(isLogin ? 'auth/login' : 'auth/register', { method: 'POST', body: body })
        .then(function (j) {
          setToken(j.token);
          st.me = j.user;
          return loadMe();
        })
        .then(function () {
          closeSheetSafe();
          say(isLogin ? 'خوش آمدید.' : 'حساب شما ساخته شد.');
          if (after) after(); else if (st.stack.length) render();
        })
        .catch(function (ex) { err.textContent = ex.message; })
        .then(function () { btn.disabled = false; });
    };
  }

  function demoLogin(after) {
    api('demo/login', { method: 'POST' })
      .then(function (j) { setToken(j.token); st.me = j.user; return loadMe(); })
      .then(function () {
        closeSheetSafe();
        say('حساب نمونه وارد شد. گفتگوی نمونه بارگذاری شد.');
        if (after) after(); else if (st.stack.length) render();
      })
      .catch(function (ex) { say(ex.message); });
  }

  /* ---------- screens ---------- */
  function render() {
    if (!root) return;
    var t = top();
    var el = root;
    el.innerHTML = '<div class="cm-screen"></div>';
    var s = el.firstChild;
    switch (t.view) {
      case 'list': renderList(s); break;
      case 'post': renderPost(s, t.params.id); break;
      case 'compose': renderCompose(s, t.params); break;
      case 'challenges': renderChallenges(s); break;
      case 'challenge-posts': renderChallengePosts(s, t.params.id); break;
      case 'profile': renderProfile(s, t.params.handle); break;
      case 'me': renderMeScreen(s); break;
      case 'notifs': renderNotifs(s); break;
      case 'blocks': renderBlocks(s); break;
      case 'buddies': renderBuddies(s); break;
      case 'proto': renderProto(s, t.params.id); break;
      default: renderList(s);
    }
    bindGlobal(s);
  }

  function renderChallengePosts(el, id) {
    el.innerHTML = header('گفتگوی چالش', true) + '<div class="cm-loading cm-muted cm-center">در حال بارگذاری…</div>';
    api('challenges/' + id + '/posts').then(function (j) {
      el.innerHTML = header('گفتگوی چالش', true) +
        (st.me ? '<div class="cm-actions-row"><button class="btn-primary small" data-cm="compose-challenge" data-id="' + id + '">' + ic('pen') + ' نوشتن در این چالش</button></div>' : '') +
        (j.items.length ? j.items.map(feedCard).join('') : '<div class="cm-empty"><p>هنوز گفتگویی در این چالش نیست.</p></div>');
    }).catch(function (e) { el.innerHTML = header('گفتگوی چالش', true) + '<div class="cm-empty"><p>' + esc(e.message) + '</p></div>'; });
  }

  /* one delegated handler for the whole community tree */
  function bindGlobal(s) {
    s.onclick = function (e) {
      var t = e.target;
      var el;
      if ((el = t.closest('[data-open]'))) { go('post', { id: el.dataset.open }); return; }
      if ((el = t.closest('[data-react]'))) { onReact(el); return; }
      if ((el = t.closest('[data-best]'))) {
        api('comments/' + el.dataset.best + '/best', { method: 'POST' }).then(function () { renderPost(root.querySelector('.cm-screen'), top().params.id); }).catch(fail);
        return;
      }
      if ((el = t.closest('[data-profile]'))) { go('profile', { handle: el.dataset.profile }); return; }
      if ((el = t.closest('[data-challenge]'))) { go('challenge-posts', { id: el.dataset.challenge }); return; }
      if ((el = t.closest('[data-cm]'))) { act(el); return; }
    };
    s.onkeydown = function (e) {
      if (e.key === 'Enter' && e.target.matches && e.target.matches('article[data-open]')) go('post', { id: e.target.dataset.open });
    };
  }

  function setReply(id) {
    var parent = document.getElementById('cmParent');
    if (!parent) return;
    parent.value = id;
    document.getElementById('cmReplyTo').textContent = 'پاسخ به دیدگاه';
    var box = document.getElementById('cmCBody');
    if (box) box.focus();
  }

  function act(el) {
    var a = el.dataset.cm;
    switch (a) {
      case 'back': back(); break;
      case 'retry': loadFeed(true); break;
      case 'more': loadFeed(false); break;
      case 'me': reset('me'); break;
      case 'login': openAuth('login', function () { reset('list'); }); break;
      case 'demo': demoLogin(function () { reset('list'); }); break;
      case 'compose': st.me ? go('compose') : openAuth('login', function () { go('compose'); }); break;
      case 'compose-proto': st.me ? go('compose', { proto: el.dataset.id }) : openAuth('login', function () { go('compose'); }); break;
      case 'compose-challenge': st.me ? go('compose', { challenge: el.dataset.id }) : openAuth('login', function () { go('compose', { challenge: el.dataset.id }); }); break;
      case 'proto': go('proto', { id: el.dataset.id }); break;
      case 'edit': api('posts/' + el.dataset.id).then(function (j) { go('compose', { edit: j.post }); }).catch(fail); break;
      case 'del-post':
        confirmBox('حذف پست', 'این پست و دیدگاه‌های آن برای همیشه حذف می‌شود.', 'حذف', function () {
          api('posts/' + el.dataset.id, { method: 'DELETE' }).then(function () { say('حذف شد.'); back(); }).catch(fail);
        });
        break;
      case 'del-comment':
        confirmBox('حذف دیدگاه', 'دیدگاه شما حذف می‌شود.', 'حذف', function () {
          api('comments/' + el.dataset.id, { method: 'DELETE' }).then(function () { renderPost(root.querySelector('.cm-screen'), top().params.id); }).catch(fail);
        });
        break;
      case 'reply': setReply(el.dataset.id); break;
      case 'report': openReport(el.dataset.type, el.dataset.id); break;
      case 'appeal': openAppeal(el.dataset.id); break;
      case 'block':
        confirmBox('مسدود کردن ' + el.dataset.handle, 'محتوای این کاربر را دیگر نمی‌بینید و او هم محتوای شما را نمی‌بیند.', 'مسدود کردن', function () {
          api('users/' + el.dataset.uid + '/block', { method: 'POST' }).then(function () {
            say('کاربر مسدود شد.');
            if (top().view === 'profile' || top().view === 'post') back(); else render();
          }).catch(fail);
        });
        break;
      case 'unblock': api('users/' + el.dataset.uid + '/block', { method: 'DELETE' }).then(function () { renderBlocks(root.querySelector('.cm-screen')); }).catch(fail); break;
      case 'blocks': go('blocks'); break;
      case 'buddies': go('buddies'); break;
      case 'buddy-ask': buddyCall('POST', el.dataset.uid, '', 'درخواست همراهی فرستاده شد.'); break;
      case 'buddy-accept': buddyCall('POST', el.dataset.uid, '/accept', 'همراهی برقرار شد.'); break;
      case 'buddy-remove': buddyCall('DELETE', el.dataset.uid, '', 'تغییر ثبت شد.'); break;
      case 'notifs': go('notifs'); break;
      case 'rules': showRules(); break;
      case 'contact': showContact(); break;
      case 'join': case 'checkin': case 'uncheck': challengeAction(a, el.dataset.id); break;
      case 'challenge-posts': go('challenge-posts', { id: el.dataset.id }); break;
      case 'logout': signOut(false); say('خارج شدید.'); reset('list'); break;
      case 'delete-account': openDelete(); break;
      default: break;
    }
  }

  function buddyCall(method, uid, suffix, okMsg) {
    if (!st.me) { openAuth('login'); return; }
    var path = 'buddies/' + uid + suffix;
    api(path, { method: method }).then(function (j) {
      say(okMsg);
      var screen = root.querySelector('.cm-screen');
      if (top().view === 'buddies') renderBuddies(screen);
      else if (top().view === 'profile') renderProfile(screen, top().params.handle);
    }).catch(fail);
  }

  function openAppeal(id) {
    openSheetSafe(
      '<div class="sheet-close-row"><div><h3>درخواست بررسی مجدد</h3><p class="sheet-sub">توضیح دهید چرا فکر می‌کنید این پست باید دوباره بررسی شود (حداقل ۱۰ نویسه).</p></div><button class="icon-btn" data-close aria-label="بستن">' + ic('x') + '</button></div>' +
      '<form id="cmAppeal" class="cm-sheet-form"><textarea name="note" rows="4" maxlength="500" required minlength="10" placeholder="توضیح شما"></textarea>' +
      '<p class="cm-err" id="cmAppealErr" role="alert"></p><button class="btn-primary" type="submit">ارسال درخواست</button></form>'
    );
    document.getElementById('cmAppeal').onsubmit = function (e) {
      e.preventDefault();
      api('posts/' + id + '/appeal', { method: 'POST', body: { note: e.target.note.value.trim() } })
        .then(function (j) { closeSheetSafe(); say(j.message); })
        .catch(function (ex) { document.getElementById('cmAppealErr').textContent = ex.message; });
    };
  }

  function openDelete() {
    openSheetSafe(
      '<div class="sheet-close-row"><div><h3>حذف حساب</h3><p class="sheet-sub">حساب و نام مستعار شما حذف می‌شود. پست‌ها و دیدگاه‌های شما پاک می‌شود و بازگشتی ندارد.</p></div><button class="icon-btn" data-close aria-label="بستن">' + ic('x') + '</button></div>' +
      '<form id="cmDel" class="cm-sheet-form"><label class="cm-label" for="cmDelP">رمز عبور را برای تأیید وارد کنید</label>' +
      '<input id="cmDelP" name="password" type="password" required autocomplete="current-password">' +
      '<p class="cm-err" id="cmDelErr" role="alert"></p>' +
      '<button class="btn-primary" type="submit">حذف دائمی حساب</button></form>'
    );
    document.getElementById('cmDel').onsubmit = function (e) {
      e.preventDefault();
      api('me/delete', { method: 'POST', body: { password: e.target.password.value } }).then(function () {
        signOut(true); closeSheetSafe(); say('حساب شما حذف شد.'); reset('list');
      }).catch(function (ex) { document.getElementById('cmDelErr').textContent = ex.message; });
    };
  }

  /* ---------- entry ---------- */
  function mountRoot() {
    root = document.getElementById('communityRoot');
    return !!root;
  }
  function show() {
    if (!mountRoot()) return;
    if (!st.stack.length) st.stack = [{ view: 'list', params: {} }];
    render();
    loadMe();
  }
  function enableTab() {
    var tab = document.getElementById('tabCommunity');
    if (tab) tab.hidden = false;
    loadMe();
  }

  window.Community = {
    show: show, enableTab: enableTab, reset: reset, back: back, loadMe: loadMe,
    openProto: function (id) { reset('proto', { id: id }); },
    mountProto: mountProto
  };
  if (mountRoot()) {
    enableTab();
  }
})();
