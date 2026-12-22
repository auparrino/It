/*
 * La ortografía de los libros alemanes de la Biblioteca, a la de hoy
 * (reglas de 1996/2006): daß → dass, Schloß → Schloss, Thür → Tür, giebt →
 * gibt, seyn → sein, Ueberschrift → Überschrift, heute abend → heute Abend,
 * rauh → rau, zum erstenmal → zum ersten Mal, aufs neue → aufs Neue;
 * y al revés, la edición sin ß de Hebel (gross, weiss → groß, weiß).
 *
 * Solo la grafía: las palabras, las terminaciones (dem Manne) y la sintaxis
 * quedan como las escribió el autor.  Una palabra se cambia si la forma
 * nueva existe (lex.known, del Wikcionario) o si la regla de la ß no deja
 * dudas.  Lo usa tools/lib/build_biblioteca_deel.js.
 */
"use strict";

/* Is the vowel before this ß (or ss) long?  pre: the word up to it, post:
   what follows, w: the whole word with its capital. */
function long(pre, post, w) {
  var p = pre.toLowerCase(), C = /^[A-ZÄÖÜ]/.test(w);
  if (/els[aä]$|grima$/.test(p)) return false;
  if (/(gr[oö]|str[aä]|f[uü]|gr[uü]|s[uü]|bl[oö]|m[aä]|sp[aä]|s[aä]|fr[aä]|verg[aä]|st[oö]|kl[oö]|b[uü]|flö|schö)$/.test(p)) return true;
  if (/m[uü]$/.test(p)) return /^ig/.test(post) || (C && post === "e");
  if (/flo$/.test(p) || /(^|[^e])scho$/.test(p)) return C;       // das Floß, der Schoß; pero floss, schoss, Geschoss
  if (/^ru$/.test(p)) return /^ig/.test(post) || (C && post === "");
  return /^(ge|auf|ab|mit|aus)?[aä]$/.test(p) && /^(e|en|est|et|t)?$/.test(post);
}

var EXPL = {
  seyn: "sein", sey: "sei", seyd: "seid", seyen: "seien", seye: "sei", bey: "bei", beym: "beim", freylich: "freilich", eilf: "elf", itzt: "jetzt", ueber: "über", uebel: "übel",
  zwey: "zwei", drey: "drei", nöthig: "nötig", alsdenn: "alsdann", giebts: "gibt's", gibts: "gibt's", sämmtlich: "sämtlich", hieng: "hing", gieng: "ging",
  heurathen: "heiraten", verlohren: "verloren", nahme: "name", wieviel: "wie viel", zuviel: "zu viel", mißtrauen: "Misstrauen", todt: "tot", kayser: "kaiser", mishelligkeit: "misshelligkeit",
  mislingen: "misslingen", itztlebend: "jetztlebend",
  blos: "bloß", gewis: "gewiss", ungewis: "ungewiss", gemäs: "gemäß", sammt: "samt", allmählig: "allmählich", läugnen: "leugnen", läugne: "leugne",
  wiederfahren: "widerfahren", unverholen: "unverhohlen", mannichfaltig: "mannigfaltig", eingebohrnen: "eingebornen", ächter: "echter", ächtrepublikanische: "echtrepublikanische",
  tötlichste: "tödlichste", satyre: "satire", zieraten: "zierraten", telephon: "telefon", telephonisch: "telefonisch", elephant: "elefant", kameel: "kamel", cameel: "kamel",
  wallrosse: "walrosse", wallfische: "walfische", nordlichsten: "nördlichsten", getödtet: "getötet", unterthan: "untertan", eigenthümliches: "eigentümliches", zerstöhrenden: "zerstörenden",
  geäusserten: "geäußerten", lustparthie: "lustpartie", staatseigenthümer: "staatseigentümer", creditsystem: "kreditsystem", jesuitencasuistik: "jesuitenkasuistik", chicane: "schikane",
  deduction: "deduktion", publicität: "publizität", publicums: "publikums", princips: "prinzips", principien: "prinzipien", staatsprincip: "staatsprinzip", staatsprincipien: "staatsprinzipien",
  rechtsprincip: "rechtsprinzip", rechtsprincipien: "rechtsprinzipien", freyheitsprincipien: "freiheitsprinzipien", existire: "existiere", abstrahire: "abstrahiere", organisirter: "organisierter",
  constituirenden: "konstituierenden", continuirlichen: "kontinuierlichen", prädeterminirenden: "prädeterminierenden", paciscirenden: "paziszierenden", despotisirende: "despotisierende", moralisirende: "moralisierende",
  greulich: "gräulich", greuliche: "gräuliche", greulicher: "gräulicher", behend: "behänd", behenden: "behänden", behendiglich: "behändiglich", stengel: "stängel", maiblumenstengel: "maiblumenstängel",
  überschwenglich: "überschwänglich", überschwenglicher: "überschwänglicher", allzuoft: "allzu oft", allzugroße: "allzu große", allzugroßem: "allzu großem", allzukurze: "allzu kurze",
  jedesmal: "jedes Mal", einemmal: "einem Mal", einemmale: "einem Male",
  transscendentale: "transzendentale", transscendentalen: "transzendentalen", transscendentales: "transzendentales",
  yon: "von", vonbretten: "von Bretten", agypten: "ägypten", mongalisches: "mongolisches"      // erratas de las ediciones de Gutenberg
};
["", "e", "en", "er", "es", "em"].forEach(function (x) { EXPL["rauh" + x] = "rau" + x; });
// zum erstenmal → zum ersten Mal
["erste", "zweite", "dritte", "vierte", "letzte", "nächste"].forEach(function (x) { EXPL[x + "mal"] = x + " Mal"; EXPL[x + "nmal"] = x + "n Mal"; });

