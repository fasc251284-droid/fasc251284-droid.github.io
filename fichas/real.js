/* Ensayo SIMCE con la misma forma de la prueba real.
   Fuentes: Agencia de Calidad de la Educación. Características generales Simce 2026 (hoja de respuestas, tipos de pregunta),
   Manual de aplicación 2026 (tiempos, marca con X), Informes técnicos 2024 y 2025 (ejes, habilidades de Lectura, textos) y Ejemplos de preguntas 2016, 2017 y 2018 (moldes).
   Los informes 2024 y 2025 ya no publican porcentajes por habilidad en Matemática: se usa el último publicado, de 2018. */
"use strict";
const esReal = (f)=> !!(f && f.cfg && f.cfg.real && f.cfg.plantilla === "ensayo");
const REAL_AS = /^(Matemática|Lenguaje y Comunicación)$/;
const nivReal = (curso)=>{ const n = +nivelDeCurso(curso) || 6; return n <= 4 ? 4 : n <= 6 ? 6 : 8; };
/* La Agencia publica rangos: 4° básico, 30 a 35 preguntas; 6° y 8° básico, 35 a 40 */
const cantReal = (cfg)=> REAL_AS.test(cfg.asig) ? (nivReal(cfg.curso) === 4 ? 35 : 38) : 20;
const totReal = (cfg)=> cantN(cfg.cant) || ({pocas:12, muchas:24})[cfg.cant] || cantReal(cfg);
/* Porcentaje de preguntas por habilidad */
const HAB_REAL = {"Lenguaje y Comunicación":{4:[26,68,6], 6:[24,68,8], 8:[7,66,27]}, "Matemática":{4:[35,48,17], 6:[35,48,17], 8:[35,48,17]}};
function reparte100(P, n){ const T = P.reduce((a, b)=> a + b, 0), X = P.map(p=> n * p / T), R = X.map(Math.floor); let f = n - R.reduce((a, b)=> a + b, 0); X.map((x, i)=> [x - R[i], i]).sort((a, b)=> b[0] - a[0]).forEach(([, i])=>{ if(f > 0){ R[i]++; f--; } }); return R; }

