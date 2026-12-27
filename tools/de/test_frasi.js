/* Las frases del alemán (docs/lang/de/frasi_data.js) y el núcleo que las
   juega (docs/js/frasi.js):
   - 20 escenas de 15, de la semana 1 a la 45, sin repetidos, con su nota y su
     registro;
   - ni la frase ni lo alemán de la nota usa una estructura de una semana
     posterior (las marcas de tools/de/sillabo.py);
   - la nota se lee sin saber gramática: sin nombres de casos ni de tiempos,
     sin punto y coma;
   - el «Adiviná»: tres opciones, las dos malas escritas a mano, cada una con
     su porqué;
   - la ß vale ss y los puntitos no cuentan al escribir una frase; en las
     fichas los sustantivos guardan su mayúscula;
   - las sesiones, la pausa y las escenas de la semana.
   Corre: node tools/de/test_frasi.js */
"use strict";
var cp = require("child_process"), path = require("path");
var pack = require("../lib/pack.js");
var ctx = pack("de");
var Frasi = ctx.Frasi, Drills = ctx.Drills, Engine = ctx.Engine, DATA = ctx.FRASI_DATA;
var course = pack.data("de", "course.json");
var T = require("../lib/testkit.js")("de"), ok = T.ok;
function uniq(a) { return new Set(a).size === a.length; }
var norm = function (s) { return Frasi.words(s).join(" "); };

/* ------------------------------------------------------------- el banco */

ok(!!DATA, "frasi_data.js cargado (y fuera de «missing» en boot.js)");
ok(Frasi.SCENES.length >= 20, "al menos 20 escenas: " + Frasi.SCENES.length);
ok(Frasi.ALL.length >= 300, "al menos 300 frases: " + Frasi.ALL.length);
ok(uniq(Frasi.ALL.map(function (f) { return f.id; })), "ids de frase únicos");
ok(uniq(Frasi.ALL.map(function (f) { return norm(f.it); })), "ninguna frase alemana repetida");
// dos frases con el mismo castellano serían dos respuestas buenas al escuchar
ok(uniq(Frasi.ALL.map(function (f) { return f.es; })), "ningún castellano repetido");
ok(uniq(Frasi.SCENES.map(function (s) { return s.id; })), "ids de escena únicos");
Frasi.SCENES.forEach(function (s, k) {
  ok(s.phrases.length >= 12, "escena corta: " + s.id);
  ok(s.week >= 1 && s.week <= 52 && s.week === Math.round(s.week), "escena sin semana válida: " + s.id);
  ok(!k || s.week >= Frasi.SCENES[k - 1].week, "las escenas van en el orden del recorrido: " + s.id);
  ok(s.emoji && s.name && /\.$/.test(s.blurb), "emoji, nombre y resumen: " + s.id);
  ok(Drills.sceneWeek(s.id) === s.week, "sceneWeek: " + s.id);
});
ok(Frasi.SCENES[0].week === 1 && Frasi.SCENES.some(function (s) { return s.week >= 40; }), "de la semana 1 al C1");
ok(Frasi.SCENES.filter(function (s) { return s.week >= 27; }).length >= 4, "contenido desde la semana 27: al menos 4 escenas");

