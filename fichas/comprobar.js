/* Comprobación de la pauta.
   1) El revisor recibe TODOS los textos y tablas que tiene el estudiante, con su título y en orden.
   2) Lo que la primera revisión marca se vuelve a mirar por segunda vez: solo queda lo que se confirma.
   3) Al crear con IA la pauta se comprueba sola: se corrige la clave o se rehace la pregunta, y se avisa qué cambió. */

/* ---------- Textos que tiene el estudiante ---------- */
const NOM_TX = "noticia|texto|fuente|documento|carta|poema|fragmento|lectura|relato|cuento|art[ií]culo|testimonio|cr[oó]nica|f[aá]bula|leyenda|afiche|infograf[ií]a";
const RE_TX = new RegExp(`(?<![\\p{L}])(${NOM_TX})s?\\s+(?:n[°ºo.]*\\s*)?([A-D]|[1-6]|I{1,3}|IV)(?![\\p{L}\\d°º])(?!\\s+(?:veces|vez|minutos?|horas?|d[ií]as?|palabras?|p[aá]rrafos?|p[aá]ginas?|estudiantes?))`, "giu"), RE_TX2 = new RegExp(`(?<![\\p{L}])(${NOM_TX})s\\s+([A-D]|[1-6]|I{1,3})\\s+(?:y|e|o|u)\\s+([A-D]|[1-6]|I{1,3}|IV)(?![\\p{L}\\d])`, "giu");
const llanoTx = (t)=> planoTxt(t).replace(/s$/, ""), ordenTx = (l)=> /^[A-D]$/.test(l) ? "ABCD".indexOf(l) : /^\d$/.test(l) ? +l - 1 : ["I","II","III","IV"].indexOf(l);
/* Nombres propios de los textos: «Noticia B», «Texto 2», «Fuentes A y B» */
function citasTx(t){ t = String(t || ""); const out = new Map(), pon = (n, l)=>{ if(!/^([A-D]|[1-6]|I{1,3}|IV)$/.test(l)) return; const k = llanoTx(n) + " " + l; if(!out.has(k)) out.set(k, {k, n:llanoTx(n), l, ver:n[0].toUpperCase() + n.slice(1).toLowerCase() + " " + l}); };
  for(const m of t.matchAll(RE_TX)) pon(m[1], m[2]); for(const m of t.matchAll(RE_TX2)){ pon(m[1], m[2]); pon(m[1], m[3]); } return [...out.values()]; }
const datosTabla = (s)=> s.tipo === "tabla" && (s.filas||[]).some(r=> (r||[]).filter(x=> String(x||"").trim()).length > 1);
function cuerpoTx(s){ if(s.tipo === "tabla") return [(s.columnas||[]).join(" | ")].concat((s.filas||[]).map(r=> r.join(" | "))).join("\n");
  return (s.fig ? "(El estudiante ve una imagen.) " : "") + s.contenido + SIMAT.fotosDe(s.fig).filter(x=> x.d && !s.contenido.includes(x.d)).map(x=> `\n[Foto: ${x.d}]`).join("") + (s.fig && !s.soloFig ? `\n[Dibujo: ${(figSVG(s.fig)||{desc:""}).desc}]` : ""); }
/* Los textos de una versión: {si, t}. El título siempre viaja, porque las preguntas lo usan para nombrarlos */
function textosNv(nv){ let n = 0; return nv.secciones.map((s, si)=> s.tipo === "texto" || datosTabla(s) ? {si, n:++n, tit:String(s.titulo||"").trim(), t:cuerpoTx(s)} : null).filter(Boolean); }
const verTx = (L)=> L.map(x=> `[TEXTO ${x.n}${x.tit ? ` · «${x.tit}»` : ""}]\n${x.t}`).join("\n\n");
const lecturasDe = (d, N)=> [...new Set(N)].map(ni=> verTx(textosNv(d.niveles[ni]))).filter(Boolean).join("\n\n----- OTRA VERSIÓN -----\n\n").slice(0, 26000);

