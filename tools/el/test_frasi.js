/* Las frases del griego (docs/lang/el/frasi_data.js) y sus ejercicios, con el
   alfabeto griego en el núcleo (docs/js/frasi.js).
   Run: node tools/el/test_frasi.js  */
"use strict";
var path = require("path"), cp = require("child_process"), pack = require("../lib/pack.js");
var ctx = pack("el"), F = ctx.Frasi, E = ctx.Engine, D = ctx.Drills, course = pack.data("el", "course.json");
var T = require("../lib/testkit.js")("el"), ok = T.ok;
ctx.Rivales.learn(course);
function uniq(a) { var m = {}; a.forEach(function (x) { m[x] = 1; }); return Object.keys(m).length === a.length; }
var GR = /[\u0370-\u03ff]/, VOC = /[άέήίόύώΐΰ]/;

/* ------------------------------------------------------------- el banco */
ok(F.SCENES.length === 20 && F.ALL.length === 300, "20 escenas y 300 frases: " + F.SCENES.length + ", " + F.ALL.length);
ok(uniq(F.SCENES.map(function (s) { return s.id; })), "ids de escena únicos");
ok(uniq(F.ALL.map(function (f) { return F.words(f.it).join(" "); })), "ninguna frase griega repetida");
ok(uniq(F.ALL.map(function (f) { return f.es; })), "ningún castellano repetido: la respuesta es una sola");
F.SCENES.forEach(function (s, i) {
  ok(s.phrases.length === 15 && s.name && s.blurb && s.emoji, "escena completa: " + s.id);
  ok(s.week >= 2 && s.week <= 45 && (!i || s.week > F.SCENES[i - 1].week), "semanas 2 a 45, en orden: " + s.id);
});
F.SCENES.forEach(function (s) { s.phrases.forEach(function (p, i) {
  var id = s.id + ":" + i + " «" + p[0] + "»", nota = p[2] || "", ej = nota.match(/\*[^*]+\*/g) || [];
  ok(GR.test(p[0]) && !/[A-Za-z]/.test(p[0]) && p[0] === p[0].trim() && !/\s{2}|[—–?]/.test(p[0]), "griego limpio, con «;» para preguntar: " + id);
  ok(!GR.test(p[1].replace(/«[^»]*»/g, "")), "castellano sin griego: " + id);
  ok(/;$/.test(p[0]) === /\?$/.test(p[1]) || /; Έχω/.test(p[0]), "pregunta en los dos idiomas: " + id);
  // el acento escrito: toda palabra de dos sílabas o más lleva uno
  (p[0] + " " + ej.join(" ")).replace(/-[\u0370-\u03ff]+/g, " ").replace(/[^\u0370-\u03ff\s]/g, " ").split(/\s+/).forEach(function (w) {
    var sil = w.toLowerCase().replace(/ια$|ιο$|ιου$/, "α").replace(/αι|ει|οι|ου|αυ|ευ/g, "α").match(/[αεηιουω]/g) || [];
    if (sil.length > 1 && w.toUpperCase() !== w && !VOC.test(w.toLowerCase())) ok(/^(για|γεια|μια|πια|ποιο|ποιον|ποιος|ποια|γι|ποιοι)$/i.test(w), "sin acento: " + w + " en " + id);
  });
  ok(nota.length >= 90 && nota.length <= 330 && ej.length >= 1 && /[.!?»*]$/.test(nota) && !/;/.test(nota.replace(/\*[^*]+\*/g, "")), "nota con frases enteras y un ejemplo: " + id);
  ok(!/átono|llana|acusativo|nominativo|genitivo|aoristo|subjuntivo|infinitivo|imperativo|clítico|enclítico|perfectivo|pasiva|participio/i.test(nota), "nota sin palabras de gramática: " + id);
  ok(/^[fnc]$/.test(p[3]) && ctx.FRASI_DATA.registro[p[3]], "registro: " + id);
  ok(F.BY_ID["frase:" + s.id + ":" + i].note.indexOf(ctx.FRASI_DATA.registro[p[3] === "n" && ctx.FRASI_DATA.tuteo.test(p[0]) ? "t" : p[3]]) === 0, "el registro abre la nota: " + id);
}); });

