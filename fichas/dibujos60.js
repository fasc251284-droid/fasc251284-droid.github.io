/* Personajes y escenarios de los juegos de 60 minutos. Todo es dibujo vectorial propio. */
(function(){
const TIN = "#3b2a2f";
/* Animales del sur de Chile vestidos para jugar */
const AN = {
  pudu:{n:"Pudú", piel:"#c98652", clara:"#f6dcbd", polera:"#e8505b", short:"#2f5d9b", zapa:"#ffd23f"},
  zorro:{n:"Zorro", piel:"#ee8434", clara:"#fff1e0", polera:"#2ba6a0", short:"#33415c", zapa:"#ffffff"},
  pinguino:{n:"Pingüino", piel:"#34486b", clara:"#ffffff", polera:"#ffb627", short:"#d1495b", zapa:"#ff8c42"},
  puma:{n:"Puma", piel:"#e6b566", clara:"#fff3d9", polera:"#7b5ea7", short:"#2d6a4f", zapa:"#f25f5c"},
  ranita:{n:"Ranita", piel:"#7ac74f", clara:"#e4f7c5", polera:"#ff7eb6", short:"#3d5a98", zapa:"#ffd23f"},
  monito:{n:"Monito del monte", piel:"#a79a92", clara:"#f7efe6", polera:"#4aa8e0", short:"#e07a2f", zapa:"#7ac74f"}
};
const el = (x, y, rx, ry, f, extra="")=> `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
const bor = (w=3.2)=> `stroke="${TIN}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const pa = (d, f, w)=> `<path d="${d}" fill="${f}" ${bor(w)}/>`;
const li = (d, w=3.2, c=TIN)=> `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Brazo o pierna: línea gruesa con contorno */
const miembro = (p, col, w)=>{ const d = `M${p[0][0]} ${p[0][1]}Q${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]}`; return li(d, w + 6) + li(d, w, col); };
/* g: cuánto mira hacia un lado (0 = de frente). Las orejas quedan atrás y la cara se corre */
function cabeza(a, k, C, g=0){
  const c = C(a.piel), cl = C(a.clara), ros = C("#ff9aa2"), osc = C("#2a1e22", 1); let s = ""; const or = (x)=> g ? `<g transform="translate(${-g*.4} 0)">${x}</g>` : x, ca = (x, d)=> g ? `<clipPath id="cz${k}"><path d="${d}"/></clipPath><g clip-path="url(#cz${k})"><g transform="translate(${g} 0) scale(${1 - Math.abs(g)*.008} 1)">${x}</g></g><path d="${d}" fill="none" ${bor()}/>` : x, ov = (rx, ry, cy=0)=> `M${-rx} ${cy}A${rx} ${ry} 0 1 1 ${rx} ${cy}A${rx} ${ry} 0 1 1 ${-rx} ${cy}Z`, zo = "M0 34Q-30 32-42 6Q-36-32 0-32Q36-32 42 6Q30 32 0 34Z";
  const ojos = (y=0, d=15, r=6.6)=> [-d, d].map(x=> el(x, y, r, r*1.18, TIN) + `<circle cx="${x + 2.2}" cy="${y - 2.8}" r="2.5" fill="#fff"/><circle cx="${x - 2}" cy="${y + 2.8}" r="1.2" fill="#fff"/>`).join("");
  const cach = (y=12, d=25)=> el(-d, y, 6, 4, ros) + el(d, y, 6, 4, ros);
  const boca = (y, w=9)=> `<path d="M${-w} ${y}Q0 ${y + w*1.5} ${w} ${y}Z" fill="${C("#c8364b")}" ${bor(2.4)}/>`;
  if(k === "pudu"){
    s += or(pa("M-14-30Q-18-46-12-52Q-6-46-7-31Z", C("#8a5a3a")) + pa("M14-30Q18-46 12-52Q6-46 7-31Z", C("#8a5a3a")));
    s += or(pa("M-28-18Q-52-36-54-16Q-48-2-30-4Z", c) + pa("M28-18Q52-36 54-16Q48-2 30-4Z", c) + `<path d="M-32-14Q-46-24-47-14Q-42-7-32-8ZM32-14Q46-24 47-14Q42-7 32-8Z" fill="${C("#ffc7b8")}"/>`);
    s += el(0, 0, 36, 34, c, bor()) + ca(el(0, 16, 21, 15, cl) + el(-15, -13, 5, 3.4, cl) + el(15, -13, 5, 3.4, cl) + ojos(0) + cach(12, 26) + el(0, 10, 6.5, 4.6, TIN) + boca(18, 7), ov(36, 34));
  } else if(k === "zorro"){
    s += or(pa("M-33-8Q-42-46-32-50Q-18-44-8-28Z", c) + pa("M33-8Q42-46 32-50Q18-44 8-28Z", c) + `<path d="M-29-16Q-34-38-29-41Q-22-36-15-27ZM29-16Q34-38 29-41Q22-36 15-27Z" fill="${C("#5b3a35")}"/>`);
    s += pa("M0 34Q-30 32-42 6Q-36-32 0-32Q36-32 42 6Q30 32 0 34Z", c) + ca(`<path d="M0 32Q-28 30-39 8Q-22 2-9 10Q0 16 9 10Q22 2 39 8Q28 30 0 32Z" fill="${cl}"/>` + ojos(-3) + cach(14, 25) + el(0, 13, 6, 4.4, TIN) + boca(19, 7), zo);
  } else if(k === "pinguino"){
    s += or(pa("M-4-32Q-10-46 0-48Q-2-42 4-42Q4-36 5-32Z", c));
    s += el(0, 0, 36, 35, c, bor()) + ca(`<path d="M0-12Q-10-24-22-17Q-33-8-27 10Q-20 31 0 32Q20 31 27 10Q33-8 22-17Q10-24 0-12Z" fill="${cl}"/>` + ojos(0, 13) + cach(13, 20) + pa("M-9 10Q0 3 9 10Q0 24-9 10Z", C("#ffa62b"), 2.6), ov(36, 35));
  } else if(k === "puma"){
    s += or(el(-26, -27, 12, 12, c, bor()) + el(26, -27, 12, 12, c, bor()) + el(-26, -26, 6, 6, C("#ffc7b8")) + el(26, -26, 6, 6, C("#ffc7b8")));
    s += el(0, 0, 38, 34, c, bor()) + ca(el(-9, 15, 13, 10.5, cl) + el(9, 15, 13, 10.5, cl) + ojos(-3, 16) + cach(10, 30) + `<path d="M-6 7Q0 4 6 7Q3 14 0 14Q-3 14-6 7Z" fill="${C("#d1495b")}" ${bor(2)}/>` + li("M0 14Q-1 21-8 20M0 14Q1 21 8 20", 2.4) + li("M-24 15H-40M-24 19L-39 24M24 15H40M24 19L39 24", 1.8) + li("M-6-30V-22M0-32V-22M6-30V-22", 2.6, C("#a9743a", 1)), ov(38, 34));
  } else if(k === "ranita"){
    s += (g ? `<g transform="translate(${g*.55} 0)">` : "") + el(-19, -25, 14, 14, c, bor()) + el(19, -25, 14, 14, c, bor()) + (g ? "</g>" : "") + el(0, 3, 40, 30, c, bor()) + ca(`<path d="M-32 11Q0 44 32 11Q0 24-32 11Z" fill="${cl}"/>`, ov(40, 30, 3));
    s += ca(cach(8, 28) + el(-4, 0, 1.6, 1.6, TIN) + el(4, 0, 1.6, 1.6, TIN) + `<path d="M-17 9Q0 30 17 9Q0 15-17 9Z" fill="${C("#c8364b")}" ${bor(2.4)}/>` + el(-24, -4, 4, 3, C("#5aa636")) + el(27, -2, 3, 2.4, C("#5aa636")), ov(40, 30, 3));
    s += (g ? `<g transform="translate(${g*.55} 0)">` : "") + [-19, 19].map(x=> el(x, -26, 9.5, 9.5, "#fff") + el(x, -25, 6, 7, TIN) + `<circle cx="${x + 2}" cy="${-28}" r="2.4" fill="#fff"/>`).join("") + (g ? "</g>" : "");
  } else {
    s += or(el(-29, -22, 15, 16, c, bor()) + el(29, -22, 15, 16, c, bor()) + el(-29, -21, 8.5, 9.5, C("#ffc7c2")) + el(29, -21, 8.5, 9.5, C("#ffc7c2")));
    s += el(0, 0, 36, 33, c, bor()) + ca(el(0, 14, 23, 16, cl) + el(-15, -2, 11, 11.5, C("#5a4a48")) + el(15, -2, 11, 11.5, C("#5a4a48")) + [-15, 15].map(x=> el(x, -2, 7.2, 8, "#fff") + el(x, -1, 5, 6, TIN) + `<circle cx="${x + 1.8}" cy="-3.6" r="2" fill="#fff"/>`).join("") + cach(14, 25) + el(0, 9, 4.6, 3.4, C("#ff7a8a"), bor(1.6)) + boca(15, 6), ov(36, 33));
  }
  return s;
}
const cola = (k, a, x, y, C)=> k === "zorro" ? pa(`M${x + 12} ${y - 4}Q${x + 50} ${y + 8} ${x + 52} ${y - 26}Q${x + 60} ${y + 4} ${x + 40} ${y + 14}Q${x + 22} ${y + 18} ${x + 8} ${y + 6}Z`, C(a.piel)) + `<path d="M${x + 52} ${y - 24}Q${x + 58} ${y - 4} ${x + 47} ${y + 4}Q${x + 53} ${y - 10} ${x + 52} ${y - 24}Z" fill="${C(a.clara)}"/>`
  : k === "puma" ? li(`M${x + 10} ${y}Q${x + 44} ${y + 12} ${x + 44} ${y - 22}`, 13) + li(`M${x + 10} ${y}Q${x + 44} ${y + 12} ${x + 44} ${y - 22}`, 7.5, C(a.piel)) + li(`M${x + 44} ${y - 14}V${y - 22}`, 7.5, C("#7a5230"))
  : k === "monito" ? li(`M${x + 8} ${y}Q${x + 50} ${y + 10} ${x + 40} ${y - 14}Q${x + 32} ${y - 26} ${x + 24} ${y - 14}`, 12) + li(`M${x + 8} ${y}Q${x + 50} ${y + 10} ${x + 40} ${y - 14}Q${x + 32} ${y - 26} ${x + 24} ${y - 14}`, 6.5, C(a.piel)) : "";
