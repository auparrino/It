/*
 * La lupa: todo lo que la app dice de una regla, junto, para compararlo.
 *
 *   node tools/audit/reglas.js de "laut|zufolge"     quién habla de esas formas (expresión regular)
 *   node tools/audit/reglas.js de --bloques [n]      los bloques de las lecciones (de la semana n)
 *   node tools/audit/reglas.js de --bloque 41 5      un bloque entero, lo que apunta a él y sus ejercicios
 *   node tools/audit/reglas.js de --rechazos         el mismo castellano en dos lugares: lo que uno da por bueno y el otro rechaza
 *   node tools/audit/reglas.js de --choques          una oración que un lugar da por buena y otro por mala
 *   node tools/audit/reglas.js de --parecidos        lo mismo, por pedacitos (tres palabras): hay que leerlos, casi todos cambian por el contexto
 *
 * Las afirmaciones las junta tools/lib/dichos.js; los controles que corren
 * siempre están en tools/lib/test_coherencia.js.
 */
"use strict";
var pack = require("../lib/pack.js"), D = require("../lib/dichos.js"), C = require("../lib/coherencia.js");
var code = process.argv[2], q = process.argv[3], a = process.argv.slice(4);
if (pack.ALL.indexOf(code) < 0 || !q) { console.log(String(require("fs").readFileSync(__filename, "utf8")).split("*/")[0].slice(3)); process.exit(1); }
var corta = function (s, n) { s = String(s || "").replace(/\s+/g, " "); return s.length > n ? s.slice(0, n - 1) + "…" : s; };

if (q === "--choques") C.choques(code).forEach(function (r) { console.log("«" + r.t + "»\n   mal  en " + r.src + " " + r.id + " (s" + r.w + ") → " + r.bien + " [" + corta(r.es, 100) + "] " + corta(r.why, 160) + "\n   bien en " + r.en.slice(0, 3).map(function (x) { return x.src + " " + x.id + " (s" + x.w + ")" + (x.es ? " [" + corta(x.es, 80) + "]" : ""); }).join(" · ")); });
else if (q === "--rechazos") C.rechazos(code).forEach(function (r) { console.log(r.it.id + " (s" + r.it.wk + ") «" + r.it.stem + "» " + corta(r.it.prompt, 90) + "\n   acepta: " + (r.it.accept || [r.it.answer]).slice(0, 6).join(" | ") + "\n   rechaza: «" + r.t + "», que es de " + r.src + " " + r.id + " (s" + r.w + ") [" + r.es + "]"); });
else if (q === "--parecidos") C.parecidos(code).forEach(function (o) {
  console.log("«" + o.k + "»");
  o.mal.slice(0, 3).forEach(function (r) { console.log("   mal  " + r.src + " " + r.id + " s" + r.w + ": " + r.t + " → " + r.bien + " [" + corta((r.es || "").trim(), 90) + "] " + corta(r.why, 170)); });
  o.bien.slice(0, 3).forEach(function (r) { console.log("   bien " + r.src + " " + r.id + " s" + r.w + ": " + r.t + (r.es ? " [" + corta(r.es, 80) + "]" : "")); });
});
else if (q === "--bloques" || q === "--bloque") {
  var co = pack.data(code, "course.json"), x = pack(code), n = +a[0] || 0, k = a[1];
  var it = {}; co.items.forEach(function (i) { it[i.id] = i; });
  x.Reglas.use(co, it);
  var AP = x.Apoyo ? x.Apoyo.porBloque(co) : {};
  co.weeks.forEach(function (w) {
    if (n && w.week !== n) return;
    ((w.lesson || {}).blocks || []).forEach(function (b, i) {
      if (k != null && i !== +k) return;
      var ap = AP[w.week + ":" + i] || [];
      if (q === "--bloques") return console.log("s" + w.week + " b" + i + " «" + D.strip(b.h) + "»" + (ap.length ? "   ← " + ap.join(", ") : ""));
      console.log("## s" + w.week + " b" + i + " «" + D.strip(b.h) + "»");
      ["r", "p", "table", "ex", "warn", "tip", "more", "q", "qq"].forEach(function (f) { if (b[f]) console.log(f + ": " + (typeof b[f] === "string" ? b[f] : JSON.stringify(b[f]))); });
      if (ap.length) console.log("lo que apunta acá: " + ap.join(", "));
      var r = "r:" + w.week + ":" + i, l = w.items.filter(function (id) { return it[id] && x.Reglas.ruleOf(it[id]) === r; });
      console.log("ejercicios de esta regla: " + l.length);
      l.forEach(function (id) { var t = it[id]; console.log("  " + id + " " + t.type + " · " + corta(t.prompt, 70) + " · " + corta(t.stem, 110) + " → " + [t.answer].concat((t.accept || []).filter(function (z) { return z !== t.answer; }).slice(0, 3)).join(" | ") + (t.options ? " [" + t.options.join(" / ") + "]" : "") + " · " + corta(t.note, 200)); });
    });
  });
} else {
  var rx = new RegExp(q, "iu"), vistos = {}, n0 = 0, max = +a[0] || 400;
  D(code).filter(function (r) { return rx.test(r.k === "dice" ? r.t : r.t + " " + (r.bien || "")); })
    .sort(function (m, n) { return m.w - n.w || (m.k > n.k ? -1 : m.k < n.k ? 1 : 0); })
    .forEach(function (r) {
      var key = r.k + r.t; if (vistos[key]) return; vistos[key] = 1; n0++;
      if (n0 > max) return;
      console.log("s" + r.w + " " + (r.k === "dice" ? "DICE" : r.k === "mal" ? "MAL " : "bien") + " " + r.src + " " + r.id + ": " + corta(r.t, 420) + (r.bien ? " → " + r.bien : "") + (r.es ? "  [" + corta(r.es, 90) + "]" : "") + (r.k === "mal" && r.why ? "  (" + corta(r.why, 140) + ")" : ""));
    });
  if (n0 > max) console.log("… y " + (n0 - max) + " más: afiná la búsqueda o pasá otro tope (tercer argumento)");
}
