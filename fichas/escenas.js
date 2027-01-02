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
  "diario":["adolescente escribe en su diario","diario de vida,diario personal,reflexiono,escribir lo que siento,autoconocimiento,identidad","OL",0.999],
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
  "excursion":["estudiantes caminan por un sendero con mochila","excursion,senderismo,aire libre,vida en la naturaleza,caminata,entorno natural,cerro","FCH",1.0],
  "viga":["niña en equilibrio sobre una viga","equilibrio,viga,estabilidad,habilidades motrices de estabilidad","F",0.994],
  "bicicleta":["niño anda en bicicleta con casco","bicicleta,ciclovia,casco,transporte sustentable,vida activa","FCO",1.0],
  "salto":["niño salta hacia adelante","saltar,saltos,salto horizontal,salto con los pies juntos","F",1.001],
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
  "abejorro":["abejorro poliniza una flor","polinizacion,polinizador,polinizadores,abeja,abejorro","C",0.993],
  "estados":["hielo, agua líquida y vapor","estados de la materia,estados del agua,solido liquido,evaporacion,fusion,cambios de estado,vapor","C",1.007],
  "renovable":["turbinas eólicas y paneles solares","energia renovable,energias renovables,energia solar,energia eolica,energia limpia,paneles solares","CHT",1.009],
  "experimento":["estudiantes con antiparras hacen un experimento","experimento,laboratorio,metodo cientifico,investigacion cientifica,mezclas,hipotesis,seguridad en el laboratorio","C",0.979],
  "iman":["imán atrae clips y clavos","iman,imanes,magnetismo,fuerza magnetica,atraccion","C",0.972],
  "reciclar":["niños separan basura en contenedores","reciclar,reciclaje,basura,residuos,reutilizar,medioambiente,cuidado del planeta","CHTO",0.98],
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
  "debate":["dos estudiantes debaten frente al curso","debate,debatir,argumentar,argumentos,argumentacion,opinion","LHO",0.987],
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
  "musica":["niños tocan guitarra, flauta y tambor","musica,instrumentos,instrumentos musicales,cancion,ritmo musical,melodia","M",1.008],
  "computador":["estudiantes programan en un computador","computador,programacion,programar,tecnologia,robot,software,algoritmo","T",1.014],
  "puente":["estudiantes construyen un puente de madera","prototipo,construir,objeto tecnologico,puente,diseño tecnologico","TC",1.014],
  "invernadero":["estudiantes cuidan plantas en el invernadero","invernadero,huerto,huerta,almacigo,semillas,cultivo","CT",1.012],
  "mediacion":["dos compañeros se dan la mano para resolver un conflicto","conflicto,conflictos,resolucion de conflictos,mediacion,acuerdo,acuerdos,buen trato,convivencia","OHF",0.999],
  "inclusion":["niño en silla de ruedas juega con sus compañeros","inclusion,discapacidad,diversidad,silla de ruedas,respeto a las diferencias,todos jugamos","OFH",1.001],
  "consuelo":["niña consuela a una compañera triste","empatia,tristeza,bullying,acoso escolar,consolar,burlas,apoyo entre compañeros","O",0.999],
  "internet":["niño usa una tablet acompañado de su mamá","internet,redes sociales,ciberacoso,seguridad en internet,uso de pantallas,pantallas,ciudadania digital","OTL",0.994],
  "cena":["familia cena reunida","comida familiar,vida en familia,costumbres,tradiciones familiares","OH",0.996],
  "equipo":["compañeros arman juntos un rompecabezas","trabajo en equipo,colaboracion,cooperacion,colaborar,trabajo colaborativo,trabajar en grupo","OF",0.993],
  "vacuna":["enfermera vacuna a un niño en el brazo","vacuna,vacunas,vacunacion,vacunarse,inmunidad,prevencion de enfermedades","CO",1.0],
  "bloqueador":["niña se pone bloqueador solar y usa sombrero","bloqueador,bloqueador solar,proteccion solar,rayos uv,radiacion solar,cuidado del sol","COF",0.993],
  "desayuno":["desayuno con leche, pan integral, palta, huevo y fruta","desayuno,colacion,colacion saludable,colaciones saludables,breakfast","COFL",1.001],
  "autoestima":["adolescente sonríe con confianza frente al espejo","autoestima,confianza en mi,aceptarme,imagen corporal,me quiero,autoconcepto","CO",0.996],
  "no-fumar":["adolescente rechaza un cigarrillo","tabaco,cigarrillo,cigarro,fumar,tabaquismo,decir que no,consumo de tabaco,conductas de riesgo","COF",1.001],
  "plancha":["niño hace una plancha en colchoneta","plancha,plancha abdominal,tabla isometrica,zona media,core","F",0.997],
  "abdominales":["niño hace abdominales","abdominales,abdominal","F",0.993],
  "relevo":["dos corredores se entregan el testimonio","relevo,relevos,carrera de relevos,testimonio,posta,postas","F",0.994],
  "conos":["niño corre en zigzag entre conos","agilidad,zigzag,conos,cambio de direccion,cambios de direccion,esquivar","F",0.993],
  "balonmano":["niño lanza al arco de balonmano","balonmano,handball,lanzar al arco,tiro al arco con la mano","F",0.99],
  "tirar-cuerda":["dos equipos tiran la cuerda","tirar la cuerda,tira y afloja,juego de fuerza,cinchada","FH",0.99],
  "volantin":["niño eleva un volantín","volantin,volantines,elevar volantines,encumbrar","FHC",1.0],
  "trompo":["niña hace bailar un trompo","trompo,trompos,juegos tipicos,juegos tradicionales,juguetes tradicionales","FHL",0.996],
  "luche":["niña juega al luche","luche,rayuela,saltar en un pie,juegos de patio","FHX",1.075],
  "sacos":["niños en una carrera de sacos","carrera de sacos,carrera en sacos,ensacados,juegos criollos","FH",0.996],
  "orientacion":["niños se orientan con mapa y brújula en el bosque","brujula,orientacion espacial,deporte de orientacion,puntos cardinales,rosa de los vientos,leer un mapa","FH",0.991],
  "campamento":["niños arman una carpa junto a un lago","campamento,acampar,carpa,vida al aire libre","FO",0.996],
  "mariposa":["etapas de la mariposa: huevos, oruga, crisálida y adulta","mariposa,metamorfosis,oruga,crisalida,ciclo de vida,ciclos de vida","C",0.999],
  "gallina":["huevo, pollito naciendo, pollito y gallina","gallina,pollito,pollitos,oviparo,oviparos,nacen de un huevo","C",0.996],
  "vertebrados":["pez, rana, lagartija, ave y perro: animales vertebrados","vertebrado,vertebrados,mamiferos,reptiles,anfibios,aves y peces,clasificacion de los animales,con columna vertebral","C",0.996],
  "invertebrados":["caracol, araña, escarabajo, lombriz y cangrejo: invertebrados","invertebrado,invertebrados,aracnidos,crustaceos,moluscos,anelidos,sin columna vertebral,insectos","C",0.994],
  "germinacion":["un poroto germina bajo tierra en cuatro etapas","germinacion,germina,germinar,crecimiento de la planta,ciclo de vida de la planta,semilla","C",0.988],
  "granja":["vaca, oveja, chancho y gallina en el campo","granja,animales de la granja,ganaderia,farm,farm animals,animales domesticos","CHL",1.047],
  "sombra":["niña hace una sombra con una linterna","sombra,sombras,luz y sombra,propagacion de la luz,la luz viaja,fuente luminosa","CA",1.0],
  "sonido":["niño toca un tambor que vibra","sonido,sonidos,vibracion,vibraciones,ondas sonoras,tambor,percusion","CM",0.999],
  "palanca":["dos niños en un balancín, ejemplo de palanca","palanca,palancas,balancin,maquina simple,maquinas simples,punto de apoyo","CT",0.988],
  "fuerza":["niño empuja una caja pesada","fuerza,fuerzas,empujar,roce,fuerza de roce,empuje","C",0.99],
  "microscopio":["estudiante observa por el microscopio","microscopio,observacion cientifica,microbios,cientifica,cientificos","C",0.994],
  "ahorro-agua":["niño cierra la llave mientras se cepilla los dientes","ahorrar agua,ahorro de agua,cuidar el agua,cuidado del agua,cerrar la llave,uso responsable del agua,escasez de agua,sequia","CHOT",0.983],
  "contaminacion":["fábricas con humo y un río sucio","contaminacion,contaminacion del aire,contaminacion del agua,gases contaminantes,impacto ambiental,cambio climatico","CHT",0.99],
  "incendio":["bomberos apagan un incendio forestal","incendio,incendios,incendio forestal,incendios forestales,bombero,bomberos","CHO",0.999],
  "limpiar-playa":["niños recogen plásticos en la playa","recoger basura,limpieza de playas,plasticos,plastico en el mar,voluntariado,voluntarios","CHO",0.99],
  "telescopio":["niña mira la Vía Láctea con un telescopio","telescopio,estrellas,via lactea,galaxia,galaxias,astronomia,observatorio,cielo nocturno,universo","C",0.994],
  "huemul":["huemul en un bosque de la Patagonia","huemul,peligro de extincion,especies en peligro,animales en extincion,conservacion","CH",1.011],
  "pinguinos":["pingüinos en la Antártica","pinguino,pinguinos,antartica,antartida,territorio antartico,zona polar,clima polar","CH",1.011],
  "glaciar":["glaciar que se desprende en un lago","glaciar,glaciares,deshielo,campos de hielo,hielo milenario,derretimiento","CH",1.008],
  "desierto-florido":["flores rosadas en el desierto florido","desierto florido,norte chico","CH",1.009],
  "humedal":["cisnes de cuello negro en un humedal","humedal,humedales,cisne,cisnes,cisne de cuello negro,aves nativas","CH",1.067],
  "valparaiso":["cerros, casas de colores y ascensor de Valparaíso","valparaiso,ascensor,ciudad puerto,patrimonio,patrimonio cultural","H",1.006],
  "palafitos":["palafitos de colores en Chiloé","palafito,palafitos,chiloe,isla grande de chiloe","H",1.006],
  "pescadores":["pescadores descargan peces en una caleta","pesca,pescador,pescadores,caleta,recursos del mar,pesca artesanal","H",1.005],
  "mineria":["mina de cobre a cielo abierto con un camión gigante","mineria,cobre,mina,mineral,minerales,recursos no renovables","HC",1.003],
  "vina":["mujer cosecha uvas en una viña","viña,uva,uvas,vendimia,zona central,valle central","H",1.005],
  "piramides":["pirámides y esfinge de Egipto","egipto,egipcios,piramides,piramides de egipto,faraon,esfinge,antiguo egipto","H",1.0],
  "roma":["Coliseo romano y personas con toga","roma,romanos,imperio romano,republica romana,coliseo,civilizacion romana","H",0.996],
  "castillo":["castillo medieval, aldea y campesinos","edad media,castillo,feudalismo,feudal,siervos,medieval","H",1.0],
  "maya":["pirámide maya en la selva","maya,mayas,civilizacion maya,ciudades maya","H",1.001],
  "azteca":["Tenochtitlan, ciudad azteca sobre el lago","azteca,aztecas,tenochtitlan,imperio azteca,chinampas,mexicas","H",0.997],
  "prehistoria":["personas de la prehistoria pintan en una cueva junto al fuego","prehistoria,paleolitico,pintura rupestre,pinturas rupestres,primeros seres humanos,cazadores recolectores,arte rupestre","HA",0.999],
  "aymara":["familia aymara con llamas en el altiplano","aymara,aymaras,altiplano,llamas,zona andina","HL",1.008],
  "kawesqar":["familia kawésqar en una canoa por los canales australes","kawesqar,canoeros,pueblos nomades,pueblos australes,nomades","H",1.009],
  "cruce-andes":["ejército cruza los Andes nevados a caballo en 1817","cruce de los andes,ejercito libertador,ejercito de los andes,chacabuco,1817,patria nueva","H",1.017],
  "salitrera":["obreros trabajan en una salitrera hacia 1900","salitre,salitrera,salitreras,oficina salitrera,cuestion social,obreros","H",1.011],
  "tren":["tren a vapor del siglo XIX en una estación","tren,ferrocarril,ferrocarriles,locomotora,maquina a vapor,siglo xix","H",1.008],
  "fabrica":["fábrica textil de la revolución industrial","revolucion industrial,industrializacion,fabrica textil,proletariado,burguesia","H",1.012],
  "oficios":["bombero, enfermera y profesora","oficios,trabajos de la comunidad,profesiones,servidores publicos,jobs,occupations,instituciones","HLO",1.0],
  "tarea":["niño hace su tarea en un escritorio ordenado","hacer la tarea,tareas escolares,habitos de estudio,estudiar,organizar el tiempo,estudio","OL",0.999],
  "exponer":["estudiante expone frente al curso","exposicion oral,exponer,presentacion oral,hablar en publico,disertacion,disertar","LHO",0.994],
  "defender":["niña detiene a quienes molestan a una compañera","defender a un companero,testigo de bullying,frenar el maltrato,detener las burlas,maltrato escolar","O",0.99],
  "ayudar-casa":["niños lavan la loza y barren junto a su mamá","ayudar en la casa,tareas del hogar,quehaceres,responsabilidades en el hogar,colaborar en casa,corresponsabilidad","OH",0.991],
  "entrevista":["niña entrevista a un abuelo con micrófono","entrevista,entrevistar,periodista,reportaje,noticia,noticias","LH",1.009],
  "fabula":["zorro mira a un cuervo con un queso","fabula,fabulas,moraleja,zorro,cuervo","L",1.006],
  "poesia":["niño recita en un escenario","poema,poemas,poesia,recitar,versos,rima,rimas,estrofa","L",1.005],
  "saludo":["dos niños se saludan en la puerta del colegio","saludar,saludo,saludos,normas de cortesia,hello,greetings,introduce yourself,primer dia de clases","LO",1.014],
  "estaciones":["un árbol en primavera, verano, otoño e invierno","estaciones del año,las estaciones,cuatro estaciones,primavera,otoño,invierno,verano,seasons,weather","CLA",1.009],
  "casa":["casa por dentro: dormitorio, baño, cocina y living","partes de la casa,habitaciones,mi casa,rooms,house,my house,furniture","LH",1.02],
  "simetria":["mariposa con su eje de simetría","simetria,eje de simetria,figuras simetricas,simetrico,reflexion","XA",1.003],
  "volumen":["tres jarros medidores con agua","capacidad,litro,litros,mililitros,jarro medidor,medir liquidos","XC",1.052],
  "area":["niño cubre el piso con cuadrados iguales","area,areas,superficie,unidades cuadradas,cuadricula,area del rectangulo","X",1.017],
  "reparto":["cuatro niños se reparten galletas en partes iguales","division,dividir,repartir,reparto,reparto equitativo,cociente,multiplicacion,grupos iguales","X",1.008],
  "coro":["coro de estudiantes canta con su profesora","coro,cantar,canto,canciones,voz,interpretacion vocal","M",0.999],
  "orquesta":["orquesta con violines, violonchelo, flauta y trompeta","orquesta,cuerdas frotadas,instrumentos de viento,familias de instrumentos,concierto,trompeta","M",1.016],
  "andina":["niños tocan charango, zampoña y bombo","musica andina,zampona,charango,bombo,musica folclorica,instrumentos andinos,musica latinoamericana","MH",0.994],
  "telar":["mujer mapuche teje en telar","telar,tejido,tejidos,textil,textiles,tejer,witral","AHT",0.987],
  "mural":["estudiantes pintan un mural de naturaleza","mural,murales,muralismo,arte publico,pintura mural","A",1.004],
  "robot":["niños arman robots con material reciclado","material reciclado,materiales de desecho,juguete reciclado,arte con reciclaje,robotica,ensamblar","TA",0.983],
  "circuito":["circuito con pila, cables y ampolleta encendida","circuito electrico,circuitos,electricidad,energia electrica,corriente electrica,ampolleta,pila,conductores electricos","CT",1.006],
  "araucaria":["araucarias con un volcán nevado al fondo","araucaria,araucarias,pewen,pehuen,arboles nativos,arbol nativo,la araucania","CH",1.008],
  "cruce-peatonal":["familia cruza por el paso de cebra","paso de cebra,cruzar la calle,educacion vial,seguridad vial,peatones,peaton,transito","OHT",1.011],
  "calor":["olla con agua hirviendo sobre la llama","calor,energia termica,temperatura,ebullicion,hervir,transferencia de calor,conductores termicos","C",1.011],
  "botiquin":["botiquín abierto con vendas, parches y guantes","botiquin,primeros auxilios,heridas,parche curita,lesion,lesiones","COF",0.997],
  "recreo":["niños corren y ríen en el patio del colegio","recreo,juego libre,jugar libremente,patio del colegio,hora de jugar","FOL",0.999],
  "elegir-juego":["niño piensa con qué implemento jugar: balones, aro y cuerda","elegir el juego,elegir un juego,elijo mi juego,implementos deportivos","FO",0.993],
  "capitan":["capitán con jinete junto a su equipo","capitan,capitana,capitan del equipo,liderazgo,lider","FO",0.996],
  "ayudante":["niño ayuda a su profesora a llevar conos","ayudante,ayudar al profesor,ayudante del profesor","FO",0.994],
  "parlante":["niña elige la música en un parlante mientras bailan","parlante,elegir la musica","FM",0.99],
  "partida":["niño listo para partir en la pista de carrera","partida baja,linea de partida,posicion de partida,salida baja","F",0.993],
  "meta":["niño cruza la meta con los brazos en alto","llegar a la meta,cruzar la meta,lograr mi meta,mejor esfuerzo,esfuerzo personal","FO",0.997],
  "ayudar-parar":["niña ayuda a un compañero a levantarse","ayudar a un companero,ayudar a levantarse,solidaridad,empatia","OF",0.99],
  "superarse":["niño sube una escalera de bloques hacia una estrella","superacion,superarse,superarme,perseverancia,progreso personal","OF",0.996],
  "escuchar":["niña escucha con atención en la sala","escuchar con atencion,escucha atenta,escucha activa","OL",0.996],
  "ordenar":["niños guardan los balones en su lugar","ordenar los materiales,cuidar los materiales,cuidado de los materiales,guardar los materiales","FO",0.987],
  "preguntar":["niño levanta la mano para preguntar","levantar la mano,hacer preguntas,pedir la palabra","OL",0.994],
  "equilibrio":["niño se equilibra en un pie sobre el pasto","equilibrio en un pie,equilibrio estatico,equilibrarse","F",1.009],
  "lanzar":["niña lanza y recibe una pelota","lanzar y recibir,lanzar y atrapar,atrapar la pelota,recepcion de la pelota","F",1.011],
  "gato":["niña en cuatro apoyos sobre la colchoneta","cuatro apoyos,cuadrupedia,postura del gato","F",1.005],
  "dibujar":["niño dibuja con crayones","dibujar,dibujo libre,crayones","AL",1.009],
  "resolver":["niña piensa cómo resolver con cubos de madera","resolver un problema,resolucion de problemas,material concreto","X",1.009],
  "bolso":["bolso deportivo con polera, toalla, agua y zapatillas","bolso deportivo,ropa deportiva,vestimenta deportiva,equipo de educacion fisica","F",0.999],
  "autorizacion":["mamá firma un papel junto a su hijo","firmar,autorizacion firmada,autorizacion","O",0.985],
  "colacion":["lonchera con sándwich, fruta, frutos secos y agua","lonchera,caja de colacion,lunch box","COFL",0.997],
  "reunion":["apoderados en reunión con la profesora","reunion de apoderados,apoderados","O",0.999],
  "pulgar":["niño sonríe con el pulgar arriba","pulgar arriba,muy bien hecho,felicitaciones","O",0.985],
  "pensar":["niño pensativo con la mano en el mentón","pensar,reflexionar,pensativo","OL",0.999],
  "balon":["balón de fútbol","balon de futbol,pelota de futbol","F",0.998],
  "manzana":["manzana roja","manzana,apple","COFL",1.002],
  "zapatilla":["zapatilla deportiva azul","zapatilla,zapatillas,sneaker","F",1.022],
  "trofeo":["copa dorada de campeón","trofeo,copa de campeon","F",1.003],
  "musculo":["niño muestra el músculo del brazo","biceps,mostrar el musculo,fuerza del brazo","FC",0.973],
  "cuerda-saltar":["cuerda para saltar enrollada","cuerda para saltar,cuerda de saltar","F",1.0],
  "bufanda":["bufanda verde olvidada en una banca del patio","bufanda,bufandas,abrigo,objeto perdido","L",0.993],
  "colmena":["abejas trabajan en su colmena","colmena,colmenas,abejas,abejas obreras,abeja reina,miel,panal","CL",0.998],
  "reloj-torre":["relojero mayor cuida el reloj de la torre","relojero,reloj de la torre,torre del reloj,reloj de la plaza","L",0.995],
  "bostezo":["niño bosteza en su mesa de clases","bostezo,bostezos,bostezar,bostezamos,somnolencia","CL",0.998],
  "lluvia":["lluvia sobre una casa del sur con charcos en el patio","lluvia,lluvia de invierno,dia de lluvia,dia lluvioso,temporal","LCH",1.0],
  "circo":["carpa de circo con parches y niña en la cuerda","circo,carpa de circo,funcion de circo,cuerda floja,trapecista,equilibrista","LA",0.998],
  "compost":["estudiantes ponen cáscaras en una compostera con lombrices","compost,compostera,compostaje,lombrices,residuos organicos,cascaras","CHOTL",1.012],
  "carta":["joven con un sobre junto al buzón","carta,cartas,buzon,sobre cerrado,correspondencia","L",1.012],
  "desvelo":["adolescente despierto de noche con el celular en la cama","desvelo,trasnochar,no dormir,celular de noche,insomnio","COL",1.012],
  "cumple":["cumpleaños en el jardín con torta y pizza","cumpleanos,fiesta de cumpleanos,torta de cumpleanos","L",1.002],
  "perro-perdido":["niño encuentra un perro mojado en un parque con lluvia","perro perdido,perro abandonado,perro de la calle,lost dog","L",1.005],
  "grabar-video":["estudiante graba a un compañero con una cámara","grabar un video,camara de video,entrevista en video,canal de videos,youtuber,noticiero escolar","LT",1.005],
  "piedra":["piedra de río gris","piedra de rio,piedra gris,roca dura,un solido,solidos,estado solido,objeto solido","C",1.0],
  "jugo":["jugo de naranja que se sirve de un jarro a un vaso","jugo de naranja,servir jugo,vaso de jugo,jugo en un vaso,liquidos,estado liquido,los liquidos fluyen","CL",1.0],
  "globo":["globo rojo inflado con aire","globo inflado,inflar un globo,infla un globo,globo con aire,globo rojo,aire dentro del globo,gases,estado gaseoso","CL",1.0],
  "torre-cubos":["torre de tres cubos de madera","torre de cubos,cubos de madera,cubos apilados,bloques de madera,apilar cubos","CXT",1.0],
  "leche":["vaso de leche que salpica","vaso de leche,leche en un vaso,tomar leche","CFL",1.0],
  "hervidor":["hervidor con agua que hierve","hervidor,tetera,agua hirviendo,agua que hierve,vapor de agua","C",1.0],
  "miel":["miel que cae a un frasco","miel,frasco de miel,miel de abeja,liquido espeso,viscosidad","CL",0.998],
  "lapiz":["lápiz amarillo con goma","lapiz grafito,lapiz mina,lapices,utiles escolares","LXA",0.991],
  "burbujas":["burbujas de jabón","burbujas de jabon,pompas de jabon,hacer burbujas,soplar burbujas","CL",0.997],
  "hielo":["cubos de hielo en un pocillo de vidrio","cubos de hielo,cubo de hielo,hielo derretido,se derrite el hielo,congelar agua,congelacion,solidificacion,fusion del hielo","C",0.993],
  "botas":["botas de agua amarillas en un charco","botas de agua,botas de lluvia,charco,charcos,ropa de lluvia","CL",0.986],
  "buzo":["buzo nada bajo el agua y suelta burbujas de aire","buzo,buceo,bucear,bajo el agua,tanque de aire,submarinista","CLF",0.993],
  "arena":["arena que cae de un balde rojo en la playa","arena,granos de arena,balde con arena,verter arena,castillo de arena","CL",0.998],
  "inflar":["niño infla un balón con un bombín","inflar un balon,infla un balon,inflar la pelota,infla la pelota,bombin,aire del balon,aire comprimido","CF",0.993],
  "juntos":["seis estudiantes de pie, juntos y quietos en dos filas","formacion en filas,dos filas,juntos y quietos,quedarse quietos,juego de las estatuas,estatuas,particulas juntas","CF",0.993],
  "fila":["seis estudiantes caminan en fila por el patio","caminar en fila,caminan en fila,avanzar en fila,seguir al lider,trencito","CFOX",0.988],
  "dispersos":["seis estudiantes corren separados por todo el patio","correr por el espacio,ocupar el espacio,ocupan todo el espacio,desplazarse libremente,desplazamiento libre,separados por el patio,particulas separadas","CF",0.991],
  "cocina-sur":["cocina del sur con estufa a leña, pan, jugo, leche y globos","cocina a lena,estufa a lena,casa del sur,cocina de la casa,mesa servida,once en familia","CHL",1.77],
  "agua-chile":["volcán nevado, glaciar, lago y termas del sur de Chile","termas,aguas termales,agua en la naturaleza,agua en chile,lago y glaciar,estados del agua en la naturaleza,paisaje del sur","CH",1.77],
  "estados-lab":["niño y niña con antiparras muestran hielo, un líquido azul y vapor","tres estados de la materia,los tres estados,solido liquido y gaseoso,solidos liquidos y gases,comparar los estados","C",1.22],
  "chasqui":["chasqui inca corre con un quipu por el camino","chasqui,chasquis,quipu,quipus,camino del inca,caminos incas,mensajero inca,qhapaq nan","H",0.993],
  "terrazas":["campesinos incas cultivan maíz en terrazas","terrazas de cultivo,terrazas agricolas,andenes,agricultura inca,cultivo en terrazas,cultivo de maiz","H",0.993],
  "diaguita":["mujer diaguita pinta una vasija de greda","diaguita,diaguitas,ceramica diaguita,alfareria,vasija","HA",0.991],
  "pukara":["pukará sobre un cerro junto a un oasis del desierto","pukara,pucara,atacameno,atacamenos,lickan antay,likan antay,oasis","H",0.997],
  "casa-colonial":["casa colonial con patio, corredor y parrón","casa colonial,casas coloniales,epoca colonial,periodo colonial,colonia,vida colonial,sociedad colonial,hacienda","H",0.993],
  "trilla":["trilla a yegua suelta con huasos","trilla,huaso,huasos,trilla a yegua suelta,campo chileno,tradiciones del campo,zona central","HL",0.991],
  "fonda":["familias celebran en una ramada con banderas y empanadas","fonda,fondas,ramada,ramadas,dieciocho de septiembre,empanadas,celebracion de fiestas patrias","HL",0.993],
  "puerto":["veleros en el puerto de Valparaíso en el siglo XIX","veleros,barcos a vela,puerto en el siglo xix,comercio maritimo,puerto de valparaiso","H",0.995],
  "voto-femenino":["mujeres hacen fila para votar en una urna, mediados del siglo XX","voto femenino,sufragio femenino,sufragio,derecho a voto de las mujeres,voto de la mujer,derechos de las mujeres","H",0.993],
  "migracion":["familia con maletas en una estación de trenes, años treinta","migracion,migraciones,migracion campo ciudad,exodo rural,del campo a la ciudad","H",0.995],
  "asamblea":["ciudadanos de la antigua Atenas conversan al aire libre","asamblea de atenas,asamblea griega,democracia ateniense,ciudadanos de atenas,agora,polis,filosofos","H",1.0],
  "acueducto":["acueducto romano sobre un río","acueducto,acueductos,ingenieria romana,construcciones romanas,legado romano,obras romanas","HT",0.991],
  "caballero":["caballero medieval con armadura a caballo","caballero,caballeros,armadura,nobleza,nobles,caballero medieval","HL",0.998],
  "imprenta":["taller con una imprenta de madera del siglo XV","imprenta,gutenberg,imprenta de tipos moviles,difusion de ideas","HTL",0.993],
  "renacimiento":["taller de artistas del Renacimiento: un pintor y un escultor","renacimiento,humanismo,artistas del renacimiento,arte renacentista,escultor,escultores,taller de artistas","HA",0.986],
  "maquina-vapor":["máquina de vapor con una gran rueda y un obrero","maquina de vapor,maquinas de vapor,james watt,invento de la maquina","HT",0.993],
  "grabado":["niño entinta un grabado con un rodillo","grabado,grabados,xilografia,linografia,rodillo con tinta,estampar,estampado","A",0.997],
  "collage":["niña hace un collage con papeles de colores","collage,recortar y pegar,papel lustre,papeles de colores,tecnica mixta","AT",0.981],
  "mascara":["niña pinta una máscara de papel maché","mascara,mascaras,papel mache,careta","AL",0.993],
  "acuarela":["acuarelas, pinceles y colores que se mezclan","acuarela,acuarelas,pinceles,tempera,colores primarios,mezcla de colores,mezclar colores,colores secundarios","A",1.024],
  "autorretrato":["niño dibuja su autorretrato frente a un espejo","autorretrato,autorretratos,retrato,retratos,dibujar mi rostro","AO",1.024],
  "origami":["dos estudiantes hacen grullas de origami","origami,papiroflexia,plegado de papel,plegar papel,figuras de papel","AXT",1.024],
  "guitarra":["guitarra de madera","guitarra,guitarras,cuerda pulsada,cuerdas pulsadas,instrumentos de cuerda,cordofonos","M",0.952],
  "piano":["niña toca el piano","piano,tocar piano,pianista,teclado,teclas","M",1.073],
  "metalofono":["metalófono de colores con dos baquetas","metalofono,metalofonos,xilofono,baquetas,instrumentos de percusion,percusion,idiofonos","M",1.035],
  "flauta-dulce":["niña toca la flauta dulce","flauta dulce,flauta,flautas,tocar flauta,aerofonos","M",0.946],
  "kultrun":["kultrún con su baqueta","kultrun,cultrun,musica mapuche,instrumentos mapuche,instrumento mapuche","MH",1.026],
  "violin":["niño toca el violín","violin,violines,violinista,arco del violin","M",0.989],
  "boceto":["niña dibuja el boceto de un auto","boceto,bocetos,diseno de un objeto,disenar un objeto,croquis,dibujo tecnico,idea de diseno","TA",1.013],
  "medir-cortar":["niño mide y corta cartón con regla y tijeras","medir y cortar,cortar carton,cortar materiales,marcar y cortar,uso de tijeras,elaborar un objeto","TA",1.013],
  "herramientas":["serrucho, martillo, alicate y destornillador","herramientas,herramienta,martillo,serrucho,alicate,destornillador","T",1.013],
  "maqueta":["dos estudiantes arman la maqueta de una casa con cartón","maqueta,maquetas,maqueta de una casa,modelo a escala,construir una maqueta","TAH",1.015],
  "coser":["niña cose una bolsa de tela con aguja e hilo","coser,costura,aguja e hilo,bolsa de tela,bolsa reutilizable,unir telas","TA",1.015],
  "impresora-3d":["impresora 3D fabrica un barco azul","impresora 3d,impresion 3d,innovacion tecnologica,nuevas tecnologias,avances tecnologicos,fabricacion digital","T",1.015],
  "salto-largo":["niña en el aire en un salto largo sobre el foso de arena","salto largo,salto de longitud,foso de arena,pruebas de salto,saltos atleticos","F",1.003],
  "bala":["niño listo para lanzar la bala","lanzamiento de la bala,lanzamiento de bala,lanzar la bala,pruebas de lanzamiento,lanzamientos atleticos","F",0.995],
  "vallas":["niña pasa una valla en la pista","vallas,valla,carrera con vallas,carrera de vallas,pasar obstaculos,saltar obstaculos","F",1.0],
  "tenis-mesa":["dos estudiantes juegan tenis de mesa","tenis de mesa,ping pong","F",0.991],
  "badminton":["niña golpea un volante de bádminton","badminton,volante de badminton,gallito,deportes de raqueta","F",0.981],
  "flexibilidad":["niño hace el test de flexibilidad con el cajón","test de flexibilidad,flexibilidad,sit and reach,test de wells,cajon de flexibilidad,medir la flexibilidad","F",0.986],
  "trote":["estudiantes trotan con su profesora en el gimnasio","calentamiento,entrada en calor,trotar,trote suave,activacion,calentar","F",1.011],
  "vertical":["niño hace la invertida de cabeza con ayuda de su profesor","invertida,invertida de cabeza,parada de cabeza,vertical invertida,posicion invertida,gimnasia artistica","F",1.009],
  "hockey":["dos estudiantes juegan hockey césped","hockey,hockey cesped,chueca","F",1.007],
  "kayak":["niña rema en kayak con chaleco salvavidas","kayak,remar,remo,chaleco salvavidas,deportes acuaticos,canotaje","FO",1.009],
  "pillarse":["niños corren y se pillan en el patio","pillarse,pinta,jugar a la pinta,juego de persecucion,juegos de persecucion,tocar y huir,tugar","FO",1.007],
  "zeus":["Zeus con su rayo y un águila en el monte Olimpo","zeus,dioses griegos,dios griego,mitologia griega,monte olimpo,dioses del olimpo,jupiter dios","HL",0.995],
  "poseidon":["Poseidón con su tridente entre las olas","poseidon,poseidon dios del mar,dios del mar,tridente","HL",0.991],
  "atenea":["Atenea con casco, lanza, escudo y una lechuza","atenea,diosa atenea,diosa de la sabiduria,diosas griegas,diosa griega","HL",0.995],
  "hades":["Hades en su trono junto a Cerbero, el perro de tres cabezas","hades,cerbero,inframundo,mundo subterraneo de los griegos","HL",0.997],
  "hermes":["Hermes corre con sandalias aladas y su vara","hermes,mensajero de los dioses,sandalias aladas","HL",0.993],
  "apolo":["Apolo toca la lira con una corona de laurel","apolo,lira,corona de laurel,dios de la musica","HLM",0.997],
  "fenicios":["barco fenicio con vela rayada y ánforas","fenicios,fenicio,barco fenicio,comercio en el mediterraneo,anforas,mar mediterraneo","H",0.995],
  "monjes":["monjes copian libros a mano en un monasterio","monjes,monje,monasterio,monasterios,copistas,manuscritos,iglesia en la edad media","HL",0.995],
  "espanoles":["expedición española a caballo en un valle de Chile, siglo XVI","conquista de chile,conquistadores,conquistador,espanoles en chile,llegada de los espanoles,expedicion espanola","H",0.995],
  "escuela-antigua":["sala de clases antigua con pizarras y profesora, siglo XIX","escuela antigua,escuela del siglo xix,educacion en el siglo xix,escuelas en el pasado,sala de clases antigua","HL",0.988],
  "colonos":["familia de colonos levanta su casa junto a un lago y un volcán","colonos,colonizacion alemana,colonos alemanes,inmigracion alemana,colonizacion del sur","H",0.995],
  "changos":["changos reman en su balsa de cueros de lobo marino inflados","chango,changos,balsa de cuero,balsa de cuero de lobo,pueblos pescadores","H",0.991],
  "yaganes":["familia yagán en su canoa de corteza con fuego encendido","yagan,yaganes,yamana,canoa de corteza,canal beagle","HL",0.995],
  "plateria":["mujer mapuche con joyas de plata","plateria mapuche,plateria,trarilonco,trapelacucha,joyas mapuche,vestimenta mapuche","HA",0.997],
  "hera":["Hera con corona, cetro y un pavo real","hera,reina de los dioses","HL",1.009],
  "demeter":["Deméter con espigas en un campo de trigo","demeter,diosa de la agricultura,diosa de la cosecha","HL",1.004],
  "artemisa":["Artemisa con arco y un ciervo en el bosque de noche","artemisa,artemis,diosa de la caza","HL",1.005],
  "ares":["Ares con armadura, lanza y escudo","ares,dios de la guerra","HL",1.009],
  "hefesto":["Hefesto martilla metal en su fragua junto a un volcán","hefesto,dios del fuego,fragua,herrero","HL",1.002],
  "afrodita":["Afrodita junto al mar con palomas y rosas","afrodita,diosa del amor,diosa de la belleza","HL",1.007],
  "cierre-circulo":["estudiantes sentados en círculo comparten con su profesora lo que aprendieron","cierre de la clase,cierre de clase,para cerrar,para finalizar,finalizar la clase,que aprendimos,que aprendi hoy,compartir lo aprendido,reflexion final,metacognicion","COFHLXAMT",0.997],
  "ticket":["niña entrega su ticket de salida a la profesora en la puerta","ticket de salida,boleto de salida,tarjeta de salida,evaluacion de salida","COFHLXAMT",0.993],
  "celebrar":["curso celebra feliz frente a la pizarra","mision cumplida,lo logramos,felicitaciones,buen trabajo,celebrar,celebramos,aplausos","COFHLXAMT",0.995],
  "equipo-manos":["estudiantes juntan las manos al centro como equipo","trabajo en equipo,juntos podemos,union del grupo,lo hicimos juntos","COFHLXAMT",0.991],
  "guardar":["estudiantes guardan sus cuadernos y limpian las mesas","guardar los utiles,limpiar la mesa,limpiar la sala,ordenar la sala,dejar ordenado","COFHLXAMT",0.99],
  "llegada":["estudiantes con mochila saludan en la entrada del colegio","entrada al colegio,entrada del colegio,ir al colegio,llegar al colegio,vuelta a clases,primer dia de clases,mochila","OL",0.99],
  "rapanui":["abuelo y niño rapanui con capas de mahute junto a un moái","rapanui,rapa nui,rapa nui antiguos,isla de pascua,pueblo rapanui","HL",1.009],
  "zigurat":["zigurat sumerio y personas que llevan grano","zigurat,sumerios,sumeria,mesopotamia,primeras civilizaciones,civilizacion sumeria","H",1.018],
  "muralla-china":["la Gran Muralla China entre cerros verdes","muralla china,gran muralla,civilizacion china,china antigua,antigua china","H",1.026],
  "valle-indo":["gran baño público de una ciudad del valle del Indo","valle del indo,mohenjo daro,civilizacion india,india antigua,civilizacion del indo","H",1.035],
  "mamut":["cazadores de la era del hielo frente a un mamut","mamut,mamuts,cazadores recolectores,poblamiento americano,era del hielo,glaciacion,hominizacion","H",1.032],
  "ilustracion":["pensadores del siglo XVIII conversan en un salón","la ilustracion,ilustrados,ilustracion como corriente,pensadores ilustrados,siglo de las luces,enciclopedia","H",1.005],
  "revolucion-francesa":["multitud con banderas francesas frente a una fortaleza","revolucion francesa,toma de la bastilla,derechos del hombre,derechos del hombre y del ciudadano","H",1.009],
  "galeon":["marineros cargan cofres y sacos en un galeón","galeon,monopolio comercial,comercio colonial,comercio atlantico,mercantilismo,mercantilista,metales preciosos,rutas comerciales","H",1.007],
  "radio-antigua":["familia de los años cincuenta escucha la radio en casa","radio antigua,vida en el siglo xx,sociedad del siglo xx,mitad del siglo xx,medios de comunicacion de masas,cultura de masas","HL",0.989],
  "olfato":["niño huele una flor","olfato,oler,huele,nariz,sentido del olfato,los sentidos,cinco sentidos","CL",1.018],
  "tacto":["niña acaricia un conejo blanco","tacto,sentido del tacto,acariciar,conejo,cubierta corporal,pelaje","CL",1.02],
  "prisma-luz":["un prisma separa la luz blanca en colores","prisma de luz,luz blanca,separada en colores,separar la luz,descomposicion de la luz,colores del arcoiris,caracteristicas de la luz","C",1.02],
  "fuentes-luz":["fogata, vela y ampolleta encendidas","fuentes de luz,fuentes naturales y artificiales,fuente luminosa,fogata,vela encendida,luz artificial,artificiales de luz","C",1.024],
  "veleta":["veleta con un gallo sobre un techo","veleta,direccion del viento,tiempo atmosferico,instrumentos meteorologicos","C",1.03],
  "pluviometro":["pluviómetro junta agua de lluvia en un jardín","pluviometro,medir la lluvia,cantidad de lluvia,precipitacion caida,agua caida","CH",1.034],
  "oxido":["clavo y cadena oxidados","oxido,oxidado,oxidacion,corrosion,cambio quimico,cambios quimicos,reacciones quimicas,fisicos o quimicos","C",1.034],
  "papel-quemado":["una hoja de papel se quema en una bandeja","papel quemado,quemar papel,combustion,arder,ceniza,reaccion quimica","C",1.038],
  "no-renovable":["central térmica y bomba de petróleo","petroleo,recursos no renovables,no renovables,energia no renovable,combustibles fosiles,carbon,central termica,termoelectrica","CH",1.032],
  "mochila-emergencia":["mochila de emergencia con linterna, agua, radio, botiquín y manta","mochila de emergencia,kit de emergencia,cultura preventiva,prevencion y seguridad,riesgos naturales,plan de emergencia","CHOF",1.032],
  "evacuacion":["curso camina con su profesora hacia la zona segura","evacuacion,evacuar,zona segura,zona de seguridad,simulacro","CHOF",1.032],
  "pato-petroleo":["voluntario limpia a un pato manchado con petróleo","derrame de petroleo,animales en peligro,efectos de la actividad humana,actividad humana sobre,rescate de animales,impacto en los animales","CH",1.036],
  "diablada":["bailarín de diablada con máscara en una fiesta del norte","diablada,la tirana,fiesta de la tirana,fiestas religiosas,bailes religiosos,festividades","HMFA",1.007],
  "danza-norte":["pareja baila con pañuelos en el norte","danza nortina,danzas del norte,bailes del norte,danzas tradicionales,zona norte","MFH",1.005],
  "danza-chilota":["pareja chilota baila junto a una iglesia de madera","danza chilota,danzas chilotas,bailes de chiloe,chiloe,chilote,chilota,danzas de la zona sur","MFH",1.009],
  "cajon":["cajón peruano","cajon peruano,cajon,instrumento de percusion","M",0.993],
  "acordeon":["acordeón rojo","acordeon,acordeones,fuelle","M",0.995],
  "concierto-escolar":["estudiantes cantan y tocan en el escenario del colegio","presentar su trabajo musical,presentacion musical,trabajo musical,show musical,cantar en publico,microfono,banda escolar","ML",1.005],
  "escuchar-musica":["niña escucha música con audífonos y ojos cerrados","escuchar musica,audifonos,audicion musical,experiencias musicales,al escuchar manifestaciones,obras musicales,sentimientos al escuchar","MO",0.998],
  "palmas":["niños sentados en círculo llevan el ritmo con palmas","palmas,llevar el ritmo,pulso musical,patron ritmico,percusion corporal,improvisar y crear ideas musicales","MF",0.998],
  "grabar-cancion":["dos adolescentes graban su voz con micrófono y computador","grabar una cancion,grabacion,estudio de grabacion,podcast,medios de registro","MTL",1.005],
  "pizarra-tactica":["entrenador explica la jugada en una pizarra","estrategia,estrategias y tacticas,tacticas,tactica,pizarra tactica,entrenador,orientaciones dadas por el entrenador","F",1.038],
  "defensa-ataque":["tres defensores frente a dos atacantes en fútbol reducido","defensa,defensivas,ataque,ataque y defensa,superioridad numerica,juegos predeportivos,juegos pre deportivos,uno contra uno,avanzar y retroceder","F",1.023],
  "estrella-grupal":["cinco niños forman una estrella acostados en el gimnasio","figuras con el cuerpo,agrupaciones,representaciones de simbolos,formar figuras,solucion a un problema,acciones motrices que presenten","FX",1.022],
  "ciclovia":["familia pasea en bicicleta por un parque con casco","ciclovia,pasear en bicicleta,paseo en bicicleta,actividad fisica en familia,caminatas recreativas,actividades fisicas en la comunidad","FO",0.978],
  "abrazo-abuela":["abuela y nieto se abrazan","abrazo,abrazar,expresiones de afecto,afecto y carino,carino,abuela,nieto","OL",0.966],
  "honestidad":["niña devuelve una billetera a su dueño","honestidad,honesta,honesto,conducta honesta,devolver lo ajeno,hablar con la verdad","OHL",0.966],
  "solidaridad":["estudiantes arman cajas de alimentos para una campaña","solidaridad,solidario,campanas solidarias,campana solidaria,ayuda a la comunidad,donar,voluntariado","OHL",0.973],
  "probar-puente":["dos estudiantes prueban un puente de cartón con autitos","probar y explicar,probar y evaluar,evaluar la calidad,calidad de los trabajos,probar el prototipo,evaluar el producto,producto tecnologico creado,resultados de los trabajos","T",1.016],
  "reparar":["niño repara una silla con un destornillador","reparar,reparacion,necesidades de reparacion,arreglar,soluciones de reparacion,adaptacion o mejora,mantencion","T",0.995],
  "notebook":["niña escribe en un computador portátil","procesador de textos,escribir en el computador,digitar,notebook,computador portatil,crear un documento","TL",0.993],
  "planificar":["estudiantes planifican con notas de colores sobre un papel","planificar,planificar la elaboracion,planificar sus textos,organizar ideas,organizando las ideas,mapa conceptual,lluvia de ideas,secuencia de acciones","TLO",1.007],
  "carrito":["carrito de cartón con ruedas de tapas","carrito,juguete de carton,objetos tecnologicos,objeto tecnologico simple,disenos de objetos,ruedas y ejes","TC",1.031],
  "editar-foto":["niño edita la foto de un girasol en una tablet","edicion de imagenes,editar una foto,fotografia,fotografias,medios digitales,arte digital,imagen digital","ATM",1.011],
  "instalacion":["niños miran una instalación artística de paraguas de colores","instalacion artistica,arte contemporaneo,como la instalacion,desafios creativos,manifestaciones esteticas","A",1.009],
  "museo":["dos estudiantes observan una escultura en un museo","museo,museos,exposicion de arte,galeria de arte,apreciar una obra,analizar manifestaciones visuales,interpretar manifestaciones,trabajos visuales personales","AHL",1.023],
  "diccionario":["niña busca una palabra en un diccionario grande","diccionario,buscar en el diccionario,significado de palabras,palabras desconocidas,vocabulario,orden alfabetico,averiguar su significado","L",0.981],
  "tertulia":["cuatro niños conversan sobre un libro sentados en círculo","conversaciones grupales,conversar sobre un libro,conversacion literaria,compartir y desarrollar ideas,textos leidos,comentar un libro,tertulia","LO",0.964],
  "calendario":["niño marca un día en un calendario mural","calendario,calendarios,dias de la semana,meses del ano,organizar la semana,horario de estudio","XHOL",0.96],
  "meta-personal":["niña sube un cerro hacia una bandera","metas,metas progresivas,establecimiento de metas,fijarse una meta,lograr mis metas,alcanzar una meta,habilidades fortalezas,habilidades y fortalezas","OF",0.978],
  "plano-barrio":["niña dibuja un plano con calles, casas y árboles","plano de una calle,plano de mi barrio,planos simples,dibujar un plano,plano del barrio,puntos de referencia,mapa simple,mapas y planos","HX",0.989],
  "base-antartica":["base científica en la Antártica con pingüinos","base antartica,antartica chilena,territorio antartico,tricontinental,continente antartico,clima polar","HC",1.022],
  "amazonia":["hombre rema en una canoa por un río de la selva amazónica","amazonia,amazonas,rio amazonas,selva tropical,clima tropical,zona calida,paisajes del continente americano,paisajes de america","HC",1.004],
  "iglu":["iglú y trineo en un paisaje helado","iglu,trineo,artico,zona fria,zonas frias,zonas climaticas,inuit,esquimal","HL",1.036],
  "sabana":["jirafas en la sabana africana","sabana,sabana africana,jirafa,jirafas,africa,clima de sabana","HCL",1.014],
  "ciudad":["ciudad moderna con edificios y cordillera al fondo","gran ciudad,zona urbana,espacio urbano,vida urbana,grandes ciudades,sobrepoblacion,urbanizacion","HCL",1.023],
  "trabajos":["panadero, pescador y agricultor","trabajos y productos,panadero,pescador,distintos trabajos,importancia de todos los trabajos,actividades economicas","HL",1.031],
  "tiempo":["reloj de pared y reloj de arena","reloj de arena,reloj de pared,medir el tiempo,duracion de eventos,mediciones del tiempo,relojes analogos,el paso del tiempo","XHL",0.968],
  "reaccion-espuma":["niña con antiparras mezcla dos sustancias y sale espuma","bicarbonato,vinagre,bicarbonato y vinagre,espuma,reaccion con espuma,mezclar sustancias","C",0.973],
  "maya-estela":["estela maya de piedra con la figura de un gobernante, en la selva","estela maya,estelas mayas,escultura maya,gobernante maya,arte maya,religion maya","H",1.002],
  "maya-milpa":["campesinos mayas cosechan maíz y zapallos cerca de una pirámide","milpa,agricultura maya,campesinos mayas,cultivo del maiz maya,economia maya","H",1.002],
  "maya-escriba":["escriba maya pinta un códice con un pincel","escriba maya,codice maya,codices mayas,escritura maya,glifos mayas,calendario maya","H",1.004],
  "maya-mercado":["mercado maya con cacao, plumas, jade y cerámica","mercado maya,comercio maya,sociedad maya,vida cotidiana de los mayas","H",1.004],
  "az-ciudad":["Tenochtitlan con sus calzadas y el Templo Mayor en medio del lago","templo mayor,ciudad azteca,calzadas de tenochtitlan,capital azteca","H",0.995],
  "az-chinampa":["campesino azteca en canoa entre chinampas con maíz y flores","chinampa,chinampas,agricultura azteca,jardines flotantes","H",1.0],
  "az-guerrero":["guerrero águila azteca con casco, traje de plumas y escudo","guerrero azteca,guerreros aztecas,guerrero aguila,guerreros aguila,ejercito azteca","H",0.995],
  "az-mercado":["mercado azteca con maíz, cacao, mantas y cerámica","mercado azteca,tlatelolco,comercio azteca,mercado de tlatelolco","H",0.997],
  "az-emperador":["emperador azteca en su trono con penacho de plumas verdes","emperador azteca,moctezuma,tlatoani,gobierno azteca","H",1.002],
  "az-aguila":["águila sobre un nopal en un islote del lago","aguila sobre un nopal,nopal,fundacion de tenochtitlan,leyenda azteca","H",0.997],
  "g-teatro":["dos actores griegos con máscaras en un teatro de piedra al aire libre","teatro griego,tragedia griega,comedia griega,actores griegos","HL",1.0],
  "g-hoplita":["hoplita espartano con casco de bronce, capa roja, lanza y escudo","hoplita,hoplitas,esparta,espartano,espartanos,soldado griego,ejercito griego","H",0.997],
  "g-trirreme":["barco griego con remos y vela en el mar Mediterráneo","barco griego,barcos griegos,navegacion griega,comercio griego,colonias griegas","H",1.0],
  "g-ceramica":["ceramista griego pinta un ánfora negra y naranja","ceramica griega,vasija griega,anfora griega,arte griego","HA",1.003],
  "g-olivos":["campesinos griegos cosechan aceitunas junto al mar","olivos,cosecha de olivos,aceitunas,agricultura griega,aceite de oliva","H",0.998],
  "p-flor":["flor abierta con sus pétalos, estambres y pistilo","flor,flores,petalos,estambres,pistilo,partes de la flor","C",1.005],
  "p-fruto":["manzanas en su rama y una cortada que muestra las semillas","fruto,frutos,fruto con semillas,manzano","C",1.009],
  "p-hoja":["hoja verde de cerca con sus nervaduras","hoja,hojas,nervaduras,clorofila,partes de la hoja","C",1.004],
  "p-tallo":["tallo verde de cerca con sus hojas","tallo,tallos,el tallo","C",1.242],
  "p-riego":["niño riega una planta en un macetero","regar,riego,regar las plantas,cuidado de las plantas,necesidades de las plantas","CO",1.0],
  "p-dispersion":["semillas de diente de león que vuelan con el viento","dispersion de semillas,dispersion,diente de leon,semillas viajeras","C",0.995],
  "r-legion":["legionarios romanos marchan con lanzas y escudos rojos","legionario,legionarios,legion romana,legiones romanas,ejercito romano,soldados romanos","H",0.765],
  "r-senado":["un senador romano habla ante el Senado","senado romano,senadores romanos,republica romana,leyes romanas,derecho romano","H",1.005],
  "r-calzada":["calzada romana de piedra con una carreta de bueyes y viajeros","calzada romana,calzadas romanas,caminos romanos,vias romanas","H",1.0],
  "r-foro":["mercado en el foro romano con pan, fruta y ánforas","foro romano,mercado romano,comercio romano,vida cotidiana en roma","H",0.988],
  "r-emperador":["emperador romano con corona de laurel y capa púrpura","emperador romano,emperadores romanos,julio cesar,augusto","H",0.99],
  "r-mosaico":["artesano romano arma un mosaico de un delfín","mosaico romano,mosaicos,mosaico,arte romano","HA",0.988],
  "in-inca":["el Sapa Inca sentado en su trono dorado, con muro de piedra del Cusco","sapa inca,emperador inca,gobierno inca,gobernante inca","H",0.991],
  "in-inti":["ceremonia inca frente al disco dorado del dios Inti","inti,dios inti,dios sol inca,religion inca,ceremonia inca,inti raymi","H",1.002],
  "in-puente":["familia inca cruza un puente colgante de fibra sobre un río","puente inca,puentes colgantes,puente colgante,ingenieria inca","H",0.991],
  "in-tejido":["mujer inca teje en un telar de cintura","tejido inca,tejidos incas,textiles andinos,telar de cintura","HA",0.993],
  "in-muro":["incas mueven una gran piedra para construir un muro","muro inca,muros incas,construccion inca,arquitectura inca,sacsayhuaman","H",0.991],
  "llamero":["pastor andino con llamas cargadas en un camino de montaña","pastor de llamas,llamas de carga,pastoreo andino,caravana de llamas","H",1.002],
  "eg-faraon":["faraón egipcio sentado en su trono dorado","faraon,faraones,rey de egipto,gobierno egipcio","H",1.0],
  "eg-nilo":["campesinos egipcios cosechan trigo junto al río Nilo","nilo,rio nilo,agricultura egipcia,campesinos egipcios","H",1.0],
  "eg-escriba":["escriba egipcio escribe en un papiro","escriba egipcio,escribas egipcios,papiro,papiros,escritura egipcia,jeroglificos","H",0.998],
  "eg-sarcofago":["sarcófago egipcio con vasos canopos dentro de una tumba","sarcofago,sarcofagos,momia,momias,momificacion,tumba egipcia","H",0.993],
  "eg-templo":["templo egipcio con columnas y estatuas gigantes","templo egipcio,templos egipcios,arquitectura egipcia,religion egipcia","H",0.995],
  "g-olimpiadas":["atletas griegos corren en un estadio antiguo","juegos olimpicos antiguos,juegos olimpicos griegos,olimpiadas griegas,atletas griegos,olimpia","HF",0.995],
  "me-campesinos":["campesinos medievales aran la tierra con bueyes frente a un castillo","campesinos medievales,siervos de la gleba,agricultura medieval,trabajo en el feudo","H",0.997],
  "me-mercado":["mercado de una ciudad medieval con pan y telas","mercado medieval,ciudad medieval,ciudades medievales,burgos,artesanos medievales,gremios","H",0.99],
  "me-catedral":["catedral gótica de piedra con un gran rosetón","catedral gotica,catedrales goticas,arte gotico,catedral medieval","HA",0.997],
  "ph-herramientas":["personas del Paleolítico tallan piedras junto al fuego en una cueva","herramientas de piedra,tallar piedra,paleolitico,vida en las cavernas,descubrimiento del fuego","H",0.993],
  "ph-neolitico":["aldea del Neolítico con trigo, molienda y cabras","neolitico,aldea neolitica,origen de la agricultura,revolucion neolitica,sedentarios,domesticacion de animales","H",0.988],
  "ph-recolectores":["familia del Paleolítico recolecta frutos y raíces","recoleccion de frutos,recolectar frutos,recolectores,nomades del paleolitico","H",0.844],
  "co-plaza":["plaza de una ciudad colonial con iglesia, casas de adobe y tejas","plaza colonial,ciudad colonial,ciudades coloniales,plaza de armas,iglesia colonial","H",0.998],
  "co-mate":["familia colonial toma mate en su casa","familia colonial,vida cotidiana en la colonia,costumbres coloniales,tomar mate","HL",0.998],
  "co-alfarero":["alfarero de la época colonial modela vasijas de greda","alfarero,alfareros,artesano colonial,artesanos coloniales,oficios coloniales","HA",0.991],
  "in-tertulia":["damas y caballeros de 1810 conversan en un salón","tertulia patriota,tertulias patriotas,criollos,elite criolla,salon de 1810","HL",0.786],
  "in-imprenta":["impresor de 1812 trabaja con una prensa de madera","aurora de chile,primera imprenta,camilo henriquez,primer periodico de chile","HL",1.095],
  "maya-astros":["sacerdote maya observa las estrellas desde un templo","astronomo maya,astronomia maya,astronomos mayas,observacion de los astros","H",1.01],
  "maya-pelota":["dos jugadores del juego de pelota maya con una pelota de caucho","juego de pelota,juego de pelota maya,juegos mayas","HF",1.0],
  "maya-guerra":["guerrero maya con penacho, escudo y lanza frente a una pirámide","guerrero maya,guerreros mayas,guerras mayas","H",1.01],
  "in-llamas":["caravana inca de llamas cargadas por un camino de piedra","llamas de carga,caravana inca,ganaderia inca,comercio inca","H",0.988],
  "co-escuela":["fraile franciscano enseña a leer a niños en la época colonial","escuela colonial,educacion colonial,evangelizacion,misioneros,frailes,franciscanos","H",0.978],
  "co-hacienda":["hacienda colonial con corredor, tejas y viñas","hacienda colonial,haciendas,la hacienda,vida en la hacienda","H",0.988],
  "ci-materiales":["objetos de madera, metal, vidrio, plástico, goma y lana","propiedades de los materiales,tipos de materiales,diferentes tipos de materiales,madera metal,impermeable,flexible","CT",0.995],
  "ci-capas":["la Tierra cortada para mostrar corteza, manto y núcleo","capas de la tierra,interior de la tierra,corteza terrestre,manto terrestre,nucleo terrestre,litosfera","CH",0.998],
  "ci-cometa":["cometa con su cola brillante en el cielo nocturno","cometas,cometa con cola,cola del cometa","C",0.995],
  "ci-alimentos":["grupos de alimentos: verduras, frutas, legumbres, pan, lácteos, pescado y huevos","grupos de alimentos,grupo de alimentos,clasificar los alimentos,tipos de alimentos,consumo de alimento,nutrientes","CFO",0.995],
  "ci-asteroides":["asteroides rocosos en el espacio con el Sol a lo lejos","asteroides,asteroide,cinturon de asteroides","C",0.995],
  "ef-lateralidad":["niño de espaldas dentro de un aro, con un cono a su izquierda y un balón a su derecha","izquierda y derecha,derecha e izquierda,derecha izquierda,lateralidad,ubicacion espacial,nociones espaciales,dentro y fuera","F",1.011],
  "ef-emociones":["tres niños expresan con el cuerpo: uno salta, otro se agacha y otro se siente orgulloso","expresar emociones con el cuerpo,estados de animo,expresando sensaciones,expresar sensaciones,movimientos expresivos,mimica","FO",1.045],
  "ef-roles":["un niño lidera con una tablilla, una niña lleva los balones y otro pone los conos","roles en el equipo,diferentes roles,roles asignados,asumir roles,recoger los materiales,capitan","FO",1.009],
  "ef-senal":["estudiantes avanzan juntos hacia donde señala el profesor","seguir instrucciones,responder a una senal,senal del profesor,cambios de direccion,cambio de direccion","F",0.993],
  "ef-saludo":["dos equipos se saludan de mano al terminar el partido","saludar al otro equipo,juego limpio,fair play,respetar al rival,saludo entre equipos","FO",0.993],
  "or-intereses":["niña mira orgullosa sus dibujos, junto a una guitarra y un balón","mis intereses,mis habilidades,mis talentos,caracteristicas personales,habilidades e intereses,reconocer sus intereses,gustos e intereses,lo que me gusta","OL",1.025],
  "geo-altiplano":["altiplano con flamencos en un salar, camélidos y volcanes nevados","altiplano,altiplanico,altiplanica,salar,salares,flamencos,norte grande","HC",0.996],
  "geo-costa":["costa rocosa con olas, gaviotas y botes en una caleta","costa,costero,costera,litoral,borde costero,planicies litorales","HC",1.0],
  "geo-mediterraneo":["paisaje mediterráneo de cerros secos, espino, palmeras y un valle verde","mediterraneo,clima mediterraneo,ambiente mediterraneo,matorral,espino,zona central","HC",0.993],
  "civ-congreso":["sala de un congreso con parlamentarios en sus asientos","congreso,congreso nacional,parlamento,senadores,diputados,poder legislativo,constitucion politica","H",1.004],
  "civ-derechos":["niños que juegan, comen y leen en un parque junto a adultos que los cuidan","derechos de los ninos,derechos de los ninos y ninas,ninos tienen derechos,derecho a jugar,derechos del nino,cuidado especial","HO",1.007],
  "me-salon":["familia noble medieval come en el salón de su castillo","salon del castillo,vida en el castillo,familia noble,nobleza medieval","H",1.084],
  "ci-turbina":["un ventilador mueve una turbina de viento que enciende una ampolleta","transformacion de la energia,transformaciones de la energia,energia de una forma a otra,transforma la energia,generador electrico","CT",1.011],
  "ci-auto-solar":["auto de juguete con panel solar que avanza","auto solar,celda solar,energia del sol,panel solar","CT",1.0],
  "ci-atomo":["modelo de un átomo con su núcleo y electrones alrededor","atomo,atomos,modelo atomico,modelos atomicos,teoria atomica,electrones,protones,neutrones","C",1.018],
  "ci-molecula":["modelo de la molécula de agua: un oxígeno unido a dos hidrógenos","molecula,moleculas,molecula de agua,compuesto quimico,hidrogeno y oxigeno","C",1.0],
  "te-probar":["estudiantes prueban un prototipo de riego y anotan los resultados","probar el prototipo,poner a prueba,evaluar la solucion,evaluar el producto,soluciones tecnologicas,mejorar el diseno","TC",1.004],
  "te-necesidad":["estudiante observa una silla rota y piensa cómo arreglarla","identificar una necesidad,detectar un problema,oportunidades o necesidades,resolver un problema tecnologico,necesidad tecnologica","T",0.996],
  "cq-cosmovision":["familia indígena agradece a la tierra y al sol con maíz, zapallos y flores","cosmovision indigena,cosmovision,ceremonia indigena,creencias indigenas,madre tierra,relacion con la naturaleza","H",1.011],
  "cq-alimentos":["alimentos originarios de América: maíz, papas, tomates, cacao, ají, porotos y palta","alimentos americanos,alimentos de america,productos americanos,intercambio de alimentos,papa y maiz","H",1.009],
  "cq-ciudad":["españoles trazan una ciudad con cuerdas y estacas junto a un río","fundacion de ciudades,fundar ciudades,fundacion de santiago,trazado de la ciudad,plano de damero","H",1.012],
  "cq-europa":["caballo, vaca, ovejas, trigo y uvas traídos de Europa","animales traidos de europa,productos europeos,alimentos europeos,trajeron caballos","H",1.014],
  "cq-mapa":["cartógrafo europeo del siglo XVI dibuja un mapa de América","cartografo,cartografia,mapa antiguo,nuevo mundo,mundo conocido","H",1.014],
  "an-rana":["ciclo de vida de la rana: huevos, renacuajo, renacuajo con patas y rana adulta","ciclo de vida de la rana,renacuajo,renacuajos,metamorfosis de la rana,ciclo de vida de los anfibios","C",1.005],
  "an-perra":["perra amamanta a sus cachorros","amamanta,amamantan,cachorros,viviparo,viviparos,crias de los mamiferos,perra con sus cachorros","CL",1.009],
  "an-nido":["ave alimenta a sus polluelos en el nido","nido,nidos,polluelos,cuidado de las crias,aves alimentan","CL",1.004],
  "an-tortuga":["tortugas marinas nacen de huevos en la arena y van al mar","tortuga marina,tortugas marinas,nacimiento de tortugas,reptiles nacen,eclosion","CL",1.007],
  "an-vaca":["vaca con su ternero en el campo","ternero,terneros,vaca con su cria,crias de la vaca","CL",1.014],
  "an-salmon":["pareja de salmones sobre su nido con huevos en el río","salmon,salmones,desove,huevos de peces,ovas,fecundacion externa","C",1.007],
  "se-fecundacion":["espermatozoides llegan al óvulo: fecundación","fecundacion,fecundar,union de gametos,reproduccion humana","CO",1.005],
  "se-embarazo":["mujer embarazada junto a su pareja","embarazo,embarazada,gestacion,etapa prenatal","CO",1.0],
  "se-bebe":["madre y padre con su bebé recién nacido","recien nacido,recien nacida,nacimiento de un bebe,nuevo individuo","CO",1.003],
  "se-control":["matrona muestra una ecografía a una mujer embarazada","ecografia,control prenatal,control del embarazo,matrona","CO",0.991],
  "se-consulta":["profesional de salud orienta a una pareja adulta","control de la natalidad,consulta de salud,salud sexual,orientacion en salud,anticonceptivos","CO",0.986],
  "se-padres":["padre da la mamadera a su bebé junto a la madre","paternidad responsable,maternidad responsable,paternidad y maternidad,paternidad y la maternidad,cuidado del bebe,crianza","CO",0.99],
  "se-pareja":["pareja joven adulta conversa con respeto en una plaza","sexualidad,afectividad,relacion afectiva,relaciones afectivas,respeto mutuo,relacion de pareja","CO",1.003],
  "se-metodos":["métodos anticonceptivos: pastillas, preservativo en su envoltorio e inyectable","metodos anticonceptivos,anticonceptivos,metodos de control,preservativo,preservativos,metodos de barrera","CO",1.079],
  "se-feto":["feto dentro del útero con la placenta y el cordón umbilical","feto,placenta,cordon umbilical,desarrollo fetal,vientre materno,dentro del utero","CO",0.845],
  "se-clase":["profesora guía una conversación de curso con estudiantes sentados en círculo","clase de sexualidad,educacion sexual,mitos y verdades","CO",0.985],
  "se-crece":["recién nacido, bebé que gatea y niño que ya camina","primeros anos de vida,etapas del crecimiento,crecimiento del bebe,gatear","CO",1.13],
  "cq-encuentro":["indígenas y españoles se encuentran en una playa de América, con carabelas al fondo","encuentro de dos mundos,llegada de los espanoles,llegada de los europeos,encuentro cultural,choque de culturas","H",1.0],
  "cq-aztecas":["gobernante azteca se encuentra con un capitán español frente a Tenochtitlan","moctezuma,hernan cortes,conquista de mexico,conquista del imperio azteca","H",1.0],
  "cq-parlamento":["jefes mapuche y autoridades españolas conversan en un parlamento","parlamento,parlamentos,parlamento de quilin,guerra de arauco,mapuches y espanoles","H",1.002],
  "cq-salud":["mujer indígena cuida a una enferma con hierbas medicinales","viruela,epidemias,enfermedades traidas,catastrofe demografica,hierbas medicinales,medicina indigena","H",1.0],
  "cq-debate":["fraile y sabio debaten con libros en el siglo XVI","bartolome de las casas,debate de valladolid,derechos de los indigenas,legitimidad de la conquista","H",0.985],
  "an-ovivi":["comparación: ovíparos (gallina y tortuga) y vivíparos (perra y vaca)","oviparos y viviparos,oviparo y viviparo,comparar oviparos","C",0.993]
};
const ESC_AS = [[/Ciencias(?! *Soc)|Biolog|Qu[ií]mica|F[ií]sica$/i, "C"], [/Educaci[oó]n F[ií]sica/i, "F"], [/Orientaci/i, "O"], [/Historia|Geograf|Ciudadan/i, "H"], [/Lengua|Literatura|Ingl[eé]s/i, "L"], [/Matem/i, "X"], [/Artes/i, "A"], [/M[uú]sica/i, "M"], [/Tecnolog/i, "T"]];
const escAsig = (a)=> (ESC_AS.find(([r])=> r.test(a || "")) || [0, ""])[1], ESC_URL = (k)=> `3d/e-${k}.webp`, hayEsc = (k)=> typeof k === "string" && Object.prototype.hasOwnProperty.call(ESCENAS, k.replace(/^e-/, "")), esEsc = (id)=> /^3d:e-/.test(String(id || ""));
const llanoE = (t)=> " " + sinT(t).replace(/[^a-z0-9]+/g, " ").trim() + " ";
/* Palabras de cada escena, sin tildes, y su asignatura */
const ESC_P = Object.entries(ESCENAS).map(([k, v])=> ({k, P:v[1].split(",").map(p=> llanoE(p)), as:v[2]}));
/* Escena cuyo tema aparece nombrado en la lámina. El título pesa más; un tema de varias palabras, más que una sola */
function escenaDe(tit, txt, asig, usadas){ const A = llanoE(tit), B = llanoE(txt), a = escAsig(asig); let m = null; ESC_P.forEach(({k, P, as})=>{ if((usadas && usadas.has(k)) || (a && !as.includes(a))) return; let n = 0, d = 1e6; /* si empatan, la que se nombra primero */ P.forEach(p=>{ const w = p.trim().split(" ").length; if(A.includes(p)){ n += 3 * w; d = Math.min(d, A.indexOf(p)); } else if(B.includes(p)) n += 1.5 * w; }); if(n && (!m || n > m.n || (n === m.n && d < m.d))) m = {k, n, d}; }); return m && m.n >= 1.5 ? m.k : ""; }
const ESC_K = (l)=> !["tarjetas","vf","clasifica","ordena"].includes(l.k);
/* Movimientos que tienen su propia escena */
const ESC_MOV = {correr:"carrera", cuerda:"cuerda", pelota:"futbol", lanzar:"pase", aro:"basquetbol", equilibrio:"viga", estirar:"elongacion", saltar:"salto", sentadilla:"sentadilla", estocada:"estocada", botar:"botar", arquero:"arquero", trepar:"trepar", tenis:"tenis", rueda:"rueda", respirar:"respirar", nadar:"nadar", twist:"baile", robot:"baile"};
/* Láminas que cierran la clase: si la IA no eligió imagen, llevan una de cierre. Varía según el título */
const ESC_FIN = {salida:["ticket"], cierre:["cierre-circulo", "celebrar", "equipo-manos"]}, finDe = (l, no)=>{ const L = ESC_FIN[l.k].filter(k=> !no.has(k)); return L.length ? L[[...(l.tit || "")].reduce((a, x)=> a + x.charCodeAt(0), 0) % L.length] : ""; };
/* Lista que recibe la IA: primero las de la asignatura */
const catEsc = (asig)=>{ const a = escAsig(asig); return Object.entries(ESCENAS).filter(([, v])=> !a || v[2].includes(a) || (a !== "X" && v[2].includes("O"))).map(([k, v])=> `${k}=${v[0]}`).join("; "); };
/* Temas en que nunca se buscan fotos en internet */
const DELIC = / (pubert|adolescen|sexual|menstrua|genital|reproductor|reproductive|reproduccion humana|human reproduction|espermat|ovari|ovulo|ovary|utero|uterus|vagina|pene |penis|testicul|testicle|mamas |senos |breast|embaraz|pregnan|parto|childbirth|desnud|nude|naked|body changes|cambios corporales|cambios fisicos|vello |body hair|puberty|teenage body|abuso|suicid|autoles|droga|drug|alcohol|violencia|violence)/;
const temaDelic = (...t)=>{ const P = typeof herrActual !== "undefined" && herrActual === "presenta" && PRES.doc, f = P ? null : st.ficha; return DELIC.test(llanoE(t.concat(P ? [P.tit, P.obj, (P.inds || []).join(" ")] : f ? [f.data.titulo, f.data.objetivo] : []).join(" "))); };
/* Pone las escenas que corresponden. R: las que eligió la IA {índice: clave} */
function ponEscenas(P, R, solo){ const us = new Set(P.laminas.map(l=> esEsc(l.pic) ? l.pic.slice(5) : "").filter(Boolean)); let n = 0; const TX = sisDe(P).filter(s=> TEMA_I[s].x), pon = (l, k)=>{ us.add(k); l.pic = "3d:e-" + k; delete l.foto; n++; };
  const L = P.laminas.map((l, i)=> ({l, i})).filter(z=> (solo === undefined || z.i === solo) && ESC_K(z.l) && !z.l.fig && !z.l.foto && !z.l.pic), pidio = new Set() /* la IA propuso una que ya estaba puesta: se busca otra por el texto */;
  L.forEach(({l, i})=>{ const k = R && String(R[i] || "").replace(/^e-/, ""); if(k && hayEsc(k)) us.has(k) ? pidio.add(l) : pon(l, k); });
  /* Primero la portada, después las láminas que enseñan y al final el objetivo. En una pregunta solo decide la IA: por las palabras podría delatar la respuesta */
  const or = (l)=> l.k === "objetivo" ? 2 : l.k === "portada" ? 0 : 1;
  L.filter(z=> !z.l.pic).sort((x, y)=> or(x.l) - or(y.l)).forEach(({l})=>{ const no = new Set([...us].concat(l.eno || [])), mv = l.mov && ESC_MOV[l.mov], po = l.k === "portada"; let k = "";
    if(mv && !no.has(mv)) k = mv; else if(po){ const t = l.tit + " " + P.tit, x = textoLam(l) + " " + (P.obj || ""); k = escenaDe(t, x, P.asig, no); } else if(ESC_FIN[l.k] && !(R && R[P.laminas.indexOf(l)] && !pidio.has(l))) k = finDe(l, no); if(!k && !mv && !po && (!R || pidio.has(l)) && l.k !== "pregunta") k = escenaDe(l.tit, textoLam(l) + " " + (l.q || ""), P.asig, no);
    /* En una clase de una cultura, una época o el espacio, las palabras sueltas engañan: solo entran imágenes de ese tema */
    if(k && TX.length && !ESC_FIN[l.k] && !esDe("e-" + k, TX)) k = "";
    if(k) pon(l, k); else if(!TX.length) { const d = dibDe(l, P.asig, new Set(P.laminas.map(x=> x.pic).filter(Boolean))); if(d) l.pic = d; } }); return n; }
