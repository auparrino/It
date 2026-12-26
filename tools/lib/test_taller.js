/* «Taller» (docs/js/taller.js y docs/lang/<código>/taller_data.js): cada
 * renglón se puede tocar y corregir, la buena es una sola o las que se
 * marcaron, y vuelve en el repaso.
 *   node tools/lib/test_taller.js */
"use strict";
var pack = require("./pack.js"), n = 0, fails = 0;
function ok(c, m) { n++; if (!c) { fails++; console.log("FAIL " + m); } }

pack.ALL.forEach(function (code) {
  var x = pack(code), T = x.Taller, E = x.Engine, C = pack.data(code, "course.json"), V = E.VERDICT;
  ok(T && T.LUGAR.length >= 20 && T.FUERZA.length >= 12 && T.CRECE.length >= 10, code + ": los tres ejercicios tienen material");
  var bloque = function (w, b, q) { var L = (C.weeks[w - 1] || {}).lesson; ok(L && L.blocks[b], code + " " + q + ": la semana " + w + " no tiene bloque " + b); };
  var vistas = {};
  T.LUGAR.concat(T.FUERZA).forEach(function (y) {
    var it = T.item(y), q = y.id + " «" + y.s + "»";
    bloque(y.week, y.b, q);
    ok(!vistas[y.s], code + " " + q + ": repetido"); vistas[y.s] = 1;
    ok(it.options.length >= (y.t === "lugar" ? 3 : 2) && new Set(it.options).size === it.options.length, code + " " + q + ": opciones");
    ok(it.options.indexOf(it.answer) >= 0 && it.accept.every(function (a) { return it.options.indexOf(a) >= 0; }), code + " " + q + ": la buena está");
    ok(y.es && y.why && y.why.length >= 20 && /[.!?»]$/.test(y.why), code + " " + q + ": le falta el castellano o el porqué");
    // touched wrong is wrong, and right is right, as the app grades it
    it.options.forEach(function (o) {
      var v = E.grade(o, it), bien = it.accept.indexOf(o) >= 0;
      ok(bien ? v === V.RIGHT : v !== V.RIGHT || o !== it.answer, code + " " + q + ": corrige mal «" + o + "»");
    });
    var r = x.Drills.reviewItem({}, y.id, { state: {} });
    ok(r && r.answer === it.answer, code + " " + q + ": no vuelve en el repaso");
    if (y.t === "lugar") ok(it.accept[0].replace(/\s+/g, " ") === y.s.replace(/^\{\} |\{\}\s?/g, "").replace(/[{}]/g, "").replace(/\s+([.!?])/g, "$1"), code + " " + q + ": la oración armada no es la del renglón: " + it.accept[0]);
    else ok(it.fuerza.sil.length === y.s.split("·").length && (y.s.match(/\*/g) || []).length === 2 && !/[*]/.test(it.fuerza.sil.join("")), code + " " + q + ": sílabas");
    if (y.t === "fuerza" && code === "el") {
      ok(it.answer.split(": ")[1] === y.s.replace(/[·*]/g, ""), code + " " + q + ": el acento cae mal: " + it.answer);
      ok(!/[άέήίόύώ]/.test(it.fuerza.sil.join("")), code + " " + q + ": el acento se ve antes de contestar");
    }
  });
  var ids = {};
  T.CRECE.forEach(function (c) {
    var q = c.id; bloque(c.week, c.b, q);
    ok(!ids[c.id] && c.t && c.es && c.de && c.pasos.length >= 3 && c.pasos.length <= 5, code + " " + q + ": armado"); ids[c.id] = 1;
    T.sube(c.id).forEach(function (it, k) {
      ok(c.pasos[k].length === 4 && it.prompt.length > 8 && it.es && it.note.length >= 15, code + " " + q + " paso " + (k + 1) + ": le falta algo");
      ok(it.answer !== it.stem, code + " " + q + " paso " + (k + 1) + ": no cambia nada");
      ok(it.accept.every(function (a) { return E.grade(a, it) === V.RIGHT; }), code + " " + q + " paso " + (k + 1) + ": no acepta una de las suyas");
      ok(E.grade(it.stem, it) !== V.RIGHT, code + " " + q + " paso " + (k + 1) + ": vale repetir lo que ya estaba");
      var r = x.Drills.reviewItem({}, it.id, { state: {} }); ok(r && r.answer === it.answer, code + " " + q + ": no vuelve en el repaso");
    });
  });
  // the rounds: ten, none twice, nothing of a week to come
  [T.LUGAR[0].week + 8, 26, 50].forEach(function (w) {
    var l = T.semana(w, {});
    ok(l.length >= 6 && l.length <= 10 && new Set(l.map(function (i) { return i.id; })).size === l.length && l.every(function (i) { return i.week <= w; }), code + " semana " + w + ": la ronda");
  });
});
console.log("controles: " + n + "   errores: " + fails);
process.exit(fails ? 1 : 0);
