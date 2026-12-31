const key='starletters-v23'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./index.html','./style.css','./app.js','./cards.js','./me.svg','./him.svg','./post.svg','./icon.png','./icon.svg','./sky.webp','./app.webmanifest','./entry.js','./entry-config.js'].map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([caches.delete('starletters-v22'),caches.delete('starletters-v21'),caches.delete('starletters-v20'),caches.delete('starletters-v11'),caches.delete('letter-rates-2'),self.clients.claim()])))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return
 e.respondWith(fetch(r,new URL(r.url).pathname.endsWith('/entry-config.js')?{cache:'no-cache'}:undefined).then(async res=>{if(res.ok&&new URL(r.url).pathname.endsWith('/entry-config.js')){try{const c=await caches.open(key);await c.put(r,res.clone())}catch{}}return res}).catch(async()=>{
  const cache=await caches.open(key)
  return await cache.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true})||Response.error()
 }))
})
