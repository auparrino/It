/* «¿Por qué va así?» (docs/lang/<código>/gramlet_data.js, js/repasoleer.js):
   cada pregunta señala una palabra que está en su lectura, tiene tres razones
   distintas y su regla ya se explicó antes de esa lectura.
   Run: node tools/lib/test_gramlet.js [it|pt|de|el] */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("./pack.js");
var T = require("./testkit.js")("lib"), ok = T.ok;
var only = process.argv[2];

(only ? [only] : pack.ALL).forEach(function (code) {
  var f = path.join(pack.DOCS, "lang", code, "gramlet_data.js");
  if (!fs.existsSync(f)) { ok(false, code + ": falta gramlet_data.js"); return; }
  var g = {};
  new Function("window", fs.readFileSync(f, "utf8"))(g);
  var D = g.GRAMLET_DATA || {}, x = pack(code), L = x.Letture, course = pack.data(code, "course.json"), n = 0, pos = [0, 0, 0];
  Object.keys(D).forEach(function (id) {
    var ep = L.byId(id);
    ok(ep && ep.text, code + " " + id + ": la lectura existe");
    if (!ep || !ep.text) return;
    var toks = L.allTokens(ep).map(function (t) { return L.core(t); }), seen = {};
    D[id].forEach(function (q, k) {
      var tag = code + " " + id + " #" + (k + 1) + " (" + q.t + "): ";
      n++;
      var hits = toks.filter(function (t) { return t === q.t; }).length;
      ok(hits >= (q.n || 1), tag + "está " + (q.n || 1) + " veces o más en el texto (" + hits + ")");
      ok(!seen[q.t + (q.n || 1)], tag + "no se repite"); seen[q.t + (q.n || 1)] = 1;
      ok(q.w >= 1 && q.w <= ep.week && course.weeks[q.w - 1].lesson, tag + "la regla es de la semana " + q.w + ", hasta la " + ep.week);
      ok(q.o && q.o.length === 3 && q.o.every(function (o, i) { return o && q.o.indexOf(o) === i; }), tag + "tres razones distintas");
      ok([0, 1, 2].indexOf(q.a) >= 0, tag + "a: 0, 1 o 2"); pos[q.a]++;
      ok(q.q && q.q.length <= 160 && q.x && q.x.split(/\s+/).length <= 30, tag + "pregunta corta y regla de una línea");
      if (q.o && q.o.length === 3) {
        var len = q.o.map(function (o) { return o.length; }), other = (len[(q.a + 1) % 3] + len[(q.a + 2) % 3]) / 2;
        ok(len[q.a] <= other * 1.9 + 8, tag + "la correcta no se delata por larga: " + q.o.join(" / "));
      }
    });
  });
  ok(n > 0, code + ": hay preguntas");
  ok(Math.max.apply(null, pos) <= n * 0.5, code + ": la correcta no está casi siempre en el mismo lugar (" + pos + ")");
  console.log(code + ": " + Object.keys(D).length + " lecturas, " + n + " preguntas");
});
T.done();
