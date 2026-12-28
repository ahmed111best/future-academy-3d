'use strict';
/* Warshty — PlayCanvas edition: 10 interactive workshops mirroring main site.
   Open-source engine locally, no cloud account, generated sounds (no music).
   Realistic pass: PBR materials (metalness/roughness/clearcoat/sheen/glass),
   ACES tone mapping, soft PCF shadows, detailed multi-part models per workshop.
   One station enabled at a time + shared materials + capped pixel ratio = mobile-safe. */
const canvas = document.getElementById('app');
const app = new pc.Application(canvas, {
  mouse: new pc.Mouse(canvas), touch: new pc.TouchDevice(canvas), keyboard: new pc.Keyboard(window),
  graphicsDeviceOptions: { antialias: true, alpha: false, powerPreference: 'high-performance' },
});
app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
app.setCanvasResolution(pc.RESOLUTION_AUTO);
app.graphicsDevice.maxPixelRatio = Math.min(window.devicePixelRatio || 1, 2); // crisp, not wasteful
window.addEventListener('resize', () => app.resizeCanvas());
// Vibrant cosmic palette (shared with the HUD CSS in index.html)
const COSMIC = { nebula: '#12002e', nebula2: '#2a0057', violet: '#7c1d9e', magenta: '#e0218a',
  pink: '#ff4fd8', electric: '#2e6bff', sky: '#38c8ff', ice: '#b9f2ff' };
const hexColor = hex => new pc.Color().fromString(hex);
// Lighting: low violet ambient so PBR specular/shadows read, gentle fog for depth
app.scene.ambientLight = new pc.Color(0.30, 0.22, 0.48);
app.scene.exposure = 1.15;
app.scene.fog.type = pc.FOG_LINEAR;
app.scene.fog.color = hexColor(COSMIC.nebula2);
app.scene.fog.start = 19; app.scene.fog.end = 42;
app.start();

/* ---- PBR material factory: rough=roughness, metal=metalness, cc=clearcoat,
        e/emissive+ei, op=opacity (glass), sheen=fabric rim ---- */
const pbr = o => {
  const m = new pc.StandardMaterial();
  m.diffuse = typeof o.c === 'string' ? hexColor(o.c) : new pc.Color(o.c[0], o.c[1], o.c[2]);
  m.useMetalness = true;
  m.metalness = o.metal ?? 0;
  m.gloss = 1 - (o.rough ?? 0.55);
  m.fresnelModel = pc.FRESNEL_SCHLICK;
  if (o.cc) { m.clearCoat = o.cc; m.clearCoatGloss = 0.9; }
  if (o.sheen) { m.useSheen = true; m.sheenGloss = 0.45; }
  if (o.e) { m.emissive = typeof o.e === 'string' ? hexColor(o.e) : new pc.Color(o.e[0], o.e[1], o.e[2]); m.emissiveIntensity = o.ei ?? 1.1; }
  if (o.op !== undefined) { m.opacity = o.op; m.blendType = pc.BLEND_NORMAL; m.depthWrite = false; }
  m.update();
  return m;
};
// Semantic task colours (green=done, red=fault, gold=jewellery, leaf=crops) stay
// distinguishable; surfaces now behave like their real materials.
const M = {
  floor: pbr({ c: [0.10, 0.04, 0.22], rough: 0.32, metal: 0.15, cc: 0.5 }),       // polished cosmic resin
  floorLine: pbr({ c: COSMIC.electric, e: COSMIC.sky, ei: 0.55, rough: 0.4 }),
  wall: pbr({ c: [0.13, 0.03, 0.30], rough: 0.92 }),
  wallPanel: pbr({ c: [0.17, 0.05, 0.38], rough: 0.85 }),
  steel: pbr({ c: [0.62, 0.68, 0.78], rough: 0.34, metal: 0.9 }),                  // brushed steel
  chrome: pbr({ c: [0.85, 0.90, 0.98], rough: 0.12, metal: 1 }),
  darkMetal: pbr({ c: [0.16, 0.15, 0.24], rough: 0.42, metal: 0.85 }),
  dark: pbr({ c: COSMIC.nebula, rough: 0.6, metal: 0.2 }),
  rubber: pbr({ c: [0.05, 0.04, 0.09], rough: 0.95 }),
  tire: pbr({ c: [0.04, 0.03, 0.07], rough: 0.92 }),
  plastic: pbr({ c: [0.88, 0.90, 0.96], rough: 0.38, cc: 0.35 }),
  white: pbr({ c: COSMIC.ice, rough: 0.35, cc: 0.3 }),
  ceramic: pbr({ c: [0.94, 0.96, 1], rough: 0.16, cc: 0.7 }),
  wood: pbr({ c: [0.48, 0.30, 0.16], rough: 0.72 }),
  woodLight: pbr({ c: [0.72, 0.52, 0.32], rough: 0.68 }),
  stone: pbr({ c: [0.55, 0.56, 0.66], rough: 0.28, cc: 0.4 }),
  neon: pbr({ c: COSMIC.electric, e: COSMIC.sky, ei: 1.5, rough: 0.3 }),
  gold: pbr({ c: [0.83, 0.55, 0.16], rough: 0.22, metal: 1, e: [0.35, 0.16, 0.02], ei: 0.5 }),
  brass: pbr({ c: [0.70, 0.50, 0.22], rough: 0.3, metal: 1 }),
  copper: pbr({ c: [0.72, 0.38, 0.22], rough: 0.28, metal: 1 }),
  green: pbr({ c: [0.07, 0.62, 0.36], e: [0.05, 0.55, 0.30], ei: 0.8, rough: 0.4, cc: 0.3 }),
  red: pbr({ c: [0.78, 0.10, 0.28], e: COSMIC.magenta, ei: 0.45, rough: 0.38, cc: 0.4 }),
  car: pbr({ c: COSMIC.electric, rough: 0.22, metal: 0.55, cc: 1 }),              // car paint + clearcoat
  box: pbr({ c: [0.62, 0.42, 0.26], rough: 0.9 }),                                 // cardboard
  crate: pbr({ c: [0.45, 0.30, 0.55], rough: 0.55, cc: 0.2 }),
  screen: pbr({ c: [0.02, 0.08, 0.20], e: COSMIC.sky, ei: 0.85, rough: 0.18, cc: 0.6 }),
  screenDark: pbr({ c: [0.03, 0.03, 0.10], e: COSMIC.electric, ei: 0.35, rough: 0.15, cc: 0.6 }),
  pink: pbr({ c: COSMIC.pink, rough: 0.85, sheen: 1 }),                            // fabric
  purple: pbr({ c: COSMIC.violet, e: COSMIC.magenta, ei: 0.35, rough: 0.45, cc: 0.3 }),
  orange: pbr({ c: [0.92, 0.42, 0.10], e: [0.55, 0.18, 0.02], ei: 0.55, rough: 0.45, cc: 0.3 }),
  leaf: pbr({ c: [0.10, 0.58, 0.30], rough: 0.8, sheen: 1 }),
  leafDark: pbr({ c: [0.05, 0.38, 0.20], rough: 0.85, sheen: 1 }),
  soil: pbr({ c: [0.26, 0.16, 0.12], rough: 1 }),
  soilDark: pbr({ c: [0.17, 0.10, 0.08], rough: 1 }),
  water: pbr({ c: COSMIC.electric, e: COSMIC.sky, ei: 0.7, rough: 0.08, cc: 0.8 }),
  gemR: pbr({ c: COSMIC.magenta, e: COSMIC.pink, ei: 0.9, rough: 0.08, cc: 1 }),
  gemB: pbr({ c: COSMIC.electric, e: COSMIC.sky, ei: 0.9, rough: 0.08, cc: 1 }),
  gemG: pbr({ c: [0.06, 0.72, 0.40], e: [0.08, 0.80, 0.45], ei: 0.9, rough: 0.08, cc: 1 }),
  glass: pbr({ c: COSMIC.ice, e: COSMIC.sky, ei: 0.18, rough: 0.06, cc: 1, op: 0.22 }),
  scanGlass: pbr({ c: COSMIC.sky, e: COSMIC.sky, ei: 1.2, rough: 0.1, op: 0.30 }),
  steam: pbr({ c: [0.92, 0.95, 1], rough: 1, op: 0.45 }),
  shadowBlob: pbr({ c: [0, 0, 0.03], rough: 1, op: 0.38 }),
  magenta: pbr({ c: COSMIC.magenta, e: COSMIC.pink, ei: 1.1, rough: 0.35 }),
  electric: pbr({ c: COSMIC.electric, e: COSMIC.sky, ei: 1.1, rough: 0.35 }),
  ice: pbr({ c: COSMIC.ice, e: COSMIC.sky, ei: 1.0, rough: 0.3 }),
  lampWarm: pbr({ c: [1, 0.85, 0.55], e: [1, 0.72, 0.35], ei: 1.8, rough: 0.4 }),
  headlight: pbr({ c: [1, 0.97, 0.85], e: [1, 0.93, 0.70], ei: 1.6, rough: 0.15, cc: 0.8 }),
};

/* ---- Procedural PBR textures (canvas-generated, zero downloads): diffuse +
        emissive + normal maps layered onto the shared materials above ---- */
let _seed = 1234567;
const rnd = () => { _seed = (_seed * 16807) % 2147483647; return (_seed - 1) / 2147483646; };
function canvasTexture(size, draw, srgb) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new pc.Texture(app.graphicsDevice, { width: size, height: size,
    format: pc.PIXELFORMAT_RGBA8, srgb: srgb !== false, mipmaps: true, anisotropy: 8 });
  t.setSource(c); return t;
}
const speckle = (g, s, n, colors, aMax) => { for (let i = 0; i < n; i++) {
  g.globalAlpha = 0.08 + rnd() * (aMax || 0.3); g.fillStyle = colors[(rnd() * colors.length) | 0];
  g.fillRect(rnd() * s, rnd() * s, 1 + rnd() * 2.5, 1 + rnd() * 2.5); } g.globalAlpha = 1; };
const TEX = {
  floor: canvasTexture(512, (g, s) => {
    g.fillStyle = '#1b0538'; g.fillRect(0, 0, s, s);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const gr = g.createLinearGradient(x * 128, y * 128, x * 128 + 128, y * 128 + 128);
      gr.addColorStop(0, '#2c0d54'); gr.addColorStop(0.5, '#1a043c'); gr.addColorStop(1, '#340c5e');
      g.fillStyle = gr; g.fillRect(x * 128 + 2, y * 128 + 2, 124, 124); }
    g.strokeStyle = 'rgba(56,200,255,0.55)'; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, s); g.stroke();
      g.beginPath(); g.moveTo(0, i * 128); g.lineTo(s, i * 128); g.stroke(); }
    speckle(g, s, 900, ['#ff4fd8', '#38c8ff', '#b9f2ff', '#7c1d9e'], 0.5);
  }),
  wall: canvasTexture(512, (g, s) => {
    const gr = g.createLinearGradient(0, 0, s, s);
    gr.addColorStop(0, '#2e0560'); gr.addColorStop(0.55, '#200448'); gr.addColorStop(1, '#3a0072');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) { const r = 40 + rnd() * 130, cx = rnd() * s, cy = rnd() * s;
      const rg = g.createRadialGradient(cx, cy, 0, cx, cy, r);
      rg.addColorStop(0, ['rgba(224,33,138,0.20)', 'rgba(46,107,255,0.20)', 'rgba(124,29,158,0.25)'][i % 3]);
      rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(0, 0, s, s); }
    g.strokeStyle = 'rgba(185,242,255,0.26)'; g.lineWidth = 3;
    for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i * 256, 0); g.lineTo(i * 256, s); g.stroke();
      g.beginPath(); g.moveTo(0, i * 256); g.lineTo(s, i * 256); g.stroke(); }
    speckle(g, s, 700, ['#ffffff', '#b9f2ff', '#ff4fd8'], 0.9);
  }),
  metal: canvasTexture(256, (g, s) => {
    g.fillStyle = '#aebdd6'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 1400; i++) { g.globalAlpha = 0.05 + rnd() * 0.16;
      g.fillStyle = rnd() > 0.5 ? '#ffffff' : '#5d6f8f'; g.fillRect(0, rnd() * s, s, 1); }
    g.globalAlpha = 1; speckle(g, s, 120, ['#7c1d9e', '#38c8ff'], 0.12);
  }),
  wood: canvasTexture(256, (g, s) => {
    g.fillStyle = '#8a5a34'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 46; i++) { g.strokeStyle = i % 2 ? 'rgba(255,220,170,0.22)' : 'rgba(46,20,8,0.55)';
      g.lineWidth = 1 + rnd() * 3; g.beginPath(); const y = rnd() * s; g.moveTo(0, y);
      for (let x = 0; x <= s; x += 16) g.lineTo(x, y + Math.sin(x / 34 + i) * 4); g.stroke(); }
  }),
  fabric: canvasTexture(256, (g, s) => {
    g.fillStyle = '#f2ecf8'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < s; i += 4) { g.fillStyle = i % 8 ? 'rgba(124,29,158,0.20)' : 'rgba(255,255,255,0.35)';
      g.fillRect(i, 0, 2, s); g.fillRect(0, i, s, 2); }
    speckle(g, s, 300, ['#ff4fd8', '#38c8ff'], 0.1);
  }),
  solar: canvasTexture(256, (g, s) => {
    g.fillStyle = '#0a1e5e'; g.fillRect(0, 0, s, s);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const gr = g.createLinearGradient(x * 64, y * 64, x * 64 + 64, y * 64 + 64);
      gr.addColorStop(0, '#1d4fd8'); gr.addColorStop(0.5, '#0e2f8f'); gr.addColorStop(1, '#2e6bff');
      g.fillStyle = gr; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60);
      g.strokeStyle = 'rgba(185,242,255,0.8)'; g.lineWidth = 1.4;
      for (let b = 1; b < 4; b++) { g.beginPath(); g.moveTo(x * 64 + b * 16, y * 64 + 3); g.lineTo(x * 64 + b * 16, y * 64 + 61); g.stroke(); } }
  }),
  screen: canvasTexture(256, (g, s) => {
    g.fillStyle = '#05001a'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#2a0057'; g.fillRect(0, 0, s, 26);
    ['#ff4fd8', '#38c8ff', '#2e6bff'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(16 + i * 22, 13, 6, 0, 7); g.fill(); });
    const cols = ['#38c8ff', '#ff4fd8', '#7dffb0', '#b9f2ff', '#e0218a'];
    for (let r = 0; r < 13; r++) { let x = 14 + (r % 3) * 22;
      for (let seg = 0; seg < 3; seg++) { const w = 26 + rnd() * 62; g.fillStyle = cols[(r + seg) % 5];
        g.globalAlpha = 0.9; g.fillRect(x, 42 + r * 16, Math.min(w, s - x - 8), 7); x += w + 12; if (x > s - 40) break; } }
    g.globalAlpha = 1;
  }),
  container: canvasTexture(256, (g, s) => {
    g.fillStyle = '#d8c9b8'; g.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0);
      gr.addColorStop(0, 'rgba(40,16,60,0.5)'); gr.addColorStop(0.45, 'rgba(255,255,255,0.32)');
      gr.addColorStop(1, 'rgba(40,16,60,0.5)'); g.fillStyle = gr; g.fillRect(x, 0, 32, s); }
    speckle(g, s, 260, ['#3a2410', '#7c1d9e'], 0.25);
  }),
  soil: canvasTexture(256, (g, s) => {
    g.fillStyle = '#3d2417'; g.fillRect(0, 0, s, s);
    speckle(g, s, 2600, ['#5e3a22', '#241207', '#7c4a2a', '#2e7a3d'], 0.65);
  }),
  belt: canvasTexture(256, (g, s) => {
    g.fillStyle = '#160430'; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(56,200,255,0.9)'; g.lineWidth = 10;
    for (let i = -1; i < 5; i++) { g.beginPath(); g.moveTo(i * 64, s * 0.78); g.lineTo(i * 64 + 32, s * 0.3); g.lineTo(i * 64 + 64, s * 0.78); g.stroke(); }
    g.fillStyle = 'rgba(255,79,216,0.85)'; g.fillRect(0, 6, s, 5); g.fillRect(0, s - 11, s, 5);
  }),
  carbon: canvasTexture(128, (g, s) => {
    g.fillStyle = '#14042c'; g.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 8) for (let x = 0; x < s; x += 8) {
      g.fillStyle = (x + y) % 16 ? 'rgba(124,29,158,0.5)' : 'rgba(56,200,255,0.22)'; g.fillRect(x, y, 7, 7); }
  }),
  normal: canvasTexture(256, (g, s) => {
    const h = new Float32Array(s * s);
    for (let i = 0; i < h.length; i++) h[i] = rnd();
    const img = g.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const dx = h[y * s + ((x + 1) % s)] - h[y * s + x], dy = h[((y + 1) % s) * s + x] - h[y * s + x];
      const o = (y * s + x) * 4;
      img.data[o] = 128 - dx * 90; img.data[o + 1] = 128 - dy * 90; img.data[o + 2] = 255; img.data[o + 3] = 255; }
    g.putImageData(img, 0, 0);
  }, false),
};
M.solar = pbr({ c: [0.9, 0.95, 1], e: [0.10, 0.25, 0.7], ei: 0.7, rough: 0.08, metal: 0.55, cc: 1 });
M.belt = pbr({ c: [1, 1, 1], e: [0.35, 0.55, 0.8], ei: 0.6, rough: 0.5 });
function applyMaps(material, map, tiling, opts) {
  opts = opts || {};
  if (opts.diffuse) material.diffuse = new pc.Color(opts.diffuse[0], opts.diffuse[1], opts.diffuse[2]);
  material.diffuseMap = map;
  material.diffuseMapTiling = new pc.Vec2(tiling[0], tiling[1]);
  if (opts.emissiveMap) { material.emissiveMap = opts.emissiveMap;
    material.emissiveMapTiling = new pc.Vec2(tiling[0], tiling[1]);
    if (opts.emissive) material.emissive = new pc.Color(opts.emissive[0], opts.emissive[1], opts.emissive[2]);
    if (opts.emissiveI) material.emissiveIntensity = opts.emissiveI; }
  if (opts.normal !== false) { material.normalMap = TEX.normal; material.bumpiness = opts.bump || 0.35;
    material.normalMapTiling = new pc.Vec2(tiling[0] * 2, tiling[1] * 2); }
  material.update();
}
applyMaps(M.floor, TEX.floor, [5, 4], { diffuse: [1, 1, 1], bump: 0.15 });
applyMaps(M.wall, TEX.wall, [4, 2], { diffuse: [1, 1, 1], bump: 0.2 });
applyMaps(M.wallPanel, TEX.wall, [2, 1], { diffuse: [0.85, 0.8, 1], bump: 0.2 });
applyMaps(M.steel, TEX.metal, [2, 2], { diffuse: [0.85, 0.92, 1.05] });
applyMaps(M.chrome, TEX.metal, [1, 1], { diffuse: [0.95, 0.98, 1.05], bump: 0.12 });
applyMaps(M.darkMetal, TEX.carbon, [3, 3], { bump: 0.3 });
applyMaps(M.dark, TEX.carbon, [3, 3], { bump: 0.3 });
applyMaps(M.wood, TEX.wood, [2, 1], { diffuse: [1, 1, 1], bump: 0.45 });
applyMaps(M.woodLight, TEX.wood, [2, 1], { diffuse: [1.15, 1.05, 0.9], bump: 0.45 });
applyMaps(M.box, TEX.container, [1, 1], { bump: 0.5 });
applyMaps(M.crate, TEX.container, [1, 1], { bump: 0.5 });
applyMaps(M.screen, TEX.screen, [1, 1], { diffuse: [0.5, 0.55, 0.7], emissiveMap: TEX.screen, emissive: [1, 1, 1], emissiveI: 1.15, normal: false });
applyMaps(M.pink, TEX.fabric, [2, 2], { bump: 0.25 });
applyMaps(M.soil, TEX.soil, [4, 3], { diffuse: [1, 1, 1], bump: 0.9 });
applyMaps(M.soilDark, TEX.soil, [3, 3], { diffuse: [0.75, 0.7, 0.7], bump: 0.9 });
applyMaps(M.tire, TEX.carbon, [6, 2], { bump: 0.8 });
applyMaps(M.rubber, TEX.carbon, [4, 2], { bump: 0.6 });
applyMaps(M.solar, TEX.solar, [1, 1], { normal: false });
applyMaps(M.belt, TEX.belt, [4, 1], { emissiveMap: TEX.belt, bump: 0.3 });
applyMaps(M.stone, TEX.soil, [3, 2], { diffuse: [0.9, 0.92, 1.05], bump: 0.7 });
/* ---- Model helpers (shared geometry/materials, tiny parts don't cast) ---- */
function part(parent, type, material, x, y, z, sx, sy, sz, rx, ry, rz, opts) {
  const e = new pc.Entity();
  e.addComponent('render', { type, material });
  e.render.castShadows = !opts || opts.cast !== false;
  e.render.receiveShadows = !opts || opts.receive !== false;
  e.setLocalPosition(x, y, z); e.setLocalScale(sx, sy, sz);
  if (rx || ry || rz) e.setLocalEulerAngles(rx || 0, ry || 0, rz || 0);
  parent.addChild(e); return e;
}
const NC = { cast: false }; // no-cast for micro detail (perf)
function grp(parent, x, y, z, rx, ry, rz) {
  const e = new pc.Entity(); e.setLocalPosition(x, y, z);
  if (rx || ry || rz) e.setLocalEulerAngles(rx || 0, ry || 0, rz || 0);
  parent.addChild(e); return e;
}
/* Bevelled box: core + 4 rounded vertical corners + soft top/bottom edge plates */
function bevel(parent, material, x, y, z, sx, sy, sz, bev) {
  const b = Math.min(bev || 0.09, sx / 2.2, sz / 2.2, sy / 2.2), g = grp(parent, x, y, z);
  part(g, 'box', material, 0, 0, 0, sx - b * 2, sy, sz);
  part(g, 'box', material, 0, 0, 0, sx, sy, sz - b * 2);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, c]) =>
    part(g, 'cylinder', material, a * (sx / 2 - b), 0, c * (sz / 2 - b), b * 2, sy, b * 2, 0, 0, 0, NC));
  return g;
}
const blob = (parent, x, z, sx, sz) => // fake contact shadow under hero objects
  part(parent, 'plane', M.shadowBlob, x, 0.015, z, sx, 1, sz, 0, 0, 0, { cast: false, receive: false });
