/* Ensayo SIMCE con la misma forma de la prueba real.
   Fuentes: Agencia de Calidad de la Educación. Características generales Simce 2026 (hoja de respuestas, tipos de pregunta),
   Manual de aplicación 2026 (tiempos, marca con X), Informes técnicos 2024 y 2025 (ejes, habilidades de Lectura, textos) y Ejemplos de preguntas 2016, 2017, 2018 y 2025 (moldes; los de 2025 salen en el sitio de resultados de cada colegio).
   Los informes 2024 y 2025 ya no publican porcentajes por habilidad en Matemática: se usa el último publicado, de 2018. */
"use strict";
const esReal = (f)=> !!(f && f.cfg && f.cfg.real && f.cfg.plantilla === "ensayo");
const REAL_AS = /^(Matemática|Lenguaje y Comunicación)$/;
const nivReal = (curso)=>{ const n = +nivelDeCurso(curso) || 6; return n <= 4 ? 4 : n <= 6 ? 6 : 8; };
/* La Agencia publica rangos: 4° básico, 30 a 35 preguntas; 6° y 8° básico, 35 a 40 */
/* Ciencias Naturales de 6° tiene banco propio. La Agencia no publica el número de preguntas de esta prueba: se usan 35 */
const esCN6 = (cfg)=> cfg.asig === "Ciencias Naturales" && +nivelDeCurso(cfg.curso) === 6;
const cantReal = (cfg)=> esCN6(cfg) ? 35 : REAL_AS.test(cfg.asig) ? (nivReal(cfg.curso) === 4 ? 35 : 38) : 20;
const totReal = (cfg)=> cantN(cfg.cant) || ({pocas:12, muchas:24})[cfg.cant] || cantReal(cfg);
/* Porcentaje de preguntas por habilidad */
const HAB_REAL = {"Lenguaje y Comunicación":{4:[26,68,6], 6:[24,68,8], 8:[7,66,27]}, "Matemática":{4:[35,48,17], 6:[35,48,17], 8:[35,48,17]}};
function reparte100(P, n){ const T = P.reduce((a, b)=> a + b, 0), X = P.map(p=> n * p / T), R = X.map(Math.floor); let f = n - R.reduce((a, b)=> a + b, 0); X.map((x, i)=> [x - R[i], i]).sort((a, b)=> b[0] - a[0]).forEach(([, i])=>{ if(f > 0){ R[i]++; f--; } }); return R; }

/* ---------- Lectura: se pide por partes, con tres textos cada una y cuatro preguntas por texto, como en los ejemplos de 2025 ---------- */
const TX_REAL = {ley:"(literario) una leyenda original ambientada en un pueblo o en la naturaleza, con personajes, un problema y una consecuencia", cue:"(literario) un cuento con diálogos en que un personaje cambia de opinión o descubre algo", poe:"(literario) un poema original de 3 o 4 estrofas", fab:"(literario) una escena teatral breve o una fábula original",
  web:"(no literario) un artículo informativo con la forma de una página web o revista: después del título, una bajada de una oración; luego 2 o 3 apartados, cada uno con su subtítulo", ins:"(no literario) un texto instructivo (receta, truco, experimento o manualidad) con materiales, pasos numerados y consejos", not:"(no literario) una noticia o reportaje: bajada de una oración y varios párrafos sobre un hecho o proyecto ficticio", inf:"(no literario) un texto informativo sobre un animal, lugar u objeto, con apartados con subtítulo y una lista de datos", opi:"(no literario) una columna de opinión: el autor defiende una postura sobre un tema cotidiano, con argumentos y algo de ironía o una comparación, sin decir su intención de forma directa"};
