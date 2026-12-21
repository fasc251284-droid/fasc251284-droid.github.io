/* Caché propia de Horarios. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
const CACHE = "horarios-jp2-2.3.3";
const CACHE_LIB = "horarios-jp2-lib-1";
const BASICOS = ["./", "./index.html", "./manifest.json", "./archivo.woff2", "./escudo.png", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const EXTERNOS = ["cdn.jsdelivr.net"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  let antigua = false;
  e.waitUntil(caches.keys().then((ks) => {
    antigua = ks.some((k) => /^horarios-jp2-(1\.|2\.0\.[01]$)/.test(k));
    return Promise.all(ks.filter((k) => k.startsWith("horarios-jp2-") && k !== CACHE && k !== CACHE_LIB).map((k) => caches.delete(k)));
  }).then(() => self.clients.claim())
    /* Las versiones antiguas no se recargaban solas al actualizar */
    .then(() => antigua ? self.clients.matchAll({ type: "window" }).then((cs) => { cs.forEach((c) => c.navigate(c.url).catch(() => {})); }) : null));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* Librerías de PDF y Excel: primero la caché */
  if (EXTERNOS.some((d) => url.hostname.endsWith(d))) {
    e.respondWith(caches.open(CACHE_LIB).then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;

  /* La app: primero la red (para recibir versiones nuevas) y sin señal, la caché */
  e.respondWith(
    fetch(req.url, { cache: "no-cache" }).then((res) => { if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); } return res; })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
