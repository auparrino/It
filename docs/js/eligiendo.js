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

  /* The places written by hand for a reading (docs/lang/<código>/eligiendo_data.js):
     the grammar of its week, where the sentence in sight decides.
       ELIGIENDO_DATA[id] = [["temevo che *fosse* tardi", "era", "porqué"], …]
     The piece is copied from the text, with the word between asterisks; the
     second is the form that competes (or two, in a list). */
  function propios(ep) {
    var D = (root.ELIGIENDO_DATA || {})[ep.id] || [], ps = parrafos(ep), out = [];
    D.forEach(function (x) {
      var m = /^([^*]*)\*([^*]+)\*([^*]*)$/.exec(x[0]);
      if (!m) return;
      var piece = m[1] + m[2] + m[3];
      for (var p = 0; p < ps.length; p++) {
        var at = ps[p].indexOf(piece);
        if (at < 0) continue;
        out.push({ p: p, at: at + m[1].length, len: m[2].length, bien: m[2], mal: [].concat(x[1]), why: x[2], propio: 1 });
        return;
      }
    });
    return out;
  }

  var MAX = 8, CERCA = 45;        // at most eight; none closer than this many letters to another
  function huecos(ep, week) {
    if (ep.huecos) return ep.huecos;            // a chain of cases (finos.js) brings its places
    var own = propios(ep), out = own.slice(0, MAX);
    // the general rule of the language (the article) only fills a reading with few of its own
    var more = delTexto(ep, week), room = own.length >= 5 ? 0 : own.length ? Math.min(2, MAX - out.length) : MAX;
    more.forEach(function (h) {
      if (room <= 0 || out.some(function (o) { return o.p === h.p && Math.abs(o.at - h.at) < CERCA; })) return;
      out.push(h); room--;
    });
    return out.sort(function (a, b) { return a.p - b.p || a.at - b.at; });
  }

  /* Spaced: about one every CADA words, no two of the same word together. */
  function delTexto(ep, week) {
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
  // Offered only where somebody chose what to ask: the general rule alone asks
  // the article all along, and that is answered from the Spanish.
  function sirve(ep, week) { return (ep.huecos || propios(ep)).length >= MIN && huecos(ep, week).length >= MIN; }

  function esc(s) { return H.esc(s); }
  // The words with a gloss can be tapped here too: nobody chooses a form in a sentence that is not understood.
  function palabras(ep, s) { return H.words && ep.gloss ? H.words(ep, s) : esc(s); }
  function start(ep, week) {
    var h = huecos(ep, week);
    S = { id: ep.id, h: h.map(function (x) { return Object.assign({ o: [x.bien].concat(x.mal).map(function (o) { return [Math.random(), o]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (o) { return o[1]; }), pick: null }, x); }) };
  }
  // The next one to choose: what comes after it waits, to read in order.
  function toca() { for (var i = 0; i < S.h.length; i++) if (S.h[i].pick == null) return i; return -1; }

  function hueco(x, i, now, ciego) {
    if (x.pick == null && ciego && i !== now) return '<span class="el-falta" aria-label="falta">…</span>';   // a chain: one place at a time
    if (x.pick == null) return '<span class="el-h' + (i === now ? " now" : "") + '">' + x.o.map(function (o, k) {
      return '<button data-el="' + i + ":" + k + '"' + (i === now ? "" : " disabled") + ' lang="' + esc(H.tts()) + '">' + esc(o) + "</button>";
    }).join("") + "</span>";
    return '<button class="el-ok' + (x.pick === x.bien ? "" : " mal") + '" data-elw="' + i + '">' + (x.pick === x.bien ? "" : "<s>" + esc(x.pick) + "</s> ") + esc(x.bien) + "</button>";
  }
  function activa(id) { return !!S && S.id === id && S.h.some(function (x) { return x.pick != null; }); }      // begun and not left
  function render(ep, week) {
    if (!S || S.id !== ep.id) start(ep, week);
    var now = toca(), good = S.h.filter(function (x) { return x.pick === x.bien; }).length, lastDone = now < 0 ? S.h.length - 1 : now - 1, w = S.why != null ? S.h[S.why] : lastDone >= 0 ? S.h[lastDone] : null;
    return '<button class="btn ghost" id="elback">← ' + esc(H.back()) + "</button><h1><span lang=\"" + esc(H.tts()) + '">' + esc(ep.title) + "</span></h1>" +
      '<p class="lead">' + (ep.cadena ? esc(ep.es) + ": la misma palabra, de caso en caso. Tocá la forma que va. " : "Leé y, donde hay dos formas, tocá la que va. ") + (H.words && Object.keys(ep.gloss || {}).length ? "Las " + '<span class="w gl">subrayadas</span>' + " se tocan y dicen qué significan. " : "") + (S.h.length - (now < 0 ? 0 : S.h.length - now)) + "&nbsp;de&nbsp;" + S.h.length + "</p>" + (H.before ? H.before(ep) : "") +
      '<div class="card"><div class="text el" lang="' + esc(H.tts()) + '">' + parrafos(ep).map(function (t, p) {
        var o = "", at = 0;
        S.h.forEach(function (x, i) { if (x.p !== p) return; o += palabras(ep, t.slice(at, x.at)) + hueco(x, i, now, ep.cadena); at = x.at + x.len; });
        return "<p>" + o + palabras(ep, t.slice(at)) + "</p>";
      }).join("") + "</div></div>" +
      (H.plain && !ep.cadena ? '<p class="center"><button class="tab" id="elplain">' + (now < 0 ? "🎧 Leerlo y escucharlo entero" : "Leerlo entero, sin elegir") + "</button></p>" : "") +
      '<div class="el-why" id="elwhy" aria-live="polite">' + (now < 0 ? "<b>" + good + " de " + S.h.length + " a la primera</b>" + (good < S.h.length && H.rule ? H.rule(ep) : "") + '<button class="btn" id="elfin">' + (ep.cadena ? "Listo" : "Seguir con las preguntas") + "</button>" : "") +
        (w ? '<p class="' + (w.pick === w.bien ? "si" : "no") + '"><b lang="' + esc(H.tts()) + '">' + esc(w.bien) + "</b> " + H.mk(w.why) + "</p>" : now === 0 ? "<p>Tocá la forma que va en el primer lugar.</p>" : "") + "</div>";
  }
  function wire(screen, ep, week) {
    if (screen !== "eligiendo") return;
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); }, again = function () {
      // the same page with one more word chosen: it does not come in again.
      // On the blocks themselves, that the next page replaces: a class taken
      // off later would start the entrance over.
      var y = root.scrollY;
      H.render();
      all("#app > *", function (n) { n.style.animation = "none"; });
      root.scrollTo(0, y);
    };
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
    if (q("#elplain")) q("#elplain").onclick = function () { S = null; H.plain(ep); };
    if (q("#elfin")) q("#elfin").onclick = function () { S = null; if (H.next) H.next(ep); else H.leave(); };
  }

  var api = { activa: activa, huecos: huecos, propios: propios, sirve: sirve, render: render, wire: wire, parrafos: parrafos, MIN: MIN, attach: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Eligiendo = api;
})(typeof window !== "undefined" ? window : globalThis);
