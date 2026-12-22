/*
 * «Repasar leyendo»: las palabras vencidas del repaso, dentro de un texto.
 *
 * El alumno dijo que lo aleja ejercitar con fichas sueltas y que lo trae
 * leer.  Acá el repaso es una lectura: se elige, entre los textos ya
 * abiertos, el que junta más palabras vencidas; esas palabras quedan
 * marcadas y, al tocarlas, primero hay que acordarse (tres significados)
 * y después se ve la ficha.  Cada una mueve su tarjeta de repaso.
 *
 * Por qué rinde: recuperar una palabra en oraciones distintas retiene más
 * que recuperarla siempre en la misma (práctica de recuperación variada).
 * Como elegir entre tres es más fácil que escribir, un acierto cuenta como
 * «Hard»: la ficha se aleja, pero menos que con una respuesta escrita.
 *
 * Una función pura, sin DOM (se prueba en node:
 * tools/lib/test_repasoleer.js); la pantalla la arma app.js.
 *
 *   RepasoLeer.due(cards, vocab, now)         { palabra: {id, w, es, ex, due} }
 *   RepasoLeer.targets(ep, due, glossario)    [{i, id, w, es, ex}] en orden de lectura
 *   RepasoLeer.grams(ep, data, store, now)    hasta tres «¿por qué va así?» de ese texto
 *   RepasoLeer.pick(eps, due, glossario, o)   { ep, targets } o null (menos de MIN)
 *   RepasoLeer.options(t, vocab, rnd)         tres significados, uno bien
 *   RepasoLeer.sentence(ep, i)                la oración de esa palabra, en tres pedazos
 */