/* Ninguna imagen se repite en una presentación: ni entre láminas, ni entre los íconos, ni un ícono con la imagen de una lámina.
   Entre dos iguales queda la que eligió el profesor. Si una lista tiene un ícono repetido, toda la lista pasa a llevar números, para que quede pareja. Devuelve cuántas láminas perdieron su imagen */
const claveImg = (l)=> l.fig ? "g:" + JSON.stringify(l.fig) : l.foto ? "f:" + (l.foto.id || l.foto.t || l.foto.u) : l.pic ? "u:" + PIC_URL(l.pic) : l.mov ? "m:" + l.mov : "";
const yaUsada = (P, l)=>{ const k = claveImg(l); return k ? P.laminas.findIndex(x=> x !== l && claveImg(x) === k) : -1; };
function sinRepetir(P){ let q = 0; const us = new Set(), L = P.laminas; [...L].sort((a, b)=> (b.fm ? 1 : 0) - (a.fm ? 1 : 0)).forEach(l=>{ const k = claveImg(l); if(!k) return; if(!us.has(k)){ us.add(k); return; } if(l.fig){ if(l.k !== "pregunta"){ delete l.fig; q++; } return; } delete l.foto; delete l.mov; delete l.fm; l.pic = 0; q++; });
  const de = (e)=>{ let u = ""; try{ u = iluL(e); }catch(x){} return "u:" + (u || e); };
  const lista = (I, quita)=>{ const K = I.filter(Boolean).map(de); if(new Set(K).size < K.length || K.some(k=> us.has(k))) quita(); else K.forEach(k=> us.add(k)); }, e = (t)=> LAM.par(t).e, s = (t)=> LAM.par(t).t;
  L.forEach(l=>{ ["pts","pasos","ops"].forEach(c=>{ if(Array.isArray(l[c])) lista(l[c].map(e), ()=>{ l[c] = l[c].map(t=> e(t) ? s(t) : t); }); }); ["af","co"].forEach(c=>{ if(Array.isArray(l[c])) lista(l[c].map(x=> e(x.t)), ()=> l[c].forEach(x=>{ if(e(x.t)) x.t = s(x.t); })); }); if(Array.isArray(l.cartas)) lista(l.cartas.map(x=> x.e), ()=> l.cartas.forEach(x=>{ x.e = ""; })); }); return q; }