/* Thin ring from cylinder segments (PlayCanvas torus tube is 40% of diameter — too fat
   for trims/guards). Ring lies in XY facing +Z; arc<360 starts at +X going CCW. */
function ring(parent, material, x, y, z, r, tube, rx, ry, rz, arc) {
  const g = grp(parent, x, y, z, rx || 0, ry || 0, rz || 0);
  const total = arc || 360, seg = total >= 360 ? 16 : 9, step = total / seg;
  const len = 2 * r * Math.sin(step * Math.PI / 360) * 1.18;
  for (let i = 0; i < seg; i++) { const a = (i + 0.5) * step * Math.PI / 180;
    part(g, 'cylinder', material, Math.cos(a) * r, Math.sin(a) * r, 0, tube * 2, len, tube * 2, 0, 0, a * 180 / Math.PI, NC); }
  return g;
}
function legs(parent, x, z, w, d, h, material) { // 4 tapered-look legs + feet
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, c]) => {
    part(parent, 'cylinder', material || M.darkMetal, x + a * w / 2, h / 2, z + c * d / 2, 0.11, h, 0.11, 0, 0, 0, NC);
    part(parent, 'cylinder', M.rubber, x + a * w / 2, 0.03, z + c * d / 2, 0.2, 0.06, 0.2, 0, 0, 0, NC);
  });
}
function table(parent, x, y, z, w, d, topMat, legMat) { // bevel top at height y + apron + legs
  bevel(parent, topMat, x, y, z, w, 0.14, d, 0.06);
  part(parent, 'box', legMat || M.darkMetal, x, y - 0.16, z, w - 0.5, 0.18, d - 0.5, 0, 0, 0, NC);
  legs(parent, x, z, w - 0.45, d - 0.45, y - 0.07, legMat);
}
function bolts(parent, x, y, z, w, d) {
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, c]) =>
    part(parent, 'cylinder', M.chrome, x + a * w / 2, y, z + c * d / 2, 0.09, 0.06, 0.09, 0, 0, 0, NC));
}
/* Detailed wheel: group euler x=90 so local Y = axle; rotateLocal(0,deg,0) spins it.
   Tire + tread blocks + rim + 5 spokes + hub + lug nuts. */
function wheel(parent, x, y, z, r, w, rimMat) {
  const g = grp(parent, x, y, z, 90, 0, 0);
  part(g, 'cylinder', M.tire, 0, 0, 0, r * 2, w, r * 2);
  for (let i = 0; i < (r > 0.3 ? 10 : 0); i++) { const a = i / 10 * Math.PI * 2;
    part(g, 'box', M.rubber, Math.cos(a) * r * 0.97, 0, Math.sin(a) * r * 0.97, r * 0.34, w * 1.02, r * 0.16, 0, -a * 180 / Math.PI, 0, NC); }
  part(g, 'cylinder', rimMat || M.chrome, 0, w * 0.28, 0, r * 1.18, w * 0.5, r * 1.18, 0, 0, 0, NC);
  for (let i = 0; i < (r > 0.3 ? 5 : 0); i++) { const a = i / 5 * Math.PI * 2;
    part(g, 'box', M.darkMetal, Math.cos(a) * r * 0.34, w * 0.52, Math.sin(a) * r * 0.34, r * 0.72, 0.05, r * 0.2, 0, -a * 180 / Math.PI, 0, NC); }
  part(g, 'cylinder', M.darkMetal, 0, w * 0.55, 0, r * 0.42, 0.08, r * 0.42, 0, 0, 0, NC);
  return g;
}
/* Monitor / control screen: bevel bezel, emissive UI bars, neck + foot, LED. Returns display. */
function screenUnit(parent, x, y, z, w, h, ry, uiMat) {
  const g = grp(parent, x, y, z, 0, ry || 0, 0);
  bevel(g, M.darkMetal, 0, 0, 0, w, h, 0.12, 0.05);
  const disp = part(g, 'box', M.screen, 0, 0, 0.075, w - 0.22, h - 0.22, 0.03, 0, 0, 0, NC);
  for (let i = 0; i < 4; i++)
    part(g, 'box', uiMat || M.green, -w / 2 + 0.35 + (i % 2) * 0.22, h / 2 - 0.38 - i * (h - 0.7) / 3, 0.1,
      (w - 0.9) * (1 - (i % 3) * 0.22), 0.09, 0.02, 0, 0, 0, NC);
  part(g, 'sphere', M.green, w / 2 - 0.18, -h / 2 + 0.14, 0.08, 0.07, 0.07, 0.07, 0, 0, 0, NC);
  part(g, 'box', M.darkMetal, 0, -h / 2 - 0.28, -0.05, 0.16, 0.55, 0.12, 0, 0, 0, NC);
  bevel(g, M.darkMetal, 0, -h / 2 - 0.56, 0.05, w * 0.55, 0.07, 0.55, 0.03);
  return disp;
}
function plant(parent, x, y, z, s, potMat) { // pot + soil + trunk + layered leaf blobs
  const g = grp(parent, x, y, z);
  part(g, 'cylinder', potMat || M.orange, 0, 0.28 * s, 0, 0.72 * s, 0.56 * s, 0.72 * s);
  part(g, 'cylinder', potMat || M.orange, 0, 0.56 * s, 0, 0.8 * s, 0.1 * s, 0.8 * s, 0, 0, 0, NC);
  part(g, 'cylinder', M.soilDark, 0, 0.57 * s, 0, 0.62 * s, 0.06 * s, 0.62 * s, 0, 0, 0, NC);
  part(g, 'cylinder', M.wood, 0, 0.95 * s, 0, 0.11 * s, 0.8 * s, 0.11 * s, 0, 0, 6, NC);
  [[0, 1.65, 0, 0.95], [-0.42, 1.35, 0.15, 0.62], [0.42, 1.42, -0.12, 0.66], [0.05, 1.3, 0.42, 0.55]]
    .forEach(([a, b, c, d], i) => part(g, 'sphere', i % 2 ? M.leafDark : M.leaf, a * s, b * s, c * s, d * s, d * 0.82 * s, d * s));
  return g;
}
function cable(parent, pts, material, thick) { // segmented cable/pipe through points
  for (let i = 0; i < pts.length - 1; i++) {
    const a = new pc.Vec3(...pts[i]), b = new pc.Vec3(...pts[i + 1]);
    const mid = a.clone().add(b).scale(0.5), dir = b.clone().sub(a), len = dir.length();
    const e = part(parent, 'cylinder', material || M.rubber, mid.x, mid.y, mid.z, thick || 0.07, len, thick || 0.07, 0, 0, 0, NC);
    e.setRotation(new pc.Quat().setFromMat4(new pc.Mat4().setLookAt(pc.Vec3.ZERO, dir, pc.Vec3.UP)).mul(new pc.Quat().setFromEulerAngles(90, 0, 0)));
  }
}
function crate(parent, x, y, z, s, material) { // box with edge frame, tape cross, label
  const g = grp(parent, x, y, z);
  bevel(g, material || M.box, 0, 0, 0, s, s, s, 0.05);
  part(g, 'box', M.woodLight, 0, s / 2 + 0.01, 0, s * 0.98, 0.04, s * 0.2, 0, 0, 0, NC);
  part(g, 'box', M.white, 0, 0, s / 2 + 0.015, s * 0.45, s * 0.3, 0.03, 0, 0, 0, NC);
  part(g, 'box', M.dark, 0, 0.05, s / 2 + 0.035, s * 0.32, 0.05, 0.02, 0, 0, 0, NC);
  return g;
}
const root = new pc.Entity('workshop'); app.root.addChild(root);
// ---- Room: polished floor, panelled walls, window mullions, pendant lamps ----
part(root, 'box', M.floor, 0, -0.1, 0, 22, 0.2, 16, 0, 0, 0, { cast: false });
bevel(root, M.wallPanel, 0, 0.035, -0.6, 15.5, 0.07, 9.5, 0.25).children.forEach(c => c.render.castShadows = false); // stage platform
for (let i = -3; i <= 3; i++) part(root, 'box', M.floorLine, i * 3, 0.085, -0.6, 0.05, 0.02, 9.2, 0, 0, 0, NC);
for (let i = -2; i <= 2; i++) part(root, 'box', M.dark, i * 3.6, 0.082, -0.6, 0.04, 0.015, 9.2, 0, 0, 0, NC);
part(root, 'box', M.wall, 0, 3.5, -8, 22, 7, 0.3, 0, 0, 0, { cast: false });
part(root, 'box', M.wall, -11, 3.5, 0, 0.3, 7, 16, 0, 0, 0, { cast: false });
part(root, 'box', M.wall, 11, 3.5, 0, 0.3, 7, 16, 0, 0, 0, { cast: false });
for (let i = -4; i <= 4; i++) part(root, 'box', M.wallPanel, i * 2.45, 3.4, -7.82, 0.14, 6.2, 0.06, 0, 0, 0, NC); // wall panel seams
part(root, 'box', M.darkMetal, 0, 0.22, -7.8, 22, 0.44, 0.1, 0, 0, 0, NC); // skirting
part(root, 'box', M.magenta, 0, 6.72, -7.8, 22, 0.1, 0.08, 0, 0, 0, NC);
part(root, 'box', M.electric, 0, 0.52, -7.8, 22, 0.07, 0.08, 0, 0, 0, NC);
for (let i = 0; i < 42; i++) { // deterministic star dots on the back wall (cosmic backdrop)
  const sx = -10 + ((i * 37) % 200) / 10, sy = 0.9 + ((i * 53) % 55) / 10, ss = 0.05 + (i % 3) * 0.03;
  part(root, 'sphere', [M.ice, M.pink, M.neon][i % 3], sx, sy, -7.8, ss, ss, ss, 0, 0, 0, NC);
}
for (let i = -2; i <= 2; i++) { // pendant lamps: cord, metal shade, warm bulb, point light
  part(root, 'cylinder', M.darkMetal, i * 4, 6.55, 0, 0.05, 0.9, 0.05, 0, 0, 0, NC);
  part(root, 'cone', M.darkMetal, i * 4, 6.0, 0, 0.95, 0.55, 0.95, 0, 0, 0, NC);
  part(root, 'sphere', i % 2 ? M.pink : M.lampWarm, i * 4, 5.78, 0, 0.34, 0.34, 0.34, 0, 0, 0, NC);
  const l = new pc.Entity();
  l.addComponent('light', { type: 'point', color: hexColor([COSMIC.pink, COSMIC.sky, COSMIC.electric][(i + 2) % 3]), intensity: 0.55, range: 12 });
  l.setLocalPosition(i * 4, 5.6, 0); root.addChild(l);
}
// Key light: warm-white directional, soft PCF5 shadows tuned to the room
const sun = new pc.Entity();
sun.addComponent('light', { type: 'directional', color: new pc.Color(1, 0.94, 0.86), intensity: 1.6,
  castShadows: true, shadowResolution: 2048, shadowType: pc.SHADOW_PCF5_32F,
  shadowDistance: 34, shadowBias: 0.18, normalOffsetBias: 0.035 });
