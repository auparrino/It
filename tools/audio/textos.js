/*
 * Los textos que la app lee en voz alta en el curso de un idioma, para que
 * tools/audio/grabar.py los grabe con Piper (una frase suelta: sin lugar).
 *
 *   node tools/audio/textos.js de      → JSON: ["Ich heiße Anna.", …]
 *
 * Sigue lo que hace app.js:
 *   - después de responder (showFeedback, «spoken»): la frase con los huecos
 *     completos, la respuesta, o la consigna cuando la respuesta es
 *     castellano; nunca un texto en castellano (spanishText);
 *   - los ejemplos de la lección (b.ex, «¿Qué notás?», la columna «ejemplo»
 *     de las tablas: sayIndex), con «A → B» leído como «A, B»;
 *   - las palabras de la semana y su ejemplo (la frase del día, el repaso);
 *   - las fichas de preposiciones y de verbos, «La misma frase, otro sentido»
 *     el dictogloss y las frases de todos los días.
 * Si app.js cambia lo que lee, cambiar esto también: lo que no esté grabado
 * suena con la voz del teléfono, así que un desfase no rompe nada.
 */
"use strict";
var pack = require("../lib/pack.js");

var code = process.argv[2] || "de";
var ctx = pack(code, { upTo: "app.js" });
if (process.argv[3] === "--lecturas") {
  var eps = ctx.Puntate.eps(), out = [];
  ctx.Letture.EPISODI.concat(eps).forEach(function (e) {
    if (!e.text) return;
    // un lector por texto, y el mismo en todas las entregas de una historia: «a» o «b»
    var h = 0, id = String(e.id || e.title).replace(/^(w-\d+)$/, "$1a").replace(/^(pu-|ep)\d+$/, "$1");
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    ctx.Letture.paragraphs(e).forEach(function (p) { if (/\S/.test(p)) out.push([p, "ab"[h % 2]]); });
  });
  // los papeles de los casos, enteros, y las dos oraciones de cada par del oído
  ctx.Expediente.DATA.forEach(function (c) { c.docs.forEach(function (d) { out.push([d.text, "a"]); }); });
  ctx.Finos.OIDO.forEach(function (o) { out.push([o.a, "a"], [o.b, "a"]); });
  require("fs").writeFileSync(1, JSON.stringify(out));      // sync: exit() would cut a long output short
  process.exit(0);
}
var LG = ctx.LANG, SP = LG.spanish || {}, strip = ctx.Lezione.strip;
var course = pack.data(code, "course.json");
var glossario = null;
try { glossario = pack.data(code, "glossario.json"); } catch (e) { /* el alemán todavía no tiene */ }

