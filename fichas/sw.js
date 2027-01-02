/* Caché propia de Fichas. Solo borra sus propias versiones viejas,
   para no tocar las cachés de las otras apps del mismo dominio. */
const CACHE = "fichas-jp2-4.15.1";
const BASICOS = ["./", "./index.html", "./manifest.json", "./tema.css?v=4.15.1", "./nunito.woff2", "./figtree.woff2", "./escudo.png", "./caligrafia.js?v=4.15.1", "./omr.js?v=4.15.1", "./simcemat.js?v=4.15.1", "./modelos.js?v=4.15.1", "./modelos2.js?v=4.15.1", "./modelos3.js?v=4.15.1", "./real.js?v=4.15.1", "./imagenes.js?v=4.15.1", "./precisas.js?v=4.15.1", "./fotos.js?v=4.15.1", "./lecturas.js?v=4.15.1", "./actos.js?v=4.15.1", "./aula.js?v=4.15.1", "./ejemplos.js?v=4.15.1", "./mantener.js?v=4.15.1", "./accesible.js?v=4.15.1", "./arreglos.js?v=4.15.1", "./comprobar.js?v=4.15.1", "./diagnostico.js?v=4.15.1", "./analisis.js?v=4.15.1", "./guiafoto.js?v=4.15.1", "./redaccion.js?v=4.15.1", "./criterios.js?v=4.15.1", "./sinimagen.js?v=4.15.1", "./simcecn.js?v=4.15.1", "./banco.js?v=4.15.1", "./bancos/cn.txt?v=4.15.1", "./bancos/hi.txt?v=4.15.1", "./bancos/le.txt?v=4.15.1", "./bancos/in.txt?v=4.15.1", "./bancos/ef.txt?v=4.15.1", "./bancos/mu.txt?v=4.15.1", "./bancos/ar.txt?v=4.15.1", "./bancos/te.txt?v=4.15.1", "./bancos/or.txt?v=4.15.1", "./variedad.js?v=4.15.1", "./letra.js?v=4.15.1", "./fuentes/nunito-regular.ttf", "./fuentes/nunito-bold.ttf", "./fuentes/nunito-italica.ttf", "./fuentes/nunito-italica-bold.ttf", "./color.js?v=4.15.1", "./anual.js?v=4.15.1", "./tarjetas.js?v=4.15.1", "./registro.js?v=4.15.1", "./manana.js?v=4.15.1", "./semana.js?v=4.15.1", "./cobertura.js?v=4.15.1", "./cuenta.js?v=4.15.1", "./profesores.js?v=4.15.1", "./formativa.js?v=4.15.1", "./ayuda.js?v=4.15.1", "./orden.js?v=4.15.1", "./trabajos.js?v=4.15.1", "./informe.js?v=4.15.1", "./laminas.js?v=4.15.1", "./clases.js?v=4.15.1", "./escenas.js?v=4.15.1", "./pauta.js?v=4.15.1", "./jszip.min.js?v=4.15.1", "./act60.json?v=4.15.1", "./dibujos60.js?v=4.15.1", "./plantillas/planificacion-mensual.docx?v=4.15.1", "./letra-ligada.ttf", "./fuentes/planilla-regular.ttf", "./fuentes/planilla-bold.ttf", "./letra-imprenta.ttf", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];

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
