/* Preguntas distintas entre sí: cuando se elige un indicador, se mide de varias formas.
   1) La instrucción trae un reparto de formas para las preguntas.
   2) Al crear se ordenan para que no queden dos iguales seguidas.
   3) Si una forma igual se repite demasiado, la IA rehace las que sobran con otra. */
const FORMAS_V = {
  mat:[["situacion","una situación cotidiana breve, sin dibujo, que se resuelve con lo que pide el indicador"],["barras","un gráfico de barras (\"barras\")"],["tabla","una tabla con un dato que falta o que hay que calcular (\"tabla\")"],["figura","una figura, recta, balanza, cuerpo o cuadrícula de la lista, la que mejor muestre el contenido"],["error","un procedimiento o una afirmación de un estudiante: se pregunta cuál fue su error o si tiene razón"],["lineas","un gráfico de línea o un pictograma (\"lineas\" o \"pictograma\")"],["conclusion","qué conclusión o afirmación es correcta según la información"],["expresion","qué operación, expresión o estrategia permite resolver el problema, sin resolverlo"],["comparar","comparar dos casos, ofertas, cursos o estrategias y elegir"],["circular","un gráfico circular o un diagrama de puntos (\"circular\" o \"puntos\")"],["inverso","se da el resultado y se pregunta por el dato inicial o por qué situación le corresponde"]],
  cie:[["lamina","una lámina con partes señaladas (\"lamina\")"],["experimento","un experimento con dos o más casos (\"compara\"): variable, resultado o conclusión"],["situacion","una situación cotidiana breve, sin imagen, que se explica con el contenido"],["foto","una fotografía que se observa (\"fotografia\" o \"galeria\")"],["grafico","un gráfico de barras o de líneas con datos de una medición"],["proceso","un ciclo, una cadena o una trama: qué pasa antes, después o si falta un elemento"],["tabla","una tabla con datos o características para clasificar o comparar"],["prediccion","qué pasaría si cambia una condición"],["error","la explicación de un estudiante: cuál es su error o qué evidencia la apoya"],["texto","un texto breve o una infografía con preguntas"]],
  his:[["mapa","un mapa de la lista"],["fuente","un fragmento breve de una fuente o un testimonio creado para la prueba (sin atribuirlo a una persona real)"],["tiempo","una línea de tiempo (\"tiempo\")"],["foto","una fotografía de un lugar, un objeto o un paisaje"],["tabla","una tabla que compara dos épocas, zonas o grupos"],["situacion","una situación de la vida diaria de una familia, un barrio o un curso"],["grafico","un gráfico con datos de población, clima o economía"],["causa","causas, consecuencias o cambios y continuidades"],["opiniones","dos opiniones distintas sobre un mismo hecho o problema"],["infografia","una infografía o un afiche con preguntas"]],
  len:[["localizar","localizar información explícita del texto"],["inferir","inferir algo que no se dice: motivo, sentimiento o consecuencia"],["vocabulario","el significado de una palabra o expresión en ese contexto"],["proposito","para qué fue escrito el texto o una de sus partes"],["secuencia","qué ocurre antes, después o como resultado"],["personaje","cómo es o cómo cambia un personaje, con la evidencia que lo muestra"],["idea","la idea principal o el mejor resumen"],["relacion","relacionar dos partes del texto, o el texto con su imagen"],["opinion","evaluar una opinión, un recurso o una decisión con información del texto"]],
  gen:[["situacion","una situación real y breve en que se aplica el contenido"],["foto","una fotografía que se observa"],["caso","el caso de un estudiante o de un grupo: qué debe hacer o qué hizo mal"],["comparar","comparar dos ejemplos, técnicas u objetos"],["secuencia","el orden de los pasos o qué falta en una secuencia"],["infografia","una infografía, un afiche o una noticia con preguntas"],["tabla","una tabla con información para leer"],["porque","por qué se hace algo así o qué pasaría si se hace de otra forma"],["reconocer","reconocer un ejemplo correcto entre varios"]]};