// ---- spanishText / asksMeaning / filledStem: los de app.js
function wordSet(s) { var o = {}; String(s || "").split(" ").forEach(function (w) { if (w) o[w] = 1; }); return o; }
var ES = wordSet(SP.es), TG = wordSet(SP.target), BOTH = wordSet(SP.both), esGloss = null;
function spanishText(text) {
  text = String(text || "");
  if (SP.sure && SP.sure.test(text)) return true;
  if (SP.notEs && SP.notEs.test(text)) return false;
  if (!esGloss && glossario) {
    esGloss = {};
    Object.keys(glossario).forEach(function (k) {
      String(glossario[k][1] || "").toLowerCase().split(/[^a-zñáéíóúü]+/).forEach(function (w) { if (w) esGloss[w] = 1; });
    });
  }
  var es = 0, tg = 0;
  (text.toLowerCase().match(SP.word || /[a-zà-ÿ]+/g) || []).forEach(function (w) {
    if (BOTH[w]) return;
    var isTg = TG[w] || (glossario && glossario[w]), isEs = ES[w] || (esGloss && esGloss[w]);
    if (ES[w] || (isEs && !isTg)) es++;
    else if (isTg && !isEs) tg++;
    else if (!isTg && !isEs && SP.unknownEs && SP.unknownEs.test(w)) es++;
  });
  return es > tg;
}
function asksMeaning(it) {
  return /¿\s*qu[ée] (significa|es|son|expresa|quiere decir)\b/i.test(it.prompt || "") &&
    !(SP.askTarget && SP.askTarget.test(it.prompt || ""));
}
function filledStem(it) {
  var stem = String(it.stem || "");
  if (!/_{3,}/.test(stem)) return null;
  if (stem.indexOf("→") >= 0) stem = stem.slice(stem.lastIndexOf("→") + 1);
  var answers = String(it.answer || "").split(/\s*\|\s*/).map(function (a) {
    return /^\(.*\)$/.test(a.trim()) ? "" : a.trim();
  });
  var k = 0;
  var out = stem.replace(/\([^)]*\)/g, " ").replace(/_{3,}/g, function () {
    var a = answers[k++] || "";
    var gl = LG.glue ? LG.glue(a) : null;
    return gl === "next" ? a + "\u0000" : gl === "prev" ? "\u0001" + a : a;
  });
  return out.replace(/\u0000\s*/g, "").replace(/\s*\u0001/g, "").replace(/\s+([,.;:!?])/g, "$1").replace(/\s+/g, " ").trim();
}
var SAY_TYPES = { coppia: 1, conta: 1, scegli: 1, intonazione: 1, accento: 1, forma: 1 };
function spoken(it) {
  var s = it.dir === "it-es" || it.type === "scopri" ? it.stem : filledStem(it) || it.answer;
  if (SAY_TYPES[it.type] || it.dettato) s = it.say;
  if (it.lab === "falsi" || it.lab === "capire") s = it.stem;
  if (spanishText(s) || (s === it.answer && asksMeaning(it))) s = it.stem && !/_{3,}/.test(it.stem) && !spanishText(it.stem) ? it.stem : "";
  return s;
}

// sayOnly de app.js: en una lengua con otro alfabeto se dice solo lo escrito en él
function sayOnly(text) {
  if (!LG.ownLetters || !(LG.rules || {}).sound) return text;
  var own = new RegExp("[" + LG.ownLetters + "]");
  var t = String(text == null ? "" : text).replace(/\([^)]*\)/g, function (m) { return own.test(m) ? m : " "; })
    .replace(/«[^»]*»/g, function (m) { return own.test(m) ? m : " "; });
  if (!own.test(t)) return "";
  t = t.replace(/^[^\u0370-\u03ff\u1f00-\u1fff]*[a-zà-ÿ][^\u0370-\u03ff\u1f00-\u1fff]*(?=[\u0370-\u03ff\u1f00-\u1fff])/i, "")
       .replace(/([\u0370-\u03ff\u1f00-\u1fff][.,;:!·…]*)[^\u0370-\u03ff\u1f00-\u1fff]*[a-zà-ÿ][^\u0370-\u03ff\u1f00-\u1fff]*$/i, "$1");
  return t.replace(/\s+/g, " ").trim();
}

var out = [], seen = {};
function add(t) {
  t = sayOnly(String(t == null ? "" : t).replace(/_+/g, " ")).replace(/\s+/g, " ").trim();
  // «vasa», «ich (yo)»: pistas de pronunciación o glosas, no frases del idioma
  if (!t || seen[t] || !new RegExp("[" + (LG.letters || "A-Za-zÀ-ÿß") + "0-9]", "i").test(t) || /[«»()]/.test(t) || spanishText(t)) return;
  seen[t] = 1;
  out.push(t);
}

