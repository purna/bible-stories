// Symbolic, non-graphic vision illustrations. Coordinates share the prop baseline.
const P=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
const C=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
const E=(x,y,rx,ry,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>';
const horns=(n,color='#e7cd93')=>Array.from({length:n},(_,i)=>P('M'+(-72+i*144/(n-1))+' -151l-6 -44 20 12 5 29Z',color)).join('');
const wing=(x,y,flip=false)=>'<g transform="translate('+x+' '+y+') scale('+(flip?-1:1)+' 1)">'+P('M0 0Q-63-103-131-103L-112-62-93-60-104-39-74-38-78-19Q-39 6 0 0Z','#dfcba0')+P('M-13-4Q-55-54-115-86','none','stroke="#9a805b" stroke-width="4"')+'</g>';
const paws=color=>P('M-85-37l-8 37h24l9-36m30-3-7 39h23l8-35m38-4 5 39h24l-3-40m25 1 8 39h24l-8-52',color);
export function visionProp(k){
 switch(k){
 case 'dreamstump':return P('M-75 0L-54-85-40-120H43L58-68 79 0Z','#957855')+P('M-41-120L-22-132 25-132 43-120 18-111-23-111Z','#e3bf80')+P('M-64-46H63M-70-27H69','none','stroke="#a6a09a" stroke-width="12"')+P('M14-124q18-45 39-25-16 19-39 25Z','#809960');
 case 'visionlion':return wing(-4,-85)+wing(20,-91,true)+paws('#b68b53')+E(-8,-66,94,44,'#b68b53')+C(72,-100,51,'#966c44')+C(88,-101,29,'#dfb779')+C(99,-107,3,'#3d302a')+P('M112-90l-14 4M-101-70q-38-20-24-55','none','stroke="#715437" stroke-width="8"');
 case 'visionbear':return paws('#99735b')+E(-4,-69,102,62,'#98735b')+C(75,-104,43,'#a78667')+C(52,-139,15,'#98735b')+C(92,-139,15,'#98735b')+E(101,-94,29,19,'#c5a786')+C(83,-111,4,'#392b2a')+P('M103-79l17 14m-8-15 14 10m-5-12 12 7','none','stroke="#f0ddba" stroke-width="5"');
 case 'visionleopard':return wing(-6,-95)+wing(15,-95,true)+wing(-52,-62)+wing(48,-62,true)+paws('#bfa66b')+E(-8,-64,99,42,'#c6a568')+Array.from({length:15},(_,i)=>C(-74+(i%5)*30,-85+Math.floor(i/5)*21,5,'#765d3d')).join('')+[-65,-20,25,70].map((x,i)=>C(x,-105-(i%2)*15,26,'#d6b775')+C(x+7,-109-(i%2)*15,3,'#49392e')).join('');
 case 'visionfourth':return paws('#62727d')+P('M-113-45L-110-107-70-139 65-139 116-92 105-37Z','#65717d')+horns(10,'#c7beb0')+P('M-64-85L-40-52-15-85 10-52 35-85 60-52 85-85Z','#d9dad8')+C(70,-111,5,'#d6b86e')+C(-48,-111,5,'#d6b86e');
 case 'visionram':return paws('#c2b39a')+E(-25,-60,81,47,'#e1d5b9')+E(59,-95,33,40,'#bfa88f')+P('M43-123Q-10-191 38-209Q92-225 91-155Q78-112 49-143','none','stroke="#b9985d" stroke-width="15"')+P('M74-124Q111-165 88-181Q55-190 58-151','none','stroke="#d4b77c" stroke-width="12"')+C(70,-96,3,'#493c30');
 case 'visiongoat':return paws('#ac9173')+E(-16,-62,85,42,'#c6b49b')+P('M42-60L63-114 107-115 115-88 77-64Z','#bca58c')+P('M83-117L73-208 106-171 105-119Z','#dfcfac')+P('M98-72L88-42 74-74Z','#8c755b')+C(98,-102,4,'#3d302b');
 case 'fourhorns':return horns(4)+P('M-100-151Q-75-101 0-110Q75-101 100-151L85-9H-85Z','#bcaf99')+P('M-70-64H70M-47-36H47','none','stroke="#8d795a" stroke-width="5"');
 case 'visionthrone':return '<g opacity=".85">'+P('M-94 0L-94-140Q-93-234 0-241Q93-234 94-140V0Z','#e5c67f')+P('M-64-12V-146Q0-207 64-146V-12Z','#fff1b5')+P('M-122 9H122L91-15H-91Z','#cfa963')+P('M-65-31Q-110-86-56-111Q-80-62-29-49Q-40-96 0-118Q31-80 14-48Q79-93 60-120Q110-70 65-31Z','#f2a149')+'</g>';
 case 'sealedscroll':return P('M-97-127Q-70-161-45-127H79Q106-108 83-85V-17H-85Z','#f1dca9')+P('M-85-87H85M-70-65H70M-66-43H66','none','stroke="#a98752" stroke-width="5"')+P('M-14-130V-16H15V-130Z','#a9744c')+C(0,-56,24,'#a95947')+C(0,-56,12,'#d69876');
 case 'prayerwindow':return P('M-110 0V-206Q0-285 110-206V0Z','#b9a27b')+P('M-86-12V-195Q0-252 86-195V-12Z','#617f9d')+P('M-85-66Q0-101 86-66V-12H-86Z','#859971')+C(40,-174,23,'#eacb85')+P('M0-235V-12M-86-114H86','none','stroke="#6d533b" stroke-width="10"');
 default:return null;
 }
}
