/*
 * Las contradicciones que se pueden encontrar solas, sobre lo que junta
 * dichos.js:
 *
 *   choques(code)     una oración que un lugar da por mala y otro por buena
 *   rechazos(code)    el mismo castellano en dos lugares, y un ejercicio de
 *                     traducir que no acepta lo que el otro da por bueno
 *   parecidos(code)   como choques, con la palabra que cambia y sus vecinas:
 *                     da muchos casos que dependen del contexto; se leen
 */
"use strict";
var pack = require("./pack.js"), D = require("./dichos.js");
var cache = {};
function todos(code) { return cache[code] || (cache[code] = D(code)); }
function norm(s) { return D.limpia(s).toLowerCase().replace(/[«»"“”„]/g, "").replace(/[.!?;,:…]+$/, "").replace(/\s+/g, " ").trim(); }
// the Spanish: without what is in parentheses, marks or capitals
function es(s) { return D.strip(s).toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[«»"“”¿¡.!?;,:…–—-]/g, " ").replace(/\s+/g, " ").trim(); }

function choques(code) {
  var l = todos(code), good = {}, seen = {}, out = [];
  l.forEach(function (r) { if (r.k === "bien") { var k = norm(r.t); (good[k] = good[k] || []).push(r); } });
  l.forEach(function (r) {
    if (r.k !== "mal") return;
    var k = norm(r.t); if (k.split(" ").length < 3 || !good[k] || seen[k + "|" + r.id]) return;
    var g = good[k].filter(function (x) { return x.id !== r.id; }); if (!g.length) return;
    seen[k + "|" + r.id] = 1; out.push(Object.assign({ en: g }, r));
  });
  return out;
}

function rechazos(code) {
  var x = pack(code), course = pack.data(code, "course.json"), by = {}, out = [];
  todos(code).forEach(function (r) { if (r.k !== "bien" || !r.es || /→/.test(r.t)) return; var k = es(r.es); if (k.split(" ").length > 1) (by[k] = by[k] || []).push(r); });
  course.items.forEach(function (it) {
    if (it.type !== "translate" || it.dir === "it-es") return;
    var vistos = {};
    (by[es(it.stem)] || []).forEach(function (r) {
      String(r.t).split(/\s+\/\s+/).forEach(function (t) {          // «Esqueci a senha. / Esqueci-me da senha.»: two
        if (r.id === it.id || vistos[t]) return; vistos[t] = 1;
        if (x.Engine.grade(t, it) !== x.Engine.VERDICT.RIGHT) out.push(Object.assign({}, r, { it: it, t: t }));
      });
    });
  });
  return out;
}

function toks(s) { return ("^ " + D.limpia(s).toLowerCase().replace(/[«»"“”„()]/g, "").replace(/([.!?;,:…])/g, " $1 ").trim() + " $").split(/\s+/); }
function parecidos(code) {
  var l = todos(code), idx = {}, out = {};
  l.forEach(function (r, i) {
    if (r.k !== "bien") return;
    var t = toks(r.t);
    for (var a = 0; a < t.length; a++) for (var n = 3; n <= 4 && a + n <= t.length; n++) { var g = t.slice(a, a + n).join(" "), L = idx[g] = idx[g] || []; if (L.length < 40 && L[L.length - 1] !== i) L.push(i); }
  });
  l.forEach(function (r) {
    if (r.k !== "mal") return;
    var m = toks(r.t), b = toks(r.bien), p = 0, q = 0; if (m.length < 4) return;
    while (p < m.length && p < b.length && m[p] === b[p]) p++;
    while (q < m.length - p && q < b.length - p && m[m.length - 1 - q] === b[b.length - 1 - q]) q++;
    var w = m.slice(p, m.length - q); if (w.length > 3 || p > m.length - 2 || b.length - q - p > 4) return;
    var g = [m[p - 1]].concat(w, [m[m.length - q]]).filter(Boolean); if (g.length > 4 || g.length < 3) return;
    var hit = (idx[g.join(" ")] || []).map(function (i) { return l[i]; }).filter(function (x) { return x.id !== r.id; });
    if (hit.length) (out[g.join(" ")] = out[g.join(" ")] || { k: g.join(" "), mal: [], bien: hit }).mal.push(r);
  });
  return Object.keys(out).sort().map(function (k) { return out[k]; });
}
module.exports = { choques: choques, rechazos: rechazos, parecidos: parecidos, todos: todos };
