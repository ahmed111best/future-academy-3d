import {useEffect,useRef,useState,lazy,Suspense} from 'react';
const Lab3D=lazy(()=>import('./Lab3D.jsx'));
import {bridgeMessage} from '../lib/logic.js';
// Unity WebGL integration: place export in public/unity-build/ (build.loader.js, build.data, build.framework.js, build.wasm).
// If absent, the built-in Three.js lab runs immediately. JS->Unity bridge uses SendMessage.
export default function UnityCanvas({workshop,onTask,performance:perfLegacy,reduced,sim,quality,onFps}){
 const [engine,setEngine]=useState('three');
 const canvasRef=useRef(null),wrapRef=useRef(null),unityRef=useRef(null);
 const [state,setState]=useState('checking'),[progress,setProgress]=useState(0);
 useEffect(()=>{if(engine!=='unity')return;let dead=false;
  fetch('unity-build/build.loader.js',{method:'HEAD'}).then(async res=>{
   if(dead)return; if(!res.ok){setState('fallback');return}
   setState('loading');
   const script=document.createElement('script');script.src='unity-build/build.loader.js';
   script.onload=async()=>{try{
     const inst=await window.createUnityInstance(canvasRef.current,{
       dataUrl:'unity-build/build.data',frameworkUrl:'unity-build/build.framework.js',codeUrl:'unity-build/build.wasm',
       streamingAssetsUrl:'unity-build/StreamingAssets',companyName:'Warshty',productName:'WarshtyWorkshops',productVersion:'1.0'},
       p=>setProgress(Math.round(p*100)));
     if(dead){inst.Quit?.();return} unityRef.current=inst;setState('unity');
     const m=bridgeMessage(workshop);inst.SendMessage(m.gameObject,m.method,m.value);
   }catch{setState('fallback')}};
   script.onerror=()=>setState('fallback');document.body.appendChild(script);
  }).catch(()=>!dead&&setState('fallback'));
  return()=>{dead=true;unityRef.current?.Quit?.()};
 },[engine]);
 useEffect(()=>{if(state==='unity'&&unityRef.current){const m=bridgeMessage(workshop);
   unityRef.current.SendMessage(m.gameObject,m.method,m.value)}},[workshop,state]);
 const fullscreen=()=>wrapRef.current?.requestFullscreen?.();
 if(engine==='three'||state==='fallback')return <div ref={wrapRef} className="relative">
   <Suspense fallback={<div className="skeleton-panel" style={{minHeight:'480px'}} role="status"><span className="skeleton-shimmer"/><b>جارٍ تجهيز المختبر ثلاثي الأبعاد…</b></div>}><Lab3D workshop={workshop} onTask={onTask} performance={perfLegacy} reduced={reduced} sim={sim} quality={quality} onFps={onFps}/></Suspense>
   <div className="absolute top-3 left-3 z-20 flex gap-1.5">
    <button onClick={fullscreen} className="btn-ghost !py-1.5 !px-2.5 !text-xs backdrop-blur-xl bg-slate-900/60">⛶ ملء الشاشة</button>
    <button onClick={()=>{setState('checking');setEngine('unity')}}
     className="btn-ghost !py-1.5 !px-2.5 !text-xs backdrop-blur-xl bg-slate-900/60"
     title="تشغيل نسخة محرك Unity WebGL بدل مختبر Three.js">محرك Unity</button>
   </div></div>;
 return <div ref={wrapRef} className="relative h-[480px] max-md:h-[380px] rounded-3xl overflow-hidden border border-cyan-300/25 bg-black">
  <canvas ref={canvasRef} className="w-full h-full block"/>
  {state!=='unity'&&<div className="absolute inset-0 grid place-items-center bg-[#0b0c0d]/90">
    <div className="w-72 text-center"><div className="text-5xl mb-4 animate-pulse">⚙️</div>
    <p className="mb-3">جاري تحميل محرك Unity… {progress}%</p>
    <div className="h-3 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-cyan-300 transition-all" style={{width:progress+'%'}}/></div></div></div>}
  <div className="absolute top-3 left-3 z-20 flex gap-1.5">
   <button onClick={fullscreen} className="btn-ghost !py-1.5 !px-2.5 !text-xs">⛶ ملء الشاشة</button>
   <button onClick={()=>setEngine('three')} className="btn-ghost !py-1.5 !px-2.5 !text-xs"
    title="العودة إلى مختبر Three.js">مختبر Three.js</button></div></div>
}
