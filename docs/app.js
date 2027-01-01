/* PROTOCOLS — App Engine (vanilla JS, GitHub Pages / offline-ready) */
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const byId = id => PROTOCOLS.find(p => p.id === id);
const catOf = p => CATEGORIES.find(c => c.id === p.cat);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------------- Icons (thin, geometric, consistent) ---------------- */
const P24 = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  book:'<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 13a5 5 0 0 1 3 5v2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10.3 21a2 2 0 0 0 3.4 0"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  activity:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  wind:'<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  apple:'<path d="M12 20.9c1.5 0 2.8 1.1 4 1.1 3 0 6-8 6-12.2A4.9 4.9 0 0 0 17 5c-2.2 0-4 1.4-5 2-1-.6-2.8-2-5-2a4.9 4.9 0 0 0-5 4.8C2 14 5 22 8 22c1.2 0 2.5-1.1 4-1.1z"/><path d="M10 2c1 .5 2 2 2 5"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/>',
  trend:'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
  bookmark:'<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
  share:'<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  star:'<path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6L12 16.6l-5 2.6.9-5.6-4-3.9 5.6-.8z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pen:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>',
  flask:'<path d="M10 2v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V2"/><path d="M8.5 2h7M7 16h10"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  shield:'<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z"/>',
  refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  dumbbell:'<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
  drop:'<path d="M12 2S5 10 5 15a7 7 0 0 0 14 0c0-5-7-13-7-13z"/><path d="M9 16a3 3 0 0 0 3 3"/>',
  flame:'<path d="M12 22c4 0 7-2.8 7-6.5 0-3-2-5.5-3.5-7C14 7 13 5.5 13 2c-3 2-5 4.5-5 7-1-.5-1.7-1.3-2-2.5C5.4 8 5 10 5 12.5 5 18 8 22 12 22z"/>',
  chevRight:'<path d="M9 18l6-6-6-6"/>', chevLeft:'<path d="M15 18l-6-6 6-6"/>', x:'<path d="M18 6L6 18M6 6l12 12"/>',
  lightbulb:'<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  brain:'<circle cx="12" cy="4.5" r="2.3" fill="currentColor" stroke="none"/><circle cx="4.8" cy="9" r="2.3" fill="currentColor" stroke="none"/><circle cx="19.2" cy="9" r="2.3" fill="currentColor" stroke="none"/><circle cx="7.5" cy="15.5" r="2.3" fill="currentColor" stroke="none"/><circle cx="16.5" cy="15.5" r="2.3" fill="currentColor" stroke="none"/><circle cx="12" cy="20" r="2.3" fill="currentColor" stroke="none"/><path d="M10.2 6 6.5 7.8M13.8 6l3.7 1.8M6.3 10.8l.8 2.8M17.7 10.8l-.8 2.8M9.3 17.2l1.5 1M14.7 17.2l-1.5 1M7 11l3 3.4M17 11l-3 3.4"/>',
  message:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.9A8 8 0 1 1 21 12z"/>',
  move:'<path d="M12 2v20M2 12h20"/><path d="m8 6 4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/>',
};
const icon = (name, cls='ic') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P24[name]||P24.layers}</svg>`;
function paintIcons(root=document){ root.querySelectorAll('[data-icon]').forEach(el => { if(!el.dataset.painted){ el.innerHTML = icon(el.dataset.icon); el.dataset.painted = 1; } }); }

/* ---------------- State ---------------- */
const KEY = 'protocolsOs.v1';
// Sleep protocols were renumbered after removing sleep-12. Old IDs map to the new ones.
const PROTOCOL_ID_ALIASES = {'sleep-13':'sleep-12','sleep-14':'sleep-13','sleep-15':'sleep-14'};
const ID_VERSION = 2;
// Native (Capacitor) builds are English-only: no Persian switch, always English.
const NATIVE_APP = !!((window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || location.protocol==='capacitor:' || (location.protocol==='https:' && location.hostname==='localhost'));
const DEFAULT_LANG = (window.APP_LOCALE === 'en') ? 'en' : 'fa';
// نام برنامه در نسخهٔ فارسی: پروتکل‌ها (در نسخهٔ انگلیسی Protocols)
if(window.APP_LOCALE !== 'en'){ document.querySelectorAll('.splash-title').forEach(el=>{ el.textContent = 'پروتکل‌ها'; }); document.title = 'پروتکل‌ها'; }
/* Native builds ship one language only (set by locale.js during packaging). */
const LOCKED_LANG = NATIVE_APP ? DEFAULT_LANG : null;
if(LOCKED_LANG) document.documentElement.classList.add('lang-locked');
// Old sleep-12 is dropped; old sleep-13..15 move down one number.
function migrateProtocolIds(obj){
  if(!obj || obj.idVersion>=ID_VERSION) return obj;
  const fix = v => {
    if(Array.isArray(v)) return v.filter(x=>x!=='sleep-12' && !(x && x.id==='sleep-12')).map(fix);
    if(v && typeof v==='object'){ const o={}; for(const [k,val] of Object.entries(v)){ if(k!=='sleep-12') o[PROTOCOL_ID_ALIASES[k]||k]=fix(val); } return o; }
    if(typeof v==='string') return PROTOCOL_ID_ALIASES[v]||v;
    return v;
  };
  return {...fix(obj), idVersion:ID_VERSION};
}
const todayISO = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parseISO = s => { const [y,m,dd] = s.split('-').map(Number); return new Date(y, m-1, dd); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const minsOf = t => { const [h,m] = t.split(':').map(Number); return h*60+m; };
const timeStr = m => `${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;

function defaultPlan(wake='06:45', bed='22:30'){
  const w = minsOf(wake), b = minsOf(bed);
  return [
    {id:'sleep-1', time:timeStr(w)}, {id:'nut-2', time:timeStr(w+20)},
    {id:'focus-1', time:timeStr(w+120)}, {id:'ex-1', time:timeStr((w+720)%1440)},
    {id:'stress-1', time:'16:30'}, {id:'sleep-3', time:timeStr(b-60)},
  ];
}
function freshState(){
  const S = { idVersion:ID_VERSION, onboarded:false, name:'', goals:['sleep','focus'], baseline:{sleep:3,energy:3,focus:3,stress:3,exercise:'1–2x/week'},
    wake:'06:45', bed:'22:30', dailyCount:3, exp:'Beginner', plan:defaultPlan(), favs:['sleep-1','stress-1'],
    done:{}, checkins:{}, water:{}, notes:{}, journal:[], experiments:[],
    settings:{ notif:true, appearance:'dark', lang:DEFAULT_LANG }, demo:false };
  return S;
}
let S;
try { S = migrateProtocolIds(JSON.parse(localStorage.getItem(KEY))) || freshState(); } catch(e){ S = freshState(); }
if(!S.plan) S = freshState();
S.food = S.food || {}; S.safetyFlags = S.safetyFlags || {}; S.workout = S.workout || {}; S.sleepCheck = S.sleepCheck || null;
S.steps = S.steps || {}; S.focusLog = S.focusLog || []; S.weeklyFeel = S.weeklyFeel || {}; S.cmsOverrides = S.cmsOverrides || {};
if(!S.settings.units) S.settings.units = 'metric';
Object.entries(S.cmsOverrides).forEach(([pid,ov])=>{ const p=byId(pid); if(p) Object.assign(p, ov); });
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} };
if(S.demo){ S.done={}; S.checkins={}; S.water={}; S.food={}; S.demo=false; try{localStorage.setItem(KEY, JSON.stringify(S));}catch(e){} }

/* ---------------- Toast & sheets ---------------- */
let toastT;
/* Dynamic toast texts in Persian. Exact matches come from FA_DICT; these patterns cover messages with values. */
const FA_TOAST_PATTERNS = [
  [/^\+(.+) ml logged$/, m=>`+${m[1]} میلی‌لیتر ثبت شد`],
  [/^Focus quality (\d)\/5 logged$/, m=>`کیفیت تمرکز ${m[1]} از ۵ ثبت شد`],
  [/^Effort (\d+) logged$/, m=>`میزان تلاش ${m[1]} ثبت شد`],
  [/^(.+) added$/, m=>`${m[1]} اضافه شد`],
  [/^14-day test started: (.+)$/, m=>`آزمایش ۱۴ روزه شروع شد: ${m[1]}`],
  [/^Units: Imperial \(lb \/ fl oz\)$/, ()=>'واحدها: امپریال (lb / fl oz)'],
  [/^Units: Metric \(kg \/ L\)$/, ()=>'واحدها: متریک (کیلوگرم / لیتر)'],
];
function faToast(msg){
  if(typeof FA_ALL!=='undefined' && FA_ALL[msg]) return FA_ALL[msg];
  if(FA_DICT[msg]) return FA_DICT[msg];
  for(const [re,fn] of FA_TOAST_PATTERNS){ const m = msg.match(re); if(m) return fn(m); }
  return msg;
}
function toast(msg){ if(S.settings && S.settings.lang==='fa') msg = faToast(msg); const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(()=>t.classList.remove('show'), 2600); }
function openSheet(html){
  closeSheet();
  const root = $('#sheetRoot');
  root.innerHTML = `<div class="sheet-backdrop" id="sheetBd"><div class="sheet" role="dialog" aria-modal="true"><div class="sheet-grab" data-close></div>${html}</div></div>`;
  $('#sheetBd').addEventListener('click', e => { if(e.target.id==='sheetBd' || e.target.closest('[data-close]')) closeSheet(); });
}
function closeSheet(){ $('#sheetRoot').innerHTML=''; }
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && $('#sheetRoot .sheet-backdrop')) closeSheet(); });
const sheetHead = (title, sub='') => `<div class="sheet-close-row"><div><h3>${title}</h3>${sub?`<p class="sheet-sub">${sub}</p>`:''}</div><button class="icon-btn" data-close aria-label="Close">×</button></div>`;

/* ---------------- Navigation ---------------- */
let navStack = [];
let currentTab = 'home';
function showScreen(id){ $$('.screen').forEach(s=>s.classList.toggle('active', s.id===id)); }
function showView(name, push=true){
  if(push && !$(`#view-${name}`)?.classList.contains('active')) navStack.push(currentView());
  $$('.view').forEach(v=>v.classList.toggle('active', v.id===`view-${name}`));
  const tabMap = { home:'home', library:'library', category:'library', protocol:'library', plan:'plan', progress:'progress', community:'community', me:'me', admin:'me', session:currentTab, complete:'progress' };
  if(tabMap[name] && !['session'].includes(name)) currentTab = tabMap[name];
  $$('#tabbar .tab').forEach(t=>t.classList.toggle('active', t.dataset.tab===currentTab));
  $('#views').scrollTop = 0;
  if(name==='home') renderHome(); if(name==='library') renderLibrary(); if(name==='plan') renderPlan();
  if(name==='progress') renderProgress(); if(name==='me') renderMe();
  if(name==='community' && window.Community) window.Community.show();
}
const currentView = () => ($('.view.active')?.id || 'view-home').replace('view-','');
function goBack(){
  stopSessionTimer();
  const prev = navStack.pop();
  if(prev && prev!=='session') showView(prev, false); else showView('home', false);
}
$$('#tabbar .tab').forEach(t=>t.addEventListener('click', ()=>{
  if(currentView()==='session' && sess){
    const leaveFa = S.settings.lang==='fa';
    openSheet(`${sheetHead(leaveFa?'این جلسه را ترک می‌کنید؟':'Leave this session?', leaveFa?'اگر پروتکل را کامل نکنید، پیشرفت این جلسه ذخیره نمی‌شود':'Progress in this session will not be saved unless you finish the protocol.')}<button class="btn-primary" id="leaveSession">${leaveFa?'ترک جلسه':'Leave session'}</button><button class="btn-ghost" data-close style="width:100%;margin-top:10px">${leaveFa?'ادامه می‌دهم':'Keep going'}</button>`);
    $('#leaveSession').onclick=()=>{ stopSessionTimer(); stopBreathing(); sess=null; closeSheet(); navStack=[]; showView(t.dataset.tab, false); };
    return;
  }
  navStack=[]; showView(t.dataset.tab);
}));
document.addEventListener('click', e=>{
  const g = e.target.closest('[data-goto]'); if(g){ navStack=[]; showView(g.dataset.goto); }
  const b = e.target.closest('[data-back]'); if(b) goBack();
});

/* ---------------- Shared render helpers ---------------- */
const catColor = id => CATEGORIES.find(c=>c.id===id)?.color || '#168BFF';
const CAT_ART = {sleep:'a07-sleep.webp', exercise:'a08-exercise.webp', stress:'a09-stress.webp', nutrition:'a10-nutrition.webp', light:'a11-light.webp', focus:'a12-focus.webp', growth:'a13-growth.webp'};
// Dedicated artwork is added incrementally; a category thumbnail remains the fallback.
const PROTOCOL_ART = Object.fromEntries(['sleep-1','sleep-2','sleep-3','sleep-4','sleep-5','sleep-6','sleep-7','sleep-8','sleep-9','sleep-10','sleep-11','sleep-12','sleep-13','sleep-14','ex-1','ex-2','ex-3','ex-4','stress-1','stress-2','stress-3','stress-4','stress-5','stress-6','nut-1','nut-2','nut-3','nut-4','nut-5','nut-6','nut-7','light-1','light-2','light-3','light-4','light-5','focus-1','focus-2','focus-3','focus-4','focus-5','focus-6','growth-1','growth-2','growth-3','growth-4'].map(id=>[id,`assets/art/protocols/${id}.webp`]));
const thumbStyle = p => PROTOCOL_ART[p.id]
  ? `background:url('${PROTOCOL_ART[p.id]}') center / cover no-repeat,${catColor(p.cat)}`
  : CAT_ART[p.cat]
    ? `background:linear-gradient(180deg,rgba(3,9,18,.28),rgba(3,9,18,.42)),url('assets/art/${CAT_ART[p.cat]}') center / cover no-repeat,${catColor(p.cat)}`
    : `background:linear-gradient(145deg,${catColor(p.cat)},${catOf(p).color2})`;
const thumbIcon = p => PROTOCOL_ART[p.id] ? '' : icon(catOf(p).icon);
function protoRow(p){
  const doneEver = Object.values(S.done).some(a=>a.includes(p.id));
  return `<button class="proto-row" data-open="${p.id}">
    <span class="proto-thumb" style="${thumbStyle(p)}">${thumbIcon(p)}</span>
    <span class="proto-meta"><strong>${esc(p.title)}</strong><small>${S.settings.lang==='fa' ? toFaNum(p.steps.length)+' مرحله · '+faTitle(catOf(p).name) : p.steps.length+' steps · '+catOf(p).name}</small></span>
    ${doneEver?`<span class="proto-check">${icon('check')}</span>`:''}
    <span class="proto-chev">${icon('chevLeft')}</span></button>`;
}
document.addEventListener('click', e=>{
  const o = e.target.closest('[data-open]'); if(o) openProtocol(o.dataset.open);
});

function spreadTimes(items){
  const sorted = [...items].sort((a,b)=>minsOf(a.time)-minsOf(b.time));
  for(let i=1;i<sorted.length;i++){
    if(minsOf(sorted[i].time) <= minsOf(sorted[i-1].time))
      sorted[i].time = timeStr((minsOf(sorted[i-1].time)+15)%1440);
  }
  return sorted;
}
function slotTime(p, wake, bed){
  // Single additions start one hour after waking; spreadTimes keeps them apart.
  return timeStr((minsOf(wake)+60) % 1440);
}
// Spread the chosen protocols evenly from shortly after waking until shortly before bed.
function spreadEven(ids, wake, bed){
  const w = minsOf(wake), b = minsOf(bed);
  const start = w + 30, end = Math.max(start + 60, b - 60);
  const n = ids.length;
  return ids.map((id,i)=>({ id, time: timeStr(Math.round((start + (n<=1 ? 0 : (end-start)*i/(n-1))) % 1440)) }));
}

