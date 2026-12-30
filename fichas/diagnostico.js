/* Evaluación diagnóstica: parte de los OA del curso anterior.
   La app no sabe qué se abordó: lo marca el profesor (Abordado, Abordado en parte, No abordado) y él elige qué evaluar.
   Los resultados guardados aparecen solo como ayuda. */
const AB_EST = [{k:"si", n:"Abordado", c:"#14663f", f:"#e3f5ea"}, {k:"parte", n:"Abordado en parte", c:"#8a5200", f:"#fff1d6"}, {k:"no", n:"No abordado", c:"#8f2a1c", f:"#fdeae6"}];
const esDiag = (cfg)=> !!cfg && cfg.plantilla === "diagnostica";
/* Curso del que salen los OA: en la diagnóstica es el anterior; en lo demás, el mismo curso */
const nivOA = (cfg)=> esDiag(cfg) && cfg.nivelOA ? String(cfg.nivelOA) : nivelDeCurso(cfg.curso);
const nivelAnterior = (n)=> +n > 1 ? String(+n - 1) : "1";
/* De enero a julio se diagnostica lo del año pasado; desde agosto se prepara el diagnóstico del próximo */
const anioAb = ()=>{ const h = new Date(); return h.getFullYear() - (h.getMonth() < 7 ? 1 : 0); };
const idAb = (asig, nivel)=> `ab-${asig}-${nivel}-${anioAb()}`;
const estadosAb = (asig, nivel)=> (kitLista("abordados").find(x=> x.id === idAb(asig, nivel))||{}).est || {};
function ponAb(asig, nivel, c, k){ const L = kitLista("abordados"), id = idAb(asig, nivel); let r = L.find(x=> x.id === id); if(!r){ r = {id, t:0, asig, nivel, anio:anioAb(), est:{}}; L.push(r); } r.est = Object.assign({}, r.est); if(r.est[c] === k) delete r.est[c]; else r.est[c] = k; r.t = Date.now(); guardarKit(); }
/* Abordado en parte: cada indicador se marca como abordado o no abordado. {texto normalizado: "si"|"no"} */
const indsAb = (asig, nivel, c)=> ((kitLista("abordados").find(x=> x.id === idAb(asig, nivel))||{}).ind || {})[c] || {};
function ponAbInd(asig, nivel, c, t, k){ const r = kitLista("abordados").find(x=> x.id === idAb(asig, nivel)); if(!r) return; const m = Object.assign({}, (r.ind||{})[c]), q = nrmInd(t); if(m[q] === k) delete m[q]; else m[q] = k; r.ind = Object.assign({}, r.ind, {[c]:m}); r.t = Date.now(); guardarKit(); }
const enParte = (asig, nivel, c)=> estadosAb(asig, nivel)[c] === "parte";
const contInd = (m, L)=>{ const n = (k)=> L.filter(x=> m[nrmInd(x.t)] === k).length, a = n("si"), b = n("no"), s = L.length - a - b; return {a, b, s, t:[`${a} ${a === 1 ? "abordado" : "abordados"}`, `${b} no ${b === 1 ? "abordado" : "abordados"}`, s ? `${s} sin marcar` : ""].filter(Boolean).join(" · ")}; };
/* Lo que se evalúa de un OA abordado en parte: los indicadores abordados; si solo se marcaron los que no, el resto */
const evaluaParte = (m, L)=>{ const si = L.filter(x=> m[nrmInd(x.t)] === "si"); return (si.length ? si : L.some(x=> m[nrmInd(x.t)] === "no") ? L.filter(x=> m[nrmInd(x.t)] !== "no") : []).map(x=> x.t); };
const indAbHTML = (x, k, m)=>{ const v = m[nrmInd(x.t)], B = (q, t)=> `<button type="button" data-ai="${q}" data-k="${k}" class="${v === q ? "on " + q : ""}" aria-pressed="${v === q}"><i>${v === q ? ico("check") : ""}</i>${t}</button>`; return `<div class="oa-ind ab-i ${v ? "m-" + v : ""}"><span>${esc(x.t)}${x.propio ? `<em>Propio</em>` : ""}</span><div>${B("si", "Abordado")}${B("no", "No abordado")}</div></div>`; };
/* Resultados que la app tiene de ese OA, del mismo año: {número: {p, flojo}} */
function ayudaAb(asig, nivel){ const A = {}, a = anioAb(), de = (n)=> A[n] = A[n] || {v:[], m:[]};
  datosResultados({per:"", asig}).filter(x=> nivelDeCurso(x.curso) === nivel && x.f.getFullYear() === a).forEach(x=> x.oas.forEach(n=> de(n).v.push(x.poa[n] ?? x.logro)));
  filasFormativas({asig}).filter(x=> nivelDeCurso(x.curso) === nivel && x.f.getFullYear() === a).forEach(x=> x.V.forEach(([c, v])=>{ if(c.oa) de(c.oa).m.push(v); }));
  Object.values(A).forEach(x=>{ x.p = prom_(x.v); x.N = x.m.length ? nivF(x.m) : null; }); return A; }
