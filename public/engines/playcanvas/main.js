'use strict';
/* Warshty — PlayCanvas edition: 10 interactive workshops mirroring main site.
   Open-source engine locally, no cloud account, generated sounds (no music). */
const canvas = document.getElementById('app');
const app = new pc.Application(canvas, {
  mouse: new pc.Mouse(canvas), touch: new pc.TouchDevice(canvas), keyboard: new pc.Keyboard(window),
});
app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
app.setCanvasResolution(pc.RESOLUTION_AUTO);
window.addEventListener('resize', () => app.resizeCanvas());
// Vibrant cosmic palette (shared with the HUD CSS in index.html)
const COSMIC = { nebula: '#12002e', nebula2: '#2a0057', violet: '#7c1d9e', magenta: '#e0218a',
  pink: '#ff4fd8', electric: '#2e6bff', sky: '#38c8ff', ice: '#b9f2ff' };
const hexColor = hex => new pc.Color().fromString(hex);
app.scene.ambientLight = new pc.Color(0.45, 0.32, 0.68); // violet nebula ambience, kept bright for readability
app.scene.fog.type = pc.FOG_LINEAR;
app.scene.fog.color = hexColor(COSMIC.nebula2);
app.scene.fog.start = 17; app.scene.fog.end = 40; // gentle depth haze, stations stay clear
app.start();

const mat = (r, g, b, e) => {
  const m = new pc.StandardMaterial();
  m.diffuse = new pc.Color(r, g, b);
  if (e) { m.emissive = new pc.Color(e[0], e[1], e[2]); m.emissiveIntensity = 1.5; }
  m.metalness = 0.3; m.gloss = 0.55; m.update();
  return m;
};
const matHex = (diffuse, emissive) => { // cosmic material straight from the palette
  const d = hexColor(diffuse), e = emissive ? hexColor(emissive) : null;
  return mat(d.r, d.g, d.b, e ? [e.r, e.g, e.b] : undefined);
};
// Semantic task colours (green=done, red=fault, gold=jewellery, leaf=crops) stay
// distinguishable, tinted into the cosmic palette; everything else is palette-native.
const M = {
  floor: mat(0.11, 0.03, 0.27), wall: matHex(COSMIC.nebula2), steel: mat(0.62, 0.72, 0.92),
  dark: matHex(COSMIC.nebula), neon: matHex(COSMIC.electric, COSMIC.sky), gold: mat(0.85, 0.55, 0.15, [0.95, 0.45, 0.35]),
  green: mat(0.08, 0.72, 0.42, [0.10, 0.90, 0.52]), red: matHex(COSMIC.magenta, COSMIC.pink),
  car: matHex(COSMIC.electric, COSMIC.violet), tire: mat(0.07, 0.02, 0.16), box: mat(0.62, 0.36, 0.72),
  screen: matHex(COSMIC.nebula, COSMIC.sky), white: matHex(COSMIC.ice),
  pink: matHex(COSMIC.pink, COSMIC.magenta), purple: matHex(COSMIC.violet, COSMIC.magenta),
  orange: mat(0.95, 0.45, 0.12, [0.85, 0.30, 0.20]), leaf: mat(0.10, 0.72, 0.38, [0.05, 0.55, 0.35]),
  soil: mat(0.30, 0.11, 0.34), water: matHex(COSMIC.electric, COSMIC.sky),
  gemR: matHex(COSMIC.magenta, COSMIC.pink), gemB: matHex(COSMIC.electric, COSMIC.sky),
  gemG: mat(0.08, 0.85, 0.48, [0.10, 0.95, 0.55]), glass: matHex(COSMIC.ice, COSMIC.sky),
  magenta: matHex(COSMIC.magenta, COSMIC.pink), electric: matHex(COSMIC.electric, COSMIC.sky),
  ice: matHex(COSMIC.ice, COSMIC.sky),
};
function part(parent, type, material, x, y, z, sx, sy, sz, rx, ry, rz) {
  const e = new pc.Entity();
  e.addComponent('render', { type, material });
  e.setLocalPosition(x, y, z); e.setLocalScale(sx, sy, sz);
  if (rx || ry || rz) e.setLocalEulerAngles(rx || 0, ry || 0, rz || 0);
  parent.addChild(e); return e;
}
const root = new pc.Entity('workshop'); app.root.addChild(root);
// Room
part(root, 'box', M.floor, 0, -0.1, 0, 22, 0.2, 16);
part(root, 'box', M.wall, 0, 3.5, -8, 22, 7, 0.3);
part(root, 'box', M.wall, -11, 3.5, 0, 0.3, 7, 16);
part(root, 'box', M.wall, 11, 3.5, 0, 0.3, 7, 16);
for (let i = -3; i <= 3; i++) part(root, 'box', i % 2 ? M.pink : M.neon, i * 3, 0.02, 0, 0.08, 0.04, 15);
part(root, 'box', M.magenta, 0, 6.85, -7.8, 22, 0.12, 0.08); // nebula trim on the back wall
part(root, 'box', M.electric, 0, 0.18, -7.8, 22, 0.12, 0.08);
for (let i = 0; i < 42; i++) { // deterministic star dots on the back wall (cosmic backdrop)
  const sx = -10 + ((i * 37) % 200) / 10, sy = 0.7 + ((i * 53) % 58) / 10, ss = 0.05 + (i % 3) * 0.03;
  part(root, 'sphere', [M.ice, M.pink, M.neon][i % 3], sx, sy, -7.82, ss, ss, ss);
}
for (let i = -2; i <= 2; i++) {
  part(root, 'cylinder', M.dark, i * 4, 6.4, 0, 0.06, 1.2, 0.06);
  part(root, 'sphere', i % 2 ? M.pink : M.ice, i * 4, 5.75, 0, 0.45, 0.45, 0.45);
  const l = new pc.Entity();
  l.addComponent('light', { type: 'point', color: hexColor([COSMIC.pink, COSMIC.sky, COSMIC.electric][(i + 2) % 3]), intensity: 0.7, range: 13 });
  l.setLocalPosition(i * 4, 5.6, 0); root.addChild(l);
}
const sun = new pc.Entity();
sun.addComponent('light', { type: 'directional', color: hexColor(COSMIC.ice), intensity: 1.15, castShadows: true, shadowResolution: 1024 });
sun.setLocalEulerAngles(50, -35, 0); root.addChild(sun);
const sparks = [];
function burst(x, y, z, material) {
  for (let i = 0; i < 14; i++) {
    const s = part(root, 'sphere', material || M.gold, x, y, z, 0.09, 0.09, 0.09);
    sparks.push({ e: s, v: new pc.Vec3((Math.random() - .5) * 3, Math.random() * 3, (Math.random() - .5) * 3), life: 0.7 });
  }
}
// Sound: generated effects only, no music
let audio = null, muted = false;
function tone(freq, dur, type, vol, slide) {
  if (muted) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, audio.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, audio.currentTime + dur);
    g.gain.setValueAtTime(vol || 0.1, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch (_) {}
}
const sfx = {
  click: () => tone(660, .08, 'triangle', .06), key: () => tone(1200 + Math.random() * 400, .04, 'square', .025),
  ok: () => { tone(880, .15, 'triangle', .1); setTimeout(() => tone(1174, .2, 'triangle', .1), 110); },
  err: () => tone(180, .25, 'sawtooth', .07, 120), badge: () => [1046, 1318, 1568].forEach((f, i) => setTimeout(() => tone(f, .35, 'triangle', .11), i * 150)),
  motor: () => tone(90, .8, 'sawtooth', .06, 220), sew: () => { for (let i = 0; i < 6; i++) setTimeout(() => tone(300, .05, 'square', .05), i * 90); },
  weld: () => tone(2400, .3, 'sawtooth', .03, 400), water: () => tone(500, .6, 'sine', .05, 900),
  steam: () => tone(1600, .5, 'sine', .03, 700), lift: () => tone(140, .7, 'triangle', .08, 260),
  hammer: () => tone(220, .12, 'square', .12, 90),
};

