// =====================================================================
//  CONTENIDOS POR UNIDAD
//  Fuente: Cuadernillo de Lingüística General 2026 (Pedagogía en
//  Castellano, Universidad de Magallanes). Puedes editar los textos aquí.
// =====================================================================

window.UNIDADES = [
  // -------------------------------------------------------------- U1
  {
    id: 1,
    titulo: "La lingüística como ciencia",
    pregunta: "¿Qué estudia la lingüística y cómo lo estudia?",
    autor: "Método científico aplicado al lenguaje",
    icono: "🔭",
    color: "#c9b8e8",
    lugar: "El Observatorio",
    intro: "La lingüística es la ciencia que estudia de manera <b>sistemática, rigurosa y empírica</b> el lenguaje humano y las lenguas naturales (el español, el mapudungun, el kawésqar, el inglés, la lengua de señas chilena). No le interesa decidir qué forma es «correcta», sino <b>describir y explicar</b> cómo funcionan realmente las lenguas.",
    secciones: [
      {
        t: "1.1 Lenguaje, lengua e idioma",
        html: `<p>Tres palabras que en la vida diaria usamos como sinónimos tienen en lingüística sentidos distintos.</p>
<table><thead><tr><th>Término</th><th>Definición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Lenguaje</b></td><td>Facultad cognitiva, universal y exclusiva del ser humano que le permite adquirir, comprender y producir una lengua natural.</td><td>Todo niño sano, nazca en Punta Arenas o en Tokio, desarrolla una lengua sin que se la enseñen formalmente.</td></tr>
<tr><td><b>Lengua</b></td><td>Sistema concreto de signos y reglas compartido por una comunidad de hablantes.</td><td>El español, el mapudungun, el inglés.</td></tr>
<tr><td><b>Idioma</b></td><td>Lengua considerada en su dimensión política o nacional, como lengua propia de un pueblo o de un Estado.</td><td>«El idioma oficial de Chile es el español».</td></tr>
</tbody></table>
<p>Al principio, la lingüística se definió como «ciencia del lenguaje en todos sus aspectos». Esa definición resultó demasiado amplia, porque el lenguaje toca a la vez la física, la fisiología, la psicología y la sociedad. Por eso cada gran teoría ha delimitado un objeto más preciso (Saussure, Chomsky).</p>`
      },
      {
        t: "1.2 Breve historia: del arte de las palabras a la ciencia",
        html: `<p>Antes del siglo XIX el lenguaje se estudiaba, pero la lingüística todavía no era una ciencia: <b>no tenía un objeto propio ni un método explícito</b>.</p>
<table><thead><tr><th>Época</th><th>Aporte principal</th></tr></thead><tbody>
<tr><td>India, siglos VI-IV a. C.</td><td><b>Pāṇini</b> describe el sánscrito con gran precisión (sonidos, raíces, afijos, orden de palabras). Es el primer gramático conocido.</td></tr>
<tr><td>Grecia</td><td>Se estudia la lengua desde la filosofía. <b>Platón</b> (<i>Crátilo</i>) discute si los nombres son naturales o convencionales y distingue nombre y verbo. <b>Aristóteles</b> reflexiona sobre el signo. <b>Dionisio de Tracia</b> propone ocho partes de la oración. Se habla del «arte de las palabras».</td></tr>
<tr><td>Roma y Edad Media</td><td>Se adapta la gramática griega al latín; estudio gramatical y etimológico.</td></tr>
<tr><td>Renacimiento</td><td><b>Antonio de Nebrija</b> publica la <i>Gramática de la lengua castellana</i> (1492), la primera de una lengua vulgar europea.</td></tr>
<tr><td>Siglos XVII-XVIII</td><td>Gramáticas de enfoque lógico (<b>Port-Royal</b>, 1660). El lenguaje se entiende como creación humana.</td></tr>
<tr><td>Siglo XIX</td><td>Lingüística <b>histórico-comparada</b>. William Jones (1786) nota el parentesco del sánscrito con el griego y el latín; Bopp y Grimm formulan correspondencias regulares (latín <i>pater</i>, inglés <i>father</i>). Predomina el estudio <b>diacrónico</b>. Los <b>neogramáticos</b>: los cambios fonéticos siguen leyes sin excepciones.</td></tr>
</tbody></table>
<p>A fines del XIX la lingüística estudiaba la historia de las palabras, pero no el funcionamiento de la lengua en sí misma. Esa falta de objeto propio la resuelve <b>Saussure</b>.</p>
<h4>Tres etapas de desarrollo teórico desde el siglo XX</h4>
<table><thead><tr><th>Etapa</th><th>Período</th><th>Enfoque</th><th>Qué es la lengua</th></tr></thead><tbody>
<tr><td>1.ª Teoría estructural</td><td>1909-1947</td><td>Principalmente <b>descriptivo</b></td><td>Un sistema de signos (Saussure, Praga, estructuralismo norteamericano).</td></tr>
<tr><td>2.ª Teoría generativa transformacional</td><td>1950-1983</td><td>Principalmente <b>explicativo</b></td><td>Un conocimiento recursivo humano que permite producir y entender oraciones bien formadas (Chomsky).</td></tr>
<tr><td>3.ª Teorías de los recursos y del uso</td><td>1984-hoy</td><td>Distingue los <b>recursos</b> y el <b>uso</b> de esos recursos</td><td>Un sistema de conocimientos que se usa en contexto (semántica, pragmática, análisis del discurso).</td></tr>
</tbody></table>
<p>Entre la primera y la segunda etapa se ubica <b>Roman Jakobson</b>, que vincula el estructuralismo con el estudio de la comunicación.</p>`
      },
      {
        t: "1.3 ¿Por qué la lingüística es una ciencia?",
        html: `<p>Cumple los <b>cuatro componentes</b> de una ciencia: finalidad, objeto de estudio, método y producto.</p>
<ul>
<li><b>Finalidad:</b> conocer de manera rigurosa el lenguaje, las lenguas y los idiomas.</li>
<li><b>Objeto de estudio:</b> fenómenos que existen en la realidad con independencia del investigador (sonidos, escritura, gramática, significado, uso).</li>
<li><b>Método:</b> conjunto de pasos para obtener un conocimiento riguroso.
  <ol>
  <li><b>Observación:</b> constatar hechos <i>sin intervenir</i>. Produce enunciados constatativos. 1.ª constatación: en todas las comunidades humanas las personas influyen en otras mediante sonidos producidos por la boca. 2.ª constatación: si se sustituye un sonido por otro en el mismo punto de la cadena, cambia el significado: «Trae una <b>l</b>ata» / «Trae una <b>r</b>ata».</li>
  <li><b>Descripción</b>, con dos submétodos: <b>análisis</b> (dividir el objeto en segmentos menores) y <b>clasificación</b> (agrupar las partes en clases según sus propiedades; el nombre de la clase es su <i>género próximo</i>: /p/, /t/, /k/ = «consonantes oclusivas sordas»).</li>
  <li><b>Experimentación:</b> manipular deliberadamente un fenómeno en una situación controlada. Se modifica una <b>variable independiente</b> y se observan efectos en una <b>variable dependiente</b>.</li>
  </ol></li>
<li><b>Producto:</b> enunciados sobre el objeto, de dos tipos:</li>
</ul>
<table><thead><tr><th>Tipo</th><th>Definición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Dato</b></td><td>Afirmación válida para uno o varios hechos <b>particulares</b>.</td><td>«En la entrevista 12, el hablante aspiró la /s/ final en 18 de 25 casos».</td></tr>
<tr><td><b>Ley o principio</b></td><td>Vínculo entre fenómenos que es <b>general</b> (vale para toda la clase), <b>constante</b> (no depende del azar) y <b>verdadero de forma provisoria</b>.</td><td>«En el español de Chile, la /s/ final se aspira o se pierde con más frecuencia en el habla informal que en la formal».</td></tr>
</tbody></table>
<p><b>Teoría:</b> conjunto de enunciados que pretende describir o explicar un objeto. Combina leyes comprobadas con <b>hipótesis</b> del tipo «si p, entonces q». Por eso toda teoría tiene un ámbito conocido y otro <b>por conocer</b>, que orienta la búsqueda de nuevos datos.</p>
<div class="nota"><b>Ejemplo completo del método.</b> Objeto: la aspiración o pérdida de la /s/ final en jóvenes de Punta Arenas (<i>vamo</i>, <i>vamoh</i>). Observación: grabar a jóvenes en distintas situaciones. Descripción: segmentar, contar las /s/ finales y clasificarlas en plena, aspirada o perdida. Experimentación: comparar a los mismos hablantes en charla relajada y exposición formal (VI: situación; VD: % de aspiración). Producto: datos y una ley general. Teoría: «La variación fonética no es degeneración ni descuido, sino un comportamiento gobernado por reglas».</div>
<div class="ojo"><b>Ojo.</b> Que la lingüística sea descriptiva no significa que la norma no importe: la norma culta es una variedad más del español, con prestigio social, que la escuela debe enseñar sin estigmatizar las otras.</div>`
      },
      {
        t: "1.4 Ramas de la lingüística",
        html: `<table><thead><tr><th>Rama</th><th>Qué estudia / unidad</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Fonética</b></td><td>Los sonidos del habla en su dimensión física (producción, transmisión, percepción). Unidad: <b>fono</b>, entre corchetes [ ].</td><td>[b] de «beso» con cierre total de labios; [β] de «lobo», sin cierre completo.</td></tr>
<tr><td><b>Fonología</b></td><td>La organización de los sonidos en el sistema para <b>distinguir significados</b>. Unidad: <b>fonema</b>, entre barras / /.</td><td>/p/ y /b/ distinguen «pasa» de «basa».</td></tr>
<tr><td><b>Morfología</b></td><td>Estructura interna de las palabras: flexión y formación (derivación, composición). Unidad mínima con significado: <b>morfema</b>.</td><td>des-orden-ad-o-s.</td></tr>
<tr><td><b>Sintaxis</b></td><td>Combinación y jerarquía de palabras en sintagmas y oraciones; concordancia.</td><td>*«Los estudiantes leyó la novela» rompe la concordancia.</td></tr>
<tr><td><b>Semántica</b></td><td>Significado: sinonimia, antonimia, polisemia, hiperonimia. Unidad mínima: <b>sema</b>.</td><td>«Flor» es hiperónimo de «rosa»; «banco» es polisémico.</td></tr>
<tr><td><b>Pragmática</b></td><td>El lenguaje en uso: contexto, intención, conocimiento compartido.</td><td>En la mesa, «¿Tienes sal?» es una petición.</td></tr>
<tr><td><b>Lexicología / lexicografía</b></td><td>Lexicología: el vocabulario (origen, estructura, evolución). Lexicografía: teoría y técnica de hacer diccionarios.</td><td>Cómo entró «chatear» al español / redactar su entrada.</td></tr>
</tbody></table>
<p>El <b>asterisco (*)</b> marca una construcción agramatical. Disciplinas vecinas: psicolingüística, neurolingüística (Broca, Wernicke, afasias), sociolingüística, lingüística computacional y análisis crítico del discurso.</p>
<p><b>Lingüística general</b>: formula principios teóricos. <b>Lingüística aplicada</b>: usa ese conocimiento para problemas prácticos (enseñanza de lenguas, traducción, planificación lingüística, fonoaudiología).</p>`
      }
    ],
    sintesis: [
      "Lenguaje: facultad humana universal. Lengua: sistema concreto de una comunidad. Idioma: lengua en su dimensión política o nacional.",
      "La lingüística es ciencia desde Saussure (1916), porque tiene objeto propio y método.",
      "Método: observación, descripción (análisis y clasificación) y experimentación.",
      "Producto: datos (particulares) y leyes o principios (generales, constantes, verdaderos de forma provisoria).",
      "Teoría: leyes más hipótesis; siempre tiene un ámbito por conocer.",
      "Ramas nucleares: fonética, fonología, morfología, sintaxis, semántica, pragmática, lexicología y lexicografía."
    ]
  },

  // -------------------------------------------------------------- U2
  {
    id: 2,
    titulo: "Teoría estructural: Ferdinand de Saussure",
    pregunta: "¿Cómo está organizada la lengua como sistema?",
    autor: "Ferdinand de Saussure (1916)",
    icono: "♟️",
    color: "#f3c4cf",
    lugar: "El Tablero de Ginebra",
    intro: "El estructuralismo nace con el <i>Curso de lingüística general</i> (1916). Saussure (1857-1913) <b>no escribió el libro</b>: lo editaron tras su muerte <b>Charles Bally y Albert Sechehaye</b>, a partir de apuntes de estudiantes de sus cursos en Ginebra (1907-1911). Con esta obra la lingüística obtiene, por primera vez, un <b>objeto de estudio propio</b>.",
    secciones: [
      {
        t: "2.1 Contexto y escuelas estructuralistas",
        html: `<p>Los estructuralistas se rebelaron contra una lingüística que solo estudiaba la historia de las palabras (como entender un reloj averiguando de dónde vino cada engranaje, en vez de ver cómo interactúan hoy). Motivaciones: (1) dar rigor científico; (2) definir un objeto autónomo, separando <b>lengua</b> (social, sistemática) y <b>habla</b> (individual); (3) pasar de las <b>sustancias a las relaciones</b>: cada elemento vale por cómo se diferencia de los demás.</p>
<table><thead><tr><th>Escuela</th><th>Representantes</th><th>Aporte</th></tr></thead><tbody>
<tr><td>Escuela de Ginebra</td><td>Saussure, Bally, Sechehaye</td><td>Signo, lengua y habla, sincronía y diacronía, valor.</td></tr>
<tr><td>Círculo Lingüístico de Praga (1920-1930)</td><td>Trubetzkoy, Jakobson</td><td>Fundan la <b>fonología moderna</b>: el fonema como haz de rasgos distintivos.</td></tr>
<tr><td>Escuela de Copenhague</td><td>Louis Hjelmslev</td><td><b>Glosemática</b>: estructuralismo muy abstracto y formal.</td></tr>
<tr><td>Estructuralismo norteamericano</td><td>Bloomfield, Harris</td><td><b>Distribucionalismo</b>: describir lenguas indígenas americanas, muchas sin escritura y en riesgo.</td></tr>
</tbody></table>`
      },
      {
        t: "2.2 Lenguaje, lengua y habla",
        html: `<p>El lenguaje, en su conjunto, es <b>«multiforme y heteróclito»</b>: físico, fisiológico y psíquico; individual y social a la vez. Así no puede estudiarse científicamente. Saussure lo divide y elige una parte.</p>
<div class="nota"><b>Lenguaje = lengua + habla.</b> La lengua no es el habla, el habla no es la lengua, y ninguna de las dos por sí sola equivale al lenguaje.</div>
<table><thead><tr><th>Rasgo</th><th>Lengua (langue)</th><th>Habla (parole)</th></tr></thead><tbody>
<tr><td>Naturaleza</td><td><b>Social</b>: sistema de signos en la mente de toda la comunidad.</td><td><b>Individual</b>: uso concreto de cada persona en un momento dado.</td></tr>
<tr><td>Papel del hablante</td><td><b>Pasivo</b>: la recibe y no puede cambiarla solo.</td><td><b>Activo</b>: elige y combina signos.</td></tr>
<tr><td>Carácter</td><td>Homogénea, abstracta, psíquica.</td><td>Heterogénea, concreta (articulación, voz, acento, velocidad, estilo).</td></tr>
<tr><td>¿Se puede clasificar?</td><td>Sí: sistema ordenado.</td><td>No como tal: variable e irrepetible.</td></tr>
<tr><td>Lugar en la lingüística</td><td><b>Objeto principal</b>.</td><td>Objeto secundario.</td></tr>
<tr><td>Ejemplo</td><td>El sistema del español chileno que comparten sus hablantes.</td><td>Tu forma de saludar: «¡Hola! ¿Cómo estái?».</td></tr>
</tbody></table>
<p><b>Analogía de la sinfonía:</b> la partitura (lengua) existe con independencia de cada concierto (habla).</p>
<ul><li>La lengua es un <b>sistema de signos convencionales</b>: elementos con organización interna (red de relaciones).</li>
<li><b>La lengua no es la escritura</b>: la escritura es otro sistema que la representa.</li>
<li>Lengua y habla son <b>interdependientes</b>: la lengua hace comprensible el habla; el habla hace cambiar la lengua.</li></ul>
<div class="ojo"><b>Ojo.</b> La lengua de Saussure no es «el uso correcto» ni lo que dicta la RAE. Lo que una sociedad considera correcto se llama <b>norma</b> (Eugenio Coseriu la ubica entre el sistema y el habla).</div>`
      },
      {
        t: "2.3 La semiología",
        html: `<p>Saussure propone la <b>semiología</b>: «una ciencia que estudie la vida de los signos en el seno de la vida social». La lingüística es una parte de ella. Otros sistemas de signos: señales de tránsito, alfabeto de los sordomudos, ritos sociales. La lengua es el más importante.</p>`
      },
      {
        t: "2.4 El signo lingüístico",
        html: `<p>Saussure rechaza la lengua como <b>nomenclatura</b> (lista de nombres pegados a cosas). El signo une <b>un concepto y una imagen acústica</b>; ambas caras son <b>psíquicas</b>.</p>
<table><thead><tr><th>Cara</th><th>Término</th><th>Qué es</th><th>Ejemplo «árbol»</th></tr></thead><tbody>
<tr><td>Plano del contenido</td><td><b>Significado</b></td><td>El concepto o idea mental.</td><td>«planta de tronco leñoso con ramas»</td></tr>
<tr><td>Plano de la expresión</td><td><b>Significante</b></td><td>La <b>imagen acústica</b>: huella psíquica de la secuencia de sonidos, <i>no el sonido físico</i> (por eso nos «hablamos» mentalmente).</td><td>/árbol/</td></tr>
</tbody></table>
<p><b>Hoja de papel:</b> pensamiento = anverso, sonido = reverso; no se corta una cara sin cortar la otra. Si falta una, no hay signo:</p>
<ul><li>Solo significante: <b>pseudopalabra</b> («trelfo»).</li><li>Solo significado: pensamiento aún no expresado.</li></ul>
<p>Relación no uno a uno: <b>sinonimia</b> (un significado, varios significantes: auto, coche, carro) y <b>polisemia</b> (un significante, varios significados: banco).</p>`
      },
      {
        t: "2.5 Los principios del signo",
        html: `<h4>1.º Arbitrariedad</h4>
<p>El lazo significante-significado es <b>arbitrario = inmotivado</b>: no hay razón natural para que «hermana» se diga /ermána/. Prueba: <i>árbol, tree, arbre, aliwen</i>.</p>
<ul><li>Arbitrario <b>no</b> significa que el hablante elija libremente: el signo también es <b>convencional</b> (acuerdo implícito de la comunidad).</li>
<li><b>Onomatopeyas</b>: pocas y también convencionalizadas (guau / woof; quiquiriquí / cock-a-doodle-doo).</li>
<li><b>Arbitrariedad absoluta vs. motivación relativa</b>: <i>veinte</i> es inmotivado; <i>diecinueve</i> está relativamente motivado (evoca diez y nueve); igual <i>peral</i>, <i>vaquero</i>.</li></ul>
<h4>2.º Linealidad del significante</h4>
<p>Por ser auditivo, el significante se despliega <b>en el tiempo, uno tras otro</b>. No pronunciamos dos sonidos a la vez. /p/, /a/, /t/, /o/ en «pato»; si cambiamos el orden: «topa». La escritura reproduce la línea en el espacio.</p>
<div class="nota"><b>Reflexionemos.</b> ¿Un emoji es signo lingüístico saussureano? <b>No</b>: es un ícono (motivado), no es lineal ni tiene doble articulación. ¿Existe «funar» aunque no esté en el diccionario? <b>Sí</b>: el signo existe cuando una comunidad une significante y significado; la RAE registra después, no crea.</div>`
      },
      {
        t: "2.6 Inmutabilidad y mutabilidad",
        html: `<p><b>Inmutabilidad:</b> ni el individuo ni la masa pueden cambiar el signo a voluntad. Cuatro razones:</p>
<ol><li>El <b>carácter arbitrario</b> del signo (no hay argumentos para preferir otro).</li>
<li>La <b>multitud de signos</b> (innumerables, a diferencia de 20-40 letras).</li>
<li>El <b>carácter demasiado complejo</b> del sistema.</li>
<li>La <b>resistencia de la inercia colectiva</b>.</li></ol>
<p><b>Mutabilidad:</b> el tiempo produce un <b>desplazamiento de la relación entre significado y significante</b>. Latín <i>necāre</i> «matar» → francés <i>noyer</i>, español <i>anegar</i> «ahogar, inundar».</p>
<p>Ambas se explican por lo mismo: la lengua se transmite en el tiempo (se mantiene) y está en manos de toda la comunidad (nadie detiene su cambio).</p>`
      },
      {
        t: "2.7 Sincronía y diacronía",
        html: `<table><thead><tr><th></th><th>Sincrónica</th><th>Diacrónica</th></tr></thead><tbody>
<tr><td>Estudia</td><td>La lengua en un momento determinado, como sistema.</td><td>Los cambios a través del tiempo.</td></tr>
<tr><td>Eje</td><td>De las <b>simultaneidades</b>.</td><td>De las <b>sucesiones</b>.</td></tr>
<tr><td>Ejemplo</td><td>Cómo se usa hoy <i>cachai</i> y con qué compite.</td><td>Cómo <i>necāre</i> llegó a ser <i>anegar</i>.</td></tr>
</tbody></table>
<p><b>Partida de ajedrez:</b> para entender una posición no hace falta saber cómo se llegó a ella; cada jugada cambia una pieza pero modifica el valor de todo el sistema. <b>Prioridad de la sincronía.</b></p>`
      },
      {
        t: "2.8 Valor lingüístico y relaciones del sistema",
        html: `<p>La lengua es un <b>sistema de valores</b>: cada signo se define <b>por lo que no es</b>, por oposición a los demás. La lengua es «<b>una forma y no una sustancia</b>».</p>
<p>Ejemplo: <i>carnero</i> y <i>sheep</i> pueden tener la misma significación, pero no el mismo <b>valor</b>: el inglés tiene además <i>mutton</i> (carne preparada).</p>
<table><thead><tr><th>Relación</th><th>Definición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Sintagmática</b> (<i>in praesentia</i>)</td><td>Combinación de signos que aparecen juntos en la cadena hablada; se apoya en la linealidad.</td><td>«La profesora explica la teoría».</td></tr>
<tr><td><b>Asociativa</b> (<i>in absentia</i>), hoy paradigmática</td><td>Relación en la memoria entre un signo presente y otros ausentes (raíz, sufijo, sonido, sentido).</td><td><i>enseñanza</i> → enseñar; templanza; educación.</td></tr>
</tbody></table>`
      },
      {
        t: "2.9 Procesos perceptuales: la lengua como segundo sistema",
        html: `<p>Todos los organismos perciben diferencias (un elemento A está en lugar de B y se reacciona ante A como si fuera B). Los humanos compartimos ese primer sistema perceptual, pero tenemos un <b>segundo sistema: la lengua</b>, que permite nombrar la realidad. Cadena: lengua → sistema → signo lingüístico → significado y significante.</p>`
      }
    ],
    sintesis: [
      "Lenguaje = lengua + habla. La lingüística estudia la lengua: sistema social, psíquico, homogéneo.",
      "Habla: uso individual, concreto y variable de la lengua; produce el cambio lingüístico.",
      "Signo: unión psíquica e inseparable de significado (concepto) y significante (imagen acústica).",
      "Arbitrariedad: lazo inmotivado, aunque convencional. Linealidad: el significante se despliega en el tiempo.",
      "Inmutabilidad (el individuo no cambia el signo) y mutabilidad (el tiempo desplaza la relación).",
      "Sincronía (un momento) y diacronía (a través del tiempo); prioridad de la sincronía.",
      "Valor: cada signo vale por oposición. Relaciones sintagmáticas (in praesentia) y asociativas (in absentia)."
    ]
  },

  // -------------------------------------------------------------- U3
  {
    id: 3,
    titulo: "Teoría generativa: Noam Chomsky",
    pregunta: "¿Qué sabe un hablante y cómo lo adquiere?",
    autor: "Noam Chomsky (1957, 1986)",
    icono: "🧠",
    color: "#bfe0d0",
    lugar: "El Jardín de la Mente",
    intro: "Si Saussure situó la lengua en la <b>sociedad</b>, Chomsky (n. 1928) la sitúa en la <b>mente</b>. Con <i>Estructuras sintácticas</i> (1957) inicia la gramática generativa transformacional y en <i>El conocimiento del lenguaje</i> (1986) presenta el lenguaje como una <b>facultad mental innata</b>. Su enfoque es <b>explicativo</b>: hay que explicar por qué las lenguas son como son y cómo las aprendemos.",
    secciones: [
      {
        t: "3.1 Las preguntas fundamentales",
        html: `<ol><li>¿Qué constituye el conocimiento del lenguaje? (qué sabe un hablante)</li>
<li>¿Cómo se adquiere ese conocimiento? (cómo lo aprende un niño)</li>
<li>¿Cómo se usa ese conocimiento? (cómo producimos y comprendemos)</li></ol>
<p>Más una cuarta, para la neurociencia: ¿qué mecanismos del cerebro lo sostienen?</p>`
      },
      {
        t: "3.2 Competencia y actuación",
        html: `<table><thead><tr><th>Concepto</th><th>Definición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Competencia</b></td><td>Conocimiento <b>interno e inconsciente</b> que un hablante tiene de su lengua.</td><td>Sabes que «Los estudiantes leyó» es incorrecto sin haber estudiado gramática.</td></tr>
<tr><td><b>Actuación</b></td><td>Uso real de ese conocimiento en situaciones concretas, afectado por memoria, cansancio o nervios.</td><td>Por nervios dejas una oración incompleta en una disertación, aunque sabes terminarla.</td></tr>
</tbody></table>
<div class="ojo"><b>Ojo.</b> Se parecen a lengua y habla, pero no son lo mismo: la lengua de Saussure es un <b>sistema social</b>; la competencia es un <b>conocimiento mental de cada hablante</b>.</div>`
      },
      {
        t: "3.3 El problema de Platón y la pobreza del estímulo",
        html: `<p><b>Problema de Platón:</b> ¿cómo sabemos tanto a partir de una experiencia tan limitada? El niño oye frases incompletas, con errores, y nadie le explica reglas; aun así domina un sistema complejo. <b>Pobreza del estímulo:</b> los datos no alcanzan para aprender solo por imitación → debe existir una <b>base innata</b>.</p>
<p><b>Dependencia de la estructura:</b> para preguntar <i>The man who is tall is happy</i>, los niños mueven el verbo de la oración principal (<i>Is the man who is tall happy?</i>) y nunca el primer verbo (<i>*Is the man who tall is happy?</i>). Siguen la <b>estructura jerárquica</b>, no el orden lineal.</p>
<p><b>Problema de Descartes:</b> el <b>aspecto creativo</b> del uso del lenguaje: producimos y entendemos oraciones nunca oídas. Es posible porque la gramática es <b>recursiva</b>: con reglas finitas genera infinitas oraciones (<i>Dijo que Ana cree que Pedro sabe que…</i>).</p>`
      },
      {
        t: "3.4 Lengua-I y lengua-E",
        html: `<table><thead><tr><th></th><th>Lengua-I (interna)</th><th>Lengua-E (externa)</th></tr></thead><tbody>
<tr><td>Definición</td><td>Sistema de conocimiento en la mente/cerebro de un hablante: <b>interna, individual e intensional</b> (se define por sus reglas).</td><td>Conjunto de enunciados de una comunidad, o la lengua como hecho social o político («el idioma español»).</td></tr>
<tr><td>Estatus</td><td><b>Verdadero objeto de estudio</b>: existe en el mundo natural.</td><td>Noción derivada, sin existencia biológica propia.</td></tr>
</tbody></table>`
      },
      {
        t: "3.5 Gramática Universal: principios y parámetros",
        html: `<p>La <b>GU</b> es la teoría del <b>estado inicial</b> de la facultad del lenguaje. Con la experiencia, madura hasta el <b>estado estable</b> (la lengua-I adulta).</p>
<ul><li><b>Principios:</b> propiedades invariables de todas las lenguas (estructura jerárquica con núcleo; reglas dependientes de la estructura).</li>
<li><b>Parámetros:</b> opciones que el niño fija según la lengua que oye:
<ul><li><b>Sujeto nulo:</b> español «Llueve», «Comemos a las dos»; inglés «It rains», «We eat at two».</li>
<li><b>Posición del núcleo:</b> español núcleo antes del complemento («en la casa», «leer novelas»); japonés después («ie ni»: casa en).</li></ul></li></ul>`
      },
      {
        t: "3.6 Del modelo clásico al minimalismo",
        html: `<p>Desde 1995, el <b>Programa Minimalista</b> reduce la facultad a operaciones mínimas. La principal es <b>Ensamble (Merge)</b>: tomar dos elementos y formar uno nuevo («la» + «casa» = [la casa]), de forma repetida. Esta operación recursiva explicaría la capacidad infinita del lenguaje.</p>`
      }
    ],
    sintesis: [
      "El lenguaje es una facultad mental innata, propia de la especie humana.",
      "Competencia: conocimiento interno; actuación: uso concreto de ese conocimiento.",
      "Problema de Platón y pobreza del estímulo: sabemos mucho con poca experiencia; la imitación no basta.",
      "Problema de Descartes: uso creativo; la gramática es recursiva.",
      "Lengua-I: sistema mental, objeto real de la lingüística. Lengua-E: enunciados o hecho social.",
      "Gramática Universal: principios comunes y parámetros que se fijan con la experiencia."
    ]
  },

  // -------------------------------------------------------------- U4
  {
    id: 4,
    titulo: "El modelo de la comunicación de Roman Jakobson",
    pregunta: "¿Qué elementos y funciones intervienen al comunicarnos?",
    autor: "Roman Jakobson (1960)",
    icono: "✉️",
    color: "#f8d9b5",
    lugar: "La Oficina de Correos",
    intro: "Roman Jakobson (1896-1982), miembro del <b>Círculo de Praga</b>, propuso en <b>1960</b> un modelo que explica qué elementos intervienen en todo acto de comunicación verbal y qué <b>función</b> cumple el lenguaje según el elemento en que se centra el mensaje. Es la base del Taller 2.",
    secciones: [
      {
        t: "4.1 Elementos de la comunicación",
        html: `<table><thead><tr><th>Elemento</th><th>Definición</th><th>Ejemplo: profesora avisa por WhatsApp</th></tr></thead><tbody>
<tr><td><b>Emisor</b></td><td>Quien produce y envía el mensaje.</td><td>La profesora.</td></tr>
<tr><td><b>Receptor</b></td><td>Quien recibe e interpreta el mensaje.</td><td>Los estudiantes.</td></tr>
<tr><td><b>Mensaje</b></td><td>El contenido transmitido, con su forma concreta.</td><td>«La prueba se cambia al martes.»</td></tr>
<tr><td><b>Canal</b></td><td>Medio físico o técnico por el que circula.</td><td>WhatsApp (escrito, digital).</td></tr>
<tr><td><b>Código</b></td><td>Sistema de signos compartido por emisor y receptor.</td><td>La lengua española escrita.</td></tr>
<tr><td><b>Contexto o referente</b></td><td>Realidad o situación a la que se refiere el mensaje.</td><td>La prueba y el calendario del curso.</td></tr>
</tbody></table>
<div class="ojo"><b>Ojo.</b> El <b>ruido</b> (interferencia: mala señal, error de tipeo, ambiente ruidoso) <b>no viene de Jakobson</b>, sino de la teoría de la información de <b>Shannon y Weaver (1949)</b>, en la que Jakobson se inspiró.</div>`
      },
      {
        t: "4.2 Funciones del lenguaje",
        html: `<p>Cada función se asocia a un elemento. En un mensaje suelen aparecer varias, pero <b>una predomina</b>.</p>
<table><thead><tr><th>Función</th><th>Se centra en</th><th>Qué hace</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Expresiva o emotiva</b></td><td>Emisor</td><td>Expresa sentimientos, opiniones o estados de ánimo.</td><td>«¡Qué cansada estoy!»</td></tr>
<tr><td><b>Conativa o apelativa</b></td><td>Receptor</td><td>Busca influir: ordena, pide, aconseja.</td><td>«Cierra la ventana, por favor.»</td></tr>
<tr><td><b>Referencial o representativa</b></td><td>Contexto</td><td>Informa objetivamente sobre la realidad.</td><td>«Punta Arenas está a orillas del estrecho de Magallanes.»</td></tr>
<tr><td><b>Fática</b></td><td>Canal</td><td>Abre, mantiene o cierra el contacto.</td><td>«¿Aló? ¿Me escuchas?»</td></tr>
<tr><td><b>Metalingüística</b></td><td>Código</td><td>Usa la lengua para hablar de la lengua.</td><td>«"Cachai" viene del inglés <i>to catch</i>.»</td></tr>
<tr><td><b>Poética</b></td><td>Mensaje</td><td>Llama la atención sobre la forma del mensaje.</td><td>«Puedo escribir los versos más tristes esta noche» (Neruda); un eslogan con rima.</td></tr>
</tbody></table>`
      }
    ],
    sintesis: [
      "Seis elementos: emisor, receptor, mensaje, canal, código y contexto. El ruido es una interferencia (Shannon y Weaver).",
      "Seis funciones: expresiva (emisor), conativa (receptor), referencial (contexto), fática (canal), metalingüística (código) y poética (mensaje)."
    ]
  },

  // -------------------------------------------------------------- U5
  {
    id: 5,
    titulo: "Teoría de los recursos de la lengua",
    pregunta: "¿Con qué elementos y qué base biológica contamos para hablar?",
    autor: "Programa genético, aparato fonador, unidades de la lengua",
    icono: "🫁",
    color: "#cfe3f3",
    lugar: "El Taller del Artesano",
    intro: "La lingüística actual estudia dos líneas complementarias: los <b>recursos</b> de la lengua (con qué contamos para hablar) y el <b>uso</b> de esos recursos (cómo los elegimos). Esta unidad trata los recursos.",
    secciones: [
      {
        t: "5.1 Objeto de estudio y fundamentos",
        html: `<p>Objeto: la lengua como <b>sistema de conocimientos específicamente humano que crea, retiene, evoca, combina y transforma un conjunto de oraciones y secuencias oracionales bien formadas en discurso o texto</b>.</p>
<ol><li>No existe lengua independiente del ser humano.</li><li>Un idioma es un conjunto de conocimientos de nuestra especie.</li><li>Esos conocimientos se aprenden y se desarrollan.</li></ol>
<p>Disponemos de un <b>programa genético</b> para desarrollar la lengua en uso, con dos dimensiones:</p>
<ul><li><b>Morfológica (anatómica):</b> tracto faringolaríngeo (<b>TFL</b>) como resonador, cerebro grande, hocico con bóveda palatina y lengua con gran movilidad.</li>
<li><b>Neurológica y cognitiva:</b> procesos cerebrales para adquirir, comprender y desarrollar el lenguaje.</li></ul>
<table><thead><tr><th>Nivel</th><th>Contenido</th></tr></thead><tbody>
<tr><td>1. Lengua</td><td>Sistema de conocimientos específicamente humano.</td></tr>
<tr><td>2. Programa genético</td><td>Base biológica que hace posible la lengua.</td></tr>
<tr><td>3. Morfología humana</td><td>Hocico con bóveda palatina, TFL y cerebro.</td></tr>
<tr><td>4. Resultado</td><td>Unidades, pautas de organización y rasgos suprasegmentales.</td></tr>
</tbody></table>`
      },
      {
        t: "5.2 El aparato fonador",
        html: `<p>No es un órgano exclusivo del habla: son órganos de la respiración y la alimentación que usamos también para hablar.</p>
<table><thead><tr><th>Zona</th><th>Órganos</th><th>Función</th></tr></thead><tbody>
<tr><td><b>Cavidad infraglótica</b></td><td>Pulmones, bronquios, tráquea</td><td>Producen la <b>corriente de aire espirada</b>.</td></tr>
<tr><td><b>Cavidad glótica o laríngea</b></td><td>Laringe, cuerdas vocales, glotis</td><td>Si las cuerdas <b>vibran</b>: sonido <b>sonoro</b> (vocales, /b/, /d/, /g/, /m/, /n/, /l/, /r/). Si no: <b>sordo</b> (/p/, /t/, /k/, /f/, /s/).</td></tr>
<tr><td><b>Cavidades supraglóticas</b></td><td>Faringe, cavidad nasal, cavidad bucal</td><td>Resonadores; allí se <b>articulan</b> los sonidos.</td></tr>
</tbody></table>
<table><thead><tr><th>Órgano</th><th>Tipo</th><th>Función y ejemplos</th></tr></thead><tbody>
<tr><td>Labios</td><td>Activo</td><td>/p/, /b/, /m/ bilabiales; /f/ labiodental; redondeo en /o/, /u/.</td></tr>
<tr><td>Lengua</td><td>Activo</td><td><b>El articulador más móvil</b> (ápice, dorso, raíz).</td></tr>
<tr><td>Velo del paladar y úvula</td><td>Activo</td><td>Válvula: sube → oral; <b>baja → nasal</b> (/m/, /n/, /ñ/).</td></tr>
<tr><td>Dientes</td><td>Pasivo</td><td>/t/, /d/ dentales.</td></tr>
<tr><td>Alvéolos</td><td>Pasivo</td><td>/s/, /n/, /l/, /r/, /rr/ alveolares.</td></tr>
<tr><td>Paladar duro</td><td>Pasivo</td><td>/ch/, /ñ/, /y/ palatales.</td></tr>
<tr><td>Faringe y cavidad nasal</td><td>Resonadores</td><td>Amplifican y dan timbre.</td></tr>
</tbody></table>`
      },
      {
        t: "5.3 y 5.4 Elementos de la lengua y doble articulación",
        html: `<table><thead><tr><th>Clase</th><th>Subclases</th></tr></thead><tbody>
<tr><td>1. Unidades</td><td>Fonemas, monemas (lexemas y morfemas), signos lingüísticos, sintagmas.</td></tr>
<tr><td>2. Pautas de organización</td><td>Texto y discurso.</td></tr>
<tr><td>3. Rasgos suprasegmentales</td><td>Altura, intensidad, cantidad y timbre.</td></tr>
</tbody></table>
<p><b>André Martinet</b> describió la <b>doble articulación</b>: con pocas unidades sin significado (fonemas) formamos miles con significado (monemas) e infinitos enunciados. Economía exclusiva del lenguaje humano.</p>
<h4>Primera articulación: monemas (mínimas con significado)</h4>
<ul><li><b>Lexemas</b> (raíces): significado léxico; inventario abierto (niñ-, cant-, libr-).</li>
<li><b>Morfemas</b>: significado gramatical. <b>Flexivos</b> (género, número, persona, tiempo, modo; no cambian la clase de palabra: niñ-a-s, cant-amos). <b>Derivativos</b> (prefijos y sufijos que forman palabras nuevas: des-hacer, libr-ero).</li></ul>
<p>Ejemplo: <b>re-util-iz-a-ble-s</b>: prefijo derivativo re-, lexema util-, sufijo verbalizador -iz-, vocal temática -a-, sufijo derivativo -ble, flexivo -s (plural).</p>
<h4>Segunda articulación: fonemas (mínimos sin significado, distintivos)</h4>
<p>Se prueban con <b>pares mínimos</b>: /kása/ – /gása/; /páso/, /péso/, /píso/, /púso/.</p>
<ul><li><b>Vocálicos</b>: /a e i o u/; aire sin obstáculo, siempre sonoros, forman sílaba solos.</li>
<li><b>Consonánticos</b>: cierre o estrechamiento; necesitan una vocal.</li>
<li>Español general: <b>24 fonemas</b> (5 + 19). En Chile, por <b>seseo</b> (casa/caza) y <b>yeísmo</b> (pollo/poyo): <b>22</b>.</li></ul>
<h4>Signos y sintagmas</h4>
<p>Combinando fonemas y monemas se forman <b>signos</b> (palabras). El <b>sintagma</b> es un grupo de una o más palabras en torno a un <b>núcleo</b>, con una función en la oración.</p>
<table><thead><tr><th>Sintagma</th><th>Núcleo</th><th>Función</th><th>Ejemplo («Los estudiantes de literatura leen muy rápido en la biblioteca»)</th></tr></thead><tbody>
<tr><td>Nominal (SN)</td><td>Sustantivo</td><td>Sujeto, CD</td><td>Los estudiantes de literatura</td></tr>
<tr><td>Verbal (SV)</td><td>Verbo</td><td>Predicado</td><td>leen muy rápido en la biblioteca</td></tr>
<tr><td>Adjetival (SAdj)</td><td>Adjetivo</td><td>Modifica a un sustantivo o es atributo</td><td>(novelas <i>muy largas</i>)</td></tr>
<tr><td>Adverbial (SAdv)</td><td>Adverbio</td><td>Modifica verbo, adjetivo u otro adverbio</td><td>muy rápido</td></tr>
<tr><td>Preposicional (SPrep)</td><td>Preposición + término</td><td>Complemento de sustantivo o verbo</td><td>de literatura, en la biblioteca</td></tr>
</tbody></table>
<div class="ojo"><b>Ojo.</b> El SAdj no modifica «al sujeto», sino a un sustantivo (esté donde esté). El SAdv puede modificar al verbo, a un adjetivo («muy largas») o a otro adverbio («muy rápido»).</div>
<h4>Análisis por niveles: «Esa niña llora»</h4>
<table><tbody>
<tr><td>Sintáctico</td><td>[SN Esa niña] [SV llora] (*«Niña esa llora» sería agramatical)</td></tr>
<tr><td>Palabras</td><td>esa / niña / llora</td></tr>
<tr><td>Monemas</td><td>es-a / niñ-a / llor-a</td></tr>
<tr><td>Fonemas</td><td>/e s a / n i ñ a / y o r a/ (yeísmo)</td></tr>
</tbody></table>`
      },
      {
        t: "5.5 Pautas de organización: texto y discurso",
        html: `<table><thead><tr><th>Pauta</th><th>Definición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Texto</b></td><td>Unidad comunicativa máxima vista desde su estructura interna. Tiene <b>cohesión</b> (pronombres, conectores, repeticiones, concordancia) y <b>coherencia</b> (sentido global). Oral o escrito.</td><td>«La profesora entró al aula. <b>Ella</b> saludó y abrió <b>su</b> libro.»</td></tr>
<tr><td><b>Discurso</b></td><td>El texto <b>en acción</b> en una situación real: intención, interlocutores, lugar, momento, institución.</td><td>«Aquí hace mucho frío»: informa en un noticiero; en una sala con la ventana abierta es una petición indirecta.</td></tr>
</tbody></table>`
      },
      {
        t: "5.6 Rasgos suprasegmentales",
        html: `<p>Los fonemas son <b>segmentales</b> (se suceden). Los rasgos <b>suprasegmentales o prosódicos</b> se superponen a varios segmentos.</p>
<table><thead><tr><th>Rasgo</th><th>Qué es</th><th>Función en español</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Altura (tono)</b></td><td>Frecuencia de vibración de las cuerdas vocales; su variación es la <b>entonación</b>.</td><td>Distingue <b>tipos de enunciado</b>.</td><td>«Vienes.» / «¿Vienes?» / «¡Vienes!»</td></tr>
<tr><td><b>Intensidad (acento)</b></td><td>Fuerza con que se pronuncia una sílaba.</td><td><b>Distingue palabras</b> (valor fonológico).</td><td>canto / cantó; público / publico / publicó</td></tr>
<tr><td><b>Cantidad (duración)</b></td><td>Tiempo que se mantiene un sonido.</td><td><b>No distingue palabras</b> en español (sí en latín, finés, japonés); aporta expresividad.</td><td>«Hola» / «Hoooola»</td></tr>
<tr><td><b>Timbre</b></td><td>Cualidad que distingue sonidos o voces con igual altura, intensidad y duración; depende de cuerdas y resonadores.</td><td>Distingue vocales y reconoce voces.</td><td>«mamá» dicho por un niño, un adulto, una persona ronca.</td></tr>
</tbody></table>`
      }
    ],
    sintesis: [
      "La lengua es un sistema de conocimientos específicamente humano, sostenido por un programa genético (anatomía y cerebro).",
      "Aparato fonador: cavidad infraglótica (aire), glótica (sonoros/sordos) y supraglóticas (resonancia y articulación).",
      "Doble articulación (Martinet): monemas con significado y fonemas sin significado, pero distintivos.",
      "Sintagma: grupo de palabras en torno a un núcleo (SN, SV, SAdj, SAdv, SPrep).",
      "Texto: estructura cohesiva y coherente; discurso: texto en una situación real.",
      "Suprasegmentales: altura, intensidad, cantidad y timbre."
    ]
  },

  // -------------------------------------------------------------- U6
  {
    id: 6,
    titulo: "Teoría del uso de la lengua: Jef Verschueren",
    pregunta: "¿Cómo elegimos y adaptamos esos recursos al contexto?",
    autor: "Jef Verschueren (1999) y la variación lingüística",
    icono: "🧭",
    color: "#e6d3ee",
    lugar: "La Plaza de las Voces",
    intro: "En <i>Understanding Pragmatics</i> (1999), Verschueren propone entender la pragmática no como una rama más (un «cajón de sastre»), sino como una <b>perspectiva cognitiva, social y cultural que atraviesa todos los niveles de la lengua</b>, desde el sonido hasta el discurso.",
    secciones: [
      {
        t: "6.1 Usar la lengua es elegir",
        html: `<p>Usar la lengua consiste en <b>tomar decisiones lingüísticas de forma continua</b>, al hablar y al interpretar.</p>
<ul><li><b>Macro:</b> qué lengua o qué registro (formal/informal; español o mapudungun).</li>
<li><b>Micro:</b> qué palabra, estructura, entonación o pronunciación.</li></ul>
<p>Para pedir que cierren la ventana: «Cierra la ventana», «¿Podrías cerrar la ventana?», «Qué frío hace aquí», «Oye…». La elección depende de con quién hablas, dónde estás y qué buscas.</p>`
      },
      {
        t: "6.2 Variabilidad, negociabilidad y adaptabilidad",
        html: `<table><thead><tr><th>Propiedad</th><th>Definición</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Variabilidad</b></td><td>La lengua ofrece un <b>abanico de opciones</b>. Sin variabilidad no habría elección.</td><td>«Buenos días», «Hola», «Wena», «¿Cómo estái?».</td></tr>
<tr><td><b>Negociabilidad</b></td><td>Las elecciones no son mecánicas: se hacen con <b>estrategias flexibles</b> y se <b>negocian</b> con el interlocutor.</td><td>Tratas de «usted» a una profesora y, si ella te tutea, pasas a «tú».</td></tr>
<tr><td><b>Adaptabilidad</b></td><td>Permite hacer elecciones negociables, dentro de un abanico variable, que <b>satisfagan las necesidades comunicativas en un contexto</b>. <b>Ordena a las otras dos.</b></td><td>Explicar algo técnicamente en una prueba y con palabras simples al hermano menor.</td></tr>
</tbody></table>`
      },
      {
        t: "6.3 Cuatro dimensiones para analizar el uso",
        html: `<ol><li><b>Correlatos contextuales:</b> mundo físico, social y mental con lo que se adaptan las elecciones (participantes, relación de poder, lugar, momento).</li>
<li><b>Objetos estructurales:</b> niveles de la lengua donde recae la elección (sonidos, palabras, oraciones, registro, género discursivo).</li>
<li><b>Dinámica de la adaptabilidad:</b> cómo el sentido se construye y cambia paso a paso en la interacción.</li>
<li><b>Saliencia:</b> grado de conciencia de las elecciones, de lo automático (la preposición) a lo deliberado (una entrevista de trabajo).</li></ol>`
      },
      {
        t: "6.4 La variación lingüística (Coseriu)",
        html: `<table><thead><tr><th>Tipo</th><th>Depende de</th><th>Produce</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Diatópica</b></td><td>El lugar</td><td>Dialectos</td><td>Chile <i>palta, poroto</i> / España <i>aguacate, judía</i>. <i>Guagua</i>: «bebé» en Chile, «autobús» en Cuba o Canarias.</td></tr>
<tr><td><b>Diastrática</b></td><td>El grupo social (edad, nivel educativo, socioeconómico)</td><td>Sociolectos</td><td>Jóvenes (<i>funar, stalkear</i>) vs. adultos mayores.</td></tr>
<tr><td><b>Diafásica</b></td><td>La situación comunicativa</td><td>Registros</td><td>«¿Me podría prestar su lápiz?» / «Pásame el lápiz».</td></tr>
<tr><td><b>Diacrónica</b></td><td>El tiempo</td><td>Estados de lengua</td><td><i>Vuestra merced</i> → <i>usted</i>.</td></tr>
</tbody></table>
<div class="nota">Para un docente: la variación <b>no es un error</b>, sino una riqueza ordenada. La escuela debe <b>ampliar el repertorio</b> del estudiante, enseñando el registro formal sin desvalorizar la variedad de su casa.</div>`
      },
      {
        t: "6.5 Guía para analizar un discurso (talleres 3 y 4)",
        html: `<ol><li><b>Situación:</b> quién, a quién, dónde, cuándo, con qué propósito (correlatos contextuales).</li>
<li><b>Elementos y funciones:</b> elementos de Jakobson y función predominante.</li>
<li><b>Variedad:</b> geográfica, social, situacional; con qué palabras o pronunciaciones se reconoce.</li>
<li><b>Elecciones:</b> léxico, registro, estructuras, entonación, y por qué se adaptan al contexto y al público.</li>
<li><b>Efecto:</b> sentido o efecto en el receptor (identidad, cercanía, humor, crítica).</li></ol>`
      }
    ],
    sintesis: [
      "La pragmática es una perspectiva sobre todo el lenguaje, no una rama aislada.",
      "Usar la lengua es elegir de forma continua, en niveles macro y micro.",
      "Variabilidad (hay opciones), negociabilidad (elecciones flexibles) y adaptabilidad (ajuste al contexto).",
      "Cuatro ángulos: correlatos contextuales, objetos estructurales, dinámica y saliencia.",
      "Variación diatópica (lugar), diastrática (grupo social), diafásica (situación) y diacrónica (tiempo)."
    ]
  },

  // -------------------------------------------------------------- U7
  {
    id: 7,
    titulo: "La lingüística en la actualidad",
    pregunta: "¿Hacia dónde va la disciplina?",
    autor: "Enfoques vigentes y desafíos",
    icono: "🌌",
    color: "#d8e7c4",
    lugar: "La Biblioteca del Futuro",
    intro: "Hoy la lingüística vive una etapa de <b>pluralismo teórico</b>: ya no domina una sola escuela. Conviven enfoques formales, cognitivos, sociales y computacionales que se <b>complementan</b>.",
    secciones: [
      {
        t: "7.1 Cuatro rasgos de la lingüística del siglo XXI",
        html: `<ol><li><b>Interdisciplina:</b> neurociencia, psicología, antropología, informática, educación.</li>
<li><b>Giro empírico:</b> además de la intuición del investigador, grandes corpus, grabaciones multimodales (voz, gesto, mirada) y experimentos (EEG, resonancia magnética).</li>
<li><b>Variación y uso real:</b> dialectos, bilingüismo, contacto de lenguas, comunicación digital, lenguas de señas.</li>
<li><b>Convergencia biología-sociedad:</b> el lenguaje es capacidad del cerebro y práctica social.</li></ol>`
      },
      {
        t: "7.2 Enfoques vigentes",
        html: `<table><thead><tr><th>Enfoque</th><th>Idea central</th><th>Explica mejor</th></tr></thead><tbody>
<tr><td><b>Minimalismo y biolingüística</b> (Chomsky)</td><td>Facultad reducida a operaciones mínimas como Ensamble.</td><td>La recursividad y lo común a todas las lenguas.</td></tr>
<tr><td><b>Lingüística cognitiva</b> (Lakoff, Langacker, Goldberg, Tomasello)</td><td>El lenguaje surge de capacidades cognitivas generales y del uso.</td><td>Metáfora, significado, adquisición basada en el uso.</td></tr>
<tr><td><b>Pragmática y ACD</b> (Verschueren, van Dijk, Fairclough, Wodak)</td><td>El lenguaje es acción social situada.</td><td>Cortesía, argumentación, discurso político y mediático.</td></tr>
<tr><td><b>Sociolingüística</b> (Labov, Eckert, Gumperz)</td><td>La variación está ordenada y ligada a factores sociales.</td><td>Diversidad dialectal e inclusión en la escuela.</td></tr>
<tr><td><b>Corpus y computacional</b></td><td>Modelos estadísticos y aprendizaje automático.</td><td>Traducción automática, reconocimiento de voz, asistentes conversacionales.</td></tr>
</tbody></table>
<p>Ante «<b>Se me cayó el vaso</b>»: la sintaxis analiza su estructura; la lingüística cognitiva explica que el hecho se presenta como accidental; la pragmática muestra que sirve para <b>atenuar la culpa</b>.</p>`
      },
      {
        t: "7.3 Desafíos actuales",
        html: `<table><thead><tr><th>Desafío</th><th>Problema</th><th>Pregunta abierta</th></tr></thead><tbody>
<tr><td>Inteligencia artificial</td><td>Textos fluidos por predicción estadística, sin experiencia corporal ni intención propia.</td><td>¿Qué diferencia hay entre procesar patrones y poseer la facultad humana del lenguaje?</td></tr>
<tr><td>Extinción de lenguas</td><td>De unas 7.000 lenguas, cerca del <b>40 %</b> está en peligro.</td><td>¿Cómo documentar y revitalizar el kawésqar, el yagán, el mapudungun o el rapanui?</td></tr>
<tr><td>Discurso digital y desinformación</td><td>Las redes transforman géneros y amplifican odio y manipulación.</td><td>¿Cómo formar lectores que detecten implícitos, ironía y manipulación?</td></tr>
<tr><td>Lectura, escritura y neurodiversidad</td><td>Brechas en comprensión lectora y escritura.</td><td>¿Cómo enseñar la norma culta sin estigmatizar el dialecto del estudiante?</td></tr>
</tbody></table>`
      }
    ],
    sintesis: [
      "La lingüística actual es plural, empírica e interdisciplinaria.",
      "Conviven enfoques formales, cognitivos, pragmáticos, sociolingüísticos y computacionales que se complementan.",
      "Desafíos: inteligencia artificial, extinción de lenguas, discurso digital y brechas de lectura y escritura."
    ]
  }
];

