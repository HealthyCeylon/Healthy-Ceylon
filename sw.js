// Healthy Ceylon service worker: network-first, so every device picks up a new
// version automatically when online; falls back to the saved copy when offline.
const V='hc-2026-12-20-1';
const FILES=['./','./index.html','./manifest.webmanifest','./logo.png','./jszip.min.js','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  if(new URL(req.url).origin!==location.origin)return;
  const net=fetch(req,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(req,cp))}return r});
  const wait=new Promise((_,rej)=>setTimeout(rej,4000));
  e.respondWith(Promise.race([net,wait]).catch(()=>caches.match(req,{ignoreSearch:true}).then(m=>m||caches.match('./index.html')).then(m=>m||net)));
});
