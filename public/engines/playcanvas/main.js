'use strict';
/* Warshty — PlayCanvas engine edition (open-source, local, no cloud account).
   One shared workshop room, 3 switchable stations, step tasks, badges. */
const canvas = document.getElementById('app');
const app = new pc.Application(canvas, {
  mouse: new pc.Mouse(canvas),
  touch: new pc.TouchDevice(canvas),
  keyboard: new pc.Keyboard(window),
});
app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
app.setCanvasResolution(pc.RESOLUTION_AUTO);
window.addEventListener('resize', () => app.resizeCanvas());
app.scene.ambientLight = new pc.Color(0.35, 0.42, 0.55);
app.start();

const mat = (r, g, b, e) => {
  const m = new pc.StandardMaterial();
  m.diffuse = new pc.Color(r, g, b);
  if (e) { m.emissive = new pc.Color(e[0], e[1], e[2]); m.emissiveIntensity = 1.6; }
  m.metalness = 0.35; m.gloss = 0.55; m.update();
  return m;
};
const M = {
  floor: mat(0.08, 0.12, 0.22), wall: mat(0.10, 0.16, 0.30),
  steel: mat(0.55, 0.60, 0.68), dark: mat(0.12, 0.13, 0.16),
  neon: mat(0, 0.35, 0.4, [0, 0.94, 1]), gold: mat(0.7, 0.5, 0.1, [0.9, 0.6, 0.1]),
  green: mat(0.1, 0.5, 0.2, [0.1, 0.9, 0.3]), red: mat(0.6, 0.12, 0.12, [0.9, 0.15, 0.15]),
  car: mat(0.05, 0.45, 0.75), tire: mat(0.05, 0.05, 0.06),
  box: mat(0.75, 0.55, 0.30), screen: mat(0.02, 0.10, 0.16, [0, 0.5, 0.7]),
};
function part(parent, type, material, x, y, z, sx, sy, sz, rx, ry, rz) {
  const e = new pc.Entity();
  e.addComponent('render', { type, material });
  e.setLocalPosition(x, y, z);
  e.setLocalScale(sx, sy, sz);
  if (rx || ry || rz) e.setLocalEulerAngles(rx || 0, ry || 0, rz || 0);
  parent.addChild(e);
  return e;
}
const root = new pc.Entity('workshop');
app.root.addChild(root);

// Room
part(root, 'box', M.floor, 0, -0.1, 0, 22, 0.2, 16);
part(root, 'box', M.wall, 0, 3.5, -8, 22, 7, 0.3);
part(root, 'box', M.wall, -11, 3.5, 0, 0.3, 7, 16);
part(root, 'box', M.wall, 11, 3.5, 0, 0.3, 7, 16);
for (let i = -3; i <= 3; i++) part(root, 'box', M.neon, i * 3, 0.02, 0, 0.08, 0.04, 15);
for (let i = -2; i <= 2; i++) { // hanging lights
  part(root, 'cylinder', M.dark, i * 4, 6.4, 0, 0.06, 1.2, 0.06);
  part(root, 'sphere', M.gold, i * 4, 5.75, 0, 0.45, 0.45, 0.45);
  const l = new pc.Entity();
  l.addComponent('light', { type: 'point', color: new pc.Color(1, 0.85, 0.6), intensity: 0.55, range: 13 });
  l.setLocalPosition(i * 4, 5.6, 0); root.addChild(l);
}
const sun = new pc.Entity();
sun.addComponent('light', { type: 'directional', color: new pc.Color(0.9, 0.95, 1), intensity: 1.1, castShadows: true, shadowResolution: 1024 });
sun.setLocalEulerAngles(50, -35, 0); root.addChild(sun);

