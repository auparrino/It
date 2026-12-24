/*
 * Lo que rodea a una lectura para que den ganas de abrirla y de seguir.
 *
 * Antes (docs/lang/<código>/antes_data.js → window.ANTES_DATA): una pregunta
 * que se contesta adivinando.  Adivinar antes ayuda a retener la respuesta a
 * esa pregunta y casi nada lo demás (St. Hilaire, Chan y Ahn 2024: g = 0,54 y
 * 0,04), así que cada una apunta a lo central del texto.  No se corrige ahí: la
 * respuesta está en la lectura, y al terminar se ve al lado de lo que se dijo.
 *
 * Después (docs/lang/hilos_data.js → window.HILOS_DATA): el hilo.  Dos lecturas
 * más del mismo tema, en este idioma o en otro que también se estudia: leer
 * varias cosas de lo mismo repite sus palabras (lectura estrecha, Nation 2014).
 *
 *   state.antes = { id: opción elegida }
 *   Hilo.antes(ep) / despues(ep)   el html de cada caja
 *   Hilo.sigue(id, o)              las lecturas que siguen ({ code, id, hilo })
 */
(function (root) {
  "use strict";
  var A = root.ANTES_DATA || {}, T = root.HILOS_DATA || [], H = null;
  function esc(s) { return H.esc(s); }
  function dicho(id) { return ((H.state() || {}).antes || {})[id]; }

  function antes(ep) {
    var q = A[ep.id], g = dicho(ep.id);
    if (!q || ((H.state().letture || {})[ep.id] && g == null)) return "";
    if (g != null) return '<p class="note an-dicho">🤔 ' + H.mk(q.q) + " Dijiste: <b>" + H.mk(q.o[g]) + "</b>. Leé y fijate.</p>";
    return '<div class="card an-caja" id="antes"><p class="muted small">Antes de leer, adiviná</p><b>' + H.mk(q.q) + '</b><div class="options">' +
      q.o.map(function (x, k) { return '<button class="opt" data-an="' + k + '">' + H.mk(x) + "</button>"; }).join("") + "</div></div>";
  }
  function respuesta(ep) {
    var q = ep && A[ep.id], g = q && dicho(ep.id);
    if (!q || g == null) return "";
    return '<div class="card an-caja"><p class="muted small">Antes de leer</p><b>' + H.mk(q.q) + "</b><p>" + (g === q.a ? "🎯 Lo habías adivinado: " : "Dijiste «" + H.mk(q.o[g]) + "». ") + H.mk(q.r) + "</p>" +
      '<p class="muted small">📄 <span lang="' + esc(H.tts()) + '">«' + esc(q.frag) + "»</span></p></div>";
  }

  /* o: { code, done: {id: 1}, open(id), langs: [{ code, open(id) }] } → at most two:
     one of this language not read yet and one of another language studied; if
     there is no other language, two of this one.  The nearest in level first:
     a broad thread goes from week 3 to 50. */
  function semana(code, id) { var t = ((root.HILOS_TITULOS || {})[code] || {})[id]; return t ? t[1] : 0; }
  function sigue(id, o) {
    var out = [], w = semana(o.code, id), here = T.filter(function (t) { return ((t.l || {})[o.code] || []).indexOf(id) >= 0; });
    function cerca(code, open) {
      var l = [];
      here.forEach(function (t) { ((t.l || {})[code] || []).forEach(function (x) { if (!(code === o.code && x === id) && open(x)) l.push({ code: code, id: x, hilo: t, d: Math.abs(semana(code, x) - w) }); }); });
      return l.sort(function (a, b) { return (b.hilo.autor || 0) - (a.hilo.autor || 0) || a.d - b.d; });       // the same author first
    }
    var own = cerca(o.code, function (x) { return !o.done[x] && o.open(x); }), otra = [];
    (o.langs || []).forEach(function (l) { otra = otra.concat(cerca(l.code, l.open)); });
    otra.sort(function (a, b) { return a.d - b.d; });
    if (own[0]) out.push(own[0]);
    if (otra[0]) out.push(otra[0]);
    own.slice(1).forEach(function (x) { if (out.length < 2 && x.id !== out[0].id) out.push(x); });
    return out;
  }
  function hilo(ep) {
    var l = ep ? sigue(ep.id, H.where()) : [];
    if (!l.length) return "";
    return '<div class="card hi-caja"><p class="muted small">Seguir el hilo</p><b>' + esc(l[0].hilo.t) + "</b>" + (l[0].code === H.where().code && A[l[0].id] ? "" : "<p>" + esc(l[0].hilo.p) + "</p>") + '<div class="filas">' + l.map(function (x, k) {
      var t = H.title(x.code, x.id), q = x.code === H.where().code && A[x.id] ? A[x.id].q : "";     // the question of that reading, not of the whole thread
      return '<button class="fila" data-hi="' + esc(x.id) + '" data-hl="' + x.code + '"><span><b>' + esc(t.title) + "</b>" + (q ? "<small>" + H.mk(q) + "</small>" : "") + "<small>" + (k && x.hilo !== l[0].hilo ? esc(x.hilo.t) + " · " : "") + esc(t.sub) + "</small></span><i>→</i></button>";
    }).join("") + "</div></div>";
  }
  function despues(ep) { return ep ? respuesta(ep) + hilo(ep) : ""; }

  function wire() {
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    all("[data-an]", function (b) {
      b.onclick = function () {
        var st = H.state(), ep = H.ep();
        if (!ep) return;
        if (!st.antes || typeof st.antes !== "object") st.antes = {};
        st.antes[ep.id] = +b.dataset.an; H.persist(); H.tap();
        var box = document.getElementById("antes"), d = document.createElement("div");
        d.innerHTML = antes(ep);
        if (box && d.firstChild) box.parentNode.replaceChild(d.firstChild, box);
      };
    });
    all("[data-hi]", function (b) { b.onclick = function () { H.open(b.dataset.hl, b.dataset.hi); }; });
  }
  var api = { ANTES: A, HILOS: T, antes: antes, despues: despues, hilo: hilo, sigue: sigue, wire: wire, init: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Hilo = api;
})(typeof window !== "undefined" ? window : globalThis);