/* nada antes de su teoría: las marcas de tools/el/sillabo.py */
var bad = cp.execFileSync("python3", ["-c", "import sys,json;sys.path.insert(0,sys.argv[1]);import sillabo as S;" +
  "print(json.dumps([[w,t,f] for w,t in json.load(sys.stdin) for f in [{k:v for k,v in S.features(t,w).items() if v>w}] if f]))", __dirname],
  { input: JSON.stringify(F.ALL.map(function (f) { return [f.week, f.it]; })), encoding: "utf8" });
JSON.parse(bad).forEach(function (b) { ok(false, "antes de su semana (" + b[0] + "): " + b[1] + " " + JSON.stringify(b[2])); });
ok(JSON.parse(bad).length === 0, "ninguna frase usa algo que se enseña después");

/* ------------------------------------------------------- «Adiviná» */
// Formas de verdad (revisadas a mano) que el curso no trae escritas así en otro lado.
var REALES = {};
("γλυκός φρέσκοι φοράς κοιτάζεις κατάλογος νόστιμο κερνάει δοκιμάσω δοκιμάζεις φτάνεις αλλάξεις σήκωσα έκλεψα γρήγορος έσωσα αισθάνεσαι " +
 "αλλεργικό βήχας κανόνισες λυπάσαι φταίω συζητήσω διαθέσιμη επιπλωμένη στάζουν κόβει υδραυλικό κλείδωσα παραγγέλνουμε ελέγξω χαμηλώσω " +
 "παρεξήγησα ηρεμήσω στενοχωρήσεις τσακώνεστε όμορφοι λήγουν υπογράψετε επικυρωμένο εγκρίνει έβγαλα έφτιαξα πάτησες").split(" ").forEach(function (w) { REALES[w] = 1; });
function existe(t) { return (t.toLowerCase().match(/[\u0370-\u03ff]+/g) || []).every(function (w) { return REALES[w] || ctx.Rivales.real(w); }); }
F.ALL.forEach(function (f) {
  var w = f.bad.map(function (b) { return { t: b[0], why: b[1] }; }), g = F.guessItem(f);
  ok((w.length === 0 || w.length === 2) && w.every(function (x) { return x.t; }), "las opciones malas se arman: " + f.id);
  if (!w.length) { ok(g === null && F.words(f.it).length <= 3, "sin con qué confundirla, va con su tarjeta: " + f.id); return; }
  ok(g.options.length === 3 && uniq(g.options) && g.options.indexOf(f.it) >= 0, "tres opciones: " + f.id);
  w.forEach(function (x) {
    ok(F.words(x.t).join(" ") !== F.words(f.it).join(" "), "la mala no difiere solo en una tilde: " + x.t);
    ok(existe(x.t.replace("απ' ", "")), "formas que existen: " + x.t);
    ok(!F.ALL.some(function (o) { return o.it === x.t; }), "la mala no es otra frase del banco: " + x.t);
    ok(x.why.length >= 17 && F.explainOption(x.t, g) === x.why, "la mala dice por qué: " + x.t);
    ok(/^[^\u0370-\u03ff]*[Ά-Ϋ]/.test(x.t) === /^[^\u0370-\u03ff]*[Ά-Ϋ]/.test(f.it), "la mayúscula no la delata: " + x.t);
  });
});

