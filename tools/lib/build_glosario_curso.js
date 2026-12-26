/* Tocar una palabra de un ejercicio y ver qué significa, en alemán y en griego.
 *
 *   node tools/lib/build_glosario_curso.js      → docs/lang/{de,el}/data/toque.json
 *
 * El italiano y el portugués lo hacen con su banco (data/glossario.json).  Acá
 * se junta lo que el curso ya dice de cada palabra: las palabras de la semana,
 * las fichas de verbos, el glosario de la Biblioteca y las glosas de las
 * lecturas; y las formas regulares de una palabra del curso (Kinder, neuen,
 * wohnte), si son de una sola.  Solo entran las formas que aparecen en los
 * ejercicios, los duelos, las lecciones y las fichas.
 *
 * {forma: [palabra, castellano, semana]} · semana 99: el curso no la enseña.
 * En alemán un sustantivo va con mayúscula: «suche» (buscar) no es «Suche».
 * Lo que haga falta corregir a mano, en tools/<código>/glosario_curso.txt:
 *   forma = palabra | castellano        (o «forma = -»: que no se toque) */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("./pack.js"), dichos = require("./dichos.js");
var LET = /[\p{L}]+/gu;
function low(s) { return String(s || "").toLowerCase(); }
function fold(s) { return low(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/ς/g, "σ"); }
var FIN = {
  de: { n: ["e", "en", "er", "n", "s", "es", "ern", "nen", "ens"], v: ["e", "st", "t", "en", "et", "est", "te", "test", "ten", "tet", "ete", "eten", "end"], a: ["e", "en", "er", "es", "em", "ere", "eren", "erer", "eres", "erem", "sten", "ste", "ster", "stes"] },
  el: { x: ["ο", "οσ", "ου", "οι", "ουσ", "ων", "ε", "α", "ασ", "εσ", "η", "ησ", "εισ", "εωσ", "εων", "ια", "ιου", "ιων", "ι", "ματα", "ματοσ", "ματων", "μα", "ω", "ει", "ουμε", "ετε", "ουν", "εισ", "αω", "ασ", "αει", "αμε", "ατε", "ανε", "ομαι", "εσαι", "εται", "ομαστε", "εστε", "ονται", "αμαι", "ασαι", "αται", "ιτικο"] }
};
["de", "el"].forEach(function (code) {
  function cap(f) { return f.charAt(0).toUpperCase() + f.slice(1); }
  function llave(f, lema) { return f && code === "de" && /^(?:(?:der|die|das)\s+)?[A-ZÄÖÜ]/.test(lema) ? cap(f) : f; }
  var x = pack(code), course = pack.data(code, "course.json"), dic = {}, lemas = [], out = {};
  var art = ((x.LANG.rules || {}).vocab || {}).article, put = function (f, lema, es, wk) { f = llave(low(f), lema); if (f && es && !dic[f]) dic[f] = [lema, String(es).replace(/\*/g, ""), wk]; };
  var mano = path.join(__dirname, "..", code, "glosario_curso.txt"), fijas = {};
  if (fs.existsSync(mano)) fs.readFileSync(mano, "utf8").split("\n").forEach(function (l) {
    var m = /^\s*([^#=]+?)\s*=\s*(.*?)\s*$/.exec(l); if (!m) return;
    var p = m[2].split("|").map(function (s) { return s.trim(); });
    if (m[2] === "-") { fijas[cap(low(m[1]))] = null; if (m[1] === low(m[1])) fijas[m[1]] = null; }   // «Hast = -»: solo con mayúscula
    else fijas[llave(low(m[1]), p[0])] = [p.length > 1 ? p[0] : m[1], p[p.length - 1], 1];
  });
  // the words of each week: one word, its article aside
  (course.weeks || []).forEach(function (w) { (w.vocab || []).concat(w.mas || [], w.leer || []).forEach(function (v) {
    var b = art ? v[0].replace(art, "").trim() : v[0]; if (/\s|[\/(]/.test(b)) return;
    put(b, v[0], v[1], w.week); lemas.push({ f: fold(b), lema: v[0], es: v[1], w: w.week, n: b !== v[0] });
  }); });
  ((x.VERBOS_DATA || {}).verbos || []).forEach(function (v) { put(v.v, v.v, v.es, v.week); Object.keys(v.f || {}).forEach(function (t) { v.f[t].forEach(function (f) { if (f && !/\s/.test(f)) put(f, v.v, v.es, v.week); }); }); });
  var B = path.join(pack.langDir(code), "biblioteca", "glosario.json"), bib = fs.existsSync(B) ? JSON.parse(fs.readFileSync(B, "utf8")) : {};
  Object.keys(bib).forEach(function (f) { if (/^[\p{L}]+$/u.test(f)) put(f, bib[f][0], bib[f][1], bib[f][2] || 99); });
  x.Letture.EPISODI.concat((x.PUNTATE_DATA || {}).episodes || [], (x.PUNTATE2_DATA || {}).episodes || []).forEach(function (e) {
    // las lecturas glosan en minúscula: si en el texto es un sustantivo (*der Preis*), va con su mayúscula, y no tapa lo del curso
    var tx = JSON.stringify(e), sust = function (f) { return code === "de" && !new RegExp("(^|[^\\p{L}\"])" + f + "(?!\\p{L})(?!\":)", "u").test(tx) && new RegExp("\\p{L},? " + cap(f) + "(?!\\p{L})", "u").test(tx); };
    Object.keys(e.gloss || {}).forEach(function (f) { if (/^[\p{L}]+$/u.test(f)) { var g = sust(f) ? cap(f) : f; put(g, g, e.gloss[f], 99); } });
  });
  function forma(f) {
    var k = fold(f), hit = {};
    lemas.forEach(function (l) {
      if (code === "de" && !!l.n !== /^[A-ZÄÖÜ]/.test(f)) return;
      if (l.f.length < 4 || k === l.f && !(hit[l.es] = l)) return;
      var fin = code === "el" ? null : l.n ? FIN.de.n : FIN.de.a, raiz = l.f;
      if (code === "de") {
        if (!l.n && /(en|ern|eln)$/.test(l.f)) { var st = l.f.replace(/e?n$/, ""), q = k.replace(/^ge/, ""); if ((k.indexOf(st) === 0 && FIN.de.v.indexOf(k.slice(st.length)) >= 0) || (/^ge/.test(k) && q.indexOf(st) === 0 && ["t", "et", "en"].indexOf(q.slice(st.length)) >= 0)) hit[l.es] = l; return; }
        if (k.indexOf(raiz) === 0 && fin.indexOf(k.slice(raiz.length)) >= 0) hit[l.es] = l;
        else if (!l.n && /e$/.test(raiz) && k.indexOf(raiz) === 0) hit[l.es] = l;
        return;
      }
      // un sustantivo no se conjuga: «αυξήσει» es de αυξάνω, no «el aumento» (y un verbo no se declina)
      if (l.n && /(ει|ω|ουμε|ετε|ουν|αμε|ατε|ανε|αει|εται|ονται|αται|ομαι|εσαι)$/.test(k) && !/(ω|ει)$/.test(l.f) && k !== l.f) return;
      if (!l.n && /(ω|μαι)$/.test(l.f) && /(οσ|ου|οι|ουσ|ων|ματα|ματοσ|ματων|εωσ|εων|ιου|ιων)$/.test(k)) return;
      FIN.el.x.some(function (e) { var r = l.f.slice(-e.length) === e ? l.f.slice(0, -e.length) : ""; if (r.length < 4) return false; if (k.indexOf(r) === 0 && FIN.el.x.indexOf(k.slice(r.length)) >= 0) { hit[l.es] = l; return true; } return false; });
    });
    var h = Object.keys(hit); return h.length === 1 ? hit[h[0]] : null;
  }
  // every form of the language the exercises show
  var veces = {}, total = 0, bien = 0;
  dichos(code).forEach(function (r) {
    if (r.k === "dice" || r.src === "caso" || r.src === "cadena") return;
    if (/ejercicio|chequeo/.test(r.src) && code === "el" && !/[\u0370-\u03ff]/.test(r.t)) return;
    (r.t.match(LET) || []).forEach(function (w) { if (code === "el" && !/[\u0370-\u03ff]/.test(w)) return; w = code === "de" ? w : low(w); veces[w] = (veces[w] || 0) + 1; });
  });
  Object.keys(veces).sort().forEach(function (f) {
    var en = 0;
    if (f in fijas && !fijas[f]) return;
    [f, low(f)].forEach(function (g, i) {
      if (i && g === f) return;
      var e = g in fijas ? fijas[g] : dic[g], l;
      if (!e && !(i && en) && f.length > 3 && (l = forma(g))) e = [l.lema, l.es, l.w];
      if (e) { en = 1; out[g] = e; }
    });
    total += veces[f]; if (en) bien += veces[f];
  });
  // lo corregido a mano entra siempre: también hace falta en las lecturas y en los casos
  Object.keys(fijas).forEach(function (f) { if (fijas[f]) out[f] = fijas[f]; });
  /* The separable verbs, for the tap of the app («Sie lädt uns ein»): the infinitive,
     and the form with its prefix. */
  if (code === "de") {
    var PRE = /^(ab|an|auf|aus|bei|ein|fern|fest|heim|her|hin|kennen|los|mit|nach|nieder|statt|teil|um|vor|vorbei|weg|weiter|wieder|zu|zurück|zusammen)(?=\p{Ll}{3,})/u, sepa = {};
    ((x.VERBOS_DATA || {}).verbos || []).forEach(function (v) { var m = PRE.exec(v.v); if (!m) return; sepa[v.v] = [v.v, v.es, v.week]; Object.keys(v.f || {}).forEach(function (t) { v.f[t].forEach(function (f) { var q = /^(\S+) (\S+)$/.exec(f || ""); if (q && v.v.indexOf(q[2]) === 0) sepa[low(f)] = [v.v, v.es, v.week]; }); }); });
    lemas.forEach(function (l) { if (l.n || !PRE.test(l.lema) || !/(en|ern|eln)$/.test(l.lema) || /\s/.test(l.lema)) return; if (!sepa[l.lema]) sepa[l.lema] = [l.lema, l.es, l.w]; });
    Object.keys(fijas).forEach(function (f) { if (fijas[f] && PRE.test(f) && /(en|ern|eln)$/.test(f) && f === low(f)) sepa[f] = fijas[f]; });
    Object.keys(sepa).forEach(function (f) { if (!out[f]) out[f] = [sepa[f][0], String(sepa[f][1]).replace(/\*/g, ""), sepa[f][2] || 1]; });
  }
  if (process.argv[2] === "--ver") return console.log(JSON.stringify({ code: code, pct: Math.round(bien / total * 1000) / 10, out: out }));
  fs.writeFileSync(path.join(pack.langDir(code), "data", "toque.json"), JSON.stringify(out));
  console.log(code + ": " + Object.keys(out).length + " formas para tocar · " + Math.round(bien / total * 1000) / 10 + " % de lo que se lee en los ejercicios");
  if (process.argv[2] === "--faltan") console.log(Object.keys(veces).filter(function (f) { return !out[f] && !out[low(f)]; }).sort(function (a, b) { return veces[b] - veces[a]; }).slice(0, 200).join(" "));
});
