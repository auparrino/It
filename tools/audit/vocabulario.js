/*
 * ¿Hasta dónde llega el vocabulario que enseña el camino?
 *
 *   node tools/audit/vocabulario.js it            cuántas de las más usadas, semana por semana (it, pt)
 *   node tools/audit/vocabulario.js it faltan 60  las más usadas que nadie enseña y no se adivinan
 *
 * «Enseñada»: está en las palabras de la semana (vocab, mas) o en un ejemplo
 * o una tabla de la lección.  «Se adivina»: su traducción (bank.json) es casi
 * igual (animale, polizia).  Las listas de frecuencia son las de
 * data/frequenza.json (mitad escrito, mitad hablado).
 */
"use strict";
var path = require("path"), P = require(path.join(__dirname, "..", "lib", "pack.js"));
var IDIOMA = process.argv[2] || "it";
var x = P(IDIOMA), course = P.data(IDIOMA, "course.json"), bank = P.data(IDIOMA, "bank.json"), fr = P.data(IDIOMA, "frequenza.json");
var FORM = fr.forme, L = fr.lemmi, stop = {}, week = {}, glosa = {};
(x.FREQ_DATA.STOP || []).forEach(function (w) { stop[w] = 1; });
// lo que no es del idioma o es ruido de las listas de subtítulos
var RUIDO = /^(ale|the|dellare|questare|quere|nellare|agliare|quare|sarare|neo|and|you|new|usa|max|don|jack|gay|one|big|tom|man|york|john|sam|san|ing|ted|bob|che|usare|fai|vero|perca|qualcun|tesoro|dollaro)$/;

function put(s, w) {
  (String(s || "").toLowerCase().match(/[a-zà-ÿ]+/g) || []).forEach(function (t) {
    [t, FORM[t]].forEach(function (l) { if (l && !(week[l] <= w)) week[l] = w; });
  });
}
course.weeks.forEach(function (w) {
  (w.vocab || []).concat(w.mas || [], w.leer || []).forEach(function (v) { put(v[0], w.week); });
  ((w.lesson || {}).blocks || []).forEach(function (b) {
    (b.ex || []).forEach(function (e) { put(e[0], w.week); });
    if (b.table) b.table.rows.forEach(function (r) { r.forEach(function (c) { put(c, w.week); }); });
  });
});
bank.nouns.forEach(function (n) { glosa[n[0]] = n[3]; }); bank.verbs.forEach(function (n) { glosa[n[0]] = n[1]; });
bank.adjectives.forEach(function (n) { glosa[n[0]] = n[4]; }); bank.words.forEach(function (n) { glosa[n[0]] = n[1]; });

function raiz(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/zione$|cao$/, "cion").replace(/coes$/, "ciones").replace(/ggio$|gem$/, "je").replace(/(.)ta$/, IDIOMA === "it" ? "$1dad" : "$1ta").replace(/dade$/, "dad").replace(/vel$/, "ble").replace(/lh/g, "ll").replace(/nh/g, "n")
    .replace(/(.)\1/g, "$1").replace(/[eoa]$/, "").replace(/ph/g, "f").replace(/qu|z|ch/g, "c").replace(/v/g, "b");
}
function lejos(a, b) {
  var p = [], i, j, c;
  for (j = 0; j <= b.length; j++) p[j] = j;
  for (i = 1; i <= a.length; i++) { c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
}
function seAdivina(w) {
  return !!glosa[w] && glosa[w].split(/[\/,;(]/).some(function (g) {
    var a = raiz(w), b = raiz(g.trim().replace(/^(el|la|los|las) /, ""));
    return a.length > 2 && lejos(a, b) <= Math.max(1, Math.floor(a.length / 5));
  });
}
var orden = Object.keys(L).filter(function (l) { return !stop[l] && !RUIDO.test(l) && /^[a-zà-ÿ-]{3,}$/.test(l); })
  .sort(function (a, b) { return L[b][0] + L[b][1] - L[a][0] - L[a][1]; });

if (process.argv[3] === "faltan") {
  console.log(orden.slice(0, 5000).filter(function (l) { return !week[l] && !seAdivina(l); }).slice(0, +process.argv[4] || 100).join(" "));
} else {
  console.log("de las más usadas: enseñadas (con las que se adivinan)");
  [13, 26, 39, 52].forEach(function (W) {
    console.log("  semana " + W + ": " + [1000, 2000, 3000, 5000].map(function (n) {
      var t = orden.slice(0, n), e = t.filter(function (l) { return week[l] <= W; }), a = t.filter(function (l) { return week[l] <= W || seAdivina(l); });
      return "las " + n + " → " + Math.round(e.length / n * 100) + " % (" + Math.round(a.length / n * 100) + " %)";
    }).join(" · "));
  });
}
