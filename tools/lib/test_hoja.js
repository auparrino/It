/* La hoja de corrección (hoja.js): la frase que se muestra contesta el error.
 *   node tools/lib/test_hoja.js [it|pt|de|el]
 * Sobre las notas de todo el curso: nunca sale un rótulo solo, y si una frase de
 * la nota nombra lo que el alumno puso (o lo que iba), es la que se ve. */
"use strict";
var pack = require("./pack.js"), solo = process.argv.filter(function (a) { return /^(it|pt|de|el)$/.test(a); })[0], n = 0, mal = 0, vistas = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 30) console.log("  ✗ " + m); } }
function pelada(s) { return String(s).replace(/\*\*/g, "").replace(/\*/g, ""); }
function rotulo(s) { var m = /^\*\*([^*]+)\*\*/.exec(s); return m ? m[1].length : 0; }
pack.ALL.forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), H = x.Hoja, co = pack.data(l, "course.json"), rom = l === "it" || l === "pt";
  if (rom) x.Banca.load(pack.data(l, "bank.json"));
  x.Drills.itemsById(co); x.Rivales.learn(co);
  var its = co.items.slice(); if (x.Verbos) (x.VERBOS_DATA || { verbos: [] }).verbos.forEach(function (v) { its = its.concat(x.Verbos.items(v.v, 52) || []); });
  its.forEach(function (it, k) {
    if (!it.note || k % 2 && it.src !== "verbos") return;
    var t = pelada(it.note), rot = rotulo(it.note), casos = [];
    if (it.options) it.options.forEach(function (o) { if (o !== it.answer) casos.push(H.compara(o, it.answer)); });
    else { var h = it.type === "translate" ? x.Rivales.hueco(it, { week: 40, rnd: function () { return 0.5; } }) : null; if (h) h.options.forEach(function (o) { if (o !== h.answer) casos.push(H.compara(o, h.answer)); }); }
    casos.forEach(function (c) {
      var f = H.elige(t, c.mal, c.bien, rot), s = t.slice(f.de, f.a); vistas++;
      ok(s.trim().length > 0, it.id + ": nada");
      ok(!rot || f.de > 0 || s.trim().length > rot + 2 || t.trim().length <= rot + 2, it.id + ": solo el rótulo «" + s + "»");
      var fr = H.frases(t).map(function (p) { return t.slice(p[0], p[1]); });
      if (fr.some(function (p) { return H.nombra(p, c.mal); })) ok(H.nombra(s, c.mal), it.id + ": hay una frase que habla de «" + c.mal.join(" ") + "» y muestra «" + s + "»");
      else if (fr.some(function (p) { return H.nombra(p, c.bien); })) ok(H.nombra(s, c.bien), it.id + ": hay una frase que habla de «" + c.bien.join(" ") + "» y muestra «" + s + "»");
    });
  });
});
// los casos de los informes
var el = pack("el"), H = el.Hoja, c;
c = H.elige("«Menos» no cambia en castellano; λιγότερος concuerda: τα λεφτά es neutro plural, λιγότερα λεφτά. Y «que vos» es από σένα.", ["με"], ["από"], 0);
ok(c.nivel === 2 && c.de > 40, "el23-017: muestra la de από");
c = H.elige("Aoristo (pasado terminado). Lleva λ, no σ: έβαλες.", ["βάζεις"], ["έβαλες"], 27);
ok(c.de === 0 && c.a > 40, "el rótulo va con su frase");
c = H.compara("Το αυτοκίνητο από τον Κώστα είναι μαύρο.", "Το αυτοκίνητο του Κώστα είναι μαύρο.");
ok(c.mal.join(" ") === "από τον" && c.bien.join(" ") === "του", "compara: " + c.mal + " / " + c.bien);
ok(H.frases("El 15. Juli va con am. Otra cosa (así. Eso) sigue. Fin.").length === 3, "frases: ni la fecha ni el paréntesis cortan");
console.log("la hoja de corrección   correcciones: " + vistas + "   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
