/*
 * Las lecturas del alemán (docs/lang/de/letture_settimana.js, generado por
 * tools/de/build_lecturas.py) leídas por el núcleo (docs/js/letture.js) con
 * la configuración alemana (docs/lang/de/letture_data.js): las letras (ä, ö,
 * ü, ß), las glosas, las glosas de opción múltiple, la caza y la sesión de
 * preguntas.  Y «Idee» / «Ideias» del italiano y del portugués, e «Ideen» del alemán
 * (idee_data.js), que el núcleo suma a los demás episodios.
 *
 *   node tools/de/test_lecturas.js
 */
"use strict";
var fs = require("fs"), path = require("path");
var pack = require("../lib/pack.js");
var Boot = require(path.join(pack.DOCS, "js", "boot.js"));

var n = 0, bad = 0;
function ok(c, msg) { n++; if (!c) { bad++; console.log("ERROR: " + msg); } }
function eq(a, b, msg) { ok(a === b, msg + " (" + JSON.stringify(a) + " ≠ " + JSON.stringify(b) + ")"); }

// the package has its readings: boot.js, the service worker's list
["letture_settimana.js", "letture_data.js"].forEach(function (f) {
  ok((Boot.LANGS.de.missing || []).indexOf(f) < 0, "boot.js: " + f + " ya no falta en el alemán");
  ok(Boot.langFiles("de").indexOf("lang/de/" + f) >= 0, "el service worker guarda " + f);
});
// idee_data.js: Italian, Portuguese and German have it
["it", "pt", "de"].forEach(function (c) {
  ok(Boot.langFiles(c).indexOf("lang/" + c + "/idee_data.js") >= 0, c + ": el service worker guarda idee_data.js");
  ok(fs.existsSync(path.join(pack.langDir(c), "idee_data.js")), c + ": idee_data.js existe");
});
["el"].forEach(function (c) {
  ok(Boot.langFiles(c).indexOf("lang/" + c + "/idee_data.js") < 0 && !fs.existsSync(path.join(pack.langDir(c), "idee_data.js")), c + ": sin idee_data.js (missing)");
});
var names = Boot.ORDER.map(function (e) { return e.lang || e.core; });
ok(names.indexOf("idee_data.js") > names.indexOf("letture_data.js") && names.indexOf("idee_data.js") < names.indexOf("letture.js"),
   "boot.js: idee_data.js se carga antes de letture.js");
// every file a package lists exists
pack.ALL.forEach(function (c) {
  Boot.langFiles(c).forEach(function (f) { ok(fs.existsSync(path.join(pack.DOCS, f)), c + ": existe " + f); });
});

var ctx = pack("de", { upTo: "letture.js", includeStop: true, strict: true });
var L = ctx.Letture, D = ctx.LETTURE_DATA, LS = ctx.LettureSettimana;
ok(L && D && LS, "letture.js, letture_data.js y letture_settimana.js cargados");

/* ---- the letters ---- */
eq(L.bare("Straße."), "straße", "bare: la ß dentro de la palabra");
eq(L.bare("weiß,"), "weiß", "bare: la ß al final");
eq(L.bare("«Über»"), "über", "bare: la diéresis en mayúscula y las comillas");
eq(L.bare("„Freiheit“!"), "freiheit", "bare: las comillas alemanas");
eq(L.bare("Mädchen?"), "mädchen", "bare: ä");
eq(L.bare("Köln;"), "köln", "bare: ö");
eq(L.bare("E-Mail-Adresse)"), "e-mail-adresse", "bare: el guion dentro de la palabra");
eq(L.bare("—"), "", "bare: la raya sola no es palabra");
eq(L.bare("1517."), "", "bare: un número no es palabra");
eq(L.core("geht's"), "s", "core: el apóstrofo");
eq(L.same("Fuß"), "Fuß", "sin fold");
eq(L.tokens("Kant  wohnt\tin Königsberg.").length, 4, "tokens: por espacios");

var fake = { id: "x", text: "Der Fuß ist groß. Die FREIHEIT, die Straße: „Größe“!\n\nWas heißt das?",
             gloss: { "fuß": "pie", "freiheit": "libertad", "größe": "tamaño" },
             hunt: { label: "", targets: ["groß", "heißt"] }, questions: [], grammar: "" };
