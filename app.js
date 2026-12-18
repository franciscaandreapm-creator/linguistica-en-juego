// =====================================================================
//  LINGÜÍSTICA EN JUEGO · lógica principal
// =====================================================================

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const barajar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fecha = iso => new Date(iso).toLocaleString("es-CL", { dateStyle: "short", timeStyle: "short" });
const CFG = window.CONFIG;

// ---------------------------------------------------------------------
//  TIENDA DE PREMIOS PARA EL AVATAR
// ---------------------------------------------------------------------
const TIENDA = {
  bases: [
    { id: "buho", em: "🦉", nom: "Búho de Minerva" },
    { id: "gata", em: "🐈", nom: "Gata de biblioteca" },
    { id: "zorro", em: "🦊", nom: "Zorro de El Principito" },
    { id: "conejo", em: "🐇", nom: "Conejo de Alicia" },
    { id: "cisne", em: "🦢", nom: "Cisne modernista" },
    { id: "ballena", em: "🐋", nom: "Ballena de Melville" },
    { id: "tortuga", em: "🐢", nom: "Tortuga de Momo" },
    { id: "abeja", em: "🐝", nom: "Abeja de las odas" },
    { id: "pinguino", em: "🐧", nom: "Pingüino de Magallanes" },
    { id: "huemul", em: "🦌", nom: "Huemul austral" },
    { id: "mariposa", em: "🦋", nom: "Mariposa de Bombal" },
    { id: "dragon", em: "🐉", nom: "Dragón de los cuentos" }
  ],
  fondos: [
    { id: "lavanda", nom: "Lavanda", precio: 0, css: "linear-gradient(135deg,#efe7fb,#c9b8e8)" },
    { id: "rosa", nom: "Rosa empolvado", precio: 40, css: "linear-gradient(135deg,#fde8ee,#f3c4cf)" },
    { id: "salvia", nom: "Salvia", precio: 40, css: "linear-gradient(135deg,#e8f5ee,#bfe0d0)" },
    { id: "durazno", nom: "Durazno", precio: 40, css: "linear-gradient(135deg,#fff1df,#f8d9b5)" },
    { id: "papel", nom: "Papel antiguo", precio: 60, css: "radial-gradient(circle,#fdf6e3,#e9d8b4)" },
    { id: "estrecho", nom: "Cielo del Estrecho", precio: 90, css: "linear-gradient(180deg,#cfe3f3,#f3c4cf 70%,#f8d9b5)" },
    { id: "aurora", nom: "Aurora austral", precio: 130, css: "linear-gradient(160deg,#bfe0d0,#c9b8e8,#f3c4cf)" },
    { id: "noche", nom: "Noche estrellada", precio: 160, css: "radial-gradient(circle at 30% 30%,#8f86b8,#4a4458)" }
  ],
  sombreros: [
    { id: "flor", em: "🌸", nom: "Flor de cerezo", precio: 50 },
    { id: "birrete", em: "🎓", nom: "Birrete", precio: 90 },
    { id: "pamela", em: "👒", nom: "Pamela de verano", precio: 100 },
    { id: "chistera", em: "🎩", nom: "Chistera victoriana", precio: 120 },
    { id: "laurel", em: "🌿", nom: "Laurel de poeta", precio: 140 },
    { id: "corona", em: "👑", nom: "Corona del saber", precio: 250 }
  ],
  gafas: [
    { id: "lectura", em: "👓", nom: "Lentes de lectura", precio: 70 },
    { id: "sol", em: "🕶️", nom: "Lentes de sol", precio: 90 }
  ],
  objetos: [
    { id: "te", em: "☕", nom: "Taza de té", precio: 40 },
    { id: "carta", em: "✉️", nom: "Carta sellada", precio: 50 },
    { id: "libros", em: "📚", nom: "Pila de libros", precio: 60 },
    { id: "pluma", em: "🪶", nom: "Pluma de escribir", precio: 70 },
    { id: "rosa", em: "🌹", nom: "Rosa del Principito", precio: 80 },
    { id: "vela", em: "🕯️", nom: "Vela de estudio", precio: 80 },
    { id: "llave", em: "🗝️", nom: "Llave del sistema", precio: 100 },
    { id: "luna", em: "🌙", nom: "Luna de Lorca", precio: 110 },
    { id: "violin", em: "🎻", nom: "Violín de la sinfonía", precio: 130 },
    { id: "telescopio", em: "🔭", nom: "Telescopio", precio: 150 }
  ],
  marcos: [
    { id: "simple", nom: "Marco simple", precio: 0, clase: "" },
    { id: "tinta", nom: "Marco de tinta", precio: 80, clase: "marco-tinta" },
    { id: "floral", nom: "Marco floral", precio: 100, clase: "marco-floral" },
    { id: "estrellas", nom: "Marco estelar", precio: 150, clase: "marco-estrellas" },
    { id: "dorado", nom: "Marco dorado", precio: 220, clase: "marco-dorado" }
  ],
  titulos: [
    { id: "aprendiz", nom: "Aprendiz de lingüista", precio: 0 },
    { id: "pluma", nom: "Pluma novel", precio: 60 },
    { id: "signo", nom: "Signo viviente", precio: 120 },
    { id: "sincronia", nom: "Custodia de la sincronía", precio: 180 },
    { id: "musa", nom: "Musa de Jakobson", precio: 240 },
    { id: "gu", nom: "Gramática Universal", precio: 320 },
    { id: "leyenda", nom: "Leyenda de Magallanes", precio: 500 }
  ]
};
const CATEGORIAS_TIENDA = [
  ["fondos", "Fondos", "🎨"], ["sombreros", "Sombreros", "🎩"], ["gafas", "Lentes", "👓"],
  ["objetos", "Objetos", "🪶"], ["marcos", "Marcos", "🖼️"], ["titulos", "Títulos", "🏷️"]
];
const buscarItem = (cat, id) => (TIENDA[cat] || []).find(x => x.id === id);

const CITAS = [
  ["La lengua es un sistema que no conoce más que su orden propio.", "Ferdinand de Saussure"],
  ["Los límites de mi lenguaje significan los límites de mi mundo.", "Ludwig Wittgenstein"],
  ["Puedo escribir los versos más tristes esta noche.", "Pablo Neruda"],
  ["Las palabras son puentes.", "Proverbio"],
  ["La lengua es la piel del alma.", "Fernando Lázaro Carreter (atribuida)"],
  ["Con un número finito de reglas generamos infinitas oraciones.", "Idea de Noam Chomsky"],
  ["Usar la lengua es elegir de forma continua.", "Idea de Jef Verschueren"]
];

// ---------------------------------------------------------------------
//  ESTADO
// ---------------------------------------------------------------------
let sesion = JSON.parse(sessionStorage.getItem("lej_sesion") || "null");
let jugador = null;
let vistaActual = "inicio";
let unidadActual = 1;

function guardarSesion(s) { sesion = s; if (s) sessionStorage.setItem("lej_sesion", JSON.stringify(s)); else sessionStorage.removeItem("lej_sesion"); }
function toast(t) { $$(".toast").forEach(x => x.remove()); const d = document.createElement("div"); d.className = "toast"; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }

function nuevoJugador(nombre, usuario, huella) {
  const ahora = new Date().toISOString();
  return {
    nombre, usuario, huella, creado: ahora, ultimo: ahora,
    puntos: 0, puntosTotales: 0,
    avatar: { base: null, fondo: "lavanda", sombrero: null, gafas: null, objeto: null, marco: "simple", titulo: "aprendiz" },
    inventario: ["fondo:lavanda", "marco:simple", "titulo:aprendiz"],
    juegos: {}, desarrollo: {}, actividad: [{ f: ahora, t: "Se registró en el juego", p: 0 }]
  };
}
function registrar(t, p = 0) {
  jugador.actividad = jugador.actividad || [];
  jugador.actividad.unshift({ f: new Date().toISOString(), t, p });
  jugador.actividad = jugador.actividad.slice(0, 300);
}
async function guardarJugador() { jugador.ultimo = new Date().toISOString(); await Almacen.guardar(jugador); }

// ---------------------------------------------------------------------
//  AVATAR
// ---------------------------------------------------------------------
function avatarHTML(av, tam = "") {
  av = av || {};
  const base = buscarItem("bases", av.base);
  const fondo = buscarItem("fondos", av.fondo) || TIENDA.fondos[0];
  const marco = buscarItem("marcos", av.marco) || TIENDA.marcos[0];
  const s = buscarItem("sombreros", av.sombrero), g = buscarItem("gafas", av.gafas), o = buscarItem("objetos", av.objeto);
  return `<div class="avatar ${tam} ${marco.clase}" style="background:${fondo.css}">
    <span class="base">${base ? base.em : "❔"}</span>
    ${g ? `<span class="gafas">${g.em}</span>` : ""}
    ${s ? `<span class="sombrero">${s.em}</span>` : ""}
    ${o ? `<span class="objeto">${o.em}</span>` : ""}
  </div>`;
}
const tituloDe = j => (buscarItem("titulos", j.avatar?.titulo) || TIENDA.titulos[0]).nom;

