// Optional on-device English reading for legacy story players; no network voice.
(() => {
 let current=null, speech=null, speechAudio=null, started=false;
 function stop(){const previous=speech;speech=null;const owner=speechAudio;speechAudio=null;if(previous)window.speechSynthesis?.cancel();owner?.setNarrationFocus?.(false);}
 function play(){
  stop();
  if(!started || !current?.audio.enabled || !current.line.readAloud || !window.speechSynthesis || !window.SpeechSynthesisUtterance || window.StoryRuntime?.isLocked())return;
  const voices=window.speechSynthesis.getVoices().filter(v=>v.localService&&/^en[-_]/i.test(v.lang));
  const voice=voices.find(v=>/^en[-_]GB$/i.test(v.lang))||voices[0];
  if(!voice)return;
  const text=(current.line.items||[current.line]).filter(i=>!i.sfx&&i.type!=='sfx').map(i=>i.text).filter(Boolean).join(' ');
  if(!text)return;
  const utterance=new SpeechSynthesisUtterance(text);utterance.voice=voice;utterance.rate=.88;
  speech=utterance;speechAudio=current.audio;speechAudio.setNarrationFocus?.(true);
  utterance.onend=utterance.onerror=()=>{if(speech===utterance){speech=null;const owner=speechAudio;speechAudio=null;owner?.setNarrationFocus?.(false);}};
  try{window.speechSynthesis.speak(utterance);}catch(_){stop();}
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('#startBtn')){started=true;play();}
  if(e.target.closest('#audioToggle')){if(!current?.audio.enabled)stop();else play();}
 });
 window.addEventListener('pagehide',stop);
 window.addEventListener('story:chapterchanging',stop);
 window.LegacyStoryNarration={page(line,audio){current={line,audio};play();},stop};
})();