/* ---------------- HOME ---------------- */
// Exact book text for protocols that have it (chapter 2 so far).
function bookFull(pid){
  const en=(window.BOOK_FULL && window.BOOK_FULL[pid]) || null;
  if(!en) return null;
  const fa=window.BOOK_FULL_FA && window.BOOK_FULL_FA[pid];
  return (S.settings.lang==='fa' && fa && fa.length===en.length) ? fa : en;
}
function bookFullIsFa(pid){
  const fa=window.BOOK_FULL_FA && window.BOOK_FULL_FA[pid];
  return S.settings.lang==='fa' && !!fa && fa.length===((window.BOOK_FULL && window.BOOK_FULL[pid])||[]).length;
}
function todayDone(){ return S.done[todayISO()] || []; }
/* Persian-aware labels: translated titles and Persian digits when the interface is Persian */
function faTitle(t){ return (S.settings.lang==='fa' && typeof FA_ALL!=='undefined' && FA_ALL[t]) || t; }
function toFaNum(v){ return String(v).replace(/[0-9]/g, d=>'۰۱۲۳۴۵۶۷۸۹'[d]); }
function renderHome(){
  const h = new Date().getHours();
  const fa = S.settings.lang==='fa';
  const greet = fa ? (h<5?'هنوز بیداری؟':h<12?'صبح بخیر':h<18?'ظهر بخیر':'عصر بخیر') : (h<5 ? 'Still up?' : h<12 ? 'Good morning' : h<18 ? 'Good afternoon' : 'Good evening');
  const firstName = (S.name||'').trim().split(' ')[0];
  $('#homeGreeting').textContent = firstName ? (fa ? `${greet}، ${firstName}` : `${greet}, ${firstName}`) : greet;
  $('#homeSub').textContent = fa ? (h<12?'اولین پروتکل امروز آماده است':h<18?'نصف روزتان گذشته است':'از ساعت پایانی روزتان محافظتان کنید') : (h<12 ? 'Your first protocol is ready.' : h<18 ? "You're halfway through your day." : 'Protect your final hour.');
  $('#homeAvatar').textContent = (S.name||'').trim() ? S.name.trim()[0].toUpperCase() : '•';
  const amb = h<6 ? 'rgba(70,90,255,.15)' : h<12 ? 'rgba(255,180,60,.14)' : h<17 ? 'rgba(22,139,255,.16)' : h<21 ? 'rgba(255,120,60,.13)' : 'rgba(90,80,255,.14)';
  document.documentElement.style.setProperty('--amb-a', amb);
  // hero: first not-done plan item
  const done = todayDone();
  const heroId = (S.plan.find(x=>!done.includes(x.id)) || S.plan[0])?.id || 'sleep-1';
  const hp = byId(heroId);
  $('#heroVisual').className = `hero-visual grad-${hp.cat}${['sleep-1','light-1'].includes(hp.id)?' art-morning':''}`;
  $('#heroVisual').style.background = PROTOCOL_ART[hp.id] ? `url('${PROTOCOL_ART[hp.id]}') center / cover no-repeat` : '';
  $('#heroVisual').innerHTML = PROTOCOL_ART[hp.id] ? '' : `<span class="hv-icon">${icon(['sleep-1','light-1'].includes(hp.id)?'sun':catOf(hp).icon)}</span>`;
  $('#heroEyebrow').textContent = 'DAILY PROTOCOL';
  $('#heroTitle').textContent = hp.title;
  $('#heroDesc').textContent = catOf(hp).name;
  $('#heroTime').innerHTML = '';
  $('#heroStart').onclick = ()=>startSession(hp.id);
  // categories
  $('#homeCatTiles').innerHTML = CATEGORIES.map(c=>{
    const n = PROTOCOLS.filter(p=>p.cat===c.id).length;
    return `<button class="cat-tile" data-cat="${c.id}" style="--tile-art:url('assets/art/${CAT_ART[c.id]}')"><span class="ct-ic" style="background:linear-gradient(145deg,${c.color},${c.color2})">${icon(c.icon)}</span><small>${esc(c.name.split(',')[0].replace('Focus, Motivation & Learning','Focus & Learning'))}</small><span class="ct-count">${n} protocols</span></button>`;
  }).join('');
  $('#homeUtilTiles').innerHTML = `<button class="cat-tile utility-tile" data-goto="library" style="--tile-art:url('assets/art/a16-all-protocols.webp')"><span class="ct-ic" style="background:linear-gradient(145deg,#168BFF,#0C2A52)">${icon('layers')}</span><small>All Protocols</small><span class="ct-count">${PROTOCOLS.length} protocols</span></button>
  <button class="cat-tile utility-tile" id="homeExperimentTile" style="--tile-art:url('assets/art/a18-experiments.webp')"><span class="ct-ic" style="background:linear-gradient(145deg,#3ECF8E,#14532D)">${icon('flask')}</span><small>Experiments</small><span class="ct-count">Personal tests</span></button>`;
  $$('#homeCatGrid [data-cat]').forEach(b=>b.onclick=()=>openCategory(b.dataset.cat));
  const et = $('#homeExperimentTile'); if(et) et.onclick = ()=>{ showView('progress'); setTimeout(()=>$('#newExpBtn')?.scrollIntoView({behavior:'smooth'}),80); };
  // today list
  const total = S.plan.length, dn = S.plan.filter(x=>done.includes(x.id)).length;
  $('#todayBar').style.width = total? `${Math.round(dn/total*100)}%`:'0%';
  $('#todayBarLabel').textContent = (S.settings.lang==='fa' ? (total===dn && total>0 ? 'روز کامل شد' : `${dn} از ${total} کامل شد`) : (total===dn && total>0 ? 'Day complete' : `${dn} / ${total} completed`));
  const bellDot = $('#homeBellBtn .dot-badge'); if(bellDot) bellDot.style.display = (total>dn) ? '' : 'none';
  $('#todayList').innerHTML = S.plan.length ? [...S.plan].sort((a,b)=>minsOf(a.time)-minsOf(b.time)).map(item=>{
    const p = byId(item.id); if(!p) return '';
    const isDone = done.includes(p.id);
    return `<div class="today-item ${isDone?'done':''}">
      <button class="today-check" data-toggle="${p.id}" aria-label="${S.settings.lang==='fa' ? (isDone ? esc(faTitle(p.title))+' لغو انجام' : 'علامت‌گذاری '+esc(faTitle(p.title))+' به‌عنوان انجام‌شده') : 'Mark '+esc(p.title)+' '+(isDone?'not done':'done')}">${icon('check')}</button>
      <span class="today-ic" style="${thumbStyle(p)}">${thumbIcon(p)}</span>
      <span class="today-meta"><strong>${esc(p.title)}</strong><small>${item.time}</small></span>
      ${isDone?`<span class="proto-check">${icon('check')}</span>`:`<button class="mini-start" data-start="${p.id}">Start</button>`}
    </div>`;
  }).join('') : `<div class="empty-state">Your plan is empty.<br><button class="link-btn" data-goto="plan">Build My Plan →</button></div>`;
  $$('#todayList [data-toggle]').forEach(b=>b.onclick=()=>toggleToday(b.dataset.toggle));
  $$('#todayList [data-start]').forEach(b=>b.onclick=()=>startSession(b.dataset.start));
  // biological timeline
  const sorted = [...S.plan].sort((a,b)=>minsOf(a.time)-minsOf(b.time));
  $('#bioTimeline').innerHTML = sorted.length ? sorted.map(item=>{
    const p = byId(item.id); const isDone = done.includes(item.id);
    return `<button class="tl-item ${isDone?'done':''}" data-open="${p.id}" aria-label="${S.settings.lang==='fa' ? 'باز کردن '+esc(faTitle(p.title))+' ساعت '+toFaNum(item.time) : 'Open '+esc(p.title)+' at '+item.time}"><span class="tl-time">${item.time}</span><span class="tl-dot"></span><span class="tl-body"><span class="tl-icon" style="${thumbStyle(p)}">${thumbIcon(p)}</span><span class="tl-copy"><strong>${esc(p.title)}</strong><small>${isDone?'Done':''}</small></span><span class="tl-chevron" aria-hidden="true">›</span></span></button>`;
  }).join('') : `<p class="muted">Add protocols to see your biological day.</p>`;
  // scores
  const catsInPlan = [...new Set(S.plan.map(x=>byId(x.id)?.cat).filter(Boolean))];
  const showCats = (catsInPlan.length?catsInPlan:['sleep','focus','exercise']).slice(0,4);
  $('#homeScores').innerHTML = showCats.map(cid=>{
    const c = CATEGORIES.find(x=>x.id===cid); const v = catConsistency(cid,7);
    const delta = v - catConsistencyWindow(cid,7,7);
    const arrow = delta>=5 ? `↑ +${delta}%` : delta<=-5 ? `↓ ${delta}%` : (fa?'→ پایدار':'→ stable');
    return `<div class="score-row"><span class="s-name">${esc(c.name.split(',')[0])}</span><div class="bar"><span style="width:${v}%;background:linear-gradient(90deg,${c.color},${c.color2})"></span></div><span class="s-val">${v}%</span><span class="s-delta ${delta<=-5?'down':''}">${arrow}</span></div>`;
  }).join('') + `<p class="muted small-text">Consistency = days active in the last 7. No single “health score” — just honest signals.</p>`;
  // hydration
  const ml = S.water[todayISO()]||0;
  const imperial = S.settings.units==='imperial' && S.settings.lang!=='fa';
  const faDigits = t => fa ? t.replace(/[0-9]/g, d=>'۰۱۲۳۴۵۶۷۸۹'[d]).replace(/\./g,'٫') : t;
  $('#hydAmount').textContent = faDigits(imperial ? `${Math.round(ml/29.5735)} fl oz` : `${(ml/1000).toFixed(2).replace(/0$/, '')} L`);
  // Book target (Nutrition 2, pp. 309–311): ~80 oz across the first 10 hours; 18–24 oz on waking. 1 US fl oz = 29.5735 ml.
  const GOAL_ML = 2365, WAKE_LO = 532, WAKE_HI = 709;
  $('#hydFill').style.width = Math.min(100, ml/GOAL_ML*100).toFixed(1)+'%';
  $('#hydWake').style.left = (WAKE_LO/GOAL_ML*100).toFixed(1)+'%';
  $('#hydWake').style.width = ((WAKE_HI-WAKE_LO)/GOAL_ML*100).toFixed(1)+'%';
  $('#hydTrack').setAttribute('aria-valuenow', String(Math.min(100, Math.round(ml/GOAL_ML*100))));
  $('#hydGoalLbl').textContent = faDigits(imperial ? '80 oz' : '2.4 L');
  $('#hydZero').textContent = faDigits('0');
  $('#hydGoal').textContent = fa
    ? `هدف روزانه: حدود ۲٫۴ لیتر در ده ساعت اول روز، نوار روشن: حدود ۵۰۰ تا ۷۰۰ میلی‌لیتر هنگام بیداری`
    : `Daily target: about 80 oz (≈ 2.4 L) across the first 10 hours. Shaded band: 18–24 oz on waking.`;
  $$('.hyd-btns button').forEach(b=>{ const amount=imperial ? `${Math.round(b.dataset.ml/29.5735)} oz` : `${b.dataset.ml} ml`; b.innerHTML=`<span class="hyd-plus" aria-hidden="true">+</span><span>${amount}</span>`; b.setAttribute('aria-label', `Log ${amount} water`); });
  renderDayRing(); renderFoodCard();
}
function renderDayRing(){
  const el = $('#dayRingCard'); if(!el) return;
  const w = minsOf(S.wake), b = minsOf(S.bed);
  const now = new Date(); const n = now.getHours()*60+now.getMinutes();
  const span = ((b-w)%1440+1440)%1440 || 960;
  let f = (((n-w)%1440)+1440)%1440 / span; f = Math.max(0, Math.min(1, f));
  const ang = Math.PI*(1-f), cx=170, cy=118, rx=140, ry=92;
  const x = cx + rx*Math.cos(ang), y = cy - ry*Math.sin(ang);
  const night = f<=0.001 || f>=0.999;
  el.innerHTML = `<div class="dayring-intro"><span class="dayring-kicker">DAILY RHYTHM</span><span class="dayring-now">${night?'WIND DOWN':'AWAKE WINDOW'} · ${now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</span></div><svg viewBox="0 0 340 150" aria-hidden="true">
    <defs><linearGradient id="dayArc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFC24B"/><stop offset=".5" stop-color="#7DD3FC"/><stop offset="1" stop-color="#A78BFA"/></linearGradient></defs>
    <path d="M ${cx-rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx+rx} ${cy}" fill="none" stroke="url(#dayArc)" stroke-width="5" stroke-linecap="round" opacity=".9"/>
    <circle cx="${cx-rx}" cy="${cy}" r="6" fill="#FFC24B"/><circle cx="${cx+rx}" cy="${cy}" r="6" fill="#A78BFA"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${night?'rgba(167,139,250,.25)':'rgba(255,194,75,.25)'}"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${night?'#A78BFA':'#FFC24B'}"/>
  </svg>
  <div class="dayring-labels"><span>☀ &nbsp;Wake <b>${S.wake}</b></span><span>☾ &nbsp;Bed <b>${S.bed}</b></span></div><p class="dayring-caption">Based on your planned schedule, not a biological measurement.</p>`;
}
function renderFoodCard(){
  const el = $('#foodCard'); if(!el) return;
  const t = todayISO(); const cur = S.food[t] || {};
  const rows = [['whole','90 percent or more of your food','Unprocessed or minimally processed'],['protein','Protein at each full meal','Protein sources'],['fiber','Fibrous vegetables','And some fruit as your main carbohydrate'],['fats','Healthy fats','With most meals and snacks'],['water','Stay hydrated','Water through the day']];
  const pct7 = k => { let a=0; for(let i=0;i<7;i++){ if(S.food[todayISO(addDays(new Date(),-i))]?.[k]) a++; } return Math.round(a/7*100); };
  el.innerHTML = `<div class="hydrate-head"><h4>Today's Nutrition</h4><span>Protocols</span></div>` +
    rows.map(([k,label,sub])=>`<button class="food-row ${cur[k]?'on':''}" data-food="${k}"><span>${label}<br><small class="muted">${sub} · ${pct7(k)}% this week</small></span><span class="fd-check"></span></button>`).join('') +
    `<p class="muted small-text" style="margin-top:8px">Tick each nutrition protocol you followed today.</p>`;
  $$('#foodCard [data-food]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.food; S.food[t] = S.food[t]||{}; S.food[t][k]=!S.food[t][k]; save(); renderFoodCard();
  });
}
function toggleToday(pid){
  const t = todayISO(); S.done[t] = S.done[t]||[];
  const i = S.done[t].indexOf(pid);
  if(i>=0){ S.done[t].splice(i,1); toast('Unchecked'); } else { S.done[t].push(pid); toast('Done — logged for today'); }
  save(); renderHome();
}
function catConsistencyWindow(cid, start, days){
  let a=0;
  for(let i=start;i<start+days;i++){ const d=todayISO(addDays(new Date(),-i)); if((S.done[d]||[]).some(id=>byId(id)?.cat===cid)) a++; }
  return Math.round(a/days*100);
}
function catConsistency(cid, days=7){
  let active = 0;
  for(let i=0;i<days;i++){
    const d = todayISO(addDays(new Date(), -i));
    if((S.done[d]||[]).some(id=>byId(id)?.cat===cid)) active++;
  }
  return Math.round(active/days*100);
}
$$('.hyd-btns button').forEach(b=>b.addEventListener('click', ()=>{
  const t = todayISO(); S.water[t] = (S.water[t]||0) + Number(b.dataset.ml); save(); renderHome(); toast(`+${b.dataset.ml} ml logged`);
}));
$('#stressBanner').addEventListener('click', ()=>{
  const routes = [
    ['Acute stress','stress-1'],
    ['Anxiety','stress-4'],
    ['Overwhelm','stress-3'],
    ['Performance pressure','focus-1'],
  ];
  openSheet(`${sheetHead("What's happening?",'Choose an optional practice; timings vary. For persistent symptoms, seek professional support.')}
    <div class="proto-list">${routes.map(([label,pid])=>{ const p=byId(pid); return `<button class="proto-row" data-route="${pid}"><span class="proto-thumb" style="${thumbStyle(p)}">${thumbIcon(p)}</span><span class="proto-meta"><strong>${label}</strong></span><span class="proto-chev">${icon('chevLeft')}</span></button>`; }).join('')}</div>
    <button class="btn-ghost" id="stressAll" style="width:100%;margin-top:12px">All Stress Control protocols</button>`);
  $$('#sheetRoot [data-route]').forEach(b=>b.onclick=()=>{ closeSheet(); startSession(b.dataset.route); });
  $('#stressAll').onclick = ()=>{ closeSheet(); openCategory('stress'); };
});
$('#homeSearchBtn').addEventListener('click', ()=>{ showView('library'); setTimeout(()=>$('#libSearch')?.focus(),120); });
$('#libSearchBtn')?.addEventListener('click', ()=>$('#libSearch')?.focus());
$('#homeBellBtn').addEventListener('click', ()=>{
  const done = todayDone();
  const remaining = S.plan.filter(x=>!done.includes(x.id));
  openSheet(`${sheetHead('Reminders','Protocols planned for today that are not done yet.')}
    ${S.settings.notif ? (remaining.length? remaining.map(x=>{const p=byId(x.id);return `<div class="hist-item"><span class="h-date">${x.time}</span><span class="h-name">${esc(p.title)}<small style="display:block;opacity:.7">${esc(p.steps[0]?.[0]||'')}</small></span><button class="mini-start" data-start="${p.id}">Start</button></div>`}).join('') : '<p class="muted">All planned protocols done today. Nothing pending.</p>')
    : '<div class="warn-box">Notifications are off. Turn them on in Me → Settings.</div>'}
    <button class="btn-primary" data-close>Got it</button>`);
  $$('#sheetRoot [data-start]').forEach(b=>b.onclick=()=>{ closeSheet(); startSession(b.dataset.start); });
});

/* ---------------- LIBRARY ---------------- */
let libTab='all', libCat='', libQuery='', libNoEquip=false;
const INTENT = [
  {k:['stress right now','stressed','anxiety','overwhelm','panic'], ids:['stress-1','stress-3','stress-4'], cat:'stress'},
  {k:['can\'t sleep','cant sleep','insomnia','خوابم نمیبره','خواب'], cat:'sleep'},
  {k:['focus before studying','study','studying','exam'], ids:['focus-1','focus-6','focus-5'], cat:'focus'},
  {k:['tired','energy','انرژی'], ids:['sleep-1','light-1','ex-1','nut-2']},
  {k:['jet lag','travel','flight'], ids:['sleep-14'], cat:'sleep'},
  {k:['caffeine','coffee'], ids:['sleep-11']},
  {k:['nap','nsdr','rest'], ids:['sleep-8','sleep-7']},
];
function searchProtocols(q){
  q = q.trim().toLowerCase(); if(!q) return PROTOCOLS;
  const intent = INTENT.find(x=>x.k.some(k=>q.includes(k)));
  let scored = PROTOCOLS.map(p=>{
    const c = catOf(p);
    const hay = `${p.title} ${p.summary} ${p.why} ${c.name} ${p.steps.map(s=>s[0]).join(' ')}`.toLowerCase();
    let s = 0;
    q.split(/\s+/).forEach(w=>{ if(w.length>2 && hay.includes(w)) s+=2; });
    if(p.title.toLowerCase().includes(q)) s+=6;
    if(intent?.ids?.includes(p.id)) s+=8;
    if(intent?.cat===p.cat) s+=3;
    return {p,s};
  }).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);
  return scored.map(x=>x.p);
}
function renderLibrary(){
  $('#libChips').innerHTML = `<button class="chip ${libCat===''?'sel':''}" data-lc="" style="${libCat===''?'background:#168BFF':''}">All</button>` +
    CATEGORIES.map(c=>`<button class="chip ${libCat===c.id?'sel':''}" data-lc="${c.id}" style="${libCat===c.id?`background:linear-gradient(135deg,${c.color},${c.color2})`:''}"><span class="chip-dot" style="background:${c.color}"></span>${esc(c.name.split(',')[0])}</button>`).join('');
  $$('#libChips [data-lc]').forEach(b=>b.onclick=()=>{ libCat=b.dataset.lc; renderLibrary(); });
  let list = searchProtocols(libQuery);
  if(libCat) list = list.filter(p=>p.cat===libCat);
  if(libTab==='rec'){
    const ids = [...new Set((S.goals?.length?S.goals:['general']).flatMap(g=>GOAL_MAP[g]||[]))];
    const set = new Set(ids); list = list.filter(p=>set.has(p.id));
  }
  if(libTab==='pop'){
    const cnt = id => Object.values(S.done).flat().filter(x=>x===id).length;
    list = [...list].sort((a,b)=>cnt(b.id)-cnt(a.id) || b.ev-a.ev);
  }
  if(libTab==='fav') list = list.filter(p=>S.favs.includes(p.id));
  if(libTab==='done') list = list.filter(p=>Object.values(S.done).some(a=>a.includes(p.id)));
  if(libNoEquip) list = list.filter(p=>!['ex-2','ex-3','light-5','stress-2'].includes(p.id));
  $('#libCount').textContent = S.settings.lang==='fa' ? `${list.length} پروتکل` : `${list.length} protocol${list.length!==1?'s':''}`;
  // Default view (All, no category, no search): group protocols under their category headings.
  const grouped = libTab==='all' && !libCat && !libQuery.trim();
  const listHtml = !grouped ? list.map(protoRow).join('') : CATEGORIES.map(c=>{
    const items = list.filter(p=>p.cat===c.id);
    return items.length ? `<div class="plan-group-head">${esc(c.name)}</div>${items.map(protoRow).join('')}` : '';
  }).join('');
  $('#libList').innerHTML = list.length ? listHtml :
    `<div class="empty-state">Nothing matches — yet.<br>Try “sleep”, “stress right now”, or clear a filter.</div>`;
}
$('#libSearch').addEventListener('input', e=>{ libQuery=e.target.value; renderLibrary(); });
$('#libNoEquip')?.addEventListener('click', e=>{ libNoEquip=!libNoEquip; e.currentTarget.classList.toggle('on', libNoEquip); e.currentTarget.setAttribute('aria-pressed', String(libNoEquip)); renderLibrary(); });
$$('#libTabs button').forEach(b=>b.addEventListener('click', ()=>{ libTab=b.dataset.tab; $$('#libTabs button').forEach(x=>x.classList.toggle('sel',x===b)); renderLibrary(); }));

/* ---------------- CATEGORY ---------------- */

function openCategory(cid){
  const c = CATEGORIES.find(x=>x.id===cid); if(!c) return;
  $('#catTitle').textContent = c.name;
  $('#catHero').className = `cat-hero cat-grad-${cid}`;
  $('#catHero').innerHTML = `<span class="ch-num">PROTOCOLS</span><h2>${esc(c.name)}</h2><span class="ch-icon">${icon(c.icon)}</span>`;
  $('#catSubs').innerHTML = '';
  $('#catList').innerHTML = PROTOCOLS.filter(p=>p.cat===cid).map(protoRow).join('') || `<div class="empty-state">No protocols in this section yet.</div>`;
  const sc = $('#catStepsCard');
  if(sc){
    if(cid==='exercise'){
      const cur = S.steps[todayISO()]||0; const goalSteps = 7000;
      sc.innerHTML = `<div class="card steps-card"><div class="hydrate-head"><h4>Today's Steps</h4><span>${cur.toLocaleString()} / ${goalSteps.toLocaleString()}</span></div>
        <div class="bar"><span style="width:${Math.min(100,cur/goalSteps*100)}%"></span></div>
        <p class="muted small-text" style="margin-top:8px">Seven thousand steps per day is a good goal, and ten thousand is even better.</p>
        <div class="steps-row"><input id="stepsInput" type="number" inputmode="numeric" placeholder="e.g. 7842" value="${cur||''}"><button id="stepsSave">Log steps</button></div></div>`;
      $('#stepsSave').onclick = ()=>{
        const v = Math.max(0, parseInt($('#stepsInput').value,10)||0);
        S.steps[todayISO()] = v; save(); openCategory('exercise'); toast('Steps logged');
      };
    } else sc.innerHTML = '';
  }
  showView('category');
}

/* ---------------- PROTOCOL DETAIL ---------------- */
let currentPid = null;

/* Science text comes only from this protocol's own book-based sciInfo. No shared or generated fallback. */
function sciText(p, node, level){
  let info = (p.sciInfo||{})[node] || '';
  if(!info) return '';
  if(S.settings && S.settings.lang==='fa' && window.FA_CONTENT && FA_CONTENT[info]) info = FA_CONTENT[info];
  if(level==='simple') return info.split(/(?<=\.)\s/)[0];
  return info;
}
function openProtocol(pid){
  const p = byId(pid); if(!p) return; currentPid = pid;
  const c = catOf(p);
  const inPlan = S.plan.some(x=>x.id===pid);
  const isFav = S.favs.includes(pid);
  const doneCount = Object.values(S.done).flat().filter(id=>id===pid).length;
  $('#pdCrumb').textContent = c.name;
  $('#pdSave').innerHTML = `<span style="color:${isFav?'#FFC24B':'inherit'};display:flex">${icon('bookmark')}</span>`;
  $('#pdShare').innerHTML = icon('share');
  const safetyLevel = (pid==='stress-2'||pid==='light-5'||SUPPLEMENT_IDS.includes(pid)||pid==='sleep-10') ? 'PROFESSIONAL GUIDANCE' : (['ex-2','ex-3','sleep-1','sleep-2','sleep-3','sleep-5','sleep-6','sleep-7','sleep-8','sleep-11','sleep-12','sleep-13','sleep-14','ex-1','ex-4','stress-1','stress-3','stress-4','stress-5','nut-1','nut-2','nut-3','nut-4','nut-5','nut-6','nut-7','light-1','light-2','light-3','light-4'].includes(pid) ? 'CAUTION' : 'LOW');
  const alternatives = PROTOCOLS.filter(x=>x.cat===p.cat && x.id!==pid).sort((a,b)=>b.ev-a.ev).slice(0,3);
  $('#pdContent').innerHTML = `
    <div class="pd-hero grad-${p.cat}${['sleep-1','light-1'].includes(p.id)?' art-morning':''}"${PROTOCOL_ART[p.id]?` style="background:linear-gradient(180deg,rgba(5,7,10,.04),rgba(5,7,10,.4)),url('${PROTOCOL_ART[p.id]}') center / cover no-repeat"`:""}>${PROTOCOL_ART[p.id]?'':`<span class="pdh-icon">${icon(['sleep-1','light-1'].includes(p.id)?'sun':c.icon)}</span>`}</div>
    <div class="pd-body">
      <p class="pd-cat" style="color:${c.color}">${esc(c.name.toUpperCase())}</p>
      <h2 class="pd-title">${esc(p.title)}</h2>
      <p class="pd-summary" style="margin-top:10px">${esc(p.summary)}</p>
      <div class="pd-meta">
        <span class="meta-chip">${icon('shield')} ${safetyLevel}</span>
        <span class="meta-chip">${icon('check')} ${doneCount}× done</span>
      </div>
      <div class="pd-actions">
        <button class="btn-ghost" id="pdTestBtn">${icon('flask')} Test 14 days</button>
        <button class="btn-ghost" id="pdCommunityBtn" hidden>${icon('message')} گفتگو دربارهٔ این پروتکل</button>
        <button class="btn-ghost" id="pdWhyBtn">${icon('lightbulb')} Why am I doing this?</button>
      </div>
      <nav class="pd-tabs" id="pdTabs">
        <button data-sec="pdWhy" class="sel">Why</button><button data-sec="pdHow">Steps</button><button data-sec="pdScience">Science</button><button data-sec="pdSafety">Safety</button><button data-sec="pdBook" id="pdBookTab" ${bookFull(pid)?'':'hidden'}>Full text</button><button data-sec="pdDiscuss" id="pdDiscussTab" hidden>گفتگو</button><button data-sec="pdTrack">Track</button>
      </nav>
      <section class="pd-sec" id="pdWhy"><h4>WHY IT MATTERS</h4><p>${esc(p.why)}</p></section>
      <section class="pd-sec" id="pdHow"><h4>THE PROTOCOL</h4>
        ${p.steps.map((s,i)=>`<div class="step-item"><span class="step-num" aria-hidden="true">•</span><div><strong>${esc(s[0])}</strong><p>${esc(s[1])}</p>${Number(s[2])>0?`<span class="step-mins">${s[2]} MIN</span>`:''}</div></div>`).join('')}
      </section>
      <section class="pd-sec" id="pdScience"><h4>THE SCIENCE — TAP EACH NODE</h4>
        <div class="seg-row sci-seg" id="sciSeg">
          <button data-level="simple">Simple</button><button data-level="detailed" class="sel">Detailed</button>
        </div>
        <div class="sci-chain">${p.sci.map((n,i)=>`${i?'<div class="sci-arrow">↓</div>':''}<button class="sci-node ${i===0?'sel':''}" data-node="${esc(n)}">${esc(n)}</button>`).join('')}</div>
        <div class="sci-detail" id="sciDetail">${esc(sciText(p, p.sci[0], 'detailed'))}</div>
      </section>
      <section class="pd-sec" id="pdDiscuss" hidden><h4>گفتگو دربارهٔ این پروتکل</h4><p class="pd-discuss-intro">تجربه‌ها، پرسش‌ها و دیدگاه‌های دیگران دربارهٔ <b>${esc(p.title)}</b>. گفتگو جایگزین مشاورهٔ پزشک نیست</p><div id="pdDiscussBox" class="pd-discuss-box"></div></section>
      <section class="pd-sec" id="pdBook" ${bookFull(pid)?'':'hidden'}><h4>FULL BOOK TEXT</h4>
        <p class="pd-book-note">Verbatim text from Protocols by Andrew Huberman.</p>
        ${(bookFull(pid)||[]).map(t=>`<p class="pd-book-p${bookFullIsFa(pid)?' fa':''}">${esc(t)}</p>`).join('')}
      </section>
      <section class="pd-sec" id="pdSafety">${p.safety?`<div class="safety-box"><h4>SAFETY / CONSIDERATIONS</h4><p>${esc(p.safety)}</p></div>`:''}
      <p style="margin-top:12px;font-size:13px">Educational information only — not medical advice. Consult a qualified healthcare professional when appropriate.</p></section>
      <section class="pd-sec"><h4>ALTERNATIVES &amp; RELATED</h4><div class="proto-list">${alternatives.map(protoRow).join('')}</div></section>
      <section class="pd-sec" id="pdTrack"><h4>MY TRACKING</h4>
        <p style="margin-bottom:10px">Completed ${doneCount} time${doneCount!==1?'s':''}</p>
        <textarea class="journal" id="pdNote" placeholder="Notes for next time… what worked, what got in the way.">${esc(S.notes[pid]||'')}</textarea>
      </section>
    </div>`;
  showView('protocol');
  // Red-flag engine: profile flags raise review banners on sensitive protocols
  const fl = S.safetyFlags || {};
  /* Only flags the book itself supports: supplements and prescription sleep aids (talk to a physician / doctor about medication), and injuries during training. */
  const needsReview =
    ((SUPPLEMENT_IDS.includes(pid)||pid==='sleep-10') && fl.medication) ||
    ((pid==='ex-2'||pid==='ex-3') && fl.injury);
  if(needsReview){
    const sb = $('#pdSafety'); if(sb) sb.insertAdjacentHTML('afterbegin', '<div class="req-review">⚠ <b>Requires review.</b> Your Safety Profile flags a relevant consideration for this protocol. Read the safety guidance below and talk to a qualified professional before starting.</div>');
  }
  // per-protocol discussion inside the page (shown only when the community server answers)
  if(window.Community && window.Community.mountProto){
    window.Community.mountProto(pid, $('#pdDiscussBox'), function(view, params){
      showView('community'); window.Community.reset(view, params);
    }, function(){
      const s = $('#pdDiscuss'); if(s) s.hidden = false;
      const t = $('#pdDiscussTab'); if(t) t.hidden = false;
    });
  }
  // science nodes + 3 depth levels (Simple / Detailed / Research)

  let sciLevel = 'detailed', sciNode = p.sci[0];
  const refreshSci = ()=>{
    const box = $('#sciDetail'); if(!box) return;
    box.textContent = sciText(p, sciNode, sciLevel);
  };
  $$('#pdContent .sci-node').forEach(n=>n.onclick=()=>{
    $$('#pdContent .sci-node').forEach(x=>x.classList.toggle('sel', x===n));
    sciNode = n.dataset.node; refreshSci();
  });
  $$('#sciSeg button').forEach(b=>b.onclick=()=>{
    sciLevel = b.dataset.level;
    $$('#sciSeg button').forEach(x=>x.classList.toggle('sel', x===b));
    refreshSci();
  });
  // tabs scroll
  $$('#pdTabs button').forEach(b=>b.onclick=()=>{
    $$('#pdTabs button').forEach(x=>x.classList.toggle('sel', x===b));
    document.getElementById(b.dataset.sec)?.scrollIntoView({behavior:'smooth', block:'start'});
  });
  // notes
  const note = $('#pdNote'); let noteT;
  note.addEventListener('input', ()=>{ clearTimeout(noteT); noteT=setTimeout(()=>{ S.notes[pid]=note.value; save(); toast('Note saved'); }, 600); });
  // actions
  $('#pdStart').onclick = ()=>startSession(pid);
  const addBtn = $('#pdAddPlan');
  const syncAdd = ()=>{ const has = S.plan.some(x=>x.id===pid); addBtn.textContent = has ? 'In My Plan' : '+ My Plan'; };
  syncAdd();
  addBtn.onclick = ()=>{
    if(S.plan.some(x=>x.id===pid)){ S.plan = S.plan.filter(x=>x.id!==pid); toast('Removed from My Plan'); }
    else { S.plan.push({id:pid, time:slotTime(p,S.wake,S.bed)}); S.plan.sort((a,b)=>minsOf(a.time)-minsOf(b.time)); toast('Added to My Plan'); }
    save(); syncAdd();
  };
  $('#pdSave').onclick = ()=>{
    if(S.favs.includes(pid)) S.favs = S.favs.filter(x=>x!==pid); else S.favs.push(pid);
    save(); openProtocol(pid); toast(S.favs.includes(pid)?'Saved to Favorites':'Removed from Favorites');
  };
  $('#pdShare').onclick = async ()=>{
    const data = { title:`${p.title} — Protocols`, text:`${p.title}: ${p.summary}`, url:location.href };
    if(navigator.share){ try{ await navigator.share(data); }catch(e){} }
    else { try{ await navigator.clipboard.writeText(`${data.text} ${data.url}`); toast('Copied to clipboard'); }catch(e){ toast('Sharing unavailable here'); } }
  };
  $('#pdWhyBtn').onclick = ()=>{
    openSheet(`${sheetHead('Why am I doing this?')}
      <p class="sheet-sub">Part of ${esc(c.name)}.</p>
      <div class="plan-summary">
      </div>
      <p class="muted" style="line-height:1.65">${esc(p.why)}</p>
      <button class="btn-primary" data-close>Back to protocol</button>`);
  };
  $('#pdTestBtn').onclick = ()=>openExperimentSheet(pid);
  const cmBtn = $('#pdCommunityBtn');
  if(cmBtn && window.Community){ cmBtn.hidden = false; cmBtn.onclick = ()=>{ showView('community'); window.Community.openProto(pid); }; }
}

