/* Los puntos de la versión final (auditorias/PLAN-FINAL.md), medidos.
 *   node tools/audit/final.js [it|pt|de|el]
 * Un punto está hecho cuando acá da ✓: lo dice la app publicada en docs/, no
 * una nota.  Lo que solo puede ser una lectura (las alternativas) se anota con
 * node tools/audit/final.js <idioma> --leidas a.txt   (un id por renglón)
 * y vuelve a pendiente si el ejercicio cambia. */
"use strict";
var fs = require("fs"), path = require("path"), cp = require("child_process"), crypto = require("crypto"), P = require("../lib/pack.js"), mide = require("./claridad.js").mide;
var RAIZ = path.join(__dirname, "..", ".."), arg = process.argv.slice(2), solo = arg.filter(function (a) { return /^(it|pt|de|el)$/.test(a); });
var REG = function (l, q) { return path.join(RAIZ, "auditorias", "registro", (q || "alternativas") + "_" + l + ".txt"); };
function hash(i) { return crypto.createHash("sha1").update(i.answer + "|" + (i.accept || []).join("|")).digest("hex").slice(0, 8); }
function conAlt(d) { return d.items.filter(function (i) { return (i.accept || []).some(function (a) { return a !== i.answer; }); }); }
function leidas(l, q) { var o = {}; if (fs.existsSync(REG(l, q))) fs.readFileSync(REG(l, q), "utf8").split("\n").forEach(function (r) { var x = r.split(" "); if (x[1]) o[x[0]] = x[1]; }); return o; }
if (arg.indexOf("--leidas") >= 0) {
  var L0 = solo[0], d0 = P.data(L0, "course.json"), por = {}, o0 = leidas(L0);
  d0.items.forEach(function (i) { por[i.id] = i; });
  fs.readFileSync(arg[arg.indexOf("--leidas") + 1], "utf8").split(/\s+/).filter(Boolean).forEach(function (id) { if (por[id]) o0[id] = hash(por[id]); else console.log("no existe " + id); });
  fs.writeFileSync(REG(L0), Object.keys(o0).filter(function (k) { return por[k]; }).sort().map(function (k) { return k + " " + o0[k]; }).join("\n") + "\n");
}
// lo propio de cada idioma: el recorrido, la frase o el bloque que tiene que existir
function sha(s) { return crypto.createHash("sha1").update(s).digest("hex").slice(0, 8); }
function cargados(l, d) {
  var out = [];
  d.weeks.forEach(function (w) { w.lesson.blocks.forEach(function (b, i) { if (mide(b).p >= 6) out.push({ k: w.week + "." + i, h: sha(JSON.stringify([b.h, b.r, b.p, b.warn, b.tip])), b: b }); }); });
  return out;
}
if (arg.indexOf("--bloques") >= 0) {   // --bloques a.txt: los que se leyeron (semana.bloque)
  var L1 = solo[0], d1 = P.data(L1, "course.json"), o1 = leidas(L1, "bloques"), van = fs.readFileSync(arg[arg.indexOf("--bloques") + 1], "utf8").split(/\s+/);
  cargados(L1, d1).forEach(function (b) { if (van.indexOf(b.k) >= 0) o1[b.k] = b.h; });
  fs.writeFileSync(REG(L1, "bloques"), Object.keys(o1).sort().map(function (k) { return k + " " + o1[k]; }).join("\n") + "\n");
}
var PROPIO = {
  it: ["it-doppie", "it-uova", "it-mica", "it-stare", "it-ino"],
  pt: ["pt-sons", "pt-plural", "pt-pessoas", "pt-nonao", "pt-falsos"],
  de: ["de-genero", "de-plural", "de-dusie", "de-man", "de-verben"],
  el: ["el-ny", "el-os", "el-falsos"]
};
var C1 = { it: [/difettiv|urge|\bsuole\b/i, /en los diarios.*una sola vez/i], pt: [/\bsob\b/i, /\bbem-|\bmal-/i], de: [/\bzumal\b/i, /-frei/, /\bdroh(t|en)\b.*zu|\bpfleg(t|en)\b.*zu/i], el: [/-άρα/, /-τατος/, /χωρίς να/] };
/* frases: escenas con sus oraciones para traducir (el italiano las tiene además en un banco aparte);
 * las fichas de «Fuera de la app» no se muestran en ningún idioma: no cuentan;
 * las variaciones de una frase necesitan un conjugador: acá ese trabajo lo hace «la frase que crece». */
