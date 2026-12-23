// Deterministic authoring source for Abraham 2–10, Babel, Enoch and Moses.
// Run from repo root. Existing chapter-beat art remains as a fallback.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {abraham,babel,enoch} from './completion/patriarch-panels.mjs';
import {moses as mosesText,mosesArt} from './completion/moses-text.mjs';
const moses=mosesText.map((pages,i)=>pages.map(([cite,text,speaker='narrator'],j)=>[cite,speaker,text,...mosesArt[i][j]]));
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ink='#362c29';
const tones={
 seaway:['#659cb7','#c0dad0','#76959a','#d8bd90'],dry:['#779eb3','#e7ba7a','#a98666','#cfad78'],egypt:['#6cacc1','#f5d394','#b59673','#e7c48c'],palace:['#476e85','#dfb778','#8c735a','#c5a57c'],
 hill:['#77a6b9','#f3d5a2','#8a9079','#cbb68a'],pasture:['#8ebac4','#eee0a6','#7d9971','#9cb47a'],river:['#80b8c6','#f1dea3','#879d6e','#a7bf7e'],city:['#83a2ad','#f2ce97','#a0816b','#d7ab74'],
 night:['#121e3b','#455a78','#34445c','#6d6b6d'],stars:['#142340','#4d6889','#35475e','#6e716e'],dusk:['#5b6789','#e2ad84','#777389','#bd9578'],dawn:['#958ca9','#f7c996','#b29a83','#d1ac79'],
 spring:['#8db8c4','#f0d6a2','#ad9e7d','#bfb27b'],oak:['#85b3c0','#f6ddaa','#8a9c77','#b7b987'],tent:['#8bafba','#eed3a0','#a99276','#c9ad7c'],smoky:['#8a8790','#d9b397','#9c877b','#bba18a'],mountain:['#7592b0','#efd6a3','#858ba0','#b3a292'],plain:['#8fb4c2','#f4dba6','#aa9d80','#c3b584']
};
const rand=seed=>()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const group=(x,y,scale,body)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+body+'</g>';
const outline=(body)=>'<g stroke="'+ink+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">'+body+'</g>';
const motion=(id,content,axis='Y',amount=5,dur=4)=>'<style>.'+id+'{animation:'+id+'-motion '+dur+'s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}@keyframes '+id+'-motion{0%,100%{transform:translate'+axis+'(0)}50%{transform:translate'+axis+'('+amount+'px)}}@media(prefers-reduced-motion:reduce){.'+id+'{animation:none}}</style><g class="'+id+'">'+content+'</g>';
const svg=(label,body)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" role="img" aria-label="'+esc(label)+'"><title>'+esc(label)+'</title>'+body+'</svg>\n';
function figure(x,y,s,robe,head,skin='#b9805e',beard=true,pose=0){
 const arm=pose===1?'M24-145Q64-160 72-196':pose===2?'M24-145Q58-130 70-104':'M24-145Q47-124 50-90';
 return group(x,y,s,outline('<ellipse cx="0" cy="3" rx="52" ry="11" fill="#453b32" opacity=".23" stroke="none"/><path d="M-24-158Q0-177 28-155L53-12Q0 2-50-12Z" fill="'+robe+'"/><path d="M-24-158L19-150 34-22M-18-142L-32-30M8-134L-4-23" fill="none" stroke="#5e4b3e" opacity=".35"/><path d="M-27-14L-34 0H-6M23-12L33 0H8" fill="none" stroke-width="8"/><path d="M-25-145Q-53-128-52-94 '+arm+'" fill="none" stroke="'+skin+'" stroke-width="14"/><ellipse cy="-194" rx="32" ry="36" fill="'+skin+'"/><path d="M-34-193Q-43-237 4-238Q40-237 37-193L25-186 19-222Q-5-204-34-193Z" fill="'+head+'"/><path d="M-33-206L-40-165  -23-167 -18-205M30-207L39-166 22-171" fill="'+head+'"/><path d="M-14-191h3m23 0h3" stroke-width="4"/><path d="M5-191l2 10-7 1" fill="none" stroke-width="2"/>'+(beard?'<path d="M-21-176Q0-162 20-176L16-160Q0-147-16-161Z" fill="#514539" stroke-width="2"/>':'<path d="M-8-175q8 4 16 0" fill="none" stroke-width="2"/>')));
}
const human={
 xerxes:['#756d99','#e5bd68','#b67f58',true],vashti:['#ad7187','#e4bc75','#bb875e',false],esther:['#6b8aa4','#e6cb8b','#b77d58',false],mordecai:['#87916d','#ddd0ae','#a97554',true],haman:['#9e6c53','#d8b56c','#bc8057',true],nehemiah:['#697d9b','#e0c7a0','#b47e54',true],artaxerxes:['#8a6b8e','#e1b86a','#b47b57',true],sanballat:['#987d56','#d6c4a2','#b17d54',true],tobiah:['#9a7478','#dec7a4','#b57f55',true],ezra:['#a29b80','#e4d2ab','#af7955',true],
 isaiah:['#798b82','#e3caa3','#b2805a',true],ahaz:['#9f7b65','#e0be78','#b27c56',true],hezekiah:['#867da1','#dbc179','#b58158',true],servant:['#c3ba9c','#9c795b','#b38157',true],jeremiah:['#777ca0','#ded0b1','#ad7a55',true],baruch:['#9e875e','#dfcea6','#b27d56',true],jehoiakim:['#a36c64','#e2bb77','#af7a56',true],potter:['#a47b57','#d9ba93','#b57e56',true],zedekiah:['#637d95','#e7c27b','#b88255',true],hananiah:['#a17e97','#e0d0b0','#b47d57',true],ebed:['#709196','#d4c29f','#80563e',true],
 elijah:['#82745d','#d4c0a0','#b57c54',true],elisha:['#819b81','#d5c5a9','#b78059',true],widow:['#8f7c91','#e0d2b7','#b3805b',false],shunammite:['#a77d68','#dfc6a4','#b98259',false],naaman:['#637c9b','#d4ae70','#b47c58',true],job:['#8d806b','#cbbf9d','#b27c57',true],wife:['#9b7687','#dfc4a2','#b17b57',false],friend:['#988867','#e0ccad','#ad7f56',true],elihu:['#6e8b92','#e6d1b1','#b77f58',false],
 rahab:['#a65e74','#dcc8a4','#b77c59',false],achan:['#83735b','#d6c09d','#b3835f',true],caleb:['#7d916c','#e7d7b9','#aa7754',true],hannah:['#986e87','#e6cdab','#b98259',false],elkanah:['#85795b','#d8c3a3','#a87550',true],peninnah:['#a8754f','#e0c3a2','#b38054',false],eli:['#c4b895','#d9d1bc','#a87554',true],samuel:['#a5a084','#dfd5bf','#a97554',true],saul:['#6c7795','#d7bf7b','#ae7857',true],david:['#827b9c','#a18054','#b98458',false],
 jacob:['#887451','#e3c899','#ad7751',true],esau:['#92553d','#a36439','#b47a51',true],isaac:['#8b8973','#e0d7c4','#b37f57',true],rebekah:['#927eac','#ead3af','#b87c57',false],laban:['#727b8c','#d9c4a3','#ac7655',true],rachel:['#699185','#e7d5b5','#bf895d',false],leah:['#b37c65','#e5c39f','#b7805b',false],joseph:['#597fa2','#d9c59f','#b38159',true],potiphar:['#597d71','#e3bc72','#b18058',true],potipharswife:['#b37984','#c6a16b','#ab7352',false],cupbearer:['#b78958','#e1cfa0','#b5845c',true],baker:['#a6a08a','#eae0c4','#ae7850',true],benjamin:['#788fbd','#ded0a1','#b07d59',true],judah:['#976f55','#e2c49e','#a97452',true],adam:['#8c744e','#79604b','#b58155',true],eve:['#899261','#624c3b','#b9825d',false],cain:['#9d634f','#71533d','#ad7952',true],abel:['#6b8979','#705744','#b7805a',true],seth:['#8e83a0','#d6b98b','#b48158',true],
 moses:['#8a7063','#dfd7cb','#ad7e5c',true],aaron:['#e4cf9e','#e3d4b8','#b28058',true],jethro:['#777e55','#e1d1ad','#af7b56',true],miriam:['#9d6b8c','#e0c6ad','#ac7859',false],princess:['#527e8c','#e5c36a','#bb875d',false],joshuap:['#6d8f99','#ddc79c','#b48259',true],
 enoch:['#5f806d','#e5cfab','#ac7953',true],jared:['#a27750','#d2c3ae','#b47e56',true],family:['#ad7d82','#ded5a5','#b58360',false],
 abram:['#8b7950','#e6d1a1','#b98660',true],sarai:['#a86b58','#e7d7b7','#b98260',false],hagar:['#557d82','#e3cda2','#a86c4d',false],lot:['#788960','#dfc08c','#b7835d',true],child:['#a78b57','#e8cca0','#bd8965',false],
 pharaoh:['#375e79','#e2c482','#b77c56',false],priest:['#ece0bd','#e6e0ce','#bc8a66',true],angel:['#e5dfc7','#f4e7bd','#c39671',false],worker:['#ad7852','#dbc39a','#b9805e',true],herder:['#799070','#e4c89a','#af7956',true],messenger:['#95759a','#ead0a1','#ba855e',true]
};
function person(k,x,y,s,pose=0){return figure(x,y,s,...human[k],pose)}
function tent(x,y,s){return group(x,y,s,outline('<path d="M-148 0L-15-173 143 0Z" fill="#b5794e"/><path d="M-15-173L26 0H143Z" fill="#8f5b44"/><path d="M-15-173L-56 0H26Z" fill="#554139"/><path d="M-127-22L-180 8M125-25L174 7M-15-173V-187" fill="none"/><path d="M-110-34L-25-147 32-24" fill="none" stroke="#e0b385" stroke-width="3"/>'))}
function tree(x,y,s){return group(x,y,s,outline('<path d="M-17 0Q-6-85-16-160L-81-228M0-150L74-233M-4-95L65-157" fill="none" stroke="#765640" stroke-width="22"/><path d="M-150-220Q-170-306-74-324Q-20-373 51-330Q147-339 155-254Q196-194 102-173Q16-119-68-169Q-159-151-150-220Z" fill="#70854d"/><path d="M-100-244Q-49-290 16-280T110-230M-50-206Q15-248 64-207" fill="none" stroke="#9eae66" stroke-width="11" opacity=".8"/>'))}
function sheep(x,y,s,ram=false){return group(x,y,s,outline('<path d="M-32-16L-34 0M16-16L19 0M-11-15L-9 0M33-17L32 0" fill="none" stroke="#614c3b" stroke-width="5"/><path d="M-49-45Q-44-67-20-62Q4-78 20-59Q53-65 58-36Q53-14 17-14H-28Q-60-21-49-45Z" fill="#f1e1be"/><ellipse cx="53" cy="-43" rx="19" ry="16" fill="#8b684d"/><path d="M69-49l12-5M46-46h1" fill="none"/>'+(ram?'<path d="M50-55q-9-26 17-23q22 5 5 23q-13 9-16-4" fill="none" stroke="#b88748" stroke-width="8"/>':'')))}
function donkey(x,y,s){return group(x,y,s,outline('<path d="M-75-14L-80 0M-15-14L-14 0M55-14L50 0M77-17L80 0M-92-65L-111-29" fill="none" stroke="#6f594a" stroke-width="9"/><path d="M-96-75Q-74-121-20-105L48-95 70-154 91-153 105-122 93-89 86-23Q0 7-90-23Z" fill="#aa8c6b"/><path d="M74-150L68-186 83-183 87-153M91-150L100-189 109-182 104-143" fill="#aa8c6b"/><path d="M-65-104H32L49-63H-76Z" fill="#b76e53"/><path d="M-58-94H29M-62-82H36" stroke="#ead5a3"/><circle cx="96" cy="-132" r="3"/>'))}
function house(x,y,s,gate=false){return group(x,y,s,outline('<path d="M-101 0V-160H92V0Z" fill="#c59665"/><path d="M92-160l43-28V-26L92 0Z" fill="#946947"/><path d="M-101-160l43-28h193l-43 28Z" fill="#e4c08d"/><path d="M-96-128H90M-96-90H90M-96-53H90" stroke="#aa7955" stroke-width="3"/><path d="M-24 0v-63q24-46 48 0V0Z" fill="#69503c"/>'+(gate?'<path d="M-95-160v-36h30v36m58 0v-36h30v36m39 0v-36h30v36" fill="#c59665"/>':'<rect x="-71" y="-113" width="24" height="31" fill="#78573e"/>')))}
function tower(x,y,s,n){let body='';for(let i=0;i<n;i++){const w=370-i*70,h=85,yy=-i*h;body+='<path d="M'+(-w/2)+' '+yy+'v-'+h+'h'+w+'v'+h+'Z" fill="'+['#bf8756','#c49161','#d0a070','#d8ac7a','#dfb782'][i]+'"/><path d="M'+(-w/2)+' '+(yy-42)+'h'+w+'" stroke="#9b6949" stroke-width="3"/>';for(let j=-w/2+30;j<w/2;j+=52)body+='<path d="M'+j+' '+yy+'v-41m17-1v-42" stroke="#a07151" stroke-width="2"/>';if(i<n-1)body+='<path d="M'+(-w/2-25)+' '+(yy-h)+'h'+(w+50)+'" stroke="#72513a" stroke-width="9"/>'}return group(x,y,s,outline(body+'<path d="M-29 0V-65Q0-91 29-65V0" fill="#624b3d"/>'))}
function props(k,x,y,s,seed){
 const g=b=>group(x,y,s,outline(b));
 if(human[k])return person(k,x,y,k==='child'?s*.65:s,seed%3);
 if(k==='basket')return g('<ellipse cy="-18" rx="75" ry="29" fill="#8c7954"/><path d="M-74-18q15 44 74 38t74-38" fill="#c4a66d"/><path d="M-65-7h130M-47 5h94" stroke="#927449" stroke-width="3"/><ellipse cy="-23" rx="43" ry="17" fill="#e4cfa2"/><circle cy="-30" r="16" fill="#c38e67"/>');
 if(k==='staff'||k==='budstaff'||k==='bronzestaff')return g('<path d="M0 0V-216q-2-25 23-25" fill="none" stroke="#916a43" stroke-width="11"/>'+(k==='budstaff'?'<path d="M0-165l-37-22m37-9 36-23" stroke="#64834f" fill="none"/><g fill="#fff1cd"><circle cx="-37" cy="-187" r="12"/><circle cx="36" cy="-219" r="10"/><circle cx="-10" cy="-213" r="10"/></g>':k==='bronzestaff'?'<path d="M-22-238q48-31 46 7t-43 12q-25-26 20-25" stroke="#bd872e" stroke-width="13" fill="none"/>':''));
 if(k==='burningbush')return g('<path d="M0 0v-104m0 62-49-51M0-44l47-50" stroke="#806143" stroke-width="12"/><path d="M-94-52q-12-63 34-90 33-48 68-16 47-37 82 30 36 48-18 85Z" fill="#748451"/><path d="M-56-53q-35-51 7-113-8 47 28 48 0-54 38-84-2 58 35 67 37 33 15 83Z" fill="#e99e46" stroke="#b55a32"/><path d="M-24-43q-15-40 14-66 4 29 21 9 29 35 13 57Z" fill="#ffe7a2"/>');
 if(k==='tablets'||k==='broken')return g(k==='tablets'?'<path d="M-92 0v-145q0-52 50-52t50 52V0Z M14 0v-145q0-52 50-52t50 52V0Z" fill="#a9a29a"/><path d="M-72-130h58m-58 30h48m-48 30h58m48-60h58m-58 30h58m-58 30h48" stroke="#776f62" stroke-width="7"/>':'<path d="M-100 0v-62l37-22 37 42-11 42Z M10 0l12-72 35-24 26 41 33 4V0Z" fill="#a49d8f"/><path d="M-78-43l34-16m63 20 56-25" stroke="#756d64" stroke-width="6"/>');
 if(k==='calf')return g('<rect x="-120" y="-25" width="240" height="25" fill="#80735d"/><path d="M-76-25v-38m43 38v-35m68 35v-38m43 38v-40M-90-105l-25-36" stroke="#a97725" stroke-width="10"/><ellipse cy="-86" rx="100" ry="38" fill="#d8ae4a"/><ellipse cx="86" cy="-118" rx="31" ry="38" fill="#dfba57"/><path d="M68-143q-24-23-13-35m44 35q26-23 13-35" fill="none" stroke="#9f7029" stroke-width="7"/>');
 if(k==='rockwater')return g('<path d="M-116-24l-13-61 34-72 68-33 81 17 70 67-22 82Z" fill="#938b80"/><path d="M11-118l-18 29 26 33-18 29" stroke="#594e43" stroke-width="8" fill="none"/><path d="M4-69Q25-34 25-1T151 4L174 18H-25Q-19-15 4-69Z" fill="#76b3c6" stroke="none"/><path d="M18-55q13 36 10 58h89" stroke="#e0f2ed" fill="none" stroke-width="5"/>');
 if(k==='cloudpillar')return '<g fill="#fff0ce" opacity=".76">'+[0,1,2,3,4,5].map(i=>'<ellipse cx="'+(x+Math.sin(i)*30)+'" cy="'+(y-120-i*70)+'" rx="'+(57+i*11)+'" ry="53"/>').join('')+'</g>';
 if(k==='manna')return g('<g fill="#fff3cf">'+Array.from({length:18},(_,i)=>'<ellipse cx="'+(-90+i%6*34)+'" cy="'+(-5-Math.floor(i/6)*21)+'" rx="7" ry="4"/>').join('')+'</g>');
 if(k==='quail')return g('<ellipse cy="-19" rx="35" ry="21" fill="#a68b60"/><circle cx="32" cy="-36" r="14" fill="#b6a17c"/><path d="M44-36l14 4-14 5M-15-35l-30-12 8 28" fill="#866750"/><path d="M-8 0v9m19-9v9" fill="none"/>');
 if(k==='grapes')return g('<path d="M-85-122H85M-15-122v30" stroke="#866547" stroke-width="11"/><g fill="#866187">'+Array.from({length:12},(_,i)=>'<circle cx="'+(-42+i%4*27)+'" cy="'+(-96+Math.floor(i/4)*25)+'" r="16"/>').join('')+'</g>');
 if(k==='frog')return g('<ellipse cy="-23" rx="62" ry="29" fill="#77985a"/><circle cx="-29" cy="-49" r="19" fill="#93af62"/><circle cx="29" cy="-49" r="19" fill="#93af62"/><circle cx="-29" cy="-52" r="5"/><circle cx="29" cy="-52" r="5"/><path d="M-38-18l-40 17m116-17 40 17" fill="none" stroke="#739052" stroke-width="12"/>');
 if(k==='door')return g('<path d="M-116 0v-190H116V0Z" fill="#bc956a"/><path d="M-58 0v-140h116V0Z" fill="#5a4537"/><path d="M-70 0v-153H70V0" fill="none" stroke="#a84735" stroke-width="10"/>');
 if(k==='crack')return g('<path d="M-190 20-94-12-116-48-23-69 35-54 94-101 145-74 203-109 119-27 46-6 91 15-11 41Z" fill="#5c493d"/>');
 if(k==='ark')return g('<path d="M-108-12h216v-95h-216Z" fill="#ca9e4c"/><path d="M-122-107h244l-15-17h-214Z" fill="#e3be67"/><path d="M-177-36h354M-177-62h354" stroke="#a57637" stroke-width="8"/><path d="M-62-124q-37-40-17-67 22 23 39 38l11 27M62-124q37-40 17-67-22 23-39 38l-11 27" fill="#e0b965"/>');
 if(k==='rope')return g('<path d="M-44-177q42-28 82 0t-4 48 -65 0q-35 35 19 46t36 54q-19 33-22 29" fill="none" stroke="#a33d3b" stroke-width="12"/>');
 if(k==='trumpet')return g('<path d="M-80-50q115 12 136-100l28 6q-4 134-160 124Z" fill="#d0b17a"/><ellipse cx="69" cy="-147" rx="20" ry="10" fill="#67523a"/>');
 if(k==='axe')return g('<path d="M-45 0L45-159" stroke="#896648" stroke-width="13"/><path d="M11-157l61-17 43 58-58 21-10-24-43 1Z" fill="#97a2a4"/>');
 if(k==='riverbeast')return g('<path d="M-132-10q38-76 112-49 66-62 137-7l41 31-59 41-116-7-82 37Z" fill="#67876c"/><circle cx="85" cy="-54" r="6" fill="#3f382b"/><path d="M-85-13l-31 31m50-28 32 26M58-8l30 26" fill="none" stroke-width="10"/>');
 if(k==='throne')return g('<path d="M-75 0v-200q75-58 150 0V0Z" fill="#b98a55"/><rect x="-56" y="-173" width="112" height="113" rx="9" fill="#826d8c"/><path d="M-106-70H106V-35H-106Z" fill="#d1af6a"/><path d="M-75-35V0m150-35V0" stroke-width="12"/>');
 if(k==='scroll')return g('<path d="M-68-136h139q-22 25-12 49L76-12H-62q16-31-7-57Z" fill="#f1ddb2"/><path d="M-48-110h88m-88 20h88m-88 20h69" stroke="#9d794d" stroke-width="4"/><rect x="-80" y="-145" width="17" height="140" rx="7" fill="#a9804c"/><rect x="65" y="-145" width="17" height="140" rx="7" fill="#a9804c"/>');
 if(k==='almond')return g('<path d="M0 0q-18-85 25-165M0-68l-52-37m64-2 36-36" stroke="#87633f" stroke-width="10" fill="none"/><g fill="#f6dde0"><circle cx="-52" cy="-105" r="16"/><circle cx="47" cy="-143" r="17"/><circle cx="25" cy="-165" r="16"/></g>');
 if(k==='yoke'||k==='brokenyoke')return g(k==='yoke'?'<path d="M-100-65q100-45 200 0v32q-100-45-200 0Z" fill="#b58d5f"/><path d="M-56-43v38m112-38v38" stroke-width="11"/>':'<path d="M-107-30l80-40 15 23-20 20-73 24Z M18-33l15-20 75 35-17 21-62-26Z" fill="#b58d5f"/>');
 if(k==='stone')return g('<path d="M-72 0l-17-35 32-78 65-28 49 40 14 75-32 26Z" fill="#9b9383"/>');
 if(k==='well')return g('<ellipse cy="0" rx="99" ry="25" fill="#9b8871"/><path d="M-95 0v-79q95-43 190 0V0q-95 45-190 0Z" fill="#baa789"/><ellipse cy="-79" rx="95" ry="32" fill="#6d6457"/><ellipse cy="-79" rx="70" ry="20" fill="#548e9d"/><path d="M-90-44Q0-12 90-44" fill="none" stroke-width="3"/>');
 if(k==='ladder')return g('<path d="M-65 0L-35-350M65 0L35-350" stroke="#ead9aa" stroke-width="12"/>'+Array.from({length:9},(_,i)=>'<path d="M'+(-63+i*3)+' '+(-i*40)+'h'+(126-i*6)+'" stroke="#ecdba6" stroke-width="9"/>').join(''));
 if(k==='robe')return g('<path d="M-35-168L-97-116-67-79-41-103-55 0H55L41-103 67-79 97-116 35-168Q0-141-35-168Z" fill="#a76d58"/><path d="M-30-151l-9 140M0-143V-8M30-151l9 140" stroke="#e6bc72" stroke-width="13"/>');
 if(k==='stew'||k==='cup')return g(k==='stew'?'<ellipse cy="-42" rx="62" ry="20" fill="#a14632"/><path d="M-62-42q8 53 62 53t62-53" fill="#bd8d63"/><ellipse cy="-42" rx="51" ry="14" fill="#9f5235"/>':'<path d="M-46-96h92q-4 53-46 54-42-1-46-54ZM0-42V-8m-35 8h70" fill="#a4b0b3" stroke-width="7"/>');
 if(k==='grain')return g('<g stroke="#9d763c" stroke-width="6">'+Array.from({length:7},(_,i)=>{let x=-54+i*18;return '<path d="M'+x+' 0V-120"/><path d="M'+x+' -95l-13-19m13 2 13-20" stroke="#d6ab53" stroke-width="12"/>'}).join('')+'</g><path d="M-66-30q66-13 132 0" fill="none" stroke="#88663e" stroke-width="9"/>');
 if(k==='cow')return g('<ellipse cy="-62" rx="93" ry="42" fill="#947257"/><path d="M-65-27v27m32-27v27m65-27v27m40-28v28M-88-78l-29-35" fill="none" stroke-width="10"/><ellipse cx="88" cy="-99" rx="32" ry="31" fill="#a07b57"/><path d="M72-122l-17-24m47 24 17-24" fill="none" stroke="#e8d9b7" stroke-width="10"/>');
 if(k==='tent')return tent(x,y,s);
 if(k==='oak')return tree(x,y,s);
 if(k==='donkey')return donkey(x,y,s);
 if(k==='flock')return [-90,0,80].map((dx,i)=>sheep(x+dx*s,y-i*7,s*(.7+i*.08))).join('');
 if(k==='ram')return sheep(x,y,s*1.4,true);
 if(k==='gate'||k==='city')return house(x,y,s*(k==='city'?1.5:1),true);
 if(k.startsWith('tower'))return tower(x,y,s*1.7,Number(k.at(-1))+1);
 if(k==='visitors'||k==='workers'||k==='daughters')return (k==='daughters'?[-52,52]:[-98,0,98]).map((d,i)=>person(k==='daughters'?'sarai':k==='visitors'?['priest','herder','messenger'][i]:['worker','herder','messenger'][i],x+d*s,y+(i%2)*10,s*.87,i%3)).join('');
 if(k==='altar')return g('<path d="M-88 0L-101-54-52-81 0-70 52-82 99-54 89 0Z" fill="#aa9e88"/><path d="M-101-54L-37-42 27-53 99-54M-37-42L-28 0M27-53L39 0" fill="none"/><path d="M-52-81L-23-104 40-108 52-82 0-70Z" fill="#d4c5a7"/>');
 if(k==='table')return g('<path d="M-100-43H100L78-13H-79Z" fill="#b58d55"/><path d="M-65-13v13M67-13v13" stroke-width="9"/><ellipse cy="-44" rx="34" ry="11" fill="#efbb72"/><path d="M52-47q-16-8-13-29h24q6 18-11 29Z" fill="#ba7050"/><path d="M-67-45v-19h19v19Z" fill="#dfca9b"/>');
 if(k==='spring')return g('<ellipse rx="141" ry="41" fill="#5599a5"/><ellipse rx="113" ry="26" fill="#89c3c2" stroke="none"/><path d="M-65-7Q0 8 67-8M-95 11Q0 24 95 11" stroke="#d8ece0" fill="none" stroke-width="3"/><path d="M-145-2l-24-18 12-16 38 7M126 11l34-5 12 20-37 7" fill="#a09780"/>');
 if(k==='baby')return g('<ellipse cx="0" cy="-13" rx="56" ry="18" fill="#74604d"/><path d="M-46-14Q-49-62 0-62Q49-62 46-14Q0 3-46-14Z" fill="#eee2ba"/><circle cx="0" cy="-53" r="19" fill="#c88f68"/><path d="M-42-30L35-12M-27-51l60 33" stroke="#c8b78d"/>');
 if(k==='salt')return g('<path d="M-27 0L-36-63 -20-111 -23-151 0-166 21-145 16-112 37-52 24 0Z" fill="#e8dfcd"/><path d="M-8-123l-5 85 18 24" fill="none" stroke="#c4b9a3"/>');
 if(k==='smoke')return '<g opacity=".6" fill="#766d6b">'+[0,1,2,3,4].map((v)=>'<ellipse cx="'+(x+v*38)+'" cy="'+(y-120-v*65)+'" rx="'+(75+v*17)+'" ry="'+(37+v*9)+'"/>').join('')+'</g>';
 if(k==='brick')return g('<path d="M-87 0v-29h64v29m5 0v-29h65v29m5 0v-29h62v29M-57-30v-28H9v28m5 0v-28h64v28" fill="#b8774e"/>');
 if(k==='cart')return g('<circle cx="-60" cy="-7" r="27" fill="#976743"/><circle cx="59" cy="-7" r="27" fill="#976743"/><path d="M-83-74H82L67-31H-63Z" fill="#ce9c60"/><path d="M80-67h104l19-17" fill="none" stroke-width="8"/><path d="M-42-75v-30H10v30m6 0v-23h48v23" fill="#b77750"/>');
 if(k==='oven')return g('<path d="M-86 0v-70Q-85-140 0-140T86-70V0Z" fill="#b38258"/><path d="M-33 0v-53Q0-91 33-53V0Z" fill="#544034"/><path d="M-20-3Q-33-24-7-43L0-27 10-51Q38-12 17 0Z" fill="#edb24e"/>');
 if(k==='tar')return g('<ellipse cy="-8" rx="73" ry="22" fill="#433a35"/><path d="M-45-3L-63-79 61-79 45-3Z" fill="#77513b"/><ellipse cy="-79" rx="62" ry="12" fill="#362d2c"/>');
 if(k==='jar')return g('<path d="M-22 0Q-50-23-33-57L-22-69V-89H22V-69L33-57Q50-23 22 0Z" fill="#c78e60"/><path d="M-23-72Q-55-84-55-53L-35-43M-32-25H32" fill="none"/>');
 if(k==='wood')return g('<path d="M-47-7L65-51M-63-32L49-6M-14-63L25 0" fill="none" stroke="#8a5d3d" stroke-width="19"/>');
 if(k==='lantern')return g('<path d="M-19-76v-14q19-23 38 0v14M-24-72H24L33-5H-33Z" fill="#d9b46d"/><path d="M0-61q23 35 0 44q-24-9 0-44Z" fill="#fff2a0"/>');
 if(k==='speech')return g('<g fill="#fff2d4"><path d="M-130-250q0-51 68-51t68 51q0 43-60 45l-21 22 1-26q-56-9-56-41Z"/><path d="M28-289q0-45 60-45t62 45q0 38-52 39l-21 22 2-24q-51-7-51-37Z"/></g><path d="M-110-250l14-14 14 14 14-14 14 14 14-14M51-290q12-20 26 0t26 0t26 0" fill="none" stroke="#a46e47"/>');
 throw Error('Unknown scene prop '+k);
}
export function art(setting,objects,label,seed){
 const r=rand(seed),[sky,light,mountain,ground]=tones[setting],night=['night','stars'].includes(setting);
 const id='pat'+seed;
 const sunX=450+Math.round(r()*1050);
 let bg='<defs><linearGradient id="'+id+'-sky" x2="0" y2="1"><stop stop-color="'+sky+'"/><stop offset="1" stop-color="'+light+'"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#'+id+'-sky)"/>';
 if(night){for(let i=0;i<(setting==='stars'?62:26);i++){let x=Math.round(r()*1920),y=Math.round(30+r()*440),a=1.6+r()*3.7;bg+='<circle cx="'+x+'" cy="'+y+'" r="'+a+'" fill="#fff0bc" opacity="'+(.45+r()*.5)+'"/>'}}
 else bg+='<circle cx="'+sunX+'" cy="'+(125+Math.round(r()*170))+'" r="83" fill="#fff1b5" opacity=".83"/>';
 const cloud='<path d="M80 165Q220 105 410 156T640 161Q380 207 80 165Z M1130 188Q1340 132 1610 188Q1460 221 1130 188Z" fill="#fff1d7" opacity="'+(night?.13:.48)+'"/>';
 bg+=motion(id+'cloud',cloud,'X',16,11);
 let peaks='M0 665';for(let i=1;i<13;i++)peaks+='L'+i*160+' '+Math.round(480+r()*(setting==='mountain'?270:130));peaks+='L1920 740V1080H0Z';
 bg+='<path d="'+peaks+'" fill="'+mountain+'"/><path d="M0 772Q290 605 690 751T1390 717T1920 681V1080H0Z" fill="'+ground+'"/>';
 if(['river','spring','egypt'].includes(setting))bg+='<path d="M0 778Q380 704 700 760T1420 739Q1650 715 1920 749V825Q1590 791 1330 845T700 842Q340 796 0 863Z" fill="#69a5aa"/><path d="M0 822Q300 770 650 811T1400 805" stroke="#c2ded2" fill="none" stroke-width="5" opacity=".67"/>';
 if(['city','egypt','palace'].includes(setting)) for(let i=0;i<7;i++)bg+=house(i*290-70,735,0.74+(.2*r()),i===3);
 if(setting==='palace')bg+='<g fill="#d8b888" stroke="#927152" stroke-width="6"><rect x="45" y="240" width="120" height="565"/><rect x="1725" y="240" width="120" height="565"/><path d="M20 240H1890V275H20Z"/></g>';
 if(setting==='seaway')bg+='<path d="M0 350Q300 240 590 680L720 1080H0Z M1920 350Q1660 260 1330 680L1200 1080H1920Z" fill="#437f9c" opacity=".9"/><path d="M0 440Q300 365 560 680 M1920 440Q1660 365 1360 680" fill="none" stroke="#b4dee0" stroke-width="13"/>';
 if(setting==='mountain')bg+='<path d="M900 1080Q1040 820 1150 620L1220 630Q1190 900 1360 1080Z" fill="#e1cda8" opacity=".8"/>';
 if(['plain','hill','dry','dawn','dusk'].includes(setting))bg+='<path d="M570 1080Q830 912 1030 720L1090 720Q920 965 1120 1080Z" fill="#e1c18d" opacity=".66"/>';
 let mid='',fg='';
 const tokens=objects.split(',');
 // Main subjects remain near the middle and right, with room for captions at left.
 const slots=tokens.length===2?[920,1440]:tokens.length===3?[720,1165,1550]:tokens.length===4?[350,850,1190,1615]:[260,650,1000,1350,1690];
 tokens.forEach((k,i)=>{
  const x=slots[i]+Math.round((r()-.5)*70),y=850+Math.round(r()*105),size=1.04+r()*.27;
  const isLarge=k.startsWith('tower')||k==='oak'||k==='tent'||k==='city'||k==='gate';
  const obj=props(k,x,y,isLarge?size*1.6:size,seed+i);
  mid+= !isLarge&&(human[k]||['workers','visitors','donkey','flock','smoke'].includes(k))?motion(id+'obj'+i,obj,'Y',-4,4+i*.35):obj;
 });
 // Foreground is deliberately shallow and translucent so no actor is obscured.
 fg='<path d="M0 1004Q165 975 330 1030L500 1080H0Z M1920 987Q1740 985 1600 1044L1490 1080H1920Z" fill="#94734f" opacity=".9"/>';
 let grasses='';for(let i=0;i<8;i++){const x=i<4?40+i*94:1580+(i-4)*92,y=1050+Math.round(r()*35),h=22+r()*43;grasses+='<path d="M'+x+' '+y+'q-10-'+h+' -35-'+(h+10)+'m35 '+(h+10)+'q22-'+h+' 45-'+(h+9)+'m-45 '+(h+9)+'v-'+(h+24)+'" stroke="#677746" stroke-width="6" stroke-linecap="round" fill="none"/>'}
 fg+=motion(id+'grass',grasses,'X',7,6);
 for(let i=0;i<5;i++){const x=520+i*200+Math.round(r()*60),y=1018+Math.round(r()*52);fg+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(12+r()*22)+'" ry="6" fill="#8b755f" opacity=".56"/>'}
 return {background:svg(label+' — background',bg),middleGround:svg(label+' — middle ground',mid),foreground:svg(label+' — foreground',fg)};
}
const sounds={wind:'moses/sfx/wilderness_wind.mp3',steps:'david/sfx/shepherd_footsteps.mp3',crowd:'daniel/sfx/babylon_crowd.mp3',bell:'transitions/bell_chime_02.webm',animals:'noah/sfx/animal_march.mp3',water:'jonah/sfx/sea_waves.mp3',fire:'david/sfx/camp_fire.mp3',stone:'daniel/sfx/stone_footsteps.mp3'};
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
for(const [story,rows,start] of [['Abraham',abraham,1],['Abraham/Babel',babel,0],['Enoch',enoch,0],['Moses',moses,0]]){
 const owner=story==='Abraham/Babel'?'Abraham':story, precache=read(owner+'/precache-manifest.json'),cached=new Set(precache.urls);
 const manifest=read(story+'/data/manifest.json');
 for(const [index,pages] of rows.entries()){
  const act=manifest.acts[index+start],file=story+'/data/'+act.file,data=read(file);
  if(data.lines.length!==pages.length)throw Error('Page count mismatch '+file);
  for(const [i,[ref,speaker,text,setting,objects,label,sound]] of pages.entries()){
   const line=data.lines[i],folder='assets/svg/'+(data.assetFolder||act.assetFolder)+'/page_'+String(i+1).padStart(2,'0'),out=story+'/'+folder;
   fs.mkdirSync(out,{recursive:true});
   const seed=(story==='Abraham'?100:story==='Enoch'?800:story==='Moses'?1000:600)+(index+start)*10+i+1, assets=art(setting,objects,label,seed);
   line.sceneLayers={};
   for(const [layer,xml] of Object.entries(assets)){
    const dest=folder+'/'+layer+'.svg';fs.writeFileSync(story+'/'+dest,xml);line.sceneLayers[layer]=dest;cached.add(path.relative(owner,story+'/'+dest));
   }
   line.cite=['Enoch','Moses'].includes(story)?ref:'Genesis '+ref;line.readAloud=true;line.audioSfx=(story==='Abraham/Babel'?'../../':'../')+'shared/audio/'+sounds[sound];cached.add(path.relative(owner,path.resolve(story,line.audioSfx)));
   const item=line.items.find(x=>!x.sfx)||line.items[0];
   line.items=[{...item,text,speaker,type:'text',sfx:false,entryFx:speaker==='narrator'?'fade':'wave',position:'middle-left',align:'left',width:'1/2'}];
   // Existing design-plan text/word effects are replaced, rather than duplicated.
   delete line.sfx; delete line.sceneAudioSfx;
   if(['Enoch','Moses'].includes(story))delete line.choices;
  }
  write(file,data);
 }
 precache.urls=[...cached].sort();write(owner+'/precache-manifest.json',precache);
}
console.log('Authored '+(abraham.length*4+babel.length*4+enoch.length*4+moses.length*4)+' page compositions and linked scripts, narration and reusable sounds.');

}