sun.setLocalEulerAngles(52, -38, 0); root.addChild(sun);
// Cool fill from opposite side, no shadows (cheap depth)
const fill = new pc.Entity();
fill.addComponent('light', { type: 'directional', color: hexColor(COSMIC.sky), intensity: 0.38 });
fill.setLocalEulerAngles(38, 125, 0); root.addChild(fill);
// Magenta rim + overhead spot (no shadow cost), glowing platform/hover rings
const rim = new pc.Entity('rim');
rim.addComponent('light', { type: 'directional', color: hexColor(COSMIC.magenta), intensity: 0.5 });
rim.setLocalEulerAngles(28, 145, 0); root.addChild(rim);
const spot = new pc.Entity('spot');
spot.addComponent('light', { type: 'spot', color: hexColor(COSMIC.ice), intensity: 1.05,
  range: 30, innerConeAngle: 24, outerConeAngle: 42 });
spot.setLocalPosition(0, 11, 7); spot.lookAt(0, 1, -1.2); root.addChild(spot);
const platformRing = part(root, 'torus', M.magenta, 0, 0.13, -0.6, 14.6, 14.6, 14.6, 90, 0, 0, NC);
platformRing.setLocalScale(14.6, 8.8, 0.3);
const hoverRing = part(root, 'torus', M.neon, 0, 0.15, -1.2, 5.4, 5.4, 5.4, 90, 0, 0, NC);
hoverRing.setLocalScale(5.4, 3.6, 0.2); hoverRing.enabled = false;
for (let i = 0; i < 24; i++) { // platform edge lights
  const a = i / 24 * Math.PI * 2;
  part(root, 'sphere', i % 2 ? M.pink : M.neon, Math.cos(a) * 7.45, 0.15, -0.6 + Math.sin(a) * 4.5, 0.13, 0.13, 0.13, 0, 0, 0, NC);
}
// Ambient floating star-dust motes (cosmic air)
const DUST = [];
for (let i = 0; i < 90; i++) {
  const ss = 0.035 + (i % 4) * 0.02;
  const d = part(root, 'sphere', [M.ice, M.pink, M.neon][i % 3],
    -9 + rnd() * 18, 0.4 + rnd() * 5.6, -6.5 + rnd() * 11, ss, ss, ss, 0, 0, 0, NC);
  d.render.receiveShadows = false;
  DUST.push({ e: d, phase: rnd() * 6.28, speed: 0.25 + rnd() * 0.6, baseY: d.getLocalPosition().y });
}
// ---------- Pooled particles (sparks / steam / confetti / mist) ----------
let particleScale = 1;
function makePool(type, count, size) {
  const pool = [];
  for (let i = 0; i < count; i++) {
    const e = part(root, type, M.gold, 0, -10, 0, size, size, size, 0, 0, 0, NC);
    e.enabled = false; e.render.receiveShadows = false;
    pool.push({ e, v: new pc.Vec3(), life: 0, maxLife: 1, gravity: 6, size, spin: 0 });
  }
  return pool;
}
const sparkPool = makePool('sphere', 260, 0.09);
const confettiPool = makePool('box', 110, 0.13);
let sparkIdx = 0, confettiIdx = 0;
function burst(x, y, z, material, count, opts) {
  opts = opts || {};
  const n = Math.round((count || 26) * particleScale);
  for (let i = 0; i < n; i++) {
    const s = sparkPool[sparkIdx++ % sparkPool.length];
    const sp = opts.speed || 2.6, size = (opts.size || 0.09) * (0.6 + Math.random() * 0.9);
    s.e.enabled = true; s.e.render.material = material || M.gold;
    s.e.setLocalPosition(x + (Math.random() - .5) * (opts.spread || 0.2), y, z + (Math.random() - .5) * (opts.spread || 0.2));
    s.e.setLocalScale(size, size * (opts.stretch || 1), size);
    s.size = size;
    s.v.set((Math.random() - .5) * sp, (opts.vy !== undefined ? opts.vy : 1.6) + Math.random() * (opts.vySpread || 1.8), (Math.random() - .5) * sp);
    s.life = s.maxLife = (opts.life || 0.8) * (0.6 + Math.random() * 0.8);
    s.gravity = opts.gravity !== undefined ? opts.gravity : 6; s.spin = 0;
  }
}
function confetti(x, y, z) {
  const mats = [M.pink, M.neon, M.gold, M.green, M.magenta, M.ice];
  const n = Math.round(90 * particleScale);
  for (let i = 0; i < n; i++) {
    const s = confettiPool[confettiIdx++ % confettiPool.length];
    s.e.enabled = true; s.e.render.material = mats[i % mats.length];
    s.e.setLocalPosition(x + (Math.random() - .5) * 2.4, y + Math.random(), z + (Math.random() - .5) * 1.6);
    s.e.setLocalEulerAngles(Math.random() * 360, Math.random() * 360, 0);
    s.e.setLocalScale(0.16, 0.03, 0.1); s.size = 0.16;
    s.v.set((Math.random() - .5) * 3.4, 2.6 + Math.random() * 2.4, (Math.random() - .5) * 3.4);
    s.life = s.maxLife = 1.7 + Math.random(); s.gravity = 3.4; s.spin = 240 + Math.random() * 360;
  }
}
function updatePool(pool, dt) {
  for (const s of pool) {
    if (s.life <= 0) continue;
    s.life -= dt;
    if (s.life <= 0) { s.e.enabled = false; continue; }
    const p = s.e.getLocalPosition();
    s.v.y -= s.gravity * dt;
    s.v.x *= (1 - 0.6 * dt); s.v.z *= (1 - 0.6 * dt); // air drag
    s.e.setLocalPosition(p.x + s.v.x * dt, Math.max(0.06, p.y + s.v.y * dt), p.z + s.v.z * dt);
    if (s.spin) s.e.rotateLocal(s.spin * dt, s.spin * 0.7 * dt, 0);
    const k = Math.min(1, s.life / (s.maxLife * 0.45));
    if (!s.spin) s.e.setLocalScale(s.size * k, s.size * k, s.size * k);
  }
}
// Adaptive quality state (auto FPS scaling + manual cycle in panel footer)
let qualityMode = 'auto', qualityLevel = 2, fpsAvg = 60, qualityTimer = 0; // 2=high 1=med 0=low
function applyQuality(level) {
  qualityLevel = level;
  app.graphicsDevice.maxPixelRatio = level === 2 ? Math.min(window.devicePixelRatio || 1, 2) : level === 1 ? 1.25 : 1;
  app.resizeCanvas();
  sun.light.shadowResolution = level === 2 ? 2048 : level === 1 ? 1024 : 512;
  sun.light.castShadows = level > 0;
  particleScale = level === 2 ? 1 : level === 1 ? 0.6 : 0.35;
  DUST.forEach((d, i) => d.e.enabled = level === 2 || i % (level === 1 ? 2 : 4) === 0);
}
// Sound: generated effects only, no music. Master compressor + generated-impulse
// reverb + filtered noise layers (steam/water/weld) + per-workshop ambient hum.
let audio = null, muted = false, master = null, reverbSend = null, noiseBuf = null, ambience = null;
function ensureAudio() {
  if (audio) { if (audio.state === 'suspended') audio.resume(); return true; }
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const comp = audio.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 6; comp.connect(audio.destination);
    master = audio.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(comp);
    const conv = audio.createConvolver(); // synthetic hall impulse
    const len = Math.floor(audio.sampleRate * 1.4), imp = audio.createBuffer(2, len, audio.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = imp.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    conv.buffer = imp;
    const wet = audio.createGain(); wet.gain.value = 0.32;
    reverbSend = audio.createGain(); reverbSend.connect(conv); conv.connect(wet); wet.connect(master);
    noiseBuf = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    return true;
  } catch (_) { return false; }
}
function tone(freq, dur, type, vol, slide, pan) {
  if (muted || !ensureAudio()) return;
  try {
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(freq, audio.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), audio.currentTime + dur);
    g.gain.setValueAtTime(vol || 0.1, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    let out = g;
    if (pan && audio.createStereoPanner) { const p = audio.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    o.connect(g); out.connect(master); out.connect(reverbSend);
    o.start(); o.stop(audio.currentTime + dur + 0.05);
  } catch (_) {}
}
function noise(dur, filterType, freq, vol, slideTo, q) {
  if (muted || !ensureAudio()) return;
  try {
    const src = audio.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = audio.createBiquadFilter(); f.type = filterType || 'lowpass'; f.Q.value = q || 0.8;
    f.frequency.setValueAtTime(freq || 800, audio.currentTime);
    if (slideTo) f.frequency.exponentialRampToValueAtTime(slideTo, audio.currentTime + dur);
    const g = audio.createGain();
    g.gain.setValueAtTime(vol || 0.05, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    src.connect(f); f.connect(g); g.connect(master); g.connect(reverbSend);
    src.start(); src.stop(audio.currentTime + dur + 0.05);
  } catch (_) {}
}
const AMBIENT_FREQ = { software: 55, ai: 62, fashion: 49, automotive: 44, robotics: 58,
  jewelry: 66, energy: 52, culinary: 47, logistics: 41, agri: 45 };
function setAmbience(id) { // very quiet workshop hum, follows the active station
  if (!audio || !master) return;
  try {
    if (!ambience) {
      const o = audio.createOscillator(), g = audio.createGain(), f = audio.createBiquadFilter();
      o.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = 220; g.gain.value = 0.011;
      o.connect(f); f.connect(g); g.connect(master); o.start();
      ambience = { o, g };
    }
    ambience.o.frequency.linearRampToValueAtTime(AMBIENT_FREQ[id] || 50, audio.currentTime + 0.8);
  } catch (_) {}
}
const sfx = {
  click: () => tone(660, .08, 'triangle', .06),
  key: () => { tone(1200 + Math.random() * 400, .04, 'square', .02); noise(.03, 'highpass', 3000, .012); },
  ok: () => { tone(880, .15, 'triangle', .1); setTimeout(() => tone(1174, .22, 'triangle', .1), 110); },
  err: () => tone(180, .25, 'sawtooth', .07, 120),
  badge: () => { [1046, 1318, 1568, 2093].forEach((f, i) => setTimeout(() => tone(f, .4, 'triangle', .11, null, (i - 1.5) / 3), i * 140));
    noise(.7, 'highpass', 6000, .02, 9000); },
  motor: () => { tone(90, .9, 'sawtooth', .05, 220); tone(180, .9, 'triangle', .04, 440); noise(.8, 'bandpass', 500, .02, 1200, 2); },
  sew: () => { for (let i = 0; i < 6; i++) setTimeout(() => { tone(300, .05, 'square', .045); noise(.04, 'bandpass', 1800, .02); }, i * 90); },
  weld: () => { noise(.35, 'highpass', 2500, .05, 5000); tone(2400, .3, 'sawtooth', .018, 400); },
  water: () => noise(.7, 'lowpass', 1400, .05, 500),
  steam: () => noise(.6, 'highpass', 1800, .035, 3200),
  lift: () => { tone(140, .7, 'triangle', .08, 260); noise(.6, 'bandpass', 700, .018, 1100, 3); },
  hammer: () => { tone(220, .14, 'square', .11, 90); tone(1568, .3, 'sine', .05); tone(2637, .22, 'sine', .03); noise(.05, 'bandpass', 2600, .04, null, 4); },
  pop: () => tone(520, .12, 'sine', .09, 980),
  sparkle: () => [1568, 2093, 2637].forEach((f, i) => setTimeout(() => tone(f, .25, 'sine', .05), i * 70)),
};
// ---------- 3D stations (one per workshop) ----------
const S = {}; // id -> {entity, refs, animate(dt,t,k)}
function station(id) { const e = new pc.Entity(id); e.enabled = false; root.addChild(e); S[id] = { entity: e, refs: {} }; return e; }

// 1 Software: desk, dual monitors, keyboard/mouse, code-driven motor + lamp, chair, plant
{ const e = station('software'), r = S.software.refs;
  blob(e, 0, -0.6, 10, 5);
  table(e, 0, 1.02, -1, 6.6, 2.6, M.woodLight, M.darkMetal);
  part(e, 'box', M.wood, -2.7, 0.55, -1, 1.1, 0.85, 2.2); // drawer pedestal
  [0.32, 0.62, 0.88].forEach(y => { part(e, 'box', M.woodLight, -2.7, y, 0.12, 0.92, 0.24, 0.04, 0, 0, 0, NC);
    part(e, 'cylinder', M.chrome, -2.7, y, 0.17, 0.34, 0.045, 0.045, 0, 0, 90, NC); });
  r.screen = screenUnit(e, -2.1, 2.55, -1.9, 3.3, 2.1, 6, M.green);
  screenUnit(e, 0.55, 2.35, -2.05, 2.0, 1.45, -16, M.neon); // second monitor, angled
  bevel(e, M.darkMetal, -2.1, 1.16, -0.45, 2.7, 0.09, 0.95, 0.04); // keyboard deck
  for (let row = 0; row < 4; row++) for (let k = 0; k < 11; k++)
    part(e, 'box', (row + k) % 7 ? M.plastic : M.neon, -3.25 + k * 0.23, 1.23, -0.72 + row * 0.19, 0.17, 0.045, 0.13, 0, 0, 0, NC);
  part(e, 'sphere', M.darkMetal, -0.45, 1.18, -0.45, 0.34, 0.18, 0.52, 0, 0, 0, NC); // mouse
  part(e, 'box', M.neon, -0.45, 1.28, -0.58, 0.05, 0.04, 0.16, 0, 0, 0, NC);
  part(e, 'cylinder', M.magenta, 1.55, 1.28, -0.35, 0.34, 0.38, 0.34, 0, 0, 0, NC); // mug
  ring(e, M.magenta, 1.76, 1.28, -0.35, 0.13, 0.035, 0, 90, 0);
  // motor rig: finned housing, shaft, guarded fan, mount + bolts, power cable
  bevel(e, M.darkMetal, 2.7, 1.16, -1.15, 1.5, 0.14, 1.3, 0.05); bolts(e, 2.7, 1.25, -1.15, 1.25, 1.05);
  r.motorBase = part(e, 'cylinder', M.steel, 2.7, 1.62, -1.45, 0.95, 0.85, 0.95, 90);
  for (let i = 0; i < 4; i++) part(e, 'cylinder', M.darkMetal, 2.7, 1.62, -1.72 + i * 0.18, 1.04, 0.07, 1.04, 90, 0, 0, NC); // cooling fins
  part(e, 'cylinder', M.chrome, 2.7, 1.62, -0.92, 0.16, 0.3, 0.16, 90, 0, 0, NC);
  r.fan = grp(e, 2.7, 1.62, -0.78);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2;
    part(r.fan, 'box', M.neon, Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0, 0.3, 0.72, 0.05, 18, 0, a * 180 / Math.PI - 90, NC); }
  part(r.fan, 'sphere', M.gold, 0, 0, 0.05, 0.4, 0.4, 0.4, 0, 0, 0, NC);
  ring(e, M.chrome, 2.7, 1.62, -0.72, 0.78, 0.035); // fan guard ring
  for (let i = 0; i < 4; i++) part(e, 'box', M.chrome, 2.7, 1.62, -0.72, 0.035, 1.5, 0.035, 0, 0, i * 45, NC);
  cable(e, [[2.7, 1.3, -1.8], [2.2, 1.12, -2.1], [0.6, 1.1, -2.15], [-0.6, 1.35, -2.0]], M.rubber, 0.06);
  // articulated desk lamp (bulb = r.lamp, recoloured by code)
  part(e, 'cylinder', M.darkMetal, 4.35, 1.14, -1.7, 0.62, 0.1, 0.62, 0, 0, 0, NC);
  cable(e, [[4.35, 1.18, -1.7], [4.5, 2.2, -1.75], [3.95, 2.85, -1.6]], M.steel, 0.09);
  part(e, 'cone', M.purple, 3.85, 2.95, -1.55, 0.78, 0.62, 0.78, 155, 0, 25);
  r.lamp = part(e, 'sphere', M.dark, 3.78, 2.8, -1.42, 0.42, 0.42, 0.42, 0, 0, 0, NC);
  // office chair + plant, clear of the desk front (z>0.6)
  const ch = grp(e, -2.1, 0, 1.35, 0, 18, 0);
  bevel(ch, M.purple, 0, 0.95, 0, 1.25, 0.18, 1.15, 0.08);
  bevel(ch, M.purple, 0, 1.85, 0.55, 1.15, 1.5, 0.16, 0.07);
  part(ch, 'cylinder', M.chrome, 0, 0.5, 0, 0.13, 0.85, 0.13, 0, 0, 0, NC);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2;
    part(ch, 'box', M.darkMetal, Math.cos(a) * 0.42, 0.12, Math.sin(a) * 0.42, 0.85, 0.07, 0.12, 0, -a * 180 / Math.PI, 0, NC);
    part(ch, 'sphere', M.rubber, Math.cos(a) * 0.8, 0.09, Math.sin(a) * 0.8, 0.17, 0.17, 0.17, 0, 0, 0, NC); }
  plant(e, 5.3, 0, 0.9, 1.15);
  r.speed = 0; r.lampOn = false;
  S.software.animate = (dt, t) => { r.fan.rotateLocal(0, 0, r.speed * 4.5 * dt); };
}
// 2 AI: sorting conveyor with rollers/rails, scanner arch with cameras, open bins, products
{ const e = station('ai'), r = S.ai.refs;
  blob(e, 0, -0.4, 12, 6);
  bevel(e, M.darkMetal, 0, 0.78, -1, 9.4, 0.22, 1.9, 0.07); // belt bed
  for (let i = 0; i < 13; i++) part(e, 'box', M.rubber, -4.3 + i * 0.72, 0.905, -1, 0.6, 0.035, 1.62, 0, 0, 0, NC); // belt slats
  part(e, 'box', M.chrome, 0, 1.12, -1.98, 9.4, 0.07, 0.07, 0, 0, 0, NC); // guide rails
  part(e, 'box', M.chrome, 0, 1.12, -0.02, 9.4, 0.07, 0.07, 0, 0, 0, NC);
  for (let i = 0; i < 8; i++) { part(e, 'cylinder', M.steel, -4 + i * 1.15, 0.6, -1, 0.2, 1.7, 0.2, 90, 0, 0, NC);
    part(e, 'cylinder', M.darkMetal, -4 + i * 1.15, 0.6, -0.12, 0.3, 0.08, 0.3, 90, 0, 0, NC); }
  legs(e, 0, -1, 8.6, 1.5, 0.68, M.darkMetal);
  part(e, 'cylinder', M.orange, -4.85, 0.72, -1, 0.55, 0.7, 0.55, 90); // drive motor drum
  // scanner arch: rounded posts, housing, camera lenses, LED ring, translucent scan plane
  [-1.05, 1.05].forEach(z => { part(e, 'cylinder', M.purple, 0, 2.35, -1 + z, 0.34, 3.1, 0.34);
    part(e, 'cylinder', M.darkMetal, 0, 0.85, -1 + z, 0.55, 0.18, 0.55, 0, 0, 0, NC); });
  bevel(e, M.purple, 0, 4.05, -1, 1.15, 0.62, 2.75, 0.12);
  part(e, 'box', M.neon, 0, 3.72, -1, 0.9, 0.07, 2.4, 0, 0, 0, NC);
  [-0.65, 0, 0.65].forEach(z => { part(e, 'cylinder', M.darkMetal, 0, 3.68, -1 + z, 0.3, 0.22, 0.3, 0, 0, 0, NC);
    part(e, 'cylinder', M.screen, 0, 3.56, -1 + z, 0.2, 0.05, 0.2, 0, 0, 0, NC); });
  r.scan = part(e, 'box', M.scanGlass, 0, 2.3, -1, 0.05, 2.75, 1.85, 0, 0, 0, { cast: false, receive: false });
  const bin = (x, z, mat) => { const g = grp(e, x, 0, z);
    bevel(g, mat, 0, 0.62, 0, 1.85, 1.24, 1.85, 0.09);
    part(g, 'box', M.dark, 0, 1.2, 0, 1.55, 0.12, 1.55, 0, 0, 0, NC); // open mouth
    [[0, -0.92, 1.95, 0.1], [0, 0.92, 1.95, 0.1], [-0.92, 0, 0.1, 1.95], [0.92, 0, 0.1, 1.95]].forEach(([a, c, w, d]) =>
      part(g, 'box', M.darkMetal, a, 1.28, c, w, 0.09, d, 0, 0, 0, NC)); // rim
    part(g, 'box', M.white, 0, 0.72, 0.95, 0.85, 0.42, 0.04, 0, 0, 0, NC); // label
    return g; };
  r.goodBin = bin(5.1, 1.9, M.green); r.badBin = bin(5.1, -3.6, M.red);
  r.items = [];
  for (let i = 0; i < 6; i++) { const g = grp(e, -4 + i * 1.5, 1.05, -1);
    if (i % 2) { // bottle: body, shoulder, neck, cap, label
      part(g, 'cylinder', M.glass, 0, 0.02, 0, 0.5, 0.72, 0.5, 0, 0, 0, NC);
      part(g, 'cylinder', M.red, 0, -0.05, 0, 0.52, 0.3, 0.52, 0, 0, 0, NC);
      part(g, 'cone', M.glass, 0, 0.48, 0, 0.42, 0.24, 0.42, 0, 0, 0, NC);
      part(g, 'cylinder', M.darkMetal, 0, 0.66, 0, 0.2, 0.16, 0.2, 0, 0, 0, NC);
    } else crate(g, 0, 0.1, 0, 0.66, M.box);
    r.items.push(g); }
  // control pedestal + safety floor stripe, clear of belt/bins
  part(e, 'cylinder', M.darkMetal, -3.4, 0.75, 1.7, 0.16, 1.5, 0.16, 0, 0, 0, NC);
  screenUnit(e, -3.4, 2.05, 1.7, 1.5, 1.05, 12, M.neon);
  part(e, 'sphere', M.red, -2.75, 1.62, 1.72, 0.17, 0.17, 0.17, 0, 0, 0, NC); // e-stop
  for (let i = 0; i < 7; i++) part(e, 'box', i % 2 ? M.gold : M.dark, -4.2 + i * 1.4, 0.09, 0.85, 1.25, 0.03, 0.3, 0, 0, 0, NC);
  r.running = false;
  S.ai.animate = (dt, t) => { r.scan.enabled = Math.sin(t * 5) > -0.4;
    if (r.running) r.items.forEach((it, i) => { const x = -4.5 + ((t * 1.6 + i * 1.6) % 9.6);
      it.setLocalPosition(x, 1.05 + (x > 4 ? Math.abs(Math.sin(t * 3 + i)) * .5 : 0), -1 + (x > 4 ? (i % 2 ? -1.6 : 1.7) * Math.min(1, (x - 4) * 2) : 0)); }); };
}
// 3 Fashion: sewing table/machine with spool+handwheel, fabric, dress form, rolls, tools
{ const e = station('fashion'), r = S.fashion.refs;
  blob(e, 0, -0.6, 10, 5);
  table(e, -1, 1.05, -1, 6.8, 2.7, M.woodLight, M.darkMetal);
  part(e, 'box', M.wood, 1.55, 0.55, -1, 1.15, 0.85, 2.3);
  [0.35, 0.72].forEach(y => part(e, 'cylinder', M.chrome, 1.55, y, 0.18, 0.36, 0.045, 0.045, 0, 0, 90, NC));
  r.fabric = part(e, 'box', M.pink, -2.1, 1.16, -0.85, 3.1, 0.07, 1.85);
  part(e, 'box', M.white, -2.1, 1.21, -0.85, 3.14, 0.025, 0.34, 0, 0, 0, NC); // folded hem stripe
  for (let i = 0; i < 9; i++) part(e, 'box', M.white, -3.45 + i * 0.34, 1.205, -0.32, 0.18, 0.02, 0.05, 0, 0, 0, NC); // stitches
  // sewing machine: base plate, column, arm, face plate, spool, tension discs, needle, presser foot
  bevel(e, M.plastic, -2.55, 1.22, -1.72, 2.9, 0.16, 0.85, 0.05);
  bevel(e, M.plastic, -3.75, 1.85, -1.72, 0.55, 1.15, 0.72, 0.1);
  bevel(e, M.plastic, -2.55, 2.28, -1.72, 2.75, 0.52, 0.66, 0.12);
  part(e, 'box', M.purple, -2.55, 2.02, -1.36, 2.5, 0.1, 0.04, 0, 0, 0, NC); // accent stripe
  bevel(e, M.steel, -1.32, 1.95, -1.72, 0.34, 0.95, 0.6, 0.06);
  part(e, 'cylinder', M.chrome, -3.35, 2.72, -1.72, 0.05, 0.42, 0.05, 0, 0, 0, NC); // spool pin
  part(e, 'cylinder', M.magenta, -3.35, 2.78, -1.72, 0.24, 0.34, 0.24, 0, 0, 0, NC); // thread spool
  part(e, 'cylinder', M.chrome, -1.62, 2.25, -1.34, 0.24, 0.06, 0.24, 90, 0, 0, NC); // tension disc
  cable(e, [[-3.35, 2.9, -1.66], [-2.2, 2.62, -1.4], [-1.62, 2.28, -1.36], [-1.32, 1.75, -1.55]], M.magenta, 0.025);
  r.needle = part(e, 'cylinder', M.chrome, -1.32, 1.5, -1.62, 0.045, 0.62, 0.045, 0, 0, 0, NC);
  part(e, 'box', M.steel, -1.32, 1.24, -1.62, 0.3, 0.05, 0.42, 0, 0, 0, NC); // presser foot
  r.wheel = grp(e, -4.18, 2.28, -1.72, 0, 0, 90); // handwheel: rim + spokes (local Y = axle)
  ring(r.wheel, M.gold, 0, 0, 0, 0.39, 0.055, 90, 0, 0);
  for (let i = 0; i < 4; i++) part(r.wheel, 'box', M.gold, 0, 0, 0, 0.72, 0.07, 0.09, 0, i * 45, 0, NC);
  part(r.wheel, 'cylinder', M.darkMetal, 0, 0, 0, 0.22, 0.16, 0.22, 0, 0, 0, NC);
  // spools, pin cushion, scissors on the table (right side, clear of fabric)
  [M.neon, M.gold, M.leaf].forEach((m, i) => { part(e, 'cylinder', M.woodLight, 0.35 + i * 0.42, 1.3, -1.95, 0.26, 0.36, 0.26, 0, 0, 0, NC);
    part(e, 'cylinder', m, 0.35 + i * 0.42, 1.3, -1.95, 0.3, 0.22, 0.3, 0, 0, 0, NC); });
  part(e, 'sphere', M.red, 0.7, 1.2, -0.45, 0.42, 0.3, 0.42, 0, 0, 0, NC);
  for (let i = 0; i < 5; i++) part(e, 'cylinder', M.chrome, 0.58 + (i % 3) * 0.13, 1.42, -0.5 + Math.floor(i / 3) * 0.14, 0.025, 0.3, 0.025, 12, 0, 8, NC);
  ring(e, M.steel, 1.55, 1.16, -0.5, 0.14, 0.035, 90, 0, 0);
  ring(e, M.steel, 1.88, 1.16, -0.42, 0.14, 0.035, 90, 0, 0);
  part(e, 'cone', M.chrome, 1.95, 1.15, -0.85, 0.16, 0.75, 0.05, 90, 0, -18, NC);
  // dress form: tripod stand, torso, skirt (r.dress), neck cap, measuring tape
  part(e, 'cylinder', M.darkMetal, 3.6, 0.95, -1.1, 0.13, 1.9, 0.13, 0, 0, 0, NC);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2;
    part(e, 'box', M.darkMetal, 3.6 + Math.cos(a) * 0.42, 0.09, -1.1 + Math.sin(a) * 0.42, 0.9, 0.07, 0.12, 0, -a * 180 / Math.PI, 0, NC); }
  part(e, 'sphere', M.box, 3.6, 2.85, -1.1, 0.92, 1.25, 0.72);
  part(e, 'cylinder', M.wood, 3.6, 3.62, -1.1, 0.2, 0.3, 0.2, 0, 0, 0, NC);
  r.dress = part(e, 'cone', M.pink, 3.6, 2.05, -1.1, 1.75, 2.15, 1.75);
  part(r.dress, 'cylinder', M.gold, 0, -0.44, 0, 0.94, 0.05, 0.94, 0, 0, 0, NC); // hem trim (child, scales with cone)
  ring(e, M.gold, 3.6, 2.78, -1.1, 0.52, 0.04, 78, 0, 14); // measuring tape
  // fabric rolls in a basket, front-left clear of table legs
  part(e, 'cylinder', M.wood, -4.9, 0.45, 0.9, 1.15, 0.9, 1.15);
  [[M.pink, -0.25, 0.1, 8], [M.car, 0.22, -0.15, -7], [M.purple, 0.05, 0.28, 3]].forEach(([m, dx, dz, tilt]) =>
    part(e, 'cylinder', m, -4.9 + dx, 1.45, 0.9 + dz, 0.34, 1.9, 0.34, tilt, 0, tilt));
  plant(e, 5.4, 0, 0.8, 1.0, M.purple);
  r.sewing = false;
  S.fashion.animate = (dt, t) => { if (r.sewing) { r.needle.setLocalPosition(-1.32, 1.5 + Math.sin(t * 22) * .18, -1.62); r.wheel.rotateLocal(0, 300 * dt, 0); }
    if (r.dress.enabled) r.dress.rotateLocal(0, 35 * dt, 0); };
}
// 4 Automotive EV: shaped car, detailed wheels, battery/motor/inverter, charger, tool cart
{ const e = station('automotive'), r = S.automotive.refs;
  blob(e, 0, 0.5, 9.5, 5);
  bevel(e, M.darkMetal, 0, 0.14, 0.5, 8.2, 0.28, 4.6, 0.18); // lift platform
  part(e, 'box', M.gold, 0, 0.3, 2.72, 8.2, 0.05, 0.16, 0, 0, 0, NC);
  part(e, 'box', M.gold, 0, 0.3, -1.72, 8.2, 0.05, 0.16, 0, 0, 0, NC);
  // body: bevelled lower shell, sloped hood/trunk, glass cabin, roof, bumpers, lights, trim
  bevel(e, M.car, 0, 1.12, 0.5, 5.9, 0.92, 2.35, 0.28);
  part(e, 'box', M.car, 2.55, 1.62, 0.5, 1.7, 0.34, 2.15, 0, 0, -13); // hood slope
  part(e, 'box', M.car, -2.6, 1.6, 0.5, 1.4, 0.32, 2.15, 0, 0, 11);   // trunk slope
  bevel(e, M.glass, -0.25, 2.02, 0.5, 3.0, 0.85, 2.05, 0.3).children.forEach(c => { c.render.castShadows = false; });
  bevel(e, M.car, -0.25, 2.48, 0.5, 2.35, 0.16, 1.9, 0.14); // roof
  [[1.12, -0.42], [1.12, 1.42], [-1.62, -0.42], [-1.62, 1.42]].forEach(([x, z]) =>
    part(e, 'box', M.darkMetal, x, 2.02, z, 0.14, 0.85, 0.14, 0, 0, x > 0 ? -14 : 14, NC)); // pillars
  bevel(e, M.darkMetal, 3.02, 0.82, 0.5, 0.42, 0.55, 2.3, 0.16); // bumpers
  bevel(e, M.darkMetal, -3.02, 0.82, 0.5, 0.42, 0.55, 2.3, 0.16);
  [-0.28, 1.28].forEach(z => { bevel(e, M.headlight, 3.18, 1.32, z, 0.16, 0.3, 0.72, 0.07);
    bevel(e, M.red, -3.18, 1.34, z, 0.14, 0.26, 0.72, 0.06); });
  for (let i = 0; i < 4; i++) part(e, 'box', M.chrome, 3.24, 0.98 + i * 0.11, 0.5, 0.05, 0.05, 1.35, 0, 0, 0, NC); // grille
  part(e, 'box', M.white, 3.26, 0.68, 0.5, 0.04, 0.3, 0.95, 0, 0, 0, NC); // plate
  [-0.72, 1.72].forEach(z => { // side trim, door seams/handles, mirrors (both flanks)
    part(e, 'box', M.chrome, 0, 0.78, z, 5.2, 0.07, 0.04, 0, 0, 0, NC);
    [-1.15, 0.35].forEach(x => part(e, 'box', M.dark, x, 1.35, z, 0.045, 0.85, 0.03, 0, 0, 0, NC));
    [-0.55, 0.95].forEach(x => part(e, 'box', M.chrome, x, 1.52, z + (z > 0.5 ? 0.05 : -0.05), 0.42, 0.07, 0.06, 0, 0, 0, NC));
    part(e, 'box', M.car, 1.35, 2.12, z + (z > 0.5 ? 0.22 : -0.22), 0.34, 0.24, 0.14, 0, 0, 0, NC); });
  part(e, 'cylinder', M.darkMetal, 2.2, 1.45, 1.72, 0.3, 0.06, 0.3, 90, 0, 0, NC); // charge port
  r.wheels = [[-1.95, -0.68], [1.95, -0.68], [-1.95, 1.68], [1.95, 1.68]].map(([x, z]) => wheel(e, x, 0.82, z, 0.54, 0.36));
  [[-1.95, -0.74], [1.95, -0.74], [-1.95, 1.74], [1.95, 1.74]].forEach(([x, z]) =>
    ring(e, M.darkMetal, x, 0.86, z, 0.64, 0.07, 0, 0, 0, 180)); // wheel-arch trim
  // EV internals (children use compensated local scale so they travel with each part)
  r.battery = part(e, 'box', M.red, 0, 0.52, 0.5, 3.6, 0.34, 1.7);
  part(r.battery, 'box', M.darkMetal, 0, 0.56, 0, 0.94, 0.16, 0.94, 0, 0, 0, NC);
  for (let i = 0; i < 6; i++) part(r.battery, 'box', M.chrome, -0.4 + i * 0.16, 0.68, 0, 0.03, 0.1, 0.86, 0, 0, 0, NC);
  part(r.battery, 'cylinder', M.copper, 0.44, 0.72, 0.3, 0.035, 0.35, 0.035, 0, 0, 0, NC);
  r.motor = part(e, 'cylinder', M.orange, 2.25, 0.95, 0.5, 0.82, 1.15, 0.82, 0, 0, 90);
  for (let i = 0; i < 3; i++) part(r.motor, 'cylinder', M.darkMetal, 0, -0.3 + i * 0.3, 0, 1.08, 0.13, 1.08, 0, 0, 0, NC);
  part(r.motor, 'cylinder', M.chrome, 0, 0.62, 0, 0.22, 0.3, 0.22, 0, 0, 0, NC);
  r.inverter = part(e, 'box', M.purple, 1.15, 1.02, 0.5, 0.95, 0.52, 1.15);
  for (let i = 0; i < 5; i++) part(r.inverter, 'box', M.steel, -0.36 + i * 0.18, 0.56, 0, 0.08, 0.14, 0.9, 0, 0, 0, NC); // heatsink fins
  cable(e, [[1.15, 1.32, 0.5], [1.75, 1.45, 0.5], [2.25, 1.3, 0.5]], M.orange, 0.09); // HV cable
  // charger cabinet + cable to car, tool cart, traffic cone
  bevel(e, M.plastic, 4.9, 1.25, -1.9, 0.95, 2.5, 0.7, 0.12);
  screenUnit(e, 4.9, 1.95, -1.5, 0.78, 0.62, 0, M.green);
  part(e, 'cylinder', M.darkMetal, 4.9, 1.25, -1.52, 0.34, 0.08, 0.34, 90, 0, 0, NC);
  cable(e, [[4.65, 1.15, -1.55], [3.9, 0.55, -0.4], [2.9, 0.9, 1.2], [2.25, 1.42, 1.7]], M.rubber, 0.075);
  const cart = grp(e, -4.7, 0, -1.7, 0, 14, 0);
  bevel(cart, M.red, 0, 0.85, 0, 1.5, 1.25, 0.95, 0.08);
  [0.5, 0.85, 1.2].forEach(y => { part(cart, 'box', M.darkMetal, 0, y, 0.49, 1.3, 0.26, 0.04, 0, 0, 0, NC);
    part(cart, 'cylinder', M.chrome, 0, y, 0.54, 0.5, 0.05, 0.05, 0, 0, 90, NC); });
  [[-0.6, -0.35], [0.6, -0.35], [-0.6, 0.35], [0.6, 0.35]].forEach(([x, z]) => wheel(cart, x, 0.17, z, 0.17, 0.11, M.steel));
  part(cart, 'cylinder', M.steel, -0.35, 1.58, 0, 0.09, 0.75, 0.09, 0, 0, 65, NC); // wrench-ish tool
  ring(cart, M.steel, -0.68, 1.72, 0, 0.15, 0.045, 90, 0, 0);
  part(e, 'cone', M.orange, 4.3, 0.55, 2.6, 0.62, 1.1, 0.62);
  part(e, 'box', M.white, 4.3, 0.62, 2.6, 0.5, 0.18, 0.5, 0, 0, 0, NC);
  part(e, 'box', M.orange, 4.3, 0.05, 2.6, 0.85, 0.09, 0.85, 0, 0, 0, NC);
  r.fault = part(e, 'sphere', M.red, 2.6, 2.15, 0.5, 0.36, 0.36, 0.36, 0, 0, 0, NC);
  ring(r.fault, M.red, 0, 0, 0, 1.65, 0.2, 25, 0, 0);
  r.partOut = 0; r.fixed = false;
  S.automotive.animate = (dt, t) => { const o = r.partOut;
    r.battery.setLocalPosition(0, .52 - o * .08, .5 + o * 2.7); r.motor.setLocalPosition(2.25, .95 + o * .55, .5 + o * 2.3);
    r.inverter.setLocalPosition(1.15, 1.02 + o * .85, .5 + o * 2.5);
    r.fault.enabled = !r.fixed && Math.sin(t * 6) > 0;
    if (r.fixed) r.wheels.forEach(w => w.rotateLocal(0, 160 * dt, 0)); };
}
// 5 Robotics: articulated arm with joints/cables/gripper, conveyor, wiring board, cabinet
{ const e = station('robotics'), r = S.robotics.refs;
  blob(e, 0, -1.2, 11, 5.5);
  table(e, -3.6, 1.02, -1.7, 3.4, 2.5, M.steel, M.darkMetal);
  const base = grp(e, -3.6, 1.1, -1.7);
  part(base, 'cylinder', M.darkMetal, 0, 0.1, 0, 1.35, 0.2, 1.35, 0, 0, 0, NC);
  bolts(base, 0, 0.22, 0, 1.05, 1.05);
  part(base, 'cylinder', M.gold, 0, 0.42, 0, 0.95, 0.48, 0.95);
  part(base, 'cylinder', M.darkMetal, 0, 0.66, 0, 1.04, 0.12, 1.04, 0, 0, 0, NC);
  r.shoulder = grp(base, 0, 0.72, 0);
  part(r.shoulder, 'sphere', M.orange, 0, 0, 0, 0.72, 0.72, 0.72);
  bevel(r.shoulder, M.steel, 0, 0.85, 0, 0.46, 1.7, 0.46, 0.12);
  part(r.shoulder, 'box', M.orange, 0, 0.85, 0.25, 0.3, 1.45, 0.05, 0, 0, 0, NC); // arm stripe
  cable(r.shoulder, [[-0.3, -0.1, -0.2], [-0.38, 0.8, -0.28], [-0.28, 1.6, -0.2]], M.rubber, 0.07);
  r.elbow = grp(r.shoulder, 0, 1.72, 0);
  part(r.elbow, 'sphere', M.neon, 0, 0, 0, 0.6, 0.6, 0.6);
  part(r.elbow, 'cylinder', M.darkMetal, 0, 0, 0, 0.66, 0.3, 0.66, 90, 0, 0, NC);
  bevel(r.elbow, M.steel, 0, 0.68, 0, 0.36, 1.36, 0.36, 0.1);
  cable(r.elbow, [[0.24, 0.05, -0.18], [0.3, 0.7, -0.22], [0.18, 1.3, -0.12]], M.orange, 0.055);
  part(r.elbow, 'cylinder', M.gold, 0, 1.45, 0, 0.42, 0.3, 0.42, 0, 0, 0, NC); // wrist
  [-0.2, 0.2].forEach(x => { part(r.elbow, 'box', M.darkMetal, x, 1.85, 0, 0.11, 0.55, 0.16, 0, 0, x > 0 ? -7 : 7, NC);
    part(r.elbow, 'box', M.rubber, x * 0.82, 2.08, 0, 0.09, 0.22, 0.2, 0, 0, 0, NC); }); // gripper fingers+pads
  // conveyor: bed, slats, rollers, rails, legs
  bevel(e, M.darkMetal, 1.3, 0.72, -1.7, 5.6, 0.2, 1.35, 0.06);
  for (let i = 0; i < 9; i++) part(e, 'cylinder', M.chrome, -1.15 + i * 0.62, 0.86, -1.7, 0.13, 1.15, 0.13, 90, 0, 0, NC);
  part(e, 'box', M.chrome, 1.3, 1.08, -2.42, 5.6, 0.06, 0.06, 0, 0, 0, NC);
  part(e, 'box', M.chrome, 1.3, 1.08, -0.98, 5.6, 0.06, 0.06, 0, 0, 0, NC);
  legs(e, 1.3, -1.7, 5.0, 1.05, 0.62, M.darkMetal);
  r.crates = [0, 1, 2].map(i => crate(e, -0.6 + i * 1.6, 1.28, -1.7, 0.66, [M.box, M.crate, M.box][i]));
  // wiring board: panel, DIN rail, terminal blocks, coloured wire runs, LED bezels
  bevel(e, M.darkMetal, 4.7, 2.15, -3.6, 2.9, 3.3, 0.2, 0.08);
  part(e, 'box', M.steel, 4.7, 3.35, -3.46, 2.4, 0.12, 0.08, 0, 0, 0, NC);
  for (let i = 0; i < 6; i++) part(e, 'box', i % 2 ? M.plastic : M.purple, 3.75 + i * 0.38, 3.35, -3.4, 0.3, 0.34, 0.14, 0, 0, 0, NC);
  r.wireLeds = [M.red, M.neon, M.orange, M.green].map((m, i) => {
    const x = 4.05 + (i % 2) * 1.3, y = 2.75 - Math.floor(i / 2) * 1.25;
    part(e, 'cylinder', M.chrome, x, y, -3.47, 0.44, 0.1, 0.44, 90, 0, 0, NC);
    return part(e, 'sphere', m, x, y, -3.4, 0.3, 0.3, 0.3, 0, 0, 0, NC); });
  cable(e, [[4.05, 2.75, -3.42], [4.05, 3.3, -3.38], [4.5, 3.35, -3.36]], M.red, 0.045);
  cable(e, [[5.35, 2.75, -3.42], [5.35, 3.3, -3.38], [4.95, 3.35, -3.36]], M.neon, 0.045);
  cable(e, [[4.05, 1.5, -3.42], [4.7, 1.15, -3.38], [5.35, 1.5, -3.42]], M.orange, 0.045);
  part(e, 'box', M.white, 4.7, 0.85, -3.47, 1.5, 0.4, 0.04, 0, 0, 0, NC); // board label
  // control cabinet with screen + e-stop, safety fence panel (left, clear of arm swing)
  bevel(e, M.steel, 5.6, 1.05, -0.6, 1.15, 2.1, 0.85, 0.09);
  screenUnit(e, 5.6, 1.72, -0.14, 0.9, 0.72, 0, M.orange);
  part(e, 'cylinder', M.gold, 5.35, 1.05, -0.14, 0.3, 0.1, 0.3, 90, 0, 0, NC);
  part(e, 'sphere', M.red, 5.35, 1.05, -0.05, 0.24, 0.24, 0.24, 0, 0, 0, NC);
  [-5.9, -5.9].forEach(() => {});
  part(e, 'box', M.glass, -6.1, 1.55, -1.7, 0.06, 2.5, 3.4, 0, 0, 0, { cast: false, receive: false });
  [-3.35, -1.7, -0.05].forEach(z => part(e, 'cylinder', M.gold, -6.1, 1.55, z, 0.12, 3.1, 0.12, 0, 0, 0, NC));
  part(e, 'box', M.gold, -6.1, 3.05, -1.7, 0.1, 0.1, 3.5, 0, 0, 0, NC);
  r.on = false;
  S.robotics.animate = (dt, t) => { const k = r.on ? 1 : .12;
    r.shoulder.setLocalEulerAngles(0, Math.sin(t * .8) * 32 * k, -16 - Math.sin(t * 1.1) * 18 * k);
    r.elbow.setLocalEulerAngles(0, 0, 40 + Math.sin(t * 1.3) * 26 * k);
    if (r.on) r.crates.forEach((c, i) => c.setLocalPosition(-1 + ((t * 1.2 + i * 1.7) % 5), 1.28, -1.7)); };
}