var JERGA = /\b(dativo|acusativo|nominativo|genitivo|participio|infinitivo|subjuntivo|conjuntivo|gerundio|pronombre|preposici[oó]n|reflexiv[oa]|sujeto|adjetivo|adverbio|complemento|subordinada|modal|separable|[aá]ton[oa]|llana|invariable|konjunktiv|perfekt|pr[aä]teritum)\b/i;
DATA.SCENES.forEach(function (s) {
  s.phrases.forEach(function (p, i) {
    var id = s.id + ":" + i, de = p[0], es = p[1], nota = p[2];
    ok(de && es && nota && DATA.registro[p[3]], id + ": alemán, castellano, nota y registro");
    ok(!/[ñáéóú¿¡]/i.test(de), id + ": una letra castellana en el alemán «" + de + "»");
    ok(!/\s{2}|[—–;]/.test(de) && de === de.trim(), id + ": espacios o guiones en la frase");
    ok(de === de.normalize("NFC") && nota === nota.normalize("NFC"), id + ": NFC");
    ok(!/\b(gross|heiss|strasse|fuss|weiss|gruss)/i.test(de + " " + nota), id + ": ss donde va ß");
    ok(!JERGA.test(nota.replace(/\*[^*]+\*/g, "")), id + ": nombre de gramática en la nota: " + (JERGA.exec(nota) || [])[0]);
    ok(!/;/.test(nota.replace(/\*[^*]+\*/g, "")), id + ": punto y coma en la nota");
    ok(nota.length >= 90 && nota.length <= 420, id + ": largo de la nota " + nota.length);
    ok(/[.!?»*]$/.test(nota) && (nota.match(/\*/g) || []).length % 2 === 0, id + ": la nota termina y cierra sus asteriscos");
    ok(/\*[^*]+\*/.test(nota), id + ": la nota muestra algo en alemán");
  });
});

/* ------------------------------------- nada antes de su semana (sillabo) */

var filas = [];
Frasi.ALL.forEach(function (f) {
  filas.push([f.id, f.week, f.it]);
  var nota = String(f.note).replace(/\*\*[^*]+\*\*/g, "");
  (nota.match(/\*[^*]+\*/g) || []).forEach(function (x) { filas.push([f.id + " (nota)", f.week, x.slice(1, -1)]); });
});
var py = cp.spawnSync("python3", ["-c", "import sys,json;sys.path.insert(0,sys.argv[1]);import sillabo\n" +
  "print(json.dumps([[i,w,t,n,k] for i,w,t in json.load(sys.stdin) for n,k in sillabo.features(t,w).items() if k>w]))", __dirname],
  { input: JSON.stringify(filas), encoding: "utf8" });
ok(py.status === 0, "sillabo.py: " + py.stderr);
JSON.parse(py.stdout || "[]").forEach(function (x) { ok(false, x[0] + " (semana " + x[1] + ") usa " + x[3] + ", de la semana " + x[4] + ": " + x[2]); });

/* -------------------------------------------------------- el «Adiviná» */

var frases = {};
Frasi.ALL.forEach(function (f) { frases[norm(f.it)] = 1; });
Frasi.ALL.forEach(function (f) {
  ok(f.bad && f.bad.length === 2, f.id + ": dos opciones malas");
  (f.bad || []).forEach(function (b) {
    ok(norm(b[0]) !== norm(f.it), f.id + ": la mala es igual a la buena sin mirar puntitos ni mayúsculas «" + b[0] + "»");
    ok(!frases[norm(b[0])], f.id + ": la mala es otra frase del banco «" + b[0] + "»");
    ok(b[1] && /\.$/.test(b[1]) && b[1].length >= 25 && !JERGA.test(b[1].replace(/\*[^*]+\*/g, "")) && !/;/.test(b[1]), f.id + ": el porqué de «" + b[0] + "»");
    ok(/[.!?,]$/.test(b[0]) === /[.!?,]$/.test(f.it), f.id + ": la mala no se nota por el punto");
  });
  var g = Frasi.guessItem(f);
  ok(g && g.options.length === 3 && g.options.indexOf(f.it) >= 0 && uniq(g.options), f.id + ": el «Adiviná» tiene tres opciones");
  if (g) g.options.forEach(function (o) {
    if (o !== f.it) ok(Frasi.explainOption(o, g) === f.bad.filter(function (b) { return b[0] === o; })[0][1], f.id + ": elegir «" + o + "» dice su porqué");
  });
});

/* ------------------------------------------------------ los ejercicios */

