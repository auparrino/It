/* Los tropiezos del alemán y del griego (docs/js/tropiezos.js): qué dice la app cuando
   se pone una palabra chica por otra.
 *   node tools/lib/test_tropiezos.js [de|el]
 * 1. casos con lo que tiene que decir, y lo que no;
 * 2. en todas las traducciones del curso, cambiar una palabra chica por su pareja nunca da
 *    «puede que valga», y lo que se dice del género de un sustantivo es el suyo;
 * 3. cada pareja: sus marcas bien puestas, su duelo existe, y no nombra la respuesta en la pista. */
"use strict";
var pack = require("./pack.js"), solo = process.argv.filter(function (a) { return /^(de|el)$/.test(a); })[0], n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal < 40) console.log("  ✗ " + m); } }
// [la buena, lo escrito, lo que tiene que decir, lo que no]
var CASOS = {
  de: [["Ich fahre mit dem Bus zur Arbeit.", "Ich fahre mit den Bus zur Arbeit.", "dativo, porque va después de «mit»"], ["Er nimmt einen Kaffee.", "Er nimmt ein Kaffee.", "acusativo"],
    ["Ich habe den Film schon gesehen.", "Ich habe dem Film schon gesehen.", "acusativo"], ["Er wohnt auf dem Land.", "Er wohnt auf den Land.", "dativo", "varios"],
    ["Der Park wurde von den Nachbarn gereinigt.", "Der Park wurde von dem Nachbarn gereinigt.", "plural", "acusativo"],
    ["Stell die Flasche in den Kühlschrank!", "Stell der Flasche in den Kühlschrank!", "femenino", "recibe"],
    ["Ich rufe dich an, wenn ich zu Hause bin.", "Ich rufe dich an, als ich zu Hause bin.", "una sola vez"], ["Berlin ist größer als Wien.", "Berlin ist größer wie Wien.", "Uno le gana"],
    ["Früher war das Dorf ruhiger als heute.", "Früher war das Dorf ruhiger wenn heute.", "Uno le gana", "una sola vez"], ["Ich wohne seit drei Jahren hier.", "Ich wohne vor drei Jahren hier.", "sigue"],
    ["Ich fahre morgen nach Berlin.", "Ich fahre morgen zu Berlin.", "ciudad"], ["Ich weiß nicht, ob er kommt.", "Ich weiß nicht, wenn er kommt.", "sí o no"],
    ["Er ist nach Hause gegangen.", "Er hat nach Hause gegangen.", "de un lugar a otro"], ["Ich habe gestern nicht gearbeitet.", "Ich bin gestern nicht gearbeitet.", "de un lugar a otro"],
    ["Ich wohne in Deutschland.", "Ich wohne im Deutschland.", "sin artículo"], ["Das ist der Freund, mit dem ich gereist bin.", "Das ist der Freund, mit den ich gereist bin.", "relativo"],
    ["Kannst du mir das erklären?", "Kannst du mich das erklären?", "dativo"], ["Wer Fragen hat, kann mich anrufen.", "Wer Fragen hat, kann mir anrufen.", "acusativo", "preguntarle"],
    ["Könnten Sie die Frage bitte wiederholen?", "Könnten Sie der Frage bitte wiederholen?", "femenino", "preguntarle"], ["Gestern habe ich einen Mann kennengelernt.", "Gestern habe ich ein Mann kennengelernt.", "acusativo", "conocer"],
    ["Ich fahre mit dem Bus nach Berlin.", "Ich fahre mit den Bus zu Berlin.", "Hay dos cosas. Empezá por *den*"], ["Ich fahre mit dem Bus nach Berlin.", "Ich fahre mit den Bus zu Berlin.", "dativo, porque va después de «mit». A una ciudad"],
    ["Ich lerne Deutsch, weil ich in Berlin wohnen will.", "Ich lerne Deutsch, weil ich will in Berlin wohnen.", "al final"], ["Am Samstag kaufen wir ein.", "Am Samstag wir kaufen ein.", "segundo"], ["Er sagt, dass die Zahl steigen wird.", "Er sagt, dass die Zahl wird steigen.", "al final"],
    ["Die grüne Jacke ist schön.", "Die grünen Jacke ist schön.", "*-e*"], ["Es handelt sich um ein komplexes Problem.", "Es handelt sich um ein komplexe Problem.", "no muestra el género"], ["Ich nehme dieses Kleid.", "Ich nehme diese Kleid.", "*das*"],
    ["Ich habe Deutsch gelernt.", "Ich habe Deutsch lernt.", "ge-"], ["Mit wem sprichst du?", "Mit wem spricht du?", "*-st*"], ["Ich spare Geld.", "Ich sparen Geld.", "*-e*"], ["Ich versuche, mehr zu lesen.", "Ich versuche, mehr lesen.", "zu lesen"]],
  el: [["Θέλω να δω την Αθήνα.", "Θέλω θα δω την Αθήνα.", "depende de otro verbo"], ["Ξέρω ότι θα έρθει.", "Ξέρω που θα έρθει.", "decir, creer y saber"], ["Δεν ήμασταν στο σπίτι.", "Δεν ήμασταν στον σπίτι.", "neutro"],
    ["Τι σου είπε η Μαρία;", "Τι σου είπε την Μαρία;", "nominativo"], ["Μου είπε να μην περιμένω.", "Μου είπε να δεν περιμένω.", "pedidos"], ["Η Πάρος είναι πιο μικρή από τη Νάξο.", "Η Πάρος είναι πιο μικρή σε τη Νάξο.", "comparación"],
    ["Η ιστοσελίδα του μουσείου είναι χρήσιμη.", "Η ιστοσελίδα τον μουσείου είναι χρήσιμη.", "genitivo"], ["Το αυτοκίνητο του Κώστα είναι μαύρο.", "Το αυτοκίνητο τον Κώστα είναι μαύρο.", "genitivo"],
    ["Θέλω έναν καφέ.", "Θέλω ένα καφέ.", "masculino"], ["Μπορείς να με ρωτήσεις.", "Μπορείς να μου ρωτήσεις.", "cae sobre uno"],
    ["Σου αρέσει η Αθήνα;", "Σου αρέσει Αθήνα;", "llevan artículo"], ["Ο κήπος είναι πίσω από το σπίτι.", "Ο κήπο είναι πίσω από το σπίτι.", "conserva"], ["Αύριο θα σε δω.", "Αύριο θα δω σε.", "delante del verbo"], ["Το τηλέφωνο δεν λειτουργεί.", "Το τηλέφωνος δεν λειτουργεί.", "neutro"], ["Θα ήθελα να ακυρώσω την κράτηση.", "Θα ήθελα να ακυρώζω την κράτηση.", "sola vez"], ["Η φίλη που μένω μαζί της λέγεται Άννα.", "Η φίλη που μένεις μαζί της λέγεται Άννα.", "εγώ"]]
};
var PAREJAS = { de: "den>dem dem>den einen>ein die>der der>die das>den mir>mich mich>mir wenn>als als>wenn als>wie ob>wenn dass>das das>dass seit>vor nach>zu zu>nach auf>für mit>bei nicht>kein in>im weil>denn aber>sondern habe>bin ist>hat sind>haben hat>ist ihr>sie wo>wohin für>um",
  el: "τον>το του>τον την>η η>την ο>τον να>θα θα>να δεν>μην μην>δεν από>σε σε>από στο>στον στην>στον για>από με>μου μου>με που>ότι ότι>που αν>όταν όταν>αν είναι>έχει ένα>έναν τους>τις" };