// ---------- 3D stations (one per workshop) ----------
const S = {}; // id -> {entity, refs, animate(dt,t,k)}
function station(id) { const e = new pc.Entity(id); e.enabled = false; root.addChild(e); S[id] = { entity: e, refs: {} }; return e; }

// 1 Software: desk, big screen, motor + lamp driven by code
{ const e = station('software'), r = S.software.refs;
  part(e, 'box', M.steel, 0, 0.5, -1, 6, 1, 2.4);
  part(e, 'box', M.dark, -2.2, 2.6, -2.2, 3.6, 2.4, 0.15);
  r.screen = part(e, 'box', M.screen, -2.2, 2.6, -2.1, 3.3, 2.1, 0.06);
  for (let i = 0; i < 5; i++) part(e, 'box', M.green, -3.4 + (i % 2) * .7, 3.3 - i * .36, -2.05, 1.6 - (i % 3) * .4, .13, .03);
  part(e, 'box', M.dark, -2.2, 1.15, -0.6, 2.6, .12, .9); // keyboard
  r.motorBase = part(e, 'cylinder', M.steel, 2.6, 1.35, -1, 1.1, .7, 1.1);
  r.fan = new pc.Entity(); r.fan.setLocalPosition(2.6, 2.25, -1); e.addChild(r.fan);
  for (let i = 0; i < 3; i++) part(r.fan, 'box', M.neon, 0, .55, 0, .28, 1.1, .08, 0, 0, i * 120).setLocalPosition(Math.sin(i * 2.09) * .5, Math.cos(i * 2.09) * .5, 0);
  part(r.fan, 'sphere', M.gold, 0, 0, 0, .45, .45, .45);
  part(e, 'cylinder', M.dark, 4.6, 1.8, -1, .12, 1.7, .12);
  r.lamp = part(e, 'sphere', M.dark, 4.6, 2.9, -1, .65, .65, .65);
  r.speed = 0; r.lampOn = false;
  S.software.animate = (dt, t) => { r.fan.rotateLocal(0, 0, r.speed * 4.5 * dt); };
}
// 2 AI: sorting conveyor, scanner arch, good/defect bins, products
{ const e = station('ai'), r = S.ai.refs;
  part(e, 'box', M.dark, 0, .5, -1, 9, .25, 1.6);
  for (let i = 0; i < 8; i++) part(e, 'cylinder', M.steel, -4 + i * 1.15, .35, -1, .18, 1.4, .18, 90);
  part(e, 'box', M.purple, -0.6, 2.5, -1, .35, 3.4, .35); part(e, 'box', M.purple, 0.6, 2.5, -1, .35, 3.4, .35);
  part(e, 'box', M.purple, 0, 4.2, -1, 1.6, .4, 1.8);
  r.scan = part(e, 'box', M.neon, 0, 2.4, -1, .06, 3.2, 1.5);
  r.goodBin = part(e, 'box', M.green, 4.8, .7, 1.6, 1.8, 1.4, 1.8);
  r.badBin = part(e, 'box', M.red, 4.8, .7, -3.4, 1.8, 1.4, 1.8);
  r.items = [];
  for (let i = 0; i < 6; i++) r.items.push(part(e, i % 2 ? 'sphere' : 'box', i % 2 ? M.red : M.box, -4 + i * 1.5, 1.05, -1, .62, .62, .62));
  r.running = false;
  S.ai.animate = (dt, t) => { r.scan.enabled = Math.sin(t * 5) > -0.4;
    if (r.running) r.items.forEach((it, i) => { const x = -4.5 + ((t * 1.6 + i * 1.6) % 9.6);
      it.setLocalPosition(x, 1.05 + (x > 4 ? Math.abs(Math.sin(t * 3 + i)) * .5 : 0), -1 + (x > 4 ? (i % 2 ? -1.6 : 1.7) * Math.min(1, (x - 4) * 2) : 0)); }); };
}
// 3 Fashion: sewing machine, table, fabric, dress form
{ const e = station('fashion'), r = S.fashion.refs;
  part(e, 'box', M.white, -1, .55, -1, 6.5, 1.1, 2.6);
  r.fabric = part(e, 'box', M.pink, -2.2, 1.16, -1, 3.2, .08, 1.9);
  part(e, 'box', M.steel, -3.4, 1.65, -1.6, .5, 1.1, .6);
  part(e, 'box', M.steel, -2.3, 2.05, -1.6, 2.4, .45, .55);
  r.needle = part(e, 'cylinder', M.neon, -1.35, 1.55, -1.6, .07, .8, .07);
  r.wheel = part(e, 'cylinder', M.gold, -3.75, 2.05, -1.6, .7, .14, .7, 0, 0, 90);
  for (let i = 0; i < 7; i++) part(e, 'sphere', M.white, -3.5 + i * .45, 1.23, -.55, .09, .09, .09);
  part(e, 'cylinder', M.dark, 3.2, 1, -1, .14, 2, .14);
  r.dress = part(e, 'cone', M.pink, 3.2, 2.1, -1, 1.7, 2.3, 1.7); r.dress.enabled = false;
  part(e, 'sphere', M.box, 3.2, 3.45, -1, .5, .55, .5);
  r.sewing = false;
  S.fashion.animate = (dt, t) => { if (r.sewing) { r.needle.setLocalPosition(-1.35, 1.55 + Math.sin(t * 22) * .22, -1.6); r.wheel.rotateLocal(0, 300 * dt, 0); }
    if (r.dress.enabled) r.dress.rotateLocal(0, 35 * dt, 0); };
}
// 4 Automotive EV
{ const e = station('automotive'), r = S.automotive.refs;
  part(e, 'box', M.dark, 0, .12, .5, 7.5, .24, 4.2);
  r.body = part(e, 'box', M.car, 0, 1.25, .5, 5.6, .95, 2.3);
  part(e, 'box', M.screen, -.2, 2.05, .5, 2.9, .75, 2.05);
  r.wheels = [[-1.9, -.62], [1.9, -.62], [-1.9, 1.62], [1.9, 1.62]].map(([x, z]) => part(e, 'cylinder', M.tire, x, .55, z, 1.05, .35, 1.05, 90));
  r.battery = part(e, 'box', M.red, 0, .5, .5, 3.6, .34, 1.7);
  r.motor = part(e, 'cylinder', M.orange, 2.2, .85, .5, .8, 1.2, .8, 0, 0, 90);
  r.inverter = part(e, 'box', M.purple, 1.2, .95, .5, .9, .5, 1.1);
  part(e, 'box', M.steel, 4.6, 1.1, -1.6, .8, 2.2, .6); part(e, 'box', M.screen, 4.6, 1.55, -1.28, .6, .7, .06);
  r.fault = part(e, 'sphere', M.red, 2.55, 2.0, .5, .36, .36, .36);
  r.partOut = 0; r.fixed = false;
  S.automotive.animate = (dt, t) => { const o = r.partOut;
    r.battery.setLocalPosition(0, .5 - o * .1, .5 + o * 2.6); r.motor.setLocalPosition(2.2, .85 + o * .5, .5 + o * 2.2);
    r.inverter.setLocalPosition(1.2, .95 + o * .8, .5 + o * 2.4);
    r.fault.enabled = !r.fixed && Math.sin(t * 6) > 0;
    if (r.fixed) r.wheels.forEach(w => w.rotateLocal(0, 160 * dt, 0)); };
}
// 5 Robotics: arm + wiring board
{ const e = station('robotics'), r = S.robotics.refs;
  part(e, 'box', M.steel, -3.4, .5, -1.6, 3.6, 1, 2.4);
  part(e, 'box', M.dark, 1.2, .45, -1.6, 5, .18, 1.1);
  const base = new pc.Entity(); base.setLocalPosition(-3.4, 1, -1.6); e.addChild(base);
  part(base, 'cylinder', M.gold, 0, .25, 0, .95, .5, .95);
  r.shoulder = new pc.Entity(); r.shoulder.setLocalPosition(0, .55, 0); base.addChild(r.shoulder);
  part(r.shoulder, 'box', M.steel, 0, .85, 0, .44, 1.7, .44);
  r.elbow = new pc.Entity(); r.elbow.setLocalPosition(0, 1.7, 0); r.shoulder.addChild(r.elbow);
  part(r.elbow, 'sphere', M.neon, 0, 0, 0, .58, .58, .58);
  part(r.elbow, 'box', M.steel, 0, .7, 0, .34, 1.4, .34);
  part(r.elbow, 'box', M.dark, -.22, 1.65, 0, .12, .55, .12); part(r.elbow, 'box', M.dark, .22, 1.65, 0, .12, .55, .12);
  r.crates = [0, 1, 2].map(i => part(e, 'box', M.box, -.6 + i * 1.6, .85, -1.6, .62, .62, .62));
  part(e, 'box', M.dark, 4.4, 2, -3.2, 2.6, 3, .18); // wiring board
  r.wireLeds = [M.red, M.neon, M.orange, M.green].map((m, i) => part(e, 'sphere', m, 3.7 + (i % 2) * 1.4, 2.9 - Math.floor(i / 2) * 1.3, -3.05, .3, .3, .3));
  r.on = false;
  S.robotics.animate = (dt, t) => { const k = r.on ? 1 : .12;
    r.shoulder.setLocalEulerAngles(0, Math.sin(t * .8) * 32 * k, -16 - Math.sin(t * 1.1) * 18 * k);
    r.elbow.setLocalEulerAngles(0, 0, 40 + Math.sin(t * 1.3) * 26 * k);
    if (r.on) r.crates.forEach((c, i) => c.setLocalPosition(-1 + ((t * 1.2 + i * 1.7) % 5), .85, -1.6)); };
}

