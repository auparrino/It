/* La escucha de la semana (docs/js/escucha.js, docs/lang/<código>/escucha_data.js), sin navegador:
 *   - cada semana con texto tiene la suya: seis cambios y seis piezas;
 *   - lo que se oye está en el texto, entero y una sola vez; lo escrito es otra cosa y no
 *     aparece en esa oración (se vería el truco); dos cambios no se pisan;
 *   - las tres formas de una pieza son distintas también al oído (no cambian solo una tilde o
 *     una mayúscula), y las malas no están en el texto;
 *   - todo dice por qué, corto y en castellano.
 *   node tools/lib/test_escucha.js [it|pt|de|el] [--faltan] */
"use strict";
var pack = require("./pack.js"), solo = pack.ALL.indexOf(process.argv[2]) >= 0 ? [process.argv[2]] : pack.ALL, faltan = process.argv.indexOf("--faltan") > 0, n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 60) console.log("  ✗ " + m); } }
function oido(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ").replace(/[^\p{L}\p{N}]+/gu, " ").trim(); }
solo.forEach(function (l) {
  var x = pack(l), E = x.Escucha, sin = [];
  for (var w = 1; w <= 52; w++) {
    var t = x.Suoni.dgFor(w), d = E.DATA[w], q = l + " semana " + w;
    if (!t) { ok(!d, q + ": hay datos y no hay texto"); continue; }
    if (!d) { sin.push(w); continue; }
    ok(d.cambios.length === 6 && d.piezas.length === 6, q + ": van seis cambios y seis piezas");
    var T = t.text, zonas = [], O = E.oraciones(T);
    d.cambios.forEach(function (c) {
      var i = E.donde(T, c[0]), o = O.filter(function (s) { return E.donde(s, c[0]) >= 0; });
      ok(i >= 0 && E.donde(T.slice(i + 1), c[0]) < 0, q + ": «" + c[0] + "» tiene que estar entero y una sola vez en el texto");
      ok(o.length === 1 && oido(o[0]).split(" ").indexOf(oido(c[1])) < 0, q + ": «" + c[1] + "» ya está en esa oración");
      ok(oido(c[0]) !== oido(c[1]) && c[0].split(/\s+/).length <= 3 && c[1].split(/\s+/).length <= 3, q + ": «" + c[1] + "» en lugar de «" + c[0] + "»");
      ok(c[2] && c[2].length >= 15 && c[2].length <= 170 && (c[2].split("*").length - 1) % 2 === 0, q + ": «" + c[0] + "» no dice qué cambia, o es largo");
      ok(!zonas.some(function (z) { return i < z[1] && i + c[0].length > z[0]; }), q + ": dos cambios se pisan en «" + c[0] + "»");
      zonas.push([i, i + c[0].length]);
      ok(/^\p{Lu}/u.test(c[0]) === /^\p{Lu}/u.test(c[1]), q + ": la mayúscula delata a «" + c[1] + "»");
    });
    ok(new Set(d.cambios.map(function (c) { return O.findIndex(function (s) { return E.donde(s, c[0]) >= 0; }); })).size >= Math.min(4, O.length), q + ": los cambios están todos juntos");
    ok(E.partes(w).filter(function (p) { return p.c != null; }).length === 6, q + ": no se arman los seis cambios");
    var vistas = {};
    d.piezas.forEach(function (p, k) {
      var h = E.hueco(w, k);
      ok(h.dice && E.donde(T, p[0]) >= 0, q + ": «" + p[0] + "» no está en el texto");
      ok(!vistas[p[0]], q + ": «" + p[0] + "» repetida"); vistas[p[0]] = 1;
      ok(p.length === 3 && new Set([p[0], p[1][0], p[2][0]].map(oido)).size === 3, q + ": las formas de «" + p[0] + "» suenan igual: " + p[1][0] + " / " + p[2][0]);
      [p[1], p[2]].forEach(function (z) {
        ok(z[1] && z[1].length >= 15 && z[1].length <= 190 && (z[1].split("*").length - 1) % 2 === 0, q + ": «" + z[0] + "» no dice por qué no, o es largo");
        ok((" " + oido(T) + " ").indexOf(" " + oido(z[0]) + " ") < 0, q + ": «" + z[0] + "» también está en el texto");
      });
    });
  }
  if (faltan) console.log(l + ": faltan " + (sin.join(", ") || "ninguna"));
  else ok(!sin.length, l + ": semanas con texto y sin escucha: " + sin.join(", "));
});
console.log("la escucha de la semana   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
