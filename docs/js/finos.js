/*
 * Tres ejercicios que cada idioma pide por lo suyo, para quien viene del
 * castellano.  Cada paquete trae los datos que le sirven y los otros no salen.
 *
 *   oído      (oido_data.js)    dos oraciones que cambian de sentido por un
 *                               sonido: se escucha y se elige qué dijo.  En
 *                               portugués, las vocales abiertas y las nasales
 *                               (Scliar-Cabral); en griego, el acento.
 *   calcos    (calcos_data.js)  suena bien, ¿pero se dice?  Casi la mitad está
 *                               bien: no alcanza con desconfiar.
 *   cadena    (cadena_data.js)  la misma palabra, de caso en caso, en un
 *                               parrafito: quien habla castellano acierta la
 *                               función y falla la forma (Kolioussi 2005).
 *
 *   Finos.oido(week, cards) / calcos(week, cards)   una ronda
 *   Finos.cadenas(week)                              las que ya se pueden
 *   Finos.ep(id)                                     una cadena, para Eligiendo
 *   Finos.reviewItem(id)                             una sola, para el repaso
 */
(function (root) {
  "use strict";
  var O = root.OIDO_DATA || [], C = root.CALCOS_DATA || [], K = root.CADENA_DATA || [], LG = root.LANG || {};

  var SI = "Se dice así";
  function mezcla(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function byId(L, id) { return L.filter(function (x) { return x.id === id; })[0] || null; }

  function oidoItem(x, s, rnd) {
    var dicho = s === "b" ? x.b : x.a, es = s === "b" ? x.eb : x.ea, par = x.son.split(" / "), con = {};
    // the word of each option in sight: it is the ear that is asked, not whether the word is known
    con[x.ea] = par[0]; con[x.eb] = par[1];
    return { id: "oido:" + x.id + ":" + s, src: "oido", type: "listen", topic: "oido", week: x.week, prompt: "Escuchá: ¿qué dijo?", stem: dicho,
             options: mezcla([x.ea, x.eb], rnd), con: con, answer: es, accept: [es], say: dicho,
             nopeek: true, note: x.why + " Dijo «*" + dicho.replace(/[.!]$/, "") + "*», no «*" + (s === "b" ? x.a : x.b).replace(/[.!]$/, "") + "*» (" + x.son + ")." };
  }
  function calcoItem(x, rnd) {
    var si = SI, o = [si].concat(x.otras), a = x.ok ? si : x.otras[x.a];
    return { id: "calco:" + x.id, src: "calco", type: "choice", topic: "calco", week: x.week, prompt: "«" + x.es.replace(/\.$/, "") + "»: para decir eso, ¿va así?", stem: x.s,
             options: [si].concat(mezcla(x.otras, rnd)), mixed: 1, answer: a, accept: [a], note: x.why, say: x.ok ? x.s : a, of: o.length };
  }
  // Due first, then the week's, then what was not seen, and last what is firm.
  function ronda(L, week, cards, n, rnd, ids, item) {
    var now = Date.now(), r = rnd || Math.random, l = [];
    cards = cards || {};
    L.filter(function (x) { return x.week <= (week || 1); }).forEach(function (x) {
      ids(x).forEach(function (id) {
        var c = cards[id];
        l.push({ x: x, id: id, s: (c ? (c.due <= now ? 0 : 6) : x.week >= week - 3 ? 1 : 3) + r() });
      });
    });
    l.sort(function (a, b) { return a.s - b.s; });
    var had = {}, out = [];
    l.forEach(function (e) { if (out.length < n && !had[e.x.id]) { had[e.x.id] = 1; out.push(e); } });
    return mezcla(out, rnd).map(function (e) { return item(e.x, e.id, rnd); });
  }
  function oido(week, cards, rnd, n) {
    return ronda(O, week, cards, n || 10, rnd, function (x) { return ["oido:" + x.id + ":a", "oido:" + x.id + ":b"]; }, function (x, id, r) { return oidoItem(x, id.slice(-1), r); });
  }
  /* Half right and half wrong, four to six of each: a round of seven «Se dice
     así» is answered without reading. */
  function calcos(week, cards, rnd, n) {
    n = n || 10;
    var uno = function (si, k) { return ronda(C.filter(function (x) { return !!x.ok === si; }), week, cards, k, rnd, function (x) { return ["calco:" + x.id]; }, function (x, id, r) { return calcoItem(x, r); }); };
    var bien = n < 4 ? Math.round((rnd || Math.random)()) : Math.floor(n * 0.4) + Math.floor((rnd || Math.random)() * 3), a = uno(true, Math.min(bien, n)), b = uno(false, n - a.length);
    if (a.length + b.length < n) a = uno(true, n - b.length);
    var out = [], all = mezcla(a.concat(b), rnd);
    // never three of the same in a row
    while (all.length) {
      var l = out.length, t = l > 1 && (out[l - 1].answer === SI) === (out[l - 2].answer === SI) ? out[l - 1].answer === SI : null, i = 0;
      if (t !== null) all.some(function (x, k) { if ((x.answer === SI) !== t) { i = k; return true; } return false; });
      out.push(all.splice(i, 1)[0]);
    }
    return out;
  }
  function reviewItem(id) {
    var p = String(id).split(":"), x = p[0] === "oido" ? byId(O, p[1]) : p[0] === "calco" ? byId(C, p[1]) : null;
    return !x ? null : p[0] === "oido" ? oidoItem(x, p[2]) : calcoItem(x);
  }

  function cadenas(week) { return K.filter(function (x) { return x.week <= (week || 1); }); }
  // A chain as a reading with its places to choose: all the forms of the word at each one.
  function ep(id) {
    var x = byId(K, id);
    if (!x) return null;
    var hs = [], n = 0, text = "";
    x.text.split(/\n+/).filter(Boolean).forEach(function (par, p) {
      var out = "";
      par.split(/(\*[^*]+\*)/).forEach(function (s) {
        if (!/^\*/.test(s)) { out += s; return; }
        var w = s.replace(/\*/g, "");
        hs.push({ p: p, at: out.length, len: w.length, bien: w, mal: x.f.filter(function (f) { return f !== w; }), why: x.why[n++], propio: 1 });
        out += w;
      });
      text += (p ? "\n\n" : "") + out;
    });
    var g = x.gloss || {};
    return { id: x.id, title: x.t, es: x.es, week: x.week, text: text, gloss: root.Expediente && root.Letture ? root.Expediente.glosas({ text: text, gloss: g }) : g, huecos: hs, questions: [], cadena: 1 };
  }

  var api = { OIDO: O, CALCOS: C, CADENAS: K, oido: oido, calcos: calcos, cadenas: cadenas, ep: ep, reviewItem: reviewItem, name: LG.name || "" };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Finos = api;
})(typeof window !== "undefined" ? window : globalThis);
