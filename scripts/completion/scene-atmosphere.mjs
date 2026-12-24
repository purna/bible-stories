// Scene-aware SVG depth treatment, shared by the authoring generator and the
// one-time migration. All effects are inline SVG, including offline game art.
const VERSION='1';
const palette={
 '#659cb7':'seaway','#779eb3':'dry','#6cacc1':'egypt','#476e85':'palace',
 '#77a6b9':'hill','#8ebac4':'pasture','#80b8c6':'river','#83a2ad':'city',
 '#121e3b':'night','#142340':'stars','#5b6789':'dusk','#958ca9':'dawn',
 '#8db8c4':'spring','#85b3c0':'oak','#8bafba':'tent','#8a8790':'smoky',
 '#7592b0':'mountain','#8fb4c2':'plain','#293c55':'storm','#618aa8':'sea',
 '#719cb7':'rainbow','#705c4b':'interior','#8cbdc6':'garden',
 '#658da3':'dawn','#587f99':'plain','#86b0be':'hill','#c88970':'dusk'
};
export function inferSetting(background){
 const existing=background.match(/data-depth-profile="([^"]+)"/)?.[1];
 if(existing)return existing;
 const color=background.match(/<stop\s+stop-color="([^"]+)"/)?.[1]?.toLowerCase();
 const setting=palette[color];
 if(!setting)throw Error('Unrecognised background sky palette '+color);
 return setting;
}
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(36)};
const attr=(tag,key)=>tag.match(new RegExp('\\b'+key+'="([^"]*)"'))?.[1]||'';
function unpack(xml){
 const open=xml.match(/^\s*(<svg\b[^>]*>)/)?.[1];
 if(!open||!xml.trimEnd().endsWith('</svg>'))throw Error('Expected complete generated SVG');
 const body=xml.slice(xml.indexOf(open)+open.length,xml.lastIndexOf('</svg>'));
 const elements=[];let depth=0,start=0,last=0;
 for(const m of body.matchAll(/<!--[\s\S]*?-->|<\/?[\w:-]+\b(?:[^>"']|"[^"]*"|'[^']*')*>/g)){
  const tag=m[0];if(tag.startsWith('<!--'))continue;
  if(depth===0){if(body.slice(last,m.index).trim())throw Error('Unexpected top-level SVG text');start=m.index;}
  if(tag.startsWith('</'))depth--;else if(!tag.endsWith('/>'))depth++;
  if(depth<0)throw Error('Unbalanced SVG');
  if(depth===0){last=m.index+tag.length;elements.push(body.slice(start,last));}
 }
 if(depth!==0||body.slice(last).trim())throw Error('Unbalanced SVG body');
 return {open,elements};
}
const tagOf=s=>s.match(/^<([\w:-]+)/)?.[1];
function profile(setting){
 const celestial=setting==='stars',night=setting==='night'||celestial,indoors=['interior','palace'].includes(setting),water=['sea','storm','seaway'].includes(setting),warm=['dawn','dusk','dry','egypt','smoky','tent'].includes(setting);
 return {
  celestial,night,indoors,water,
  fog:night?'#90a4c9':setting==='storm'?'#9ab3c0':warm?'#f4d0a3':'#dee4d1',
  shadow:night?'#111a2c':setting==='storm'?'#142b38':indoors?'#32231d':'#28302a',
  distant:celestial?4:indoors?5:setting==='storm'?11:8,
  cloud:night?6:setting==='storm'?13:10,
  haze:celestial?0:indoors?0:setting==='rainbow'?.08:setting==='storm'?.29:warm?.23:.17,
  near:celestial?0:indoors?4:water?5:7,
  shade:celestial?0:night?.34:indoors?.24:setting==='rainbow'?.13:.21,
  glow:warm?16:12
 };
}
const blur=(id,n)=>'<filter id="'+id+'" x="-25%" y="-40%" width="150%" height="180%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="'+n+'"/></filter>';
const far=(id,p)=>'<filter id="'+id+'" x="-16%" y="-25%" width="132%" height="150%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="'+p.distant+'" result="soft"/><feColorMatrix in="soft" type="saturate" values=".68" result="muted"/><feFlood flood-color="'+p.fog+'" flood-opacity=".13" result="mist"/><feComposite in="mist" in2="muted" operator="in" result="tint"/><feMerge><feMergeNode in="muted"/><feMergeNode in="tint"/></feMerge></filter>';
const halo=(id,n)=>'<filter id="'+id+'" x="-100%" y="-100%" width="300%" height="300%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="'+n+'" result="glow"/><feColorMatrix in="glow" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1.4 0" result="halo"/><feMerge><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
const near=(id,p)=>'<filter id="'+id+'" x="-35%" y="-60%" width="170%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="'+p.near+'" result="soft"/><feColorMatrix in="soft" type="matrix" values=".40 .15 .03 0 0  .08 .43 .03 0 0  .06 .16 .36 0 0  0 0 0 1 0"/></filter>';
const wrap=(id,body)=>'<g data-depth-wrap="true" filter="url(#'+id+')">'+body+'</g>';
const added=s=>'<g data-depth-added="true" pointer-events="none">'+s+'</g>';
const defs=(s)=>'<defs data-depth-defs="true">'+s+'</defs>';
function build(xml,kind,p,setting,id){
 const {open,elements}=unpack(xml);let result=[],definitions='';
 if(kind==='background'){
  definitions=far(id+'-far',p)+blur(id+'-cloud',p.cloud)+halo(id+'-halo',p.glow);
  if(p.haze)definitions+='<linearGradient id="'+id+'-mist" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+p.fog+'" stop-opacity="0"/><stop offset=".47" stop-color="'+p.fog+'" stop-opacity="'+p.haze+'"/><stop offset="1" stop-color="'+p.fog+'" stop-opacity="0"/></linearGradient>';
  const isDistant=e=>tagOf(e)==='path'&&/^M0 (665L|620L|688Q)/.test(attr(e,'d'))||tagOf(e)==='g'&&/^translate\([-\d.]+ 735\) scale\(/.test(attr(e,'transform'));
  // Group adjacent distant city buildings in a single filter pass.
  let batch=[];
  const flush=()=>{if(batch.length){result.push(wrap(id+'-far',batch.join('')));batch=[];}};
  for(const e of elements){
   if(isDistant(e)){batch.push(e);continue;}
   flush();
   const classname=attr(e,'class'),radius=Number(attr(e,'r'));
   if(tagOf(e)==='g'&&/cloud/i.test(classname)&&!p.celestial&&!p.indoors){result.push(wrap(id+'-cloud',e));continue;}
   // Do not blur stars, moons or the rainbow. Only the existing sun disc
   // receives a halo, and the original crisp disc is retained via feMerge.
   if(tagOf(e)==='circle'&&radius>=75&&radius<=100&&!p.night&&!p.indoors&&setting!=='storm'){
    result.push(wrap(id+'-halo',e));continue;
   }
   result.push(e);
  }
  flush();
  if(p.haze)result.push(added('<rect x="0" y="440" width="1920" height="450" fill="url(#'+id+'-mist)"/>'));
  if(setting==='interior'){
   definitions+='<radialGradient id="'+id+'-window" cx=".18" cy=".35" r=".65"><stop stop-color="#ffe8b0" stop-opacity=".22"/><stop offset="1" stop-color="#ffe8b0" stop-opacity="0"/></radialGradient>';
   result.push(added('<rect width="1920" height="1080" fill="url(#'+id+'-window)"/>'));
  }
 }else if(kind==='middleGround'){
  // Exactly identify luminous flame cores, not robes, skin, white clouds,
  // stars or other pale shapes. The rest of the middle ground stays crisp.
  let hits=0;
  result=elements.map(e=>e.replace(/<path\b[^>]*\bfill="(?:#fff0ab|#ffe7a2|#fff2a0)"[^>]*\/>/g,shape=>{hits++;return wrap(id+'-flame',shape);}));
  if(hits)definitions=halo(id+'-flame',p.night?12:8);
 }else{
  if(p.near)definitions=near(id+'-near',p);
  for(const e of elements){
   const isEdge=tagOf(e)==='path'&&/^M0 10\d\dQ/.test(attr(e,'d'))||tagOf(e)==='g'&&/grass/i.test(attr(e,'class'));
   result.push(p.near&&isEdge?wrap(id+'-near',e):e);
  }
  // Very close scrub belongs only in the edges of terrestrial settings.
  // The central story action and caption area remain unobstructed.
  if(['garden','oak','pasture','hill','dry','plain','dawn','dusk','tent','mountain','spring','river'].includes(setting)){
   definitions+=blur(id+'-edge',10);
   const scrub='<path d="M0 1080V845Q35 910 38 978Q40 926 85 887Q83 958 64 1002Q120 954 147 966Q115 1017 83 1028Q167 1012 205 1080Z M1920 1080V824Q1885 905 1886 970Q1858 916 1818 910Q1823 971 1850 1003Q1785 955 1763 980Q1794 1016 1834 1030L1710 1080Z" fill="'+p.shadow+'" opacity=".53"/>';
   result.push(added(wrap(id+'-edge',scrub)));
  }
  if(p.shade){
   definitions+='<radialGradient id="'+id+'-vignette" cx=".52" cy=".45" r=".72"><stop offset=".45" stop-color="'+p.shadow+'" stop-opacity="0"/><stop offset=".83" stop-color="'+p.shadow+'" stop-opacity="'+(p.shade*.42).toFixed(3)+'"/><stop offset="1" stop-color="'+p.shadow+'" stop-opacity="'+p.shade+'"/></radialGradient>';
   result.push(added('<rect width="1920" height="1080" fill="url(#'+id+'-vignette)"/>'));
  }
 }
 const root=open.replace(/>$/,' data-bible-atmosphere="'+VERSION+'" data-depth-profile="'+setting+'">');
 // title and accessibility metadata remain first; definitions and filters are
 // unique to each layer so inline SVG, img and CSS game backgrounds all work.
 const i=result.findIndex(e=>tagOf(e)!=='title'&&tagOf(e)!=='desc');
 result.splice(i<0?result.length:i,0,definitions?defs(definitions):'');
 return root+result.join('')+'</svg>\n';
}
export function applySceneAtmosphere(layers,setting=inferSetting(layers.background)){
 const p=profile(setting),base='depth-'+hash(layers.background.match(/aria-label="([^"]+)"/)?.[1]+':'+layers.background.match(/id="([^"]+)"/)?.[1]);
 if(Object.values(layers).some(x=>x.includes('data-bible-atmosphere='))){
  if(!Object.values(layers).every(x=>x.includes('data-bible-atmosphere="'+VERSION+'"')))throw Error('Partial or incompatible depth treatment; regenerate the source layers first');
  return layers;
 }
 return Object.fromEntries(Object.entries(layers).map(([kind,xml])=>[kind,build(xml,kind,p,setting,base+'-'+kind)]));
}
