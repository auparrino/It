/*
 * Las lecturas: una historia por capítulos graduada de A1 a B2 («Martín»),
 * textos de cultura, un texto corto por semana y «inundaciones» (textos que
 * repiten una estructura).
 *
 * Input comprensible (Krashen 1985): textos apenas por encima del nivel, con
 * las palabras menos frecuentes glosadas para que la cobertura quede cerca
 * del 98 % que hace falta para entender sin esfuerzo (Hu & Nation 2000).
 * Cada capítulo usa la gramática de ese punto del curso y termina con una
 * «caza» de formas: notar la forma dentro de un texto que ya entendiste
 * (Schmidt 1990).  La historia sigue: las ganas de saber cómo termina son
 * motivación.
 *
 * Los textos son del paquete de cada idioma (docs/lang/<código>/
 * letture_data.js → window.LETTURE_DATA: EPISODI, SERIES, MC_SKIP, vf,
 * hunt; con otro alfabeto, además letters y fold; today, para ofrecer las
 * lecturas en la pantalla de hoy) más «La settimana» / «A semana» (letture_settimana.js →
 * window.LettureSettimana) e «Idee» / «Ideias» (idee_data.js →
 * window.IDEE_DATA: historia, filosofía y política).  Cada texto: text, gloss {palabra: significado},
 * questions de comprensión (en castellano, sobre el sentido), vf opcional
 * (verdadero / falso / no se dice, en la lengua meta) y hunt {label,
 * targets}, donde targets son las palabras exactas (en minúscula) que hay
 * que encontrar en el texto.
 */
