/* La regla larga, en trozos (Lezione.partes): no se pierde nada de lo escrito, las marcas
 * quedan enteras en cada trozo y ninguno es un muro.   node tools/lib/test_partes.js */
"use strict";
var pack = require("./pack.js"), n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal < 20) console.log("  ✗ " + m); } }
var llana = function (s) { return s.replace(/[\s,;().]|(^|[\s.,;)*])(y|e|o)(?=\s)/g, ""); };
pack.ALL.forEach(function (l) {
  var x = pack(l), largos = 0, dos = 0;
  pack.data(l, "course.json").weeks.forEach(function (w) {
    ((w.lesson || {}).blocks || []).forEach(function (b, i) {
      if (!b.r) return;
      var id = l + " " + w.week + "." + i, q = x.Lezione.partes(b.r), textos = [];
      q.forEach(function (y) { if (y.t) textos.push(y.t); (y.items || []).forEach(function (z) { textos = textos.concat(z); }); });
      ok(q[0].k === "idea", id + ": no empieza por la idea");
      ok(textos.every(function (t) { return (t.split("*").length - 1) % 2 === 0; }), id + ": una marca partida");
      ok(llana(textos.join(" ")) === llana(b.r), id + ": falta algo de la regla");
      textos.forEach(function (t) { if (t.length > 420) largos++; });
      // the screens of the rule: all of it, in order, none empty
      var pt = x.Lezione.pantallas(b);
      ok(pt[0][0] === 0 && pt[pt.length - 1][1] === q.length && pt.every(function (z, k) { return z[1] > z[0] && (!k || pt[k - 1][1] === z[0]); }), id + ": las pantallas no cubren la regla");
      if (pt.length > 1) dos++;
    });
  });
  ok(largos <= 12, l + ": " + largos + " trozos de más de 420 letras");
  console.log("  " + l + ": " + largos + " trozos de más de 420 letras; " + dos + " reglas en dos pantallas");
});
console.log("las reglas en trozos   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
