// Run from any directory: node scripts/apply-scene-atmosphere.mjs --preview-only
// or --apply. Only the existing SVG layers are changed, never story JSON.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {applySceneAtmosphere,inferSetting} from './completion/scene-atmosphere.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const args=process.argv.slice(2),apply=args.includes('--apply');
if(!apply&&!args.includes('--preview-only'))throw Error('Use --preview-only or --apply');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const ids=fs.readdirSync(root).filter(s=>/^[A-Z]/.test(s)&&s!=='TestStory'&&fs.existsSync(path.join(root,s,'data/manifest.json'))).concat('Abraham/Babel');
const keys=['background','middleGround','foreground'];
const records=[],seen=new Set(),profiles={};
for(const story of ids){
 const dir=path.join(root,story);
 for(const a of read(path.join(dir,'data/manifest.json')).acts){
  for(const [i,l] of read(path.join(dir,'data',a.file)).lines.entries()){
   const files=Object.fromEntries(keys.map(k=>[k,path.resolve(dir,l.sceneLayers[k])]));
   for(const f of Object.values(files)){if(seen.has(f))throw Error('Repeated page layer: '+f);seen.add(f);}
   const before=Object.fromEntries(keys.map(k=>[k,fs.readFileSync(files[k],'utf8')]));
   const setting=inferSetting(before.background),after=applySceneAtmosphere(before,setting);
   profiles[setting]=(profiles[setting]||0)+1;
   records.push({story,chapter:a.name,page:i+1,setting,files,before,after,changed:keys.some(k=>before[k]!==after[k])});
  }
 }
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const data=svg=>'data:image/svg+xml;base64,'+Buffer.from(svg).toString('base64');
const composite=layers=>'<div class="scene">'+keys.map(k=>'<img alt="" src="'+data(layers[k])+'">').join('')+'</div>';
const candidates=[
 ['David','city','Distant town architecture'],
 ['Noah','storm','Cool storm haze'],
 ['Gideon','night','Night-time silhouettes and torchlight'],
 ['Moses',null,'Burning bush — warm glow'],
 ['Abraham','stars','Covenant stars — intentionally sharp'],
 ['Adam','garden','Garden foreground depth'],
 ['Daniel','interior','Soft interior lighting'],
 ['Elijah','dawn','Dawn atmosphere'],
 ['Abraham','dusk','Warm sunset framing'],
 ['Moses','seaway','Water walls remain clear']
];
const picked=[];
for(const [story,setting,title] of candidates){
 const r=records.find(r=>r.changed&&r.story===story&&(setting===null?r.after.middleGround.includes('-flame'):(r.setting===setting))&&(story!=='Gideon'||r.after.middleGround.includes('-flame')));
 if(r)picked.push({...r,title});
}
const review=path.join(root,'__docs/story-qa/depth-preview.html');
if(picked.length){
 const sections=picked.map(r=>'<article><header><h2>'+esc(r.title)+'</h2><p>'+esc(r.story+' · '+r.chapter+' · Page '+r.page+' · '+r.setting)+'</p></header><div class="compare"><figure>'+composite(r.before)+'<figcaption>Before — base illustration</figcaption></figure><figure>'+composite(r.after)+'<figcaption>After — atmospheric depth</figcaption></figure></div></article>').join('');
 fs.writeFileSync(review,'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Atmospheric SVG depth — Bible Stories</title><style>*{box-sizing:border-box}body{background:#211f21;color:#eee8d9;font:16px/1.5 system-ui,sans-serif;margin:0}main{max-width:1500px;margin:auto;padding:24px}h1,h2,p{margin:0 0 8px}a{color:#e5c387}article{margin:24px 0;padding:16px;border:1px solid #625850;border-radius:12px;background:#2c2928}header p,figcaption{color:#d1c6b4}.compare{display:grid;grid-template-columns:1fr 1fr;gap:16px}figure{margin:0}.scene{aspect-ratio:16/9;background:#17191f;position:relative;overflow:hidden;border-radius:6px}.scene img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}figcaption{padding-top:6px}@media(max-width:700px){main{padding:12px}.compare{grid-template-columns:1fr}}</style><main><a href="index.html">← Story QA</a><h1>Atmospheric SVG depth</h1><p>Same artwork and composition, with selective distant defocus, haze, local highlights and near framing. No text overlay is included in this comparison.</p>'+sections+'</main></html>\n');
}
if(apply){
 // All files were read and transformed before writing; failed preflight never
 // leaves a partially processed set. Existing story content is untouched.
 for(const r of records)if(r.changed)for(const k of keys)fs.writeFileSync(r.files[k],r.after[k]);
 // Cached image URLs are unchanged, so invalidate each affected story cache.
 for(const story of new Set(records.map(r=>r.story==='Abraham/Babel'?'Abraham':r.story))){
  const p=path.join(root,story,'sw.js');if(!fs.existsSync(p))continue;
  const old=fs.readFileSync(p,'utf8');
  const updated=old.replace(/(const STORY_CACHE_VERSION = ')([^']+)(';)/,(_,a,b,c)=>a+(b.includes('-depth1')?b:b+'-depth1')+c)
   .replace(/(const CACHE_NAME = 'abraham-story-bundle-)([^']+)(';)/,(_,a,b,c)=>a+(b.includes('-depth1')?b:b+'-depth1')+c);
  if(updated!==old)fs.writeFileSync(p,updated);
 }
 // The landing-page worker also precaches story assets across its root scope.
 const rootWorker=path.join(root,'sw.js'),old=fs.readFileSync(rootWorker,'utf8');
 const updated=old.replace(/(const CACHE_VERSION = ')([^']+)(';)/,(_,a,b,c)=>a+(b.includes('-depth1')?b:b+'-depth1')+c);
 if(updated!==old)fs.writeFileSync(rootWorker,updated);
}
console.log(JSON.stringify({mode:apply?'apply':'preview',panels:records.length,changed:records.filter(r=>r.changed).length,profiles,preview:review},null,2));
