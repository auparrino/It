/*
 * El léxico de la Biblioteca en alemán y griego: de qué lema viene cada
 * forma de un texto, qué significa y en qué semana la enseña el curso.  Lo
 * usa tools/lib/build_biblioteca_deel.js.
 *
 * Formas: del Wikcionario (kaikki.org, resumido por biblioteca_kaikki.py;
 * se baja una vez a BIBLIO_SRC) y la lista de frecuencias de subtítulos
 * hermitdave/FrequencyWords, que solo desempata.
 * Significados, en este orden: las palabras de las semanas del curso, el
 * glosario de la biblioteca (tools/<código>/biblioteca_glosario.txt, una
 * línea por lema: «der Baum = el árbol») y los de las lecturas del curso.
 */
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process");
var ROOT = path.join(__dirname, "..", "..");
var KK = { de: "German", el: "Greek" };
var FREQ = "https://raw." + "githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/";

function load(code, SRC) {
  var kk = path.join(SRC, code + "_kk.jsonl"), fq = path.join(SRC, code + "_50k.txt");
  fs.mkdirSync(SRC, { recursive: true });
  if (!fs.existsSync(kk)) {
    var url = "https://kaikki.org/dictionary/" + KK[code] + "/kaikki.org-dictionary-" + KK[code] + ".jsonl";
    console.log(code, "bajo el Wikcionario (tarda un minuto):", url);
    cp.execSync("curl -sS -f '" + url + "' | python3 -I '" + path.join(__dirname, "biblioteca_kaikki.py") + "' '" + kk + ".tmp' && mv '" + kk + ".tmp' '" + kk + "'",
      { shell: "/bin/bash", stdio: "inherit" });
  }
  if (!fs.existsSync(fq)) cp.execFileSync("curl", ["-sS", "-f", "-o", fq, FREQ + code + "/" + code + "_50k.txt"]);
  var freq = Object.create(null), forms = Object.create(null), old = Object.create(null), gender = Object.create(null), pos = Object.create(null);
  fs.readFileSync(fq, "utf8").split("\n").forEach(function (l) { var x = l.split(" "); if (x[1]) freq[x[0]] = +x[1]; });
  var add = function (f, l, w) {
    var o = forms[f] || (forms[f] = Object.create(null));
    if (!o[l] || o[l] < w) o[l] = w;
  };
  fs.readFileSync(kk, "utf8").split("\n").forEach(function (l) {
    if (!l) return;
    var d = JSON.parse(l), w = d[0], real = d[2].length > 0, isOld = d[4].length && d[4].every(function (a) { return a[1]; });
    if (d[4].length && !real) {
      if (isOld) { if (!old[w]) old[w] = d[4][0][0]; return; }
      d[4].forEach(function (a) { add(w, a[0], 2); });
    }
    d[3].forEach(function (x) { add(w, x, 3); });
    if (!real) { if (d[4].length || d[3].length) return; }
    add(w, w, 4);
    if (d[5] && d[1] === "noun" && !gender[w]) gender[w] = d[5];
    (pos[w] = pos[w] || {})[d[1]] = 1;
    d[7].forEach(function (f) {
      f = f.replace(/^(θα|να|zu|am|wird|würde) /, "");
      if (f && f.indexOf(" ") < 0 && f !== w && !/[[{(]/.test(f)) add(f, w, 3);
    });
  });
  // a spelling listed as old that is also a form of something current stays out
  // of «forms» only if nothing else claims it
  return { code: code, freq: freq, forms: forms, old: old, gender: gender, pos: pos,
           known: function (w) { return !!forms[w] && !old[w]; } };
}


/* --------------------------------------------------------- las palabras */

var LET = "A-Za-zÀ-ÖØ-öø-ÿ\u0370-\u03ff\u1f00-\u1fff";
var TOK = new RegExp("'?[" + LET + "]+(?:'(?:[" + LET + "](?![" + LET + "]{2}))?)?", "g");      // ist's, hab', τ', 'λεγε
var END = /[.!?…;:»«](?:["»«)]*)\s*$/;

/* The words of a paragraph: { w (as written), low, start (it opens a
   sentence, so its capital means nothing) }. */
function tokens(p) {
  var out = [], m, last = 0;
  TOK.lastIndex = 0;
  while ((m = TOK.exec(p))) {
    var before = p.slice(last, m.index);
    out.push({ w: m[0], low: m[0].toLowerCase(), start: !out.length || END.test(before.replace(/\s+$/, "")) || /—\s*$|[«»(]\s*$/.test(before) });
    last = m.index + m[0].length;
  }
  return out;
}
function isCap(w) { return /^'?[A-ZÄÖÜΑ-ΩΆΈΉΊΌΎΏ]/.test(w); }
function cap(w) { return w.charAt(0).toUpperCase() + w.slice(1); }
function noAcc(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ"); }
function lev(a, b) {
  var p = [], i, j;
  for (j = 0; j <= b.length; j++) p[j] = j;
  for (i = 1; i <= a.length; i++) { var c = [i]; for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[b.length];
}

/* «der Baum = el árbol», «> weiß = wissen» (this form is that lemma),
   «> αφήκε = αφήνω», «# …». */
function readGloss(code) {
  var f = path.join(ROOT, "tools", code, "biblioteca_glosario.txt"), es = Object.create(null), form = Object.create(null), dup = [];
  if (!fs.existsSync(f)) return { es: es, form: form, dup: dup };
  fs.readFileSync(f, "utf8").split("\n").forEach(function (l) {
    l = l.trim();
    if (!l || l[0] === "#") return;
    var m = /^(> )?(.+?) = (.+)$/.exec(l);
    if (!m) throw new Error("glosario " + code + ": «" + l + "»");
    if (m[1]) { m[2].split(/, ?/).forEach(function (x) { form[x] = m[3]; }); return; }
    var k = headword(m[2]);
    if (es[k]) dup.push(m[2]);
    es[k] = [m[2], m[3]];
  });
  return { es: es, form: form, dup: dup };
}
// The word a dictionary entry is about: der Baum → Baum, sich freuen → freuen.
function headword(s) {
  return String(s).replace(/\s*\(.*?\)/g, "").replace(/^(der|die|das|sich|ο|η|το|οι|τα)\s+(?=\S)/, "").replace(/\s+(sich|um|auf|an|über|für|zu|mit|von|aus|in|vor|nach)$/, "").replace(/,.*$/, "").trim();
}

/* What the course teaches, week by week: the words in the language being
   learned, of the lessons and of the lists of the week. */
function courseWords(w, code) {
  var out = [];
  var cell = function (c, h) { if (!/castellano|significa|español|suena|cómo|cuándo|qué|para|uso|ejemplo en/i.test(h || "")) out.push(c); };
  (w.vocab || []).forEach(function (v) { out.push(v[0], v[2]); });
  var walk = function (x, k) {
    if (typeof x === "string") { (x.match(/\*+([^*]+)\*+/g) || []).forEach(function (m) { out.push(m.replace(/\*/g, "")); }); return; }
    if (Array.isArray(x)) {
      if (k === "ex" || k === "examples") { x.forEach(function (e) { if (Array.isArray(e)) out.push(String(e[0]).replace(/\*/g, "")); }); return; }
      x.forEach(function (y) { walk(y, k); }); return;
    }
    if (x && typeof x === "object") Object.keys(x).forEach(function (kk) {
      if (kk === "table" && x.table && x.table.rows) x.table.rows.forEach(function (r) { r.forEach(function (c, i) { cell(String(c).replace(/\*/g, ""), (x.table.head || [])[i]); }); });
      else walk(x[kk], kk);
    });
  };
  walk(w.lesson, "lesson"); walk(w.keys, "keys");
  return out;
}

/* German and Greek words a Spanish speaker reads alone: the word, spelled
   the Spanish way, is (almost) its own meaning. */
var LATIN = { "α": "a", "β": "v", "γ": "g", "δ": "d", "ε": "e", "ζ": "z", "η": "i", "θ": "t", "ι": "i", "κ": "c", "λ": "l", "μ": "m", "ν": "n", "ξ": "x", "ο": "o", "π": "p", "ρ": "r", "σ": "s", "ς": "s", "τ": "t", "υ": "i", "φ": "f", "χ": "c", "ψ": "ps", "ω": "o" };
function hispanic(w, code) {
  var s = noAcc(w.toLowerCase().replace(/ß/g, "ss"));
  if (code === "el") return s.replace(/ου/g, "U").replace(/αι/g, "ε").replace(/ει|οι/g, "ι").replace(/μπ/g, "b").replace(/ντ/g, "nt").replace(/γκ|γγ/g, "ng").replace(/α|β|γ|δ|ε|ζ|η|θ|ι|κ|λ|μ|ν|ξ|ο|π|ρ|σ|τ|υ|φ|χ|ψ|ω/g, function (c) { return LATIN[c]; }).replace(/U/g, "u");
  return s.replace(/ck|k/g, "c").replace(/ph/g, "f").replace(/th/g, "t").replace(/tion$/, "cion").replace(/tat$/, "dad").replace(/ieren$/, "ar").replace(/isch$/, "ico").replace(/ismus$/, "ismo").replace(/(ie)$/, "ia").replace(/(.)\1/g, "$1").replace(/z/g, "c").replace(/w/g, "v");
}
function cognate(lemma, es, code) {
  var w = hispanic(lemma, code);
  if (w.length < 5) return false;
  return es.replace(/\([^)]*\)/g, "").split(/[,;/]/).some(function (x) {
    x = noAcc(x.trim().toLowerCase()).replace(/^(el|la|los|las|un|una) /, "").replace(/qu/g, "c").replace(/z/g, "c").replace(/y$/, "i").replace(/(.)\1/g, "$1").replace(/h/g, "");
    if (!x || x.indexOf(" ") >= 0 || x.length < 4) return false;
    var a = w.replace(/h/g, ""), d = lev(a.replace(/[aeio]s?$/, ""), x.replace(/[aeio]s?$/, ""));
    return a[0] === x[0] && d <= (Math.min(a.length, x.length) >= 8 ? 2 : 1);
  });
}

function model(code, lex, course, ctx, books) {
  var G = readGloss(code), es = Object.create(null), first = Object.create(null), COG = code === "de" ? 5 : 10;
  if (G.dup.length) console.log(code, "glosario: repetidas:", G.dup.join(", "));
  var greek = code === "el";

  /* The candidates of a form: [lemma…], best first. */
  function raw(w) {
    var o = lex.forms[w]; if (!o) return [];
    var own = lex.pos[w] || {};
    var score = function (l) {
      var ps = lex.pos[l] || {}, x = o[l];
      if (greek) return x;
      // a word that is one by itself (schon, sein, haben) before a form of another
      // (or one the glossary explains: bestimmt, erregt)
      if (l === w) return x + (es[w] ? 3 : 0) + (own.verb || own.adv || own.det || own.pron || own.prep || own.conj || own.particle || own.num || own.article || (own.adj && !/^(\w*ge|ver|be|er|ent|zer|miss)[\wäöüß]+(t|en)$/.test(w)) ? 2 : 0);
      // schönen is schön before «schönen»; gebracht is bringen before the adjective
      if (ps.adj && new RegExp("^" + l + "(e|en|er|es|em)$").test(w)) x += (lex.freq[l] || 0) > 500 ? 4 : 1;
      else if (ps.verb && /n$/.test(l)) x += 1.5;
      return x;
    };
    return Object.keys(o).sort(function (a, b) { return (score(b) - score(a)) || ((lex.freq[b.toLowerCase()] || 0) - (lex.freq[a.toLowerCase()] || 0)); });
  }
  var memo = Object.create(null);
  function lemmas(w, start) {
    var k = w + (start ? "^" : "");
    if (memo[k]) return memo[k];
    var out = [], add = function (l) { l.forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); }); };
    var low = w.toLowerCase();
    if (G.form[w]) add([G.form[w]]);
    if (G.form[low] && (greek || !isCap(w) || start || !raw(w).some(isCap))) add([G.form[low]]);
    if (!greek && /'s$/.test(low) && G.form[low.slice(0, -2)]) add([G.form[low.slice(0, -2)]]);
    // das Weinen, beim Lesen: the verb's meaning
    if (!greek && isCap(w) && /n$/.test(low) && !es[w] && es[low] && lex.pos[low] && lex.pos[low].verb) add([low]);
    if (greek) add(greekLemmas(low, w));
    else {
      var bare = low.replace(/^'/, "").replace(/'.*$/, ""), Bare = w.replace(/^'/, "").replace(/'.*$/, "");
      var noun = isCap(w) ? raw(Bare).filter(function (l) { return isCap(l); }) : [];
      if (isCap(w) && !start) { add(noun); add(raw(Bare)); if (!out.length) add(raw(bare)); }
      else { add(raw(bare).filter(function (l) { return !isCap(l); })); add(noun); add(raw(bare)); }
      if (!out.length && /'$/.test(w)) { add(raw(bare + "e").filter(function (l) { return !isCap(l); })); }
      // inflected forms the Wiktionary does not list: -e of the old dative, elided -e- (andern, sichre)
      if (!out.length) [[/es?$/, ""], [/en$/, ""], [/s$/, ""], [/n$/, ""], [/(ste|sten|ster|stes|stem)$/, ""], [/(ere|eren|erer|eres|erem)$/, ""], [/ete$/, "te"], [/et$/, "t"], [/(chen|lein)s?$/, ""], [/innen$/, "in"], [/(r|l|n)(e|en|er|es|em)$/, "e$1"], [/ern$/, "er"]].some(function (r) {
        var b = Bare.replace(r[0], r[1]); if (b === Bare || b.length < 3) return false;
        add(raw(b)); if (!out.length && start) add(raw(b.toLowerCase())); return out.length;
      });
    }
    // a word only the library's glossary has (Ansehung, hiemit)
    if (!out.length && !greek) [w, low, cap(low)].some(function (x) {
      return ["", "e", "n", "s", "es", "en", "er", "em"].some(function (e) { var b = e && x.slice(-e.length) === e ? x.slice(0, -e.length) : e ? "" : x; if (b.length > 1 && es[b]) out = [b]; return out.length; });
    });
    return (memo[k] = out);
  }
  function greekLemmas(low, w) {
    var out = raw(low), x;
    if (!out.length && isCap(w)) out = raw(w);
    if (out.length) return out;
    // 'λεγε, 'χε: the vowel is in the word before
    if (/^'/.test(low)) { ["έ", "ή", "εί", "έ"].some(function (v) { out = raw(v + low.slice(1)); return out.length; }); if (!out.length) out = raw(low.slice(1)); return out; }
    if (/'$/.test(low)) {
      x = low.slice(0, -1);
      ["ο", "α", "ε", "ι", "η", "ω", "αι", "ου"].some(function (v) { out = raw(x + v); return out.length; });
      return out;
    }
    var tries = [[/ν$/, ""], [/νε$/, "ν"], [/^ε(?=[βγδζθκλμνξπρστφχψ])/, ""], [/([άέήίόύώ].*)[άέήίόύώ]/, "$1"], [/ανε$/, "αν"], [/ούνται$/, "ούν"], [/ουνταν$/, "ονταν"], [/ουμαι$/, "ομαι"], [/ομε$/, "ουμε"], [/ωμε$/, "ουμε"], [/ουνται$/, "ονται"], [/άει$/, "ά"], [/ούλα$|ούλι$|άκι$|άκια$/, ""]];
    tries.some(function (t) {
      x = low.replace(t[0], t[1]); if (x === low) return false;
      if (/άέ|[άέήίόύώ].*[άέήίόύώ]/.test(low) && t[1] === "$1") { x = low; var k = x.split("").map(function (c, i) { return /[άέήίόύώ]/.test(c) ? i : -1; }).filter(function (i) { return i >= 0; }).pop(); x = low.slice(0, k) + noAccKeep(low[k]) + low.slice(k + 1); }
      out = raw(x); return out.length;
    });
    if (!out.length) {     // two changes: εκοίταξεν
      x = low.replace(/^ε(?=[βγδζθκλμνξπρστφχψ])/, "").replace(/ν$/, ""); if (x !== low) out = raw(x);
    }
    if (!out.length || !out.some(function (l) { return es[l]; })) out = byEnding(low).filter(function (l) {
      // a capital in the middle of a sentence is a name (Έμεσας) unless a noun or adjective fits
      return (es[l] || !out.length) && (!isCap(w) || (es[l] && !/(ούλα|ούλας|ίτσα|άκης|άκη)$/.test(low) && (/^(ο|η|το|οι|τα) /.test(es[l][0]) || /ος$|ός$/.test(l))));
    }).concat(out);
    return out;
  }
  /* A form the Wiktionary does not list: its ending says what it can be a
     form of (ακολουθούσε → ακολουθώ, γενήκανε, φτιάσει → φτιάνω), among the
     words of the glossary and of the Wiktionary, without accents. */
  var STEM = [[/(ουσα|ουσες|ουσε|ουσαμε|ουσατε|ουσαν|ουσανε)$/, ["ω", "αω", "ιεμαι"]], [/(ηθηκα|ηθηκες|ηθηκε|ηθηκαν|ηθηκανε|ηθει|ηθουν|ηθω|ηθουμε)$/, ["ω", "αω", "ιεμαι", "αμαι", "ουμαι"]],
    [/(ησα|ησες|ησε|ησαμε|ησατε|ησαν|ησανε|ησω|ησεις|ησει|ησουμε|ησομε|ησετε|ησουν|ησουνε)$/, ["ω", "αω", "ιζω", "ηνω", "αινω"]],
    [/(ισα|ισες|ισε|ισαμε|ισαν|ισανε|ισω|ισεις|ισει|ισουμε|ισομε|ισετε|ισουν|ισουνε)$/, ["ιζω", "ω", "αω"]], [/(ιστηκα|ιστηκε|ιστηκαν|ιστει|ιστουν|ισθηκε|ισμενος|ισμενη|ισμενο|ισμενα|ισμενοι|ισμενες|ισμενους)$/, ["ιζω", "ιζομαι"]],
    [/(ασα|ασες|ασε|ασαμε|ασαν|ασανε|ασω|ασεις|ασει|ασουμε|ασομε|ασουν|ασουνε)$/, ["αζω", "αω", "ω", "ανω"]], [/(αστηκε|αστηκαν|αστει|αστουν|ασθηκε|ασμενος|ασμενη|ασμενο|ασμενα|ασμενοι|ασμενες|ασμενους)$/, ["αζω", "αζομαι"]],
    [/(αξα|αξες|αξε|αξαμε|αξαν|αξανε|αξω|αξεις|αξει|αξουμε|αξομε|αξουν|αξουνε)$/, ["αζω", "αω", "αγω", "αχνω"]], [/(αχτηκε|αχτηκαν|αχτει|αχτουν|αχθηκε|αγμενος|αγμενη|αγμενο|αγμενα|αγμενοι|αγμενες|αγμενους)$/, ["αζω", "αζομαι"]],
    [/(ωσα|ωσες|ωσε|ωσαμε|ωσαν|ωσανε|ωσω|ωσεις|ωσει|ωσουμε|ωσομε|ωσουν|ωσουνε)$/, ["ωνω"]], [/(ωθηκα|ωθηκε|ωθηκαν|ωθει|ωθουν|ωμενος|ωμενη|ωμενο|ωμενα|ωμενοι|ωμενες|ωμενους)$/, ["ωνω", "ωνομαι"]],
    [/(ευε|ευαν|ευα|εψα|εψε|εψαν|εψει|εψουν|εψω|εψουμε|ευτηκε|ευτει|εμενος|εμενη|εμενο|εμενα|εμενοι|εμενες)$/, ["ευω", "ευομαι"]],
    [/(ιζε|ιζαν|ιζανε|ιζα|ιζαμε|ιζεις|ιζει|ιζουν|ιζουνε|ιζουμε|ιζομε|ιζοντας)$/, ["ιζω"]], [/(αζε|αζαν|αζανε|αζα|αζαμε|αζεις|αζει|αζουν|αζουνε|αζοντας)$/, ["αζω"]],
    [/(ωνε|ωναν|ωνανε|ωνει|ωνουν|ωνουνε|ωνουμε|ωνοντας)$/, ["ωνω"]], [/(αινε|αιναν|αινει|αινουν|αινουνε|αινοντας)$/, ["αινω"]],
    [/(ομουν|οσουν|οταν|οτανε|ονταν|οντανε|οντουσαν|ουνταν|ουντανε|ουνται|ουμαι|ονται|ονταν|εται|ομαι)$/, ["ομαι", "ω", "ουμαι", "αμαι"]], [/(ιεται|ιουνται|ιουνταν|ιοταν|ιοτανε|ιεσαι|ιουμαστε)$/, ["ιεμαι", "ιουμαι", "ιζομαι", "ουμαι"]],
    [/(ει|εις|ουν|ουνε|ουμε|ομε|ετε|ας|α|αμε|αν|ανε|αει|ανε|ωντας|οντας|ε|εσαι|αται|ηκε|ηκαν|ηκανε|ηκα)$/, ["ω", "αω", "ομαι", "ιεμαι"]],
    [/(οι|ου|ο|ους|ων|ε|ον|α|η|ης|ες|ην|εσ)$/, ["οσ"]], [/(α|ου|ων|ο)$/, ["ο", "οσ"]], [/(ες|ων|ας|ους|η|α|αδες|αδων|ου)$/, ["α", "η", "ησ", "ασ", "ησ"]], [/(ια|ιου|ιων|ι)$/, ["ι"]], [/(ης|εις|εων|εως|ες)$/, ["η"]], [/(ακι|ακια|ουλα|ουλες|ουλας|ουδι|ιτσα)$/, ["ι", "α", "η", "ο", "οσ"]]]
    .map(function (r) { return [new RegExp(r[0].source.replace(/ς/g, "σ")), r[1]]; });
  var bareIdx = null;
  function byEnding(low) {
    if (!bareIdx) {
      bareIdx = Object.create(null);
      var put = function (l, w) { var b = noAcc(l); if (!bareIdx[b] || w > bareIdx[b][1]) bareIdx[b] = [l, w]; };
      Object.keys(lex.pos).forEach(function (l) { if (/^[\u0370-\u03ff]+$/.test(l)) put(l, 1 + Math.min(1, (lex.freq[l] || 0) / 1e5)); });
      Object.keys(es).forEach(function (l) { put(l.toLowerCase() === l || !lex.pos[l] ? l : l, 5); });
    }
    var b = noAcc(low), tries = [b];
    if (/^ε[βγδζθκλμνξπρστφχψ]/.test(b)) tries.push(b.slice(1));
    if (/^ξανα/.test(b)) tries.push(b.slice(4)); 
    for (var weight = 5; weight >= 1; weight -= 4) for (var t = 0; t < tries.length; t++) {
      if (bareIdx[tries[t]] && bareIdx[tries[t]][1] >= weight) return [bareIdx[tries[t]][0]];
      for (var i = 0; i < STEM.length; i++) {
        if (!STEM[i][0].test(tries[t])) continue;
        var st = tries[t].replace(STEM[i][0], ""); if (st.length < 3) continue;
        for (var k = 0; k < STEM[i][1].length; k++) { var x = bareIdx[st + STEM[i][1][k]]; if (x && x[1] >= weight) return [x[0]]; }
      }
    }
    return [];
  }
  function noAccKeep(c) { return { "ά": "α", "έ": "ε", "ή": "η", "ί": "ι", "ό": "ο", "ύ": "υ", "ώ": "ω" }[c] || c; }

  /* Meanings: the course's lists, the library's glossary, the readings. */
  course.weeks.forEach(function (w) {
    (w.vocab || []).forEach(function (v) {
      var h = headword(v[0]);
      if (h.indexOf(" ") < 0 && !es[h]) es[h] = [v[0], v[1]];
    });
  });
  Object.keys(G.es).forEach(function (k) { if (!es[k] || G.es[k][1]) es[k] = es[k] && es[k][0] !== G.es[k][0] && !/^!/.test(G.es[k][1]) ? es[k] : [G.es[k][0], G.es[k][1].replace(/^!/, "")]; });
  course.weeks.forEach(function (w) {
    var n = +w.week;
    courseWords(w, code).forEach(function (s) {
      tokens(String(s)).forEach(function (t) {
        if (greek && !/[\u0370-\u03ff]/.test(t.w)) return;
        lemmas(t.w, t.start).slice(0, 2).forEach(function (l) { if (!first[l]) first[l] = n; });
        if (!first["=" + t.low]) first["=" + t.low] = n;
      });
    });
  });

  /* A word nobody lists but that the learner met, with its meaning a tap
     away, in three different texts of the course (readings, chapters, radio)
     is known from the third one on. */
  var MET = 3, texts = [];
  (function walk(x) {
    if (!x || typeof x !== "object") return;
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (+x.week && typeof x.text === "string" && x.text.length > 80) { texts.push([+x.week, x.text]); return; }
    Object.keys(x).forEach(function (k) { walk(x[k]); });
  })([(ctx.Letture && ctx.Letture.EPISODI) || [], ctx.PUNTATE_DATA, ctx.PUNTATE2_DATA, ctx.RADIO_DATA]);
  var seenText = Object.create(null), met = Object.create(null);
  texts.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (x) {
    if (seenText[x[1]]) return;
    seenText[x[1]] = 1;
    var here = Object.create(null);
    tokens(x[1]).forEach(function (t) { var l = lemmas(t.w, t.start)[0]; if (l) here[l] = 1; });
    Object.keys(here).forEach(function (l) {
      met[l] = (met[l] || 0) + 1;
      if (met[l] === MET && (!first[l] || first[l] > x[0])) first[l] = x[0];
    });
  });

  // a German compound of two words with meaning; not after a particle, which
  // changes the sense (Auftritt, Überfluss)
  var PARTICLE = /^(auf|über|gegen|ein|an|aus|vor|nach|zu|um|unter|wider|widern|bei|ab|mit|durch|ob|in|von|ver|er|los|hin|her|zusammen|denn|alle|all|unser)$/;
  var cmpMemo = Object.create(null);
  function compound(l) {
    if (greek || l.length < 7 || !isCap(l)) return null;
    if (cmpMemo[l] !== undefined) return cmpMemo[l];
    var best = null, low = l.toLowerCase();
    for (var i = 3; i <= l.length - 3; i++) {
      var b = lemmas(cap(low.slice(i)), false).filter(function (x) { return isCap(x) && es[x]; })[0];
      if (!b) continue;
      var a0 = low.slice(0, i), as = [a0, a0.replace(/(s|n|en|es|er|e)$/, ""), a0 + "en", a0 + "n", a0 + "e"], a = null;
      as.some(function (x) { if (x.length < 3) return false; var c = es[cap(x)] ? cap(x) : es[x] ? x : null; if (c) a = c; return !!a; });
      if (!a || PARTICLE.test(a) || /enden$/.test(low) || (a.length < 4 && b.length < 5)) continue;
      if (!best || Math.min(a.length, b.length) > Math.min(best[0].length, best[1].length)) best = [a, b];
    }
    return (cmpMemo[l] = best);
  }

  var miss = Object.create(null), wm = Object.create(null);
  function weekOf(l) {
    var w = Math.min(first[l] || 99, first["=" + l.toLowerCase()] || 99);
    if (w > COG && es[l] && cognate(l, es[l][1], code)) w = COG;
    return w;
  }
  /* A word of a book: { week it is known from, key and gloss for the app }. */
  function word(t, names) {
    var k = t.w + (t.start ? "^" : "");
    var r = wm[k];
    if (r && !(names[t.low] && isCap(t.w))) { if (r.miss) miss[r.miss]++; return r; }
    var isName = !!names[t.low] && isCap(t.w);
    if (t.w.length < 2 && !(greek && /[οηήωύ]/.test(t.low)) || /^[A-Z]?[IVXLC]+$/.test(t.w) || (greek && !/[\u0370-\u03ff]/.test(t.w))) return { week: 1, key: t.w, gloss: null };
    var ls = lemmas(t.w, t.start), withEs = ls.filter(function (l) { return es[l]; });
    var l = withEs[0] || ls[0] || null, key = !greek && isCap(t.w) && l && isCap(l) ? t.w : t.low;
    if (isName) return { week: 1, key: t.w, gloss: null, name: [t.w, "nombre propio", 0] };
    var wk = first["=" + t.low] && !l ? first["=" + t.low] : l ? weekOf(l) : 99, g = null;
    if (l && es[l]) g = [es[l][0], es[l][1], Math.min(first[l] || 99, first["=" + l.toLowerCase()] || 99)];
    var c = !g && isCap(t.w) ? compound(l || t.w) : null;
    if (c) { key = t.w; g = [l || t.w, c[0] + " (" + short(es[c[0]][1]) + ") + " + c[1] + " (" + short(es[c[1]][1]) + ")", 99]; wk = Math.min(wk, Math.max(weekOf(c[0]), weekOf(c[1]))); }
    r = { week: wk, key: key, gloss: g, lemma: l };
    if (!g) { r.miss = l || "?" + t.low; miss[r.miss] = (miss[r.miss] || 0) + 1; }
    if (!isName) wm[k] = r;
    return r;
  }
  function short(s) { return s.replace(/\s*\([^)]*\)/g, "").split(/[,;]/)[0].trim(); }

  function names(b, us) {
    var out = {}, seen = Object.create(null), lowSeen = Object.create(null);
    (b.names || []).forEach(function (n) { out[n] = 1; });
    us.forEach(function (u) { u.p.forEach(function (p) { tokens(p).forEach(function (t) {
      if (!isCap(t.w)) lowSeen[t.low] = 1; else if (!t.start) seen[t.low] = t.w;
    }); }); });
    Object.keys(seen).forEach(function (l) {
      // a common noun the book writes with a capital (το Βασιλόπουλο) is not a name
      if (lowSeen[l] || lemmas(seen[l], false).some(function (x) { return es[x]; }) && (greek || lemmas(seen[l], false).some(function (x) { return es[x] && isCap(x); }))) return;
      var w = seen[l], ps = lex.pos[w] || {}, o = raw(w).filter(function (x) { return lex.pos[x] && lex.pos[x].noun; });
      if (greek ? !lex.known(l) : (!o.length && (ps.name || raw(w).some(function (x) { return lex.pos[x] && lex.pos[x].name; })))) out[l] = 1;
    });
    return out;
  }
  // the level at which it can be read tapping one word in five
  function level(cov, B) { var w = B.weekFor(cov, B.TARGET); return w <= B.WEEKS ? B.levelOfWeek(w) : cov[51] >= (B.TARGET - 1) * 10 ? "C1" : "C1+"; }
  return { tokens: tokens, word: word, names: names, level: level, lemmas: lemmas, es: es, first: first, compound: compound, weekOf: weekOf,
           missing: function () { return Object.keys(miss).sort(function (a, b) { return miss[b] - miss[a]; }).map(function (k) { return miss[k] + "\t" + k + "\t" + (lex.gender[k] || "") + "\t" + Object.keys(lex.pos[k] || {}).join(","); }); } };
}

module.exports = { load: load, model: model, tokens: tokens, headword: headword, cognate: cognate };