/* La IA lee cada lámina y elige una escena, o ninguna */
async function escenasIA(P, solo){ const L = P.laminas.map((l, i)=> ({l, i})).filter(z=> (solo === undefined || z.i === solo) && ESC_K(z.l) && !z.l.fig && !z.l.foto && !z.l.pic); if(!ajustes.clave || !navigator.onLine || !L.length) return null; const no = new Set(P.laminas.map(l=> esEsc(l.pic) ? l.pic.slice(5) : "").filter(Boolean));
  try{ const r = extraerJSON(await Promise.race([llamarGemini(`Eres editor de material escolar en Chile. Presentación de ${P.asig}, ${P.curso}: "${P.tit}". ${P.obj ? `Objetivo: ${P.obj}` : ""}
Elige para cada lámina la ilustración que muestra justo lo que dice. Solo sirven estas (clave=lo que se ve):
${catEsc(P.asig)}
Láminas:
${L.map(z=> `${z.i}: ${z.l.k}. ${textoLam(z.l)}${(z.l.eno || []).length ? ` (no uses: ${z.l.eno.join(", ")})` : ""}`).join("\n")}
Reglas: todas las ilustraciones son del tema de la presentación: nunca de otra civilización, época, lugar, planeta o especie. Sé estricto. Si un estudiante preguntaría qué tiene que ver la ilustración con la lámina, deja "" . Sin repetir claves${no.size ? ` y sin usar: ${[...no].join(", ")}` : ""}. En una pregunta, que no muestre la respuesta.
Responde SOLO con JSON: {"escenas":[{"i":0,"clave":"etapas"}]}`, null, {json:true}), espera(40000).then(()=>{ throw 0; })])), R = {}; (Array.isArray(r) ? r : r.escenas || []).forEach(x=>{ const l = P.laminas[+x.i]; if(l && !(l.eno || []).includes(String(x.clave))) R[+x.i] = String(x.clave || ""); }); return R; }catch(e){ return null; } }

