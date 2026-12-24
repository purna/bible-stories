// Original vector galaxy treatment for explicitly selected astronomical panels.
// No external assets, animation of expensive filters, or blanket star blurring.
import {applySceneAtmosphere} from './scene-atmosphere.mjs';
const profiles={
 25000:{kind:'void',name:'Darkness over the deep'},
 25001:{kind:'light',name:'Light appears'},
 25002:{kind:'division',name:'Day and night'},
 25006:{kind:'galaxy',name:'Sun, moon and stars'},
 142:{kind:'sky',x:1310,y:220,size:.43,tilt:-21,opacity:.43},
 143:{kind:'sky',x:1030,y:200,size:.34,tilt:18,opacity:.31},
 10073:{kind:'sky',x:1330,y:215,size:.44,tilt:-22,opacity:.46}
};
export const cosmicSeeds=Object.keys(profiles).map(Number);
const fmt=n=>Number(n.toFixed(2));
const rng=seed=>()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const circle=(x,y,r,fill,opacity=1)=>'<circle cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="'+fmt(r)+'" fill="'+fill+'" opacity="'+fmt(opacity)+'"/>';
const ell=(x,y,rx,ry,fill,opacity=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" opacity="'+opacity+'"/>';
const gradient=(id,stops)=>'<radialGradient id="'+id+'">'+stops.map(([offset,color,opacity])=>'<stop offset="'+offset+'" stop-color="'+color+'" stop-opacity="'+opacity+'"/>').join('')+'</radialGradient>';
const blur=(id,n)=>'<filter id="'+id+'" x="-35%" y="-45%" width="170%" height="190%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="'+n+'"/></filter>';
function galaxy(id,seed,x,y,size,tilt,opacity=1){
 const rand=rng(seed+391),colours=['#a2bae8','#b2a1e7','#e2c7be','#8ea8d4','#f6dab2'];
 const defs=gradient(id+'-core',[[0,'#fff8d5',1],[.18,'#ffdb99',.93],[.43,'#d9a5a6',.42],[1,'#8b83b2',0]])+
 gradient(id+'-disc',[[0,'#e4bee8',.33],[.4,'#8587d8',.19],[1,'#536899',0]])+
 blur(id+'-soft',14)+blur(id+'-dust',3)+
 '<filter id="'+id+'-warp" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".018 .035" numOctaves="2" seed="'+seed%97+'" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="22" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="4"/></filter>'+
 '<filter id="'+id+'-halo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="12" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
 let wisps='',particles='',lanes='';
 for(let arm=0;arm<3;arm++){
  const shift=arm*Math.PI*2/3;
  let points=[];
  for(let t=0;t<=1.001;t+=.025){const theta=t*5.45+shift;const radius=18+380*Math.pow(t,1.20);points.push([fmt(Math.cos(theta)*radius),fmt(Math.sin(theta)*radius)]);}
  const d=points.map(([a,b],i)=>(i?'L':'M')+a+' '+b).join(' ');
  wisps+='<path d="'+d+'" fill="none" stroke="'+colours[arm]+'" stroke-width="30" stroke-linecap="round" opacity=".44"/>';
  lanes+='<path d="'+d+'" fill="none" stroke="#11142e" stroke-width="9" opacity=".58" stroke-linecap="round"/>';
  for(let n=0;n<155;n++){
   const t=rand(),theta=t*5.45+shift+(rand()-.5)*.43,r=18+380*Math.pow(t,1.2)+(rand()-.5)*(24+45*t);
   particles+=circle(Math.cos(theta)*r,Math.sin(theta)*r,.45+rand()*2.1,colours[Math.floor(rand()*colours.length)],(.25+rand()*.69)*(1-t*.32));
  }
 }
 return '<defs>'+defs+'</defs><g data-galaxy="spiral" transform="translate('+x+' '+y+') rotate('+tilt+') scale('+size+' '+size*.62+')" opacity="'+opacity+'">'+ell(0,0,416,416,'url(#'+id+'-disc)')+'<g filter="url(#'+id+'-soft)">'+wisps+'</g><g filter="url(#'+id+'-warp)">'+wisps+'</g><g filter="url(#'+id+'-dust)">'+lanes+'</g>'+particles+ell(0,0,130,90,'url(#'+id+'-core)')+'<g filter="url(#'+id+'-halo)">'+circle(0,0,8,'#fff4cc',.9)+'</g></g>';
}
function stars(seed,count){const rand=rng(seed+477);let v='';for(let i=0;i<count;i++){const x=rand()*1920,y=rand()*1080,r=.65+Math.pow(rand(),3)*3.1;v+=circle(x,y,r,['#f2edf9','#deebff','#eed1b9'][i%3],.18+rand()*.8);}return '<g data-cosmic-stars="sharp">'+v+'</g>';}
function plainLayer(old,body){
 const open=old.match(/^<svg\b[^>]*>/)[0].replace(/ data-bible-atmosphere="[^"]*"| data-depth-profile="[^"]*"/g,'');
 const title=old.match(/<title>[\s\S]*?<\/title>/)?.[0]||'';
 return open.replace(/>$/,' data-cosmic-scene="1">')+title+body+'</svg>\n';
}
function creation(layers,seed,kind){
 const id='cosmic-'+seed,nights=kind==='galaxy';
 const defs=gradient(id+'-dark',[[0,'#16223b',1],[.6,'#070e21',1],[1,'#02040b',1]])+
 gradient(id+'-light',[[0,'#fffdf1',1],[.065,'#fff0b4',.95],[.2,'#e4b46e',.50],[.48,'#7960a7',.28],[1,'#3c427e',0]])+
 gradient(id+'-sun',[[0,'#fff9c5',1],[.44,'#ffd682',1],[.76,'#e6a34c',.86],[1,'#e0a05a',0]])+
 gradient(id+'-moon',[[0,'#e4ebee',1],[.68,'#bdcad7',1],[1,'#75869c',1]])+
 blur(id+'-mist',23);
 let bg='<defs>'+defs+'</defs><rect width="1920" height="1080" fill="url(#'+id+'-dark)"/>';
 let mid='',fg='';
 if(kind==='void'){
  bg+='<g filter="url(#'+id+'-mist)" opacity=".48"><path d="M-80 710Q330 460 680 645T1380 660T2000 560V1080H-80Z" fill="#23374e"/><path d="M-40 965Q420 670 890 740T1970 730V1080H-40Z" fill="#122d42"/></g>';
  mid='<path d="M0 920Q280 865 600 920T1260 904T1920 925V1080H0Z" fill="#0c1c31" opacity=".75"/>';
 }else if(kind==='light'){
  bg+=ell(1285,510,780,640,'url(#'+id+'-light)')+'<path d="M0 950Q550 805 960 928T1920 910V1080H0Z" fill="#111e32" opacity=".54"/>';
  mid='<defs>'+gradient(id+'-light-local',[[0,'#fffdf1',1],[.065,'#fff0b4',.95],[.2,'#e4b46e',.50],[.48,'#7960a7',.28],[1,'#3c427e',0]])+'</defs>'+ell(1285,510,280,280,'url(#'+id+'-light-local)',.82);
 }else if(kind==='division'){
  bg+=ell(1450,535,1100,825,'url(#'+id+'-light)')+'<path d="M0 0H960Q700 470 1020 1080H0Z" fill="#050b19" opacity=".66"/>';
  mid='<path d="M900 0Q675 500 1020 1080" fill="none" stroke="#b6adc6" stroke-width="3" opacity=".25"/>';
 }else{
  bg+=stars(seed,240)+galaxy(id+'-main',seed,1200,365,1.02,-16,.92)+galaxy(id+'-distant',seed+53,395,250,.28,25,.66);
  // Sun and moon stay legible; these are a composition of symbols, not a
  // claim that the bodies or the galaxies are next to one another in space.
  mid='<defs>'+gradient(id+'-sun-local',[[0,'#fff9c5',1],[.44,'#ffd682',1],[.76,'#e6a34c',.86],[1,'#e0a05a',0]])+gradient(id+'-sun-disc',[[0,'#fff5cb',1],[.75,'#ffc66c',1],[1,'#d68a38',1]])+gradient(id+'-moon-disc',[[0,'#e2e6e5',1],[.72,'#b8c7d1',1],[1,'#72849a',1]])+'</defs>'+ell(1285,790,230,230,'url(#'+id+'-sun-local)')+circle(1285,790,96,'url(#'+id+'-sun-disc)')+circle(1655,713,72,'url(#'+id+'-moon-disc)')+circle(1634,696,13,'#8797ae',.43)+circle(1669,730,19,'#8394a8',.4);
  // Only a few isolated star highlights breathe; filters and galaxies remain static.
  fg='<style>.'+id+'-spark{animation:'+id+'-shine 5s ease-in-out infinite alternate}@keyframes '+id+'-shine{from{opacity:.35}to{opacity:1}}@media(prefers-reduced-motion:reduce){.'+id+'-spark{animation:none}}</style><g class="'+id+'-spark">'+[ [1470,155],[1740,430],[520,665],[790,95] ].map(([x,y])=>'<path d="M'+x+' '+(y-10)+'v20m-10-10h20" stroke="#fff2c8" stroke-width="1.8" opacity=".85"/>').join('')+'</g>';
 }
 if(!fg)fg='<style>.'+id+'-glimmer{animation:'+id+'-glimmer 8s ease-in-out infinite alternate}@keyframes '+id+'-glimmer{from{opacity:.16}to{opacity:.38}}@media(prefers-reduced-motion:reduce){.'+id+'-glimmer{animation:none}}</style><g class="'+id+'-glimmer"><path d="M0 1020Q450 945 900 1010T1920 980V1080H0Z" fill="#14253d"/></g>';
 return applySceneAtmosphere({background:plainLayer(layers.background,bg),middleGround:plainLayer(layers.middleGround,mid),foreground:plainLayer(layers.foreground,fg)},'stars');
}
export function applyCosmicScene(layers,seed){
 const p=profiles[seed];if(!p||layers.background.includes('data-cosmic-scene="1"'))return layers;
 if(p.kind!=='sky')return creation(layers,seed,p.kind);
 // Add behind existing stars and landscape, just after the original sky rect.
 const marker=/<rect width="1920" height="1080" fill="url\(#pat\d+-sky\)"\/>/;
 if(!marker.test(layers.background))throw Error('Expected sky rectangle for '+seed);
 return {...layers,background:layers.background.replace(/<svg\b[^>]*>/,m=>m.replace(/>$/,' data-cosmic-scene="1">')).replace(marker,m=>m+galaxy('cosmic-'+seed,seed,p.x,p.y,p.size,p.tilt,p.opacity))};
}
