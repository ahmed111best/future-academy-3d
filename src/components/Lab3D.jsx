import {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
// Detailed realistic fallback workshop: PBR-ish materials, shadows, fog, hanging lights,
// reflective floor, workbenches, robot arm / EV car / server racks, clickable hotspots.
export default function Lab3D({workshop,onTask,performance=false,reduced=false}){
 const mount=useRef(null);const [hint,setHint]=useState('اسحب للتدوير • اضغط العناصر المضيئة لإنجاز المهام');
 useEffect(()=>{const el=mount.current;if(!el)return;
  let renderer;try{renderer=new THREE.WebGLRenderer({antialias:!performance,powerPreference:'high-performance'})}catch{setHint('WebGL غير متاح على هذا الجهاز');return}
  renderer.setPixelRatio(Math.min(devicePixelRatio,performance?1:1.8));renderer.shadowMap.enabled=!performance;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;el.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b1120);scene.fog=new THREE.FogExp2(0x0b1120,0.028);
  const camera=new THREE.PerspectiveCamera(48,1,0.1,100);let theta=0.6,phi=1.05,radius=13,targetTheta=theta;
  scene.add(new THREE.HemisphereLight(0x9fdfff,0x111827,1.1));
  const key=new THREE.DirectionalLight(0xffffff,2.4);key.position.set(6,10,4);key.castShadow=!performance;key.shadow.mapSize.set(1024,1024);scene.add(key);
  const neon=new THREE.PointLight(0x00f0ff,60,30);neon.position.set(-5,4,3);scene.add(neon);
  const warm=new THREE.PointLight(0xffb86b,35,25);warm.position.set(5,3,-4);scene.add(warm);
  const M=(c,r=.45,m=.55,e=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,emissive:e,emissiveIntensity:e?1.4:0});
  const box=(w,h,d,mat,x=0,y=0,z=0,parent=scene)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
  const cyl=(rt,rb,h,mat,x=0,y=0,z=0,parent=scene,seg=28)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
  // reflective floor + grid + back wall panels
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(34,24),new THREE.MeshStandardMaterial({color:0x101a2e,roughness:.18,metalness:.75}));
  floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const grid=new THREE.GridHelper(32,32,0x00f0ff,0x1e3a5f);grid.position.y=.02;grid.material.transparent=true;grid.material.opacity=.35;scene.add(grid);
  for(let i=-3;i<=3;i++)box(3.6,5.4,.18,M(0x13233f,.6,.3),i*3.8,2.7,-7.5);
  for(let i=-2;i<=2;i++){const lamp=cyl(.5,.7,.25,M(0x222222,.3,.8,0xffe2a8),i*4,5.6,-1);cyl(.03,.03,1.4,M(0x333333),i*4,6.4,-1)}
  // workbenches + tools
  const bench=(x,z)=>{box(3.2,.18,1.2,M(0x8a5a33,.7,.1),x,1.05,z);[[-1.4,-.45],[1.4,-.45],[-1.4,.45],[1.4,.45]].forEach(p=>box(.12,1,.12,M(0x334155,.4,.8),x+p[0],.5,z+p[1]));box(.7,.35,.5,M(0xdc2626,.5,.3),x-.8,1.32,z);box(.5,.12,.35,M(0x00f0ff,.3,.2,0x00f0ff),x+.7,1.2,z)};
  bench(-4.6,2.6);bench(4.6,2.6);bench(0,-5.6);
  const hotspots=[];const hotspot=(obj,idx)=>{obj.userData.task=idx;hotspots.push(obj);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.55,.035,10,40),M(0x00f0ff,.2,.1,0x00f0ff));ring.position.copy(obj.position);ring.rotation.x=Math.PI/2;scene.add(ring);obj.userData.ring=ring};
  const animated=[];
  if(workshop==='robotics'){
    cyl(1.1,1.3,.5,M(0x334155,.35,.85),0,.25,0);
    const base=new THREE.Group();base.position.y=.5;scene.add(base);
    const shoulder=box(.8,1.6,.8,M(0xf59e0b,.35,.6),0,.8,0,base);
    const arm1=new THREE.Group();arm1.position.set(0,1.6,0);base.add(arm1);
    box(2.6,.45,.45,M(0xfbbf24,.3,.65),1.2,0,0,arm1);cyl(.42,.42,.7,M(0x1f2937,.3,.9),0,0,0,arm1).rotation.x=Math.PI/2;
    const arm2=new THREE.Group();arm2.position.set(2.5,0,0);arm1.add(arm2);
    box(2,.35,.35,M(0xe5e7eb,.25,.8),.9,0,0,arm2);cyl(.34,.34,.6,M(0x111827,.3,.9),0,0,0,arm2).rotation.x=Math.PI/2;
    const grip=new THREE.Group();grip.position.set(1.9,-.3,0);arm2.add(grip);
    box(.18,.8,.12,M(0x00f0ff,.3,.5,0x00f0ff),-.18,-.3,0,grip);box(.18,.8,.12,M(0x00f0ff,.3,.5,0x00f0ff),.18,-.3,0,grip);
    const part=box(.65,.65,.65,M(0x22c55e,.4,.4),3.4,.35,1.6);hotspot(part,2);
    const sensor=cyl(.28,.28,.5,M(0x00f0ff,.2,.3,0x00f0ff),-3,1.5,-2);hotspot(sensor,1);
    const joint=cyl(.5,.5,.8,M(0xef4444,.35,.6),-2.6,.6,1.8);hotspot(joint,0);
    // conveyor
    box(6,.25,1.1,M(0x1f2937,.5,.7),0,.55,3.4);for(let i=-2;i<=2;i++)box(.7,.55,.7,M(i%2?0x38bdf8:0xf59e0b,.5,.3),i*1.25,1,3.4);
    animated.push(t=>{base.rotation.y=Math.sin(t*.6)*.7;arm1.rotation.z=.45+Math.sin(t*.9)*.28;arm2.rotation.z=-.8+Math.cos(t*.9)*.35;grip.rotation.y=t*1.2});
  }else if(workshop==='ev'){
    const car=new THREE.Group();scene.add(car);
    const body=box(5.6,.85,2.2,M(0x0ea5e9,.18,.85),0,.95,0,car);
    const cabin=box(2.7,.8,1.95,new THREE.MeshStandardMaterial({color:0x0b1120,roughness:.08,metalness:.9,transparent:true,opacity:.92}),-.2,1.7,0,car);
    box(5.7,.22,2.25,M(0x111827,.4,.8),0,.48,0,car);
    const wheels=[];[[-1.9,1.12],[1.9,1.12],[-1.9,-1.12],[1.9,-1.12]].forEach((p,i)=>{const w=cyl(.55,.55,.35,M(0x09090b,.85,.1),p[0],.55,p[1],car,36);w.rotation.x=Math.PI/2;
      const hub=cyl(.24,.24,.38,M(0xe5e7eb,.2,.95),p[0],.55,p[1],car,24);hub.rotation.x=Math.PI/2;wheels.push(w,hub);if(i===0)hotspot(w,1)});
    box(.25,.18,1.7,M(0xffffff,.2,.2,0xffffff),2.85,1.05,0,car);box(.2,.16,1.7,M(0xef4444,.2,.2,0xef4444),-2.85,1.05,0,car);
    const battery=box(3.4,.35,1.5,M(0x22c55e,.3,.5,0x16a34a),0,.25,2.4);hotspot(battery,0);
    const charger=box(.8,1.7,.6,M(0xe5e7eb,.35,.6),4.2,.85,-2.4);box(.55,.7,.08,M(0x00f0ff,.2,.2,0x00f0ff),4.2,1.25,-2.05);
    const plug=cyl(.22,.22,.7,M(0xf59e0b,.4,.5),3.2,.7,-1.6);plug.rotation.z=1.1;hotspot(plug,2);
    // cable curve
    const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(4.2,1.2,-2.1),new THREE.Vector3(3.6,.4,-1.2),new THREE.Vector3(2.8,.8,-.6)]);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve,24,.045,8),M(0x111827,.6,.3)));
    animated.push(t=>{car.position.y=Math.sin(t*1.4)*.035;wheels.forEach(w=>w.rotation.y=t*.8);battery.material.emissiveIntensity=1+Math.sin(t*3)*.6});
  }else{
    const racks=[];for(let i=-2;i<=2;i++){const r=box(1.5,3.6,1,M(0x111827,.35,.85),i*2,1.8,-3.2);racks.push(r);
      for(let j=0;j<6;j++){box(1.25,.32,.06,M(0x1f2937,.4,.7),i*2,.55+j*.52,-2.66);
        const led=box(.09,.09,.05,M(j%2?0x22c55e:0x00f0ff,.2,.1,j%2?0x22c55e:0x00f0ff),i*2-.45,.55+j*.52,-2.6);animated.push(t=>{led.material.emissiveIntensity=.6+Math.abs(Math.sin(t*3+i+j))*1.8})}}
    hotspot(racks[2],1);
    const cableMat=M(0xf59e0b,.5,.3);for(let i=-1;i<=1;i++){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(i*2,3.4,-2.7),new THREE.Vector3(i*2+.7,2,0),new THREE.Vector3(0,1.2,2.4)]);
      const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,32,.04,8),i===0?M(0x00f0ff,.3,.2,0x00f0ff):cableMat);scene.add(tube);if(i===0)hotspot(tube,0)}
    const screen=box(3.2,1.8,.12,M(0x020617,.15,.6,0x0ea5e9),0,2.2,2.8);hotspot(screen,2);
    for(let i=0;i<7;i++)box(2.6-(i%3)*.5,.09,.05,M(0x00f0ff,.2,.1,0x00f0ff),-.2,2.85-i*.22,2.72);
    const desk=box(4,.18,1.3,M(0x334155,.5,.7),0,1,3.2);
    animated.push(t=>{screen.material.emissiveIntensity=.8+Math.sin(t*2)*.35});
  }
  // particles data stream
  const N=performance?250:900,pos=new Float32Array(N*3);
  for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*26;pos[i*3+1]=Math.random()*7;pos[i*3+2]=(Math.random()-.5)*18}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const points=new THREE.Points(pg,new THREE.PointsMaterial({color:0x00f0ff,size:.045,transparent:true,opacity:.75}));scene.add(points);
  const resize=()=>{const w=el.clientWidth,h=el.clientHeight||480;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()};
  resize();const ro=new ResizeObserver(resize);ro.observe(el);
  let drag=false,lx=0,ly=0,mx=0;
  const down=e=>{drag=true;lx=e.clientX;ly=e.clientY};const up=()=>drag=false;
  const move=e=>{mx=(e.clientX/innerWidth-.5);if(!drag)return;targetTheta-=(e.clientX-lx)*.006;phi=THREE.MathUtils.clamp(phi-(e.clientY-ly)*.004,.55,1.35);lx=e.clientX;ly=e.clientY};
  el.addEventListener('pointerdown',down);addEventListener('pointerup',up);el.addEventListener('pointermove',move);
  const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();let downAt=0;
  const click=e=>{const r=renderer.domElement.getBoundingClientRect();mouse.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
    ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects(hotspots,false)[0];
    if(hit){onTask?.(hit.object.userData.task);setHint('أحسنت! تم إنجاز مهمة داخل الورشة ✅')}};
  renderer.domElement.addEventListener('click',click);
  const clock=new THREE.Clock();let raf;
  const tick=()=>{raf=requestAnimationFrame(tick);const t=reduced?0:clock.getElapsedTime();
    theta+=(targetTheta-theta)*.06;const rr=radius+Math.sin(t*.35)*.5;
    camera.position.set(Math.sin(theta)*Math.sin(phi)*rr,Math.cos(phi)*rr+1.6,Math.cos(theta)*Math.sin(phi)*rr);camera.lookAt(0,1.2,0);
    animated.forEach(f=>f(t));points.rotation.y=t*.025;neon.intensity=55+Math.sin(t*2.2)*10;
    hotspots.forEach((h,i)=>{if(h.userData.ring){h.userData.ring.scale.setScalar(1+Math.sin(t*3+i)*.14);h.userData.ring.rotation.z=t}});
    renderer.render(scene,camera)};tick();
  return()=>{cancelAnimationFrame(raf);ro.disconnect();el.removeEventListener('pointerdown',down);removeEventListener('pointerup',up);el.removeEventListener('pointermove',move);
    renderer.dispose();el.innerHTML='';scene.traverse(o=>{o.geometry?.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose())})};
 },[workshop,performance,reduced]);
 return <div className="relative h-[480px] max-md:h-[380px] overflow-hidden rounded-3xl border border-cyan-300/25 bg-[#0B1120]">
  <div ref={mount} className="absolute inset-0 cursor-grab active:cursor-grabbing touch-none"/>
  <div className="absolute bottom-3 right-3 left-3 flex justify-between gap-2 text-xs"><span className="glass px-3 py-2 rounded-full">{hint}</span><span className="glass px-3 py-2 rounded-full text-cyan-200">محاكاة 3D مدمجة</span></div></div>
}
