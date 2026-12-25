/*
 * Viñetas: el dibujo de lo que se puede ver (una mesa, una botella parada, un ojo) y las
 * letras hechas dibujo.  Lo que no se ve («sé», «quiero», «porque») no lleva dibujo: lleva una
 * frase en castellano con la palabra que decide marcada, `verbo("=quiero que **venga**")`.
 * Un evaluador de símbolos los miró a ciegas (diciembre de 2026) y pasaron 41 de 100: los
 * demás se rehicieron o se sacaron.  Uno nuevo entra solo si alguien que no sabe qué es lo dice bien.
 *
 * El dueño: «Por ahí imágenes pueden ayudar a fijar».  Para una palabra suelta,
 * una foto no gana a la traducción (los estudios no se ponen de acuerdo, y con fotos
 * uno cree que sabe más de lo que sabe); donde sí hay de dónde agarrarse es
 * cuando el dibujo une la forma con lo que quiere decir.  Por eso:
 *   - la escena: irse de casa, llegar a casa, mirar.  Mismo lugar, otra dirección;
 *   - la letra: *vê* con su sombrero es un ojo con la ceja; la ρ de *βρω* es una lupa.
 * Los colores son los de los mapas de preposiciones (--mapa-*, en theme.css).
 *
 *   Vinetas.verbo("ver")     SVG 96×72, sin texto adentro (las opciones se comparan por su texto)
 *   Vinetas.letra("ve")      SVG 120×72, la palabra con la letra dibujada
 *   Vinetas.ESCENAS / LETRAS los nombres que hay (para las pruebas)
 */