// 6 Jewelry: jeweller bench, velvet ring stand, prong-set gems, loupe/pliers, polisher, lamp
{ const e = station('jewelry'), r = S.jewelry.refs;
  blob(e, 0, -0.8, 10, 5);
  table(e, 0, 1.08, -1.3, 6.4, 2.7, M.wood, M.wood);
  [-2.2, 2.2].forEach(x => { part(e, 'box', M.woodLight, x, 0.62, -0.02, 1.7, 0.62, 0.05, 0, 0, 0, NC);
    part(e, 'sphere', M.brass, x, 0.62, 0.05, 0.14, 0.14, 0.14, 0, 0, 0, NC); }); // drawers+knobs
  part(e, 'box', M.leafDark, 0, 1.17, -1.3, 3.4, 0.05, 1.9, 0, 0, 0, NC); // bench mat
  // velvet display stand + ring with inner band and stone setting
  part(e, 'cylinder', M.purple, 0, 1.32, -1.3, 1.7, 0.26, 1.7);
  part(e, 'cone', M.purple, 0, 1.85, -1.3, 1.05, 0.85, 1.05);
  part(e, 'cylinder', M.gold, 0, 1.46, -1.3, 1.78, 0.09, 1.78, 0, 0, 0, NC);
  r.ring = grp(e, 0, 2.75, -1.3, 16, 0, 0);
  ring(r.ring, M.gold, 0, 0, 0, 0.86, 0.13); // band
  ring(r.ring, M.brass, 0, 0, 0.1, 0.8, 0.055); // inner band highlight
  r.metal = part(e, 'box', M.steel, -2.55, 1.32, -1.3, 1.1, 0.32, 0.8);
  part(r.metal, 'box', M.darkMetal, 0, 0.53, 0, 0.7, 0.08, 0.5, 0, 0, 0, NC); // ingot stamp
  part(e, 'box', M.darkMetal, -2.55, 1.18, -1.3, 1.45, 0.1, 1.1, 0, 0, 0, NC); // anvil plate
  r.hammer = grp(e, -2.55, 2.35, -1.3);
  part(r.hammer, 'cylinder', M.woodLight, 0, 0.5, 0, 0.13, 1.25, 0.13, 0, 0, 28, NC);
  bevel(r.hammer, M.steel, -0.34, 1.08, 0, 0.78, 0.42, 0.42, 0.08);
  part(r.hammer, 'cylinder', M.chrome, -0.72, 1.08, 0, 0.4, 0.1, 0.4, 0, 0, 90, NC);
  r.gems = [];
  const gm = [M.gemR, M.gemB, M.gemG, M.gemR, M.gemB];
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + 0.5;
    const g = part(e, 'sphere', gm[i], Math.cos(a) * .93, 2.75 + Math.sin(a) * .93, -1.12, .36, .44, .36, 0, 0, 0, NC);
    part(g, 'cone', gm[i], 0, -0.75, 0, 0.85, 0.9, 0.85, 180, 0, 0, NC); // faceted pavilion
    [-0.42, 0.42].forEach(dx => part(g, 'cylinder', M.gold, dx, 0.1, 0.3, 0.14, 0.9, 0.14, 0, 0, 0, NC)); // prongs
    g.enabled = false; r.gems.push(g); }
  // gem tray with compartments + loose stones, loupe, pliers (right of stand)
  bevel(e, M.woodLight, 2.45, 1.2, -0.55, 1.7, 0.14, 1.1, 0.04);
  for (let i = 0; i < 4; i++) { part(e, 'box', M.dark, 1.85 + i * 0.4, 1.28, -0.55, 0.32, 0.05, 0.85, 0, 0, 0, NC);
    part(e, 'sphere', gm[i], 1.85 + i * 0.4, 1.38, -0.55, 0.2, 0.24, 0.2, 0, 0, 0, NC); }
  ring(e, M.brass, 2.3, 1.32, -1.95, 0.31, 0.05, 90, 0, 0); // loupe
  part(e, 'cylinder', M.glass, 2.3, 1.32, -1.95, 0.5, 0.04, 0.5, 0, 0, 0, NC);
  part(e, 'cylinder', M.wood, 2.3, 1.28, -1.45, 0.09, 0.55, 0.09, 90, 0, 0, NC);
  cable(e, [[1.35, 1.22, -2.05], [1.7, 1.22, -1.8]], M.steel, 0.09); // pliers jaws/handles
  cable(e, [[1.35, 1.22, -1.6], [1.7, 1.22, -1.82]], M.steel, 0.09);
  part(e, 'sphere', M.darkMetal, 1.72, 1.24, -1.82, 0.16, 0.12, 0.16, 0, 0, 0, NC);
  // polishing machine: motor box, spinning-look buffing wheel, guard
  bevel(e, M.darkMetal, -4.6, 0.75, -2.2, 1.3, 1.5, 1.1, 0.1);
  part(e, 'cylinder', M.white, -4.6, 1.85, -2.2, 1.15, 0.42, 1.15, 90, 0, 0);
  part(e, 'cylinder', M.steel, -4.6, 1.85, -1.95, 0.3, 0.12, 0.3, 90, 0, 0, NC);
  // bench lamp + small safe + plant
  part(e, 'cylinder', M.darkMetal, 4.5, 1.16, -2.1, 0.6, 0.1, 0.6, 0, 0, 0, NC);
  cable(e, [[4.5, 1.2, -2.1], [4.65, 2.3, -2.15], [4.05, 2.95, -1.9]], M.steel, 0.09);
  part(e, 'cone', M.gold, 3.95, 3.02, -1.85, 0.8, 0.62, 0.8, 150, 0, 22);
  part(e, 'sphere', M.lampWarm, 3.88, 2.88, -1.72, 0.4, 0.4, 0.4, 0, 0, 0, NC);
  bevel(e, M.darkMetal, 4.9, 0.62, 0.7, 1.25, 1.24, 1.1, 0.08);
  part(e, 'cylinder', M.chrome, 4.9, 0.72, 1.28, 0.52, 0.1, 0.52, 90, 0, 0, NC); // safe dial
  part(e, 'cylinder', M.gold, 4.9, 0.72, 1.36, 0.14, 0.1, 0.14, 90, 0, 0, NC);
  plant(e, -5.3, 0, 0.9, 1.05, M.gold);
  r.hammering = 0; r.polished = false;
  S.jewelry.animate = (dt, t) => { r.ring.rotateLocal(0, (r.polished ? 60 : 14) * dt, 0);
    r.hammer.setLocalEulerAngles(0, 0, r.hammering > 0 ? Math.sin(t * 14) * 26 : 0); if (r.hammering > 0) r.hammering -= dt; };
}
// 7 Energy: framed PV panels (tilt group), reactor containment, cooling tower, inverter, sun
{ const e = station('energy'), r = S.energy.refs;
  blob(e, 0, -1.6, 13, 6);
  part(e, 'cylinder', M.stone, 0, 0.06, -2.2, 13.5, 0.12, 6.4, 0, 0, 0, { cast: false }); // gravel pad
  r.panels = [];
  for (let i = 0; i < 3; i++) { const px = -4.6 + i * 2.7;
    part(e, 'cylinder', M.steel, px, 0.55, -2.5, 0.16, 1.1, 0.16, 0, 0, 0, NC); // fixed post (doesn't tilt)
    part(e, 'box', M.darkMetal, px, 0.1, -2.5, 0.85, 0.16, 0.85, 0, 0, 0, NC);
    const tilt = grp(e, px, 1.35, -2.5); r.panels.push(tilt);
    bevel(tilt, M.chrome, 0, 0, 0, 2.45, 0.1, 1.85, 0.04); // aluminium frame
    part(tilt, 'box', M.solar, 0, 0.065, 0, 2.3, 0.045, 1.7, 0, 0, 0, NC); // PV glass
    for (let gx = 0; gx < 5; gx++) part(tilt, 'box', M.chrome, -0.92 + gx * 0.46, 0.095, 0, 0.035, 0.02, 1.66, 0, 0, 0, NC);
    for (let gz = 0; gz < 4; gz++) part(tilt, 'box', M.chrome, 0, 0.095, -0.64 + gz * 0.43, 2.26, 0.02, 0.035, 0, 0, 0, NC);
    part(tilt, 'box', M.darkMetal, 0, -0.14, 0.35, 0.7, 0.16, 0.5, 0, 0, 0, NC); // junction box
  }
  cable(e, [[-4.6, 0.9, -2.2], [-2.5, 0.25, -1.2], [0.4, 0.25, -1.1], [1.6, 0.8, -1.6]], M.rubber, 0.07);
  // inverter + battery cabinet between panels and reactor
  bevel(e, M.plastic, 1.85, 1.0, -2.3, 1.25, 2.0, 0.85, 0.09);
  screenUnit(e, 1.85, 1.62, -1.84, 0.92, 0.68, 0, M.green);
  [M.green, M.gold, M.neon].forEach((m, i) => part(e, 'sphere', m, 1.55 + i * 0.3, 1.08, -1.85, 0.11, 0.11, 0.11, 0, 0, 0, NC));
  for (let i = 0; i < 4; i++) part(e, 'box', M.darkMetal, 1.85, 0.42 + i * 0.14, -1.86, 0.9, 0.06, 0.04, 0, 0, 0, NC); // vents
  // reactor containment: panelled cylinder, dome, door ring, glowing core window, pipes
  part(e, 'cylinder', M.plastic, 4.5, 1.15, -2.9, 2.7, 2.3, 2.7);
  part(e, 'sphere', M.plastic, 4.5, 2.3, -2.9, 2.7, 1.75, 2.7);
  [0.45, 1.15, 1.85].forEach(y => part(e, 'cylinder', M.steel, 4.5, y, -2.9, 2.78, 0.09, 2.78, 0, 0, 0, NC));
  part(e, 'cylinder', M.orange, 4.5, 2.62, -2.9, 2.05, 0.1, 2.05, 0, 0, 0, NC);
  part(e, 'cylinder', M.darkMetal, 4.5, 1.25, -1.54, 1.3, 0.14, 1.3, 90, 0, 0, NC); // door ring
  r.core = part(e, 'sphere', M.orange, 4.5, 1.25, -1.5, 0.85, 0.85, 0.32, 0, 0, 0, NC);
  part(e, 'sphere', M.glass, 4.5, 1.25, -1.38, 0.95, 0.95, 0.3, 0, 0, 0, NC);
  cable(e, [[5.7, 0.5, -2.6], [6.35, 0.5, -2.9], [6.35, 1.8, -3.3]], M.steel, 0.16); // coolant pipe
  ring(e, M.red, 6.35, 1.15, -2.7, 0.22, 0.045); // valve wheel
  // cooling tower: tapered shell, rim, inner dark, translucent steam
  part(e, 'cylinder', M.stone, 6.6, 2.0, -4.3, 1.55, 4.0, 1.55);
  part(e, 'cylinder', M.stone, 6.6, 3.55, -4.3, 1.85, 0.9, 1.85);
  part(e, 'cylinder', M.darkMetal, 6.6, 4.02, -4.3, 1.95, 0.14, 1.95, 0, 0, 0, NC);
  part(e, 'cylinder', M.dark, 6.6, 3.98, -4.3, 1.6, 0.08, 1.6, 0, 0, 0, NC);
  r.steam = [0, 1, 2].map(i => part(e, 'sphere', M.steam, 6.6, 4.4 + i * .7, -4.3, .62 + i * .26, .55 + i * .22, .62 + i * .26, 0, 0, 0, NC));
  // sun with corona + small wind turbine for depth (left-back, clear of panels)
  part(e, 'sphere', M.lampWarm, -6.6, 5.4, -5.2, 1.15, 1.15, 1.15, 0, 0, 0, NC);
  part(e, 'sphere', M.gold, -6.6, 5.4, -5.2, 1.5, 1.5, 1.5, 0, 0, 0, { cast: false, receive: false }).render.material = M.scanGlass;
  part(e, 'cylinder', M.plastic, 7.6, 2.1, -1.2, 0.2, 4.2, 0.2, 0, 0, 0, NC);
  const rotor = grp(e, 7.6, 4.35, -0.95); r.rotor = rotor;
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2;
    part(rotor, 'box', M.plastic, Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0, 0.2, 1.45, 0.05, 0, 0, a * 180 / Math.PI - 90, NC); }
  part(rotor, 'sphere', M.steel, 0, 0, 0.06, 0.34, 0.34, 0.34, 0, 0, 0, NC);
  plant(e, -6.3, 0, 0.6, 1.0); plant(e, 6.9, 0, 1.4, 0.85, M.purple);
  r.angle = 10;
  S.energy.animate = (dt, t) => { r.panels.forEach(p => p.setLocalEulerAngles(-r.angle, 0, 0));
    r.rotor.rotateLocal(0, 0, 55 * dt);
    r.steam.forEach((s, i) => { const y = 4.25 + ((t * .7 + i * .8) % 2.4); s.setLocalPosition(6.6 + Math.sin(t + i) * .2, y, -4.3); s.enabled = y < 6.5; });
    r.core.enabled = Math.sin(t * 4) > -0.6; };
}
// 8 Culinary: fitted kitchen, stove+pot with handles, real ingredients, shelf jars, faucet
{ const e = station('culinary'), r = S.culinary.refs;
  blob(e, 0, -1, 11, 5.5);
  bevel(e, M.wood, 0, 0.55, -1.5, 8.4, 1.1, 2.7, 0.06); // cabinet carcass
  bevel(e, M.stone, 0, 1.16, -1.5, 8.7, 0.14, 2.95, 0.05); // stone worktop
  for (let i = 0; i < 4; i++) { const x = -3.15 + i * 2.1;
    part(e, 'box', M.woodLight, x, 0.58, -0.12, 1.85, 0.92, 0.05, 0, 0, 0, NC);
    part(e, 'cylinder', M.chrome, x, 0.95, -0.05, 0.62, 0.05, 0.05, 0, 0, 90, NC); }
  part(e, 'box', M.darkMetal, 0, 0.08, -0.18, 8.3, 0.16, 0.06, 0, 0, 0, NC); // plinth
  // stove: glass hob, 4 burner rings, knobs; pot with rim/handles/lid, soup with veg
  bevel(e, M.screenDark, -2.1, 1.26, -1.5, 2.5, 0.07, 2.0, 0.04);
  [[-0.6, -0.45], [0.6, -0.45], [-0.6, 0.45], [0.6, 0.45]].forEach(([dx, dz], i) =>
    part(e, 'cylinder', i ? M.darkMetal : M.orange, -2.1 + dx, 1.31, -1.5 + dz, 0.68, 0.045, 0.68, 0, 0, 0, NC));
  for (let i = 0; i < 4; i++) part(e, 'cylinder', M.chrome, -2.85 + i * 0.5, 1.02, -0.08, 0.17, 0.1, 0.17, 90, 0, 0, NC);
  r.flame = part(e, 'cone', M.orange, -2.7, 1.48, -1.95, 0.75, 0.5, 0.75, 0, 0, 0, NC); r.flame.enabled = false;
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2;
    part(r.flame, 'cone', M.gold, Math.cos(a) * 0.42, -0.12, Math.sin(a) * 0.42, 0.34, 0.72, 0.34, 0, 0, 0, NC); }
  r.pot = part(e, 'cylinder', M.steel, -2.7, 1.85, -1.95, 1.55, 0.92, 1.55);
  part(e, 'cylinder', M.chrome, -2.7, 2.31, -1.95, 1.62, 0.08, 1.62, 0, 0, 0, NC); // rim
  [-0.88, 0.88].forEach(dx => ring(e, M.darkMetal, -2.7 + dx, 2.05, -1.95, 0.2, 0.045, 0, 90, 0)); // handles
  r.soup = part(e, 'cylinder', M.orange, -2.7, 2.28, -1.95, 1.38, 0.07, 1.38, 0, 0, 0, NC);
  [[-0.35, 0.2, M.leaf], [0.3, -0.25, M.red], [0.1, 0.38, M.gold], [-0.2, -0.4, M.leaf]].forEach(([dx, dz, m]) =>
    part(e, 'sphere', m, -2.7 + dx, 2.34, -1.95 + dz, 0.2, 0.1, 0.2, 0, 0, 0, NC));
  part(e, 'cylinder', M.chrome, -1.35, 1.62, -2.35, 1.15, 0.09, 1.15, 68, 0, 12, NC); // leaning lid
  part(e, 'sphere', M.darkMetal, -1.35, 1.78, -2.18, 0.2, 0.16, 0.2, 0, 0, 0, NC);
  r.steam = [0, 1, 2].map(i => part(e, 'sphere', M.steam, -2.7 + (i - 1) * .4, 2.8 + i * .45, -1.95, .42, .5, .42, 0, 0, 0, NC));
  // ingredients as recognisable food on a board: tomato, cheese, basil, dough, chocolate, coffee
  bevel(e, M.woodLight, 1.55, 1.27, -0.85, 4.6, 0.09, 1.35, 0.04);
  const ing = [];
  { const g = grp(e, 0.0, 1.52, -0.85); part(g, 'sphere', M.red, 0, 0, 0, 0.56, 0.5, 0.56);
    part(g, 'cone', M.leaf, 0, 0.3, 0, 0.3, 0.22, 0.3, 0, 0, 0, NC); ing.push(g); }
  { const g = grp(e, 0.85, 1.45, -0.85, 0, 24, 0); part(g, 'box', M.gold, 0, 0, 0, 0.62, 0.3, 0.5);
    [[-0.15, 0.1], [0.16, -0.08]].forEach(([dx, dz]) => part(g, 'sphere', M.orange, dx, 0.14, dz, 0.16, 0.08, 0.16, 0, 0, 0, NC)); ing.push(g); }
  { const g = grp(e, 1.65, 1.42, -0.85);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2;
      part(g, 'sphere', i % 2 ? M.leafDark : M.leaf, Math.cos(a) * 0.2, 0.05 + (i % 2) * 0.07, Math.sin(a) * 0.2, 0.34, 0.1, 0.22, 0, -a * 180 / Math.PI, 18, NC); } ing.push(g); }
  { const g = grp(e, 2.45, 1.4, -0.85); part(g, 'sphere', M.white, 0, 0, 0, 0.68, 0.3, 0.68);
    part(g, 'cylinder', M.woodLight, 0, 0.1, 0, 0.58, 0.06, 0.58, 0, 0, 0, NC); ing.push(g); }
  { const g = grp(e, 3.2, 1.4, -0.85, 0, -14, 0); part(g, 'box', M.soil, 0, 0, 0, 0.62, 0.16, 0.42);
    for (let i = 0; i < 3; i++) part(g, 'box', M.soilDark, -0.2 + i * 0.2, 0.1, 0, 0.16, 0.06, 0.36, 0, 0, 0, NC); ing.push(g); }
  { const g = grp(e, 3.95, 1.5, -0.85); part(g, 'cylinder', M.ceramic, 0, 0, 0, 0.44, 0.4, 0.44);
    part(g, 'cylinder', M.soilDark, 0, 0.2, 0, 0.38, 0.04, 0.38, 0, 0, 0, NC);
    ring(g, M.ceramic, 0.3, 0, 0, 0.14, 0.04, 0, 90, 0); ing.push(g); }
  r.ings = ing;
  // knife, sink+faucet (right-back), plated dish with garnish
  part(e, 'cone', M.chrome, 0.55, 1.3, -2.15, 0.2, 0.95, 0.045, 90, 0, 78, NC);
  part(e, 'cylinder', M.wood, 1.25, 1.3, -2.32, 0.1, 0.55, 0.1, 90, 0, 78, NC);
  bevel(e, M.steel, 3.1, 1.22, -2.15, 1.7, 0.1, 1.05, 0.05);
  part(e, 'box', M.darkMetal, 3.1, 1.24, -2.15, 1.45, 0.08, 0.82, 0, 0, 0, NC);
  cable(e, [[3.1, 1.25, -2.62], [3.1, 2.15, -2.62], [3.1, 2.3, -2.25], [3.1, 2.05, -2.12]], M.chrome, 0.11);
  r.plate = part(e, 'cylinder', M.ceramic, 4.55, 1.28, -0.8, 1.55, 0.11, 1.55, 0, 0, 0, NC);
  part(e, 'cylinder', M.ceramic, 4.55, 1.31, -0.8, 1.62, 0.06, 1.62, 0, 0, 0, NC);
  r.dish = part(e, 'sphere', M.orange, 4.55, 1.5, -0.8, 1.1, 0.52, 1.1); r.dish.enabled = false;
  part(r.dish, 'sphere', M.leaf, 0, 0.42, 0, 0.34, 0.2, 0.34, 0, 0, 0, NC);
  part(r.dish, 'sphere', M.red, 0.3, 0.3, 0.22, 0.26, 0.2, 0.26, 0, 0, 0, NC);
  // wall shelf with jars + hanging utensils (back, above counter, no overlap)
  part(e, 'box', M.wood, -0.6, 3.55, -3.15, 6.4, 0.12, 0.85, 0, 0, 0, NC);
  [[-3.2, M.red], [-2.45, M.gold], [-1.7, M.leaf], [0.9, M.orange], [1.65, M.purple]].forEach(([x, m]) => {
    part(e, 'cylinder', M.glass, x, 3.98, -3.15, 0.52, 0.72, 0.52, 0, 0, 0, NC);
    part(e, 'cylinder', m, x, 3.9, -3.15, 0.44, 0.52, 0.44, 0, 0, 0, NC);
    part(e, 'cylinder', M.wood, x, 4.4, -3.15, 0.56, 0.12, 0.56, 0, 0, 0, NC); });
  part(e, 'cylinder', M.chrome, 2.9, 3.1, -3.2, 2.2, 0.06, 0.06, 0, 0, 90, NC);
  [2.25, 2.9, 3.55].forEach((x, i) => { part(e, 'cylinder', M.steel, x, 2.72, -3.2, 0.06, 0.7, 0.06, 0, 0, 0, NC);
    part(e, i ? 'sphere' : 'box', M.steel, x, 2.3, -3.2, 0.34, 0.42, 0.06, 0, 0, 0, NC); });
  plant(e, -5.6, 0, 0.7, 1.05, M.ceramic);
  r.cooking = false;
  S.culinary.animate = (dt, t) => { r.flame.enabled = r.cooking && Math.sin(t * 16) > -0.5;
    r.steam.forEach((s, i) => { s.enabled = r.cooking; s.setLocalPosition(-2.7 + Math.sin(t * 2 + i * 2) * .35, 2.75 + ((t * .6 + i * .5) % 1.5), -1.95); });
    if (r.dish.enabled) r.dish.rotateLocal(0, 40 * dt, 0); };
}

