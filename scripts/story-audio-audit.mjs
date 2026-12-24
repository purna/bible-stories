// Audit existing sound effects only. No audio generation or external fetch.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const stories=read('__docs/story-qa/summary.json').stories.map(s=>s.story);
const assets=new Map(),pages=[];
const isAudio=p=>typeof p==='string'&&/\.(mp3|wav|ogg|webm|m4a)$/i.test(p);
function duration(p){
 const ff=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',p],{encoding:'utf8'});
 const n=Number(ff.stdout?.trim());if(ff.status===0&&Number.isFinite(n)&&n>0)return {seconds:+n.toFixed(2),source:'ffprobe'};
 const af=spawnSync('afinfo',[p],{encoding:'utf8'});
 const m=af.stdout?.match(/estimated duration:\s*([\d.]+) sec/);
 return m?{seconds:+Number(m[1]).toFixed(2),source:'afinfo'}:{seconds:null,source:'Browser metadata required'};
}
for(const story of stories){
 for(const a of read(story+'/data/manifest.json').acts){
  for(const l of read(story+'/data/'+a.file).lines){
   const items=l.items||[l],text=items.filter(i=>!i.sfx&&i.type!=='sfx').map(i=>i.text).filter(Boolean).join(' ');
   const words=text.trim().split(/\s+/).filter(Boolean).length,estimate=Math.ceil(words*60/130);
   const cues=[...[l.sceneAudioSfx??l.sfx??l.audioSfx].flat().filter(isAudio).map(p=>({p,trigger:'Page entry',delay:0})),
    ...items.filter(i=>isAudio(i.audioSfx)).map(i=>({p:i.audioSfx,trigger:'Item',delay:Math.max(0,Number(i.delay)||0)})),
    ...(l.choices||[]).filter(c=>isAudio(c.audioSfx)).map(c=>({p:c.audioSfx,trigger:'Choice',delay:null}))];
   const mapped=cues.map(({p,trigger,delay})=>{
    const file=path.resolve(story,p),rel=path.relative('.',file);
    if(!assets.has(rel))assets.set(rel,{file:rel,exists:fs.existsSync(file),...duration(file),references:0,storySet:new Set()});
    const v=assets.get(rel);v.references++;v.storySet.add(story);
    return {file:rel,trigger,delay,seconds:v.seconds,extendsReading:trigger!=='Choice'&&v.seconds!==null&&v.seconds+(delay||0)/1000>estimate};
   });
   pages.push({story,chapter:a.id,page:l.id,words,estimatedReadingSeconds:estimate,cues:mapped});
  }
 }
}
const cues=[...assets.values()].map(({storySet,...v})=>({...v,stories:[...storySet].sort()})).sort((a,b)=>b.references-a.references);
const stats={pages:pages.length,cues:cues.length,knownDuration:cues.filter(c=>c.seconds!==null).length,unknownDuration:cues.filter(c=>c.seconds===null).length,extendedPages:pages.filter(p=>p.cues.some(c=>c.extendsReading)).length,missing:cues.filter(c=>!c.exists).length};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=p=>'../../'+p.split('/').map(encodeURIComponent).join('/');
const rows=cues.map(c=>'<tr><td>'+esc(c.file)+'</td><td>'+c.references+'</td><td>'+c.stories.length+'</td><td>'+ (c.seconds===null?'Not measured':c.seconds+' s')+'</td><td>'+ (c.exists?'<audio controls preload="none" src="'+link(c.file)+'"></audio> <span class="duration"></span>':'Missing')+'</td></tr>').join('');
const panelRows=pages.filter(p=>p.cues.some(c=>c.extendsReading)).map(p=>'<tr><td>'+esc(p.story)+'</td><td>'+esc(p.chapter+' / '+p.page)+'</td><td>'+p.words+' words · ~'+p.estimatedReadingSeconds+' s</td><td>'+p.cues.filter(c=>c.extendsReading).map(c=>esc(path.basename(c.file))+' ('+c.seconds+' s)').join(', ')+'</td></tr>').join('');
const style='*{box-sizing:border-box}body{font:16px/1.5 system-ui;color:#2a2c30;background:#f5f0e6;margin:0}main{max-width:1320px;margin:auto;padding:20px}a{color:#145b81}table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:9px;border-bottom:1px solid #d6cec0;overflow-wrap:anywhere}audio{max-width:240px;width:100%}.scroll{overflow:auto}.duration{font-size:.85rem}h1,h2{line-height:1.2}@media(max-width:600px){main{padding:12px}td,th{font-size:.86rem}}';
fs.writeFileSync('__docs/story-qa/audio-timing.json',JSON.stringify({stats,cues,pages},null,2)+'\n');
fs.writeFileSync('__docs/story-qa/audio-timing.html','<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sound cue timing — Bible Stories</title><style>'+style+'</style><main><a href="index.html">Story QA</a><h1>Shared sound cue timing</h1><p>'+stats.pages+' panels · '+stats.cues+' distinct cue files · '+stats.knownDuration+' measured durations · '+stats.unknownDuration+' need browser metadata.</p><p>Reading estimates assume 130 words/minute, not actual speech duration. A longer ambience clip is not automatically a defect: the story audio manager stops page effects on navigation. Review level, clarity, cue context and actual playback on a device.</p><h2>Audition each shared cue</h2><div class="scroll"><table><thead><tr><th>File</th><th>References</th><th>Stories</th><th>Measured duration</th><th>Preview</th></tr></thead><tbody>'+rows+'</tbody></table></div><h2>Panels with a cue longer than the estimated reading</h2><p>'+stats.extendedPages+' panels. Review these first when checking ambience interruption and narration clarity.</p><div class="scroll"><table><thead><tr><th>Story</th><th>Chapter / page</th><th>Reading estimate</th><th>Longer cue</th></tr></thead><tbody>'+panelRows+'</tbody></table></div></main><script>const all=[...document.querySelectorAll("audio")];for(const a of all){a.addEventListener("play",()=>all.filter(b=>b!==a).forEach(b=>b.pause()));a.addEventListener("loadedmetadata",()=>{if(Number.isFinite(a.duration))a.nextElementSibling.textContent=a.duration.toFixed(2)+" s (browser)"});a.addEventListener("error",()=>{a.nextElementSibling.textContent="Browser could not load cue"});}</script></html>\n');
console.log(stats);
