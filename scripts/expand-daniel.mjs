// Run from root. Adds five planned Daniel chapters without regenerating old art.
import fs from 'node:fs';
import path from 'node:path';
import {art} from './complete-patriarchs.mjs';
import {danielExpansion} from './completion/daniel-chapters.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const root='Daniel',manifestPath=root+'/data/manifest.json',manifest=read(manifestPath);
const order=['table','statue','furnace','proud_king','writing','den','four_beasts','ram_and_goat','seventy_weeks','final_vision'];
const pc=read(root+'/precache-manifest.json'),urls=new Set(pc.urls);
const cues={crowd:'daniel/sfx/babylon_crowd.mp3',wind:'moses/sfx/wilderness_wind.mp3',vision:'daniel/sfx/vision_reveal.mp3',sea:'jonah/sfx/sea_waves.mp3',water:'adam/sfx/garden_water.mp3',cloth:'ruth/sfx/cloth1.ogg',bell:'elijah/sfx/heavenly_transition.mp3'};
const instructions={proud_king:'Tap the story pictures in order: the dream, warning and restoration.',four_beasts:'Turn over two cards at a time to match pairs of the four symbolic creatures.',ram_and_goat:'Guide the vision marker across the canal. Tap a clear tile in the same or neighbouring lane.',seventy_weeks:'Arrange the reading of Scripture, confession, prayer and Gabriel’s answer in order.',final_vision:'Guide the sealed scroll to the star. Tap neighbouring squares and avoid blocked ground. This puzzle is an illustration, not an additional Bible event.'};
const incoming=new Map();let panels=0;
for(const ch of danielExpansion){
 const folder='assets/svg/expansion_'+String(ch.number).padStart(2,'0')+'_'+ch.id,file='expanded_'+ch.id+'.json';
 const lines=ch.pages.map(([verse,speaker,text,setting,subjects,sound],i)=>{
  const local=folder+'/page_'+String(i+1).padStart(2,'0'),dir=path.join(root,local);
  fs.mkdirSync(dir,{recursive:true});
  const layers={};
  for(const [key,svg] of Object.entries(art(setting,subjects,ch.name+' — page '+(i+1)+': '+subjects.replaceAll(',',' / '),41000+ch.number*100+i,{story:'Daniel',chapter:ch.number-1}))){
   const p=local+'/'+key+'.svg';fs.writeFileSync(path.join(root,p),svg);layers[key]=p;urls.add(p);
  }
  const audioSfx='../shared/audio/'+cues[sound];
  if(!fs.existsSync(path.resolve(root,audioSfx)))throw Error('Missing cue '+audioSfx);
  urls.add(audioSfx);panels++;
  return {id:ch.id+'_'+i,items:[{id:ch.id+'_'+i+'_text',type:'text',sfx:false,text,speaker,position:'middle-left',margin:'M',delay:500,entryFx:speaker==='narrator'?'fade':'wave',exitFx:'fade',style:'comic',align:'left',width:'1/2',zIndex:1}],cite:'Daniel '+verse,readAloud:true,audioSfx,sceneLayers:layers};
 });
 const sceneLayers={a_establish:lines[0].sceneLayers,b_core_action:lines[Math.floor(lines.length/2)].sceneLayers,c_resolve:lines.at(-1).sceneLayers};
 const info={id:ch.id,name:ch.name,file,expansion:true,assetFolder:folder,sceneLayers,bg:'radial-gradient(circle at 30% 20%, #354766, #151b2e 65%, #100f1c)',particle:ch.id==='proud_king'?'dusk':'dream',reign:ch.reign,audio:[]};
 const game={version:1,mode:ch.mode,chapterTitle:ch.name,plannedMechanic:ch.mechanic,theme:{title:ch.gameTitle,instruction:instructions[ch.id],...(ch.mode==='crossing'?{traveller:'Vision marker'}:{})},scenes:ch.gamePages.map(i=>({art:Object.values(lines[i].sceneLayers),caption:lines[i].items[0].text}))};
 write(root+'/data/'+file,{...info,lines,completionGame:game});
 incoming.set(ch.id,info);urls.add('data/'+file);
}
manifest.acts=order.map(id=>incoming.get(id)||manifest.acts.find(a=>a.id===id));if(manifest.acts.some(a=>!a))throw Error('Missing original act');
manifest.version='2.1.0';write(manifestPath,manifest);
urls.add('js/chapter-migration.js');pc.urls=[...urls].sort();write(root+'/precache-manifest.json',pc);
const planPath='__shared/chapter-games/story-game-plan.json',plan=read(planPath),p=plan.stories.find(s=>s.storyId===root);
const newPlan=danielExpansion.map(ch=>({chapter:ch.number,id:ch.id,chapterTitle:ch.name,storyAction:instructions[ch.id],mechanic:ch.mechanic,title:ch.gameTitle,rules:instructions[ch.id],source:'local-shared-chapter-art',status:'integrated-shared',success:'Well done! Chapter complete.',skip:'Skip advances reading without recording a win.'}));
p.chapters=order.map((id,i)=>({...newPlan.find(c=>c.id===id)||p.chapters.find(c=>c.id===id),chapter:i+1}));
p.liveChapterCount=10;p.chapterMapping='live-manifest-order';p.status='live-mapped';write(planPath,plan);
const invPath='__games/games/Daniel/current-games.json',inv=read(invPath);
inv.chapters=order.map((id,i)=>{
 const prior=inv.chapters.find(c=>c.id===id),ch=danielExpansion.find(c=>c.id===id);
 if(!ch)return {...prior,chapter:i+1};
 const source=root+'/data/expanded_'+id+'.json';
 return {chapter:i+1,id,title:ch.name,status:'not-connected',kind:null,source,runtimeStatus:'shared-adaptation',runtimeMode:ch.mode,runtimeSource:source};
});write(invPath,inv);
const summaryPath='__games/games/current-games-manifest.json',summary=read(summaryPath),row=summary.stories.find(s=>s.folder===root);row.chapters=10;row.sharedRuntimeGames=inv.chapters.filter(c=>c.runtimeStatus==='shared-adaptation').length;summary.sharedRuntimeGameCount=summary.stories.reduce((n,s)=>n+(s.sharedRuntimeGames||0),0);write(summaryPath,summary);
console.log('Daniel: '+danielExpansion.length+' new chapters, '+panels+' pages, '+panels*3+' SVG layers and five game configurations.');
