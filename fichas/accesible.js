/* Evaluar sin barreras: que la dificultad esté en lo que se evalúa y no en entender la pregunta.
   Las reglas van en todo lo que se crea con IA; la revisión de forma funciona sin internet. */
const REGLA_ITEM = `- Cada ítem mide solo su indicador. Quita lo que estorba y no se está evaluando: datos que sobran, vocabulario difícil, situaciones que algunos estudiantes no conocen, enunciados largos. Si lo que se evalúa es justamente leer, el vocabulario o elegir los datos, eso no se simplifica.
- Una sola pregunta o acción por ítem, en oraciones cortas y con un verbo claro. Si una palabra técnica no es lo evaluado, explícala entre paréntesis.
- Prefiere enunciados en positivo. Si necesitas la negación, escríbela en mayúsculas: NO. Nunca uses doble negación.
- Si el ítem pide inferir, deducir o interpretar, sigue siendo de inferencia: la respuesta no aparece escrita, pero el texto da al menos una pista clara que la sostiene y que permite descartar las otras alternativas. No lo conviertas en una pregunta literal.
- Alternativas de largo parecido, sin "todas las anteriores" ni "ninguna de las anteriores".
- La correcta dice la razón o el dato completo y exacto, y se entiende sola, sin que haya que adivinar a qué se refiere. Mal: «No, porque le falta un factor». Bien: «No, porque tiene un solo divisor». Para emparejar el largo, alarga las incorrectas con razones creíbles; nunca recortes la correcta hasta dejarla vaga.`;
const REGLA_ACC = `
Para que todos puedan mostrar lo que saben, sin bajar la exigencia:
- No confundas tres cosas: el objetivo dice qué se aprende, el indicador dice qué se observa y la actividad es lo que hace el estudiante para mostrarlo. Los tres deben calzar.
${REGLA_ITEM}
- La consigna dice qué hacer y dónde o cómo responder.
- Agrega en el JSON raíz "formas": de 2 a 3 maneras distintas en que un estudiante podría demostrar LOS MISMOS indicadores con la misma exigencia (por ejemplo en forma oral, con un dibujo explicado, con material concreto o en la práctica). Cada una en una oración de máximo 22 palabras, dirigida al docente y concreta para este tema. Deben servir de verdad para esos indicadores: si se evalúa escribir, no propongas responder oralmente. No bajes la cantidad ni la dificultad de lo evaluado.
`;
const FORMAS_BASE = (asig)=> /Física/.test(asig || "") ? ["Lo demuestra en una estación individual o dentro de un juego, según dónde se sienta más seguro.", "Lo realiza después de ver el modelo o una lámina con los pasos, con un segundo intento.", "Lo ejecuta a su ritmo, con más espacio y menos distracciones, y se observan los mismos indicadores."]
  : ["Responde en forma oral y el docente anota sus palabras, salvo cuando lo evaluado es escribir.", "Muestra la respuesta con un dibujo, un esquema o material concreto y la explica.", "Responde las mismas preguntas con más tiempo o en dos momentos."];
const SIN_FORMAS = ["sopa","organizador","ticket","registro","tarea"];
const limpiaFormas = (L)=> (Array.isArray(L) ? L : []).map(x=> String((x && typeof x === "object" ? x.texto || x.forma : x) || "").replace(/^\s*(?:[-•]|\d+[.)])\s*/, "").trim()).filter(x=> x.length > 8).slice(0, 3);
const formasDe = (f)=> SIN_FORMAS.includes(f.cfg.plantilla) ? [] : (f.data.formas || []).length ? f.data.formas : FORMAS_BASE(f.cfg.asig);
const TIT_FORMAS = "Otras formas de demostrar lo mismo";

