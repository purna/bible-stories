// Connect the not-connected chapter inventory to shared, offline chapter-art games.
import fs from 'node:fs';
import path from 'node:path';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const plan=read('__shared/chapter-games/story-game-plan.json');
const modes={memory:'memory',sequence:'sequence',order:'sequence',route:'sequence',crossing:'sequence',packing:'memory',search:'memory',catch:'memory',code:'sequence',connect:'sequence',lights:'memory',picture:'picture',stack:'picture','faith-crafting':'picture',aim:'picture'};
let connected=0;
for(const story of plan.stories){
 const name=story.storyId, dir=name==='Babel'?'Abraham/Babel':name;
 const file='__games/games/'+name+'/current-games.json';
 if(!fs.existsSync(file))continue;
 const inventory=read(file),manifest=read(dir+'/data/manifest.json');
 for(const entry of inventory.chapters.filter(c=>c.status==='not-connected')){
  const a=manifest.acts.find(a=>a.id===entry.id), design=story.chapters.find(c=>c.id===entry.id);
  if(!a||!design)throw Error(name+': '+entry.id);
  const p=dir+'/data/'+a.file, data=read(p),act={...a,...data};
  const scenes=act.lines.map((line,i)=>{
   const beat=i===0?0:i===act.lines.length-1?2:1, folder=['a_establish','b_core_action','c_resolve'][beat];
   const layer={...act.sceneLayers?.[folder],...line.sceneLayers};
   const art=['background','middleGround','foreground'].map(k=>layer[k]||('assets/svg/'+act.assetFolder+'/'+folder+'/'+act.assetStem+'_'+'abc'[beat]+'_'+(k==='middleGround'?'middle_ground':k)+'.svg')).filter(p=>fs.existsSync(path.join(dir,p)));
   const caption=(line.items||[line]).filter(x=>!x.sfx&&x.type!=='sfx').map(x=>x.text).filter(Boolean).join(' ');
   return {art,caption};
  }).filter(s=>s.art.length&&s.caption);
  if(scenes.length<1)throw Error('Insufficient scenes: '+p);
  const selected=scenes.length<3?scenes:[scenes[0],scenes[Math.floor((scenes.length-1)/2)],scenes.at(-1)];
  const distinct=selected.filter((s,i)=>selected.findIndex(t=>t.art.join()===s.art.join())===i);
  const mode=modes[design.mechanic]||'picture';
  data.completionGame={version:1,mode:mode==='memory'&&distinct.length<2?'picture':mode==='sequence'&&scenes.length<3?'picture':mode,chapterTitle:a.name,plannedMechanic:design.mechanic,scenes: mode==='memory'&&distinct.length>=2?distinct:selected};
  write(p,data);entry.runtimeStatus='shared-adaptation';entry.runtimeMode=data.completionGame.mode;entry.runtimeSource=p;connected++;
 }
 if(inventory.chapters.some(c=>c.runtimeStatus==='shared-adaptation'))write(file,inventory);
}
const summaryFile='__games/games/current-games-manifest.json',summary=read(summaryFile);
summary.sharedRuntimeGameCount=connected;
for(const item of summary.stories){const data=read('__games/games/'+item.folder+'/current-games.json');item.sharedRuntimeGames=data.chapters.filter(c=>c.runtimeStatus==='shared-adaptation').length;}
write(summaryFile,summary);
console.log('Shared adaptations connected:',connected);
