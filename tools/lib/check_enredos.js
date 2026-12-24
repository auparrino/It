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
pack.ALL.forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), E = x.Enredos, co = pack.data(l, "course.json"), low = function (s) { return String(s).toLowerCase(); }, ids = {};
  x.Drills.itemsById(co); x.Juez.curso = co;
  ok(E.DATA.length >= 2, l + ": hay menos de dos enredos");
  E.DATA.forEach(function (e) {
    var id = l + " " + e.id + ": ", F = E.formas(e), por = {};
    ok(!ids[e.id] && /^[a-z]+$/.test(e.id), id + "id repetido o mal puesto"); ids[e.id] = 1;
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
