/* Arreglo de preguntas con error.
   1) Lo que se corrige sin IA (banco de palabras, un «no» sin destacar) se arregla solo al abrir o cambiar la hoja.
   2) Lo demás se arregla pregunta por pregunta: viaja solo la que tiene el error, se comprueba y se muestra qué cambió.
   3) Si después de tres intentos el error sigue, la pregunta queda como estaba y se dice por qué. */
const FIX = {id:"", ok:[], no:{}, tot:0, av:null};
const huecosDe = (t)=> (String(t||"").match(/_{2,}|\.{4,}|…/g) || []).length;
/* Con dos o más espacios la respuesta trae varias palabras: cada una se busca por separado en el banco */
function piezasDe(it){ const n = huecosDe(it.texto), r = String(it.respuesta||"").trim(); if(n < 2) return [r]; const p = r.split(/\s*(?:[,;\/|–]|\s-\s|\sy\s)\s*/).filter(Boolean); return p.length === n ? p : [r]; }
const faltanBanco = (s, it)=>{ const b = new Set((s.banco||[]).map(planoTxt)); return b.size && !b.has(planoTxt(it.respuesta)) ? piezasDe(it).filter(x=> planoTxt(x) && !b.has(planoTxt(x))) : []; };
function arreglarBanco(s){ if(s.tipo !== "completar" || !(s.banco||[]).length) return 0; let n = 0; const usa = new Set(s.items.flatMap(it=> [it.respuesta].concat(piezasDe(it)).map(planoTxt))), raiz = (t)=> planoTxt(t).replace(/^(el|la|los|las|un|una|unos|unas) /, "").replace(/(es|s)$/, "");
  s.items.forEach(it=> faltanBanco(s, it).forEach(x=>{ const k = s.banco.findIndex(w=> !usa.has(planoTxt(w)) && raiz(w) === raiz(x)); if(k >= 0) s.banco[k] = x; else { s.banco.push(x); s.banco = barajar(s.banco, hash(s.banco.join())); } n++; })); return n; }
const RE_NO = /((?:cuáles|cuál|qué)(?![a-záéíóúñ])[^.?!¿]*?\s)no(?=\s+(?:es|son|corresponde|pertenece|forma|está|están|debe|deben|se)\b)/i;
const conNO = (t)=> /\bNO\b/.test(t) ? t : String(t).replace(RE_NO, "$1NO");
function arreglarForma(d){ let n = nombrarTextos(d); (d.niveles||[]).forEach(nv=> (nv.secciones||[]).forEach(s=>{ n += arreglarBanco(s); if(s.tipo === "seleccion") s.items.forEach(it=>{ const t = conNO(it.pregunta); if(t !== it.pregunta){ it.pregunta = t; n++; } }); })); return n; }
/* No toca la fila B, las pruebas del profesor ni una prueba que ya tiene fila B. Conserva la revisión de respuestas */
function arreglarSolo(f){ if(!f || !f.data || f.filaDe || f.mant || (f.cfg||{}).mant || filaBde(f)) return 0; const v = revVigente(f), n = arreglarForma(f.data); if(n){ if(v) f.rev.sello = selloRev(f); guardarFicha(); } return n; }

/* ---------- Detección ---------- */
const refI = (x)=> `${x.ni}|${x.si}|${x.i}`;
const itemEn = (d, x)=> (((d.niveles[x.ni]||{}).secciones||[])[x.si]||{items:[]}).items[x.i];
/* Junta los detalles de una misma pregunta */
function agruparFallas(L){ const M = new Map(); L.forEach(x=>{ const k = x.ind ? "ind|" + x.t : refI(x); if(!M.has(k)) M.set(k, {k, ind:!!x.ind, ni:x.ni, si:x.si, i:x.i, donde:x.donde, t:x.t, m:[], a:[]}); const g = M.get(k); g.m.push(x.m); if(x.a) g.a.push(x.a); }); return [...M.values()]; }
const erroresForma = (f)=> itemsRev(f).map(x=> ({ni:x.ni, si:x.si, i:x.i, donde:nomRev(f, x), t:enunciado(x.it), m:fallasForma(x), a:""})).filter(x=> x.m);
const fallasDe = (f)=> agruparFallas(erroresForma(f).concat(barrerasDe(f)));

