/* Los títulos de las lecturas de los hilos, de los cuatro idiomas: para ofrecer
 * una lectura de otro idioma hace falta su nombre, y ese paquete no está cargado.
 *
 *   node tools/lib/build_hilos.js        docs/lang/hilos_data.js → docs/lang/hilos_titulos.js
 */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("./pack.js"), box = {};
var src = path.join(pack.DOCS, "lang", "hilos_data.js");
if (fs.existsSync(src)) new Function("window", "globalThis", fs.readFileSync(src, "utf8"))(box, box);
var out = {}, n = 0;
pack.ALL.forEach(function (code) {
  var L = pack(code).Letture; out[code] = {};
  (box.HILOS_DATA || []).forEach(function (h) {
    ((h.l || {})[code] || []).forEach(function (id) {
      var e = L.byId(id);
      if (!e) throw new Error("hilo " + h.id + ": no existe la lectura " + code + " " + id);
      if (!out[code][id]) { out[code][id] = [e.title, e.week]; n++; }
    });
  });
});
fs.writeFileSync(path.join(pack.DOCS, "lang", "hilos_titulos.js"), "/* Generado por tools/lib/build_hilos.js: no editar. {idioma: {lectura: [título, semana]}} */\n" +
  "(typeof window !== \"undefined\" ? window : globalThis).HILOS_TITULOS = " + JSON.stringify(out).replace(/\},"/g, "},\n\"").replace(/\],"/g, "],\n\"") + ";\n");
console.log("hilos: " + (box.HILOS_DATA || []).length + " hilos, " + n + " títulos");
