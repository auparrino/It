/* «Qué era lo que tocaste» (Devolucion.queEs): lo que dice de la opción mala.
 *   node tools/lib/test_quees.js */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("./pack.js"), n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal < 30) console.log("  ✗ " + m); } }
var FIJOS = {
  it: [["è", "sia", 26, "*è*: presente (indicativo), con *lui/lei*."], ["vengo", "vado", 14, "*vengo*: de *venire*, «venir»."]],
  pt: [["estava", "esteja", 27, "*estava*: pretérito imperfeito, con *eu* o *ele/ela/você*."], ["chegaram", "chegarem", 31, "*chegaram*: pretérito perfeito, con *eles/elas/vocês*."], ["Tomara", "Será", 40, ""]],
  de: [["hätte", "hatte", 26, "*hätte*: Konjunktiv II, con *ich* o *er/sie/es*."], ["seit", "vor", 20, "*seit*: desde, desde hace."], ["meinen", "mein", 26, null], ["können", "kann", 10, "*können*: infinitivo, o Präsens, con *wir* o *sie/Sie*."]],
  el: [["Ο Πέτρος δεν ξέρω.", "Ο Πέτρος δεν ξέρει.", 34, "*ξέρω*: presente, con *εγώ*."], ["στην", "στον", 10, "*στην*: a la, en la (femenino)."]]
};
Object.keys(FIJOS).forEach(function (l) {
  var x = pack(l), f = path.join(pack.langDir(l), "data"), dic = JSON.parse(fs.readFileSync(path.join(f, fs.existsSync(path.join(f, "toque.json")) ? "toque.json" : "glossario.json"), "utf8")), Q = x.Devolucion.queEs, hay = 0, tot = 0;
  FIJOS[l].forEach(function (c) { var r = Q(c[0], c[1], { dic: dic, week: c[2] }); ok(c[3] == null ? !/opinar/.test(r) : r === c[3], l + ": «" + c[0] + "» (" + c[1] + ") dice «" + r + "»"); });
  var map = x.Drills.itemsById(pack.data(l, "course.json"));
  Object.keys(map).forEach(function (id) {
    var it = map[id]; if (!it.options) return;
    it.options.forEach(function (o) {
      if (o === it.answer) return;
      tot++;
      var r = Q(o, it.answer, { dic: dic, why: it.note, week: it.week });
      if (!r) return;
      hay++;
      ok(/^\*[^*]+\*: \S.*\.$/.test(r) && !/undefined|null|\(\)|,\s*[,.]|\.\.$/.test(r) && r.length < 170, l + " " + id + ": " + r);
    });
    ok(!Q(it.answer, it.answer, { dic: dic }), l + " " + id + ": explica la buena");
  });
  console.log(l + ": " + hay + " de " + tot + " opciones malas dicen qué son");
  ok(hay > 250, l + ": muy pocas");
});
console.log(n + " controles, " + mal + " errores");
process.exit(mal ? 1 : 0);
