import React from 'react';import {createRoot} from 'react-dom/client';import App from './App.jsx';import './index.css';import './cosmic.css';import './scroll-perf.css';import './professional.css';import {initScrollPerf} from './lib/scrollPerf.js';
initScrollPerf();
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
/* Fade out the loading splash once the app has mounted. */
requestAnimationFrame(()=>{const el=document.getElementById('warshty-loading');
 if(el){const bar=el.querySelector('.wl-bar i'),pct=el.querySelector('.wl-pct');
  if(bar)bar.style.width='100%';if(pct)pct.textContent='100%'}
 if(el){el.classList.add('done');setTimeout(()=>el.remove(),650)}});

/* Cache hashed assets + engine files for repeat visits (never HTML/API/login). */
if('serviceWorker' in navigator)addEventListener('load',()=>{
 const register=()=>navigator.serviceWorker.register('sw.js').catch(()=>{});
 'requestIdleCallback' in window?requestIdleCallback(register,{timeout:4000}):setTimeout(register,1500)});