/* =====================================================================
   Pruebas: las mismas ilustraciones acompañan a las preguntas, sin revelar la respuesta ni repetirse
   ===================================================================== */
const CAT_ESC_EV = (asig)=> `Ilustraciones de la app (primera opción). Se piden por su clave:
{"dib":"fotografia","esc":"clave","t":"título opcional"} (una ilustración)
{"dib":"galeria","t":"título opcional","i":[{"esc":"clave1","n":"A"},{"esc":"clave2","n":"B"}]} (2 a 4 ilustraciones para comparar)
En "noticia", "infografia", "afiche" y "receta" puedes agregar "foto":{"esc":"clave"} si una muestra justo eso.
Claves (clave=lo que se ve): ${catEsc(asig)}.
Úsalas para que el estudiante entienda mejor la situación o la actividad por la que se pregunta: la ilustración es el ejemplo concreto de lo que dice la pregunta. Solo si calza justo; si ninguna calza, la pregunta va sin ilustración. Sin repetir clave en toda la prueba. La ilustración no muestra la respuesta correcta ni destaca una alternativa. Pregunta solo por lo que dice la descripción de la clave, no por cantidades, colores ni detalles que no aparecen ahí.${/Matem/.test(asig || "") ? " En Matemática van primero las figuras y los gráficos con los datos del ejercicio; la ilustración solo acompaña un problema cuyos datos no la contradicen." : `
Foto real (respaldo, solo si ninguna clave muestra lo que se necesita y eso existe de verdad y se puede fotografiar): {"dib":"fotografia","q":"pudu deer | small deer forest","es":"pudú"} ("q": 2 o 3 búsquedas en inglés separadas por |, de la más exacta a la más general; "es": en español, lo que debe verse). La app la busca, la revisa y, si ninguna corresponde, la quita: esa pregunta debe poder responderse también sin la foto. Nunca pidas fotos de pubertad, sexualidad, cuerpo sin ropa, violencia ni drogas.`}`;
const VACIAS_E = new Set("para como cada esta este estos estas desde hasta entre sobre porque cuando donde todos todas algunos mucho mucha muchos menos antes despues durante puede pueden tiene tienen hacer hace siempre nunca solo misma mismo otra otro otros junto mejor mayor menor correcta alternativa".split(" "));
const raizE = (t)=> [...new Set(llanoE(t).trim().split(" ").filter(x=> x.length > 3 && !VACIAS_E.has(x)).map(x=> x.slice(0, 5)))];
/* ¿La ilustración deja ver una alternativa? Se compara lo que muestra con las palabras de las opciones que no estén ya en la pregunta */
function delataEsc(k, it){ if(k === "an-ovivi") return true; /* lleva la respuesta escrita */ const e = enunciado(it) || "", E = new Set(raizE(e)), V = new Set(raizE(ESCENAS[k][0])), ops = Array.isArray(it.opciones) ? it.opciones.map(String) : []; if(/\b(cuant[oa]s?|que letra|como se llama|nombre de|que muestra)\b/.test(llanoE(e))) return true; return ops.some(o=> raizE(o).some(w=> V.has(w) && !E.has(w))); }
const sueltaE = (it)=> it && typeof it === "object" && !it.fig && !it.figOps && it.r == null && !/\b(?:texto|observa|segun (?:el|la)|imagen|grafico|tabla|figura|fragmento|lectura)\b/.test(llanoE(enunciado(it) || ""));
/* Aunque la elija la IA, la pregunta tiene que nombrar algo que la ilustración muestra */
const calzaEsc = (k, t)=>{ const V = new Set(raizE(ESCENAS[k][0] + " " + ESCENAS[k][1].replace(/,/g, " "))); return raizE(t).some(w=> V.has(w)); };
/* Lugares donde cabe una ilustración: preguntas de selección y de desarrollo que no dependen de un texto */
function lugaresEsc(d){ const L = []; (d.niveles || []).forEach((nv, n)=> nv.secciones.forEach((s, i)=>{ const pre = nv.secciones[i - 1]; if((pre && pre.tipo === "texto") || !["seleccion", "abierta"].includes(s.tipo)) return; (s.items || []).forEach(it=>{ if(sueltaE(it)) L.push({n, s, it, t:enunciado(it)}); }); })); return L; }
const usadasEsc = (nv)=> new Set(nv.secciones.flatMap(s=> [s.fig].concat((s.items || []).map(i=> i && i.fig))).flatMap(f=> f ? SIMAT.fotosDe(f) : []).map(x=> x.esc).filter(Boolean));
const FIG_ESC = (k)=> ({dib:"fotografia", esc:k, es:ESCENAS[k][0], q:ESCENAS[k][0]});
/* Sin IA solo entra la que calza con claridad: la pregunta nombra uno de los temas principales de la ilustración (los primeros de su lista, o uno de varias palabras).
   En Lenguaje e Inglés no, porque ahí una palabra suelta suele ser vocabulario o parte de una cita */
