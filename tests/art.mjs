import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const css=fs.readFileSync(path.join(root,'docs/styles.css'),'utf8');
const sw=fs.readFileSync(path.join(root,'docs/sw.js'),'utf8');
const images=[...css.matchAll(/url\(["']?(assets\/art\/[^"')]+)["']?\)/g)].map(x=>x[1]);
assert.equal(new Set(images).size,15,'expected all fifteen decorative images');
for(const image of images){assert.ok(fs.statSync(path.join(root,'docs',image)).size>0,`missing ${image}`);assert.ok(sw.includes(`'./${image}'`),`not cached: ${image}`);}
const homeCards=['assets/art/a16-all-protocols.webp','assets/art/a17-collections.webp','assets/art/a18-experiments.webp'];
const app=fs.readFileSync(path.join(root,'docs/app.js'),'utf8');
for(const image of homeCards){assert.ok(fs.statSync(path.join(root,'docs',image)).size>0,`missing ${image}`);assert.ok(sw.includes(`'./${image}'`),`not cached: ${image}`);assert.ok(app.includes(image),`not used in app: ${image}`);}
const protocolIds=['sleep-1','sleep-2','sleep-3','sleep-4','sleep-5','sleep-6','sleep-7','sleep-8','sleep-9','sleep-10','sleep-11','sleep-12','sleep-13','sleep-14','sleep-15','ex-1','ex-2','ex-3','ex-4','stress-1','stress-2','stress-3','stress-4','stress-5','stress-6','nut-1','nut-2','nut-3','nut-4','nut-5','nut-6','nut-7','light-1','light-2','light-3','light-4','light-5','focus-1','focus-2','focus-3','focus-4','focus-5','focus-6','growth-1','growth-2','growth-3','growth-4'];
for(const id of protocolIds){const image=`assets/art/protocols/${id}.webp`;assert.ok(fs.statSync(path.join(root,'docs',image)).size>0,`missing ${image}`);assert.ok(sw.includes(`'./${image}'`),`not cached: ${image}`);assert.ok(app.includes(`'${id}'`),`not mapped: ${id}`);}
const hashes=protocolIds.map(id=>createHash('sha256').update(fs.readFileSync(path.join(root,'docs/assets/art/protocols',`${id}.webp`))).digest('hex'));assert.equal(new Set(hashes).size,protocolIds.length,'each protocol needs a distinct image');
const collectionIds=['better-sleep','morning-routine','deep-focus','stress-reset','travel','foundation'];
const data=fs.readFileSync(path.join(root,'docs/data.js'),'utf8');
const actual=vm.runInNewContext(`${data}
;({protocols:PROTOCOLS.map(p=>p.id),collections:COLLECTIONS.map(c=>c.id)})`);
assert.deepEqual([...actual.protocols].sort(),[...protocolIds].sort(),'every data protocol has dedicated artwork');
assert.deepEqual([...actual.collections].sort(),[...collectionIds].sort(),'every data collection has dedicated artwork');
const collectionHashes=[];
for(const id of collectionIds){const image=`assets/art/collections/${id}.webp`;assert.ok(fs.statSync(path.join(root,'docs',image)).size>0,`missing ${image}`);assert.ok(sw.includes(`'./${image}'`),`not cached: ${image}`);assert.ok(app.includes(`'${id}'`),`not mapped: ${id}`);collectionHashes.push(createHash('sha256').update(fs.readFileSync(path.join(root,'docs',image))).digest('hex'));}
assert.equal(new Set([...hashes,...collectionHashes]).size,53,'protocol and collection artwork must be distinct');
// Verify real WebP data and gallery targets, not just file extensions.
const dirs=['docs/assets/art','docs/assets/art/protocols','docs/assets/art/collections','docs/design/mockups'];
const artFiles=dirs.flatMap(dir=>fs.readdirSync(path.join(root,dir),{withFileTypes:true}).filter(e=>e.isFile()).map(e=>path.join(root,dir,e.name)));
assert.equal(artFiles.length,95,'all 71 app images and 24 mockups must be present');
for(const file of artFiles){
  assert.equal(path.extname(file),'.webp',`unexpected image format: ${file}`);
  const buf=fs.readFileSync(file);assert.equal(buf.toString('ascii',0,4),'RIFF',`not RIFF: ${file}`);assert.equal(buf.toString('ascii',8,12),'WEBP',`not WebP: ${file}`);
  if(!file.includes(`${path.sep}design${path.sep}`)) assert.ok(sw.includes(`'./${path.relative(path.join(root,'docs'),file).split(path.sep).join('/')}'`),`not cached: ${file}`);
}
const gallery=fs.readFileSync(path.join(root,'docs/design/index.html'),'utf8');
const galleryImages=[...gallery.matchAll(/<img src="(mockups\/[^"\s]+)"/g)].map(m=>m[1]);
assert.equal(new Set(galleryImages).size,24,'gallery should reference 24 distinct images');
for(const image of galleryImages){assert.ok(fs.existsSync(path.join(root,'docs/design',image)),`missing gallery image: ${image}`);assert.ok(gallery.includes(`href="${image}"`),`broken gallery link: ${image}`);}
console.log('PASS: 95 valid WebP files, 71 cached app images, all protocol/collection mappings and 24 gallery links');
