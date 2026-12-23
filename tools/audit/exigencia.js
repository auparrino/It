/*
 * ¿Cuánto exige cada ejercicio de elegir?  Arma, como la app, las sesiones de
 * cada semana y mira las opciones que ve el alumno.
 *
 *   node tools/audit/exigencia.js it            resumen por tipo de sesión
 *   node tools/audit/exigencia.js it --ver round 12    los ítems de una sesión
 *   node tools/audit/exigencia.js it --json
 *
 * Un ejercicio de elegir es flojo si se contesta sin saber la regla:
 *   inventada   todas las opciones malas tienen una palabra que no existe en el
 *               idioma («bota»): se descarta de vista, sin pensar;
 *   moneda      solo dos opciones;
 *   regalada    la respuesta ya está en la consigna o en la frase.
 */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("../lib/pack.js");
var ROOT = pack.ROOT, seed = 12345;
var M = Object.create(Math);
M.random = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

var WORD = /[a-zà-öø-ÿœα-ωάέήίόύώϊϋΐΰ]+/g;
function words(s) { return (String(s).toLowerCase().replace(/ς/g, "ς").match(WORD) || []); }

/* The words that exist: everything written in the language in the course, the
   readings, the radio and the books; never a wrong option. */
function lexicon(code, ctx, course) {
  var L = {}, add = function (s) { words(s).forEach(function (w) { L[w] = (L[w] || 0) + 1; }); };
  course.items.forEach(function (it) { if (it.type !== "fixerr") { add(it.answer); if (it.type !== "choice") add(it.stem); } });
  course.weeks.forEach(function (w) { (w.vocab || []).forEach(function (v) { add(v[0]); add(v[2] || ""); }); });
  (ctx.Letture ? ctx.Letture.EPISODI : []).forEach(function (e) { add(typeof e.text === "string" ? e.text : ""); });
  (ctx.Frasi ? ctx.Frasi.ALL : []).forEach(function (f) { add(f.it); });
  var bd = path.join(pack.DOCS, "lang", code, "biblioteca");
  fs.readdirSync(bd).forEach(function (f) { if (f !== "glosario.json" && f !== "index.json") add(fs.readFileSync(path.join(bd, f), "utf8")); });
  var C = ctx.Conjugator || ctx.Conj;
  if (C && C.VERBS) Object.keys(C.VERBS).forEach(function (v) {
    (C.ALL_TENSES || C.SIMPLE_TENSES || []).forEach(function (t) { try { C.conjugate(v, t).forEach(function (x) { add(x || ""); }); } catch (e) { /* */ } });
  });
  return L;
}