const claraE = (l, asig, us)=>{ if(escAsig(asig) === "L" || / (?:con|a) que [a-z]+ (?:se relaciona|corresponde)|que concepto|quien /.test(llanoE(l.t))) return ""; /* no nombra su tema: la ilustración podría confundir o dar una pista falsa */ const k = escenaDe(l.t, "", asig, us); if(!k) return ""; const t = llanoE(l.t), V = new Set(raizE(ESCENAS[k][0])); return !["santiago", "campo", "clase", "datos", "medir"].includes(k) && ESCENAS[k][1].split(",").some((p, i)=> t.includes(llanoE(p)) && (p.includes(" ") || (i < 3 && raizE(p).some(w=> V.has(w))))) ? k : ""; };
/* Imágenes que ya pidió la prueba: pasan a la ilustración de la app. Si no hay, queda la foto de internet como respaldo cuando la IA puede revisarla; si no, se quita */
function resuelveEsc(d, cfg, quita=true){ const no = new Set(); let n = 0; (d.niveles || []).forEach(nv=>{ const us = usadasEsc(nv); nv.secciones.forEach(s=> [s].concat(s.items || []).forEach(o=>{ const f = o && o.fig; if(!f) return;
    if(["escena", "cadena", "ciclo"].includes(f.dib) && Array.isArray(f.i)) f.i.forEach(x=>{ if(Array.isArray(x) && x[2] && /^b-/.test(String(x[0])) && !(x[2].f && x[2].f.id)) x.length = 2; });
    SIMAT.fotosDe(f).forEach(x=>{ if(x.f && x.f.id) return; if(hayEsc(x.esc)) return; const k = escenaDe(x.es || "", x.n || "", cfg.asig, us); if(k && !(o.pregunta && delataEsc(k, o))){ us.add(k); x.esc = k; delete x.f; delete x.nf; n++; } else if(quita && !x.f && !(ajustes.clave && navigator.onLine && !/Matem/.test(cfg.asig || "") && !DELIC.test(llanoE([x.q, x.es, d.titulo, d.objetivo, cfg.tema].join(" "))))) no.add(x); }); })); });
  if(no.size) quitarSinFoto({data:d}, no); return n; }
/* ---------- Textos de las pruebas: cada lectura lleva su propia imagen, además del texto ----------
   1) Los textos guardados en la app tienen la suya. 2) Para los demás elige la IA entre todas las ilustraciones.
   3) Si ninguna corresponde, pide una foto real, que se revisa antes de ponerla. */
const TXT_ESC = {"La bufanda perdida":"bufanda", "Las abejas trabajan en equipo":"colmena", "El reloj de don Anselmo":"reloj-torre", "¿Por qué bostezamos?":"bostezo", "Lluvia de julio":"lluvia", "La última función":"circo", "Escuela rural convierte su basura en huerta":"compost", "La carta equivocada":"carta", "Menos tarea, más tiempo":"tarea", "El desafío que duró un día":"desvelo", "The lost dog":"perro-perdido", "Why do we need sleep?":"dormir",
  /* "-": ninguna ilustración muestra justo lo que cuenta, así que va sin imagen */
  "La laguna de los dos colores":"-", "El paraguas amarillo":"-", "El coro del estanque":"-", "Los caminos invisibles de las hormigas":"-", "Un comedero para los pájaros del patio":"-", "La biblioteca que llega en bicicleta":"-", "El pudú, un ciervo de bolsillo":"selva", "La receta con una letra menos":"-", "La bodega del faro":"-", "Faros: luces que hablan":"-", "En defensa del último de la fila":"-", "El hombre que guardaba el viento":"-", "El asiento diecisiete":"-", "Elogio del aburrimiento":"-", "El desierto que despierta":"desierto-florido", "Estudiantes crean un mapa de sonidos de su pueblo":"-", "La campana del lago":"-", "Un reloj que funciona con sombra":"-", "¿Dónde se van los sueños?":"dormir", "Reunión en la sala de Música":"-",
  "El último turno":"-", "El concurso de silencios":"-", "Instrucciones para volver":"-", "La mancha":"-", "Mudanza":"-", "La dictadura del corazoncito":"-", "Discurso para una cancha vacía":"-", "¿Y si el recreo fuera más largo?":"recreo", "Segundas oportunidades":"-", "La zapatilla que prometía demasiado":"zapatilla"};
const titTx = (s)=> String(s.titulo || "").replace(/^\W*(?:(?:inicio|desarrollo|cierre)\s*:\s*|(?:texto|lectura|fuente|noticia)\s*(?:n[°º.]*\s*)?(?:\d+|[A-D])\s*[:.\-–]\s*)/i, "").trim();
function textosSinImg(d){ const L = []; (d.niveles || []).forEach((nv, n)=> nv.secciones.forEach((s, i)=>{ const t = String(s.contenido || ""), sig = nv.secciones[i + 1]; if(s.tipo !== "texto" || s.fig || s.soloFig || s.sinIlu || t.trim().split(/\s+/).length < 25 || /ejemplo resuelto|instruccion|antes de empezar/.test(llanoE(s.titulo)) || !sig || sig.tipo === "texto") return; const P = []; for(let k = i + 1; k < nv.secciones.length && nv.secciones[k].tipo !== "texto"; k++) P.push(...(nv.secciones[k].items || []).filter(x=> x && typeof x === "object")); L.push({n, s, t, P}); })); return L; }
/* La imagen no puede mostrar una respuesta que el texto no dice */
const delataTx = (v, l)=>{ const V = new Set(raizE(v)), T = new Set(raizE(l.s.titulo + " " + l.t)); return l.P.some(it=> Array.isArray(it.opciones) && it.correcta >= 0 && raizE(it.opciones[it.correcta] || "").some(w=> V.has(w) && !T.has(w))); };
/* Sin IA: el título nombra un tema principal de la ilustración, y el texto también habla de eso */
const claraTx = (l, us)=>{ const f = TXT_ESC[titTx(l.s)]; if(f === "-") return ""; if(f && hayEsc(f) && !us.has(f)) return f; const A = llanoE(titTx(l.s)), B = llanoE(l.t), m = ESC_P.find(({k, P})=> !us.has(k) && P.some((p, i)=> A.includes(p) && B.includes(p) && (p.trim().includes(" ") || i < 2))); return m && !["leer", "cuentos", "escribir", "clase", "datos", "campo", "santiago", "pensar"].includes(m.k) && !delataTx(ESCENAS[m.k][0], l) ? m.k : ""; };
async function escenasTexto(d, cfg, o={}){ const L = textosSinImg(d); if(!L.length) return 0; let n = 0; const US = (d.niveles || []).map(usadasEsc), pon = (l, k)=>{ US[l.n].add(k); l.s.fig = FIG_ESC(k); n++; };
  L.forEach(l=>{ const f = TXT_ESC[titTx(l.s)]; if(f && hayEsc(f) && !US[l.n].has(f)) pon(l, f); }); const Q = L.filter(l=> !l.s.fig); if(!Q.length) return n; let R = null;
  if(ajustes.clave && navigator.onLine && !o.sinIA) for(let v = 0; v < 2 && !R; v++) try{ const r = extraerJSON(await Promise.race([llamarGemini(`Eres editor de pruebas de lectura en Chile (${cfg.asig}, ${cfg.curso}). Cada texto lleva una imagen, como en los cuadernillos del SIMCE. Elige la de cada uno.
Ilustraciones disponibles (clave=lo que se ve):
${catEsc("")}
Textos:
${Q.map((l, i)=> `${i}: «${l.s.titulo}». ${l.t.replace(/\s+/g, " ").slice(0, 900)}${l.P.length ? `\n   Respuestas correctas que la imagen no debe mostrar: ${l.P.filter(it=> Array.isArray(it.opciones) && it.correcta >= 0).map(it=> it.opciones[it.correcta]).join(" / ").slice(0, 400)}` : ""}`).join("\n")}
Reglas:
- "clave": la ilustración que muestra al personaje, lugar, objeto o hecho principal del texto. Si contradice el texto, si solo es del tema en general o si un estudiante preguntaría qué tiene que ver, déjala en "". Sin repetir claves.
- Si "clave" queda en "", pide una foto real: "es" dice en español, en pocas palabras, el lugar, animal, objeto o fenómeno concreto que aparece en el texto y se puede fotografiar, sin personas reconocibles; "q" trae 2 o 3 búsquedas en inglés separadas por |, de la más exacta a la más general, de 1 a 3 palabras cada una.
- La imagen no muestra cómo termina la historia ni una respuesta.
Responde SOLO con JSON: {"textos":[{"i":0,"clave":"","es":"faro junto al mar","q":"lighthouse coast | lighthouse"}]}`, null, {json:true, temp:0.2}), espera(45000).then(()=>{ throw 0; })])); const M = {}; (Array.isArray(r) ? r : r.textos || []).forEach(x=>{ if(x && isFinite(+x.i)) M[+x.i] = x; }); if(Object.keys(M).length) R = M; }catch(e){}
  Q.forEach((l, i)=>{ const x = R && R[i], us = US[l.n], k = x ? String(x.clave || "").replace(/^e-/, "") : ""; if(k && hayEsc(k) && !us.has(k) && !delataTx(ESCENAS[k][0], l)){ pon(l, k); return; } const c = claraTx(l, us); if(c){ pon(l, c); return; }
    const es = x ? String(x.es || "").trim().slice(0, 90) : "", q = x ? String(x.q || "").trim().slice(0, 120) : ""; if(es && q && !delataTx(es, l) && !DELIC.test(llanoE([q, es, d.titulo, d.objetivo, l.s.titulo].join(" ")))){ l.s.fig = {dib:"fotografia", q, es}; n++; return; } if(R) l.s.sinIlu = 1; }); return n; }
/* El profesor pidió la prueba sin imágenes de apoyo: se quitan ilustraciones y fotos, salvo que una pregunta trate de lo que se ve en ellas. Gráficos, tablas y figuras quedan */
const DECO = ["fotografia", "galeria", "escena"], CITA_IMG = /\b(?:observa|mira|imagen(?:es)?|foto(?:s|grafias?)?|ilustracion(?:es)?|dibujos?|figuras?|laminas?|letra [a-h]|picture|photo|look at)\b/;
function quitarApoyo(d){ let n = 0; const cita = (it)=> CITA_IMG.test(llanoE(typeof it === "object" && it ? enunciado(it) : it)); (d.niveles || []).forEach(nv=> nv.secciones.forEach((s, i)=>{ const P = []; if(s.tipo === "texto") for(let k = i + 1; k < nv.secciones.length && nv.secciones[k].tipo !== "texto"; k++) P.push(...(nv.secciones[k].items || []));
    if(s.fig && !P.some(cita)){ if(DECO.includes(s.fig.dib) && String(s.contenido || "").trim()){ delete s.fig; n++; } else if(s.fig.foto){ delete s.fig.foto; n++; } }
    (s.items || []).forEach(it=>{ if(it && it.fig && DECO.includes(it.fig.dib) && !cita(it) && !cita(s.consigna)){ delete it.fig; n++; } }); })); return n; }
/* ---------- Cuántas preguntas llevan imagen ---------- */
/* Cuenta la que tiene su propia imagen o responde a una lámina, afiche o gráfico. La ilustración de un cuento acompaña la lectura y no cuenta */
const cuentaFigs = (nv)=>{ let n = 0, tot = 0, est = false; nv.secciones.forEach(s=>{ if(s.tipo === "texto"){ est = !!s.fig && (s.soloFig || !DECO.includes(s.fig.dib)); return; } (s.items || []).forEach(it=>{ tot++; if(est || (it && typeof it === "object" && (it.fig || it.figOps))) n++; }); }); return {n, tot}; };
const metaFigs = (cfg, nv)=> Math.min(+cfg.nFig || 0, cuentaFigs(nv).tot);
/* Si sobran, se quitan las que solo acompañan. Nunca una que la pregunta necesita */
function ajustaFigs(d, cfg){ if(!cfg.nFig || cfg.mant || !esEval(cfg.plantilla)) return; (d.niveles || []).forEach(nv=>{ let sobra = cuentaFigs(nv).n - metaFigs(cfg, nv); if(sobra <= 0) return; const L = nv.secciones.flatMap(s=> s.tipo === "texto" ? [] : (s.items || []).filter(it=> it && it.fig && DECO.concat("lamina").includes(it.fig.dib) && !CITA_IMG.test(llanoE(enunciado(it) + " " + (s.consigna || ""))))); while(sobra > 0 && L.length){ delete L.pop().fig; sobra--; } }); }
function avisoFigs(f){ const c = f.cfg || {}; if(!c.nFig || c.mant || !esEval(c.plantilla)) return; const M = f.data.niveles.map(nv=> ({x:cuentaFigs(nv), m:metaFigs(c, nv)})).find(z=> z.x.n !== z.m); if(!M) return; const {n} = M.x, m = M.m;
  avisoHoja(f, false, n < m ? `Quedaron ${nq(n, "pregunta", "preguntas")} con imagen de las ${m} que pediste. No había más imágenes que calzaran sin confundir ni dar la respuesta.` : `Quedaron ${nq(n, "pregunta", "preguntas")} con imagen y pediste ${m}. Las que sobran necesitan su figura, tabla o gráfico para poder responderse.`, "Preguntas con imagen"); }
async function escenasPrueba(d, cfg, o={}){ if(!esEval(cfg.plantilla)) return 0; if(cfg.figs === "no"){ quitarApoyo(d); return 0; } let n = 0; try{ n = resuelveEsc(d, cfg, !o.vieja) + await escenasTexto(d, cfg, o).catch(()=> 0); const L = lugaresEsc(d), ST = temaDoc(d, cfg); if(!L.length) return n; let R = null;
    if(ajustes.clave && navigator.onLine && !o.sinIA) try{ const r = extraerJSON(await Promise.race([llamarGemini(`Eres editor de pruebas escolares en Chile (${cfg.asig}, ${cfg.curso}). Elige qué ilustración acompaña a cada pregunta para que el estudiante entienda mejor la situación o la actividad. Solo sirven estas (clave=lo que se ve):
${catEsc(cfg.asig)}
Preguntas:
${L.map((l, i)=> `${i}: ${String(l.t).slice(0, 420)}${l.it && Array.isArray(l.it.opciones) ? ` Alternativas: ${l.it.opciones.map((x, j)=> x + (j === l.it.correcta ? " (correcta)" : "")).join(" / ").slice(0, 320)}` : ""}`).join("\n")}
Reglas: la ilustración es de la misma civilización, época, lugar, planeta o especie que nombra la pregunta, y muestra justo la situación, el lugar, el objeto o la acción que nombra la pregunta. Deja "" si solo es del tema en general, si contradice algún dato, si muestra o sugiere la respuesta correcta, o si un estudiante preguntaría qué tiene que ver. Sin repetir claves. Muchas preguntas pueden quedar en "".
Responde SOLO con JSON: {"escenas":[{"i":0,"clave":"pase"}]}`, null, {json:true}), espera(45000).then(()=>{ throw 0; })])); R = {}; (Array.isArray(r) ? r : r.escenas || []).forEach(x=>{ R[+x.i] = String(x.clave || "").replace(/^e-/, ""); }); }catch(e){ R = null; }
    (d.niveles || []).forEach((nv, q)=>{ const us = usadasEsc(nv), mio = L.map((l, i)=> ({l, i})).filter(z=> z.l.n === q), tope = Math.min(8, Math.max(2, Math.ceil(nv.secciones.reduce((a, s)=> a + (s.items || []).length, 0) * .4))), cupo = cfg.nFig ? Math.max(0, metaFigs(cfg, nv) - cuentaFigs(nv).n) : tope; let p = 0; const tocadas = new Set();
      mio.forEach(({l, i})=>{ if(p >= cupo) return; const k = R ? R[i] : claraE(l, cfg.asig, us) || deTema(l.t, ST, us); if(!k || !hayEsc(k) || us.has(k) || !catEscTiene(k, cfg.asig) || !calzaEsc(k, l.t) || delataEsc(k, l.it)) return; us.add(k); p++; n++;
        l.it.fig = FIG_ESC(k); if(l.s.tipo === "seleccion") tocadas.add(l.s); });
      if(!o.vieja) tocadas.forEach(s=>{ s.items = alternar(s.items); }); /* en una prueba ya hecha no cambia el orden de las preguntas */ }); }catch(e){} return n; }
const catEscTiene = (k, asig)=>{ const a = escAsig(asig); return !a || ESCENAS[k][2].includes(a) || (a !== "X" && ESCENAS[k][2].includes("O")); };
/* Pruebas hechas antes: se ofrece ponerles las ilustraciones */
function pintarEscPrueba(z, f){ if(!esEval((f.cfg || {}).plantilla) || f.cfg.mant || f.cfg.figs === "no" || f.cfg.nFig || f.escOk === 2 || f.filaDe) return; const d = JSON.parse(JSON.stringify(f.data)), a = f.escOk ? 0 : resuelveEsc(d, f.cfg, false), us = d.niveles.map(usadasEsc), c = textosSinImg(d).filter(l=>{ if(ajustes.clave) return true; const k = claraTx(l, us[l.n]); if(k) us[l.n].add(k); return !!k; }).length, b = c + (f.escOk ? [] : lugaresEsc(d)).filter(l=>{ const k = claraE(l, f.cfg.asig, us[l.n]); if(!k || delataEsc(k, l.it)) return false; us[l.n].add(k); return true; }).length; if(!(a + b)) return;
  z.innerHTML = `<div class="rev"><b>${c ? (c === 1 ? "Un texto está" : c + " textos están") + " sin imagen" : "Esta prueba puede llevar ilustraciones de la app"}</b><p>La imagen muestra la situación y no la respuesta. Las preguntas no cambian.</p><div class="fila2" style="margin-top:12px"><button type="button" class="btn sec" data-no>Dejar así</button><button type="button" class="btn pri" data-si>Ponerlas</button></div></div>`;
  z.onclick = async (e)=>{ const b_ = e.target.closest("button"); if(!b_) return; if("si" in b_.dataset){ recordarAntes(f); cargando(true, "Eligiendo ilustraciones…", "Leyendo cada pregunta"); let n = 0; try{ n = await escenasPrueba(f.data, f.cfg, {vieja:1}); }finally{ cargando(false); } if(figSVG.k) figSVG.k.clear(); f.escOk = 2; guardarFicha(); if(st.ficha === f) pintarHoja(); avisoHoja(f, !!n, n ? `Puse ${nq(n, "imagen", "imágenes")}. Revisa que calcen con los textos y las preguntas.` : "Ninguna ilustración calzaba bien con las preguntas. La prueba sigue igual."); toast(n ? `${n === 1 ? "1 imagen puesta" : n + " imágenes puestas"} ✓` : "Ninguna ilustración calzaba bien con las preguntas.", 4500); } else { f.escOk = 2; guardarFicha(); z.innerHTML = ""; } }; }

/* =====================================================================
   El tema manda: si la clase trata de los mayas, del sistema solar o del esqueleto, las láminas muestran imágenes de ese tema.
   Después se verifica imagen por imagen, para que ninguna sea de otra cultura, época o fenómeno
   ===================================================================== */
