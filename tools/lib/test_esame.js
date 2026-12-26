/* El examen C1 de alemán y de griego (docs/lang/<código>/esame_data.js y
 * tools/<código>/esame_c1.py): tres versiones enteras, sin nada roto ni regalado.
 *   node tools/lib/test_esame.js */
"use strict";
var pack = require("./pack.js"), n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; console.log("  ✗ " + m); } }
function palabras(s) { return String(s).split(/\s+/).filter(Boolean).length; }
["de", "el"].forEach(function (l) {
  var x = pack(l), E = x.EsameData, co = pack.data(l, "course.json"), L = l + " ";
  ok(E && E.versioni.length === 3, L + "tres versiones"); if (!E) return;
  var larga = 0, tot = 0, ids = {}, EX = x.LANG.exam;
  // the criteria of the AI (corrector.js) are those of the page: with other names the mark is always 0
  ok(EX.rubric.map(function (r) { return r[0]; }).join() === x.Scrivi.RUBRICA.map(function (r) { return r[0]; }).join(), L + "LANG.exam.rubric no son los criterios de Scrivi.esame");
  ["ascolto", "lettura", "scrittura", "strutture", "lessico"].forEach(function (k) { ok((EX.sub[k] || "").length > 10, L + "LANG.exam.sub." + k + " vacío"); });
  E.versioni.forEach(function (v0) {
    var v = E.versione(v0.id), id = L + v0.id, a = v.ascolto, t = v.lettura, dicho = a.turns.map(function (y) { return y[1]; }).join(" ");
    ok(a && t && v.ricostruzione && v.scrittura.length === 2 && v.scrittura.every(Boolean), id + ": falta una parte");
    ok(a.questions.length === 8 && a.completa.length === 4 && a.speakers.length === a.sexes.length, id + ": 8 preguntas y 4 huecos");
    ok(palabras(dicho) >= 350, id + ": escucha corta: " + palabras(dicho));
    a.questions.forEach(function (q) {
      ok(q[1].length === 4 && q[1].indexOf(q[2]) >= 0 && q[1].filter(function (o, i) { return q[1].indexOf(o) === i; }).length === 4, id + ": opciones de «" + q[0] + "»");
      ok(!/[¿ñ]/.test(q[0] + q[1].join("")), id + ": en castellano: " + q[0]);
      tot++; if (q[1].every(function (o) { return o === q[2] || o.length < q[2].length; })) larga++;
    });
    a.completa.forEach(function (c) { ok(/___/.test(c[0]) && dicho.indexOf(c[1]) >= 0, id + ": «" + c[1] + "» no se dice en la grabación"); });
    var texto = t.paragraphs.join("\n");
    ok(t.paragraphs.length === 6 && t.titles.length === 8 && t.match.length === 6 && t.match.filter(function (m, i) { return t.match.indexOf(m) === i && t.titles[m]; }).length === 6, id + ": títulos");
    ok(palabras(texto) >= 330, id + ": lectura corta: " + palabras(texto));
    ok(t.vf.length === 8 && Math.abs(t.vf.filter(function (y) { return y[1]; }).length - 4) <= 1, id + ": verdadero o falso, parejos");
    t.vf.forEach(function (y) { ok(texto.indexOf(y[2]) >= 0, id + ": la cita no está en el texto: " + y[2]); });
    ok(v.ricostruzione.paragraphs.length === 6, id + ": seis párrafos para ordenar");
    v.scrittura.forEach(function (s) { ok(s.min < s.words && s.words < s.max && s.punti.length === 4 && EX.kinds[s.kind] && x.TRAMO_DATA.GENRES[EX.genres[s.kind]], id + " " + s.id + ": tarea incompleta"); });
    [["strutture", 20], ["lessico", 12]].forEach(function (p) {
      var its = co.items.filter(function (i) { return i.topic === "esame" && i.prova === p[0] && i.ver === v0.id; });
      ok(its.length === p[1], id + " " + p[0] + ": " + its.length + " de " + p[1]);
      its.forEach(function (i) {
        ids[i.id] = 1;
        ok(/___/.test(i.stem) && i.note && i.note.length > 15, id + " " + i.id + ": sin hueco o sin porqué");
        if (i.options) ok(i.options.length >= 3 && i.options.indexOf(i.answer) >= 0 && i.options.every(function (o) { return o === i.answer || i.accept.indexOf(o) < 0; }), id + " " + i.id + ": opciones");
        i.accept.forEach(function (r) { ok(x.Engine.grade(r, i) === "giusto", id + " " + i.id + ": no acepta «" + r + "»"); });
      });
    });
  });
  ok(larga / tot <= 0.35, L + "la buena es la más larga en " + larga + " de " + tot + " preguntas");
  // the exam is not practice: none of it is in a week
  co.weeks.forEach(function (w) { ok(!(w.items || []).some(function (i) { return ids[i]; }), L + "semana " + w.week + ": trae ejercicios del examen"); });
  // the exam of each stage: a step of 13, 26 and 39
  [13, 26, 39].forEach(function (k) {
    var st = x.Engine.blankSave(), w = co.weeks[k - 1], hab = {}; st.unlocked = k;
    ok(w.tappa && !w.boss, L + "semana " + k + ": sin examen de la etapa");
    var q = x.Drills.buildBoss(co, w, st, {}); q.forEach(function (i) { hab[i.skill] = (hab[i.skill] || 0) + 1; });
    ok(["lettura", "ascolto", "produzione", "strutture"].every(function (h) { return hab[h] >= 5; }), L + "etapa " + k + ": " + JSON.stringify(hab));
    ok(q.every(function (i) { return i.topic !== "esame"; }), L + "etapa " + k + ": trae ejercicios del examen C1");
  });
  console.log("  " + l + ": " + Object.keys(ids).length + " ejercicios del examen; la buena es la más larga en " + larga + " de " + tot);
});
console.log("el examen C1   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
