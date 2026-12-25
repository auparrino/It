/*
 * «¿Cuál va?»: una palabra nuestra, varias allá.  El índice, por la palabra
 * en castellano, de las claves que reparten un sentido («quedar», «dejar»,
 * «por», «aunque»…): estaban, cada una en su semana, y nadie que duda se
 * acuerda de en qué semana fue.
 *
 * Nada es contenido nuevo: la palabra está en la clave (`es: ["quedar",
 * "quedarse"]` en docs/lang/<código>/claves_data.js; la primera la titula,
 * las demás son para encontrarla) y la práctica usa los ejercicios de ese
 * bloque y de su duelo.  Lo que todavía no llegó se puede leer, no practicar.
 *
 * La ronda de todas mezcladas pregunta una de cada palabra: elegir entre
 * formas parecidas se aprende mezclando, no de a una (Pan y otros 2019, con
 * verbos en castellano; Nakata y Suzuki 2019, con gramática inglesa).
 *
 *   Cual.list()                 [{ id, es, w, i, c }], por orden alfabético
 *   Cual.search("quedé")        las que tienen esa palabra o empiezan así
 *   Cual.items(arg, state, map) la ronda: de una (su id) o «mix»
 *   Cual.page() / entryButton() / attach(host)
 *
 * El núcleo no nombra un idioma.  Control: tools/lib/test_cual.js.
 */
