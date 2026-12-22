/* El camino (docs/js/camino.js) y sus paisajes (docs/lang/<código>/escena.js):
   - cada misión cae en un paso y en uno solo, y no se pierde ninguna;
   - el paso que toca es el primero con algo obligatorio sin hacer;
   - un paso opcional no frena, y un tipo de misión nuevo va a «practica»;
   - la curva pasa por todos los pasos y el dibujo es el mismo cada vez;
   - los cuatro idiomas tienen paisaje, camino, forma de paso y nombre para
     cada uno, de día y de noche, y sin un número roto.
     node tools/lib/test_camino.js */
"use strict";
var fs = require("fs"), path = require("path");
var pack = require("./pack.js"), T = require("./testkit.js")("lib"), ok = T.ok, eq = T.eq;

pack.ALL.forEach(function (code) {
  var x = pack(code), C = x.Camino, E = x.ESCENA, I = x.Iconos, ui = x.LANG.ui;
  var keys = C.PASOS.map(function (p) { return p[0]; });
  var m = function (kind, o) { return Object.assign({ kind: kind, title: kind, sub: "", done: false }, o || {}); };
  var plan = [m("lez", { arg: "0", done: true }), m("lez", { arg: "1" }), m("vocab"), m("play"), m("duello", { opt: true }), m("ep", { arg: "a" }), m("ep", { arg: "b", opt: true }), m("algo-nuevo", { opt: true }), m("play2")];
  var ps = C.pasos(plan, [m("puntata", { opt: true })]);
  eq(ps.reduce(function (n, p) { return n + p.items.length; }, 0), plan.length + 1, code + ": ninguna misión se pierde ni se repite");
  eq(ps.map(function (p) { return p.key; }), ["leccion", "palabras", "practica", "duelo", "historia", "leer", "jefe"], code + ": los pasos, en orden");
  ok(ps[2].items.some(function (i) { return i.kind === "algo-nuevo"; }), code + ": un tipo que no conoce va a «practica»");
  eq(C.toca(ps), 0, code + ": toca la lección, que quedó a medias");
  eq(ps[0].next.arg, "1", code + ": dentro del paso, lo que falta");
  plan.forEach(function (i) { if (!i.opt) i.done = true; });
  plan[plan.length - 1].done = false;
  ps = C.pasos(plan);
  eq(ps[C.toca(ps)].key, "jefe", code + ": lo opcional no frena");
  plan[plan.length - 1].done = true;
  eq(C.toca(C.pasos(plan)), -1, code + ": todo hecho, no toca nada");
  eq(C.paso(m("play", { cls: "boss" })), "jefe", code + ": el jefe es el último paso");

  var V = C.curva([[78, 62], [312, 190], [78, 318]], 390, E.desde), end = V.at(V.len, 0);
  ok(Math.abs(end[0] - 78) < 1 && Math.abs(end[1] - 318) < 1 && V.len > 500, code + ": la curva llega al último paso");
  ok(ui.steps && keys.every(function (k) { return ui.steps[k]; }), code + ": cada paso tiene su nombre en la lengua");
  ok(keys.every(function (k) { return I.HAY[k]; }), code + ": cada paso tiene su ícono");
  eq(ui.tabs.map(function (t) { return t[0]; }), ["oggi", "biblio", "io"], code + ": tres lugares");
  [false, true].forEach(function (n) {
    var when = n ? " de noche" : " de día", h = C.hero({ title: "Uno", night: n });
    ok(h.length > 3000 && !/NaN|undefined/.test(h), code + ": el paisaje" + when);
    eq(C.hero({ title: "Uno", night: n }), h, code + ": el mismo paisaje cada vez" + when);
    var s = C.sendero(keys.map(function (k, i) { return { key: k, st: i < 2 ? "ya" : i === 2 ? "ac" : "", title: k, btn: i === 2 ? "Seguir" : "" }; }), { w: 390, night: n });
    ok(!/NaN|undefined/.test(s) && s.split('class="dot"').length === keys.length + 1, code + ": el camino con sus pasos" + when);
  });
  ok(C.hero({ title: "<b>" }).indexOf("<b>") < 0, code + ": un título con signos no rompe la página");
});

// los tipos de misión que arma la app, todos con su paso
var js = path.join(pack.DOCS, "js"), kinds = {};
["app.js", "tramo.js", "radio.js", "trabajo.js", "estacion.js", "escritos.js", "biblioteca.js"].forEach(function (f) {
  var s = fs.readFileSync(path.join(js, f), "utf8"), re = /(?:m\(|push\(|return \[?|return )\{ kind: "([\w-]+)"/g, r;
  while ((r = re.exec(s))) if (/title:/.test(s.slice(r.index, r.index + 400))) kinds[r[1]] = f;   // a mission has a title
});
var known = {};
pack("it").Camino.PASOS.forEach(function (p) { p[1].forEach(function (k) { known[k] = 1; }); });
var sin = Object.keys(kinds).filter(function (k) { return !known[k]; });
ok(Object.keys(kinds).length > 20 && !sin.length, "cada tipo de misión de la app tiene su paso (sin paso: " + sin.join(", ") + ")");

// los íconos: el emoji del principio, y solo ese
var I = pack("it").Iconos;
eq(I.lead("⏱️ Tu velocidad").k, "reloj", "reconoce el emoji con su variante");
eq(I.lead("  🔁 Repasar").rest, " Repasar", "y deja el texto");
ok(!I.lead("Repasar 🔁") && !I.lead("🥨 Brezel"), "un emoji de contenido, o en otro lugar, queda como está");
T.done();
