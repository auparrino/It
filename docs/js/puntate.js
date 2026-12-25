/*
 * Por entregas: una historia real en episodios cortos, uno por día de
 * estudio (docs/lang/<código>/puntate_data.js → window.PUNTATE_DATA; el
 * formato y los controles, en tools/lib/check_puntate.py).
 *
 * El alumno vuelve por leer, no por ejercitar: el episodio corta en un punto
 * de intriga, él dice qué cree que va a pasar y al otro día lo comprueba.
 * Predecir antes de saber también ayuda a retener lo que después se lee
 * (Kornell, Hays y Bjork 2009).  Leer una sola historia larga repite sus
 * palabras y sus personajes, y por eso cada episodio cuesta menos que el
 * anterior (lectura estrecha: Nation 2014, actividad 3.3).
 *
 * Los episodios son lecturas como las demás (Letture.byId los conoce: glosas,
 * preguntas, caza de formas, «Repasar leyendo») pero no entran en las listas
 * de cada semana: se abren en orden, el siguiente al otro día.
 *
 * Hay dos historias por idioma: la segunda (puntate2_data.js) empieza cuando
 * termina la primera, nunca antes de su semana.  e.story es la historia de
 * cada episodio, e.n su número dentro de ella y e.of cuántos tiene.
 *
 *   state.puntate = { "pu-01": { at: cuándo se terminó, q: aciertos, g: predicción } }
 *   state.letture["pu-01"] = el registro común de una lectura leída
 *
 *   Puntate.now(state, week, day)   { ep, st: "open" | "tomorrow" | "week" | "end" }
 *   Puntate.card() / list() / render() / wire()   la app (app.js)
 */
