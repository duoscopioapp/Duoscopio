// Internet primeiro: quem abre com conexão sempre recebe a versão publicada. O cache só serve de reserva.
const NOME='duo-b46c8eb288';
const ARQUIVOS=['./','index.html','manifest.json','icon-192.png','icon-512.png','maskable-512.png','favicon-48.png','apple-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NOME).then(c=>c.addAll(ARQUIVOS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(n=>n.startsWith('duo-')&&n!==NOME).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
const guardar=(req,res)=>{if(res.ok){const copia=res.clone();caches.open(NOME).then(c=>c.put(req,copia))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===self.location.origin)e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>guardar(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(c=>c||caches.match('index.html'))));
 else if(u.href.startsWith('https://www.gstatic.com/firebasejs/'))e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>guardar(r,res))));
});
