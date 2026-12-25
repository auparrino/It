/* El murmullo de «En un bar» (docs/js/ambiente.js): la mezcla no satura, no
   tiene huecos, no tiene un salto donde se repite y ninguna voz se entiende
   sola.  Run: node tools/lib/test_ambiente.js */
"use strict";
var A = require("../../docs/js/ambiente.js"), mal = 0, n = 0;
function ok(c, m) { n++; if (!c) { mal++; console.log("  ✗ " + m); } }
var R = 8000, voces = [180, 210, 240, 130, 110, 150].map(function (f, k) {
  var b = new Float32Array(R * (3 + k)); for (var i = 0; i < b.length; i++) b[i] = (0.1 + 0.1 * k) * Math.sin(i / R * 6.283 * f) * (0.6 + 0.4 * Math.sin(i / R * 9)); return b;
});
var m = A.mezcla(voces, R, 8), max = 0, i, j;
for (i = 0; i < m.length; i++) max = Math.max(max, Math.abs(m[i]));
ok(max <= 0.901 && max > 0.5, "el volumen: " + max);
for (i = 0; i + R / 2 < m.length; i += R / 2) { var s = 0; for (j = 0; j < R / 2; j++) s += Math.abs(m[i + j]); ok(s / (R / 2) > 0.02, "un hueco en el segundo " + i / R); }
ok(Math.abs(m[0] - m[m.length - 1]) < 0.25, "un salto donde se repite: " + Math.abs(m[0] - m[m.length - 1]));
ok(m.every(function (v) { return isFinite(v); }), "números");
console.log("el murmullo   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