// ---------------------------------------------------------------------
//  PROGRESO
// ---------------------------------------------------------------------
function totalDeJuego(juego) {
  if (juego.tipo === "quiz") return PREGUNTAS.filter(p => p.u === juego.unidad).length;
  if (juego.tipo === "desarrollo") return DESARROLLO.filter(p => p.u === juego.unidad).length;
  if (juego.tipo === "memorama") return juego.pares.length;
  return juego.items.length;
}
function todosLosJuegos() {
  const lista = [];
  for (const u in JUEGOS) JUEGOS[u].forEach(j => { j.unidad = Number(u); lista.push(j); });
  return lista;
}
const JUEGO_FINAL = { id: "final", tipo: "quiz", titulo: "La Gran Biblioteca", icono: "🏛️", unidad: 0, desc: "Desafío final: 20 preguntas al azar de todas las unidades." };
function buscarJuego(id) { return id === "final" ? JUEGO_FINAL : todosLosJuegos().find(j => j.id === id); }
function juegoCompletado(j, juego) {
  const r = j.juegos?.[juego.id]; if (!r) return false;
  return r.mejor / (r.total || 1) >= 0.6;
}
function progresoUnidad(j, u) {
  const lista = JUEGOS[u]; let hechos = 0;
  lista.forEach(g => { g.unidad = u; if (juegoCompletado(j, g)) hechos++; });
  return { hechos, total: lista.length, pct: Math.round(100 * hechos / lista.length) };
}
function progresoGeneral(j) {
  let h = 0, t = 0;
  for (const u in JUEGOS) { const p = progresoUnidad(j, Number(u)); h += p.hechos; t += p.total; }
  return { hechos: h, total: t, pct: Math.round(100 * h / t) };
}
const estrellas = pct => pct >= 90 ? "★★★" : pct >= 60 ? "★★☆" : pct > 0 ? "★☆☆" : "☆☆☆";

// =====================================================================
//  PORTADA: ACCESO DE JUGADORES Y DE LA CREADORA
// =====================================================================
function pintarPortada(pestana = "entrar") {
  $("#app").innerHTML = `
  <div class="portada"><div class="caja">
    <div class="titulo">
      <div class="ornamento">❦ ✦ ❦</div>
      <h1>${esc(CFG.nombreJuego)}</h1>
      <p class="cita">${esc(CFG.subtitulo)}</p>
      <p>Un viaje por siete estaciones del pensamiento lingüístico: de Saussure a Chomsky, de Jakobson a Verschueren. Lee, juega, gana puntos y viste a tu avatar con premios literarios.</p>
      <p class="cita">«La lengua es un sistema que no conoce más que su orden propio.»<br>— Ferdinand de Saussure</p>
      <p style="font-size:.85rem;color:var(--tinta-suave)">Modo de datos: <b>${Almacen.modo() === "nube" ? "en la nube (Firebase)" : "local, en este navegador"}</b></p>
    </div>
    <div class="tarjeta">
      <div class="pestanas">
        <button data-p="entrar" class="${pestana === "entrar" ? "activa" : ""}">Entrar</button>
        <button data-p="registro" class="${pestana === "registro" ? "activa" : ""}">Registrarme</button>
        <button data-p="creadora" class="${pestana === "creadora" ? "activa" : ""}">Creadora</button>
      </div>
      <div id="formulario"></div>
    </div>
  </div></div>`;
  $$(".pestanas button").forEach(b => b.onclick = () => pintarPortada(b.dataset.p));
  const f = $("#formulario");

  if (pestana === "entrar") {
    f.innerHTML = `<h3>Bienvenida, bienvenido</h3>
      <label>Usuario</label><input id="u" type="text" autocomplete="username">
      <label>Clave</label><input id="c" type="password" autocomplete="current-password">
      <div style="margin-top:1rem"><button class="btn" id="ir">Entrar al juego</button></div><div id="msg"></div>`;
    $("#ir").onclick = async () => {
      const u = $("#u").value.trim().toLowerCase(), c = $("#c").value;
      const msg = $("#msg");
      if (!u || !c) return msg.innerHTML = `<div class="mensaje error">Escribe tu usuario y tu clave.</div>`;
      try {
        const j = await Almacen.obtener(u);
        if (!j || j.huella !== await Almacen.huella(u + "::" + c)) return msg.innerHTML = `<div class="mensaje error">Usuario o clave incorrectos.</div>`;
        jugador = j; registrar("Inició sesión"); await guardarJugador();
        guardarSesion({ rol: "jugador", usuario: u });
        iniciarJuego(jugador.avatar.base ? "inicio" : "avatar");
      } catch (e) { msg.innerHTML = `<div class="mensaje error">No se pudo conectar con la base de datos. ${esc(e.message)}</div>`; }
    };
    $("#c").onkeydown = e => { if (e.key === "Enter") $("#ir").click(); };
  }

  if (pestana === "registro") {
    f.innerHTML = `<h3>Crea tu cuenta</h3>
      <label>Nombre</label><input id="n" type="text" placeholder="Ej.: Gabriela Mistral">
      <label>Usuario único (letras, números, punto o guion; 3 a 20)</label><input id="u" type="text" placeholder="Ej.: gabriela.m">
      <label>Clave (mínimo 4 caracteres)</label><input id="c" type="password" autocomplete="new-password">
      <label>Repite la clave</label><input id="c2" type="password" autocomplete="new-password">
      <div style="margin-top:1rem"><button class="btn rosa" id="ir">Registrarme</button></div><div id="msg"></div>`;
    $("#ir").onclick = async () => {
      const n = $("#n").value.trim(), u = $("#u").value.trim().toLowerCase(), c = $("#c").value, c2 = $("#c2").value;
      const msg = $("#msg");
      if (n.length < 2) return msg.innerHTML = `<div class="mensaje error">Escribe tu nombre.</div>`;
      if (!/^[a-z0-9._-]{3,20}$/.test(u)) return msg.innerHTML = `<div class="mensaje error">El usuario debe tener de 3 a 20 caracteres: letras sin tilde, números, punto o guion.</div>`;
      if (c.length < 4) return msg.innerHTML = `<div class="mensaje error">La clave debe tener al menos 4 caracteres.</div>`;
      if (c !== c2) return msg.innerHTML = `<div class="mensaje error">Las claves no coinciden.</div>`;
      try {
        if (await Almacen.obtener(u)) return msg.innerHTML = `<div class="mensaje error">Ese usuario ya existe. Elige otro.</div>`;
        jugador = nuevoJugador(n, u, await Almacen.huella(u + "::" + c));
        await Almacen.guardar(jugador);
        guardarSesion({ rol: "jugador", usuario: u });
        toast("¡Cuenta creada! Ahora elige tu avatar.");
        iniciarJuego("avatar");
      } catch (e) { msg.innerHTML = `<div class="mensaje error">No se pudo guardar. ${esc(e.message)}</div>`; }
    };
  }

  if (pestana === "creadora") {
    f.innerHTML = `<h3>Acceso de la creadora</h3>
      <p style="font-size:.92rem">Con tu clave única ves a todos los jugadores, sus puntajes, su avance y sus respuestas.</p>
      <label>Clave única</label><input id="c" type="password">
      <div style="margin-top:1rem"><button class="btn durazno" id="ir">Entrar como creadora</button></div><div id="msg"></div>
      <details style="margin-top:1.2rem"><summary style="cursor:pointer;font-weight:700">Generar huella de una clave nueva</summary>
        <p style="font-size:.9rem">Escribe tu nueva clave, copia la huella y pégala en <code>js/config.js</code> (campo <code>huellaClaveCreadora</code>).</p>
        <input id="nueva" type="text" placeholder="Nueva clave"><button class="btn chico" id="gen" style="margin-top:.5rem">Generar</button>
        <textarea id="huella" readonly style="min-height:70px;margin-top:.5rem;font-size:.8rem"></textarea>
      </details>`;
    $("#ir").onclick = async () => {
      const h = await Almacen.huella("creadora::" + $("#c").value);
      if (h !== CFG.huellaClaveCreadora) return $("#msg").innerHTML = `<div class="mensaje error">Clave incorrecta.</div>`;
      guardarSesion({ rol: "creadora" }); iniciarCreadora();
    };
    $("#c").onkeydown = e => { if (e.key === "Enter") $("#ir").click(); };
    $("#gen").onclick = async () => { const k = $("#nueva").value; if (k.length < 6) return toast("Usa al menos 6 caracteres."); $("#huella").value = await Almacen.huella("creadora::" + k); };
  }
}

// =====================================================================
//  ESTRUCTURA DEL JUGADOR: barra de menú
// =====================================================================
const MENU_JUGADOR = [
  ["inicio", "🏠 Inicio"], ["instrucciones", "📖 Instrucciones"], ["avatar", "🦉 Avatar"],
  ["contenidos", "📚 Contenidos"], ["juegos", "🎲 Juegos"], ["puntos", "⭐ Puntos"],
  ["ranking", "🏆 Ranking"], ["mapa", "🗺️ Mapa de progreso"], ["profe", "🍎 Eres profe, ¿cómo bajar esto al aula?"]
];

function pintarEstructura(menu, extraLado) {
  $("#app").innerHTML = `
  <header class="barra"><div class="interior">
    <span class="marca" id="marca">❦ ${esc(CFG.nombreJuego)}</span>
    <button class="hamburguesa" id="hamb" aria-label="Menú">☰</button>
    <nav class="menu" id="menu">
      ${menu.map(([id, t]) => `<button data-v="${id}" class="${id === "profe" ? "profe-btn" : ""}">${t}</button>`).join("")}
      <button id="musica-menu">🎵 Música</button>
      <button id="salir">🚪 Salir</button>
    </nav>
    <div class="lado">${extraLado || ""}</div>
  </div></header>
  <main class="contenedor" id="vista"></main>
  <div class="pie">❦ ${esc(CFG.nombreJuego)} · contenidos basados en el Cuadernillo de Lingüística General 2026 ❦</div>`;
  $("#hamb").onclick = () => $("#menu").classList.toggle("abierto");
  $("#salir").onclick = salir;
  $("#musica-menu").onclick = () => abrirMusica();
  $$("#menu button[data-v]").forEach(b => b.onclick = () => { $("#menu").classList.remove("abierto"); ir(b.dataset.v); });
  $("#marca").onclick = () => ir(sesion.rol === "creadora" ? "panel" : "inicio");
}
function marcarMenu(v) { $$("#menu button[data-v]").forEach(b => b.classList.toggle("activa", b.dataset.v === v)); }
function actualizarPildora() { const p = $("#pildora"); if (p && jugador) p.innerHTML = `⭐ ${jugador.puntos}`; const a = $("#mini-av"); if (a && jugador) a.innerHTML = avatarHTML(jugador.avatar, "mini"); }

