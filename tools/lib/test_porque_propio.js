/* Fallar enseña si se dice por qué, en esa oración y no en general:
 *   - cada afirmación falsa de una lectura cita el trozo del texto que la desmiente;
 *   - cada pregunta de comprensión, el que la contesta (citas_data.js);
 *   - cada oración de «Entender la gramática» tiene su porqué;
 *   - cada chequeo de lección, el suyo.
 *   node tools/lib/test_porque_propio.js [it|pt|de|el] */
"use strict";
var pack = require("./pack.js"), solo = pack.ALL.indexOf(process.argv[2]) >= 0 ? process.argv[2] : "", n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 40) console.log("  ✗ " + m); } }
function plano(s) { return String(s || "").replace(/\s+/g, " ").replace(/[’']/g, "'").toLowerCase(); }
(solo ? [solo] : pack.ALL).forEach(function (l) {
  var x = pack(l), course = pack.data(l, "course.json");
  x.Letture.EPISODI.concat((x.PUNTATE_DATA || {}).episodes || [], (x.PUNTATE2_DATA || {}).episodes || []).forEach(function (e) {
    var t = plano(typeof e.text === "string" ? e.text : JSON.stringify(e.text || e.dialog || ""));
    (e.vf || []).forEach(function (a) {
      if (!/^(fals[oa]|falsch|λάθος)$/i.test(a[1])) return;
      ok(a[2], l + " " + e.id + ": «" + a[0] + "» es falso y no dice qué dice el texto");
      if (a[2]) ok(a[2].split(/\s*…\s*/).every(function (p) { return t.indexOf(plano(p)) >= 0; }), l + " " + e.id + ": «" + a[2] + "» no está así en el texto");
    });
  });
  // the questions of comprehension: the piece of the text that answers each (citas_data.js)
  var citas = x.CITAS_DATA || {}, vacias = 0, preg = 0;
  x.Letture.EPISODI.concat((x.PUNTATE_DATA || {}).episodes || [], (x.PUNTATE2_DATA || {}).episodes || []).forEach(function (e) {
    var q = e.questions || [], c = citas[e.id], t = plano(e.text); if (!q.length) return;
    ok(c && c.length === q.length, l + " " + e.id + ": " + q.length + " preguntas y " + (c || []).length + " citas (docs/lang/" + l + "/citas_data.js)");
    (c || []).forEach(function (f, i) { preg++; if (!f) vacias++; else ok(t.indexOf(plano(f)) >= 0, l + " " + e.id + ", pregunta " + i + ": «" + f + "» no está así en el texto"); });
  });
  ok(vacias <= preg / 15, l + ": " + vacias + " preguntas de " + preg + " sin cita");
  ((x.LAB_DATA || {}).CAPIRE || []).forEach(function (c) { (c.items || []).forEach(function (i) {
    ok(i[3] && i[3].length <= 170, l + " «Entender» " + c.id + ": «" + i[0] + "» " + (i[3] ? "tiene un porqué de " + i[3].length + " letras" : "no tiene su porqué"));
  }); });
  (course.weeks || []).forEach(function (w) { (((w.lesson || {}).blocks) || []).forEach(function (b, k) { (b.q || []).forEach(function (q) {
    ok(q.why, l + " semana " + w.week + ", bloque " + k + ": el chequeo «" + (q.stem || q.prompt) + "» no tiene porqué");
  }); }); });
});
console.log("el porqué de cada cosa   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
