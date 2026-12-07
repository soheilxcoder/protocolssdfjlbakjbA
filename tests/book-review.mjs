import {JSDOM, ResourceLoader, VirtualConsole} from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
class Assets extends ResourceLoader { fetch(url){const name=new URL(url).pathname.split('/').pop();return ['data.js','app.js','styles.css'].includes(name)?Promise.resolve(fs.readFileSync(path.join(root,'docs',name))):null;} }
const vc=new VirtualConsole(), errors=[];vc.on('jsdomError',e=>{if(!e.message.includes('Not implemented'))errors.push(e.message)});
const dom=new JSDOM(fs.readFileSync(path.join(root,'docs/index.html'),'utf8'),{url:'http://localhost:8000/',resources:new Assets(),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
await new Promise(r=>setTimeout(r,2200));
const w=dom.window, d=w.document;
d.querySelector('#obSkip').click();
const items=w.eval('PROTOCOLS');
for(let n=1;n<=11;n++){
  const p=items.find(x=>x.id===`sleep-${n}`);
  assert.equal(p.ev,0);assert.equal(p.evl,'Not reviewed');
  assert.match(p.refs[0],/PDF pages .*primary studies not independently reviewed/);
  assert.ok(p.steps.length>0 && p.steps.every(s=>Number(s[2])>0));
}
const p6=items.find(x=>x.id==='sleep-6');
assert.equal(p6.timing,'Evening');assert.equal(w.eval("slotTime(byId('sleep-6'),'07:00','23:00')"),'22:00');
assert.match(p6.steps[1][1],/Do not set an alarm/);
assert.match(items.find(x=>x.id==='sleep-11').steps[2][1],/lacks a clinical trial/);
assert.match(items.find(x=>x.id==='sleep-10').safety,/Do not start, stop/);
d.querySelector('[data-tab=library]').click();
const filter=d.querySelector('#libEv');filter.value='Not reviewed';filter.dispatchEvent(new w.Event('change'));
assert.equal(d.querySelectorAll('#libList [data-open]').length,11);
d.querySelector('#libList [data-open="sleep-1"]').click();
assert.match(d.querySelector('#pdEvidence').textContent,/Not independently reviewed/);
assert.doesNotMatch(d.querySelector('#pdEvidence').textContent,/Controlled studies|Science level/);
assert.match(d.querySelector('#pdSafety').textContent,/Never stare/);
assert.deepEqual(errors,[]);
dom.window.close();
console.log('PASS: 11 book-checked sleep protocols, honest evidence state, safety, filtering, and pre-wake planning');
