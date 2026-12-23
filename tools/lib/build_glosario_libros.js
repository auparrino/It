/*
 * El glosario de los libros en italiano y portugués: lo que el curso no enseña
 * y los libros usan.
 *
 *   node tools/lib/build_glosario_libros.js [it pt]
 *
 * Lee tools/<código>/glosario_a_mano.txt y biblioteca_glosario.txt, una línea por palabra:
 *   forma, forma = lema: castellano
 * y escribe docs/lang/<código>/biblioteca/glosario.json, {forma: [lema, castellano]}.
 * Las formas son las que salen en los libros.  El alemán y el griego tienen el
 * suyo, armado de otra manera (build_biblioteca_deel.js).
 */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("./pack.js");
function build(code) {
  var out = {};
  // written by hand first (a third element says so: it goes before the glossary of the course)
  ["glosario_a_mano.txt", "biblioteca_glosario.txt"].forEach(function (f, k) { read(path.join(pack.ROOT, "tools", code, f), out, k === 0); });
  return out;
}
// «viço: lozanía (hoy «viço»)»: once the books are spelled as today, it says nothing
function limpia(es, f) {
  return es.replace(/\s*[(;,]?\s*\(?(?:hoy(?: se escribe)?|errata (?:de|por))\s+«([^»]+)»(?:, (?:masculino|femenino))?\)?/g, function (m, w) { return w.toLowerCase() === f ? (/^\s*;/.test(m) && /\)$/.test(m) ? ")" : "") : m; }).trim();
}
function read(src, out, mano) {
  fs.readFileSync(src, "utf8").split("\n").forEach(function (l, i) {
    if (!l.trim() || l[0] === "#") return;
    var m = /^(.+?) = ([^:]+): (.+)$/.exec(l);
    if (!m) throw new Error(src + ":" + (i + 1) + ": " + l);
    m[1].split(", ").forEach(function (f) { if (!out[f]) out[f] = [m[2].trim(), limpia(m[3].trim(), f)].concat(mano ? [1] : []); });
  });
}
function render(o) { return "{\n" + Object.keys(o).sort().map(function (k) { return JSON.stringify(k) + ":" + JSON.stringify(o[k]); }).join(",\n") + "\n}\n"; }
module.exports = { build: build, render: render };
if (require.main === module) (process.argv.length > 2 ? process.argv.slice(2) : ["it", "pt"]).forEach(function (code) {
  var o = build(code), f = path.join(pack.langDir(code), "biblioteca", "glosario.json");
  fs.writeFileSync(f, render(o));
  console.log(code + ": " + Object.keys(o).length + " formas, " + Math.round(fs.statSync(f).size / 1024) + " KB");
});
