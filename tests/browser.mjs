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
await page.locator('[data-tab=library]').click();await check('library');assert.equal(await page.locator('#libList [data-open]').count(),47);
await page.locator('#libList [data-open]').first().click();await check('protocol');
const buttonVisible=async()=>page.locator('#pdStart').evaluate(el=>{const r=el.getBoundingClientRect();const found=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.bottom<=document.querySelector('#tabbar').getBoundingClientRect().top+1 && (found===el||el.contains(found));});
assert.equal(await buttonVisible(),true,'protocol start must be visible and clickable above navigation');
await page.locator('#pdStart').click();await check('session');await page.locator('#timerToggle').click();const t1=await page.locator('#timerTime').textContent();await page.waitForTimeout(1200);assert.notEqual(await page.locator('#timerTime').textContent(),t1);
for(const view of ['plan','progress','community','me']){await page.locator(`[data-tab=${view}]`).click();await check(view);}
await page.locator('#menuCheckin').click();
await page.locator('[data-ci=sleep] [data-v="4"]').click();await page.locator('#ciNote').fill('Browser test');await page.locator('#ciSave').click();
const checkin=await page.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('protocolsOs.v1')).checkins).at(-1));assert.equal(checkin.sleep,4);assert.equal(checkin.note,'Browser test');
await page.locator('#menuSleep').click();assert.equal(await page.locator('#sheetRoot .sheet').count(),1);await page.keyboard.press('Escape');assert.equal(await page.locator('#sheetRoot .sheet').count(),0);
await page.locator('#menuCms').click();await check('admin');const cmsId=await page.locator('#cmsList [data-cms-open]').first().getAttribute('data-cms-open');await page.locator('#cmsList [data-cms-open]').first().click();await page.locator('#cmsTitle').fill('Browser test title');await page.locator('#cmsSave').click();
assert.equal(await page.evaluate(id=>JSON.parse(localStorage.getItem('protocolsOs.v1')).cmsOverrides[id].title,cmsId),'Browser test title');
await page.locator('[data-tab=me]').click();await check('me');
await page.locator('#setAppearance [data-v=light]').click();await check('me');assert.equal(await page.locator('html').getAttribute('data-theme'),'light');
await page.locator('#setLang [data-v=fa]').click();await check('me');assert.equal(await page.locator('[data-tab=home] small').textContent(),'خانه');
await page.setViewportSize({width:320,height:640});for(const view of ['home','library','plan','me']){await page.locator(`[data-tab=${view}]`).click();await check(view);}
await page.locator('#menuCheckin').click();const sheetSize=await page.locator('.sheet').evaluate(el=>[el.scrollWidth,el.clientWidth]);assert.ok(sheetSize[0]<=sheetSize[1]+1,`320px sheet overflow: ${sheetSize}`);await page.locator('[data-ci=focus] [data-v="5"]').click();await page.locator('#ciSave').click();
await page.locator('[data-tab=library]').click();await page.locator('#libList [data-open]').first().click();await check('protocol');assert.equal(await buttonVisible(),true,'320px protocol start must be visible');
assert.deepEqual(errors,[]);
await page.goto(new URL('design/',base).href,{waitUntil:'domcontentloaded'});assert.equal(await page.locator('.mock').count(),24);assert.equal(await page.locator('.mock img').first().evaluate(img=>img.complete && img.naturalWidth>0),true,'gallery image loaded');await page.locator('.back').click();assert.ok(page.url().startsWith(base));
const onboarding=await browser.newContext({viewport:{width:390,height:844}});const welcome=await onboarding.newPage();
await welcome.goto(base,{waitUntil:'domcontentloaded'});await welcome.waitForTimeout(2200);
for(let step=0;step<5;step++) await welcome.locator('.ob-step.active .ob-next').click();
await welcome.locator('#obFinish').click();await welcome.locator('#view-home.active').waitFor();
await welcome.evaluate(()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(new Error('service worker not ready')),10000))]));
const offlineCached=await welcome.evaluate(async()=>!!(await caches.match('./assets/art/a15-premium.jpg')));assert.equal(offlineCached,true,'offline artwork cache');
await onboarding.setOffline(true);await welcome.reload({waitUntil:'domcontentloaded'});await welcome.waitForTimeout(2200);await welcome.locator('#view-home.active').waitFor();
await browser.close();console.log('PASS: Chromium onboarding, navigation, timer, check-in, CMS, sheet escape, gallery, responsive layout, light theme, Persian and offline reload');
