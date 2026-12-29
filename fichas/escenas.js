/* Ilustraciones propias de la app: escenas dibujadas para un tema exacto. Vienen con la app, así que abren sin internet
   y no dependen de fotos ajenas. Las presentaciones usan solo estas; si ninguna corresponde, la lámina va sin imagen. */
/* clave: [lo que se ve, palabras del tema, asignaturas, ancho/alto]. C Ciencias, F Ed. Física, O Orientación, H Historia, L Lenguaje, X Matemática, A Artes, M Música, T Tecnología */
const ESCENAS = {
  "etapas":["etapas de la vida: niñez, pubertad, adolescencia y adultez en fila","pubertad,etapas de la vida,etapa de la vida,etapas del desarrollo,crecimiento humano,crecemos,creciendo,crecer,adolescencia,cambios en la pubertad,desarrollo humano","CO",1.512],
  "estatura":["estudiante mide su estatura en la pared","estatura,estiron,crecimiento rapido,cambios fisicos,cambio fisico,cambia mi cuerpo,cambios del cuerpo,cambios corporales,cuerpo cambia","CO",1.511],
  "conversar":["estudiantes conversan en círculo con su profesora","conversemos,conversacion en grupo,dialogo,hablar con respeto,mitos,preguntas y respuestas,compartimos ideas,conversar en circulo,plenario","COLH",1.508],
  "lavarse":["adolescente se lava la cara con jabón","lavarse la cara,lavar la cara,acne,espinillas,grasa en la piel,cuidado de la piel,piel mas grasa,autocuidado,higiene en la pubertad","CO",1.508],
  "higiene":["útiles de higiene: jabón, toalla, desodorante y cepillo","higiene,aseo personal,desodorante,sudor,transpiracion,mal olor,ducha,ducharse","COF",0.997],
  "emociones":["adolescente pensativo con cambios de ánimo","cambios emocionales,cambio emocional,cambios de animo,cambio de humor,emociones,estado de animo,sentimientos,cambios psicologicos,cambios afectivos","CO",0.993],
  "amistad":["grupo de amigos y amigas en el patio","amistad,amigos,amigas,grupo de pares,pares,cambios sociales,vida social,compañerismo","CO",0.996],
  "familia-conversa":["adolescente conversa con su mamá y su papá","conversar con la familia,adulto de confianza,hablar con tus padres,pedir ayuda,familia,padres","CO",1.0],
  "hormonas":["cabeza con cerebro y glándula hipófisis que libera hormonas","hormona,hormonas,hipofisis,glandula,glandulas,sistema endocrino,mensajeros quimicos,testosterona,estrogeno","CO",1.0],
  "diario":["adolescente escribe en su diario","diario de vida,diario personal,reflexiono,escribir lo que siento,autoconocimiento,autoestima,identidad","OL",0.999],
  "plato":["plato saludable con verduras, legumbres, pescado, arroz y fruta","alimentacion saludable,alimentacion,plato saludable,dieta equilibrada,nutrientes,nutricion,comida saludable,comer sano,alimentos saludables,grupos de alimentos","COF",0.999],
  "agua":["niña toma un vaso de agua","hidratacion,hidratarse,tomar agua,beber agua,hidratate","COF",0.99],
  "dormir":["niño duerme de noche","dormir,sueño reparador,descanso nocturno,horas de sueño,descansar bien","COF",1.0],
  "dientes":["niño se cepilla los dientes","cepillarse,cepillado,dientes,higiene bucal,caries","CO",0.994],
  "manos":["lavado de manos con jabón","lavado de manos,lavarse las manos,lavar las manos,germenes,microorganismos,contagio","COF",0.984],
  "doctora":["doctora escucha el corazón de un niño","control de salud,control sano,consultorio,medico,doctora,ir al doctor,estetoscopio","COF",0.996],
  "peligro-cocina":["adulto evita que un niño toque una olla caliente","accidentes en el hogar,quemadura,quemaduras,prevencion de accidentes,riesgos en la cocina,seguridad en el hogar,olla caliente","COT",0.999],
  "pase":["dos estudiantes se pasan un balón con las manos","pase de pecho,pases,pase con las manos,lanzar y recibir,lanzar y atrapar,atrapar la pelota,recepcion,manipulativas,habilidades motrices manipulativas,lanzamiento","F",0.999],
  "carrera":["estudiantes corren en una pista","correr,carrera,carreras,velocidad,trote,atletismo,resistencia cardiovascular,locomotoras,habilidades motrices de locomocion","F",1.0],
  "elongacion":["grupo elonga junto a su profesora","elongacion,elongar,estiramiento,estirar,calentamiento,flexibilidad,vuelta a la calma","F",0.997],
  "cuerda":["niña salta la cuerda","saltar la cuerda,cuerda,salto a la cuerda","F",0.994],
  "futbol":["estudiantes juegan fútbol","futbol,patear,conduccion del balon,deporte colectivo,deportes de colaboracion,juego en equipo,oposicion","F",0.996],
  "pulso":["estudiante se toma el pulso con un cronómetro","pulso,frecuencia cardiaca,pulsaciones,intensidad del ejercicio,intensidad,latidos por minuto","FC",0.993],
  "cueca":["niño y niña bailan cueca","cueca,danza folclorica,baile nacional,folclor,fiestas patrias,danza tradicional","FMH",0.996],
  "voleibol":["estudiantes juegan vóleibol","voleibol,volei,golpe de dedos,saque","F",0.99],
  "basquetbol":["estudiante lanza al aro de básquetbol","basquetbol,lanzar al aro,tiro al aro,baloncesto","F",0.996],
  "excursion":["estudiantes caminan por un sendero con mochila","excursion,senderismo,aire libre,vida en la naturaleza,caminata,entorno natural,cerro,campamento","FCH",1.0],
  "viga":["niña en equilibrio sobre una viga","equilibrio,viga,estabilidad,habilidades motrices de estabilidad","F",0.994],
  "bicicleta":["niño anda en bicicleta con casco","bicicleta,ciclovia,casco,transporte sustentable,vida activa","FCO",1.0],
  "salto":["niño salta hacia adelante","salto largo,saltar,saltos,salto horizontal,salto con los pies juntos","F",1.001],
  "sentadilla":["niño hace una sentadilla","sentadilla,sentadillas,fuerza de piernas,fuerza muscular,resistencia muscular","F",0.997],
  "estocada":["niña hace una estocada","estocada,estocadas,zancada","F",1.0],
  "botar":["niño bota un balón","botar,bote,driblar,dribling","F",0.994],
  "arquero":["arquero ataja un balón","arquero,atajar,porteria","F",0.991],
  "trepar":["niña trepa un muro de escalada","trepar,escalada,escalar","F",0.996],
  "tenis":["niña golpea una pelota de tenis con raqueta","tenis,raqueta,golpear con raqueta","F",0.994],
  "rueda":["niño hace una rueda en colchoneta","gimnasia,rueda lateral,rodada,colchoneta,voltereta","F",0.991],
  "respirar":["niña respira tranquila sentada en el suelo","respiracion,respirar profundo,relajacion,relajarse,calma,autorregulacion","FO",0.993],
  "baile":["grupo de estudiantes baila en el gimnasio","bailar,baile,danza,coreografia,expresion corporal,ritmo","FM",1.0],
  "nadar":["nadador en una piscina","natacion,nadar,piscina","F",0.996],
  "descanso":["estudiante descansa con agua y toalla después del ejercicio","recuperacion,despues del ejercicio,descanso despues,pausa activa,descansar despues","F",0.999],
  "cadena":["pradera con pasto, saltamontes, rana y ave rapaz: cadena alimentaria","cadena alimentaria,cadena trofica,trama alimentaria,productores y consumidores,depredador,consumidores","C",1.0],
  "selva":["bosque húmedo del sur de Chile con pudú","selva valdiviana,bosque nativo,bosque,pudu,flora y fauna,ecosistema,ecosistemas,biodiversidad","CH",0.999],
  "desierto":["desierto de Atacama con guanaco y cactus","desierto,atacama,guanaco,zona arida,norte grande,cactus","CH",1.0],
  "mar":["ecosistema marino con lobo marino, peces y algas","ecosistema marino,oceano,oceanos,vida marina,lobo marino,algas,mar chileno","CH",0.993],
  "planta":["planta con raíces bajo el sol","fotosintesis,partes de la planta,raices,raiz,tallo,necesidades de las plantas,plantas","C",0.991],
  "abejorro":["abejorro poliniza una flor","polinizacion,polinizador,polinizadores,abeja,abejorro,insectos","C",0.993],
  "estados":["hielo, agua líquida y vapor","estados de la materia,estados del agua,solido liquido,evaporacion,fusion,cambios de estado,vapor","C",1.007],
  "renovable":["turbinas eólicas y paneles solares","energia renovable,energias renovables,energia solar,energia eolica,energia limpia,paneles solares","CHT",1.009],
  "experimento":["estudiantes con antiparras hacen un experimento","experimento,laboratorio,metodo cientifico,investigacion cientifica,mezclas,hipotesis,seguridad en el laboratorio","C",0.979],
  "iman":["imán atrae clips y clavos","iman,imanes,magnetismo,fuerza magnetica,atraccion","C",0.972],
  "reciclar":["niños separan basura en contenedores","reciclar,reciclaje,basura,residuos,reutilizar,medioambiente,contaminacion,cuidado del planeta","CHTO",0.98],
  "ciclo-agua":["paisaje con mar, nubes, lluvia y río: ciclo del agua","ciclo del agua,precipitacion,condensacion,agua en la tierra","CH",1.014],
  "volcan":["volcán nevado en erupción","volcan,volcanes,erupcion,lava,magma,actividad volcanica","CH",1.012],
  "dia-noche":["la Tierra con su lado de día y su lado de noche","dia y noche,rotacion,rotacion de la tierra,movimientos de la tierra,planeta tierra","C",1.014],
  "sismo":["estudiantes se protegen bajo las mesas en un sismo","sismo,sismos,terremoto,terremotos,temblor,plan de seguridad,simulacro,emergencia","CHO",1.407],
  "suelo":["capas del suelo con raíces, lombriz y rocas","suelo,suelos,capas del suelo,horizontes del suelo,erosion","C",1.015],
  "mapuche":["familia mapuche junto a su ruka","mapuche,mapuches,ruka,pueblos originarios,pueblo originario","HL",0.999],
  "machupicchu":["ciudad inca de Machu Picchu","inca,incas,machu picchu,imperio inca,civilizacion inca","H",0.991],
  "moai":["moáis de Rapa Nui","rapa nui,moai,moais,isla de pascua","H",0.997],
  "carabelas":["carabelas del siglo XV en el océano","carabelas,cristobal colon,viajes de exploracion,descubrimiento de america,navegantes,conquista de america","H",1.001],
  "cabildo":["reunión de vecinos en 1810","primera junta,1810,cabildo,junta de gobierno,independencia de chile,patria vieja","H",0.993],
  "grecia":["templo griego con personas en túnica","grecia,griegos,atenas,templo griego,civilizacion griega,partenon","H",1.0],
  "condor":["cóndor andino sobre la cordillera","condor,cordillera de los andes,cordillera,animales nativos,fauna chilena","CH",0.996],
  "torres":["Torres del Paine y su lago","torres del paine,patagonia,zona austral,paisaje austral,parque nacional","HC",0.994],
  "santiago":["Santiago con la cordillera al fondo","ciudad,santiago,zona urbana,paisaje urbano,vida urbana","H",1.001],
  "campo":["agricultor cosecha betarragas en el campo","campo,zona rural,agricultura,agricultor,vida rural,cosecha,recursos naturales","H",0.993],
  "votar":["estudiante vota en una elección del curso","votar,votacion,eleccion,elecciones,democracia,directiva de curso,participacion ciudadana","HO",0.987],
  "plantar":["vecinos plantan un árbol en la plaza","plantar,comunidad,bien comun,vecinos,cuidar la plaza,espacios publicos,reforestar","HCO",0.994],
  "leer":["niño lee y la historia cobra vida","lectura,leer,cuento,cuentos,comprension lectora,narracion,texto narrativo,fantasia,imaginacion","L",1.003],
  "escribir":["niña escribe en su cuaderno","escritura,escribir,redactar,texto escrito,produccion de textos,borrador","L",0.993],
  "cuentos":["abuela cuenta historias junto al fuego","leyenda,leyendas,tradicion oral,mito,relato oral,contar historias,abuelos","LH",1.001],
  "teatro":["estudiantes actúan en una obra de teatro","teatro,obra dramatica,dramatizacion,actuar,personajes,texto dramatico,dialogo teatral","LMA",0.997],
  "debate":["dos estudiantes debaten frente al curso","debate,debatir,argumentar,argumentos,argumentacion,opinion,exposicion oral","LHO",0.987],
  "biblioteca":["estudiantes eligen libros en la biblioteca","biblioteca,libros,investigar en libros,fuentes de informacion","LH",0.996],
  "clase":["profesora explica a sus estudiantes","sala de clases,clase de hoy,explicacion,aprender juntos","LHO",0.994],
  "pizza":["pizza cortada en 8 partes iguales","fraccion,fracciones,partes iguales,octavos,numerador,denominador","X",1.0],
  "medir":["niño mide una mesa con huincha","medir,medicion,longitud,centimetros,metros,huincha,perimetro","X",1.017],
  "comprar":["niña paga con monedas en la feria","dinero,comprar,compra,vuelto,monedas,feria,precio,porcentaje,descuento","X",0.998],
  "cuerpos":["cubo, esfera, cilindro, cono, pirámide y prisma","cuerpos geometricos,figuras 3d,cubo,cilindro,esfera,cono,prisma,volumen,poliedros","X",0.998],
  "balanza":["balanza en equilibrio con manzanas y pesas","ecuacion,ecuaciones,igualdad,masa,balanza,peso,kilogramos,gramos","XC",1.017],
  "datos":["niños lanzan dados y arman un gráfico con bloques","probabilidad,azar,dados,grafico de barras,estadistica,datos,encuesta,graficos","X",1.0],
  "pintar":["niña pinta un paisaje","pintura,pintar,arte,artes visuales,paisaje,color,colores,obra de arte","A",1.006],
  "greda":["manos modelan un jarro de greda","greda,ceramica,artesania,modelar,escultura,arcilla","AH",1.008],
  "musica":["niños tocan guitarra, flauta y tambor","musica,instrumentos,instrumentos musicales,cancion,ritmo musical,melodia,flauta,guitarra","M",1.008],
  "computador":["estudiantes programan en un computador","computador,programacion,programar,tecnologia,robot,software,algoritmo","T",1.014],
  "puente":["estudiantes construyen un puente de madera","prototipo,construir,objeto tecnologico,puente,maqueta,diseño tecnologico","TC",1.014],
  "invernadero":["estudiantes cuidan plantas en el invernadero","invernadero,huerto,huerta,almacigo,germinacion,semillas,cultivo","CT",1.012],
  "mediacion":["dos compañeros se dan la mano para resolver un conflicto","conflicto,conflictos,resolucion de conflictos,mediacion,acuerdo,acuerdos,buen trato,convivencia","OHF",0.999],
  "inclusion":["niño en silla de ruedas juega con sus compañeros","inclusion,discapacidad,diversidad,silla de ruedas,juego limpio,respeto a las diferencias,todos jugamos","OFH",1.001],
  "consuelo":["niña consuela a una compañera triste","empatia,tristeza,bullying,acoso escolar,consolar,burlas,apoyo entre compañeros","O",0.999],
  "internet":["niño usa una tablet acompañado de su mamá","internet,redes sociales,ciberacoso,seguridad en internet,uso de pantallas,pantallas,ciudadania digital","OTL",0.994],
  "cena":["familia cena reunida","comida familiar,vida en familia,costumbres,tradiciones familiares","OH",0.996],
  "equipo":["compañeros arman juntos un rompecabezas","trabajo en equipo,colaboracion,cooperacion,colaborar,trabajo colaborativo,trabajar en grupo","OF",0.993]
};
const ESC_AS = [[/Ciencias|Biolog|Qu[ií]mica|F[ií]sica$/i, "C"], [/Educaci[oó]n F[ií]sica/i, "F"], [/Orientaci/i, "O"], [/Historia|Geograf|Ciudadan/i, "H"], [/Lengua|Literatura|Ingl[eé]s/i, "L"], [/Matem/i, "X"], [/Artes/i, "A"], [/M[uú]sica/i, "M"], [/Tecnolog/i, "T"]];
const escAsig = (a)=> (ESC_AS.find(([r])=> r.test(a || "")) || [0, ""])[1], ESC_URL = (k)=> `3d/e-${k}.webp`, hayEsc = (k)=> typeof k === "string" && Object.prototype.hasOwnProperty.call(ESCENAS, k.replace(/^e-/, "")), esEsc = (id)=> /^3d:e-/.test(String(id || ""));
const llanoE = (t)=> " " + sinT(t).replace(/[^a-z0-9]+/g, " ").trim() + " ";
/* Palabras de cada escena, sin tildes, y su asignatura */
const ESC_P = Object.entries(ESCENAS).map(([k, v])=> ({k, P:v[1].split(",").map(p=> llanoE(p)), as:v[2]}));
/* Escena cuyo tema aparece nombrado en la lámina. El título pesa más; un tema de varias palabras, más que una sola */
function escenaDe(tit, txt, asig, usadas){ const A = llanoE(tit), B = llanoE(txt), a = escAsig(asig); let m = null; ESC_P.forEach(({k, P, as})=>{ if((usadas && usadas.has(k)) || (a && !as.includes(a))) return; let n = 0; P.forEach(p=>{ const w = p.trim().split(" ").length; if(A.includes(p)) n += 3 * w; else if(B.includes(p)) n += 1.5 * w; }); if(n && (!m || n > m.n)) m = {k, n}; }); return m && m.n >= 1.5 ? m.k : ""; }
const ESC_K = (l)=> !["tarjetas","vf","clasifica","ordena"].includes(l.k);
/* Movimientos que tienen su propia escena */
const ESC_MOV = {correr:"carrera", cuerda:"cuerda", pelota:"futbol", lanzar:"pase", aro:"basquetbol", equilibrio:"viga", estirar:"elongacion", saltar:"salto", sentadilla:"sentadilla", estocada:"estocada", botar:"botar", arquero:"arquero", trepar:"trepar", tenis:"tenis", rueda:"rueda", respirar:"respirar", nadar:"nadar", twist:"baile", robot:"baile"};
/* Lista que recibe la IA: primero las de la asignatura */
const catEsc = (asig)=>{ const a = escAsig(asig); return Object.entries(ESCENAS).filter(([, v])=> !a || v[2].includes(a) || (a !== "X" && v[2].includes("O"))).map(([k, v])=> `${k}=${v[0]}`).join("; "); };
/* Temas en que nunca se buscan fotos en internet */
const DELIC = / (pubert|adolescen|sexual|menstrua|genital|reproductor|reproductive|reproduccion humana|human reproduction|espermat|ovari|ovulo|ovary|utero|uterus|vagina|pene |penis|testicul|testicle|mamas |senos |breast|embaraz|pregnan|parto|childbirth|desnud|nude|naked|body changes|cambios corporales|cambios fisicos|vello |body hair|puberty|teenage body|abuso|suicid|autoles|droga|drug|alcohol|violencia|violence)/;
const temaDelic = (...t)=>{ const P = typeof herrActual !== "undefined" && herrActual === "presenta" && PRES.doc, f = P ? null : st.ficha; return DELIC.test(llanoE(t.concat(P ? [P.tit, P.obj, (P.inds || []).join(" ")] : f ? [f.data.titulo, f.data.objetivo] : []).join(" "))); };
/* Pone las escenas que corresponden. R: las que eligió la IA {índice: clave} */
function ponEscenas(P, R, solo){ const us = new Set(P.laminas.map(l=> esEsc(l.pic) ? l.pic.slice(5) : "").filter(Boolean)); let n = 0; const pon = (l, k)=>{ us.add(k); l.pic = "3d:e-" + k; delete l.foto; n++; };
  const L = P.laminas.map((l, i)=> ({l, i})).filter(z=> (solo === undefined || z.i === solo) && ESC_K(z.l) && !z.l.fig && !z.l.foto && !z.l.pic);
  L.forEach(({l, i})=>{ const k = R && String(R[i] || "").replace(/^e-/, ""); if(k && hayEsc(k) && !us.has(k)) pon(l, k); });
  /* Primero las láminas que enseñan, después el objetivo y la portada. En una pregunta solo decide la IA: por las palabras podría delatar la respuesta */
  const or = (l)=> l.k === "objetivo" ? 2 : l.k === "portada" ? 1 : 0;
  L.filter(z=> !z.l.pic).sort((x, y)=> or(x.l) - or(y.l)).forEach(({l})=>{ const no = new Set([...us].concat(l.eno || [])), mv = l.mov && ESC_MOV[l.mov], po = l.k === "portada"; let k = "";
    if(mv && !no.has(mv)) k = mv; else if(po){ const t = l.tit + " " + P.tit, x = textoLam(l) + " " + (P.obj || ""); k = escenaDe(t, x, P.asig, no) || escenaDe(t, x, P.asig, new Set(l.eno || [])); } else if(!R && l.k !== "pregunta") k = escenaDe(l.tit, textoLam(l) + " " + (l.q || ""), P.asig, no);
    if(k) pon(l, k); else { const d = dibDe(l, P.asig); if(d && !P.laminas.some(x=> x.pic === d)) l.pic = d; } }); return n; }
