/* Guías que se corrigen con foto: llevan hoja de respuestas como el SIMCE y el resultado sale por indicador de evaluación.
   Usan el mismo Corrector de las pruebas. En una guía se muestra el logro; la nota es opcional. */
const MIN_FOTO = 5; // PL_FOTO está en index.html
const esGuiaF = (f)=> !!(f && f.cfg && f.cfg.hojaF && !esEval(f.cfg.plantilla));
const puedeFoto = (f)=> !!f && PL_FOTO.includes(f.cfg.plantilla) && !f.filaDe;
const conTE = (f, nv)=> esPruebaF(f, nv) || esGuiaF(f) || esLC(f);
const cerradas = (nv)=> nv.secciones.flatMap(s=> s.tipo === "seleccion" || s.tipo === "vf" ? s.items : []);
const conInd = (nv)=> nv.secciones.flatMap(s=> NUMERADOS.includes(s.tipo) ? s.items : []);
const textoGuiaF = (f, nv)=>{ if(esMM(f)) return "Resuelve cada problema en el espacio. Marca cada respuesta en la Hoja de respuestas, que está al final, rellenando el círculo completo."; if(esLC(f)) return "Lee el texto con calma. Marca cada respuesta en la Hoja de respuestas, que está al final, rellenando el círculo completo."; const Q = preguntasNum(f, nv).filter(x=> x.tipo === "seleccion" || x.tipo === "vf"), T = [Q.some(x=> x.tipo === "seleccion") ? "con alternativas" : "", Q.some(x=> x.tipo === "vf") ? "de verdadero o falso" : ""].filter(Boolean).join(" y "), i = String(nv.instrucciones||"").trim();
  return `${i ? i + (/[.!?]$/.test(i) ? " " : ". ") : ""}Las preguntas ${T} se marcan en la Hoja de respuestas, que está al final: busca el número de la pregunta y rellena el círculo completo. Lo demás se responde en esta guía.`; };

/* Indicadores que puede medir la guía: los que declara; si no declara, los de sus OA */
async function indsGuia(f){ const L = (f.data.indicadores||[]).map(x=> String(x).trim()).filter(indValido); if(L.length) return [...new Set(L)].slice(0, 8);
  const M = (f.cfg.oas||[]).flatMap(o=> o.i||[]); if(M.length) return [...new Set(M)].slice(0, 10);
  try{ const cu = await curriculo(f.cfg.asig), nv = cu && cu.niveles[nivOA(f.cfg)], N = numsOA(f.data.oa).map(Number); return [...new Set(((nv && nv.oas) || []).filter(o=> o.k !== "actitud" && N.includes(+numOA(o.c))).flatMap(o=> indsDeOA(f.cfg.asig, nivOA(f.cfg), o)))].slice(0, 12); }catch(e){ return []; } }
