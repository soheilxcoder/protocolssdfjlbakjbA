import {JSDOM, ResourceLoader, VirtualConsole} from 'jsdom';
import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
class Assets extends ResourceLoader { fetch(url){const name=new URL(url).pathname.split('/').pop(); return ['data.js','app.js','styles.css'].includes(name)?Promise.resolve(fs.readFileSync(path.join(root,'docs',name))):null;} }
const vc=new VirtualConsole();const errors=[];vc.on('jsdomError',e=>{if(!e.message.includes('Not implemented')) errors.push(e.message)});
const dom=new JSDOM(fs.readFileSync(path.join(root,'docs/index.html'),'utf8'),{url:'http://localhost:8000/',resources:new Assets(),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window;await new Promise(r=>setTimeout(r,2200));
const click=s=>w.document.querySelector(s).click();click('#obSkip');
const state=JSON.parse(w.localStorage.getItem('protocolsOs.v1'));Object.assign(state,{steps:{'2026-01-01':5000},focusLog:[{quality:4}],weeklyFeel:{week:['Exercise']},done:{'2026-01-01':['sleep-1']},notes:{'sleep-1':'keep'}});
w.localStorage.setItem('protocolsOs.v1',JSON.stringify(state));dom.window.close();
const d2=new JSDOM(fs.readFileSync(path.join(root,'docs/index.html'),'utf8'),{url:'http://localhost:8000/',resources:new Assets(),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){w.localStorage.setItem('protocolsOs.v1',JSON.stringify(state));}});
await new Promise(r=>setTimeout(r,2200));d2.window.document.querySelector('#menuResetDemo').click();d2.window.document.querySelector('#resetDemoConfirm').click();
const result=JSON.parse(d2.window.localStorage.getItem('protocolsOs.v1'));assert.deepEqual(result.steps,{});assert.deepEqual(result.focusLog,[]);assert.deepEqual(result.weeklyFeel,{});assert.deepEqual(result.done,{});assert.equal(result.notes['sleep-1'],'keep');assert.deepEqual(result.plan,state.plan);assert.deepEqual(errors,[]);d2.window.close();console.log('PASS: clearing progress removes steps, focus ratings and weekly feedback while preserving plan and notes');