/* Posturas: h cabeza, t tronco (dx, dy), b brazos y p piernas [codo o rodilla, mano o pie] izquierda y derecha, piso altura de la sombra */
const E = (a)=> [a, a.map(([x, y])=>[200 - x, y])];   // simétrico
const PO = {
  saltar:{dy:-16, b:E([[56,86],[50,54]]), p:E([[70,146],[84,160]]), piso:186, atras:1, x:li("M46 176v8M154 176v8M34 168v8M166 168v8", 4, "#9fb8c6")},
  correr:{r:6, b:[[[54,112],[58,86]],[[142,108],[150,84]]], p:[[[70,150],[42,150]],[[142,136],[132,168]]], piso:182, x:li("M20 96h18M14 116h20M22 136h14", 4, "#9fb8c6")},
  sentadilla:{dy:22, abs:1, b:[[[66,132],[94,126]],[[134,132],[106,126]]], p:E([[58,140],[68,178]]), piso:186},
  equilibrio:{b:E([[56,92],[32,86]]), p:[[[90,152],[92,176]],[[146,136],[112,152]]], piso:186},
  estirar:{r:13, b:[[[52,112],[80,124]],[[164,70],[112,6]]], p:E([[80,152],[74,174]]), piso:186, atras:1},
  cuerda:{dy:-14, b:E([[58,112],[46,108]]), p:E([[78,146],[86,162]]), piso:188, detras:li("M46 94C-26-46 226-46 154 94", 5, "#e8505b"), x:li("M46 94C24 172 40 182 100 182S176 172 154 94", 5, "#e8505b")},
  lanzar:{r:-5, b:[[[56,98],[40,72]],[[154,96],[158,60]]], p:[[[72,150],[62,174]],[[126,152],[138,174]]], piso:186, x:"BALON 166 38 17"},
  pelota:{r:-8, b:[[[58,100],[34,104]],[[146,92],[160,70]]], p:[[[88,152],[84,176]],[[134,146],[150,166]]], piso:186, x:"BALON 176 166 17"},
  rodilla:{b:[[[58,96],[56,62]],[[146,112],[126,122]]], p:[[[90,152],[90,176]],[[134,124],[124,156]]], piso:186},
  palmas:{b:E([[32,52],[90,8]]), p:E([[82,152],[74,174]]), piso:186, atras:1, x:li("M78 2L70-6M122 2l8-8M100-6v-10", 4, "#ffb627")},
  puntas:{dy:-10, b:E([[54,100],[40,78]]), p:E([[88,146],[90,166]]), punta:1, piso:186, x:li("M176 128V84M164 97l12-14 12 14", 6, "#2ba6a0")},
  circulos:{b:E([[58,92],[30,92]]), p:E([[82,152],[78,174]]), piso:186, x:li("M10 74a24 24 0 1 0 34-4M46 58l-2 13 13 2M190 74a24 24 0 1 1-34-4M154 58l2 13-13 2", 4.5, "#ffb627")},
  estrella:{dy:-16, b:E([[54,80],[32,52]]), p:E([[70,146],[48,166]]), piso:188, atras:1, x:`<path d="M22 22l3 8 8 1-6 6 2 8-7-4-7 4 2-8-6-6 8-1zM178 22l3 8 8 1-6 6 2 8-7-4-7 4 2-8-6-6 8-1z" fill="#ffd23f"/>`},
  lado:{b:E([[58,108],[42,98]]), p:E([[66,150],[54,174]]), piso:186, x:li("M34 150H6M16 140l-11 10 11 10M166 150h28M184 140l11 10-11 10", 6, "#7b5ea7")},
  silla:{dy:16, abs:1, b:E([[62,126],[80,142]]), p:E([[80,146],[80,178]]), piso:188, silla:1, x:li("M180 120V74M168 87l12-14 12 14", 6, "#2ba6a0")},
  pie:{b:E([[62,114],[68,134]]), p:E([[86,152],[84,176]]), piso:186},
  agacha:{dy:12, abs:1, b:E([[62,130],[62,146]]), p:E([[72,146],[84,176]]), piso:186},
  saludo:{b:[[[58,112],[76,126]],[[146,84],[156,52]]], p:E([[86,152],[84,176]]), piso:186}
};
function balon(x, y, r, C){ return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C("#ffffff")}" ${bor()}/><path d="M${x} ${y - r*.5}l${r*.48} ${r*.35}-${r*.18} ${r*.56}h-${r*.6}l-${r*.18}-${r*.56}z" fill="${TIN}"/>` + li(`M${x} ${y - r*.5}V${y - r}M${x + r*.48} ${y - r*.15}L${x + r*.95} ${y - r*.3}M${x + r*.3} ${y + r*.41}L${x + r*.6} ${y + r*.8}M${x - r*.3} ${y + r*.41}L${x - r*.6} ${y + r*.8}M${x - r*.48} ${y - r*.15}L${x - r*.95} ${y - r*.3}`, 2.2); }
/* Dibujo de un personaje en una postura, en un cuadro de 200 × 200 (con aire arriba) */
function figura(k, po, bn){
  const a = AN[k], C = (c, osc)=> bn ? (osc ? TIN : "#ffffff") : c, zp = (x, y, dir, pun)=> pun ? `<g>${el(x, y + 5, 8, 12, C(a.zapa), bor())}</g>` : pa(`M${x - 9} ${y - 8}Q${x} ${y - 12} ${x + 9} ${y - 8}Q${x + 11 + (dir > 0 ? 6 : 0)} ${y + 8} ${x + 9 + (dir > 0 ? 6 : 0)} ${y + 8}H${x - 9 - (dir < 0 ? 6 : 0)}Q${x - 11 - (dir < 0 ? 6 : 0)} ${y + 8} ${x - 9} ${y - 8}Z`, C(a.zapa));
  const extra = (x)=> !x ? "" : x.startsWith("BALON") ? (([, X, Y, R])=> balon(+X, +Y, +R, C))(x.split(" ")) : bn ? x.replace(/stroke="#(?!3b2a2f)[0-9a-f]{6}"/g, `stroke="${TIN}"`).replace(/fill="#[0-9a-f]{6}"/g, `fill="#ffffff" stroke="${TIN}" stroke-width="2"`) : x;
  if(po === "tocar"){   // doblado hacia adelante
    const pierna = (x1, x2)=> miembro([[x1, 86],[(x1 + x2)/2, 130],[x2, 172]], C(a.piel), 15);
    return el(100, 186, 50, 7, bn ? "#ffffff" : "#000000", bn ? "" : 'fill-opacity=".1"') + cola(k, a, 104, 70, C) + pierna(86, 72) + pierna(114, 128) + zp(70, 176, -1) + zp(130, 176, 1) + pa("M74 92Q72 56 100 56Q128 56 126 92Q114 100 100 98Q86 100 74 92Z", C(a.short)) + pa("M78 92Q74 122 88 128H112Q126 122 122 92Q100 102 78 92Z", C(a.polera))
      + `<g transform="translate(100 132) scale(.86)">${cabeza(a, k, C)}</g>` + miembro([[78, 104],[38, 126],[52, 166]], C(a.piel), 11) + miembro([[122, 104],[162, 126],[148, 166]], C(a.piel), 11) + `<circle cx="53" cy="167" r="8" fill="${C(a.piel)}" ${bor()}/><circle cx="147" cy="167" r="8" fill="${C(a.piel)}" ${bor()}/>`;
  }
  const P = typeof po === "object" ? po : PO[po] || PO.saludo, dy = P.dy || 0, y = (v)=> v + dy;
  const brazo = (i)=>{ const s = [i ? 118 : 82, y(97)], q = P.b[i], dyb = P.abs ? 0 : dy; const A = [s, [q[0][0], q[0][1] + dyb], [q[1][0], q[1][1] + dyb]]; return miembro(A, C(a.piel), 11.5) + `<circle cx="${A[2][0]}" cy="${A[2][1]}" r="8.4" fill="${C(a.piel)}" ${bor()}/>` + li(`M${s[0]} ${s[1]}L${s[0] + (A[1][0] - s[0])*.42} ${s[1] + (A[1][1] - s[1])*.42}`, 20.5) + li(`M${s[0]} ${s[1]}L${s[0] + (A[1][0] - s[0])*.42} ${s[1] + (A[1][1] - s[1])*.42}`, 14.5, C(a.polera)); };
  const pierna = (i)=>{ const h = [i ? 109 : 91, y(132)], q = P.p[i], A = [h, q[0], q[1]]; return miembro(A, C(a.piel), 13) + zp(A[2][0], A[2][1] + (P.punta ? -2 : 2), i ? 1 : -1, P.punta) + li(`M${h[0]} ${h[1]}L${h[0] + (A[1][0] - h[0])*.5} ${h[1] + (A[1][1] - h[1])*.5}`, 23) + li(`M${h[0]} ${h[1]}L${h[0] + (A[1][0] - h[0])*.5} ${h[1] + (A[1][1] - h[1])*.5}`, 17, C(a.short)); };
  const silla = P.silla ? pa("M62 90H138V150H62Z", C("#ffcf70")) + pa("M66 98H134V120H66Z", C("#fff3d9"), 2.4) + pa("M56 148H144V160H56Z", C("#ffb627")) + pa("M60 160H70V186H60ZM130 160H140V186H130Z", C("#e08e1b")) : "";
  const tronco = pa(`M80 ${y(92)}Q100 ${y(84)} 120 ${y(92)}Q126 ${y(114)} 121 ${y(132)}H79Q74 ${y(114)} 80 ${y(92)}Z`, C(a.polera)) + pa(`M78 ${y(126)}Q100 ${y(132)} 122 ${y(126)}L123 ${y(139)}Q100 ${y(146)} 77 ${y(139)}Z`, C(a.short)) + (bn ? "" : `<path d="M${88} ${y(108)}h24" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".75"/>`);
  const cab = `<g transform="translate(100 ${y(56)})">${cabeza(a, k, C)}</g>`;
  const cuerpo = extra(P.detras) + cola(k, a, 104, y(130), C) + silla + (P.atras ? brazo(0) + brazo(1) : "") + pierna(0) + pierna(1) + tronco + cab + (P.atras ? "" : brazo(0) + brazo(1));
  return el(100, P.piso, 44, 6.5, bn ? "#ffffff" : "#000000", bn ? "" : 'fill-opacity=".1"') + (P.r || P.dx ? `<g transform="translate(${P.dx || 0} 0) rotate(${P.r || 0} 100 130)">${cuerpo}</g>` : cuerpo) + extra(P.x);
}
const svg = (k, po, px, bn)=> `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px*216/200}" viewBox="0 -22 200 216">${figura(k, po, bn)}</svg>`;
const en = (k, po, x, y, px, bn)=> `<g transform="translate(${x} ${y}) scale(${px/200})">${figura(k, po, bn)}</g>`;   // dentro de otro dibujo

/* ===== Movimientos: personaje, postura, nombre y cantidad ===== */
const MOV = [
  ["pudu","saltar","Saltos con los pies juntos","10 saltos",3],["zorro","correr","Trote en el puesto","15 s de trote",3],["pinguino","sentadilla","Sentadillas","8 sentadillas",4],["puma","equilibrio","Equilibrio en un pie","10 s en un pie",2],
  ["ranita","estirar","Estirarse hacia un lado","Estirarse 10 s",2],["monito","cuerda","Cuerda imaginaria","15 saltos de cuerda",4],["pudu","lanzar","Lanzar la pelota invisible","8 lanzamientos",2],["zorro","pelota","Patear la pelota invisible","8 chutes",2],
  ["pinguino","rodilla","Rodillas arriba","12 rodillas arriba",3],["puma","palmas","Palmas sobre la cabeza","12 palmas arriba",3],["ranita","puntas","En puntas de pie","10 en puntas",2],["monito","circulos","Círculos con los brazos","10 círculos",2],
  ["pudu","estrella","Saltos de estrella","8 estrellas",5],["zorro","lado","Pasos al lado","10 pasos al lado",2],["pinguino","silla","Pararse y sentarse","6 veces de pie",3],["puma","tocar","Tocar los pies","6 toques de pies",3]];
