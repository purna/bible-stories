import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import {revisions} from '../scripts/completion/legacy-editorial.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
let panels=0,edits=0;
for(const story of ['David','Noah','Elijah','Gideon','Daniel','Adam','Jonah','Ruth','Deborah']){
 const manifest=read(story+'/data/manifest.json'),cache=new Set(read(story+'/precache-manifest.json').urls);
 const paths=new Set(),hashes=new Set();
 for(const a of manifest.acts){
  const d=read(story+'/data/'+a.file);
  for(const [i,l] of d.lines.entries()){
   assert.ok(l.cite&&l.readAloud,l.id);assert.ok(l.sceneLayers,l.id);
   for(const layer of ['background','middleGround','foreground']){
    const p=l.sceneLayers[layer];assert.ok(p&&!paths.has(p)&&cache.has(p),story+': '+p);paths.add(p);
    const svg=fs.readFileSync(path.join(story,p),'utf8');assert.match(svg,/viewBox="0 0 1920 1080"/);
    const hash=crypto.createHash('sha256').update(svg.replace(/<title>.*?<\/title>/,'').replace(/aria-label="[^"]*"/,'')).digest('hex');assert.ok(!hashes.has(hash),'Identical artwork: '+p);hashes.add(hash);
   }
   const rev=revisions[story]?.[a.id]?.[i+1];
   if(rev){assert.equal(l.cite,rev[0]);assert.equal((l.items||[l]).find(x=>!x.sfx&&x.type!=='sfx').text,rev[1]);edits++;}
   panels++;
  }
 }
}
assert.equal(panels,506);assert.equal(edits,196);
const totals=read('__docs/story-qa/summary.json').totals;
for(const field of ['completeLayers','uniquePanels','motion','narration','sfx'])assert.equal(totals[field],totals.panels,field);
assert.equal(totals.missingCite,0);assert.equal(totals.missingAudio,0);
console.log('Verified '+panels+' distinct legacy panels, '+panels*3+' unique SVG links and '+edits+' editorial changes.');