function sessions(code) {
  var ctx = pack(code, { extra: { Math: M } }), course = pack.data(code, "course.json");
  var opt = function (n) { return fs.existsSync(pack.dataPath(code, n)) ? pack.data(code, n) : null; };
  var D = ctx.Drills, bank = opt("bank.json"), gl = opt("glossario.json");
  if (bank && ctx.Banca) ctx.Banca.load(bank);
  var L = lexicon(code, ctx, course), map = D.itemsById(course), out = [];
  var isWord = function (w) { return !!L[String(w).toLowerCase()]; };
  if (ctx.Referencia) ctx.Referencia.setData({ course: course, bank: bank, gloss: gl || {} });
  var put = function (kind, week, items) { (items || []).forEach(function (it) { if (it) out.push({ kind: kind, week: week, it: it }); }); };
  course.weeks.forEach(function (w) {
    var st = ctx.Engine.blankSave(); st.unlocked = w.week;
    var tryPut = function (kind, f) { try { put(kind, w.week, f()); } catch (e) { out.err = out.err || {}; out.err[kind] = (out.err[kind] || 0) + 1; out.errMsg = e.message; } };
    if (!w.boss) for (var i = 0; i < 2; i++) tryPut("round", function () { return D.buildRound(course, w, { map: map, state: st, push: true }); });
    else tryPut("boss", function () { return D.buildBoss(course, w, st, { map: map }); });
    if (!w.boss) tryPut("domina", function () { return D.buildDomina(course, w, st, { map: map, size: 20 }); });
    tryPut("lección", function () { return w.lesson ? ctx.Lezione.steps(w.lesson, M.random, w.week, isWord).filter(function (s) { return s.kind === "quiz"; }).map(function (s) { return Object.assign({ type: "choice" }, s.q); }) : []; });
    tryPut("palabras", function () { return D.vocabSession(course, w, st, 14); });
    tryPut("repaso", function () { return D.buildPausa(course, st, w, { map: map }); });
    if (ctx.Banca && bank && w.week > 3) {
      tryPut("banco:flojo", function () { return ctx.Banca.weakSession(st, 12); });
      tryPut("banco:formas", function () { return ctx.Banca.formsSession(st, 12); });
    }
    if (ctx.Sentido) tryPut("sentido", function () { return ctx.Sentido.sesion(w.week, {}); });
    if (ctx.Verbos && ctx.Verbos.semana) tryPut("verbos", function () { return ctx.Verbos.semana(w.week, {}); });
    if (ctx.Prep) tryPut("fusión", function () { return ctx.Prep.fusion(w.week); });
    if (ctx.Referencia && ctx.Referencia.concordance) tryPut("ficha de palabra", function () {
      return [].concat.apply([], (w.vocab || []).slice(0, 6).map(function (v) {
        var q = ctx.Referencia.concordance(String(v[0]).replace(/^(il|lo|la|l'|i|gli|le|o|a|os|as|der|die|das|ο|η|το) ?/, ""), { week: w.week });
        return ctx.Referencia.exercises(q, w.week, M.random).map(function (e) { return { type: "choice", prompt: "[" + v[0] + "] «" + (e.es || "") + "»", stem: e.stem, answer: e.answer, options: e.options }; });
      }));
    });
  });
  (ctx.Letture ? ctx.Letture.EPISODI : []).forEach(function (e) { try { put("lectura", e.week || 1, ctx.Letture.session(e)); } catch (x) { /* */ } });
  if (ctx.Duelli) (ctx.Duelli.LIST || ctx.Duelli.ALL || (ctx.DUELLI_DATA || {}).duels || []).forEach(function (d) { try { put("duelo", d.week || d.w || 1, ctx.Duelli.session(d.id, {})); } catch (x) { /* */ } });
  return { rows: out, L: L, err: out.err, errMsg: out.errMsg };
}

function judge(it, L) {
  if (!it.options || it.options.length < 2) return null;
  var a = words(it.answer), inA = {};
  a.forEach(function (w) { inA[w] = 1; });
  var bad = it.options.filter(function (o) { return o !== it.answer && (it.accept || []).indexOf(o) < 0; });
  var es = /signific|qué quiere decir|en español|castellano|traduc/i.test(it.prompt || "") || it.type === "word";
  var fake = bad.filter(function (o) { return words(o).some(function (w) { return !inA[w] && !L[w]; }); });
  var shown = String(it.stem || "").toLowerCase().replace(/_+/g, " ");
  return { n: it.options.length, fake: fake.length, bad: bad.length,
           inventada: !es && bad.length > 0 && fake.length === bad.length,
           moneda: it.options.length === 2,
           regalada: String(it.answer).length > 3 && (" " + shown + " ").indexOf(" " + String(it.answer).toLowerCase() + " ") >= 0 && !/lectura|lesson/.test(it.src || "") };
}

module.exports = { sessions: sessions, judge: judge, lexicon: lexicon, words: words };

if (require.main === module) {
  var args = process.argv.slice(2), code = args[0] || "it", v = args.indexOf("--ver");
  var S = sessions(code);
  if (v >= 0) {
    S.rows.filter(function (r) { return r.kind === args[v + 1] && (!args[v + 2] || r.week === +args[v + 2]); }).forEach(function (r) {
      var j = judge(r.it, S.L), t = [];
      if (j) ["inventada", "moneda", "regalada"].forEach(function (k) { if (j[k]) t.push(k); });
      console.log("s" + r.week + " " + r.it.type + (r.it.recog ? "*" : "") + (t.length ? " [" + t.join(",") + "]" : "") + " · " + (r.it.prompt || "") + " · " + (r.it.stem || "") + " → " + r.it.answer +
        (r.it.options ? "  {" + r.it.options.join(" | ") + "}" : ""));
    });
  } else {
    var T = {};
    S.rows.forEach(function (r) {
      var t = T[r.kind] = T[r.kind] || { ítems: 0, elegir: 0, escribir: 0, inventada: 0, moneda: 0, regalada: 0 };
      t["ítems"]++;
      var j = judge(r.it, S.L);
      if (!j) { if (!/^(word|intro|card|guess|flash)$/.test(r.it.type)) t.escribir++; return; }
      t.elegir++; ["inventada", "moneda", "regalada"].forEach(function (k) { if (j[k]) t[k]++; });
    });
    console.log("— " + code + (S.err ? " (sin armar: " + JSON.stringify(S.err) + " " + S.errMsg + ")" : ""));
    console.table(T);
  }
}