/* Sin IA: solo se asigna cuando la pregunta comparte dos o más palabras del contenido con un único indicador. Lo dudoso queda sin indicador */
function indLocal(t, L){ const a = new Set(raizInd(t)), P = L.map(x=> [...new Set(raizInd(x))].filter(w=> a.has(w)).length), m = Math.max(0, ...P); return m > 1 && P.filter(p=> p === m).length === 1 ? L[P.indexOf(m)] : ""; }
/* Deja en cada pregunta el indicador que mide. Devuelve cuántas quedaron sin indicador; -1 si no hay indicadores para el tema */
async function ponInds(f){ const L = await indsGuia(f); if(!L.length) return -1;
  const de = new Map(L.map(t=> [nrmInd(t), t])), X = f.data.niveles.flatMap(conInd); X.forEach(it=> it.ind = de.get(nrmInd(it.ind)) || "");
  if(L.length === 1) X.forEach(it=> it.ind = L[0]);
  const F = X.filter(it=> !it.ind || !it.hab); if(F.length){
    { if(ajustes.clave && navigator.onLine) try{ const H = habsLista(f.cfg.asig);
        const j = extraerJSON(await llamarGemini(`Eres experto en evaluación escolar en Chile. Material de ${f.cfg.asig}, ${f.cfg.curso}: «${f.data.titulo}».
Indicadores de evaluación:
${L.map((t, i)=> `${i + 1}. ${t}`).join("\n")}
Preguntas:
${F.map((it, i)=> `${i + 1}) ${sinEmoji(enunciado(it))}${(it.opciones||[]).length && !it.figOps ? " [" + it.opciones.join(" / ") + "]" : ""}`).join("\n")}
Para cada pregunta di qué indicador permite observar (su número) y qué habilidad exige, exactamente una de: ${H.join(", ")}. Si una pregunta no mide ninguno de esos indicadores, usa 0: no fuerces.
Responde solo JSON: {"p":[{"n":1,"i":1,"h":"${H[0]}"}]} con las ${F.length} preguntas.`, null, {json:true, temp:.1})) || {};
        (j.p || []).forEach(z=>{ const it = F[(+z.n || 0) - 1]; if(!it) return; it._v = 1; if(!it.ind && L[+z.i - 1]) it.ind = L[+z.i - 1]; const h = habsValidas(f.cfg.asig, [z.h])[0]; if(h && !it.hab) it.hab = h; }); }catch(e){}
      F.forEach(it=>{ if(!it.ind && !it._v) it.ind = indLocal(enunciado(it) + " " + (it.opciones||[]).join(" "), L); delete it._v; }); } }
  /* El OA de cada pregunta sale de su indicador */
  const M = await mapaInd(f.cfg.asig, nivOA(f.cfg)), N = numsOA(f.data.oa); X.forEach(it=>{ const n = it.ind && (M[nrmInd(it.ind)] || (N.length === 1 ? +N[0] : 0)); if(n) it.oa = "OA " + n; });
  if(!(f.data.indicadores||[]).some(indValido)){ const u = [...new Set(X.map(it=> it.ind).filter(Boolean))].slice(0, 6); if(u.length) f.data.indicadores = u; }
  const C = f.data.niveles.flatMap(cerradas), n = C.filter(it=> !it.ind).length; f.data.sinInd = C.some(faltaF) && (ajustes.clave || n) ? C.length : 0; return n; }
const faltaF = (it)=> !it.ind || (!it.hab && !!ajustes.clave); // la habilidad la propone la IA

/* La indicación de cada parte dice dónde se marca. La original se guarda por si se quita la hoja de respuestas */
const CONS_F = {seleccion:"Elige la alternativa correcta y márcala en la hoja de respuestas.", vf:"Decide si cada oración es verdadera (V) o falsa (F) y márcalo en la hoja de respuestas."};
function consignasF(f){ const on = esGuiaF(f) && !esLC(f); f.data.niveles.forEach(nv=> nv.secciones.forEach(s=>{ if(!CONS_F[s.tipo]) return; const c = String(s.consigna||"");
  if(on){ if(/hoja de respuestas/i.test(c)) return; s.cons0 = c; const e = c.search(/\bEjemplo\s*:/i); s.consigna = CONS_F[s.tipo] + (e >= 0 ? "\n" + c.slice(e) : ""); } else if(s.cons0 != null){ s.consigna = s.cons0; delete s.cons0; } })); }