(function (root) {
  "use strict";

  var S = [root.PUNTATE_DATA, root.PUNTATE2_DATA].filter(function (d) { return d && d.episodes; }), H = null;
  var DAY = 86400000;

  function eps() { return S.reduce(function (a, d) { return a.concat(d.episodes); }, []); }
  function byId(id) { return eps().filter(function (e) { return e.id === id; })[0] || null; }
  function key(at) { return root.Engine && root.Engine.dayKey ? root.Engine.dayKey(new Date(at)) : new Date(at).toISOString().slice(0, 10); }
  function rec(state, id) { return ((state && state.puntate) || {})[id] || null; }

  /* The episode of the moment.  One a day: the next one opens the day after
     the last one was finished, and never before the week whose grammar it
     uses. */
  function now(state, week, at) {
    var list = eps(), i, last = null;
    at = at || Date.now();
    if (!list.length) return null;
    for (i = 0; i < list.length && rec(state, list[i].id); i++) last = rec(state, list[i].id);
    if (i >= list.length) return { ep: null, st: "end", n: list.length, total: list.length };
    var st = list[i].week > (week || 1) ? "week" : last && key(last.at) === key(at) ? "tomorrow" : "open";
    return { ep: list[i], st: st, n: list[i].n - 1, total: list[i].of, last: i ? list[i - 1] : null };
  }
  function isOpen(state, id, week, at) {
    if (rec(state, id)) return true;
    var n = now(state, week, at);
    return !!(n && n.ep && n.ep.id === id && n.st === "open");
  }
  function before(ep) { return ep.n > 1 ? ep.story.episodes[ep.n - 2] : null; }

  /* ------------------------------------------------------------ pantallas */

  function esc(s) { return H.esc(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + esc(s) + "</span>"; }
  function week() { return Math.min(H.state().unlocked || 1, 52); }

  function card() {
    if (!H || !eps().length) return "";
    var n = now(H.state(), week());
    if (!n) return "";
    if (n.st === "end") return "";                       // finished: it stays in «Leer»
    var e = n.ep, D = e.story, first = e.n === 1, prev = before(e), g = prev && rec(H.state(), prev.id);
    if (first && n.last && n.st !== "open") {             // one story ended and the other waits
      var L = n.last.story;
      return '<div class="card weekcard pu-card done" id="puntata"><span class="muted">' + esc(L.emoji) + " " + lang(L.title) + "</span>" +
        '<span class="small">✓ Terminaste la historia. ' + (n.st === "week" ? "La próxima se abre en la semana " + e.week : "Mañana empieza otra") + ": <b>" + lang(D.title) + "</b>.</span></div>";
    }
    if (n.st === "week" && first) return "";              // not yet: nothing to announce
    var head = '<span class="muted">' + esc(D.emoji) + " " + (first ? "Una historia real, por entregas" : "Por entregas · episodio " + e.n + " de " + n.total) + "</span>";
    if (n.st !== "open") return '<div class="card weekcard pu-card done" id="puntata"><span class="muted">' + esc(D.emoji) + " " + lang(D.title) + "</span>" +
      '<span class="small">✓ Episodio ' + n.n + " leído. " + (n.st === "week" ? "El próximo se abre en la semana " + e.week + "." : "Mañana sigue: <b>" + lang(e.title) + "</b>.") + "</span></div>";
    return '<div class="card weekcard pu-card" id="puntata">' + head + "<b>" + lang(first ? D.title : e.title) + "</b>" +
      '<span class="muted">' + (first ? esc(D.blurb) : prev && prev.guess && g && g.g != null ? "La última vez dijiste: «" + esc(prev.guess.options[g.g]) + "». Hoy lo sabés." : esc(e.prev || "")) + "</span>" +
      '<span class="row" style="margin-top:10px"><button class="btn" data-pu="' + e.id + '">' + (first ? "Empezar · 3 minutos" : "Leer el episodio " + e.n + " · 3 minutos") + "</button></span></div>";
  }

  // The list of «Leer»: what was read, what is open and what waits.
  function list() {
    if (!H || !eps().length) return "";
    return S.slice().sort(function (a, b) { return started(b) - started(a); }).map(one).join("");
  }
  // the story one is reading goes first
  function started(d) { return d.episodes.some(function (e) { return rec(H.state(), e.id); }) && d.episodes.some(function (e) { return !rec(H.state(), e.id); }) ? 1 : 0; }
  function one(D) {
    var st = H.state(), wk = week(), n = now(st, wk);
    return '<p class="muted"><b>' + lang(D.title) + "</b> · " + esc(D.titleEs) + ". " + esc(D.blurb) + "</p>" +
      '<div class="eps">' + D.episodes.map(function (e) {
        var r = rec(st, e.id), open = isOpen(st, e.id, wk);
        return '<button class="ep' + (r ? " done" : "") + '" data-pu="' + e.id + '"' + (open ? "" : " disabled") + '><span class="e">' + (open ? e.emoji : "🔒") + "</span><span><b>" +
          (open || r ? lang(e.title) : "Episodio " + e.n) + '</b><span class="muted">' + (r ? esc(e.idea.title) : open ? "para leer hoy" :
            e.week > wk ? "se abre en la semana " + e.week : n && n.ep === e ? "mañana" : "después del anterior") + "</span></span></button>";
      }).join("") + "</div>" +
      (D.episodes.every(function (e) { return rec(st, e.id); }) ? sources(D) : "");
  }
  function sources(D) {
    return '<p class="muted small">Todo lo que cuenta pasó. Fuentes: ' + (D.src || []).map(function (s) {
      return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a>";
    }).join(" · ") + "</p>";
  }

  function render(id) {
    var e = byId(id);
    if (!e) return "";
    var r = rec(H.state(), e.id), D = e.story;
    return '<button class="btn ghost" id="puback">← a ' + esc(H.ui().today) + "</button>" +
      '<p class="muted small pu-kick">' + esc(D.emoji) + " " + lang(D.title) + " · episodio " + e.n + " de " + e.of + "</p>" +
      "<h1>" + e.emoji + " " + lang(e.title) + "</h1>" +
      (e.prev ? '<p class="muted pu-prev"><b>Hasta acá:</b> ' + esc(e.prev) + "</p>" : "") +
      '<div class="card">' + H.renderText(e) + "</div>" +
      '<button class="tab" id="pulisten">🎧 Escucharlo</button>' +
      '<div id="puafter">' + (r ? after(e, r) : '<button class="btn wide" id="pudone">Terminé de leer</button>') + "</div>";
  }

  // The three questions, one tap each, with the text in sight.
  function ask(e, k) {
    var q = e.questions[k], o = H.shuffle(q[1]);
    return '<div class="card pu-q"><p class="muted small">¿Se entendió? ' + (k + 1) + " de " + e.questions.length + "</p><b>" + esc(q[0]) + "</b>" +
      '<div class="options">' + o.map(function (x) { return '<button class="opt" data-puq="' + esc(x) + '">' + esc(x) + "</button>"; }).join("") + "</div></div>";
  }

  function after(e, r) {
    var st = H.state(), p = before(e), pr = p && rec(st, p.id), html = "", nx = e.story.episodes[e.n];
    if (p && p.guess && pr && pr.g != null) {
      var ok = pr.g === p.guess.right;
      html += '<div class="card pu-hit"><b>' + (ok ? "🎯 Acertaste" : "No era eso") + "</b><p>" + esc(p.guess.q) + " " +
        (ok ? "Dijiste «" + esc(p.guess.options[pr.g]) + "», y así fue." : "Dijiste «" + esc(p.guess.options[pr.g]) + "»; fue «" + esc(p.guess.options[p.guess.right]) + "».") + "</p></div>";
    }
    html += '<div class="card pu-idea"><p class="muted small">💡 La idea detrás · ' + esc(e.idea.who) + "</p><b>" + esc(e.idea.title) + "</b><p>" + esc(e.idea.text) + "</p></div>";
    if (root.Debate) html += root.Debate.box(e);
    if (e.guess && nx) {
      if (r.g == null) html += '<div class="card pu-guess"><p class="muted small">Para mañana</p><b>' + esc(e.guess.q) + '</b><div class="options">' +
        e.guess.options.map(function (x, k) { return '<button class="opt" data-pug="' + k + '">' + esc(x) + "</button>"; }).join("") + "</div></div>";
      else html += '<div class="card pu-guess"><b>' + (rec(st, nx.id) ? "Dijiste: «" + esc(e.guess.options[r.g]) + "»." : "Dijiste: «" + esc(e.guess.options[r.g]) + "». Mañana lo sabés.") + "</b>" +
        (rec(st, nx.id) ? "" : '<p class="muted">Sigue en «' + lang(nx.title) + "»" + (nx.week > week() ? ", que se abre en la semana " + nx.week : "") + ".</p>") + "</div>";
    }
    if (!nx) html += '<div class="card"><b>Fin.</b>' + sources(e.story) + "</div>";
    return html + '<div class="row"><button class="btn ghost" id="puhome">Listo por hoy</button>' +
      '<button class="tab" data-pumore="' + e.id + '">Practicar con este texto</button></div>';
  }

  function finish(e, right) {
    var st = H.state(), pct = Math.round(right / e.questions.length * 100), at = Date.now();
    if (!st.puntate || typeof st.puntate !== "object" || Array.isArray(st.puntate)) st.puntate = {};
    st.puntate[e.id] = { at: at, q: right };
    if (!st.letture) st.letture = {};
    if (!st.letture[e.id]) st.letture[e.id] = { pct: pct, at: at, n: 1, v: 31 };
    H.gain(12);
    H.persist();
  }

  function wire(screen, id) {
    var $ = function (s) { return document.querySelector(s); };
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    all("[data-pu]", function (b) { b.onclick = function () { H.open(b.dataset.pu); }; });
    if (screen !== "puntata") return;
    var e = byId(id), box = $("#puafter"), right = 0;
    if (!e) return;
    var out = function () { H.quiet(); H.go("oggi"); };
    if ($("#puback")) $("#puback").onclick = out;
    if ($("#pulisten")) $("#pulisten").onclick = function () { e.text.split(/\n+/).filter(Boolean).forEach(function (p, k) { H.speak(p, k > 0); }); };
    function tail() {
      if ($("#puhome")) $("#puhome").onclick = out;
      if (root.Debate) root.Debate.wire("puntata", e.id);
      all("[data-pumore]", function (b) { b.onclick = function () { H.quiet(); H.quiz(b.dataset.pumore); }; });
      all("[data-pug]", function (b) {
        b.onclick = function () {
          var r = rec(H.state(), e.id);
          if (!r || r.g != null) return;
          r.g = +b.dataset.pug; H.persist();
          box.innerHTML = after(e, r); tail();
        };
      });
    }
    function put(html) {
      box.innerHTML = html;
      try { box.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (x) { /* sin animación */ }
    }
    function step(k) {
      if (k >= e.questions.length) { finish(e, right); put(after(e, rec(H.state(), e.id))); tail(); return; }
      put(ask(e, k));
      var done = false;
      all("[data-puq]", function (b) {
        b.onclick = function () {
          if (done) return;
          done = true;
          var ok = b.dataset.puq === e.questions[k][2];
          if (ok) right++;
          all("[data-puq]", function (x) { x.disabled = true; if (x.dataset.puq === e.questions[k][2]) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
          H.sound(ok);
          if (ok) { setTimeout(function () { if (box.isConnected) step(k + 1); }, 650); return; }
          // missed: time to look at it (and at the text, above), and on with a tap
          var ev = root.Letture && root.Letture.evidence(e, { id: e.id + ":" + k });
          if (ev) { var pr = document.createElement("p"); pr.className = "pu-ev"; pr.innerHTML = "📄 El texto dice: " + lang("«" + ev + "»"); b.parentNode.parentNode.appendChild(pr); }
          if (root.Explicame) { var ia = document.createElement("div"); ia.innerHTML = root.Explicame.boton({ id: e.id + ":" + k, prompt: "Comprensión de un texto. " + e.questions[k][0], stem: e.text, options: e.questions[k][1], answer: e.questions[k][2], given: b.dataset.puq, note: ev ? "El texto dice: " + ev : "" }); b.parentNode.parentNode.appendChild(ia); }
          var nx = document.createElement("button");
          nx.className = "btn"; nx.textContent = "Seguir"; nx.style.marginTop = "10px";
          nx.onclick = function () { step(k + 1); };
          b.parentNode.parentNode.appendChild(nx); nx.focus();
        };
      });
    }
    if ($("#pudone")) $("#pudone").onclick = function () { step(0); };
    tail();
  }

  var api = { STORIES: S, DAY: DAY, eps: eps, byId: byId, now: now, isOpen: isOpen, rec: rec,
              init: function (h) { H = h; }, card: card, list: list, render: render, wire: wire };
  S.forEach(function (d) {
    d.episodes.forEach(function (e, k) {
      e.n = k + 1; e.of = d.episodes.length; e.series = "puntate";
      Object.defineProperty(e, "story", { value: d, enumerable: false });
    });
  });
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Puntate = api;
})(typeof window !== "undefined" ? window : globalThis);