/* ---------- Arreglo con IA ---------- */
const CAMPOS_FIX = {seleccion:["pregunta","opciones","correcta"], vf:["afirmacion","respuesta"], completar:["texto","respuesta"], abierta:["pregunta","respuesta"]};
const FORMA_FIX = {seleccion:'{"n":1,"pregunta":"...","opciones":["..."],"correcta":0,"clave":"copia exacta de la correcta","errores":["por qué se equivoca quien marca cada una; vacío en la correcta"]}', vf:'{"n":1,"afirmacion":"...","respuesta":true}', completar:'{"n":1,"texto":"Oración con ____ donde va la palabra","respuesta":"palabra"}', abierta:'{"n":1,"pregunta":"...","respuesta":"respuesta esperada"}'};
/* Medidas concretas: con «hazlo más corto» la IA suele dejarlo casi igual */
function medidaFix(f, s, it){ const L = [], tope = TOPE_ORACION[nivelDeCurso(f.cfg.curso)] || 42; if(["seleccion","vf","completar","abierta"].includes(s.tipo)) L.push(`cada oración del enunciado con ${tope - 4} palabras o menos`);
  if(s.tipo === "seleccion" && !it.figOps){ const l = it.opciones.map(o=> String(o).trim().length), otras = l.filter((_, k)=> k !== it.correcta), c = l[it.correcta] || 0, r = Math.max(0, ...otras); L.push(`${it.opciones.length} alternativas, todas distintas y con contenido`); if(c > 45 && c > r * 1.7) L.push(`la correcta tiene ${c} letras y la más larga de las otras ${r}: déjalas todas entre ${Math.max(20, Math.round(r * .8))} y ${Math.round(Math.max(r * 1.3, 40))} letras`); }
  return L.join("; "); }
