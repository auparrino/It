/* ¿Qué opciones malas no tienen su propio porqué (además de la nota del ejercicio)?
 *   node tools/audit/porque_opcion.js de|el [cuántas parejas]
 *   … --lista archivo   un renglón por ejercicio, para escribirlos (tools/lib/alternativas/<idioma>.json, «porque»)
 * Junta las que faltan por pareja (lo elegido → lo que iba), de más a menos. */
"use strict";
var P = require("../lib/pack.js"), l = process.argv[2] || "de", N = process.argv[3] === undefined ? 60 : +process.argv[3], x = P(l), d = P.data(l, "course.json"), J = x.Juez;
J.dic = P.data(l, l === "it" || l === "pt" ? "glossario.json" : "toque.json"); x.Drills.itemsById(d); if (x.Rivales && x.Rivales.learn) x.Rivales.learn(d);
var LI = process.argv.indexOf("--lista"), out = [];
var tot = 0, ok = 0, par = {}, wk = {};
d.weeks.forEach(function (w) { (w.items || []).forEach(function (i) { if (!wk[i]) wk[i] = w.week; }); });
d.items.forEach(function (i) {
  if (i.type !== "choice") return;
  var sin = [];
  (i.options || []).forEach(function (o) {
    if (o === i.answer) return;
    tot++;
    var r = J.juzga(i, o, { semana: wk[i.id] || 52 }) || {}, p = r.pista || {}, d2 = r.d || {};
    if (r.porque || (i.pq && i.pq[o]) || r.tropiezo || r.no || p.explain || p.exp || d2.explain || d2.exp) { ok++; return; }
    sin.push(o);
    var k = o + " → " + i.answer; (par[k] = par[k] || []).push(i.id);
  });
  if (sin.length) out.push("[" + i.id + "] s" + (wk[i.id] || 52) + " · " + i.prompt + " · " + (i.stem || "") + "\n   = " + i.answer + "   | nota: " + (i.note || "") + "\n   sin porqué: " + sin.join(" ¦ "));
});
if (LI > 0) require("fs").writeFileSync(process.argv[LI + 1], out.join("\n"));
console.log(l + ": " + tot + " opciones malas, " + ok + " con su porqué (" + Math.round(100 * ok / tot) + " %)");
Object.keys(par).sort(function (a, b) { return par[b].length - par[a].length; }).slice(0, N).forEach(function (k) { console.log(par[k].length, k, par[k].slice(0, 3).join(",")); });