(function (root) {
  "use strict";

  /* ------------------------------------------------------------- piezas */
  function gente(x, y, k) { return '<g class="tr' + (k ? " " + k : "") + '"><circle cx="' + x + '" cy="' + (y - 17) + '" r="6.5"/><path d="M' + (x - 8) + " " + y + "v-3a8 8 0 0 1 16 0v3z" + '"/></g>'; }
  function casa(x, y) { return '<path class="lm" d="M' + (x - 15) + " " + (y - 16) + "L" + x + " " + (y - 30) + "L" + (x + 15) + " " + (y - 16) + "V" + y + "H" + (x - 15) + 'Z"/><path class="pin" d="M' + (x - 4) + " " + y + "v-10h8v10z" + '"/>'; }
  function flecha(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), p = function (d, w) { return (x2 - Math.cos(a) * d - Math.sin(a) * w).toFixed(1) + " " + (y2 - Math.sin(a) * d + Math.cos(a) * w).toFixed(1); };
    return '<path class="mv" d="M' + x1 + " " + y1 + "L" + p(5, 0) + '"/><path class="head" d="M' + x2 + " " + y2 + "L" + p(10, 6) + "L" + p(10, -6) + 'Z"/>';
  }
  function suelo(y) { return '<path class="leg" d="M6 ' + y + 'H90"/>'; }

  /* ---------------------------------------------------- una escena por verbo */
  var ESCENAS = {
    // la misma casa: uno se va, el otro llega
    ver: function () { return '<path class="lm" d="M8 38Q32 12 56 38Q32 64 8 38Z"/><circle class="tr" cx="32" cy="38" r="10"/><circle class="pin" cx="32" cy="38" r="4"/><path class="tie" d="M60 38H74"/><path class="tr" d="M83 28l3 7 7 .6-5.300 4.700 1.600 7-6.300-3.800-6.300 3.800 1.600-7-5.300-4.700 7-.6z"/>'; },
    decir: function () { return gente(18, 66) + '<path class="lm" d="M36 10h46a7 7 0 0 1 7 7v20a7 7 0 0 1-7 7H50L37 55V44h-1a7 7 0 0 1-7-7V17a7 7 0 0 1 7-7z"/><path class="leg" d="M40 22h38M40 32h24"/>'; },
    beber: function () { return '<path class="lm" d="M28 20h38l-5 46H33z"/><path class="tr" d="M31 38h32l-3 26H34z"/><path class="mv" d="M50 58L62 6h12"/>'; },
    // los modos: la misma casa, según quién se hace cargo (contrastes.js)
    // lo que pide un verbo
    "p-nada": function () { return '<rect class="tr" x="14" y="22" width="34" height="28" rx="5"/><rect class="lm" x="48" y="22" width="34" height="28" rx="5"/>'; },
    "p-a": function () { return '<path class="tr" d="M74 54q-13-16-13-25a13 13 0 0 1 26 0q0 9-13 25z"/><circle class="hueco" cx="74" cy="28" r="4.500"/><path class="leg" d="M62 60h24"/>' + flecha(8, 40, 54, 40); },
    "p-de": function () { return '<circle class="tr" cx="18" cy="36" r="8"/><path class="mv" d="M27 36q10-14 20 0t18 0"/><rect class="lm" x="62" y="22" width="26" height="28" rx="5"/>'; },
    "p-con": function () { return '<g class="tr"><circle cx="30" cy="20" r="9"/><path d="M18 62V46a12 12 0 0 1 24 0v16z"/></g><g class="pin"><circle cx="66" cy="20" r="9"/><path d="M54 62V46a12 12 0 0 1 24 0v16z"/></g><path class="mv" d="M40 50h16"/>'; },
    "p-en": function () { return '<path class="lm" d="M20 14v50h56V14"/><circle class="tr" cx="48" cy="52" r="10"/>'; },
    "p-sobre": function () { return '<rect class="lm" x="14" y="36" width="68" height="7" rx="3"/><path class="leg" d="M24 43v23M72 43v23"/><circle class="tr" cx="48" cy="25" r="10"/>'; },
    "p-desde": function () { return '<path class="tr" d="M22 54q-13-16-13-25a13 13 0 0 1 26 0q0 9-13 25z"/><circle class="hueco" cx="22" cy="28" r="4.500"/><path class="leg" d="M10 60h24"/>' + flecha(42, 40, 88, 40); },
    "p-por": function () { return '<rect class="lm" x="34" y="14" width="28" height="44" rx="6"/>' + flecha(8, 36, 88, 36); },
    "p-para": function () { return '<circle class="tr" cx="14" cy="50" r="7"/>' + flecha(26, 46, 60, 30) + '<path class="leg" d="M72 62V10"/><path class="lm" d="M72 10h18l-5 8 5 8H72z"/>'; },
    "p-alrededor": function () { return '<circle class="lm" cx="48" cy="36" r="15"/>' + [0, 60, 120, 180, 240, 300].map(function (g) { var r = g * Math.PI / 180; return '<circle class="tr" cx="' + (48 + 27 * Math.cos(r)).toFixed(1) + '" cy="' + (36 + 27 * Math.sin(r)).toFixed(1) + '" r="6"/>'; }).join(""); },
    "p-dar": function () { return gente(74, 62, "otro") + '<circle class="tr" cx="20" cy="34" r="8"/>' + flecha(32, 34, 60, 34) + '<path class="leg" d="M58 48q-10 4-20 0"/>'; },
    "p-frente": function () { return '<g class="tr"><circle cx="18" cy="18" r="9"/><path d="M26 15l5 4-5 2z"/><path d="M6 62V44a11 11 0 0 1 22 0v18z"/></g><g class="pin"><circle cx="78" cy="18" r="9"/><path d="M70 15l-5 4 5 2z"/><path d="M90 62V44a11 11 0 0 0-22 0v18z"/></g><path class="lm" d="M34 44h28v5H34z"/><path class="leg" d="M48 49v13M4 63h88"/>'; },
    // contra el castellano: se saca la pieza, se pone, se cambia, queda igual
  };

  /* ------------------------------------- la letra que decide, hecha dibujo */
  var LETRAS = {
    // pt *vê*: la e es un ojo, y el sombrero, la ceja
    ve: { alt: "La palabra vê: la e es un ojo y el sombrero es la ceja", d: function () { return '<path class="tinta" d="M12 30l14 32 14-32"/><path class="lm" d="M50 46q22-22 46 0q-24 22-46 0z"/><circle class="tr" cx="73" cy="46" r="8"/><circle class="pin" cx="73" cy="46" r="3"/><path class="mv" d="M54 22l19-12 19 12"/>'; } },
    // pt *vem, vim*: la m camina hacia la casa
    vem: { alt: "La m de vem con pies, caminando hacia una casa", d: function () { return '<path class="mv" d="M10 60V30M10 38q8-12 17 0v22M27 38q8-12 17 0v22"/><path class="mv" d="M10 62h7M27 62h7M44 62h7"/>' + flecha(58, 40, 78, 40) + casa(98, 62); } },
    // it *vedrò*: la d es un ojo con su monóculo
    vedro: { alt: "La d de vedrò: un ojo mirando por un monóculo", d: function () { return '<path class="mv" d="M66 6v56"/><circle class="lm" cx="46" cy="44" r="19"/><circle class="tr" cx="46" cy="44" r="8"/><circle class="pin" cx="46" cy="44" r="3"/><path class="tie" d="M78 44h30"/>'; } },
    // it *verrò*: las dos r llegan sobre ruedas
    verro: { alt: "Las dos r de verrò sobre ruedas, llegando a una casa", d: function () { return '<path class="mv" d="M14 48V22M14 32q5-10 14-9M38 48V22M38 32q5-10 14-9"/><path class="leg" d="M8 52h46"/><circle class="lm" cx="16" cy="60" r="6"/><circle class="lm" cx="44" cy="60" r="6"/>' + flecha(60, 40, 80, 40) + casa(100, 66); } },
    // de *könnte*: los puntos de la ö son lo que se imagina
    koennte: { alt: "Una ö: los dos puntos salen de un globo de pensamiento, donde hay una estrella", d: function () { return '<circle class="tinta" cx="26" cy="50" r="14"/><circle class="tr" cx="19" cy="24" r="4.500"/><circle class="tr" cx="33" cy="24" r="4.500"/><circle class="lm" cx="47" cy="30" r="3"/><circle class="lm" cx="56" cy="25" r="4.500"/><ellipse class="lm" cx="88" cy="26" rx="27" ry="21"/><path class="tr" d="M88 11l4.500 10 11 1-8 7.500 2.500 10.500L88 34.500 78 40l2.500-10.500-8-7.500 11-1z"/>'; } },
    // de *könne*: la e del final, en la boca de otro
    koenne: { alt: "La e final de könne, adentro de un globo de diálogo", d: function () { return gente(16, 68, "otro") + '<path class="lm" d="M40 6h64a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H52L36 62V50a8 8 0 0 1-4-6V14a8 8 0 0 1 8-8z"/><path class="mv" d="M60 30h22a11 11 0 1 0-4 9"/><path class="tinta" d="M44 30h6"/>'; } },
    // it *dipende da*: se cuelga; *conta su*: se apoya
    da: { alt: "Una lámpara que cuelga del techo: dipendere da", d: function () { return '<rect class="lm" x="24" y="4" width="72" height="8" rx="3"/><path class="leg" d="M60 12v20"/><path class="tr" d="M44 52a16 16 0 0 1 32 0z"/><circle class="tr" cx="60" cy="58" r="4.500"/>'; } },
    su: { alt: "Alguien apoyado encima de otro: contare su", d: function () { return '<rect class="lm" x="28" y="48" width="64" height="16" rx="4"/>' + gente(60, 47); } },
    // el *δω*: la δ es un ojo
    do: { alt: "La delta de δω: la panza de la letra es un ojo", d: function () { return '<path class="mv" d="M62 12q-14-8-20 2 0 7 14 14"/><path class="lm" d="M30 46q22-22 44 0q-22 22-44 0z"/><circle class="tr" cx="52" cy="46" r="8"/><circle class="pin" cx="52" cy="46" r="3"/><path class="tie" d="M80 46h30"/>'; } },
    // el *πω*: la ω, una boca que habla
    po: { alt: "La omega de πω: una boca que habla", d: function () { return '<path class="tinta" d="M8 26h30M15 26v34M31 26v34"/><path class="lm" d="M52 40q9-11 17 0q8-11 17 0q-17 26-34 0z"/><path class="mv" d="M54 41q15 6 30 0"/><path class="mv" d="M94 30q7 10 0 20M103 24q11 16 0 32"/>'; } },
    // el *πιω*: la ι es la pajita y la ω, el vaso
    pio: { alt: "La iota de πιω es la pajita y la omega, el vaso", d: function () { return '<path class="tinta" d="M8 28h30M15 28v34M31 28v34"/><path class="lm" d="M52 30h46l-6 34H58z"/><path class="tr" d="M55 44h40l-4 18H59z"/><path class="mv" d="M76 60V8h12"/>'; } },
    // el *μπω*: la π es una puerta por la que se entra
    bo: { alt: "La pi de μπω es una puerta y alguien entra", d: function () { return '<path class="mv" d="M44 14h54M54 14v50M88 14v50"/><path class="lm" d="M56 18h30v46H56z"/>' + gente(71, 64) + flecha(8, 42, 42, 42); } },
    // el *βγω*: la γ es el camino que sale para abajo
    vgo: { alt: "La gamma de βγω es un camino que baja y sale", d: function () { return '<path class="mv" d="M26 10q14 2 26 26"/><path class="mv" d="M78 10L52 36"/>' + flecha(52, 36, 42, 68) + gente(98, 64); } },
    // el *βρω*: la ρ es una lupa
    vro: { alt: "La rho de βρω es una lupa sobre una llave", d: function () { return '<path class="mv" d="M42 32v36"/><circle class="lm" cx="58" cy="30" r="20"/><circle class="hueco" cx="53" cy="30" r="4.500"/><path class="mv" d="M58 30h11M66 30v5"/>'; } }
  };

  function svg(ancho, d, alt, clase) {
    return '<svg class="mapa-svg vin' + (clase ? " " + clase : "") + '" viewBox="0 0 ' + ancho + ' 72" ' + (alt ? 'role="img" aria-label="' + alt + '"' : 'aria-hidden="true"') + ">" + d + "</svg>";
  }
  // «=a pesar de **la lluvia**»: what no picture can say, an example in Spanish with the piece that decides marked
  function ejemplo(t, clase) { return '<span class="vin-ej' + (clase ? " " + clase : "") + '">' + t.slice(1).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>") + "</span>"; }
  function verbo(es, clase) { if (String(es).charAt(0) === "=") return ejemplo(es, clase); return ESCENAS[es] ? svg(96, ESCENAS[es](), "", clase) : ""; }
  function letra(id) { return LETRAS[id] ? svg(120, LETRAS[id].d(), LETRAS[id].alt, "letra") : ""; }

  // the dictionary of meanings (vinetas_dic.js) adds its own
  function suma(mas) { Object.keys(mas).forEach(function (k) { if (!ESCENAS[k]) api.ESCENAS.push(k); ESCENAS[k] = mas[k]; }); }
  var api = { verbo: verbo, letra: letra, suma: suma, piezas: { gente: gente, casa: casa, flecha: flecha, suelo: suelo }, ESCENAS: Object.keys(ESCENAS), LETRAS: Object.keys(LETRAS) };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Vinetas = api;
})(typeof window !== "undefined" ? window : globalThis);
