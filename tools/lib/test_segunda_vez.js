/* La segunda vez que sale un ejercicio («Para revisar») la regla va tapada:
 * nunca muestra la respuesta.  En griego la mostraba en 1.062 de 2.649 notas
 * (la tabla de letras de devolucion.js solo tenía las latinas).
 *
 *   node tools/lib/test_segunda_vez.js */
"use strict";
var pack = require("./pack.js"), fails = 0, n = 0;
pack.ALL.forEach(function (code) {
  var c = pack(code), D = c.Devolucion, low = function (s) { return String(s).normalize("NFC").toLowerCase(); };
  pack.data(code, "course.json").items.forEach(function (it) {
    if (!it.note || !it.answer || String(it.answer).length < 4) return;
    var r = D.retryNote(it), a = low(it.answer).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    n++;
    if (r && new RegExp("(^|[^\\p{L}])" + a + "($|[^\\p{L}])", "u").test(low(r))) { fails++; if (fails < 20) console.log("FAIL " + code + " " + it.id + ": la nota tapada dice «" + it.answer + "»: " + r); }
  });
});
console.log("controles: " + n + "   errores: " + fails);
process.exit(fails ? 1 : 0);