/* El texto al que pertenece la pregunta: el último que aparece antes de ella */
const textoDe = (nv, si)=>{ for(let k = si - 1; k >= 0; k--) if(nv.secciones[k].tipo === "texto") return nv.secciones[k]; return null; };
const RE_SINDATO = /(?:no (?:est[aá]|aparece|figura|se (?:menciona|entrega|encuentra|puede responder))|falta)[^.]*(?:texto|lectura|informaci[oó]n|hoja)|(?:texto|lectura)[^.]*no (?:\w+ )?(?:dice|menciona|entrega|explica|indica|contiene|aborda|habla|da)\b|informaci[oó]n[^.]*no (?:est[aá]|aparece)/i;
/* Cuando el arreglo no resulta, la pregunta misma es el problema: se escribe otra en su lugar */
const RE_OTRA = /al resolverla la respuesta|m[aá]s de una|ambigu|opini[oó]n|no trae ninguna|ninguna (?:alternativa )?(?:es )?correcta|sin cambios/i, REEMP = new Set();
const esReemp = (q, motivos)=> !q.ind && (REEMP.has(q.k + "¦" + q.t) || RE_OTRA.test(motivos[q.k] || "") || /Depende de la opini[oó]n/.test(q.m.join(" ")));
function promptFix(f, d, Q, motivos){ const lect = lecturasDe(d, Q.map(q=> q.ni)), T = new Set();
  const li = Q.map((q, k)=>{ if(q.ind){ T.add(q.tipo); return `${k + 1}. PREGUNTA NUEVA de tipo "${q.tipo}" que evalúe este indicador: «${q.t}». No repitas las que ya están.`; } const s = d.niveles[q.ni].secciones[q.si], it = s.items[q.i], o = {}; T.add(s.tipo); if(esReemp(q, motivos)){ const te = textoDe(d.niveles[q.ni], q.si); return `${k + 1}. (${s.tipo}) REEMPLAZA esta pregunta por OTRA DISTINTA: «${enunciado(it)}». No la arregles ni la repitas con otras palabras: el problema es lo que pregunta.${te ? `\n   Va después del texto${te.titulo ? ` «${te.titulo}»` : ""}. Primero elige una oración de ese texto; después pregunta algo que esa oración responda sin discusión (qué ocurre, por qué, quién, cuándo, para qué, qué significa una palabra ahí). Las otras alternativas deben ser claramente falsas según el texto.` : " Debe tener una sola respuesta, que nadie pueda discutir."} No preguntes por opiniones, gustos ni por qué parte se podría quitar.${it.hab ? `\n   Habilidad: ${it.hab}, si se puede.${HAB_LEC.test(it.hab) ? ' Agrega "hab" con la que de verdad mide la nueva: Localizar, Interpretar y relacionar o Reflexionar.' : ""}` : ""}${it.fig && figSVG(it.fig) ? `\n   Lleva este dibujo, que no cambia: ${figSVG(it.fig).desc}` : ""}\n   YA SE PREGUNTA (no repetir): ${s.items.filter(z=> z !== it).map(enunciado).join(" | ").slice(0, 900)}\n   DEBE CUMPLIR: ${medidaFix(f, s, it)}${motivos[q.k] ? `\n   EL INTENTO ANTERIOR NO SIRVIÓ: ${motivos[q.k]}` : ""}`; } CAMPOS_FIX[s.tipo].forEach(c=> o[c] = it[c]); const tx_ = textoDe(d.niveles[q.ni], q.si), sinD = !!tx_ && RE_SINDATO.test(q.m.join(" "));
    return `${k + 1}. (${s.tipo}) ${JSON.stringify(o)}${it.fig && figSVG(it.fig) ? `\n   Lleva este dibujo, que no cambia: ${figSVG(it.fig).desc}` : ""}${it.ind ? `\n   Indicador que evalúa: ${it.ind}` : ""}${tx_ && tx_.titulo ? `\n   Va después del texto «${tx_.titulo}».` : ""}\n   ERROR: ${q.m.join(" ")}${q.a.length || sinD ? "\n   QUÉ HACER: " + q.a.concat(sinD ? [`cambia la pregunta por otra que sí se responda con el texto${tx_.titulo ? ` «${tx_.titulo}»` : " que va antes"}, del mismo indicador. Primero elige la oración o las pistas del texto que sostienen la correcta y después escribe la pregunta y las alternativas`] : []).join("; ") : ""}\n   DEBE CUMPLIR: ${medidaFix(f, s, it)}${motivos[q.k] ? `\n   TU INTENTO ANTERIOR NO SIRVIÓ: ${motivos[q.k]}` : ""}`; });
  return `Eres docente de ${f.cfg.asig} en Chile, curso ${f.cfg.curso}. Corrige SOLO el error indicado en cada pregunta de «${d.titulo}». Conserva lo que evalúa, su dificultad y el tema. Las que dicen REEMPLAZA se cambian completas.
${lect ? `\nTEXTO QUE LEE EL ESTUDIANTE (las respuestas deben coincidir con él):\n"""${lect}"""\n` : ""}
PREGUNTAS CON ERROR:
${li.join("\n")}
${Q.some(q=> q.ind) ? "\nYA SE PREGUNTA:\n" + d.niveles.flatMap(nv=> nv.secciones.flatMap(s=> (s.items||[]).map(enunciado))).filter(Boolean).slice(0, 40).map(t=> "- " + t).join("\n") + "\n" : ""}
Reglas:
${REGLA_ITEM}
- Contenido correcto y español de Chile. En alternativas hay una sola correcta, "correcta" es su índice desde 0 y "clave" copia su texto. Resuelve la pregunta antes de escribirla.
- Se responde con los textos que están arriba: no nombres otros. No nombres imágenes, ni gráficos que no estén aquí.
Responde SOLO con JSON: {"items":[${[...T].map(t=> FORMA_FIX[t]).join(", ")}]}. En "n" va el número de la pregunta. Incluye todas.`; }
/* Pone la pregunta corregida en la copia y devuelve por qué no sirve, o "" si quedó bien */
function ponFix(f, d, q, r){ const s = q.ind ? d.niveles[q.ni].secciones[q.si] : d.niveles[q.ni].secciones[q.si], v = q.ind ? null : s.items[q.i]; if(!r) return "no llegó la corrección.";
  const n = normSec({tipo:s.tipo, items:[Object.assign({}, r, {fig:undefined, figOps:undefined, falta_img:undefined, fi:undefined})]}), z = n && n.tipo === s.tipo && n.items && n.items[0]; if(!z) return "la corrección llegó incompleta.";
  const w = q.ind ? Object.assign({}, z, {ind:q.t}) : Object.assign({}, v); if(!q.ind){ CAMPOS_FIX[s.tipo].forEach(c=>{ if(c === "opciones" && v.figOps) return; if(c === "correcta" && v.figOps) return; if(z[c] !== undefined && z[c] !== "") w[c] = z[c]; }); if(s.tipo === "seleccion" && JSON.stringify(w.opciones) !== JSON.stringify(v.opciones)){ if((z.errores||[]).length === w.opciones.length) w.errores = z.errores; else delete w.errores; } }
  if(v && HAB_LEC.test(v.hab || "") && HAB_LEC.test(r.hab || "")) w.hab = r.hab;
  if(s.tipo === "seleccion"){ w.pregunta = conNO(w.pregunta); const pide = q.ind ? 3 : Math.max(3, v.opciones.length); if(w.opciones.length < pide) return `deben ser ${pide} alternativas.`; if(v && v.opciones.length >= 3 && w.opciones.length !== v.opciones.length) return `deben ser ${v.opciones.length} alternativas.`; }
  if(s.tipo === "abierta" && v && w.respuesta !== v.respuesta) delete w.pauta3; // la pauta por niveles ya no calza
  if(pideImg(enunciado(w)).length && !(v && pideImg(enunciado(v)).length)) return "pide mirar una imagen que no está.";
  if(!q.ind && CAMPOS_FIX[s.tipo].every(c=> JSON.stringify(w[c]) === JSON.stringify(v[c]))) return "la IA la devolvió sin cambios.";
  const antes = s.items.slice(), banco = (s.banco||[]).slice(); if(q.ind) s.items.push(w); else s.items[q.i] = w;
  if(v && s.tipo === "completar" && banco.length && planoTxt(v.respuesta) !== planoTxt(w.respuesta) && !s.items.some(x=> planoTxt(x.respuesta) === planoTxt(v.respuesta))) s.banco = banco.filter(b=> planoTxt(b) !== planoTxt(v.respuesta)); arreglarBanco(s);
  const i = q.ind ? s.items.length - 1 : q.i, sig = fallasDe({cfg:f.cfg, data:d}).filter(x=> q.ind ? (x.ind && x.t === q.t) || (x.ni === q.ni && x.si === q.si && x.i === i) : x.ni === q.ni && x.si === q.si && x.i === q.i);
  if(sig.length){ s.items = antes; if(s.banco) s.banco = banco; return sig[0].m.join(" "); }
  if(q.ind){ if(s.puntaje && antes.length) s.puntaje = Math.round(s.puntaje / antes.length * s.items.length * 10) / 10; q.i = i; } return ""; }
