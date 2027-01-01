/* Trabajos guardados, con el mismo orden en todas las herramientas: tarjetas compactas con los 4 más recientes
   y «Ver todo», que abre una página con buscador y filtro por curso. Los botones son los mismos en las dos vistas */
const N_TRAB = 4, TRAB = {on:false, y:0, q:"", cur:""};
/* L: [{at: atributo que abre, tit, cur: curso, pill, c, ct, t: hora | f: fecha, sub, x: [[atributo, ícono, nombre]]}] */
function trabajos(tit, L, vacio, nom){
  if(!L.length) return vacio ? `<div class="card"><h2>${esc(tit)}</h2><p class="nota" style="margin:0">${esc(vacio)}</p></div>` : "";
  const cu = (x)=> !x.cur ? "" : /^c\d$/.test(x.cur) ? nombreCurso(x.cur) : String(x.cur), distintos = new Set(L.map(cu)).size > 1;
  const fecha = (x)=>{ const d = x.f ? new Date(x.f + "T12:00") : x.t ? new Date(x.t) : null; return d && !isNaN(d) ? `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3).toLowerCase()}${Math.abs(Date.now() - d) > 300 * 86400000 ? " " + d.getFullYear() : ""}` : ""; };
  const corto = (z)=>{ const a = ASIGNATURAS.includes(z) ? abrevAsig(z) : z; return a.length < 18 ? a.replace(/ /g, "\u00a0") : a; }; // lo breve no se parte en dos líneas
  const fila = (x)=>{ const c = cu(x), fe = fecha(x), p = x.pill || (distintos || !fe ? c : "") || fe, s = String(x.sub || "").split(" · ").filter(z=> z && z !== p && !(z === c && !x.pill)), t = String(x.tit || "Sin título");
    return `<div class="tb-i" data-cur="${esc(c)}" ${x.c ? `style="--c:${x.c}; --ct:${x.ct}"` : ""}><button type="button" class="tb-a ${t.length > 46 ? "chica" : ""}" ${x.at}>${p ? `<em>${esc(p)}</em>` : ""}<b>${esc(t)}</b><small>${esc((fe && fe !== p ? [fe] : []).concat(s).map(corto).join(" · "))}</small></button>${(x.x || []).length ? `<div class="tb-x">${x.x.map(([a, i, n])=> `<button type="button" ${a} aria-label="${n}">${ico(i)}</button>`).join("")}</div>` : ""}</div>`; };
  return `<div class="${tit ? "card " : ""}trab" data-tt="${esc(nom || tit)}">${tit ? `<h2>${esc(tit)}</h2>` : ""}<div class="tb-l">${L.map(fila).join("")}</div></div>`;
}
const filasT = (z)=> [...z.querySelector(".tb-l").children];
/* Se aplica cada vez que la herramienta se dibuja, antes de que se vea */
function armarTrab(){
  const B = $("#toolBody"), Z = [...B.querySelectorAll(".trab")].filter(z=> z.querySelector(".tb-l"));
  Z.forEach(z=>{ const n = filasT(z).length; if(n > N_TRAB && !z.querySelector(".tb-todo")){ z.classList.add("corta"); z.insertAdjacentHTML("beforeend", `<button type="button" class="btn sec full tb-todo">Ver todo (${n})</button>`); z.querySelector(".tb-todo").onclick = ()=> abrirTrab(z); } });
  if(TRAB.on){ const z = Z.find(x=> x.dataset.tt === TRAB.tt); z ? paginaTrab(z) : cerrarTrab(true); }
}
function abrirTrab(z){ Object.assign(TRAB, {on:true, y:scrollY, q:"", cur:"", tt:z.dataset.tt, tit:$("#topTit").textContent, sub:$("#topSub").textContent}); paginaTrab(z); scrollTo(0, 0); }
function paginaTrab(z){
  const B = $("#toolBody"); B.querySelectorAll(".tb-oc").forEach(x=> x.classList.remove("tb-oc")); z.classList.add("pag");
  for(let e = z; e !== B; e = e.parentElement) [...e.parentElement.children].forEach(x=>{ if(x !== e && !x.classList.contains("bc-barra")) x.classList.add("tb-oc"); });
  $("#topTit").textContent = z.dataset.tt; $("#topSub").textContent = TRAB.tit; ajustaTit();
  const F = filasT(z), C = [...new Set(F.map(x=> x.dataset.cur).filter(Boolean))].sort((a, b)=> a.localeCompare(b, "es", {numeric:true})); if(TRAB.cur && !C.includes(TRAB.cur)) TRAB.cur = "";
  let h = z.querySelector(".tb-bus"); if(!h){ z.querySelector(".tb-l").insertAdjacentHTML("beforebegin", `<div class="tb-bus"><div class="h-buscar"><input class="inp" type="search" placeholder="Buscar" autocomplete="off" aria-label="Buscar en ${esc(z.dataset.tt)}"></div>${C.length > 1 ? `<select class="inp" aria-label="Curso"><option value="">Todos</option>${C.map(c=> `<option>${esc(c)}</option>`).join("")}</select>` : ""}</div>`); z.insertAdjacentHTML("beforeend", `<p class="nota tb-nada" hidden>No hay trabajos con esa búsqueda.</p>`);
    h = z.querySelector(".tb-bus"); const i = h.querySelector("input"), s = h.querySelector("select"); i.value = TRAB.q; if(s) s.value = TRAB.cur;
    i.oninput = ()=>{ TRAB.q = i.value; filtrar(); }; if(s) s.onchange = ()=>{ TRAB.cur = s.value; filtrar(); }; }
  const filtrar = ()=>{ const q = planoTxt(TRAB.q).split(" ").filter(Boolean); let n = 0; filasT(z).forEach(x=>{ const t = planoTxt(x.textContent + " " + (x.dataset.cur || "")), si = (!TRAB.cur || x.dataset.cur === TRAB.cur) && q.every(w=> t.includes(w)); x.classList.toggle("tb-no", !si); if(si) n++; }); z.querySelector(".tb-nada").hidden = n > 0; }; filtrar();
}
function cerrarTrab(callado){ TRAB.on = false; const B = $("#toolBody"); B.querySelectorAll(".tb-oc").forEach(x=> x.classList.remove("tb-oc")); B.querySelectorAll(".trab.pag").forEach(z=>{ z.classList.remove("pag"); z.querySelectorAll(".tb-no").forEach(x=> x.classList.remove("tb-no")); z.querySelectorAll(".tb-bus,.tb-nada").forEach(x=> x.remove()); });
  $("#topTit").textContent = TRAB.tit; $("#topSub").textContent = TRAB.sub; ajustaTit(); if(!callado) scrollTo(0, TRAB.y); }
/* Abrir un trabajo cierra la página: la herramienta muestra ese trabajo */
$("#toolBody").addEventListener("click", e=>{ if(TRAB.on && e.target.closest(".tb-a")) cerrarTrab(true); }, true);
new MutationObserver(armarTrab).observe($("#toolBody"), {childList:true, subtree:true});
