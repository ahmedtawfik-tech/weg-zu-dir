const CACHE='wzd-sections-20261219-0035-audio-code';
const PRE=["a2.js","b1.js","daily-data.js","data.js","drills.js","drill-deepen.js","ex-data.js","fonts/noto-kufi-400.woff2","fonts/noto-kufi.woff2","fonts/noto-naskh-400.ttf","fonts/noto-naskh-700.ttf","gate.js","grammar-deep.js","grammar-deep-12.js","grammar-deep-17.js","grammar-view.js","icons/apple-touch-icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","lesson-info.js","lesson-order.js","lessons10.js","lessons11.js","lessons12.js","lessons13.js","lessons14.js","lessons3.js","lessons4.js","lessons5.js","lessons6.js","lessons7.js","lessons8.js","lessons9.js","liebe-data.js","listen3.js","manifest.webmanifest","netzwerk-data.js","netzwerk-grammar.js","grammatik-aktiv-data.js","grammatik-aktiv-grammar.js","adjektiv-deklination-patch.js","new.css","new.js","newwords.js","newwords10.js","newwords11.js","newwords12.js","newwords13.js","newwords2.js","newwords3.js","newwords4.js","newwords5.js","newwords6.js","newwords7.js","newwords8.js","newwords9.js","nicos-data.js","oral-data.js","series.js","series2.js","skills.js","verbforms-data.js","verbaudit.js","vokab.js","wordfix.js","wordaudit.js","writing-data.js","writing.js","plan-data.js","alltag-data.js","engine.js","bank-data.js","ga35-data.js","ga35-local.js","ga35.js","horen-data-2.js","horen-data-3.js","horen-data-4.js","horen-data.js","horen.js","lesen-data.js","lesen.js","sprech-a1-data.js","sprech-a1.js","sprech-a2-data.js","sprech-exam-a1.js","sprech-exam-a2.js","sprech-exam-b1.js","write-a1.js","write-a2.js"]
  .filter(f=>!/\.(mp3|pdf)$/.test(f));
const REVALIDATE=new Set(['','index.html','new.js','new.css']);
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await Promise.all(PRE.map(u=>{
    const request=REVALIDATE.has(u)?new Request(u,{cache:'reload'}):u;
    return c.add(request).catch(()=>null);
  }));
  self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys(),olds=keys.filter(x=>x!==CACHE),c=await caches.open(CACHE),base=new URL(self.registration.scope);
  await Promise.all(olds.map(async x=>{
    const o=await caches.open(x),qs=await o.keys();
    await Promise.all(qs.filter(q=>{
      const u=new URL(q.url),rel=u.pathname.startsWith(base.pathname)?u.pathname.slice(base.pathname.length):null;
      return /\.(mp3|pdf)$/i.test(u.pathname)||(u.origin===base.origin&&rel!==null&&REVALIDATE.has(rel));
    }).map(async q=>{
      const r=await o.match(q);
      if(r&&!await c.match(q,{ignoreSearch:true}))await c.put(q,r);
    }));
  }));
  await Promise.all(olds.map(x=>caches.delete(x)));
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),base=new URL(self.registration.scope);
  const rel=u.pathname.startsWith(base.pathname)?u.pathname.slice(base.pathname.length):null;
  const networkFirst=u.origin===base.origin&&rel!==null&&REVALIDATE.has(rel);
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    if(networkFirst){
      try{
        const r=await fetch(e.request,{cache:'no-cache'});
        if(r&&r.status===200)await c.put(e.request,r.clone());
        return r;
      }catch(x){
        const h=await c.match(e.request,{ignoreSearch:true});
        if(h)return h;
        if(rel===''){
          const index=await c.match(new URL('index.html',base).href);
          if(index)return index;
        }
        return new Response('',{status:504});
      }
    }
    const h=await c.match(e.request,{ignoreSearch:true});
    if(h)return h;
    try{
      const r=await fetch(e.request);
      if(r&&r.status===200&&u.origin===location.origin&&!/\.(mp4|webm|m4v)$/i.test(u.pathname))c.put(e.request,r.clone());
      return r;
    }catch(x){return new Response('',{status:504})}
  })());
});
