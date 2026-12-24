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
  q('h2').textContent=game.theme?.title||game.chapterTitle;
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
   q('.sc-instruction').textContent=game.theme?.instruction||'Turn over two cards at a time. Find the matching pictures.';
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
   q('.sc-instruction').textContent=game.theme?.instruction||'Choose the story moments in the order they happened, from first to last.';
   board.classList.add('sc-sequence');let next=0;
   shuffle(scenes.map((_,i)=>i)).forEach(id=>{
    const s=scenes[id],b=tile(s.caption),img=document.createElement('span'),label=document.createElement('span');
    img.className='sc-scene';art(img,s);label.textContent=s.caption;b.append(img,label);
    b.onclick=()=>{if(id!==next){feedback.textContent='Try another moment. What happened next?';return;}b.disabled=true;b.classList.add('matched');label.textContent=(next+1)+'. '+s.caption;next++;feedback.textContent=next+' of '+scenes.length+' moments';if(next===scenes.length)finish();};
   });
  }else if(game.mode==='lights'){
   // Adapted from __games/examples/gideon-lantern-pattern.html.
   const theme=game.theme||{},name=theme.object||'Lantern';
   q('h2').textContent=theme.title||game.chapterTitle;
   q('.sc-instruction').textContent=theme.instruction||'Light every lamp. Each tap changes that lamp and its neighbours.';
   board.classList.add('sc-lights');art(board,scenes[0]);
   const neighbours=i=>[i,i%3?i-1:-1,i%3<2?i+1:-1,i-3,i+3].filter(n=>n>=0&&n<9);
   const state=Array(9).fill(true);
   const toggle=(a,i)=>neighbours(i).forEach(n=>a[n]=!a[n]);
   const starting=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,3);
   starting.forEach(i=>toggle(state,i));
   // The puzzle is generated from a solved state, so at least one solution exists.
   const controls=document.createElement('div');controls.className='sc-extra-controls';
   const hint=document.createElement('button');hint.type='button';hint.textContent='Hint';
   const reset=document.createElement('button');reset.type='button';reset.textContent='Reset';controls.append(hint,reset);board.before(controls);
   const buttons=state.map((_,i)=>tile(name+' '+(i+1)));
   function draw(){
    buttons.forEach((b,i)=>{b.textContent=state[i]?'Lit':'Unlit';b.classList.toggle('sc-lit',state[i]);b.setAttribute('aria-label',name+' '+(i+1)+', '+(state[i]?'lit':'unlit'));b.setAttribute('aria-pressed',String(state[i]));});
    feedback.textContent=state.filter(Boolean).length+' of 9 '+(theme.plural||'lamps')+' lit.';
   }
   buttons.forEach((b,i)=>b.onclick=()=>{if(won)return;toggle(state,i);draw();if(state.every(Boolean)){hint.disabled=reset.disabled=true;finish();}});
   hint.onclick=()=>{if(won)return;let best=0,count=10;for(let mask=1;mask<512;mask++){const trial=state.slice();let moves=0;for(let i=0;i<9;i++)if(mask>>i&1){toggle(trial,i);moves++;}if(moves<count&&trial.every(Boolean)){best=mask;count=moves;}}if(best)feedback.textContent='Try '+name.toLowerCase()+' '+(Math.log2(best&-best)+1)+'.';};
   reset.onclick=()=>{if(won)return;state.fill(true);starting.forEach(i=>toggle(state,i));draw();};draw();
  }else if(game.mode==='signals'){
   // A visual, untimed adaptation of the tap-sequence prototypes. Players
   // can request the pattern again without penalty; no generated audio.
   const theme=game.theme||{},labels=theme.labels||['First','Second','Third'];
   q('h2').textContent=theme.title||game.chapterTitle;
   q('.sc-instruction').textContent=theme.instruction||'Look at the pattern, then repeat the signals in order.';
   board.classList.add('sc-signals');
   const controls=document.createElement('div');controls.className='sc-signal-controls';
   const prompt=document.createElement('p');prompt.className='sc-signal-pattern';prompt.setAttribute('aria-live','polite');
   const ready=document.createElement('button');ready.type='button';controls.append(prompt,ready);board.before(controls);
   const pattern=Array.from({length:4},()=>Math.floor(Math.random()*labels.length));
   let round=2,next=0,watching=true;
   const buttons=labels.map((label,i)=>{const b=tile(label),img=document.createElement('span'),caption=document.createElement('span');img.className='sc-scene';art(img,scenes[i%scenes.length]);caption.textContent=label;b.append(img,caption);return b;});
   function show(){watching=true;next=0;prompt.textContent='Remember: '+pattern.slice(0,round).map(i=>labels[i]).join(' → ');ready.textContent='Ready — hide pattern';buttons.forEach(b=>b.disabled=true);feedback.textContent='Round '+(round-1)+' of 3';}
   ready.onclick=()=>{if(won)return;if(watching){watching=false;prompt.textContent='Your turn!';ready.textContent='Show pattern again';buttons.forEach(b=>b.disabled=false);buttons[0].focus();}else show();};
   buttons.forEach((b,i)=>b.onclick=()=>{if(won||watching)return;if(i!==pattern[next]){next=0;feedback.textContent='Try the pattern again from the beginning.';return;}next++;feedback.textContent=next+' of '+round+' signals';if(next===round){if(round===4){ready.disabled=true;finish();}else{round++;show();}}});show();
  }else if(game.mode==='craft'){
   // Recipe selection inspired by __games/examples/Crafting_v2; no inventory grind.
   const theme=game.theme, recipes=theme.recipes;
   q('h2').textContent=theme.title||game.chapterTitle;
   q('.sc-instruction').textContent='Choose the two materials that match each task, then combine them.';
   board.classList.add('sc-craft');
   const prompt=document.createElement('div'),combine=document.createElement('button');
   prompt.className='sc-craft-prompt';combine.type='button';combine.textContent='Combine';board.before(prompt);
   let round=0,selected=new Set(),buttons=[];
   const materials=shuffle([...new Set(recipes.flatMap(r=>r.ingredients).concat(theme.extras||[]))]);
   function draw(){prompt.textContent=recipes[round].result+' — '+recipes[round].hint;buttons.forEach((b,i)=>{b.classList.toggle('picked',selected.has(i));b.setAttribute('aria-pressed',String(selected.has(i)));});combine.disabled=selected.size!==2;}
   materials.forEach((name,i)=>{const b=tile(name);b.textContent=name;buttons.push(b);b.onclick=()=>{if(won)return;if(selected.has(i))selected.delete(i);else if(selected.size<2)selected.add(i);else{feedback.textContent='Choose only two materials.';return;}draw();};});
   const controls=document.createElement('div');controls.className='sc-extra-controls';controls.append(combine);board.before(controls);
   combine.onclick=()=>{if(won||selected.size!==2)return;const chosen=[...selected].map(i=>materials[i]);if(!recipes[round].ingredients.every(n=>chosen.includes(n))){feedback.textContent='Try again. Look at the clue and the materials.';return;}round++;selected.clear();if(round===recipes.length){combine.disabled=true;finish();return;}feedback.textContent=round+' of '+recipes.length+' tasks complete.';draw();};draw();
  }else if(game.mode==='packing'){
   // 4x3 placement puzzle inspired by the local fit_pieces_4x3 prototype.
   const theme=game.theme||{},names=theme.labels||['A','B','C','D'];
   q('h2').textContent=theme.title||game.chapterTitle;
   q('.sc-instruction').textContent='Fit all four supplies into the 4 × 3 space. Choose a piece, rotate it if needed, then tap where its top-left filled square goes. Tap a placed piece to remove it.';
   board.classList.add('sc-packing');
   const cells=Array(12).fill(-1),pieces=[[[0,0],[1,0],[0,1]],[[0,0],[1,0],[1,1]],[[1,0],[0,1],[1,1]],[[0,0],[0,1],[1,1]]],placed=new Set();
   let selected=0;
   const controls=document.createElement('div');controls.className='sc-pack-controls';
   const options=names.map((name,i)=>{const b=document.createElement('button');b.type='button';b.onclick=()=>{if(!won&&!placed.has(i)){selected=i;draw();}};controls.append(b);return b;});
   const rotate=document.createElement('button');rotate.type='button';rotate.textContent='Rotate';rotate.onclick=()=>{if(won||placed.has(selected))return;const rotated=pieces[selected].map(([x,y])=>[-y,x]),minX=Math.min(...rotated.map(p=>p[0])),minY=Math.min(...rotated.map(p=>p[1]));pieces[selected]=rotated.map(([x,y])=>[x-minX,y-minY]);draw();};controls.append(rotate);board.before(controls);
   const squares=cells.map((_,i)=>tile('Space '+(i+1)));
   function draw(){squares.forEach((b,i)=>{const id=cells[i];b.textContent=id<0?'·':names[id];b.setAttribute('aria-label','Space '+(i+1)+(id<0?' empty':': '+names[id]));b.setAttribute('data-piece',id);});options.forEach((b,i)=>{const p=pieces[i],w=Math.max(...p.map(v=>v[0]))+1,h=Math.max(...p.map(v=>v[1]))+1;b.textContent=names[i]+' '+Array.from({length:h},(_,y)=>Array.from({length:w},(_,x)=>p.some(v=>v[0]===x&&v[1]===y)?'■':'□').join('')).join(' / ');b.disabled=placed.has(i);b.setAttribute('aria-pressed',String(i===selected&&!placed.has(i)));});feedback.textContent=placed.size+' of 4 pieces placed.';}
   squares.forEach((b,i)=>b.onclick=()=>{if(won)return;if(cells[i]>=0){const id=cells[i];for(let j=0;j<12;j++)if(cells[j]===id)cells[j]=-1;placed.delete(id);selected=id;draw();return;}if(placed.has(selected))return;const x=i%4,y=Math.floor(i/4),anchor=Math.min(...pieces[selected].filter(p=>p[1]===0).map(p=>p[0])),coords=pieces[selected].map(([dx,dy])=>[x+dx-anchor,y+dy]);if(coords.some(([xx,yy])=>xx<0||xx>=4||yy>=3||cells[yy*4+xx]>=0)){feedback.textContent='That piece does not fit here. Try rotating it or another space.';return;}coords.forEach(([xx,yy])=>cells[yy*4+xx]=selected);placed.add(selected);if(placed.size===4){draw();options.forEach(o=>o.disabled=true);rotate.disabled=true;finish();return;}selected=pieces.findIndex((_,n)=>!placed.has(n));draw();});draw();
  }else if(game.mode==='stack'){
   // Size-and-balance stacking, inspired by the local tower and balance games.
   const theme=game.theme||{},name=theme.object||'Block';
   q('h2').textContent=theme.title||game.chapterTitle;
   q('.sc-instruction').textContent='Build a stable stack. Start with the widest piece, then place each smaller piece on top. This is a themed puzzle, not a new Bible event.';
   board.classList.add('sc-stack');art(board,scenes[0]);
   const tower=document.createElement('div');tower.className='sc-stack-tower';tower.setAttribute('aria-label','Your stack');board.before(tower);
   const pieces=shuffle([5,4,3,2,1]);let next=5;
   const buttons=pieces.map(n=>{const b=tile(name+' width '+n);b.textContent=name+' '+n;b.style.width=(37+n*12)+'%';b.onclick=()=>{
    if(won||b.disabled)return;
    if(n!==next){feedback.textContent='That size will not make a stable stack yet. Choose the widest remaining piece.';return;}
    const level=document.createElement('div');level.className='sc-stack-level';level.textContent=name+' '+n;level.style.width=(37+n*12)+'%';tower.append(level);
    b.disabled=true;b.classList.add('matched');next--;feedback.textContent=(5-next)+' of 5 pieces stacked';if(!next)finish();
   };return b;});
  }else if(game.mode==='crossing'){
   // Watch-and-move river crossing adaptation. Safe connected lanes, no timer.
   const theme=game.theme||{},traveller=theme.traveller||'Traveller',steps=6;
   q('h2').textContent=theme.title||game.chapterTitle;
   q('.sc-instruction').textContent=theme.instruction||'Cross the path one row at a time. Choose a clear tile in the same or neighbouring lane. A safe route is always available.';
   board.classList.add('sc-crossing');art(board,scenes[0]);
   let row=0,lane=1;const safe=[];let guaranteed=1;
   for(let r=0;r<steps;r++){
    const lanes=[0,1,2].filter(c=>Math.abs(c-guaranteed)<=1);guaranteed=lanes[Math.floor(Math.random()*lanes.length)];
    safe.push(new Set([guaranteed]));
   }
   const tiles=Array.from({length:steps*3},(_,i)=>tile('Step '+(Math.floor(i/3)+1)+', lane '+(i%3+1)));
   function draw(){tiles.forEach((b,i)=>{const rr=Math.floor(i/3),c=i%3,clear=safe[rr].has(c),passed=rr<row;b.textContent=passed?(clear?'✓':'·'):(clear?'◈':'×');b.classList.toggle('matched',passed&&clear);b.classList.toggle('sc-cross-safe',clear&&!passed);b.disabled=passed||rr!==row;b.setAttribute('aria-label','Step '+(rr+1)+', lane '+(c+1)+(clear?' clear':' blocked'));});}
   tiles.forEach((b,i)=>b.onclick=()=>{if(won||b.disabled)return;const c=i%3;if(!safe[row].has(c)||Math.abs(c-lane)>1){feedback.textContent='Look for a clear tile within one lane of '+traveller.toLowerCase()+'.';return;}lane=c;row++;feedback.textContent=row+' of '+steps+' steps crossed';draw();if(row===steps)finish();});draw();
  }else if(game.mode==='catch'){
   // Catch-and-collect adaptation of manna_drop; the untimed option is the default.
   const theme=game.theme||{},name=theme.object||'Token',goal=6;let caught=0,target=-1,timed=false;
   q('h2').textContent=theme.title||game.chapterTitle;
   q('.sc-instruction').textContent='Catch the falling '+name.toLowerCase()+' by tapping its lane. Try the timed option for a challenge, or play without a time limit.';
   board.classList.add('sc-catch');art(board,scenes[0]);
   const controls=document.createElement('div');controls.className='sc-extra-controls';const timing=document.createElement('button');timing.type='button';timing.textContent='Timer: off';controls.append(timing);board.before(controls);
   const lanes=[0,1,2].map(i=>{const b=tile('Catch in lane '+(i+1));return b;});
   function start(){clearTimeout(timer);target=Math.floor(Math.random()*3);lanes.forEach((b,i)=>{b.textContent=i===target?name:'Basket';b.classList.toggle('sc-catch-target',i===target);b.classList.toggle('sc-catch-timed',timed&&i===target);b.setAttribute('aria-label','Lane '+(i+1)+(i===target?' — '+name:' — empty'));});if(timed)timer=setTimeout(()=>{feedback.textContent='Try the next drop — no points lost.';start();},2400);}
   timing.onclick=()=>{if(won)return;timed=!timed;timing.textContent='Timer: '+(timed?'on':'off');start();};
   lanes.forEach((b,i)=>b.onclick=()=>{if(won)return;if(i!==target){feedback.textContent='Look for the lane with the '+name.toLowerCase()+'.';return;}clearTimeout(timer);caught++;feedback.textContent=caught+' of '+goal+' collected';if(caught===goal){timing.disabled=true;finish();return;}start();});start();
  }else if(game.mode==='route'){
   q('.sc-instruction').textContent=game.theme?.instruction||'Guide the traveller to the star. Tap neighbouring squares and avoid the blocked ground.';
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
