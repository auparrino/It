/* Textos que la app muestra tal cual, sin pasar por la negrita y la cursiva: si uno lleva
   *asteriscos*, el alumno ve los asteriscos.  Y las tarjetas de los mapas, con su frase.
   Run: node tools/lib/test_marcas.js */
"use strict";
var pack = require("./pack.js"), fails = 0, checks = 0;
function plano(t, donde) {
  checks++;
  if (t && /\*[^\s*][^*]*\*/.test(t)) { fails++; console.log("FAIL " + donde + ": se ven los asteriscos: " + t); }
}
pack.LANGS.forEach(function (l) {
  var x = pack(l);
  ((x.DUELLI_DATA || {}).DUELLI || []).forEach(function (d) { plano(d.title, l + " duelo " + d.id); plano(d.sub, l + " duelo " + d.id); });
  ((x.FRASI_DATA || {}).SCENES || []).forEach(function (s) { plano(s.name, l + " escena " + s.id); plano(s.blurb, l + " escena " + s.id); });
  (x.EXPEDIENTE_DATA || []).forEach(function (c) { plano(c.q, l + " caso " + c.id); plano(c.es, l + " caso " + c.id);
    c.docs.forEach(function (d) { plano(d.q, l + " caso " + c.id); (d.nota || []).forEach(function (n) { plano(n, l + " caso " + c.id); }); }); });
  var il = (x.LANG || {}).interlang;
  if (il) (typeof il.list === "function" ? [] : il.list).forEach(function (r) { plano(r[1], l + " cuaderno " + r[0]); });
  // dos respuestas buenas van en la lista, no pegadas con una barra: nadie escribe «Άσε/Άφησε»
  pack.data(l, "course.json").items.forEach(function (i) {
    checks++;
    if (/[^\s\d]\/[^\s\d]/.test(i.answer || "") && ["cloze", "typed", "translate", "dictation", "fixerr"].indexOf(i.type) >= 0) { fails++; console.log("FAIL " + l + " " + i.id + ": dos respuestas en una: " + i.answer); }
  });
  var sc = (x.MAPAS_DATA || {}).scenes || {};
  Object.keys(sc).forEach(function (k) { checks++; if (sc[k].prep && !(sc[k].cap && sc[k].es)) { fails++; console.log("FAIL " + l + " mapa " + k + ": sin frase o sin explicación"); } });
});
console.log("marcas: " + checks + " controles, " + fails + " errores");
process.exit(fails ? 1 : 0);
