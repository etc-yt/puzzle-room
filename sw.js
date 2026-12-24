// 인터넷이 있으면 최신판, 없으면 저장해 둔 판으로 연다
const C='room-v1',F=['./','index.html','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('room-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const font=/fonts\.g(oogleapis|static)\.com/.test(e.request.url),keep=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r};
 e.respondWith(font?caches.match(e.request).then(m=>m||fetch(e.request).then(keep)):fetch(e.request).then(keep).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
