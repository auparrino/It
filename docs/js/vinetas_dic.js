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
  function linea(x) { return '<path class="leg" d="M4 46H92"/><path class="leg" d="M' + (x || 74) + ' 38v16"/><path class="pin" d="M' + ((x || 74) - 5) + ' 30h10l-5 7z"/>'; }        // the line of time, and today
  function pto(x, k) { return '<circle class="' + (k || "tr") + '" cx="' + x + '" cy="46" r="7"/>'; }
  function caja(x, y, k, w) { w = w || 22; return '<rect class="' + (k || "lm") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" rx="4"/>'; }
  function eti(x, y) { return '<path class="tr" d="M' + x + " " + y + "h20l7 6-7 6h-20z" + '"/>'; }
  function cruz(x, y, r) { return '<path class="mv" d="M' + (x - r) + " " + (y - r) + "l" + 2 * r + " " + 2 * r + "M" + (x + r) + " " + (y - r) + "l-" + 2 * r + " " + 2 * r + '"/>'; }
  function tilde(x, y) { return '<path class="mv" d="M' + x + " " + y + 'l6 6 12-14"/>'; }
  function globo(d) { return '<path class="lm" d="M36 8h46a7 7 0 0 1 7 7v24a7 7 0 0 1-7 7H50L37 57V46h-1a7 7 0 0 1-7-7V15a7 7 0 0 1 7-7z"/>' + d; }
  function preg(x, y) { return '<path class="mv" d="M' + (x - 7) + " " + y + 'a7 7 0 1 1 10 7q-3 2-3 6"/><circle class="tr" cx="' + x + '" cy="' + (y + 20) + '" r="3"/>'; }

  V.suma({
    /* ------------------------------------------------ el tiempo */
    "un-hecho": function () { return linea() + pto(34); },
    "de-fondo": function () { return linea() + '<rect class="tr" x="12" y="39" width="48" height="14" rx="7"/>'; },
    "ya-antes": function () { return linea() + pto(22) + pto(50, "lm") + fl(22, 28, 22, 37); },
    "despues": function () { return linea(16) + pto(42, "lm") + pto(72) + fl(72, 28, 72, 37); },
    "hasta-hoy": function () { return linea() + '<rect class="tr" x="20" y="40" width="54" height="12" rx="6"/><path class="leg" d="M20 32v28"/>'; },
    "hace": function () { return linea() + pto(20) + '<path class="mv" d="M70 26Q46 4 27 28"/><path class="head" d="M21 36l1-12 10 6z"/>'; },
    "mas-adelante": function () { return linea(22) + pto(68) + '<path class="mv" d="M26 26Q46 6 61 28"/><path class="head" d="M67 36l-11-5 9-8z"/>'; },
    "ahora-mismo": function () { return linea(48) + pto(48) + '<path class="mv" d="M30 24l-6-6M66 24l6-6M26 62l-5 5M70 62l5 5"/>'; },
    "cada-vez": function () { return linea(86) + pto(14) + pto(33) + pto(52) + pto(71); },
    "a-la-vez": function () { return '<rect class="tr" x="14" y="18" width="62" height="13" rx="6"/><rect class="lm" x="14" y="42" width="62" height="13" rx="6"/><path class="leg" d="M14 10v52M76 10v52"/>'; },
    "ya-termino": function () { return linea() + '<rect class="tr" x="12" y="40" width="34" height="12" rx="6"/><path class="mv" d="M50 32v28"/>' + tilde(54, 22); },
    "todavia": function () { return linea(48) + '<rect class="tr" x="12" y="40" width="36" height="12" rx="6"/><path class="mv pun" d="M52 46H84"/>' + fl(74, 46, 90, 46); },
    "subir": function () { return '<path class="lm" d="M8 66V54h18V42h18V30h18V18h26v48z"/>' + g(66, 17).replace('class="tr"', 'class="tr"') + '<path class="mv" d="M10 40L38 14"/><path class="head" d="M46 7l-3 13-9-9z"/>'; },
    "bajar": function () { return '<path class="lm" d="M8 66V54h18V42h18V30h18V18h26v48z"/>' + '<path class="mv" d="M48 10L20 36"/><path class="head" d="M12 44l3-13 9 9z"/>'; },
    "tarda": function () { return g(22, 62) + '<circle class="lm" cx="62" cy="36" r="24"/><path class="tr" d="M62 36V12a24 24 0 0 1 22 34z"/><path class="mv" d="M62 36V18M62 36l16 8"/>'; },
    "falta": function () { return g(20, 60, "otro") + '<path class="mv pun" d="M62 60v-3a9 9 0 0 1 18 0v3zM71 26a7 7 0 1 0 .1 0"/>' + '<path class="tie" d="M34 44H54"/>'; },
    "feo": function () { return '<circle class="lm" cx="48" cy="36" r="26"/><path class="mv" d="M36 26l6 4M60 26l-6 4M38 50q10-9 20 0"/>'; },
    "no-me-sale": function () { return g(16, 62) + '<rect class="lm" x="70" y="8" width="13" height="56" rx="3"/><path class="mv" d="M28 40H62Q64 22 46 20"/><path class="head" d="M36 20l12-6v12z"/>'; },
    "perdon": function () { return g(16, 66) + globo('<path class="tr" d="M59 40c-10-7-12-10-12-14 0-6 8-8 12-2 4-6 12-4 12 2 0 4-2 7-12 14z"/>'); },
    /* ------------------------------------------- yo, vos, él, nosotros */
    "yo": function () { return g(48, 62) + '<path class="mv" d="M80 20Q78 42 66 46"/><path class="head" d="M57 49l11-9 2 11z"/>'; },
    "vos-tu": function () { return g(18, 62, "otro") + g(76, 62) + fl(32, 44, 60, 44); },
    "el-o-ella": function () { return g(14, 64, "otro") + g(36, 64, "otro") + g(80, 58) + '<path class="mv pun" d="M46 44L68 40"/>'; },
    "nosotros": function () { return '<ellipse class="lm" cx="48" cy="40" rx="40" ry="28"/>' + g(36, 56) + g(60, 56); },
    "lo-atrae": function () { return '<path class="mv" d="M24 14H14a22 22 0 0 0 0 44h10M24 14v10H15M24 58V48H15"/>' + '<path class="tie" d="M30 28h14M30 44h14"/>' + caja(52, 24, "tr", 24) + fl(94, 36, 80, 36); },
    "alegria": function () { return '<circle class="tr" cx="48" cy="38" r="22"/><path class="mv claro" d="M40 32v2M56 32v2M38 42q10 12 20 0"/><path class="lm" d="M16 14l5 5M80 14l-5 5M12 34h6M84 34h-6M48 6v5"/>'; },
    "da-pena": function () { return '<circle class="tr" cx="48" cy="36" r="24"/><path class="mv claro" d="M40 30v2M56 30v2M39 50q9-9 18 0"/><path class="lm" d="M66 36q-5 8 0 11 5-3 0-11z"/>'; },
    "en-pedazos": function () { return '<path class="tr" d="M20 14h24l-6 14 8 8-8 18H20zM52 14h24v40H54l8-16-10-9z"/><path class="leg" d="M14 64h68"/>'; },
    "no-anda": function () { return '<rect class="lm" x="22" y="8" width="38" height="56" rx="6"/><circle class="leg" cx="41" cy="36" r="10" fill="none"/>' + cruz(76, 20, 8); },
    "se-las-toma": function () { return suelo(66) + '<path class="lm" d="M8 66V20h24v46"/>' + g(62, 65) + '<path class="mv pun" d="M34 58h16"/>' + fl(72, 40, 92, 40); },
    /* ----------------------- dónde va el verbo: el naranja, entre los demás */
    "verbo-donde-siempre": function () { return caja(8, 26, "lm", 18) + caja(30, 26, "tr", 18) + caja(52, 26, "lm", 18) + caja(74, 26, "lm", 18); },
    "verbo-al-fondo": function () { return caja(4, 32, "lm", 18) + '<rect class="mv pun" x="26" y="32" width="18" height="18" rx="4"/>' + caja(48, 32, "lm", 18) + caja(74, 32, "tr", 18) + '<path class="mv" d="M35 26Q56 2 78 20"/><path class="head" d="M84 28l-12-4 8-8z"/>'; },
    "verbo-y-despues-la-persona": function () { return caja(6, 34, "lm", 20) + caja(34, 34, "tr", 20) + g(76, 56) + '<path class="mv pun" d="M16 28Q46 0 74 28"/>'; },
    "verbo-adelante": function () { return caja(6, 32, "tr", 18) + caja(32, 32, "lm", 18) + caja(54, 32, "lm", 18) + caja(76, 32, "lm", 18) + fl(15, 6, 15, 28); },
    /* ------------------------------------------------ no, y hacia dónde */
    "no-a-la-accion": function () { return g(14, 58, "otro") + fl(28, 44, 84, 44) + cruz(54, 44, 13); },
    "hacia-mi": function () { return g(76, 60) + '<circle class="lm" cx="14" cy="42" r="8"/>' + fl(26, 42, 60, 42); },
    "lejos-de-mi": function () { return g(20, 60) + fl(34, 42, 68, 42) + '<circle class="lm" cx="82" cy="42" r="8"/>'; },
    "recien": function () { return linea(70) + pto(56) + '<path class="mv pun" d="M10 46h34"/><path class="mv" d="M56 14v18M50 26l6 8 6-8"/>'; },
    /* ------------------------------------------------------ más lugares */
    "p-entre": function () { return caja(8, 24, "lm", 24) + caja(64, 24, "lm", 24) + '<circle class="tr" cx="48" cy="36" r="9"/>'; },
    "p-debajo": function () { return '<rect class="lm" x="14" y="16" width="68" height="8" rx="3"/><path class="leg" d="M24 24v40M72 24v40"/><circle class="tr" cx="48" cy="50" r="9"/>'; },
    "p-hasta": function () { return '<circle class="tr" cx="12" cy="40" r="7"/>' + fl(24, 40, 70, 40) + '<path class="leg" d="M76 14v50"/><path class="leg" d="M70 14h12M70 64h12"/>'; },
    "p-delante": function () { return caja(38, 10, "lm", 38) + '<circle class="tr" cx="34" cy="50" r="11"/>'; },
    "p-detras": function () { return '<circle class="tr" cx="60" cy="24" r="12"/>' + caja(18, 24, "lm", 38); },
    "p-al-lado": function () { return caja(18, 22, "lm", 34) + '<circle class="tr" cx="70" cy="44" r="11"/>'; },
    "p-cerca": function () { return '<circle class="lm" cx="48" cy="36" r="29"/><circle class="pin" cx="48" cy="36" r="4"/><circle class="tr" cx="64" cy="46" r="8"/>'; },
    "p-por-encima": function () { return '<rect class="lm" x="34" y="38" width="28" height="26" rx="4"/><path class="mv" d="M8 38Q48-14 82 30"/><path class="head" d="M88 40l-14-6 10-9z"/>'; },
    "p-afuera": function () { return '<path class="lm" d="M34 18v44h44V18"/><circle class="tr" cx="14" cy="50" r="9"/>'; },
    "p-de-adentro": function () { return '<path class="lm" d="M12 18v44h40V18"/>' + '<path class="mv" d="M32 46Q36 14 66 26"/><path class="head" d="M76 32l-14 1 6-12z"/>' + '<circle class="tr" cx="82" cy="46" r="8"/>'; },
    "p-desde-ahora": function () { return linea(24) + '<rect class="tr" x="24" y="40" width="52" height="12" rx="6"/>' + fl(76, 46, 92, 46); },
    "p-en-vez": function () { return '<rect class="mv pun" x="8" y="26" width="24" height="24" rx="4"/>' + fl(38, 37, 58, 37) + caja(64, 26, "tr", 24); },
    "p-menos-ese": function () { return caja(8, 30, "lm", 18) + caja(30, 30, "lm", 18) + '<rect class="mv pun" x="52" y="30" width="18" height="18" rx="4"/>' + caja(74, 30, "lm", 18) + cruz(61, 39, 12); },
    /* ----------------------------------- quién hace, quién recibe */
    "el-que-hace": function () { return g(20, 58) + fl(36, 44, 60, 44) + caja(66, 34); },
    "lo-que-recibe": function () { return g(20, 58, "otro") + fl(36, 44, 60, 44) + caja(64, 33, "tr"); },
    "a-quien-le-llega": function () { return g(14, 60, "otro") + caja(34, 20, "lm", 16) + fl(28, 48, 62, 48) + g(80, 60); },
    "a-si-mismo": function () { return g(42, 62) + '<path class="mv" d="M56 54q26-6 18-26-10-14-24 2"/><path class="head" d="M42 34l10-10 4 11z"/>'; },
    "uno-al-otro": function () { return g(18, 62) + g(78, 62) + fl(32, 36, 62, 36) + fl(64, 50, 34, 50); },
    "se-lo-hacen": function () { return caja(60, 32, "tr", 26) + '<path class="mv pun" d="M20 45H46"/>' + fl(44, 45, 56, 45) + '<path class="mv pun" d="M6 62v-3a8 8 0 0 1 16 0v3M14 38a6 6 0 1 0 .1 0"/>'; },
    "quedo-asi": function () { return caja(32, 24, "tr", 32) + tilde(39, 40).replace('class="mv"', 'class="mv claro"'); },
    "hace-hacer": function () { return g(14, 60) + fl(26, 46, 40, 46) + g(52, 60, "otro") + fl(64, 46, 76, 46) + caja(78, 38, "lm", 15); },
    "deja-hacer": function () { return suelo(64) + '<path class="lm" d="M46 64V18l22 8v44z"/><path class="leg" d="M46 18h26v46"/>' + g(20, 64) + fl(78, 44, 94, 44); },
    "la-gente": function () { return g(18, 60, "otro") + g(38, 54, "otro") + g(58, 60, "otro") + g(78, 54, "otro"); },
    "su-dueno": function () { return g(24, 60) + '<path class="tie" d="M36 46q12-10 22 0"/>' + caja(60, 36, "lm", 24); },
    "la-misma-persona": function () { return g(26, 58) + g(70, 58) + '<path class="mv" d="M42 38h12M42 46h12"/>'; },
    "otra-persona": function () { return g(24, 58) + g(72, 58, "otro") + '<path class="mv" d="M42 38h12M42 46h12M53 30L43 54"/>'; },
    /* ----------------------------------------------- cuántos y cuál */
    "uno-solo": function () { return caja(36, 24, "tr", 24); },
    "varios": function () { return caja(12, 30, "tr", 20) + caja(38, 30, "tr", 20) + caja(64, 30, "tr", 20); },
    "una-parte": function () { return '<circle class="lm" cx="48" cy="36" r="27"/><path class="tr" d="M48 36V9a27 27 0 0 1 25 37z"/>'; },
    "todo-entero": function () { return '<circle class="tr" cx="48" cy="36" r="27"/>'; },
    "cero": function () { return '<circle class="mv pun" cx="48" cy="36" r="26"/>' + cruz(48, 36, 9); },
    "uno-cualquiera": function () { return caja(8, 28, "lm", 18) + caja(30, 28, "lm", 18) + '<rect class="mv pun" x="52" y="28" width="18" height="18" rx="4"/>' + caja(74, 28, "lm", 18) + preg(61, 6); },
    "ese-que-sabemos": function () { return caja(8, 32, "lm", 18) + caja(30, 32, "lm", 18) + caja(52, 32, "tr", 18) + caja(74, 32, "lm", 18) + fl(61, 6, 61, 28); },
    "mucho": function () { return caja(20, 44, "tr", 16) + caja(40, 44, "tr", 16) + caja(60, 44, "tr", 16) + caja(30, 26, "tr", 16) + caja(50, 26, "tr", 16) + caja(40, 8, "tr", 16); },
    "poco": function () { return caja(40, 44, "tr", 14) + '<path class="mv pun" d="M20 60h14M62 60h14"/>'; },
    /* ------------------------------------------------------ cómo es */
    "como-es": function () { return caja(18, 26, "lm", 32) + eti(44, 14); },
    "como-lo-hace": function () { return g(16, 62, "otro") + fl(30, 48, 88, 48) + eti(42, 18); },
    "quien-es": function () { return '<rect class="lm" x="14" y="12" width="68" height="48" rx="6"/>' + g(34, 50) + '<path class="leg" d="M52 28h22M52 38h22M52 48h14"/>'; },
    "como-esta-hoy": function () { return '<circle class="tr" cx="34" cy="36" r="22"/><path class="mv claro" d="M26 30v2M42 30v2M25 43q9 8 18 0"/><rect class="lm" x="68" y="8" width="12" height="42" rx="6"/><circle class="lm" cx="74" cy="56" r="9"/><path class="mv" d="M74 56V28"/>'; },
    "donde-queda": function () { return '<path class="lm" d="M8 58l22-8 20 8 22-8 18 6V30l-18-6-22 8-20-8-22 8z"/><path class="tr" d="M48 46q-13-15-13-24a13 13 0 0 1 26 0q0 9-13 24z"/><circle class="hueco" cx="48" cy="21" r="4.500"/>'; },
    "mas-que": function () { return '<rect class="tr" x="20" y="10" width="20" height="52" rx="4"/><rect class="lm" x="54" y="34" width="20" height="28" rx="4"/>'; },
    "igual-que": function () { return '<rect class="tr" x="16" y="22" width="20" height="40" rx="4"/><rect class="lm" x="60" y="22" width="20" height="40" rx="4"/><path class="mv" d="M42 38h12M42 46h12"/>'; },
    "el-mas-de-todos": function () { return '<rect class="lm" x="10" y="40" width="22" height="24" rx="3"/><rect class="tr" x="36" y="22" width="24" height="42" rx="3"/><rect class="lm" x="64" y="46" width="22" height="18" rx="3"/><path class="mv" d="M38 14l4-9 6 6 6-6 4 9z"/>'; },
    "parado": function () { return suelo(66) + '<rect class="tr" x="40" y="12" width="16" height="53" rx="4"/>'; },
    "acostado": function () { return suelo(66) + '<rect class="tr" x="20" y="48" width="56" height="16" rx="4"/>'; },
    "ponerlo": function () { return suelo(66) + '<rect class="tr" x="37" y="8" width="22" height="22" rx="4"/>' + fl(48, 34, 48, 62); },
    "ya-esta-ahi": function () { return suelo(66) + '<rect class="tr" x="37" y="42" width="22" height="22" rx="4"/>'; },
    /* --------------------------------------- cómo se unen dos cosas */
    "porque": function () { return caja(8, 26, "tr", 24) + fl(36, 38, 58, 38) + caja(64, 26, "lm", 24); },
    "entonces": function () { return caja(8, 26, "lm", 24) + fl(36, 38, 58, 38) + caja(64, 26, "tr", 24); },
    "aunque": function () { return g(14, 62) + '<rect class="lm" x="42" y="22" width="12" height="42" rx="3"/><path class="mv" d="M24 36Q48-10 74 34"/><path class="head" d="M78 42l-12-7 10-6z"/>'; },
    "pero": function () { return fl(8, 24, 60, 24) + fl(88, 48, 36, 48); },
    "para-lograrlo": function () { return g(14, 62) + '<path class="mv pun" d="M28 50L58 30"/>' + '<path class="leg" d="M72 62V10"/><path class="tr" d="M72 10h18l-5 8 5 8H72z"/>'; },
    "si-pasa": function () { return '<path class="mv" d="M8 38H38"/>' + '<path class="mv" d="M38 38Q52 38 58 22"/><path class="head" d="M62 12l3 13-12-3z"/><path class="mv pun" d="M38 38Q52 38 60 56"/>' + preg(80, 26); },
    "si-o-no": function () { return tilde(12, 38) + cruz(72, 38, 9) + '<path class="leg" d="M48 14v46"/>'; },
    "lo-confirma": function () { return caja(18, 20, "lm", 34) + tilde(26, 38) + tilde(60, 38); },
    "lo-corrige": function () { return caja(8, 24, "lm", 28) + cruz(22, 38, 8) + fl(42, 38, 58, 38) + caja(62, 24, "tr", 28); },
    "y-ademas": function () { return caja(10, 26, "lm", 24) + '<path class="mv" d="M48 28v20M38 38h20"/>' + caja(64, 26, "tr", 24); },
    "o-uno-u-otro": function () { return caja(10, 24, "tr", 26) + '<rect class="mv pun" x="60" y="24" width="26" height="26" rx="4"/><path class="leg" d="M48 14v46"/>'; },
    /* ------------------------------------------------- a quién y cómo */
    "de-vos": function () { return g(36, 60) + g(60, 60) + '<path class="mv" d="M34 24q14-14 28 0"/>'; },
    "de-usted": function () { return g(14, 62) + g(78, 62) + '<path class="pin" d="M68 36h20v4H68zM72 24h12v12H72z"/><path class="tie" d="M28 48H64"/>'; },
    "a-varios": function () { return g(14, 62) + fl(26, 40, 46, 40) + g(56, 58, "otro") + g(70, 64, "otro") + g(84, 58, "otro"); },
    "escrito": function () { return '<path class="lm" d="M20 6h40l12 12v48H20z"/><path class="leg" d="M28 26h34M28 36h34M28 46h20"/><path class="mv" d="M88 22L64 56l-6 4 1-8L82 18z"/>'; },
    "hablado": function () { return g(16, 66) + globo('<path class="mv" d="M44 28v2M56 20v18M68 24v10"/>'); },
    "una-orden": function () { return g(14, 66) + globo('<path class="mv" d="M59 16v16"/><circle class="tr" cx="59" cy="39" r="3"/>'); },
    "una-pregunta": function () { return g(14, 66) + globo(preg(59, 20)); },
    "con-permiso": function () { return '<rect class="lm" x="14" y="30" width="10" height="34" rx="2"/><path class="mv" d="M20 32L62 6"/>' + g(56, 64) + fl(70, 50, 92, 50); },
    "prohibido": function () { return '<circle class="mv" cx="48" cy="36" r="27" fill="none"/><path class="mv" d="M29 17l38 38"/>'; },
    "no-hace-falta": function () { return '<rect class="lm" x="24" y="10" width="48" height="54" rx="6"/><rect class="hueco" x="33" y="22" width="10" height="10" rx="2"/><path class="leg" d="M50 27h14"/><rect class="hueco" x="33" y="42" width="10" height="10" rx="2"/><path class="leg" d="M50 47h14"/><path class="mv" d="M30 47h38"/>'; },
    "un-consejo": function () { return g(18, 64) + g(78, 64, "otro") + '<path class="lm" d="M48 6a13 13 0 0 0-7 24v6h14v-6A13 13 0 0 0 48 6z"/><path class="leg" d="M43 42h10"/>'; },
    /* ------------------------------------- qué viene detrás, y el género */
    "sigue-una-cosa": function () { return '<path class="mv" d="M8 40H28"/>' + fl(24, 40, 44, 40) + caja(52, 26, "tr", 28); },
    "sigue-un-verbo": function () { return '<path class="mv" d="M4 40H18"/>' + fl(14, 40, 34, 40) + g(52, 60) + '<path class="mv" d="M66 40h10M64 50h16M66 60h10"/>'; },
    "sigue-una-oracion": function () { return '<path class="mv" d="M4 36H12"/>' + fl(8, 36, 28, 36) + '<rect class="lm" x="34" y="16" width="56" height="40" rx="5"/>' + '<path class="mv" d="M42 30h40M42 42h26"/><circle class="tr" cx="78" cy="43" r="3"/>'; },
    "una-ciudad": function () { return '<path class="tr" d="M48 34q-9-11-9-17a9 9 0 0 1 18 0q0 6-9 17z"/><circle class="hueco" cx="48" cy="16" r="3"/><path class="lm" d="M12 64V48h12V40h14v24zM58 64V44h14v8h12v12z"/><path class="leg" d="M6 64h84"/>'; },
    "un-pais": function () { return '<path class="tr zona" d="M20 34Q18 14 42 14 66 8 78 26q8 22-14 32-20 6-34-2Q18 48 20 34z"/>'; },
    "masculino": function () { return '<rect class="gm" x="26" y="14" width="44" height="44" rx="6"/>'; },
    "femenino": function () { return '<circle class="gf" cx="48" cy="36" r="24"/>'; },
    "neutro": function () { return '<path class="gn" d="M48 10l27 48H21z"/>'; }
  });
  if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : globalThis);
