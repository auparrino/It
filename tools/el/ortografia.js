/*
 * La ortografía de los libros griegos de la Biblioteca, a la de hoy.  Las
 * ediciones de Project Gutenberg ya vienen con un solo acento, pero con la
 * grafía de 1900: δώση → δώσει, είνε → είναι, τόρα → τώρα, κοπέλλα →
 * κοπέλα, γρηά → γριά, κ' εκείνος → κι εκείνος; y con las palabras pegadas:
 * τούλεγε → του 'λεγε, θάρθη → θα 'ρθει, στακρογιάλι → στ' ακρογιάλι.
 *
 * La regla prudente: una palabra que hoy no existe se cambia solo por una
 * que existe y que SUENA igual, con el acento en el mismo lugar (key()).
 * Las formas populares o de dialecto que suenan distinto (είτανε → ήτανε
 * suena igual y se cambia; τονέ, μήτε, πνέμα no) quedan como las escribió
 * el autor.  Lo usa tools/lib/build_biblioteca_deel.js.
 */
"use strict";

var VOW = "αεηιουωάέήίόύώϊϋΐΰ";
var ACC = { "ά": "α", "έ": "ε", "ή": "η", "ί": "ι", "ό": "ο", "ύ": "υ", "ώ": "ω", "ΐ": "ϊ", "ΰ": "ϋ" };
var UPA = { "Ά": "ά", "Έ": "έ", "Ή": "ή", "Ί": "ί", "Ό": "ό", "Ύ": "ύ", "Ώ": "ώ" };
function low(w) { return w.toLowerCase(); }
function bare(w) { return w.replace(/[άέήίόύώΐΰ]/g, function (c) { return ACC[c]; }); }
function hasAcc(w) { return /[άέήίόύώΐΰ]/.test(w); }
function isUp(w) { return /^[Α-ΩΆΈΉΊΌΎΏ]/.test(w); }
var UPMAP = {}; Object.keys(UPA).forEach(function (k) { UPMAP[UPA[k]] = k; });
function cap(w) { return (UPMAP[w[0]] || w[0].toUpperCase()) + w.slice(1); }

/* How a word sounds, with the place of its accent. */
var memoKey = Object.create(null);
function key(w) {
  if (memoKey[w]) return memoKey[w];
  var s = low(w);
  s = s.replace(/α[ιί]/g, function (m) { return m[1] === "ί" ? "E" : "e"; })
    .replace(/(ε|ο|υ)[ιί]/g, function (m) { return m[1] === "ί" ? "I" : "i"; })
    .replace(/ο[υύ]/g, function (m) { return m[1] === "ύ" ? "U" : "u"; })
    .replace(/(α|ε|η)[υύ]/g, function (m) { var a = { "α": "a", "ε": "e", "η": "i" }[m[0]]; return (m[1] === "ύ" ? a.toUpperCase() : a) + "f"; });
  var M = { "α": "a", "ά": "A", "ε": "e", "έ": "E", "η": "i", "ι": "i", "υ": "i", "ϊ": "i", "ϋ": "i", "ή": "I", "ί": "I", "ύ": "I", "ΐ": "I", "ΰ": "I", "ο": "o", "ω": "o", "ό": "O", "ώ": "O", "ς": "σ" };
  s = s.replace(/[αάεέηιυϊϋήίύΐΰοωόώς]/g, function (c) { return M[c]; });
  s = s.replace(/γκ/g, "γγ").replace(/([βδζκλμνπρστφχ])\1/g, "$1").replace(/fφ/g, "f").replace(/f[β]/g, "f");
  return (memoKey[w] = s);
}
function syllables(w) {
  return (low(w).replace(/αι|αί|ει|εί|οι|οί|υι|υί|ου|ού|αυ|αύ|ευ|εύ|ηυ|ηύ/g, "α").match(/[αεηιουωάέήίόύώϊϋΐΰ]/g) || []).length;
}

