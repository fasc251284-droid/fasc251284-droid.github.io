"use strict";
/* Lector de hojas de respuestas: mide los círculos en la foto, sin internet ni IA.
   La hoja lleva 4 cuadrados en las esquinas (para enderezar la foto) y una fila de cuadritos con el código del estudiante y de la prueba. */
const OMR = (function(){
  const W = 532, R = 8.5, SEP = 25, PASO = 27, Y0 = 48, M = 10, CX = 116, CP = 12.5, CN = 25;
  const ARCOS = [0,2,-2,4,-4,6,-6,8,-8,10,-10];
  const fnv = (s)=>{ let h = 2166136261; for(let i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const limpio = (n)=> String(n||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]+/g, " ").trim();
  const codNombre = (n)=>{ n = limpio(n); return n ? 1 + fnv(n) % 1023 : 0; }, codPrueba = (id)=> fnv("p" + id) % 64;
  const control = (a, b)=> fnv(a + "-" + b) % 16;
  function bits(nom, pru){ const b = (v, n)=> Array.from({length:n}, (_, i)=> v >> (n - 1 - i) & 1); return [1,0,1].concat(b(nom, 10), b(pru, 6), b(control(nom, pru), 4), [0,1]); }
  /* Posición de cada elemento, en puntos, dentro de la zona de lectura */
  /* fm (ensayo con forma real): cuadros para marcar con X, veinte filas por columna; las preguntas de desarrollo ocupan su fila */
  const PX = 25;
  function planoX(letras, fm){ const n = Math.max(fm.tot || 0, ...fm.nums), cols = n > 40 ? 3 : n > 20 ? 2 : 1, porCol = Math.max(20, Math.ceil(n / cols)), filas = Math.max(8, Math.min(porCol, n)), H = Y0 + (filas - 1) * PX + 34, ancho = cols === 3 ? 172 : 185, izq = cols === 3 ? 4 : 142, pos = (q)=>{ const c = Math.floor((q - 1) / porCol), f = (q - 1) % porCol; return [izq + c * ancho + 34, Y0 + f * PX]; };
    const bub = letras.map((L, i)=>{ const [x0, y] = pos(fm.nums[i]); return L.split("").map((l, k)=>({l, x:x0 + 12 + k * SEP, y})); });
    return {W, H, bub, pos, n, cols, marcas:[[M,M],[W-M,M],[W-M,H-M],[M,H-M]], cod:Array.from({length:CN}, (_, i)=>[CX + i * CP, M])}; }
  function plano(letras, fm){
    if(fm) return planoX(letras, fm);
    const n = letras.length, cols = Math.max(1, Math.ceil(n / 15)), porCol = Math.ceil(n / cols), filas = Math.max(8, porCol), H = Y0 + (filas - 1) * PASO + 34, ancho = W / Math.max(3, cols), izq = (W - cols * ancho) / 2;
    const bub = letras.map((L, i)=>{ const c = Math.floor(i / porCol), f = i % porCol, x0 = izq + c * ancho + 34; return L.split("").map((l, k)=>({l, x:x0 + 12 + k * SEP, y:Y0 + f * PASO})); });
    return {W, H, bub, marcas:[[M,M],[W-M,M],[W-M,H-M],[M,H-M]], cod:Array.from({length:CN}, (_, i)=>[CX + i * CP, M])}; }
  function svg(letras, nums, nom, pru, estilo="", fm){
    const p = plano(letras, fm), t = (x, y, s, z, c, anc)=>`<text x="${x}" y="${y}" font-size="${z}" font-family="Helvetica" font-weight="bold" text-anchor="${anc}" fill="${c}">${s}</text>`;
    let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${p.H}" viewBox="0 0 ${W} ${p.H}"${estilo}>`;
    p.marcas.forEach(([x, y])=> s += `<rect x="${x-10}" y="${y-10}" width="20" height="20" fill="#000"/>`);
    bits(codNombre(nom), pru).forEach((b, i)=>{ if(b) s += `<rect x="${p.cod[i][0]-4}" y="${M-4}" width="8" height="8" fill="#000"/>`; });
    if(fm){ const NAR = "#f9c9a0", LIN = "#b5561a", caja = (x, y, a, tit, b)=> `<rect x="${x}" y="${y}" width="${a}" height="17" fill="${NAR}" stroke="#333" stroke-width=".8"/><rect x="${x}" y="${y+17}" width="${a}" height="${b}" fill="#fff" stroke="#333" stroke-width=".8"/>` + t(x + a/2, y + 12, tit, 9.5, "#111", "middle");
      if(p.cols < 3) s += caja(30, 48, 84, "RBD", 26) + caja(30, 106, 84, "Letra curso", 26) + caja(30, 164, 84, "N° de lista", 26);
      const de = new Map(fm.nums.map((q, i)=> [q, i])); for(let q = 1; q <= p.n; q++){ const [x, y] = p.pos(q); s += `<rect x="${x - 27}" y="${y - 10.5}" width="24" height="21" fill="${NAR}"/>` + t(x - 15, y + 4, q, 11, "#111", "middle"); if(!de.has(q)) s += `<rect x="${x + 3}" y="${y - 8}" width="94" height="16" fill="#fff" stroke="${LIN}" stroke-width=".7"/><text x="${x + 50}" y="${y + 3}" font-size="8.5" font-family="Helvetica" text-anchor="middle" fill="#111">Contesta en la prueba</text>`; }
      p.bub.forEach(F=> F.forEach(b=> s += `<rect x="${b.x - R}" y="${b.y - R}" width="${2*R}" height="${2*R}" fill="#fff" stroke="#222" stroke-width="1.1"/>` + t(b.x, b.y + 3.2, b.l, 9, LIN, "middle"))); return s + "</svg>"; }
    p.bub.forEach((F, i)=>{ s += t(F[0].x - 15, F[0].y + 4, `${nums[i]}.`, 11, "#111", "end"); F.forEach(b=> s += `<circle cx="${b.x}" cy="${b.y}" r="${R}" fill="none" stroke="#222" stroke-width="1.1"/>` + t(b.x, b.y + 3, b.l, 8, "#8d979e", "middle")); });
    return s + "</svg>"; }

  function homografia(a, b){ // lleva los puntos a → b
    const A = []; for(let i=0;i<4;i++){ const [x,y] = a[i], [u,v] = b[i]; A.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v]); }
    for(let c=0;c<8;c++){ let p = c; for(let r=c+1;r<8;r++) if(Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; if(Math.abs(A[p][c]) < 1e-9) return null; [A[c],A[p]] = [A[p],A[c]];
      for(let r=0;r<8;r++) if(r !== c){ const k = A[r][c] / A[c][c]; for(let j=c;j<9;j++) A[r][j] -= k * A[c][j]; } }
    const h = A.map((f, i)=> f[8] / f[i]); return (x, y)=>{ const d = h[6]*x + h[7]*y + 1; return [(h[0]*x + h[1]*y + h[2]) / d, (h[3]*x + h[4]*y + h[5]) / d]; }; }

  /* Manchas oscuras compactas que podrían ser las marcas de las esquinas */
  function candidatas(g, w, h){
    const I = new Float64Array((w+1)*(h+1)); for(let y=0;y<h;y++){ let s = 0; for(let x=0;x<w;x++){ s += g[y*w+x]; I[(y+1)*(w+1)+x+1] = I[y*(w+1)+x+1] + s; } }
    const mx = Math.max(w, h), r = Math.round(mx / 18), B = new Uint8Array(w*h);
    for(let y=0;y<h;y++){ const y0 = Math.max(0, y-r), y1 = Math.min(h, y+r+1); for(let x=0;x<w;x++){ const x0 = Math.max(0, x-r), x1 = Math.min(w, x+r+1), m = (I[y1*(w+1)+x1] - I[y0*(w+1)+x1] - I[y1*(w+1)+x0] + I[y0*(w+1)+x0]) / ((y1-y0)*(x1-x0)); if(g[y*w+x] < m * .68) B[y*w+x] = 1; } }
    const out = [], pila = new Int32Array(w*h), mi = mx * .007, ma = mx * .07;
    for(let i=0;i<w*h;i++){ if(B[i] !== 1) continue; let n = 0, k = 0, x0 = w, x1 = 0, y0 = h, y1 = 0, sx = 0, sy = 0; pila[k++] = i; B[i] = 2;
      while(k){ const p = pila[--k], x = p % w, y = (p - x) / w; n++; sx += x; sy += y; if(x < x0) x0 = x; if(x > x1) x1 = x; if(y < y0) y0 = y; if(y > y1) y1 = y;
        if(x > 0 && B[p-1] === 1){ B[p-1] = 2; pila[k++] = p-1; } if(x < w-1 && B[p+1] === 1){ B[p+1] = 2; pila[k++] = p+1; } if(y > 0 && B[p-w] === 1){ B[p-w] = 2; pila[k++] = p-w; } if(y < h-1 && B[p+w] === 1){ B[p+w] = 2; pila[k++] = p+w; } }
      const a = x1-x0+1, b = y1-y0+1; if(a < mi || b < mi || a > ma || b > ma || a/b > 2 || b/a > 2 || n / (a*b) < .5) continue; out.push({x:sx/n, y:sy/n, n}); }
    return out.sort((a, b)=> b.n - a.n).slice(0, 24); }

  function leer(g, w, h, letras, fm){
    const p = plano(letras, fm), C = candidatas(g, w, h), Q = [], esp = (W - 2*M) / (p.H - 2*M);
    const px = (x, y)=>{ x = Math.round(x); y = Math.round(y); return x < 0 || y < 0 || x >= w || y >= h ? 255 : g[y*w+x]; };
    const dist = (a, b)=> Math.hypot(a.x-b.x, a.y-b.y);
    for(let a=0;a<C.length;a++) for(let b=a+1;b<C.length;b++) for(let c=b+1;c<C.length;c++) for(let d=c+1;d<C.length;d++){ const q = [C[a],C[b],C[c],C[d]]; if(C[a].n > C[d].n * 4) break;
      const mx = (q[0].x+q[1].x+q[2].x+q[3].x)/4, my = (q[0].y+q[1].y+q[2].y+q[3].y)/4; q.sort((u, v)=> Math.atan2(u.y-my, u.x-mx) - Math.atan2(v.y-my, v.x-mx));
      let ok = true, ar = 0; for(let i=0;i<4;i++){ const u = q[i], v = q[(i+1)%4], z = q[(i+2)%4]; if((v.x-u.x)*(z.y-v.y) - (v.y-u.y)*(z.x-v.x) <= 0){ ok = false; break; } ar += u.x*v.y - v.x*u.y; } if(!ok) continue;
      const l = [0,1,2,3].map(i=> dist(q[i], q[(i+1)%4])); if(l[0] > l[2]*1.8 || l[2] > l[0]*1.8 || l[1] > l[3]*1.8 || l[3] > l[1]*1.8) continue;
      const k = (l[0]+l[2]) / (l[1]+l[3]), lado = Math.sqrt(q.reduce((s, u)=> s + u.n, 0) / 4), T = (l[0]+l[1]+l[2]+l[3]) / (2 * (W + p.H - 4*M)); if(lado < T*20*.55 || lado > T*20*1.7) continue;
      for(let g_=0; g_<4; g_++){ const kk = g_ % 2 ? 1/k : k; if(kk > esp*1.7 || kk < esp/1.7) continue; Q.push({q:q.slice(g_).concat(q.slice(0, g_)), ar:Math.abs(ar)}); } }
    Q.sort((a, b)=> b.ar - a.ar);
    const cir = fm ? [[1,0],[1,.6],[.6,1],[0,1],[-.6,1],[-1,.6],[-1,0],[-1,-.6],[-.6,-1],[0,-1],[.6,-1],[1,-.6]] : Array.from({length:12}, (_, i)=>[Math.cos(i*Math.PI/6), Math.sin(i*Math.PI/6)]);
    const anillo = (H, x, y)=>{ let s = 0; for(const [c, e] of cir){ let m = 255; for(const r of [R-.8, R, R+.8]){ const [u, v] = H(x + c*r, y + e*r), z = px(u, v); if(z < m) m = z; } const [u, v] = H(x + c*(R+3.4), y + e*(R+3.4)); s += (px(u, v) - m); } return s / 12; };
    const oscuro = (H, x, y, r)=>{ let s = 0, n = 0; for(let a=-2;a<=2;a++) for(let b=-2;b<=2;b++){ if(a*a+b*b > 5) continue; const [u, v] = H(x + a*r/2.4, y + b*r/2.4); s += px(u, v); n++; } return s / n; };
    let mejor = null, probados = 0;
    for(const c of Q){ if(++probados > 400) break; const H = homografia(p.marcas, c.q.map(u=>[u.x, u.y])); if(!H) continue;
      /* Las cuatro marcas deben ser cuadradas y del tamaño justo: descarta un círculo relleno o una mancha */
      if(!p.marcas.every(([x, y])=>{ const n = oscuro(H, x, y, 5); const fuera = [[14,0],[-14,0],[0,14],[0,-14]].map(([a, b])=> px(...H(x+a, y+b))).sort((a, b)=> b - a), bl = fuera[0], um = (n + bl) / 2; if(bl - n < 25) return false;
        return [[7.2,7.2],[7.2,-7.2],[-7.2,7.2],[-7.2,-7.2]].filter(([a, b])=> px(...H(x+a, y+b)) < um).length >= 3 && fuera.filter(z=> z > um).length >= 2; })) continue;
      let v = null, nom = 0, pru = 0, bien = false, arco = 0, mg = -1; const num = (w_, i, n)=> w_.slice(i, i+n).reduce((s, b)=> s*2 + b, 0);
      for(const e of ARCOS){ let claro = 1; const w_ = p.cod.map(([x, y])=>{ const t = (x - M) / (W - 2*M), yy = y + e*4*t*(1-t), o = oscuro(H, x, yy, 2.6), a = Math.min(oscuro(H, x, yy - 9.2, 1.6), oscuro(H, x, yy + 9.2, 1.6)); claro = Math.min(claro, Math.abs(o / Math.max(1, a) - .72)); return o < a * .72 ? 1 : 0; });
        if(!(w_[0] && !w_[1] && w_[2] && !w_[CN-2] && w_[CN-1])) continue;
        const a = num(w_, 3, 10), b = num(w_, 13, 6), ok = num(w_, 19, 4) === control(a, b); if(claro + (ok ? 1 : 0) > mg){ mg = claro + (ok ? 1 : 0); v = w_; nom = a; pru = b; bien = ok; arco = e; } }
      if(!v) continue;
      let an = 0, na = 0; for(let i=0;i<p.bub.length;i += Math.max(1, Math.floor(p.bub.length/12))) for(const b of p.bub[i]){ an += anillo(H, b.x, b.y + arco*2.4*(b.x/W)*(1-b.x/W)); na++; } an /= na;
      const pts = an + (bien ? 40 : 0); if(an > 7 && (!mejor || pts > mejor.pts)) mejor = {H, pts, an, nom:bien ? nom : null, pru:bien ? pru : null, arco}; if(mejor && mejor.nom != null && mejor.an > 45) break; }
    if(!mejor) return null;
    /* Cada fila se ajusta sola: corrige el papel curvado */
    const H = mejor.H, calz = p.bub.map(B=>{ let m = {s:-1e9, dx:0, dy:0, a:0}; const py = mejor.arco * 2.4 * (B[0].x/W) * (1 - B[0].x/W);
      const prueba = (dx, dy)=>{ let s = 0; for(const b of B) s += anillo(H, b.x+dx, b.y+dy); s /= B.length; const t = s - (dx*dx + (dy-py)*(dy-py)) * .05; if(t > m.s) m = {s:t, dx, dy, a:s}; };
      for(let dy=-12;dy<=12;dy+=2) for(let dx=-8;dx<=8;dx+=2) prueba(dx, dy); const c = m; for(let dy=-1.5;dy<=1.5;dy+=.5) for(let dx=-1.5;dx<=1.5;dx+=.5) prueba(c.dx+dx, c.dy+dy); return m; });
    const tipico = calz.map(m=> m.a).sort((a, b)=> a - b)[calz.length >> 1];
    const F = p.bub.map((B, i)=> B.map(b=>{ const x = b.x + calz[i].dx, y = b.y + calz[i].dy;
      let an = cir.map(([c, e])=>{ const [u, v] = H(x + c*(R+3.4), y + e*(R+3.4)); return px(u, v); }); an = an.map((v, k)=> [an[(k+11)%12], v, an[(k+1)%12]].sort((p_, q_)=> p_ - q_)[1]);
      let s = 0, n = 0; for(let a=-4;a<=4;a++) for(let c=-4;c<=4;c++){ if(a*a+c*c > 17) continue; const X = a*R*.66/4, Y = c*R*.66/4; let bl = 0, pe = 0; cir.forEach(([cx, cy], k)=>{ const d = (cx*(R+3.4)-X)**2 + (cy*(R+3.4)-Y)**2, w_ = 1/(d*d); bl += an[k]*w_; pe += w_; }); const [u, v] = H(x+X, y+Y); s += px(u, v) / Math.max(20, bl/pe); n++; }
      return Math.max(0, 1 - s/n); }));
    /* Lo que oscurece cada letra impresa se descuenta */
    const mediana = (a)=>{ a = a.slice().sort((x, y)=> x - y); return a.length ? a[Math.floor(a.length/2)] : 0; }, base = {};
    p.bub.forEach((B, i)=>{ const mx = Math.max(...F[i]); B.forEach((b, k)=>{ if(F[i][k] < mx || mx < .12) (base[b.l] = base[b.l] || []).push(F[i][k]); }); }); const tod = mediana(Object.values(base).flat()); Object.keys(base).forEach(l=> base[l] = base[l].length > 2 ? mediana(base[l]) : tod);
    /* Una X tiene menos trazo que un círculo relleno: la muy suave se manda a revisar, nunca pasa por blanco */
    const U = fm ? [.022, .1] : [.075, .15];
    const res = p.bub.map((B, i)=>{ const e = B.map((b, k)=>({l:b.l, v:F[i][k] - (base[b.l] ?? tod)})).sort((a, b)=> b.v - a.v), a = e[0], b = e[1] || {v:0};
      if(a.v < U[0]) return {l:"", estado:"blanco"}; if(b.v >= Math.max(U[0], a.v * .42)) return {l:"", estado:"doble"}; return {l:a.l, estado:a.v < U[1] || calz[i].a < tipico * .55 ? "suave" : "ok"}; });
    /* Si las filas no calzan parejas, la foto quedó mal enderezada: mejor repetirla que inventar */
    let sal = 0, com = 0; p.bub.forEach((B, i)=>{ if(i && Math.abs(B[0].x - p.bub[i-1][0].x) < 1){ com++; if(Math.hypot(calz[i].dx - calz[i-1].dx, calz[i].dy - calz[i-1].dy) > 4) sal++; } });
    if(sal > com * .3) return null;
    return {res, nom:mejor.nom, pru:mejor.pru, nitidez:mejor.an, F, base}; }
  function deImagen(img, letras, fm, max=1700){ // <img> o ImageBitmap
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height; let r = null;
    for(const m of [max, 1150, 2300]){ const k = Math.min(1, m / Math.max(iw, ih)), w = Math.round(iw*k), h = Math.round(ih*k), c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d", {willReadFrequently:true}); x.drawImage(img, 0, 0, w, h);
      const d = x.getImageData(0, 0, w, h).data, g = new Uint8Array(w*h); for(let i=0;i<g.length;i++) g[i] = (d[i*4]*77 + d[i*4+1]*150 + d[i*4+2]*29) >> 8; c.width = c.height = 0;
      const q = leer(g, w, h, letras, fm); if(q && q.nom != null) return q; r = r || q; }
    return r; }
  return {plano, svg, leer, deImagen, codNombre, codPrueba, limpio};
})();
