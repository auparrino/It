/* Leer eligiendo: los lugares escritos a mano (docs/lang/<código>/eligiendo_data.js).
 *
 *   node tools/lib/check_eligiendo.js [it|pt|de|el] [--falta]
 *
 * - el trozo está en la lectura, una sola vez, con la forma entre asteriscos;
 * - la que compite es otra palabra que existe, y no la misma sin una tilde
 *   (salvo à / a en portugués, la crase, y la diéresis del alemán: hatte / hätte);
 * - hay un porqué corto; la gramática no es de una semana posterior (a ojo);
 * - de 5 a 8 por lectura, separados (45 letras o más).
 * --falta lista las lecturas de la semana que todavía no tienen. */
"use strict";
var pack = require("./pack.js"), only = process.argv[2] && process.argv[2][0] !== "-" ? process.argv[2] : null, falta = process.argv.indexOf("--falta") >= 0;
var fails = 0, checks = 0;
function ok(c, m) { checks++; if (!c) { fails++; if (fails <= 60) console.log("FAIL " + m); } }
pack.ALL.filter(function (c) { return !only || c === only; }).forEach(function (code) {
  var x = pack(code), course = pack.data(code, "course.json"), D = x.ELIGIENDO_DATA || {}, n = 0;
  x.Drills.itemsById(course);
  Object.keys(D).forEach(function (id) {
    var ep = x.Letture.byId(id), name = code + " " + id;
    ok(ep, name + ": no hay una lectura con ese id");
    if (!ep) return;
    var ps = x.Eligiendo.parrafos(ep), found = x.Eligiendo.propios(ep);
    ok(D[id].length >= 5 && D[id].length <= 8, name + ": " + D[id].length + " lugares (van de 5 a 8)");
    ok(found.length === D[id].length, name + ": " + (D[id].length - found.length) + " trozos no están en el texto");
    D[id].forEach(function (h) {
      var m = /^([^*]*)\*([^*]+)\*([^*]*)$/.exec(h[0]), mal = [].concat(h[1]);
      n++;
      ok(m, name + ": un solo *…*: " + h[0]);
      if (!m) return;
      var piece = m[1] + m[2] + m[3], times = ps.join("\n").split(piece).length - 1;
      ok(times === 1, name + ": «" + piece + "» está " + times + " veces en el texto");
      ok(mal.length >= 1 && mal.length <= 2 && mal.every(function (w) { return w && w !== m[2] && (x.Rivales.fold(w) !== x.Rivales.fold(m[2]) || code === "de" || /^[aà]s?$/.test(w.toLowerCase())); }), name + ": la que compite, igual o solo con otra tilde: " + m[2] + " / " + mal.join(" / "));
      ok(typeof h[2] === "string" && h[2].length >= 15 && h[2].length <= 170, name + ": porqué de 15 a 170 letras: " + h[2]);
    });
    found.sort(function (a, b) { return a.p - b.p || a.at - b.at; }).forEach(function (h, i) {
      var p = found[i - 1];
      if (p && p.p === h.p) ok(h.at - p.at >= 45, name + ": «" + p.bien + "» y «" + h.bien + "» están pegados");
    });
  });
  var todo = x.Letture.EPISODI.filter(function (e) { return e.series === "settimana" && !D[e.id]; });
  console.log(code + ": " + Object.keys(D).length + " lecturas, " + n + " lugares; sin hacer: " + todo.length);
  if (falta) todo.forEach(function (e) { console.log("  " + e.id + " · semana " + e.week + " · " + e.title + " · " + e.grammar); });
});
// nada de diferencias regionales como ejercicio: de dónde es una forma se cuenta, no se pregunta
["it", "pt", "de", "el"].forEach(function (l) {
  var x = require("./pack.js")(l), PAIS = /(?<!\p{L})(?:Portugal|Brasil|Austria|Suiza|Baviera|Lisboa)(?!\p{L})/gu;
  Object.keys(x.ELIGIENDO_DATA || {}).forEach(function (id) {
    x.ELIGIENDO_DATA[id].forEach(function (q) {
      ok(/artículo/.test(q[2]) || new Set(q[2].match(PAIS) || []).size < 2, l + " " + id + ": «" + q[0] + "» pregunta una diferencia entre países");
    });
  });
  x.Letture.EPISODI.forEach(function (e) { if (e.hunt) ok(!/típicas de|propias de/.test(e.hunt.label), l + " " + e.id + ": «" + e.hunt.label + "» pregunta de dónde es una palabra"); });
});
console.log("controles: " + checks + "   errores: " + fails);
process.exit(fails ? 1 : 0);
