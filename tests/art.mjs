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
console.log('PASS: fifteen decorative image assets exist and are included in the offline cache');
