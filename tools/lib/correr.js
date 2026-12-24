/* Las mismas pruebas de «npm test», varias a la vez (npm run test:rapido).
 *
 *   node tools/lib/correr.js [filtro]      solo las que tengan ese texto
 *   node tools/lib/correr.js de            las del alemán, y las comunes que se pueden correr para un idioma
 *
 * Lee los comandos de package.json (test:it, test:pt…): no hay otra lista. */
"use strict";
var cp = require("child_process"), path = require("path"), os = require("os");
var ROOT = path.join(__dirname, "..", ".."), S = require(path.join(ROOT, "package.json")).scripts, F = process.argv[2] || "";
var LANG = /^(it|pt|de|el)$/.test(F) ? F : "", UNO = /(test_apoyo|test_coherencia|test_exigencia|test_gramlet|check_eligiendo|check_expediente|check_enigmas|check_enredos|check_claves|test_preguntas|test_porque_propio)\.js$|test_norma43\.py$/;
var cmds = [];
Object.keys(S).filter(function (k) { return /^test:(it|pt|de|el|lib|content)$/.test(k); }).forEach(function (k) {
  S[k].split("&&").map(function (c) { return c.trim(); }).forEach(function (c) { 
    if (!c) return;
    if (!LANG) { if (c.indexOf(F) >= 0) cmds.push(c); }
    else if (c.indexOf("tools/" + LANG + "/") >= 0) cmds.push(c);
    else if (UNO.test(c)) cmds.push(c + " " + LANG);
  });
});
var i = 0, vivos = 0, mal = [], t0 = Date.now(), N = Math.max(2, Math.min(8, os.cpus().length));
function uno() {
  if (i >= cmds.length) { if (!vivos) fin(); return; }
  var c = cmds[i++], t = Date.now(); vivos++;
  cp.exec(c, { cwd: ROOT, maxBuffer: 1 << 26 }, function (e, out, err) {
    vivos--;
    var s = Math.round((Date.now() - t) / 1000);
    if (e) { mal.push(c); console.log("✗ " + c + " (" + s + " s)\n" + (out + err).trim().split("\n").slice(-25).join("\n") + "\n"); }
    else if (s > 25) console.log("  " + c + ": " + s + " s");
    uno();
  });
}
function fin() { console.log(cmds.length + " pruebas, " + mal.length + " con errores (" + Math.round((Date.now() - t0) / 1000) + " s)"); process.exit(mal.length ? 1 : 0); }
for (var k = 0; k < N; k++) uno();
