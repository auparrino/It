/* Las preguntas de las lecturas no se contestan de vista.  El dueño: «este tipo de
 * respuestas son obvias cuál es la correcta»; «siempre el orden es vero, falso, non si dice:
 * nunca me tocó un vero, vero, falso».
 *   node tools/lib/test_preguntas.js [it|pt|de|el] [--ver]
 * Por idioma: la correcta no es la más larga más veces de lo que daría el azar, y casi
 * nunca mucho más larga; ninguna opción repetida.  Las afirmaciones de verdadero, falso o
 * no se dice son cinco o más, hay de las tres y no una de cada una: la ronda saca tres. */
"use strict";
var pack = require("./pack.js"), arg = process.argv.slice(2), solo = arg.filter(function (a) { return pack.ALL.indexOf(a) >= 0; })[0], ver = arg.indexOf("--ver") >= 0, n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 60 || ver) console.log("  ✗ " + m); } }
var DE = ["LETTURE_DATA", "IDEE_DATA", "PUNTATE_DATA", "PUNTATE2_DATA", "TRAMO_DATA", "RADIO_DATA", "REALE_DATA"];
pack.ALL.forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), hechas = {};
  DE.forEach(function (k) {
    var vis = new Set(), t = 0, larga = 0, mucho = [], azar = 0;
    (function w(o, id) {
      if (!o || typeof o !== "object" || vis.has(o)) return; vis.add(o); id = o.id || id;
      if (Array.isArray(o) && typeof o[0] === "string" && Array.isArray(o[1]) && o[1].length >= 3 && o[1].indexOf(o[2]) >= 0) {
        if (hechas[id + o[0]]) return; hechas[id + o[0]] = 1;
        var otras = o[1].filter(function (y) { return y !== o[2]; }), L = Math.max.apply(null, otras.map(function (y) { return y.length; }));
        t++; azar += 1 / o[1].length; if (o[2].length > L) larga++;
        if (o[2].length > L * 1.3 && o[2].length - L > 5) mucho.push(id + ": " + o[0] + " → " + o[2] + "  (" + otras.join(" / ") + ")");
        ok(new Set(o[1].map(function (y) { return y.toLowerCase().trim(); })).size === o[1].length, l + " " + id + ": opción repetida en «" + o[0] + "»");
        return;
      }
      if (Array.isArray(o.vf) && /^(LETTURE|IDEE|PUNTATE2?)_DATA$/.test(k) && !hechas["vf" + id]) {
        hechas["vf" + id] = 1;
        var c = {}; o.vf.forEach(function (y) { var a = String(y[1]).toLowerCase(); c[a] = (c[a] || 0) + 1; }); var v = Object.keys(c).map(function (a) { return c[a]; });
        ok(o.vf.length >= 5 && v.length === 3 && Math.max.apply(null, v) >= 2, l + " " + id + ": " + o.vf.length + " afirmaciones, " + JSON.stringify(c));
        ok(new Set(o.vf.map(function (y) { return y[0]; })).size === o.vf.length, l + " " + id + ": afirmación repetida");
      }
      Object.keys(o).forEach(function (q) { w(o[q], id); });
    })(x[k], k);
    if (t < 20) return;
    ok(larga <= azar + 2.2 * Math.sqrt(t * 0.22), l + " " + k + ": la correcta es la más larga en " + larga + " de " + t + " (el azar da " + Math.round(azar) + ")");
    ok(mucho.length <= t * 0.03, l + " " + k + ": en " + mucho.length + " de " + t + " la correcta se nota por larga" + (ver ? "\n      " + mucho.join("\n      ") : ""));
  });
});
console.log("las preguntas de las lecturas   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
