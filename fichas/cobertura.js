/* Cobertura del colegio: todas las asignaturas de 1° a 8° en una sola vista.
   Junta lo de este profesor con los avances que le envían sus colegas. Un avance trae solo el nombre del profesor y el estado de cada OA:
   nunca estudiantes, notas ni material. Se guarda en K.kit.cobColegio y viaja con la cuenta, como el resto */
const ASIG_COB = ["Lenguaje y Comunicación","Matemática","Ciencias Naturales","Historia, Geografía y Cs. Sociales","Inglés","Educación Física y Salud","Artes Visuales","Música","Tecnología","Orientación"];
const CORTA_COB = {"Lenguaje y Comunicación":"Lenguaje","Ciencias Naturales":"Ciencias","Historia, Geografía y Cs. Sociales":"Historia","Educación Física y Salud":"Ed. Física","Artes Visuales":"Artes"}, cortaCob = (a)=> CORTA_COB[a] || a;
/* sub: "" todas las asignaturas, "a3" una asignatura, "gr" los avances de colegas */
const COB_C = {y:0, sub:"", pos:0};
/* Año escolar: de marzo a febrero. Lo de enero y febrero todavía es del año anterior */
const anioCob = (t)=>{ const d = new Date(t || Date.now()); return d.getFullYear() - (d.getMonth() < 2 ? 1 : 0); };
const ordE = {pend:0, trab:1, eval:2}, LET_E = {t:"trab", e:"eval"};
/* Mi avance del año: {"0-5": {numOA: "trab"|"eval"}} con el número de la asignatura y el curso */
function miAvance(y){ const O = {}; ASIG_COB.forEach((a, i)=>{ for(let n = 1; n <= 8; n++){ const ev = evidenciasCob(a, String(n)), E = {}; Object.entries(ev).forEach(([k, L])=>{ const V = L.filter(x=> !x.f || anioCob(x.f) === y); if(V.length) E[k] = V.some(x=> x.ev) ? "eval" : "trab"; }); if(Object.keys(E).length) O[i + "-" + n] = E; } }); return O; }
/* Los avances pegados a mano y los del grupo. Si un profesor está en los dos, vale el más nuevo */
const avancesCol = (y)=>{ const M = new Map(); (K.kit.cobColegio || []).concat(grupoCob().filas).filter(x=> x.y === y).forEach(x=>{ const k = planoTxt(x.nom), a = M.get(k); if(!a || x.t > a.t) M.set(k, x); }); return [...M.values()]; };
const aniosCob = ()=> [...new Set([anioCob()].concat((K.kit.cobColegio || []).concat(grupoCob().filas).map(x=> x.y), fichas.map(f=> anioCob(f.actualizada || f.creada)), (K.kit.cobertura || []).map(x=> anioCob(x.t))))].filter(y=> y > 2020).sort((a, b)=> b - a).slice(0, 4);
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
function activarSegCob(){ $$("[data-cob]").forEach(b=> b.onclick = ()=>{ LS.set("cobVista", b.dataset.cob); COB_C.sub = ""; pintarGuias(); window.scrollTo({top:0}); }); }
async function pintarColegio(c){
  const A = aniosCob(); if(!A.includes(COB_C.y)) COB_C.y = A[0]; const y = COB_C.y;
  let T; try{ T = await tablaCob(y); }catch(e){ c.innerHTML = segCurriculo("cob") + segCob(1) + `<div class="card"><p class="nota" style="margin:0">${esc(esErrorRed(e) ? SIN_RED : e.message)}</p></div>`; activarSegCurriculo(); activarSegCob(); return; }
  const P = T.flat(), con = P.filter(x=> x.hay), g = totCob(P), L = avancesCol(y).sort((a, b)=> a.nom.localeCompare(b.nom, "es")), mio = Object.keys(miAvance(y)), sub = COB_C.sub, F = sub.startsWith("a") ? T[+sub.slice(1)] : null;
  const van = (X)=> X.reduce((a, x)=> a + x.ev + x.tr, 0), tot = (X)=> X.reduce((a, x)=> a + x.tot, 0);
  /* Una línea por asignatura o curso: nombre, cuánto va y barra */
  const fila = (at, nom, det, p)=>{ const z = tonoCob(p); return `<button type="button" class="cc-r" ${at} style="--c:${z.c};--l:${z.l}"><span class="cc-rt"><b>${esc(nom)}</b><small>${det}</small>${p == null ? "" : `<i><i style="width:${p}%"></i></i>`}</span><em>${p == null ? "–" : p + "%"}</em>${ico("chevron-right")}</button>`; };
  const vuelta = (t)=> `<button type="button" class="cc-vol" id="ccVol">${ico("chevron-left")} ${t}</button>`, res = (X, p, quien)=>{ const H = X.filter(x=> x.hay); return `<div class="cc-res"><div class="anillo" style="--v:${p || 0}"><b>${p == null ? "–" : p + "%"}</b></div><p>${H.length ? `<b>${van(H)} de ${tot(H)} OA</b> ya se trabajaron${quien}. Faltan ${tot(H) - van(H)}.` : `Todavía no hay datos${quien}.`}</p></div>`; };
  let h;
  if(F){ const p = totCob(F); h = vuelta("Todas las asignaturas") + `<div class="card"><h2>${esc(F[0].asig)}</h2>${res(F, p, F.some(x=> !x.hay) && F.some(x=> x.hay) ? " en los cursos con datos" : "")}</div>
    <div class="card"><h2>Elige un curso</h2><p class="nota" style="margin-top:0">Verás qué OA faltan y podrás marcar los que ya se hicieron.</p>${F.map(x=> fila(`data-cc2="${x.i}-${x.n}"`, x.n + "° básico", x.hay ? `${x.ev + x.tr} de ${x.tot} OA` : "Sin datos", x.hay ? x.pct : null)).join("")}</div>`; }
  else if(sub === "gr") h = vuelta("Cobertura del colegio") + `<div class="card"><h2>Avances de colegas</h2><div id="ccGr"></div>
      <div class="cc-p"><div><span><b>Lo mío</b><small>${mio.length ? esc(resumenAv(mio)) : "Aún sin OA trabajados este año"}</small></span></div>${L.map(x=> `<div><span><b>${esc(x.nom)}</b><small>${esc(resumenAv(Object.keys(x.av)) || "Aún sin OA trabajados")} · ${new Date(x.t).toLocaleDateString("es-CL")}</small></span>${x.gr ? `<em class="cc-gr">Grupo</em>` : `<button type="button" class="btn-ico" data-ccq="${esc(x.id)}" aria-label="Quitar el avance de ${esc(x.nom)}">${ico("trash-2")}</button>`}</div>`).join("")}</div>
      <details class="cc-man"><summary>${grupoCob().cod ? "¿Alguien no está en el grupo?" : "Juntarlos por WhatsApp"}</summary><p class="nota">El profesor toca «Enviar mi avance» en su app y te lo manda. Tú tocas «Agregar avance» y pegas el mensaje. Viajan solo su nombre y el estado de los OA.</p><div class="fila2"><button type="button" class="btn sec" id="ccEnv">${ico("send")} Enviar mi avance</button><button type="button" class="btn sec" id="ccAgr">${ico("plus")} Agregar avance</button></div></details></div>`;
  else h = `<div class="card"><h2>Cobertura del colegio ${y}</h2>${A.length > 1 ? `<label class="campo"><span>Año escolar</span><select class="inp" id="ccY">${A.map(x=> `<option ${x === y ? "selected" : ""}>${x}</option>`).join("")}</select></label>` : ""}${res(P, g, con.length && con.length < P.length ? " en los cursos con datos" : "")}</div>
    <div class="card"><h2>Elige una asignatura</h2>${T.map((C, i)=>{ const H = C.filter(x=> x.hay); return fila(`data-cca="a${i}"`, C[0].asig, H.length ? `${van(H)} de ${tot(H)} OA · ${H.length === 8 ? "1° a 8°" : H.length > 3 ? H.length + " cursos" : yLista(H.map(x=> x.n + "°"))}` : "Sin datos", totCob(C)); }).join("")}</div>
    <div class="card"><h2>Más</h2><button type="button" class="cc-r" data-cca="gr" style="--c:#4a2f8a;--l:#ece6f8"><span class="cc-ri">${ico("users")}</span><span class="cc-rt"><b>Avances de colegas</b><small>${L.length ? nq(L.length, "profesor informó su avance", "profesores informaron su avance") : "Suma lo que han hecho los demás profesores"}</small></span>${ico("chevron-right")}</button>
      <button type="button" class="cc-r" id="ccPdf" style="--c:#134474;--l:#e3eefa"><span class="cc-ri">${ico("printer")}</span><span class="cc-rt"><b>Informe para imprimir</b><small>Todas las asignaturas y los OA que faltan</small></span>${ico("chevron-right")}</button></div>`;
  c.innerHTML = segCurriculo("cob") + segCob(1) + h;
  activarSegCurriculo(); activarSegCob(); pintarGrupoCol(c); ccAbre(); const b = (q, f)=>{ const x = $(q); if(x) x.onclick = f; };
  if($("#ccY")) $("#ccY").onchange = e=>{ COB_C.y = +e.target.value; pintarColegio(c); };
  $$("[data-cca]").forEach(x=> x.onclick = async ()=>{ COB_C.pos = window.scrollY; COB_C.sub = x.dataset.cca; await pintarColegio(c); window.scrollTo({top:0}); });
  b("#ccVol", async ()=>{ COB_C.sub = ""; await pintarColegio(c); window.scrollTo({top:COB_C.pos || 0}); });
  $$("[data-cc2]").forEach(x=> x.onclick = ()=>{ const [i, n] = x.dataset.cc2.split("-").map(Number); detalleCob(c, T[i][n - 1], y); });
  $$("[data-ccq]").forEach(q=> q.onclick = ()=>{ const x = L.find(z=> z.id === q.dataset.ccq); if(!x || !confirm(`¿Quitar el avance de ${x.nom}?`)) return; borrarDelKit("cobColegio", x.id); repintaCol(c); });
  b("#ccEnv", ()=> enviarAvance(y)); b("#ccAgr", ()=> agregarAvance(c)); b("#ccPdf", ()=> pdfColegio(T, y)); }
