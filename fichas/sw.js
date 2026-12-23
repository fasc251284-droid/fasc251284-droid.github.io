/* Caché propia de Fichas. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
const CACHE = "fichas-jp2-2.60.0";
const CACHE_LIB = "fichas-jp2-lib-1";
const BASICOS = ["./", "./index.html", "./manifest.json", "./tema.css?v=2.60.0", "./nunito.woff2", "./escudo.png", "./caligrafia.js?v=2.60.0", "./letra-ligada.ttf", "./letra-imprenta.ttf", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const EXTERNOS = ["cdn.jsdelivr.net"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k.startsWith("fichas-jp2-") && k !== CACHE && k !== CACHE_LIB).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* Librerías de PDF y Word: primero la caché */
  if (EXTERNOS.some((d) => url.hostname.endsWith(d))) {
    e.respondWith(caches.open(CACHE_LIB).then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;

  /* Imágenes y letras no cambian dentro de una versión: primero la caché, así aparecen al tiro aunque la señal sea mala */
  if (/\.(png|woff2|ttf)$/.test(url.pathname)) {
    e.respondWith(caches.open(CACHE).then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }

  /* La app: primero la red (para recibir versiones nuevas) y sin señal, la caché */
  e.respondWith(
    fetch(req, {cache: "no-store"}).then((res) => { if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone())); return res; })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});