/* ---------------- SESSION ENGINE ---------------- */
let sess = null, timerInt = null, breathInt = null;
function startSession(pid){
  const p = byId(pid); if(!p) return;
  sess = { pid, idx:0, remaining:(Number(p.steps[0][2])||0)*60, total:(Number(p.steps[0][2])||0)*60, running:false };
  navStack.push(currentView());
  renderSessionStep();
  showView('session', false);
}
function stopSessionTimer(){
  if(timerInt){ clearInterval(timerInt); timerInt=null; }
  if(sess) sess.running = false;
}
function renderSessionStep(){
  if(!sess) return;
  const p = byId(sess.pid); const step = p.steps[sess.idx];
  const isBreath = sess.pid==='stress-1';
  $('#sessionStepLabel').textContent = S.settings.lang==='fa' ? `قدم ${sess.idx+1} از ${p.steps.length}` : `Step ${sess.idx+1} of ${p.steps.length}`;
  $('#sessionProgBar').style.width = `${(sess.idx)/p.steps.length*100}%`;
  const stage = $('#sessionStage');
  stage.className = `session-stage grad-${p.cat}${['sleep-1','light-1'].includes(p.id)?' art-morning':''}`;
  stage.style.background = PROTOCOL_ART[p.id] ? `linear-gradient(180deg,rgba(5,7,10,${isBreath?'.48':'.06'}),rgba(5,7,10,${isBreath?'.55':'.28'})),url('${PROTOCOL_ART[p.id]}') center / cover no-repeat` : '';
  if(isBreath){
    stage.innerHTML = `<div class="breath-circle in" id="breathCircle"><span id="breathLabel" aria-live="polite">INHALE</span></div>`;
    startBreathing();
  } else {
    stopBreathing();
    stage.innerHTML = PROTOCOL_ART[p.id] ? '' : `<span class="ss-icon">${icon(['sleep-1','light-1'].includes(p.id)?'sun':catOf(p).icon)}</span>`;
  }
  $('#sessionTitle').textContent = step[0];
  $('#sessionDesc').textContent = step[1];
  const insight = $('#sessionInsight');
  if(step[3]){ insight.style.display=''; insight.innerHTML = `<span class="in-ic">${icon('lightbulb')}</span><div><strong>KEY INSIGHT</strong><p>${esc(step[3])}</p></div>`; }
  else { insight.style.display='none'; insight.innerHTML=''; }
  // A timer appears only for steps whose book text gives a duration to perform.
  const timedMins = Number(step[2])||0;
  const timed = timedMins > 0;
  $('#timerWrap').style.display = timed ? '' : 'none';
  // Untimed steps keep a disabled label instead of a start button, so the user knows no timer exists.
  const tBtn = $('#timerToggle');
  tBtn.style.display = '';
  tBtn.disabled = !timed;
  sess.total = timedMins*60; sess.remaining = sess.total; sess.running = false;
  stopSessionTimer();
  updateTimerUI();
  tBtn.textContent = faTitle(timed ? 'Start Timer' : 'No timer');
  $('#sessionNext').textContent = sess.idx===p.steps.length-1 ? 'Finish Protocol' : 'Next Step →';
  const wl = $('#workoutLog');
  if(wl){
    const show = p.cat==='exercise';
    wl.style.display = show ? 'flex' : 'none';
    if(show){
      const imp = S.settings.units==='imperial' && S.settings.lang!=='fa';
      const wl2 = $('#workoutLog label'); if(wl2 && wl2.firstChild) wl2.firstChild.textContent = S.settings.lang==='fa' ? 'وزن (کیلوگرم)' : (imp ? 'Weight (lb)' : 'Weight (kg)');
      // Do not copy an unrelated exercise's load into the next step or log it again.
      $('#wkWeight').value = ''; $('#wkReps').value = '';
      $('#wkNote').textContent = faTitle('Optional: log one set per step (weight and reps). This app does not record exercise names or full workouts.');
    }
  }
}
// Three optional guided sighs: the visual pace is illustrative, never mandatory.
function sighPhaseAt(ms){
  if(ms >= 30000) return {label:'DONE', cls:'rest', done:true};
  const phase = Math.max(0, ms)%10000;
  if(phase < 3000) return {label:'INHALE', cls:'in', done:false};
  if(phase < 4000) return {label:'SECOND SHARP INHALE', cls:'sip', done:false};
  return {label:'SLOW EXHALE', cls:'out', done:false};
}
function startBreathing(){
  stopBreathing();
  const start = Date.now();
  const update = ()=>{
    const c = $('#breathCircle'), l = $('#breathLabel');
    if(!c || !l) return stopBreathing();
    const phase = sighPhaseAt(Date.now()-start);
    c.className = `breath-circle ${phase.cls}`;
    if(l.textContent !== phase.label) l.textContent = phase.label;
    if(phase.done) stopBreathing();
  };
  update(); breathInt = setInterval(update, 200);
}
function stopBreathing(){ if(breathInt){ clearInterval(breathInt); breathInt=null; } }
function fmtClock(sec){ sec=Math.max(0,Math.round(sec)); return `${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`; }
function updateTimerUI(){
  if(!sess) return;
  $('#timerTime').textContent = fmtClock(sess.remaining);
  const C = 339.3, frac = sess.total? sess.remaining/sess.total : 0;
  $('#timerRingFg').style.strokeDashoffset = String(C*(1-frac));
}
function toggleTimer(){
  if(!sess) return;
  if(sess.running){ stopSessionTimer(); $('#timerToggle').textContent=faTitle('Resume'); return; }
  if(sess.remaining<=0){ advanceStep(true); return; }
  sess.running = true; $('#timerToggle').textContent=faTitle('Pause');
  let last = Date.now();
  timerInt = setInterval(()=>{
    const now = Date.now(); sess.remaining -= (now-last)/1000; last = now;
    if(sess.remaining<=0){ sess.remaining=0; updateTimerUI(); stopSessionTimer(); $('#timerToggle').textContent=faTitle('Time — Next Step'); toast('Step timer complete'); if(navigator.vibrate) navigator.vibrate(60); return; }
    updateTimerUI();
  }, 200);
}
$('#timerToggle')?.addEventListener('click', toggleTimer);
$('#timerBack10')?.addEventListener('click', ()=>{ if(sess){ const wasDone=sess.remaining<=0; sess.remaining+=10; sess.total=Math.max(sess.total,sess.remaining); updateTimerUI(); if(wasDone) $('#timerToggle').textContent=faTitle('Resume'); }});
$('#timerFwd10')?.addEventListener('click', ()=>{ if(sess){ sess.remaining=Math.max(0,sess.remaining-10); updateTimerUI(); if(sess.remaining===0){ stopSessionTimer(); $('#timerToggle').textContent=faTitle('Time — Next Step'); } }});
$('#sessionSkipStep')?.addEventListener('click', ()=>advanceStep(false));
$('#sessionNext')?.addEventListener('click', ()=>advanceStep(true));
$('#sessionClose')?.addEventListener('click', ()=>{
  const endFa = S.settings.lang==='fa';
  openSheet(`${sheetHead(endFa?'این جلسه تمام شود؟':'End this session?', endFa?'اگر پروتکل را کامل نکنید، پیشرفت این جلسه ذخیره نمی‌شود':'Progress in this session won\'t be saved unless you finish the protocol.')}
    <button class="btn-primary" id="endConfirm" style="background:linear-gradient(135deg,#E5484D,#FF6B6B)">${endFa?'پایان جلسه':'End session'}</button>
    <button class="btn-ghost" data-close style="width:100%;margin-top:10px">${endFa?'ادامه می‌دهم':'Keep going'}</button>`);
  $('#endConfirm').onclick = ()=>{ closeSheet(); stopSessionTimer(); stopBreathing(); sess=null; goBack(); };
});
// didStep is false for a skipped step; a protocol is logged only if at least one step was done.
function advanceStep(didStep){
  if(!sess) return;
  const p = byId(sess.pid);
  if(didStep) sess.doneSteps = (sess.doneSteps||0) + 1;
  if(p.cat==='exercise'){
    const wgt = parseFloat($('#wkWeight')?.value), reps = parseInt($('#wkReps')?.value,10);
    if(wgt>0 || reps>0){
      const kg = (S.settings.units==='imperial' && S.settings.lang!=='fa') ? (wgt||0)/2.20462 : (wgt||0);
      S.workout[sess.pid] = S.workout[sess.pid]||[]; S.workout[sess.pid].push({date:todayISO(), weight:Math.round(kg*10)/10, reps:reps||0}); save();
    }
  }
  stopSessionTimer(); stopBreathing();
  if(sess.idx < p.steps.length-1){ sess.idx++; renderSessionStep(); }
  else completeProtocol(p, sess.doneSteps||0);
}
function longestStreak(){
  const dates = Object.keys(S.done).filter(d=>(S.done[d]||[]).length).sort();
  let best=0, run=0, prev=null;
  dates.forEach(d=>{
    run = (prev && todayISO(addDays(parseISO(prev),1))===d) ? run+1 : 1;
    best = Math.max(best, run); prev = d;
  });
  return best;
}
function streakDays(){
  let streak = 0; const today = todayISO();
  let d = new Date();
  if(!(S.done[todayISO(d)]||[]).length) d = addDays(d,-1);
  while(true){ const iso = todayISO(d); if((S.done[iso]||[]).length) { streak++; d = addDays(d,-1); } else break; }
  return streak;
}
function completeProtocol(p, doneSteps){
  stopBreathing();
  const logged = doneSteps > 0;
  const t = todayISO(); S.done[t] = S.done[t]||[];
  if(logged && !S.done[t].includes(p.id)) S.done[t].push(p.id);
  save(); sess = null;
  const streak = streakDays();
  $('#completeRing').innerHTML = icon('check');
  $('#completeTitle').textContent = p.title;
  $('#completeSub').textContent = faTitle(logged ? 'Logged for today.' : 'Not logged: no step was completed.');
  $('#completeStats').innerHTML = `
    <div class="cs"><b>${p.steps.length}</b><small>steps</small></div>
    <div class="cs"><b>${todayDone().length}</b><small>today</small></div>`;
  $('#completeStreak').textContent = streak>0 ? (S.settings.lang==='fa' ? `🔥 ${toFaNum(streak)} روز پیاپی` : `🔥 ${streak}-day consistency streak`) : '';
  const focusBox = $('#completeFocus');
  if(focusBox){
    focusBox.style.display = p.cat==='focus' ? 'block' : 'none';
    if(p.cat==='focus'){
      $('#focusRow').innerHTML = [1,2,3,4,5].map(v=>`<button data-fq="${v}">${v}</button>`).join('');
      $$('#focusRow [data-fq]').forEach(b=>b.onclick=()=>{
        S.focusLog.push({date:todayISO(), pid:p.id, quality:Number(b.dataset.fq)}); save();
        $$('#focusRow button').forEach(x=>x.classList.toggle('sel', x===b)); toast(`Focus quality ${b.dataset.fq}/5 logged`);
      });
    }
  }
  const rpeBox = $('#completeRpe');
  if(rpeBox){
    rpeBox.style.display = p.cat==='exercise' ? 'block' : 'none';
    if(p.cat==='exercise'){
      $('#rpeRow').innerHTML = [1,2,3,4,5,6,7,8,9,10].map(v=>`<button data-rpe="${v}">${v}</button>`).join('');
      $$('#rpeRow [data-rpe]').forEach(b=>b.onclick=()=>{
        S.workout[p.id] = S.workout[p.id]||[]; S.workout[p.id].push({date:todayISO(), rpe:Number(b.dataset.rpe)}); save();
        $$('#rpeRow button').forEach(x=>x.classList.toggle('sel', x===b)); toast(`Effort ${b.dataset.rpe} logged`);
      });
    }
  }
  $('#completeDone').onclick = ()=>{ navStack=[]; showView('home'); };
  $('#completeProgress').onclick = ()=>{ navStack=[]; showView('progress'); };
  showView('complete', false);
  if(navigator.vibrate) navigator.vibrate([40,60,40]);
}

/* ---------------- PLAN ---------------- */
function renderPlan(){
  const wrap = $('#planTimeline');
  if(!S.plan.length){ wrap.innerHTML = `<div class="card plan-empty">No protocols yet.<br>Tap <b>+</b> to add one, or let the plan engine build your day.</div>`; return; }
  const sorted = [...S.plan].sort((a,b)=>minsOf(a.time)-minsOf(b.time));
  const done = todayDone();
  const bucketOf = t => { const m = minsOf(t); return m<12*60 ? 'Morning' : m<17*60 ? 'Afternoon' : m<21*60 ? 'Evening' : 'Night'; };
  wrap.innerHTML = sorted.map((item,idx)=>{
    const p = byId(item.id); if(!p) return '';
    const bucket = bucketOf(item.time);
    const prefix = (idx===0 || bucketOf(sorted[idx-1].time)!==bucket) ? `<div class="plan-group-head">${bucket}</div>` : '';
    return prefix + `<div class="plan-item" draggable="true" data-plan-id="${p.id}">
      <span class="plan-drag" title="Drag to reorder">${icon('move')}</span>
      <button class="plan-time" data-reschedule="${p.id}" title="Tap to reschedule">${item.time}</button>
      <span class="today-ic" style="${thumbStyle(p)}">${thumbIcon(p)}</span>
      <span class="today-meta"><strong>${esc(p.title)}</strong><small>${done.includes(p.id)?'done':''}</small></span>
      <button class="mini-start" data-start="${p.id}">Start</button>
      <span class="plan-tools"><button class="plan-move" data-move="-1" data-pid="${p.id}" aria-label="Move earlier">↑</button><button class="plan-move" data-move="1" data-pid="${p.id}" aria-label="Move later">↓</button><button class="plan-remove" data-remove="${p.id}" aria-label="Remove">×</button></span></div>`;
  }).join('');
  $$('#planTimeline [data-start]').forEach(b=>b.onclick=()=>startSession(b.dataset.start));
  $$('#planTimeline [data-reschedule]').forEach(b=>b.onclick=()=>{
    const item = S.plan.find(x=>x.id===b.dataset.reschedule); if(!item) return;
    const p = byId(item.id);
    openSheet(`${sheetHead(S.settings.lang==='fa'?'تغییر زمان':'Reschedule', S.settings.lang==='fa'?'زمان برنامه‌ریزی‌شدهٔ این پروتکل را تغییر بدهید':'Change the planned time for this protocol.')}
      <p class="sheet-sub"><b style="color:var(--text)">${esc(faTitle(p.title))}</b> · ${S.settings.lang==='fa'?'زمان فعلی '+toFaNum(item.time):'currently '+item.time}</p>
      <div class="field-card"><label class="field-label">${S.settings.lang==='fa'?'زمان جدید':'New time'}</label><input type="time" id="rsTime" value="${item.time}"></div>
      <button class="btn-primary" id="rsSave">${S.settings.lang==='fa'?'ذخیرهٔ زمان':'Save time'}</button>`);
    $('#rsSave').onclick = ()=>{ item.time = $('#rsTime').value || item.time; S.plan = spreadTimes(S.plan); save(); closeSheet(); renderPlan(); toast('Rescheduled'); };
  });
  $$('#planTimeline [data-remove]').forEach(b=>b.onclick=()=>{ S.plan=S.plan.filter(x=>x.id!==b.dataset.remove); save(); renderPlan(); toast('Removed from plan'); });
  $$('#planTimeline [data-move]').forEach(b=>b.onclick=()=>{
    const dir = Number(b.dataset.move);
    const sortedIdx = [...S.plan].sort((a,b2)=>minsOf(a.time)-minsOf(b2.time)).findIndex(x=>x.id===b.dataset.pid);
    const sorted = [...S.plan].sort((a,b2)=>minsOf(a.time)-minsOf(b2.time));
    const other = sorted[sortedIdx+dir]; if(!other) return;
    const mine = sorted[sortedIdx];
    [mine.time, other.time] = [other.time, mine.time];
    save(); renderPlan();
  });
  // drag reorder (desktop)
  let dragId = null;
  $$('#planTimeline .plan-item').forEach(el=>{
    el.addEventListener('dragstart', ()=>{ dragId = el.dataset.planId; el.classList.add('dragging'); });
    el.addEventListener('dragend', ()=>el.classList.remove('dragging'));
    el.addEventListener('dragover', e=>{ e.preventDefault(); });
    el.addEventListener('drop', e=>{
      e.preventDefault(); if(!dragId || dragId===el.dataset.planId) return;
      const ordered = [...S.plan].sort((a,b)=>minsOf(a.time)-minsOf(b.time));
      const times = ordered.map(x=>x.time);
      const from = ordered.findIndex(x=>x.id===dragId), to = ordered.findIndex(x=>x.id===el.dataset.planId);
      const [moved] = ordered.splice(from,1); ordered.splice(to,0,moved);
      ordered.forEach((item,i)=>{ item.time=times[i]; });
      S.plan = ordered;
      save(); renderPlan();
    });
  });
}
$('#planAddBtn')?.addEventListener('click', openAddProtocolSheet);
function openAddProtocolSheet(){
  openSheet(`${sheetHead('Add to My Plan','Tap to add. Foundations first — you can always remove later.')}
    <div class="search-wrap"><span class="search-ic">${icon('search')}</span><input id="pickSearch" placeholder="Search protocols…"></div>
    <div class="pick-list" id="pickList"></div>`);
  const renderPick = (q='')=>{
    const list = searchProtocols(q).filter(p=>!S.plan.some(x=>x.id===p.id));
    $('#pickList').innerHTML = list.length ? list.map(p=>`
      <button class="pick-item" data-pick="${p.id}"><span class="today-ic" style="${thumbStyle(p)};width:38px;height:38px">${thumbIcon(p)}</span>
      <span><b>${esc(p.title)}</b><br><small class="muted">${catOf(p).name}</small></span><span class="pk-check">${icon('check')}</span></button>`).join('')
      : '<p class="muted" style="padding:14px">Everything matching is already in your plan.</p>';
    $$('#pickList [data-pick]').forEach(b=>b.onclick=()=>{
      const p = byId(b.dataset.pick);
      S.plan.push({id:p.id, time:slotTime(p,S.wake,S.bed)});
      S.plan.sort((a,b)=>minsOf(a.time)-minsOf(b.time)); save(); b.remove(); toast(`${p.title} added`);
    });
  };
  renderPick();
  $('#pickSearch').addEventListener('input', e=>renderPick(e.target.value));
}

