#!/usr/bin/env node
/* generate-scene-backgrounds.mjs — generates the layered scene SVGs for the
   newly completed Adam and Daniel acts (background / middle ground / foreground
   for each of the three panels a_establish, b_core_action, c_resolve).

   Usage: node scripts/generate-scene-backgrounds.mjs [Adam|Daniel|all]

   Output per act: <Story>/assets/svg/act_NN_<id>/{a_establish,b_core_action,c_resolve}/
     <stem>_{a|b|c}_{background|middle_ground|foreground}.svg          */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

/* ── deterministic PRNG ─────────────────────────────────────── */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, a, b) => a + r() * (b - a);
const round = (n) => Math.round(n * 10) / 10;

/* ── shared drawing helpers (all return SVG fragment strings) ── */
const W = 1920, H = 1080;

function sky(pal, light) {
  return `<defs>
  <linearGradient id="sceneSky" x2="0" y2="1"><stop stop-color="${pal.skyTop}"/><stop offset=".62" stop-color="${pal.skyMid}"/><stop offset="1" stop-color="${pal.skyLow}"/></linearGradient>
  <radialGradient id="sceneGlow"><stop stop-color="${pal.accent}" stop-opacity="${light.glowOp}"/><stop offset="1" stop-color="${pal.accent}" stop-opacity="0"/></radialGradient>
  <radialGradient id="fireGlow"><stop stop-color="${pal.fire || '#e8842a'}" stop-opacity=".55"/><stop offset="1" stop-color="${pal.fire || '#e8842a'}" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="${W}" height="${H}" fill="url(#sceneSky)"/>
 <circle cx="${round(light.x)}" cy="${round(light.y)}" r="${light.r}" fill="url(#sceneGlow)"/>
 ${light.disc ? `<circle cx="${round(light.x)}" cy="${round(light.y)}" r="${light.discR}" fill="${pal.accent}" opacity=".9"/>` : ''}`;
}

function stars(n, maxY, seed, op = 0.8) {
  const r = mulberry32(seed);
  let out = '';
  for (let i = 0; i < n; i += 1) {
    out += `<circle cx="${round(r() * W)}" cy="${round(r() * maxY)}" r="${round(pick(r, 0.8, 2.6))}" fill="#fff" opacity="${round(pick(r, 0.25, 0.55) * op)}"/>`;
  }
  return out;
}

function hills(color, baseY, amp, seed, op = 1) {
  const r = mulberry32(seed);
  let d = `M0 ${baseY + r() * amp}`;
  const steps = 7;
  for (let i = 1; i <= steps; i += 1) {
    const x = (W / steps) * i;
    const y = baseY + (r() - 0.5) * 2 * amp;
    const cx = x - W / steps / 2;
    d += ` Q${round(cx)} ${round(y)} ${round(x)} ${round(y + (r() - 0.5) * amp)}`;
  }
  d += ` L${W} ${H} L0 ${H} Z`;
  return `<path d="${d}" fill="${color}" opacity="${op}"/>`;
}

function ground(y, color) {
  return `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="${color}"/>`;
}

function groundTexture(y, color, seed, n = 26) {
  const r = mulberry32(seed);
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const x = r() * W, yy = y + 30 + r() * (H - y - 60), len = pick(r, 26, 90);
    out += `<path d="M${round(x)} ${round(yy)} q${round(pick(r, -20, 20))} -6 ${round(len)} 0" fill="none" stroke="${color}" stroke-width="2" opacity=".3"/>`;
  }
  return out;
}

function birds(n, x, y, seed, color = '#101418') {
  const r = mulberry32(seed);
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const bx = x + r() * 320 - 160, by = y + r() * 120 - 60, s = pick(r, 9, 17);
    out += `<path d="M${round(bx - s)} ${round(by)} q${round(s)} ${round(-s * 0.7)} ${round(s * 2)} 0" fill="none" stroke="${color}" stroke-width="3" opacity=".7" stroke-linecap="round"/>`;
  }
  return out;
}

function cloud(x, y, s, color, op = 0.5) {
  return `<g fill="${color}" opacity="${op}"><ellipse cx="${x}" cy="${y}" rx="${s * 2.1}" ry="${s * 0.62}"/><ellipse cx="${x - s}" cy="${y + s * 0.22}" rx="${s * 1.1}" ry="${s * 0.42}"/><ellipse cx="${x + s * 1.2}" cy="${y + s * 0.3}" rx="${s * 0.9}" ry="${s * 0.36}"/></g>`;
}

function palm(x, y, s, color) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-linecap="round">
  <path d="M0 0 Q4 -46 -2 -88" stroke-width="7"/>
  <path d="M-2 -88 Q-34 -104 -52 -96 M-2 -88 Q-28 -122 -44 -126 M-2 -88 Q0 -130 8 -140 M-2 -88 Q26 -120 40 -122 M-2 -88 Q30 -100 48 -88" stroke-width="5"/>
 </g>`;
}

function tree(x, y, s, trunk, crown, op = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}"><rect x="-5" y="-58" width="10" height="58" fill="${trunk}"/><circle cx="0" cy="-78" r="38" fill="${crown}"/><circle cx="-26" cy="-58" r="26" fill="${crown}"/><circle cx="26" cy="-56" r="24" fill="${crown}"/></g>`;
}

function ziggurat(x, y, w, h, color) {
  const tiers = 5, dw = w / (tiers * 2.4);
  let out = '';
  for (let i = 0; i < tiers; i += 1) {
    const tw = w - i * dw * 2, ty = y - (h / tiers) * (i + 1);
    out += `<rect x="${round(x - tw / 2)}" y="${round(ty)}" width="${round(tw)}" height="${round(h / tiers + 1)}" fill="${color}"/>`;
  }
  return out;
}

function towers(x0, y, n, seed, color, hMin = 60, hMax = 190) {
  const r = mulberry32(seed);
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const tw = pick(r, 34, 78), th = pick(r, hMin, hMax), x = x0 + i * pick(r, 90, 150);
    out += `<rect x="${round(x)}" y="${round(y - th)}" width="${round(tw)}" height="${round(th)}" fill="${color}"/>`;
    if (r() > 0.6) out += `<rect x="${round(x + tw / 2 - 3)}" y="${round(y - th - 26)}" width="6" height="26" fill="${color}"/>`;
  }
  return out;
}

function wallWithGate(x, y, w, color, gateColor) {
  return `<rect x="${x}" y="${y}" width="${w}" height="74" fill="${color}"/>
  <path d="M${x} ${y} ${Array.from({ length: 9 }, (_, i) => `h${w / 18} l${w / 90} -18 l${w / 90} 18`).join(' ')}" fill="${color}"/>
  <path d="M${x + w / 2 - 34} ${y + 74} v-52 a34 34 0 0 1 68 0 v52 z" fill="${gateColor}"/>`;
}