/* Activa o quita la hoja de respuestas en una guía ya creada */
async function alternarHojaF(f){
  if(f.cfg.hojaF){ f.cfg.hojaF = false; consignasF(f); guardarFicha(); pintarHoja(); toast("La guía quedó sin hoja de respuestas"); return; }
  const pocas = f.data.niveles.map((nv, ni)=> [ni, cerradas(nv).length]).filter(([, n])=> n < (esLC(f) ? 3 : MIN_FOTO)), sin = f.data.niveles.some(nv=> !cerradas(nv).length);
  if(pocas.length){ const hay = pocas[0][1], msj = `La foto lee preguntas de alternativas y de verdadero o falso, y esta guía ${hay ? `solo tiene ${hay}` : "no tiene"}. ¿Agregar 6 preguntas de alternativas sobre lo mismo?${hay && !sin ? " Cancelar = usar solo las que hay." : ""}`;
    if(confirm(msj)){ if(!ajustes.clave){ pedirClave(); return; } if(!await agregarCerradas(f, pocas.map(x=> x[0]))) return; } else if(sin) return; }
  f.cfg.hojaF = true; consignasF(f); guardarFicha(); cargando(true, "Preparando la hoja de respuestas…", "Reviso qué indicador y habilidad mide cada pregunta");
  let q = 0; try{ q = await ponInds(f); }finally{ cargando(false); } guardarFicha(); if(st.ficha === f) pintarHoja();
  toast(q < 0 ? "Lista la hoja de respuestas. Para ver el logro por indicador, agrega el OA de la guía." : q ? `Lista la hoja de respuestas. ${nq(q, "pregunta quedó", "preguntas quedaron")} sin indicador: puedes elegirlo en el Corrector.` : "Lista la hoja de respuestas: va al final de la guía, para imprimirla y fotografiarla.", 6000); }
async function agregarCerradas(f, N){ const rc = relojCarga("Creando las preguntas…", N.length), era = JSON.parse(JSON.stringify(f.data)); let ok = 0, m = "";
  try{ for(const ni of N){ const L = f.data.niveles[ni].secciones, o = {ni, si:L.length - 1, ac:"agregar", tipo:"seleccion", n:"6", txt:"Son para que el profesor compruebe qué logró cada estudiante. Repártelas entre los indicadores de la guía. Se responden con lo trabajado en ella."}; o.h = huellaParte(L[o.si]);
      try{ aplicarParte(f, o, await llamarGemini(promptParte(f, o))); ok++; }catch(e){ m = textoError(e); } }
    if(ok) await comprobarNueva(f, era); }finally{ rc.fin(); }
  if(ok < N.length && f.data.niveles.some(nv=> !cerradas(nv).length)){ avisoHoja(f, false, (m || "No se pudieron crear las preguntas.") + " La guía sigue sin hoja de respuestas."); toast(m || "No se pudieron crear las preguntas", 4500); return false; } return true; }
/* Al Corrector: antes se completa el indicador de las preguntas nuevas o cambiadas */
async function corregirFoto(f){ if(esGuiaF(f) && f.data.niveles.flatMap(cerradas).some(faltaF) && f.data.sinInd !== f.data.niveles.flatMap(cerradas).length){ cargando(true, "Preparando la pauta…", ""); try{ await ponInds(f); guardarFicha(); }finally{ cargando(false); } } pruebaAlCorrector(f); }

/* ---------- Resultados por indicador ---------- */
function logroIndG(pr, filas){ const I = pr.inds || [], L = [...new Set(I.filter(Boolean))], G = L.concat(I.some((x, i)=> !x && pr.pauta[i]) ? [""] : []);
  return G.map(t=>{ const qs = Array.from({length:pr.n}, (_, i)=> i).filter(i=> (I[i] || "") === t && pr.pauta[i]), P = filas.map(([n, r])=>({n, p:Math.round(qs.filter(i=> r.r[i] === pr.pauta[i]).length * 100 / qs.length)}));
    return {t, qs, P, pct:P.length ? Math.round(filas.reduce((s, [, r])=> s + qs.filter(i=> r.r[i] === pr.pauta[i]).length, 0) * 100 / (qs.length * filas.length)) : 0, c:NIV_REF.map(z=> P.filter(x=> nivelRef(x.p) === z).length), ap:P.filter(x=> x.p < 45).map(x=> x.n)}; }).sort((a, b)=> !a.t - !b.t || a.pct - b.pct); }