const famV = (asig)=> /Matem/.test(asig||"") ? "mat" : /Ciencias (?:Nat|para)|Biolog|Física$|Química/.test(asig||"") ? "cie" : /Historia/.test(asig||"") ? "his" : /Lenguaje|Lengua|Inglés/.test(asig||"") ? "len" : "gen";
const REGLA_VAR = `- Aunque se evalúe un solo indicador, cada pregunta lo mide de otra forma: cambia el tipo de estímulo, la situación y lo que se pide hacer. Nunca dos preguntas seguidas con el mismo tipo de dibujo, tabla o gráfico, y ninguno en más de un tercio de las preguntas.
- No empieces dos preguntas con las mismas palabras ni repitas la situación cambiando solo los números o los nombres.
- El dibujo, la tabla o el gráfico trata de lo mismo que la pregunta, lleva título y se entiende sin explicación. Usa solo representaciones que nombra el OA, su indicador o que el curso ya conoce.`;
function reglaVariar(cfg){ if(!esEval(cfg.plantilla) && !["ficha","repaso","guia"].includes(cfg.plantilla)) return ""; if(cfg.mant) return "";
  const n = cfg.mat && !cfg.mat.solo ? cfg.mat.faltan : cantN(cfg.cant) || {pocas:8, muchas:18}[cfg.cant] || 12, nc = +nivelDeCurso(cfg.curso) || 5, L = barajar(FORMAS_V[famV(cfg.asig)].filter(([k])=> !(k === "circular" && nc < 6) && !(k === "expresion" && nc < 3) && !(k === "foto" && cfg.figs === "no")), Date.now() % 1e6 + n), k = Math.min(n, L.length);
  return `
PREGUNTAS DISTINTAS ENTRE SÍ (muy importante):
${REGLA_VAR}
- Usa esta mezcla de formas, en este orden. Si una no sirve para el indicador, reemplázala por otra de la lista${n > k ? ", y si faltan formas vuelve a empezar con otra situación" : ""}: ${L.slice(0, k).map((x, i)=> `${i + 1}) ${x[0] === "foto" && esEval(cfg.plantilla) ? "una ilustración de la app que se observa (\"fotografia\" con \"esc\")" : x[1]}`).join("; ")}.
`; }

/* ---------- Orden ---------- */
const DIB_F = {pictograma:"pictograma", escena:"foto", fotografia:"foto", galeria:"foto", cuadro:"tabla"};
const formaIt = (it)=> !it ? "" : it.fig ? DIB_F[it.fig.dib] || it.fig.dib : it.figOps ? "op-" + (it.figOps[0]||{}).dib : "texto";
const arranque = (it)=> planoTxt(String(enunciado(it) || "").replace(/^[^¿]*(?=¿)/, "")).split(" ").slice(0, 4).join(" ");
/* Reparte: primero sale la forma que más queda, sin repetir la anterior si hay otra */
function alternar(L){ if(L.length < 3 || L.some(it=> it && !it.gen && REF_ORDEN.test(enunciado(it) || ""))) return L; /* si una pregunta nombra a la anterior, no se mueven */ const q = L.map((it, i)=> ({it, i, f:formaIt(it), g:it.gen || "", a:arranque(it)})), out = []; let u = null;
  while(q.length){ const C = {}; q.forEach(x=> C[x.f] = (C[x.f] || 0) + 1); let m = null, mp = -1e9; q.forEach(x=>{ const p = (u && x.f === u.f ? -100 : 0) + (u && x.g && x.g === u.g ? -60 : 0) + (u && x.a === u.a ? -30 : 0) + (C[x.f] > (q.length + 1) / 2 ? 50 : 0) - x.i * .01; if(p > mp){ mp = p; m = x; } }); out.push(m.it); q.splice(q.indexOf(m), 1); u = m; }
  return out; }
/* Solo las que se responden solas: las que dependen de un texto conservan su orden */
function sueltas(nv){ return nv.secciones.filter((s, i)=> s.tipo === "seleccion" && !(i && nv.secciones[i - 1].tipo === "texto")); }
function alternarFormas(d){ (d.niveles||[]).forEach(nv=> sueltas(nv).forEach(s=>{ s.items = alternar(s.items); })); return d; }

/* ---------- Revisión ---------- */
/* Preguntas que sobran de una forma repetida. Las del banco de Matemática cuentan, pero no se tocan */
/* Las que se responden con un texto no se rehacen: perderían la relación con él */
const citaTexto = (t)=> /\b(?:textos?|lecturas?|noticias?|autora?|narrador|personajes?|p[aá]rrafo|cuento|poema|fragmento|relato|fuentes?|seg[uú]n (?:el|la|los|las))\b/i.test(String(t||""));
function repetidasDe(nv){ const L = sueltas(nv).flatMap(s=> s.items.map((it, i)=> ({s, i, it, f:formaIt(it), a:arranque(it)}))); if(L.length < 4 || (nv.secciones.some(s=> s.tipo === "texto") && L.some(x=> citaTexto(enunciado(x.it))))) return []; const tope = Math.max(2, Math.ceil(L.length / 3)), out = new Set();
  const grupo = (k, t, sin)=>{ const M = new Map(); L.forEach(x=>{ if(x[k] && x[k] !== sin){ if(!M.has(x[k])) M.set(x[k], []); M.get(x[k]).push(x); } }); M.forEach(X=>{ let s = X.filter(x=> !out.has(x)).length - t; for(const x of X.slice().reverse()){ if(s <= 0) break; if(!x.it.gen && !out.has(x)){ out.add(x); s--; } } }); };
  grupo("f", tope, "texto"); grupo("a", 2, ""); return [...out].slice(0, 8); }
