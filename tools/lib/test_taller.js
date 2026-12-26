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
  // one piece at a time: each form used, and «nothing» only where it can be
  T.PIEZA.forEach(function (c) {
    var q = c.id, usa = {}; bloque(c.week, c.b, q);
    ok(!ids[c.id] && c.t && c.es && c.ops.length >= 2 && c.ops.length <= 7 && new Set(c.ops).size === c.ops.length && c.pasos.length >= 5 && c.pasos.length <= 9, code + " " + q + ": armado"); ids[c.id] = 1;
    T.pasa(c.id).forEach(function (it, k) {
      usa[it.answer] = 1;
      ok(c.pasos[k].length === 4 && (it.stem.match(/_{3,}/g) || []).length === 1 && it.es && it.note.length >= 14, code + " " + q + " " + (k + 1) + ": le falta algo");
      ok(c.ops.indexOf(it.answer) >= 0 && it.options.every(function (o) { return E.grade(o, it) === V.RIGHT ? o === it.answer : true; }), code + " " + q + " " + (k + 1) + ": la buena, una y de las que se ofrecen");
      ok(!/_|\(/.test(it.say), code + " " + q + " " + (k + 1) + ": lo que se escucha: " + it.say);
      var r = x.Drills.reviewItem({}, it.id, { state: {} }); ok(r && r.answer === it.answer, code + " " + q + ": no vuelve en el repaso");
    });
    ok(c.ops.every(function (o) { return usa[o]; }), code + " " + q + ": hay una opción que nunca es la buena (" + c.ops.filter(function (o) { return !usa[o]; }).join(", ") + ")");
    ok(T.pasa(c.id).every(function (it, k, l) { return k < 2 || it.answer !== l[k - 1].answer || it.answer !== l[k - 2].answer; }), code + " " + q + ": tres veces seguidas la misma");
  });
  // the short answers: each of them graded right, and none of them the question again
  ok(T.CONTESTA.length >= 8, code + ": contestar tiene material");
  T.CONTESTA.forEach(function (y) {
    var it = T.item(y), q = y.id + " «" + y.s + "»"; bloque(y.week, y.b, q);
    ok(/[?;]$/.test(y.s) && y.q.length > 6 && y.es && y.why.length >= 20, code + " " + q + ": le falta algo");
    ok(it.accept.every(function (a) { return E.grade(a, it) === V.RIGHT; }) && E.grade(y.s, it) !== V.RIGHT, code + " " + q + ": corrige mal");
    var r = x.Drills.reviewItem({}, y.id, { state: {} }); ok(r && r.answer === it.answer, code + " " + q + ": no vuelve en el repaso");
  });
  ok(new Set(T.contesta(52, {}).map(function (i) { return i.id; })).size === Math.min(8, T.CONTESTA.length), code + ": la ronda de contestar");
  // the long words, cut in one place; the signs, in capitals and never with an accent
  T.CORTE.concat(T.CARTEL, T.MAYUS).forEach(function (y) {
    var it = T.item(y), q = y.id + " «" + y.s + "»"; if (y.b != null) bloque(y.week, y.b, q);
    ok(it.options.length >= 2 && new Set(it.options).size === it.options.length && it.options.indexOf(it.answer) >= 0 && y.es && y.why.length >= 20, code + " " + q + ": armado");
    if (y.t === "corte") ok(it.corte.n === 1, code + " " + q + ": un solo corte");
    else if (y.t === "mayus") ok((y.s.match(/\*[a-zäöü]+\*/g) || []).length === 1 && /^[A-ZÄÖÜ]/.test(y.s) && !/ [A-ZÄÖÜ]/.test(y.s), code + " " + q + ": falta una sola mayúscula");
    else ok(y.s === y.s.toUpperCase() && y.mal.length === 2 && (code !== "el" || !/[ΆΈΉΊΌΎΏ]/.test(y.s)), code + " " + q + ": el cartel va en mayúsculas");
    it.options.forEach(function (o) { if (o !== it.answer) ok(E.grade(o, it) !== V.RIGHT, code + " " + q + ": da por buena «" + o + "»"); });
    var r = x.Drills.reviewItem({}, y.id, { state: {} }); ok(r && r.answer === it.answer, code + " " + q + ": no vuelve en el repaso");
  });
  // the rounds: ten, none twice, nothing of a week to come
  [T.LUGAR[0].week + 8, 26, 50].forEach(function (w) {
    var l = T.semana(w, {});
    ok(l.length >= 6 && l.length <= 10 && new Set(l.map(function (i) { return i.id; })).size === l.length && l.every(function (i) { return i.week <= w; }), code + " semana " + w + ": la ronda");
  });
});
console.log("controles: " + n + "   errores: " + fails);
process.exit(fails ? 1 : 0);
