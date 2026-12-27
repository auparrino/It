/*
 * Todo lo que la app dice de la lengua, junto: qué da por bien dicho, qué da
 * por mal dicho y cómo lo explica, venga de donde venga (la lección, su
 * chequeo, un ejercicio, un duelo, «Entender la gramática», la ficha de una
 * preposición o de un verbo, los calcos, las cadenas, los casos, el banco…).
 *
 *   var D = require("./dichos.js")("de");       // una lista de:
 *   { src, id, w, k, t, es, mal, why }
 *     src  de dónde sale (leccion, chequeo, ejercicio, duelo…)
 *     id   para encontrarlo; w: su semana
 *     k    "bien"  t es una oración que la app da por buena (es: castellano)
 *          "mal"   t es una oración que da por mala (bien: la buena; why)
 *          "dice"  t es una explicación
 *
 * Lo usan el control de contradicciones (tools/lib/test_coherencia.js) y la
 * lupa para leerlas (tools/audit/reglas.js).
 */
"use strict";
var pack = require("./pack.js");

function strip(s) { return String(s == null ? "" : s).replace(/\*+/g, ""); }
function fill(stem, a) {
  var p = String(a == null ? "" : a).split(/\s*\|\s*/), i = 0;
  return String(stem || "").replace(/_{2,}/g, function () { var x = p[Math.min(i, p.length - 1)]; i++; return /^\(.*\)$/.test(x || "") ? "" : x; })
    .replace(/\s+/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim();
}
// the hint in parentheses is Spanish or the infinitive: it is not part of the sentence
function limpia(s) { return strip(s).replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim(); }

function dichos(code) {
  var x = pack(code), course = pack.data(code, "course.json"), out = [];
  var P = function (src, id, w, k, t, o) { if (t && /\S/.test(t)) out.push(Object.assign({ src: src, id: id, w: w || 0, k: k, t: String(t) }, o || {})); };
  var bien = function (src, id, w, t, es) { P(src, id, w, "bien", limpia(t), { es: es ? strip(es) : "" }); };
  var mal = function (src, id, w, t, ok, why, es) { if (limpia(t) !== limpia(ok)) P(src, id, w, "mal", limpia(t), { bien: limpia(ok), why: why || "", es: es ? strip(es) : "" }); };
  var dice = function (src, id, w, t) { P(src, id, w, "dice", t); };
  var elegir = function (src, id, w, stem, a, opts, why, es, prompt) {
    var hay = /_{2,}/.test(stem || "");
    bien(src, id, w, hay ? fill(stem, a) : a, es);
    (opts || []).forEach(function (o) { if (o !== a) mal(src, id, w, hay ? fill(stem, o) : o, hay ? fill(stem, a) : a, why, es || prompt); });
    if (why) dice(src, id, w, why);
  };

  /* la lección: lo que manda */
  (course.weeks || []).forEach(function (w) {
    (w.keys || []).forEach(function (t, i) { dice("clave de la semana", "s" + w.week + " clave " + (i + 1), w.week, t); });
    ((w.lesson || {}).blocks || []).forEach(function (b, i) {
      var id = "s" + w.week + " b" + i + " «" + strip(b.h) + "»";
      [b.r].concat(b.p || [], [b.warn, b.tip], b.more || []).forEach(function (t) { if (t) dice("leccion", id, w.week, t); });
      (b.ex || []).forEach(function (e) { bien("leccion", id, w.week, e[0], e[1]); });
      if (b.table) (b.table.rows || []).forEach(function (r) {
        P("leccion", id, w.week, "dice", r.map(function (c, k) { var h = (b.table.head || [])[k]; return (h ? strip(h) + ": " : "") + c; }).join(" · "), { tabla: 1 });
      });
      (b.q || []).concat(b.qq || []).forEach(function (q) { elegir("chequeo", id, w.week, q.stem, q.answer, q.options, q.why, "", q.prompt); dice("chequeo", id, w.week, q.prompt + (q.stem ? " " + q.stem : "") + " → " + q.answer + "  [" + q.options.join(" / ") + "]"); });
    });
    (w.vocab || []).forEach(function (v) { if (v[2]) bien("palabras", "s" + w.week + " " + v[0], w.week, v[2], v[3] || ""); if (v[4]) dice("palabras", "s" + w.week + " " + v[0], w.week, v[4]); });
  });

  /* los ejercicios del curso */
  var sem = {}; (course.weeks || []).forEach(function (w) { (w.items || []).forEach(function (id) { sem[id] = sem[id] || w.week; }); });
  (course.items || []).forEach(function (it) {
    var w = sem[it.id] || it.wk, es = it.type === "translate" && it.dir !== "it-es" ? it.stem : "";
    var acc = [it.answer].concat(it.accept || []).filter(function (a, i, l) { return a && l.indexOf(a) === i; });
    if (it.type === "scopri" || it.dir === "it-es") { if (it.note) dice("ejercicio", it.id, w, it.note); return; }
    // «¿Qué oración tiene un error?»: la respuesta es la mala, y las otras están bien
    if (it.type === "choice" && /tiene un error|tiene el error|está mal|encontrá el error/i.test([it.prompt, it.stem].join(" "))) {
      mal("ejercicio", it.id, w, it.answer, "(la que tiene el error)", it.note, "encontrá el error");
      (it.options || []).forEach(function (o) { if (acc.indexOf(o) < 0) bien("ejercicio", it.id, w, o); });
    } else if (it.type === "fixerr") {
      mal("ejercicio", it.id, w, it.stem, it.answer, it.note);
      acc.forEach(function (a) { if (/\s/.test(a)) bien("ejercicio", it.id, w, a); });
    } else if (/_{2,}/.test(it.stem || "")) {
      acc.forEach(function (a) { bien("ejercicio", it.id, w, fill(it.stem, a)); });
      (it.options || []).forEach(function (o) { if (acc.indexOf(o) < 0) mal("ejercicio", it.id, w, fill(it.stem, o), fill(it.stem, it.answer), it.note, (it.prompt || "") + " " + (String(it.stem).match(/\([^)]*\)/g) || []).join(" ")); });
    } else {
      acc.forEach(function (a) { bien("ejercicio", it.id, w, a, es); });
      if (it.type !== "listen") (it.options || []).forEach(function (o) { if (acc.indexOf(o) < 0) mal("ejercicio", it.id, w, o, it.answer, it.note, [it.prompt, it.stem].join(" ")); });
    }
    if (it.trap) mal("ejercicio", it.id, w, it.trap, it.answer, it.note);
    if (it.note) dice("ejercicio", it.id, w, it.note);
  });

  /* los duelos */
  ((x.DUELLI_DATA || {}).DUELLI || []).forEach(function (d) {
    dice("duelo", d.id, d.week, d.title + ": " + d.sub);
    d.items.forEach(function (i, k) { bien("duelo", d.id + ":" + k, d.week, fill(i.s, i.a)); mal("duelo", d.id + ":" + k, d.week, fill(i.s, i.b), fill(i.s, i.a), i.why); dice("duelo", d.id + ":" + k, d.week, i.why); });
  });
  /* «Entender la gramática» */
  var L = x.LAB_DATA || {};
  (L.CAPIRE || []).forEach(function (s) {
    dice("entender", s.id, s.week, s.h + " " + s.body);
    s.items.forEach(function (i, k) { bien("entender", s.id + ":" + k, i[2] || s.week, i[0]); dice("entender", s.id + ":" + k, i[2] || s.week, "*" + i[0] + "* → " + i[1] + "  [" + s.q + " " + s.opts.join(" / ") + "]"); if (i[3]) dice("entender", s.id + ":" + k, i[2] || s.week, i[3]); });
  });
  (L.FALSI || []).forEach(function (f) { dice("falsos amigos", f[0], L.FALSI_WEEK, "*" + f[0] + "*: " + f[1] + ", no «" + f[2] + "». " + (f[3] || "")); });
  (L.RULES || []).forEach(function (r) { dice("ponte", r.id, r.week, r.h + " " + r.body); });
  /* la misma frase, otro sentido: las dos están bien */
  (x.SENTIDO_DATA || []).forEach(function (s) { bien("sentido", s.id, s.week, s.a, s.ea); bien("sentido", s.id, s.week, s.b, s.eb); dice("sentido", s.id, s.week, s.why); });
  /* los calcos, el oído y las cadenas */
  (x.CALCOS_DATA || []).forEach(function (c) {
    var a = c.ok ? c.s : c.otras[c.a]; bien("calco", c.id, c.week, a, c.es);
    [c.s].concat(c.otras).forEach(function (o) { mal("calco", c.id, c.week, o, a, c.why, c.es); });
    dice("calco", c.id, c.week, c.why);
  });
  /* el Taller: cada oración armada y cada vuelta de una frase que crece */
  if (x.Taller) {
    x.Taller.LUGAR.forEach(function (y) { bien("taller", y.id, y.week, x.Taller.item(y).answer, y.es); dice("taller", y.id, y.week, y.why); });
    x.Taller.PIEZA.forEach(function (p) { x.Taller.pasa(p.id).forEach(function (it) { bien("taller", it.id, p.week, it.say, it.es); dice("taller", it.id, p.week, it.note); }); });
    x.Taller.CONTESTA.concat(x.Taller.CORTE, x.Taller.CARTEL, x.Taller.MAYUS).forEach(function (y) { dice("taller", y.id, y.week, y.why); });
    x.Taller.FUERZA.forEach(function (y) { dice("taller", y.id, y.week, y.why); });
    x.Taller.CRECE.forEach(function (c) { x.Taller.sube(c.id).forEach(function (it) { it.accept.forEach(function (a) { bien("taller", it.id, c.week, a, it.es); }); dice("taller", it.id, c.week, it.note); }); });
  }
  (x.OIDO_DATA || []).forEach(function (o) { bien("oido", o.id, o.week, o.a, o.ea); bien("oido", o.id, o.week, o.b, o.eb); dice("oido", o.id, o.week, o.why); });
  (x.CADENA_DATA || []).forEach(function (c) {
    var n = 0;
    (limpia(c.text).match(/[^.!?;]+[.!?;]*/g) || []).forEach(function (o) { bien("cadena", c.id, c.week, o); });
    (c.text.match(/\*[^*]+\*/g) || []).forEach(function (m) { dice("cadena", c.id + " lugar " + (n + 1), c.week, m + ": " + c.why[n++]); });
  });
  /* leer eligiendo */
  Object.keys(x.ELIGIENDO_DATA || {}).forEach(function (id) {
    var ep = x.Letture.byId(id) || {};
    x.ELIGIENDO_DATA[id].forEach(function (h, k) {
      [].concat(h[1]).forEach(function (m) { mal("leer eligiendo", id + ":" + k, ep.week, h[0].replace(/\*[^*]+\*/, m), h[0], h[2]); });
      dice("leer eligiendo", id + ":" + k, ep.week, "«" + h[0] + "» y no «" + [].concat(h[1]).join(", ") + "»: " + h[2]);
    });
  });
  /* las fichas de preposiciones y de verbos */
  ((x.PREP_DATA || {}).preps || []).forEach(function (p) {
    dice("preposicion", p.p, p.week, [p.p + " = " + p.es, p.idea, p.caso].filter(Boolean).join(" · "));
    (p.usos || []).forEach(function (u, k) {
      dice("preposicion", p.p + " uso " + (k + 1), u.week || p.week, u.t + " (" + (u.con || "") + "): " + (u.cuando || "") + (u.ojo ? " Ojo: " + u.ojo : ""));
      (u.ex || []).forEach(function (e) { bien("preposicion", p.p + " uso " + (k + 1), u.week || p.week, e[0], e[1]); });
    });
    (p.verbos || []).forEach(function (v) { bien("preposicion", p.p + " verbo " + v[0], p.week, v[2] || v[0], ""); dice("preposicion", p.p + " verbo " + v[0], p.week, "*" + v[0] + "* = " + v[1]); });
    (p.q || []).forEach(function (q, k) { if (q.s) elegir("preposicion", p.p + " pregunta " + (k + 1), q.week || p.week, q.s, q.a, q.o, q.why); });
    ["ojo", "nota", "duda"].forEach(function (f) { [].concat(p[f] || []).forEach(function (t) { dice("preposicion", p.p, p.week, typeof t === "string" ? t : JSON.stringify(t)); }); });
  });
  var V = x.VERBOS_DATA || {};
  (V.tiempos || []).forEach(function (t) { dice("tiempo", t.id, t.week, (t.n || t.id) + " (" + (t.es || "") + "): " + (t.para || "")); });
  (V.verbos || []).forEach(function (v) {
    dice("verbo", v.v, v.week, "*" + v.v + "* = " + v.es + ". " + (v.clave || ""));
    (v.ej || v.ex || []).forEach(function (e) { bien("verbo", v.v, v.week, e[0], e[1]); });
    (v.q || []).forEach(function (q, k) { elegir("verbo", v.v + " pregunta " + (k + 1), q.week || v.week, q.s, q.a, q.o, q.why); });
  });
  /* ¿qué notás?, la gramática de lo leído, los mapas, las variaciones de siempre */
  Object.keys(x.NOTAR_DATA || {}).forEach(function (w) { Object.keys(x.NOTAR_DATA[w]).forEach(function (h) {
    var n = x.NOTAR_DATA[w][h]; dice("¿qué notás?", "s" + w + " «" + h + "»", +w, n.q + " → " + n.answer + "  [" + n.options.join(" / ") + "]" + (n.no ? " " + n.no : ""));
    (n.ex || []).forEach(function (e) { bien("¿qué notás?", "s" + w + " «" + h + "»", +w, e[0], e[1]); });
  }); });
  Object.keys(x.GRAMLET_DATA || {}).forEach(function (id) { (x.GRAMLET_DATA[id] || []).forEach(function (g, k) { dice("gramatica de la lectura", id + ":" + k, g.w, g.q + " → " + g.o[g.a] + "  [" + g.o.join(" / ") + "] " + g.x); }); });
  ((x.MAPAS_DATA || {}).blocks || []).forEach(function (b) { dice("mapa", "«" + strip(b.h) + "»", (x.MAPAS_DATA || {}).week, b.r); (b.q || []).concat(b.qq || []).forEach(function (q) { elegir("mapa", "«" + strip(b.h) + "»", (x.MAPAS_DATA || {}).week, q.stem, q.answer, q.options, q.why); }); });
  Object.keys((x.PORQUE_DATA || {}).why || {}).forEach(function (k) { dice("categoria de error", k, 0, x.PORQUE_DATA.why[k]); });
  (x.EXPEDIENTE_DATA || []).forEach(function (c) { c.docs.forEach(function (d, k) { (limpia(d.text).match(/[^.!?;]+[.!?;]*/g) || []).forEach(function (o) { bien("caso", c.id + " papel " + (k + 1), c.week, o); }); dice("caso", c.id + " papel " + (k + 1), c.week, "«" + d.frag + "»: " + d.why); }); });
  ((x.FRASI_DATA || {}).SCENES || []).forEach(function (s) { (s.phrases || []).forEach(function (f, k) { bien("frase", s.id + ":" + k, s.week, f[0], f[1]); if (f[2]) dice("frase", s.id + ":" + k, s.week, f[2]); }); });
  var g3 = (x.TRES_LENGUAS_DATA || {}).CONTRASTS || {}, col = { it: 2, pt: 3 }[code];
  if (col) Object.keys(g3).forEach(function (t) { g3[t].forEach(function (c) { dice("tres lenguas", c[0], 0, c[1] + " (it " + c[2] + " · pt " + c[3] + " · es " + c[4] + "): " + c[5]); if (c[6]) bien("tres lenguas", c[0], 0, c[6][col - 2], c[6][2]); }); });

  /* el banco (italiano y portugués) */
  if (pack.LANGS.indexOf(code) >= 0) {
    var B = pack.data(code, "bank.json");
    (B.sentences || []).forEach(function (s, i) { (s.it || []).forEach(function (t) { bien("banco", "frase " + i, s.w, t, s.es); }); if (s.note) dice("banco", "frase " + i, s.w, s.note); });
    (B.errors || []).forEach(function (e, i) { bien("banco", "error " + i, e.w, e.right); mal("banco", "error " + i, e.w, e.wrong, e.right, e.why); dice("banco", "error " + i, e.w, e.why); });
  }
  return out;
}
dichos.strip = strip; dichos.limpia = limpia; dichos.fill = fill;
module.exports = dichos;
