/* Fotos HEIC del iPhone en el computador.
   Antes de que la app reciba las fotos elegidas, las HEIC se pasan a JPG aquí mismo, en el equipo.
   Sirve para todos los botones de foto de la página; las demás imágenes pasan sin tocarse. */
(() => {
  const AQUI = document.currentScript ? document.currentScript.src : location.href, LADO = 4096;
  const esIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.platform || "") && navigator.maxTouchPoints > 1);
  const esHeic = (f) => /^image\/(heic|heif)/i.test(f.type) || /\.(heic|heif|hif)$/i.test(f.name);
  const pideFoto = (i) => i instanceof HTMLInputElement && i.type === "file" && /image\//.test(i.accept);

  /* El selector del computador muestra las HEIC. En el iPhone no se toca: ahí el teléfono ya entrega JPG */
  const permitir = (i) => { if (!esIOS && !/Android/.test(navigator.userAgent) && pideFoto(i) && !/\.heic/i.test(i.accept)) i.accept += ",.heic,.heif"; };

  let caja = null;
  const aviso = (t, mal) => {
    if (!t) { if (caja) caja.remove(); caja = null; return; }
    if (!caja) { caja = document.createElement("div"); caja.setAttribute("role", "status");
      caja.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(16,34,47,.45)"; document.body.appendChild(caja); }
    caja.innerHTML = '<div style="max-width:340px;background:#fff;color:#10222f;border-radius:18px;padding:20px 24px;font-size:17px;font-weight:700;line-height:1.35;text-align:center;box-shadow:0 10px 34px rgba(0,0,0,.25)"></div>';
    caja.firstChild.textContent = t; caja.onclick = mal ? () => aviso("") : null;
    if (mal) { const c = caja; setTimeout(() => { if (caja === c) aviso(""); }, 7000); }
  };

  let lib = null;
  const cargarLib = () => lib || (lib = new Promise((ok, no) => { if (window.HeicTo) return ok();
    const s = document.createElement("script"); s.src = new URL("heic-to-1.6.7.js", AQUI).href; s.onload = () => ok(); s.onerror = () => { s.remove(); lib = null; no(new Error("red")); }; document.head.appendChild(s); }));

  const aJpg = (img, w, h) => new Promise((ok, no) => { const k = Math.min(1, LADO / Math.max(w, h)), c = document.createElement("canvas");
    c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    c.toBlob((b) => { c.width = c.height = 1; b ? ok(b) : no(new Error("foto")); }, "image/jpeg", .93); });

  /* Safari las abre solo; Chrome y Edge necesitan la librería */
  const nativa = (f) => new Promise((ok) => { const u = URL.createObjectURL(f), i = new Image(), fin = (v) => { URL.revokeObjectURL(u); ok(v); };
    i.onload = () => aJpg(i, i.naturalWidth, i.naturalHeight).then(fin, () => fin(null)); i.onerror = () => fin(null); i.src = u; });

  const convertir = async (f) => {
    let b = await nativa(f);
    if (!b) { await cargarLib(); const m = await window.HeicTo({ blob: f, type: "bitmap" }); b = await aJpg(m, m.width, m.height); m.close && m.close(); }
    return new File([b], f.name.replace(/\.(heic|heif|hif)$/i, "") + ".jpg", { type: "image/jpeg", lastModified: f.lastModified });
  };

  const listas = new WeakSet();
  const alElegir = async (e) => {
    const i = e.target; if (!pideFoto(i) || !i.files || listas.has(e)) return;
    const F = Array.from(i.files); if (!F.some(esHeic)) return;
    e.stopImmediatePropagation();
    const n = F.filter(esHeic).length, R = []; let k = 0, mal = 0, red = false;
    for (const f of F) {
      if (!esHeic(f)) { R.push(f); continue; }
      k++; aviso(n > 1 ? `Preparando foto ${k} de ${n}…` : "Preparando la foto…");
      try { R.push(await convertir(f)); } catch (err) { mal++; if (err && err.message === "red") { red = true; break; } }
    }
    if (red) { i.value = ""; aviso("Para abrir fotos del iPhone (HEIC) por primera vez necesitas internet. Conéctate e inténtalo de nuevo.", true); return; }
    aviso("");
    if (!R.length) { i.value = ""; aviso(n > 1 ? "Estas fotos HEIC no se pudieron abrir. Prueba con otras." : "Esta foto HEIC no se pudo abrir. Prueba con otra.", true); return; }
    const d = new DataTransfer(); R.forEach((f) => d.items.add(f)); i.files = d.files;
    const ev = new Event("change", { bubbles: true }); listas.add(ev); i.dispatchEvent(ev);
    if (mal) aviso(mal === 1 ? "Una foto HEIC no se pudo abrir y quedó afuera." : `${mal} fotos HEIC no se pudieron abrir y quedaron afuera.`, true);
  };
  document.addEventListener("change", alElegir, true);
  document.addEventListener("click", (e) => { const i = e.target; if (pideFoto(i)) permitir(i); }, true);

  /* Botones que crean el selector al momento, fuera de la página */
  const clic = HTMLInputElement.prototype.click, puestos = new WeakSet();
  HTMLInputElement.prototype.click = function () {
    if (pideFoto(this)) { permitir(this); if (!this.isConnected && !puestos.has(this)) { puestos.add(this); this.addEventListener("change", alElegir, true); } }
    return clic.apply(this, arguments);
  };
})();
