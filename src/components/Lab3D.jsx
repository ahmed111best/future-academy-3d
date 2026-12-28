import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import {tierSettings} from '../lib/quality.js';import {isScrolling} from '../lib/scrollPerf.js';
import {WORKSHOP_BY_ID} from '../lib/workshops.js';
// Three.js applied-careers city scenes. Each scene mirrors the Unity scene of
// the same name in workshops.js; `sim` = {level:0..4 completed steps, active, value}.
export default function Lab3D({workshop,onTask,performance:perfLegacy=false,reduced=false,sim={},quality,onFps}){
 const tier=quality||(perfLegacy?'low':'high');const Q=tierSettings(tier);
 const mount=useRef(null);const [hint,setHint]=useState('اسحب للتدوير • عجلة الفأرة للتقريب • انقر المجسمات • نفّذ المهام بيدك');
 const simRef=useRef(sim);simRef.current=sim;
 useEffect(()=>{const el=mount.current;if(!el)return;
  let renderer;try{renderer=new THREE.WebGLRenderer({antialias:Q.antialias,powerPreference:'high-performance'})}catch{setHint('WebGL غير متاح على هذا الجهاز');return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,Q.pixelRatio));
  renderer.shadowMap.enabled=Q.shadow>0;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  el.appendChild(renderer.domElement);
  const def=WORKSHOP_BY_ID[workshop]||WORKSHOP_BY_ID.software;
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b0c0d);
  scene.fog=new THREE.FogExp2(0x0b0c0d,0.026);
  try{const pmrem=new THREE.PMREMGenerator(renderer);
   scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;
   scene.environmentIntensity=Q.envIntensity;pmrem.dispose()}catch{}
  // Cosmic gradient sky dome + nebula sprites + starfield (procedural).
  const sky=new THREE.Mesh(new THREE.SphereGeometry(58,32,18),new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,fog:false,
    uniforms:{top:{value:new THREE.Color(0x141517)},mid:{value:new THREE.Color(0x0f1011)},
      bot:{value:new THREE.Color(0x0b0c0d)},glow:{value:new THREE.Color(def.color)}},
    vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 vP;uniform vec3 top,mid,bot,glow;
      void main(){float h=normalize(vP).y*.5+.5;
      vec3 c=mix(bot,mid,smoothstep(.08,.55,h));c=mix(c,top,smoothstep(.55,.95,h));
      c+=glow*pow(max(0.,1.-abs(h-.42)*2.6),3.)*.16;gl_FragColor=vec4(c,1.);}`}));
  scene.add(sky);
  const glowTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=128;
    const g=cv.getContext('2d');const gr=g.createRadialGradient(64,64,2,64,64,64);
    gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.45)');
    gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
    return new THREE.CanvasTexture(cv)})();
  [[0x26272b,-26,13,-34,34],[0x1f2022,28,16,-30,30],[0x191a1b,4,20,-40,38]].forEach(([c,x,y,z,sc])=>{
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,
      opacity:.34,depthWrite:false,fog:false}));sp.position.set(x,y,z);sp.scale.set(sc,sc*.62,1);scene.add(sp)});
  const camera=new THREE.PerspectiveCamera(48,1,0.1,160);
  let theta=0.65,phi=1.02,radius=13.5,targetTheta=theta;
  scene.add(new THREE.HemisphereLight(0xd0d3d8,0x111827,1.15));
  const key=new THREE.DirectionalLight(0xffffff,2.4);key.position.set(6,11,4);
  key.castShadow=Q.shadow>0;if(Q.shadow)key.shadow.mapSize.set(Q.shadow,Q.shadow);key.shadow.radius=4;scene.add(key);
  const accent=new THREE.PointLight(new THREE.Color(def.color),70,32);accent.position.set(-5,4.5,3);scene.add(accent);
  const warm=new THREE.PointLight(0xffb86b,32,26);warm.position.set(5,3,-4);scene.add(warm);
  const rim=new THREE.DirectionalLight(0x8a8f98,1.1);rim.position.set(-7,5,-8);scene.add(rim);
  key.shadow.bias=-0.0004;key.shadow.normalBias=.02;
  key.shadow.camera.left=-11;key.shadow.camera.right=11;
  key.shadow.camera.top=11;key.shadow.camera.bottom=-11;
  // Procedural canvas textures: realistic surface detail with zero downloads.
  const tex=(draw,rx=1,ry=1)=>{const cv=document.createElement('canvas');cv.width=cv.height=256;
    draw(cv.getContext('2d'),256);const t=new THREE.CanvasTexture(cv);
    t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);
    t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Q.anisotropy;return t};
  const floorTex=tex((g,n)=>{g.fillStyle='#16233c';g.fillRect(0,0,n,n);
    for(let i=0;i<2600;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.07})`;
      g.fillRect(Math.random()*n,Math.random()*n,2,2)}
    g.strokeStyle='rgba(6,10,20,.9)';g.lineWidth=5;
    g.strokeRect(0,0,n/2,n/2);g.strokeRect(n/2,0,n/2,n/2);
    g.strokeRect(0,n/2,n/2,n/2);g.strokeRect(n/2,n/2,n/2,n/2);
    g.strokeStyle='rgba(125,211,252,.28)';g.lineWidth=1.4;
    g.strokeRect(3,3,n/2-6,n/2-6);g.strokeRect(n/2+3,n/2+3,n/2-6,n/2-6)},9,7);
  const woodTex=tex((g,n)=>{g.fillStyle='#8a5a33';g.fillRect(0,0,n,n);
    for(let i=0;i<46;i++){g.strokeStyle=`rgba(${60+Math.random()*50},${32+Math.random()*26},12,${.25+Math.random()*.4})`;
      g.lineWidth=1+Math.random()*3;g.beginPath();const y=Math.random()*n;
      g.moveTo(0,y);g.bezierCurveTo(n*.3,y+6*(Math.random()-.5),n*.7,y+8*(Math.random()-.5),n,y);g.stroke()}},2,1);
  const brushedTex=tex((g,n)=>{g.fillStyle='#9aa7b8';g.fillRect(0,0,n,n);
    for(let i=0;i<900;i++){g.strokeStyle=`rgba(255,255,255,${Math.random()*.16})`;
      const y=Math.random()*n;g.beginPath();g.moveTo(0,y);g.lineTo(n,y+(Math.random()-.5)*3);g.stroke()}},1,1);
  const fabricTex=tex((g,n)=>{g.fillStyle='#ffffff';g.fillRect(0,0,n,n);
    for(let i=0;i<n;i+=4){g.fillStyle=i%8?'rgba(0,0,0,.10)':'rgba(255,255,255,.22)';
      g.fillRect(i,0,2,n);g.fillRect(0,i,n,2)}},4,4);
  const screenTex=tex((g,n)=>{g.fillStyle='#031525';g.fillRect(0,0,n,n);
    const cols=['#8a8f98','#7fae8f','#c2a15c','#5e6ad2','#e2e8f0'];
    for(let r=0;r<14;r++){let x=12+(r%3)*18;while(x<n-30){const w=18+Math.random()*54;
      g.fillStyle=cols[(r+x)%cols.length];g.globalAlpha=.85;
      g.fillRect(x,14+r*17,Math.min(w,n-x-10),7);x+=w+12}}g.globalAlpha=1},1,1);
  const M=(c,r=.45,m=.5,e=0)=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,
    emissive:e,emissiveIntensity:e?1.5:0,clearcoat:m>.65?.55:.12,clearcoatRoughness:.32,
    envMapIntensity:.45+Q.envIntensity*.75});
  const woodMat=new THREE.MeshStandardMaterial({map:woodTex,roughness:.72,metalness:.05});
  const steelMat=new THREE.MeshStandardMaterial({map:brushedTex,color:0xd7dee9,roughness:.3,metalness:.92});
  const fabricMat=c=>new THREE.MeshPhysicalMaterial({map:fabricTex,color:c,roughness:.92,metalness:0,sheen:1,sheenRoughness:.55,sheenColor:new THREE.Color(c)});
  const screenMat=new THREE.MeshStandardMaterial({map:screenTex,emissive:0xffffff,emissiveMap:screenTex,
    emissiveIntensity:.85,roughness:.22,metalness:.35});
  const bumpTex=tex((g,n)=>{g.fillStyle='#808080';g.fillRect(0,0,n,n);
    for(let i=0;i<9000;i++){const v=90+Math.random()*90|0;g.fillStyle=`rgb(${v},${v},${v})`;
      g.fillRect(Math.random()*n,Math.random()*n,2,2)}},6,6);
  woodMat.bumpMap=bumpTex;woodMat.bumpScale=.6;steelMat.bumpMap=bumpTex;steelMat.bumpScale=.25;
  const box=(w,h,d,mat,x=0,y=0,z=0,parent=scene)=>{const rad=Math.min(.055,w/2.2,h/2.2,d/2.2);
    const geo=rad>.012?new RoundedBoxGeometry(w,h,d,2,rad):new THREE.BoxGeometry(w,h,d);
    const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
  const cyl=(rt,rb,h,mat,x=0,y=0,z=0,parent=scene,seg=28)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
  const sph=(r,mat,x=0,y=0,z=0,parent=scene)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),mat);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o};
  const tor=(r,t,mat,x=0,y=0,z=0,parent=scene)=>{const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,14,48),mat);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o};
  const tube=(pts,r,mat,parent=scene)=>{const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));
    const o=new THREE.Mesh(new THREE.TubeGeometry(curve,32,r,8),mat);parent.add(o);return o};
  // shared hall
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(36,26),new THREE.MeshStandardMaterial({map:floorTex,color:0xb9c8e2,roughness:.24,metalness:.55,envMapIntensity:.8}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  floor.material.bumpMap=bumpTex;floor.material.bumpScale=.35;
  let mirror=null;
  if(Q.reflector){try{mirror=new Reflector(new THREE.PlaneGeometry(30,20),
    {clipBias:.003,textureWidth:1024,textureHeight:1024,color:0x8fa8c8});
    mirror.rotation.x=-Math.PI/2;mirror.position.y=-.02;scene.add(mirror);
    floor.material.transparent=true;floor.material.opacity=.84}catch{mirror=null}}
  const grid=new THREE.GridHelper(34,34,new THREE.Color(def.color),0x1e3a5f);
  grid.position.y=.02;grid.material.transparent=true;grid.material.opacity=.32;scene.add(grid);
  for(let i=-3;i<=3;i++){box(3.7,5.6,.18,M(0x16263f,.58,.42),i*3.9,2.8,-7.8);
    box(3.3,.09,.06,M(new THREE.Color(def.color).getHex(),.3,.4,new THREE.Color(def.color).getHex()),i*3.9,5.28,-7.68);
    box(.09,4.7,.06,steelMat,i*3.9-1.78,2.65,-7.68)}
  // ceiling beams + hanging cable trays for depth
  for(let i=-2;i<=2;i++)box(.22,.3,15,M(0x1e293b,.45,.8),i*4.4,6.55,-.5);
  for(let i=-2;i<=2;i++){cyl(.5,.72,.25,M(0x222222,.3,.8,0xffe2a8),i*4.2,5.8,-1);cyl(.03,.03,1.4,M(0x333333),i*4.2,6.6,-1)}
  const bench=(x,z,w=3.4)=>{box(w,.18,1.25,woodMat,x,1.05,z);
    [[-w/2+.25,-.45],[w/2-.25,-.45],[-w/2+.25,.45],[w/2-.25,.45]].forEach(p=>box(.12,1,.12,M(0x334155,.4,.8),x+p[0],.5,z+p[1]))};
  bench(-5,2.8);bench(5,2.8);bench(0,-6,4.4);
  // --- hall detail: sign, pipes, vents, crates, barrels, cones, cabinet ---
  const signTex=tex((g,n)=>{g.fillStyle='#050b18';g.fillRect(0,0,n,n);
    g.strokeStyle=def.color;g.lineWidth=7;g.strokeRect(10,54,n-20,148);
    g.fillStyle='#fff';g.font='900 34px Cairo,Arial';g.textAlign='center';
    const words=def.en.toUpperCase().split(' ');
    words.forEach((w,i)=>g.fillText(w,n/2,118+i*42));
    g.fillStyle=def.color;g.font='800 21px Cairo,Arial';g.fillText('WARSHTY • 3D LAB',n/2,188)},1,1);
  const sign=box(5.4,2.2,.14,new THREE.MeshStandardMaterial({map:signTex,emissive:0xffffff,
    emissiveMap:signTex,emissiveIntensity:.75,roughness:.35,metalness:.4}),0,4.35,-7.62);
  tube([[-8.6,6.1,-7.4],[0,6.35,-7.4],[8.6,6.1,-7.4]],.09,steelMat);
  tube([[-8.6,5.75,-7.4],[0,5.95,-7.4],[8.6,5.75,-7.4]],.055,M(new THREE.Color(def.color).getHex(),.35,.5,new THREE.Color(def.color).getHex()));
  for(let i=-2;i<=2;i++){box(1.5,.9,.12,M(0x1e293b,.55,.7),i*4.4,1.1,-7.68);
    for(let k=0;k<4;k++)box(1.3,.07,.05,M(0x0f172a,.6,.6),i*4.4,.82+k*.2,-7.6)}
  [[-7.6,4.6],[-6.7,4.9],[7.4,4.7]].forEach(([x,z],i)=>{
    box(1.05,1.05,1.05,woodMat,x,.53,z).rotation.y=i*.4;
    box(1.1,.1,1.1,M(0x334155,.45,.7),x,1.08,z).rotation.y=i*.4});
  [[-8.2,-3.5],[8.2,-3.2],[8.2,-4.3]].forEach(([x,z],i)=>{
    cyl(.42,.42,1.15,M(i?0x2563eb:0xea580c,.42,.65),x,.58,z);
    tor(.43,.035,steelMat,x,.92,z).rotation.x=Math.PI/2;
    tor(.43,.035,steelMat,x,.3,z).rotation.x=Math.PI/2});
  [[-4.6,5.2],[4.6,5.2]].forEach(([x,z])=>{
    cyl(.06,.34,.78,M(0xf97316,.6,.1),x,.39,z);
    cyl(.2,.26,.16,M(0xffffff,.55,.05),x,.42,z);box(.72,.07,.72,M(0x9a3412,.7,.1),x,.04,z)});
  const cabinet=box(1.7,2.5,.65,M(0x155e75,.4,.7),-8.1,1.25,.4);
  for(let i=0;i<4;i++){box(1.45,.42,.06,M(0x164e63,.45,.65),-8.1,.55+i*.55,.75);
    box(.6,.07,.05,steelMat,-8.1,.55+i*.55,.8)}
  // volumetric-ish light cones under ceiling lamps
  const cones=[];
  for(let i=-2;i<=2;i++){const cone=new THREE.Mesh(new THREE.ConeGeometry(1.5,4.6,24,1,true),
    new THREE.MeshBasicMaterial({color:0xffe2a8,transparent:true,opacity:.05,
    side:THREE.DoubleSide,depthWrite:false}));cone.position.set(i*4.2,3.55,-1);scene.add(cone);cones.push(cone)}
  // hologram rings over the stage centre
  const holo=new THREE.Group();holo.position.set(0,.06,0);scene.add(holo);
  const ring1=tor(3.1,.035,M(new THREE.Color(def.color).getHex(),.25,.3,new THREE.Color(def.color).getHex()),0,0,0,holo);
  ring1.rotation.x=Math.PI/2;
  const ring2=tor(2.35,.025,M(0x5e6ad2,.25,.3,0x5e6ad2),0,.02,0,holo);ring2.rotation.x=Math.PI/2;
  // --- 3D trainee character (helmet, visor, glowing core, animated arm) ---
  const trainee=new THREE.Group();trainee.position.set(-5.6,0,-3.4);trainee.rotation.y=.55;scene.add(trainee);
  const suit=M(0x1e3a5f,.62,.25),vest=M(new THREE.Color(def.color).getHex(),.55,.2,new THREE.Color(def.color).getHex());
  cyl(.3,.36,1.05,suit,-.22,.55,0,trainee);cyl(.3,.36,1.05,suit,.22,.55,0,trainee);
  box(.42,.18,.62,M(0x0f172a,.6,.3),-.22,.09,.08,trainee);box(.42,.18,.62,M(0x0f172a,.6,.3),.22,.09,.08,trainee);
  const torso=cyl(.52,.62,1.05,vest,0,1.62,0,trainee,24);torso.scale.z=.78;
  box(.9,.14,.1,M(0xe2e8f0,.4,.4),0,1.5,.42,trainee);
  const core=sph(.16,M(0x8a8f98,.15,.2,0x22d3ee),0,1.86,.44,trainee);
  const armL=new THREE.Group();armL.position.set(-.62,2.02,0);trainee.add(armL);
  cyl(.16,.14,.95,suit,0,-.45,0,armL);sph(.17,M(0xf2c49b,.7,.02),0,-.98,0,armL);
  const armR=new THREE.Group();armR.position.set(.62,2.02,0);trainee.add(armR);
  cyl(.16,.14,.95,suit,0,-.45,0,armR);sph(.17,M(0xf2c49b,.7,.02),0,-.98,0,armR);
  sph(.24,M(0x334155,.35,.8),-.62,2.08,0,trainee);sph(.24,M(0x334155,.35,.8),.62,2.08,0,trainee);
  sph(.42,M(0xf2c49b,.72,.02),0,2.62,0,trainee);
  const helmet=sph(.48,M(0xfbbf24,.3,.55),0,2.74,0,trainee);helmet.scale.set(1,.72,1);
  cyl(.55,.58,.09,M(0xf59e0b,.35,.55),0,2.72,0,trainee,28);
  box(.52,.16,.08,new THREE.MeshPhysicalMaterial({color:0x164e63,roughness:.08,metalness:.4,
    clearcoat:1,emissive:0x22d3ee,emissiveIntensity:.55}),0,2.6,.38,trainee);
  let jumpT=9;
  const animated=[],sparks=[];
  const successLight=sph(.22,M(0x22c55e,.2,.1,0x22c55e),0,5.1,-6.8);
  animated.push(t=>{const s=simRef.current;successLight.material.emissiveIntensity=s.level>=4?2.6+Math.sin(t*5):.25;
    successLight.scale.setScalar(s.level>=4?1.35:1)});
  animated.push(t=>{holo.rotation.y=t*.35;ring2.scale.setScalar(1+Math.sin(t*2.2)*.05);
    cones.forEach((c,i)=>c.material.opacity=.04+Math.sin(t*1.7+i)*.014);
    jumpT+=.016;const jump=jumpT<.7?Math.sin(jumpT/.7*Math.PI)*.55:0;
    trainee.position.y=Math.sin(t*2)*.045+jump;
    armR.rotation.z=-2.45+Math.sin(t*5.2)*.42;armL.rotation.z=.28+Math.sin(t*2)*.1;
    trainee.rotation.y=.55+Math.sin(t*.7)*.16;
    core.material.emissiveIntensity=1.7+Math.sin(t*4)*.8;
    sign.material.emissiveIntensity=.68+Math.sin(t*1.6)*.12});
  const sparkBurst=(x,y,z,color=0xffd166)=>{for(let i=0;i<Math.round(Q.particles/28);i++){
    const p=sph(.035,M(color,.2,.1,color),x,y,z);p.userData.v=new THREE.Vector3((Math.random()-.5)*3,Math.random()*3.2,(Math.random()-.5)*3);
    p.userData.life=1;sparks.push(p)}};
  let lastLevel=simRef.current.level||0;

  if(workshop==='software'){
    const screen=box(4.6,2.7,.16,screenMat,-1.6,2.7,-2.6);box(4.85,2.95,.1,M(0x111827,.35,.85),-1.6,2.7,-2.72);
    for(let i=0;i<8;i++)box(3.4-(i%3)*.7,.1,.05,M(i%3?0x00f0ff:0x4ade80,.2,.1,i%3?0x00f0ff:0x4ade80),-1.9,3.75-i*.3,-2.48);
    box(3.6,.14,1.1,M(0x1f2937,.4,.7),-1.6,1.05,-.7);
    for(let r=0;r<3;r++)for(let c=0;c<10;c++)box(.26,.07,.22,M(0x334155,.5,.5),-3.1+c*.34,1.16,-1+r*.3);
    const motor=new THREE.Group();motor.position.set(3.2,1.5,-1.4);scene.add(motor);
    cyl(.85,.85,1.5,M(0xf59e0b,.3,.8),0,0,0,motor).rotation.z=Math.PI/2;
    const fan=new THREE.Group();fan.position.x=1;motor.add(fan);
    for(let i=0;i<5;i++){const b=box(.08,1.25,.34,M(0x00f0ff,.3,.5,0x00f0ff),0,.55,0,fan);const holder=new THREE.Group();holder.rotation.x=i/5*Math.PI*2;fan.add(holder);holder.add(b);b.position.set(0,.62,0)}
    const lamp=sph(.42,M(0x334155,.3,.4),3.2,3.6,-1.4);cyl(.06,.06,1.1,M(0x475569),3.2,2.85,-1.4);
    tube([[-.2,1.6,-2.4],[1.4,.7,-2],[2.6,1.1,-1.6]],.045,M(0x00f0ff,.3,.2,0x00f0ff));
    animated.push((t,dt)=>{const s=simRef.current;const sp=s.active?(s.value||60)/14:0;
      fan.rotation.x+=dt*sp;lamp.material.emissive=new THREE.Color(s.level>=2?0x22c55e:0x000000);
      lamp.material.emissiveIntensity=s.level>=2?2.2:.1;screen.material.emissiveIntensity=.82+Math.sin(t*2.4)*.16});
  }else if(workshop==='ai'){
    box(9,.3,1.6,M(0x1f2937,.5,.7),0,.75,0);
    for(let i=-4;i<=4;i++)cyl(.28,.28,1.5,M(0x475569,.35,.85),i,0.95,0).rotation.x=Math.PI/2;
    const cam=box(1.1,.7,.9,M(0x111827,.3,.8),0,3.4,0);cyl(.28,.34,.5,M(0x00f0ff,.2,.3,0x00f0ff),0,2.9,0);
    box(.18,2.5,.18,M(0x334155,.4,.8),-1.2,1.9,-1);box(.18,2.5,.18,M(0x334155,.4,.8),1.2,1.9,-1);
    const beam=new THREE.Mesh(new THREE.ConeGeometry(1.25,2.1,28,1,true),
      new THREE.MeshBasicMaterial({color:0xa78bfa,transparent:true,opacity:.16,side:THREE.DoubleSide}));
    beam.position.y=1.85;scene.add(beam);
    const products=[];for(let i=0;i<7;i++){const bad=i%3===1;
      const p=box(.72,.72,.72,M(bad?0xef4444:0x38bdf8,.45,.3),-4.2+i*1.35,1.32,0);
      if(bad)p.rotation.z=.25;products.push(p)}
    const goodBin=box(1.7,1,1.5,M(0x14532d,.6,.3,0x22c55e),3.8,.5,2.7);
    const badBin=box(1.7,1,1.5,M(0x450a0a,.6,.3,0xef4444),3.8,.5,-2.7);
    animated.push((t,dt)=>{const s=simRef.current;beam.material.opacity=s.active?.3+Math.sin(t*6)*.1:.12;
      beam.material.color.set((s.value??0)>=75?0x4ade80:(s.value??0)>=40?0xfacc15:0xa78bfa);
      products.forEach((p,i)=>{if(s.active){p.position.x+=dt*1.15;if(p.position.x>4.6)p.position.x=-4.6;
        p.position.z=p.position.x>2.4?(i%3===1?-1.5:1.5)*Math.min(1,(p.position.x-2.4)):0}
        p.position.y=1.32+Math.sin(t*3+i)*.03});
      goodBin.material.emissiveIntensity=s.level>=4?1.8:.5;badBin.material.emissiveIntensity=s.level>=4?1.4:.5});
  }else if(workshop==='fashion'){
    bench(0,0,5.4);
    const machine=new THREE.Group();machine.position.set(-1.2,1.15,0);scene.add(machine);
    box(2.5,.35,1.1,M(0xe5e7eb,.3,.6),0,.18,0,machine);
    box(.45,1.25,.8,M(0x62666d,.35,.5),-.95,.95,0,machine);
    box(2.2,.5,.75,M(0xf9a8d4,.3,.55),.1,1.45,0,machine);
    box(.4,.9,.6,M(0xe5e7eb,.3,.6),1.05,.95,0,machine);
    const needle=cyl(.035,.012,.75,M(0xffffff,.15,.95),1.05,.45,.18,machine);
    const wheel=tor(.42,.09,M(0x334155,.3,.85),-1.35,1.35,0,machine);wheel.rotation.y=Math.PI/2;
    const fabric=box(3.1,.07,1.7,fabricMat(0x38bdf8),.7,1.18,.25);
    for(let i=0;i<9;i++)box(.2,.035,.06,M(0xffffff,.6,.05,0xffffff),-.55+i*.32,1.25,.75);
    const dress=new THREE.Group();dress.position.set(3.7,0,-1.6);scene.add(dress);
    cyl(.08,.08,2.6,M(0x475569,.35,.85),0,1.3,0,dress);
    const skirt=cyl(.42,1.05,1.7,fabricMat(0x7c85a8),0,1.65,0,dress,36);
    cyl(.38,.48,.85,fabricMat(0x5e6ad2),0,2.85,0,dress,32);
    const spool=cyl(.3,.3,.75,M(0xef4444,.7,.05),-3.4,1.55,1.4);
    animated.push(t=>{const s=simRef.current;const sew=s.active||s.level>=2;
      needle.position.y=.45+(sew?Math.abs(Math.sin(t*16))*.34:0);
      wheel.rotation.x=sew?t*7:0;fabric.position.x=.7+(sew?Math.sin(t*2)*.12:0);
      dress.rotation.y=t*.45;dress.visible=s.level>=3||(s.value||0)>=45;
      dress.scale.setScalar(.55+Math.min(100,s.value||0)/100*.45);
      skirt.material.color.set(s.colorHex||0x7c85a8)});
  }else if(workshop==='automotive'){
    const car=new THREE.Group();scene.add(car);
    const paint=new THREE.MeshPhysicalMaterial({color:0x0284c7,roughness:.16,metalness:.55,
      clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.25,iridescence:.35,iridescenceIOR:1.3});
    box(5.8,.85,2.25,paint,0,1.05,0,car);
    box(5.86,.16,2.3,M(0x0f172a,.4,.7),0,.68,0,car);
    [-1.55,1.55].forEach(x=>{box(.07,.5,.05,steelMat,x,1.02,1.14,car);box(.07,.5,.05,steelMat,x,1.02,-1.14,car)});
    box(.5,.1,.05,steelMat,-.55,1.28,1.14,car);box(.5,.1,.05,steelMat,.75,1.28,1.14,car);
    box(.34,.16,1.55,M(0xef4444,.25,.3,0xdc2626),-2.93,1.18,0,car);
    box(2.8,.82,1.98,new THREE.MeshStandardMaterial({color:0x0b0c0d,roughness:.08,metalness:.9,transparent:true,opacity:.92}),-.2,1.82,0,car);
    box(5.9,.22,2.3,M(0x111827,.4,.8),0,.55,0,car);
    [[-2,1.15],[2,1.15],[-2,-1.15],[2,-1.15]].forEach(p=>{const w=cyl(.56,.56,.36,M(0x09090b,.85,.1),p[0],.56,p[1],car,36);w.rotation.x=Math.PI/2;
      const hub=cyl(.25,.25,.4,steelMat,p[0],.56,p[1],car,24);hub.rotation.x=Math.PI/2;
      for(let k=0;k<5;k++){const sp=box(.09,.44,.05,steelMat,p[0],.56,p[1]+(p[1]>0?.2:-.2),car);
        sp.rotation.z=k/5*Math.PI*2}});
    box(.25,.18,1.7,M(0xffffff,.2,.2,0xffffff),2.95,1.15,0,car);
    const battery=box(3.2,.42,1.5,M(0x22c55e,.3,.5,0x16a34a),-.4,.32,2.9);
    const motor=cyl(.72,.72,1.5,M(0xf59e0b,.3,.85),2.5,.85,2.9);motor.rotation.z=Math.PI/2;
    const inverter=box(1.25,.65,.9,M(0xa78bfa,.35,.6),-.4,1.05,2.9);
    const diag=box(1.15,1.55,.14,M(0x020617,.2,.6,0x38bdf8),-3.9,2,2.5);diag.rotation.y=.45;
    for(let i=0;i<5;i++)box(.8,.09,.04,M(i<2?0xef4444:0x4ade80,.2,.1,i<2?0xef4444:0x4ade80),-3.92,2.5-i*.26,2.59);
    animated.push(t=>{const s=simRef.current;const spread=s.level===2?1:s.level>=3?.15:0;
      battery.position.y=.32+spread*.75;motor.position.y=.85+spread*1.15;inverter.position.y=1.05+spread*1.6;
      battery.material.emissiveIntensity=s.level>=4?2+Math.sin(t*4)*.5:.8;
      diag.material.emissiveIntensity=s.level>=1?1.6+Math.sin(t*5)*.4:.5;
      car.position.y=s.level>=4?Math.sin(t*2)*.04:0});
  }else if(workshop==='robotics'){
    cyl(1.1,1.3,.5,M(0x334155,.35,.85),-1,.25,0);
    const base=new THREE.Group();base.position.set(-1,.5,0);scene.add(base);
    box(.85,1.65,.85,M(0xf59e0b,.35,.6),0,.82,0,base);
    const arm1=new THREE.Group();arm1.position.set(0,1.65,0);base.add(arm1);
    box(2.7,.46,.46,M(0xfbbf24,.3,.65),1.25,0,0,arm1);
    cyl(.44,.44,.72,M(0x1f2937,.3,.9),0,0,0,arm1).rotation.x=Math.PI/2;
    const arm2=new THREE.Group();arm2.position.set(2.6,0,0);arm1.add(arm2);
    box(2.05,.36,.36,M(0xe5e7eb,.25,.8),.95,0,0,arm2);
    cyl(.35,.35,.62,M(0x111827,.3,.9),0,0,0,arm2).rotation.x=Math.PI/2;
    const grip=new THREE.Group();grip.position.set(1.95,-.3,0);arm2.add(grip);
    box(.18,.85,.13,M(0x00f0ff,.3,.5,0x00f0ff),-.19,-.32,0,grip);
    box(.18,.85,.13,M(0x00f0ff,.3,.5,0x00f0ff),.19,-.32,0,grip);
    box(6.4,.28,1.15,M(0x1f2937,.5,.7),.4,.55,3.3);
    for(let i=-2;i<=2;i++)box(.72,.58,.72,M(i%2?0x38bdf8:0xf59e0b,.5,.3),i*1.3+.4,1,3.3);
    const board=box(2.7,2,.16,M(0x052e16,.45,.35),3.9,2,-2.7);
    const wireCols=[0xef4444,0x38bdf8,0xf59e0b,0x22c55e];
    wireCols.forEach((c,i)=>{sph(.17,M(c,.25,.3,c),3.05,2.65-i*.45,-2.56);
      sph(.17,M(c,.25,.3,c),4.75,2.65-i*.45,-2.56);
      tube([[3.05,2.65-i*.45,-2.5],[3.9,2.3-i*.45,-2.25],[4.75,2.65-i*.45,-2.5]],.04,M(c,.45,.25,c))});
    animated.push(t=>{const s=simRef.current;const run=s.active||s.level>=4;
      const spd=.35+((s.value||0)/100)*.9;
      base.rotation.y=run?Math.sin(t*spd)*.8:Math.sin(t*.25)*.15;
      arm1.rotation.z=.45+(run?Math.sin(t*spd*1.45)*.34:.05);
      arm2.rotation.z=-.82+(run?Math.cos(t*spd*1.45)*.42:0);
      grip.rotation.y=run?t*1.5:0;board.material.emissive=new THREE.Color(run?0x14532d:0x000000)});
  }else if(workshop==='jewelry'){
    bench(0,0,5.6);
    const ring=new THREE.Group();ring.position.set(0,2.35,-.4);scene.add(ring);
    const band=tor(1.35,.24,new THREE.MeshPhysicalMaterial({color:0xf6c453,roughness:.14,metalness:1,clearcoat:.7,envMapIntensity:1.5}),0,0,0,ring);
    const gems=[];const gemCols=[0x6e7f8d,0xb06a6a,0x7fae8f,0x7c85a8,0xc9ccd1];
    for(let i=0;i<5;i++){const a=Math.PI*(.18+i*.16);
      const g=new THREE.Mesh(new THREE.OctahedronGeometry(.3),
        new THREE.MeshPhysicalMaterial({color:gemCols[i],roughness:.05,metalness:.1,
        emissive:gemCols[i],emissiveIntensity:.55,clearcoat:1,envMapIntensity:1.6,iridescence:.85,iridescenceIOR:1.6,transmission:tier==='low'?0:.35,thickness:.6}));
      g.position.set(Math.cos(a)*1.35,Math.sin(a)*1.35,0);g.castShadow=true;ring.add(g);gems.push(g)}
    cyl(.75,.95,.55,M(0x334155,.3,.9),0,.85,-.4);
    const hammer=new THREE.Group();hammer.position.set(-3,2.2,.8);scene.add(hammer);
    cyl(.09,.09,1.7,M(0x8a5a33,.7,.1),0,0,0,hammer).rotation.z=.7;
    box(.95,.42,.42,M(0x475569,.25,.95),.62,.62,0,hammer);
    const forge=cyl(.95,1.15,1.1,M(0x292524,.7,.4),3.6,.55,1.8);
    const fire=sph(.62,M(0xff7a00,.5,.05,0xff6a00),3.6,1.25,1.8);fire.scale.y=.55;
    for(let i=0;i<6;i++)sph(.13,M(gemCols[i%5],.1,.2,gemCols[i%5]),-3.4+i*.48,1.3,2.15);
    animated.push(t=>{const s=simRef.current;ring.rotation.y=t*.65;
      band.scale.set(1,Math.max(.72,1-(s.value||0)/350),1);
      gems.forEach((g,i)=>{g.visible=s.level>=3||i<(s.gems||0);
        g.material.emissiveIntensity=1.2+Math.sin(t*4+i)*.8;g.rotation.y=t*2+i});
      hammer.rotation.z=s.active?Math.sin(t*9)*.55-.2:-.2;
      fire.material.emissiveIntensity=1.6+Math.sin(t*9)*.7;fire.scale.y=.5+Math.sin(t*7)*.08});
  }else if(workshop==='energy'){
    const sun=sph(.85,M(0xffd166,.4,.05,0xffb703),5.6,5.4,-4.5);
    const panels=[];
    for(let r=0;r<2;r++)for(let c=0;c<3;c++){const g=new THREE.Group();g.position.set(-3.6+c*2.25,.65,-1.6+r*2.5);scene.add(g);
      cyl(.09,.12,1.15,M(0x475569,.35,.85),0,.35,0,g);
      const p=box(1.95,.09,1.35,M(0x1d4ed8,.16,.75,0x2563eb),0,1.05,0,g);
      for(let i=-2;i<=2;i++)box(.035,.03,1.3,M(0x93c5fd,.2,.5),i*.38,1.12,0,g);
      for(let i=-1;i<=1;i++)box(1.9,.03,.035,M(0x93c5fd,.2,.5),0,1.12,i*.42,g);
      box(2.02,.06,1.42,steelMat,0,1.0,0,g);
      panels.push(g)}
    const tower=cyl(1.05,1.45,3.7,M(0xe5e7eb,.45,.45),4.3,1.85,-2.8,scene,36);
    tor(1.08,.14,M(0xfb923c,.4,.4,0xfb923c),4.3,3.75,-2.8).rotation.x=Math.PI/2;
    const steam=[];for(let i=0;i<7;i++){const s=sph(.34,M(0xe0f2fe,.9,.02),4.3,4.25+i*.42,-2.8);
      s.material.transparent=true;s.material.opacity=.32;steam.push(s)}
    const gauge=box(2.3,1.5,.16,M(0x020617,.2,.6,0xfb923c),-4.2,2.7,2.6);
    animated.push(t=>{const s=simRef.current;const ang=THREE.MathUtils.degToRad(s.value??35);
      panels.forEach((g,i)=>{g.rotation.x=-ang*.75;g.rotation.y=.18});
      sun.material.emissiveIntensity=1.4+((s.load??50)/100)*1.3+Math.sin(t*3)*.4;
      steam.forEach((p,i)=>{p.position.y=4.15+((t*.55+i*.42)%2.9);p.position.x=4.3+Math.sin(t+i)*.22;
        p.material.opacity=s.level>=3?.42:.18});
      gauge.material.emissive=new THREE.Color(s.level>=4?0x22c55e:0xfb923c)});
  }else if(workshop==='culinary'){
    bench(0,.8,6.2);
    box(3.2,.18,1.8,M(0x111827,.35,.75),-1.2,1.2,.8);
    for(let i=0;i<4;i++)cyl(.34,.34,.06,M(0x020617,.3,.7,0xff6a00),-2.25+(i%2)*2.1,1.33,.35+Math.floor(i/2)*.9);
    const pot=cyl(1.05,.88,1.05,steelMat,-1.2,1.9,.8,scene,36);tor(1.02,.05,steelMat,-1.2,2.42,.8).rotation.x=Math.PI/2;
    const soup=cyl(.93,.93,.08,M(0xf97316,.55,.05,0xea580c),-1.2,2.43,.8,scene,36);
    const lid=cyl(1.02,1.02,.12,M(0xcbd5e1,.2,.95),.75,1.35,.8,scene,36);
    const steam=[];for(let i=0;i<8;i++){const s=sph(.26,M(0xffffff,.95,.01),-1.2,2.75+i*.34,.8);
      s.material.transparent=true;s.material.opacity=.3;steam.push(s)}
    const plate=cyl(1.05,1.05,.09,M(0xffffff,.35,.15),2.9,1.22,.8,scene,40);
    const dish=cyl(.78,.88,.32,M(0xf59e0b,.65,.03),2.9,1.43,.8,scene,36);
    for(let i=0;i<7;i++)sph(.13,M(i%2?0x22c55e:0xef4444,.65,.03),2.45+Math.random()*.9,1.65,.45+Math.random()*.7);
    for(let i=0;i<6;i++){cyl(.3,.3,.55,M([0xef4444,0x22c55e,0xfacc15][i%3],.65,.03),-4.2+i*.62,1.45,2.55)}
    animated.push(t=>{const s=simRef.current;const cook=s.active||s.level>=2;
      soup.material.emissiveIntensity=cook?.7+((s.value??120)/230)+Math.sin(t*5)*.4:.35;
      steam.forEach((p,i)=>{p.position.y=2.65+((t*.7+i*.34)%2.5);p.position.x=-1.2+Math.sin(t*2+i)*.28;
        p.material.opacity=cook?Math.min(.55,((s.value??120)-80)/420):.08});
      plate.visible=dish.visible=s.level>=3;dish.rotation.y=t*.5});
  }else if(workshop==='logistics'){
    for(let r=0;r<3;r++)for(let c=0;c<4;c++){
      const cont=box(1.55,1.05,1.15,M([0x2563eb,0xea580c,0x16a34a,0x7c3aed][(r+c)%4],.48,.55),-4.6+c*1.75,.55+r*1.12,-3.4);
      for(let k=-2;k<=2;k++)box(.07,.98,.05,M(0x0f172a,.5,.6),-4.6+c*1.75+k*.29,.55+r*1.12,-2.8)}
    for(let i=0;i<3;i++){const z=box(1.8,.07,1.5,M([0x2563eb,0xea580c,0x16a34a][i],.5,.2,[0x2563eb,0xea580c,0x16a34a][i]),3.6,.05,-2.2+i*2.2);
      z.material.transparent=true;z.material.opacity=.55}
    const fork=new THREE.Group();scene.add(fork);
    box(1.75,.75,1.05,M(0xfacc15,.4,.55),0,.72,0,fork);
    box(1.15,1.15,.95,M(0x111827,.3,.7),-.15,1.65,0,fork);
    box(.14,2.5,.14,M(0x334155,.3,.9),1,1.55,-.42,fork);
    box(.14,2.5,.14,M(0x334155,.3,.9),1,1.55,.42,fork);
    const lift=new THREE.Group();lift.position.set(1.35,.28,0);fork.add(lift);
    box(.95,.09,.16,M(0x94a3b8,.25,.95),.35,0,-.32,lift);
    box(.95,.09,.16,M(0x94a3b8,.25,.95),.35,0,.32,lift);
    const cargo=box(1.05,.9,1.05,M(0xea580c,.55,.35),.45,.52,0,lift);
    [[-.62,.56],[.62,.56],[-.62,-.56],[.62,-.56]].forEach(p=>{const w=cyl(.34,.34,.24,M(0x09090b,.85,.1),p[0],.34,p[1],fork,28);w.rotation.x=Math.PI/2});
    animated.push(t=>{const s=simRef.current;const gx=s.x??-1.5,gz=s.z??1.4;
      fork.position.x+=(gx-fork.position.x)*.08;fork.position.z+=(gz-fork.position.z)*.08;
      fork.rotation.y=s.rot??-.35;lift.position.y=.28+(s.carrying?1.05:0);
      cargo.visible=!!s.carrying||s.level>=3;
      cargo.material.color.set(s.cargoColor||0xea580c)});
  }else{ // agri
    const glass=new THREE.MeshStandardMaterial({color:0x7dd3fc,roughness:.08,metalness:.25,transparent:true,opacity:.22,side:THREE.DoubleSide});
    const roof=new THREE.Mesh(new THREE.CylinderGeometry(3.6,3.6,8.6,28,1,true,0,Math.PI),glass);
    roof.rotation.z=Math.PI/2;roof.rotation.y=Math.PI/2;roof.position.y=.15;scene.add(roof);
    for(let i=-3;i<=3;i++){const arch=tor(3.6,.055,M(0x94a3b8,.3,.9),i*1.35,.15,0);arch.rotation.y=Math.PI/2}
    const plants=[];
    for(let r=0;r<3;r++)for(let c=0;c<6;c++){const x=-3.4+c*1.35,z=-1.9+r*1.9;
      box(1.15,.32,.8,M(0x5b3a24,.9,.02),x,.18,z);
      const g=new THREE.Group();g.position.set(x,.35,z);scene.add(g);
      cyl(.045,.06,.75,M(0x16a34a,.75,.02),0,.35,0,g);
      for(let i=0;i<5;i++){const leaf=sph(.28,M(0x22c55e,.8,.02),Math.cos(i*1.26)*.28,.78+((i%2)*.18),Math.sin(i*1.26)*.28,g);
        leaf.scale.set(1.25,.48,.7);leaf.rotation.y=-i*1.26}
      sph(.13,M(0xef4444,.55,.03),.24,.72,.18,g);plants.push(g)}
    const pipe=tube([[-4.4,3.05,0],[0,3.3,0],[4.4,3.05,0]],.07,M(0x38bdf8,.3,.6,0x38bdf8));
    const drops=[];for(let i=0;i<36;i++){const d=sph(.045,M(0x7dd3fc,.15,.05,0x38bdf8),
      -4+Math.random()*8,2.8-Math.random()*2.2,(Math.random()-.5)*4.6);drops.push(d)}
    const lampBar=box(6.8,.14,.35,M(0x334155,.35,.8,0xfacc15),0,3.75,0);
    animated.push((t,dt)=>{const s=simRef.current;const grow=.72+(s.value||50)/130;
      plants.forEach((p,i)=>{p.scale.setScalar(grow+Math.sin(t*1.4+i)*.025);p.rotation.y=Math.sin(t*.6+i)*.08});
      drops.forEach(d=>{d.visible=!!s.active;if(s.active){d.position.y-=dt*2.6;if(d.position.y<.45)d.position.y=2.95}});
      lampBar.material.emissiveIntensity=.4+((s.light??35)/100)*2;pipe.material.emissiveIntensity=s.active?2:.7});
  }
  // ambient particles
  const N=Q.particles,pos=new Float32Array(N*3);
  for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*27;pos[i*3+1]=Math.random()*7.2;pos[i*3+2]=(Math.random()-.5)*19}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const points=new THREE.Points(pg,new THREE.PointsMaterial({color:new THREE.Color(def.color),size:.11,map:glowTex,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));
  scene.add(points);
  let composer=null,bloom=null;
  if(Q.bloom){try{composer=new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene,camera));
    bloom=new UnrealBloomPass(new THREE.Vector2(el.clientWidth||800,el.clientHeight||500),.5,.65,.82);
    composer.addPass(bloom);composer.addPass(new OutputPass())}catch{composer=null}}
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight||500;renderer.setSize(w,h);
    composer?.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()};
  resize();const ro=new ResizeObserver(resize);ro.observe(el);
  let drag=false,lx=0,ly=0,moved=0,lastInteract=performance.now(),targetRadius=radius;
  const down=e=>{drag=true;moved=0;lx=e.clientX;ly=e.clientY;lastInteract=performance.now()};
  const ray=new THREE.Raycaster();
  const up=e=>{if(drag&&moved<6&&e.target===renderer.domElement){
      const r=el.getBoundingClientRect();
      ray.setFromCamera(new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,
        -((e.clientY-r.top)/r.height)*2+1),camera);
      const hit=ray.intersectObjects(scene.children,true)
        .find(h=>h.object!==sky&&h.object!==floor&&h.object!==mirror);
      if(hit){sparkBurst(hit.point.x,hit.point.y,hit.point.z,new THREE.Color(def.color).getHex());
        jumpT=0;setHint('أحسنت! استكشف المجسمات بالنقر، ونفّذ مهام الورشة في لوحة التحكم')}}
    drag=false;lastInteract=performance.now()};
  const move=e=>{if(!drag)return;moved+=Math.abs(e.clientX-lx)+Math.abs(e.clientY-ly);
    targetTheta-=(e.clientX-lx)*.006;
    phi=THREE.MathUtils.clamp(phi-(e.clientY-ly)*.004,.5,1.38);lx=e.clientX;ly=e.clientY;
    lastInteract=performance.now()};
  const wheel=e=>{e.preventDefault();targetRadius=THREE.MathUtils.clamp(targetRadius+e.deltaY*.012,8.5,19);
    lastInteract=performance.now()};
  const dbl=()=>{targetTheta=.65;phi=1.02;targetRadius=13.5;lastInteract=performance.now()};
  const keys=e=>{if(e.key==='ArrowLeft')targetTheta+=.18;else if(e.key==='ArrowRight')targetTheta-=.18;
    else if(e.key==='+'||e.key==='=')targetRadius=Math.max(8.5,targetRadius-1);
    else if(e.key==='-')targetRadius=Math.min(19,targetRadius+1);else return;
    lastInteract=performance.now()};
  el.addEventListener('pointerdown',down,{passive:true});addEventListener('pointerup',up,{passive:true});
  el.addEventListener('pointermove',move,{passive:true});el.addEventListener('wheel',wheel,{passive:false});
  el.addEventListener('dblclick',dbl);el.addEventListener('keydown',keys);
  let visible=true;const vio=new IntersectionObserver(es=>{visible=es[0].isIntersecting},{rootMargin:'160px'});vio.observe(el);
  let raf,last=0,frames=0,fpsWindow=performance.now(),tAcc=0,lastNow=performance.now();
  const tick=()=>{raf=requestAnimationFrame(tick);const nowMs=performance.now();
    if(document.hidden||!visible||(isScrolling()&&!drag)){lastNow=nowMs;fpsWindow=nowMs;frames=0;return}
    tAcc+=Math.min(.05,(nowMs-lastNow)/1000);lastNow=nowMs;
    const t=reduced?0:tAcc;
    const dt=Math.min(.05,t-last||.016);last=t;
    frames++;const now=performance.now();
    if(now-fpsWindow>=2000){onFps?.(Math.round(frames*1000/(now-fpsWindow)));
      frames=0;fpsWindow=now}
    const lvl=simRef.current.level||0;
    if(lvl>lastLevel){sparkBurst(0,2.6,0,lvl>=4?0x4ade80:0xffd166);jumpT=0;lastLevel=lvl}
    if(!reduced&&now-lastInteract>7000)targetTheta+=dt*.07;
    radius+=(targetRadius-radius)*.07;
    theta+=(targetTheta-theta)*.06;const rr=radius+Math.sin(t*.32)*.35;
    camera.position.set(Math.sin(theta)*Math.sin(phi)*rr,Math.cos(phi)*rr+1.7,Math.cos(theta)*Math.sin(phi)*rr);
    camera.lookAt(0,1.35,0);
    animated.forEach(f=>f(t,dt));points.rotation.y=t*.022;
    accent.intensity=62+Math.sin(t*2.1)*11;
    for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.userData.life-=dt*1.15;
      p.position.addScaledVector(p.userData.v,dt);p.userData.v.y-=dt*4.5;
      p.scale.setScalar(Math.max(.01,p.userData.life));
      if(p.userData.life<=0){scene.remove(p);sparks.splice(i,1)}}
    if(composer)composer.render();else renderer.render(scene,camera)};tick();
  return()=>{cancelAnimationFrame(raf);ro.disconnect();vio.disconnect();
    el.removeEventListener('pointerdown',down);removeEventListener('pointerup',up);
    el.removeEventListener('pointermove',move);el.removeEventListener('wheel',wheel);
    el.removeEventListener('dblclick',dbl);el.removeEventListener('keydown',keys);
    composer?.dispose?.();renderer.dispose();el.innerHTML='';
    scene.traverse(o=>{o.geometry?.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())})};
 },[workshop,tier,reduced]);
 return <div className="relative h-[500px] max-md:h-[390px] overflow-hidden rounded-3xl border border-cyan-300/25 bg-[#0b0c0d]">
  <div ref={mount} tabIndex={0} role="application" aria-label="مشهد الورشة ثلاثي الأبعاد — اسحب للتدوير واستخدم الأسهم وعجلة الفأرة" className="absolute inset-0 cursor-grab active:cursor-grabbing [touch-action:pan-y] outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"/>
  <div className="absolute bottom-3 right-3 left-3 flex justify-between gap-2 text-xs pointer-events-none">
   <span className="glass px-3 py-2 rounded-full">{hint}</span>
   <span className="glass px-3 py-2 rounded-full text-cyan-200">{WORKSHOP_BY_ID[workshop]?.en} • Three.js • {tier}</span></div></div>
}