const SIN_TX = /ese texto no está en la hoja/;
/* Preguntas que nombran un texto que no viene en su versión */
function faltaTx(nv, t){ const C = citasTx(t); if(!C.length) return []; const hay = new Set(citasTx(nv.secciones.filter(s=> s.tipo === "texto" || s.tipo === "tabla").map(s=> [s.titulo, s.contenido, s.consigna].join(" \n ")).join("\n")).map(c=> c.k)); return C.filter(c=> !hay.has(c.k)); }
/* Si los textos están pero sin su nombre («Noticia A»), se lo pone en el título */
function nombrarTextos(d){ let n = 0; (d.niveles||[]).forEach(nv=>{ const TX = nv.secciones.filter(s=> s.tipo === "texto"); if(TX.length < 2) return; const F = new Map(); nv.secciones.forEach(s=> (s.items||[]).forEach(it=>{ if(it && typeof it === "object") faltaTx(nv, [enunciado(it)].concat(it.opciones||[]).join(" \n ")).forEach(c=> F.set(c.k, c)); })); if(!F.size) return;
    const G = new Map(); F.forEach(c=>{ if(!G.has(c.n)) G.set(c.n, []); G.get(c.n).push(c); });
    G.forEach((L, nom)=>{ const ya = TX.filter(s=> citasTx(s.titulo).some(c=> c.n === nom)); if(ya.length || Math.max(...L.map(c=> ordenTx(c.l))) >= TX.length) return; const letra = /^[A-D]$/.test(L[0].l), rom = /^I/.test(L[0].l), N = L[0].ver.replace(/\s\S+$/, "");
      TX.forEach((s, i)=>{ if(i > 5) return; const l = letra ? "ABCD"[i] : rom ? ["I","II","III","IV"][i] : i + 1; if(!l) return; const m = String(s.titulo||"").match(/^((?:Desarrollo|Inicio|Cierre):\s*)?(.*)$/i); s.titulo = (m[1] || "") + `${N} ${l}${m[2] ? ": " + m[2] : ""}`; n++; }); }); }); return n; }

/* ---------- Preguntas de inferencia ----------
   Su respuesta no está escrita en el texto: se deduce de pistas. Eso no es un error.
   Solo hay problema si OTRA alternativa se sostiene igual de bien, y la revisión tiene que decir cuál. */
const RE_INF = /infer|infier|deduc|deduz|impl[ií]cit|interpret|conclu[iy]|(?:qu[eé]|c[oó]mo|por qu[eé]) (?:crees|piensas)|probablemente|da a entender|se desprende|qu[eé] (?:siente|sent[ií]a|sinti[oó])|c[oó]mo se (?:siente|sent[ií]a|sinti[oó])/i;
const esInfer = (x)=> RE_INF.test([enunciado(x.it), x.it.ind, x.it.hab, x.s && x.s.titulo, x.s && x.s.consigna].filter(Boolean).join(" \n "));
const RE_QUEJA = /ambig|expl[ií]cit|literal|textual|subjetiv|discutible|interpretaci|suposici|m[aá]s de una|varias|(?:tambi[eé]n )?podr[ií]an?\b|no (?:se )?(?:lo |la )?(?:dice|menciona|indica|señala|especifica|entrega|afirma|aclara|precisa)|no se puede (?:saber|determinar|responder|inferir|deducir|asegurar)|informaci[oó]n suficiente|suficiente informaci[oó]n/i;
/* true si el reparo es solo «no lo dice» o «es ambigua», llegando a la misma respuesta de la pauta y sin nombrar otra alternativa válida */
function reparoVano(x, r, prob, mia, misma){ if(!prob || !misma || !esInfer(x) || !RE_QUEJA.test(prob)) return false; if(x.tipo !== "seleccion") return true; const l = (String(r.tambien ?? "").trim().match(/^\W*([A-H])(?![a-záéíóúñ])/i) || [,""])[1].toUpperCase(), k = l ? "ABCDEFGH".indexOf(l) : -1; return !(k >= 0 && k < (x.it.opciones||[]).length && l !== mia); }

/* ---------- Pista del texto ----------
   En una prueba de lectura toda respuesta se apoya en el texto. El revisor copia la parte que la sostiene y la app comprueba que de verdad esté.
   Sin pista no es una inferencia: es una pregunta que no se puede responder. */