/* La IA resuelve las corregidas sin ver la pauta. Devuelve {clave: motivo} con las que no calzan, o null si no se pudo comprobar */
async function resolverFix(f, d, Q){ const X = itemsRev({cfg:f.cfg, data:d}).filter(x=> Q.some(q=> refI(q) === refI(x))); if(!X.length) return {}; X.forEach(x=>{ x.pis = conPista(f, x); }); const lect = lecturasDe(d, X.map(x=> x.ni));
  let j; try{ j = extraerJSON(await llamarGemini(`Resuelve estas preguntas de ${f.cfg.asig}, ${f.cfg.curso}, con cuidado y por tu cuenta: primero razona en "por" y después elige "resp".
${REGLA_REV}
${lect ? `Responde según lo que dice la hoja:\n"""${lect}"""\n` : ""}${X.map((x, k)=> `[${k + 1}] ${esInfer(x) ? "(INFERENCIA) " : ""}` + (x.tipo === "seleccion" ? `${x.it.pregunta}${figSVG(x.it.fig) ? ` [Dibujo: ${figSVG(x.it.fig).desc}]` : ""}\n${x.it.opciones.map((o, i)=> `   ${"ABCDEFGH"[i]}) ${x.it.figOps ? "[Dibujo: " + (figSVG(x.it.figOps[i])||{desc:o}).desc + "]" : o}`).join("\n")}` : x.tipo === "vf" ? `Verdadero o falso. ${x.it.afirmacion}` : `Completar. ${x.it.texto} (palabras posibles: ${(x.s.banco||[]).join(", ") || "libre"})`)).join("\n")}
${PIDE_PIS(X)}Responde SOLO con JSON: {"r":[{"id":1,"por":"razón breve",${X.some(x=> x.pis) ? '"pista":"palabras copiadas del texto",' : ""}"resp":"B","tambien":"","problema":""}]}. En "resp" va la letra, "V" o "F", o la palabra que completa.`, null, {temp:0.1})); }catch(e){ return null; }
  const R = new Map((Array.isArray(j) ? j : j.r || []).map(r=> [+r.id, r])), out = {}; if(!R.size) return null;
  X.forEach((x, k)=>{ const r = R.get(k + 1), q = Q.find(y=> refI(y) === refI(x)); if(!r) return; const mia = respRev(x), o = String(r.resp ?? "").trim(), otra = x.tipo === "seleccion" ? (o.match(/^\W*([A-H])\b/i) || [,""])[1].toUpperCase() : x.tipo === "vf" ? (/^v/i.test(o) ? "V" : /^f/i.test(o) ? "F" : "") : "", p = juzgar(x, r).prob;
    if(p) out[q.k] = p; else if(otra && otra !== mia) out[q.k] = `al resolverla la respuesta fue ${otra} y la pauta decía ${mia}.`; });
  return out; }
