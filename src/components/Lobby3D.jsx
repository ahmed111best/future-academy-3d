import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {tierSettings} from '../lib/quality.js';import {isScrolling} from '../lib/scrollPerf.js';
/* Real-time 3D lobby: floating island, crystals, monoliths, animated trainee.
   Transparent canvas over the CSS cosmic sky; SVG scene stays as fallback. */
export default function Lobby3D({quality='high',reduced=false,onReady}){
 const mount=useRef(null);const [failed,setFailed]=useState(false);
 useEffect(()=>{const el=mount.current;if(!el)return;
  const Q=tierSettings(quality);
  let renderer;try{renderer=new THREE.WebGLRenderer({antialias:Q.antialias,alpha:true,
    powerPreference:'high-performance'})}catch{setFailed(true);return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,Q.pixelRatio));
  renderer.shadowMap.enabled=Q.shadow>0;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
  renderer.outputColorSpace=THREE.SRGBColorSpace;el.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x08090a,.02);
  try{const pmrem=new THREE.PMREMGenerator(renderer);
   scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;
   scene.environmentIntensity=Q.envIntensity;pmrem.dispose()}catch{}
  const camera=new THREE.PerspectiveCamera(42,1,.1,120);camera.position.set(0,3.4,15.5);
  scene.add(new THREE.HemisphereLight(0xd0d3d8,0x08090a,1.25));
  const key=new THREE.DirectionalLight(0xffffff,2.6);key.position.set(6,10,6);
  key.castShadow=Q.shadow>0;if(Q.shadow)key.shadow.mapSize.set(Math.min(Q.shadow,1024),Math.min(Q.shadow,1024));
  key.shadow.bias=-.0004;scene.add(key);
  const pink=new THREE.PointLight(0x8a8f98,36,40);pink.position.set(-7,4,4);scene.add(pink);
  const cyan=new THREE.PointLight(0x5e6ad2,44,40);cyan.position.set(7,3,5);scene.add(cyan);
  const M=(c,r=.45,m=.5,e=0)=>new THREE.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,
    emissive:e,emissiveIntensity:e?1.4:0,clearcoat:m>.6?.5:.15,envMapIntensity:.9});
  const add=(geo,mat,x=0,y=0,z=0,parent=scene)=>{const o=new THREE.Mesh(geo,mat);
    o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
  const island=new THREE.Group();scene.add(island);
  // rock underside: noise-displaced cone
  const rockGeo=new THREE.ConeGeometry(4.6,4.6,42,7);
  const pos=rockGeo.attributes.position;
  for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const n=1+Math.sin(Math.atan2(z,x)*5+y*1.7)*.13+Math.sin(y*4.2)*.05;
    pos.setX(i,x*n);pos.setZ(i,z*n)}
  rockGeo.computeVertexNormals();
  const rock=add(rockGeo,M(0x44403c,.92,.08),0,-2.15,0,island);rock.rotation.x=Math.PI;
  const grass=add(new THREE.CylinderGeometry(4.65,4.35,.55,42),
    M(0x2e3134,.85,.02),0,.18,0,island);
  const rim=add(new THREE.TorusGeometry(4.62,.09,12,64),M(0x5e6ad2,.3,.4,0x5e6ad2),0,.44,0,island);
  rim.rotation.x=Math.PI/2;
  // crystals
  const crystals=[];
  [[-3.4,0x62666d,1.9,-1.2],[3.5,0x3a3f52,2.3,-1],[-2.6,0x8a8f98,1.2,1.6],[2.7,0x5e6ad2,1.35,1.7]]
   .forEach(([x,c,h,z])=>{const g=new THREE.Group();g.position.set(x,.45,z);island.add(g);
    const main=add(new THREE.OctahedronGeometry(.52),M(c,.08,.15,c),0,h*.42,0,g);
    main.scale.set(.72,h, .72);main.material.iridescence=.8;
    const side=add(new THREE.OctahedronGeometry(.34),M(c,.1,.15,c),.42,h*.24,.15,g);
    side.scale.set(.7,h*.62,.7);side.rotation.z=-.28;crystals.push(g)});
  // monoliths with glowing runes
  [-4.9,4.9].forEach((x,i)=>{const mono=add(new THREE.BoxGeometry(.85,4.6,.7),
      M(0x1b2438,.5,.65),x,1.7,-2.2);mono.rotation.z=i?-.07:.07;
    add(new THREE.BoxGeometry(.09,3,.05),M(0x8a8f98,.25,.3,0x8a8f98),x,1.8,-1.82);
    const ring=add(new THREE.TorusGeometry(.34,.045,10,32),M(0xc9ccd1,.25,.3,0xc9ccd1),x,2.6,-1.8);
    crystals.push(ring)});
  // trainee hero
  const hero=new THREE.Group();hero.position.set(0,.45,.4);island.add(hero);
  const suit=M(0x334155,.45,.7),armor=M(0x94a3b8,.28,.9);
  add(new THREE.CylinderGeometry(.3,.36,1.05,20),suit,-.24,.55,0,hero);
  add(new THREE.CylinderGeometry(.3,.36,1.05,20),suit,.24,.55,0,hero);
  add(new THREE.BoxGeometry(.44,.2,.66),M(0x0f172a,.5,.5),-.24,.1,.08,hero);
  add(new THREE.BoxGeometry(.44,.2,.66),M(0x0f172a,.5,.5),.24,.1,.08,hero);
  const torso=add(new THREE.CylinderGeometry(.56,.66,1.1,24),armor,0,1.65,0,hero);torso.scale.z=.8;
  const core=add(new THREE.SphereGeometry(.19,24,18),M(0xc9ccd1,.12,.2,0x5e6ad2),0,1.9,.46,hero);
  const armL=new THREE.Group();armL.position.set(-.66,2.08,0);hero.add(armL);
  add(new THREE.CylinderGeometry(.17,.15,1,16),armor,0,-.48,0,armL);
  add(new THREE.SphereGeometry(.18,18,14),suit,0,-1.02,0,armL);
  const armR=new THREE.Group();armR.position.set(.66,2.08,0);hero.add(armR);
  add(new THREE.CylinderGeometry(.17,.15,1,16),armor,0,-.48,0,armR);
  add(new THREE.SphereGeometry(.18,18,14),suit,0,-1.02,0,armR);
  add(new THREE.SphereGeometry(.27,20,16),armor,-.66,2.14,0,hero);
  add(new THREE.SphereGeometry(.27,20,16),armor,.66,2.14,0,hero);
  const helmet=add(new THREE.SphereGeometry(.5,32,24),armor,0,2.78,0,hero);
  const visor=add(new THREE.BoxGeometry(.62,.2,.1),new THREE.MeshPhysicalMaterial({color:0x191a1b,
    roughness:.06,metalness:.4,clearcoat:1,emissive:0x5e6ad2,emissiveIntensity:.55}),0,2.76,.43,hero);
  add(new THREE.BoxGeometry(.09,.34,.09),M(0x5e6ad2,.3,.4,0x5e6ad2),0,3.32,0,hero);
  // orbiting rings + particles + soft shadow blob
  const orbit=new THREE.Group();orbit.position.y=.1;scene.add(orbit);
  const or1=add(new THREE.TorusGeometry(5.6,.035,10,90),M(0x62666d,.25,.3,0x62666d),0,0,0,orbit);
  or1.rotation.x=Math.PI/2.25;or1.castShadow=false;
  const or2=add(new THREE.TorusGeometry(6.3,.028,10,90),M(0x3a3f52,.25,.3,0x3a3f52),0,.3,0,orbit);
  or2.rotation.x=Math.PI/1.85;or2.castShadow=false;
  const N=Math.round(Q.particles*.8),p=new Float32Array(N*3);
  for(let i=0;i<N;i++){const a=Math.random()*Math.PI*2,r=4+Math.random()*8;
    p[i*3]=Math.cos(a)*r;p[i*3+1]=-2.5+Math.random()*8;p[i*3+2]=Math.sin(a)*r*.7-2}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(p,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd0d3d8,size:.07,transparent:true,
    opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));scene.add(pts);
  let mx=0,my=0;const mm=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};
  addEventListener('pointermove',mm,{passive:true});
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight||420;renderer.setSize(w,h);
    camera.aspect=w/h;camera.updateProjectionMatrix()};
  resize();const ro=new ResizeObserver(resize);ro.observe(el);
  onReady?.();
  let visible=true;const vio=new IntersectionObserver(es=>{visible=es[0].isIntersecting},{rootMargin:'160px'});vio.observe(el);
  let raf,tAcc=0,lastNow=performance.now();
  const tick=()=>{raf=requestAnimationFrame(tick);const nowMs=performance.now();
    if(document.hidden||!visible||isScrolling()){lastNow=nowMs;return}
    tAcc+=Math.min(.05,(nowMs-lastNow)/1000);lastNow=nowMs;
    const t=reduced?1.2:tAcc;
    island.position.y=Math.sin(t*1.05)*.24;island.rotation.y=Math.sin(t*.32)*.14;
    hero.position.y=.45+Math.abs(Math.sin(t*2.1))*.09;
    armR.rotation.z=-2.5+Math.sin(t*5)*.45;armL.rotation.z=.3+Math.sin(t*2.1)*.12;
    core.material.emissiveIntensity=1.8+Math.sin(t*4.2)*.9;
    visor.material.emissiveIntensity=.85+Math.sin(t*3)*.3;
    crystals.forEach((c,i)=>{c.rotation.y=t*(.4+i*.07)});
    orbit.rotation.y=t*.22;pts.rotation.y=t*.03;
    pink.intensity=82+Math.sin(t*1.8)*18;cyan.intensity=74+Math.cos(t*1.5)*16;
    camera.position.x=mx*2.4;camera.position.y=3.4-my*1.5;camera.lookAt(0,1.15,0);
    renderer.render(scene,camera)};tick();
  return()=>{cancelAnimationFrame(raf);ro.disconnect();vio.disconnect();removeEventListener('pointermove',mm);
    renderer.dispose();el.innerHTML='';
    scene.traverse(o=>{o.geometry?.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())})};
 },[quality,reduced]);
 if(failed)return null;
 return <div ref={mount} className="lobby-3d" aria-hidden="true"/>;
}