// 6 Jewelry: bench, ring torus, gems, hammer
{ const e = station('jewelry'), r = S.jewelry.refs;
  part(e, 'box', M.soil, 0, .55, -1.2, 6, 1.1, 2.6);
  part(e, 'cylinder', M.dark, 0, 1.35, -1.2, 1.5, .5, 1.5);
  r.ring = part(e, 'torus', M.gold, 0, 2.5, -1.2, 1.9, 1.9, 1.9, 18, 0, 0);
  r.metal = part(e, 'box', M.steel, -2.6, 1.3, -1.2, 1.1, .35, .8);
  r.hammer = new pc.Entity(); r.hammer.setLocalPosition(-2.6, 2.4, -1.2); e.addChild(r.hammer);
  part(r.hammer, 'cylinder', M.soil, 0, .5, 0, .14, 1.2, .14, 0, 0, 28);
  part(r.hammer, 'box', M.steel, -.32, 1.05, 0, .75, .42, .42);
  r.gems = [];
  const gm = [M.gemR, M.gemB, M.gemG, M.gemR, M.gemB];
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2;
    const g = part(e, 'sphere', gm[i], Math.cos(a) * .95, 2.5 + Math.sin(a) * .95, -1.05, .34, .4, .34);
    g.enabled = false; r.gems.push(g); }
  r.hammering = 0; r.polished = false;
  S.jewelry.animate = (dt, t) => { r.ring.rotateLocal(0, (r.polished ? 60 : 14) * dt, 0);
    r.hammer.setLocalEulerAngles(0, 0, r.hammering > 0 ? Math.sin(t * 14) * 26 : 0); if (r.hammering > 0) r.hammering -= dt; };
}
// 7 Energy: solar panels, reactor dome, gauges tower
{ const e = station('energy'), r = S.energy.refs;
  r.panels = [];
  for (let i = 0; i < 3; i++) { const p = new pc.Entity(); p.setLocalPosition(-4.4 + i * 2.6, .9, -2.4); e.addChild(p);
    part(p, 'cylinder', M.steel, 0, -.45, 0, .14, .9, .14);
    const face = part(p, 'box', M.screen, 0, .35, 0, 2.3, .1, 1.7);
    for (let gI = 0; gI < 3; gI++) part(p, 'box', M.neon, -.7 + gI * .7, .42, 0, .05, .04, 1.6);
    r.panels.push(p); }
  part(e, 'cylinder', M.white, 4.2, 1.1, -2.6, 2.6, 2.2, 2.6);
  part(e, 'sphere', M.white, 4.2, 2.2, -2.6, 2.6, 1.7, 2.6);
  r.core = part(e, 'sphere', M.orange, 4.2, 1.5, -1.15, .8, .8, .3);
  part(e, 'cylinder', M.steel, 6.3, 2, -3.4, .9, 4, .9);
  r.steam = [0, 1, 2].map(i => part(e, 'sphere', M.white, 6.3, 4.3 + i * .7, -3.4, .6 + i * .25, .6 + i * .25, .6 + i * .25));
  part(e, 'sphere', M.gold, -6.5, 5.2, -5, 1.1, 1.1, 1.1); // sun
  r.angle = 10;
  S.energy.animate = (dt, t) => { r.panels.forEach(p => p.setLocalEulerAngles(-r.angle, 0, 0));
    r.steam.forEach((s, i) => { const y = 4.2 + ((t * .7 + i * .8) % 2.4); s.setLocalPosition(6.3 + Math.sin(t + i) * .2, y, -3.4); s.enabled = y < 6.4; });
    r.core.enabled = Math.sin(t * 4) > -0.6; };
}
// 8 Culinary: kitchen counter, pot, ingredients, plate
{ const e = station('culinary'), r = S.culinary.refs;
  part(e, 'box', M.white, 0, .55, -1.4, 8, 1.1, 2.6);
  part(e, 'box', M.dark, -1.8, 1.16, -1.4, 2.2, .1, 1.8); // stove
  r.flame = part(e, 'cone', M.orange, -1.8, 1.45, -1.4, .9, .6, .9); r.flame.enabled = false;
  r.pot = part(e, 'cylinder', M.steel, -1.8, 1.75, -1.4, 1.7, .95, 1.7);
  r.soup = part(e, 'cylinder', M.orange, -1.8, 2.22, -1.4, 1.45, .08, 1.45);
  r.steam = [0, 1, 2].map(i => part(e, 'sphere', M.white, -1.8 + (i - 1) * .4, 2.7 + i * .45, -1.4, .4, .4, .4));
  const ingM = [M.red, M.gold, M.leaf, M.box, M.purple, M.pink];
  r.ings = ingM.map((m, i) => part(e, 'sphere', m, 1 + i * .85, 1.35, -.7, .5, .45, .5));
  r.plate = part(e, 'cylinder', M.white, 3.4, 1.18, -2.1, 1.6, .12, 1.6);
  r.dish = part(e, 'sphere', M.orange, 3.4, 1.42, -2.1, 1.05, .5, 1.05); r.dish.enabled = false;
  r.cooking = false;
  S.culinary.animate = (dt, t) => { r.flame.enabled = r.cooking && Math.sin(t * 16) > -0.5;
    r.steam.forEach((s, i) => { s.enabled = r.cooking; s.setLocalPosition(-1.8 + Math.sin(t * 2 + i * 2) * .35, 2.65 + ((t * .6 + i * .5) % 1.5), -1.4); });
    if (r.dish.enabled) r.dish.rotateLocal(0, 40 * dt, 0); };
}
// 9 Logistics: warehouse racks, containers, forklift
{ const e = station('logistics'), r = S.logistics.refs;
  for (let i = 0; i < 3; i++) { part(e, 'box', M.steel, -5 + i * 3.4, 2.2, -4.6, 3, 4.4, .8);
    for (let sI = 0; sI < 3; sI++) part(e, 'box', [M.orange, M.neon, M.green][(i + sI) % 3], -5 + i * 3.4, .8 + sI * 1.4, -4.1, 2.4, 1, .7); }
  r.zones = [M.red, M.green, M.neon].map((m, i) => part(e, 'box', m, 3.6 + i * 2.1, .04, 2.4, 1.9, .07, 1.9));
  r.containers = [M.red, M.green, M.neon].map((m, i) => part(e, 'box', m, -4.5 + i * 2.1, .65, 2.4, 1.5, 1.3, 1.5));
  r.fork = new pc.Entity(); r.fork.setLocalPosition(-6.5, 0, 2.4); e.addChild(r.fork);
  part(r.fork, 'box', M.gold, 0, .75, 0, 1.9, 1.1, 1.3);
  part(r.fork, 'box', M.dark, -.25, 1.75, 0, 1.1, .95, 1.15);
  part(r.fork, 'box', M.steel, 1.05, 1.5, -.45, .14, 3, .14); part(r.fork, 'box', M.steel, 1.05, 1.5, .45, .14, 3, .14);
  r.forks = part(r.fork, 'box', M.steel, 1.55, .18, 0, 1.1, .1, 1.05);
  [[-.6, -.68], [.6, -.68], [-.6, .68], [.6, .68]].forEach(([x, z]) => part(r.fork, 'cylinder', M.tire, x, .38, z, .75, .28, .75, 90));
  r.fx = -6.5; r.liftY = .18; r.carrying = -1; r.placed = [false, false, false];
  S.logistics.animate = (dt, t) => { const p = r.fork.getLocalPosition();
    r.fork.setLocalPosition(p.x + (r.fx - p.x) * Math.min(1, dt * 3), 0, 2.4);
    const fp = r.forks.getLocalPosition(); r.forks.setLocalPosition(1.55, fp.y + (r.liftY - fp.y) * Math.min(1, dt * 3), 0);
    if (r.carrying >= 0) { const c = r.containers[r.carrying]; c.setLocalPosition(p.x + 1.55, r.forks.getLocalPosition().y + .7, 2.4); } };
}
// 10 Agri: greenhouse, crop rows, sprinklers, grow lights
{ const e = station('agri'), r = S.agri.refs;
  part(e, 'box', M.soil, 0, .25, -1, 10, .5, 5.5);
  r.crops = [];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++)
    r.crops.push(part(e, 'cone', M.leaf, -4.2 + i * 1.7, .85, -2.7 + row * 1.7, .75, .9, .75));
  for (let i = 0; i < 5; i++) part(e, 'box', M.glass, -4.8 + i * 2.4, 3.4, -3.9, .16, 3.6, .16, 24);
  part(e, 'box', M.glass, 0, 4.6, -1, 10.4, .14, 6, 0, 0, 0);
  r.lights = [0, 1, 2].map(i => part(e, 'box', M.gold, -3.4 + i * 3.4, 4.1, -1, 2.2, .16, .5));
  r.drops = [];
  for (let i = 0; i < 26; i++) r.drops.push(part(e, 'sphere', M.water, -4.8 + Math.random() * 9.6, 2 + Math.random() * 2, -3.4 + Math.random() * 4.8, .09, .16, .09));
  part(e, 'cylinder', M.water, 6.2, 1, -1, 1.3, 2, 1.3);
  r.rain = false; r.growth = .55;
  S.agri.animate = (dt, t) => { r.drops.forEach((d, i) => { d.enabled = r.rain;
      if (r.rain) { const p = d.getLocalPosition(); d.setLocalPosition(p.x, p.y - dt * 3.2 < .6 ? 4 : p.y - dt * 3.2, p.z); } });
    r.crops.forEach((c, i) => { const s = r.growth * (1 + Math.sin(t * 1.6 + i) * .05); c.setLocalScale(.75 * s, .95 * s, .75 * s); }); };
}

