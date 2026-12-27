/* Ejercicios que exigen, con un plan (docs/js/rivales.js y rondas.js), en los
 * cuatro idiomas.
 *
 *   node tools/lib/test_exigencia.js
 *
 * La norma del alumno (diciembre de 2026): «que los ejercicios sean realmente
 * exigentes y que haya un plan en cuanto a los ejercicios».
 * - una opción que arma la app es una palabra que existe, nunca la misma sin
 *   una tilde; hay tres o más, sin repetir, y ninguna está también bien;
 * - la práctica de la semana son tres rondas (elegir, escribir, mezclar) con su
 *   cantidad exacta, sin repetidos, en todas las semanas;
 * - la ronda de elegir se elige o se arma, la de escribir se escribe, y la de
 *   mezclar trae semanas anteriores;
 * - la respuesta correcta puede caer en cualquier lugar;
 * - una ronda se cierra con 60 % o a la segunda vez, y tres cierran la práctica;
 * - quien ya había superado la semana la conserva;
 * - las preguntas de la ficha de una palabra son sobre esa palabra, tres a lo
 *   sumo. */
"use strict";
var pack = require("./pack.js");
var fails = 0, checks = 0;
function ok(c, m) { checks++; if (!c) { fails++; if (fails <= 40) console.log("FAIL " + m); } }
var only = process.argv[2];

