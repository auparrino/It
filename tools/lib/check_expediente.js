/* El contenido de la 4.3: los expedientes, la pregunta antes de leer, el oído
 * en la oración, los calcos y las cadenas de casos.
 *
 *   node tools/lib/check_expediente.js [it|pt|de|el]
 *
 * Solo mira la forma y lo que se puede comprobar solo (el trozo está en el
 * papel, la respuesta está entre las opciones, nada se nota por largo); si es
 * cierto y si la otra lectura es la que tienta, lo decide quien lo escribe. */
"use strict";
var fs = require("fs"), path = require("path"), pack = require("./pack.js");
var only = process.argv[2], fails = 0, checks = 0;
function ok(c, m) { checks++; if (!c) { fails++; if (fails <= 60) console.log("FAIL " + m); } }
function data(code, f, g) {
  var p = path.join(pack.langDir(code), f), box = {};
  if (!fs.existsSync(p)) return null;
  new Function("window", "globalThis", fs.readFileSync(p, "utf8"))(box, box);
  return box[g];
}
function largo(o, a) {                       // the right one is not the only long one
  var L = o.map(function (x) { return x.length; }), rest = L.filter(function (_, i) { return i !== a; });
  return L[a] < 18 || L[a] < 1.4 * (rest.reduce(function (p, n) { return p + n; }, 0) / rest.length) || L[a] <= Math.max.apply(null, rest);
}
var LISTA = pack.ALL.filter(function (c) { return !only || c === only; });
LISTA.forEach(function (code) {
  var x = pack(code), cuenta = [];
  /* los expedientes */
  var E = data(code, "expediente_data.js", "EXPEDIENTE_DATA"), last = 0;
  if (E) {
    cuenta.push(E.length + " expedientes");
    E.forEach(function (c, i) {
      var id = code + " " + c.id;
      ok(/^ex-\d\d$/.test(c.id) && E.filter(function (z) { return z.id === c.id; }).length === 1, id + ": un id propio, que no cambia nunca (lo guarda el progreso)");
      ok(c.week >= 4 && c.week <= 51 && c.week > last, id + ": semana " + c.week + ", en orden"); last = c.week;
      ok(c.emoji && c.title && c.es && c.intro && c.q, id + ": emoji, title, es, intro y q");
      ok(c.docs.length >= (c.week < 6 ? 4 : 5) && c.docs.length <= 7, id + ": " + c.docs.length + " papeles (van de 5 a 7; 4 al principio)");
      c.docs.forEach(function (d, k) {
        var dd = id + " papel " + (k + 1), n = d.text.split(/\s+/).length;
        ok(d.tipo && d.text && d.gloss && d.q && d.why, dd + ": tipo, text, gloss, q y why");
        ok(n >= (c.week < 6 ? 12 : 18) && n <= 130, dd + ": " + n + " palabras (de 18 a 130)");
        ok(d.o.length >= 2 && d.o.length <= 3 && d.a >= 0 && d.a < d.o.length, dd + ": 2 o 3 lecturas y la buena");
        ok(largo(d.o, d.a), dd + ": la buena se nota por larga");
        ok(d.text.indexOf(d.frag) >= 0, dd + ": «" + d.frag + "» no está en el papel");
        ok(d.why.length <= 220, dd + ": el porqué, en 220 letras");
        ok(typeof d.nota === "object" && d.nota.length === d.o.length, dd + ": nota, una anotación por cada lectura");
      });
      ok(c.o.length >= 3 && c.a >= 0 && c.a < c.o.length && largo(c.o, c.a), id + ": la acusación, tres o cuatro");
      ok(c.porque && c.real && c.src && c.src.length >= 1 && c.src.every(function (s) { return s[0] && /^https:\/\//.test(s[1]); }), id + ": porque, real y src con enlaces");
      ok(new Set(c.docs.map(function (d) { return d.a; })).size > 1, id + ": la buena, en distintos lugares");
    });
  }
  /* la pregunta antes de leer */
  var A = data(code, "antes_data.js", "ANTES_DATA");
  if (A) {
    var ids = Object.keys(A); cuenta.push(ids.length + " preguntas antes de leer");
    ids.forEach(function (k) {
      var e = x.Letture.byId(k), q = A[k], id = code + " antes " + k;
      ok(e, id + ": no existe esa lectura"); if (!e) return;
      ok(q.q && /\?$/.test(q.q) && q.o.length === 3 && q.a >= 0 && q.a < 3 && largo(q.o, q.a), id + ": una pregunta y tres respuestas");
      ok(e.text.replace(/\s+/g, " ").indexOf(q.frag) >= 0, id + ": «" + q.frag + "» no está en el texto");
      ok(q.r && q.r.length <= 200, id + ": r, la respuesta en una línea");
    });
    var P = [0, 0, 0]; ids.forEach(function (k) { P[A[k].a]++; });
    ok(ids.length < 12 || Math.max.apply(null, P) / ids.length < 0.45, code + " antes: la buena cae siempre en el mismo lugar: " + P);
  }
  /* el oído en la oración */
  var O = data(code, "oido_data.js", "OIDO_DATA");
  if (O) {
    cuenta.push(O.length + " pares de oído");
    O.forEach(function (o) { ok(o.id && o.week && o.a && o.b && o.a !== o.b && o.ea && o.eb && o.ea !== o.eb && o.son && o.why, code + " oído " + o.id + ": id, week, a, b, ea, eb, son, why"); });
  }
  /* los calcos */
  var C = data(code, "calcos_data.js", "CALCOS_DATA");
  if (C) {
    var bien = C.filter(function (c) { return c.ok; }).length; cuenta.push(C.length + " calcos (" + bien + " están bien)");
    ok(bien / C.length > 0.35 && bien / C.length < 0.6, code + " calcos: entre 35 y 60 % están bien dichos");
    C.forEach(function (c) { ok(c.id && c.week && c.s && c.es && c.why && c.otras.length === 2 && c.otras.indexOf(c.s) < 0 && (c.ok || c.a >= 0 && c.a < 2), code + " calco " + c.id + ": id, week, s, es, why, otras (dos) y a"); });
  }
  /* las cadenas de casos */
  var K = data(code, "cadena_data.js", "CADENA_DATA");
  if (K) {
    var g = 0;
    K.forEach(function (c) {
      var m = c.text.match(/\*[^*]+\*/g) || []; g += m.length;
      ok(c.id && c.week && c.t && c.es && c.f.length >= 3 && m.length >= 5 && m.length <= 8 && c.why.length === m.length, code + " cadena " + c.id + ": " + m.length + " huecos (5 a 8), un porqué por hueco");
      m.forEach(function (w) { ok(c.f.indexOf(w.replace(/\*/g, "")) >= 0, code + " cadena " + c.id + ": " + w + " no está en sus formas"); });
      ok(new Set(c.f).size === c.f.length, code + " cadena " + c.id + ": formas repetidas");
    });
    cuenta.push(K.length + " cadenas, " + g + " huecos");
  }
  if (cuenta.length) console.log(code + ": " + cuenta.join(" · "));
});
console.log("controles: " + checks + "   errores: " + fails);
process.exit(fails ? 1 : 0);
