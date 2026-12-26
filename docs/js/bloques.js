/*
 * «Más ejercicios»: seguir con el mismo bloque al terminar una ronda.
 *
 * La práctica obligatoria de la semana usa 28 de sus 110 ejercicios.  El
 * resto estaba detrás de un «Otra ronda igual» chico, sin decir cuántos
 * quedaban ni de qué.  Acá, al final de cada ronda de la semana: diez más del
 * bloque de la lección que más tocó esa ronda, y los otros bloques con lo que
 * les queda sin hacer.
 *
 *   Bloques.cuenta(week, only)   { of, left, list: [{ i, h, of, left }] }
 *   Bloques.sinHacer(week, only) cuántos quedan (el camino de la semana)
 *   Bloques.build(week, i, o)    diez del bloque i (null: de toda la semana)
 *   Bloques.de(items, week)      el bloque que más aparece en una ronda
 *   Bloques.html(round, only)    lo que va en la pantalla del final
 *
 * De qué bloque es un ejercicio lo dice Reglas.ruleOf; el que no se sabe
 * entra solo en «de toda la semana».  Con los del curso van los del Taller
 * que son de ese bloque.  Sin hacer: ni tarjeta ni reconocido.
 */
(function (root) {
  "use strict";
  var N = 10, H = {};
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  function init(h) { H = h; }
  function state() { return H.state(); }
  function semana(week) { return H.course().weeks[week - 1]; }
  function oye(it) { return it.type === "listen" || it.type === "dictation"; }
  function hecho(it) { var s = state(); return !!((s.cards || {})[it.id] || (s.recog || {})[it.id]); }
  function bloque(it, week) {
    if (it.src === "taller") { var t = /^(\d+)\.(\d+)$/.exec(it.bl || ""); return t && +t[1] === week ? +t[2] : null; }
    var r = root.Reglas && root.Reglas.ruleOf(it), p = r && root.Reglas.parse(r);
    return p && p.week === week ? p.i : null;
  }
  // only: the exercises of the lessons already read (partItems of app.js)
  function propios(week, only) {
    var w = semana(week), map = H.map();
    var l = ((w && w.items) || []).filter(function (id) { return !only || only[id]; }).map(function (id) { return map[id]; });
    // with the lesson read, what that block has in the Taller too (taller.js)
    if (root.Taller && w && (w.items || []).every(function (id) { return !only || only[id]; })) l = l.concat(root.Taller.deSemana(week));
    return l.filter(function (it) { return it && !(state().silent && oye(it)); });
  }
  function cuenta(week, only) {
    var its = propios(week, only), by = {}, out = { of: its.length, left: 0, list: [] };
    its.forEach(function (it) {
      var i = bloque(it, week), nuevo = !hecho(it);
      if (nuevo) out.left++;
      if (i == null) return;
      var b = by[i] || (by[i] = { i: i, h: (semana(week).lesson.blocks[i] || {}).h || "", of: 0, left: 0 });
      b.of++; if (nuevo) b.left++;
    });
    out.list = Object.keys(by).map(function (k) { return by[k]; }).filter(function (b) { return b.h && b.of >= 3; }).sort(function (a, b) { return a.i - b.i; });
    return out;
  }
  function sinHacer(week, only) { return propios(week, only).filter(function (it) { return !hecho(it); }).length; }
  function build(week, i, only) {
    var D = root.Drills, own = propios(week, only), its = i == null ? own : own.filter(function (it) { return bloque(it, week) === i; });
    // first the ones never done; and written ones as well, not only the easy ones to choose
    var l = D.pickFresh(its, N, state());
    return root.Rondas.order(D.firstRecognize(l, state(), week, own));
  }
  // The block most of a round was about, when it is clear.
  function de(items, week) {
    var by = {}, map = H.map();
    (items || []).forEach(function (it) {
      var i = it ? bloque(map[it.id] || it, week) : null;
      if (i != null) by[i] = (by[i] || 0) + 1;
    });
    var k = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; })[0];
    return k != null && by[k] >= 2 ? +k : null;
  }

  var KINDS = { practica: 1, round: 1, mas: 1, debil: 1, domina: 1 };
  function va(round) { var w = round && KINDS[round.kind] && semana(round.week); return !!(w && !w.boss && w.lesson); }
  function quedan(b) { return b.left ? b.left + " sin hacer" : "ya los viste: repaso"; }
  function html(round, only) {
    if (!va(round)) return "";
    var c = cuenta(round.week, only), pedido = round.kind === "mas" && round.arg !== "" && round.arg != null ? +round.arg : null;
    var i = pedido != null ? pedido : round.kind === "mas" ? null : de((round.items || []).slice(0, round.n || 99), round.week);
    var b = c.list.filter(function (x) { return x.i === i; })[0], frase = "Seguir con este bloque", lang = esc(H.lang());
    // that block is all done: the next one with something left
    if (b && !b.left) {
      var sig = c.list.filter(function (x) { return x.left && x.i > b.i; })[0] || c.list.filter(function (x) { return x.left; })[0];
      if (sig) { b = sig; frase = "✓ Ese bloque está. El que sigue"; }
    }
    var otros = c.list.filter(function (x) { return x !== b; });
    var nombre = function (x) { return '<span lang="' + lang + '">' + esc(x.h) + "</span>"; };
    if (!c.of) return "";
    return '<div class="masbl"><h3>Más ejercicios de esta semana</h3>' +
      (b ? '<button class="btn wide' + (round.kind === "mas" ? "" : " ghost") + '" data-mas="' + b.i + '"><small>' + frase + " · " + quedan(b) + "</small> " + nombre(b) + " →</button>" : "") +
      '<button class="btn wide' + (b || round.kind !== "mas" ? " ghost" : "") + '" data-mas=""><small>De toda la semana · ' + quedan(c) + "</small> Diez más, mezclados →</button>" +
      (otros.length ? '<details class="masotros"><summary>Elegir otro bloque</summary><div class="masbl-l">' + otros.map(function (x) {
        return '<button class="btn ghost wide" data-mas="' + x.i + '"><small>' + quedan(x) + "</small> " + nombre(x) + "</button>";
      }).join("") + "</div></details>" : "") + "</div>";
  }
  function nombre(week, i) { var b = i == null || i === "" ? null : semana(week).lesson.blocks[+i]; return b ? b.h : ""; }

  var api = { N: N, init: init, cuenta: cuenta, sinHacer: sinHacer, build: build, de: de, html: html, va: va, nombre: nombre };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Bloques = api;
})(typeof window !== "undefined" ? window : globalThis);
