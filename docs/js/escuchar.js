/*
 * «🎧 Para escuchar»: las lecturas que ya leíste, seguidas, sin mirar.
 *
 * Volver a escuchar un texto conocido es de lo que más ayuda a entender de
 * oído (Nation 2014, actividad 3.4: escuchar mucho y fácil), y se hace
 * caminando.  Suenan una atrás de la otra, por párrafos, con las voces
 * grabadas (audio_data.js) o la del teléfono si una falta; se retoma donde
 * quedó.
 *
 *   state.escuchar = { id, par }   la lectura y el párrafo donde quedó
 *   Escuchar.queue(all, read, last)   el orden: donde quedó, y de ahí en
 *                                     adelante, de la más nueva a la más vieja
 */
(function (root) {
  "use strict";

  var H = null, on = null;      // on: { q, k, par, t0 }

  function words(ep) { return String(ep.text || "").split(/\s+/).length; }
  function minutes(list) { return Math.max(1, Math.round(list.reduce(function (n, e) { return n + words(e); }, 0) / 135)); }
  function queue(all, read, last) {
    var q = all.filter(function (e) { return e.text && read[e.id]; }).sort(function (a, b) { return (read[b.id].at || 0) - (read[a.id].at || 0); });
    var k = q.map(function (e) { return e.id; }).indexOf(last);
    return k > 0 ? q.slice(k).concat(q.slice(0, k)) : q;
  }
  function list() { var s = H.state(); return queue(H.all(), s.letture || {}, (s.escuchar || {}).id); }
  function playing() { return !!on && H.busy(); }

  function esc(s) { return H.esc(s); }
  function lang(s) { return '<span lang="' + esc(H.tts()) + '">' + esc(s) + "</span>"; }

  function panel() {
    if (!H) return "";
    var q = list();
    if (!q.length) return '<p class="muted">Cuando leas la primera lectura, acá la vas a poder escuchar.</p>';
    var p = playing(), now = p ? on.q[on.k] : q[0], nx = p ? on.q[on.k + 1] : q[1], back = !p && (H.state().escuchar || {}).id === now.id && H.state().escuchar.par > 0;
    return '<div id="escuchar"><p class="muted">Lo que ya leíste, una lectura atrás de la otra. Podés apagar la pantalla.</p>' +
      "<p><b>" + (p ? "▶ " : "") + (now.emoji || "🎧") + " " + lang(now.title) + "</b>" + (nx ? '<br><span class="muted small">Después: ' + lang(nx.title) + "</span>" : "") + "</p>" +
      '<div class="row"><button class="btn" id="esplay">' + (p ? "⏹ Parar" : back ? "Seguir donde quedó" : "Escuchar") + "</button>" +
      (q.length > 1 ? '<button class="tab" id="esnext">Saltar a la siguiente</button>' : "") + "</div>" +
      '<p class="muted small">' + q.length + (q.length === 1 ? " lectura" : " lecturas") + " · unos " + minutes(q) + " minutos en total</p></div>";
  }
  function redraw() {
    var b = document.querySelector("#escuchar");
    if (b) { b.outerHTML = panel(); wire(); }
  }
  function mark() { var e = on.q[on.k]; H.state().escuchar = { id: e.id, par: on.par }; H.persist(); }
  function note() { if (on && on.t0) { H.listened((Date.now() - on.t0) / 1000); on.t0 = Date.now(); } }
  function next() {
    if (!on) return;
    var e = on.q[on.k], ps = e.text.split(/\n+/).filter(Boolean);
    if (on.par >= ps.length) {
      note();
      on.k++; on.par = 0;
      if (on.k >= on.q.length) { H.state().escuchar = { id: on.q[0].id, par: 0 }; H.persist(); on = null; redraw(); return; }
      e = on.q[on.k]; ps = e.text.split(/\n+/).filter(Boolean);
      redraw();
    }
    mark();
    if (on.par === 0) H.session(e.title, stop);
    var mine = on;
    H.speak(ps[on.par], function () { if (on === mine) { on.par++; next(); } });
  }
  function start(k) {
    var q = list(), s = H.state().escuchar || {};
    if (!q.length) return;
    H.quiet();
    on = { q: q, k: k || 0, par: 0, t0: Date.now() };
    if (!k && s.id === q[0].id) on.par = Math.min(s.par || 0, q[0].text.split(/\n+/).filter(Boolean).length - 1);
    next();
    redraw();
  }
  function stop() { note(); on = null; H.quiet(); redraw(); }
  function wire() {
    var a = document.querySelector("#esplay"), b = document.querySelector("#esnext");
    if (a) a.onclick = function () { if (playing()) stop(); else start(0); };
    if (b) b.onclick = function () {
      if (playing() && on.k + 1 < on.q.length) { note(); H.quiet(); on.k++; on.par = 0; next(); redraw(); }
      else start(1);
    };
  }

  var api = { queue: queue, minutes: minutes, init: function (h) { H = h; }, panel: panel, wire: wire };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Escuchar = api;
})(typeof window !== "undefined" ? window : globalThis);
