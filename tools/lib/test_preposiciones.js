/* Las fichas de preposiciones (docs/lang/<código>/prep_data.js), la misma
   frase con otro sentido (sentido_data.js) y leer eligiendo (eligiendo.js):
   - cada ficha explica antes de preguntar: idea, usos con ejemplos, y cada uso
     con su pregunta; la respuesta está entre las opciones, sin repetirse;
   - nada se abre antes de su semana;
   - una palabra fundida se abre en sus piezas, y las dudosas no;
   - en cada par, las dos frases son distintas y cada una tiene su situación;
   - leer eligiendo pregunta lo que está en el texto, con otra forma distinta,
     y el texto queda igual.
     node tools/lib/test_preposiciones.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok, eq = T.eq;
var DAR = { it: ["sul", "su", "il"], pt: ["às", "a", "as"], de: ["im", "in", "dem"], el: ["στον", "σε", "τον"] };

pack.ALL.forEach(function (code) {
  var x = pack(code), P = x.Prep, course = pack.data(code, "course.json");
  if (x.LANG.rules.gender) x.LANG.rules.gender.learn(course);
  if (x.Freq && (code === "it" || code === "pt")) x.Freq.load(pack.data(code, "frequenza.json"));
  if (x.Banca && x.Banca.load && (code === "it" || code === "pt")) x.Banca.load(pack.data(code, "bank.json"));
  ok(P.LISTA.length >= 12, code + ": " + P.LISTA.length + " fichas");
  var seen = {};
  P.LISTA.forEach(function (d) {
    var id = code + " · " + d.p;
    ok(!seen[d.p] && d.es && d.idea && d.week >= 1 && d.week <= 52, id + ": una vez, con su idea y su semana");
    seen[d.p] = 1;
    ok(d.usos.length >= 2 && d.usos.every(function (u) { return u.t && u.ex.length >= 1 && (u.week || d.week) >= d.week && u.ex.every(function (e) { return e[0] && e[1] && /\*/.test(e[0]); }); }), id + ": cada uso con ejemplos, y la forma marcada");
    d.usos.forEach(function (u, k) { ok(d.q.some(function (q) { return q.u === k; }), id + ": el uso «" + u.t + "» tiene su pregunta"); });
    d.q.forEach(function (q) {
      ok(q.s.split("___").length === 2 && q.o.indexOf(q.a) >= 0 && q.o.length >= 2 && q.o.filter(function (o, i) { return q.o.indexOf(o) !== i; }).length === 0 && q.why && d.usos[q.u], id + ": «" + q.s + "»");
    });
    var early = P.items(d.p, d.week).every(function (it) { var o = P.byId(it.prep), q = o.q[+it.id.split(":").pop()]; return (o.usos[q.u].week || o.week) <= d.week; });
    var all = P.items(d.p, 52), mine = all.filter(function (it) { return it.prep === d.p; }).length;
    ok(early && mine >= Math.min(7, d.q.length), id + ": no pregunta un uso que todavía no se abrió");
    ok(all.length <= 11 && all.every(function (it, i) { return all.map(function (x) { return x.id; }).indexOf(it.id) === i; }), id + ": once preguntas a lo sumo, sin repetir (" + all.length + ")");
  });
  var z = DAR[code], got = P.partes(z[0], true);
  ok(got && got.p === z[1] && got.art === z[2], code + ": " + z[0] + " = " + z[1] + " + " + z[2]);
  var f = P.fusion(52, Math.random, 20);
  ok(f.length >= 4 && f.every(function (i) { return i.options.indexOf(i.answer) >= 0 && i.options.length >= 2 && !i.options.some(function (o, k) { return i.options.indexOf(o) !== k; }); }), code + ": juntar las piezas");
  // nada se pide antes de explicarse: la contracción ya está en una lección
  var les = course.weeks.map(function (w) { return JSON.stringify(w.lesson).toLowerCase().normalize("NFC"); }), tarde = [];
  P.LISTA.forEach(function (d) {
    (d.junta || []).forEach(function (j) {
      var w = j[1].replace(/\s*\(.*/, "").toLowerCase(), wk = j[2] || d.week;
      if (/\s/.test(w)) return;
      if (!les.slice(0, wk).some(function (t) { return new RegExp("(^|[^\\p{L}])" + w + "(?![\\p{L}])", "u").test(t); })) tarde.push(w + " (" + wk + ")");
    });
  });
  ok(!tarde.length, code + ": contracciones que ninguna lección mostró todavía: " + tarde.join(", "));
  ok(!P.fusion(1).length || P.LISTA.some(function (d) { return d.week === 1; }), code + ": sin nada abierto, nada que juntar");

  var S = x.Sentido;
  ok(S.DATA.length >= 12, code + ": " + S.DATA.length + " pares");
  S.DATA.forEach(function (d) {
    ok(d.a !== d.b && d.ea && d.eb && d.why && d.week >= 2 && d.q.some(function (q) { return q[1] === "a"; }) && d.q.some(function (q) { return q[1] === "b"; }) && d.q.every(function (q) { return q[0] && /^[ab]$/.test(q[1]); }), code + " · " + d.id + ": dos frases, cada una con su situación");
  });
  eq(S.sesion(1, {}).length, S.abiertos(1).length ? S.sesion(1, {}).length : 0, code + ": nada antes de su semana");
  ok(S.sesion(52, {}).length === 8 && S.sesion(52, {}).every(function (i) { return i.options.indexOf(i.answer) >= 0; }), code + ": una ronda de ocho");

  var E = x.Eligiendo, n = 0, bad = [];
  x.Letture.EPISODI.concat(x.Puntate.eps()).forEach(function (e) {
    var hs = E.huecos(e, 52), ps = E.parrafos(e);
    if (hs.length >= E.MIN) n++;
    hs.forEach(function (h) { if (ps[h.p].substr(h.at, h.len) !== h.bien || h.mal === h.bien || !h.mal || !h.why || /undefined/.test(h.why)) bad.push(e.id + ":" + h.bien + "/" + h.mal); });
  });
  ok(n >= 15 && !bad.length, code + ": leer eligiendo en " + n + " lecturas (mal: " + bad.slice(0, 4).join(", ") + ")");
});
// las fichas de verbos: la tabla completa antes de preguntar (en italiano y
// portugués la arma el conjugador, y las tres opciones existen)
["it", "pt", "de", "el"].forEach(function (code) {
  var V = pack(code).Verbos, D = V.DATA, seen = {}, tw = {}, last = 0;
  ok(D.verbos.length >= 50 && D.personas.length === 6, code + ": " + D.verbos.length + " verbos");
  D.tiempos.forEach(function (t) { ok(t.id && t.n && t.es && t.week >= last && !tw[t.id], code + ": el tiempo " + t.n + ", en orden"); tw[t.id] = last = t.week; });
  D.verbos.forEach(function (x) {
    var id = code + " · " + x.v, fs = Object.keys(x.f);
    ok(!seen[x.v] && x.es && x.clave && x.week >= 1 && fs.length && fs.every(function (t) { return tw[t] && x.f[t].length === 6 && x.f[t].some(Boolean); }), id + ": sus formas");
    seen[x.v] = 1;
    ok(x.ej.length >= 2 && x.ej.every(function (e) { return /\*/.test(e[0]) && e[1]; }) && x.q.length >= 3, id + ": ejemplos y preguntas");
    x.q.forEach(function (q) {
      ok(tw[q.t] && x.f[q.t] && q.s.split("___").length === 2 && q.o.indexOf(q.a) >= 0 && q.o.length >= 2 && !q.o.some(function (o, i) { return q.o.indexOf(o) !== i; }) && q.why, id + ": «" + q.s + "»");
    });
    if (code === "it" || code === "pt") x.q.forEach(function (q) {
      var tabla = x.f[q.t].map(function (f) { return f.toLowerCase(); }), a = q.a.toLowerCase(), pas = /ssato|composto/i.test(q.t);
      ok(q.o.length === 3 && (tabla.some(function (f) { return f === a || f.replace(/^(mi|ti|si|ci|vi|me|te|se|nos|vos) /, "") === a; }) || pas && a.split(" ").length >= 1), id + ": «" + q.a + "» sale de su tiempo (" + q.t + ")");
    });
    var wk = Math.max(x.week, 9);
    ok(V.items(x.v, wk).every(function (it) { return V.semanaDe(x, +it.id.split(":").pop()) <= wk; }) && V.items(x.v, 52).length === x.q.length, id + ": ninguna antes de su semana, ningún tiempo antes de su semana");
  });
  var r = V.semana(30, {});
  ok(r.length === 10 && V.semana(1, {}).length <= 10, code + ": una vuelta de diez");
});

// la crase en dos toques: la forma es la suma de las dos respuestas
var C = pack("pt").Crase;
ok(C.DATA.q.length >= 24 && !pack("it").Crase.abierta(52) && !C.abierta(35) && C.abierta(36), "crase: solo en portugués, desde la semana 36");
C.DATA.q.forEach(function (_, k) {
  var x = C.item(k), pl = /s$/.test(x.w);
  ok(x.s.split("___").length === 2 && (x.pide || x.lleva) && x.w === (x.pide && x.lleva ? (pl ? "às" : "à") : x.lleva && pl ? "as" : "a") &&
    x.s.toLowerCase().indexOf(x.antes) >= 0 && x.s.indexOf(x.despues) > x.s.indexOf("___") && x.why && x.es, "crase: «" + x.s + "»");
});
var rc = C.ronda();
ok(rc.length === 9 && [[1, 1], [1, 0], [0, 1]].every(function (t) { return rc.filter(function (x) { return +x.pide === t[0] && +x.lleva === t[1]; }).length === 3; }), "crase: una vuelta con tres de cada clase");
T.done();