eq(L.glossFor(fake, "Fuß"), "pie", "glosa: un sustantivo con mayúscula y ß");
eq(L.glossFor(fake, "FREIHEIT,"), "libertad", "glosa: todo en mayúsculas, con coma");
eq(L.glossFor(fake, "„Größe“!"), "tamaño", "glosa: entre comillas alemanas");
eq(L.glossFor(fake, "ist"), null, "glosa: una palabra sin glosa");
eq(L.huntTargets(fake).join(","), "3,10", "caza: las formas con ß y con puntuación pegada");
eq(L.gradeHunt(fake, [3, 10]).verdict, "giusto", "caza: todas marcadas");
eq(L.gradeHunt(fake, [0, 1]).verdict, "sbagliato", "caza: marcadas otras");
eq(L.wordsOf(fake), 12, "wordsOf: cuenta las palabras");
ok(["aber", "über", "für", "weil", "dass"].every(function (w) { return D.MC_SKIP.test(w); }) && !D.MC_SKIP.test("freiheit"), "MC_SKIP: las palabras gramaticales");
ok(["ä", "ö", "ü", "ß", "é"].every(function (c) { return new RegExp("[" + D.letters + "]").test(c); }) && !new RegExp("[" + D.letters + "]").test("÷"), "letters: ä ö ü ß");
// the build reads the words with the same letters
ok(fs.readFileSync(path.join(pack.ROOT, "tools", "de", "build_lecturas.py"), "utf8").indexOf('LETTER = "' + D.letters + '"') >= 0, "build_lecturas.py usa las mismas letras");

/* ---- the generated readings ---- */
var course = pack.data("de", "course.json");
var eps = L.ofSeries("settimana");
ok(eps.length === LS.TESTI.length && eps.length > 0, "las lecturas generadas son la serie «settimana» (" + eps.length + ")");
ok(L.SERIES.some(function (s) { return s.id === "settimana" && s.name === "Lesen"; }), "la serie se llama Lesen");
eq(JSON.stringify(D.vf.options), JSON.stringify(LS.VF_OPTIONS), "las opciones de richtig / falsch son las del archivo generado");
ok(L.TODAY && L.TODAY.title, "el paquete pide «Para leer hoy»");
var LARGO = [[2, 13, 50, 120], [14, 26, 100, 200], [27, 39, 180, 320], [40, 52, 280, 480]];
var ids = {};
eps.forEach(function (ep) {
  var T = ep.id + ": ";
  ok(/^w-\d\d[b-d]?$/.test(ep.id) && !ids[ep.id], T + "id w-NN / w-NNb, sin repetir");
  ids[ep.id] = 1;
  ok(ep.week >= 2 && ep.week <= 52 && +ep.id.slice(2, 4) === ep.week, T + "la semana del id");
  ok(ep.level && ep.emoji && ep.title && ep.grammar, T + "nivel, emoji, título y gramática");
  eq(ep.level, (course.weeks[ep.week - 1] || {}).level, T + "el nivel de su semana");
  ok(L.TODAY.temas[ep.tema], T + "el tema «" + ep.tema + "» tiene su nombre");
  eq(ep.text, ep.text.normalize("NFC"), T + "el texto está en NFC");
  var toks = L.allTokens(ep), bares = {};
  toks.forEach(function (t) { bares[L.bare(t)] = 1; bares[L.core(t)] = 1; });
  var b = LARGO.filter(function (x) { return ep.week >= x[0] && ep.week <= x[1]; })[0];
  ok(b && L.wordsOf(ep) >= b[2] && L.wordsOf(ep) <= b[3], T + "el largo de su semana (" + L.wordsOf(ep) + ")");
  Object.keys(ep.gloss).forEach(function (k) {
    ok(bares[k], T + "la glosa «" + k + "» está en el texto");
    ok(toks.some(function (t) { return L.glossFor(ep, t) === ep.gloss[k]; }), T + "la glosa «" + k + "» se abre al tocar su palabra");
  });
  var want = L.huntTargets(ep);
  ep.hunt.targets.forEach(function (t) {
    ok(want.some(function (i) { return L.bare(toks[i]) === t || L.core(toks[i]) === t; }), T + "la caza encuentra «" + t + "»");
  });
  eq(L.gradeHunt(ep, want).verdict, "giusto", T + "la caza completa da bien");
  L.mcTargets(ep).forEach(function (i) {
    var o = L.mcOptions(ep, toks[i], function () { return 0.3; });
    ok(o.options.indexOf(o.answer) >= 0 && o.options.length === 3 && o.options.filter(function (x, k, a) { return a.indexOf(x) === k; }).length === 3,
       T + "glosa de opción múltiple de «" + o.word + "»: tres opciones distintas con la buena");
    ok(!D.MC_SKIP.test(o.word), T + "«" + o.word + "» no es una palabra gramatical");
  });
  var s = L.session(ep);
  ok(s.length === 7, T + "tres preguntas, tres richtig / falsch y la caza");
  s.forEach(function (it) {
    if (it.type === "choice") ok(it.options.indexOf(it.answer) >= 0, T + "la respuesta «" + it.answer + "» está entre las opciones");
  });
  s.slice(3, 6).forEach(function (it) {
    eq(it.prompt, "Richtig, falsch oder steht nicht im Text?", T + "la consigna de richtig / falsch");
    eq(it.options.join("|"), "richtig|falsch|steht nicht im Text", T + "las tres opciones en alemán");
  });
  eq(s[6].type, "hunt", T + "la caza al final");
  ok(L.isOpen(ep, {}, ep.week) && !L.isOpen(ep, {}, ep.week - 1), T + "se abre en su semana, no antes");
});