(function (root) {
  "use strict";
  var H = null, q = "", LISTA = null;

  function esc(s) { return H && H.esc ? H.esc(s) : String(s == null ? "" : s); }
  function mk(s) { return H && H.mk ? H.mk(s) : String(s == null ? "" : s); }
  function llano(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u0302\u0304-\u036f]/g, "").normalize("NFC"); }
  function st() { return (H && H.state && H.state()) || {}; }

  function list() {
    if (LISTA) return LISTA;
    LISTA = ((root.Claves && root.Claves.DATA) || []).filter(function (c) { return c.es && c.g && c.b; }).map(function (c) {
      var k = Object.keys(c.b).map(function (x) { return x.split(".").map(Number); }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })[0];
      return { id: c.id, es: c.es, w: k[0], i: k[1], c: c };
    }).sort(function (a, b) { return llano(a.es[0]) < llano(b.es[0]) ? -1 : 1; });
    return LISTA;
  }
  function byId(id) { return list().filter(function (x) { return x.id === id; })[0] || null; }

  // A whole word first («por» before «porque»), then the start of one.
  function search(t) {
    t = llano(t).trim();
    if (!t) return [];
    var sola = t.length < 2;           // «a», «o»: only the whole word
    var r = list().map(function (x) {
      var n = 0;
      x.es.forEach(function (e, k) {
        var ws = llano(e).split(/[^a-zñ]+/);
        if (llano(e) === t) n = Math.max(n, 9 - (k ? 1 : 0)); else if (ws.indexOf(t) >= 0) n = Math.max(n, 6 - (k ? 1 : 0));
        else if (!sola && (ws.some(function (w) { return w.indexOf(t) === 0; }) || llano(e).indexOf(t) === 0)) n = Math.max(n, 3 - (k ? 1 : 0));
      });
      return { x: x, n: n };
    }).filter(function (o) { return o.n; }).sort(function (a, b) { return b.n - a.n; });
    return r.map(function (o) { return o.x; });
  }

  // Practised only once its lesson is read: nothing is asked before it is explained.
  function lista(x, state) {
    var u = Math.min(52, (state && state.unlocked) || 1);
    return x.w < u || x.w === u && !!(H && H.read && H.read(x.w));
  }

  function ofBlock(x, map) {
    var R = root.Reglas;
    return (R && R.courseOf ? R.courseOf("r:" + x.w + ":" + x.i) : []).map(function (id) { return map[id]; })
      .filter(function (it) { return it && it.type !== "listen" && !it.nopeek; });
  }
  function ofDuel(x) {
    var D = root.Duelli, out = [];
    (x.c.d || []).forEach(function (id) {
      var d = D && D.byId(id);
      if (d && d.week <= x.w) d.items.forEach(function (_, k) { var it = D.reviewItem("duel:" + id + ":" + k); if (it) out.push(it); });
    });
    return out;
  }
  // The one never seen, then the one seen longest ago; a little chance.
  function orden(l, state, rnd) {
    var cards = (state && state.cards) || {};
    return l.map(function (it) { var c = cards[it.id]; return { it: it, r: (c ? 1 + (c.last || 0) / 1e13 : 0) + rnd() * 0.05 }; })
      .sort(function (a, b) { return a.r - b.r; }).map(function (o) { return o.it; });
  }
  function mezcla(l, rnd) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }

  function items(arg, state, map, rnd) {
    rnd = rnd || Math.random; map = map || {};
    if (arg !== "mix") {
      var x = byId(arg);
      if (!x || !lista(x, state)) return [];
      var a = orden(ofBlock(x, map), state, rnd), b = orden(ofDuel(x), state, rnd), n = Math.min(a.length, b.length ? 5 : 8);
      return mezcla(a.slice(0, n).concat(b.slice(0, 8 - n)), rnd);
    }
    // one of each word, the choice where there is one: what is practised is telling them apart
    var cs = mezcla(list().filter(function (y) { return lista(y, state); }), rnd), out = [], vistos = {};
    var hechas = state && state.cual || {};
    cs.sort(function (y, z) { return (hechas[y.id] || 0) - (hechas[z.id] || 0); });
    cs.forEach(function (y) {
      if (out.length >= 10) return;
      var l = orden(ofBlock(y, map).filter(function (it) { return it.type === "choice" || it.type === "cloze"; }).concat(ofDuel(y)), state, rnd)
        .filter(function (it) { return !vistos[it.id]; });
      if (l[0]) { vistos[l[0].id] = 1; var it = Object.assign({}, l[0]); it.cual = y.id; out.push(it); }
    });
    return mezcla(out, rnd);
  }
  function roundDone(state, arg, its) {
    var c = state.cual = state.cual || {};
    if (arg !== "mix") c[arg] = (c[arg] || 0) + 1;
    else (its || []).forEach(function (it) { if (it.cual && !it.retry) c[it.cual] = (c[it.cual] || 0) + 1; });
  }

  /* ------------------------------------------------------------ la pantalla */
  function fila(x, state, open) {
    var ya = lista(x, state), u = Math.min(52, state.unlocked || 1), lng = H && H.tts ? H.tts() : "";
    return '<details class="cual"' + (open ? " open" : "") + "><summary><b>" + esc(x.es[0]) + '</b><span class="cual-f" lang="' + esc(lng) + '">' +
      x.c.g.map(function (g) { return esc(g[0].split(",")[0]); }).join(" · ") + "</span>" +
      (x.w > u ? '<small class="muted">🔒 semana ' + x.w + "</small>" : "") + "</summary>" + root.Claves.tarjeta(x.c) +
      '<div class="row">' + (ya ? '<button class="btn" data-cual="' + x.id + '">Practicar</button>' : "") +
      '<button class="btn ghost" data-refblk="w' + x.w + "b" + x.i + '">La explicación</button></div>' +
      (ya || x.w > u ? "" : '<p class="muted small">Se practica cuando leas la lección de esta semana.</p>') + "</details>";
  }
  function filas() {
    var state = st(), u = Math.min(52, state.unlocked || 1);
    if (llano(q).trim()) {
      var r = search(q);
      return r.length ? r.map(function (x) { return fila(x, state, r.length === 1); }).join("") : llano(q).trim().length < 2 ? '<p class="muted">Seguí escribiendo…</p>'
        : '<p class="muted">Con «' + esc(q) + "» no hay ninguna que se reparta. Probá con el verbo sin conjugar («quedar», no «quedé»), o buscala en el diccionario.</p>";
    }
    var l = list(), ya = l.filter(function (x) { return x.w <= u; }), van = l.filter(function (x) { return x.w > u; });
    return ya.map(function (x) { return fila(x, state); }).join("") +
      (van.length ? '<details class="ref-ahead"><summary>🔒 Las que vienen: ' + van.length + '</summary><p class="muted small">Para consultar antes de tiempo. Se practican cuando llega su semana.</p>' +
        van.map(function (x) { return fila(x, state); }).join("") + "</details>" : "");
  }
  function page() {
    var state = st(), n = list().filter(function (x) { return lista(x, state); }).length;
    return "<h1>🔀 ¿Cuál va?</h1>" +
      '<p class="lead">Una palabra nuestra que allá son varias. Buscala en castellano y mirá qué pregunta decide.</p>' +
      '<input type="search" id="cualq" class="ref-q" placeholder="quedar, por, aunque, dejar…" aria-label="Una palabra en castellano" value="' + esc(q) + '" autocomplete="off" autocapitalize="off">' +
      (n >= 3 ? '<div class="card"><div class="row"><button class="btn" data-cual="mix">Todas mezcladas</button></div><p class="muted small">' +
        Math.min(10, n) + " preguntas, una de cada palabra, de las " + n + " que ya viste. Es lo más difícil, y lo que más fija.</p></div>" : "") +
      '<div id="cuallist">' + filas() + "</div>";
  }
  // For the entry: of what was seen, the ones that split in three, the latest first («quedar», not «a»).
  function muestra(l) {
    var u = Math.min(52, st().unlocked || 1), n = function (x) { return (x.w <= u ? 200 : 0) + (x.c.g.length > 2 ? 100 : 0) + (x.w <= u ? x.w : 52 - x.w); };
    return l.filter(function (x) { return !/\(/.test(x.es[0]); }).sort(function (a, b) { return n(b) - n(a); });
  }
  function entryButton() {
    var l = list();
    return l.length ? '<button class="lab" data-csub="cual"><span class="e">🔀</span><b>¿Cuál va?</b><span class="muted">«' +
      muestra(l).slice(0, 3).map(function (x) { return esc(x.es[0]); }).join("», «") +
      "»… Una palabra nuestra que allá son varias: buscala y fijate cuál toca.</span></button>" : "";
  }
  // In the dictionary of «Consultar»: a word that splits says so.
  function hits(t) {
    var r = search(t).slice(0, 3);
    return r.length ? '<h3 class="cq-h3">¿Cuál va?</h3><div class="cq-sug">' + r.map(function (x) {
      return '<button class="ep" data-cualver="' + esc(x.es[0]) + '"><span><b>' + esc(x.es[0]) + '</b><span class="muted">' +
        x.c.g.map(function (g) { return esc(g[0].split(",")[0]); }).join(" · ") + "</span></span></button>";
    }).join("") + "</div>" : "";
  }

  function attach(host) {
    H = host || {};
    if (attach.done || !root.document) return;
    attach.done = true;
    root.document.addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target : null, b;
      if (!t) return;
      if ((b = t.closest("[data-cual]"))) { e.preventDefault(); if (H.start) H.start(b.getAttribute("data-cual")); }
      else if ((b = t.closest("[data-cualver]"))) { e.preventDefault(); q = b.getAttribute("data-cualver"); if (H.open) H.open(); }
      else if (t.closest('[data-csub="cual"]')) q = "";
    }, true);
    root.document.addEventListener("input", function (e) {
      if (!e.target || e.target.id !== "cualq") return;
      q = e.target.value;
      var l = root.document.getElementById("cuallist"); if (l) l.innerHTML = filas();
    });
  }

  var api = { list: list, search: search, items: items, roundDone: roundDone, page: page, entryButton: entryButton, hits: hits, attach: attach,
              reset: function () { LISTA = null; q = ""; } };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Cual = api;
})(typeof window !== "undefined" ? window : globalThis);
