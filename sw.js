// réseau d'abord : les mises à jour arrivent ; cache si hors ligne
const CACHE='memory-v1';
const FICHIERS=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copie=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copie))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
