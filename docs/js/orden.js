/*
 * El mismo texto en otro orden, y la misma palabra escrita de otra manera: lo que
 * en alemán y en griego vale siempre, sin que cada ejercicio lo tenga que anotar.
 *
 *   Orden.igual(dado, aceptada)  → { nota } si vale por una de estas reglas, o null
 *
 * De cada idioma sale LANG.rules.orden:
 *   art, prep, adv, tiempo, une, nexo, clit   listas de palabras (sin tildes ni mayúsculas)
 *   v2: true        el verbo conjugado va segundo: lo que se adelanta deja al sujeto detrás
 *   par(a, b, sig)  «la otra escritura»: { nota } | { casi, nota } | null   (στο / στον)
 *
 * Se mueve una sola parte entera —una expresión con su artículo o su preposición, o un
 * adverbio de tiempo o de lugar—, nunca un pedazo («ein gutes | Buch»), y nunca del otro
 * lado de una conjunción.
 */
(function (root) {
  "use strict";
  var R = ((root.LANG || {}).rules || {}).orden || null, S = null;
  function set(s, conTilde) { var o = Object.create(null); String(s || "").split(/\s+/).forEach(function (w) { if (w) o[conTilde ? baja(w) : plana(w)] = 1; }); return o; }
  function baja(w) { return String(w).normalize("NFC").toLowerCase().replace(/ς/g, "σ").replace(/[’`]/g, "'"); }
  function plana(w) { return String(w).toLowerCase().normalize("NFD").replace(/[\u0300\u0301\u0302\u0303\u0342]/g, "").normalize("NFC").replace(/ς/g, "σ"); }
  function listas() { if (!S && R) { S = {}; ["art", "prep", "adv", "tiempo", "une", "nexo", "clit"].forEach(function (k) { S[k] = set(R[k], k === "nexo"); }); } return S; }
  function toks(s) {
    var out = [];
    String(s || "").trim().replace(/[.!?;…]+$/, "").split(/\s+/).forEach(function (w) {
      var m = /^[«"“(¿¡]*(.*?)([,:»"”)]*)$/.exec(w);
      if (m && m[1]) out.push({ w: m[1], k: baja(m[1]), p: plana(m[1]), coma: /[,:]/.test(m[2]) });
    });
    return out;
  }
  // A conjugated form of a verb («rufe» of *rufe an*); not a participle nor an infinitive.
  var FORMAS = null;
  function verbo(w) {
    if (!FORMAS) {
      FORMAS = Object.create(null);
      ((root.VERBOS_DATA || {}).verbos || []).forEach(function (v) {
        Object.keys(v.f || {}).forEach(function (t) { if (v.f[t].length > 1) v.f[t].forEach(function (f) { if (f) FORMAS[plana(String(f).replace(/^(θα|να|ας)\s+/, "").split(/\s+/)[0])] = 1; }); });
      });
      String((R || {}).verbos || "").split(/\s+/).forEach(function (f) { if (f) FORMAS[plana(f)] = 1; });
    }
    return !!FORMAS[plana(w)];
  }

  // Can something start (or something be put) before the word i?
  function borde(t, i) {
    var L = listas();
    if (i <= 0 || i >= t.length) return true;
    if (R.v2 && i === t.length - 1 && /^\p{Ll}/u.test(t[i].w) && !L.art[t[i - 1].p] && !L.prep[t[i - 1].p]) return true;   // the participle, the infinitive, the «an» of anrufen
    if (t[i - 1].coma) return true;
    if (L.art[t[i - 1].p] || L.prep[t[i - 1].p] || L.une[t[i - 1].p] || L.clit[t[i].p] && !L.art[t[i].p]) return false;
    if (L.nexo[t[i - 1].k]) return true;
    return !!(L.art[t[i].p] || L.prep[t[i].p] || L.adv[t[i].p] || L.nexo[t[i].k] || L.une[t[i].p] || verbo(t[i].w) || i > 0 && (verbo(t[i - 1].w) || L.adv[t[i - 1].p]));
  }
  // A whole part of the sentence: with its article, its preposition, or an adverb of time or place.
  function parte(t, i, j) {
    var L = listas(), n = j - i, k;
    if (n < 1 || n > 5 || !borde(t, i) || !borde(t, j)) return false;
    for (k = i; k < j; k++) if (verbo(t[k].w) && !L.art[t[k].p] && !L.tiempo[t[k].p] || L.nexo[t[k].k] || k < j - 1 && t[k].coma) return false;
    if (n === 1) return !!L.adv[t[i].p];
    return !!(L.art[t[i].p] || L.prep[t[i].p] || L.tiempo[t[i].p] || L.adv[t[i].p] && L.adv[t[j - 1].p]);
  }
  function junta(t) { return t.map(function (x) { return x.k; }).join(" "); }

  // The same sentence with one part somewhere else (or two, where the order is free).
  function movida(a, b) {
    if (!R.v2 && a.length === b.length && b.length < 12) MOVIDAS = [];
    var una = mueve(a, b), l = MOVIDAS; MOVIDAS = null;
    return una || !!l && l.some(function (x) { return mueve(a, x); });
  }
  var MOVIDAS = null;
  function mueve(a, b) {
    var L = listas(), n = b.length, i, j, p;
    if (a.length !== n || n < 3 || a.map(function (x) { return x.k; }).sort().join(" ") !== b.map(function (x) { return x.k; }).sort().join(" ")) return false;
    var ka = junta(a);
    for (i = 0; i < n; i++) for (j = i + 1; j <= Math.min(n, i + 5); j++) {
      if (!parte(b, i, j)) continue;
      var resto = b.slice(0, i).concat(b.slice(j)), x = b.slice(i, j);
      if (R.v2) {
        // ich rufe dich heute Abend an → heute Abend rufe ich dich an, and back
        var v = -1; for (p = 1; p < Math.min(resto.length, 5); p++) if (verbo(resto[p].w)) { v = p; break; }
        if (b.some(function (w) { return L.nexo[w.k]; })) continue;
        if (i > 0 && v > 0 && ka === junta(x.concat([resto[v]], resto.slice(0, v), resto.slice(v + 1)))) return true;
        if (i === 0 && verbo((b[j] || {}).w)) {                              // the one in front goes back to the middle
          var s = b.slice(j + 1), m = L.art[(s[0] || {}).p] ? 2 : 1, suj = s.slice(0, m), cola = s.slice(m);
          for (p = 0; p <= 1; p++) if (ka === junta(suj.concat([b[j]], cola.slice(0, p), x, cola.slice(p)))) return p === 0 || !!L.clit[(cola[0] || {}).p];
        }
        continue;
      }
      for (p = 0; p <= resto.length; p++) {
        if (p === i || !borde(resto, p)) continue;
        // not to the other side of «ότι», «να», «και»
        var lo = Math.min(p, i), hi = Math.max(p, i), cruza = resto.slice(lo, hi).some(function (w) { return L.nexo[w.k] || w.coma; });
        if (cruza) continue;
        var m1 = resto.slice(0, p).concat(x, resto.slice(p));
        if (ka === junta(m1)) return true;
        if (MOVIDAS) MOVIDAS.push(m1);
      }
    }
    return false;
  }

  function igual(dado, buena) {
    if (!R) return null;
    var a = toks(dado), b = toks(buena), nota = "", casi = false, i;
    if (!a.length || !b.length) return null;
    if (a.length === b.length && R.par) {
      for (i = 0; i < b.length; i++) {
        if (a[i].k === b[i].k) continue;
        var p = a[i].p !== b[i].p && R.par(a[i].p, b[i].p, (b[i + 1] || {}).p || "");   // (only an accent: that is another matter)
        if (!p) break;
        nota = nota || p.nota || ""; casi = casi || !!p.casi;
      }
      if (i === b.length) return { nota: nota, casi: casi };
    }
    if (movida(a, b)) return { nota: "", orden: true };
    return null;
  }

  var api = { igual: igual, _parte: function (s, i, j) { return parte(toks(s), i, j); } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Orden = api;
})(typeof window !== "undefined" ? window : globalThis);
