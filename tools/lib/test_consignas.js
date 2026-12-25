"use strict";
/* Una consigna no nombra palabras de otro idioma. Un reemplazo automático dejó
   «Elegí el verbo que falta: *haben* o *sein*» en un ejercicio de italiano:
   toda palabra en cursiva de una consigna tiene que existir en su curso (en
   una lección, una palabra de la semana, un ejemplo o una respuesta).
   Y si dice «va con *di*», el «di» tiene que estar en la respuesta o en la
   oración: siete ejercicios de gerundio lo decían y la respuesta era
   «Essendo», «Tornando»… */
var P = require("./pack.js"), n = 0, bad = 0;
var tok = function (s) { return String(s || "").toLowerCase().match(/[\p{L}]+/gu) || []; };
P.ALL.forEach(function (l) {
  var c = P.data(l, "course.json"), sabe = {};
  var ve = function (x) { tok(typeof x === "string" ? x : JSON.stringify(x)).forEach(function (t) { sabe[t] = 1; }); };
  c.weeks.forEach(function (w) { ve(JSON.stringify(w).replace(/\\n/g, " ")); });
  c.items.forEach(function (i) { ve(i.stem || ""); ve(i.answer || ""); ve(i.accept || ""); });
  c.items.forEach(function (i) {
    var va = String(i.prompt || "").match(/va con \*([^*]+)\*/);
    if (va && tok(i.answer + " " + String(i.stem || "").split("→").pop()).indexOf(va[1].toLowerCase()) < 0) {
      bad++; console.log("FAIL " + l + " " + i.id + ": dice «va con " + va[1] + "» y no está: " + i.stem + " → " + i.answer);
    }
    (String(i.prompt || "").match(/\*[^*]+\*/g) || []).forEach(function (m) {
      tok(m).forEach(function (t) {
        n++;
        if (!sabe[t]) { bad++; console.log("FAIL " + l + " " + i.id + ": la consigna nombra «" + t + "», que no está en el curso: " + i.prompt); }
      });
    });
  });
});
console.log("consignas   palabras miradas: " + n + "   errores: " + bad);
process.exit(bad ? 1 : 0);