// Camera + orbit/pick
const camera = new pc.Entity('camera');
camera.addComponent('camera', { clearColor: hexColor(COSMIC.nebula), fov: 55, nearClip: 0.1, farClip: 100 });
root.addChild(camera);
let yaw = 0, pitch = 24, dist = 15.5;
function placeCamera() {
  const yr = yaw * Math.PI / 180, pr = pitch * Math.PI / 180;
  camera.setLocalPosition(Math.sin(yr) * Math.cos(pr) * dist, Math.sin(pr) * dist + 1.4, Math.cos(yr) * Math.cos(pr) * dist);
  camera.lookAt(0, 1.5, -0.8);
}
placeCamera();
let dragging = false, px = 0, py = 0, moved = 0;
canvas.addEventListener('pointerdown', e => { dragging = true; px = e.clientX; py = e.clientY; moved = 0; });
window.addEventListener('pointermove', e => {
  if (!dragging) return;
  const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  yaw = pc.math.clamp(yaw - dx * 0.25, -70, 70);
  pitch = pc.math.clamp(pitch + dy * 0.2, 8, 55);
  placeCamera();
});
window.addEventListener('pointerup', e => {
  if (dragging && moved < 6 && e.target === canvas) pickStation(e.clientX, e.clientY);
  dragging = false;
});
canvas.addEventListener('wheel', e => { dist = pc.math.clamp(dist + Math.sign(e.deltaY) * 1.2, 8, 23); placeCamera(); }, { passive: true });
function pickStation(cx, cy) {
  const from = camera.getPosition().clone();
  const to = camera.camera.screenToWorld(cx, cy, camera.camera.farClip);
  const dir = to.sub(from).normalize();
  const c = new pc.Vec3(0, 1.7, -1.2);
  const t = c.clone().sub(from).dot(dir);
  if (t < 0) return;
  if (from.clone().add(dir.clone().scale(t)).distance(c) < 4.2) primaryAction();
}

