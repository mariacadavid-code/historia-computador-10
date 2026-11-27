/* Contenido del micrositio "Historia del computador" · Grado 10° · SER School.
   Cada estación: momentos de clase (Activación, Construcción, Consolidación), texto corto,
   fotos de Wikimedia Commons, un video con preguntas y 3 preguntas de repaso.
   "ok" en una pregunta es el índice (desde 0) de la opción correcta. */
window.HC_DATA = {
  estaciones: [
    {
      n: 1, titulo: "Antes de las máquinas", corto: "Ábaco, Pascal, Babbage y Ada",
      fecha: "Antigüedad – 1843", icono: "i-abacus",
      activacion: "¿Qué usas tú para hacer una cuenta difícil? Piensa qué hacían las personas antes de la calculadora.",
      texto: [
        "Mucho antes de la electricidad, las personas ya buscaban ayuda para calcular. El ábaco, con cuentas que se deslizan, se usa desde hace miles de años.",
        "En 1642 Blaise Pascal construyó la Pascalina, una caja de engranajes que sumaba y restaba. En el siglo XIX Charles Babbage diseñó la máquina diferencial y luego la máquina analítica, que recibiría sus instrucciones en tarjetas perforadas. Nunca la terminó.",
        "Ada Lovelace estudió esa máquina a fondo. En 1843 publicó un método paso a paso para que calculara los números de Bernoulli: se considera el primer algoritmo pensado para una máquina. Ada imaginó, además, que las máquinas podrían trabajar con símbolos y no solo con números."
      ],
      datos: [["1642", "Pascalina"], ["1837", "Diseño de la máquina analítica"], ["1843", "Notas de Ada Lovelace"]],
      fotos: [
        { f: "File:Abacus actually in use at kimono shop in Otaru.jpg", c: "Ábaco en uso en una tienda de Otaru, Japón (2009).", alt: "Manos moviendo las cuentas de un ábaco japonés de madera" },
        { f: "File:Arts et Metiers Pascaline dsc03869.jpg", c: "Pascalina de Blaise Pascal (siglo XVII). Museo de Artes y Oficios, París.", alt: "Caja de metal con ruedas numeradas, la calculadora de Pascal" },
        { f: "File:Babbage Difference Engine Detail (6224956233).jpg", c: "Detalle de una máquina diferencial construida con los planos de Babbage. Computer History Museum, California.", alt: "Columnas de engranajes de bronce con números grabados" },
        { f: "File:Ada Lovelace portrait.jpg", c: "Ada Lovelace, retrato de Alfred Edward Chalon (hacia 1840).", alt: "Retrato en acuarela de Ada Lovelace con vestido blanco" }
      ],
      video: {
        titulo: "Ada Lovelace: la primera programadora", canal: "TikTak Draw",
        preguntas: [
          { p: "De niña, además de literatura y música, ¿qué estudió Ada?", o: ["Medicina y química", "Astronomía y matemáticas", "Pintura y danza", "Leyes"], ok: 1, pista: "Su madre quería alimentar su lado racional.", exp: "Ada estudió astronomía y matemáticas, algo poco común para una niña de su época." },
          { p: "¿Qué era la máquina analítica de Charles Babbage?", o: ["Un telar para hacer telas", "Una máquina de cálculo de uso general, antecedente del computador moderno", "Un reloj de bolsillo", "Una máquina para volar"], ok: 1, pista: "El video dice que fue el antecedente del ordenador moderno.", exp: "Babbage la planeó desde 1834 como una máquina de cálculo de carácter general." },
          { p: "¿Por qué se considera a Ada la primera programadora de la historia?", o: ["Porque construyó la máquina analítica", "Porque inventó el telégrafo", "Porque en sus notas escribió un programa para que la máquina calculara los números de Bernoulli", "Porque fundó una empresa de computadores"], ok: 2, pista: "Piensa en las notas que agregó a su traducción.", exp: "En sus notas, publicadas en 1843, describió un programa paso a paso, bucles y el uso de tarjetas perforadas." }
        ]
      },
      quiz: [
        { p: "¿Qué hacía la Pascalina (1642)?", o: ["Sumaba y restaba con engranajes", "Enviaba mensajes", "Mostraba imágenes", "Guardaba fotos"], ok: 0, exp: "Sus ruedas dentadas hacían sumas y restas." },
        { p: "¿Por qué recordamos a Ada Lovelace?", o: ["Inventó el ábaco", "Escribió el primer algoritmo pensado para una máquina", "Construyó el ENIAC", "Inventó el transistor"], ok: 1, exp: "En 1843 publicó un método paso a paso para la máquina analítica." },
        { p: "¿Cómo recibiría instrucciones la máquina analítica?", o: ["Con un teclado", "Por la voz", "Con tarjetas perforadas", "Por wifi"], ok: 2, exp: "Babbage tomó la idea de los telares que usaban tarjetas con huecos." }
      ],
      cuaderno: "Dibuja una línea con 4 puntos: ábaco, Pascalina, máquina analítica y Ada Lovelace. Escribe una frase debajo de cada punto."
    },
    {
      n: 2, titulo: "Turing y la guerra", corto: "Máquina de Turing, Enigma y Colossus",
      fecha: "1936 – 1945", icono: "i-key", insignia: "pionero",
      activacion: "Piensa en una receta de cocina. ¿Una máquina podría seguirla? ¿Qué necesitaría para no equivocarse?",
      clave: "¿Qué es una máquina que sigue instrucciones?",
      texto: [
        "En 1936 el matemático británico Alan Turing describió una máquina imaginaria: una cinta larga dividida en casillas, un cabezal que lee y escribe símbolos y una tabla de reglas que dice qué hacer en cada paso. Con esa idea mostró que una máquina que sigue instrucciones puede hacer cualquier cálculo que se pueda escribir como una lista de pasos.",
        "En la Segunda Guerra Mundial el ejército alemán cifraba sus mensajes con la máquina Enigma. En Bletchley Park, Inglaterra, Turing y su equipo diseñaron la Bombe, una máquina electromecánica que ayudaba a encontrar la clave de cada día.",
        "Allí también funcionó Colossus (1943-1944), creada por el ingeniero Tommy Flowers para descifrar otro código alemán, el Lorenz. Fue uno de los primeros computadores electrónicos."
      ],
      datos: [["1936", "Artículo de Turing"], ["1940", "Primera Bombe en servicio"], ["1944", "Colossus descifra mensajes"]],
      fotos: [
        { f: "File:Alan Turing (1951).jpg", c: "Alan Turing en 1951. Foto de Elliott & Fry.", alt: "Retrato en blanco y negro de Alan Turing con traje" },
        { f: "File:Enigma-IMG 0487-black.jpg", c: "Máquina de cifrado Enigma, usada por Alemania en la Segunda Guerra Mundial.", alt: "Máquina Enigma en caja de madera con teclado y lámparas" },
        { f: "File:Bletchley Park Mansion.jpg", c: "La mansión de Bletchley Park, Inglaterra, centro británico de descifrado.", alt: "Casa grande de ladrillo con jardín frente a un lago" },
        { f: "File:The Bombe in Bletchley Park in 2022.jpg", c: "Reconstrucción de la Bombe en Bletchley Park (foto de 2022).", alt: "Máquina grande con muchos tambores de colores en filas" },
        { f: "File:Colossus.jpg", c: "Colossus en Bletchley Park (1943-1945).", alt: "Dos mujeres trabajando frente a los paneles de Colossus" }
      ],
      video: {
        titulo: "¿Qué es una máquina de Turing?", canal: "Derivando",
        preguntas: [
          { p: "Además de la teoría de la computación, ¿por qué es famoso Alan Turing?", o: ["Inventó el teléfono", "Su trabajo ayudó a romper los códigos de la máquina Enigma", "Construyó el primer celular", "Fundó Microsoft"], ok: 1, pista: "Tiene que ver con la Segunda Guerra Mundial.", exp: "Su trabajo fue decisivo para descifrar Enigma y ayudó a acortar la guerra." },
          { p: "¿Qué elementos tiene la máquina universal de Turing?", o: ["Una pantalla, un teclado y un ratón", "Una cinta con casillas, una cabeza que lee y escribe, y un programa", "Engranajes y una manivela", "Válvulas de vacío y cables"], ok: 1, pista: "Son tres ingredientes muy sencillos.", exp: "La cinta es la memoria, la cabeza se mueve y escribe símbolos, y el programa le dice qué hacer." },
          { p: "En un computador actual, ¿qué parte hace el papel de la cinta y cuál el de la cabeza?", o: ["La pantalla es la cinta y el teclado la cabeza", "La memoria es la cinta y el microprocesador la cabeza", "El ratón es la cinta y la impresora la cabeza", "No se parecen en nada"], ok: 1, pista: "Una guarda los datos; la otra lee y ejecuta los programas.", exp: "Nuestros computadores son máquinas de Turing muy rápidas: memoria y microprocesador." }
        ]
      },
      quiz: [
        { p: "¿Qué partes tiene la máquina de Turing?", o: ["Pantalla, teclado y ratón", "Cinta, cabezal y tabla de reglas", "Rotores y lámparas", "Válvulas y cables"], ok: 1, exp: "Cinta con casillas, cabezal que lee y escribe, y reglas." },
        { p: "¿Para qué servía la Bombe?", o: ["Para encontrar la clave diaria de Enigma", "Para enviar mensajes", "Para fabricar chips", "Para hacer llamadas"], ok: 0, exp: "Probaba posiciones de Enigma muy rápido hasta hallar la clave del día." },
        { p: "¿Qué código descifraba Colossus?", o: ["Morse", "Enigma", "Lorenz", "Binario"], ok: 2, exp: "Colossus atacaba el cifrado Lorenz, que usaba el alto mando alemán." }
      ],
      cuaderno: "Escribe 5 instrucciones exactas para que un robot se lave las manos. Ninguna puede tener dos interpretaciones."
    },
    {
      n: 3, titulo: "Los gigantes", corto: "Harvard Mark I, ENIAC y UNIVAC",
      fecha: "1944 – 1951", icono: "i-tube", insignia: "gigante",
      activacion: "Mira tu celular. ¿Cuánto crees que pesaba el primer computador electrónico de propósito general? Escribe tu apuesta.",
      texto: [
        "Después de la guerra llegaron máquinas que ocupaban salas enteras. La Harvard Mark I (1944) era electromecánica: funcionaba con interruptores, ejes y engranajes.",
        "El ENIAC, de la Universidad de Pensilvania, era electrónico. Hizo su primera operación práctica el 10 de diciembre de 1945 y se presentó al público el 14 de febrero de 1946. Pesaba más de 30 toneladas, tenía unas 18.000 válvulas de vacío, consumía 150 kW y hacía unas 5.000 sumas por segundo. Costó unos 487.000 dólares. Seis mujeres lo programaron conectando cables e interruptores.",
        "En 1951 llegó el UNIVAC I, uno de los primeros computadores comerciales de Estados Unidos. La científica Grace Hopper trabajó en él."
      ],
      datos: [["+30 t", "Peso del ENIAC"], ["18.000", "Válvulas de vacío"], ["5.000", "Sumas por segundo"]],
      fotos: [
        { f: "File:Harvard Mark I Computer - Left Segment.jpg", c: "Harvard Mark I (1944), en la Universidad de Harvard.", alt: "Máquina larga con paneles de vidrio, ejes y relés" },
        { f: "File:Two women operating ENIAC (full resolution).jpg", c: "Dos programadoras operan el ENIAC (foto del Ejército de EE. UU.).", alt: "Dos mujeres conectan cables en los paneles del ENIAC" },
        { f: "File:Glen Beck and Betty Snyder program the ENIAC in building 328 at the Ballistic Research Laboratory.jpg", c: "Glen Beck y Betty Snyder programan el ENIAC (hacia 1947).", alt: "Un hombre y una mujer frente a los paneles del ENIAC en una sala grande" },
        { f: "File:ENIAC-changing a tube.jpg", c: "Cambio de una válvula de vacío del ENIAC.", alt: "Persona revisando una fila de válvulas de vacío" },
        { f: "File:Grace Hopper and UNIVAC.jpg", c: "Grace Hopper frente a la consola del UNIVAC I (hacia 1957).", alt: "Grace Hopper sentada junto a la consola del UNIVAC con otras personas" }
      ],
      video: {
        titulo: "¿Por qué las primeras computadoras estaban hechas de bombillas?", canal: "Veritasium en español",
        preguntas: [
          { p: "¿Qué es un relé (relay)?", o: ["Un interruptor que se cierra con un electroimán", "Una bombilla de colores", "Un tipo de pantalla", "Un cable de cobre"], ok: 0, pista: "Cuando pasa corriente por el electroimán, atrae un interruptor.", exp: "El relé es un interruptor electromecánico: el electroimán lo cierra y, al quitar la corriente, se abre." },
          { p: "¿Por qué el tubo de vacío (tríodo) era mejor interruptor que el relé?", o: ["Porque era más barato", "Porque no tiene partes que se muevan: cambia rápido y sin ruido", "Porque no usaba electricidad", "Porque era más pequeño que un transistor"], ok: 1, pista: "Los relés eran mecánicos, ruidosos y se desgastaban.", exp: "El tubo solo controla electrones dentro del vacío, así que pasa de 0 a 1 muy rápido y en silencio." },
          { p: "¿Cuál era una gran falla de los tubos de vacío?", o: ["Eran invisibles", "Sus filamentos debían estar siempre calientes: gastaban mucha energía y eran grandes", "Eran demasiado silenciosos", "Solo funcionaban de día"], ok: 1, pista: "Piensa en una bombilla encendida todo el tiempo.", exp: "Gastaban energía incluso sin usarse, se calentaban y ocupaban mucho espacio." }
        ]
      },
      quiz: [
        { p: "¿Cuántas válvulas de vacío tenía, aproximadamente, el ENIAC?", o: ["180", "1.800", "18.000", "1.800.000"], ok: 2, exp: "Unas 18.000 válvulas." },
        { p: "¿Quiénes programaron el ENIAC?", o: ["Alan Turing", "Seis mujeres programadoras", "Steve Jobs", "Un robot"], ok: 1, exp: "Kathleen McNulty, Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas y Ruth Lichterman." },
        { p: "¿Qué diferencia a la Harvard Mark I del ENIAC?", o: ["La Mark I era electromecánica y el ENIAC electrónico", "La Mark I era un celular", "El ENIAC usaba engranajes", "No hay diferencia"], ok: 0, exp: "La Mark I usaba partes que se movían; el ENIAC, válvulas electrónicas." }
      ],
      cuaderno: "Haz una tabla con dos columnas: ENIAC y tu celular. Compara tamaño, peso, energía y para qué se usa."
    },
    {
      n: 4, titulo: "El transistor y el chip", corto: "Transistor, circuito integrado y Ley de Moore",
      fecha: "1947 – 1971", icono: "i-chip", insignia: "transistor",
      activacion: "¿Qué hace un interruptor? Nombra tres interruptores que haya en tu casa.",
      texto: [
        "Las válvulas se calentaban, gastaban mucha energía y se fundían. En diciembre de 1947 John Bardeen, Walter Brattain y William Shockley, en los Laboratorios Bell, crearon el transistor: un interruptor mucho más pequeño, rápido y que gasta menos energía.",
        "En 1958 Jack Kilby, de Texas Instruments, y poco después Robert Noyce, unieron varios componentes en una sola pieza: el circuito integrado o chip. En 1971 Intel lanzó el 4004, el primer microprocesador comercial, con unos 2.300 transistores.",
        "En 1965 Gordon Moore notó que la cantidad de transistores en un chip se duplicaba con regularidad. En 1975 ajustó su predicción a cada dos años. Esa idea se llama Ley de Moore."
      ],
      datos: [["1947", "Transistor"], ["1958", "Circuito integrado"], ["2.300", "Transistores del Intel 4004"]],
      fotos: [
        { f: "File:Replica-of-first-transistor.jpg", c: "Réplica del primer transistor (Laboratorios Bell, 1947).", alt: "Pieza pequeña de metal y plástico con un triángulo y alambres" },
        { f: "File:Intel 4004 on Busicom calculator circuit board.jpg", c: "Intel 4004 (1971) en la placa de una calculadora Busicom.", alt: "Placa verde de circuito con chips negros, uno de ellos el Intel 4004" },
        { f: "File:Intel 4004 Chip Layout (29983532570).jpg", c: "Plano ampliado del chip Intel 4004.", alt: "Dibujo de colores con las pistas internas de un microprocesador" },
        { f: "File:Moore's Law Transistor Count 1970-2020.png", c: "Ley de Moore: transistores por chip entre 1970 y 2020 (Our World in Data).", alt: "Gráfica con puntos que suben en línea recta de 1970 a 2020" }
      ],
      video: {
        titulo: "¿Cómo funciona el transistor?", canal: "CuriosaMente",
        preguntas: [
          { p: "El transistor funciona como un interruptor. ¿Qué tiene de especial?", o: ["Hay que moverlo con la mano", "Es automático, se activa muy rápido y puede ser muy pequeño", "Solo sirve una vez", "Es más grande que una válvula"], ok: 1, pista: "El video nombra tres grandes diferencias.", exp: "No necesita que alguien lo active, cambia muy rápido y se puede hacer diminuto." },
          { p: "¿De dónde se obtiene el silicio, el semiconductor de los transistores?", o: ["Del petróleo", "De la arena", "Del cobre", "Del plástico"], ok: 1, pista: "Está en las playas.", exp: "El silicio se obtiene de la arena y conduce la electricidad solo en ciertas condiciones." },
          { p: "Según la Ley de Moore (ajustada en los años 70), ¿cada cuánto se duplican los transistores en un chip?", o: ["Cada mes", "Cada dos años", "Cada diez años", "Nunca"], ok: 1, pista: "Primero Moore dijo 'cada año' y después lo ajustó.", exp: "Moore lo planteó en 1965 y en los años 70 lo ajustó a cada dos años." }
        ]
      },
      quiz: [
        { p: "¿En qué año se creó el transistor?", o: ["1936", "1947", "1971", "1983"], ok: 1, exp: "En diciembre de 1947, en los Laboratorios Bell." },
        { p: "¿Qué fue el Intel 4004 (1971)?", o: ["El primer microprocesador comercial", "El primer celular", "El primer ratón", "Una válvula"], ok: 0, exp: "Un procesador completo en un solo chip." },
        { p: "Según la Ley de Moore (ajuste de 1975), los transistores de un chip se duplican cada…", o: ["mes", "dos años", "diez años", "cien años"], ok: 1, exp: "Cada dos años, aproximadamente." }
      ],
      cuaderno: "Empieza con el número 1 y duplícalo 6 veces (1, 2, 4…). Dibuja la gráfica en tu cuaderno. ¿A qué número llegas?"
    },
    {
      n: 5, titulo: "El computador llega a casa", corto: "Xerox Alto, Altair, Apple II, IBM PC y Macintosh",
      fecha: "1973 – 1984", icono: "i-pc", insignia: "pc",
      activacion: "Si viajaras a 1975, ¿qué le faltaría a un computador para que tú lo quisieras usar en casa?",
      texto: [
        "En 1973, en el centro de investigación Xerox PARC, nació el Xerox Alto: tenía ventanas en la pantalla, íconos y ratón. No se vendió al público, pero inspiró a muchos.",
        "En 1975 llegó el Altair 8800, un kit que se armaba en casa y se manejaba con interruptores y luces. Para él, Bill Gates y Paul Allen hicieron el primer producto de Microsoft. En 1977 Steve Wozniak y Steve Jobs lanzaron el Apple II, listo para usar y con gráficos a color.",
        "En 1981 IBM presentó el IBM PC (modelo 5150) con el sistema MS-DOS; su diseño se volvió el estándar de los PC. En 1984 el Macintosh llevó la interfaz gráfica y el ratón a mucha más gente."
      ],
      datos: [["1975", "Altair 8800"], ["1977", "Apple II"], ["1981", "IBM PC"]],
      fotos: [
        { f: "File:Xerox Alto I, 1973, Computer History Museum.jpg", c: "Xerox Alto (1973). Computer History Museum, California.", alt: "Pantalla vertical, teclado y ratón del Xerox Alto sobre una mesa" },
        { f: "File:Altair 8800 and Model 33 ASR Teletype.jpg", c: "Altair 8800 (1975) junto a una teletipo para escribir y leer.", alt: "Caja azul con interruptores y luces junto a una máquina de escribir grande" },
        { f: "File:Apple II, 1977, Computer History Museum.jpg", c: "Apple II (1977). Computer History Museum, California.", alt: "Computador beige con teclado incorporado y un monitor" },
        { f: "File:IBM PC-IMG 7271.jpg", c: "IBM PC modelo 5150 (1981). Museo Bolo, Suiza.", alt: "Computador IBM con monitor verde, teclado y dos unidades de disquete" },
        { f: "File:Steve Jobs and Macintosh computer, January 1984, by Bernard Gotfryd - edited.jpg", c: "Steve Jobs con el Macintosh, enero de 1984. Foto de Bernard Gotfryd.", alt: "Steve Jobs sentado junto a un computador Macintosh blanco" }
      ],
      video: {
        titulo: "IBM PC: Xerox crea por accidente a Apple", canal: "History Latinoamérica",
        preguntas: [
          { p: "Comparado con el Xerox Alto, ¿qué le faltaba al Apple II?", o: ["Teclado", "Íconos, menús y ratón", "Electricidad", "Pantalla"], ok: 1, pista: "Es lo que hoy llamamos interfaz gráfica.", exp: "El Alto ya tenía íconos, menús y ratón; el Apple II era mucho más básico." },
          { p: "Antes del PC, ¿a quién le vendía IBM sus computadores?", o: ["A niños", "A empresas, con computadores muy grandes", "A tiendas de juguetes", "No vendía computadores"], ok: 1, pista: "IBM pensaba que la gente común no necesitaba un computador en casa.", exp: "IBM vendía máquinas voluminosas a empresas; el PC cambió esa idea." },
          { p: "¿De qué empresa era el sistema operativo del IBM PC (1981)?", o: ["Apple", "Xerox", "Microsoft", "Motorola"], ok: 2, pista: "La empresa de Bill Gates.", exp: "IBM se asoció con Microsoft; por eso Microsoft creció tanto con los PC." }
        ]
      },
      quiz: [
        { p: "¿Cómo se manejaba el Altair 8800?", o: ["Con pantalla táctil", "Con la voz", "Con interruptores y luces", "Con ratón"], ok: 2, exp: "No tenía teclado ni pantalla: se programaba con interruptores." },
        { p: "¿Qué computador de 1973 ya tenía ventanas, íconos y ratón?", o: ["Xerox Alto", "ENIAC", "Altair 8800", "UNIVAC"], ok: 0, exp: "El Xerox Alto, creado en Xerox PARC." },
        { p: "¿En qué año salió el IBM PC?", o: ["1946", "1965", "1981", "1999"], ok: 2, exp: "En agosto de 1981." }
      ],
      cuaderno: "Dibuja la pantalla de un computador con ventanas e íconos. Señala con flechas qué partes se manejan con el ratón."
    },
    {
      n: 6, titulo: "Internet y la web", corto: "ARPANET, TCP/IP y la World Wide Web",
      fecha: "1969 – 1991", icono: "i-globe",
      activacion: "¿Internet y la web son lo mismo? Escribe tu respuesta antes de leer.",
      texto: [
        "Los computadores empezaron a hablar entre sí. El 29 de octubre de 1969 ARPANET, una red de Estados Unidos, envió su primer mensaje entre dos universidades. Cada computador se conectaba a la red con un aparato llamado IMP.",
        "En 1983 ARPANET adoptó TCP/IP, el idioma común que todavía usa internet. En 1989, en el CERN (Suiza), Tim Berners-Lee propuso la World Wide Web: páginas unidas por enlaces que se abren con un navegador. El primer sitio web se publicó en 1991, en un computador NeXT.",
        "Internet es la red; la web es uno de los servicios que viajan por ella, como el correo electrónico."
      ],
      datos: [["1969", "Primer mensaje de ARPANET"], ["1983", "TCP/IP"], ["1991", "Primer sitio web"]],
      fotos: [
        { f: "File:BBN Interface Message Processor CHM.agr.jpg", c: "IMP, el aparato que conectaba cada computador a ARPANET. Computer History Museum.", alt: "Gabinete metálico gris del tamaño de un refrigerador" },
        { f: "File:Sir Tim Berners-Lee (cropped).jpg", c: "Tim Berners-Lee, creador de la World Wide Web (foto de 2014).", alt: "Retrato de Tim Berners-Lee sonriendo" },
        { f: "File:First Web Server.jpg", c: "El computador NeXT que fue el primer servidor web, en el CERN.", alt: "Computador negro en forma de cubo con un monitor y una etiqueta" }
      ],
      video: {
        titulo: "La historia de internet (Draw My Life)", canal: "DRAW MY LIFE en Español",
        preguntas: [
          { p: "¿Para qué se creó ARPANET en 1969?", o: ["Para ver videos", "Para no depender de un solo computador central y que las comunicaciones fueran menos vulnerables", "Para jugar en línea", "Para vender celulares"], ok: 1, pista: "Se creó durante la Guerra Fría.", exp: "Al repartir la red entre muchos computadores, si uno fallaba los demás seguían comunicados." },
          { p: "¿Qué pasó con el primer mensaje enviado por ARPANET?", o: ["Llegó completo en un segundo", "Se intentó escribir 'login' y solo llegó una parte", "Era una foto", "Nunca se envió"], ok: 1, pista: "El sistema falló a mitad de la palabra.", exp: "Un estudiante tecleó 'login' y el otro computador recibió solo una parte antes de fallar." },
          { p: "¿Qué es la World Wide Web?", o: ["Lo mismo que internet", "Una forma gráfica de explorar internet, con páginas de texto, imágenes y enlaces", "Un cable submarino", "Un tipo de computador"], ok: 1, pista: "Se usa con un navegador.", exp: "La web es un servicio que funciona sobre internet; internet es la red." }
        ]
      },
      quiz: [
        { p: "¿Quién propuso la World Wide Web?", o: ["Alan Turing", "Martin Cooper", "Tim Berners-Lee", "Ada Lovelace"], ok: 2, exp: "Tim Berners-Lee, en el CERN, en 1989." },
        { p: "¿Qué es TCP/IP?", o: ["Un computador", "El idioma común que usan los computadores en internet", "Un navegador", "Un celular"], ok: 1, exp: "Es el conjunto de reglas (protocolo) para enviar datos por la red." },
        { p: "¿Cuál es la diferencia entre internet y la web?", o: ["Son lo mismo", "La web es la red y el internet es una página", "Internet es la red; la web es un servicio de páginas con enlaces que funciona sobre ella", "Internet solo sirve para correo"], ok: 2, exp: "La web viaja por internet, igual que el correo electrónico." }
      ],
      cuaderno: "Dibuja 4 computadores unidos por líneas. Explica en una frase cómo viaja un mensaje de uno a otro."
    },
    {
      n: 7, titulo: "El celular", corto: "De la primera llamada al iPhone",
      fecha: "1973 – 2007", icono: "i-phone", insignia: "mensajero",
      activacion: "¿Cuántas cosas distintas haces con un celular? Cuenta al menos cinco.",
      texto: [
        "El 3 de abril de 1973, en Nueva York, Martin Cooper, ingeniero de Motorola, hizo la primera llamada desde un teléfono celular portátil. En 1983 salió a la venta el Motorola DynaTAC 8000X: grande, pesado y con batería para unos 30 minutos de conversación.",
        "En 1994 se vendió el IBM Simon, considerado el primer teléfono inteligente: tenía pantalla táctil, correo y calendario. El 9 de enero de 2007 Steve Jobs presentó el iPhone, que unió teléfono, internet y música en una pantalla multitáctil.",
        "Hoy un celular hace miles de millones de operaciones por segundo. El ENIAC hacía unas 5.000 sumas por segundo. ¿Cuántos ENIAC caben en tu bolsillo?"
      ],
      datos: [["1973", "Primera llamada celular"], ["1994", "IBM Simon"], ["2007", "iPhone"]],
      fotos: [
        { f: "File:2007Computex e21Forum-MartinCooper.jpg", c: "Martin Cooper con un DynaTAC en 2007.", alt: "Martin Cooper sostiene un celular grande junto a su cara" },
        { f: "File:DynaTAC8000X.jpg", c: "Motorola DynaTAC 8000X (1983).", alt: "Teléfono celular alto y rectangular con antena y teclas" },
        { f: "File:IBM Simon Personal Communicator (1993) - the first smartphone - Computer History Museum.jpg", c: "IBM Simon (1993-1994), considerado el primer teléfono inteligente. Computer History Museum.", alt: "Teléfono gris con pantalla táctil verde en una vitrina" },
        { f: "File:IPhone First Generation (cropped).jpg", c: "iPhone de primera generación (2007).", alt: "Teléfono negro con pantalla de íconos de colores" },
        { f: "File:Motorola DynaTAC and Samsung Galaxy Note Edge.jpg", c: "Un DynaTAC junto a un teléfono inteligente de 2014: 30 años de diferencia.", alt: "Un celular antiguo grande al lado de un teléfono inteligente delgado" }
      ],
      video: {
        titulo: "La evolución de los celulares (1973-hoy)", canal: "Bombilla Azul TV",
        preguntas: [
          { p: "¿Quién hizo la primera llamada desde un celular, y en qué año?", o: ["Steve Jobs, en 2007", "Martin Cooper, en 1973", "Alan Turing, en 1936", "Bill Gates, en 1981"], ok: 1, pista: "Fue en Nueva York, con un Motorola.", exp: "Martin Cooper llamó el 3 de abril de 1973 con un teléfono que pesaba cerca de un kilo." },
          { p: "¿Qué tenía el IBM Simon (1994) que sorprende para su época?", o: ["Cámara de 4K", "Pantalla táctil, calculadora, fax y correo electrónico", "Conexión 5G", "Reconocimiento facial"], ok: 1, pista: "Por eso se le considera el primer teléfono inteligente.", exp: "Aunque no lo creas, en 1994 ya existían pantallas táctiles." },
          { p: "¿Qué presentó el iPhone el 9 de enero de 2007?", o: ["Una antena más larga", "Un teclado de 40 botones", "Un diseño con una sola tecla y pantalla táctil", "Una batería de una semana"], ok: 2, pista: "Casi todo se maneja con los dedos.", exp: "El iPhone reemplazó los botones por una pantalla táctil, y la historia de los celulares cambió." }
        ]
      },
      quiz: [
        { p: "¿Quién hizo la primera llamada desde un celular portátil, en 1973?", o: ["Martin Cooper", "Steve Jobs", "Tim Berners-Lee", "Grace Hopper"], ok: 0, exp: "Martin Cooper, de Motorola." },
        { p: "¿Qué teléfono se considera el primer teléfono inteligente?", o: ["DynaTAC", "IBM Simon", "iPhone", "Altair"], ok: 1, exp: "El IBM Simon, vendido desde 1994." },
        { p: "¿Cuántas sumas por segundo hacía el ENIAC?", o: ["Unas 5", "Unas 5.000", "Unos 5 millones", "Unos 5.000 millones"], ok: 1, exp: "Unas 5.000 sumas por segundo." }
      ],
      cuaderno: "Responde: ¿cuántos ENIAC caben en un celular? Usa la calculadora de esta estación y escribe tu cuenta paso a paso."
    }
  ],

  final: [
    { p: "Ordena del más antiguo al más reciente:", o: ["ENIAC → transistor → Intel 4004 → iPhone", "Transistor → ENIAC → iPhone → Intel 4004", "Intel 4004 → ENIAC → transistor → iPhone", "iPhone → Intel 4004 → transistor → ENIAC"], ok: 0, exp: "1945 → 1947 → 1971 → 2007." },
    { p: "¿Qué describió Alan Turing en 1936?", o: ["Un celular", "Una máquina imaginaria que sigue reglas paso a paso", "El primer ratón", "Una red de computadores"], ok: 1, exp: "La máquina de Turing." },
    { p: "¿Qué pieza reemplazó a la válvula de vacío?", o: ["El engranaje", "El transistor", "La tarjeta perforada", "El ratón"], ok: 1, exp: "El transistor (1947)." },
    { p: "¿Qué tenían en común la Bombe y Colossus?", o: ["Eran celulares", "Ayudaron a descifrar mensajes alemanes en Bletchley Park", "Se vendían en tiendas", "Se usaban para jugar"], ok: 1, exp: "Ambas trabajaron en Bletchley Park durante la guerra." },
    { p: "¿Cuál de estos datos del ENIAC es correcto?", o: ["Pesaba 3 kilos", "Tenía unas 18.000 válvulas de vacío", "Tenía pantalla táctil", "Se presentó en 2007"], ok: 1, exp: "Unas 18.000 válvulas y más de 30 toneladas." },
    { p: "¿Qué es un microprocesador?", o: ["Un procesador completo en un solo chip", "Un tipo de pantalla", "Un cable de red", "Una válvula pequeña"], ok: 0, exp: "Como el Intel 4004 de 1971." },
    { p: "¿Qué computador hizo popular la interfaz gráfica con ratón en 1984?", o: ["ENIAC", "Altair 8800", "Macintosh", "UNIVAC"], ok: 2, exp: "El Macintosh de Apple." },
    { p: "¿Qué dice la Ley de Moore?", o: ["Los celulares pesan cada vez más", "Los transistores en un chip se duplican cerca de cada dos años", "Internet se apaga cada noche", "Los computadores no cambian"], ok: 1, exp: "Gordon Moore, 1965 y 1975." },
    { p: "Internet es…", o: ["Lo mismo que la web", "Una red que conecta computadores en todo el mundo", "Un programa de Microsoft", "Un tipo de celular"], ok: 1, exp: "La web y el correo funcionan sobre internet." },
    { p: "¿Quién escribió el primer algoritmo pensado para una máquina?", o: ["Ada Lovelace", "Martin Cooper", "Steve Wozniak", "Gordon Moore"], ok: 0, exp: "Ada Lovelace, en 1843." }
  ],

  insignias: [
    { id: "pionero", nombre: "Pionero", detalle: "Completa la estación 2: Turing y la guerra.", icono: "i-key" },
    { id: "gigante", nombre: "Gigante", detalle: "Completa la estación 3: Los gigantes.", icono: "i-tube" },
    { id: "transistor", nombre: "Transistor", detalle: "Completa la estación 4: El transistor y el chip.", icono: "i-chip" },
    { id: "pc", nombre: "PC en casa", detalle: "Completa la estación 5: El computador llega a casa.", icono: "i-pc" },
    { id: "mensajero", nombre: "Mensajero", detalle: "Completa la estación 7: El celular.", icono: "i-phone" },
    { id: "historiador", nombre: "Historiador", detalle: "Completa las 7 estaciones y el quiz final.", icono: "i-trophy" }
  ],

  rubrica: {
    titulo: "Tarea final: mi línea de tiempo del computador",
    instruccion: "En tu cuaderno o en una hoja, dibuja una línea de tiempo con las 7 estaciones. En cada una escribe la fecha, el invento y una frase sobre qué cambió. Termina con tu respuesta a: ¿cuántos ENIAC caben en un celular?",
    criterios: [
      { c: "Fechas e inventos", n: ["Ubica las 7 estaciones con fecha e invento correctos.", "Ubica 5 o 6 estaciones con fecha e invento correctos.", "Ubica 3 o 4 estaciones con fecha e invento.", "Ubica menos de 3 estaciones."] },
      { c: "Qué cambió", n: ["Explica con sus palabras qué cambió en cada estación.", "Explica el cambio en la mayoría de las estaciones.", "Explica el cambio en algunas estaciones.", "Copia frases sin explicar el cambio."] },
      { c: "Cierre: ENIAC y celular", n: ["Hace la cuenta paso a paso y explica el resultado.", "Hace la cuenta con un error pequeño.", "Escribe un resultado sin mostrar la cuenta.", "No responde la pregunta."] },
      { c: "Presentación", n: ["Ordenada, legible y con dibujos que ayudan a entender.", "Ordenada y legible.", "Se entiende con dificultad.", "Desordenada o incompleta."] }
    ]
  }
};
