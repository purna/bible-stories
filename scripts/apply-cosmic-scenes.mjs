import fs from 'node:fs';
import path from 'node:path';
import {applyCosmicScene,cosmicSeeds} from './completion/cosmic-scene.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const selected=new Set(cosmicSeeds),seen=new Set(),result=[];
for(const story of ['Adam','Abraham','Job']){
 for(const a of read(story+'/data/manifest.json').acts){
  for(const [i,l] of read(story+'/data/'+a.file).lines.entries()){
   const files=Object.fromEntries(Object.entries(l.sceneLayers).map(([k,p])=>[k,path.join(story,p)]));
   const layers=Object.fromEntries(Object.entries(files).map(([k,p])=>[k,fs.readFileSync(p,'utf8')]));
   const seed=Number(layers.background.match(/(?:pat(\d+)-sky|cosmic-(\d+)-(?:dark|main|disc))/)?.slice(1).find(Boolean));
   if(!selected.has(seed))continue;
   if(seen.has(seed))throw Error('Duplicate galaxy seed '+seed);seen.add(seed);
   const next=applyCosmicScene(layers,seed);result.push({story,chapter:a.name,page:i+1,files,next});
  }
 }
}
if(seen.size!==selected.size)throw Error('Not all cosmic pages found: '+[...selected].filter(n=>!seen.has(n)));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for(const r of result)for(const [k,p] of Object.entries(r.files))if(fs.readFileSync(p,'utf8')!==r.next[k])fs.writeFileSync(p,r.next[k]);
const review='__docs/story-qa/cosmic-preview.html';
fs.writeFileSync(review,'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cosmic scene review</title><style>body{background:#101724;color:#eee;font:16px/1.55 system-ui;margin:0}main{max-width:1200px;margin:auto;padding:20px}a{color:#bcd4eb}.scene{position:relative;aspect-ratio:16/9;background:#050914;overflow:hidden;border-radius:8px}.scene img{position:absolute;inset:0;width:100%;height:100%}article{margin:28px 0}</style><main><a href="index.html">← Story QA</a><h1>Cosmic scenes</h1><p>Original vector galaxies and diffuse light, with sharp stars. The Creation panels are symbolic illustrations, not a scientific chronology.</p>'+result.map(r=>'<article><h2>'+esc(r.story+' · '+r.chapter+' · Page '+r.page)+'</h2><div class="scene">'+['background','middleGround','foreground'].map(k=>'<img alt="'+k+'" src="'+esc(path.relative(path.dirname(review),r.files[k]))+'">').join('')+'</div></article>').join('')+'</main></html>\n');
console.log('Updated '+result.length+' selected scenes; '+review);
