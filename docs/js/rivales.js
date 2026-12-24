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
 *   Rivales.named(ítem)        las formas que la consigna enfrenta («hatte o war»)
 *
 * Lo propio de cada idioma está en LANG.rules.rivals:
 *   endings, paradigm, real    las terminaciones
 *   pairs                      los contrastes chicos, que van primero: als / wie
 *   swap                       los tiempos que se confunden: rivales si la
 *                              consigna nombra el tiempo, y nunca si no
 *   versus, sub, anchor        los que están mal aunque no lo nombre: el modo;
 *                              con «ieri», el presente
 *   aux                        los auxiliares que compiten: haben / sein
 *   open                       donde la oración no dice la persona: θέλει να ___
 *   place(palabra, oración)    lo que una palabra es en ese lugar; [] = nada compite
 *   own                        { id: [opciones] | null }, escritas a mano
 */
(function (root) {
  "use strict";
  var LG = root.LANG || {}, RV = (LG.rules || {}).rivals || {}, DR = (LG.rules || {}).distract || {}, CR = (LG.rules || {}).conj || {};
  var MIN = {}, LEX = null, VERB = null, STEMS = null, SEEN = null, NOUNS = {}, KNOWN = {}, FIRST = {};
  var W = /[a-zà-öø-ÿ\u0370-\u03ff\u1f00-\u1fff]+'?/gi;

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
    MIN = {};
    var add = function (s) {
      (low(s).match(W) || []).forEach(function (w) { LEX[w] = (LEX[w] || 0) + 1; });
      (String(s == null ? "" : s).match(W) || []).forEach(function (w) { if (w.charAt(0) === w.charAt(0).toLowerCase()) MIN[low(w)] = 1; });
    };   // («vent'» is not the word «vent»)
    var bare = function (s) { return String(s || "").replace(/\*\*[^*]+\*\*/g, " ").replace(/\*/g, ""); };
    // (an answer in Spanish teaches no word of the language: «boca», «mucho»)
    (course.items || []).forEach(function (it) {
      if (it.dir === "it-es" || /[¿¡ñ]/.test(String(it.answer)) || /significa|quiere decir|significado|en (castellano|español)|¿qué (es|dice)/i.test(String(it.prompt || "") + String(it.stem || ""))) return;
      add(it.answer); (it.accept || []).forEach(add);
    });
    (course.weeks || []).forEach(function (w) {
      (w.vocab || []).forEach(function (v) { add(v[0]); add(v[2]); });
      ((w.lesson || {}).blocks || []).forEach(function (b) { (b.ex || []).forEach(function (p) { add(bare(p[0])); }); });
    });
    ((root.Letture && root.Letture.EPISODI) || []).forEach(function (e) { add(typeof e.text === "string" ? e.text : ""); });
    ((root.Frasi && root.Frasi.ALL) || []).forEach(function (f) { add(f.it); });
    // the week each word is first seen in: before it, it is not an option
    FIRST = {};
    var see = function (s, k) { (low(bare(s)).match(W) || []).forEach(function (w) { if (!FIRST[w] || FIRST[w] > k) FIRST[w] = k; }); };
    (course.items || []).forEach(function (it) { [it.answer, it.stem, it.prompt].concat(it.options || []).forEach(function (x) { see(x || "", it.week || it.wk || 1); }); });
    (course.weeks || []).forEach(function (w) {
      (w.vocab || []).forEach(function (v) { see(v[0], w.week); see(v[2] || "", w.week); });
      ((w.lesson || {}).blocks || []).forEach(function (b) {
        [b.h, b.r, b.warn, b.tip].concat(b.p || [], b.more || []).forEach(function (t) { see(String(t || "").replace(/\*/g, " "), w.week); });
        (b.ex || []).forEach(function (p) { see(p[0], w.week); });
        ((b.table || {}).rows || []).forEach(function (row) { row.forEach(function (c) { see(String(c || "").replace(/\*/g, " "), w.week); }); });
      });
    });
    ((root.Letture && root.Letture.EPISODI) || []).forEach(function (e) { if (typeof e.text === "string") see(e.text, e.week || 52); });
    (RV.extra || []).forEach(add);
    ["classes"].forEach(function (k) { (DR[k] || []).forEach(function (cl) { cl.forEach(add); }); });
    verbs();
    Object.keys(VERB || {}).forEach(add);
    NOUNS = {};
    Object.keys(course.genders || {}).forEach(function (n) { NOUNS[low(n)] = 1; if (RV.plural) RV.plural(low(n)).forEach(function (p) { if (LEX[p]) NOUNS[p] = 1; }); });
  }
  function real(w) {
    if (!LEX) return true;
    var l = low(w);
    if (LEX[l]) return true;
    if (/'$/.test(l)) return false;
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
        (v.f[t] || []).forEach(function (f, p) {
          if (!f) return;
          (VERB[low(f)] = VERB[low(f)] || []).push({ v: v, t: t, p: p, f: f });
          // the form after its particle, alone (να έρθει → έρθει): «θέλει να ___»
          var b = RV.particle && RV.particle.exec(f);
          if (b) (VERB[low(b[1])] = VERB[low(b[1])] || []).push({ v: v, t: t, p: p, f: b[1], bare: 1 });
        });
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
      return { tense: hit.tense, list: out, lemma: hit.lemma, p: vf.filter(function (x) { return x.lemma === hit.lemma && x.tense === hit.tense; }).map(function (x) { return x.p; }) };
    }
    var es = VERB && VERB[l];
    if (!es) return null;
    var after = !!(RV.after && RV.after.test(o.sentence || ""));
    var e0 = es.filter(function (x) { return !!x.bare === after; })[0] || es[0], n = String(w).trim().split(" ").length, had = {};
    var mine = es.filter(function (x) { return x.v === e0.v && x.t === e0.t; });
    Object.keys(e0.v.f).forEach(function (t) {
      if (weekOfTense(t) > (o.week || 52)) return;
      e0.v.f[t].forEach(function (f, p) {
        var b = f && n === 1 && RV.particle && RV.particle.exec(f);
        if (b) f = b[1];
        if (!f || had[t[0] + f] || f.split(" ").length !== n) return;
        had[t[0] + f] = 1;
        push(f, mine.some(function (x) { return x.p === p; }), t);
      });
    });
    return { tense: e0.t, list: out, lemma: e0.v.v, p: mine.map(function (x) { return x.p; }) };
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
    // what means the same as the answer, or as any other answer that is right (tuttavia, invece: mentre)
    var same = (DR.same || []).concat(RV.alike || []).filter(function (g) { return g.indexOf(l) >= 0 || (o.not || []).some(function (x) { return g.indexOf(low(x)) >= 0; }); });
    var push = function (f) {
      f = low(f).trim();
      if (/'$/.test(f) && !/'$/.test(l)) return;             // «l'» only against another elision
      if (!RV.capitals && LEX && LEX[f] && !MIN[f] && !(VERB && VERB[f]) && !up) return;      // the Persians against «last year» (πέρσι / Πέρσες)
      // «δωμάτιό» is only written before μου, σου…
      if ((f.normalize("NFD").match(/\u0301/g) || []).length > 1 && (l.normalize("NFD").match(/\u0301/g) || []).length < 2) return;
      if (bothGenders(l, f, o.sentence)) return;
      if (!f || no[key(f)] || same.some(function (g) { return g.indexOf(f) >= 0; })) return;
      no[key(f)] = 1;
      out.push(up ? f.charAt(0).toUpperCase() + f.slice(1) : f);
    };
    // what the language says of this word in this place (LANG.rules.rivals.place):
    // a list, or [] when it has no forms that compete (a prefix, a particle)
    var pl = RV.place && RV.place(l, o.sentence || "", o);
    if (pl) { shuffle(pl, rnd).forEach(push); return out.slice(0, n); }
    // a verb with a pronoun glued on (fagli, lasciala): the other pronouns
    if (DR.glued && o.it) (DR.glued(l, o.it) || []).filter(allReal).forEach(push);
    // the small contrasts first (als / wie, a / di), then the whole class
    var pairs = [], closed = [];
    (RV.pairs || []).forEach(function (cl) { if (cl.indexOf(l) >= 0) pairs = pairs.concat(cl); });
    [DR.artSg, DR.artPl].forEach(function (a) { if (a && a.indexOf(l) >= 0) closed = closed.concat(a); });
    Object.keys(DR.prepArt || {}).forEach(function (p) { if (DR.prepArt[p].indexOf(l) >= 0) closed = closed.concat(DR.prepArt[p]); });
    if (closed.length < 3) (RV.classes || DR.classes || []).forEach(function (cl) { if (cl.indexOf(l) >= 0) closed = closed.concat(cl); });
    var seen = function (f) { return !o.week || !FIRST[low(f)] || FIRST[low(f)] <= o.week; };
    // the infinitive is written beside the gap: the tenses of that verb, not «é / está»
    if (o.verb && l.indexOf(" ") < 0 && isVerb(l)) pairs = closed = [];
    // (where nouns take a capital, one without it is not a noun: wart, of sein)
    var noun = !!NOUNS[l] && !o.verb && !(RV.capitals && !up && isVerb(l));
    var vf = pairs.length || closed.length || noun ? null : verbForms(l, o);
    shuffle(pairs, rnd).filter(seen).forEach(push);
    if (closed.length && l.indexOf(" ") < 0) shuffle(closed.filter(function (f) { return f.indexOf(" ") < 0 && seen(f); }), rnd).sort(function (a, b) { return Math.abs(a.length - l.length) - Math.abs(b.length - l.length); }).forEach(push);
    if (vf) {
      /* What is in play is the tense and the mood, with the same person.
         - The exercise names the tense: against the one it is mistaken for
           (RV.swap: imperfetto / passato remoto).
         - It does not: only what is wrong whatever the speaker means
           (RV.versus: the mood; RV.anchor: «ieri» against the present).
         Another person is an option in the first weeks, or one to complete,
         and never where the sentence leaves the person open («θέλει να ___»). */
      var named = !!o.named || namesTense(o.text), sw = (RV.swap || {})[vf.tense] || [], vs = named ? [] : against(vf.tense, o.sentence || "");
      var near = function (a, b) { return Math.min(4, lev(fold(a.f), fold(l))) - Math.min(4, lev(fold(b.f), fold(l))); };
      var others = shuffle(vf.list.filter(function (x) { return x.same && x.t !== vf.tense; }), rnd).sort(near);
      var first = others.filter(function (x) { return (named ? sw : vs).indexOf(x.t) >= 0; });
      first.slice(0, 2).forEach(function (x) { push(x.f); });
      if (o.source) others = others.filter(function (x) { return sw.indexOf(x.t) < 0; });   // a translation: the Spanish says the tense
      if (named || o.source) others.slice(0, 3).forEach(function (x) { if (out.length < n) push(x.f); });
      aux(vf, o).forEach(push);
      var open = RV.open && (RV.open.test(o.sentence || "") || /^να /.test(l)) && !/\([^)]*(yo|vos|él|ella|nosotros|ustedes|ellos|ellas|usted|io|tu|lui|lei|noi|voi|loro|eu|ele|ela|nós|eles|εγώ|εσύ|αυτός|εμείς|εσείς|αυτοί)[^)]*\)/.test(o.text || "");
      var room = open ? 0 : (o.week || 1) <= 12 ? n : 1;
      if (room) shuffle(vf.list.filter(function (x) { return !x.same && x.t === vf.tense; }), rnd)
        .sort(function (a, b) { return lev(fold(a.f), fold(l)) - lev(fold(b.f), fold(l)); })
        .forEach(function (x) { if (room > 0 && out.length < n) { var k = out.length; push(x.f); if (out.length > k) room--; } });
    }
    if (!pairs.length && !closed.length && !vf) {
      // a noun, an adjective: its other endings, and never the form of a verb
      var fam = (RV.paradigm && adjective(l) && RV.paradigm(l, real)) || [];
      fam.concat(shuffle(family(l), rnd).sort(function (a, b) { return lev(fold(a), fold(l)) - lev(fold(b), fold(l)); }))
        // («wart», of sein, is not a form of warten)
        .filter(function (f) { return seen(f) && (NOUNS[f] || !isVerb(f)) && (noun || !isVerb(l)); }).forEach(push);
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
  // «maneira de ensinar»: against «ensina» it is thrown out at a glance
  function infinitive(w) {
    var D = root.Diagnosi, l = low(w);
    if (((root.VERBOS_DATA || {}).verbos || []).some(function (x) { return x.v === l; }) && !(LG.code === "el")) return true;
    if (!(RV.infinitive && RV.infinitive.test(l) && D && D.verbForms)) return false;
    // «for», «puder», «vier» end like one, and are forms of ir, poder, vir
    var vf = []; try { vf = D.verbForms(l) || []; } catch (e) { vf = []; }
    return !vf.length || vf.some(function (x) { return low(x.lemma) === l; });
  }
  function isVerb(w) {
    var D = root.Diagnosi;
    if (VERB && VERB[low(w)]) return true;
    try { return !!(D && D.verbForms && (D.verbForms(low(w)) || []).length); } catch (e) { return false; }
  }
  // The tenses that are wrong in this sentence, whatever is meant.
  function against(t, sentence) {
    var out = ((RV.versus || {})[t] || []).slice();
    // «no sé si es / sea»: in a subordinate clause the indicative does not exclude the subjunctive
    if (RV.sub && RV.sub.test(low(sentence))) out = out.filter(function (x) { return !/cong|subj/i.test(x) || /cong|subj/i.test(t); });
    (RV.anchor || []).forEach(function (a) { if (a[0].test(low(sentence)) && a[1].indexOf(t) < 0) out = out.concat(a[1]); });
    return out;
  }
  // The other auxiliary, same tense and person: hat / ist, sono / ho.
  function aux(vf, o) {
    var out = [];
    (RV.aux || []).forEach(function (pr) {
      var k = pr.indexOf(vf.lemma);
      if (k < 0) return;
      var f = formOf(pr[1 - k], vf.tense, vf.p[0]);
      if (f) out.push(f);
    });
    return out;
  }
  function formOf(lemma, tense, p) {
    var C = root.Conjugator || root.Conj;
    if (C && C.conjugate) { try { return C.conjugate(lemma, tense)[p] || ""; } catch (e) { return ""; } }
    var v = ((root.VERBOS_DATA || {}).verbos || []).filter(function (x) { return x.v === lemma; })[0];
    return (v && (v.f[tense] || [])[p]) || "";
  }
  /* The forms the prompt itself sets against each other («Elegí *hatte* o
     *war*», «con με o con χωρίς», «con a, di o da»): those are the options.
     When it names the verbs (haben o sein), the same person of each. */
  var SOLO_ES = /^(el|la|los|las|un|una|unos|unas|de|del|al|lo|que|su)$/;
  function namedIn(it) {
    var ans = String(it.answer || "").trim(), l = low(ans), out = null;
    if (/\p{L}\/\p{L}/u.test((it.prompt || "") + ans)) return null;            // «alcuni/alcune»: two in one
    var T = "[«*“\"]*([\\p{L}'’]+(?: [\\p{L}'’]+)?)[»*”\"]*(?: \\([^)]*\\))?";
    // a prompt in Portuguese: there «o» is the article («com o artigo»)
    var OR = /(^|\s)(com|você|não|uma|do|da|frase com)\s/i.test(it.prompt || "") ? "(?:ou)" : "(?:o|u|ou|oppure)";
    var re = new RegExp(T + "((?:, (?:con )?" + T + ")*),? " + OR + "(?: con| de| en)? " + T, "gu"), m;
    while ((m = re.exec(String(it.prompt || "")))) {
      var ws = [m[1]].concat(m[2] ? m[2].split(/, /).slice(1) : [], m[4]).map(function (x) {
        return String(x).replace(/\([^)]*\)/g, "").replace(/[«»*“”"]/g, "").replace(/^con /, "").trim(); });
      // bare words: the last of the first piece, the first of the last («Completá con a o di según…»)
      var tryOn = function (list) {
        // «*nicht* o la forma de *kein*»: that «la» is the Spanish of the prompt
        if (RV.capitals && list.some(function (x) { return SOLO_ES.test(x) && low(x) !== l; })) return;
        if (out || list.length < 2 || !list.every(function (x) { return x && allReal(x); })) return;
        if (list.some(function (x) { return low(x) === l; })) { out = list; return; }
        // the verbs, or the same two in another person
        var vf = ans.indexOf(" ") < 0 && verbForms(l, {});
        if (!vf || list.length !== 2) return;
        var lem = list.map(function (x) { var y = verbForms(low(x), {}); return y ? y.lemma : isVerbLemma(low(x)) ? low(x) : null; });
        var k = lem.indexOf(vf.lemma);
        if (k < 0 || !lem[1 - k] || lem[0] === lem[1]) return;
        var f = formOf(lem[1 - k], vf.tense, vf.p[0]);
        if (f) out = [ans, f];
      };
      tryOn(ws);
      tryOn(ws.map(function (x, i) { var p = x.split(" "); return i === 0 ? p[p.length - 1] : p[0]; }));
    }
    if (!out) return null;
    var seenW = {};
    out = out.map(function (x) { return low(x) === l ? ans : ans.charAt(0) !== l.charAt(0) ? x.charAt(0).toUpperCase() + x.slice(1) : low(x) === x || RV.capitals ? x : low(x); })
      .filter(function (x) { var k = low(x); if (seenW[k]) return false; seenW[k] = 1; return true; });
    return out.length >= 2 && out.indexOf(ans) >= 0 ? out : null;
  }
  function isVerbLemma(w) {
    var C = root.Conjugator || root.Conj;
    if (((root.VERBOS_DATA || {}).verbos || []).some(function (x) { return x.v === w; })) return true;
    try { return !!(C && C.conjugate && C.conjugate(w, "presente")[0]); } catch (e) { return false; }
  }
  // Do these forms belong to several tenses (scrisse / scrive)?
  function cruza(forms) {
    var D = root.Diagnosi, all = null;
    if (!(D && D.verbForms)) return false;
    return forms.every(function (f) { var t = []; try { t = (D.verbForms(low(f)) || []).map(function (x) { return x.tense; }); } catch (e) { t = []; } all = all ? all.filter(function (x) { return t.indexOf(x) >= 0; }) : t; return t.length; }) && !all.length;
  }
  // Is this a form of the verb the label names («pagare (pagar)» → paghino)?
  function esDe(form, label) {
    var D = root.Diagnosi, l = low(form), ws = low(label).match(W) || [];
    if (VERB && VERB[l] && VERB[l].some(function (x) { return ws.indexOf(low(x.v.v)) >= 0; })) return true;
    try { return !!(D && D.verbForms) && (D.verbForms(l) || []).some(function (x) { return ws.indexOf(low(x.lemma)) >= 0; }); } catch (e) { return false; }
  }
  /* The tense all these forms share (a table of one tense), with its name and
     whether a form is of it: { label, has(form) }, or null if they are of
     several or are not verbs. */
  function tenseOf(forms) {
    var D = root.Diagnosi, C = root.Conjugator || root.Conj, all = null;
    if (!(D && D.verbForms && C && C.TENSE_LABELS)) return null;
    var of1 = function (f) { try { return (D.verbForms(low(f)) || []).map(function (x) { return x.tense; }); } catch (e) { return []; } };
    var ok = forms.length > 1 && forms.every(function (f) { var t = of1(f); all = all ? all.filter(function (x) { return t.indexOf(x) >= 0; }) : t.filter(function (x, i) { return t.indexOf(x) === i; }); return all.length; });
    return ok && all.length === 1 ? { label: C.TENSE_LABELS[all[0]] || all[0], has: function (f) { return of1(f).indexOf(all[0]) >= 0; } } : null;
  }
  function namesTense(t) { return !!(t && RV.tenseWords && RV.tenseWords.test(t)); }

  /* ------------------------------------------------------- los ejercicios */

  function copyOf(it) { var c = {}; Object.keys(it).forEach(function (k) { c[k] = it[k]; }); return c; }
  function text(it) { return (it.prompt || "") + " " + (it.stem || ""); }

  // A written item, to choose: its answer among real forms, or null.
  function choice(it, o) {
    if (it.type === "dictation") return null;                 // a dictation among options is not listened to
    o = o || {};
    var ans = String(it.answer || "").trim(), own = (RV.own || {})[it.id];
    if (own === null) return null;                // better written than chosen
    if (own) return asChoice(it, own.concat([ans]), o);
    if (spanish(it)) return null;                 // the rivals are of the language, not of the Spanish
    // a piece of a word (___schmerzen, spiel-er): not a form among forms
    if (!ans || /[|\/]|^-|-$/.test(ans)) return null;
    var piece = /[\p{L}]_{3,}|_{3,}[\p{L}]/u.test(it.stem || "");
    var toks = ans.split(/\s+/), opts = [], acc = (it.accept || []).concat([ans]);
    var base = { week: o.week, known: o.known, rnd: o.rnd, text: text(it), not: acc, sentence: toks.length === 1 ? it.stem || "" : ans,
      source: fromSpanish(it), verb: it.type === "conjugate" || /\([\p{L}]+(are|ere|ire|rre|rsi|ar|er|ir|ôr|en|ω|μαι)\b/u.test(text(it)) };
    // what the sentence says about the gap (LANG.rules.distract.variants)
    var gv = toks.length === 1 && DR.variants && DR.variants(it, low(ans));
    if (gv && gv.list) opts = shuffle(gv.list.filter(function (x) { return !(DR.same || []).some(function (g) { return g.indexOf(low(x)) >= 0 && acc.some(function (a) { return g.indexOf(low(a)) >= 0; }); }) && !acc.some(function (a) { return fold(a) === fold(x); }) && fold(x) !== fold(ans) && (piece || real(x)); }), o.rnd).slice(0, 3);
    if (piece && opts.length < 2) return null;
    var nm = namedIn(it);
    if (nm) {
      nm = nm.filter(function (x) { return x === ans || !acc.some(function (a) { return low(a) === low(x); }); });
      if (nm.length >= 2) {
        // two named: that is the exercise; a third form only if it is of the same pair
        return asChoice(it, shuffle(nm.filter(function (x) { return x !== ans; }), o.rnd).slice(0, 3).concat([ans]), o);
      }
    }
    // a compound tense (tinha dito, ho mangiato): the auxiliary moves in time, it does not become another verb
    if (toks.length === 2 && isVerb(toks[0]) && !RV.capitals) base.verb = true;
    // the whole form of a verb of two words (θα πίνω, habe gemacht)
    var whole = toks.length === 2 && VERB && VERB[low(ans)];
    if (toks.length === 2 && (RV.pairs || []).some(function (g) { return g.indexOf(low(ans)) >= 0; })) whole = 1;      // «te lo» among «me lo», «glielo»
    if (whole && opts.length < 2) opts = of(ans, Object.assign({ n: 3, it: it }, base, { sentence: it.stem || "" }));
    if (toks.length === 1 && opts.length < 2) opts = of(ans, Object.assign({ n: 3, it: it }, base));
    else if (whole && opts.length >= 2) { /* done */ }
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
        if (/(^|\s)(\S+)\s\2(\s|$)/.test(low(s))) return;               // «Αν αν»
        if (!ok[fold(s).replace(/[^\p{L}\s]/gu, "").trim()] && opts.indexOf(s) < 0) opts.push(s);
      });
    }
    if (opts.length < 2) return null;
    return asChoice(it, opts.slice(0, 3).concat([ans]), o);
  }
  /* A translation, to choose: the sentence with one gap, where its rule is
     (the word the note marks; if it marks none, the verb or a short word), and
     the forms that compete there.  Four whole sentences that differ in a word
     are read four times, and the odd one is thrown out at a glance. */
  function hueco(it, o) {
    o = o || {};
    var ans = String(it.answer || "").trim(), toks = ans.split(/\s+/), acc = (it.accept || []).concat([ans]);
    if (toks.length < 3 || /[|\/]/.test(ans) || spanish(it) || (RV.own || {})[it.id] === null) return null;
    var base = { week: o.week, known: o.known, rnd: o.rnd, text: text(it), not: [], sentence: ans, source: fromSpanish(it) };
    var plano = function (s) { return fold(s).replace(/[^\p{L}\s']/gu, "").replace(/\s+/g, " ").trim(); }, ok = {}, nota = {};
    acc.forEach(function (a) { ok[plano(a)] = 1; });
    (String(it.note || "").replace(/\*\*/g, "").match(/\*[^*]+\*/g) || []).forEach(function (m) { (low(m).match(W) || []).forEach(function (w) { nota[w] = 1; }); });
    // what the note speaks of, in that form or in the one of the dictionary (*sein*: sind)
    var DV = root.Devolucion, dice = function (w) { w = low(w); if (nota[w] || w.length > 3 && DV && DV.hasWord(it.note, w)) return true; var v = DV && DV.verbo ? DV.verbo(w) : null; return !!(v && v.some(function (x) { return nota[low(x.v)]; })); };
    var l = keysOf(toks, base).sort(function (a, b) { return (dice(b.w) ? 10 : 0) + b.s - (dice(a.w) ? 10 : 0) - a.s; });
    for (var j = 0; j < l.length; j++) {
      var k = l[j], m = /^([«"(¿¡]*)(.*?)([.,;:!?»")…]*)$/.exec(toks[k.i]), con = function (x) { var c = toks.slice(); c[k.i] = m[1] + x + m[3]; return c.join(" "); };
      var r = k.r.filter(function (x) { var s = con(x); return !ok[plano(s)] && !/(^|\s)(\S+)\s\2(\s|$)/.test(low(s)); });
      if (r.length < 2) continue;
      var c = asChoice(it, r.slice(0, 3).concat([k.w]), o);
      c.tema = dice(k.w);
      // the word that can be asked is not the one of the lesson («Wir sind ___ Hause geblieben», in the week of sein): the whole sentence, with pieces
      if (!c.tema && build(it, o)) return null;
      c.prompt = "Completá: «" + String(it.stem || "").replace(/^[¡¿]?«|»[.!?]?$/g, "") + "»"; c.stem = con("___"); c.answer = k.w; c.accept = [k.w]; c.frase0 = ans;
      return c;
    }
    return null;
  }
  function asChoice(it, options, o) {
    var c = copyOf(it);
    c.type = "choice"; c.orig = it.type; c.recog = true;
    c.otherAnswers = [];                       // every option is the answer with one form changed
    c.options = shuffle(options, (o || {}).rnd);
    if (options.length === 2) c.duel = true;
    return c;
  }
  function fromSpanish(it) { return it.type === "translate" || /traduc/i.test(it.prompt || ""); }
  function spanish(it) { return it.dir === "it-es" || /traduc\w* al (castellano|español)|qué significa/i.test(it.prompt || ""); }
  // The words of a sentence that carry its grammar, with their rivals: the
  // verb first, then the short words (article, preposition, pronoun).
  function keysOf(toks, base) {
    var out = [];
    toks.forEach(function (t, i) {
      var m = /^[«"(¿¡]*(.*?)[.,;:!?»")…]*$/.exec(t), w = m ? m[1] : t;
      if (!w || !/^[^\d]+$/.test(w)) return;
      if (i > 0 && /^\p{Lu}/u.test(w) && !RV.capitals) return;              // a name
      // after an article there is a noun, not a verb («il sei», «un bacio»)
      var before = i > 0 ? low(toks[i - 1]) : "", art = RV.nounAfter && RV.nounAfter.test(before) || [DR.artSg, DR.artPl].some(function (a) { return a && a.indexOf(before) >= 0; });
      var r = art && !NOUNS[low(w)] && isVerb(w) || infinitive(w) ? [] : of(w, Object.assign({}, base, { n: 3, named: false }));
      // a pronoun without a verb beside it is no rival («Lhe advogado contestou»), nor «mim / ti» without its preposition
      var next = low(String(toks[i + 1] || "").replace(/[.,;:!?…»]+$/, "")), conVerbo = isVerb(next) || infinitive(next);
      if (!RV.capitals) r = r.filter(function (x) {
        x = low(x);
        return !(/^(lhe|lhes|me|te|se|nos|mi|ti|ci|vi|ne|gli|li)$/.test(x) && !conVerbo) && !(/^(mim|ti|si)$/.test(x) && !/^(a|para|de|por|com|em|sem|di|da|per|con|su|tra|fra)$/.test(before)) &&
          !(/^(três|dois|tre|due)$/.test(x) && low(w).length > 3);
      });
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
    if (toks.length < 3 || toks.length > 9 || /[|\/]/.test(ans) || spanish(it) || (RV.own || {})[it.id] === null) return null;
    var base = { week: o.week, known: o.known, rnd: o.rnd, text: text(it), not: [], sentence: ans, source: fromSpanish(it) };
    var clean = toks.map(function (t, i) {
      // (only at the ends: «3,2 %» and «9.00» keep their point)
      var w = t.replace(/^[.,;:!?…»«"()¿¡]+|[.,;:!?…»«"()¿¡]+$/g, "");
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

  var api = { learn: learn, leido: function () { return !!LEX; }, real: real, allReal: allReal, of: of, named: namedIn, choice: choice, hueco: hueco, build: build, gap: gap, fair: fair, fold: fold, tenseOf: tenseOf, cruza: cruza, esDe: esDe };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Rivales = api;
})(typeof window !== "undefined" ? window : globalThis);