(course.items || []).forEach(function (it) {
  if (it.type === "listen" || it.type === "dictation") return;      // grabar.py ya los junta
  add(spoken(it));
});
((ctx.Duelli || {}).DUELLI || []).forEach(function (d) { d.items.forEach(function (x, k) { add(spoken(ctx.Duelli.item(d, k))); }); });
(course.weeks || []).forEach(function (w) {
  (w.vocab || []).forEach(function (v) { add(v[0]); add(v[2]); });
  var les = w.lesson || {};
  (les.blocks || []).forEach(function (b) {
    (b.ex || []).forEach(function (p) { add(strip(p[0]).replace(/\s*→\s*/g, ", ")); add(strip(p[0])); });
    var t = b.table, col = -1;
    if (t) {
      (t.head || []).forEach(function (h, k) { if (col < 0 && /ejemplo/i.test(strip(h))) col = k; });
      // «νερό «neró», agua»: with the reading aid, only what comes before the hint (app.js sayable)
      var cell = function (c) { c = strip(c); return (LG.rules || {}).sound && c.indexOf("«") > 0 ? c.slice(0, c.indexOf("«")).replace(/[\s,;:·]+$/, "") : c; };
      if (col >= 0) (t.rows || []).forEach(function (r) { if (r[col]) add(cell(r[col])); });
    }
  });
});
// (items() sortea cuáles van con hueco: se le pide muchas veces, para juntarlos todos)
// las fichas (preposiciones, verbos), la misma frase con otro sentido, la crase y el dictogloss
((ctx.Prep || {}).LISTA || []).forEach(function (d) {
  d.usos.forEach(function (u) { u.ex.forEach(function (e) { add(strip(e[0])); }); });
  for (var n = 0; n < 60; n++) ctx.Prep.items(d.p, 52).forEach(function (it) { add(spoken(it)); });
});
((ctx.Verbos || {}).DATA || { verbos: [] }).verbos.forEach(function (x) {
  x.ej.forEach(function (e) { add(strip(e[0])); });
  for (var n = 0; n < 60; n++) ctx.Verbos.items(x.v, 52).forEach(function (it) { add(spoken(it)); });
});
// los enredos y los contrastes: la oración con su respuesta, la que se lee y la forma suelta
((ctx.Enredos || {}).DATA || []).forEach(function (e) {
  e.items.forEach(function (x, k) { add(spoken(ctx.Enredos.reviewItem("enr:" + e.id + ":" + k))); });
  (e.leer || []).forEach(function (x) { add(x[1]); });
  if (!e.c) ctx.Enredos.formas(e).forEach(function (f) { add(f.f); });
});
((ctx.Sentido || {}).DATA || []).forEach(function (x) { add(strip(x.a)); add(strip(x.b)); });
// el Taller: la oración armada, la palabra y cada vuelta de la frase que crece
if (ctx.Taller) {
  ctx.Taller.LUGAR.concat(ctx.Taller.FUERZA).forEach(function (x) { add(ctx.Taller.item(x).say); });
  ctx.Taller.PIEZA.forEach(function (x) { ctx.Taller.pasa(x.id).forEach(function (it) { add(it.say); }); });
  ctx.Taller.CONTESTA.concat(ctx.Taller.CORTE, ctx.Taller.CARTEL, ctx.Taller.MAYUS).forEach(function (x) { add(ctx.Taller.item(x).say); if (x.t === "contesta") add(x.s); });
  ctx.Taller.CRECE.forEach(function (c) { ctx.Taller.sube(c.id).forEach(function (it) { add(it.say); }); });
}
// las frases de todos los días, escena por escena
if (ctx.Frasi && ctx.Frasi.SCENES) ctx.Frasi.SCENES.forEach(function (e) { ctx.Frasi.ofScene(e.id).forEach(function (p) { add(p.it); }); });
if (ctx.Suoni && ctx.Suoni.dgFor) for (var dgw = 1; dgw <= 52; dgw++) { var dgt = ctx.Suoni.dgFor(dgw); if (dgt) { add(dgt.text); if (ctx.Escucha) ctx.Escucha.oraciones(dgt.text).forEach(add); } }
process.stdout.write(JSON.stringify(out));
