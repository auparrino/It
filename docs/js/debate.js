/*
 * «💬 Para discutir»: el dilema que deja una historia, por escrito.
 *
 * Cuatro episodios de las historias por entregas terminan en una pregunta sin
 * respuesta obvia (docs/lang/<código>/debate_data.js → window.DEBATE_DATA).
 * El alumno elige una postura, la defiende en tres o cuatro oraciones y recibe
 * el mejor argumento contrario.  Escribir para decir algo propio, con las
 * expresiones a la vista, es producir la lengua con un motivo (Swain 1995;
 * Nation 2014: la producción con sentido, un cuarto del curso).
 *
 * Con la clave de IA del alumno, contesta la IA y corrige lo escrito (la
 * respuesta se valida acá, como en tarea.js, y va rotulada).  Sin clave sirve
 * igual: el argumento contrario y una respuesta modelo ya están escritos.
 *
 *   state.debate = { "pu-05": { at, side, text, back } }   back: su réplica
 *   Debate.box(ep) la entrada, al final del episodio · render / wire la pantalla
 */
(function (root) {
  "use strict";

  var D = root.DEBATE_DATA || {}, H = null, S = null, MIN = 15;

  function get(id) { return D[id] || null; }
  function rec(state, id) { return ((state && state.debate) || {})[id] || null; }
  function words(s) { return String(s || "").trim().split(/\s+/).filter(Boolean).length; }
  function enough(s) { return words(s) >= MIN; }
  function str(v, max) { return String(v == null ? "" : v).trim().slice(0, max || 600); }

  /* turns: [lo que escribió, la réplica]; prior: el argumento que ya recibió */
  function prompt(d, side, text, ctx, prior) {
    ctx = ctx || {};
    var L = ctx.lang || "la lengua meta";
    return "Sos profesor de " + L + " de un adulto hispanohablante rioplatense de nivel " + (ctx.level || "A2") + " (semana " + (ctx.week || 1) + " de 52) y discutís con él una pregunta sobre una historia real que leyó.\n" +
      "La pregunta: " + d.q + "\nSu postura: " + d.sides[side].es + "\n" +
      (prior ? "Vos le habías contestado: «" + prior + "»\nEl estudiante replicó:\n«" : "Escribió:\n«") + text + "»\n\n" +
      "1) «respuesta»: contestale en " + L + ", en 2 o 3 oraciones cortas y con palabras de su nivel. Retomá algo concreto que dijo y dale el mejor argumento CONTRARIO a su postura, con respeto y sin inventar hechos. " +
      (prior ? "Es la última vuelta: reconocé lo que tiene de bueno su réplica. " : "Terminá con una pregunta que lo haga pensar. ") +
      (ctx.tiempos && ctx.tiempos.length ? "Tiempos verbales que conoce (usá solo estos): " + ctx.tiempos.join(", ") + ". " : "") + "\n" +
      "2) «correcciones»: hasta 4 errores REALES de lengua: «mal» es un trozo copiado tal cual de lo que escribió, «bien» la forma correcta y «porque» una razón corta en castellano. No marques lo que es aceptable aunque poco elegante, ni sus ideas. Sin errores, lista vacía.\n" +
      "3) «version»: lo que escribió, entero y corregido, con sus mismas ideas.\n" +
      'Respondé SOLO con JSON: {"respuesta":"…","correcciones":[{"mal":"…","bien":"…","porque":"…"}],"version":"…"}';
  }
  function valid(d, text) {
    if (!d || typeof d !== "object" || !str(d.respuesta)) return null;
    var low = String(text || "").toLowerCase();
    var cs = (Array.isArray(d.correcciones) ? d.correcciones : []).filter(function (c) {
      return c && str(c.mal) && str(c.bien) && low.indexOf(str(c.mal).toLowerCase()) >= 0 && str(c.mal) !== str(c.bien);
    }).map(function (c) { return { mal: str(c.mal, 160), bien: str(c.bien, 160), porque: str(c.porque, 220) }; }).slice(0, 4);
    return { respuesta: str(d.respuesta, 700), correcciones: cs, version: str(d.version, 1200) };
  }

  /* ------------------------------------------------------------ pantallas */

  function esc(s) { return H.esc(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + esc(s) + "</span>"; }

  function box(ep) {
    var d = H && ep && get(ep.id);
    if (!d) return "";
    var r = rec(H.state(), ep.id);
    return '<div class="card db-card"><p class="muted small">💬 Para discutir</p><b>' + esc(d.q) + "</b>" +
      '<p class="muted">' + (r ? "Dijiste: «" + esc(d.sides[r.side].es) + "»." : "Elegís una postura, la defendés en tres o cuatro oraciones y te contestan con el argumento contrario.") + "</p>" +
      '<button class="btn' + (r ? " ghost" : "") + '" data-db="' + esc(ep.id) + '">' + (r ? "Ver lo que escribiste" : "Discutirlo · 5 minutos") + "</button></div>";
  }

  function fresh(id) { var r = rec(H.state(), id); return { id: id, side: r ? r.side : null, text: "", back: "", old: r, busy: false, msg: "" }; }

  function fixes(r) {
    return (r.correcciones.length ? '<h3>Para corregir</h3><ul class="tarea-fix">' + r.correcciones.map(function (c) {
      return "<li><s>" + esc(c.mal) + "</s> → <b>" + esc(c.bien) + "</b>" + (c.porque ? ' <span class="muted small">' + esc(c.porque) + "</span>" : "") + "</li>";
    }).join("") + "</ul>" : '<p class="muted">Sin errores para marcar.</p>') +
      (r.version ? '<details class="tarea-gl"><summary>Lo tuyo, corregido</summary><p lang="' + esc(H.tts()) + '">' + esc(r.version) + "</p></details>" : "") +
      '<p class="muted small">Respuesta y corrección de la IA: pueden equivocarse.</p>';
  }
  // What the app's own checker marks, without the AI: only what it is sure of.
  function propias(text) {
    if (!H.check) return "";
    var l = H.check(text).filter(function (c) { return c.porque; }).slice(0, 4);
    return "<h3>" + (l.length ? "Para corregir en lo tuyo" : "Lo tuyo") + "</h3>" + (l.length ? '<ul class="tarea-fix">' + l.map(function (c) {
      return "<li>" + (c.mal ? "<s>" + esc(c.mal) + "</s>" + (c.bien ? " → <b>" + esc(c.bien) + "</b>" : "") + " " : "") + '<span class="muted small">' + (H.mk ? H.mk(c.porque) : esc(c.porque)) + "</span></li>";
    }).join("") + "</ul>" : '<p class="muted small">El corrector no encontró errores seguros. Compará lo tuyo con la respuesta modelo.</p>');
  }
  function gloss(d, side) {
    var g = d.sides[side].gloss || {}, k = Object.keys(g);
    return k.length ? '<details class="tarea-gl"><summary>Palabras que te pueden faltar</summary><ul>' + k.map(function (w) { return "<li><b>" + lang(w) + "</b> — " + esc(g[w]) + "</li>"; }).join("") + "</ul></details>" : "";
  }
  function writer(d, which) {
    return '<div class="typed"><textarea id="dbtxt" class="grow" rows="5" lang="' + esc(H.tts()) + '" placeholder="' + esc(H.ui().inLang || "") + '">' + esc(S[which]) + "</textarea></div>" +
      '<div class="row" style="margin-top:10px"><button class="btn" id="dbsend"' + (S.busy ? " disabled" : "") + ">" + (S.busy ? "Leyendo lo tuyo…" : "Enviar") + "</button>" +
      '<span class="muted small">' + esc(S.msg || (which === "text" ? "Quince palabras o más." : "")) + "</span></div>";
  }
  function useful(d) {
    return '<details class="tarea-gl" open><summary>Para decirlo</summary><ul>' + (d.use || []).map(function (u) { return "<li><b>" + lang(u[0]) + "</b> — " + esc(u[1]) + "</li>"; }).join("") + "</ul></details>";
  }
  function mine(t) { return '<p class="tarea-mio" lang="' + esc(H.tts()) + '">' + esc(t) + "</p>"; }

  function render(id) {
    var d = get(id);
    if (!d) return "";
    if (!S || S.id !== id) S = fresh(id);
    var html = '<button class="btn ghost" id="dbback">← al episodio</button><h1>💬 Para discutir</h1>' +
      '<div class="card"><b class="db-q">' + lang(d.qL) + '</b><p class="muted">' + esc(d.q) + "</p>";
    if (S.old && !S.first) {                       // already argued: what was written, and one more go
      return html + "</div>" + '<div class="card"><p class="muted small">Tu postura: ' + esc(d.sides[S.old.side].es) + "</p>" + mine(S.old.text) +
        (S.old.back ? '<p class="muted small">Y replicaste:</p>' + mine(S.old.back) : "") +
        '<p class="muted small">El argumento contrario</p><p class="tarea-texto">' + lang(d.sides[S.old.side].against) + "</p>" + gloss(d, S.old.side) +
        '<button class="tab" id="dbagain">Discutirlo de nuevo</button></div>';
    }
    html += '<div class="options">' + d.sides.map(function (s, k) {
      return '<button class="opt' + (S.side === k ? " picked" : "") + '" data-dbs="' + k + '"' + (S.first || S.busy ? " disabled" : "") + ">" + lang(s.l) + '<span class="muted small db-es">' + esc(s.es) + "</span></button>";
    }).join("") + "</div></div>";
    if (S.side == null) return html;
    if (!S.first) return html + '<div class="card"><h3 style="margin-top:0">Defendela en tres o cuatro oraciones</h3>' + useful(d) + writer(d, "text") + "</div>";
    html += '<div class="card"><p class="muted small">Escribiste</p>' + mine(S.text) + "</div>";
    html += '<div class="card tarea-res"><p class="muted small">El argumento contrario</p><p class="tarea-texto">' + lang(S.first.respuesta || d.sides[S.side].against) + "</p>" +
      (S.first.respuesta ? fixes(S.first) : propias(S.text) + gloss(d, S.side) +
        (S.fail ? '<p class="muted small">La IA no contestó (' + esc(S.fail) + "): este argumento ya estaba escrito y lo tuyo no se corrigió.</p>" : "") +
        '<details class="tarea-gl"><summary>Una respuesta modelo con tu postura</summary><p lang="' + esc(H.tts()) + '">' + esc(d.model[S.side]) + "</p></details>") + "</div>";
    if (S.first.respuesta && !S.second) return html + '<div class="card"><h3 style="margin-top:0">¿Qué le contestás? <span class="muted small">(si querés)</span></h3>' + writer(d, "back") +
      '<div class="row"><button class="btn ghost" id="dbend">Listo</button></div></div>';
    if (S.second) html += '<div class="card"><p class="muted small">Replicaste</p>' + mine(S.back) + '</div><div class="card tarea-res"><p class="tarea-texto">' + lang(S.second.respuesta) + "</p>" + fixes(S.second) + "</div>";
    return html + '<div class="row"><button class="btn" id="dbend">Listo</button></div>';
  }

  function save() {
    var st = H.state(), was = rec(st, S.id);
    if (!st.debate || typeof st.debate !== "object" || Array.isArray(st.debate)) st.debate = {};
    st.debate[S.id] = { at: Date.now(), side: S.side, text: S.text.slice(0, 1500), back: S.back.slice(0, 1500) };
    if (!S.paid) { S.paid = 1; st.written = (st.written || 0) + 1; H.gain(was ? 10 : 30); }
    H.persist();
  }
  function send() {
    var t = document.querySelector("#dbtxt"), d = get(S.id), which = S.first ? "back" : "text", mineS = S;
    if (!t || S.busy) return;
    S[which] = t.value.trim();
    if (which === "text" ? !enough(S.text) : words(S.back) < 5) { S.msg = which === "text" ? "Un poco más: quince palabras o más." : "Un poco más: cinco palabras o más."; H.render(); return; }
    S.msg = "";
    var keys = H.keys();
    if (!keys) { S.first = {}; save(); H.render(); return; }     // no key: what is already written
    S.busy = true;
    H.render();
    H.llm(prompt(d, S.side, S[which], H.ctx(), which === "back" ? S.first.respuesta : ""), keys, function (err, data) {
      if (S !== mineS) return;
      S.busy = false;
      var r = !err && data ? valid(data, S[which]) : null;
      if (which === "text") {
        if (!r) S.fail = err ? String(err.message || err) : "respuesta rara";
        S.first = r || {};
      } else if (r) S.second = r;
      else { S.msg = "No contestó. Probá de nuevo, o dejalo acá."; H.render(); return; }
      save();
      H.render();
    });
  }

  function wire(screen, id) {
    var $ = function (s) { return document.querySelector(s); };
    var all = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    all("[data-db]", function (b) { b.onclick = function () { S = null; H.open(b.dataset.db); }; });
    if (screen !== "debate" || !S) return;
    var out = function () { S = null; H.back(id); };
    if ($("#dbback")) $("#dbback").onclick = out;
    if ($("#dbend")) $("#dbend").onclick = out;
    if ($("#dbagain")) $("#dbagain").onclick = function () { S = { id: id, side: null, text: "", back: "", old: null, busy: false, msg: "" }; H.render(); };
    if ($("#dbsend")) $("#dbsend").onclick = send;
    all("[data-dbs]", function (b) {
      b.onclick = function () { var t = $("#dbtxt"); if (t) S.text = t.value; S.side = +b.dataset.dbs; H.render(); };
    });
  }

  var api = { DATA: D, get: get, rec: rec, enough: enough, prompt: prompt, valid: valid, MIN: MIN,
              init: function (h) { H = h; }, box: box, render: render, wire: wire };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Debate = api;
})(typeof window !== "undefined" ? window : globalThis);
