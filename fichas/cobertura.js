/* Cobertura del colegio: todas las asignaturas de 1° a 8° en una sola vista.
   Junta lo de este profesor con los avances que le envían sus colegas. Un avance trae solo el nombre del profesor y el estado de cada OA:
   nunca estudiantes, notas ni material. Se guarda en K.kit.cobColegio y viaja con la cuenta, como el resto */
const ASIG_COB = ["Lenguaje y Comunicación","Matemática","Ciencias Naturales","Historia, Geografía y Cs. Sociales","Inglés","Educación Física y Salud","Artes Visuales","Música","Tecnología","Orientación"];
const CORTA_COB = {"Lenguaje y Comunicación":"Lenguaje","Ciencias Naturales":"Ciencias","Historia, Geografía y Cs. Sociales":"Historia","Educación Física y Salud":"Ed. Física","Artes Visuales":"Artes"}, cortaCob = (a)=> CORTA_COB[a] || a;
const COB_C = {y:0, ver:"asig"};
/* Año escolar: de marzo a febrero. Lo de enero y febrero todavía es del año anterior */
const anioCob = (t)=>{ const d = new Date(t || Date.now()); return d.getFullYear() - (d.getMonth() < 2 ? 1 : 0); };
const ordE = {pend:0, trab:1, eval:2}, LET_E = {t:"trab", e:"eval"};
/* Mi avance del año: {"0-5": {numOA: "trab"|"eval"}} con el número de la asignatura y el curso */
function miAvance(y){ const O = {}; ASIG_COB.forEach((a, i)=>{ for(let n = 1; n <= 8; n++){ const ev = evidenciasCob(a, String(n)), E = {}; Object.entries(ev).forEach(([k, L])=>{ const V = L.filter(x=> !x.f || anioCob(x.f) === y); if(V.length) E[k] = V.some(x=> x.ev) ? "eval" : "trab"; }); if(Object.keys(E).length) O[i + "-" + n] = E; } }); return O; }
const avancesCol = (y)=> (K.kit.cobColegio || []).filter(x=> x.y === y);
const aniosCob = ()=> [...new Set([anioCob()].concat((K.kit.cobColegio || []).map(x=> x.y), fichas.map(f=> anioCob(f.actualizada || f.creada)), (K.kit.cobertura || []).map(x=> anioCob(x.t))))].filter(y=> y > 2020).sort((a, b)=> b - a).slice(0, 4);
/* Tabla del colegio. Cada OA vale una vez: manda el estado más alto entre los profesores que lo informaron */
async function tablaCob(y){
  const F = [{nom:"", av:miAvance(y)}].concat(avancesCol(y).map(x=> ({nom:x.nom, av:x.av}))), T = [];
  for(let i = 0; i < ASIG_COB.length; i++){ const cu = await curriculo(ASIG_COB[i]), C = [];
    for(let n = 1; n <= 8; n++){ const oas = ((cu.niveles[n] || {}).oas || []).filter(o=> o.k !== "actitud" && o.k !== "habilidad"), k = i + "-" + n, P = F.filter(f=> f.av[k]), E = oas.map(o=>{ const m = String(numOA(o.c)), de = P.filter(f=> f.av[k][m]), e = de.reduce((a, f)=> ordE[f.av[k][m]] > ordE[a] ? f.av[k][m] : a, "pend"); return {o, e, de:de.map(f=> f.nom)}; });
      const ev = E.filter(x=> x.e === "eval").length, tr = E.filter(x=> x.e === "trab").length; C.push({i, n, asig:ASIG_COB[i], tot:oas.length, ev, tr, E, hay:P.length > 0 && ev + tr > 0, nom:P.map(f=> f.nom), pct:oas.length ? Math.round((ev + tr) * 100 / oas.length) : 0}); }
    T.push(C); }
  return T; }