// Definitions mirror main site workshops.js (names/steps/badges)
const DEFS = [
  { id: 'software', name: 'البرمجيات', icon: '💻', badge: 'شارة مبرمج الأنظمة', steps: ['اكتب أمر تشغيل المحرك', 'أضف أمر الإضاءة الخضراء', 'اضبط سرعة المحرك', 'شغّل البرنامج وراقب المجسم'] },
  { id: 'ai', name: 'الذكاء الاصطناعي', icon: '🤖', badge: 'شارة مدرّب الذكاء الاصطناعي', steps: ['صنّف عينات التدريب', 'أكمل 6 عينات على الأقل', 'شغّل خط الفرز الذكي', 'حقق دقة فرز 75% أو أكثر'] },
  { id: 'fashion', name: 'الخياطة والأزياء', icon: '🧵', badge: 'شارة مصمم الأزياء', steps: ['اختر القماش واللون', 'تتبّع مسار الخياطة بالماوس أو اللمس', 'أكمل 85% من الغرز', 'جمّع قطعة الملابس'] },
  { id: 'automotive', name: 'السيارات الكهربائية', icon: '🚗', badge: 'شارة فني السيارات الكهربائية', steps: ['شغّل أداة فحص الأعطال', 'فكّك الأجزاء التالفة', 'استبدل الأجزاء وركّبها', 'أعد الفحص وتأكد من سلامة السيارة'] },
  { id: 'robotics', name: 'الروبوتات', icon: '🦾', badge: 'شارة مهندس الروبوتات', steps: ['وصّل سلك الطاقة', 'وصّل سلك الإشارة والحساس', 'وصّل سلك المحرك والأرضي', 'شغّل الذراع الروبوتية'] },
  { id: 'jewelry', name: 'الحلي والمجوهرات', icon: '💍', badge: 'شارة صائغ المجوهرات', steps: ['شكّل المعدن حتى يستدير', 'اختر الحجر الكريم', 'ركّب الأحجار في أماكنها', 'لمّع الخاتم واعرضه'] },
  { id: 'energy', name: 'الطاقة', icon: '☀️', badge: 'شارة مهندس الطاقة', steps: ['اضبط زاوية الألواح نحو الشمس', 'وازن إنتاج الطاقة مع الحمل', 'اضبط تبريد المحطة', 'حقق تشغيلًا آمنًا مستقرًا'] },
  { id: 'culinary', name: 'الفندقة والطهي', icon: '👨‍🍳', badge: 'شارة الشيف المحترف', steps: ['اختر مكونات الطبق الصحيحة', 'اضبط حرارة الطهي', 'اضبط وقت الطهي', 'قدّم الطبق بشكل احترافي'] },
  { id: 'logistics', name: 'اللوجستيات والمخازن', icon: '🏗️', badge: 'شارة مدير المخازن الذكية', steps: ['حرّك الرافعة إلى أول حاوية', 'ارفع الحاوية وانقلها', 'ضع الحاويات في مناطقها', 'أكمل ترتيب المخزن'] },
  { id: 'agri', name: 'الزراعة الذكية', icon: '🌱', badge: 'شارة مهندس الزراعة الذكية', steps: ['اضبط رطوبة التربة', 'اضبط الري الآلي', 'اضبط إضاءة النمو', 'حقق بيئة نمو مثالية'] },
];
const DEF = Object.fromEntries(DEFS.map(d => [d.id, d]));
let progress = {};
try { progress = JSON.parse(localStorage.getItem('warshty-playcanvas-v2') || '{}'); } catch (_) { progress = {}; }
// migrate v1 badges (robotics/ev/networks)
try { const v1 = JSON.parse(localStorage.getItem('warshty-playcanvas') || '{}');
  if (v1.robotics && !progress.robotics) progress.robotics = [0, 1, 2, 3];
  if (v1.ev && !progress.automotive) progress.automotive = [0, 1, 2, 3];
} catch (_) {}
let current = 'software';
const stepOf = id => (progress[id] || []).length;
const $ = id => document.getElementById(id);
function save() { localStorage.setItem('warshty-playcanvas-v2', JSON.stringify(progress)); }
function msg(text, ok) { const m = $('msg'); m.textContent = text || ''; m.className = 'msg ' + (ok === true ? 'ok' : ok === false ? 'err' : ''); }
function totals() {
  const steps = DEFS.reduce((a, d) => a + stepOf(d.id), 0);
  const badges = DEFS.filter(d => stepOf(d.id) >= 4).length;
  return { steps, badges, points: steps * 25 };
}
function renderChrome() {
  const t = totals();
  $('score').textContent = `⭐ ${t.points} نقطة • 🏅 ${t.badges}/10 شارات • ${t.steps}/40 مهمة`;
  $('taskTitle').textContent = 'مهام ' + DEF[current].name;
  const st = stepOf(current);
  $('taskList').innerHTML = DEF[current].steps.map((s, i) =>
    `<li class="${i < st ? 'done' : i === st ? 'now' : ''}">${i < st ? '✅' : i === st ? '▶️' : '⬜'} ${s}</li>`).join('');
  const b = $('badge');
  if (st >= 4) { b.style.display = 'block'; b.textContent = '🏅 ' + DEF[current].badge + ' — محفوظة في ملفك'; }
  else b.style.display = 'none';
  document.querySelectorAll('[data-ws]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.ws === current);
    const d = DEF[btn.dataset.ws];
    btn.innerHTML = `${d.icon} ${d.name}${stepOf(d.id) >= 4 ? ' <span class="bdg">🏅</span>' : ''}`;
  });
}
function completeStep(n) { // complete up to step n (0-based count n+1)
  const cur = new Set(progress[current] || []);
  const before = cur.size;
  for (let i = 0; i <= n; i++) cur.add(i);
  progress[current] = [...cur].sort((a, b) => a - b);
  save(); renderChrome();
  if (cur.size > before) {
    burst(0, 2.6, -1, M.green);
    if (cur.size >= 4 && before < 4) { sfx.badge(); msg('🏅 مبروك! حصلت على ' + DEF[current].badge, true); }
    else sfx.ok();
  }
  return cur.size;
}
function resetWs() { progress[current] = []; save(); state[current] = freshState(current); applyState(); renderChrome(); buildPanel(); msg('تمت إعادة الورشة من الأول'); }

