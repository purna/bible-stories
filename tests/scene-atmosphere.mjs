import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {applySceneAtmosphere,inferSetting} from '../scripts/completion/scene-atmosphere.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const ids=new Set(),profiles=new Set(),owners=new Set();
let pages=0,stars=0,glowing=0;
for(const {story} of read('__docs/story-qa/summary.json').stories){
 const owner=story==='Abraham/Babel'?'Abraham':story;
 owners.add(owner);
 for(const a of read(story+'/data/manifest.json').acts){
  for(const line of read(story+'/data/'+a.file).lines){
   const layers=Object.fromEntries(Object.entries(line.sceneLayers).map(([k,p])=>[k,fs.readFileSync(path.join(story,p),'utf8')]));
   const setting=inferSetting(layers.background);profiles.add(setting);
   for(const svg of Object.values(layers)){
    assert.match(svg,/data-bible-atmosphere="1"/);
    assert.ok(svg.includes('data-depth-profile="'+setting+'"'));
    const local=new Set();
    for(const [,id] of svg.matchAll(/\bid="(depth-[^"]+)"/g)){
     assert.ok(!ids.has(id),'Duplicate atmospheric ID '+id);ids.add(id);local.add(id);
    }
    for(const [,id] of svg.matchAll(/url\(#(depth-[^)]+)\)/g))assert.ok(local.has(id),'Unresolved '+id);
   }
   assert.match(layers.background,/<feGaussianBlur\b/);
   assert.match(layers.background,/<feMerge\b/);
   assert.strictEqual(applySceneAtmosphere(layers),layers,'Idempotent migration');
   if(setting==='stars'){
    stars++;
    assert.doesNotMatch(layers.background,/data-depth-added=/,'No star-field haze');
    assert.doesNotMatch(layers.foreground,/data-depth-wrap=|data-depth-added=/,'No celestial vignette or foreground blur');
    assert.doesNotMatch(layers.background,/<g data-depth-wrap="true"[^>]+>\s*<circle\b/,'Stars remain unfiltered');
   }else assert.match(layers.foreground,/<feGaussianBlur\b/);
   if(layers.middleGround.includes('-flame')){glowing++;assert.match(layers.middleGround,/<feMergeNode in="SourceGraphic"\/>/);}
   pages++;
  }
 }
}
for(const owner of owners)assert.match(fs.readFileSync(owner+'/sw.js','utf8'),/-depth1/);
assert.match(fs.readFileSync('sw.js','utf8'),/-depth1/);
assert.ok(stars>0&&glowing>0&&profiles.size>10);
console.log(`Passed ${pages} atmospheric panels, ${ids.size} unique filter/gradient IDs, ${profiles.size} profiles, ${stars} sharp star fields and ${glowing} local flame glows.`);
