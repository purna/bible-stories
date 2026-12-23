/* Generate static, file://-friendly QA pages from the live chapter manifests. */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const exists=p=>fs.existsSync(path.join(root,p));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=(from,to)=>path.relative(from,to).split(path.sep).map(encodeURIComponent).join('/');
const stories=fs.readdirSync(root).filter(s=>/^[A-Z]/.test(s)&&s!=='TestStory'&&exists(s+'/data/manifest.json')).concat('Abraham/Babel');
const gamePlan=read('__shared/chapter-games/story-game-plan.json').stories;
const css=`*{box-sizing:border-box}body{font:16px/1.55 system-ui,sans-serif;color:#28313c;background:#f3f1eb;margin:0}main{max-width:1320px;margin:auto;padding:24px}a{color:#155d86}h1,h2,h3{line-height:1.2}h1{font-size:2rem}h2{border-bottom:2px solid #c8b99b;padding-bottom:.5rem;margin-top:2rem}article{background:white;border:1px solid #dbd6c9;border-radius:12px;padding:18px;margin:16px 0;break-inside:avoid}header{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}header h3{margin:0}.stats{display:flex;flex-wrap:wrap;gap:10px}.stat{background:#e5e9e3;border-radius:8px;padding:8px 12px}.warn{color:#8a4016;font-weight:650}.ok{color:#286540}figure{margin:0;min-width:0}figcaption{font-size:.8rem;overflow-wrap:anywhere;margin-top:5px}img{width:100%;display:block;aspect-ratio:16/9;object-fit:contain;background:transparent}.layers{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.layer,.composite{background:repeating-conic-gradient(#deddd6 0% 25%,#f5f4ee 0% 50%) 50%/20px 20px;border:1px solid #ddd;border-radius:6px;overflow:hidden}.composite{position:relative;aspect-ratio:16/9;max-width:800px;margin:12px auto}.composite img{position:absolute;inset:0;height:100%;object-fit:contain}.missing{display:grid;place-items:center;aspect-ratio:16/9;color:#8a4016}.panel{display:grid;grid-template-columns:1fr 1fr;gap:20px}.text{font-size:1.08rem}.speaker{font-weight:bold;color:#595044}details{margin:10px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px;background:#f3f4f4;padding:10px}textarea{width:100%;min-height:70px;padding:8px;font:inherit}select,button{padding:8px;font:inherit}table{border-collapse:collapse;width:100%}td,th{padding:8px;text-align:left;border-bottom:1px solid #d9d5ca}audio{width:100%;max-width:350px}nav{display:flex;flex-wrap:wrap;gap:12px}.chapter{font-size:.9rem;color:#545b60}@media(max-width:780px){main{padding:12px}.panel{grid-template-columns:1fr}.layers{grid-template-columns:1fr 1fr 1fr}.table-wrap{overflow:auto}}@media print{textarea,select,button,nav{display:none}body{background:white}article{border:1px solid #bbb}}`;
const doc=(title,body,script='')=>`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><style>${css}</style><main>${body}</main>${script}</html>\n`;
const names=['background','middleGround','foreground'];
const folders=['a_establish','b_core_action','c_resolve'];
const stats=[];
const templatePattern=/the next step in that question|the story does not turn on a hero|the chapter settles|the story continues west of the divide|the story keeps its shape|a reflection, not a rewrite/i;
for(const story of stories){
 const dir=path.join(root,story,'__docs');fs.mkdirSync(dir,{recursive:true});
 const manifest=read(story+'/data/manifest.json');
 const canon=exists(story+'/data/canon.json')?read(story+'/data/canon.json'):read('story-canon.json');const meta=canon[path.basename(story)]||(exists(story+'/data/canon.json')?Object.values(canon)[0]:{});
 const plan=gamePlan.find(s=>s.storyId===path.basename(story));
 const gameFolder='__games/games/'+path.basename(story);
 const games=exists(gameFolder+'/current-games.json')?read(gameFolder+'/current-games.json').chapters:[];
 const summary={story,chapters:manifest.acts.length,gameLive:0,gameMapped:0,templateChapters:0,templateLanguage:0,missingCite:0,longText:0,panels:0,completeLayers:0,uniquePanels:0,motion:0,sfx:0,missingAudio:0,narration:0,dialogue:0,effects:0};
 let body=`<nav><a href="${url(dir,path.join(root,'__docs/story-qa/index.html'))}">All stories</a><a href="../index.html">Play story</a></nav><h1>${esc(story)} — story QA</h1><p>Live comic data, not the design plan. Review text for ages 6–12 (audience 6–16), Scripture faithfulness, animation and visual composition. A present asset is not necessarily finished artwork. Notes and review status are stored locally in this browser.</p><p><button type="button" id="exportNotes">Export review notes</button></p><p>Story reference: ${esc(meta.references||'See chapter data')}</p><nav>${manifest.acts.map((a,i)=>`<a href="#ch${i+1}">Ch. ${i+1}</a>`).join('')}</nav>`;
 for(const [ai,a] of manifest.acts.entries()){
  const data=read(story+'/data/'+a.file), act={...a,...data}, lines=act.lines||[];
  const chapter=meta.chapters?.[ai], planned=plan?.chapters?.[ai];
  const exported=games.find(g=>g.id===a.id);
  if(exported?.status==='live-copy')summary.gameLive++;
  if(data.completionGame)summary.gameMapped++;
  const runtimeGame=data.completionGame?('Connected shared '+data.completionGame.mode+' adaptation (planned: '+data.completionGame.plannedMechanic+'; playtest pending)'):exported?.status==='live-copy'?'Existing native game export':'Not mapped';
  const gameLink=exported?.file&&exists(gameFolder+'/'+exported.file)?'<a href="'+url(dir,path.join(root,gameFolder,exported.file))+'">Open game export</a>':'';
  body+=`<h2 id="ch${ai+1}">${ai+1}. ${esc(act.name)}</h2><p class="chapter">Chapter game: ${esc(chapter?.game||planned?.title||'Not documented')} · ${esc(a.game?JSON.stringify(a.game):'See runtime mapping below')}. Runtime: <strong>${esc(runtimeGame)}</strong>. Historical export audit: <strong>${esc(exported?.status||'Not recorded')}</strong> ${gameLink}.</p><details><summary>Chapter extras / game plan</summary><pre>${esc(JSON.stringify({chapter,planned,exported,act:Object.fromEntries(Object.entries(act).filter(([k])=>k!=='lines'))},null,2))}</pre></details>`;
  const layerSets=[];
  const templateChapter=lines.some(l=>(l.items||[l]).some(i=>templatePattern.test(i.text||'')));
  if(templateChapter)summary.templateChapters++;
  for(const [i,line] of lines.entries()){
   const beat=i===0?0:i===lines.length-1?2:1, folder=folders[beat], letter='abc'[beat];
   const linked={...act.sceneLayers?.[folder],...line.sceneLayers};
   const layers=names.map(name=>linked[name]||((act.assetFolder&&act.assetStem&&(story!=='Abraham/Babel'||name!=='middleGround'))?`assets/svg/${act.assetFolder}/${folder}/${act.assetStem}_${letter}_${name==='middleGround'?'middle_ground':name}.svg`:null));
   const set=layers.join('|');const reused=layerSets.includes(set);layerSets.push(set);summary.panels++;
   const found=layers.map(p=>p&&exists(path.join(story,p)));if(found.every(Boolean))summary.completeLayers++;
   const motion=layers.some((p,k)=>found[k]&&/<animate(?:Transform|Motion)?\b|@keyframes|data-depth\s*=/i.test(fs.readFileSync(path.resolve(root,story,p),'utf8')));if(motion)summary.motion++;
   const items=line.items||[line], spoken=items.filter(it=>!it.sfx&&it.type!=='sfx'&&it.text);
   const text=spoken.map(it=>it.text).join(' ');
   const template=templatePattern.test(text)||(templateChapter&&i===0&&lines.length===4);
   const long=text.trim().split(/\s+/).length>65;
   if(template)summary.templateLanguage++;
   if(!line.cite)summary.missingCite++;
   if(long)summary.longText++;
   if(spoken.some(it=>(it.speaker||line.speaker||'narrator')!=='narrator'))summary.dialogue++;
   if(line.fx||items.some(it=>it.entryFx))summary.effects++;
   if(line.readAloud||line.narration||line.voice)summary.narration++;
   const sound=[line.sceneAudioSfx,line.sfx,line.audioSfx,...items.map(it=>it.audioSfx),...(line.choices||[]).map(c=>c.audioSfx)].flat().filter(s=>typeof s==='string'&&/\.(mp3|wav|ogg|webm|m4a)$/i.test(s));
   const audio=[...new Set(sound)];if(audio.some(p=>exists(path.join(story,p))))summary.sfx++;summary.missingAudio+=audio.filter(p=>!exists(path.join(story,p))).length;
   const image=(p,k)=>found[k]?`<img loading="lazy" alt="${names[k]}" src="${url(dir,path.resolve(root,story,p))}">`:`<div class="missing">Missing ${names[k]}</div>`;
   const key=story+':'+a.id+':'+line.id;
   body+=`<article data-review="${esc(key)}"><header><h3>Page ${i+1} · ${esc(line.id)}</h3><span class="${found.every(Boolean)?'ok':'warn'}">${found.filter(Boolean).length}/3 layer files</span></header><p class="chapter">${reused?'Reuses an earlier layer set in this chapter.':'Distinct layer set so far in this chapter.'} · ${motion?'SVG motion markup found':'No SVG motion markup detected; runtime effects may still apply.'}</p><div class="panel"><div><div class="composite">${layers.map((p,k)=>found[k]?image(p,k):'').join('')}</div><div class="layers">${layers.map((p,k)=>`<figure><div class="layer">${image(p,k)}</div><figcaption>${names[k]}<br>${esc(p||'Not assigned')}</figcaption></figure>`).join('')}</div></div><div>${items.map(it=>`<p class="text"><span class="speaker">${esc(it.speaker||line.speaker||it.type||'narrator')}:</span> ${esc(it.text||'')} <small>(${esc(it.entryFx||line.fx||'no effect')})</small></p>`).join('')}${line.cite?`<p>Reference: <a href="https://www.biblegateway.com/passage/?search=${encodeURIComponent(line.cite)}">${esc(line.cite)}</a></p>`:'<p class="warn">No page-level Bible reference assigned.</p>'}${template?'<p class="warn">Template wording detected — replace with concrete narrative.</p>':''}${long?'<p class="warn">More than 65 words on this panel — review reading load.</p>':''}${(line.choices||[]).map(c=>`<p>Choice: ${esc(c.label)} → ${esc(c.note)}</p>`).join('')}<p><strong>Read aloud:</strong> ${line.readAloud?'Local browser voice (if available)':line.narration||line.voice?'Assigned':'Not assigned'}</p><p><strong>Sound effects:</strong> ${audio.length?'':'<span class="warn">None assigned</span>'}</p>${audio.map(p=>exists(path.join(story,p))?`<div><small>${esc(p)}</small><br><audio controls preload="none" src="${url(dir,path.resolve(root,story,p))}"></audio></div>`:`<p class="warn">Missing audio: ${esc(p)}</p>`).join('')}<details><summary>All page data and extras</summary><pre>${esc(JSON.stringify(line,null,2))}</pre></details><label>Review status <select><option>Not reviewed</option><option>Needs work</option><option>Approved</option></select></label><label><br>Review notes<textarea placeholder="Record text, sound, animation or image changes"></textarea></label></div></div></article>`;
  }
  summary.uniquePanels+=new Set(layerSets).size;
 }
 const script=`<script>document.querySelectorAll('[data-review]').forEach(el=>{const key='bible-qa:'+el.dataset.review,s=el.querySelector('select'),t=el.querySelector('textarea');try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v){s.value=v.status;t.value=v.notes}}catch{};for(const field of [s,t])field.addEventListener('input',()=>{try{localStorage.setItem(key,JSON.stringify({status:s.value,notes:t.value}))}catch{}})});document.querySelector('#exportNotes').addEventListener('click',()=>{const reviews=[...document.querySelectorAll('[data-review]')].map(el=>({page:el.dataset.review,status:el.querySelector('select').value,notes:el.querySelector('textarea').value})).filter(r=>r.status!=='Not reviewed'||r.notes);const url=URL.createObjectURL(new Blob([JSON.stringify(reviews,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='story-review-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)})</script>`;
 fs.writeFileSync(path.join(dir,'qa.html'),doc(story+' QA',body,script));stats.push(summary);
}
const out=path.join(root,'__docs/story-qa');fs.mkdirSync(out,{recursive:true});
const total=key=>stats.reduce((n,s)=>n+s[key],0);
const cols=['chapters','gameLive','gameMapped','panels','completeLayers','uniquePanels','motion','sfx','missingAudio','narration','dialogue','effects','templateChapters','templateLanguage','missingCite','longText'];
const headings=['Chapters','Native game exports','Shared game mappings','Panels','3 files present','Distinct layer sets','SVG motion hints','SFX assigned','Missing audio refs','Read aloud','Dialogue','Text FX','Template chapters','Template wording','Missing page references','Over 65 words'];
fs.writeFileSync(path.join(out,'index.html'),doc('Story completion audit',`<h1>Story completion audit</h1><p>${stories.length} live stories · ${total('chapters')} chapters · ${total('panels')} panels. TestStory and the reusable template are excluded.</p><p>Counts are structural, not editorial approval. Distinct layer sets are counted within each chapter. SVG motion hints are animation markup or parallax attributes, not verified animation quality. SFX means at least one existing audio reference. Read aloud includes browser voice, not necessarily recordings. Live game exports are recorded in the existing game export manifests; not a fresh playtest. Chapter game designs and export links are shown on each review page. Shared game mappings are live runtime configurations (not tested exports); original requested mechanics are retained as design backlog. Language flags are automated review prompts, not proof of Biblical accuracy or readability. A missing page reference can still have a chapter-level reference. Age-appropriate accuracy, art and gameplay require editorial and device review.</p><div class="table-wrap"><table><thead><tr><th>Story</th>${headings.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${stats.map(s=>`<tr><td><a href="${url(out,path.join(root,s.story,'__docs/qa.html'))}">${esc(s.story)}</a></td>${cols.map(k=>`<td>${s[k]}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr><th>Total</th>${cols.map(k=>`<th>${total(k)}</th>`).join('')}</tr></tfoot></table></div>`));
fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify({stories:stats,totals:Object.fromEntries(cols.map(k=>[k,total(k)]))},null,2)+'\n');
console.log(`Generated ${stories.length} QA pages, ${total('chapters')} chapters, ${total('panels')} panels.`);
