/* Caché propia de Asistencia JP2. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
const CACHE = "asistencia-jp2-1.0.0";
const BASICOS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k.startsWith("asistencia-jp2-") && k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
/* Primero la red (para recibir versiones nuevas) y sin señal, la caché. */
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then((res) => { if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); } return res; })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
