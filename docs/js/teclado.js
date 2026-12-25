/*
 * El teclado de la app: las respuestas en la lengua del curso se escriben
 * con un teclado propio, en pantalla, con la distribución de esa lengua.
 *
 * Por qué: una página web no puede elegir el idioma del teclado del
 * teléfono.  Chrome en Android no le pasa al teclado el «lang» del campo
 * (EditorInfo.hintLocales: lo ponen las apps nativas como Duolingo, nunca
 * Chrome) y Safari en el iPhone tampoco; entonces Gboard sigue en
 * castellano y autocorrige «sono» en «sonó».  El teclado propio no depende
 * del teléfono: QWERTY, con una fila arriba de à è ì ò ù, de ã ç õ o de ä ö ü ß
 * (LANG.ui.kbRows y LANG.ui.keys del paquete), sin autocorrector.
 *
 * Cómo: app.js marca con Teclado.mark() cada caja donde el alumno escribe
 * en la lengua del curso; con el teclado de la app, la caja lleva
 * inputmode="none" (el del teléfono no se abre) y al tomar el foco aparece
 * este.  Solo en pantallas táctiles: con mouse y teclado físico, nada.
 * Como el del teléfono: la letra tocada se ve en un globito; una vocal (o la
 * c, la s) mantenida abre sus acentos y se elige deslizando; dos toques en ⇧
 * dejan la mayúscula fija; el dedo que se desliza por la barra de espacio
 * mueve el cursor; ⌫ mantenida borra letras y después palabras enteras.
 * El botón ⌨️ pasa al teclado del teléfono, y en la fila de acentos de
 * cada ejercicio hay uno para volver.  La elección queda en este teléfono
 * («c1.kb2»: app | phone), para todos los idiomas.  «c1.kb2» y no «c1.kb»:
 * hasta la v3.11 el botón ⌨️ parecía el «ocultar» de Gboard y dejaba
 * elegido el teclado del teléfono sin querer; esa elección no se hereda.
 */
