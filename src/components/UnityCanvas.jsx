import {useEffect,useRef,useState} from 'react';
import Lab3D from './Lab3D.jsx';
import {bridgeMessage} from '../lib/logic.js';
// Unity WebGL integration: place export in public/unity-build/ (build.loader.js, build.data, build.framework.js, build.wasm).
// If absent, the built-in Three.js lab runs immediately. JS->Unity bridge uses SendMessage.
export default function UnityCanvas({workshop,onTask,performance,reduced,sim}){
 const canvasRef=useRef(null),wrapRef=useRef(null),unityRef=useRef(null);
 const [state,setState]=useState('checking'),[progress,setProgress]=useState(0);
 useEffect(()=>{let dead=false;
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
 },[]);
 useEffect(()=>{if(state==='unity'&&unityRef.current){const m=bridgeMessage(workshop);
   unityRef.current.SendMessage(m.gameObject,m.method,m.value)}},[workshop,state]);
 const fullscreen=()=>wrapRef.current?.requestFullscreen?.();
 if(state==='fallback')return <div ref={wrapRef}><Lab3D workshop={workshop} onTask={onTask} performance={performance} reduced={reduced} sim={sim}/>
   <button onClick={fullscreen} className="btn-ghost mt-3">⛶ ملء الشاشة</button></div>;
 return <div ref={wrapRef} className="relative h-[480px] max-md:h-[380px] rounded-3xl overflow-hidden border border-cyan-300/25 bg-black">
  <canvas ref={canvasRef} className="w-full h-full block"/>
  {state!=='unity'&&<div className="absolute inset-0 grid place-items-center bg-[#0B1120]/90">
    <div className="w-72 text-center"><div className="text-5xl mb-4 animate-pulse">⚙️</div>
    <p className="mb-3">جاري تحميل محرك Unity… {progress}%</p>
    <div className="h-3 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-cyan-300 transition-all" style={{width:progress+'%'}}/></div></div></div>}
  <button onClick={fullscreen} className="btn-ghost absolute bottom-3 left-3">⛶ ملء الشاشة</button></div>
}
