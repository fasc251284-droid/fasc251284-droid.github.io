/* Hojas de caligrafía por nivel. Contenido propio: cada hoja es una lista de actividades. */
(function(){
"use strict";
// letra: dibujos con su palabra, sílabas, palabras para copiar y una frase
const LET = {
 a:["🐝 abeja|🌳 árbol|✈️ avión","","ala, agua, amigo","Ana ama a su abuela."],
 e:["🐘 elefante|⭐ estrella|🏫 escuela","","eco, enero, espejo","Elena está en la escuela."],
 i:["🏝️ isla|⛪ iglesia|🧲 imán","","idea, invierno, iguana","Iván mira la isla."],
 o:["🐻 oso|🐑 oveja|👁️ ojo","","ola, oro, oreja","El oso come miel."],
 u:["🍇 uva|🦄 unicornio|1️⃣ uno","","uña, útil, universo","Úrsula come una uva."],
 l:["🌙 luna|🦁 león|✏️ lápiz","la le li lo lu","lana, lupa, limón","La luna ilumina la loma."],
 m:["🍎 manzana|🐒 mono|🦋 mariposa","ma me mi mo mu","mamá, mesa, mano","Mi mamá me mima."],
 p:["🦆 pato|🐶 perro|🍍 piña","pa pe pi po pu","papá, pelo, pila","Pepe pasea a su perro."],
 s:["☀️ sol|🐸 sapo|🪑 silla","sa se si so su","sopa, seda, semana","Susi sale a tomar sol."],
 d:["🎲 dado|🦷 diente|🐬 delfín","da de di do du","dedo, día, dulce","El delfín nada de día."],
 n:["☁️ nube|🍊 naranja|👃 nariz","na ne ni no nu","nido, nota, nuez","Nora mira una nube."],
 c:["🏠 casa|🐫 camello|🛏️ cama","ca co cu","copa, cuna, camino","Camila come en su casa."],
 t:["🍅 tomate|🐢 tortuga|☕ taza","ta te ti to tu","tela, tío, techo","La tortuga toma té."],
 f:["🌸 flor|🔥 fuego|🦭 foca","fa fe fi fo fu","foto, familia, fila","Felipe toma una foto."],
 r:["🐭 ratón|🌹 rosa|⌚ reloj","ra re ri ro ru","rama, río, ropa","Rosa rema en el río."],
 h:["🍦 helado|🐜 hormiga|🥚 huevo","ha he hi ho hu","hilo, hoja, humo","Hoy Hugo toma helado."],
 q:["🧀 queso|🦟 mosquito|🎿 esquí","que qui","quena, quinto, paquete","Quique quiere pan con queso."],
 j:["🦒 jirafa|🧼 jabón|🧃 jugo","ja je ji jo ju","jarro, joven, ojo","Julia juega con José."],
 g:["🐱 gato|🐛 gusano|🎸 guitarra","ga go gu gue gui","goma, agua, gorro","El gato Gaspar ganó."],
 b:["🚢 barco|🐳 ballena|👢 bota","ba be bi bo bu","boca, bebé, bote","Benito baja del bote."],
 z:["🦊 zorro|🥕 zanahoria|👞 zapato","za zo zu","taza, pozo, azul","El zorro come zanahoria."],
 ll:["🔑 llave|🌧️ lluvia|🦙 llama","lla lle lli llo llu","calle, silla, pollo","La lluvia llena la calle."],
 "ñ":["👦 niño|🕷️ araña|🍍 piña","ña ñe ñi ño ñu","año, baño, leña","El niño sueña con una montaña."],
 v:["🐮 vaca|🕯️ vela|🎻 violín","va ve vi vo vu","vaso, nave, uva","Valeria ve una vaca."],
 ch:["🍫 chocolate|🐷 chancho|🧥 chaqueta","cha che chi cho chu","leche, noche, ocho","El chancho duerme de noche."],
 y:["🪀 yoyó|👑 rey|🛥️ yate","ya ye yi yo yu","yema, yeso, payaso","Yo juego con mi yoyó."],
 k:["🥝 kiwi|🐨 koala|🥋 karate","ka ke ki ko ku","kilo, kayak, kínder","Karina come kiwi."],
 w:["🧇 waffle|📶 wifi","wa we wi wo","web, windsurf, kiwi","Walter come un waffle."],
 x:["🚕 taxi|🥊 boxeo|🎷 saxofón","xa xe xi xo xu","examen, texto, éxito","Ximena viaja en taxi."]};
const GRU = {
 bl:["blanco, blusa, tabla, pueblo","Pablo pinta de blanco la tabla."], br:["brazo, brisa, libro, cabra","La cabra come las hojas del libro."],
 cl:["clase, clavo, bicicleta, clima","Clara va en bicicleta a su clase."], cr:["crema, cruz, recreo, escribir","Cristina escribe en el recreo."],
 dr:["dragón, ladrillo, piedra, padre","Mi padre levanta una piedra."], fl:["flor, flauta, flecha, reflejo","Flavia toca la flauta entre las flores."],
 fr:["fruta, frío, frase, cofre","Francisco guarda la fruta del frío."], gl:["globo, iglesia, regla, siglo","Gloria infla un globo gigante."],
 gr:["grillo, tigre, negro, grande","El tigre negro es muy grande."], pl:["plato, pluma, playa, planta","La pluma vuela sobre la playa."],
 pr:["primo, prado, premio, compra","Mi primo ganó el primer premio."], tr:["tren, trigo, estrella, cuatro","El tren cruza el campo de trigo."]};
const VOC = ["a","e","i","o","u"], ORD = "a b c ch d e f g h i j k l ll m n ñ o p q r s t u v w x y z".split(" ");
const MAY = (l)=> l.length > 1 ? l[0].toUpperCase() + l.slice(1) : l.toUpperCase();
const dib = (l)=> LET[l][0].split("|").map(x=>{ const i = x.indexOf(" "); return [x.slice(0, i), x.slice(i + 1)]; });
const otras = (l)=> ["a","o","m","n","p","b","d","s","l","e"].filter(x=> x !== l).slice(0, 5);
const LETRA = (l, niv)=>{ const [, sil, pal, fra] = LET[l], M = MAY(l), D = dib(l), b = [{t:"conoce", l:[M, l], d:D}];
  if(niv !== "2") b.push({t:"pinta", i:`Pinta los círculos que tienen la letra ${l}.`, l, o:otras(l)});
  if(niv === "pk"){ b.push({t:"repasa", i:"Repasa la letra. Empieza siempre desde arriba.", x:[l, M], n:1}); b.push({t:"colorea", i:"Nombra cada dibujo y colorea la letra con que empieza.", d:D, l}); return {n:l.length > 1 ? M : M + " " + l, tit:`Letra ${M} ${l}`, b}; }
  b.push({t:"repasa", i:"Repasa y sigue sin ayuda.", x:niv === "2" ? [M + l] : [l, M], n:1});
  if(sil && niv !== "2") b.push({t:"repasa", i:"Repasa las sílabas, léelas en voz alta y escríbelas.", x:[sil], solo:1, n:1});
  b.push({t:"dibujos", i:"Escribe el nombre de cada dibujo.", d:D, guia:niv === "k" || niv === "1"});
  if(niv !== "k") b.push({t:"repasa", i:"Copia las palabras.", x:pal.split(", "), n:0, uno:1});
  if(niv === "2") b.push({t:"alfabeto", i:"Escribe las palabras en orden alfabético.", x:[...D.map(d=>d[1]), ...pal.split(", ")].slice(0, 5)});
  b.push({t:"repasa", i:"Repasa la oración y luego cópiala.", x:[fra], solo:1, n:1});
  if(niv !== "k") b.push({t:"escribe", i:`Inventa una oración que lleve la palabra «${D[0][1]}».`, n:2});
  return {n:M + " " + l, tit:`Letra ${M} ${l}`, b}; };
const GRUPO = (g)=>{ const [p, f] = GRU[g], P = p.split(", "); return {n:g, tit:`Grupo consonántico ${g}`, b:[{t:"repasa", i:"Repasa las sílabas, léelas en voz alta y escríbelas.", x:[["a","e","i","o","u"].map(v=> g + v).join(" ")], solo:1, n:1}, {t:"repasa", i:"Copia las palabras.", x:P, n:0, uno:1},
  {t:"pares", i:"Separa cada palabra en sílabas con un guion.", x:P}, {t:"repasa", i:"Repasa la oración y luego cópiala.", x:[f], solo:1, n:1}, {t:"escribe", i:`Escribe una oración con dos palabras que tengan ${g}.`, n:2}]}; };
const h = (n, ...b)=>({n, tit:n, b}), lee = (x)=>({t:"regla", x}), pares = (i, x)=>({t:"pares", i, x:x.split("|")}), copia = (i, x)=>({t:"repasa", i, x:x.split(", "), n:0, uno:1}), frase = (x)=>({t:"repasa", i:"Repasa la oración y luego cópiala.", x:[x], solo:1, n:1}),
  clas = (i, c, x)=>({t:"clasifica", i, c:c.split("|"), x:x.split(", ")}), esc_ = (i, n)=>({t:"escribe", i, n:n || 3}), une = (i, a, b)=>({t:"une", i, a:a.split("|"), b:b.split("|")}), comp = (i, x)=>({t:"completa", i, x:x.split("|")}), txt = (tit, x)=>({t:"texto", tit, x}), preg = (x)=>({t:"preguntas", i:"Responde con oraciones completas.", x:x.split("|")});
const TRAZ = (n, i, ps)=>({n, tit:"Trazos: " + n.toLowerCase(), b:[...ps, ps[0], ps[1]].map((p, k)=>({t:"trazo", i:k ? "" : i, p}))});

window.NIVELES_CAL = {
 pk:{n:"Prekínder", largo:"Prekínder", tam:"grande", g:[
   {n:"Trazos", ancho:1, h:[TRAZ("Líneas rectas","Une desde el punto verde hasta el rojo sin levantar el lápiz.",["vert","horiz","vert","horiz","incl"]), TRAZ("Puntas y olas","Sigue el camino desde el punto verde hasta el rojo.",["zigzag","olas","zigzag2","olas2","almena"]), TRAZ("Curvas y bucles","Sigue el camino desde el punto verde hasta el rojo.",["arcos","copas","bucles","bucles2","olas"]), TRAZ("Figuras","Repasa cada figura y después píntala.",["circ","cuad","tria","circ","cuad"])]},
   {n:"Vocales", h:VOC.map(l=> LETRA(l, "pk"))}, {n:"M y P", h:["m","p"].map(l=> LETRA(l, "pk"))}]},
 k:{n:"Kínder", largo:"Kínder", tam:"grande", g:[
   {n:"Trazos", ancho:1, h:[TRAZ("Repaso de trazos","Sigue el camino desde el punto verde hasta el rojo.",["olas","bucles","zigzag","arcos","almena"]), TRAZ("Trazos de la ligada","Traza sin levantar el lápiz: preparan la letra ligada.",["bucles","copas","bucles2","olas2","arcos"])]},
   {n:"Vocales", h:VOC.map(l=> LETRA(l, "k"))}, {n:"Consonantes", h:["m","p","s","l","t"].map(l=> LETRA(l, "k"))}]},
 "1":{n:"1°", largo:"1° básico", tam:"grande", g:[
   {n:"Vocales", h:VOC.map(l=> LETRA(l, "1"))}, {n:"Consonantes, 1er semestre", h:"l m p s d n c t f r h q j g b".split(" ").map(l=> LETRA(l, "1"))},
   {n:"Consonantes, 2° semestre", h:"z ll ñ v ch y k w x".split(" ").map(l=> LETRA(l, "1"))}, {n:"Grupos consonánticos", h:Object.keys(GRU).map(GRUPO)},
   {n:"Oraciones", ancho:1, h:[
     h("Ordeno oraciones", {t:"ordena", i:"Ordena las palabras y escribe la oración.", x:["gato / leche / toma / El","juega / Ana / la / con / pelota","una / Veo / amarilla / flor","patio / corremos / el / En"]}, esc_("Escribe una oración sobre tu familia.", 2)),
     h("Signos ¿? y ¡!", lee("Los signos ¿? se usan para preguntar. Los signos ¡! se usan para mostrar alegría, sorpresa o enojo. Siempre van dos: uno abre y el otro cierra."), {t:"repasa", i:"Repasa y luego copia.", x:["¿Cómo te llamas?","¡Qué lindo día!"], solo:1, n:1}, esc_("Escribe una pregunta para un amigo o una amiga.", 1), esc_("Escribe una exclamación.", 1))]}]},
 "2":{n:"2°", largo:"2° básico", tam:"mediana", g:[
   {n:"Abecedario", h:ORD.map(l=> LETRA(l, "2"))}, {n:"Grupos consonánticos", h:Object.keys(GRU).map(GRUPO)},
   {n:"Palabras y oraciones", ancho:1, h:[
     h("Separo en sílabas", lee("Una sílaba se dice en un solo golpe de voz: ma-ri-po-sa tiene cuatro."), pares("Separa en sílabas con un guion.", "ventana|flauta|lluvia|camión|zapato|pueblo"), frase("La lluvia moja la ventana.")),
     h("Sustantivos", lee("El sustantivo común nombra en general (perro, ciudad). El sustantivo propio nombra a alguien o algo en particular y empieza con mayúscula (Toby, Valdivia)."), clas("Escribe cada palabra donde corresponde.", "Sustantivo común|Sustantivo propio", "río, Chile, niña, Camila, montaña, Los Lagos, perro, Pedro"), frase("Camila vive cerca del río.")),
     h("Uno o muchos", lee("Una palabra está en singular si nombra a uno, y en plural si nombra a varios."), pares("Escribe el plural.", "el lápiz|la flor|el pez|la hoja|el ratón|la luz"), frase("Los peces nadan bajo la luz.")),
     h("Creo oraciones", {t:"imagina", i:"Mira los dibujos y escribe una oración con ellos.", x:["🐶 ⚽ 🌳","👧 📖 🏠","👦 🚲 ☀️","👵 🍰 🐱"]}),
     h("Leo y comprendo", txt("La huerta de Emilia","Emilia tiene una huerta detrás de su casa. Todas las tardes riega las lechugas y los tomates con su abuelo. Un día encontró un caracol comiendo una hoja. En vez de enojarse, lo llevó con cuidado al pasto."), preg("¿Con quién riega Emilia la huerta?|¿Qué encontró un día?|¿Qué habrías hecho tú?"))]}]},
 "3":{n:"3°", largo:"3° básico", tam:"chica", g:[
   {n:"Ortografía", ancho:1, h:[
     h("Uso de b y v", lee("Se escribe b antes de l y r (blanco, brazo) y después de m (también). Se escribe v después de n (invierno)."), comp("Completa con b o v y copia la palabra.", "ca_ra|in_ierno|som_rero|ha_lar|en_iar|_razo"), copia("Copia las palabras.", "cambio, enviar, pueblo, tranvía"), frase("En invierno uso sombrero y bufanda.")),
     h("Uso de c, s y z", lee("Las palabras que terminan en z cambian a c en plural: lápiz, lápices. Los diminutivos terminan en -cito o -ito: camioncito, casita."), pares("Escribe el plural.", "pez|nuez|cruz|feliz|raíz|voz"), copia("Copia las palabras.", "cocina, sonrisa, zapato, cabeza"), frase("Los peces felices nadan veloces.")),
     h("Uso de g y j", lee("Ante e, i la g suena como j (gente, girar). Para que suene suave se agrega u: guerra, guiso."), comp("Completa con g, j o gu y copia la palabra.", "_irafa|_ente|_itarra|via_e|má_ico|ju_ete"), copia("Copia las palabras.", "jirafa, gigante, hoguera, jengibre"), frase("El gigante juega con la guitarra.")),
     h("Uso de h", lee("La h no suena, pero se escribe. Llevan h las palabras que empiezan con hue-, hie- y hui-: huevo, hielo, huir."), clas("Ordena las palabras en su familia.", "Familia de hoja|Familia de hielo", "hojear, helado, hojarasca, helar, hojita, hielera"), copia("Copia las palabras.", "huerta, almohada, zanahoria, hierba"), frase("La hormiga lleva una hoja a la huerta.")),
     h("Uso de r y rr", lee("El sonido fuerte se escribe rr entre vocales (perro) y r al comienzo o después de l, n, s (rosa, alrededor, Enrique)."), comp("Completa con r o rr y copia la palabra.", "ca_etera|en_edo|gue_a|al_ededor|to_e|son_isa"), copia("Copia las palabras.", "carretera, sonrisa, barro, honrado"), frase("El perro corre alrededor de la torre."))]},
   {n:"Vocabulario", ancho:1, h:[
     h("Prefijos", lee("El prefijo va al comienzo de la palabra y cambia su significado: des- (lo contrario), re- (otra vez), in- o im- (no)."), pares("Agrega des-, re-, in- o im- y escribe la palabra nueva.", "hacer|posible|leer|ordenar|visible|abrigar"), frase("Es imposible deshacer ese nudo.")),
     h("Sufijos", lee("El sufijo va al final: -ito (pequeño), -ero (oficio), -oso (que tiene mucho)."), pares("Forma una palabra con -ito, -ero u -oso.", "pan|perro|cariño|zapato|libro|sabor"), frase("El panadero prepara un pan sabroso.")),
     h("Comparaciones", lee("Comparar es decir que algo se parece a otra cosa usando «como»: rápido como el viento."), une("Une para formar comparaciones.", "Blanco como|Dulce como|Lento como|Alto como", "la miel|una tortuga|la nieve|un árbol"), esc_("Inventa dos comparaciones sobre tu mejor amigo o amiga.", 3), frase("Sus ojos brillan como estrellas."))]},
   {n:"Textos", ancho:1, h:[
     h("Leo un cuento", txt("El volantín perdido","A Tomás se le cortó el hilo y su volantín voló sobre los techos. Lo buscó toda la tarde. Cuando ya se iba, escuchó una risa: una niña lo traía en la mano. «Cayó en mi patio», dijo ella. Desde ese día elevan el volantín juntos."), preg("¿Por qué se perdió el volantín?|¿Quién lo encontró?|¿Cómo termina la historia?")),
     h("Escribo una carta", lee("Una carta lleva lugar y fecha, saludo, mensaje, despedida y firma."), esc_("Lugar y fecha", 1), esc_("Saludo", 1), esc_("Mensaje: cuenta algo que te pasó esta semana.", 5), esc_("Despedida y firma", 2)),
     h("Escribo instrucciones", lee("Las instrucciones dicen qué hacer, paso a paso y en orden: primero, luego, después, por último."), esc_("¿Qué vas a enseñar a hacer? ¿Qué se necesita?", 2), esc_("Escribe los pasos.", 6))]}]},
 "4":{n:"4°", largo:"4° básico", tam:"chica", g:[
   {n:"Ortografía", ancho:1, h:[
     h("Sílaba tónica", lee("La sílaba tónica es la que suena más fuerte: pe-LO-ta. Todas las palabras tienen una, aunque no lleven tilde."), pares("Separa en sílabas y subraya la sílaba tónica.", "camión|árbol|pájaro|ventana|reloj|música"), frase("El pájaro cantó en el árbol.")),
     h("Agudas, graves y esdrújulas", lee("Aguda: la fuerza va en la última sílaba. Grave: en la penúltima. Esdrújula: en la antepenúltima, y siempre lleva tilde."), clas("Clasifica las palabras.", "Aguda|Grave|Esdrújula", "corazón, lápiz, médico, papel, mesa, brújula, jardín, árbol, sábana"), frase("El médico guardó el lápiz en su maletín.")),
     h("Haber, a ver", lee("«Haber» es un verbo: Va a haber una fiesta. «A ver» se usa para mirar o comprobar: Vamos a ver el partido."), comp("Completa con haber o a ver y copia.", "Va a ___ pan.|Vamos ___ el mar.|Debe ___ una salida."), esc_("Escribe una oración con cada una.", 4)),
     h("Ha, a, ah", lee("«Ha» acompaña a un verbo: ha llegado. «A» indica dirección o tiempo: voy a casa. «¡Ah!» expresa sorpresa."), comp("Completa con ha, a o ah y copia.", "Ella ___ ganado.|Voy ___ la plaza.|¡___, era eso!"), esc_("Escribe una oración con cada una.", 4))]},
   {n:"Gramática y vocabulario", ancho:1, h:[
     h("Sustantivo, adjetivo y verbo", lee("El sustantivo nombra, el adjetivo describe y el verbo indica una acción."), clas("Clasifica las palabras.", "Sustantivo|Adjetivo|Verbo", "lluvia, correr, fría, bosque, cantar, verde, puente, alegre, saltar"), frase("La lluvia fría cae sobre el bosque verde."), esc_("Escribe una oración que tenga sustantivo, adjetivo y verbo.", 2)),
     h("Familia de palabras", lee("Las palabras de una misma familia comparten la raíz y se relacionan en su significado: mar, marino, marea."), pares("Escribe dos palabras de la misma familia.", "flor|pan|tierra|libro|agua"), frase("El florista regó las flores del florero.")),
     h("Campo semántico", lee("Un campo semántico reúne palabras de un mismo tema: olla, sartén y cuchara son de la cocina."), clas("Ordena las palabras por tema.", "Deporte|Naturaleza|Escuela", "cancha, bosque, cuaderno, arco, volcán, pizarra, árbitro, laguna, recreo"), esc_("Escribe un párrafo corto con tres palabras de un mismo tema.", 4))]},
   {n:"Textos", ancho:1, h:[
     h("Leo y comprendo", txt("El huemul","El huemul es un ciervo que vive en las montañas del sur de Chile y Argentina. Tiene el pelaje grueso, que lo protege del frío, y patas firmes para caminar entre las rocas. Se alimenta de hojas y brotes. Hoy quedan pocos, por eso está protegido. También aparece en el escudo nacional."), preg("¿Dónde vive el huemul?|¿Para qué le sirve su pelaje?|¿Por qué debemos cuidarlo?")),
     h("Escribo una noticia", lee("Una noticia informa un hecho reciente: qué pasó, quién participó, cuándo, dónde y por qué."), esc_("Titular", 1), esc_("¿Qué pasó, quién, cuándo y dónde?", 4), esc_("¿Por qué ocurrió o cómo terminó?", 3)),
     h("Escribo un cuento", esc_("Inicio: ¿quién es el personaje y dónde está?", 3), esc_("Desarrollo: ¿qué problema aparece?", 4), esc_("Final: ¿cómo se resuelve?", 3))]}]},
 "5":{n:"5°", largo:"5° básico", tam:"chica", g:[
   {n:"Ortografía", ancho:1, h:[
     h("Diptongo e hiato", lee("Hay diptongo cuando dos vocales seguidas quedan en la misma sílaba (puer-ta). Hay hiato cuando quedan en sílabas distintas (ma-re-a, dí-a)."), pares("Separa en sílabas.", "ciudad|poeta|río|cuento"), clas("Clasifica las palabras.", "Diptongo|Hiato", "ciudad, poeta, río, cuento, teatro, baúl"), frase("La poeta leyó un cuento en el teatro.")),
     h("Reglas de acentuación", lee("Aguda: tilde si termina en n, s o vocal. Grave: tilde si no termina en n, s ni vocal. Esdrújula: siempre lleva tilde."), pares("Escribe la palabra con tilde si corresponde.", "camion|arbol|pared|musica|cancion"), clas("Clasifica las palabras.", "Aguda|Grave|Esdrújula", "compás, césped, número, ciudad, joven, cálido"), frase("El último árbol del jardín floreció.")),
     h("Uso de la coma", lee("La coma separa los elementos de una enumeración. Antes del último se usa y, no coma."), pares("Copia la oración y pon las comas.", "Compré pan leche y queso.|Juego salto y corro.|Es alto ágil y veloz."), esc_("Escribe una enumeración con lo que llevarías a un campamento.", 3), frase("Llevé agua, fruta, abrigo y linterna."))]},
   {n:"Gramática y vocabulario", ancho:1, h:[
     h("Verbos regulares", lee("Un verbo regular mantiene su raíz al conjugarse: cantar, canto, canté, cantaré."), pares("Escribe el verbo en pasado (yo).", "saltar|comer|vivir|correr|estudiar"), pares("Escribe el verbo en futuro (nosotros).", "jugar|leer|escribir"), frase("Ayer corrí y mañana correremos juntos.")),
     h("Prefijos y sufijos", lee("Los prefijos van antes de la raíz (sub-, inter-, anti-). Los sufijos van después (-ista, -able, -ción)."), pares("Forma una palabra nueva y escríbela.", "marino|deporte|lavar|nacional|crear"), frase("El deportista viajó a otro país."), esc_("Usa dos de tus palabras en una oración.", 2))]},
   {n:"Textos", ancho:1, h:[
     h("Leo y comprendo", txt("El bosque valdiviano","En el sur de Chile crece uno de los pocos bosques lluviosos templados del mundo. La humedad permite que musgos, helechos y enredaderas cubran los troncos. Allí viven el pudú, el monito del monte y el chucao. El monito del monte ayuda a que el bosque se renueve, porque come frutos y reparte sus semillas."), preg("¿Por qué hay tantos musgos y helechos?|¿Cómo ayuda el monito del monte al bosque?|¿Qué idea resume mejor el texto?")),
     h("Escribo mi opinión", lee("Una opinión se defiende con razones. Usa porque, además y por eso."), esc_("Mi opinión: ¿el recreo debería ser más largo?", 2), esc_("Mis razones", 5), esc_("Conclusión", 2)),
     h("Escribo una biografía", esc_("¿Sobre quién escribirás? ¿Dónde y cuándo nació?", 2), esc_("Hechos importantes de su vida", 5), esc_("¿Por qué es importante para ti?", 2))]}]},
 "6":{n:"6°", largo:"6° básico", tam:"chica", g:[
   {n:"Ortografía", ancho:1, h:[
     h("Tilde diacrítica", lee("La tilde diacrítica distingue palabras que se escriben igual: tú (persona) y tu (posesión); él y el; sí y si; más y mas; té y te."), comp("Completa con la palabra correcta y copia.", "___ (tú / tu) eres mi amigo.|Ese es ___ (tú / tu) lápiz.|Dijo que ___ (sí / si) vendrá.|Quiero ___ (más / mas) agua."), frase("Él dijo que sí quiere más té."), esc_("Escribe una oración con «él» y otra con «el».", 2)),
     h("Acentuación", lee("Aguda: tilde si termina en n, s o vocal. Grave: tilde si no termina en n, s ni vocal. Esdrújulas y sobreesdrújulas: siempre."), pares("Escribe la palabra con tilde si corresponde.", "telefono|jamas|dificil|examen|digamelo|reloj"), clas("Clasifica las palabras.", "Aguda|Grave|Esdrújula", "veloz, fútbol, océano, además, imagen, técnica")),
     h("Tilde de hiato", lee("Cuando una vocal cerrada tónica (í, ú) va junto a una abierta, lleva tilde siempre: país, baúl, sonreír."), pares("Escribe la palabra con la tilde que falta.", "rio|maiz|ataud|alegria|oido|raiz"), frase("Todavía oía la melodía del país."), esc_("Escribe dos oraciones con palabras de la lista.", 2))]},
   {n:"Gramática y vocabulario", ancho:1, h:[
     h("Verbos irregulares", lee("Un verbo irregular cambia su raíz o su terminación al conjugarse: poder, puedo, pude."), pares("Escribe el verbo en pasado (yo).", "poder|traer|hacer|decir|andar|conducir"), frase("Anduve por el cerro y traje flores.")),
     h("Sinónimos y antónimos", lee("Los sinónimos tienen un significado parecido. Los antónimos significan lo contrario."), pares("Escribe un sinónimo.", "veloz|contento|comenzar"), pares("Escribe un antónimo.", "valiente|escaso|recordar"), une("Une cada palabra con su antónimo.", "generoso|profundo|encender|permitir", "apagar|prohibir|egoísta|superficial")),
     h("Conectores", lee("Los conectores unen ideas: además (agrega), pero y sin embargo (contrastan), porque (causa), por lo tanto (consecuencia)."), comp("Completa con un conector y copia.", "Llovía, ___ jugamos.|No fui ___ estaba enfermo.|Entrené, ___ mejoré."), esc_("Escribe un párrafo sobre tu deporte favorito con tres conectores.", 5)),
     h("Raíces y afijos", lee("Conocer la raíz ayuda a entender palabras nuevas: bio- (vida), tele- (lejos), -logía (estudio), -metro (medida)."), une("Une cada palabra con su significado.", "biología|telescopio|termómetro|autobiografía", "mide la temperatura|estudio de la vida|la propia vida escrita|sirve para ver lejos"), copia("Copia las palabras.", "biología, telescopio, termómetro, geografía"), esc_("Inventa una palabra con estas raíces y explica qué significa.", 3))]},
   {n:"Textos", ancho:1, h:[
     h("Leo y comprendo", txt("Moverse también ayuda a aprender","Cuando hacemos actividad física, el corazón late más rápido y llega más sangre al cerebro. Muchas personas notan que después de moverse se concentran mejor y se sienten de mejor ánimo. No hace falta ser deportista: caminar, bailar o jugar en el recreo también cuenta. Lo importante es moverse todos los días."), preg("¿Qué le pasa al cuerpo cuando nos movemos?|¿Cuál es la idea principal del texto?|¿Estás de acuerdo con el autor? ¿Por qué?")),
     h("Escribo un texto argumentativo", lee("Presenta tu opinión, da razones con ejemplos y termina con una conclusión."), esc_("Mi postura: ¿se deberían usar celulares en el colegio?", 2), esc_("Razones y ejemplos", 6), esc_("Conclusión", 2)),
     h("Escribo un comentario", esc_("¿Qué libro o película comentarás? ¿De qué trata?", 4), esc_("¿Qué te gustó o no te gustó, y por qué?", 4), esc_("¿A quién se lo recomendarías?", 2))]}]}
};
})();