const txtAyuda = (x, nivel)=> !x ? "" : [x.p != null ? `logro ${x.p}% en ${nivel}°` : "", x.N && flojoF(x.N) ? "por reforzar en revisiones rápidas" : ""].filter(Boolean).join(" · ");
const motivoAb = (asig, nivel, c, A)=> [((AB_EST.find(e=> e.k === estadosAb(asig, nivel)[c])||{}).n || "").toLowerCase(), txtAyuda(A[numOA(c)], nivel)].filter(Boolean).join(" · ");
/* Bloque que va dentro de cada OA de la lista */
function abHTML(asig, nivel, o, A){ const e = estadosAb(asig, nivel)[o.c], t = txtAyuda(A[numOA(o.c)], nivel);
  return `${t ? `<p class="ab-ay">${ico("chart-column")} ${esc(t[0].toUpperCase() + t.slice(1))}</p>` : ""}<b class="ab-p">¿Se abordó en ${anioAb()}?</b><div class="ab-g" role="group" aria-label="¿Se abordó en ${anioAb()}?">${AB_EST.map(x=> `<button type="button" data-ab="${x.k}" class="${e === x.k ? "on" : ""}" aria-pressed="${e === x.k}" style="--c:${x.c}; --f:${x.f}">${x.n}</button>`).join("")}</div>`; }
