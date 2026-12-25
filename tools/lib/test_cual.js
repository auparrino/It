/* «¿Cuál va?» (docs/js/cual.js): la palabra castellana que allá son varias.
 *   node tools/lib/test_cual.js [it|pt|de|el]
 * Cada palabra lleva a una clave con opciones y a un bloque que existe; se
 * encuentra por todas sus palabras; tiene con qué practicarse; y nada se
 * practica antes de leer su lección. */
"use strict";
var pack = require("./pack.js"), solo = process.argv[2], n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 40) console.log("  ✗ " + m); } }
pack.ALL.forEach(function (l) {
  if (solo && pack.ALL.indexOf(solo) >= 0 && l !== solo) return;
  var x = pack(l), C = x.Cual, co = pack.data(l, "course.json"), map = {}, tit = {}, poca = [];
  co.items.forEach(function (i) { map[i.id] = i; });
  x.Claves.install(co); x.Reglas.use(co, map);
  C.attach({ read: function (w) { return w <= 20; } });
  var L = C.list();
  ok(L.length >= 40, l + ": solo " + L.length + " palabras");
  L.forEach(function (y) {
    var id = l + " " + y.id + ": ", b = (co.weeks[y.w - 1].lesson || { blocks: [] }).blocks[y.i];
    ok(b && b.clave === y.c, id + "el bloque " + y.w + "." + y.i + " no tiene su clave");
    ok(!b || !b.leer, id + "su bloque es solo para leer");
    ok(!tit[y.es[0]], id + "«" + y.es[0] + "» titula dos: aclarala entre paréntesis"); tit[y.es[0]] = 1;
    ok(y.es.every(function (e) { return e === e.trim() && e && e.length <= 48; }), id + "palabra vacía o larga");
    y.es.forEach(function (e) { ok(C.search(e.replace(/\s*\([^)]*\)?/g, "")).indexOf(y) >= 0, id + "no se encuentra por «" + e + "»"); });
    var r = C.items(y.id, { unlocked: 52, cards: {} }, map), ids = {};
    if (r.length < 4) poca.push(y.es[0] + " (" + y.w + "." + y.i + "): " + r.length);
    ok(r.length > 0, id + "sin nada para practicar");
    r.forEach(function (i) { ok(!ids[i.id], id + "repite " + i.id); ids[i.id] = 1; });
    if (y.w > 20) ok(!C.items(y.id, { unlocked: 20, cards: {} }, map).length, id + "se practica antes de su semana");
  });
  // the exercise that says its block opens that one («¿Por qué?», porque.js), never a guess
  co.items.forEach(function (i) {
    var t = /^(?:lección )?(\d+)\.(\d+)$/.exec(i.bl || i.topic || "");
    if (t) ok(x.Reglas.ruleOf(i) === "r:" + t[1] + ":" + t[2], l + " " + i.id + ": es de " + t[1] + "." + t[2] + " y abre " + x.Reglas.ruleOf(i));
  });
  // the mixed round: one of each word, only of what was read
  for (var k = 0; k < 8; k++) {
    var m = C.items("mix", { unlocked: 20, cards: {} }, map), v = {};
    ok(m.length === Math.min(10, L.filter(function (y) { return y.w <= 20; }).length) || m.length >= 8, l + ": la mezcla tiene " + m.length);
    m.forEach(function (i) { ok(!v[i.cual], l + ": la mezcla repite " + i.cual); v[i.cual] = 1; ok(L.filter(function (y) { return y.id === i.cual; })[0].w <= 20, l + ": la mezcla pide " + i.cual + ", de más adelante"); });
  }
  var s = { unlocked: 30 }; C.roundDone(s, L[0].id); C.roundDone(s, "mix", [{ cual: L[1].id }, { cual: L[1].id, retry: true }]);
  ok(s.cual[L[0].id] === 1 && s.cual[L[1].id] === 1, l + ": lo practicado se anota una vez");
  ok(!C.search("").length && !C.search("zzzz").length && C.search("q").length === 0, l + ": buscar nada, o cualquier cosa, no trae nada");
  console.log(l + ": " + L.length + " palabras" + (poca.length ? "; con poca práctica: " + poca.join(", ") : ""));
});
console.log("¿Cuál va?   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
