/*
 * Tropiezos: por qué iba la otra, en alemán y en griego.
 *
 * Italiano y portugués tienen un diagnóstico; el alemán y el griego comparaban
 * palabra con palabra y decían qué era cada una («*dem* es «el, al»…»), que no
 * explica nada, o «puede que valga».  Acá, cuando lo que cambia es una palabra
 * chica, se dice la regla:
 *   0. el orden, la terminación y lo que falta (las reglas de cada idioma, en sus datos: orden, forma, falta);
 *   1. el artículo: si se erró el género o el caso, y por qué va ese caso (lo
 *      mismo que dicen las lecturas en color, LANG.rules.color.marcas);
 *   2. las parejas que se confunden (*wenn / als*, *θα / να*): la pregunta que
 *      decide y la regla, escritas a mano en docs/lang/<código>/tropiezos_data.js.
 * Solo habla cuando está seguro: cada pareja dice en qué oraciones vale (si, no).
 *
 *   Tropiezos.entre(lo escrito, la buena, semana) → { hint, exp, label, d } | null
 *   Tropiezos.chica(palabra)   una preposición, un artículo, una conjunción: nunca «puede que valga»
 *
 * Datos: window.TROPIEZOS_DATA = { formas: { artículo: "m.nom f.dat…" }, caso: {…}, prep, chicas,
 *   pares: [{ m, b (expresiones, en minúscula), si, no (sobre la respuesta), w, p: pista, e: explicación, d: duelo }] }
 * Control: tools/lib/test_tropiezos.js
 */