async function variarFormas(d, cfg){ if(cfg.mant || !(esEval(cfg.plantilla) || cfg.simce)) return 0; let n = 0;
  if(ajustes.clave && typeof navigator !== "undefined" && navigator.onLine) await Promise.all((d.niveles||[]).map(async nv=>{ const X = repetidasDe(nv); if(!X.length) return; const usadas = {}; sueltas(nv).forEach(s=> s.items.forEach(it=> usadas[formaIt(it)] = (usadas[formaIt(it)] || 0) + 1)); const mas = Object.entries(usadas).filter(([k, v])=> k !== "texto" && v > 1).map(([k])=> k);
    const F = barajar(FORMAS_V[famV(cfg.asig)].filter(([k])=> !mas.includes(k)), hash(d.titulo + X.length)), it = (x)=> x.it;
    let R; try{ R = extraerJSON(await Promise.race([llamarGemini(`Eres docente de ${cfg.asig} en Chile, curso ${cfg.curso}. En la prueba «${d.titulo}» estas preguntas quedaron con el mismo formato que otras. Rehaz cada una para que mida el MISMO indicador, habilidad y dificultad con otra forma.
${(cfg.oas||[]).length ? "OA: " + cfg.oas.map(o=> `${o.c}: ${o.t}`).join(" | ") + "\n" : ""}
PREGUNTAS A REHACER, con la forma nueva de cada una:
${X.map((x, k)=> `${k + 1}. Forma nueva: ${F[k % F.length][1]}.\n   Pregunta actual: ${JSON.stringify(Object.assign({}, it(x), {errores:undefined}))}`).join("\n")}

YA SE PREGUNTA (no repitas ni la situación ni el comienzo):
${sueltas(nv).flatMap(s=> s.items).filter(z=> !X.some(x=> x.it === z)).map(enunciado).slice(0, 30).map(t=> "- " + t).join("\n")}

Reglas:
${REGLA_ITEM}
${REGLA_VAR}
- No uses en "fig" estos dibujos, que ya se repiten: ${mas.join(", ") || "ninguno"}. Si la forma nueva no calza con el indicador, haz una situación sin dibujo.
- 4 alternativas, una sola correcta ("correcta": posición desde 0). Conserva "ind", "hab" y "oa" tal como vienen.
${catFig(cfg.asig, true, true, cfg.figs === "no")}
Responde SOLO con JSON: {"items":[{"n":1,"pregunta":"...","fig":{...} o nada,"opciones":["","","",""],"correcta":0,"clave":"copia exacta de la correcta"}]}`, null, {temp:.7}), espera(70000).then(()=>{ throw new Error("tiempo"); })])); }catch(e){ return; }
    (Array.isArray(R) ? R : R.items || []).forEach((r, k)=>{ const x = X[(+r.n || k + 1) - 1]; if(!x || !r.pregunta) return; const g = r.fig ? reparaFig(r.fig) : null; if(r.fig && !g) return; const N = normSec({tipo:"seleccion", items:[Object.assign({}, r, {fig:g || undefined, figOps:undefined})]}), z = N && N.items && N.items[0]; if(!z || z.correcta < 0 || z.opciones.length < Math.min(4, x.it.opciones.length) || new Set(z.opciones.map(planoTxt)).size < z.opciones.length || planoTxt(enunciado(z)) === planoTxt(enunciado(x.it))) return; if(g && formaIt(z) === x.f) return; if(!z.fig && pideImg(enunciado(z)).length) return;
      ["ind","hab","oa","eje"].forEach(c=>{ if(x.it[c]) z[c] = x.it[c]; }); const i = x.s.items.indexOf(x.it); if(i >= 0){ x.s.items[i] = z; x.it = z; n++; } }); }));
  alternarFormas(d); return n; }