var UP = /^[A-ZÄÖÜ]/;
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* One ß: ss or ß by the vowel before it (the 1996 rule). */
function eszett(w) {
  return w.replace(/ß/g, function (m, at) {
    var pre = w.slice(0, at);
    return /(ei|ai|ie|au|eu|äu)$/i.test(pre) || long(pre, w.slice(at + 1), w) ? "ß" : "ss";
  });
}

/* gross → groß: the editions printed without ß. */
function swiss(w) {
  if (/^(masse|massen|massiv.*|busse|bussen|insass.*)$/i.test(w)) return w;
  return w.replace(/ss/, function (m, at) {
    var pre = w.slice(0, at), post = w.slice(at + 2);
    if (/au$/i.test(pre)) return /^(er|en$|end)/.test(post) || /dr?au$/i.test(pre) ? "ß" : "ss";
    return /(ei|ai|ie|eu|äu)$/i.test(pre) || long(pre, post, w) ? "ß" : "ss";
  });
}

var CAND = [
  [/^Ue/, "Ü"], [/^Oe/, "Ö"], [/^Ae/, "Ä"], [/^ue(?=b)/, "ü"], [/th/gi, function (m) { return m[0]; }], [/ey/g, "ei"], [/iren$/, "ieren"], [/ir(t|te|ten|ter|tes|end|ung)$/, "ier$1"],
  [/C(?=[aourlt])/g, "K"], [/c(?=[aourlt])/g, "k"], [/ct/g, "kt"], [/C(?=[ei])/g, "Z"], [/c(?=[ei])/g, "z"], [/niß$/, "nis"], [/nisse?$/, "nis"], [/dt/g, "t"],
  [/ie(?=ng)/, "i"], [/ie(?=b)/, "i"], [/ahl/g, "al"], [/aa/g, "a"], [/tz/g, "z"], [/mm/g, "m"], [/^Mis(?=[a-z])/, "Miss"], [/^mis(?=[a-z])/, "miss"], [/hr/g, "r"], [/ah(?=m)/g, "a"],
  [/äßig/g, "ässig"], [/y/g, "i"], [/ß$/, "s"], [/ff$/, "f"], [/hs/g, "h"], [/oh(?=r)/g, "o"], [/uh(?=r)/g, "u"], [/ü(?=g)/, "ü"]
];