const resumenAb = (asig, nivel, oas)=>{ const E = estadosAb(asig, nivel), n = (k)=> oas.filter(o=> E[o.c] === k).length, s = oas.length - n("si") - n("parte") - n("no"); return {s, t:[`${n("si")} ${n("si") === 1 ? "abordado" : "abordados"}`, `${n("parte")} en parte`, `${n("no")} no ${n("no") === 1 ? "abordado" : "abordados"}`, s ? `${s} sin marcar` : ""].filter(Boolean).join(" · ")}; };
/* Al elegir «Evaluación diagnóstica»: no se elige ni se supone nada */
async function cargarDiagnostico(){ const nivel = nivelDeCurso($("#selCurso").value); if(!nivel) return; st.nivelOA = nivelAnterior(nivel); pintarOAZona(); }
/* Los OA de la diagnóstica son de otro curso: al cambiar de material no se mezclan con los del curso actual */
function separaDg(){ const dg = st.plantilla === "diagnostica", L = (st.oas||[]).filter(o=> !!o.dg === dg); if(st.eraDg !== dg || L.length !== (st.oas||[]).length){ st.eraDg = dg; st.oas = L; if($("#selCurso") && $("#selCurso").value) pintarOAZona(); } }
/* Zona de objetivos en Crear */
async function pintarDiag(z, asig, n){ const nA = nivelAnterior(n), pri = +n === 1; st.nivelOA = nA; let oas = []; try{ const d = await curriculo(asig); oas = (d.niveles[nA]||{}).oas || []; }catch(e){}
  if(st.plantilla !== "diagnostica" || $("#selAsig").value !== asig || nivelDeCurso($("#selCurso").value) !== n) return;
  if(!oas.length){ z.innerHTML = `<p class="nota" style="margin:0 0 10px">No hay OA cargados de ${esc(asig)} en ${nA}° básico. Escribe arriba qué contenidos quieres diagnosticar.</p>`; return; }
  const R = resumenAb(asig, nA, oas), hay = R.s < oas.length;
  z.innerHTML = `<div class="ab-z"><b>${pri ? "Objetivos iniciales de 1° básico" : `Objetivos de ${nA}° básico, ${anioAb()}`}</b><p>${pri ? "Elige los que quieres diagnosticar y sus indicadores." : `Marca cuáles se abordaron y cuáles incluyes en la prueba.`}</p>${!pri && hay ? `<p class="ab-r">${R.t}</p>` : ""}
    <button class="btn ${st.oas.length ? "sec" : "pri"} full" id="btnOA" type="button">${st.oas.length ? "Cambiar objetivos" : pri ? "Elegir objetivos" : "Revisar y elegir objetivos"}</button>${!pri && hay ? `<button class="btn sec full" id="abPdf" type="button">${ico("printer")} Imprimir registro del curso</button>` : ""}</div>
    ${st.oas.length ? `<div class="oa-elegidos">${st.oas.map((o, i)=> `<div class="oa-chip"><b>${esc(o.c)}</b><span>${o.motivo ? `<em class="oa-mot ab-m">${esc(o.motivo)}</em>` : ""}${esc(o.t.length > 110 ? o.t.slice(0, 108) + "…" : o.t)}${o.total ? `<small class="oa-n">${o.elegidos ? `${o.i.length} de ${o.total} indicadores elegidos` : `Todos los indicadores (${o.total})`}</small>` : ""}</span><button type="button" data-q="${i}" aria-label="Quitar">✕</button></div>`).join("")}</div>` : ""}`;
  $("#btnOA").onclick = abrirOA; if($("#abPdf")) $("#abPdf").onclick = ()=> imprimirAb(asig, nA, oas);
  z.querySelectorAll("[data-q]").forEach(b=> b.onclick = ()=>{ st.oas.splice(+b.dataset.q, 1); pintarOAZona(); }); }
/* Registro para guardar o entregar al profesor que recibe el curso */
async function imprimirAb(asig, nivel, oas){ const E = estadosAb(asig, nivel), A = ayudaAb(asig, nivel), hayR = oas.some(o=> txtAyuda(A[numOA(o.c)], nivel)), B = (t)=> ({text:t, bold:true, alignment:"center"}),
    detInd = (o)=>{ if(E[o.c] !== "parte") return []; const m = indsAb(asig, nivel, o.c), L = indsDeOA(asig, nivel, o); return [["si", "Indicadores abordados"], ["no", "Indicadores no abordados"]].flatMap(([k, t])=>{ const X = L.filter(x=> m[nrmInd(x)] === k), e = AB_EST.find(y=> y.k === k); return X.length ? [{text:t + ":", bold:true, fontSize:8.5, color:e.c, margin:[0,4,0,1]}, {ul:X.map(x=> ({text:x, alignment:"justify"})), fontSize:8.5}] : []; }); };
  await pdfDoc(asig, `${nivel}° básico · ${anioAb()}`, {content:[tituloPDF("Registro de objetivos abordados"), {text:`${nivel}° básico, año ${anioAb()}. ${resumenAb(asig, nivel, oas).t}.`, alignment:"center", fontSize:10, color:"#444", margin:[0,0,0,10]},
    tablaPDF([[B("OA"), B("Objetivo de aprendizaje"), B("Estado")].concat(hayR ? [B("Resultados")] : [])].concat(oas.map(o=>{ const e = AB_EST.find(x=> x.k === E[o.c]); return [{text:o.c, bold:true, alignment:"center"}, {stack:[{text:oaLimpio(o.t), alignment:"justify", fontSize:9}].concat(detInd(o))}, {text:e ? e.n : "Sin marcar", bold:!!e, color:e ? e.c : "#777", alignment:"center"}].concat(hayR ? [{text:txtAyuda(A[numOA(o.c)], nivel) || "—", alignment:"center", fontSize:9}] : []); })), hayR ? [40, "*", 72, 82] : [40, "*", 80])]}, `Registro de objetivos ${asig} ${nivel} basico ${anioAb()}`); }
