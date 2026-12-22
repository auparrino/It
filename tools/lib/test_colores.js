/* Leer con colores (docs/js/colores.js y LANG.rules.color de cada idioma):
   - alemán y griego: el género del sustantivo, en cualquier caso, y por qué
     está en ese caso; italiano y portugués: los dos pasados;
   - lo que no es seguro no se pinta: un pronombre, un futuro, un nombre
     propio, un pasado anterior;
   - en las lecturas del curso, las marcas no se pisan y son texto exacto.
     node tools/lib/test_colores.js */
"use strict";
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok, eq = T.eq;
var P = {};
["it", "pt", "de", "el"].forEach(function (c) {
  var x = P[c] = pack(c);
  if (x.LANG.rules.gender) x.LANG.rules.gender.learn(pack.data(c, "course.json"));
  if (c === "it" || c === "pt") { x.Freq.load(pack.data(c, "frequenza.json")); if (x.Banca.load) x.Banca.load(pack.data(c, "bank.json")); }
});
var ver = function (c, t) { return P[c].LANG.rules.color.marcas(t).map(function (m) { return m.c + ":" + t.slice(m.at, m.at + m.len); }); };
var why = function (c, t, i) { return (P[c].LANG.rules.color.marcas(t)[i || 0] || {}).why || ""; };

eq(ver("de", "Der Mann steht am Fenster. Er sieht die Straße und den Baum."), ["m:Der Mann", "n:am Fenster", "f:die Straße", "m:den Baum"], "de: artículo, contracción y sustantivo");
eq(ver("de", "In der Küche wartet die Frau mit dem Kind."), ["f:der Küche", "f:die Frau", "n:dem Kind"], "de: el color es el del sustantivo, no el del artículo");
ok(/dativo, porque va después de «mit»/.test(why("de", "Sie kommt mit dem Kind.")), "de: la preposición que manda el caso");
ok(/acusativo: lo que recibe/.test(why("de", "Er sieht den Baum.")), "de: el acusativo sin preposición");
ok(/im = in \+ dem/.test(why("de", "Er ist im Garten.")), "de: la contracción, abierta");
eq(ver("el", "Ο άντρας βλέπει τον δρόμο και τη θάλασσα."), ["m:Ο άντρας", "m:τον δρόμο", "f:τη θάλασσα"], "el: el género en griego");
eq(ver("el", "Τον βλέπω. Το γράφει. Την είδα χθες."), [], "el: un pronombre no se pinta");
eq(ver("el", "Μένω στην Αθήνα με τον Νίκο."), ["f:στην Αθήνα", "m:τον Νίκο"], "el: los nombres propios, por su artículo");
ok(/σε \+ την/.test(why("el", "Μένω στην Αθήνα.")) && /genitivo/.test(why("el", "Είναι το σπίτι της μητέρας.", 1)), "el: por qué va en ese caso");
eq(ver("it", "Era notte e pioveva quando qualcuno ha bussato."), ["dur:Era", "dur:pioveva", "ter:ha bussato"], "it: los dos pasados");
eq(ver("it", "Marta è andata al mare e non ha mai visto Roma."), ["ter:è andata", "ter:ha mai visto"], "it: con essere, y con una palabra en el medio");
eq(ver("it", "Vedrai che gli operai arriveranno. Vorrei un caffè. Aveva mangiato."), [], "it: ni un futuro, ni un condicional, ni un pasado anterior");
eq(ver("pt", "Era noite e chovia. Alguém bateu na porta e Ana abriu."), ["dur:Era", "dur:chovia", "ter:bateu", "ter:abriu"], "pt: los dos pasados");
eq(ver("pt", "A tia Maria trabalha de dia. Ela já tinha saído."), [], "pt: ni un sustantivo ni un pasado anterior");
ok(!P.it.Colores.hay({ unlocked: 14 }) && P.it.Colores.hay({ unlocked: 15 }), "it: los pasados, desde la semana que los contrasta");
ok(P.de.Colores.prendido({ unlocked: 1 }) && !P.de.Colores.prendido({ unlocked: 1, color: false }), "se apaga y se prende");

Object.keys(P).forEach(function (c) {
  var x = P[c], bad = 0, n = 0;
  x.Letture.EPISODI.concat(x.Puntate.eps()).forEach(function (e) {
    String(e.text).split(/\n+/).forEach(function (t) {
      var end = 0;
      x.LANG.rules.color.marcas(t).forEach(function (m) { n++; if (m.at < end || !m.len || t.slice(m.at, m.at + m.len) !== m.w || /^\s|\s$/.test(m.w)) bad++; end = m.at + m.len; });
    });
  });
  ok(n > 500 && !bad, c + ": " + n + " marcas en las lecturas, ninguna pisada ni corrida (" + bad + ")");
});
T.done();