const PIDE_PIS = (X)=> X.some(x=> x.pis) ? `En "pista" copia textualmente entre 3 y 15 palabras del texto que sostienen la respuesta, aunque haya que deducirla. Si la pregunta es sobre la forma del texto (título, subtítulo, propósito, tema), copia la parte a la que se refiere. Si el texto no dice nada que permita llegar a la respuesta, deja "pista" vacía, aunque tú sepas la respuesta por otro lado.\n` : "";
const SIN_PISTA = "El texto no trae ninguna información ni pista para responder esta pregunta.";
const RE_CITA = new RegExp(`(?:seg[uú]n|de acuerdo (?:con|a)|(?:en|del?)) (?:el |la |los |las |este |esta )?(?:${NOM_TX}|columna|reportaje|entrevista|receta|cartel|autora?)(?![\\p{L}])|(?:el|la) autora?(?![\\p{L}])|\\bla (?:lectura|noticia) (?:dice|cuenta|informa)`, "iu"), HAB_LEC = /^(Localizar|Interpretar y relacionar|Reflexionar)$/;
/* Vale en todas las asignaturas cuando la pregunta nombra el texto; en Lenguaje e Inglés, también en toda pregunta de lectura. Una pregunta con su propia imagen se responde mirándola */
const conPista = (f, x)=>{ const c = f.cfg || {}; if(x.it.fig || x.it.figOps || c.mant || !x.nv || !x.nv.secciones.slice(0, x.si).some(s=> s.tipo === "texto")) return false; return RE_CITA.test(enunciado(x.it)) || /Lenguaje|Inglés/.test(c.asig || "") && (!!c.real || c.plantilla === "lectura" || HAB_LEC.test(x.it.hab || "")); };
const palP = (t)=> planoTxt(t).split(/[^a-z0-9ñ]+/).filter(w=> w.length > 3).map(w=> w.slice(0, 5));
function faltaPista(x, r){ if(!x.pis || r.pista === undefined || r.pista === null) return ""; const T = x.nv.secciones.filter(s=> s.tipo === "texto").map(s=> s.titulo + " " + s.contenido).join(" "), P = palP(r.pista), H = new Set(palP(T)); if(!P.length) return SIN_PISTA; return P.filter(w=> H.has(w)).length / P.length < .55 ? SIN_PISTA : ""; }

/* «¿Qué parte se podría quitar?» solo tiene una respuesta en un instructivo. En un poema o un cuento es cosa de opinión: se cambia por otra */
const RE_QUITAR = /(?:se )?podr[ií]an? (?:quitar|eliminar|sacar|omitir|suprimir|borrar)|(?:quitar|eliminar|sacar|omitir)(?:se)? (?:del|de la|sin que)/i;
function deOpinion(x){ if(x.tipo !== "seleccion" || !x.nv || !RE_QUITAR.test(enunciado(x.it))) return ""; const T = x.nv.secciones.slice(0, x.si).filter(s=> s.tipo === "texto"), t = T[T.length - 1]; return !t || /(?:^|\n)\s*(?:\d+\s*[.)-]|paso\b)/i.test(t.contenido || "") ? "" : "Depende de la opinión: más de una alternativa se puede defender."; }