const PARTES_REAL = (curso)=> nivReal(curso) === 8 ? [["cue","opi","inf"], ["web","ley","not"], ["poe","opi","fab"]] : [["ley","web","ins"], ["not","cue","inf"], ["poe","web","fab"]];
const partesReal = (cfg)=>{ const n = totReal(cfg), k = Math.max(1, Math.min(3, Math.round(n / 12.6))); return reparte100(Array(k).fill(1), n); };
/* cuántas preguntas lleva cada texto de una parte de n preguntas */
const porTexto = (n)=>{ const t = Math.max(1, Math.min(3, Math.round(n / 4))); return reparte100(Array(t).fill(1), n); };
const largoReal = (curso)=> ({4:"entre 220 y 350 palabras", 6:"entre 260 y 400 palabras", 8:"entre 300 y 450 palabras"})[nivReal(curso)];
function reglaReal(cfg){ const k = cfg.parteReal; if(k == null) return `
FORMATO SIMCE (muy importante): la prueba tiene la misma forma que el SIMCE real y se responde en una hoja de respuestas aparte.
- Solo "seleccion" con 4 alternativas y una sola correcta${/Matem/.test(cfg.asig) ? "" : ", y como máximo 2 preguntas \"abierta\""}. No uses "vf", "completar", "unir" ni "ordenar".
- Preguntas directas, contextualizadas en situaciones, textos o imágenes; alternativas plausibles, de largo parecido, sin "todas las anteriores" ni "ninguna de las anteriores".${cfg.asig === "Matemática" ? `
- MOLDES de los ejemplos oficiales (los últimos, de 2025), con números y situaciones propias: cálculo directo («¿Cuál es el resultado de…?»); problema de dos o tres pasos con dinero, distancias o cantidades; ecuación; equivalencia entre fracción, decimal y porcentaje; ${nivReal(cfg.curso) === 8 ? "inecuación que representa una situación; promedio de los datos de una tabla" : "decimal ubicado en una recta numérica que no avanza de 1 en 1; patrón de una secuencia"}; dato leído de una tabla o gráfico, a veces con 4 afirmaciones completas; medida o ángulo en un dibujo; figura que cumple una condición.
- Cada alternativa incorrecta es el resultado de un error real: no reagrupar, sumar los denominadores, olvidar un paso, usar la operación contraria o leer otra fila de la tabla. Escríbelo en "errores".` : ""}
`;
  const n = partesReal(cfg)[k], ab = k < 2 ? 1 : 0, H = reparte100(HAB_REAL["Lenguaje y Comunicación"][nivReal(cfg.curso)], n), Q = porTexto(n), P = PARTES_REAL(cfg.curso)[k];
  return `
PRUEBA DE LECTURA CON LA FORMA DEL SIMCE REAL (manda sobre cualquier otra indicación de cantidad, estructura o tipo de pregunta):
- Estas son las preguntas de una parte de la prueba. Escribe exactamente ${Q.length} ${Q.length === 1 ? "texto" : "textos"} y ${n} preguntas, en este orden: ${Q.map((q, i)=> `texto ${i + 1}, sus ${q} preguntas`).join("; ")}.
${Q.map((q, i)=> `- Texto ${i + 1} ${TX_REAL[P[i]]}.`).join("\n")}
- Temas distintos entre sí y poco habituales en pruebas escolares. Originales: no copies ni adaptes obras existentes, ni inventes citas de personas reales.
- Cada texto va en una sección "texto" con título propio y ${largoReal(cfg.curso)} (el poema y el instructivo pueden ser más cortos). Un subtítulo va solo en su línea, corto y sin punto final. Después de cada texto va una sección "seleccion" con sus preguntas.
- Todas las preguntas se responden con el texto. Ninguna es de gramática, ortografía ni definiciones sueltas; el vocabulario se pregunta por su significado en el texto.
- Habilidades: ${H[0]} de «Localizar», ${H[1]} de «Interpretar y relacionar» y ${H[2]} de «Reflexionar».
- MOLDES de los ejemplos oficiales de la Agencia de Calidad. Usa estos moldes, nunca sus textos ni sus preguntas, y no repitas un molde dentro del mismo texto:
  Localizar: «¿Desde qué edad…?» o «¿Cuántos…?», con 4 datos que están en el texto o se parecen; «Hace años, ¿qué se pensaba sobre…?» con alternativas «Que…»; qué hace, dice u ocupa alguien en un momento preciso; cuál elemento cumple una función; quién entrega o hace algo. Alternativas: 4 nombres o frases cortas que aparecen en el mismo texto, pero en otra parte.
  Interpretar y relacionar: «Según [quien habla en el texto], ¿por qué…?» con alternativas «Porque…»; «¿De qué trata este texto?» con alternativas «De…», donde las incorrectas son ideas de un solo apartado;${nivReal(cfg.curso) === 8 ? " «¿Qué opinión tiene el autor respecto de…?»; «Según el autor, ¿qué hace que…?», con la causa dicha de forma indirecta;" : ""} «¿Para qué…?» con alternativas «Para + verbo»; cuándo un personaje se da cuenta de algo, uniendo dos partes; cómo era o qué sintió un personaje al comienzo, con 4 adjetivos; qué significa una frase del texto; qué consecuencia tuvo un hecho; a qué paso corresponde una situación.
  Reflexionar: ${nivReal(cfg.curso) === 8 ? "«¿Para qué escribe el autor este texto?», donde una incorrecta es el propósito de un solo fragmento; «¿Cómo trata el tema el autor?» con 4 maneras de tratarlo (con humor, con datos…); " : ""}solo en un instructivo, qué parte se podría quitar sin que deje de servir; para qué se incluye una sección, un dato o un recurso; qué información entrega una tabla o sección.
- Prohibido preguntar qué parte se podría quitar en un cuento, poema, leyenda u otro texto que no sea instructivo, y cualquier pregunta que dependa del gusto o la opinión de quien responde: en ellas más de una alternativa puede defenderse.
- Distractores, según los comentarios oficiales: un dato verdadero del texto que responde a otra pregunta, algo que hizo otro personaje o en otro momento, una consecuencia en vez de la causa, o algo que se cree por experiencia y el texto no dice. Nunca absurdos.
- Enunciado de una sola oración, sin negaciones. 4 alternativas del mismo tipo gramatical y largo parecido, una sola correcta. Sin "todas" ni "ninguna de las anteriores". La correcta siempre dice la razón o el dato completo: para emparejar el largo, alarga las incorrectas.${ab ? `
- Una de las ${Q[Q.length - 1]} preguntas del último texto es de desarrollo: ponla sola en una sección "abierta" al final, con "lineas":5. Usa uno de estos moldes: qué pasaría si se cambia un paso o un hecho del texto, o si le parece bien lo que hizo alguien y por qué. Termina en «Explica tu respuesta a partir de lo leído.» Lleva "respuesta" y "pauta3".` : `
- No incluyas preguntas de desarrollo en esta parte.`}
- "titulo" del JSON: "Ensayo SIMCE de Lectura".
`; }
/* ---- Un texto de lectura siempre va completo. Si la IA entrega un afiche o una infografía con frases sueltas, las preguntas quedan sin de dónde salir ---- */
const palabrasT = (t)=> String(t || "").trim().split(/\s+/).filter(Boolean).length;
const txDe = (s)=>{ const c = s.contenido || s.texto || s.parrafos || ""; return (Array.isArray(c) ? c.map(x=> x && typeof x === "object" ? x.texto || x.contenido || "" : String(x)).join("\n") : String(c)).trim(); };
/* Conserva el texto corrido y deja solo la foto del diseño, si traía */
function sinDiseno(s, siempre){ if(!s || !s.fig || !(window.SIMAT && SIMAT.esTexto && SIMAT.esTexto(s.fig))) return s; const dib = s.fig.dib; let d = ""; try{ d = SIMAT.texto(s.fig); }catch(e){} const c = txDe(s), nc = palabrasT(c), nd = palabrasT(d); if(!siempre && !(nc >= 60 && nc > nd * 1.3)) return s;
  const L = d.split("\n"), t = String(s.fig.t || "").trim(); if(t && L[0] === t) L.shift(); s.contenido = nc >= nd ? c : L.join("\n"); if(!String(s.titulo || "").trim() || nc < nd && t) s.titulo = t || s.titulo; const f = s.fig.foto; if(f && (f.esc || f.q)) s.fig = Object.assign({dib:"fotografia"}, f); else delete s.fig; delete s.soloFig; if(nc < nd && !/^(receta|instructivo)$/.test(dib)) s._dis = 1; return s; }