function brokenWall(x, y, seed, color) {
  const r = mulberry32(seed);
  let d = `M${x} ${y + 70}`;
  let cx = x;
  while (cx < x + 620) {
    const seg = pick(r, 60, 120), hh = pick(r, 18, 72);
    d += ` L${round(cx + seg / 2)} ${round(y + 70 - hh)} L${round(cx + seg)} ${round(y + 70 - hh * 0.3)}`;
    cx += seg;
  }
  d += ` L${round(cx)} ${y + 70} Z`;
  return `<path d="${d}" fill="${color}"/>`;
}

function altar(x, y, w, color, lit) {
  let out = `<rect x="${x - w / 2}" y="${y - 34}" width="${w}" height="34" fill="${color}"/><rect x="${x - w / 2 + 12}" y="${y - 62}" width="${w - 24}" height="28" fill="${color}"/>`;
  if (lit) out += `<circle cx="${x}" cy="${y - 4}" r="150" fill="url(#fireGlow)"/>`;
  return out;
}

function smoke(x, y, seed, color = '#c9c4bc') {
  const r = mulberry32(seed);
  let d = `M${x} ${y}`;
  let cy = y;
  while (cy > y - pick(r, 220, 340)) {
    const drift = pick(r, -60, 60);
    d += ` q${round(drift)} ${round(-pick(r, 40, 70))} ${round(pick(r, -14, 14))} ${round(-pick(r, 70, 110))}`;
    cy -= 90;
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${round(pick(r, 10, 18))}" opacity=".28" stroke-linecap="round"/>`;
}

function tent(x, y, s, color) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L-52 0 L0 -74 L52 0 Z" fill="${color}"/><path d="M0 -74 L10 0 L52 0 Z" fill="#000" opacity=".22"/><rect x="-10" y="-30" width="20" height="30" fill="#000" opacity=".4"/></g>`;
}

function figure(x, y, h, color, pose = 'stand', op = 1) {
  const w = h * 0.32;
  const bodies = {
    stand: `M${-w / 2} 0 v${-h * 0.72} q0 ${-h * 0.2} ${w / 2} ${-h * 0.2} q${w / 2} 0 ${w / 2} ${h * 0.2} V0`,
    walk: `M${-w / 2} 0 l${-w * 0.2} ${-h * 0.62} q${w * 0.1} ${-h * 0.3} ${w * 0.6} ${-h * 0.3} q${w * 0.5} ${h * 0.05} ${w * 0.55} ${h * 0.36} l${w * 0.15} ${h * 0.56}`,
    hunch: `M${-w / 2} 0 q${-w * 0.1} ${-h * 0.5} ${w * 0.3} ${-h * 0.56} q${w * 0.6} ${-h * 0.1} ${w * 0.5} ${-h * 0.2} q${w * 0.2} ${h * 0.3} ${w * 0.4} ${h * 0.76}`,
    kneel: `M${-w / 2} 0 h${w} q${w * 0.3} 0 ${w * 0.2} ${-h * 0.3} l${-w * 0.2} ${-h * 0.42} q${-w * 0.3} ${-h * 0.16} ${-w * 0.55} 0 l${-w * 0.15} ${h * 0.72}`
  };
  return `<g transform="translate(${x} ${y})" opacity="${op}"><circle cx="0" cy="${-h * 0.88}" r="${round(h * 0.12)}" fill="${color}"/><path d="${bodies[pose] || bodies.stand}" fill="${color}"/></g>`;
}

function furrows(x0, y0, rows, len, color) {
  let out = '';
  for (let i = 0; i < rows; i += 1) {
    const y = y0 + i * 16;
    out += `<path d="M${x0} ${y} q${len / 2} -8 ${len} 0" fill="none" stroke="${color}" stroke-width="3" opacity=".45"/>`;
  }
  return out;
}

function cairn(x, y, s, color) {
  return `<g fill="${color}"><ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s * 0.34}"/><ellipse cx="${x - s * 0.3}" cy="${y - s * 0.4}" rx="${s * 0.55}" ry="${s * 0.28}"/><ellipse cx="${x + s * 0.2}" cy="${y - s * 0.78}" rx="${s * 0.36}" ry="${s * 0.2}"/></g>`;
}

function beast(x, y, s, color, kind, op = 0.85) {
  const shapes = {
    winged: `<path d="M0 0 q10 -70 44 -96 q-6 26 6 40 q30 -34 78 -40 q-24 20 -26 44 q34 -14 64 -6 q-40 22 -52 58 q-12 40 -60 44 q-40 4 -54 -44 z" fill="${color}"/><path d="M28 -34 q-44 -30 -60 -74 q42 8 74 40 z" fill="${color}"/>`,
    bear: `<path d="M0 0 q-8 -44 22 -60 q30 -16 66 -4 q20 -22 44 -18 q-12 14 -10 26 q26 8 30 40 q4 34 -28 40 q-50 10 -96 6 q-24 -2 -28 -30 z" fill="${color}"/>`,
    leopard: `<path d="M0 0 l-16 -30 l30 14 q22 -34 74 -30 q56 4 70 26 l26 -18 l-10 26 q18 18 10 34 l-34 -8 q-30 18 -78 14 q-50 -4 -72 -58 z" fill="${color}"/><path d="M60 -58 l-20 -34 l30 18 z" fill="${color}"/>`,
    iron: `<path d="M0 0 v-58 l-22 -12 l34 -30 l48 6 l30 30 l-18 16 v48 z" fill="${color}"/><rect x="18" y="-104" width="12" height="30" fill="${color}"/><rect x="-30" y="-72" width="52" height="10" fill="${color}"/>`
  };
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${op}">${shapes[kind] || shapes.winged}</g>`;
}

function scrollGlow(x, y, s) {
  return `<circle cx="${x}" cy="${y}" r="${s * 2.4}" fill="url(#fireGlow)"/><g transform="translate(${x} ${y})"><rect x="${-s * 1.1}" y="${-s * 0.7}" width="${s * 2.2}" height="${s * 1.4}" rx="${s * 0.3}" fill="#f5e6c4" opacity=".92"/><rect x="${-s * 1.3}" y="${-s * 0.7}" width="${s * 0.28}" height="${s * 1.4}" rx="${s * 0.14}" fill="#c9a25a"/><rect x="${s * 1.02}" y="${-s * 0.7}" width="${s * 0.28}" height="${s * 1.4}" rx="${s * 0.14}" fill="#c9a25a"/><path d="M${-s * 0.6} ${-s * 0.2} h${s * 1.2} M${-s * 0.6} ${s * 0.15} h${s * 0.9}" stroke="#8a6a34" stroke-width="${s * 0.09}" fill="none"/></g>`;
}

