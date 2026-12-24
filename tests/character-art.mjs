import assert from 'node:assert/strict';
import fs from 'node:fs';
import {art,refineCharacterLayer,characterSamples} from '../scripts/complete-patriarchs.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
let figures=0,panels=0,empty=0,youngSamuel=0,kingDavid=0;
for(const {story} of read('__docs/story-qa/summary.json').stories){
 const manifest=read(story+'/data/manifest.json');
 for(const [chapter,a] of manifest.acts.entries())for(const l of read(story+'/data/'+a.file).lines){
  const svg=fs.readFileSync(story+'/'+l.sceneLayers.middleGround,'utf8');
  assert.deepEqual(refineCharacterLayer(svg,{story,chapter}),{svg,count:0});
  assert.doesNotMatch(svg,/rx="52" ry="11" fill="#453b32"|rx="58" ry="13" fill="#40332c"/);
  const chars=[...svg.matchAll(/data-character="([^"]+)" data-character-stage="([^"]+)" data-character-art="2"/g)];
  if(chars.length)panels++;else empty++;
  figures+=chars.length;
  for(const [,key,stage] of chars){
   if(key==='samuel'&&stage==='child'){assert.ok(['Hannah','Samuel'].includes(story));youngSamuel++;}
   if(key==='david'&&stage==='king'){assert.equal(story,'David');assert.ok(chapter>=6);kingDavid++;}
  }
 }
 const owner=story==='Abraham/Babel'?'Abraham':story;
 assert.match(fs.readFileSync(owner+'/sw.js','utf8'),/-cast2/);
}
assert.ok(figures>=2282&&panels>=1037&&youngSamuel>0&&kingDavid>0);
assert.match(fs.readFileSync('sw.js','utf8'),/-cast2/);
const samples=characterSamples();assert.equal(new Set(samples.map(s=>s.key)).size,samples.length);
for(const s of samples){assert.notEqual(s.before,s.after);assert.match(s.after,/data-character-art="2"/);}
const future=art('city','david,saul','test',765,{story:'David',chapter:7});
assert.match(future.middleGround,/data-character="david" data-character-stage="king"/);
assert.match(future.middleGround,/data-character="saul"/);
assert.ok(fs.existsSync('__docs/story-qa/character-preview.html'));
console.log({figures,panels,empty,youngSamuel,kingDavid,cast:samples.length});