const fotoItem = (s, it)=> s.tipo === "seleccion" ? {t:it.pregunta, r:`${(LET[it.correcta]||"?")}) ${(it.opciones||[])[it.correcta] || ""}`, o:(it.opciones||[]).map((x, i)=> `${LET[i]}) ${x}`)} : s.tipo === "vf" ? {t:it.afirmacion, r:it.respuesta ? "Verdadero" : "Falso"} : {t:enunciado(it), r:it.respuesta || ""};
/* L: preguntas agrupadas. Arregla en una copia y solo pasa a la hoja lo comprobado */
async function arreglarPreguntas(L, op = {}){ const f = st.ficha; if(!f || !L.length) return; const tapa = op.fondo ? ()=>{} : cargando, t0 = Date.now(), era = JSON.stringify(f.data), d = JSON.parse(JSON.stringify(f.data)), hechas = [], motivos = {}, antesDe = {}, revOk = revVigente(f);
  if(FIX.id !== f.id) Object.assign(FIX, {id:f.id, no:{}}); FIX.ok = []; FIX.av = null; FIX.auto = !!op.auto; L.forEach(q=>{ const c = q.k + "¦" + q.t; if(FIX.no[c] && RE_OTRA.test(FIX.no[c])) REEMP.add(c); delete FIX.no[c]; });
  /* un indicador sin pregunta necesita una parte donde ponerla */
  L.forEach(q=>{ if(!q.ind) { antesDe[q.k] = fotoItem(d.niveles[q.ni].secciones[q.si], itemEn(d, q)); return; } const N = d.niveles.map((nv, ni)=> ({nv, ni})).sort((a, b)=> (b.nv.nivel === "esperado") - (a.nv.nivel === "esperado")); for(const t of ["seleccion","vf","abierta","completar"]) for(const {nv, ni} of N){ const si = nv.secciones.findIndex(s=> s.tipo === t && s.items.length); if(si >= 0 && q.tipo == null) Object.assign(q, {tipo:t, ni, si, i:-1}); } });
  let P = L.filter(q=> !q.ind || q.tipo), sinVer = false, red = ""; L.filter(q=> q.ind && !q.tipo).forEach(q=> motivos[q.k] = "la hoja no tiene una parte con preguntas donde agregarla.");
  /* primero, lo que no necesita IA */
  arreglarForma(d); const F0 = new Set(fallasDe({cfg:f.cfg, data:d}).map(x=> x.k)); P = P.filter(q=>{ if(q.ind || q.rev || F0.has(q.k)) return true; hechas.push(q); return false; });
  const guarda = ()=>{ if(!hechas.length) return;
    /* en segundo plano: si el profesor cambió la hoja mientras tanto, manda lo suyo */
    if(op.fondo && (JSON.stringify(f.data) !== era || document.body.classList.contains("editando"))){ hechas.splice(0).forEach(q=> motivos[q.k] = "cambiaste la hoja mientras la corregía."); return; } recordarAntes(f); f.data = d; if(revOk){ hechas.forEach(q=> f.rev.difs.forEach(x=>{ if(!q.ind && refI(x) === refI(q)) x.ok = "ia"; })); if(!sinVer) f.rev.sello = selloRev(f); } guardarFicha(); };
  const cierra = ()=>{ guarda(); const antes_ = op.listo || []; FIX.tot = L.length + antes_.length; FIX.sinVer = sinVer; FIX.ok = antes_.concat(hechas.map(q=> ({donde:q.ind ? "Pregunta nueva" : q.donde, m:q.m.join(" "), a:antesDe[q.k] || null, b:fotoItem(d.niveles[q.ni].secciones[q.si], itemEn(d, q))}))); const no = L.filter(q=> !hechas.includes(q)); no.forEach(q=> FIX.no[q.k + "¦" + q.t] = red || motivos[q.k] || "la corrección no sirvió.");
    if(!hechas.length && !op.callado) FIX.av = {ok:false, t:`${no.length === 1 ? "La pregunta sigue igual" : "Las preguntas siguen igual"} que antes. ${red || (no.length === 1 ? "Motivo: " + (motivos[no[0].k] || "la corrección no sirvió.") : "En cada una está el motivo.")} Puedes intentarlo otra vez, editarla o eliminarla.`};
    if(st.ficha === f && vistaActual === "ficha"){ pintarHoja(); const z = $("#fixZona"); if(z && z.innerHTML && !op.callado) z.scrollIntoView({behavior:"smooth", block:"center"}); }
    if(!op.callado) toast(!no.length ? (hechas.length === 1 ? "Pregunta arreglada ✓" : `${hechas.length} preguntas arregladas ✓`) : hechas.length ? `Arreglé ${hechas.length} de ${L.length}. Mira las que faltan.` : red || "No se pudo arreglar. Mira el motivo en el aviso.", 4500); };
  const pasa = (txt)=>{ const j = extraerJSON(txt) || {}, R = (Array.isArray(j) ? j : j.items || j.preguntas || (j.pregunta || j.afirmacion || j.texto ? [j] : [])).filter(r=> r && typeof r === "object"), M = new Map(R.map((r, k)=> [+r.n || k + 1, r])), bien = [];
    /* A veces la IA numera con el número de la hoja (26) y no con el de la lista (1): si llegaron todas, se toman en orden */
    if(R.length === P.length && P.some((_, k)=> !M.has(k + 1))){ M.clear(); R.forEach((r, k)=> M.set(k + 1, r)); } P.forEach((q, k)=>{ const ant = q.ind ? null : JSON.stringify(d.niveles[q.ni].secciones[q.si]), m = ponFix(f, d, q, M.get(k + 1)); if(m) motivos[q.k] = m; else { q._ant = ant; bien.push(q); } }); return bien; };
  if(!P.length){ cierra(); return; }
  if(!ajustes.clave){ abrirManual(promptFix(f, d, P, {}), false, "Arreglar con Claude o ChatGPT", (txt)=>{ hechas.push(...pasa(txt)); sinVer = true; cierra(); }); return; }
  try{ for(let v = 1; v <= 3 && P.length && !(op.auto && v > 1 && Date.now() - t0 > 45000); v++){ tapa(true, P.length === 1 ? "Arreglando la pregunta…" : `Arreglando ${P.length} preguntas…`, v === 1 ? "Solo cambia la que tiene el error" : `No quedó bien: intento ${v} de 3, con otra pregunta`);
      let bien; let tx; try{ tx = await llamarGemini(promptFix(f, d, P, motivos), null, {temp:v === 1 ? 0.3 : 0.5}); }catch(e){ red = textoError(e); break; } try{ bien = pasa(tx); }catch(e){ P.forEach(q=> motivos[q.k] = "la respuesta llegó incompleta."); continue; }
      if(bien.length){ tapa(true, "Comprobando que quedó bien…", "Se resuelve sin mirar la pauta"); const mal = await resolverFix(f, d, bien); if(mal === null) sinVer = true;
        else bien = bien.filter(q=>{ if(!mal[q.k]) return true; motivos[q.k] = mal[q.k]; const s = d.niveles[q.ni].secciones[q.si]; if(q.ind){ const n = s.items.length; s.items.splice(q.i, 1); if(s.puntaje) s.puntaje = Math.round(s.puntaje / n * (n - 1) * 10) / 10; bien.concat(hechas).forEach(o=>{ if(o !== q && o.ind && o.ni === q.ni && o.si === q.si && o.i > q.i) o.i--; }); q.i = -1; } else { const o = JSON.parse(q._ant); s.items[q.i] = o.items[q.i]; arreglarBanco(s); } return false; }); }
      hechas.push(...bien); P = P.filter(q=> !bien.includes(q)); } }
  finally{ tapa(false); }
  cierra(); }

