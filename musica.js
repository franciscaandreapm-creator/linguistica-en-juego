// =====================================================================
//  MÚSICA DE CONCENTRACIÓN
//  Se genera en el navegador (Web Audio): no usa archivos ni internet,
//  y no tiene problemas de derechos de autor.
// =====================================================================

(function () {
  let ctx = null, salida = null, nodos = [], temporizadores = [], modoActual = null;

  function asegurarContexto() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      salida = ctx.createGain(); salida.gain.value = 0.5; salida.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
  }

  function ruido(tipo) {
    const largo = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, largo, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let ultimo = 0;
    for (let i = 0; i < largo; i++) {
      const blanco = Math.random() * 2 - 1;
      if (tipo === "marron") { ultimo = (ultimo + 0.02 * blanco) / 1.02; d[i] = ultimo * 3.5; }
      else d[i] = blanco;
    }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; return src;
  }

  function eco() {
    const entrada = ctx.createGain();
    const retardo = ctx.createDelay(); retardo.delayTime.value = 0.42;
    const realim = ctx.createGain(); realim.gain.value = 0.38;
    const filtro = ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 1800;
    entrada.connect(salida); entrada.connect(retardo); retardo.connect(filtro); filtro.connect(realim);
    realim.connect(retardo); filtro.connect(salida);
    nodos.push(entrada, retardo, realim, filtro);
    return entrada;
  }

  function nota(frec, cuando, dur, vol, destino, forma) {
    const o = ctx.createOscillator(); o.type = forma || "sine"; o.frequency.value = frec;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, cuando);
    g.gain.linearRampToValueAtTime(vol, cuando + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, cuando + dur);
    o.connect(g); g.connect(destino); o.start(cuando); o.stop(cuando + dur + 0.1);
  }

  const MODOS = {
    lluvia: {
      nombre: "Lluvia sobre la biblioteca",
      iniciar() {
        const r = ruido("blanco"); const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900;
        const f2 = ctx.createBiquadFilter(); f2.type = "highpass"; f2.frequency.value = 200;
        const g = ctx.createGain(); g.gain.value = 0.22;
        r.connect(f); f.connect(f2); f2.connect(g); g.connect(salida); r.start(); nodos.push(r, f, f2, g);
        const fondo = ruido("marron"); const gf = ctx.createGain(); gf.gain.value = 0.25;
        fondo.connect(gf); gf.connect(salida); fondo.start(); nodos.push(fondo, gf);
      }
    },
    piano: {
      nombre: "Piano de la tarde",
      iniciar() {
        const destino = eco();
        const escala = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
        const acordes = [[130.81, 196.0, 329.63], [110.0, 164.81, 261.63], [87.31, 130.81, 220.0], [98.0, 146.83, 246.94]];
        let paso = 0;
        const tocar = () => {
          const t = ctx.currentTime + 0.05;
          if (paso % 8 === 0) acordes[(paso / 8) % 4].forEach(f => nota(f, t, 5.5, 0.05, destino, "triangle"));
          if (Math.random() < 0.6) nota(escala[Math.floor(Math.random() * escala.length)], t, 2.6, 0.07, destino, "sine");
          paso++;
        };
        tocar(); temporizadores.push(setInterval(tocar, 700));
      }
    },
    marron: {
      nombre: "Ruido marrón (foco profundo)",
      iniciar() {
        const r = ruido("marron"); const g = ctx.createGain(); g.gain.value = 0.6;
        r.connect(g); g.connect(salida); r.start(); nodos.push(r, g);
      }
    },
    cuencos: {
      nombre: "Cuencos y viento austral",
      iniciar() {
        const destino = eco();
        const r = ruido("blanco"); const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 500; f.Q.value = 0.7;
        const g = ctx.createGain(); g.gain.value = 0.06; r.connect(f); f.connect(g); g.connect(salida); r.start(); nodos.push(r, f, g);
        const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08; const lg = ctx.createGain(); lg.gain.value = 300;
        lfo.connect(lg); lg.connect(f.frequency); lfo.start(); nodos.push(lfo, lg);
        const tonos = [196, 220, 261.63, 293.66, 329.63];
        const tocar = () => { nota(tonos[Math.floor(Math.random() * tonos.length)], ctx.currentTime + 0.05, 7, 0.08, destino, "sine"); };
        tocar(); temporizadores.push(setInterval(tocar, 4200));
      }
    }
  };

  function detener() {
    temporizadores.forEach(clearInterval); temporizadores = [];
    nodos.forEach(n => { try { n.stop && n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
    nodos = []; modoActual = null;
  }

  function tocar(modo) {
    asegurarContexto(); detener();
    MODOS[modo].iniciar(); modoActual = modo;
  }

  function volumen(v) { asegurarContexto(); salida.gain.value = v; }

  window.Musica = { MODOS, tocar, detener, volumen, actual: () => modoActual };
})();
