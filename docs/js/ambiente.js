/*
 * «En un bar» (5.0): el murmullo de la gente detrás de las voces grabadas.
 *
 * Nadie habla en un estudio: entender con ruido es otra destreza, y es la que
 * falta para seguir a gente de verdad.  El murmullo no es un archivo: se arma
 * con seis grabaciones del mismo idioma, al azar, mezcladas, apagadas (sin
 * agudos, como a unos metros) y bajitas.  La voz que hay que entender no pasa
 * por acá: suena como siempre.  Apagado por defecto (state.calle, en el perfil).
 *
 *   Ambiente.cerca(urls)    prepara el murmullo con esas grabaciones
 *   Ambiente.prende()       lo hace sonar (si estaba listo)
 *   Ambiente.apaga()        lo baja y lo corta
 *   Ambiente.mezcla(bufs, rate, seg)   la mezcla, sin DOM (se prueba en node)
 */
(function (root) {
  "use strict";
  var ctx = null, buf = null, src = null, gain = null, pidiendo = false, SEG = 14, VOL = 0.16;

  /* bufs: Float32Array de cada voz.  Cada una entra corrida, se repite hasta
     llenar el tramo y pierde los agudos; el final se funde con el principio. */
  function mezcla(bufs, rate, seg) {
    var n = Math.round(rate * seg), out = new Float32Array(n), max = 0, i;
    bufs.forEach(function (b, k) {
      if (!b || !b.length) return;
      var off = Math.round(n * k / bufs.length), y = 0, a = 0.16 + 0.05 * (k % 3), rms = 0;
      for (i = 0; i < b.length; i += 7) rms += b[i] * b[i];
      rms = Math.sqrt(rms / (b.length / 7)) || 1;
      for (i = 0; i < n; i++) {
        y += a * (b[(i + off) % b.length] / rms - y);
        out[(i + off) % n] += y / bufs.length;
      }
    });
    var f = Math.round(rate * 0.4);
    for (i = 0; i < f; i++) { var t = i / f; out[i] = out[i] * t + out[n - f + i] * (1 - t); }
    for (i = 0; i < n; i++) max = Math.max(max, Math.abs(out[i]));
    if (max) for (i = 0; i < n; i++) out[i] *= 0.9 / max;
    return out.subarray(0, n - f);
  }

  function cerca(urls) {
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC || !root.fetch || buf || pidiendo || !urls.length) return;
    pidiendo = true;
    try { ctx = ctx || new AC(); } catch (e) { return; }
    Promise.all(urls.slice(0, 6).map(function (u) {
      return root.fetch(u).then(function (r) { return r.ok ? r.arrayBuffer() : null; }).then(function (b) {
        return b && new Promise(function (ok) { ctx.decodeAudioData(b, function (d) { ok(d.getChannelData(0)); }, function () { ok(null); }); });
      }).catch(function () { return null; });
    })).then(function (l) {
      pidiendo = false;
      l = l.filter(Boolean);
      if (l.length < 3) return;
      var m = mezcla(l, ctx.sampleRate, SEG);
      buf = ctx.createBuffer(1, m.length, ctx.sampleRate);
      buf.getChannelData(0).set(m);
      if (cerca.espera) prende();
    });
  }
  function prende() {
    cerca.espera = !buf;
    if (!buf || !ctx) return;
    try {
      if (ctx.state === "suspended") ctx.resume();
      if (!src) {
        src = ctx.createBufferSource(); gain = ctx.createGain();
        src.buffer = buf; src.loop = true; gain.gain.value = 0;
        src.connect(gain); gain.connect(ctx.destination); src.start(0, Math.random() * buf.duration);
      }
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setTargetAtTime(VOL, ctx.currentTime, 0.25);
    } catch (e) { src = null; }
  }
  function apaga() {
    cerca.espera = false;
    if (!src) return;
    var s = src, g = gain;
    src = null;
    try { g.gain.setTargetAtTime(0, ctx.currentTime, 0.18); s.stop(ctx.currentTime + 1); } catch (e) { /* already stopped */ }
  }
  var api = { cerca: cerca, prende: prende, apaga: apaga, mezcla: mezcla };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Ambiente = api;
})(typeof window !== "undefined" ? window : globalThis);