// 9 Logistics: pallet racking with real boxes, corrugated containers, detailed forklift
{ const e = station('logistics'), r = S.logistics.refs;
  blob(e, 0, 0.4, 14, 7);
  const shelfMats = [M.box, M.crate, M.orange, M.green, M.neon, M.purple];
  for (let i = 0; i < 3; i++) { const rx = -5.2 + i * 3.6;
    [-1.45, 1.45].forEach(dx => [-0.42, 0.42].forEach(dz =>
      part(e, 'box', M.steel, rx + dx, 2.3, -4.7 + dz, 0.16, 4.6, 0.16, 0, 0, 0, NC))); // uprights
    for (let sI = 0; sI < 3; sI++) { const y = 0.55 + sI * 1.55;
      part(e, 'box', M.orange, rx, y, -4.24, 3.05, 0.16, 0.1, 0, 0, 0, NC); // beams
      part(e, 'box', M.orange, rx, y, -5.16, 3.05, 0.16, 0.1, 0, 0, 0, NC);
      part(e, 'box', M.woodLight, rx, y + 0.12, -4.7, 2.95, 0.08, 0.95, 0, 0, 0, NC); // deck
      [-0.95, 0.05, 1.0].forEach((dx, bi) => {
        if ((i + sI + bi) % 4 === 3) return; // a few empty slots = realism
        const bm = shelfMats[(i * 3 + sI + bi) % shelfMats.length];
        part(e, 'box', bm, rx + dx, y + 0.62, -4.7, 0.88, 0.88, 0.8);
        part(e, 'box', M.white, rx + dx, y + 0.66, -4.28, 0.42, 0.3, 0.03, 0, 0, 0, NC); });
    }
    part(e, 'box', M.steel, rx, 4.68, -4.7, 3.05, 0.14, 0.95, 0, 0, 0, NC); // top frame
  }
  // floor zones: thin base + bright border + corner posts (containers land inside)
  r.zones = [M.red, M.green, M.neon].map((m, i) => {
    const zx = 3.6 + i * 2.1;
    const base = part(e, 'box', m, zx, 0.045, 2.4, 1.9, 0.05, 1.9, 0, 0, 0, { cast: false });
    [[0, -0.98, 2.0, 0.09], [0, 0.98, 2.0, 0.09], [-0.98, 0, 0.09, 2.0], [0.98, 0, 0.09, 2.0]].forEach(([dx, dz, w, d]) =>
      part(e, 'box', M.white, zx + dx, 0.085, 2.4 + dz, w, 0.035, d, 0, 0, 0, NC));
    return base; });
  // containers: corrugated ribs, corner posts, top rim, label (children travel with box)
  r.containers = [M.red, M.green, M.neon].map((m, i) => {
    const c = part(e, 'box', m, -4.5 + i * 2.1, 0.72, 2.4, 1.5, 1.3, 1.5);
    for (let k = 0; k < 5; k++) part(c, 'box', M.darkMetal, -0.4 + k * 0.2, 0, 0.51, 0.07, 0.94, 0.035, 0, 0, 0, NC);
    [[-0.48, -0.48], [0.48, -0.48], [-0.48, 0.48], [0.48, 0.48]].forEach(([dx, dz]) =>
      part(c, 'box', M.darkMetal, dx, 0, dz, 0.09, 1.02, 0.09, 0, 0, 0, NC));
    part(c, 'box', M.darkMetal, 0, 0.52, 0, 1.04, 0.07, 1.04, 0, 0, 0, NC);
    part(c, 'box', M.white, 0, 0.12, 0.52, 0.5, 0.34, 0.03, 0, 0, 0, NC);
    return c; });
  [-4.5, -2.4, -0.3].forEach(x => { for (let sI = 0; sI < 3; sI++) // pallets under start spots
    part(e, 'box', M.woodLight, x, 0.1, 1.85 + sI * 0.55, 1.7, 0.09, 0.34, 0, 0, 0, NC); });
  // forklift: body, counterweight, overhead guard, seat/steering, mast, forks+backrest, beacon
  r.fork = grp(e, -6.5, 0, 2.4);
  bevel(r.fork, M.gold, -0.15, 0.78, 0, 2.0, 0.95, 1.3, 0.18);
  part(r.fork, 'cylinder', M.gold, -1.12, 0.82, 0, 1.25, 0.55, 1.25, 0, 0, 90); // rounded counterweight
  part(r.fork, 'box', M.darkMetal, -0.15, 0.42, 0.67, 1.7, 0.3, 0.05, 0, 0, 0, NC); // side stripe
  [[-0.85, -0.58], [0.55, -0.58], [-0.85, 0.58], [0.55, 0.58]].forEach(([x, z]) =>
    part(r.fork, 'cylinder', M.darkMetal, x, 1.95, z, 0.1, 1.55, 0.1, 0, 0, 0, NC)); // guard posts
  bevel(r.fork, M.darkMetal, -0.15, 2.78, 0, 1.75, 0.12, 1.4, 0.05); // guard roof
  for (let i = 0; i < 4; i++) part(r.fork, 'box', M.steel, -0.75 + i * 0.4, 2.86, 0, 0.14, 0.05, 1.25, 0, 0, 0, NC);
  bevel(r.fork, M.rubber, -0.55, 1.32, 0, 0.85, 0.18, 0.85, 0.07); // seat
  bevel(r.fork, M.rubber, -0.95, 1.85, 0, 0.16, 0.95, 0.85, 0.07);
  cable(r.fork, [[0.35, 1.25, 0], [0.15, 1.75, 0]], M.darkMetal, 0.09);
  ring(r.fork, M.darkMetal, 0.1, 1.85, 0, 0.27, 0.05, -28, 90, 0); // steering wheel
  part(r.fork, 'sphere', M.orange, -0.85, 3.0, 0, 0.24, 0.28, 0.24, 0, 0, 0, NC); // beacon
  part(r.fork, 'sphere', M.headlight, 0.92, 1.55, -0.45, 0.2, 0.2, 0.2, 0, 0, 0, NC);
  part(r.fork, 'sphere', M.headlight, 0.92, 1.55, 0.45, 0.2, 0.2, 0.2, 0, 0, 0, NC);
  [-0.48, 0.48].forEach(z => part(r.fork, 'box', M.steel, 1.02, 1.85, z, 0.16, 3.3, 0.16, 0, 0, 0, NC)); // mast rails
  [0.45, 3.35].forEach(y => part(r.fork, 'box', M.steel, 1.02, y, 0, 0.14, 0.18, 1.1, 0, 0, 0, NC));
  part(r.fork, 'cylinder', M.chrome, 0.88, 1.9, 0, 0.13, 2.6, 0.13, 0, 0, 0, NC); // hydraulic ram
  r.forks = grp(r.fork, 1.55, 0.18, 0);
  [-0.42, 0.42].forEach(z => part(r.forks, 'box', M.steel, 0.25, 0, z, 1.55, 0.09, 0.24, 0, 0, 0, NC)); // blades
  part(r.forks, 'box', M.darkMetal, -0.42, 0.55, 0, 0.1, 1.2, 1.15, 0, 0, 0, NC); // backrest
  for (let i = 0; i < 3; i++) part(r.forks, 'box', M.steel, -0.36, 0.25 + i * 0.42, 0, 0.05, 0.09, 1.05, 0, 0, 0, NC);
  [[-0.72, -0.7, 0.42], [0.62, -0.7, 0.5], [-0.72, 0.7, 0.42], [0.62, 0.7, 0.5]].forEach(([x, z, rad]) =>
    wheel(r.fork, x, rad, z, rad, 0.3, M.darkMetal));
  crate(e, 6.8, 0.5, -1.4, 0.95, M.box); crate(e, 6.75, 1.45, -1.45, 0.85, M.crate); // spare stack
  plant(e, -7.4, 0, -1.6, 1.0, M.orange);
  r.fx = -6.5; r.liftY = .18; r.carrying = -1; r.placed = [false, false, false];
  S.logistics.animate = (dt, t) => { const p = r.fork.getLocalPosition();
    r.fork.setLocalPosition(p.x + (r.fx - p.x) * Math.min(1, dt * 3), 0, 2.4);
    const fp = r.forks.getLocalPosition(); r.forks.setLocalPosition(1.55, fp.y + (r.liftY - fp.y) * Math.min(1, dt * 3), 0);
    if (r.carrying >= 0) { const c = r.containers[r.carrying]; c.setLocalPosition(p.x + 1.8, r.forks.getLocalPosition().y + .72, 2.4); } };
}
// 10 Agri: raised beds, leafy crops, glass greenhouse, grow lights, sprinklers, tank, crates
{ const e = station('agri'), r = S.agri.refs;
  blob(e, 0, -1, 12, 6.5);
  bevel(e, M.soil, 0, 0.22, -1, 10.6, 0.44, 6.0, 0.2);
  for (let row = 0; row < 3; row++) { const z = -2.7 + row * 1.7;
    bevel(e, M.wood, 0, 0.52, z, 9.6, 0.3, 1.15, 0.08); // raised bed frame
    part(e, 'box', M.soilDark, 0, 0.68, z, 9.3, 0.1, 0.92, 0, 0, 0, NC);
    part(e, 'cylinder', M.darkMetal, 0, 0.78, z + 0.42, 0.07, 9.3, 0.07, 0, 0, 90, NC); // drip line
  }
  r.crops = [];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) {
    const c = part(e, 'cone', M.leaf, -4.2 + i * 1.7, 1.12, -2.7 + row * 1.7, .78, .95, .78);
    part(c, 'cylinder', M.leafDark, 0, -0.52, 0, 0.14, 0.5, 0.14, 0, 0, 0, NC); // stem (child)
    [[-0.42, -0.18, 0.15], [0.42, -0.1, -0.12], [0.05, 0.28, 0.38]].forEach(([dx, dy, dz], li) =>
      part(c, 'sphere', li % 2 ? M.leafDark : M.leaf, dx, dy, dz, 0.62, 0.42, 0.62, 0, 0, 0, NC)); // leaf blobs
    if ((row + i) % 3 === 0) part(c, 'sphere', M.red, 0.3, 0.05, 0.42, 0.26, 0.26, 0.26, 0, 0, 0, NC); // fruit
    r.crops.push(c); }
  // greenhouse: posts, arched ribs, glass roof slopes + side panels, door frame
  [-5.1, -2.55, 0, 2.55, 5.1].forEach(x => {
    part(e, 'cylinder', M.chrome, x, 1.9, -3.95, 0.11, 3.8, 0.11, 0, 0, 0, NC);
    part(e, 'cylinder', M.chrome, x, 1.9, 1.95, 0.11, 3.8, 0.11, 0, 0, 0, NC);
    cable(e, [[x, 3.8, -3.95], [x, 4.75, -1], [x, 3.8, 1.95]], M.chrome, 0.09); });
  part(e, 'box', M.glass, 0, 4.32, -2.48, 10.5, 0.05, 3.35, 17, 0, 0, { cast: false, receive: false });
  part(e, 'box', M.glass, 0, 4.32, 0.48, 10.5, 0.05, 3.35, -17, 0, 0, { cast: false, receive: false });
  part(e, 'box', M.glass, 0, 2.0, -3.98, 10.5, 3.6, 0.05, 0, 0, 0, { cast: false, receive: false });
  part(e, 'cylinder', M.chrome, 0, 4.78, -1, 0.12, 10.5, 0.12, 0, 0, 90, NC); // ridge beam
  bevel(e, M.chrome, 5.35, 1.55, -1, 0.1, 3.1, 1.5, 0.04); // door frame (east end)
  part(e, 'box', M.glass, 5.35, 1.55, -1, 0.05, 2.85, 1.25, 0, 0, 0, NC);
  part(e, 'sphere', M.gold, 5.42, 1.55, -0.45, 0.11, 0.11, 0.11, 0, 0, 0, NC);
  // grow lights: housing, emissive bar, hanging wires
  r.lights = [0, 1, 2].map(i => { const x = -3.4 + i * 3.4;
    part(e, 'cylinder', M.darkMetal, x - 0.8, 4.35, -1, 0.035, 0.85, 0.035, 0, 0, 0, NC);
    part(e, 'cylinder', M.darkMetal, x + 0.8, 4.35, -1, 0.035, 0.85, 0.035, 0, 0, 0, NC);
    bevel(e, M.darkMetal, x, 3.98, -1, 2.35, 0.16, 0.6, 0.05);
    return part(e, 'box', M.lampWarm, x, 3.88, -1, 2.15, 0.07, 0.42, 0, 0, 0, NC); });
  // sprinkler main + nozzles, falling drops
  part(e, 'cylinder', M.steel, 0, 3.45, -1, 0.09, 9.6, 0.09, 0, 0, 90, NC);
  for (let i = 0; i < 6; i++) part(e, 'cone', M.brass, -4.2 + i * 1.7, 3.32, -1, 0.2, 0.24, 0.2, 180, 0, 0, NC);
  r.drops = [];
  for (let i = 0; i < 26; i++) r.drops.push(part(e, 'sphere', M.water, -4.8 + Math.random() * 9.6, 2 + Math.random() * 2, -3.4 + Math.random() * 4.8, .09, .17, .09, 0, 0, 0, NC));
  // water tank with ribs, pipe to beds, valve; control box; harvest crates; shovel
  part(e, 'cylinder', M.water, 6.7, 1.15, -2.6, 1.45, 2.3, 1.45);
  [0.45, 1.15, 1.85].forEach(y => part(e, 'cylinder', M.darkMetal, 6.7, y, -2.6, 1.54, 0.1, 1.54, 0, 0, 0, NC));
  part(e, 'cone', M.darkMetal, 6.7, 2.55, -2.6, 1.55, 0.55, 1.55);
  cable(e, [[6.15, 0.55, -2.2], [5.4, 0.4, -1.4], [4.9, 0.72, -1]], M.steel, 0.12);
  ring(e, M.red, 5.85, 0.85, -1.75, 0.21, 0.045, 55, 0, 0);
  bevel(e, M.plastic, 6.6, 1.0, 0.9, 1.0, 2.0, 0.75, 0.09);
  screenUnit(e, 6.6, 1.55, 1.31, 0.8, 0.6, 0, M.leaf);
  [M.leaf, M.green, M.neon].forEach((m, i) => part(e, 'sphere', m, 6.35 + i * 0.26, 1.02, 1.3, 0.1, 0.1, 0.1, 0, 0, 0, NC));
  const hc = crate(e, -6.2, 0.42, 1.5, 0.95, M.woodLight);
  [[-0.22, 0.55, 0.1, M.red], [0.2, 0.58, -0.12, M.orange], [0, 0.62, 0.25, M.leaf]].forEach(([dx, dy, dz, m]) =>
    part(hc, 'sphere', m, dx, dy, dz, 0.34, 0.34, 0.34, 0, 0, 0, NC)); // harvested produce
  cable(e, [[-5.5, 0.15, 2.3], [-5.15, 1.35, 2.15]], M.wood, 0.09); // shovel
  part(e, 'box', M.steel, -5.55, 0.18, 2.32, 0.42, 0.5, 0.06, 18, 0, 14, NC);
  plant(e, 6.8, 0, 2.6, 1.1); plant(e, -6.6, 0, -2.8, 0.95, M.purple);
  r.rain = false; r.growth = .55;
  S.agri.animate = (dt, t) => { r.drops.forEach((d, i) => { d.enabled = r.rain;
      if (r.rain) { const p = d.getLocalPosition(); d.setLocalPosition(p.x, p.y - dt * 3.2 < .75 ? 3.25 : p.y - dt * 3.2, p.z); } });
    r.crops.forEach((c, i) => { const s = r.growth * (1 + Math.sin(t * 1.6 + i) * .05); c.setLocalScale(.78 * s, .95 * s, .78 * s); }); };
}


