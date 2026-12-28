// Keeps a copy of the app on the phone so it still opens with no signal. Always tries the newest version first.
const C='meals-app-v1',KEEP=/^https:\/\/(cdn\.jsdelivr\.net\/npm\/@supabase|fonts\.googleapis\.com|fonts\.gstatic\.com)/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),home=self.registration.scope;if(r.method!=='GET')return;
 if(KEEP.test(r.url)){e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
 if(!r.url.startsWith(home))return;
 const key=r.mode==='navigate'?home:u.origin+u.pathname;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);const net=fetch(r.mode==='navigate'?home:r,{cache:'no-cache'}).then(n=>{if(n.ok)c.put(key,n.clone());return n});if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),4000))]).then(x=>x.ok?x:old)})())});
