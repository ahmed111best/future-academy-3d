import {useEffect,useRef} from 'react';import * as THREE from 'three';
import {tierSettings} from '../lib/quality.js';import {isScrolling} from '../lib/scrollPerf.js';
/* Neutral backdrop: faint sprites, two star layers, gears, torus knot.
   Tier-aware counts; pauses when the tab is hidden. */
export default function Background3D({performance:perfLegacy=false,reduced=false,quality}){
 const ref=useRef(null);const tier=quality||(perfLegacy?'low':'high');
 useEffect(()=>{const el=ref.current;if(!el)return;const Q=tierSettings(tier);
  let r;try{r=new THREE.WebGLRenderer({antialias:Q.antialias,alpha:true})}catch{return}
  r.setPixelRatio(Math.min(devicePixelRatio,Math.min(Q.pixelRatio,1.6)));
  r.toneMapping=THREE.ACESFilmicToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;
  el.appendChild(r.domElement);
  const s=new THREE.Scene();s.fog=new THREE.FogExp2(0x08090a,.032);
  const c=new THREE.PerspectiveCamera(55,1,.1,120);c.position.z=14;
  s.add(new THREE.HemisphereLight(0xc9ccd1,0x0f1011,1.5));
  const l=new THREE.PointLight(0x5e6ad2,110,46);l.position.set(5,4,6);s.add(l);
  const l2=new THREE.PointLight(0x62666d,80,42);l2.position.set(-7,-3,4);s.add(l2);
  const glowTex=(()=>{const cv=document.createElement('canvas');cv.width=cv.height=128;
   const g=cv.getContext('2d');const gr=g.createRadialGradient(64,64,2,64,64,64);
   gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.4)');
   gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
   return new THREE.CanvasTexture(cv)})();
  [[0x26272b,11,5,-18,26],[0x1f2022,-12,6,-16,24],[0x191a1b,0,-8,-20,30],[0x26272b,-6,-5,-14,18]]
   .forEach(([col,x,y,z,sc])=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,
     color:col,transparent:true,opacity:.18,depthWrite:false}));
     sp.position.set(x,y,z);sp.scale.set(sc,sc*.66,1);s.add(sp)});
  const mat=new THREE.MeshPhysicalMaterial({color:0x26272b,roughness:.22,metalness:.88,
   emissive:0x5e6ad2,emissiveIntensity:.08,clearcoat:.5});
  const gears=[];for(let i=0;i<Q.gears;i++){const g=new THREE.Group();
   g.add(new THREE.Mesh(new THREE.TorusGeometry(1,.22,12,40),mat));
   for(let j=0;j<8;j++){const t=new THREE.Mesh(new THREE.BoxGeometry(.32,.55,.35),mat);
    const a=j/8*Math.PI*2;t.position.set(Math.cos(a)*1.15,Math.sin(a)*1.15,0);t.rotation.z=a;g.add(t)}
   g.position.set((Math.random()-.5)*22,(Math.random()-.5)*11,-4-Math.random()*7);
   g.rotation.set(Math.random(),Math.random(),0);s.add(g);gears.push(g)}
  const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.7,.42,tier==='low'?80:180,20),
   new THREE.MeshPhysicalMaterial({color:0x2a2c33,roughness:.14,metalness:.9,clearcoat:.8,
    emissive:0x5e6ad2,emissiveIntensity:.1}));
  knot.position.set(-6.5,1.8,-3);s.add(knot);
  const starLayer=(n,size,color,op)=>{const p=new Float32Array(n*3);
   for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*36;p[i*3+1]=(Math.random()-.5)*20;p[i*3+2]=-Math.random()*18}
   const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(p,3));
   const pts=new THREE.Points(pg,new THREE.PointsMaterial({color,size,map:glowTex,transparent:true,
    opacity:op,depthWrite:false,blending:THREE.AdditiveBlending}));s.add(pts);return pts};
  const stars1=starLayer(Q.bgParticles,.07,0x8a8f98,.5);
  const stars2=starLayer(Math.round(Q.bgParticles*.4),.15,0x62666d,.4);
  let mx=0,my=0,scroll=0;
  const mm=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};
  const sc=()=>scroll=scrollY;
  addEventListener('pointermove',mm,{passive:true});addEventListener('scroll',sc,{passive:true});
  const resize=()=>{r.setSize(innerWidth,innerHeight);c.aspect=innerWidth/innerHeight;
   c.updateProjectionMatrix()};resize();addEventListener('resize',resize,{passive:true});
  let raf,tAcc=0,lastNow=performance.now();
  const tick=()=>{raf=requestAnimationFrame(tick);const nowMs=performance.now();
   if(document.hidden||isScrolling()){lastNow=nowMs;return}
   tAcc+=Math.min(.05,(nowMs-lastNow)/1000);lastNow=nowMs;
   const t=reduced?0:tAcc;
   gears.forEach((g,i)=>{g.rotation.z=t*(i%2?.25:-.2);g.position.y+=Math.sin(t+i)*.0015});
   knot.rotation.x=t*.25;knot.rotation.y=t*.35;
   stars1.rotation.y=t*.016;stars2.rotation.y=t*.03;
   l.intensity=52+Math.sin(t*1.6)*10;l2.intensity=30+Math.cos(t*1.3)*8;
   c.position.x=mx*2.2;c.position.y=-my*1.4-scroll*.0012;c.lookAt(0,0,-3);r.render(s,c)};
  tick();
  return()=>{cancelAnimationFrame(raf);removeEventListener('pointermove',mm);
   removeEventListener('scroll',sc);removeEventListener('resize',resize);r.dispose();el.innerHTML='';
   s.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose()})};
 },[tier,reduced]);
 return <div ref={ref} aria-hidden className="fixed inset-0 -z-10 opacity-40"/>}
