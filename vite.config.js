import {defineConfig} from 'vite';
export default defineConfig({
  base:'./',
  build:{rollupOptions:{output:{manualChunks(id){
    if(id.includes('/node_modules/@firebase/auth/'))return 'firebase-auth';
    if(id.includes('/node_modules/@firebase/firestore/'))return 'firebase-firestore';
    if(id.includes('/node_modules/@firebase/app/'))return 'firebase-core';
    if(id.includes('/node_modules/@firebase/'))return 'firebase-shared';
    if(id.includes('/node_modules/firebase/'))return 'firebase-api';
  }}}}
});
