/*
 * Los verbos, una ficha por cada uno (docs/lang/<código>/verbos_data.js →
 * window.VERBOS_DATA), para los idiomas sin conjugador (alemán y griego):
 * qué tiene de particular, sus formas en los tiempos ya enseñados, ejemplos y,
 * al final, elegir la forma entre las que se le parecen.
 *
 *   Verbos.abiertos(week)        los verbos que ya aparecieron
 *   Verbos.tiempos(week)         los tiempos que ya se enseñaron
 *   Verbos.items(v, week)        las preguntas de un verbo
 *   Verbos.semana(week, cards)   una ronda: los de la semana y los que tocan
 *   Verbos.render() / wire()     la lista y la ficha (app.js)
 */
(function (root) {
  "use strict";
  var D = root.VERBOS_DATA || { personas: [], tiempos: [], verbos: [] }, H = null;

  /* Italian and Portuguese bring no tables: the conjugator of the language
     (coniugatore.js) makes them, so there is one place where a form is written. */
  (function () {
    var C = root.Conj;
    if (!C || !C.conjugate) return;
    D.verbos.forEach(function (x) {
      if (x.f) return;
      x.f = {};
      D.tiempos.forEach(function (t) {
        try { var f = C.conjugate(x.v, t.id); if (f && f.some(Boolean)) x.f[t.id] = f.map(function (y) { return y || ""; }); } catch (e) { /* a tense this verb has not */ }
      });
    });
  })();
  function byId(v) { return D.verbos.filter(function (x) { return x.v === v; })[0] || null; }
  function tiempo(id) { return D.tiempos.filter(function (t) { return t.id === id; })[0] || null; }
  function abiertos(week) { return D.verbos.filter(function (x) { return x.week <= (week || 1); }); }
  function tiempos(week) { return D.tiempos.filter(function (t) { return t.week <= (week || 1); }); }
  function mezcla(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* The options that exist: a regular ending on an irregular verb («ξέχνησα»)
     is thrown out by whoever has never seen it; in its place, another form of
     the same verb that is wrong in the sentence. */
  function reales(x, k, rnd) {
    var q = x.q[k], Rv = root.Rivales;
    if (!Rv || !Rv.real(String(q.a).split(" ").pop())) return q.o;
    var ok = q.o.filter(function (o) { return o === q.a || Rv.allReal(o); });
    if (ok.length === q.o.length) return q.o;
    Rv.of(q.a, { week: semanaDe(x, k), sentence: q.s, text: q.s, verb: true, n: 4, rnd: rnd }).forEach(function (o) { if (ok.length < 3 && ok.indexOf(o) < 0) ok.push(o); });
    return ok.length >= 2 ? ok : q.o;
  }
  function item(x, k, rnd) {
    var q = x.q[k], t = tiempo(q.t);
    return { id: "verb:" + x.v + ":" + k, src: "verbos", type: "choice", topic: "verbos", prompt: "¿Qué forma va? · " + x.v + (x.es === x.v ? "" : ", " + x.es), stem: q.s,
             options: mezcla(reales(x, k, rnd), rnd), answer: q.a, accept: [q.a], note: (t ? "**" + (D.enEspanol ? t.es.charAt(0).toUpperCase() + t.es.slice(1) : t.n) + ".** " : "") + q.why };
  }
  // The week a verb opens a tense: the one of the tense, or its own (x.desde: σηκώθηκα is taught after έγραψα).
  function desde(x, t) { return Math.max(x.week, (x.desde || {})[t.id] || t.week); }
  function semanaDe(x, k) { var q = x.q[k], t = tiempo(q.t); return t ? q.week || desde(x, t) : 99; }
  function abre(x, k, week) { return semanaDe(x, k) <= week; }
  function items(v, week, rnd) {
    var x = byId(v);
    if (!x) return [];
    return mezcla(x.q.map(function (_, k) { return k; }).filter(function (k) { return abre(x, k, week || 1); }), rnd).map(function (k) { return item(x, k, rnd); });
  }
  function semana(week, cards, rnd, n) {
    var now = Date.now(), r = rnd || Math.random, l = [], per = {}, out = [];
    cards = cards || {};
    abiertos(week).forEach(function (x) {
      x.q.forEach(function (q, k) {
        if (!abre(x, k, week)) return;
        var c = cards["verb:" + x.v + ":" + k];
        // due first, then what is new this week (the verb or the tense), then the rest
        l.push({ x: x, k: k, s: (c ? (c.due <= now ? 0 : 6) : semanaDe(x, k) === week ? 1 : 3) + r() });
      });
    });
    l.sort(function (a, b) { return a.s - b.s; });
    l.forEach(function (e) { if (out.length < (n || 10) && (per[e.x.v] || 0) < 2) { per[e.x.v] = (per[e.x.v] || 0) + 1; out.push(e); } });
    return mezcla(out, rnd).map(function (e) { return item(e.x, e.k, rnd); });
  }

  /* -------------------------------------------------------------- pantallas */

  function esc(s) { return H.esc(s); }
  function mk(s) { return H.mk(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + mk(s) + "</span>"; }
  function week() { return Math.min(H.state().unlocked || 1, 52); }

  function lista() {
    var wk = week();
    return '<button class="btn ghost" id="vback">← ' + esc(H.back()) + "</button><h1>Verbos</h1>" +
      '<p class="lead">Una ficha por verbo: qué tiene de particular y sus formas. Al final, elegís.</p>' +
      (abiertos(wk).length ? '<button class="btn wide" id="vmix">Elegir la forma, con verbos mezclados</button>' : "") +
      '<div class="filas prs vbs">' + D.verbos.slice().sort(function (a, b) { return a.week - b.week; }).map(function (x) {
        var open = x.week <= wk, b = (H.state().verbos || {})[x.v];
        return '<button class="fila" ' + (open ? 'data-verbo="' + esc(x.v) + '"' : "disabled") + '><span><b class="vb" lang="' + esc(H.tts()) + '">' + esc(x.v) + "</b><small>" + esc(x.es) + "</small></span><i>" +
          (open ? (b ? b.pct + " %" : "") : "semana " + x.week) + "</i></button>";
      }).join("") + "</div>";
  }
  function ficha(v) {
    var x = byId(v), wk = week();
    if (!x) return lista();
    var ts = D.tiempos.filter(function (t) { return x.f[t.id]; }), open = ts.filter(function (t) { return desde(x, t) <= wk; }), n = items(v, wk).length;
    return '<button class="btn ghost" id="vlist">← Todos</button>' +
      '<h1 class="prh"><span lang="' + esc(H.tts()) + '">' + esc(x.v) + "</span> <small>" + esc(x.es) + "</small></h1>" +
      '<p class="lead">' + mk(x.clave) + "</p>" +
      '<ul class="exs fic">' + x.ej.map(function (e) { return '<li><span class="it">' + lang(e[0]) + '</span><span class="es">' + mk(e[1]) + '</span><button class="say" data-say="' + esc(e[0].replace(/\*/g, "")) + '" aria-label="escuchar">🔊</button></li>'; }).join("") + "</ul>" +
      open.map(function (t) {
        var f = x.f[t.id], ps = f.length === D.personas.length ? D.personas : t.personas || D.personas;
        return '<section class="blk"><h2>' + lang(t.n) + ' <small class="muted">' + esc(t.es) + "</small></h2>" + (t.para ? '<p class="prcon">' + mk(t.para) + "</p>" : "") +
          // singular on the left, plural on the right
          '<dl class="vt' + (f.every(Boolean) ? "" : " po") + '">' + f.map(function (w, i) { return w ? '<div><dt lang="' + esc(H.tts()) + '">' + esc(ps[i] || "") + "</dt><dd>" + lang(w) + "</dd></div>" : ""; }).join("") + "</dl></section>";
      }).join("") +
      (ts.length > open.length ? '<p class="muted">Falta' + (ts.length - open.length > 1 ? "n " : " ") + (ts.length - open.length) + (ts.length - open.length > 1 ? " tiempos" : " tiempo") + ": aparece" + (ts.length - open.length > 1 ? "n" : "") + " cuando el curso lo" + (ts.length - open.length > 1 ? "s" : "") + " enseña.</p>" : "") +
      (n ? '<button class="btn wide" id="vgo">Ahora elegí vos · ' + n + (n === 1 ? " pregunta" : " preguntas") + "</button>" : "");
  }
  function render(v) { return v ? ficha(v) : lista(); }
  function wire(screen, v) {
    if (screen !== "verbos") return;
    var $ = function (s) { return document.querySelector(s); };
    Array.prototype.forEach.call(document.querySelectorAll("[data-verbo]"), function (b) { b.onclick = function () { H.open(b.getAttribute("data-verbo")); }; });
    if ($("#vback")) $("#vback").onclick = function () { H.leave(); };
    if ($("#vlist")) $("#vlist").onclick = function () { H.open(null); };
    if ($("#vmix")) $("#vmix").onclick = function () { H.round("verbos", ""); };
    if ($("#vgo")) $("#vgo").onclick = function () { H.round("verbos", v); };
  }

  // «verb:andare:3»: one question, for the review
  function reviewItem(id) {
    var m = /^verb:(.+):(\d+)$/.exec(String(id)), x = m && byId(m[1]);
    return x && x.q[+m[2]] ? item(x, +m[2]) : null;
  }

  var api = { reviewItem: reviewItem, DATA: D, byId: byId, tiempo: tiempo, abiertos: abiertos, tiempos: tiempos, items: items, semana: semana, semanaDe: semanaDe, render: render, wire: wire, attach: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Verbos = api;
})(typeof window !== "undefined" ? window : globalThis);
