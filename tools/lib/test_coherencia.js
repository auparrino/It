/* La app no se contradice (tools/lib/coherencia.js, sobre todo lo que junta
 * tools/lib/dichos.js: lecciones, chequeos, ejercicios, duelos, «Entender la
 * gramática», fichas, calcos, cadenas, casos, banco…):
 *
 *   1. una oración que un lugar da por buena no está dada por mala en otro;
 *   2. el mismo castellano, en dos lugares, acepta las mismas respuestas.
 *
 * Los casos en que las dos cosas son ciertas (la situación es otra, uno pide
 * lo formal) están leídos y anotados, con su porqué, en
 * tools/lib/coherencia_vistos/<idioma>.txt, una línea por caso:
 *
 *   id que la da por mala o que la rechaza | la oración | por qué no se contradicen
 *
 *   node tools/lib/test_coherencia.js [it|pt|de|el] [--faltan]    (--faltan: las líneas para completar) */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("./pack.js"), C = require("./coherencia.js");
var only = pack.ALL.indexOf(process.argv[2]) >= 0 ? process.argv[2] : "", faltan = process.argv.indexOf("--faltan") > 0, fails = 0, n = 0;
var N = function (s) { return String(s).toLowerCase().replace(/[«»"“”„.!?¿¡;,:…]/g, " ").replace(/\s+/g, " ").trim(); };
pack.ALL.filter(function (c) { return !only || c === only; }).forEach(function (code) {
  var f = path.join(__dirname, "coherencia_vistos", code + ".txt"), ok = {}, usados = {};
  if (fs.existsSync(f)) fs.readFileSync(f, "utf8").split("\n").forEach(function (l) {
    if (/^\s*(#|$)/.test(l)) return;
    var p = l.split("|").map(function (s) { return s.trim(); });
    if (p.length < 3 || p[2].length < 4) { fails++; console.log("FAIL " + code + ": falta el porqué en «" + l + "»"); return; }
    ok[N(p[0]) + "|" + N(p[1])] = 1;
  });
  var ve = function (id, t, m) { n++; var k = N(id) + "|" + N(t); if (ok[k]) { usados[k] = 1; return; } fails++; if (faltan) console.log(id + " | " + t + " | "); else if (fails <= 60) console.log("FAIL " + code + " " + m); };
  C.choques(code).forEach(function (r) { ve(r.id, r.t, "«" + r.t + "»: mal en " + r.src + " " + r.id + " (s" + r.w + "), bien en " + r.en[0].src + " " + r.en[0].id + " (s" + r.en[0].w + ")"); });
  C.rechazos(code).forEach(function (r) { ve(r.it.id, r.t, r.it.id + " «" + r.it.stem + "» no acepta «" + r.t + "», que es de " + r.src + " " + r.id); });
  Object.keys(ok).forEach(function (k) { if (!usados[k]) { fails++; console.log("FAIL " + code + ": sobra en coherencia_vistos: " + k); } });
});
if (!faltan) console.log("la app no se contradice   controles: " + n + "   errores: " + fails);
process.exit(fails && !faltan ? 1 : 0);
