/* Optional end-to-end smoke test: CHROMIUM_PATH=/path/to/chromium npm run test:browser */
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const executablePath=process.env.CHROMIUM_PATH;
if(!executablePath) throw new Error('Set CHROMIUM_PATH to an installed Chromium executable.');
const browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--no-zygote','--disable-gpu']});
const context=await browser.newContext({viewport:{width:390,height:844}});
const page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('https://api.github.com/**',route=>route.fulfill({status:200,contentType:'application/json',body:'[]'}));
const base=process.env.APP_URL||'http://localhost:8010/';
await page.goto(base,{waitUntil:'domcontentloaded'});await page.waitForTimeout(2200);await page.locator('#obSkip').click();
async function check(view){
  await page.locator(`#view-${view}.active`).waitFor();await page.waitForTimeout(400);
  const sizes=await page.evaluate(()=>{let v=document.querySelector('#views');return [v.scrollWidth,v.clientWidth]});
  assert.ok(sizes[0]<=sizes[1]+1,`${view}: horizontal page overflow: ${sizes}`);
}
await check('home');assert.equal(await page.locator('#homeSearchBtn svg').count(),1);assert.equal(await page.locator('#homeBellBtn svg').count(),1);
assert.equal(await page.locator('#homeCatGrid .cat-tile').count(),10);
const homeThumb=page.locator('#todayList [data-start="sleep-1"]').locator('..').locator('.today-ic');assert.match(await homeThumb.evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/sleep-1.webp/);assert.equal(await homeThumb.locator('svg').count(),0);
const waterThumb=page.locator('#todayList [data-start="nut-2"]').locator('..').locator('.today-ic');assert.match(await waterThumb.evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/nut-2.webp/);assert.equal(await waterThumb.locator('svg').count(),0);
const focusThumb=page.locator('#todayList [data-start="focus-1"]').locator('..').locator('.today-ic');assert.match(await focusThumb.evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/focus-1.webp/);assert.equal(await focusThumb.locator('svg').count(),0);
for(const [id,art] of Object.entries({sleep:'a07-sleep.webp',exercise:'a08-exercise.webp',stress:'a09-stress.webp',nutrition:'a10-nutrition.webp',light:'a11-light.webp',focus:'a12-focus.webp',growth:'a13-growth.webp'})){
  const tile=page.locator(`#homeCatGrid [data-cat="${id}"]`);
  assert.ok((await tile.evaluate(el=>getComputedStyle(el).backgroundImage)).includes(art),`${id} uses its original category artwork`);
  assert.equal(await tile.locator('.ct-ic svg').isVisible(),true,`${id} icon is visible`);
  assert.equal(await tile.locator('.ct-ic').evaluate(el=>getComputedStyle(el).backgroundImage),'none',`${id} does not layer an old image tile`);
  await tile.click();await check('category');assert.ok((await page.locator('#catTitle').textContent()).length>0);await page.locator('[data-tab=home]').click();await check('home');
}
for(const [selector,art] of [['#homeCatGrid [data-goto=library]','a16-all-protocols.webp'],['#homeCollectionsTile','a17-collections.webp'],['#homeExperimentTile','a18-experiments.webp']]){
  const tile=page.locator(selector);assert.ok((await tile.evaluate(el=>getComputedStyle(el).backgroundImage)).includes(art),`${selector} uses its own image`);
  assert.equal(await tile.locator('.ct-ic').evaluate(el=>getComputedStyle(el).backgroundImage),'none');
  assert.equal(await tile.locator('.ct-ic svg').evaluate(el=>getComputedStyle(el).position),'absolute');
}
const noOverlap=async selector=>page.locator(selector).evaluate(el=>{const children=[...el.querySelectorAll('.today-check,.today-ic,.today-meta,.mini-start')].map(x=>x.getBoundingClientRect());return children.every((a,i)=>children.slice(i+1).every(b=>a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+1||b.bottom<=a.top+1));});
for(let i=0;i<await page.locator('#todayList .today-item').count();i++) assert.equal(await noOverlap(`#todayList .today-item:nth-child(${i+1})`),true,'routine controls should not overlap');
assert.notEqual(await page.locator('#views').evaluate(el=>getComputedStyle(el).scrollbarWidth),'none');
assert.match(await page.locator('#hydTarget').textContent(),/not total fluid intake/);assert.equal(await page.locator('#hydBar').count(),0);await page.locator('.hyd-btns [data-ml="250"]').click();assert.equal(await page.locator('#hydAmount').textContent(),'0.25 L');
await page.locator('.hyd-btns [data-ml="500"]').click();assert.equal(await page.locator('#hydAmount').textContent(),'0.75 L');assert.equal(await page.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('protocolsOs.v1')).water)[0]),750);
await page.locator('#bioTimeline [data-open]').first().click();await check('protocol');await page.locator('[data-tab=home]').click();await check('home');
await page.locator('#homeCatGrid [data-goto=library]').click();await check('library');await page.locator('[data-tab=home]').click();await page.locator('#homeCollectionsTile').click();await check('library');await page.locator('[data-tab=home]').click();await page.locator('#homeExperimentTile').click();await check('progress');await page.locator('[data-tab=home]').click();await check('home');
await page.locator('[data-tab=library]').click();await check('library');assert.equal(await page.locator('#libList [data-open]').count(),47);
for(const id of ['sleep-1','sleep-2','sleep-3','sleep-4','sleep-5','sleep-6','sleep-7','sleep-8','sleep-9','sleep-10','sleep-11','sleep-12','sleep-13','sleep-14','sleep-15','ex-1','ex-2','ex-3','ex-4','stress-1','stress-2','stress-3','stress-4','stress-5','stress-6','nut-1','nut-2','nut-3','nut-4','nut-5','nut-6','nut-7','light-1','light-2','light-3','light-4','light-5','focus-1','focus-2','focus-3','focus-4','focus-5','focus-6','growth-1','growth-2','growth-3','growth-4']){
  const thumb=page.locator(`#libList [data-open="${id}"] .proto-thumb`);
  assert.ok((await thumb.evaluate(el=>getComputedStyle(el).backgroundImage)).includes(`/protocols/${id}.webp`),`${id} has a dedicated library image`);
  assert.equal(await thumb.locator('svg').count(),0,`${id} should not have a moon icon over its photograph`);
}
for(const id of ['better-sleep','morning-routine','deep-focus','stress-reset','travel','foundation']){
  const card=page.locator(`#collectionRow [data-collection="${id}"]`);
  assert.ok((await card.evaluate(el=>getComputedStyle(el).backgroundImage)).includes(`/collections/${id}.webp`),`${id} has its own cover`);
  await card.click();assert.ok(await page.locator('#sheetRoot .proto-row').count()>0,`${id} opens its protocols`);await page.keyboard.press('Escape');
}
await page.locator('#libSearch').fill('morning sunlight');assert.equal(await page.locator('#libList [data-open]').first().getAttribute('data-open'),'sleep-1');
await page.locator('#libSearch').fill('');await page.locator('.library-filters summary').click();await page.locator('#libEv').selectOption('Not reviewed');assert.ok(await page.locator('#libList [data-open]').count()<=47);await page.locator('#libEv').selectOption('');
await page.locator('#libNoEquip').click();assert.equal(await page.locator('#libNoEquip').getAttribute('aria-pressed'),'true');await page.locator('#libNoEquip').click();await page.locator('.library-filters summary').click();
await page.locator('#libList [data-open]').first().click();await check('protocol');assert.match(await page.locator('#pdContent .pd-hero').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/sleep-1.webp/);
const favBefore=await page.evaluate(()=>JSON.parse(localStorage.getItem('protocolsOs.v1')).favs.includes('sleep-1'));await page.locator('#pdSave').click();assert.notEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('protocolsOs.v1')).favs.includes('sleep-1')),favBefore);
const buttonVisible=async()=>page.locator('#pdStart').evaluate(el=>{const r=el.getBoundingClientRect();const found=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.bottom<=document.querySelector('#tabbar').getBoundingClientRect().top+1 && (found===el||el.contains(found));});
assert.equal(await buttonVisible(),true,'protocol start must be visible and clickable above navigation');
await page.locator('#pdStart').click();await check('session');assert.match(await page.locator('#sessionStage').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/sleep-1.webp/);assert.equal(await page.locator('#sessionStage .ss-icon').count(),0);await page.locator('#timerToggle').click();const t1=await page.locator('#timerTime').textContent();await page.waitForTimeout(1200);assert.notEqual(await page.locator('#timerTime').textContent(),t1);
await page.locator('[data-tab=plan]').click();assert.equal(await page.locator('#leaveSession').count(),1);await page.locator('#sheetRoot [data-close]').last().click();await check('session');
for(let i=0;i<60;i++) await page.locator('#timerFwd10').click();assert.match(await page.locator('#timerToggle').textContent(),/Next Step/);await page.locator('#timerToggle').click();assert.match(await page.locator('#sessionStepLabel').textContent(),/2 of/);
await page.locator('[data-tab=plan]').click();await page.locator('#leaveSession').click();await check('plan');
for(const id of ['sleep-1','ex-1','nut-2','focus-1']) {const image=page.locator(`#planTimeline [data-plan-id="${id}"] .today-ic`);assert.ok((await image.evaluate(el=>getComputedStyle(el).backgroundImage)).includes(`/protocols/${id}.webp`),`${id} plan image`);assert.equal(await image.locator('svg').count(),0);}
const beforePlan=await page.evaluate(()=>JSON.parse(localStorage.getItem('protocolsOs.v1')).plan.slice().sort((a,b)=>a.time.localeCompare(b.time)));
await page.locator('#planTimeline .plan-item').first().dragTo(page.locator('#planTimeline .plan-item').nth(2));
const afterPlan=await page.evaluate(()=>JSON.parse(localStorage.getItem('protocolsOs.v1')).plan.slice().sort((a,b)=>a.time.localeCompare(b.time)));
assert.deepEqual(afterPlan.map(x=>x.time),beforePlan.map(x=>x.time),'drag should preserve scheduled times');assert.equal(afterPlan[2].id,beforePlan[0].id);
await page.locator('#planTimeline [data-move="-1"]').nth(1).click();const moved=await page.evaluate(()=>JSON.parse(localStorage.getItem('protocolsOs.v1')).plan.slice().sort((a,b)=>a.time.localeCompare(b.time)));assert.equal(moved[0].id,afterPlan[1].id);
await page.locator('[data-tab=progress]').click();await check('progress');
const ring=await page.locator('#progRing .ring-fg').evaluate(el=>({dash:parseFloat(getComputedStyle(el).strokeDasharray),offset:parseFloat(getComputedStyle(el).strokeDashoffset)}));assert.ok(Math.abs(ring.dash-ring.offset)<1,'zero consistency ring must be empty');
assert.equal(await page.locator('#weekChart .wc-bar').first().evaluate(el=>el.getBoundingClientRect().height),0,'zero activity must not show a bar');
await page.locator('[data-tab=home]').click();await page.locator('#todayList [data-toggle]').first().click();
await page.locator('[data-tab=progress]').click();await check('progress');assert.notEqual(await page.locator('#progRing .ring-center b').textContent(),'0%');
const activeRing=await page.locator('#progRing .ring-fg').evaluate(el=>({dash:parseFloat(getComputedStyle(el).strokeDasharray),offset:parseFloat(getComputedStyle(el).strokeDashoffset)}));assert.ok(activeRing.offset<activeRing.dash,'completed activity must appear on ring');
await page.locator('[data-tab=library]').click();await page.locator('#libList [data-open="sleep-1"]').click();await page.locator('#pdStart').click();
while(await page.locator('#view-session.active').count()) await page.locator('#sessionNext').click();await check('complete');assert.match(await page.locator('#completeTitle').textContent(),/View Sunlight as Soon as Possible After Waking/);
assert.ok(await page.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('protocolsOs.v1')).done).some(ids=>ids.includes('sleep-1'))));await page.locator('#completeDone').click();await check('home');
await page.locator('[data-tab=library]').click();await page.locator('#libList [data-open="ex-1"]').click();await page.locator('#pdStart').click();await check('session');assert.equal(await page.locator('#workoutLog').isVisible(),false,'walking must not request weights and reps');
await page.locator('[data-tab=library]').click();await page.locator('#leaveSession').click();await page.locator('#libList [data-open="ex-2"]').click();await page.locator('#pdStart').click();await check('session');assert.equal(await page.locator('#workoutLog').isVisible(),true,'resistance training retains weight tracking');
await page.locator('[data-tab=library]').click();await page.locator('#leaveSession').click();await page.locator('#libList [data-open="stress-1"]').click();await check('protocol');await page.locator('#pdStart').click();await check('session');
assert.match(await page.locator('#sessionStage').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/stress-1.webp/);assert.equal(await page.locator('#breathCircle').count(),1,'breathing guidance remains interactive');assert.equal(await page.locator('#breathLabel').textContent(),'INHALE');assert.equal(await page.evaluate(()=>sighPhaseAt(3000).label),'SMALL TOP-UP');assert.equal(await page.evaluate(()=>sighPhaseAt(4000).label),'EXHALE SLOWLY');assert.equal(await page.evaluate(()=>sighPhaseAt(30000).label),'BREATHE NORMALLY');
await page.locator('[data-tab=home]').click();await page.locator('#leaveSession').click();await check('home');
await page.locator('[data-tab=library]').click();await page.locator('#libList [data-open="nut-2"]').click();await check('protocol');assert.match(await page.locator('.pd-hero').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/nut-2.webp/);
await page.locator('#pdStart').click();await check('session');assert.match(await page.locator('#sessionStage').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/nut-2.webp/);await page.locator('[data-tab=library]').click();await page.locator('#leaveSession').click();
await page.locator('#libList [data-open="stress-2"]').click();await check('protocol');assert.match(await page.locator('#pdSafety').textContent(),/could be unsafe/);
await page.locator('[data-tab=library]').click();await page.locator('#libList [data-open="light-1"]').click();await check('protocol');assert.match(await page.locator('.pd-hero').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/light-1.webp/);
await page.locator('#pdStart').click();await check('session');assert.match(await page.locator('#sessionStage').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/light-1.webp/);await page.locator('[data-tab=library]').click();await page.locator('#leaveSession').click();
await page.locator('#libList [data-open="light-5"]').click();await check('protocol');assert.match(await page.locator('#pdSafety').textContent(),/Do not stare at the sun/);await page.locator('#pdStart').click();await check('session');assert.match(await page.locator('#sessionTitle').textContent(),/Use a long-wavelength light device/);await page.locator('[data-tab=library]').click();await page.locator('#leaveSession').click();
await page.locator('#libList [data-open="focus-1"]').click();await page.locator('#pdStart').click();await check('session');assert.match(await page.locator('#sessionStage').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/focus-1.webp/);await page.locator('[data-tab=library]').click();await page.locator('#leaveSession').click();
await page.locator('#libList [data-open="growth-4"]').click();await check('protocol');assert.match(await page.locator('.pd-hero').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/growth-4.webp/);await page.locator('#pdStart').click();await check('session');assert.match(await page.locator('#sessionStage').evaluate(el=>getComputedStyle(el).backgroundImage),/protocols\/growth-4.webp/);await page.locator('[data-tab=library]').click();await page.locator('#leaveSession').click();
for(const view of ['community','me']){await page.locator(`[data-tab=${view}]`).click();await check(view);}
await page.locator('#menuCheckin').click();
await page.locator('[data-ci=sleep] [data-v="4"]').click();await page.locator('#ciNote').fill('Browser test');await page.locator('#ciSave').click();
const checkin=await page.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('protocolsOs.v1')).checkins).at(-1));assert.equal(checkin.sleep,4);assert.equal(checkin.note,'Browser test');
await page.locator('#menuSleep').click();assert.equal(await page.locator('#sheetRoot .sheet').count(),1);await page.keyboard.press('Escape');assert.equal(await page.locator('#sheetRoot .sheet').count(),0);
await page.locator('#menuCms').click();await check('admin');const cmsId=await page.locator('#cmsList [data-cms-open]').first().getAttribute('data-cms-open');await page.locator('#cmsList [data-cms-open]').first().click();await page.locator('#cmsTitle').fill('Browser test title');await page.locator('#cmsSave').click();
assert.equal(await page.evaluate(id=>JSON.parse(localStorage.getItem('protocolsOs.v1')).cmsOverrides[id].title,cmsId),'Browser test title');
await page.locator('[data-tab=me]').click();await check('me');
await page.locator('#setAppearance [data-v=light]').click();await check('me');assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
await page.locator('[data-tab=home]').click();await check('home');assert.equal(await page.locator('#hydAmount').textContent(),'0.75 L');await page.locator('.hyd-btns [data-ml="250"]').click();assert.equal(await page.locator('#hydAmount').textContent(),'1.0 L');
for(let i=0;i<await page.locator('#todayList .today-item').count();i++) assert.equal(await noOverlap(`#todayList .today-item:nth-child(${i+1})`),true,'light mode controls should not overlap');
const lightCard=await page.locator('#dayRingCard').evaluate(el=>getComputedStyle(el).backgroundImage);assert.match(lightCard,/a05-daily-hero/,'rhythm card artwork must remain visible in light mode');
await page.locator('[data-tab=library]').click();await check('library');
for(const id of ['better-sleep','morning-routine','deep-focus','stress-reset','travel','foundation']) assert.ok((await page.locator(`#collectionRow [data-collection="${id}"]`).evaluate(el=>getComputedStyle(el).backgroundImage)).includes(`/collections/${id}.webp`),`${id} cover in light theme`);
await page.locator('[data-tab=community]').click();await check('community');
const communityText=await page.locator('.community-notice p').evaluate(el=>getComputedStyle(el).color);assert.equal(communityText,'rgb(73, 101, 127)','community notice must remain legible in light mode');
await page.locator('[data-tab=me]').click();await check('me');
await page.locator('#setLang [data-v=fa]').click();await check('me');assert.equal(await page.locator('[data-tab=home] small').textContent(),'خانه');
await page.setViewportSize({width:320,height:640});for(const view of ['home','library','plan','me']){await page.locator(`[data-tab=${view}]`).click();await check(view); if(view==='home') for(let i=0;i<await page.locator('#todayList .today-item').count();i++) assert.equal(await noOverlap(`#todayList .today-item:nth-child(${i+1})`),true,'320px routine controls should not overlap');}
await page.locator('[data-tab=home]').click();await check('home');assert.match(await page.locator('#hydTarget').textContent(),/فقط آب ثبت‌شده/);
const hydBounds=await page.locator('.hyd-btns').evaluate(el=>{const r=el.getBoundingClientRect(), buttons=[...el.querySelectorAll('button')].map(b=>b.getBoundingClientRect());return buttons.every((b,i)=>b.left>=r.left-1 && b.right<=r.right+1 && b.width>=70 && (i===0 || buttons[i-1].right<=b.left+1));});assert.equal(hydBounds,true,'320px hydration buttons must be separate and usable');
await page.locator('[data-tab=library]').click();await page.locator('#libList [data-open="light-5"]').click();await check('protocol');
await page.locator('[data-tab=me]').click();await check('me');
await page.locator('#menuCheckin').click();const sheetSize=await page.locator('.sheet').evaluate(el=>[el.scrollWidth,el.clientWidth]);assert.ok(sheetSize[0]<=sheetSize[1]+1,`320px sheet overflow: ${sheetSize}`);await page.locator('[data-ci=focus] [data-v="5"]').click();await page.locator('#ciSave').click();
await page.locator('[data-tab=library]').click();await page.locator('#libList [data-open]').first().click();await check('protocol');assert.equal(await buttonVisible(),true,'320px protocol start must be visible');
assert.deepEqual(errors,[]);
await page.goto(new URL('design/',base).href,{waitUntil:'domcontentloaded'});assert.equal(await page.locator('.mock').count(),24);await page.waitForFunction(()=>{const img=document.querySelector('.mock img');return img?.complete && img.naturalWidth>0;},null,{timeout:10000});const galleryLoaded=await page.evaluate(async()=>Promise.all([...document.querySelectorAll('.mock img')].map(img=>new Promise(resolve=>{const probe=new Image();probe.onload=()=>resolve(probe.naturalWidth>0);probe.onerror=()=>resolve(false);probe.src=img.src;}))));assert.equal(galleryLoaded.length,24);assert.ok(galleryLoaded.every(Boolean),'all WebP gallery images decode');await page.locator('.back').click();assert.ok(page.url().startsWith(base));
const onboarding=await browser.newContext({viewport:{width:390,height:844}});const welcome=await onboarding.newPage();
await welcome.goto(base,{waitUntil:'domcontentloaded'});await welcome.waitForTimeout(2200);
for(let step=0;step<6;step++){ if(step===1) await welcome.locator('#obName').fill('Test Person'); await welcome.locator('.ob-step.active .ob-next').click(); }
await welcome.locator('#obFinish').click();await welcome.locator('#view-home.active').waitFor();
await welcome.evaluate(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(new Error('service worker not ready')),10000))]));
for(const image of ['a15-premium.webp','a16-all-protocols.webp','a17-collections.webp','a18-experiments.webp','protocols/sleep-14.webp','protocols/ex-1.webp','protocols/stress-1.webp','protocols/stress-2.webp','protocols/nut-2.webp','protocols/nut-6.webp','protocols/light-1.webp','protocols/focus-1.webp','protocols/focus-4.webp','protocols/growth-4.webp','collections/better-sleep.webp','collections/morning-routine.webp','collections/deep-focus.webp','collections/stress-reset.webp','collections/travel.webp','collections/foundation.webp']){const cached=await welcome.evaluate(async image=>!!(await caches.match(`./assets/art/${image}`)),image);assert.equal(cached,true,`offline artwork cache: ${image}`);}
await onboarding.setOffline(true);await welcome.reload({waitUntil:'domcontentloaded'});await welcome.waitForTimeout(2200);await welcome.locator('#view-home.active').waitFor();
for(const image of ['protocols/growth-4.webp','collections/deep-focus.webp','collections/stress-reset.webp','collections/travel.webp','collections/foundation.webp']){const ok=await welcome.evaluate(async image=>{const r=await fetch(`./assets/art/${image}`);return r.ok && (await r.blob()).size>0;},image);assert.equal(ok,true,`offline image fetch: ${image}`);}
const offlineArt=await welcome.evaluate(async()=>{const cache=await caches.open('protocols-os-v25');const urls=(await cache.keys()).map(r=>r.url).filter(url=>new URL(url).pathname.includes('/assets/art/') && url.endsWith('.webp'));const results=await Promise.all(urls.map(url=>new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image.naturalWidth>0);image.onerror=()=>resolve(false);image.src=url;})));return {count:urls.length,failed:results.filter(x=>!x).length};});assert.deepEqual(offlineArt,{count:71,failed:0},'all app images decode offline from the new cache');
await browser.close();console.log('PASS: Chromium onboarding, navigation, timer, check-in, CMS, sheet escape, gallery, responsive layout, light theme, Persian and offline reload');