/* Build My Plan wizard */
const GOALS = [
  {id:'sleep',label:'Sleep',icon:'moon',color:'#5B8CFF'},{id:'focus',label:'Focus',icon:'target',color:'#22D3EE'},
  {id:'energy',label:'Energy',icon:'zap',color:'#FFC24B'},{id:'performance',label:'Performance',icon:'dumbbell',color:'#FF8A3D'},
  {id:'stress',label:'Stress',icon:'wind',color:'#A78BFA'},{id:'learning',label:'Learning',icon:'book',color:'#38BDF8'},
  {id:'growth',label:'Personal Growth',icon:'trend',color:'#F472B6'},{id:'nutrition',label:'Nutrition',icon:'apple',color:'#3ECF8E'},
  {id:'light',label:'Light',icon:'sun',color:'#FFC24B'},{id:'general',label:'General Health',icon:'heart',color:'#168BFF'},
];
const planConstraints = () => ({});
const ADVANCED_IDS = [...SUPPLEMENT_IDS, 'stress-2', 'sleep-10'];
function buildPlanIds(goals, count, constraints={}, exp='Beginner', baseline=null){
  const goalList = (Array.isArray(goals)?goals:[goals]).filter(Boolean);
  if(!goalList.length) goalList.push('general');
  const goal = goalList[0];
  // Every chosen goal contributes its protocols; the baseline adds the weakest areas.
  const extraGoals = [];
  if(baseline){
    if(Number(baseline.sleep)<=2) extraGoals.push('sleep');
    if(Number(baseline.energy)<=2) extraGoals.push('energy');
    if(Number(baseline.focus)<=2) extraGoals.push('focus');
    if(Number(baseline.stress)>=4) extraGoals.push('stress');
  }
  const seen = new Set(); let ids = [];
  [...goalList, ...extraGoals].forEach(g=> (GOAL_MAP[g]||[]).forEach(id=>{ if(!seen.has(id)){ seen.add(id); ids.push(id); } }));
  const weakCats = new Set(extraGoals.map(g=>({sleep:'sleep',energy:'sleep',focus:'focus',stress:'stress'})[g]));
  const notes = [];
  if(constraints.noSupplements) ids = ids.filter(id=>!SUPPLEMENT_IDS.includes(id));
  if(constraints.noGym) ids = ids.map(id=> id==='ex-2'||id==='ex-3' ? 'ex-1' : id);
  if(constraints.limitedOutdoor){
    ids = ids.map(id=> (id==='light-2'||id==='sleep-2') ? 'stress-4' : id);
    notes.push('Limited outdoor time: late-afternoon light items swapped for indoor alternatives. Use comfortable indoor lighting and daylight through a window when practical; bright-light therapy is optional and requires appropriate safety advice.');
  }
  if(constraints.travel){
    // Generic light slots can conflict with direction-dependent jet-lag timing.
    ids = ids.filter(id=>!['sleep-1','sleep-2','light-1','light-2'].includes(id));
    if(!ids.includes('sleep-14')) ids.unshift('sleep-14');
    ids = ids.map(id=> id==='ex-3' ? 'ex-1' : id);
    notes.push('Travel mode: review the jet-lag guide before scheduling light. Plan times are placeholders, not a personalized light schedule; existing routines may need adjustment.');
  }
  if(exp==='Beginner'){
    ids = ids.filter(id=>!ADVANCED_IDS.includes(id)).map(id=> id==='ex-2' ? 'ex-1' : id);
    notes.push('Beginner path: advanced protocols (supplements, prescription aids, cold plunges) are held back until foundations are steady.');
  }
  if(exp==='Advanced' && goal==='performance' && !ids.includes('ex-3')) ids.push('ex-3');
  ids = [...new Set(ids)];
  ids.sort((a,b)=> ((weakCats.has(byId(a).cat)?0:1) - (weakCats.has(byId(b).cat)?0:1)) || (FOUNDATION_FIRST.indexOf(byId(a).cat) - FOUNDATION_FIRST.indexOf(byId(b).cat)));
  const limit = Math.max(1, Math.min(6, Number(count)||3));
  const picked = ids.slice(0,limit);
  return { picked, total:ids.length, limit, notes };
}
function openBuildPlanSheet(){
  let goal='sleep', count=S.dailyCount||3, exp=S.exp||'Beginner';
  const cons = {};
  openSheet(`${sheetHead('Build My Plan','A recommendation system — not medical advice. You stay in control.')}
    <label class="field-label">Primary goal</label>
    <div class="constraint-row" id="bpGoals">${GOALS.map(g=>`<button class="chip ${g.id===goal?'sel':''}" data-g="${g.id}">${g.label}</button>`).join('')}</div>
    <label class="field-label">How many protocols a day?</label>
    <div class="seg-row" id="bpMins">${[2,3,4,5].map(v=>`<button data-v="${v}" class="${v===count?'sel':''}">${v}</button>`).join('')}</div>
    <label class="field-label">Experience</label>
    <div class="seg-row" id="bpExp">${['Beginner','Intermediate','Advanced'].map(v=>`<button data-v="${v}" class="${v===exp?'sel':''}">${v}</button>`).join('')}</div>
    <label class="field-label">Constraints</label>
    <div class="constraint-row" id="bpCons">
      <button class="chip" data-c="noGym">No gym</button><button class="chip" data-c="noSupplements">No supplements</button>
      <button class="chip" data-c="limitedOutdoor">Limited outdoor time</button><button class="chip" data-c="nightShift">Night shift</button><button class="chip" data-c="travel">Traveling</button>
    </div>
    <div id="bpPreview" style="margin-top:18px"></div>
    <button class="btn-primary" id="bpApply">Apply Plan</button>`);
  const preview = ()=>{
    const {picked,total,limit,notes} = buildPlanIds([goal], count, cons, exp, S.baseline);
    $('#bpPreview').innerHTML = `
      ${total>limit?`<div class="warn-box">${S.settings.lang==='fa' ? `این هدف می‌تواند ${toFaNum(total)} پروتکل را پر کند، احتمالاً برای ادامه دادن زیاد است، پس با ${toFaNum(limit)} شروع کنید، بعداً می‌توانید بیشتر اضافه کنید` : `That goal could fill ${total} protocols. That's probably too much to sustain — start with ${limit}. You can add more later.`}</div>`:''}
      ${notes.map(n=>`<div class="warn-box" style="background:rgba(22,139,255,.08);border-color:rgba(22,139,255,.3)">ℹ ${n}</div>`).join('')}
      <div class="proto-list">${picked.map((id,i)=>`<div><span class="tier-label">${i<2?'Foundation':i<4?'Core':'Optional'}</span>${protoRow(byId(id))}</div>`).join('')}</div>
      <p class="muted small-text" style="margin-top:10px">Foundation behaviors first; supplements and devices last, always.</p>`;
    $$('#bpPreview [data-open]').forEach(b=>b.onclick=()=>{ closeSheet(); openProtocol(b.dataset.open); });
  };
  preview();
  $$('#bpGoals [data-g]').forEach(b=>b.onclick=()=>{ goal=b.dataset.g; $$('#bpGoals [data-g]').forEach(x=>x.classList.toggle('sel',x===b)); preview(); });
  $$('#bpMins button').forEach(b=>b.onclick=()=>{ count=Number(b.dataset.v); $$('#bpMins button').forEach(x=>x.classList.toggle('sel',x===b)); preview(); });
  $$('#bpExp button').forEach(b=>b.onclick=()=>{ exp=b.dataset.v; $$('#bpExp button').forEach(x=>x.classList.toggle('sel',x===b)); });
  $$('#bpCons [data-c]').forEach(b=>b.onclick=()=>{ const k=b.dataset.c; cons[k]=!cons[k]; b.classList.toggle('sel', !!cons[k]); preview(); });
  $('#bpApply').onclick = ()=>{
    const {picked} = buildPlanIds([goal], count, cons, exp, S.baseline);
    const wake = cons.nightShift ? '14:00' : S.wake;
    S.plan = spreadEven(picked, wake, S.bed);
    S.goals = [goal]; S.dailyCount = count; S.exp = exp; save(); closeSheet();
    renderPlan(); renderHome(); toast('Your plan is ready'); showView('plan');
  };
}
$('#buildPlanBtn')?.addEventListener('click', openBuildPlanSheet);

/* ---------------- CHECK-IN ---------------- */
function openCheckinSheet(){
  const t = todayISO(); const cur = S.checkins[t] || {sleep:3,energy:3,focus:3,stress:3};
  const ciIcons = {sleep:'moon', energy:'flame', focus:'brain', stress:'wind'};
  const row = (key,label,sub) => `<div class="checkin-row"><div class="cr-head"><span class="ci-name" style="color:var(--text)">${icon(ciIcons[key])}<span>${label} <small class="muted">· ${sub}</small></span></span><span id="ci-${key}-val">${cur[key]}</span></div>
    <div class="rate-row" data-ci="${key}">${[1,2,3,4,5].map(v=>`<button data-v="${v}" class="${v===cur[key]?'sel':''}">${v}</button>`).join('')}</div></div>`;
  openSheet(`${sheetHead('Daily Check-in','How was today? Thirty seconds, honest signals.')}
    <div class="checkin-group">${row('sleep','Sleep','last night')}${row('energy','Energy','daytime')}${row('focus','Focus','ability to concentrate')}${row('stress','Stress','how stressed you felt (5 = very)')}</div>
    <label class="field-label" for="ciNote">Anything unusual today? (optional)</label>
    <textarea class="journal" id="ciNote" placeholder="Optional note…">${esc(cur.note||'')}</textarea>
    <button class="btn-primary" id="ciSave">Save Check-in</button>`);
  const vals = {...cur};
  $$('#sheetRoot [data-ci]').forEach(r=>{
    r.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      vals[r.dataset.ci] = Number(b.dataset.v);
      r.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));
      $(`#ci-${r.dataset.ci}-val`).textContent = b.dataset.v;
    });
  });
  $('#ciSave').onclick = ()=>{
    vals.note = $('#ciNote').value; S.checkins[t] = vals; save(); closeSheet(); renderHome(); renderProgress();
    toast('Check-in saved');
  };
}
$('#checkinBtnPlan')?.addEventListener('click', openCheckinSheet);
$('#progCheckinBtn')?.addEventListener('click', openCheckinSheet);
$('#menuCheckin')?.addEventListener('click', openCheckinSheet);

