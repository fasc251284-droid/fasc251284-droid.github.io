/* Caché propia de Fichas. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
<<<<<<< Updated upstream
const CACHE = "fichas-jp2-3.79.0";
const BASICOS = ["./", "./index.html", "./manifest.json", "./tema.css?v=3.79.0", "./nunito.woff2", "./figtree.woff2", "./escudo.png", "./caligrafia.js?v=3.79.0", "./omr.js?v=3.79.0", "./simcemat.js?v=3.79.0", "./modelos.js?v=3.79.0", "./real.js?v=3.79.0", "./imagenes.js?v=3.79.0", "./precisas.js?v=3.79.0", "./fotos.js?v=3.79.0", "./lecturas.js?v=3.79.0", "./actos.js?v=3.79.0", "./aula.js?v=3.79.0", "./ejemplos.js?v=3.79.0", "./mantener.js?v=3.79.0", "./accesible.js?v=3.79.0", "./arreglos.js?v=3.79.0", "./comprobar.js?v=3.79.0", "./diagnostico.js?v=3.79.0", "./analisis.js?v=3.79.0", "./redaccion.js?v=3.79.0", "./criterios.js?v=3.79.0", "./sinimagen.js?v=3.79.0", "./banco.js?v=3.79.0", "./bancos/cn.txt?v=3.79.0", "./bancos/hi.txt?v=3.79.0", "./bancos/le.txt?v=3.79.0", "./bancos/in.txt?v=3.79.0", "./bancos/ef.txt?v=3.79.0", "./bancos/mu.txt?v=3.79.0", "./bancos/ar.txt?v=3.79.0", "./bancos/te.txt?v=3.79.0", "./bancos/or.txt?v=3.79.0", "./variedad.js?v=3.79.0", "./anual.js?v=3.79.0", "./tarjetas.js?v=3.79.0", "./registro.js?v=3.79.0", "./formativa.js?v=3.79.0", "./ayuda.js?v=3.79.0", "./informe.js?v=3.79.0", "./laminas.js?v=3.79.0", "./clases.js?v=3.79.0", "./escenas.js?v=3.79.0", "./pauta.js?v=3.79.0", "./jszip.min.js?v=3.79.0", "./act60.json?v=3.79.0", "./dibujos60.js?v=3.79.0", "./plantillas/planificacion-mensual.docx?v=3.79.0", "./letra-ligada.ttf", "./fuentes/planilla-regular.ttf", "./fuentes/planilla-bold.ttf", "./letra-imprenta.ttf", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
=======
const CACHE = "fichas-jp2-3.78.0";
const BASICOS = ["./", "./index.html", "./manifest.json", "./tema.css?v=3.78.0", "./nunito.woff2", "./figtree.woff2", "./escudo.png", "./caligrafia.js?v=3.78.0", "./omr.js?v=3.78.0", "./simcemat.js?v=3.78.0", "./modelos.js?v=3.78.0", "./real.js?v=3.78.0", "./imagenes.js?v=3.78.0", "./precisas.js?v=3.78.0", "./fotos.js?v=3.78.0", "./lecturas.js?v=3.78.0", "./actos.js?v=3.78.0", "./aula.js?v=3.78.0", "./ejemplos.js?v=3.78.0", "./mantener.js?v=3.78.0", "./accesible.js?v=3.78.0", "./arreglos.js?v=3.78.0", "./comprobar.js?v=3.78.0", "./diagnostico.js?v=3.78.0", "./analisis.js?v=3.78.0", "./redaccion.js?v=3.78.0", "./criterios.js?v=3.78.0", "./sinimagen.js?v=3.78.0", "./banco.js?v=3.78.0", "./bancos/cn.txt?v=3.78.0", "./bancos/hi.txt?v=3.78.0", "./bancos/le.txt?v=3.78.0", "./bancos/in.txt?v=3.78.0", "./bancos/ef.txt?v=3.78.0", "./bancos/mu.txt?v=3.78.0", "./bancos/ar.txt?v=3.78.0", "./bancos/te.txt?v=3.78.0", "./bancos/or.txt?v=3.78.0", "./variedad.js?v=3.78.0", "./anual.js?v=3.78.0", "./tarjetas.js?v=3.78.0", "./registro.js?v=3.78.0", "./formativa.js?v=3.78.0", "./ayuda.js?v=3.78.0", "./informe.js?v=3.78.0", "./laminas.js?v=3.78.0", "./clases.js?v=3.78.0", "./escenas.js?v=3.78.0", "./pauta.js?v=3.78.0", "./jszip.min.js?v=3.78.0", "./act60.json?v=3.78.0", "./dibujos60.js?v=3.78.0", "./plantillas/planificacion-mensual.docx?v=3.78.0", "./letra-ligada.ttf", "./fuentes/planilla-regular.ttf", "./fuentes/planilla-bold.ttf", "./letra-imprenta.ttf", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
>>>>>>> Stashed changes

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASICOS.map((u) => new Request(u, {cache: "reload"})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k.startsWith("fichas-jp2-") && k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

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

  /* Ilustraciones 3D: nunca cambian, se guardan una vez para todas las versiones */
  if (/\/3d\/[^/]+\.webp$/.test(url.pathname)) {
    e.respondWith(caches.open("jp2-lib").then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }

  /* Imágenes y letras no cambian dentro de una versión: primero la caché, así aparecen al tiro aunque la señal sea mala */
  if (/\.(png|woff2|ttf)$/.test(url.pathname)) {
    e.respondWith(caches.open(CACHE).then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }

  /* Revisión de versión: siempre directa y sin guardar copias */
  if (/\/version\.json$/.test(url.pathname) || /\/index\.html$/.test(url.pathname) && url.searchParams.has("v")) return;

  /* Archivos marcados con la versión (estilos, currículo): no cambian, primero la caché */
  const red = () => fetch(req, {cache: "no-cache"}).then((res) => { if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); } return res; });
  if (url.searchParams.get("v") && CACHE.endsWith(url.searchParams.get("v"))) {
    e.respondWith(caches.open(CACHE).then((c) => c.match(req)).then((r) => r || red()));
    return;
  }

  /* La app: primero la red para recibir versiones nuevas. Si la señal es mala y no responde en 3 segundos, se abre la copia guardada */
  const viva = red(); e.waitUntil(viva.catch(() => {}));
  e.respondWith((async () => {
    const guardada = await caches.open(CACHE).then((c) => c.match(req, {ignoreSearch: req.mode === "navigate"})) || (req.mode === "navigate" ? await caches.match("./index.html") : undefined);
    if (!guardada) return viva;
    return Promise.race([viva.then((r) => r.ok ? r : guardada, () => guardada), new Promise((ok) => setTimeout(() => ok(guardada), 3000))]);
  })());
});
