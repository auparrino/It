/*
 * «🤖 Explicame este error»: el mismo botón en todas las correcciones, no solo
 * en las rondas (la lectura de elegir, los chequeos de la lección, las
 * historias, los textos reales, la crase, los huecos de un texto…).
 *
 * La app ya dijo por qué; la IA lo explica con más detalle y de otra forma:
 * qué dice en realidad lo que se puso, por qué no va ahí, la regla y otro
 * ejemplo.  La respuesta aparece ahí mismo, debajo, y queda guardada en el
 * teléfono.  Sin clave, en el mismo lugar se puede poner una.
 *
 *   Explicame.boton(x)   el botón y su lugar.  x: { id, prompt, stem, options,
 *                        answer, given, note, theory } (texto, sin HTML)
 *   Explicame.attach(h)  h: { esc, mk, key, save(clave), ask(x, done) }
 *   Explicame.clave(out, sigue)   el lugar para poner la clave
 */
(function (root) {
  "use strict";
  var H = null, X = [], MAX = 60, doc = root.document;

  function boton(x, cls) {
    if (!H || !x) return "";
    if (X.length >= MAX * 4) X = [];
    X.push(x);
    return '<div class="exia' + (cls ? " " + cls : "") + '"><button type="button" class="tab exia-b" data-exia="' + (X.length - 1) + '">🤖 Explicame este error</button><div class="exia-o" aria-live="polite"></div></div>';
  }

  // Without a key: where to put it, there, and on with the question.
  function clave(out, sigue) {
    out.innerHTML = '<div class="aiout exia-k"><p><b>Hace falta una clave de Anthropic.</b> Se pone una sola vez y sirve para toda la app.</p>' +
      '<p class="muted small">Se crea en <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a> → «Create Key». Queda solo en este teléfono, y cada explicación cuesta una fracción de centavo.</p>' +
      '<input type="password" class="exia-i" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Clave de Anthropic" placeholder="sk-ant-…">' +
      '<div class="row"><button type="button" class="btn exia-s">Guardar y explicar</button><button type="button" class="tab exia-n">Ahora no</button></div></div>';
    var i = out.querySelector(".exia-i");
    out.querySelector(".exia-n").onclick = function () { out.innerHTML = ""; };
    out.querySelector(".exia-s").onclick = function () {
      if (!String(i.value || "").trim()) { i.focus(); return; }
      H.save(i.value); sigue();
    };
  }

  function pide(b, out, x) {
    if (!H.key()) return clave(out, function () { pide(b, out, x); });
    b.disabled = true;
    out.innerHTML = '<p class="muted small">⏳ Preguntándole a la IA…</p>';
    H.ask(x, function (html, ok) {
      if (!out.isConnected) return;
      out.innerHTML = html;
      if (!ok) b.disabled = false;
      try { out.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) { /* */ }
    });
  }

  if (doc) doc.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-exia]") : null, x = b && X[+b.getAttribute("data-exia")];
    if (!b || !x || !H) return;
    e.preventDefault(); e.stopPropagation();
    pide(b, b.parentNode.querySelector(".exia-o"), x);
  }, true);

  var api = { boton: boton, clave: clave, attach: function (h) { H = h; } };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Explicame = api;
})(typeof window !== "undefined" ? window : globalThis);