/* ---------------- PROGRESS ---------------- */
function consistency7(){
  const planSet = new Set(S.plan.map(x=>x.id));
  let total=0, doneN=0;
  for(let i=0;i<7;i++){
    const d=todayISO(addDays(new Date(),-i));
    total += Math.max(S.plan.length,1);
    const arr = S.done[d]||[];
    doneN += planSet.size ? Math.min(S.plan.length, arr.filter(id=>planSet.has(id)).length) : Math.min(5, arr.length);
  }
  return Math.min(100, Math.round(doneN/total*100));
}
function completedCount(){
  let m=0; Object.values(S.done).forEach(arr=>arr.forEach(id=>{ if(byId(id)) m += 1; }));
  return m;
}
function avgCheckinBetween(key, fromISO, toISO){
  const vs = Object.entries(S.checkins||{}).filter(([d])=>d>=fromISO && d<=toISO).map(([,v])=>v[key]).filter(v=>typeof v==='number');
  return vs.length ? Math.round(vs.reduce((a,b)=>a+b,0)/vs.length*10)/10 : null;
}
function avgCheckin(key, days=7){
  const vs=[]; for(let i=0;i<days;i++){ const v=S.checkins[todayISO(addDays(new Date(),-i))]?.[key]; if(typeof v==='number') vs.push(v); }
  return vs.length ? Math.round(vs.reduce((a,b)=>a+b,0)/vs.length*10)/10 : null;
}
function adaptiveInsight(){
  const pct = consistency7();
  if(S.plan.length>=4){
    let missed=0;
    for(let i=1;i<=14;i++){ const d=todayISO(addDays(new Date(),-i)); if(!(S.done[d]||[]).length) missed++; else break; }
    if(missed>=5) return { text: S.settings.lang==='fa' ? `در ${toFaNum(missed)} روز گذشته هیچ پروتکلی انجام نشده است، برنامه‌تان شاید در حال حاضر سنگین باشد، می‌خواهید آن را به ۳ پروتکل کاهش دهید؟` : `No completions in the last ${missed} days. Your plan may be too demanding right now — want to reduce it to 3 protocols?`, actionLabel: S.settings.lang==='fa' ? 'کاهش برنامه به ۳ پروتکل' : 'Reduce plan to 3', action:()=>{ S.plan=S.plan.slice(0,3); save(); renderAll(); toast('Plan reduced to 3 protocols'); } };
  }
  const sleepAvg = avgCheckin('sleep',7);
  if(pct>=60 && sleepAvg!==null && sleepAvg<3) return { text:`Your consistency is building (${pct}%), but recent sleep ratings average ${sleepAvg}/5. Consider reviewing your sleep protocols.`, actionLabel:'Open Sleep System', action:()=>openSleepSystem() };
  if(pct>=80) return { text:`Consistency is high (${pct}%). A good next step: test one change for 14 days and watch the difference.`, actionLabel:'Start an experiment', action:()=>openExperimentSheet() };
  return null;
}
function renderProgress(){
  const pct = consistency7();
  const C = 2*Math.PI*52;
  $('#progRing').innerHTML = `<svg viewBox="0 0 120 120"><defs><linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#168BFF"/><stop offset="1" stop-color="#7DD3FC"/></linearGradient></defs><circle class="ring-bg" cx="60" cy="60" r="52" fill="none" stroke-width="9"/><circle class="ring-fg" cx="60" cy="60" r="52" style="stroke-dasharray:${C};stroke-dashoffset:${C*(1-pct/100)}"/></svg><div class="ring-center"><b>${pct}%</b><small>CONSISTENCY</small></div>`;
  $('#progTodayCount').textContent = `${todayDone().length} / ${S.plan.length}`;
  $('#progMinutes').textContent = S.settings.lang==='fa' ? `${toFaNum(completedCount())} انجام شد` : `${completedCount()} completed`;
  $('#progStreak').textContent = S.settings.lang==='fa' ? `${toFaNum(streakDays())} روز پشت سر هم` : `${streakDays()} day streak`;
  const lg = $('#progLongest'); if(lg) lg.textContent = S.settings.lang==='fa' ? `${toFaNum(longestStreak())} روز` : `${longestStreak()} days`;
  // week chart
  const days=[]; for(let i=6;i>=0;i--){ const d=addDays(new Date(),-i); const iso=todayISO(d); days.push({d, n:(S.done[iso]||[]).length, today:i===0}); }
  const max = Math.max(1,...days.map(x=>x.n));
  $('#weekLabel').textContent = S.settings.lang==='fa' ? `${new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long'}).format(days[0].d)} تا ${new Intl.DateTimeFormat('fa-IR-u-ca-persian',{day:'numeric',month:'long',year:'numeric'}).format(days[6].d)}` : `${todayISO(days[0].d)} → ${todayISO(days[6].d)}`;
  $('#weekChart').innerHTML = days.map(x=>`<div class="wc-col ${x.today?'today':''}"><div class="wc-bar" style="height:${x.n ? Math.max(6,x.n/max*100) : 0}%" title="${S.settings.lang==='fa' ? toFaNum(todayISO(x.d))+': '+toFaNum(x.n)+' انجام شد' : todayISO(x.d)+': '+x.n+' completed'}"></div><small>${'SMTWTFS'[x.d.getDay()]}</small></div>`).join('');
  // category bars
  $('#catBars').innerHTML = CATEGORIES.map(c=>{
    const v = catConsistency(c.id,7);
    return `<div class="cat-bar-row"><span class="cb-name"><span class="cb-dot" style="background:${c.color}"></span>${esc(c.name.split(',')[0])}</span><div class="bar"><span style="width:${v}%;background:linear-gradient(90deg,${c.color},${c.color2})"></span></div><span class="cb-val">${v}%</span></div>`;
  }).join('');
  // heatmap 12 weeks
  let hm='';
  for(let i=83;i>=0;i--){ const iso=todayISO(addDays(new Date(),-i)); const n=(S.done[iso]||[]).length; const lvl=n===0?'':n===1?' l1':n===2?' l2':n===3?' l3':' l4'; hm+=`<span class="hm-cell${lvl}" title="${iso}: ${n}"></span>`; }
  $('#heatmap').innerHTML = hm;
  renderCalendar();
  // weekly review
  const insight = adaptiveInsight();
  const wkKey = todayISO().slice(0,4) + '-W' + Math.ceil(((new Date()-new Date(new Date().getFullYear(),0,1))/86400000 + new Date(new Date().getFullYear(),0,1).getDay()+1)/7);
  const weekCount = days.reduce((a,x)=>a+x.n,0);
  const catVals = CATEGORIES.map(c=>({c,v:catConsistency(c.id,7)}));
  const best = [...catVals].sort((a,b)=>b.v-a.v)[0];
  const planCats = catVals.filter(x=>S.plan.some(it=>byId(it.id)?.cat===x.c.id));
  const need = (planCats.length?planCats:catVals).sort((a,b)=>a.v-b.v)[0];
  const avg = k => { const vs=[]; for(let i=0;i<7;i++){ const v=S.checkins[todayISO(addDays(new Date(),-i))]?.[k]; if(v) vs.push(v);} return vs.length?(vs.reduce((a,b)=>a+b,0)/vs.length).toFixed(1):'—'; };
  $('#weeklyReview').innerHTML = completedCount()===0 ? `<p class="muted" style="line-height:1.6">No data yet — and that is fine. Complete your first protocol from Home and this review fills itself in. Streak, weekly chart, and heatmap run on your real completions only.</p>` : `
    <div class="review-grid">
      <div class="rg"><small>Protocols this week</small><b>${weekCount}</b></div>
      <div class="rg"><small>Consistency</small><b>${pct}%</b></div>
      <div class="rg"><small>Best area</small><b style="color:${best.c.color}">${esc(best.c.name.split(',')[0])}</b></div>
      <div class="rg"><small>Needs attention</small><b style="color:${need.c.color}">${esc(need.c.name.split(',')[0])}</b></div>
    </div>
    <p class="muted" style="font-size:13.5px;line-height:1.65">${S.settings.lang==='fa' ? `میانگین (۱ تا ۵): خواب ${toFaNum(avg('sleep'))} · انرژی ${toFaNum(avg('energy'))} · تمرکز ${toFaNum(avg('focus'))} · استرس ${toFaNum(avg('stress'))}.<br>همین برنامه را نگه دارید، کوچک‌ترش کنید، یا هفتهٔ بعد یک تغییر را امتحان کنید، تصمیم با شماست؛ داده‌ها هم مال شماست` : `Averages (1–5): Sleep ${avg('sleep')} · Energy ${avg('energy')} · Focus ${avg('focus')} · Stress ${avg('stress')}.<br>Keep this plan, shrink it, or test one change next week — your call, your data.`}</p>
    ${insight?`<div class="warn-box" style="background:rgba(22,139,255,.08);border-color:rgba(22,139,255,.3);margin-top:14px">💡 ${insight.text} ${insight.action?`<br><button class="link-btn" id="insightAction" style="margin-top:6px">${insight.actionLabel} →</button>`:''}</div>`:''}
    <p style="font-weight:800;margin:16px 0 10px">What worked this week?</p>
    <div class="constraint-row" id="feelRow">${['Morning protocols','Evening protocols','Exercise','Other'].map(f=>`<button class="chip ${(S.weeklyFeel[wkKey]||[]).includes(f)?'sel':''}" data-feel="${f}" style="${(S.weeklyFeel[wkKey]||[]).includes(f)?'background:#168BFF':''}">${f}</button>`).join('')}</div>`;
  const ia = $('#insightAction'); if(ia && insight?.action) ia.onclick = ()=>insight.action();
  $$('#feelRow [data-feel]').forEach(b=>b.onclick=()=>{
    const f=b.dataset.feel; S.weeklyFeel[wkKey]=S.weeklyFeel[wkKey]||[];
    const i=S.weeklyFeel[wkKey].indexOf(f);
    if(i>=0) S.weeklyFeel[wkKey].splice(i,1); else S.weeklyFeel[wkKey].push(f);
    save(); b.classList.toggle('sel', S.weeklyFeel[wkKey].includes(f)); b.style.background = S.weeklyFeel[wkKey].includes(f) ? '#168BFF' : '';
  });
  // experiments
  $('#expList').innerHTML = S.experiments.length ? S.experiments.map((e,i)=>{
    const p = byId(e.pid); const day = Math.min(e.days, Math.floor((new Date()-parseISO(e.start))/86400000)+1);
    const doneN = Object.entries(S.done).filter(([d])=>d>=e.start).flatMap(([,a])=>a).filter(id=>id===e.pid).length;
    const beforeEnd = todayISO(addDays(parseISO(e.start),-1));
    const duringSleep = avgCheckinBetween('sleep', e.start, todayISO());
    const beforeSleep = avgCheckinBetween('sleep', todayISO(addDays(parseISO(e.start),-7)), beforeEnd);
    const deltaLine = (duringSleep!==null && beforeSleep!==null) ? `<p class="muted small-text" style="margin-top:6px">Sleep avg during test: <b style="color:var(--text)">${duringSleep}/5</b> (baseline ${beforeSleep}/5)</p>` : '';
    return `<div class="exp-card" data-exp-open="${i}" style="cursor:pointer"><div class="exp-head"><strong>${esc(p?.title||e.pid)}</strong><span class="exp-status">${S.settings.lang==='fa' ? (day>=e.days?'کامل شد':'در مسیر') : (day>=e.days?'COMPLETE':'ON TRACK')}</span></div>
      <div class="bar" style="margin-bottom:10px"><span style="width:${day/e.days*100}%"></span></div>
      <p class="muted small-text">${S.settings.lang==='fa' ? `روز ${toFaNum(day)} از ${toFaNum(e.days)} · انجام‌شده ${toFaNum(doneN)} بار · <button class="link-btn" data-exp-del="${i}">حذف</button>` : `Day ${day} / ${e.days} · completed ${doneN}× · <button class="link-btn" data-exp-del="${i}">remove</button>`}</p>
      ${deltaLine}
      <p class="muted small-text" style="margin-top:6px">${S.settings.lang==='fa' ? 'مشاهدهٔ شخصی است، نه اثبات علت و معلول، برای جزئیات ضربه بزنید' : 'Personal observation — not proof of causation. Tap for details.'}</p></div>`;
  }).join('') : `<div class="card"><p class="muted" style="line-height:1.6">No active experiments. Pick one protocol, change one thing, watch what happens for 14 days.</p></div>`;
  $$('#expList [data-exp-open]').forEach(card=>card.onclick=(ev)=>{
    if(ev.target.closest('[data-exp-del]')) return;
    const e = S.experiments[Number(card.dataset.expOpen)]; if(!e) return;
    const p = byId(e.pid); if(!p) return;
    const beforeEnd = todayISO(addDays(parseISO(e.start),-1));
    const fa = S.settings.lang==='fa';
    const fn = v => fa ? toFaNum(v) : v;
    const kLabel = {sleep:fa?'خواب':'Sleep', energy:fa?'انرژی':'Energy', focus:fa?'تمرکز':'Focus', stress:fa?'استرس':'Stress'};
    const rows = ['sleep','energy','focus','stress'].map(k=>{
      const b = avgCheckinBetween(k, todayISO(addDays(parseISO(e.start),-7)), beforeEnd);
      const d2 = avgCheckinBetween(k, e.start, todayISO());
      return `<div class="ps-row"><span>${kLabel[k]}</span><b>${b===null?'—':fn(b)+'/5'} · ${d2===null?'—':fn(d2)+'/5'}</b></div>`;
    }).join('');
    openSheet(`${sheetHead(fa?'آزمایش: '+esc(p.title):'Experiment: '+esc(p.title), fa?'یک هفتهٔ پایه، سپس دورهٔ آزمایش؛ بر اساس ثبت‌های روزانهٔ خودتان':'Baseline week → test period, from your own daily check-ins.')}
      <div class="plan-summary">
        <div class="ps-row"><span>${fa?'شروع':'Started'}</span><b>${fn(e.start)}</b></div>
        <div class="ps-row"><span>${fa?'مدت':'Length'}</span><b>${fa?toFaNum(e.days)+' روز':e.days+' days'}</b></div>
        <div class="ps-row"><span>${fa?'تغییر یک چیز':'Change one thing'}</span><b>${esc(faTitle(p.title))}</b></div>
      </div>
      <h4 style="margin:16px 0 10px">${fa?'پیش از آزمایش و در طول آزمایش (۱ تا ۵)':'Baseline → During test (1–5)'}</h4>
      <div class="plan-summary">${rows}</div>
      <p class="muted small-text">${fa ? 'مشاهدهٔ شخصی است، نه اثبات علت و معلول، تا جای ممکن بقیهٔ متغیرها را ثابت نگه دارید' : 'Personal observation — not proof of causation. Keep other variables as stable as practical.'}</p>
      <button class="btn-primary" data-close>${fa?'بستن':'Close'}</button>`);
  });
  $$('#expList [data-exp-del]').forEach(b=>b.onclick=()=>{ S.experiments.splice(Number(b.dataset.expDel),1); save(); renderProgress(); });
  // history
  const hist = Object.entries(S.done).flatMap(([d,arr])=>arr.map(id=>({d,id}))).sort((a,b)=>b.d.localeCompare(a.d)).slice(0,14);
  $('#historyList').innerHTML = hist.length ? hist.map(h=>{ const p=byId(h.id); return p?`<div class="hist-item"><span class="h-date">${h.d.slice(5)}</span><span class="h-name">${esc(p.title)}</span><span class="proto-check">${icon('check')}</span></div>`:''; }).join('')
    : `<p class="muted">No completions logged yet. Finish your first protocol from Home.</p>`;
}
let calCursor = new Date();
function renderCalendarGregorian(){
  const y = calCursor.getFullYear(), m = calCursor.getMonth();
  $('#calLabel').textContent = calCursor.toLocaleString(S.settings.lang==='fa'?'fa-IR':'en', {month:'long', year:'numeric'});
  const first = new Date(y,m,1); const startDow = (first.getDay()+6)%7;
  const dim = new Date(y,m+1,0).getDate();
  let html = ['M','T','W','T','F','S','S'].map(d=>`<span class="cal-dow">${d}</span>`).join('');
  for(let i=0;i<startDow;i++) html += '<span></span>';
  for(let d=1; d<=dim; d++){
    const iso = todayISO(new Date(y,m,d)); const n = (S.done[iso]||[]).length;
    html += `<button class="cal-day ${n?'has':''} ${iso===todayISO()?'today':''}" data-cal="${iso}">${d}${n?'<span class="cal-dot"></span>':''}</button>`;
  }
  $('#calGrid').innerHTML = html;
  $$('#calGrid [data-cal]').forEach(b=>b.onclick=()=>{
    $$('#calGrid .cal-day').forEach(x=>x.classList.toggle('sel',x===b));
    const iso = b.dataset.cal; const arr = S.done[iso]||[];
    $('#calDayDetail').innerHTML = `<b style="color:var(--text)">${iso}</b> — ${arr.length? arr.map(id=>`${icon('check')} ${esc(faTitle(byId(id)?.title||id))}`).join('<br>') : (S.settings.lang==='fa'?'هیچ پروتکلی برای این روز ثبت نشده است':'No protocols logged this day.')}`;
  });
  $('#calDayDetail').innerHTML = `<span class="muted">Tap a day to see what was completed.</span>`;
}
const CAL_FA_DOW = ['ش','ی','د','س','چ','پ','ج'];
const jalParts = d => { const p = new Intl.DateTimeFormat('en-u-ca-persian', {year:'numeric', month:'numeric', day:'numeric'}).formatToParts(d); const g = t => +p.find(x=>x.type===t).value; return {y:g('year'), m:g('month'), d:g('day')}; };
function renderCalendar(){
  if(S.settings.lang!=='fa') return renderCalendarGregorian();
  const F = o => new Intl.DateTimeFormat('fa-IR-u-ca-persian', o);
  let first = new Date(calCursor.getFullYear(), calCursor.getMonth(), calCursor.getDate());
  for(let guard=0; jalParts(first).d!==1 && guard<40; guard++) first = addDays(first,-1);
  const monthNo = jalParts(first).m;
  $('#calLabel').textContent = F({month:'long', year:'numeric'}).format(first);
  const startDow = (first.getDay()+1)%7;
  let html = CAL_FA_DOW.map(d=>`<span class="cal-dow">${d}</span>`).join('');
  for(let i=0;i<startDow;i++) html += '<span></span>';
  for(let day=new Date(first); jalParts(day).m===monthNo; day=addDays(day,1)){
    const iso = todayISO(day); const n = (S.done[iso]||[]).length;
    html += `<button class="cal-day ${n?'has':''} ${iso===todayISO()?'today':''}" data-cal="${iso}">${toFaNum(jalParts(day).d)}${n?'<span class="cal-dot"></span>':''}</button>`;
  }
  $('#calGrid').innerHTML = html;
  $$('#calGrid [data-cal]').forEach(b=>b.onclick=()=>{
    $$('#calGrid .cal-day').forEach(x=>x.classList.toggle('sel',x===b));
    const [y,mo,dd] = b.dataset.cal.split('-').map(Number);
    const when = F({weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(new Date(y,mo-1,dd));
    const arr = S.done[b.dataset.cal]||[];
    $('#calDayDetail').innerHTML = `<b style="color:var(--text)">${when}</b><br>` + (arr.length ? arr.map(id=>`${icon('check')} ${esc(faTitle(byId(id)?.title||id))}`).join('<br>') : 'برای این روز پروتکلی ثبت نشده است');
  });
  $('#calDayDetail').innerHTML = `<span class="muted">روزی را انتخاب کنید تا پروتکل‌های انجام‌شده‌اش را ببینید</span>`;
}
function openExperimentSheet(pidPreset){
  openSheet(`${sheetHead('Test this protocol','Change one thing. Keep the rest stable. Baseline first, then the test.')}
    <label class="field-label">Protocol</label>
    <div class="pick-list" id="expPick" style="max-height:30vh">${PROTOCOLS.map(p=>`<button class="pick-item ${p.id===pidPreset?'sel':''}" data-exp-pick="${p.id}"><span class="today-ic" style="${thumbStyle(p)};width:36px;height:36px">${thumbIcon(p)}</span><span>${esc(p.title)}</span><span class="pk-check">${icon('check')}</span></button>`).join('')}</div>
    <label class="field-label">Test length</label>
    <div class="seg-row" id="expDays">${[7,14,21].map(v=>`<button data-v="${v}" class="${v===14?'sel':''}">${S.settings.lang==='fa'?toFaNum(v)+' روز':v+' days'}</button>`).join('')}</div>
    <div class="warn-box" style="background:rgba(62,207,142,.08);border-color:rgba(62,207,142,.3)">${S.settings.lang==='fa'?'برچسب نتیجه، همیشه: <b>مشاهدهٔ شخصی است، نه اثبات علت و معلول</b>':'Result label, always: <b>Personal observation — not proof of causation.</b>'}</div>
    <button class="btn-primary" id="expStart">${S.settings.lang==='fa'?'شروع آزمایش':'Start Experiment'}</button>`);
  let pid = pidPreset || 'sleep-1', days = 14;
  $$('#expPick [data-exp-pick]').forEach(b=>b.onclick=()=>{ pid=b.dataset.expPick; $$('#expPick [data-exp-pick]').forEach(x=>x.classList.toggle('sel',x===b)); });
  $$('#expDays button').forEach(b=>b.onclick=()=>{ days=Number(b.dataset.v); $$('#expDays button').forEach(x=>x.classList.toggle('sel',x===b)); });
  $('#expStart').onclick = ()=>{
    S.experiments.push({ pid, start:todayISO(), days }); save(); closeSheet();
    toast(S.settings.lang==='fa' ? `آزمایش ${toFaNum(days)} روزه شروع شد: ${faTitle(byId(pid).title)}` : `${days}-day test started: ${byId(pid).title}`); showView('progress');
  };
}
$('#newExpBtn')?.addEventListener('click', ()=>openExperimentSheet());
$('#menuExperiments')?.addEventListener('click', ()=>{ showView('progress'); });

/* ---------------- ME ---------------- */
const I18N = { en:{home:'Home',library:'Library',plan:'My Plan',progress:'Progress',me:'Me'},
               fa:{home:'خانه',library:'مجموعه',plan:'برنامه من',progress:'پیشرفت',me:'من'} };
function setDocLang(lang){
  document.documentElement.lang = lang;
  const metaDesc = document.querySelector('meta[name="description"]');
  if(metaDesc) metaDesc.setAttribute('content', lang==='fa' ? 'برنامهٔ ۴۶ پروتکل در ۷ بخش را بسازید، پیگیری کنید و مرور کنید' : 'Plan, track, and review 46 protocols in 7 sections.');
}
function applyLang(lang, silent){
  if(LOCKED_LANG) lang = LOCKED_LANG;
  S.settings.lang = lang; save();
  document.documentElement.dataset.lang = lang;
  setDocLang(lang);
  document.documentElement.dir = lang==='fa' ? 'rtl' : 'ltr';
  $$('#tabbar [data-i18n]').forEach(el=>{ el.textContent = I18N[lang][el.dataset.i18n] || el.textContent; });
  $$('#setLang button').forEach(b=>b.classList.toggle('sel', b.dataset.v===lang));
  translateTextNodes(lang);
  renderHome(); renderLibrary();
  if(!silent) toast(lang==='fa' ? 'زبان برنامه: فارسی' : 'Interface language: English');
}
function applyAppearance(v){
  S.settings.appearance = v; save();
  const dark = v==='dark' ? true : v==='light' ? false : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('#setDark').classList.toggle('on', dark);
  $('#setDark').setAttribute('aria-checked', dark);
  $$('#setAppearance button').forEach(b=>b.classList.toggle('sel', b.dataset.v===v));
}
function renderMe(){
  $('#meAvatar').textContent = (S.name||'').trim() ? S.name.trim()[0].toUpperCase() : '•';
  const ni = $('#meName'); if(document.activeElement!==ni) ni.value = S.name;
  const goalLabels = S.goals.map(g=>GOALS.find(x=>x.id===g)?.label||g).join(' · ');
  $('#meMeta').innerHTML = S.settings.lang==='fa'
    ? `اهداف: ${esc(S.goals.map(g=>faTitle(GOALS.find(x=>x.id===g)?.label||g)).join(' · '))}<br>بیدار شدن ${toFaNum(S.wake)} · ${toFaNum(S.dailyCount||3)} پروتکل در روز · ${esc(faTitle(S.exp))}`
    : `Goals: ${esc(goalLabels)}<br>Wake ${S.wake} · ${S.dailyCount||3} protocols/day · ${esc(S.exp)}`;
  $('#setNotif').classList.toggle('on', !!S.settings.notif);
  $$('#setLang button').forEach(b=>b.classList.toggle('sel', b.dataset.v===S.settings.lang));
  $$('#setUnits button').forEach(b=>{ b.classList.toggle('sel', b.dataset.v===(S.settings.units||'metric')); b.hidden = S.settings.lang==='fa' && b.dataset.v==='imperial'; });
  $$('#setAppearance button').forEach(b=>b.classList.toggle('sel', b.dataset.v===S.settings.appearance));
}
$('#meName')?.addEventListener('change', e=>{ S.name = e.target.value.trim(); save(); renderMe(); renderHome(); toast('Name saved'); });
/* Reminders: each planned protocol gets one reminder at its planned time, naming the first real step.
   The app has no server, so reminders are sent while the app is open in the browser. */
function reminderText(item){
  const p = byId(item.id); if(!p) return null;
  const first = p.steps[0] || [p.title, p.summary];
  /* Title: the protocol. Body: the time and the first action the person has to take. */
  return { title: p.title, body: `${item.time} · ${first[0]}`, id: p.id };
}
function checkReminders(){
  if(!S || !S.settings?.notif || !S.plan?.length) return;
  if(!('Notification' in window) || Notification.permission !== 'granted') return;
  const now = new Date(), nowMin = now.getHours()*60 + now.getMinutes();
  const today = todayISO(now);
  S.notified = S.notified || {};
  if(!S.notified[today]) S.notified = { [today]: {} };
  const done = todayDone();
  S.plan.forEach(item=>{
    if(done.includes(item.id) || S.notified[today][item.id]) return;
    if(minsOf(item.time) > nowMin) return;
    const r = reminderText(item); if(!r) return;
    S.notified[today][item.id] = true; save();
    try{ new Notification(r.title, { body: r.body, tag: `plan-${r.id}` }); }catch(e){}
    toast(`${r.title} — ${r.body.slice(0,60)}`);
  });
}
setInterval(checkReminders, 60000);
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) checkReminders(); });
// Home clock: greeting, time-of-day tint and day rhythm follow the device clock while the app stays open.
let lastClockKey = '';
function refreshClockUI(force){
  const now = new Date();
  const key = `${now.getHours()}:${now.getMinutes()}`;
  if(!force && key===lastClockKey) return;
  lastClockKey = key;
  if(!S || !S.onboarded) return;
  renderHome(); renderDayRing();
}
setInterval(()=>refreshClockUI(false), 60000);
document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) refreshClockUI(true); });
$('#setNotif')?.addEventListener('click', async ()=>{
  S.settings.notif = !S.settings.notif; save(); renderMe();
  if(!S.settings.notif){ toast('Reminders off'); return; }
  if(!('Notification' in window)){ toast('This browser does not support reminders. Plan times still show in My Plan.'); return; }
  try{
    const perm = await Notification.requestPermission();
    if(perm==='granted'){
      const next = S.plan.map(x=>({x, m:minsOf(x.time)})).sort((a,b)=>a.m-b.m).map(o=>o.x)[0];
      const r = next ? reminderText(next) : null;
      new Notification('Protocols', { body: r ? `Reminders on. Next at ${next.time}: ${r.title}` : 'Reminders on. Add protocols to My Plan to get reminders.' });
      toast('Reminders on');
      checkReminders();
    } else toast('Browser notifications are blocked. Reminders still show in the bell panel while the app is open.');
  }catch(e){ toast('Reminders on (in-app only)'); }
});
$('#setDark')?.addEventListener('click', ()=>applyAppearance(document.documentElement.dataset.theme==='dark'?'light':'dark'));
$$('#setAppearance button').forEach(b=>b.addEventListener('click', ()=>{ applyAppearance(b.dataset.v); renderMe(); }));
$$('#setLang button').forEach(b=>b.addEventListener('click', ()=>applyLang(b.dataset.v)));
$$('#setUnits button').forEach(b=>b.addEventListener('click', ()=>{ S.settings.units=b.dataset.v; save(); renderMe(); renderHome(); toast(b.dataset.v==='imperial'?'Units: Imperial (lb / fl oz)':'Units: Metric (kg / L)'); }));
$('#meEditGoals')?.addEventListener('click', ()=>{
  openSheet(`${sheetHead('Your goals','Choose up to three. Your plan builds around them.')}
    <div class="goal-grid" id="meGoalGrid">${GOALS.map(g=>`<button class="goal-card ${S.goals.includes(g.id)?'sel':''}" data-goal="${g.id}"><span class="g-ic" style="background:${g.color}">${icon(g.icon)}</span>${g.label}</button>`).join('')}</div>
    <button class="btn-primary" id="meGoalSave">Save Goals</button>
    <button class="btn-ghost" id="meGoalBuild" style="width:100%;margin-top:10px">Rebuild My Plan →</button>`);
  const sel = new Set(S.goals);
  $$('#meGoalGrid [data-goal]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.goal;
    if(sel.has(id)) sel.delete(id); else { if(sel.size>=3){ toast('Up to three goals'); return; } sel.add(id); }
    b.classList.toggle('sel', sel.has(id));
  });
  $('#meGoalSave').onclick = ()=>{ if(sel.size){ S.goals=[...sel]; save(); } closeSheet(); renderMe(); toast('Goals saved'); };
  $('#meGoalBuild').onclick = ()=>{ closeSheet(); openBuildPlanSheet(); };
});
$('#menuSaved')?.addEventListener('click', ()=>{ libTab='fav'; $$('#libTabs button').forEach(x=>x.classList.toggle('sel',x.dataset.tab==='fav')); showView('library'); });
$('#tabbar [data-tab="library"]')?.addEventListener('click', ()=>{ if(libTab!=='all'){ libTab='all'; $$('#libTabs button').forEach(x=>x.classList.toggle('sel',x.dataset.tab==='all')); renderLibrary(); } });
$('#menuJournal')?.addEventListener('click', openJournalSheet);
function openJournalSheet(){
  openSheet(`${sheetHead('Expressive Writing','Private by design — entries never leave this device. 15–20 min, honest, unedited.')}
    <textarea class="journal" id="journalText" placeholder="What's on your mind?"></textarea>
    <div style="display:flex;gap:10px;margin-top:14px;align-items:center">
      <span class="muted" id="journalTimer" style="font-weight:800;font-variant-numeric:tabular-nums">15:00</span>
      <button class="btn-ghost small-btn" id="journalTimerBtn">Start timer</button>
    </div>
    <button class="btn-primary" id="journalSave">Save entry</button>
    <button class="btn-ghost" id="journalDelete" style="width:100%;margin-top:10px">Discard text</button>
    ${S.journal.length?`<p class="muted small-text" style="margin-top:16px">${S.journal.length} saved entr${S.journal.length>1?'ies':'y'} · last: ${S.journal[S.journal.length-1].date}</p>`:''}`);
  let sec = 15*60, int = null;
  $('#journalTimerBtn').onclick = ()=>{
    if(int){ clearInterval(int); int=null; $('#journalTimerBtn').textContent=faTitle('Start timer'); return; }
    $('#journalTimerBtn').textContent=faTitle('Pause');
    int = setInterval(()=>{ sec--; $('#journalTimer').textContent = fmtClock(sec); if(sec<=0){ clearInterval(int); int=null; toast('Writing time complete'); } },1000);
  };
  $('#journalSave').onclick = ()=>{
    const text = $('#journalText').value.trim(); if(!text){ toast('Write something first'); return; }
    S.journal.push({date:todayISO(), text}); save(); closeSheet(); toast('Entry saved privately');
  };
  $('#journalDelete').onclick = ()=>{ $('#journalText').value=''; toast('Discarded'); };
}
/* Legal and about sheets: written in Persian for the Persian edition, English otherwise. */
const isFaUI = () => S.settings.lang === 'fa';
$('#menuPrivacy')?.addEventListener('click', ()=>{
  if(isFaUI()){
    openSheet(`${sheetHead('حریم خصوصی و داده‌ها','')}
    <p class="sheet-sub">برنامه، انجام‌ها، ثبت‌های روزانه، یادداشت‌ها، دفترچه و گزارش تمرین‌ها فقط در همین مرورگر ذخیره می‌شوند و برنامه خودکار آن‌ها را به سرور نمی‌فرستد</p>
    <p class="sheet-sub">گفتگو فعلاً روی همین دستگاه ذخیره می‌شود و کاربر دیگری آن را نمی‌بیند؛ وقتی سرور گفتگو راه‌اندازی شود، هر چیزی که منتشر کنید برای سایر کاربران قابل‌مشاهده خواهد بود</p>
    <p class="sheet-sub">پیوند اشتراک‌گذاری برنامه فقط شناسهٔ پروتکل‌ها و زمان‌ها را دارد و هر کسی که آن را دریافت کند می‌تواند آن را ببیند</p>
    <p class="sheet-sub">کنترل با شماست: <b style="color:var(--text)">پاک کردن داده‌های پیشرفت</b> تاریخچه و دفترچه را پاک می‌کند؛ <b style="color:var(--text)">حذف همه داده‌های من</b> همه‌چیز از جمله نمایه و برنامه را پاک می‌کند</p>
    <button class="btn-primary" data-close>بستن</button>`);
    return;
  }
  openSheet(`${sheetHead('Privacy & Data','')}
    <p class="sheet-sub">Your plan, completions, check-ins, notes, journal and workout log are stored in this browser (localStorage). The app does not automatically upload them. Community is available in the Persian edition only and is stored on this device for now. A plan link contains protocol IDs and times and can be read by anyone you share it with.</p>
    <p class="sheet-sub">You control it: <b style="color:var(--text)">Clear Progress Data</b> removes history and journal; <b style="color:var(--text)">Delete All My Data</b> removes everything including your profile and plan. Clearing browser site data does the same.</p>
    <button class="btn-primary" data-close>Close</button>`);
});
$('#menuTerms')?.addEventListener('click', ()=>{
  if(isFaUI()){
    openSheet(`${sheetHead('شرایط استفاده','')}
    <p class="sheet-sub">پروتکل‌ها ابزاری برای ثبت و پیگیری شخصی است؛ خلاصه‌های پروتکل‌ها بازنویسی اصلی‌ای هستند که برای این برنامه نوشته شده‌اند</p>
    <p class="sheet-sub">برنامه «همان‌طور که هست» و بدون ضمانت ارائه می‌شود و مشاورهٔ پزشکی، تشخیص یا درمان ارائه نمی‌دهد</p>
    <p class="sheet-sub">برای مکمل‌ها و داروهای خواب تجویزی، پیش از شروع با پزشک مشورت کنید؛ خلاصه‌ها جایگزین مراقبت حرفه‌ای نیستند</p>
    <p class="sheet-sub">امکانات و محتوا ممکن است تغییر کنند؛ داده‌های روی دستگاه شما متعلق به خودتان است و هر زمان می‌توانید آن‌ها را پاک کنید</p>
    <button class="btn-primary" data-close>متوجه شدم</button>`);
    return;
  }
  openSheet(`${sheetHead('Terms of Service','')}
    <p class="sheet-sub">Protocols is a self-tracking tool. Protocol summaries are original paraphrases written for this app.</p>
    <p class="sheet-sub">The app is provided “as is” without warranties. It does not provide medical advice, diagnosis, or treatment. For supplements and prescription sleep aids, consult a physician before you start. Protocol summaries are not a substitute for professional care. Features and content may change; your on-device data is yours to delete at any time.</p>
    <button class="btn-primary" data-close>I understand</button>`);
});
$('#menuAbout')?.addEventListener('click', ()=>{
  const fd = (v)=> isFaUI() ? toFaNum(v) : String(v);
  const n = fd(PROTOCOLS.length), sec = fd(7);
  if(isFaUI()){
    openSheet(`${sheetHead('درباره پروتکل‌ها','برنامه‌ریزی، پیگیری و مرور پروتکل‌هایتان')}
    <p class="sheet-sub">ابزاری برای برنامه‌ریزی، پیگیری و مرور ${n} پروتکل در ${sec} بخش</p>
    <div class="plan-summary">
      <div class="ps-row"><span>پروتکل‌ها</span><b>${n} در ${sec} بخش</b></div>
      <div class="ps-row"><span>داده‌ها</span><b>فقط روی همین دستگاه</b></div>
    </div>
    <button class="btn-primary" data-close>بستن</button>`);
    return;
  }
  openSheet(`${sheetHead('About Protocols','Plan, track, and review your protocols')}
    <p class="sheet-sub">A tool for planning, tracking, and reviewing ${n} protocols in ${sec} sections.</p>
    <div class="plan-summary">
      <div class="ps-row"><span>Protocols</span><b>${n} in ${sec} sections</b></div>
      <div class="ps-row"><span>Data</span><b>On this device only</b></div>
    </div>
    <button class="btn-primary" data-close>Close</button>`);
});
$('#menuDisclaimer')?.addEventListener('click', ()=>{
  if(isFaUI()){
    openSheet(`${sheetHead('سلب مسئولیت پزشکی','')}
    <p class="sheet-sub">این برنامه اطلاعات آموزشی دربارهٔ عادت‌های روزانهٔ مبتنی بر علم ارائه می‌دهد؛ <b style="color:var(--text)">این توصیهٔ پزشکی نیست</b>، هیچ بیماری‌ای را تشخیص یا درمان نمی‌کند و جایگزین مراقبت متخصص سلامت نیست</p>
    <p class="sheet-sub">مکمل‌ها و داروهای خواب تجویزی: پیش از شروع، توقف یا تغییر آن‌ها با پزشک مشورت کنید و بررسی کنید که مکملی با داروی دیگری که مصرف می‌کنید تداخل نداشته باشد</p>
    <p class="sheet-sub">سرمادرمانی: بیش از زمانی که پروتکل توضیح می‌دهد در آب سرد نمانید و پس از تمرین مقاومتی حداقل شش ساعت صبر کنید</p>
    <button class="btn-primary" data-close>متوجه شدم</button>`);
    return;
  }
  openSheet(`${sheetHead('Medical disclaimer','')}
    <p class="sheet-sub">This app provides educational information about science-informed daily practices. It is <b style="color:var(--text)">not medical advice</b>, does not diagnose or treat any condition, and does not replace care from a qualified healthcare professional.</p>
    <p class="sheet-sub">Supplements and prescription sleep aids: consult a physician before you start, stop, or change them. Check that a supplement does not interfere with any medication you take. Cold exposure: do not stay in cold water longer than the protocol describes, and wait at least six hours after resistance training before cold exposure.</p>
    <button class="btn-primary" data-close>I understand</button>`);
});
$('#menuResetDemo')?.addEventListener('click', ()=>{
  openSheet(`${sheetHead('Clear progress data?','This permanently clears completions, check-ins, hydration, food and workout logs, steps, focus ratings, weekly feedback, experiments, and journal entries on this device. Your profile, plan, notes, and favorites stay.')}
    <button class="btn-primary" id="resetDemoConfirm" style="background:linear-gradient(135deg,#E5484D,#FF6B6B)">Clear progress data</button>
    <button class="btn-ghost" data-close style="width:100%;margin-top:10px">Cancel</button>`);
  $('#resetDemoConfirm').onclick = ()=>{ S.done={}; S.checkins={}; S.water={}; S.food={}; S.workout={}; S.steps={}; S.focusLog=[]; S.weeklyFeel={}; S.sleepCheck=null; S.experiments=[]; S.journal=[]; S.demo=false; save(); closeSheet(); renderAll(); toast('Progress data cleared'); };
});
$('#menuResetAll')?.addEventListener('click', ()=>{
  openSheet(`${sheetHead('Delete everything?','Your profile, plan, favorites, notes, and all history will be permanently removed from this device.')}
    <button class="btn-primary" id="resetAllConfirm" style="background:linear-gradient(135deg,#E5484D,#FF6B6B)">Delete all my data</button>
    <button class="btn-ghost" data-close style="width:100%;margin-top:10px">Cancel</button>`);
  $('#resetAllConfirm').onclick = ()=>{ localStorage.removeItem(KEY); location.reload(); };
});