const totCob = (L)=>{ const H = L.filter(c=> c.hay), t = H.reduce((a, c)=> a + c.tot, 0); return t ? Math.round(H.reduce((a, c)=> a + c.ev + c.tr, 0) * 100 / t) : null; };
const tonoCob = (p)=> p == null ? {c:"#5d707d", l:"#f3f6f8", n:"Sin datos"} : p >= 70 ? {c:"#135f3e", l:"#d6efe2", n:"70% o más"} : p >= 40 ? {c:"#7a4b00", l:"#fdebc5", n:"40% a 69%"} : {c:"#9b2c1c", l:"#fbdcd6", n:"Menos de 40%"};

/* ---------- Pantalla ---------- */
const segCob = (v)=> `<div class="seg cob-seg"><button type="button" data-cob="" class="${v ? "" : "on"}">Mi asignatura</button><button type="button" data-cob="col" class="${v ? "on" : ""}">Todo el colegio</button></div>`;
function activarSegCob(){ $$("[data-cob]").forEach(b=> b.onclick = ()=>{ LS.set("cobVista", b.dataset.cob); pintarGuias(); window.scrollTo({top:0}); }); }
async function pintarColegio(c){
  const A = aniosCob(); if(!A.includes(COB_C.y)) COB_C.y = A[0]; const y = COB_C.y;
  let T; try{ T = await tablaCob(y); }catch(e){ c.innerHTML = segCurriculo("cob") + segCob(1) + `<div class="card"><p class="nota" style="margin:0">${esc(esErrorRed(e) ? SIN_RED : e.message)}</p></div>`; activarSegCurriculo(); activarSegCob(); return; }
  const P = T.flat(), con = P.filter(x=> x.hay), g = totCob(P), L = avancesCol(y).sort((a, b)=> a.nom.localeCompare(b.nom, "es")), mio = Object.keys(miAvance(y));
  const cel = (p, t, at)=>{ const z = tonoCob(p); return `<${at ? "button type=\"button\" " + at : "span"} class="cc-c" style="--c:${z.c};--l:${z.l}"><small>${t}</small><b>${p == null ? "–" : p}</b></${at ? "button" : "span"}>`; };
  const fila = (nom, tot, celdas)=> `<div class="cc-f"><div class="cc-n"><b>${esc(nom)}</b><span>${tot == null ? "Sin datos" : tot + "%"}</span></div><div class="cc-g">${celdas}</div></div>`;
  const curso = [1,2,3,4,5,6,7,8].map(n=> totCob(T.map(C=> C[n - 1])));
  c.innerHTML = segCurriculo("cob") + segCob(1) + `
    <div class="card"><h2>Cobertura del colegio</h2>${A.length > 1 ? `<label class="campo"><span>Año escolar</span><select class="inp" id="ccY">${A.map(x=> `<option ${x === y ? "selected" : ""}>${x}</option>`).join("")}</select></label>` : `<p class="nota" style="margin-top:0">Año escolar ${y}</p>`}
      <div class="cob-res"><div class="anillo" style="--v:${g || 0}"><b>${g == null ? "–" : g + "%"}</b><small>cubierto</small></div><div class="cob-num"><div style="--c:#1e8a5f"><b>${con.reduce((a, x)=> a + x.ev, 0)}</b>OA evaluados</div><div style="--c:#1f7fb0"><b>${con.reduce((a, x)=> a + x.tr, 0)}</b>solo trabajados</div><div style="--c:#9aa9b4"><b>${con.reduce((a, x)=> a + x.tot - x.ev - x.tr, 0)}</b>pendientes</div><div style="--c:#7457c0"><b>${con.length} de ${P.length}</b>cursos con datos</div></div></div>
      <p class="nota" style="margin:10px 0 0">Cuenta los OA de contenidos, sin los de habilidades ni actitudes, y solo los cursos con datos.</p></div>
    <div class="card"><h2>Por asignatura y curso</h2><p class="nota" style="margin-top:0">Porcentaje de OA cubiertos. Toca un curso para ver qué falta.</p>
      <div class="cc-l">${[85, 50, 10, null].map(p=>{ const z = tonoCob(p); return `<span style="--c:${z.c};--l:${z.l}">${z.n}</span>`; }).join("")}</div>
      ${fila("Todas las asignaturas", g, curso.map((p, k)=> cel(p, k + 1 + "°")).join(""))}
      ${T.map(C=> fila(C[0].asig, totCob(C), C.map(x=> cel(x.hay ? x.pct : null, x.n + "°", `data-cc2="${x.i}-${x.n}" aria-label="${esc(x.asig)} ${x.n}° básico"`)).join(""))).join("")}
      <button type="button" class="btn pri full" id="ccPdf" style="margin-top:14px">${ico("printer")} Informe para imprimir</button></div>
    <div class="card"><h2>Avances de los profesores</h2><p class="nota" style="margin-top:0">Cada profesor toca «Enviar mi avance» en su app y lo manda por WhatsApp o correo. Quien lleva la cobertura toca «Agregar avance» y pega el mensaje. Viajan solo el nombre del profesor y el estado de los OA.</p>
      <div class="fila2"><button type="button" class="btn sec" id="ccEnv">${ico("send")} Enviar mi avance</button><button type="button" class="btn sec" id="ccAgr">${ico("plus")} Agregar avance</button></div>
      <div class="cc-p"><div><span><b>Lo mío</b><small>${mio.length ? esc(resumenAv(mio)) : "Aún sin OA trabajados este año"}</small></span></div>${L.map(x=> `<div><span><b>${esc(x.nom)}</b><small>${esc(resumenAv(Object.keys(x.av)))} · ${new Date(x.t).toLocaleDateString("es-CL")}</small></span><button type="button" class="btn-ico" data-ccq="${esc(x.id)}" aria-label="Quitar el avance de ${esc(x.nom)}">${ico("trash-2")}</button></div>`).join("")}</div></div>`;
  activarSegCurriculo(); activarSegCob();
  if($("#ccY")) $("#ccY").onchange = e=>{ COB_C.y = +e.target.value; pintarColegio(c); };
  $$("[data-cc2]").forEach(b=> b.onclick = ()=>{ const [i, n] = b.dataset.cc2.split("-").map(Number); detalleCob(c, T[i][n - 1], y); });
  $$("[data-ccq]").forEach(b=> b.onclick = ()=>{ const x = L.find(z=> z.id === b.dataset.ccq); if(!x || !confirm(`¿Quitar el avance de ${x.nom}?`)) return; borrarDelKit("cobColegio", x.id); repintaCol(c); });
  $("#ccEnv").onclick = ()=> enviarAvance(y); $("#ccAgr").onclick = ()=> agregarAvance(c); $("#ccPdf").onclick = ()=> pdfColegio(T, y); }