// ---------- Accent lights + particle emitters per workshop (state-driven) ----------
const DETAIL = {};
const pointLight = (parent, x, y, z, color, intensity, range) => {
  const l = new pc.Entity();
  l.addComponent('light', { type: 'point', color: hexColor(color), intensity, range: range || 7 });
  l.setLocalPosition(x, y, z); parent.addChild(l); return l;
};
DETAIL.software = { lampLight: pointLight(S.software.entity, 3.78, 2.8, -0.9, '#2dff8f', 0, 8),
  fanBlur: part(S.software.entity, 'cylinder', M.glass, 2.7, 1.62, -0.72, 1.5, 0.03, 1.5, 90, 0, 0, NC) };
DETAIL.software.fanBlur.enabled = false;
DETAIL.ai = { belt: part(S.ai.entity, 'box', M.belt, 0, 0.945, -1, 9.4, 0.025, 1.6, 0, 0, 0, NC),
  scanLight: pointLight(S.ai.entity, 0, 3.4, -1, COSMIC.sky, 0.6, 7),
  laser: part(S.ai.entity, 'box', M.red, 0, 1.0, -1, 0.05, 0.05, 1.7, 0, 0, 0, NC) };
DETAIL.fashion = { sewLight: pointLight(S.fashion.entity, -1.5, 2.6, -0.7, COSMIC.pink, 0.5, 6) };
DETAIL.automotive = { headLight: pointLight(S.automotive.entity, 3.9, 1.3, 0.5, '#fff2cc', 0, 9) };
DETAIL.robotics = { beacon: part(S.robotics.entity, 'sphere', M.orange, -5.6, 2.0, 0.9, 0.3, 0.36, 0.3, 0, 0, 0, NC),
  beaconLight: pointLight(S.robotics.entity, -5.6, 2.1, 0.9, '#ff8c1a', 0.3, 6) };
