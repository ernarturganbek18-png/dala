const C='dala-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* network first, cache when offline */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