(function (root) {
  "use strict";
  var D = root.TROPIEZOS_DATA || null, CH = null;
  var GEN = { m: "masculino", f: "femenino", n: "neutro", pl: "plural", pm: "plural masculino", pf: "plural femenino", pn: "plural neutro" }, CASO = { nom: "nominativo", ak: "acusativo", dat: "dativo", gen: "genitivo" };

  function pela(w) { return String(w || "").replace(/^[«"“(¿¡]+|[.,;:!?»”")…·;]+$/g, ""); }
  function low(w) { return pela(w).toLowerCase(); }
  function chica(w) {
    if (!D) return false;
    if (!CH) { CH = {}; (D.chicas || "").split(/\s+/).concat(Object.keys(D.formas || {})).forEach(function (x) { if (x) CH[norm(x)] = 1; }); }
    return !!CH[norm(w)];
  }
  function norm(w) { return low(w).replace(/ς/g, "σ"); }
  function raiz(w) { return D.raiz ? D.raiz(w) : w; }
  // [[género, caso], …] of a determiner, or null.
  function lee(w) { var f = D.formas[raiz(low(w))]; return f ? f.split(" ").map(function (x) { return x.split("."); }) : null; }

  /* The article: the same case in another gender, or another case of the same gender. */
  function articulo(mal, bien, answer, at, week) {
    var a = lee(mal), b = lee(bien); if (!a || !b || !D.marcas) return null;
    var s = D.marcas(answer, at, low(bien)); if (!s || !s.c || !s.k) return null;
    var mismo = b.some(function (x) { return x[0] === s.c && x[1] === s.k; }); if (!mismo) return null;
    // the plural reading of *den* does not count when the thing is one («auf den Land»), nor the other way round
    var plu = function (x) { return x[0].charAt(0) === "p"; }, su = a.filter(function (x) { return plu(x) === (s.c.charAt(0) === "p"); }); if (su.length) a = su;
    var otroCaso = a.filter(function (x) { return x[0] === s.c && x[1] !== s.k; })[0], otroGen = a.filter(function (x) { return x[1] === s.k && x[0] !== s.c; })[0];
    if (a.some(function (x) { return x[0] === s.c && x[1] === s.k; })) return null;       // ein / der: not of case
    var W = "*" + pela(bien) + "*", N = s.noun ? "*" + s.noun + "*" : "";
    // *die* is the same doing it and receiving it: with *der* in its place, what is wrong is the gender
    if (/^igual/.test(s.why)) otroCaso = null, otroGen = otroGen || a[0];
    if (!otroCaso && !otroGen && s.prep) otroCaso = a[0];
    // the name of a case, never before its week: «mit dem Bus» is met long before the dative
    if (otroCaso && week < ((D.desde || {})[s.k] || 1)) return s.prep ? { label: "El artículo", d: "", hint: "Mirá la palabra de adelante: después de *" + s.prep + "*, el artículo cambia.", exp: "Después de *" + s.prep + "* el artículo de " + (N || "esa palabra") + " cambia: acá, " + W + "." } : null;
    if (otroCaso) {
      return { label: "El caso", d: "", hint: s.prep ? "Mirá la palabra de adelante: ¿qué pide *" + s.prep + "*?" : s.k === "nom" ? "¿" + (N || "Esa palabra") + " hace la acción, o la recibe?" : s.k === "gen" ? "¿Es de quién es la cosa, o a quién le pasa algo?" : s.k === "dat" ? "¿Recibe la acción, o es a quién le llega?" : "¿" + (N || "Esa palabra") + " hace la acción, o la recibe?",
        exp: "Va " + W + ", " + s.why + "." };
    }
    if (otroGen && s.noun) {
      var pl = function (x) { return x.charAt(0) === "p"; }, g = !/^igual/.test(s.why) && pl(otroGen[0]) !== pl(s.c) ? "¿Es uno o son varios?" : "¿" + N + " es " + D.pregunta + "?";
      return { label: "El género", d: "", hint: g, exp: N + " es " + GEN[s.c] + (D.dic[s.c.slice(-1)] && s.c !== "pl" && !pl(s.c) ? ", *" + D.dic[s.c] + "*" : "") + ": acá, " + W + "." };
    }
    return null;
  }

  function entre(given, answer, week) {
    if (!D || !root.Hoja) return null;
    var GR = ((root.LANG || {}).rules || {}).gender; if (GR && GR.size && !GR.size() && root.Juez && root.Juez.curso) GR.learn(root.Juez.curso);
    var c = root.Hoja.compara(given, answer), W = function (s) { return String(s).trim().split(/\s+/).map(pela).filter(Boolean); }, U = { low: low, norm: norm, verbo: function (w) { return (root.Devolucion && root.Devolucion.verbo ? root.Devolucion.verbo(w) : null) || []; } };
    var ga = W(given), ta = W(answer), junta = function (l) { return l.map(norm).sort().join(" "); }, sal = function (o) { return o ? { label: o.l, hint: o.p, exp: o.e, d: o.d || "" } : null; };
    if (!ga.length || !ta.length) return null;             // a sign on its own («·», «;»): no words to compare
    // the same words: only the order changes
    if (ga.length === ta.length && junta(ga) === junta(ta)) return D.orden ? sal(D.orden(ga, ta, String(answer), week || 52, U)) : null;
    if (!c.mal.length && c.bien.length === 1 && D.falta) return sal(D.falta(pela(c.bien[0]), ta, c.b.findIndex(function (x) { return x.x; }), week || 52, U));
    // two or three words changed, each in its place: every one by itself, with the rest right
    if (ga.length === ta.length && c.mal.length > 1 && c.mal.length < 4 && c.mal.length === c.bien.length && c.a.every(function (x, i) { return x.x === c.b[i].x; })) {
      var l = [], puestos = 0; c.a.forEach(function (x, i) {
        if (!x.x) return;
        var uno = c.b.map(function (y, j) { return j === i ? x.w : y.w; }).join(" "), r1 = entre(uno, answer, week); puestos++;
        if (r1 && !l.some(function (y) { return y.exp === r1.exp; })) l.push({ hint: r1.hint, exp: r1.exp, label: r1.label, mal: pela(x.w) });
      });
      if (!l.length) return null;
      return { label: l[0].label, d: "", hint: "Hay " + (puestos === 2 ? "dos" : "tres") + " cosas. Empezá por *" + l[0].mal + "*: " + l[0].hint.replace(/^([¿«]*)(\p{Lu})/u, function (m, x, y) { return x + y.toLowerCase(); }), exp: l.slice(0, 2).map(function (y) { return y.exp; }).join(" ") };
    }
    if (c.mal.length !== 1 || c.bien.length > 1) return null;
    var m = low(c.mal[0]), b = low(c.bien[0]), at = -1, pos = 0, re = null;
    c.b.forEach(function (x) { if (x.x && at < 0) at = pos; pos += x.w.length + 1; });
    var t = String(answer).trim().replace(/\s+/g, " "), r = null, wk = week || 52;
    if (at >= 0) { var lead = /^[«"“(¿¡]+/.exec(t.slice(at)); if (lead) at += lead[0].length; }
    // both at once in the same place, not one here and the other there
    var i = c.a.findIndex(function (x) { return x.x; }), j = c.b.findIndex(function (x) { return x.x; });
    if (c.bien.length && i !== j) return null;
    var usa = function (fin) { return function (p) {
      if (!!p.fin !== fin || (p.w || 1) > wk || !new RegExp("^(?:" + p.m + ")$").test(m) || !(c.bien.length ? new RegExp("^(?:" + p.b + ")$").test(b) : p.b === "")) return false;
      if (p.si && !p.si.test(t) || p.no && p.no.test(t)) return false;
      var det = at >= 0 ? t.slice(at + pela(c.bien[0]).length).replace(/^\s+/, "") : "", ant = at > 0 ? t.slice(0, at).trim() : "";
      if (p.sigue && !p.sigue.test(det) || p.antes && !p.antes.test(ant)) return false;
      var pon = function (s) { return s.replace(/\{b\}/g, pela(c.bien[0])).replace(/\{m\}/g, pela(c.mal[0])); };
      r = { label: p.l || "Se confunden", hint: pon(p.p), exp: pon(p.e), d: p.d || "" }; return true;
    }; };
    // the pairs with «fin» (a pronoun that looks like an article), only when it was not an article
    (D.pares || []).some(usa(false));
    if (!r && c.bien.length) r = articulo(c.mal[0], c.bien[0], t, at, wk);
    if (!r && c.bien.length && D.forma) r = sal(D.forma(pela(c.mal[0]), pela(c.bien[0]), ta, j, wk, U));
    if (!r) (D.pares || []).some(usa(true));
    return r;
  }

  var api = { entre: entre, chica: chica, DATA: D };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Tropiezos = api;
})(typeof window !== "undefined" ? window : globalThis);