(function (root) {
  "use strict";

  var KEY = "c1.kb2";
  var doc = root.document;

  function mode() { try { return root.localStorage.getItem(KEY) || "app"; } catch (e) { return "app"; } }
  function setMode(m) { try { root.localStorage.setItem(KEY, m === "phone" ? "phone" : "app"); } catch (e) { /* sin almacenamiento */ } }
  // a phone or a tablet: a finger is the main pointer, or there is a touch
  // screen and no mouse (some phones report the pen or a cover as «fine»)
  function touch() {
    var mm = function (q) { return !!(root.matchMedia && root.matchMedia(q).matches); };
    if (mm("(pointer: coarse)")) return true;
    var nav = root.navigator || {};
    return (nav.maxTouchPoints > 0 || mm("(any-pointer: coarse)")) && mm("(hover: none)");
  }
  // ¿Se usa el teclado de la app en este momento?
  // (a language with another alphabet shows it with a mouse too: LANG.ui.kbAlways)
  function wanted() { return touch() || !!ui().kbAlways; }
  function active() { return wanted() && mode() === "app"; }

  function ui() { return (root.LANG && root.LANG.ui) || {}; }
  // Las filas de letras y lo que falta de las teclas especiales (las que no están en las filas).
  function layout() {
    var rows = ui().kbRows || ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
    var inRows = rows.join("");
    var extra = (ui().keys || []).filter(function (c) { return c.length === 1 && inRows.indexOf(c) < 0 && c !== "'" && c !== "-"; });
    return { rows: rows, extra: extra };
  }
  var SYMBOLS = ["1234567890", "-/:;()€&@\"", ".,?!'¿¡"];

  /* La caja de una respuesta en la lengua del curso. */
  function mark(el) {
    el.setAttribute("data-kb", "1");
    if (active()) el.setAttribute("inputmode", "none");
    else if (el.getAttribute("inputmode") === "none") el.removeAttribute("inputmode");
  }
  function marked(el) { return !!(el && el.getAttribute && el.getAttribute("data-kb") === "1"); }
  function remark() { Array.prototype.forEach.call(doc.querySelectorAll("[data-kb='1']"), mark); }

  var panel = null, target = null, shift = false, fija = false, shiftAt = 0, pop = null, hold = null, espacio = null, layer = "abc", hideTimer = null, lastBox = null, chip = null;

  /* With the phone's keyboard: a button to bring the app's one back, on top
     of the screen (the phone's keyboard covers the bottom), while an answer
     box has the focus.  Every screen has it, not only the ones with a row of
     accents. */
  function showChip() {
    if (!chip) {
      chip = doc.createElement("button");
      chip.type = "button";
      chip.id = "kbchip";
      chip.className = "kbchip";
      chip.setAttribute("data-kbapp", "1");
      chip.textContent = "⌨️ Teclado de la app";
      doc.body.appendChild(chip);
    }
    chip.hidden = false;
  }
  function hideChip() { if (chip) chip.hidden = true; }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // The letters a key hides: a → à á â ã, those of the language first in its own row
  function sinSigno(c) { return c === "ß" ? "s" : c === "ς" ? "σ" : c.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function variantes(ch) {
    var b = sinSigno(ch); if (ch.toLowerCase() !== b) return [];
    return (ui().keys || []).filter(function (c) { return c.length === 1 && c !== b && sinSigno(c) === b; }).map(function (c) { return ch !== b && c !== "ß" ? c.toUpperCase() : c; });
  }
  function buzz(n) { try { if (touch() && root.navigator.vibrate) root.navigator.vibrate(n || 6); } catch (e) { /* */ } }
  function key(ch, cls, label, title) {
    return '<button type="button" class="kbk' + (cls ? " " + cls : "") + '" data-k="' + esc(ch) + '"' +
      (title ? ' aria-label="' + esc(title) + '"' : "") + ">" + esc(label || ch) + "</button>";
  }
  function draw() {
    var L = layout(), rows = layer === "abc" ? L.rows : SYMBOLS;
    // the way to the phone's keyboard says what it does (the ⌨️ of before
    // looked like Gboard's «hide the keyboard» and was pressed for that)
    var html = '<div class="kbtop"><span class="kbflechas">' + key("left", "kbmini", "◀", "cursor a la izquierda") + key("right", "kbmini", "▶", "cursor a la derecha") + '</span><button type="button" class="kblink" data-k="phone">' +
      (touch() ? "Usar el teclado del teléfono" : "Ocultar: escribo con mi teclado") + "</button></div>";
    if (layer === "abc" && L.extra.length) {
      html += '<div class="kbrow kbextra">' + L.extra.map(function (c) { return key(shift && c !== "ß" ? c.toUpperCase() : c); }).join("") + "</div>";
    }
    rows.forEach(function (r, i) {
      // ß has no capital on the keyboard («SS» is two letters): it stays.
      var keys = r.split("").map(function (c) { return key(shift && layer === "abc" && c !== "ß" ? c.toUpperCase() : c); }).join("");
      if (i === rows.length - 1) {
        keys = (layer === "abc" ? key("shift", "kbmod" + (shift ? " on" : ""), fija ? "⇪" : "⇧", fija ? "mayúscula fija" : "mayúscula") : key("abc", "kbmod", "abc", "letras")) +
               keys + key("back", "kbmod", "⌫", "borrar");
      }
      html += '<div class="kbrow">' + keys + "</div>";
    });
    // the most used punctuation at hand, without going to 123: , and . around
    // the space, ? and the apostrophe or hyphen of the language (l'uomo, fala-se)
    var ks = ui().keys || [], mark = ks.indexOf("'") >= 0 ? "'" : ks.indexOf("-") >= 0 ? "-" : "";
    html += '<div class="kbrow">' +
      key("hide", "kbmod", "▾", "ocultar el teclado") +
      (layer === "abc" ? key("123", "kbmod", "123", "números y signos") : key("abc", "kbmod", "abc", "letras")) +
      (layer === "abc" ? key(",", "kbpunct") + (mark ? key(mark, "kbpunct") : "") : "") +
      key(" ", "kbspace", (root.LANG && root.LANG.name) || "espacio", "espacio") +
      (layer === "abc" ? key(".", "kbpunct") + key(ui().kbQuestion || "?", "kbpunct") : "") +
      key("enter", "kbmod kbenter", "↵", "enviar") + "</div>";
    panel.innerHTML = html;
    if (pop) panel.appendChild(pop);
  }
  function ensure() {
    if (panel) return;
    panel = doc.createElement("div");
    panel.id = "kbapp";
    panel.className = "kbapp";
    panel.setAttribute("role", "group");
    panel.setAttribute("aria-label", "teclado");
    panel.hidden = true;
    doc.body.appendChild(panel);
    // The keys never take the focus: the caret stays in the answer box.
    // A key writes when the finger touches it (pointerdown), not on «click»:
    // typing fast with two thumbs, the next finger lands before the last one
    // lifts, and the browser drops those clicks (half the letters were lost).
    // A touch between two keys goes to the nearest one.
    panel.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      var b = keyAt(e);
      if (!b || !target) return;
      lastDown = Date.now();
      try { panel.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      suelta();                                   // the finger before this one, if it is still down
      flash(b); buzz();
      var k = b.getAttribute("data-k");
      // the space bar writes when it is let go: slid, it moves the caret
      if (k === " ") { espacio = { id: e.pointerId, x: e.clientX, movio: false }; return; }
      // (typing may draw the keys again, and the finger goes on over the panel)
      if (k.length === 1) { var caja = b.getBoundingClientRect(); globo(caja, k); espera(caja, k, e); }
      press(k);
      if (k === "back") repeatBack();
    });
    panel.addEventListener("pointermove", function (e) {
      if (espacio && espacio.id === e.pointerId) {
        var paso = Math.trunc((e.clientX - espacio.x) / 11);
        if (paso) { espacio.movio = true; espacio.x += paso * 11; mueve(paso); }
      } else if (hold && hold.abierto && hold.id === e.pointerId) marca(e.clientX);
    });
    ["pointerup", "pointercancel"].forEach(function (t) { panel.addEventListener(t, function (e) {
      stopRepeat();
      if (espacio && espacio.id === e.pointerId || hold && hold.id === e.pointerId) suelta(t === "pointercancel");
      else globo(null);
    }); });
    panel.addEventListener("pointerleave", stopRepeat);
    panel.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    panel.addEventListener("mousedown", function (e) { e.preventDefault(); });
    // a click without a pointerdown before it (a screen reader, a test): the key too
    panel.addEventListener("click", function (e) {
      if (Date.now() - lastDown < 800) return;
      var b = e.target.closest ? e.target.closest("[data-k]") : null;
      if (!b || !target) return;
      press(b.getAttribute("data-k"));
    });
  }
  var lastDown = 0, repeatTimer = null, swallowUntil = 0;
  if (doc) doc.addEventListener("click", function (e) {
    if (Date.now() < swallowUntil && !(panel && panel.contains(e.target))) { e.preventDefault(); e.stopPropagation(); swallowUntil = 0; }
  }, true);
  function keyAt(e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-k]") : null;
    if (b && panel.contains(b)) return b;
    var best = null, bd = 18 * 18;
    Array.prototype.forEach.call(panel.querySelectorAll("[data-k]"), function (k) {
      var r = k.getBoundingClientRect();
      var dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      if (dx * dx + dy * dy < bd) { bd = dx * dx + dy * dy; best = k; }
    });
    return best;
  }
  /* The finger is up (or another one came down): what was waiting for it. */
  function suelta(nada) {
    var h = hold, s = espacio;
    hold = null; espacio = null; globo(null);
    if (s && !s.movio && !nada && target) press(" ");
    if (h) {
      clearTimeout(h.t);
      if (h.abierto && !nada && target && h.o[h.i] !== h.k) { back(target); insert(target, h.o[h.i]); keepVisible(); }
    }
  }
  function mueve(n) {
    if (!target) return;
    var p = target.selectionStart == null ? target.value.length : target.selectionStart, q = Math.max(0, Math.min(target.value.length, p + n));
    try { target.setSelectionRange(q, q); } catch (e) { /* */ }
  }
  // The letter over the finger
  function globo(b, k) {
    if (!pop) { pop = doc.createElement("div"); pop.className = "kbpop"; pop.setAttribute("aria-hidden", "true"); panel.appendChild(pop); }
    if (!b || !touch()) { pop.hidden = true; return; }
    pone(b, [k], 0);
  }
  function pone(r, o, i) {
    var p = panel.getBoundingClientRect(), w = Math.max(44, r.width + 10);
    if (pop.parentNode !== panel) panel.appendChild(pop);           // (drawing the keys again takes it off)
    pop.className = "kbpop" + (o.length > 1 ? " varios" : "");
    pop.innerHTML = o.map(function (c, j) { return '<span class="' + (j === i ? "on" : "") + '" style="width:' + w + 'px">' + esc(c) + "</span>"; }).join("");
    pop.hidden = false;
    var x = Math.max(4, Math.min(p.width - w * o.length - 4, r.left - p.left + r.width / 2 - w * (i + 0.5)));
    pop.style.left = x + "px"; pop.style.top = r.top - p.top - 58 + "px";
    return { x: p.left + x, w: w };
  }
  // A letter held down: its accents
  function espera(b, k, e) {
    var v = variantes(k);
    hold = { id: e.pointerId, k: k, o: v.concat(k), i: 0, abierto: false, t: 0 };
    if (!v.length) return;
    hold.t = setTimeout(function () {
      if (!hold || !target) return;
      hold.abierto = true; buzz(12);
      var g = pone(b, hold.o, 0); hold.x = g.x; hold.w = g.w; hold.x0 = e.clientX;
    }, 330);
  }
  function marca(x) {
    var i = Math.max(0, Math.min(hold.o.length - 1, Math.floor((x - hold.x) / hold.w)));
    if (Math.abs(x - hold.x0) < 10) i = 0;
    if (i === hold.i) return;
    hold.i = i; [].forEach.call(pop.children, function (s, j) { s.className = j === i ? "on" : ""; });
  }
  // the pressed look, also when the press was not on the key itself
  function flash(b) { b.classList.add("down"); setTimeout(function () { b.classList.remove("down"); }, 110); }
  // ⌫ held down keeps erasing, as on the phone's keyboard
  function repeatBack() {
    stopRepeat();
    var n = 0;
    repeatTimer = setTimeout(function step() {
      if (!target) return;
      // letters first; held longer, whole words
      if (++n > 14) backWord(target); else press("back");
      repeatTimer = setTimeout(step, n > 14 ? 190 : 70);
    }, 400);
  }
  function stopRepeat() { clearTimeout(repeatTimer); repeatTimer = null; }

  function fire(el, type) {
    var ev;
    try { ev = new root.Event(type, { bubbles: true }); } catch (e) { ev = doc.createEvent("Event"); ev.initEvent(type, true, true); }
    el.dispatchEvent(ev);
  }
  function insert(el, txt) {
    var st = el.selectionStart == null ? el.value.length : el.selectionStart;
    var en = el.selectionEnd == null ? st : el.selectionEnd;
    el.value = el.value.slice(0, st) + txt + el.value.slice(en);
    try { el.setSelectionRange(st + txt.length, st + txt.length); } catch (e) { /* */ }
    fire(el, "input");
  }
  function back(el) {
    var st = el.selectionStart == null ? el.value.length : el.selectionStart;
    var en = el.selectionEnd == null ? st : el.selectionEnd;
    if (en > st) el.value = el.value.slice(0, st) + el.value.slice(en);
    else if (st > 0) { el.value = el.value.slice(0, st - 1) + el.value.slice(st); st--; }
    try { el.setSelectionRange(st, st); } catch (e) { /* */ }
    fire(el, "input");
  }
  function backWord(el) {
    var st = el.selectionStart == null ? el.value.length : el.selectionStart, a = el.value.slice(0, st).replace(/\S+\s*$|\s+$/, "");
    if (a.length === st) return;
    el.value = a + el.value.slice(st);
    try { el.setSelectionRange(a.length, a.length); } catch (e) { /* */ }
    fire(el, "input"); keepVisible();
  }
  // A whole sentence starts with a capital: the first letter comes with it.
  function mayuscula(el) { return /^sentences$/.test(el.getAttribute("autocapitalize") || "") && !fija && /(^|[.!?…]\s+)$/.test(el.value.slice(0, el.selectionStart == null ? el.value.length : el.selectionStart)); }
  function press(k) {
    var el = target;
    if (k === "shift") {
      var ya = Date.now(), dos = ya - shiftAt < 380;
      shiftAt = ya;
      if (fija) { fija = false; shift = false; } else if (dos) { fija = true; shift = true; } else shift = !shift;
      draw(); return;
    }
    if (k === "left" || k === "right") { mueve(k === "left" ? -1 : 1); return; }
    if (k === "123" || k === "abc") { layer = k === "123" ? "sym" : "abc"; draw(); return; }
    if (k === "back") { back(el); keepVisible(); return; }
    if (k === "phone") { usePhone(); return; }
    if (k === "hide") {
      // the keyboard goes away under the finger: the click that follows the
      // touch would land on what was below (the tab bar) and leave the
      // exercise; that click is swallowed
      swallowUntil = Date.now() + 600;
      var h = target; hide(); if (h) h.blur(); return;
    }
    if (k === "enter") {
      var ev;
      try { ev = new root.KeyboardEvent("keydown", { key: "Enter", code: "Enter", bubbles: true, cancelable: true }); }
      catch (e) { ev = doc.createEvent("Event"); ev.initEvent("keydown", true, true); ev.key = "Enter"; }
      el.dispatchEvent(ev);
      // the screen did not take the Enter (a long text): a new line, as the phone's keyboard does
      if (!ev.defaultPrevented && el.tagName === "TEXTAREA" && doc.body.contains(el)) insert(el, "\n");
      return;
    }
    insert(el, k);
    var s = fija || mayuscula(el);
    if (shift !== s) { shift = s; draw(); }
    keepVisible();
  }
  // The box stays above the keyboard while it is written in: a box that
  // grows with the text (or a page that moved) would go under the keys.
  function keepVisible() {
    if (!panel || panel.hidden || !target) return;
    root.requestAnimationFrame(function () {
      if (!target || panel.hidden) return;
      var r = target.getBoundingClientRect(), top = panel.getBoundingClientRect().top;
      var gap = 12;
      if (r.bottom > top - gap) root.scrollBy(0, r.bottom - top + gap);
      else if (r.top < gap) root.scrollBy(0, r.top - gap);
    });
  }

  function show(el) {
    ensure();
    clearTimeout(hideTimer);
    target = el;
    if (panel.hidden || !el.value) { fija = false; shift = mayuscula(el); layer = "abc"; draw(); panel.hidden = false; }
    doc.body.classList.add("kb-open");
    // the box and its button above the keyboard
    root.requestAnimationFrame(function () {
      try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { /* */ }
    });
  }
  function hide() {
    if (!panel) return;
    suelta(true);
    panel.hidden = true;
    target = null;
    stopRepeat();
    doc.body.classList.remove("kb-open");
  }
  // A new question re-renders the screen: the box leaves and another one
  // takes the focus right away; the keyboard does not blink in between.
  function hideSoon() { clearTimeout(hideTimer); hideTimer = setTimeout(hide, 120); }

  // Al teclado del teléfono, desde la caja que se estaba escribiendo.
  function usePhone() {
    var el = target;
    setMode("phone");
    hide();
    remark();
    if (el) { el.blur(); setTimeout(function () { el.focus(); }, 60); }
  }
  // Al teclado de la app: la caja que se estaba escribiendo (o la última)
  // vuelve a tomar el foco, ahora sin el teclado del teléfono.
  function useApp() {
    setMode("app");
    remark();
    var el = marked(doc.activeElement) ? doc.activeElement : lastBox && doc.body.contains(lastBox) ? lastBox : null;
    if (el && active()) { el.blur(); setTimeout(function () { el.focus(); }, 60); }
  }

  /* A physical keyboard without the letters of the language (Greek on a
     Spanish keyboard): LANG.ui.kbMap says which letter each key writes (the
     layout of that language: a → α, s → σ, w → ς…) and LANG.ui.kbDead the
     key of the accent (; or ´, then the vowel: ;a → ά).  A keyboard that
     already writes the language sends its own letters, which are not in
     the map: nothing changes for it. */
  var dead = false;
  function physical(e) {
    var map = ui().kbMap, el = e.target;
    if (!map || !marked(el) || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    var k = e.key, dk = ui().kbDead || { on: [], to: {} };
    if (k === "Shift" || k === "CapsLock") return;
    if (dk.on.indexOf(k) >= 0 && !dead) { dead = true; e.preventDefault(); return; }
    if (!k || k.length !== 1) {
      // Enter, Backspace… after the accent key: the key was a question mark
      if (dead) { dead = false; if (k === "Enter" || k === "Tab") insert(el, map["?"] || ";"); }
      return;
    }
    var low = k.toLowerCase(), ch = map[low] != null ? map[low] : map[k] != null ? map[k] : null;
    if (ch != null && k !== low && ch.toUpperCase() !== ch) ch = ch === "ς" ? "Σ" : ch.toUpperCase();
    if (dead) {
      dead = false;
      var base = ch != null ? ch : k;
      if (dk.to[base]) { e.preventDefault(); insert(el, dk.to[base]); return; }
      insert(el, map["?"] || ";");               // not a vowel: the key was a question mark
    }
    if (ch == null) return;
    e.preventDefault();
    insert(el, ch);
  }
  if (doc && doc.addEventListener) {
    doc.addEventListener("keydown", physical, true);
    doc.addEventListener("focusout", function () { dead = false; });
  }

  if (doc && doc.addEventListener) {
    doc.addEventListener("focusin", function (e) {
      var el = e.target;
      // a box the app drew and focused before marking it (a screen that
      // draws itself and takes the focus in one go): marked now, and given
      // the focus again so that the phone's keyboard that started to open closes
      if (!marked(el) && api.qualify && el && el.tagName && api.qualify(el)) {
        mark(el);
        if (active()) { el.blur(); setTimeout(function () { el.focus(); }, 30); return; }
      }
      if (marked(el)) lastBox = el;
      if (marked(el) && active()) { hideChip(); show(el); }
      else {
        if (panel && !panel.contains(el)) hideSoon();
        if (marked(el) && wanted()) showChip(); else if (!(chip && chip.contains(el))) hideChip();
      }
    });
    doc.addEventListener("focusout", function (e) {
      if (target && e.target === target) hideSoon();
      if (chip && marked(e.target)) setTimeout(function () { if (!marked(doc.activeElement)) hideChip(); }, 150);
    });
    // the button that brings the app's keyboard back (in the accents row):
    // tapping it does not take the focus away from the box
    doc.addEventListener("mousedown", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-kbapp]")) e.preventDefault();
    });
    doc.addEventListener("pointerdown", function (e) {
      if (e.target && e.target.closest && e.target.closest("[data-kbapp]")) e.preventDefault();
    });
    doc.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-kbapp]") : null;
      if (b) { e.preventDefault(); hideChip(); useApp(); }
    });
  }

  // api.qualify(el): app.js says which boxes are answers in the language of the course
  var api = { qualify: null, keep: keepVisible, mark: mark, active: active, wanted: wanted, mode: mode, setMode: function (m) { setMode(m); remark(); if (!active()) hide(); },
              touch: touch, layout: layout, useApp: useApp, usePhone: usePhone, press: press, show: show, hide: hide,
              isOpen: function () { return !!(panel && !panel.hidden); } };
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Teclado = api;
})(typeof window !== "undefined" ? window : globalThis);
