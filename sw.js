/* 한 번 연 뒤에는 저장해 둔 화면으로 바로 연다. 새 버전은 뒤에서 받아 두었다가 다음에 연다 */
const V='date-b26796f8d5ba',B=new URL('./',location).pathname,F=["", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "scenes.js", "places.json", "gaz.json", "geo.json", "courses.json"].map(x=>B+x);
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('date-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){if(r.mode==='navigate'){if(u.pathname===B||u.pathname===B+'index.html')e.respondWith(caches.match(B,{cacheName:V}).then(x=>x||fetch(r)));return}if(F.includes(u.pathname))e.respondWith(caches.match(u.pathname,{cacheName:V}).then(x=>x||fetch(r)));return}
 if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname))e.respondWith(caches.open('font').then(c=>c.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok||y.type==='opaque')c.put(r,y.clone());return y}))))});