/* Cómo se reconoce cada sistema del cuerpo */
const SIS_T = {E:/\b(sistemas? (oseo|esqueletico)|(aparato|sistema) locomotor|esqueletos?|huesos?|osea|articulaciones)\b/, M:/\b(sistemas? muscular|(aparato|sistema) locomotor|musculos)\b/, D:/\b(sistemas? digestivo|aparato digestivo|digestion|digestiv[ao]s?)\b/, N:/\b(sistemas? nervioso|cerebro|neuronas?|medula espinal|nervios)\b/, R:/\b(sistemas? respiratorio|aparato respiratorio|pulmones|respiracion|vias respiratorias)\b/, C:/\b(sistemas? (circulatorio|cardiovascular)|aparato circulatorio|corazon|circulacion|la sangre|vasos sanguineos)\b/};
/* Palabras que muestran que el texto habla justo de esa parte */
const SIS_P = {
  E:{craneo:"craneo|craneal", columna:"columna|vertebras?|espalda|postura", costillas:"costillas?|caja toracica|torax", "h-femur":"femur", pelvis:"pelvis|caderas?", "huesos-mano":"manos?|dedos|falanges|carpos?", "pie-lado":"pies?|talon", "rodilla-dentro":"rodillas?|articulacion(es)?|ligamentos?|cartilagos?", "codo-dentro":"codos?|articulacion(es)?|bisagra", "hombro-dentro":"hombros?|omoplato|escapula", "h-humero":"humero", "h-antebrazo":"radio|cubito", antebrazo:"antebrazo", "h-tibia":"tibia|perone", esternon:"esternon|claviculas?", tobillo:"tobillos?|tarso", "ligamentos-mano":"ligamentos?", "cadera-dentro":"caderas?|articulacion(es)?", esqueleto:"esqueletos?|206|todos los huesos|cuantos huesos|sostiene|sosten|soporte|huesos del cuerpo", "musculo-tendones":"tendon(es)?"},
  M:{"m-brazo":"biceps|triceps|brazos?", "m-piernas":"cuadriceps|piernas?|muslos?", "m-piernas-atras":"gemelos|pantorrillas?|gluteos?|isquiotibiales", "m-espalda":"espalda|dorsal(es)?|trapecio", "m-torso":"pectoral(es)?|abdominal(es)?|abdomen|pecho", "m-cara":"cara|sonreir|gestos|faciales", "musculo-tendones":"tendon(es)?|se unen|contrae[n]?|relaja[n]?|contraccion", tendon:"tendon(es)?", fibra:"fibras?", miofibrilla:"fibras?|estriad[oa]s?", "m-cardiaco":"cardiaco|corazon|involuntari[oa]s?", "m-liso":"lisos?|involuntari[oa]s?", "m-ojo":"ojos?|parpade[a-z]*", musculos:"voluntari[oa]s?|cuantos musculos|600|650|musculos del cuerpo", "musculos-atras":"por detras"},
  D:{boca:"boca|mastic[a-z]*", dientes:"dientes|muelas|dentadura|incisivos|molares", lengua:"lengua|gusto", salivales:"saliva|salivales", esofago:"esofago|tragar|tragas|bolo", estomago:"estomago|jugos? gastricos?|quimo", "estomago-dentro":"jugos? gastricos?|quimo", intestino:"intestino delgado|absorcion|absorbe[n]?", "intestino-dentro":"intestino delgado", vellosidades:"vellosidades|absorbe[n]?|absorcion", grueso:"intestino grueso|colon", "colon-dentro":"colon", recto:"recto|ano|heces|egestion", higado:"higado|bilis", pancreas:"pancreas|insulina", "organos-digestivos":"organos", digestivo:"recorrido|viaje|tubo digestivo|camino"},
  N:{cerebro:"cerebro|encefalo|pensar|pensamientos?|memoria|recuerdos?|recordar|jefe|centro de control", "cerebro-frente":"cerebro|encefalo|tronco", "cerebro-corte":"cerebro|hemisferios?|cisura", cerebelo:"cerebelo|equilibrio|coordina[n]?|coordinacion", "medula-espinal":"medula|reflejos?", "via-nerviosa":"medula|autopista", neurona:"neuronas?|impulsos?|electric[oa]s?", "neuronas-tipos":"neuronas|tipos de neuronas", "neurona-motora":"motoras?|musculos?", "neurona-sensitiva":"sensitivas?|sentidos|estimulos?|sensorial(es)?", interneurona:"interneuronas?|conectan?", "orden-nerviosa":"ordenes|orden|mensajes?|movimientos?|mover|reaccion(ar)?|respuestas?|rapid[oa]s?", "nervio-olfato":"olfato|oler|olor(es)?|nariz", nervioso:"nervios|todo el cuerpo|red|periferico|central"},
  R:{pulmones:"pulmon(es)?", lobulos:"lobulos?", "pulmones-torax":"pleura|torax", bronquios:"bronquios?|traquea", "bronquio-corte":"bronquiolos?", "traquea-corte":"traquea", alveolos:"alveolos?", "alveolos-sangre":"alveolos?|capilares", gases:"intercambio|oxigeno|dioxido|gaseoso|co2", inspiracion:"inspiracion|inhala[r-z]*|diafragma|entra", espiracion:"espiracion|exhala[r-z]*|bota[r-z]*|sale", "vias-altas":"nariz|faringe|fosas nasales|vias respiratorias", "nariz-dentro":"nariz|fosas nasales|pelitos", laringe:"laringe|voz", "cuerdas-vocales":"cuerdas vocales|voz|hablar", senos:"senos paranasales", respiratorio:"recorrido|viaje|camino|partes|organos"},
  C:{corazon:"corazon", "corazon-dentro":"auriculas?|ventriculos?|cavidades", "corazon-bombea":"bombea[r]?|bomba|late[n]?|latidos?|pulso|frecuencia", "corazon-llena":"diastole|se llena", valvulas:"valvulas?", coronarias:"coronarias?", aorta:"aorta", arteria:"arterias?", vena:"venas?", "venas-cuerpo":"venas?|vasos sanguineos|kilometros|km", capilares:"capilares|vasos sanguineos", globulo:"globulos? rojos?", "vaso-globulos":"globulos|sangre|plasma", "globulo-blanco":"globulos? blancos?|defiende[n]?|defensas", plaquetas:"plaquetas?|heridas?|coagul[a-z]*", linfocito:"linfocitos?", "corazon-pulmones":"pulmones|circulacion menor|oxigeno", "gases-tejidos":"celulas|nutrientes|oxigeno", circulacion:"circulacion|recorrido|viaje|circuito|transporta[n]?"}};
/* Hábitos y cuidados: la escena que muestra ese hábito enseña más que un órgano */
const SIS_CU = /\b(cuid\w*|habitos?|aliment\w*|leche|calcio|dormir|sueno|descans\w*|(usar?|ponte|con) (el |tu |un )?casco|fractur\w*|yeso|saludables?|ejercicios?|deportes?|alcohol|drogas?|tabaco|cigarr\w*|fumar|pantallas?|mochila)\b/;
/* Los demás temas. a: asignaturas; t: cómo se reconoce en el título o el objetivo; g: cuántas de sus imágenes sirven para cualquier lámina del tema, en orden;
   m: reúne varias culturas: en las láminas de contenido no se rellena, porque sería de otra; x: es una cultura o época que no se mezcla con otras; p: imagen → palabras que muestran que el texto habla justo de eso */
