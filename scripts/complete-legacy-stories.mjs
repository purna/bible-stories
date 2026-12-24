// Run from repository root. Existing chapter scenes and game assets are kept as fallbacks.
import fs from 'node:fs';
import path from 'node:path';
import {art} from './complete-patriarchs.mjs';
import * as scenes from './completion/legacy-scenes.mjs';
import {revisions,choiceRevisions} from './completion/legacy-editorial.mjs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
let generated=0,edited=0;
for(const [si,story] of ['David','Noah','Elijah','Gideon','Daniel','Adam','Jonah','Ruth','Deborah'].entries()){
 const m=read(story+'/data/manifest.json'),rows=scenes[story.toLowerCase()],pc=read(story+'/precache-manifest.json'),urls=new Set(pc.urls);
 const legacyActs=m.acts.filter(a=>!a.expansion);
 if(rows.length!==legacyActs.length)throw Error(story+' chapter count');
 for(const [ai,a] of legacyActs.entries()){
  const file=story+'/data/'+a.file,d=read(file);
  if(rows[ai].length!==d.lines.length)throw Error(file+' page count');
  for(const [i,l] of d.lines.entries()){
   const rev=revisions[story]?.[a.id]?.[i+1];
   if(rev){
    const [cite,text,speaker='narrator']=rev; l.cite=cite;
    if(l.items){const item=l.items.find(it=>!it.sfx&&it.type!=='sfx'); if(!item)throw Error(l.id); Object.assign(item,{text,speaker});}
    else Object.assign(l,{text,speaker});
    edited++;
   }
   const choice=choiceRevisions[story]?.[l.id];
   if(choice)l.choices.forEach((c,j)=>{[c.label,c.note]=choice[j]});
   // Choices can record reflection/progress, but cannot change the biblical outcome.
   if(story==='Daniel'&&l.consequence){
    const canonical=(l.items||[l]).find(it=>!it.sfx&&it.type!=='sfx').text;
    for(const k of Object.keys(l.consequence))l.consequence[k]=canonical;
   }
   if(story==='Adam'&&l.id==='creation_1'&&!l.items.some(it=>!it.sfx)){
    const first=l.items[0];l.items.unshift({...first,id:'creation_1_text',type:'text',sfx:false,text:'God spoke, and light appeared.',speaker:'narrator',entryFx:'fade',style:'comic',position:'middle-left',align:'left',zIndex:1});
   }
   if(story==='Adam'&&a.id==='west')continue; // Already authored individually.
   const [setting,objects]=rows[ai][i],folder='assets/svg/'+(d.assetFolder||a.assetFolder)+'/page_'+String(i+1).padStart(2,'0');
   fs.mkdirSync(story+'/'+folder,{recursive:true});
   l.sceneLayers={};
   const label=a.name+' — page '+(i+1)+': '+objects.replaceAll(',',' / '),seed=20000+si*1000+ai*50+i;
   for(const [key,svg] of Object.entries(art(setting,objects,label,seed,{story,chapter:ai}))){
    const p=folder+'/'+key+'.svg';fs.writeFileSync(story+'/'+p,svg);l.sceneLayers[key]=p;urls.add(p);
   }
   l.readAloud=true;generated++;
  }
  write(file,d);
 }
 pc.urls=[...urls].sort();write(story+'/precache-manifest.json',pc);
}
console.log('New page compositions:',generated,'Editorial revisions:',edited);
