import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import {VitePWA} from 'vite-plugin-pwa';
export default defineConfig({plugins:[react(),VitePWA({strategies:'injectManifest',srcDir:'src',filename:'sw.js',registerType:'autoUpdate',
manifest:{name:'Ember',short_name:'Ember',description:'Adults-only games for two',display:'standalone',background_color:'#2a0a1f',theme_color:'#2a0a1f',
icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]}})]});