const repintaCol = async (c)=>{ const s = window.scrollY; await pintarColegio(c); window.scrollTo({top:s}); };
/* «Matemática 5° y 6°, Ciencias 5°» */
function resumenAv(K_){ const M = new Map(); K_.forEach(k=>{ const [i, n] = k.split("-").map(Number); if(!M.has(i)) M.set(i, []); M.get(i).push(n); }); return [...M].sort((a, b)=> a[0] - b[0]).map(([i, N])=> cortaCob(ASIG_COB[i]) + " " + (N.length > 3 && Math.max(...N) - Math.min(...N) === N.length - 1 ? `${Math.min(...N)}° a ${Math.max(...N)}°` : yLista(N.sort().map(n=> n + "°")))).join(", "); }

/* ---------- Un curso: qué está hecho y qué falta ---------- */
function detalleCob(c, x, y){
  const V = $("#trCuerpo"), cur = `${x.n}° básico`, ahora = y === anioCob(), nivel = String(x.n);
  const pintar = (x)=>{ const G = [["pend","Faltan"],["trab","Trabajados"],["eval","Trabajados y evaluados"]], top = V.querySelector(".cc-d") ? V.querySelector(".cc-d").scrollTop : 0, otros = x.nom.filter(Boolean);
    V.innerHTML = `<h3 style="padding-right:52px">${esc(x.asig)}</h3><p class="nota" style="margin:2px 0 10px">${cur} · ${x.ev + x.tr} de ${x.tot} OA trabajados${otros.length ? " · Informó " + esc(yLista(otros)) : ""}</p>
      ${ahora ? `<p class="nota" style="margin:0 0 8px">Marca los que ya se hicieron.</p>` : ""}
      <div class="cc-d">${G.map(([k, t])=>{ const L = x.E.filter(z=> z.e === k); return L.length ? `<h4 style="--c:${EST_COB[k].c}">${t} <span>${L.length}</span></h4>${L.map(z=>{ const m = (K.kit.cobertura || []).find(q=> q.id === `cb-${x.asig}-${nivel}-${z.o.c}` && !q.ind), mi = m && anioCob(m.t) === y ? m.est : ""; return `<div class="cc-o"><p><b>${esc(z.o.c)}</b> ${esc(oaLimpio(z.o.t))}</p>${ahora ? `<div class="cc-m">${[["trab","Trabajado"],["eval","Evaluado"]].map(([e, n])=> `<button type="button" data-m="${esc(z.o.c)}|${e}" class="${mi === e ? "on" : ""}" aria-pressed="${mi === e}">${n}</button>`).join("")}</div>` : ""}</div>`; }).join("")}` : ""; }).join("")}</div>
      <button type="button" class="btn sec full" id="ccIr" style="margin-top:12px">Abrir y crear material</button>`;
    V.querySelector(".cc-d").scrollTop = top;
    V.querySelectorAll("[data-m]").forEach(b=> b.onclick = async ()=>{ const [cod, e] = b.dataset.m.split("|"), L = kitLista("cobertura"), id = `cb-${x.asig}-${nivel}-${cod}`, i = L.findIndex(q=> q.id === id), era = i >= 0 ? L[i].est : ""; if(i >= 0) L.splice(i, 1); if(era !== e) L.push({id, t:Date.now(), asig:x.asig, nivel, c:cod, est:e}); guardarKit(); pintar((await tablaCob(y))[x.i][x.n - 1]); repintaCol(c); });
    $("#ccIr").onclick = ()=>{ cerrarVentanas(); LS.set("cobB", Object.assign(LS.get("cobB", {}), {asig:x.asig, curso:cur, fil:"pend"})); LS.set("cobVista", ""); pintarGuias(); window.scrollTo({top:0}); }; };
  V.innerHTML = ""; pintar(x); abrirVentana("#vTray"); }

