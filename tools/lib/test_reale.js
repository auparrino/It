/* «📰 Un texto de verdad» (docs/js/reale.js + lang/<código>/reale_data.js):
   doce textos parejos por idioma, con fuente y licencia; uno cada 28 días; la
   cuenta de lo entendido.
   Run: node tools/lib/test_reale.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok;
var DAY = 864e5, T0 = new Date(2026, 11, 22, 10).getTime();

pack.ALL.forEach(function (code) {
  var x = pack(code), R = x.Reale, all = R.DATA;
  ok(all.length === 12, code + ": doce textos (" + all.length + ")");
  all.forEach(function (t, k) {
    var L = code + " " + t.id + ": ", n = t.text.split(/\s+/).length, v = R.vocab(t.text), low = {};
    v.forEach(function (w) { low[w] = 1; });
    ok(t.id === "re-" + ("0" + (k + 1)).slice(-2), L + "en orden");
    ok(n >= 90 && n <= 135, L + n + " palabras");
    ok(/^https:\/\//.test(t.src.url) && t.src.name && /CC BY|dominio público/.test(t.src.licence), L + "fuente y licencia");
    ok(!/\[\d+\]|https?:/.test(t.text), L + "sin referencias ni enlaces");
    ok(t.title && t.about && t.tema, L + "título, tema y de qué trata");
    var g = Object.keys(t.gloss);
    ok(g.length >= 25, L + "glosas (" + g.length + ")");
    g.forEach(function (w) { ok(low[w], L + "la glosa «" + w + "» es una palabra del texto, tal como se toca"); });
    ok(t.questions.length === 3, L + "tres preguntas");
    t.questions.forEach(function (q) {
      ok(q[1].length === 3 && q[1].indexOf(q[2]) >= 0 && new Set(q[1]).size === 3, L + "opciones de «" + q[0] + "»");
    });
  });
  var st = {};
  ok(R.now(st, R.FROM - 1, T0).st === "week", code + ": no antes de la semana " + R.FROM);
  all.forEach(function (t, k) {
    var at = T0 + k * R.EVERY * DAY, n = R.now(st, 10, at);
    ok(n.st === "open" && n.t === t, code + ": el mes " + (k + 1) + " toca " + t.id);
    (st.reale = st.reale || {})[t.id] = { at: at, pct: 50, q: 2, miss: [] };
    n = R.now(st, 10, at + 20 * DAY);
    ok(k === all.length - 1 ? n.st === "end" : n.st === "wait" && n.days === R.EVERY - 20, code + ": el otro espera");
  });
  ok(R.score(all[0].text, []) === 100 && R.score(all[0].text, R.vocab(all[0].text)) === 0, code + ": la cuenta va de 0 a 100");
});
T.done();
