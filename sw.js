const C='kicuit-v72';
const PREFIX='kicuit-';
const FILES=['./','./index.html','./version.js','./famille.js','./kicuit.html','./js/garage.js','./js/corps.js','./js/ritual.js','./js/coop.js','./js/village.js','./js/ferme.js','./js/etal.js','./js/savant.js','./js/boites.js','./cube.html','./solver-worker.js','./vendor/cubejs/cube.js','./vendor/cubejs/solve.js','./manifest.webmanifest','./icon-180.png','./icon-512.png'];

self.addEventListener('install',e=>{
  e.waitUntil(
    caches.open(C).then(c=>Promise.all(
      FILES.map(u=>fetch(u,{cache:'reload'}).then(r=>r&&r.ok?c.put(u,r):null))
    ))
  );
  self.skipWaiting();
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(ks=>Promise.all(
      ks.filter(x=>x.startsWith(PREFIX)&&x!==C).map(x=>caches.delete(x))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  let url;
  try{url=new URL(e.request.url);}catch(_){return;}
  if(url.origin!==location.origin)return;
  e.respondWith((async()=>{
    const ctrl=typeof AbortController!=='undefined'?new AbortController():null;
    const tm=ctrl?setTimeout(()=>ctrl.abort(),4000):null;
    try{
      const r=await fetch(e.request,ctrl?{signal:ctrl.signal}:undefined);
      if(tm)clearTimeout(tm);
      if(r&&r.ok){
        const cp=r.clone();
        caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});
        return r;
      }
      const cached=await caches.match(e.request,{ignoreSearch:true});
      return cached||r;
    }catch(_){
      if(tm)clearTimeout(tm);
      const cached=await caches.match(e.request,{ignoreSearch:true});
      if(cached)return cached;
      throw _;
    }
  })());
});
