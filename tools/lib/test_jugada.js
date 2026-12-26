/* Lo que encontró una partida desde cero (25 de diciembre de 2026), para que no
 * vuelva.  node tools/lib/test_jugada.js [it|pt|de|el] */
"use strict";
var pack = require("./pack.js"), fs = require("fs"), path = require("path"), solo = process.argv[2], n = 0, mal = 0;
var APP = fs.readFileSync(path.join(__dirname, "..", "..", "docs", "js", "app.js"), "utf8");
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 40) console.log("  ✗ " + m); } }
function llano(s) { return " " + String(s || "").toLowerCase().replace(/[^\p{L}\d]+/gu, " ").trim() + " "; }

// a round left halfway keeps its length: «7 de 10», and what is missed after comes back at the end
ok(/items: round\.items, n: round\.n,/.test(APP) && /if \(!round\.n\) round\.n = /.test(APP), "la ronda a medias guarda su largo");
// «Sigue» and the path name the same step
ok((APP.match(/tocaAhora\(w, ps\)/g) || []).length >= 3 && !/i = Camino\.toca\(ps\);/.test(APP), "el camino y «Sigue» dicen lo mismo");

// a page only to read, in the middle of a part, is not waited for: the week counts as read without it
// (from 4.4 to 4.6, Portuguese from week 12 and Greek 49 could not go on)
ok(/x\.part !== les\.part \|\| x\.leer \|\|/.test(APP) && /return x\.leer \|\| !!rs\[k\] \|\| \(x\.part/.test(APP), "una página de solo leer no traba la semana");
// a mistake while reading stops and says why; the button of the AI is on every correction
var EL = fs.readFileSync(path.join(__dirname, "..", "..", "docs", "js", "eligiendo.js"), "utf8");
ok(/id="elsig">Seguir/.test(EL) && /S\.stop = x\.pick === x\.bien \? null/.test(EL), "leer eligiendo: un error se para y dice por qué");
[["app", /iaDe\(\{ id: "les:/], ["app", /id="aiexp">' \+ \(q < 2 \? "🤖 Explicame este error"/], ["eligiendo", /Explicame\.boton/], ["escritos", /Explicame\.boton/], ["puntate", /Explicame\.boton/], ["reale", /Explicame\.boton/], ["tramo", /Explicame\.boton/], ["crase", /Explicame\.boton/], ["referencia", /Explicame\.boton/]].forEach(function (z) {
  ok(z[1].test(fs.readFileSync(path.join(__dirname, "..", "..", "docs", "js", z[0] + ".js"), "utf8")), z[0] + ".js: la corrección no ofrece «Explicame este error»");
});

// the ear pairs never offer an invented word («grazie / grasie»), nor names of grammar in the note
["it", "pt"].forEach(function (l) {
  var x = pack(l); if (!x.Suoni) return;
  for (var k = 0; k < 30; k++) x.Suoni.session({ cards: {} }, 40).forEach(function (i) { if (i.type === "coppia") ok(!/no existe|error frecuente/.test((i.es || []).join(" ")), l + ": par con una palabra inventada: " + i.options); });
});
// «encontrá el error»: sending the error back untouched is never right (from 4.x to 5.1 Portuguese took «Passa-me» for «Me passa»)
ok(/var right = sinTocar \? false :/.test(APP), "encontrá el error: mandar el error sin tocar no puede estar bien");
// and what is given as right does not keep the error, nor leaves another one (Greek el29-017: «από τους Αθηναίοι»)
var GR = /(?<![\p{L}])(τους|στους|τον|στον)\s+[\p{L}]+(οι|ος)(?![\p{L}])/u;
pack.data("el", "course.json").items.forEach(function (i) {
  [i.answer].concat(i.accept || []).forEach(function (s) { ok(!GR.test(String(s)), "el " + i.id + ": artículo en acusativo y nombre en nominativo: " + s); });
});

// the Spanish prompt sent back is never «Casi», however few words change (until 5.2: 53 translations in Italian and Portuguese)
["it", "pt"].forEach(function (l) {
  var x = pack(l), co = pack.data(l, "course.json"), N = x.Engine.normalise; x.Juez.curso = co;
  co.items.forEach(function (i) {
    if (i.type !== "translate" || /^Estas indicaciones/.test(i.prompt)) return;      // (from the plural to «tu»: the prompt is in the language)
    var s = i.stem.replace(/\s*\([^)]*\)/g, "").trim();
    if ([i.answer].concat(i.accept || []).some(function (a) { return N(a) === N(s); })) return;
    var J = x.Juez.juzga(i, s, { semana: 20 });
    ok(J.verdict !== x.Engine.VERDICT.RIGHT, l + " " + i.id + ": la consigna en castellano, dada por buena: " + s);
    if (J.verdict === x.Engine.VERDICT.WRONG && J.d.hint) ok(!/Casi/.test(x.Devolucion.promptVerdict(s, J.accept, J.d)), l + " " + i.id + ": la consigna en castellano sale «Casi»: " + s);
  });
});

pack.ALL.forEach(function (l) {
  if (solo && pack.ALL.indexOf(solo) >= 0 && l !== solo) return;
  var x = pack(l), co = pack.data(l, "course.json"), D = x.Drills;
  // the first card of all is the first word of the course: «hola», not «buenas noches»
  var v = co.weeks[0].vocab.map(function (y) { return y[0]; }), s = D.withWordIntros(D.vocabSession(co, co.weeks[0], { cards: {} }), { cards: {} });
  var cards = s.filter(function (i) { return i.type === "word"; }).map(function (i) { return v.indexOf(i.stem); });
  ok(cards.length >= 3 && cards[0] === 0, l + ": la primera palabra no es la primera del curso: " + cards);
  // the meanings that compete are of these weeks, not of twenty weeks later
  var sem = {}; co.weeks.forEach(function (w) { (w.vocab || []).forEach(function (y) { if (!(y[1] in sem)) sem[y[1]] = w.week; }); });
  for (var k = 0; k < 12; k++) D.vocabSession(co, co.weeks[0], { cards: {} }).forEach(function (i) {
    (i.options || []).forEach(function (o) { ok(!(sem[o] > 9), l + ": «" + i.word + "» ofrece «" + o + "», de la semana " + sem[o]); });
  });
  // the example completed is not said again under itself
  ok(D.vocabSession(co, co.weeks[0], { cards: {} }).every(function (i) { return !/^Completá el ejemplo/.test(i.prompt) || !/Ejemplo: /.test(i.note || ""); }), l + ": el ejemplo completado se repite");
  // between two parts of a table, nothing about a row still to come
  co.weeks.forEach(function (w) {
    for (var r = 0; r < 6; r++) {
      var st = x.Lezione.steps(w.lesson, Math.random, w.week, function () { return false; });
      st.forEach(function (q, k) {
        var t = st[k - 1]; if (q.kind !== "quiz" || q.q.kind !== "hand" || !t || t.kind !== "table" || t.chunk >= t.chunks - 1) return;
        var b = w.lesson.blocks[t.i], luego = llano(JSON.stringify(b.table.rows.slice(t.to))), ya = llano(JSON.stringify([w.lesson.intro, w.lesson.blocks.slice(0, t.i), b.ex, b.r, b.h, b.table.head, b.table.rows.slice(0, t.to)]));
        var pide = llano([q.q.stem || ""].concat(String(q.q.prompt || "").match(/\*[^*]+\*/g) || []).join(" ")).trim().split(" ");
        var no = pide.filter(function (z) { return z.length > 2 && luego.indexOf(" " + z + " ") >= 0 && ya.indexOf(" " + z + " ") < 0; });
        ok(!no.length, l + " " + w.week + "." + t.i + ": pregunta por «" + no + "» antes de su fila");
      });
    }
  });
  ok(x.Rondas.plan({}, 1).list[2].para !== x.Rondas.plan({}, 5).list[2].para, l + ": la primera semana no tiene anteriores con qué mezclar");
  // the interface of the first weeks, translated where it cannot be guessed
  var U = x.LANG.ui, G = U.glosa || {};
  if (x.LANG.glosaHasta) U.tabs.map(function (t) { return t[2]; }).concat(["leccion", "palabras", "practica", "duelo", "jefe"].map(function (k) { return U.steps[k]; }), [U.cheer.last, U.cheer.almost, U.cheer.half])
    .forEach(function (t) { ok(G[t], l + ": «" + t + "» sin traducción"); });
});
if (!solo || solo === "el") {
  var g = pack("el"), P = g.Devolucion && g.Devolucion.pista;
  ok(g.LANG.wordsAfter[1] === 5, "el: las palabras, después de aprender a escribirlas");
  if (P) {
    ok(/Suena bien/.test((P("καλινιχτα", ["καληνύχτα"], []) || {}).hint || ""), "el: καλινιχτα suena bien y se escribe con otra letra");
    ok(/sin tilde/.test((P("ναί", ["ναι"], []) || {}).hint || ""), "el: ναι no lleva tilde");
  }
}
console.log("la jugada desde cero   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
