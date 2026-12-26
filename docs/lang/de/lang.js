/*
 * Weg C1 — el paquete alemán: configuración e interfaz.
 *
 * window.LANG lo lee el núcleo (docs/js/*.js): la marca, la voz, el prefijo
 * de guardado, dónde están los datos y todos los textos de la interfaz que
 * dependen de la lengua.  rules.js (LANG.rules) le agrega lo suyo después.
 * Lo que se ve está en alemán y en castellano rioplatense, con Baviera de
 * fondo (el tema: theme.css).  El curso tiene las 52 semanas de A1 a C1, pero el paquete
 * todavía no trae todos los módulos (Boot.LANGS.de dice qué archivos le faltan).
 */
(function (root) {
  "use strict";

  // Las interferencias del español que se fosilizan en alemán.
  var DEUTSPAÑOL = [["genero", "el género no es el del castellano: das Mädchen, die Sonne, der Mond"],
                    ["mayuscula", "los sustantivos van con mayúscula: der Tisch, das Haus"],
                    ["orden", "el verbo en segundo lugar: Heute arbeite ich (no «Heute ich arbeite»)"],
                    ["sujeto", "el sujeto no se omite: ich bin, no «bin»"],
                    ["acusativo", "acusativo masculino: Ich habe einen Bruder"],
                    ["kein", "kein/keine para negar sustantivos: Ich habe kein Auto"],
                    ["umlaut", "las diéresis cambian la palabra: schon / schön, Bruder / Brüder"],
                    ["falso_amigo", "falsos amigos: Gift (veneno), bekommen (recibir), also (entonces)"]];

  var LANG = {
    code: "de",
    glosaHasta: 4, wordsAfter: {},       // see docs/lang/el/lang.js
    name: "Deutsch",
    brand: "Weg C1",
    tts: "de-DE",
    voiceRe: /^de/i,              // any German voice…
    voicePrefer: /^de[-_]de/i,    // …the ones from Germany first
    storage: "wegc1",             // wegc1.save.v1, wegc1.pending.v1…: never change
    base: "lang/de/",
    lt: "de-DE",                  // LanguageTool
    lingualibre: { q: "Q188", code: "deu", tag: "deu" },
    themeColor: { light: "#bfdcf3", dark: "#13253c" },
    hyphenWords: false,

    /* Spanish or German?  What is read aloud after an answer is only German:
       a Spanish gloss or option is never read with the German voice
       (app.js spanishText). */
    spanish: {
      sure: /[ñ¿¡áéíóú]|ción\b|(?:^|\s)ll/i,
      notEs: /[äöüß]|sch|tz|\b(der|die|das|und|ist|nicht|ich)\b/i,
      unknownEs: /[dz]$/,
      word: /[a-zà-ÿß]+/g,
      es: "el los las y es muy pero yo hay cuando donde en usted ustedes bien también ella ellos ellas " +
          "nosotros ni con un una del al lo hoy mañana tengo estoy soy hacer hace puede quiero gracias hola sí qué " +
          "cómo dónde mi su sus mucho mucha nuevo bueno buena noche día después ahora aquí entonces siempre " +
          "todavía él eso esto más tiene tienen",
      target: "der die das den dem des ein eine einen einem kein keine ich du er sie es wir ihr bin bist ist sind seid " +
              "habe hast hat haben nicht und oder aber auch mit von zu im aus wie wo was wer woher heiße heißt " +
              "komme kommst kommt wohne wohnst möchte möchtest ja nein bitte danke guten tag morgen abend gute nacht um uhr am " +
              "heute hier sehr gut viel noch schon jetzt immer",
      both: "a de se me te que por para como nada algo casa hora foto la o en an so",
      askTarget: /(en|al) alem[áa]n/i
    },

    // A gap answer never glues to its neighbour in German.
    glue: function () { return null; },

    hlStop: { der: 1, die: 1, das: 1, den: 1, dem: 1, ein: 1, eine: 1, und: 1, ist: 1, ich: 1, du: 1, er: 1, sie: 1, es: 1,
              wir: 1, ihr: 1, nicht: 1, in: 1, im: 1, am: 1, um: 1, zu: 1, mit: 1, von: 1, aus: 1 },

    // The file name of a recording says the umlauts: every pair may use a real speaker.
    realVoiceSkip: {},
    pairBar: null,

    // Fallback groups (there is no diagnosis module for German yet).
    diagGroups: {
      generic: { lexico: 1, faltante: 1, sobrante: 1, tipeo: 1, vuoto: 1 },
      lexical: { lexico: 1, espanol: 1, falso_amigo: 1, vuoto: 1 },
      slips: { umlaut: 1, tipeo: 1 },
      unrecorded: { tipeo: 1, vuoto: 1 }
    },

    interlang: {
      title: "📓 Cuaderno de deutspañol",
      blurb: "Los errores que el castellano te hace cometer y que, si nadie los corrige, se quedan. Verde: catorce días sin ese error.",
      list: function () { return (root.Diagnosi && root.Diagnosi.DEUTSPANOL) || DEUTSPAÑOL; }
    },

    refNames: {},

    why: [["leer", "📚 Leer historia, política y filosofía"], ["viaje", "🧳 Viajar"], ["vivir", "🏠 Vivir en Alemania, Austria o Suiza"], ["trabajo", "💼 Trabajo"],
          ["estudio", "🎓 Estudiar allá"], ["familia", "👨‍👩‍👧 Familia y raíces"], ["cultura", "🎻 Música, cine, libros"],
          ["goethe", "📜 El Goethe-Zertifikat"]],

    /* The C1 exam, after the Goethe-Zertifikat (esame_data.js). */
    exam: {
      prove: [["ascolto", "Hören", "🎧"], ["lettura", "Lesen", "📖"], ["strutture", "Strukturen", "🧩"],
              ["lessico", "Wortschatz", "📚"], ["scrittura", "Schreiben", "✍️"]],
      abilities: { ascolto: "Hören", lettura: "Lesen", strutture: "Strukturen", produzione: "Schreiben" },
      rubric: [["contenido", "Erfüllung der Aufgabe"], ["coherencia", "Kohärenz"], ["lexico", "Wortschatz"], ["gramatica", "Strukturen"]],   // los criterios de corrector.js (esame)
      kinds: { argomentativo: "Meinungstext", formale: "Formelle E-Mail", email: "E-Mail an einen Freund", other: "Brief" },
      genres: { argomentativo: "eroerterung", formale: "formeller_brief" },   // la tarea del tramo que lo corrige sin clave
      optional: ["strutture", "lessico"],
      ricName: "Rekonstruktion",
      provaToast: function (id, name) { return "Prüfung: " + name; },
      byAbility: "Por habilidad",
      missionSub: "Al estilo del Goethe-Zertifikat, en tres versiones: escuchar, leer y escribir. La gramática y el léxico, opcionales. Mínimo 55 % en cada una.",
      lead: "Tres pruebas al estilo del Goethe-Zertifikat: cada una necesita el <b>55 %</b> y el promedio, el 60 %. La de gramática y la de léxico son opcionales y no cuentan para aprobar. Podés hacerlas en el orden que quieras y repetir una. Hay tres versiones: si no aprobás, el intento siguiente usa otra.",
      sub: {
        ascolto: "una entrevista a dos voces · 8 preguntas y 4 huecos",
        lettura: "un texto largo (títulos por párrafo y verdadero o falso) y seis párrafos para ordenar",
        strutture: "20 huecos y transformaciones",
        lessico: "12 de formar palabras y elegir la que va",
        scrittura: "un aporte a un foro de unas 230 palabras y un mail formal de unas 140"
      },
      final: "Abschlussprüfung", levelC1: "Niveau C1", passed: "Prüfung bestanden.",
      deliver: "Abgeben", transcript: "Die Transkription",
      vfHelp: "verdadera o falsa", vf: "Richtig oder falsch", yes: "richtig", no: "falsch",
      writing: "Schreiben"
    },

    /* The shareable card: the Föhn sky, the Alps below, a strip of white
       and blue Rauten and a wooden Wirtshaus sign with gold letters. */
    card: {
      file: "weg-c1-",
      frame: function (g, W, H) {
        var grad = g.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, "#bfdcf3"); grad.addColorStop(0.6, "#e9f3fb"); grad.addColorStop(1, "#f7f5f0");
        g.fillStyle = grad; g.fillRect(0, 0, W, H);
        // the Alps: the far range with snow, then the near one
        g.fillStyle = "#9cc3e4"; g.beginPath(); g.moveTo(0, H);
        [[0, 0.78], [0.12, 0.6], [0.22, 0.7], [0.36, 0.42], [0.46, 0.6], [0.6, 0.5], [0.72, 0.36], [0.84, 0.56], [1, 0.62], [1, 1]]
          .forEach(function (p) { g.lineTo(p[0] * W, p[1] * H); });
        g.fill();
        g.fillStyle = "#4f8f5a"; g.beginPath(); g.moveTo(0, H);
        [[0, 0.88], [0.2, 0.8], [0.4, 0.86], [0.6, 0.78], [0.8, 0.85], [1, 0.8], [1, 1]]
          .forEach(function (p) { g.lineTo(p[0] * W, p[1] * H); });
        g.fill();
        // the Rauten along the bottom edge
        g.fillStyle = "#ffffff"; g.fillRect(0, H - 22, W, 22);
        g.fillStyle = "#1b6fb3";
        for (var x = 0; x < W; x += 22) { g.beginPath(); g.moveTo(x + 11, H - 22); g.lineTo(x + 22, H - 11); g.lineTo(x + 11, H); g.lineTo(x, H - 11); g.fill(); }
        // the card and its wooden sign
        g.fillStyle = "#fffefa"; g.fillRect(40, 36, W - 80, H - 110);
        g.strokeStyle = "#6e4224"; g.lineWidth = 6; g.strokeRect(40, 36, W - 80, H - 110);
        g.fillStyle = "#6e4224"; g.fillRect(40, 36, W - 80, 44);
      },
      head: { y: 66, color: "#f5d27a" },
      text: "#182433", muted: "#5a6472",
      rank: { font: "bold 56px Georgia, serif", y: 150 },
      lines: [200, 240, 276]
    },

    // Confetti: the blue of the Rauten, the beer gold, the firs, and a Brezel, a Maß, the Alps, a castle.
    confetti: { bits: ["🥨", "🍺", "⛰️", "🏰", "🌲"], n: 30, ms: 2900,
                colors: ["--mar", "--mar-claro", "--sol", "--mata", "--ceu", "--coral", "--holz"], fallback: "#1b6fb3" },

    ui: {

      searchEx: "dativo, viajar, Kant…",
      langEs: "alemán",
      wordAdj: "alemana",
      // Three places (4.0): the path of the week, the library with everything, and the profile
      tabs: [["oggi", "🧭", "Weg"], ["biblio", "📚", "Bibliothek"], ["io", "👤", "Ich"]],
      // The steps of the path (docs/js/camino.js)
      steps: { leccion: "Lektion", palabras: "Wörter", practica: "Übung", duelo: "Duell", caso: "Der Fall", enigma: "Das Rätsel", enredo: "Der Knoten", historia: "Die Geschichte", leer: "Lesen", escucha: "Hören", escribir: "Schreiben", dilema: "Das Dilemma", repaso: "Wiederholung", jefe: "Die Probe" },
      // The training of every week and the readings («Lesen»: app.js allMaterialCard).
      allTabs: [["frasi", "🚋", "Training"], ["leggi", "📖", "Lesen"]],
      allDesc: { frasi: "la práctica de todas las semanas: palabras, repaso y lo que ya viste",
                 leggi: "todas las lecturas («Lesen»: historia, filosofía, política y vida) y tu velocidad de lectura" },
      today: "Weg", train: "Training", read: "Lesen", me: "Ich",
      path: "Der Weg", pathEl: "el Weg", pathAl: "al Weg", pathTu: "tu Weg",
      // The logo is a Wirtshaus sign (carved wood, gold letters): «Weg» is the way.
      plate: { cls: "placa", sup: "p-sup", main: "p-rua" },
      logo: "Weg C1", level: "Stufe",
      week: "Woche", weekLow: "semana", romanWeeks: false,
      of: " de ",
      // what the interface says in the language, with its translation while it is new (LANG.glosaHasta)
      glosa: { "Weg": "camino", "Bibliothek": "biblioteca", "Ich": "yo",
               "Lektion": "lección", "Wörter": "palabras", "Übung": "práctica", "Duell": "duelo", "Lesen": "leer", "Hören": "escuchar", "Schreiben": "escribir", "Wiederholung": "repaso", "Die Probe": "la prueba",
               "Die letzte!": "la última", "Fast geschafft!": "ya casi", "Halbzeit!": "la mitad",
               "Richtig!": "correcto", "Genau!": "exacto", "Sehr gut!": "muy bien", "Prima!": "bárbaro", "Toll!": "genial", "Macht nichts.": "no importa", "Kein Problem.": "no hay problema" },
      cheer: { last: "Die letzte!", almost: "Fast geschafft!", half: "Halbzeit!" },
      hello: function (h) { return h < 11 ? "Guten Morgen! ☀️" : h < 18 ? "Guten Tag! 🥨" : "Guten Abend! 🌙"; },
      pausaUna: "una Kaffeepause",
      pausaBtn: "<b>Kaffeepause</b><small>3 minutos con lo de tu semana</small>",
      daily: "Aufgabe des Tages", dailyWon: "🎯 Aufgabe des Tages geschafft",
      review: "Wiederholung", reviewEl: "la Wiederholung", micro: "Wiederholung 2 min",
      words: "Wörter", wordsFreq: "Häufige Wörter",
      wordOrNot: "Wort oder nicht?", wordYes: "✓ Wort", wordNo: "✗ Kein Wort",
      lampo: "Blitz", lampoEl: "El Blitz",
      boss: "examen de la etapa", Boss: "Examen de la etapa", bosses: "Exámenes de etapa aprobados", bossesN: "exámenes de etapa de 4",
      pathLead: "Alemán desde cero hasta C1, en 52 semanas. Cada semana tiene <b>3 estrellas</b>: " +
        "jugar la lección, superar la semana y dominarla.",
      fraseDay: "Wort des Tages",
      calendarGreen: "Grün",
      ponte: "Del español al alemán con reglas.",
      falsi: "Falsche Freunde", capire: "Verstehen",
      suoni: "Laute", suoniSub: "Vocales largas y cortas, las diéresis, ch, sch, z: ¿cuál escuchaste?",
      tr: "Übersetze", gap: "Konjugiere im Kontext", err: "Finde den Fehler",
      forme: "Formen", formeSub: "Artículos, plurales y casos.",
      formeMission: "Artículos, plurales y casos, generados del banco.",
      scenes: "Sätze",
      stories: "Geschichten der Woche", easyListen: "Ruhig zuhören",
      series: { flood: "Flut", settimana: "Lesen", main: "Martín in Berlin" },
      karaoke: "Lesen und hören",
      theoryBack: "← a la semana", theory: "Theorie · semana ",
      right: ["Richtig!", "Super!", "Genau!"], wasThis: "Era así:",
      next: "Weiter →", check: "Prüfen",
      inLang: "auf Deutsch…",
      // the letters a Spanish keyboard does not have at hand, for the
      // phones without long press (and the app's keyboard, teclado.js)
      keys: ["ä", "ö", "ü", "ß"],
      // QWERTY, the one a Spanish speaker types on without thinking; ä ö ü ß
      // go in their own row on top (teclado.js puts there the keys that
      // are not in the rows)
      kbRows: ["qwertyuiop", "asdfghjkl", "zxcvbnm"],
      giusto: ["Richtig!", "Super!", "Genau!", "Sehr gut!", "Prima!", "Toll!"],
      quasi: "Fast! Nur ein Detail.",
      sbagliato: ["Macht nichts. Era así:", "Kein Problem. Era así:", "Tranqui, era así:"],
      keywordEx: "«Gift» → un regalo envenenado",
      pausa: "Kaffeepause", sfida: "Aufgabe", examC1: "Prüfung C1",
      perfectWeek: "¡Perfekte Woche!",
      great: "🏆 ¡Ausgezeichnet!", good: "👏 ¡Sehr gut!",
      chal: "Aufgaben", chalLead: "Desafíos extra de la semana: cada uno es una ronda corta, con corrección. ",
      scrivi: "Schreib", parla: "Sprich", storia: "Geschichte", storiaOf: "der Woche", storiaArea: "Geschichte der Woche",
      metaEx: "«En seis meses pido un Brezel en Múnich sin pensar»",
      freqNote: "Palabras por frecuencia: las 2.000 más frecuentes cubren más del 80 % de lo que se dice. ",
      exportFile: "weg-c1-copia-", icsFile: "aleman-diario.ics", icsId: "DE",
      icsSummary: "☕ Kaffeepause: 3 minutos de alemán", icsAlarm: "Los geht's! 3 minutos de alemán",
      dgNotes: "Samstag… Freunde… zum Glück…", dgText: "Rekonstruiere den Text…",
      parlaIn: "Schreib auf Deutsch…", send: "Senden", hi: "Hallo! Wie geht's?", ok: "Verstanden.",
      sello: "DEUTSCHLAND",   // la estampilla de la hoja (camino.js)
      scriviIn: "Schreib hier, auf Deutsch…",
      switchTo: "Cambiar a Italiano 🇮🇹", switchCode: "it",
      // The 52 weeks are there, but not every module yet: the first start
      // says what a week brings (inicio.js); no pace, so it gives the date for C1.
      partial: {
        path: "las 52 semanas, de A1 a C1, en cuatro temporadas; cada semana trae sus palabras, sus misiones y más práctica.",
        weekSteps: "<li>☕ la Kaffeepause y el repaso</li>"
      }
    }
  };

  root.LANG = LANG;
})(typeof window !== "undefined" ? window : globalThis);