/* ---------- Lectura: se pide por partes, cada una con un texto literario y uno no literario ---------- */
const PARES_REAL = [["una leyenda original ambientada en un pueblo o en la naturaleza, con personajes, un problema y una consecuencia", "un texto instructivo (receta, truco, experimento o manualidad) con materiales, pasos numerados y consejos"], ["un cuento con diálogos en que un personaje cambia de opinión o descubre algo", "un reportaje o noticia con titular, bajada y varios párrafos sobre un hecho o proyecto"], ["un poema original de 3 o 4 estrofas o una escena teatral breve", "un texto informativo discontinuo sobre un animal, lugar u objeto, con secciones tituladas, datos y una lista o tabla escrita en líneas"]];
const partesReal = (cfg)=>{ const n = totReal(cfg), k = Math.max(1, Math.min(3, Math.round(n / 12.6))); return reparte100(Array(k).fill(1), n); };
const largoReal = (curso)=> ({4:"entre 280 y 400 palabras", 6:"entre 350 y 550 palabras", 8:"entre 400 y 600 palabras"})[nivReal(curso)];
function reglaReal(cfg){ const k = cfg.parteReal; if(k == null) return `
FORMATO SIMCE (muy importante): la prueba tiene la misma forma que el SIMCE real y se responde en una hoja de respuestas aparte.
- Solo "seleccion" con 4 alternativas y una sola correcta${/Matem/.test(cfg.asig) ? "" : ", y como máximo 2 preguntas \"abierta\""}. No uses "vf", "completar", "unir" ni "ordenar".
- Preguntas directas, contextualizadas en situaciones, textos o imágenes; alternativas plausibles, de largo parecido, sin "todas las anteriores" ni "ninguna de las anteriores".${cfg.asig === "Matemática" ? `
- MOLDES de los ejemplos oficiales, con números y situaciones propias: cálculo directo («¿Cuál es el resultado de…?»); problema de dos o tres pasos con dinero, distancias o cantidades; ecuación; equivalencia entre fracción, decimal y porcentaje; dato leído de una tabla o gráfico, a veces con 4 afirmaciones completas; medida o ángulo en un dibujo; figura que cumple una condición.
- Cada alternativa incorrecta es el resultado de un error real: no reagrupar, sumar los denominadores, olvidar un paso, usar la operación contraria o leer otra fila de la tabla. Escríbelo en "errores".` : ""}
`;
  const n = partesReal(cfg)[k], ab = k < 2 ? 1 : 0, H = reparte100(HAB_REAL["Lenguaje y Comunicación"][nivReal(cfg.curso)], n), a = Math.ceil(n / 2), P = PARES_REAL[k];
  return `
PRUEBA DE LECTURA CON LA FORMA DEL SIMCE REAL (manda sobre cualquier otra indicación de cantidad, estructura o tipo de pregunta):
- Estas son las preguntas de una parte de la prueba. Escribe exactamente 2 textos y ${n} preguntas, en este orden: texto 1, sus ${a} preguntas, texto 2, sus ${n - a} preguntas.
- Texto 1 (literario): ${P[0]}. Texto 2 (no literario): ${P[1]}. Temas distintos entre sí y poco habituales en pruebas escolares. Originales: no copies ni adaptes obras existentes.
- Cada texto va en una sección "texto" con título propio y ${largoReal(cfg.curso)} (el poema y el instructivo pueden ser más cortos). Después va una sección "seleccion" con sus preguntas.
- Todas las preguntas se responden con el texto. Ninguna es de gramática, ortografía ni definiciones sueltas; el vocabulario se pregunta por su significado en el texto.
- Habilidades: ${H[0]} de «Localizar», ${H[1]} de «Interpretar y relacionar» y ${H[2]} de «Reflexionar».
- MOLDES de los ejemplos oficiales de la Agencia de Calidad. Usa estos moldes, nunca sus textos ni sus preguntas, y no repitas un molde más de 2 veces por texto:
  Localizar: qué hace, dice u ocupa alguien en un momento preciso; cuál elemento cumple una función; quién entrega o hace algo. Alternativas: 4 nombres o frases cortas que aparecen en el mismo texto, pero en otra parte.
  Interpretar y relacionar: «¿Por qué…?» con alternativas «Porque…»; «¿Para qué…?» con alternativas «Para + verbo»; cuándo un personaje se da cuenta de algo, uniendo dos partes; cómo era o qué sintió un personaje al comienzo, con 4 adjetivos; qué significa una frase del texto; qué consecuencia tuvo un hecho; a qué paso corresponde una situación.
  Reflexionar: qué parte del texto se podría quitar sin que deje de servir; para qué se incluye una sección, un dato o un recurso; qué información entrega una tabla o sección.
- Distractores, según los comentarios oficiales: un dato verdadero del texto que responde a otra pregunta, algo que hizo otro personaje o en otro momento, una consecuencia en vez de la causa, o algo que se cree por experiencia y el texto no dice. Nunca absurdos.
- Enunciado de una sola oración, sin negaciones. 4 alternativas del mismo tipo gramatical y largo parecido, una sola correcta. Sin "todas" ni "ninguna de las anteriores".${ab ? `
- Una de las ${n - a} preguntas del texto 2 es de desarrollo: ponla sola en una sección "abierta" al final, con "lineas":5. Usa uno de estos moldes: qué pasaría si se cambia un paso o un hecho del texto, o si le parece bien lo que hizo alguien y por qué. Termina en «Explica tu respuesta a partir de lo leído.» Lleva "respuesta" y "pauta3".` : `
- No incluyas preguntas de desarrollo en esta parte.`}
- "titulo" del JSON: "Ensayo SIMCE de Lectura".
`; }
/* Junta las partes en una sola prueba. Si una no llegó, sigue con las demás */
function unirPartes(cfg, textos){ const J = textos.map(t=>{ if(t == null) return null; try{ const j = extraerJSON(t, true); return j && (j.niveles || j.secciones) ? j : null; }catch(e){ return null; } }), ok = J.filter(Boolean); if(!ok.length) throw new Error("La respuesta llegó incompleta. Intenta de nuevo."); cfg.sinPartes = J.length - ok.length;
  const S = ok.flatMap(j=> ((j.niveles && j.niveles[0]) || j).secciones || []), b = ok[0]; return JSON.stringify(Object.assign({}, b, {indicadores:[...new Set(ok.flatMap(j=> j.indicadores || []))].slice(0, 10), niveles:[{nivel:cfg.niveles[0], instrucciones:"", secciones:S}]})); }

