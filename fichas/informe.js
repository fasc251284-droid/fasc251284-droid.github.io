/* Informe pregunta por pregunta: una hoja para cada estudiante con lo que marcó, la correcta y el porqué de cada error.
   Las explicaciones se guardan en pr.xp por pregunta y letra de la fila A; en la fila B se traducen número y letra a los de su hoja.
   La IA resuelve cada pregunta sin conocer la pauta: si no llega a la misma respuesta, no se usa su explicación y se avisa. */
const mayI = (t)=>{ t = String(t || "").trim(); return t ? t[0].toUpperCase() + t.slice(1) + (/[.!?…]$/.test(t) ? "" : ".") : ""; };
/* Preguntas de la prueba, en el orden de la pauta. null si la prueba se hizo fuera de la app o cambió después de corregirla */
function itemsInf(pr){ const v = Array(pr.n).fill(null), k = String(pr.fid || "").lastIndexOf("-"); if(k < 1) return v; const f = fichas.find(x=> x.id === pr.fid.slice(0, k)), ni = +pr.fid.slice(k + 1); if(!f || !f.data.niveles[ni]) return v;
  const X = itemsRev(f).filter(x=> x.ni === ni && (x.tipo === "seleccion" || x.tipo === "vf")); if(X.length !== pr.n) return v; return X.map((x, i)=> respRev(x) === pr.pauta[i] ? Object.assign(x, {f}) : null); }
const selloInf = (x)=> x ? hash(JSON.stringify([enunciado(x.it), x.it.opciones || 0])) : 0;
/* Columnas del cuadro en el teléfono: las que dejan la última fila más completa */
const colsInf = (n)=> [6, 5, 4].map(c=> [c, (c - n % c) % c]).sort((a, b)=> a[1] - b[1])[0][0];
const enunInf = (x)=> sinEmoji(enunciado(x.it)) + (figSVG(x.it.fig) ? " (Mira el dibujo en tu prueba.)" : "");
const xpDe = (pr, X, i)=>{ const e = (pr.xp || {})[i]; return e && e.c === pr.pauta[i] && (!X[i] || !e.s || e.s === selloInf(X[i])) ? e : null; };
const xpNueva = (pr, X, i)=>{ pr.xp = pr.xp || {}; return xpDe(pr, X, i) || (pr.xp[i] = {c:pr.pauta[i], s:selloInf(X[i]), ok:"", e:{}}); };
/* Texto de una alternativa */
function opInf(x, l){ if(l === "V" && (!x || x.tipo === "vf")) return "Verdadero"; if(l === "F" && (!x || x.tipo === "vf")) return "Falso"; if(!x) return ""; const k = "ABCDEFGH".indexOf(l); if(x.it.figOps) return (figSVG(x.it.figOps[k]) || {desc:""}).desc || ""; return sinEmoji((x.it.opciones || [])[k] || ""); }
const okInf = (pr, X, i)=> String((xpDe(pr, X, i) || {}).ok || "").trim();
function errInf(pr, X, i, l){ const e = xpDe(pr, X, i); if(e && e.e && e.e[l] != null) return String(e.e[l]).trim(); const x = X[i]; return x && Array.isArray(x.it.errores) ? mayI(sinEmoji(x.it.errores["ABCDEFGH".indexOf(l)])) : ""; }
/* Lo que ve cada estudiante en su hoja: número y letras propios si rindió la fila B */
function hojaInf(pr, r){ const B = r.f === "B" && pr.b && pr.b.m; return (B ? pr.b.m.map(([a, p], j)=> ({i:a, num:numPr(pr, j), L:(l)=> convLetra(l, p, false)})) : pr.pauta.map((_, i)=> ({i, num:numPr(pr, i), L:(l)=> l}))).map(z=>{ const m = /^[A-H]$|^V$/.test(r.r[z.i] || "") ? r.r[z.i] : "", c = pr.pauta[z.i]; return Object.assign(z, {m, c, ok:m === c, mv:m && z.L(m), cv:z.L(c)}); }); }
/* Preguntas con algún error en el curso y las letras equivocadas que se marcaron */
function erroresInf(pr, filas){ return pr.pauta.map((c, i)=>{ const E = {}; let n = 0; filas.forEach(([, r])=>{ const z = hojaInf(pr, r).find(y=> y.i === i); if(!z || z.ok) return; n++; if(z.m) E[z.m] = (E[z.m] || 0) + 1; }); return {i, c, n, E}; }).filter(q=> q.n); }
/* Todas las preguntas: el informe completo trae la respuesta y el porqué también de las que estuvieron buenas */
const todasInf = (pr, filas)=>{ const Q = new Map(erroresInf(pr, filas).map(q=> [q.i, q])); return pr.pauta.map((c, i)=> Q.get(i) || {i, c, n:0, E:{}}); };
const faltaInf = (pr, X, Q)=> Q.filter(q=> !okInf(pr, X, q.i) || Object.keys(q.E).some(l=> !errInf(pr, X, q.i, l)));
const dudasInf = (pr, X, Q)=> Q.filter(q=> (xpDe(pr, X, q.i) || {}).duda);
const habsInf = (pr, H)=>{ const g = {}; H.forEach(z=>{ const k = (pr.habs || [])[z.i]; if(k){ g[k] = g[k] || [0, 0]; g[k][1]++; if(z.ok) g[k][0]++; } }); return Object.entries(g); };

