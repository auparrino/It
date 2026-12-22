/* «🎧 Para escuchar» (docs/js/escuchar.js): solo lo leído, de lo más nuevo a
   lo más viejo, retomando donde quedó; y toda lectura con su audio grabado.
   Run: node tools/lib/test_escuchar.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok;
pack.ALL.forEach(function (code) {
  var x = pack(code), E = x.Escuchar, V = x.Voces, all = x.Letture.EPISODI, have = {};
  var read = {}; all.slice(0, 5).forEach(function (e, k) { read[e.id] = { at: 100 + k }; });
  var ids = function (l) { return l.map(function (e) { return e.id; }); };
  T.eq(ids(E.queue(all, read)), ids(all.slice(0, 5).reverse()), code + ": lo leído, lo último primero");
  T.eq(ids(E.queue(all, read, all[2].id))[0], all[2].id, code + ": retoma donde quedó");
  ok(E.queue(all, {}).length === 0, code + ": sin leer nada, nada");
  String(x.AUDIO_DATA.have).split(" ").forEach(function (k) { have[k] = 1; });
  var miss = 0;
  all.forEach(function (e) { x.Letture.paragraphs(e).filter(Boolean).forEach(function (p) { if (!have[V.key(p, "")]) miss++; }); });
  ok(miss === 0, code + ": todos los párrafos de las lecturas, grabados (faltan " + miss + ")");
});
T.done();