part(S.robotics.entity, 'cylinder', M.darkMetal, -5.6, 1.55, 0.9, 0.09, 0.65, 0.09, 0, 0, 0, NC);
DETAIL.jewelry = { ringLight: pointLight(S.jewelry.entity, -1.2, 3.4, -0.6, COSMIC.ice, 0.75, 6), sparkles: [] };
for (let i = 0; i < 10; i++)
  DETAIL.jewelry.sparkles.push(part(S.jewelry.entity, 'sphere', i % 2 ? M.ice : M.gold, 0, 2.75, -1.3, 0.07, 0.07, 0.07, 0, 0, 0, NC));
DETAIL.energy = { sunLight: pointLight(S.energy.entity, -6.6, 5.4, -4.2, '#ffb347', 1.05, 16), emitT: 0 };
DETAIL.culinary = { stoveLight: pointLight(S.culinary.entity, -2.7, 2.5, -1.2, '#ff8c1a', 0, 6), emitT: 0 };
DETAIL.logistics = { beaconLight: pointLight(S.logistics.refs.fork, -0.1, 3.1, 0, '#ff8c1a', 0.3, 6),
  beacon: part(S.logistics.refs.fork, 'sphere', M.orange, -0.1, 2.95, 0, 0.26, 0.3, 0.26, 0, 0, 0, NC), lastX: -6.5 };
