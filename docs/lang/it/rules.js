/*
 * Le regole dell'italiano (LANG.rules): tutto ciò che il motore, gli
 * esercizi, le lezioni e la banca (docs/js/engine.js, drills.js,
 * lezione.js, banca.js) devono sapere della lingua.  Il nucleo non nomina
 * mai una lingua: legge da qui le parole, le espressioni regolari con le
 * lettere, le trappole dell'ispanofono, gli articoli e le preposizioni
 * articolate, i gradi e le medaglie, le migrazioni dei salvataggi.
 *
 * Si esegue dopo lang.js (boot.js ORDER): aggiunge LANG.rules.
 */
(function (root) {
  "use strict";

  var LANG = root.LANG = root.LANG || {};

  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  // The glossary as a dictionary of Italian words (diagnosi.js loads later:
  // read it when asked).
  function util() { return root.Diagnosi && root.Diagnosi.util ? root.Diagnosi.util : null; }

  /* ------------------------------------------------------ salvataggio */

  /* Il programma è stato riordinato secondo la guida (passato prossimo nel
     primo trimestre; ci/ne, pronomi combinati e congiuntivo nel secondo).
     Chi aveva già giocato ha le settimane numerate col vecchio ordine: le
     rinumeriamo, e la settimana sbloccata diventa la prima del nuovo ordine
     che non aveva ancora fatto (niente salti di teoria). */
  var OLD_TO_NEW = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 7, 6: 5, 7: 6, 8: 10, 9: 12, 10: 14, 11: 8, 12: 9, 13: 13,
    14: 17, 15: 28, 16: 27, 17: 11, 18: 15, 19: 16, 20: 19, 21: 20, 22: 23, 23: 18, 24: 46, 25: 47, 26: 26,
    27: 24, 28: 25, 29: 29, 30: 30, 31: 32, 32: 33, 33: 31, 34: 35, 35: 36, 36: 22, 37: 21, 38: 34, 39: 39,
    40: 40, 41: 41, 42: 42, 43: 43, 44: 44, 45: 37, 46: 45, 47: 38, 48: 48, 49: 49, 50: 50, 51: 51, 52: 52 };

  /* Week 3 (articles) went from four lesson parts to six: determinati →
     «genere, il, la, l'» and «lo, gli, plurale»; indeterminati → 3;
     preposizioni → 5; partitivo e usi → «dove va» and «partitivo». */
  function migrateParts(s) {
    if (!isObj(s) || s.partsV3 === 6) return s;
    var rp = isObj(s.readParts) ? s.readParts[3] : null;
    if (isObj(rp)) {
      var n = {};
      if (rp[0]) n[0] = n[1] = true;
      if (rp[1]) n[2] = true;
      if (rp[2]) n[4] = true;
      if (rp[3]) n[3] = n[5] = true;
      s.readParts[3] = n;
    }
    s.partsV3 = 6;
    return s;
  }

  function migrateSyllabus(s) {
    s = migrateParts(s);
    if (!isObj(s) || s.syllabusV === 2) return s;
    ["read", "lessonScore", "weekStats"].forEach(function (k) {
      if (!isObj(s[k])) return;
      var out = {};
      Object.keys(s[k]).forEach(function (w) { if (OLD_TO_NEW[w]) out[OLD_TO_NEW[w]] = s[k][w]; });
      s[k] = out;
    });
    var done = {};
    for (var w = 1; w < (+s.unlocked || 1); w++) done[OLD_TO_NEW[w]] = true;
    var u = 1;
    while (u < 52 && done[u]) u++;
    s.unlocked = u;
    s.week = OLD_TO_NEW[s.week] || 1;
    s.syllabusV = 2;
    return s;
  }

  // The first goal scale (20-150) was reached with a single session.
  function migrateGoal(s) {
    if (isObj(s) && s.goalV !== 2) {
      s.goal = { 20: 100, 50: 200, 100: 350, 150: 500 }[s.goal] || 200;
      s.goalV = 2;
    }
    return s;
  }

  /* ------------------------------------------------------ distrattori */

  // An imperative or infinitive with a pronoun glued on (Fagli, Lasciala):
  // the same verb with the other pronouns.
  function glued(low, it) {
    var out = [];
    var cm = /^(.{2,}?)(glielo|gliela|gli|lo|la|li|le|ne)$/.exec(low);
    if (!cm || !/_{3,}/.test(it.stem || "")) return out;
    var st = cm[1], mono = /^(fa|da|di|sta|va)$/.test(st.replace(/(.)\1$/, "$1"));
    var st1 = st.replace(/([lnm])\1$/, "$1");
    ["lo", "la", "li", "le", "gli", "ne"].forEach(function (c) {
      if (c === cm[2]) return;
      out.push((mono && c !== "gli" ? st1 + c.charAt(0) : st1) + c);
    });
    return out;
  }

  var PREPS = ["a", "di", "da", "in", "su", "con", "per", "tra"];
  var CONNECTORS = ["ma", "però", "quindi", "perché", "invece", "infatti", "anche", "mentre", "siccome", "perciò", "comunque", "dunque", "tuttavia", "allora", "cioè", "oppure"];
  // «Completá con a, da o in»: the prepositions the prompt itself names.
  function namedPreps(prompt) {
    var p = String(prompt || "").replace(/\([^)]*\)/g, "").replace(/,? con art[íi]culo.*$/, "").replace(/^.*?(?:Completá|Elegí)[^:]*? con /, "");
    var m = /((?:\b(?:a|di|da|in|su|con|per|tra)\b,? ?(?:o |y )?){2,})/.exec(p);
    var l = m ? m[1].match(/\b(a|di|da|in|su|con|per|tra)\b/g) || [] : [];
    return l.length >= 2 ? l : [];
  }
  /* The gaps whose distractors depend on the sentence, not only on the word
     (drills.js wordVariants).  Returns { list, traps } or null:
     - glued to a word (compra___, pe___e, comprar___): letters or a pronoun,
       never «voi» or «dal»;
     - «con a, da o in»: those prepositions, not «con» («Vado con Franco» is
       good Italian);
     - an object pronoun against the other pronouns, not against «uno»;
     - a connector with no gloss: several would do, so only its misspellings
       are wrong for sure. */
  function variants(it, low) {
    var stem = String(it.stem || ""), prompt = String(it.prompt || "");
    if (/[a-zà-ù]_{3,}|_{3,}[a-zà-ù]/i.test(stem)) {
      var l = /^(lo|la|li|le|ne|gli|ci|mi|ti|vi)$/.test(low) && /r_{3,}/i.test(stem) ? ["lo", "la", "li", "le", "ne"]
        : low === "l'" ? ["lo", "la", "gli"] : low === "sc" ? ["s", "ch", "sch"]
        : /^[a-zà-ù]?[aeio]$/.test(low) ? ["a", "e", "i", "o"].map(function (v) { return low.slice(0, -1) + v; }) : [];
      return { list: l, traps: false };
    }
    if (PREPS.indexOf(low) >= 0) {
      var np = namedPreps(prompt);
      if (np.indexOf(low) < 0) return low.length < 2 ? { list: PREPS, traps: false } : null;
      // only two in play: the articulated forms complete the options
      if (np.length < 3) np = np.concat({ a: ["al", "alla"], di: ["del", "della"], da: ["dal", "dalla"], in: ["nel", "nella"], su: ["sul", "sulla"] }[low] || []);
      return { list: np, traps: false };
    }
    if (/pronombre|cl[íi]tic|retoma/i.test(prompt) && /^(lo|la|li|le|l'|gli|ne|ci)$/.test(low))
      return { list: ["lo", "la", "li", "le", "gli", "ne"], traps: true };
    if (CONNECTORS.indexOf(low) >= 0 && !/\([^)]+\)/.test(stem)) return { list: [], traps: true };
    return null;
  }

  // The word in the stem («fantasma → ___», «(parco)»): left unchanged, or
  // with the Spanish plural; then the answer with another ending vowel,
  // then without its double consonant.
  function shapes(ans, low, base, push, shuffle) {
    if (base && base.toLowerCase() !== low) { push(base); push(base + "s"); }
    var stem = ans.replace(/[aeio]$/, "");
    if (stem !== ans) shuffle(["a", "e", "i", "o"]).forEach(function (v) { push(stem + v); });
    var undoubled = ans.replace(/([bcdfglmnprstvz])\1/, "$1");
    if (undoubled !== ans) push(undoubled);
  }

  /* ------------------------------------------------------ trappole */

  /* Trap versions of a right sentence: the errors a Spanish speaker makes
     in Italian (auxiliary, agreement, article, contraction, double
     consonants).  week: the traps test only what has been taught by then
     (articles from week 3, the auxiliary from week 11, articulated
     prepositions from 3). */
  var AUX = { "sono": "ho", "sei": "hai", "è": "ha", "siamo": "abbiamo", "siete": "avete", "ero": "avevo", "era": "aveva",
              "ho": "sono", "hai": "sei", "ha": "è", "abbiamo": "siamo", "avete": "siete", "hanno": "sono" };
  var ART = { "il": "lo", "lo": "il", "la": "le", "le": "la", "gli": "i", "i": "gli", "un": "uno", "uno": "un" };
  var SPLIT = { "al": "a il", "del": "di il", "nel": "in il", "dal": "da il", "sul": "su il", "alla": "a la",
                "della": "di la", "nella": "in la", "ai": "a i", "dei": "di i", "nei": "in i", "alle": "a le", "delle": "di le" };
  var ENDS = [["ata", "ato"], ["ato", "ata"], ["ati", "ate"], ["ate", "ati"], ["uto", "uta"], ["ito", "ita"],
              ["ano", "a"], ["iamo", "ano"], ["ete", "ono"], ["ebbe", "ebbero"], ["essi", "esse"],
              ["oso", "osa"], ["osi", "ose"], ["ivo", "iva"], ["ico", "ica"], ["ale", "ali"], ["ente", "enti"]];
  // Another articulated preposition of the same family (del → della, dello).
  var PREP_FAM = [["al", "allo", "alla", "all'", "ai", "agli", "alle"], ["del", "dello", "della", "dell'", "dei", "degli", "delle"],
                  ["nel", "nello", "nella", "nell'", "nei", "negli", "nelle"], ["dal", "dallo", "dalla", "dall'", "dai", "dagli", "dalle"],
                  ["sul", "sullo", "sulla", "sull'", "sui", "sugli", "sulle"]];
  var SWAP_END = { o: "a", a: "o", e: "i", i: "e" };
  // The simple preposition a Spanish speaker puts instead (en → in, a Roma).
  var PREP_SWAP = { a: ["in", "da"], "in": ["a"], da: ["a", "di"], di: ["da", "de"], su: ["in"], per: ["a", "da"], con: ["di"], fra: ["in", "a"], tra: ["in", "a"] };
  var PRON_SWAP = { io: ["tu", "me"], tu: ["te", "io"], me: ["mi", "io"], te: ["ti", "tu"], noi: ["ci", "voi"], voi: ["vi", "noi"] };
  // Spanish inside the Italian (me chiamo, de dove, que lavoro): always wrong.
  var SPAN = { mi: "me", ti: "te", di: "de", che: "que", come: "como", non: "no", e: "y", bene: "bien",
               grazie: "gracie", ciao: "chao", molto: "muy", sono: "son", anche: "tambien", per: "para",
               questo: "esto", questa: "esta", dove: "donde", quando: "cuando", sempre: "siempre", tutto: "todo",
               buona: "buena", buono: "bueno", scusa: "disculpa", scusi: "disculpe", ho: "he", sto: "estoy" };
  var DEACC = { "à": "a", "è": "e", "é": "e", "ì": "i", "ò": "o", "ù": "u" };

  /* With essere and nobody named, the gender of the participle is open:
     «Fui al cine» is sono andato and sono andata, «Se fue» è partito and è
     partita.  Another gender there is not a mistake, so it is no trap. */
  var ESSERE = /^(sono|sei|è|siamo|siete|ero|eri|era|eravamo|eravate|erano|sarò|sarai|sarà|saremo|sarete|saranno|sarei|saresti|sarebbe|saremmo|sareste|sarebbero|sia|siate|siano|fossi|fosse|fossimo|foste|fossero|essere|essermi|esserti|essersi|esserci|essendo|essendomi)$/;
  var PARTICIPLE = /(at|ut|it|st|rt|es|ss|[iu]nt|ls|rs|as|os|tt|us)[oaie]$/;
  var DETS = /^(il|lo|la|l'.*|i|gli|le|un|uno|una|un'.*|mio|mia|miei|mie|tuo|tua|suo|sua|suoi|sue|nostro|nostra|questo|questa|questi|queste|quel|quella|quello|quei|quegli|quelle|lui|lei|tutti|tutte|ogni)$/;
  function bareTok(t) { return String(t || "").toLowerCase().replace(/^[^a-zà-ÿ]+|[^a-zà-ÿ']+$/g, ""); }
  function openGender(toks, i) {
    if (!PARTICIPLE.test(bareTok(toks[i]))) return false;
    var k = -1;
    for (var j = i - 1; j >= 0 && j >= i - 4; j--) if (ESSERE.test(bareTok(toks[j]))) { k = j; break; }
    if (k < 0) return false;
    var aux = bareTok(toks[k]);
    // «me la sono messa»: the participle follows the object
    if (/^(lo|la|li|le|ne)$/.test(bareTok(toks[k - 1])) || /^(l'|gliel'|ne )/.test(aux)) return false;
    if (/^(sei|siamo|siete|ero|eri|eravamo|eravate|sarò|sarai|saremo|sarete|sarei|saresti|saremmo|sareste|fossi|fossimo|foste)$/.test(aux)) return true;
    if (aux === "sono" && /[oa]$/.test(bareTok(toks[i]))) return true;
    // third person: open only if no subject is in sight
    return !toks.some(function (t, x) {
      if (x >= k && x <= i) return false;
      return DETS.test(bareTok(t)) || (x > 0 && /^[«"(]*[A-ZÀ-Ý]/.test(t) && !/[.!?—]$/.test(toks[x - 1])) ||
        (x === 0 && !/^(credo|penso|spero|ieri|oggi|domani|non|si|se|quando|dopo|prima|poi|perché|dove|come|chi|che|forse|sembra|pare|credevo|pensavo|ci|vi|mi|ti|era|è|sono|purtroppo|finalmente|già|stamattina|stasera|appena)$/.test(bareTok(t)));
    });
  }
  var MONTHS = /^(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)$/;
  // Another preposition that is just as right in that place (a / in casa, a /
  // in marzo, per / a + infinitive): not a trap either.
  function prepAlso(low, alt, next) {
    next = bareTok(next);
    if ((low === "a" && alt === "in") || (low === "in" && alt === "a")) return MONTHS.test(next) || /^(casa|teatro)$/.test(next);
    return low === "per" && alt === "a" && /(are|ere|ire|rre|rsi|r[mtvc]i|rl[oaie])$/.test(next);
  }

  /* One word of the sentence (c: see lezione.js traps).  safe: only the
     changes that are always an error (article, preposition, è/e, accents,
     double consonants).  Another ending, person or auxiliary can be good
     Italian too (mi piaci, sono stanca, chiudono). */
  function trapWord(c) {
    var low = c.low, w = c.w, i = c.i, toks = c.toks, week = c.week, safe = c.safe, rnd = c.rnd, put = c.put;
    var next = (toks[i + 1] || "").toLowerCase();
    // piovere takes either auxiliary, and with a modal so does everyday speech
    if (!safe && week >= 11 && AUX[low] && !/^(piovut|nevicat|grandinat|vissut|potut|dovut|volut)[oaie]\b/.test(next) && /(at|ut|it|ss|tt|rt|st|nt|ls|lt)[oaie]\b/.test(next)) put(AUX[low]);
    if (week >= 3 && ART[low] && toks[i + 1]) put(ART[low]);
    if (week >= 3 && SPLIT[low]) put(SPLIT[low]);
    if (PREP_SWAP[low] && toks[i + 1] && !(safe && low === "per")) {
      var ps = PREP_SWAP[low].filter(function (x) { return !prepAlso(low, x, next); });
      if (ps.length) put(ps[Math.floor(rnd() * ps.length)]);
    }
    if (!safe && PRON_SWAP[low]) put(PRON_SWAP[low][Math.floor(rnd() * PRON_SWAP[low].length)]);
    if (week >= 3) PREP_FAM.forEach(function (fam) {
      if (fam.indexOf(low) < 0) return;
      var vow = /^[aeiouàèéìòùh]/.test(next);
      var alt = fam.filter(function (x) { return x !== low && !/'$/.test(x) && (!vow || !/^(al|del|nel|dal|sul|allo|dello|nello|dallo|sullo|alla|della|nella|dalla|sulla)$/.test(x)); });
      if (alt.length) put(alt[Math.floor(rnd() * alt.length)]);
    });
    if (safe && SPAN[low]) put(SPAN[low]);
    // che → ce, chi → ci: the h that keeps the c hard, forgotten
    if (safe && /ch[ei]/.test(low) && low.length > 2) put(low.replace(/ch([ei])/, "c$1"));
    // spelled the Spanish way: spagnolo → spañolo, vediamo → bediamo, questo → cuesto
    if (safe && /gn/.test(low)) put(low.replace("gn", "ñ"));
    if (safe && /^v[aeiou]/.test(low) && low.length > 3) put("b" + low.slice(1));
    if (safe && /qu[aeio]/.test(low)) put(low.replace("qu", "cu"));
    if (low === "è") put("e");
    if (/[àèéìòù]$/.test(low) && low.length > 2) put(low.slice(0, -1) + DEACC[low.slice(-1)]);
    if (/([bcdfglmnprstvz])\1/.test(low) && low.length > 4) put(low.replace(/([bcdfglmnprstvz])\1/, "$1"));
    var done = !safe && openGender(toks, i);
    if (!safe && !done && low.length > 4) for (var k = 0; k < ENDS.length; k++) {
      if (low.slice(-ENDS[k][0].length) === ENDS[k][0]) { put(low.slice(0, -ENDS[k][0].length) + ENDS[k][1]); done = true; break; }
    }
    // The same word with the other ending (pane → pana, simpatiche →
    // simpatichi): wrong in the same way a learner is wrong, never
    // another sentence.
    // «Marco …»: maybe a name, no spelling games (unless the dictionary knows it)
    var capStart = w[0] !== low[0] && !(c.isWord && c.isWord(low));
    if (!safe && !done && !capStart && low.length > 3 && SWAP_END[low.slice(-1)] && !/^(sono|come|dove|anche|molto|questo|questa|quando|perché|nostro|nostra)$/.test(low))
      put(low.slice(0, -1) + SWAP_END[low.slice(-1)], c.loose);
    if (!capStart && /^[^aeiou]*[aeiou][lmnrt][aeiou]/.test(low) && low.length > 3 && low.length < 8)
      put(low.replace(/^([^aeiou]*[aeiou])([lmnrt])/, "$1$2$2"), c.loose);
  }

  /* ------------------------------------------------------ banca */

  function soundOf(w) {
    if (/^(s[bcdfghklmnpqrstvz]|z|gn|ps|pn|x|y)/.test(w)) return "sz";
    if (/^[aeiouàèéìòù]/.test(w) || /^h[aeiou]/.test(w)) return "v";
    return "c";
  }
  function defArt(word, g, plural) {
    var s = soundOf(word);
    if (word === "dei" && plural) return "gli";
    if (!plural) {
      if (g === "m") return s === "sz" ? "lo" : s === "v" ? "l'" : "il";
      return s === "v" ? "l'" : "la";
    }
    if (g === "m") return s === "c" ? "i" : "gli";
    return "le";
  }
  function indefArt(word, g) {
    var s = soundOf(word);
    if (g === "m") return s === "sz" ? "uno" : "un";
    return s === "v" ? "un'" : "una";
  }

  LANG.rules = {
    /* Correction (engine.js grade).  Accents are meaningful in Italian
       (parlerò ≠ parlero): a missing or different accent is «quasi», never
       a silent pass (no strictMarks). */
    grade: {},
    /* Lo mismo dicho en otro orden (juez.js): «Ancora non ho trovato» = «Non ho ancora trovato». */
    varia: [[/^ancora non (\S+)/i, "non $1 ancora"], [/^non ancora (\S+)/i, "non $1 ancora"]],

    /* Leer eligiendo (eligiendo.js): la preposición con su artículo, y essere
       con los verbos que no admiten otra cosa. */
    elegir: root.Colores && (function () {
      var f = Colores.fundidas({ otro: { il: "la", lo: "la", la: "il", i: "le", gli: "le", le: "i" },
        gen: { il: ["m", 0], lo: ["m", 0], la: ["f", 0], i: ["m", 1], gli: ["m", 1], le: ["f", 1] } });
      var otro = { "è": "ha", sono: "ho", sei: "hai", siamo: "abbiamo", siete: "avete", "È": "Ha", Sono: "Ho", Siamo: "Abbiamo" };
      return function (t, week) {
        var out = f(t, week);
        if (week >= 12) LANG.rules.color.marcas(t).forEach(function (m) { if (m.solo && otro[m.aux]) out.push({ at: m.at, len: m.aux.length, bien: m.aux, mal: otro[m.aux], why: /^stat[oaie]$/i.test(m.pp) ? "*" + m.pp + "*, de *essere*, va siempre con *essere*." : "*" + m.pp + "* va con *essere*: moverse, cambiar o quedarse." }); });
        return out.sort(function (a, b) { return a.at - b.at; });
      };
    })(),

    /* Los dos pasados con color (colores.js), desde la semana que los
       contrasta: el passato prossimo y el remoto, y el imperfetto. */
    color: root.Colores && Colores.pasados({
      semana: 15, inf: /(are|ere|ire|rre)$/, pres: "presente", otros: ["futuro", "condizionale", "congiuntivo", "congImperfetto"], imperf: "imperfetto", perf: "passatoRemoto",
      si: { ero: "dur", eri: "dur", era: "dur", eravamo: "dur", erano: "dur" }, fuera: /[aei]tevi$/,
      aux: { ho: "avere", hai: "avere", ha: "avere", abbiamo: "avere", avete: "avere", hanno: "avere",
             sono: "essere", sei: "essere", "è": "essere", siamo: "essere", siete: "essere" },
      refl: { mi: 1, ti: 1, si: 1, ci: 1, vi: 1, se: 1, "s": 1 },
      medio: { "già": 1, non: 1, mai: 1, ancora: 1, sempre: 1, appena: 1, anche: 1, subito: 1, "più": 1, quasi: 1, proprio: 1, solo: 1 },
      antes: { avevo: 1, avevi: 1, aveva: 1, avevamo: 1, avevate: 1, avevano: 1, ero: 1, eri: 1, era: 1, eravamo: 1, eravate: 1, erano: 1 },
      // look like a past and are not (or not always)
      no: { operai: 1, ridai: 1, stai: 1, dai: 1, sai: 1, fai: 1, vai: 1, mai: 1, "sì": 1, "così": 1, "lì": 1, "né": 1, "perché": 1, voi: 1 },
      why: { ter: "Pasó y terminó: un hecho con principio y fin.", dur: "Venía pasando: cómo era, qué se hacía, el fondo de lo que pasa." }
    }),

    /* The save (engine.js): extra fields of a new save, the renumbering of
       the old syllabus and the old goal scale. */
    save: {
      blank: { goalV: 2, syllabusV: 2, partsV3: 6 },
      syllabus: migrateSyllabus,
      load: migrateGoal,
      OLD_TO_NEW: OLD_TO_NEW
    },

    /* I gradi: un titolo per ogni tappa, da turista a madrelingua.
       Calibrati su una carriera intera: chi gioca tutto il corso arriva al
       livello 40 (tools/lib/sim_carriera.js it).  Madrelingua è la fine del corso. */
    ranks: [
      [1, "Turista"], [3, "Viaggiatore"], [6, "Studente Erasmus"],
      [10, "Pendolare"], [14, "Cittadino"], [18, "Chiacchierone"],
      [23, "Oratore"], [28, "Poeta"], [34, "Dantesco"], [40, "Madrelingua"]
    ],

    // Le medaglie: id → [nome, descrizione] (engine.js BADGES).
    badges: {
      "primo-passo": ["Primo passo", "Contestá tu primera pregunta."],
      centurione: ["Centurione", "100 respuestas correctas."],
      mille: ["Mille", "1000 respuestas correctas."],
      settimana: ["Sette giorni", "Racha de 7 días."],
      mese: ["Trenta giorni", "Racha de 30 días."],
      a2: ["Livello A2 · 1", "Vencé al jefe de la semana 13: el A1 completo y la primera parte del A2."],
      b1: ["Livello B1", "Vencé al jefe de la semana 26."],
      b2: ["Livello B2", "Vencé al jefe de la semana 39."],
      c1: ["Livello C1", "Superá el examen final."],
      congiuntivo: ["Maestro del congiuntivo", "Vencé al jefe de la semana 39 sin perder vidas."],
      sfidante: ["Sfidante", "50 desafíos del Soluzioni resueltos."],
      studioso: ["Studioso", "Leé la teoría de 10 semanas."],
      erudito: ["Erudito", "Leé la teoría de las 52 semanas."],
      penna: ["Prima penna", "Escribí de memoria tu primera frase."],
      scrittore: ["Scrittore", "100 frases escritas de memoria."],
      fulmine: ["Fulmine", "20 aciertos en un Lampo de 60 segundos."],
      frasario: ["Frasario", "100 frases de conversación aprendidas."],
      lettore: ["Lettore", "Terminá 5 lecturas."],
      bologna: ["Bolognese", "Terminá la historia de Martín."],
      umanista: ["Umanista", "Leé las 10 lecturas de cultura."],
      ponte: ["Pontiere", "50 cognados pasados al italiano."],
      perfetta: ["Settimana perfetta", "Completá todas las misiones de una semana."],
      "dieci-perfette": ["Dieci perfette", "Diez semanas con todas las misiones."],
      equilibrio: ["Quattro corde", "Un día con las cuatro destrezas: input, output, forma y fluidez."],
      cinquecento: ["Cinquecento parole", "500 palabras practicadas."],
      giornaliera: ["Sfidante del giorno", "Diez sfide del giorno ganadas."],
      costante: ["Costante", "Cumplí la meta diaria 5 días."]
    },

    /* Texts of the exercises (drills.js, lezione.js, banca.js). */
    text: {
      howSay: "¿Cómo se dice en italiano?",
      translateQ: "¿Cuál es la traducción en italiano?",
      translateTo: "Traducí al italiano",
      findError: "Trova l'errore: tocá la palabra que está mal",
      nounWithArt: "Escribilo en italiano, con el artículo determinado (il, lo, la, l'…)",
      verbInf: "Escribí el infinitivo en italiano"
    },

    // The dictionary of Italian words (Diagnosi.util), or null.
    isWord: function () { var U = util(); return U ? U.isItalian : null; },

    /* The persons of the conjugator (0-5), all of them asked. */
    persons: {
      labels: ["io", "tu", "lui/lei", "noi", "voi", "loro"]
    },

    conj: {
      /* Verbs marked aux "both" (mancare, guarire, servire, salire...) take
         essere when intransitive: the essere forms are right too. */
      alt: function (Conj, verb, tense) {
        var info = Conj.info(verb);
        if (info.aux !== "both" || info.refl || Conj.SIMPLE_TENSES.indexOf(tense) >= 0) return null;
        return Conj.conjugate(verb, tense, { aux: "essere" });
      },
      altNote: function (alt) { return " (o con essere: " + alt.join(", ") + ")"; },
      // An infinitive in parentheses in a stem («Tu ___ (frequentare)»).
      infRe: /\(([a-zà-ù]+(?:are|ere|ire|rre|rsi))\)/i,
      // An infinitive in the word list of the week.
      verbRe: /(are|ere|ire|rre|rsi)$/
    },

    /* Distractors that test the rule, not the eye (drills.js wordVariants):
       wrong forms of the same word (fantasme, fantasmas, fantasma), the
       other articles of the same number, the other forms of an articulated
       preposition.  «cani / temi / baci» next to «fantasmi» gives itself
       away by mere resemblance. */
    // Las opciones de un ejercicio (js/rivales.js): formas que compiten.
    rivals: {
      // «i bambini → loro», pronoun of the subject: among the others of the subject
      own: { "d08-001": ["noi", "voi", "lui"] },
      gender: [["o", "a"], ["i", "e"]], me: /(^|[^a-zà-ÿ])(sono|sei|siamo|siete|ero|eri|eravamo|eravate|sarò|sarei|sarai|saresti|saremo|saremmo|sia|fossi|fossimo|essermi|mi sento|ci sentiamo)([^a-zà-ÿ]|$)/,
      endings: ["amente", "mente", "issimo", "issima", "a", "e", "i", "o"],
      infinitive: /(are|ere|ire|rre|arsi|ersi|irsi)$/, nounAfter: /^(un|uno|una|questo|questa|quel|quella|mio|mia|tuo|tua|suo|sua|senza|di|del|della|dello|al|alla|nel|nella|dal|dalla|col|sul|sulla|grande|grandi)$/,
      plural: function (n) { var s = n.slice(0, -1); return [s + "i", s + "e", s + "hi", s + "he"]; },
      pairs: [["non", "no"], ["mai", "più"], ["di", "a"], ["in", "a"], ["da", "di"], ["per", "da"], ["che", "cui"], ["qualche", "alcuni"], ["ogni", "tutti"], ["molto", "molti", "molta"], ["bene", "buono"], ["meglio", "migliore"], ["ci", "ne"], ["gli", "lo", "le"],
        ["però", "perciò"], ["quando", "mentre"], ["perché", "siccome"], ["ancora", "già"],
        ["me lo", "te lo", "ce lo", "ve lo", "se lo", "glielo"], ["me la", "te la", "ce la", "ve la", "se la", "gliela"], ["me li", "te li", "ce li", "ve li", "se li", "glieli"], ["me le", "te le", "ce le", "ve le", "se le", "gliele"],
        ["me ne", "te ne", "ce ne", "ve ne", "se ne", "gliene"], ["me l'", "te l'", "ce l'", "ve l'", "se l'", "gliel'"]],
      aux: [["essere", "avere"]],
      versus: { congiuntivo: ["presente"], congImperfetto: ["presente", "condizionale"], presente: ["congiuntivo", "congImperfetto"], condizionale: ["congImperfetto"], imperfetto: ["congImperfetto"], passatoRemoto: ["congImperfetto"], futuro: ["congImperfetto"] },
      sub: /(^|[^a-zà-ÿ])(che|se|chi|dove|quale|come|quando|cui|benché|perché|prima)([^a-zà-ÿ]|$)/,
      anchor: [[/(^|\s)(ieri|l'altro ieri|stamattina presto|anni fa|mesi fa|settimane fa|giorni fa|(anno|mese|estate|settimana) scors[oa]|da bambin[oaie]|da piccol[oaie]|da giovan[ei])(\s|[.,;:!?]|$)/, ["presente", "futuro"]],
        [/(^|\s)(domani|dopodomani|(anno|mese|estate|settimana) prossim[oa]|fra (un|una|due|tre|qualche) \S+)(\s|[.,;:!?]|$)/, ["imperfetto", "passatoRemoto"]],
        [/(^|\s)(adesso|in questo momento)(\s|[.,;:!?]|$)/, ["futuro", "passatoRemoto"]]],
      // «___ partire alle tre»: nada dice quién
      open: /^[^a-zà-ÿ]*((non|ma|e|poi|oggi|domani|ieri|adesso|stasera|stamattina|sempre|spesso|(dal|nel|dopo|prima|ogni|per|da|a|in|di|con|tra|fra|alle|la)( \S+){1,3}),? )?(non )?_{3,}/i,
      own: {
        "d16-002": ["vissuto", "vinto", "vide"], "d04-025": ["il ventesimo", "la venti", "nel venti"], "d17-012": ["mi sono preoccupato", "mi preoccupai"],
        // delante o detrás: con opciones, el lugar ya viene resuelto
        "s:r11-01b:b": ["Magari", "Figurati", "Boh"], "rf2-38-07": ["il giorno prima", "quel giorno", "ieri"],
        "d05-023": null, "d05-025": null, "d05-027": null, "d05-028": null
      },
      // tiempos que se toman uno por otro, y en una oración suelta pueden estar bien los dos
      swap: { presente: ["futuro"], futuro: ["presente", "futuroAnteriore"], imperfetto: ["passatoRemoto", "condizionale"],
              passatoRemoto: ["imperfetto"], condizionale: ["imperfetto", "futuro"], futuroAnteriore: ["futuro"], congiuntivo: ["congImperfetto"] },
      tenseWords: /presente|imperfetto|futuro|passato|condizionale|congiuntivo|imperativ|gerundi|particip|subjuntiv|condicional/i
    },
    // Columnas de las tablas de las lecciones que comentan la fila y no se
    // preguntan (lezione.js): el porqué, el registro (que tiene matices) y la
    // forma mala, que no se premia.
    commentCols: /^(ejemplos?|notas?|ojo( con)?|qué pasa|pista del español|dónde|no es|no significa|calco( a evitar| \(error\))?|diferencia|por qué|registro)$/i,
    distract: {
      artSg: ["il", "lo", "la", "l'", "un", "uno", "una", "un'"],
      artPl: ["i", "gli", "le"],
      prepArt: { a: ["al", "allo", "alla", "all'", "ai", "agli", "alle"],
                 di: ["del", "dello", "della", "dell'", "dei", "degli", "delle"],
                 da: ["dal", "dallo", "dalla", "dall'", "dai", "dagli", "dalle"],
                 in: ["nel", "nello", "nella", "nell'", "nei", "negli", "nelle"],
                 su: ["sul", "sullo", "sulla", "sull'", "sui", "sugli", "sulle"] },
      classes: [
        ["chi", "che", "cosa", "come", "dove", "quando", "quanto", "quanta", "quanti", "quante", "quale", "quali", "perché"],
        ["a", "di", "da", "in", "su", "con", "per", "tra"],
        ["lo", "la", "li", "le", "gli", "ne", "ci"],
        ["mi", "ti", "si", "ci", "vi"],
        ["io", "tu", "lui", "lei", "noi", "voi", "loro"],
        ["san", "santo", "santa", "sant'"], ["buon", "buono", "buona", "buon'"], ["bel", "bello", "bella", "bell'", "bei", "begli", "belle"],
        ["gran", "grande", "grand'", "grandi"],
        ["me", "te", "lui", "lei", "noi", "voi", "loro", "sé"],
        ["mio", "mia", "miei", "mie", "tuo", "tua", "tuoi", "tue", "suo", "sua", "suoi", "sue", "nostro", "nostra", "nostri", "nostre", "vostro", "vostra", "vostri", "vostre", "loro"],
        ["questo", "questa", "questi", "queste", "quel", "quello", "quella", "quei", "quegli", "quelle"],
        CONNECTORS,
        ["che", "cui", "chi", "il quale", "la quale"],
        ["niente", "nessuno", "mai", "più", "neanche", "affatto", "mica"],
        ["molto", "molta", "molti", "molte", "tanto", "troppo", "poco", "poca", "pochi", "poche"],
        ["sempre", "mai", "spesso", "già", "ancora", "appena", "ormai", "subito"]
      ],
      // words as good as the accepted one: never offered as a mistake
      same: [["ma", "però", "tuttavia"], ["quindi", "perciò", "dunque", "allora", "così", "pertanto"], ["niente", "nulla"],
             ["affatto", "mica"], ["molto", "tanto", "assai"], ["mentre", "invece"], ["tra", "fra"], ["comunque", "tuttavia"]],
      minLen: 2,
      variants: variants,
      glued: glued,
      // the word to transform in the stem: «fantasma → ___», «(parco)»
      baseRe: [/([a-zà-ù']+)\s*→/i, /\(([a-zà-ù']+)\)/i],
      // «(mamá)», «(amiga)»: a Spanish gloss is not the word to transform.
      glossRe: /[áéíóúñ]/,
      shapes: shapes
    },

    /* The words of the week (drills.js wordKind, wordTopic). */
    vocab: {
      same: [["ciao", "salve"], ["piacere", "molto piacere"], ["scusa", "scusi"], ["grazie", "grazie mille"]],
      adj: [/(at|ut|it)[oaie]$/, /(oso|osa|ivo|iva|ico|ica)$/],
      article: /^(il|lo|la|l'|i|gli|le)\s+/
    },

    /* Il percorso è l'asse del corso: ogni scena di frasi ha la sua
       settimana, così le frasi arrivano quando la grammatica che usano è già
       stata vista (le opinioni con congiuntivo dopo la settimana 26, non il
       primo giorno).  Used when the scene does not bring its own week. */
    sceneWeek: { ciao: 1, salva: 2, bar: 3, tavola: 4, giro: 5, casa: 6, lavoro: 7, negozi: 8,
                 reazioni: 9, ponti: 10, trappole: 12, chiacchiere: 14, cuore: 15, tempo: 19,
                 opinioni: 27, idee: 30, citazioni: 40, email: 42, dibattito: 44, aneddoto: 46, sportello: 48 },

    /* The traps of the lessons (lezione.js traps): how a word is cut out of
       the sentence, and what a Spanish speaker does to it. */
    traps: {
      tokenRe: /^([«"(]*)([A-Za-zÀ-ÿ']+)([.,;:!?»")]*)$/,
      word: trapWord
    },

    // Closed classes of the lessons' «Completá la regla» (lezione.js akin).
    classes: [["essere", "avere", "stare", "fare"], ["il", "lo", "la", "l'", "i", "gli", "le", "un", "uno", "una", "un'"],
              ["a", "di", "da", "in", "su", "con", "per", "tra", "fra"], ["io", "tu", "lui", "lei", "noi", "voi", "loro", "Lei"],
              ["mi", "ti", "si", "ci", "vi", "lo", "la", "li", "le", "gli", "ne"], ["che", "cui", "chi", "quale", "il quale"],
              ["presente", "imperfetto", "futuro", "condizionale", "congiuntivo", "passato prossimo", "passato remoto", "trapassato"]],

    /* The bank (banca.js): articles by the initial sound, articulated
       prepositions, plurals, agreement, the clinic of personal errors. */
    banca: {
      // Il livello del percorso decide cosa è alla portata: the last week of A1, A2, B1, B2.
      levels: [8, 18, 30, 42],
      // «¿Qué verbo va?» (banca.js): el par que confunde al hispanohablante
      // (sono andato / *ho andato, ho fame / *sono fame) y las oraciones que lo trabajan.
      verbPair: ["essere", "avere"],
      verbPairTags: ["essere_avere", "ausiliare_essere", "passato_prossimo", "participio_accordo", "riflessivi", "piacere"],
      // «¿Qué pronombre va?»: los átonos sueltos, delante del verbo o pegados al imperativo.
      clitics: ["lo", "la", "li", "le", "gli", "ne", "ci", "mi", "ti", "si", "vi"],
      soundOf: soundOf,
      defArt: defArt,
      indefArt: indefArt,
      // Irregular plurals change gender (il braccio → le braccia).
      pluralGender: function (n) { return n[1] === "m" && /a$/.test(n[2]) && !/a$/.test(n[0]) ? "f" : n[1]; },
      withArt: function (art, word) { return /'$/.test(art) ? art + word : art + " " + word; },
      invariable: "Invariable en plural.",
      verbNote: function (n) { return (n[6] || "") + (n[2] === "essere" ? " Pasado con essere." : ""); },
      artOptions: function (plural, ans) {
        var set = plural ? ["i", "gli", "le"] : ["il", "lo", "l'", "la"];
        if (!plural && ans !== "la") set = ["il", "lo", "l'", "la"];
        return set;
      },
      artWhy: function (word, g) {
        var s = soundOf(word);
        return s === "sz" ? "Empieza con s + consonante, z, gn o ps: lo / gli."
             : s === "v" ? "Empieza con vocal: l' (y gli en plural masculino)."
             : g === "m" ? "Masculino con consonante normal: il / i." : "Femenino: la / le.";
      },
      // Nouns that live in the singular (la fame, il sangue, i mesi): their
      // plural is grammar trivia, not something to drill.
      countable: function (n) {
        return !/singular/i.test(n[6] || "") &&
          !/^(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)$/.test(n[0]) &&
          !/^(fame|sete|sangue|salute|latte|frutta|pepe|sale|miele|ossigeno|pazienza|coraggio|fortuna|gente|roba|mezzanotte|mezzogiorno)$/.test(n[0]);
      },
      pluralNote: function (n) { return n[6] || ""; },
      preps: ["a", "di", "da", "in", "su"],
      contr: {
        a: { il: "al", lo: "allo", "l'": "all'", la: "alla", i: "ai", gli: "agli", le: "alle" },
        di: { il: "del", lo: "dello", "l'": "dell'", la: "della", i: "dei", gli: "degli", le: "delle" },
        da: { il: "dal", lo: "dallo", "l'": "dall'", la: "dalla", i: "dai", gli: "dagli", le: "dalle" },
        in: { il: "nel", lo: "nello", "l'": "nell'", la: "nella", i: "nei", gli: "negli", le: "nelle" },
        su: { il: "sul", lo: "sullo", "l'": "sull'", la: "sulla", i: "sui", gli: "sugli", le: "sulle" }
      },
      genericAdj: ["nuovo", "vecchio", "bello", "grande", "piccolo", "bianco", "rosso", "nero",
                   "giallo", "verde", "azzurro", "caro", "economico", "moderno", "antico",
                   "pulito", "sporco", "famoso", "italiano", "lungo", "corto", "pesante",
                   "leggero", "comodo", "elegante", "semplice", "strano", "perfetto", "pieno", "vuoto"],
      concrete: { casa: 1, "città": 1, vestiti: 1, cibo: 1, viaggio: 1, negozi: 1, tecnologia: 1, scuola: 1 },
      // The nouns that teach most: an article by sound (lo, l'), or a note.
      special: function (n) { return soundOf(n[0]) !== "c" || !!n[6]; },
      kinds: ["art", "art", "pl", "prep", "agr"],
      // The subject pronoun can be left out: «Io parlo» = «Parlo».
      subject: /^(Io|Tu|Lui|Lei|Noi|Voi|Loro) (.+)$/,
      // Which exercises cure which error.
      cure: {
        ausiliare: { tags: ["passato_prossimo", "ausiliare_essere"], err: ["ausiliare", "participio_accordo"] },
        participio_accordo: { tags: ["participio_accordo", "ausiliare_essere"], err: ["participio_accordo", "ausiliare"] },
        a_personale: { tags: ["a_personale"], err: ["a_personale"] },
        preposizione: { tags: ["preposizioni", "preposizioni_articolate", "da_tempo"], err: ["preposizione", "preposizione_articolata"], forms: "prep" },
        preposizione_articolata: { tags: ["preposizioni_articolate"], err: ["preposizione_articolata", "preposizione"], forms: "prep" },
        articolo: { tags: ["articoli"], err: ["articolo", "articolo_possessivo"], forms: "art" },
        articolo_possessivo: { tags: ["possessivi"], err: ["articolo_possessivo"] },
        genere: { tags: ["articoli", "accordo"], err: ["genere", "accordo"], forms: "art" },
        accordo: { tags: ["accordo", "plurali"], err: ["accordo", "genere", "plurale"], forms: "agr" },
        plurale: { tags: ["plurali"], err: ["plurale"], forms: "pl" },
        persona_verbale: { tags: ["presente"], err: ["persona_verbale"] },
        tempo_verbale: { tags: ["imperfetto_vs_pp", "futuro", "imperfetto"], err: ["tempo_verbale"] },
        irregolare: { tags: ["presente", "passato_prossimo"], err: ["irregolare"] },
        congiuntivo: { tags: ["congiuntivo_presente", "congiuntivo_imperfetto"], err: ["congiuntivo"] },
        condizionale: { tags: ["condizionale"], err: ["condizionale"] },
        periodo_ipotetico: { tags: ["periodo_ipotetico"], err: ["periodo_ipotetico", "condizionale"] },
        pronome: { tags: ["pronomi_diretti", "pronomi_indiretti", "pronomi_combinati"], err: ["pronome", "posizione_pronome"] },
        posizione_pronome: { tags: ["pronomi_diretti", "pronomi_combinati"], err: ["posizione_pronome", "pronome"] },
        ci_ne: { tags: ["ci", "ne"], err: ["ci_ne"] },
        parola_spagnola: { tags: ["lessico"], err: ["parola_spagnola", "falso_amico"], vocab: true },
        falso_amico: { tags: ["falsi_amici"], err: ["falso_amico"], vocab: true },
        lessico: { tags: ["lessico"], err: ["lessico"], vocab: true },
        doppie: { err: ["doppie", "ortografia"], vocab: true },
        accento: { err: ["accento"], vocab: true },
        ortografia: { err: ["ortografia", "doppie"], vocab: true },
        comparativo: { tags: ["comparativi", "superlativi"], err: ["comparativo"] },
        piacere: { tags: ["piacere"], err: ["piacere"] },
        ordine: { tags: ["pronomi_diretti", "connettivi"], err: ["ordine", "posizione_pronome"] },
        parola_mancante: { tags: ["articoli", "preposizioni", "ci", "ne"], err: ["articolo", "preposizione", "ci_ne"] },
        parola_in_piu: { tags: ["a_personale", "articoli", "possessivi"], err: ["a_personale", "articolo_possessivo"] }
      }
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
