/*
 * Δρόμος C1 — las reglas del griego moderno que usa el núcleo (LANG.rules):
 * la corrección, cómo suena una palabra escrita (la ayuda de lectura de las
 * primeras semanas), el guardado, los rangos y las medallas, los
 * distractores de los ejercicios, las trampas de las lecciones y el banco.
 *
 * El paquete no trae todavía conjugador, diagnóstico ni banco griegos; lo
 * que el núcleo les pide a esas piezas queda acá con lo justo, para que
 * crezca cuando lleguen.
 */
(function (root) {
  "use strict";

  var LANG = root.LANG = root.LANG || {};

  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }

  /* ------------------------------------------------------ guardado */

  function migrateSyllabus(s) {
    if (isObj(s) && !s.syllabusV) s.syllabusV = 1;
    return s;
  }

  /* ------------------------------------------------------ cómo suena */

  /* Una palabra griega escrita con las letras del castellano, para leerla
     las primeras semanas: «καλημέρα» → «kaliméra».  La tilde va donde va el
     acento griego (que marca la sílaba fuerte, como la nuestra).  Las
     convenciones son las de la lección 1: γ = g suave (la de «lago»; «y»
     delante de e, i), δ = d suave (la de «nada»), θ = «th» (la z de
     Madrid), χ = j, ζ = z con zumbido, β = v, y los dígrafos (ου = u,
     αι = e, ει = οι = i, μπ = b, ντ = d, γκ = g, αυ/ευ = av/af, ev/ef). */
  var ACUTE = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };
  var VOWEL = { "α": "a", "ε": "e", "η": "i", "ι": "i", "ο": "o", "υ": "i", "ω": "o" };
  var CONS = { "β": "v", "γ": "g", "δ": "d", "ζ": "z", "θ": "th", "κ": "k", "λ": "l", "μ": "m", "ν": "n", "ξ": "x",
               "π": "p", "ρ": "r", "σ": "s", "ς": "s", "τ": "t", "φ": "f", "χ": "j", "ψ": "ps" };
  var VOICELESS = { "θ": 1, "κ": 1, "ξ": 1, "π": 1, "σ": 1, "ς": 1, "τ": 1, "φ": 1, "χ": 1, "ψ": 1 };
  // one letter, split: the base, whether it carries the accent, whether a diaeresis
  function parts(ch) {
    var d = ch.normalize("NFD");
    return { b: d[0], acc: d.indexOf("\u0301") > 0, dia: d.indexOf("\u0308") > 0 };
  }
  // the sound that starts at cs[j] is e or i (ε, η, ι, υ, and αι, οι as digraphs)
  function frontAt(cs, j) {
    var c = cs[j], nx = cs[j + 1];
    if (!c) return false;
    if (c.b === "ε" || c.b === "η" || c.b === "ι" || c.b === "υ") return true;
    return (c.b === "α" || c.b === "ο") && !c.acc && !!nx && nx.b === "ι" && !nx.dia;
  }
  function soundWord(word) {
    var cs = Array.prototype.map.call(word.toLowerCase().normalize("NFC"), parts), out = "", n = cs.length;
    for (var i = 0; i < n; i++) {
      var c = cs[i], nx = cs[i + 1], b = c.b, nb = nx && !nx.dia ? nx.b : "";
      var two = b + nb, acc = c.acc || (nx && nx.acc && !nx.dia), v = null, skip = 0;
      // vowel digraphs (never when the second letter has a diaeresis: «αϊ» is a-i)
      // (nor when the first one carries the accent: «τσάι» is tsá-i)
      if (c.acc) { /* no digraph */ }
      else if (two === "ου") { v = "u"; skip = 1; }
      else if (two === "αι") { v = "e"; skip = 1; }
      else if (two === "ει" || two === "οι" || two === "υι") { v = "i"; skip = 1; }
      if ((two === "αυ" || two === "ευ" || two === "ηυ") && !c.acc) {
        // αυ / ευ: «av», «ev» before a vowel or a voiced consonant; «af», «ef» before a voiceless one or at the end
        var after = cs[i + 2] ? cs[i + 2].b : "";
        out += (nx.acc ? ACUTE[VOWEL[b]] : VOWEL[b]) + (!after || VOICELESS[after] ? "f" : "v");
        i++; continue;
      }
      if (v) { out += acc ? ACUTE[v] : v; i += skip; continue; }
      if (VOWEL[b]) { v = VOWEL[b]; out += c.acc ? ACUTE[v] : v; continue; }
      // consonant digraphs
      // μπ, ντ, γκ: b, d, g at the start; inside the word, with a light nasal
      // (πέντε → pénde), except in words that also start with it (μπαμπάς → babás)
      // after another consonant, without the nasal (καρμπόν → karbón); before a
      // voiceless consonant only the nasal is left (Πέμπτη → pémti); and before
      // the sounds e, i the g is written «gu», as in Spanish (γκέτο → guéto)
      var after2 = cs[i + 2] ? cs[i + 2].b : "";
      if (two === "ντ" && (after2 === "σ" || after2 === "ζ")) { out += "n"; continue; }   // ν + τσ, τζ (κοντσέρτο)
      if (two === "μπ" || two === "ντ" || two === "γκ") {
        var plain = { "μπ": "b", "ντ": "d", "γκ": "g" }[two], nasal = { "μπ": "m", "ντ": "n", "γκ": "n" }[two];
        var first = i === 0 || (n > 1 && cs[0].b + cs[1].b === two) || !!CONS[cs[i - 1].b];
        if (VOICELESS[after2]) out += first ? CONS[nb] : nasal + (two === "γκ" ? "k" : "");
        else out += (first ? "" : nasal) + plain + (two === "γκ" && frontAt(cs, i + 2) ? "u" : "");
        i++; continue;
      }
      if (two === "γγ") { out += "ng" + (frontAt(cs, i + 2) ? "u" : ""); i++; continue; }
      if (two === "γχ") { out += "nj"; i++; continue; }
      if (two === "τσ" || two === "τς") { out += "ts"; i++; continue; }
      if (two === "τζ") { out += "dz"; i++; continue; }
      if (b === nb && CONS[b]) { continue; }                      // double consonant: one sound
      if (b === "γ") {
        // γι / γει / γυ + vowel, unstressed: the i is only a «y» (γιατί → yatí, γεια → ya)
        var len = two === "γε" && cs[i + 2] && cs[i + 2].b === "ι" && !cs[i + 2].dia ? 2 : (nb === "ι" || nb === "υ" || nb === "η") ? 1 : 0;
        var stressed = len && (cs[i + 1].acc || (len === 2 && cs[i + 2].acc));
        if (len && !stressed && cs[i + 1 + len] && VOWEL[cs[i + 1 + len].b]) { out += "y"; i += len; continue; }
        // before the sounds e, i: «y» (γέρος → yéros, γυναίκα → yinéka)
        var third = cs[i + 2] && !cs[i + 2].dia ? cs[i + 2].b : "";
        var front = nb === "ε" || nb === "ι" || nb === "η" || nb === "υ" || ((nb === "α" || nb === "ο") && third === "ι" && !cs[i + 1].acc);   // γάιδαρος → gáidaros
        out += front ? "y" : "g"; continue;
      }
      if (b === "σ" && (nb === "β" || nb === "γ" || nb === "δ" || nb === "μ")) { out += "z"; continue; }   // σμ = zm (κόσμος)
      if (CONS[b]) { out += CONS[b]; continue; }
      out += word[i] || "";
    }
    // one syllable: no written accent in Spanish (πού → pu, πώς → pos, ή → i)
    var vs = out.replace(/gu(?=[eiéí])/g, "g").match(/[aeiouáéíóú]/g);
    if (vs && vs.length === 1) out = out.replace(/[áéíóú]/, function (x) { return "aeiou"["áéíóú".indexOf(x)]; });
    return out;
  }
  // The few words that are not said as they are written.
  var SOUND_AS = { "συγγνώμη": "signómi" };
  function sound(text) {
    return String(text == null ? "" : text).replace(/[\u0370-\u03ff\u1f00-\u1fff]+/g, function (w) {
      return SOUND_AS[w.toLowerCase()] || soundWord(w);
    }).replace(/;/g, "?");
  }

  /* ------------------------------------------------------ distractores */

  // Plurals a learner makes: the -s of Spanish, the singular left as it is.
  function pluralTraps(w) {
    var out = [w + "ς"];
    if (/ος$/.test(w)) out.push(w.replace(/ος$/, "ες"), w.replace(/ος$/, "α"));
    else if (/α$/.test(w)) out.push(w.replace(/α$/, "ας"), w.replace(/α$/, "οι"));
    else if (/η$/.test(w)) out.push(w.replace(/η$/, "ης"), w.replace(/η$/, "οι"));
    else if (/ο$/.test(w)) out.push(w.replace(/ο$/, "οι"), w.replace(/ο$/, "ες"));
    else if (/ι$/.test(w)) out.push(w + "α", w.replace(/ι$/, "ες"));
    return out.filter(function (x) { return x !== w; });
  }
  function glued() { return []; }

  function strip(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC"); }

  // The word in the stem, left unchanged or with a learner's plural; the
  // answer without its accent.
  function shapes(ans, low, base, push) {
    if (base && base.toLowerCase() !== low) { push(base); pluralTraps(base.toLowerCase()).forEach(push); }
    var bare = strip(low);
    if (bare !== low) push(bare);
  }

  /* ------------------------------------------------------ trampas */

  /* Trap versions of a right sentence: the errors a Spanish speaker makes
     in Greek — the article of another gender or without its case, the
     forms of είμαι and έχω of another person, the accent lost, the
     negation of Spanish.  week: only what has been taught by then (the
     articles from week 3, the accusative from week 5). */
  var ART = { "ο": ["η", "το"], "η": ["ο", "το"], "το": ["ο", "η"] };
  var ACC = { "τον": "ο", "την": "η", "έναν": "ένας" };
  var INDEF = { "ένας": ["μία", "ένα"], "μία": ["ένας", "ένα"], "μια": ["ένας", "ένα"], "ένα": ["ένας", "μία"] };
  var EIMAI = { "είμαι": "είσαι", "είσαι": "είναι", "είμαστε": "είστε", "είστε": "είμαστε" };
  var ECHO = { "έχω": "έχει", "έχεις": "έχω", "έχει": "έχω", "έχουμε": "έχετε", "έχετε": "έχουμε", "έχουν": "έχει" };
  var GREEK = "\u0370-\u03ff\u1f00-\u1fff";

  function trapWord(c) {
    var low = c.low, i = c.i, toks = c.toks, week = c.week, safe = c.safe, rnd = c.rnd, put = c.put;
    var next = (toks[i + 1] || "").replace(new RegExp("[^" + GREEK + "]", "g"), "");
    if (week >= 3 && ART[low] && next && !safe) put(ART[low][Math.floor(rnd() * 2)]);
    if (week >= 3 && INDEF[low] && next && !safe) put(INDEF[low][Math.floor(rnd() * 2)]);
    if (week >= 5 && ACC[low] && next && !safe) put(ACC[low]);
    if (!safe && EIMAI[low]) put(EIMAI[low]);
    if (!safe && week >= 4 && ECHO[low]) put(ECHO[low]);
    // the accent lost: always an error (every word of two syllables has one)
    if (strip(low) !== low && low.length > 3) put(strip(low));
    if (low === "δεν" && !safe) put("όχι");
  }

  /* ------------------------------------------------------ banco */

  function defArt(word, g, plural) { return plural ? (g === "n" ? "τα" : "οι") : g === "m" ? "ο" : g === "f" ? "η" : "το"; }
  function indefArt(word, g, plural) { return plural ? "" : g === "m" ? "ένας" : g === "f" ? "μία" : "ένα"; }

  // The closed words: articles, pronouns, είμαι and έχω.  A slip on them is grammar.
  // Los verbos en -άω que también van en -ώ (la raíz, sin tildes: orden.js)
  var B1V = {}; "ξυπν μιλ αγαπ ρωτ απαντ συναντ περπατ κρατ ξεκιν σταματ τηλεφων πειν διψ βοηθ χτυπ πετ πουλ κολυμπ τραγουδ γελ ξεχν περν κοιτ ακουμπ γυρν σπουδ".split(" ").forEach(function (w) { B1V[w] = 1; });
  // Una palabra, dos escrituras (sin tildes y con σ por ς: orden.js)
  var DOBLES = [["χθεσ", "χτεσ", "εχθεσ", "εχτεσ"], ["αν", "εαν"], ["επτα", "εφτα"], ["οκτω", "οχτω"], ["ντοματα", "τοματα"], ["ντοματεσ", "τοματεσ"], ["εννια", "εννεα"], ["συγγνωμη", "συγνωμη"], ["καμια", "καμμια"], ["αυγο", "αβγο"], ["αυγα", "αβγα"], ["πηγαινω", "παω"], ["πηγαινεισ", "πασ"], ["πηγαινει", "παει"], ["πηγαινουμε", "παμε"], ["πηγαινετε", "πατε"], ["πηγαινουν", "πανε", "παν"]];
  var OTRA_TILDE = {};
  "άλλα αλλά έμενα εμένα γέρος γερός δίκη δική δουλεία δουλειά θέα θεά κάνεις κανείς μέτρο μετρό ποσό πόσο ποτέ πότε οποία όποια οποίος όποιος οπότε όποτε πάρα παρά φιλία φιλιά φορά φόρα χρονιά χρόνια τζάμι τζαμί τέλεια τελεία νόμος νομός".split(" ").forEach(function (w) { OTRA_TILDE[w.replace(/ς/g, "σ")] = 1; });
  var CLOSED = {};
  ("ο η το οι τα τον την του της των τους τις ένας μία μια ένα έναν ενός μιας " +
   "εγώ εσύ αυτός αυτή αυτό εμείς εσείς αυτοί αυτές αυτά με σε μου σου μας σας " +
   "είμαι είσαι είναι είμαστε είστε έχω έχεις έχει έχουμε έχετε έχουν δεν μην να θα")
    .split(" ").forEach(function (w) { CLOSED[sigma(w)] = 1; });
  // What is left after the common stem when the difference is an ending:
  // without accents and with σ for ς (grade.norm has already changed it).
  var ENDING = /^(|σ|ν|ω|ει|εισ|α|ασ|εσ|ε|η|ησ|ο|οσ|ου|οι|ων|ουσ|ουμε|ετε|ουν|ουνε|ειτε|αω|αει|αμε|ατε|ανε|αν|ι|ια|ιου|ιων|εισα|ομαι|εσαι|εται|ομαστε|εστε|ονται|ουμαι|εισαι|ειται|ουνται)$/;
  /* Una vez o seguido (semanas 11, 21 y 22): γράφω / γράψω, έμενα / έμεινα,
     μιλούσα / μίλησα.  Cambiar un tema por el otro dice otra cosa: es
     gramática y no un dedo que se fue, aunque sea una sola letra.  Llegan sin
     acentos y con σ por ς. */
  var FIN = "(ω|εισ|ει|ουμε|ετε|τε|ουνε?|α|εσ|ε|αμε|ατε|ανε?)";
  var TEMAS = { "ζ σ": 1, "ζ ξ": 1, "φ ψ": 1, "β ψ": 1, "π ψ": 1, "πτ ψ": 1, "υ ψ": 1, "χ ξ": 1, "γ ξ": 1, "κ ξ": 1, "χν ξ": 1, "ν σ": 1 };
  var RAROS = [["μεν", "μειν"], ["φευγ", "φυγ"], ["παιρν", "παρ"], ["στελν", "στειλ"], ["φερν", "φερ"], ["μαθαιν", "μαθ"], ["πεθαιν", "πεθαν"]];
  var A_UNO = new RegExp("^(.{2,})[ηαε]σ" + FIN + "$"), A_SEG = /^(.{2,}?)(αω|ασ|αει|α|αμε|ατε|ανε?|ουνε?|ω|ουσα|ουσεσ|ουσε|ουσαμε|ουσατε|ουσανε?)$/;
  function otroTema(a, b) {
    var i = 0, j = 0, m, n;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    var x = a.slice(i, a.length - j), y = b.slice(i, b.length - j);
    if (i >= 2 && (TEMAS[x + " " + y] || TEMAS[y + " " + x]) && new RegExp("^" + FIN + "$").test(a.slice(a.length - j))) return true;
    if (RAROS.some(function (r) { return a.replace(r[0], r[1]) === b && a !== b || b.replace(r[0], r[1]) === a && a !== b; })) return true;
    return [[a, b], [b, a]].some(function (p) { m = A_UNO.exec(p[0]); n = A_SEG.exec(p[1]); return !!m && !!n && m[1] === n[1]; });
  }
  function sola(w) { return sigma(w).replace(/^[«»"'(]+|[«»"'(),.;:!·…]+$/g, ""); }
  function sigma(w) { return String(w).replace(/ς/g, "σ"); }
  // no accents, and the two spellings of a word as one (αδελφός / αδερφός,
  // φθηνός / φτηνός, χθες / χτες, επτά / εφτά, συγγνώμη / συγνώμη)
  function llana(w) {
    return sigma(w).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/(.)\1/g, "$1")
      .replace(/αδερφ/, "αδελφ").replace(/φτην/, "φθην").replace(/^χτε/, "χθε").replace(/εφτα/, "επτα").replace(/οχτ/, "οκτ").replace(/^κι$/, "και");
  }

  /* ------------------------------------------------------ el color del género */

  /* El género en griego, con color (colores.js y app.js genderPaint): el
     artículo y lo que lo sigue hasta el sustantivo.  Los sustantivos salen de
     las palabras del curso (ο δρόμος, η πόλη, το παιδί) y se reconocen en
     cualquier caso por su raíz; de los que no están, solo se pinta lo que el
     artículo asegura.  τον, την, το, τα, τις, τους, του y της también son
     pronombres (τον βλέπω, το σπίτι του): sin un sustantivo conocido detrás,
     no se pintan. */
  var E_LEX = {};
  var E_ART = { "ο": "m", "η": "f", "το": "n", "τον": "m", "την": "f", "τη": "f", "του": "mn", "της": "f", "οι": "mf", "τα": "n", "τους": "m", "τις": "f", "των": "mfn",
                "στον": "m", "στην": "f", "στη": "f", "στο": "n", "στους": "m", "στις": "f", "στα": "n", "ένας": "m", "έναν": "m", "ένα": "n", "ενός": "mn", "μια": "f", "μία": "f", "μιας": "f" };
  // never a pronoun: the gender is sure even with a noun the course does not teach
  var E_SEG = { "ο": 1, "η": 1, "στον": 1, "στην": 1, "στη": 1, "στο": 1, "στους": 1, "στις": 1, "στα": 1, "ένας": 1 };
  // how a word that agrees can end after each article
  var E_FIN = { "ο": /(ς|ων|υ)$/, "η": /[ηαωυ]$/, "το": /([οιυαω]|[οω]ς|ν)$/, "τον": /[οαηεω]ν?$/, "την": /[ηαωο]$/, "τη": /[ηαωο]$/, "του": /(ου|η|α|ος|ους|εα)$/, "της": /ς$/, "οι": /(οι|ες|εις)$/, "τα": /[αη]$/,
                "τους": /(ους|ες|εις)$/, "τις": /(ες|εις|ους)$/, "των": /ων$/ };
  E_FIN["στον"] = E_FIN["έναν"] = E_FIN["τον"]; E_FIN["στην"] = E_FIN["στη"] = E_FIN["μια"] = E_FIN["μία"] = E_FIN["την"]; E_FIN["στο"] = E_FIN["ένα"] = E_FIN["το"];
  E_FIN["στους"] = E_FIN["τους"]; E_FIN["στις"] = E_FIN["τις"]; E_FIN["στα"] = E_FIN["τα"]; E_FIN["ένας"] = E_FIN["ο"]; E_FIN["ενός"] = E_FIN["του"]; E_FIN["μιας"] = E_FIN["της"];
  // words that never go between an article and its noun
  var E_NO = { "και": 1, "κι": 1, "που": 1, "να": 1, "δεν": 1, "δε": 1, "μην": 1, "θα": 1, "αλλά": 1, "ότι": 1, "πως": 1, "όταν": 1, "αν": 1, "ή": 1, "από": 1, "για": 1, "με": 1, "σε": 1, "ως": 1, "προς": 1, "μέχρι": 1, "χωρίς": 1,
               "είναι": 1, "ήταν": 1, "έχει": 1, "έχω": 1, "έχουν": 1, "είχε": 1, "μου": 1, "σου": 1, "μας": 1, "σας": 1, "όμως": 1, "γιατί": 1, "ακόμα": 1, "πάνω": 1, "κάτω": 1, "μέσα": 1, "έξω": 1, "τώρα": 1, "πολύ": 1, "λοιπόν": 1 };
  var E_LABEL = { m: "masculino", f: "femenino", n: "neutro" };
  var E_END = ["ματος", "ματων", "ματα", "μα", "αδες", "αδων", "εων", "εις", "εας", "εα", "εις", "ους", "ος", "ου", "οι", "ων", "ιας", "ιες", "ας", "ες", "ης", "ια", "ιου", "ιων", "ο", "ε", "α", "η", "ι", "υ", "ω", "ς", ""];
  function eSin(w) { return String(w || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function eRaices(w) {
    var s = eSin(w), out = [];
    E_END.forEach(function (e) { if (s.length - e.length >= 3 && s.slice(s.length - e.length) === e) { var r = s.slice(0, s.length - e.length); if (out.indexOf(r) < 0) out.push(r); } });
    return out;
  }
  var E_ART1 = { "ο": "m", "η": "f", "το": "n" };
  function eAdd(art, noun) {
    var g = E_ART1[art], r = eRaices(noun)[0];
    if (!g || !r || /\s/.test(noun)) return;
    // the root of the noun as the dictionary gives it: one ending off, the longest
    var x = E_LEX[r] || (E_LEX[r] = {});
    x[g] = 1;
  }
  // nouns of the lessons and the readings that are not in the words of a week
  var E_MAS = {
    "ο": "άντρας άγιος άνθρωπος έμπορος ένοικος ήχος αδερφός αξιωματικός αρχιεπίσκοπος αστρονόμος αυστριακός βορράς βρετανός γερμανός γάλλος δήμαρχος διαγωνισμός εβραίος επιβάτης εθελοντής θεός ιδιοκτήτης ιδιώτης καπνός καταναλωτής κεφτές κομμουνισμός κουβανός κορονοϊός λαός λογοκριτής λοιμός μέτοικος μουσουλμάνος ναός νότος οθωμανός οικονομολόγος οργανωτής ουρανός παππούς πειρασμός πραξικοπηματίας πρόγονος πυροσβέστης σταυρός στρατηγός ταχυδρόμος τσάρος φάκελος φιλόσοφος φοίνικας χάρτης χριστιανός έφεδρος είλωτας αθηναίος σπαρτιάτης πέρσης έλληνας τούρκος αιγύπτιος αμερικανός μακεδόνας βενετός άγγλος ιούνιος μάιος μήλιος σύντροφος φίλος",
    "η": "γυναίκα ιδέα ίωση αγελάδα αλήθεια αλογόμυγα άμβλωση αξία απεργία απογραφή απόδραση αρρώστια αστυνομία αυτοκρατορία βάρκα βαθμίδα βασιλεία βασιλόπιτα βολτίτσα βόμβα γειτονιά γέννηση γερουσία γιαγιά γλυπτική δεκαετία δημοκρατία διάψευση δικτατορία δουλειά εκλογή ελευθερία εξουσία επίβλεψη επίσκεψη επιβάτισσα επιβεβαίωση επιληψία ευλογιά ημέρα θητεία ιστορία κάμερα κοινωνία κουβέντα κυρία λίστα λεωφόρος μέλισσα μελέτη μηχανή μουσική νύχτα ντομάτα οδός οικογένεια ομάδα οργάνωση ουδετερότητα πανδημία παράσταση παρουσία παρτιτούρα περίπτωση περιουσία πέτρα πλατεία πολυκατοικία προϋπόθεση σελίδα σημείωση σκέψη σκόνη σούπα σπουδή συκιά συμφωνία σχολή τράπουλα τρύπα υποτροφία φιλοσοφία φωνή φωτογραφία χρονιά ψείρα θάλασσα πόλη χώρα",
    "το": "παιδί άλμα αγγούρι αεροπλάνο αμπέλι αντίτυπο απόκτημα αρχείο ασανσέρ αστέρι διάστημα δολάριο ζάρι ζώο θέμα ινστιτούτο κάγκελο κέντρο κώνειο καθεστώς καφεδάκι καφενείο κομμάτι κουδούνι κριτήριο λεφτό λυχνάρι μάθημα μέτρο μαγαζί μείγμα μεσάνυχτο μετρό μηδέν μπαρ νοικοκυριό νόμπελ ορφανοτροφείο όνειρο όριο πέσο πάτωμα παλάτι πανό πηγάδι πιθάρι πρόβλημα πρόσωπο πρότυπο ρήμα ρούχο ρόπαλο σίδερο σακάκι σιτάρι σκουπίδι σπέρμα στεφάνι στοιχείο συμπόσιο σφυρί σύστημα τάβλι τεύχος τηλέφωνο τηλεγράφημα τρένο τρίκυκλο τρόφιμο τσιγάρο φαγητό φορτηγό χαρτί χελιδόνι χιλιόμετρο χρήμα χρώμα χτύπημα χωράφι ψάρεμα ευρώ φως σπίτι"
  };
  function eLearn(course) {
    Object.keys(E_MAS).forEach(function (a) { E_MAS[a].split(" ").forEach(function (w) { eAdd(a, w); }); });
    ((course && course.weeks) || []).forEach(function (w) {
      (w.vocab || []).forEach(function (v) {
        String(v[0]).split(/\s*\/\s*/).forEach(function (one) { var m = /^(ο|η|το)\s+([\u0370-\u03ff\u1f00-\u1fff]+)$/.exec(one.trim()); if (m) eAdd(m[1], m[2]); });
      });
    });
    return Object.keys(E_LEX).length;
  }
  // The gender of a noun of the course among those its article allows, or null.
  function eOf(art, noun) {
    var ok = E_ART[art] || "", g = {}, n = 0;
    eRaices(noun).forEach(function (r) { Object.keys(E_LEX[r] || {}).forEach(function (k) { if (ok.indexOf(k) >= 0 && !g[k]) { g[k] = 1; n++; } }); });
    // ο φίλος and η φίλη have the same root: «οι φίλοι» is the masculine one
    if (n === 2 && g.m && ok === "mf" && /οι$/.test(eSin(noun))) return "m";
    return n === 1 ? Object.keys(g)[0] : null;
  }
  var E_PREP = { "από": 1, "για": 1, "με": 1, "χωρίς": 1, "μέχρι": 1, "ως": 1, "προς": 1, "κατά": 1, "μετά": 1, "σαν": 1, "σε": 1 };
  // «τον Αύγουστο», «την Κυριακή»: the accusative of time, with no preposition
  var E_TIEMPO = /^(ιανουαρι|φεβρουαρι|μαρτι|απριλι|μαι|ιουνι|ιουλι|αυγουστ|σεπτεμβρι|οκτωβρι|νοεμβρι|δεκεμβρι|δευτερ|τριτη|τεταρτη|πεμπτη|παρασκευ|σαββατ|κυριακ|χειμων|καλοκαιρ|ανοιξ|φθινοπωρ|χρον|μηνα|βδομαδ|εβδομαδ|νυχτ|μερα|ημερα|ωρα|φορα|αιωνα|εποχη|βραδυ|πρωι|απογευμα|μεσημερ)/;
  function ePorque(art, g, prev, noun) {
    var h = E_LABEL[g] + " · ", a = eSin(art);
    if (noun && /^(τον|την|τη|το|τους|τις|τα)$/.test(a) && !E_PREP[prev] && E_TIEMPO.test(eSin(noun))) return h + (/^(τον|την|τη|τους|τις)$/.test(a) ? "acusativo de tiempo: cuándo, si no es lo que recibe la acción" : "igual en nominativo y en acusativo");
    if (/^στ/.test(a)) return h + "acusativo, porque va con «σε» (" + art + " = σε + " + art.slice(1) + ")";
    if (/^(του|της|των|ενος|μιας)$/.test(a)) return h + "genitivo: de quién";
    if (E_PREP[prev] && !/^(ο|η|οι|ενας)$/.test(a)) return h + "acusativo, porque va después de «" + prev + "»";   // («μετά ο Σόλων…»: ahí μετά es «después», y no manda)
    if (/^(ο|η|οι|ενας)$/.test(a)) return h + "nominativo: quién lo hace o qué es";
    if (/^(τον|την|τη|τους|τις|εναν)$/.test(a)) return h + "acusativo: lo que recibe la acción";
    return h + "igual en nominativo y en acusativo";
  }
  function eCaso(art, prev) {
    var a = eSin(art);
    if (/^(ο|η|οι|ενας)$/.test(a)) return "nom";
    if (/^στ/.test(a) || E_PREP[prev] || /^(τον|την|τη|τους|τις|εναν)$/.test(a)) return "ak";
    if (/^(του|της|των|ενος|μιας)$/.test(a)) return "gen";
    return "";
  }
  /* Leer eligiendo (eligiendo.js): ο o τον, η o την (quién hace, quién recibe)
     y στον o στην (el género de lo que sigue). */
  var E_OTRO = { "ο": "τον", "τον": "ο", "η": "την", "την": "η", "τη": "η", "οι": "τους", "τους": "οι", "τις": "οι", "στον": "στην", "στην": "στον", "στη": "στον", "στο": "στη", "στους": "στις", "στις": "στους", "ένας": "έναν", "έναν": "ένας" };
  function eElegir(t, week) {
    var out = [];
    if (week < 6) return out;
    eMarks(t).forEach(function (m) {
      var a = m.art.toLowerCase(), mal = m.noun && E_OTRO[a];
      if (!mal || (a === "οι" && m.c !== "m")) return;
      out.push({ at: m.at, len: m.art.length, bien: m.art, mal: m.art === a ? mal : mal.charAt(0).toUpperCase() + mal.slice(1), why: m.why + "." });
    });
    return out;
  }
  function eMarks(texto) {
    var t = String(texto || ""), ws = [], out = [], m, re = /[\u0370-\u03ff\u1f00-\u1fff]+/g;
    while ((m = re.exec(t))) ws.push({ w: m[0], low: m[0].toLowerCase(), at: m.index, end: m.index + m[0].length });
    var junto = function (i) { return ws[i + 1] && /^[ \u00a0]+$/.test(t.slice(ws[i].end, ws[i + 1].at)); };
    for (var i = 0; i < ws.length; i++) {
      var art = ws[i].low, g = null, last = -1, k = i;
      if (!E_ART[art]) continue;
      // «Η» in capitals and «ή» (or) are not the same word: ή has its accent
      while (k < i + 3 && junto(k)) {
        k++;
        var w = ws[k];
        if (E_ART[w.low] || E_NO[w.low]) break;
        // «το γράφει»: a verb, however much it looks like το γραφείο
        if (/ει$/.test(eSin(w.low)) && !/^(τις|τους|οι|στις|στους)$/.test(art)) break;
        var name = /^[\u0391-\u03ab\u0386-\u038f]/.test(w.w), sure = eOf(art, w.low);
        if (sure && E_FIN[art].test(eSin(w.low))) { g = sure; last = k; break; }
        if (!E_FIN[art].test(eSin(w.low))) break;
        // a name (ο Νίκος, στην Αθήνα): the article says it
        if (name && E_ART[art].length === 1) { g = E_ART[art]; last = k; break; }
        if (E_SEG[art] && last < 0) { g = E_ART[art]; last = k; }
      }
      if (!g) { if (E_SEG[art] && junto(i) && !E_ART[ws[i + 1].low]) out.push({ at: ws[i].at, len: ws[i].w.length, art: ws[i].w, c: E_ART[art], k: eCaso(art, i ? ws[i - 1].low : ""), w: ws[i].w, why: ePorque(art, E_ART[art], i ? ws[i - 1].low : "") }); continue; }
      out.push({ at: ws[i].at, len: ws[last].end - ws[i].at, art: ws[i].w, noun: ws[last].w, c: g, k: eCaso(art, i && junto(i - 1) ? ws[i - 1].low : ""), w: t.slice(ws[i].at, ws[last].end), why: ePorque(art, g, i && junto(i - 1) ? ws[i - 1].low : "", ws[last].low) });
      i = last;
    }
    return out;
  }
  // The words of the week, the lesson and what was already answered (app.js genderPaint).
  function ePaint(el) {
    if (!el || !el.ownerDocument) return 0;
    var doc = el.ownerDocument, nodes = [], n = 0;
    (function walk(x) {
      for (var c = x.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { if (/[\u0370-\u03ff]/.test(c.nodeValue)) nodes.push(c); }
        else if (c.nodeType === 1 && !/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|svg)$/.test(c.nodeName) && !/\bgen\b/.test(c.getAttribute("class") || "")) walk(c);
      }
    })(el);
    nodes.forEach(function (nd) {
      eMarks(nd.nodeValue).reverse().forEach(function (mk) {
        var mid = nd.splitText(mk.at), s = doc.createElement("span");
        mid.splitText(mk.len);
        s.className = "gen gen-" + mk.c;
        s.setAttribute("title", E_LABEL[mk.c]);
        s.textContent = mid.nodeValue;
        mid.parentNode.replaceChild(s, mid);
        n++;
      });
    });
    return n;
  }

  LANG.rules = {
    gender: { learn: eLearn, of: eOf, marks: eMarks, paint: ePaint, noticeHtml: function () { return ""; }, LABEL: E_LABEL, ARTS: ["ο", "η", "το"], size: function () { return Object.keys(E_LEX).length; } },
    elegir: eElegir,
    color: { nombre: "Género", marcas: eMarks, ley: [["m", "ο"], ["f", "η"], ["n", "το"]],
             fun: [["nom", "quién lo hace"], ["ak", "qué recibe"], ["gen", "de quién"]] },

    /* Corrección (engine.js grade).  El acento cuenta (πότε ≠ ποτέ): el que
       falta es «casi»; uno en otra sílaba es otra palabra (strictMarks).
       Las mayúsculas no cuentan.  Poner o sacar la -ς o la -ν del final, o
       cambiar la terminación, es gramática (el caso), nunca un error de
       tipeo; tampoco pasar de un tema al otro (typoIsGrammar).  La sigma final (ς) y la otra (σ) son la misma
       letra, y el signo de pregunta griego (;) vale como «?». */
    grade: {
      strictMarks: true, graveIsGrammar: false, hyphen: false,
      norm: function (s) { return s.replace(/(^|\s)'\s+(?=\S)/g, "$1'").replace(/ς/g, "σ").replace(/\u037e/g, ";").replace(/\?/g, ";").replace(/\u00b5/g, "μ"); },
      // The accent in another place is another word (*πότε* cuándo, *ποτέ* nunca).  The accent left out is only a slip.
      markIsGrammar: function (given) { return !!OTRA_TILDE[String(given).replace(/ς/g, "σ")]; },
      typoIsGrammar: function (given, want) {
        given = sola(given); want = sola(want);
        if (CLOSED[given] || CLOSED[want]) return true;
        given = llana(given); want = llana(want);
        if (given === want) return false;                            // only the accent
        if (otroTema(given, want)) return true;                      // θα γράφω / θα γράψω
        // the case is the last letter: άντρας / άντρα, χυμός / χυμό, τον / το
        if (/^[σν]$/.test(given.slice(want.length)) && given.indexOf(want) === 0) return true;
        if (/^[σν]$/.test(want.slice(given.length)) && want.indexOf(given) === 0) return true;
        var i = 0;
        while (i < given.length && i < want.length && given[i] === want[i]) i++;
        // and back, for the endings that begin the same: γιατρ-ός / γιατρ-ούς
        for (; i >= 3; i--) if (ENDING.test(given.slice(i)) && ENDING.test(want.slice(i))) return true;
        return false;
      }
    },

    /* Lo mismo en otro orden o escrito de otra manera (orden.js).  En griego lo que se
       sabe quién lo hace por el artículo se puede cambiar de lugar; y hay palabras con dos
       escrituras: εφτά y επτά, χτες y χθες, la -ν que se escribe o no. */
    orden: {
      art: "ο η το οι τα τον την τη του της των τους τις ένας μία μια ένα έναν ενός μιας κάθε",
      prep: "σε με από για προς χωρίς μέχρι στο στον στη στην στους στις στα του της κατά",
      adv: "χθες χτες σήμερα αύριο τώρα πάντα συχνά εδώ εκεί ποτέ συνήθως μετά νωρίς αργά απόψε μεθαύριο μερικές ύστερα",
      tiempo: "κάθε όλη όλο χθες αύριο σήμερα",
      une: "δεν δε μην μη θα να ας πολύ πιο πρέπει σαν",
      nexo: "και κι αλλά όμως ότι πως που αν όταν γιατί επειδή ή ούτε είτε να αφού ώστε μόλις όπου όπως όσο",
      clit: "μου σου του της μας σας τους",
      verbos: "είμαι είσαι είναι είμαστε είστε ήμουν ήσουν ήταν ήμασταν ήσασταν",
      par: function (a, b, sig) {
        for (var i = 0; i < DOBLES.length; i++) if (DOBLES[i].indexOf(a) >= 0 && DOBLES[i].indexOf(b) >= 0) return { nota: "" };
        // ξυπνάω / ξυπνώ, μιλάει / μιλά, μιλάμε / μιλούμε: el mismo verbo, las dos formas
        var B1 = [["αω", "ω"], ["αει", "α"], ["αμε", "ουμε"], ["ανε", "ουν"], ["ανε", "αν"], ["αν", "ουν"]];
        for (i = 0; i < B1.length; i++) for (var z = 0; z < 2; z++) {
          var f = B1[i][z], g = B1[i][1 - z];
          if (a.slice(-f.length) === f && b.slice(-g.length) === g && a.length - f.length > 1 && a.slice(0, -f.length) === b.slice(0, -g.length) && B1V[a.slice(0, -f.length)]) return { nota: "" };
        }
        var x = a.replace(/ν$/, ""), y = b.replace(/ν$/, ""), fuerte = /^([αεηιουωκπτξψ]|γκ|μπ|ντ|τσ|τζ)/.test(sig);
        if (x !== y || a === b || !sig) return null;
        if (/^(τη|στη|δε|μη|αυτη)$/.test(x)) return fuerte && !/ν$/.test(a) ? { casi: true, nota: "Delante de vocal o de κ, π, τ, ξ, ψ se escribe con *-ν*." } : { nota: "La *-ν* del final se escribe delante de vocal o de κ, π, τ, ξ, ψ; delante de las demás se puede dejar." };
        // το σταθμό: many write it; the -ν is what tells it from the neuter
        if (/^(το|στο|ενα|αυτο)$/.test(x) && /ν$/.test(b) && !fuerte) return { casi: true, nota: "Con un masculino va con *-ν*: así no se confunde con el neutro." };
        return null;
      }
    },

    /* La ayuda de lectura (app.js): debajo de una palabra griega, cómo
       suena, hasta la semana «until» (después el alumno ya lee solo; se
       apaga antes desde el perfil). */
    sound: { of: sound, until: 4,
             // two spellings of the same sound (devolucion.js)
             mismo: "Suena bien, pero se escribe con otra letra: la «i» puede ser *ι, η, υ, ει, οι*; la «o», *ο, ω*; la «e», *ε, αι*." },

    slip: { falta_tilde: "lleva acento escrito", sobra_tilde: "va sin acento", otra_tilde: "el acento va en otra sílaba" },

    save: {
      blank: { syllabusV: 1 },
      syllabus: migrateSyllabus
    },

    /* Los rangos: del turista que baja del ferry al isleño de toda la vida. */
    ranks: [
      [1, "Τουρίστας"], [3, "Ταξιδιώτης"], [6, "Επισκέπτης"],
      [10, "Γείτονας"], [14, "Θαμώνας"], [18, "Φίλος"],
      [23, "Γνώστης"], [28, "Ποιητής"], [34, "Νησιώτης"], [40, "Οδυσσέας"]
    ],

    /* Las medallas: nombres en griego, descripción en castellano.  Los id
       son los de la app de italiano (quedan en las partidas guardadas). */
    badges: {
      "primo-passo": ["Πρώτο βήμα", "Contestá tu primera pregunta."],
      centurione: ["Εκατό", "100 respuestas correctas."],
      mille: ["Χίλια και ένα", "1000 respuestas correctas."],
      settimana: ["Επτά μέρες", "Racha de 7 días."],
      mese: ["Τριάντα μέρες", "Racha de 30 días."],
      a2: ["Επίπεδο Α2", "Aprobá el examen de la etapa, en la semana 13."],
      b1: ["Επίπεδο Β1", "Aprobá el examen de la etapa, en la semana 26."],
      b2: ["Επίπεδο Β2", "Aprobá el examen de la etapa, en la semana 39."],
      c1: ["Επίπεδο Γ1", "Superá el examen final."],
      congiuntivo: ["Μάστορας", "Vencé al jefe de la semana 39 sin perder vidas."],
      sfidante: ["Αθλητής", "50 desafíos resueltos."],
      studioso: ["Μελετηρός", "Leé la teoría de 10 semanas."],
      erudito: ["Σοφός", "Leé la teoría de todas las semanas."],
      penna: ["Πρώτη πρόταση", "Escribí de memoria tu primera frase."],
      scrittore: ["Συγγραφέας", "100 frases escritas de memoria."],
      fulmine: ["Αστραπή", "20 aciertos en una Αστραπή de 60 segundos."],
      frasario: ["Ομιλητικός", "100 frases de conversación aprendidas."],
      lettore: ["Αναγνώστης", "Terminá 5 lecturas."],
      bologna: ["Χειροκρότημα", "Terminá la historia de Martín en Grecia."],
      umanista: ["Ουμανιστής", "Leé las 10 lecturas de cultura."],
      ponte: ["Γέφυρα", "50 cognados pasados al griego."],
      perfetta: ["Τέλεια εβδομάδα", "Completá todas las misiones de una semana."],
      "dieci-perfette": ["Δέκα τέλειες", "Diez semanas con todas las misiones."],
      equilibrio: ["Τέσσερις χορδές", "Un día con las cuatro destrezas: input, output, forma y fluidez."],
      cinquecento: ["Πεντακόσιες λέξεις", "500 palabras practicadas."],
      giornaliera: ["Ήρωας της ημέρας", "Diez desafíos del día ganados."],
      costante: ["Σταθερός", "Cumplí la meta diaria 5 días."]
    },

    text: {
      howSay: "¿Cómo se dice en griego?",
      translateQ: "¿Cuál es la traducción al griego?",
      translateTo: "Traducí al griego",
      findError: "Encontrá el error: tocá la palabra que está mal",
      nounWithArt: "Escribilo en griego, con el artículo (ο, η, το)",
      verbInf: "Escribí el verbo en griego (la forma de «yo»)"
    },

    isWord: function () { return null; },

    /* Las personas: εγώ, εσύ, αυτός/αυτή/αυτό, εμείς, εσείς, αυτοί/αυτές/αυτά. */
    persons: {
      labels: ["εγώ", "εσύ", "αυτός", "εμείς", "εσείς", "αυτοί"],
      third: [["αυτός", "αυτή", "αυτό"], ["αυτοί", "αυτές", "αυτά"]],
      weighted: [0, 0, 1, 1, 2, 2, 2, 3, 3, 4, 5, 5],
      skip: [],
      impersonal: { 2: "αυτό", 5: "αυτά" },
      imperative: ["εγώ", "εσύ", "αυτός", "εμείς", "εσείς", "αυτοί"]
    },

    conj: {
      imperativeForms: function (im) {
        return [null, im.esy || null, null, null, im.eseis || null, null];
      },
      extraLabels: { imperativo: "Προστακτική", gerundio: "Γερούνδιο", participio: "Μετοχή" },
      infRe: /\(([\u0370-\u03ff\u1f00-\u1fff]+(?:ω|ώ|μαι))\)/i,
      verbRe: /(ω|ώ|μαι)$/
    },

    /* Distractors that test the rule, not the eye (drills.js wordVariants). */
    // Las opciones de un ejercicio (js/rivales.js): formas que compiten.
    rivals: {
      own: {
        // the genitive is what is asked: not the article of the first word
        "el15-014": ["το νοίκι το διαμέρισμα", "το νοίκι του διαμέρισμα", "του νοικιού το διαμέρισμα"],
        "el03-014": ["η", "το"]
      },
      gender: [["οσ", "η"], ["οσ", "α"], ["οι", "εσ"]], me: /(^|[^\u0370-\u03ff])(είμαι|είσαι|είμαστε|είστε|ήμουν|ήσουν|ήμασταν|ήσασταν|νιώθω|έγινα)([^\u0370-\u03ff]|$)/,
      endings: ["ματων", "ματοσ", "ματα", "ουμε", "ετε", "ουν", "ουσ", "ων", "οσ", "ου", "οι", "ησ", "εσ", "ασ", "αν", "εισ", "ει", "αμε", "ατε", "η", "α", "ο", "ε", "ω", "ι"],
      pairs: [["με", "χωρίς"], ["σε", "από"], ["για", "από"], ["όταν", "αν"], ["αλλά", "και"], ["που", "ότι", "πως"], ["επειδή", "παρόλο που"], ["δεν", "μην"], ["πολύ", "πολλά", "πολλοί", "πολλές"], ["πολύς", "πολλή", "πολύ"], ["ακόμα", "ήδη"], ["κάποιος", "κανένας"], ["πού", "πώς", "πότε"]],
      classes: [["τι", "ποιος", "πού", "πώς", "πότε", "γιατί", "πόσο", "πόσα"], ["σε", "από", "με", "για", "χωρίς", "μέχρι", "μετά"], ["ένας", "μία", "ένα", "έναν"],
        ["εγώ", "εσύ", "αυτός", "αυτή", "αυτό", "εμείς", "εσείς", "αυτοί"], ["δεν", "μην", "όχι"], ["πάντα", "ποτέ", "συχνά", "σπάνια"], ["εδώ", "εκεί"], ["στον", "στην", "στο", "στους", "στις", "στα"]],
      aux: [["έχω", "είμαι"]],
      // να έρθει, θα έρθει → έρθει: la forma que va detrás de la partícula
      particle: /^(?:να|θα) (\S+)$/, after: /(^|\s)(να|θα|ας|μην|μη)\s+_{3,}/i,
      open: /(^|\s)(να|θα|ας|μην|μη)\s+_{3,}|^[^\u0370-\u03ff]*((δεν|και|αλλά|αύριο|χθες|σήμερα) )?_{3,}/i,
      versus: { pres: ["na1"], na1: ["aor"], tha1: ["aor"], na2: ["aor"], tha2: ["aor"], aor: ["na1"], impf: ["na1"] },
      anchor: [[/(^|\s)(χθες|προχθές|πέρσι|πέρυσι|τότε)(\s|[.,;·!]|$)/, ["pres"]], [/(^|\s)(κάθε|συνήθως|συχνά|πάντα) .*|(^|\s)όταν ήμουν/, ["na1"]]],
      swap: { pres: ["tha1", "tha2"], tha1: ["tha2", "pres"], tha2: ["tha1", "pres"], aor: ["impf", "perf"], impf: ["aor"], perf: ["aor"], na1: ["na2"], na2: ["na1"], imp: ["impc"], impc: ["imp"] },
      tenseWords: /ενεστώτα|αόριστ|μέλλοντα|παρατατικ|υποτακτικ|προστακτικ|παρακείμεν|presente|aoristo|imperfecto|futuro|subjuntivo|imperativo|perfecto/i
    },
    distract: {
      artSg: ["ο", "η", "το", "ένας", "μία", "ένα"],
      artPl: ["οι", "τα"],
      prepArt: { "σε": ["στον", "στην", "στο", "στους", "στις", "στα"] },
      classes: [
        ["τι", "ποιος", "πού", "πώς", "πότε", "γιατί", "πόσο", "πόσα"],
        ["σε", "από", "με", "για", "χωρίς", "μέχρι", "προς", "μετά"],
        ["ο", "η", "το", "οι", "τα"],
        ["τον", "την", "το", "τους", "τις", "τα"],
        ["στον", "στην", "στο", "στους", "στις", "στα"],
        ["ένας", "μία", "ένα", "έναν"],
        ["εγώ", "εσύ", "αυτός", "αυτή", "εμείς", "εσείς", "αυτοί"],
        ["μου", "σου", "του", "της", "μας", "σας", "τους"],
        ["και", "ή", "αλλά", "γιατί", "όταν", "αν", "ότι"],
        ["δεν", "μην", "όχι", "ποτέ", "τίποτα", "κανένας"],
        ["πολύ", "λίγο", "αρκετά", "πιο", "πάρα πολύ"],
        ["πάντα", "ποτέ", "συχνά", "μερικές φορές", "τώρα", "σήμερα", "αύριο", "χθες", "ήδη", "ακόμα", "μετά"],
        ["είμαι", "είσαι", "είναι", "είμαστε", "είστε"], ["έχω", "έχεις", "έχει", "έχουμε", "έχετε", "έχουν"],
        ["εδώ", "εκεί", "κοντά", "μακριά", "δίπλα", "απέναντι"]
      ],
      minLen: 1,
      glued: glued,
      baseRe: [/([\u0370-\u03ff\u1f00-\u1fff]+)\s*→/i, /\(([\u0370-\u03ff\u1f00-\u1fff]+)\)/],
      glossRe: { test: function (w) { return !/[\u0370-\u03ff\u1f00-\u1fff]/.test(w); } },
      shapes: shapes,
      pluralTraps: pluralTraps
    },

    vocab: {
      adj: [/(ος|ός|ικός|ινός|ής|ύς)$/],
      article: /^(ο|η|το|οι|τα)\s+/
    },

    sceneWeek: {},

    traps: {
      tokenRe: /^([«"(]*)([A-Za-zÀ-ÿ\u0370-\u03ff\u1f00-\u1fff]+(?:-[\u0370-\u03ff\u1f00-\u1fff]+)*)([.,;:!?»")…·]*)$/,
      word: trapWord
    },

    classes: [["είμαι", "έχω", "κάνω", "πάω", "θέλω", "μπορώ"],
              ["ο", "η", "το", "ένας", "μία", "ένα"],
              ["σε", "από", "με", "για", "χωρίς"],
              ["στον", "στην", "στο", "στους", "στις", "στα"],
              ["εγώ", "εσύ", "αυτός", "αυτή", "εμείς", "εσείς", "αυτοί"],
              ["με", "σε", "τον", "την", "το", "μας", "σας", "τους"],
              ["μου", "σου", "του", "της", "μας", "σας", "τους"],
              ["πολύ", "λίγο", "πιο", "καλά", "ωραία"],
              ["Ενεστώτας", "Αόριστος", "Μέλλοντας", "Υποτακτική", "Προστακτική", "Παρατατικός"]],

    banca: {
      levels: [10, 20, 32, 42],
      verbPair: ["είμαι", "έχω"],
      verbPairTags: ["είμαι", "έχω", "presente"],
      clitics: ["με", "σε", "τον", "την", "το", "μας", "σας", "τους"],
      defArt: defArt,
      indefArt: indefArt,
      pluralGender: function (n) { return n[1]; },
      withArt: function (art, word) { return art + " " + word; },
      invariable: "No cambia en plural.",
      verbNote: function (n) { return n[6] || ""; },
      artOptions: function () { return ["ο", "η", "το"]; },
      artWhy: function (word, g) {
        return g === "m" ? "Masculino: ο." : g === "f" ? "Femenino: η." : "Neutro: το.";
      },
      countable: function (n) { return !/(solo|sólo|siempre|se usa) (en |en el )?singular|no tiene plural|sin plural/i.test(n[6] || ""); },
      pluralNote: function (n) { return n[6] || ""; },
      preps: [],
      contr: {},
      indefPreps: {},
      CRASE_WEEK: 99,
      prepFor: function (prep) { return [prep, false]; },
      prepNote: function (prep, art, ans) { return "*" + prep + " " + art + "* = *" + ans + "*."; },
      prepAccept: function (prep, art, ans) { return [ans]; },
      genericAdj: ["καινούριος", "παλιός", "ωραίος", "μεγάλος", "μικρός", "άσπρος", "κόκκινος", "μαύρος", "κίτρινος", "πράσινος",
                   "ακριβός", "φτηνός", "μοντέρνος", "καθαρός", "βρόμικος", "διάσημος", "εύκολος", "δύσκολος", "ζεστός", "κρύος"],
      concrete: { "σπίτι": 1, "φαγητό": 1, "ρούχα": 1, "ταξίδι": 1, "πόλη": 1, "σχολείο": 1 },
      special: function (n) { return !!n[6]; },
      kinds: ["art", "art", "pl", "agr"],
      subject: /^(Εγώ|Εσύ|Αυτός|Αυτή|Εμείς|Εσείς|Αυτοί) (.+)$/,
      subjectKeep: /./,
      cure: {
        genero: { tags: ["genero", "articulos"], err: ["genero"], forms: "art" },
        articulo: { tags: ["articulos"], err: ["articulo", "genero"], forms: "art" },
        plural: { tags: ["plurales"], err: ["plural"], forms: "pl" },
        acusativo: { tags: ["acusativo"], err: ["acusativo", "articulo"] },
        tilde: { err: ["ortografia"], vocab: true },
        espanol: { tags: ["lexico"], err: ["espanol", "falso_amigo"], vocab: true },
        falso_amigo: { tags: ["falsos_amigos"], err: ["falso_amigo", "espanol"], vocab: true },
        persona: { tags: ["presente"], err: ["persona"] }
      }
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
