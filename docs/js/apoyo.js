/*
 * La regla de cada ejercicio suelto.  Un duelo, un par de «La misma frase»,
 * un calco, una cadena o un tema de «Entender la gramática» no es del curso:
 * trae sus oraciones y su porqué.  Para que digan lo mismo que la lección,
 * cada uno apunta al bloque que la explica (docs/lang/<código>/apoyo_data.js
 * → window.APOYO_DATA):
 *
 *   "duel:nichtkein": [4, "nicht o kein"]              semana y título del bloque
 *   "duel:weildenn":  [[18, "weil…"], [9, "denn…"]]    uno por lado, si son dos
 *
 * Con eso, al fallar, «¿Por qué?» abre esa lección, y tools/lib/test_apoyo.js
 * controla que exista, que sea de su semana o de una anterior y que no quede
 * nada sin apuntar: nada se pide antes de explicarse.
 *
 *   Apoyo.clave(id)            «duel:nichtkein:3» → «duel:nichtkein»
 *   Apoyo.de(id, course)       [{ week, i, h }], el del lado que se preguntó primero
 *   Apoyo.porBloque(course)    { "4:2": ["duel:nichtkein", …] }
 */
(function (root) {
  "use strict";
  var D = root.APOYO_DATA || {}, TIPOS = { duel: 1, sent: 1, calco: 1, oido: 1, capire: 1, cadena: 1 };

  function titulo(h) { return String(h || "").replace(/\*+/g, "").trim(); }
  function clave(id) { var p = String(id || "").split(":"); return TIPOS[p[0]] && p[1] ? p[0] + ":" + p[1] : null; }
  function lista(k) { var v = D[k]; return !v ? [] : Array.isArray(v[0]) ? v : [v]; }
  function buscar(course, week, h) {
    var w = ((course || {}).weeks || [])[week - 1], bs = (w && w.lesson && w.lesson.blocks) || [];
    for (var i = 0; i < bs.length; i++) if (titulo(bs[i].h) === titulo(h)) return { week: week, i: i, h: bs[i].h };
    return null;
  }
  function de(id, course) {
    var k = clave(id), l = k ? lista(k).map(function (x) { return buscar(course, x[0], x[1]); }) : [];
    // the side asked in a duel, first
    if (l.length === 2 && k.indexOf("duel:") === 0 && root.Duelli) {
      var d = root.Duelli.byId(k.slice(5)), n = +String(id).split(":")[2];
      if (d && d.items[n] && root.Duelli.side(d, d.items[n]) === 1) l.reverse();
    }
    return l.filter(Boolean);
  }
  function porBloque(course) {
    var out = {};
    Object.keys(D).forEach(function (k) { lista(k).forEach(function (x) { var b = buscar(course, x[0], x[1]); if (b) (out[b.week + ":" + b.i] = out[b.week + ":" + b.i] || []).push(k); }); });
    return out;
  }

  var api = { DATA: D, clave: clave, lista: lista, buscar: buscar, de: de, porBloque: porBloque };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Apoyo = api;
})(typeof window !== "undefined" ? window : globalThis);