const repintaCol = async (c)=>{ const s = window.scrollY; await pintarColegio(c); window.scrollTo({top:s}); };
/* «Matemática 5° y 6°, Ciencias 5°» */
function resumenAv(K_){ const M = new Map(); K_.forEach(k=>{ const [i, n] = k.split("-").map(Number); if(!M.has(i)) M.set(i, []); M.get(i).push(n); }); return [...M].sort((a, b)=> a[0] - b[0]).map(([i, N])=> cortaCob(ASIG_COB[i]) + " " + (N.length > 3 && Math.max(...N) - Math.min(...N) === N.length - 1 ? `${Math.min(...N)}° a ${Math.max(...N)}°` : yLista(N.sort().map(n=> n + "°")))).join(", "); }

/* ---------- Un curso: qué está hecho y qué falta ---------- */
function detalleCob(c, x, y){
  const V = $("#trCuerpo"), cur = `${x.n}° básico`, ahora = y === anioCob(), nivel = String(x.n);
  const pintar = (x)=>{ const G = [["pend","Pendientes"],["trab","Solo trabajados"],["eval","Evaluados"]], top = V.querySelector(".cc-d") ? V.querySelector(".cc-d").scrollTop : 0, otros = x.nom.filter(Boolean);
    V.innerHTML = `<h3 style="padding-right:52px">${esc(x.asig)}</h3><p class="nota" style="margin:2px 0 10px">${cur} · ${x.hay ? x.pct + "% cubierto" : "Sin datos"}${otros.length ? " · Informó " + esc(yLista(otros)) : ""}</p>
      ${ahora ? `<p class="nota" style="margin:0 0 8px">Si algo se hizo fuera de la app, márcalo aquí.</p>` : ""}
      <div class="cc-d">${G.map(([k, t])=>{ const L = x.E.filter(z=> z.e === k); return L.length ? `<h4 style="--c:${EST_COB[k].c}">${t} <span>${L.length}</span></h4>${L.map(z=>{ const m = (K.kit.cobertura || []).find(q=> q.id === `cb-${x.asig}-${nivel}-${z.o.c}` && !q.ind), mi = m && anioCob(m.t) === y ? m.est : ""; return `<div class="cc-o"><p><b>${esc(z.o.c)}</b> ${esc(oaLimpio(z.o.t))}</p>${ahora ? `<div class="cc-m">${[["trab","Trabajado"],["eval","Evaluado"]].map(([e, n])=> `<button type="button" data-m="${esc(z.o.c)}|${e}" class="${mi === e ? "on" : ""}" aria-pressed="${mi === e}">${n}</button>`).join("")}</div>` : ""}</div>`; }).join("")}` : ""; }).join("")}</div>
      <button type="button" class="btn sec full" id="ccIr" style="margin-top:12px">Abrir y crear material</button>`;
    V.querySelector(".cc-d").scrollTop = top;
    V.querySelectorAll("[data-m]").forEach(b=> b.onclick = async ()=>{ const [cod, e] = b.dataset.m.split("|"), L = kitLista("cobertura"), id = `cb-${x.asig}-${nivel}-${cod}`, i = L.findIndex(q=> q.id === id), era = i >= 0 ? L[i].est : ""; if(i >= 0) L.splice(i, 1); if(era !== e) L.push({id, t:Date.now(), asig:x.asig, nivel, c:cod, est:e}); guardarKit(); pintar((await tablaCob(y))[x.i][x.n - 1]); repintaCol(c); });
    $("#ccIr").onclick = ()=>{ cerrarVentanas(); LS.set("cobB", Object.assign(LS.get("cobB", {}), {asig:x.asig, curso:cur, fil:"pend"})); LS.set("cobVista", ""); pintarGuias(); window.scrollTo({top:0}); }; };
  V.innerHTML = ""; pintar(x); abrirVentana("#vTray"); }