/* ------------------------------------------- los ejercicios, en griego */
F.ALL.forEach(function (f) {
  for (var r = 0; r < 3; r++) {
    var t = F.tilesItem(f), own = F.tileWords(f.it), pool = t.tiles.slice();
    ok(own.every(function (w) { var k = pool.indexOf(w); if (k < 0) return false; pool.splice(k, 1); return true; }), "fichas que faltan: " + f.id);
    ok(F.words(own.join(" ")).join(" ") === F.words(f.it).join(" "), "las fichas rearman la frase: " + f.id);
    t.tiles.forEach(function (w) {
      ok(!/[.,!;:…·]$/.test(w), "ficha con puntuación: " + w);
      ok(!/^[Ά-Ϋ]/.test(w) || F.PROPER[w], "ficha con mayúscula inicial: " + w);
    });
    var l = F.listenItem(f);
    ok(l.options.length === 4 && uniq(l.options) && l.options.indexOf(f.es) >= 0, "escucha: " + f.id);
    var c = F.clozeItem(f);
    if (c.type === "cloze") {
      ok(c.stem.replace("___", c.answer) === F.tiles(f.it).join(" "), "el hueco rearma la frase: " + f.id);
      ok(E.grade(c.answer, c) === "giusto", "el hueco acepta la palabra: " + f.id);
    }
  }
  ok(F.gradeWritten(f.it, f.it).verdict === "giusto", "frase exacta: " + f.id);
  var phone = f.it.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[;!.,«»…·]/g, "").toLowerCase();
  ok(F.gradeWritten(phone, f.it).verdict === "giusto", "sin tildes ni puntos: " + phone);
});
ok(["Παρασκευή", "Αθήνα", "Μαρτίν", "ΑΦΜ"].every(function (n) { return F.PROPER[n]; }) && !F.PROPER["Εσύ"] && !F.PROPER["Τι"], "nombres: con mayúscula; lo que sigue a «;», no");
ok(F.gradeWritten("Πίνω καφέ", "Έναν καφέ, παρακαλώ.").verdict === "sbagliato", "otra frase griega está mal");
ok(F.gradeWritten("", "Καλό μήνα!").verdict === "sbagliato", "vacío");
ok(F.gradeWritten("Ένας καφές παρακαλώ", "Έναν καφέ, παρακαλώ.").verdict !== "giusto", "ένας no es έναν");
ok(F.gradeWritten("καλοσ", "Καλός").verdict === "giusto", "σ al final por ς");
ok(F.gradeWritten("Μου στέλνεις την διεύθυνση", "Μου στέλνεις τη διεύθυνση;").verdict === "giusto", "την por τη");
ok(F.gradeWritten("Είναι πιο σοβαρό απ'όσο νομίζεις", "Είναι πιο σοβαρό απ' όσο νομίζεις.").verdict === "giusto", "el apóstrofo sin espacio");
ok(F.gradeWritten("καλά πολύ", "πολύ καλά").verdict !== "giusto", "el orden cuenta");
ok(F.orderVariants("Δεν ξέρω.").join() === "Ξέρω δεν.", "dos palabras cambiadas de lugar");

/* ------------------------------------------------- sesiones y semanas */
var cards = {};
F.SCENES.forEach(function (s) {
  var ses = F.sceneSession(s.id, cards, {});
  ok(ses.filter(function (i) { return i.type === "intro"; }).length === 6, "6 frases nuevas por sesión: " + s.id);
  ses.forEach(function (i) { if (i.type !== "intro") cards[i.id] = E.schedule(cards[i.id], 2); });
});
ok(F.openScenes(1).length === 0 && F.openScenes(2).length === 1 && F.openScenes(52).length === 20, "escenas abiertas por semana");
ok(F.ofTheDay(new Date(2026, 5, 1), 1) === null, "semana 1: ninguna escena abierta, la palabra del día");
for (var d = 1; d < 29; d++) ok(F.ofTheDay(new Date(2026, 5, d), 9).week <= 9, "la frase del día es de una escena abierta");
[1, 2, 20, 52].forEach(function (n) {
  var st = E.blankSave(); st.unlocked = n;
  D.buildPausa(course, st, course.weeks[n - 1], {}).forEach(function (it) {
    ok(!it.frase || it.frase.week <= n, "el recreo de la semana " + n + " no adelanta frases: " + it.id);
  });
});
var rv = E.blankSave();
F.ofScene("kafes").forEach(function (f) { rv.cards[f.id] = E.schedule(null, 2); rv.cards[f.id].due = Date.now() - 1000; });
ok(D.buildReview(course, rv, 50).length === 15, "el repaso trae las frases vencidas");
for (var k = 0; k < 200; k++) { var li = D.lampoItem(rv); ok(li.options.length === 4 && uniq(li.options) && li.options.indexOf(li.answer) >= 0, "relámpago"); }

T.done();