/* ---------- En pantalla ---------- */
const INF = {ab:new Set()};
function informeHTML(pr, filas){ if(!filas.length || !pr.pauta.every(Boolean)) return "";
  const X = itemsInf(pr), Q = todasInf(pr, filas), F = faltaInf(pr, X, Q), D = dudasInf(pr, X, Q), con = X.some(Boolean), ab = (k)=> INF.ab.has(pr.id + k) ? "open" : "";
  const est = !F.length ? `Listas las explicaciones de ${nq(Q.length, "pregunta", "preguntas")}. Léelas antes de imprimir.` : `Faltan explicaciones en ${F.length} de ${nq(Q.length, "pregunta", "preguntas")}.`;
  return `<div class="card" id="infCard"><h2>Explicación de cada pregunta</h2>
    <p class="nota" style="margin-top:0">Cuál es la correcta y por qué, y en qué se equivocó quien la tuvo mala. Sale en el informe completo.</p>
    <p class="inf-est ${F.length || D.length ? "falta" : ""}">${est}</p>
    ${!con && Q.length ? `<p class="nota">Esta prueba no tiene sus preguntas en la app, así que la IA no puede explicarlas. Puedes escribir el porqué en «Revisar explicaciones».</p>` : ""}
    ${D.length ? `<p class="inf-du"><b>Revisa ${D.length === 1 ? "la pregunta" : "las preguntas"} ${yLista(D.map(q=> String(numPr(pr, q.i))))}:</b> al resolverla${D.length === 1 ? "" : "s"}, la IA llegó a otra respuesta. Mira si la pauta está bien; ${D.length === 1 ? "saldrá" : "saldrán"} sin explicación hasta que la escribas.</p>` : ""}
    ${F.length && con ? (ajustes.clave ? `<button class="btn pri full" id="infIA" type="button">✨ Escribir explicaciones con IA</button>` : `<p class="nota">Con tu clave de Gemini en Ajustes, la app puede escribir las que faltan.</p>`) : ""}
    ${Q.length ? `<details class="rt-al" data-inf="q" ${ab("q")}><summary>Revisar explicaciones</summary>${Q.map(q=>{ const x = X[q.i], e = Object.entries(q.E).sort((a, b)=> b[1] - a[1]); return `<div class="inf-q"><b>Pregunta ${numPr(pr, q.i)}</b>${x ? `<p>${esc(enunInf(x))}</p>` : (pr.inds || [])[q.i] ? `<p>${esc(pr.inds[q.i])}</p>` : ""}
      <label><span><b class="bien">${q.c}</b> ${[esc(opInf(x, q.c)), "correcta"].filter(Boolean).join(" · ")}</span><textarea class="inp" data-xi="${q.i}" placeholder="Por qué es la correcta">${esc(okInf(pr, X, q.i))}</textarea></label>
      ${e.map(([l, n])=> `<label><span><b class="mal">${l}</b> ${[esc(opInf(x, l)), n === 1 ? "la marcó 1" : `la marcaron ${n}`].filter(Boolean).join(" · ")}</span><textarea class="inp" data-xi="${q.i}" data-xl="${l}" placeholder="Por qué se equivoca quien la marca">${esc(errInf(pr, X, q.i, l))}</textarea></label>`).join("")}</div>`; }).join("")}</details>` : ""}
    <details class="rt-al" data-inf="e" ${ab("e")}><summary>Ver por estudiante</summary><select class="inp" id="infAl" aria-label="Estudiante">${filas.map(([n])=> `<option ${INF.al === n ? "selected" : ""}>${esc(n)}</option>`).join("")}</select><div id="infVer"></div></details></div>`; }
