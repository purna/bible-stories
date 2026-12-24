// Each line is one reading panel: setting | comma-separated visible subjects.
// Narrative and Bible references stay in the live manifests.
const chapters=s=>s.trim().split('\n').map(row=>row.split(';').map(p=>{const [setting,objects]=p.trim().split(':');return [setting,objects]}));
export const david=chapters(`
city:jesse,samuel,gate;pasture:samuel,jesse,altar;hill:samuel,brothers,oil;city:jesse,samuel,brothers;pasture:david,flock,staff;hill:samuel,brothers,oil;pasture:jesse,worker,david;hill:samuel,david,oil,brothers;dawn:david,flock,samuel
hill:goliath,shield,army;hill:army,tent,shield;hill:goliath,army,david;tent:david,brothers,basket;hill:david,goliath,army;tent:saul,david,shield;tent:david,shield,staff;river:david,stone,sling;hill:david,goliath,sling;hill:david,sling,shield;dusk:army,david,shield
city:david,saul,gate;city:workers,david,lyre;palace:saul,throne,shield;palace:david,lyre,saul;palace:saul,lyre,david;palace:david,lyre,throne;night:david,saul,lyre;palace:saul,shield,david;palace:saul,throne,david;night:david,gate,staff
hill:david,workers,cave;palace:jonathan,david,lyre;palace:jonathan,david,robe;hill:david,jonathan,stone;pasture:jonathan,david,robe;dusk:jonathan,david,staff;dawn:david,jonathan,gate
dry:saul,army,staff;hill:saul,cave,flock;night:david,workers,cave;pasture:david,flock,spring;night:david,saul,robe;hill:saul,david,robe;hill:david,cave,staff;dawn:david,workers,cave
pasture:nabal,flock,herder;pasture:nabal,workers,basket;hill:david,army,shield;city:abigail,donkey,basket;hill:abigail,david,basket;hill:david,abigail,donkey;city:abigail,david,gate;pasture:abigail,workers,donkey;dusk:david,abigail,staff
city:david,oil,workers;city:gate,david,army;palace:david,throne,workers;palace:servant,david,scroll;palace:david,throne,scroll;palace:david,workers,table;city:david,workers,gate;dusk:workers,gate,david
city:david,tower2,gate;city:bathsheba,house,servant;palace:david,messenger,scroll;city:uriah,gate,shield;palace:david,messenger,scroll;hill:army,messenger,shield;palace:bathsheba,david,baby;city:david,tower2,scroll;palace:david,throne,scroll
palace:nathan,david,throne;pasture:richman,flock,poorman;palace:david,nathan,scroll;palace:nathan,david,throne;dusk:david,nathan,scroll;palace:david,nathan,oil;city:bathsheba,david,baby;dawn:david,lyre,scroll;city:bathsheba,baby,nathan;palace:david,bathsheba,baby;dusk:david,scroll,lyre
city:absalom,cart,gate;city:absalom,workers,gate;city:absalom,poorman,scroll;hill:david,workers,staff;palace:david,messenger,throne;hill:oak,donkey,absalom;city:david,gate,robe;dusk:david,oak,scroll;city:david,throne,workers
palace:david,joab,scroll;city:joab,scroll,workers;palace:david,scroll,throne;hill:david,prophet,scroll;city:angel,gate,workers;hill:david,angel,flock;hill:arau nah,david,altar;dawn:david,altar,stone;dusk:david,altar,workers
palace:david,solomon,throne;city:david,scroll,stone;palace:david,solomon,scroll;palace:solomon,wood,stone,oil;night:solomon,scroll,altar;dawn:solomon,altar,scroll;palace:solomon,throne,oil;city:solomon,scroll,gate
`.replace('arau nah','araunah'));
export const noah=chapters(`
city:workers,gate,stone;city:workers,shield,house;smoky:city,workers,cloudpillar;pasture:noah,flock,staff;hill:noah,oak,staff;dry:noah,cloudpillar,staff;plain:noah,wood,arkframe;dry:noah,wood,scroll;plain:noah,family,wood;plain:noah,axe,wood
plain:noah,scroll,arkframe;plain:arkframe,noah,wood;city:noah,family,wood;plain:noah,axe,arkframe;plain:ark,noah,scroll;plain:noah,wood,arkframe
plain:arkframe,noah,workers;city:workers,noah,arkframe;plain:noah,wood,axe;plain:ark,tar,noah;hill:ark,workers,wood;plain:son,noah,arkframe;dusk:noah,son,ark
pasture:noah,flock,birds;plain:ark,flock,cow;plain:ark,elephant,flock,birds;plain:son,elephant,ark;tent:noah,basket,grain;plain:ark,donkey,flock
storm:ark,cloudpillar,wood;storm:ark,rain,birds;storm:ark,rain,water;storm:ark,door,noah;interior:noah,door,lantern;interior:noah,family,jar
storm:ark,rain,water;storm:ark,water,mountainprop;sea:ark,water,cloudpillar;interior:family,flock,lantern;interior:noah,grain,flock;sea:ark,water,birds
sea:ark,mountainprop,water;sea:ark,raven,water;sea:raven,ark,mountainprop;sea:ark,dove,noah;dawn:ark,dove,olive;dawn:olive,dove,ark;dawn:ark,dove,mountainprop
dawn:ark,noah,family;pasture:ark,flock,cow;hill:ark,noah,staff;pasture:elephant,flock,birds;hill:noah,family,ark;dawn:noah,staff,mountainprop
hill:noah,altar,stone;hill:noah,altar,flock;dawn:noah,altar,cloudpillar;rainbow:noah,ark,altar;rainbow:ark,flock,birds;rainbow:noah,family,altar;rainbow:noah,olive,family
pasture:noah,vine,jar;tent:noah,jar,robe;tent:ham,son,tent;tent:shem,japheth,robe;dusk:noah,vine,jar;tent:noah,robe,lantern;dawn:shem,japheth,tent
`);
export const elijah=chapters(`
palace:ahab,jezebel,throne;palace:elijah,ahab,staff;dry:elijah,ahab,cloudpillar;river:elijah,stream,staff;river:elijah,raven,bread;dry:elijah,stone,stream
hill:elijah,gate,staff;city:widow,wood,gate;city:elijah,widow,jar;city:widow,child,grain,jar;interior:elijah,widow,jar;interior:widow,child,bread,jar;interior:elijah,widow,child;interior:elijah,child,lantern;city:widow,child,elijah;city:widow,elijah,bread
dry:elijah,ahab,staff;palace:obadiah,elijah,ahab;mountain:elijah,army,altar;mountain:elijah,workers,altar;mountain:priests,altar,wood;mountain:elijah,priests,altar;mountain:elijah,altar,jar,wood;mountain:elijah,altar,cloudpillar;smoky:fire,altar,elijah;mountain:workers,elijah,altar;mountain:elijah,servant,cloudpillar;storm:elijah,rain,cloudpillar
palace:jezebel,messenger,throne;city:messen ger,elijah,scroll;dry:elijah,staff,stone;dry:elijah,shrub,staff;dry:elijah,angel,shrub;dry:angel,bread,jar,elijah;mountain:elijah,staff,mountainprop
night:elijah,cave,lantern;night:elijah,cave,cloudpillar;mountain:elijah,cave,staff;mountain:elijah,stone,cave;storm:elijah,cave,stone;smoky:elijah,fire,cave;dawn:elijah,robe,cave;hill:elijah,scroll,staff
palace:ahab,naboth,vine;city:jezebel,naboth,scroll;pasture:elijah,ahab,vine;pasture:elijah,ahab,staff;dusk:elijah,vine,gate
hill:elijah,elisha,staff;seaway:elijah,elisha,robe;river:elijah,elisha,staff;river:elisha,elijah,robe;river:elijah,elisha,cloudpillar;smoky:chariot,fire,elijah,elisha;dawn:elisha,chariot,cloudpillar;river:elisha,robe,staff;river:elisha,workers,robe;dawn:elisha,staff,riverprop
`.replace('messen ger','messenger'));
export const gideon=chapters(`
dry:raiders,grain,city;dry:gideon,winepress,grain;oak:angel,gideon,oak;oak:gideon,angel,staff;oak:angel,gideon,grain;dry:gideon,grain,winepress;oak:angel,gideon,staff;dawn:gideon,oak,staff
oak:gideon,angel,stone;oak:gideon,goat,bread,jar;oak:angel,altar,jar;smoky:angel,fire,altar;oak:gideon,altar,staff;dawn:gideon,altar,oak;hill:gideon,altar,stone;night:gideon,joash,altar,wood;hill:gideon,trumpet,workers;dawn:gideon,altar,oak
plain:gideon,fleece,stone;night:gideon,fleece,jar;dawn:gideon,fleece,jar;night:gideon,jar,fleece;dawn:gideon,fleece,grass;plain:gideon,fleece,staff;dawn:gideon,fleece,altar
spring:gideon,army,trumpet;hill:gideon,army,staff;hill:workers,gideon,staff;spring:gideon,spring,army;spring:workers,spring,gideon;spring:gideon,workers,trumpet;hill:gideon,army,cloudpillar;hill:gideon,trumpet,jar
night:gideon,tent,staff;night:gideon,purah,tent;night:gideon,purah,army;night:tent,bread,soldier;night:soldier,worker,tent;night:gideon,purah,altar;dawn:gideon,workers,trumpet;night:gideon,tent,staff
night:gideon,trumpet,jar,torch;night:gideon,workers,trumpet;night:torch,jar,army;night:gideon,torch,trumpet;night:army,torch,tent;dawn:army,gate,staff;dawn:gideon,workers,trumpet
hill:gideon,workers,staff;hill:gideon,workers,scroll;river:gideon,army,bread;dry:gideon,army,gate;city:gideon,gate,workers;city:gideon,workers,throne;city:gideon,throne,staff;city:gideon,ephod,oil;pasture:gideon,flock,oak;dusk:ephod,altar,city
`);
export const adam=chapters(`
stars:water,cloudpillar;dawn:cloudpillar,water;stars:sunmoon,water;garden:oak,water,flock;sea:cloudpillar,water;garden:oak,grain,olive;stars:sunmoon,cloudpillar;garden:birds,flock,elephant;garden:adam,flock,oak;garden:adam,elephant,birds;garden:adam,eve,oak
garden:adam,stone,oak;garden:adam,grain,oak;garden:oak,olive,riverprop;garden:adam,oak,fruit;garden:adam,fruit,stone;garden:adam,flock,birds
garden:adam,oak,cloudpillar;garden:adam,elephant,birds;garden:adam,flock,goat;garden:adam,oak,cloudpillar;garden:eve,adam,oak;garden:adam,eve,olive;garden:adam,eve,riverprop;garden:adam,eve,oak,shrub
garden:serpent,oak,fruit;garden:eve,serpent,fruit;garden:serpent,fruit,eve;garden:eve,oak,serpent;garden:eve,fruit,olive;garden:eve,fruit,oak;garden:adam,eve,fruit;garden:adam,eve,shrub;dusk:adam,eve,oak
garden:adam,oak,cloudpillar;garden:adam,shrub,oak;garden:serpent,stone,shrub;dry:adam,grain,stone;garden:adam,eve,robe;garden:adam,eve,fruit;garden:oak,fruit,cloudpillar;dry:adam,eve,gate;dusk:angel,fire,oak;pasture:adam,eve,baby;pasture:cain,abel,flock,grain;dry:adam,eve,stone;dawn:adam,eve,cloudpillar
pasture:cain,abel,grain,flock;hill:cain,abel,altar;dry:cain,staff,tent;dawn:adam,eve,baby,seth
`);
export const daniel=chapters(`
city:daniel,workers,gate;palace:nebu,daniel,shadrach,meshach,abednego;palace:nebu,table,cup;interior:table,daniel,cup;palace:daniel,table,servant;interior:daniel,grain,jar;palace:daniel,shadrach,meshach,abednego;palace:daniel,servant,grain;palace:daniel,scroll,nebu
night:nebu,statue,throne;palace:nebu,workers,scroll;night:daniel,shadrach,meshach,abednego;palace:daniel,nebu,scroll;night:statue,stone,cloudpillar;palace:daniel,statue,nebu;palace:nebu,daniel,throne;palace:nebu,daniel,oil;palace:daniel,workers,scroll
plain:statue,nebu,army;plain:nebu,statue,priests;plain:shadrach,meshach,abednego,statue;plain:shadrach,meshach,abednego,army;plain:shadrach,meshach,abednego,nebu;smoky:nebu,oven,fire;smoky:oven,shadrach,meshach,abednego,angel;smoky:nebu,oven,angel;dawn:shadrach,meshach,abednego,nebu;palace:nebu,workers,scroll
palace:belshazzar,table,cup;palace:belshazzar,cup,servant;interior:belshazzar,writing,cup;palace:belshazzar,writing,workers;palace:daniel,belshazzar,writing;palace:daniel,belshazzar,oil;interior:writing,daniel,scroll;night:gate,army,belshazzar
palace:darius,daniel,throne;palace:workers,scroll,daniel;palace:workers,darius,scroll;palace:darius,scroll,throne;interior:daniel,window,scroll;interior:daniel,window,lantern;palace:darius,daniel,scroll;night:daniel,cave,lion;dawn:darius,cave,staff;dawn:darius,cave,lion;night:daniel,lion,angel;dawn:daniel,darius,cave;palace:daniel,darius,scroll;dawn:daniel,scroll,gate
`);
export const jonah=chapters(`
hill:jonah,staff,gate;hill:jonah,cloudpillar,city;dry:jonah,staff,city;sea:jonah,ship,water;city:jonah,ship,gate;sea:ship,jonah,sailor;sea:jonah,ship,water;storm:ship,jonah,rain
storm:ship,rain,water;storm:ship,sailor,rain;storm:ship,sailor,basket;interior:sailor,jonah,lantern;storm:jonah,sailor,ship;storm:jonah,ship,water;storm:sailor,ship,water;sea:jonah,water,ship;sea:fish,jonah,water;sea:fish,water,jonah;night:jonah,fish,water;night:fish,jonah,cloudpillar;night:jonah,fish,water;night:jonah,cloudpillar,fish
sea:fish,jonah,water;hill:jonah,cloudpillar,staff;dry:jonah,staff,gate;city:jonah,gate,tower2;city:jonah,workers,gate;city:jonah,workers,scroll;palace:workers,throne,robe;dawn:city,workers,jonah
city:jonah,gate,staff;dry:jonah,shrub,tent;dry:jonah,shrub,stone;dry:jonah,shrub,cloudpillar;dry:jonah,shrub,staff;hill:jonah,city,cloudpillar;hill:jonah,city,shrub;dawn:city,jonah,cloudpillar;dawn:jonah,city,staff
`);
export const ruth=chapters(`
dry:naomi,workers,donkey;hill:naomi,ruth,orpah;hill:naomi,ruth,orpah,staff;hill:orpah,naomi,ruth;hill:ruth,naomi,staff;dawn:ruth,naomi,gate
hill:ruth,naomi,staff;dry:ruth,naomi,donkey;city:naomi,ruth,workers;hill:ruth,naomi,gate;city:ruth,naomi,gate
city:ruth,naomi,grain;city:ruth,grain,basket;city:naomi,ruth,jar;pasture:ruth,workers,grain;pasture:ruth,grain,basket;dawn:ruth,grain,workers
pasture:boaz,ruth,grain;pasture:boaz,worker,grain;pasture:worker,boaz,ruth;pasture:boaz,ruth,jar;pasture:ruth,boaz,grain;pasture:boaz,ruth,workers
city:naomi,ruth,grain;interior:naomi,ruth,jar;night:boaz,grain,lantern;night:ruth,boaz,grain;night:ruth,boaz,robe;dawn:boaz,ruth,grain
city:boaz,redeemer,gate;city:boaz,redeemer,scroll;city:redeemer,boaz,workers;city:boaz,redeemer,scroll;city:redeemer,boaz,staff;city:boaz,workers,gate
city:boaz,redeemer,sandal;city:redeemer,boaz,sandal;city:boaz,ruth,scroll;city:workers,boaz,ruth;dawn:ruth,boaz,baby,naomi
city:naomi,baby,workers;city:ruth,naomi,baby;interior:naomi,baby,basket;hill:jesse,david,flock;city:scroll,jesse,david;dawn:ruth,naomi,boaz,baby
`);
export const deborah=chapters(`
dry:army,chariot,city;oak:deborah,palm,scroll;oak:deborah,workers,palm;oak:deborah,workers,scroll
hill:deborah,barak,staff;hill:barak,deborah,gate;hill:deborah,barak,scroll;dawn:barak,deborah,army
mountain:barak,army,staff;mountain:barak,deborah,army;mountain:army,deborah,staff;mountain:deborah,barak,army
river:sisera,chariot,army;mountain:deborah,barak,staff;storm:barak,chariot,riverprop;storm:riverprop,chariot,rain
river:sisera,chariot,staff;dry:sisera,staff,tent;tent:sisera,jael,tent;tent:jael,sisera,jar
tent:jael,sisera,jar;tent:sisera,jael,door;night:jael,tent,lantern;dawn:jael,barak,tent
hill:deborah,barak,workers;hill:deborah,lyre,barak;pasture:deborah,workers,lyre;dawn:deborah,barak,flock
`);