// Reviewed by hand: what the search below gets wrong or cannot find (a word
// mapped to itself stays as the author wrote it).
var EXPL = { "κ'": "κι", "κι'": "κι", "όλαις": "όλες", "μάννα": "μάνα", "μάννας": "μάνας", "γιαυτό": "γι' αυτό", "καλλίτερα": "καλύτερα", "διο": "δυο", "όπια": "όποια", "πιανού": "ποιανού",
  "θάμα": "θάμα", "θάματα": "θάματα", "κάκου": "κάκου", "τότες": "τότες", "μαλλάκια": "μαλλάκια", "μαράζι": "μαράζι", "λύθη": "λύθη", "κατάχρυση": "κατάχρυση", "κοιλό": "κοιλό", "άλλονε": "άλλονε", "άλλονα": "άλλονα",
  "ότα": "όταν", "στάλαγμα": "στάλαγμα", "τωρινούς": "τωρινούς", "σωμό": "σωμό", "απείκαζαν": "απείκαζαν", "τήνε": "τήνε", "τόνε": "τόνε", "πούναι": "που 'ναι", "νάναι": "να 'ναι", "θάναι": "θα 'ναι", "τάναι": "τα 'ναι", "τόναι": "το 'ναι",
  "μέλει": "μέλει", "πρύμα": "πρύμα", "αφίσουρε": "αφήσουμε", "ταφήσουρε": "τ' αφήσουμε", "σώσον": "σώσον", "άλα": "άλα", "δύνεται": "δύνεται", "τάχα": "τάχα", "ήνε": "είναι", "είνε": "είναι", "πιος": "ποιος", "γιός": "γιος", "γυιός": "γιος", "τάλλα": "τ' άλλα", "τώχω": "το 'χω", "τόχω": "το 'χω", "τάχω": "τα 'χω", "θάλσσα": "θάλασσα", "μέθησαν": "μέθυσαν", "τάτιμο": "τ' άτιμο",
  "τάφαγεν": "τα 'φαγεν", "ειπής": "ειπείς", "ειπή": "ειπεί", "ιδής": "ιδείς" };
// (kept as they are: other words, names, popular forms)
("φυλλαράκια φυλλαράκι κιόλα ψήλο σύρα σύλλας σύλλα λιά μεσσήνα μόμμιος υιός υιόν υιού ύπατος ύπατο λίγω στημένες ώρια δυνότανε πολλοίς παράδοσες λίτρα αγκόνι λογίς κοιλά " +
 "κείνα κείνες κείνη κείνο κείνος κείνον κείνοι κείνους κείνης δανεικά μιλιά νώτα πρώτη μούλα τήρα τούσα μάδητος μιστό μιστούς τύχανε θάνος θάνο θειούς νούλα νάβα πίσας").split(" ").forEach(function (w) { EXPL[w] = w; });
var NOSPLIT = /^(τωριν|τούτ|τέτοι|τέντ|τέμεν|ταπειν|ταραγ|τόμ|τήρ|τύχ|θάρρ|θάνο|θει)/;
// Words that exist but in these books are an old spelling of something else.
var VERB_CTX = /^(να|θα|ας|μη|μην|δε|δεν|όταν|σαν|αν|πριν|άμα|ό,τι|όποιος|που|και|κι)$/;
var CLITIC = /^(μου|σου|του|της|μας|σας|τους|με|σε|το|τον|τη|την|τα|τις|τες|ξανα|μη|μην|πια)$/;

