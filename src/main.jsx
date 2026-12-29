import React from 'react';import {createRoot} from 'react-dom/client';import App from './App.jsx';
import './index.css';import './professional.css';import './cad.css';
import {initScrollPerf} from './lib/scrollPerf.js';
initScrollPerf();
/* Black-screen guard: splash is removed ONLY after React has actually
   painted content into #root. If boot fails, a visible recovery panel
   replaces the splash instead of leaving a silent black page. */
function dismissSplash(){
 const el=document.getElementById('warshty-loading');if(!el)return;
 const bar=el.querySelector('.wl-bar i'),pct=el.querySelector('.wl-pct');
 if(bar)bar.style.width='100%';if(pct)pct.textContent='100%';
 el.classList.add('done');setTimeout(()=>el.remove(),450);}
function bootFailed(err){
 console.error('Warshty boot error:',err);
 const el=document.getElementById('warshty-loading');
 const en=document.documentElement.lang==='en';
 if(el){el.classList.remove('done');el.innerHTML=
  '<span class="wl-mark" aria-hidden="true">W</span>'+
  '<h1>Warshty <span>ورشتي</span></h1>'+
  '<p class="wl-tip">'+(en?'The workshop failed to load. Check your connection, then reload.':
   'تعذّر تحميل الورشة. تحقق من الاتصال ثم أعد تحميل الصفحة.')+'</p>'+
  '<button type="button" onclick="location.reload()" style="padding:10px 22px;border-radius:8px;'+
  'border:1px solid rgba(255,255,255,.16);background:#5e6ad2;color:#fff;font:inherit;'+
  'font-weight:600;cursor:pointer">'+(en?'Reload':'إعادة التحميل')+'</button>';}}
addEventListener('error',e=>{if(!document.getElementById('root')?.childElementCount)bootFailed(e.error||e.message)});
try{
 createRoot(document.getElementById('root')).render(
  <React.StrictMode><App/></React.StrictMode>);
 let tries=0;
 const check=()=>{const rootEl=document.getElementById('root');
  if(rootEl&&rootEl.childElementCount>0&&rootEl.innerText.trim().length>0){dismissSplash();return}
  if(++tries>40){bootFailed(new Error('root stayed empty'));return}
  setTimeout(check,250)};
 requestAnimationFrame(check);
}catch(err){bootFailed(err)}
/* Cache hashed assets + engine files for repeat visits (never HTML/API/login).
   Versioned cache name in sw.js purges stale chunks after each deploy. */
if('serviceWorker' in navigator)addEventListener('load',()=>{
 const register=()=>navigator.serviceWorker.register('sw.js').catch(()=>{});
 'requestIdleCallback' in window?requestIdleCallback(register,{timeout:4000}):setTimeout(register,1500)});
