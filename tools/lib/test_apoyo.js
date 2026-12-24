/* Cada ejercicio suelto apunta a la lección que lo explica (docs/js/apoyo.js):
 * los duelos, «La misma frase», «Entender la gramática», los calcos y las
 * cadenas.  El bloque existe, es de su semana o de una anterior y habla de las
 * formas que se preguntan: nada se pide antes de explicarse, y lo que dice uno
 * se puede comparar con lo que dice el otro.
 *
 *   node tools/lib/test_apoyo.js [it|pt|de|el] */
"use strict";
var pack = require("./pack.js"), only = process.argv[2], fails = 0, n = 0;
function ok(c, m) { n++; if (!c) { fails++; if (fails <= 80) console.log("FAIL " + m); } }
function plano(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ").replace(/[’‘]/g, "'"); }
function ws(s) { return plano(s).match(/[\p{L}']+/gu) || []; }

pack.ALL.filter(function (c) { return !only || c === only; }).forEach(function (code) {
  var x = pack(code), course = pack.data(code, "course.json"), A = x.Apoyo, hay = {};
  ok(A, code + ": apoyo.js carga"); if (!A) return;
  var P = function (k, week, formas) {
    hay[k] = 1;
    var l = A.lista(k);
    ok(l.length, code + " " + k + " (semana " + week + "): sin bloque que lo explique (apoyo_data.js)"); if (!l.length) return;
    var texto = "";
    l.forEach(function (p) {
      var b = A.buscar(course, p[0], p[1]);
      ok(b, code + " " + k + ": no existe el bloque «" + p[1] + "» en la semana " + p[0]);
      ok(p[0] <= week, code + " " + k + " es de la semana " + week + " y su regla recién se explica en la " + p[0]);
      if (b) texto += " " + JSON.stringify(course.weeks[p[0] - 1].lesson.blocks[b.i]);
    });
    if (!texto || !formas) return;
    // at least one of the forms at stake is named in what explains it
    var t = {}; ws(texto).forEach(function (w) { t[w] = 1; });
    formas.forEach(function (f) { var w = ws(f); ok(!w.length || w.some(function (q) { return t[q] || Object.keys(t).some(function (z) { return z.length > 3 && q.length > 3 && z.slice(0, 4) === q.slice(0, 4); }); }), code + " " + k + ": su bloque no nombra «" + f + "»"); });
  };
  ((x.Duelli || {}).DUELLI || []).forEach(function (d) { P("duel:" + d.id, d.week, d.title.split(/\s+o\s+/).length === 2 ? d.title.split(/\s+o\s+/) : null); });
  ((x.Sentido || {}).DATA || []).forEach(function (s) { P("sent:" + s.id, s.week); });
  ((x.Lab || {}).CAPIRE || []).forEach(function (s) { P("capire:" + s.id, s.week || 1); });
  ((x.Finos || {}).CALCOS || []).forEach(function (c) { P("calco:" + c.id, c.week); });
  ((x.Finos || {}).CADENAS || []).forEach(function (c) { P("cadena:" + c.id, c.week, [c.t]); });
  Object.keys(A.DATA).forEach(function (k) { ok(hay[k] || /^oido:/.test(k), code + " " + k + ": apunta, pero ese ejercicio no existe"); });
  // the button «¿Por qué?» opens it, on the side that was asked
  ((x.Duelli || {}).DUELLI || []).forEach(function (d) {
    var it = x.Duelli.item(d, 0), b = x.Porque.blockFor(it, { course: course, unlocked: 52 });
    ok(!A.lista("duel:" + d.id).length || b && A.lista("duel:" + d.id).some(function (p) { return p[0] === b.week; }), code + " duel:" + d.id + ": «¿Por qué?» no abre su bloque");
  });
});
console.log("la lección de cada ejercicio suelto   controles: " + n + "   errores: " + fails);
process.exit(fails ? 1 : 0);