/* ---------- Revisión de forma ---------- */
/* Hasta este largo la correcta no se toca al emparejar: se alargan las otras */
const TOPE_FIJA = 110;
const TOPE_ORACION = {1:18, 2:20, 3:26, 4:28, 5:33, 6:35, 7:40, 8:42};
function barrerasDe(f){
  const out = [], tope = TOPE_ORACION[nivelDeCurso(f.cfg.curso)] || 42;
  f.data.niveles.forEach((nv, ni)=>{
    nv.secciones.forEach((s, si)=>{ if(!["seleccion","vf","completar","abierta"].includes(s.tipo)) return; const o = inicioNum(f, nv, si);
      s.items.forEach((it, i)=>{ const crudo = String(enunciado(it) || ""), t = crudo.replace(/\*\*/g, "").replace(/_{2,}/g, "…"), donde = nomRev(f, {nivel:nv.nivel, s, num:o + i + 1}), pon = (m, a)=> out.push({ni, si, i, donde, t, m, a});
        const larga = Math.max(0, ...t.split(/(?<=[.?!:;])\s+|\n+/).map(x=> x.split(/\s+/).filter(w=> /[\p{L}\d]/u.test(w)).length));
        if(larga > tope) pon(`Tiene una oración de ${larga} palabras. Para ${f.cfg.curso} conviene dividirla.`, "divide el enunciado en oraciones más cortas");
        const doble = /\bno\b[^.?!]*\b(incorrect[oa]s?|fals[oa]s?|ningun[oa]?|ningún|nunca|jamás)\b/i.test(t);
        if(doble) pon("Usa doble negación.", "escríbela en positivo y ajusta la respuesta si cambia");
        else if(s.tipo === "seleccion" && /\b(cuál|cuáles|qué)\b[^.?!¿]*\bno\b\s+(es|son|corresponde|pertenece|forma|está|están|debe|deben|se)\b/i.test(t) && !/\*\*\s*no\s*\*\*/i.test(crudo) && !/\bNO\b/.test(t)) pon("El «no» pasa inadvertido.", "escribe NO en mayúsculas");
        if(s.tipo === "abierta"){ const c = faltaTx(nv, t); if(c.length) pon(`Nombra ${yLista(c.map(z=> `«${z.ver}»`))} y ese texto no está en la hoja.`, "cambia la pregunta para que se responda con los textos que sí están"); }
        if(s.tipo !== "abierta" && (t.match(/\?/g) || []).length > 1) pon("Pregunta dos cosas a la vez.", "deja una sola pregunta");
        if(s.tipo === "seleccion"){ const op = (it.opciones || []).map(x=> String(x).trim()), l = op.map(x=> x.length), c = l[it.correcta] || 0, r = Math.max(0, ...l.filter((_, k)=> k !== it.correcta));
          if(op.some(x=> /^(todas|ninguna)( de)? las anteriores\.?$/i.test(x))) pon("Usa «todas» o «ninguna de las anteriores».", "cambia esa alternativa por una concreta");
          if(!it.figOps && c > 45 && c > r * 1.7) pon("La correcta se delata: es mucho más larga que las otras.", c > TOPE_FIJA ? "deja las alternativas de largo parecido sin que la correcta pierda su razón" : "no toques la correcta: alarga las otras con razones completas, creíbles y claramente falsas"); } }); }); });
  /* cada indicador declarado debe tener al menos una pregunta */
  if(esEval(f.cfg.plantilla)){ const inds = new Set(f.data.niveles.flatMap(nv=> nv.secciones.flatMap(s=> (s.items || []).map(it=> it && it.ind ? planoTxt(it.ind) : "")))); inds.delete("");
    if(inds.size) (f.data.indicadores || []).filter(indValido).forEach(x=>{ const p = planoTxt(x); if(!Array.from(inds).some(y=> y === p || y.includes(p) || p.includes(y))) out.push({donde:"Indicador sin pregunta", t:x, m:"Está declarado, pero ninguna pregunta lo evalúa.", a:"agrega una pregunta que lo evalúe o cambia una que sobre", ind:true}); }); }
  return out; }
const selloAcc = (L)=> L.map(x=> x.donde + x.t + x.m).join("|");
function pintarAcc(){
  const z = $("#accZona"), f = st.ficha; if(!z) return; const L = f && !f.filaDe && typeof st.tab === "number" && !document.body.classList.contains("editando") ? barrerasDe(f) : [];
  if(!L.length || f.accOk === selloAcc(L)){ z.innerHTML = ""; return; }
  const ya = new Set(revVigente(f) ? f.rev.difs.filter(d=> !d.ok).map(refI) : agruparFallas(erroresForma(f)).map(x=> x.k)), G = agruparFallas(L).filter(x=> !ya.has(x.k)); if(!G.length){ z.innerHTML = ""; return; } const ab = z.querySelector("details[open]") || G.some(motivoFix);
  z.innerHTML = `<details class="rev mal acc" ${ab ? "open" : ""}><summary>${G.length === 1 ? "Una pregunta puede" : G.length + " preguntas pueden"} quedar más clara${G.length === 1 ? "" : "s"}</summary>${G.map((x, k)=> itemFixHTML(f, x, k, "acc")).join("")}<div class="${G.length > 1 ? "fila2" : ""}" style="margin-top:12px"><button type="button" class="btn sec full" id="accNo">Dejar así</button>${G.length > 1 ? `<button type="button" class="btn pri full" data-ft data-fz="acc">Arreglar todas</button>` : ""}</div></details>`; activarFix(z, "acc", G);
  $("#accNo").onclick = ()=>{ f.accOk = selloAcc(L); guardarFicha(); pintarAcc(); };
}