function modernizer(lex) {
  var memo = Object.create(null), log = Object.create(null);
  // known: a current form, itself or with a small first letter (sentence start)
  function known(w) { return lex.known(w) || (UP.test(w) && lex.known(w.charAt(0).toLowerCase() + w.slice(1))) || lex.known(cap(w)); }
  function search(w) {
    // one, two or three spelling changes that lead to a current word
    var level = [w], seen = {};
    for (var d = 0; d < 3; d++) {
      var next = [];
      for (var i = 0; i < level.length; i++) for (var k = 0; k < CAND.length; k++) {
        var x = level[i].replace(CAND[k][0], CAND[k][1]);
        if (x === level[i] || seen[x]) continue;
        seen[x] = 1;
        if (known(x) && !lex.old[x]) return x;
        next.push(x);
      }
      level = next;
    }
    return null;
  }
  function word(w, b) {
    var key = (b.old ? "o" : "") + (b.ss ? "s" : "") + "|" + w;
    if (memo[key]) return memo[key];
    var low = w.toLowerCase(), out = w;
    if (b.old) {          // Kant: th, ey y Ue de siempre
      out = w.replace(/([Tt])h(?=eil|at|ut|un|ue|ier|ür|rän|or$|al$|ät|eu|um$|ig)/g, "$1").replace(/(wir|mu|no|nö|wer|ra|rä|ro)th/gi, "$1t").replace(/ey(?=[a-zß]|$)/g, "ei").replace(/^Ue/, "Ü").replace(/^ue(?=b)/, "ü");
    }
    if (Object.prototype.hasOwnProperty.call(EXPL, low)) out = UP.test(w) ? cap(EXPL[low]) : EXPL[low];
    else {
      if (b.ss && !/ß/.test(w)) out = swiss(out);
      if (/ß/.test(w)) out = eszett(out.replace(/aaß/, "aß"));
      if ((b.old || /th|ey|ieb|^Ue|^Ae|^Oe|niß|iren$/.test(out)) && !known(out) && low.length > 3) out = search(out) || out;
    }
    if (out !== w) log[w + " → " + out] = (log[w + " → " + out] || 0) + 1;
    return (memo[key] = out);
  }
  function text(p, b) {
    b = b || {};
    p = p.replace(/[A-Za-zÄÖÜäöüß]+/g, function (w) { return w.length < 2 || /^[A-ZÄÖÜ]{2,}$/.test(w) ? w : word(w, b); });
    p = p.replace(/\ba112n\b/g, "allen").replace(/(^|[\s»«])0 (?=du\b)/g, "$1O ");      // erratas de la edición de Hebel
    p = p.replace(/\b([Hh]eute?|[Gg]estern|[Vv]orgestern|[Mm]orgen) (abend|mittag|nachmittag|vormittag|nacht|morgen)\b/g, function (m, a, z) { return a + " " + cap(z); })
      .replace(/\b([Ii]m) (allgemeinen|übrigen|folgenden|wesentlichen|einzelnen|geheimen|stillen|voraus)(?=[,.;:!?]| [a-zäöü])/g, function (m, a, z) { return a + " " + cap(z); })
      .replace(/\b([Ii]m) (großen|ganzen) (?=betrachtet|genommen)/g, function (m, a, z) { return a + " " + cap(z) + " "; })
      .replace(/\baufs neue\b/g, "aufs Neue").replace(/\b([Dd]as) (einzige|nämliche|beste)(?=[,.;:!?])/g, function (m, a, z) { return a + " " + cap(z); })
      // neben einander → nebeneinander; «, so lange er» → solange; una j minúscula tras el punto es del escaneo de Hebel
      .replace(/\b([Aa]n|[Aa]uf|[Aa]us|[Bb]ei|[Dd]urch|[Ff]ür|[Gg]egen|[Hh]inter|[Ii]n|[Mm]it|[Nn]ach|[Nn]eben|[Üü]ber|[Uu]m|[Uu]nter|[Vv]on|[Vv]or|[Zz]u) einander\b/g, "$1einander")
      .replace(/([,;(]|\bund) so lange (?=(er|sie|es|man|ich|wir|die|der|das)\b)/g, "$1 solange ")
      .replace(/([a-zäöüß]{2}\. )(je(?:tzt|de[nrs]?))\b/g, function (m, a, z) { return a + cap(z); })
      .replace(/\birgend (etwas|jemand|jemandem|jemanden)\b/g, "irgend$1").replace(/\bstatt dessen\b/g, "stattdessen")
      .replace(/\b([A-ZÄÖÜ])([A-ZÄÖÜ]{3,})\b/g, function (m, a, z) { return /[AEIOUÄÖÜY]/.test(z) && !/^[IVXLCM]+$/.test(m) ? a + z.toLowerCase() : m; });
    if (b.old) p = p.replace(/\bso fern\b/g, "sofern").replace(/\bso gar\b/g, "sogar").replace(/\bstatt (find|fand|fänd)/g, "statt$1").replace(/\bob zwar\b/g, "obzwar").replace(/\bwenn gleich\b/g, "wenngleich");
    return p;
  }
  return { text: text, word: word, changed: function () { return Object.keys(log).sort(function (a, z) { return log[z] - log[a]; }).map(function (k) { return log[k] + "\t" + k; }); } };
}

module.exports = { modernizer: modernizer, eszett: eszett, CREDIT: "Ortografía actualizada (daß → dass, Thür → Tür); las palabras son las del autor." };