const pregG = (pr, x)=> `${x.qs.length === 1 ? "Pregunta" : "Preguntas"} ${yLista(x.qs.map(i=> String(numPr(pr, i))))}`;
function indGuiaHTML(pr, filas){ if(!filas.length) return ""; const L = logroIndG(pr, filas); if(!L.some(x=> x.t)) return `<div class="card"><h2>Logro por indicador</h2><p class="nota" style="margin:0">Las preguntas no tienen indicador. Elígelo abajo, en «Indicador y habilidad de cada pregunta».</p></div>`;
  return `<div class="card" id="gfInd"><h2>Logro por indicador</h2><p class="nota" style="margin-top:0">Primero lo que más hay que reforzar.</p>${L.map(x=> filaLogro(pr, x, x.t || "Preguntas sin indicador")).join("")}
    ${fichaDePr(pr) ? `<button class="btn sec full" type="button" id="gfAn" style="margin-top:10px">${ico("chart-column")} Análisis y ficha de refuerzo</button>` : ""}</div>`; }
/* ---------- Logro por eje, como en el SIMCE ----------
   El eje de cada pregunta es el del OA que mide, según el programa */
async function ejesPr(pr){ const T = await oaDelNivel(pr.asig, nivelDeCurso(nombreCurso(pr.curso))), Q = oaqDe(pr), O = oasPrueba(pr), X = itemsInf(pr), ok = (e)=> e && !/^(Habilidades:|Actitudes)/i.test(e) ? String(e).replace(/ - /g, ": ") : "", eO = [...new Set(O.map(n=> ok((T[n]||{}).e)).filter(Boolean))];
  return Array.from({length:pr.n}, (_, i)=> ok(X[i] && X[i].it.eje) || ok((T[Q[i]]||{}).e) || (Q[i] == null && !esPrDiag(pr) && !String((pr.oaq||[])[i]||"") && eO.length === 1 ? eO[0] : "")); }
function logroDe(pr, filas, A){ return [...new Set(A.filter(Boolean))].map(t=>{ const qs = A.map((x, i)=> x === t && pr.pauta[i] ? i : -1).filter(i=> i >= 0), P = filas.map(([n, r])=> ({n, p:Math.round(qs.filter(i=> r.r[i] === pr.pauta[i]).length * 100 / qs.length)}));
    return {t, qs, P, pct:Math.round(filas.reduce((s, [, r])=> s + qs.filter(i=> r.r[i] === pr.pauta[i]).length, 0) * 100 / (qs.length * filas.length)), c:NIV_REF.map(z=> P.filter(x=> nivelRef(x.p) === z).length), ap:P.filter(x=> x.p < 45).map(x=> x.n)}; }).filter(x=> x.qs.length); }
async function pintaEjes(pr, filas){ const z = $("#coEjes"); if(!z || !filas.length || !pr.asig) return; const L = logroDe(pr, filas, await ejesPr(pr)); if(!z.isConnected || !L.length) return;
  z.innerHTML = `<div class="card"><h2>Logro por eje</h2>${L.length === 1 ? `<p class="nota" style="margin-top:0">Todo lo que se preguntó es de un solo eje.</p>` : ""}${L.map(x=> filaLogro(pr, x, x.t)).join("")}</div>`; }
const filaLogro = (pr, x, t)=>{ const z = nivelRef(x.pct); return `<div class="gf-i" style="--c:${z.c}"><div class="gf-t"><span>${esc(t)}</span><b>${x.pct}%</b></div><div class="nf-b">${NIV_REF.map((n, k)=> x.c[k] ? `<i style="flex:${x.c[k]}; background:${n.c}"></i>` : "").join("")}</div>
      <div class="nf-l">${NIV_REF.map((n, k)=> `<span><i style="background:${n.c}"></i>${n.t} <b>${x.c[k]}</b></span>`).join("")}</div><small>${pregG(pr, x)}${x.qs.length < 3 ? `. ${x.qs.length === 1 ? "Con una sola pregunta" : "Con solo 2 preguntas"} es una referencia.` : ""}</small>${x.ap.length ? `<details class="an-ap"><summary>Necesitan apoyo: ${x.ap.length}</summary><p>${x.ap.map(esc).join("<br>")}</p></details>` : ""}</div>`; };
