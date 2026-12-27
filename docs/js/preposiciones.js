/*
 * Las preposiciones, una ficha por cada una (docs/lang/<código>/prep_data.js →
 * window.PREP_DATA).  Lo pidió el alumno: «con qué se usan, cuándo y demás,
 * porque si no siento que no las aprendí».  Primero se explica y después se
 * elige: la idea de fondo, los usos con ejemplos, los verbos y expresiones que
 * la piden, con qué artículos se junta y la trampa del castellano; al final,
 * preguntas que dicen qué uso era.
 *
 *   Prep.byId(p)               la ficha
 *   Prep.abierta(p, week)      ¿ya se enseñó?
 *   Prep.partes(palabra)       sul → { p: "su", art: "il" } (o null)
 *   Prep.items(p, week)        las preguntas de una ficha, para una ronda
 *   Prep.fusion(week)          su + il = ___ y nella = ¿qué + qué?, para una ronda
 *   Prep.render() / wire()     la lista y la ficha (app.js)
 *
 * La lógica es la misma en los cuatro idiomas; lo que cambia está en los datos.
 */
(function (root) {
  "use strict";

  var L = ((root.PREP_DATA || {}).preps || []).slice().sort(function (a, b) { return a.week - b.week; }), H = null;
  // junta: [article, fused form, the week the course explains it (without it, the card's)]
  var JUNTA = {};
  // a fused form that is also another word of the language: not opened in a text
  var DUDOSA = {}; ((root.PREP_DATA || {}).dudosas || []).forEach(function (w) { DUDOSA[w] = 1; });
  // «num (o em um)» → num; «depois do» is two words: the card shows it, a text does not open it
  function una(j) { return String(j[1]).replace(/\s*\(.*\)\s*$/, ""); }
  L.forEach(function (d) { (d.junta || []).forEach(function (j) { var w = una(j), k = w.toLowerCase(); if (!/\s/.test(k) && !JUNTA[k]) JUNTA[k] = { p: d.p, art: j[0], w: w, week: j[2] || d.week }; }); });

  function byId(p) { return L.filter(function (d) { return d.p === p; })[0] || null; }
  function abierta(p, week) { var d = byId(p); return !!d && d.week <= (week || 1); }
  // suelta: a word on its own, with nothing after it to tell «nos» (em + os) from «nos» (us)
  function partes(w, suelta) { w = String(w || "").toLowerCase(); return suelta && DUDOSA[w] ? null : JUNTA[w] || null; }
  function mezcla(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // The uses already explained by that week.
  function usos(d, week) { return d.usos.filter(function (u) { return (u.week || d.week) <= (week || 1); }); }

  /* The round of a card: its own questions and, among them, some of its
     rivals' (the cards whose questions offer this one, or that this one
     offers): with only «da» to answer, the third one asks nothing. */
  function items(p, week, rnd) {
    var d = byId(p);
    if (!d) return [];
    var own = propias(p, week, rnd), wk = week || 1, n = own.length > 6 ? 4 : 3;
    var riv = mezcla([].concat.apply([], L.filter(function (o) {
      return o !== d && o.week <= wk && (o.q.some(function (q) { return q.o.some(function (x) { return es(p, x); }); }) || own.some(function (it) { return it.options.some(function (x) { return es(o.p, x); }); }));
    }).map(function (o) { return propias(o.p, wk, rnd).filter(function (it) { return !es(p, it.answer); }).slice(0, 2); })), rnd).slice(0, n);
    return riv.length < 2 ? own : mezcla(own.slice(0, 7).concat(riv), rnd);
  }
  // Is this form the preposition of that card, alone or joined (dal → da)?
  function es(p, form) {
    var f = String(form).toLowerCase().split(/\s+/)[0], j = JUNTA[f];
    return j ? j.p === p : String(p).toLowerCase().split(/[\s,\/]+/).indexOf(f) >= 0;
  }
  function propias(p, week, rnd) {
    var d = byId(p);
    if (!d) return [];
    return mezcla(d.q.map(function (q, k) { return { q: q, k: k }; }).filter(function (x) { var u = d.usos[x.q.u]; return !u || (u.week || d.week) <= (week || 1); }), rnd).map(function (x) {
      var u = d.usos[x.q.u];
      return { id: "prep:" + d.p + ":" + x.k, src: "prep", type: "choice", topic: "prep", prompt: "¿Cuál va?", stem: x.q.s,
               options: mezcla(x.q.o, rnd), answer: x.q.a, accept: [x.q.a], note: (u ? "**" + u.t + ".** " : "") + x.q.why, prep: d.p };
    });
  }

  /* Both ways: the pieces give the word, the word gives its pieces. */
  function fusion(week, rnd, n) {
    var all = [];
    L.forEach(function (d) { if (d.week <= (week || 1)) (d.junta || []).forEach(function (j) { var w = una(j); if (!/\s/.test(w) && (j[2] || d.week) <= (week || 1)) all.push({ p: d.p, art: j[0], w: w }); }); });
    if (all.length < 4) return [];
    var ws = all.map(function (x) { return x.w; }), sum = function (x) { return x.p + " + " + x.art; };
    var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
    return mezcla(all, rnd).slice(0, n || 10).map(function (x, k) {
      // what it competes with: the same preposition with another article, the same article with another one
      var near = mezcla(all.filter(function (y) { return y.w !== x.w && (y.p === x.p || y.art === x.art); }), rnd), rest = mezcla(all.filter(function (y) { return y.w !== x.w; }), rnd);
      var others = near.concat(rest), back = k % 2 === 1 && ws.filter(function (w) { return w === x.w; }).length === 1;
      var o = uniq(others.map(back ? sum : function (y) { return y.w; })).filter(function (y) { return y !== (back ? sum(x) : x.w); }).slice(0, 2);
      return { id: "fus:" + x.p + "+" + x.art + (back ? ":r" : ""), src: "prep", type: "choice", topic: "prep", fusion: 1,
               prompt: back ? "¿De qué está hecha?" : "Juntá las piezas", stem: back ? x.w : x.p + " + " + x.art + " = ___",
               options: mezcla([back ? sum(x) : x.w].concat(o), rnd), answer: back ? sum(x) : x.w, accept: [back ? sum(x) : x.w], note: "*" + x.p + "* + *" + x.art + "* = *" + x.w + "*", prep: x.p };
    });
  }

  /* -------------------------------------------------------------- pantallas */

  function esc(s) { return H.esc(s); }
  function mk(s) { return H.mk(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + mk(s) + "</span>"; }
  function week() { return Math.min(H.state().unlocked || 1, 52); }
  function svg(k, n) { return root.Iconos ? root.Iconos.svg(k, n) : ""; }
  function best(p) { return ((H.state().prep || {})[p] || {}).pct; }

  // By the case they ask, where the language has cases (d.caso says it in
  // words): it is the first thing one wants to know of a German preposition.
  var RIGE = ["", "Dos casos: dativo (¿dónde?) o acusativo (¿adónde?)", "Siempre dativo", "Siempre acusativo", "Genitivo", "Otras"];
  function rige(d) {
    if ((root.LANG || {}).code !== "de") return "";
    var c = String(d.caso || "").toLowerCase();
    return /^dos casos/.test(c) ? RIGE[1] : /^(siempre )?dativo/.test(c) ? RIGE[2] : /^(siempre )?acusativo/.test(c) ? RIGE[3] : /^genitivo|^(siempre )?genitivo/.test(c) ? RIGE[4] : RIGE[5];
  }
  // Its picture, the same as in the keys (vinetas.js).
  function dibujo(d) { return d.vin && root.Vinetas ? root.Vinetas.verbo(d.vin, "prv") : ""; }
  function lista() {
    var wk = week(), junta = L.some(function (d) { return d.week <= wk && (d.junta || []).length; });
    return '<button class="btn ghost" id="prback">← ' + esc(H.back()) + "</button><h1>Preposiciones</h1>" +
      '<p class="lead">Una ficha por cada una: para qué se usa, cuándo y con qué. Al final, elegís.</p>' +
      (junta ? '<button class="btn wide" id="prfus">' + svg("piezas", 22) + " Juntar las piezas: " + L.filter(function (d) { return d.week <= wk && (d.junta || []).length > 1; }).sort(function (a, b) { return b.junta.length - a.junta.length; }).slice(0, 2).map(function (d) { return esc(d.p + " + " + d.junta[0][0]) + " → " + esc(d.junta[0][1]); }).join(", ") + "…</button>" : "") +
      '<div class="filas prs">' + L.slice().sort(function (a, b) { return RIGE.indexOf(rige(a)) - RIGE.indexOf(rige(b)); }).map(function (d, i, all) {
        var g = rige(d), h = g && (!i || rige(all[i - 1]) !== g) ? '<h2 class="sec prs-h">' + esc(g) + "</h2>" : "";
        var open = d.week <= wk, b = best(d.p);
        return h + '<button class="fila" ' + (open ? 'data-prep="' + esc(d.p) + '"' : "disabled") + '><b class="prp' + (/[^\s\/,]{8}/.test(d.p) ? " larga" : "") + '" lang="' + esc(H.tts()) + '">' + esc(d.p) + dibujo(d) + "</b><span><b>" + esc(d.es) + "</b><small>" + mk(d.idea) + "</small></span><i>" +
          (open ? (b != null ? b + " %" : "") : "semana " + d.week) + "</i></button>";
      }).join("") + "</div>";
  }

  function ficha(p) {
    var d = byId(p);
    if (!d) return lista();
    var wk = week(), us = usos(d, wk), later = d.usos.length - us.length, fig = "";
    if (root.Mapas && root.MAPAS_DATA) {
      // a card can gather several («κάτω από, πίσω από…»): each one with its drawing
      var ps = d.p.replace(/…/g, "").split(/\s*[,\/]\s*/);
      var said = d.usos.map(function (u) { return u.t; }).join(" ") + " ";
      var ids = Object.keys(root.MAPAS_DATA.scenes).filter(function (k) { var sp = root.MAPAS_DATA.scenes[k].prep; return sp && (ps.indexOf(sp) >= 0 || (sp.indexOf(" ") > 0 && ps.length > 1 && said.indexOf(sp) >= 0)); });
      if (ids.length && (root.MAPAS_DATA.week || 1) <= wk) fig = root.Mapas.figure(ids);
    }
    // opened from a week: back to it, not to the list
    return (H.semana && H.semana() ? '<button class="btn ghost" id="prback">← ' + esc(H.back()) + '</button> <button class="tab" id="prlist">Todas las preposiciones</button>' : '<button class="btn ghost" id="prlist">← Todas</button>') +
      '<h1 class="prh">' + (fig ? "" : dibujo(d)) + '<span lang="' + esc(H.tts()) + '">' + esc(d.p) + "</span> <small>" + esc(d.es) + "</small></h1>" +
      '<p class="lead">' + mk(d.idea) + "</p>" + (d.caso ? '<p class="prcaso">' + mk(d.caso) + "</p>" : "") +
      ((d.junta || []).length ? '<section class="blk fus"><h2>Se junta con el artículo</h2><p class="fus-r" id="fusr" aria-live="polite"><b class="pz">' + esc(d.p) + '</b><i>+</i><b class="pz va">?</b><i>=</i><b class="pz ok">…</b></p>' +
        '<div class="chips">' + d.junta.map(function (j, k) { return '<button class="tab" data-fus="' + k + '" lang="' + esc(H.tts()) + '">' + esc(j[0]) + "</button>"; }).join("") + "</div></section>" : "") +
      fig +
      us.map(function (u, i) {
        return '<section class="blk"><h2>' + (i + 1) + ". " + mk(u.t) + "</h2>" + (u.con ? '<p class="prcon"><b>Con qué:</b> ' + mk(u.con) + "</p>" : "") + (u.cuando ? '<p class="prcon"><b>Cuándo:</b> ' + mk(u.cuando) + "</p>" : "") +
          '<ul class="exs fic">' + u.ex.map(function (e) { return '<li><span class="it">' + lang(e[0]) + '</span><span class="es">' + mk(e[1]) + '</span><button class="say" data-say="' + esc(e[0].replace(/\*/g, "")) + '" aria-label="escuchar">🔊</button></li>'; }).join("") + "</ul></section>";
      }).join("") +
      (later ? '<p class="muted">Tiene ' + later + (later === 1 ? " uso más" : " usos más") + ": aparece" + (later === 1 ? "" : "n") + " cuando el curso llega a esa gramática.</p>" : "") +
      ((d.verbos || []).length ? '<section class="blk"><h2>La piden estos verbos y adjetivos</h2><ul class="exs fic">' + d.verbos.map(function (v) { return '<li><span class="it"><b>' + lang(v[0]) + '</b></span><span class="es">' + esc(v[1]) + (v[2] ? " · " + lang(v[2]) : "") + "</span></li>"; }).join("") + "</ul></section>" : "") +
      ((d.fijas || []).length ? '<section class="blk"><h2>Expresiones hechas</h2><ul class="exs fic">' + d.fijas.map(function (v) { return '<li><span class="it">' + lang(v[0]) + '</span><span class="es">' + esc(v[1]) + "</span></li>"; }).join("") + "</ul></section>" : "") +
      (d.ojo ? '<div class="call warn"><b>La trampa</b><p>' + mk(d.ojo) + "</p></div>" : "") +
      (d.p === "a" && root.Crase && root.Crase.abierta(wk) ? '<button class="btn wide ghost" id="prcr">La crase en dos toques</button>' : "") +
      '<button class="btn wide" id="prgo">Ahora elegí vos · ' + items(p, wk).length + " preguntas</button>";
  }

  function render(p) { return p ? ficha(p) : lista(); }
  function wire(screen, p) {
    if (screen !== "prep") return;
    var $ = function (s) { return document.querySelector(s); }, all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    all("[data-prep]", function (b) { b.onclick = function () { H.open(b.getAttribute("data-prep")); }; });
    if ($("#prcr")) $("#prcr").onclick = function () { H.crase(); };
    if ($("#prback")) $("#prback").onclick = function () { H.leave(); };
    if ($("#prlist")) $("#prlist").onclick = function () { H.open(null); };
    if ($("#prfus")) $("#prfus").onclick = function () { H.round("fusion"); };
    if ($("#prgo")) $("#prgo").onclick = function () { H.round("prep", p); };
    all("[data-fus]", function (b) {
      b.onclick = function () {
        var d = byId(p), j = d.junta[+b.getAttribute("data-fus")];
        all("[data-fus]", function (x) { x.classList.toggle("on", x === b); });
        $("#fusr").innerHTML = '<b class="pz">' + esc(d.p) + '</b><i>+</i><b class="pz va">' + esc(j[0]) + '</b><i>=</i><b class="pz ok un">' + esc(j[1]) + "</b>";
        H.speak(j[1]);
      };
    });
  }

  var api = { LISTA: L, byId: byId, abierta: abierta, partes: partes, usos: usos, items: items, fusion: fusion, render: render, wire: wire, attach: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Prep = api;
})(typeof window !== "undefined" ? window : globalThis);
