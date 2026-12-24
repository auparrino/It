/* Las lecciones de un idioma, bloque por bloque, con lo que explican, para escribir o
   revisar sus claves (docs/lang/<código>/claves_data.js).
   node tools/audit/bloques.js <idioma> [desde] [hasta]     cada bloque: semana.número, título, regla, trampa
   node tools/audit/bloques.js <idioma> duelos              cada duelo: sus dos lados, en orden, y ejemplos */
"use strict";
var pack = require("../lib/pack.js"), l = process.argv[2], x = pack(l), co = pack.data(l, "course.json");
if (process.argv[3] === "duelos") {
  x.DUELLI_DATA.DUELLI.forEach(function (d) {
    console.log("\n" + d.id + "  (semana " + d.week + ")  " + d.title + "  |  " + d.sub);
    [0, 1].forEach(function (k) { d.items.filter(function (i) { return (i.k ? 1 : 0) === k; }).slice(0, 3).forEach(function (i) { console.log("   lado " + k + ": " + i.s.replace("___", "[" + i.a + "]") + "  (no: " + i.b + ")  " + i.why); }); });
  });
} else {
  var a = +process.argv[3] || 1, b = +process.argv[4] || 52;
  co.weeks.forEach(function (w) {
    if (w.week < a || w.week > b || w.boss || !w.lesson) return;
    console.log("\n== semana " + w.week + ": " + w.title);
    w.lesson.blocks.forEach(function (y, i) { console.log(w.week + "." + i + " «" + y.h + "»: " + String(y.r || (y.p || []).join(" ")).slice(0, 420) + (y.warn ? " ⚠ " + String(y.warn).slice(0, 260) : "")); });
  });
}