pack.ALL.filter(function (c) { return !only || c === only; }).forEach(function (code) {
  var seed = 7, M = Object.create(Math);
  M.random = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  var x = pack(code, { extra: { Math: M } }), course = pack.data(code, "course.json"), D = x.Drills, Rv = x.Rivales, R = x.Rondas;
  var map = D.itemsById(course), TYPED = { cloze: 1, translate: 1, conjugate: 1, plural: 1, numbers: 1, qa: 1, typed: 1 };
  // in German the umlaut is another form (hatte / hätte)
  var fold = code === "de" ? function (s) { return String(s).toLowerCase(); } : Rv.fold, bare = function (s) { return fold(s).replace(/[^\p{L}\s']/gu, "").replace(/\s+/g, " ").trim(); };

  /* 1. Every written item, the first time: chosen, built or written. */
  var n = { choice: 0, tiles: 0, typed: 0 };
  course.items.forEach(function (it) {
    if (!TYPED[it.type]) return;
    var r = D.recognitionOf(it, [], it.week || it.wk || 1, it.type === "translate" && it.id.length % 2);
    if (!r) { n.typed++; return; }
    n[r.type]++;
    var id = code + " " + it.id;
    if (r.type === "tiles") {
      ok(r.spare >= 2 && r.spare <= 3, id + ": sobran " + r.spare + " piezas");
      var bag = r.tiles.map(bare);
      ok(String(it.answer).trim().split(/\s+/).every(function (w) { var k = bag.indexOf(bare(w)); if (k >= 0) bag.splice(k, 1); return k >= 0 || !bare(w); }), id + ": con las piezas no se arma «" + it.answer + "»: " + r.tiles.join(" · "));
      return;
    }
    var acc = [it.answer].concat(it.accept || []).map(bare);
    // a translation to choose is its sentence with one gap: filled, it is the answer, and with no other option an accepted one
    if (r.frase0) r.options.forEach(function (o) { var f = bare(r.stem.replace("___", o)); ok(o === r.answer ? f === bare(it.answer) : acc.indexOf(f) < 0, id + ": «" + r.stem + "» con «" + o + "»"); });
    ok(r.options.indexOf(String(r.answer).trim()) >= 0 && (r.options.length >= 3 || r.duel && r.options.length === 2), id + ": opciones " + r.options.join(" / "));
    // the forms the prompt sets against each other are there: «Elegí hatte o war»
    var nm = Rv.named(it);
    if (nm && !(((x.LANG.rules || {}).rivals || {}).own || {})[it.id]) ok(nm.every(function (w) { return r.options.indexOf(w) >= 0 || acc.indexOf(bare(w)) >= 0; }) || nm.length > 4, id + ": la consigna enfrenta " + nm.join(" / ") + " y las opciones son " + r.options.join(" / "));
    // the crasis of Portuguese is the rule itself (a / à)
    if (r.options.some(function (o) { return /^[aà]s?$/i.test(o); }) || nm && nm.length === 2) return;
    ok(r.options.filter(function (o, i, l) { return l.map(bare).indexOf(bare(o)) === i; }).length === r.options.length, id + ": dos opciones iguales salvo la tilde: " + r.options.join(" / "));
    ok(r.options.every(function (o) { return o === String(it.answer).trim() || acc.indexOf(bare(o)) < 0; }), id + ": otra opción también vale: " + r.options.join(" / "));
    if (!/_{3,}[\p{L}]|[\p{L}]_{3,}/u.test(it.stem || "") && r.options.length) ok(Rv.fair(String(it.answer).trim(), r.options), id + ": opciones que no existen: " + r.options.join(" / "));
  });
  console.log(code + " · la primera vez: " + n.choice + " para elegir, " + n.tiles + " para armar, " + n.typed + " para escribir");
  ok(n.choice + n.tiles > n.typed, code + ": la mayoría se reconoce antes de escribirse");

  /* 2. The practice of every week. */
  course.weeks.forEach(function (w) {
    if (w.boss) return;
    var st = x.Engine.blankSave(); st.unlocked = w.week; st.recog = {};
    ok(R.plan(st, w.week).next.id === "elegir" && !R.plan(st, w.week).all, code + " sem " + w.week + ": empieza por elegir");
    R.LISTA.forEach(function (r, k) {
      var l = R.build(course, w, st, r.id, { map: map }), id = code + " sem " + w.week + " " + r.id, seen = {};
      ok(l.length === r.n, id + ": " + l.length + " de " + r.n);
      ok(l.every(function (it) { var d = seen[it.id]; seen[it.id] = 1; return !d; }), id + ": un ejercicio repetido");
      if (r.id === "elegir") ok(l.filter(function (it) { return it.options || it.type === "tiles" || it.type === "garden" || it.type === "listen"; }).length >= 8, id + ": casi todo se elige: " + l.map(function (it) { return it.type; }).join(" "));
      if (r.id === "escribir") ok(l.filter(function (it) { return !it.options && it.type !== "tiles"; }).length >= 6, id + ": casi todo se escribe: " + l.map(function (it) { return it.type; }).join(" "));
      if (r.id === "mezclar" && w.week > 3) ok(l.filter(function (it) { return (it.week || 0) < w.week; }).length >= 3, id + ": trae semanas anteriores");
      l.forEach(function (it) { if (it.recog) st.recog[it.id] = 1; });
      if (k === 0) { ok(!R.done(st, w.week, r.id, 40) && R.plan(st, w.week).next.id === "elegir", id + ": con 40 % se repite"); ok(R.done(st, w.week, r.id, 50), id + ": la segunda vez alcanza"); }
      else ok(R.done(st, w.week, r.id, 60), id + ": con 60 % queda");
      ok(R.plan(st, w.week).done === k + 1, id + ": " + R.plan(st, w.week).done + " rondas hechas");
    });
    ok(R.plan(st, w.week).all, code + " sem " + w.week + ": tres rondas cierran la práctica");
  });
  var old = x.Engine.blankSave(); old.weekStats = { 5: { attempts: 30, right: 24 } };
  ok(R.plan(old, 5).all, code + ": una semana ya superada sigue superada");

  /* 2b. The right answer in any place: the course lists it first. */
  var place = [0, 0, 0, 0], many = 0;
  course.items.forEach(function (it) {
    if (!it.options || it.options.length !== 3) return;
    var m = D.mixOptions(it);
    // (written with no real option but the right one: they are changed for forms that exist)
    if (!it.options.some(function (o) { return o !== it.answer && Rv.allReal(o); })) return;
    ok(m.options.slice().sort().join() === it.options.slice().sort().join(), code + " " + it.id + ": mezclar no cambia las opciones");
    place[m.options.indexOf(it.answer)]++; many++;
  });
  ok(many < 50 || Math.max.apply(null, place) / many < 0.42, code + ": la correcta cae siempre en el mismo lugar: " + place.join(" / "));

  /* 2c. The right answer does not give itself away by being the only long one. */
  var largas = [];
  course.items.forEach(function (it) {
    if (!it.options || it.options.length < 3 || !/^(choice|scopri)$/.test(it.type)) return;
    var L = it.options.map(function (o) { return o.length; }), top = Math.max.apply(null, L), rest = L.filter(function (n) { return n !== top; });
    if (top >= 18 && it.answer.length === top && rest.length === L.length - 1 && top >= 1.25 * rest.reduce(function (p, n) { return p + n; }, 0) / rest.length) largas.push(it.id);
  });
  ok(largas.length <= 5, code + ": la buena se nota por larga en " + largas.length + ": " + largas.slice(0, 8).join(", "));

  /* 3. The lessons: the gap questions among real forms. */
  var gaps = 0;
  course.weeks.forEach(function (w) {
    if (!w.lesson) return;
    x.Lezione.steps(w.lesson, M.random, w.week, null).forEach(function (s) {
      if (s.kind !== "quiz" || s.q.kind !== "gap") return;
      gaps++;
      ok(s.q.options.length === 3 && s.q.options.indexOf(s.q.answer) >= 0 && Rv.fair(s.q.answer, s.q.options), code + " sem " + w.week + ": " + s.q.stem + " " + s.q.options.join(" / "));
    });
  });
  // (German and Greek have a check written by hand in each block)
  if (code === "it" || code === "pt") ok(gaps > 50, code + ": chequeos con hueco en las lecciones: " + gaps);
});
// app.js mixes them when a round starts (nothing shows them as the course lists them)
var app = require("fs").readFileSync(require("path").join(pack.DOCS, "js", "app.js"), "utf8");
ok(/items = items\.map\(.*\.map\(Drills\.mixOptions\)/.test(app), "app.js: startRound mezcla las opciones");
console.log("\ncontroles: " + checks + "   errores: " + fails);
process.exit(fails ? 1 : 0);