(function (root) {
  "use strict";

  var MIN = 4;        // con menos, el texto no alcanza para llamarlo repaso
  var MAX = 10;       // más marcas que esto y deja de ser leer

  function L() { return root.Letture; }
  function words(s) {
    return String(s || "").toLowerCase().split(/[^a-záéíóúüñ]+/).filter(function (x) { return x.length >= 4; });
  }
  // Two Spanish glosses speak of the same thing (vivir / vivir, quedarse).
  function akin(a, b) {
    var wa = words(a), wb = words(b);
    if (!wa.length || !wb.length) return String(a || "").trim().toLowerCase() === String(b || "").trim().toLowerCase();
    return wa.some(function (x) { return wb.some(function (y) { return x.slice(0, 4) === y.slice(0, 4); }); });
  }

  // The words of the course (week.vocab) whose card is due.
  function due(cards, vocab, now) {
    var out = {};
    now = now || Date.now();
    (vocab || []).forEach(function (v) {
      var w = String(v[0]).toLowerCase(), c = (cards || {})["v:" + v[0]];
      if (!c || !c.due || c.due > now || /\s/.test(w) || w.length < 3) return;
      out[w] = { id: "v:" + v[0], w: v[0], es: v[1], ex: v[2] || "", due: c.due };
    });
    return out;
  }

  /* The due words of a text, the first time each one appears.  Another form
     of the word counts when the glossary says so (abita → abitare); a gloss
     of the text or of the glossary that says something else rules it out
     (pesca, durazno / pesca, de pescar). */
  function targets(ep, dueWords, glossario) {
    var seen = {}, out = [], G = glossario || {};
    L().allTokens(ep).forEach(function (t, i) {
      var forms = [L().bare(t), L().core(t)], hit = null;
      forms.forEach(function (f) {
        if (hit || !f) return;
        if (dueWords[f]) { hit = dueWords[f]; return; }
        var g = G[f], lemma = g && String(g[0]).toLowerCase();
        if (lemma && dueWords[lemma] && akin(g[1], dueWords[lemma].es)) hit = dueWords[lemma];
      });
      if (!hit || seen[hit.id]) return;
      var here = L().glossFor(ep, t);
      if (here && !akin(here, hit.es)) return;
      seen[hit.id] = 1;
      out.push({ i: i, id: hit.id, w: hit.w, es: hit.es, ex: hit.ex, due: hit.due });
    });
    if (out.length > MAX) {
      // the ones that waited longest, back in reading order
      out = out.slice().sort(function (a, b) { return a.due - b.due; }).slice(0, MAX).sort(function (a, b) { return a.i - b.i; });
    }
    return out;
  }

  /* o.done: { id: time read this way }.  The text with most due words; an
     unread one, or one not used for this lately, wins a near tie. */
  /* Grammar in the text (gramlet_data.js → GRAMLET_DATA): why this form and
     not the one Spanish would choose, with the sentence in sight.  Each
     question has its own card, in its own store (never a debt in the daily
     review): the due ones first, then new ones.  Three at most: reading
     comes first. */
  var GRAMS = 3;
  function grams(ep, data, store, now) {
    var qs = (data || {})[ep.id] || [], toks = null;
    if (!qs.length) return [];
    now = now || Date.now();
    return qs.map(function (q, k) {
      var c = (store || {})[ep.id + "#" + k];
      if (c && c.due > now) return null;
      toks = toks || L().allTokens(ep).map(function (t) { return L().core(t); });
      for (var i = 0, n = 0; i < toks.length; i++) if (toks[i] === q.t && ++n === (q.n || 1)) return { i: i, key: ep.id + "#" + k, w: q.t, gram: q, was: c ? 0 : 1 };
      return null;
    }).filter(Boolean).sort(function (a, b) { return a.was - b.was; }).slice(0, GRAMS);
  }

  function pick(eps, dueWords, glossario, o) {
    o = o || {};
    var now = o.now || Date.now(), best = null;
    (eps || []).forEach(function (ep) {
      if (!ep || !ep.text) return;
      var ts = targets(ep, dueWords, glossario);
      var gs = o.data ? grams(ep, o.data, o.store, now) : [];
      if (ts.length + gs.length < MIN || !ts.length) return;
      var last = (o.done || {})[ep.id] || 0;
      // a word already met in this very text counts less: the gain comes from
      // recalling it in another sentence (Butowska-Buczyńska et al. 2024)
      var fresh = ts.reduce(function (n, t) { return n + ((o.last || {})[t.id] === ep.id ? 0.4 : 1); }, 0);
      var score = fresh + gs.length * 0.5 - (last ? Math.max(0, 6 - (now - last) / 86400000) : 0) + ((o.read || {})[ep.id] ? 0 : 1.5);
      if (!best || score > best.score) best = { ep: ep, targets: ts, grams: gs, score: score };
    });
    return best;
  }

  function shuffle(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // verb, noun with its article, or anything else, by the Spanish gloss
  function kind(es) {
    es = String(es || "").toLowerCase();
    return /^[a-záéíóúñ]+[aeií]r(se)?\b/.test(es) ? "v" : /^(el|la|los|las|un|una)\s/.test(es) ? "n" : "o";
  }
  /* The sentence around the token i, as [before, the word, after]: the sheet
     that asks covers the text, so it has to bring the sentence along. */
  function sentence(ep, i) {
    var k = 0, out = null;
    L().paragraphs(ep).forEach(function (par) {
      var toks = L().tokens(par), from = k;
      k += toks.length;
      if (i < from || i >= k) return;
      var j = i - from, a = j, b = j, END = /[.!?…;·]["»”’)]*$/;
      while (a > 0 && !END.test(toks[a - 1])) a--;
      while (b < toks.length - 1 && !END.test(toks[b])) b++;
      out = [toks.slice(a, j).join(" "), toks[j], toks.slice(j + 1, b + 1).join(" ")];
    });
    return out || ["", "", ""];
  }
  // Three meanings: the right one and two of other words of the course, of the
  // same kind (a verb among verbs) and never a near synonym.
  function options(t, vocab, rnd) {
    var pool = shuffle((vocab || []).filter(function (v) { return v[0] !== t.w && v[1] && !akin(v[1], t.es); }), rnd);
    var same = pool.filter(function (v) { return kind(v[1]) === kind(t.es); }), out = [t.es];
    same.concat(pool).forEach(function (v) { if (out.length < 3 && out.indexOf(v[1]) < 0) out.push(v[1]); });
    return shuffle(out, rnd);
  }

  var api = { MIN: MIN, MAX: MAX, due: due, targets: targets, pick: pick, grams: grams, options: options, akin: akin, sentence: sentence };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.RepasoLeer = api;
})(typeof window !== "undefined" ? window : globalThis);
