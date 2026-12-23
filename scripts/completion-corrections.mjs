// Targeted accuracy corrections discovered while reviewing existing stories.
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
function patch(file,edits){
 const d=read(file);
 for(const [id,cite,text,speaker] of edits){
  const l=d.lines.find(l=>l.id===id);if(!l)throw Error(id);
  const item=l.items.find(i=>!i.sfx&&i.type!=='sfx');if(!item)throw Error(id+' text');
  l.cite=cite;if(text)item.text=text;if(speaker)item.speaker=speaker;
 }
 write(file,d);
}
patch('Gideon/data/act7_the_victory.json',[
 ['the_victory_0','Judges 8:1','Why did you not call us when you went to fight Midian?'],
 ['the_victory_4','Judges 8:13–21','Gideon returned and punished the people of Succoth and Penuel for refusing to help. The kings also died. These severe actions are part of the historical account.'],
 ['the_victory_7','Judges 8:24–27','Gideon collected gold earrings and made an ephod, a sacred-looking garment. The people began worshipping it, and it became a trap for Gideon and his family.'],
 ['the_victory_9','Judges 8:28–35','Israel had peace for forty years during Gideon’s lifetime. After his death the people again turned away from God.']
]);
patch('David/data/act1_anointed.json',[
 ['anointed_0','1 Samuel 16:1–6','In Bethlehem lived a man named Jesse. God sent Samuel to Jesse’s family to choose a new king.'],
 ['anointed_1','1 Samuel 16:5–6','Jesse, bring your sons to the sacrifice.'],
 ['anointed_2','1 Samuel 16:6–10','Seven of Jesse’s sons passed before Samuel. At first Samuel thought the eldest was God’s choice, but God had chosen none of them.'],
 ['anointed_3','1 Samuel 16:10–11','Are these all your sons? God has not chosen any of these.'],
 ['anointed_4','1 Samuel 16:11','Jesse explained that the youngest son was still out tending the sheep.'],
 ['anointed_5','1 Samuel 16:7','God had told Samuel not to judge by appearance. People see what is on the outside, but God sees the heart.','narrator'],
 ['anointed_6','1 Samuel 16:11','Send for him. We will not sit down until he arrives.'],
 ['anointed_7','1 Samuel 16:12–13',null],
 ['anointed_8','1 Samuel 16:13','From that day God’s Spirit came upon David. Samuel returned home.']
]);
patch('Jonah/data/act1_escaping.json',[
 ['escaping_0','Jonah 1:1; 2 Kings 14:25','Long ago, a prophet named Jonah lived in Israel. One day God gave him an important message.'],
 ['escaping_1','Jonah 1:1–2','Jonah, go to the great city of Nineveh and speak against its wrongdoing.'],
 ['escaping_2','Jonah 1:3; 4:2','Jonah did not want to go to Nineveh. He chose to run away instead.','narrator'],
 ['escaping_3','Jonah 1:3','Jonah decided to sail towards Tarshish, far away from the place God had sent him.','narrator'],
 ['escaping_4','Jonah 1:3','Jonah went down to Joppa, where he found a ship sailing away.'],
 ['escaping_5','Jonah 1:3','The ship was heading for Tarshish. Jonah paid his fare and went aboard.'],
 ['escaping_6','Jonah 1:3','He was trying to flee from the Lord instead of obeying the message he had been given.','narrator'],
 ['escaping_7','Jonah 1:4–5','A great storm arose while Jonah was aboard. He had gone below deck and fallen into a deep sleep.']
]);
