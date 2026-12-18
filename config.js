// =====================================================================
//  CONFIGURACIÓN  ·  Este es el único archivo que necesitas editar.
// =====================================================================

window.CONFIG = {
  // Nombre que aparece en la portada y en la barra de menú
  nombreJuego: "Lingüística en Juego",
  subtitulo: "Lingüística General 2026 · Pedagogía en Castellano · UMAG",

  // ---------------------------------------------------------------
  //  CLAVE ÚNICA DE LA CREADORA
  //  Aquí NO se guarda tu clave, sino su «huella» cifrada (SHA-256).
  //  Clave inicial: Saussure2026  →  CÁMBIALA antes de publicar.
  //  Para cambiarla: entra a la pestaña «Creadora» de la portada,
  //  usa «Generar huella de una clave nueva», copia el resultado
  //  y pégalo aquí, entre las comillas.
  // ---------------------------------------------------------------
  huellaClaveCreadora: "3ba2c8065d162938278adda02cb8fe4ee7a9ba9a2e154e7a1b5da7a3edf4ebdc",

  // Puntos que gana un jugador por cada acierto nuevo
  puntosPorAcierto: 10,
  // Puntos por enviar una respuesta de desarrollo (mínimo de palabras)
  puntosDesarrollo: 15,
  palabrasMinimasDesarrollo: 40,

  // ---------------------------------------------------------------
  //  BASE DE DATOS COMPARTIDA (Firebase) · OPCIONAL PERO RECOMENDADO
  //  Sin Firebase, cada computador guarda sus propios jugadores y tú
  //  solo verías a quienes jugaron en TU navegador.
  //  Con Firebase, todos los jugadores quedan en la nube y tú los ves
  //  a todos desde cualquier lugar. Pega aquí la configuración que te
  //  entrega Firebase (ver README, paso 4). Si lo dejas en null, se
  //  usa el modo local.
  // ---------------------------------------------------------------
  firebase: null
  /* Ejemplo:
  firebase: {
    apiKey: "AIza...",
    authDomain: "mi-juego.firebaseapp.com",
    projectId: "mi-juego",
    storageBucket: "mi-juego.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
  }
  */
};
