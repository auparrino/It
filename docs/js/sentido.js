/*
 * La misma frase, otro sentido (docs/lang/<código>/sentido_data.js →
 * window.SENTIDO_DATA): dos frases casi iguales, las dos bien dichas, y una
 * situación; cuál va.  El caso o el tiempo deja de ser una regla y pasa a
 * cambiar lo que se dice.  Al contestar se ve qué quería decir cada una.
 *
 *   Sentido.abiertos(week)      los pares que ya se pueden jugar
 *   Sentido.deLaSemana(week)    los que se abren esa semana
 *   Sentido.sesion(week, cards) una ronda: lo que toca repasar, lo nuevo y lo demás
 */
(function (root) {
  "use strict";
  var D = root.SENTIDO_DATA || [];

  function abiertos(week) { return D.filter(function (x) { return x.week <= (week || 1); }); }
  function deLaSemana(week) { return D.filter(function (x) { return x.week === week; }); }
  function sinPunto(s) { return String(s).replace(/[.\s]+$/, ""); }
  // a word of the pair the course has not taught yet, in sight: {word: Spanish}
  function glosa(g) { var k = Object.keys(g || {}); return k.length ? " (" + k.map(function (w) { return w + ": " + g[w]; }).join(" · ") + ")" : ""; }
  function item(x, k, rnd) {
    var q = x.q[k], ok = q[1] === "a" ? x.a : x.b, o = (rnd || Math.random)() < 0.5 ? [x.a, x.b] : [x.b, x.a];
    return { id: "sent:" + x.id + ":" + k, src: "sentido", type: "choice", topic: "sentido", prompt: "¿Cuál dirías?" + glosa(x.gloss), stem: q[0], stemEs: true,
             options: o, answer: ok, accept: [ok], // the one that goes here first: the short correction shows only that sentence
             note: [["a", "ea"], ["b", "eb"]].sort(function (m, n) { return (n[0] === q[1]) - (m[0] === q[1]); }).map(function (m) { return "*" + sinPunto(x[m[0]]) + "*: " + sinPunto(x[m[1]]) + ". "; }).join("") + x.why, say: ok };
  }
  function sesion(week, cards, rnd, n) {
    var now = Date.now(), r = rnd || Math.random, l = [];
    cards = cards || {};
    abiertos(week).forEach(function (x) {
      x.q.forEach(function (q, k) {
        var c = cards["sent:" + x.id + ":" + k];
        // due first, then the pairs of this week, then the rest; what is firm, last
        l.push({ x: x, k: k, s: (c ? (c.due <= now ? 0 : 6) : x.week === week ? 1 : 3) + r() });
      });
    });
    l.sort(function (a, b) { return a.s - b.s; });
    var out = [], per = {};
    l.forEach(function (e) { if (out.length < (n || 8) && (per[e.x.id] || 0) < 2) { per[e.x.id] = (per[e.x.id] || 0) + 1; out.push(e); } });
    // the two situations of a pair, not one after the other
    out.sort(function () { return r() - 0.5; });
    return out.map(function (e) { return item(e.x, e.k, rnd); });
  }

  function reviewItem(id) {
    var p = String(id).split(":"), x = D.filter(function (y) { return y.id === p[1]; })[0];
    return x && x.q[+p[2]] ? item(x, +p[2]) : null;
  }

  var api = { reviewItem: reviewItem, DATA: D, abiertos: abiertos, deLaSemana: deLaSemana, item: item, sesion: sesion };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Sentido = api;
})(typeof window !== "undefined" ? window : globalThis);
