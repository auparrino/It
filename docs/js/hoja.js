/*
 * La hoja de corrección: qué se muestra primero, en una pantalla de celular.
 *
 * Una corrección sirve si contesta «¿qué hice mal yo?» en dos renglones.  Las
 * notas del curso explican la oración entera; acá se elige la frase de la nota
 * que habla de lo que el alumno puso (o, si no hay, de lo que iba), y se marcan
 * las palabras que cambian en su respuesta y en la buena.  El resto queda en
 * «Ver más».  Sin pantalla: app.js (condense) pone el resultado.
 *
 *   Hoja.frases(texto)                  [[desde, hasta], …]
 *   Hoja.elige(texto, mal, bien, rot)   → { de, a, nivel, mas }
 *        nivel 3: nombra lo que puso · 2: nombra lo que iba · 1: ninguna de las dos
 *        rot: letras del rótulo en negrita con que empieza («Aoristo (pasado terminado).»)
 *   Hoja.compara(vos, bien)             → { mal: [palabras], bien: [palabras], a: [{w, x}], b: [{w, x}] }
 */
(function (root) {
  "use strict";
  var FIN = /[.!?…]["»”)]*(?=\s+["«¿¡(“*]{0,3}[A-ZÁÉÍÓÚÑÀ-ÝΑ-ΩΆ-Ώ])/g;
  var ABREVIA = /(^|[\s(])(\d+|[A-Za-zÀ-ÿ]|bzw|usw|Nr|Dr|Sr|Sra|ej|etc|σ|π\.χ)$/;

  // The sentences of a note: not the dot of a date, of an abbreviation, of a parenthesis or of a quotation.
  function frases(texto) {
    var t = String(texto || ""), out = [], de = 0, m;
    FIN.lastIndex = 0;
    while ((m = FIN.exec(t))) {
      var cab = t.slice(de, m.index), con = cab + m[0];
      if (ABREVIA.test(cab) || cab.split("(").length > con.split(")").length || cab.split("«").length > con.split("»").length) continue;
      out.push([de, m.index + m[0].length]);
      de = m.index + m[0].length;
      while (/\s/.test(t.charAt(de))) de++;
    }
    if (de < t.length) out.push([de, t.length]);
    return out;
  }

  function nombra(s, palabras) {
    var DV = root.Devolucion;
    return (palabras || []).some(function (w) { w = String(w).replace(/^[«"“(¿¡]+|[»"”).,;:!?…]+$/g, ""); return w && DV.hasWord(s, w); });
  }

  /* La frase que contesta.  Una corta puede ir con la siguiente («Con *ein* no hay
     contracción.» sola no dice nada), y un rótulo nunca va solo. */
  function elige(texto, mal, bien, rot) {
    var t = String(texto || ""), l = frases(t), desde = 0, i;
    if (!l.length) return { de: 0, a: 0, nivel: 0, mas: false };
    // the label in bold is not a sentence: it goes with the one after it
    if (rot && l.length > 1 && l[0][1] <= rot + 1) { l[1] = [l[0][0], l[1][1]]; l.shift(); desde = rot; }
    // a short note is read whole
    if (t.trim().length <= 110) return { de: 0, a: t.length, nivel: nombra(t, mal) ? 3 : nombra(t, bien) ? 2 : 1, mas: false };
    var n = l.map(function (f, k) {
      var s = t.slice(k ? f[0] : desde, f[1]);
      return (nombra(s, mal) ? 3 : nombra(s, bien) ? 2 : 1);
    }), max = Math.max.apply(null, n), k = n.indexOf(max), f = l[k].slice();
    // names both, better than naming only one
    for (i = 0; i < l.length; i++) if (n[i] === max && nombra(t.slice(l[i][0], l[i][1]), bien) && !nombra(t.slice(f[0], f[1]), bien)) { k = i; f = l[i].slice(); break; }
    // «Delante del verbo, en cambio…»: half of a comparison, with the other half
    if (k > 0 && /^\s*[«*]*(Detrás|Delante|Antes|Después|Ahí|Sin |Al revés)|en cambio|al revés/i.test(t.slice(f[0], f[1])) && f[1] - l[k - 1][0] <= 230) f[0] = l[k - 1][0];
    if (f[1] - f[0] < 48 && l[k + 1] && l[k + 1][1] - f[0] <= 170) f[1] = l[k + 1][1];
    return { de: f[0], a: f[1], nivel: max, mas: f[1] - f[0] < t.trim().length - 2 };
  }

  /* Lo mismo, sobre la nota escrita con sus asteriscos: { t, nivel, mas } */
  function frase(nota, mal, bien) {
    var t = String(nota || "").trim(), m = /^\*\*[^*]+\*\*/.exec(t), f = elige(t, mal, bien, m ? m[0].length : 0), s = t.slice(f.de, f.a);
    if ((s.split("*").length - 1) % 2) return { t: t, nivel: f.nivel, mas: false };          // cut in the middle of a mark: whole
    return { t: f.de ? s.replace(/^(?:Y|Pero)\s+([«¿¡(*]*)(\p{L})/u, function (x, a, b) { return a + b.toUpperCase(); }) : s, nivel: f.nivel, mas: f.mas };
  }

  /* Palabra por palabra, en orden (la subsecuencia común más larga): qué sobra en una y qué falta en la otra. */
  function compara(vos, bien) {
    var N = root.Engine.normalise, p = function (s) { return String(s || "").trim().split(/\s+/).filter(Boolean); };
    var a = p(vos), b = p(bien), x = a.map(N), y = b.map(N), T = [], i, j;
    for (i = a.length; i >= 0; i--) { T[i] = []; for (j = b.length; j >= 0; j--) T[i][j] = i === a.length || j === b.length ? 0 : x[i] === y[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]); }
    var A = a.map(function (w) { return { w: w, x: true }; }), B = b.map(function (w) { return { w: w, x: true }; });
    for (i = 0, j = 0; i < a.length && j < b.length;) {
      if (x[i] === y[j]) { A[i].x = B[j].x = false; i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) i++; else j++;
    }
    var solo = function (l) { return l.filter(function (w) { return w.x; }).map(function (w) { return w.w; }); };
    return { a: A, b: B, mal: solo(A), bien: solo(B) };
  }

  var api = { frases: frases, elige: elige, frase: frase, compara: compara, nombra: nombra };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Hoja = api;
})(typeof window !== "undefined" ? window : globalThis);