Object.keys(CASOS).forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), co = pack.data(l, "course.json"), G = x.LANG.rules.gender, DU = x.Duelli;
  G.learn(co); x.Juez.curso = co; x.Drills.itemsById(co); x.Rivales.learn(co); x.Juez.dic = pack.data(l, "toque.json");
  CASOS[l].forEach(function (c) {
    var it = { type: "translate", stem: "", answer: c[0], accept: [c[0]] }, r = x.Juez.juzga(it, c[1], { semana: 52 }), m = x.Juez.mensaje(it, c[1], r) + " " + ((r.pista || {}).hint || "");
    ok(r.verdict === "sbagliato" && !r.duda, l + " «" + c[1] + "»: " + (r.duda ? "duda" : r.verdict));
    ok(m.indexOf(c[2]) >= 0, l + " «" + c[1] + "»: no dice «" + c[2] + "»: " + m.slice(0, 220));
    if (c[3]) ok(m.indexOf(c[3]) < 0, l + " «" + c[1] + "»: dice «" + c[3] + "»: " + m.slice(0, 220));
  });
  // the name of a case or of a tense, never before the week that explains it
  if (l === "de") { var tp = x.Tropiezos.entre("Ich fahre mit den Bus zur Arbeit.", "Ich fahre mit dem Bus zur Arbeit.", 9); ok(tp && !/dativo/.test(tp.hint + tp.exp), "de semana 9: habla del dativo: " + JSON.stringify(tp)); }
  x.Tropiezos.DATA.pares.forEach(function (p) {
    ok(!p.d || DU.byId(p.d), l + ": el duelo «" + p.d + "» no existe");
    [p.p, p.e].forEach(function (s) { ok((s.split("*").length - 1) % 2 === 0 && s.length < 260, l + ": «" + s.slice(0, 60) + "…»: marcas o largo"); });
    ok(p.p.indexOf("{b}") < 0, l + ": la pista dice la respuesta: " + p.p);
  });
  var its = co.items.filter(function (i) { return i.type === "translate" && i.dir !== "it-es"; }), dicho = 0, tot = 0, L = "[A-Za-zÄÖÜäöüß\\u0370-\\u03ff]";
  PAREJAS[l].split(" ").forEach(function (q) {
    var p = q.split(">"), re = new RegExp("(^|[^A-Za-zÄÖÜäöüß\\u0370-\\u03ff])" + p[0] + "(?!" + L + ")"), k = 0;
    its.forEach(function (it, i) {
      if (k >= 12 || (i * 7) % 5 > 2 || !re.test(it.answer)) return;
      var g = it.answer.replace(re, "$1" + p[1]), r = x.Juez.juzga(it, g, { semana: it.wk || it.week || 52 }); k++; tot++;
      ok(!r.duda, l + " " + it.id + " «" + g + "»: «puede que valga»");
      if (r.tropiezo) dicho++;
      var t = r.tropiezo && r.tropiezo.label === "El género" && /^\*([^*]+)\* es (masculino|femenino|neutro)/.exec(r.tropiezo.exp), g0 = t && G.lookup && G.lookup(t[1]);
      if (typeof g0 === "string" && g0.length === 1) ok({ m: "masculino", f: "femenino", n: "neutro" }[g0] === t[2], l + " " + it.id + ": " + t[0] + " y es " + g0);
    });
  });
  ok(dicho / tot > 0.55, l + ": solo " + dicho + " de " + tot + " cambios tienen su regla");
  console.log("  " + l + ": " + dicho + " de " + tot + " cambios de una palabra chica, con su regla");
});
// Every wrong option of the four courses is judged without breaking (el51-031: the options are signs, not words).
["it", "pt", "de", "el"].forEach(function (l) {
  var x = pack(l);
  pack.data(l, "course.json").items.forEach(function (it) {
    if (!it.options || it.type === "listen") return;
    it.options.forEach(function (o) {
      if (String(o) === String(it.answer)) return;
      var e = ""; try { x.Juez.juzga(it, o, { semana: 52 }); } catch (err) { e = err.message; }
      ok(!e, l + " " + it.id + " «" + o + "»: la corrección se rompe: " + e);
    });
  });
});
console.log("los tropiezos   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