const leeParte = (t)=>{ if(t == null) return null; try{ const j = typeof t === "string" ? extraerJSON(t, true) : t; return j && (j.niveles || j.secciones) ? j : null; }catch(e){ return null; } }, seccP = (j)=> ((j.niveles && j.niveles[0]) || j).secciones || [];
/* Un poema, una escena o un instructivo puede ser corto; los demás no */
const minTx = (s)=> s._dis ? 110 : /\n\s*(?:\d+[.)]|paso)/i.test(txDe(s)) || txDe(s).split("\n").filter(x=> x.trim()).length >= 8 ? 45 : 110;
/* Quita los textos demasiado cortos junto con sus preguntas */
function sinCortos(j){ const S = seccP(j), O = []; let va = true; S.forEach(s=>{ if(s && s.tipo === "texto"){ sinDiseno(s, true); va = palabrasT(txDe(s)) >= (minTx(s) === 45 ? 40 : 70); if(!va) j._cor = 1; delete s._dis; } if(va) O.push(s); }); ((j.niveles && j.niveles[0]) || j).secciones = O; return j; }
/* ¿Hay que pedir de nuevo esta parte? */
function parteMala(t, cfg, k){ const j = leeParte(t); if(!j) return "no llegó"; const n = partesReal(cfg)[k], S = JSON.parse(JSON.stringify(seccP(j))), T = S.filter(s=> s && s.tipo === "texto").map(s=> sinDiseno(s, true)), q = S.reduce((a, s)=> a + (s && s.tipo !== "texto" ? (s.items || []).length : 0), 0); return T.length < porTexto(n).length ? "faltan textos" : T.some(s=> palabrasT(txDe(s)) < minTx(s)) ? "texto corto" : q < n - 1 ? "faltan preguntas" : ""; }
/* Vuelve a pedir, una sola vez, las partes que no sirven. Si la nueva tampoco sirve, queda la mejor de las dos */
async function reponerPartes(cfg, R, prompts, pedir){ const M = R.map((t, k)=> parteMala(t, cfg, k) ? k : -1).filter(k=> k >= 0); if(!M.length || M.length === R.length && R.every(t=> t == null)) return R;
  let N = []; try{ N = await pedir(M.map(k=> prompts[k] + "\n\nIMPORTANTE: en un intento anterior los textos llegaron incompletos o resumidos. Escribe cada texto COMPLETO en \"contenido\", con el largo pedido, y todas sus preguntas.")); }catch(e){ return R; }
  M.forEach((k, i)=>{ const v = (t)=>{ const j = leeParte(t); return j ? seccP(sinCortos(JSON.parse(JSON.stringify(j)))).reduce((a, s)=> a + (s.tipo !== "texto" ? (s.items || []).length : 0), 0) : -1; }; if(v(N[i]) >= v(R[k])) R[k] = N[i]; }); return R; }