/* ---------------- Ask the Protocols (source-aware, offline) ---------------- */
function askKnowledgeBase(q){
  const query = q.trim().toLowerCase();
  if(!query) return null;
  const hits = searchProtocols(query);
  const top = hits[0];
  const strong = top && (top.title.toLowerCase().includes(query.split(/\s+/)[0]) || INTENT.some(x=>x.k.some(k=>query.includes(k))) || query.split(/\s+/).filter(w=>w.length>3).some(w=>`${top.title} ${top.summary}`.toLowerCase().includes(w)));
  if(!top || !strong) return null;
  return { top, others: hits.slice(1,3) };
}
function openAskAI(){
  const fa = S.settings.lang==='fa';
  const tr = s => (fa ? (FA_ALL[s] || s) : s);
  const L = fa ? {why:'چرا:', how:'چگونه:', safety:'ایمنی:', based:'مبنا:', also:'مرتبط هم هست:', ask:'بپرسید', none:'هیچ پروتکلی در این برنامه به این پرسش پاسخ نمی‌دهد، موضوعی مثل خواب، نور، کافئین، تنفس، تمرکز، ورزش یا تغذیه را امتحان کنید', disc:'صرفاً راهنمای آموزشی است، نه توصیهٔ پزشکی یا تشخیص، برای تصمیم‌های شخصی با یک متخصص صلاحیت‌دار مشورت کنید', ph:'سؤالتان را بپرسید… مثلاً چرا نور صبح؟'}
    : {why:'Why:', how:'How:', safety:'Safety:', based:'Based on:', also:'Also relevant:', ask:'Ask', none:'No protocol in this app answers that question. Try a topic such as sleep, light, caffeine, breathing, focus, exercise, or nutrition.', disc:'Educational guidance only — not medical advice, not a diagnosis. For personal decisions, consult a qualified professional.', ph:'Ask a question… e.g. Why morning light?'};
  const SUG = [['Why does morning light work?','چرا نور صبح مؤثر است؟'],['What should I do when stressed right now?','وقتی همین الان استرس دارم چه کار کنم؟'],['When should I stop caffeine for sleep?','برای خواب، کی باید کافئین را کنار بگذارم؟'],['Is cold exposure safe for me?','قرار گرفتن در سرما برای من بی‌خطر است؟'],['What if I miss a day?','اگر یک روز را از دست بدهم چه؟']];
  openSheet(`${sheetHead(fa?'از پروتکل‌ها بپرسید':'Ask the Protocols', fa?'پاسخ‌ها فقط از پروتکل‌های همین برنامه می‌آیند، صرفاً راهنمای آموزشی است، نه تشخیص':'Answers come only from the protocols in this app. Educational guidance only, never a diagnosis.')}
    <div class="search-wrap"><span class="search-ic">${icon('search')}</span><input id="askInput" placeholder="${esc(L.ph)}"></div>
    <div class="ask-suggest">
      ${SUG.map(([en,f])=>{ const q = fa?f:en; return `<button class="chip" data-ask-suggest="${esc(en)}">${esc(q)}</button>`; }).join('')}
    </div>
    <div id="askAnswer"></div>
    <button class="btn-primary" id="askBtn">${L.ask}</button>`);
  const run = (q)=>{
    const hit = askKnowledgeBase(q);
    const box = $('#askAnswer'); if(!box) return;
    if(!hit){
      box.innerHTML = `<div class="ask-answer">${esc(L.none)}<br><br><b>${esc(L.based)}</b> ${fa?'هیچ پروتکل مطابقی نیست':'no matching protocol.'}</div>`;
      return;
    }
    const p = hit.top;
    const sensitive = p.id==='sleep-14' || /(safe|dose|supplement|cold|pregnancy|medication|heart|blood pressure|سرما|مکمل|دارو|بی‌خطر)/i.test(q);
    const protoName = fa ? `پروتکل «${tr(p.title)}»` : `Protocol “${p.title}”`;
    box.innerHTML = `<div class="ask-answer">
      <b>${esc(tr(p.title))}</b> (${esc(tr(catOf(p).name))}) — ${esc(tr(p.summary))}<br><br>
      <b>${L.why}</b> ${esc(tr(p.why))}<br><br>
      <b>${L.how}</b> ${p.steps.slice(0,2).map((st,i)=>`${i+1}. ${esc(tr(st[0]))}`).join(fa?'، ':' · ')}${p.steps.length>2?' …':''}<br>
      ${sensitive && p.safety ? `<br><b>${L.safety}</b> ${esc(tr(p.safety))}<br>` : ''}
      <br><b>${L.based}</b> ${esc(protoName)} ${hit.others.length?`<br>${L.also} ${hit.others.map(x=>esc(tr(x.title))).join(fa?'، ':', ')}`:''}
      <br><br><small>${esc(L.disc)}</small>
    </div>`;
  };
  $('#askBtn').onclick = ()=>run($('#askInput').value);
  $('#askInput').addEventListener('keydown', e=>{ if(e.key==='Enter') run(e.target.value); });
  $$('#sheetRoot [data-ask-suggest]').forEach(b=>b.onclick=()=>{ const q = fa ? (SUG.find(x=>x[0]===b.dataset.askSuggest)||[])[1] || b.dataset.askSuggest : b.dataset.askSuggest; $('#askInput').value=q; run(q); });
}
$('#menuAskAI')?.addEventListener('click', openAskAI);


/* ---------------- Safety Profile (red-flag flags) ---------------- */
function openSafetyProfile(){
  const FLAGS = [['medication','Prescribed medication'],['injury','Recent injury']];
  openSheet(`${sheetHead('Safety Profile','Optional flags. They add a “requires review” note to the supplement, prescription sleep, and resistance or cardio training protocols. This app does not diagnose.')}
    <div class="constraint-row">${FLAGS.map(([k,label])=>`<button class="chip ${S.safetyFlags[k]?'sel':''}" data-flag="${k}">${label}</button>`).join('')}</div>
    <button class="btn-primary" id="safetySave">Save Safety Profile</button>`);
  const sel = new Set(Object.keys(S.safetyFlags).filter(k=>S.safetyFlags[k]));
  $$('#sheetRoot [data-flag]').forEach(b=>b.onclick=()=>{
    const k=b.dataset.flag;
    if(sel.has(k)){ sel.delete(k); b.classList.remove('sel'); } else { sel.add(k); b.classList.add('sel'); }
  });
  $('#safetySave').onclick = ()=>{
    S.safetyFlags = {}; sel.forEach(k=>S.safetyFlags[k]=true); save(); closeSheet(); toast('Safety profile saved');
  };
}
$('#menuSafety')?.addEventListener('click', openSafetyProfile);


/* ---------------- Full UI-chrome language layer (EN/FA) ----------------
   Translates interface chrome (labels, buttons, headings) via a text-node
   dictionary. Protocol content itself stays in English,
   exactly like reading the original. Dynamic counters/greetings are handled
   in their renderers. */
