// =====================================================================
//  JUEGOS POR UNIDAD
//  Tipos: "quiz" (alternativas del cuadernillo), "clasificar",
//  "memorama", "vf" (verdadero o falso), "segmentar" (monemas),
//  "desarrollo" (preguntas (D) del cuadernillo, las revisa la creadora).
//  Puedes agregar juegos copiando un bloque y cambiando su "id".
// =====================================================================

window.JUEGOS = {
  1: [
    { id: "u1-quiz", tipo: "quiz", titulo: "Desafío del cuadernillo", icono: "📜",
      desc: "Las preguntas de alternativas de la unidad 1, con su solucionario." },
    { id: "u1-ramas", tipo: "clasificar", titulo: "¿Qué rama lo estudia?", icono: "🌿",
      desc: "Lee el fenómeno y elige la rama de la lingüística que se ocupa de él.",
      categorias: ["Fonética", "Fonología", "Morfología", "Sintaxis", "Semántica", "Pragmática", "Lexicografía"],
      items: [
        { t: "Cómo se cierran por completo los labios al pronunciar la [b] de «beso».", c: "Fonética", e: "La fonética estudia los sonidos en su dimensión física; su unidad es el fono, entre corchetes." },
        { t: "/p/ y /b/ permiten distinguir «pasa» de «basa».", c: "Fonología", e: "La fonología estudia cómo los sonidos se organizan para distinguir significados; su unidad es el fonema." },
        { t: "Segmentar «des-orden-ad-o-s» en prefijo, raíz, sufijo, género y número.", c: "Morfología", e: "La morfología estudia la estructura interna de las palabras." },
        { t: "Explicar por qué *«Los estudiantes leyó la novela» es agramatical.", c: "Sintaxis", e: "Rompe la concordancia sujeto-verbo, que estudia la sintaxis." },
        { t: "«Flor» es hiperónimo de «rosa».", c: "Semántica", e: "La hiperonimia es una relación de significado." },
        { t: "«Banco» puede ser un asiento o una entidad financiera.", c: "Semántica", e: "La polisemia es un fenómeno semántico." },
        { t: "En la mesa, «¿Tienes sal?» se entiende como una petición.", c: "Pragmática", e: "La pragmática estudia cómo el contexto y la intención determinan la interpretación." },
        { t: "Redactar la entrada de diccionario de «chatear».", c: "Lexicografía", e: "La lexicografía es la teoría y técnica de hacer diccionarios." },
        { t: "/t/ y /d/ diferencian «tos» de «dos».", c: "Fonología", e: "Dos fonemas que distinguen significados: es un par mínimo." },
        { t: "La [β] de «lobo» se pronuncia sin cierre completo de los labios.", c: "Fonética", e: "Describe la realización física del sonido." }
      ] },
    { id: "u1-metodo", tipo: "clasificar", titulo: "Laboratorio del método", icono: "🔬",
      desc: "Clasifica cada acción según la fase del método científico.",
      categorias: ["Observación", "Análisis", "Clasificación", "Experimentación"],
      items: [
        { t: "Grabar a jóvenes conversando sin intervenir en lo que dicen.", c: "Observación", e: "Observar es constatar hechos sin intervenir." },
        { t: "Constatar que «Trae una lata» y «Trae una rata» significan cosas distintas.", c: "Observación", e: "Es la segunda constatación básica de la lingüística." },
        { t: "Segmentar las grabaciones en sonidos.", c: "Análisis", e: "Analizar es dividir el objeto en partes menores." },
        { t: "Dividir un enunciado en palabras y luego en sílabas.", c: "Análisis", e: "Segmentar es analizar." },
        { t: "Agrupar /p/, /t/ y /k/ como «consonantes oclusivas sordas».", c: "Clasificación", e: "Agrupar por propiedades comunes; «oclusivas sordas» es su género próximo." },
        { t: "Ordenar cada /s/ final en plena, aspirada o perdida.", c: "Clasificación", e: "Se agrupan los casos en clases." },
        { t: "Comparar a los mismos hablantes en una charla relajada y en una exposición formal.", c: "Experimentación", e: "Se manipula la situación (variable independiente) y se mide la aspiración (variable dependiente)." }
      ] },
    { id: "u1-dato", tipo: "clasificar", titulo: "¿Dato, ley o teoría?", icono: "⚖️",
      desc: "Distingue los productos de la ciencia.",
      categorias: ["Dato", "Ley o principio", "Teoría"],
      items: [
        { t: "«En la entrevista 12, el hablante aspiró la /s/ final en 18 de 25 casos».", c: "Dato", e: "Vale para un hecho particular." },
        { t: "«La estudiante 4 dijo cachai 11 veces en 10 minutos de conversación con amigas».", c: "Dato", e: "Afirmación sobre un caso particular." },
        { t: "«En el español de Chile, la /s/ final se aspira o se pierde con más frecuencia en el habla informal que en la formal».", c: "Ley o principio", e: "Es general, constante y verdadera de forma provisoria." },
        { t: "«La variación fonética no es descuido, sino un comportamiento gobernado por reglas; las variables sociales permiten predecir las elecciones de habla».", c: "Teoría", e: "Combina leyes con hipótesis para explicar el objeto, y deja un ámbito por conocer." }
      ] },
    { id: "u1-memo", tipo: "memorama", titulo: "Memorama de la historia", icono: "🏛️",
      desc: "Une cada nombre con su aporte.",
      pares: [
        ["Pāṇini", "Describe el sánscrito; primer gramático conocido"],
        ["Platón (Crátilo)", "¿Los nombres son naturales o convencionales?"],
        ["Dionisio de Tracia", "Ocho partes de la oración"],
        ["Nebrija, 1492", "Primera gramática de una lengua vulgar europea"],
        ["Port-Royal, 1660", "Gramática de enfoque lógico"],
        ["William Jones, 1786", "Parentesco del sánscrito con el griego y el latín"]
      ] },
    { id: "u1-vf", tipo: "vf", titulo: "Verdadero o falso", icono: "✒️",
      desc: "Decide y lee la explicación.",
      items: [
        { t: "Lengua, lenguaje e idioma significan lo mismo en lingüística.", v: false, e: "Lenguaje es la facultad; lengua, el sistema de una comunidad; idioma, la lengua en su dimensión política." },
        { t: "La lingüística se vuelve ciencia con Saussure porque obtiene un objeto propio.", v: true, e: "Antes no tenía objeto propio ni método explícito." },
        { t: "Una ley científica es verdadera para siempre.", v: false, e: "Es verdadera de forma provisoria, hasta que se pruebe lo contrario." },
        { t: "En el siglo XIX predominó el estudio diacrónico de las lenguas.", v: true, e: "Fue la época de la lingüística histórico-comparada." },
        { t: "Que la lingüística sea descriptiva significa que la norma culta no debe enseñarse.", v: false, e: "La norma culta es una variedad con prestigio que la escuela enseña sin estigmatizar las otras." },
        { t: "La fonoaudiología y la traducción son ámbitos de la lingüística aplicada.", v: true, e: "La lingüística aplicada usa el conocimiento teórico para resolver problemas prácticos." }
      ] },
    { id: "u1-des", tipo: "desarrollo", titulo: "Escritorio del ensayista", icono: "🖋️",
      desc: "Preguntas de desarrollo (D). Tu profesora las leerá." }
  ],

  2: [
    { id: "u2-quiz", tipo: "quiz", titulo: "Desafío del cuadernillo", icono: "📜",
      desc: "Las preguntas de alternativas de la unidad 2." },
    { id: "u2-lh", tipo: "clasificar", titulo: "¿Lengua o habla?", icono: "🎼",
      desc: "La partitura o el concierto: clasifica cada rasgo.",
      categorias: ["Lengua", "Habla"],
      items: [
        { t: "Es social: existe en la mente de toda la comunidad.", c: "Lengua", e: "La lengua es el sistema compartido." },
        { t: "Es individual y concreta.", c: "Habla", e: "Es el uso de cada persona en un momento dado." },
        { t: "El hablante la recibe pasivamente y no puede cambiarla solo.", c: "Lengua", e: "Papel pasivo del hablante frente a la lengua." },
        { t: "Incluye la voz, el acento, la velocidad y el estilo de cada uno.", c: "Habla", e: "Es heterogénea." },
        { t: "Es homogénea, abstracta y psíquica.", c: "Lengua", e: "Por eso puede estudiarse científicamente." },
        { t: "Es variable e irrepetible.", c: "Habla", e: "No puede clasificarse como tal." },
        { t: "Es el objeto de estudio principal de la lingüística.", c: "Lengua", e: "El habla es objeto secundario." },
        { t: "Tu forma particular de saludar: «¡Hola! ¿Cómo estái?».", c: "Habla", e: "Uso individual." },
        { t: "La partitura de la sinfonía.", c: "Lengua", e: "Existe con independencia de cada concierto." },
        { t: "Es la que hace cambiar el sistema con el tiempo.", c: "Habla", e: "Lengua y habla son interdependientes." }
      ] },
    { id: "u2-principios", tipo: "clasificar", titulo: "Detective saussureano", icono: "🔎",
      desc: "¿Qué principio o propiedad del signo ilustra cada caso?",
      categorias: ["Arbitrariedad", "Linealidad", "Inmutabilidad", "Mutabilidad", "Valor"],
      items: [
        { t: "árbol, tree, arbre, aliwen", c: "Arbitrariedad", e: "Distintas lenguas, distintos significantes para el mismo concepto." },
        { t: "El perro hace «guau» en español y «woof» en inglés.", c: "Arbitrariedad", e: "Las onomatopeyas también están convencionalizadas." },
        { t: "Si cambiamos el orden de /p/ /a/ /t/ /o/ obtenemos «topa».", c: "Linealidad", e: "El significante se despliega un elemento tras otro." },
        { t: "No podemos pronunciar dos sonidos al mismo tiempo.", c: "Linealidad", e: "El significante es de naturaleza auditiva y se desarrolla en el tiempo." },
        { t: "Nadie puede decidir solo que desde mañana «mesa» se diga «plimo».", c: "Inmutabilidad", e: "Ni el individuo ni la masa pueden cambiar el signo a voluntad." },
        { t: "La inercia colectiva resiste cualquier innovación.", c: "Inmutabilidad", e: "Es una de las cuatro razones de Saussure." },
        { t: "Latín necāre «matar» > español anegar «inundar».", c: "Mutabilidad", e: "Desplazamiento de la relación significado-significante." },
        { t: "«Carnero» y «sheep» no valen lo mismo porque el inglés tiene además «mutton».", c: "Valor", e: "El valor depende de los signos vecinos." },
        { t: "Cada signo se define por lo que no es.", c: "Valor", e: "La lengua es forma, no sustancia." }
      ] },
    { id: "u2-sd", tipo: "clasificar", titulo: "El reloj de Ginebra", icono: "⏳",
      desc: "¿Estudio sincrónico o diacrónico? ¿Relación sintagmática o asociativa?",
      categorias: ["Sincrónico", "Diacrónico", "Sintagmática", "Asociativa"],
      items: [
        { t: "Qué significa hoy «funar» en Chile y con qué palabras compite.", c: "Sincrónico", e: "La lengua en un momento dado." },
        { t: "Cómo se usa hoy «cachai» en el español de Chile.", c: "Sincrónico", e: "Eje de las simultaneidades." },
        { t: "Cómo «vuestra merced» llegó a ser «usted».", c: "Diacrónico", e: "Eje de las sucesiones." },
        { t: "Cómo el latín necāre llegó a ser anegar.", c: "Diacrónico", e: "Cambio a través del tiempo." },
        { t: "En «La profesora explica la teoría», cada palabra se relaciona con las que la acompañan.", c: "Sintagmática", e: "Relación in praesentia, en la cadena." },
        { t: "«Enseñanza» evoca enseñar, templanza, educación.", c: "Asociativa", e: "Relación in absentia, en la memoria." }
      ] },
    { id: "u2-memo", tipo: "memorama", titulo: "Memorama del signo", icono: "🃏",
      desc: "Une cada concepto con su definición o ejemplo.",
      pares: [
        ["Significado", "Concepto: plano del contenido"],
        ["Significante", "Imagen acústica: huella psíquica del sonido"],
        ["Sinonimia", "auto, coche, carro"],
        ["Polisemia", "banco: asiento, entidad financiera"],
        ["Pseudopalabra", "«trelfo»: solo significante"],
        ["Semiología", "La vida de los signos en el seno de la vida social"],
        ["Círculo de Praga", "Fonología moderna"],
        ["Hjelmslev", "Glosemática"]
      ] },
    { id: "u2-vf", tipo: "vf", titulo: "Verdadero o falso", icono: "✒️",
      desc: "Decide y lee la explicación.",
      items: [
        { t: "Saussure escribió y corrigió en vida el Curso de lingüística general.", v: false, e: "Lo editaron Bally y Sechehaye después de su muerte, con apuntes de estudiantes." },
        { t: "Para Saussure, la lengua es lo mismo que la escritura.", v: false, e: "La escritura es otro sistema que representa a la lengua." },
        { t: "El significante es el sonido físico que emitimos.", v: false, e: "Es la imagen acústica, la huella psíquica del sonido." },
        { t: "«Diecinueve» está relativamente motivado.", v: true, e: "Evoca «diez» y «nueve»; «veinte» es absolutamente arbitrario." },
        { t: "Una de las razones de la inmutabilidad son las decisiones de la RAE.", v: false, e: "Las cuatro razones son arbitrariedad, multitud de signos, complejidad del sistema e inercia colectiva." },
        { t: "Un emoji es un signo lingüístico en sentido saussureano.", v: false, e: "Es motivado (ícono), no lineal y sin doble articulación." },
        { t: "«Funar» existe como signo aunque no esté en el diccionario.", v: true, e: "El signo existe por convención de la comunidad; el diccionario registra después." },
        { t: "Para Saussure tiene prioridad el punto de vista sincrónico.", v: true, e: "Primero se describe el sistema tal como funciona hoy." }
      ] },
    { id: "u2-des", tipo: "desarrollo", titulo: "Escritorio del ensayista", icono: "🖋️",
      desc: "Preguntas de desarrollo (D) de la unidad 2." }
  ],

  3: [
    { id: "u3-quiz", tipo: "quiz", titulo: "Desafío del cuadernillo", icono: "📜",
      desc: "Las preguntas de alternativas de la unidad 3." },
    { id: "u3-ca", tipo: "clasificar", titulo: "¿Competencia o actuación?", icono: "🎭",
      desc: "Lo que sabes y lo que haces con lo que sabes.",
      categorias: ["Competencia", "Actuación"],
      items: [
        { t: "Saber que «Los estudiantes leyó» es incorrecto sin haber estudiado gramática.", c: "Competencia", e: "Conocimiento interno e inconsciente." },
        { t: "Reconocer de inmediato que *«Niña esa llora» no es una oración del español.", c: "Competencia", e: "Intuición gramatical del hablante." },
        { t: "Saber, sin pensarlo, que el verbo concuerda con el sujeto.", c: "Competencia", e: "Conocimiento inconsciente de la lengua." },
        { t: "Por nervios, dejar inconclusa una oración en una disertación.", c: "Actuación", e: "El uso real se ve afectado por los nervios." },
        { t: "Por cansancio, decir «pásame el tenedor» cuando querías la cuchara.", c: "Actuación", e: "Error de uso, no de conocimiento." },
        { t: "Perder el hilo de una oración larga porque alguien te interrumpe.", c: "Actuación", e: "Limitación de memoria y atención." }
      ] },
    { id: "u3-pp", tipo: "clasificar", titulo: "Principios y parámetros", icono: "🎛️",
      desc: "¿Propiedad universal o interruptor que fija cada lengua?",
      categorias: ["Principio", "Parámetro"],
      items: [
        { t: "Todas las lenguas organizan las palabras en estructuras jerárquicas.", c: "Principio", e: "Invariable en todas las lenguas." },
        { t: "Las reglas dependen de la estructura, no del orden lineal.", c: "Principio", e: "Dependencia de la estructura." },
        { t: "Los sintagmas se organizan en torno a un núcleo.", c: "Principio", e: "Propiedad común a todas las lenguas." },
        { t: "El español dice «Llueve»; el inglés exige «It rains».", c: "Parámetro", e: "Parámetro del sujeto nulo." },
        { t: "En español «en la casa»; en japonés «ie ni» (casa en).", c: "Parámetro", e: "Parámetro de la posición del núcleo." }
      ] },
    { id: "u3-memo", tipo: "memorama", titulo: "Memorama de la mente", icono: "🧩",
      desc: "Une cada concepto chomskiano con su definición.",
      pares: [
        ["Problema de Platón", "Saber tanto con tan poca experiencia"],
        ["Pobreza del estímulo", "Los datos no bastan para aprender por imitación"],
        ["Problema de Descartes", "Aspecto creativo del uso del lenguaje"],
        ["Recursividad", "Reglas finitas, oraciones infinitas"],
        ["Lengua-I", "Interna, individual e intensional"],
        ["Lengua-E", "Conjunto de enunciados o hecho social"],
        ["Ensamble (Merge)", "Unir dos elementos en uno nuevo"],
        ["Gramática Universal", "Estado inicial de la facultad del lenguaje"]
      ] },
    { id: "u3-vf", tipo: "vf", titulo: "Verdadero o falso", icono: "✒️",
      desc: "Decide y lee la explicación.",
      items: [
        { t: "Para Chomsky, el lenguaje es un conjunto de hábitos aprendidos por imitación.", v: false, e: "Es una facultad mental innata." },
        { t: "Competencia y actuación son exactamente lo mismo que lengua y habla.", v: false, e: "La lengua es social; la competencia es mental e individual." },
        { t: "Un niño que dice «yo sabo» está imitando a los adultos.", v: false, e: "Ningún adulto lo dice: el niño construye una regla y la regulariza." },
        { t: "Para Chomsky, el verdadero objeto de la lingüística es la lengua-I.", v: true, e: "Es la que existe en el mundo natural, en la mente o cerebro." },
        { t: "El Programa Minimalista comienza en 1995.", v: true, e: "Su operación central es Ensamble (Merge)." },
        { t: "El enfoque de Chomsky es principalmente descriptivo.", v: false, e: "Es explicativo: busca explicar por qué las lenguas son como son." }
      ] },
    { id: "u3-des", tipo: "desarrollo", titulo: "Escritorio del ensayista", icono: "🖋️",
      desc: "Preguntas de desarrollo (D) de la unidad 3." }
  ],

  4: [
    { id: "u4-quiz", tipo: "quiz", titulo: "Desafío del cuadernillo", icono: "📜",
      desc: "Las preguntas de alternativas de la unidad 4." },
    { id: "u4-funciones", tipo: "clasificar", titulo: "Cartero de funciones", icono: "📮",
      desc: "Reparte cada mensaje en el buzón de la función que predomina.",
      categorias: ["Expresiva", "Conativa", "Referencial", "Fática", "Metalingüística", "Poética"],
      items: [
        { t: "«¡Qué cansada estoy!»", c: "Expresiva", e: "Se centra en el emisor y su estado de ánimo." },
        { t: "«¡Qué rabia me da que llueva justo hoy!»", c: "Expresiva", e: "Expresa un sentimiento de quien habla." },
        { t: "«Cierra la ventana, por favor.»", c: "Conativa", e: "Busca influir en el receptor." },
        { t: "«Abríguense antes de salir al viento.»", c: "Conativa", e: "Aconseja o pide algo al receptor." },
        { t: "«Punta Arenas está a orillas del estrecho de Magallanes.»", c: "Referencial", e: "Informa de manera objetiva sobre el contexto." },
        { t: "«La prueba es el martes a las 10:00 en la sala 3.»", c: "Referencial", e: "Información objetiva." },
        { t: "«¿Aló? ¿Me escuchas?»", c: "Fática", e: "Comprueba que el canal funciona." },
        { t: "«Ya, ya… sí, te sigo… ¿y?»", c: "Fática", e: "Mantiene el contacto." },
        { t: "«‘Cachai’ viene del verbo inglés to catch.»", c: "Metalingüística", e: "La lengua habla de la lengua (código)." },
        { t: "«¿Qué significa la palabra heteróclito?»", c: "Metalingüística", e: "Pregunta sobre el código." },
        { t: "«Puedo escribir los versos más tristes esta noche» (Neruda).", c: "Poética", e: "Atención sobre la forma del mensaje." },
        { t: "Eslogan: «Viento que pasa, frío que abraza».", c: "Poética", e: "La rima y el ritmo destacan el mensaje mismo." }
      ] },
    { id: "u4-elementos", tipo: "clasificar", titulo: "Anatomía de un correo", icono: "📧",
      desc: "Un apoderado envía un correo a la profesora jefe para justificar la inasistencia de su hijo. ¿Qué elemento es cada cosa?",
      categorias: ["Emisor", "Receptor", "Mensaje", "Canal", "Código", "Contexto", "Ruido"],
      items: [
        { t: "El apoderado.", c: "Emisor", e: "Quien produce y envía el mensaje." },
        { t: "La profesora jefe.", c: "Receptor", e: "Quien recibe e interpreta el mensaje." },
        { t: "«Mi hijo faltó el lunes por un control médico.»", c: "Mensaje", e: "El contenido con su forma concreta." },
        { t: "El correo electrónico.", c: "Canal", e: "Medio técnico por el que circula." },
        { t: "El español escrito.", c: "Código", e: "Sistema de signos compartido." },
        { t: "La inasistencia del estudiante y el reglamento del colegio.", c: "Contexto", e: "La realidad a la que se refiere el mensaje." },
        { t: "El correo llega a la carpeta de spam y nadie lo lee a tiempo.", c: "Ruido", e: "Interferencia (Shannon y Weaver, no Jakobson)." }
      ] },
    { id: "u4-memo", tipo: "memorama", titulo: "Memorama de Jakobson", icono: "🃏",
      desc: "Cada función se centra en un elemento.",
      pares: [
        ["Función expresiva", "Se centra en el emisor"],
        ["Función conativa", "Se centra en el receptor"],
        ["Función referencial", "Se centra en el contexto"],
        ["Función fática", "Se centra en el canal"],
        ["Función metalingüística", "Se centra en el código"],
        ["Función poética", "Se centra en el mensaje"]
      ] },
    { id: "u4-vf", tipo: "vf", titulo: "Verdadero o falso", icono: "✒️",
      desc: "Decide y lee la explicación.",
      items: [
        { t: "El concepto de ruido lo propuso Jakobson.", v: false, e: "Viene de la teoría de la información de Shannon y Weaver (1949)." },
        { t: "En un mismo mensaje pueden aparecer varias funciones, pero una predomina.", v: true, e: "Por eso se habla de función predominante." },
        { t: "Jakobson fue miembro del Círculo de Praga.", v: true, e: "Vincula el estructuralismo con el estudio de la comunicación." },
        { t: "La función poética solo aparece en los poemas.", v: false, e: "También en eslóganes, publicidad o canciones: basta que el mensaje llame la atención sobre su forma." },
        { t: "El código es el medio físico por el que circula el mensaje.", v: false, e: "Ese es el canal. El código es el sistema de signos compartido." }
      ] },
    { id: "u4-des", tipo: "desarrollo", titulo: "Escritorio del ensayista", icono: "🖋️",
      desc: "Preguntas de desarrollo (D) de la unidad 4." }
  ],

  5: [
    { id: "u5-quiz", tipo: "quiz", titulo: "Desafío del cuadernillo", icono: "📜",
      desc: "Las preguntas de alternativas de la unidad 5." },
    { id: "u5-seg", tipo: "segmentar", titulo: "Tijeras de monemas", icono: "✂️",
      desc: "Toca los espacios entre letras para cortar la palabra en monemas.",
      items: [
        { palabra: "niñas", corte: "niñ-a-s", e: "niñ- lexema · -a flexivo de género · -s flexivo de número." },
        { palabra: "niños", corte: "niñ-o-s", e: "niñ- lexema · -o flexivo de género · -s flexivo de número." },
        { palabra: "cantamos", corte: "cant-amos", e: "cant- lexema · -amos flexivo (persona, número, tiempo)." },
        { palabra: "llora", corte: "llor-a", e: "llor- lexema · -a flexivo de 3.ª persona singular, presente." },
        { palabra: "relojeros", corte: "reloj-er-o-s", e: "reloj- lexema · -er- sufijo derivativo · -o flexivo de género · -s flexivo de número." },
        { palabra: "desordenadas", corte: "des-orden-ad-a-s", e: "des- prefijo derivativo · orden lexema · -ad- sufijo derivativo · -a género · -s número." },
        { palabra: "reutilizables", corte: "re-util-iz-a-ble-s", e: "re- prefijo derivativo · util- lexema · -iz- verbalizador · -a- vocal temática · -ble derivativo · -s plural." }
      ] },
    { id: "u5-monemas", tipo: "clasificar", titulo: "¿Lexema o morfema?", icono: "🧱",
      desc: "Clasifica el segmento destacado.",
      categorias: ["Lexema", "Morfema flexivo", "Morfema derivativo"],
      items: [
        { t: "niñ- en «niñas»", c: "Lexema", e: "Raíz con significado léxico." },
        { t: "cant- en «cantamos»", c: "Lexema", e: "Raíz verbal." },
        { t: "-s en «niñas»", c: "Morfema flexivo", e: "Indica número sin cambiar la clase de palabra." },
        { t: "-amos en «cantamos»", c: "Morfema flexivo", e: "Indica persona, número y tiempo." },
        { t: "-a en «niña»", c: "Morfema flexivo", e: "Indica género." },
        { t: "-ero en «librero»", c: "Morfema derivativo", e: "Forma una palabra nueva." },
        { t: "des- en «deshacer»", c: "Morfema derivativo", e: "Prefijo que forma una palabra nueva." },
        { t: "re- en «reutilizable»", c: "Morfema derivativo", e: "Prefijo de repetición." }
      ] },
    { id: "u5-fonador", tipo: "clasificar", titulo: "Viaje del aire", icono: "🌬️",
      desc: "¿Sonoro o sordo? ¿Oral o nasal? Pon la mano en tu garganta y comprueba.",
      categorias: ["Sordo", "Sonoro oral", "Sonoro nasal"],
      items: [
        { t: "/p/", c: "Sordo", e: "Las cuerdas vocales no vibran." },
        { t: "/t/", c: "Sordo", e: "No vibran las cuerdas vocales." },
        { t: "/k/", c: "Sordo", e: "Oclusiva sorda." },
        { t: "/f/", c: "Sordo", e: "Labiodental sorda." },
        { t: "/s/", c: "Sordo", e: "Alveolar sorda." },
        { t: "/b/", c: "Sonoro oral", e: "Vibran las cuerdas; el velo sube y el aire sale por la boca." },
        { t: "/d/", c: "Sonoro oral", e: "Sonora y oral." },
        { t: "/l/", c: "Sonoro oral", e: "Sonora y oral." },
        { t: "/a/", c: "Sonoro oral", e: "Todas las vocales son sonoras." },
        { t: "/m/", c: "Sonoro nasal", e: "El velo del paladar baja y el aire sale por la nariz." },
        { t: "/n/", c: "Sonoro nasal", e: "Nasal alveolar." },
        { t: "/ñ/", c: "Sonoro nasal", e: "Nasal palatal." }
      ] },
    { id: "u5-punto", tipo: "clasificar", titulo: "Mapa de la boca", icono: "👄",
      desc: "¿Dónde se articula cada fonema?",
      categorias: ["Bilabial", "Labiodental", "Dental", "Alveolar", "Palatal"],
      items: [
        { t: "/p/", c: "Bilabial", e: "Se cierran los labios." },
        { t: "/m/", c: "Bilabial", e: "Labios cerrados, aire por la nariz." },
        { t: "/f/", c: "Labiodental", e: "Labio inferior contra dientes superiores." },
        { t: "/t/", c: "Dental", e: "La lengua toca los dientes." },
        { t: "/d/", c: "Dental", e: "La lengua toca los dientes." },
        { t: "/s/", c: "Alveolar", e: "Protuberancia detrás de los dientes superiores." },
        { t: "/l/", c: "Alveolar", e: "Alvéolos." },
        { t: "/rr/", c: "Alveolar", e: "Alvéolos." },
        { t: "/ch/", c: "Palatal", e: "Paladar duro." },
        { t: "/ñ/", c: "Palatal", e: "Paladar duro." }
      ] },
    { id: "u5-supra", tipo: "clasificar", titulo: "La música del habla", icono: "🎶",
      desc: "¿Qué rasgo suprasegmental está en juego?",
      categorias: ["Altura", "Intensidad", "Cantidad", "Timbre"],
      items: [
        { t: "«Vienes.» / «¿Vienes?»", c: "Altura", e: "La entonación distingue tipos de enunciado." },
        { t: "«¡Vienes!» como exclamación.", c: "Altura", e: "Cambio de entonación." },
        { t: "canto / cantó", c: "Intensidad", e: "El acento distingue palabras: valor fonológico." },
        { t: "público / publico / publicó", c: "Intensidad", e: "La sílaba tónica cambia la palabra." },
        { t: "«Hola» / «Hoooola»", c: "Cantidad", e: "La duración aporta expresividad, pero no distingue palabras en español." },
        { t: "Reconocer la voz de tu abuela por teléfono.", c: "Timbre", e: "El timbre permite reconocer voces." },
        { t: "«Mamá» dicho por un niño y por una persona ronca.", c: "Timbre", e: "Igual altura, intensidad y duración, distinta cualidad." }
      ] },
    { id: "u5-sint", tipo: "clasificar", titulo: "Constructor de sintagmas", icono: "🏗️",
      desc: "Identifica el tipo de sintagma por su núcleo.",
      categorias: ["SN", "SV", "SAdj", "SAdv", "SPrep"],
      items: [
        { t: "Los estudiantes de literatura", c: "SN", e: "Núcleo: estudiantes (sustantivo)." },
        { t: "La profesora de lenguaje", c: "SN", e: "Núcleo: profesora." },
        { t: "leen muy rápido en la biblioteca", c: "SV", e: "Núcleo: leen (verbo); funciona como predicado." },
        { t: "revisó cuidadosamente los trabajos del curso", c: "SV", e: "Núcleo: revisó." },
        { t: "muy largas (en «novelas muy largas»)", c: "SAdj", e: "Núcleo: largas; modifica a un sustantivo." },
        { t: "muy rápido", c: "SAdv", e: "Núcleo: rápido; «muy» intensifica a otro adverbio." },
        { t: "cuidadosamente", c: "SAdv", e: "Núcleo: adverbio que modifica al verbo." },
        { t: "en la biblioteca", c: "SPrep", e: "Preposición + término." },
        { t: "del curso", c: "SPrep", e: "Complementa a «trabajos»." }
      ] },
    { id: "u5-vf", tipo: "vf", titulo: "Verdadero o falso", icono: "✒️",
      desc: "Decide y lee la explicación.",
      items: [
        { t: "El aparato fonador es un conjunto de órganos exclusivos del habla.", v: false, e: "Son órganos de la respiración y la alimentación que también usamos para hablar." },
        { t: "En el español de Chile funcionan 22 fonemas por el seseo y el yeísmo.", v: true, e: "El español general tiene 24." },
        { t: "La cantidad distingue palabras en español.", v: false, e: "Solo aporta expresividad; la intensidad sí distingue palabras." },
        { t: "«Casa» y «gasa» forman un par mínimo.", v: true, e: "Se diferencian en un solo fonema." },
        { t: "La doble articulación fue descrita por André Martinet.", v: true, e: "Monemas (1.ª) y fonemas (2.ª)." },
        { t: "Un texto y un discurso son exactamente lo mismo.", v: false, e: "El discurso es el texto en acción dentro de una situación real." },
        { t: "El sintagma adjetival siempre modifica al sujeto.", v: false, e: "Modifica a un sustantivo, que puede estar en cualquier parte de la oración." }
      ] },
    { id: "u5-des", tipo: "desarrollo", titulo: "Escritorio del ensayista", icono: "🖋️",
      desc: "Preguntas de desarrollo (D) de la unidad 5." }
  ],

  6: [
    { id: "u6-quiz", tipo: "quiz", titulo: "Desafío del cuadernillo", icono: "📜",
      desc: "Las preguntas de alternativas de la unidad 6." },
    { id: "u6-var", tipo: "clasificar", titulo: "Atlas de la variación", icono: "🗺️",
      desc: "¿De qué depende cada diferencia?",
      categorias: ["Diatópica", "Diastrática", "Diafásica", "Diacrónica"],
      items: [
        { t: "En Chile «palta»; en España «aguacate».", c: "Diatópica", e: "Depende del lugar: dialectos." },
        { t: "«Guagua»: «bebé» en Chile, «autobús» en Cuba o Canarias.", c: "Diatópica", e: "Variación geográfica." },
        { t: "Los jóvenes dicen «funar» y «stalkear»; sus abuelos, no.", c: "Diastrática", e: "Depende del grupo social (edad): sociolectos." },
        { t: "Diferencias de vocabulario según el nivel educativo.", c: "Diastrática", e: "Grupo social." },
        { t: "«¿Me podría prestar su lápiz?» en una entrevista / «Pásame el lápiz» entre amigos.", c: "Diafásica", e: "Depende de la situación: registros." },
        { t: "Hablar distinto en una entrevista de trabajo que en un asado con amigos.", c: "Diafásica", e: "Registro formal e informal." },
        { t: "«Vuestra merced» evolucionó a «usted».", c: "Diacrónica", e: "Depende del tiempo: estados de lengua." }
      ] },
    { id: "u6-prop", tipo: "clasificar", titulo: "Las tres llaves de Verschueren", icono: "🗝️",
      desc: "Variabilidad, negociabilidad o adaptabilidad.",
      categorias: ["Variabilidad", "Negociabilidad", "Adaptabilidad"],
      items: [
        { t: "Para saludar existen «Buenos días», «Hola», «Wena», «¿Cómo estái?».", c: "Variabilidad", e: "Hay un abanico de opciones." },
        { t: "Hay muchas formas de pedir que cierren la ventana.", c: "Variabilidad", e: "Sin variabilidad no habría elección." },
        { t: "Empiezas tratando de «usted» a la profesora y, cuando ella te tutea, pasas a «tú».", c: "Negociabilidad", e: "Las elecciones se negocian con el interlocutor." },
        { t: "Las elecciones no son mecánicas ni fijas: se hacen con estrategias flexibles.", c: "Negociabilidad", e: "Definición de negociabilidad." },
        { t: "Explicas lo mismo con términos técnicos en una prueba y con palabras simples a tu hermano menor.", c: "Adaptabilidad", e: "Elecciones que satisfacen necesidades comunicativas en un contexto." },
        { t: "La propiedad que ordena a las otras dos.", c: "Adaptabilidad", e: "La adaptabilidad organiza variabilidad y negociabilidad." }
      ] },
    { id: "u6-dim", tipo: "clasificar", titulo: "Cuatro lentes para mirar el uso", icono: "👓",
      desc: "¿Qué dimensión de análisis corresponde?",
      categorias: ["Correlatos contextuales", "Objetos estructurales", "Dinámica", "Saliencia"],
      items: [
        { t: "La relación de poder entre un estudiante y la directora.", c: "Correlatos contextuales", e: "Mundo social con el que se adaptan las elecciones." },
        { t: "El lugar y el momento de la conversación.", c: "Correlatos contextuales", e: "Mundo físico." },
        { t: "Elegir entre «tú» y «usted».", c: "Objetos estructurales", e: "Nivel de la lengua donde recae la elección." },
        { t: "Elegir un correo formal o un audio de WhatsApp (género discursivo).", c: "Objetos estructurales", e: "El género discursivo es un objeto estructural." },
        { t: "Cómo el sentido se construye y cambia paso a paso en la conversación.", c: "Dinámica", e: "Dinámica de la adaptabilidad." },
        { t: "No pensar qué preposición usar.", c: "Saliencia", e: "Elección automática: baja conciencia." },
        { t: "Elegir con cuidado cada palabra en una entrevista de trabajo.", c: "Saliencia", e: "Elección deliberada: alta conciencia." }
      ] },
    { id: "u6-macro", tipo: "clasificar", titulo: "Zoom: macro o micro", icono: "🔭",
      desc: "¿En qué nivel ocurre la elección?",
      categorias: ["Macro", "Micro"],
      items: [
        { t: "Hablar en mapudungun o en español en una ceremonia.", c: "Macro", e: "Elegir la lengua." },
        { t: "Usar registro formal o informal.", c: "Macro", e: "Elegir el registro." },
        { t: "Elegir la palabra «auto» o «carro».", c: "Micro", e: "Elección de palabra." },
        { t: "Decir una frase con entonación de pregunta.", c: "Micro", e: "Elección de entonación." },
        { t: "Pronunciar o aspirar la /s/ final.", c: "Micro", e: "Elección de pronunciación." }
      ] },
    { id: "u6-vf", tipo: "vf", titulo: "Verdadero o falso", icono: "✒️",
      desc: "Decide y lee la explicación.",
      items: [
        { t: "Para Verschueren, la pragmática es un «cajón de sastre» para lo que no cabe en la gramática.", v: false, e: "Es una perspectiva que atraviesa todos los niveles de la lengua." },
        { t: "Un estudiante que dice «vamoh» habla sin reglas.", v: false, e: "Es una variedad legítima y ordenada; la escuela amplía su repertorio." },
        { t: "La saliencia es el grado de conciencia con que elegimos.", v: true, e: "Va de lo automático a lo deliberado." },
        { t: "Usar la lengua es elegir de forma continua, al hablar y al interpretar.", v: true, e: "Idea central de Verschueren." },
        { t: "La tipología de variación diatópica, diastrática y diafásica sigue a Eugenio Coseriu.", v: true, e: "El cuadernillo agrega la diacrónica." }
      ] },
    { id: "u6-des", tipo: "desarrollo", titulo: "Escritorio del ensayista", icono: "🖋️",
      desc: "Preguntas de desarrollo (D) de la unidad 6." }
  ],

  7: [
    { id: "u7-quiz", tipo: "quiz", titulo: "Desafío del cuadernillo", icono: "📜",
      desc: "Las preguntas de alternativas de la unidad 7." },
    { id: "u7-enf", tipo: "clasificar", titulo: "Constelación de enfoques", icono: "✨",
      desc: "¿Qué enfoque actual explica mejor cada cosa?",
      categorias: ["Minimalismo", "Cognitiva", "Pragmática y ACD", "Sociolingüística", "Computacional"],
      items: [
        { t: "La recursividad y lo común a todas las lenguas.", c: "Minimalismo", e: "Chomsky, operación Ensamble." },
        { t: "La metáfora y la adquisición basada en el uso.", c: "Cognitiva", e: "Lakoff, Langacker, Goldberg, Tomasello." },
        { t: "Lakoff y Langacker.", c: "Cognitiva", e: "Representantes de la lingüística cognitiva." },
        { t: "El discurso político y mediático.", c: "Pragmática y ACD", e: "Verschueren, van Dijk, Fairclough, Wodak." },
        { t: "«Se me cayó el vaso» sirve para atenuar la culpa.", c: "Pragmática y ACD", e: "El lenguaje como acción social situada." },
        { t: "La diversidad dialectal y la inclusión en la escuela.", c: "Sociolingüística", e: "Labov, Eckert, Gumperz." },
        { t: "William Labov.", c: "Sociolingüística", e: "Sociolingüística variacionista." },
        { t: "La traducción automática y el reconocimiento de voz.", c: "Computacional", e: "Estadística y aprendizaje automático." }
      ] },
    { id: "u7-rasgos", tipo: "clasificar", titulo: "Rasgos del siglo XXI", icono: "🌐",
      desc: "¿Qué rasgo de la lingüística actual se describe?",
      categorias: ["Interdisciplina", "Giro empírico", "Variación y uso real", "Biología y sociedad"],
      items: [
        { t: "Diálogo con la neurociencia, la informática y la educación.", c: "Interdisciplina", e: "La lingüística conversa con otras ciencias." },
        { t: "Usar grandes corpus, grabaciones multimodales y experimentos.", c: "Giro empírico", e: "Además de la intuición del investigador." },
        { t: "Estudiar bilingüismo, comunicación digital y lenguas de señas.", c: "Variación y uso real", e: "No solo la lengua estándar escrita." },
        { t: "El lenguaje es capacidad del cerebro y práctica social a la vez.", c: "Biología y sociedad", e: "Convergencia entre biología y sociedad." }
      ] },
    { id: "u7-vf", tipo: "vf", titulo: "Verdadero o falso", icono: "✒️",
      desc: "Decide y lee la explicación.",
      items: [
        { t: "Hoy domina una sola escuela lingüística.", v: false, e: "Vivimos una etapa de pluralismo teórico." },
        { t: "Cerca del 40 % de las 7.000 lenguas del mundo está en peligro.", v: true, e: "Por ejemplo, el kawésqar y el yagán en Magallanes." },
        { t: "Los modelos de IA generan textos con intención comunicativa propia.", v: false, e: "Predicen patrones estadísticos, sin experiencia corporal ni intención propia." },
        { t: "Los enfoques actuales se complementan.", v: true, e: "Cada uno explica una dimensión distinta del mismo hecho." }
      ] },
    { id: "u7-des", tipo: "desarrollo", titulo: "Escritorio del ensayista", icono: "🖋️",
      desc: "Preguntas de desarrollo (D) de la unidad 7." }
  ]
};