function verInf(pr, X, n, r){ const H = hojaInf(pr, r), M = H.filter(z=> !z.ok);
  return `<p class="inf-n"><b>${H.length - M.length} de ${H.length}</b> correctas${pr.b ? ` · fila ${r.f === "B" ? "B" : "A"}` : ""}</p><div class="inf-g" style="grid-template-columns:repeat(${colsInf(H.length)}, 1fr)">${H.map(z=> `<div class="${z.ok ? "bien" : z.m ? "mal" : "nr"}"><small>${z.num}</small><b>${z.mv || "–"}</b><i>${z.ok ? "✓" : z.m ? "✗" : "sin resp."}</i></div>`).join("")}</div>
    ${M.map(z=>{ const x = X[z.i], du = (xpDe(pr, X, z.i) || {}).duda, a = du || !z.m ? "" : errInf(pr, X, z.i, z.m), b = du ? "" : okInf(pr, X, z.i); return `<div class="inf-q"><b>Pregunta ${z.num}</b>${x ? `<p>${esc(enunInf(x))}</p>` : ""}<p><b class="mal">${z.mv || "–"}</b> ${z.m ? esc(opInf(x, z.m)) || "Lo que marcó" : "No respondió"}${a ? `<em>${esc(a)}</em>` : ""}</p><p><b class="bien">${z.cv}</b> ${esc(opInf(x, z.c)) || "Respuesta correcta"}${b ? `<em>${esc(b)}</em>` : ""}</p></div>`; }).join("")}<button class="btn sec full" id="infUno" type="button">${ico("printer")} Imprimir solo este</button>`; }
