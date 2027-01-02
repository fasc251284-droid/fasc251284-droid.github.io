/* Aprovecha las hojas: al crear una prueba se mide cuánto ocupa cada pregunta en el PDF y se elige el orden que deja menos espacio en blanco.
   Las preguntas de un texto siguen siempre detrás de él y las demás no se separan de su sección. La pauta usa el mismo orden, porque cambia la prueba completa. */
"use strict";
const MEDIR = {on:false};
const REF_ORDEN = /\b(?:pregunta|ejercicio|afirmaci[oó]n|problema|imagen|tabla|figura)s? (?:anterior|siguiente|\d)|\b(?:anterior|siguiente)es? preguntas?\b/i;
/* Pone una marca en el primer texto de una parte, para saber dónde quedó */
function marcaPDF(n, id){ if(!n) return; if(n.table && n.text == null){ n.id = id; return; } const t = hojaTexto(n); if(t) t.id = id; else if(typeof n === "object" && !Array.isArray(n)) n.id = id; }
/* Alto real de cada parte de una versión: arma la prueba en una sola hoja muy larga y mira dónde empieza cada pregunta */
async function medirHojas(f, ni){ const antes = st.ficha, P = []; let def; st.ficha = f; MEDIR.on = true; try{ await cargarPdfmake(); def = await crearPDF([ni], true); }finally{ MEDIR.on = false; st.ficha = antes; }
  /* dentro de un bloque que no se parte, todo marcaría la misma altura: para medir se sueltan */
  (function suelta(n){ if(Array.isArray(n)) n.forEach(suelta); else if(n && typeof n === "object"){ delete n.unbreakable; ["stack", "columns"].forEach(k=> n[k] && suelta(n[k])); } })(def.content);
  const m = def.pageMargins, hoja = ajustes.papel === "oficio" ? OFICIO_PT.height : 792; def.pageSize = {width:612, height:30000}; const vis = new Set(); def.alVer = (n, p)=>{ if(n.id && /^hj_/.test(n.id) && !vis.has(n.id)){ vis.add(n.id); P.push([n.id, p.top, p.pageNumber]); } }; await sacarPDF(def);
  const fin = P.find(x=> x[0] === "hj_fin"); if(!fin) return null; const L = P.filter(x=> x[2] === fin[2]).sort((a, b)=> a[1] - b[1]), A = {}; for(let i = 0; i < L.length - 1; i++) A[L[i][0]] = L[i + 1][1] - L[i][1]; if(L.length < 2) return null;
  return {A, y0:L[0][1], arriba:m[1], util:hoja - m[1] - m[3], abajo:hoja - m[3]}; }
/* Cuánto espacio se pierde con un orden. G: bloques en orden, cada uno con sus partes [alto, puede partirse, forma] */
function pierde(G, M){ let y = M.y0, c = 0, u = null; for(const g of G) for(const [h, parte, fo] of g){ const hay = M.abajo - y; if(h > hay && y > M.arriba + 5){ if(parte && hay > 210 && h - hay > 55){ c += .35; y = M.arriba + h - hay; u = fo; continue; } const b = Math.max(0, hay / M.util - .1); c += 9 * b * b + 5 * Math.max(0, b - .15) + .12; y = M.arriba; } y += h; while(y > M.abajo + 1) y -= M.util; if(u && fo && fo === u) c += .05; u = fo; } return c; }
/* Partes de una sección, con el orden dado para sus preguntas */
function partesSec(f, nv, si, orden, M){ const s = nv.secciones[si], hc = M.A["hj_s" + si] || 0; if(s.tipo === "texto" || !(s.items || []).length){ const k = Object.keys(M.A).filter(x=> x.startsWith(`hj_q${si}_`)).reduce((a, x)=> a + M.A[x], 0); return [[hc + k, s.tipo === "texto" && !soloFig(s) && puedePartir(f, s), ""]]; }
  const P = orden.map((i, j)=> [(M.A[`hj_q${si}_${i}`] || 0) + (j ? 0 : hc), false, formaIt(s.items[i])]); const tot = P.reduce((a, x)=> a + x[0], 0);
  if(!(esSimce(f) && s.tipo === "seleccion") && tot <= (s.items.some(it=> it && it.fig && it.fig.esc) ? 240 : 430)) return [[tot, false, ""]]; if(!esSimce(f) && P.length > 3){ const z = P.pop(); P[P.length - 1][0] += z[0]; } return P; }