const COLS = ["#ffd166","#7fd8be","#a0c4ff","#ffadad","#cdb4f6","#ffc48c"], FUER = ["#e89b00","#1f9e7f","#3a7bd5","#e4575b","#7b5ea7","#e97a22"];
const OSCU = ["#9a5f00","#137459","#2459a8","#b8323a","#5f418c","#b0530a"];
const W = (bn)=> (c)=> bn ? "#ffffff" : c;
const tx = (t, x, y, sz, col=TIN, anc="middle", mas="")=> `<text x="${x}" y="${y}" font-family="Roboto" font-weight="bold" font-size="${sz}" fill="${col}" text-anchor="${anc}" ${mas}>${t}</text>`;
const titulo = (t, x, y, sz, col, anc="middle")=> tx(t, x, y, sz, "#ffffff", anc, `stroke="#ffffff" stroke-width="${sz*.28}" stroke-linejoin="round"`) + tx(t, x, y, sz, col, anc);
const mezcla = (a, sem)=>{ a = a.slice(); let x = sem*7919 + 13; for(let i = a.length - 1; i > 0; i--){ x = (x*1103515245 + 12345) % 2147483648; const k = Math.floor(x/2147483648*(i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
const estrella = (x, y, r, f, w=1.6)=> `<path d="M${Array.from({length:10}, (_, i)=>{ const q = i % 2 ? r*.48 : r, g = -Math.PI/2 + i*Math.PI/5; return (x + q*Math.cos(g)).toFixed(1) + " " + (y + q*Math.sin(g)).toFixed(1); }).join("L")}Z" fill="${f}" ${bor(w)}/>`;
const nube = (x, y, e, f, w=1.6)=> `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-30 12Q-46 12-44-2Q-40-14-27-11Q-22-28-4-25Q12-28 17-13Q34-16 37-1Q38 12 24 12Z" fill="${f}" ${bor(w/e)}/></g>`;
const flor = (x, y, f, bn)=> [0,1,2,3,4].map(i=>{ const g = i*1.2566; return `<circle cx="${(x + 4*Math.cos(g)).toFixed(1)}" cy="${(y + 4*Math.sin(g)).toFixed(1)}" r="2.9" fill="${f}" ${bn ? bor(.7) : ""}/>`; }).join("") + `<circle cx="${x}" cy="${y}" r="2.3" fill="${bn ? "#ffffff" : "#ffe066"}" ${bn ? bor(.7) : ""}/>`;
const araucaria = (x, y, e, C)=> `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-3 0V-46H3V0Z" fill="${C("#9c6b45")}" ${bor(1.6)}/>${[[-26, 30],[-38, 23],[-49, 15]].map(([yy, r])=> `<path d="M0 ${yy - 9}Q${-r} ${yy - 9} ${-r - 3} ${yy + 1}Q${-r*.5} ${yy + 7} 0 ${yy + 3}Q${r*.5} ${yy + 7} ${r + 3} ${yy + 1}Q${r} ${yy - 9} 0 ${yy - 9}Z" fill="${C("#3f9b63")}" ${bor(1.6)}/>`).join("")}</g>`;
const hoja = (w, h, x)=> `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${x}</svg>`;

/* ===== Tablero: Carrera al volcán ===== */
const ESP = {4:["preg","Pregunta: avanza 1"],6:["puente","Puente: sube a la 11"],9:["lluvia","¡Lluvia! Corran 15 s"],13:["hielo","Congelados 10 s"],16:["espejo","Todos te copian"],19:["preg","Pregunta: avanza 2"],21:["sube","Telesférico: ve a la 28"],24:["baile","Baile libre 15 s"],26:["baja","Resbalón: baja a la 23"],29:["volcan","¡Erupción! 10 saltos"],31:["preg","Pregunta final"]};
function icono(t, x, y, C){
  if(t === "preg") return tx("?", x, y + 15, 44, C("#ffffff") === "#ffffff" && C("#000000") === "#ffffff" ? TIN : "#ffffff", "middle", `stroke="${TIN}" stroke-width="1.8"`);
  if(t === "puente") return li(`M${x - 25} ${y + 10}Q${x} ${y - 16} ${x + 25} ${y + 10}`, 8) + li(`M${x - 25} ${y + 10}Q${x} ${y - 16} ${x + 25} ${y + 10}`, 5, C("#b9773f")) + [-16,-6,6,16].map(d=> li(`M${x + d} ${y - 3 + Math.abs(d)*.25}V${y - 17 + Math.abs(d)*.25}`, 2.4)).join("") + li(`M${x - 25} ${y - 6}Q${x} ${y - 30} ${x + 25} ${y - 6}`, 2.4) + li(`M${x - 22} ${y + 18}q5-5 11 0t11 0t11 0t11 0`, 2.6, C("#2f8fd0") === "#ffffff" ? TIN : "#2f8fd0");
  if(t === "lluvia") return nube(x, y - 3, .56, C("#dfeaf5")) + [-12,0,12].map(d=> li(`M${x + d} ${y + 10}l-4 10`, 3, C("#2f8fd0") === "#ffffff" ? TIN : "#2f8fd0")).join("");
  if(t === "hielo") return [0,60,120].map(g=> `<g transform="rotate(${g} ${x} ${y})">${li(`M${x} ${y - 22}V${y + 22}M${x - 6} ${y - 18}l6 6 6-6M${x - 6} ${y + 18}l6-6 6 6`, 3.4, C("#2f8fd0") === "#ffffff" ? TIN : "#2f6fc0")}</g>`).join("");
  if(t === "espejo") return pa(`M${x - 5} ${y + 12}H${x + 5}V${y + 25}H${x - 5}Z`, C("#b9773f"), 2) + el(x, y - 5, 17, 20, C("#e97a22"), bor(2)) + el(x, y - 5, 12, 15, C("#dff3ff"), bor(1.6)) + li(`M${x - 5} ${y - 4}l8-9M${x - 2} ${y + 3}l8-9`, 2, C("#ffffff") === C("#000000") ? TIN : "#ffffff");
  if(t === "baile") return li(`M${x - 10} ${y + 14}V${y - 16}L${x + 14} ${y - 21}V${y + 9}`, 4.4) + el(x - 16, y + 14, 8, 6, C("#e4575b"), bor(2)) + el(x + 8, y + 9, 8, 6, C("#e4575b"), bor(2));
  if(t === "sube") return li(`M${x - 24} ${y - 8}L${x + 24} ${y - 22}`, 2.6) + li(`M${x} ${y - 15}V${y - 6}`, 2.6) + pa(`M${x - 15} ${y - 6}H${x + 15}V${y + 13}Q${x} ${y + 21} ${x - 15} ${y + 13}Z`, C("#e4575b"), 2) + pa(`M${x - 11} ${y - 2}H${x - 2}V${y + 7}H${x - 11}ZM${x + 2} ${y - 2}H${x + 11}V${y + 7}H${x + 2}Z`, C("#dff3ff"), 1.6);
  if(t === "baja") return li(`M${x - 20} ${y - 18}Q${x - 14} ${y + 14} ${x + 22} ${y + 14}`, 13) + li(`M${x - 20} ${y - 18}Q${x - 14} ${y + 14} ${x + 22} ${y + 14}`, 9, C("#ffd23f")) + li(`M${x + 6} ${y - 14}l12 12M${x + 18} ${y - 12}v10h-10`, 3);
  return pa(`M${x - 25} ${y + 18}L${x - 9} ${y - 10}H${x + 9}L${x + 25} ${y + 18}Z`, C("#8a6a6f"), 2) + pa(`M${x - 9} ${y - 10}Q${x - 5} ${y + 3} ${x - 2} ${y - 3}Q${x + 3} ${y + 9} ${x + 9} ${y - 10}Z`, C("#ff5a36"), 1.6) + li(`M${x - 7} ${y - 16}l-6-8M${x} ${y - 17}v-9M${x + 7} ${y - 16}l6-8`, 3.4, C("#ff5a36") === "#ffffff" ? TIN : "#ff5a36");
}
function tablero(bn){
  const C = W(bn), AN_ = 720, AL = 486, X = (n)=>{ const f = Math.floor((n - 1)/8), c = (n - 1) % 8; return 50 + (f % 2 ? c : 7 - c)*88.6; }, Y = (n)=> 424 - Math.floor((n - 1)/8)*108;
  let s = `<defs><linearGradient id="ci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8f2"/><stop offset="1" stop-color="#e3f6ff"/></linearGradient></defs><rect x="0" y="0" width="${AN_}" height="${AL}" fill="${bn ? "#ffffff" : "url(#ci)"}"/>`;
  s += [0,30,60,90,120,150,180,210,240,270,300,330].map(g=> `<g transform="rotate(${g} 414 34)">${li("M414 8v-9", 3.4, bn ? TIN : "#f2a900")}</g>`).join("") + `<circle cx="414" cy="34" r="20" fill="${C("#ffd23f")}" ${bor(1.8)}/><circle cx="407" cy="32" r="2" fill="${TIN}"/><circle cx="421" cy="32" r="2" fill="${TIN}"/>` + li("M407 39q7 6 14 0", 1.8);
  s += nube(330, 26, .6, "#ffffff") + nube(500, 62, .55, "#ffffff") + nube(300, 74, .42, "#ffffff");
  /* volcán */
  s += nube(642, 12, .5, C("#e8e2e6")) + nube(676, 6, .38, C("#f3eef1")) + pa("M486 196Q590 128 628 34H682Q700 96 740 140V200Z", C("#8d7b95"), 2) + pa("M609 74Q622 52 628 34H682Q688 58 696 78L684 70 674 86 660 72 648 90 634 74 622 88Z", "#ffffff", 1.8) + pa("M628 34Q640 44 646 38Q652 60 658 42Q664 74 670 40Q678 44 682 34Q655 26 628 34Z", C("#ff5a36"), 1.8);
  s += pa(`M-4 176Q80 128 190 168T400 158T560 172T724 160V260H-4Z`, C("#a9dd8c"), 1.8) + pa(`M-4 252Q120 214 260 246T520 238T724 250V344H-4Z`, C("#84cb74"), 1.8);
  s += pa(`M-4 318Q100 292 230 322T470 306T724 330V420H-4Z`, C("#62c1e8"), 1.8) + (bn ? "" : [[40,336],[180,352],[330,338],[470,356],[600,344],[690,366],[90,376],[400,378]].map(([a, b])=> li(`M${a} ${b}q6-5 12 0t12 0`, 2, "#ffffff")).join("")) + pa(`M-4 384Q140 356 300 382T580 372T724 388V490H-4Z`, C("#6fbf5e"), 1.8);
  s += araucaria(20, 176, .62, C) + araucaria(705, 262, .5, C) + araucaria(8, 288, .55, C) + araucaria(712, 480, .6, C) + araucaria(6, 484, .62, C);
  /* camino */
  let d = `M${X(1)} ${Y(1)}`; for(let n = 2; n <= 32; n++){ const v = Math.floor((n - 1)/8) !== Math.floor((n - 2)/8); d += v ? `C${X(n) + (X(n) < 300 ? -46 : 46)} ${Y(n - 1)} ${X(n) + (X(n) < 300 ? -46 : 46)} ${Y(n)} ${X(n)} ${Y(n)}` : `L${X(n)} ${Y(n)}`; }
  s += li(d, 28) + li(d, 24, C("#ffe9b8")) + li(d, 2, bn ? TIN : "#e0a95a").replace("/>", ' stroke-dasharray="7 7"/>');
  /* puente 6-11, telesférico 21-28 y tobogán 26-23 */
  const al = (a, b)=> [X(a), Y(a) - 34, X(b), Y(b) + 50];
  { const [x, y1, , y2] = al(6, 11); s += pa(`M${x - 34} ${y1 + 8}V${y2 - 4}H${x - 24}V${y1 + 8}Z`, C("#b9773f"), 1.6) + [0,1,2,3].map(i=> li(`M${x - 36} ${y2 + i*(y1 - y2)/4 + 2}h14`, 2)).join(""); }
  { const [x, y1, , y2] = al(21, 28); s += li(`M${x + 34} ${y1 + 16}V${y2 - 14}`, 2.6) + pa(`M${x + 27} ${(y1 + y2)/2 - 6}h14v12h-14Z`, C("#e4575b"), 1.6) + li(`M${x + 34} ${y2 - 16}l-5 7M${x + 34} ${y2 - 16}l5 7`, 2.6); }
  { const x = X(26), a = Y(26) + 44, b = Y(23) - 30, z = `M${x - 34} ${a - 22}Q${x - 46} ${(a + b)/2} ${x - 32} ${b + 14}`; s += li(z, 12) + li(z, 8.4, C("#ffd23f")); }
  for(let i = 0; i < 26; i++){ const fx = (i*137) % 700 + 10, fy = [470, 218, 480, 206][i % 4] + (i*7) % 9; s += flor(fx, fy, C(["#ff7eb6","#ffffff","#ff8c42","#c08cf2"][i % 4]), bn); }
  /* casillas */
  let q = 0; const orden = mezcla(MOV, 11);
  for(let n = 1; n <= 32; n++){
    const x = X(n), y = Y(n), e = ESP[n], c = n === 1 || n === 32 ? "#e4575b" : e ? "#ffc933" : COLS[n % 6]; let rot = "", dib = "";
    if(n === 1){ rot = "Partida"; dib = en("pudu", "saludo", x - 33, y - 44, 66, bn); }
    else if(n === 32){ rot = "¡Llegaste a la cima!"; dib = en("zorro", "estrella", x - 33, y - 44, 66, bn); }
    else if(e){ rot = e[1]; dib = icono(e[0], x, y - 2, C); }
    else { const m = orden[q++ % 16]; rot = m[3]; dib = en(m[0], m[1], x - 32, y - 42, 64, bn); }
    s += `<circle cx="${x}" cy="${y}" r="35" fill="#ffffff" ${bor(1.8)}/><circle cx="${x}" cy="${y}" r="30.5" fill="${C(c)}" ${bor(1.2)}/>` + dib;
    s += `<rect x="${x - 43}" y="${y + 30}" width="86" height="14" rx="7" fill="#ffffff" ${bor(1.3)}/>` + tx(rot, x, y + 39.8, rot.length > 20 ? 7.2 : 8);
    s += `<circle cx="${x - 29}" cy="${y - 25}" r="9" fill="${bn ? "#ffffff" : TIN}" ${bor(1.2)}/>` + tx(n, x - 29, y - 21.6, 9.5, bn ? TIN : "#ffffff");
  }
  s += titulo("Carrera al volcán", 14, 34, 31, bn ? TIN : "#d1364a", "start") + tx("Todo el grupo hace el movimiento de la casilla.", 16, 52, 9.5, TIN, "start");
  return hoja(AN_, AL, `<clipPath id="bd"><rect x="1" y="1" width="718" height="484" rx="16"/></clipPath><g clip-path="url(#bd)">${s}</g><rect x="1.5" y="1.5" width="717" height="483" rx="16" fill="none" ${bor(2.4)}/>`);
}
/* Fondo alegre para cartas: rayos y confeti */
const rayos = (x, y, r, f)=> `<path d="${Array.from({length:12}, (_, i)=>{ const a = i*Math.PI/6, b = a + Math.PI/12; return `M${x} ${y}L${(x + r*Math.cos(a)).toFixed(1)} ${(y + r*Math.sin(a)).toFixed(1)}L${(x + r*Math.cos(b)).toFixed(1)} ${(y + r*Math.sin(b)).toFixed(1)}Z`; }).join("")}" fill="#ffffff" fill-opacity="${f}"/>`;
const partir = (t, n)=>{ const l = [""]; t.split(" ").forEach(w=>{ (l[l.length - 1] + " " + w).trim().length > n ? l.push(w) : l[l.length - 1] = (l[l.length - 1] + " " + w).trim(); }); return l; };
const corte = (x, y, w, h)=> `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#9aa7b0" stroke-width=".8" stroke-dasharray="5 4"/>`;
/* Carta grande con personaje */
function carta(x, y, w, h, o, i, bn){
  const C = W(bn), c = o.sorpresa ? "#ff7eb6" : COLS[i % 6], f = o.sorpresa ? "#c2307a" : FUER[i % 6], cx = x + w/2, rot = partir(o.t, 21), id = "c" + Math.round(x) + "_" + Math.round(y) + "_" + i;
  let s = corte(x, y, w, h) + `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="13" fill="${C(f)}" ${bor(1.8)}/><rect x="${x + 12}" y="${y + 12}" width="${w - 24}" height="${h - 24}" rx="9" fill="${C(c)}" ${bn ? bor(1.2) : ""}/>`;
  const top = y + 12, hd = h - 24 - 58; if(!bn) s += `<clipPath id="${id}"><rect x="${x + 12}" y="${top}" width="${w - 24}" height="${hd}" rx="9"/></clipPath><g clip-path="url(#${id})">${rayos(cx, top + hd/2, 130, .33)}</g>`;
  s += en(o.k, o.po, cx - 66, top + 13, 132, bn);
  s += `<rect x="${x + 16}" y="${y + h - 70}" width="${w - 32}" height="54" rx="9" fill="#ffffff" ${bor(1.4)}/>` + rot.map((l, j)=> tx(l, cx, y + h - (rot.length > 1 ? 54 : 48) + j*12.5, 11.5)).join("") + tx(o.s, cx, y + h - 24, o.s.length > 26 ? 8.6 : 10.5, bn ? TIN : o.sorpresa ? f : OSCU[i % 6]);
  if(o.pts) s += estrella(x + 28, y + 30, 18, C("#ffd23f"), 1.8) + tx(o.pts, x + 28, y + 35, 14);
  return s;
}
const SORP = [["ranita","palmas","¡Espejo!","Elige a alguien que te copie"],["monito","correr","Cámara lenta","Corre como en una película"],["puma","saludo","¡Duelo de cachipún!","El que gana se lleva 3 puntos"],["pinguino","equilibrio","¡Congelados!","Nadie se mueve en 10 s"],["pudu","circulos","Baile inventado","Inventa un paso: todos lo hacen"],["zorro","estirar","Animal secreto","Actúa: si adivinan, 3 puntos"],["ranita","estrella","¡Puntos dobles!","Tu próxima carta vale doble"],["monito","saltar","¡Todos juntos!","El grupo salta 10: 1 punto c/u"]];
function cartas(h, bn){
  const m = mezcla(MOV.map(m=>({k:m[0], po:m[1], t:m[2], s:m[3], pts:m[4]})).concat(SORP.map(z=>({k:z[0], po:z[1], t:z[2], s:z[3], sorpresa:1}))), 4).slice(h*8, h*8 + 8);
  return hoja(720, 480, m.map((o, i)=> carta((i % 4)*180, Math.floor(i/4)*240, 180, 240, o, i + h, bn)).join(""));
}
/* Ficha cuadrada: memorice y tarjetas del bingo */
function cuadro(x, y, w, h, m, i, bn){
  const C = W(bn), px = Math.min(w - 26, (h - 38)/1.0), id = "q" + Math.round(x) + "_" + Math.round(y);
  return corte(x, y, w, h) + `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="12" fill="${C(COLS[i % 6])}" ${bor(1.8)}/>` + (bn ? "" : `<clipPath id="${id}"><rect x="${x + 7}" y="${y + 7}" width="${w - 14}" height="${h - 14}" rx="11"/></clipPath><g clip-path="url(#${id})">${rayos(x + w/2, y + h/2 - 8, 120, .32)}</g>`) + en(m[0], m[1], x + (w - px)/2, y + 15, px, bn)
    + `<rect x="${x + 12}" y="${y + h - 29}" width="${w - 24}" height="17" rx="8" fill="#ffffff" ${bor(1.2)}/>` + tx(m[2], x + w/2, y + h - 17, m[2].length > 23 ? Math.min(9.4, (w - 30)/m[2].length*1.86) : Math.min(10, (w - 30)/m[2].length*1.9));
}
const PARES = MOV.filter((m, i)=> ![6, 10, 13, 15].includes(i));
const memorice = (bn)=> hoja(720, 480, PARES.map((m, i)=> cuadro((i % 4)*180, Math.floor(i/4)*160, 180, 160, m, i, bn)).join(""));
const sacar = (bn)=> hoja(540, 560, MOV.map((m, i)=> cuadro((i % 4)*135, Math.floor(i/4)*140, 135, 140, m, i, bn)).join(""));
/* Cuatro cartones por hoja */
function cartones(h, bn){
  const C = W(bn);
  return hoja(540, 620, [0,1,2,3].map(q=>{ const n = h*4 + q, x = (q % 2)*270, y = Math.floor(q/2)*310, f = FUER[n % 6], ms = mezcla(MOV, n + 3).slice(0, 8); ms.splice(4, 0, null);
    return corte(x, y, 270, 310) + `<rect x="${x + 7}" y="${y + 7}" width="256" height="296" rx="15" fill="${C(f)}" ${bor(2)}/>` + "BINGO".split("").map((l, i)=> `<circle cx="${x + 55 + i*40}" cy="${y + 30}" r="16.5" fill="${C(["#ffd23f","#ffffff","#ffd23f","#ffffff","#ffd23f"][i])}" ${bor(1.6)}/>` + tx(l, x + 55 + i*40, y + 37.5, 21, bn ? TIN : OSCU[n % 6])).join("")
      + ms.map((m, i)=>{ const a = x + 15 + (i % 3)*80.6, b = y + 53 + Math.floor(i/3)*80.6; return `<rect x="${a}" y="${b}" width="78" height="78" rx="9" fill="${C(m ? COLS[(i + n) % 6] : "#ffffff")}" ${bor(1.4)}/>` + (m ? en(m[0], m[1], a + 8.5, b + 7, 61, bn) + `<rect x="${a + 3}" y="${b + 64}" width="72" height="11.5" rx="5.5" fill="#ffffff"/>` + tx(m[2].replace(" con los pies juntos", "").replace(" invisible", "").replace("Estirarse hacia un lado", "Estirarse").replace("Palmas sobre la cabeza", "Palmas arriba").replace("Equilibrio en un pie", "En un pie").replace("Círculos con los brazos", "Círculos"), a + 39, b + 72.6, 7.4) : estrella(a + 39, b + 34, 26, C("#ffd23f"), 1.8) + tx("¡Libre!", a + 39, b + 70, 11, bn ? TIN : OSCU[n % 6])); }).join(""); }).join(""));
}
/* Dados para armar: cruz con pestañas */
function molde(x0, y0, L, cara){
  const X = x0 + 16, Y = y0 + L + 4, t = L*.15, ps = (x, y, d)=> `<path d="${d === "ar" ? `M${x} ${y}l${t} ${-t}h${L - 2*t}l${t} ${t}` : d === "ab" ? `M${x} ${y}l${t} ${t}h${L - 2*t}l${t} ${-t}` : `M${x} ${y}l${-t} ${t}v${L - 2*t}l${t} ${t}`}" fill="#f4f7f9" stroke="#8a99a3" stroke-width="1"/>`;
  return ps(X, Y, "ar") + ps(X + 2*L, Y, "ar") + ps(X + 3*L, Y, "ar") + ps(X, Y + L, "ab") + ps(X + 2*L, Y + L, "ab") + ps(X + 3*L, Y + L, "ab") + ps(X, Y, "iz") + [[X, Y],[X + L, Y],[X + 2*L, Y],[X + 3*L, Y],[X + L, Y - L],[X + L, Y + L]].map(([a, b], i)=> cara(i, a, b)).join("");
}
const DADO = [["pudu","saltar","Salta como pudú"],["pinguino","lado","Anda como pingüino"],["zorro","correr","Trota como zorro"],["puma","estirar","Estírate como puma"],["ranita","sentadilla","Salta como rana"],["monito","palmas","Trepa como monito"]];
const dadoAnimales = (bn)=> hoja(720, 470, molde(80, 4, 134, (i, x, y)=>{ const d = DADO[i], C = W(bn); return `<rect x="${x}" y="${y}" width="134" height="134" fill="${C(COLS[i])}" ${bor(2)}/>` + en(d[0], d[1], x + 16, y + 14, 102, bn) + `<rect x="${x + 8}" y="${y + 112}" width="118" height="16" rx="8" fill="#ffffff" ${bor(1.2)}/>` + tx(d[2], x + 67, y + 123.6, 10); }) + `<g>${tx("Cómo armarlo", 482, 330, 14, TIN, "start")}${["1. Recorta por el borde de afuera.","2. Dobla todas las líneas.","3. Pega las pestañas por dentro."].map((l, i)=> tx(l, 482, 352 + i*17, 10.5, TIN, "start")).join("")}</g>`);
function dadoFichas(bn){
  const C = W(bn), pt = {1:[[.5,.5]],2:[[.27,.27],[.73,.73]],3:[[.25,.25],[.5,.5],[.75,.75]],4:[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]],6:[[.27,.22],[.73,.22],[.27,.5],[.73,.5],[.27,.78],[.73,.78]]}, v = [1,2,6,5,3,4], L = 88;
  let s = molde(0, 40, L, (i, x, y)=> `<rect x="${x}" y="${y}" width="${L}" height="${L}" fill="${C(COLS[i])}" ${bor(2)}/>` + pt[v[i]].map(([a, b])=> `<circle cx="${x + a*L}" cy="${y + b*L}" r="9" fill="${bn ? TIN : "#ffffff"}" ${bor(1.6)}/>`).join(""));
  s += tx("Dado", 16, 26, 18, TIN, "start") + tx("Fichas: dobla la base para que queden de pie", 400, 26, 12.5, TIN, "start");
  Object.keys(AN).forEach((k, i)=>{ const x = 400 + (i % 3)*108, y = 40 + Math.floor(i/3)*222; s += corte(x, y, 100, 212) + `<rect x="${x + 5}" y="${y + 5}" width="90" height="146" rx="12" fill="${C(COLS[i])}" ${bor(1.8)}/>` + en(k, "saludo", x + 5, y + 34, 90, bn) + `<rect x="${x + 10}" y="${y + 130}" width="80" height="15" rx="7" fill="#ffffff" ${bor(1.2)}/>` + tx(AN[k].n, x + 50, y + 141, k === "monito" ? 8.4 : 10) + li(`M${x} ${y + 158}h100`, 1, "#9aa7b0") + tx("dobla aquí", x + 50, y + 188, 9, "#7b8791"); });
  return hoja(720, 486, s);
}
/* ===== Movimiento: un esqueleto con huesos, en tres dimensiones, para que cada ejercicio se vea bien hecho ===== */
/* x hacia la derecha, y hacia arriba desde el suelo, z hacia quien mira. El personaje mira hacia z y "gira" lo pone de tres cuartos. */
const RAD = Math.PI/180, sen = (g)=> Math.sin(g*RAD), cose = (g)=> Math.cos(g*RAD), TAU = 2*Math.PI, lim = (v, a, b)=> Math.max(a, Math.min(b, v)), suave = (v)=>{ v = lim(v, 0, 1); return v*v*(3 - 2*v); };
/* Valores: x y z cadera; rol y pit inclinación del tronco; cab cabeza; tor torsión; hom hombros arriba; gir cuánto gira; b brazos [elevación, hacia adelante, extensión]; f pies [x, z, altura, puntas] */
const BASE = {x:0, y:0, z:0, rol:0, pit:0, cab:0, tor:0, hom:0, gir:1, a0:16, g0:20, e0:.92, a1:16, g1:20, e1:.92, x0:-11, z0:0, h0:0, t0:0, x1:11, z1:0, h1:0, t1:0};
const Q = (o)=> Object.assign({}, BASE, o), amb = (a, g=20, e=.92)=>({a0:a, g0:g, e0:e, a1:a, g1:g, e1:e});
/* Curva que pasa por las posturas clave sin tirones ni pasarse de largo */
function claves(f, L){
  const n = L.length, r = {}; f = ((f % 1) + 1) % 1; let i = 0; while(i < n - 1 && L[i + 1][0] <= f) i++;
  const T = (k)=> L[((k % n) + n) % n][0] + Math.floor(k/n), V = (k, c)=> L[((k % n) + n) % n][1][c], h = T(i + 1) - T(i), s = (f - T(i))/h;
  for(const c in BASE){
    const d = (k)=> (V(k + 1, c) - V(k, c))/(T(k + 1) - T(k)), m = (k)=>{ const a = d(k - 1), b = d(k); return a*b <= 0 ? 0 : 2*a*b/(a + b); }, s2 = s*s, s3 = s2*s;
    r[c] = V(i, c)*(2*s3 - 3*s2 + 1) + m(i)*h*(s3 - 2*s2 + s) + V(i + 1, c)*(3*s2 - 2*s3) + m(i + 1)*h*(s3 - s2);
  }
  return r;
}
const arco = (f, a, b)=>{ const s = (f - a)/(b - a); return s <= 0 || s >= 1 ? 0 : 4*s*(1 - s); };   // vuelo de un salto
const DUR = {saltar:1.25, correr:.7, sentadilla:2.8, equilibrio:8, estirar:5.6, cuerda:.8, lanzar:3.4, pelota:2.8, rodilla:1.2, palmas:1.3, puntas:3, circulos:1.5, estrella:1.4, lado:2.6, silla:3.8, tocar:4.6, respirar:6, saludo:1.1, pinguino:1.3, rana:1.7, trepar:1.3,
  boxeo:1.1, twist:1.1, talones:.7, cruzado:1.5, remo:2.2, nadar:2.2, esqui:1.9, estocada:2.7, hombros:2.6, cuello:5, volar:4.4, patada:2, aro:3.4, tenis:2.4, arquero:3, arbol:8, guerrero:8, tijera:1, robot:4, guitarra:1.2};
const GIRO = {saltar:24, correr:58, sentadilla:56, lanzar:62, pelota:62, silla:58, tocar:66, rana:26, boxeo:60, talones:62, remo:62, nadar:62, esqui:60, estocada:60, rodilla:60, patada:62, aro:52, tenis:60, tijera:62};
/* Recorrido de un solo valor, sin volver atrás al empezar de nuevo */
function pista(f, L){ let i = 0; const n = L.length; while(i < n - 2 && L[i + 1][0] <= f) i++; const d = (k)=> k < 0 || k > n - 2 ? 0 : (L[k + 1][1] - L[k][1])/(L[k + 1][0] - L[k][0]), m = (k)=>{ const a = d(k - 1), b = d(k); return a*b <= 0 ? 0 : 2*a*b/(a + b); }, h = L[i + 1][0] - L[i][0], s = lim((f - L[i][0])/h, 0, 1), s2 = s*s, s3 = s2*s; return L[i][1]*(2*s3 - 3*s2 + 1) + m(i)*h*(s3 - 2*s2 + s) + L[i + 1][1]*(3*s2 - 2*s3) + m(i + 1)*h*(s3 - s2); }
const MOVE = {
  saltar(f){ const p = claves(f, [[0, Q(Object.assign(amb(-38, 82), {y:-17, z:-6, pit:22}))],[.17, Q(Object.assign(amb(70, 82), {y:1, t0:.8, t1:.8, h0:5, h1:5}))],[.36, Q(Object.assign(amb(158, 50, .96), {y:2, t0:1, t1:1, h0:7, h1:7}))],[.58, Q(Object.assign(amb(80, 60), {y:-1, h0:3, h1:3, t0:.4, t1:.4}))],[.74, Q(Object.assign(amb(10, 70), {y:-17, z:-6, pit:20}))]]), v = 27*arco(f, .16, .6); p.y += v; p.h0 += v; p.h1 += v; return p; },
  correr(f){ const o = Math.sin(TAU*f), A = Math.max(0, o), B = Math.max(0, -o); return Q({y:-3 + 6*Math.abs(o), pit:9, cab:-4, a0:16 - 56*o, g0:88, e0:.72, a1:16 + 56*o, g1:88, e1:.72, x0:-7, x1:7, z0:-4 + 15*A, z1:-4 + 15*B, h0:28*A, h1:28*B, t0:.35*A, t1:.35*B}); },
  sentadilla(f){ const a = Q(Object.assign(amb(14, 70), {x0:-15, x1:15})), b = Q(Object.assign(amb(88, 80, .98), {x0:-15, x1:15, y:-25, z:-17, pit:32, cab:-14})); return claves(f, [[0, a],[.08, a],[.45, b],[.6, b],[.95, a]]); },
  equilibrio(f){ const w = 2.5*Math.sin(TAU*f*5), D = Object.assign(amb(88, 5, 1), {x:9, rol:w, x1:9, x0:-3, z0:13, h0:26, a0:88 - w*3, a1:88 + w*3}), I = Object.assign(amb(88, 5, 1), {x:-9, rol:w, x0:-9, x1:3, z1:13, h1:26, a0:88 - w*3, a1:88 + w*3}), m = Object.assign(amb(60, 5, 1), {x0:-9, x1:9}); return claves(f, [[0, Q(m)],[.08, Q(D)],[.42, Q(D)],[.5, Q(m)],[.58, Q(I)],[.92, Q(I)]]); },
  estirar(f){ const c = {x0:-17, x1:17}, m = Q(Object.assign({}, c, amb(30, 20, .85))), D = Q(Object.assign({}, c, {x:-5, rol:23, cab:-4, a0:176, g0:0, e0:1, a1:34, g1:0, e1:.7})), I = Q(Object.assign({}, c, {x:5, rol:-23, cab:4, a1:176, g1:0, e1:1, a0:34, g0:0, e0:.7})); return claves(f, [[0, m],[.18, D],[.4, D],[.5, m],[.68, I],[.9, I]]); },
  cuerda(f){ const v = 15*arco(f, .27, .73), ab = arco(f, .27, .73) > 0, y = ab ? 0 : -5*arco(f < .5 ? f + 1 : f, .73, 1.27), w = TAU*f; return Object.assign(Q({y:y + v, h0:v + (ab ? 4*Math.min(1, v/5) : 0), h1:v + (ab ? 4*Math.min(1, v/5) : 0), t0:Math.min(1, v/7), t1:Math.min(1, v/7), x0:-8, x1:8, a0:52 + 5*Math.cos(w), a1:52 + 5*Math.cos(w), g0:22 + 8*Math.sin(w), g1:22 + 8*Math.sin(w), e0:.86, e1:.86}), {cuerda:f}); },
  lanzar(f){ const c = {x0:-9, x1:9, g0:88, g1:80}, r = Q(Object.assign({}, c, {a1:60, e1:.7, z0:-10, z1:8, y:-1})), at = Q(Object.assign({}, c, {a1:92, e1:1, z0:-12, z1:15, h1:13, z:-13, y:-4, pit:-15})), pl = Q(Object.assign({}, c, {a1:70, e1:.9, z0:-14, z1:27, z:2, y:-6, pit:0})), su = Q(Object.assign({}, c, {a1:22, e1:.75, z0:-14, t0:.5, h0:3, z1:27, z:11, y:-5, pit:16})), fi = Q(Object.assign({}, c, {a1:-28, e1:.85, z0:-14, t0:1, h0:8, z1:27, z:15, y:-9, pit:32, cab:-14})), re = Q(Object.assign({}, c, {a1:78, e1:.98, z0:-10, z1:14, z:3, y:-5, pit:8}));
    const p = claves(f, [[0, r],[.07, r],[.25, at],[.35, pl],[.42, su],[.5, fi],[.58, fi],[.76, re],[.86, re],[.95, r]]); p.a0 = pista(f, [[0, 60],[.06, 60],[.24, -112],[.32, -128],[.42, -205],[.49, -300],[.56, -330],[.76, -282],[.86, -282],[1, -300]]); p.e0 = pista(f, [[0, .7],[.06, .7],[.16, .97],[.32, .8],[.42, 1],[.56, .97],[.76, .98],[.86, .98],[1, .7]]); return Object.assign(p, {bola:"mano"}); },
  pelota(f){ const c = {x0:-8, x1:8, z1:8}, r = Q(Object.assign({}, c, {z0:-8, a0:16, g0:80, a1:16, g1:80})), at = Q(Object.assign({}, c, {z:0, y:-5, pit:10, z0:-34, h0:20, t0:.9, a0:62, g0:84, a1:-50, g1:84, e1:.9})), go = Q(Object.assign({}, c, {z:4, y:-3, pit:-2, z0:24, h0:3, a0:-10, g0:84, a1:20, g1:84})), fi = Q(Object.assign({}, c, {z:2, y:-1, pit:-13, z0:46, h0:30, a0:-52, g0:84, a1:74, g1:84, t1:.3})); return Object.assign(claves(f, [[0, r],[.07, r],[.27, at],[.38, go],[.47, fi],[.53, fi],[.7, r]]), {bola:"pie"}); },
  rodilla(f){ const o = Math.sin(TAU*f), A = suave(o*1.35), B = suave(-o*1.35); return Q({y:-1 + 3*Math.max(A, B), pit:-3*(A + B), a0:14 + 84*B - 46*A, a1:14 + 84*A - 46*B, g0:88, g1:88, e0:.76, e1:.76, x0:-7, x1:7, h0:41*A, h1:41*B, z0:21*A, z1:21*B, t0:.3*A, t1:.3*B}); },
  palmas(f){ const c = {x0:-15, x1:15}, a = Q(Object.assign({}, c, amb(42, 5, .95), {y:-5})), b = Q(Object.assign({}, c, amb(187, 0, .99), {y:1})); return Object.assign(claves(f, [[0, a],[.5, b],[.56, b]]), {palma:f}); },
  puntas(f){ const a = Q({x0:-10, x1:10}), b = Q(Object.assign(amb(96, 5, 1), {x0:-10, x1:10, y:10, h0:10, h1:10, t0:1, t1:1})); return claves(f, [[0, a],[.12, a],[.4, b],[.68, b],[.94, a]]); },
  circulos(f){ const w = TAU*f, s = 27*Math.sin(w), g = 30*Math.cos(w); return Object.assign(Q({x0:-13, x1:13, a0:92 + s, a1:92 + s, g0:8 + g, g1:8 + g, e0:.99, e1:.99}), {giro:f}); },
  estrella(f){ const c = {x0:-9, x1:9}, p = claves(f, [[0, Q(Object.assign({}, c, amb(12, 30, .85), {y:-17}))],[.17, Q(Object.assign({}, c, amb(50, 5), {y:1, h0:4, h1:4, t0:.8, t1:.8}))],[.38, Q(Object.assign(amb(132, 0, 1), {x0:-35, x1:35, y:5, h0:16, h1:16}))],[.6, Q(Object.assign({}, c, amb(50, 5), {y:0, h0:2, h1:2, t0:.4, t1:.4}))],[.74, Q(Object.assign({}, c, amb(12, 30, .85), {y:-15}))]]), v = 27*arco(f, .16, .61); p.y += v; p.h0 += v; p.h1 += v; return p; },
  lado(f){ const j = (x)=> Q(Object.assign(amb(18, 10), {x, x0:x - 9, x1:x + 9})), ab = (x, s)=> Q(Object.assign(amb(80, 5, 1), {x:x, y:-7, x0:x - 23, x1:x + 23, rol:3*s})), m = 24; const D = j(m), I = j(-m), A = ab(0, 1), B = ab(0, -1), s1 = Q(Object.assign({}, claves(.5, [[0, I],[1 - 1e-9, A]]))); s1.x0 = I.x0; s1.h1 = 9; s1.x1 = (I.x1 + A.x1)/2; A.x0 = I.x0; A.x1 = D.x1; const s2 = Object.assign({}, D, {x:14, x0:(I.x0 + D.x0)/2, h0:9, y:-3, a0:48, a1:48}); B.x0 = I.x0; B.x1 = D.x1; const s3 = Object.assign({}, D, {x:14, x0:(I.x0 + D.x0)/2, h0:9, y:-3, a0:48, a1:48}), s4 = Object.assign({}, I, {x:-14, x1:(I.x1 + D.x1)/2, h1:9, y:-3, a0:48, a1:48}), s0 = Object.assign({}, s4);
    return claves(f, [[0, I],[.05, I],[.13, s0],[.22, A],[.31, s2],[.42, D],[.55, D],[.63, s3],[.72, B],[.81, s4],[.92, I]]); },
  silla(f){ const c = {x0:-10, x1:10, z0:9, z1:9}, S = Q(Object.assign({}, c, amb(44, 84, .82), {y:-21, z:-16})), i = Q(Object.assign({}, c, amb(66, 84, .95), {y:-17, z:-6, pit:36, cab:-10})), P = Q(Object.assign({}, c, amb(14, 60), {z:6})); return Object.assign(claves(f, [[0, S],[.12, S],[.24, i],[.42, P],[.6, P],[.78, i],[.9, S]]), {silla:1}); },
  tocar(f){ const c = {x0:-13, x1:13}, a = Q(Object.assign({}, c, amb(16, 60))), u = Q(Object.assign({}, c, amb(172, 70, .97), {y:2})), m = Q(Object.assign({}, c, amb(118, 88, .97), {pit:52, z:-9})), d = Q(Object.assign({}, c, amb(92, 90, .94), {pit:104, z:-20, y:-2, cab:-34})); return claves(f, [[0, a],[.2, u],[.3, u],[.44, m],[.56, d],[.74, d],[.86, m]]); },
  respirar(f){ const a = Q(amb(15, 15)), b = Q(Object.assign(amb(172, 5, .97), {y:3, cab:0})); return claves(f, [[0, a],[.04, a],[.44, b],[.54, b],[.97, a]]); },
  saludo(f){ return Q({a1:132 + 17*Math.sin(TAU*f), g1:6, e1:.9, a0:16, rol:-2, cab:3*Math.sin(TAU*f), y:-1 + Math.cos(TAU*f*2)}); },
  /* Más ejercicios */
  boxeo(f){ const o = Math.sin(TAU*f), A = suave(o*1.25), B = suave(-o*1.25); return Q({y:-8 + 2*Math.cos(2*TAU*f), z:2 + 4*(A + B), pit:7, tor:24*A - 24*B, a0:112 - 22*A, a1:112 - 22*B, g0:84, g1:84, e0:.46 + .54*A, e1:.46 + .54*B, x0:-9, x1:9, z0:-15, z1:13, t0:.4*A, h0:2.5*A}); },
  twist(f){ const o = Math.sin(TAU*f); return Q({x:7*o, y:-9 + 2.5*Math.cos(2*TAU*f), tor:30*o, rol:-5*o, cab:4*o, a0:56, a1:56, g0:62, g1:62, e0:.72, e1:.72, x0:-12, x1:12}); },
  talones(f){ const o = Math.sin(TAU*f), A = Math.max(0, o), B = Math.max(0, -o); return Q({y:-2 + 5*Math.abs(o), pit:8, cab:-4, a0:14 - 50*o, a1:14 + 50*o, g0:88, g1:88, e0:.74, e1:.74, x0:-7, x1:7, z0:-31*A, z1:-31*B, h0:31*A, h1:31*B, t0:A, t1:B}); },
  cruzado(f){ const o = Math.sin(TAU*f), A = suave(o*1.3), B = suave(-o*1.3); return Q({y:-1, x:5*(A - B), pit:12*(A + B), rol:-13*A + 13*B, tor:-24*A + 24*B, a0:140 - 20*B, a1:140 - 20*A, g0:28, g1:28, e0:.52, e1:.52, x0:-9 + 3*A, x1:9 - 3*B, h0:35*A, h1:35*B, z0:15*A, z1:15*B, t0:.3*A, t1:.3*B}); },
  remo(f){ const c = {x0:-13, x1:13}, a = Q(Object.assign({}, c, amb(84, 86, 1), {y:-14, z:-9, pit:32, cab:-8})), b = Q(Object.assign({}, c, amb(58, 86, .5), {y:-6, z:-3, pit:-9, cab:3})); return claves(f, [[0, a],[.08, a],[.45, b],[.55, b]]); },
  nadar(f){ const w = 360*f; return Q({y:-9, z:-6, pit:30, cab:-10, tor:16*Math.cos(TAU*f), a0:90 - w, a1:270 - w, g0:80, g1:80, e0:.97, e1:.97, x0:-12, x1:12, z0:-3, z1:3}); },
  esqui(f){ const c = {x0:-8, x1:8, z0:2, z1:2}, a = Q(Object.assign({}, c, amb(84, 80, .8), {y:-5, pit:12, x:-3})), b = Q(Object.assign({}, c, amb(-52, 86, .95), {y:-21, z:-9, pit:36, cab:-12, x:3})); return claves(f, [[0, a],[.06, a],[.42, b],[.56, b]]); },
  estocada(f){ const m = amb(34, 8, .72), P = Q(Object.assign({}, m, {gir:0})), S = Q(Object.assign({}, m, {z:5, y:-5, z1:16, h1:10, t0:.3})), A = Q(Object.assign({}, m, {z:12, y:-26, z1:34, h0:6, t0:1, z0:-8})); return claves(f, [[0, P],[.06, P],[.26, S],[.44, A],[.66, A],[.82, S],[.96, P]]); },   // una vez con cada pierna
  hombros(f){ const a = Q(Object.assign(amb(14, 15), {hom:-3, y:-1})), b = Q(Object.assign(amb(20, 15), {hom:15})); return claves(f, [[0, a],[.1, a],[.42, b],[.6, b]]); },
  cuello(f){ const m = amb(32, 5, .74), c = Q(m), D = Q(Object.assign({}, m, {cab:25})), I = Q(Object.assign({}, m, {cab:-25})); return claves(f, [[0, c],[.18, D],[.36, D],[.5, c],[.68, I],[.86, I]]); },
  volar(f){ const w = Math.sin(TAU*f*2), i = Math.sin(TAU*f); return Q({y:-4 - 3*w, rol:11*i, cab:-3*i, x:4*i, a0:90 + 27*w, a1:90 + 27*w, g0:4, g1:4, e0:1, e1:1, x0:-12, x1:12, h0:0, h1:0}); },
  patada(f){ const o = Math.sin(TAU*f), A = suave(o*1.25), B = suave(-o*1.25); return Q({y:-1, z:-3*(A + B), pit:-10*(A + B), cab:4*(A + B), a0:10 + 62*B - 45*A, a1:10 + 62*A - 45*B, g0:88, g1:88, e0:.95, e1:.95, x0:-7, x1:7, z0:44*A, z1:44*B, h0:29*A, h1:29*B}); },
  aro(f){ const c = {x0:-9, x1:9, z0:-4, z1:6}, r = Q(Object.assign({}, c, amb(60, 80, .7), {y:-2})), b = Q(Object.assign({}, c, amb(52, 80, .62), {y:-21, z:-9, pit:22, cab:-8})), k = Q(Object.assign({}, c, amb(122, 80, .72), {y:0, pit:0, t0:.5, t1:.5, h0:3, h1:3})), l = Q(Object.assign({}, c, amb(152, 80, 1), {y:2, t0:1, t1:1, h0:6, h1:6, cab:-8})), q = Q(Object.assign({}, c, amb(138, 80, .98), {y:-7, pit:6})), re = Q(Object.assign({}, c, amb(74, 80, .96), {y:-6, pit:8})), p = claves(f, [[0, r],[.06, r],[.2, b],[.3, k],[.37, l],[.52, q],[.6, q],[.76, re],[.86, re],[.96, r]]), v = 15*arco(f, .27, .49); p.y += v; p.h0 += v; p.h1 += v; return Object.assign(p, {bola:"aro"}); },
  tenis(f){ const c = {x0:-10, x1:10, g0:84, g1:78, z0:-12, z1:12}, r = Q(Object.assign({}, c, {y:-7, pit:10, a0:58, e0:.72, a1:52, e1:.66})), at = Q(Object.assign({}, c, {y:-9, z:-8, pit:-4, a0:-68, e0:.97, a1:74, e1:.95})), go = Q(Object.assign({}, c, {y:-7, z:5, pit:8, a0:70, e0:1, a1:30, e1:.8})), fi = Q(Object.assign({}, c, {y:-3, z:8, pit:10, a0:140, e0:.85, a1:-20, e1:.8, t0:.8, h0:5})); return Object.assign(claves(f, [[0, r],[.1, r],[.32, at],[.36, at],[.47, go],[.57, fi],[.66, fi],[.86, r]]), {bola:"raqueta", raqueta:1}); },
  arquero(f){ const r = Q(Object.assign(amb(66, 40, .85), {y:-13, x0:-16, x1:16, pit:4})), l = (s)=>{ const o = Q(Object.assign(amb(s > 0 ? 150 : 168, 8, 1), {x:20*s, y:14, rol:26*s, x0:-16 + 18*s, x1:16 + 18*s, t0:1, t1:1})); o.a0 = s > 0 ? 176 : 146; o.a1 = s > 0 ? 146 : 176; o.h0 = s > 0 ? 24 : 12; o.h1 = s > 0 ? 12 : 24; return o; }, c = (s)=> Q(Object.assign(amb(90, 20, .95), {x:12*s, y:-10, rol:8*s, x0:-16 + 14*s, x1:16 + 14*s})), v = (s)=> Q(Object.assign(amb(76, 30, .9), {x:5*s, y:-4, x0:-16 + 7*s, x1:16 + 7*s, h0:7, h1:7, t0:.6, t1:.6}));
    return claves(f, [[0, r],[.07, r],[.2, l(1)],[.31, c(1)],[.38, c(1)],[.44, v(1)],[.5, r],[.57, r],[.7, l(-1)],[.81, c(-1)],[.88, c(-1)],[.94, v(-1)]]); },
  arbol(f){ const w = 1.6*Math.sin(TAU*f*4), m = Q(Object.assign(amb(60, 5, 1), {x0:-9, x1:9})), D = Q(Object.assign(amb(187, 0, .99), {x:8, rol:w, x1:9, x0:1, z0:8, h0:20})), I = Q(Object.assign(amb(187, 0, .99), {x:-8, rol:w, x0:-9, x1:-1, z1:8, h1:20})); return claves(f, [[0, m],[.12, D],[.4, D],[.5, m],[.62, I],[.9, I]]); },
  guerrero(f){ const c = Object.assign(amb(90, 0, 1), {x0:-29, x1:29}), m = Q(Object.assign({}, c, {y:-7})), D = Q(Object.assign({}, c, {x:11, y:-20, cab:4})), I = Q(Object.assign({}, c, {x:-11, y:-20, cab:-4})); return claves(f, [[0, m],[.14, D],[.4, D],[.5, m],[.64, I],[.9, I]]); },
  tijera(f){ const c = Math.cos(TAU*f), v = Math.abs(Math.sin(TAU*f)), h = 15*v; return Q({y:-12 + 26*v, pit:5, z0:24*c, z1:-24*c, h0:h, h1:h, t0:.7*v, t1:.7*v, x0:-7, x1:7, a0:14 - 58*c, a1:14 + 58*c, g0:88, g1:88, e0:.76, e1:.76}); },
  robot(f){ const c = {x0:-12, x1:12}, U = {a0:118, g0:20, e0:.62, a1:58, g1:20, e1:.62}, V = {a0:58, g0:20, e0:.62, a1:118, g1:20, e1:.62}, k = [Object.assign({}, U, {cab:12, x:4, y:-3}), Object.assign({}, V, {cab:-12, x:-4, y:-3}), Object.assign({}, amb(84, 80, .62), {cab:0, y:-10, tor:18}), Object.assign({}, amb(84, 80, .62), {cab:0, y:-10, tor:-18})].map(o=> Q(Object.assign({}, c, o))), L = []; k.forEach((o, i)=> L.push([i*.25, o], [i*.25 + .16, o])); return claves(f, L); },
  guitarra(f){ const o = Math.sin(TAU*f), d = Math.cos(TAU*f); return Q({x:4*d, y:-7 + 2.5*o, rol:-7 + 4*d, cab:9*d, a1:74, g1:34, e1:.93, a0:44 + 15*o, g0:66, e0:.78, x0:-16, x1:16, h1:5*Math.max(0, o), t1:.6*Math.max(0, o)}); },
  /* Animales */
  pinguino(f){ const o = Math.sin(TAU*f), A = Math.max(0, o), B = Math.max(0, -o); return Q({x:9*o, rol:9*o, cab:-6*o, a0:42 + 8*o, a1:42 - 8*o, g0:0, g1:0, x0:-9, x1:9, h0:11*A, h1:11*B, z0:3*A, z1:3*B, y:-1}); },
  rana(f){ const c = {x0:-19, x1:19}, g = Q(Object.assign({}, c, amb(22, 86, .98), {y:-25, z:-6, pit:24, cab:-8})), p = claves(f, [[0, g],[.22, g],[.36, Q(Object.assign({}, c, amb(80, 60), {y:1, h0:5, h1:5, t0:.8, t1:.8}))],[.52, Q(Object.assign({}, c, amb(140, 30, .97), {y:3, h0:9, h1:9, t0:1, t1:1}))],[.68, Q(Object.assign({}, c, amb(80, 60), {y:-3}))],[.82, g]]), v = 24*arco(f, .35, .69); p.y += v; p.h0 += v; p.h1 += v; return p; },
  trepar(f){ const o = Math.sin(TAU*f), A = suave((1 + o)/2), B = 1 - A; return Q({y:-3 + 3*Math.abs(o), rol:-4*o, cab:3*o, a0:112 + 66*A, a1:112 + 66*B, g0:30, g1:30, e0:.62 + .36*A, e1:.62 + .36*B, x0:-13, x1:13, h0:22*suave(-o*1.3), h1:22*suave(o*1.3), z0:10*suave(-o*1.3), z1:10*suave(o*1.3)}); }
};
const ALT_A = {cadera:60, tronco:42, hombro:18, cuello:32, pierna:26.6, brazo:24};
/* Del movimiento a los huesos: devuelve cada articulación en el espacio */
/* Persona: piernas largas, cabeza chica. m agranda pasos, saltos y flexiones en la misma medida que las piernas */
/* La carrera de una persona lleva zancada: el pie va adelante, apoya, empuja atrás y vuelve por el aire */
const MOVE_P = {correr(f){ const pie = (u)=>{ const c = Math.cos(TAU*u), s = Math.sin(TAU*u); return {z:3 + 25*c, h:27*Math.pow(Math.max(0, -Math.sin(TAU*u + .55)), 1.15) + (s > 0 ? 0 : 3), t:Math.max(0, -c)*.9}; }, A = pie(f), B = pie(f + .5), c = Math.cos(TAU*f), v = 5*c*c; return Q({y:-6 + v, pit:13, cab:-8, tor:-9*c, a0:4 - 58*c, g0:88, e0:.7, a1:4 + 58*c, g1:88, e1:.7, x0:-5, x1:5, z0:A.z, z1:B.z, h0:A.h + v*.6, h1:B.h + v*.6, t0:A.t, t1:B.t}); },
  botar(f){ const c = Math.cos(TAU*f); return Object.assign(Q({y:-12 + 1.5*c, z:-2, pit:14, cab:-9, x0:-10, x1:10, z0:-13, z1:13, a0:50 + 9*c, g0:84, e0:.86 - .06*c, a1:44, g1:60, e1:.66}), {bola:"bote"}); },
  rueda(f){ return Object.assign(Q(Object.assign(amb(152, 0, 1), {x0:-33, x1:33, y:-4, t0:.6, t1:.6})), {rueda:f}); }};
DUR.botar = .8; DUR.rueda = 2.6; GIRO.botar = 60;
/* Cuadro que ocupa la persona, para mostrarla grande: une los momentos pedidos */
function cajaP(po, T){ const G = GIRO[po] || 0, cg = cose(G), sg = sen(G); let a = 1e9, b = -1e9, c = 1e9; T.forEach(t=>{ const H = huesos(po, t, ALT_P), g = G*H.p.gir, k = cose(g), z = sen(g); [H.cab, ...H.brazo.flat(), ...H.pierna.flat()].forEach((q, i)=>{ const x = 100 + q[0]*k + q[2]*z, y = 186 - q[1] + (q[2]*k - q[0]*z)*.16, m = i ? 9 : 21; a = Math.min(a, x - m); b = Math.max(b, x + m); c = Math.min(c, y - m); }); });
  if(po === "rueda"){ a = 8; b = 192; c = 8; } if(/^(lanzar|pelota|aro|tenis|botar)$/.test(po)){ a -= po === "botar" ? 0 : 14; b += 20; c -= po === "aro" ? 18 : 4; } if(po === "tenis"){ a -= 16; c -= 26; } if(po === "palmas") c -= 14; if(po === "cuerda"){ a -= 4; b += 4; } const w = b - a, h = 197 - c, L = Math.max(w, h); return [a - (L - w)/2, 197 - L, L, L].map(v=> Math.round(v*10)/10); }
const ALT_P = {cadera:71, tronco:42, hombro:16.5, cuello:20, pierna:31.8, brazo:24.5, m:1.18, cad:7.5};
function huesos(po, t, ALT=ALT_A){ const M = ALT.m || 1;
  const f = (t/(DUR[po] || 1.4)) % 1, p = (M !== 1 && MOVE_P[po] || MOVE[po] || MOVE.saludo)(f); if(M !== 1) ["y","z","h0","h1","z0","z1"].forEach(c=> p[c] *= M);
  const rota = (v)=>{ let [x, y, z] = v; [x, z] = [x*cose(p.tor) + z*sen(p.tor), z*cose(p.tor) - x*sen(p.tor)]; const y1 = y*cose(p.pit) - z*sen(p.pit), z1 = y*sen(p.pit) + z*cose(p.pit); return [x*cose(p.rol) + y1*sen(p.rol), y1*cose(p.rol) - x*sen(p.rol), z1]; };
  const pel = [p.x, ALT.cadera + p.y, p.z], mas = (a, b)=> a.map((q, i)=> q + b[i]), R = {f, p, pel, cue:mas(pel, rota([0, ALT.tronco, 0])), brazo:[], pierna:[], est:1};
  R.cab = mas(R.cue, rota([0, ALT.cuello, 0]));
  /* dos huesos entre a y b, doblando hacia "polo" */
  const codo = (a, b, l, polo)=>{ const d = b.map((q, i)=> q - a[i]), D = Math.hypot(...d) || .001, u = d.map(q=> q/D), h = Math.sqrt(Math.max(0, l*l - D*D/4)), e = polo.reduce((s, q, i)=> s + q*u[i], 0), n = polo.map((q, i)=> q - e*u[i]), N = Math.hypot(...n) || 1; return a.map((q, i)=> q + d[i]/2 + n[i]/N*h); };
  [0, 1].forEach(i=>{
    const s = i ? 1 : -1, a = p["a" + i], g = p["g" + i], hm = mas(pel, rota([s*ALT.hombro, ALT.tronco - 5 + p.hom, 0])), dir = [s*sen(a)*cose(g), -cose(a), sen(a)*sen(g)], l = ALT.brazo*(1 + (M === 1 ? .72 : .1)*suave((-cose(a) + .1)/1.1)*(1 - .65*suave((p.pit - 15)/50)));   // hacia arriba el brazo rodea la cabeza
    const L = 2*l*p["e" + i], mano = mas(hm, rota(dir.map(q=> q*L))); R.brazo.push([hm, codo(hm, mano, l, rota((GIRO[po] || 0) >= 45 && p.pit < 200 && g > 45 ? [s*.3, -sen(a), -cose(a)] : [s, -.35 - .5*sen(Math.abs(g)), -.55*sen(Math.abs(g))])), mano]);
    const cd = mas(pel, [s*(ALT.cad || 9)*cose(p.rol*.5), -s*(ALT.cad || 9)*sen(p.rol*.5), 0]), pie = [p["x" + i], 10 + Math.max(0, p["h" + i]), p["z" + i]], D = Math.hypot(...pie.map((q, k)=> q - cd[k])), lp = Math.max(ALT.pierna, D/2 + .01); R.est = Math.max(R.est, lp/ALT.pierna);
    R.pierna.push([cd, codo(cd, pie, lp, [s*.34, 0, 1]), pie]);
  });
  return R;
}
const CARAS = {};
/* ---- Deportistas: personas de proporciones reales, sin contorno, con la misma animación que los personajes ---- */
const PER = {
  per0:{piel:"#e3a57c", pelo:"#2b2023", corte:"corto", polera:"#1f7fd1", short:"#16324f", zapa:"#ff6b35"},
  per1:{piel:"#c98a5e", pelo:"#33201a", corte:"cola", polera:"#e8455a", short:"#26324a", zapa:"#ffb703"},
  per2:{piel:"#8d5a3b", pelo:"#1b1516", corte:"rapado", polera:"#12a37f", short:"#1e2b38", zapa:"#ffd23f"},
  per3:{piel:"#f0bd97", pelo:"#7a4326", corte:"tomate", polera:"#7b4fd6", short:"#232c4d", zapa:"#ff8fab"},
  per4:{piel:"#d79a70", pelo:"#3a2519", corte:"ondas", polera:"#f08a1d", short:"#1c3b57", zapa:"#4cc3ff"},
  per5:{piel:"#a86b45", pelo:"#221718", corte:"trenza", polera:"#0f9bb5", short:"#3a2150", zapa:"#ff6b6b"}
};
const tinte = (h, u, a=0)=> "#" + [1, 3, 5].map(i=> Math.round(parseInt(h.slice(i, i + 2), 16)*(1 - u) + a*u).toString(16).padStart(2, "0")).join("");
/* Hueso con volumen: dos círculos de distinto radio unidos por sus tangentes */
const capsula = (A, B, ra, rb, f)=>{ const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy), q = (v)=> v.toFixed(1); if(d < Math.abs(ra - rb) + .5) return `<circle cx="${q(ra > rb ? A[0] : B[0])}" cy="${q(ra > rb ? A[1] : B[1])}" r="${Math.max(ra, rb)}" fill="${f}"/>`;
  const an = Math.atan2(dy, dx), g = Math.acos((ra - rb)/d), p = (P, r, z)=> q(P[0] + r*Math.cos(z)) + " " + q(P[1] + r*Math.sin(z)); return `<path d="M${p(A, ra, an + g)}A${ra} ${ra} 0 1 1 ${p(A, ra, an - g)}L${p(B, rb, an - g)}A${rb} ${rb} 0 ${rb > ra ? 1 : 0} 1 ${p(B, rb, an + g)}Z" fill="${f}"/>`; };
/* g: hacia dónde mira (-1 a 1) */
function cabezaP(a, g, t){ const s = tinte(a.piel, .16), pe = a.pelo, br = tinte(pe, .14, 255), v = g*3.4, o = g < 0 ? 1 : -1, mece = 5*Math.sin(t*5.2); let atras = "", s1 = "";
  if(a.corte === "cola") atras = `<g transform="rotate(${mece.toFixed(1)} ${o*8} -6)"><path d="M${o*6}-9Q${o*19}-11 ${o*20} 3Q${o*20} 12 ${o*15} 17Q${o*15} 7 ${o*7}-1Z" fill="${pe}"/></g>`;
  if(a.corte === "tomate") atras = `<circle cx="${o*6}" cy="-13.5" r="5.6" fill="${pe}"/>`;
  if(a.corte === "trenza") atras = `<g transform="rotate(${mece.toFixed(1)} ${o*7} 0)">${[[8, 1, 4.3],[9.6, 7.5, 4],[10, 13.6, 3.5],[9.6, 19, 2.8]].map(q=> `<circle cx="${o*q[0]}" cy="${q[1]}" r="${q[2]}" fill="${pe}"/>`).join("")}</g>`;
  if(a.corte === "ondas") atras = `<path d="M-11.5-3Q-14 9-9 12H9Q14 9 11.5-3Z" fill="${pe}"/>`;
  s1 = `<ellipse cx="${(o*9.4 + v*.3).toFixed(1)}" cy="1.6" rx="2.2" ry="3" fill="${s}"/>${Math.abs(g) < .35 ? `<ellipse cx="${(-o*9.4).toFixed(1)}" cy="1.6" rx="2.2" ry="3" fill="${s}"/>` : ""}<path d="M-9.6-4Q-10 5-6.4 9.2Q-3 12.6 0 12.6Q3 12.6 6.4 9.2Q10 5 9.6-4Q9-12 0-12Q-9-12-9.6-4Z" fill="${a.piel}"/>`;
  const ojo = (x)=> `<ellipse cx="${(x + v).toFixed(1)}" cy="1" rx="1.15" ry="1.5" fill="#23191a"/><path d="M${(x + v - 2.1).toFixed(1)}-2.4q2.1-1.3 4.2 0" stroke="${pe}" stroke-width="1" fill="none" stroke-linecap="round"/>`;
  s1 += ojo(-3.7) + ojo(3.7) + `<path d="M${(v*1.25).toFixed(1)} 1.6q${g < 0 ? -1.3 : 1.3} 2.5-.2 3" stroke="${s}" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M${(v - 2.7).toFixed(1)} 7.2q2.7 2.3 5.4 0" stroke="#8c3b34" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  const x = (n)=> (n + v*.45).toFixed(1), casco = {corto:`M-10.4 1Q-12.6-13.6 0-14.6Q12.6-13.6 10.4 1Q9.6-3.4 8-5.6Q${x(2)}-4.6 ${x(-4)}-7.6Q-8.6-5-10.4 1Z`, rapado:`M-9.9-1Q-11-12.8 0-13.2Q11-12.8 9.9-1Q9-5 7-7Q0-9-7-7Q-9-5-9.9-1Z`, cola:`M-10.4 1.5Q-12-13.4 0-14Q12-13.4 10.4 1.5Q9.4-4.4 ${x(2)}-7.8Q-7.4-5.6-10.4 1.5Z`, tomate:`M-10.3 1Q-11.8-13.2 0-13.8Q11.8-13.2 10.3 1Q9-5.4 0-8.2Q-9-5.4-10.3 1Z`, trenza:`M-10.4 1.5Q-12-13.4 0-14Q12-13.4 10.4 1.5Q9-5 ${x(-1)}-8.4Q-9-5-10.4 1.5Z`, ondas:`M-11.6 5Q-14-14 0-14.8Q14-14 11.6 5Q10.8-3 ${x(3)}-7.4Q-8.6-4-11.6 5Z`}[a.corte];
  return atras + s1 + `<path d="${casco}" fill="${pe}"/><path d="M-5.6-11.2Q-1-13.4 4-12.2" stroke="${br}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/>${/cola|tomate|trenza/.test(a.corte) ? "" : ""}`; }
function figuraViva(k, po, t){
  const per = PER[k], AL = per ? ALT_P : ALT_A, huesos_ = (q, u)=> huesos(q, u, AL), ALT = AL;
  const a = per || AN[k], C = (c)=> c, H = huesos_(po, t), p = H.p, G = (GIRO[po] || 0)*p.gir, zurdo = po === "estocada" && Math.floor(t/DUR[po]) % 2, cg = cose(G), sg = sen(G), n1 = (v)=> v.toFixed(1), piso = 186;
  const v3 = ([x, y, z])=>[100 + x*cg + z*sg, piso - y + (z*cg - x*sg)*.16, z*cg - x*sg];   // a la pantalla
  const tubo = (P, w, col, cap=3)=>{ const d = "M" + P.map(q=> n1(q[0]) + " " + n1(q[1])).join("L"); return li(d, w + 2*cap) + li(d, w, col); }, parte = (A, B, u)=> A.map((q, i)=> q + (B[i] - q)*u);
  const zapato = (i, q)=>{ const tip = p["t" + i], ex = sg*12 + (i ? 1 : -1)*4*cg, iz = 9 + Math.max(0, -ex), de = 9 + Math.max(0, ex), al = 1 + (sg ? .25 : .95)*tip, fl = sg ? 1 : 1 - .22*tip; return `<g transform="translate(${n1(q[0])} ${n1(q[1])}) rotate(${n1(50*tip*sg)}) scale(${fl.toFixed(2)} ${al.toFixed(2)})">${pa(`M-8-8Q0-11 8-8Q${n1(de)}-3 ${n1(de + 2)} 5Q${n1(de + 2)} 9 ${n1(de - 2)} 9H${n1(-iz + 2)}Q${n1(-iz - 2)} 9 ${n1(-iz - 2)} 5Q${n1(-iz)}-3-8-8Z`, a.zapa)}</g>`; };
  const pierna = (i)=>{ const [h, r, q] = H.pierna[i].map(v3); return tubo([h, r, q], 12.5, a.piel) + zapato(i, q); };
  const muslo = (i)=>{ const h = v3(H.pierna[i][0]), m = parte(h, v3(H.pierna[i][1]), .74); return `M${n1(h[0])} ${n1(h[1])}L${n1(m[0])} ${n1(m[1])}`; };
  const brazo = (i)=>{ const [h, c, m] = H.brazo[i].map(v3); return tubo([h, c, m], 11, a.piel) + `<circle cx="${n1(m[0])}" cy="${n1(m[1])}" r="8.2" fill="${a.piel}" ${bor()}/>` + tubo([h, parte(h, c, .7)], 14.5, a.polera); };
  const P = v3(H.pel), N = v3(H.cue), ang = Math.atan2(N[0] - P[0], P[1] - N[1])/RAD, largo = Math.max(.6, Math.hypot(N[0] - P[0], N[1] - P[1])/ALT.tronco), an = Math.hypot(cg, .76*sg);
  const tronco = `<g transform="translate(${n1(P[0])} ${n1(P[1])}) rotate(${n1(ang)}) scale(${an.toFixed(2)} ${largo.toFixed(3)})">${pa("M-13-42Q0-45 13-42Q23-39 23-22Q23-6 20 1Q0 5-20 1Q-23-6-23-22Q-23-39-13-42Z", a.polera)}<path d="M-12-23h24" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity=".75"/></g>`;
  /* el short es una sola prenda: primero todo el contorno y encima el color */
  const giraCad = `transform="translate(${n1(P[0])} ${n1(P[1])}) rotate(${n1(ang*.45)}) scale(${an.toFixed(2)} 1)"`, dCad = "M-19-11Q0-8 19-11Q22 0 18 8Q0 12-18 8Q-22 0-19-11Z";
  const short = `<path d="${dCad}" ${giraCad} fill="${TIN}" ${bor(6)}/>` + li(muslo(1), 23) + li(muslo(0), 23) + `<path d="${dCad}" ${giraCad} fill="${a.short}"/>` + li(muslo(1), 17, a.short) + (G > 12 ? li(muslo(0), 19.5).replace("/>", ' stroke-opacity=".32"/>') : "") + li(muslo(0), 17, a.short);
  const vg = Math.round(sg*13), c = v3(H.cab), rc = p.rol*cg*.8 + p.pit*sg*.8 + p.cab, cab = `<g transform="translate(${n1(c[0])} ${n1(c[1])}) rotate(${n1(rc)}) scale(.88)">${CARAS[k + vg] = CARAS[k + vg] || cabeza(a, k, C, vg)}</g>`;
  const at = v3([H.pel[0], H.pel[1], H.pel[2] - 9]), col = `<g transform="rotate(${n1(5*Math.sin(t*3.1) + ang*.3)} ${n1(at[0])} ${n1(at[1])})">${G > 12 ? `<g transform="translate(${n1(2*at[0])} 0) scale(-1 1)">${cola(k, a, at[0] - 2, at[1], C)}</g>` : cola(k, a, at[0] + 2, at[1], C)}</g>`;
  /* sombra: se achica cuando el personaje está en el aire */
  const aire = Math.min(p.h0, p.h1), cx = (v3(H.pierna[0][2])[0] + v3(H.pierna[1][2])[0])/2, ab = Math.abs(H.pierna[1][2][0] - H.pierna[0][2][0]), sm = 1 - Math.min(.45, Math.max(0, aire)/70);
  let s = el(n1(cx), piso + 1, n1((32 + ab*.42)*sm), n1(7*sm), "#000000", `fill-opacity="${(.13*sm).toFixed(3)}"`), antes = "", encima = "";
  if(p.silla){ const q = (x, y, z)=>{ const w = v3([x, y, z]); return n1(w[0]) + " " + n1(w[1]); }, car = (L, f)=> pa("M" + L.map(l=> q(...l)).join("L") + "Z", f, 2.8), B = 28, z1 = -33, z2 = -3, X = 21, pata = (x, z)=> li("M" + q(x, B, z) + "L" + q(x, 0, z), 8) + li("M" + q(x, B, z) + "L" + q(x, 0, z), 3.6, "#e08e1b");
    s += pata(X, z1) + pata(-X, z1) + car([[-X, B, z1],[X, B, z1],[X, 84, z1 - 5],[-X, 84, z1 - 5]], "#ffcf70") + car([[-X + 6, 52, z1 - 2],[X - 6, 52, z1 - 2],[X - 6, 77, z1 - 4],[-X + 6, 77, z1 - 4]], "#fff3d9") + pata(X, z2) + pata(-X, z2) + car([[-X, B, z1],[X, B, z1],[X, B, z2],[-X, B, z2]], "#ffb627") + car([[-X, B, z2],[X, B, z2],[X, B - 6, z2],[-X, B - 6, z2]], "#e08e1b") + car([[-X, B, z1],[-X, B, z2],[-X, B - 6, z2],[-X, B - 6, z1]], "#d98414"); }
  if(p.cuerda !== undefined){ const w = TAU*p.cuerda, m0 = v3(H.brazo[0][2]), m1 = v3(H.brazo[1][2]), hm = (m0[1] + m1[1])/2, co = Math.cos(w), R = co > 0 ? hm + 12 : piso - hm + 3, y = hm - co*R*1.33 + Math.sin(w)*14, d = `M${n1(m0[0])} ${n1(m0[1])}C${n1(m0[0] - 16)} ${n1(y)} ${n1(m1[0] + 16)} ${n1(y)} ${n1(m1[0])} ${n1(m1[1])}`, l = li(d, 5, "#e8505b"); if(Math.sin(w) > 0) encima = l; else antes = l; }
  if(p.palma !== undefined){ const u = suave(1 - Math.abs(p.palma - .53)/.1); if(u > .02) encima = `<g opacity="${u.toFixed(2)}">${li("M76 -4L66 -9M124 -4L134 -9M82 -13L76 -21M118 -13L124 -21", 4, "#e8842b")}</g>`; if(per) encima = encima.replace("<g ", `<g transform="translate(0 24)" `); }
  if(p.giro !== undefined){ antes = H.brazo.map((b, i)=>{ const m = v3(b[0]); return `<ellipse cx="${n1(m[0] + (i ? 43 : -43))}" cy="${n1(m[1])}" rx="9" ry="22" fill="none" stroke="${TIN}" stroke-opacity=".28" stroke-width="3" stroke-dasharray="5 6"/>`; }).join(""); }
  const golpe = (Z)=>{ const c = v3(Z.brazo[0][1]), m = v3(Z.brazo[0][2]), dx = m[0] - c[0], dy = m[1] - c[1], d = Math.hypot(dx, dy) || 1; return [m[0] + dx/d*33, m[1] + dy/d*33, Math.atan2(dy, dx)/RAD, m[0] + dx/d*15, m[1] + dy/d*15, m]; };
  let raq = ""; if(p.raqueta){ const q = golpe(H); raq = li(`M${n1(q[5][0])} ${n1(q[5][1])}L${n1(q[3])} ${n1(q[4])}`, 9) + li(`M${n1(q[5][0])} ${n1(q[5][1])}L${n1(q[3])} ${n1(q[4])}`, 4, "#8a5a3a") + `<g transform="translate(${n1(q[0])} ${n1(q[1])}) rotate(${n1(q[2])})"><ellipse rx="19" ry="15" fill="#ffffff" fill-opacity=".75" stroke="${TIN}" stroke-width="7.5"/><ellipse rx="19" ry="15" fill="none" stroke="#e4575b" stroke-width="3.2"/><path d="M-9-11V11M0-13V13M9-11V11M-16-5H16M-16 5H16" stroke="${TIN}" stroke-opacity=".45" stroke-width="1.3" fill="none"/></g>`; }
  if(p.bola){ let x, y, o = 1, g = 0; const f = H.f, entreManos = (Z)=>{ const b = Z.brazo.map(q=> v3(q[2])); return [(b[0][0] + b[1][0])/2 + 2, (b[0][1] + b[1][1])/2 - 5]; };
    const palma = (Z)=>{ const c = v3(Z.brazo[0][1]), m = v3(Z.brazo[0][2]), d = Math.hypot(m[0] - c[0], m[1] - c[1]) || 1; return [m[0] + (m[0] - c[0])/d*12, m[1] + (m[1] - c[1])/d*12]; };
    /* sale volando hacia la derecha y vuelve con un bote hasta las manos */
    const viaje = (pos, sale, llega, alto)=>{ const Z = (F)=> pos(huesos_(po, F*DUR[po])); if(f <= sale || f >= llega){ [x, y] = pos(H); return; } if(f < sale + .17){ const u = (f - sale)/.17, q = Z(sale); x = q[0] + 165*u; y = q[1] - alto*u + (alto*.75)*u*u; g = 380*u; o = 1 - suave((u - .72)/.28); return; } const i0 = llega - .2, u = (f - i0)/.2; if(u <= 0){ o = 0; return; } const q = Z(llega), xi = q[0] + 150, xb = q[0] + 62, ys = piso - 10; if(u < .5){ const w = u/.5; x = xi + (xb - xi)*w; y = ys - 58*(1 - w*w); } else { const w = (u - .5)/.5; x = xb + (q[0] - xb)*w; y = ys + (q[1] - ys)*(w*(2 - w)); } g = -500*u; o = suave(u/.12); };
    if(p.bola === "bote"){ const q = palma(H), u = Math.abs(f - .5)*2, w = 1 - (1 - u)*(1 - u); x = q[0] + 4; y = piso - 9 - (piso - 9 - q[1])*w; g = 60*f; }
    else if(p.bola === "aro") viaje(entreManos, .375, .84, 70);
    else if(p.bola === "raqueta"){ const c = golpe(huesos_(po, .465*DUR[po])), u = (f - .465)/.22; x = c[0] + 130*Math.abs(u); y = c[1] + (u < 0 ? 26*u*u - 6*u : -30*u); g = 400*u; o = 1 - suave((Math.abs(u) - .6)/.35); }
    else if(p.bola === "mano") viaje(palma, .455, .84, 22);
    else { const q = v3([-2, 11, 41]); x = q[0]; y = q[1]; const c0 = .385; if(f >= c0 && f < .68){ const u = (f - c0)/.2; x += 125*u; y -= 62*u - 20*u*u; g = 500*u; o = 1 - suave((u - .5)/.4); } else if(f >= .68 && f < .95){ const u = suave((f - .68)/.27); x += 90*(1 - u); g = 330*(1 - u); o = suave((f - .68)/.08); } }
    if(o > .02) encima = `<g opacity="${n1(o)}" transform="rotate(${n1(g)} ${n1(x)} ${n1(y)})">${p.raqueta ? `<circle cx="${n1(x)}" cy="${n1(y)}" r="7.5" fill="#d7ef4a" ${bor(2.8)}/>` + li(`M${n1(x - 5)} ${n1(y - 5)}Q${n1(x + 1)} ${n1(y)} ${n1(x - 5)} ${n1(y + 5)}`, 1.6, "#ffffff") : p.bola === "pie" ? balon(+n1(x), +n1(y), 12.5, C) : p.bola === "aro" || p.bola === "bote" ? `<circle cx="${n1(x)}" cy="${n1(y)}" r="13.5" fill="#f08a34" ${bor()}/>` + li(`M${n1(x - 13)} ${n1(y)}H${n1(x + 13)}M${n1(x)} ${n1(y - 13)}V${n1(y + 13)}M${n1(x - 9)} ${n1(y - 9)}Q${n1(x - 2)} ${n1(y)} ${n1(x - 9)} ${n1(y + 9)}M${n1(x + 9)} ${n1(y - 9)}Q${n1(x + 2)} ${n1(y)} ${n1(x + 9)} ${n1(y + 9)}`, 1.9) : `<circle cx="${n1(x)}" cy="${n1(y)}" r="10.5" fill="#ffd23f" ${bor()}/>` + li(`M${n1(x - 9)} ${n1(y - 3)}Q${n1(x)} ${n1(y + 4)} ${n1(x + 9)} ${n1(y - 3)}`, 3.4, "#2ba6a0")}</g>`; }
  if(po === "esqui"){ const b = H.brazo.map(q=>{ const m = q[2], w = v3([m[0], Math.max(1, m[1] - 46), m[2] - 16]), h = v3(m); return li(`M${n1(h[0])} ${n1(h[1])}L${n1(w[0])} ${n1(w[1])}`, 5.5) + li(`M${n1(h[0])} ${n1(h[1])}L${n1(w[0])} ${n1(w[1])}`, 2, "#e4575b"); }); antes += b[1]; raq = b[0]; }
  const lejos = G > 12 || po === "estocada";
  if(per){ const osc = (c)=> tinte(c, .17), lj = (i)=> i && lejos, tono = (c, i)=> lj(i) ? osc(c) : c, hombros = [0, 1].map(i=> v3(H.brazo[i][0]));
    const zap = (i, q)=>{ const tip = p["t" + i], d = sg ? 1 : (i ? 1 : -1), fr = !sg, L = fr ? 7.5 : 14.5*Math.max(.55, sg), c = tono(a.zapa, i); return `<g transform="translate(${n1(q[0])} ${n1(q[1])}) rotate(${n1(48*tip*(sg ? 1 : 0))}) scale(${d} ${fr ? (1 + .5*tip).toFixed(2) : 1})"><path d="M-5-5.5Q-6.4 1-6 5.4H${n1(L)}Q${n1(L + 1)} 2 ${n1(L - 4)}-.4Q${n1(L*.45)}-2 4.6-6Z" fill="${c}"/><path d="M-6.2 4.4H${n1(L + .3)}V6.4Q${n1(L)} 7.6 ${n1(L - 1.5)} 7.6H-4.8Q-6.3 7.6-6.2 4.4Z" fill="${c === "#ffffff" || c === osc("#ffffff") ? "#c9d3dc" : "#ffffff"}"/></g>`; };
    const pier = (i)=>{ const [h, r, q] = H.pierna[i].map(v3), pi = tono(a.piel, i), m = parte(h, r, .66), so = parte(r, q, .74); return capsula(r, q, 6.1, 3.7, pi) + capsula(h, r, 8.6, 6.1, pi) + capsula(so, q, 4.7, 4.1, tono("#ffffff", i)) + zap(i, q) + capsula(h, m, 9.6, 9, tono(a.short, i)); };
    const bra = (i)=>{ const [h, c, m] = H.brazo[i].map(v3), pi = tono(a.piel, i), d = Math.hypot(m[0] - c[0], m[1] - c[1]) || 1, ma = [m[0] + (m[0] - c[0])/d*3, m[1] + (m[1] - c[1])/d*3]; return capsula(c, m, 4.4, 3.3, pi) + capsula(m, ma, 3.7, 4.2, pi) + capsula(h, c, 5.3, 4.3, pi) + capsula(h, parte(h, c, .56), 6.5, 6.1, tono(a.polera, i)); };
    const an2 = Math.max(.66, an), tr = `<g transform="translate(${n1(P[0])} ${n1(P[1])}) rotate(${n1(ang)}) scale(${an2.toFixed(2)} ${largo.toFixed(3)})"><path d="M-6.5-44Q-15-42.5-18.5-38Q-20.5-34-17.5-27Q-14.5-18-14-3Q0 3 14-3Q14.5-18 17.5-27Q20.5-34 18.5-38Q15-42.5 6.5-44Q0-39.5-6.5-44Z" fill="${a.polera}"/><path d="M6.5-44Q15-42.5 18.5-38Q20.5-34 17.5-27Q14.5-18 14-3Q10-1 6-.2Q11-20 6.5-44Z" fill="#000" opacity=".09"/></g>`, cade = `<path d="M-14-6Q0-2 14-6L15.5 5Q0 11-15.5 5Z" transform="translate(${n1(P[0])} ${n1(P[1])}) rotate(${n1(ang*.45)}) scale(${an2.toFixed(2)} 1)" fill="${a.short}"/>`;
    const ce = v3(H.cab), cue = capsula(N, parte(N, ce, .62), 5.2, 4.4, osc(a.piel)), ca = `<g transform="translate(${n1(ce[0])} ${n1(ce[1])}) rotate(${n1(rc)}) scale(1.06)">${cabezaP(a, sg, t)}</g>`, alto = H.brazo[0][2][1] < H.brazo[0][0][1] + 10;
    const z = s + antes + (lejos ? bra(1) : "") + pier(1) + pier(0) + cade + cue + tr + (lejos ? "" : bra(1)) + (p.pit > 60 || alto && lejos ? ca + raq + bra(0) : raq + bra(0) + ca) + encima; if(p.rueda !== undefined){ const pi = s; return pi + `<g transform="translate(0 ${n1(-4 - 15*Math.pow(Math.sin(Math.PI*p.rueda), 2))}) rotate(${n1(360*p.rueda)} 100 112)">${z.slice(pi.length)}</g>`; } return zurdo ? `<g transform="translate(200 0) scale(-1 1)">${z}</g>` : z; }
  s += antes + (lejos ? brazo(1) : "") + col + pierna(1) + pierna(0) + tronco + short + (lejos ? "" : brazo(1)) + (p.pit > 60 || H.brazo[0][2][1] < H.brazo[0][0][1] + 10 && lejos ? cab + raq + brazo(0) : raq + brazo(0) + cab) + encima;
  return zurdo ? `<g transform="translate(200 0) scale(-1 1)">${s}</g>` : s;
}
/* Movimientos que solo existen en pantalla; los impresos siguen usando MOV */
const MOVX = MOV.concat([["puma","boxeo","Golpes al aire"],["zorro","twist","Baile del twist"],["pudu","talones","Talones atrás"],["ranita","cruzado","Codo con la rodilla contraria"],["monito","remo","Remar en el lago"],["ranita","nadar","Nadar a crol"],["pinguino","esqui","Esquiar en el volcán"],["pudu","estocada","Paso adelante y bajar"],["monito","hombros","Subir y bajar los hombros"],["pudu","cuello","Cabeza hacia un lado y al otro"],["monito","volar","Volar con los brazos"],["zorro","patada","Patadas suaves al frente"],["pudu","aro","Lanzar al aro invisible"],["puma","tenis","Tenis invisible"],["ranita","arquero","Atajar como arquero"],["pudu","arbol","Quieto como un árbol"],["zorro","guerrero","Piernas abiertas y bajar a un lado"],["monito","tijera","Saltos de tijera"],["pinguino","robot","Baile del robot"],["zorro","guitarra","Guitarra invisible"],["monito","trepar","Trepar un árbol"]].map(m=> m.concat("", 3)));
/* Mueve al personaje dentro de una caja hasta que se llame a la función que devuelve; .pausa(true) lo deja quieto donde está */
function animar(caja, k, po){
  let vivo = true, t = 0, ant = null, quieto = false; caja.innerHTML = `<svg viewBox="-10 -44 220 242" aria-hidden="true" style="overflow:visible"></svg>`; const sv = caja.firstChild, pone = ()=>{ sv.innerHTML = figuraViva(k, po, t); };
  const paso = (ms)=>{ if(!vivo || !caja.isConnected) return; if(ant == null) ant = ms; const dt = ms - ant; if(dt > 14){ ant = ms; if(!quieto){ t += Math.min(dt, 80)/1000; pone(); } } requestAnimationFrame(paso); };
  pone(); requestAnimationFrame(paso); const fin = ()=>{ vivo = false; }; fin.pausa = (q)=>{ quieto = q; }; return fin;
}
window.DIB60 = {PER, MOVE_P, cajaP, AN, PO, TIN, MOV, COLS, figura, svg, en, huesos, DUR, MOVX, MOVE, figuraViva, animar, tablero, cartas, memorice, sacar, cartones, dadoAnimales, dadoFichas};
})();
