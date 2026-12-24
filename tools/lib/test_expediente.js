/* La 4.3 (docs/js/expediente.js, hilo.js, finos.js): el contenido pasa sus
 * controles, la lógica elige bien y cada cosa tiene su lugar en el camino.
 *
 *   node tools/lib/test_expediente.js */
"use strict";
var cp = require("child_process"), path = require("path"), pack = require("./pack.js");
var fails = 0, n = 0;
function ok(c, m) { n++; if (!c) { fails++; console.log("FAIL " + m); } }

var r = cp.spawnSync(process.execPath, [path.join(__dirname, "check_expediente.js")], { encoding: "utf8" });
ok(r.status === 0, "el contenido:\n" + r.stdout);

var Camino = require("../../docs/js/camino.js");
[["expediente", "caso"], ["oido", "escucha"], ["calcos", "practica"], ["cadena", "practica"]].forEach(function (k) {
  ok(Camino.pasos([], [{ kind: k[0], opt: true }])[0].key === k[1], k[0] + " va en el paso " + k[1]);
});

pack.ALL.forEach(function (code) {
  var x = pack(code), E = x.Expediente, F = x.Finos, H = x.Hilo;
  ok(E && F && H, code + ": los tres módulos cargan"); if (!E || !F || !H) return;
  // every gloss of a paper reaches a word of it
  E.DATA.forEach(function (c) { c.docs.forEach(function (d, k) {
    var g = E.glosas(d), ep = { id: "x", text: d.text, gloss: g }, got = {};
    x.Letture.allTokens(ep).forEach(function (t) { var v = x.Letture.glossFor(ep, t); if (v) got[v] = 1; });
    Object.keys(d.gloss).forEach(function (w) { ok(got[d.gloss[w]] || got[w + " = " + d.gloss[w]], code + " " + c.id + " papel " + (k + 1) + ": la glosa «" + w + "» no llega a ninguna palabra"); });
  }); });
  // the case of the moment: the one half done goes first, the closed one never comes back by itself
  if (E.DATA.length > 1) {
    var a = E.DATA[0], b = E.DATA[1], st = { casos: {} };
    ok(E.now(st, a.week - 1) === null, code + ": antes de su semana no hay caso");
    ok(E.now(st, a.week).c === a && E.now(st, b.week).c === b, code + ": el último que se abrió, que es el de su nivel");
    st.casos[a.id] = { n: [0], p: [0], i: 1, m: 0 };
    ok(E.now(st, b.week).c === a && E.now(st, b.week).st === "open", code + ": el que quedó a medias va primero");
    st.casos[a.id].at = 1; st.casos[b.id] = { n: [], p: [], i: 0, m: 0, at: 1 };
    ok(E.now(st, b.week) === null, code + ": cerrados los dos, no ofrece nada");
    var malos = a.docs.map(function (d) { return (d.a + 1) % d.o.length; });
    ok(E.malas(a, { n: malos }).length === a.docs.length && !E.malas(a, { n: a.docs.map(function (d) { return d.a; }) }).length, code + ": cuenta lo mal leído");
  }
  // rounds: as many as asked, each once, all of their week or before, and the review finds them again
  [["oido", F.OIDO], ["calcos", F.CALCOS]].forEach(function (k) {
    if (!k[1].length) return;
    var l = F[k[0]](50, {}), ids = l.map(function (i) { return i.id; });
    ok(l.length === Math.min(10, k[1].length) && new Set(ids).size === l.length, code + " " + k[0] + ": una ronda de diez, sin repetir");
    ok(F[k[0]](12, {}).every(function (i) { return i.week <= 12; }), code + " " + k[0] + ": nada de semanas que faltan");
    ok(l.every(function (i) { return i.options.indexOf(i.answer) >= 0 && new Set(i.options).size === i.options.length; }), code + " " + k[0] + ": la buena está entre las opciones");
    ok(l.every(function (i) { var y = x.Drills.reviewItem({}, i.id, { state: {} }); return y && y.answer === i.answer; }), code + " " + k[0] + ": vuelve en el repaso");
  });
  F.CADENAS.forEach(function (c) {
    var ep = F.ep(c.id), ps = ep.text.split(/\n+/).filter(Boolean);
    ok(ep.huecos.every(function (h) { return ps[h.p].substr(h.at, h.len) === h.bien && h.mal.length >= 2 && h.why; }), code + " " + c.id + ": cada hueco cae en su palabra");
  });
  // what was missed in «La misma frase» and in the verbs comes back too
  if (x.Sentido && x.Sentido.DATA[0]) ok(!!x.Drills.reviewItem({}, "sent:" + x.Sentido.DATA[0].id + ":0", { state: {} }), code + ": la misma frase vuelve en el repaso");
  if (x.Verbos && x.Verbos.DATA.verbos[0]) { var vi = x.Verbos.semana(50, {})[0]; ok(vi && !!x.Drills.reviewItem({}, vi.id, { state: {} }), code + ": los verbos vuelven en el repaso (" + (vi && vi.id) + ")"); }
  // the thread: two at most, none read, one of another language if there is
  (H.HILOS || []).forEach(function (t) {
    var l = (t.l[code] || []); if (!l.length) return;
    var otro = pack.ALL.filter(function (c) { return c !== code && (t.l[c] || []).length; })[0];
    var s = H.sigue(l[0], { code: code, done: {}, open: function () { return true; }, langs: otro ? [{ code: otro, open: function () { return true; } }] : [] });
    ok(s.length <= 2 && s.every(function (y) { return y.id !== l[0] || y.code !== code; }), code + " hilo " + t.id + ": dos como mucho y no la misma");
    ok(!otro || s.some(function (y) { return y.code !== code; }) , code + " hilo " + t.id + ": una de otro idioma");
    ok(!H.sigue(l[0], { code: code, done: {}, open: function () { return false; }, langs: [] }).length, code + " hilo " + t.id + ": nada que no esté abierto");
  });
});
console.log("controles: " + n + "   errores: " + fails);
process.exit(fails ? 1 : 0);
