/*
 * La práctica de la semana: un plan de tres rondas, cada una con su función,
 * su cantidad y su final.
 *
 *   1. Elegir    10  distinguir formas parecidas: opciones reales, piezas que sobran
 *   2. Escribir   8  las mismas reglas, sin opciones, y encontrar el error
 *   3. Mezclar   10  lo de esta semana junto con lo de las anteriores, dos de
 *                    «La misma frase, otro sentido» y un verbo, sin
 *                    avisar qué regla toca (interleaving: Rohrer 2012;
 *                    Pan y otros 2019, con conjugaciones del español)
 *
 * Una ronda queda hecha con 60 % a la primera; si no llega, se hace otra vez
 * (más corta, de seis) y con esa alcanza: lo que falló vuelve solo en el repaso.  Dentro de cada
 * ronda va de lo corto a lo largo.
 *
 * state.weekStats[semana].rondas = { elegir: { pct, n }, escribir: …, mezclar: … }
 */
(function (root) {
  "use strict";
  var LISTA = [
    { id: "elegir", n: 10, name: "Elegir", para: "distinguir formas parecidas" },
    { id: "escribir", n: 8, name: "Escribir", para: "las mismas reglas, sin opciones" },
    { id: "mezclar", n: 10, name: "Mezclar", para: "esta semana junto con las anteriores" }
  ];
  var PASA = 60;
  var WRITE = { cloze: 1, translate: 1, conjugate: 1, plural: 1, numbers: 1, qa: 1, typed: 1, fixerr: 1, combina: 1, dictation: 1 };
  var CHOOSE = { choice: 1, scopri: 1, garden: 1, listen: 1 };

  function byId(id) { return LISTA.filter(function (r) { return r.id === id; })[0] || null; }
  function box(state, week) { return ((state.weekStats || {})[week] || {}).rondas || null; }
  // The second time, short: what failed comes first (26 questions with the same title sent anyone home).
  var OTRA = 6;
  function cuantas(r, b) { return b && b.n && !hecha(b) ? Math.min(OTRA, r.n) : r.n; }
  function hecha(b) { return !!b && (b.pct >= PASA || b.n >= 2); }
  // The practice of the week: { done, of, next, list: [{ id, name, para, n, pct, done }] }
  // in the first week there is nothing before it to mix with
  function paraQue(r, w) { return r.id === "mezclar" && +w === 1 ? "todo lo de la semana, salteado" : r.para; }
  function plan(state, week) {
    var ws = (state.weekStats || {})[week] || {}, b = ws.rondas;
    var list = LISTA.map(function (r) { var x = b && b[r.id]; return { id: r.id, name: r.name, para: paraQue(r, week), n: cuantas(r, x), pct: x ? x.pct : null, done: hecha(x) }; });
    var left = list.filter(function (r) { return !r.done; });
    // the weeks practised before there were rounds: twenty right answers
    var old = !b && (ws.right || 0) >= 20;
    var worst = list.slice().sort(function (x, y) { return (x.pct == null ? 101 : x.pct) - (y.pct == null ? 101 : y.pct); })[0];
    return { list: list, done: old ? list.length : list.length - left.length, of: list.length, all: old || !left.length, next: old ? list[2] : left[0] || worst };
  }

  function words(it) { return String(it.answer || "").split(/\s+/).length; }
  // From the short to the long, and never two of the same type and topic in a row.
  function order(list) {
    var l = list.map(function (it, i) { return { it: it, k: (it.type === "tiles" ? 3 : it.type === "translate" || it.type === "dictation" ? 4 : Math.min(3, words(it))) * 10 + i % 7 }; })
      .sort(function (a, b) { return a.k - b.k; }).map(function (x) { return x.it; });
    for (var i = 2; i < l.length; i++) {
      var same = function (x) { return x.type === l[i - 1].type && x.type === l[i - 2].type && (x.topic || "") === (l[i - 1].topic || ""); };
      if (!same(l[i])) continue;
      for (var j = i + 1; j < l.length; j++) if (!same(l[j])) { l.splice(i, 0, l.splice(j, 1)[0]); break; }
    }
    return l;
  }

  /* o: { map, only (the parts of the lesson already read), silent } */
  function build(course, w, state, id, o) {
    o = o || {};
    var D = root.Drills, map = o.map || D.itemsById(course), r0 = byId(id) || LISTA[0], r = Object.assign({}, r0, { n: cuantas(r0, (box(state, w.week) || {})[r0.id]) }), have = {};
    var ok = function (it) { return it && !have[it.id] && !(o.silent && (it.type === "listen" || it.type === "dictation")); };
    var own = (w.items || []).filter(function (x) { return !o.only || o.only[x]; }).map(function (x) { return map[x]; }).filter(ok);
    var viejas = null, antes = function () {
      if (viejas) return viejas;
      viejas = [];
      (course.weeks || []).forEach(function (p) {
        if (p.week < w.week && p.week >= w.week - 4 && !p.boss && !(p.week === 1 && w.week > 4)) (p.items || []).forEach(function (x) { if (map[x]) viejas.push(map[x]); });
      });
      return (viejas = D.pickFresh(viejas, 40, state));
    };
    // three with the same prompt at most («Escribí el número en letras» eight times is a punishment)
    var dichas = {}, cabe = function (it) { var k = String(it.prompt || "").slice(0, 40); return (dichas[k] = (dichas[k] || 0) + 1) <= 3; };
    var take = function (list, n) {
      n = Math.max(0, n);
      var rank = D.pickFresh(list.filter(ok), Math.min(60, n * 6), state), out = rank.filter(function (it) { return !n || cabe(it); }).slice(0, n);
      // short, and the same prompt again: a sentence of the last weeks instead
      if (out.length < n) antes().filter(function (it) { return ok(it) && out.indexOf(it) < 0 && (r.id !== "elegir" || CHOOSE[it.type]) && (r.id !== "escribir" || WRITE[it.type]) && cabe(it); }).slice(0, n - out.length).forEach(function (it) { out.push(it); });
      if (out.length < n) out = out.concat(rank.filter(function (it) { return out.indexOf(it) < 0; }).slice(0, n - out.length));
      out.forEach(function (it) { have[it.id] = 1; });
      return out;
    };
    // two of every three translations with one gap, the third to put together
    var trad = 0, recog = function (it) { return CHOOSE[it.type] || it.options ? it : D.recognitionOf(it, own, w.week, it.type !== "translate" || ++trad % 3); };
    var out = [];
    if (r.id === "elegir") {
      // half written by hand, half forms that compete made from the written ones
      var hand = take(own.filter(function (it) { return CHOOSE[it.type]; }), 5);
      var made = [];
      D.pickFresh(own.filter(function (it) { return ok(it) && WRITE[it.type]; }), 40, state).forEach(function (it) {
        if (made.length >= r.n - hand.length) return;
        var c = recog(it), igual = function (x) { return x.stem === c.stem && x.answer === c.answer; };
        if (c && !hand.some(igual) && !made.some(igual)) { have[it.id] = 1; made.push(c); }
      });
      out = hand.concat(made);
      if (out.length < r.n) out = out.concat(take(own.filter(function (it) { return CHOOSE[it.type]; }), r.n - out.length));
    } else if (r.id === "escribir") {
      // what was recognised in the first round comes first, now without options
      var seen = state.recog || {}, wr = own.filter(function (it) { return WRITE[it.type]; });
      // (three of them: the other five are new sentences of the same rules)
      out = de(root.Taller, "contesta", w.week, state, 1);      // one short answer (taller.js)
      out = out.concat(take(wr.filter(function (it) { return seen[it.id]; }), 3));
      out = out.concat(take(wr.filter(function (it) { return it.type === "fixerr"; }), 2));
      out = out.concat(take(wr, r.n - out.length));
    } else {
      var before = [];
      (course.weeks || []).forEach(function (p) {
        if (p.week >= w.week || p.week < w.week - 8 || p.boss || (p.week === 1 && w.week > 4)) return;   // the alphabet and the greetings are behind
        (p.items || []).forEach(function (x) { if (map[x]) before.push(map[x]); });
      });
      (w.extra || []).forEach(function (x) { if (map[x]) before.push(map[x]); });
      // the weak ones of those weeks first
      var weak = before.filter(function (it) { return D.weakness(state, it.id) >= 2; });
      out = take(weak, 3);
      out = out.concat(take(before.filter(function (it) { return it.type !== "listen"; }), 5 - out.length));
      // two sentences where the form changes what is said, and one form of a verb:
      // what the learner asked for most lived only in the library
      var otros = de(root.Sentido, "sesion", w.week, state, 2).concat(de(root.Verbos, "semana", w.week, state, 1)).concat(de(root.Finos, "calcos", w.week, state, 1)).concat(de(root.Taller, "semana", w.week, state, 1));
      out = out.concat(take(own, r.n - out.length - otros.length));
      out = mix(D.firstRecognize(out, state, w.week, own));
      otros.forEach(function (it, k) { out.splice(Math.min(out.length, 3 + 3 * k), 0, it); });
      return out;
    }
    if (out.length < r.n) out = out.concat(D.firstRecognize(take(own, r.n - out.length), state, w.week, own));
    // a week with few items of its own: what the last weeks left unseen
    if (out.length < r.n) out = out.concat(D.buildRound(course, w, { map: map, state: state, silent: o.silent, size: r.n, only: o.only }).filter(ok).slice(0, r.n - out.length));
    // the same sentence written twice in the course is one
    var dicha = {}, una = function (it) { var s = String(/_{2,}/.test(it.stem || "") ? it.stem.replace(/_{2,}/, it.answer).replace(/\s*\([^)]*\)/g, "") : it.answer).toLowerCase().replace(/[^\p{L} ]/gu, "").trim(); if (s.split(" ").length < 3) return true; if (dicha[s]) return false; return (dicha[s] = true); };
    var unas = out.filter(una);
    // two of the ten ask for the place of a word or for the stress (taller.js)
    var tl = r.id === "elegir" ? de(root.Taller, "semana", w.week, state, 2) : [];
    if (unas.length < r.n) unas = unas.concat(take(own, r.n * 2).map(function (it) { return r.id === "elegir" ? recog(it) : it; }).filter(function (it) { return it && unas.indexOf(it) < 0 && una(it); }));
    unas = order(unas.slice(0, r.n - tl.length));
    tl.forEach(function (it, k) { unas.splice(Math.min(unas.length, 3 + 4 * k), 0, it); });
    return unas;
  }
  // n questions of another module (the pairs, the verbs), no two of the same pair or verb.
  function de(M, f, week, state, n) {
    var seen = {}, l = [];
    if (!M) return l;
    M[f](week, state.cards || {}).forEach(function (it) {
      var k = it.id.split(":").slice(0, 2).join(":");
      if (seen[k] || l.length >= n) return;
      seen[k] = 1; l.push(it);
    });
    return l;
  }
  // This week and the ones before, one and one.
  function mix(list) {
    var n = Math.ceil(list.length / 2), a = list.slice(0, n), b = list.slice(n), out = [];
    while (a.length || b.length) { if (b.length) out.push(b.shift()); if (a.length) out.push(a.shift()); }
    return out;
  }

  // The result of a round (first answers); true when it is done.
  function done(state, week, id, pct) {
    if (!byId(id)) return false;
    var ws = state.weekStats[week] || (state.weekStats[week] = { attempts: 0, right: 0, bossPassed: false });
    var b = ws.rondas || (ws.rondas = {}), x = b[id] || (b[id] = { pct: 0, n: 0 });
    x.pct = Math.max(x.pct, pct); x.n++;
    return hecha(x);
  }

  var api = { LISTA: LISTA, PASA: PASA, byId: byId, paraQue: paraQue, plan: plan, build: build, order: order, done: done };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Rondas = api;
})(typeof window !== "undefined" ? window : globalThis);
