/*
 * Leer con colores (4.0): lo que más se confunde en cada idioma, siempre del
 * mismo color.  En alemán y en griego, el género de cada sustantivo; en
 * italiano y en portugués, los dos pasados (lo que pasó y terminó, lo que
 * venía pasando).  Cada color va con una forma (■ ● ▲ ◆), para no depender
 * de él, y se apaga con un botón (state.color === false).
 *
 * El idioma pone la regla en su rules.js, LANG.rules.color:
 *
 *   { nombre, desde(state), marcas(texto) → [{ at, len, c, why }], ley: [[c, nombre]] }
 *
 *   c: "m", "f", "n" o "pl" (género); "ter" o "dur" (pasado)
 *   why: por qué va así, en una línea (para la palabra que se toca)
 *
 * La norma: lo que no es seguro no se pinta.  Y nunca en una pregunta sin
 * contestar: solo en lo que se lee y en lo ya contestado.
 *
 *   Colores.pasados({...})   la regla de los dos pasados, con el conjugador
 *   Colores.caso(...)        para armar el «por qué» de un caso
 */
(function (root) {
  "use strict";

  var H = null;
  function regla() { return ((root.LANG || {}).rules || {}).color || null; }
  function hay(state) { var R = regla(); return !!(R && (!R.desde || R.desde(state))); }
  function prendido(state) { return hay(state) && state.color !== false; }

  /* ------------------------------------------------------ los dos pasados */

  /* o: { imperf, perf: tense names of Conj; pres: the present; aux: [forms],
     auxNo: [forms], medio: words that can go between, desde } */
  function pasados(o) {
    var T = null;
    function tabla() {
      if (T) return T;
      var C = root.Conj, F = root.Freq, inf = {}, form = {}, pres = {}, part = {}, D = (F && F.data && F.data()) || {}, lemmas = D.lemmi || {}, formas = D.forme || {}, AX = {};
      if (!C) return null;
      Object.keys(C.VERBS).forEach(function (v) { inf[v] = 1; });
      Object.keys(lemmas).forEach(function (v) { if (/v/.test(lemmas[v][3]) && o.inf.test(v)) inf[v] = 1; });
      (((root.Banca && root.Banca.bank && root.Banca.bank()) || {}).verbs || []).forEach(function (b) { if (o.inf.test(b[0])) { inf[b[0]] = 1; AX[b[0]] = b[2]; } });
      var forms = function (v, t) { try { return [].concat(C.conjugate(v, t)).filter(Boolean).map(function (x) { return String(x).toLowerCase().split(/\s+/).pop(); }); } catch (e) { return []; } };
      Object.keys(inf).forEach(function (v) {
        // a verb the conjugator does not have is a regular one, only for this table
        var nuevo = !C.VERBS[v] && C.register && C.register(v, { aux: AX[v] });
        try { uno(v); } finally { if (nuevo) delete C.VERBS[v]; }
      });
      function otra(f) { var l = formas[f]; l = Array.isArray(l) ? l[0] : l; return !!(l && !inf[l] && lemmas[l] && !/v/.test(lemmas[l][3])); }
      function uno(v) {
        [o.pres].concat(o.otros || []).forEach(function (t) { forms(v, t).forEach(function (f) { pres[f] = 1; }); });
        forms(v, o.imperf).forEach(function (f) { form[f] = form[f] && form[f] !== "dur" ? "?" : "dur"; });
        forms(v, o.perf).forEach(function (f) { form[f] = form[f] && form[f] !== "ter" ? "?" : "ter"; });
        if (!o.aux) return;
        try {
          var p = String(C.participle(v)), ax = C.auxiliary(v), stem = p.replace(/o$/, "");
          (/o$/.test(p) ? ["o", "a", "i", "e"] : [""]).forEach(function (e) { part[stem + e] = (part[stem + e] || "") + "|" + ax; });
        } catch (e) { /* a verb without a participle */ }
      }
      // a form that is also a present, or another word of the language: not sure
      Object.keys(form).forEach(function (f) { if (form[f] === "?" || pres[f] || (part[f] && !(o.si || {})[f]) || (o.fuera && o.fuera.test(f)) || f.length < 2 || (lemmas[f] && !/v/.test(lemmas[f][3])) || otra(f) || (o.no || {})[f]) delete form[f]; });
      Object.keys(o.si || {}).forEach(function (f) { form[f] = o.si[f]; });
      return (T = { form: form, part: part, full: Object.keys(lemmas).length > 0 });
    }
    function marcas(texto) {
      var t = tabla(), out = [], ws = [], m, re = /[A-Za-zÀ-ÖØ-öø-ÿ]+/g;
      if (!t) return out;
      while ((m = re.exec(texto))) ws.push({ w: m[0].toLowerCase(), at: m.index, end: m.index + m[0].length, cap: /^[A-ZÀ-Ö]/.test(m[0]) });
      // the participle that goes with an auxiliary, over «già», «non», «sempre»…
      var pp = function (i) {
        for (var j = i + 1; j < ws.length && j <= i + 3; j++) {
          if (/[.,;:!?…«»"]/.test(texto.slice(ws[j - 1].end, ws[j].at))) return -1;
          if (t.part[ws[j].w]) return j;
          if (!(o.medio || {})[ws[j].w]) return -1;
        }
        return -1;
      };
      for (var i = 0; i < ws.length; i++) {
        var w = ws[i], j;
        // a name in the middle of a sentence is not a verb (Maria, Eva)
        if (w.cap && i && !/[.!?…:«»"“”\n–—-]\s*$/.test(texto.slice(0, w.at).slice(-3))) continue;
        if (o.aux && o.aux[w.w]) {
          j = pp(i);
          if (j > 0) {
            var es = o.aux[w.w] === "essere", refl = i && (o.refl || {})[ws[i - 1].w];
            if (!es || refl || /essere|both/.test(t.part[ws[j].w])) { out.push({ at: w.at, len: ws[j].end - w.at, c: "ter", w: texto.slice(w.at, ws[j].end) }); i = j; }
          }
          continue;
        }
        var c = t.form[w.w];
        if (!c) continue;
        // «aveva mangiato», «tinha feito»: an earlier past, neither of the two
        if ((o.antes || {})[w.w] && (o.aux ? pp(i) > 0 : ws[i + 1] && (o.pp || /$^/).test(ws[i + 1].w))) { i++; continue; }
        out.push({ at: w.at, len: w.end - w.at, c: c, w: texto.slice(w.at, w.end) });
      }
      out.forEach(function (x) { x.why = o.why[x.c]; });
      return out;
    }
    return { nombre: "Pasados", desde: function (st) { return (st.unlocked || 1) >= o.semana; }, marcas: marcas,
             ley: [["ter", "pasó y terminó"], ["dur", "venía pasando"]], reset: function () { T = null; } };
  }

  /* -------------------------------------------------------------- pintar */

  /* The words of a reading are one <span class="w"> each, in order, joined
     by a space: the marks of the paragraph go to its words. */
  function lectura(raiz, state) {
    var R = regla(), n = 0;
    if (!R || !raiz) return 0;
    Array.prototype.forEach.call(raiz.querySelectorAll(".text:not(.hunt) p"), function (p) {
      var ws = Array.prototype.slice.call(p.querySelectorAll(".w")), t = "", pos = [];
      ws.forEach(function (w) { w.className = w.className.replace(/ ?\bco-\w+/g, ""); w.removeAttribute("data-why"); pos.push(t.length); t += w.textContent + " "; });
      if (!prendido(state)) return;
      R.marcas(t).forEach(function (m) {
        ws.forEach(function (w, i) {
          var a = pos[i], b = a + w.textContent.length;
          if (a < m.at + m.len && b > m.at) { w.className += " co-" + m.c; if (m.why) w.setAttribute("data-why", m.why); w.setAttribute("data-cw", m.w || t.slice(m.at, m.at + m.len)); n++; }
        });
      });
    });
    return n;
  }
  function barra(state) {
    if (!hay(state)) return "";
    var R = regla(), on = prendido(state);
    return '<div class="colores"><button class="switch" id="colorsw" role="switch" aria-checked="' + on + '"><i></i>' + R.nombre + " con color</button>" +
      (on ? '<p class="ley">' + R.ley.map(function (l) { return '<span class="co-' + l[0] + '">' + l[1] + "</span>"; }).join("") + "</p>" : "") + "</div>";
  }

  var api = { pasados: pasados, regla: regla, hay: hay, prendido: prendido, lectura: lectura, barra: barra, attach: function (h) { H = h; }, host: function () { return H; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Colores = api;
})(typeof window !== "undefined" ? window : globalThis);
