/* El corrector de textos del alemán y del griego (docs/js/corrector.js y las
 * reglas de docs/lang/<código>/scrivi.js).
 *   node tools/lib/test_corrector.js
 * Las tareas: una por semana de la 1 a la 26, cada vez más largas, con un
 * modelo que cumple lo que piden.  Sin falsas alarmas: ni los modelos, ni las
 * lecturas del curso, ni las del tramo llevan una marca dura.  Y lo que un
 * hispanohablante hace mal se marca, con la forma buena. */
"use strict";
var pack = require("./pack.js"), n = 0, bad = 0;
function ok(c, m) { n++; if (!c) { bad++; if (bad < 60) console.log("  ✗ " + m); } }
var MAL = {
  de: [["Gestern ich habe gearbeitet.", "orden", "Gestern habe ich"], ["Ich habe nach Hause gegangen.", "auxiliar", "bin"], ["Ich fahre mit das Auto.", "caso", "mit dem"],
       ["Ich komme mit die Frau.", "caso", "mit der"], ["Das ist ein Frau.", "genero", "eine Frau"], ["Ich habe ein hund.", "mayuscula", "Hund"], ["Das ist für mir.", "caso", "für mich"],
       ["Ich bleibe hier, weil ich bin müde heute.", "orden", null], ["Er habe einen Hund.", "conjugacion", "hat"], ["Ich habe 20 Jahre.", "espanol", "bin 20 Jahre alt"],
       ["Ich trinke Kaffee y Tee.", "espanol", "und"], ["Ich bin müde und will zu Hause gehen.", "preposicion", "nach Hause"], ["Ich glaube, daß er kommt.", "ortografia", "dass"],
       ["Ich habe einen Katze.", "genero", "eine Katze"], ["Es macht kalt.", "espanol", "ist"]],
  el: [["Θέλω ένα νερο.", "tono", "νερό"], ["Πάω σε το σπίτι.", "contraccion", "στο"], ["Ο γυναίκα μου είναι εδώ.", "genero", "Η γυναίκα"], ["Πού είναι το σπίτι?", "puntuacion", ";"],
       ["Μου αρέσει τα βιβλία.", "concordancia", "αρέσουν"], ["Θέλω πάω στην Αθήνα.", "na", "θέλω να πάω"], ["Είμαι 20 χρόνια.", "caso", "χρονών"], ["Μένω στη Αθήνα.", "ny", "στην Αθήνα"],
       ["Ο δρομοσ είναι μεγάλος.", "ortografia", null], ["Πίνω καφέ y νερό.", "espanol", "και"]]
};
(process.argv[2] ? [process.argv[2]] : ["de", "el"]).forEach(function (code) {
  var x = pack(code), co = pack.data(code, "course.json"), S = x.Scrivi, L = code + ": ";
  S.learnCourse({ items: co.items, readings: x.Letture.EPISODI, weeks: co.weeks, genders: co.genders, extra: x.Tramo ? x.Tramo.lexTexts() : [] });
  var prev = 0;
  for (var w = 1; w <= 26; w++) {
    var t = S.TASKS[w];
    ok(!!t, L + "la semana " + w + " tiene su texto");
    if (!t) continue;
    ok(t.min >= prev, L + w + ": no es más corto que el anterior"); prev = t.min;
    var r = S.check(t.model, w);
    ok(r.ok, L + w + ": el modelo cumple: " + r.reqs.filter(function (q) { return !q.ok; }).map(function (q) { return q.label + " " + q.n + "/" + q.need; }).join(", "));
    ok(!r.findings.length, L + w + ": el modelo pasa limpio: " + r.findings.map(function (f) { return f.msg; }).join(" | "));
    ok(r.words <= t.min * 2.2, L + w + ": el modelo no triplica lo que pide (" + r.words + " / " + t.min + ")");
  }
  var fa = 0, pal = 0;
  x.Letture.EPISODI.forEach(function (e) { var r = S.check(String(e.text).replace(/\*/g, ""), 52); pal += r.words; r.findings.filter(function (f) { return !f.soft; }).forEach(function (f) { fa++; if (fa < 16) console.log("  falsa alarma " + e.id + ": " + f.msg); }); });
  ok(fa === 0, L + fa + " falsas alarmas en " + pal + " palabras de lectura");
  (MAL[code] || []).forEach(function (m) {
    var r = S.check(m[0], 26), f = r.findings.filter(function (z) { return z.cat === m[1]; })[0];
    ok(f && (m[2] == null || f.good === m[2]), L + "marca «" + m[0] + "» → " + m[1] + " " + m[2] + " · dio " + r.findings.map(function (z) { return z.cat + ":" + z.good; }).join(", "));
    ok(!f || /<mark/.test(S.markup(m[0], r.findings)), L + "lo marca en el texto: " + m[0]);
  });
  console.log(code + ": " + pal + " palabras de lectura revisadas, " + fa + " falsas alarmas");
});
console.log("el corrector   controles: " + n + "   errores: " + bad);
process.exit(bad ? 1 : 0);
