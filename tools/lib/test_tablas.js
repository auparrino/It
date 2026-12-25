/* Las preguntas que la lección arma con una tabla: no se contestan de vista
 * (la única opción que empieza como lo que se pregunta) y, si las opciones son
 * de varios tiempos del mismo verbo, la consigna dice cuál.
 *
 *   node tools/lib/test_tablas.js */
"use strict";
var pack = require("./pack.js"), fails = 0, n = 0;
function ok(c, m) { n++; if (!c) { fails++; if (fails <= 30) console.log("FAIL " + m); } }
pack.ALL.forEach(function (code) {
  var x = pack(code), co = pack.data(code, "course.json");
  x.Rivales.learn(co);
  var ini = function (s) { return (x.Rivales.fold(s).match(/[a-zα-ω]{3,}/g) || []).map(function (w) { return w.slice(0, 3); }); };
  var tiempos = function (f) { try { return (x.Diagnosi.verbForms(f) || []).map(function (v) { return v.tense; }); } catch (e) { return []; } };
  co.weeks.forEach(function (w) {
    ((w.lesson || {}).blocks || []).forEach(function (b, i) {
      if (!b.table) return;
      var s = 7 + w.week * 31 + i, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }, seen = {};
      for (var k = 0; k < 25; k++) {
        var q = x.Lezione.tableQuestion(b, r, null, w.week); if (!q) return; if (seen[q.stem]) continue; seen[q.stem] = 1;
        var id = code + " s" + w.week + " b" + i + ": " + q.prompt + " · " + q.stem + " → " + q.answer + " [" + q.options.join(" / ") + "]";
        if (/número/.test(q.prompt)) continue;
        // said as a question, or as the card of its row with a hole; never «Colocación: x → Castellano»
        ok(/^¿/.test(q.prompt) ? q.stem.indexOf(" → ") < 0 || !q.par : q.par && q.par[1] && q.par[2], "ni pregunta ni ficha: " + id);
        var pide = ini(q.stem.split(" → ")[0].replace(/^[^:]*: /, "")), como = function (o) { return ini(o).some(function (t) { return pide.indexOf(t) >= 0; }); };
        ok(!(como(q.answer) && !q.options.some(function (o) { return o !== q.answer && como(o); })), "se contesta de vista: " + id);
        // a column or a heading that names it, or the name beside the question
        if (!x.Diagnosi || /\s/.test(q.answer)) continue;
        var a = tiempos(q.answer), mezcla = a.length && q.options.some(function (o) { var t = tiempos(o); return t.length && !t.some(function (z) { return a.indexOf(z) >= 0; }); });
        if (mezcla) ok(/\(.+\)$|: ./.test(q.prompt) || /pres|perf|fut|cond|cong|subj|que eu|imp|part|gerund|Lei|você|formal|habla|corto|largo|pasado|remoto|irregular/i.test(q.stem) || /presente|conjuga/i.test(b.h) || w.week <= 10, "no dice el tiempo: " + id);
      }
    });
  });
});
console.log("las preguntas de las tablas   controles: " + n + "   errores: " + fails);
process.exit(fails ? 1 : 0);
