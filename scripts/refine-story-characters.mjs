// Replaces only exact matches for the previous shared figure silhouette.
import fs from 'node:fs';
import path from 'node:path';
import {refineCharacterLayer,characterSamples} from './complete-patriarchs.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const apply=process.argv.includes('--apply');
if(!apply&&!process.argv.includes('--preview-only'))throw Error('Use --preview-only or --apply');
const stories=fs.readdirSync('.').filter(s=>/^[A-Z]/.test(s)&&s!=='TestStory'&&fs.existsSync(s+'/data/manifest.json')).concat('Abraham/Babel');
const work=[],owners=new Set(),stats={};let already=0,panels=0;
for(const story of stories){
 for(const [chapter,a] of read(story+'/data/manifest.json').acts.entries()){
  for(const [i,l] of read(story+'/data/'+a.file).lines.entries()){
   const file=path.join(story,l.sceneLayers.middleGround),before=fs.readFileSync(file,'utf8');
   const result=refineCharacterLayer(before,{story,chapter});
   panels++;already+=(before.match(/data-character-art="2"/g)||[]).length;
   if(result.count){
    stats[story]=(stats[story]||0)+result.count;
    owners.add(story==='Abraham/Babel'?'Abraham':story);
    work.push({story,chapter,page:i+1,title:a.name,file,before,after:result.svg,count:result.count,l});
   }
  }
 }
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const data=xml=>'data:image/svg+xml;base64,'+Buffer.from(xml).toString('base64');
const keys=['background','middleGround','foreground'];
function scene(r,mid){
 return '<div class="scene">'+keys.map(k=>'<img alt="" src="'+data(k==='middleGround'?mid:fs.readFileSync(path.join(r.story,r.l.sceneLayers[k]),'utf8'))+'">').join('')+'</div>';
}
const picks=[
 ['David',0,'david'],['David',6,'david'],['Noah',0,'noah'],['Elijah',0,'elijah'],['Gideon',0,'gideon'],
 ['Hannah',null,'samuel'],['Samuel',null,'samuel'],['Daniel',null,'daniel'],['Esther',null,'esther'],['Moses',null,'moses'],['Abraham',null,'abram'],['Adam',null,'eve']
].map(([story,chapter,key])=>work.find(r=>r.story===story&&(chapter===null||r.chapter===chapter)&&r.after.includes('data-character="'+key+'"'))).filter(Boolean);
const wrapCharacter=s=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -265 200 285" width="200" height="285">'+s+'</svg>';
const samples=characterSamples();
if(work.length)fs.writeFileSync('__docs/story-qa/character-preview.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Character continuity — Bible Stories</title><style>*{box-sizing:border-box}body{margin:0;background:#211f20;color:#f3e9d9;font:16px/1.5 system-ui}main{max-width:1440px;margin:auto;padding:24px}a{color:#efd091}h1,h2,p{margin:0 0 10px}article{padding:16px;margin:16px 0;border:1px solid #685b4d;border-radius:12px;background:#302a26}.pair{display:grid;grid-template-columns:1fr 1fr;gap:14px}figure{margin:0}.scene{aspect-ratio:16/9;position:relative;overflow:hidden;border-radius:6px}.scene img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}figcaption{margin:5px 0;color:#d9c8b2}.cast{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.cast figure{background:#e5d4b9;color:#3b2e29;border-radius:8px;padding:8px;text-align:center}.cast img{width:100%;height:155px;object-fit:contain}.cast figcaption{color:#3b2e29}.castpair{display:grid;grid-template-columns:1fr 1fr}@media(max-width:700px){main{padding:12px}.pair{grid-template-columns:1fr}}</style><main><a href="index.html">Story QA</a><h1>Character continuity</h1><p>Provisional costumes and faces, not historical portraits. Original placement and motion are preserved. The gallery is a review aid, not visual approval.</p><h2>In-scene comparisons</h2>'+picks.map(r=>'<article><h2>'+esc(r.story+' · '+r.title+' · Page '+r.page)+'</h2><div class="pair"><figure>'+scene(r,r.before)+'<figcaption>Before</figcaption></figure><figure>'+scene(r,r.after)+'<figcaption>Refined character art</figcaption></figure></div></article>').join('')+'<h2>Shared cast — before / after</h2><div class="cast">'+samples.map(r=>'<figure><div class="castpair"><img loading="lazy" alt="Before" src="'+data(wrapCharacter(r.before))+'"><img loading="lazy" alt="Refined" src="'+data(wrapCharacter(r.after))+'"></div><figcaption>'+esc(r.key)+'</figcaption></figure>').join('')+'</div></main></html>\n');
if(apply){
 for(const r of work)fs.writeFileSync(r.file,r.after);
 if(work.length){
  for(const owner of owners){
   const p=owner+'/sw.js',old=fs.readFileSync(p,'utf8');
   const next=old.replace(/(const (?:STORY_CACHE_VERSION|CACHE_NAME) = ')([^']+)(';)/,(_,a,b,c)=>a+(b.includes('-cast2')?b:b+'-cast2')+c);
   if(old===next&&!old.includes('-cast2'))throw Error('Unknown worker version '+p);
   if(old!==next)fs.writeFileSync(p,next);
  }
  const p='sw.js',old=fs.readFileSync(p,'utf8');
  fs.writeFileSync(p,old.replace(/(const CACHE_VERSION = ')([^']+)(';)/,(_,a,b,c)=>a+(b.includes('-cast2')?b:b+'-cast2')+c));
 }
}
console.log(JSON.stringify({apply,panels,changedPanels:work.length,actors:work.reduce((n,r)=>n+r.count,0),already,cast:samples.length,stats,gallery:picks.length},null,2));
