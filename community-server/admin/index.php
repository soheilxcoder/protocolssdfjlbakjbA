<?php
/* پنل تیم گفتگو: فقط برای حساب‌های مدیر و تیم تعدیل. همه کارها از طریق API انجام می‌شود. */
declare(strict_types=1);
header('Content-Type: text/html; charset=utf-8');
header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');
header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'");
?><!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>پنل تیم گفتگو</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Tahoma,Vazirmatn,sans-serif;background:#070b14;color:#e8eefc;line-height:1.8}
header{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;background:#0e1626;border-bottom:1px solid #1f2b44;position:sticky;top:0;z-index:2}
h1{font-size:18px;margin:0}
nav{display:flex;gap:6px;flex-wrap:wrap;padding:12px 20px;border-bottom:1px solid #1f2b44}
nav button{background:#0e1626;color:#9fb0cc;border:1px solid #1f2b44;border-radius:10px;padding:8px 14px;cursor:pointer;font:inherit}
nav button.on{background:#22d3ee;color:#04111a;border-color:#22d3ee;font-weight:700}
main{padding:18px 20px;max-width:960px;margin:0 auto}
.card{background:#0e1626;border:1px solid #1f2b44;border-radius:14px;padding:14px 16px;margin-bottom:12px}
.muted{color:#9fb0cc;font-size:13px}
.tag{display:inline-block;background:#162238;border-radius:999px;padding:0 10px;font-size:12px;margin-inline-start:6px}
.warn{color:#ffb86b}
button.act{background:#162238;color:#e8eefc;border:1px solid #2a3a5c;border-radius:9px;padding:6px 12px;margin:4px 4px 0 0;cursor:pointer;font:inherit;font-size:13px}
button.act.danger{border-color:#7a2d2d;color:#ff9a9a}
button.primary{background:#22d3ee;color:#04111a;border:0;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer;font:inherit}
input,select,textarea{background:#0a1120;color:#e8eefc;border:1px solid #2a3a5c;border-radius:10px;padding:8px 10px;font:inherit;width:100%}
label{display:block;margin:10px 0 4px;color:#9fb0cc;font-size:13px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}
.stat{background:#0e1626;border:1px solid #1f2b44;border-radius:14px;padding:12px}
.stat b{display:block;font-size:22px}
.err{color:#ff8a8a;min-height:20px}
pre{white-space:pre-wrap;word-break:break-word;margin:6px 0 0;font:inherit;color:#dbe6ff}
</style>
</head>
<body>
<header><h1>پنل تیم گفتگو</h1><button class="act" id="logout" hidden>خروج</button></header>
<div id="login" style="max-width:380px;margin:40px auto;padding:0 20px">
  <div class="card">
    <h2 style="margin-top:0;font-size:17px">ورود تیم تعدیل</h2>
    <label for="lh">نام مستعار</label><input id="lh" autocomplete="username">
    <label for="lp">رمز عبور</label><input id="lp" type="password" autocomplete="current-password">
    <p class="err" id="lerr"></p>
    <button class="primary" id="lbtn">ورود</button>
  </div>
</div>
<div id="app" hidden>
  <nav id="tabs"></nav>
  <main id="content"></main>
</div>
<script>
(function () {
  'use strict';
  var API = new URL('../api/index.php', location.href).href;
  var TOKEN = 'cmAdminToken';
  var token = sessionStorage.getItem(TOKEN) || '';
  var me = null;
  var REASONS = {harassment:'آزار، تحقیر یا تهدید', medical_risk:'توصیهٔ پزشکی خطرناک', spam:'تبلیغ یا هرزنامه', sexual:'محتوای جنسی', personal_info:'افشای اطلاعات شخصی', self_harm:'تشویق به آسیب به خود', other:'سایر موارد'};
  var TABS = [['overview','نمای کلی'],['reports','گزارش‌ها'],['review','صف بررسی'],['users','کاربران'],['challenges','چالش‌ها'],['log','گزارش فعالیت']];
  var current = 'overview';

  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function api(route, opts){
    opts = opts || {};
    var url = API + '?r=' + encodeURIComponent(route);
    if (opts.query) Object.keys(opts.query).forEach(function(k){ if(opts.query[k]!=='') url += '&'+encodeURIComponent(k)+'='+encodeURIComponent(opts.query[k]); });
    var h = {'Accept':'application/json'};
    if (token) h['X-Auth-Token'] = token;
    var init = {method: opts.method||'GET', headers: h};
    if (opts.body !== undefined) { h['Content-Type']='application/json'; init.body = JSON.stringify(opts.body); }
    return fetch(url, init).then(function(r){ return r.json().catch(function(){return {};}).then(function(j){ if(!r.ok){ var e=new Error(j.message||'خطا'); e.status=r.status; throw e; } return j; }); });
  }
  function toast(msg){ alert(msg); }
  function fail(e){ if(e.status===401||e.status===403){ logout(); } toast(e.message); }
  function date(s){ return esc(String(s||'').slice(0,16)); }

  function logout(){ token=''; sessionStorage.removeItem(TOKEN); me=null; document.getElementById('app').hidden=true; document.getElementById('login').hidden=false; document.getElementById('logout').hidden=true; }
  function enter(){ document.getElementById('login').hidden=true; document.getElementById('app').hidden=false; document.getElementById('logout').hidden=false; drawTabs(); show(current); }
  function drawTabs(){ document.getElementById('tabs').innerHTML = TABS.map(function(t){ return '<button class="'+(t[0]===current?'on':'')+'" data-tab="'+t[0]+'">'+t[1]+'</button>'; }).join(''); }
  function show(tab){ current=tab; drawTabs(); var c=document.getElementById('content'); c.innerHTML='<p class="muted">در حال بارگذاری…</p>'; (VIEWS[tab]||VIEWS.overview)(c); }

  var VIEWS = {};
  VIEWS.overview = function(c){ api('admin/overview').then(function(o){
    c.innerHTML = '<div class="grid">' +
      [['گزارش باز',o.open_reports],['پست در انتظار',o.pending_posts],['دیدگاه در انتظار',o.pending_comments],['پنهان‌شده',o.hidden_items],['کاربران فعال',o.users],['محدودشده',o.banned],['چالش فعال',o.active_challenges]].map(function(x){ return '<div class="stat"><span class="muted">'+x[0]+'</span><b>'+(x[1]||0)+'</b></div>'; }).join('') + '</div>' +
      '<p class="muted">برای رسیدگی، از تب‌های بالا استفاده کنید. هر تصمیم در گزارش فعالیت ثبت می‌شود.</p>';
  }).catch(fail); };

  function targetBox(t){
    if(!t) return '<p class="muted">این مورد دیگر وجود ندارد.</p>';
    return '<div class="card"><span class="tag">'+(t.type==='post'?'پست':'دیدگاه')+'</span><span class="tag">وضعیت: '+esc(t.status)+'</span>'+
      (t.author.deleted?'':'<span class="tag">نویسنده: '+esc(t.author.handle)+'</span>')+
      (t.title?'<h3 style="margin:8px 0 2px;font-size:16px">'+esc(t.title)+'</h3>':'')+
      '<pre>'+esc(t.body)+'</pre></div>';
  }
  function actionButtons(rid){
    return '<select class="rc" style="width:auto;display:inline-block">'+Object.keys(REASONS).map(function(k){return '<option value="'+k+'">'+REASONS[k]+'</option>';}).join('')+'</select> '+
      '<button class="act" data-do="restore" data-rid="'+rid+'">بازگردانی</button>'+
      '<button class="act" data-do="hide" data-rid="'+rid+'">پنهان</button>'+
      '<button class="act danger" data-do="remove" data-rid="'+rid+'">حذف</button>'+
      '<button class="act danger" data-do="ban" data-rid="'+rid+'">محدودسازی نویسنده</button>';
  }

  VIEWS.reports = function(c){
    var status = c.dataset.status || 'open';
    api('admin/reports', {query:{status:status}}).then(function(j){
      c.innerHTML = '<div class="actions-top"><button class="act" data-status="open">باز</button><button class="act" data-status="actioned">انجام‌شده</button><button class="act" data-status="dismissed">رد‌شده</button></div>' +
        (j.items.length? j.items.map(function(r){
          var ac = status==='open' ? '<div>'+actionButtons(r.id)+'<button class="act" data-do="dismiss" data-rid="'+r.id+'">رد گزارش</button></div>' : '';
          return '<div class="card"><span class="tag">'+esc(r.reason_label)+'</span><span class="tag">گزارش‌های باز: '+r.open_reports_for_target+'</span><span class="muted"> از '+esc(r.reporter)+' · '+date(r.created_at)+'</span>'+
            (r.note?'<p class="muted">توضیح: '+esc(r.note)+'</p>':'')+targetBox(r.target)+ac+'</div>';
        }).join('') : '<p class="muted">موردی نیست.</p>');
      c.querySelectorAll('[data-status]').forEach(function(b){ b.onclick=function(){ c.dataset.status=b.dataset.status; VIEWS.reports(c); }; });
      c.dataset.pending = '';
    }).catch(fail);
  };

  VIEWS.review = function(c){ api('admin/review').then(function(j){
    c.innerHTML = (j.items.length? j.items.map(function(r){
      var rs = (r.reasons&&r.reasons.length)? '<span class="tag warn">نیاز به بررسی: واژه یا لینک حساس</span>' : '<span class="tag">بررسی اولیه</span>';
      return '<div class="card"><span class="tag">'+(r.type==='post'?'پست':'دیدگاه')+'</span>'+rs+'<span class="muted"> '+esc(r.author.handle)+' · '+date(r.created_at)+'</span>'+
        (r.title?'<h3 style="margin:8px 0 2px;font-size:16px">'+esc(r.title)+'</h3>':'')+'<pre>'+esc(r.body)+'</pre>'+
        '<button class="act" data-do="approve" data-type="'+r.type+'" data-id="'+r.id+'">تأیید و انتشار</button>'+
        '<button class="act danger" data-do="reject" data-type="'+r.type+'" data-id="'+r.id+'">رد</button>'+
        '<button class="act danger" data-do="ban" data-type="'+r.type+'" data-id="'+r.id+'">محدودسازی نویسنده</button></div>';
    }).join('') : '<p class="muted">صف بررسی خالی است.</p>');
  }).catch(fail); };

  VIEWS.users = function(c){
    var q = c.dataset.q || '';
    api('admin/users', {query:{q:q}}).then(function(j){
      c.innerHTML = '<label for="uq">جستجوی نام مستعار</label><input id="uq" value="'+esc(q)+'">' +
        j.items.map(function(u){
          var st = u.status==='banned' ? '<span class="tag warn">محدود'+(u.ban_reason?': '+esc(u.ban_reason):'')+'</span>' : '<span class="tag">فعال</span>';
          var roleTag = u.role!=='user' ? '<span class="tag">'+(u.role==='admin'?'مدیر':'تیم تعدیل')+'</span>' : '';
          var ops = u.status==='banned' ? '<button class="act" data-do="unban" data-uid="'+u.id+'">رفع محدودیت</button>' : '<button class="act danger" data-do="uban" data-uid="'+u.id+'">محدودسازی</button>';
          if (u.role==='user') ops += '<button class="act" data-do="make_mod" data-uid="'+u.id+'">افزودن به تیم تعدیل</button>';
          if (u.role==='mod') ops += '<button class="act" data-do="remove_mod" data-uid="'+u.id+'">حذف از تیم تعدیل</button>';
          return '<div class="card"><strong>'+esc(u.handle)+'</strong> '+st+roleTag+'<span class="muted"> · '+u.posts+' پست · عضو از '+esc(u.created_at)+'</span><div>'+ops+'</div></div>';
        }).join('');
      var inp = c.querySelector('#uq'); var t=null;
      inp.oninput=function(){ clearTimeout(t); t=setTimeout(function(){ c.dataset.q=inp.value.trim(); VIEWS.users(c); },350); };
    }).catch(fail);
  };

  VIEWS.challenges = function(c){ api('admin/challenges').then(function(j){
    c.innerHTML = '<div class="card"><h3 style="margin-top:0;font-size:16px">چالش جدید</h3>' +
      '<label for="ct">عنوان</label><input id="ct">' +
      '<label for="cd">توضیح</label><textarea id="cd" rows="3"></textarea>' +
      '<label for="cs">شروع</label><input id="cs" type="date">' +
      '<label for="ce">پایان</label><input id="ce" type="date">' +
      '<label for="cp">شناسهٔ پروتکل (اختیاری، مثلاً sleep-1)</label><input id="cp">' +
      '<p><button class="primary" id="cnew">ساخت چالش</button></p></div>' +
      j.items.map(function(x){ return '<div class="card"><strong>'+esc(x.title)+'</strong> <span class="tag">'+esc(x.starts_on)+' تا '+esc(x.ends_on)+'</span><span class="tag">'+x.members+' شرکت‌کننده</span><span class="tag">'+(x.status==='active'?'فعال':'بایگانی')+'</span><div><button class="act" data-do="'+(x.status==='active'?'archive':'activate')+'" data-chid="'+x.id+'">'+(x.status==='active'?'بایگانی':'فعال‌سازی')+'</button></div></div>'; }).join('');
    document.getElementById('cnew').onclick = function(){
      api('admin/challenges', {method:'POST', body:{title:ct.value, description:cd.value, starts_on:cs.value, ends_on:ce.value, protocol_id:cp.value}})
        .then(function(){ toast('چالش ساخته شد.'); VIEWS.challenges(c); }).catch(fail);
    };
    var ct=c.querySelector('#ct'), cd=c.querySelector('#cd'), cs=c.querySelector('#cs'), ce=c.querySelector('#ce'), cp=c.querySelector('#cp');
  }).catch(fail); };

  VIEWS.log = function(c){ api('admin/log').then(function(j){
    c.innerHTML = '<div class="card"><table style="width:100%;font-size:13px;border-collapse:collapse"><tr class="muted"><td>زمان</td><td>انجام‌دهنده</td><td>نوع</td><td>اقدام</td><td>دلیل</td></tr>' +
      j.items.map(function(l){ return '<tr style="border-top:1px solid #1f2b44"><td>'+date(l.created_at)+'</td><td>'+esc(l.mod)+'</td><td>'+esc(l.target_type)+' #'+l.target_id+'</td><td>'+esc(l.action)+'</td><td>'+esc(l.reason||'')+'</td></tr>'; }).join('') + '</table></div>';
  }).catch(fail); };

  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-tab]');
    if (t) { show(t.dataset.tab); return; }
    var b = e.target.closest('[data-do]');
    if (!b) return;
    var d = b.dataset.do;
    if (b.dataset.rid && (d==='dismiss'||d==='restore'||d==='hide'||d==='remove'||d==='ban')) {
      var card = b.closest('.card');
      var reasonSel = card ? card.querySelector('.rc') : null;
      var body = {action:d, reason_code: reasonSel ? reasonSel.value : 'other'};
      if (d==='remove' && !confirm('این مورد حذف شود؟')) return;
      if (d==='ban' && !confirm('نویسندهٔ این مورد محدود شود؟')) return;
      api('admin/reports/'+b.dataset.rid, {method:'POST', body:body}).then(function(){show(current);}).catch(fail);
      return;
    }
    if (d==='archive'||d==='activate') { api('admin/challenges/'+b.dataset.chid, {method:'POST', body:{action:d}}).then(function(){show(current);}).catch(fail); return; }
    if (d==='approve'||d==='reject') { api('admin/content/'+b.dataset.type+'/'+b.dataset.id, {method:'POST', body:{action: d==='approve'?'approve':'reject', reason_code:'other'}}).then(function(){show(current);}).catch(fail); return; }
    if (d==='unban'||d==='uban'||d==='make_mod'||d==='remove_mod') {
      var uid=b.dataset.uid;
      var act = d==='uban' ? 'ban' : d;
      var code = 'other';
      if (act==='ban'){ var sel=b.closest('.card').querySelector('select'); code = 'other'; if(!confirm('این کاربر محدود شود؟')) return; }
      api('admin/users/'+uid, {method:'POST', body:{action:act, reason_code:code}}).then(function(){ show(current); }).catch(fail);
      return;
    }
    if (b.dataset.type && b.dataset.id) {
      var sel = b.closest('.card') && b.closest('.card').querySelector('.rc');
      if (d==='ban' && !confirm('نویسندهٔ این مورد محدود شود؟')) return;
      api('admin/content/'+b.dataset.type+'/'+b.dataset.id, {method:'POST', body:{action:d, reason_code: sel ? sel.value : 'other'}}).then(function(){ show(current); }).catch(fail);
    }
  });

  document.getElementById('logout').onclick = function(){ api('auth/logout', {method:'POST'}).catch(function(){}); logout(); };
  document.getElementById('lbtn').onclick = function(){
    var err = document.getElementById('lerr');
    api('auth/login', {method:'POST', body:{handle:document.getElementById('lh').value.trim(), password:document.getElementById('lp').value}})
      .then(function(j){
        if (j.user.role!=='admin' && j.user.role!=='mod') { err.textContent='این حساب دسترسی تیم گفتگو ندارد.'; api('auth/logout',{method:'POST'}).catch(function(){}); return; }
        token = j.token; sessionStorage.setItem(TOKEN, token); me = j.user; enter();
      }).catch(function(e){ err.textContent = e.message; });
  };
  if (token) { api('me').then(function(j){ if(!j.is_staff){ logout(); return; } me=j.user; enter(); }).catch(logout); }
})();
</script>
</body>
</html>
