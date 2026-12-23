// Original child-readable paraphrases; each row is a page, with explicit staging.
const parse=(book,source)=>source.trim().split(/\n\s*\n/).map(ch=>ch.split('\n').map(row=>{
 const [ref,setting,objects,label,text,speaker='narrator']=row.split('|');return [book+' '+ref,speaker,text,setting,objects,label,setting==='river'?'water':setting==='palace'||setting==='city'?'crowd':'steps'];
}));
export const jacob=parse('Genesis',`
25:19–26|tent|isaac,rebekah,baby|Twin sons|Isaac and Rebekah had twin sons, Esau and Jacob. Esau was born first, with Jacob holding his heel.
25:27–28|pasture|esau,jacob,flock|Different brothers|Esau became a hunter, while Jacob liked staying among the tents. Their parents each had a favourite.
25:29–32|tent|jacob,esau,stew|The stew|Esau came home very hungry. Jacob offered him stew in exchange for his birthright, the special rights of the eldest son.
25:33–34|tent|esau,jacob,stew|A costly exchange|Esau agreed and ate the meal. He gave up something precious for food that would soon be gone.

27:1–10|tent|isaac,rebekah,jacob|Rebekah's plan|Isaac was old and could not see well. He planned to bless Esau, but Rebekah overheard him and prepared a different plan.
27:11–17|tent|rebekah,jacob,robe|A disguise|Rebekah dressed Jacob in Esau's clothes and covered his hands with goatskins, so Isaac would think he was his brother.
27:18–29|tent|isaac,jacob,table|The blessing|Jacob pretended to be Esau and received his father's blessing. He had gained it through deception.
27:30–45|dusk|esau,rebekah,jacob|Leaving home|Esau returned and discovered what happened. He was furious. Rebekah urged Jacob to leave for Haran until his brother's anger passed.

28:10–11|dusk|jacob,stone|Rest on the road|Jacob stopped for the night on his journey to Haran. He lay down with a stone near his head.
28:12|stars|ladder,angel,jacob|The dream|In a dream, Jacob saw a stairway reaching from earth towards heaven, with angels going up and down.
28:13–15|stars|ladder,jacob|God's promise|God promised Jacob land, descendants and blessing for all families. God also promised to stay with him wherever he went.
28:16–22|dawn|jacob,stone,jar|Bethel|Jacob woke in wonder. He set the stone upright, poured oil over it and called the place Bethel, meaning house of God.

29:1–3|pasture|well,flock,herder|The well|Jacob reached a well near Haran. Shepherds waited there with their flocks, because a large stone covered the well.
29:4–8|pasture|jacob,herder,well|News of Laban|Jacob asked about his uncle Laban. The shepherds told him that Laban's daughter Rachel was coming with her sheep.
29:9–12|pasture|rachel,jacob,well|Rolling the stone|When Rachel arrived, Jacob rolled the stone away and watered her flock. He told her that he was a relative.
29:13–14|tent|laban,rachel,jacob|A family welcome|Rachel ran home to tell Laban. He welcomed Jacob into his household.

29:15–20|tent|laban,jacob,rachel|Seven years|Jacob loved Rachel and agreed to work for Laban for seven years in order to marry her.
29:21–25|night|laban,leah,tent|A different bride|When the wedding came, Laban gave Jacob his older daughter Leah instead. Jacob discovered the deception the following morning.
29:26–30|tent|laban,jacob,rachel,leah|A second agreement|Laban explained his custom of marrying the older daughter first. Jacob married Rachel after Leah's wedding week and agreed to work seven more years.
29:31–35|tent|leah,baby,tent|Leah's children|Leah felt unloved, but God saw her sadness. She became the mother of several children, including Judah.

30:1–24|tent|rachel,leah,baby|A growing family|Jacob's household grew over many years. Rachel finally had a son, Joseph, after longing for a child.
30:25–30|pasture|jacob,laban,flock|Time to return|Jacob asked Laban to let him return home. Laban wanted him to stay, because his flocks had prospered.
30:31–36|pasture|jacob,laban,flock|The agreement|They agreed that certain marked animals would be Jacob's wages. Laban separated the marked animals from the flock.
30:37–43; 31:9–12|pasture|jacob,flock,staff|Growing flocks|Jacob's flocks increased greatly. Later he explained that God had seen Laban's unfair dealings and helped him.

31:1–3|hill|jacob,flock,tent|God sends Jacob home|Laban's sons became resentful. God told Jacob to return to his own land and promised to be with him.
31:4–16|pasture|jacob,rachel,leah|A family decision|Jacob explained what had happened to Rachel and Leah. They agreed to leave with him.
31:17–21|dry|jacob,donkey,flock|The departure|Jacob gathered his family, livestock and possessions and left without telling Laban. Rachel secretly took her father's household idols.
31:22–55|hill|laban,jacob,stone|A peaceful boundary|Laban caught up with Jacob. After a difficult conversation, they made an agreement marked by a heap of stones, then parted peacefully.

32:3–8|hill|jacob,messenger,flock|News of Esau|Jacob heard that Esau was coming with four hundred men. Afraid of what might happen, he divided his family and animals into groups.
32:9–21|dusk|jacob,flock,donkey|Prayer and gifts|Jacob prayed for protection and sent herds as gifts ahead to Esau, hoping to make peace.
32:22–25|night|jacob,angel,spring|The struggle|After sending his family across the river, Jacob stayed alone. A mysterious man wrestled with him until daybreak and injured his hip.
32:26–32|dawn|jacob,angel,staff|A new name|The man blessed him and gave him the name Israel. Jacob went on his way limping, amazed that he had encountered God and survived.

33:1–3|hill|jacob,esau,flock|Approaching Esau|Jacob saw Esau approaching. He went ahead of his family and bowed repeatedly as he came near his brother.
33:4|pasture|jacob,esau|An embrace|Instead of attacking Jacob, Esau ran to meet him, embraced him and wept. The brothers were reunited.
33:5–11|pasture|esau,jacob,donkey|The gift|Esau asked about Jacob's family and gifts. Jacob insisted that Esau accept his gift as a sign of goodwill.
33:12–20|hill|jacob,tent,altar|A new home|The brothers went their separate ways in peace. Jacob settled near Shechem and built an altar there.

35:9–15|hill|jacob,altar,stone|The promise renewed|God appeared to Jacob again, confirmed the name Israel and renewed his promise to Jacob's family.
35:16–20|dusk|rachel,baby,jacob|Benjamin's birth|Rachel gave birth to Benjamin but died soon afterwards. Jacob marked her grave with a pillar.
37:1–4|pasture|jacob,joseph,robe|A special robe|Years later Jacob lived in Canaan. He loved Joseph more than his other sons and gave him a special robe.
37:4–11|pasture|joseph,herder,robe|Trouble in the family|Joseph's brothers resented the favour he received. His dreams of greatness made their anger even stronger. Joseph's own story would soon begin.
`);
export const joseph=parse('Genesis',`
37:1–3|pasture|joseph,jacob,robe|The robe|Joseph was seventeen and helped care for the flocks. His father Jacob gave him a special robe because he loved him dearly.
37:4|pasture|joseph,herder,robe|Jealous brothers|Joseph's brothers saw that their father favoured him. They became so jealous that they could not speak kindly to him.
37:5–8|pasture|joseph,grain,herder|The first dream|Joseph dreamed that his brothers' bundles of grain bowed to his own bundle. His brothers wondered if he intended to rule them.
37:9–11|stars|joseph,jacob,herder|The second dream|Joseph dreamed that the sun, moon and eleven stars bowed to him. His brothers were jealous, but Jacob thought carefully about the dream.

37:12–17|hill|joseph,jacob,flock|Looking for his brothers|Jacob sent Joseph to check on his brothers and their flocks. Joseph found them near Dothan.
37:18–24|dry|joseph,herder,well|The empty pit|The brothers plotted against Joseph. Reuben persuaded them not to kill him, and they threw him into an empty pit.
37:25–28|dry|joseph,donkey,herder|Sold away|A caravan of traders passed by. Joseph was sold for silver and taken towards Egypt.
37:29–36|dusk|jacob,robe,herder|Jacob's sorrow|The brothers dipped Joseph's robe in goat's blood and showed it to Jacob. Believing Joseph was dead, Jacob grieved deeply.

39:1–4|egypt|joseph,potiphar,gate|Potiphar's house|In Egypt, Joseph was sold to Potiphar, an officer of Pharaoh. God was with Joseph, and Potiphar trusted him with his household.
39:5–6|palace|joseph,potiphar,jar|A trusted servant|Joseph cared for the household's affairs. Potiphar left much of his property in Joseph's care.
39:7–12|palace|joseph,potipharswife,door|A difficult choice|Potiphar's wife repeatedly tried to persuade Joseph to betray his master's trust. Joseph refused and ran away, leaving his cloak behind.
39:13–23|city|joseph,door,worker|An unfair accusation|She falsely accused Joseph. He was imprisoned, although he had done nothing wrong. God remained with him even there.

40:1–4|city|joseph,baker,cupbearer|Two prisoners|Pharaoh's chief cupbearer and baker were sent to the same prison. Joseph was assigned to care for them.
40:5–8|night|joseph,baker,cupbearer|Troubling dreams|Both men had dreams on the same night. Joseph noticed their worries and explained that interpreting dreams belonged to God.
40:9–19|city|cupbearer,baker,joseph,grapes|The meanings|Joseph explained that the cupbearer would return to his job in three days, but the baker would lose his life.
40:20–23|city|joseph,door,cupbearer|Forgotten|The events came true as Joseph had explained. The cupbearer returned to Pharaoh's service but forgot about Joseph.

41:1–4|river|cow,cow,pharaoh|The cows|Two years later Pharaoh dreamed that seven healthy cows came from the river. Seven thin cows followed and swallowed them.
41:5–8|palace|pharaoh,grain,worker|The grain|Pharaoh also dreamed of seven good ears of grain swallowed by seven thin ears. No one in his court could explain the dreams.
41:9–16|palace|cupbearer,joseph,pharaoh|Joseph is remembered|The cupbearer remembered Joseph. Pharaoh called him from prison, and Joseph explained that God could provide the answer.
41:25–36|palace|joseph,pharaoh,grain|Preparing for famine|Joseph explained that seven years of plentiful harvests would be followed by seven years of famine. He advised Pharaoh to store food while crops were abundant.

41:37–45|palace|pharaoh,joseph,robe|A new responsibility|Pharaoh placed Joseph in charge of Egypt's preparations. Joseph received a signet ring, fine clothing and public authority.
41:46–49|egypt|joseph,grain,cart|Storing food|During the seven plentiful years Joseph gathered enormous amounts of grain and stored it in the cities.
41:50–52|egypt|joseph,baby,tent|Joseph's family|Joseph and his wife Asenath had two sons, Manasseh and Ephraim. Their names reflected Joseph's gratitude to God.
41:53–57|dry|joseph,grain,workers|The famine arrives|The years of plenty ended. Famine spread, and hungry people came to Egypt to buy grain from Joseph.

42:1–5|dry|jacob,herder,donkey|Journey to Egypt|Jacob sent ten of Joseph's brothers to Egypt to buy food. He kept Benjamin at home because he feared losing him.
42:6–13|palace|joseph,herder,grain|Recognised at once|The brothers bowed before Joseph, who recognised them. They did not recognise him, and they answered his questions about their family.
42:14–24|palace|joseph,herder,door|A test|Joseph required them to bring Benjamin as proof of their story. He kept Simeon in Egypt and let the others leave with grain.
42:25–38|tent|jacob,herder,jar|The returned silver|Joseph secretly returned their silver in their sacks. When Jacob heard that Benjamin must go to Egypt, he was afraid to agree.

43:1–15|dry|jacob,benjamin,judah|Benjamin joins the journey|When the food ran out, Judah promised to take responsibility for Benjamin. Jacob finally allowed him to go with his brothers.
43:16–34|palace|joseph,benjamin,table|A meal together|Joseph invited the brothers to his house. He was deeply moved to see Benjamin and later served them a meal.
44:1–13|dry|benjamin,judah,cup|The silver cup|Joseph had his silver cup hidden in Benjamin's sack. When the servants found it, all the brothers returned in distress.
44:14–34|palace|judah,benjamin,joseph|Judah steps forward|Judah offered to remain as a servant instead of Benjamin. He could not bear to return home without his youngest brother.

45:1–3|palace|joseph,judah,benjamin|Joseph reveals himself|Joseph could no longer hold back his tears. He sent the attendants away and told his astonished brothers who he was.
45:4–8|palace|joseph,herder,benjamin|Forgiveness|Joseph told them not to be overwhelmed by guilt. Although they had sold him away, he believed God had sent him ahead to save lives.
45:9–13|palace|joseph,judah,cart|Bring Father|Joseph asked the brothers to hurry home and bring Jacob and the whole family to Egypt, where he could provide food.
45:14–15|palace|joseph,benjamin,herder|Reunion|Joseph embraced Benjamin and his other brothers. They wept together and were finally able to speak to one another.

45:16–28|tent|jacob,herder,cart|Good news|Pharaoh offered wagons and land for the family. When the brothers told Jacob that Joseph was alive, he could hardly believe it.
46:1–7|night|jacob,altar,donkey|God's encouragement|At Beersheba, Jacob offered sacrifices. God told him not to fear going to Egypt and promised to go with him.
46:28–34|egypt|jacob,joseph,cart|Father and son|Joseph travelled to Goshen to meet his father. He embraced Jacob and wept after their long separation.
47:1–12|pasture|joseph,jacob,flock,tent|A place to live|Pharaoh allowed Joseph's family to settle in the region of Goshen. Joseph provided them with food during the famine.
`);
export const joshua=parse('Joshua',`
1:1–2|hill|joshuap,workers,tent|A new leader|After Moses died, God appointed Joshua to lead Israel across the Jordan into the promised land.
1:3–6|hill|joshuap,staff,gate|The promise|God promised to be with Joshua as he had been with Moses. Joshua was to be strong and courageous.
1:7–9|tent|joshuap,tablets,lantern|Remember the law|God told Joshua to keep the law Moses had taught the people and to think about it day and night.
1:10–18|river|joshuap,workers,cart|Ready to cross|Joshua instructed the officers to prepare supplies. The people promised to follow him.

2:1–3|city|rahab,gate,worker|Two spies|Joshua sent two spies to Jericho. They stayed at the house of a woman named Rahab, and the king heard they were there.
2:4–7|city|rahab,door,worker|Hidden on the roof|Rahab hid the men under stalks of flax on her roof. The king's messengers searched elsewhere.
2:8–14|night|rahab,worker,lantern|A promise|Rahab told the spies that she knew God had given Israel the land. She asked them to protect her family, and they promised to do so.
2:15–24|city|rahab,rope,gate|The red cord|The spies escaped through her window. They told Rahab to tie a red cord there so her household could be identified.

3:1–6|river|joshuap,workers,ark|At the Jordan|The Israelites camped by the Jordan. Joshua told them to follow the priests carrying the ark of the covenant.
3:7–13|river|joshuap,priest,ark|An instruction|God told Joshua that the priests were to stand in the river with the ark.
3:14–17|seaway|priest,ark,workers|Across dry ground|When the priests reached the flooded river, the water stopped flowing. The people crossed on dry ground.
4:1–9,19–24|river|joshuap,stone,workers|Remembering the crossing|Twelve men carried stones from the riverbed. Joshua set them up at Gilgal so future generations could remember what God had done.

6:1–5|city|joshuap,gate,priest|Jericho closed|Jericho's gates were shut. God gave Joshua unusual instructions involving the ark, trumpets and marching.
6:6–14|city|priest,ark,workers|The first six days|For six days the Israelites marched around the city once each day. The priests blew trumpets as they went.
6:15–20|city|joshuap,trumpet,gate|The seventh day|On the seventh day they marched around seven times. At the signal the people shouted, and the city wall collapsed.
6:21–25|city|rahab,rope,gate|Rahab rescued|Jericho was destroyed, but Rahab and her household were kept safe, just as the spies had promised.

7:1–5|hill|joshuap,workers,gate|A defeat|Israel was defeated at Ai after Achan had secretly taken things from Jericho that were forbidden.
7:6–12|tent|joshuap,ark,priest|Seeking an answer|Joshua grieved and prayed. God told him about the broken instruction and the forbidden objects.
7:13–21|tent|achan,robe,jar|Achan confesses|Achan admitted taking a robe, silver and gold and hiding them under his tent.
7:22–26|hill|achan,stone,joshuap|Consequences|The hidden objects were found. Achan and his household faced severe punishment, a difficult part of the account. Israel was to obey God's instructions.

8:1–2|hill|joshuap,workers,gate|Another chance|God told Joshua not to fear and sent Israel back to Ai. This time he permitted the people to keep the livestock and goods.
8:3–17|hill|joshuap,workers,city|The battle|Joshua followed God's instructions. Israel's forces approached Ai, and the city's defenders came out to meet them.
8:18–29|city|joshuap,gate,smoke|Ai falls|Israel captured Ai. The city was destroyed, and the fighting ended.
8:30–35|mountain|joshuap,altar,tablets|The law remembered|Joshua built an altar on Mount Ebal and read the law to the whole assembly, including the children and foreigners among them.

9:1–6|dry|workers,robe,jar|The visitors|The Gibeonites heard about Israel's victories. They pretended to have travelled from a distant land, wearing old clothes and bringing stale food.
9:7–15|tent|joshuap,workers,table|A hasty treaty|Israel's leaders examined the supplies but did not ask God for guidance. They promised peace to the visitors.
9:16–21|city|joshuap,gate,workers|The truth discovered|Three days later Israel learned that the Gibeonites lived nearby. The leaders kept their oath, even though they had been deceived.
9:22–27|plain|workers,wood,jar|Keeping the promise|Joshua confronted the Gibeonites. Their lives were spared, but they were assigned work cutting wood and carrying water.

10:1–6|city|gate,messenger,workers|A call for help|Five kings attacked Gibeon because it had made peace with Israel. Gibeon sent a message asking Joshua for help.
10:7–14|hill|joshuap,workers,stone|An extraordinary day|Joshua went to Gibeon's aid. The account describes hailstones and the sun standing still as Israel won the battle.
10:15–43|pasture|joshuap,workers,gate|The southern campaign|Joshua led further battles in the south. The book records many towns falling during the campaign.
11:1–23|hill|joshuap,workers,tent|The northern campaign|More battles followed in northern Canaan. Eventually the land had rest from war.

13:1–7|hill|joshuap,staff,tent|Land still to settle|Joshua was growing old. God told him there was still land to settle and instructed him to divide the land among Israel's tribes.
14:6–15|hill|joshuap,caleb,stone|Caleb's inheritance|Caleb reminded Joshua of God's promise made through Moses many years earlier. Joshua blessed him and gave him Hebron.
18:1–10|tent|joshuap,workers,table|Sharing the land|At Shiloh the people set up the tent of meeting. Joshua sent men to survey the remaining land, then assigned territories by lot.
21:43–45|pasture|workers,flock,tent|A place to live|The book records that Israel received the promised land and rest from surrounding enemies. God's promises had not failed.

24:1–13|city|joshuap,workers,altar|Gathered at Shechem|Joshua gathered the tribes at Shechem and reminded them of the story from Abraham to their life in Canaan.
24:14–15|hill|joshuap,workers,stone|Choose whom to serve|Joshua urged Israel to turn away from other gods and choose whom they would serve. He and his household would serve the Lord.
24:16–25|city|joshuap,workers,tablets|The people's promise|The people promised to serve the Lord. Joshua warned them to take their commitment seriously and made a covenant with them.
24:26–31|oak|joshuap,stone,oak|The witness stone|Joshua recorded the agreement and set a large stone under an oak tree as a witness. He later died, and Israel remembered his leadership.
`.replace('|oak|','|hill|'));
export const hannah=parse('1 Samuel',`
1:1–2|tent|hannah,elkanah,peninnah|Hannah's family|Elkanah had two wives, Hannah and Peninnah. Peninnah had children, but Hannah did not.
1:3|hill|hannah,elkanah,donkey|The journey|Each year the family travelled from their home to Shiloh to worship and offer sacrifices to God.
1:3–4|city|elkanah,priest,altar|Shiloh|At Shiloh, Eli's sons Hophni and Phinehas served as priests. Elkanah offered his sacrifice.
1:4–5|tent|hannah,elkanah,table|A generous portion|Elkanah gave portions of the meal to his family. He gave Hannah a special portion because he loved her.

1:6|tent|peninnah,hannah,table|Hurtful words|Peninnah repeatedly upset Hannah because Hannah had no children.
1:7|tent|hannah,jar,table|Too sad to eat|Year after year Hannah suffered from Peninnah's unkindness. At Shiloh she cried and did not eat.
1:8|tent|elkanah,hannah|Elkanah's concern|Elkanah asked Hannah why she was crying and not eating. He wanted to comfort her.
1:9–10|city|hannah,gate,priest|Going to pray|After the meal, Hannah went to the place of worship. Deeply distressed, she prayed to God and wept.

1:10|city|hannah,altar|A heartfelt prayer|Hannah brought her sadness to God. She cried as she prayed.
1:11|city|hannah,lantern|Her promise|She asked God to remember her and give her a son. If he did, she promised that the child would serve God throughout his life.
1:12–13|city|eli,hannah,door|Eli watches|Eli the priest watched Hannah praying. Her lips moved, but he could not hear her voice.
1:13|city|hannah,altar,lantern|Silent prayer|Hannah prayed in her heart. She did not need to speak loudly for God to hear her.

1:13–14|city|eli,hannah|A misunderstanding|Eli misunderstood Hannah's silent prayer and thought she had been drinking.
1:15–16|city|hannah,eli,door|An explanation|Hannah explained that she had not been drinking. She was pouring out her worries before God.
1:17|city|eli,hannah,altar|Go in peace|Eli told Hannah to go in peace and asked God to grant her request.
1:18|tent|hannah,elkanah,table|Hope returns|Hannah went away and ate. Her face was no longer sad.

1:19|dawn|hannah,elkanah,donkey|Returning home|The family worshipped early the next morning and returned to Ramah.
1:19–20|tent|hannah,elkanah,baby|A child at last|God remembered Hannah. She became pregnant and gave birth to a son.
1:20|tent|hannah,baby|Samuel|Hannah named him Samuel because she had asked the Lord for him.
1:21–23|tent|hannah,elkanah,baby|Waiting until he grew|When Elkanah went to Shiloh again, Hannah stayed home until Samuel was weaned. Elkanah agreed.

1:24–25|hill|hannah,child,donkey|The journey back|When Samuel was old enough, Hannah took him to Shiloh with offerings.
1:26–28|city|hannah,child,eli|Keeping her promise|Hannah reminded Eli that she had prayed there for a son. She presented Samuel to the Lord, as she had promised.
1:27–28|city|hannah,child,eli|A gift to God|She explained that God had answered her prayer. Now Samuel would belong to the Lord's service throughout his life.
2:11|city|child,eli,door|Samuel stays|Elkanah returned home, while Samuel stayed at Shiloh and served under Eli's care.

2:18|city|child,eli,altar|A young helper|Samuel served before the Lord while still a boy and wore a linen garment.
2:19|city|child,robe,hannah|A little robe|Hannah made him a small robe and brought it each year when she came with Elkanah to offer the annual sacrifice.
2:20–21|tent|hannah,elkanah,baby|More children|Eli blessed Hannah and Elkanah. Hannah later had three more sons and two daughters.
2:26|city|child,eli,altar|Growing up|Samuel continued to grow, gaining favour with God and with the people around him.

2:1–2|city|hannah,altar,lantern|A song of joy|Hannah's prayer celebrated God's help. She rejoiced and praised him as holy and dependable.
2:3–5|tent|hannah,table,grain|God sees all|Her prayer warned against pride. It described God reversing the fortunes of the strong and the weak, the hungry and those with plenty.
2:6–8|hill|hannah,elkanah,workers|God raises the humble|Hannah praised God for his power over life and for lifting people who were poor and in need.
2:9–10|dawn|hannah,child,altar|Trusting God|Her prayer ended with trust in God's justice and hope for his chosen king. Samuel's own story was only beginning.
`);
export const samuel=parse('1 Samuel',`
2:11,18–19|city|child,eli,robe|Serving at Shiloh|Samuel was still a boy when his mother Hannah brought him to serve God at Shiloh. Eli supervised his work.
2:12–17|city|eli,priest,altar|Trouble among the priests|Eli's sons treated the offerings brought by worshippers with disrespect. Their behaviour was wrong.
2:22–25|city|eli,priest,door|Eli warns his sons|Eli heard about his sons' behaviour and warned them, but they did not listen.
2:26|city|child,eli,lantern|Growing in favour|Samuel continued to grow and gained favour with God and with the people around him.

3:1–3|night|child,eli,lantern|Night at Shiloh|One night Eli lay down in his usual place. Samuel lay nearby while the lamp of God was still burning.
3:4–7|night|child,eli,door|A voice calls|Samuel heard his name called. Thinking Eli needed him, he ran to the priest, but Eli had not called.
3:8–9|night|child,eli,lantern|Eli understands|After Samuel heard his name a third time, Eli realised that God was calling the boy. He told Samuel to listen if it happened again.
3:10|night|child,lantern|Samuel listens|God called Samuel again. This time Samuel answered, ready to hear what the Lord would say.

3:11–14|night|child,lantern,door|A hard message|God told Samuel that Eli's household would face judgment because Eli's sons had done wrong and had not been stopped.
3:15–17|dawn|child,eli,door|The morning|Samuel was afraid to tell Eli what he had heard. Eli asked Samuel to tell him everything.
3:18|city|child,eli|Telling the truth|Samuel told Eli the whole message. Eli accepted that the Lord would do what he saw fit.
3:19–21|city|samuel,workers,altar|A prophet|Samuel grew up, and God was with him. People throughout Israel recognised Samuel as a prophet.

4:1–4|hill|workers,ark,priest|A battle|Israel fought against the Philistines and lost. The leaders decided to bring the ark of the covenant from Shiloh into their camp.
4:5–10|plain|ark,workers,tent|A false confidence|The people shouted when the ark arrived, believing it would save them. But the Philistines won the battle.
4:11–18|city|eli,messenger,gate|Terrible news|The ark was captured, and Eli's sons died. When Eli heard the news, he fell from his seat and died.
5:1–12; 6:1–16|plain|ark,cart,workers|The ark returns|The Philistines experienced trouble while the ark remained with them. They eventually sent it back to Israel on a cart.

7:2–6|hill|samuel,workers,altar|Returning to God|Years later Samuel urged Israel to turn away from other gods. The people gathered at Mizpah to fast and confess their wrongdoing.
7:7–9|hill|samuel,workers,altar|A frightened people|When the Philistines heard about the gathering, they came to attack. Israel asked Samuel to pray for help.
7:10–11|dusk|samuel,workers,smoke|God helps|As Samuel offered a sacrifice, the Lord sent thunder that confused the Philistines. Israel overcame them.
7:12–17|hill|samuel,stone,altar|Ebenezer|Samuel set up a stone and named it Ebenezer, meaning stone of help. He continued to judge Israel.

8:1–3|city|samuel,workers,table|Samuel grows old|Samuel appointed his sons to judge Israel. They acted dishonestly, accepting bribes and giving unfair judgments.
8:4–6|city|samuel,workers,gate|A king requested|Israel's elders asked Samuel for a king like other nations. Samuel was displeased and prayed.
8:7–18|tent|samuel,workers,staff|The warning|God told Samuel to warn the people that a king could take their children, wealth and produce for his own service.
8:19–22|city|samuel,workers,table|The people insist|The people still wanted a king. God told Samuel to listen to their request and appoint one for them.

9:1–5|hill|saul,donkey,worker|Lost donkeys|Saul, a young man from the tribe of Benjamin, went looking for his father's lost donkeys with a servant.
9:6–14|city|saul,worker,gate|Seeking Samuel|The servant suggested asking a man of God for help. They went to the town where Samuel was staying.
9:15–27|city|samuel,saul,table|God's choice|God had told Samuel that Saul would arrive. Samuel welcomed him and gave him an honoured place at a meal.
10:1–24|city|samuel,saul,jar|The first king|Samuel anointed Saul with oil. Later the tribes gathered, and Saul was publicly chosen as Israel's king.

11:1–4|city|messenger,gate,workers|The city in danger|Nahash and his army threatened the people of Jabesh Gilead. They sent messengers seeking help from Israel.
11:5–8|plain|saul,messenger,workers|Saul responds|Saul heard the news and was moved to anger. He summoned Israel's people to help the threatened city.
11:9–11|hill|saul,workers,gate|The rescue|Saul led Israel's forces against their enemies and rescued Jabesh Gilead.
11:12–15|city|saul,samuel,altar|Renewing the kingship|Saul refused to punish people who had doubted him. Samuel gathered the people at Gilgal, where they confirmed Saul as king.

15:1–9|hill|saul,workers,flock|Saul disobeys|Samuel gave Saul God's instructions concerning Amalek. Saul did not obey them fully and kept some of the animals that he had been told to destroy.
15:10–15|tent|samuel,saul,flock|Samuel confronts Saul|God told Samuel what Saul had done. Saul claimed he had obeyed, but Samuel heard the livestock and questioned him.
15:16–23|tent|samuel,saul,altar|Obedience matters|Samuel explained that obeying God mattered more than bringing sacrifices. Because Saul had rejected God's command, God rejected his kingship.
15:24–35|dusk|samuel,saul,robe|Parting ways|Saul admitted his wrongdoing and asked Samuel to return with him. Samuel later grieved over Saul, and went home to Ramah.

16:1–5|hill|samuel,jar,donkey|Bethlehem|God sent Samuel to Bethlehem, to the family of Jesse, to anoint a new king.
16:6–7|city|samuel,worker,jar|Looking deeper|Samuel thought Jesse's eldest son was God's choice. God told him not to judge by appearance, because God sees the heart.
16:8–12|pasture|samuel,david,flock|The youngest son|Jesse's other sons passed before Samuel, but God had not chosen them. The youngest, David, was called from tending the sheep.
16:13|pasture|samuel,david,jar|David anointed|Samuel anointed David with oil in front of his brothers. God's Spirit came upon David, and Samuel returned home.
`);
export const elisha=parse('2 Kings',`
2:1–2|hill|elijah,elisha,staff|The journey|Elijah and Elisha set out from Gilgal. Elijah asked Elisha to remain behind, but Elisha chose to stay with him.
2:3–6|city|elijah,elisha,workers|Faithful companion|At Bethel and Jericho, groups of prophets told Elisha his master would soon be taken away. Elisha stayed beside Elijah.
2:7–8|river|elijah,elisha,robe|Across the Jordan|Elijah rolled up his cloak and struck the Jordan, and the water divided. They crossed together on dry ground.
2:9–10|river|elijah,elisha|A request|Elijah asked what Elisha wanted before he departed. Elisha asked to inherit a double portion of Elijah's prophetic spirit.

2:11–12|dusk|elijah,elisha,cart|Elijah taken|A fiery chariot and horses separated the two men. Elijah was taken towards heaven in a whirlwind, and Elisha cried out.
2:13|river|elisha,robe|The cloak|Elisha picked up Elijah's cloak, which had fallen to the ground, and returned to the Jordan.
2:14|river|elisha,robe,spring|The river opens|Elisha struck the water and called upon Elijah's God. The water divided and he crossed over.
2:15|river|elisha,workers,robe|A new prophet|The prophets from Jericho saw what had happened and recognised that Elijah's prophetic spirit rested on Elisha.

4:1|city|widow,child,elisha|A desperate widow|A widow told Elisha that her husband had died and a creditor threatened to take her two sons to pay a debt.
4:2–3|city|elisha,widow,jar|Empty jars|She owned only a little oil. Elisha told her to borrow many empty jars from her neighbours.
4:4–6|tent|widow,jar,child|The oil keeps flowing|The widow and her sons closed the door and poured oil into every jar. The oil stopped only when there were no more empty jars.
4:7|city|widow,elisha,jar|Enough to live|Elisha told her to sell the oil, pay her debt and use what remained to support herself and her sons.

4:8|city|shunammite,elisha,table|A welcome meal|A woman from Shunem regularly welcomed Elisha into her home for food when he passed through.
4:9–10|city|shunammite,worker,door|A room for Elisha|She suggested preparing a small upstairs room for Elisha, with a bed, table, chair and lamp.
4:11–16|city|elisha,shunammite,lantern|The unexpected promise|Elisha wanted to thank her. He learned she had no son and told her she would have one the next year.
4:17|city|shunammite,baby,door|A new baby|The woman gave birth to a son the following year, just as Elisha had said.

4:18–20|pasture|child,worker,shunammite|A sudden illness|When the child was older, he went out to his father in the fields. He became very ill and died in his mother's arms.
4:21–28|hill|shunammite,donkey,elisha|Seeking help|She laid her son on Elisha's bed and travelled to Mount Carmel to find him. She told him of her distress.
4:29–35|city|elisha,child,door|Elisha prays|Elisha came to the house and prayed to God. The boy's life was restored.
4:36–37|city|shunammite,child,elisha|Joy restored|Elisha called the mother. She bowed down in gratitude and took her living son home.

5:1–4|city|naaman,child,worker|A servant's suggestion|Naaman, a commander from Aram, had a serious skin disease. A young Israelite servant suggested he seek help from the prophet in Samaria.
5:5–10|city|naaman,elisha,cart|A surprising instruction|Naaman travelled to Israel. Elisha sent a messenger telling him to wash seven times in the Jordan River.
5:11–14|river|naaman,worker,spring|Naaman listens|Naaman was angry at first, but his servants encouraged him to try. He washed seven times, and his skin was healed.
5:15–19|city|naaman,elisha,jar|Thankfulness|Naaman returned and acknowledged Israel's God. Elisha refused his offered gifts and sent him away in peace.

6:1–3|river|elisha,workers,wood|More room|The prophets needed a larger place to live. They asked Elisha to join them by the Jordan as they gathered wood.
6:4–5|river|worker,axe,wood|A borrowed axe|While cutting a tree, one man's iron axe head fell into the water. He was upset because it was borrowed.
6:6|river|elisha,wood,spring|The iron floats|Elisha asked where it had fallen. He threw a stick into the water, and the iron axe head floated to the surface.
6:7|river|worker,axe,elisha|Recovered|Elisha told the man to pick up the axe head. He reached out and recovered it.

6:8–12|city|elisha,messenger,gate|Warnings|The king of Aram was at war with Israel. God revealed his plans to Elisha, who warned Israel's king.
6:13–15|city|elisha,worker,gate|Surrounded|Aram's soldiers surrounded Dothan, where Elisha was staying. His servant woke and was frightened.
6:16–17|mountain|elisha,worker,cart|Eyes opened|Elisha told his servant not to fear and prayed that his eyes would be opened. The servant saw hills filled with horses and chariots of fire.
6:18–19|city|elisha,workers,gate|Led away|Elisha prayed as the soldiers approached. Their sight was affected, and Elisha led them away towards Samaria.

6:20–21|city|elisha,workers,gate|Inside Samaria|Elisha prayed again, and the soldiers saw where they were. Israel's king asked whether he should kill them.
6:22|city|elisha,worker,table|Mercy instead|Elisha refused. He told the king to give the soldiers bread and water and send them home.
6:23|city|workers,table,elisha|A feast|The king prepared a generous meal for the soldiers. After they ate and drank, he sent them back to their master.
6:23|hill|workers,cart,gate|Peace for a time|The raiding bands from Aram stopped coming into Israel's land for a time. Elisha had chosen kindness rather than revenge.
`);
export const job=parse('Job',`
1:1–3|pasture|job,flock,tent|A man named Job|Job lived in the land of Uz. He respected God and turned away from evil. He had a large family and many animals.
1:4–5|tent|job,table,altar|Care for his family|His children often gathered for meals. Job prayed and made offerings for them, concerned about their relationship with God.
1:1,5|pasture|job,altar,flock|A faithful life|Job was known for his integrity. He cared about doing what was right, both in his home and before God.
1:6|stars|job,lantern|Beyond Job's knowledge|The book introduces another scene, in a heavenly court. Job did not know what was being discussed there.

1:6–8|stars|job,lantern|God speaks of Job|In the heavenly court God spoke of Job's faithfulness. The accuser was among those who appeared there.
1:9–11|stars|job,flock|The accusation|The accuser claimed Job only honoured God because he had been protected and blessed.
1:12|dusk|job,tent,flock|A permitted test|God allowed the accuser to touch what Job possessed, but placed a limit on what could be done to Job himself.
1:12–13|tent|job,table|An ordinary day|Job knew nothing about the heavenly conversation. One day his children were sharing a meal when terrible news began to arrive.

1:13–17|pasture|job,messenger,flock|Loss of livelihood|Messengers arrived with reports that Job's animals and servants had been lost in sudden disasters and attacks.
1:18–19|dusk|job,messenger,tent|Loss of family|Another messenger brought devastating news. A powerful wind had collapsed the house where Job's children were gathered, and they had died.
1:20–22|hill|job,robe,altar|Job mourns|Job tore his robe, shaved his head and fell to the ground in grief. Even in his sorrow, he did not accuse God of wrongdoing.
2:1–8|dusk|job,stone,jar|Pain as well|The accuser was permitted to harm Job's health but not take his life. Job suffered painful sores and sat among ashes.

2:9–10|dusk|job,wife,stone|A difficult conversation|Job's wife urged him to give up his integrity. Job refused to abandon God, even though he was suffering.
2:11|hill|job,friend,worker|Friends arrive|Three friends heard about Job's troubles: Eliphaz, Bildad and Zophar. They came to comfort him.
2:12|dusk|job,friend,robe|Sharing his grief|They hardly recognised Job when they saw him from a distance. They cried and tore their robes in sorrow.
2:13|night|job,friend,lantern|Sitting together|For seven days and nights his friends sat on the ground beside him without speaking, seeing how great his pain was.

3:1–10|night|job,stone,lantern|Job speaks at last|After the silence, Job spoke from his grief. He wished he had never been born.
3:11–19|dusk|job,friend|Honest sorrow|Job wondered why his life had continued when he was in such pain. He did not pretend that everything was fine.
3:20–23|hill|job,stone|Questions without answers|He asked why people who suffer deeply are given life when they long for relief.
3:24–26|night|job,lantern|No easy comfort|Job described how fear and distress had replaced the peace he once knew. His friends began to answer him.

4:1–9|dusk|job,friend,lantern|Eliphaz responds|Eliphaz suggested that suffering comes from wrongdoing. Job's suffering challenged this simple explanation.
8:1–7|dusk|job,friend,stone|Bildad's argument|Bildad argued that God is just and urged Job to seek him. But he also assumed Job's family must have done wrong.
11:1–6|hill|job,friend,worker|Zophar speaks|Zophar spoke harshly, suggesting that Job deserved even worse. His words did not bring comfort.
13:1–5; 16:1–5|night|job,friend,lantern|Job disagrees|Job rejected his friends' accusations. He wanted understanding and comfort, not more blame.

32:1–5|hill|job,elihu,friend|A younger listener|A younger man named Elihu had listened patiently. He was angry with the arguments on both sides and decided to speak.
32:6–10|hill|elihu,job,friend|Not only the old|Elihu said wisdom did not come merely from age. He believed he had something worthwhile to add.
33:14–30|dusk|elihu,job,lantern|Different ways to listen|Elihu suggested that God may speak in different ways, including through difficult experiences.
37:14–24|mountain|elihu,job,oak|God's greatness|Elihu asked Job to consider the wonders of creation and God's power. His speech prepared the scene for what came next.

38:1–3|smoky|job,cloudpillar,stone|A whirlwind|God answered Job out of a whirlwind. Rather than giving a simple explanation for his suffering, he asked Job to consider the world.
38:4–11|seaway|job,stone,spring|Earth and sea|God asked Job whether he had been present when Earth's foundations were laid or when the sea was given its boundaries.
38:31–33; 39:1–8|stars|job,flock,oak|Stars and creatures|God pointed to the stars and wild animals. Job could see only a small part of the vast creation.
40:1–5|hill|job,stone,oak|Listening in awe|God asked Job to respond. Job acknowledged how small his understanding was and put his hand over his mouth.

40:6–14|mountain|job,cloudpillar,stone|God speaks again|God continued to challenge Job's understanding of justice and power, asking whether Job could rule the world himself.
40:15–24; 41:1–10|river|job,riverbeast,oak|Great creatures|God described powerful creatures that human beings could not easily control. Creation was far greater than Job's own strength.
42:1–3|dawn|job,stone|Job responds|Job recognised that God can accomplish his purposes. He admitted that he had spoken about things beyond his understanding.
42:4–6|dawn|job,altar|A change of heart|Job had heard of God before, but now he had encountered him. He responded with humility.

42:7–9|hill|job,friend,altar|The friends corrected|God told Job's three friends that they had not spoken rightly about him as Job had. Job prayed for them.
42:10–11|tent|job,wife,table|Family and friends|After Job prayed, his circumstances began to change. Relatives and friends came to comfort him and share food.
42:12–15|pasture|job,flock,family|Life renewed|Job received large herds again and had more children. His daughters received an inheritance alongside their brothers.
42:16–17|dawn|job,family,tent|A long life|Job lived to see several more generations. His story does not explain every tragedy, but shows that faith can include honest grief and difficult questions.
`);
export const isaiah=parse('Isaiah',`
1:1–4|city|isaiah,gate,workers|A city in need|Isaiah received messages about Judah and Jerusalem. He warned that God's people had turned away from him.
1:10–15|city|isaiah,priest,altar|Empty worship|The people brought offerings and observed festivals, but Isaiah warned that worship meant little if their behaviour was unjust.
1:16–17|city|isaiah,worker,child|Do what is right|Isaiah called the people to stop doing wrong, seek justice and defend those who were vulnerable.
1:18–20|city|isaiah,workers,gate|A second chance|God invited the people to turn back. Isaiah described forgiveness with the picture of stains becoming white as snow.

6:1–2|palace|isaiah,throne,angel|The vision|In the year King Uzziah died, Isaiah saw a vision of the Lord on a high throne, with heavenly beings nearby.
6:3–4|palace|throne,angel,smoke|Holy|The heavenly beings praised God's holiness. The doorway shook, and the place filled with smoke.
6:5–7|palace|isaiah,angel,altar|Isaiah cleansed|Isaiah realised his own wrongdoing. In the vision a heavenly being touched his lips with a coal from the altar, and his guilt was taken away.
6:8–13|palace|isaiah,throne,lantern|Ready to go|When God asked whom he should send, Isaiah offered to go. His message would not be easy for the people to hear.

5:1–2|pasture|worker,grapes,oak|A careful gardener|Isaiah sang about a vineyard planted with good vines. Its owner cleared stones, built a watchtower and prepared a winepress.
5:2–4|pasture|grapes,worker,stone|Disappointing fruit|The owner expected good grapes, but the vineyard produced bad fruit. He asked what more he could have done.
5:5–6|dry|oak,stone,grapes|The neglected vineyard|The owner said he would remove its protection. Thorny plants would grow, and it would become neglected.
5:7|city|isaiah,workers,gate|What the song means|Isaiah explained that the vineyard represented God's people. God had looked for justice, but instead found violence and suffering.

7:1–2|city|ahaz,messenger,gate|A frightened king|Judah faced threats from the kings of Aram and Israel. King Ahaz and his people were deeply afraid.
7:3–9|city|isaiah,ahaz,child|A message for Ahaz|God sent Isaiah and his son to meet Ahaz. Isaiah told him to remain calm and not fear the threatening kings.
7:10–13|palace|ahaz,isaiah,throne|The offered sign|God invited Ahaz to ask for a sign. Ahaz refused, and Isaiah challenged the king's response.
7:14–16|city|isaiah,baby,door|Immanuel|Isaiah spoke of a child called Immanuel, meaning God with us. Christians later connect this passage with the birth of Jesus.

36:1–2|city|gate,messenger,workers|Assyria approaches|During Hezekiah's reign, the Assyrian king Sennacherib attacked Judah's fortified towns and sent an official to Jerusalem.
36:3–10|city|messenger,workers,gate|A threatening speech|The Assyrian official questioned Judah's trust in God and warned Jerusalem not to resist.
36:11–20|city|messenger,gate,hezekiah|Do not listen|The official spoke loudly so people on the wall would hear. He tried to persuade them that their king could not save them.
36:21–22|palace|hezekiah,messenger,robe|Bad news|The people remained silent, as Hezekiah had instructed. His officials returned to him with their clothes torn in distress.

37:1–4|city|hezekiah,priest,isaiah|Hezekiah seeks help|Hezekiah put on mourning clothes and went to the temple. He sent messengers to ask Isaiah for prayer and advice.
37:5–7|city|isaiah,messenger,gate|Isaiah's reassurance|Isaiah told the messengers not to be afraid of the Assyrian threats. God would deal with the invading king.
37:14–20|palace|hezekiah,scroll,altar|Prayer|Hezekiah received a threatening letter. He spread it before the Lord in the temple and asked God to deliver Jerusalem.
37:21–38|dawn|hezekiah,isaiah,gate|Jerusalem spared|Isaiah brought God's answer. The account says the Assyrian army suffered a terrible loss, and Sennacherib returned home.

40:1–2|city|isaiah,gate,workers|Comfort|The prophet's message offers comfort to Jerusalem. Its people are told that their time of hard service will end.
40:3–5|hill|isaiah,staff,stone|Prepare the way|The passage pictures a road being prepared through the wilderness, where God's glory will be revealed.
40:6–11|pasture|isaiah,flock,herder|The gentle shepherd|Human life is compared to grass that fades, while God's word endures. God is pictured as a shepherd who cares gently for his flock.
40:28–31|mountain|isaiah,oak,workers|Renewed strength|Isaiah reminds people that God does not grow weary. Those who hope in him can find renewed strength.

42:1–4|city|servant,workers,child|The servant|Isaiah describes God's servant carrying justice to the nations with gentleness rather than crushing the weak.
49:5–6|hill|servant,lantern,workers|A light for nations|The servant's mission includes bringing Israel back and carrying God's salvation beyond Israel to other nations.
52:13–53:6|dusk|servant,workers,stone|Suffering|Isaiah describes a servant who is rejected and suffers for others. Christians understand this passage as pointing to Jesus.
53:7–12|dawn|servant,oak,stone|Hope after suffering|The poem describes the servant's suffering and eventual vindication. It offers hope that wrongdoing and suffering do not have the final word.

65:17–19|dawn|isaiah,gate,oak|A new creation|Isaiah describes God making new heavens and a new earth, with Jerusalem becoming a place of joy.
65:20–23|pasture|family,tent,grapes|Living securely|The passage pictures people building houses, planting vineyards and enjoying their work, instead of losing it to others.
65:24–25|pasture|flock,oak,family|Peace|Isaiah uses the picture of wolves and lambs feeding together to describe a future where harm no longer rules.
66:22–23|dawn|isaiah,workers,altar|Hope continues|The book closes with a vision of God's enduring new creation and people coming to worship him.
`);
export const jeremiah=parse('Jeremiah',`
1:1–3|city|jeremiah,gate,workers|A young prophet|Jeremiah belonged to a priestly family near Jerusalem. God's message came to him during a troubled time in Judah.
1:4–6|hill|jeremiah,oak|The call|God told Jeremiah he had known him before his birth and appointed him as a prophet. Jeremiah worried that he was too young to speak.
1:7–8|hill|jeremiah,staff|Do not fear|God told Jeremiah not to let his youth stop him. He would go where God sent him and speak what he was given.
1:9–10|dawn|jeremiah,lantern,oak|Words entrusted|God symbolically touched Jeremiah's mouth and gave him a message involving judgment, rebuilding and hope.

1:11–12|pasture|jeremiah,almond|The almond branch|God asked Jeremiah what he saw. Jeremiah saw an almond branch, and God used it as a sign of watching over his word.
1:13–16|dusk|jeremiah,jar,smoke|The boiling pot|Jeremiah next saw a boiling pot tilting from the north. God explained that disaster would come upon Judah because of its wrongdoing.
1:17–18|city|jeremiah,gate,workers|Stand firm|God told Jeremiah to prepare himself to speak the difficult message and not let powerful people frighten him.
1:19|city|jeremiah,gate,lantern|Not alone|People would oppose Jeremiah, but God promised to stay with him and rescue him.

7:1–3|city|jeremiah,gate,priest|At the temple gate|God told Jeremiah to stand at the temple entrance and speak to the people coming to worship.
7:4–7|city|jeremiah,workers,child|More than a building|Jeremiah warned them not to rely on the temple while treating others unjustly. They were to change their ways.
7:8–11|city|jeremiah,altar,workers|A false refuge|People were doing wrong and then standing in the temple as though it made them safe. Jeremiah challenged this behaviour.
7:12–15|city|jeremiah,gate,stone|Remember Shiloh|Jeremiah reminded them what happened to Shiloh, an earlier place of worship. Jerusalem was not protected from the consequences of injustice.

36:1–4|tent|jeremiah,baruch,scroll|A message written|God instructed Jeremiah to write down his messages. Baruch wrote them on a scroll as Jeremiah dictated.
36:5–10|city|baruch,scroll,gate|Public reading|Because Jeremiah could not go to the temple, Baruch read the scroll to the worshippers on a day of fasting.
36:11–26|palace|jehoiakim,scroll,lantern|The king burns the scroll|Officials brought the scroll to King Jehoiakim. As it was read, he cut pieces off and threw them into the fire.
36:27–32|tent|jeremiah,baruch,scroll|Written again|God told Jeremiah to make another scroll. Baruch wrote the words again, and more messages were added.

18:1–3|city|jeremiah,potter,jar|Watching a potter|God sent Jeremiah to a potter's house. Jeremiah watched the potter working at his wheel.
18:4|city|potter,jar,jeremiah|Reshaping clay|The pot the man was making became spoiled in his hands. Instead of discarding the clay, he shaped it into another vessel.
18:5–10|city|jeremiah,potter,jar|God's message|God used the clay as a picture of his relationship with nations. Their choices could change what happened to them.
18:11–12|city|jeremiah,workers,gate|A call to change|Jeremiah urged Judah to turn away from wrongdoing. The people stubbornly insisted on following their own plans.

27:1–7|city|jeremiah,yoke,gate|A wooden yoke|God told Jeremiah to wear a yoke as a sign. It represented the nations coming under the rule of Babylon.
27:8–15|palace|jeremiah,zedekiah,yoke|A difficult warning|Jeremiah warned King Zedekiah that resisting Babylon would bring disaster. He challenged prophets who promised quick freedom.
28:1–4,10–11|city|hananiah,jeremiah,brokenyoke|A broken yoke|Hananiah claimed Babylon's power would end within two years. He broke Jeremiah's wooden yoke as a dramatic sign.
28:12–17|city|jeremiah,yoke,gate|The warning stands|Jeremiah brought another message: a wooden yoke had been replaced by an iron one. Hananiah's promises were not from God.

38:1–6|city|jeremiah,well,gate|Thrown into a cistern|Officials objected to Jeremiah's message and lowered him into a muddy cistern, where he began to sink.
38:7–9|palace|ebed,zedekiah,gate|Speaking up|Ebed-Melek heard what happened. He told the king the officials had acted wrongly and Jeremiah could die there.
38:10–13|city|ebed,jeremiah,rope|A rescue|The king gave permission to rescue Jeremiah. Ebed-Melek used ropes and old cloths to lift him safely out of the cistern.
38:14–28|city|jeremiah,zedekiah,gate|A private meeting|Zedekiah asked Jeremiah for advice in secret. Jeremiah told him to surrender to Babylon, but the king was afraid.

32:1–5|city|jeremiah,door,gate|A city under siege|Babylon's forces besieged Jerusalem. Jeremiah was held in the court of the guard because of his predictions.
32:6–9|city|jeremiah,worker,scroll|Buying a field|Jeremiah's cousin Hanamel asked him to buy a family field. Jeremiah paid the silver for the land.
32:10–15|city|jeremiah,baruch,jar|Preserving the deed|Jeremiah gave Baruch the written deeds and told him to store them in a clay jar, so they would last a long time.
32:16–27,42–44|hill|jeremiah,scroll,oak|Hope for the future|Buying land during a siege was a sign of hope. God promised that people would again buy fields and houses in the land.

39:1–4|city|gate,workers,zedekiah|Jerusalem falls|After a long siege the Babylonian army broke through Jerusalem's walls. Zedekiah attempted to flee with his soldiers.
39:5–8|city|zedekiah,gate,smoke|The consequences|Zedekiah was captured and suffered terrible punishment. The Babylonians burned the king's palace and many houses.
39:9–10|dry|workers,cart,gate|Taken into exile|Many survivors were carried away to Babylon. Some of the poorest people remained in Judah and received land.
39:11–18|city|jeremiah,ebed,gate|Two lives protected|Jeremiah was released under Babylonian orders. God also promised protection to Ebed-Melek, who had trusted him.

31:15–17|dusk|jeremiah,family,gate|Grief and hope|Jeremiah pictures Rachel weeping for her children. The message also promises hope that the exiles will return.
31:31–34|hill|jeremiah,scroll,workers|A new covenant|God promised a new covenant with Israel and Judah. His teaching would be written on their hearts, and he would forgive their wrongdoing.
33:6–9|city|jeremiah,workers,gate|A restored city|Jeremiah spoke of healing, peace and forgiveness for Jerusalem. Ruined places would again know joy.
33:10–16|dawn|jeremiah,workers,oak|A hopeful ending|The prophet pictured celebration returning to the land and a righteous ruler from David's family. The story ends with hope beyond the disaster.
`);
export const esther=parse('Esther',`
1:1–4|palace|xerxes,throne,workers|A wealthy king|King Xerxes ruled a vast Persian empire. He held a long celebration displaying his wealth and power.
1:5–9|palace|xerxes,table,vashti|The royal banquet|Afterwards the king gave a seven-day banquet for people in Susa. Queen Vashti held a banquet for the women.
1:10–12|palace|xerxes,vashti,messenger|Vashti refuses|The king sent for Queen Vashti to show her beauty to his guests. She refused to come, and he became angry.
1:13–22|palace|xerxes,throne,scroll|A new decree|The king consulted his advisers. They recommended removing Vashti as queen, and a royal decree was sent across the empire.

2:1–4|palace|xerxes,workers,throne|A search|The king's attendants suggested gathering young women to the palace so he could choose a new queen.
2:5–9|city|esther,mordecai,gate|Esther in Susa|Esther was a young Jewish woman who had been raised by her cousin Mordecai after her parents died. She was taken to the palace.
2:10–15|palace|esther,robe,door|A hidden identity|Mordecai advised Esther not to reveal her Jewish identity. Esther gained the favour of those caring for her.
2:16–18|palace|esther,xerxes,throne|A new queen|The king favoured Esther and set the royal crown on her head. He held a banquet in her honour.

2:19–21|city|mordecai,gate,workers|At the king's gate|Mordecai was sitting at the king's gate when he learned that two royal guards were plotting against the king.
2:22|palace|mordecai,esther,scroll|A warning|Mordecai told Queen Esther. She passed the warning to the king and gave Mordecai credit for discovering it.
2:23|palace|xerxes,messenger,scroll|The plot investigated|The king investigated the report and found it was true. The two men were punished.
2:23|palace|worker,scroll,lantern|An important record|Mordecai's service was written in the royal record. This small detail would become important later.

3:1–4|city|haman,mordecai,gate|An offended official|The king promoted Haman to a high position. Others bowed to him, but Mordecai refused.
3:5–7|palace|haman,scroll,lantern|A terrible plan|Haman became furious. Rather than targeting Mordecai alone, he planned to destroy all Jewish people in the empire and cast lots to choose a day.
3:8–11|palace|haman,xerxes,scroll|The king agrees|Haman falsely portrayed the Jews as a danger to the king. Xerxes gave him authority to write a decree.
3:12–15|city|messenger,scroll,gate|The decree spreads|Letters were sent throughout the empire ordering the destruction of the Jewish people on the appointed day. Susa was bewildered and distressed.

4:1–4|city|mordecai,robe,gate|Mordecai mourns|When Mordecai heard the decree, he tore his clothes and mourned. Esther heard about his distress.
4:5–9|palace|esther,messenger,scroll|Esther learns the truth|Esther sent a messenger to Mordecai. He explained what Haman had done and asked Esther to plead with the king for her people.
4:10–14|palace|esther,xerxes,throne|A risky request|Esther explained that approaching the king without invitation could cost her life. Mordecai urged her to consider whether she had become queen for this very moment.
4:15–17|palace|esther,workers,lantern|A brave decision|Esther asked the Jews of Susa to fast for three days. She and her attendants would fast too, then she would approach the king.

5:1–2|palace|esther,xerxes,throne|Esther enters|Esther approached the king in her royal robes. He welcomed her and extended his golden sceptre, so she was safe.
5:3–4|palace|esther,xerxes,table|An invitation|The king asked what Esther wanted. She invited him and Haman to a banquet she had prepared.
5:5–8|palace|esther,haman,xerxes,table|The first banquet|At the banquet the king again asked for Esther's request. She invited them both to another banquet the next day.
5:9–14|city|haman,mordecai,gate|Haman's anger|Haman left pleased by the invitation. But seeing Mordecai still refusing to bow made him angry, and he prepared a plan to have Mordecai killed.

6:1–3|night|xerxes,scroll,lantern|A sleepless king|That night the king could not sleep. He asked for the royal records to be read and discovered that Mordecai had not been rewarded for saving him.
6:4–6|palace|xerxes,haman,throne|A question for Haman|Haman arrived intending to ask for Mordecai's death. Before he could speak, the king asked how to honour a person who had pleased him.
6:7–10|palace|haman,xerxes,robe|Unexpected instructions|Haman thought the honour was for himself and suggested royal clothing and a public procession. The king ordered him to carry it out for Mordecai.
6:11–14|city|mordecai,haman,robe|Mordecai honoured|Haman had to lead Mordecai through the city in royal clothing. Humiliated, he returned home before being summoned to Esther's second banquet.

7:1–3|palace|esther,xerxes,haman,table|Esther's request|At the second banquet the king asked again what Esther wanted. She pleaded for her life and the lives of her people.
7:4–6|palace|esther,haman,xerxes|Revealing the enemy|Esther explained that her people had been marked for destruction. When the king asked who was responsible, she identified Haman.
7:7–10|palace|xerxes,haman,door|Haman's downfall|The king became furious. Haman's plot against Mordecai was exposed, and Haman was executed on the very structure he had prepared for Mordecai.
8:1–2|palace|esther,mordecai,xerxes|A new responsibility|The king gave Esther Haman's estate and entrusted Mordecai with the royal signet ring. Esther put Mordecai in charge of the estate.

8:3–6|palace|esther,xerxes,scroll|Still in danger|Esther pleaded again. Although Haman was gone, the earlier royal decree still threatened her people.
8:7–10|palace|mordecai,esther,scroll|A new decree|The king allowed Esther and Mordecai to write another decree in his name and seal it with his ring.
8:11–14|city|messenger,scroll,donkey|The right to defend|The new decree allowed the Jewish people to gather and defend themselves from attackers on the appointed day. Messengers carried it throughout the empire.
8:15–17|city|mordecai,workers,robe|Hope returns|Mordecai appeared in royal clothing. The Jews celebrated the good news with joy, feasting and a holiday.

9:1–5|city|workers,gate,mordecai|The appointed day|On the day planned for their destruction, the Jewish people defended themselves and overcame those who sought to harm them.
9:16–19|city|workers,table,gate|Relief and rest|After the danger passed, the Jews rested and celebrated with meals and gifts of food.
9:20–28|city|mordecai,scroll,table|The festival of Purim|Mordecai wrote letters establishing an annual celebration called Purim, named after the lots Haman had cast. People were to exchange food and give gifts to the poor.
9:29–32; 10:1–3|palace|esther,mordecai,scroll|Remembering courage|Esther and Mordecai confirmed the festival. Mordecai continued working for his people's welfare, and Purim remembers their rescue.
`);
export const nehemiah=parse('Nehemiah',`
1:1–3|palace|nehemiah,messenger,gate|Bad news|Nehemiah lived in Susa and served the Persian king. Visitors told him that Jerusalem's people were in trouble and its walls and gates were ruined.
1:4|dusk|nehemiah,lantern,stone|Nehemiah grieves|Nehemiah sat down and wept. For several days he mourned, fasted and prayed.
1:5–10|palace|nehemiah,scroll,lantern|Confession and hope|He confessed the wrongdoing of Israel and remembered God's promise to gather those who returned to him.
1:11|palace|nehemiah,throne,cup|A prayer for help|Nehemiah asked God to give him success when he spoke to the king. He served as the king's cupbearer.

2:1–2|palace|nehemiah,artaxerxes,cup|Before the king|Months later, King Artaxerxes noticed Nehemiah looked sad. Nehemiah was frightened when the king asked what troubled him.
2:3–5|palace|nehemiah,artaxerxes,throne|A bold request|Nehemiah explained that his ancestors' city lay ruined. He prayed silently and asked permission to rebuild it.
2:6–8|palace|nehemiah,artaxerxes,scroll|Permission and supplies|The king agreed to let Nehemiah go and granted letters for safe travel and timber for the work.
2:9–10|dry|nehemiah,donkey,cart|Travelling to Judah|Nehemiah travelled with the king's letters. Sanballat and Tobiah were displeased that someone had come to help Israel.

2:11–12|night|nehemiah,donkey,gate|A quiet arrival|Nehemiah arrived in Jerusalem and waited three days. At night he set out with a few men without telling anyone his plans.
2:13|night|nehemiah,gate,stone|Inspecting the damage|He went out through the Valley Gate and examined the broken walls and burned gates.
2:14–15|night|nehemiah,donkey,stone|Blocked by rubble|At one place the rubble was too thick for his animal to pass. He continued inspecting the walls before returning.
2:16|dawn|nehemiah,gate,workers|Keeping the plan private|The city's officials did not yet know where Nehemiah had been or what he intended to do. He had first gathered the facts.

2:17–18|city|nehemiah,workers,gate|Rise and rebuild|Nehemiah showed the people the city's trouble and explained how God and the king had helped him. They agreed to rebuild.
2:19–20|city|sanballat,tobiah,nehemiah|Opposition|Sanballat and Tobiah mocked the workers and accused them of rebellion. Nehemiah replied that God would help them succeed.
3:1–5|city|priest,workers,brick|Work begins|Priests and other groups began repairing sections of the wall and its gates.
3:6–32|city|workers,nehemiah,brick|Everyone has a part|Families, craftspeople and other residents took responsibility for different stretches of wall. Together they made progress.

4:1–5|city|sanballat,workers,brick|Mockery|Sanballat and Tobiah mocked Jerusalem's wall builders. Nehemiah prayed rather than abandoning the work.
4:6–9|city|nehemiah,workers,gate|Working together|The wall rose to half its height because the people worked wholeheartedly. Their opponents became angry and plotted to attack, so the builders prayed and posted guards.
4:10–15|city|nehemiah,workers,stone|Strength renewed|The workers became tired, and threatening reports frightened them. Nehemiah organised protection and encouraged the people not to fear.
4:16–23|city|workers,brick,nehemiah|Work and watch|The builders continued while others guarded them. A trumpet signal would call people together if danger appeared.

5:1–5|city|family,nehemiah,grain|An outcry|Poor families complained that they had borrowed money and lost their land. Some of their children had been forced into service because of debt.
5:6–8|city|nehemiah,workers,table|Unfair treatment|Nehemiah was angry when he heard this. He confronted the wealthy leaders about their unfair treatment of their own people.
5:9–12|city|nehemiah,workers,scroll|Making things right|He urged the leaders to return fields, houses and money taken from the poor. They promised to do so.
5:14–19|city|nehemiah,workers,table|A different kind of leader|As governor, Nehemiah did not demand the usual food allowance from the people. He described serving without adding to their burdens.

6:1–4|city|sanballat,messenger,nehemiah|A suspicious invitation|When the wall was nearly complete, Sanballat and Geshem repeatedly invited Nehemiah to meet outside Jerusalem.
6:5–9|city|nehemiah,scroll,gate|A false rumour|An open letter accused Nehemiah of planning rebellion. He denied the claims and prayed for strength to finish the work.
6:10–13|city|nehemiah,worker,door|A trap|A man advised Nehemiah to hide in the temple. Nehemiah realised he had been hired to frighten him into doing wrong.
6:14|city|nehemiah,lantern,gate|Staying focused|Nehemiah asked God to remember the people who were trying to intimidate him. He continued with the rebuilding.

6:15–16|city|nehemiah,workers,gate|Wall completed|The wall was completed after fifty-two days. The surrounding nations recognised that the work had been accomplished with God's help.
7:1–3|city|nehemiah,workers,gate|Gates and guards|Nehemiah appointed gatekeepers, singers and Levites. He gave instructions for opening and guarding the city gates.
7:4–5|city|nehemiah,scroll,gate|A city still growing|The city was large but had few residents. Nehemiah gathered people and began checking family records.
7:66–73|city|workers,cart,grain|People and gifts|The record lists returning families and gifts for the work. People settled into their towns.

8:1–3|city|ezra,scroll,workers|The book is read|The people gathered in a square and asked Ezra to bring the book of the law. He read it aloud from morning until midday.
8:4–8|city|ezra,scroll,workers|Understanding the words|Ezra stood on a platform while assistants helped explain the reading. The people listened carefully and understood what was read.
8:9–12|city|nehemiah,ezra,table|Celebrate together|The people wept, but their leaders told them this was a holy day of joy. They shared food with those who had nothing prepared.
8:13–18|city|workers,tent,oak|The festival|The people discovered instructions for celebrating the Festival of Booths. They built shelters, celebrated and listened to the law throughout the festival.

13:1–3,10–13|city|nehemiah,scroll,priest|Returning to the law|The people again heard the law. Nehemiah found that the Levites had not received their allotted supplies and arranged for them to be supported.
13:4–9|city|nehemiah,tobiah,door|The temple storeroom|Nehemiah discovered that a temple room had been given to Tobiah. He removed Tobiah's belongings and restored the room to its intended use.
13:15–22|city|nehemiah,gate,cart|A day of rest|Nehemiah saw merchants trading on the Sabbath. He ordered the city gates closed during that day to protect the community's rest.
13:23–31|city|nehemiah,workers,scroll|Remaining faithful|Nehemiah continued making reforms to protect the community's commitments and temple service. His account ends with a prayer asking God to remember him.
`);
