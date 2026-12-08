/* Caché propia de la Pizarra. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
const CACHE = "pizarra-ff-1.1.0";
const CACHE_LIB = "pizarra-ff-lib-1";
const BASICOS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const EXTERNOS = ["cdn.jsdelivr.net"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k.startsWith("pizarra-ff-") && k !== CACHE && k !== CACHE_LIB).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  /* Librería de PDF: primero la caché */
  if (EXTERNOS.some((d) => url.hostname.endsWith(d))) {
    e.respondWith(caches.open(CACHE_LIB).then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin || !url.pathname.includes("/pizarra/")) return;
  /* La app: primero la red (para recibir versiones nuevas) y sin señal, la caché */
  e.respondWith(
    fetch(req).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(req, cp)); } return res; })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
