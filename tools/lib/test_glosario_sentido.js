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
[["leggermente", /ligeramente/], ["attualmente", /actualmente/], ["facilmente", /fácilmente/],
 // por parecido, eran «hambre», «puerta», «perro», «caso», «manteca», «mojar», «cumplir»…
 ["fammi", /haceme/], ["portami", /traeme/], ["canoni", /alquileres/], ["casino", /lío/], ["burrone", /barranco/], ["bagnino", /bañero/], ["compila", /completa/], ["fallo", /hacelo/],
 // el sustantivo, y no solo el verbo del que sale
 ["chiamata", /^llamada/], ["arrivo", /^llegada/], ["uscita", /^salida/], ["incontro", /^encuentro/], ["leggi", /ley/], ["alzare", /^levantar$/], ["sposare", /casarse con/]].forEach(function (x) {
  if (I[x[0]]) ok(x[1].test(I[x[0]][1]), "it " + x[0] + ": dice «" + I[x[0]][1] + "»");
});
// alemán: con mayúscula, el sustantivo; y ninguna forma por su parecido sin la diéresis (drucken no es drücken)
var A = pack.data("de", "toque.json");
[["Preis", /^el precio/], ["Anschluss", /conexión/], ["Musiker", /músico/], ["Kritiker", /crítico/], ["Köche", /cocineros/], ["drucken", /imprimir/],
 ["geschickt", /mandado/], ["gelassen", /dejado/], ["bestanden", /aprobado/], ["Weise", /manera/], ["Seiten", /páginas/], ["Stock", /^el piso/]].forEach(function (x) {
  ok(A[x[0]] && x[1].test(A[x[0]][1]), "de " + x[0] + ": dice «" + (A[x[0]] || [])[1] + "»");
});
["Hast", "Wollen", "Wäre", "preis", "anschluss"].forEach(function (f) { ok(!A[f], "de «" + f + "»: dice «" + (A[f] || [])[1] + "», y ahí es otra cosa"); });
// griego: un verbo no es el sustantivo que se le parece, un día de la semana no es «segundo», y un nombre propio dice cuál
var H = pack.data("el", "toque.json");
[["αυξήσει", /^aumentar/], ["ζήτησες", /^pedir/], ["μειώσουμε", /^reducir/], ["δευτέρα", /lunes/], ["τρίτη", /martes/], ["τετάρτη", /miércoles/], ["περσών", /persas/],
 ["συναντήσει", /encontrarse/], ["δουλεία", /esclavitud/], ["άδειοι", /vacío/], ["στάση", /^la parada/], ["αθήνα", /Atenas/]].forEach(function (x) {
  ok(H[x[0]] && x[1].test(H[x[0]][1]), "el " + x[0] + ": dice «" + (H[x[0]] || [])[1] + "»");
});
Object.keys(H).forEach(function (k) {
  ok(H[k][1] && H[k][1] !== "nombre propio", "el " + k + ": la tarjeta no dice qué es");
  ok(!(/^(η|το|ο) /.test(H[k][0]) && /(ησει|ησουμε|ησουν|ωσει|ωσουμε|ωσουν)$/.test(k.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))), "el " + k + ": es un verbo y dice «" + H[k][1] + "»");
});
T.done();