function activarInforme(pr, filas, repintar){ const C = $("#infCard"); if(!C) return; const X = itemsInf(pr);
  C.querySelectorAll("[data-inf]").forEach(d=> d.addEventListener("toggle", ()=>{ const k = pr.id + d.dataset.inf; d.open ? INF.ab.add(k) : INF.ab.delete(k); if(d.open) altos(); }));
  const altos = ()=> C.querySelectorAll("textarea").forEach(t=>{ if(t.offsetParent){ t.style.height = "auto"; t.style.height = t.scrollHeight + 4 + "px"; } }); altos();
  const s = $("#infAl"), pinta = ()=>{ INF.al = s.value; const z = filas.find(([n])=> n === s.value) || filas[0]; $("#infVer").innerHTML = verInf(pr, X, z[0], z[1]); $("#infUno").onclick = ()=> pdfInformes(pr, [z], true); }; s.onchange = pinta; pinta();
  C.querySelectorAll("textarea[data-xi]").forEach(t=> t.addEventListener("input", ()=>{ const e = xpNueva(pr, X, +t.dataset.xi), l = t.dataset.xl; if(l){ e.e[l] = t.value; (e.m = e.m || {})[l] = 1; } else { e.ok = t.value; (e.m = e.m || {}).ok = 1; } if(t.value.trim()) delete e.duda; t.style.height = "auto"; t.style.height = t.scrollHeight + 4 + "px"; pr.t = Date.now(); clearTimeout(INF.g); INF.g = setTimeout(guardarKit, 500); pinta(); }));
  const ia = $("#infIA"); if(ia) ia.onclick = async ()=>{ cargando(true, "Escribiendo las explicaciones…", "Se comprueba cada una con la pauta"); let n = 0;
    try{ n = await explicarInf(pr, X, todasInf(pr, filas)); INF.ab.add(pr.id + "q"); }catch(e){ toast(e.message || "No se pudo. Intenta de nuevo.", 4500); return; } finally{ cargando(false); }
    repintar(); const f = faltaInf(pr, X, todasInf(pr, filas)).length; toast(f ? `Listas ${n}. ${f === 1 ? "Falta 1 pregunta" : `Faltan ${f} preguntas`}: tócalo de nuevo o escríbela${f === 1 ? "" : "s"} tú.` : "Explicaciones listas: léelas antes de imprimir", 5000); }; }

/* ---------- Explicaciones con IA ---------- */
async function explicarInf(pr, X, Q){ const f = (X.find(Boolean) || {}).f; let P = faltaInf(pr, X, Q).filter(q=> X[q.i]), hechas = 0, falla = null; const otra = new Map();
  const pide = async (L)=>{ const d = f.data, x0 = X[L[0].i], j = extraerJSON(await llamarGemini(`Eres profesor de ${f.cfg.asig} en Chile. Un curso de ${f.cfg.curso} ya rindió esta prueba y quieres que cada estudiante entienda sus errores. Primero resuelve cada pregunta por tu cuenta, con cuidado. Después explica.
${REGLA_REV}

HOJA DEL ESTUDIANTE:
${hojaRev(f, d, x0.ni, L.map(q=> X[q.i]))}

ALTERNATIVAS QUE HAY QUE EXPLICAR:
${L.map(q=> `[${X[q.i].id}] ${X[q.i].tipo === "vf" ? "V, F" : (X[q.i].it.opciones || []).map((_, k)=> "ABCDEFGH"[k]).join(", ")}`).join("\n")}

Reglas de las explicaciones:
- Le hablas al estudiante, de tú, con palabras simples para ${f.cfg.curso}, en tono amable. Sin emojis.
- "ok": por qué esa respuesta es la correcta. Si sale de un texto, di qué parte lo muestra. Si es un cálculo, muestra la operación. Máximo 35 palabras.
- "e": para cada una de las otras alternativas, qué confusión lleva a elegirla y qué debía mirar. Concreto, nunca "es incorrecta" a secas. Máximo 25 palabras cada una.
- Nunca nombres letras de alternativas ni números de pregunta: hay hojas con otro orden. Nombra lo que dice la alternativa.

Responde SOLO con JSON: {"r":[{"id":1,"por":"tu desarrollo, breve","resp":"B","ok":"...","e":{"A":"...","C":"..."}}]}`, null, {temp:0.1})); return Array.isArray(j) ? j : j.r || []; };
  const letra = (q, t)=>{ t = String(t || "").trim(); return X[q.i].tipo === "vf" ? (/^v/i.test(t) ? "V" : /^f/i.test(t) ? "F" : "") : (t.match(/^\W*([A-H])(?![a-záéíóúñ])/i) || [, ""])[1].toUpperCase(); };
  const limpia = (t)=>{ t = sinEmoji(String(t || "")).replace(/\s+/g, " ").trim(); return CITA_LETRA.test(t) || /\bpregunta \d/i.test(t) ? "" : mayI(t); };
  const usa = (q, z)=>{ const e = xpNueva(pr, X, q.i), m = e.m || {}, ok = limpia(z.ok); delete e.duda; if(ok && !m.ok) e.ok = ok; Object.entries(z.e || {}).forEach(([l, t])=>{ l = letra(q, l); t = limpia(t); if(l && l !== q.c && t && !m[l]) e.e[l] = t; }); if(!faltaInf(pr, X, [q]).length) hechas++; };
  for(let v = 0; v < 2 && P.length; v++){ const G = []; for(let i = 0; i < P.length; i += 8) G.push(P.slice(i, i + 8)); const sig = [];
    const R = await Promise.allSettled(G.map(pide)); R.forEach((r, k)=>{ if(r.status === "rejected"){ falla = r.reason; return; } G[k].forEach(q=>{ const z = r.value.find(y=> y && +y.id === X[q.i].id), l = z && letra(q, z.resp); if(!l) return sig.push(q); if(l === q.c){ usa(q, z); otra.delete(q.i); if(faltaInf(pr, X, [q]).length) sig.push(q); } else { otra.set(q.i, (otra.get(q.i) || 0) + 1); sig.push(q); } }); });
    if(falla && R.every(r=> r.status === "rejected")) break; P = sig; }
  /* Dos veces otra respuesta: no se inventa un porqué, se avisa para que el profesor mire la pauta */
  otra.forEach((n, i)=>{ if(n > 1){ const e = xpNueva(pr, X, i); if(!(e.m || {}).ok){ e.ok = ""; e.duda = 1; } } });
  if(!hechas && ![...otra.values()].some(n=> n > 1)) throw falla || new Error("La respuesta llegó vacía. Intenta de nuevo.");
  pr.t = Date.now(); guardarKit(); return hechas; }