/* ---------- Avisos ---------- */
/* Resultado de cualquier cambio con IA: queda a la vista hasta que se toca «Entendido» */
function avisoHoja(f, ok, t, tit){ if(!f) return; if(FIX.id !== f.id) Object.assign(FIX, {id:f.id, no:{}}); FIX.ok = []; FIX.av = {ok, t, tit}; if(st.ficha === f && vistaActual === "ficha"){ pintarFix(); const z = $("#fixZona"); if(z) z.scrollIntoView({behavior:"smooth", block:"center"}); } }
const textoError = (e)=> { const t = esErrorRed(e) ? SIN_RED : String(e && e.message || e || "").trim(); return t + (/[.!?”]$/.test(t) ? "" : "."); };
/* Qué cambió entre dos versiones de la hoja, contado por partes y preguntas */
function difHoja(a, b){ const P = (d)=> (d.niveles||[]).flatMap(nv=> nv.secciones.flatMap(s=> (s.items||[]).map(it=> nv.nivel + JSON.stringify(typeof it === "string" ? it : [enunciado(it), it.opciones||0, it.correcta ?? it.respuesta])))), A = P(a), B = P(b), sa = new Set(A), sb = new Set(B), nue = B.filter(x=> !sa.has(x)).length, fue = A.filter(x=> !sb.has(x)).length, tx = (v)=> String(v ?? "").replace(/\s+/g, " ").trim(), limpia = (d)=> JSON.stringify([tx(d.titulo), tx(d.objetivo), ((d.ticket||{}).items||[]).map(x=> [tx(x.q), x.ops||0, tx(x.resp)]), (d.niveles||[]).map(nv=> [nv.nivel, nv.secciones.map(s=> [s.tipo, tx(s.titulo), tx(s.consigna), tx(s.contenido), s.fig ? s.fig.dib : 0, s.puntaje||0, s.banco||0, s.palabras||0, s.columnas||0, s.filas||0, (s.pares||[]).map(p=> [tx(p.a), tx(p.b)]), (s.items||[]).map(it=> typeof it === "string" ? tx(it) : [tx(enunciado(it)), it.opciones||0, it.correcta ?? it.respuesta ?? 0, it.lineas||0, it.fig ? it.fig.dib : 0])])])]);
  if(limpia(a) === limpia(b)) return ""; const c = Math.min(nue, fue), mas = nue - c, men = fue - c, t = [c ? `cambié ${nq(c, "pregunta", "preguntas")}` : "", mas ? `agregué ${nq(mas, "pregunta", "preguntas")}` : "", men ? `quité ${nq(men, "pregunta", "preguntas")}` : ""].filter(Boolean);
  const s = t.length ? yLista(t) : "cambié textos o partes de la hoja, sin tocar las preguntas"; return s[0].toUpperCase() + s.slice(1) + "."; }