/* ---------- Ajuste final: orden, preguntas de desarrollo y de tres alternativas ---------- */
const NUM_OK = /^[–-]?\$?\s?\d[\d.,]*(\s?(cm|m|km|mm|kg|g|l|ml|cm²|m²|cm³|°|%|pesos|horas|minutos|personas|estudiantes))?\.?$/i;
/* la de desarrollo exige un procedimiento: no sirve leer un instrumento o contar */
const abribleR = (it)=> !it.figOps && it.hab !== "Conocimiento" && !/transportador|reloj|\bregla\b|Cada punto/.test(it.pregunta) && it.correcta >= 0 && NUM_OK.test(String(it.opciones[it.correcta]).trim()) && /¿(cuánt|Cuánt|Qué número pensó|Cuál es (el|la) (nuevo precio|resultado|valor|perímetro|área|volumen|total|suma|diferencia|promedio|media))/.test(it.pregunta) && !/siguientes|aproxim|cercan|alternativa|expresión|podría/i.test(it.pregunta);
function aAbierta(it){ const r = String(it.opciones[it.correcta]).trim(); return {pregunta:it.pregunta.trim() + " Escribe tu desarrollo y tu respuesta.", fig:it.fig, lineas:6, caja:true, respuesta:r, hab:it.hab, oa:it.oa, ind:it.ind, pauta3:`Logrado: llega a ${r} y muestra un procedimiento correcto. / Medianamente logrado: usa un procedimiento adecuado con un error de cálculo, o da la respuesta correcta sin desarrollo. / Por lograr: el procedimiento no responde a la pregunta o no contesta.`}; }
/* Deja una pregunta con tres alternativas: quita una incorrecta y conserva la correcta */
function aTres(it, r){ const k = r.d(it.opciones.map((_, i)=> i).filter(i=> i !== it.correcta)); it.opciones.splice(k, 1); if(Array.isArray(it.errores)) it.errores.splice(k, 1); if(it.correcta > k) it.correcta--; }
function ponerReal(f){ if(!esReal(f)) return f; const cfg = f.cfg, d = f.data; if(cfg.mant){ return f; }
  d.niveles.forEach((nv, q)=>{ const r = SIMAT.azar(f.id + "|" + q);
    if(!nv.secciones.some(s=> s.tipo === "texto")){ /* sin rótulos de eje: las preguntas van mezcladas y seguidas */
      const ab = nv.secciones.filter(s=> s.tipo === "abierta").flatMap(s=> s.items); let X = nv.secciones.filter(s=> s.tipo === "seleccion").flatMap(s=> s.items); if(!X.length) return;
      X = separa(r.m(X)); const n = X.length + ab.length, van = n >= 20 ? 2 : 1;
      if(cfg.asig === "Matemática") while(ab.length < van){ const ig = (it)=> X.filter(y=> y.gen === it.gen).length, c = X.filter(it=> abribleR(it) && !ab.some(a=> a.gen_ === it.gen)).sort((p, q)=> ig(p) - ig(q)); if(!c.length) break; const it = c[0], a = aAbierta(it); a.gen_ = it.gen; X.splice(X.indexOf(it), 1); ab.push(a); }
      const S = [], A = ab.slice(0, 3), corte = reparte100(Array(A.length + 1).fill(1), X.length); X = separa(X);
      /* la de desarrollo no queda pegada a otra del mismo tipo */
      let z = 0; A.forEach((a, i)=>{ z += corte[i]; [z - 1, z].forEach(p=>{ if(!a.gen_ || !X[p] || X[p].gen !== a.gen_) return; const j = X.findIndex((y, m)=> Math.abs(m - p) > 2 && y.gen !== a.gen_ && [m - 1, m + 1].every(h=> !X[h] || X[h].gen !== a.gen_) && [p - 1, p + 1].every(h=> !X[h] || X[h].gen !== y.gen)); if(j >= 0) [X[p], X[j]] = [X[j], X[p]]; }); }); ab.forEach(a=> delete a.gen_);
      let k = 0; corte.forEach((c, i)=>{ if(c) S.push({tipo:"seleccion", titulo:"Selección múltiple", consigna:"", items:X.slice(k, k + c)}); k += c; if(A[i]) S.push({tipo:"abierta", titulo:"Desarrollo", consigna:"", items:[A[i]]}); }); nv.secciones = S; }
    nv.secciones.forEach(s=>{ if(s.tipo === "seleccion") s.puntaje = s.items.length; else if(s.tipo === "abierta") s.puntaje = s.items.length * 2; });
    const T = r.m(nv.secciones.filter(s=> s.tipo === "seleccion").flatMap(s=> s.items).filter(it=> !it.figOps && it.opciones.length === 4 && it.correcta >= 0 && !/\b[A-D]\)|alternativa [A-D]\b/.test(it.opciones.join(" ") + it.pregunta))); T.slice(0, preguntasNum(f, nv).length < 20 ? 1 : cfg.asig === "Lenguaje y Comunicación" ? 5 : 2).forEach(it=> aTres(it, r)); });
  return f; }