const FA_DICT = {
  "Nothing matches — yet.":"چیزی پیدا نشد — هنوز",
  "Try “sleep”, “stress right now”, or clear a filter.":"«خواب»، «استرس همین حالا» را امتحان کنید، یا فیلتر را پاک کنید",
  "250 ml":"۲۵۰ میلی‌لیتر",
  "500 ml":"۵۰۰ میلی‌لیتر",
  "750 ml":"۷۵۰ میلی‌لیتر",
  "Educational information only — not medical advice. Consult a qualified healthcare professional when appropriate.":"فقط اطلاعات آموزشی است، نه توصیهٔ پزشکی، در صورت لزوم با یک متخصص سلامت صلاحیت‌دار مشورت کنید",
  "In My Plan":"در برنامه‌ام",
  "SLEEP":"خواب",
  "EXERCISE":"ورزش",
  "STRESS CONTROL":"کنترل استرس",
  "NUTRITION":"تغذیه",
  "LIGHT":"نور",
  "FOCUS, MOTIVATION & LEARNING":"تمرکز، انگیزه و یادگیری",
  "PERSONAL GROWTH":"رشد فردی",
  "Why":"چرا",
  "Steps":"مراحل",
  "Science":"علم",
  "Safety":"ایمنی",
  "Track":"ثبت",
  "In My Plan":"در برنامه‌ام",
  "MIN":"دقیقه",
  "View Sunlight as Soon as Possible After Waking":"هرچه زودتر پس از بیدار شدن نور خورشید را ببینید",
  "View Sunlight in the Late Afternoon":"نور خورشید را در اواخر بعدازظهر ببینید",
  "Avoid Viewing Bright Lights in the Final Hour Before Bedtime":"در ساعت پایانی قبل از خواب از دیدن نورهای شدید پرهیز کنید",
  "Find Your Ideal To-Sleep and Wake-Up Times and Strive to Adhere to Them":"زمان ایدهٔ خوابیدن و بیدار شدنتان را پیدا کنید و به آن پایبند باشید",
  "Lower Your Core Body Temperature at Night":"دمای مرکزی بدنتان را شبانه پایین بیاورید",
  "Increase Your Core Body Temperature in the Final One to Two Hours of Sleep Before You Wake Up":"دمای مرکزی بدنتان را در یک تا دو ساعت پایانی خواب، پیش از بیدار شدن، بالا ببرید",
  "Nap (Correctly) to Offset Minor Sleep Deficits":"به شکل درست چرت بزنید تا کمبودهای جزئی خواب جبران شوند",
  "Use Non-Sleep Deep Rest (NSDR) to Offset Sleep Deficits (and to Get Better at Falling and Staying Asleep at Night)":"از استراحت عمیق غیرخوابی برای جبران کمبود خواب استفاده کنید (و برای بهتر به خواب رفتن و خواب ماندن در شب)",
  "Consider Supplements to Support Sleep":"مکمل‌هایی برای حمایت از خواب را در نظر بگیرید",
  "Approach Prescription Sleep Drugs with Caution":"با داروهای خواب تجویزی با احتیاط برخورد کنید",
  "Adjust Your Caffeine Schedule to Improve Your Sleep":"برنامهٔ مصرف کافئین را تنظیم کنید تا خوابتان بهتر شود",
  "Avoid Cannabis as a Sleep Aid":"از شاهدانه به‌عنوان کمک خواب پرهیز کنید",
  "Avoid Screens Within an Hour or More Before Bedtime":"از یک ساعت یا بیشتر قبل از خواب از صفحه‌نمایش‌ها دوری کنید",
  "A Tip Sheet for Avoiding Jet Lag":"فهرست نکات برای پرهیز از جت‌لگ",
  "Walk as Much as Possible Each Day":"هر روز تا جایی که می‌توانید راه بروید",
  "Resistance Train Three Times per Week":"هفته‌ای سه بار تمرین مقاومتی انجام بدهید",
  "Do Cardiovascular Training Three Times per Week":"هفته‌ای سه بار تمرین قلبی‌عروقی انجام بدهید",
  "Incorporate Brief Mobility and Flexibility Work Two to Four Times per Week":"هفته‌ای دو تا چهار بار تمرین کوتاه تحرک و انعطاف را وارد برنامه کنید",
  "Do One to Three Physiological Sighs to Reduce Stress Fast":"یک تا سه «آه فیزیولوژیک» بکشید تا استرس سریع کم شود",
  "Use Deliberate Cold Exposure to Raise Your Stress Threshold":"از قرار گرفتن عمدی در معرض سرما برای بالا بردن آستانهٔ تحمل استرس استفاده کنید",
  "Do Non-Sleep Deep Rest (NSDR) to Buffer Against Stress":"استراحت عمیق غیرخوابی انجام بدهید تا در برابر استرس محافظتان شوید",
  "Do a Micro Meditation Immediately After Waking Up":"بلافاصله پس از بیدار شدن یک مدیتیشن کوتاه انجام بدهید",
  "Boost Your Morning Cortisol and Catecholamine Peak":"اوج کورتیزول و کاتکولامین صبحگاهی‌تان را تقویت کنید",
  "Consider Specific Supplements to Help Offset Excessive Stress":"مکمل‌های مشخصی برای کاهش استرس بیش‌ازحد را در نظر بگیرید",
  "90 Percent or More of the Food You Eat Should Be Unprocessed or Minimally Processed":"نود درصد یا بیشتر از غذایی که می‌خورید باید فرآوری‌نشده یا کم‌فرآوری‌شده باشد",
  "Stay Hydrated":"آب کافی بنوشید",
  "Eat High CP:C Ratio Protein at Each Full Meal":"در هر وعدهٔ اصلی پروتئین با نسبت بالای پروتئین به کالری بخورید",
  "Choose Fibrous Vegetables and (Some) Fruit as Your Major Sources of Carbohydrates":"سبزیجات پرفیبر و (برخی) میوه‌ها را منبع اصلی کربوهیدرات‌هایتان انتخاب کنید",
  "Consume Healthy Fats as Part of Most Meals and Snacks":"چربی‌های سالم را در بیشتر وعده‌ها و میان‌وعده‌ها مصرف کنید",
  "Consume Low-Sugar Fermented Foods":"غذاهای تخمیری کم‌قند مصرف کنید",
  "Consume Fatty Ocean Fish and/or Consider Omega-3 Supplements":"ماهی‌های چرب دریایی مصرف کنید و/یا مکمل امگا-۳ را در نظر بگیرید",
  "View Bright Light in the First Hour After Waking to (Further) Increase Your Morning Cortisol Levels":"در اولین ساعت بعد از بیدار شدن به نور شدید نگاه کنید تا سطح کورتیزول صبحگاهی‌تان (بیشتر) بالا برود",
  "View Sunlight in the Late Afternoon and/or Early Evening to Help Buffer Against Negative Effects of Artificial Light at Night":"در اواخر بعدازظهر و/یا اوایل عصر نور خورشید ببینید تا از اثرهای منفی نور مصنوعی شبانه محافظتان شوید",
  "Avoid Viewing Bright Light One Hour Before Your Bedtime":"یک ساعت پیش از خواب از دیدن نور شدید پرهیز کنید",
  "Expose Your Upper and Lower Body Skin to Sunlight During the Day":"در طول روز پوست بالاتنه و پایین‌تنه‌تان را در معرض نور خورشید قرار بدهید",
  "Expose Your Skin and Eyes to Long Wavelength Light (Red, Near-IR, and Infrared)":"پوست و چشم‌هایتان را در معرض نور با طول موج بلند (قرمز، مادون‌قرمز نزدیک و مادون‌قرمز) قرار بدهید",
  "Shift into a State of Alertness and Focus":"به حالت هوشیاری و تمرکز برسید",
  "Use Mental Contrasting to Achieve a “State of Urgency” and Reach Your Goals":"از مقایسهٔ ذهنی برای رسیدن به «حالت فوریت» و دستیابی به اهدافتان استفاده کنید",
  "Embrace Errors to Improve Your Performance":"خطاها را بپذیرید تا عملکردتان بهتر شود",
  "Prioritize Sleep the Night After a Learning Bout":"شب بعد از یک دورهٔ یادگیری، خواب را در اولویت قرار بدهید",
  "Incorporate Micro Rests into Your Learning Bouts":"استراحت‌های کوتاه را در دوره‌های یادگیری‌تان بگنجانید",
  "Increase Retention of New Skills and Information with Mental Rehearsal":"با تمرین ذهنی، ماندگاری مهارت‌ها و اطلاعات تازه را افزایش بدهید",
  "Replace Mind Wandering with Present-Tethered Awareness":"به‌جای سرگردانی ذهن، آگاهی متمرکز بر زمان حال را جایگزین کنید",
  "Apply James Hollis’s Guide to Creating Your Best Life":"راهنمای جیمز هالیس برای ساختن بهترین زندگی‌تان را به کار ببرید",
  "Resolve Inner Pain Points Through Expressive Writing":"نقاط دردناک درونی را از طریق نوشتن بیانگر حل کنید",
  "Reframe Loss to Effectively Move Through Grief":"از دست دادن را بازتعریف کنید تا به شکل مؤثری از غم عبور کنید",
  "Based on":"بر اساس",
  "by Andrew Huberman.":"نوشتهٔ اندرو هوبرمن",
  "Protocols: An Operating Manual for the Human Body":"پروتکل‌ها: دفترچهٔ راهنمای بدن انسان",
  "Build your":"برنامهٔ روزانه‌تان را","daily routine":"بسازید",
  "for the":"برای",
  "Human Body":"بدن انسان",
  "Protocols per day":"پروتکل در روز",
  "Start":"شروع",
  "CONSISTENCY":"ثبات",
  "English":"انگلیسی",
  "→ stable":"— پایدار",
  "WIND DOWN":"آرام‌سازی شب",
  "AWAKE WINDOW":"پنجرهٔ بیداری",
  "Protocols":"پروتکل‌ها",
  "No data yet — and that is fine. Complete your first protocol from Home and this review fills itself in. Streak, weekly chart, and heatmap run on your real completions only.":"هنوز داده‌ای نیست و این طبیعی است، اولین پروتکلتان را از خانه کامل کنید تا این بخش خودش پر شود، رشتهٔ روزها، نمودار هفتگی و نقشهٔ حرارتی فقط بر اساس انجام‌های واقعی شما محاسبه می‌شوند",
  "No active experiments. Pick one protocol, change one thing, watch what happens for 14 days.":"آزمایش فعالی نیست، یک پروتکل انتخاب کنید، یک چیز را تغییر بدهید و ۱۴ روز نتیجه را ببینید",
  "No completions logged yet. Finish your first protocol from Home.":"هنوز انجامی ثبت نشده، اولین پروتکلتان را از خانه تمام کنید",
  "Unchecked":"علامت برداشته شد",
  "Done — logged for today":"انجام شد — برای امروز ثبت شد",
  "Steps logged":"مراحل ثبت شد",
  "Note saved":"یادداشت ذخیره شد",
  "Removed from My Plan":"از برنامهٔ من حذف شد",
  "Added to My Plan":"به برنامهٔ من اضافه شد",
  "Copied to clipboard":"در کلیپ‌بورد کپی شد",
  "Sharing unavailable here":"اشتراک‌گذاری اینجا در دسترس نیست",
  "Step timer complete":"تایمر مرحله تمام شد",
  "Rescheduled":"زمان‌بندی دوباره تنظیم شد",
  "Removed from plan":"از برنامه حذف شد",
  "Your plan is ready":"برنامهٔ شما آماده است",
  "Check-in saved":"چک‌این ذخیره شد",
  "Plan reduced to 3 protocols":"برنامه به ۳ پروتکل کاهش یافت",
  "Name saved":"نام ذخیره شد",
  "Reminders off":"یادآورها خاموش شد",
  "This browser does not support reminders. Plan times still show in My Plan.":"این مرورگر از یادآور پشتیبانی نمی‌کند، زمان‌های برنامه همچنان در «برنامهٔ من» نشان داده می‌شود",
  "Reminders on":"یادآورها روشن شد",
  "Browser notifications are blocked. Reminders still show in the bell panel while the app is open.":"اعلان‌های مرورگر مسدود است، تا وقتی برنامه باز است، یادآورها در پنل زنگ‌دار نشان داده می‌شوند",
  "Reminders on (in-app only)":"یادآورها روشن شد (فقط داخل برنامه)",
  "Up to three goals":"حداکثر سه هدف",
  "Goals saved":"اهداف ذخیره شد",
  "Writing time complete":"زمان نوشتن تمام شد",
  "Write something first":"اول چیزی بنویسید",
  "Entry saved privately":"یادداشت به‌صورت خصوصی ذخیره شد",
  "Discarded":"کنار گذاشته شد",
  "Progress data cleared":"داده‌های پیشرفت پاک شد",
  "Safety profile saved":"پروفایل ایمنی ذخیره شد",
  "Published on this device":"روی همین دستگاه منتشر شد",
  "Resetting…":"در حال بازنشانی…",
  "Pick up to three":"حداکثر سه مورد انتخاب کنید",
  "Please enter your name":"لطفاً نامتان را وارد کنید",
  "Choose at least one goal":"حداقل یک هدف انتخاب کنید",
  "Welcome to your protocol system":"به سیستم پروتکل‌های خود خوش آمدی",
  "Plan imported":"برنامه وارد شد",
  "Shared plan received. Preview before importing.":"برنامهٔ اشتراکی دریافت شد، پیش از وارد کردن پیش‌نمایش را ببینید",
  "End this session?":"این جلسه تمام شود؟",
  "Saved to Favorites":"به علاقه‌مندی‌ها ذخیره شد",
  "Removed from Favorites":"از علاقه‌مندی‌ها حذف شد",
  "Back to protocol":"بازگشت به پروتکل",
  "Progress in this session won't be saved unless you finish the protocol.":"پیشرفت این جلسه ذخیره نمی‌شود، مگر اینکه پروتکل را تمام کنید",
  "Reschedule":"زمان‌بندی دوباره",
  "Test this protocol":"این پروتکل را امتحان کنید",
  "Medical disclaimer":"سلب مسئولیت پزشکی",
  "Clear progress data?":"داده‌های پیشرفت پاک شود؟",
  "Delete everything?":"همه‌چیز حذف شود؟",
  "Copy manually":"دستی کپی کنید",
  "Preview shared plan":"پیش‌نمایش برنامهٔ اشتراکی",
  "Today's Nutrition":"تغذیهٔ امروز",
  "Tick each nutrition protocol you followed today.":"پروتکل‌های تغذیه‌ای را که امروز رعایت کردید علامت بزنید",
  "90 percent or more of your food":"۹۰ درصد یا بیشتر از غذایتان",
  "Unprocessed or minimally processed":"فرآوری‌نشده یا کم‌فرآوری‌شده",
  "Protein at each full meal":"پروتئین در هر وعدهٔ کامل",
  "Protein sources":"منابع پروتئین",
  "Fibrous vegetables":"سبزی‌های فیبری",
  "And some fruit as your main carbohydrate":"و کمی میوه به‌عنوان منبع اصلی کربوهیدرات",
  "Healthy fats":"چربی‌های سالم",
  "With most meals and snacks":"در بیشتر وعده‌ها و میان‌وعده‌ها",
  "Stay hydrated":"آب کافی بنوشید",
  "Water through the day":"آب در طول روز",
  "Personal tests":"تست‌های شخصی",
  "INHALE":"دم",
  "SECOND SHARP INHALE":"دم دوم تند",
  "SLOW EXHALE":"بازدم آرام",
  "DONE":"تمام",
  "Logged for today.":"برای امروز ثبت شد",
  "Protocols planned for today that are not done yet.":"پروتکل‌های امروز که هنوز انجام نشده‌اند",
  "Answers come only from the protocols in this app. Educational guidance only, never a diagnosis.":"پاسخ‌ها فقط از پروتکل‌های همین اپ‌اند، فقط راهنمای آموزشی است، هرگز تشخیص نیست",
  "Seven thousand steps per day is a good goal, and ten thousand is even better.":"هفت هزار قدم در روز هدف خوبی است و ده هزار قدم حتی بهتر",
  "Four quick questions. Choose your answers to see the protocols that match them. This is not a diagnosis.":"چهار پرسش کوتاه، پاسخ‌هایتان را انتخاب کنید تا پروتکل‌های مرتبط نشان داده شوند، این تشخیص نیست",
  "Choose your protocols, plan your day, and track what you do.":"پروتکل‌هایتان را انتخاب کنید، روزتان را برنامه‌ریزی کنید و اجرایتان را ثبت کنید",
  "YOUR PLAN":"برنامهٔ شما",
  "Better living through chemistry still requires better living.":"زندگی بهتر با شیمی، همچنان به زندگی بهتر نیاز دارد",
  "Reminders":"یادآورها",
  "Your goals":"اهداف شما",
  "About Protocols":"درباره‌ی Protocols",
  "Trouble falling asleep?":"در به خواب رفتن مشکل دارید؟",
  "Waking during the night?":"شب‌ها بیدار می‌شوید؟",
  "Wake too early?":"خیلی زود بیدار می‌شوید؟",
  "Tired after waking?":"بعد از بیدار شدن خسته‌ای؟",
  "Trouble falling asleep":"مشکل در به خواب رفتن",
  "Waking during the night":"بیدار شدن در شب",
  "Waking too early":"بیدار شدن زودهنگام",
  "Tired after waking":"خستگی بعد از بیدار شدن",
  "Prescribed medication":"داروی تجویزی",
  "Recent injury":"آسیب اخیر",
  "Optional flags. They add a “requires review” note to the supplement, prescription sleep, and resistance or cardio training protocols. This app does not diagnose.":"علامت‌های اختیاری، آن‌ها یادداشت «نیاز به بازبینی» را به پروتکل‌های مکمل، داروی خواب تجویزی و تمرین مقاومتی یا هوازی اضافه می‌کنند، این اپ تشخیص نمی‌دهد",
  "Plan, track, and review your daily protocols.":"پروتکل‌های روزانه‌تان را برنامه‌ریزی، ثبت و بررسی کنید",
  "No protocol in this app answers that question. Try a topic such as sleep, light, caffeine, breathing, focus, exercise, or nutrition.":"هیچ پروتکلی در این اپ به این پرسش پاسخ نمی‌دهد، موضوعی مثل خواب، نور، کافئین، تنفس، تمرکز، ورزش یا تغذیه را امتحان کنید",
  "Home":"خانه","Library":"مجموعه","My Plan":"برنامه من","Progress":"پیشرفت","Me":"من",
  "Skip":"رد کردن","Your biology.":"زیست‌شناسی شما","Your protocols.":"پروتکل‌های شما","Your day.":"روز شما",
  "Get Started":"شروع کنید","Continue →":"ادامه ←","Continue":"ادامه",
  "Small daily protocols can create massive long-term changes.":"پروتکل‌های کوچک روزانه، تغییرات عظیم بلندمدت می‌سازند",
  "What would you like":"می‌خواهید چه چیزی","to improve?":"را بهبود بدهید؟",
  "Choose up to three. Your plan builds around them.":"تا سه مورد انتخاب کنید؛ پلن بر اساس آن‌ها ساخته می‌شود",
  "Let's build your baseline":"بگذارید پایه‌تان را بسازیم","Honest answers now make the plan yours.":"جواب‌های صادقانه، پلن را مال شما می‌کند",
  "When does your day":"روز شما کی","actually happen?":"شروع می‌شود؟",
  "Usual wake time":"ساعت معمول بیداری","Usual bedtime":"ساعت معمول خواب",
  "How much time can you commit?":"چقدر وقت می‌توانید بگذارید؟","Exercise experience":"سابقه ورزش",
  "Build My Plan":"برنامهٔ من را بسازید","Your plan is ready.":"برنامهٔ شما آماده است","Start My Day →":"روزم را شروع کنید ←",
  "Primary goal":"هدف اصلی","Daily commitment":"تعهد روزانه","Recommended protocols":"پروتکل‌های پیشنهادی",
  "Sleep":"خواب","Focus":"تمرکز","Energy":"انرژی","Performance":"عملکرد","Stress":"استرس","Learning":"یادگیری",
  "Personal Growth":"رشد شخصی","General Health":"سلامت عمومی",
  "How would you rate your sleep?":"خوابتان را چطور ارزیابی می‌کنید؟","How is your daytime energy?":"انرژی روزانه‌تان چطور است؟",
  "How is your ability to focus?":"توانایی تمرکزتان چطور است؟","How stressed do you usually feel? (5 = very)":"معمولاً چقدر استرس دارید؟ (۵ یعنی خیلی)",
  "How often do you exercise?":"هر چند وقت ورزش می‌کنید؟","Rarely":"به‌ندرت","1–2x/week":"۱–۲ بار در هفته","3–4x/week":"۳–۴ بار در هفته","5+x/week":"۵+ بار در هفته","Back":"بازگشت",
  "5 min":"۵ دقیقه","15 min":"۱۵ دقیقه","30 min":"۳۰ دقیقه","60+ min":"۶۰+ دقیقه",
  "Beginner":"مبتدی","Intermediate":"متوسط","Advanced":"پیشرفته",
  "Welcome back!":"خوش برگشتید!","Optimize your potential.":"پتانسیلتان را بهینه کنید",
  "DAILY PROTOCOL":"پروتکل روزانه","MORNING PROTOCOL":"پروتکل صبحگاهی","Start Today":"امروز شروع کنید",
  "Protocol Categories":"دسته‌بندی پروتکل‌ها","See All ›":"مشاهده همه ›","Today's Protocols":"پروتکل‌های امروز","My Plan ›":"برنامه من ›",
  "Stressed right now?":"الان استرس دارید؟","1–3 physiological sighs":"۱ تا ۳ آه فیزیولوژیک",
  "Your Biological Day":"روز بیولوژیک شما","Consistency":"ثبات","Progress ›":"پیشرفت ›",
  "Hydration":"آب‌رسانی","Water logged only, not total fluid intake. Needs vary; follow any medical fluid limit.":"فقط آب ثبت‌شده نمایش داده می‌شود، نه کل مایعات، نیاز افراد متفاوت است؛ محدودیت مایعات تجویزشده را رعایت کنید","Today's Foundation":"پایه امروز",
  "All":"همه","Favorites":"علاقه‌مندی‌ها","Completed":"کامل‌شده‌ها","Any duration":"هر مدتی",
  "Under 10 min":"کمتر از ۱۰ دقیقه","Under 20 min":"کمتر از ۲۰ دقیقه","30+ min":"۳۰+ دقیقه","Any level":"هر سطحی",
  "Organized into seven sections":"بر اساس هفت بخش","All Protocols":"همه پروتکل‌ها","Experiments":"آزمایش‌ها",
  "Exercise":"ورزش","Stress Control":"کنترل استرس","Nutrition":"تغذیه","Light":"نور",
  "Focus, Motivation & Learning":"تمرکز، انگیزه و یادگیری","Focus & Learning":"تمرکز و یادگیری",
  "Your day, in order. Drag to reorder. Doing the right things in the right sequence matters.":"روزتان به ترتیب، برای جابه‌جایی بکشید، انجام کارهای درست به ترتیب درست اهمیت دارد",
  "Daily Check-in":"چک‌این روزانه","Behavior first.":"اول رفتار",
  "Add to My Plan":"افزودن به برنامه من","Start Protocol":"شروع پروتکل","Why am I doing this?":"چرا این کار را می‌کنم؟","Test 14 days":"تست ۱۴ روزه",
  "WHY IT MATTERS":"چرا مهم است","THE PROTOCOL":"پروتکل","THE SCIENCE — TAP EACH NODE":"علم — هر گره را لمس کنید",
  "EVIDENCE":"شواهد","REFERENCES":"منابع","SAFETY / CONSIDERATIONS":"ایمنی / نکات مهم","MY TRACKING":"پیگیری من",
  "Start Timer":"شروع تایمر","Resume":"ادامه","Pause":"توقف","Skip step":"رد کردن قدم","Next Step →":"قدم بعدی ←","Finish Protocol":"پروتکل تمام شد","KEY INSIGHT":"نکته کلیدی",
  "PROTOCOL COMPLETE":"پروتکل کامل شد","Nice work.":"آفرین","Done":"تمام","View Progress":"مشاهده پیشرفت",
  "steps":"قدم","invested":"دقیقه","today":"امروز",
  "Your Progress":"پیشرفت شما","protocols today":"پروتکل امروز","min total":"دقیقه کل","completed":"تکمیل‌شده","day streak":"روز پشت سر هم",
  "This Week":"این هفته","Consistency by Area":"ثبات بر اساس حوزه","Last 12 Weeks":"۱۲ هفته اخیر",
  "Each square is one day.":"هر مربع یک روز است",
  "Calendar":"تقویم","Tap a day to see what was completed.":"یک روز را لمس کنید تا ببینید چه چیزی کامل شده است",
  "Weekly Review":"مرور هفتگی","New test":"تست جدید","History":"تاریخچه",
  "Goals":"هدف‌ها",
  "Get unlimited access to all protocols, exclusive content and more.":"دسترسی نامحدود به همه پروتکل‌ها و محتوای ویژه",
  "All Protocols Unlocked":"همه پروتکل‌ها باز است","Offline Access":"دسترسی آفلاین","Exclusive Insights":"نکته‌های ویژه","No Ads":"بدون تبلیغ",
  "Today":"امروز","Expressive Writing":"نوشتن اکسپرسیو",
  "Ask the Protocols":"از پروتکل‌ها بپرسید","Safety Profile":"پروفایل ایمنی","Saved Protocols":"پروتکل‌های ذخیره‌شده",
  "Settings":"تنظیمات","Notifications":"اعلان‌ها","Dark Mode":"حالت تاریک","Appearance":"ظاهر","Dark":"تاریک","Light Mode":"حالت روشن","System":"سیستم",
  "Language":"زبان","About":"درباره","About the App":"درباره اپ",
  "Medical Disclaimer":"سلب مسئولیت پزشکی","Clear Progress Data":"پاک کردن داده‌های پیشرفت","Delete All My Data":"حذف همه داده‌های من",
  "Start timer":"شروع تایمر","Save entry":"ذخیره نوشته","Discard text":"دور انداختن متن","Save Check-in":"ذخیره چک‌این",
  "Save Goals":"ذخیره هدف‌ها","Rebuild My Plan →":"بازسازی پلن ←","Apply Plan":"اعمال پلن","Ask":"بپرسید",
  "Show Protocols for My Answers":"نمایش پروتکل‌های پاسخ من","Save Safety Profile":"ذخیره پروفایل ایمنی","Start Experiment":"شروع آزمایش",
  "Add all to My Plan":"افزودن همه به برنامه","Start as 7-day test":"شروع به‌عنوان تست ۷ روزه",
  "Got it":"فهمیدم","Close":"بستن","I understand":"متوجه شدم","End session":"پایان جلسه","Keep going":"ادامه می‌دهم",
  "Cancel":"لغو","Clear progress data":"پاک کردن داده پیشرفت","Delete all my data":"حذف همه داده‌های من",
  "last night":"دیشب","daytime":"روزانه","ability to concentrate":"توانایی تمرکز","how stressed you felt (5 = very)":"چقدر استرس داشتید (۵ یعنی خیلی)",
  "Anything unusual today? (optional)":"امروز چیز غیرعادی‌ای بود؟ (اختیاری)",
  "Search protocols… try “sleep” or “stress right now”":"جستجوی پروتکل… مثلاً «خواب» یا «الان استرس دارم»",
  "Search protocols…":"جستجوی پروتکل…","Ask a question… e.g. Why morning light?":"سؤالتان را بپرسید… مثلاً چرا نور صبح؟",
  "What's on your mind?":"چه چیزی در ذهنتان است؟","Optional note…":"یادداشت اختیاری…",
  "Notes for next time… what worked, what got in the way.":"یادداشت برای دفعه بعد… چه چیزی جواب داد، چه چیزی مانع شد",
  "Consistency = days active in the last 7. No single “health score” — just honest signals.":"ثبات یعنی روزهای فعال در ۷ روز اخیر، هیچ «امتیاز سلامت» واحدی نیست — فقط سیگنال‌های صادقانه",
  "Your day, sequenced.":"روزتان چیده شده است",
  "Discussion":"گفتگو","Share & Import":"اشتراک و وارد کردن","Share your plan or import a friend's plan.":"برنامه‌تان را به اشتراک بگذارید یا برنامهٔ یک دوست را وارد کنید","Refresh":"تازه‌سازی","Start a discussion ↗":"شروع گفتگو ↗","Copy plan link":"کپی لینک برنامه","Copy plan message":"کپی پیام برنامه","Import a friend's plan":"دریافت برنامه دوست","Preview plan":"پیش‌نمایش برنامه","No discussions yet":"هنوز گفتگویی وجود ندارد","Could not load discussions":"بارگذاری گفتگوها ممکن نشد",
  "DAILY WATER LOG":"ثبت آب روزانه","Hydration":"آب‌رسانی","DAILY RHYTHM":"ریتم روزانه","Based on your planned schedule, not a biological measurement.":"بر اساس برنامهٔ شما، نه اندازه‌گیری زیستی",
  "Filters":"فیلترها","Evidence":"شواهد","Leave this session?":"از این جلسه خارج می‌شوید؟","Leave session":"خروج از جلسه","Progress in this session will not be saved unless you finish the protocol.":"پیشرفت این جلسه تا پایان پروتکل ذخیره نمی‌شود",
  "Recommended":"پیشنهادشده","Popular":"محبوب","No equipment":"بدون وسیله","Any time":"هر زمانی","Any evidence":"هر سطح شواهدی",
  "Units":"واحدها","Metric":"متریک","Imperial":"امپریال","Terms of Service":"شرایط استفاده","Privacy & Data":"حریم خصوصی و داده‌ها",
  "Simple":"ساده","Detailed":"مفصل","Research":"پژوهش",
  "ALTERNATIVES & RELATED":"جایگزین‌ها و موارد مرتبط","LOW":"کم‌خطر","CAUTION":"احتیاط","PROFESSIONAL GUIDANCE":"نیازمند نظر متخصص",
  "Foundation":"پایه","Core":"اصلی","Optional":"اختیاری","Morning":"صبح","Afternoon":"بعدازظهر","Evening":"عصر","Night":"شب",
  "What's happening?":"چه اتفاقی افتاده است؟","Today's Steps":"قدم‌های امروز","Log steps":"ثبت قدم‌ها",
  "What worked this week?":"این هفته چه چیزی جواب داد؟","Morning protocols":"پروتکل‌های صبح","Evening protocols":"پروتکل‌های عصر","Other":"سایر",
  "Longest:":"طولانی‌ترین:","Clear Progress Data":"پاک کردن داده‌های پیشرفت",
  "Publish changes (this device)":"انتشار تغییرات (روی این دستگاه)","Reset this protocol to shipped content":"بازگرداندن این پروتکل به محتوای اصلی",
  "Focus quality · 1–5":"کیفیت تمرکز · ۱ تا ۵","How hard did it feel? · 1–10":"چقدر سخت بود؟ · ۱ تا ۱۰",
  "Optional: log one set per step (weight and reps). This app does not record exercise names or full workouts.":"اختیاری: برای هر قدم یک ست (وزن و تکرار) ثبت کنید، این اپ نام حرکت یا کل تمرین را ثبت نمی‌کند",
  "Manual entry. 7,000 is a general suggestion, not a required or personal target; choose movement appropriate for you.":"ورود دستی، ۷۰۰۰ قدم پیشنهاد عمومی است، نه هدف الزامی یا شخصی؛ متناسب با شرایط خودتان حرکت کنید",
  "Optional single set per step; exercise names and full workouts are not recorded.":"ثبت اختیاری یک ست در هر مرحله؛ نام حرکت و تمرین کامل ثبت نمی‌شود",
  "YOUR NAME":"نام شما",
  "What should we call you?":"چطور صدایتان کنیم؟",
  "Your name is used only on this device to greet you.":"نامتان فقط روی همین دستگاه برای سلام کردن استفاده می‌شود",
  "Your name":"نام شما",
  "STEP 1 · YOUR GOAL":"مرحلهٔ ۱ · هدفتان",
  "STEP 2 · BASELINE":"مرحلهٔ ۲ · وضعیت فعلی",
  "STEP 3 · YOUR SCHEDULE":"مرحلهٔ ۳ · برنامهٔ روزانه",
  "How many protocols a day?":"هر روز چند پروتکل؟",
  "Morning Light":"نور صبحگاهی",
  "Focus · Energy · Wellbeing":"تمرکز · انرژی · سلامت روان",
  "Start Today":"شروع امروز",
  "0 / 0 completed":"۰ / ۰ انجام شد",
  "0.0 L":"۰.۰ لیتر",
  "+250 ml":"+۲۵۰ میلی‌لیتر",
  "+500 ml":"+۵۰۰ میلی‌لیتر",
  "+750 ml":"+۷۵۰ میلی‌لیتر",
  "Strong":"قوی",
  "Moderate":"متوسط",
  "Emerging":"در حال شکل‌گیری",
  "Limited":"محدود",
  
  "46 protocols":"۴۶ پروتکل",
  "Protocol":"پروتکل",
  "+ My Plan":"+ برنامهٔ من",
  "Start Protocol":"شروع پروتکل",
  "Step 1 of 4":"مرحلهٔ ۱ از ۴",
  "Weight (kg)":"وزن (کیلوگرم)",
  "Reps":"تکرار",
  "Start Timer":"شروع تایمر",
  "0 completed":"۰ انجام شد",
  "0 day streak":"۰ روز پیاپی",
  "0 days":"۰ روز",
  "+ New test":"+ آزمون جدید",
  "Avoid piling on supplements for stress. Use several behavioral tools first.":"برای استرس فقط روی مکمل تکیه نکنید، اول چند ابزار رفتاری را به کار بگیرید",
  
  "Topics and replies are public on GitHub. A GitHub account is needed to post or reply. Do not share medical details, private information, or medical advice. Be kind and respectful.":"موضوع‌ها و پاسخ‌ها در GitHub عمومی‌اند، برای ارسال پست یا پاسخ به حساب GitHub نیاز است، جزئیات پزشکی، اطلاعات خصوصی یا توصیهٔ پزشکی نگذارید، محترمانه رفتار کنید",
  
  
  "View discussions on GitHub ↗":"مشاهدهٔ گفتگوها در GitHub ↗",
  "Paste a plan link or code. Preview it before replacing your plan. Links contain protocol IDs and times, not your name or progress; anyone with the link can view them.":"لینک یا کد برنامه را جای‌گذاری کنید، پیش از جایگزینی برنامه‌تان پیش‌نمایش ببینید، لینک‌ها شناسهٔ پروتکل و زمان دارند، نه نام یا پیشرفت شما؛ هر کس لینک را داشته باشد می‌تواند آن را ببیند",
  "Admin panel for protocol content. Edits are saved on this device and applied everywhere instantly. Use Reset to return to the shipped content.":"پنل مدیریت محتوای پروتکل، ویرایش‌ها روی همین دستگاه ذخیره و بلافاصله همه‌جا اعمال می‌شوند، برای بازگشت به محتوای اولیه از Reset استفاده کنید",
  "Goals: Sleep · Focus":"اهداف: خواب · تمرکز",
  "Educational guidance only — not medical advice.":"راهنمای آموزشی است، نه توصیهٔ پزشکی",
  "Enter your name":"نام خود را وارد کنید",
  "Paste invite link or code…":"لینک یا کد دعوت را جای‌گذاری کنید…",
  "Search content…":"جستجوی محتوا…",
  "Wake 06:45 · 3 protocols/day":"بیدار شدن ۰۶:۴۵ · ۳ پروتکل در روز",
  "High ›":"بالا ›",
};
/* Persian protocol content (fa-content.js) is merged into the same lookup; EN_DICT reverses it for English mode. */

