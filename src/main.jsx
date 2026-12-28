import React from 'react';import {createRoot} from 'react-dom/client';import App from './App.jsx';import './index.css';import './lobby.css';import './cosmic.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
/* Fade out the vibrant loading splash once the app has mounted. */
requestAnimationFrame(()=>{const el=document.getElementById('warshty-loading');
 if(el){el.classList.add('done');setTimeout(()=>el.remove(),650)}});
