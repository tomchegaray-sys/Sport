const C='sport-v4';
const F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','audio/s1.mp3','audio/s2.mp3','audio/s3.mp3','audio/s4.mp3','audio/s5.mp3','audio/s6.mp3','audio/s7.mp3','audio/s8.mp3','audio/s9.mp3','audio/s10.mp3','audio/s11.mp3','audio/s12.mp3','audio/s13.mp3','audio/s14.mp3','audio/s15.mp3','audio/s16.mp3','audio/s17.mp3','audio/s18.mp3','audio/s19.mp3','audio/s20.mp3','audio/fin.mp3','audio/silence.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