function salir() {
  if (jugador) { registrar("Cerró sesión"); guardarJugador(); }
  jugador = null; guardarSesion(null); pintarPortada();
}

async function iniciarJuego(vista = "inicio") {
  if (!jugador) jugador = await Almacen.obtener(sesion.usuario);
  if (!jugador) { guardarSesion(null); return pintarPortada(); }
  pintarEstructura(MENU_JUGADOR, `<span class="pildora" id="pildora"></span><span id="mini-av"></span>`);
  actualizarPildora();
  ir(vista);
}

function ir(v, extra) {
  vistaActual = v; marcarMenu(v); window.scrollTo(0, 0);
  const vistas = {
    inicio: vInicio, instrucciones: vInstrucciones, avatar: vAvatar, contenidos: vContenidos, juegos: vJuegos,
    puntos: vPuntos, ranking: vRanking, mapa: vMapa, profe: vProfe, panel: vPanel, respuestas: vRespuestas
  };
  (vistas[v] || vInicio)(extra);
}

// ---------------------------------------------------------------------
//  INICIO
// ---------------------------------------------------------------------
function vInicio() {
  const pg = progresoGeneral(jugador);
  const cita = CITAS[new Date().getDate() % CITAS.length];
  const siguiente = UNIDADES.find(u => progresoUnidad(jugador, u.id).pct < 100) || UNIDADES[0];
  $("#vista").innerHTML = `
  <div class="tarjeta bienvenida">
    ${avatarHTML(jugador.avatar, "grande")}
    <div style="flex:1;min-width:240px">
      <span class="etiqueta">${esc(tituloDe(jugador))}</span>
      <h2>Hola, ${esc(jugador.nombre)}</h2>
      <p class="cita">«${esc(cita[0])}» — ${esc(cita[1])}</p>
      <div class="estadisticas">
        <div class="estadistica"><b>${jugador.puntos}</b>puntos para canjear</div>
        <div class="estadistica"><b>${jugador.puntosTotales}</b>puntos ganados</div>
        <div class="estadistica"><b>${pg.hechos}/${pg.total}</b>juegos superados</div>
        <div class="estadistica"><b>${pg.pct}%</b>del viaje</div>
      </div>
      <div class="fila" style="margin-top:1rem">
        <button class="btn" id="seguir">Continuar en la unidad ${siguiente.id} ✦</button>
        <button class="btn fantasma" id="ver-mapa">Ver mi mapa</button>
      </div>
    </div>
  </div>
  <div class="separador">❦ ❦ ❦</div>
  <h2>Las siete estaciones</h2>
  <div class="rejilla">
    ${UNIDADES.map(u => { const p = progresoUnidad(jugador, u.id); return `
      <div class="unidad-tarjeta" style="background:${u.color}" data-u="${u.id}">
        <span class="ico">${u.icono}</span>
        <div class="num">Unidad ${u.id} · ${esc(u.lugar)}</div>
        <h3>${esc(u.titulo)}</h3>
        <div style="font-size:.9rem">${esc(u.pregunta)}</div>
        <div class="barra-progreso"><span style="width:${p.pct}%"></span></div>
        <div style="font-size:.85rem;margin-top:.3rem">${p.hechos}/${p.total} juegos · ${estrellas(p.pct)}</div>
      </div>`; }).join("")}
  </div>`;
  $("#seguir").onclick = () => { unidadActual = siguiente.id; ir("juegos"); };
  $("#ver-mapa").onclick = () => ir("mapa");
  $$(".unidad-tarjeta").forEach(el => el.onclick = () => { unidadActual = Number(el.dataset.u); ir("juegos"); });
}

// ---------------------------------------------------------------------
//  INSTRUCCIONES
// ---------------------------------------------------------------------
function vInstrucciones() {
  $("#vista").innerHTML = `
  <div class="tarjeta contenido">
    <h2>📖 Cómo se juega</h2>
    <p class="cita">Un juego para estudiar de verdad: primero se lee, después se juega.</p>
    <h3>1. Elige tu avatar</h3>
    <p>En <b>Avatar</b> eliges a tu compañero de viaje (búho, gata, cisne, pingüino…). Es gratis y puedes cambiarlo cuando quieras.</p>
    <h3>2. Lee los contenidos</h3>
    <p>En <b>Contenidos</b> está cada unidad del cuadernillo, explicada con precisión, con tablas, recuadros «Ojo» y una síntesis final. Léela antes de jugar.</p>
    <h3>3. Juega por unidad</h3>
    <p>En <b>Juegos</b> cada unidad tiene varios juegos:</p>
    <ul>
      <li>📜 <b>Desafío del cuadernillo:</b> las preguntas de alternativas oficiales de la unidad.</li>
      <li>🗂️ <b>Clasificadores:</b> lees un caso y eliges la categoría correcta (funciones, variación, ramas…).</li>
      <li>🃏 <b>Memoramas:</b> das vuelta cartas para unir conceptos con definiciones.</li>
      <li>✒️ <b>Verdadero o falso</b> con explicación.</li>
      <li>✂️ <b>Tijeras de monemas:</b> cortas palabras en sus monemas.</li>
      <li>🖋️ <b>Escritorio del ensayista:</b> respondes las preguntas de desarrollo. Tu profesora las lee y puede comentarlas y darte puntos extra.</li>
    </ul>
    <h3>4. Gana puntos</h3>
    <ul>
      <li>Cada acierto nuevo vale <b>${CFG.puntosPorAcierto} puntos</b>.</li>
      <li>Puedes repetir los juegos todas las veces que quieras, pero <b>solo sumas puntos cuando superas tu mejor marca</b>. Así se premia aprender, no repetir.</li>
      <li>Cada respuesta de desarrollo con al menos ${CFG.palabrasMinimasDesarrollo} palabras vale <b>${CFG.puntosDesarrollo} puntos</b> (una vez por pregunta).</li>
      <li>Un juego se considera <b>superado</b> cuando logras al menos el 60 % de aciertos.</li>
    </ul>
    <h3>5. Canjea premios</h3>
    <p>En <b>Puntos</b> está la tienda: fondos, sombreros, lentes, objetos literarios, marcos y títulos. Después los equipas en <b>Avatar</b>.</p>
    <h3>6. Mira tu avance</h3>
    <p>El <b>Mapa de progreso</b> muestra tu viaje por las siete estaciones y la Gran Biblioteca final. El <b>Ranking</b> muestra los puntos ganados de todo el curso.</p>
    <h3>7. Concéntrate</h3>
    <p>Con el botón 🎵 puedes escuchar música de concentración: lluvia, piano suave, ruido marrón o cuencos.</p>
    <div class="ojo"><b>Ojo.</b> No compartas tu clave. Si la olvidas, pídele a tu profesora que te asigne una nueva.</div>
  </div>`;
}

// ---------------------------------------------------------------------
//  AVATAR
// ---------------------------------------------------------------------
function vAvatar() {
  const av = jugador.avatar;
  const tiene = (cat, id) => jugador.inventario.includes(cat + ":" + id);
  const ranuras = [["fondos", "fondo", "Fondo"], ["sombreros", "sombrero", "Sombrero"], ["gafas", "gafas", "Lentes"], ["objetos", "objeto", "Objeto"], ["marcos", "marco", "Marco"], ["titulos", "titulo", "Título"]];
  $("#vista").innerHTML = `
  <div class="tarjeta bienvenida">
    <div id="vista-av">${avatarHTML(av, "grande")}</div>
    <div style="flex:1">
      <h2>Tu avatar</h2>
      <span class="etiqueta">${esc(tituloDe(jugador))}</span>
      <p>${av.base ? "Puedes cambiar de compañero cuando quieras y equipar los premios que hayas canjeado." : "<b>Primero elige a tu compañero de viaje.</b> Después podrás vestirlo con premios."}</p>
      <button class="btn salvia" id="a-tienda">⭐ Ir a la tienda de premios</button>
    </div>
  </div>
  <div class="tarjeta"><h3>Compañero de viaje</h3><div class="selector">
    ${TIENDA.bases.map(b => `<div class="opcion ${av.base === b.id ? "elegida" : ""}" data-base="${b.id}"><span class="em">${b.em}</span><span class="nom">${esc(b.nom)}</span></div>`).join("")}
  </div></div>
  ${ranuras.map(([cat, slot, nom]) => {
    const propios = TIENDA[cat].filter(i => tiene(slotCat(cat), i.id));
    return `<div class="tarjeta"><h3>${nom}</h3><div class="selector">
      ${(slot !== "fondo" && slot !== "marco" && slot !== "titulo") ? `<div class="opcion ${!av[slot] ? "elegida" : ""}" data-slot="${slot}" data-id=""><span class="em">∅</span><span class="nom">Ninguno</span></div>` : ""}
      ${propios.map(i => `<div class="opcion ${av[slot] === i.id ? "elegida" : ""}" data-slot="${slot}" data-id="${i.id}">
        ${cat === "fondos" ? `<div class="muestra-fondo" style="background:${i.css}"></div>` : cat === "titulos" ? `<span class="em">🏷️</span>` : cat === "marcos" ? `<span class="em">🖼️</span>` : `<span class="em">${i.em}</span>`}
        <span class="nom">${esc(i.nom)}</span></div>`).join("") || ""}
      ${propios.length === 0 ? `<p style="color:var(--tinta-suave)">Aún no tienes premios de este tipo. ¡Canjéalos en la tienda!</p>` : ""}
    </div></div>`;
  }).join("")}`;
  $("#a-tienda").onclick = () => ir("puntos");
  $$("[data-base]").forEach(el => el.onclick = async () => {
    av.base = el.dataset.base; registrar("Eligió el avatar " + buscarItem("bases", av.base).nom);
    await guardarJugador(); actualizarPildora(); vAvatar(); toast("¡Avatar actualizado!");
  });
  $$("[data-slot]").forEach(el => el.onclick = async () => {
    av[el.dataset.slot] = el.dataset.id || null; await guardarJugador(); actualizarPildora(); vAvatar();
  });
}
// clave de inventario según categoría de la tienda
function slotCat(cat) { return { fondos: "fondo", sombreros: "sombrero", gafas: "gafas", objetos: "objeto", marcos: "marco", titulos: "titulo" }[cat]; }