const TEMA_I = {
  mitos:{a:"HL", x:"griega", g:6, t:/ (mitologia griega|dios(es)? griegos?|dios(es)? del olimpo|mitos? griegos?|monte olimpo) /, p:{"e-zeus":"zeus|rayos?|olimpo|rey de los dioses", "e-atenea":"atenea|sabiduria", "e-poseidon":"poseidon|tridente|dios del mar", "e-hades":"hades|cerbero|inframundo", "e-apolo":"apolo|lira|musica", "e-hera":"hera|pavo real", "e-hermes":"hermes|mensajero", "e-afrodita":"afrodita|amor|belleza", "e-ares":"ares|guerra", "e-artemisa":"artemisa|caza", "e-demeter":"demeter|agricultura|cosechas?", "e-hefesto":"hefesto|fragua|herrero", "e-grecia":"templos?|grecia"}},
  griega:{a:"HL", x:"griega", g:9, t:/ (grecia|grieg[oa]s?|atenas|atenienses?|esparta|espartan[oa]s?|partenon) /, p:{"e-grecia":"templos?|partenon|acropolis|arquitectura|columnas|grecia", "e-asamblea":"democracia|asambleas?|ciudadan[oa]s?|filosof[a-z]*|polis|agora|politica", "e-g-teatro":"teatro|tragedias?|comedias?|mascaras?|actores", "e-g-olimpiadas":"olimpi[a-z]*|atletas?|juegos|deporte|carreras?|disco", "e-g-hoplita":"soldados?|hoplitas?|esparta[a-z]*|guerras?|ejercito|guerreros?|escudos?", "e-g-trirreme":"barcos?|mar|mediterraneo|navega[a-z]*|comercio|colonias", "e-g-ceramica":"ceramica|vasijas?|anforas?|arte|artesan[a-z]*", "e-atenea":"atenea|diosas?|sabiduria", "e-zeus":"zeus|dios(es)?|religion|mitologia|mitos?|olimpo", "e-g-olivos":"olivos?|aceitunas?|aceite|agricultura|alimentacion|cultiv[a-z]*|relieve", "e-poseidon":"poseidon", "e-hades":"hades", "e-apolo":"apolo", "e-hera":"hera", "e-hermes":"hermes", "e-afrodita":"afrodita", "e-ares":"ares", "e-artemisa":"artemisa", "e-demeter":"demeter", "e-hefesto":"hefesto"}},
  roma:{a:"HL", x:"roma", g:8, t:/ (roma|roman[oa]s?|imperio romano) /, p:{"e-roma":"coliseo|gladiador(es)?|roma|ciudad", "e-acueducto":"acueductos?|agua|ingenieria|puentes?|construcciones", "e-r-legion":"legion(es)?|legionarios?|ejercito|soldados?|conquistas?|guerras?", "e-r-senado":"senado|senadores?|republica|leyes|derecho|gobierno|politica", "e-r-calzada":"calzadas?|caminos?|vias?|rutas?", "e-r-foro":"foro|mercado|comercio|vida cotidiana", "e-r-emperador":"emperador(es)?|augusto|cesar|imperio", "e-r-mosaico":"mosaicos?|arte|casas?|domus|termas"}},
  maya:{a:"HL", x:"maya", g:8, t:/ (mayas?) /, p:{"e-maya":"piramides?|templos?|ciudad(es)?|tikal|chichen|palenque|selva|arquitectura|ubicacion|donde", "e-maya-escriba":"escrib[a-z]*|escritura|glifos?|jeroglific[oa]s?|codices?|libros?|matematicas?|numeros?|cero|calendarios?|conocimientos?", "e-maya-milpa":"maiz|milpa|agricultura|agricultor(es)?|cultiv[a-z]*|alimentacion|campesinos?|siembra", "e-maya-estela":"estelas?|escultura|arte|gobernantes?|rey(es)?|halach|dios(es)?|religion|creencias", "e-maya-mercado":"mercados?|comercio|cacao|trueque|economia|sociedad|vida cotidiana|comerciantes?", "e-maya-guerra":"guerr[a-z]*|batallas?", "e-maya-astros":"astronom[a-z]*|estrellas|observatorios?|planetas", "e-maya-pelota":"pelota|juegos?"}},
  azteca:{a:"HL", x:"azteca", g:7, t:/ (aztecas?|mexicas?|tenochtitlan) /, p:{"e-azteca":"tenochtitlan|ciudad(es)?|lago|islas?|templo mayor|piramides?|capital", "e-az-ciudad":"tenochtitlan|ciudad(es)?|calzadas?|templo mayor|capital|lago", "e-az-chinampa":"chinampas?|jardines|flotan(tes)?|agricultura|cultiv[a-z]*|maiz|agricultor(es)?|alimentacion|siembra", "e-az-guerrero":"guerrer[oa]s?|guerras?|ejercito|aguila|jaguar|conquistas?|militar", "e-az-mercado":"mercados?|tlatelolco|comercio|cacao|trueque|economia|comerciantes?|vida cotidiana", "e-az-emperador":"emperador(es)?|moctezuma|tlatoani|gobierno|gobernantes?|organizacion|sociedad", "e-az-aguila":"nopal|leyenda|fundacion|origen|serpiente|huitzilopochtli|senal"}},
  inca:{a:"HL", x:"inca", g:8, t:/ (incas?|tahuantinsuyo|tawantinsuyu|machu picchu) /, p:{"e-machupicchu":"machu picchu|ciudad(es)?|cordillera|andes", "e-chasqui":"chasquis?|quipus?|mensajes?|mensajeros?|caminos?|correo|comunicacion", "e-terrazas":"terrazas?|andenes|agricultura|cultiv[a-z]*|maiz|papas?|alimentacion", "e-in-inca":"sapa inca|emperador|gobierno|gobernante|hijo del sol|sociedad|organizacion", "e-in-inti":"inti|sol|dios(es)?|religion|creencias|ceremonias?|fiesta", "e-in-muro":"arquitectura|constru[a-z]*|piedras?|muros?|cusco|cuzco|templos?", "e-in-puente":"puentes?|rios?|ingenieria", "e-in-tejido":"tejidos?|textil(es)?|telar|lana|ropa", "e-in-llamas":"llamas?|alpacas?|animales|ganaderia|carga|comercio"}},
  egipto:{a:"HL", x:"egipto", g:6, t:/ (egipto|egipci[oa]s?|farao(n|nes)) /, p:{"e-piramides":"piramides?|esfinge|desierto|egipto", "e-eg-faraon":"farao(n|nes)|rey(es)?|gobierno|gobernantes?|tutankamon|cleopatra|sociedad", "e-eg-nilo":"nilo|rio|agricultura|agricultor(es)?|trigo|cultiv[a-z]*|cosechas?|campesinos?|alimentacion", "e-eg-escriba":"escrib[a-z]*|escritura|jeroglific[oa]s?|papiros?", "e-eg-templo":"templos?|dios(es)?|religion|arquitectura|estatuas?|columnas|creencias", "e-eg-sarcofago":"momias?|momificacion|sarcofagos?|tumbas?|muerte|mas alla|vida despues"}},
  primeras:{a:"H", m:1, g:4, t:/ (primeras civilizaciones|mesopotamia|sumeri[oa]s?|china antigua|valle del indo) /, p:{"e-zigurat":"zigurat|mesopotamia|sumeri[oa]s?|babilonia", "e-piramides":"egipto|piramides?|nilo", "e-muralla-china":"china|muralla", "e-valle-indo":"indo|india", "e-fenicios":"fenicios?"}},
  prehistoria:{a:"HA", x:"prehistoria", g:5, t:/ (prehistoria|paleolitico|neolitico|primeros (americanos|seres humanos)|poblamiento americano|cazadores recolectores) /, p:{"e-prehistoria":"cuevas?|pinturas?|rupestres?|arte", "e-ph-herramientas":"herramientas?|piedras?|fuego|paleolitico|tallar|tallaban|cavernas?", "e-ph-neolitico":"neolitic[oa]|agricultura|aldeas?|sedentari[oa]s?|cultiv[a-z]*|ganaderia|domestic[a-z]*|cosech[a-z]*", "e-ph-recolectores":"recolec[a-z]*|frutos?|nomades?|alimentacion|raices", "e-mamut":"mamuts?|caza[a-z]*|cazadores|hielo|glaciacion"}},
  media:{a:"HL", x:"media", g:7, t:/ (edad media|medieval(es)?|feudal(ismo)?|senor(es)? feudal(es)?) /, p:{"e-castillo":"castillos?|feudos?|aldea|feudalismo", "e-me-salon":"senor(es)?|castillos?|nobles?|nobleza|banquetes?", "e-me-campesinos":"campesinos?|siervos?|agricultura|cultiv[a-z]*|trabaj[a-z]*", "e-me-mercado":"ciudad(es)?|burgos?|burgues(es|ia)?|mercados?|comercio|artesanos?|gremios?", "e-me-catedral":"catedral(es)?|gotic[oa]s?|arquitectura|religion|cristianismo|iglesia", "e-caballero":"caballeros?|nobles?|nobleza|armadura|cruzadas?", "e-monjes":"monjes?|monasterios?|libros?|clero"}},
  moderna:{a:"H", x:"moderna", g:3, t:/ (renacimiento|humanismo|edad moderna|reforma protestante) /, p:{"e-renacimiento":"arte|artistas?|renacimiento|pintura|escultura", "e-imprenta":"imprenta|libros?|gutenberg|ideas", "e-carabelas":"viajes|exploracion|carabelas?|navega[a-z]*"}},
  descubrimiento:{a:"HL", x:"descubrimiento", g:9, t:/ (descubrimiento de america|cristobal colon|viajes de (exploracion|descubrimiento)|(proceso de )?conquista (de (america|chile|arauco|mexico|peru)|espanola|europea)|la conquista|conquistadores|(llegada|encuentro|choque) (de|con|entre) (los |las |dos )?(europeos|espanoles|culturas|mundos)|encuentro (cultural|que cambio america)|choque (cultural|de cosmovisiones)|(europeos|espanoles) (a|en) america|escenario natural americano|cosmovision (indigena|de las sociedades indigenas)|sociedades indigenas) /, p:{"e-cq-encuentro":"encuentro|llega(da|ron|n|r)?|choques?|europeos|impacto|cambi[oa][a-z]*|america|desconocid[oa]s?", "e-carabelas":"carabelas?|colon|viajes?|mar|oceano|naves|navega[a-z]*|rutas?|exploracion", "e-cq-cosmovision":"cosmovision(es)?|creencias?|dioses|espiritual|naturaleza|sagrad[oa]s?|indigenas?|culturas?|originari[oa]s?", "e-espanoles":"conquista[a-z]*|espanoles|valdivia|almagro|expedicion(es)?|proceso", "e-cq-ciudad":"ciudad(es)?|funda[a-z]*|colonizacion|territorios?", "e-cq-mapa":"mapas?|cartograf[a-z]*|mundo conocido|imagen del mundo|vision|representa[a-z]*", "e-cq-alimentos":"alimentos?|alimentacion|papas?|maiz|tomates?|cacao|productos|intercambio", "e-cq-europa":"caballos?|trigo|vacas?|ovejas?|traj(o|eron)|animales europeos", "e-co-escuela":"religion|evangeliza[a-z]*|cristian[a-z]*|iglesia|lenguas?|idiomas?|misioner[oa]s?", "e-cq-aztecas":"moctezuma|cortes|tenochtitlan|aztecas?|mexico|imperios?", "e-cq-parlamento":"parlamentos?|quilin|mapuches?|arauco|resistencia", "e-cq-salud":"enfermedad(es)?|epidemias?|viruela|demografic[oa]|contagi[a-z]*", "e-cq-debate":"debates?|derechos|valladolid|las casas|legitimidad|justicia", "e-cq-puerto":"puertos?|mercantil[a-z]*|exporta[a-z]*", "e-galeon":"comercio|galeon(es)?|oro|plata|riquezas?", "e-geo-altiplano":"escenario natural|fauna|animales|relieve|altiplano", "e-amazonia":"amazonia|selvas?|paisajes?|vegetacion|clima|rios?", "e-condor":"biodiversidad|cordillera|andes", "e-desierto":"desiertos?"}},
  mapuche:{a:"HLM", x:"mapuche", g:5, t:/ (mapuches?|mapudungun) /, p:{"e-mapuche":"ruka|familia|vivienda|lof|comunidad", "e-telar":"telar|tejid[oa]s?|witral|lana", "e-kultrun":"kultrun|musica|instrumentos?|machi|ceremonias?|nguillatun", "e-plateria":"plateria|joyas?|plata|vestimenta", "e-cq-parlamento":"parlamentos?|espanoles|paz|quilin|arauco|resistencia", "e-araucaria":"pewen|pehuenches?|araucarias?|pinones"}},
  originarios:{a:"HLA", m:1, g:9, t:/ (pueblos? (originarios?|indigenas?)|primeros habitantes) /, p:{"e-mapuche":"mapuches?|ruka", "e-aymara":"aymaras?|altiplano|llamas?", "e-diaguita":"diaguitas?|ceramica|greda", "e-rapanui":"rapa ?nui|isla de pascua|polinesi[oa]s?", "e-kawesqar":"kawesqar|canoas?|canoeros|nomades", "e-yaganes":"yagan(es)?|yamanas?", "e-pukara":"atacamen[oa]s?|lickan ?antay|pukara|oasis", "e-changos":"changos?|balsas?|costa", "e-kultrun":"kultrun|musica|mapuches?", "e-telar":"tejid[oa]s?|telar|mapuches?", "e-plateria":"plateria|joyas?|mapuches?", "e-llamero":"pastor(es)?|pastoreo|ganaderia", "e-moai":"moais?"}},
  rapanui:{a:"HL", x:"rapanui", g:2, t:/ (rapa ?nui|isla de pascua) /, p:{"e-moai":"moais?|ahu|esculturas?|estatuas?", "e-rapanui":"familia|personas|vestimenta|mahute|tradicion(es)?"}},
  colonia:{a:"HL", x:"colonia", g:7, t:/ (la colonia|colonial(es)?|periodo colonial|chile colonial|mercantilis(mo|ta)|monopolio comercial|comercio atlantico|imperio espanol) /, p:{"e-casa-colonial":"casas?|viviendas?|patio", "e-co-plaza":"ciudad(es)?|plazas?|iglesias?|calles?|santiago|casas?", "e-co-escuela":"escuelas?|educacion|ensen[a-z]*|evangeliza[a-z]*|religion|frailes?|misioner[oa]s?|misiones|jesuitas|leer", "e-co-hacienda":"haciendas?|vinas?|campo|encomenderos?|inquilin[oa]s?|casas?", "e-co-mate":"mate|familias?|costumbres|vida cotidiana|vida diaria|mestiz[oa]s?|sociedad", "e-co-alfarero":"artesan[oa]s?|oficios?|greda|alfarer[oa]s?|trabaj[a-z]*", "e-cq-puerto":"puertos?|riquezas?|comercio|mercanti[a-z]*|exporta[a-z]*|monopolio", "e-galeon":"comercio|galeon(es)?|barcos?|monopolio|metales|oro|plata", "e-trilla":"huasos?|trilla|fiestas?|campo"}},
  independencia:{a:"HL", x:"independencia", g:4, t:/ (independencia de chile|primera junta|patria (vieja|nueva)|reconquista|o ?higgins|san martin|libertador(es)?) /, p:{"e-cabildo":"cabildo|junta|1810|gobierno", "e-in-tertulia":"tertulias?|criollos?|elite|salon(es)?|ideas|damas|mujeres", "e-in-imprenta":"imprenta|diario|periodico|aurora|camilo henriquez|1812", "e-cruce-andes":"cruce|andes|ejercito|chacabuco|1817|batallas?|san martin"}},
  industrial:{a:"HT", x:"industrial", g:4, t:/ (revolucion industrial|industrializacion|cuestion social) /, p:{"e-fabrica":"fabricas?|obrer[oa]s|textil|trabajador[a-z]*", "e-maquina-vapor":"vapor|maquinas?|inventos?|watt", "e-tren":"tren(es)?|ferrocarril(es)?|transporte", "e-salitrera":"salitre|salitreras?|chile|cuestion social"}},
  frances:{a:"H", x:"frances", g:2, t:/ (revolucion francesa|la ilustracion|ilustrados) /, p:{"e-revolucion-francesa":"bastilla|revolucion|pueblo|derechos", "e-ilustracion":"ilustra[a-z]*|pensadores|razon|ideas"}},
  solar:{a:"CLH", x:"solar", g:9, t:/ (sistema solar|planetas|eclipses?|fases (de la luna|lunares)|la luna|el sol|universo|astros|movimientos? de la tierra|rotacion|traslacion|via lactea) /, p:{"b-sistema-solar":"sistema solar|orbitas?|ocho planetas|giran", "b-sol":"sol|estrella|luz y calor", "b-planetas-rocosos":"rocosos|interiores|terrestres", "b-planetas-gaseosos":"gaseosos|gigantes|exteriores", "b-tierra":"tierra|nuestro (planeta|hogar)|(planeta|hogar) azul|vida", "b-luna":"luna|satelites?|crateres", "b-saturno":"saturno|anillos", "b-jupiter":"jupiter|mas grande", "b-marte":"marte|planeta rojo", "b-mercurio":"mercurio|mas cercano", "b-venus":"venus|mas caliente|caluroso", "b-urano":"urano", "b-neptuno":"neptuno|mas lejano", "b-pluton":"pluton|planetas? enanos?", "e-ci-asteroides":"asteroides?|cinturon", "e-ci-cometa":"cometas?|cola", "b-ceres":"ceres", "b-eclipse-solar":"eclipses? (solar(es)?|de sol|total)|eclipses?", "b-eclipse-lunar":"eclipses? (lunar(es)?|de luna)", "b-fases-luna":"fases?|luna (llena|nueva)|cuarto (creciente|menguante)|creciente|menguante", "b-traslacion":"traslacion|365|un ano|orbita|estaciones", "e-dia-noche":"rotacion|dia y (la )?noche|24 horas|eje", "e-estaciones":"estaciones", "e-telescopio":"telescopios?|observa[a-z]*|astronom[a-z]*|via lactea|galaxias?|estrellas"}},
  plantas:{a:"C", x:"", g:8, t:/ (plantas?|semillas?|flor(es)?|fotosintesis|germinacion|polinizacion|vegetales) /, p:{"e-planta":"partes de la planta|raiz|raices|tallo|fotosintesis|luz|sol|plantas?", "e-germinacion":"germina[a-z]*|semillas?|crec[a-z]*|etapas|ciclo de vida|brota[a-z]*", "e-abejorro":"poliniza[a-z]*|abejas?|abejorros?|insectos?|polen", "e-p-flor":"flor(es)?|petalos?|estambres?|pistilo|sepalos?", "e-p-fruto":"frutos?|frutas?|manzanas?", "e-p-hoja":"hojas?|clorofila|estomas|nervaduras?", "b-raices":"raiz|raices|absorbe[n]?|nutrientes", "e-p-tallo":"tallos?|troncos?|transporta[n]?|savia", "e-p-riego":"agua|riego|regar|necesita[n]?|necesidades|cuid[a-z]*", "e-p-dispersion":"dispersi[a-z]*|viento|diente de leon|viajan", "e-invernadero":"huert[oa]s?|invernadero|cultiv[a-z]*|almacigos?", "e-araucaria":"nativ[oa]s?|araucarias?|arbol(es)?", "e-desierto-florido":"desierto", "b-maiz":"maiz", "b-trigo":"trigo|cereal(es)?", "e-plantar":"plantar|arbol(es)?"}},
  materia:{a:"C", g:3, t:/ (estados? de la materia|solidos? liquidos? y gas(es|eosos?)|estados? del agua|cambios? de estado) /, p:{"e-estados":"agua|cambios? de estado|estados?", "e-estados-lab":"estados?|solidos? liquidos?|tres", "e-hielo":"hielo|fusion|derrit[a-z]*|solidifica[a-z]*|congela[a-z]*", "e-hervidor":"vapor|evapora[a-z]*|hierve|hervir|ebullicion", "e-piedra":"solidos?|forma fija|piedra", "e-jugo":"liquidos?|jugo|leche|recipiente", "e-globo":"gas(es)?|gaseosos?|aire|globos?", "e-juntos":"particulas (muy )?(juntas|unidas|ordenadas)", "e-dispersos":"particulas (muy )?(separadas|sueltas|libres)"}},
  agua:{a:"CH", g:2, t:/ (ciclo del agua|agua en la tierra|cuidado del agua) /, p:{"e-ciclo-agua":"ciclo|evapora[a-z]*|condensa[a-z]*|precipita[a-z]*|nubes?", "e-lluvia":"lluvia|precipitacion", "e-agua-chile":"rios?|lagos?|agua dulce|termas", "e-glaciar":"glaciar(es)?|hielo", "e-mar":"mar(es)?|oceanos?|agua salada", "e-ahorro-agua":"ahorr[a-z]*|cuid[a-z]*|llave", "e-contaminacion":"contamina[a-z]*"}},
  tierra:{a:"CH", g:2, t:/ (volcan(es)?|sismos?|terremotos?|placas tectonicas|capas de la tierra) /, p:{"e-volcan":"volcan(es)?|lava|magma|erupcion(es)?", "e-sismo":"sismos?|terremotos?|temblor(es)?|seguridad|simulacro", "e-ci-capas":"capas|nucleo|manto|corteza|interior de la tierra", "e-araucaria":"villarrica|llaima"}},
  ecosistema:{a:"CH", g:5, t:/ (ecosistemas?|cadenas? (alimentarias?|troficas?)|habitats?|biodiversidad|flora y fauna) /, p:{"e-cadena":"cadenas?|productores|consumidores|depredador(es)?|presas?", "e-selva":"bosques?|pudu|selva", "e-mar":"mar|marin[oa]s?|algas|oceano", "e-desierto":"desiertos?|guanacos?|cactus", "e-humedal":"humedal(es)?|cisnes?", "e-huemul":"extincion|huemul|amenaza[a-z]*|peligro", "e-condor":"condor|cordillera", "e-pinguinos":"antartica|pinguinos?|polar(es)?", "e-suelo":"suelos?|descomponedores", "e-contaminacion":"contamina[a-z]*"}},
  energia:{a:"CT", g:2, t:/ (energias?|electricidad|circuitos? electricos?) /, p:{"e-renovable":"renovables?|solar|eolica|paneles", "e-no-renovable":"no renovables?|petroleo|carbon", "e-circuito":"circuitos?|electric[a-z]*|pila|ampolleta|cables?", "e-calor":"calor|termica|temperatura", "e-ci-turbina":"transforma[a-z]*|movimiento|cinetica|mecanica|viento|genera[a-z]*", "e-ci-auto-solar":"panel(es)? solar(es)?|solar|sol", "e-fuentes-luz":"luminosa|luz"}},
  zonas:{a:"HC", m:1, g:6, t:/ (zonas naturales|ambientes naturales|zonas? de chile|paisajes de chile|norte grande|zona (norte|central|sur|austral)) /, p:{"e-desierto":"norte grande|desierto|atacama", "e-desierto-florido":"norte chico|desierto florido", "e-geo-altiplano":"altiplan[a-z]*|salar(es)?|flamencos|norte grande", "e-geo-costa":"costas?|coster[oa]s?|litoral", "e-geo-mediterraneo":"mediterrane[oa]|central|matorral|espino", "e-vina":"valles?|vina|vinas|central", "e-agua-chile":"zona sur|lagos|volcanes", "e-torres":"austral|patagonia|torres", "e-pinguinos":"antartica", "e-valparaiso":"valparaiso|puerto", "e-palafitos":"chiloe|palafitos?", "e-santiago":"santiago|ciudad(es)?|urban[oa]s?"}},
  instrumentos:{a:"M", g:4, t:/ (instrumentos? musicales?|familias? de instrumentos|orquesta) /, p:{"e-orquesta":"orquesta|familias?", "e-musica":"instrumentos?|grupo", "e-guitarra":"guitarras?|cuerdas?", "e-violin":"violin(es)?|frotadas?", "e-piano":"piano|teclas?|teclado", "e-flauta-dulce":"flautas?|viento", "e-metalofono":"metalofonos?|percusion|placas", "e-kultrun":"kultrun", "e-andina":"zampona|charango|andin[oa]s?|bombo"}}
};
Object.assign(TEMA_I, {
  sentidos:{a:"CO", g:5, t:/ (los (cinco )?sentidos|organos de los sentidos|oido|audicion|la vista|el gusto|el olfato|el tacto) /, p:{"b-ojo":"ojos?|vista|ver|visual", "b-oido":"oidos?|oir|audicion|escuchar|escuchas?|sonidos?|timpano|cadena de huesecillos", "e-olfato":"olfato|oler|hueles?|nariz|olor(es)?", "b-lengua":"lengua|gusto|sabor(es)?|saborear", "e-tacto":"tacto|tocar|textura", "b-piel":"piel", "b-ojo-dentro":"vista|ver|vemos|retina|cornea|pupila|iris|cristalino", "b-nervio-olfato":"nervio olfat[a-z]*"}},
  alimentos:{a:"CFO", g:2, t:/ (alimentos|alimentacion( saludable)?|grupos? de alimentos|nutrientes) /, p:{"e-plato":"plato|saludables?|equilibrad[oa]|porciones", "e-ci-alimentos":"grupos?|clasific[a-z]*|tipos|nutrientes|proteinas|vitaminas|cereales|legumbres", "e-desayuno":"desayuno", "e-colacion":"colacion(es)?", "e-agua":"agua|hidrata[a-z]*", "e-leche":"leche|lacteos|calcio", "e-manzana":"frutas?|manzanas?"}},
  atomos:{a:"C", g:2, t:/ (atomos?|modelos? atomicos?|teoria atomica|moleculas?) /, p:{"e-ci-atomo":"atomos?|atomic[oa]s?|electron(es)?|proton(es)?|neutron(es)?|nucleo", "e-ci-molecula":"moleculas?|compuestos?|enlaces?|hidrogeno"}},
  gobierno:{a:"HO", g:2, t:/ (democracia|democratic[oa]s?|organizacion politica|constitucion politica|poderes del estado|gobierno de chile|autoridades|elecciones) /, p:{"e-votar":"vot[oa][a-z]*|elecciones|eleccion|elegi[a-z]*|participa[a-z]*|democracia", "e-civ-congreso":"congreso|senador(es)?|diputad[oa]s?|ley(es)?|legislativo|poder(es)?|constitucion", "e-voto-femenino":"mujer(es)?|femenino|sufragio", "e-debate":"debat[a-z]*|opin[a-z]*", "e-asamblea":"atenas|griegos"}},
  derechos:{a:"HO", g:1, t:/ (derechos (de los|del|y|humanos)|sus derechos|mis derechos|tienen derechos|sujetos de derecho|derecho a) /, p:{"e-civ-derechos":"derechos?|ninos|jugar|alimentacion|cuidad[oa]", "e-inclusion":"inclusion|discrimina[a-z]*|igualdad|respeto", "e-clase":"educacion", "e-doctora":"salud"}},
  climas:{a:"HC", m:1, g:3, t:/ (zonas climaticas|paisajes (del continente americano|de america|del mundo)|continente americano|hemisferios|climas del mundo) /, p:{"e-sabana":"sabana|africa|calid[oa]s?", "e-amazonia":"selvas?|amazon[a-z]*|tropical(es)?|calid[oa]s?|lluvioso", "e-iglu":"fri[oa]s?|polar(es)?|artico|hielo", "e-desierto":"desiertos?|arid[oa]s?|seco", "e-geo-mediterraneo":"mediterrane[oa]|templad[oa]s?", "e-condor":"montanas?|andes|cordillera", "e-geo-altiplano":"altiplano", "e-ciudad":"ciudad(es)?|poblacion", "e-geo-costa":"costas?|oceanos?"}},
  recursos:{a:"HC", g:3, t:/ (recursos naturales|recursos renovables|recursos no renovables) /, p:{"e-mineria":"cobre|miner[a-z]*|hierro|no renovables?", "e-pescadores":"pesc[a-z]*|mar|maritimos?", "e-campo":"agricultura|suelos?|campo", "e-renovable":"renovables?|viento|sol", "e-no-renovable":"petroleo|carbon", "e-selva":"bosques?|forestal(es)?|madera", "e-ahorro-agua":"agua|cuidar[a-z]*|cuidado"}},
  invertebrados:{a:"C", g:2, t:/ (invertebrados?|sin columna vertebral|insectos|aracnidos|crustaceos) /, p:{"e-invertebrados":"invertebrados?|clasific[a-z]*|crustaceos?|moluscos?", "e-mariposa":"mariposas?|metamorfosis|insectos?", "b-arana":"aranas?|aracnidos?", "b-abeja":"abejas?", "b-hormiga":"hormigas?", "b-chinita":"chinitas?|escarabajos?", "b-pulpo":"pulpos?|moluscos?"}},
  estaciones:{a:"CL", g:1, t:/ (estaciones del ano|las estaciones|ciclo de las estaciones) /, p:{"e-estaciones":"estaciones|cambios?", "b-otono":"otono|hojas", "b-invierno":"invierno|frio", "b-primavera":"primavera|flores", "b-verano":"verano|calor"}},
  luz:{a:"C", g:2, t:/ (la luz|propiedades de la luz|caracteristicas de la luz|luz visible) /, p:{"e-fuentes-luz":"fuentes?|natural(es)?|artificial(es)?|vela", "e-sombra":"sombras?|linea recta|opac[oa]s?", "e-prisma-luz":"colores|prisma|refracta[a-z]*|refraccion|arcoiris"}},
  fuerzas:{a:"C", g:2, t:/ (las fuerzas|tipos de fuerza|aplicacion de fuerzas|fuerza de (roce|gravedad)|efectos de la fuerza|efectos de las fuerzas) /, p:{"e-fuerza":"empuj[a-z]*|roce|friccion|fuerzas?", "e-iman":"iman(es)?|magnetic[a-z]*", "e-palanca":"palancas?|equilibrio", "e-tirar-cuerda":"tir[a-z]*|cuerda|opuestas?"}},
  reproanimal:{a:"CL", x:"animal", g:9, t:/ (reproduccion (animal|sexual en animales|(de|en|entre) (los |las )?(animales|aves|mamiferos|insectos|anfibios|peces|reptiles))|(animales )?(oviparos|viviparos|ovoviviparos)|ciclos? (de vida|vitales|vital) (de|en) (los |las |la |el |un |una |distintos |diferentes |algunos )*(animal(es)?|mamiferos?|aves?|insectos?|anfibios?|peces|pez|reptiles?|ranas?|mariposas?|gallinas?|pollos?|tortugas?|perr[oa]s?|vacas?)|metamorfosis|como nacen los animales|(nacimiento|crias) de los animales) /, p:{"e-an-ovivi":"oviparos? y (los )?viviparos?|compar[a-z]*|diferencias", "e-gallina":"gallinas?|poll[oa]s?|pollitos?|oviparos?|huevos?", "e-an-perra":"mamiferos?|viviparos?|cachorros?|perr[oa]s?|amamanta[a-z]*|vientre|leche", "e-an-rana":"ranas?|anfibios?|renacuajos?|sapos?", "e-mariposa":"mariposas?|insectos?|metamorfosis", "e-an-nido":"nidos?|aves?|polluelos?|cuida[a-z]*|pajaros?|alimenta[a-z]*", "e-an-tortuga":"tortugas?|reptiles?|eclosion|nac(en|er|imiento)", "e-an-vaca":"vacas?|terner[oa]s?|crias?", "e-an-salmon":"peces|pez|salmon(es)?|externa|desov[a-z]*", "b-oruga":"orugas?|larvas?", "b-crisalida":"crisalidas?|pupas?|capullos?", "b-rana":"", "b-ovulo":"ovulos?", "b-espermatozoide":"espermatozoides?"}},
  sexualidad:{a:"CO", x:"reproduccion humana", g:4, t:/ (sexualidad|afectividad|sexual y afectiva|control de la natalidad|anticoncepti[a-z]*|metodos de barrera|infeccion(es)? de transmision sexual|its|vih|sida|papiloma|(paternidad|maternidad)( y (paternidad|maternidad))? responsables?|embarazo adolescente) /, p:{"e-se-pareja":"afecto|afectiv[oa]s?|afectividad|respeto|relacion(es)?|parejas?|amor|consentimiento|sexualidad", "e-familia-conversa":"familia|conversar|adultos?|confianza|preguntar|dudas", "e-emociones":"emocion(es|al|ales)?|sentimientos?", "e-se-consulta":"natalidad|matron[a]?|consulta|examen(es)?|tratamiento|centro de salud|orientacion", "e-se-metodos":"metodos?|anticoncepti[a-z]*|preservativos?|condon(es)?|barrera|pildoras?|hormonal(es)?|quimicos?", "b-t-cobre":"t de cobre|diu|dispositivos? intrauterinos?", "e-se-padres":"paternidad|maternidad|responsab[a-z]*|cuidad[oa]s?|crianza", "b-vih":"vih|sida|transmision|virus|its", "b-herpes":"herpes", "e-se-clase":"mitos?|educacion sexual", "b-bacteria":"bacterias?|gonorrea|sifilis|clamidias?", "e-vacuna":"vacunas?|papiloma", "e-etapas":"etapas?|pubertad|adolescencia", "e-autoestima":"autoestima", "b-embrion":"embrion(es)?|gestacion", "b-rep-femenino":"femenin[oa]", "b-rep-masculino":"masculin[oa]"}},
  reprohumana:{a:"CO", x:"reproduccion humana", g:7, t:/ (reproduccion( sexual)? human[ao]s?|reproduccion (de|en) (los |el )?(seres humanos|ser humano|humanos)|(sistemas?|aparatos?) reproductor(es)?|fecundacion|embarazo|gestacion|desarrollo (embrionario|fetal|prenatal)|ciclo menstrual|menstruacion|ovulacion|gametos|feto|desarrollo del bebe|formacion de un nuevo (individuo|ser)|nuevo individuo|espermatozoides?|ovocitos?|ovulos?) /, p:{"b-rep-ambos":"(sistemas?|aparatos?) reproductor(es)?(?! femenin| masculin)|organos reproductores", "b-rep-femenino":"femenin[oa]|mujer(es)?|ovarios?|trompas?|utero|vagina", "b-rep-masculino":"masculin[oa]|hombres?|varon(es)?|testiculos?|prostata|pene|semen", "e-se-fecundacion":"fecunda[a-z]*|se unen|union|(dos )?celulas que se unen", "b-embrion":"embrion(es)?|embrionario|division|morula|primeros dias", "e-se-embarazo":"embaraz[oa]s?|gestacion|meses|semanas", "e-se-bebe":"bebes?|nac(e|en|er|imiento)|parto|recien nacid[oa]|vida", "b-gametos":"gametos?|celulas sexuales", "b-ovulo":"ovulos?|ovocitos?", "b-espermatozoide":"espermatozoides?", "b-cigoto":"cigotos?|huevo fecundado", "b-blastocisto":"blastocistos?|implanta[a-z]*", "b-ciclo-menstrual":"ciclo menstrual|menstrua(cion|l)|ovulacion|dias fertiles|periodo|endometrio", "e-se-feto":"fetos?|fetal|placenta|cordon( umbilical)?|prenatal|dentro del utero", "e-se-control":"ecografias?|controles?|matrona", "e-se-crece":"crec[a-z]*|desarrollo|primeros anos", "e-se-clase":"", "e-se-padres":"paternidad|maternidad|responsab[a-z]*|cuidad[oa]s?|crianza", "e-se-metodos":"metodos?|natalidad|anticoncepti[a-z]*|preservativos?", "e-se-consulta":"salud", "e-etapas":"pubertad|etapas?", "e-hormonas":"hormonas?", "e-higiene":"higiene"}},
  celulas:{a:"C", g:3, t:/ (celulas?|celular|teoria celular) /, p:{"b-nucleo":"nucleo|adn", "b-mitocondria":"mitocondrias?|energia", "b-golgi":"golgi", "b-neurona":"neuronas?|nervios[oa]", "b-globulo":"globulos?|sangre", "b-fibra":"muscular(es)?|fibras?", "b-bacteria-dentro":"bacterias?|procariotas?", "e-microscopio":"microscopio|observ[a-z]*|hooke"}},
  pubertad:{a:"CO", g:4, t:/ (pubertad|adolescencia|cambios (fisicos|corporales)) /, p:{"e-etapas":"etapas?|desarrollo|crec[a-z]*|pubertad", "e-estatura":"estatura|estiron|altura|cuerpo", "e-emociones":"emocion[a-z]*|animo|sentimientos?|humor", "e-hormonas":"hormonas?|hipofisis", "e-higiene":"higiene|desodorante|sudor|aseo", "e-lavarse":"cara|piel|acne|espinillas", "e-amistad":"amig[a-z]*|social(es)?", "e-familia-conversa":"familia|conversar|adultos?|confianza", "e-autoestima":"autoestima|imagen"}},
  microbios:{a:"CO", g:3, t:/ (microorganismos|bacterias|virus|microbios|barreras defensivas) /, p:{"b-bacteria":"bacterias?", "b-virus":"virus", "e-microscopio":"microscopio|observ[a-z]*|microorganismos", "e-manos":"lavado|manos|higiene|prevenir", "e-vacuna":"vacunas?|defensas|inmun[a-z]*", "b-globulo-blanco":"globulos? blancos?|defiende[n]?"}},
  materiales:{a:"CT", g:1, t:/ (los materiales|propiedades de los materiales|tipos de materiales|materiales y sus propiedades) /, p:{"e-ci-materiales":"materiales|madera|metal(es)?|vidrio|plastico|goma|lana|flexible|impermeable|propiedades"}}
});
{ const N = {E:"CFO", M:"CFO", D:"CFO", N:"CFO", R:"CFO", C:"CFO"}; Object.keys(SIS_T).forEach(k=>{ const L = DIB_SIS[k].concat(Object.keys(SIS_P[k]).filter(x=> !DIB_SIS[k].includes(x) && x !== "recto")), p = {}; L.concat(SIS_P[k].recto ? ["recto"] : []).forEach(x=> p["b-" + x] = SIS_P[k][x] || ""); TEMA_I["sis" + k] = {a:N[k], cuerpo:1, g:L.length, t:SIS_T[k], p}; }); }
const hayImg = (k)=> /^b-/.test(k) ? hayDib(k) : hayEsc(k.replace(/^e-/, ""));
const temaTx = (P, T)=>{ const a = escAsig(P.asig), ef = /F[ií]sica y Salud/i.test(P.asig), x = llanoE(T); return Object.entries(TEMA_I).filter(([, v])=> (!a || v.a.includes(a)) && !(ef && !v.cuerpo)).map(([k, v])=>{ const m = x.match(v.t); return m && [k, m.index]; }).filter(Boolean).sort((p, q)=> p[1] - q[1]).map(z=> z[0]); };
/* De qué trata la presentación: por su título, después por el objetivo y, si no lo nombran, por lo que más repite.
   En Educación Física basta solo el título: ahí también se nombran músculos y respiración en clases de ejercicio */