/* Evita dos ejercicios seguidos del mismo tipo */
function separa(X){ for(let i = 1; i < X.length; i++){ if(!X[i].gen || X[i].gen !== X[i-1].gen) continue; const j = X.findIndex((y, k)=> k > i && y.gen !== X[i].gen); if(j > 0) [X[i], X[j]] = [X[j], X[i]]; } return X; }

/* ---------- Portada e instrucciones ---------- */
const nomReal = (f)=> f.cfg.asig === "Lenguaje y Comunicación" ? "Lectura" : f.cfg.asig;
function instrReal(f, nv){ const Q = preguntasNum(f, nv), ab = Q.filter(x=> x.tipo === "abierta" || x.tipo === "completar").map(x=> x.num);
  return [`Esta prueba tiene ${Q.length} preguntas. Respóndelas todas.`, "Primero completa tus datos en la Hoja de respuestas y sepárala del cuadernillo.",
    "Lee con atención cada pregunta. Solo una alternativa es correcta. Algunas preguntas tienen tres alternativas.",
    "Marca con una X, en la Hoja de respuestas, la letra que elegiste. Usa lápiz grafito.", "Si te equivocas, borra completamente y marca de nuevo.",
    ab.length ? `${ab.length === 1 ? `La pregunta ${ab[0]} es` : `Las preguntas ${yLista(ab.map(String))} son`} de desarrollo. Escribe la respuesta en este cuadernillo, en el espacio que está debajo.` : "",
    "Puedes usar los espacios en blanco del cuadernillo para tus cálculos o anotaciones.", `Tienes un máximo de 90 minutos. Si terminas antes, revisa tus respuestas.`].filter(Boolean); }
const INSTR_X = "Marca con una X la letra de tu respuesta, con lápiz grafito. Si te equivocas, borra completamente y marca de nuevo. No rayes ni dobles los cuadrados negros.";
/* Forma de la hoja de respuestas: cuadros, veinte por columna y las preguntas de desarrollo en su lugar */
const formaHoja = (f, nv)=>{ if(!esReal(f)) return undefined; const Q = preguntasNum(f, nv); return {nums:Q.filter(x=> x.tipo === "seleccion" || x.tipo === "vf").map(x=> x.num), tot:Q.length}; };
/* «Lee el siguiente texto y responde las preguntas 1 a 6» */
function leeReal(f, nv, si){ let a = 0, b = 0; for(let k = si + 1; k < nv.secciones.length && nv.secciones[k].tipo !== "texto"; k++){ const s = nv.secciones[k]; if(!NUMERADOS.includes(s.tipo) || !s.items.length) continue; const o = inicioNum(f, nv, k); if(!a) a = o + 1; b = o + s.items.length; } return !a ? "Lee el siguiente texto." : a === b ? `Lee el siguiente texto y responde la pregunta ${a}.` : `Lee el siguiente texto y responde las preguntas ${a} a ${b}.`; }
const datosHojaHTML = (nom)=> `<div class="hx-d"><div><b>Nombre</b><span>${esc(nom || "")}</span></div><div><b>Establecimiento</b><span></span></div></div>`;
function portadaRealHTML(f, nv, meta){ return `<div class="rl-por blk"><div class="rl-t1">Ensayo tipo SIMCE</div><div class="rl-t2">${esc(nomReal(f))}</div><div class="rl-t3">${esc(f.cfg.curso)}</div><div class="rl-ins"><b>Instrucciones</b><ol>${instrReal(f, nv).map(x=> `<li>${esc(x)}</li>`).join("")}</ol></div></div>`; }
/* Rótulo de la pauta: «Preguntas 1 a 12» */
function rotReal(f, nv, si){ const s = nv.secciones[si], o = inicioNum(f, nv, si), n = (s.items || []).length; return n === 1 ? `Pregunta ${o + 1} (${s.tipo === "abierta" ? "desarrollo" : "alternativas"})` : `Preguntas ${o + 1} a ${o + n}`; }
