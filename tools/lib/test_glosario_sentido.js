/* La tarjeta que sale al tocar una palabra dice lo que esa palabra significa,
   no lo de otra que se le parece: «pós-graduação» no es «polvo», «leggermente»
   no es «leer», «dados» no es solo «dar».  Italiano y portugués
   (docs/lang/<código>/data/glossario.json).
   Run: node tools/lib/test_glosario_sentido.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok;
var CLITICO = /^(me|te|se|nos|vos|lhe|lhes|o|a|os|as|lo|la|los|las|no|na|nas|ei|ás|á|emos|ão|ia|ias|íamos|iam)$/;
["it", "pt"].forEach(function (l) {
  var G = pack.data(l, "glossario.json");
  Object.keys(G).forEach(function (k) {
    var g = G[k], p = k.split("-");
    ok(g && g[1], l + " " + k + ": tarjeta vacía");
    // con guion: no es su primera parte, salvo el verbo con su pronombre (chama-se)
    if (p.length > 1 && !p.slice(1).every(function (x) { return CLITICO.test(x); }) && G[p[0]])
      ok(G[p[0]][1] !== g[1], l + " " + k + ": dice lo mismo que «" + p[0] + "» (" + g[1] + ")");
    // -mente: no es el adjetivo ni el verbo del que sale
    if (/.{3}mente$/.test(k) && g[0] !== k && !/ento|ent[eio]$/.test(g[0])) ok(false, l + " " + k + ": dice «" + g[1] + "», que es de *" + g[0] + "*");
  });
});
// las que estaban mal, con lo que tienen que decir
var P = pack.data("pt", "glossario.json"), I = pack.data("it", "glossario.json");
[["dados", /datos/], ["fora", /afuera/], ["cais", /muelle/], ["fui", /ir y ser/], ["foi", /ir y ser/], ["porta-voz", /vocero/],
 ["pós-graduação", /posgrado/], ["raramente", /pocas veces/], ["partido", /político/], ["verão", /verano/], ["ouvido", /oído/],
 ["vendas", /ventas/], ["segundo", /según/], ["ensino", /enseñanza/], ["custo", /costo/]].forEach(function (x) {
  if (P[x[0]]) ok(x[1].test(P[x[0]][1]), "pt " + x[0] + ": dice «" + P[x[0]][1] + "»");
});
[["leggermente", /ligeramente/], ["attualmente", /actualmente/], ["facilmente", /fácilmente/]].forEach(function (x) {
  if (I[x[0]]) ok(x[1].test(I[x[0]][1]), "it " + x[0] + ": dice «" + I[x[0]][1] + "»");
});
T.done();
