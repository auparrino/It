/*
 * La Biblioteca en alemán y en griego: baja cada obra de www.gutenberg.org,
 * se queda con el cuerpo, la parte en unidades de lectura
 * (tools/lib/biblioteca_fuentes.js), actualiza la ortografía
 * (tools/de/ortografia.js, tools/el/ortografia.js), arma el glosario de la
 * biblioteca y calcula qué parte de cada texto conoce el alumno en cada
 * semana del curso.  La llama build_biblioteca.js:
 *
 *   node tools/lib/build_biblioteca.js de el
 *   node tools/lib/build_biblioteca.js de --show        las unidades
 *   node tools/lib/build_biblioteca.js el --report      deja en BIBLIO_SRC
 *        los cambios de ortografía y las palabras sin significado, por
 *        frecuencia: para revisar y para completar el glosario
 *
 * El italiano y el portugués tienen data/frequenza.json y glossario.json;
 * estos dos no.  Acá la cuenta sale del curso mismo: una palabra se conoce
 * desde la semana en que una lección o la lista de palabras la enseña (su
 * lema: Häuser → Haus, έφαγα → τρώω), y si el curso no la enseña no se
 * cuenta como conocida, salvo los nombres propios, los números, los
 * cognados que un hispanohablante lee solo y los compuestos alemanes de
 * dos palabras enseñadas.  (A diferencia del italiano, una palabra que se
 * repite en el texto no pasa a conocida: el número es lo que se sabe antes
 * de abrir el libro.)  Ver tools/lib/biblioteca_lexico.js.
 *
 * Escribe docs/lang/<código>/biblioteca/: <id>.json, index.json (como los
 * otros idiomas) y glosario.json ({forma: [lema, castellano, semana]}, el
 * formato de data/glossario.json, solo con las palabras de estos libros).
 */
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process");
var pack = require("./pack.js");
var FUENTES = require("./biblioteca_fuentes.js");
var Lexico = require("./biblioteca_lexico.js");

var SRC = process.env.BIBLIO_SRC || path.join(__dirname, "..", ".cache", "biblioteca");
var KIND = { cuentos: 0, "novela corta": 1, novela: 2, ensayo: 3 };

function source(n) {
  var out = path.join(SRC, "pg" + n + ".txt");
  if (!fs.existsSync(out) || fs.statSync(out).size < 1000) {
    fs.mkdirSync(SRC, { recursive: true });
    cp.execFileSync("curl", ["-sS", "-f", "-L", "-o", out, "https://www.gutenberg.org/cache/epub/" + n + "/pg" + n + ".txt"]);
  }
  return fs.readFileSync(out, "utf8").replace(/^\uFEFF/, "").replace(/\r/g, "");
}

/* The blocks of the body: { t (its lines joined), lines, gap (blank lines
   before it), indent (every line is indented) }. */
function blocks(n) {
  var L = source(n).split("\n"), a = 0, z = L.length;
  L.forEach(function (l, i) {
    if (/^\*\*\* ?START OF/.test(l)) a = i + 1;
    if (/^\*\*\* ?END OF|^End of (the )?Project Gutenberg/i.test(l) && i < z) z = i;
  });
  var out = [], cur = null, gap = 0;
  L.slice(a, z).forEach(function (l) {
    if (!l.trim()) { if (cur) { out.push(cur); cur = null; gap = 0; } gap++; return; }
    if (!cur) cur = { lines: [], gap: gap };
    cur.lines.push(l);
  });
  if (cur) out.push(cur);
  out.forEach(function (b) {
    // spaced-out letters (Η  κ ο ι ν ω ν ι ο λ ο γ ί α): the old italics
    b.t = b.lines.map(function (l) { return l.trim(); }).join("  ")
      .replace(/(^|\s)((?:[Ͱ-Ͽἀ-῿] ){2,}[Ͱ-Ͽἀ-῿])(?=\s|[.,;·:]|$)/g, function (m, a, x) { return a + x.replace(/ /g, ""); })
      .replace(/\s+/g, " ");
    b.indent = b.lines.every(function (l) { return /^\s{2,}/.test(l); });
  });
  return out;
}