/* Ejes en el PDF de resultados de las pruebas */
async function ejesPDF(pr, filas){ if(!pr.asig || !filas.length) return []; const L = logroDe(pr, filas, await ejesPr(pr)); return L.length ? [{text:"Logro por eje", bold:true, fontSize:11, color:"#0f3a52", margin:[0,14,0,6]}, tablaPDF([["Eje", "Preguntas", "Logro"].concat(NIV_REF.map(n=> n.t)).map(t=> ({text:t, bold:true}))].concat(L.map(x=> [x.t, x.qs.map(q=> numPr(pr, q)).join(", "), {text:x.pct + "%", bold:true, color:nivelRef(x.pct).c}].concat(x.c.map(String)))), ["*", 120, 40, 54, 54, 60])] : []; }
let indAbG = false;
async function tarjetaIndG(pr, alCambiar){ const z = $("#coHabs"), f = fichaDePr(pr); if(!z) return; if($("#coFin")) $("#coFin").before(z); // primero los resultados
  const L = [...new Set((f ? await indsGuia(f) : []).concat((pr.inds||[]).filter(Boolean)))]; if(!z.isConnected || !L.length){ if(z.isConnected) z.innerHTML = ""; return; }
  const k = Array.from({length:pr.n}, (_, i)=> (pr.inds||[])[i] || ""), con = k.filter(Boolean).length, X = itemsInf(pr), H = habsLista(pr.asig), hb = Array.from({length:pr.n}, (_, i)=> (pr.habs||[])[i] || "");
  z.innerHTML = `<details class="card co-habs" ${indAbG ? "open" : ""}><summary><b>Indicador y habilidad de cada pregunta</b><small>${con === pr.n ? "✓ " : ""}${con} de ${pr.n}</small></summary><p class="nota">Revisa que cada pregunta esté donde corresponde. Si cambias algo, el logro se calcula de nuevo. El eje sale solo, del OA del indicador.</p>${k.map((t, i)=> `<div class="gf-q"><span><b>${numPr(pr, i)}.</b> ${X[i] ? esc(sinEmoji(enunciado(X[i].it)).slice(0, 110)) : "Pregunta"}</span><select class="inp" data-gi="${i}" aria-label="Indicador de la pregunta ${numPr(pr, i)}"><option value="">Sin indicador</option>${L.map(x=> `<option value="${esc(x)}" ${x === t ? "selected" : ""}>${esc(x)}</option>`).join("")}</select><select class="inp" data-gh="${i}" aria-label="Habilidad de la pregunta ${numPr(pr, i)}"><option value="">Sin habilidad</option>${H.map(x=> `<option ${x === hb[i] ? "selected" : ""}>${esc(x)}</option>`).join("")}</select></div>`).join("")}</details>`;
  const M = await mapaInd(pr.asig, nivelDeCurso(nombreCurso(pr.curso))); z.querySelector("details").ontoggle = e=>{ indAbG = e.target.open; };
  z.querySelectorAll("[data-gh]").forEach(s=> s.onchange = ()=>{ const i = +s.dataset.gh; pr.habs = hb.slice(); pr.habs[i] = s.value; pr.t = Date.now(); guardarKit(); if(X[i]){ X[i].it.hab = s.value; X[i].f.actualizada = Date.now(); guardarFichas(); } indAbG = true; alCambiar(); });
  z.querySelectorAll("[data-gi]").forEach(s=> s.onchange = ()=>{ const i = +s.dataset.gi, t = s.value, n = M[nrmInd(t)]; pr.inds = k.slice(); pr.inds[i] = t; pr.oaq = Array.from({length:pr.n}, (_, q)=> (pr.oaq||[])[q] || ""); pr.oaq[i] = n ? "OA " + n : ""; pr.t = Date.now(); guardarKit();
    if(X[i]){ X[i].it.ind = t; X[i].it.oa = pr.oaq[i]; X[i].f.actualizada = Date.now(); guardarFichas(); } indAbG = true; alCambiar(); }); }
