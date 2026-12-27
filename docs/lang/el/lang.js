/*
 * Δρόμος C1 — el paquete griego (griego moderno): configuración e interfaz.
 *
 * window.LANG lo lee el núcleo (docs/js/*.js): la marca, la voz, el prefijo
 * de guardado, dónde están los datos y todos los textos de la interfaz que
 * dependen de la lengua.  rules.js (LANG.rules) le agrega lo suyo después.
 * Lo que se ve está en griego y en castellano rioplatense, con las islas
 * del Egeo de fondo (el tema: theme.css).  El curso trae las
 * temporadas que estén escritas (tools/el/curso.py) y el paquete todavía no trae todos los
 * módulos (Boot.LANGS.el dice qué archivos le faltan).
 *
 * Lo propio del griego: otro alfabeto.  Los botones que hay que entender
 * desde el primer día (seguir, comprobar) van en castellano; lo griego
 * aparece donde acompaña un ícono o una traducción.  El teclado de la app
 * trae la distribución griega (kbRows) y, con teclado físico, las letras
 * latinas se convierten solas (kbMap, kbDead: js/teclado.js).
 */
(function (root) {
  "use strict";

  // Las interferencias del español que se fosilizan en griego.
  var GREÑOL = [["genero", "el género no es el del castellano: το πρόβλημα, η θάλασσα, ο καφές"],
                ["articulo", "los nombres propios llevan artículo: ο Νίκος, η Μαρία, η Ελλάδα"],
                ["acusativo", "el acusativo cambia el artículo: βλέπω τον Νίκο, θέλω έναν καφέ"],
                ["tilde", "el acento se escribe siempre: καλημέρα, ευχαριστώ"],
                ["aspecto", "después de να y θα, si es una sola vez, el verbo cambia: αγοράζω → θέλω να αγοράσω"],
                ["negacion", "«no» es δεν (δεν πάω), pero después de να es μην (να μην πάω)"],
                ["ortografia", "cinco maneras de escribir «i»: η, ι, υ, ει, οι"],
                ["falso_amigo", "falsos amigos: η εμπάθεια (rencor), ο ιδιώτης (particular), η σκάλα (escalera)"]];

  // Latin key → Greek letter: the standard Greek layout, for a physical
  // keyboard that has no Greek (teclado.js converts while typing).
  var KB_MAP = { q: ";", w: "ς", e: "ε", r: "ρ", t: "τ", y: "υ", u: "θ", i: "ι", o: "ο", p: "π",
                 a: "α", s: "σ", d: "δ", f: "φ", g: "γ", h: "η", j: "ξ", k: "κ", l: "λ",
                 z: "ζ", x: "χ", c: "ψ", v: "ω", b: "β", n: "ν", m: "μ",
                 "á": "ά", "é": "έ", "í": "ί", "ó": "ό", "ý": "ύ", "?": ";" };
  // The accent key of the Greek layout (;), or the acute of a Spanish keyboard: then a vowel.
  var KB_DEAD = { on: [";", "´", "Dead"],
                  to: { "α": "ά", "ε": "έ", "η": "ή", "ι": "ί", "ο": "ό", "υ": "ύ", "ω": "ώ",
                        "Α": "Ά", "Ε": "Έ", "Η": "Ή", "Ι": "Ί", "Ο": "Ό", "Υ": "Ύ", "Ω": "Ώ" } };

  var LANG = {
    code: "el",
    // week 1: writing in Greek is explained in the fifth lesson; the words (they are written) come after
    wordsAfter: { 1: 5 },
    // how long the Greek of the interface goes with its translation (ui.glosa)
    glosaHasta: 4,
    name: "Ελληνικά",
    brand: "Δρόμος C1",
    tts: "el-GR",
    voiceRe: /^el/i,              // any Greek voice
    voicePrefer: /^el[-_]gr/i,
    storage: "dromosc1",          // dromosc1.save.v1, dromosc1.pending.v1…: never change
    base: "lang/el/",
    lt: "el-GR",                  // LanguageTool
    lingualibre: { q: "Q36510", code: "ell", tag: "ell" },
    themeColor: { light: "#a9d8ee", dark: "#0c2238" },
    hyphenWords: false,
    // The letters of a word of this language (the core's default is Latin).
    letters: "a-zà-ÿ\u0370-\u03ff\u1f00-\u1fff",
    // …and the ones that are only its own: what is read aloud (app.js sayOnly)
    ownLetters: "\u0370-\u03ff\u1f00-\u1fff",

    /* Spanish or Greek?  The alphabet says it: anything with a Greek letter
       is Greek, the rest is Spanish (app.js spanishText). */
    spanish: {
      sure: /^[^\u0370-\u03ff\u1f00-\u1fff]*$/,
      notEs: /[\u0370-\u03ff\u1f00-\u1fff]/,
      unknownEs: /./,
      word: /[a-zà-ÿ\u0370-\u03ff\u1f00-\u1fff]+/g,
      es: "", target: "", both: "",
      askTarget: /(en|al) griego/i
    },

    // A gap answer never glues to its neighbour in Greek.
    glue: function () { return null; },

    hlStop: { "ο": 1, "η": 1, "το": 1, "οι": 1, "τα": 1, "τον": 1, "την": 1, "του": 1, "της": 1, "ένας": 1, "μία": 1, "μια": 1, "ένα": 1,
              "και": 1, "είναι": 1, "εγώ": 1, "εσύ": 1, "δεν": 1, "σε": 1, "στο": 1, "στην": 1, "στον": 1, "με": 1, "από": 1, "για": 1, "να": 1, "θα": 1 },

    realVoiceSkip: {},
    pairBar: null,

    // Fallback groups (there is no diagnosis module for Greek yet).
    diagGroups: {
      generic: { lexico: 1, faltante: 1, sobrante: 1, tipeo: 1, vuoto: 1 },
      lexical: { lexico: 1, espanol: 1, falso_amigo: 1, vuoto: 1 },
      slips: { tilde: 1, tipeo: 1 },
      unrecorded: { tipeo: 1, vuoto: 1 }
    },

    interlang: {
      title: "📓 Cuaderno de greñol",
      blurb: "Los errores que el castellano te hace cometer y que, si nadie los corrige, se quedan. Verde: catorce días sin ese error.",
      list: function () { return (root.Diagnosi && root.Diagnosi.GRENOL) || GREÑOL; }
    },

    refNames: {},

    why: [["leer", "📚 Leer historia, política y filosofía"], ["viaje", "⛵ Viajar por las islas"], ["vivir", "🏠 Vivir en Grecia o en Chipre"], ["trabajo", "💼 Trabajo"],
          ["estudio", "🎓 Estudiar allá"], ["familia", "👨‍👩‍👧 Familia y raíces"], ["cultura", "🎭 Música, cine, libros, historia"],
          ["certificado", "📜 El Πιστοποιητικό Ελληνομάθειας"]],

    /* The C1 exam, after the Πιστοποιητικό Ελληνομάθειας of the Centre for
       the Greek Language (esame_data.js). */
    exam: {
      prove: [["ascolto", "Κατανόηση προφορικού λόγου", "🎧"], ["lettura", "Κατανόηση γραπτού λόγου", "📖"], ["strutture", "Γραμματική", "🧩"],
              ["lessico", "Λεξιλόγιο", "📚"], ["scrittura", "Παραγωγή γραπτού λόγου", "✍️"]],
      abilities: { ascolto: "Ακρόαση", lettura: "Ανάγνωση", strutture: "Γραμματική", produzione: "Γραφή" },
      rubric: [["contenido", "Το θέμα"], ["coherencia", "Συνοχή"], ["lexico", "Λεξιλόγιο"], ["gramatica", "Γραμματική"]],   // los criterios de corrector.js (esame)
      kinds: { argomentativo: "Κείμενο γνώμης", formale: "Επίσημο μήνυμα", email: "Μήνυμα σε φίλο", other: "Γράμμα" },
      genres: { argomentativo: "dokimio", formale: "epistoli" },   // la tarea del tramo que lo corrige sin clave
      optional: ["strutture", "lessico"],
      ricName: "Ανασύνθεση",
      provaToast: function (id, name) { return "Εξέταση: " + name; },
      byAbility: "Por habilidad",
      missionSub: "Al estilo del Πιστοποιητικό Ελληνομάθειας, en tres versiones: escuchar, leer y escribir. La gramática y el léxico, opcionales. Mínimo 55 % en cada una.",
      lead: "Tres pruebas al estilo del Πιστοποιητικό Ελληνομάθειας: cada una necesita el <b>55 %</b> y el promedio, el 60 %. La de gramática y la de léxico son opcionales y no cuentan para aprobar. Podés hacerlas en el orden que quieras y repetir una. Hay tres versiones: si no aprobás, el intento siguiente usa otra.",
      sub: {
        ascolto: "una entrevista a dos voces · 8 preguntas y 4 huecos",
        lettura: "un texto largo (títulos por párrafo y verdadero o falso) y seis párrafos para ordenar",
        strutture: "20 huecos y transformaciones",
        lessico: "12 de formar palabras y elegir la que va",
        scrittura: "un texto de opinión de unas 210 palabras y una carta formal de unas 150"
      },
      final: "Τελική εξέταση", levelC1: "Επίπεδο Γ1", passed: "Πέρασες την εξέταση.",
      deliver: "Entregar", transcript: "La transcripción",
      vfHelp: "verdadera o falsa", vf: "Σωστό ή λάθος", yes: "σωστό", no: "λάθος",
      writing: "Γραφή"
    },

    /* The shareable card: the Aegean sky and sea, a whitewashed village on
       the caldera with a blue dome, and a meander along the bottom. */
    card: {
      file: "dromos-c1-",
      frame: function (g, W, H) {
        var grad = g.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, "#8fcbea"); grad.addColorStop(0.55, "#d9effa"); grad.addColorStop(1, "#1f6fb5");
        g.fillStyle = grad; g.fillRect(0, 0, W, H);
        // the sea
        g.fillStyle = "#1560a8"; g.fillRect(0, H * 0.72, W, H * 0.28);
        // the white houses on the cliff, stepped
        g.fillStyle = "#ffffff";
        [[0.04, 0.6, 0.12, 0.2], [0.14, 0.52, 0.1, 0.28], [0.22, 0.58, 0.12, 0.22], [0.72, 0.56, 0.12, 0.24], [0.82, 0.5, 0.1, 0.3], [0.9, 0.6, 0.1, 0.2]]
          .forEach(function (r) { g.fillRect(r[0] * W, r[1] * H, r[2] * W, r[3] * H); });
        // a blue dome with its cross
        g.fillStyle = "#1560a8"; g.beginPath(); g.arc(0.19 * W, 0.52 * H, 0.04 * W, Math.PI, 0); g.fill();
        g.fillRect(0.19 * W - 1.5, 0.52 * H - 0.04 * W - 12, 3, 12); g.fillRect(0.19 * W - 5, 0.52 * H - 0.04 * W - 9, 10, 3);
        // the meander (greca) along the bottom edge
        g.fillStyle = "#ffffff"; g.fillRect(0, H - 24, W, 24);
        g.strokeStyle = "#1560a8"; g.lineWidth = 3;
        for (var x = 4; x < W; x += 24) {
          g.beginPath(); g.moveTo(x, H - 4); g.lineTo(x, H - 20); g.lineTo(x + 16, H - 20); g.lineTo(x + 16, H - 9);
          g.lineTo(x + 7, H - 9); g.lineTo(x + 7, H - 14); g.stroke();
        }
        // the card: lime white with a blue edge and a blue header
        g.fillStyle = "#fffefb"; g.fillRect(40, 36, W - 80, H - 110);
        g.strokeStyle = "#1560a8"; g.lineWidth = 6; g.strokeRect(40, 36, W - 80, H - 110);
        g.fillStyle = "#1560a8"; g.fillRect(40, 36, W - 80, 44);
      },
      head: { y: 66, color: "#ffffff" },
      text: "#14283c", muted: "#55667a",
      rank: { font: "bold 56px Georgia, serif", y: 150 },
      lines: [200, 240, 276]
    },

    // Confetti: the blue of the domes, the bougainvillea, the sun, the olive, and a ferry, an olive, an amphora.
    confetti: { bits: ["⛵", "🫒", "🏺", "🐙", "🌊", "🏛️"], n: 30, ms: 2900,
                colors: ["--mar", "--mar-claro", "--sol", "--mata", "--ceu", "--coral", "--bugan"], fallback: "#1560a8" },

    ui: {

      searchEx: "genitivo, viajar, Σωκράτης…",
      langEs: "griego",
      wordAdj: "griega",
      // Three places (4.0): the path of the week, the library with everything, and the profile
      tabs: [["oggi", "🧭", "Δρόμος"], ["biblio", "📚", "Βιβλιοθήκη"], ["io", "👤", "Εγώ"]],
      // The steps of the path (docs/js/camino.js)
      steps: { leccion: "Μάθημα", palabras: "Λέξεις", practica: "Εξάσκηση", duelo: "Μονομαχία", caso: "Η υπόθεση", enigma: "Ο γρίφος", enredo: "Ο κόμπος", historia: "Η ιστορία", leer: "Διάβασμα", escucha: "Ακρόαση", escribir: "Γράψιμο", dilema: "Το δίλημμα", repaso: "Επανάληψη", jefe: "Η δοκιμασία" },
      // The training of every week and the readings (app.js allMaterialCard).
      allTabs: [["frasi", "⛵", "Εξάσκηση"], ["leggi", "📖", "Διάβασμα"]],
      allDesc: { frasi: "la práctica de todas las semanas: palabras, repaso y lo que ya viste",
                 leggi: "todas las lecturas (Διαβάζω: historia, filosofía, política) y tu velocidad de lectura" },
      today: "Δρόμος", train: "Εξάσκηση", read: "Διάβασμα", me: "Εγώ",
      path: "Ο Δρόμος", pathEl: "el Δρόμος", pathAl: "al Δρόμος", pathTu: "tu Δρόμος",
      // The logo is a street plate of the islands: white letters on Aegean blue.
      plate: { cls: "placa", sup: "p-sup", main: "p-rua" },
      logo: "Δρόμος C1", level: "Nivel",
      week: "Semana", weekLow: "semana", romanWeeks: false,
      of: " de ",
      glosa: { "Δρόμος": "camino", "Βιβλιοθήκη": "biblioteca", "Εγώ": "yo",
               "Μάθημα": "lección", "Λέξεις": "palabras", "Εξάσκηση": "práctica", "Μονομαχία": "duelo", "Η δοκιμασία": "la prueba", "Διάβασμα": "leer", "Ακρόαση": "escuchar", "Γράψιμο": "escribir", "Επανάληψη": "repaso",
               "Η τελευταία!": "la última", "Σχεδόν!": "casi", "Στα μισά!": "la mitad",
               "Σωστά!": "correcto", "Μπράβο!": "bravo", "Τέλεια!": "perfecto", "Πολύ καλά!": "muy bien", "Ωραία!": "qué bien", "Έτσι!": "así es", "Δεν πειράζει.": "no importa" },
      cheer: { last: "Η τελευταία!", almost: "Σχεδόν!", half: "Στα μισά!" },
      hello: function (h) { return h < 12 ? "Καλημέρα! ☀️" : h < 20 ? "Καλησπέρα! ⛵" : "Καλησπέρα! 🌙"; },
      pausaUna: "un διάλειμμα",
      pausaBtn: "<b>Διάλειμμα</b><small>el recreo: 3 minutos con lo de tu semana</small>",
      daily: "Desafío del día", dailyWon: "🎯 Desafío del día ganado. Μπράβο!",
      review: "Repaso", reviewEl: "el repaso", micro: "Repaso 2 min",
      words: "Λέξεις", wordsFreq: "Palabras frecuentes",
      wordOrNot: "¿Palabra o no?", wordYes: "✓ Palabra", wordNo: "✗ No existe",
      lampo: "Αστραπή", lampoEl: "La Αστραπή",
      boss: "examen de la etapa", Boss: "Examen de la etapa", bosses: "Exámenes de etapa aprobados", bossesN: "exámenes de etapa de 4",
      pathLead: "Griego moderno desde el alfabeto, semana a semana. Cada semana tiene <b>3 estrellas</b>: " +
        "jugar la lección, superar la semana y dominarla.",
      fraseDay: "Για σήμερα · para hoy, en griego",   // a phrase; in week 1, a word (no scene is open yet)
      calendarGreen: "verde",
      ponte: "Del español al griego con reglas.",
      falsi: "Falsos amigos", capire: "Entender",
      suoni: "Sonidos", suoniSub: "Las cinco «i», δ y ντ, γ y γκ, θ, χ: ¿cuál escuchaste?",
      tr: "Traducí", gap: "Conjugá en contexto", err: "Encontrá el error",
      forme: "Formas", formeSub: "Artículos, plurales y casos.",
      formeMission: "Artículos, plurales y casos, generados del banco.",
      scenes: "Frases",
      stories: "Historias de la semana", easyListen: "Escucha tranquila",
      series: { flood: "Πλημμύρα", settimana: "Διαβάζω", main: "Ο Μαρτίν στην Ελλάδα" },
      karaoke: "Leer y escuchar",
      theoryBack: "← a la semana", theory: "Teoría · semana ",
      right: ["Σωστά!", "Μπράβο!", "Τέλεια!"], wasThis: "Era así:",
      next: "Seguir →", check: "Comprobar",
      inLang: "στα ελληνικά… (en griego)",
      // the accented vowels, in their own row on top of the app's keyboard
      // (teclado.js puts there the keys that are not in the rows) and in
      // the row of accents of every exercise
      keys: ["ά", "έ", "ή", "ί", "ό", "ύ", "ώ", "ϊ", "ϋ"],
      // the Greek layout, as on a phone
      kbRows: ["ςερτυθιοπ", "ασδφγηξκλ", "ζχψωβνμ"],
      // the question mark of Greek, next to the space bar
      kbQuestion: ";",
      // with a mouse too: the learner's keyboard has no Greek letters
      kbAlways: true,
      kbMap: KB_MAP, kbDead: KB_DEAD,
      giusto: ["Σωστά!", "Μπράβο!", "Τέλεια!", "Πολύ καλά!", "Ωραία!", "Έτσι!"],
      quasi: "¡Casi! Σχεδόν: un detalle.",
      sbagliato: ["Δεν πειράζει. Era así:", "No pasa nada. Era así:", "Tranqui, era así:"],
      keywordEx: "«η σκάλα» → escalera, no escala",
      pausa: "Διάλειμμα", sfida: "Desafío", examC1: "Examen C1",
      perfectWeek: "¡Semana perfecta! Τέλεια!",
      great: "🏆 Άριστα! ¡Excelente!", good: "👏 Μπράβο! ¡Muy bien!",
      chal: "Desafíos", chalLead: "Desafíos extra de la semana: cada uno es una ronda corta, con corrección. ",
      scrivi: "Γράψε", parla: "Μίλα", storia: "Historia", storiaOf: "de la semana", storiaArea: "Historia de la semana",
      metaEx: "«En seis meses pido un φραπέ en Naxos sin pensar»",
      freqNote: "Palabras por frecuencia: las 2.000 más frecuentes cubren más del 80 % de lo que se dice. ",
      exportFile: "dromos-c1-copia-", icsFile: "griego-diario.ics", icsId: "EL",
      icsSummary: "☕ Διάλειμμα: 3 minutos de griego", icsAlarm: "Πάμε! 3 minutos de griego",
      dgNotes: "Σάββατο… φίλοι… ευτυχώς…", dgText: "Reconstruí el texto…",
      parlaIn: "Γράψε στα ελληνικά…", send: "Enviar", hi: "Γεια σου! Τι κάνεις;", ok: "Entendido.",
      sello: "ΕΛΛΑΣ",   // la estampilla de la hoja (camino.js)
      scriviIn: "Γράψε εδώ, στα ελληνικά…",
      switchTo: "Cambiar a Italiano 🇮🇹", switchCode: "it",
      // All 52 weeks are there, not every module: the
      // first start says what a week brings (inicio.js) and gives no date.
      partial: {
        pace: "Son 52 semanas en cuatro temporadas, del alfabeto a la gramática de C1. Con 20 minutos, 5 días por semana, es un año. Al final leés textos de nivel B2 con soltura; para el C1 de verdad hace falta además leer y escuchar mucho fuera de la app.",
        path: "las 52 semanas en cuatro temporadas, del alfabeto a C1; cada semana trae sus palabras, sus misiones, dos lecturas y más práctica.",
        weekSteps: "<li>📖 desde la semana 3, una lectura: historia, filosofía, política</li><li>☕ el διάλειμμα (el recreo) y el repaso</li>"
      }
    }
  };

  root.LANG = LANG;
})(typeof window !== "undefined" ? window : globalThis);
