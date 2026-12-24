// Original age-appropriate paraphrases of Daniel 4, 7–12.
// Source review: https://www.biblegateway.com/passage/?search=Daniel+4%3B7-12&version=KJV
// Each row: verse range, speaker, text, atmosphere, subjects, SFX key.
export const danielExpansion=[
 {id:'proud_king',name:'The Proud King',number:4,reign:'nebuchadnezzar',mode:'sequence',mechanic:'keep-balance',gameTitle:'The Tree and the King',gamePages:[0,1,3,5],pages:[
 ['4:4–9','narrator','Nebuchadnezzar was enjoying life in his palace when a frightening dream troubled him. His advisers could not explain it, so he asked Daniel for help.','palace','nebu,daniel,throne','crowd'],
 ['4:10–12','narrator','In his dream the king saw a huge tree that reached towards the sky. Birds rested in its branches, animals sheltered below, and it supplied food for many.','garden','oak,flock,birds','wind'],
 ['4:13–18','narrator','A messenger from heaven ordered the tree to be cut down, but its roots and stump were to remain. The dream spoke of seven periods of time.','dusk','dreamstump,angel,nebu','vision'],
 ['4:19–27','daniel','The tree represents you, Your Majesty. You will lose your place for a time until you recognise that God rules over kingdoms. Turn away from wrongdoing and show kindness to people in need.','palace','daniel,nebu,scroll','cloth'],
 ['4:28–33','narrator','A year passed. The king proudly credited himself for Babylon’s greatness. His rule was taken away, and he lived outside among the animals, eating grass like an ox.','pasture','nebu,flock,dreamstump','wind'],
 ['4:34–37','narrator','When the appointed time ended, Nebuchadnezzar looked towards heaven and regained his understanding. His kingdom was restored, and he praised God, recognising that pride can bring even a powerful king low.','dawn','nebu,throne,oak','bell']
 ]},
 {id:'four_beasts',name:'Four Beasts',number:7,reign:'belshazzar',mode:'memory',mechanic:'match-it-up',gameTitle:'Match the Vision Symbols',gamePages:[1,2,3,4],pages:[
 ['7:1–3','narrator','The book now returns to a dream Daniel had earlier, in Belshazzar’s first year as king. Four winds stirred a great sea, and four strange creatures rose from the waves. These were symbols in a vision.','storm','daniel,water,scroll','sea'],
 ['7:4','narrator','The first creature resembled a lion with eagle-like wings. Its wings were removed, and it was given a human heart and made to stand upright.','sea','visionlion,water','vision'],
 ['7:5','narrator','The second resembled a bear. It was raised on one side and held three ribs between its teeth. Daniel was seeing a picture of power, not an ordinary animal.','sea','visionbear,water','vision'],
 ['7:6','narrator','A third creature looked like a leopard, with four wings and four heads. It was given authority.','sea','visionleopard,water','vision'],
 ['7:7–8','narrator','The fourth was different, with iron teeth and ten horns. Another small horn appeared and spoke proudly. Its appearance frightened Daniel.','night','visionfourth,water','vision'],
 ['7:9–14','narrator','Then Daniel saw a heavenly court. God, described as the Ancient of Days, sat in judgement. Someone like a son of man came with the clouds and received a kingdom that would not end.','stars','visionthrone,cloudpillar,scroll','bell'],
 ['7:15–18','narrator','Daniel asked what the four creatures meant. He was told they represented four kings, but the holy people of the Most High would receive the kingdom.','night','daniel,angel,scroll','cloth'],
 ['7:19–28','narrator','Daniel learned that proud powers would oppose God’s people for a time, but their rule would end. God’s kingdom would last. Daniel was deeply troubled and kept the vision in mind.','dawn','daniel,scroll,visionthrone','wind']
 ]},
 {id:'ram_and_goat',name:'The Ram and Goat',number:8,reign:'belshazzar',mode:'crossing',mechanic:'watch-and-move',gameTitle:'Follow the Vision by the Canal',gamePages:[0,1,4],pages:[
 ['8:1–2','narrator','Two years after the first vision, in Belshazzar’s third year, Daniel had another. He saw himself at Susa in the land of Elam, beside the Ulai canal.','river','daniel,riverprop,gate','water'],
 ['8:3–4','narrator','A ram with two horns stood near the canal. One horn grew higher than the other. The ram moved west, north and south, becoming very powerful.','river','visionram,riverprop','vision'],
 ['8:5–8','narrator','A goat with a great horn rushed from the west and overcame the ram. Then the goat’s great horn broke, and four horns took its place.','plain','visiongoat,visionram,fourhorns','vision'],
 ['8:9–14','narrator','Another horn grew powerful and challenged what was holy. Daniel heard that the sanctuary would suffer for a time, but would be restored.','night','fourhorns,altar,gate','vision'],
 ['8:15–22','narrator','Gabriel explained part of the vision. The ram represented the kings of Media and Persia, and the goat stood for Greece. The large horn represented its first king, and four kingdoms would follow.','river','daniel,angel,visionram,visiongoat','bell'],
 ['8:23–27','narrator','The troubling vision also spoke about a deceitful ruler whose power would come to an end. Daniel was exhausted and ill for several days. He recovered and returned to his work, still puzzled by what he had seen.','dawn','daniel,scroll,gate','wind']
 ]},
 {id:'seventy_weeks',name:'Seventy Weeks',number:9,reign:'darius',mode:'sequence',mechanic:'order',gameTitle:'Prayer, Confession and Hope',gamePages:[0,1,3,4],pages:[
 ['9:1–3','narrator','In Darius’s first year, Daniel read the prophet Jeremiah’s message about Jerusalem’s seventy years of ruin. He turned to God in prayer.','interior','daniel,scroll,prayerwindow','cloth'],
 ['9:4–10','daniel','Lord, you are faithful to your promises. We have done wrong and ignored your messengers. We need your forgiveness.','interior','daniel,scroll,prayerwindow','cloth'],
 ['9:11–16','narrator','Daniel acknowledged that his people had turned from God’s instructions. He asked God to turn away his anger from Jerusalem, the holy city.','dusk','daniel,city,scroll','wind'],
 ['9:17–19','daniel','Please listen to our prayer and have mercy on your people. We ask because of your compassion, not because we have earned it.','interior','daniel,prayerwindow,scroll','cloth'],
 ['9:20–24','narrator','While Daniel was praying, Gabriel came to help him understand. The message described seventy sets of seven, a time appointed for God’s people and the holy city.','dawn','daniel,angel,scroll','vision'],
 ['9:25–27','narrator','The message spoke of rebuilding Jerusalem, an anointed one, trouble and a time of change. The passage is difficult, and readers understand its details in different ways. Daniel’s prayer reminds us to seek mercy and understanding.','city','gate,daniel,sealedscroll','bell']
 ]},
 {id:'final_vision',name:'Final Vision',number:10,reign:null,mode:'route',mechanic:'find-path',gameTitle:'The Riverbank Scroll',gamePages:[0,2,7],pages:[
 ['10:1–4','narrator','In the third year of Cyrus, king of Persia, Daniel received one last long message. After three weeks of mourning, he stood beside the great Tigris River.','river','daniel,riverprop,scroll','water'],
 ['10:5–9','narrator','Daniel saw a figure dressed in linen, bright like gold and lightning. His companions fled in fear, and Daniel fell weakly to the ground.','river','angel,cloudpillar,daniel','vision'],
 ['10:10–14','narrator','A hand helped Daniel to rise. The messenger told him not to be afraid: his prayers had been heard. The messenger spoke of opposition and of Michael coming to help.','dawn','daniel,angel,riverprop','bell'],
 ['10:15–21','narrator','Daniel found it difficult to speak. The messenger strengthened him and explained that the message concerned what would happen to his people in time to come.','river','daniel,angel,scroll','water'],
 ['11:1–20','narrator','The message described powerful kingdoms and changing rulers. It spoke of conflicts between kings of the north and south, and how their plans would affect other lands.','dusk','throne,gate,scroll','wind'],
 ['11:21–45','narrator','The message warned about a proud ruler, deceit and hardship for those who remained faithful. It also spoke of people who would stand firm and help others understand.','night','daniel,scroll,gate','vision'],
 ['12:1–3','narrator','Daniel heard that Michael would stand for his people in a time of great trouble. He was given hope that the dead would rise, and that the wise would shine like stars.','stars','daniel,cloudpillar,scroll','bell'],
 ['12:4–13','narrator','Daniel was told to seal the words for the future. He did not understand everything, but was told to go on his way, rest, and trust in the promise of his own future.','dawn','daniel,sealedscroll,riverprop','water']
 ]}
];
