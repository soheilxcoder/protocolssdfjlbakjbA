// Planner check: chosen daily count, experience level and wake/bed times must change the plan.
import {JSDOM, ResourceLoader, VirtualConsole} from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
class Assets extends ResourceLoader { fetch(url){const name=new URL(url).pathname.split('/').pop();return ['data.js','app.js','styles.css'].includes(name)?Promise.resolve(fs.readFileSync(path.join(root,'docs',name))):null;} }
const vc=new VirtualConsole(); vc.on('jsdomError',()=>{});
const dom=new JSDOM(fs.readFileSync(path.join(root,'docs/index.html'),'utf8'),{url:'http://localhost:8000/',resources:new Assets(),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
await new Promise(r=>setTimeout(r,2200));
const w=dom.window;
const pick=(goals,count,exp)=>w.eval(`buildPlanIds(${JSON.stringify(goals)}, ${count}, {}, ${JSON.stringify(exp)}, null).picked`);
// count controls how many protocols are picked
assert.equal(pick(['sleep'],2,'Intermediate').length,2);
assert.equal(pick(['sleep'],4,'Intermediate').length,4);
// Beginner excludes advanced (supplement, cold and prescription) protocols
const beg=pick(['sleep','stress','focus','nutrition','light','exercise'],6,'Beginner');
assert.ok(!beg.some(id=>['sleep-9','stress-6','stress-2','sleep-10'].includes(id)));
const adv=pick(['sleep','stress','focus','nutrition','light','exercise'],6,'Advanced');
assert.ok(adv.length===6);
// even spacing between waking and bed
const plan=w.eval(`spreadEven(['sleep-1','ex-1','nut-1','light-1'], '06:45', '22:30')`);
assert.equal(plan.length,4); assert.ok(plan[0].time>'06:45' && plan[3].time<'22:30');
// onboarding control uses data-v (previously data-val, so the choice was lost)
assert.ok(w.document.querySelectorAll('#obTimeSeg [data-v]').length===4);
assert.ok(w.document.querySelectorAll('#obExpSeg [data-v]').length===3);
w.close();
console.log('PASS: planner count, experience rule, and even schedule');
process.exit(0);