/* ---------- Enviar y agregar ---------- El código va dentro del mensaje, entre corchetes y con letras que WhatsApp no cambia */
const cortoAv = (av)=> Object.fromEntries(Object.entries(av).map(([k, E])=> [k, Object.entries(E).map(([n, e])=> n + e[0]).join(",")]));
function largoAv(c){ const av = {}; Object.entries(c || {}).forEach(([k, s])=>{ const z = /^(\d)-([1-8])$/.exec(k); if(!z || !ASIG_COB[+z[1]]) return; const E = {}; String(s).split(",").forEach(p=>{ const q = /^(\d{1,2}|H [a-zñ])([te])$/.exec(p); if(q) E[q[1]] = LET_E[q[2]]; }); if(Object.keys(E).length) av[k] = E; }); return av; }
const codAv = (o)=>{ const b = new TextEncoder().encode(JSON.stringify(o)); let s = ""; b.forEach(x=>{ s += String.fromCharCode(x); }); return "[COBJP2:" + btoa(s).replace(/\//g, "-").replace(/=+$/, "") + "]"; };
function leerAvances(t){ const R = [], malos = []; for(const m of String(t || "").matchAll(/\[\s*COBJP2:([\sA-Za-z0-9+\-]+)\]/g)){ try{ const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/\s+/g, "").replace(/-/g, "/")), x=> x.charCodeAt(0)))), av = largoAv(o.c);
      const nom = String(o.n || "").replace(/[<>]/g, "").trim().slice(0, 60), y = +o.y; if(!nom || !(y > 2020 && y < 2100) || !Object.keys(av).length) throw 0; R.push({nom, y, t:Math.min(+o.t || Date.now(), Date.now()), av}); }catch(e){ malos.push(1); } } return {R, malos:malos.length}; }
