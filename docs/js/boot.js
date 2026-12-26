/*
 * El arranque: una app, dos idiomas.
 *
 * El núcleo (docs/js/: motor, interfaz, generador de ejercicios) es uno
 * solo; cada idioma es un paquete en docs/lang/<código>/ (lang.js con su
 * configuración e interfaz, rules.js con sus reglas, el conjugador, el
 * diagnóstico, la escritura, los datos y su tema).  boot.js decide el
 * idioma y carga los scripts en ORDER, alternando paquete y núcleo en el
 * orden en que se necesitan.
 *
 * El idioma sale de: ?lang=it|pt|de|el en la URL, lo último elegido
 * (localStorage «c1.lang»), o —para quien ya estudiaba— el guardado de La
 * Via C1 o de Rumo C1.  Si no hay nada, se muestra el selector.
 *
 * Bajo Node exporta ORDER y LANGS para los tests (tools/lib/pack.js); en el
 * service worker (importScripts) solo expone Boot, para saber qué archivos
 * guardar de cada idioma.
 */
(function (root) {
  "use strict";

  var LANGS = {
    it: { name: "Italiano", flag: "🇮🇹", brand: "La Via C1", storage: "laviac1",
          blurb: "De cero a C1 en un año, con los limones y el mar de la Costa Amalfitana.",
          themeColor: { light: "#9fcdec", dark: "#13294a" }, bg: "#fcf7ee",
          fonts: ["fonts/playfair-normal.woff2", "fonts/playfair-italic.woff2"] },
    pt: { name: "Português", flag: "🇧🇷", brand: "Rumo C1", storage: "rumoc1",
          blurb: "Portugués de Brasil hasta C1, con el calçadão de Copacabana de fondo.",
          themeColor: { light: "#9fdcea", dark: "#071a26" }, bg: "#fbf4e6",
          fonts: ["fonts/fraunces-normal.woff2", "fonts/fraunces-italic.woff2"] },
    // El alemán: las 52 semanas de A1 a C1, sin todos los módulos todavía.
    // missing: los archivos del paquete que todavía no tiene (el núcleo
    // anda sin ellos: sin frases, banco, mediación…).
    de: { name: "Deutsch", flag: "🇩🇪", brand: "Weg C1", storage: "wegc1",
          blurb: "Alemán desde cero hasta C1 en un año, con los Alpes y el cielo blanco y azul de Baviera.",
          themeColor: { light: "#bfdcf3", dark: "#13253c" }, bg: "#f7f5f0",
          fonts: ["fonts/grenze-gotisch.woff2"],
          missing: ["conjugator.js", "frasi_data.js", "trabajo_data.js", "formule_data.js",
                    "idee_data.js", "diagnosi.js",
                    "freq_data.js", "ascolto_data.js",
                    "voci_cv_data.js", "devolucion_data.js", "porque_data.js", "escritura_plus_data.js",
                    "variaciones_data.js", "escritos_data.js", "desglose_data.js", "mediacion_data.js",
                    "fuera_data.js", "grilla_data.js"],
          data: ["course.json", "toque.json"] },
    // El griego moderno: las temporadas que ya están escritas (tools/el/curso.py).
    el: { name: "Ελληνικά", flag: "🇬🇷", brand: "Δρόμος C1", storage: "dromosc1",
          blurb: "Griego moderno desde el alfabeto, con el blanco de cal y el azul de las islas del Egeo.",
          themeColor: { light: "#a9d8ee", dark: "#0c2238" }, bg: "#fbfcfd",
          fonts: ["fonts/gfs-didot-greek.woff2", "fonts/gfs-didot-latin.woff2", "fonts/noto-greek-400.woff2", "fonts/noto-greek-700.woff2", "fonts/noto-greek-400-italic.woff2"],
          missing: ["conjugator.js", "frasi_data.js", "trabajo_data.js", "formule_data.js",
                    "idee_data.js", "diagnosi.js",
                    "freq_data.js", "ascolto_data.js",
                    "voci_cv_data.js", "devolucion_data.js", "porque_data.js", "escritura_plus_data.js",
                    "variaciones_data.js", "escritos_data.js", "desglose_data.js", "mediacion_data.js",
                    "fuera_data.js", "grilla_data.js"],
          data: ["course.json", "toque.json"] }
  };

  // {lang: archivo} vive en docs/lang/<código>/; {core: archivo} en docs/js/;
  // {shared: archivo} en docs/lang/ (datos de los dos idiomas, van con el núcleo).
  var ORDER = [
    { lang: "lang.js" }, { lang: "escena.js" }, { core: "colores.js" }, { lang: "rules.js" }, { lang: "conjugator.js" },
    { core: "iconos.js" }, { core: "camino.js" }, { core: "engine.js" }, { core: "voces.js" }, { core: "ambiente.js" }, { core: "ia.js" }, { core: "errores.js" },
    { lang: "frasi_data.js" }, { lang: "trabajo_data.js" }, { core: "frasi.js" },
    { lang: "formule_data.js" }, { core: "formule.js" },
    { lang: "lab_data.js" }, { core: "lab.js" },
    { lang: "letture_settimana.js" }, { lang: "tramo_data.js" }, { lang: "letture_data.js" }, { lang: "idee_data.js" }, { lang: "puntate_data.js" }, { lang: "puntate2_data.js" }, { lang: "debate_data.js" }, { lang: "reale_data.js" }, { core: "letture.js" }, { core: "puntate.js" }, { core: "debate.js" }, { core: "reale.js" }, { lang: "expediente_data.js" }, { core: "expediente.js" }, { lang: "enigmas_data.js" }, { core: "enigmas.js" }, { lang: "antes_data.js" }, { shared: "hilos_data.js" }, { shared: "hilos_titulos.js" }, { core: "hilo.js" }, { core: "escuchar.js" },
    { lang: "notar_data.js" }, { lang: "razones_data.js" }, { core: "lezione.js" },
    { lang: "mapas_data.js" }, { core: "mapas.js" },
    { lang: "diagnosi.js" }, { core: "corrector.js" }, { lang: "scrivi.js" },
    { core: "banca.js" }, { lang: "freq_data.js" }, { core: "frequenza.js" },
    { lang: "ascolto_data.js" }, { lang: "dictogloss_data.js" }, { lang: "esame_data.js" }, { lang: "voci_cv_data.js" }, { lang: "audio_data.js" },
    { core: "suoni.js" },
    { core: "ubicacion.js" },
    { lang: "duelli_data.js" }, { core: "duelli.js" },
    { lang: "sentido_data.js" }, { core: "sentido.js" }, { lang: "prep_data.js" }, { core: "preposiciones.js" }, { lang: "eligiendo_data.js" }, { core: "eligiendo.js" }, { lang: "crase_data.js", solo: ["pt"] }, { core: "crase.js" }, { lang: "verbos_data.js" }, { core: "verbos.js" }, { lang: "enredos_data.js" }, { core: "vinetas.js" }, { core: "vinetas_dic.js" }, { lang: "contrastes_data.js" }, { core: "contrastes.js" }, { core: "enredos.js" }, { lang: "claves_data.js" }, { core: "claves.js" },
    { lang: "oido_data.js" }, { lang: "calcos_data.js", solo: ["it", "pt"] }, { lang: "cadena_data.js", solo: ["de", "el"] }, { core: "finos.js" }, { lang: "taller_data.js" }, { core: "taller.js" },
    { lang: "tropiezos_data.js", solo: ["de", "el"] }, { core: "tropiezos.js" }, { lang: "devolucion_data.js" }, { core: "devolucion.js" }, { core: "orden.js" }, { core: "juez.js" }, { core: "hoja.js" },
    { lang: "apoyo_data.js" }, { core: "apoyo.js" }, { lang: "citas_data.js" },
    { lang: "porque_data.js" }, { core: "porque.js" },
    { lang: "escritura_plus_data.js" }, { core: "escritura_plus.js" },
    { lang: "grilla_data.js" }, { core: "grilla.js" },
    { lang: "variaciones_data.js" },
    { lang: "escritos_data.js" },
    { core: "variaciones.js" },
    { core: "ctest.js" },
    { core: "ordenar.js" },
    { core: "escritos.js" },
    { lang: "desglose_data.js" },
    { core: "voci.js" }, { core: "rivales.js" }, { core: "drills.js" }, { core: "rondas.js" }, { core: "bloques.js" }, { core: "desglose.js" },
    { core: "referencia.js" },
    { core: "reglas.js" }, { core: "cual.js" }, { core: "explicame.js" }, { core: "porque_hueco.js" }, { core: "unamas.js" }, { core: "estacion.js" }, { core: "esencial.js" }, { core: "puedo.js" },
    { lang: "biblioteca_data.js" }, { core: "biblioteca.js" },
    { shared: "tres_lenguas_data.js" }, { core: "tres_lenguas.js" },
    { lang: "radio_data.js" }, { core: "radio.js" },
    { lang: "mediacion_data.js" }, { core: "mediacion.js" }, { core: "tramo.js" },
    { lang: "fuera_data.js" }, { core: "fuera.js" }, { core: "trabajo.js" },
    { core: "trampas.js" },
    { core: "plan.js" }, { core: "progreso.js" }, { core: "inicio.js" },
    { core: "capas.js" }, { core: "nube.js" }, { core: "qr.js" }, { core: "rol.js" }, { core: "tarea.js" }, { core: "teclado.js" },
    { lang: "estrategia_data.js" }, { core: "estrategia.js" },
    { core: "libro.js" }, { lang: "gramlet_data.js" }, { core: "repasoleer.js" },
    { core: "buscador.js" },
    { core: "app.js" }
  ];

  // What app.js fetches from the package (lang/<código>/data/).
  var DATA = ["course.json", "bank.json", "glossario.json", "frequenza.json"];

  var KEY = "c1.lang";

  function src(entry, code) {
    if (entry.shared) return "lang/" + entry.shared;
    return entry.lang ? "lang/" + code + "/" + entry.lang : "js/" + entry.core;
  }

  /* Every file of the core (docs/js/) and of one package, relative to
     docs/: what the service worker keeps for offline use. */
  // Does the package have this file?  (missing: not yet, see LANGS.de)
  function has(entry, code) {
    if (entry.solo && entry.solo.indexOf(code) < 0) return false;       // solo: the languages it was made for
    return !(entry.lang && LANGS[code] && (LANGS[code].missing || []).indexOf(entry.lang) >= 0);
  }

  function coreFiles() {
    return ORDER.filter(function (e) { return e.core || e.shared; }).map(function (e) { return src(e); });
  }
  function langFiles(code) {
    var base = "lang/" + code + "/";
    return ORDER.filter(function (e) { return e.lang && has(e, code); }).map(function (e) { return src(e, code); })
      .concat([base + "theme.css"])
      .concat(LANGS[code].fonts.map(function (f) { return base + f; }))
      .concat((LANGS[code].data || DATA).map(function (f) { return base + "data/" + f; }));
  }

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } }

  function chosen() {
    var m = /[?&]lang=(\w+)/.exec(location.search);
    if (m && LANGS[m[1]]) { set(KEY, m[1]); return m[1]; }
    var saved = get(KEY);
    if (saved && LANGS[saved]) return saved;
    // Quien ya estudiaba sigue en su idioma, sin preguntar (italiano primero:
    // esta es la dirección de La Via C1).
    for (var c in LANGS) {
      if (get(LANGS[c].storage + ".save.v1")) { set(KEY, c); return c; }
    }
    return null;
  }

  // The colors of the browser bar, the title and the fonts of the language,
  // before anything is drawn.
  function dress(code) {
    var L = LANGS[code], doc = document;
    doc.documentElement.setAttribute("data-lang", code);
    doc.title = L.brand + " — " + (code === "de" ? L.name : L.name.toLowerCase());   // Deutsch: sustantivo, con mayúscula
    Array.prototype.forEach.call(doc.querySelectorAll('meta[name="theme-color"]'), function (m) {
      m.content = /dark/.test(m.media || "") ? L.themeColor.dark : L.themeColor.light;
    });
    var at = doc.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (at) at.content = L.name;
    if (L.fonts.length) {
      var pre = doc.createElement("link");
      pre.rel = "preload"; pre.as = "font"; pre.type = "font/woff2"; pre.crossOrigin = "anonymous";
      pre.href = "lang/" + code + "/" + L.fonts[0];
      doc.head.appendChild(pre);
    }
    var css = doc.createElement("link");
    css.rel = "stylesheet";
    css.href = "lang/" + code + "/theme.css";
    doc.head.appendChild(css);
    // the look of the 4.0, over the colors and the letters of the theme
    var v4 = doc.createElement("link");
    v4.rel = "stylesheet";
    v4.href = "css/v4.css";
    doc.head.appendChild(v4);
  }

  /* All the scripts at once with async = false: the browser downloads them
     in parallel and runs them in order (one after the other took 17 s on a
     slow phone line).  The course and the bank start downloading now too,
     not when app.js asks for them. */
  function load(code) {
    dress(code);
    ["course.json", "bank.json"].filter(function (f) { return (LANGS[code].data || DATA).indexOf(f) >= 0; }).forEach(function (f) {
      var l = document.createElement("link");
      l.rel = "preload"; l.as = "fetch"; l.crossOrigin = "anonymous";
      l.href = "lang/" + code + "/data/" + f;
      document.head.appendChild(l);
    });
    var failed = false;
    ORDER.forEach(function (entry) {
      if (!has(entry, code)) return;
      var s = document.createElement("script");
      s.src = src(entry, code);
      s.async = false;
      s.onerror = function () {
        if (failed) return;
        failed = true;
        var app = document.getElementById("app");
        if (app) app.innerHTML = '<div class="card"><p>No se pudo cargar ' + s.src + ". Revisá la conexión y volvé a abrir.</p></div>";
      };
      document.body.appendChild(s);
    });
  }

  /* Each card shows the landscape of its language (lang/<código>/escena.js,
     drawn by js/camino.js).  They come after the page, one by one: with no
     network or an old browser the cards stay with their plain color. */
  function landscapes(app) {
    var night = !!(root.matchMedia && root.matchMedia("(prefers-color-scheme: dark)").matches), codes = Object.keys(LANGS);
    var one = function (file, then) {
      var s = document.createElement("script");
      s.src = file; s.onload = then; s.onerror = function () { /* the plain card */ };
      document.body.appendChild(s);
    };
    one("js/camino.js", function next() {
      var c = codes.shift();
      if (!c || !root.Camino) return;
      one("lang/" + c + "/escena.js", function () {
        var b = app.querySelector(".pick-lang." + c);
        if (b && root.ESCENA) {
          var d = document.createElement("span");
          d.className = "vista"; d.setAttribute("aria-hidden", "true");
          d.innerHTML = '<svg viewBox="0 0 430 342" preserveAspectRatio="xMidYMax slice">' + root.ESCENA.hero(root.Camino.kit, night).replace(/cielo/g, "cielo-" + c) + "</svg>";
          b.insertBefore(d, b.firstChild);
          b.className += " con-vista";
        }
        next();
      });
    });
  }

  /* El selector: una tarjeta por idioma, cada una con su mundo (el cielo
     de una plaza italiana y su placa de travertino; el mar de Ipanema, las
     ondas del calçadão y la placa azul de Río; el cielo de Baviera con sus
     Rauten, los Alpes y el cartel de madera de un Wirtshaus; el Egeo, las
     casas de cal y la placa azul de una calle de las Cícladas). */
  var PLATE = { it: ["la", "Via C1"], pt: ["rua", "Rumo C1"], de: ["der", "Weg C1"], el: ["ο", "Δρόμος C1"] };
  function picker() {
    var app = document.getElementById("app");
    document.documentElement.setAttribute("data-lang", "pick");
    app.innerHTML = '<div class="pick"><img class="pick-logo" src="icons/icon.svg" alt="">' +
      "<h1>¿Qué idioma estudiás?</h1>" +
      "<p>Podés cambiarlo cuando quieras desde tu perfil. Cada idioma guarda su propio progreso.</p>" +
      Object.keys(LANGS).map(function (c) {
        var L = LANGS[c], pl = PLATE[c] || ["", L.brand];
        return '<button class="pick-lang ' + c + '" data-lang="' + c + '">' +
          '<span class="plate"><small>' + pl[0] + "</small><b>" + pl[1] + "</b></span>" +
          '<span class="name">' + L.brand + " · " + L.name + '</span><span class="flag" aria-hidden="true">' + L.flag + "</span>" +
          '<span class="blurb">' + L.blurb + "</span></button>";
      }).join("") +
      '<p class="pick-foot">Hecha para hispanohablantes rioplatenses. Anda sin internet.</p></div>';
    landscapes(app);
    Array.prototype.forEach.call(app.querySelectorAll(".pick-lang"), function (b) {
      b.addEventListener("click", function () {
        var code = b.getAttribute("data-lang");
        set(KEY, code);
        app.innerHTML = '<div class="card"><p class="muted">Cargando…</p></div>';
        load(code);
      });
    });
  }

  /* Cambiar de idioma desde la app (Io / Eu). */
  function switchTo(code) {
    if (!LANGS[code]) return;
    set(KEY, code);
    location.href = location.pathname;
  }

  var api = { LANGS: LANGS, ORDER: ORDER, DATA: DATA, KEY: KEY, src: src, switchTo: switchTo,
              coreFiles: coreFiles, langFiles: langFiles, has: has, installPrompt: null };

  if (typeof module === "object" && module.exports) { module.exports = api; return; }
  root.Boot = api;
  if (typeof document === "undefined") return;          // the service worker
  // The install prompt can come while the scripts are loading: app.js takes it.
  root.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); api.installPrompt = e; });
  var code = chosen();
  if (code) load(code); else picker();
})(typeof window !== "undefined" ? window : typeof self !== "undefined" ? self : globalThis);
