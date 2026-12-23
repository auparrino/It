/*
 * Las opciones de un ejercicio de elegir: formas de verdad que compiten con la
 * respuesta.
 *
 * La norma («exigencia»): un ejercicio de elegir se contesta sabiendo la regla,
 * no de vista.  Por eso una opción mala es siempre una palabra que existe
 * («verrò / verrei / venivo», «den / dem / der»), nunca una inventada
 * («bota», «avesi») ni la misma sin una tilde, y ninguna se cae sola porque
 * el sujeto ya está escrito.  La controla tools/lib/test_exigencia.js.
 *
 *   Rivales.learn(course)      junta las palabras del idioma que el curso usa
 *   Rivales.real(palabra)      ¿existe? (para el curso)
 *   Rivales.of(palabra, o)     formas reales que compiten, la más parecida antes
 *   Rivales.choice(ítem, o)    el ítem de escribir, para elegir (o null)
 *   Rivales.build(ítem, o)     una oración, para armar con piezas que confunden
 *   Rivales.gap(oración, i, o) una oración real con un hueco
 *
 * Lo propio de cada idioma (las terminaciones, qué tiempos son
 * intercambiables) está en LANG.rules.rivals.
 */
(function (root) {
  "use strict";
  var LG = root.LANG || {}, RV = (LG.rules || {}).rivals || {}, DR = (LG.rules || {}).distract || {}, CR = (LG.rules || {}).conj || {};
  var LEX = null, VERB = null, STEMS = null, SEEN = null, NOUNS = {}, KNOWN = {};
  var W = /[a-zà-öø-ÿ\u0370-\u03ff\u1f00-\u1fff]+(?:'(?=[a-zà-ÿ]))?/gi;

  function low(s) { return String(s == null ? "" : s).replace(/’/g, "'").toLowerCase(); }
  function fold(s) { return low(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ"); }
  function shuffle(a, rnd) {
    a = a.slice(); rnd = rnd || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function lev(a, b) {
    var p = [], c, i, j;
    for (j = 0; j <= b.length; j++) p[j] = j;
    for (i = 1; i <= a.length; i++) {
      c = [i];
      for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }

  /* ------------------------------------------------- las palabras que hay */

  function learn(course) {
    if (!course || SEEN === course) return;
    SEEN = course; LEX = {}; KNOWN = {};
    (course.weeks || []).forEach(function (w) { KNOWN[w.week] = w.known; });
    STEMS = null; VERB = null;
    var add = function (s) { (low(s).match(W) || []).forEach(function (w) { LEX[w.replace(/'$/, "")] = (LEX[w.replace(/'$/, "")] || 0) + 1; }); };
    var bare = function (s) { return String(s || "").replace(/\*\*[^*]+\*\*/g, " ").replace(/\*/g, ""); };
    (course.items || []).forEach(function (it) { add(it.answer); (it.accept || []).forEach(add); });
    (course.weeks || []).forEach(function (w) {
      (w.vocab || []).forEach(function (v) { add(v[0]); add(v[2]); });
      ((w.lesson || {}).blocks || []).forEach(function (b) { (b.ex || []).forEach(function (p) { add(bare(p[0])); }); });
    });
    ((root.Letture && root.Letture.EPISODI) || []).forEach(function (e) { add(typeof e.text === "string" ? e.text : ""); });
    ((root.Frasi && root.Frasi.ALL) || []).forEach(function (f) { add(f.it); });
    (RV.extra || []).forEach(add);
    ["classes"].forEach(function (k) { (DR[k] || []).forEach(function (cl) { cl.forEach(add); }); });
    verbs();
    Object.keys(VERB || {}).forEach(add);
    NOUNS = {};
    Object.keys(course.genders || {}).forEach(function (n) { NOUNS[low(n)] = 1; });
  }
  function real(w) {
    if (!LEX) return true;
    var l = low(w).replace(/'$/, "");
    if (LEX[l]) return true;
    var D = root.Diagnosi;
    if (D && D.verbForms) { try { if ((D.verbForms(l) || []).length) return true; } catch (e) { /* */ } }
    return !!(RV.real && adjective(l) && RV.real(l, function (x) { return !!LEX[x]; }));
  }
  // Not a form of a noun or of a verb: only then do the endings of the
  // adjectives (LANG.rules.rivals.paradigm) make real words.
  function adjective(l) {
    return !NOUNS[l] && !(VERB && VERB[l]) && !["e", "en", "er", "es", "em"].some(function (e) {
      var st = l.slice(-e.length) === e ? l.slice(0, -e.length) : ""; return st.length > 2 && (NOUNS[st] || VERB && VERB[st]);
    });
  }
  function allReal(s) { return (low(s).match(W) || []).every(real); }

  /* ------------------------------------------------------------- el verbo */

  // form → [{ v, t, p }] of the verb cards (languages without a conjugator).
  function verbs() {
    VERB = {};
    var D = root.VERBOS_DATA;
    ((D && D.verbos) || []).forEach(function (v) {
      Object.keys(v.f || {}).forEach(function (t) {
        (v.f[t] || []).forEach(function (f, p) { if (f) (VERB[low(f)] = VERB[low(f)] || []).push({ v: v, t: t, p: p, f: f }); });
      });
    });
  }
  function weekOfTense(t) {
    var D = root.VERBOS_DATA, x = ((D && D.tiempos) || []).filter(function (k) { return k.id === t; })[0];
    return x ? x.week : 1;
  }
  /* The other forms of the verb: [{ f, same: person kept, t }].  Only of the
     tenses already taught (o.known, or by the week of the verb cards). */
  function verbForms(w, o) {
    var out = [], l = low(w), D = root.Diagnosi, C = root.Conjugator || root.Conj;
    var push = function (f, same, t) { if (f && low(f) !== l) out.push({ f: f, same: same, t: t }); };
    if (C && D && D.verbForms) {
      var vf = [];
      try { vf = D.verbForms(l) || []; } catch (e) { vf = []; }
      if (!vf.length) return null;
      var hit = vf.filter(function (x) { return !o.known || o.known.indexOf(x.tense) >= 0; })[0] || vf[0];
      if (o.tense) hit = vf.filter(function (x) { return x.tense === o.tense; })[0] || hit;
      var tenses = (o.known && o.known.length ? o.known : C.SIMPLE_TENSES || C.ALL_TENSES || []).slice();
      if (tenses.indexOf(hit.tense) < 0) tenses.unshift(hit.tense);
      var skip = ((LG.rules || {}).persons || {}).skip || CR.skip || [];
      tenses.forEach(function (t) {
        var fs = [];
        try { fs = C.conjugate(hit.lemma, t); } catch (e) { return; }
        fs.forEach(function (f, p) { if (f && skip.indexOf(p) < 0 && f.indexOf(" ") < 0) push(f, vf.some(function (x) { return x.lemma === hit.lemma && x.p === p; }), t); });
      });
      return { tense: hit.tense, list: out };
    }
    var es = VERB && VERB[l];
    if (!es) return null;
    var e0 = es[0];
    Object.keys(e0.v.f).forEach(function (t) {
      if (weekOfTense(t) > (o.week || 52)) return;
      e0.v.f[t].forEach(function (f, p) {
        if (f && f.split(" ").length === String(w).trim().split(" ").length) push(f, es.some(function (x) { return x.p === p; }), t);
      });
    });
    return { tense: e0.t, list: out };
  }

  /* ------------------------------------------- la misma palabra, otra forma */

  function stemOf(w) {
    var f = fold(w), es = RV.endings || [], best = "";
    es.forEach(function (e) { if (e.length > best.length && f.length - e.length >= 3 && f.slice(-e.length) === e) best = e; });
    return f.slice(0, f.length - best.length);
  }
  function family(w) {
    if (!STEMS) {
      STEMS = {};
      Object.keys(LEX || {}).forEach(function (x) { var s = stemOf(x); (STEMS[s] = STEMS[s] || []).push(x); });
    }
    return (STEMS[stemOf(w)] || []).filter(function (x) { return fold(x) !== fold(w); });
  }

  /* ----------------------------------------------------------- los rivales */

  /* o: { week, known (tenses taught), text (prompt and sentence), rnd, n,
          not (forms accepted too) } → the best n rivals, real words. */
  function of(word, o) {
    o = Object.assign({}, o || {});
    // only tenses already taught (week.known)
    if (!o.known && o.week && KNOWN[o.week] && KNOWN[o.week].length) o.known = KNOWN[o.week];
    var n = o.n || 3, rnd = o.rnd || Math.random, l = low(word).trim(), out = [];
    // two forms that differ in an accent are the same option, unless in this
    // language the mark is another form (hatte / hätte: rivals.marks)
    var key = RV.marks ? low : fold, no = {}; no[key(l)] = 1;
    (o.not || []).forEach(function (x) { no[key(x)] = 1; });
    var up = String(word).charAt(0) !== l.charAt(0);
    var same = (DR.same || []).concat(RV.alike || []).filter(function (g) { return g.indexOf(l) >= 0; });
    var push = function (f) {
      f = low(f).trim();
      if (/'$/.test(f) && !/'$/.test(l)) return;             // «l'» only against another elision
      if (bothGenders(l, f, o.sentence)) return;
      if (!f || no[key(f)] || same.some(function (g) { return g.indexOf(f) >= 0; })) return;
      no[key(f)] = 1;
      out.push(up ? f.charAt(0).toUpperCase() + f.slice(1) : f);
    };
    // a verb with a pronoun glued on (fagli, lasciala): the other pronouns
    if (DR.glued && o.it) (DR.glued(l, o.it) || []).filter(allReal).forEach(push);
    // the article, the contraction, the pronoun: the others of its class
    var closed = [];
    [DR.artSg, DR.artPl].forEach(function (a) { if (a && a.indexOf(l) >= 0) closed = closed.concat(a); });
    Object.keys(DR.prepArt || {}).forEach(function (p) { if (DR.prepArt[p].indexOf(l) >= 0) closed = closed.concat(DR.prepArt[p]); });
    if (closed.length < 3) (DR.classes || []).forEach(function (cl) { if (cl.indexOf(l) >= 0) closed = closed.concat(cl); });
    var vf = closed.length ? null : verbForms(l, o);
    if (closed.length) shuffle(closed, rnd).sort(function (a, b) { return Math.abs(a.length - l.length) - Math.abs(b.length - l.length); }).forEach(push);
    if (vf) {
      // The person is given by the subject: what is in play is the tense
      // and the mood.  A tense that would also be right in the sentence
      // (pienso ir / iré) is only an option when the exercise names it.
      var named = !!o.named || namesTense(o.text), swap = (RV.swap || {})[vf.tense] || [];
      var tenses = shuffle(vf.list.filter(function (x) { return x.same && x.t !== vf.tense && (named || swap.indexOf(x.t) < 0); }), rnd)
        .sort(function (a, b) { return Math.min(4, lev(fold(a.f), fold(l))) - Math.min(4, lev(fold(b.f), fold(l))); });
      var persons = shuffle(vf.list.filter(function (x) { return !x.same && x.t === vf.tense; }), rnd)
        .sort(function (a, b) { return lev(fold(a.f), fold(l)) - lev(fold(b.f), fold(l)); });
      if (named) { tenses.slice(0, 1).forEach(function (x) { push(x.f); }); persons.slice(0, 2).forEach(function (x) { push(x.f); }); }
      else { tenses.slice(0, 2).forEach(function (x) { push(x.f); }); persons.slice(0, 1).forEach(function (x) { push(x.f); }); }
      if (out.length < n) persons.concat(tenses).forEach(function (x) { push(x.f); });
    }
    if (!closed.length && !vf || out.length < 2 && l.length > 3) {
      var fam = (RV.paradigm && adjective(l) && RV.paradigm(l, real)) || [];
      fam.concat(shuffle(family(l), rnd).sort(function (a, b) { return lev(fold(a), fold(l)) - lev(fold(b), fold(l)); })).forEach(push);
    }
    return out.slice(0, n);
  }
  /* «Non sono riuscito / riuscita»: who speaks can be either, so the other
     gender is right too when the sentence does not say who it is
     (LANG.rules.rivals: gender, the endings that go in pairs; me, the verbs
     of «yo», «vos», «nosotros»). */
  function bothGenders(a, b, sentence) {
    if (!RV.gender || !RV.me || !sentence || !RV.me.test(low(sentence))) return false;
    a = fold(a); b = fold(b);
    return RV.gender.some(function (g) {
      return [[0, 1], [1, 0]].some(function (k) {
        var x = g[k[0]], y = g[k[1]];
        return a.slice(-x.length) === x && b.slice(-y.length) === y && a.slice(0, a.length - x.length) === b.slice(0, b.length - y.length);
      });
    });
  }
  function namesTense(t) { return !!(t && RV.tenseWords && RV.tenseWords.test(t)); }

  /* ------------------------------------------------------- los ejercicios */

  function copyOf(it) { var c = {}; Object.keys(it).forEach(function (k) { c[k] = it[k]; }); return c; }
  function text(it) { return (it.prompt || "") + " " + (it.stem || ""); }

  // A written item, to choose: its answer among real forms, or null.
  function choice(it, o) {
    o = o || {};
    var ans = String(it.answer || "").trim();
    // a piece of a word (___schmerzen, spiel-er): not a form among forms
    if (!ans || /[|]|^-|-$/.test(ans)) return null;
    var piece = /[\p{L}]_{3,}|_{3,}[\p{L}]/u.test(it.stem || "");
    var toks = ans.split(/\s+/), opts = [], acc = (it.accept || []).concat([ans]);
    var base = { week: o.week, known: o.known, rnd: o.rnd, text: text(it), not: acc, sentence: toks.length === 1 ? it.stem || "" : ans };
    // what the sentence says about the gap (LANG.rules.distract.variants)
    var gv = toks.length === 1 && DR.variants && DR.variants(it, low(ans));
    if (gv && gv.list) opts = shuffle(gv.list.filter(function (x) { return !(DR.same || []).some(function (g) { return g.indexOf(low(x)) >= 0 && acc.some(function (a) { return g.indexOf(low(a)) >= 0; }); }) && !acc.some(function (a) { return fold(a) === fold(x); }) && fold(x) !== fold(ans) && (piece || real(x)); }), o.rnd).slice(0, 3);
    if (piece && opts.length < 2) return null;
    if (toks.length === 1 && opts.length < 2) opts = of(ans, Object.assign({ n: 3, it: it }, base));
    else if (toks.length === 1) opts = opts.map(function (x) { return ans.charAt(0) !== low(ans).charAt(0) ? x.charAt(0).toUpperCase() + x.slice(1) : x; });
    else {
      // a sentence or a phrase: the same one with one form changed for a rival
      var ok = {}; acc.forEach(function (a) { ok[fold(a).replace(/[^\p{L}\s]/gu, "").trim()] = 1; });
      var keys = keysOf(toks, base).slice(0, 4);
      for (var r = 0; r < 3 && opts.length < 3; r++) keys.forEach(function (k) {
        if (opts.length >= 3 || !k.r[r]) return;
        var c = toks.slice(), m = /^([«"(¿¡]*)(.*?)([.,;:!?»")…]*)$/.exec(c[k.i]);
        c[k.i] = m[1] + k.r[r] + m[3];
        var s = c.join(" ");
        if (!ok[fold(s).replace(/[^\p{L}\s]/gu, "").trim()] && opts.indexOf(s) < 0) opts.push(s);
      });
    }
    if (opts.length < 2) return null;
    var c = copyOf(it);
    c.type = "choice"; c.orig = it.type; c.recog = true;
    c.otherAnswers = [];                       // every option is the answer with one form changed
    c.options = shuffle(opts.slice(0, 3).concat([ans]), o.rnd);
    return c;
  }
  // The words of a sentence that carry its grammar, with their rivals: the
  // verb first, then the short words (article, preposition, pronoun).
  function keysOf(toks, base) {
    var out = [];
    toks.forEach(function (t, i) {
      var m = /^[«"(¿¡]*(.*?)[.,;:!?»")…]*$/.exec(t), w = m ? m[1] : t;
      if (!w || !/^[^\d]+$/.test(w)) return;
      if (i > 0 && /^\p{Lu}/u.test(w) && !RV.capitals) return;              // a name
      var r = of(w, Object.assign({}, base, { n: 3, named: false }));
      if (!r.length) return;
      var v = VERB && VERB[low(w)] || (root.Diagnosi && root.Diagnosi.verbForms && (root.Diagnosi.verbForms(low(w)) || []).length);
      out.push({ i: i, w: w, r: r, s: (v ? 3 : low(w).length <= 5 ? 2 : 1) + (base.rnd || Math.random)() });
    });
    return out.sort(function (a, b) { return b.s - a.s; });
  }

  // A sentence of 3 to 9 words, to build: its words and two or three real
  // forms that compete with them.
  function build(it, o) {
    o = o || {};
    var ans = String(it.answer || "").trim(), toks = ans.split(/\s+/);
    if (toks.length < 3 || toks.length > 9 || /[|\/]/.test(ans)) return null;
    var base = { week: o.week, known: o.known, rnd: o.rnd, text: text(it), not: [], sentence: ans };
    var clean = toks.map(function (t, i) {
      var w = t.replace(/[.,;:!?…»«"()¿¡]+/g, "");
      // the capital of the first word must not give the start away
      return i === 0 && !(RV.capitals && RV.capitals(w)) && real(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
    }).filter(Boolean);
    var have = {}; clean.forEach(function (w) { have[low(w)] = 1; });
    var extra = [];
    keysOf(toks, base).forEach(function (k) {
      if (extra.length >= 3) return;
      var r = k.r.filter(function (x) { return !have[low(x)]; })[0];
      if (r) { have[low(r)] = 1; extra.push(k.i === 0 && !(RV.capitals && RV.capitals(r)) ? r.charAt(0).toLowerCase() + r.slice(1) : r); }
    });
    if (extra.length < 2) return null;
    var c = copyOf(it);
    c.type = "tiles"; c.orig = it.type; c.recog = true; c.otherAnswers = []; c.spare = extra.length;
    c.tiles = shuffle(clean.concat(extra), o.rnd);
    return c;
  }

  /* A real sentence with a gap in the word i (a use of a word, an example of
     the lesson): { stem, answer, options } or null. */
  function gap(sentence, i, o) {
    var toks = String(sentence).split(/\s+/), m = /^([«"(¿¡]*)(.*?)([.,;:!?»")…]*)$/.exec(toks[i] || "");
    if (!m || !m[2]) return null;
    var r = of(m[2], Object.assign({ n: 2, text: sentence, sentence: sentence }, o || {}));
    if (r.length < 2) return null;
    var c = toks.slice(); c[i] = m[1] + "___" + m[3];
    return { stem: c.join(" "), answer: m[2], options: shuffle(r.concat([m[2]]), (o || {}).rnd) };
  }

  /* ¿Vale como ejercicio de elegir?  Not every wrong option may be an
     invented word, nor the answer with another accent. */
  function fair(answer, options) {
    var a = {}; (low(answer).match(W) || []).forEach(function (w) { a[w] = 1; });
    var bad = (options || []).filter(function (x) { return x !== answer; });
    return bad.some(function (x) { return (RV.marks ? low(x) !== low(answer) : fold(x) !== fold(answer)) && (low(x).match(W) || []).every(function (w) { return a[w] || real(w); }); });
  }

  var api = { learn: learn, real: real, allReal: allReal, of: of, choice: choice, build: build, gap: gap, fair: fair, fold: fold };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Rivales = api;
})(typeof window !== "undefined" ? window : globalThis);
