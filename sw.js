const C='daily-play-v14',V='daily-play-voice2';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin===location.origin&&/\/voice\/manifest\.json$/.test(u.pathname)){e.respondWith(caches.open(V).then(c=>c.match(e.request).then(r=>{const net=fetch(e.request,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(e.request,res.clone());return res});if(!r)return net;e.waitUntil(net.catch(()=>{}));return Promise.race([net.then(res=>res.ok?res:r,()=>r),new Promise(ok=>setTimeout(()=>ok(r),3500))])})));return}
 if(u.origin===location.origin&&/\/voice\/[^/]+\.mp3$/.test(u.pathname)){e.respondWith(caches.open(V).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}))));return}
 if(u.origin===location.origin){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));return}
 if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res})))}});