const motivoFix = (q)=> FIX.id === (st.ficha||{}).id && FIX.no[q.k + "¦" + q.t] ? `<p class="fx-no"><b>No quedó arreglada:</b> ${esc(FIX.no[q.k + "¦" + q.t])} La pregunta sigue como estaba. Prueba otra vez, edítala o elimínala.</p>` : "";
const unicaItem = (f, x)=> f.data.niveles[x.ni].secciones.reduce((a, s)=> a + (s.items || s.pares || s.palabras || []).length, 0) <= 1;
/* Los mismos dos botones en todos los avisos: Eliminar y Arreglar con IA */
const botFix = (f, q, k, z)=> f.filaDe ? "" : `<div class="fila2 fx-b">${q.ind ? "" : `<button type="button" class="btn sec" data-fe="${k}" data-fz="${z}" ${unicaItem(f, q) ? "disabled" : ""}>Eliminar</button>`}<button type="button" class="btn pri" data-fa="${k}" data-fz="${z}">${!q.ind && RE_OTRA.test(FIX.no[q.k + "¦" + q.t] || "") ? "Cambiar por otra" : "Arreglar con IA"}</button></div>`;
const LFIX = {};
function activarFix(z, zona, L){ LFIX[zona] = L; z.querySelectorAll(`[data-fz="${zona}"]`).forEach(b=> b.onclick = ()=>{ const f = st.ficha, D = b.dataset; if("fa" in D){ arreglarPreguntas([Object.assign({}, LFIX[zona][+D.fa])]); return; } if("ft" in D){ arreglarPreguntas(LFIX[zona].map(q=> Object.assign({}, q))); return; }
    const q = LFIX[zona][+D.fe]; if(confirm("¿Eliminar esta pregunta?")) eliminarConRev(f, q); }); }
