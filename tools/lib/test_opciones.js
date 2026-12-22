/* Ninguna opción «incorrecta» puede ser también correcta, y ninguna
 * respuesta puede estar a la vista (revisión de diciembre de 2026, v3.34).
 *
 *   node tools/lib/test_opciones.js */
"use strict";
var fs = require("fs"), path = require("path");
var pack = require("./pack.js"), T = require("./testkit.js")("es"), ok = T.ok;

/* ------------------------------------------------------------- italiano */
(function () {
  var x = pack("it"), L = x.Lezione, D = x.Drills, course = pack.data("it", "course.json"), map = D.itemsById(course);
  [["Siamo arrivati tardi.", "Siamo arrivate tardi."], ["Non ci sono mai stato.", "Non ci sono mai stata."], ["È partito ieri.", "È partita ieri."],
   ["Sono dovuto partire presto.", "Sono dovuta partire presto."], ["Stasera sto a casa.", "Stasera sto in casa."], ["Ieri ha piovuto.", "Ieri è piovuto."]].forEach(function (p) {
    for (var i = 0; i < 25; i++) ok(L.traps(p[0], Math.random, 52, null).indexOf(p[1]) < 0, "it: trampa que también está bien: " + p[1]);
  });
  var some = false;
  for (var i = 0; i < 25; i++) some = some || L.traps("Maria è arrivata tardi.", Math.random, 52, null).indexOf("Maria è arrivato tardi.") >= 0;
  ok(some, "it: con sujeto a la vista, el género sigue siendo una trampa");
  [["c1-part-01", /^(ta|te|ti|to)$/], ["s:r15-06:j", /^(a|da|in)$/], ["d12-006", /./]].forEach(function (z) {
    var r = map[z[0]] && D.recognitionOf(map[z[0]], [], 11);
    ok(r && r.options.every(function (o) { return z[1].test(o); }), "it: opciones de " + z[0] + ": " + (r && r.options.join(" / ")));
  });
  [["Mi sono raffreddata.", "Mi sono raffreddato."], ["Ci sono stata l'anno scorso.", "Ci sono stato l'anno scorso."],
   ["Se l'avessi saputo, sarei rimasta a casa.", "Se l'avessi saputo, sarei rimasto a casa."]].forEach(function (p) {
    ok(x.Diagnosi.diagnose(p[0], [p[1]], {}).verdict === "giusto", "it: el género de quien habla vale: " + p[0]);
  });
  [["Maria è arrivato.", "Maria è arrivata."], ["Me la sono messo.", "Me la sono messa."]].forEach(function (p) {
    ok(x.Diagnosi.diagnose(p[0], [p[1]], {}).verdict !== "giusto", "it: concordancia que sí es error: " + p[0]);
  });
})();

/* --------------------------------------------------- los cuatro idiomas */
["it", "pt", "de", "el"].forEach(function (code) {
  var x = pack(code), course = pack.data(code, "course.json"), same = ((x.LANG.rules || {}).distract || {}).same || [];
  var low = function (s) { return String(s).toLowerCase(); };
  course.items.forEach(function (it) {
    if (["cloze", "conjugate", "typed", "translate"].indexOf(it.type) < 0) return;
    var acc = (it.accept || [it.answer]).map(low), grp = same.filter(function (g) { return g.some(function (w) { return acc.indexOf(w) >= 0; }); });
    var copy = low(it.stem || "").trim() === low(it.answer).trim();
    if (!grp.length && !copy) return;
    var r = x.Drills.recognitionOf(it, course.items.filter(function (z) { return z.week === it.week; }).slice(0, 80), it.week || it.wk);
    if (copy) ok(!r, code + " " + it.id + ": copiar un texto no se vuelve elegirlo");
    else ok(!r || r.options.every(function (o) { return acc.indexOf(low(o)) >= 0 || !grp.some(function (g) { return g.indexOf(low(o)) >= 0; }); }),
      code + " " + it.id + ": sinónimo ofrecido como error: " + (r && r.options.join(" / ")));
  });
  course.weeks.forEach(function (w) {
    if (!w.lesson) return;
    x.Lezione.steps(w.lesson, Math.random, w.week, function () { return true; }).forEach(function (s) {
      if (s.kind !== "quiz" || s.q.kind !== "table") return;
      var a = low(s.q.answer);
      s.q.options.forEach(function (o) {
        o = low(o);
        var W = function (s) { return " " + s.replace(/[^a-zß-ÿ\u0370-\u03ff]+/g, " ").trim() + " "; };
        if (o !== a && o.length >= 4 && a.length >= 4 && W(o).trim() && W(a).trim()) ok(W(a).indexOf(W(o)) < 0 && W(o).indexOf(W(a)) < 0, code + " sem " + w.week + ": una opción contiene a la otra: " + s.q.options.join(" / "));
      });
    });
  });
});

/* Dos palabras nuevas parecidas (schenken / schmecken) no entran en la misma
   ronda; en las siguientes entran todas. */
["it", "pt", "de", "el"].forEach(function (code) {
  var x = pack(code), course = pack.data(code, "course.json");
  course.weeks.forEach(function (w) {
    if (!(w.vocab || []).length) return;
    var st = { cards: {} }, left = w.vocab.length, n = 0;
    while (left && n++ < 30) {
      var nw = {};
      x.Drills.vocabSession(course, w, st, 14).forEach(function (it) { if (it.id.indexOf("v:") === 0 && !st.cards[it.id]) nw[it.id.slice(2)] = 1; });
      var ks = Object.keys(nw);
      ks.forEach(function (a, i) { ks.slice(i + 1).forEach(function (b) {
        ok(!x.Drills.lookalike(a, b), code + " sem " + w.week + ": parecidas en la misma ronda: " + a + " / " + b);
      }); });
      ks.forEach(function (k) { st.cards["v:" + k] = { prod: 1, due: Date.now() + 864e5 }; });
      left = w.vocab.filter(function (v) { return !st.cards["v:" + v[0]]; }).length;
      if (!ks.length) break;
    }
    ok(!left, code + " sem " + w.week + ": entran todas las palabras (faltan " + left + ")");
    var min = Math.ceil(w.vocab.length / 7);
    ok(n <= min, code + " sem " + w.week + ": separar las parecidas no pide rondas de más (" + n + " en vez de " + min + ")");
  });
});

/* Una lección a medias guarda qué sesión era: si no, al retomarla se daban
   por hechas todas las de su parte («¡Lección NaN de 14 lista!»). */
var src = fs.readFileSync(path.join(pack.DOCS, "js", "app.js"), "utf8");
ok(/sess: les\.sess/.test(src) && /sess: pendingSession\(p\)/.test(src), "la lección a medias guarda y recupera su sesión");
T.done();