// ---------------------------------------------------------------------
//  CONTENIDOS
// ---------------------------------------------------------------------
function vContenidos(uId) {
  if (uId) unidadActual = uId;
  const u = UNIDADES.find(x => x.id === unidadActual);
  const glos = GLOSARIO.filter(g => g[2] === u.id);
  $("#vista").innerHTML = `
  <div class="indice">${UNIDADES.map(x => `<button data-u="${x.id}" style="background:${x.id === u.id ? x.color : "#fff"}">${x.icono} Unidad ${x.id}</button>`).join("")}
    <button data-u="glos" style="background:#fff">📘 Glosario completo</button></div>
  <div class="cabecera-unidad" style="background:${u.color}">
    <div class="num" style="letter-spacing:.15em;text-transform:uppercase;font-size:.9rem">Unidad ${u.id} · ${esc(u.autor)}</div>
    <h2 style="margin:.2em 0">${u.icono} ${esc(u.titulo)}</h2>
    <p class="cita" style="color:var(--tinta)">${esc(u.pregunta)}</p>
  </div>
  <div class="tarjeta contenido">
    <p>${u.intro}</p>
    ${u.secciones.map((s, i) => `<details ${i === 0 ? "open" : ""}><summary>${esc(s.t)}</summary>${s.html}</details>`).join("")}
  </div>
  <div class="sintesis"><h3>✦ Síntesis de la unidad ${u.id}</h3><ul>${u.sintesis.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
  ${glos.length ? `<div class="tarjeta contenido" style="margin-top:1rem"><h3>Glosario de la unidad</h3><table><tbody>${glos.map(g => `<tr><td><b>${esc(g[0])}</b></td><td>${esc(g[1])}</td></tr>`).join("")}</tbody></table></div>` : ""}
  <div class="fila" style="justify-content:center;margin-top:1rem">
    ${u.id > 1 ? `<button class="btn fantasma" id="ant">← Unidad ${u.id - 1}</button>` : ""}
    <button class="btn rosa" id="jugar-u">🎲 Jugar la unidad ${u.id}</button>
    ${u.id < 7 ? `<button class="btn fantasma" id="sig">Unidad ${u.id + 1} →</button>` : ""}
  </div>`;
  $$(".indice button").forEach(b => b.onclick = () => b.dataset.u === "glos" ? vGlosario() : vContenidos(Number(b.dataset.u)));
  $("#jugar-u").onclick = () => ir("juegos");
  if ($("#ant")) $("#ant").onclick = () => { vContenidos(u.id - 1); window.scrollTo(0, 0); };
  if ($("#sig")) $("#sig").onclick = () => { vContenidos(u.id + 1); window.scrollTo(0, 0); };
  if (jugador) { const k = "leyo-u" + u.id; if (!jugador[k]) { jugador[k] = true; registrar("Leyó los contenidos de la unidad " + u.id); guardarJugador(); } }
}
function vGlosario() {
  $("#vista").innerHTML = `<div class="tarjeta contenido"><h2>📘 Glosario</h2>
    <input type="text" id="filtro" placeholder="Buscar concepto…">
    <table><thead><tr><th>Concepto</th><th>Definición</th><th>Unidad</th></tr></thead><tbody id="tg"></tbody></table>
    <button class="btn fantasma" id="volver">← Volver a los contenidos</button></div>`;
  const pintar = f => $("#tg").innerHTML = GLOSARIO.filter(g => (g[0] + g[1]).toLowerCase().includes(f.toLowerCase()))
    .map(g => `<tr><td><b>${esc(g[0])}</b></td><td>${esc(g[1])}</td><td>${g[2]}</td></tr>`).join("");
  pintar(""); $("#filtro").oninput = e => pintar(e.target.value);
  $("#volver").onclick = () => vContenidos();
}

// ---------------------------------------------------------------------
//  JUEGOS (lista)
// ---------------------------------------------------------------------
function vJuegos(uId) {
  if (uId) unidadActual = uId;
  const u = UNIDADES.find(x => x.id === unidadActual);
  const lista = JUEGOS[u.id].map(g => (g.unidad = u.id, g));
  const p = progresoUnidad(jugador, u.id);
  $("#vista").innerHTML = `
  <div class="indice">${UNIDADES.map(x => `<button data-u="${x.id}" style="background:${x.id === u.id ? x.color : "#fff"}">${x.icono} U${x.id}</button>`).join("")}
    <button data-u="final" style="background:#fff6e6">🏛️ Gran Biblioteca</button></div>
  <div class="cabecera-unidad" style="background:${u.color}">
    <div style="letter-spacing:.15em;text-transform:uppercase;font-size:.9rem">Unidad ${u.id} · ${esc(u.lugar)}</div>
    <h2 style="margin:.2em 0">${u.icono} ${esc(u.titulo)}</h2>
    <div class="barra-progreso"><span style="width:${p.pct}%"></span></div>
    <div style="font-size:.9rem;margin-top:.3rem">${p.hechos} de ${p.total} juegos superados ${estrellas(p.pct)} · <a href="#" id="leer">Leer primero los contenidos</a></div>
  </div>
  <div class="rejilla">${lista.map(g => {
    const r = jugador.juegos[g.id]; const tot = totalDeJuego(g);
    return `<div class="tarjeta juego-tarjeta">
      <span class="ico">${g.icono}</span><h3 style="margin:0">${esc(g.titulo)}</h3>
      <div style="font-size:.92rem">${esc(g.desc)}</div>
      <div class="estado">${r ? `Mejor marca: ${r.mejor}/${tot} · ${estrellas(100 * r.mejor / tot)}` : `${tot} ${g.tipo === "memorama" ? "pares" : "preguntas"} · sin jugar`}</div>
      <button class="btn chico" data-j="${g.id}">${r ? "Volver a jugar" : "Jugar"}</button></div>`;
  }).join("")}</div>`;
  $$(".indice button").forEach(b => b.onclick = () => b.dataset.u === "final" ? jugar("final") : vJuegos(Number(b.dataset.u)));
  $("#leer").onclick = e => { e.preventDefault(); ir("contenidos"); };
  $$("[data-j]").forEach(b => b.onclick = () => jugar(b.dataset.j));
}

// =====================================================================
//  MOTORES DE JUEGO
// =====================================================================
function jugar(id) {
  const g = buscarJuego(id); window.scrollTo(0, 0);
  ({ quiz: motorQuiz, clasificar: motorClasificar, vf: motorClasificar, memorama: motorMemorama, segmentar: motorSegmentar, desarrollo: motorDesarrollo })[g.tipo](g);
}
function cabeceraJuego(g) {
  const u = UNIDADES.find(x => x.id === g.unidad);
  return `<div class="fila" style="justify-content:space-between;margin-bottom:.6rem">
    <button class="btn fantasma chico" id="salir-juego">← Volver</button>
    <span class="etiqueta">${u ? `Unidad ${u.id} · ${esc(u.lugar)}` : "Desafío final"}</span></div>
    <h2>${g.icono} ${esc(g.titulo)}</h2><p style="margin-top:-.4rem">${esc(g.desc)}</p>`;
}
function enlazarSalida(g) { $("#salir-juego").onclick = () => g.id === "final" ? ir("mapa") : vJuegos(g.unidad); }

// --- Preguntas de alternativas ---
function motorQuiz(g) {
  const banco = g.id === "final" ? barajar(PREGUNTAS).slice(0, 20) : barajar(PREGUNTAS.filter(p => p.u === g.unidad));
  let i = 0, aciertos = 0;
  const pintar = () => {
    const q = banco[i];
    $("#vista").innerHTML = `<div class="zona-juego tarjeta">${cabeceraJuego(g)}
      <div class="contador"><span>Pregunta ${i + 1} de ${banco.length} · n.º ${q.n} del cuadernillo</span><span>Aciertos: ${aciertos}</span></div>
      <div class="pregunta">${esc(q.q)}</div>
      <div class="alternativas">${q.o.map((o, k) => `<button class="alternativa" data-k="${k}"><b>${"abcd"[k]})</b> ${esc(o)}</button>`).join("")}</div>
      <div id="retro"></div></div>`;
    enlazarSalida(g);
    $$(".alternativa").forEach(b => b.onclick = () => {
      const k = Number(b.dataset.k), ok = k === q.c; if (ok) aciertos++;
      $$(".alternativa").forEach(x => { x.disabled = true; if (Number(x.dataset.k) === q.c) x.classList.add("correcta"); });
      if (!ok) b.classList.add("incorrecta");
      $("#retro").innerHTML = `<div class="retro ${ok ? "bien" : "mal"}">${ok ? "✦ ¡Exacto!" : `La respuesta correcta es <b>${"abcd"[q.c]}) ${esc(q.o[q.c])}</b>. Repasa la unidad ${q.u} en Contenidos.`}
        <div style="margin-top:.6rem"><button class="btn chico" id="sig">${i + 1 < banco.length ? "Siguiente →" : "Ver resultado"}</button></div></div>`;
      $("#sig").onclick = () => { i++; i < banco.length ? pintar() : terminar(g, aciertos, banco.length); };
    });
  };
  pintar();
}

// --- Clasificar y Verdadero/Falso ---
function motorClasificar(g) {
  const cats = g.tipo === "vf" ? ["Verdadero", "Falso"] : g.categorias;
  const items = barajar(g.items.map(it => g.tipo === "vf" ? { t: it.t, c: it.v ? "Verdadero" : "Falso", e: it.e } : it));
  let i = 0, aciertos = 0;
  const pintar = () => {
    const it = items[i];
    $("#vista").innerHTML = `<div class="zona-juego tarjeta">${cabeceraJuego(g)}
      <div class="contador"><span>${i + 1} de ${items.length}</span><span>Aciertos: ${aciertos}</span></div>
      <div class="ficha">${esc(it.t)}</div>
      <div class="categorias">${cats.map(c => `<button class="alternativa" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div id="retro"></div></div>`;
    enlazarSalida(g);
    $$(".alternativa").forEach(b => b.onclick = () => {
      const ok = b.dataset.c === it.c; if (ok) aciertos++;
      $$(".alternativa").forEach(x => { x.disabled = true; if (x.dataset.c === it.c) x.classList.add("correcta"); });
      if (!ok) b.classList.add("incorrecta");
      $("#retro").innerHTML = `<div class="retro ${ok ? "bien" : "mal"}">${ok ? "✦ ¡Muy bien!" : `Era <b>${esc(it.c)}</b>.`} ${esc(it.e || "")}
        <div style="margin-top:.6rem"><button class="btn chico" id="sig">${i + 1 < items.length ? "Siguiente →" : "Ver resultado"}</button></div></div>`;
      $("#sig").onclick = () => { i++; i < items.length ? pintar() : terminar(g, aciertos, items.length); };
    });
  };
  pintar();
}

// --- Memorama ---
function motorMemorama(g) {
  const cartas = barajar(g.pares.flatMap((p, k) => [{ k, t: p[0] }, { k, t: p[1] }]));
  let abiertas = [], hechas = 0, intentos = 0, bloqueo = false;
  $("#vista").innerHTML = `<div class="zona-juego tarjeta" style="max-width:980px">${cabeceraJuego(g)}
    <div class="contador"><span id="m-info">Pares: 0 de ${g.pares.length}</span><span id="m-int">Intentos: 0</span></div>
    <div class="memorama">${cartas.map((c, i) => `<div class="carta" data-i="${i}"><div class="cara dorso">❦</div><div class="cara frente">${esc(c.t)}</div></div>`).join("")}</div></div>`;
  enlazarSalida(g);
  $$(".carta").forEach(el => el.onclick = () => {
    const i = Number(el.dataset.i);
    if (bloqueo || el.classList.contains("volteada")) return;
    el.classList.add("volteada"); abiertas.push(i);
    if (abiertas.length === 2) {
      intentos++; $("#m-int").textContent = "Intentos: " + intentos;
      const [a, b] = abiertas;
      if (cartas[a].k === cartas[b].k) {
        [a, b].forEach(x => $(`.carta[data-i="${x}"]`).classList.add("hecha")); abiertas = []; hechas++;
        $("#m-info").textContent = `Pares: ${hechas} de ${g.pares.length}`;
        if (hechas === g.pares.length) setTimeout(() => terminar(g, g.pares.length, g.pares.length, `Lo lograste en ${intentos} intentos.`), 700);
      } else {
        bloqueo = true;
        setTimeout(() => { [a, b].forEach(x => $(`.carta[data-i="${x}"]`).classList.remove("volteada")); abiertas = []; bloqueo = false; }, 1100);
      }
    }
  });
}

// --- Segmentar en monemas ---
function motorSegmentar(g) {
  const items = barajar(g.items); let i = 0, aciertos = 0;
  const pintar = () => {
    const it = items[i], letras = [...it.palabra];
    const correctos = new Set(); let acc = 0;
    it.corte.split("-").slice(0, -1).forEach(seg => { acc += [...seg].length; correctos.add(acc - 1); });
    const cortes = new Set();
    $("#vista").innerHTML = `<div class="zona-juego tarjeta">${cabeceraJuego(g)}
      <div class="contador"><span>Palabra ${i + 1} de ${items.length}</span><span>Aciertos: ${aciertos}</span></div>
      <p style="text-align:center">Toca entre las letras para poner o quitar un corte.</p>
      <div class="palabra-seg">${letras.map((l, k) => `<span class="letra">${esc(l)}</span>${k < letras.length - 1 ? `<span class="hueco" data-k="${k}"></span>` : ""}`).join("")}</div>
      <div style="text-align:center"><button class="btn" id="comprobar">Comprobar</button></div><div id="retro"></div></div>`;
    enlazarSalida(g);
    $$(".hueco").forEach(h => h.onclick = () => { const k = Number(h.dataset.k); cortes.has(k) ? cortes.delete(k) : cortes.add(k); h.classList.toggle("cortado"); });
    $("#comprobar").onclick = () => {
      const ok = cortes.size === correctos.size && [...cortes].every(k => correctos.has(k)); if (ok) aciertos++;
      $$(".hueco").forEach(h => { const k = Number(h.dataset.k); h.onclick = null; h.classList.remove("cortado"); if (correctos.has(k)) h.classList.add("debia"); });
      $("#comprobar").disabled = true;
      $("#retro").innerHTML = `<div class="retro ${ok ? "bien" : "mal"}">${ok ? "✦ ¡Corte perfecto!" : "No era así."} Segmentación: <b>${esc(it.corte)}</b>.<br>${esc(it.e)}
        <div style="margin-top:.6rem"><button class="btn chico" id="sig">${i + 1 < items.length ? "Siguiente →" : "Ver resultado"}</button></div></div>`;
      $("#sig").onclick = () => { i++; i < items.length ? pintar() : terminar(g, aciertos, items.length); };
    };
  };
  pintar();
}

// --- Preguntas de desarrollo ---
function motorDesarrollo(g) {
  const qs = DESARROLLO.filter(d => d.u === g.unidad);
  const pintar = () => {
    $("#vista").innerHTML = `<div class="zona-juego">
      <div class="tarjeta">${cabeceraJuego(g)}
      <p>Responde en 5 a 10 líneas, con un <b>ejemplo propio</b>. Al enviar verás la pauta del cuadernillo. Tu profesora lee tus respuestas y puede comentarlas.</p></div>
      ${qs.map(q => { const r = jugador.desarrollo[q.n]; return `<div class="tarjeta">
        <span class="etiqueta">Pregunta ${q.n} (D)</span>
        <div class="pregunta" style="font-size:1.3rem">${esc(q.q)}</div>
        <textarea data-n="${q.n}" placeholder="Escribe tu respuesta…">${esc(r?.texto || "")}</textarea>
        <div class="fila" style="margin-top:.5rem"><button class="btn chico" data-enviar="${q.n}">${r ? "Actualizar respuesta" : "Enviar respuesta"}</button>
        <span style="font-size:.85rem;color:var(--tinta-suave)" id="cont-${q.n}"></span></div>
        ${r ? `<div class="nota"><b>Pauta del cuadernillo:</b> ${esc(q.pauta)}</div>` : ""}
        ${r?.comentario ? `<div class="ojo"><b>Comentario de tu profesora:</b> ${esc(r.comentario)}${r.bonus ? ` <b>(+${r.bonus} puntos)</b>` : ""}</div>` : ""}
      </div>`; }).join("")}</div>`;
    enlazarSalida(g);
    $$("textarea[data-n]").forEach(t => { const f = () => $("#cont-" + t.dataset.n).textContent = palabras(t.value) + " palabras"; t.oninput = f; f(); });
    $$("[data-enviar]").forEach(b => b.onclick = async () => {
      const n = Number(b.dataset.enviar), texto = $(`textarea[data-n="${n}"]`).value.trim();
      if (palabras(texto) < 5) return toast("Escribe una respuesta antes de enviar.");
      const previo = jugador.desarrollo[n];
      jugador.desarrollo[n] = { ...(previo || {}), texto, fecha: new Date().toISOString(), u: g.unidad };
      let gan = 0;
      if (!previo?.premiado && palabras(texto) >= CFG.palabrasMinimasDesarrollo) { gan = CFG.puntosDesarrollo; jugador.desarrollo[n].premiado = true; jugador.puntos += gan; jugador.puntosTotales += gan; }
      registrar(`Respondió la pregunta de desarrollo ${n}`, gan);
      const resp = qs.filter(q => jugador.desarrollo[q.n]).length;
      jugador.juegos[g.id] = { mejor: resp, total: qs.length, intentos: (jugador.juegos[g.id]?.intentos || 0) + 1, fecha: new Date().toISOString() };
      await guardarJugador(); actualizarPildora();
      toast(gan ? `¡Respuesta enviada! +${gan} puntos` : palabras(texto) < CFG.palabrasMinimasDesarrollo && !previo?.premiado ? `Guardada. Con ${CFG.palabrasMinimasDesarrollo} palabras o más ganas puntos.` : "Respuesta guardada.");
      pintar();
    });
  };
  pintar();
}
const palabras = t => (t.trim().match(/\S+/g) || []).length;

// --- Resultado y puntos ---
async function terminar(g, aciertos, total, extra = "") {
  const r = jugador.juegos[g.id] || { mejor: 0, total, intentos: 0 };
  const mejora = Math.max(0, aciertos - r.mejor);
  const gan = mejora * CFG.puntosPorAcierto;
  jugador.juegos[g.id] = { mejor: Math.max(r.mejor, aciertos), total, intentos: r.intentos + 1, ultimo: aciertos, fecha: new Date().toISOString() };
  jugador.puntos += gan; jugador.puntosTotales += gan;
  registrar(`Jugó «${g.titulo}»${g.unidad ? " (U" + g.unidad + ")" : ""}: ${aciertos}/${total}`, gan);
  await guardarJugador(); actualizarPildora();
  const pct = Math.round(100 * aciertos / total);
  const frase = pct >= 90 ? "¡Brillante! Saussure estaría orgulloso." : pct >= 60 ? "¡Superado! Vas muy bien." : "Buen intento. Relee la unidad y vuelve a intentarlo.";
  $("#vista").innerHTML = `<div class="zona-juego tarjeta resultado">
    <div class="estrellas">${estrellas(pct)}</div>
    <div class="grande">${aciertos} / ${total}</div>
    <p class="cita">${frase} ${esc(extra)}</p>
    <p>${gan ? `Ganaste <b>${gan} puntos</b> por superar tu mejor marca.` : "No sumaste puntos nuevos porque no superaste tu mejor marca. ¡Inténtalo otra vez!"}</p>
    <div class="fila" style="justify-content:center">
      <button class="btn" id="otra">Jugar de nuevo</button>
      ${g.unidad ? `<button class="btn rosa" id="volver">Juegos de la unidad ${g.unidad}</button><button class="btn fantasma" id="leer">Repasar contenidos</button>` : ""}
      <button class="btn salvia" id="mapa">Ver mapa</button>
    </div></div>`;
  $("#otra").onclick = () => jugar(g.id);
  if ($("#volver")) $("#volver").onclick = () => vJuegos(g.unidad);
  if ($("#leer")) $("#leer").onclick = () => { unidadActual = g.unidad; ir("contenidos"); };
  $("#mapa").onclick = () => ir("mapa");
}

// ---------------------------------------------------------------------
//  PUNTOS Y TIENDA
// ---------------------------------------------------------------------
let catTienda = "fondos";
function vPuntos() {
  const tiene = (cat, id) => jugador.inventario.includes(slotCat(cat) + ":" + id);
  const hist = (jugador.actividad || []).filter(a => a.p).slice(0, 25);
  $("#vista").innerHTML = `
  <div class="rejilla" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
    <div class="tarjeta" style="text-align:center"><div style="font-size:2.2rem">⭐</div><h2 style="margin:0">${jugador.puntos}</h2>puntos para canjear</div>
    <div class="tarjeta" style="text-align:center"><div style="font-size:2.2rem">🏅</div><h2 style="margin:0">${jugador.puntosTotales}</h2>puntos ganados en total (cuentan para el ranking)</div>
    <div class="tarjeta" style="text-align:center"><div style="font-size:2.2rem">🎁</div><h2 style="margin:0">${jugador.inventario.length}</h2>premios en tu colección</div>
  </div>
  <div class="tarjeta"><h2>🛍️ Tienda de premios</h2>
    <p>Canjear no te quita puestos en el ranking: el ranking usa los puntos ganados en total.</p>
    <div class="indice">${CATEGORIAS_TIENDA.map(([c, n, e]) => `<button data-cat="${c}" style="background:${c === catTienda ? "var(--lavanda)" : "#fff"}">${e} ${n}</button>`).join("")}</div>
    <div class="selector">${TIENDA[catTienda].map(i => {
      const propio = tiene(catTienda, i.id);
      return `<div class="opcion ${propio ? "elegida" : jugador.puntos < i.precio ? "bloqueada" : ""}">
        ${catTienda === "fondos" ? `<div class="muestra-fondo" style="background:${i.css}"></div>` : catTienda === "titulos" ? `<span class="em">🏷️</span>` : catTienda === "marcos" ? `<span class="em">🖼️</span>` : `<span class="em">${i.em}</span>`}
        <span class="nom">${esc(i.nom)}</span><span class="precio">${propio ? "✓ Es tuyo" : i.precio + " ⭐"}</span>
        ${propio ? "" : `<button class="btn chico" style="margin-top:.4rem" data-comprar="${i.id}" ${jugador.puntos < i.precio ? "disabled" : ""}>Canjear</button>`}
      </div>`; }).join("")}</div>
  </div>
  <div class="tarjeta"><h3>Historial de puntos</h3>
    ${hist.length ? `<table class="tabla"><tbody>${hist.map(a => `<tr><td>${fecha(a.f)}</td><td>${esc(a.t)}</td><td><b>${a.p > 0 ? "+" : ""}${a.p}</b></td></tr>`).join("")}</tbody></table>` : "<p>Aún no ganas puntos. ¡Ve a Juegos!</p>"}
  </div>`;
  $$("[data-cat]").forEach(b => b.onclick = () => { catTienda = b.dataset.cat; vPuntos(); });
  $$("[data-comprar]").forEach(b => b.onclick = async () => {
    const it = buscarItem(catTienda, b.dataset.comprar);
    if (jugador.puntos < it.precio) return;
    jugador.puntos -= it.precio; jugador.inventario.push(slotCat(catTienda) + ":" + it.id);
    jugador.avatar[slotCat(catTienda)] = it.id; // se equipa al tiro
    registrar(`Canjeó «${it.nom}»`, -it.precio);
    await guardarJugador(); actualizarPildora(); toast(`¡${it.nom} es tuyo y ya lo tienes puesto!`); vPuntos();
  });
}

// ---------------------------------------------------------------------
//  RANKING
// ---------------------------------------------------------------------
async function vRanking() {
  $("#vista").innerHTML = `<div class="tarjeta"><p>Cargando ranking…</p></div>`;
  let todos = [];
  try { todos = (await Almacen.listar()).sort((a, b) => b.puntosTotales - a.puntosTotales); }
  catch (e) { return $("#vista").innerHTML = `<div class="tarjeta"><div class="mensaje error">No se pudo cargar el ranking: ${esc(e.message)}</div></div>`; }
  const top = todos.slice(0, 3);
  const alturas = [150, 115, 90], colores = ["#f4e7c6", "#e9e0f7", "#f8d9b5"], orden = [1, 0, 2];
  $("#vista").innerHTML = `<div class="tarjeta"><h2>🏆 Ranking del curso</h2>
    <p>Ordenado por puntos ganados en total. ${Almacen.modo() === "local" ? "<i>(Modo local: solo aparecen quienes jugaron en este navegador.)</i>" : ""}</p>
    <div class="podio">${orden.filter(k => top[k]).map(k => `<div class="lugar">
      ${avatarHTML(top[k].avatar, "mediano")}<b>${esc(top[k].nombre)}</b><span style="font-size:.85rem">${top[k].puntosTotales} pts</span>
      <div class="peana" style="height:${alturas[k]}px;background:${colores[k]}">${k + 1}</div></div>`).join("")}</div>
    <table class="tabla"><thead><tr><th>#</th><th></th><th>Jugador</th><th>Título</th><th>Puntos</th><th>Viaje</th></tr></thead><tbody>
    ${todos.map((j, k) => `<tr class="${jugador && j.usuario === jugador.usuario ? "yo" : ""}"><td>${k + 1}</td><td>${avatarHTML(j.avatar, "mini")}</td>
      <td><b>${esc(j.nombre)}</b><br><span style="font-size:.8rem;color:var(--tinta-suave)">@${esc(j.usuario)}</span></td>
      <td>${esc(tituloDe(j))}</td><td><b>${j.puntosTotales}</b></td><td>${progresoGeneral(j).pct}%</td></tr>`).join("")}
    </tbody></table></div>`;
}

// ---------------------------------------------------------------------
//  MAPA DE PROGRESO
// ---------------------------------------------------------------------
function mapaSVG(j) {
  const P = [[130, 580], [420, 600], [730, 560], [680, 360], [400, 380], [140, 250], [380, 110], [700, 140]];
  const datos = UNIDADES.map(u => ({ u, p: progresoUnidad(j, u.id) }));
  const fin = j.juegos.final;
  const actual = datos.findIndex(d => d.p.pct < 100);
  const pos = actual === -1 ? 7 : actual;
  let camino = `M ${P[0][0]} ${P[0][1]}`;
  for (let k = 1; k < P.length; k++) { const [x0, y0] = P[k - 1], [x1, y1] = P[k]; camino += ` Q ${(x0 + x1) / 2 + (k % 2 ? 60 : -60)} ${(y0 + y1) / 2 + (k % 2 ? 40 : -40)} ${x1} ${y1}`; }
  const deco = [[40, 60, "✦"], [850, 55, "✧"], [560, 245, "❦"], [860, 470, "✦"], [30, 440, "✧"], [240, 45, "✦"], [585, 705, "🌊"], [860, 705, "🐧"], [850, 300, "🏔️"], [565, 510, "🍃"]];
  return `<svg viewBox="0 0 900 720" role="img" aria-label="Mapa de progreso">
    <defs><linearGradient id="pergamino" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f6ecdb"/></linearGradient></defs>
    <rect x="5" y="5" width="890" height="710" rx="28" fill="url(#pergamino)" stroke="#e7dfd2" stroke-width="3"/>
    ${deco.map(([x, y, t]) => `<text x="${x}" y="${y}" font-size="26" fill="#c8a96a" opacity=".7">${t}</text>`).join("")}
    <path d="${camino}" fill="none" stroke="#c9b8e8" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 18"/>
    ${P.map(([x, y], k) => {
      const esFinal = k === 7;
      const d = datos[k];
      const color = esFinal ? "#f4e7c6" : d.u.color;
      const pct = esFinal ? (fin ? Math.round(100 * fin.mejor / fin.total) : 0) : d.p.pct;
      const nombre = esFinal ? "La Gran Biblioteca" : d.u.lugar;
      const icono = esFinal ? "🏛️" : d.u.icono;
      const arco = 2 * Math.PI * 50, lleno = arco * pct / 100;
      return `<g class="estacion" data-k="${k}">
        <circle class="fondo" cx="${x}" cy="${y}" r="44" fill="${color}" stroke="#fff" stroke-width="5"/>
        <circle cx="${x}" cy="${y}" r="50" fill="none" stroke="#e7dfd2" stroke-width="6"/>
        ${pct > 0 ? `<circle cx="${x}" cy="${y}" r="50" fill="none" stroke="#9b88c4" stroke-width="6" stroke-linecap="round"
          stroke-dasharray="${lleno} ${arco}" transform="rotate(-90 ${x} ${y})"/>` : ""}
        <text x="${x}" y="${y + 12}" text-anchor="middle" font-size="34">${icono}</text>
        <text x="${x}" y="${y + 74}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="19" font-weight="700" fill="#4a4458" paint-order="stroke" stroke="#fdf6ea" stroke-width="7">${esFinal ? "" : "U" + d.u.id + " · "}${nombre}</text>
        <text x="${x}" y="${y + 94}" text-anchor="middle" font-size="15" fill="#7a7189" paint-order="stroke" stroke="#fdf6ea" stroke-width="6">${pct}% ${estrellas(pct)}</text>
      </g>`;
    }).join("")}
    <g transform="translate(${P[pos][0] + 52} ${P[pos][1] - 52})">
      <circle r="26" fill="#fff" stroke="#c8a96a" stroke-width="3"/>
      <text y="10" text-anchor="middle" font-size="30">${(buscarItem("bases", j.avatar.base) || { em: "❔" }).em}</text>
    </g>
  </svg>`;
}
function vMapa() {
  const pg = progresoGeneral(jugador);
  $("#vista").innerHTML = `<div class="tarjeta"><h2>🗺️ Mapa de progreso de ${esc(jugador.nombre)}</h2>
    <p>Tu avatar está en la primera estación que aún no completas. Cada anillo se llena con los juegos superados (60 % o más). Toca una estación para ir a sus juegos.</p>
    <div class="barra-progreso" style="background:#eee"><span style="width:${pg.pct}%"></span></div>
    <p style="font-size:.9rem">${pg.hechos} de ${pg.total} juegos superados · ${pg.pct}% del viaje</p>
    <div class="mapa">${mapaSVG(jugador)}</div></div>`;
  $$(".estacion").forEach(el => el.onclick = () => { const k = Number(el.dataset.k); k === 7 ? jugar("final") : vJuegos(k + 1); });
}

// ---------------------------------------------------------------------
//  ERES PROFE
// ---------------------------------------------------------------------
function vProfe() {
  $("#vista").innerHTML = `
  <div class="cabecera-unidad" style="background:var(--durazno)"><h2>🍎 Eres profe, ¿cómo bajar esto al aula?</h2>
    <p class="cita" style="color:var(--tinta)">Ideas para llevar la lingüística a una sala de clases chilena, basadas en investigación didáctica y en el currículum nacional.</p></div>
  <div class="tarjeta contenido"><h3>Seis principios</h3>
    ${PROFE.principios.map(p => `<details open><summary>${esc(p.t)}</summary><p>${p.html}</p></details>`).join("")}</div>
  <div class="tarjeta contenido"><h3>Ideas por unidad</h3>
    ${UNIDADES.map(u => `<details><summary>${u.icono} Unidad ${u.id}: ${esc(u.titulo)}</summary><ul>${PROFE.unidades[u.id].map(t => `<li>${t}</li>`).join("")}</ul></details>`).join("")}</div>
  <div class="tarjeta"><h3>Fuentes consultadas</h3><ul>${PROFE.fuentes.map(([t, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul></div>`;
}

// =====================================================================
//  PANEL DE LA CREADORA
// =====================================================================
const MENU_CREADORA = [["panel", "👩‍🏫 Panel de jugadores"], ["respuestas", "🖋️ Respuestas de desarrollo"], ["ranking", "🏆 Ranking"], ["contenidos", "📚 Contenidos"], ["profe", "🍎 Eres profe, ¿cómo bajar esto al aula?"]];
function iniciarCreadora() { jugador = null; pintarEstructura(MENU_CREADORA, `<span class="pildora">👩‍🏫 Creadora</span>`); ir("panel"); }

async function vPanel() {
  $("#vista").innerHTML = `<div class="tarjeta"><p>Cargando jugadores…</p></div>`;
  let todos;
  try { todos = (await Almacen.listar()).sort((a, b) => a.nombre.localeCompare(b.nombre)); }
  catch (e) { return $("#vista").innerHTML = `<div class="tarjeta"><div class="mensaje error">${esc(e.message)}</div></div>`; }
  const totalPts = todos.reduce((s, j) => s + j.puntosTotales, 0);
  const pend = todos.reduce((s, j) => s + Object.values(j.desarrollo || {}).filter(d => !d.comentario).length, 0);
  $("#vista").innerHTML = `
  <div class="rejilla" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
    <div class="tarjeta" style="text-align:center"><h2 style="margin:0">${todos.length}</h2>jugadores registrados</div>
    <div class="tarjeta" style="text-align:center"><h2 style="margin:0">${totalPts}</h2>puntos ganados por el curso</div>
    <div class="tarjeta" style="text-align:center"><h2 style="margin:0">${pend}</h2>respuestas de desarrollo sin comentar</div>
  </div>
  <div class="tarjeta">
    <div class="fila" style="justify-content:space-between"><h2 style="margin:0">👩‍🏫 Jugadores</h2>
      <div class="fila"><button class="btn chico salvia" id="csv">⬇️ Descargar CSV</button><button class="btn chico fantasma" id="recargar">↻ Actualizar</button></div></div>
    <p style="font-size:.9rem">Modo de datos: <b>${Almacen.modo() === "nube" ? "nube (Firebase): ves a todos los jugadores" : "local: solo ves a quienes jugaron en este navegador. Configura Firebase para ver a todo el curso (README, paso 4)."}</b></p>
    <input type="text" id="buscar" placeholder="Buscar por nombre o usuario…" style="margin-bottom:.8rem">
    <div style="overflow-x:auto"><table class="tabla"><thead><tr><th></th><th>Nombre</th><th>Puntos (total / disp.)</th><th>Viaje</th>
      ${UNIDADES.map(u => `<th title="${esc(u.titulo)}">U${u.id}</th>`).join("")}<th>Desarrollo</th><th>Último ingreso</th><th></th></tr></thead>
      <tbody id="filas"></tbody></table></div>
  </div>`;
  const pintarFilas = f => $("#filas").innerHTML = todos.filter(j => (j.nombre + j.usuario).toLowerCase().includes(f.toLowerCase())).map(j => `
    <tr><td>${avatarHTML(j.avatar, "mini")}</td><td><b>${esc(j.nombre)}</b><br><span style="font-size:.8rem">@${esc(j.usuario)}</span></td>
    <td>${j.puntosTotales} / ${j.puntos}</td><td>${progresoGeneral(j).pct}%</td>
    ${UNIDADES.map(u => `<td>${progresoUnidad(j, u.id).pct}%</td>`).join("")}
    <td>${Object.keys(j.desarrollo || {}).length}</td><td style="font-size:.85rem">${fecha(j.ultimo)}</td>
    <td><button class="btn chico" data-ver="${esc(j.usuario)}">Ver todo</button></td></tr>`).join("") || `<tr><td colspan="14">Aún no hay jugadores.</td></tr>`;
  pintarFilas(""); $("#buscar").oninput = e => pintarFilas(e.target.value);
  $("#recargar").onclick = vPanel;
  $("#csv").onclick = () => descargarCSV(todos);
  $("#filas").onclick = e => { const b = e.target.closest("[data-ver]"); if (b) verJugador(todos.find(j => j.usuario === b.dataset.ver)); };
}

function descargarCSV(todos) {
  const cab = ["nombre", "usuario", "puntos_totales", "puntos_disponibles", "viaje_pct", ...UNIDADES.map(u => "U" + u.id + "_pct"), "respuestas_desarrollo", "creado", "ultimo_ingreso"];
  const filas = todos.map(j => [j.nombre, j.usuario, j.puntosTotales, j.puntos, progresoGeneral(j).pct, ...UNIDADES.map(u => progresoUnidad(j, u.id).pct), Object.keys(j.desarrollo || {}).length, j.creado, j.ultimo]);
  const csv = [cab, ...filas].map(f => f.map(v => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  a.download = "jugadores-linguistica.csv"; a.click();
}

function verJugador(j) {
  const fondo = document.createElement("div"); fondo.className = "modal-fondo";
  const juegos = todosLosJuegos().concat([JUEGO_FINAL]);
  const pintar = () => {
    fondo.innerHTML = `<div class="modal">
      <div class="fila" style="justify-content:space-between"><div class="fila">${avatarHTML(j.avatar, "mediano")}
        <div><h2 style="margin:0">${esc(j.nombre)}</h2>@${esc(j.usuario)} · ${esc(tituloDe(j))}<br>
        <span style="font-size:.9rem">Registrado: ${fecha(j.creado)} · Último ingreso: ${fecha(j.ultimo)}</span></div></div>
        <button class="btn fantasma chico" id="cerrar">✕ Cerrar</button></div>
      <div class="estadisticas" style="margin:1rem 0">
        <div class="estadistica"><b>${j.puntosTotales}</b>ganados</div><div class="estadistica"><b>${j.puntos}</b>disponibles</div>
        <div class="estadistica"><b>${progresoGeneral(j).pct}%</b>del viaje</div><div class="estadistica"><b>${j.inventario.length}</b>premios</div></div>
      <div class="mapa" style="max-width:640px">${mapaSVG(j)}</div>
      <h3>Resultados por juego</h3>
      <div style="overflow-x:auto"><table class="tabla"><thead><tr><th>Unidad</th><th>Juego</th><th>Mejor</th><th>Último</th><th>Intentos</th><th>Fecha</th></tr></thead><tbody>
      ${juegos.filter(g => j.juegos[g.id]).map(g => { const r = j.juegos[g.id]; return `<tr><td>${g.unidad || "Final"}</td><td>${esc(g.titulo)}</td><td>${r.mejor}/${r.total}</td><td>${r.ultimo ?? "—"}</td><td>${r.intentos}</td><td>${fecha(r.fecha)}</td></tr>`; }).join("") || `<tr><td colspan="6">Aún no juega.</td></tr>`}
      </tbody></table></div>
      <h3>Respuestas de desarrollo</h3>
      ${Object.keys(j.desarrollo || {}).length ? Object.entries(j.desarrollo).sort((a, b) => a[0] - b[0]).map(([n, d]) => {
        const q = DESARROLLO.find(x => x.n == n);
        return `<div class="tarjeta"><span class="etiqueta">Pregunta ${n} · Unidad ${q?.u}</span> <span style="font-size:.85rem">${fecha(d.fecha)}</span>
          <p><b>${esc(q?.q)}</b></p><div class="respuesta-d">${esc(d.texto)}</div>
          <div class="nota" style="font-size:.9rem"><b>Pauta:</b> ${esc(q?.pauta)}</div>
          <label>Comentario para el jugador</label><textarea data-com="${n}" style="min-height:70px">${esc(d.comentario || "")}</textarea>
          <div class="fila" style="margin-top:.4rem"><label style="margin:0">Puntos extra</label><input type="text" data-bon="${n}" value="${d.bonus || 0}" style="width:90px">
          <button class="btn chico" data-guardar="${n}">Guardar comentario</button></div></div>`;
      }).join("") : "<p>Sin respuestas todavía.</p>"}
      <h3>Actividad reciente</h3>
      <div style="max-height:260px;overflow:auto"><table class="tabla"><tbody>${(j.actividad || []).slice(0, 120).map(a => `<tr><td style="font-size:.85rem;white-space:nowrap">${fecha(a.f)}</td><td>${esc(a.t)}</td><td>${a.p ? (a.p > 0 ? "+" : "") + a.p : ""}</td></tr>`).join("")}</tbody></table></div>
      <h3>Administración</h3>
      <div class="fila"><input type="text" id="nuevaclave" placeholder="Nueva clave para el jugador" style="max-width:260px"><button class="btn chico durazno" id="reset">Asignar clave</button>
      <button class="btn chico peligro" id="borrar">Eliminar jugador</button></div>
    </div>`;
    $("#cerrar", fondo).onclick = () => { fondo.remove(); vPanel(); };
    $$("[data-guardar]", fondo).forEach(b => b.onclick = async () => {
      const n = b.dataset.guardar, d = j.desarrollo[n];
      const bonus = Math.max(0, parseInt($(`[data-bon="${n}"]`, fondo).value, 10) || 0);
      const dif = bonus - (d.bonus || 0);
      d.comentario = $(`[data-com="${n}"]`, fondo).value.trim(); d.bonus = bonus;
      j.puntos += dif; j.puntosTotales += dif;
      j.actividad.unshift({ f: new Date().toISOString(), t: `La profesora comentó su respuesta ${n}`, p: dif });
      await Almacen.guardar(j); toast("Comentario guardado"); pintar();
    });
    $("#reset", fondo).onclick = async () => {
      const c = $("#nuevaclave", fondo).value; if (c.length < 4) return toast("Mínimo 4 caracteres.");
      j.huella = await Almacen.huella(j.usuario + "::" + c); await Almacen.guardar(j); toast("Clave asignada. Entrégasela al jugador.");
    };
    $("#borrar", fondo).onclick = async () => {
      const ok = window.prompt(`Para eliminar a ${j.nombre} y todo su avance, escribe su usuario: ${j.usuario}`);
      if (ok === j.usuario) { await Almacen.borrar(j.usuario); fondo.remove(); toast("Jugador eliminado"); vPanel(); }
    };
  };
  pintar(); document.body.appendChild(fondo);
}

async function vRespuestas() {
  $("#vista").innerHTML = `<div class="tarjeta"><p>Cargando…</p></div>`;
  const todos = await Almacen.listar();
  const lista = [];
  todos.forEach(j => Object.entries(j.desarrollo || {}).forEach(([n, d]) => lista.push({ j, n: Number(n), d })));
  lista.sort((a, b) => (a.d.comentario ? 1 : 0) - (b.d.comentario ? 1 : 0) || new Date(b.d.fecha) - new Date(a.d.fecha));
  $("#vista").innerHTML = `<div class="tarjeta"><h2>🖋️ Respuestas de desarrollo</h2>
    <p>Primero aparecen las que aún no comentas. Toca «Abrir jugador» para comentar y dar puntos extra.</p>
    <select id="fu"><option value="">Todas las unidades</option>${UNIDADES.map(u => `<option value="${u.id}">Unidad ${u.id}</option>`).join("")}</select></div>
    <div id="lista-r"></div>`;
  const pintar = fu => $("#lista-r").innerHTML = lista.filter(x => !fu || DESARROLLO.find(q => q.n === x.n)?.u == fu).map(x => {
    const q = DESARROLLO.find(q => q.n === x.n);
    return `<div class="tarjeta"><div class="fila" style="justify-content:space-between"><span><b>${esc(x.j.nombre)}</b> · Pregunta ${x.n} (U${q?.u}) · ${fecha(x.d.fecha)}</span>
      <span>${x.d.comentario ? '<span class="etiqueta">✓ comentada</span>' : '<span class="etiqueta" style="background:#fdf0f2">pendiente</span>'}</span></div>
      <p style="font-size:.92rem"><i>${esc(q?.q)}</i></p><div class="respuesta-d">${esc(x.d.texto)}</div>
      <button class="btn chico" data-u="${esc(x.j.usuario)}">Abrir jugador</button></div>`;
  }).join("") || `<div class="tarjeta">No hay respuestas todavía.</div>`;
  pintar(""); $("#fu").onchange = e => pintar(e.target.value);
  $("#lista-r").onclick = e => { const b = e.target.closest("[data-u]"); if (b) verJugador(todos.find(j => j.usuario === b.dataset.u)); };
}

// =====================================================================
//  MÚSICA (panel)
// =====================================================================
function abrirMusica() {
  const panel = $("#musica-panel"); panel.classList.toggle("oculto");
  const actual = Musica.actual();
  panel.innerHTML = `<div class="fila" style="justify-content:space-between"><b style="font-family:var(--serif);font-size:1.25rem">🎵 Música para concentrarse</b><button class="btn chico fantasma" id="m-cerrar">✕</button></div>
    <div style="display:grid;gap:.4rem;margin:.6rem 0">${Object.entries(Musica.MODOS).map(([k, m]) => `<button class="alternativa" data-m="${k}" style="${actual === k ? "background:#f3eefb;border-color:var(--lavanda-osc)" : ""}">${actual === k ? "▶ " : ""}${m.nombre}</button>`).join("")}</div>
    <label>Volumen</label><input type="range" id="m-vol" min="0" max="1" step="0.05" value="${window._vol ?? 0.5}">
    <button class="btn chico rosa" id="m-stop" style="margin-top:.6rem;width:100%">⏹ Detener</button>
    <p style="font-size:.78rem;color:var(--tinta-suave);margin:.5rem 0 0">Sonidos generados en tu navegador, sin anuncios ni internet.</p>`;
  $("#m-cerrar").onclick = () => panel.classList.add("oculto");
  $$("[data-m]", panel).forEach(b => b.onclick = () => { Musica.tocar(b.dataset.m); $("#musica-boton").classList.add("sonando"); panel.classList.add("oculto"); abrirMusica(); });
  $("#m-vol").oninput = e => { window._vol = Number(e.target.value); Musica.volumen(window._vol); };
  $("#m-stop").onclick = () => { Musica.detener(); $("#musica-boton").classList.remove("sonando"); panel.classList.add("oculto"); abrirMusica(); };
}

// =====================================================================
//  ARRANQUE
// =====================================================================
function cargarScript(src) { return new Promise((ok, mal) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s); }); }

(async function arrancar() {
  $("#musica-boton").onclick = abrirMusica;
  if (CFG.firebase) {
    try {
      await cargarScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
      await cargarScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js");
    } catch (e) { console.error("No se pudo cargar Firebase", e); }
  }
  await Almacen.iniciar();
  if (sesion?.rol === "creadora") iniciarCreadora();
  else if (sesion?.rol === "jugador") iniciarJuego();
  else pintarPortada();
})();
