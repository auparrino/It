/*
 * Leer eligiendo: una lectura en la que, cada dos o tres líneas, una palabra
 * trae dos formas.  Se toca la que va y se sigue leyendo; al elegir, dice por
 * qué en una línea.  Son los duelos, adentro de un texto que se quiere leer.
 *
 * Solo se pregunta lo que la oración a la vista decide (la regla del idioma,
 * LANG.rules.elegir: texto → [{ at, len, bien, mal, why }]): si las dos formas
 * son posibles, no se pregunta.  Nunca se pide recordar el texto.
 *
 *   Eligiendo.huecos(texto, max)   los lugares elegidos de una lectura, espaciados
 *   Eligiendo.sirve(ep)            ¿hay bastantes?
 *   Eligiendo.render(ep) / wire(ep)
 */
(function (root) {
  "use strict";
  var H = null, S = null, CADA = 16, MIN = 4;

  function regla() { return ((root.LANG || {}).rules || {}).elegir || null; }
  function parrafos(ep) { return String(ep.text || "").split(/\n+/).filter(function (p) { return /\S/.test(p); }); }

  /* Spaced: about one every CADA words, no two of the same word together. */
  function huecos(ep, week) {
    var R = regla(), out = [], since = CADA, last = "";
    if (!R) return out;
    parrafos(ep).forEach(function (t, p) {
      var at = 0;
      R(t, week || 52).forEach(function (h) {
        var n = t.slice(at, h.at).split(/\s+/).filter(Boolean).length;
        since += n; at = h.at;
        if (since < CADA || h.bien.toLowerCase() === last) return;
        out.push(Object.assign({ p: p }, h)); since = 0; last = h.bien.toLowerCase();
      });
      since += t.slice(at).split(/\s+/).filter(Boolean).length;
    });
    return out;
  }
  function sirve(ep, week) { return huecos(ep, week).length >= MIN; }

  function esc(s) { return H.esc(s); }
  function start(ep, week) {
    var h = huecos(ep, week);
    S = { id: ep.id, h: h.map(function (x) { return Object.assign({ o: Math.random() < 0.5 ? [x.bien, x.mal] : [x.mal, x.bien], pick: null }, x); }) };
  }
  // The next one to choose: what comes after it waits, to read in order.
  function toca() { for (var i = 0; i < S.h.length; i++) if (S.h[i].pick == null) return i; return -1; }

  function hueco(x, i, now) {
    if (x.pick == null) return '<span class="el-h' + (i === now ? " now" : "") + '">' + x.o.map(function (o, k) {
      return '<button data-el="' + i + ":" + k + '"' + (i === now ? "" : " disabled") + ' lang="' + esc(H.tts()) + '">' + esc(o) + "</button>";
    }).join("") + "</span>";
    return '<button class="el-ok' + (x.pick === x.bien ? "" : " mal") + '" data-elw="' + i + '">' + (x.pick === x.bien ? "" : "<s>" + esc(x.pick) + "</s> ") + esc(x.bien) + "</button>";
  }
  function render(ep, week) {
    if (!S || S.id !== ep.id) start(ep, week);
    var now = toca(), good = S.h.filter(function (x) { return x.pick === x.bien; }).length, lastDone = now < 0 ? S.h.length - 1 : now - 1, w = S.why != null ? S.h[S.why] : lastDone >= 0 ? S.h[lastDone] : null;
    return '<button class="btn ghost" id="elback">← ' + esc(H.back()) + "</button><h1><span lang=\"" + esc(H.tts()) + '">' + esc(ep.title) + "</span></h1>" +
      '<p class="lead">Leé y, donde hay dos formas, tocá la que va. ' + (S.h.length - (now < 0 ? 0 : S.h.length - now)) + " de " + S.h.length + "</p>" +
      '<div class="card"><div class="text el" lang="' + esc(H.tts()) + '">' + parrafos(ep).map(function (t, p) {
        var o = "", at = 0;
        S.h.forEach(function (x, i) { if (x.p !== p) return; o += esc(t.slice(at, x.at)) + hueco(x, i, now); at = x.at + x.len; });
        return "<p>" + o + esc(t.slice(at)) + "</p>";
      }).join("") + "</div></div>" +
      '<div class="el-why" id="elwhy" aria-live="polite">' + (now < 0 ? "<b>" + good + " de " + S.h.length + " a la primera</b>" + '<button class="btn" id="elfin">Listo</button>' : "") +
        (w ? '<p class="' + (w.pick === w.bien ? "si" : "no") + '"><b lang="' + esc(H.tts()) + '">' + esc(w.bien) + "</b> " + H.mk(w.why) + "</p>" : now === 0 ? "<p>Tocá la forma que va en el primer lugar.</p>" : "") + "</div>";
  }
  function wire(screen, ep, week) {
    if (screen !== "eligiendo") return;
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); }, again = function () { var y = root.scrollY; H.render(); root.scrollTo(0, y); };
    all("[data-el]", function (b) {
      b.onclick = function () {
        var a = b.getAttribute("data-el").split(":"), x = S.h[+a[0]];
        if (x.pick != null) return;
        x.pick = x.o[+a[1]]; S.why = null;
        H.fx(x.pick === x.bien);
        again();
        var nx = document.querySelector(".el-h.now button");
        if (nx && nx.getBoundingClientRect().bottom > root.innerHeight - 190) nx.scrollIntoView({ block: "center", behavior: "smooth" });
        if (toca() < 0) H.done(ep, S.h.filter(function (h) { return h.pick === h.bien; }).length, S.h.length);
      };
    });
    all("[data-elw]", function (b) { b.onclick = function () { S.why = +b.getAttribute("data-elw"); again(); }; });
    var out = function () { S = null; H.leave(); }, q = function (s) { return document.querySelector(s); };
    if (q("#elback")) q("#elback").onclick = out;
    if (q("#elfin")) q("#elfin").onclick = out;
  }

  var api = { huecos: huecos, sirve: sirve, render: render, wire: wire, parrafos: parrafos, MIN: MIN, attach: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Eligiendo = api;
})(typeof window !== "undefined" ? window : globalThis);
