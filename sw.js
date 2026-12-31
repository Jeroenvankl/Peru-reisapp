/* Zorgt dat de app (en de spiekbrief) ook zonder internet werkt.
   Met internet haalt hij altijd eerst de nieuwste versie op; zonder internet (of bij een trage verbinding) gebruikt hij de opgeslagen versie.
   Verhoog het versienummer als je bestanden toevoegt of hernoemt. */
const CACHE = "vamos-peru-v22";
const FILES = ["./", "index.html", "css/style.css", "js/data.js", "js/data-reis.js", "js/data-quiz.js", "js/data-spel.js", "js/data-samen.js", "js/data-woorden.js","js/data-wereld.js", "js/data-mysterie.js", "js/app.js", "icon.png", "icon-192.png", "apple-touch-icon.png", "manifest.webmanifest"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const same = new URL(req.url).origin === self.location.origin;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone()); return res; });
    if (!same) return hit || net.catch(() => hit); /* lettertypes: eerst uit de cache */
    /* eigen bestanden: eerst het netwerk, na 3 seconden of zonder verbinding de opgeslagen versie */
    const slow = new Promise(r => setTimeout(() => r(hit), 3000));
    try { const res = await Promise.race([net, hit ? slow : new Promise(() => {})]); return res || await net; }
    catch (err) { return hit || Response.error(); }
  }));
});