var L = "A-Za-zÀ-ÖØ-öø-ÿͰ-Ͽἀ-῿";
var HAS = new RegExp("[" + L + "]");
function words(p) { return String(p).split(/\s+/).filter(function (t) { return HAS.test(t); }).length; }
function unitWords(ps) { return ps.reduce(function (a, p) { return a + (/^## /.test(p) ? 0 : words(p)); }, 0); }

function clean(p, b) {
  p = p.replace(/’/g, "'").replace(/[„“”]/g, '"').replace(/•/g, "·").replace(/―/g, "—");
  (b.fix || []).forEach(function (x) { p = p.split(x[0]).join(x[1]); });
  if (b.gospel) p = p.replace(/(^|\s)\d+\.\s*»?\s*(?=[«Α-ΩΆΈΉΊΌΎΏ])/g, "$1").replace(/_\s*([^_]*?)\s*_/g, "«$1»");
  p = p.replace(/\[(Fußnote|Sidenote|Illustration)[^\]]*\]/g, "").replace(/[[({]\d+[\])}]/g, "")
    .replace(/[_=~&]/g, "").replace(/\[([^\]]*)\]/g, "$1")
    .replace(/\s*(?:--)+\s*/g, function (m) { return " — "; }).replace(/\s*—\s*(?:—\s*)*/g, " — ")
    .replace(/^\s*[-—]\s*/, "— ")
    .replace(/\s*\.(?:\s?\.){2,}/g, "…").replace(/…\.+/g, "…").replace(/\.\.(?!\.)/g, "…").replace(/\.,,?/g, ".")
    .replace(/\s+([,.;:!?·…])/g, "$1").replace(/\s+/g, " ").trim();
  if (/[Ͱ-Ͽ]/.test(p)) p = p.replace(/«\s+/g, "«").replace(/\s+»/g, "»");
  // straight quotes: »…« as in the other German books, «…» in Greek
  if (p.indexOf('"') >= 0) {
    var open = false, q = /[Ͱ-Ͽ]/.test(p) ? ["«", "»"] : ["»", "«"];
    p = p.replace(/"/g, function (m, at) {
      var before = at === 0 || /[\s(—]/.test(p[at - 1]);
      open = before ? true : open ? false : true;
      return open ? q[0] : q[1];
    });
  }
  return p;
}
function isBreak(t) { return /^([*.]\s*){1,}$|^[-—_=]{3,}$/.test(t); }

/* The paragraphs of a block. */
function paras(bl, b) {
  if (b.hyphen) {
    // printed lines: «προ-» + «φήτη»; the » that opens each line of a quotation
    var s = "";
    bl.lines.forEach(function (l) {
      l = l.trim().replace(/\s+\[\d+\]$/, "");
      if (s) l = l.replace(/^»\s*/, "");
      s = /[^\s]-$/.test(s) ? s.slice(0, -1) + l : s ? s + " " + l : l;
    });
    return [clean(s, b)];
  }
  if (b.verse && bl.indent) return bl.lines.map(function (l) { return clean(l.trim(), b); });
  return [clean(bl.t, b)];
}

/* A long unit, cut near «cut» words, at a break if there is one close. */
function cutUnit(u, b) {
  var total = unitWords(u.p);
  if (!b.max || total <= b.max) return [u];
  var n = Math.max(2, Math.round(total / b.cut)), size = total / n, out = [], cur = [], w = 0;
  u.p.forEach(function (p, i) {
    cur.push(p); w += unitWords([p]);
    var left = n - out.length - 1;
    if (left > 0 && (w >= size || (w >= size * 0.8 && p === "⁂")) && i < u.p.length - 1) {
      if (cur[cur.length - 1] === "⁂") cur.pop();
      out.push(cur); cur = []; w = 0;
    }
  });
  if (cur.length) out.push(cur);
  return out.map(function (p, i) { return { t: u.t + " (" + (i + 1) + "/" + out.length + ")", p: p }; });
}

function unitsOf(b) {
  var src = b.src.map(blocks), heads = {}, key = function (s, h) { return s + "|" + h; };
  var spec = b.units.map(function (u) {
    var s = u[2] || 0, hs = Array.isArray(u[1]) ? u[1] : [[u[1], ""]];
    return { t: u[0], s: s, heads: hs.map(function (h) { return Array.isArray(h) ? h : [h, h.replace(/[.,]$/, "")]; }) };
  });
  spec.forEach(function (u) { u.heads.forEach(function (h) { heads[key(u.s, h[0].replace(/#\d+$/, ""))] = 1; }); });
  (b.heads || []).forEach(function (h) { src.forEach(function (x, s) { heads[key(s, h)] = 1; }); });
  var isHead = function (s, i) {
    var x = src[s][i];
    if (heads[key(s, x.t)]) return true;
    if (!b.auto || x.lines.length > 1 || x.t.length > 90) return false;
    if (b.auto === "ilus") return !!src[s][i - 1] && /^\[Illustration:?\]$/.test(src[s][i - 1].t);
    return x.gap >= 3;
  };
  var out = [];
  spec.forEach(function (u) {
    var p = [];
    u.heads.forEach(function (h) {
      var m = /#(\d+)$/.exec(h[0]), name = h[0].replace(/#\d+$/, ""), nth = m ? +m[1] : 0, S = src[u.s], at = -1, k = 0;
      for (var i = 0; i < S.length; i++) {
        if (S[i].t !== name) continue;
        k++;
        // without #n: the first one followed by text (not the table of contents)
        if (nth ? k === nth : S[i + 1] && !isHead(u.s, i + 1)) { at = i; break; }
      }
      if (at < 0) throw new Error(b.id + ": no encuentro «" + h[0] + "»");
      if (h[1]) p.push("## " + clean(h[1], b));
      for (i = at + 1; i < S.length; i++) {
        var x = S[i];
        if (b.end.test(x.t) || isHead(u.s, i)) break;
        if ((b.drop || []).some(function (re) { return re.test(x.t); })) continue;
        if (/^\[Illustration/.test(x.t) || (b.indentDrop && /^\s{5}/.test(x.lines[0]) && !/^\s*\d\. »/.test(x.lines[0]))) continue;
        if (isBreak(x.t)) { if (p.length && p[p.length - 1] !== "⁂") p.push("⁂"); continue; }
        if (b.sub && b.sub.test(x.t)) { p.push("## " + clean(x.t, b)); continue; }
        paras(x, b).forEach(function (q) { if (q) p.push(q); });
      }
    });
    while (p[p.length - 1] === "⁂") p.pop();
    cutUnit({ t: u.t, p: p }, b).forEach(function (x) { out.push(x); });
  });
  return out;
}

/* ------------------------------------------------------------ el armado */

function build(code, opts) {
  var ctx = pack(code), B = ctx.Biblioteca;
  var Orto = require(path.join(pack.ROOT, "tools", code, "ortografia.js"));
  var lex = Lexico.load(code, SRC);
  var modern = Orto.modernizer(lex);
  var outDir = path.join(pack.langDir(code), "biblioteca");
  fs.mkdirSync(outDir, { recursive: true });
  var books = FUENTES[code].map(function (b) {
    var us = unitsOf(b);
    us.forEach(function (u) {
      u.p = u.p.map(function (p) { return modern.text(p, b); });
      if (b.ss) u.t = modern.text(u.t, b);
    });
    return { b: b, us: us };
  });
  var teach = Lexico.model(code, lex, pack.data(code, "course.json"), ctx, books);
  var entries = [], gloss = {};
  books.forEach(function (x) {
    var b = x.b, us = x.us, names = teach.names(b, us), hBook = null, wk = {};
    var chapters = us.map(function (u) {
      var h = [];
      for (var i = 0; i <= B.WEEKS; i++) h.push(0);
      u.p.forEach(function (p) {
        if (B.isHeading(p) || p === "⁂") return;
        teach.tokens(p).forEach(function (t) {
          var r = teach.word(t, names), w = r.week;
          if (r.gloss && (!gloss[r.key] || !gloss[r.key][2])) gloss[r.key] = r.gloss;
          else if (r.name && !gloss[r.key]) gloss[r.key] = r.name;
          if (w > 1 && !(wk[t.low] < w)) wk[t.low] = w > B.WEEKS ? 99 : w;
          h[w > B.WEEKS ? B.WEEKS : w - 1]++;
        });
      });
      hBook = hBook ? B.addHist(hBook, h) : h;
      return { t: u.t, w: unitWords(u.p), cov: B.coverageOf(h) };
    });
    var cov = B.coverageOf(hBook), total = chapters.reduce(function (a, c) { return a + c.w; }, 0);
    var e = {
      id: b.id, title: b.title, author: b.author, year: b.year, died: b.died, kind: b.kind,
      level: "", week: null, words: total, file: b.id + ".json",
      credit: "Texto de Project Gutenberg (eBook n.º " + b.src.join(" y ") + "), de dominio público: " +
        (b.credit || (b.diedNote || b.author + " murió en " + b.died) + ".") + " " + Orto.CREDIT,
      cov: cov, chapters: chapters
    };
    e.level = teach.level(cov, B); var w95 = B.weekFor(cov, B.TARGET); if (w95 <= B.WEEKS) e.week = w95;
    if (b.note) e.note = b.note;
    if (b.noteLong) e.noteLong = b.noteLong;
    entries.push(e);
    fs.writeFileSync(path.join(outDir, b.id + ".json"), JSON.stringify({ id: b.id, title: b.title, author: b.author, year: b.year,
      chapters: us.map(function (u) { return { t: u.t, p: u.p }; }), wk: wk }));
    console.log(code, b.id, us.length + " unidades", total + " palabras", [1, 13, 26, 39, 52].map(function (w) { return "s" + w + " " + B.covAt(e, w); }).join("  "));
    if (opts.show) chapters.forEach(function (c, i) { console.log("   ", i + 1, c.t, c.w, B.covAt(c, 26) + " / " + B.covAt(c, 52)); });
  });
  entries.sort(function (a, b) { return (KIND[a.kind] - KIND[b.kind]) || (b.cov[38] - a.cov[38]); });
  fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify({ lang: code, weeks: B.WEEKS, target: B.TARGET, source: "Project Gutenberg", books: entries }));
  var sorted = {};
  Object.keys(gloss).sort().forEach(function (k) { sorted[k] = gloss[k]; });
  fs.writeFileSync(path.join(outDir, "glosario.json"), JSON.stringify(sorted));
  var size = fs.readdirSync(outDir).reduce(function (a, f) { return a + fs.statSync(path.join(outDir, f)).size; }, 0);
  console.log(code, "biblioteca:", entries.length, "obras,", entries.reduce(function (a, e) { return a + e.words; }, 0), "palabras,",
    Object.keys(sorted).length, "formas con significado,", (size / 1048576).toFixed(1) + " MB");
  if (opts.report) {
    fs.writeFileSync(path.join(SRC, "ortografia_" + code + ".txt"), modern.changed().join("\n") + "\n");
    fs.writeFileSync(path.join(SRC, "faltan_" + code + ".txt"), teach.missing().join("\n") + "\n");
    console.log("informes en", SRC);
  }
}

module.exports = { build: build, unitsOf: unitsOf, blocks: blocks, unitWords: unitWords };
