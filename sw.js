/* Garde l'appli ouverte même sans connexion. Les données du carnet ne passent jamais par ici. */
const C='mon-accueil-1',F=['./','manifest.webmanifest','logos/LEHUB-nounou_icone_app_clair.svg','logos/icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const garde=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
  if(u.origin===location.origin)e.respondWith(fetch(e.request).then(garde).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?caches.match('./'):Response.error())));
  else if(/^fonts\.(googleapis|gstatic)\.com$|^cdnjs\.cloudflare\.com$|^cdn\.jsdelivr\.net$/.test(u.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(garde)))});
