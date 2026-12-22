/* La historia por entregas (docs/js/puntate.js): un episodio por día, en
   orden, nunca antes de su semana; la predicción se guarda y se comprueba;
   los episodios son lecturas (Letture.byId) pero no entran en las listas de
   cada semana.  El contenido lo controla tools/lib/check_puntate.py.
   Run: node tools/lib/test_puntate.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok;
var DAY = 864e5, T0 = new Date(2026, 11, 22, 10).getTime();

pack.ALL.forEach(function (code) {
  var x = pack(code), P = x.Puntate, L = x.Letture, eps = P.eps(), st = { puntate: {} };
  ok(eps.length === 30, code + ": diez episodios y veinte más (" + eps.length + ")");
  ok(eps[0].of === 10 && eps[10].n === 1 && eps[10].of === 20 && eps[10].story !== eps[0].story, code + ": dos historias, cada una con su cuenta");
  var n = P.now(st, eps[0].week - 1, T0);
  ok(n.st === "week", code + ": antes de su semana, no se abre");
  // un alumno que ya pasó esas semanas: uno por día, en orden
  eps.forEach(function (e, k) {
    var at = T0 + k * DAY;
    n = P.now(st, 52, at);
    ok(n.st === "open" && n.ep.id === e.id, code + ": el día " + (k + 1) + " toca " + e.id + " (" + n.st + " " + (n.ep && n.ep.id) + ")");
    ok(P.isOpen(st, e.id, 52, at) && (!eps[k + 1] || !P.isOpen(st, eps[k + 1].id, 52, at)), code + " " + e.id + ": abierto él, no el que sigue");
    st.puntate[e.id] = { at: at, q: 3, g: 0 };
    n = P.now(st, 52, at + 3600000);
    ok(k === eps.length - 1 ? n.st === "end" : n.st === "tomorrow", code + ": leído el " + e.id + ", el otro espera a mañana");
    ok(P.isOpen(st, e.id, 52, at), code + " " + e.id + ": el leído queda abierto para releer");
  });
  // el alumno que va por la semana del episodio 3 no ve los de más adelante
  var wk = eps[2].week, s2 = { puntate: {} };
  eps.filter(function (e) { return e.week <= wk; }).forEach(function (e, k) { s2.puntate[e.id] = { at: T0 - (20 - k) * DAY, q: 3 }; });
  n = P.now(s2, wk, T0);
  ok(n.st === "week" && n.ep.week > wk, code + ": el siguiente espera a su semana");
  ok(eps.every(function (e) { return L.byId(e.id) === e; }), code + ": Letture.byId los conoce");
  ok(L.EPISODI.every(function (e) { return e.series !== "puntate"; }), code + ": no entran en las listas de cada semana");
  ok(eps.every(function (e) { return L.session(e).length === 7; }), code + ": «Practicar con este texto» arma la ronda");
});
T.done();
