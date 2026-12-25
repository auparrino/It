/*
 * El diccionario de dibujos: uno por significado, el mismo en los cuatro idiomas.
 *
 * Una regla de gramática casi siempre es elegir entre dos o tres cosas que el castellano
 * ya distingue de otra manera.  Cada cosa tiene acá su dibujo (Vinetas.verbo(id)); las usan
 * las claves de las lecciones y los duelos (claves.js) y los contrastes.  Se leen sin
 * texto: el naranja es de lo que se habla; lo demás, el lugar o la compañía.
 */
(function (root) {
  "use strict";
  var V = root.Vinetas || (typeof require === "function" ? require("./vinetas.js") : null);
  if (!V) return;
  var g = V.piezas.gente, casa = V.piezas.casa, fl = V.piezas.flecha, suelo = V.piezas.suelo;
  function caja(x, y, k, w) { w = w || 22; return '<rect class="' + (k || "lm") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" rx="4"/>'; }
  function cruz(x, y, r) { return '<path class="mv" d="M' + (x - r) + " " + (y - r) + "l" + 2 * r + " " + 2 * r + "M" + (x + r) + " " + (y - r) + "l-" + 2 * r + " " + 2 * r + '"/>'; }
  function globo(d) { return '<path class="lm" d="M36 8h46a7 7 0 0 1 7 7v24a7 7 0 0 1-7 7H50L37 57V46h-1a7 7 0 0 1-7-7V15a7 7 0 0 1 7-7z"/>' + d; }

  function lluvia(x, y, k) { return '<path class="' + k + '" d="M' + (x + 9) + " " + (y + 28) + 'a9 9 0 0 1 0-18 12 12 0 0 1 22-3 10 10 0 0 1 1 21z"/><path class="' + (k === "tr" ? "mv" : "leg") + '" d="M' + (x + 11) + " " + (y + 34) + "l-3 8M" + (x + 21) + " " + (y + 34) + "l-3 8M" + (x + 31) + " " + (y + 34) + 'l-3 8"/>'; }
  function paraguas(x, y, k) { return '<path class="' + (k === "tr" ? "mv" : "leg") + '" d="M' + x + " " + (y - 20) + "v44q0 6 6 6t6-6" + '"/><path class="' + k + '" d="M' + (x - 18) + " " + (y + 4) + "a18 18 0 0 1 36 0q-4.500-5-9 0-4.500-5-9 0-4.500-5-9 0-4.500-5-9 0z" + '"/>'; }

  V.suma({
    /* ------------------------------------------------ el tiempo */
    /* ------------------------------------------- yo, vos, él, nosotros */
    "alegria": function () { return '<circle class="tr" cx="48" cy="40" r="24"/><path class="mv claro" d="M36 35q4-6 8 0M52 35q4-6 8 0"/><path class="claro" style="fill:var(--mapa-bg,#fff)" d="M34 43h28q-2 14-14 14T34 43z"/><path class="lm" d="M14 12l3 6M82 12l-3 6M10 32h7M86 32h-7"/>'; },
    "da-pena": function () { return '<circle class="tr" cx="48" cy="36" r="25"/><path class="mv claro" d="M35 31l8-4M61 31l-8-4M38 53q10-10 20 0"/><path class="lm" d="M60 36q-7 11 0 15 7-4 0-15z"/>'; },
    /* ------------------------------------------------------ más lugares */
    "p-entre": function () { return caja(8, 24, "lm", 24) + caja(64, 24, "lm", 24) + '<circle class="tr" cx="48" cy="36" r="9"/>'; },
    "p-debajo": function () { return '<rect class="lm" x="14" y="16" width="68" height="8" rx="3"/><path class="leg" d="M24 24v40M72 24v40"/><circle class="tr" cx="48" cy="50" r="9"/>'; },
    "p-hasta": function () { return '<path class="lm" d="M66 6h16v60H66z"/><path class="leg" d="M66 18l16-12M66 32l16-12M66 46l16-12M66 60l16-12" style="stroke-width:2"/><circle class="tr" cx="14" cy="36" r="8"/><path class="mv" d="M26 36h32"/><path class="head" d="M66 36l-11-6v12z"/>'; },
    "p-delante": function () { return caja(30, 8, "lm", 40) + '<circle class="tr" cx="44" cy="46" r="14" style="stroke:var(--mapa-bg,#fff);stroke-width:2"/><path class="leg" d="M8 62h80"/>'; },
    "p-detras": function () { return '<circle class="tr" cx="60" cy="24" r="12"/>' + caja(18, 24, "lm", 38); },
    "p-al-lado": function () { return caja(18, 22, "lm", 34) + '<circle class="tr" cx="70" cy="44" r="11"/>'; },
    "p-cerca": function () { return suelo(64) + casa(38, 64) + g(66, 64); },
    "p-por-encima": function () { return '<rect class="lm" x="34" y="38" width="28" height="26" rx="4"/><path class="mv" d="M8 38Q48-14 82 30"/><path class="head" d="M88 40l-14-6 10-9z"/>'; },
    "p-afuera": function () { return '<circle class="lm" cx="34" cy="36" r="27"/><g class="tr otro"><circle cx="26" cy="26" r="6"/><circle cx="44" cy="32" r="6"/><circle cx="30" cy="46" r="6"/></g><circle class="tr" cx="82" cy="36" r="8"/>'; },
    "p-de-adentro": function () { return '<path class="lm" d="M12 18v44h40V18"/>' + '<path class="mv" d="M32 46Q36 14 66 26"/><path class="head" d="M76 32l-14 1 6-12z"/>' + '<circle class="tr" cx="82" cy="46" r="8"/>'; },
    "p-menos-ese": function () { return caja(8, 30, "lm", 18) + caja(30, 30, "lm", 18) + '<rect class="mv pun" x="52" y="30" width="18" height="18" rx="4"/>' + caja(74, 30, "lm", 18) + cruz(61, 39, 12); },
    /* ----------------------------------------------- cuántos y cuál */
    /* ------------------------------------------------------ cómo es */
    "parado": function () { return suelo(66) + '<path class="tr" d="M41 8h14v12q9 5 9 16v24q0 4-4 4H36q-4 0-4-4V36q0-11 9-16z"/><path class="claro mv" d="M38 42h20"/>'; },
    "acostado": function () { return suelo(66) + '<g transform="rotate(90 48 36) translate(14 -14)">' + '<path class="tr" d="M41 8h14v12q9 5 9 16v24q0 4-4 4H36q-4 0-4-4V36q0-11 9-16z"/><path class="claro mv" d="M38 42h20"/></g>'; },
    /* --------------------------------------- cómo se unen dos cosas */
    "porque": function () { return lluvia(0, 12, "tr") + fl(43, 36, 57, 36) + paraguas(77, 34, "lm"); },
    /* ------------------------------------------------- a quién y cómo */
    "escrito": function () { return '<path class="lm" d="M20 6h40l12 12v48H20z"/><path class="leg" d="M28 26h34M28 36h34M28 46h20"/><path class="mv" d="M88 22L64 56l-6 4 1-8L82 18z"/>'; },
    "hablado": function () { return g(16, 66) + globo('<path class="mv" d="M44 28v2M56 20v18M68 24v10"/>'); },
    "prohibido": function () { return '<circle class="mv" cx="48" cy="36" r="27" fill="none"/><path class="mv" d="M29 17l38 38"/>'; },
    /* ------------------------------------------- cosas que se reconocen */
    "p-pegado": function () { return '<path class="leg" d="M2 16h92M2 34h92M2 52h92M20 2v14M66 2v14M8 16v18M88 16v18M8 52v16M44 52v16M84 52v16" style="stroke-width:1.500;opacity:.45"/><rect class="tr" x="22" y="16" width="52" height="38" rx="3" style="stroke:var(--mapa-bg,#fff);stroke-width:3"/><path class="mv claro" d="M30 46l12-14 9 9 6-6 9 11"/>'; },
    "m-o-f": function () { return '<rect class="gm" x="8" y="20" width="34" height="34" rx="5"/><circle class="gf" cx="72" cy="37" r="18"/>'; },
    "p-lejos": function () { return caja(6, 26, "lm", 24) + '<circle class="tr" cx="84" cy="38" r="8"/><path class="tie" d="M36 38h34"/><path class="leg" d="M34 30v16M70 30v16"/>'; },
    /* ------------------------------------- qué viene detrás, y el género */
    "masculino": function () { return '<rect class="gm" x="26" y="14" width="44" height="44" rx="6"/>'; },
    "femenino": function () { return '<circle class="gf" cx="48" cy="36" r="24"/>'; },
    "neutro": function () { return '<path class="gn" d="M48 10l27 48H21z"/>'; }
  });
  if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : globalThis);