/* ---------- Revisión ---------- */
const verPreg = (x, id)=>{ const it = x.it; return `[${id}] ${esInfer(x) ? "(INFERENCIA) " : ""}` + (x.tipo === "seleccion" ? `Alternativas. ${it.pregunta}${figSVG(it.fig) ? `\n   [Dibujo que ve el estudiante: ${figSVG(it.fig).desc}]` : ""}\n${(it.opciones||[]).map((o, k)=> `   ${"ABCDEFGH"[k]}) ${it.figOps ? "[Dibujo: " + (figSVG(it.figOps[k])||{desc:o}).desc + "]" : o}`).join("\n")}` : x.tipo === "vf" ? `Verdadero o falso. ${it.afirmacion}` : `Completar. ${it.texto}${(x.s.banco||[]).length ? ` (palabras posibles: ${x.s.banco.join(", ")})` : ""}`); };
/* Las preguntas de una versión, en el orden de la hoja y con sus textos en su lugar */
function hojaRev(f, d, ni, X){ const nv = d.niveles[ni], TX = textosNv(nv), out = []; nv.secciones.forEach((s, si)=>{ const t = TX.find(x=> x.si === si); if(t){ out.push("\n" + verTx([t])); return; } const P = X.filter(x=> x.ni === ni && x.si === si); if(!P.length) return; const cab = [s.titulo, s.consigna].map(z=> String(z||"").trim()).filter(Boolean).join(". "); if(cab) out.push(`\nPARTE: ${cab}`); P.forEach(x=> out.push(verPreg(x, x.id))); }); return out.join("\n"); }
const REGLA_REV = `- Los textos van marcados como [TEXTO n · «título»]. Una pregunta puede usar cualquiera de los textos de la hoja, o varios. Antes de decir que falta un texto, búscalo por su título o por lo que cuenta.
- Lo que va entre corchetes como dibujo o foto es la descripción de una imagen que el estudiante sí ve. No digas que falta.
- En una tabla, el signo «?» ocupa el lugar de lo que hay que descubrir. La respuesta es lo que corresponde al resto de ESA MISMA fila, no algo que no aparece en ninguna fila.
- En cálculos, desarrolla la operación. Si la pregunta es sobre un texto, responde solo según el texto.
- "problema" se usa solo si hay un error real: más de una alternativa correcta, ninguna correcta, un dato falso o un enunciado que no se puede responder con lo que hay en la hoja. Si se puede responder, déjalo vacío. No comentes el estilo ni propongas mejoras.
- PREGUNTAS DE INFERENCIA: muchas piden inferir, deducir, interpretar o concluir (algunas van marcadas con INFERENCIA). Su respuesta NO está escrita en el texto a propósito: se deduce uniendo pistas. Que el texto no lo diga de forma explícita no es un error ni la hace ambigua. Elige la alternativa que mejor se apoya en las pistas; que otra sea posible o imaginable no basta.
- Solo digas que hay más de una alternativa correcta si otra se sostiene IGUAL de bien con el texto. En ese caso escribe su letra en "tambien" y la pista que la apoya en "problema". Si no, deja "tambien" vacío.
- "vaga": mira la alternativa que elegiste como si fueras un estudiante. Si es una explicación incompleta o imprecisa, que deja sin saber a qué se refiere (por ejemplo «No, porque le falta un factor»), escribe en una oración qué no se entiende. Una respuesta corta pero exacta (un número, un nombre, «Crecer») NO es vaga. Si se entiende, déjalo vacío.`;
/* Compara lo que respondió la IA con la pauta */
function juzgar(x, r){ const mia = respRev(x); if(x.tipo === "seleccion" && pautaSegura(x.it)) return {mia, otra:"", k:-1, por:"", prob:""}; let otra = String(r.resp ?? "").trim(), igual = true, k = -1;
  if(x.tipo === "seleccion"){ otra = (otra.match(/^\W*([A-H])(?![a-záéíóúñ])/i) || [,""])[1].toUpperCase(); k = "ABCDEFGH".indexOf(otra); if(k < 0 || k >= (x.it.opciones||[]).length) k = -1; igual = k < 0 || otra === mia; }
  else if(x.tipo === "vf"){ otra = /^v/i.test(otra) ? "V" : /^f/i.test(otra) ? "F" : ""; igual = !otra || otra === mia; }
  else { const a = planoTxt(otra), b = planoTxt(mia); igual = !a || a === b || a.includes(b) || b.includes(a); }
  let prob = String(r.problema||"").trim(); if(/^(no|ningun[oa]?|sin problemas?|n\/a|-)\.?$/i.test(prob) || reparoVano(x, r, prob, mia, igual && !!otra)) prob = ""; prob = faltaPista(x, r) || prob;
  /* Correcta mal explicada: es un error aunque la letra calce */
  const va = String(r.vaga||"").trim(); if(!prob && x.tipo === "seleccion" && !x.it.figOps && igual && otra && va.length > 8 && !/^(?:no[,.]?\s+)?(?:es vaga|hay (?:nada|problema)|se entiende|est[aá] clar[oa]|es (?:muy )?clar[oa]|ningun[oa]?\b|nada\b)/i.test(va)) prob = "La respuesta correcta no se entiende bien: " + va.replace(/ambigu[oa]/gi, "poco clara");
  return {mia, otra: igual ? "" : otra, k, por:String(r.por||"").trim(), prob}; }