/* ---------- PDF ---------- */
const SI_INF = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><path d="M2 6.5 L5 9.5 L10 2.8" fill="none" stroke="#14663f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>', NO_INF = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><path d="M2.5 2.5 L9.5 9.5 M9.5 2.5 L2.5 9.5" fill="none" stroke="#a8281b" stroke-width="2" stroke-linecap="round"/></svg>';
function hojaPDFInf(pr, X, n, r, otraHoja, ejes, completo){ const H = hojaInf(pr, r), M = H.filter(z=> !z.ok), no_ = esPrDiag(pr) ? null : notaR(pr, r), N = Math.ceil(H.length / Math.ceil(H.length / 10)), S = (t)=> sinEmoji(t);
  const cel = (z)=> ({stack:[{text:String(z.num), fontSize:7.5, color:"#555", alignment:"center"}, {columns:[{width:"*", text:z.mv || "–", bold:true, fontSize:12, alignment:"right"}, {width:"*", svg:z.ok ? SI_INF : NO_INF, fit:[9, 9], margin:[0, 3, 0, 0]}], columnGap:3}], fillColor:z.ok ? "#e3f4ea" : z.m ? "#fbe6e2" : "#eef1f4"});
  const filasG = []; for(let i = 0; i < H.length; i += N){ const f = H.slice(i, i + N).map(cel); while(f.length < N) f.push({text:"", border:[false, false, false, false]}); filasG.push(f); }
  const lay = {hLineWidth:()=> 0.5, vLineWidth:()=> 0.5, hLineColor:()=> "#999", vLineColor:()=> "#999", paddingTop:()=> 3, paddingBottom:()=> 3}, sub = (t)=> ({text:t, bold:true, fontSize:12, color:"#0f3a52", margin:[0, 9, 0, 4], headlineLevel:130});
  const linea = (l, bien, t, p, et)=> ({columns:[{width:16, svg:bien ? SI_INF : NO_INF, fit:[10, 10], margin:[0, 2, 0, 0]}, {width:"*", stack:[{text:[{text:et || (bien ? "Correcta: " : "Marcaste: "), bold:true, color:bien ? "#14663f" : "#a8281b"}, {text:l, bold:true}, t ? `) ${S(t)}` : ""]}].concat(p ? [{text:S(p), alignment:"justify", margin:[0, 1, 0, 0]}] : [])}], margin:[0, 3, 0, 0]});
  const caja = (z)=>{ const x = X[z.i], du = (xpDe(pr, X, z.i) || {}).duda, a = du || !z.m ? "" : errInf(pr, X, z.i, z.m), b = du ? "" : okInf(pr, X, z.i), hab = (pr.habs || [])[z.i];
    return {unbreakable:true, _libre:true, margin:[0, 0, 0, 7], fontSize:10, layout:Object.assign({}, lay, {paddingLeft:()=> 9, paddingRight:()=> 9, paddingTop:()=> 6, paddingBottom:()=> 7}), table:{widths:["*"], body:[[{stack:[{columns:[{width:"*", text:`Pregunta ${z.num}`, bold:true, fontSize:10.5, color:"#0f3a52"}, {width:"auto", text:hab ? S(hab) : "", fontSize:8.5, color:"#555"}]}].concat(x ? [{text:enunInf(x), alignment:"justify", margin:[0, 2, 0, 0]}] : (pr.inds || [])[z.i] ? [{text:S(pr.inds[z.i]), alignment:"justify", margin:[0, 2, 0, 0]}] : [], z.ok ? [linea(z.cv, true, opInf(x, z.c), b, "Tu respuesta es correcta: ")] : [z.m ? linea(z.mv, false, opInf(x, z.m), a) : {text:"No respondiste esta pregunta.", bold:true, color:"#a8281b", margin:[0, 3, 0, 0]}, linea(z.cv, true, opInf(x, z.c), b)])}]]}}; };
  /* Resumen en una hoja; con «completo» siguen todas las preguntas, en el orden de su hoja, con la respuesta y el porqué */
  const lg = logroInf(pr, r), nivT = (p)=> ({text:nivelRef(p).t, bold:true, color:nivelRef(p).c, alignment:"center"}), B = (t)=> ({text:t, bold:true, alignment:"center"}), C = (t)=> ({text:String(t), alignment:"center"});
  const grupo = (A)=>{ const G = new Map(); H.forEach(z=>{ const k = A[z.i]; if(!k) return; const g = G.get(k) || G.set(k, [0, 0]).get(k); g[1]++; if(z.ok) g[0]++; }); return [...G].map(([t, [a, b]])=> ({t, a, b, p:Math.round(a * 100 / b)})); };
  const tabla = (col, L)=> L.length ? Object.assign(tablaPDF([[B(col), B("Correctas"), B("Nivel")]].concat(L.map(x=> [C(S(x.t)), C(`${x.a} de ${x.b}`), nivT(x.p)])), ["*", 50, 58]), {fontSize:9}) : null;
  const oH = habsLista(pr.asig || ""), tE = tabla("Eje", grupo(ejes || [])), tH = tabla("Habilidad", grupo(pr.habs || []).sort((a, b)=> oH.indexOf(a.t) - oH.indexOf(b.t)));
  const I = grupo(pr.inds || []), si = I.filter(x=> x.p >= 70).sort((a, b)=> b.p - a.p || b.b - a.b).slice(0, 4), no = I.filter(x=> x.p < 70).sort((a, b)=> a.p - b.p || b.b - a.b).slice(0, 4), lista = (t, L, c, vacio)=> ({width:"*", stack:[{text:t, bold:true, fontSize:11, color:c, margin:[0, 0, 0, 3]}, L.length ? {ul:L.map(x=> ({text:`${mayI(aTu(x.t)).replace(/\.$/, "")} (${x.a}\u00a0de\u00a0${x.b}).`, margin:[0, 0, 0, 1]})), markerColor:c} : {text:vacio}], fontSize:9});
  const R = redDe(pr), E = R ? R.E : [], V = E.length ? nivelesDe(R.f, n, E.length) : [];
  const res = [Object.assign(tituloPDF("Informe individual"), otraHoja ? {pageBreak:"before"} : {}), {text:S(pr.nom), alignment:"center", fontSize:11, bold:true, margin:[0, -4, 0, 8]},
    {fontSize:10, layout:Object.assign({}, lay, {fillColor:(a, b, c)=> c % 2 ? null : "#eef5fa"}), table:{widths:[70, "*", 70, "*"], body:[[{text:"Estudiante", bold:true}, n, {text:"Curso", bold:true}, nombreCurso(pr.curso)], [{text:"Correctas", bold:true}, `${H.length - M.length} de ${H.length}${pr.b ? ` (fila ${r.f === "B" ? "B" : "A"})` : ""}`, {text:no_ == null ? "Logro" : "Nota", bold:true}, {text:no_ == null ? `${lg.p}%` : `${fmt1(no_)} (logro ${lg.p}%)`, bold:true}]]}},
    {margin:[0, 7, 0, 0], layout:{hLineWidth:()=> 0, vLineWidth:()=> 0, paddingTop:()=> 5, paddingBottom:()=> 5}, table:{widths:["*"], body:[[{text:[{text:"Nivel de logro: "}, {text:nivelRef(lg.p).t}], bold:true, fontSize:13, color:"#ffffff", fillColor:nivelRef(lg.p).c, alignment:"center"}]]}},
    ...(lg.falta ? [{text:"Solo cuenta las alternativas: falta revisar sus respuestas escritas.", alignment:"center", fontSize:9, color:"#8f2a1c", margin:[0, 4, 0, 0]}] : []),
    sub("Tus respuestas"), {_libre:true, layout:lay, table:{widths:Array(N).fill("*"), dontBreakRows:true, body:filasG}},
    {columns:[{width:"*", text:""}, {width:10, svg:SI_INF, fit:[8, 8], margin:[0, 1, 0, 0]}, {width:"auto", text:"Correcta"}, {width:12, text:""}, {width:10, svg:NO_INF, fit:[8, 8], margin:[0, 1, 0, 0]}, {width:"auto", text:"Incorrecta"}, {width:12, text:""}, {width:"auto", text:"–  Sin responder"}, {width:"*", text:""}], columnGap:3, fontSize:8.5, color:"#444", margin:[0, 4, 0, 0]}];
  /* Lo escrito va bajo las habilidades, para que el resumen quepa en una hoja */
  const tW = E.length ? Object.assign(tablaPDF([[B("Respuesta escrita"), B("Puntos"), B("Nivel")]].concat(E.map((x, k)=>{ const z = V[k] == null ? null : NIV_F.find(y=> y.v === V[k]), pt = ptsU(x); return [C(`Pregunta ${x.num}${x.cr ? " · " + S(x.cr.n) : ""}`), C(z ? `${fmtP(r1(pt[2 - V[k]]))} de ${fmtP(r1(pt[0]))}` : "—"), z ? {text:z.n, bold:true, color:z.c, alignment:"center"} : C("Por revisar")]; })), ["*", 50, 58]), {fontSize:9}) : null;
  const izq = tE || tH, der = [tE ? tH : null, tW].filter(Boolean);
  if(izq || der.length) res.push(sub(tE && tH ? "Cómo te fue por eje y por habilidad" : tE ? "Cómo te fue por eje" : tH ? "Cómo te fue por habilidad" : "Respuestas escritas"), izq && der.length ? {columns:[{width:"*", stack:[izq]}, {width:"*", stack:der.map((x, k)=> k ? {stack:[x], margin:[0, 7, 0, 0]} : x)}], columnGap:12} : izq || der[0]);
  if(I.length) res.push({columns:[lista("Lo que ya logras", si, "#14663f", "Todavía nada llega al nivel Adecuado."), lista("Lo que debes reforzar", no, "#a8281b", "Nada pendiente: sigue así.")], columnGap:16, margin:[0, 9, 0, 0], unbreakable:true});
  res.push({text:"Adecuado: 70% o más de logro. Elemental: 45 a 69%. Insuficiente: menos de 45%. Es una referencia para la clase, no el puntaje oficial del SIMCE. Con una o dos preguntas, el nivel es solo una pista.", fontSize:8, color:"#555", margin:[0, 5, 0, 0]});
  return completo ? res.concat([Object.assign(sub("Todas las preguntas, con su respuesta"), {pageBreak:"before"})].concat(H.map(caja))) : res; }