function enviarAvance(y){
  const nom = nombreProf().trim(); if(!nom){ toast("Primero escribe tu nombre en Ajustes, «Mi perfil»", 4000); return; }
  const av = miAvance(y), Q = Object.keys(av); if(!Q.length){ toast(`Aún no tienes OA trabajados en ${y}. Marca los que ya hiciste y vuelve a tocar.`, 4500); return; }
  const c = cortoAv(av), txt = `Cobertura curricular ${y}\n${nom}\n${resumenAv(Q)}\n\nPara agregarla: Fichas JP2, Currículo, Cobertura, Todo el colegio, «Avances de colegas», «Agregar avance», y pegar este mensaje completo.\n\n${codAv({n:nom, y, t:Date.now(), c})}`;
  const V = $("#trCuerpo"); V.innerHTML = `<h3 style="padding-right:52px">Enviar mi avance</h3><p class="nota" style="margin:2px 0 10px">${esc(nom)} · ${y}</p><div class="aviso ok" style="margin-bottom:12px">${esc(resumenAv(Q))}</div><p class="nota" style="margin:0 0 12px">El mensaje termina con un código largo. Hay que enviarlo completo.</p><div class="fila2"><button type="button" class="btn pri" id="ccC">${ico("send")} Compartir</button><button type="button" class="btn sec" id="ccT">Copiar</button></div>`; abrirVentana("#vTray");
  const cop = async ()=> toast(await copiar(txt) ? "Copiado ✓ Pégalo en el chat" : "No se pudo copiar"); $("#ccT").onclick = cop; $("#ccC").onclick = async ()=>{ if(navigator.share){ try{ await navigator.share({text:txt}); return; }catch(e){ if(e.name === "AbortError") return; } } cop(); }; }
