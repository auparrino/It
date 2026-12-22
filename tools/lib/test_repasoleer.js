/* «Repasar leyendo» (docs/js/repasoleer.js) en los cuatro idiomas: el texto
 * elegido junta palabras vencidas de verdad, cada marca es una palabra del
 * repaso con su significado, y las opciones tienen una sola correcta.
 *
 *   node tools/lib/test_repasoleer.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("es"), ok = T.ok;
var NOW = 1.7e12, DAY = 86400000;

["it", "pt", "de", "el"].forEach(function (code) {
  var x = pack(code), course = pack.data(code, "course.json"), G = {};
  try { G = pack.data(code, "glossario.json"); } catch (e) { /* sin glosario */ }
  var R = x.RepasoLeer, vocab = [], cards = {};
  course.weeks.slice(0, 6).forEach(function (w) { (w.vocab || []).forEach(function (v) { vocab.push(v); }); });
  ok(Object.keys(R.due({}, vocab, NOW)).length === 0 && R.pick(x.Letture.EPISODI, {}, G) === null, code + ": sin nada vencido no hay repaso");
  vocab.forEach(function (v) { cards["v:" + v[0]] = { due: NOW - DAY, s: 3, d: 5, reps: 1 }; });
  var due = R.due(cards, vocab, NOW), eps = x.Letture.EPISODI.filter(function (e) { return (e.week || 1) <= 7; });
  var p = R.pick(eps, due, G, { now: NOW });
  ok(p && p.targets.length >= R.MIN && p.targets.length <= R.MAX, code + ": semana 7, un texto con " + (p && p.targets.length) + " vencidas");
  eps.forEach(function (ep) {
    var ts = R.targets(ep, due, G), seen = {}, last = -1;
    ts.forEach(function (t) {
      ok(cards[t.id] && t.es && !seen[t.id] && t.i > last, code + " " + ep.id + ": «" + t.w + "» una vez, en orden y con su ficha");
      seen[t.id] = 1; last = t.i;
      var s = R.sentence(ep, t.i);
      ok(x.Letture.allTokens(ep)[t.i] === s[1] && ep.text.replace(/\s+/g, " ").indexOf(s.join(" ").trim()) >= 0, code + " " + ep.id + ": la oración de «" + t.w + "» es del texto: " + s.join(" "));
      var o = R.options(t, vocab);
      ok(o.length === 3 && o.filter(function (z) { return z === t.es; }).length === 1, code + ": tres opciones, una correcta: " + o.join(" / "));
      ok(o.every(function (z) { return z === t.es || !R.akin(z, t.es); }), code + ": ninguna opción es casi sinónima: " + t.es + " → " + o.join(" / "));
    });
  });
  // el mismo texto dos días seguidos no, si hay otro parecido
  if (p) {
    var used = {}; used[p.ep.id] = NOW - 3600000;
    var p2 = R.pick(eps, due, G, { now: NOW, done: used });
    ok(!p2 || p2.ep.id !== p.ep.id || eps.length < 3, code + ": al rato ofrece otro texto (" + p.ep.id + " → " + (p2 && p2.ep.id) + ")");
    // las palabras ya vistas en ese texto pesan menos: la próxima, otra oración
    var last = {}; p.targets.forEach(function (t) { last[t.id] = p.ep.id; });
    var p3 = R.pick(eps, due, G, { now: NOW, last: last });
    ok(p3 && p3.score <= p.score, code + ": un texto con las mismas palabras no gana de nuevo por defecto");
    ok(R.pick([p.ep], due, G, { now: NOW, last: last }).score < R.pick([p.ep], due, G, { now: NOW }).score, code + ": la misma oración vale menos");
  }
});
T.done();