function lev(a, b) {
  var p = [], i, j;
  for (j = 0; j <= b.length; j++) p[j] = j;
  for (i = 1; i <= a.length; i++) {
    var c = [i];
    for (j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[b.length];
}
/* The new spelling must keep the grammar of the ending: μονάχοι is not
   μονάχη, θεόν is not θεών; a subjunctive in -η is one in -ει, and the old
   feminines in -ι (πίστι, όρεξι) end in -η. */
function ending(w, x) {
  var a = bare(w), b = bare(x), E = function (re) { return re.test(a) && re.test(b); };
  if (/οι$/.test(a) || /οι$/.test(b)) return E(/οι$/);
  if (/ω$/.test(a) || /ω$/.test(b)) return E(/ω$/) || (/ρω$/.test(a) && /ρο$/.test(b));
  if (/ων$|ον$/.test(a)) return a.slice(-2) === b.slice(-2);
  if (/αι$/.test(a) || /αι$/.test(b)) return E(/αι$/) || /^εινε$/.test(a);
  if (/ει$/.test(a)) return /ει$/.test(b);
  if (/η$/.test(a)) return /(η|ει)$/.test(b);
  if (/ι$/.test(a)) return /ι$/.test(b) && !/ει$/.test(b) || (/([ξσψ]|στ)ι$/.test(a) && /η$/.test(b));
  if (/υ$/.test(a)) return /υ$/.test(b);
  if (/ις$/.test(a) && !/[αεο]ις$/.test(a)) return /ις$/.test(b) && !/[αεο]ις$/.test(b);
  if (/ης$/.test(a)) return /(ης|εις)$/.test(b);
  if (/εις$/.test(a)) return /εις$/.test(b);
  if (/ος$|ως$/.test(a)) return a.slice(-2) === b.slice(-2);
  return true;
}

function modernizer(lex) {
  var F = lex.freq, byKey = Object.create(null), byBare = Object.create(null), log = Object.create(null), memo = Object.create(null);
  function n(w) { return F[w] || 0; }
  Object.keys(lex.forms).forEach(function (w) {
    if (lex.old[w] || !/^[α-ωάέήίόύώϊϋΐΰς]+$/.test(w)) return;
    if (syllables(w) > 1 && !hasAcc(w)) return;
    var k = key(w); (byKey[k] || (byKey[k] = [])).push(w);
    var b = bare(w); if (!byBare[b] || n(byBare[b]) < n(w)) byBare[b] = w;
  });
  // the subtitles know forms the Wiktionary does not list: the frequent ones
  Object.keys(F).forEach(function (w) {
    if (F[w] < 25 || !/^[α-ωάέήίόύώϊϋΐΰς]+$/.test(w) || lex.old[w] || (syllables(w) > 1 && !hasAcc(w))) return;
    var k = key(w); if (!byKey[k]) byKey[k] = [w];
    if (!byBare[bare(w)]) byBare[bare(w)] = w;
  });
  // known: in the Wiktionary, or frequent in the subtitles and not a
  // misspelling of something the Wiktionary has (νοιώθει)
  function known(w) {
    if (syllables(w) > 1 && !hasAcc(w)) return false;
    return lex.known(w) || (F[w] >= 25 && !lex.old[w] && !better(w));
  }
  function better(w) { return (byKey[key(w)] || []).some(function (x) { return x !== w && n(x) >= n(w) && ending(w, x); }); }
  // the current word that sounds the same
  function same(w) {
    var c = byKey[key(w)];
    if (!c) return null;
    c = c.filter(function (x) { return ending(w, x); });
    // the closest spelling first (κλείση is κλείσει, not κλήση), then the commonest
    var w0 = bare(w).replace(/η$/, "ει").replace(/ης$/, "εις").replace(/(.)\1/g, "$1");
    c = c.map(function (x) { return [x, lev(w0, bare(x).replace(/(.)\1/g, "$1")) - Math.log(n(x) + 1) / Math.LN10 / 2, n(x)]; });
    return c.length ? c.sort(function (a, b) { return (a[1] - b[1]) || (b[2] - a[2]); })[0][0] : null;
  }
  function find(w) { return known(w) ? w : same(w) || (function () {
    // ένοιωθεν, ήτανε: the final -ν(ε) that the old texts add
    var m = /^(.{2,}[εέιοόηήαά])ν$/.exec(w); if (m) { var x = known(m[1]) ? m[1] : same(m[1]); return x ? x + "ν" : null; }
    // εφόρεσε, εγύρισε: the old unstressed augment
    m = /^ε(.{4,})$/.exec(w); if (m && !/^[αεηιουω]/.test(m[1])) { var y = known(m[1]) ? m[1] : same(m[1]); return y ? "ε" + y : null; }
    return null;
  })(); }

  /* Two words written as one. */
  var PRE = [["στά", "στα"], ["τά", "τα"], ["τώ", "το"], ["τό", "το"], ["τού", "του"], ["μού", "μου"], ["σού", "σου"], ["πού", "που"], ["θά", "θα"], ["νά", "να"], ["μά", "μα"], ["τί", "τη"]];
  var ELI = [["στ", "στ'"], ["ξ", null], ["τ", "τ'"], ["ν", "ν'"], ["θ", "θ'"], ["κι", "κι"], ["γι", "γι'"], ["δ", null]];
  function split(w) {
    if (NOSPLIT.test(w)) return null;
    var e = /^(μ|σ)((?:άλλ(?:ους|ες|η|ον|ο|α)|όλ(?:ους|ες|η|ο)|άκρη|αρέσ.*|αυτ.*))$/.exec(w);
    if (e) return e[1] + "' " + e[2];
    var i, r, x, best = null, V = ["έ", "ή", "εί"];
    var offer = function (out, x, k) { var c = n(x) * k; if (!best || c > best[1]) best = [out, c]; };
    var m = /^(να|θα)(ρθ.*)$/.exec(w);
    if (m) return m[1] + " '" + m[2].replace(/ή$/, "εί").replace(/ής$/, "είς").replace(/^ρθη$/, "ρθει").replace(/^ρθης$/, "ρθεις");
    for (i = 0; i < PRE.length; i++) {
      if (w.indexOf(PRE[i][0]) !== 0) continue;
      r = w.slice(PRE[i][0].length);
      if (r.length < 1 || hasAcc(r) || !/^[βγδζθκλμνξπρστφχψ]/.test(r)) continue;
      V.forEach(function (v) {
        x = v + r; x = known(x) ? x : same(x);
        if (x && /η$|ης$/.test(x) && known(x.replace(/η$/, "ει").replace(/ης$/, "εις"))) x = x.replace(/η$/, "ει").replace(/ης$/, "εις");
        if (x && n(x) >= 8 && x.indexOf(v) === 0) offer(PRE[i][1] + " '" + x.slice(v.length), x, 1);
      });
    }
    for (i = 0; i < ELI.length; i++) {
      if (!ELI[i][1] || w.indexOf(ELI[i][0]) !== 0) continue;
      r = w.slice(ELI[i][0].length);
      if (r.length < 3 || !new RegExp("^[" + VOW + "]").test(r) || !hasAcc(r)) continue;
      x = known(r) ? r : find(r);
      if (x && (n(x) >= 5 || r.length > 5)) offer(ELI[i][1] + " " + x, x, ELI[i][0].length > 1 && ELI[i][0] !== "στ" ? 1 : 1.01);
    }
    return best && best[0];
  }
  function word(w) {
    if (memo[w] !== undefined) return memo[w];
    var l = low(w), up = isUp(w), out = l;
    if (Object.prototype.hasOwnProperty.call(EXPL, l)) out = EXPL[l];
    else if (/κυττ?[αά]/.test(l)) out = l.replace(/κυττ?(?=[αά])/, "κοιτ").replace(/ζη$/, "ζει").replace(/ζης$/, "ζεις").replace(/ξη$/, "ξει").replace(/ξης$/, "ξεις").replace(/ζωνται$/, "ζονται");
    else if (syllables(l) <= 1) out = /^(ή|πού|πώς)$/.test(l) ? l : bare(l);
    else if (known(l) || (up && known(w))) out = l;
    else if (!hasAcc(l)) out = l;                        // foreign, or an elided word
    else {
      // λίγον, εκλείσαμε: a current word with the old -ν or the old augment
      if ((/ν$/.test(l) && known(l.slice(0, -1))) || (/^ε/.test(l) && known(l.slice(1)) && !/^ε[αεηιουω]/.test(l))) out = l;
      else out = same(l) || split(l) || find(l) || l;
    }
    // -ώτερος is only for ανώτερος, κατώτερος
    if (/ώτ(ερ|ατ)|ωτέρ|ωτάτ/.test(out) && !/^(αν|κατ|απ|εξ|εσ|πρ)[ωώ]τ/.test(out)) out = out.replace(/ώτ(?=ερ|ατ)/, "ότ").replace(/ωτ(?=έρ|άτ)/, "οτ");
    // a name keeps its spelling unless a common word sounds like it
    if (up && out !== l && !known(l) && !/'/.test(out) && n(out) < 3) out = l;
    var res = up ? cap(out) : out;
    if (res !== w) log[w + " → " + res] = (log[w + " → " + res] || 0) + 1;
    return (memo[w] = res);
  }
  var TOK = /[Α-Ωα-ωΆΈΉΊΌΎΏάέήίόύώϊϋΐΰς]+/g;
  function text(p) {
    if (/^## /.test(p)) return p;                        // subtitles: already in today's spelling
    p = p.replace(/[`´᾽]/g, "'").replace(/\bκ’/g, "κ'");
    // κ' / κι' before a vowel: κι; other elisions keep their apostrophe
    p = p.replace(/(^|[\s«(—])([Κκ])ι?'\s*(?=[«Α-Ωα-ωΆΈΉΊΌΎΏάέήίόύώ])/g, "$1$2ι ");
    // a first word in capitals (ΦΕΥΓΟΝΤΑΣ από…): small letters and its accent
    p = p.replace(/[Α-Ω]{2,}/g, function (m, at) {
      if (/^(ΙΑ|ΙΒ|ΙΓ|ΙΔ|ΙΕ|ΙΣΤ|ΙΖ|ΙΗ|ΙΘ|ΣΤ|ΚΑ|ΚΒ)$/.test(m) || /[Α-Ω΄']/.test(p[at + m.length] || "")) return m;
      var x = m.toLowerCase().replace(/σ$/, "ς"); x = syllables(x) > 1 ? byBare[x] || x : x;
      return at === 0 || /[.!;»—]\s*$/.test(p.slice(0, at)) ? cap(x) : x;
    });
    var prev = "", prev2 = "";
    p = p.replace(TOK, function (w, at) {
      var after = p[at + w.length] || "", l = low(w), out;
      // an elided word (απ', είπ' ο) is left alone
      if (after === "'" && !/^(κ|κι)$/.test(l)) { prev2 = prev; prev = l; return w; }
      if (p[at - 1] === "'" && at > 1 && /\s/.test(p[at - 2])) { prev2 = prev; prev = l; return w.replace(/η$/, "ει").replace(/ης$/, "εις").replace(/ή$/, "εί"); }
      out = word(w);
      // να χάση, θα το φυσήξη: a verb, though «χάση» is also a noun
      if (out === w && /η[ς]?$/.test(l) && (VERB_CTX.test(prev) || (CLITIC.test(prev) && VERB_CTX.test(prev2)))) {
        var v = l.replace(/η$/, "ει").replace(/ης$/, "εις");
        if (known(v) && (n(v) > n(l) || /^(να|θα|ας)$/.test(prev) || /^(να|θα|ας)$/.test(prev2))) { out = isUp(w) ? cap(v) : v; log[w + " → " + out + " (verbo)"] = 1; }
      }
      // στης μεγάλες πολιτείες: the old accusative plural
      if (l === "στης" && /^\s+[α-ωάέήίόύώϊ]+(ες|εις|ές|είς)(?=[\s,.;])/.test(p.slice(at + w.length))) out = w.replace(/ης$/, "ις");
      prev2 = prev; prev = l;
      return out;
    });
    return p.replace(/ '([α-ω])/g, " '$1").replace(/\s+/g, " ");
  }
  return { text: text, word: word, changed: function () { return Object.keys(log).sort(function (a, z) { return log[z] - log[a]; }).map(function (k) { return log[k] + "\t" + k; }); } };
}

module.exports = { modernizer: modernizer, key: key, bare: bare, syllables: syllables, CREDIT: "Un solo acento y ortografía de hoy (δώση → δώσει, είνε → είναι); las palabras son las del autor." };
