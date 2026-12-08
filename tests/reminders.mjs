// Reminder text check: the title names the protocol; the body gives the time and the first action only.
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
const r=w.eval(`reminderText({id:'sleep-1', time:'07:00'})`);
assert.equal(r.title,'View Sunlight as Soon as Possible After Waking');
assert.equal(r.body,'07:00 · Go outside in the morning');
assert.ok(r.body.length<80,'reminder body must be short');
console.log('PASS: reminder names the protocol and gives the time and first action');
w.close(); process.exit(0);
