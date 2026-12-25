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
function cabeza(a, k, C){
  const c = C(a.piel), cl = C(a.clara), ros = C("#ff9aa2"), osc = C("#2a1e22", 1); let s = "";
  const ojos = (y=0, d=15, r=6.6)=> [-d, d].map(x=> el(x, y, r, r*1.18, TIN) + `<circle cx="${x + 2.2}" cy="${y - 2.8}" r="2.5" fill="#fff"/><circle cx="${x - 2}" cy="${y + 2.8}" r="1.2" fill="#fff"/>`).join("");
  const cach = (y=12, d=25)=> el(-d, y, 6, 4, ros) + el(d, y, 6, 4, ros);
  const boca = (y, w=9)=> `<path d="M${-w} ${y}Q0 ${y + w*1.5} ${w} ${y}Z" fill="${C("#c8364b")}" ${bor(2.4)}/>`;
  if(k === "pudu"){
    s += pa("M-14-30Q-18-46-12-52Q-6-46-7-31Z", C("#8a5a3a")) + pa("M14-30Q18-46 12-52Q6-46 7-31Z", C("#8a5a3a"));
    s += pa("M-28-18Q-52-36-54-16Q-48-2-30-4Z", c) + pa("M28-18Q52-36 54-16Q48-2 30-4Z", c) + `<path d="M-32-14Q-46-24-47-14Q-42-7-32-8ZM32-14Q46-24 47-14Q42-7 32-8Z" fill="${C("#ffc7b8")}"/>`;
    s += el(0, 0, 36, 34, c, bor()) + el(0, 16, 21, 15, cl) + el(-15, -13, 5, 3.4, cl) + el(15, -13, 5, 3.4, cl) + ojos(0) + cach(12, 26) + el(0, 10, 6.5, 4.6, TIN) + boca(18, 7);
  } else if(k === "zorro"){
    s += pa("M-33-8Q-42-46-32-50Q-18-44-8-28Z", c) + pa("M33-8Q42-46 32-50Q18-44 8-28Z", c) + `<path d="M-29-16Q-34-38-29-41Q-22-36-15-27ZM29-16Q34-38 29-41Q22-36 15-27Z" fill="${C("#5b3a35")}"/>`;
    s += pa("M0 34Q-30 32-42 6Q-36-32 0-32Q36-32 42 6Q30 32 0 34Z", c) + `<path d="M0 32Q-28 30-39 8Q-22 2-9 10Q0 16 9 10Q22 2 39 8Q28 30 0 32Z" fill="${cl}"/>` + ojos(-3) + cach(14, 25) + el(0, 13, 6, 4.4, TIN) + boca(19, 7);
  } else if(k === "pinguino"){
    s += pa("M-4-32Q-10-46 0-48Q-2-42 4-42Q4-36 5-32Z", c);
    s += el(0, 0, 36, 35, c, bor()) + `<path d="M0-12Q-10-24-22-17Q-33-8-27 10Q-20 31 0 32Q20 31 27 10Q33-8 22-17Q10-24 0-12Z" fill="${cl}"/>` + ojos(0, 13) + cach(13, 20) + pa("M-9 10Q0 3 9 10Q0 24-9 10Z", C("#ffa62b"), 2.6);
  } else if(k === "puma"){
    s += el(-26, -27, 12, 12, c, bor()) + el(26, -27, 12, 12, c, bor()) + el(-26, -26, 6, 6, C("#ffc7b8")) + el(26, -26, 6, 6, C("#ffc7b8"));
    s += el(0, 0, 38, 34, c, bor()) + el(-9, 15, 13, 10.5, cl) + el(9, 15, 13, 10.5, cl) + ojos(-3, 16) + cach(10, 30) + `<path d="M-6 7Q0 4 6 7Q3 14 0 14Q-3 14-6 7Z" fill="${C("#d1495b")}" ${bor(2)}/>` + li("M0 14Q-1 21-8 20M0 14Q1 21 8 20", 2.4) + li("M-24 15H-40M-24 19L-39 24M24 15H40M24 19L39 24", 1.8) + li("M-6-30V-22M0-32V-22M6-30V-22", 2.6, C("#a9743a", 1));
  } else if(k === "ranita"){
    s += el(-19, -25, 14, 14, c, bor()) + el(19, -25, 14, 14, c, bor()) + el(0, 3, 40, 30, c, bor()) + `<path d="M-32 11Q0 44 32 11Q0 24-32 11Z" fill="${cl}"/>`;
    s += [-19, 19].map(x=> el(x, -26, 9.5, 9.5, "#fff") + el(x, -25, 6, 7, TIN) + `<circle cx="${x + 2}" cy="${-28}" r="2.4" fill="#fff"/>`).join("") + cach(8, 28) + el(-4, 0, 1.6, 1.6, TIN) + el(4, 0, 1.6, 1.6, TIN) + `<path d="M-17 9Q0 30 17 9Q0 15-17 9Z" fill="${C("#c8364b")}" ${bor(2.4)}/>` + el(-24, -4, 4, 3, C("#5aa636")) + el(27, -2, 3, 2.4, C("#5aa636"));
  } else {
    s += el(-29, -22, 15, 16, c, bor()) + el(29, -22, 15, 16, c, bor()) + el(-29, -21, 8.5, 9.5, C("#ffc7c2")) + el(29, -21, 8.5, 9.5, C("#ffc7c2"));
    s += el(0, 0, 36, 33, c, bor()) + el(0, 14, 23, 16, cl) + el(-15, -2, 11, 11.5, C("#5a4a48")) + el(15, -2, 11, 11.5, C("#5a4a48")) + [-15, 15].map(x=> el(x, -2, 7.2, 8, "#fff") + el(x, -1, 5, 6, TIN) + `<circle cx="${x + 1.8}" cy="-3.6" r="2" fill="#fff"/>`).join("") + cach(14, 25) + el(0, 9, 4.6, 3.4, C("#ff7a8a"), bor(1.6)) + boca(15, 6);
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
/* ===== Movimiento: los personajes hacen el ejercicio de verdad ===== */
const abs = (po, ex)=>{ const P = PO[po], f = P.abs ? 0 : P.dy || 0; return Object.assign({dy:P.dy || 0, dx:0, r:P.r || 0, abs:1, atras:P.atras, punta:P.punta, silla:P.silla, piso:P.piso, b:P.b.map(q=> q.map(([x, y])=>[x, y + f])), p:P.p}, ex); };
const espejo = (P)=> Object.assign({}, P, {r:-P.r, b:[P.b[1], P.b[0]].map(q=> q.map(([x, y])=>[200 - x, y])), p:[P.p[1], P.p[0]].map(q=> q.map(([x, y])=>[200 - x, y]))});
const entre = (A, B, u)=>{ const n = (a, b)=> a + (b - a)*u, l = (a, b)=> a.map((q, i)=> q.map((z, k)=> z.map((v, m)=> n(v, b[i][k][m])))), C = u < .5 ? A : B; return Object.assign({}, C, {dy:n(A.dy, B.dy), dx:n(A.dx, B.dx), r:n(A.r, B.r), b:l(A.b, B.b), p:l(A.p, B.p)}); };
const DUR = {saltar:.95, correr:.62, sentadilla:2.2, equilibrio:2.6, estirar:4.4, cuerda:.95, lanzar:1.5, pelota:1.5, rodilla:1, palmas:1.3, puntas:1.8, circulos:1.4, estrella:1.1, lado:1.7, silla:2.8, tocar:3, respirar:7, saludo:1.2};
function cuadroDe(po, t){
  const f = (t/(DUR[po] || 1.4)) % 1, u = (1 - Math.cos(2*Math.PI*f))/2, o = (x)=> abs(x), pie = o("pie");
  if(po === "saltar") return entre(o("agacha"), o("saltar"), u);
  if(po === "correr"){ const A = Object.assign(o("correr"), {r:3}); return Object.assign(entre(A, espejo(A), u), {dy:-7*Math.abs(Math.sin(2*Math.PI*f))}); }
  if(po === "sentadilla") return entre(pie, o("sentadilla"), u);
  if(po === "equilibrio") return Object.assign(o("equilibrio"), {r:-3 + 6*u});
  if(po === "estirar"){ const A = o("estirar"); return entre(A, espejo(A), u); }
  if(po === "cuerda"){ const a = Math.cos(2*Math.PI*f), dy = -17*Math.max(0, -a), P = o("cuerda"), h = 108 + dy, cy = h + (a > 0 ? -164 : 118)*Math.abs(a), s = li(`M46 ${h}C16 ${cy} 184 ${cy} 154 ${h}`, 5, "#e8505b"); return Object.assign(P, {dy, b:P.b.map(q=> q.map(([x, y])=>[x, y + 14 + dy])), p:P.p.map(q=> q.map(([x, y], i)=>[x, y + (i ? 14 + dy : 6 + dy*.6)])), detras:a > 0 ? s : "", x:a > 0 ? "" : s}); }
  if(po === "lanzar"){ const B = o("lanzar"), A = Object.assign({}, B, {r:4, b:[B.b[0], [[150,114],[156,92]]]}); return Object.assign(entre(A, B, u), {x:`BALON ${158 + 12*u} ${74 - 76*u} 16`}); }
  if(po === "pelota"){ const B = o("pelota"), A = Object.assign({}, B, {r:3, p:[B.p[0], [[118,152],[120,174]]]}); return Object.assign(entre(A, B, u), {x:`BALON ${166 + 14*u} ${170 - 12*u} 16`}); }
  if(po === "rodilla"){ const A = o("rodilla"); return entre(A, espejo(A), u); }
  if(po === "palmas") return entre(Object.assign({}, pie, {b:E([[44,104],[34,84]])}), o("palmas"), u);
  if(po === "puntas") return entre(pie, o("puntas"), u);
  if(po === "circulos"){ const P = o("circulos"), g = 2*Math.PI*f, x = 14*Math.cos(g), y = 14*Math.sin(g); return Object.assign(P, {b:[[[58,94],[32 + x, 90 + y]],[[142,94],[168 - x, 90 + y]]]}); }
  if(po === "estrella") return entre(o("agacha"), o("estrella"), u);
  if(po === "lado"){ const A = Object.assign(pie, {dx:-20}), B = Object.assign(o("lado"), {dx:20}); return entre(A, B, u); }
  if(po === "silla") return entre(o("silla"), Object.assign({}, pie, {silla:1}), u);
  if(po === "tocar") return f < .5 ? entre(pie, o("palmas"), Math.sin(Math.PI*f*2)) : "tocar";
  if(po === "respirar") return entre(pie, Object.assign({}, pie, {dy:-4, atras:1, b:E([[42,70],[62,14]])}), u);
  return entre(pie, Object.assign(o("saludo"), {b:[PO.saludo.b[0], [[146,84],[142 + 22*Math.sin(2*Math.PI*f), 48]]]}), .999);
}
/* Mueve al personaje dentro de una caja hasta que se llame a la función que devuelve */
function animar(caja, k, po){
  let vivo = true, t0 = null, ult = 0; caja.innerHTML = `<svg viewBox="0 -26 200 222" aria-hidden="true"></svg>`; const sv = caja.firstChild;
  const paso = (ms)=>{ if(!vivo || !caja.isConnected) return; if(t0 == null) t0 = ms; if(ms - ult > 30){ ult = ms; sv.innerHTML = figura(k, cuadroDe(po, (ms - t0)/1000)); } requestAnimationFrame(paso); };
  sv.innerHTML = figura(k, cuadroDe(po, 0)); requestAnimationFrame(paso); return ()=>{ vivo = false; };
}
window.DIB60 = {AN, PO, TIN, MOV, COLS, figura, svg, en, cuadroDe, animar, tablero, cartas, memorice, sacar, cartones, dadoAnimales, dadoFichas};
})();
