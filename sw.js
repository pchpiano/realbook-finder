// Keeps the page usable offline. The page itself always comes from the network first, so updates show at once.
const C='rb-app-1',P='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(['./','manifest.webmanifest','icon.png','icon-192.png']);
 await Promise.allSettled(['pdf.min.js','pdf.worker.min.js'].map(f=>c.add(new Request(P+f,{mode:'cors'}))));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('rb-app-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
const net=(r,ms)=>new Promise((ok,no)=>{setTimeout(no,ms,new Error('slow'));fetch(r).then(ok,no)});
async function first(r,key,ms){const c=await caches.open(C);try{const a=await net(r,ms);if(a.ok)await c.put(key,a.clone());return a}catch(e){const m=await c.match(key);if(m)return m;return fetch(r)}}
async function kept(r){const c=await caches.open(C),m=await c.match(r.url);if(m)return m;const a=await fetch(r);if(a.ok||a.type==='opaque')await c.put(r.url,a.clone());return a}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){if(!u.href.startsWith(registration.scope))return;
  if(r.mode==='navigate')return e.respondWith(first(r,'./',5000));
  return e.respondWith(first(r,u.origin+u.pathname,5000))}
 if(r.url.startsWith(P)||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(kept(r))});
