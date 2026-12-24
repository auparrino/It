/*
 * Las lecturas del griego (docs/lang/el/letture_settimana.js, generado por
 * tools/el/build_lecturas.py) leídas por el núcleo (docs/js/letture.js) con
 * la configuración griega (docs/lang/el/letture_data.js): las letras, la
 * sigma final, las glosas, las glosas de opción múltiple, la caza y la
 * sesión de preguntas.  Y que el italiano siga leyendo como siempre.
 *
 *   node tools/el/test_lecturas.js
 */
"use strict";
var path = require("path");
var pack = require("../lib/pack.js");
var Boot = require(path.join(pack.DOCS, "js", "boot.js"));

var n = 0, bad = 0;
function ok(c, msg) { n++; if (!c) { bad++; console.log("ERROR: " + msg); } }
function eq(a, b, msg) { ok(a === b, msg + " (" + JSON.stringify(a) + " ≠ " + JSON.stringify(b) + ")"); }

// the package has its readings: boot.js, the service worker's list
["letture_settimana.js", "letture_data.js"].forEach(function (f) {
  ok((Boot.LANGS.el.missing || []).indexOf(f) < 0, "boot.js: " + f + " ya no falta en el griego");
  ok(Boot.langFiles("el").indexOf("lang/el/" + f) >= 0, "el service worker guarda " + f);
});

var ctx = pack("el", { upTo: "letture.js", includeStop: true, strict: true });
var L = ctx.Letture, D = ctx.LETTURE_DATA, LS = ctx.LettureSettimana;
ok(L && D && LS, "letture.js, letture_data.js y letture_settimana.js cargados");

/* ---- the letters ---- */
eq(L.bare("Σωκράτης."), "σωκράτης", "bare: minúsculas y sin el punto");
eq(L.bare("«Άνθρωπος;»"), "άνθρωπος", "bare: mayúscula con acento, comillas y el signo de pregunta");
eq(L.bare("ΑΘΗΝΑ,"), "αθηνα", "bare: todo en mayúsculas");
eq(L.bare("ΟΔΟΣ"), "οδος", "bare: la sigma final de una palabra en mayúsculas");
eq(L.bare("προϊόν·"), "προϊόν", "bare: diéresis y punto alto");
eq(L.bare("ταΐζω!"), "ταΐζω", "bare: diéresis con acento");
eq(L.bare("(Wi-Fi)"), "wi-fi", "bare: una palabra latina dentro del texto");
eq(L.bare("—"), "", "bare: la raya sola no es palabra");
eq(L.bare("1821."), "", "bare: un número no es palabra");
eq(L.bare("τι;"), "τι", "bare: «;» ASCII");
eq(L.bare("τι;"), "τι", "bare: el signo de pregunta griego (U+037E)");
eq(L.core("απ'"), "απ", "core: la elisión (απ' το)");
eq(L.same("λόγος"), L.same("λόγοσ"), "ς y σ son la misma letra al buscar");
eq(L.tokens("Η Αθήνα  είναι\tμια πόλη.").length, 5, "tokens: por espacios");

var fake = { id: "x", text: "Ο ΛΟΓΟΣ είναι λόγος. Ο Σωκράτης, ο σοφός· ο φίλος!\n\nΤι είναι;",
             gloss: { "λόγος": "palabra", "σοφόσ": "sabio", "σωκράτης": "Sócrates" },
             hunt: { label: "", targets: ["φίλος", "είναι"] }, questions: [], grammar: "" };
eq(L.glossFor(fake, "λόγος."), "palabra", "glosa: la forma con su punto");
eq(L.glossFor(fake, "σοφός·"), "sabio", "glosa: una clave escrita con σ encuentra la palabra con ς");
eq(L.glossFor(fake, "Σωκράτης,"), "Sócrates", "glosa: una palabra con mayúscula");
eq(L.glossFor(fake, "είναι"), null, "glosa: una palabra sin glosa");
eq(L.huntTargets(fake).join(","), "2,9,11", "caza: las formas con ς, con acento y con puntuación pegada");
eq(L.gradeHunt(fake, [2, 9, 11]).verdict, "giusto", "caza: todas marcadas");
eq(L.gradeHunt(fake, [0, 1]).verdict, "sbagliato", "caza: marcadas otras");
eq(L.wordsOf(fake), 12, "wordsOf: cuenta las palabras griegas");

