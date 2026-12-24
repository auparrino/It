/*
 * «El expediente»: un caso para resolver con papeles, donde la pista está en
 * la gramática (docs/lang/<código>/expediente_data.js → window.EXPEDIENTE_DATA;
 * el formato y los controles, en tools/lib/check_expediente.js).
 *
 * El alumno lee para averiguar algo, no para contestar.  Cada papel deja una
 * anotación en su libreta: la que él entendió, bien o mal, sin que nadie se lo
 * diga.  Antes de acusar, la app dice si algo no cierra y él decide si relee.
 * Leer la forma y no solo las palabras es lo que decide el sentido (VanPatten
 * 2004; Henry 2022, con el orden y el caso del alemán), y lo que uno
 * descubre se recuerda mejor que lo que le dicen (Kizilirmak y otros 2016).
 *
 *   state.casos = { "ex-01": { n: [lo anotado por papel], p: [lo primero que anotó], i: papeles leídos,
 *                              m: acusaciones fallidas, at: cuándo se cerró, ok: a la primera } }
 *
 *   Expediente.now(state, week)  el caso del momento { c, st: "new" | "open" } o null
 *   Expediente.card() / list() / render(id) / wire(screen, id)
 */
(function (root) {
  "use strict";
  var D = root.EXPEDIENTE_DATA || [], H = null, S = null;       // S: { id, at: "intro" | k | "libreta" | "fin", from }

  function byId(id) { return D.filter(function (c) { return c.id === id; })[0] || null; }
  function rec(state, id) { return ((state && state.casos) || {})[id] || null; }
  function open(state, week) { return D.filter(function (c) { return c.week <= (week || 1); }); }
  // The one half done, or the last to open and not solved: the one of one's level.
  function now(state, week) {
    var l = open(state, week).filter(function (c) { return !(rec(state, c.id) || {}).at; });
    var half = l.filter(function (c) { return rec(state, c.id); })[0];
    return half ? { c: half, st: "open" } : l.length ? { c: l[l.length - 1], st: "new" } : null;
  }
  // The notes that do not come out of the papers.
  function malas(c, r) { return c.docs.map(function (d, k) { return k; }).filter(function (k) { return r.n[k] != null && r.n[k] !== c.docs[k].a; }); }

  /* ------------------------------------------------------------ pantallas */
  function esc(s) { return H.esc(s); }
  function mk(s) { return H.mk(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + esc(s) + "</span>"; }
  function week() { return Math.min(H.state().unlocked || 1, 52); }

  function card() {
    var n = H && now(H.state(), week());
    if (!n) return "";
    var c = n.c, r = rec(H.state(), c.id);
    return '<div class="card weekcard ex-card" id="excard"><span class="muted">' + esc(c.emoji) + " " + (r ? "Caso abierto · " + r.i + " de " + c.docs.length + " papeles" : "Un caso para resolver") + "</span>" +
      "<b>" + lang(c.title) + '</b><span class="muted">' + esc(c.q) + "</span>" +
      '<span class="row" style="margin-top:10px"><button class="btn" data-ex="' + c.id + '">' + (r ? "Seguir con el caso" : "Abrir el expediente") + "</button></span></div>";
  }
  function list() {
    var st = H.state(), wk = week();
    return '<p class="muted">Papeles de un caso, y una pregunta. La pista está en cómo está dicho: si se te escapa, acusás al que no era.</p><div class="eps">' + D.map(function (c) {
      var r = rec(st, c.id) || {}, ok = c.week <= wk;
      return '<button class="ep' + (r.at ? " done" : "") + '" data-ex="' + c.id + '"' + (ok ? "" : " disabled") + '><span class="e">' + (ok ? c.emoji : "🔒") + "</span><span><b>" + lang(c.title) +
        '</b><span class="muted">' + (r.at ? "✓ " + (r.ok ? "resuelto a la primera" : "resuelto") : !ok ? esc(c.q) + " · semana " + c.week : r.i ? "abierto · " + r.i + " de " + c.docs.length + " papeles" : esc(c.q)) + "</span></span></button>";
    }).join("") + "</div>";
  }

  function libreta(c, r, tap) {
    var l = c.docs.map(function (d, k) { return r.n[k] == null ? "" : '<li><button class="ex-nota" data-exd="' + k + '"' + (tap ? "" : " disabled") + "><small>" + esc(d.tipo) + "</small>" + esc(d.nota[r.n[k]]) + "</button></li>"; }).join("");
    return l ? '<ol class="ex-libreta">' + l + "</ol>" : "";
  }
  /* The glosses as a reading wants them: by word and in small letters.  One of
     several words («noch einmal») goes on the words of it that are nowhere
     else in the paper, with the whole expression said. */
  function glosas(d) {
    var L = root.Letture, out = {}, n = {}, G = d.gloss || {}, b = function (x) { return L.bare(x); };
    d.text.split(/\s+/).forEach(function (t) { var k = b(t); n[k] = (n[k] || 0) + 1; });
    Object.keys(G).forEach(function (k) {
      var ws = k.split(/\s+/).map(b).filter(Boolean);
      if (ws.length === 1) { out[ws[0]] = G[k]; return; }
      var solo = ws.filter(function (w) { return n[w] === 1; });
      (solo.length ? solo : [ws.slice().sort(function (x, y) { return y.length - x.length; })[0]]).forEach(function (w) { if (!out[w]) out[w] = k + " = " + G[k]; });
    });
    return out;
  }
  function head(c, sub) {
    return '<button class="btn ghost" id="exback">← ' + esc(H.back()) + "</button>" +
      '<p class="muted small pu-kick">' + esc(c.emoji) + " " + lang(c.title) + (sub ? " · " + sub : "") + "</p>";
  }
  function render(id) {
    var c = byId(id), r = c && rec(H.state(), id);
    if (!c) return "";
    if (!S || S.id !== id) S = { id: id, at: r && r.at ? "fin" : r && r.i >= c.docs.length ? "libreta" : r && r.i ? r.i : "intro" };
    if (S.at === "intro") return head(c, "semana " + c.week) + "<h1>" + lang(c.title) + '</h1><p class="lead">' + esc(c.es) + "</p>" +
      '<div class="card"><p>' + mk(c.intro) + '</p><p class="ex-q">' + esc(c.q) + "</p></div>" +
      '<p class="muted small">' + c.docs.length + " papeles. De cada uno anotás lo que entendiste; nadie te lo corrige. Con eso acusás.</p>" +
      '<button class="btn wide" id="exgo">Abrir el expediente →</button>';
    if (S.at === "libreta") return cierre(c, r);
    if (S.at === "fin") return fin(c, r);
    var k = S.at, d = c.docs[k], again = r && r.n[k] != null;
    return head(c, "papel " + (k + 1) + " de " + c.docs.length) +
      '<div class="ex-papel"><p class="ex-tipo">' + esc(d.tipo) + "</p>" + H.renderText({ pista: 1, id: c.id + ":" + k, text: d.text, gloss: glosas(d), week: c.week, hunt: { targets: [] }, questions: [] }) +
      '<button class="say" data-say="' + esc(d.text) + '" aria-label="Escuchar el papel">🔊</button></div>' +
      '<div class="card ex-lee"><b>' + esc(d.q) + "</b>" + (again ? '<p class="muted small">Tenías anotado: «' + esc(d.nota[r.n[k]].replace(/\.$/, "")) + "».</p>" : "") +
      '<div class="options">' + d.o.map(function (o, i) { return '<button class="opt' + (again && r.n[k] === i ? " picked" : "") + '" data-exo="' + i + '">' + esc(o) + "</button>"; }).join("") + "</div></div>" +
      (r && r.i ? '<details class="ex-det"><summary>📓 Tu libreta (' + r.n.filter(function (x) { return x != null; }).length + ")</summary>" + libreta(c, r) + "</details>" : "");
  }
  function cierre(c, r) {
    var m = malas(c, r).length;
    return head(c, "tu libreta") + "<h1>" + esc(c.q) + "</h1>" +
      '<div class="card"><p class="muted small">📓 Lo que anotaste, papel por papel. Tocá una línea para releerlo.</p>' + libreta(c, r, true) + "</div>" +
      (S.no ? '<div class="note ex-no">' + S.no + "</div>" : m ? '<div class="note ex-no"><b>Algo no cierra.</b> ' + (m === 1 ? "Una de estas anotaciones no dice lo que dice el papel." : m + " de estas anotaciones no dicen lo que dicen los papeles.") + " Podés releer antes de acusar, o arriesgarte.</div>" : "") +
      '<div class="card ex-lee"><b>¿Quién fue? ¿Qué pasó? Decidite.</b><div class="options">' + orden(c).map(function (i) { return '<button class="opt" data-exa="' + i + '">' + esc(c.o[i]) + "</button>"; }).join("") + "</div></div>";
  }
  function fin(c, r) {
    var bien = c.docs.filter(function (d, k) { return (r.p || r.n)[k] === d.a; }).length;
    return head(c, "caso cerrado") + "<h1>" + (r.ok ? "Caso cerrado" : "Al final, se supo") + "</h1>" +
      '<div class="card ex-sol"><p class="muted small">' + esc(c.q) + "</p><b>" + esc(c.o[c.a]) + "</b><p>" + mk(c.porque) + "</p></div>" +
      "<h3>Las pistas</h3>" + '<p class="muted small">Leíste bien ' + bien + " de " + c.docs.length + " papeles de entrada.</p>" +
      '<ul class="fallos">' + c.docs.map(function (d, k) {
        var p = (r.p || r.n)[k], ok = p === d.a;
        return "<li><b lang=\"" + esc(H.tts()) + '">' + esc(d.frag) + "</b>" + (ok ? " ✓" : '<small class="puse">anotaste <span class="diff"><b class="bad">' + esc(d.nota[p]) + "</b></span></small>") + "<small>" + mk(d.why) + "</small></li>";
      }).join("") + "</ul>" +
      '<div class="card pu-idea"><p class="muted small">Lo que hay de cierto</p><p>' + mk(c.real) + '</p><p class="muted small">' + c.src.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a>"; }).join(" · ") + "</p></div>" +
      (root.Hilo && root.Hilo.hilo ? root.Hilo.hilo({ id: c.id }) : "") + proximo(c) + '<div class="row centerrow"><button class="btn" id="exhome">Listo</button><button class="tab" id="exagain">Leerlo de nuevo</button></div>';
  }

  // Another one if it is open; if not, which one comes and when.
  function proximo(c) {
    var n = now(H.state(), week()), nx = D.filter(function (x) { return x.week > week(); })[0];
    if (n && n.c !== c) return '<div class="card weekcard ex-card"><span class="muted">' + esc(n.c.emoji) + " Otro caso</span><b>" + lang(n.c.title) + '</b><span class="muted">' + esc(n.c.q) + '</span><span class="row" style="margin-top:10px"><button class="btn ghost" data-ex="' + n.c.id + '">Abrirlo</button></span></div>';
    return nx ? '<p class="muted small">El próximo caso, en la semana ' + nx.week + ": " + lang(nx.title) + ". " + esc(nx.q) + "</p>" : "";
  }

  // The misread paper that speaks of the one accused (its note names them); if none does, the first.
  function pista(c, m, v) {
    var r = rec(H.state(), c.id), ws = (String(c.o[v]).match(/\p{Lu}[\p{L}]{2,}/gu) || []);
    return m.filter(function (k) { return ws.some(function (w) { return String(c.docs[k].nota[r.n[k]]).indexOf(w) >= 0; }); })[0] || m[0];
  }

  /* A paper misread the first time comes back in the review (H.missed): the
     same paper, the same question, and nothing else of the case. */
  function reviewItem(id) {
    var p = String(id).split(":"), c = byId(p[1]), d = c && c.docs[+p[2]];
    if (!d) return null;
    return { id: id, src: "caso", type: "choice", topic: "caso", week: c.week, prompt: c.emoji + " Del caso «" + c.title + "»: " + d.q, stem: d.text, frag: d.frag, gloss: glosas(d),
      options: d.o.slice(), answer: d.o[d.a], accept: [d.o[d.a]], note: d.why, say: d.text };
  }
  function save(id) {
    var st = H.state();
    if (!st.casos || typeof st.casos !== "object" || Array.isArray(st.casos)) st.casos = {};
    return st.casos[id] || (st.casos[id] = { n: [], p: [], i: 0, m: 0 });
  }
  function wire(screen, id) {
    var $ = function (s) { return document.querySelector(s); }, all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    all("[data-ex]", function (b) { b.onclick = function () { S = null; H.open(b.dataset.ex); }; });
    if (screen !== "expediente") return;
    var c = byId(id);
    if (!c || !S) return;
    var go = function (at) { S.at = at; H.render(); root.scrollTo(0, 0); }, out = function () { S = null; H.quiet(); H.leave(); };
    if ($("#exback")) $("#exback").onclick = out;
    if ($("#exhome")) $("#exhome").onclick = out;
    if ($("#exgo")) $("#exgo").onclick = function () { save(id); H.persist(); go(0); };
    if ($("#exagain")) $("#exagain").onclick = function () { var st = H.state(), o = st.casos[id]; o.i = 0; S.re = 1; go(0); };
    all("[data-exo]", function (b) {
      b.onclick = function () {
        var r = save(id), k = S.at, v = +b.dataset.exo;
        r.n[k] = v;
        if (r.p[k] == null) r.p[k] = v;
        r.i = Math.max(r.i, k + 1);
        S.no = "";
        H.tap(); H.persist();
        all("[data-exo]", function (x) { x.disabled = true; x.classList.toggle("picked", x === b); });
        // one more look at what was written down, and on
        setTimeout(function () {
          if (!S || S.id !== id) return;
          var vuelta = S.vuelta; S.vuelta = 0;
          go(vuelta || k + 1 >= c.docs.length ? "libreta" : k + 1);
        }, 420);
      };
    });
    all("[data-exd]", function (b) { b.onclick = function () { S.vuelta = 1; go(+b.dataset.exd); }; });
    all("[data-exa]", function (b) {
      b.onclick = function () {
        var r = save(id), v = +b.dataset.exa, m = malas(c, r);
        if (v === c.a) return cerrar(c, r, !r.m);
        r.m++; H.fx(false); H.persist();
        if (r.m >= 3) return cerrar(c, r, false);
        S.no = "<b>No cierra: " + esc(c.o[v]) + ".</b> " + (m.length ? "Hay algo mal leído en este papel: <b>" + esc(c.docs[pista(c, m, v)].tipo) + "</b>. Tocalo en la libreta y volvé a leerlo despacio."
          : "Los papeles los leíste bien: volvé a mirar cómo encajan entre sí.");
        H.render();
        try { $(".ex-no").scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { /* */ }
      };
    });
    function cerrar(c, r, ok) {
      var first = !r.at;
      r.ok = r.at ? r.ok : ok; r.at = r.at || Date.now(); r.i = c.docs.length;
      H.fx(true);
      if (first) { H.gain(30); if (H.missed) H.missed(c.docs.map(function (d, k) { return (r.p || r.n)[k] !== d.a ? "caso:" + c.id + ":" + k : ""; }).filter(Boolean)); }
      H.persist(); go("fin");
    }
  }

  /* The accusations in an order of their own for each case, always the same: written, the guilty one sat third or fourth. */
  function orden(c) {
    var z = c.title.length * 7 + c.docs[0].text.length;
    return c.o.map(function (o, i) { return i; }).sort(function (a, b) { return ((a + 1) * z * 31) % 17 - ((b + 1) * z * 31) % 17 || a - b; });
  }

  var api = { DATA: D, reviewItem: reviewItem, orden: orden, glosas: glosas, byId: byId, now: now, rec: rec, malas: malas, card: card, list: list, render: render, wire: wire, init: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Expediente = api;
})(typeof window !== "undefined" ? window : globalThis);