/* Logro total; si falta revisar lo escrito, solo el de las alternativas */
const logroInf = (pr, r)=>{ const falta = !!(+pr.esc && r.e == null), H = hojaInf(pr, r); return {falta, p:pr.sn || falta || esPrDiag(pr) ? Math.round(H.filter(z=> z.ok).length * 100 / H.length) : pctR(pr, r)}; };
/* Tarjeta para elegir estudiante y tipo de informe */
const IND = {al:"", tipo:"r"};
function indivHTML(pr, filas){ if(!filas.length || !pr.pauta.every(Boolean)) return ""; return `<div class="card" id="indCard"><h2>Informe individual en PDF</h2><p class="nota" style="margin-top:0">Cómo le fue a cada estudiante: nivel, respuestas, ejes, habilidades y qué debe reforzar.</p>
    <label class="campo"><span>Estudiante</span><select class="inp" id="indAl"><option value="">Todo el curso (${filas.length})</option>${filas.map(([n])=> `<option value="${esc(n)}" ${IND.al === n ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>
    <label class="campo"><span>Tipo de informe</span><select class="inp" id="indTipo"><option value="r">Resumen, en una hoja</option><option value="c" ${IND.tipo === "c" ? "selected" : ""}>Completo, con todas las preguntas y su respuesta</option></select></label>
    <button class="btn pri full" id="infPdf" type="button">${ico("printer")} Ver e imprimir informe</button></div>`; }
function activarIndiv(pr, filas, repintar = ()=>{}){ if(!$("#indCard")) return; if(IND.al && !filas.some(([n])=> n === IND.al)) IND.al = ""; $("#indAl").onchange = e=>{ IND.al = e.target.value; }; $("#indTipo").onchange = e=>{ IND.tipo = e.target.value; };
  $("#infPdf").onclick = async ()=>{ const L = $("#indAl").value ? filas.filter(([n])=> n === $("#indAl").value) : filas, c = $("#indTipo").value === "c", X = itemsInf(pr), F = ()=> faltaInf(pr, X, todasInf(pr, L)).length;
    /* Lo que falta explicar se escribe aquí mismo, sin mandar al profesor a otra tarjeta */
    if(c && F() && ajustes.clave && X.some(Boolean)){ let mal = ""; cargando(true, "Escribiendo las explicaciones…", "Se comprueba cada una con la pauta"); try{ await explicarInf(pr, X, todasInf(pr, L)); }catch(e){ mal = e.message || "No se pudo."; } finally{ cargando(false); }
      const f = F(); if(f && !confirm(`${mal ? mal + " " : ""}${f === 1 ? "Quedó 1 pregunta" : `Quedaron ${f} preguntas`} sin el porqué. ¿Ver el informe igual? La respuesta correcta sale en todas.`)){ repintar(); return; } }
    await pdfInformes(pr, L, c); if(c) repintar(); }; }
async function pdfInformes(pr, filas, completo){ const X = itemsInf(pr), c = [], ejes = pr.asig ? await ejesPr(pr) : []; filas.forEach(([n, r], k)=> c.push(...hojaPDFInf(pr, X, n, r, k > 0, ejes, completo))); await pdfDoc(pr.asig || "", nombreCurso(pr.curso), {content:c}, `Informe ${sinEmoji(pr.nom)}${filas.length === 1 ? " " + filas[0][0] : ""}`); }
