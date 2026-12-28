import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import tailwindcss from '@tailwindcss/vite';
export default defineConfig({plugins:[react(),tailwindcss()],base:'./',
 build:{target:'es2020',cssCodeSplit:true,modulePreload:{polyfill:false},chunkSizeWarningLimit:900,
  rollupOptions:{output:{manualChunks(id){
   if(id.includes('node_modules/three'))return 'three';
   if(id.includes('node_modules/react'))return 'react';
  }}}},
 server:{proxy:{'/api':'http://localhost:3000'}}});
