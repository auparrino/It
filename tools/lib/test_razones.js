/* «¿Por qué?» de las lecciones (docs/lang/<código>/razones_data.js): cada razón
   es de un bloque que existe, se lee de un vistazo, no es la regla repetida y
   no promete lo que no da.  Run: node tools/lib/test_razones.js */
"use strict";
var pack = require("./pack.js"), n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; console.log("  ✗ " + m); } }
var MIN = { it: 70, pt: 30, de: 35, el: 40 };
function ws(s) { return String(s).toLowerCase().replace(/[^\p{L}\s]/gu, " ").split(/\s+/).filter(function (x) { return x.length > 3; }); }
pack.ALL.forEach(function (code) {
  var x = pack(code), R = x.RAZONES_DATA || {}, c = pack.data(code, "course.json"), B = {};
  c.weeks.forEach(function (w) { ((w.lesson || {}).blocks || []).forEach(function (b) { if (b.h) B[w.week + "|" + b.h] = b; }); });
  ok(Object.keys(R).length >= MIN[code], code + ": " + Object.keys(R).length + " razones, se esperaban " + MIN[code]);
  Object.keys(R).forEach(function (k) {
    var t = R[k], b = B[k], donde = code + " «" + k + "»";
    ok(!!b, donde + ": no hay un bloque con ese título");
    ok(t.split(/\s+/).length <= 95 && t.split(/\s+/).length >= 18, donde + ": " + t.split(/\s+/).length + " palabras");
    ok((t.match(/\*/g) || []).length % 2 === 0, donde + ": los *…* cerrados");
    if (!b) return;
    var r = ws(b.r), s = {}, en = 0;
    ws(t).forEach(function (z) { s[z] = 1; });
    r.forEach(function (z) { if (s[z]) en++; });
    ok(r.length < 8 || en / r.length < 0.75, donde + ": repite la regla (" + Math.round(en / r.length * 100) + " %)");
  });
});
console.log("el porqué de las reglas   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
