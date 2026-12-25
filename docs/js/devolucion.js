/*
 * Las devoluciones: cuándo una respuesta está «cerca» y cuándo no se
 * parece en nada, qué se muestra antes de preguntar la segunda vez, qué
 * dice la consigna cuando el ítem se muestra con opciones, y qué nombres
 * de tiempos y modos puede leer el estudiante según la semana en que va.
 *
 *   Devolucion.far(given, accept, d)   la respuesta no se parece a la correcta
 *                                      («boh», «xx», otra frase): no hay
 *                                      regla que marcar ni error que anotar
 *   Devolucion.near(given, accept, d)  «Casi» de verdad: distancia chica o un
 *                                      error de regla identificado
 *   Devolucion.maskNote(note, answers, stem)   la nota con la respuesta tapada
 *   Devolucion.retryNote(item)         la nota de la segunda vez, tapada, o
 *                                      nada si igual delata la respuesta
 *   Devolucion.choicePrompt(prompt)    «Escribí…» → «Elegí…» para botones
 *   Devolucion.plain(text, week)       los nombres de tiempos y modos que
 *                                      todavía no se enseñaron, en criollo
 *   Devolucion.tidy(d, week)           lo mismo sobre un diagnóstico
 *
 * Después de una respuesta correcta:
 *   Devolucion.slips(given, target)    lo que difiere en una respuesta bien
 *                                      o casi bien (mayúscula, tilde, doble,
 *                                      una letra), palabra por palabra
 *   Devolucion.slipText(s)             «*lunedì* lleva tilde (escribiste…)»
 *   Devolucion.variant(given, item)    la forma aceptada que escribió y las
 *                                      otras que vale aprender («También se
 *                                      dice»)
 *   Devolucion.unsure(o)               correcta pero insegura: pista, segundo
 *                                      intento, repaso de un error, un
 *                                      detalle o mucho tiempo
 *                                      (slowAfter(item) da ese tiempo)
 *   Devolucion.transfer(cat)           la categoría es un calco del español
 *                                      (DEVOLUCION_DATA.transfer)
 *
 * Lo que depende de la lengua (los nombres de los tiempos, la semana en que
 * se enseñan, las categorías que valen aunque la respuesta esté lejos) está
 * en el paquete: docs/lang/<código>/devolucion_data.js (DEVOLUCION_DATA).
 * Las pistas metalingüísticas sirven cuando lo escrito está cerca (Lyster &
 * Ranta 1997); si está lejos, ayuda el modelo completo (Aljaafreh & Lantolf
 * 1994).
 */
