import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
let total=0;
for(const [story,expected] of [['Abraham',40],['Abraham/Babel',20],['Enoch',28],['Moses',60],['Jacob',40],['Joseph',40],['Joshua',40],['Hannah',32],['Samuel',40],['Elisha',36],['Job',40],['Isaiah',36],['Jeremiah',40],['Esther',40],['Nehemiah',40]]){
 const owner=story==='Abraham/Babel'?'Abraham':story, cache=new Set(read(owner+'/precache-manifest.json').urls),unique=new Set(),hashes=new Set();
 const manifest=read(story+'/data/manifest.json');
 let count=0;
 for(const a of manifest.acts){
  const act=read(story+'/data/'+a.file);
  for(const line of act.lines){
   assert.ok(line.cite,line.id+' missing cite');
   assert.equal(line.readAloud,true);
   assert.ok(line.items.some(i=>!i.sfx&&i.text&&i.entryFx));
   assert.ok(fs.existsSync(path.resolve(story,line.audioSfx)));
   assert.ok(cache.has(path.relative(owner,path.resolve(story,line.audioSfx))));
   for(const layer of ['background','middleGround','foreground']){
    const ref=line.sceneLayers[layer];assert.ok(ref&&!unique.has(ref),ref);unique.add(ref);
    assert.ok(cache.has(path.relative(owner,path.resolve(story,ref))),ref);
    const svg=fs.readFileSync(path.resolve(story,ref),'utf8');
    assert.match(svg,/viewBox="0 0 1920 1080"/);
    assert.match(svg,/aria-label="[^"]+"/);
    const hash=crypto.createHash('sha256').update(svg.replace(/<title>.*?<\/title>/,'').replace(/aria-label="[^"]*"/,'')).digest('hex');
    assert.ok(!hashes.has(hash),'Duplicate layer content: '+ref);hashes.add(hash);
   }
   count++;
  }
 }
 assert.equal(count,expected);assert.equal(unique.size,count*3);total+=count;
 console.log(story+': '+count+' referenced individual panels and '+unique.size+' cached SVGs');
}
console.log('Passed '+total+' page compositions, '+total*3+' layer links and shared sound references.');

// Adam uses a legacy reader; verify the new ending without requiring the shared readAloud flag.
const adam=read('Adam/data/manifest.json'),adamCache=new Set(read('Adam/precache-manifest.json').urls);
const adamPages=adam.acts.flatMap(a=>read('Adam/data/'+a.file).lines);
assert.equal(adamPages.length,51);
assert.ok(adamPages.every(l=>l.cite?.startsWith('Genesis ')));
const ending=read('Adam/data/'+adam.acts.at(-1).file);
assert.equal(ending.lines.length,4);
const adamLayers=new Set();
for(const line of ending.lines){
 assert.ok(line.audioSfx&&adamCache.has(line.audioSfx)&&fs.existsSync(path.resolve('Adam',line.audioSfx)));
 for(const layer of ['background','middleGround','foreground']){
  const ref=line.sceneLayers[layer];assert.ok(ref&&!adamLayers.has(ref)&&adamCache.has(ref)&&fs.existsSync(path.resolve('Adam',ref)));adamLayers.add(ref);
 }
}
assert.equal(adamLayers.size,12);
console.log('Adam: 51 cited panels, four individually illustrated ending panels and 12 cached SVGs.');