/* Imágenes del ensayo de Lectura: solo acompañan al texto, nunca lo reemplazan */
const catReal = (cfg)=> `
IMÁGENES: cada texto va COMPLETO en "contenido". Está PROHIBIDO usar "infografia", "afiche", "noticia", "receta" o "comic": el texto no se resume ni se reemplaza por un diseño. Una noticia, un artículo o un instructivo también se escriben enteros en "contenido".
Además, un texto puede llevar una ilustración que lo acompañe: {"tipo":"texto","titulo":"...","contenido":"texto completo","fig":{"dib":"fotografia","esc":"clave"}}. Solo si calza justo con el personaje, lugar u objeto principal; si ninguna calza, va sin "fig" (la app buscará una). Las preguntas no llevan "fig" y se responden solo con el texto, sin mirar la ilustración.
${CAT_ESC_EV(cfg.asig)}
Prohibidos los emojis.
`;
/* Junta las partes en una sola prueba. Si una no llegó, sigue con las demás */
function unirPartes(cfg, textos){ const J = textos.map(t=>{ const j = leeParte(t); if(j) sinCortos(j); return j && seccP(j).length ? j : null; }), ok = J.filter(Boolean); if(!ok.length) throw new Error("La respuesta llegó incompleta. Intenta de nuevo."); cfg.sinPartes = J.length - ok.length + ok.filter(j=> j._cor).length; ok.forEach(j=> delete j._cor);
  const S = ok.flatMap(j=> ((j.niveles && j.niveles[0]) || j).secciones || []), b = ok[0]; return JSON.stringify(Object.assign({}, b, {indicadores:[...new Set(ok.flatMap(j=> j.indicadores || []))].slice(0, 10), niveles:[{nivel:cfg.niveles[0], instrucciones:"", secciones:S}]})); }