/* Un poema o un texto corto no se parte; en el ensayo SIMCE, ninguno */
const puedePartir = (f, s)=> !esReal(f) && !versos(s.contenido).some(x=> x.m) && palabrasT(s.contenido) > 110;
const gruposDe = (nv)=>{ const G = []; nv.secciones.forEach((s, i)=>{ const a = nv.secciones[i - 1]; if(i && a.tipo === "texto" && s.tipo !== "texto") G[G.length - 1].push(i); else G.push([i]); }); return G; };
async function acomodarHojas(f){ if(!f || !f.cfg || !esEval(f.cfg.plantilla) || f.cfg.mant || f.filaDe || f.cfg.sem) return f;
  try{ for(let ni = 0; ni < f.data.niveles.length; ni++){ const nv = f.data.niveles[ni], S = nv.secciones; if(!S.some(s=> (s.items || []).length)) continue; const M = await medirHojas(f, ni); if(!M) continue;
      const G = gruposDe(nv), txt = (s)=> (s.items || []).map(it=> enunciado(it) || "").join(" "), citaS = S.map(s=> (s.items || []).some(it=> it && !it.gen && REF_ORDEN.test(enunciado(it) || ""))) /* las de la app siempre se entienden solas */, cita = S.some((s, i)=> citaS[i] && !(i && S[i - 1].tipo === "texto")), banco = !!(f.cfg.mat && f.cfg.mat.ban), sueltaOk = (i)=> S[i].tipo === "seleccion" && (banco || !citaTexto(txt(S[i])));
      /* Se pueden cambiar de lugar los textos con sus preguntas y las preguntas sueltas. En Matemática los ejes conservan su orden */
      const mueve = !cita && S.some(s=> s.tipo === "texto") && G.every(g=> S[g[0]].tipo === "texto" ? g.every(i=> ["texto", "seleccion"].includes(S[i].tipo)) && g.length === 2 : g.length === 1 && sueltaOk(g[0]));
      const libre = S.map((s, i)=> s.tipo === "seleccion" && s.items.length > 1 && !citaS[i] && !(i && S[i - 1].tipo === "texto")), r = SIMAT.azar(f.id + "|hojas|" + ni), base = {g:G.map((_, i)=> i), o:S.map(s=> (s.items || []).map((_, i)=> i))};
      const vale = (X)=> pierde(X.g.flatMap(g=> G[g].map(si=> partesSec(f, nv, si, X.o[si], M))), M), copia = (X)=> ({g:X.g.slice(), o:X.o.map(x=> x.slice())}), cambia = (X)=>{ const L = libre.map((x, i)=> x ? i : -1).filter(i=> i >= 0); if(mueve && X.g.length > 1 && (!L.length || r.p(.3))){ const a = r.e(0, X.g.length - 1), b = r.e(0, X.g.length - 1); [X.g[a], X.g[b]] = [X.g[b], X.g[a]]; } else if(L.length){ const o = X.o[r.d(L)], a = r.e(0, o.length - 1), b = r.e(0, o.length - 1); [o[a], o[b]] = [o[b], o[a]]; } return X; };
      if(!mueve && !libre.some(Boolean)){ marcaPartes(f, nv, base, G, M); continue; }
      const N_ = 500 + 40 * base.o.flat().length; let m = base, v = vale(base); for(let t = 0; t < 14; t++){ let X = copia(base); if(t){ for(let k = 0; k < 30; k++) cambia(X); } let x = vale(X); for(let k = 0; k < N_; k++){ const Y = cambia(copia(X)), y = vale(Y); if(y <= x){ X = Y; x = y; } } if(x < v - (t ? .001 : .03)){ m = X; v = x; } }
      marcaPartes(f, nv, m, G, M); S.forEach((s, si)=>{ if(libre[si]) s.items = m.o[si].map(i=> s.items[i]); }); nv.secciones = m.g.flatMap(g=> G[g].map(si=> S[si])); } }catch(e){ console.error(e); } return f; }
/* Una lectura larga que dejaría media hoja en blanco empieza donde está y sigue en la hoja siguiente */
function marcaPartes(f, nv, X, G, M){ let y = M.y0; X.g.forEach(g=> G[g].forEach(si=>{ const s = nv.secciones[si]; partesSec(f, nv, si, X.o[si], M).forEach(([h, parte])=>{ const hay = M.abajo - y; if(s.tipo === "texto") delete s.parte; if(h > hay && y > M.arriba + 5){ if(parte && hay > 210 && h - hay > 55){ s.parte = 1; y = M.arriba + h - hay; return; } y = M.arriba; } y += h; while(y > M.abajo + 1) y -= M.util; }); })); }
/* Fila B: mismas medidas, otro orden */
async function medidasFila(f){ try{ const L = []; for(let ni = 0; ni < f.data.niveles.length; ni++) L.push(await medirHojas(f, ni)); return L; }catch(e){ return null; } }
function costoFila(f, mapa, L){ if(!L) return 0; return f.data.niveles.reduce((t, nv, ni)=> t + (L[ni] ? pierde(nv.secciones.map((s, si)=> partesSec(f, nv, si, mapa[ni][si] ? mapa[ni][si].orden : (s.items || []).map((_, i)=> i), L[ni])), L[ni]) : 0), 0); }
