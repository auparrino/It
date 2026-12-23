/* La biblioteca con buscador (docs/js/buscador.js):
   - el índice tiene cada lección, lectura, episodio, escucha, duelo, regla,
     escena y palabra del curso: todo se puede encontrar;
   - busca sin tildes ni mayúsculas, en español y en la lengua;
   - lo que mejor cae va primero.
     node tools/lib/test_buscador.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok;

pack.ALL.forEach(function (code) {
  var x = pack(code), B = x.Buscador, c = pack.data(code, "course.json"), I = B.indice(x, c);
  var n = function (kind) { return I.filter(function (e) { return e.go[0] === kind; }).length; };
  var sum = function (f) { return c.weeks.reduce(function (a, w) { return a + f(w); }, 0); };
  T.eq(n("bloque"), sum(function (w) { return ((w.lesson || {}).blocks || []).length; }), code + ": todas las reglas de las lecciones");
  T.eq(n("palabra"), sum(function (w) { return (w.vocab || []).length; }), code + ": todas las palabras");
  T.eq(n("ep"), x.Letture.EPISODI.length, code + ": todas las lecturas");
  T.eq(n("puntata"), x.Puntate.eps().length, code + ": los episodios de las historias");
  T.eq(n("duello"), x.Duelli.DUELLI.length, code + ": todos los duelos");
  T.eq(n("reale"), x.Reale.DATA.length, code + ": los textos de verdad");
  if (x.RADIO_DATA) T.eq(n("radio"), x.RADIO_DATA.EPISODI.length, code + ": la radio");
  ok(I.every(function (e) { return e.t && e.w >= 1 && e.w <= 52; }), code + ": cada entrada con título y semana");
  // each thing is found by its own title
  var lost = I.filter(function (e, i) { return i % 7 === 0 && B.buscar(I, e.t).indexOf(e) < 0; });
  ok(!lost.length, code + ": cada cosa se encuentra por su título (" + lost.slice(0, 3).map(function (e) { return e.t; }).join(" | ") + ")");
  ok(!B.buscar(I, "").length && !B.buscar(I, "zzqx").length, code + ": sin nada que buscar, nada");
  ok(B.buscar(I, "", "duelo").every(function (e) { return e.k === "duelo"; }) && B.buscar(I, "", "duelo").length, code + ": un tipo solo");
});
var first = function (code, q) { var x = pack(code), I = x.Buscador.indice(x, pack.data(code, "course.json")); return x.Buscador.buscar(I, q); };
ok(first("de", "dativo").length > 3 && first("de", "dativo").slice(0, 3).every(function (e) { return /dativo/i.test(e.t); }), "de: «dativo» trae primero lo que lo dice en el título");
ok(first("el", "ερχομαι").length > 0, "el: sin tildes también");
ok(first("it", "matteotti").length > 0 && first("it", "Matteotti").length === first("it", "matteotti").length, "it: un nombre, con o sin mayúscula");
ok(first("pt", "subjuntivo").length > 3, "pt: un tema en español");
ok(/mar\b/.test(first("el", "mar")[0].d), "el: «mar» trae primero θάλασσα: " + first("el", "mar")[0].t);
ok(first("de", "Kant").slice(0, 4).some(function (e) { return e.k === "leer"; }), "de: «Kant» encuentra sus lecturas");
ok(first("el", "Sócrates").some(function (e) { return e.k === "leer"; }), "el: «Sócrates», escrito en castellano, encuentra su lectura");
T.done();