/* ---- Idee / Ideias / Ideen: the «idee» series ---- */
[["it", "Idee", ["vero", "falso", "non si dice"]], ["pt", "Ideias", ["verdadeiro", "falso", "não se diz"]],
 ["de", "Ideen", ["richtig", "falsch", "steht nicht im Text"]]].forEach(function (x) {
  var code = x[0], c = pack(code, { upTo: "letture.js", includeStop: true, strict: true }), Li = c.Letture;
  var list = Li.ofSeries("idee"), crs = pack.data(code, "course.json");
  ok(Array.isArray(c.IDEE_DATA) && c.IDEE_DATA.length > 0 && list.length === c.IDEE_DATA.length, code + ": IDEE_DATA entra entero en la serie «idee» (" + list.length + ")");
  ok(Li.SERIES.some(function (s) { return s.id === "idee" && s.name === x[1] && s.blurb; }), code + ": la serie se llama " + x[1]);
  ok(Li.TODAY && Li.TODAY.title && Li.TODAY.prefer === "idee", code + ": «Para leer hoy», con «" + x[1] + "» primero");
  var all = {};
  Li.EPISODI.forEach(function (e) { ok(!all[e.id], code + ": id repetido " + e.id); all[e.id] = 1; });
  list.forEach(function (ep, k) {
    var T = code + " " + ep.id + ": ";
    ok(/^i-\d\d[b-d]?$/.test(ep.id) && +ep.id.slice(2, 4) === ep.week, T + "id i-NN / i-NNb con su semana");
    eq(ep.n, k + 1, T + "en orden de semana");
    eq(ep.level, (crs.weeks[ep.week - 1] || {}).level, T + "el nivel de su semana");
    ok(ep.emoji && ep.title && ep.grammar && Li.TODAY.temas[ep.tema], T + "emoji, título, gramática y un tema con nombre");
    ok(Li.byId(ep.id) === ep, T + "byId");
    ok(Li.isOpen(ep, {}, ep.week) && (ep.week === 1 || !Li.isOpen(ep, {}, ep.week - 1)), T + "se abre en su semana, no antes");
    var toks = Li.allTokens(ep);
    Object.keys(ep.gloss).forEach(function (g) {
      ok(toks.some(function (t) { return Li.glossFor(ep, t) === ep.gloss[g]; }), T + "la glosa «" + g + "» se abre al tocar su palabra");
    });
    var want = Li.huntTargets(ep);
    ep.hunt.targets.forEach(function (t) {
      ok(want.some(function (i) { return Li.bare(toks[i]) === t || Li.core(toks[i]) === t; }), T + "la caza encuentra «" + t + "»");
    });
    eq(Li.gradeHunt(ep, want).verdict, "giusto", T + "la caza completa da bien");
    var s = Li.session(ep);
    ok(s.length === 7, T + "tres preguntas, tres vf y la caza");
    s.slice(0, 6).forEach(function (it) { ok(it.options.indexOf(it.answer) >= 0, T + "la respuesta «" + it.answer + "» está entre las opciones"); });
    s.slice(3, 6).forEach(function (it) { eq(it.options.join("|"), x[2].join("|"), T + "las opciones de vf"); });
    ok(Li.wordsOf(ep) >= 80, T + "80 palabras o más");
  });
});

console.log("controles: " + n + "   errores: " + bad);
process.exit(bad ? 1 : 0);