/* Persian edition: exact English source strings used in templates, merged over FA_DICT (later keys win). */
const FA_EXTRA = {
  "Build your daily routine":"برنامهٔ روزانه‌تان را بسازید",
  "What would you like to improve?":"چه چیزی را می‌خواهید بهبود بدهید؟",
  "Choose up to three. Your plan builds around them.":"حداکثر سه مورد را انتخاب کنید، برنامه‌تان دور همین‌ها ساخته می‌شود",
  "Let's build your baseline":"بگذارید پایه‌تان را بسازیم",
  "Honest answers now make the plan yours.":"جواب‌های صادقانه، برنامه را مال شما می‌کند",
  "Better living through chemistry still requires better living.":"زندگی بهتر با عادت‌های روزانهٔ بهتر ساخته می‌شود",
  "Your name is used only on this device to greet you.":"با نامتان پروفایلتان را می‌سازیم، فقط روی همین دستگاه برای سلام کردن استفاده می‌شود",
  "YOUR NAME":"نامتان",
  "Your name":"نامتان",
  "Daily Check-in":"ثبت روزانه",
  "Daily check-in":"ثبت روزانه",
  "Save Check-in":"ذخیرهٔ ثبت روزانه",
  "Check-in saved":"ثبت روزانه ذخیره شد",
  "Expressive Writing":"نوشتن بیانگر",
  "Private by design — entries never leave this device. 15–20 min, honest, unedited.":"حریم خصوصی: نوشته‌ها هرگز از این دستگاه خارج نمی‌شوند، ۱۵ تا ۲۰ دقیقه، صادقانه و بدون ویرایش",
  "Experiments":"آزمایش‌های شخصی",
  "+ New test":"+ آزمایش جدید",
  "Add protocol to plan":"افزودن پروتکل به برنامه",
  "Tap to add. Foundations first — you can always remove later.":"برای افزودن ضربه بزنید، اول پایه‌ها، و هر وقت خواستید می‌توانید حذف کنید",
  "Everything matching is already in your plan.":"همه‌ی موارد مطابق از قبل در برنامه‌تان هستند",
  "A recommendation system — not medical advice. You stay in control.":"این یک پیشنهاد است، نه توصیهٔ پزشکی، کنترل با شماست",
  "Foundation behaviors first; supplements and devices last, always.":"رفتارهای پایه اول؛ مکمل‌ها و دستگاه‌ها همیشه آخر",
  "done":"انجام شد",
  "Tap a day to see what was completed.":"روزی را انتخاب کنید تا پروتکل‌های انجام‌شده‌اش را ببینید",
  "Library":"مجموعه",
  "Ask":"بپرسید",
  "When does your day actually happen?":"روزتان واقعاً کی شروع می‌شود؟",
  "Each bar shows how many of the last 7 days had a completed protocol in that area.":"هر نوار نشان می‌دهد از ۷ روز اخیر، در چند روز این حوزه حداقل یک پروتکل انجام شده است"
};
Object.assign(FA_DICT, FA_EXTRA);
// Sheet sentences that were still English: check-in and journal sheets.
const FA_ADD = {
  "Full text":"متن کامل",
  "FULL BOOK TEXT":"متن کامل کتاب",
  "Verbatim text from Protocols by Andrew Huberman.":"متن دقیق کتاب Protocols نوشتهٔ اندرو هوبرمن (متن انگلیسی اصلی)",
  "No timer":"بدون تایمر",
  "Not logged: no step was completed.":"ثبت نشد: هیچ قدمی انجام نشده است.",
  "Non-Sleep Deep Rest (NSDR)":"استراحت عمیق بدون خواب (NSDR)",
  "Amphetamines were made illegal for non-prescription use in the early 1970s. It is suggested that kids under the age of eighteen avoid energy drinks or pre-workout formulas.":"در اوایل دههٔ ۱۹۷۰ مصرف غیرتجویزی آمفتامین‌ها غیرقانونی شد. توصیه می‌شود افراد زیر هجده سال از نوشیدنی‌های انرژی‌زا یا فرمول‌های پیش از تمرین خودداری کنند.",
  "Do not stare at the sun. Never force your eyes to stay open; allow your natural squint and blink reflexes to protect your eyes.":"به خورشید خیره نشوید. هرگز چشمانتان را با زور باز نگه‌ندار؛ بگذارید واکنش‌های طبیعی چشم‌تنگ‌کردن و پلک‌زدن از چشمانتان محافظتان کنند.",
  "Excessive UV light causes sunburn and increases the risk of certain forms of skin cancer.":"قرار گرفتن بیش از حد در معرض اشعهٔ فرابنفش باعث آفتاب‌سوختگی می‌شود و خطر برخی انواع سرطان پوست را افزایش می‌دهد.",
  "King mackerel, swordfish and bigeye tuna are among the fish with the highest mercury levels. Some people may ask their doctor to prescribe an omega-3 product.":"ماهی شاه‌ماهی، ماهی شمشیر و تن چشم‌درشت از ماهی‌هایی هستند که بیشترین میزان جیوه را دارند. برخی افراد می‌توانند از پزشک بخواهند فرآورده‌ای حاوی امگا-۳ تجویز کند.",
  "Never do cyclic hyperventilation before or during deliberate cold exposure, near water, while driving, operating machinery, or doing anything that demands attention. Licorice root and grapefruit can raise blood pressure or cause fluid retention at high doses; use the minimal effective dose and consult your doctor first.":"هرگز پیش از سرمادرمانی عمدی، نزدیک آب، هنگام رانندگی، کار با ماشین‌آلات یا هر کاری که نیاز به توجه دارد، تنفس سریع و چرخه‌ای انجام ندهید. ریشهٔ شیرین‌بیان و گریپ‌فروت در دوز بالا می‌توانند فشار خون را بالا ببرند یا باعث احتباس مایع شوند؛ از حداقل دوز مؤثر استفاده کنید و ابتدا با پزشک مشورت کنید.",
  "Proceed with caution. As always when discussing supplements or medication, it is important to consult with a physician. Make sure there is no dangerous interaction and that the product is reliable. Avoid taking ashwagandha at dosages higher than 600 mg per day for more than a few weeks without taking at least a few weeks off. Stick to major brands with third-party testing.":"با احتیاط پیش بروید. مانند همیشه هنگام صحبت دربارهٔ مکمل‌ها یا داروها، مهم است که با پزشک مشورت کنید. مطمئن شوید که تداخل خطرناکی وجود ندارد و فرآورده معتبر است. مصرف آشواگاندا با دوز بیش از ۶۰۰ میلی‌گرم در روز را برای بیش از چند هفته، بدون حداقل چند هفته استراحت، پرهیز کنید. فقط از برندهای معتبر با آزمون کیفیت مستقل استفاده کنید.",
  "Staying in the cold much longer than the protocol describes could be unsafe. Wait at least six hours after resistance training before deliberate cold exposure, or do it before training, or on another day. Never do cyclic hyperventilation before or during deliberate cold exposure, or near water.":"ماندن در سرما بسیار بیشتر از زمانی که پروتکل توضیح می‌دهد می‌تواند ناامن باشد. پس از تمرین مقاومتی حداقل شش ساعت صبر کنید، یا سرمادرمانی را پیش از تمرین یا در روز دیگری انجام بدهید. هرگز پیش از سرمادرمانی عمدی یا نزدیک آب، تنفس سریع و چرخه‌ای انجام ندهید.",
  "Talk to a physician before taking any of these. Melatonin can be problematic for children and adolescents who are still growing; talk to a physician first. Some people experience digestive issues or gut discomfort with magnesium L-threonate.":"پیش از مصرف هر یک از این‌ها با پزشک صحبت کنید. ملاتونین می‌تواند برای کودکان و نوجوانانی که هنوز در حال رشد هستند مشکل‌ساز باشد؛ ابتدا با پزشک صحبت کنید. برخی افراد با مصرف ال‌ترونات منیزیم دچار مشکلات گوارشی یا ناراحتی شکم می‌شوند.",
  "Talk to your doctor before using any sleep aid. Dependence can develop, and withdrawal carries its own side effects.":"پیش از استفاده از هر کمک‌خواب با پزشکتان مشورت کنید. وابستگی می‌تواند ایجاد شود و ترک آن عوارض خاص خودش را دارد.",
  "This protocol should not replace tools like cognitive behavioral therapy for prolonged grief. Keep doing the things that keep you in the flow of life, like still holding dinner plans and getting exercise.":"این پروتکل نباید جای ابزارهایی مانند درمان شناختی‌رفتاری برای سوگ طولانی‌مدت را بگیرد. کارهایی را ادامه بدهید که شما را در جریان زندگی نگه می‌دارند، مانند برنامه‌ریزی شام با دیگران و ورزش کردن.",
  "Use a concentrated red light source, not a laser. Never, ever, force yourself to stare at the sun. Blink as needed.":"از منبع نور متمرکز قرمز استفاده کنید، نه لیزر. هرگز خودتان را مجبور نکنید به خورشید خیره شوید. هر وقت لازم بود پلک بزنید.",
  "Experiments":"آزمایش‌ها",
  "Personal tests":"تست‌های شخصی",
  "Getting alert and focused is the first step of self-directed adaptive plasticity (SDAP). Having the phone in the room, even in a bag behind or under your chair, reduces the ability to focus on cognitive tasks and increases the energy that focus takes.":"هوشیار و متمرکز بودن نخستین گام «انطباق‌پذیری عصبی خودهدایت‌شونده» است. وجود تلفن در اتاق، حتی در کیفی پشت یا زیر صندلی، توانایی تمرکز بر کارهای شناختی را کم می‌کند و انرژی لازم برای تمرکز را بالا می‌برد.",
  "Anything unusual today? (optional)":"امروز چیز غیرعادی‌ای بود؟ (اختیاری)",
  "What's on your mind?":"امروز چه چیزی ذهنتان را مشغول کرده؟",
  "Private by design — entries never leave this device. 15–20 min, honest, unedited.":"خصوصی طراحی شده است؛ نوشته‌ها هرگز از این دستگاه خارج نمی‌شوند. ۱۵ تا ۲۰ دقیقه، صادقانه و بدون ویرایش",
  "How was today? Thirty seconds, honest signals.":"امروز چطور گذشت؟ سی ثانیه، با نشانه‌های صادقانه",
  "How stressed you felt (5 = very)":"چقدر استرس داشتید؟ (۵ یعنی خیلی زیاد)",
  "ability to concentrate":"توانایی تمرکز",
  "last night":"دیشب",
  "daytime":"طول روز"
};
const FA_ALL = Object.assign({}, window.FA_CONTENT || {}, FA_DICT, FA_ADD, window.FA_BOOK || {}, window.FA_BOOK2 || {}, window.FA_BOOK3 || {}, window.FA_BOOK4 || {}, window.FA_BOOK5 || {}, window.FA_BOOK6 || {}, window.FA_BOOK7 || {});
const EN_DICT = Object.fromEntries(Object.entries(FA_ALL).map(([k,v])=>[v,k]));
/* Persian for labels with values or categories (exact matches still come from FA_DICT). Returns null when not matched. */
const FA_CAT = {'Sleep':'خواب','Exercise':'ورزش','Stress Control':'کنترل استرس','Nutrition':'تغذیه','Light':'نور','Focus, Motivation & Learning':'تمرکز و یادگیری','Personal Growth':'رشد شخصی'};
function faDynamic(k){
  let m;
  if(FA_CAT[k]) return FA_CAT[k];
  if((m=k.match(/^(\d+) steps · (.+)$/))) return `${m[1]} مرحله · ${FA_CAT[m[2]]||m[2]}`;
  if((m=k.match(/^(.+) · (\d+)% this week$/))) return `${FA_DICT[m[1]]||m[1]} · ${m[2]}٪ این هفته`;
  if((m=k.match(/^(\d+) protocols$/))) return `${m[1]} پروتکل`;
  if((m=k.match(/^Experiment: (.+)$/))) return `آزمایش: ${m[1]}`;
  if((m=k.match(/^(WIND DOWN|AWAKE WINDOW) · (.+)$/))) return `${FA_DICT[m[1]]} · ${m[2]}`;
  if(/^☀\s+Wake$/.test(k)) return '☀ بیداری';
  if((m=k.match(/^(\d+)× done$/))) return `${m[1]} بار انجام شده`;
  if((m=k.match(/^Completed (\d+) times?$/))) return `${m[1]} بار انجام شده`;
  if((m=k.match(/^([\d.–\-]+) MIN$/))) return `${m[1]} دقیقه`;
  if((m=k.match(/^(.+) · (.+)$/)) && FA_DICT[m[1]] && FA_DICT[m[2]]) return `${FA_DICT[m[1]]} · ${FA_DICT[m[2]]}`;
  if(k.includes(' · ') && k.split(' · ').every(part => FA_DICT[part])) return k.split(' · ').map(part => FA_DICT[part]).join(' · ');
  if((m=k.match(/^Part of (.+)\.$/))) return `بخشی از ${FA_CAT[m[1]] || FA_DICT[m[1]] || m[1]}.`;
  if(/^☾\s+Bed$/.test(k)) return '☾ خواب';
  if((m=k.match(/^Wake (\S+) · (\d+) protocols\/day · (.+)$/))) return `بیداری ${m[1]} · ${m[2]} پروتکل در روز · ${FA_DICT[m[3]]||m[3]}`;
  return null;
}
// Persian edition: Latin digits and water units become Persian (06:45 -> ۰۶:۴۵, 2.4 L -> ۲٫۴ لیتر).
function faNumberPass(root){
  const UNITS = [[/\bfl oz\b/g,'میلی‌لیتر'],[/\boz\b/g,'میلی‌لیتر'],[/\bkg\b/g,'کیلوگرم'],[/\bcm\b/g,'سانتی‌متر'],[/\bml\b/g,'میلی‌لیتر'],[/([0-9۰-۹٫.]+)\s?L\b/g,'$1 لیتر']];
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let tn; while((tn=w.nextNode())){
    const el = tn.parentElement;
    if(!el || el.closest('script,style,option,select,textarea')) continue;
    let v = tn.nodeValue;
    if(!/[0-9۰-۹]|\b(fl oz|oz|ml|L)\b/.test(v)) continue;
    let nv = v;
    UNITS.forEach(([re,rep])=>{ nv = nv.replace(re, rep); });
    if(!/[A-Za-z]/.test(nv)){
      nv = nv.replace(/[0-9]/g, d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
      nv = nv.replace(/\./g,'٫');
    }
    if(nv!==v) tn.nodeValue = nv;
  }
}
function translateTextNodes(lang){
  const root = $('#phone'); if(!root) return;
  const map = lang==='fa' ? FA_ALL : EN_DICT;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n){
      if(!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement;
      if(!p || p.tagName==='OPTION' || p.tagName==='SELECT' || p.tagName==='SCRIPT' || p.tagName==='STYLE') return NodeFilter.FILTER_REJECT;
      if(lang==='fa' && faDynamic(n.nodeValue.trim())!==null) return NodeFilter.FILTER_ACCEPT;
      return Object.prototype.hasOwnProperty.call(map, n.nodeValue.trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });
  let node; const nodes=[]; while((node=walker.nextNode())) nodes.push(node);
  // Only write when the value really changes: a no-op write still queues a mutation, which would re-trigger the observer.
  const setText = (n, v)=>{ if(n.nodeValue!==v) n.nodeValue = v; };
  const setAttr = (el, name, v)=>{ if(el.getAttribute(name)!==v) el.setAttribute(name, v); };
  nodes.forEach(n=>{ const t=n.nodeValue, k=t.trim();
    if(lang==='fa' && !Object.prototype.hasOwnProperty.call(map,k)) { const d=faDynamic(k); if(d!==null){ setText(n, t.replace(k, d)); return; } }
    if(Object.prototype.hasOwnProperty.call(map,k)) setText(n, t.replace(k, map[k])); });
  $$('#phone [placeholder]').forEach(el=>{
    const ph = el.getAttribute('placeholder');
    if(ph && Object.prototype.hasOwnProperty.call(map, ph.trim())) setAttr(el, 'placeholder', map[ph.trim()]);
  });
  $$('#phone [title]').forEach(el=>{
    if(!el.dataset.enTitle) el.dataset.enTitle = el.getAttribute('title');
    const en = el.dataset.enTitle.trim();
    setAttr(el, 'title', lang==='fa' && Object.prototype.hasOwnProperty.call(map, en) ? map[en] : el.dataset.enTitle);
  });
  $$('#phone [aria-label]').forEach(el=>{
    if(!el.dataset.enAria) el.dataset.enAria = el.getAttribute('aria-label');
    const en = el.dataset.enAria.trim();
    setAttr(el, 'aria-label', lang==='fa' && Object.prototype.hasOwnProperty.call(map, en) ? map[en] : el.dataset.enAria);
  });
  if(lang==='fa') faNumberPass(root);
}
let translatorObs = null;
function startTranslator(){
  if(translatorObs || !window.MutationObserver) return;
  // Runs as a microtask right after each DOM change, before the browser paints,
  // so a newly rendered screen never shows its English source text.
  // typeof guard: a page torn down right after a render (window closed) must not throw from a queued callback
  translatorObs = new MutationObserver(()=>{ if(typeof document==='undefined' || !document.getElementById('phone')) return; translateTextNodes(S.settings.lang); });
  translatorObs.observe($('#phone'), { childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['placeholder','title','aria-label'] });
}


/* ---------------- ONBOARDING ---------------- */
let obStep = 0, obGoals = new Set(S.goals?.length?S.goals:['sleep']), obBase = {...S.baseline};
function renderOnboarding(){
  $('#obDots').innerHTML = [0,1,2,3,4,5,6].map(i=>`<span class="${i===obStep?'on':''}"></span>`).join('');
  $$('.ob-step').forEach(s=>s.classList.toggle('active', Number(s.dataset.step)===obStep));
  $('#obBack').style.visibility = obStep===0?'hidden':'visible';
  $('#obSkip').style.visibility = obStep>=6?'hidden':'visible';
  if(obStep===1){ const ni=$('#obName'); if(ni && document.activeElement!==ni) ni.value = S.name||''; }
  if(obStep===3){
    $('#goalGrid').innerHTML = GOALS.map(g=>`<button class="goal-card ${obGoals.has(g.id)?'sel':''}" data-og="${g.id}"><span class="g-ic" style="background:${g.color}">${icon(g.icon)}</span>${g.label}</button>`).join('');
    $$('#goalGrid [data-og]').forEach(b=>b.onclick=()=>{
      const id=b.dataset.og;
      if(obGoals.has(id)) obGoals.delete(id); else { if(obGoals.size>=3){ toast('Pick up to three'); return; } obGoals.add(id); }
      b.classList.toggle('sel', obGoals.has(id));
    });
  }
  if(obStep===4){
    const LEGEND = {sleep:['1 = very poor, 5 = excellent','۱ یعنی خیلی بد، ۵ یعنی عالی'], energy:['1 = very low, 5 = very high','۱ یعنی خیلی کم، ۵ یعنی خیلی زیاد'], focus:['1 = very scattered, 5 = very sharp','۱ یعنی خیلی پراکنده، ۵ یعنی خیلی متمرکز'], stress:['1 = very calm, 5 = very stressed','۱ یعنی خیلی آرام، ۵ یعنی خیلی پرفشار']};
    const rows = [['sleep','Sleep','How would you rate your sleep?'],['energy','Energy','How is your daytime energy?'],['focus','Focus','How is your ability to focus?'],['stress','Stress','How stressed do you usually feel? (5 = very)']];
    $('#baselineWrap').innerHTML = rows.map(([k,label,sub])=>`
      <div class="baseline-row"><div class="b-head"><strong>${label}</strong><span>${sub}</span></div>
      <div class="rate-row" data-base="${k}">${[1,2,3,4,5].map(v=>`<button data-v="${v}" class="${obBase[k]===v?'sel':''}">${v}</button>`).join('')}</div><small class="rate-legend">${S.settings.lang==='fa'?LEGEND[k][1]:LEGEND[k][0]}</small></div>`).join('') +
      `<label class="field-label">How often do you exercise?</label>
       <div class="seg-row" id="obExSeg">${['Rarely','1–2x/week','3–4x/week','5+x/week'].map(v=>`<button data-v="${v}" class="${obBase.exercise===v?'sel':''}">${v}</button>`).join('')}</div>`;
    $$('#baselineWrap [data-base] button').forEach(b=>b.onclick=()=>{ const k=b.parentElement.dataset.base; obBase[k]=Number(b.dataset.v); $$('#baselineWrap [data-base="'+k+'"] button').forEach(x=>x.classList.toggle('sel',x===b)); });
    $$('#obExSeg button').forEach(b=>b.onclick=()=>{ obBase.exercise=b.dataset.v; $$('#obExSeg button').forEach(x=>x.classList.toggle('sel',x===b)); });
  }
  if(obStep===5){
    $$('#obTimeSeg button').forEach(b=>b.classList.toggle('sel', Number(b.dataset.v)===(S.dailyCount||3)));
    $$('#obExpSeg button').forEach(b=>b.classList.toggle('sel', b.dataset.v===(S.exp||'Beginner')));
  }
  if(obStep===6){
    const goals = [...obGoals];
    const {picked} = buildPlanIds(goals, S.dailyCount||3, planConstraints(), S.exp||'Beginner', S.baseline);
    const gLabel = goals.map(g=>GOALS.find(x=>x.id===g)?.label||g).join(' · ')||'General Health';
    $('#planSummary').innerHTML = `
      <div class="ps-row"><span>Primary goal</span><b>${gLabel}</b></div>
      <div class="ps-row"><span>Protocols per day</span><b>${S.dailyCount||3}</b></div>
      <div class="ps-row"><span>Recommended protocols</span><b>${picked.length}</b></div>
      ${picked.map(id=>{const p=byId(id);return `<div class="ps-row"><span>${esc(p.title)}</span></div>`}).join('')}`;
    S._pendingPlan = picked;
  }
}
function obGo(n){ obStep = Math.max(0, Math.min(6, n)); renderOnboarding(); }
$$('.ob-next').forEach(b=>b.addEventListener('click', ()=>{
  if(obStep===1){ const nm=($('#obName').value||'').trim(); if(!nm){ toast('Please enter your name'); return; } S.name=nm; save(); }
  if(obStep===3 && !obGoals.size){ toast('Choose at least one goal'); return; }
  if(obStep===5){
    S.wake = $('#obWake').value || '06:45'; S.bed = $('#obBed').value || '22:30';
    S.dailyCount = Number($('#obTimeSeg .sel')?.dataset.v || 3);
    S.exp = $('#obExpSeg .sel')?.dataset.v || 'Beginner';
    S.goals = [...obGoals]; S.baseline = {...obBase};
  }
  obGo(obStep+1);
}));
$('#obBack')?.addEventListener('click', ()=>obGo(obStep-1));
$('#obSkip')?.addEventListener('click', ()=>{ S.onboarded = true; if(!S.plan?.length) S.plan = defaultPlan(S.wake,S.bed); save(); enterApp(); });
$('#obFinish')?.addEventListener('click', ()=>{
  const {picked} = buildPlanIds([...obGoals], S.dailyCount||3, planConstraints(), S.exp||'Beginner', S.baseline);
  S.plan = spreadEven(picked, S.wake, S.bed);
  S.onboarded = true; save(); enterApp();
  toast('Welcome to your protocol system');
});
$$('#obTimeSeg button').forEach(b=>b.addEventListener('click', ()=>{ $$('#obTimeSeg button').forEach(x=>x.classList.toggle('sel',x===b)); }));
$$('#obExpSeg button').forEach(b=>b.addEventListener('click', ()=>{ $$('#obExpSeg button').forEach(x=>x.classList.toggle('sel',x===b)); }));

/* ---------------- Canvas: neural networks ---------------- */
function makeNetwork(canvas, count, maxDist, speed=0.35){
  const ctx = canvas.getContext && canvas.getContext('2d');
  if(!ctx) return ()=>{};
  let W,H,pts=[],raf=null;
  const resize = ()=>{ const r = canvas.getBoundingClientRect(); W=canvas.width=r.width; H=canvas.height=r.height; };
  resize(); addEventListener('resize', resize);
  for(let i=0;i<count;i++) pts.push({x:Math.random()*2000,y:Math.random()*2000,vx:(Math.random()-.5)*speed,vy:(Math.random()-.5)*speed,r:Math.random()*1.8+0.6});
  const draw = ()=>{
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H)p.vy*=-1; });
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const a=pts[i],b=pts[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
      if(d<maxDist*maxDist){ ctx.strokeStyle=`rgba(80,170,255,${(1-Math.sqrt(d)/maxDist)*0.35})`; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
    }
    pts.forEach(p=>{ ctx.fillStyle='rgba(150,210,255,.85)'; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill(); });
    raf = requestAnimationFrame(draw);
  };
  draw();
  return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize', resize); };
}


/* ---------------- Boot ---------------- */
function renderAll(){ renderHome(); renderLibrary(); renderPlan(); renderProgress(); renderMe(); }
function enterApp(){
  document.documentElement.dataset.lang = S.settings.lang || 'en';
  showScreen('app');
  applyAppearance(S.settings.appearance || 'dark');
  if(S.settings.lang==='fa') applyLang('fa', true);
  renderAll(); showView('home', false); checkReminders();
}
function boot(){
  if(LOCKED_LANG){ S.settings.lang = LOCKED_LANG; const lr=$('#langRow'); if(lr) lr.style.display='none'; }
  paintIcons();
  $('#splashMark').innerHTML = icon('brain');
  const stopBg = makeNetwork($('#bgCanvas'), 55, 130, 0.22);
  const stopSplash = makeNetwork($('#splashCanvas'), 70, 150, 0.4);
  document.documentElement.dataset.lang = S.settings.lang || DEFAULT_LANG;
  document.documentElement.dir = (S.settings.lang || DEFAULT_LANG)==='fa' ? 'rtl' : 'ltr';
  setDocLang(S.settings.lang || DEFAULT_LANG);
  translateTextNodes(S.settings.lang || DEFAULT_LANG);
  const done = ()=>{ stopSplash(); if(S.onboarded){ enterApp(); } else { showScreen('onboarding'); renderOnboarding(); } startTranslator(); translateTextNodes(S.settings.lang); };
  let finished = false;
  const fin = ()=>{ if(!finished){ finished=true; done(); } };
  $('#splash').addEventListener('click', fin);
  setTimeout(fin, 1900);
  if('serviceWorker' in navigator && (location.protocol==='https:' || location.hostname==='localhost')){
    navigator.serviceWorker.register('sw.js').catch(()=>{});
  }
}
document.addEventListener('DOMContentLoaded', boot);