/* ---------- Enviar y agregar ---------- El código va dentro del mensaje, entre corchetes y con letras que WhatsApp no cambia */
const codAv = (o)=>{ const b = new TextEncoder().encode(JSON.stringify(o)); let s = ""; b.forEach(x=>{ s += String.fromCharCode(x); }); return "[COBJP2:" + btoa(s).replace(/\//g, "-").replace(/=+$/, "") + "]"; };
function leerAvances(t){ const R = [], malos = []; for(const m of String(t || "").matchAll(/\[\s*COBJP2:([\sA-Za-z0-9+\-]+)\]/g)){ try{ const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/\s+/g, "").replace(/-/g, "/")), x=> x.charCodeAt(0)))), av = {};
      Object.entries(o.c || {}).forEach(([k, s])=>{ const z = /^(\d)-([1-8])$/.exec(k); if(!z || !ASIG_COB[+z[1]]) return; const E = {}; String(s).split(",").forEach(p=>{ const q = /^(\d{1,2}|H [a-zñ])([te])$/.exec(p); if(q) E[q[1]] = LET_E[q[2]]; }); if(Object.keys(E).length) av[k] = E; });
      const nom = String(o.n || "").replace(/[<>]/g, "").trim().slice(0, 60), y = +o.y; if(!nom || !(y > 2020 && y < 2100) || !Object.keys(av).length) throw 0; R.push({nom, y, t:Math.min(+o.t || Date.now(), Date.now()), av}); }catch(e){ malos.push(1); } } return {R, malos:malos.length}; }
