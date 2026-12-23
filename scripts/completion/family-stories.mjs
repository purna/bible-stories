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
