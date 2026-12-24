// Connect the not-connected chapter inventory to shared, offline chapter-art games.
import fs from 'node:fs';
import path from 'node:path';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const plan=read('__shared/chapter-games/story-game-plan.json');
const modes={memory:'memory',sequence:'sequence',order:'sequence',route:'route',crossing:'crossing',packing:'memory',search:'search',catch:'catch',code:'sequence',connect:'sequence',lights:'memory',picture:'picture',stack:'stack','faith-crafting':'picture',aim:'picture'};
// Specialist adaptations of local examples; other chapters retain their existing
// chapter-art games until their own themed mechanics have been reviewed.
const specialist={
 'Noah:build':{mode:'craft',theme:{title:'Build the Ark — Materials',recipes:[{result:'Build the hull',ingredients:['Timber','Woodworking tools'],hint:'Use wood and tools to prepare the structure.'},{result:'Seal the hull',ingredients:['Pitch','Prepared planks'],hint:'Protect the joined wooden surfaces against water.'}],extras:['Clay jar','Wool']}},
 'Adam:garden':{mode:'craft',theme:{title:'Care for the Garden',recipes:[{result:'Plant a seed',ingredients:['Seed','Soil'],hint:'A seed needs a place to grow.'},{result:'Water a plant',ingredients:['Water','Water jar'],hint:'Carry water to the growing plants.'}],extras:['Stone','Wool']}},
 'Jacob:bethel':{mode:'craft',theme:{title:'Remember Bethel',recipes:[{result:'Set up a memorial',ingredients:['Stone','Firm ground'],hint:'Place the stone upright on a stable surface.'},{result:'Anoint the stone',ingredients:['Oil','Stone'],hint:'Jacob poured oil on the stone.'}],extras:['Grain','Rope']}},
 'Hannah:given_back':{mode:'craft',theme:{title:'Hannah’s little robe',recipes:[{result:'Make thread',ingredients:['Wool','Spindle'],hint:'Spin the wool into thread.'},{result:'Weave cloth',ingredients:['Thread','Loom'],hint:'Use thread on the weaving frame.'}],extras:['Stone','Grain']}},
 'Joshua:crossing_jordan':{mode:'craft',theme:{title:'Memorial at the Jordan',recipes:[{result:'Gather the memorial',ingredients:['Stones','Riverbank'],hint:'The people carried stones from the Jordan.'},{result:'Remember the crossing',ingredients:['Memorial','Story'],hint:'Tell the next generation what the stones mean.'}],extras:['Gold','Wool']}},
 'Jeremiah:the_potter':{mode:'craft',theme:{title:'At the Potter’s House',recipes:[{result:'Prepare the clay',ingredients:['Clay','Water'],hint:'Clay can be softened with water.'},{result:'Shape a vessel',ingredients:['Prepared clay','Potter’s wheel'],hint:'Form the clay on the turning wheel.'}],extras:['Grain','Wool']}},
 'Nehemiah:the_wall_completed':{mode:'craft',theme:{title:'Finish the Wall',recipes:[{result:'Prepare building supplies',ingredients:['Stone','Tools'],hint:'Gather what the builders need.'},{result:'Finish a gateway',ingredients:['Timber','Hinges'],hint:'Fit the gate so it can open and close.'}],extras:['Wine','Wool']}},
 'Noah:dryground':{mode:'packing',theme:{title:'Ark — Ready to Leave',labels:['Food','Tools','Baskets','Water']}},
 'David:throne':{mode:'packing',theme:{title:'David — Palace Records',labels:['Petitions','Scrolls','Seals','Supplies']}},
 'Esther:purim':{mode:'packing',theme:{title:'Purim — Share the Gifts',labels:['Bread','Fruit','Gifts','Baskets']}},
 'Jeremiah:the_cistern':{mode:'packing',theme:{title:'Prepare the Rescue',labels:['Rope','Cloth','Water','Tools']}},
 'Nehemiah:sword_and_trowel':{mode:'packing',theme:{title:'Organise the Builders',labels:['Stones','Tools','Water','Timber']}},

 'David:court':{mode:'signals',theme:{title:'Saul’s Court — Lyre patterns',labels:['Blue string','Gold string','Red string'],instruction:'Remember the string pattern, then tap the strings in the same order. This is a silent visual game inspired by David playing the lyre.'}},
 'Noah:door':{mode:'signals',theme:{title:'Ark — Final checks',labels:['Food','Animals','Door'],instruction:'Remember the ark checklist, then tap each check in order. Repeat the pattern as it grows.'}},
 'Elijah:carmel':{mode:'signals',theme:{title:'Mount Carmel — Remember the altar',labels:['Stones','Wood','Water'],instruction:'Remember the altar symbols, then repeat the pattern. The pattern is a game, not a new Bible event.'}},
 'Gideon:the_sign':{mode:'signals',theme:{title:'Gideon — Remember the gifts',labels:['Bread','Meat','Broth'],instruction:'Remember the gifts shown in order, then repeat the pattern.'}},
 'Gideon:the_battle':{mode:'lights',theme:{title:'Gideon’s Torch Pattern',object:'Torch',plural:'torches',instruction:'Light all nine torches. Tap a torch to change it and its neighbours. Use Hint if you get stuck.'}},
 'Moses:mount_nebo':{mode:'lights',theme:{title:'Mount Nebo — Light the horizon',object:'Light',plural:'lights',instruction:'Complete the view by lighting all nine markers. Each tap changes one marker and its neighbours.'}}
};
const mechanicsTheme={
 'Adam:west':'Brick','Enoch:walking_with_god':'Stone','Noah:warning':'Timber','Jacob:leaving_haran':'Bundle','Joseph:revealed':'Grain sack','Moses:passover_night':'Basket','Joshua:rahab_and_the_spies':'Bundle','Gideon:the_dream':'Barley loaf','Ruth:obed':'Family record','Hannah:remembered':'Cloth bundle','Samuel:the_ark_captured':'Memorial stone','David:abigail':'Food basket','Elijah:vineyard':'Harvest crate','Elisha:the_floating_axe':'Wood piece','Job:job_speaks':'Reflection tile','Isaiah:hezekiah_s_crisis':'Scroll case','Jeremiah:the_scroll':'Scroll roll','Esther:the_second_banquet':'Serving tray','Nehemiah:night_inspection':'Wall stone',
 'Adam:exile':'Family','Enoch:a_warning':'Messenger','Noah:waiting':'Dove','Babel:the_scattering':'Traveller','Jacob:the_flocks':'Shepherd','Joseph:storehouses':'Grain carrier','Moses:through_the_sea':'Traveller','Joshua:the_gibeonites':'Messenger','Gideon:the_army_reduced':'Traveller','Hannah:misunderstood':'Traveller','Samuel:a_king_demanded':'Messenger','David:wilderness':'Traveller','Elisha:naaman':'Traveller','Job:elihu':'Listener','Isaiah:the_assyrian_shadow':'Traveller','Jeremiah:the_yoke':'Messenger','Esther:the_first_banquet':'Messenger','Nehemiah:the_outcry':'Traveller',
 'Jacob:rachel_at_the_well':'Water drop','Joseph:pharaoh_s_dreams':'Grain','Moses:bread_in_the_wilderness':'Manna','Ruth:boaz_notices':'Water drop','David:solomon':'Scroll token','Esther:for_such_a_time':'Reflection token'
};
const requested=process.argv.find(a=>a.startsWith('--stories='))?.slice(10).split(',');
let connected=0;
for(const story of plan.stories){
 const name=story.storyId;if(requested&&!requested.includes(name))continue;const dir=name==='Babel'?'Abraham/Babel':name;
 const file='__games/games/'+name+'/current-games.json';
 if(!fs.existsSync(file))continue;
 const inventory=read(file),manifest=read(dir+'/data/manifest.json');
 for(const entry of inventory.chapters.filter(c=>c.status==='not-connected')){
  const a=manifest.acts.find(a=>a.id===entry.id), design=story.chapters.find(c=>c.id===entry.id);
  if(!a||!design)throw Error(name+': '+entry.id);
  const p=dir+'/data/'+a.file, data=read(p),act={...a,...data};
  // Expanded chapters come with purpose-built authored game scenes and themes.
  if(data.expansion&&data.completionGame){entry.runtimeStatus='shared-adaptation';entry.runtimeMode=data.completionGame.mode;entry.runtimeSource=p;continue;}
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
  const special=specialist[name+':'+entry.id];
  const mode=special?.mode||modes[design.mechanic]||'picture';
  const chosen=mechanicsTheme[name+':'+entry.id];const theme=special?.theme||(['stack','crossing','catch'].includes(mode)?{title:a.name, ...(mode==='crossing'?{traveller:chosen||'Traveller'}:{object:chosen||'Token'})}:null);
  data.completionGame={version:1,mode:mode==='memory'&&distinct.length<2?'picture':mode==='sequence'&&scenes.length<3?'picture':mode,chapterTitle:a.name,plannedMechanic:design.mechanic,...(theme?{theme}:{}),scenes: mode==='memory'&&distinct.length>=2?distinct:selected};
  write(p,data);entry.runtimeStatus='shared-adaptation';entry.runtimeMode=data.completionGame.mode;entry.runtimeSource=p;connected++;
 }
 if(inventory.chapters.some(c=>c.runtimeStatus==='shared-adaptation'))write(file,inventory);
}
const summaryFile='__games/games/current-games-manifest.json',summary=read(summaryFile);
summary.sharedRuntimeGameCount=0;
for(const item of summary.stories){const data=read('__games/games/'+item.folder+'/current-games.json');item.sharedRuntimeGames=data.chapters.filter(c=>c.runtimeStatus==='shared-adaptation').length;summary.sharedRuntimeGameCount+=item.sharedRuntimeGames;}
write(summaryFile,summary);
console.log('Shared adaptations connected:',connected);
