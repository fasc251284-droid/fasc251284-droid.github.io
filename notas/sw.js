/* Caché propia de Notas JP2. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
<<<<<<< Updated upstream
const CACHE = "notas-jp2-2.6.3";
=======
const CACHE = "notas-jp2-2.7.0";
>>>>>>> Stashed changes
const BASICOS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k.startsWith("notas-jp2-") && k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
/* Primero la red (para recibir versiones nuevas) y sin señal, la caché. */
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    /* "no-cache": GitHub Pages deja la página 10 minutos en la caché del navegador;
       así cada apertura pregunta si hay versión nueva. */
    fetch(req, { cache: "no-cache" }).then((res) => { if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); } return res; })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
