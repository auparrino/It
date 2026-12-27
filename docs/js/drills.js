/*
 * La fábrica de preguntas.  Convierte el curso (los ítems de autor de
 * data/course.json), el banco y el conjugador del idioma en rondas
 * jugables: la ronda de la semana, el jefe, Dominala, el repaso, la pausa
 * del café y el Lampo / Relâmpago.
 *
 * Lo que depende de la lengua lo trae el paquete: las personas del
 * conjugador y cuáles se ejercitan (LANG.rules.persons), las formas que
 * también valen (LANG.rules.conj, Conj.accepted), los distractores de cada
 * lengua (LANG.rules.distract: artículos, preposiciones articuladas o
 * contracciones, clases cerradas, pronombres pegados, plurales), las
 * palabras de la semana (LANG.rules.vocab), la semana de cada escena de
 * frases (LANG.rules.sceneWeek) y los textos (LANG.rules.text).
 */
(function (root) {
  "use strict";

  var LANG = root.LANG || {};
  var R = LANG.rules || {};
  var P = R.persons || {};
  var CR = R.conj || {};
  var DR = R.distract || {};
  var TX = R.text || {};

  // The conjugator is the language's (docs/lang/<code>/conjugator.js): it
  // is loaded before, as window.Conj.
  var Conj = root.Conj || null;
  var Frasi = root.Frasi || null;
  var Lab = root.Lab || null;
  var Banca = root.Banca || null;
  var Duelli = root.Duelli || null;
  var Lez = root.Lezione || null;
  var Engine = root.Engine || null;

  function shuffle(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((rnd ? rnd() : Math.random()) * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* The options of an item in any order.  The course lists the right one
     first, so nothing shows them as they come; only true / false / not said
     keep theirs.  A copy: the item of the course is not touched. */
  /* A question written with no real option but the right one («faço / fago /
     fazo»): it is answered at a glance.  The same question, among the forms
     that compete; if there are none, as it is (a word to spell). */
  function realOptions(it) {
    var Rv = root.Rivales, a = String(it.answer || "").trim();
    if (!Rv || it.recog || !it.id || it.src === "vocab" || it.src === "duello" || it.src === "prep" || it.src === "sentido" || a.split(/\s+/).length > 2 || !/_{3,}/.test(it.stem || "") || /cómo se escribe|la palabra/i.test(it.prompt || "")) return it.options;
    // (a word to spell, a word to choose by its meaning: not forms of the same one)
    if (!it.options.every(function (o) { return norm(o).slice(0, 2) === norm(a).slice(0, 2); })) return it.options;
    if (!Rv.real(a) || it.options.some(function (o) { return o !== it.answer && Rv.allReal(o); })) return it.options;
    var c = Rv.choice({ id: it.id, type: "cloze", prompt: it.prompt, stem: it.stem, answer: a, accept: it.accept || [a] }, { week: it.week || it.wk || 52 });
    return c && c.options.length >= 3 ? c.options : it.options;
  }
  /* A dictation, without writing it: what is heard is put together with its own
     words and two more that sound like one of them (real words of the course).
     One or two words are still written: there the spelling is what is learnt. */
  var OIDAS = null;
  function oidoFichas(it, map) {
    if (!it || it.type !== "dictation" || !Frasi || !Frasi.tileWords) return it;
    var own = Frasi.tileWords(it.answer), key = function (w) { return Frasi.words(w).join(" "); };
    if (own.length < 3) return it;
    if (!OIDAS) {
      OIDAS = {};
      Object.keys(map || {}).forEach(function (id) { var x = map[id]; if (x && (x.type === "translate" || x.type === "dictation") && x.dir !== "it-es") Frasi.tileWords(x.answer).forEach(function (w) { if (w.length > 2 && /^\p{L}+$/u.test(w)) OIDAS[w] = key(w); }); });
      OIDAS = Object.keys(OIDAS).map(function (w) { return [w, OIDAS[w]]; });
    }
    var have = {}, near = []; own.forEach(function (w) { have[key(w)] = 1; });
    own.forEach(function (w) {
      var k = key(w); if (k.length < 3) return;
      OIDAS.forEach(function (o) { if (!have[o[1]] && Math.abs(o[1].length - k.length) < 2 && o[1][0] === k[0] && Engine.editDistance(o[1], k) === 1) near.push(o); });
    });
    var extra = []; shuffle(near).forEach(function (o) { if (extra.length < 2 && !have[o[1]]) { have[o[1]] = 1; extra.push(o[0]); } });
    return Object.assign({}, it, { type: "tiles", oido: true, tiles: shuffle(own.concat(extra)), prompt: "Escuchá y armá lo que oís." + (extra.length ? " Sobran " + (extra.length === 1 ? "una ficha" : "dos fichas") + "." : ""), prompt_es: "" });
  }
  function mixOptions(it) {
    if (!it || !it.options || it.options.length < 2 || it.mixed) return it;
    var yes = String((root.LANG && root.LANG.exam && root.LANG.exam.yes) || "").toLowerCase();
    if (yes && it.options.some(function (o) { return String(o).toLowerCase() === yes; })) return it;
    var c = {};
    Object.keys(it).forEach(function (k) { c[k] = it[k]; });
    c.options = shuffle(realOptions(it)); c.mixed = 1;
    return c;
  }
  function sample(a, n) { return shuffle(a).slice(0, n); }

  /* Variety: never-seen items first, then the ones due, then those seen
     longest ago.  What was answered well in the last two days only comes
     back if there is nothing else. */
  function pickFresh(pool, n, state) {
    var cards = (state && state.cards) || {};
    var now = Date.now(), DAY = 86400000;
    var recog = (state && state.recog) || {};
    var rank = function (it) {
      var c = cards[it.id];
      // recognised right, with no card (Reglas.afterAnswer): seen, and next time written
      if (!c && recog[it.id]) return now - recog[it.id] * 60000 < 2 * DAY ? 4 + Math.random() : 2 + Math.random();
      if (!c) return 0 + Math.random();
      if (!c.due || c.due <= now) return 1 + Math.random();
      var last = c.last || (c.due - (c.interval || 0) * DAY);
      return now - last < 2 * DAY ? 4 + Math.random() : 2 + Math.random() + (c.due - now) / (365 * DAY);
    };
    // The same exercise can live under two ids (a book item and an authored
    // one: «limão → limões»): one session asks it once.
    var seen = {};
    return pool.filter(Boolean)
      .map(function (it) { return { it: it, r: rank(it) }; })
      .sort(function (a, b) { return a.r - b.r; })
      .filter(function (x) {
        var k = sameKey(x.it);
        if (seen[x.it.id] || seen[k]) return false;
        seen[x.it.id] = seen[k] = 1;
        return true;
      })
      .slice(0, n).map(function (x) { return x.it; });
  }
  function sameKey(it) {
    var stem = String(it.stem || "").toLowerCase();
    // a bare «___» says nothing: there the question is in the prompt
    if (!/[a-zß-ÿ\u0370-\u03ff]/.test(stem)) stem += "|" + String(it.prompt || "").toLowerCase();
    return "=" + stem + "|" + String(it.answer || "").toLowerCase();
  }

  // Bank items near the week's level, to top up a short week without repeating.
  function bankFill(state, n) {
    var out = [];
    if (!Banca || !Banca.loaded()) return out;
    for (var i = 0; i < n * 3 && out.length < n; i++) {
      var it = Banca.pausaItem(state);
      if (it && !out.some(function (o) { return o.id === it.id; })) out.push(it);
    }
    return out;
  }

  /* ------------------------------------------------ preguntas de conjugación */

  /* The persons of the conjugator (0-5), labelled by the language.  Some
     are never asked (persons.skip: «vós»), some seldom
     (persons.weighted, a pool of persons to draw from); the third persons
     can rotate among their pronouns (persons.third: ele, ela, você). */
  var PERSON_LABEL = P.labels || ["1", "2", "3", "4", "5", "6"];
  var THIRD = P.third || null;
  var SKIP = P.skip || [];
  function personLabel(p) {
    if (THIRD && p === 2) return THIRD[0][Math.floor(Math.random() * THIRD[0].length)];
    if (THIRD && p === 5) return THIRD[1][Math.floor(Math.random() * THIRD[1].length)];
    return PERSON_LABEL[p];
  }
  var WEIGHTED = P.weighted || null;
  function skipped(i) { return SKIP.indexOf(i) >= 0; }

  /* The conjugator (docs/lang/<code>/conjugator.js) knows:
     - defective verbs (reaver): conjugate(inf, t, { partial: true }) gives
       null in the persons that do not exist, and throws without partial;
     - info(inf).persons: the persons that make sense (chover: [2];
       custar, acontecer, doer: [2, 5]);
     - accepted(inf, t): the six lists of right answers (double participles:
       tinha pagado / tinha pago, and the like);
     and the language may know other right forms (conj.alt: the verbs
     with essere or avere, mancare, salire…).
     Everything is read defensively, so the drills run on every
     conjugator. */
  function infoOf(verb) { try { return Conj.info(verb) || {}; } catch (e) { return {}; } }
  // A «tense» that conjugate() does not take (it is not in ALL_TENSES): the
  // imperative, the gerund, the participle, when the curriculum lists them
  // as the week's tenses (pt: gerúndio, particípio, imperativo).
  function outsideConjugate(tense) {
    return !!Conj.ALL_TENSES && Conj.ALL_TENSES.indexOf(tense) < 0;
  }
  // The verb has no such form, and the gym does not ask it: no imperative
  // (poder, caber: imperative() gives null; chover, with one person only).
  function lacksForm(verb, tense) {
    if (tense !== "imperativo" || !CR.imperativeForms || !Conj.imperative || !outsideConjugate(tense)) return false;
    var own = infoOf(verb).persons;
    try { return !Conj.imperative(verb) || !!(own && own.length === 1); } catch (e) { return false; }
  }
  function conjForms(verb, tense) {
    if (tense === "imperativo" && CR.imperativeForms && Conj.imperative && outsideConjugate(tense)) {
      // imperative(inf): the language's persons, or null (poder, caber)
      if (lacksForm(verb, tense)) throw new Error("sin imperativo: " + verb);
      return CR.imperativeForms(Conj.imperative(verb));
    }
    try { return Conj.conjugate(verb, tense, { partial: true }); }
    catch (e) { return Conj.conjugate(verb, tense); }
  }
  /* The non-finite forms (gerund, participle) when conjugate() does not take
     them: one form, asked without a person.  { answer, accept, wrong } or
     null.  wrong: what gets mixed up with it — the form of a learner who
     treats the verb as regular (fazido, vido), the other non-finite form,
     the infinitive, the present. */
  function nonFinite(verb, tense) {
    if ((tense !== "gerundio" && tense !== "participio") || !outsideConjugate(tense)) return null;
    var fn = tense === "gerundio" ? Conj.gerund : Conj.participle;
    if (!fn) return null;
    var answer = fn(verb);
    if (!answer) return null;
    var accept = [answer];
    if (tense === "participio" && Conj.participles) {
      var ps = Conj.participles(verb) || {};
      [ps.irregular, ps.regular].forEach(function (x) { if (x && accept.indexOf(x) < 0) accept.push(x); });
    }
    var wrong = [];
    function add(f) { if (f && accept.indexOf(f) < 0 && wrong.indexOf(f) < 0) wrong.push(f); }
    try { add(Conj.regular && Conj.regular(verb, tense)); } catch (e) { /* sin forma regular */ }
    try { add(tense === "gerundio" ? Conj.participle && Conj.participle(verb) : Conj.gerund && Conj.gerund(verb)); } catch (e) { /* */ }
    add(String(verb).replace(/-.*$/, ""));
    try { add(Conj.conjugate(verb, "presente")[2]); } catch (e) { /* */ }
    try { add(Conj.conjugate(verb, (Conj.ALL_TENSES || [])[1])[0]); } catch (e) { /* */ }
    return { answer: answer, accept: accept, wrong: wrong };
  }
  function nonFiniteItem(verb, tense, nf, typed) {
    var item = {
      id: (typed ? "conjw:" : "conj:") + verb + ":" + tense + ":0",
      src: "coniugatore",
      type: typed ? "cloze" : "choice",
      topic: "coniugazione",
      prompt: (typed ? "Escribí" : "Elegí") + " el " + tenseLabel(tense) + " de «" + verb + "»" + esOf(verb),
      stem: "___ (" + verb + ")",
      answer: nf.answer,
      accept: nf.accept,
      note: verb + " · " + tenseLabel(tense) + ": " + nf.accept.join(" / ")
    };
    if (!typed) item.options = shuffle(sample(nf.wrong, 3).concat([nf.answer]));
    return item;
  }
  var EXTRA_LABELS = CR.extraLabels || {};
  function tenseLabel(t) { return (Conj.TENSE_LABELS || {})[t] || EXTRA_LABELS[t] || t; }
  // The other right forms of the whole table (conj.alt: the forms with the
  // other auxiliary), or null.
  function altFor(verb, tense) {
    if (!CR.alt) return null;
    try { return CR.alt(Conj, verb, tense) || null; } catch (e) { return null; }
  }
  function acceptedFor(verb, tense, p, answer, alt) {
    var out = [answer];
    try {
      var acc = Conj.accepted ? Conj.accepted(verb, tense) : null;
      if (acc && acc[p]) [].concat(acc[p]).forEach(function (x) { if (x && out.indexOf(x) < 0) out.push(x); });
    } catch (e) { /* sin variantes */ }
    if (alt && alt[p] && out.indexOf(alt[p]) < 0) out.push(alt[p]);
    return out;
  }
  // The persons that can be asked: the week's (persons), the verb's
  // (info.persons) and the ones the tense has (a defective verb), never
  // the skipped ones (vós).
  function personsFor(verb, forms, persons) {
    var own = infoOf(verb).persons;
    return [0, 1, 2, 3, 4, 5].filter(function (p) {
      if (skipped(p)) return false;
      return forms[p] && (!persons || !persons.length || persons.indexOf(p) >= 0) && (!own || own.indexOf(p) >= 0);
    });
  }
  function labelFor(verb, p) {
    var own = infoOf(verb).persons;
    if (own && own.length === 1) return "";                    // chover: impersonal
    if (own && own.indexOf(0) < 0 && P.impersonal && P.impersonal[p]) return P.impersonal[p];   // custar, doer
    return personLabel(p);
  }

  /* known: the tenses already taught (week.known).  Distractors come only
     from those, so a week-6 learner never sees a subjuntivo as an option. */
  // Some persons seldom (WEIGHTED: tu), or all alike.
  function pickPerson(allowed) {
    var pool = WEIGHTED ? WEIGHTED.filter(function (p) { return allowed.indexOf(p) >= 0; }) : allowed;
    if (!pool.length) pool = allowed;
    if (!pool.length) throw new Error("sin personas para conjugar");
    return pool[Math.floor(Math.random() * pool.length)];
  }
  // The forms of the table as the note shows them (the skipped persons and
  // the missing ones aside), and the other right forms (conj.altNote).
  function formsNote(verb, tense, forms, alt) {
    var said = forms.filter(function (f, i) { return !skipped(i) && f; });
    return verb + " · " + tenseLabel(tense) + ": " + said.join(", ") +
      (alt && CR.altNote ? CR.altNote(alt) : "");
  }
  function esOf(verb) {
    var i = infoOf(verb);
    return i.es ? " (" + i.es + ")" : "";
  }
  function stemOf(verb, p, tail, tense) {
    if (tense === "imperativo" && P.imperative) return "(" + P.imperative[p] + ") ___!" + (tail || "");
    var l = labelFor(verb, p);
    return (l ? l + " " : "") + "___" + (tail || "");
  }

  function conjugationDrill(verb, tense, known, persons) {
    var nf = nonFinite(verb, tense);
    if (nf) return nonFiniteItem(verb, tense, nf, false);
    var forms = conjForms(verb, tense);
    var alt = altFor(verb, tense);
    var p = pickPerson(personsFor(verb, forms, persons));
    var answer = forms[p];
    var accept = acceptedFor(verb, tense, p, answer, alt);

    // Distractors: the forms that get mixed up with this one, all of the
    // same verb — the same person in another tense already taught, the
    // nearest forms of other persons.  A skipped person (vós) is never an
    // option, nor a right form with the other auxiliary.
    var near = function (a, b) { return Engine.editDistance(a, answer) - Engine.editDistance(b, answer); };
    var taken = {}; taken[answer] = 1;
    accept.concat(alt || []).forEach(function (f) { if (f) taken[f] = 1; });
    var take = function (list, n) {
      return list.filter(function (f) { if (!f || taken[f] || n <= 0) return false; taken[f] = 1; n--; return true; });
    };
    var tenses = known && known.length ? known : Conj.ALL_TENSES, others = [], rest = [];
    shuffle(tenses).forEach(function (t) {
      if (t === tense) return;
      try { conjForms(verb, t).forEach(function (f, i) { if (f && !skipped(i)) (i === p ? others : rest).push(f); }); } catch (e) { /* no se conjuga en ese tiempo */ }
    });
    var pool = take(shuffle(others).sort(near), 1)
      .concat(take(shuffle(forms.filter(function (f, i) { return f && !skipped(i); })).sort(near), 2));
    if (pool.length < 3) pool = pool.concat(take(others, 3 - pool.length));
    if (pool.length < 3) pool = pool.concat(take(shuffle(rest).sort(near), 3 - pool.length));
    // Still short (a verb with few distinct forms): the skipped forms after all.
    if (pool.length < 3) pool = pool.concat(take(SKIP.map(function (i) { return forms[i]; }), 3 - pool.length));
    if (pool.length < 3) shuffle(Conj.ALL_TENSES).forEach(function (t) {
      if (pool.length >= 3) return;
      try { pool = pool.concat(take(conjForms(verb, t), 3 - pool.length)); } catch (e) { /* */ }
    });

    var options = shuffle(pool.concat([answer]));
    // «src: coniugatore» and «topic: coniugazione» are the tokens the other
    // modules and the review look for.
    return {
      id: "conj:" + verb + ":" + tense + ":" + p,
      src: "coniugatore",
      type: "choice",
      topic: "coniugazione",
      prompt: "Conjugá «" + verb + "»" + esOf(verb) + " — " +
              tenseLabel(tense),
      stem: stemOf(verb, p, "", tense),
      options: options,
      answer: answer,
      accept: accept,
      note: formsNote(verb, tense, forms, alt)
    };
  }

  function conjugationTyped(verb, tense, persons) {
    var nf = nonFinite(verb, tense);
    if (nf) return nonFiniteItem(verb, tense, nf, true);
    var forms = conjForms(verb, tense);
    var alt = altFor(verb, tense);
    var p = pickPerson(personsFor(verb, forms, persons));
    return {
      id: "conjw:" + verb + ":" + tense + ":" + p,
      src: "coniugatore",
      type: "cloze",
      topic: "coniugazione",
      prompt: "Escribí la forma de «" + verb + "»" + esOf(verb) + " — " +
              tenseLabel(tense),
      stem: stemOf(verb, p, " (" + verb + ")", tense),
      answer: forms[p],
      accept: acceptedFor(verb, tense, p, forms[p], alt),
      note: formsNote(verb, tense, forms, alt)
    };
  }

  /* ------------------------------------------ reconocer antes de producir */

  /* The first time an exercise shows up, you recognise the answer among
     options; from the second time on, you write it (recognition before
     production: Nation 2013, and the project guide).  The options are the
     errors a Spanish speaker makes (accent, double consonant, contraction,
     Spanish spelling, ending, article: Lezione.traps) or answers of the same
     week that look alike.
     The id stays the same, so the SRS card is the one of the exercise. */
  var TYPED = { cloze: 1, translate: 1, conjugate: 1, plural: 1, numbers: 1, qa: 1, typed: 1 };

  function norm(x) {
    return String(x).toLowerCase().replace(/[’]/g, "'").replace(/[.,!?¿¡;:«»"]/g, "").replace(/\s+/g, " ").trim();
  }

  /* The first sighting of a written item (rivales.js): a sentence of up to nine
     words is built with pieces that compete («ho · ha · i · le»); a gap or a
     longer sentence is chosen among real forms.  Without two real rivals the
     item is written from the first time: an option that nobody would pick
     («yo kann», «fur») asks nothing. */
  function recognitionOf(it, pool, week, elegir) {
    if (!it || !TYPED[it.type] || /\|/.test(it.answer || "") || !it.answer) return null;
    var answer = String(it.answer), Rv = root.Rivales;
    if (!Rv || answer.length > 90 || /[.!?]\s+[^\s\d(]/.test(answer)) return null;       // a message of two sentences is written, not picked
    // «Copiá con el teclado: παρακαλώ»: among options it asks nothing
    if (norm(it.stem || "") === norm(answer)) return null;
    var o = { week: week }, own = named(it), copy = null;
    if (own) copy = own;
    else {
      // elegir: the round of telling forms apart asks for the form, not for the whole sentence
      if (/^(translate|qa|typed)$/.test(it.type) && !(elegir && it.type === "translate" && Rv.hueco(it, o))) copy = Rv.build(it, o);
      // a translation is built from the sentence on the screen; anything else
      // keeps what it asks («Pasá al passato prossimo», «Te dicen: Vai a Roma?»)
      if (copy) copy.prompt = it.type === "translate" ? TX.buildQ || "Armá la frase. Sobran piezas: elegí la forma justa."
        : String(it.prompt || "").replace(/^Reescrib[íi]/, "Rearmá").replace(/\bEscrib[íi](?=[\s:,.;])/g, "Armá").replace(/\bescrib[íi](?=[\s:,.;])/g, "armá").replace(/\s+$/, "") + " " + (TX.spare || "Sobran piezas.");
      else {
        // (a short one, whole: «la gente», «Llueve»; a sentence, with one gap)
        var frase = it.type === "translate" && answer.trim().split(/\s+/).length > 2;
        copy = frase ? Rv.hueco(it, o) : Rv.choice(it, o);
        if (!copy) return null;
        if (!frase) copy.prompt = it.type === "translate" ? (TX.translateQ || it.prompt) : it.prompt;
        // Buttons, not a box: the prompt says choose («Escribí…» → «Elegí…»).
        if (root.Devolucion) copy.prompt = root.Devolucion.choicePrompt(copy.prompt);
      }
    }
    // Said once, and only after a right answer: after a miss it reads as a threat.
    copy.recogNote = "La próxima vez esta la vas a escribir.";
    return copy;
  }
  // The alternatives the prompt itself names («o» (conjunción) o «ho» (verbo)),
  // two or more: that contrast is the whole point of the exercise.
  function named(it) {
    var answer = String(it.answer).trim(), Rv = root.Rivales, opts = [];
    if (answer.split(/\s+/).length > 2) return null;
    (String(it.prompt || "").match(/«([^»]{1,20})»/g) || []).forEach(function (q) {
      q = q.replace(/[«»]/g, "").trim();
      if (!q || /(…|\.\.\.)$/.test(q) || opts.some(function (x) { return norm(x) === norm(q); })) return;
      if (Rv.allReal(q)) opts.push(q);
    });
    // two, only when the prompt sets one against the other: «o» u «ho»
    var duel = opts.length === 2 && /«[^»]{1,20}»[^«»]{0,25}\s(o|u|ou|oppure)\s+«[^»]{1,20}»/.test(it.prompt || "");
    if (opts.length < 3 && !duel || !opts.some(function (x) { return norm(x) === norm(answer); })) return null;
    var c = {};
    Object.keys(it).forEach(function (k) { c[k] = it[k]; });
    c.type = "choice"; c.orig = it.type; c.recog = true; c.otherAnswers = [];
    if (opts.length === 2) c.duel = true;
    c.options = shuffle(opts.filter(function (x) { return norm(x) !== norm(answer); }).slice(0, 3).concat([answer]));
    if (root.Devolucion) c.prompt = root.Devolucion.choicePrompt(c.prompt);
    return c;
  }

  // First sighting (no SRS card yet, not recognised before): recognition;
  // otherwise as it is.
  function firstRecognize(list, state, week, pool) {
    var cards = (state && state.cards) || {}, recog = (state && state.recog) || {};
    return list.map(function (it) {
      // phrases have their own ladder (tiles → memory): left alone
      if (!it || cards[it.id] || recog[it.id] || it.src === "frasi" || it.src === "lab" || it.src === "lettura" || it.src === "taller") return it;
      return recognitionOf(it, pool || list, week) || it;
    });
  }

  /* -------------------------------------------------------- armar rondas */

  function itemsById(course) {
    var map = {};
    course.items.forEach(function (it) { map[it.id] = it; });
    // The week whose lesson lists the item (it.wk is the first week whose
    // grammar covers it, which can be much earlier): the statistics of the
    // week (weekStats) are kept by this one, so the boss and the review
    // look them up by it.
    (course.weeks || []).forEach(function (w) {
      (w.items || []).forEach(function (id) { var it = map[id]; if (it && it.week == null) it.week = w.week; });
    });
    indexVocab(course);
    // the real words, and the tenses each week already knows (rivales.js)
    if (root.Rivales) root.Rivales.learn(course);
    COURSE = course;
    // the rule cards (reglas.js) look exercises up in this same map
    if (root.Reglas && root.Reglas.use) root.Reglas.use(course, map);
    return map;
  }

  /* ---------------------------------------------------- palabras de la semana */

  /* Each week lists its new words (build_course.py: week.vocab, [word,
     spanish, example, tip]).  First you recognise the meaning among options, then
     you produce the word from the Spanish; the SRS card «v:<word>» brings it
     back in the review like any other exercise. */
  var VOC = null;           // word → { v, week }

  function indexVocab(course) {
    VOC = {}; SAME_ES = null;
    (course.weeks || []).forEach(function (w) {
      (w.vocab || []).forEach(function (v) { VOC[v[0]] = { v: v, week: w.week }; });
      // the second set of the week («Más palabras»): to be recognised
      (w.mas || []).forEach(function (v) { if (!VOC[v[0]]) VOC[v[0]] = { v: v, week: w.week, mas: 1 }; });
      // the third («Palabras para leer»): optional, to be recognised
      (w.leer || []).forEach(function (v) { if (!VOC[v[0]]) VOC[v[0]] = { v: v, week: w.week, mas: 1 }; });
    });
  }

  // What kind of word: verb, noun, adjective, adverb, expression.
  function wordKind(it, es) {
    var D = root.Diagnosi && root.Diagnosi.DATA;
    var first = String(es || "").split(/[,;/(]/)[0].trim().toLowerCase();
    if ((!CR.verbRe || CR.verbRe.test(it) || !D) && /^[a-záéíóúñü]+(ar|er|ir|ír)(se|lo|la|le)?$/.test(first) && !/^(mujer|ayer|lugar|hogar|mar|taller|bar|poder|deber|placer|alquiler|militar|familiar|popular|similar|particular|primer|tercer)$/.test(first)) return /se$/.test(first) ? "vr" : "v";
    var art = (R.vocab || {}).article;
    if (art && art.test(it)) return "n";
    if (/^[¡¿]/.test(es || "")) return "x";
    if (/mente$/.test(it)) return "adv";
    if (D && D.nouns && (D.nouns[it] || (D.nounsByPlural && D.nounsByPlural[it]))) return "n";
    if ((D && D.adj && D.adj[it]) || ((R.vocab || {}).adj || []).some(function (re) { return re.test(it); })) return "a";
    return "o";
  }
  // Closed fields by the Spanish meaning: numbers, days, colours, family…
  var FIELDS = [
    ["num", /^(uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|veinte|treinta|cuarenta|cincuenta|cien|mil|millón|docena|centenar)\b/],
    ["ord", /^(primer[oa]?|segund[oa]|tercer[oa]?|cuart[oa]|quint[oa]|sext[oa]|séptim[oa]|octav[oa]|noven[oa]|décim[oa]|undécim[oa]|vigésim[oa]|centésim[oa]|último)\b/],
    ["dia", /^(lunes|martes|miércoles|jueves|viernes|sábado|domingo)\b/],
    ["mes", /^(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)\b/],
    ["hora", /^(mañana|tarde|noche|mediodía|medianoche|madrugada|hoy|ayer|anteayer|pasado mañana|esta noche)\b/],
    ["dir", /^(norte|sur|este|oeste|derecha|izquierda|derecho|arriba|abajo|adelante|atrás)\b/],
    ["color", /^(rojo|azul|verde|amarillo|blanco|negro|gris|marrón|rosa|violeta|celeste|naranja)\b/],
    ["cortesia", /^(sí|no|gracias|por favor|perdón|disculp|permiso|hola|chau|adiós|buen día|buenos días|buenas|bienvenid|de nada|salud|quizás|tal vez|claro|bueno,|ojalá)/],
    ["enlace", /^(y|o|pero|sino|porque|aunque|sin embargo|entonces|además|también|tampoco|mientras|cuando|si|como|así que|por eso|es decir|o sea|en cambio|a pesar|ya que|apenas|hasta que|para que)\b/],
    ["tiempo", /^(ahora|ya|todavía|después|antes|luego|pronto|siempre|nunca|a veces|a menudo|enseguida|recién|temprano|tarde|hace|desde|durante|de golpe|de repente|al final|primero|una vez|dentro de)\b/],
    ["persona", /^(yo|vos|él|ella|nosotros|ustedes|ellos|ellas|usted|alguien|nadie|cada uno|todos|algo|nada|cualquier|ningún|algún|otro)/],
    ["cantidad", /^(mucho|poco|un poco|bastante|demasiado|más|menos|casi|apenas|muy|tan|tanto|medio|la mitad|todo|solo)\b/],
    ["pregunta", /^¿/],
    ["comida", /^(el |la |los |las )?(pan|pancito|agua|café|té|vino|cerveza|leche|queso|carne|pollo|pescado|fruta|verdura|manzana|naranja|tomate|papa|arroz|huevo|sal|azúcar|aceite|manteca|sopa|ensalada|postre|torta|helado|desayuno|almuerzo|cena|plato|vaso|taza|cuchillo|tenedor|cuchara|jugo|jamón|limón|ajo|cebolla)\b/],
    ["lugar", /^(el |la |los |las )?(casa|calle|plaza|ciudad|pueblo|barrio|escuela|oficina|hospital|farmacia|banco|correo|estación|aeropuerto|puerto|playa|mar|montaña|río|bosque|iglesia|museo|mercado|supermercado|tienda|negocio|restaurante|hotel|cocina|baño|dormitorio|habitación|jardín|puente|isla|campo|biblioteca|teatro|cine)\b/],
    ["cuerpo", /^(el |la |los |las )?(cabeza|mano|pie|ojo|boca|nariz|oreja|brazo|pierna|espalda|panza|estómago|corazón|pelo|cara|diente|dedo|rodilla|garganta|piel|sangre)/],
    ["ropa", /^(el |la |los |las )?(ropa|camisa|remera|pantalón|pollera|vestido|zapato|campera|abrigo|saco|sombrero|bufanda|medias|anteojos|paraguas)/],
    ["trabajo", /^(el |la |los |las )?(médic|doctor|enfermer|abogad|maestr|profesor|ingenier|vendedor|cociner|moz|periodist|escritor|obrer|emplead|jef|director|estudiante|alumn|panader|polic|soldad|president|ministr|alcalde|rey|reina)/],
    ["clima", /^(el |la |los |las )?(sol|lluvia|nieve|viento|nube|tormenta|calor|frío|niebla|hielo|llover|nevar)\b/],
    ["fam", /^(el |la |los |las )?(madre|padre|hermano|hermana|hijo|hija|tío|tía|abuel[oa]|prim[oa]|espos[oa]|marido|mujer|novi[oa]|sobrin[oa]|niet[oa]|suegr[oa]|cuñad[oa]|mamá|papá|padres|parientes)\b/]];
  // (\b does not see an accent: «el té» was not food)
  FIELDS.forEach(function (f) { f[1] = new RegExp(f[1].source.replace(/\\b$/, "(?![a-záéíóúñü])")); });
  function fieldOf(es) {
    var e = String(es || "").toLowerCase().trim();
    for (var i = 0; i < FIELDS.length; i++) if (FIELDS[i][1].test(e)) return FIELDS[i][0];
    return null;
  }

  // The topic of a noun in the bank (casa, famiglia, comida…).
  var TOPIC = null;
  function wordTopic(it) {
    if (!TOPIC) {
      TOPIC = {};
      var b = root.Banca && root.Banca.loaded() ? root.Banca.bank() : null;
      ((b && b.nouns) || []).forEach(function (n) { if (n[4]) { TOPIC[n[0]] = n[4]; TOPIC[n[2]] = n[4]; } });
    }
    var art = (R.vocab || {}).article;
    return TOPIC[art ? String(it).replace(art, "") : String(it)] || null;
  }
  function topicGlosses(topic, v) {
    var b = root.Banca && root.Banca.loaded() ? root.Banca.bank() : null;
    return ((b && b.nouns) || []).filter(function (n) { return n[4] === topic && n[0] !== v[0] && n[3] !== v[1]; })
      .map(function (n) { return n[3]; });
  }

  /* What the answer shows: how the word is used (tools: the tip of each
     word of the week), then the example. */
  function wordNote(v) {
    return [v[3] || "", v[2] ? "Ejemplo: *" + v[2] + "*" : ""].filter(Boolean).join(" ");
  }

  /* What is right when a word is written from its Spanish: the entry whole or
     each of its sides («obrigado / obrigada», «el (la)»), its synonyms
     (LANG.rules.vocab.same) and any other word of the course with the very
     same Spanish («gracias»: obrigado, valeu). */
  var SAME_ES = null;
  function sides(w) {
    var out = [w].concat(String(w).indexOf(" / ") > 0 ? String(w).split(" / ") : []);
    // «o / a personagem»: the article has two, the noun one
    if (/^\S+ \/ \S+ \S+$/.test(w)) { var m = /^(\S+) \/ (\S+) (.+)$/.exec(w); out = [w, m[1] + " " + m[3], m[2] + " " + m[3]]; }
    return out;
  }
  function wordAccept(v) {
    if (!SAME_ES) {
      SAME_ES = {};
      Object.keys(VOC || {}).forEach(function (k) { var e = VOC[k].v, s = esKey(e[1]); (SAME_ES[s] = SAME_ES[s] || []).push(e[0]); });
    }
    var out = [], syn = ((R.vocab || {}).same || []);
    [v[0]].concat(SAME_ES[esKey(v[1])] || []).forEach(function (w) { out = out.concat(sides(w)); });
    syn.forEach(function (g) { if (g.some(function (x) { return out.indexOf(x) >= 0; })) out = out.concat(g); });
    var art = (R.vocab || {}).article;
    return out.filter(function (x, i) { return x && out.indexOf(x) === i; }).sort(function (a, b) { return (b === v[0]) - (a === v[0]); })
      // the noun with its article is what is learnt; without it, «casi» (engine)
      .filter(function (x) { return !art || !art.test(v[0]) || art.test(x); });
  }
  function esKey(es) { return String(es || "").toLowerCase().replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim(); }

  // Two glosses that share a word that says something (without the notes in brackets).
  function sameSense(a, b) {
    var ws = function (s) { return (String(s).toLowerCase().replace(/\([^)]*\)/g, " ").match(/[a-zà-ÿ]{4,}/g) || []).filter(function (w) { return !/^(para|como|algo|alguien|sobre|hacer|estar|poner|tener|desde|hasta|entre|cada|todo|toda|otra|otro|esta|este|persona|cosa|gente|dentro|fuera)$/.test(w); }).map(function (w) { return w.slice(0, 6); }); };
    var B = ws(b);
    return ws(a).some(function (w) { return B.indexOf(w) >= 0; });
  }
  /* The word inside its example, when it is there as it is learnt: «¿Qué quiere
     decir *Konto* acá?».  Every other new word is asked so: nine times «¿Qué
     significa?» in a row put anyone to sleep. */
  function inExample(v) {
    var ex = v[2], art = (R.vocab || {}).article, bare = art ? v[0].replace(art, "").trim() : v[0];
    if (!ex || bare.length < 3 || /[(/,…]/.test(bare)) return null;
    var at = ex.toLowerCase().indexOf(bare.toLowerCase()), L = /[A-Za-zÀ-ÿ\u0370-\u03ff]/;
    if (at < 0 || L.test(ex.charAt(at - 1)) || L.test(ex.charAt(at + bare.length))) return null;
    return ex.substr(at, bare.length);
  }
  // A verb is in its example conjugated («Lei *parla* italiano?»): to say what it means, that form will do.
  function enEjemplo(v) {
    var w = inExample(v), Rv = root.Rivales;
    if (w || !Rv || !v[2] || /\s/.test(v[0]) || v[0].length < 4) return w;
    return (v[2].match(/[\p{L}]+/gu) || []).filter(function (t) { return t.length > 2 && Rv.esDe(t, v[0]); })[0] || null;
  }
  /* Its example with the word out; with its article too, when it is the one it
     is learnt with («___ kostet 1,20 Euro»: die Milch). */
  function ejemploCon(v) {
    var w = inExample(v), ex = v[2], art = (R.vocab || {}).article, m = art && art.exec(v[0]);
    if (!w) return null;
    var at = ex.toLowerCase().indexOf(w.toLowerCase()), a = m ? m[0].trim() : "", ini = ex.slice(0, at);
    if (a && new RegExp("(^|\\s)" + a + "\\s$", "i").test(ini)) { at -= a.length + 1; w = ex.substr(at, a.length + 1 + w.length); }
    var stem = ex.slice(0, at) + "___" + ex.slice(at + w.length);
    return /\p{L}/u.test(stem) && stem.toLowerCase().indexOf(w.toLowerCase()) < 0 ? { stem: stem, answer: w } : null;
  }
  function plano(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }
  function dist(a, b) {
    var p = [], i, j, c;
    for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) { c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  var TRAMPA = null;
  function falso(w) {
    if (!TRAMPA) { TRAMPA = {}; ((Lab && Lab.FALSI) || []).forEach(function (f) { TRAMPA[String(f[0]).toLowerCase()] = String(f[2]).replace(/\s*\([^)]*\)/g, "").trim(); }); }
    var art = (R.vocab || {}).article, k = String(w).toLowerCase();
    return TRAMPA[k] || TRAMPA[art ? k.replace(art, "").trim() : k] || "";
  }
  function vocabItem(word, state, write, ctx) {
    var e = VOC && VOC[word];
    if (!e) return null;
    var v = e.v, id = "v:" + v[0], card = state && state.cards && state.cards[id];
    // a word of the second set comes back three times asking what it means before it is asked for in writing
    if (!write && (!card || e.mas && (card.reps || 0) < 3)) {
      if (card && ctx == null) ctx = (card.reps || 0) % 2 === 1;
      // distractors: meanings of nearby weeks, never the same Spanish word
      // Same field first (hermano among hija, tío, abuelo), then the same
      // kind of word: a verb among nouns, or «ventana» next to «hermano»,
      // gives itself away.
      var kind = wordKind(v[0], v[1]), topic = wordTopic(v[0]), fld = fieldOf(v[1]);
      // the whole list when the week has too few of the same kind
      // (nor one that says the same: «el énfasis, la insistencia» / «el énfasis; la acentuación»)
      var all = Object.keys(VOC).map(function (k) { return VOC[k]; }).filter(function (x) { return x.v[0] !== v[0] && x.v[1] !== v[1] && !sameSense(x.v[1], v[1]); });
      var ranked = shuffle(all).map(function (x) {
        return { x: x, s: (fld && fieldOf(x.v[1]) === fld ? 8 : 0) + (topic && wordTopic(x.v[0]) === topic ? 4 : 0) +
                          (wordKind(x.v[0], x.v[1]) === kind ? 3 : 0) + (x.week === e.week ? 3 : Math.abs(x.week - e.week) <= 3 ? 1 : x.week > e.week + 8 ? -9 : x.week > e.week ? -4 : 0) +
                          (Math.abs(x.v[1].length - v[1].length) <= 6 ? 1 : 0) };
      }).sort(function (a, b) { return b.s - a.s; });
      var opts = [v[1]];
      // the false friend is the meaning anyone would pick: it is always there
      var trap = falso(v[0]);
      if (trap && !sameSense(trap, v[1])) opts.push(trap);
      var field = topic ? topicGlosses(topic, v) : [];
      ranked.filter(function (r) { return r.s >= 4; }).forEach(function (r) { if (opts.length < 4 && opts.indexOf(r.x.v[1]) < 0) opts.push(r.x.v[1]); });
      shuffle(field).filter(function (g) { return !sameSense(g, v[1]); }).forEach(function (g) { if (opts.length < 4 && opts.indexOf(g) < 0) opts.push(g); });
      ranked.forEach(function (r) { if (opts.length < 4 && opts.indexOf(r.x.v[1]) < 0) opts.push(r.x.v[1]); });
      return { id: id, src: "vocab", type: "choice", topic: "vocabolario",
               prompt: ctx && enEjemplo(v) ? "¿Qué quiere decir *" + enEjemplo(v) + "* acá?" : "¿Qué significa?",
               stem: ctx && enEjemplo(v) ? v[2] : v[0], word: v[0], options: shuffle(opts), answer: v[1],
               accept: [v[1]], note: wordNote(v), say: ctx && enEjemplo(v) ? v[2] : v[0] };
    }
    // every other time inside its example («Ich nehme zwei ___.»): thirteen times the same prompt is a punishment
    var enEj = (ctx == null ? ((card && card.reps) || 0) % 2 === 1 : ctx) && ejemploCon(v);
    if (enEj) return { id: id, src: "vocab", type: "cloze", topic: "vocabolario", prompt: "Completá el ejemplo: «" + v[1] + "».", stem: enEj.stem, answer: enEj.answer,
             // the sentence is written: only what goes in it («Ich trinke ___»: Tee, never «der Tee» nor another word that means the same)
             accept: (R.vocab || {}).article && R.vocab.article.test(v[0]) ? [enEj.answer] : [enEj.answer].concat(wordAccept(v)), note: v[3] || "", say: v[2] };      // (the example is the sentence itself)
    return { id: id, src: "vocab", type: "cloze", topic: "vocabolario",
             prompt: (TX.howSay || "¿Cómo se dice?") + ((R.vocab || {}).article && R.vocab.article.test(v[0]) ? " Con el artículo." : ""), stem: "«" + v[1] + "» → ___", answer: v[0],
             accept: wordAccept(v), note: wordNote(v), say: v[0] };
  }

  /* A word is met before it is asked (as the phrases are): a card with the
     word, its meaning, audio and the example, two or three items before the
     first question about it. */
  function wordIntro(v) {
    return { id: "vi:" + v[0], src: "vocab", type: "word", prompt: "Palabra nueva",
             stem: v[0], answer: v[0], word: v, say: v[0] };
  }
  function withWordIntros(list, state) {
    var cards = (state && state.cards) || {}, out = list.slice(), done = {}, ult = -1;
    for (var i = 0; i < out.length; i++) {
      var it = out[i];
      if (!it || it.src !== "vocab" || cards[it.id] || done[it.id]) continue;
      // by its id: inside its example the answer is only what goes in («fracasso» of «o fracasso»), and the card was skipped
      var v = VOC && (VOC[String(it.id).slice(2)] || VOC[it.word || (it.type === "choice" ? it.stem : it.answer)]);
      if (!v) continue;
      done[it.id] = 1;
      var at = Math.max(ult + 1, i - 2, 0);      // after the card before it: they are met in order
      out.splice(at, 0, wordIntro(v.v)); ult = at;
      i++;
    }
    return out;
  }

  /* The week's words: each new one is recognised (the meaning among four)
     and, later in the same round, written; then the ones seen and never
     written, then the rest of the week, then a few of earlier weeks that
     are due.  Before 3.0.2 a first round was all recognition and the
     mission («written at least once») stayed at 0 after playing it.
     With a small size (two words inside a round, shuffled) there is no
     pair: the new ones are only recognised, as before. */
  // new words in a round, at most: 15 are 5 + 5 + 5 (with 8, a round was 24
  // screens); from B2 on, eight: they are to be read, and only a dozen written
  function vocabNew(week) { return week >= 27 ? 8 : 6; }
  /* Two new words that look alike (schenken / schmecken, madre / padre) are
     not met in the same round: they get mixed up (Nation 2014, ch. 5).  The
     second one stays new, for the next session. */
  function lookalike(a, b) {
    var bare = function (s) {
      var p = String(s).toLowerCase().split(/\s+/);
      // an article and its noun: the noun; a whole expression («die Daumen drücken»), whole
      return (p.length > 2 ? p.join("") : p[p.length - 1]).replace(/[^a-zß-ÿ\u0370-\u03ff]/g, "");
    };
    a = bare(a); b = bare(b);
    var m = Math.min(a.length, b.length), max = Math.max(1, Math.floor(m / 4));
    if (m < 4 || Math.abs(a.length - b.length) > max) return false;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length] <= max;
  }
  // The pairs are split from the first round (one of the two goes in front):
  // left for the last one, the week would need a round more.
  function apart(list) {
    var paired = function (w) { return list.some(function (x) { return x !== w && lookalike(x, w); }); };
    return list.filter(paired).concat(list.filter(function (w) { return !paired(w); })).reduce(function (now, w) {
      if (!now.some(function (x) { return lookalike(x, w); })) now.push(w);
      return now;
    }, []);
  }
  // { word: its meaning } of the words of the weeks up to that one, in one piece (no article, no phrase)
  var VW = {};
  function vocabWords(course, hasta) {
    if (VW[hasta]) return VW[hasta];
    var o = VW[hasta] = {};
    ((course && course.weeks) || []).slice(0, hasta).forEach(function (w) { (w.vocab || []).concat(w.mas || [], w.leer || []).forEach(function (v) { if (!/\s/.test(v[0])) o[String(v[0]).toLowerCase()] = v[1]; }); });
    return o;
  }
  // a word that is almost the Spanish one (pagare, cena): asking what it means asks nothing
  function clara(w) {
    var v = VOC[w].v, art = (R.vocab || {}).article, a = plano(art ? v[0].replace(art, "") : v[0]), b = plano(String(v[1]).split(/[;,(]/)[0].replace(/^(el|la|los|las|un|una)\s+/, ""));
    return !falso(w) && a.length > 2 && b.length > 2 && dist(a, b) <= Math.max(a.length, b.length) * 0.3;
  }
  function vocabSession(course, week, state, size) {
    if (!VOC) indexVocab(course);
    var fixed = !!size;
    size = size || 14;
    var cards = (state && state.cards) || {}, now = Date.now();
    var own = (week.vocab || []).map(function (v) { return v[0]; }).filter(function (w) { return VOC[w]; });
    var pair = size >= 6;
    var left = own.filter(function (w) { return !cards["v:" + w]; });
    var most = vocabNew(week.week), share = Math.ceil(left.length / Math.ceil(left.length / most || 1)) || 0;       // rounds of the same size
    var fresh = apart(left).slice(0, pair ? Math.min(share, fixed ? Math.floor(size / 2) : most) : size);
    fresh.sort(function (a, b) { return own.indexOf(a) - own.indexOf(b); });     // in the order of the course: «hola» before «buenas noches»
    if (!fixed) size = Math.max(size, 2 * fresh.length);
    var unwritten = shuffle(own.filter(function (w) { return cards["v:" + w] && !cards["v:" + w].prod; }));
    var written = shuffle(own.filter(function (w) { return cards["v:" + w] && cards["v:" + w].prod; }));
    var due = shuffle(Object.keys(VOC).filter(function (w) {
      var c = cards["v:" + w];
      return VOC[w].week < week.week && c && c.due <= now;
    })).slice(0, 4);
    // (its card, its meaning, writing it: three screens for each word were eighteen for six.
    //  One of every two goes from the card straight to writing it, which is what fixes it)
    var recog = fresh.filter(function (w, k) { return !pair || !clara(w) && k % 2 === 0; }).map(function (w, k) { return vocabItem(w, state, false, k % 2 === 1); });
    // each new word written later in the round, three or more after it was met
    var writeNew = pair ? fresh.map(function (w, k) { return vocabItem(w, state, true, k % 2 === 0); }) : [];
    var room = Math.max(0, size - recog.length - writeNew.length);
    // something of the week still to write: only that (one word left is a round of one, not of twelve)
    var rest = unwritten.concat(fresh.length || unwritten.length ? [] : written, due).slice(0, Math.max(room, fresh.length ? 0 : size))
      .map(function (w, k) { return vocabItem(w, state, false, cards["v:" + w] ? k % 2 === 1 : undefined); });
    var both = [];
    recog.forEach(function (it, k) { both.push(it); if (k >= 3 && writeNew[k - 3]) both.push(writeNew[k - 3]); });
    return both.concat(shuffle(writeNew.slice(Math.max(0, recog.length - 3))), rest).filter(Boolean).slice(0, size);
  }

  /* «Más palabras»: the second set of the week, eight at a time.  Each one is
     met on its card and asked what it means, half of them inside their
     example.  The ones Spanish gives away (evitare, dubbio) are asked the
     other way round: what they have to be learnt for is how they are written. */
  // which: "leer" for the third set of the week, «Palabras para leer»; if not, «Más palabras».
  function masLeft(week, state, which) {
    var cards = (state && state.cards) || {};
    return (week[which || "mas"] || []).filter(function (v) { return !cards["v:" + v[0]]; }).map(function (v) { return v[0]; });
  }
  function masSession(course, week, state, which) {
    if (!VOC) indexVocab(course);
    var left = masLeft(week, state, which).filter(function (w) { return VOC[w]; }), all = (week[which || "mas"] || []).map(function (v) { return v[0]; });
    var now = left.length ? apart(left).slice(0, Math.ceil(left.length / Math.ceil(left.length / 8))) : shuffle(all).slice(0, 8);
    now.sort(function (a, b) { return all.indexOf(a) - all.indexOf(b); });
    return now.map(function (w, k) { return vocabItem(w, state, clara(w), k % 2 === 1); }).filter(Boolean);
  }

  /* Una ronda mezcla tres fuentes para que ninguna sesión sea igual: los
     ítems de autor de la semana, el banco y el gimnasio de conjugación. */
  function buildRound(course, week, opts) {
    opts = opts || {};
    var size = opts.size || 12;
    var map = opts.map || itemsById(course);
    var out = [];

    // The week's own items (book, authored and graded sfide), all of them
    // already within reach: build_course.py moves what needs later theory.
    // Listening needs sound: in silent mode (the office) it waits.
    var audible = function (it) { return it && !(opts.silent && it.type === "listen"); };
    var bookItems = (week.items || [])
      .map(function (id) { return map[id]; })
      .filter(audible)
      // a lesson in parts: only the exercises of the parts already read
      .filter(function (it) { return !opts.only || opts.only[it.id]; });
    // Review moved here from earlier weeks (a nouns exercise in a past
    // tense lands in the week of that tense): a few per round, interleaved.
    var extra = (week.extra || [])
      .map(function (id) { return map[id]; })
      .filter(audible);

    // The gym weighs more when the week brings a new tense (gymShare, from
    // build_course.py); in review weeks it would only repeat «voi siete».
    // focus: the training of one part of the lesson asks that part and
    // nothing else (no verb gym, no review, no words of the week).
    var focus = !!opts.focus;
    var mix = roundMix(week, opts.state);
    var wantConj = focus ? 0 : Math.min(
      week.verbs && week.verbs.length ? Math.ceil(size * Math.max(0.15, Math.min(0.6, (week.gymShare || 0.35) + mix.gym))) : 0,
      size
    );
    // push: the week is not passed yet («Superá la semana», 20 right with
    // its own exercises): the round is mostly them, so a round moves the
    // mission by about ten and not by six or seven (3.1).
    var push = !!opts.push && !focus;
    if (push) wantConj = Math.min(wantConj, 2);
    var wantBook = size - wantConj;
    var wantExtra = focus ? 0 : Math.min(extra.length, Math.round(wantBook / 4 * mix.extra));
    if (push) wantExtra = Math.min(wantExtra, 1);

    pickFresh(bookItems, wantBook - wantExtra, opts.state).forEach(function (it) { out.push(it); });
    // What the last four weeks left unseen comes along, a couple per round,
    // so that three quarters of the course do not stay in the drawer.
    var cards = (opts.state && opts.state.cards) || {};
    var carry = [];
    (course.weeks || []).forEach(function (pw) {
      if (pw.week >= week.week || pw.week < week.week - 4 || pw.boss) return;
      (pw.items || []).forEach(function (id) { if (map[id] && !cards[id] && !recogOf(opts.state)[id]) carry.push(map[id]); });
    });
    pickFresh(extra.concat(shuffle(carry).filter(audible)), wantExtra, opts.state).forEach(function (it) { out.push(it); });

    for (var i = 0; i < wantConj; i++) {
      var verb = week.verbs[Math.floor(Math.random() * week.verbs.length)];
      var tense = week.tenses[Math.floor(Math.random() * week.tenses.length)];
      try {
        // a weak spot in the verbs (the error profile): more of them written
        out.push(i % 2 === 0 && !mix.verbsWeak ? conjugationDrill(verb, tense, week.known, week.persons)
                             : conjugationTyped(verb, tense, week.persons));
      } catch (e) { /* un verbo que no se conjuga en ese tiempo: se salta */ }
    }

    // Short: top up with other items of the week, then from the big bank,
    // never with a repeat.
    if (out.length < size) {
      var inRound = {}; out.forEach(function (it) { inRound[it.id] = 1; });
      pickFresh(bookItems.concat(focus ? [] : extra).filter(function (it) { return !inRound[it.id]; }), size - out.length, opts.state)
        .forEach(function (it) { out.push(it); });
    }
    if (out.length < size && !focus) bankFill(opts.state, size - out.length).forEach(function (it) { out.push(it); });
    // two words of the week, interleaved with the grammar
    if (week.vocab && week.vocab.length && !focus && !push) {
      var vs = vocabSession(course, week, opts.state || {}, 2);
      out = out.slice(0, size - vs.length).concat(vs);
    }
    return withWordIntros(firstRecognize(shuffle(out).slice(0, size), opts.state, week.week, bookItems), opts.state);
  }

  function recogOf(state) { return (state && state.recog) || {}; }

  /* The mix of a round follows how the week is going (E8): the accuracy of
     the last answers of the week (weekStats.last) and the error profile.
     Doing well: more review of the weeks before (interleaving) and more
     verbs; struggling: the week's own exercises first.  A weak spot in the
     verbs (the diagnosis' category) brings more verbs, written. */
  var VERB_CATS = /coniug|ausil|aux|verb|tempo|tempi|persona|modo|congiunt|subjunt|particip|gerund|imperat|condiz|futur|passat|pret|imperf/i;
  function roundMix(week, state) {
    var out = { extra: 1, gym: 0, verbsWeak: false, acc: null };
    var ws = state && state.weekStats && week && state.weekStats[week.week];
    var l = (ws && ws.last) || [];
    if (l.length >= 10) {
      var acc = l.reduce(function (a, x) { return a + x; }, 0) / l.length;
      out.acc = acc;
      if (acc >= 0.9) { out.extra = 1.5; out.gym = 0.05; }
      else if (acc < 0.7) { out.extra = 0.5; out.gym = -0.1; }
    }
    if (Banca && Banca.weakest && state && state.errs) {
      var wk = Banca.weakest(state, 1)[0];
      if (wk && VERB_CATS.test(wk.cat)) { out.verbsWeak = true; out.gym += 0.1; }
    }
    return out;
  }

  /* How badly the learner knows an item: a card that went back to zero or
     lost ease is weak; one never seen is unknown; a retired one is known. */
  function weakness(state, id) {
    var c = state && state.cards && state.cards[id];
    if (!c) return 1;
    if (Engine && Engine.retired && Engine.retired(c)) return 0;
    if (c.reps === 0 && c.seen) return 3;
    if ((c.d != null ? c.d >= 7 : (c.ease || 2.5) < 2.3)) return 2;
    return 0.5;
  }

  /* The season a boss closes (or the one a week belongs to). */
  function seasonWeeks(course, week) {
    var s = (course.seasons || []).filter(function (x) { return week.week >= x.weeks[0] && week.week <= x.weeks[1]; })[0];
    return s ? s.weeks : [1, week.week];
  }

  /* Before the boss: the season's items the learner failed (first) or has
     not met yet, from the weeks where the accuracy was lowest. */
  function weakItems(course, week, state, map) {
    map = map || itemsById(course);
    var sw = seasonWeeks(course, week), out = [], seen = {};
    course.weeks.forEach(function (w) {
      if (w.week < sw[0] || w.week > week.week) return;
      (w.items || []).forEach(function (id) {
        var it = map[id];
        if (!it || seen[id] || it.type === "listen") return;
        seen[id] = 1;
        var k = weakness(state, id);
        if (k >= 2) out.push({ it: it, k: k });
      });
    });
    return out.sort(function (a, b) { return b.k - a.k; }).map(function (x) { return x.it; });
  }

  function buildWeak(course, week, state, opts) {
    opts = opts || {};
    var map = opts.map || itemsById(course), size = opts.size || 15;
    var out = shuffle(weakItems(course, week, state, map).slice(0, size * 2)).slice(0, size);
    if (out.length < size) {
      var sw = seasonWeeks(course, week), have = {};
      out.forEach(function (it) { have[it.id] = 1; });
      var rest = [];
      course.weeks.forEach(function (w) {
        if (w.week < sw[0] || w.week > week.week) return;
        (w.items || []).forEach(function (id) {
          // this week: only the parts of the lesson already read (opts.only)
          if (w.week === week.week && opts.only && !opts.only[id]) return;
          if (map[id] && !have[id] && map[id].type !== "listen") { have[id] = 1; rest.push(map[id]); }
        });
      });
      pickFresh(rest, size - out.length, state).forEach(function (it) { out.push(it); });
    }
    return firstRecognize(out, state, week.week);
  }

  /* El jefe pesca de todas las semanas ya abiertas, no solo de la última.
     Es un examen por destreza, como las certificaciones: una lectura con
     sus preguntas (del tramo desde la 27; de «La settimana» antes), una
     escucha con preguntas (la escucha larga del tramo, o un texto de la
     estación leído en voz alta), producción escrita (12-15 ítems) y
     estructuras (opción múltiple), cada una con su 55 % (it.skill).  Si se
     repite el mismo día, otras preguntas y otros textos. */
  var BOSS_WRITTEN = { cloze: 1, translate: 1, conjugate: 1, plural: 1, numbers: 1, qa: 1, typed: 1, write: 1, fixerr: 1, garden: 1 };
  function bossUsed(state, wk) {
    if (!state || !Engine) return { ids: {}, eps: [] };
    var today = Engine.dayKey(), b = state.bossUsed || (state.bossUsed = {});
    if (!b[wk] || b[wk].day !== today) b[wk] = { day: today, ids: {}, eps: [] };
    return b[wk];
  }
  function buildBoss(course, week, state, opts) {
    opts = opts || {};
    var size = opts.size || (week.week === 52 ? 40 : 25);
    var map = opts.map || itemsById(course);
    var used = bossUsed(state, week.week);
    // Half from the season it closes, a quarter from the one before, the
    // rest from anywhere earlier: the C1 exam examines C1, not «io sono».
    var season = (course.seasons || []).filter(function (s) { return week.week >= s.weeks[0] && week.week <= s.weeks[1]; })[0];
    var lo = season ? season.weeks[0] : 1;
    var prevLo = Math.max(1, lo - 13);
    var pools = { own: [], prev: [], old: [] }, all = 0;
    course.weeks.forEach(function (w) {
      if (w.week > week.week) return;
      (w.items || []).concat(w.extra || []).forEach(function (id) {
        var it = map[id];
        // listening has its own section, with a text
        if (!it || it.type === "listen") return;
        var wk = it.week || w.week;
        all++;
        (wk >= lo ? pools.own : wk >= prevLo ? pools.prev : pools.old).push(it);
      });
    });
    // Again the same day: what was asked stays out, if there is enough else.
    var nUsed = Object.keys(used.ids).length;
    if (nUsed && all - nUsed >= size * 2) {
      Object.keys(pools).forEach(function (k) { pools[k] = pools[k].filter(function (it) { return !used.ids[it.id]; }); });
    }
    // Inside a season, one week at a time in turn: the boss of week 13 asks
    // about every week of the season, not thirteen times about «to be».
    // A week the learner got wrong more often gets more turns (up to three
    // per round), and inside each week what was failed comes first.
    var accOf = function (wk) {
      var ws = (state && state.weekStats && state.weekStats[wk]) || {};
      return ws.attempts >= 10 ? ws.right / ws.attempts : 0.85;
    };
    var byWeek = function (pool, n) {
      var groups = {};
      pool.forEach(function (it) { var k = it.week || it.wk || 0; (groups[k] = groups[k] || []).push(it); });
      var keys = shuffle(Object.keys(groups)), picked = [], turns = [];
      keys.forEach(function (key) {
        groups[key] = shuffle(groups[key]).sort(function (a, b) { return weakness(state, a.id) - weakness(state, b.id); });
        var miss = 1 - accOf(+key);
        var t = miss > 0.3 ? 3 : miss > 0.2 ? 2 : 1;
        for (var x = 0; x < t; x++) turns.push(key);
      });
      var k = 0;
      while (picked.length < n && turns.length) {
        var key = turns[k % turns.length];
        if (groups[key].length) { picked.push(groups[key].pop()); k++; }
        else turns = turns.filter(function (t) { return t !== key; });
      }
      return picked;
    };
    var nBook = Math.ceil(size * 0.8);
    // Written and multiple choice apart, each in the proportions of the seasons.
    var isW = function (it) { return !!BOSS_WRITTEN[it.type] && !it.options; };
    var split = function (pool) { return { w: pool.filter(isW), c: pool.filter(function (it) { return !isW(it); }) }; };
    var P = { own: split(pools.own), prev: split(pools.prev), old: split(pools.old) };
    var nProd = week.week === 52 ? 15 : 12, nStr = Math.max(4, nBook - nProd);
    var pick = function (kind, n) {
      var got = byWeek(P.own[kind], Math.round(n * 0.5)).concat(byWeek(P.prev[kind], Math.round(n * 0.25)), byWeek(P.old[kind], n));
      var seen = {};
      got = got.filter(function (it) { if (seen[it.id]) return false; seen[it.id] = 1; return true; });
      // the first boss has no earlier season: its own season again
      shuffle(P.own[kind].concat(P.prev[kind], P.old[kind])).forEach(function (it) {
        if (got.length < n && !seen[it.id]) { seen[it.id] = 1; got.push(it); }
      });
      return got.slice(0, n);
    };
    var prod = pick("w", nProd), str = pick("c", nStr);
    // Short of written items: the verbs of the week, written.
    var verbs = week.verbs || [], tenses = week.tenses || ["presente"];
    for (var g = 0; prod.length < nProd && verbs.length && g < nProd * 2; g++) {
      var v = verbs[Math.floor(Math.random() * verbs.length)];
      var t = tenses[Math.floor(Math.random() * tenses.length)];
      try { prod.push(conjugationTyped(v, t)); } catch (e) { break; }
    }
    // Short of multiple choice: more written.
    if (str.length < nStr) {
      var have = {};
      prod.forEach(function (it) { have[it.id] = 1; });
      var missing = nStr - str.length;
      pick("w", nProd + missing).forEach(function (it) { if (missing > 0 && !have[it.id]) { have[it.id] = 1; prod.push(it); missing--; } });
    }
    var tag = function (list, skill) {
      return list.map(function (it) { var c = {}; Object.keys(it).forEach(function (k) { c[k] = it[k]; }); c.skill = skill; return c; });
    };
    var out = shuffle(tag(prod, "produzione").concat(tag(str, "strutture")));
    out.forEach(function (it) { if (map[it.id]) used.ids[it.id] = 1; });
    // The reading and the listening, each one as a block of questions.
    var texts = bossTexts(week, lo, used, opts.silent);
    var blocks = out.map(function (x) { return [x]; });
    if (texts.read.length) blocks.splice(Math.floor(blocks.length / 3), 0, texts.read);
    if (texts.listen.length) blocks.splice(Math.floor(blocks.length * 2 / 3), 0, texts.listen);
    // One in five more: sentences of the bank never seen, on grammar already
    // taught, to see whether the rule generalises (reported apart).
    novelItems(state, Math.round(size * 0.2), out).forEach(function (it, k) {
      blocks.splice(Math.floor((k + 1) * blocks.length / 6), 0, [it]);
    });
    return [].concat.apply([], blocks);
  }

  /* The texts of the boss: a reading of the season with its questions, and
     a listening (the long listening of the tramo from week 27; before, a
     text of the season read aloud, sentence by sentence).  Never the same
     text twice the same day. */
  function bossTexts(week, lo, used, silent) {
    var L = root.Letture, out = { read: [], listen: [] };
    if (!L || !L.ofSeries) return out;
    var inSeason = function (ep) { return ep.week >= lo && ep.week <= week.week && (ep.questions || []).length; };
    var fresh = function (list) {
      var f = list.filter(function (ep) { return used.eps.indexOf(ep.id) < 0; });
      return shuffle(f.length ? f : list);
    };
    var longs = week.week >= 27 ? L.ofSeries("lunga").filter(inSeason) : [];
    var rd = fresh(longs.length ? longs : L.ofSeries("settimana").filter(inSeason))[0];
    if (rd) {
      used.eps.push(rd.id);
      out.read = L.session(rd).filter(function (x) { return x.type === "choice"; }).slice(0, 6).map(function (x) {
        x.skill = "lettura"; x.nocard = true; x.bossText = rd.title;
        return x;
      });
    }
    if (silent) return out;
    var TR = root.TRAMO_DATA, asc = null;
    if (week.week >= 27 && TR && TR.SETTIMANE) {
      var cands = fresh(TR.SETTIMANE.filter(function (s) {
        return s.week >= lo && s.week <= week.week && s.ascolto && (s.ascolto.questions || []).length;
      }).map(function (s) { return { id: "asc-" + s.week, s: s }; }));
      if (cands[0]) {
        var a = cands[0].s.ascolto;
        asc = { id: cands[0].id, title: a.title, questions: a.questions, vf: a.vf, sexes: a.sexes,
                parts: a.turns.map(function (t) { return [t[0], t[1]]; }) };
      }
    }
    if (!asc) {
      var other = fresh(L.ofSeries("settimana").filter(function (ep) { return inSeason(ep) && ep !== rd; }))[0];
      if (other) {
        asc = { id: other.id, title: other.title, questions: other.questions, vf: other.vf,
                parts: String(other.text || "").replace(/([.!?…]["»”)]*)\s+/g, "$1\n").split(/\n+/)
                  .filter(function (x) { return x.trim(); }).map(function (x) { return ["A", x.trim()]; }) };
      }
    }
    if (asc && asc.parts.length) {
      used.eps.push(asc.id);
      var text = asc.parts.map(function (p) { return p[1]; }).join(" ");
      out.listen = L.session({ id: "asc:" + asc.id, questions: asc.questions || [], vf: asc.vf || [], hunt: { label: "", targets: [] }, grammar: "" })
        .filter(function (x) { return x.type === "choice"; }).slice(0, 6).map(function (x, k) {
          var vf = /:vf\d+$/.test(x.id);
          return { id: "boss:" + x.id, src: "lettura", type: "listen", skill: "ascolto", nocard: true, nopeek: true,
                   prompt: vf ? x.prompt + " «" + x.stem + "»" : x.stem, stem: text, parts: asc.parts, sexes: asc.sexes,
                   options: x.options, answer: x.answer, accept: x.accept, note: x.note || "",
                   noauto: k > 0, bossText: asc.title };
        });
    }
    return out;
  }
  function novelItems(state, n, have) {
    if (!Banca || !Banca.loaded() || !n || !state) return [];
    var cards = state.cards || {}, seen = {};
    (have || []).forEach(function (it) { seen[sameKey(it)] = 1; });
    var pool = Banca.gapSession(state, 60).concat(Banca.translateSession(state, 60))
      .filter(function (it) { return it && !cards[it.id] && !seen[sameKey(it)]; });
    return shuffle(pool).slice(0, n).map(function (it) { return Object.assign({}, it, { novel: true }); });
  }

  /* Las frases de conversación viven fuera del curso: cada repaso vuelve a
     generar su ejercicio, así la misma frase vuelve con otra forma. */
  /* A check of a lesson comes back asking the same rule in another way (the
     block's other questions, another of its examples), with the card of the
     one that was missed. */
  var COURSE = null;
  function freshCheck(it) {
    if (!it || it.src !== "lezione" || !Lez || !Lez.check || !COURSE || it.block == null) return it;
    var w = (COURSE.weeks || [])[it.week - 1], b = w && w.lesson && (w.lesson.blocks || [])[it.block];
    var q = b && Lez.check(b, Math.random, it.week, it);
    if (!q) return it;
    var c = {};
    Object.keys(it).forEach(function (k) { c[k] = it[k]; });
    c.prompt = q.prompt; c.stem = q.stem || ""; c.options = q.options; c.answer = q.answer; c.accept = [q.answer]; c.fig = q.fig; c.par = q.par;
    // another question of the block: its own reason, not the one of the question that was missed
    if (q.answer !== it.answer || q.prompt !== it.prompt) c.note = q.why ? String(q.why) : it.ruleShown || it.note;
    return c;
  }
  function reviewItem(map, id, opts) {
    if (map[id]) return map[id];
    if (id.indexOf("v:") === 0) return vocabItem(id.slice(2), opts && opts.state);
    if (Frasi && Frasi.BY_ID[id]) return Frasi.pickItem(Frasi.BY_ID[id], opts);
    if (Lab && Lab.BY_ID[id]) return Lab.item(id);
    if (Banca && id.indexOf("b:") === 0) return Banca.item(id);
    if (Duelli && id.indexOf("duel:") === 0) return Duelli.reviewItem(id);
    if (root.Finos && /^(oido|calco):/.test(id)) return root.Finos.reviewItem(id);
    if (root.Taller && /^(lug|fza|crece|pieza|rsp|crt|crl|may):/.test(id)) return root.Taller.reviewItem(id);
    if (root.Sentido && id.indexOf("sent:") === 0) return root.Sentido.reviewItem(id);
    if (root.Expediente && id.indexOf("caso:") === 0) return root.Expediente.reviewItem(id);   // a paper of a case misread
    if (root.Verbos && id.indexOf("verb:") === 0) return root.Verbos.reviewItem(id);
    if (root.Enredos && id.indexOf("enr:") === 0) return root.Enredos.reviewItem(id);
    if (root.EscrituraPlus && id.indexOf("ep:") === 0) return root.EscrituraPlus.reviewItem(id, opts && opts.state);   // reformulación
    if (root.Biblioteca && id.indexOf("lib:") === 0) return root.Biblioteca.reviewItem(id, opts && opts.state);   // 📌 de la Biblioteca
    if (root.TresLenguas && id.indexOf("tres:") === 0) return root.TresLenguas.reviewItem(id);   // lo fallado en Tres lenguas
    if (root.Trabajo && id.indexOf("trab:") === 0) return root.Trabajo.reviewItem(id);   // los ejercicios de las escenas de trabajo
    if (root.Trampas && id.indexOf("trampa:") === 0) return root.Trampas.reviewItem(id);   // Trampas del castellano (acento, género)
    // a rule: a new sentence with it; an item another module left (Engine.enqueue)
    if (root.Reglas && id.indexOf("r:") === 0) return root.Reglas.reviewItem(id, opts && opts.state);
    if (root.Reglas && id.indexOf("own:") === 0) return freshCheck(root.Reglas.ownItem(opts && opts.state, id));
    return null;
  }

  function knownId(map, id, state) {
    return !!(map[id] || (id.indexOf("v:") === 0 && VOC && VOC[id.slice(2)]) || (Frasi && Frasi.BY_ID[id]) || (Lab && Lab.BY_ID[id]) ||
              (root.Reglas && id.indexOf("r:") === 0 && root.Reglas.known(id)) ||
              // own:dg: the blocks of a dictogloss, by heart: no longer reviewed (3.20)
              // own:ct: a whole word of the rational cloze, out of its text: neither (3.21)
              (id.indexOf("own:") === 0 && id.indexOf("own:dg:") !== 0 && state && state.own && state.own[id] &&
               !(id.indexOf("own:ct:") === 0 && (state.own[id].it || {}).prompt !== "Completá la palabra")) ||
              (Banca && Banca.loaded() && id.indexOf("b:") === 0 && Banca.item(id)) ||
              (root.Finos && /^(oido|calco):/.test(id) && !!root.Finos.reviewItem(id)) ||
              (root.Taller && /^(lug|fza|crece|pieza|rsp|crt|crl|may):/.test(id) && !!root.Taller.reviewItem(id)) ||
              (root.Sentido && id.indexOf("sent:") === 0 && !!root.Sentido.reviewItem(id)) ||
              (root.Expediente && id.indexOf("caso:") === 0 && !!root.Expediente.reviewItem(id)) ||
              (root.Verbos && id.indexOf("verb:") === 0 && !!root.Verbos.reviewItem(id)) ||
              (root.Enredos && id.indexOf("enr:") === 0 && !!root.Enredos.reviewItem(id)) ||
              (root.EscrituraPlus && id.indexOf("ep:") === 0) ||
              (root.Biblioteca && id.indexOf("lib:") === 0) ||
              (root.TresLenguas && id.indexOf("tres:") === 0 && !!root.TresLenguas.reviewItem(id)) ||
              (root.Trabajo && id.indexOf("trab:") === 0 && !!root.Trabajo.reviewItem(id)) ||
              (root.Trampas && id.indexOf("trampa:") === 0 && root.Trampas.known(id)) ||
              (Duelli && id.indexOf("duel:") === 0 && !!Duelli.reviewItem(id)));
  }

  /* La cola de repaso: primero los errores (reps 0), después la semana en
     curso, después el resto por vencimiento. */
  /* Order: what was learnt last night (sleep in between: Mazza 2016),
     then the errors, then the
     current week, then the rest by due date; the cards in maintenance
     (months apart) last, at most MAINT_A_DAY a day, so the queue never
     becomes a debt. */
  var MAINT_A_DAY = 6;
  function dueList(map, state) {
    var now = Date.now(), week = (state && state.unlocked) || 1, due = [], today = Engine ? Engine.dayKey() : "";
    var maint = 0;
    Object.keys(state.cards).forEach(function (id) {
      var card = state.cards[id];
      if (!card || !card.due || card.due > now || !knownId(map, id, state)) return;
      // an exercise answered right the only time it was seen: the same one three
      // days later is a copy, not a review (the words are another matter)
      if (map[id] && card.reps === 1 && !card.lapses && card.last && now - card.last < COPIA) return;
      var isMaint = card.state === "maint" || (card.s == null && Engine && Engine.retired && Engine.retired(card));
      var rw = id.indexOf("r:") === 0 ? +id.split(":")[1] : map[id] ? (map[id].week || map[id].wk) : 0;
      var pri = card.night && card.night === today ? -1
              : card.reps === 0 ? 0 : rw === week ? 1 : isMaint ? 3 : 2;
      due.push({ id: id, due: card.due, pri: pri, maint: isMaint });
    });
    due.sort(function (a, b) { return a.pri - b.pri || a.due - b.due; });
    var rules = 0, mio = 0, lez = 0;
    return due.filter(function (d) {
      if (d.id.indexOf("own:lettura:") === 0) return false;
      // the checks of a lesson: a few a day, the rest of the review is the language in use
      if (d.id.indexOf("own:lez:") === 0 && ++lez > LEZ_A_DAY) return false;
      // the rules (a new sentence each) are a few a day too: they wait, they never pile up
      if (d.id.indexOf("r:") === 0 && d.pri > 0 && ++rules > RULES_A_DAY) return false;
      // your own sentences to correct (errores.js, «own:mio:»): a few a day, never a debt
      if (d.id.indexOf("own:mio:") === 0 && ++mio > MIO_A_DAY) return false;
      if (!d.maint) return true;
      return ++maint <= MAINT_A_DAY;
    });
  }
  var COPIA = 10 * 86400000;
  var RULES_A_DAY = 4, MIO_A_DAY = 3, LEZ_A_DAY = 4;

  function buildReview(course, state, size, opts) {
    var map = (opts && opts.map) || itemsById(course);
    var seen = {}, out = [], list = dueList(map, state), dichas = {}, temas = {};
    for (var k = 0; k < list.length && out.length < (size || 20); k++) {
      var it = reviewItem(map, list[k].id, Object.assign({ state: state }, opts));
      // a rule brings a sentence that may be due on its own too: once
      if (!it || seen[it.id]) continue;
      var dice = [it.prompt, it.stem, it.answer].join("|");
      if (seen[dice]) continue;                 // two cards that ask the same thing
      seen[dice] = 1;
      // not twelve of the same: three with one prompt, four of one theme (the words, apart)
      if (it.src !== "vocab" && (size || 20) <= 20) {
        var p = String(it.prompt || "").slice(0, 40), t = it.topic || "";
        if ((dichas[p] || 0) >= 3 || (t && (temas[t] || 0) >= 4)) continue;
        dichas[p] = (dichas[p] || 0) + 1; temas[t] = (temas[t] || 0) + 1;
      }
      seen[it.id] = 1;
      out.push(it);
    }
    return out;
  }

  /* The cards with the lowest chance of recall now (retrievability), not
     the first of the queue: the five minutes after a pause. */
  function buildColdest(course, state, size, opts) {
    var map = (opts && opts.map) || itemsById(course);
    var ids = root.Reglas ? root.Reglas.coldest(state, (size || 10) * 2, function (id) { return knownId(map, id, state); })
                          : dueList(map, state).map(function (d) { return d.id; });
    var seen = {}, out = [];
    ids.forEach(function (id) {
      if (out.length >= (size || 10)) return;
      var it = reviewItem(map, id, Object.assign({ state: state }, opts));
      if (it && !seen[it.id] && !(opts && opts.silent && it.type === "listen")) { seen[it.id] = 1; out.push(it); }
    });
    return out;
  }

  function dueCount(course, state, map) {
    map = map || itemsById(course);
    return dueList(map, state).length;
  }

  /* Dominio: 85 % en las últimas 30 respuestas de la semana (ventana
     móvil, no el histórico), y al menos el 60 % de sus ejercicios vistos. */
  function mastered(ws) {
    var l = (ws && ws.last) || [];
    if (l.length < 30) return false;
    var sum = 0; l.slice(-30).forEach(function (x) { sum += x; });
    return sum >= 26;
  }
  /* Dominala: one long session over the whole week, no lives, the unseen
     exercises first (so one pass also covers the week).  Written items stay
     written: mastering is producing, not recognising. */
  var DOMINA_SIZE = 20;         // the whole mission: 16 of the week and 4 of a month ago or more
  var DOMINA_OLD = 4;
  /* An attempt that fell short leaves ws.domShort (the right answers it
     lacked); the next attempt is then a short one, two questions per
     missing answer, between 10 and the full 20, with the same 85 %. */
  var DOMINA_MIN = 10;
  function dominaSize(ws) {
    var s = ws && ws.domShort;
    return s > 0 ? Math.max(DOMINA_MIN, Math.min(DOMINA_SIZE, 2 * s)) : DOMINA_SIZE;
  }
  // How many more right answers out of n would have reached the 85 %
  // (rounded as the score is shown).
  function dominaMissing(right, n) {
    var k = 0;
    while (right + k < n && Math.round((right + k) / n * 100) < 85) k++;
    return k;
  }
  var CHOSEN = { choice: 1, scopri: 1, garden: 1, listen: 1, tiles: 1 };
  function propiosDe(wk, n) {
    var T = root.Taller, all = [];
    (T.PIEZA || []).forEach(function (p) { if (p.week === wk) all = all.concat(T.pasa(p.id)); });
    return shuffle(all).slice(0, n);
  }
  function buildDomina(course, week, state, opts) {
    opts = opts || {};
    var full = !opts.size || opts.size >= DOMINA_SIZE;
    var old = full && !opts.noOld && root.Reglas && root.Reglas.oldItems && state ? root.Reglas.oldItems(state, week.week, DOMINA_OLD) : [];
    var size = (opts.size || DOMINA_SIZE) - old.length;
    var map = opts.map || itemsById(course);
    var pool = (week.items || []).map(function (id) { return map[id]; })
      .filter(function (it) { return it && !(opts.silent && it.type === "listen"); });
    var out = pickFresh(pool, size, state);
    if (out.length < size) {
      var have = {};
      out.forEach(function (it) { have[sameKey(it)] = 1; });
      bankFill(state, size - out.length).forEach(function (it) {
        if (!have[sameKey(it)]) { have[sameKey(it)] = 1; out.push(it); }
      });
    }
    // Half to choose among forms that compete, half to write
    // (a translation with one gap can turn out to be the gap that is already there)
    var chosen = 0, huecos = {}, clave = function (it) { return norm(it.stem || "") + "|" + norm(it.answer || ""); };
    out.forEach(function (it) { huecos[clave(it)] = 1; });
    out = shuffle(out).map(function (it) {
      if (it.options || CHOSEN[it.type]) { chosen++; return it; }
      if (chosen * 2 >= out.length) return it;
      var r = recognitionOf(it, pool, week.week);
      if (r && clave(r) !== clave(it) && huecos[clave(r)]) r = null;
      if (r) { chosen++; delete r.recogNote; huecos[clave(r)] = 1; }
      return r || it;
    });
    out = shuffle(out);
    // What is the language's own (the Taller's «¿qué va acá?» of this week) is asked too: up to
    // two, in the place of others to choose, in the full session
    if (full && root.Taller) propiosDe(week.week, 2).forEach(function (it) {
      var k = out.findIndex(function (x) { return (x.options || CHOSEN[x.type]) && x.src !== "taller"; });
      // (the same sentence is not asked twice, whatever its gap)
      if (k >= 0 && !out.some(function (x) { return norm(x.stem || "") === norm(it.stem || "") || norm(String(x.stem || "").replace(/_{3,}/, x.answer || "")) === norm(it.say || ""); })) out[k] = it;
    });
    out = shuffle(out);
    // A few rules of a month ago or more, written, with new sentences
    // (it.old: reported apart, they do not count for the 85 %).  Not in
    // the short attempt: that one only confirms the week.
    old.forEach(function (it, k) { out.splice(Math.floor((k + 1) * out.length / (DOMINA_OLD + 1)), 0, it); });
    return out;
  }
  // The week is mastered by passing that session, or (saves from before it
  // existed) by 85 % over the last 30 answers with the week covered.
  function dominated(ws, week, state) {
    return !!(ws && ws.dominated) || (mastered(ws) && coverage(week, state).ok);
  }

  function coverage(week, state) {
    var cards = (state && state.cards) || {}, ids = week.items || [], recog = recogOf(state);
    var seen = ids.filter(function (id) { return cards[id] || recog[id]; }).length;
    return { seen: seen, total: ids.length, ok: ids.length === 0 || seen >= Math.min(40, Math.ceil(ids.length * 0.6)) };
  }

  /* El recorrido es el eje del curso: cada escena de frases tiene su
     semana, así las frases llegan cuando la gramática que usan ya se vio
     (las opiniones con subjuntivo después de su semana, no el primer día).
     La semana la trae la escena misma (scene.week); si no la trae, la tabla
     del idioma (LANG.rules.sceneWeek) o la 52. */
  var SCENE_WEEK = R.sceneWeek || {};
  var sceneById = null;
  function sceneWeek(id) {
    if (Frasi && Frasi.SCENES && (!sceneById || sceneById.n !== Frasi.SCENES.length)) {
      sceneById = { n: Frasi.SCENES.length };
      Frasi.SCENES.forEach(function (s) { sceneById[s.id] = s; });
    }
    var sc = sceneById && sceneById[id];
    return (sc && +sc.week) || SCENE_WEEK[id] || 52;
  }
  function scenesOfWeek(week) {
    if (!Frasi) return [];
    return Frasi.SCENES.filter(function (s) { return sceneWeek(s.id) === week; });
  }

  /* La escena del momento: la primera incompleta entre las ya alcanzadas en
     el recorrido.  Si están todas completas, la última alcanzada (repaso),
     nunca una de una semana futura. */
  function nextScene(state) {
    if (!Frasi) return null;
    var unlocked = Math.min((state && state.unlocked) || 1, 52);
    var cards = (state && state.cards) || {};
    var ordered = Frasi.SCENES.slice().sort(function (a, b) { return sceneWeek(a.id) - sceneWeek(b.id); });
    var reached = ordered.filter(function (s) { return sceneWeek(s.id) <= unlocked; });
    if (!reached.length) reached = ordered.slice(0, 1);
    for (var i = 0; i < reached.length; i++) {
      var p = Frasi.progress(reached[i].id, cards);
      if (p.seen < p.total) return reached[i];
    }
    return reached[reached.length - 1];
  }

  /* La pausa del café: tres minutos.  Un poco de repaso, dos frases
     nuevas, algunas conocidas, una pregunta del laboratorio y una de la
     semana.  Cada frase nueva se presenta temprano y se pide después de
     algunas preguntas en el medio: enseguida se recuerda «a la vista», sin
     esfuerzo, y no sirve (espaciado dentro de la sesión: Cepeda et al. 2006). */
  function buildPausa(course, state, week, opts) {
    opts = opts || {};
    var map = opts.map || itemsById(course);
    var review = buildReview(course, state, 4, { map: map, silent: opts.silent });
    var seenIds = {};
    review.forEach(function (it) { seenIds[it.id] = true; });

    var intros = [], drills = [], filler = review.slice();
    // a package without phrase scenes yet (a language that is starting):
    // the words of the week take their place
    // (or whose first scene opens later: Greek, week 2)
    var noScenes = !Frasi || !Frasi.SCENES || !Frasi.SCENES.length ||
      !Frasi.openScenes(Math.min((state && state.unlocked) || 1, 52)).length;
    // (and beside them where there is no conjugator yet: German)
    if ((noScenes || !Conj) && week) vocabSession(course, week, state, 3).forEach(function (it) { if (!seenIds[it.id]) { filler.push(it); seenIds[it.id] = true; } });
    if (!noScenes) {
      var sc = nextScene(state);
      Frasi.ofScene(sc.id).filter(function (f) {
        return !state.cards[f.id] && !seenIds[f.id];
      }).slice(0, 2).forEach(function (f) {
        intros.push({ id: f.id, frase: f, src: "frasi", type: "intro",
                      prompt: "Frase nueva", stem: f.it, answer: f.it, note: f.note });
        drills.push(Frasi.pickItem(f, { silent: opts.silent, fresh: true }));
        seenIds[f.id] = true;
      });
      shuffle(Frasi.ALL.filter(function (f) {
        return state.cards[f.id] && !seenIds[f.id];
      })).slice(0, 2).forEach(function (f) { filler.push(Frasi.pickItem(f, opts)); });
    }

    // Interleaving (Rohrer & Taylor 2007): una pregunta del laboratorio.
    // week: the last week whose lesson the learner has read.  Before the
    // first lesson there is no grammar to practise: only phrases and words.
    var labIt = Lab && week ? Lab.randomItem(state.cards, week.week) : null;
    if (labIt) filler.push(labIt);

    // De la semana, solo preguntas de opción: en la pausa se va rápido.
    var bookChoice = ((week && week.items) || []).map(function (id) { return map[id]; })
      .filter(function (it) { return it && it.type === "choice" && !seenIds[it.id]; });
    var fresh = pickFresh(bookChoice, 2, state).filter(function (it) {
      var c = state.cards[it.id];
      return !c || !c.due || c.due <= Date.now();   // already known and not due: leave it
    });
    fresh.forEach(function (it) { filler.push(it); });
    if (week) bankFill(state, 2 - fresh.length).forEach(function (it) { filler.push(it); });
    if (week && week.verbs && week.verbs.length) {
      try {
        filler.push(conjugationDrill(
          week.verbs[Math.floor(Math.random() * week.verbs.length)],
          week.tenses[Math.floor(Math.random() * week.tenses.length)], week.known, week.persons));
      } catch (e) { /* se salta */ }
    }
    filler = shuffle(filler);

    // intro A, 2 filler, intro B, 2 filler, drill A, 2 filler, drill B, rest.
    var out = [];
    function take(n) { for (var i = 0; i < n && filler.length; i++) out.push(filler.shift()); }
    if (intros[0]) out.push(intros[0]);
    take(2);
    if (intros[1]) out.push(intros[1]);
    take(2);
    if (drills[0]) out.push(drills[0]);
    take(2);
    if (drills[1]) out.push(drills[1]);
    take(filler.length);
    return firstRecognize(out.slice(0, 11), state, week ? week.week : 1);
  }

  /* Lampo / Relâmpago: 60 segundos de opciones rápidas, del castellano al
     idioma.  (Las frases guardan el idioma en «it» y el castellano en «es».) */
  function lampoItem(state) {
    var pool = Frasi.ALL.filter(function (f) { return state.cards[f.id]; });
    if (pool.length < 8) pool = Frasi.ALL.slice(0, 40);
    var f = pool[Math.floor(Math.random() * pool.length)];
    var near = Frasi.similar(f, 3, "it"), far = [];
    return {
      id: f.id, frase: f, src: "frasi", type: "choice",
      prompt: "¿Cómo se dice?",
      stem: f.es,
      options: shuffle([f.it].concat(near.concat(far).map(function (g) { return g.it; }))),
      answer: f.it, accept: [f.it], note: f.note
    };
  }

  var api = {
    shuffle: shuffle,
    mixOptions: mixOptions, oidoFichas: oidoFichas,
    sample: sample,
    itemsById: itemsById,
    conjugationDrill: conjugationDrill,
    conjugationTyped: conjugationTyped,
    lacksForm: lacksForm,
    buildRound: buildRound,
    recognitionOf: recognitionOf,
    withWordIntros: withWordIntros,
    sceneWeek: sceneWeek,
    scenesOfWeek: scenesOfWeek,
    firstRecognize: firstRecognize,
    vocabSession: vocabSession, vocabWords: vocabWords,
    vocabItem: vocabItem,
    lookalike: lookalike,
    pickFresh: pickFresh,
    buildBoss: buildBoss,
    buildWeak: buildWeak,
    buildDomina: buildDomina,
    dominated: dominated,
    DOMINA_SIZE: DOMINA_SIZE,
    dominaSize: dominaSize,
    dominaMissing: dominaMissing,
    weakItems: weakItems,
    weakness: weakness,
    buildReview: buildReview, reviewItem: reviewItem, vocabNew: vocabNew, masSession: masSession, masLeft: masLeft,
    buildColdest: buildColdest,
    roundMix: roundMix,
    knownId: knownId,
    dueList: dueList,
    mastered: mastered,
    coverage: coverage,
    dueCount: dueCount,
    nextScene: nextScene,
    buildPausa: buildPausa,
    lampoItem: lampoItem
  };

  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Drills = api;
})(typeof window !== "undefined" ? window : globalThis);
