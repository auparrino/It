/* Los enigmas (docs/lang/<código>/enigmas_data.js, docs/js/enigmas.js).
 *   node tools/lib/check_enigmas.js [it|pt|de|el]
 * Ids únicos y por semana; cada glosa está en su texto y cada trampa cita lo que
 * dicen los papeles; la solución usa lugares que existen; el tablero se cierra de
 * a tres; al intérprete hay que frenarlo entre un tercio y dos tercios de las
 * veces, y dejar pasar todo o frenar todo no alcanza; en cada cruce hay un solo
 * camino bueno, y no siempre en el mismo lugar. */
"use strict";
var pack = require("./pack.js"), solo = process.argv[2], n = 0, mal = 0;
function ok(c, m) { n++; if (!c) { mal++; console.log("  ✗ " + m); } }
function plano(s) { return String(s).toLowerCase().replace(/[*«»“”„"().,;:!?¿¡]/g, " ").replace(/\s+/g, " ").trim(); }
pack.ALL.forEach(function (l) {
  if (solo && l !== solo) return;
  var x = pack(l), D = x.ENIGMAS_DATA || [], E = x.Enigmas, ids = {}, wk = 0;
  D.forEach(function (c) {
    var id = l + " " + c.id + ": ", textos = [];
    ok(/^en-\d\d$/.test(c.id) && !ids[c.id], id + "id repetido o mal puesto"); ids[c.id] = 1;
    ok(c.week >= wk && c.week <= 52, id + "van por semana"); wk = c.week;
    ok(E.NOMBRE[c.tipo], id + "tipo «" + c.tipo + "»");
    ["emoji", "title", "es", "intro", "q", "trampas", "fin", "real", "src"].forEach(function (k) { ok(c[k] && c[k].length !== 0, id + "falta " + k); });
    ok(c.fin.t && c.fin.p, id + "el final necesita título y texto");
    (c.src || []).forEach(function (s) { ok(s.length === 2 && /^https:\/\//.test(s[1]), id + "fuente sin enlace: " + s[0]); });
    (c.docs || []).forEach(function (d) { textos.push(d); });
    (c.frases || []).forEach(function (d) { textos.push(d); });
    if (c.papel) textos.push(c.papel);
    (c.cruces || []).forEach(function (q) { textos.push(q); q.o.forEach(function (o) { textos.push(o); if (o.dos) textos.push(o.dos); }); });
    textos.forEach(function (d) {
      ok(d.text && d.text.length > 10, id + "un texto vacío");
      Object.keys(d.gloss || {}).forEach(function (g) { ok((" " + plano(d.text) + " ").indexOf(" " + plano(g) + " ") >= 0, id + "la glosa «" + g + "» no está en «" + d.text.slice(0, 50) + "…»"); });
    });
    var junto = plano(textos.map(function (d) { return d.text; }).join(" "));
    c.trampas.forEach(function (t) { t[0].split(/\s*[…·]\s*/).forEach(function (p) { if (p) ok(junto.indexOf(plano(p)) >= 0, id + "la trampa «" + p + "» no está en ningún papel"); }); ok(t[1].length <= 330, id + "la trampa «" + t[0] + "» se explica en " + t[1].length + " letras"); });
    if (c.tipo === "quien" || c.tipo === "fechas") {
      var ps = E.piezas(c), lug = c.tipo === "quien" ? [].concat.apply([], c.filas.map(function (f) { return f.l; })) : Array.from({ length: c.cal.dias }, function (_, i) { return String(i + 1); });
      ok(ps.length >= 5 && ps.length <= 7, id + ps.length + " piezas (van de 5 a 7)");
      ps.forEach(function (p) { ok(lug.indexOf(c.sol[p.id]) >= 0, id + p.id + " no tiene lugar"); ok(c.pistas[p.id] >= 0 && c.docs[c.pistas[p.id]], id + p.id + " no tiene papel para releer"); });
      ok(Object.keys(c.sol).length === ps.length && (c.tipo === "fechas" || new Set(Object.values(c.sol)).size === ps.length), id + "la solución no es una por pieza");
      ok(lug.indexOf(c.final.a) >= 0 && c.final.nada, id + "la última pregunta");
      Object.keys(c.final.no || {}).forEach(function (k) { ok(k !== c.final.a && lug.indexOf(k) >= 0, id + "respuesta equivocada en " + k); });
      // two right ones say nothing; three are fixed; and it closes
      var r = { p: {}, f: [] };
      ps.forEach(function (p, k) { r.p[p.id] = c.sol[p.id]; var m = E.confirma(c, r); if (k < 2) ok(!m, id + "confirma antes de tener tres"); if (k === 2) ok(m === 3, id + "con tres bien no confirma"); });
      ok(r.f.length === ps.length, id + "con todo bien puesto no cierra: " + r.f.length + " de " + ps.length);
      if (c.tipo === "fechas") { var d1 = new Date(Date.UTC(2023, 0, 1 + c.cal.desde)); ok(c.cal.sem.length === 7 && c.cal.desde < 7 && d1, id + "el calendario"); }
    } else if (c.tipo === "interprete") {
      var F = c.frases, m = F.filter(function (f) { return f.miente; }).length;
      ok(F.length >= 6 && F.length <= 8 && m >= F.length / 3 && m <= F.length * 2 / 3, id + "miente en " + m + " de " + F.length);
      F.forEach(function (f, k) { ok(f.o.length === 2 && f.dice, id + "frase " + (k + 1) + ": dos lecturas"); ok(!f.miente || f.o[f.a], id + "frase " + (k + 1) + ": falta la buena"); ok(E.bien(f, f.miente ? f.a : -1) && !E.bien(f, f.miente ? -1 : 0), id + "frase " + (k + 1) + ": se juzga al revés"); });
      ok(new Set(F.filter(function (f) { return f.miente; }).map(function (f) { return f.a; })).size > 1, id + "la lectura buena está siempre en el mismo lugar");
      ok(c.final.o.length === 4 && c.final.no.filter(function (t, i) { return i === c.final.a ? !t : t; }).length === 4, id + "el final: cuatro, y qué decir de cada una");
    } else {
      var pos = c.cruces.map(function (q) { ok(q.o.filter(function (o) { return o.ok; }).length === 1, id + q.t + ": un camino bueno, y uno solo"); q.o.forEach(function (o) { ok(o.ok || o.dos, id + q.t + ": «" + o.t + "» no dice qué pasa si seguís"); }); return q.o.findIndex(function (o) { return o.ok; }); });
      ok(c.cruces.length >= 4 && new Set(pos).size > 1, id + "el camino bueno está siempre en el mismo lugar");
    }
  });
});
console.log("los enigmas   controles: " + n + "   errores: " + mal);
process.exit(mal ? 1 : 0);