/* ---------- Ajuste final: orden, preguntas de desarrollo y de tres alternativas ---------- */
const NUM_OK = /^[–-]?\$?\s?\d[\d.,]*(\s?(cm|m|km|mm|kg|g|l|ml|cm²|m²|cm³|°|%|pesos|horas|minutos|personas|estudiantes))?\.?$/i;
/* la de desarrollo exige un procedimiento: no sirve leer un instrumento o contar */
const abribleR = (it)=> !it.figOps && it.hab !== "Conocimiento" && !/transportador|reloj|\bregla\b|Cada punto/.test(it.pregunta) && it.correcta >= 0 && NUM_OK.test(String(it.opciones[it.correcta]).trim()) && /¿(cuánt|Cuánt|Qué número pensó|Cuál es (el|la) (nuevo precio|resultado|valor|perímetro|área|volumen|total|suma|diferencia|promedio|media))/.test(it.pregunta) && !/siguientes|aproxim|cercan|alternativa|expresión|podría/i.test(it.pregunta);
function aAbierta(it){ const r = String(it.opciones[it.correcta]).trim(); return {pregunta:it.pregunta.trim() + " Escribe tu desarrollo y tu respuesta.", fig:it.fig, lineas:6, caja:true, respuesta:r, hab:it.hab, oa:it.oa, ind:it.ind, pauta3:`Logrado: llega a ${r} y muestra un procedimiento correcto. / Medianamente logrado: usa un procedimiento adecuado con un error de cálculo, o da la respuesta correcta sin desarrollo. / Por lograr: el procedimiento no responde a la pregunta o no contesta.`}; }
/* Deja una pregunta con tres alternativas: quita una incorrecta y conserva la correcta */
function aTres(it, r){ const k = r.d(it.opciones.map((_, i)=> i).filter(i=> i !== it.correcta)); it.opciones.splice(k, 1); if(it.figOps){ it.figOps.splice(k, 1); it.opciones = it.figOps.map((_, i)=> "Figura " + "ABC"[i]); } if(Array.isArray(it.errores)) it.errores.splice(k, 1); if(it.correcta > k) it.correcta--; }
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
    const RT = nv.secciones.filter(s=> s.tipo === "seleccion").flatMap(s=> s.items).filter(it=> it.gen === "m_rectadec" && it.figOps && it.opciones.length === 4); RT.forEach(it=> aTres(it, r));
    const T = r.m(nv.secciones.filter(s=> s.tipo === "seleccion").flatMap(s=> s.items).filter(it=> !it.figOps && it.opciones.length === 4 && it.correcta >= 0 && !/\b[A-D]\)|alternativa [A-D]\b/.test(it.opciones.join(" ") + it.pregunta))); T.slice(0, preguntasNum(f, nv).length < 20 ? 1 : cfg.asig === "Lenguaje y Comunicación" ? 5 : Math.max(1, 2 - RT.length)).forEach(it=> aTres(it, r)); });
  return f; }
/* Evita dos ejercicios seguidos del mismo tipo */
function separa(X){ for(let i = 1; i < X.length; i++){ if(!X[i].gen || X[i].gen !== X[i-1].gen) continue; const j = X.findIndex((y, k)=> k > i && y.gen !== X[i].gen); if(j > 0) [X[i], X[j]] = [X[j], X[i]]; } return X; }

/* ---------- Portada e instrucciones ---------- */
const nomReal = (f)=> f.cfg.asig === "Lenguaje y Comunicación" ? "Lectura" : f.cfg.asig;
function instrReal(f, nv){ const Q = preguntasNum(f, nv), T3 = nv.secciones.filter(s=> s.tipo === "seleccion").flatMap(s=> s.items || []).filter(it=> it && (it.opciones || []).length === 3).length, ab = Q.filter(x=> x.tipo === "abierta" || x.tipo === "completar").map(x=> x.num);
  return [`Esta prueba tiene ${Q.length} preguntas. Respóndelas todas.`, "Primero completa tus datos en la Hoja de respuestas.",
    "Lee con atención cada pregunta. Solo una alternativa es correcta." + (T3 ? T3 === 1 ? " Una pregunta tiene tres alternativas." : " Algunas preguntas tienen tres alternativas." : ""),
    "Marca con una X, en la Hoja de respuestas, la letra que elegiste. Usa lápiz grafito.", "Si te equivocas, borra completamente y marca de nuevo.",
    ab.length ? `${ab.length === 1 ? `La pregunta ${ab[0]} es` : `Las preguntas ${yLista(ab.map(String))} son`} de desarrollo. Escribe la respuesta en la misma prueba, en el espacio que está debajo.` : "",
    `Puedes usar los espacios en blanco de la prueba para tus ${f.cfg.asig === "Matemática" ? "cálculos" : "anotaciones"}.`, `Tienes un máximo de 90 minutos. Si terminas antes, revisa tus respuestas.`].filter(Boolean); }
