import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const css=fs.readFileSync(path.join(root,'docs/styles.css'),'utf8');
const sw=fs.readFileSync(path.join(root,'docs/sw.js'),'utf8');
const images=[...css.matchAll(/url\(["']?(assets\/art\/[^"')]+)["']?\)/g)].map(x=>x[1]);
assert.equal(new Set(images).size,15,'expected all fifteen decorative images');
for(const image of images){assert.ok(fs.statSync(path.join(root,'docs',image)).size>0,`missing ${image}`);assert.ok(sw.includes(`'./${image}'`),`not cached: ${image}`);}
const homeCards=['assets/art/a16-all-protocols.jpg','assets/art/a17-collections.jpg','assets/art/a18-experiments.jpg'];
const app=fs.readFileSync(path.join(root,'docs/app.js'),'utf8');
for(const image of homeCards){assert.ok(fs.statSync(path.join(root,'docs',image)).size>0,`missing ${image}`);assert.ok(sw.includes(`'./${image}'`),`not cached: ${image}`);assert.ok(app.includes(image),`not used in app: ${image}`);}
const protocolIds=['sleep-1','sleep-2','sleep-3','sleep-4','sleep-5','sleep-6','sleep-7','sleep-8','sleep-9','sleep-11'];
for(const id of protocolIds){const image=`assets/art/protocols/${id}.jpg`;assert.ok(fs.statSync(path.join(root,'docs',image)).size>0,`missing ${image}`);assert.ok(sw.includes(`'./${image}'`),`not cached: ${image}`);assert.ok(app.includes(`'${id}'`),`not mapped: ${id}`);}
console.log('PASS: home assets and ten protocol images exist, are mapped, and are cached');
