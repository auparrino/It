/* ¿Corrige bien?  Le da al juez de la app (docs/js/juez.js) respuestas de las
 * que ya se sabe qué valen, para cada ejercicio de escribir del curso, y cuenta
 * qué dice:
 *   node tools/audit/corrige.js [it|pt|de|el] [--todo] [--ver=<clase>] [--max=N]
 * Tienen que valer: la respuesta tal cual, sin punto, con otra mayúscula, con el
 *   apóstrofo del teléfono, con espacios de más, con ¿ o ¡, sin una coma.
 * Tienen que ser «casi», nunca «mal»: sin tildes, con una letra vecina.
 * Tienen que estar mal: sin una palabra, con otra palabra del curso que se le
 *   parece (parlo → parla), que es donde un «casi» regala un error de gramática.
 * --ver=clase lista los casos de esa clase que no dieron lo esperado, con lo que
 * la app le dice al alumno. */
"use strict";
var pack = require("../lib/pack.js"), arg = process.argv.slice(2);
var solo = arg.filter(function (a) { return /^(it|pt|de|el)$/.test(a); })[0], ver = (arg.join(" ").match(/--ver=(\S+)/) || [])[1], max = +((arg.join(" ").match(/--max=(\d+)/) || [])[1] || 40), todo = arg.indexOf("--todo") >= 0;
var ESCRIBE = /^(translate|typed|cloze|conjugate|plural|numbers|qa|garden|combina|dictation)$/;
var ESPERA = { exacta: "giusto", "sin punto": "giusto", mayúscula: "giusto", minúsculas: "giusto", apóstrofo: "giusto", espacios: "giusto", signos: "giusto", coma: "giusto", tilde: "quasi", dedo: "quasi", falta: "sbagliato", parecida: "sbagliato", letra: "sbagliato" };
var salida = {};
pack.ALL.forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), E = x.Engine, J = x.Juez, co = pack.data(l, "course.json"), N = E.normalise, R = {}, casos = [];
  J.dic = pack.data(l, l === "it" || l === "pt" ? "glossario.json" : "toque.json");
  if (x.Banca && x.Banca.load && (l === "it" || l === "pt")) x.Banca.load(pack.data(l, "bank.json")); if (x.Freq && (l === "it" || l === "pt")) x.Freq.load(pack.data(l, "frequenza.json"));
  x.Drills.itemsById(co); if (x.Rivales && x.Rivales.learn) x.Rivales.learn(co);
  // the words of the course, by length, to find the ones that look alike
  var lex = {}, porLargo = {};
  co.items.forEach(function (it) { (it.accept || [it.answer]).slice(0, 2).forEach(function (a) { String(a).split(/[\s|]+/).forEach(function (w) { w = N(w); if (w && /^\p{L}+$/u.test(w)) lex[w] = 1; }); }); });
  Object.keys(lex).forEach(function (w) { (porLargo[w.length] = porLargo[w.length] || []).push(w); });
  function vecina(w, k) {
    var n = N(w), c = []; if (n.length < 3) return "";
    [n.length, n.length - 1, n.length + 1].forEach(function (g) { (porLargo[g] || []).forEach(function (v) { if (v !== n && v[0] === n[0] && E.editDistance(v, n) === 1 && E.deaccent(v) !== E.deaccent(n)) c.push(v); }); });
    return c.length ? c[k % c.length] : "";
  }
  function prueba(clase, it, g) {
    if (!g || !g.trim()) return;
    var r = J.juzga(it, g, { semana: it.wk || it.w || 60 }), c = R[clase] = R[clase] || { giusto: 0, quasi: 0, sbagliato: 0 }, e = ESPERA[clase];
    c[r.verdict]++;
    var bien = r.verdict === e || (clase === "minúsculas" && l === "de" && r.verdict === "quasi");
    if (!bien) casos.push([clase, it, g, r]);
  }
  co.items.forEach(function (it, k) {
    if (!ESCRIBE.test(it.type) || it.options || /\|/.test(it.answer) || (it.dir === "it-es")) return;
    var acc = it.accept && it.accept.length ? it.accept : [it.answer], a = String(it.answer), p = a.split(/\s+/), i;
    acc.forEach(function (q) { prueba("exacta", it, String(q)); });
    if (!todo && k % 3) return;
    if (/[.!?;]$/.test(a)) prueba("sin punto", it, a.replace(/[.!?;…]+$/, ""));
    prueba("mayúscula", it, a.charAt(0).toUpperCase() + a.slice(1));
    prueba("minúsculas", it, a.toLowerCase());
    if (/['’]/.test(a)) { prueba("apóstrofo", it, a.replace(/['’]/g, "’")); prueba("apóstrofo", it, a.replace(/['’]/g, "'")); prueba("apóstrofo", it, a.replace(/['’](?=\p{L})/gu, "' ")); }
    prueba("espacios", it, " " + a.replace(/ /g, "  ") + " ");
    if (/\?$/.test(a)) prueba("signos", it, "¿" + a); if (/!$/.test(a)) prueba("signos", it, "¡" + a);
    if (/, /.test(a) && p.length > 3) prueba("coma", it, a.replace(/, /g, " "));
    if (E.deaccent(a) !== a && l !== "de") prueba("tilde", it, a.normalize("NFD").replace(/[\u0300\u0301\u0302\u0303]/g, "").normalize("NFC"));
    // a doubled letter in the longest word
    var lar = p.slice().sort(function (b, c) { return c.length - b.length; })[0], m = Math.floor(lar.length / 2);
    if (lar.length > 6 && /^\p{L}+$/u.test(lar) && lar[m] !== lar[m - 1] && lar[m] !== lar[m + 1]) prueba("dedo", it, a.replace(lar, lar.slice(0, m) + lar[m] + lar.slice(m)));
    if (p.length >= 3) { i = k % p.length; prueba("falta", it, p.filter(function (_, j) { return j !== i; }).join(" ")); }
    for (i = 0; i < p.length; i++) { var w = p[(k + i) % p.length], lim = w.replace(/[^\p{L}]/gu, ""), v = vecina(lim, k); if (v) { prueba("parecida", it, a.replace(lim, /^\p{Lu}/u.test(lim) ? v.charAt(0).toUpperCase() + v.slice(1) : v)); break; } }
    // the last letter of a word, changed
    var b = p[k % p.length].replace(/[^\p{L}]/gu, ""), u = b.slice(-1); if (b.length > 3 && /[aeio]/.test(u)) prueba("letra", it, a.replace(b, b.slice(0, -1) + { a: "o", e: "a", i: "e", o: "i" }[u]));
  });
  // the same answers, minus the ones another item accepts: a neighbour can be right too
  console.log("\n" + l + "        espera        bien   casi   mal");
  Object.keys(ESPERA).forEach(function (c) { var r = R[c]; if (!r) return; var t = r.giusto + r.quasi + r.sbagliato, ok = r[ESPERA[c]]; console.log("  " + (c + "             ").slice(0, 13) + (ESPERA[c] + "       ").slice(0, 11) + String(r.giusto).padStart(6) + String(r.quasi).padStart(7) + String(r.sbagliato).padStart(6) + "   " + (100 * ok / t).toFixed(1) + " %"); });
  salida[l] = R;
  if (ver) casos.filter(function (c) { return c[0] === ver; }).slice(0, max).forEach(function (c) { console.log("  " + c[1].id + " [" + c[1].type + "] «" + c[1].stem + "» = «" + c[1].answer + "»\n      «" + c[2] + "» → " + c[3].verdict + (c[3].d && c[3].d.cat ? " (" + c[3].d.cat + ")" : "") + " · " + J.mensaje(c[1], c[2], c[3]).slice(0, 260)); });
});