// --- Station: Robotics (robot arm + conveyor) ---
const robotics = new pc.Entity('robotics'); root.addChild(robotics);
part(robotics, 'box', M.steel, -4.5, 0.5, -2, 3.4, 1, 2.2);           // bench
part(robotics, 'box', M.dark, -0.5, 0.45, -2, 4.6, 0.18, 1.1);        // conveyor
for (let i = 0; i < 5; i++) part(robotics, 'cylinder', M.steel, -2.4 + i, 0.32, -2, 0.16, 1.0, 0.16, 90, 0, 0);
const armBase = new pc.Entity(); armBase.setLocalPosition(-4.5, 1, -2); robotics.addChild(armBase);
part(armBase, 'cylinder', M.gold, 0, 0.25, 0, 0.9, 0.5, 0.9);
const shoulder = new pc.Entity(); shoulder.setLocalPosition(0, 0.55, 0); armBase.addChild(shoulder);
part(shoulder, 'box', M.steel, 0, 0.85, 0, 0.42, 1.7, 0.42);
const elbow = new pc.Entity(); elbow.setLocalPosition(0, 1.7, 0); shoulder.addChild(elbow);
part(elbow, 'sphere', M.neon, 0, 0, 0, 0.55, 0.55, 0.55);
part(elbow, 'box', M.steel, 0, 0.7, 0, 0.32, 1.4, 0.32);
const gripper = new pc.Entity(); gripper.setLocalPosition(0, 1.45, 0); elbow.addChild(gripper);
part(gripper, 'box', M.dark, -0.22, 0.25, 0, 0.12, 0.55, 0.12);
part(gripper, 'box', M.dark, 0.22, 0.25, 0, 0.12, 0.55, 0.12);
const crates = [];
for (let i = 0; i < 3; i++) crates.push(part(robotics, 'box', M.box, -2.2 + i * 1.5, 0.85, -2, 0.62, 0.62, 0.62));

// --- Station: EV car ---
const ev = new pc.Entity('ev'); ev.enabled = false; root.addChild(ev);
part(ev, 'box', M.dark, 0, 0.12, 0.5, 7.5, 0.24, 4.2);               // lift platform
const carBody = part(ev, 'box', M.car, 0, 1.05, 0.5, 5.6, 0.95, 2.3);
part(ev, 'box', M.screen, -0.2, 1.85, 0.5, 2.9, 0.75, 2.05);          // cabin glass
const wheels = [];
[[-1.9, -0.62], [1.9, -0.62], [-1.9, 1.62], [1.9, 1.62]].forEach(([x, z]) => {
  const w = part(ev, 'cylinder', M.tire, x, 0.55, z, 1.05, 0.35, 1.05, 90, 0, 0);
  wheels.push(w);
});
const battery = part(ev, 'box', M.green, 0, 0.42, 0.5, 3.6, 0.34, 1.7);
const charger = part(ev, 'box', M.steel, 4.6, 1.1, -1.6, 0.8, 2.2, 0.6);
part(ev, 'box', M.screen, 4.6, 1.55, -1.28, 0.6, 0.7, 0.06);
const faultLight = part(ev, 'sphere', M.red, 2.55, 1.75, 0.5, 0.34, 0.34, 0.34);

// --- Station: Networks (server racks) ---
const networks = new pc.Entity('networks'); networks.enabled = false; root.addChild(networks);
const rackLights = [];
for (let r = 0; r < 4; r++) {
  const x = -4.5 + r * 3;
  part(networks, 'box', M.dark, x, 1.9, -2.5, 2.1, 3.8, 1.1);
  for (let s = 0; s < 6; s++) {
    part(networks, 'box', M.steel, x, 0.55 + s * 0.58, -1.92, 1.8, 0.42, 0.06);
    rackLights.push(part(networks, 'sphere', s % 3 ? M.green : M.neon, x - 0.7, 0.55 + s * 0.58, -1.86, 0.11, 0.11, 0.11));
  }
}
part(networks, 'box', M.screen, 0, 2.2, 2.6, 4.6, 2.4, 0.12);         // code screen
part(networks, 'box', M.dark, 0, 0.75, 2.6, 0.25, 1.5, 0.25);

// Camera + orbit
const camera = new pc.Entity('camera');
camera.addComponent('camera', { clearColor: new pc.Color(0.043, 0.067, 0.125), fov: 55, nearClip: 0.1, farClip: 100 });
root.addChild(camera);
let yaw = 0, pitch = 24, dist = 15;
function placeCamera() {
  const yr = yaw * Math.PI / 180, pr = pitch * Math.PI / 180;
  camera.setLocalPosition(Math.sin(yr) * Math.cos(pr) * dist, Math.sin(pr) * dist + 1.4, Math.cos(yr) * Math.cos(pr) * dist);
  camera.lookAt(0, 1.4, -0.6);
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
canvas.addEventListener('wheel', e => { dist = pc.math.clamp(dist + Math.sign(e.deltaY) * 1.2, 8, 22); placeCamera(); }, { passive: true });

// Sound (generated, no music files)
let audio = null;
function beep(freq, dur, type) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch (_) { /* audio optional */ }
}

