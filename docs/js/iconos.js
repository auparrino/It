/*
 * Los íconos de la app: trazos simples que toman el color del texto.
 *
 *   Iconos.svg("duelo", 24)     un ícono suelto
 *   Iconos.pinta(raíz)          cambia por íconos los emojis que la interfaz usa
 *                               como señal (botones, títulos, listas)
 *
 * Los módulos siguen escribiendo sus emojis: así cada texto se entiende solo
 * en el código y en las pruebas, y el dibujo es uno en toda la app.  Los
 * emojis de un contenido (el de una lectura, el de una escena) no se tocan.
 */
(function (root) {
  "use strict";

  var I = {
    leccion: '<path d="M12 6.5C10 5 7 4.5 3.5 4.8v13.4c3.5-.3 6.5.3 8.5 1.8 2-1.5 5-2.1 8.5-1.800V4.800C17 4.5 14 5 12 6.5zM12 6.5V20"/>',
    palabras: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5M8.5 13l3-6 3 6M9.5 11h4"/>',
    practica: '<path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19zM14 6.5l3.5 3.5"/>',
    duelo: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-3 7a3.2 3.2 0 0 0 6 0zM19 7l-3 7a3.2 3.2 0 0 0 6 0z"/>',
    caso: '<path d="M4 7h6l2 2h8v10H4zM9.500 14a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 15.500l2 2"/>',
    historia: '<path d="M6 4h12v16l-3-2-3 2-3-2-3 2zM9 9h6M9 13h6"/>',
    leer: '<path d="M4 5h9M4 10h6M4 15h4"/><circle cx="15" cy="14" r="4"/><path d="M18 17l3 3"/>',
    escucha: '<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z"/>',
    escribir: '<path d="M4 20c4-1 7-3 9-6l6-8a2 2 0 0 0-3-2.5l-6.5 8C7 14.5 5 17 4 20zM12 20h8"/>',
    enredo: '<path d="M4 7c6 0 10 10 16 10M4 17c6 0 10-10 16-10M17 4l3 3-3 3M17 14l3 3-3 3"/>',
    enigma: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.600 2.300c-.8.500-1.100 1-1.100 1.900M12 16.800v.2"/>',
    dilema: '<path d="M12 21v-8M12 13L5 6M12 13l7-7M5 11V6h5M19 11V6h-5"/>',
    jefe: '<path d="M4 18h16M4 18L3 8l5 4 4-7 4 7 5-4-1 10"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    voz: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
    mudo: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.600l1.5 1.5M16.9 16.900l1.5 1.5M18.4 5.600l-1.5 1.5M7.1 16.900l-1.5 1.5"/>',
    luna: '<path d="M20 14.5A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10.5z"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    camino: '<path d="M8 21c-4-3 9-6 6-10S7 7 10 3"/><circle cx="17" cy="5" r="2"/><circle cx="6" cy="14" r="1.5"/>',
    biblio: '<path d="M4 4h4v16H4zM9 4h4v16H9zM14.5 5l3.8-1 3 15.5-3.8 1z"/>',
    yo: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
    buscar: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
    repaso: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>',
    cerrado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    abierto: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>',
    pausa: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3"/>',
    meta: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
    rayo: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
    reloj: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l3 2M9 2.5h6"/>',
    calendario: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    curar: '<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"/>',
    idea: '<path d="M9 18h6M10 21h4M8.5 15a6 6 0 1 1 7 0c-.6.5-.8 1.2-.8 2h-5.400c0-.8-.2-1.5-.8-2z"/>',
    copa: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.5 5M12 15v3M8.5 20.5h7M9.5 18h5v2.5h-5z"/>',
    piezas: '<path d="M4 9h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v3H4z"/>',
    llave: '<path d="M14.5 6a4 4 0 0 1 5-1.5L17 7l.5 2.5L20 10l2-2a4.5 4.5 0 0 1-6 5L8 21a2 2 0 0 1-3-3l8-8a4.5 4.5 0 0 1 1.5-4z"/>',
    puente: '<path d="M3 18V8M21 18V8M3 10c5 6 13 6 18 0M8 13.5V18M16 13.5V18M12 14.5V18M2 18h20"/>',
    maletin: '<rect x="3.5" y="8" width="17" height="11" rx="2"/><path d="M9 8V5.5h6V8M3.5 13h17"/>',
    charla: '<path d="M4 5h12v8H9l-4 3.5V13H4zM16 9h4v8h-1v3l-3.5-3H11"/>',
    mapa: '<path d="M3.5 6l5.5-2 6 2 5.5-2v14L15 20l-6-2-5.5 2zM9 4v14M15 6v14"/>',
    guardar: '<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',
    carpeta: '<path d="M3.5 6h6l2 2.5h9V19h-17z"/>',
    carta: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
    radio: '<rect x="3.5" y="8" width="17" height="11.5" rx="2"/><path d="M7 8l9-4.5"/><circle cx="8.5" cy="13.5" r="2.5"/><path d="M14 12h4M14 15.5h4"/>',
    diario: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 8.5h7M7 12h7M7 15.5h4"/>',
    caja: '<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>',
    cambio: '<path d="M4 8h13M13.5 4.5L17 8l-3.5 3.5M20 16H7M10.5 12.5L7 16l3.5 3.5"/>',
    seguir: '<path d="M7 4.5l12 7.5-12 7.5z"/>',
    pc: '<rect x="4" y="5" width="16" height="10.5" rx="1.5"/><path d="M2.5 19h19"/>',
    celu: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    estrella: '<path d="M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L12 17.1 6.7 20l1.1-6L3.4 9.800l6-.8z"/>',
    progreso: '<path d="M4 19h16M6 15l4-5 3.5 3L19 6M19 6h-4M19 6v4"/>',
    frasco: '<path d="M9.5 3h5M10.5 3v6L5 18.5A1.5 1.5 0 0 0 6.3 21h11.4a1.5 1.5 0 0 0 1.3-2.5L13.5 9V3M7.5 15h9"/>',
    banco: '<path d="M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M3.5 20h17"/>',
    ajustes: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h5M13 12h7"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/><circle cx="11" cy="12" r="2"/>',
    ojo: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',
    nube: '<path d="M7 18.500h10a4 4 0 0 0 .6-7.950A5.500 5.500 0 0 0 7 9.600 4.500 4.500 0 0 0 7 18.500z"/>',
    bajar: '<path d="M12 4v11M7.500 10.500L12 15l4.500-4.500M5 19.500h14"/>',
    ficha: '<path d="M5 4h14v16H5zM8.5 9h7M8.5 13h7M8.5 17h4"/>'
  };
  var E = {
    "📘": "leccion", "📚": "palabras", "📖": "leccion", "🎯": "meta", "⚔️": "duelo", "🎓": "jefe", "🏆": "copa", "🩹": "curar", "🩺": "curar",
    "✍️": "escribir", "🖋️": "escribir", "📝": "escribir", "🎧": "escucha", "🔊": "voz", "🤫": "mudo", "☀️": "sol", "🌙": "luna",
    "🔁": "repaso", "🔒": "cerrado", "🔓": "abierto", "☕": "pausa", "⚡": "rayo", "⌨️": "pc", "🧠": "idea", "💡": "idea", "⏱️": "reloj", "📅": "calendario",
    "🧩": "piezas", "🔧": "llave", "🌉": "puente", "🪤": "cambio", "🔍": "buscar", "🔎": "buscar", "💼": "maletin", "🗣️": "charla", "🗺️": "mapa", "🧭": "camino",
    "💾": "guardar", "📂": "carpeta", "📬": "carta", "📻": "radio", "📰": "diario", "📦": "caja", "🔀": "cambio", "🧰": "caja", "▶︎": "seguir", "▶": "seguir",
    "💻": "pc", "📱": "celu", "📲": "celu", "📄": "ficha", "🏋️": "practica", "⏸️": "pausa", "🎬": "historia", "📤": "carta", "👤": "yo", "🃏": "ficha", "🎻": "meta", "📈": "progreso", "📊": "progreso", "🧪": "frasco", "🏦": "banco", "💬": "charla", "⚙️": "ajustes", "🏅": "copa", "🧬": "piezas", "🤖": "idea", "✨": "estrella", "⭐": "estrella",
    "🗂️": "carpeta", "🗞️": "diario", "📕": "leccion", "📓": "ficha", "📥": "carpeta", "☁️": "nube", "⬇️": "bajar", "👁️": "ojo", "🧶": "enredo"
  };

  function svg(k, size, cls) {
    return I[k] ? '<svg class="ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true"' + (size ? ' width="' + size + '" height="' + size + '"' : "") + ">" + I[k] + "</svg>" : "";
  }
  function de(emoji) { return E[emoji] || E[String(emoji).replace(/\uFE0F/g, "") + "\uFE0F"] || E[String(emoji).replace(/\uFE0F/g, "")] || null; }

  /* The emoji at the start of a text, when it is one of ours. */
  var KEYS = Object.keys(E).sort(function (a, b) { return b.length - a.length; });
  function lead(text) {
    var t = String(text).replace(/^\s+/, "");
    for (var i = 0; i < KEYS.length; i++) {
      var k = KEYS[i], bare = k.replace(/\uFE0F/g, "");
      if (t.indexOf(k) === 0) return { k: E[k], rest: t.slice(k.length) };
      if (bare !== k && t.indexOf(bare) === 0) return { k: E[k], rest: t.slice(bare.length) };
    }
    return null;
  }

  // Where the interface writes a sign, not content.
  var SEL = ".mi, .bigbtn .e, .lab .e, .mode, .say, .btn, .tab, h1, h2, h3, summary, .capa-t, .mas-t, .weekcard > .muted, .capa-m, .capa-input, .badge-new, .bigplay, .install b, .fare";
  function pinta(raiz) {
    if (!raiz || !raiz.querySelectorAll) return 0;
    var n = 0;
    Array.prototype.forEach.call(raiz.querySelectorAll(SEL), function (el) {
      var t = el.firstChild;
      while (t && t.nodeType === 3 && !/\S/.test(t.nodeValue)) t = t.nextSibling;
      if (!t || t.nodeType !== 3) return;
      var l = lead(t.nodeValue);
      if (!l) return;
      var s = el.ownerDocument.createElement("span");
      s.className = "ic";
      s.innerHTML = svg(l.k);
      t.nodeValue = l.rest;
      el.insertBefore(s, t);
      n++;
    });
    return n;
  }

  var api = { svg: svg, de: de, lead: lead, pinta: pinta, HAY: I, EMOJI: E };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Iconos = api;
})(typeof window !== "undefined" ? window : globalThis);