(function (root) {
  "use strict";

  var DATA = root.LETTURE_DATA || {};
  var EPISODI = DATA.EPISODI || [];
  var VF_CFG = DATA.vf || {};
  var VF_OPTIONS = VF_CFG.options || ["verdadero", "falso", "no se dice"];
  var VF = VF_CFG.alias || {};
  var NOT_SAID = VF_OPTIONS[2];

  /* ------------------------------------------------------------ texto */

  // Tokens of a paragraph, keeping punctuation attached for display.
  function tokens(par) {
    return par.split(/\s+/).filter(Boolean);
  }

  // The bare word inside a token: lower case, no surrounding punctuation.
  // Hyphens inside the word stay (vende-se, contatá-lo, casa-grande); a
  // token that is only punctuation (the dialogue dash «—») comes back empty.
  // The letters come from the package (LETTURE_DATA.letters: another
  // alphabet, as Greek); the default is Latin.
  var LETTER = DATA.letters || "a-zà-öø-ÿ";
  var HAS_LETTER = new RegExp("[" + LETTER + "]", "i");
  // LETTURE_DATA.fold: letters that are the same one for looking a word up
  // (the final sigma of Greek: ς = σ).  Without it, the word as it is.
  var FOLD = typeof DATA.fold === "function" ? DATA.fold : null;
  function same(w) { return FOLD ? FOLD(String(w)) : w; }
  // Is w one of the forms of the list (hunt targets)?
  function inList(list, w) {
    if (list.indexOf(w) >= 0) return true;
    if (!FOLD || !w) return false;
    var f = FOLD(w);
    return list.some(function (x) { return FOLD(String(x)) === f; });
  }
  // The meaning of a bare word in the gloss of a text.
  function lookup(gloss, w) {
    if (gloss[w]) return gloss[w];
    if (!FOLD || !w) return null;
    var f = FOLD(w), keys = Object.keys(gloss);
    for (var i = 0; i < keys.length; i++) if (FOLD(keys[i]) === f) return gloss[keys[i]];
    return null;
  }
  var LEAD = new RegExp("^[^" + LETTER + "]+"), TRAIL = new RegExp("[^" + LETTER + "']+$");
  function bare(tok) {
    return String(tok).toLowerCase()
      .replace(LEAD, "")
      .replace(TRAIL, "")
      .replace(/'$/, "");
  }

  // The word as it is written in the text («π.Χ.», «Kleid»), without its punctuation.
  function visto(tok) { var b = bare(tok), i = String(tok).toLowerCase().indexOf(b); return i >= 0 ? String(tok).slice(i, i + b.length) : b; }

  function paragraphs(ep) { return ep.text.split(/\n+/); }

  function allTokens(ep) {
    var out = [];
    paragraphs(ep).forEach(function (p) { tokens(p).forEach(function (t) { out.push(t); }); });
    return out;
  }

  // Gloss for a token.  Forms with an apostrophe (l'università, d'água)
  // look up the part after it too.
  function glossFor(ep, tok) {
    var b = bare(tok), g = lookup(ep.gloss, b);
    if (g) return g;
    var k = b.lastIndexOf("'");
    if (k >= 0) return lookup(ep.gloss, b.slice(k + 1));
    return null;
  }

  /* Multiple-choice glosses (Yanagisawa, Webb & Uchihara 2020: the most
     effective kind): a few words per text are not told but asked, three
     meanings in Spanish, chosen by the context.  Words that are clean
     meanings, not cognates (mappa = mapa, bairro = barrio) and not grammar
     words (the language's MC_SKIP). */
  var MC_SKIP = DATA.MC_SKIP || /^$/;
  function plain(x) { return String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function lev(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function cleanMeaning(it, es) {
    es = String(es || "");
    if (!/^[a-záéíóúñü ]+$/i.test(es) || es.split(" ").length > 2) return false;
    var a = plain(it);
    if (a.length < 4 || MC_SKIP.test(it)) return false;
    // a cognate (mappa = mapa, exílio = exilio) is read, not guessed
    return plain(es).split(" ").every(function (w) { return w.length < 3 || lev(a, w) / Math.max(a.length, w.length) > 0.4; });
  }
  // Token indices of the asked words: the first time each appears, spread
  // over the text, the same ones every time the text is opened.
  function mcTargets(ep, n) {
    n = n || 4;
    var seen = {}, cands = [];
    allTokens(ep).forEach(function (t, i) {
      var b = core(t), g = glossFor(ep, t);
      if (!g || seen[b] || !cleanMeaning(b, g)) return;
      seen[b] = 1;
      cands.push(i);
    });
    if (cands.length <= n) return cands;
    var out = [];
    for (var k = 0; k < n; k++) out.push(cands[Math.floor((k + 0.5) * cands.length / n)]);
    return out;
  }
  // The right meaning and two others of the same text (plausible there).
  function mcOptions(ep, tok, rnd) {
    rnd = rnd || Math.random;
    var right = glossFor(ep, tok), me = core(tok);
    var pool = Object.keys(ep.gloss).filter(function (w) { return w !== me && cleanMeaning(w, ep.gloss[w]) && ep.gloss[w] !== right; })
      .map(function (w) { return ep.gloss[w]; })
      .filter(function (x, k, a) { return a.indexOf(x) === k; });    // two forms of a word, one meaning: once
    if (pool.length < 2) EPISODI.forEach(function (e) {
      Object.keys(e.gloss).forEach(function (w) { if (cleanMeaning(w, e.gloss[w]) && e.gloss[w] !== right && pool.indexOf(e.gloss[w]) < 0) pool.push(e.gloss[w]); });
    });
    // the same number of words as the answer: a long option is not a clue
    var nw = function (x) { return x.split(" ").length; };
    var same = pool.filter(function (x) { return nw(x) === nw(right); }), pick = [];
    while (pick.length < 2 && same.length) pick.push(same.splice(Math.floor(rnd() * same.length), 1)[0]);
    pool = pool.filter(function (x) { return pick.indexOf(x) < 0; });
    while (pick.length < 2 && pool.length) pick.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
    var opts = [right].concat(pick);
    for (var i = opts.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = opts[i]; opts[i] = opts[j]; opts[j] = t; }
    return { word: me, answer: right, options: opts };
  }

  // The word after an apostrophe: l'inferno → inferno, d'água → água.
  function core(tok) {
    var b = bare(tok), k = b.lastIndexOf("'");
    return k >= 0 ? b.slice(k + 1) : b;
  }

  // Indices of the tokens the hunt is after.
  // hunt.skip: «palabra siguiente» pairs that are homographs of a target (the
  // article in «la nonna» when the hunt is after the pronoun «la»).
  function huntTargets(ep) {
    var out = [], toks = allTokens(ep), skip = ep.hunt.skip || [];
    toks.forEach(function (t, i) {
      if (skip.length && skip.indexOf(bare(t) + " " + bare(toks[i + 1] || "")) >= 0) return;
      if (inList(ep.hunt.targets, bare(t)) ||
          inList(ep.hunt.targets, core(t))) out.push(i);
    });
    return out;
  }

  // hunt.neutral: words one could defend (neither asked for nor an error).
  function huntNeutral(ep) {
    var n = ep.hunt.neutral || [];
    return allTokens(ep).reduce(function (o, t, i) { if (n.indexOf(bare(t)) >= 0) o.push(i); return o; }, []);
  }

  /* Caza: selected is a list of token indices.  Every miss and every false
     hit costs; the verdict follows the net share found. */
  var CAZA = 6;      // the forms a hunt asks for, at most: finding six shows it; tapping fifty is a chore
  function gradeHunt(ep, selected) {
    var want = huntTargets(ep), free = huntNeutral(ep);
    var hit = 0, wrong = 0;
    selected.forEach(function (i) {
      if (want.indexOf(i) >= 0) hit++; else if (free.indexOf(i) < 0) wrong++;
    });
    var need = Math.min(CAZA, want.length);
    var score = Math.min(1, Math.max(0, hit - wrong) / need);
    return {
      score: score, hit: hit, wrong: wrong, total: want.length, need: need, targets: want, neutral: free,
      // the verdicts are the engine's keys (Engine.grade), shared by every exercise
      verdict: score >= 0.85 ? "giusto" : score >= 0.5 ? "quasi" : "sbagliato"
    };
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // The playable part of an episode: comprehension first (meaning), then the
  // hunt (form).
  function session(ep) {
    var out = ep.questions.map(function (q, i) {
      return { id: "lettura:" + ep.id + ":" + i, src: "lettura", ep: ep.id,
               type: "choice", prompt: "Comprensión", stem: q[0],
               options: shuffle(q[1]), answer: q[2], accept: [q[2]], withText: true };
    });
    // Comprehension in the target language (CILS, Celpe-Bras): true, false
    // or not said.  vf = [[statement, one of VF_OPTIONS (or an alias)], ...]
    // Five or more are written, and three come, any three and in any order (true,
    // true, false…): with one of each, the last one was answered without reading.
    var vf = shuffle((ep.vf || []).map(function (x, i) { return [x, i]; }));
    if (vf.length === 3) vf.pop(); else if (ep.series !== "lunga") vf = vf.slice(0, 3);       // (the long reading keeps all of its own)
    vf.forEach(function (y) {
      var x = y[0], i = y[1];
      var a = (VF.hasOwnProperty(String(x[1]).toLowerCase()) && VF[String(x[1]).toLowerCase()]) || x[1];
      var dice = pares(x[2] || ((root.CITAS_VF || {})[ep.id] || {})[i] || "");      // where the text says so
      out.push({ id: "lettura:" + ep.id + ":vf" + i, src: "lettura", ep: ep.id, type: "choice",
                 prompt: VF_CFG.prompt || "¿Verdadero, falso o no se dice?", stem: x[0], options: VF_OPTIONS.slice(),
                 answer: a, accept: [a], withText: true,
                 // the piece of the text that says so, or that says otherwise (x[2], in a false one)
                 note: a === NOT_SAID ? "El texto no lo dice: no alcanza con que sea posible." : dice ? "El texto dice: «" + dice + "»." : "" });
    });
    out.push({ id: "caccia:" + ep.id, src: "lettura", ep: ep.id, type: "hunt",
               // (without naming the forms: ep.grammar lists some of the ones to find)
               prompt: String(DATA.hunt || "Caza de formas").replace(/[\s·:]+$/, ""),
               // say how many: a correct form the list left out does not look like a miss
               stem: !ep.text ? ep.hunt.label : ep.hunt.label + (huntTargets(ep).length > CAZA ? " · con " + CAZA + " alcanza (hay " + huntTargets(ep).length + ")" : " (" + huntTargets(ep).length + ")"),
               answer: ep.hunt.targets.join(", ") });
    return out;
  }

  /* The piece of the text that answers a question, chosen by hand
     (citas_data.js: { id of the text: [one per question] }).  It used to be
     guessed by the words in common, and one in four proved nothing. */
  function evidence(ep, it) {
    var m = /:(\d+)$/.exec(it.id || ""), c = (root.CITAS_DATA || {})[ep.id];
    return m && c ? pares(c[+m[1]] || "") : "";
  }

  /* A piece cut out of a dialogue can keep half of its quotation marks
     («Ci lavora mia cugina.), and it is shown inside quotation marks: the one
     that opens the piece goes, one that opens later is closed, and a closing
     one with nothing to close goes too. */
  function pares(s) {
    [["\u00ab", "\u00bb"], s.indexOf("\u201e") >= 0 ? ["\u201e", "\u201c"] : ["\u201c", "\u201d"]].forEach(function (q) {
      var abre = [], sobra = [], i;
      for (i = 0; i < s.length; i++) {
        if (s.charAt(i) === q[0]) abre.push(i);
        else if (s.charAt(i) === q[1]) { if (abre.length) abre.pop(); else sobra.push(i); }
      }
      if (abre[0] === 0) { sobra.push(0); abre.shift(); }
      s = s.split("").filter(function (c, k) { return sobra.indexOf(k) < 0; }).join("") + abre.map(function () { return q[1]; }).join("");
    });
    return s;
  }

  function byId(id) {
    for (var i = 0; i < EPISODI.length; i++) if (EPISODI[i].id === id) return EPISODI[i];
    // the serial (puntate_data.js, js/puntate.js): readings too, but out of the lists of the week
    var P = ((root.PUNTATE_DATA || {}).episodes || []).concat((root.PUNTATE2_DATA || {}).episodes || []);
    for (var k = 0; k < P.length; k++) if (P[k].id === id) return P[k];
    return null;
  }

  // Everything that isn't marked otherwise is part of Martín's story.
  EPISODI.forEach(function (e) { if (!e.series) e.series = "martin"; });
  // La settimana / A semana: one short text for each week that had none (letture_settimana.js).
  var LS = root.LettureSettimana || (typeof require === "function" ? require("./letture_settimana.js") : null);
  if (LS) LS.TESTI.slice().sort(function (a, b) { return a.week - b.week; }).forEach(function (e, k) { e.series = "settimana"; e.n = k + 1; EPISODI.push(e); });

  // Idee / Ideias (idee_data.js → window.IDEE_DATA): history, philosophy and
  // politics, the «idee» series.  Each text opens in the week it declares.
  var IDEE = root.IDEE_DATA || null;
  if (Array.isArray(IDEE)) IDEE.slice().sort(function (a, b) { return a.week - b.week; }).forEach(function (e, k) {
    if (byId(e.id)) return;          // an id is one text
    e.series = "idee"; e.n = k + 1; EPISODI.push(e);
  });

  // Tramo C1 (tramo_data.js): the long reading of weeks 27-51, the «lunga»
  // series, with its questions in the target language (js/tramo.js has the
  // listening and the task of the same week).
  var TR = root.TRAMO_DATA || null;
  if (TR) (TR.SETTIMANE || []).filter(function (s) { return s.lettura; }).forEach(function (s, k) {
    var e = {};
    Object.keys(s.lettura).forEach(function (key) { e[key] = s.lettura[key]; });
    e.id = "l-" + s.week; e.week = s.week; e.level = s.level; e.series = "lunga"; e.n = k + 1;
    EPISODI.push(e);
  });

  var SERIES = (DATA.SERIES || []).slice();
  if (TR && TR.series && (TR.SETTIMANE || []).length) SERIES.splice(Math.min(3, SERIES.length), 0, TR.series);

  function ofSeries(id) {
    return EPISODI.filter(function (e) { return e.series === id; });
  }

  /* Each text opens in the week whose grammar it uses («week», checked by
     tools/<código>/check_letture.py), so nothing is read before its theory.  Martín's episodes also
     go one after the other; culture texts are free to pick among the open
     ones (choice sustains motivation: Deci & Ryan 2000). */
  function isOpen(ep, done, week) {
    if (week && ep.week > week) return false;
    if (ep.series !== "martin") return true;
    return ep.n === 1 || !!(done || {})["ep" + (ep.n - 1)];
  }

  function next(done, series) {
    var list = ofSeries(series || "martin");
    for (var i = 0; i < list.length; i++) {
      if (!(done || {})[list[i].id]) return list[i];
    }
    return null;
  }

  /* ------------------------------------------------ relectura cronometrada */

  /* Palabras por minuto desde que se abre el texto hasta «Terminé», contadas
     solo si la comprensión de esa vuelta queda en 70 % o más (leer rápido
     sin entender no es leer: Nation 2009, fluidez lectora; Chang y Millett
     2013, relectura cronometrada).  La curva del año son las primeras
     lecturas por semana del curso; releer un texto conocido para bajar el
     tiempo es el ejercicio de fluidez.

       state.lectura = { pend: {id: {ms, words, at, kar}},
                         runs: [{id, w, wpm, pct, at, re}], best: {id: wpm} } */
  var SPEED_MIN_PCT = 70;          // comprensión mínima para que la vuelta cuente
  var SPEED_MAX = 600;             // más rápido que esto es mirar, no leer
  var SPEED_MIN = 15;              // más lento que esto: el texto quedó abierto
  var SPEED_KEEP = 400;            // vueltas guardadas

  function speedStore(state) {
    var s = state.lectura;
    if (!s || typeof s !== "object" || Array.isArray(s)) s = state.lectura = {};
    if (!s.pend || typeof s.pend !== "object") s.pend = {};
    if (!Array.isArray(s.runs)) s.runs = [];
    if (!s.best || typeof s.best !== "object") s.best = {};
    return s;
  }
  function wordsOf(ep) {
    return allTokens(ep).filter(function (t) { return HAS_LETTER.test(t); }).length;
  }
  // «Terminé»: the time of this reading waits for the questions.
  function speedNote(state, ep, ms, opts) {
    if (!ep || !(ms > 0)) return null;
    opts = opts || {};
    var s = speedStore(state);
    s.pend[ep.id] = { ms: Math.round(ms), words: wordsOf(ep), at: opts.now || Date.now(), kar: !!opts.kar,
                      w: +opts.week || ep.week || 1 };
    return s.pend[ep.id];
  }
  /* The questions are over (pct of this attempt): the reading counts or not.
     → { counted, wpm, best, prev, why } */
  function speedCommit(state, id, pct, now) {
    var s = speedStore(state), p = s.pend[id];
    if (!p) return { counted: false, why: "none" };
    delete s.pend[id];
    if (p.kar) return { counted: false, why: "audio" };
    var wpm = Math.round(p.words / (p.ms / 60000));
    if (pct < SPEED_MIN_PCT) return { counted: false, why: "comp", wpm: wpm };
    if (wpm > SPEED_MAX) return { counted: false, why: "fast", wpm: wpm };
    if (wpm < SPEED_MIN) return { counted: false, why: "slow", wpm: wpm };
    var prev = s.best[id] || 0, re = s.runs.some(function (r) { return r.id === id; });
    s.runs.push({ id: id, w: p.w, wpm: wpm, pct: pct, at: now || Date.now(), re: re, ms: p.ms });
    if (s.runs.length > SPEED_KEEP) s.runs = s.runs.slice(-SPEED_KEEP);
    if (wpm > prev) s.best[id] = wpm;
    return { counted: true, wpm: wpm, prev: prev, best: Math.max(prev, wpm), re: re };
  }
  /* The curve of the year: the median of the first readings of each week of
     the course → [{w, wpm, n}], and the rereadings apart. */
  function speedCurve(state) {
    var s = speedStore(state), by = {};
    s.runs.forEach(function (r) {
      if (r.re) return;
      (by[r.w] = by[r.w] || []).push(r.wpm);
    });
    return Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).map(function (w) {
      var l = by[w].slice().sort(function (a, b) { return a - b; });
      return { w: w, wpm: l[Math.floor(l.length / 2)], n: l.length };
    });
  }
  // Minutes of timed reading in the last `days` days.
  function speedMinutes(state, days, now) {
    var s = speedStore(state), since = (now || Date.now()) - (days || 7) * 864e5, ms = 0;
    s.runs.forEach(function (r) { if (r.at >= since) ms += r.ms || 0; });
    return Math.round(ms / 60000);
  }

  var api = {
    SPEED_MIN_PCT: SPEED_MIN_PCT,
    speedNote: speedNote,
    speedCommit: speedCommit,
    speedCurve: speedCurve,
    speedMinutes: speedMinutes,
    speedStore: speedStore,
    wordsOf: wordsOf,
    same: same,
    // «Para leer hoy» on the today screen (LETTURE_DATA.today: the package asks for it)
    TODAY: DATA.today || null,
    EPISODI: EPISODI,
    SERIES: SERIES,
    ofSeries: ofSeries,
    tokens: tokens,
    bare: bare, visto: visto,
    core: core,
    paragraphs: paragraphs,
    allTokens: allTokens,
    glossFor: glossFor,
    mcTargets: mcTargets,
    mcOptions: mcOptions,
    huntTargets: huntTargets, evidence: evidence, pares: pares,
    gradeHunt: gradeHunt,
    session: session,
    byId: byId,
    isOpen: isOpen,
    next: next
  };

  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Letture = api;
})(typeof window !== "undefined" ? window : globalThis);
