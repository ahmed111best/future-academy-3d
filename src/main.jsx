import React from 'react';import {createRoot} from 'react-dom/client';import App from './App.jsx';import './index.css';import './lobby.css';import './cosmic.css';import './warp.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
/* Fade out the vibrant loading splash once the app has mounted. */
requestAnimationFrame(()=>{const el=document.getElementById('warshty-loading');
 if(el){const bar=el.querySelector('.wl-bar i'),pct=el.querySelector('.wl-pct');
  if(bar)bar.style.width='100%';if(pct)pct.textContent='100%'}
 if(el){el.classList.add('done');setTimeout(()=>el.remove(),650)}});
