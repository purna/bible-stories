import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {applyCosmicScene,cosmicSeeds} from '../scripts/completion/cosmic-scene.mjs';
const expected=new Set(cosmicSeeds),found=new Set(),globalIds=new Set();let spirals=0;
for(const story of ['Adam','Abraham','Job']){
 const m=JSON.parse(fs.readFileSync(story+'/data/manifest.json'));
 const cache=new Set(JSON.parse(fs.readFileSync(story+'/precache-manifest.json')).urls);
 for(const a of m.acts)for(const l of JSON.parse(fs.readFileSync(story+'/data/'+a.file)).lines){
  const layers=Object.fromEntries(Object.entries(l.sceneLayers).map(([k,p])=>[k,fs.readFileSync(path.join(story,p),'utf8')]));
  if(!layers.background.includes('data-cosmic-scene="1"'))continue;
  const seed=Number(layers.background.match(/(?:pat(\d+)-sky|cosmic-(\d+)-(?:dark|main|disc))/)?.slice(1).find(Boolean));assert.ok(expected.has(seed)&&!found.has(seed));found.add(seed);
  assert.strictEqual(applyCosmicScene(layers,seed),layers);
  for(const [k,v] of Object.entries(layers)){
   assert.ok(cache.has(l.sceneLayers[k]));
   const ids=new Set();for(const [,id] of v.matchAll(/\bid="([^"]+)"/g)){assert.ok(!ids.has(id)&&!globalIds.has(id),id);ids.add(id);globalIds.add(id);}
   for(const [,id] of v.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.has(id),story+' '+k+' unresolved ID '+id);
  }
  if(seed===25006||[142,143,10073].includes(seed)){assert.match(layers.background,/data-galaxy="spiral"/);assert.match(layers.background,/<feDisplacementMap/);spirals++;}
  else assert.doesNotMatch(layers.background,/data-galaxy|data-cosmic-stars/);
 }
}
assert.equal(found.size,7);assert.equal(spirals,4);
console.log('7 selected cosmic scenes, 4 spiral-galaxy compositions, unique inline IDs, offline references and idempotency passed.');
