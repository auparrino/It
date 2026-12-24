/* La pista del primer error en los idiomas sin diagnóstico (alemán, griego):
 * Devolucion.pista dice solo lo que es seguro —falta una palabra, el orden, el
 * artículo, la forma—, contra la respuesta más parecida a lo que se escribió.
 * Se prueba rompiendo a propósito las respuestas del curso.
 *
 *   node tools/lib/test_pista.js */
"use strict";
var pack = require("./pack.js"), fails = 0, n = 0;
function ok(c, m) { n++; if (!c) { fails++; if (fails <= 25) console.log("FAIL " + m); } }
["de", "el"].forEach(function (code) {
  var x = pack(code), E = x.Engine, D = x.LANG.rules.distract, art = (D.artSg || []).concat(D.artPl || []);
  var P = function (g, it) { return x.Devolucion.pista(g, it.accept, art); }, mal = function (g, it) { return E.grade(g, it) === E.VERDICT.WRONG; };
  pack.data(code, "course.json").items.forEach(function (it, k) {
    if (["translate", "typed"].indexOf(it.type) < 0 || /[|\/]/.test(it.answer)) return;
    var w = it.answer.split(/\s+/), id = code + " " + it.id + " «" + it.answer + "»: ";
    ok(!P(it.answer, it), id + "la respuesta buena no tiene pista");
    if (w.length < 3 || k % 3) return;
    // one word out (not the last, that carries the full stop)
    var i = 1 + k % (w.length - 2), g = w.slice(0, i).concat(w.slice(i + 1)).join(" "), p;
    if (mal(g, it)) { p = P(g, it); ok(!p || /Falta|orden|forma|artículo|Sobra/.test(p.hint), id + "«" + g + "» → " + (p && p.hint)); ok(!p || p.hint.indexOf(w[i]) < 0, id + "la pista dice la palabra que falta"); }
    // two words the other way round
    var h = w.slice(); h[i] = w[i - 1]; h[i - 1] = w[i]; g = h.join(" ");
    if (mal(g, it)) { p = P(g, it); ok(p || it.accept.length > 1 || /^Η/.test(g), id + "«" + g + "»: el orden, sin pista"); }
    // the target is the accepted answer nearest to it
    (it.accept || []).slice(0, 4).forEach(function (a) { if (a.split(/\s+/).length < 4 || !/[^\s]{7,}[.!?;]?$/.test(a)) return; var t = a.replace(/[.!?;]+$/, "") + "x"; ok(E.normalise(x.Devolucion.target(t, it.accept)) === E.normalise(a) || x.Devolucion._lev(E.normalise(x.Devolucion.target(t, it.accept)), E.normalise(t)) <= 5, id + "a «" + t + "» le muestra «" + x.Devolucion.target(t, it.accept) + "»"); });
  });
});
var d = pack("de"), A = ["der", "die", "das", "den", "dem"];
[["der Hotel", ["das Hotel"], /artículo/], ["Hotel", ["das Hotel"], /Falta el artículo/], ["Hier man darf nicht parken.", ["Hier darf man nicht parken."], /orden/],
  ["Man darf hier nicht parkt.", ["Hier darf man nicht parken.", "Man darf hier nicht parken."], /\*parkt\*/], ["Ich weiß es nicht.", ["Hier darf man nicht parken."], null]].forEach(function (c) {
  var p = d.Devolucion.pista(c[0], c[1], A); ok(c[2] ? p && c[2].test(p.hint) : !p, c[0] + " → " + (p && p.hint));
});
// las mismas palabras en otro orden: esa respuesta, y no otra a la que le falta una
ok(d.Devolucion.target("Ich glaube, dass du hast recht.", ["Ich glaube, du hast recht.", "Ich glaube, dass du recht hast."]) === "Ich glaube, dass du recht hast.", "target: las mismas palabras");
ok(d.Devolucion.target("Gestern ich bin zum Arzt gegangen.", ["Ich bin gestern zum Arzt gegangen.", "Gestern bin ich zum Arzt gegangen."]) === "Gestern bin ich zum Arzt gegangen.", "target: la que empieza igual");
ok(/werden/.test((d.Devolucion.pista("wurden", ["waren"], A) || {}).hint || ""), "wurden por waren: es otro verbo, no otra forma");
ok(d.Devolucion.glosa("el (masculino); [13] la (femenino, en dativo); [24] que", 5) === "el (masculino)" && /la \(femenino/.test(d.Devolucion.glosa("el (masculino); [13] la (femenino, en dativo); [24] que", 14)), "glosa: cada cosa a su semana");
// «Completá el ejemplo»: lo que se acepta, puesto en el hueco, da la oración («Ich trinke ___»: Tee, nunca «der Tee»)
["de", "el"].forEach(function (code) {
  var x = pack(code), co = pack.data(code, "course.json"); x.Drills.itemsById(co); x.Rivales.learn(co); x.Drills.vocabSession(co, co.weeks[4], x.Engine.blankSave());
  co.weeks.forEach(function (w) { (w.vocab || []).forEach(function (v) {
    var it = x.Drills.vocabItem(v[0], {}, true, true), art = x.LANG.rules.vocab.article;
    if (!it || !/_{3}/.test(it.stem) || /^«/.test(it.stem) || !art.test(v[0])) return;
    it.accept.forEach(function (a) { ok(it.stem.replace("___", a) === v[2], code + " «" + v[0] + "»: acepta «" + it.stem.replace("___", a) + "»"); });
  }); });
});
console.log("la pista antes de la respuesta   controles: " + n + "   errores: " + fails);
process.exit(fails ? 1 : 0);