function enviarAvance(y){
  const nom = nombreProf().trim(); if(!nom){ toast("Primero escribe tu nombre en Ajustes, «Mi perfil»", 4000); return; }
  const av = miAvance(y), Q = Object.keys(av); if(!Q.length){ toast(`Aún no tienes OA trabajados en ${y}. Marca los que ya hiciste y vuelve a tocar.`, 4500); return; }
  const c = Object.fromEntries(Object.entries(av).map(([k, E])=> [k, Object.entries(E).map(([n, e])=> n + e[0]).join(",")])), txt = `Cobertura curricular ${y}\n${nom}\n${resumenAv(Q)}\n\nPara agregarla: Fichas JP2, Currículo, Cobertura, Todo el colegio, «Agregar avance», y pegar este mensaje completo.\n\n${codAv({n:nom, y, t:Date.now(), c})}`;
  const V = $("#trCuerpo"); V.innerHTML = `<h3 style="padding-right:52px">Enviar mi avance</h3><p class="nota" style="margin:2px 0 10px">${esc(nom)} · ${y}</p><div class="aviso ok" style="margin-bottom:12px">${esc(resumenAv(Q))}</div><p class="nota" style="margin:0 0 12px">El mensaje termina con un código largo. Hay que enviarlo completo.</p><div class="fila2"><button type="button" class="btn pri" id="ccC">${ico("send")} Compartir</button><button type="button" class="btn sec" id="ccT">Copiar</button></div>`; abrirVentana("#vTray");
  const cop = async ()=> toast(await copiar(txt) ? "Copiado ✓ Pégalo en el chat" : "No se pudo copiar"); $("#ccT").onclick = cop; $("#ccC").onclick = async ()=>{ if(navigator.share){ try{ await navigator.share({text:txt}); return; }catch(e){ if(e.name === "AbortError") return; } } cop(); }; }
function agregarAvance(c){
  const V = $("#trCuerpo"); V.innerHTML = `<h3 style="padding-right:52px">Agregar avance</h3><p class="nota" style="margin:2px 0 10px">Pega el mensaje completo que te envió tu colega. Puedes pegar varios juntos. Si ya tenías uno suyo, queda el más nuevo.</p><textarea class="inp" id="ccP" rows="6" placeholder="Mantén presionado y elige Pegar"></textarea><button type="button" class="btn pri full" id="ccOk" style="margin-top:12px">Agregar</button>`; abrirVentana("#vTray");
  $("#ccOk").onclick = ()=>{ const {R, malos} = leerAvances($("#ccP").value); if(!R.length){ toast(malos || /COBJP2/.test($("#ccP").value) ? "El código llegó incompleto. Pide que lo envíen de nuevo y pega el mensaje entero." : "No encuentro el código. Pega el mensaje entero, hasta el final.", 5000); return; }
    const L = kitLista("cobColegio"), yo = planoTxt(nombreProf()), N = []; let mio = 0, viejo = 0; R.forEach(r=>{ if(planoTxt(r.nom) === yo){ mio++; return; } const ya = L.filter(x=> x.y === r.y && planoTxt(x.nom) === planoTxt(r.nom)); if(ya.some(x=> x.t > r.t)){ viejo++; return; } /* cada avance lleva su propio id: uno borrado no vuelve desde la nube ni impide agregar el siguiente */ ya.forEach(x=> borrarDelKit("cobColegio", x.id)); kitLista("cobColegio").push(Object.assign({id:"cc" + uid()}, r)); N.push(r.nom); COB_C.y = r.y; });
    if(!N.length){ toast(mio ? "Ese avance es tuyo: lo tuyo ya se cuenta solo." : "Ya tienes un avance más nuevo de ese profesor.", 4000); return; }
    guardarKit(); cerrarVentanas(); repintaCol(c); toast(`Agregado: ${yLista(N)} ✓${malos ? ` ${malos === 1 ? "Un código llegó incompleto" : malos + " códigos llegaron incompletos"}.` : ""}`, 4000); }; }

