/* Preguntas que piden mirar una imagen que no está.
   1) Se rescata la imagen que la IA mandó en un lugar o con un nombre equivocado.
   2) Al crear, la pregunta que igual quedó sin imagen se cambia por otra o se quita.
   3) En lo ya creado se avisa, y el profesor la elimina o la cambia. */
const REGLA_IMG = `- Nunca pidas mirar algo que no entregas. «Observa», «según la imagen», «la infografía», «el gráfico», «el mapa», «la foto» o «el dibujo» se usan solo si ese dibujo va en "fig": en una sección "texto" antes de la pregunta o en el mismo ítem de "seleccion". En las demás secciones "fig" no funciona. Un texto sin "fig" se llama «el texto». Antes de entregar, revisa cada pregunta y cambia las que no cumplan.`;

/* ---------- 1. Rescate ---------- */
const ALIAS_FIG = {infografias:"infografia", imagen:"fotografia", foto:"fotografia", fotografias:"fotografia", fotos:"galeria", imagenes:"galeria", barra:"barras", grafico:"barras", graficobarras:"barras", graficodebarras:"barras", barrasdobles:"barras", linea:"lineas", graficodelineas:"lineas", graficolineal:"lineas", torta:"circular", graficocircular:"circular", pastel:"circular", historieta:"comic", vinetas:"comic", tiracomica:"comic", dibujo:"escena", ilustracion:"escena", lineadetiempo:"tiempo", cronologia:"tiempo", cadenaalimentaria:"cadena", cadenatrofica:"cadena", tramaalimentaria:"trofica", tramatrofica:"trofica", redtrofica:"trofica", ciclodevida:"ciclo", experimento:"compara", comparacion:"compara", poster:"afiche", cartel:"afiche", instrucciones:"receta", instructivo:"receta", cuadro:"tabla"};
function reparaFig(d){
  if(!d) return null; if(typeof d === "string"){ const t = d.trim(); if(/^\{/.test(t)) try{ return reparaFig(JSON.parse(t)); }catch(e){} d = t.length > 2 && t.length < 90 ? {dib:"fotografia", q:t, es:t} : null; if(!d) return null; }
  if(Array.isArray(d)) return reparaFig(d[0]); if(typeof d !== "object") return null; if(figSVG(d)) return d;
  const k0 = String(d.dib || d.tipo || d.type || d.forma || "").normalize("NFD").replace(/[^a-zA-Z]/g, "").toLowerCase(), z = Object.assign({}, d, {dib:k0 === "lamina" && !d.k && !d.l ? "escena" : ALIAS_FIG[k0] || k0}), num = (v)=> Array.isArray(v) ? v.map(x=>{ const n = typeof x === "string" ? parseFloat(x.replace(/\.(?=\d{3}\b)/g, "").replace(",", ".")) : x; return isFinite(n) ? n : x; }) : v;
  const lista = (v)=> Array.isArray(v) ? v : v && typeof v === "object" ? Object.values(v) : typeof v === "string" ? v.split(/\n+/) : v;
  if(d.titulo && !z.t) z.t = d.titulo; ["b","i","m","p","c","h","d","v","n","f"].forEach(k=>{ if(z[k] && !Array.isArray(z[k]) && ["infografia","escena","cadena","ciclo","tiempo","receta","afiche","comic","galeria","trofica","tabla","barras","lineas","circular"].includes(z.dib) && typeof z[k] === "object") z[k] = lista(z[k]); });
  if(["barras","lineas","circular","pictograma","puntos"].includes(z.dib)){ z.v = num(z.v); if(z.v2) z.v2 = num(z.v2); }
  if(["escena","cadena","ciclo"].includes(z.dib) && Array.isArray(z.i)) z.i = z.i.map(x=> x && typeof x === "object" && !Array.isArray(x) ? [x.e || x.emoji || "⭐", x.n || x.nombre || x.t || ""] : x);
  if(figSVG(z)) return z;
  /* demasiado larga para una hoja: se acorta desde el final hasta que quepa */
  const kl = {infografia:"b", comic:"v", receta:"p", escena:"i", tiempo:"h"}[z.dib]; if(kl && Array.isArray(z[kl])) for(let n = z[kl].length - 1; n >= 2; n--){ const w = Object.assign({}, z, {[kl]:z[kl].slice(0, n)}); if(figSVG(w)) return w; }
  const es = String(d.es || d.descripcion || d.desc || "").trim(), q = String(d.q || es).trim(); if(q){ const w = {dib:"fotografia", q:q.slice(0, 120), es:(es || q).slice(0, 90), e:typeof d.e === "string" ? d.e : "", t:z.t || ""}; if(figSVG(w)) return w; }
  return null; }
/* Si el dibujo no se puede armar pero trae información, se conserva como texto */
function textoDeFig(d){ const L = [], ver = (v, k)=>{ if(typeof v === "string"){ const t = v.trim(); if(/[a-záéíóúñ]{3}/i.test(t) && !["dib","tipo","q","es","e","foto","u"].includes(k)) L.push(t); } else if(Array.isArray(v)) v.forEach(x=> ver(x, k)); else if(v && typeof v === "object") Object.entries(v).forEach(([a, x])=> a !== "foto" && ver(x, a)); }; ver(d, ""); const t = L.join("\n"); return t.length > 60 ? t : ""; }
function rescataSec(s){ if(!s || typeof s !== "object") return s; const o = Object.assign({}, s), b = o.fig || (typeof o.imagen === "object" ? o.imagen : null) || o.figura; delete o.imagen; delete o.figura;
  if(b){ const f = reparaFig(b); if(f) o.fig = f; else { delete o.fig; const c = typeof o.contenido === "string" ? o.contenido.trim() : o.contenido || o.texto || o.parrafos; if(!c && !(o.items||o.pares||o.preguntas||[]).length){ const t = textoDeFig(b); if(t){ o.contenido = t; o.tipo = "texto"; } } } }
  ["items","preguntas"].forEach(k=>{ if(Array.isArray(o[k])) o[k] = o[k].map(it=>{ if(!it || typeof it !== "object" || !it.fig) return it; const f = reparaFig(it.fig), n = Object.assign({}, it); if(f) n.fig = f; else delete n.fig; return n; }); }); return o; }
/* Solo los textos y la selección múltiple muestran imágenes: en las demás partes, la imagen pasa a un recuadro justo antes */
function conImagenAntes(s){ const r = rescataSec(s), n = normSec(r); if(!n) return []; if(n.tipo === "texto") return [n]; const F = [], V = new Set(), pon = (f)=>{ const k = JSON.stringify(f); if(f && !V.has(k)){ V.add(k); F.push(f); } };
  if(r.fig && figSVG(r.fig)) pon(r.fig); if(n.tipo !== "seleccion") (n.items||[]).forEach(it=>{ if(it && it.fig){ pon(it.fig); delete it.fig; } });
  const m = (String(n.titulo).match(/^\W*(?:\d+\W*)?(inicio|desarrollo|cierre)/i) || [])[1], pre = m ? m[0].toUpperCase() + m.slice(1).toLowerCase() + ": " : "";
  return F.map(f=> normSec({tipo:"texto", titulo:pre + (f.t || "Observa"), consigna:"Observa con atención. Con esto responderás lo que sigue.", fig:f})).filter(Boolean).concat(n); }

/* ---------- 2. Detección ---------- */
const llanoI = (t)=> String(t||"").replace(/\*\*|[«»"“”¿¡]/g, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
const NOM_IMG = {info:"infografias?", afi:"afiches?|poster(?:es)?|carteles|cartel", com:"historietas?|comics?|vinetas?|tiras? comicas?", graf:"graficos?|pictogramas?", mapa:"mapas?|planisferios?", img:"imagen(?:es)?|fotos?|fotografias?|dibujos?|ilustracion(?:es)?|laminas?|figuras?|esquemas?|diagramas?"};
const RE_IMG = Object.entries(NOM_IMG).map(([k, n])=>{ const N = `(?:${n})\\b(?! (?:conceptual|mental|literari|retoric|poetic|corporal|personal|public|human|geometric|animad|propi|que (?:hiciste|dibujaste|creaste|elaboraste|hicieron|crearon)))`, art = "(?:el|la|los|las|al|del|este|esta|estos|estas|ese|esa|cada|dich[oa]s?)(?: (?:siguientes?|mism[oa]s?|primer[oa]?|segund[oa]|ultim[oa]))*", med = "(?: (?:con|muy|bien|atent[a-z]*|atencion|deten[a-z]*|cuidad[a-z]*|nuevamente|otra|vez|tambien|y|lee|analiza))*";
  const ver = "(?:observ[a-z]*|mir(?:a|en|ar|ando|emos)|fijate(?: bien)? en|fijandote en|analiz[a-z]*|examin[a-z]*|segun(?: lo que (?:muestra|aparece en|se ve en|observas en|dice|informa))?|de acuerdo(?: con| a)?|a partir de?|bas[a-z]+ en|apoy[a-z]+ en|usa(?:ndo)?|utiliza(?:ndo)?|lee|leyendo|describe|interpreta|colorea|pinta|en|sobre)";
  const X = [`\\b${ver}${med} ${art} ${N}`, `\\b(?:el|la|este|esta|estos|estas)(?: siguientes?)? ${N} (?:muestran?|representan?|anterior(?:es)?|siguientes?|adjunt[oa]s?|presentad[oa]s?|entregad[oa]s?|de (?:arriba|abajo))\\b`, `\\b(?:muestra|comunica[a-z]*|transmit[a-z]*|informa[a-z]*|expresa|dice|sugiere|presenta|entrega|representa) (?:el|la|esta|este) ${N}`];
  if(/info|afi|com/.test(k)) X.push(`\\b(?:de la|del) ${N}`); return [k, new RegExp(X.join("|"))]; });
const pideImg = (t)=>{ const x = llanoI(t); return x ? RE_IMG.filter(([, r])=> r.test(x)).map(([k])=> k) : []; };
const sirveFig = (k, F)=> F.some(f=> !!f && (f.dib === "foto" || (k === "img" ? true : k === "com" ? f.dib === "comic" : k === "info" || k === "afi" ? SIMAT.esTexto(f) : k === "graf" ? ["barras","lineas","pictograma","circular","puntos","tallo","tabla","termometro","plano","cajon"].includes(f.dib) : /mapa|\bmap\b|plano|planisf/i.test(JSON.stringify(f)))));
/* Cada pregunta o consigna que pide mirar algo que no está en la hoja. i = -1: es la consigna de la parte */
function sinImagen(d){ const out = [];
  (d.niveles||[]).forEach((nv, ni)=>{ const F = []; nv.secciones.forEach((s, si)=>{ if(s.tipo === "texto"){ if(s.fig && figSVG(s.fig)) F.push(s.fig); return; }
    const falta = (t, G)=> pideImg(t).some(k=> !sirveFig(k, G)), L = Array.isArray(s.items) && ["seleccion","vf","completar","abierta"].includes(s.tipo) ? s.items : [], propias = s.tipo === "seleccion" && L.some(it=> it && (it.fig || it.figOps)); // «Observa el dibujo» vale para las que lo traen
    const cons = !propias && (["tabla","dibujo","sopa"].includes(s.tipo) ? /\b(observa|mira|segun)\b/.test(llanoI(s.consigna)) : true) && falta(s.consigna, F); if(cons && !L.length) out.push({ni, si, i:-1, t:s.consigna});
    L.forEach((it, i)=>{ const ve = s.tipo === "seleccion", G = F.concat(ve && it.fig ? [it.fig] : [], ve && it.figOps || []); if((cons && !(ve && (it.fig || it.figOps))) || (it.fi && !it.fig) || falta(enunciado(it), G)) out.push(Object.assign({ni, si, i, t:enunciado(it), cons:!!cons}, !ve && it.fig && figSVG(it.fig) ? {hf:true} : {})); }); }); });
  ((d.ticket||{}).items || []).forEach((it, i)=>{ if(pideImg(it.q).length) out.push({tk:true, i, t:it.q}); });
  return out; }

/* ---------- 3. Arreglo ---------- */
/* Un texto corrido al que la IA llamó «infografía» o «afiche» pasa a llamarse texto, aquí y en sus preguntas */
const aTexto = (t)=>{ const may = (o, r)=> /^[A-ZÁÉÍÓÚ]/.test(o) ? r[0].toUpperCase() + r.slice(1) : r, sus = "(?:infograf[ií]a|historieta|tira c[óo]mica|afiche|c[óo]mic|cartel|p[óo]ster)";
  return String(t||"").replace(new RegExp("\\b(de la|del|a la|al|la|el|esta|este|una|un)(\\s+siguiente)?\\s+" + sus + "(?![a-záéíóúñ])", "gi"), (o, a, g)=> may(o, ({"de la":"del", "del":"del", "a la":"al", "al":"al", "la":"el", "el":"el", "esta":"este", "este":"este", "una":"un", "un":"un"})[a.toLowerCase()] + (g || "") + " texto")).replace(/\b(observa|mira|observen)((?:\s+(?:con atenci[óo]n|atentamente|bien))?)(\s+(?:el|este)(?:\s+siguiente)?\s+texto)/gi, (o, a, b, c)=> may(o, (/n$/i.test(a) ? "lean" : "lee") + b + c)); };
function llamarTexto(d){ (d.niveles||[]).forEach(nv=>{ let on = false; nv.secciones.forEach(s=>{ if(s.tipo === "texto"){ on = !(s.fig && figSVG(s.fig) && s.soloFig) && /infograf|afiche|historieta|comic|cartel|poster/.test(llanoI(s.titulo + " " + s.consigna + " " + String(s.contenido).slice(0, 80))); if(on){ s.titulo = String(s.titulo).replace(/\b(infograf[ií]a|afiche|historieta|c[óo]mic|cartel|p[óo]ster)\s*[:\-–]\s*/i, "").replace(/^(infograf[ií]a|afiche|historieta|c[óo]mic|cartel|p[óo]ster|l[áa]mina|imagen|observa)$/i, "Lectura"); s.consigna = aTexto(s.consigna); } return; }
    if(!on) return; s.consigna = aTexto(s.consigna); (s.items||[]).forEach(it=>{ if(it && typeof it === "object" && !it.fig) ["pregunta","afirmacion","texto"].forEach(k=>{ if(typeof it[k] === "string") it[k] = aTexto(it[k]); }); }); }); }); return d; }
function quitarItems(d, X){ const P = new Map(); let n = 0; X.forEach(x=>{ const k = x.tk ? "tk" : x.ni + "|" + x.si; if(!P.has(k)) P.set(k, new Set()); P.get(k).add(x.i); });
  if(P.has("tk")){ const S = P.get("tk"), L = d.ticket.items.filter((_, i)=> !S.has(i)); n += S.size; if(L.length) d.ticket.items = L; else delete d.ticket; }
  d.niveles.forEach((nv, ni)=>{ const fuera = new Set(); nv.secciones.forEach((s, si)=>{ const S = P.get(ni + "|" + si); if(!S) return; if(S.has(-1)){ s.consigna = ""; n++; return; }
      const v = s.items.length, sale = s.items.filter((_, i)=> S.has(i)); s.items = s.items.filter((_, i)=> !S.has(i)); n += v - s.items.length; if(!s.items.length){ fuera.add(s); return; } if(s.puntaje) s.puntaje = Math.max(1, Math.round(s.puntaje / v * s.items.length * 10) / 10); if(X.some(x=> x.ni === ni && x.si === si && x.cons)) s.consigna = "";
      if(s.banco && s.banco.length){ const quedan = new Set(s.items.map(it=> planoTxt(it.respuesta))), idas = new Set(sale.map(it=> planoTxt(it.respuesta)).filter(r=> !quedan.has(r))); s.banco = s.banco.filter(b=> !idas.has(planoTxt(b))); } });
    if(fuera.size) nv.secciones = nv.secciones.filter(s=> !fuera.has(s)); });
  return n; }
/* Pide a la IA una pregunta nueva por cada una sin imagen. Devuelve las que no logró cambiar */
async function cambiarItems(d, cfg, X){ const Q = X.filter(x=> !x.tk && x.i >= 0), quedan = X.filter(x=> x.tk || x.i < 0); if(!Q.length || !ajustes.clave) return X;
  const N = [...new Set(Q.map(x=> x.ni))], tx = N.map(ni=> d.niveles[ni].secciones.filter(s=> s.tipo === "texto").map(s=> (s.titulo ? `«${s.titulo}»\n` : "") + s.contenido).join("\n\n")).join("\n\n").slice(0, 26000), it = (x)=> d.niveles[x.ni].secciones[x.si].items[x.i], ti = (x)=> d.niveles[x.ni].secciones[x.si].tipo;
  let R; try{ R = extraerJSON(await conTope(45000, `Eres docente de ${cfg.asig} en Chile, curso ${cfg.curso}. Estas preguntas de «${d.titulo}» piden mirar una imagen que no existe. Cambia cada una por otra que evalúe lo mismo (mismo indicador, habilidad y dificultad) y que se responda SIN ninguna imagen.
${d.objetivo ? "Objetivo: " + d.objetivo + "\n" : ""}${tx ? `Texto que el estudiante sí tiene:\n"""${tx}"""\n` : ""}
PREGUNTAS A CAMBIAR:
${Q.map((x, k)=> `${k + 1}. ${JSON.stringify(Object.assign({tipo:ti(x)}, it(x), {fig:undefined, figOps:undefined, gen:undefined}))}`).join("\n")}

YA SE PREGUNTA (no lo repitas):
${d.niveles[N[0]].secciones.flatMap(s=> (s.items||[]).map(enunciado)).filter(t=> !Q.some(x=> x.t === t)).slice(0, 40).map(t=> "- " + t).join("\n")}

Reglas:
${REGLA_ITEM}
- Prohibido nombrar imágenes, fotos, dibujos, infografías, afiches, gráficos o mapas, y usar "fig".
- Conserva el mismo "tipo", la misma cantidad de alternativas y los campos "ind", "hab" y "oa" tal como vienen.
Responde SOLO con JSON: {"items":[{"n":1,"tipo":"...", ...los mismos campos de la pregunta...}]}`, null, {temp:0.5})); }catch(e){ return X; }
  const M = new Map((Array.isArray(R) ? R : R.items || []).map((r, k)=> [+r.n || k + 1, r])), porCons = new Map(); Q.forEach(x=>{ if(x.cons) porCons.set(x.ni + "|" + x.si, (porCons.get(x.ni + "|" + x.si) || 0) + 1); });
  Q.forEach((x, k)=>{ const r = M.get(k + 1), s = d.niveles[x.ni].secciones[x.si], v = it(x), n = r && normSec({tipo:s.tipo, items:[Object.assign({}, r, {fig:undefined, figOps:undefined, falta_img:undefined, fi:undefined})]}), z = n && n.items && n.items[0];
    if(!z || pideImg(enunciado(z)).length || planoTxt(enunciado(z)) === planoTxt(x.t) || (s.tipo === "seleccion" && (z.correcta < 0 || z.opciones.length < Math.min(3, v.opciones.length)))){ quedan.push(x); return; }
    ["ind","hab","oa"].forEach(c=>{ if(v[c]) z[c] = v[c]; }); if(s.tipo === "completar" && (s.banco||[]).length){ const a = planoTxt(v.respuesta); s.banco = s.banco.filter(b=> planoTxt(b) !== a || s.items.some(q=> q !== v && planoTxt(q.respuesta) === a)); if(z.respuesta && !s.banco.some(b=> planoTxt(b) === planoTxt(z.respuesta))) s.banco.push(z.respuesta); s.banco = barajar(s.banco, hash(s.banco.join())); }
    s.items[x.i] = z; });
  porCons.forEach((_, k)=>{ const [a, b] = k.split("|"); if(!quedan.some(x=> x.ni === +a && x.si === +b)) d.niveles[+a].secciones[+b].consigna = ""; });
  return quedan; }
/* Al crear: rescata, cambia o quita. No toca las pruebas del profesor. Devuelve el aviso */
async function limpiarSinImagen(d, cfg){ if(cfg.mant) return ""; llamarTexto(d); const X = sinImagen(d); if(!X.length) return ""; const total = X.filter(x=> x.tk || x.i >= 0).length;
  const q = await cambiarItems(d, cfg, X), resto = d.niveles.every((nv, ni)=> nv.secciones.some((s, si)=> s.tipo !== "texto" && !(s.items && s.items.every((_, i)=> q.some(x=> x.ni === ni && x.si === si && x.i === i))))) ? q : q.filter(x=> x.tk || x.i < 0);
  quitarItems(d, resto); const qn = resto.filter(x=> x.tk || x.i >= 0).length, cn = total - q.filter(x=> x.tk || x.i >= 0).length;
  return [cn ? `Cambié ${nq(cn, "pregunta", "preguntas")}` : "", qn ? `${cn ? "quité" : "Quité"} ${cn ? qn : nq(qn, "pregunta", "preguntas")}` : ""].filter(Boolean).join(" y ") + (cn || qn ? (cn + qn === 1 ? " que pedía mirar una imagen que no venía." : " que pedían mirar una imagen que no venía.") : ""); }

/* ---------- 4. Aviso y botones ---------- */
function eliminarPreguntas(f, X){ recordarAntes(f); const n = quitarItems(f.data, X); if(typeof st.tab === "number" && st.tab >= f.data.niveles.length) st.tab = 0; if(st.tab === "ticket" && !f.data.ticket) st.tab = 0; guardarFicha(); pintarHoja(); toast(`${n === 1 ? "Pregunta eliminada" : n + " preguntas eliminadas"} ✓ Si fue un error, toca Deshacer.`, 3500); }
const selloImg = (X)=> X.map(x=> x.t).join("|");
function pintarSinImagen(){ const z = $("#imgZona"), f = st.ficha; if(!z) return; const edit = document.body.classList.contains("editando");
  const T = f && !f.filaDe && !edit ? sinImagen(f.data) : [], X = T.filter(x=> x.tk ? st.tab === "ticket" : x.ni === st.tab); if(!X.length || (f.imgOk||[]).includes(selloImg(X))){ z.innerHTML = ""; return; }
  const una = (x)=> !x.tk && x.i >= 0 && f.data.niveles[x.ni].secciones.reduce((a, s)=> a + (s.items || s.pares || s.palabras || []).length, 0) <= 1, nom = (x)=> x.tk ? `Ticket, pregunta ${x.i + 1}` : x.i < 0 ? tituloSec(f.data.niveles[x.ni].secciones[x.si]) + ", instrucción" : (()=>{ const nv = f.data.niveles[x.ni], s = nv.secciones[x.si]; return nomRev(f, {nivel:nv.nivel, s, num:inicioNum(f, nv, x.si) + x.i + 1}); })();
  z.innerHTML = `<div class="rev mal"><b>${X.length === 1 ? "Esta pregunta pide mirar una imagen que no está" : `Estas ${X.length} preguntas piden mirar una imagen que no está`}</b>${X.map((x, k)=> `<div class="rev-it"><small>${esc(nom(x))}</small><p><b>${esc(x.t)}</b></p><div class="fila2"><button type="button" class="btn sec" data-ie="${k}" ${una(x) ? "disabled" : ""}>${ico("trash-2")} ${x.i < 0 ? "Quitar" : "Eliminar"}</button>${x.tk || x.i < 0 ? "" : x.hf ? `<button type="button" class="btn sec" data-ip="${k}">${ico("image")} Ponerla</button>` : `<button type="button" class="btn sec" data-ic="${k}">${ico("refresh-cw")} Cambiar</button>`}</div></div>`).join("")}<div class="fila2" style="margin-top:12px"><button type="button" class="btn sec" data-io>Dejar así</button>${X.length > 1 ? `<button type="button" class="btn pri" data-it>Eliminar todas</button>` : ""}</div></div>`;
  z.onclick = async (e)=>{ const b = e.target.closest("button"); if(!b) return; const D = b.dataset;
    if("io" in D){ f.imgOk = (f.imgOk||[]).concat(selloImg(X)).slice(-8); guardarFicha(); pintarSinImagen(); return; }
    if("ie" in D){ eliminarPreguntas(f, [X[+D.ie]]); return; }
    if("it" in D){ const nv = X[0].tk ? null : f.data.niveles[X[0].ni], tot = nv ? nv.secciones.reduce((a, s)=> a + (s.items || s.pares || s.palabras || []).length, 0) : 0; if(nv && X.filter(x=> x.i >= 0).length >= tot){ toast("La hoja quedaría sin preguntas. Cámbialas o elimina solo algunas.", 4500); return; } eliminarPreguntas(f, X); return; }
    if("ip" in D){ const x = X[+D.ip], L = f.data.niveles[x.ni].secciones; recordarAntes(f); L.splice(x.si, 1, ...conImagenAntes(L[x.si])); guardarFicha(); pintarHoja(); toast("Imagen puesta antes de la pregunta ✓", 3000); return; }
    if("ic" in D){ if(!ajustes.clave){ pedirClave(); return; } const x = Object.assign({}, X[+D.ic]), copia = JSON.parse(JSON.stringify(f.data)); cargando(true, "Cambiando la pregunta…", ""); let q; try{ if(x.cons) x.cons = false; q = await cambiarItems(copia, f.cfg, [x]); } finally{ cargando(false); }
      if(q.length){ avisoHoja(f, false, "La pregunta que pide mirar una imagen sigue igual. Intenta de nuevo o elimínala."); toast("No se pudo cambiar", 4000); return; } recordarAntes(f); if(X[+D.ic].cons) copia.niveles[x.ni].secciones[x.si].consigna = ""; f.data = copia; guardarFicha(); if(st.ficha === f) pintarHoja(); { const v = f.data.niveles[x.ni].secciones[x.si].items[x.i]; avisoHoja(f, true, `Ahora la pregunta dice: «${enunciado(v)}». Revisa su respuesta en la pauta.`); } toast("Pregunta cambiada ✓", 3500); } }; }