DETAIL.agri = { growLight: pointLight(S.agri.entity, 0, 3.7, -1, COSMIC.pink, 0.8, 11), emitT: 0 };

// Wrap each workshop animate() with accent motion + emitters (original logic kept)
const _origAnimate = {};
Object.keys(S).forEach(id => { _origAnimate[id] = S[id].animate; });
S.software.animate = (dt, t) => { _origAnimate.software(dt, t); const r = S.software.refs, d = DETAIL.software;
  d.fanBlur.enabled = r.speed > 5;
  d.lampLight.light.intensity += ((r.lampOn ? 1.15 : 0) - d.lampLight.light.intensity) * Math.min(1, dt * 6); };
S.ai.animate = (dt, t) => { _origAnimate.ai(dt, t); const r = S.ai.refs, d = DETAIL.ai;
  if (r.running) { if (!d.beltInit) { d.beltInit = true; M.belt.emissiveMapOffset = M.belt.diffuseMapOffset; }
    M.belt.diffuseMapOffset.x = (t * 0.55) % 1; }
  d.laser.enabled = Math.sin(t * 7) > -0.2;
  d.scanLight.light.intensity = r.running ? 0.95 + Math.sin(t * 9) * 0.35 : 0.5; };
S.fashion.animate = (dt, t) => { _origAnimate.fashion(dt, t); const r = S.fashion.refs, d = DETAIL.fashion;
  d.sewLight.light.intensity = r.sewing ? 0.9 + Math.sin(t * 22) * 0.22 : 0.5; };
S.automotive.animate = (dt, t) => { _origAnimate.automotive(dt, t); const r = S.automotive.refs, d = DETAIL.automotive;
  d.headLight.light.intensity += ((r.fixed ? 1.25 : 0) - d.headLight.light.intensity) * Math.min(1, dt * 5);
  if (r.fixed && Math.random() < dt * 2) burst(3.3, 0.5, 0.5, M.neon, 4, { speed: 1.2, vy: 0.6, life: 0.5, size: 0.06 }); };
S.robotics.animate = (dt, t) => { _origAnimate.robotics(dt, t); const r = S.robotics.refs, d = DETAIL.robotics;
  const on = r.on && Math.sin(t * 5) > 0;
  d.beacon.enabled = on; d.beaconLight.light.intensity = on ? 0.95 : 0.05; };
S.jewelry.animate = (dt, t) => { _origAnimate.jewelry(dt, t); const r = S.jewelry.refs, d = DETAIL.jewelry;
  d.sparkles.forEach((s, i) => { const a = t * (r.polished ? 1.7 : 0.7) + i / 10 * Math.PI * 2;
    s.setLocalPosition(Math.cos(a) * 1.3, 2.75 + Math.sin(t * 2 + i) * 0.6, -1.3 + Math.sin(a) * 0.5);
    s.enabled = Math.sin(t * 3 + i * 2.1) > -0.25; }); };
S.energy.animate = (dt, t) => { _origAnimate.energy(dt, t); const d = DETAIL.energy;
  d.sunLight.light.intensity = 1.0 + Math.sin(t * 1.8) * 0.18;
  d.emitT -= dt;
  if (d.emitT <= 0) { d.emitT = 0.16;
    burst(6.6, 4.25, -4.3, M.steam, 3, { speed: 0.4, vy: 1.0, vySpread: 0.4, life: 1.5, gravity: -0.5, size: 0.17, spread: 0.7 }); } };
S.culinary.animate = (dt, t) => { _origAnimate.culinary(dt, t); const r = S.culinary.refs, d = DETAIL.culinary;
  d.stoveLight.light.intensity = r.cooking ? 0.95 + Math.sin(t * 13) * 0.28 : 0;
  d.emitT -= dt;
  if (r.cooking && d.emitT <= 0) { d.emitT = 0.14;
    burst(-2.7, 2.5, -1.95, M.steam, 3, { speed: 0.35, vy: 0.85, vySpread: 0.4, life: 1.15, gravity: -0.55, size: 0.13, spread: 0.55 }); } };
S.logistics.animate = (dt, t) => { _origAnimate.logistics(dt, t); const r = S.logistics.refs, d = DETAIL.logistics;
  const fx = r.fork.getLocalPosition().x, moving = Math.abs(fx - d.lastX) > 0.002;
  d.lastX = fx;
  const on = moving && Math.sin(t * 7) > 0;
  d.beacon.enabled = !moving || on; d.beaconLight.light.intensity = on ? 1 : 0.12;
  if (moving && Math.random() < dt * 6) burst(fx - 0.8, 0.3, 2.4, M.steam, 2,
    { speed: 0.5, vy: 0.4, life: 0.7, gravity: -0.3, size: 0.1 }); };
S.agri.animate = (dt, t) => { _origAnimate.agri(dt, t); const r = S.agri.refs, d = DETAIL.agri;
  d.growLight.light.intensity = 0.78 + Math.sin(t * 2.2) * 0.15;
  d.emitT -= dt;
  if (r.rain && d.emitT <= 0) { d.emitT = 0.1;
    burst((Math.random() - .5) * 8, 3.6, -1 + (Math.random() - .5) * 4, M.water, 5,
      { speed: 0.25, vy: -0.6, vySpread: 0.3, life: 0.85, gravity: 7.5, size: 0.055, stretch: 2.4, spread: 1.6 }); } };

// Camera + orbit/pick: ACES filmic tone mapping, damped orbit, pinch zoom,
// double-click focus, hover highlight ring over the active station.
const camera = new pc.Entity('camera');
camera.addComponent('camera', { clearColor: hexColor(COSMIC.nebula), fov: 55, nearClip: 0.1, farClip: 100,
  gammaCorrection: pc.GAMMA_SRGB, toneMapping: pc.TONEMAP_ACES2 });
root.addChild(camera);
let yaw = -14, pitch = 30, dist = 23;                 // intro dolly start
let tYaw = 0, tPitch = 24, tDist = 15.5;              // damped targets
function placeCamera() {
  const yr = yaw * Math.PI / 180, pr = pitch * Math.PI / 180;
  camera.setLocalPosition(Math.sin(yr) * Math.cos(pr) * dist, Math.sin(pr) * dist + 1.4, Math.cos(yr) * Math.cos(pr) * dist);
  camera.lookAt(0, 1.5, -0.8);
}
placeCamera();
const pointers = new Map();
let dragging = false, px = 0, py = 0, moved = 0, pinchDist = 0;
canvas.addEventListener('pointerdown', e => {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) { const p = [...pointers.values()];
    pinchDist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); }
  dragging = true; px = e.clientX; py = e.clientY; moved = 0;
});
window.addEventListener('pointermove', e => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) { const p = [...pointers.values()];
    const nd = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
    if (pinchDist > 0) tDist = pc.math.clamp(tDist - (nd - pinchDist) * 0.045, 8, 23);
    pinchDist = nd; moved = 99; return; }
  if (!dragging) { // hover: pointer cursor + highlight ring over station
    if (e.target === canvas) { const hit = rayHitsStation(e.clientX, e.clientY);
      canvas.style.cursor = hit ? 'pointer' : 'grab'; hoverRing.enabled = hit; }
    return; }
  const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
  moved += Math.abs(dx) + Math.abs(dy);
  tYaw = pc.math.clamp(tYaw - dx * 0.25, -70, 70);
  tPitch = pc.math.clamp(tPitch + dy * 0.2, 8, 55);
});
const endPointer = e => {
  const wasPinch = pointers.size > 1;
  pointers.delete(e.pointerId);
  if (dragging && !wasPinch && moved < 6 && e.target === canvas) pickStation(e.clientX, e.clientY);
  if (pointers.size === 0) dragging = false;
};
window.addEventListener('pointerup', endPointer);
window.addEventListener('pointercancel', endPointer);
canvas.addEventListener('wheel', e => { tDist = pc.math.clamp(tDist + Math.sign(e.deltaY) * 1.2, 8, 23); }, { passive: true });
canvas.addEventListener('dblclick', () => { tDist = tDist > 11 ? 9.5 : 15.5; sfx.pop(); });
function rayHitsStation(cx, cy) {
  const from = camera.getPosition().clone();
  const to = camera.camera.screenToWorld(cx, cy, camera.camera.farClip);
  const dir = to.sub(from).normalize();
  const c = new pc.Vec3(0, 1.7, -1.2);
  const t = c.clone().sub(from).dot(dir);
  return t >= 0 && from.clone().add(dir.clone().scale(t)).distance(c) < 4.2;
}
function pickStation(cx, cy) { if (rayHitsStation(cx, cy)) primaryAction(); }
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
    burst(0, 2.6, -1, M.green, 36, { speed: 3.2, vy: 2.2, life: 0.95 }); sfx.sparkle();
    if (cur.size >= 4 && before < 4) { sfx.badge(); confetti(0, 3.4, -1); burst(0, 3, -1, M.gold, 44, { speed: 3.8, vy: 2.8, life: 1.1 }); msg('🏅 مبروك! حصلت على ' + DEF[current].badge, true); }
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
        r.containers[idx].setLocalPosition(zoneX, .74, 2.4); // sits on zone base r.placed[idx] = true; r.carrying = -1; r.liftY = .18; s.placed++;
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
  foot.append(chip(muted ? '🔇 الصوت مكتوم' : '🔊 الصوت شغال', b => { muted = !muted;
      if (master) master.gain.value = muted ? 0 : 0.9;
      b.textContent = muted ? '🔇 الصوت مكتوم' : '🔊 الصوت شغال'; }),
    chip('🎚️ الجودة: تلقائية', b => {
      const modes = [['auto', 'تلقائية'], ['high', 'عالية'], ['med', 'متوسطة'], ['low', 'منخفضة']];
      const next = modes[(modes.findIndex(m => m[0] === qualityMode) + 1) % modes.length];
      qualityMode = next[0]; b.textContent = '🎚️ الجودة: ' + next[1];
      if (qualityMode !== 'auto') applyQuality({ high: 2, med: 1, low: 0 }[qualityMode]);
    }),
    chip('↩️ إعادة الورشة', resetWs));
  fpsEl = el('span', '', '⚡ —fps'); fpsEl.style.cssText = 'font-size:11px;opacity:.85;align-self:center';
  foot.append(fpsEl);
  body.append(foot);
  applyState();
}
function primaryAction() { // clicking station: nudge current workshop's main control
  const btn = $('panelBody').querySelector('.chip');
  if (btn) btn.click(); else sfx.click();
}
const FRAMING = { software: [0, 15.5], ai: [-6, 16.5], fashion: [5, 15], automotive: [-9, 16],
  robotics: [7, 16], jewelry: [0, 14], energy: [-5, 17], culinary: [4, 15], logistics: [-7, 17.5], agri: [6, 16.5] };
function switchWs(id) {
  current = id;
  DEFS.forEach(d => S[d.id].entity.enabled = d.id === id);
  const fr = FRAMING[id] || [0, 15.5]; tYaw = fr[0]; tDist = fr[1]; tPitch = 24;
  setAmbience(id);
  burst(0, 2.4, -1.2, M.magenta, 18, { speed: 2.2, vy: 1.4, life: 0.7, size: 0.07 });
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
let time = 0, fpsEl = null;
function countEntities(e) { let n = 1; (e.children || []).forEach(c => n += countEntities(c)); return n; }
app.on('update', dt => {
  dt = Math.min(dt, 0.05); // clamp tab-switch spikes
  time += dt;
  // Damped camera (smooth orbit / intro dolly)
  const k = 1 - Math.pow(0.0015, dt);
  yaw += (tYaw - yaw) * k; pitch += (tPitch - pitch) * k; dist += (tDist - dist) * k;
  placeCamera();
  if (S[current].animate) S[current].animate(dt, time);
  updatePool(sparkPool, dt);
  updatePool(confettiPool, dt);
  DUST.forEach(d => { if (!d.e.enabled) return; const p = d.e.getLocalPosition();
    d.e.setLocalPosition(p.x + Math.sin(time * d.speed + d.phase) * dt * 0.14,
      d.baseY + Math.sin(time * d.speed * 0.8 + d.phase) * 0.28, p.z); });
  const pulse = 1 + Math.sin(time * 2.4) * 0.035; // platform ring breathing
  platformRing.setLocalScale(14.6 * pulse, 8.8 * pulse, 0.3);
  if (hoverRing.enabled) { const hp = 1 + Math.sin(time * 6) * 0.05;
    hoverRing.setLocalScale(5.4 * hp, 3.6 * hp, 0.22); }
  M.screen.emissiveIntensity = 1.3 + Math.sin(time * 7.3) * 0.07 + Math.sin(time * 23) * 0.03; // screen flicker
  // Adaptive quality: hold ~50+ fps by stepping pixel ratio / shadows / particles
  if (dt > 0) fpsAvg += ((1 / dt) - fpsAvg) * 0.04;
  qualityTimer += dt;
  if (qualityTimer > 2.5) {
    qualityTimer = 0;
    if (fpsEl) fpsEl.textContent = '⚡ ' + Math.round(fpsAvg) + 'fps • ' + ['منخفضة', 'متوسطة', 'عالية'][qualityLevel];
    if (qualityMode === 'auto') {
      if (fpsAvg < 42 && qualityLevel > 0) applyQuality(qualityLevel - 1);
      else if (fpsAvg > 57 && qualityLevel < 2) applyQuality(qualityLevel + 1);
    }
  }
});
switchWs('software');
window.__warshtyPlayCanvas = { app, switchWs, DEFS, totals, version: pc.version, workshops: DEFS.length,
  stats: () => ({ entities: countEntities(root), quality: qualityLevel, qualityMode, fps: Math.round(fpsAvg),
    particles: sparkPool.length + confettiPool.length, dust: DUST.length, textures: Object.keys(TEX).length }),
  applyQuality, burst, confetti };