ok(Frasi.gradeWritten("Wie heisst das auf Deutsch", "Wie heißt das auf Deutsch?").verdict === "giusto", "ß = ss");
ok(Frasi.gradeWritten("wir gehen zu fuß", "Wir gehen zu Fuß.").verdict === "giusto", "la mayúscula no cuenta");
ok(Frasi.gradeWritten("Danke schon!", "Danke schön!").verdict === "giusto", "los puntitos no cuentan");
ok(Frasi.gradeWritten("Ich nicht verstehe das.", "Ich verstehe das nicht.").verdict !== "giusto", "el orden cuenta");
ok(Frasi.words("Straße").length === 1, "la ß no parte la palabra");
Frasi.ALL.forEach(function (f) {
  var t = Frasi.tilesItem(f), pool = t.tiles.slice();
  ok(Frasi.tileWords(f.it).every(function (w) { var k = pool.indexOf(w); if (k < 0) return false; pool.splice(k, 1); return true; }), f.id + ": las fichas arman la frase");
  ok(Frasi.gradeWritten(Frasi.tileWords(f.it).join(" "), f.it).verdict === "giusto", f.id + ": las fichas en orden son la respuesta");
  var c = Frasi.clozeItem(f);
  if (c.type === "cloze") ok(/___/.test(c.stem) && c.stem.replace("___", c.answer) === f.it.replace(/«|»/g, ""), f.id + ": el hueco");
  ok(Engine.grade(c.answer, c) === "giusto" || c.type === "tiles", f.id + ": la palabra del hueco se corrige como buena");
  var l = Frasi.listenItem(f);
  ok(l.options.length === 4 && uniq(l.options), f.id + ": la escucha, cuatro opciones");
});
// un sustantivo que abre la frase guarda la mayúscula: en alemán sin ella está mal
["Entschuldigung", "Hilfe", "Kopf"].forEach(function (w) {
  var con = Frasi.ALL.filter(function (f) { return f.it.indexOf(w) === 0; });
  ok(con.length && con.every(function (f) { return Frasi.tileWords(f.it)[0] === w; }), "la ficha «" + w + "» guarda la mayúscula");
});
ok(Frasi.tileWords("Leider kann ich nicht kommen.")[0] === "leider", "las demás la pierden, para no decir el orden");

/* ------------------------------------------- las sesiones y la semana */

Frasi.SCENES.forEach(function (s) {
  for (var r = 0; r < 4; r++) {
    var sess = Frasi.sceneSession(s.id, {}, { silent: r % 2 === 0 }), met = {};
    ok(sess.filter(function (it) { return it.type === "intro"; }).length === 6, s.id + ": seis frases nuevas por sesión");
    sess.forEach(function (it, k) {
      if (it.type === "guess") ok(sess[k + 1] && sess[k + 1].type === "intro" && sess[k + 1].id === it.id, s.id + ": después del «Adiviná», su tarjeta");
      else if (it.type === "intro") met[it.id] = 1;
      else { ok(met[it.id], s.id + ": se practica antes de presentarla: " + it.id); ok(it.type === "tiles" || it.type === "listen", s.id + ": nueva, solo se reconoce (" + it.type + ")"); }
    });
  }
  ok(Drills.scenesOfWeek(s.week).some(function (x) { return x.id === s.id; }), s.id + ": sale en su semana");
});
ok(Frasi.openScenes(1).length === 1, "semana 1: una sola escena abierta");
for (var d = 0; d < 60; d++) {
  var f = Frasi.ofTheDay(new Date(2026, 0, 1 + d), 4);
  ok(f && f.week <= 4, "la frase del día, de una escena ya abierta");
}
var st = Engine.blankSave(); st.unlocked = 5;
var pausa = Drills.buildPausa(course, st, course.weeks[4], {});
ok(pausa.filter(function (it) { return it.type === "intro" && it.frase; }).length === 2, "la pausa trae dos frases nuevas");
ok(Drills.nextScene(st).id === "hallo", "la escena del momento: la primera sin terminar");

T.done();
