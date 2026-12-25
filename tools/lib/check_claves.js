/* Las claves (docs/js/claves.js, docs/lang/<código>/claves_data.js): la pregunta que decide,
 * sus dibujos y con qué recordarla.
 *   node tools/lib/check_claves.js [it|pt|de|el] [--ver]
 * Todo duelo tiene la suya, con sus dos lados en orden; los dibujos existen y no se repiten
 * adentro de una; el bloque citado existe y es el que dice; los textos son cortos y sin
 * nombres de gramática en la pregunta; cada semana del curso tiene alguna. */
"use strict";
var LITERAL = "a-varios|acostado|alegria|bajar|beber|bien-hecho|bus|caro|combinar|como-lo-hace|con-permiso|conocer|da-pena|de-usted|de-vos|decir|donde-queda|empujar|en-pedazos|encontrar|entonces|entrar|escrito|exacto|femenino|hablado|ida-y-vuelta|igual-que|ir|la-gente|lo-confirma|m-o-f|mas-que|masculino|mucho|neutro|no-anda|no-hace-falta|nosotros|p-al-lado|p-en|p-lejos|p-pegado|p-sobre|parado|poder|ponerlo|porque|prohibido|queda-lindo|querer|saber|salir|se-queda|subir|talle|tener que|tirar|un-pais|una-ciudad|una-orden|una-pregunta|venir|ver|ya-esta-ahi".split("|");
var pack = require("./pack.js"), solo = process.argv[2], ver = process.argv.indexOf("--ver") > 0, n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 40 || ver) console.log("  ✗ " + m); } }
var JERGA = /\b(acusativo|dativo|genitivo|nominativo|subjuntivo|indicativo|congiuntivo|condizionale|imperfetto|imperfecto|aoristo|participio|gerundio|infinitivo|pronombre|preposici[oó]n|adverbio|adjetivo|sustantivo|transitivo|subordinada|objeto directo|sujeto)\b/i;
pack.ALL.forEach(function (l) {
  if (solo && pack.ALL.indexOf(solo) >= 0 && l !== solo) return;
  var x = pack(l), C = x.Claves, V = x.Vinetas, co = pack.data(l, "course.json"), ids = {}, bl = {}, sem = {};
  C.DATA.forEach(function (c) {
    var id = l + " " + c.id + ": ";
    ok(/^[a-z][a-z0-9-]*$/.test(c.id) && !ids[c.id], id + "id repetido o mal puesto"); ids[c.id] = 1;
    ok(c.pide || c.clave, id + "vacía");
    ok(!c.g || c.pide && c.pide.length <= 78 && /^¿.*\?$/.test(c.pide) && !JERGA.test(c.pide), id + "la pregunta: " + c.pide);
    ok(!c.clave || c.clave.length >= 20 && c.clave.length <= 230, id + "la clave tiene " + (c.clave || "").length + " letras");
    ok(!c.clave || (c.clave.split("*").length - 1) % 2 === 0, id + "un asterisco suelto");
    ok(!c.letra || V.letra(c.letra), id + "la letra dibujada «" + c.letra + "» no existe");
    if (c.g) {
      ok(c.g.length >= 2 && c.g.length <= 4, id + c.g.length + " opciones");
      ok(new Set(c.g.map(function (g) { return g[2]; })).size === c.g.length && new Set(c.g.map(function (g) { return g[1]; })).size === c.g.length, id + "dos opciones con el mismo dibujo o el mismo sentido");
      // «no entiendo algunos, tipo sigue una cosa»: what is a scheme and not a thing goes as an example («=a pesar de **la lluvia**»)
      // A drawing only if it shows the thing itself; anything else, an example.  A new one enters this list after looking at it on a phone.
      c.g.forEach(function (g) { ok(g[2].charAt(0) === "=" || LITERAL.indexOf(g[2]) >= 0, id + "«" + g[2] + "» no se reconoce solo: poné un ejemplo, «=… **…**»"); ok(g[2].charAt(0) !== "=" || /^=[^*]*\*\*[^*]+\*\*/.test(g[2]) && g[2].length <= 52, id + "el ejemplo: " + g[2]); });
      c.g.forEach(function (g) { ok(g.length === 3 && V.verbo(g[2]), id + "no existe el dibujo «" + g[2] + "»"); ok(g[0].length <= 34 && g[1].length <= 40, id + "largo: " + g[0] + " / " + g[1]); });
    }
    Object.keys(c.b || {}).forEach(function (k) {
      var p = k.split("."), w = co.weeks[+p[0] - 1], b = w && w.lesson && w.lesson.blocks[+p[1]];
      ok(b && String(b.h || "").replace(/\*/g, "").indexOf(c.b[k]) === 0 && c.b[k].length >= 3, id + "el bloque " + k + " no es «" + c.b[k] + "»" + (b ? ", es «" + b.h + "»" : ""));
      ok(!bl[k], id + "el bloque " + k + " ya tiene otra"); bl[k] = 1; sem[p[0]] = 1;
      ok(+p[0] >= c.week, id + "el bloque " + k + " es de antes de su semana " + c.week);
    });
    (c.d || []).forEach(function (d) { var D = x.Duelli.byId(d); ok(D && c.g && c.g.length === 2, id + "duelo " + d + ": no existe, o no son dos opciones"); if (D) ok(D.week >= c.week, id + "el duelo " + d + " es de la semana " + D.week); });
    ok(Object.keys(c.b || {}).length || (c.d || []).length, id + "no está en ningún lado");
  });
  x.DUELLI_DATA.DUELLI.forEach(function (d) {
    var c = C.porDuelo(d.id); ok(c, l + ": el duelo " + d.id + " no tiene clave"); if (!c || !c.g) return;
    // each side in its order: the form of the side is one of the forms named
    var k0 = d.items.filter(function (i) { return !i.k; })[0], k1 = d.items.filter(function (i) { return i.k; })[0];
    ok(k0 && k1, l + ": el duelo " + d.id + " tiene un lado solo");
    var arma = d.items.filter(function (i) { var h = C.pares(x.Duelli.item(d, d.items.indexOf(i)), i.b); return /class="no"/.test(h) && /class="si"/.test(h); }).length;
    ok(arma >= d.items.length / 2, l + ": el duelo " + d.id + " arma su par en " + arma + " de " + d.items.length);
  });
  var faltan = co.weeks.filter(function (w) { return !w.boss && w.lesson && w.lesson.blocks.length && !sem[w.week]; }).map(function (w) { return w.week; });
  ok(!faltan.length, l + ": semanas sin ninguna clave: " + faltan.join(", "));
  if (ver) console.log(l + ": " + C.DATA.length + " claves, " + Object.keys(bl).length + " bloques de " + co.weeks.reduce(function (s, w) { return s + ((w.lesson || {}).blocks || []).length; }, 0));
});
console.log("las claves   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
