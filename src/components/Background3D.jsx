import {useEffect,useRef} from 'react';import * as THREE from 'three';
export default function Background3D({performance=false,reduced=false}){const ref=useRef(null);
useEffect(()=>{const el=ref.current;let r;try{r=new THREE.WebGLRenderer({antialias:!performance,alpha:true})}catch{return}
r.setPixelRatio(Math.min(devicePixelRatio,performance?1:1.6));el.appendChild(r.domElement);
const s=new THREE.Scene();s.fog=new THREE.FogExp2(0x0b1120,.045);
const c=new THREE.PerspectiveCamera(55,1,.1,100);c.position.z=14;
s.add(new THREE.HemisphereLight(0x9fdfff,0x0b1120,1.4));const l=new THREE.PointLight(0x00f0ff,90,40);l.position.set(5,4,6);s.add(l);
const mat=new THREE.MeshStandardMaterial({color:0x164e63,roughness:.25,metalness:.85,emissive:0x00f0ff,emissiveIntensity:.18});
const gears=[];for(let i=0;i<(performance?5:9);i++){const g=new THREE.Group();
 const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.22,12,36),mat);g.add(ring);
 for(let j=0;j<8;j++){const t=new THREE.Mesh(new THREE.BoxGeometry(.32,.55,.35),mat);const a=j/8*Math.PI*2;t.position.set(Math.cos(a)*1.15,Math.sin(a)*1.15,0);t.rotation.z=a;g.add(t)}
 g.position.set((Math.random()-.5)*20,(Math.random()-.5)*10,-4-Math.random()*7);g.rotation.set(Math.random(),Math.random(),0);s.add(g);gears.push(g)}
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.7,.42,performance?80:160,18),new THREE.MeshStandardMaterial({color:0x0e7490,roughness:.15,metalness:.9,emissive:0x00f0ff,emissiveIntensity:.25}));
knot.position.set(-6,1.5,-3);s.add(knot);
const N=performance?350:1200,p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=(Math.random()-.5)*30;p[i*3+1]=(Math.random()-.5)*16;p[i*3+2]=-Math.random()*14}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(p,3));
const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0x67e8f9,size:.05,transparent:true,opacity:.8}));s.add(pts);
let mx=0,my=0,scroll=0;const mm=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};const sc=()=>scroll=scrollY;
addEventListener('pointermove',mm);addEventListener('scroll',sc,{passive:true});
const resize=()=>{r.setSize(innerWidth,innerHeight);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix()};resize();addEventListener('resize',resize);
const clock=new THREE.Clock();let raf;const tick=()=>{raf=requestAnimationFrame(tick);const t=reduced?0:clock.getElapsedTime();
 gears.forEach((g,i)=>{g.rotation.z=t*(i%2?.25:-.2);g.position.y+=Math.sin(t+i)*.0015});knot.rotation.x=t*.25;knot.rotation.y=t*.35;pts.rotation.y=t*.02;
 c.position.x=mx*2.2;c.position.y=-my*1.4-scroll*.0012;c.lookAt(0,0,-3);r.render(s,c)};tick();
return()=>{cancelAnimationFrame(raf);removeEventListener('pointermove',mm);removeEventListener('scroll',sc);removeEventListener('resize',resize);r.dispose();el.innerHTML=''}},[performance,reduced]);
return <div ref={ref} aria-hidden className="fixed inset-0 -z-10 opacity-80"/>}
