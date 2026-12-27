/* «Más palabras» (course.json: week.mas): el segundo juego de la semana.
 *   node tools/lib/test_mas.js
 * Ninguna repite una palabra de la semana (de ninguna semana) ni otra de
 * estas; todas traen significado y ejemplo; se presentan antes de
 * preguntarse; las opciones son cuatro distintas; con las tandas de la
 * semana se ven todas; y en el repaso vuelven preguntando qué quieren decir
 * hasta la tercera vez y después se escriben. */
"use strict";
var pack = require("./pack.js"), n = 0, bad = 0;
function ok(c, m) { n++; if (!c) { bad++; if (bad < 40) console.log("  ✗ " + m); } }
["it", "pt", "de", "el"].forEach(function (code) {
  var x = pack(code), co = pack.data(code, "course.json"), D = x.Drills, seen = {}, tot = 0;
  co.weeks.forEach(function (w) { (w.vocab || []).forEach(function (v) { seen[v[0].toLowerCase()] = w.week; }); });
  D.itemsById(co); if (x.Rivales && x.Rivales.learn) x.Rivales.learn(co);
  co.weeks.forEach(function (w) {
    if (!w.mas) return;
    var L = code + " semana " + w.week + ": ";
    ok(!w.boss, L + "una semana de jefe no trae palabras nuevas");
    ok(w.mas.length >= 6 && w.mas.length <= 18, L + "de 6 a 18: " + w.mas.length);
    w.mas.forEach(function (v) {
      tot++;
      ok(v.length === 4 && v[0] && v[1] && v[2], L + "palabra, castellano, ejemplo y nota: " + v[0]);
      ok(!seen[v[0].toLowerCase()], L + "«" + v[0] + "» ya está en la semana " + seen[v[0].toLowerCase()]);
      seen[v[0].toLowerCase()] = w.week;
    });
    var st = { cards: {}, unlocked: w.week }, vueltas = 0;
    while (D.masLeft(w, st).length && vueltas++ < 6) {
      var s = D.withWordIntros(D.masSession(co, w, st), st), intro = {};
      s.forEach(function (it) {
        if (it.type === "word") { intro[it.stem] = 1; return; }
        ok(intro[it.id.slice(2)], L + "se pregunta sin presentarla: " + it.id);
        if (it.type === "choice") ok(it.options.length === 4 && new Set(it.options).size === 4 && it.options.indexOf(it.answer) >= 0, L + "cuatro opciones distintas: " + it.id);
        st.cards[it.id] = { reps: 1, due: 0 };
      });
    }
    ok(!D.masLeft(w, st).length && vueltas <= 3, L + "se ven todas en tres tandas o menos (" + vueltas + ")");
    var id = "v:" + w.mas[0][0];
    st.cards[id] = { reps: 1 }; ok(D.reviewItem({}, id, { state: st }).type === "choice", L + "el repaso pregunta qué quiere decir");
    st.cards[id] = { reps: 5 }; ok(D.reviewItem({}, id, { state: st }).type !== "choice", L + "después, se escribe");
  });
  // «Palabras para leer» (week.leer): the same words never twice, and all of them seen, eight at a time
  co.weeks.forEach(function (w) {
    if (!w.leer) return;
    var L = code + " semana " + w.week + ", para leer: ", st = { cards: {}, unlocked: w.week }, v = 0;
    ok(!w.boss && w.leer.length >= 8 && w.leer.length <= 26, L + "de 8 a 26: " + w.leer.length);
    w.leer.forEach(function (e) { tot++; ok(!seen[e[0].toLowerCase()], L + "«" + e[0] + "» ya está en la " + seen[e[0].toLowerCase()]); seen[e[0].toLowerCase()] = w.week; });
    while (D.masLeft(w, st, "leer").length && v++ < 8) D.withWordIntros(D.masSession(co, w, st, "leer"), st).forEach(function (it) {
      if (it.type === "choice") ok(it.options.length === 4 && new Set(it.options).size === 4 && it.options.indexOf(it.answer) >= 0, L + "cuatro opciones distintas: " + it.id);
      if (it.type !== "word") st.cards[it.id] = { reps: 1, due: 0 };
    });
    ok(!D.masLeft(w, st, "leer").length && v <= 4, L + "se ven todas en cuatro tandas (" + v + ")");
  });
  console.log(code + ": " + tot + " palabras en el segundo juego");
});
console.log("más palabras   controles: " + n + "   errores: " + bad);
process.exit(bad ? 1 : 0);