function agregarAvance(c){
  const V = $("#trCuerpo"); V.innerHTML = `<h3 style="padding-right:52px">Agregar avance</h3><p class="nota" style="margin:2px 0 10px">Pega el mensaje completo que te envió tu colega. Puedes pegar varios juntos. Si ya tenías uno suyo, queda el más nuevo.</p><textarea class="inp" id="ccP" rows="6" placeholder="Mantén presionado y elige Pegar"></textarea><button type="button" class="btn pri full" id="ccOk" style="margin-top:12px">Agregar</button>`; abrirVentana("#vTray");
  $("#ccOk").onclick = ()=>{ const {R, malos} = leerAvances($("#ccP").value); if(!R.length){ toast(malos || /COBJP2/.test($("#ccP").value) ? "El código llegó incompleto. Pide que lo envíen de nuevo y pega el mensaje entero." : "No encuentro el código. Pega el mensaje entero, hasta el final.", 5000); return; }
    const L = kitLista("cobColegio"), yo = planoTxt(nombreProf()), N = []; let mio = 0, viejo = 0; R.forEach(r=>{ if(planoTxt(r.nom) === yo){ mio++; return; } const ya = L.filter(x=> x.y === r.y && planoTxt(x.nom) === planoTxt(r.nom)); if(ya.some(x=> x.t > r.t)){ viejo++; return; } /* cada avance lleva su propio id: uno borrado no vuelve desde la nube ni impide agregar el siguiente */ ya.forEach(x=> borrarDelKit("cobColegio", x.id)); kitLista("cobColegio").push(Object.assign({id:"cc" + uid()}, r)); N.push(r.nom); COB_C.y = r.y; });
    if(!N.length){ toast(mio ? "Ese avance es tuyo: lo tuyo ya se cuenta solo." : "Ya tienes un avance más nuevo de ese profesor.", 4000); return; }
    guardarKit(); cerrarVentanas(); repintaCol(c); toast(`Agregado: ${yLista(N)} ✓${malos ? ` ${malos === 1 ? "Un código llegó incompleto" : malos + " códigos llegaron incompletos"}.` : ""}`, 4000); }; }

/* ---------- Grupo del colegio: los avances llegan solos ----------
   Con cuenta, cada profesor guarda su avance en la tabla cobertura_colegio y ve solo a los de su mismo código. Nadie puede cambiar lo de otro.
   Si la tabla no existe o no hay señal, todo sigue funcionando con los avances por WhatsApp */
const TAB_COB = "cobertura_colegio", RE_GR = /JP2[\s\-–—]*([A-Z0-9]{4})[\s\-–—]*([A-Z0-9]{4})[\s\-–—]*([A-Z0-9]{4})(?![A-Z0-9])/i, codGr = (t)=>{ const m = RE_GR.exec(String(t || "")); return m ? `JP2-${m[1]}-${m[2]}-${m[3]}`.toUpperCase() : ""; };
const COBG = {est:"", yendo:null};
/* Copia en este equipo, para verlo sin señal. Es de una sola cuenta */
function grupoCob(){ const g = LS.get("cobGrupo", null); return g && conCuenta() && g.de === LS.get("kitDe", "") ? g : {cod:"", filas:[], t:0}; }
async function traerGrupo(){
  if(!conCuenta()){ COBG.est = "cuenta"; return; } if(!navigator.onLine){ COBG.est = "red"; return; }
  try{ await conectar(); if(!K.user){ COBG.est = "cuenta"; return; } const de = K.user.id, r = await K.sb.from(TAB_COB).select("user_id, anio, colegio, nombre, avance, actualizado"); if(K.user && K.user.id !== de) return;
    if(r.error){ COBG.est = /42P01|PGRST205/.test(r.error.code || "") || /does not exist|schema cache/i.test(r.error.message || "") ? "no" : "red"; return; }
    const D = r.data || [], mias = D.filter(x=> x.user_id === de).sort((a, b)=> b.anio - a.anio), cod = mias.length ? mias[0].colegio : "", y = anioCob(), hoy = mias.find(x=> x.anio === y);
    LS.set("cobGrupo", {de, cod, t:Date.now(), env:hoy ? JSON.stringify([hoy.nombre, hoy.avance]) : "", envT:hoy ? Date.parse(hoy.actualizado) : 0, filas:D.filter(x=> x.user_id !== de && x.colegio === cod).map(x=> ({id:"gr-" + x.user_id + "-" + x.anio, gr:1, nom:String(x.nombre || "").replace(/[<>]/g, "").slice(0, 80), y:+x.anio, t:Date.parse(x.actualizado) || 0, av:largoAv(x.avance)})).filter(x=> x.nom)}); COBG.est = "ok"; }
  catch(e){ COBG.est = "red"; } }