/* PDF: logro por indicador y cada estudiante en cada indicador */
async function pdfGuiaF(pr, filas){ const L = logroIndG(pr, filas), C = (t, x)=> Object.assign({text:String(t), alignment:"center"}, x), B = (t)=> C(t, {bold:true}), T = (t)=> ({text:t, bold:true, fontSize:12, color:"#0f3a52", margin:[0,12,0,5], headlineLevel:130}), ok = (r)=> pr.pauta.filter((p, i)=> p && r.r[i] === p).length, lab = L.map((x, i)=> x.t ? `Ind. ${i + 1}` : "Sin ind.");
  const cont = [tituloPDF(`Resultados · ${sinEmoji(pr.nom)}`), {text:`${nq(filas.length, "estudiante", "estudiantes")} · ${nq(pr.n, "pregunta", "preguntas")}${pr.sn ? " · sin calificación" : ""}`, alignment:"center", fontSize:9.5, color:"#444", margin:[0,0,0,6]}, T("Logro por indicador"),
    Object.assign(tablaPDF([["", "Indicador", "Preguntas", "Logro"].concat(NIV_REF.map(n=> n.t)).map((t, i)=> i === 1 ? {text:t, bold:true} : B(t))].concat(L.map((x, i)=> [B(x.t ? i + 1 : "—"), sinEmoji(x.t || "Preguntas sin indicador"), C(x.qs.map(q=> numPr(pr, q)).join(", ")), C(x.pct + "%", {bold:true, color:nivelRef(x.pct).c})].concat(x.c.map(n=> C(n))))), [16, "*", 62, 38, 54, 54, 60]), {fontSize:9}),
    {text:"Adecuado: 70% o más de respuestas correctas. Elemental: 45 a 69%. Insuficiente: menos de 45%. Es una referencia para la clase, no el puntaje oficial del SIMCE.", fontSize:8.5, color:"#555", margin:[0,4,0,0]}, T("Resultado de cada estudiante"),
    Object.assign(tablaPDF([[B("N°"), {text:"Estudiante", bold:true}, B("Correctas"), B("Logro")].concat(lab.map(B), pr.sn ? [] : [B("Nota")])].concat(filas.map(([n, r], i)=> [C(i + 1), n, C(`${ok(r)}/${pr.n}`), C(pctR(pr, r) + "%", {bold:true, color:nivelRef(pctR(pr, r)).c})].concat(L.map(x=>{ const p = x.P[i].p; return C(p + "%", {color:nivelRef(p).c}); }), pr.sn ? [] : [B(fmt1(notaR(pr, r)))]))), [20, "*", 48, 36].concat(L.map(()=> L.length > 5 ? 32 : 40), pr.sn ? [] : [32])), {fontSize:9})];
  const sub = (tit, col, A)=>{ if(A.length) cont.push(T(tit), Object.assign(tablaPDF([[{text:col, bold:true}, B("Preguntas"), B("Logro")].concat(NIV_REF.map(n=> B(n.t)))].concat(A.map(x=> [x.t, C(x.qs.map(q=> numPr(pr, q)).join(", ")), C(x.pct + "%", {bold:true, color:nivelRef(x.pct).c})].concat(x.c.map(n=> C(n))))), ["*", 90, 38, 54, 54, 60]), {fontSize:9})); };
  const est = cont.splice(-2), oH = habsLista(pr.asig || ""); sub("Logro por eje", "Eje", logroDe(pr, filas, await ejesPr(pr))); sub("Logro por habilidad", "Habilidad", logroDe(pr, filas, Array.from({length:pr.n}, (_, i)=> (pr.habs||[])[i] || "")).sort((a, b)=> oH.indexOf(a.t) - oH.indexOf(b.t))); cont.push(...est);
  const ap = L.filter(x=> x.t && x.ap.length); if(ap.length) cont.push(T("Quiénes necesitan apoyo"), Object.assign(tablaPDF([[{text:"Indicador", bold:true}, {text:"Estudiantes", bold:true}]].concat(ap.map(x=> [sinEmoji(x.t), x.ap.join(", ")])), ["*", "*"]), {fontSize:9}));
  await pdfDoc(pr.asig || "", nombreCurso(pr.curso), {content:cont}, "Resultados " + pr.nom); }
