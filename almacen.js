// =====================================================================
//  ALMACÉN DE DATOS
//  Usa Firebase Firestore si está configurado; si no, el navegador
//  (localStorage). La app solo llama a estas funciones.
// =====================================================================

(function () {
  const CLAVE_LOCAL = "lej_jugadores_v1";
  let db = null;

  function leerLocal() {
    try { return JSON.parse(localStorage.getItem(CLAVE_LOCAL)) || {}; }
    catch (e) { return {}; }
  }
  function escribirLocal(obj) { localStorage.setItem(CLAVE_LOCAL, JSON.stringify(obj)); }

  async function iniciar() {
    const cfg = window.CONFIG.firebase;
    if (cfg && window.firebase) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(cfg);
        db = firebase.firestore();
        return "nube";
      } catch (e) {
        console.error("No se pudo iniciar Firebase, se usará el modo local.", e);
        db = null;
      }
    }
    return "local";
  }

  async function obtener(usuario) {
    usuario = usuario.toLowerCase();
    if (db) {
      const d = await db.collection("jugadores").doc(usuario).get();
      return d.exists ? d.data() : null;
    }
    return leerLocal()[usuario] || null;
  }

  async function guardar(j) {
    j.usuario = j.usuario.toLowerCase();
    if (db) { await db.collection("jugadores").doc(j.usuario).set(j); return; }
    const todos = leerLocal(); todos[j.usuario] = j; escribirLocal(todos);
  }

  async function listar() {
    if (db) {
      const snap = await db.collection("jugadores").get();
      return snap.docs.map(d => d.data());
    }
    return Object.values(leerLocal());
  }

  async function borrar(usuario) {
    usuario = usuario.toLowerCase();
    if (db) { await db.collection("jugadores").doc(usuario).delete(); return; }
    const todos = leerLocal(); delete todos[usuario]; escribirLocal(todos);
  }

  // Huella SHA-256 (para claves). Usa la API del navegador.
  async function huella(texto) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    // Respaldo muy simple si el navegador no ofrece crypto.subtle
    let h = 0; for (let i = 0; i < texto.length; i++) { h = (h * 31 + texto.charCodeAt(i)) | 0; }
    return "x" + (h >>> 0).toString(16);
  }

  window.Almacen = { iniciar, obtener, guardar, listar, borrar, huella, modo: () => (db ? "nube" : "local") };
})();