var PAR = { escenas: 20, frases: 300, ascolto: 24, breve: 24, mediacion: 20, calcos: 50, idee: 15, crece: 25, dictogloss: 40 };
function n(l, f, re) { var p = path.join(RAIZ, "docs/lang", l, f); return fs.existsSync(p) ? (fs.readFileSync(p, "utf8").match(re) || []).length : 0; }
var pend = 0;
(solo.length ? solo : ["it", "pt", "de", "el"]).forEach(function (l) {
  var x = P(l), d = P.data(l, "course.json"), T = x.Taller, W = d.weeks;
  function di(k, ok, t) { if (!ok) pend++; console.log("  " + (ok ? "✓" : "·") + " " + k + ". " + t); }
  console.log("## " + l);
  var le = leidas(l), alt = conAlt(d), falta = alt.filter(function (i) { return le[i.id] !== hash(i); });
  di(1, !falta.length, "alternativas leídas: " + (alt.length - falta.length) + " de " + alt.length + " ejercicios");
  var ids = {}; T.PIEZA.concat(T.CRECE).forEach(function (p) { ids[p.id] = 1; });
  var fp = PROPIO[l].filter(function (i) { return !ids[i]; });
  di(2, !fp.length, "lo propio: " + (PROPIO[l].length - fp.length) + " de " + PROPIO[l].length + (fp.length ? " (falta " + fp.join(", ") + ")" : ""));
  var vac = W.filter(function (w) { return [13, 26, 39, 52].indexOf(w.week) < 0 && !T.deSemana(w.week).length && !T.CRECE.some(function (c) { return c.week === w.week; }); }).map(function (w) { return w.week; });
  di(3, !vac.length, "Taller en todas las semanas" + (vac.length ? " (sin: " + vac.join(",") + ")" : ""));
  var pal = W.reduce(function (a, w) { return a + (w.vocab || []).length + (w.mas || []).length + (w.leer || []).length; }, 0);
  di(4, pal >= 2400, "palabras enseñadas: " + pal + " de 2400");
  var raz = Object.keys(x.RAZONES_DATA || {}).length;
  di(5, raz >= 100, "bloques con «¿Por qué?»: " + raz + " de 100");
  // claridad.js es una pista: el punto es que alguien los haya leído y reescrito los que lo pedían
  var cg = cargados(l, d), lb = leidas(l, "bloques"), fb = cg.filter(function (b) { return lb[b.k] !== b.h; });
  di(6, !fb.length, "bloques cargados leídos y arreglados: " + (cg.length - fb.length) + " de " + cg.length);
  var txt = W.map(function (w) { return w.lesson.blocks.map(function (b) { return JSON.stringify(b).replace(/\*/g, ""); }).join("\n"); }).join("\n");
  var fc = C1[l].filter(function (r) { return !r.test(txt); });
  di(7, !fc.length, "gramática C1 anotada: " + (C1[l].length - fc.length) + " de " + C1[l].length + (fc.length ? " (" + fc.join(" ") + ")" : ""));
  if (l === "de" || l === "el") {
    var F = x.Frasi || {}, tr = [], te = x.Tramo; W.forEach(function (w) { var t = te && te.week(w.week); if (t) tr.push(t); });
    var c = { escenas: (F.SCENES || []).length, frases: (F.ALL || F.LIST || []).length || (F.SCENES || []).reduce(function (a, e) { return a + F.ofScene(e.id).length; }, 0),
      ascolto: tr.filter(function (t) { return t.ascolto; }).length, breve: tr.filter(function (t) { return t.breve; }).length,
      mediacion: x.MEDIACION_DATA ? Object.keys(x.MEDIACION_DATA.radio).length + Object.keys(x.MEDIACION_DATA.letture).length : 0,
      calcos: (x.CALCOS_DATA || []).length, idee: n(l, "idee_data.js", /\bweek: ?\d+/g), crece: T.CRECE.length, dictogloss: n(l, "dictogloss_data.js", /\bweek: ?\d+/g) };
    var fa = Object.keys(PAR).filter(function (k) { return c[k] < PAR[k]; });
    di(8, !fa.length, "parejo con el italiano" + (fa.length ? ": falta " + fa.map(function (k) { return k + " " + c[k] + "/" + PAR[k]; }).join(", ") : ""));
  }
  var po = /(\d+) opciones malas, (\d+) con/.exec(cp.execFileSync("node", [path.join(RAIZ, "tools/audit/porque_opcion.js"), l, "0"], { encoding: "utf8" }));
  di("8b", po && po[1] === po[2], "opciones malas que dicen por qué no van: " + (po ? po[2] + " de " + po[1] : "sin medir"));
  var tx = JSON.parse(cp.execFileSync("node", [path.join(RAIZ, "tools/audio/textos.js"), l], { encoding: "utf8", maxBuffer: 1e8 })), A = path.join(RAIZ, "docs/lang", l, "audio", "piper"), hay = fs.existsSync(A) ? fs.readdirSync(A).length : 0;
  di(9, hay >= tx.length * 0.98, "voces: " + hay + " audios, " + tx.length + " textos");
});
console.log("\npuntos sin terminar: " + pend);
