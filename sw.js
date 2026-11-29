/* Service worker d'Aleph : lecture hors ligne. Version d68b8e6aa9 */
const V='aleph-d68b8e6aa9';
const CORE=["./", "index.html", "config.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "css/style.css", "js/actu.js", "js/app.js", "js/mod-astro.js", "js/mod-chimie.js", "js/mod-maths.js", "js/mod-quantique.js", "js/mod-relat.js", "js/schemas-astro.js", "js/schemas-chimie.js", "js/schemas-maths.js", "js/schemas-p1.js", "js/schemas-p23.js", "js/schemas-p4.js", "js/schemas-p5.js", "js/schemas-p6.js", "js/schemas-relat.js", "js/schemas.js", "js/sims-astro.js", "js/sims-chimie.js", "js/sims-maths.js", "js/sims-p1.js", "js/sims-p23.js", "js/sims-p4.js", "js/sims-p5.js", "js/sims-p6.js", "js/sims-relat.js", "js/sims.js", "js/sync.js"];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('aleph-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(u.hostname.endsWith('supabase.co')) return; /* jamais en cache : données de compte */
  const same=u.origin===self.location.origin;
  const fresh=r.mode==='navigate'||(same&&(/\/$|index\.html$|config\.js$|\.js$|\.css$/.test(u.pathname)));
  if(fresh){ /* réseau d'abord, pour recevoir les nouveaux chapitres et l'actualité ; cache si hors ligne */
    e.respondWith(fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(V).then(c=>c.put(r.mode==='navigate'?'index.html':r,cp)); } return res; })
      .catch(()=>caches.match(r.mode==='navigate'?'index.html':r).then(m=>m||caches.match('./'))));
    return;
  }
  if(same||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){ /* cache d'abord : polices et icônes */
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{ if(res.ok||res.type==='opaque'){ const cp=res.clone(); caches.open(V).then(c=>c.put(r,cp)); } return res; })));
  }
});
