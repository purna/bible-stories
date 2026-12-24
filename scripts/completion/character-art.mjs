// Original storybook costumes: visual continuity, not historical portraits.
const elder=new Set('abram sarai isaac jacob noah moses aaron jethro jesse eli samuel naomi mordecai job elijah isaiah jeremiah'.split(' '));
const royal=new Set('pharaoh princess saul xerxes vashti esther haman artaxerxes ahaz hezekiah jehoiakim zedekiah ahab jezebel nebu belshazzar darius solomon'.split(' '));
const military=new Set('goliath soldier joab uriah naaman barak sisera'.split(' '));
const religious=new Set('priest aaron eli samuel ezra'.split(' '));
const bare=new Set('adam eve cain abel seth'.split(' '));
const hash=s=>[...s].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);
const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
const line=(d,stroke,width=2)=>path(d,'none','stroke="'+stroke+'" stroke-width="'+width+'"');
const circle=(x,y,r,fill,extra='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
export function characterStyle(key,context={}){
 if(key==='child'&&['Hannah','Samuel'].includes(context.story))return {id:'samuel',stage:'child'};
 if(key==='david'&&context.story==='David'&&context.chapter>=6)return {id:key,stage:'king'};
 return {id:key,stage:key==='child'?'child':elder.has(key)?'elder':'adult'};
}
export function characterFigure(key,x,y,s,palette,pose=0,context={}){
 const {id,stage}=characterStyle(key,context),[base,head,skin,beard]=palette;
 const n=hash(id),young=stage==='child',old=stage==='elder',king=stage==='king'||royal.has(id),fighter=military.has(id),priest=religious.has(id)&&!young;
 const female=!beard&&!young&&!['david','pharaoh','angel','elihu'].includes(id)&&!fighter;
 const hair=old?'#a69b8b':['#4b352c','#392c29','#604332','#514139'][n%4],ink='#3b2e29',shade='#4d392e';
 const robe=young&&id==='samuel'?'#a5a084':base,trim=young&&id==='samuel'?'#dfd5bf':head;
 // Foot baseline and placement are unchanged. Costume/face remain inside
 // the old silhouette footprint, and retain a 3.8px outline.
 let body='<ellipse cx="0" cy="3" rx="52" ry="10" fill="#493a2f" opacity=".24" stroke="none"/>'+
  path('M-27-163Q-5-174 28-162L54-119 45-96 31-113 54-10Q1 7-53-10L-31-115-45-97-57-118Z',robe)+
  path('M-25-158Q-10-142-2-125L-9-16Q12-9 31-14L16-116 27-155Z',shade,'opacity=".15" stroke="none"')+
  line('M-24-139L-39-24M6-127L-2-25M31-118L43-27',shade,2.5)+
  path('M-36-16Q0-5 36-16L43-9Q0 2-44-9Z',trim,'opacity=".85" stroke-width="1.8"')+
  path('M-29-106Q1-101 34-107L36-97Q0-90-32-97Z',priest||king?trim:'#78563d','stroke-width="2"');
 if(priest)body+=path('M-25-154L-11-132-11-94H17V-131L31-154 23-161 9-139-4-139-18-162Z',trim,'stroke-width="2"')+line('M-8-126H14M-8-118H14M-8-110H14','#a68a57');
 else if(king)body+=path('M-27-161L0-145 30-161 24-145 0-130-22-145Z','#d5b36a','stroke-width="2"');
 else if(n%3===0||female)body+=path('M-27-161L30-105 18-93-38-150Z',trim,'stroke-width="2"');
 body+=line('M-29-9L-34 0H-8M26-9L31 0H10',ink,6)+line('M-32-3l9-3M17-6l12 3','#c59a63')+
  line('M-48-116Q-56-103-52-91 '+(pose===1?'M46-122Q61-158 69-190':pose===2?'M46-121Q60-116 68-105':'M46-117Q51-104 49-90'),skin,12)+
  circle(-52,-91,6,skin,'stroke-width="1.5"')+circle(pose===1?69:pose===2?68:49,pose===1?-190:pose===2?-105:-90,6,skin,'stroke-width="1.5"');
 // Faces use shared proportions; differing head coverings give the cast
 // immediately readable silhouettes without changing skin-tone assignments.
 body+='<ellipse cy="-198" rx="'+(young?34:31+n%3)+'" ry="36" fill="'+skin+'"/>'+
  path('M-27-214Q-30-232 0-233Q29-232 32-203L24-210Q3-225-27-214Z',hair,'stroke-width="2"')+
  line('M-13-203q5-3 10 0m13 0q5-3 10 0',hair,2.3)+
  circle(-8,-197,2.7,ink,'stroke="none"')+circle(15,-197,2.7,ink,'stroke="none"')+line('M4-198l3 10-7 1',shade,1.8);
 if((beard&&!young)||stage==='king')body+=path('M-22-188Q-1-177 22-189L20-172Q1 '+(old?-151:-164)+'-20-172Z',hair,'stroke-width="2"')+line('M-8-180q8 3 16 0',ink,1.7)+line('M-11-173l4 9m10-10l2 9',old?'#d3cabc':'#76604c',1.5);
 else body+=line('M-8-180q8 4 16 0',shade);
 if(king)body+=path('M-34-213L-31-233Q0-250 31-233L35-212Z',trim,'stroke-width="2.6"')+path('M-34-219Q0-226 34-219L33-210Q0-217-33-210Z','#e0bd70','stroke-width="2"')+circle(0,-219,5,robe,'stroke-width="1.5"');
 else if(fighter)body+=path('M-34-205Q-40-233 0-239Q40-234 34-205L25-186 21-207H-21L-25-186Z','#a7a29a','stroke-width="3"')+line('M-27-213H27M0-237V-214','#d4c9b2',3);
 else if(!bare.has(id)&&!young&&id!=='david'){
  if(female||old||n%3===0)body+=path('M-32-217Q-36-238 0-241Q35-239 36-214L43-164 25-159 26-211Q2-226-26-211L-25-172-40-166Z',trim,'stroke-width="2.5"')+line('M-30-221Q0-234 29-222M32-196l3 23','#8d7355');
  else body+=path('M-33-212Q-37-239 2-239Q36-238 34-211Q0-219-33-212Z',trim,'stroke-width="2.5"')+line('M-27-229Q0-238 25-228M-30-220Q0-228 29-219','#8d7355');
 }else if(young||id==='david')body+=path('M-32-212Q-39-232-20-236Q-7-245 11-237Q39-238 34-207L26-213 19-227 6-218-5-229-14-217-24-223Z',hair,'stroke-width="2.5"');
 if(old)body+=line('M-22-194l-4 4m53-4l4 4','#8e6046',1.5);
 return '<g transform="translate('+x+' '+y+') scale('+s+')" data-character="'+id+'" data-character-stage="'+stage+'" data-character-art="2"><g stroke="'+ink+'" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round">'+body+'</g></g>';
}
