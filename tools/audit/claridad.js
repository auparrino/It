/* ¿La teoría se entiende leyéndola?  Mide cada bloque de lección por lo que la
 * vuelve un telegrama: oraciones sin verbo, listas pegadas con punto y coma,
 * palabras de gramática que el alumno no tiene por qué saber.
 *
 *   node tools/audit/claridad.js [idioma] [semana]    puntos por bloque (más = peor)
 */
"use strict";
var P = require("../lib/pack.js"), L = process.argv[2], W = +process.argv[3] || 0;
var JERGA = /(^|[^\p{L}])(átonos?|tónic[oa]s?|elisión|truncamiento|proclisis|enclisis|ênclise|próclise|mesóclise|clíticos?|antecedente|invariables?|llanas?|esdrújul[oa]s?|agudas?|desinencias?|declina\p{L}*|genitivo|dativo|acusativo|nominativo|partitiv[oa]s?|determinante|subordinad[oa]s?|cláusula|copulativ\p{L}*|perifrás\p{L}*|pronominal\p{L}*|intransitiv\p{L}*|transitiv\p{L}*|apócope|apocopa\p{L}*|concesiv\p{L}*|correlación|perfectiv\p{L}*|imperfectiv\p{L}*|deponent\p{L}*|antepuest\p{L}*|pospuest\p{L}*|sustantivad\p{L}*|atributiv\p{L}*|predicativ\p{L}*|fricativ\p{L}*|sonora|sorda)(?=$|[^\p{L}])/giu;
var VERBO = /(^|[^\p{L}])(es|son|está|están|va|van|lleva|llevan|se|hay|hace|hacen|tiene|tienen|dice|dicen|decimos|usa|usan|usás|pide|piden|cambia|cambian|significa|quiere|sirve|sirven|termina|terminan|suena|suenan|puede|pueden|podés|queda|quedan|pone|ponen|ponés|existe|existen|fijate|mirá|probá|pensá|aprendé|sabés|vas|ves|necesita|cuenta|cuentan|falta|sale|salen|viene|vienen|agrega|pierde|pierden|\p{L}{3,}(?:amos|emos|imos|ás|és|ís|aste|iste|ará|erá|irá|aba|aban|ía|ían))(?=$|[^\p{L}])/iu;
function frases(t) { return String(t || "").replace(/\*\*/g, "").split(/(?<=[.!?;])\s+(?=[\p{Lu}«*¿\p{Ll}])/u).filter(function (s) { return s.replace(/\*[^*]*\*/g, "").replace(/[^\p{L}]/gu, "").length > 6; }); }
function mide(b) {
  var t = [b.r].concat(b.p || [], b.warn || [], b.tip || []).filter(Boolean).join(" "), f = frases(t), p = 0;
  var sin = f.filter(function (s) { return !VERBO.test(s.replace(/\*[^*]*\*/g, " ")); }).length;
  var j = (t.match(JERGA) || []).length, pc = (t.match(/;/g) || []).length, par = (t.match(/\([^)]*\)/g) || []).length;
  p = sin * 2 + j * 2 + pc + Math.max(0, par - 3);
  return { p: p, sin: sin, j: j, pc: pc, n: t.split(/\s+/).length };
}
module.exports = { mide: mide };
if (require.main === module) (L ? [L] : P.ALL).forEach(function (l) {
  var c = P.data(l, "course.json"), tot = { p: 0, sin: 0, j: 0, pc: 0, n: 0 }, k = 0, peor = [], sem = {};
  c.weeks.forEach(function (w) { ((w.lesson || {}).blocks || []).forEach(function (b, i) {
    var m = mide(b); k++; Object.keys(tot).forEach(function (z) { tot[z] += m[z]; }); peor.push([m.p, w.week + "." + i + " " + b.h]);
    var T = Math.floor((w.week - 1) / 13); sem[T] = sem[T] || [0, 0]; sem[T][0] += m.p; sem[T][1]++;
    if (W && w.week === W) console.log(m.p, w.week + "." + i, b.h, JSON.stringify(m));
  }); });
  console.log(l + ": " + k + " bloques · " + (tot.p / k).toFixed(1) + " puntos por bloque · sin verbo " + (tot.sin / k).toFixed(2) + " · jerga " + (tot.j / k).toFixed(2) + " · punto y coma " + (tot.pc / k).toFixed(2) + " · " + Math.round(tot.n / k) + " palabras · por etapa " + Object.keys(sem).map(function (s) { return (sem[s][0] / sem[s][1]).toFixed(1); }).join(" / ") + " · con 6 o más: " + peor.filter(function (x) { return x[0] >= 6; }).length);
});
