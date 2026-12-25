/*
 * «📰 Un texto de verdad»: uno por mes, sin adaptar, para ver cuánto más se
 * entiende.
 *
 * El alumno dijo que no sentía que avanzaba.  Los puntos y las semanas no se
 * lo muestran: leer un párrafo real y entender más que el mes pasado, sí.
 * Los doce textos de cada idioma (docs/lang/<código>/reale_data.js →
 * window.REALE_DATA) son parejos en largo y registro y van en orden fijo: lo
 * que cambia de un mes al otro es él.
 *
 * Lee sin glosas y toca lo que no entiende; contesta tres preguntas con el
 * texto a la vista; recién ahí ve qué quería decir cada palabra.  La cuenta:
 * de las palabras distintas del texto, cuántas no marcó.  Es lo que él dice
 * que entendió, y por eso al lado van las preguntas.
 *
 *   state.reale = { "re-01": { at, pct, q, miss } }
 *   Reale.now(state, week, at)   { t, st: "open" | "wait" | "week" | "end", days }
 */
(function (root) {
  "use strict";

  var T = root.REALE_DATA || [], H = null, S = null;
  var DAY = 86400000, EVERY = 28, FROM = 4;

  function byId(id) { return T.filter(function (t) { return t.id === id; })[0] || null; }
  function rec(state, id) { return ((state && state.reale) || {})[id] || null; }
  function done(state) { return T.filter(function (t) { return rec(state, t.id); }); }

  function now(state, week, at) {
    if (!T.length) return null;
    at = at || Date.now();
    var d = done(state), t = T.filter(function (x) { return !rec(state, x.id); })[0];
    if (!t) return { t: null, st: "end", days: 0 };
    if ((week || 1) < FROM) return { t: t, st: "week", days: 0 };
    var last = d.reduce(function (m, x) { return Math.max(m, rec(state, x.id).at || 0); }, 0);
    var left = last ? Math.ceil((last + EVERY * DAY - at) / DAY) : 0;
    return { t: t, st: left > 0 ? "wait" : "open", days: Math.max(0, left) };
  }

  function core(w) { return String(w).toLowerCase().replace(/^[^0-9a-zßà-öø-ÿœ\u0370-\u03ff\u1f00-\u1fff]+|[^0-9a-zßà-öø-ÿœ\u0370-\u03ff\u1f00-\u1fff]+$/g, ""); }
  function tokens(text) { return String(text).split(/\s+/).filter(Boolean); }
  // The distinct words of a text: numbers do not count as words understood.
  function vocab(text) {
    var o = {};
    tokens(text).forEach(function (w) { var c = core(w); if (c && /[^0-9.,:%]/.test(c)) o[c] = 1; });
    return Object.keys(o);
  }
  function score(text, miss) {
    var v = vocab(text), n = v.filter(function (w) { return miss.indexOf(w) >= 0; }).length;
    return v.length ? Math.round((v.length - n) / v.length * 100) : 0;
  }

  /* ------------------------------------------------------------ pantallas */

  function esc(s) { return H.esc(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + esc(s) + "</span>"; }
  function week() { return Math.min(H.state().unlocked || 1, 52); }
  var MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function when(at) { var d = new Date(at); return MES[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? " de " + d.getFullYear() : ""); }

  function card() {
    if (!H) return "";
    var n = now(H.state(), week());
    if (!n || n.st !== "open") return "";
    var d = done(H.state()), last = d.length && rec(H.state(), d[d.length - 1].id);
    return '<div class="card weekcard re-card" id="reale"><span class="muted">📰 El texto de verdad del mes</span><b>' + lang(n.t.title) + "</b>" +
      '<span class="muted">' + (last ? "Uno real, sin adaptar. En " + when(last.at) + " entendiste el " + last.pct + " % de las palabras: ¿y ahora?" :
        "Un párrafo real, sin adaptar. No tenés que entender todo: sirve para ver, mes a mes, cuánto más entendés.") + "</span>" +
      '<span class="row" style="margin-top:10px"><button class="btn" data-re="' + n.t.id + '">Leerlo · 5 minutos</button></span></div>';
  }

  function curve() {
    var st = H.state(), d = done(st);
    if (!d.length) return "";
    return '<div class="re-curve">' + d.map(function (t) {
      var r = rec(st, t.id);
      return '<button class="re-row" data-re="' + t.id + '"><span>' + esc(when(r.at)) + '</span><span class="re-bar"><i style="width:' + r.pct + '%"></i></span><b>' + r.pct + " %</b></button>";
    }).join("") + "</div>";
  }
  function list() {
    if (!H || !T.length) return "";
    var n = now(H.state(), week());
    return '<p class="muted">Un párrafo real por mes, todos parecidos en largo y dificultad. Lo que cambia sos vos.</p>' + curve() +
      (n.st === "open" ? '<button class="btn" data-re="' + n.t.id + '">Leer el de este mes</button>' :
        '<p class="muted small">' + (n.st === "wait" ? "El próximo se abre en " + n.days + (n.days === 1 ? " día." : " días.") : n.st === "week" ? "El primero se abre en la semana " + FROM + "." : "Leíste los doce.") + "</p>");
  }

  function source(t) {
    return '<p class="muted small">Texto real, sin cambios: <a href="' + esc(t.src.url) + '" target="_blank" rel="noopener">' + esc(t.src.name) + "</a> · " + esc(t.src.licence) + "</p>";
  }
  function textHtml(t, open) {
    return '<div class="text re-text' + (open ? " re-open" : "") + '" lang="' + esc(H.tts()) + '">' + t.text.split(/\n+/).map(function (p) {
      return "<p>" + tokens(p).map(function (w) {
        var c = core(w), m = S.miss.indexOf(c) >= 0;
        return c ? '<span class="w' + (m ? " re-miss" : "") + '" data-rw="' + esc(c) + '" role="button" tabindex="0" aria-pressed="' + m + '">' + esc(w) + "</span>" : esc(w);
      }).join(" ") + "</p>";
    }).join("") + "</div>";
  }
  function ask(t) {
    var q = t.questions[S.k];
    if (!S.opts) S.opts = H.shuffle(q[1]);
    return '<div class="card pu-q"><p class="muted small">Con el texto a la vista · ' + (S.k + 1) + " de " + t.questions.length + "</p><b>" + esc(q[0]) + "</b>" +
      '<div class="options">' + S.opts.map(function (x) { return '<button class="opt" data-req="' + esc(x) + '">' + esc(x) + "</button>"; }).join("") + "</div></div>";
  }
  function result(t, r) {
    var st = H.state(), d = done(st), i = d.indexOf(t), prev = i > 0 ? rec(st, d[i - 1].id) : null, up = prev ? r.pct - prev.pct : 0;
    var known = (r.miss || []).filter(function (w) { return t.gloss[w]; });
    return '<div class="card"><b class="re-big">Entendiste el ' + r.pct + " % de las palabras</b><p>" +
      (prev ? (up > 0 ? "Son " + up + (up === 1 ? " punto" : " puntos") + " más que en " + when(prev.at) + "." : up === 0 ? "Lo mismo que en " + when(prev.at) + "." : "En " + when(prev.at) + " fue el " + prev.pct + " %: un texto solo sube y baja, lo que cuenta es la línea de varios meses.") + " " : "Es tu punto de partida: el mes que viene hay otro parecido. ") +
      "Y contestaste bien " + r.q + " de " + t.questions.length + " preguntas.</p>" + (d.length > 1 ? curve() : "") + "</div>" +
      (known.length ? '<div class="card"><b>Las que marcaste</b><ul class="re-gl">' + known.map(function (w) { return "<li><b>" + lang(w) + "</b> — " + esc(t.gloss[w]) + "</li>"; }).join("") + "</ul></div>" : "") +
      '<div class="card"><p>' + esc(t.about) + "</p>" + source(t) + '</div><div class="row"><button class="btn" id="reend">Listo</button></div>';
  }

  function render(id) {
    var t = byId(id);
    if (!t) return "";
    var r = rec(H.state(), id);
    if (!S || S.id !== id) S = { id: id, miss: r ? (r.miss || []).slice() : [], step: r ? "end" : "read", k: 0, q: 0 };
    return '<button class="btn ghost" id="reback">← volver</button><p class="muted small pu-kick">📰 Un texto de verdad</p><h1>' + (t.emoji || "") + " " + lang(t.title) + "</h1>" +
      (S.step === "read" ? "<p>Leelo de corrido y <b>tocá cada palabra que no entiendas</b>. Con las que adivinás por el contexto, dejalas. Al final ves qué querían decir.</p>" : "") +
      '<div class="card">' + textHtml(t, S.step !== "read") + "</div>" +
      (S.step === "read" ? '<div class="row"><button class="btn" id="redone">Terminé de leer</button><span class="muted small" id="recount">' + count() + "</span></div>" :
        S.step === "ask" ? ask(t) : result(t, r));
  }
  function count() { return S.miss.length ? S.miss.length + (S.miss.length === 1 ? " marcada" : " marcadas") : "Ninguna marcada"; }

  function finish(t) {
    var st = H.state();
    if (!st.reale || typeof st.reale !== "object" || Array.isArray(st.reale)) st.reale = {};
    st.reale[t.id] = { at: Date.now(), pct: score(t.text, S.miss), q: S.q, miss: S.miss.slice(0, 80) };
    S.step = "end";
    H.gain(20);
    H.persist();
  }

  function wire(screen, id) {
    var $ = function (s) { return document.querySelector(s); };
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    all("[data-re]", function (b) { b.onclick = function () { S = null; H.open(b.dataset.re); }; });
    var t = byId(id);
    if (screen !== "reale" || !S || !t) return;
    var out = function () { S = null; H.back(); };
    if ($("#reback")) $("#reback").onclick = out;
    if ($("#reend")) $("#reend").onclick = out;
    if (S.step === "read") all("[data-rw]", function (w) {
      w.onclick = function () {
        var c = w.dataset.rw, k = S.miss.indexOf(c), on = k < 0;
        if (on) S.miss.push(c); else S.miss.splice(k, 1);
        all("[data-rw]", function (x) { if (x.dataset.rw === c) { x.classList.toggle("re-miss", on); x.setAttribute("aria-pressed", on); } });
        $("#recount").textContent = count();
      };
      w.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); w.onclick(); } };
    });
    if ($("#redone")) $("#redone").onclick = function () { S.step = "ask"; H.render(); };
    var hit = false;
    all("[data-req]", function (b) {
      b.onclick = function () {
        if (hit) return;
        hit = true;
        var a = t.questions[S.k][2], ok = b.dataset.req === a, mineS = S;
        if (ok) S.q++;
        all("[data-req]", function (x) { x.disabled = true; if (x.dataset.req === a) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
        H.sound(ok);
        var sigue = function () {
          if (S !== mineS || !b.isConnected) return;
          S.k++; S.opts = null;
          if (S.k >= t.questions.length) finish(t);
          H.render();
        };
        if (ok) return void setTimeout(sigue, 650);
        // missed: where the text says it, and on with a tap
        var ev = root.Letture && root.Letture.evidence(t, { id: t.id + ":" + S.k }), d = document.createElement("div");
        d.innerHTML = (ev ? '<p class="pu-ev">📄 El texto dice: ' + lang("«" + ev + "»") + "</p>" : "") + (root.Explicame ? root.Explicame.boton({ id: t.id + ":" + S.k, prompt: "Comprensión de un texto. " + t.questions[S.k][0], stem: t.text, options: t.questions[S.k][1], answer: a, given: b.dataset.req, note: ev ? "El texto dice: " + ev : "" }) : "") + '<button class="btn re-sig" style="margin-top:10px">Seguir</button>';
        b.parentNode.parentNode.appendChild(d);
        d.querySelector(".re-sig").onclick = sigue; d.querySelector(".re-sig").focus();
      };
    });
  }

  var api = { DATA: T, EVERY: EVERY, FROM: FROM, byId: byId, now: now, vocab: vocab, score: score, core: core,
              init: function (h) { H = h; }, card: card, list: list, render: render, wire: wire };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Reale = api;
})(typeof window !== "undefined" ? window : globalThis);
