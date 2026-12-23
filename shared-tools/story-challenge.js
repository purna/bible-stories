/* Native, touch-friendly chapter-art adaptations; no third-party runtime dependencies. */
(() => {
 'use strict';
 let active=null;
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 function art(el,scene,position='center',size='100% 100%'){
  el.style.backgroundImage=[...scene.art].reverse().map(p=>'url('+JSON.stringify(new URL(p,document.baseURI).href)+')').join(',');
  el.style.backgroundPosition=position;el.style.backgroundSize=size;
 }
 function open(act,index,advance){
  const game=act?.completionGame;
  if(!game)return false;
  if(active)return true;
  const dialog=document.createElement('dialog');
  dialog.className='story-challenge';
  dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label','Chapter game: '+game.chapterTitle);
  dialog.innerHTML='<div class="sc-inner"><header><div><small>Chapter game</small><h2></h2></div><button class="sc-skip" type="button">Skip →</button></header><p class="sc-instruction"></p><div class="sc-board"></div><p class="sc-feedback" role="status" aria-live="polite"></p><button type="button" class="sc-continue" hidden>Continue →</button></div>';
  const q=s=>dialog.querySelector(s),board=q('.sc-board'),feedback=q('.sc-feedback');
  q('h2').textContent=game.chapterTitle;
  const scenes=game.scenes;
  let won=false, timer=null;
  const shade=document.createElement('div');shade.className='sc-shade';shade.setAttribute('aria-hidden','true');
  const cancelForChapter=()=>close(false);
  const onEscape=e=>{if(e.key==='Escape'){e.preventDefault();close(true);}};
  function finish(){
   if(won)return;won=true;feedback.textContent='Well done! Chapter complete.';q('.sc-continue').hidden=false;
   q('.sc-skip').hidden=true;
   board.querySelectorAll('button').forEach(b=>b.disabled=true);
   try{localStorage.setItem('bible-game:'+window.StoryProgress?.id+':'+(index+1),'complete');}catch{}
   q('.sc-continue').focus();
  }
  function close(continueStory){
   if(active!==dialog)return;active=null;clearTimeout(timer);
   dialog.close();dialog.remove();shade.remove();window.removeEventListener('story:chapterchanging',cancelForChapter);window.removeEventListener('keydown',onEscape);window.StoryRuntime?.setMode('reading');
   if(continueStory)advance();
  }
  q('.sc-skip').onclick=()=>close(true);q('.sc-continue').onclick=()=>close(true);
  dialog.addEventListener('cancel',e=>{e.preventDefault();close(true);});
  function tile(label){
   const b=document.createElement('button');b.type='button';b.className='sc-tile';b.setAttribute('aria-label',label);board.append(b);return b;
  }
  if(game.mode==='memory'){
   q('.sc-instruction').textContent='Turn over two cards at a time. Find the matching pictures.';
   board.classList.add('sc-memory');
   let first=null,busy=false,matched=0;
   shuffle(scenes.flatMap((_,i)=>[i,i])).forEach((id,i)=>{
    const b=tile('Reveal card '+(i+1));b.textContent='?';b.onclick=()=>{
     if(won||busy||b.disabled||first?.b===b)return;
     art(b,scenes[id]);b.textContent='';b.setAttribute('aria-label','Picture: '+scenes[id].caption);
     if(!first){first={b,id,i};return;}
     const previous=first;first=null;
     if(previous.id===id){b.disabled=previous.b.disabled=true;b.classList.add('matched');previous.b.classList.add('matched');matched++;feedback.textContent=matched+' of '+scenes.length+' pairs';if(matched===scenes.length)finish();}
     else{busy=true;timer=setTimeout(()=>{for(const t of [{b,i},previous]){t.b.style.backgroundImage='none';t.b.textContent='?';t.b.setAttribute('aria-label','Reveal card '+(t.i+1));}busy=false;},750);}
    };
   });
  }else if(game.mode==='sequence'){
   q('.sc-instruction').textContent='Choose the story moments in the order they happened, from first to last.';
   board.classList.add('sc-sequence');let next=0;
   shuffle(scenes.map((_,i)=>i)).forEach(id=>{
    const s=scenes[id],b=tile(s.caption),img=document.createElement('span'),label=document.createElement('span');
    img.className='sc-scene';art(img,s);label.textContent=s.caption;b.append(img,label);
    b.onclick=()=>{if(id!==next){feedback.textContent='Try another moment. What happened next?';return;}b.disabled=true;b.classList.add('matched');label.textContent=(next+1)+'. '+s.caption;next++;feedback.textContent=next+' of '+scenes.length+' moments';if(next===scenes.length)finish();};
   });
  }else if(game.mode==='route'){
   q('.sc-instruction').textContent='Guide the traveller to the star. Tap neighbouring squares and avoid the blocked ground.';
   board.classList.add('sc-route');art(board,scenes[0]);
   const width=5,last=24;let current=0;
   // Reserve a random monotone path to guarantee a reachable goal.
   const protectedCells=new Set([0]);let cursor=0;
   while(cursor!==last){const canRight=cursor%width!==width-1,canDown=cursor<20;cursor+=canRight&&(!canDown||Math.random()<.5)?1:width;protectedCells.add(cursor);}
   const blocked=new Set(shuffle(Array.from({length:25},(_,i)=>i).filter(i=>!protectedCells.has(i))).slice(0,7));
   const buttons=Array.from({length:25},(_,i)=>tile('Square '+(i+1)));
   function draw(){buttons.forEach((b,i)=>{const wall=blocked.has(i),at=i===current,goal=i===last;b.textContent=wall?'×':at?'●':goal?'★':'';b.classList.toggle('sc-wall',wall);b.classList.toggle('picked',at);b.classList.toggle('sc-goal',goal);b.setAttribute('aria-label','Square '+(i+1)+(wall?' blocked':at?' traveller':goal?' goal':''));b.disabled=wall;});}
   buttons.forEach((b,i)=>b.onclick=()=>{if(won||blocked.has(i))return;const distance=Math.abs(Math.floor(i/width)-Math.floor(current/width))+Math.abs(i%width-current%width);if(distance!==1){feedback.textContent='Choose a square directly beside the traveller.';return;}current=i;draw();feedback.textContent='Keep going towards the star.';if(i===last)finish();});draw();
  }else if(game.mode==='search'){
   q('.sc-instruction').textContent='Look closely at the highlighted picture detail. Find the matching piece in the scene.';
   board.classList.add('sc-picture','sc-search');
   const scene=scenes[Math.floor(scenes.length/2)],preview=document.createElement('div');preview.className='sc-preview sc-search-target';preview.setAttribute('role','img');preview.setAttribute('aria-label','Find this detail');board.before(preview);
   const target=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,3);let round=0;
   const buttons=Array.from({length:9},(_,i)=>tile('Find detail '+(i+1)));
   const crop=i=>(i%3)*50+'% '+Math.floor(i/3)*50+'%';
   buttons.forEach((b,i)=>{art(b,scene,crop(i),'300% 300%');b.onclick=()=>{if(won||b.disabled)return;if(i!==target[round]){feedback.textContent='Look again — compare the shapes and colours.';return;}b.disabled=true;b.classList.add('matched');round++;if(round===target.length){finish();return;}feedback.textContent=round+' of 3 details found';art(preview,scene,crop(target[round]),'300% 300%');};});
   art(preview,scene,crop(target[0]),'300% 300%');
  }else{
   q('.sc-instruction').textContent='Put the picture back together. Tap one piece, then another to swap them.';
   board.classList.add('sc-picture');
   const scene=scenes[Math.floor(scenes.length/2)],preview=document.createElement('div');
   preview.className='sc-preview';art(preview,scene);preview.setAttribute('role','img');preview.setAttribute('aria-label','Reference picture: '+scene.caption);board.before(preview);
   const target=[0,1,2,3,4,5,6,7,8];let order=shuffle(target),selected=-1;if(order.every((v,i)=>v===i)) [order[0],order[1]]=[order[1],order[0]];
   const buttons=target.map(i=>tile('Picture piece '+(i+1)));
   function draw(){buttons.forEach((b,i)=>{const n=order[i];art(b,scene,(n%3)*50+'% '+Math.floor(n/3)*50+'%','300% 300%');b.classList.toggle('picked',i===selected);b.setAttribute('aria-pressed',String(i===selected));b.setAttribute('aria-label','Position '+(i+1)+', picture piece '+(n+1));});}
   buttons.forEach((b,i)=>b.onclick=()=>{if(selected===i){selected=-1;draw();return;}if(selected<0){selected=i;draw();return;}[order[selected],order[i]]=[order[i],order[selected]];selected=-1;draw();const count=order.filter((n,i)=>n===i).length;feedback.textContent=count+' of 9 pieces in place';if(count===9)finish();});draw();
  }
  document.body.append(shade,dialog);active=dialog;window.StoryRuntime?.setMode('game',{lock:'chapter-challenge'});dialog.show();
  window.addEventListener('story:chapterchanging',cancelForChapter);window.addEventListener('keydown',onEscape);
  q('.sc-skip').focus();
  return true;
 }
 window.StoryChapterGames={open};
})();
