/* Orden de las pantallas: resumen de «Más opciones» en Crear y menú de Ajustes */
function resumenMas(){
  const ve = (q)=>{ const x = $(q); return !!x && x.style.display !== "none"; }, R = [], txt = (s)=> s.selectedOptions[0] ? s.selectedOptions[0].textContent.trim() : "";
  const c = txt($("#selCant")); R.push(/^Normal$/.test(c) ? "Cantidad normal" : c);
  if($("#selTiempo").closest("label").style.display !== "none") R.push(txt($("#selTiempo")));
  if(ve("#cObj .obj-campo") && $("#txtObjetivo").value.trim()) R.push("Objetivo escrito");
  if(ve("#simceZona") && $("#chkSimce").checked) R.push("Estilo SIMCE");
  if(ve("#tiposZona")){ const T = TIPOS_ITEM.filter(t=> t.id !== "comprension" && st.tipos.includes(t.id)).map(t=> t.nom); R.push(!T.length ? "Preguntas mezcladas" : T.length < 3 ? T.join(" y ") : T.length + " tipos de pregunta"); if(ve("#lecZona") && $("#chkLec").checked) R.push("Con texto para leer"); }
  if(ve("#propZona") && ["repaso","tarea"].includes(st.proposito)) R.push(st.proposito === "tarea" ? "Para la casa" : "Repaso");
  if(ve("#figsZona")) R.push(st.figs === "no" ? "Solo las imágenes necesarias" : "Con imágenes");
  if(ve("#ticketZona") && $("#chkTicket").checked) R.push("Tickets de salida");
  if(ve("#hojaFZona") && $("#chkHojaF").checked) R.push("Corregir con foto");
  if(ve("#cDif")){ const N = NIVELES.filter(n=> st.niveles.includes(n.id)).map(n=> n.nom); if(N.length) R.push(N.length > 1 ? N.length + " versiones" : N[0]); R.push($("#chkPauta").checked ? "Con pauta" : "Sin pauta"); }
  const t = R.filter(Boolean).join(" · "), z = $("#masRes"); if(z.textContent !== t) z.textContent = t;
}
{ let h = 0; const pronto = ()=>{ clearTimeout(h); h = setTimeout(()=>{ try{ resumenMas(); }catch(e){ console.error(e); } }, 40); }, M = $("#cMas");
  ["click","input","change"].forEach(e=> $("#v-crear").addEventListener(e, pronto));
  new MutationObserver(pronto).observe(M.querySelector(".mas-cu"), {subtree:true, childList:true, attributes:true, attributeFilter:["style","class"]});
  /* queda abierto o cerrado como lo dejó cada profesor */
  M.open = LS.get("masAb", false); M.addEventListener("toggle", ()=> LS.set("masAb", M.open)); pronto(); }

/* Ajustes: una lista corta y se entra solo a lo que se necesita */
const AJ_G = [["Tus datos", [["perfil","Mi perfil","users","#7457c0"],["listas","Mis cursos y listas","clipboard-list","#1e8a5f"],["profes","Profesores del colegio","users","#c0436f"],["cuenta","Mi cuenta","cloud","#1f7fb0"]]],
  ["La app", [["ia","Crear con IA","sparkles","#1f7fb0"],["docs","Documentos","file-text","#c98a06"],["fotos","Más fotos profesionales","image","#c0436f"],["respaldo","Respaldo","download","#1e8a5f"]]],
  ["Ayuda y más", [["ayuda","Ayuda","lightbulb","#c98a06"],["apps","Otras apps del colegio","layout-grid","#7457c0"],["fallas","¿Algo no funcionó?","message-square","#c2410c"]]]];
let ajSec = "", ajY = 0;
function estadoAj(id){
  const n = ["c1","c2","c3","c4","c5","c6","c7","c8"].filter(c=> nomina(c).length).length, falta = (t)=> `<u>${t}</u>`;
  return {perfil: nombreProf() ? esc(nombreProf()) : falta("Falta tu nombre"), listas: n ? `${n} ${n === 1 ? "curso" : "cursos"} con lista` : falta("Sin listas"), profes: typeof listaProfes === "function" ? nq(listaProfes().length, "nombre", "nombres") : "", cuenta: conCuenta() ? "Conectada" : "Opcional",
    ia: ajustes.clave ? "Activada" : falta("Falta activarla"), docs: `${ajustes.papel === "oficio" ? "Oficio" : "Carta"}, encabezado y diseño`, fotos: ajustes.pexels ? "Activadas" : "Opcional", respaldo: "Guardar o recuperar lo tuyo", ayuda: "Primeros pasos y privacidad", apps: "Evaluaciones EF, Horarios y Notas", fallas: "Enviar un informe"}[id] || "";
}
function abrirAj(id){
  const V = $("#v-ajustes"), fila = AJ_G.flatMap(g=> g[1]).find(x=> x[0] === id); if(fila && !ajSec) ajY = scrollY; ajSec = fila ? id : ""; V.classList.toggle("en-sec", !!fila);
  V.querySelectorAll("[data-aj]").forEach(c=>{ const on = c.dataset.aj === ajSec; c.classList.toggle("aj-on", on); if(c.tagName === "DETAILS") c.open = on; });
  $("#btnVolver").style.display = fila ? "grid" : "none"; $("#topEscudo").style.display = fila ? "none" : "block";
  $("#topTit").textContent = fila ? fila[1] : "Ajustes"; $("#topSub").textContent = fila ? "Ajustes" : "Tus datos y tu clave"; ajustaTit();
  if(!fila) $("#ajMenu").innerHTML = AJ_G.map(([t, L])=> `<h2 class="aj-gt">${t}</h2><div class="card aj-gr">${L.map(([k, n, i, c])=> `<button type="button" data-ir-aj="${k}" style="--c:${c}"><span class="mos">${ico(i)}</span><span class="aj-tx"><b>${n}</b><small>${estadoAj(k)}</small></span>${ico("chevron-right","flecha")}</button>`).join("")}</div>`).join("");
  if(ajSec === "profes"){ pintarProfes(); traerProfes(); }
  scrollTo(0, 0);
}
function volverAj(){ const y = ajY; abrirAj(""); scrollTo(0, y); }
$("#ajMenu").addEventListener("click", e=>{ const b = e.target.closest("[data-ir-aj]"); if(b) abrirAj(b.dataset.irAj); });