/* Sube mi avance solo si cambió */
const miFila = ()=> ({nombre:nombreProf().trim().slice(0, 80), avance:cortoAv(miAvance(anioCob()))});
const firmaAv = (o)=> JSON.stringify([o.nombre, Object.entries(o.avance).sort()]);
async function guardarEnGrupo(cod){ const f = miFila(); if(!f.nombre) throw new Error("Primero escribe tu nombre en Ajustes, «Mi perfil»."); const r = await K.sb.from(TAB_COB).upsert(Object.assign({user_id:K.user.id, anio:anioCob(), colegio:cod, actualizado:new Date().toISOString()}, f), {onConflict:"user_id,anio"}); if(r.error) throw new Error("No se pudo guardar en el grupo. Intenta de nuevo."); }
async function avanceSolo(){ const g = grupoCob(); if(!g.cod || !navigator.onLine || !nombreProf().trim()) return; if(COBG.yendo) return COBG.yendo; return COBG.yendo = (async ()=>{ try{ await conectar(); if(!K.user) return; const f = miFila(); let era = ""; try{ const e = JSON.parse(g.env || "[]"); era = firmaAv({nombre:e[0], avance:e[1] || {}}); }catch(e){} if(firmaAv(f) === era) return; await guardarEnGrupo(g.cod); LS.set("cobGrupo", Object.assign({}, grupoCob(), {env:JSON.stringify([f.nombre, f.avance]), envT:Date.now()})); }catch(e){} finally{ COBG.yendo = null; } })(); }
/* Al abrir la pantalla se trae lo nuevo; se vuelve a dibujar solo si algo cambió */
async function ccAbre(){ if(COBG.t && Date.now() - COBG.t < 20000) return; COBG.t = Date.now(); const firma = ()=> JSON.stringify([COBG.est, grupoCob().cod, grupoCob().filas]), a = firma(); await traerGrupo(); await avanceSolo(); const c = $("#guiasBody"); if(firma() !== a && c && LS.get("curVista", "cob") === "cob" && LS.get("cobVista", "") === "col" && vistaActual === "guias" && !document.querySelector(".velo.on")) repintaCol(c); else if($("#ccGr")) pintarGrupoCol(c); }
/* Lo que se crea o marca en la app sube solo, sin abrir esta pantalla */
setInterval(()=>{ if(!document.hidden && grupoCob().cod) avanceSolo(); }, 180000); setTimeout(()=>{ if(grupoCob().cod) avanceSolo(); }, 15000); document.addEventListener("visibilitychange", ()=>{ if(!document.hidden && grupoCob().cod) setTimeout(avanceSolo, 4000); });
function pintarGrupoCol(c){ const z = $("#ccGr"), g = grupoCob(); if(!z) return;
  if(!g.cod && !conCuenta()){ z.innerHTML = `<p class="nota" style="margin-top:0">Para que los avances lleguen solos, cada profesor necesita su cuenta. Se crea aquí mismo.</p><button type="button" class="btn sec full" id="ccCta">Entrar o crear mi cuenta</button>`; $("#ccCta").onclick = ()=>{ ir("ajustes"); abrirAj("cuenta"); }; return; }
  if(!g.cod){ z.innerHTML = COBG.est === "ok" ? `<p class="nota" style="margin-top:0">Con un grupo, los avances llegan solos. Una persona crea el grupo y comparte el código; los demás entran con él una sola vez.</p><div class="fila2"><button type="button" class="btn pri" id="ccNue">Crear el grupo</button><button type="button" class="btn sec" id="ccEnt">Tengo un código</button></div>` : COBG.est === "red" ? `<p class="nota" style="margin-top:0">Sin conexión. El grupo del colegio aparece cuando vuelva.</p>` : ""; }
  else { const n = g.filas.filter(x=> x.y === COB_C.y).length; z.innerHTML = `<div class="cc-cod"><small>Código del grupo</small><b>${esc(g.cod)}</b><small>${n ? nq(n, "colega en el grupo", "colegas en el grupo") : "Aún no entra nadie más"}${g.envT ? " · Tu avance: " + new Date(g.envT).toLocaleDateString("es-CL") : ""}</small></div><div class="fila2"><button type="button" class="btn pri" id="ccInv">${ico("send")} Invitar</button><button type="button" class="btn sec" id="ccSal">Salir del grupo</button></div>`; }
  const b = (id, f)=>{ const x = $("#" + id); if(x) x.onclick = f; };
  b("ccNue", ()=>{ if(!confirm("Se creará el grupo del colegio. Quienes entren con el código verán el nombre de cada profesor y el estado de sus OA, nada más.\n\n¿Crear el grupo?")) return; const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", R_ = crypto.getRandomValues(new Uint8Array(12)), s = [...R_].map(x=> A[x % A.length]).join(""); entrarGrupo(c, `JP2-${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`, true); });
  b("ccEnt", ()=>{ $("#trCuerpo").innerHTML = `<h3 style="padding-right:52px">Entrar al grupo</h3><p class="nota" style="margin:2px 0 10px">Pega el código o el mensaje de invitación completo. Los del grupo verán tu nombre y el estado de tus OA, nada más.</p><input class="inp" id="ccK" placeholder="JP2-XXXX-XXXX-XXXX" autocapitalize="characters" autocomplete="off"><button type="button" class="btn pri full" id="ccKo" style="margin-top:12px">Entrar</button>`; abrirVentana("#vTray"); $("#ccKo").onclick = ()=>{ const k = codGr($("#ccK").value); if(!k){ toast("El código no está completo. Tiene esta forma: JP2-XXXX-XXXX-XXXX", 4500); return; } entrarGrupo(c, k); }; });
  b("ccInv", async ()=>{ const t = `Cobertura curricular del colegio\n\n1. Abre Fichas JP2 y crea tu cuenta en Ajustes, «Mi cuenta». Si ya tienes, entra con ella.\n2. Ve a Currículo, Cobertura, Todo el colegio, «Avances de colegas», «Tengo un código».\n3. Pega este código: ${g.cod}\n\nDesde ahí tu avance se envía solo. Se comparten tu nombre y el estado de tus OA.`; if(navigator.share){ try{ await navigator.share({text:t}); return; }catch(e){ if(e.name === "AbortError") return; } } toast(await copiar(t) ? "Invitación copiada ✓ Pégala en el chat" : "No se pudo copiar"); });
  b("ccSal", async ()=>{ if(!confirm("Tu avance deja de verse en el grupo y tú dejas de ver el de los demás. Lo que has hecho en la app no se borra.\n\n¿Salir del grupo?")) return; cargando(true, "Saliendo del grupo…", ""); try{ await conectar(); if(!K.user) throw 0; const r = await K.sb.from(TAB_COB).delete().eq("user_id", K.user.id); if(r.error) throw 0; LS.set("cobGrupo", null); COBG.t = Date.now(); COBG.est = "ok"; repintaCol(c); }catch(e){ toast("No se pudo salir. Revisa tu conexión e intenta de nuevo.", 4000); } finally{ cargando(false); } }); }
async function entrarGrupo(c, cod, nuevo){ cargando(true, nuevo ? "Creando el grupo…" : "Entrando al grupo…", ""); let m = "";
  try{ if(!navigator.onLine) throw new Error(SIN_RED); await conectar(); if(!K.user) throw new Error("Tu sesión se cerró. Entra otra vez en Ajustes, «Mi cuenta»."); await guardarEnGrupo(cod); await traerGrupo(); COBG.t = Date.now(); cerrarVentanas(); await repintaCol(c); m = nuevo ? "Grupo creado ✓ Toca «Invitar» para compartir el código" : grupoCob().filas.length ? "Ya estás en el grupo ✓" : "Entraste, pero no hay nadie más con ese código. Revisa que esté bien escrito."; }
  catch(e){ m = esErrorRed(e) ? SIN_RED : e.message; } finally{ cargando(false); } toast(m, 5000); }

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