// Workshops, tasks, badges
const WS = {
  robotics: { entity: robotics, badge: '🏅 شارة إتقان الميكاترونيكس والروبوتات',
    tasks: ['شغّل ذراع الروبوت', 'انقل صندوقًا على خط الإنتاج', 'افحص جودة المنتج'] },
  ev: { entity: ev, badge: '🏅 شارة إتقان صيانة السيارات الكهربائية',
    tasks: ['افحص عطل البطارية', 'اشحن السيارة', 'اختبر العجلات والمحرك'] },
  networks: { entity: networks, badge: '🏅 شارة إتقان البرمجة والشبكات',
    tasks: ['شغّل الخوادم', 'وصّل الشبكة', 'راقب حركة البيانات'] },
};
let current = 'robotics', step = 0, animT = 0, busy = false;
const saved = JSON.parse(localStorage.getItem('warshty-playcanvas') || '{}');
const taskList = document.getElementById('taskList');
const badgeEl = document.getElementById('badge');
function renderTasks() {
  taskList.innerHTML = WS[current].tasks.map((t, i) =>
    `<li class="${i < step ? 'done' : ''}">${i < step ? '✅' : '⬜'} ${t}</li>`).join('');
  if (saved[current]) { badgeEl.style.display = 'block'; badgeEl.textContent = WS[current].badge + ' — محفوظة في ملفك'; }
  else badgeEl.style.display = 'none';
}
function switchWs(name) {
  current = name; step = saved[name] ? WS[name].tasks.length : 0; animT = 0;
  Object.entries(WS).forEach(([k, v]) => v.entity.enabled = k === name);
  document.querySelectorAll('[data-ws]').forEach(b => b.classList.toggle('active', b.dataset.ws === name));
  document.getElementById('taskTitle').textContent = 'مهام الورشة';
  renderTasks(); beep(660, 0.12);
}
document.querySelectorAll('[data-ws]').forEach(b => b.addEventListener('click', () => switchWs(b.dataset.ws)));

function doAction() {
  if (busy) return;
  if (step >= WS[current].tasks.length) { step = 0; saved[current] = false; renderTasks(); return; }
  busy = true; animT = 0; beep(880, 0.15, 'triangle');
  setTimeout(() => {
    step++; busy = false;
    if (step >= WS[current].tasks.length) {
      saved[current] = true;
      localStorage.setItem('warshty-playcanvas', JSON.stringify(saved));
      beep(1046, 0.35); setTimeout(() => beep(1318, 0.4), 160);
    } else beep(990, 0.18);
    renderTasks();
  }, 1400);
}
document.getElementById('action').addEventListener('click', doAction);

// Clicking the glowing station in 3D also runs the task (manual ray-sphere).
const stationCenters = { robotics: new pc.Vec3(-3, 1.6, -2), ev: new pc.Vec3(0, 1.2, 0.5), networks: new pc.Vec3(0, 2, -2) };
function pickStation(cx, cy) {
  const from = camera.getPosition().clone();
  const to = camera.camera.screenToWorld(cx, cy, camera.camera.farClip);
  const dir = to.sub(from).normalize();
  const c = stationCenters[current];
  const t = c.clone().sub(from).dot(dir);
  if (t < 0) return;
  const closest = from.clone().add(dir.clone().scale(t));
  if (closest.distance(c) < 3.2) doAction();
}

// Animation loop
let time = 0;
app.on('update', dt => {
  time += dt;
  if (busy) animT += dt;
  const k = busy ? Math.sin(Math.min(animT / 1.4, 1) * Math.PI) : 0;
  if (current === 'robotics') {
    shoulder.setLocalEulerAngles(0, Math.sin(time * 0.7) * 28 - k * 20, -18 - k * 26);
    elbow.setLocalEulerAngles(0, 0, 42 + Math.sin(time * 0.9) * 14 + k * 30);
    crates.forEach((c, i) => {
      let x = -2.2 + ((time * (busy ? 1.1 : 0.35) + i * 1.5) % 4.5);
      c.setLocalPosition(x, 0.85, -2);
    });
  } else if (current === 'ev') {
    wheels.forEach(w => w.rotateLocal(0, (busy ? 260 : 25) * dt, 0));
    battery.setLocalPosition(0, 0.42 - k * 0.35, 0.5);
    faultLight.enabled = step === 0 && Math.sin(time * 6) > 0;
    carBody.setLocalPosition(0, 1.05 + Math.sin(time * 2) * 0.015, 0.5);
  } else {
    rackLights.forEach((l, i) => { l.enabled = Math.sin(time * (busy ? 9 : 3) + i * 1.7) > -0.25; });
  }
});
switchWs('robotics');
window.__warshtyPlayCanvas = { app, switchWs, doAction, version: pc.version };