/* ---------- Informe ---------- */
async function pdfColegio(T, y){
  const P = T.flat(), con = P.filter(x=> x.hay); if(!con.length){ toast("Aún no hay datos de este año para el informe", 3500); return; }
  const C = triC(["#1f66ad","#134474","#e3eefa"]), cb = (t)=> ({text:t, bold:true, color:"#ffffff", fillColor:C.o, alignment:"center"}), ce = (p, b)=>{ const z = tonoCob(p); return {text:p == null ? "–" : p + "%", alignment:"center", bold:!!b || p != null, color:z.c, fillColor:z.l}; };
  const mapa = [[cb("Asignatura")].concat([1,2,3,4,5,6,7,8].map(n=> cb(n + "°")), cb("Total"))].concat(T.map(F=> [{text:F[0].asig, bold:true}].concat(F.map(x=> ce(x.hay ? x.pct : null)), ce(totCob(F), 1))), [[{text:"Total por curso", bold:true}].concat([0,1,2,3,4,5,6,7].map(n=> ce(totCob(T.map(F=> F[n])), 1)), ce(totCob(P), 1))]);
  const oa = (L)=> L.map(z=> z.o.c.replace(/^OA\s*(?=\d)/, "")).join(", ") || "Ninguno", tit = (t)=> ({text:t, bold:true, fontSize:12, color:C.o, margin:[0,12,0,5], headlineLevel:90});
  const det = [[cb("Asignatura"), cb("Curso"), cb("Cubierto"), cb("Evaluados"), cb("Solo trabajados"), cb("OA pendientes")]].concat(con.map(x=> [{text:x.asig, bold:true}, {text:x.n + "°", alignment:"center"}, ce(x.pct), {text:`${x.ev} de ${x.tot}`, alignment:"center"}, {text:`${x.tr} de ${x.tot}`, alignment:"center"}, {text:oa(x.E.filter(z=> z.e === "pend")), fontSize:8.5}]));
  const lay = {hLineWidth:()=> .5, vLineWidth:()=> .5, hLineColor:()=> "#c4d0d8", vLineColor:()=> "#c4d0d8", paddingTop:()=> 4, paddingBottom:()=> 4}, L = avancesCol(y), sin = T.filter(F=> !F.some(x=> x.hay)).map(F=> F[0].asig);
  await hacerPDF({pageMargins:[30,26,30,26], defaultStyle:{font:"Roboto", fontSize:9.5}, content:[await cabPDF("-"),
    {text:`Cobertura curricular ${y}`, fontSize:16, bold:true, color:C.o, alignment:"center", margin:[0,0,0,2]}, {text:`1° a 8° básico · ${new Date().toLocaleDateString("es-CL")}`, alignment:"center", color:"#555", margin:[0,0,0,8]},
    {text:`${totCob(P)}% de los OA cubiertos en ${con.length} de ${P.length} cursos y asignaturas con datos. Un OA está cubierto cuando se trabajó o se evaluó. Se cuentan los OA de contenidos, sin los de habilidades ni actitudes.`, alignment:"justify", margin:[0,0,0,2]},
    tit("Porcentaje por asignatura y curso"), {table:{headerRows:1, dontBreakRows:true, widths:["*"].concat(Array(9).fill(36)), body:mapa}, layout:lay},
    sin.length ? {text:[{text:"Sin datos: ", bold:true}, yLista(sin) + "."], margin:[0,6,0,0], fontSize:9} : "",
    tit("Qué falta en cada curso"), {_just:true, table:{headerRows:1, dontBreakRows:true, widths:[118, 32, 46, 50, 52, "*"], body:det}, layout:lay},
    L.length ? {text:[{text:"Informaron: ", bold:true}, yLista([nombreProf()].filter(Boolean).concat(L.map(x=> x.nom))) + "."], margin:[0,8,0,0], fontSize:9} : ""]}, `Cobertura curricular ${y}`); }
