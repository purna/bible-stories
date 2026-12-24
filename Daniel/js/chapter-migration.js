// v2.1 inserted a chapter before the former writing/lions' den chapters.
// Migrate stored ordinal progress once, preserving the original five chapter wins.
(function(global){
 const oldIds=['table','statue','furnace','writing','den'];
 const marker='bible-story:Daniel:chapter-layout:2.1';
 const stageKey=marker+':pending';
 const newIndex=n=>Number.isInteger(n)&&n>=3&&n<=4?n+1:n;
 function migratedSave(raw){
  if(!raw)return null;
  try{
   const save=JSON.parse(raw);
   if(save.chapterLayout==='2.1')return raw;
   const mapLog=xs=>Array.isArray(xs)?xs.map(v=>({...v,chapter:newIndex(v.chapter)})):xs;
   save.actIdx=newIndex(save.actIdx||0);save.chapterLayout='2.1';
   if(typeof save.state==='string'){const state=JSON.parse(save.state);state.log=mapLog(state.log);save.state=JSON.stringify(state);}
   if(typeof save.decisions==='string')save.decisions=JSON.stringify(mapLog(JSON.parse(save.decisions)));
   return JSON.stringify(save);
  }catch{return raw;}
 }
 function migrate(storage){
  try{
   if(storage.getItem(marker)==='done')return true;
   // Stage original values before making changes, allowing safe retry after interruption.
   let staged=storage.getItem(stageKey);
   if(!staged){
    const snapshot={};
    for(const prefix of ['bible-chapter:Daniel:','bible-game:Daniel:'])for(const n of [4,5])snapshot[prefix+n]=storage.getItem(prefix+n);
    snapshot.save=storage.getItem('daniel-comic-save');
    staged=JSON.stringify(snapshot);storage.setItem(stageKey,staged);
   }
   const snapshot=JSON.parse(staged);
   for(const prefix of ['bible-chapter:Daniel:','bible-game:Daniel:']){
    storage.removeItem(prefix+4);storage.removeItem(prefix+5);
    for(const n of [4,5])if(snapshot[prefix+n]!==null)storage.setItem(prefix+(n+1),snapshot[prefix+n]);
   }
   const save=migratedSave(snapshot.save);
   if(save!==null)storage.setItem('daniel-comic-save',save);
   // Existing five-chapter completion must not imply the expanded story is finished.
   storage.removeItem('bible-story:Daniel:complete');
   storage.setItem(marker,'done');storage.removeItem(stageKey);
   return true;
  }catch{return false;}
 }
 global.DanielChapterMigration={migrate,oldIds};
})(window);
