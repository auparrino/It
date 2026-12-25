/*
 * Claves: cada regla que es elegir, con la misma forma en toda la app.
 *
 * El dueño, sobre los enredos: «rehacé toda la app con esa lógica, de esas explicaciones que
 * son muy buenas».  La lógica es ésta, y va arriba de la explicación de siempre, sin sacarla:
 *   1. la pregunta que decide, en castellano y sin nombres de gramática («¿la veo o le hablo?»);
 *   2. las dos o tres respuestas, cada una con su forma y su dibujo, siempre el mismo;
 *   3. una clave para recordarla: una letra, una palabra parecida, un hecho del castellano.
 * Aparece en la lección, en el duelo y en la corrección, cuando se puso una por la otra.
 *
 * Datos: docs/lang/<código>/claves_data.js → window.CLAVES_DATA = [{
 *   id, week, b: { "10.2": "Cómo empieza el título" } los bloques donde va, d: ["pronomi"] los duelos,
 *   pide: la pregunta, g: [["lo, la", "la veo", "viñeta"], …] en el orden del duelo, clave: el texto, letra: viñeta de letra }]
 * Dibujos: vinetas.js y vinetas_dic.js.  Control: tools/lib/check_claves.js
 */
(function (root) {
  "use strict";
  var D = root.CLAVES_DATA || [], H = null, DUELO = {};
  D.forEach(function (c) { (c.d || []).forEach(function (id) { DUELO[id] = c; }); });

  function esc(s) { return H ? H.esc(s) : String(s == null ? "" : s); }
  function mk(s) { return H ? H.mk(s) : String(s == null ? "" : s); }
  function lang(s) { return '<span lang="' + esc(H && H.tts ? H.tts() : "") + '">' + esc(s) + "</span>"; }
  function porDuelo(id) { return DUELO[id] || null; }

  // The blocks of the course carry their key: any screen that draws the block has it.
  function install(course) {
    if (!course || !course.weeks) return;
    D.forEach(function (c) {
      Object.keys(c.b || {}).forEach(function (k) {
        var p = k.split("."), w = course.weeks[+p[0] - 1], b = w && w.lesson && w.lesson.blocks[+p[1]];
        if (b && String(b.h || "").replace(/\*/g, "").indexOf(c.b[k]) === 0) b.clave = c;
      });
    });
  }
  function dibujo(x) { return root.Vinetas ? root.Vinetas.verbo(x[2]) : ""; }
  function grupos(c) {
    // three in a row leave some 85 px each: with a long word (παραγγέλνω, verschwenden) they go one under the other, never cut
    var largo = c.g.length === 3 && c.g.some(function (x) { return (x[0] + " " + String(x[2]).replace(/[=*,.]/g, "")).split(/[\s/]+/).some(function (w) { return w.length > 9; }); });
    return '<div class="cl-g n' + c.g.length + (largo ? " fila" : "") + '">' + c.g.map(function (x) { return "<figure>" + dibujo(x) + "<figcaption><b>" + lang(x[0]) + "</b><span>" + mk(x[1]) + "</span></figcaption></figure>"; }).join("") + "</div>";
  }
  // The card: in the lesson, over the explanation; in a duel, folded.
  function tarjeta(c, plegada) {
    if (!c) return "";
    var l = c.letra && root.Vinetas ? root.Vinetas.letra(c.letra) : "";
    var dentro = (c.g ? grupos(c) : "") + (c.clave ? '<div class="cl-t' + (l ? " con" : "") + '">' + l + "<p>🔑 " + mk(c.clave) + "</p></div>" : "");
    return plegada ? '<details class="cl plegada"><summary>🔑 La clave</summary>' + dentro + "</details>" : '<div class="cl">' + (c.pide ? '<p class="cl-q">' + mk(c.pide) + "</p>" : "") + (c.pide || c.g ? dentro : dentro.replace('class="cl-t', 'class="cl-t sola')) + "</div>";
  }

  /* In the correction: what was put and what goes, each with its picture.  In a duel, by its
     side; elsewhere, only in the weeks around the key, and when nothing else has that pair. */
  function par(c, a, b, mal, bien) {
    var fig = function (k, w, cls) { return '<figure class="' + cls + '">' + dibujo(c.g[k]) + "<figcaption><b>" + lang(w) + "</b> " + mk(c.g[k][1]) + "</figcaption></figure>"; };
    return '<div class="enr-par">' + fig(a, mal, "no") + fig(b, bien, "si") + "</div>";
  }
  function pares(it, given) {
    var m = /^duel:([^:]+):(\d+)$/.exec((it && it.id) || ""), c = m && DUELO[m[1]], d = m && root.Duelli ? root.Duelli.byId(m[1]) : null, x = d && d.items[+m[2]];
    if (!m) { var e = entre(it, given); return e ? e.par : ""; }
    if (!c || !x || !c.g || c.g.length !== 2 || it.cue) return "";
    var k = x.k ? 1 : 0;
    // both options of the same side (*ci vuole* / *ci vogliono*): it is not this question what was missed
    if (formas(c.g[k]).indexOf(String(given || x.b).toLowerCase().trim()) >= 0) return "";
    return par(c, 1 - k, k, String(given || x.b), x.a);
  }
  function formas(x) { return String(x[0]).toLowerCase().split(/\s*[,/]\s*/); }
  function entre(it, given) {
    if (!it || !root.Hoja || !given || it.dir === "it-es" || it.src === "lettura") return null;
    var h = root.Hoja.compara(given, it.answer); if (h.mal.length !== 1 || h.bien.length !== 1) return null;
    var pela = function (w) { return String(w).toLowerCase().replace(/^[«"(¿¡]+|[.,;:!?»")…]+$/g, ""); }, a = pela(h.mal[0]), b = pela(h.bien[0]), wk = it.wk || it.week || 0;
    var l = D.filter(function (c) {
      if (!c.g || !wk || wk < c.week || wk > c.week + 2) return false;
      var f = c.g.map(formas); return f.some(function (x, i) { return x.indexOf(a) >= 0 && f.some(function (y, j) { return j !== i && y.indexOf(b) >= 0 && x.indexOf(b) < 0 && y.indexOf(a) < 0; }); });
    });
    if (l.length !== 1) {
      // the pair of a duel, any week (tropiezos.js knows that it is that question)
      var tz = root.Tropiezos && root.Tropiezos.entre(given, it.answer, wk || 52), cd = tz && tz.d ? DUELO[tz.d] : null, du = cd && cd.g && cd.g.length === 2 && root.Duelli ? root.Duelli.byId(tz.d) : null;
      var de = du && du.items.filter(function (y) { return String(y.a).toLowerCase() === b && String(y.b).toLowerCase() === a; })[0]; if (!de) return null;
      return { c: cd, par: par(cd, de.k ? 0 : 1, de.k ? 1 : 0, pela(h.mal[0]), pela(h.bien[0])) };
    }
    var c = l[0], i = -1, j = -1; c.g.forEach(function (x, k) { var f = formas(x); if (i < 0 && f.indexOf(a) >= 0) i = k; if (j < 0 && f.indexOf(b) >= 0) j = k; });
    return { c: c, par: par(c, i, j, pela(h.mal[0]), pela(h.bien[0])) };
  }

  var api = { DATA: D, install: install, tarjeta: tarjeta, porDuelo: porDuelo, pares: pares, entre: entre, init: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Claves = api;
})(typeof window !== "undefined" ? window : globalThis);