/* La IA lee cada lámina y elige una escena, o ninguna */
async function escenasIA(P, solo){ const L = P.laminas.map((l, i)=> ({l, i})).filter(z=> (solo === undefined || z.i === solo) && ESC_K(z.l) && !z.l.fig && !z.l.foto && !z.l.pic); if(!ajustes.clave || !navigator.onLine || !L.length) return null; const no = new Set(P.laminas.map(l=> esEsc(l.pic) ? l.pic.slice(5) : "").filter(Boolean));
  try{ const r = extraerJSON(await Promise.race([llamarGemini(`Eres editor de material escolar en Chile. Presentación de ${P.asig}, ${P.curso}: "${P.tit}". ${P.obj ? `Objetivo: ${P.obj}` : ""}
Elige para cada lámina la ilustración que muestra justo lo que dice. Solo sirven estas (clave=lo que se ve):
${catEsc(P.asig)}
Láminas:
${L.map(z=> `${z.i}: ${z.l.k}. ${textoLam(z.l)}${(z.l.eno || []).length ? ` (no uses: ${z.l.eno.join(", ")})` : ""}`).join("\n")}
Reglas: sé estricto. Si un estudiante preguntaría qué tiene que ver la ilustración con la lámina, deja "" . Sin repetir claves${no.size ? ` y sin usar: ${[...no].join(", ")}` : ""}. En una pregunta, que no muestre la respuesta.
Responde SOLO con JSON: {"escenas":[{"i":0,"clave":"etapas"}]}`, null, {json:true}), espera(40000).then(()=>{ throw 0; })])), R = {}; (Array.isArray(r) ? r : r.escenas || []).forEach(x=>{ const l = P.laminas[+x.i]; if(l && !(l.eno || []).includes(String(x.clave))) R[+x.i] = String(x.clave || ""); }); return R; }catch(e){ return null; } }
