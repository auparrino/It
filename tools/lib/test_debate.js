/* «💬 Para discutir» (docs/js/debate.js + lang/<código>/debate_data.js): los
   cuatro dilemas de cada idioma están completos y cuelgan de un episodio que
   existe, de su misma semana; lo que devuelve la IA se valida.
   Run: node tools/lib/test_debate.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok;
var n = function (s) { return String(s || "").trim().split(/\s+/).filter(Boolean).length; };

pack.ALL.forEach(function (code) {
  var x = pack(code), D = x.Debate, P = x.Puntate, ids = Object.keys(D.DATA);
  ok(ids.length === 4, code + ": cuatro dilemas (" + ids.length + ")");
  ids.forEach(function (id) {
    var d = D.get(id), L = code + " " + id + ": ", ep = P.byId(id);
    ok(ep && ep.week === d.week, L + "su episodio, de la misma semana");
    ok(n(d.q) > 3 && n(d.qL) > 3 && /[?;]$/.test(d.qL.trim()), L + "la pregunta, en los dos idiomas");
    ok(d.sides.length === 2 && d.model.length === 2, L + "dos posturas, dos modelos");
    d.sides.forEach(function (s, k) {
      var w = n(s.against), low = s.against.toLowerCase();
      ok(s.es && s.l && w >= 20 && w <= 70, L + "postura " + k + ": el argumento contrario (" + w + " palabras)");
      Object.keys(s.gloss || {}).forEach(function (g) { ok(low.indexOf(g.toLowerCase()) >= 0, L + "glosa «" + g + "» está en el argumento"); });
      ok(D.enough(d.model[k]), L + "modelo " + k + ": cumple lo que se pide");
    });
    ok(d.use.length >= 6 && d.use.every(function (u) { return u.length === 2 && u[0] && u[1]; }), L + "expresiones para opinar");
    var p = D.prompt(d, 0, "TEXTO", { lang: "italiano", level: "A2", week: 9, tiempos: ["presente"] });
    ok(p.indexOf(d.q) >= 0 && p.indexOf(d.sides[0].es) >= 0 && p.indexOf("TEXTO") >= 0 && p.indexOf("SOLO con JSON") >= 0, L + "el pedido a la IA");
  });
});
var D = pack("it").Debate;
ok(D.valid(null, "x") === null && D.valid({ respuesta: "" }, "x") === null, "una respuesta vacía no sirve");
var v = D.valid({ respuesta: "Ma…", correcciones: [{ mal: "io penso", bien: "penso" }, { mal: "no está", bien: "x" }, { mal: "Io", bien: "Io" }] }, "Io penso che sì");
ok(v.correcciones.length === 1 && v.correcciones[0].bien === "penso", "solo las correcciones de lo que de verdad escribió");
ok(!D.enough("una dos tres") && D.enough(Array(16).join("a ")), "quince palabras");
T.done();
