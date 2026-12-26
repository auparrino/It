/* Los enredos (docs/js/enredos.js, docs/lang/<código>/enredos_data.js): los verbos
 * que se pisan.
 *   node tools/lib/check_enredos.js [it|pt|de|el]
 * Cada forma pedida existe y es del verbo que dice; ningún tiempo antes de su
 * semana; cada pregunta tiene dos rivales de verdad, y ninguno es también la
 * respuesta; la oración no trae la forma; cada verbo tiene varias oraciones; las
 * claves nombran formas que existen; la ronda se arma en cualquier semana, sin
 * repetir la respuesta, y lo que se confunde vuelve primero. */
"use strict";
var pack = require("./pack.js"), solo = process.argv[2], n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; if (mal <= 40) console.log("  ✗ " + m); } }
function rnd(s) { return function () { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
/* Los contrastes (docs/js/contrastes.js): cada pregunta con dos rivales de otro grupo, el
   castellano que dice la verdad sobre su preposición, nada antes de su semana; y que en
   cualquier ejercicio del curso el error se reconozca. */
function contraste(l, x, e, id) {
  var X = x.Contrastes, E = x.Enredos, low = function (s) { return String(s).toLowerCase(); }, por = {}, usados = {};
  ok(e.t && e.sub && e.por && (e.tipo === "con" ? e.lengua : e.pide), id + "título, bajada y por qué");
  e.g.forEach(function (g) { ok(x.Vinetas.verbo(g.vin), id + "«" + g.n + "» no tiene su dibujo «" + g.vin + "»"); ok(e.tipo === "con" || g.aca && g.op, id + "«" + g.n + "»: falta cómo se pregunta"); });
  (e.claves || []).forEach(function (k, i) { ok(k[0] >= e.week && k[1].length < 260 && (!i || k[0] >= e.claves[i - 1][0]), id + "la clave de la semana " + k[0] + ": " + k[1].length + " letras"); });
  if (e.tipo === "con") e.verbos.forEach(function (r) {
    var g = e.g[r[2]], m = /\*\*([^*]+)\*\*/.exec(r[1]), q = id + r[0];
    ok(g && !usados[r[0]], q + ": repetido o sin grupo"); usados[r[0]] = 0;
    ok(r[3] === "con" ? !m && g.p : r[3] === "sin" ? m && !g.p : m && (g.p || g.marca), q + ": «" + r[1] + "» no va en «" + r[3] + "»");
    if (r[3] === "igual" && m) ok(g.cast && g.cast.split("|").indexOf(m[1].split(" ")[0]) >= 0, q + ": dice que es igual, y no lo es");
    if (r[3] === "otra" && m) ok(!g.cast || g.cast.split("|").indexOf(m[1]) < 0, q + ": dice que es otra, y es la misma");
    ok(r[4] >= e.week, q + ": semana " + r[4]);
    // dos verbos para el mismo castellano (sposare / sposarsi con): cada renglón dice en qué se distingue
    if (e.verbos.some(function (o) { return o !== r && o[1] === r[1]; })) ok((e.pareja || {})[r[0]], q + ": hay otro verbo para «" + r[1] + "» y no dice en qué se distingue");
  }); else {
    e.tabla.forEach(function (t) { ok(t.length === e.g.length + 1, id + "tabla: " + t[0]); });
    e.leer.forEach(function (y) { ok(y[0] >= (e.g[y[2]].week || 1) && y[0] >= e.week && y[3], id + "«" + y[1] + "» se lee antes de tiempo"); });
  }
  e.items.forEach(function (i, k) {
    var q = id + "«" + i[1].replace("___", i[2]) + "»", g = X.de(e, i), r = X.rivales(e, i, 52);
    ok((i[1].match(/___/g) || []).length === 1 && i[3] && g != null, q + ": un hueco, su castellano y su grupo"); if (g == null) return;
    ok(i[0] >= e.week && i[0] >= (e.g[g].week || 1) && (k === 0 || i[0] >= e.items[k - 1][0]), q + ": van por semana");
    ok(r.length >= 2 && r.every(function (o) { return low(o) !== low(i[2]) && (i[7] || []).map(low).indexOf(low(o)) < 0; }) && new Set(r).size === r.length, q + ": rivales " + r.join(", "));
    ok(i[0] > e.week || X.rivales(e, i, i[0]).length >= 2, q + ": en su semana no tiene rivales");
    if (e.tipo === "con") { usados[i[4]]++; ok(X.fila(e, i[4])[4] <= i[0], q + ": el verbo es de la semana " + X.fila(e, i[4])[4]); ok(X.grupo(e, i[2]) === g || !e.g[g].p, q + ": la respuesta no empieza con «" + e.g[g].n + "»"); (i[5] || []).forEach(function (y) { ok(X.grupo(e, y[0]) === y[1] || !e.g[y[1]].p, q + ": «" + y[0] + "» no es «" + e.g[y[1]].n + "»"); }); }
    else { por[g] = (por[g] || 0) + 1; ok(i[6], q + ": sin porqué"); }
    ok(X.porque(e, i).length < 330, q + ": el porqué es largo");
    ok(new RegExp("(^|[^\\p{L}])" + i[2].replace(/[?.]/g, "") + "([^\\p{L}]|$)", "iu").test(i[1].replace("___", " ")) === false || i[2].length < 4, q + ": la oración ya trae la respuesta");
    // the pictures and the hint of each rival
    r.forEach(function (o) { var it = E.reviewItem("enr:" + e.id + ":" + k); x.Enredos.init({ state: function () { return { unlocked: 52 }; }, tts: function () { return l; }, esc: String, mk: String }); ok(E.pista(it, o) && (/si/.test(E.pares(it, o))), q + ": «" + o + "» no tiene pista o dibujo"); });
  });
  // a word to write was seen by that week, in the lessons, the words or the exercises
  var visto = {}, W = /[\p{L}]+/gu, ve0 = function (t, k) { (low(t || "").match(W) || []).forEach(function (w) { if (!visto[w] || visto[w] > k) visto[w] = k; }); };
  x.Juez.curso.weeks.forEach(function (w) { (w.vocab || []).forEach(function (v) { ve0(v[0], w.week); ve0(v[2], w.week); }); ((w.lesson || {}).blocks || []).forEach(function (b) { ve0(JSON.stringify([b.h, b.r, b.p, b.ex, b.table, b.warn, b.tip, b.more]), w.week); }); });
  x.Juez.curso.items.forEach(function (i) { var k = i.wk || i.week || 1; ve0(i.answer, k); if (i.dir !== "it-es") (i.accept || []).forEach(function (a) { ve0(a, k); }); else ve0(i.stem, k); });
  (e.claves || []).forEach(function (k) { ve0(k[1], k[0]); }); (e.tabla || []).forEach(function (t) { ve0(t.join(" "), e.week); });
  e.items.forEach(function (i) { (low(i[2]).match(W) || []).forEach(function (w) { ok(visto[w] <= i[0] || low(i[3]).indexOf(w) >= 0, id + "«" + i[1].replace("___", i[2]) + "»: pide «" + w + "», que " + (visto[w] ? "se ve en la semana " + visto[w] : "no se vio")); }); });
  Object.keys(usados).forEach(function (v) { ok(usados[v] >= 1, id + "«" + v + "» no tiene oración"); });
  if (e.tipo === "modo") e.g.forEach(function (g, k) { ok((por[k] || 0) >= 3, id + "«" + g.n + "»: " + (por[k] || 0) + " oraciones"); });
  for (var w = e.week; w <= 52; w += 3) {
    var s = E.sesion(e.id, { unlocked: w, cards: {} }, rnd(w + 7));
    ok(s.length === 12, id + "semana " + w + ": " + s.length + " preguntas");
    s.forEach(function (it) {
      ok(it.answer && (!it.options || it.options.length >= 3 && it.options.indexOf(it.answer) >= 0 && new Set(it.options).size === it.options.length), id + "semana " + w + ": opciones de «" + it.stem + "»: " + (it.options || []).join(" / "));
      if (/:q:/.test(it.id)) { if (e.tipo === "con") ok(e.verbos[+it.id.split(":")[3].slice(1)][4] <= w, id + "semana " + w + ": " + it.stem); return; }
      ok(e.items[+it.id.split(":")[2]][0] <= w && E.reviewItem(it.id).answer === it.answer, id + "semana " + w + ": «" + it.stem + "»");
    });
  }
  var st = { unlocked: 52, cards: {}, enredos: {} }, k0 = e.items.length - 1, i0 = e.items[k0], r0 = X.rivales(e, i0, 52)[0], it0 = E.reviewItem("enr:" + e.id + ":" + k0);
  E.nota(st, it0, r0, i0[2]); E.nota(st, it0, r0, i0[2]);
  ok((E.aviso(st, 52) || {}).id === e.id, id + "dos veces «" + r0 + "» por «" + i0[2] + "» y no lo ofrece");
  E.hecha(st, e.id, 90); ok(!E.aviso(st, 52), id + "recién hecho y lo ofrece otra vez");
  // in a whole sentence of any other exercise
  var ve = 0, van = 0;
  e.items.forEach(function (i) { var rv = X.rivales(e, i, 52).filter(function (o) { var t = e.g[X.grupo(e, o, i)]; return e.tipo === "con" || t && !(t.tiempo && e.g[X.de(e, i)].tiempo); })[0]; if (!rv) return; var a = i[1].replace(/\s*\([^)]*\)\s*$/, ""), y = X.entre(a.replace("___", rv), a.replace("___", i[2]), 52); van++; if (y && y.e === e && y.hint && y.exp) ve++; else if (process.argv.indexOf("--ver") > 0) console.log("    no lo ve: " + a.replace("___", rv)); });
  ok(ve >= van * 0.85, id + "en otros ejercicios reconoce " + ve + " de " + van);
}
pack.ALL.forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), E = x.Enredos, co = pack.data(l, "course.json"), low = function (s) { return String(s).toLowerCase(); }, ids = {};
  x.Drills.itemsById(co); x.Juez.curso = co;
  ok(E.DATA.length >= 2, l + ": hay menos de dos enredos");
  E.DATA.forEach(function (e) {
    var id = l + " " + e.id + ": ", F = E.formas(e), por = {};
    ok(!ids[e.id] && /^[a-z]+$/.test(e.id), id + "id repetido o mal puesto"); ids[e.id] = 1;
    (e.claves || []).forEach(function (k) { ok(!k[2] || x.Vinetas.letra(k[2]), id + "la letra dibujada «" + k[2] + "» no existe"); });
    if (e.c) { contraste(l, x, e, id); return; }
    e.es.forEach(function (v) { ok(x.Enredos.DICHO[v], id + "«" + v + "» no tiene su frase (DICHO, enredos.js)"); });
    ok(e.v.length === e.es.length && e.v.length >= 2 && e.v.length <= 4 && e.por, id + "los verbos, su castellano y por qué se enredan");
    e.items.forEach(function (i, k) {
      var c = E.cual(e, i), q = id + "«" + i[1].replace("___", i[2]) + "»";
      ok((i[1].match(/___/g) || []).length === 1 && i[3], q + ": un hueco y su castellano");
      ok(i[0] >= e.week && (k === 0 || i[0] >= e.items[k - 1][0]), q + ": van por semana");
      if (!c) { ok(false, q + ": «" + i[2] + "» no es una forma de estos verbos"); return; }
      por[c.v] = (por[c.v] || 0) + 1;
      ok(E.semanaT(c.t) <= i[0], q + ": usa " + c.t + ", de la semana " + E.semanaT(c.t));
      var r = E.rivales(e, i, 52);
      ok(r.length >= 1 && r.every(function (o) { return low(o) !== low(i[2]); }), q + ": rivales " + r.join(", "));
      ok(E.porque(e, i).indexOf("«") > 0, q + ": el porqué no dice qué es en castellano");
      ok(new RegExp("(^|[^\\p{L}])" + i[2] + "([^\\p{L}]|$)", "iu").test(i[1].replace("___", " ")) === false, q + ": la oración ya trae la forma");
    });
    e.v.forEach(function (v, k) { ok((por[k] || 0) >= 4, id + "«" + v + "» tiene " + (por[k] || 0) + " oraciones (van 4 o más)"); });
    (e.claves || []).forEach(function (k) { ok(k[0] >= e.week && k[1].length < 230, id + "la clave de la semana " + k[0] + ": " + k[1].length + " letras"); });
    for (var w = e.week; w <= 52; w += 5) {
      var s = E.sesion(e.id, { unlocked: w, cards: {} }, rnd(w + 7)), res = {};
      ok(s.length >= 8, id + "semana " + w + ": " + s.length + " preguntas");
      s.forEach(function (it) {
        ok(it.answer && (!it.options || it.options.indexOf(it.answer) >= 0), id + "semana " + w + ": una pregunta sin su respuesta");
        if (/:q:/.test(it.id)) return;
        ok(E.reviewItem(it.id) && E.reviewItem(it.id).answer === it.answer, id + it.id + " no vuelve en el repaso");
        res[low(it.answer)] = (res[low(it.answer)] || 0) + 1;
        ok(e.items[+it.id.split(":")[2]][0] <= w, id + "semana " + w + ": pide «" + it.answer + "» antes de tiempo");
      });
      ok(Object.keys(res).every(function (k) { return res[k] < 3; }), id + "semana " + w + ": tres veces la misma forma");
    }
    // what was mistaken comes first, and the app offers it
    var i0 = e.items[e.items.length - 1], ri = E.rivales(e, i0, 52)[0], st = { unlocked: 52, cards: {}, enredos: {} }, it0 = E.reviewItem("enr:" + e.id + ":" + (e.items.length - 1));
    E.nota(st, it0, ri, i0[2]); E.nota(st, it0, ri, i0[2]);
    ok((E.aviso(st, 52) || {}).id === e.id, id + "dos veces «" + ri + "» por «" + i0[2] + "» y no lo ofrece");
    ok(E.sesion(e.id, st, rnd(3)).some(function (q) { return low(q.answer) === low(i0[2]); }), id + "lo confundido no vuelve en la ronda");
    E.hecha(st, e.id, 90); ok(!E.aviso(st, 52), id + "recién hecho y lo ofrece otra vez");
    st.enredos[e.id].at -= 3 * 86400000; Object.keys(st.enredos._).forEach(function (k) { st.enredos._[k].at -= 4 * 86400000; }); ok((E.aviso(st, 52) || {}).por === "vuelve", id + "a los tres días no vuelve");
  });
  // two verbs with no enredo of their own: the course gives the sentences
  var par = { it: "sapere|uscire", pt: "sair|saber", de: "nehmen|sprechen", el: "δίνω|στέλνω" }[l], a = E.auto("auto:" + par);
  if (a) ok(E.sesion("auto:" + par, { unlocked: 40, cards: {} }, rnd(5)).length >= 5, l + ": el enredo armado de " + par);
});
console.log("los enredos   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