/* Al eliminar una pregunta, la revisión de las demás se conserva */
function eliminarConRev(f, q){ const v = revVigente(f), s = f.data.niveles[q.ni].secciones[q.si], sola = s.items.length === 1; eliminarPreguntas(f, [{ni:q.ni, si:q.si, i:q.i}]); if(!v) return;
  f.rev.difs = f.rev.difs.filter(x=> refI(x) !== refI(q)); f.rev.difs.forEach(x=>{ if(x.ni !== q.ni) return; if(sola && x.si > q.si) x.si--; else if(x.si === q.si && x.i > q.i) x.i--; }); f.rev.n--; f.rev.tot--; f.rev.sello = selloRev(f); guardarFicha(); pintarHoja(); }
const itemFixHTML = (f, q, k, z)=> `<div class="rev-it"><small>${esc(q.donde)}</small><p><b>${esc(q.t)}</b></p>${q.m.map(m=> `<p>${esc(m)}</p>`).join("")}${motivoFix(q)}${botFix(f, q, k, z)}</div>`;
function pintarFix(){ pintarFondo(); let z = $("#fixZona"); const a = $("#revZona"), f = st.ficha; if(!a) return; if(!z){ z = document.createElement("div"); z.id = "fixZona"; a.before(z); }
  if(!f || FIX.id !== f.id || (!FIX.ok.length && !FIX.av) || document.body.classList.contains("editando")){ z.innerHTML = ""; return; }
  if(!FIX.ok.length){ const v = FIX.av; z.innerHTML = `<div class="rev ${v.ok ? "bien" : "mal"}"><b>${esc(v.tit || (v.ok ? "✓ Cambio hecho" : "No se pudo cambiar"))}</b><p>${esc(v.t)}</p><button type="button" class="btn sec full" id="fxOk">Entendido</button></div>`; $("#fxOk").onclick = ()=>{ v.visto = true; FIX.av = null; pintarFix(); }; return; }
  const n = FIX.ok.length, C = (t, x, y)=> `<p class="fx-${t}"><b>${t === "a" ? "Antes" : "Ahora"}:</b> ${esc(x.t)}</p>${x.o && y && y.o && x.o.join() !== y.o.join() || (x.o && !y) ? `<p class="fx-o">${x.o.map(esc).join("<br>")}</p>` : ""}`;
  z.innerHTML = `<div class="rev bien"><b>✓ ${n === FIX.tot ? (FIX.auto ? `Al comprobar la pauta corregí ${nq(n, "pregunta", "preguntas")}` : n === 1 ? "Pregunta arreglada" : `${n} preguntas arregladas`) : `Arreglé ${n} de ${FIX.tot}`}</b>${FIX.auto ? "<details><summary>Ver qué cambió</summary>" : ""}${FIX.ok.map(x=> `<div class="rev-it"><small>${esc(x.donde)}</small><p>Tenía este error: ${esc(x.m)}</p>${x.a && x.a.t === x.b.t && x.a.r === x.b.r && String(x.a.o) === String(x.b.o) ? `<p>Se corrigió la parte sin cambiar la pregunta.</p>` : `${x.a ? C("a", x.a, x.b) : ""}${C("b", x.b, x.a)}`}${x.b.r ? `<p><b>Respuesta en la pauta:</b> ${esc(x.b.r)}</p>` : ""}</div>`).join("")}${FIX.auto ? "</details>" : ""}${FIX.sinVer ? `<p>No pude comprobar las respuestas: míralas en la pauta antes de imprimir.</p>` : ""}<button type="button" class="btn sec full" id="fxOk">Entendido</button></div>`;
  $("#fxOk").onclick = ()=>{ FIX.ok = []; pintarFix(); }; }