function sisDe(P){ if(!P) return []; const lim = (L)=>{ if(L.includes("mitos")) L = L.filter(k=> k !== "griega"); if(L.some(k=> /^(inca|maya|azteca|mapuche|rapanui)$/.test(k))) L = L.filter(k=> k !== "originarios"); if(L.some(k=> TEMA_I[k].x && k !== "solar")) L = L.filter(k=> !/^(gobierno|derechos|climas|recursos|estaciones)$/.test(k)); return L.slice(0, 3); }; let L = temaTx(P, [P.tit].concat(P.laminas.filter(l=> l.k === "portada").map(l=> l.tit)).join(". ")); if(L.length || /F[ií]sica y Salud/i.test(P.asig)) return lim(L); L = temaTx(P, P.obj || ""); if(L.length) return lim(L); L = temaTx(P, P.oat || ""); if(L.length) return lim(L);
  const n = {}; P.laminas.forEach(l=> temaTx(P, textoLam(l)).forEach(k=> n[k] = (n[k] || 0) + 1)); return lim(Object.keys(n).filter(k=> n[k] >= 4).sort((a, b)=> n[b] - n[a])); }
/* Imagen del tema que muestra justo lo que nombra un texto */
function parteSis(t, L, no){ const T = llanoE(t); let m = ["", 0]; for(const s of L) for(const [k, r] of Object.entries(TEMA_I[s].p)){ if(!r || no.has(k) || !hayImg(k)) continue; const z = T.match(new RegExp(` (${r}) `)); if(!z) continue; const v = (/^b-(eclipse|fases|traslacion)/.test(k) ? 500 : 200) - z.index + Math.min(6, (z[0].length - 2) / 2) /* manda lo que se nombra primero */; if(v > m[1]) m = [k, v]; } return m[0]; }
const esB = (id)=> /^3d:b-/.test(id || ""), idT = (id)=> /^3d:[be]-/.test(id || "") ? id.slice(3) : "", esDe = (id, S)=> !!id && S.some(s=> id in TEMA_I[s].p);
/* Escenas que no enseñan un contenido */
const GENERAL = new Set(["clase", "debate", "conversar", "exponer", "preguntar", "escuchar", "amistad", "pensar", "tarea", "leer", "escribir", "equipo-manos", "celebrar", "llegada", "guardar", "recreo", "saludo", "biblioteca", "entrevista"].map(k=> "e-" + k));
/* Paisajes que sirven a varios temas: no pertenecen a una cultura */
const NEUTRO = new Set(["e-amazonia", "e-geo-altiplano", "e-geo-costa", "e-geo-mediterraneo", "e-condor", "e-desierto", "e-estaciones", "e-telescopio", "e-familia-conversa", "e-emociones", "e-autoestima", "e-vacuna", "e-etapas", "e-hormonas", "e-higiene", "e-mariposa", "e-gallina", "b-bacteria", "b-oruga", "b-crisalida", "b-rana"]);
/* Texto oficial de los OA de la presentación: dice de qué trata aunque el título sea creativo */
async function oaTema(P){ if(P.oat !== undefined || !P.oa) return; try{ const d = await curriculo(P.asig), nv = d && d.niveles[nivelDeCurso(P.curso)], N = numsOA(P.oa); P.oat = nv ? nv.oas.filter(o=> o.k !== "actitud" && o.k !== "habilidad" && N.includes(numOA(o.c))).map(o=> o.t).join(" ") : ""; }catch(e){} }
/* ¿Es de otra cultura o época? Solo se acepta si el texto de la lámina la nombra */
function deOtro(id, S, P, l){ const X = NEUTRO.has(id) ? [] : Object.values(TEMA_I).filter(v=> v.x && id in v.p); if(!X.length || esDe(id, S)) return false; const T = llanoE((typeof l === "string" ? l : textoLam(l)) + ". " + P.tit + ". " + (P.obj || "")); return !X.some(v=> v.t.test(T)) && !(ESC_P.find(e=> "e-" + e.k === id) || {P:[]}).P.some(p=> T.includes(p)); }
/* ¿El texto de la lámina nombra lo que muestra la escena? */
const nombraEsc = (id, l)=>{ const e = ESC_P.find(x=> "e-" + x.k === id), T = llanoE(textoLam(l)); return !!e && e.P.some(p=> T.includes(p)); };
const TURNO = l=> l.k === "objetivo" ? 2 : l.k === "previos" || l.k === "activacion" ? 1 : 0;
/* fin: segunda pasada, después de las escenas; solo completa lo que quedó sin imagen */
function ponSis(P, solo, fin){ const S = sisDe(P); let n = 0; P.laminas.forEach((l, i)=>{ if((solo === undefined || solo === i) && !l.fm && !l.foto && !l.fig && idT(l.pic) && deOtro(idT(l.pic), S, P, l)){ l.pic = 0; n++; } }); if(!S.length){ if(!/Orientaci|Lenguaje|Ingl/i.test(P.asig)) P.laminas.forEach((l, i)=>{ if((solo === undefined || solo === i) && !l.fm && !l.foto && !l.fig && GENERAL.has(idT(l.pic)) && !["previos", "activacion", "actividad", "salida", "cierre"].includes(l.k) && !nombraEsc(idT(l.pic), l)){ l.pic = 0; n++; } }); return n; }
  const cid = (c)=> c.b ? /^[be]-/.test(c.b) ? c.b : "b-" + c.b : "", us = new Set(P.laminas.flatMap(l=> (idT(l.pic) && !l.fig && !l.foto ? [idT(l.pic)] : []).concat((l.cartas || []).map(cid)).filter(Boolean))), cuerpo = S.some(s=> TEMA_I[s].cuerpo);
  const L = P.laminas.map((l, i)=> ({l, i, C:llanoE(l.tit), T:llanoE(textoLam(l))})).filter(({l, i})=> (solo === undefined || solo === i) && ESC_K(l) && !["salida", "cierre"].includes(l.k) && !l.fig && !l.foto && !l.fm && !esDe(idT(l.pic), S) && (!fin || !l.pic)).sort((a, b)=> TURNO(a.l) - TURNO(b.l)); /* primero eligen las láminas que enseñan; el objetivo, al final */
  const no = (z)=> new Set([...us].concat((z.l.eno || []).map(x=> /^b-/.test(x) ? x : "e-" + x))), lis = z=> esDe(idT(z.l.pic), S), pon = (z, k)=>{ if(!k || lis(z)) return false; us.add(k); z.l.pic = "3d:" + k; delete z.l.mov; n++; return true; }, por = z=> z.l.k === "portada", preg = z=> z.l.k === "pregunta", epoca = S.some(s=> TEMA_I[s].x) /* en una clase de una cultura, época o el espacio no van escenas de sala de clases */, cui = z=> cuerpo ? SIS_CU.test(z.T) : epoca ? false : !!idT(z.l.pic) && nombraEsc(idT(z.l.pic), z.l);
  /* En una pregunta, la imagen no puede mostrar ninguna alternativa */
  const vale = (z, k)=> k === "e-an-ovivi" && preg(z) ? "" /* lleva la respuesta escrita */ : !k || !preg(z) || !(z.l.ops || []).some(o=>{ const r = S.map(s=> TEMA_I[s].p[k]).find(Boolean); return r && new RegExp(` (${r}) `).test(llanoE(o)); }) ? k : "";
  const G = S.map(s=> Object.keys(TEMA_I[s].p).slice(0, TEMA_I[s].g).filter(hayImg)), gen = [...new Set([...Array(26).keys()].flatMap(i=> G.map(g=> g[i])))].filter(Boolean), falta = z=> S.some(s=> Object.entries(TEMA_I[s].p).some(([k, r])=> r && (!cuerpo || !hayImg(k)) && new RegExp(` (${r}) `).test(["previos", "activacion"].includes(z.l.k) && !cuerpo ? z.T : z.C))) /* nombra algo que el banco no tiene o que ya se usó en otra lámina: mejor sin imagen que con otra */, sig = (z)=>{ if(z.l.k !== "portada" && (falta(z) || (S.every(s=> TEMA_I[s].m) && !["objetivo", "previos", "activacion"].includes(z.l.k)))) return ""; const x = no(z); return gen.find(k=> !x.has(k)) || ""; };
  L.filter(por).forEach(z=> pon(z, (cuerpo ? "" : parteSis(z.C, S, no(z))) || sig(z)));
  L.filter(z=> !por(z)).forEach(z=> pon(z, vale(z, parteSis(z.C, S, no(z)))));
  /* Tarjetas: cada una muestra lo que nombra por delante */
  if(!fin) P.laminas.forEach((l, i)=>{ if((solo === undefined || solo === i) && l.k === "tarjetas") (l.cartas || []).forEach(c=>{ if(c.b) return; const k = parteSis(c.f, S, us); if(k){ c.b = k; us.add(k); n++; } }); });
  L.filter(z=> !lis(z)).forEach(z=> pon(z, vale(z, parteSis(cui(z) ? "" : z.T, S, no(z)))));
  L.filter(z=> !lis(z) && !preg(z) && (fin ? !z.l.pic : !cui(z))).forEach(z=> pon(z, sig(z)));
  /* Escenas generales de sala de clases o de amigos: solo si la lámina habla de eso */
  if(!/Orientaci|Lenguaje|Ingl/i.test(P.asig)) L.forEach(z=>{ if(!lis(z) && GENERAL.has(idT(z.l.pic)) && !(["previos", "activacion", "actividad"].includes(z.l.k) && !S.length) && !nombraEsc(idT(z.l.pic), z.l)){ z.l.pic = 0; n++; } });
  if(epoca) L.forEach(z=>{ if(!lis(z) && idT(z.l.pic)){ z.l.pic = 0; n++; } });
  return n; }
/* Verificación final: la IA mira cada imagen puesta por la app junto al texto de su lámina. La que no corresponde se cambia por otra del tema o se quita.
   Las del profesor no se tocan. Sin clave o sin internet, queda la revisión de la app */
async function verificaImgs(P, solo, vuelta=0){ if(!ajustes.clave || !navigator.onLine) return 0; const S = sisDe(P), L = P.laminas.filter((l, i)=> (solo === undefined || solo === i) && idT(l.pic) && !l.fm && !l.fig && !l.foto && !["salida", "cierre"].includes(l.k) && !(l.vi === l.pic)); if(!L.length) return 0; const mal = [];
  for(let i=0; i<L.length; i+=12){ const B = L.slice(i, i + 12), h = await hojaCandidatas(B.map(l=> ({t:PIC_URL(l.pic)}))); if(!h || h.L.length !== B.length) continue; try{ const r = extraerJSON(await Promise.race([llamarGemini(`Verificas las imágenes de una presentación escolar chilena de ${P.asig}, ${P.curso}. Tema de la clase: "${P.tit}". ${P.obj ? `Objetivo: ${P.obj}.` : ""}
La hoja adjunta trae las imágenes numeradas en un cuadro rojo. En "ve" escribe lo que realmente se ve en cada una, sin mirar los textos. Después compárala con el texto de su lámina y pon "calza":
5: muestra justo lo que dice la lámina. 4: es del tema de la clase (la misma civilización, época, lugar, ser vivo o fenómeno) y no contradice el texto. 3: es una escena general de personas conversando o estudiando y la lámina (portada, objetivo, contenido, ejemplo o dato) enseña otra cosa. 2: es de otra civilización, época, planeta, especie o tema, o muestra algo distinto de lo que se nombra. 1: contiene un error o entrega la respuesta de la pregunta.
Textos:
${B.map((l, j)=> `${j + 1}: (${l.k}) ${textoLam(l)}${l.ops ? " Alternativas: " + l.ops.join(" / ") : ""}`).join("\n")}
Responde SOLO con JSON: {"fotos":[{"n":1,"ve":"...","calza":5}]}`, [h.foto], {json:true}), espera(40000).then(()=>{ throw new Error("tiempo"); })])); (Array.isArray(r) ? r : r.fotos || []).forEach(z=>{ const l = B[+z.n - 1]; if(!l) return; if(+z.calza < 4) mal.push(l); else l.vi = l.pic; }); }catch(e){ return 0; } }
  if(!mal.length) return 0; mal.forEach(l=>{ l.eno = [...new Set((l.eno || []).concat(l.pic.slice(esB(l.pic) ? 3 : 5)))].slice(-8); l.pic = 0; });
  /* Se busca otra que nombre justo ese texto y se vuelve a mirar una sola vez; si tampoco corresponde, la lámina queda sin imagen */
  if(!vuelta){ const us = new Set(P.laminas.flatMap(l=> [idT(l.pic)].concat((l.cartas || []).map(c=> c.b || "")))); mal.forEach(l=>{ const x = new Set([...us].concat(l.eno.map(q=> /^b-/.test(q) ? q : "e-" + q))), k = parteSis(textoLam(l), S, x) || ((q)=> q && "e-" + q)(escenaDe(l.tit, textoLam(l), P.asig, new Set([...x].map(q=> q.replace(/^e-/, ""))))); if(k && !deOtro(k, S, P, l) && l.k !== "pregunta"){ l.pic = "3d:" + k; us.add(k); } }); await verificaImgs(P, solo, 1); }
  return mal.length; }

/* ---------- Guías, fichas y pruebas: la misma regla del tema ---------- */
const docTema = (d, cfg)=> ({tit:String(d.titulo || ""), obj:String(d.objetivo || ""), oat:(cfg.oas || []).map(o=> o.t || "").join(" "), asig:cfg.asig, laminas:[]}), temaDoc = (d, cfg)=> sisDe(docTema(d, cfg));
/* Ilustración del tema que muestra lo que nombra el texto. us: claves ya usadas, sin prefijo */
const deTema = (t, S, us)=>{ if(!S.length) return ""; const no = new Set([...(us || [])].map(k=> "e-" + k)); S.forEach(s=> Object.keys(TEMA_I[s].p).forEach(k=>{ if(!/^e-/.test(k)) no.add(k); })); return parteSis(t, S, no).slice(2); };
/* Cada imagen de la app con el texto al que acompaña y, si es una pregunta, su respuesta */
function imgsDoc(d){ const L = []; (d.niveles || []).forEach((nv, n)=> nv.secciones.forEach((s, i)=>{ const sig = []; if(s.tipo === "texto") for(let k = i + 1; k < nv.secciones.length && nv.secciones[k].tipo !== "texto"; k++) sig.push(...(nv.secciones[k].items || []).filter(x=> x && typeof x === "object"));
    const van = (o, tx, it)=>{ if(o && o.fig) SIMAT.fotosDe(o.fig).forEach(x=>{ if(hayEsc(x.esc) && !(x.f && x.f.id)) L.push({n, x, o, it, tx:String(tx).replace(/\s+/g, " ").trim(), cor:it && Array.isArray(it.opciones) && it.correcta >= 0 ? String(it.opciones[it.correcta] || "") : ""}); }); };
    van(s, [s.titulo, s.consigna, s.contenido].concat(s.tipo === "texto" ? [] : (s.items || []).map(x=> x ? enunciado(x) : "")).filter(Boolean).join(". "), null); (s.items || []).forEach(it=>{ if(it && typeof it === "object") van(it, enunciado(it), it); }); })); return L; }
/* Cambia o quita la imagen que es de otra cultura o época y, con la IA, mira cada una junto a su texto. Devuelve cuántas corrigió */
async function temaFicha(d, cfg, o={}){ if(cfg.mant || cfg.figs === "no") return 0; const P = docTema(d, cfg), S = temaDoc(d, cfg), no = new Set(), US = (d.niveles || []).map(usadasEsc); let n = 0;
  const cambia = (z)=>{ const k = deTema(z.tx, S, US[z.n]); n++; if(k && hayEsc(k) && !(z.it && delataEsc(k, z.it)) && !CITA_IMG.test(llanoE(z.tx))){ US[z.n].add(k); z.x.esc = k; delete z.x.f; if("es" in z.x) z.x.es = z.x.q = ESCENAS[k][0]; return true; } no.add(z.x); return false; };
  try{ imgsDoc(d).forEach(z=>{ if(deOtro("e-" + z.x.esc, S.concat(temaTx(P, z.tx)), P, z.tx)) cambia(z); });
    if(ajustes.clave && navigator.onLine && !o.sinIA){ const L = imgsDoc(d).filter(z=> !no.has(z.x)).slice(0, 24); for(let i = 0; i < L.length; i += 12){ const B = L.slice(i, i + 12), h = await hojaCandidatas(B.map(z=> ({t:ESC_URL(z.x.esc)}))); if(!h || h.L.length !== B.length) continue; const r = extraerJSON(await Promise.race([llamarGemini(`Verificas las imágenes de un material escolar chileno de ${cfg.asig}, ${cfg.curso}: "${P.tit}". ${P.obj ? `Objetivo: ${P.obj}` : ""}
La hoja adjunta trae las imágenes numeradas en un cuadro rojo. En "ve" escribe lo que realmente se ve en cada una, sin mirar los textos. Después compárala con su texto y pon "calza":
5: muestra justo lo que dice. 4: acompaña bien, es del mismo tema (la misma civilización, época, lugar, ser vivo o fenómeno) y no contradice el texto. 2: es de otra civilización, época, especie o tema, o muestra algo distinto de lo que se nombra. 1: contiene un error, o deja ver la respuesta correcta sin que la pregunta pida mirarla.
Textos:
${B.map((z, j)=> `${j + 1}: ${z.tx.slice(0, 420)}${z.cor ? ` [Respuesta correcta: ${z.cor.slice(0, 120)}]` : ""}`).join("\n")}
Responde SOLO con JSON: {"fotos":[{"n":1,"ve":"...","calza":5}]}`, [h.foto], {json:true}), espera(40000).then(()=>{ throw 0; })])); (Array.isArray(r) ? r : r.fotos || []).forEach(q=>{ const z = B[+q.n - 1]; if(z && +q.calza < 4){ n++; no.add(z.x); } }); } } }catch(e){}
  if(no.size) quitarSinFoto({data:d}, no); return n; }