// =====================================================================
//  GLOSARIO (del cuadernillo)
// =====================================================================
window.GLOSARIO = [
  ["Actuación", "Uso concreto de la competencia en una situación real (Chomsky).", 3],
  ["Adaptabilidad", "Propiedad que permite hacer elecciones negociables, dentro de un abanico variable, para satisfacer necesidades comunicativas en un contexto (Verschueren).", 6],
  ["Arbitrariedad", "Primer principio del signo: el lazo entre significante y significado es inmotivado (Saussure).", 2],
  ["Competencia", "Conocimiento interno e inconsciente que el hablante tiene de su lengua (Chomsky).", 3],
  ["Correlatos contextuales", "Elementos del mundo físico, social y mental con los que se adaptan las elecciones lingüísticas.", 6],
  ["Diacronía", "Estudio de la lengua a través del tiempo; eje de las sucesiones.", 2],
  ["Discurso", "Texto en acción dentro de una situación comunicativa real.", 5],
  ["Doble articulación", "Organización del lenguaje en monemas (con significado) y fonemas (sin significado, distintivos) (Martinet).", 5],
  ["Fonema", "Unidad mínima sin significado que distingue palabras; se escribe entre barras / /.", 1],
  ["Fono", "Sonido concreto del habla; se escribe entre corchetes [ ].", 1],
  ["Funciones del lenguaje", "Expresiva, conativa, referencial, fática, metalingüística y poética (Jakobson).", 4],
  ["Gramática Universal", "Estado inicial de la facultad del lenguaje: principios comunes y parámetros (Chomsky).", 3],
  ["Habla", "Uso individual y concreto de la lengua (Saussure).", 2],
  ["Inmutabilidad", "Imposibilidad de que el individuo o la masa cambien el signo a voluntad.", 2],
  ["Lengua", "Sistema social de signos compartido por una comunidad (Saussure).", 2],
  ["Lengua-I", "Sistema de conocimiento interno, individual e intensional de un hablante (Chomsky).", 3],
  ["Lenguaje", "Facultad humana de adquirir y usar una lengua; para Saussure, lengua + habla.", 1],
  ["Lexema", "Monema que aporta el significado léxico; raíz.", 5],
  ["Ley o principio", "Enunciado general, constante y verdadero de forma provisoria sobre el objeto de estudio.", 1],
  ["Linealidad", "Segundo principio del signo: el significante se despliega en el tiempo, un elemento tras otro.", 2],
  ["Monema", "Unidad mínima con significado (lexema o morfema).", 5],
  ["Morfema", "Monema que aporta significado gramatical (flexivo) o forma palabras nuevas (derivativo).", 5],
  ["Mutabilidad", "Cambio del signo en el tiempo por desplazamiento de la relación significado-significante.", 2],
  ["Negociabilidad", "Carácter flexible y negociado de las elecciones lingüísticas.", 6],
  ["Par mínimo", "Dos palabras que se distinguen por un solo fonema (casa, gasa).", 5],
  ["Pobreza del estímulo", "Argumento de que los datos que recibe el niño no bastan para aprender la lengua por imitación.", 3],
  ["Relación asociativa", "Relación en la memoria entre signos ausentes (in absentia).", 2],
  ["Relación sintagmática", "Relación entre signos presentes en la cadena hablada (in praesentia).", 2],
  ["Rasgos suprasegmentales", "Altura, intensidad, cantidad y timbre: se superponen a varios segmentos.", 5],
  ["Semiología", "Ciencia que estudia la vida de los signos en el seno de la vida social.", 2],
  ["Significado", "Concepto; cara del contenido del signo.", 2],
  ["Significante", "Imagen acústica; cara de la expresión del signo.", 2],
  ["Sincronía", "Estudio de la lengua en un momento dado; eje de las simultaneidades.", 2],
  ["Sintagma", "Grupo de palabras en torno a un núcleo, con función en la oración.", 5],
  ["Texto", "Unidad comunicativa con cohesión y coherencia.", 5],
  ["Valor", "Identidad de un signo definida por oposición a los demás del sistema.", 2],
  ["Variación diafásica, diastrática, diatópica", "Variación según la situación, el grupo social y el lugar.", 6],
  ["Variabilidad", "Existencia de un abanico de opciones entre las cuales elegir.", 6]
];