(function (root) {
  "use strict";

  function data() { return root.DEVOLUCION_DATA || {}; }
  function groups() {
    var D = root.Diagnosi, L = root.LANG;
    return (D && D.GROUPS) || (L && L.diagGroups) || {};
  }

  /* ---------------------------------------------------------- palabras */

  function deaccent(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function words(s) {
    var n = root.Engine && root.Engine.normalise ? root.Engine.normalise(s) : String(s == null ? "" : s).toLowerCase();
    return deaccent(n).toLowerCase().replace(/ß/g, "ss").replace(/[’`´]/g, "'").replace(/[^a-z\u0370-\u03ff0-9'\s-]/g, " ").replace(/ς(?=\s|$)/g, "σ")
      .split(/\s+/).filter(function (w) { return w && w !== "-" && w !== "'"; });
  }
  function lev(a, b) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  // Two words that are the same word with a slip or an ending changed.
  // Short words (un / una, di / da, ho / hai) only when they are the same.
  function similar(a, b) {
    if (a === b) return true;
    if (Math.min(a.length, b.length) <= 2) return false;
    return lev(a, b) <= Math.max(1, Math.floor(Math.max(a.length, b.length) / 3));
  }
  function list(accept) {
    return (Array.isArray(accept) ? accept : [accept]).filter(function (x) { return x != null && String(x).trim(); })
      .map(function (x) { return String(x).replace(/\s*\|\s*/g, " "); });
  }
  // The accepted answer nearest to what was written.
  function target(given, accept) {
    // the fewest words to put, take out or change; of two as near, the one that shares more
    var g = words(given), best = null, bestS = -1, bestD = 1e4, bolsa = g.slice().sort().join(" ");
    // one gap, and nothing accepted is a finger away: the first one, which is the one the note explains («teria tocado»: *tocaria*, not *tocava*)
    var l1 = list(accept);
    if (l1.length > 1 && l1.every(function (x) { return words(x).length === 1; }) && !l1.some(function (x) { return lev(g.join(" "), words(x)[0]) <= 1; })) return l1[0];
    // the same words in another order: that one («…, dass du hast recht»: «…, dass du recht hast», not the one without *dass*)
    var iguales = list(accept).filter(function (x) { return words(x).sort().join(" ") === bolsa; });
    // («Einen Stuhl? Ich habe ein»: one word in another form, not «Ein Stuhl? Ich habe einen»)
    if (iguales.length && list(accept).some(function (x) { var t = words(x), n = 0; return t.length === g.length && t.every(function (w, i) { return w === g[i] || ++n < 2 && w.slice(0, 3) === g[i].slice(0, 3); }) && n === 1; })) iguales = [];
    (iguales.length ? iguales : list(accept)).forEach(function (x) {
      var t = words(x);
      var s = t.filter(function (tw) { return g.some(function (gw) { return similar(gw, tw); }); }).length / (t.length || 1);
      // with the same words, the one in the same order («Man darf hier nicht parkt» → «Man darf hier nicht parken», not «Hier darf man…»)
      var d = pasos(g, t) + (t[0] === g[0] ? 0 : 0.1) - (hermana(g, t) ? 0.05 : 0);
      if (d < bestD - 0.001 || d < bestD + 0.001 && s > bestS) { bestS = s; bestD = d; best = x; }
    });
    // the same word, written with ss: the one of the course (*größer*, not *grösser*)
    if (l1.length && /ß/.test(l1[0]) && best && best.replace(/ß/g, "ss") === l1[0].replace(/ß/g, "ss")) return l1[0];
    return best;
  }
  // One little word for its sister, in the same place (*mich* / *mir*): that answer, not the one without it.
  function hermana(g, t) {
    if (!root.Tropiezos || !root.Tropiezos.DATA || g.length !== t.length) return false;
    var k = -1, n = 0; t.forEach(function (w, i) { if (w !== g[i]) { n++; k = i; } });
    return n === 1 && g[k].charAt(0) === t[k].charAt(0) && root.Tropiezos.chica(g[k]) && root.Tropiezos.chica(t[k]);
  }
  // How many words to put, take out or change to go from one sentence to the other (a similar word, a third).
  function pasos(a, b) {
    var p = b.map(function (x, j) { return j + 1; }), i, j; p.unshift(0);
    for (i = 1; i <= a.length; i++) {
      var c = [i];
      for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : similar(a[i - 1], b[j - 1]) ? 0.34 : 1));
      p = c;
    }
    return p[b.length];
  }
  /* What is wrong in it, for a language without a diagnosis: only what can be
     said for sure, comparing it with the nearest answer.
     → { falta: [words], sobra: [words], orden: true, art: { bien, mal } } or null */
  function difiere(given, tg, articles) {
    var raw = function (s) { return String(s || "").trim().replace(/[.,;:!?…»)"]+(?=\s|$)/g, "").split(/\s+/).filter(Boolean); };
    var a = raw(given), b = raw(tg), k = function (w) { return words(w).join("") || w; }, ka = a.map(k), kb = b.map(k);
    if (!a.length || !b.length || ka.join(" ") === kb.join(" ")) return null;
    var es = function (w) { return (articles || []).indexOf(String(w).toLowerCase()) >= 0; };
    if (b.length === 2 && es(b[0]) && ka[ka.length - 1] === kb[1] && (a.length === 1 || a.length === 2 && es(a[0]))) return { art: { bien: b[0], mal: a.length === 2 ? a[0] : "" } };
    if (ka.slice().sort().join(" ") === kb.slice().sort().join(" ")) return { orden: true };
    var resto = kb.slice(), sobra = a.filter(function (w, i) { var j = resto.indexOf(ka[i]); if (j < 0) return true; resto.splice(j, 1); return false; });
    resto = ka.slice(); var falta = b.filter(function (w, i) { var j = resto.indexOf(kb[i]); if (j < 0) return true; resto.splice(j, 1); return false; });
    return { falta: falta, sobra: sobra, forma: sobra.length === 1 && falta.length === 1 && similar(k(sobra[0]), k(falta[0])) };
  }

  /* The hint before the answer, for a language without a diagnosis: only when
     it is sure.  → { hint, given, fixed } as the diagnosis gives them, or null */
  // The same letters, and only the marks change: *mochte* / *möchte*, *που* / *πού*.  It is another word, and it is said.
  function marcas(given, tg) {
    var H = root.Hoja, N = root.Engine && root.Engine.normalise, c = H && N ? H.compara(given, tg) : null;
    if (!c || c.mal.length !== c.bien.length || !c.mal.length) return null;
    var w = c.mal[0].replace(/^[«"“(¿¡]+|[»"”).,;:!?…]+$/g, ""), b = N(c.bien[0]), dos = /[äöüß]/.test(b + N(w));
    if (deaccent(N(w)).replace(/ß/g, "ss") !== deaccent(b).replace(/ß/g, "ss")) return null;
    return { hint: dos ? "Mirá los puntitos de *" + w + "*: *a*, *o*, *u* no suenan ni dicen lo mismo que *ä*, *ö*, *ü*." : tilde(N(w), b), cat: "",
      given: c.a.map(function (x) { return { w: x.w, bad: x.x || undefined }; }), fixed: c.b.map(function (x) { return { w: x.w, fix: x.x || undefined }; }), target: tg };
  }
  // What is wrong with the accent: missing, not wanted, or in another place.
  function tilde(w, b) {
    var con = function (s) { return s.normalize("NFD").replace(/[^\u0301]/g, "").length; }, w1 = con(w), b1 = con(b);
    return w1 && !b1 ? "*" + w + "* va sin tilde" + (/[\u0370-\u03ff]/.test(w) ? ": las palabras de una sílaba no la llevan." : ".")
      : !w1 && b1 ? "Le falta la tilde a *" + w + "*. ¿Dónde va la fuerza?" : "Mirá la tilde de *" + w + "*: en otro lugar, es otra palabra.";
  }
  // Greek writes one sound in several ways: καλινιχτα sounds right and is misspelt.
  function suenaIgual(a, b) {
    var S = ((root.LANG || {}).rules || {}).sound;
    if (!S || !S.of || !S.mismo) return "";
    try { return deaccent(S.of(a)) === deaccent(S.of(b)) && deaccent(a) !== deaccent(b) ? S.mismo : ""; } catch (e) { return ""; }
  }
  function pista(given, accept, articles) {
    var tg = target(given, accept);
    if (!tg || far(given, accept, null)) return null;
    var d = difiere(given, tg, articles), h = "";
    if (!d) return marcas(given, tg);
    if (d.art) h = "La palabra está bien. " + (d.art.mal ? "Revisá el artículo." : "Falta el artículo.");
    else if (d.orden) h = "Están todas las palabras. Mirá el orden.";
    else if (d.sobra.length === 1 && d.falta.length === 1 && suenaIgual(d.sobra[0], d.falta[0])) h = suenaIgual(d.sobra[0], d.falta[0]);
    else if (d.forma) {
      var v1 = verbo(d.sobra[0]), v2 = verbo(d.falta[0]), otro = v1 && v2 && v1.length && v2.length && v1[0].v !== v2[0].v;   // wurden / waren
      h = otro ? "*" + d.sobra[0] + "* es de *" + v1[0].v + "*: acá va otro verbo." : words(tg).length > 1 ? "Mirá la forma de *" + d.sobra[0] + "*." : "Es esa palabra, en otra forma.";
    }
    else if (!d.sobra.length && d.falta.length < 3) h = d.falta.length === 1 ? "Falta una palabra." : "Faltan dos palabras.";
    else if (!d.falta.length && d.sobra.length === 1) h = "Sobra una palabra.";
    // «Ich möchte ein Hund»: the article is there, in another form
    else if (d.sobra.length === 1 && d.falta.length === 1) h = (root.Juez && root.Juez.existe(d.sobra[0].toLowerCase()) && root.Juez.significa(d.sobra[0]) ? "*" + d.sobra[0] + "* es " + root.Juez.significa(d.sobra[0]) + ". " : "") + "Acá va otra palabra.";
    else if (d.sobra.length) h = (d.sobra.length > 1 ? "Mirá las palabras marcadas." : "Mirá la palabra marcada.") + (d.falta.length > d.sobra.length ? " Y falta " + (d.falta.length - d.sobra.length > 1 ? "más de una." : "una.") : "");
    else if (d.falta.length) h = "Faltan " + (d.falta.length > 3 ? "varias" : "tres") + " palabras.";
    if (!h) return null;
    var toks = function (s, malas, k) { malas = malas.slice(); return String(s).trim().replace(/[.!?;]+$/, "").split(/\s+/).map(function (w) { var j = malas.indexOf(w.replace(/[.,;:!?…»)"]+$/, "")), t = { w: w }; if (j >= 0) { malas.splice(j, 1); t[k] = true; } return t; }); };
    var sobra = d.art ? (d.art.mal ? [d.art.mal] : []) : d.sobra || [], falta = d.art ? [d.art.bien] : d.falta || [];
    return { hint: h, cat: "", given: toks(given, sobra, "bad"), fixed: toks(tg, falta, "fix"), target: tg };
  }

  // A known word of the language (the package's dictionary), when there is one.
  function isWord(w) {
    var R = root.LANG && root.LANG.rules, test = R && R.isWord ? R.isWord() : null;
    return test ? !!test(w) : false;
  }
  // The diagnosis found a real rule (not «a word is missing», not vocabulary).
  function ruleFound(d) {
    if (!d || !d.cat) return false;
    var G = groups();
    return !(G.generic || {})[d.cat] && !(G.lexical || {})[d.cat] && d.cat !== "vuoto";
  }
  // Categories that are true however far the answer is (all in Spanish).
  function kept(d) {
    return !!(d && d.cat && (data().keep || []).indexOf(d.cat) >= 0);
  }

  /* An answer that does not look like the right one at all: under 40 % of
     the words shared, one word where three or more were asked, or a single
     word that is neither close in spelling nor a form the diagnosis could
     relate to the right one. */
  function far(given, accept, d) {
    if (kept(d)) return false;
    var tg = target(given, accept);
    if (tg == null) return false;
    var g = words(given), t = words(tg);
    if (!g.length || !t.length) return false;
    var matched = t.filter(function (tw) { return g.some(function (gw) { return similar(gw, tw); }); }).length;
    if (t.length === 1) {
      if (g.length > 1) return matched === 0;
      var a = g[0], b = t[0];
      if (similar(a, b)) return false;
      var r = lev(a, b) / Math.max(a.length, b.length);
      if (r < 0.6) return false;
      // «sono» for «ho», «prendo» for «bevo»: another word of the language
      // is a real choice, and the diagnosis says why it is not this one.
      var raw = String(given).toLowerCase().replace(/[’]/g, "'").replace(/[^\p{L}']/gu, "");
      return !(isWord(raw) || isWord(a));
    }
    if (g.length === 1 && t.length >= 3) return true;
    return matched / t.length < 0.4;
  }

  /* «Casi» only when it is: a slip, a small distance, or a rule error on
     an answer that looks like the right one. */
  function near(given, accept, d) {
    if (d && d.verdict === "quasi") return true;
    if (far(given, accept, d)) return false;
    var tg = target(given, accept);
    if (tg == null) return false;
    var g = words(given).join(" "), t = words(tg).join(" ");
    var dist = lev(g, t);
    if (dist <= 2 || dist / Math.max(g.length, t.length, 1) <= 0.25) return true;
    return ruleFound(d);
  }

  // An answer in Spanish is never «Casi», however few letters it changes
  // («Vení acá un momento» for «Vieni qui un momento»).
  function promptVerdict(given, accept, d) {
    if (d && d.inSpanish) return "🔎 Todavía no:";
    return near(given, accept, d) ? "🔎 Casi. Revisalo:" : "🔎 Todavía no. Revisá esto:";
  }

  function farHtml(given, accept) {
    var tg = target(given, accept) || "", many = words(tg).length >= 3;
    return '<div class="diag far"><p>' +
      (many ? "Te faltó casi toda la frase, así que no hay una regla que marcar: acá la tenés entera, con cómo se arma."
            : "Eso no se parece a la respuesta, así que no hay una regla que marcar. Mirá la respuesta y cómo se arma.") +
      "</p></div>";
  }

  /* ------------------------------------------------ la nota, tapada */

  function escRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  // The letters of the answer, accent or not (è/e, á/a): what a note spells.
  var FOLD = { a: "aàáâãä", e: "eèéêë", i: "iìíîï", o: "oòóôõö", u: "uùúûü", c: "cç", n: "nñ",
               α: "αά", ε: "εέ", η: "ηή", ι: "ιίϊΐ", ο: "οό", υ: "υύϋΰ", ω: "ωώ", σ: "σς", ς: "σς" };
  function foldRe(s) {
    return deaccent(s).split("").map(function (ch) {
      var l = ch.toLowerCase();
      return FOLD[l] ? "[" + FOLD[l] + FOLD[l].toUpperCase() + "]" : escRe(ch);
    }).join("").replace(/'/g, "['’]");
  }
  function maskOne(text, w) {
    // after an elided article too (l’ennesima), when the word is not tiny
    var pre = String(w).length >= 3 ? "(^|[^\\p{L}\\p{N}])" : "(^|[^\\p{L}\\p{N}'’])";
    var re = new RegExp(pre + "(" + foldRe(w) + ")(?=$|[^\\p{L}\\p{N}])", "giu");
    var put = function (t) { return t.replace(re, "$1___"); };
    // the ending «en» is also a word of the Spanish around it: only in what is written in the language
    return !/^(en|es)$/i.test(w) ? put(text) : text.replace(/\*[^*]*\*|«[^»]*»/g, put);
  }
  /* The rule of the note with the answer covered: on the second try the
     note helps to find the answer, it does not hand it over (Bjork 1994).
     The whole answer, and —for answers of up to three words— each of its
     words that the stem does not already show. */
  function maskNote(note, answers, stem) {
    var out = String(note || "");
    if (!out) return out;
    var all = [];
    (Array.isArray(answers) ? answers : [answers]).forEach(function (a) {
      String(a || "").split(/\s*\|\s*/).forEach(function (x) { x = x.trim().replace(/^[¿¡"«(]+|[.,;:!?…"»)]+$/g, ""); if (x && all.indexOf(x) < 0) all.push(x); });
    });
    // an ending («frisch___» → en): the whole word is what the note would give away
    var piece = /([\p{L}]+)_{3,}/u.exec(String(stem || ""));
    if (piece) all.slice().forEach(function (a) { if (/^\p{L}+$/u.test(a)) all.push(piece[1] + a); });
    all.sort(function (a, b) { return b.length - a.length; });
    var shown = words(String(stem || "").replace(/\([^)]*\)/g, " "));
    all.forEach(function (a) {
      out = maskOne(out, a);
      var ws = String(a).split(/\s+/);
      if (ws.length > 1 && ws.length <= 3) ws.forEach(function (w) {
        w = w.replace(/^[¿¡"«(]+|[.,;:!?"»)]+$/g, "");
        if (w.length >= 3 && shown.indexOf(words(w)[0]) < 0) out = maskOne(out, w);
      });
    });
    return out;
  }

  // The word (accent or not) is in the text, as a word of its own.
  function hasWord(text, w) {
    var pre = String(w).length >= 3 ? "(^|[^\\p{L}\\p{N}])" : "(^|[^\\p{L}\\p{N}'’])";
    return new RegExp(pre + "(" + foldRe(w) + ")(?=$|[^\\p{L}\\p{N}])", "iu").test(String(text || ""));
  }
  /* The note of the second time («🔁 Segunda vez, más fácil»), or nothing.
     With the answer covered, the note may still give it away:
       - by elimination: the conjugation table lists the other option
         («piacerei, piaceresti, piacerebbe, ___, …» with «piaceremmo |
         piacerebbero» below), or its hole is the answer;
       - by showing what had to be heard: a listening item whose note
         spells the sentence.
     Then the item comes with its two options alone: the spacing already
     makes it easier, and retrieving is what fixes it (Bjork 1994). */
  function retryNote(it) {
    if (!it || !it.note) return "";
    var answers = [it.answer].concat(it.accept || []);
    var heard = it.say || (it.frase && (it.type === "listen" || it.type === "dictation") ? it.frase.it : "");
    if (heard) answers.push(heard);
    var out = maskNote(it.note, answers, heard ? "" : it.stem);
    var right = {};
    answers.forEach(function (a) { right[words(a).join(" ")] = 1; });
    // the table of forms with a hole in it: the hole is the answer
    if (/(^|[:,;]\s*)___\s*([,;.]|$)/.test(out) && (out.match(/,/g) || []).length >= 3) return "";
    // what the note writes in the language (*…*) or quotes («…»)
    var lang = (out.match(/\*[^*]*\*|«[^»]*»/g) || []).join(" ");
    var leak = (it.options || []).some(function (o) {
      o = String(o).trim().replace(/^[¿¡"«(]+|[.,;:!?…"»)]+$/g, "");
      if (!o || right[words(o).join(" ")]) return false;
      // a short option («il», «a») only where the note writes the language
      return hasWord(o.length >= 3 ? out : lang, o);
    });
    if (leak) return "";
    // «Del 1 al ___ cada número tiene su palabra; elf (11) y zwölf (___)…»: with two holes it is a riddle, not a rule
    if ((out.match(/___/g) || []).length > 1 && (String(it.note).match(/___/g) || []).length < 2) return "";
    if (/^[\s*]*(?:Ejemplo|Esempio|Exemplo|Beispiel)?[:\s*]*___[\s*.!?]*$/.test(out)) return "";      // the example with nothing left of it
    // nothing left but the blanks
    if (!/\p{L}{3,}/u.test(out.replace(/___/g, ""))) return "";
    return out;
  }

  /* ---------------------------------------- la consigna de las opciones */

  /* A typed exercise shown as buttons: the prompt says choose, not write
     («Escribí el plural» → «Elegí el plural»). */
  function choicePrompt(p) {
    var s = String(p || "");
    if (!s) return s;
    s = s.replace(/^Escrib[íi](?:lo|la|los|las)? bien:\s*(?:pon[ée]\s+)?/, "Elegí la forma correcta: ")
      .replace(/^Escrib[íi](lo|la|los|las)\b/, "Elegi$1")
      .replace(/^Reescrib[íi] (las|los) /, "Elegí cómo se reescriben $1 ")
      .replace(/^Reescrib[íi] /, "Elegí cómo se reescribe ")
      .replace(/^Traduc[íi] (el|al) /, function (m, a) { return "Elegí la traducción " + (a === "el" ? "del " : "al "); })
      .replace(/^Traduc[íi] /, "Elegí la traducción ")
      .replace(/^Respond[ée] /, "Elegí la respuesta ")
      .replace(/^Conjug[áa] (en [^.]*? )?el verbo/, function (m, t) { return "Elegí " + (t || "") + "la forma del verbo"; })
      .replace(/^Conjug[áa] /, "Elegí la forma de ")
      .replace(/^(Form[áa]|Pon[ée]) /, "Elegí ")
      .replace(/^Escrib[íi](?=[\s:,.;]|$)/, "Elegí")
      // «…: escribí solo lo que falta», «…y escribí su infinitivo»
      .replace(/([:;,]\s*|\by\s+)escrib[íi](?=[\s:,.;]|$)/g, "$1elegí");
    return s;
  }

  /* ------------------------------------------ el metalenguaje, a tiempo */

  var WEEK_OF = null;
  function weekFrom(fn) { WEEK_OF = typeof fn === "function" ? fn : null; }
  function weekNow(w) {
    if (w != null && !isNaN(w)) return +w;
    try { var n = WEEK_OF ? WEEK_OF() : null; return n == null || isNaN(n) ? 52 : +n; } catch (e) { return 52; }
  }
  var COMPILED = null;
  function terms() {
    if (COMPILED) return COMPILED;
    COMPILED = (data().terms || []).map(function (t) {
      return { re: new RegExp(t[0], "giu"), week: t[1], plain: t[2] };
    });
    return COMPILED;
  }
  /* The names of tenses and moods not taught yet, in plain Spanish («Acá va
     congiuntivo» → «Acá va subjuntivo» before its week).  What is between
     asterisks is the language itself and stays as it is. */
  function plain(text, week) {
    if (text == null) return text;
    var s = String(text), T = terms();
    if (!T.length) return s;
    var wk = weekNow(week);
    var due = T.filter(function (t) { return wk < t.week; });
    if (!due.length) return s;
    return s.split(/(\*[^*]*\*)/).map(function (part, i) {
      if (i % 2) return part;
      var changed = false;
      due.forEach(function (t) {
        part = part.replace(t.re, function (m) {
          var r = t.plain;
          // «+…»: the word stays as it was written, with its gloss behind
          if (r.charAt(0) === "+") { changed = true; return m + " (" + r.slice(1) + ")"; }
          var lead = m.charAt(0);
          if (lead && lead === lead.toUpperCase() && lead !== lead.toLowerCase()) r = r.charAt(0).toUpperCase() + r.slice(1);
          changed = true;
          return r;
        });
      });
      // «presente (indicativo)» → «presente»: no empty parentheses or double spaces left
      return changed ? part.replace(/\(\s*\)/g, "").replace(/ {2,}/g, " ").replace(/ +([,.;:)])/g, "$1") : part;
    }).join("");
  }
  // A tense label (the conjugator's) before its week.
  function tense(label, week) { return plain(label, week); }

  // A diagnosis with its words in time: hint, explanation and label.
  function tidy(d, week) {
    if (!d) return d;
    if (d.hint) d.hint = plain(d.hint, week);
    if (d.explain) d.explain = plain(d.explain, week);
    if (d.label) d.label = plain(d.label, week);
    return d;
  }

  /* ------------------------------------------ las respuestas correctas */

  /* After a right answer the feedback helps mostly when the learner was
     unsure or guessed: it corrects the low-confidence right answers that
     would be forgotten (Butler, Karpicke & Roediger 2008); after an easy,
     confident one more text is noise, so it stays short (Hattie &
     Timperley 2007: feedback on the task, at the level the learner is at). */

  // The same text for comparing forms: case, curly quotes and punctuation out.
  function flat(s) {
    return String(s == null ? "" : s).normalize("NFC").toLowerCase().replace(/[’‘`´]/g, "'")
      .replace(/\s*\|\s*/g, " ").replace(/[^\p{L}\p{N}' -]/gu, " ").replace(/\s+/g, " ").trim();
  }
  function toks(s) {
    return String(s == null ? "" : s).replace(/\s*\|\s*/g, " ").trim().split(/\s+/).filter(Boolean);
  }
  function bare(w) {
    return String(w).replace(/^[¿¡"«“(]+|[.,;:!?…"»”)]+$/g, "").replace(/[’‘`´]/g, "'");
  }
  function undouble(s) { return s.replace(/(\p{L})\1/gu, "$1"); }

  /* What a right answer (or an almost right one) wrote differently from the
     accepted form, word by word: the capital of a word inside the sentence,
     a missing or extra accent, a double consonant, the apostrophe, one
     letter.  Nothing when the words are others (another accepted answer,
     another order): that is not a slip. */
  function slips(given, target) {
    var g = toks(given), t = toks(target), out = [];
    if (!g.length || g.length !== t.length) return out;
    for (var i = 0; i < t.length; i++) {
      var a = bare(g[i]), b = bare(t[i]);
      if (a === b) continue;
      var al = a.toLowerCase(), bl = b.toLowerCase(), what;
      if (al === bl) {
        // the first word of the sentence goes either way
        if (i === 0 || /[.!?…]["»”)]?$/.test(t[i - 1])) continue;
        var c = b.charAt(0);
        what = c !== c.toLowerCase() ? "mayus" : "minus";
      } else if (deaccent(al) === deaccent(bl)) {
        what = deaccent(al) === al ? "falta_tilde" : deaccent(bl) === bl ? "sobra_tilde" : "otra_tilde";
      } else if (undouble(al) === undouble(bl)) {
        what = al.length < bl.length ? "falta_doble" : "sobra_doble";
      } else if (deaccent(al).replace(/['-]/g, "") === deaccent(bl).replace(/['-]/g, "")) {
        what = "signo";
      } else if (lev(deaccent(al), deaccent(bl)) <= (bl.length > 5 ? 2 : 1)) {
        what = "letra";
      } else return [];
      out.push({ i: i, g: a, t: b, what: what });
    }
    return out;
  }
  // LANG.rules.slip renames them (German: diéresis, not tilde).
  var SLIP = Object.assign({
    mayus: "va con mayúscula", minus: "va con minúscula",
    falta_tilde: "lleva tilde", sobra_tilde: "va sin tilde", otra_tilde: "lleva otra tilde",
    falta_doble: "lleva consonante doble", sobra_doble: "va con una sola consonante",
    signo: "lleva apóstrofo o guion así", letra: "se escribe así"
  }, (root.LANG && root.LANG.rules && root.LANG.rules.slip) || {});
  // «*lunedì* lleva tilde (escribiste *lunedi*)»: the language between asterisks.
  function slipText(s) {
    return "*" + s.t + "* " + (SLIP[s.what] || "se escribe así") + " (escribiste *" + s.g + "*)";
  }

  /* The accepted form the learner wrote, and the others worth learning:
     «También se dice: …».  Left out: the same words with other spacing or
     accents (cinque milioni / cinquemilioni), the lists (a, b / a / b), a
     shorter version of what was written (the same words minus some), and
     what the note already says.  Null when there is nothing to add. */
  function variant(given, it) {
    if (!it || !it.answer || /\|/.test(it.answer) || it.options) return null;
    var main = String(it.answer), acc = (it.accept || []).map(String).filter(function (x) { return x.trim(); });
    var g = flat(given);
    var mine = flat(main) === g ? main : acc.filter(function (a) { return flat(a) === g; })[0];
    if (!mine) return null;
    var wroteMain = flat(mine) === flat(main);
    // «laesst» is how one types «lässt» without the key, not another way to say it
    var squash = function (s) { return deaccent(flat(s).replace(/ß/g, "ss").replace(/([aou])e/g, "$1").replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u")).replace(/[ '-]/g, ""); };
    var mw = flat(mine).split(" ");
    var seen = {}, others = [];
    [main].concat(acc).forEach(function (a) {
      var k = flat(a);
      if (seen[k] || k === flat(mine)) return;
      seen[k] = 1;
      if (squash(a) === squash(mine)) return;
      if (/[,\/]/.test(a) && !/[,\/]/.test(main)) return;
      if (a.length > 70) return;
      var aw = k.split(" ");
      if (wroteMain && aw.length < mw.length && aw.every(function (w) { return mw.indexOf(w) >= 0; })) return;
      // what the note already says (the main form always goes, if it was not written)
      if (it.note && hasWord(it.note, bare(a)) && (wroteMain || k !== flat(main))) return;
      others.push(a);
    });
    if (!wroteMain) {
      // the main form first
      others.sort(function (a, b) { return (flat(b) === flat(main)) - (flat(a) === flat(main)); });
    }
    if (!others.length) return null;
    return { mine: mine, main: main, wroteMain: wroteMain, others: others.slice(0, 2) };
  }

  /* When a right answer counts as unsure: it came after a hint or a first
     try, it is the second pass of a missed one, it had a slip, or it took
     long for what it asked (reading the item and typing the answer). */
  function slowAfter(it) {
    it = it || {};
    var stem = String(it.stem || "").length;
    if (it.options) {
      var opts = (it.options || []).join(" ").length;
      return Math.min(60000, 9000 + 60 * stem + 25 * opts);
    }
    var ans = String(it.answer || "").split(/\s*\|\s*/).join(" ").length;
    return Math.min(90000, 10000 + 50 * stem + 600 * ans);
  }
  function unsure(o) {
    o = o || {};
    if (o.hinted || o.retry || o.close || o.fixed) return true;
    return o.ms != null && o.ms > (o.slow != null ? o.slow : slowAfter(o.item));
  }
  /* What the button tapped is, said without judging it: the verb, its tense and
     its persons («*hätte*: Konjunktiv II, con *ich* o *er/sie/es*»), or what
     the word means («*seit*: desde, desde hace»).  D: the dictionary of the
     language ({form: [word, Spanish, week]}).  "" when it says nothing that tells
     it from the right answer, or when the why already speaks of it. */
  function verbo(w) {
    var l = String(w || "").trim().toLowerCase(), D = root.Diagnosi, C = root.Conj, V = root.VERBOS_DATA, by = {}, k;
    if (D && D.verbForms && C && C.TENSE_LABELS) {
      if (/\s/.test(l)) return null;
      var per = C.PERSONS || ["eu", "tu", "ele/ela", "nós", "vós", "eles/elas"], skip = ((((root.LANG || {}).rules || {}).persons) || {}).skip || [], fs;
      try { fs = D.verbForms(l) || []; } catch (e) { fs = []; }
      fs.forEach(function (x) {
        if (!C.TENSE_LABELS[x.tense] || skip.indexOf(x.p) >= 0) return;
        k = x.lemma + "|" + x.tense; (by[k] = by[k] || { v: x.lemma, t: C.TENSE_LABELS[x.tense], id: x.tense, p: [] }).p.push(per[x.p]);
      });
    } else if (V && V.verbos) V.verbos.forEach(function (v) {
      Object.keys(v.f || {}).forEach(function (t) {
        v.f[t].forEach(function (f, p) {
          if (!f || f.toLowerCase() !== l) return;
          var T = V.tiempos.filter(function (x) { return x.id === t; })[0];
          if (!T) return;
          k = v.v + "|" + t; (by[k] = by[k] || { v: v.v, es: v.es, t: /^[\u0370-\u03ff]/.test(T.n) ? T.es : T.n, id: t, wk: T.week, p: [] }).p.push(v.f[t].length > 1 ? V.personas[p] : "");
        });
      });
    });
    // «έρθει», «rufe» alone: the form that goes with a particle, or without its prefix
    if (!Object.keys(by).length && V && V.verbos && !(D && D.verbForms)) V.verbos.forEach(function (v) {
      Object.keys(v.f || {}).forEach(function (t) {
        v.f[t].forEach(function (f, p) {
          var q = String(f || "").toLowerCase().split(/\s+/), T = V.tiempos.filter(function (x) { return x.id === t; })[0];
          if (q.length !== 2 || !T || q[/^(να|θα|ας)$/.test(q[0]) ? 1 : 0] !== l) return;
          k = v.v + "|" + (/^(να|θα|ας)$/.test(q[0]) ? "p" : t); (by[k] = by[k] || { v: v.v, es: v.es, t: /^(να|θα|ας)$/.test(q[0]) ? "la forma que va con *να* o *θα*" : /^[\u0370-\u03ff]/.test(T.n) ? T.es : T.n, id: t, wk: T.week, p: [] }).p.push(V.personas[p]);
        });
      });
    });
    var r = Object.keys(by).map(function (x) { return by[x]; });
    if (r.length > 1 && r.some(function (x) { return x.v !== r[0].v; })) return [];   // of two verbs (fui: ser, ir)
    return r.length ? r : null;
  }
  // What of the option chosen is not in the right one: the word, or the words in a row.
  function distinto(given, answer) {
    var g = String(given || "").trim().split(/\s+/), a = String(answer || "").trim().split(/\s+/), i = 0, j = 0;
    if (g.length === 1) return g[0].replace(/[.,;:!?…]+$/, "");
    while (i < g.length && i < a.length && g[i].toLowerCase() === a[i].toLowerCase()) i++;
    while (j < g.length - i && j < a.length - i && g[g.length - 1 - j].toLowerCase() === a[a.length - 1 - j].toLowerCase()) j++;
    var w = g.slice(i, g.length - j);
    return w.length && w.length < 4 ? w.join(" ").replace(/^[«"(¿¡]+|[.,;:!?…»")]+$/g, "") : "";
  }
  /* A meaning of the dictionary, with what is already taught: «[13] la
     (femenino, en dativo)» waits for its week. */
  function glosa(s, week) {
    var wk = weekNow(week), l = String(s || "").split(/;\s*/), si = l.filter(function (p) { var m = /^\[(\d+)\]/.exec(p); return !m || wk >= +m[1]; });
    return plain((si.length ? si : l).map(function (p) { return p.replace(/^\[\d+\]\s*/, ""); }).join("; "), week);
  }
  function queEs(given, answer, o) {
    o = o || {};
    var g = String(given || "").trim(), a = String(answer || "").trim(), gw = g.split(/\s+/), aw = a.split(/\s+/), D = o.dic || {};
    // two sentences that differ in one word: that word
    if (gw.length > 1 && gw.length === aw.length) {
      var dif = gw.map(function (w, i) { return i; }).filter(function (i) { return gw[i].toLowerCase() !== aw[i].toLowerCase(); });
      if (dif.length !== 1) return "";
      var solo = function (w) { return w.replace(/^[«"“(¿¡]+|[»"”).,;:!?…]+$/g, ""); };
      g = solo(gw[dif[0]]); a = solo(aw[dif[0]]);
    } else if (gw.length > 1 || aw.length > 1) return "";
    if (!g || !a || g.toLowerCase() === a.toLowerCase()) return "";
    // the why already speaks of it (a list of forms, «ficar · fiquei · ficou», says nothing)
    var pw = String(o.why || "").toLowerCase().split(/[^a-zà-öø-ÿ\u0370-\u03ff']+/).filter(Boolean);
    if (pw.length > 5 && pw.indexOf(g.toLowerCase()) >= 0) return "";
    var vg = verbo(g), va = verbo(a), bare = function (l) { return String(l).toLowerCase().replace(/^\S+\s+/, ""); };
    var o2 = function (l) { return l.map(function (p) { return "*" + p + "*"; }).join(", ").replace(/, ([^,]*)$/, " o $1"); };
    if (vg && va) {
      var suya = D[g.toLowerCase()];
      if (!vg.length || !va.length || (suya && suya[0].toLowerCase() === g.toLowerCase() && vg[0].v !== g.toLowerCase())) return "";   // «tomara que»: a word of its own
      var wk = weekNow(o.week);
      if (vg.some(function (x) { return x.wk > wk; })) vg = vg.filter(function (x) { return x.wk <= wk; });
      // «chegaram»: the reading already taught, not the one of three months from now
      var vistos = vg.filter(function (x) { return plain(x.t, o.week) === x.t; });
      vg = (vistos.length ? vistos : vg).filter(function (x) { return x.id !== "maisQuePerfeito"; });   // (in pt nobody taps it for what it is: «tomara que»)
      if (!vg.length || vg.length > 2) return "";
      var dice = vg.map(function (x) { var p = x.p.filter(function (y, i, l) { return y && l.indexOf(y) === i; }); var inf = /[a-zà-ÿ]$/.test(x.v) && x.v === g.toLowerCase(); if (inf && root.Conj) return "infinitivo"; return (inf ? "infinitivo, o " : "") + plain(x.t, o.week) + (p.length && p.length < 4 ? ", con " + o2(p) : ""); }).filter(function (y, i, l) { return l.indexOf(y) === i; }).join("; o ");
      if (vg[0].v === va[0].v) return "*" + g + "*: " + dice + ".";
      // another verb: what it means; its tense only if that too is different
      if (!vg[0].es && !(D[vg[0].v] || [])[1]) return vg[0].v === g.toLowerCase() ? "" : "*" + g + "*: de *" + vg[0].v + "*, " + dice + ".";
      var es = glosa(vg[0].es || (D[vg[0].v] || [])[1], o.week), igual = vg.some(function (x) { return va.some(function (y) { return x.id === y.id && x.p.some(function (q) { return y.p.indexOf(q) >= 0; }); }); });
      return "*" + g + "*: " + (vg[0].v === g.toLowerCase() ? "" : "de *" + vg[0].v + "*") + (vg[0].v === g.toLowerCase() ? "" : ", ") + "«" + es + "»" + (igual ? "" : "; " + dice) + ".";
    }
    // a verb against something that is not one («meinen» of *mein*): the dictionary has the other word
    if (vg || va) return "";
    var dg = D[g] || D[g.toLowerCase()], da = D[a] || D[a.toLowerCase()];
    if (!dg || !da || glosa(dg[1], o.week) === glosa(da[1], o.week) || (bare(dg[0]) === bare(da[0]) && /\s/.test(dg[0] + da[0])) || dg[2] > weekNow(o.week)) return "";
    // «lange» for «langen»: another ending of the same word, though the dictionary has it as another one
    var raiz = Math.min(g.length, a.length) - 2;
    if (raiz >= 3 && g.toLowerCase() !== a.toLowerCase() && g.slice(0, raiz + 1).toLowerCase() === a.slice(0, raiz + 1).toLowerCase() && (root.LANG || {}).code === "de" && /^(e[nmrs]?|)$/.test(g.slice(raiz + 1)) && /^(e[nmrs]?|)$/.test(a.slice(raiz + 1))) return "";
    if (dg[0].toLowerCase() !== g.toLowerCase() && /^[a-záéíóúñü]+([aeií]r)(se)?\b/.test(dg[1])) return "";   // «έκλεισα: cerrar» does not say which form it is
    return "*" + g + "*: " + glosa(dg[1], o.week).replace(/\.$/, "") + ".";
  }

  // A category of the diagnosis that is a transfer from Spanish (the
  // package's list): after choosing right, «Esquivaste la trampa».
  function transfer(cat) { return !!cat && (data().transfer || []).indexOf(cat) >= 0; }

  var api = {
    far: far, near: near, target: target, difiere: difiere, pista: pista, promptVerdict: promptVerdict, farHtml: farHtml,
    maskNote: maskNote, retryNote: retryNote, choicePrompt: choicePrompt,
    plain: plain, tense: tense, tidy: tidy, weekFrom: weekFrom, weekNow: weekNow,
    slips: slips, slipText: slipText, variant: variant, unsure: unsure, queEs: queEs, distinto: distinto, glosa: glosa, hasWord: hasWord, verbo: verbo, slowAfter: slowAfter, transfer: transfer,
    _words: words, _lev: lev,
    _reset: function () { COMPILED = null; }
  };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Devolucion = api;
})(typeof window !== "undefined" ? window : globalThis);