// Per-workshop interactive state + control panels (real interaction, not one button)
function freshState(id) {
  return {
    software: { code: '// اكتب الكود هنا\n' },
    ai: { placed: {}, idx: 0, running: false },
    fashion: { fabric: '', trace: 0 },
    automotive: { phase: 0 },
    robotics: { links: {} },
    jewelry: { hits: 0, gem: '', placed: 0 },
    energy: { angle: 10, load: 50, cooling: 50 },
    culinary: { ings: [], temp: 150, time: 5 },
    logistics: { placed: 0 },
    agri: { humidity: 30, irrigation: 20, light: 40 },
  }[id];
}
const state = {}; DEFS.forEach(d => state[d.id] = freshState(d.id));
const AI_SAMPLES = [
  { label: 'علبة سليمة', defect: false }, { label: 'علبة مخدوشة', defect: true },
  { label: 'زجاجة ممتلئة', defect: false }, { label: 'زجاجة مكسورة', defect: true },
  { label: 'منتج مغلق جيدًا', defect: false }, { label: 'غطاء مفتوح', defect: true },
  { label: 'لون مطابق', defect: false }, { label: 'لون مختلف', defect: true },
];
function applyState() { // reflect state/progress onto 3D refs
  const st = stepOf(current), r = S[current].refs, s = state[current];
  if (current === 'software') { r.lampOn = st >= 2; r.lamp.render.material = r.lampOn ? M.green : M.dark; if (st < 4) r.speed = st >= 3 ? 80 : 0; }
  if (current === 'ai') r.running = s.running || st >= 3;
  if (current === 'fashion') { r.sewing = s.trace > 0 && s.trace < 100; r.dress.enabled = st >= 4; }
  if (current === 'automotive') { r.fixed = st >= 4; r.battery.render.material = st >= 3 ? M.green : M.red; }
  if (current === 'robotics') { r.on = st >= 4; r.wireLeds.forEach((l, i) => l.enabled = st > i || Math.sin(performance.now() / 300 + i) > 0); }
  if (current === 'jewelry') { r.gems.forEach((g, i) => g.enabled = i < s.placed || st >= 3); r.polished = st >= 4; }
  if (current === 'energy') r.angle = s.angle;
  if (current === 'culinary') { r.cooking = st >= 2 && st < 4; r.dish.enabled = st >= 4; }
  if (current === 'agri') { r.rain = s.irrigation >= 40; r.growth = .55 + (st * .16); }
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const chip = (text, fn, on) => { const b = el('button', 'chip' + (on ? ' on' : ''), text); b.addEventListener('click', () => { sfx.click(); fn(b); }); return b; };
const slider = (label, min, max, val, fn) => {
  const wrap = el('div'); const lab = el('label', '', `${label}: ${val}`); const inp = el('input');
  inp.type = 'range'; inp.min = min; inp.max = max; inp.value = val;
  inp.addEventListener('input', () => { lab.textContent = `${label}: ${inp.value}`; fn(+inp.value); });
  wrap.append(lab, inp); return wrap;
};
const gauge = (label, pct) => { const w = el('div'); w.append(el('label', '', label)); const g = el('div', 'gauge'); const i = el('i'); i.style.width = Math.max(0, Math.min(100, pct)) + '%'; g.append(i); w.append(g); return w; };

const PANELS = {
  software(body) {
    const s = state.software;
    const ta = el('textarea'); ta.value = s.code; ta.spellcheck = false;
    ta.addEventListener('input', () => { s.code = ta.value; sfx.key(); });
    const hint = el('label', '', 'الأوامر: motor.on() ثم light.green() ثم speed(80)');
    const run = chip('▶ شغّل البرنامج', () => {
      const c = s.code.toLowerCase();
      const motor = /motor\s*\.\s*(on|start)\s*\(/.test(c), light = /light\s*\.\s*(green|on)\s*\(/.test(c);
      const m = c.match(/speed\s*\(\s*(\d{1,3})\s*\)/), speed = m ? Math.min(100, +m[1]) : 0;
      if (!motor) return msg('اكتب motor.on() لتشغيل المحرك', false), sfx.err();
      completeStep(0); S.software.refs.speed = 35; sfx.motor();
      if (!light) return msg('المحرك اشتغل! أضف light.green() للإضاءة', true);
      completeStep(1); applyState();
      if (!m || speed < 30) return msg('الإضاءة خضراء! اضبط speed(80) بين 30 و100', true);
      completeStep(2); S.software.refs.speed = speed;
      completeStep(3); msg('البرنامج شغال: محرك بسرعة ' + speed + ' وإضاءة خضراء ✅', true);
    });
    const fill = chip('✍️ مثال جاهز', () => { ta.value = s.code = 'motor.on()\nlight.green()\nspeed(80)'; });
    body.append(hint, ta, el('div', 'row'), run, fill);
  },
  ai(body) {
    const s = state.ai, placed = Object.keys(s.placed).length;
    const right = Object.entries(s.placed).filter(([i, v]) => (v === 'defect') === AI_SAMPLES[+i].defect).length;
    const acc = placed ? Math.round(right / placed * 100) : 0;
    body.append(el('label', '', `صنّف العينات لتدريب النموذج (${placed}/8) — الدقة الحالية ${acc}%`));
    if (s.idx < AI_SAMPLES.length) {
      body.append(el('div', '', 'العينة: ' + AI_SAMPLES[s.idx].label));
      const row = el('div', 'row');
      [['✅ سليمة', 'good'], ['❌ معيبة', 'defect']].forEach(([t, v]) => row.append(chip(t, () => {
        s.placed[s.idx] = v; s.idx++;
        if (Object.keys(s.placed).length >= 1) completeStep(0);
        if (Object.keys(s.placed).length >= 6) completeStep(1);
        buildPanel();
      })));
      body.append(row);
    }
    body.append(gauge('دقة النموذج', acc));
    body.append(chip('▶ شغّل خط الفرز', () => {
      if (placed < 6) return msg('صنّف 6 عينات على الأقل الأول', false), sfx.err();
      s.running = true; completeStep(2); applyState();
      if (acc >= 75) { completeStep(3); msg('خط الفرز شغال بدقة ' + acc + '% ✅', true); }
      else msg('الدقة ' + acc + '% — أعد الورشة وصنّف صح لتحقيق 75%', false);
    }));
  },
  fashion(body) {
    const s = state.fashion;
    const row = el('div', 'row');
    [['وردي', M.pink], ['سماوي', M.car], ['بنفسجي', M.purple], ['أخضر', M.leaf]].forEach(([name, m]) =>
      row.append(chip('قماش ' + name, () => { s.fabric = name; S.fashion.refs.fabric.render.material = m; S.fashion.refs.dress.render.material = m; completeStep(0); buildPanel(); }, s.fabric === name)));
    body.append(el('label', '', 'اختر القماش واللون'), row, el('label', '', 'تتبّع مسار الغرز بالماوس/اللمس على اللوحة:'));
    const cv = el('canvas'); cv.id = 'trace'; cv.width = 300; cv.height = 120;
    const ctx = cv.getContext('2d'); const path = [];
    for (let i = 0; i <= 24; i++) path.push({ x: 15 + i * 11.25, y: 60 + Math.sin(i / 24 * Math.PI * 2) * 34 });
    const hit = new Set();
    const draw = () => { ctx.clearRect(0, 0, 300, 120); ctx.strokeStyle = COSMIC.pink; ctx.setLineDash([5, 5]); ctx.beginPath();
      path.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = COSMIC.sky; hit.forEach(i => { ctx.beginPath(); ctx.arc(path[i].x, path[i].y, 5, 0, 7); ctx.fill(); }); };
    draw();
    let drawing = false;
    const traceAt = e => { const rct = cv.getBoundingClientRect();
      const x = (e.clientX - rct.left) * 300 / rct.width, y = (e.clientY - rct.top) * 120 / rct.height;
      path.forEach((p, i) => { if (Math.hypot(p.x - x, p.y - y) < 16) hit.add(i); });
      s.trace = Math.round(hit.size / path.length * 100); draw();
      if (s.trace > 0) { completeStep(1); S.fashion.refs.sewing = true; sfx.sew(); }
      if (s.trace >= 85) { completeStep(2); msg('غرز مكتملة ' + s.trace + '% — جمّع القطعة', true); }
      else msg('تقدم الغرز: ' + s.trace + '%');
    };
    cv.addEventListener('pointerdown', e => { drawing = true; traceAt(e); });
    cv.addEventListener('pointermove', e => { if (drawing) traceAt(e); });
    window.addEventListener('pointerup', () => drawing = false);
    body.append(cv, gauge('الغرز', s.trace));
    body.append(chip('👗 جمّع قطعة الملابس', () => {
      if (!s.fabric) return msg('اختر القماش الأول', false), sfx.err();
      if (s.trace < 85) return msg('أكمل 85% من الغرز الأول (حاليًا ' + s.trace + '%)', false), sfx.err();
      completeStep(3); applyState(); msg('الفستان جاهز على المجسم ✅', true);
    }));
  },
  automotive(body) {
    const s = state.automotive, r = S.automotive.refs;
    const phases = ['🔍 شغّل أداة فحص الأعطال', '🔧 فكّك الأجزاء التالفة', '🔋 استبدل وركّب الأجزاء', '✅ أعد الفحص'];
    phases.forEach((t, i) => body.append(chip(t, () => {
      if (i !== s.phase) return msg('نفّذ الخطوات بالترتيب', false), sfx.err();
      s.phase++; completeStep(i);
      if (i === 0) { sfx.weld(); msg('الفحص: البطارية والعاكس تالفان ⚠️', true); }
      if (i === 1) { r.partOut = 1; msg('تم فك البطارية والمحرك والعاكس', true); }
      if (i === 2) { r.partOut = 0; applyState(); msg('تم التركيب ببطارية جديدة خضراء', true); }
      if (i === 3) { applyState(); sfx.motor(); msg('السيارة سليمة والعجلات بتلف ✅', true); }
      buildPanel();
    }, s.phase > i)));
  },
  robotics(body) {
    const s = state.robotics;
    const wires = [['power', 'طاقة +', 'battery', ['battery', 'sensor', 'driver', 'earth']],
      ['signal', 'إشارة', 'sensor', ['sensor', 'battery', 'earth', 'driver']],
      ['motor', 'محرك', 'driver', ['driver', 'earth', 'battery', 'sensor']],
      ['ground', 'أرضي', 'earth', ['earth', 'driver', 'sensor', 'battery']]];
    const names = { battery: 'بطارية', sensor: 'حساس', driver: 'مشغّل', earth: 'أرضي' };
    wires.forEach(([key, label, correct, opts], wi) => {
      const row = el('div', 'row'); row.append(el('label', '', 'سلك ' + label + ' ←'));
      opts.forEach(o => row.append(chip(names[o], () => {
        s.links[key] = o;
        if (o === correct) { sfx.weld(); burst(4.4, 2.4, -3, M.neon); if (wi < 3) completeStep(wi); msg('توصيلة صحيحة ✅', true); }
        else { sfx.err(); msg('توصيلة غلط — جرّب هدفًا آخر', false); }
        buildPanel();
      }, s.links[key] === o)));
      body.append(row);
    });
    body.append(chip('🦾 شغّل الذراع الروبوتية', () => {
      if (!wires.every(([k, , c]) => s.links[k] === c)) return msg('وصّل الأسلاك الأربعة صح الأول', false), sfx.err();
      completeStep(3); applyState(); sfx.motor(); msg('الذراع شغالة وخط الإنتاج بيتحرك ✅', true);
    }));
  },
  jewelry(body) {
    const s = state.jewelry, r = S.jewelry.refs;
    body.append(el('label', '', `اطرق المعدن بالمطرقة (${s.hits}/8) حتى يستدير`));
    body.append(chip('🔨 اطرق المعدن', () => {
      s.hits++; r.hammering = .45; sfx.hammer(); burst(-2.6, 1.6, -1.2, M.gold);
      r.metal.setLocalScale(1.1 - s.hits * .05, .35, .8 + s.hits * .04);
      if (s.hits >= 8) { completeStep(0); msg('المعدن استدار وبقى خاتمًا', true); }
      buildPanel();
    }));
    const row = el('div', 'row');
    ['ياقوت أحمر', 'ياقوت أزرق', 'زمرد أخضر'].forEach(g => row.append(chip('💎 ' + g, () => {
      s.gem = g; completeStep(1); buildPanel(); msg('اخترت ' + g, true);
    }, s.gem === g)));
    body.append(el('label', '', 'اختر الحجر الكريم'), row);
    body.append(chip(`✨ ركّب حجرًا (${s.placed}/5)`, () => {
      if (!s.gem) return msg('اختر الحجر الأول', false), sfx.err();
      if (s.placed < 5) { s.placed++; r.gems[s.placed - 1].enabled = true; sfx.ok(); burst(0, 3.2, -1.2, M.gemB); }
      if (s.placed >= 5) { completeStep(2); msg('الأحجار الخمسة اتركبت', true); }
      buildPanel();
    }));
    body.append(chip('🌟 لمّع الخاتم واعرضه', () => {
      if (s.placed < 5) return msg('ركّب الأحجار الخمسة الأول', false), sfx.err();
      completeStep(3); applyState(); msg('الخاتم بيلمع وبيدور للعرض ✅', true);
    }));
  },
  energy(body) {
    const s = state.energy;
    const calc = () => { const solar = Math.max(0, Math.round(100 - Math.abs(s.angle - 35) * 2.2));
      const temp = Math.round(95 - s.cooling * .65 + s.load * .25);
      return { solar, temp, safe: s.angle >= 28 && s.angle <= 42 && Math.abs(solar - s.load) <= 25 && temp >= 35 && temp <= 70 }; };
    const out = el('div');
    const refresh = () => { const c = calc(); S.energy.refs.angle = s.angle;
      out.innerHTML = ''; out.append(gauge('إنتاج شمسي ' + c.solar + '%', c.solar), gauge('حرارة المحطة ' + c.temp + '°', c.temp));
      if (s.angle >= 28 && s.angle <= 42) completeStep(0);
      if (Math.abs(c.solar - s.load) <= 25 && stepOf('energy') >= 1) completeStep(1);
      if (c.temp >= 35 && c.temp <= 70 && stepOf('energy') >= 2) completeStep(2);
      if (c.safe) { completeStep(3); msg('تشغيل آمن مستقر ✅', true); }
      else msg(c.temp > 70 ? 'الحرارة عالية — زوّد التبريد' : 'اضبط الزاوية ~35° ووازن الحمل مع الإنتاج');
    };
    body.append(slider('زاوية الألواح °', 0, 70, s.angle, v => { s.angle = v; refresh(); }),
      slider('حمل الشبكة %', 10, 100, s.load, v => { s.load = v; refresh(); }),
      slider('تبريد المحطة %', 0, 100, s.cooling, v => { s.cooling = v; refresh(); }), out);
    refresh();
  },
  culinary(body) {
    const s = state.culinary;
    const all = ['طماطم', 'جبن', 'ريحان', 'عجينة', 'شوكولاتة', 'قهوة'];
    const row = el('div', 'row');
    all.forEach(name => row.append(chip(name, () => {
      s.ings = s.ings.includes(name) ? s.ings.filter(x => x !== name) : [...s.ings, name];
      const need = ['طماطم', 'جبن', 'ريحان', 'عجينة'];
      if (need.every(x => s.ings.includes(x)) && s.ings.length === 4) { completeStep(0); msg('المكونات صحيحة ✅', true); }
      buildPanel();
    }, s.ings.includes(name))));
    body.append(el('label', '', 'مكونات البيتزا (اختر 4 الصحيحة فقط)'), row);
    body.append(slider('حرارة الفرن °', 100, 300, s.temp, v => { s.temp = v;
      if (v >= 180 && v <= 230 && stepOf('culinary') >= 1) { completeStep(1); applyState(); sfx.steam(); } }));
    body.append(slider('وقت الطهي دقيقة', 2, 30, s.time, v => { s.time = v;
      if (v >= 10 && v <= 18 && stepOf('culinary') >= 2) completeStep(2); }));
    body.append(chip('🍽️ قدّم الطبق', () => {
      const need = ['طماطم', 'جبن', 'ريحان', 'عجينة'];
      if (!need.every(x => s.ings.includes(x)) || s.ings.length !== 4) return msg('المكونات مش مظبوطة', false), sfx.err();
      if (s.temp < 180 || s.temp > 230) return msg('الحرارة المثالية 180-230°', false), sfx.err();
      if (s.time < 10 || s.time > 18) return msg('الوقت المثالي 10-18 دقيقة', false), sfx.err();
      completeStep(3); applyState(); sfx.steam(); msg('الطبق اتقدم بشكل احترافي ✅', true);
    }));
  },
  logistics(body) {
    const s = state.logistics, r = S.logistics.refs;
    body.append(el('label', '', `رتّب الحاويات الملونة في مناطقها (${s.placed}/3) — حرّك الرافعة بالأسهم أو الأزرار`));
    const move = dx => { r.fx = pc.math.clamp(r.fx + dx, -6.5, 8); sfx.click();
      if (Math.abs(r.fx - (-4.5)) < 1.2 && stepOf('logistics') === 0) { completeStep(0); msg('وصلت لأول حاوية', true); } };
    const row = el('div', 'row');
    row.append(chip('⬅️ حرّك يسار', () => move(-1.6)), chip('حرّك يمين ➡️', () => move(1.6)));
    body.append(row);
    body.append(chip('🏗️ ارفع / أنزل الحاوية', () => {
      if (r.carrying < 0) {
        const idx = r.containers.findIndex((c, i) => !r.placed[i] && Math.abs(c.getLocalPosition().x - (r.fx + 1.55)) < 1.5);
        if (idx < 0) return msg('قرّب الرافعة من حاوية غير مرتبة', false), sfx.err();
        r.carrying = idx; r.liftY = 1.5; sfx.lift(); completeStep(1); msg('رفعت الحاوية — انقلها لمنطقتها الملونة', true);
      } else {
        const idx = r.carrying, zoneX = 3.6 + idx * 2.1;
        if (Math.abs((r.fx + 1.55) - zoneX) > 1.4) return msg('دي مش منطقة الحاوية — طابق اللون', false), sfx.err();
        r.containers[idx].setLocalPosition(zoneX, .65, 2.4); r.placed[idx] = true; r.carrying = -1; r.liftY = .18; s.placed++;
        sfx.ok(); burst(zoneX, 1.6, 2.4, M.green);
        if (s.placed >= 2) completeStep(2);
        if (s.placed >= 3) { completeStep(3); msg('المخزن اترتب بالكامل ✅', true); }
        else msg(`اتحطت حاوية (${s.placed}/3)`, true);
        buildPanel();
      }
    }));
    body.append(el('label', '', 'المناطق من اليسار: حمراء ثم خضراء ثم سماوية — والحاويات بنفس الترتيب'));
  },
  agri(body) {
    const s = state.agri, r = S.agri.refs;
    const out = el('div');
    const refresh = () => {
      const growth = Math.round((s.humidity >= 55 && s.humidity <= 75 ? 34 : 12) +
        (s.irrigation >= 40 && s.irrigation <= 70 ? 33 : 10) + (s.light >= 60 && s.light <= 90 ? 33 : 10));
      out.innerHTML = ''; out.append(gauge('مؤشر النمو ' + growth + '%', growth));
      r.rain = s.irrigation >= 40; if (r.rain) sfx.water();
      if (s.humidity >= 55 && s.humidity <= 75) completeStep(0);
      if (s.irrigation >= 40 && s.irrigation <= 70 && stepOf('agri') >= 1) completeStep(1);
      if (s.light >= 60 && s.light <= 90 && stepOf('agri') >= 2) completeStep(2);
      r.growth = .55 + growth / 130;
      if (growth >= 95) { completeStep(3); msg('بيئة نمو مثالية والمحصول بيكبر ✅', true); }
      else msg('المثالي: رطوبة 55-75، ري 40-70، إضاءة 60-90');
    };
    body.append(slider('رطوبة التربة %', 0, 100, s.humidity, v => { s.humidity = v; refresh(); }),
      slider('الري الآلي %', 0, 100, s.irrigation, v => { s.irrigation = v; refresh(); }),
      slider('إضاءة النمو %', 0, 100, s.light, v => { s.light = v; refresh(); }), out);
    refresh();
  },
};
function buildPanel() {
  $('panelTitle').textContent = DEF[current].icon + ' أدوات ' + DEF[current].name;
  const body = $('panelBody'); body.innerHTML = '';
  PANELS[current](body);
  const foot = el('div', 'row'); foot.style.marginTop = '10px';
  foot.append(chip(muted ? '🔇 الصوت مكتوم' : '🔊 الصوت شغال', b => { muted = !muted; b.textContent = muted ? '🔇 الصوت مكتوم' : '🔊 الصوت شغال'; }),
    chip('↩️ إعادة الورشة', resetWs));
  body.append(foot);
  applyState();
}
function primaryAction() { // clicking station: nudge current workshop's main control
  const btn = $('panelBody').querySelector('.chip');
  if (btn) btn.click(); else sfx.click();
}
function switchWs(id) {
  current = id;
  DEFS.forEach(d => S[d.id].entity.enabled = d.id === id);
  msg(''); renderChrome(); buildPanel(); sfx.click();
}
// Bottom bar: 10 workshops
const bar = $('bar');
DEFS.forEach(d => { const b = el('button'); b.dataset.ws = d.id; b.addEventListener('click', () => switchWs(d.id)); bar.append(b); });
window.addEventListener('keydown', e => {
  if (current === 'logistics' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    S.logistics.refs.fx = pc.math.clamp(S.logistics.refs.fx + (e.key === 'ArrowRight' ? -1.6 : 1.6), -6.5, 8); // RTL screen feel
    if (Math.abs(S.logistics.refs.fx + 4.5) < 1.2 && stepOf('logistics') === 0) completeStep(0);
  }
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= 9) switchWs(DEFS[n - 1].id);
  if (e.key === '0') switchWs(DEFS[9].id);
});
let time = 0;
app.on('update', dt => {
  time += dt;
  if (S[current].animate) S[current].animate(dt, time);
  for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.life -= dt;
    const p = s.e.getLocalPosition(); s.v.y -= 6 * dt;
    s.e.setLocalPosition(p.x + s.v.x * dt, p.y + s.v.y * dt, p.z + s.v.z * dt);
    if (s.life <= 0) { s.e.destroy(); sparks.splice(i, 1); } }
});
switchWs('software');
window.__warshtyPlayCanvas = { app, switchWs, DEFS, totals, version: pc.version, workshops: DEFS.length };
