import fs from 'node:fs';
import path from 'node:path';
import {art} from './complete-patriarchs.mjs';
import {jacob,joseph,joshua,hannah,samuel,elisha,job,isaiah,jeremiah,esther,nehemiah} from './completion/family-stories.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const sounds={water:'jonah/sfx/sea_waves.mp3',crowd:'daniel/sfx/babylon_crowd.mp3',steps:'david/sfx/shepherd_footsteps.mp3'};
const adamRefs=[
 ['1:1–2','1:3','1:4–5','1:3–31','1:6–8','1:9–13','1:14–19','1:20–25','1:26','1:26','1:27'],
 ['2:7','2:15','2:8–9','2:16–17','2:17','2:15,19–20'],
 ['2:18','2:19–20','2:20','2:21','2:22','2:23','2:24','2:25'],
 ['3:1','3:2–3','3:4–5','3:2–5','3:6','3:6','3:6','3:7','3:8'],
 ['3:9','3:10','3:14–15','3:17–19','3:21','3:22','3:22','3:23','3:24','4:1–2','4:1–2','3:14–19','3:15']
];
const adamCorrections={
 creation_10:'God created human beings in his image, male and female.',
 garden_5:'Adam cared for the garden and gave names to the animals.',
 temptation_1:'We may eat fruit from the trees, except the tree in the middle of the garden. God warned us not to eat from it.',
 temptation_3:'The serpent’s words challenged the warning God had given. The woman considered what she had heard.',
 temptation_4:'The woman saw that the fruit looked good to eat and desired the wisdom it seemed to offer.',
 temptation_7:'Their eyes were opened. They realised they were naked and made coverings from fig leaves.',
 exile_2:'God judged the serpent for its deception.',
 exile_4:'God made garments of skin for Adam and Eve and clothed them.',
 exile_8:'God placed cherubim and a flaming sword to guard the way to the tree of life, east of the garden.',
 exile_9:'Outside the garden, Adam and Eve had sons, Cain and Abel. Cain worked the soil, while Abel cared for the sheep.',
 exile_10:'The brothers grew up with different kinds of work. Soon their choices would put their relationship to the test.',
 exile_12:'God had told the serpent that the woman’s offspring would strike its head. Christians understand this as pointing towards hope and redemption.'
};
const finalPages=[
 ['Genesis 4:1–5','narrator','Cain worked the land and Abel kept sheep. Both brought offerings to God. God accepted Abel’s offering but not Cain’s, and Cain grew angry.','pasture','cain,abel,grain,flock','The brothers and their work','steps'],
 ['Genesis 4:6–12','narrator','God warned Cain about his anger. Cain chose to harm his brother, and Abel died. God held Cain responsible and told him he would wander.','hill','cain,abel,altar','Cain faces his choices','steps'],
 ['Genesis 4:13–16','narrator','Cain feared that others would kill him. God placed a sign of protection on him, and Cain settled in the land of Nod, east of Eden.','dry','cain,staff,tent','Cain goes east','steps'],
 ['Genesis 4:25–26; 5:1–5','narrator','Adam and Eve had another son named Seth. Seth also had a son, Enosh. People began calling on the name of the Lord. A new generation carried the story forward.','dawn','adam,eve,baby,seth','A new generation','steps']
];
let manifest=read('Adam/data/manifest.json');
for(const [i,refs] of adamRefs.entries()){
 const p='Adam/data/'+manifest.acts[i].file,d=read(p);
 if(d.lines.length!==refs.length)throw Error(p);
 for(const [j,l] of d.lines.entries()){
  l.cite='Genesis '+refs[j];const replacement=adamCorrections[l.id];
  if(replacement){const item=l.items.find(it=>!it.sfx);if(item){item.text=replacement;if(['creation_10','temptation_3'].includes(l.id))item.speaker='narrator';}}
 }
 write(p,d);
}
const last=manifest.acts.at(-1);last.name='Life East of Eden';write('Adam/data/manifest.json',manifest);
// Preserve the existing IDs / inventory connections while making the order of Hannah's
// dedication and subsequent visits match the Biblical chronology.
const hm=read('Hannah/data/manifest.json');
const hnames=['Given Back','The Little Robe'];
for(let i=5;i<7;i++){
 const a=hm.acts[i],name='Ch.'+(i+1)+' · '+hnames[i-5];a.name=name;
 const hp='Hannah/data/'+a.file,hd=read(hp);hd.name=name;write(hp,hd);
}
write('Hannah/data/manifest.json',hm);
let lastData=read('Adam/data/'+last.file);lastData.name=last.name;let prototype=lastData.lines[0];
lastData.lines=finalPages.map((_,i)=>({...prototype,id:'west_'+i,items:[{...prototype.items[0],id:'west_'+i+'_text'}]}));write('Adam/data/'+last.file,lastData);
const plan=read('__shared/chapter-games/story-game-plan.json');const p=plan.stories.find(s=>s.storyId==='Adam').chapters.at(-1);p.chapterTitle=last.name;p.title=last.name+' — Tower Blocks adaptation';p.storyAction='Rebuild a scene of life outside Eden.';const hplan=plan.stories.find(s=>s.storyId==='Hannah').chapters;
if(hplan[5].chapterTitle==='The Little Robe'){
 const [robe,dedication]=hplan.slice(5,7);
 hplan[5]={...dedication,id:robe.id,chapter:robe.chapter};
 hplan[6]={...robe,id:dedication.id,chapter:dedication.chapter};
}
write('__shared/chapter-games/story-game-plan.json',plan);
const hinv=read('__games/games/Hannah/current-games.json');
for(let i=5;i<7;i++)hinv.chapters[i].title=hm.acts[i].name;
write('__games/games/Hannah/current-games.json',hinv);
const inventory=read('__games/games/Adam/current-games.json');const item=inventory.chapters.find(a=>a.id==='west');if(item.title)item.title=last.name;if(item.name)item.name=last.name;write('__games/games/Adam/current-games.json',inventory);
for(const [story,chapters,start,seed] of [['Adam',[finalPages],5,3000],['Jacob',jacob,0,4000],['Joseph',joseph,0,5000],['Joshua',joshua,0,6000],['Hannah',hannah,0,7000],['Samuel',samuel,0,8000],['Elisha',elisha,0,9000],['Job',job,0,10000],['Isaiah',isaiah,0,11000],['Jeremiah',jeremiah,0,12000],['Esther',esther,0,13000],['Nehemiah',nehemiah,0,14000]]){
 const m=read(story+'/data/manifest.json'),pc=read(story+'/precache-manifest.json'),cached=new Set(pc.urls);
 for(const [index,pages] of chapters.entries()){
  const act=m.acts[index+start],file=story+'/data/'+act.file,data=read(file);if(data.lines.length!==pages.length)throw Error(file);
  for(const [i,[cite,speaker,text,setting,objects,label,sound]] of pages.entries()){
   const l=data.lines[i],folder='assets/svg/'+(data.assetFolder||act.assetFolder)+'/page_'+String(i+1).padStart(2,'0');
   fs.mkdirSync(story+'/'+folder,{recursive:true});l.sceneLayers={};
   for(const [layer,xml] of Object.entries(art(setting,objects,label,seed+index*10+i+1,{story,chapter:index}))){const dest=folder+'/'+layer+'.svg';fs.writeFileSync(story+'/'+dest,xml);l.sceneLayers[layer]=dest;cached.add(dest);}
   l.cite=cite;l.audioSfx='../shared/audio/'+sounds[sound];cached.add(l.audioSfx);
   if(story!=='Adam')l.readAloud=true;
   const old=l.items.find(it=>!it.sfx)||l.items[0];l.items=[{...old,text,speaker,type:'text',sfx:false,entryFx:'fade',position:'middle-left',align:'left',width:'1/2'}];
   delete l.sfx;delete l.sceneAudioSfx;delete l.choices;
  }
  write(file,data);
 }
 pc.urls=[...cached].sort();write(story+'/precache-manifest.json',pc);
 let html=fs.readFileSync(story+'/index.html','utf8');
 if(story!=='Adam'){
  const name=story.toLowerCase(),re=new RegExp('<script src="js/'+name+'-story.js\\?v=[^"]+"></script>');
  if(re.test(html))html=html.replace(re,'<script>window.STORY_PLAYER_CONFIG={id:"'+name+'",characters:{},use3D:false};</script>\n  <script src="../shared-tools/story-player.js?v=completion67"></script>');
 } else html=html.replace('adam-comic.js?v=completion66','adam-comic.js?v=completion67');
 fs.writeFileSync(story+'/index.html',html);
 let sw=fs.readFileSync(story+'/sw.js','utf8').replace("STORY_CACHE_VERSION = 'completion66'","STORY_CACHE_VERSION = 'completion67'");fs.writeFileSync(story+'/sw.js',sw);
}
