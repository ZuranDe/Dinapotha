const F=['./','index.html','tr.js','xlsx.js','bg.png','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('diary').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open('diary').then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
