import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const stories=read('__docs/story-qa/summary.json').stories;
let panels=0, layers=0, games=0;
for(const {story} of stories){
 const manifest=read(story+'/data/manifest.json');
 const owner=story==='Abraham/Babel'?'Abraham':story;
 const cache=new Set(read(owner+'/precache-manifest.json').urls);
 const unique=new Set();
 for(const a of manifest.acts){
  const act=read(story+'/data/'+a.file),chapterAssets=new Set();
  for(const line of act.lines){
   assert.ok(line.cite,story+': '+line.id+' missing reference');
   assert.ok(line.readAloud,story+': '+line.id+' missing read-aloud request');
   let animated=false;
   for(const key of ['background','middleGround','foreground']){
    const ref=line.sceneLayers?.[key];assert.ok(ref,story+': '+line.id+' missing '+key);
    assert.ok(!unique.has(ref),story+': repeated layer '+ref);
    unique.add(ref);chapterAssets.add(ref);
    const file=path.join(story,ref);
    assert.ok(cache.has(path.relative(owner,file)),file+' not cached');
    const svg=fs.readFileSync(file,'utf8');
    assert.match(svg,/<svg\b/);assert.match(svg,/<\/svg>/);
    animated ||= /<animate(?:Transform|Motion)?\b|@keyframes|data-depth\s*=/i.test(svg);
    layers++;
   }
   assert.ok(animated,story+': '+line.id+' has no animation hint');
   panels++;
  }
  if(act.completionGame){
   for(const scene of act.completionGame.scenes)for(const ref of scene.art)assert.ok(chapterAssets.has(ref),story+': '+a.id+' game uses old scene '+ref);
   games++;
  }
 }
}
assert.equal(stories.length,24);assert.equal(layers,panels*3);assert.equal(games,183);
console.log('Passed '+panels+' distinct animated page mappings, '+layers+' SVG cache references and '+games+' chapter-game art mappings.');
