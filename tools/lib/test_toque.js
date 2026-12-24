/* El diccionario de tocar palabras del alemán y del griego (data/toque.json).
 *   node tools/lib/test_toque.js
 * Está al día con el curso, cubre lo que se lee en los ejercicios, y en alemán
 * un sustantivo solo se encuentra con mayúscula («suche» no es «die Suche»). */
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process"), pack = require("./pack.js");
var MIN = { de: 94, el: 96 }, mal = 0, n = 0;
function ok(c, m) { n++; if (!c) { mal++; console.log("  ✗ " + m); } }
var sale = cp.execFileSync("node", [path.join(__dirname, "build_glosario_curso.js"), "--ver"], { encoding: "utf8", maxBuffer: 1 << 26 });
sale.trim().split("\n").forEach(function (l) {
  var r = JSON.parse(l), hay = JSON.parse(fs.readFileSync(path.join(pack.langDir(r.code), "data", "toque.json"), "utf8"));
  ok(JSON.stringify(hay) === JSON.stringify(r.out), r.code + ": toque.json no está al día (node tools/lib/build_glosario_curso.js)");
  ok(r.pct >= MIN[r.code], r.code + ": se pueden tocar " + r.pct + " de cada 100 palabras (mínimo " + MIN[r.code] + "); sumá las que faltan en tools/" + r.code + "/glosario_curso.txt");
  Object.keys(hay).forEach(function (f) {
    var g = hay[f];
    ok(g.length === 3 && g[0] && g[1] && g[2] > 0, r.code + ": «" + f + "» está incompleta");
    if (r.code === "de" && f === f.toLowerCase()) ok(!/^(der|die|das)\s+[A-ZÄÖÜ]/.test(g[0]), "de: «" + f + "» en minúscula dice «" + g[0] + "»");
  });
});
console.log(n + " controles del diccionario de tocar, " + mal + " errores");
process.exit(mal ? 1 : 0);