function riverBand(y, h, color, wave, seed) {
  const r = mulberry32(seed);
  let out = `<rect x="0" y="${y}" width="${W}" height="${h}" fill="${color}"/>`;
  for (let i = 0; i < 9; i += 1) {
    const wy = y + 14 + r() * (h - 28);
    out += `<path d="M${round(r() * W * 0.6)} ${round(wy)} q${round(pick(r, 60, 160))} -7 ${round(pick(r, 160, 340))} 0" fill="none" stroke="${wave}" stroke-width="3" opacity=".4" stroke-linecap="round"/>`;
  }
  return out;
}

function reeds(x0, y, n, seed, color) {
  const r = mulberry32(seed);
  let out = '';
  for (let i = 0; i < n; i += 1) {
    const x = x0 + r() * 420, h = pick(r, 40, 96), lean = pick(r, -16, 16);
    out += `<path d="M${round(x)} ${y} q${round(lean)} ${round(-h / 2)} ${round(lean * 2)} ${round(-h)}" fill="none" stroke="${color}" stroke-width="4" opacity=".8" stroke-linecap="round"/>`;
  }
  return out;
}

function fgFrame(pal, seed, grassColor) {
  const r = mulberry32(seed);
  let grass = '';
  for (let i = 0; i < 34; i += 1) {
    const x = r() * W, h = pick(r, 26, 84), lean = pick(r, -22, 22);
    grass += `<path d="M${round(x)} 1080 q${round(lean)} ${round(-h * 0.6)} ${round(lean * 1.6)} ${round(-h)}" fill="none" stroke="${grassColor || pal.fgGrass}" stroke-width="${round(pick(r, 4, 8))}" opacity=".85" stroke-linecap="round"/>`;
  }
  let rocks = '';
  for (let i = 0; i < 6; i += 1) {
    const x = r() * W, s = pick(r, 20, 56);
    rocks += `<ellipse cx="${round(x)}" cy="${round(1072 + pick(r, -8, 8))}" rx="${round(s)}" ry="${round(s * 0.4)}" fill="${pal.fgRock}" opacity=".9"/>`;
  }
  return `<path d="M0 1080 L0 ${1044} Q${W / 2} ${1010} ${W} ${1048} L${W} 1080 Z" fill="${pal.fgBand}" opacity=".96"/>${rocks}${grass}
 <path d="M0 0 L0 ${pick(r, 30, 70)} Q${W / 2} 8 ${W} ${pick(r, 20, 60)} L${W} 0 Z" fill="${pal.fgBand}" opacity=".7"/>`;
}

/* ── act scene definitions ──────────────────────────────────── */

const ADAM_MATERIALS = ['assets/materials/leaves-canopy.svg', 'assets/materials/grass-tufts.svg', 'assets/materials/wood_oak-planks3.svg', 'assets/materials/water_still-eddies.svg'];
const DANIEL_MATERIALS = ['assets/materials/hammered_gold-hammered.svg', 'assets/materials/broken-tile-mosaic.svg', 'assets/materials/desert-shrub-canopy.svg', 'assets/materials/dry-hillside-grass.svg'];

const ADAM_PAL = { skyTop: '#0b1524', skyMid: '#33465e', skyLow: '#7d8f9c', accent: '#e8a54b', ground: '#3d3a2c', groundFar: '#26301f', fgBand: '#141b12', fgRock: '#20261a', fgGrass: '#2e3d22' };
const DANIEL_PAL = { skyTop: '#140b22', skyMid: '#3a2450', skyLow: '#8a5a3a', accent: '#ffd84d', ground: '#3a2c1c', groundFar: '#2a1f14', fgBand: '#170f08', fgRock: '#2c2013', fgGrass: '#4a3a20', fire: '#ff9a2a' };

