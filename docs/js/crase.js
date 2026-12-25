/*
 * La crase en dos toques (portugués; docs/lang/pt/crase_data.js →
 * window.CRASE_DATA).  En vez de adivinar «à o a», dos preguntas chicas:
 * ¿la palabra de antes pide a?, ¿la de después lleva artículo?  Con las dos
 * respuestas la forma sale sola: a + a = à.
 *
 *   Crase.ronda(rnd, n)     las oraciones de una vuelta, mezcladas y parejas
 *   Crase.render() / wire() la pantalla (app.js)
 */
(function (root) {
  "use strict";
  var D = root.CRASE_DATA || { week: 99, q: [] }, H = null, S = null;

  function mezcla(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd || Math.random)() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function q(k) { var x = D.q[k]; return { k: k, s: x[0], antes: x[1], pide: !!x[2], despues: x[3], lleva: !!x[4], w: x[5], why: x[6], es: x[7] }; }
  // As many of each kind: both, only the preposition, only the article.
  function ronda(rnd, n) {
    var g = [[], [], []], out = [];
    mezcla(D.q.map(function (_, k) { return q(k); }), rnd).forEach(function (x) { g[x.pide && x.lleva ? 0 : x.pide ? 1 : 2].push(x); });
    for (var i = 0; out.length < (n || 9) && (g[0].length || g[1].length || g[2].length); i++) if (g[i % 3].length) out.push(g[i % 3].shift());
    return mezcla(out, rnd);
  }

  function esc(s) { return H.esc(s); }
  function L(s) { return '<b lang="' + esc(H.tts()) + '">' + esc(s) + "</b>"; }
  function sino(n, pick, good, open) {
    return '<span class="cr-sn">' + ["Sí", "No"].map(function (t, i) {
      var v = i === 0, c = pick == null ? "" : v === good ? " si" : v === pick ? " no" : " off";
      return '<button class="cr-b' + c + '" data-cr="' + n + ":" + (v ? 1 : 0) + '"' + (open && pick == null ? "" : " disabled") + ">" + t + "</button>";
    }).join("") + "</span>";
  }
  function render() {
    if (!S) S = { q: ronda(), i: 0, p: null, l: null, ok: 0, mal: [] };
    var top = '<button class="btn ghost" id="crback">← ' + esc(H.back()) + "</button><h1>La crase en dos toques</h1>";
    if (S.i >= S.q.length) {
      return top + '<div class="card"><div class="scorebig"><b>' + S.ok + " / " + S.q.length + "</b><span>con las dos bien a la primera</span></div>" +
        (S.mal.length ? "<h3>Para mirar otra vez</h3><ul class=\"exs fic\">" + S.mal.map(function (x) { return '<li><span class="it" lang="' + esc(H.tts()) + '">' + esc(x.s).replace("___", "<b>" + x.w + "</b>") + '</span><span class="es">' + H.mk(x.why) + "</span></li>"; }).join("") + "</ul>" : "") +
        '<div class="row"><button class="btn" id="crfin">Listo</button><button class="btn ghost" id="crmas">Otra vuelta</button></div></div>';
    }
    var x = S.q[S.i], fin = S.l != null, good = fin && S.p === x.pide && S.l === x.lleva, pl = /s$/.test(x.w) ? "as" : "a";
    return top + '<details class="cr-exp"' + (H.first() && S.i === 0 ? " open" : "") + "><summary>Cómo funciona</summary><p>" + H.mk("*à* es una suma: *a* + *a*. La primera la pide la palabra de antes (*ir a*); la segunda es el artículo de la que sigue (*a praia*). Si falta una de las dos, no hay crase.") + "</p><p>" +
      H.mk("Para saber si hay artículo, cambiá la palabra por una masculina: *vou **ao** cinema* tiene las dos; *visitei **o** museu*, solo el artículo.") + "</p></details>" +
      '<p class="muted">' + (S.i + 1) + " de " + S.q.length + "</p>" +
      '<div class="card cr"><p class="cr-s" lang="' + esc(H.tts()) + '">' + esc(x.s).replace("___", fin ? '<b class="cr-w">' + esc(x.w) + "</b>" : '<span class="cr-g"></span>') + '</p><p class="muted cr-es">' + esc(x.es) + "</p>" +
      '<div class="cr-q"><span>1. ¿' + L(x.antes) + " pide <i lang=\"" + esc(H.tts()) + '">a</i>?</span>' + sino("p", S.p, x.pide, true) + "</div>" +
      '<div class="cr-q' + (S.p == null ? " wait" : "") + '"><span>2. ¿' + L(x.despues) + " lleva artículo <i lang=\"" + esc(H.tts()) + '">' + pl + "</i>?</span>" + sino("l", S.l, x.lleva, S.p != null) + "</div>" +
      (fin ? '<p class="fus-r"><b class="pz' + (x.pide ? "" : " cr-x") + '">a</b><i>+</i><b class="pz' + (x.lleva ? "" : " cr-x") + '">' + pl + '</b><i>=</i><b class="pz un">' + esc(x.w) + "</b></p>" +
        '<div class="call' + (good ? "" : " warn") + '" aria-live="polite"><p>' + H.mk(x.why) + '</p></div>' + (good || !root.Explicame ? "" : root.Explicame.boton({ id: "cr:" + x.s, prompt: "La crase: decidir si va a, à, as o às", stem: x.s + " (" + x.es + ")", options: ["a", "à", "as", "às"], answer: x.w,
          given: (S.p && S.l ? (pl === "as" ? "às" : "à") : S.l ? pl : "a") + " (dijo que «" + x.antes + "» " + (S.p ? "" : "no ") + "pide a, y que «" + x.despues + "» " + (S.l ? "" : "no ") + "lleva artículo)", note: x.why })) + '<button class="btn wide" id="crnext">Seguir</button>' : "") + "</div>";
  }
  function wire(screen) {
    if (screen !== "crase") return;
    var $ = function (s) { return document.querySelector(s); };
    Array.prototype.forEach.call(document.querySelectorAll("[data-cr]"), function (b) {
      b.onclick = function () {
        var a = b.getAttribute("data-cr").split(":"), x = S.q[S.i], v = a[1] === "1";
        if (a[0] === "p") { S.p = v; H.fx(v === x.pide); }
        else {
          S.l = v; H.fx(v === x.lleva);
          if (S.p === x.pide && v === x.lleva) S.ok++; else S.mal.push(x);
        }
        H.render();
        var nx = $("#crnext");
        if (nx) nx.scrollIntoView({ block: "nearest", behavior: "smooth" });
      };
    });
    if ($("#crnext")) $("#crnext").onclick = function () {
      S.i++; S.p = S.l = null;
      if (S.i === S.q.length) H.done(S.ok, S.q.length);
      H.render(); root.scrollTo(0, 0);
    };
    var out = function () { S = null; H.leave(); };
    if ($("#crback")) $("#crback").onclick = out;
    if ($("#crfin")) $("#crfin").onclick = out;
    if ($("#crmas")) $("#crmas").onclick = function () { S = null; H.render(); root.scrollTo(0, 0); };
  }

  var api = { DATA: D, item: q, ronda: ronda, render: render, wire: wire, abierta: function (wk) { return !!D.q.length && D.week <= (wk || 1); }, attach: function (h) { H = h; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Crase = api;
})(typeof window !== "undefined" ? window : globalThis);