async function resuelve(f, d, X){ if(!X.length) return new Map(); const N = [...new Set(X.map(x=> x.ni))], out = new Map();
  const R = await Promise.allSettled(N.map(async ni=>{ const j = extraerJSON(await llamarGemini(`Eres profesor de ${f.cfg.asig} en Chile y revisas una evaluación de ${f.cfg.curso} antes de imprimirla. Resuelve cada pregunta con cuidado, por tu cuenta: primero razona en "por" y recién después elige "resp".
${REGLA_REV}

HOJA DEL ESTUDIANTE:
${hojaRev(f, d, ni, X)}

${PIDE_PIS(X.filter(x=> x.ni === ni))}Responde SOLO con JSON: {"r":[{"id":1,"por":"razón en una oración breve",${X.some(x=> x.ni === ni && x.pis) ? '"pista":"palabras copiadas del texto",' : ""}"resp":"B","tambien":"","problema":"","vaga":""}]}. En "resp" escribe la letra de la alternativa, "V" o "F", o la palabra que completa. Incluye todas las preguntas numeradas.`, null, {temp:0.1})); (Array.isArray(j) ? j : j.r || []).forEach(r=> r && out.set(+r.id, r)); }));
  if(!out.size) throw (R.find(x=> x.status === "rejected")||{}).reason || new Error("La revisión llegó vacía. Intenta de nuevo."); return out; }
/* Segunda mirada, solo a lo marcado. Quita las falsas alarmas */
async function confirmar(f, d, L){ const N = [...new Set(L.map(x=> x.x.ni))], ok = new Map();
  await Promise.allSettled(N.map(async ni=>{ const P = L.filter(z=> z.x.ni === ni), j = extraerJSON(await llamarGemini(`Eres un segundo revisor de una evaluación de ${f.cfg.asig}, ${f.cfg.curso}, en Chile. Otra persona hizo observaciones y a veces se equivoca. Mira cada una y decide tú, volviendo a los textos y rehaciendo los cálculos.
${REGLA_REV}

HOJA DEL ESTUDIANTE (solo las preguntas observadas):
${hojaRev(f, d, ni, P.map(z=> z.x))}

OBSERVACIONES:
${P.map(z=> `[${z.x.id}] ${[z.r.otra ? `Respondió ${z.r.otra}${z.r.por ? ` porque: ${z.r.por}` : ""}. La pauta dice ${z.r.mia}.` : "", z.r.prob ? `Problema que ve: ${z.r.prob}` : ""].filter(Boolean).join(" ")}`).join("\n")}

${PIDE_PIS(P.map(z=> z.x))}Responde SOLO con JSON: {"r":[{"id":1,"por":"qué dice el texto o el cálculo, en una oración",${P.some(z=> z.x.pis) ? '"pista":"palabras copiadas del texto",' : ""}"resp":"B","tambien":"","problema":"error real en una oración, o vacío si la pregunta se puede responder","vaga":""}]}.`, null, {temp:0.1})); (Array.isArray(j) ? j : j.r || []).forEach(r=> r && ok.set(+r.id, r)); }));
  return L.map(z=>{ const r = ok.get(z.x.id); if(!r) return z; const b = juzgar(z.x, r); if(!b.otra && !b.prob) return z.forma ? Object.assign(z, {r:{mia:b.mia, otra:"", k:-1, por:"", prob:""}}) : null; return Object.assign(z, {r:b, dos: !!b.otra && b.otra === z.r.otra && !b.prob && !z.r.prob}); }).filter(Boolean); }
async function revisarFicha(f, op = {}){
  await BANCO.cargar(f.cfg.asig).catch(()=>{});
  const X = itemsRev(f), sello = selloRev(f), mira = op.solo ? X.filter(op.solo) : X, difs = [], pis_ = X.forEach(x=>{ x.pis = conPista(f, x); }), R = await resuelve(f, f.data, mira); let L = [], vistas = 0;
  mira.forEach(x=>{ const r = R.get(x.id), forma = fallasForma(x); if(r) vistas++; const z = r ? juzgar(x, r) : {mia:respRev(x), otra:"", k:-1, por:"", prob:""}; if(z.otra || z.prob || forma) L.push({x, r:z, forma}); });
  const dudas = L.filter(z=> z.r.otra || z.r.prob); if(dudas.length){ if(op.aviso) op.aviso(); try{ const c = new Set(await confirmar(f, f.data, dudas)); L = L.filter(z=> !dudas.includes(z) || c.has(z)); }catch(e){} }
  L.forEach(({x, r, forma, dos})=> difs.push({ni:x.ni, si:x.si, i:x.i, mia:r.mia, otra:r.otra, k:r.k, por:r.por, prob:r.prob, forma, dos:!!dos}));
  const rev = {t:Date.now(), sello, n:vistas, tot:mira.length, difs}; if(op.seco) return rev; f.rev = rev; if(st.ficha === f) guardarFicha(); return rev;
}
const cambiarClave = (s, it, d)=>{ if(s.tipo === "seleccion"){ if(!(d.k >= 0)) return false; it.correcta = d.k; delete it.errores; } else if(s.tipo === "vf") it.respuesta = d.otra === "V"; else return false; return true; };

