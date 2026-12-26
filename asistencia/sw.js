/* Caché propia de Asistencia JP2. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
const CACHE = "asistencia-jp2-1.3.1";
const BASICOS = ["./", "./index.html", "./manifest.json", "./escudo.png", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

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
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* Librerías de PDF, Word y cuenta: llevan la versión en el nombre, así que primero la copia guardada */
  if (/\/lib\/[^/]+\.js$/.test(url.pathname)) {
    e.respondWith(caches.open("jp2-lib").then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  /* La app: primero la red, para recibir versiones nuevas. Si la señal es mala y no responde en 3 segundos, se abre la copia guardada. */
  const viva = fetch(req, { cache: "no-cache" }).then((res) => { if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); } return res; });
  e.waitUntil(viva.catch(() => {}));
  e.respondWith((async () => {
    const guardada = await caches.match(req) || (req.mode === "navigate" ? await caches.match("./index.html") : undefined);
    if (!guardada) return viva;
    return Promise.race([viva.then((r) => r.ok ? r : guardada, () => guardada), new Promise((ok) => setTimeout(() => ok(guardada), 3000))]);
  })());
});
