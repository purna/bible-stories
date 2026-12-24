/* Shared JSON comic player. Story artwork and optional games are configuration. */
(() => {
'use strict';
const config=window.STORY_PLAYER_CONFIG || {};
/* =========================================================================
   Shared interactive comic player (layered renderer)
   Stack per frame:
     1. SVG background  (assets/svg/actN_scene_<id>.svg) — parallax via mouse
     2. Three.js midground (assets/scenes/actN_<id>.js factory)
     3. SVG foreground  (assets/svg/fg_<id>.svg)
     4. Character SVG + speech/caption overlay
   Story data: loaded from data/manifest.json → data/actN_<id>.json
   ========================================================================= */

/* ── STATE ───────────────────────────────────── */
let STORY = [];
let actIdx = 0, lineIdx = 0, transitioning = false, choicePending = false, nextLineTimeout = null;
let use3D = true;
let threeCanvas = null;
let renderer = null, currentScene = null, camera = null;

const el         = s => document.querySelector(s);
const stage      = el('#stage');
const choicesBox = el('#choices');
const delayNote  = el('#delayNote');
const nextBtn    = el('#nextBtn');
const nextLineBtn= el('#nextLineBtn');
const portal     = el('#portal');
const bgGradient = el('#bgGradient');
const dotsBox    = el('#dots');
const audio = new AudioManager();

/* ── Character portraits ─────────────────────── */
const CHARACTER_KEYS = config.characters || {};
const charCache = {};
async function loadCharacter(key) {
  const stem = CHARACTER_KEYS[key];
  if (!stem) return '';
  if (charCache[stem]) return charCache[stem];
  if (window.AssetDownloadManager) {
    try {
      const text = await window.AssetDownloadManager.getSvg(`assets/characters/${stem}.svg`);
      charCache[stem] = text;
      return text;
    } catch {}
  }
  return '';
}

/* ── SVG scene/foreground cache ──────────────── */
const svgCache = {};
async function loadSvg(path) {
  if (svgCache[path]) return svgCache[path];
  if (window.AssetDownloadManager) {
    try {
      const text = await window.AssetDownloadManager.getSvg(path);
      svgCache[path] = text;
      return text;
    } catch {}
  }
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error();
    svgCache[path] = await res.text();
  } catch {
    svgCache[path] = svgCache['assets/svg/scene_placeholder.svg'] || '<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="600" fill="#1a0e08"/></svg>';
  }
  return svgCache[path];
}

/* ── Parallax ───────────────────────────────── */
function initParallax(svgEl, container) {
  const layers = Array.from(svgEl.querySelectorAll('[data-depth]'));
  let active = false;
  function setTransforms(px, py) {
    layers.forEach(layer => {
      const depth = parseFloat(layer.getAttribute('data-depth')) || 0;
      const tx = -px * depth * 18;
      const ty = -py * depth * 14;
      layer.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  }
  function onMouseMove(e) {
    const rect = container.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    active = true; setTransforms(px, py);
  }
  function onLeave() { setTransforms(0, 0); active = false; }
  container.addEventListener('mousemove', onMouseMove);
  container.addEventListener('mouseleave', onLeave);
}

/* ── Three.js scene loader ───────────────────── */
function initThree() {
  if (config.use3D === false || !window.THREE) { use3D = false; return; }
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.zIndex = '2';
    renderer.domElement.style.pointerEvents = 'none';
    threeCanvas = renderer.domElement;
  } catch (error) {
    use3D = false;
    if (window.StoryRuntime) window.StoryRuntime.showMessage?.('3D unavailable — falling back to SVG layers.', 'error');
  }
}
function loadScene3D(sceneKey) {
  if (!use3D || !window.SCENE_FACTORIES || !window.SCENE_FACTORIES[sceneKey]) return;
  const factory = window.SCENE_FACTORIES[sceneKey]();
  if (!factory) return;
  currentScene = factory;
  // Preserve the SVG background underneath the transparent 3D layer.
  if (factory.scene) factory.scene.background = null;
  camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
  const cfg = factory.cameraConfig || { distance: 60, height: 20 };
  camera.position.set(0, cfg.height || 20, cfg.distance || 60);
  camera.lookAt(0, 0, 0);
}
function resize3D() {
  if (!renderer || !camera) return;
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
function tick3D(time) {
  if (!use3D || !renderer || !currentScene) return;
  if (currentScene.animate) currentScene.animate(time / 1000);
  const cfg = currentScene.cameraConfig || { distance: 60, height: 20 };
  camera.position.x = Math.sin(time / 4000) * 5;
  camera.position.y = cfg.height || 20;
  camera.position.z = cfg.distance || 60;
  camera.lookAt(0, 0, 0);
  renderer.render(currentScene.scene, camera);
  requestAnimationFrame(tick3D);
}

function currentAct() { return STORY[actIdx]; }
window.__comic = { currentAct };

/* ── Principal panel asset selection ─────────── */
function sceneBeat(act) {
  if (lineIdx === 0) return { id: 'a', folder: 'a_establish' };
  if (lineIdx === act.lines.length - 1) return { id: 'c', folder: 'c_resolve' };
  return { id: 'b', folder: 'b_core_action' };
}
function sceneAssetPath(act, layer) {
  const beat = sceneBeat(act);
  const layerKey = layer === 'middle_ground' ? 'middleGround' : layer;
  const linked = act.lines[lineIdx]?.sceneLayers?.[layerKey] || act.sceneLayers?.[beat.folder]?.[layerKey];
  return linked || `assets/svg/${act.assetFolder}/${beat.folder}/${act.assetStem}_${beat.id}_${layer}.svg`;
}

/* ── Dot progress bar ───────────────────────── */
function buildDots() {
  dotsBox.innerHTML = '';
  currentAct().lines.forEach((_, i) => {
    const d = document.createElement('span');
    d.className = 'dot' + (i === lineIdx ? ' on' : '');
    dotsBox.appendChild(d);
  });
}

function populateChapterSelect() {
  const sel = el('#chapterSelect');
  sel.innerHTML = '';
  STORY.forEach((act, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = act.name;
    if (i === actIdx) opt.selected = true;
    sel.appendChild(opt);
  });
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function buildLineHTML(text, fx) {
  if (fx === 'shake') return `<span class="line-inner">${escapeHtml(text)}</span>`;
  return text.split(' ').map((word, i) => {
    const delays = { bounce: 60, type: 120, wave: 10, fade: 18 };
    const d = (delays[fx] || 18) * i;
    return `<span class="word" style="animation-delay:${d}ms">${escapeHtml(word)}</span> `;
  }).join('');
}

/* ── Choices ────────────────────────────────── */
function renderChoices(data) {
  choicesBox.innerHTML = '';
  delayNote.classList.remove('show');
  delayNote.textContent = '';
  if (data.choices && !choicePending) {
    choicePending = true;
    choicesBox.classList.add('show');
    data.choices.forEach(c => {
      const b = document.createElement('button');
      b.className = 'choiceBtn';
      b.textContent = c.label;
      b.onclick = () => {
        choicesBox.classList.remove('show');
        choicesBox.replaceChildren();
        delayNote.closest('.content-overlay')?.classList.add('choice-answered');
        delayNote.className = 'show';
        delayNote.textContent = c.note;
        choicePending = false;
        updateNextBtn();
      };
      choicesBox.appendChild(b);
    });
  } else {
    choicesBox.classList.remove('show');
  }
}

/* ── Next button state ──────────────────────── */
function updateNextBtn() {
  if (window.StoryRuntime) StoryRuntime.setMode(choicePending ? 'choice' : 'reading');
  const atEnd    = lineIdx === currentAct().lines.length - 1 && !choicePending;
  const notAtEnd = lineIdx <  currentAct().lines.length - 1 && !choicePending;
  const pal = `palette-act-${actIdx + 1}`;
  nextBtn.className = pal;
  nextBtn.classList.toggle('show', atEnd);
  nextBtn.textContent = (config.onChapterEnd || currentAct().completionGame) ? 'Chapter game →' : (actIdx === STORY.length - 1 ? 'Finish story →' : 'Next Chapter ↴');
  nextBtn.classList.toggle('finale', actIdx === STORY.length - 1);
  nextLineBtn.className = pal;
  nextLineBtn.classList.toggle('show', notAtEnd);
  nextLineBtn.textContent = 'Next →';
}

/* ── Atmosphere layers ──────────────────────── */
function applyAtmosphere(act) {
  const id = act.id;
  const particle = act.particle || 'dusk';
  el('#rainLayer')?.classList.toggle('active', !['babel','enoch','moses'].includes(config.id));
  el('#seaLayer')?.classList.toggle('active', false);
  el('#fireLayer')?.classList.toggle('active', id === 'threshing_floor');
  el('#thunderLayer')?.classList.toggle('active', false);
  const isDawn = id === 'gleaning' || id === 'boaz_notices' || id === 'at_the_gate' || id === 'redeemed' || id === 'obed';
  el('#ambientLayer')?.classList.toggle('active', isDawn);
  el('#ambientLayer')?.classList.toggle('land', id === 'your_people');
}

/* Optional on-device reading: never require a network voice or block navigation. */
let readingSpeech = null;
function stopReading() {
  const previous=readingSpeech;
  readingSpeech = null;
  if (previous) window.speechSynthesis?.cancel();
  audio.setNarrationFocus?.(false);
}
function readPage(line) {
  stopReading();
  if (!line?.readAloud || !audio.enabled || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  const voices = speechSynthesis.getVoices().filter(v => v.localService && /^en[-_]/i.test(v.lang));
  const voice = voices.find(v => /^en[-_]GB$/i.test(v.lang)) || voices[0];
  if (!voice) return; // No local voice: the visible story is always available.
  const text = (line.items || [line]).filter(i => !i.sfx && i.type !== 'sfx').map(i => i.text).filter(Boolean).join(' ');
  if (!text) return;
  const speech = new SpeechSynthesisUtterance(text);
  speech.voice = voice;
  speech.rate = 0.88;
  readingSpeech = speech;
  audio.setNarrationFocus?.(true);
  speech.onend = speech.onerror = () => { if (readingSpeech === speech) { readingSpeech = null; audio.setNarrationFocus?.(false); } };
  try { speechSynthesis.speak(speech); } catch (_) { stopReading(); }
}
el('#audioToggle')?.addEventListener('click', () => {
  if (!audio.enabled) stopReading();
  else if (!el('#startScreen') && !window.StoryRuntime?.isLocked()) readPage(currentAct()?.lines[lineIdx]);
});
window.addEventListener('pagehide', stopReading);

/* ── Main render (layered: SVG bg → 3D → SVG fg → overlay) ──── */
async function renderLine() {
  if (delayNote.parentNode) delayNote.parentNode.removeChild(delayNote);
  delayNote.className = '';
  delayNote.textContent = '';
  stage.innerHTML = '';
  if (nextLineTimeout) { clearTimeout(nextLineTimeout); nextLineTimeout = null; }

  const act = currentAct();
  const sceneKey = act.scene || act.id;
  const data = act.lines[lineIdx];
    if (Array.isArray(data.items) && data.items.length) {
        const primary = data.items.find(item => !item.sfx) || data.items[0];
        const firstSfx = data.items.find(item => item.sfx);
        data.speaker = primary.speaker || 'narrator'; data.text = primary.sfx ? '' : (primary.text || '');
        data.sceneAudioSfx = data.sceneAudioSfx ?? data.sfx;
        data.sfx = firstSfx ? firstSfx.text : '';
        data.fx = primary.entryFx || 'fade';
        data.delay = Math.min(...data.items.map(item => Number(item.delay) || 0));
        data.align = primary.align || 'center'; data.width = primary.width || '1/2'
    }

  stopReading();
  if (!data.readAloud || !el('#startScreen')) {
    audio.playLineSfx({ ...data, sfx: data.sceneAudioSfx ?? data.sfx });
    readPage(data);
  }
  audio.playAct(act);

  bgGradient.style.background = act.bg;
  document.body.className = `palette-act-${actIdx + 1}`;
  applyAtmosphere(act);
  config.onActRender?.({act,actIndex:actIdx});

  const frame = document.createElement('div');
  frame.className = `comic-frame popIn palette-act-${actIdx + 1}`;

  const graphicContainer = document.createElement('div');
  graphicContainer.id = 'graphicContainer';

  // Layer 1: SVG background (parallax)
  const svgLayer = document.createElement('div');
  svgLayer.id = 'svgLayer';
  svgLayer.classList.add('svg-behind');
  svgLayer.innerHTML = await loadSvg(sceneAssetPath(act, 'background'));
  graphicContainer.appendChild(svgLayer);
  const svgEl = svgLayer.querySelector('svg[data-parallax]');
  if (svgEl) {
    svgLayer.setAttribute('data-parallax', '');
    initParallax(svgEl, svgLayer);
  }

  // Layer 2: SVG middle ground; optional character staging sits between the setting and 3D.
  const middleLayer = document.createElement('div');
  middleLayer.id = 'midLayer';
  middleLayer.classList.add('svg-middle');
  middleLayer.innerHTML = await loadSvg(sceneAssetPath(act, 'middle_ground'));
  graphicContainer.appendChild(middleLayer);

  // Layer 3: 3D scene objects
  // Layer 3: 3D scene (Three.js)
  if (!data.sceneLayers && use3D && renderer && threeCanvas && window.SCENE_FACTORIES && window.SCENE_FACTORIES[sceneKey]) {
    graphicContainer.classList.add('canvas-mode');
    if (threeCanvas.parentNode) threeCanvas.parentNode.removeChild(threeCanvas);
    graphicContainer.appendChild(threeCanvas);
    loadScene3D(sceneKey);
    resize3D();
  }

  // Layer 3: SVG foreground
  const fgLayer = document.createElement('div');
  fgLayer.id = 'fgLayer';
  fgLayer.classList.add('svg-front');
  fgLayer.innerHTML = await loadSvg(sceneAssetPath(act, 'foreground'));
  graphicContainer.appendChild(fgLayer);

  frame.appendChild(graphicContainer);
  if(data.sceneLayers)graphicContainer.setAttribute("data-authored-panel","");
  config.onSceneMount?.({act,graphicContainer});

  setParticleMode(act.particle || 'dusk');

  const overlay = document.createElement('div');
  overlay.className = 'content-overlay';
  frame.appendChild(overlay);
  stage.appendChild(frame);
  overlay.appendChild(delayNote);

  const lineDelay = data.delay || 800;
    setTimeout(async () => {
    if (!data.sceneLayers && data.speaker && data.speaker !== 'narrator' && data.speaker !== 'god' && CHARACTER_KEYS[data.speaker]) {
      const charSvg = await loadCharacter(data.speaker);
      if (charSvg) {
        const charBox = document.createElement('div');
        charBox.className = 'char-container';
        if (data.align === 'right') charBox.classList.add('right');
        charBox.innerHTML = charSvg;
        if (frame.isConnected) frame.appendChild(charBox);
      }
    }
    if (data.sfx) {
      const sfxDiv = document.createElement('div');
      sfxDiv.className = 'sfx fx-bounce';
      sfxDiv.innerHTML = buildLineHTML(data.sfx, 'sfx');
      overlay.appendChild(sfxDiv);
    }
    if (data.text) {
      if (data.speaker === 'narrator' || data.speaker === 'god') {
        const width = data.width || '1/2';
        const widthStyle = `--bubble-width: ${width};`;
        const cap = document.createElement('div');
        cap.className = `caption fx-${data.fx} caption-${data.align || 'center'}`;
        cap.style.cssText = widthStyle;
        cap.innerHTML = buildLineHTML(data.text, data.fx);
        overlay.appendChild(cap);
      } else {
        const align = data.align || 'center';
        const width = data.width || '1/2';
        const widthStyle = `--bubble-width: ${width};`;
        const wrap = document.createElement('div');
        wrap.className = `bubble-wrap align-${align}`;
        wrap.style.cssText = widthStyle;
        const bub = document.createElement('div');
        bub.className = `bubble ${data.speaker} fx-${data.fx} bubble-${align}`;
        bub.innerHTML = buildLineHTML(data.text, data.fx);
        wrap.appendChild(bub);
        overlay.appendChild(wrap);
      }
    }
    if (data.cite) {
      const cite = document.createElement('div');
      cite.style.cssText = 'font-family:"Space Mono", "Space Mono Local",monospace;font-size:10px;color:rgba(255,255,255,.45);text-align:center;position:absolute;bottom:6px;left:0;right:0;z-index:5;';
      cite.textContent = '— ' + data.cite;
      frame.appendChild(cite);
      /* Tap the reference to load the verse text in place (bible-api.com, KJV).
         Falls back to the external Bible Gateway link when offline/unavailable. */
      cite.style.cursor = 'pointer';
      const versePanel = document.createElement('div');
      versePanel.style.cssText = 'position:absolute;left:50%;bottom:28px;transform:translateX(-50%);max-width:min(92%,640px);z-index:6;background:rgba(10,12,16,.88);color:#f0ead8;font-family:Georgia,"Times New Roman",serif;font-size:13px;line-height:1.55;padding:12px 16px;border-radius:10px;border:1px solid rgba(255,255,255,.18);box-shadow:0 6px 24px rgba(0,0,0,.45);display:none;text-align:center;';
      frame.appendChild(versePanel);
      let verseState = 'idle'; /* idle | loading | open | failed */
      const closeVerse = () => { versePanel.style.display = 'none'; verseState = 'idle'; };
      cite.addEventListener('click', () => {
        if (verseState === 'open') { closeVerse(); return; }
        if (verseState === 'loading' || !window.StoryVerseText) return;
        verseState = 'loading';
        versePanel.textContent = 'Loading ' + data.cite + '…';
        versePanel.style.display = 'block';
        let settled = false;
        window.StoryVerseText.fetch(data.cite, { timeoutMs: 6000 }).then(entry => {
          settled = true;
          if (!versePanel.isConnected) return;
          if (entry) {
            verseState = 'open';
            versePanel.textContent = '';
            const ref = document.createElement('strong');
            ref.textContent = entry.reference + ' (' + entry.translation + ')';
            ref.style.cssText = 'display:block;font-size:10px;font-family:"Space Mono",monospace;letter-spacing:.06em;color:rgba(240,234,216,.6);margin-bottom:6px;text-transform:uppercase;';
            versePanel.appendChild(ref);
            versePanel.appendChild(document.createTextNode(entry.text));
          } else {
            verseState = 'failed';
            versePanel.style.display = 'none';
            const link = document.createElement('a');
            link.href = 'https://www.biblegateway.com/passage/?search=' + encodeURIComponent(data.cite) + '&version=KJV';
            link.target = '_blank';
            link.rel = 'noopener';
            link.style.cssText = 'color:rgba(255,255,255,.6);text-decoration:underline;';
            link.textContent = 'Read ' + data.cite + ' on Bible Gateway ↗';
            cite.appendChild(document.createTextNode(' '));
            cite.appendChild(link);
          }
        });
        /* hard fallback if the fetch neither resolves nor rejects promptly */
        setTimeout(() => { if (!settled && verseState === 'loading') { verseState = 'failed'; versePanel.style.display = 'none'; } }, 9000);
      });
    }
    const wordEls = overlay.querySelectorAll('.word');
    const delays = { bounce: 60, sfx: 60, type: 120, wave: 10, fade: 18 };
    const step = delays[data.fx] || 18;
    const dur = (data.fx === 'bounce' || data.fx === 'sfx') ? 500 : (data.fx === 'type') ? 200 : 400;
    const totalMs = wordEls.length > 0 ? (wordEls.length - 1) * step + dur : 0;
    nextLineTimeout = setTimeout(() => updateNextBtn(), Math.max(totalMs, 900));
  }, lineDelay);

  buildDots();
  renderChoices(data);
}

/* ── Navigation ─────────────────────────────── */
async function goLine(delta) {
  if (transitioning) return;
  if (choicePending) return;
  delayNote.className = '';
  nextBtn.classList.remove('show');
  nextLineBtn.classList.remove('show');
  const nl = lineIdx + delta;
  if (nl < 0 || nl >= currentAct().lines.length) return;
  transitioning = true;
  stopReading();
  audio.stopSfx();
  const currentFrame = stage.querySelector('.comic-frame');
  if (currentFrame) {
    currentFrame.classList.replace('popIn', 'popOut');
    await new Promise(r => setTimeout(r, 350));
  }
  lineIdx = nl;
  transitioning = false;
  renderLine();
}
function fallTransition(mid) {
  return new Promise(resolve => {
    portal.className = 'falling';
    setTimeout(() => { mid(); portal.className = 'rising'; }, 750);
    setTimeout(() => { portal.className = ''; resolve(); }, 1450);
  });
}
function advanceChapterInStory() {
  if (transitioning) return;
  if(window.StoryProgress){StoryProgress.markChapter(actIdx,STORY.length);if(actIdx===STORY.length-1&&StoryProgress.allComplete(STORY.length)){StoryProgress.openMap();return;}}
  if (actIdx >= STORY.length - 1) {
    fallTransition(() => { actIdx = 0; lineIdx = 0; populateChapterSelect(); renderLine(); });
    return;
  }
  fallTransition(() => { actIdx++; lineIdx = 0; choicePending = false; populateChapterSelect(); renderLine(); });
}
function goNextChapter() {
  if (transitioning || choicePending || window.StoryRuntime?.isLocked()) return;
  stopReading();
  audio.stopSfx();
  if (config.onChapterEnd?.({act:currentAct(),actIndex:actIdx,continueStory:advanceChapterInStory})) return;
  if (window.StoryChapterGames?.open(currentAct(),actIdx,advanceChapterInStory)) return;
  advanceChapterInStory();
}
function jumpToChapter(newIdx) {
  if (newIdx === actIdx || transitioning) return;
  stopReading();
  audio.stopSfx();
  fallTransition(() => { actIdx = newIdx; lineIdx = 0; choicePending = false; renderLine(); });
}

/* ── Particle system ────────────────────────── */
const canvas = el('#particles');
const ctx    = canvas.getContext('2d');
let W, H, particles = [], pMode = 'dusk';
function resizeCanvas() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
function newParticle(randomY) {
  const p = { x: Math.random() * W, y: randomY ? Math.random() * H : H + 10 };
  switch (pMode) {
    case 'storm': case 'flood':
      p.r = pMode === 'storm' ? 0.8 + Math.random() : 0.6 + Math.random() * 0.9;
      p.vx = -1 - Math.random() * (pMode === 'storm' ? 2 : 1);
      p.vy = (pMode === 'storm' ? 6 : 4) + Math.random() * 4;
      p.color = pMode === 'storm' ? `rgba(180,210,240,${0.3+Math.random()*0.4})` : `rgba(100,160,220,${0.2+Math.random()*0.3})`;
      p.type = 'rain'; p.y = randomY ? Math.random() * H : -10; break;
    case 'dawn':
      p.r = 1 + Math.random() * 2; p.vx = (Math.random()-0.5)*0.4; p.vy = -(0.3+Math.random()*0.6);
      p.color = `hsla(${30+Math.random()*40},80%,75%,${0.4+Math.random()*0.4})`; p.type = 'mote'; break;
    case 'ember':
      p.r = 0.5 + Math.random() * 2; p.vx = (Math.random()-0.5)*0.8; p.vy = -(0.8+Math.random()*1.5);
      p.color = `hsla(${20+Math.random()*30},95%,${55+Math.random()*20}%,${0.4+Math.random()*0.4})`; p.type = 'mote'; break;
    default:
      p.r = 0.5 + Math.random()*1.8; p.vx = (Math.random()-0.5)*0.3; p.vy = -(0.2+Math.random()*0.4);
      p.color = `rgba(220,180,120,${0.15+Math.random()*0.25})`; p.type = 'mote';
  }
  return p;
}
function setParticleMode(m) { if (pMode === m) return; pMode = m; particles = Array.from({length: Math.min(Math.floor(W*H/6000),120)}, () => newParticle(true)); }
function tickParticles() {
  requestAnimationFrame(tickParticles);
  ctx.clearRect(0, 0, W, H);
  particles.forEach((p, i) => {
    ctx.beginPath();
    if (p.type === 'rain') {
      ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * 3, p.y + p.vy * 3);
      ctx.strokeStyle = p.color; ctx.lineWidth = p.r; ctx.stroke();
    } else {
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fillStyle = p.color; ctx.fill();
    }
    p.x += p.vx; p.y += p.vy;
    const off = p.y < -20 || p.y > H+20 || p.x < -20 || p.x > W+20;
    if (off) particles[i] = newParticle(false);
  });
}

/* ── Event listeners ────────────────────────── */
window.addEventListener('resize', () => { resizeCanvas(); resize3D(); });
resizeCanvas();
tickParticles();
requestAnimationFrame(tick3D);

nextLineBtn.addEventListener('click', () => goLine(1));
nextBtn.addEventListener('click', () => {
  goNextChapter();
});
el('#chapterSelect').addEventListener('change', e => jumpToChapter(parseInt(e.target.value)));

let touchStartX = 0;
window.addEventListener('touchstart', e => { if (window.StoryRuntime && !StoryRuntime.allowsNavigation(e)) return; touchStartX = e.touches[0].clientX; }, { passive: true });
window.addEventListener('touchend', e => {
  if (window.StoryRuntime && !StoryRuntime.allowsNavigation(e)) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 60) { if (dx < 0) goLine(1); else goLine(-1); }
}, { passive: true });

window.addEventListener('keydown', e => {
  if (window.StoryRuntime && !StoryRuntime.allowsNavigation(e)) return;
  if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); goLine(1); }
  if (e.code === 'ArrowLeft') goLine(-1);
});

el('#startBtn').addEventListener('click', async () => {
  await ready;
  const screen = el('#startScreen');
  screen.classList.add('hide');
  const line = currentAct()?.lines[lineIdx];
  if (line?.readAloud) {
    audio.playLineSfx({ ...line, sfx: line.sceneAudioSfx ?? line.sfx });
    readPage(line);
  }
  setTimeout(() => screen.remove(), 500);
});

/* ── Boot: fetch manifest, load all act JSON, preload ── */
async function boot() {
  initThree();
  const res = await fetch(`data/manifest.json?v=${Date.now()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`data/manifest.json returned ${res.status}`);
  const manifest = await res.json();
  STORY = await Promise.all(manifest.acts.map(async act => {
    const r = await fetch(`data/${act.file}?v=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) throw new Error(`data/${act.file} returned ${r.status}`);
     return Object.assign(act, await r.json());
  }));
  actIdx = Math.max(0, Math.min(STORY.length - 1, Number(config.initialChapter) || 0));
  audio.preloadStory(STORY);
  if (config.placeholder) await loadSvg(config.placeholder);
  populateChapterSelect();
  renderLine();
}

window.StoryPlayer = {
  get chapters(){return STORY;},get state(){return {actIndex:actIdx,lineIndex:lineIdx};},
  currentAct,audio,nextLine:()=>goLine(1),nextChapter:goNextChapter,selectChapter:jumpToChapter
};
window.__comic = window.StoryPlayer;
const ready=boot().catch(error=>{console.error('Story could not be loaded',error);window.StoryRuntime?.showMessage?.('Story could not be loaded. Please reload.','error');throw error;});
window.StoryPlayer.ready=ready;

})();