/* ---------- Al crear o cambiar con IA ---------- */
const huellaIt = (nivel, it)=> nivel + "|" + planoTxt(enunciado(it)) + "|" + JSON.stringify(it.opciones||0);
/* antes: la hoja previa al cambio; así solo se comprueba lo nuevo */
/* Franja de la comprobación en segundo plano */
const FONDO = {id:""};
function pintarFondo(){ let z = $("#fondoZona"); const a = $("#revZona"); if(!a) return; if(!z){ z = document.createElement("div"); z.id = "fondoZona"; a.before(z); } z.innerHTML = FONDO.id && st.ficha && st.ficha.id === FONDO.id ? `<div class="rev"><b>Comprobando la pauta…</b><p>Puedes ir mirando la hoja. Espera el aviso antes de imprimir o descargar.</p></div>` : ""; }
async function comprobarNueva(f, antes, fondo){ if(!fondo) return comprobarNueva_(f, antes); FONDO.id = f.id; pintarFondo(); const av = FIX.id === f.id ? FIX.av : null; try{ return await comprobarNueva_(f, antes, true); } finally{ if(FONDO.id === f.id) FONDO.id = ""; if(av && !av.visto && FIX.id === f.id && !FIX.av && !FIX.ok.length) FIX.av = av; pintarFix(); } }
/* La semana comprueba sus cinco hojas aunque en pantalla haya otra */
const guardaDe = (f)=> st.ficha === f ? guardarFicha() : guardarFichas();
async function comprobarNueva_(f, antes, fondo){ if(!f || !ajustes.clave || f.filaDe || !navigator.onLine) return ""; const mant = f.mant || (f.cfg||{}).mant; const revA = antes && f.rev && f.rev.sello === selloRev({cfg:f.cfg, data:antes}) ? f.rev : null, n0 = mant ? 0 : nombrarTextos(f.data); if(n0){ guardaDe(f); pintarHoja(); }
  const ya = new Set(); if(antes) (antes.niveles||[]).forEach(nv=> nv.secciones.forEach(s=> (s.items||[]).forEach(it=> it && typeof it === "object" && ya.add(huellaIt(nv.nivel, it))))); const solo = (x)=> !x.it.gen && !(antes && ya.has(huellaIt(x.nivel, x.it))), Q = itemsRev(f).filter(solo); if(!Q.length) return "";
  const tapa = fondo ? ()=>{} : cargando; tapa(true, "Comprobando la pauta…", `Se resuelve cada pregunta sin mirar la respuesta`); let sale; const salto = new Promise(r=> sale = r); if(!fondo) $("#cjSin")?.remove(); if(!fondo) $("#cargando").insertAdjacentHTML("beforeend", `<button type="button" class="btn sec" id="cjSin" style="min-width:220px; margin-top:8px">Ver ahora, sin comprobar</button>`); if(!fondo) $("#cjSin").onclick = ()=> sale("no");
  let rev; const sello = selloRev(f); try{ rev = await Promise.race([revisarFicha(f, {solo, seco:true, aviso:()=> tapa(true, "Confirmando lo que encontré…", "Se mira por segunda vez")}), salto, espera(100000).then(()=> "tarde")]); }catch(e){ rev = "error"; } finally{ if(!fondo){ $("#cjSin")?.remove(); cargando(false); } }
  if(typeof rev === "string" || (fondo && st.ficha === f && document.body.classList.contains("editando")) || (st.ficha !== f && !f.cfg.sem) || selloRev(f) !== sello) return rev === "no" ? "" : "No alcancé a comprobar la pauta. Usa «Comprobar pauta» antes de imprimir.";
  const X = itemsRev(f), de = (d)=> X.find(x=> refI(x) === refI(d)), listo = [], resto = []; let clave = 0;
  /* Una prueba del profesor no se cambia: solo se le muestra lo encontrado */
  if(mant){ rev.sello = sello; f.rev = rev; guardaDe(f); if(vistaActual === "ficha") pintarHoja(); return rev.difs.length ? `Comprobé la pauta. ${rev.difs.length === 1 ? "Hay una pregunta" : "Hay " + rev.difs.length + " preguntas"} por mirar.` : "Pauta comprobada ✓"; }
  rev.difs.forEach(d=>{ const x = de(d); if(!x) return; if(d.dos && !d.forma && x.tipo !== "completar"){ const a = fotoItem(x.s, x.it); if(cambiarClave(x.s, x.it, d)){ clave++; d.ok = "ia"; listo.push({donde:nomRev(f, x), m:`La pauta marcaba otra respuesta: ${a.r}.`.replace(/\.\.$/, "."), a:null, b:fotoItem(x.s, x.it)}); return; } }
    resto.push({k:refI(d), rev:true, ni:d.ni, si:d.si, i:d.i, donde:nomRev(f, x), t:enunciado(x.it), m:[d.forma, d.prob, d.otra ? `La pauta dice ${d.mia}, pero al resolverla la respuesta fue ${d.otra}.${d.por ? " " + d.por : ""}` : ""].filter(Boolean), a:[]}); });
  /* Preguntas de desarrollo que nombran un texto que no viene */
  agruparFallas(barrerasDe(f)).filter(q=> !q.ind && q.m.some(m=> SIN_TX.test(m)) && !resto.some(r=> r.k === q.k)).forEach(q=>{ q.m = q.m.filter(m=> SIN_TX.test(m)); resto.push(q); });
  /* Tras un cambio solo se comprobó lo nuevo: vale como revisión completa si lo anterior ya estaba revisado */
  if(antes){ if(revA){ const H = new Map(itemsRev({cfg:f.cfg, data:antes}).map(x=> [refI(x), huellaIt(x.nivel, x.it)])); revA.difs.filter(d=> !d.ok).forEach(d=>{ const x = X.find(y=> huellaIt(y.nivel, y.it) === H.get(refI(d))); if(x) rev.difs.push(Object.assign({}, d, {ni:x.ni, si:x.si, i:x.i})); }); } else if(Q.length < X.filter(x=> !x.it.gen).length) rev.parcial = true; }
  rev.sello = selloRev(f); f.rev = rev; guardaDe(f); if(vistaActual === "ficha") pintarHoja();
  if(resto.length){ const nA = ANTES.id === f.id ? ANTES.L.length : 0; await arreglarPreguntas(resto, {f, listo, auto:true, callado:true, fondo}); if(!antes && ANTES.id === f.id && ANTES.L.length > nA){ ANTES.L.length = nA; pintarDeshacer(); } const q = resto.filter(r=> FIX.no[r.k + "¦" + r.t]).length, b = listo.length + resto.length - q; return `Comprobé la pauta${b ? ` y corregí ${nq(b, "pregunta", "preguntas")}` : ""}.${q ? ` ${q === 1 ? "Queda una" : "Quedan " + q} por mirar.` : ""}`; }
  if(FIX.id !== f.id) Object.assign(FIX, {id:f.id, no:{}}); FIX.av = null; FIX.sinVer = false; FIX.ok = listo; FIX.tot = listo.length; FIX.auto = true; pintarFix(); return clave ? `Comprobé la pauta y corregí ${nq(clave, "respuesta", "respuestas")}.` : rev.n >= Q.length ? "Pauta comprobada ✓" : "Comprobé la pauta, pero faltaron preguntas. Usa «Comprobar pauta»."; }
/* Preguntas para el banco propio: solo se guardan las que la revisión resuelve igual que la pauta */
async function soloBuenas(L, B){ const est = String(B.est||"").trim(), f = {cfg:{asig:B.asig, curso:B.curso, plantilla:"ficha"}}, d = {niveles:[{nivel:"esperado", secciones:(est ? [{tipo:"texto", titulo:B.estT || "", contenido:est}] : []).concat(L.map(q=> ({tipo:q.tipo, titulo:"", consigna:"", items:[q.dato]})))}]}; f.data = d; const c = est ? 1 : 0, X = itemsRev(f); if(!X.length) return L;
  const R = await resuelve(f, d, X), D = X.map(x=>{ const r = R.get(x.id), z = r ? juzgar(x, r) : null; return fallasForma(x) ? {x, fija:1} : z && (z.otra || z.prob) ? {x, r:z} : null; }).filter(Boolean), dudas = D.filter(z=> z.r); let mal = D.filter(z=> z.fija); if(dudas.length) try{ mal = mal.concat(await confirmar(f, d, dudas)); }catch(e){ mal = D; } const M = new Set(mal.map(z=> z.x.si - c)); return L.filter((_, i)=> !M.has(i)); }