/* ---- the generated readings ---- */
var eps = L.ofSeries("settimana");
ok(eps.length === LS.TESTI.length && eps.length > 0, "las lecturas generadas son la serie «settimana» (" + eps.length + ")");
ok(L.SERIES.some(function (s) { return s.id === "settimana" && s.name === "Διαβάζω"; }), "la serie se llama Διαβάζω");
eq(JSON.stringify(D.vf.options), JSON.stringify(LS.VF_OPTIONS), "las opciones de σωστό / λάθος son las del archivo generado");
ok(L.TODAY && L.TODAY.title, "el paquete pide «Para leer hoy»");
var ids = {};
eps.forEach(function (ep) {
  var T = ep.id + ": ";
  ok(/^w-\d\d[b-d]?$/.test(ep.id) && !ids[ep.id], T + "id w-NN / w-NNb, sin repetir");
  ids[ep.id] = 1;
  ok(ep.week >= 3 && +ep.id.slice(2, 4) === ep.week, T + "la semana del id");
  ok(ep.level && ep.emoji && ep.title && ep.grammar, T + "nivel, emoji, título y gramática");
  ok(L.TODAY.temas[ep.tema], T + "el tema «" + ep.tema + "» tiene su nombre");
  eq(ep.text, ep.text.normalize("NFC"), T + "el texto está en NFC");
  ok(!/[;·]/.test(ep.text), T + "sin los signos griegos que NFC cambia");
  var toks = L.allTokens(ep), bares = {};
  toks.forEach(function (t) { bares[L.same(L.bare(t))] = 1; bares[L.same(L.core(t))] = 1; });
  ok(toks.every(function (t) { return L.bare(t) === L.bare(t).toLowerCase(); }), T + "bare da minúsculas");
  ok(L.wordsOf(ep) >= 50, T + "50 palabras o más (" + L.wordsOf(ep) + ")");
  // every gloss is reachable by tapping a word of the text
  Object.keys(ep.gloss).forEach(function (k) {
    ok(bares[L.same(k)], T + "la glosa «" + k + "» está en el texto");
    ok(toks.some(function (t) { return L.glossFor(ep, t) === ep.gloss[k]; }), T + "la glosa «" + k + "» se abre al tocar su palabra");
  });
  // the hunt finds every form
  var want = L.huntTargets(ep);
  ep.hunt.targets.forEach(function (t) {
    ok(want.some(function (i) { return L.same(L.bare(toks[i])) === L.same(t) || L.same(L.core(toks[i])) === L.same(t); }), T + "la caza encuentra «" + t + "»");
  });
  eq(L.gradeHunt(ep, want).verdict, "giusto", T + "la caza completa da bien");
  // multiple-choice glosses: asked words have three distinct options with the right one
  var mc = L.mcTargets(ep);
  mc.forEach(function (i) {
    var o = L.mcOptions(ep, toks[i], function () { return 0.3; });
    ok(o.options.indexOf(o.answer) >= 0 && o.options.length === 3 && o.options.filter(function (x, k, a) { return a.indexOf(x) === k; }).length === 3,
       T + "glosa de opción múltiple de «" + o.word + "»: tres opciones distintas con la buena");
    ok(!D.MC_SKIP.test(o.word), T + "«" + o.word + "» no es una palabra gramatical");
  });
  // the session: 3 questions, 3 σωστό / λάθος / δεν αναφέρεται, the hunt
  var s = L.session(ep);
  eq(s.length, 6, T + "tres preguntas, dos de las tres σωστό / λάθος y la caza");
  s.forEach(function (it) {
    if (it.type === "choice") ok(it.options.indexOf(it.answer) >= 0, T + "la respuesta «" + it.answer + "» está entre las opciones");
  });
  s.slice(3, 5).forEach(function (it) {
    eq(it.prompt, "Σωστό, λάθος ή δεν αναφέρεται; (¿cierto, falso o no lo dice?)", T + "la consigna de σωστό / λάθος");
    eq(it.options.join("|"), "σωστό|λάθος|δεν αναφέρεται", T + "las tres opciones en griego");
  });
  eq(s[5].type, "hunt", T + "la caza al final");
  ok(L.isOpen(ep, {}, ep.week) && !L.isOpen(ep, {}, ep.week - 1), T + "se abre en su semana, no antes");
});

/* ---- Italian and Portuguese read as always (the default letters) ---- */
["it", "pt"].forEach(function (code) {
  var c = pack(code, { upTo: "letture.js", includeStop: true }), Li = c.Letture;
  eq(Li.bare("L'università,"), "l'università", code + ": bare con apóstrofo");
  eq(Li.core("L'università,"), "università", code + ": core");
  eq(Li.bare("«vende-se»."), "vende-se", code + ": el guion dentro de la palabra");
  eq(Li.bare("Σωκράτης"), "", code + ": las letras por defecto son las latinas");
  eq(Li.bare("dell'"), "dell", code + ": el apóstrofo final se va");
  ok(Li.TODAY && Li.TODAY.prefer === "idee", code + ": «Para leer hoy», con «Idee» primero");
  eq(Li.same("casa"), "casa", code + ": sin fold");
  var ep = Li.EPISODI[0];
  ok(Li.huntTargets(ep).length > 0 && Li.wordsOf(ep) > 20, code + ": la caza y el conteo del primer texto");
});

console.log("controles: " + n + "   errores: " + bad);
process.exit(bad ? 1 : 0);
