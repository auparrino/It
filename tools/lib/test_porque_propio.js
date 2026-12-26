/* Fallar enseña si se dice por qué, en esa oración y no en general:
 *   - cada afirmación falsa de una lectura cita el trozo del texto que la desmiente;
 *     y cada verdadera, el que la dice (CITAS_VF, citas_data.js);
 *   - cada pregunta de comprensión, también la de los textos reales, el que la contesta;
 *   - cada hueco de un texto (cloze y C-test, porque_hueco.js) tiene su porqué;
 *   - cada oración de «Entender la gramática» tiene su porqué;
 *   - cada chequeo de lección, el suyo;
 *   - cada opción mala de un ejercicio de elegir, el suyo (`porque` en tools/lib/alternativas/<idioma>.json).
 *   node tools/lib/test_porque_propio.js [it|pt|de|el] */
"use strict";
var pack = require("./pack.js"), solo = pack.ALL.indexOf(process.argv[2]) >= 0 ? process.argv[2] : "", n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 40) console.log("  ✗ " + m); } }
function plano(s) { return String(s || "").replace(/\s+/g, " ").replace(/[’']/g, "'").toLowerCase(); }
// «Der 8. Mai»: the full stop of the day is not the end of a sentence
var MES = /^(januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)(?!\p{L})/u;
function entera(t, c) { var q = plano(c), i = t.indexOf(q); return !(MES.test(q) && /\d\.\s*$/.test(t.slice(0, i))); }
(solo ? [solo] : pack.ALL).forEach(function (l) {
  var x = pack(l), course = pack.data(l, "course.json");
  // cada opción mala de un ejercicio de elegir dice por qué esa no va: el suyo (pq) o el que arma el juez
  var J = x.Juez, sem = {}; J.dic = pack.data(l, l === "it" || l === "pt" ? "glossario.json" : "toque.json");
  x.Drills.itemsById(course); if (x.Rivales && x.Rivales.learn) x.Rivales.learn(course);
  course.weeks.forEach(function (w) { (w.items || []).forEach(function (i) { if (!sem[i]) sem[i] = w.week; }); });
  course.items.forEach(function (i) {
    if (i.type !== "choice") return;
    Object.keys(i.pq || {}).forEach(function (o) {
      var t = i.pq[o]; ok((i.options || []).indexOf(o) >= 0 && o !== i.answer, l + " " + i.id + ": el porqué de «" + o + "» no es de una opción mala");
      ok(t.length >= 20 && t.length <= 190 && (t.split("*").length - 1) % 2 === 0, l + " " + i.id + ": el porqué de «" + o + "» es muy corto, muy largo o deja un asterisco abierto");
    });
    (i.options || []).forEach(function (o) {
      if (o === i.answer) return;
      var r = J.juzga(i, o, { semana: sem[i.id] || 52 }) || {}, p = r.pista || {}, d = r.d || {};
      ok(r.porque || r.tropiezo || r.no || p.explain || p.exp || d.explain || d.exp, l + " " + i.id + ": «" + o + "» no dice por qué no va");
    });
  });
  x.Letture.EPISODI.concat((x.PUNTATE_DATA || {}).episodes || [], (x.PUNTATE2_DATA || {}).episodes || []).forEach(function (e) {
    var t = plano(typeof e.text === "string" ? e.text : JSON.stringify(e.text || e.dialog || ""));
    (e.vf || []).forEach(function (a, i) {
      if (/^(vero|verdadeiro|richtig|σωστό)$/i.test(a[1]) && !a[2]) {
        var c = ((x.CITAS_VF || {})[e.id] || {})[i];
        ok(c, l + " " + e.id + ": «" + a[0] + "» es verdadero y no dice dónde lo dice el texto (CITAS_VF)");
        if (c) ok(t.indexOf(plano(c)) >= 0, l + " " + e.id + ": «" + c + "» no está así en el texto");
        if (c) ok(entera(t, c), l + " " + e.id + ": «" + c + "» empieza cortada, después del número de la fecha");
      }
      if (!/^(fals[oa]|falsch|λάθος)$/i.test(a[1])) return;
      ok(a[2], l + " " + e.id + ": «" + a[0] + "» es falso y no dice qué dice el texto");
      if (a[2]) ok(a[2].split(/\s*…\s*/).every(function (p) { return t.indexOf(plano(p)) >= 0; }), l + " " + e.id + ": «" + a[2] + "» no está así en el texto");
    });
  });
  // the piece is shown inside quotation marks: whatever it brings of its own comes in pairs (Letture.pares)
  var pares = x.Letture.pares, cuenta = function (z, c) { return z.split(c).length; };
  [["«Ci lavora lei.", "Ci lavora lei."], ["dice. «Ci lavora", "dice. «Ci lavora»"], ["non fumo!»", "non fumo!"], ["la «speranza» è", "la «speranza» è"], ["“As telas.", "As telas."]].forEach(function (z) {
    ok(pares(z[0]) === z[1], l + ": las comillas de «" + z[0] + "» quedan «" + pares(z[0]) + "»");
  });
  [x.CITAS_DATA, x.CITAS_VF].forEach(function (C) {
    Object.keys(C || {}).forEach(function (id) { Object.keys(C[id]).forEach(function (i) {
      var z = pares(C[id][i] || ""); ok(cuenta(z, "«") === cuenta(z, "»"), l + " " + id + ": «" + z + "» tiene una comilla sin pareja");
    }); });
  });
  // the questions of comprehension: the piece of the text that answers each (citas_data.js)
  var citas = x.CITAS_DATA || {}, vacias = 0, preg = 0;
  x.Letture.EPISODI.concat((x.Reale || {}).DATA || [], (x.PUNTATE_DATA || {}).episodes || [], (x.PUNTATE2_DATA || {}).episodes || []).forEach(function (e) {
    var q = e.questions || [], c = citas[e.id], t = plano(e.text); if (!q.length) return;
    ok(c && c.length === q.length, l + " " + e.id + ": " + q.length + " preguntas y " + (c || []).length + " citas (docs/lang/" + l + "/citas_data.js)");
    (c || []).forEach(function (f, i) { preg++; if (!f) vacias++; else { ok(t.indexOf(plano(f)) >= 0, l + " " + e.id + ", pregunta " + i + ": «" + f + "» no está así en el texto"); ok(entera(t, f), l + " " + e.id + ", pregunta " + i + ": «" + f + "» empieza cortada, después del número de la fecha"); } });
  });
  ok(vacias <= preg / 15, l + ": " + vacias + " preguntas de " + preg + " sin cita");
  // the gaps of a text: each one with its why, whatever was written
  if (x.PorqueHueco && x.ESCRITOS_DATA) {
    var G = pack.data(l, "glossario.json");
    x.Escritos.allSources({ unlocked: 52, read: {} }).forEach(function (s) {
      var b = x.CTest.build(s.text, "cloze", x.CTest.level(s.week).cloze);
      b.gaps.forEach(function (g, k) {
        ["", "di", "de", "ma", "mas", "nella", "na"].forEach(function (puesto) {
          if (puesto === g.answer.toLowerCase()) return;
          var t = x.PorqueHueco.dice(g, puesto, "", "Roma", { dic: G });
          ok(t && !/undefined|null/.test(t), l + " " + s.id + ": el hueco «" + g.answer + "» no dice por qué («" + puesto + "»)");
          ok(x.PorqueHueco.pista(g, puesto), l + " " + s.id + ": «" + g.answer + "» sin pista");
        });
      });
    });
  }
  // what is read raw, without marks: a stem, an option, a meaning
  var crudo = function (t, d) { ok(!/\*[^\s*][^*]*\*/.test(String(t || "")), l + " " + d + ": asteriscos a la vista: «" + t + "»"); };
  course.items.forEach(function (i) { crudo(i.stem, i.id); (i.options || []).forEach(function (o) { crudo(o, i.id); }); });
  (course.weeks || []).forEach(function (w) { (w.vocab || []).forEach(function (v) { crudo(v[1], "semana " + w.week); }); (((w.lesson || {}).blocks) || []).forEach(function (b) { (b.q || []).forEach(function (q) { crudo(q.stem, "semana " + w.week); (q.options || []).forEach(function (o) { crudo(o, "semana " + w.week); }); }); }); });
  ((x.LAB_DATA || {}).CAPIRE || []).forEach(function (c) { (c.items || []).forEach(function (i) {
    ok(i[3] && i[3].length <= 170, l + " «Entender» " + c.id + ": «" + i[0] + "» " + (i[3] ? "tiene un porqué de " + i[3].length + " letras" : "no tiene su porqué"));
  }); });
  (course.weeks || []).forEach(function (w) { (((w.lesson || {}).blocks) || []).forEach(function (b, k) { (b.q || []).forEach(function (q) {
    ok(q.why, l + " semana " + w.week + ", bloque " + k + ": el chequeo «" + (q.stem || q.prompt) + "» no tiene porqué");
  }); }); });
});
console.log("el porqué de cada cosa   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