/* Un subtítulo es una línea corta sin punto, seguida de un párrafo largo. En un poema las líneas siguientes también son cortas */
const RE_SUBT = /^(materiales|ingredientes|instrucciones|pasos|preparaci[oó]n|procedimiento|consejos?|qu[eé] necesitas|c[oó]mo se hace)$/i;
/* Un poema conserva sus estrofas: los versos van juntos y entre estrofas queda un espacio. m: espacio después de la línea */
function versos(t){ const R = String(t).split("\n").map(x=> x.trim()), L = R.filter(Boolean), po = L.length >= 8 && L.length < R.length && L.every(x=> x.length <= 62); const O = []; R.forEach((x, i)=>{ if(x) O.push(po ? {t:x, m:i < R.length - 1 && !R[i + 1] ? 12 : 1} : {t:x}); }); return O; }
const lineasReal = (t)=>{ const V = versos(t), L = V.map(x=> x.t); return L.map((x, i)=> ({t:x, m:V[i].m, sub:!V[i].m && (RE_SUBT.test(x.replace(/:$/, "")) || x.length <= 70 && !/[.,;:!…»"]$/.test(x) && !/^[-–—•*\d]/.test(x) && !/^Por /.test(x) && (L[i + 1] || "").length >= 90)})); };
const NAR = "#c4540f";
const INSTR_X = "Marca con una X la letra de tu respuesta, con lápiz grafito. Si te equivocas, borra completamente y marca de nuevo. No rayes ni dobles los cuadrados negros.";
/* Forma de la hoja de respuestas: cuadros, veinte por columna y las preguntas de desarrollo en su lugar */
const formaHoja = (f, nv)=>{ if(!esReal(f)) return undefined; const Q = preguntasNum(f, nv); return {nums:Q.filter(x=> x.tipo === "seleccion" || x.tipo === "vf").map(x=> x.num), tot:Q.length, c:f.cfg.hx ? 1 : 0}; };
/* «Lee el siguiente texto y responde las preguntas 1 a 6» */
function leeReal(f, nv, si){ let a = 0, b = 0; for(let k = si + 1; k < nv.secciones.length && nv.secciones[k].tipo !== "texto"; k++){ const s = nv.secciones[k]; if(!NUMERADOS.includes(s.tipo) || !s.items.length) continue; if(a && s.items.some(it=> it && it.gen)) break; /* preguntas sueltas del banco: no son de este texto */ const o = inicioNum(f, nv, k); if(!a) a = o + 1; b = o + s.items.length; } return !a ? "Lee el siguiente texto." : a === b ? `Lee el siguiente texto y responde la pregunta ${a}.` : `Lee el siguiente texto y responde las preguntas ${a} a ${b}.`; }
/* Encabezado del ensayo: solo los datos del colegio y la asignatura, sin nombre de profesor. Se cambia con «Editar» y queda en f.data.enc */
const encReal = (f)=> String(f.data && f.data.enc != null ? f.data.enc : [ajustes.enc1, ajustes.enc2, ajustes.enc3, f.cfg.asig.replace(/\.$/, "") + "."].filter(x=> String(x || "").trim()).join("\n")).split(/\n+/).map(x=> x.trim()).filter(Boolean).slice(0, 6);
const datosHojaHTML = (nom, curso)=> `<div class="hx-d"><div><b>Nombre</b><span>${esc(nom || "")}</span></div><div><b>Curso</b><span>${esc(curso || "")}</span></div></div>`;
function portadaRealHTML(f, nv, meta){ return `<div class="rl-por blk"><div class="rl-t1">Ensayo tipo SIMCE</div><div class="rl-t2">${esc(nomReal(f))}</div><div class="rl-t3">${esc(f.cfg.curso)}</div><div class="rl-ins"><b>Instrucciones</b><ol>${instrReal(f, nv).map(x=> `<li>${esc(x)}</li>`).join("")}</ol></div></div>`; }
/* Rótulo de la pauta: «Preguntas 1 a 12» */
function rotReal(f, nv, si){ const s = nv.secciones[si], o = inicioNum(f, nv, si), n = (s.items || []).length; return n === 1 ? `Pregunta ${o + 1} (${s.tipo === "abierta" ? "desarrollo" : "alternativas"})` : `Preguntas ${o + 1} a ${o + n}`; }


/* ---------- Cursos y asignaturas que rinden el SIMCE ----------
   2027, según los calendarios escolares regionales (Mineduc). La Agencia de Calidad lo confirma en marzo de 2027: si cambia, se cambia solo aquí. */
const SIMCE_RINDEN = {ano:2027, cursos:{4:["Lenguaje y Comunicación","Matemática"], 6:["Lenguaje y Comunicación","Matemática","Ciencias Naturales"]}};
const llenaSel = (s, L, v)=>{ if([...s.options].map(o=> o.value).join("|") !== L.join("|")) s.innerHTML = L.map(x=> `<option>${esc(x)}</option>`).join(""); if(v && L.includes(v)) s.value = v; };
/* Vuelve a mostrar todos los cursos y asignaturas: se usa antes de elegir uno desde el código */
function todasListas(){ const a = $("#selAsig"), c = $("#selCurso"), va = a.value, vc = c.value; llenaSel(a, ASIGNATURAS, va); llenaSel(c, CURSOS, vc); }
/* En «Ensayo SIMCE» solo quedan los cursos que lo rinden y sus asignaturas; al cambiar de material vuelve lo que estaba elegido */
function cuadraSimce(){ const a = $("#selAsig"), c = $("#selCurso"); if(!a.options.length || !c.options.length) return; const va = a.value, vc = c.value, R = SIMCE_RINDEN.cursos;
  if(st.plantilla !== "ensayo"){ todasListas(); if(st.preSim){ const p = st.preSim; st.preSim = null; if(va === p.a2 && vc === p.c2 && (va !== p.a || vc !== p.c)){ a.value = p.a; c.value = p.c; st.oas = []; pintarOAZona(); } } return; }
  const n = +nivelDeCurso(vc) || 4, CU = CURSOS.filter(x=> R[nivelDeCurso(x)]), nc = R[n] ? vc : CU.find(x=> +nivelDeCurso(x) === (n < 5 ? 4 : 6)) || CU[0], AS = ASIGNATURAS.filter(x=> R[+nivelDeCurso(nc)].includes(x)), na = AS.includes(va) ? va : AS[0];
  llenaSel(c, CU, nc); llenaSel(a, AS, na); if(nc !== vc || na !== va) st.preSim = Object.assign(st.preSim || {a:va, c:vc}, {a2:na, c2:nc}); else if(st.preSim && (va !== st.preSim.a2 || vc !== st.preSim.c2)) st.preSim = null; /* lo eligió el profesor: se respeta */
  if(nc !== vc || na !== va){ st.oas = []; pintarOAZona(); if(st.listo) toast(nc !== vc ? `El SIMCE ${SIMCE_RINDEN.ano} lo rinden ${listaSimce()}. Puse ${nc}.` : `En ${nc}, el SIMCE ${SIMCE_RINDEN.ano} no incluye ${va}. Puse ${na}.`, 4500); } }
const listaSimce = ()=> Object.keys(SIMCE_RINDEN.cursos).map(n=> n + "°").join(" y ") + " básico";
/* ---------- Pantalla de Crear para el ensayo: una sola pregunta y nada que no se use ---------- */
const enSimple = ()=> st.plantilla === "ensayo" && st.origen === "cero";
const ejesEns = ()=>{ const n = +nivelDeCurso($("#selCurso").value); if(esCN6({asig:$("#selAsig").value, curso:$("#selCurso").value})) return SIMCN.ejes; return $("#selAsig").value === "Matemática" && window.SIMAT && SIMAT.niveles.includes(n) ? SIMAT.ejes(n) : []; };
const modoEns = ()=>{ const E = ejesEns(); if((st.oas || []).length) return "oa"; return st.ensM === "eje" && !E.length ? "todo" : st.ensM || "todo"; };
/* Objetivos que mide el SIMCE: en Lenguaje, solo los de Lectura */
const oaDeEnsayo = (asig, o)=> o.k !== "actitud" && o.k !== "habilidad" && !(asig === "Lenguaje y Comunicación" && /^(Escritura|Comunicación oral|Actitud)/.test(o.e || ""));
function pintarEns(){ const z = $("#ensZona"); if(!z) return; const si = enSimple(), ver = (q, v)=>{ const x = $(q); if(x) x.style.display = v ? "" : "none"; };
  ver("#cObj .obj-campo", !si); ver("#cDif", !si); $("#selTiempo").closest("label").style.display = si ? "none" : ""; $("#selCant").closest(".fila2").classList.toggle("una-col", si); $("#selCant").closest("label").querySelector("span").textContent = st.plantilla === "ensayo" ? "Cantidad de preguntas" : st.plantilla === "manana" ? "Cantidad de preguntas" : st.plantilla === "registro" ? "Filas para anotar" : "Cantidad de actividades"; if(si) $("#figsZona").style.display = "none";
  $("#cCurT").textContent = si ? "Curso y tipo de ensayo" : "Curso y objetivos"; z.hidden = !si; if(!si){ $("#oaZona").style.display = ""; return; }
  const a = $("#selAsig").value, E = ejesEns(), m = modoEns(), n = cantReal({asig:a, curso:$("#selCurso").value}), leng = a === "Lenguaje y Comunicación"; st.ensE = (st.ensE || []).filter(e=> E.includes(e)); $("#oaZona").style.display = m === "oa" ? "" : "none";
  const O = [["todo", "Ensayo completo", `${leng ? "Textos con preguntas de comprensión" : a === "Matemática" ? "Todos los ejes" : esCN6({asig:a, curso:$("#selCurso").value}) ? "Contenidos de 5° y 6° básico" : "Todos los contenidos del curso"}, ${n} preguntas. No tienes que marcar nada más.`]].concat(E.length ? [["eje", "Practicar un eje", a === "Matemática" ? "Por ejemplo, solo números o solo geometría." : "Por ejemplo, solo Ciencias de la Vida."]] : [], [["oa", "Elegir objetivos", "Para reforzar uno o varios OA."]]);
  z.innerHTML = `<p class="nota" style="margin:0 0 12px">SIMCE ${SIMCE_RINDEN.ano}: ${Object.entries(SIMCE_RINDEN.cursos).map(([k, L])=> `<b>${k}° básico</b> rinde ${L.map(x=> x === "Lenguaje y Comunicación" ? "Lectura" : x).join(", ").replace(/, ([^,]*)$/, " y $1")}`).join(". ")}. La Agencia lo confirma en marzo.</p><b class="pide-et">¿Qué ensayo quieres?</b><div class="foto-us">${O.map(([k, t, d])=> `<button type="button" data-em="${k}" class="${k === m ? "on" : ""}" aria-pressed="${k === m}"><b>${t}</b><small>${d}</small></button>`).join("")}</div>${m === "eje" ? `<b class="pide-et">Toca el eje</b><div class="foto-us">${E.map(e=> `<button type="button" data-ee="${esc(e)}" class="${st.ensE.includes(e) ? "on" : ""}" aria-pressed="${st.ensE.includes(e)}"><b>${esc(e)}</b></button>`).join("")}</div>` : ""}`; }
document.addEventListener("click", e=>{ const b = e.target.closest && e.target.closest("#ensZona button"); if(!b) return;
  if(b.dataset.em){ const antes = modoEns(); st.ensM = b.dataset.em; if(st.ensM !== "oa") st.oas = []; if((antes === "todo") !== (st.ensM === "todo")) $("#selCant").value = st.ensM === "todo" ? "normal" : "pocas"; pintarFigs(); pintarOAZona(); if(st.ensM === "oa" && !st.oas.length && $("#btnOA")) abrirOA(); }
  else { const k = b.dataset.ee; st.ensE = [k]; pintarEns(); } });
/* Lo que se envía a crear: sin restos de opciones que esta pantalla no muestra */
function cfgEns(c){ if(!enSimple()) return c; const m = modoEns(); Object.assign(c, {niveles:["esperado"], pauta:true, objetivo:"", figs:"si", nFig:undefined, focoHab:"", tiempo:"90 minutos"}); if(m === "eje"){ c.ejes = (st.ensE || []).slice(); c.oas = []; } return c; }
const faltaEns = ()=>{ if(!enSimple()) return ""; const m = modoEns(); return m === "eje" && !(st.ensE || []).length ? "Toca el eje que quieres practicar" : m === "oa" && !(st.oas || []).length ? "Elige al menos un objetivo, o toca «Ensayo completo»" : ""; };