const SCENES = {
  /* ── ADAM ── */
  Adam_6: {
    story: 'Adam', act: 6, id: 'west', chapter: 'East of Eden', pal: ADAM_PAL, materials: ADAM_MATERIALS,
    artDirection: 'East of Eden — Adam and Eve build a life outside the garden: a glowing gate far to the east, the first furrows, a camp at dusk.',
    panels: {
      a: { seed: 61, light: { x: 480, y: 250, r: 420, disc: true, discR: 58, glowOp: 0.30 }, art: 'Wide establishing shot: the ordered garden wall and its glowing gate far to the east of a wild plain.' },
      b: { seed: 62, light: { x: 960, y: 210, r: 520, disc: true, discR: 64, glowOp: 0.26 }, art: 'Core action: Adam and Eve break the hard ground east of Eden; the first furrows are cut and seed is sown.' },
      c: { seed: 63, light: { x: 1560, y: 300, r: 460, disc: false, glowOp: 0.2 }, art: 'Resolution: dusk settles on the first camp east of Eden — a tent, a small fire, an evening star.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 620;
      const bg = sky(P, this.panels[panel].light)
        + (panel === 'a' ? stars(70, 420, 611, 0.9) : stars(30, 300, 612, 0.6))
        + cloud(380, 200, 60, '#ffffff', 0.16) + cloud(1480, 150, 50, '#ffffff', 0.13)
        + hills(P.groundFar, horizon - 40, 60, 613)
        + hills('#20301c', horizon - 12, 40, 614, 0.9)
        + ground(horizon, P.ground) + groundTexture(horizon, '#1c2415', 615);
      let mid = '';
      if (panel === 'a') {
        // the garden gate glowing far east
        mid += `<g opacity=".92"><rect x="1638" y="${horizon - 178}" width="240" height="178" fill="#1a2a18"/>` + wallWithGate(1660, horizon - 156, 196, '#2c3d22', '#e8a54b') + `<circle cx="1758" cy="${horizon - 78}" r="120" fill="url(#fireGlow)" opacity=".8"/></g>`;
        mid += palm(320, horizon + 8, 1.0, '#16241a') + palm(430, horizon + 26, 0.82, '#16241a');
        mid += figure(920, horizon + 96, 108, '#1c1710', 'walk') + figure(1010, horizon + 110, 98, '#241a12', 'walk');
      } else if (panel === 'b') {
        mid += furrows(430, horizon + 90, 8, 620, '#1c2415') + furrows(430, horizon + 96, 8, 620, '#1c2415');
        mid += `<path d="M480 ${horizon + 120} h520" stroke="#5c4a2c" stroke-width="5" opacity=".5"/>`;
        mid += figure(870, horizon + 210, 128, '#1c1710', 'hunch') + figure(1180, horizon + 226, 112, '#241a12', 'stand');
        mid += `<ellipse cx="1310" cy="${horizon + 226}" rx="26" ry="16" fill="#6a5636"/><path d="M1300 ${horizon + 214} l-10 -22 M1320 ${horizon + 214} l10 -22" stroke="#6a5636" stroke-width="4"/>`;
        mid += tree(240, horizon + 40, 1.3, '#3a2c1c', '#2c3d22');
      } else {
        mid += tent(880, horizon + 190, 1.7, '#4a3a24') + tent(1130, horizon + 168, 1.1, '#42331f');
        mid += `<circle cx="760" cy="${horizon + 232}" r="130" fill="url(#fireGlow)"/><path d="M752 ${horizon + 240} l8 -34 l8 34 M760 ${horizon + 224} v-16" stroke="#e8842a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
        mid += figure(700, horizon + 254, 96, '#1c1710', 'stand') + figure(830, horizon + 250, 90, '#241a12', 'stand');
        mid += stars(50, 560, 633, 1) + `<circle cx="1560" cy="300" r="34" fill="#e8e0c8" opacity=".9"/>`;
      }
      return { bg, mid, fg: fgFrame(P, 619, panel === 'c' ? '#2a2415' : null) };
    }
  },

  Adam_7: {
    story: 'Adam', act: 7, id: 'cain_abel', chapter: 'Cain and Abel', pal: ADAM_PAL, materials: ADAM_MATERIALS,
    artDirection: 'Cain and Abel — two altars on a ridge above harvested fields; smoke rises from one offering, storm light gathers over the other.',
    panels: {
      a: { seed: 71, light: { x: 620, y: 230, r: 440, disc: true, discR: 56, glowOp: 0.3 }, art: 'Wide establishing shot: a saddle of high ground above fields and sheep runs, two rough stone altars side by side.' },
      b: { seed: 72, light: { x: 960, y: 190, r: 540, disc: true, discR: 62, glowOp: 0.24 }, art: 'Core action: smoke curls up from Abel\'s altar; Cain\'s offering lies flat and cold beside it.' },
      c: { seed: 73, light: { x: 1500, y: 260, r: 460, disc: false, glowOp: 0.16 }, art: 'Resolution: storm light reddens the sky over the ridge; Cain stands alone in the gathering dark.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 560;
      let skyTop = P.skyTop, skyMid = P.skyMid;
      if (panel === 'c') { skyTop = '#1c0e12'; skyMid = '#5e2420'; }
      const pal = { ...P, skyTop, skyMid };
      const bg = sky(pal, this.panels[panel].light)
        + stars(panel === 'c' ? 40 : 70, 380, 711, 0.7)
        + cloud(360, 170, 70, '#ffffff', 0.14) + (panel === 'c' ? cloud(1200, 210, 90, '#181014', 0.5) + cloud(760, 140, 70, '#181014', 0.4) : cloud(1500, 190, 56, '#ffffff', 0.12))
        + hills(P.groundFar, horizon - 46, 70, 713)
        + hills('#2c361c', horizon - 10, 44, 714, 0.9)
        + ground(horizon, P.ground) + groundTexture(horizon, '#20281a', 715);
      let mid = '';
      const ridgeY = horizon + 96;
      mid += `<path d="M420 ${ridgeY + 130} Q960 ${ridgeY - 40} 1560 ${ridgeY + 150} L1560 ${H} L420 ${H} Z" fill="#33402a"/>`;
      if (panel === 'a') {
        mid += altar(860, ridgeY + 44, 96, '#4a3e2c', false) + altar(1120, ridgeY + 30, 96, '#4a3e2c', false);
        mid += figure(905, ridgeY + 96, 100, '#1c1710', 'stand') + figure(1170, ridgeY + 92, 100, '#241a12', 'stand');
        for (let i = 0; i < 14; i += 1) { const x = 260 + r() * 260, y = horizon + 190 + r() * 90; mid += `<ellipse cx="${round(x)}" cy="${round(y)}" rx="12" ry="8" fill="#d8d2c4" opacity=".85"/><circle cx="${round(x + 10)}" cy="${round(y - 8)}" r="5" fill="#d8d2c4" opacity=".85"/>`; }
      } else if (panel === 'b') {
        mid += altar(880, ridgeY + 60, 120, '#4a3e2c', true) + smoke(880, ridgeY + 20, 721, '#d8d2c4');
        mid += altar(1160, ridgeY + 66, 108, '#443828', false) + `<ellipse cx="1160" cy="${ridgeY + 30}" rx="44" ry="12" fill="#5a4c34"/><path d="M1128 ${ridgeY + 24} q30 -18 64 -4" stroke="#5a4c34" stroke-width="5" fill="none"/>`;
        mid += figure(760, ridgeY + 128, 112, '#1c1710', 'kneel') + figure(1300, ridgeY + 136, 116, '#241a12', 'stand');
        for (let i = 0; i < 9; i += 1) { const x = 300 + r() * 220, y = horizon + 210 + r() * 80; mid += `<ellipse cx="${round(x)}" cy="${round(y)}" rx="12" ry="8" fill="#d8d2c4" opacity=".8"/>`; }
      } else {
        mid += altar(1020, ridgeY + 70, 120, '#443828', false);
        mid += figure(980, ridgeY + 138, 124, '#181008', 'hunch');
        mid += birds(5, 1500, 300, 731, '#180c0c');
      }
      return { bg, mid, fg: fgFrame(P, 719, panel === 'c' ? '#2a1812' : null) };
    }
  },

  Adam_8: {
    story: 'Adam', act: 8, id: 'field', chapter: 'The Field', pal: ADAM_PAL, materials: ADAM_MATERIALS,
    artDirection: 'The Field — consequence and refuge: bare ground east of Eden, a path of refuge stones, and green that will not return to Cain.',
    panels: {
      a: { seed: 81, light: { x: 520, y: 240, r: 430, disc: true, discR: 54, glowOp: 0.24 }, art: 'Wide establishing shot: a bare, stubborn field stretching to bare hills; a stone path leaves it toward the east.' },
      b: { seed: 82, light: { x: 960, y: 200, r: 500, disc: false, glowOp: 0.16 }, art: 'Core action: the ground rejects the offering — a cairn marks the refuge path as a lone figure walks into exile.' },
      c: { seed: 83, light: { x: 1420, y: 250, r: 470, disc: true, discR: 60, glowOp: 0.3 }, art: 'Resolution: dawn — new green sprouts in the furrows while birds cross the brightening sky.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 600;
      const bare = panel === 'c' ? '#3a4224' : '#463c28';
      const bg = sky(P, this.panels[panel].light)
        + stars(panel === 'c' ? 26 : 60, 360, 811, 0.6)
        + cloud(420, 180, 64, '#ffffff', panel === 'b' ? 0.22 : 0.14) + cloud(1360, 150, 54, '#ffffff', 0.11)
        + hills('#443a26', horizon - 50, 56, 813)
        + hills('#3a3322', horizon - 14, 34, 814, 0.9)
        + ground(horizon, P.ground) + groundTexture(horizon, '#2a2418', 815);
      let mid = '';
      if (panel === 'a') {
        mid += furrows(420, horizon + 110, 7, 560, '#2a2418') + furrows(420, horizon + 118, 7, 560, '#2a2418');
        mid += `<path d="M1120 ${horizon + 90} Q1300 ${horizon + 170} 1560 ${horizon + 210} Q1700 ${horizon + 240} 1820 ${horizon + 236}" fill="none" stroke="#6a5a3c" stroke-width="14" opacity=".6" stroke-linecap="round" stroke-dasharray="34 40"/>`;
        mid += figure(640, horizon + 200, 110, '#1c1710', 'stand');
        mid += tree(1700, horizon + 30, 1.1, '#3a2c1c', '#3a3322', 0.8);
      } else if (panel === 'b') {
        mid += cairn(1180, horizon + 200, 46, '#5c5240') + cairn(1420, horizon + 260, 40, '#544a38') + cairn(1650, horizon + 320, 36, '#4c4434');
        mid += figure(560, horizon + 250, 120, '#181008', 'walk');
        mid += `<ellipse cx="420" cy="${horizon + 280}" rx="60" ry="18" fill="#3a3222" opacity=".8"/>`;
      } else {
        mid += furrows(480, horizon + 120, 6, 620, '#26301a');
        for (let i = 0; i < 22; i += 1) { const x = 500 + r() * 580, y = horizon + 130 + r() * 120; mid += `<path d="M${round(x)} ${round(y)} l0 -14 M${round(x - 6)} ${round(y - 7)} l-6 -9 M${round(x + 6)} ${round(y - 7)} l6 -9" stroke="#5a7a3a" stroke-width="3" opacity=".9" fill="none" stroke-linecap="round"/>`; }
        mid += birds(6, 960, 300, 831, '#20281a');
        mid += figure(360, horizon + 220, 100, '#1c1710', 'stand');
      }
      return { bg, mid, fg: fgFrame(P, 819, panel === 'c' ? '#33401f' : null) };
    }
  },

  Adam_9: {
    story: 'Adam', act: 9, id: 'new_line', chapter: 'A New Line', pal: ADAM_PAL, materials: ADAM_MATERIALS,
    artDirection: 'A New Line — Seth is born: a riverside camp of new tents at dawn, a family under a young tree, and a night sky full of promise.',
    panels: {
      a: { seed: 91, light: { x: 430, y: 260, r: 460, disc: true, discR: 62, glowOp: 0.34 }, art: 'Wide establishing shot: a green river valley at dawn with a small camp of new tents.' },
      b: { seed: 92, light: { x: 960, y: 190, r: 520, disc: true, discR: 58, glowOp: 0.26 }, art: 'Core action: Adam and Eve present the child under a young tree; the family line continues.' },
      c: { seed: 93, light: { x: 1520, y: 260, r: 440, disc: false, glowOp: 0.14 }, art: 'Resolution: night — tents glow warmly under a sky of promised stars.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 590;
      const bg = sky(P, this.panels[panel].light)
        + stars(panel === 'c' ? 130 : 40, 480, 911, 1)
        + cloud(500, 190, 62, '#ffffff', 0.15) + cloud(1420, 160, 52, '#ffffff', 0.12)
        + hills(P.groundFar, horizon - 44, 58, 913)
        + hills('#2e4020', horizon - 10, 36, 914, 0.9)
        + ground(horizon, '#3c3e28') + groundTexture(horizon, '#263016', 915)
        + riverBand(horizon + 210, 130, '#3a5a66', '#7ab0b8', 916);
      let mid = '';
      if (panel === 'a') {
        mid += tent(820, horizon + 150, 1.5, '#4a3a24') + tent(1060, horizon + 132, 1.0, '#42331f') + tent(1290, horizon + 156, 1.2, '#4a3a24');
        mid += palm(360, horizon + 60, 1.2, '#1c2a1a') + palm(480, horizon + 80, 0.9, '#1c2a1a');
        mid += reeds(1560, horizon + 226, 12, 917, '#4a5a34');
        mid += birds(4, 700, 280, 918, '#20281a');
      } else if (panel === 'b') {
        mid += tree(960, horizon + 210, 1.7, '#3a2c1c', '#2c4222');
        mid += figure(860, horizon + 232, 122, '#1c1710', 'stand') + figure(1080, horizon + 228, 108, '#241a12', 'stand');
        mid += `<circle cx="968" cy="${horizon + 176}" r="26" fill="#3a2a1a"/><rect x="950" y="${horizon + 192}" width="36" height="44" rx="12" fill="#3a2a1a"/>`;
        mid += tent(1420, horizon + 150, 1.1, '#42331f');
      } else {
        mid += tent(860, horizon + 170, 1.6, '#4a3a24') + tent(1130, horizon + 150, 1.1, '#42331f');
        mid += `<circle cx="985" cy="${horizon + 96}" r="46" fill="url(#fireGlow)" opacity=".9"/><path d="M978 ${horizon + 104} l7 -28 l7 28" stroke="#e8842a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
        mid += figure(760, horizon + 214, 98, '#1c1710', 'stand');
        mid += `<g fill="#f5e6c4" opacity=".9"><circle cx="600" cy="260" r="4"/><circle cx="1240" cy="200" r="5"/><circle cx="1420" cy="330" r="4"/><path d="M1240 200 l14 8 l-14 8 z" fill="none" stroke="#f5e6c4" stroke-width="2"/></g>`;
      }
      return { bg, mid, fg: fgFrame(P, 919, panel === 'c' ? '#2a3020' : null) };
    }
  },

  /* ── DANIEL ── */
  Daniel_6: {
    story: 'Daniel', act: 6, id: 'pride', chapter: 'The Proud King', pal: DANIEL_PAL, materials: DANIEL_MATERIALS,
    artDirection: 'The Proud King — Nebuchadnezzar on his palace roof above the hanging gardens, his humbling, and his restoration.',
    panels: {
      a: { seed: 61, light: { x: 860, y: 220, r: 520, disc: true, discR: 66, glowOp: 0.28 }, art: 'Wide establishing shot: Babylon at midday — blue-tiled towers and the great ziggurat above the palm groves.' },
      b: { seed: 62, light: { x: 960, y: 170, r: 560, disc: true, discR: 60, glowOp: 0.3 }, art: 'Core action: the king on his rooftop garden looks out over the city he built — "Is this not by my mighty power?"' },
      c: { seed: 63, light: { x: 1440, y: 280, r: 470, disc: false, glowOp: 0.16 }, art: 'Resolution: dawn after the humbling — the king restored, small again, lifting his eyes from the palace balcony.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 580;
      const bg = sky(P, this.panels[panel].light)
        + stars(panel === 'c' ? 50 : 20, 300, 611, 0.5)
        + cloud(420, 170, 66, '#ffffff', 0.13) + cloud(1460, 140, 56, '#ffffff', 0.1)
        + towers(120, horizon - 20, 5, 612, '#241a2e', 90, 240)
        + ziggurat(1560, horizon + 6, 300, 210, '#2c2038')
        + hills('#2a1f14', horizon - 6, 30, 613, 0.85)
        + ground(horizon, P.ground) + groundTexture(horizon, '#241a10', 614);
      let mid = '';
      if (panel === 'a') {
        mid += wallWithGate(700, horizon - 88, 460, '#3a2c3e', '#181220');
        for (let i = 0; i < 9; i += 1) mid += palm(180 + i * 190, horizon + 34, pick(r, 0.8, 1.15), '#1c140e');
      } else if (panel === 'b') {
        // rooftop garden terrace
        mid += `<rect x="560" y="${horizon - 30}" width="800" height="30" fill="#3a2c3e"/><rect x="600" y="${horizon}" width="720" height="330" fill="#33263a"/><rect x="640" y="${horizon + 30}" width="640" height="270" fill="#241a2e"/>`;
        mid += `<g fill="#2c4222"><circle cx="700" cy="${horizon - 60}" r="44"/><circle cx="820" cy="${horizon - 72}" r="52"/><circle cx="960" cy="${horizon - 58}" r="46"/><circle cx="1100" cy="${horizon - 74}" r="50"/><circle cx="1230" cy="${horizon - 62}" r="44"/></g>`;
        mid += figure(930, horizon - 30, 130, '#1c1008', 'stand') + figure(1040, horizon - 30, 120, '#1c1008', 'stand');
        mid += birds(4, 1400, 300, 621, '#181020');
      } else {
        mid += `<rect x="760" y="${horizon - 120}" width="400" height="30" fill="#3a2c3e"/><rect x="790" y="${horizon - 90}" width="340" height="180" fill="#2c2038"/>`;
        mid += figure(960, horizon - 122, 118, '#1c1008', 'stand');
        mid += stars(80, 420, 631, 0.9);
        mid += `<circle cx="1440" cy="280" r="36" fill="#f0e6c8" opacity=".95"/>`;
      }
      return { bg, mid, fg: fgFrame(P, 619, '#33260f') };
    }
  },

  Daniel_7: {
    story: 'Daniel', act: 7, id: 'four_beasts', chapter: 'Four Beasts', pal: { ...DANIEL_PAL, skyTop: '#0a0a1c', skyMid: '#1c2a4a', skyLow: '#3a4a66' }, materials: DANIEL_MATERIALS,
    artDirection: 'Four Beasts — a night vision: a storm-tossed sea, four kingdoms rising as beasts, and the Ancient of Days on a flaming throne.',
    panels: {
      a: { seed: 71, light: { x: 960, y: 190, r: 460, disc: false, glowOp: 0.12 }, art: 'Wide establishing shot: a night sea under four winds; lightning splits the sky.' },
      b: { seed: 72, light: { x: 700, y: 210, r: 480, disc: false, glowOp: 0.12 }, art: 'Core action: four beasts rise from the waves — a winged lion, a lopsided bear, a four-winged leopard, an iron-horned horror.' },
      c: { seed: 73, light: { x: 1180, y: 300, r: 560, disc: false, glowOp: 0.34 }, art: 'Resolution: the Ancient of Days — a throne of fire above the sea, ten thousand times ten thousand attending.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 560;
      const bg = sky(P, this.panels[panel].light)
        + stars(110, 460, 711, 0.9)
        + cloud(500, 160, 80, '#0c0e18', 0.6) + cloud(1300, 200, 70, '#0c0e18', 0.55) + cloud(900, 120, 60, '#0c0e18', 0.4)
        + ground(horizon, '#14202c') + riverBand(horizon, 200, '#182a3c', '#4a6a86', 712);
      let mid = '';
      if (panel === 'a') {
        mid += `<path d="M520 90 L470 240 L510 240 L450 380 L560 210 L515 210 L560 90 Z" fill="#f0e6c4" opacity=".85"/>`;
        for (let i = 0; i < 7; i += 1) { const x = 160 + i * 250; mid += `<path d="M${x} ${horizon + 60} q40 -30 80 0 q40 30 80 0" fill="none" stroke="#4a6a86" stroke-width="5" opacity=".5"/>`; }
        mid += birds(6, 1500, 280, 713, '#0c0e18');
      } else if (panel === 'b') {
        mid += beast(340, horizon + 80, 1.0, '#101822', 'winged') + beast(760, horizon + 96, 0.9, '#141a24', 'bear')
          + beast(1180, horizon + 76, 0.95, '#101822', 'leopard') + beast(1580, horizon + 100, 1.05, '#0c121c', 'iron');
        mid += `<path d="M300 ${horizon + 130} h200 M700 ${horizon + 150} h220 M1080 ${horizon + 120} h240 M1480 ${horizon + 150} h220" stroke="#4a6a86" stroke-width="5" opacity=".45"/>`;
      } else {
        mid += `<circle cx="1180" cy="330" r="210" fill="url(#fireGlow)" opacity=".95"/><circle cx="1180" cy="330" r="120" fill="url(#fireGlow)"/>`;
        mid += `<g transform="translate(1180 330)"><rect x="-90" y="-30" width="180" height="60" rx="18" fill="#f5d88a" opacity=".95"/><rect x="-108" y="-44" width="24" height="88" rx="10" fill="#e8b04b"/><rect x="84" y="-44" width="24" height="88" rx="10" fill="#e8b04b"/><circle cx="0" cy="-70" r="26" fill="#f5e6c4" opacity=".95"/></g>`;
        for (let i = 0; i < 16; i += 1) { const a = r() * Math.PI * 2, rr = 240 + r() * 160; mid += `<circle cx="${round(1180 + Math.cos(a) * rr)}" cy="${round(330 + Math.sin(a) * rr * 0.5)}" r="${round(pick(r, 2.5, 5))}" fill="#f0e6c4" opacity=".7"/>`; }
        mid += `<path d="M880 ${horizon + 150} h600" stroke="#e8842a" stroke-width="7" opacity=".5"/>`;
      }
      return { bg, mid, fg: fgFrame(P, 719, '#0e1a26') };
    }
  },

  Daniel_8: {
    story: 'Daniel', act: 8, id: 'ram_goat', chapter: 'The Ram and the Goat', pal: DANIEL_PAL, materials: DANIEL_MATERIALS,
    artDirection: 'The Ram and the Goat — the vision at the Ulai canal in the citadel of Susa: a two-horned ram by the water, a swift goat from the west.',
    panels: {
      a: { seed: 81, light: { x: 700, y: 220, r: 480, disc: true, discR: 58, glowOp: 0.26 }, art: 'Wide establishing shot: the citadel of Susa above the Ulai canal at evening.' },
      b: { seed: 82, light: { x: 1200, y: 210, r: 500, disc: true, discR: 56, glowOp: 0.22 }, art: 'Core action: the ram butts toward north, south and west by the water; the goat appears from the west.' },
      c: { seed: 83, light: { x: 420, y: 250, r: 460, disc: false, glowOp: 0.16 }, art: 'Resolution: the goat crosses the earth without touching the ground; the ram falls and the goat grows great.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 590;
      const bg = sky(P, this.panels[panel].light)
        + stars(40, 320, 811, 0.5)
        + cloud(460, 180, 60, '#ffffff', 0.12) + cloud(1380, 150, 52, '#ffffff', 0.1)
        + towers(1300, horizon - 30, 4, 812, '#2c2038', 110, 250)
        + ziggurat(380, horizon - 6, 240, 150, '#241a2e')
        + ground(horizon, P.ground) + groundTexture(horizon, '#241a10', 813)
        + riverBand(horizon + 190, 150, '#2c4a56', '#6a9aa8', 814);
      let mid = '';
      const ram = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-40 0 q-6 -40 24 -46 q30 -8 50 6 q26 -14 34 4 q-16 2 -22 12 q10 24 -12 30 q-36 8 -74 -6 z" fill="#3a2a1c"/><path d="M6 -44 q-22 -22 -40 -14 q18 2 24 16 z M14 -46 q-8 -26 -30 -30 q14 10 14 28 z" fill="#c9a25a"/><circle cx="52" cy="-38" r="9" fill="#3a2a1c"/></g>`;
      const goat = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M-44 0 q-4 -34 20 -40 q26 -6 44 4 q30 -30 60 -34 q-16 16 -14 30 q30 -8 44 2 q-26 8 -34 24 q-8 18 -34 20 q-44 4 -86 -6 z" fill="#2c2038"/><path d="M30 -38 l28 -22 l-4 24 z" fill="#c9a25a"/><circle cx="58" cy="-32" r="8" fill="#2c2038"/></g>`;
      if (panel === 'a') {
        mid += reeds(1500, horizon + 214, 14, 815, '#4a5a34');
        mid += figure(960, horizon + 240, 110, '#1c1008', 'kneel');
        mid += riverBand(horizon + 150, 60, '#2c4a56', '#6a9aa8', 816);
      } else if (panel === 'b') {
        mid += ram(760, horizon + 250, 1.4, false) + ram(1000, horizon + 270, 1.0, true);
        mid += goat(1480, horizon + 230, 1.3, true);
        mid += reeds(300, horizon + 230, 10, 817, '#4a5a34');
      } else {
        mid += goat(900, horizon + 180, 1.6, true) + `<path d="M1150 ${horizon + 150} q60 -60 160 -70" stroke="#2c2038" stroke-width="4" stroke-dasharray="8 14" fill="none" opacity=".7"/>`;
        mid += `<g transform="translate(620 ${horizon + 280})" opacity=".9"><ellipse cx="0" cy="0" rx="70" ry="26" fill="#3a2a1c"/><path d="M-30 -10 q-20 -18 -38 -14 q16 2 22 16 z M-6 -14 q-6 -24 -26 -30 q12 12 10 30 z" fill="#c9a25a"/></g>`;
        mid += reeds(1600, horizon + 240, 8, 818, '#4a5a34');
      }
      return { bg, mid, fg: fgFrame(P, 819, '#33260f') };
    }
  },

  Daniel_9: {
    story: 'Daniel', act: 9, id: 'seventy_weeks', chapter: 'Seventy Weeks', pal: { ...DANIEL_PAL, skyTop: '#160e20', skyMid: '#4a2c3a', skyLow: '#8a5a44' }, materials: DANIEL_MATERIALS,
    artDirection: 'Seventy Weeks — Daniel praying in the ruins of Jerusalem at dusk, and Gabriel coming in swift flight at the time of the evening sacrifice.',
    panels: {
      a: { seed: 91, light: { x: 620, y: 240, r: 460, disc: false, glowOp: 0.2 }, art: 'Wide establishing shot: the broken walls and gate of Jerusalem under a dusky sky.' },
      b: { seed: 92, light: { x: 960, y: 200, r: 500, disc: false, glowOp: 0.2 }, art: 'Core action: Daniel kneels at a ruined altar of unhewn stones, praying and confessing; incense smoke rises.' },
      c: { seed: 93, light: { x: 1280, y: 280, r: 560, disc: true, discR: 62, glowOp: 0.4 }, art: 'Resolution: Gabriel comes in swift flight at the evening sacrifice — a winged figure radiant at dawn.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 580;
      const bg = sky(P, this.panels[panel].light)
        + stars(70, 380, 911, 0.7)
        + cloud(480, 170, 64, '#ffffff', 0.1) + cloud(1400, 150, 56, '#ffffff', 0.09)
        + brokenWall(160, horizon - 40, 912, '#33281e')
        + hills('#2a2016', horizon - 10, 26, 913, 0.85)
        + ground(horizon, P.ground) + groundTexture(horizon, '#241a10', 914);
      let mid = '';
      if (panel === 'a') {
        mid += brokenWall(880, horizon + 20, 915, '#3a2e20');
        mid += `<rect x="1020" y="${horizon - 66}" width="120" height="96" fill="#2c2218"/><path d="M1040 ${horizon + 30} v-56 a40 40 0 0 1 80 0 v56 z" fill="#181008"/>`;
        mid += cairn(300, horizon + 200, 40, '#544a38') + cairn(620, horizon + 260, 34, '#4c4434');
        mid += figure(1700, horizon + 200, 96, '#1c1008', 'walk');
      } else if (panel === 'b') {
        mid += `<g fill="#544a38"><ellipse cx="920" cy="${horizon + 180}" rx="90" ry="26"/><ellipse cx="860" cy="${horizon + 150}" rx="56" ry="22"/><ellipse cx="980" cy="${horizon + 156}" rx="48" ry="18"/></g>`;
        mid += smoke(920, horizon + 130, 921, '#c9b490');
        mid += figure(1060, horizon + 214, 118, '#1c1008', 'kneel');
        mid += cairn(420, horizon + 240, 42, '#544a38');
      } else {
        mid += `<circle cx="1280" cy="300" r="190" fill="url(#fireGlow)" opacity=".9"/>`;
        mid += `<g transform="translate(1280 300)"><path d="M0 -60 q-70 -80 -150 -60 q50 20 70 60 q-70 -20 -120 20 q60 -4 100 26 q-20 40 20 60 q0 -40 30 -60 q30 20 30 60 q40 -20 20 -60 q40 -30 100 -26 q-50 -40 -120 -20 q20 -40 70 -60 q-80 -20 -150 60 z" fill="#f5e6c4" opacity=".92"/><circle cx="0" cy="-70" r="22" fill="#f5e6c4"/></g>`;
        mid += brokenWall(200, horizon + 10, 922, '#33281e');
        mid += `<rect x="1560" y="${horizon - 90}" width="240" height="100" fill="#3a2e20"/><path d="M1560 ${horizon - 90} h240 M1560 ${horizon - 60} h240 M1560 ${horizon - 30} h240" stroke="#241a10" stroke-width="6"/>`;
      }
      return { bg, mid, fg: fgFrame(P, 919, '#33220f') };
    }
  },

  Daniel_10: {
    story: 'Daniel', act: 10, id: 'final_vision', chapter: 'Final Vision', pal: { ...DANIEL_PAL, skyTop: '#0e1220', skyMid: '#2c3a54', skyLow: '#7a6a54' }, materials: DANIEL_MATERIALS,
    artDirection: 'Final Vision — the Tigris riverbank at dawn: Daniel receives the sealed message and is told to go his way till the end.',
    panels: {
      a: { seed: 101, light: { x: 560, y: 240, r: 480, disc: true, discR: 60, glowOp: 0.3 }, art: 'Wide establishing shot: the great river Tigris at dawn, reeds along the banks, distant hills.' },
      b: { seed: 102, light: { x: 1000, y: 260, r: 560, disc: false, glowOp: 0.36 }, art: 'Core action: a radiant figure in linen above the river speaks; the men with Daniel flee and hide.' },
      c: { seed: 103, light: { x: 1440, y: 260, r: 470, disc: true, discR: 56, glowOp: 0.3 }, art: 'Resolution: the message is sealed — a scroll glow above quiet water, a man resting on the bank.' }
    },
    build(panel, r) {
      const P = this.pal;
      const horizon = 570;
      const bg = sky(P, this.panels[panel].light)
        + stars(60, 340, 1011, 0.6)
        + cloud(520, 180, 62, '#ffffff', 0.14) + cloud(1380, 150, 54, '#ffffff', 0.11)
        + hills('#2a2016', horizon - 40, 44, 1013)
        + ground(horizon, P.ground) + groundTexture(horizon, '#241a10', 1014)
        + riverBand(horizon + 200, 180, '#22384a', '#5a86a0', 1015);
      let mid = '';
      if (panel === 'a') {
        mid += reeds(140, horizon + 226, 16, 1016, '#4a5a34') + reeds(1560, horizon + 230, 12, 1017, '#4a5a34');
        mid += birds(5, 900, 260, 1018, '#20281a');
        mid += figure(1240, horizon + 230, 100, '#1c1008', 'stand');
      } else if (panel === 'b') {
        mid += `<circle cx="1000" cy="260" r="230" fill="url(#fireGlow)" opacity=".95"/>`;
        mid += `<g transform="translate(1000 280)" fill="#f5e6c4" opacity=".95"><rect x="-38" y="-60" width="76" height="120" rx="30"/><circle cx="0" cy="-92" r="26"/><path d="M-38 -20 l-30 60 M38 -20 l30 60 M-30 -50 l-26 30 M30 -50 l26 30" stroke="#f5e6c4" stroke-width="16" stroke-linecap="round"/></g>`;
        mid += figure(420, horizon + 280, 104, '#14100a', 'walk') + figure(560, horizon + 300, 96, '#14100a', 'walk');
        mid += reeds(1600, horizon + 240, 10, 1019, '#4a5a34');
      } else {
        mid += scrollGlow(1180, 300, 42);
        mid += reeds(140, horizon + 226, 14, 1021, '#4a5a34');
        mid += figure(760, horizon + 280, 96, '#1c1008', 'hunch');
      }
      return { bg, mid, fg: fgFrame(P, 1022, '#26301c') };
    }
  }
};

/* ── assembly & write ───────────────────────────────────────── */
const PANEL_FOLDERS = { a: 'a_establish', b: 'b_core_action', c: 'c_resolve' };
const PANEL_LETTERS = { a: 'A', b: 'B', c: 'C' };

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;'); }

function wrap(label, metadata, defsAndBody) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" role="img" aria-label="${esc(label)}"><metadata>${esc(JSON.stringify(metadata))}</metadata>${defsAndBody}</svg>`;
}

function writeScene(spec) {
  const num = String(spec.act).padStart(2, '0');
  const folder = path.join(ROOT, spec.story, 'assets', 'svg', `act_${num}_${spec.id}`);
  const stem = `${spec.story.toLowerCase()}_act${spec.act}`;
  let count = 0;
  for (const p of ['a', 'b', 'c']) {
    const panel = spec.build(p, mulberry32(spec.panels[p].seed));
    const dir = path.join(folder, PANEL_FOLDERS[p]);
    fs.mkdirSync(dir, { recursive: true });
    const common = { story: spec.story, act: spec.act, chapter: spec.chapter, seed: spec.panels[p].seed, materials: spec.materials };
    const files = {
      background: [`${stem}_${p}_background.svg`, {
        ...common, scene: PANEL_LETTERS[p], layer: 'background', artDirection: spec.panels[p].art
      }, panel.bg],
      middle_ground: [`${stem}_${p}_middle_ground.svg`, {
        ...common, scene: PANEL_LETTERS[p], layer: 'middle-ground', characters: false
      }, panel.mid],
      foreground: [`${stem}_${p}_foreground.svg`, {
        ...common, scene: PANEL_LETTERS[p], layer: 'foreground', artDirection: spec.panels[p].art
      }, panel.fg]
    };
    for (const [layer, [file, meta, body]] of Object.entries(files)) {
      const label = `${spec.story} act ${spec.act} ${spec.chapter} ${layer.replace('_', ' ')} (panel ${PANEL_LETTERS[p]})`;
      fs.writeFileSync(path.join(dir, file), wrap(label, meta, body) + '\n');
      count += 1;
    }
  }
  return count;
}

const target = process.argv[2] || 'all';
let total = 0;
for (const [key, spec] of Object.entries(SCENES)) {
  if (target !== 'all' && target !== spec.story) continue;
  const n = writeScene(spec);
  total += n;
  console.log(`${spec.story} act ${spec.act} (${spec.id} — ${spec.chapter}): ${n} SVGs`);
}
console.log(`Total: ${total} SVGs written.`);
