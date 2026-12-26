/*
 * Segunda historia por entregas del alemán: el Círculo de Viena y Moritz Schlick.
 * Veinte episodios reales (semanas 8 a 26), uno por día de estudio.
 * Formato y controles: tools/lib/check_puntate.py.  Fuentes: el campo «src».
 */
(function (root) {
  "use strict";

  root.PUNTATE2_DATA = {
    "title": "Donnerstag, acht Uhr",
    "titleEs": "Los jueves a las ocho",
    "emoji": "🚋",
    "blurb": "Viena, 1926. Todos los jueves, a las ocho, un grupo de matemáticos y filósofos se junta en un cuarto prestado para pelear por una sola pregunta: ¿qué se puede saber de verdad? Uno de sus alumnos va a cambiarles la vida a todos. Una historia real sobre pensar juntos en una ciudad que deja de querer pensar.",
    "names": "Wien Wiener Moritz Schlick Schlicks Rudolf Carnap Carnaps Otto Neurath Neuraths Olga Hans Hahn Ludwig Wittgenstein Wilhelm Busch Buschs Max Friedrich Waismann Kurt Gödel Gödels Adele Rose Rand Rands Marie Johann Nelböck Nelböcks Sylvia Borowicka Viktor Matejka Albert Hilde Spiel Johannes Sauter Austriacus Schuschnigg Kraft Krafts Karl Menger Marx Ingeborg Bachmann Albert Einstein Hitler Nazis Boltzmanngasse Prinz Eugen Steinhof Heldenplatz Reichsrat Österreich Bonn Prag Moskau Den Haag Holland Rotterdam Zeemanshoop London Oxford Princeton Amerika Japan Russland Indien Deutschland England Berlin",
    "src": [
      ["Orte des Wiener Kreises: exposición digital de la Wienbibliothek im Rathaus, con documentos y testimonios (2025)", "https://online-ausstellungen.wienbibliothek.at/wiener-kreis/en/orte/"],
      ["Rudolf Carnap: Tagebücher 1920-1935 y 1936-1970, edición digital (Universidad de Viena)", "https://valep.vc.univie.ac.at/files/Tagebuecher/"],
      ["Michael Siegert: Mit dem Browning philosophiert. Der Mord an Moritz Schlick (FORVM, 1981), sobre el expediente del juicio", "https://forvm.contextxxi.org/mit-dem-browning-philosophiert.html"],
      ["Karl-Peter Schwarz y Hans Werner Scheidl sobre el crimen, con el artículo de «Austriacus» entero (W. Stangl)", "https://arbeitsblaetter.stangl-taller.at/WISSENSCHAFTPSYCHOLOGIE/PSYCHOLOGEN/SchlickMord.shtml"],
      ["Moritz Schlick (Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/schlick/"],
      ["Otto Neurath (Stanford Encyclopedia of Philosophy)", "https://plato.stanford.edu/entries/neurath/"],
      ["Memories of Otto Neurath, con la anécdota de la «M» (Springer, 1973)", "https://link.springer.com/chapter/10.1007/978-94-010-2525-6_1"],
      ["Rose Rand (Gedenkbuch de la Universidad de Viena)", "https://gedenkbuch.univie.ac.at/en/person/rozalia-rose-rand"],
      ["Viktor Kraft y la demanda de Nelböck (Gedenkbuch de la Universidad de Viena)", "https://gedenkbuch.univie.ac.at/en/page/75/person/viktor-victor-kraft"],
      ["Kurt Gödel (MacTutor, Universidad de St Andrews)", "https://mathshistory.st-andrews.ac.uk/Biographies/Godel/"],
      ["Karl Sigmund: Die Verfolgung und Ermordung des Moritz Schlick (Der Standard, 2016)", "https://www.derstandard.at/story/2000039508140/die-verfolgung-und-ermordung-des-moritz-schlick"],
      ["Reinhard Kleindl: Die Ermordung von «Einsteins Philosoph» (Der Standard, 2026)", "https://www.derstandard.at/story/3000000327279/die-ermordung-von-einsteins-philosophen-und-ihr-langer-nachhall"],
      ["Jordi Cat y Adam Tamas Tuboly (eds.): Neurath Reconsidered (2019), sobre la huida, el campo y los años ingleses", "https://real.mtak.hu/84947/1/NeurathReconsidered.pdf"],
      ["El bote Zeemanshoop y sus pasajeros, 14 y 15 de mayo de 1940 (Wikipedia en neerlandés)", "https://nl.wikipedia.org/wiki/Zeemanshoop_(schip,_1925)"]
    ],
    "episodes": [
      {
        "id": "pu-11",
        "week": 8,
        "level": "A1",
        "emoji": "🐘",
        "title": "Jeden Donnerstag",
        "tema": "sociología",
        "grammar": "los verbos separables (mitkommen, anfangen, zuhören…): el prefijo al final",
        "text": "Wien, 18. November 1926. Es ist Donnerstag, kurz vor acht. Professor Moritz Schlick geht in die Boltzmanngasse 5. Rudolf Carnap kommt mit.\n\nUnten, in einem Zimmer, sind schon zehn oder zwanzig Menschen, Professoren und Studenten. Sie stehen und reden. Dann klatscht Schlick in die Hände, und der Abend fängt an.\n\nWas machen sie? Sie lesen ein Buch. Es ist kurz, aber sehr schwer. Sie lesen einen Satz, dann diskutieren sie, und dann lesen sie weiter.\n\nAuch Otto Neurath kommt am Donnerstag. Er ist groß wie ein Elefant. In Briefen malt er einen Elefanten: Das ist seine Unterschrift. Neurath hört zu. Aber dann ruft er ein Wort dazwischen. Sie lesen weiter, und er ruft es wieder. Schlick hat bald genug. Was ruft der Mann?",
        "gloss": {
          "professor": "profesor (de universidad)",
          "professoren": "profesores (de universidad)",
          "unten": "abajo, en la planta baja",
          "menschen": "personas",
          "reden": "hablan",
          "dann": "después",
          "klatscht": "da una palmada (in die Hände klatschen: golpear las manos)",
          "schwer": "difícil",
          "satz": "oración, frase",
          "diskutieren": "discuten, debaten",
          "weiter": "seguir (weiterlesen: seguir leyendo)",
          "elefant": "elefante",
          "elefanten": "elefante (acusativo)",
          "briefen": "cartas",
          "unterschrift": "firma",
          "hört": "escucha (zuhören: escuchar con atención)",
          "dazwischen": "en el medio (dazwischenrufen: interrumpir gritando)",
          "wort": "palabra",
          "wieder": "otra vez",
          "genug": "bastante (hat genug: está harto)",
          "malt": "dibuja",
          "stehen": "están de pie"
        },
        "questions": [
          [
            "¿Qué hacen los jueves en ese cuarto?",
            ["escriben un libro entre todos", "escuchan la clase de Schlick", "leen un libro frase por frase"],
            "leen un libro frase por frase"
          ],
          [
            "¿Cómo empieza la reunión?",
            ["Schlick golpea las manos", "Neurath dice una palabra", "Carnap lee una frase"],
            "Schlick golpea las manos"
          ],
          [
            "¿Cómo firma Neurath sus cartas?",
            ["con la palabra que grita siempre", "con el dibujo de un elefante", "con la letra de su nombre"],
            "con el dibujo de un elefante"
          ]
        ],
        "vf": [
          ["Das Buch ist kurz.", "richtig"],
          ["Schlick und Carnap kommen am Montag.", "falsch", "Es ist Donnerstag, kurz vor acht"],
          ["Carnap wohnt in der Boltzmanngasse.", "steht nicht im Text"],
          ["Das Buch ist nicht schwer.", "falsch", "Es ist kurz, aber sehr schwer"],
          ["Carnap kennt das Buch schon.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los prefijos que se separaron del verbo y se fueron al final",
          "targets": ["mit", "an", "weiter", "zu", "dazwischen"]
        },
        "guess": {
          "q": "Neurath interrumpe a cada rato con la misma palabra. ¿Cuál es?",
          "options": ["«¡Revolución!»", "«¡Matemática!»", "«¡Metafísica!»"],
          "right": 2
        },
        "idea": {
          "who": "Randall Collins",
          "title": "Las ideas nacen en grupo",
          "text": "Solemos imaginar al pensador solo, con su lámpara. El sociólogo Randall Collins siguió veinticinco siglos de filosofía en «Sociología de las filosofías» (1998) y encontró otra cosa: casi todas las grandes ideas salen de grupos chicos que se ven seguido, cara a cara, y se pelean por un mismo problema. Un cuarto prestado, un día fijo y gente que interrumpe pueden valer más que un genio encerrado."
        }
      },
      {
        "id": "pu-12",
        "week": 8,
        "level": "A1",
        "emoji": "🤫",
        "title": "Das Wort M",
        "tema": "filosofía",
        "grammar": "los verbos separables, también con cambio vocálico (siehst nach, schlägt vor, lädt ein)",
        "text": "«Metaphysik!» Das ruft Neurath. Was ist das? Hier sind zwei Sätze. Satz eins: Der Apfel ist in der Küche. Da siehst du nach. Satz zwei: Die Welt hat eine Seele. Wo siehst du da nach?\n\nSatz zwei ist nicht falsch, sagen die Freunde. Aber man kann ihn nicht prüfen. Er zeigt ein Gefühl, wie Musik.\n\nNeurath stört Schlick. Da schlägt Hans Hahn etwas vor: Neurath soll nur «M» sagen. Jetzt summt Neurath: M, M, M. Bald hat er eine Idee: Er sagt lieber «nicht M», also nur bei Sätzen ohne Metaphysik. Das spart Zeit! So erzählt man es.\n\nUnd das Buch? Der Autor, Ludwig Wittgenstein, wohnt in Wien, aber am Donnerstag kommt er nie. Im Juni 1927 lädt Schlick ihn ein.",
        "gloss": {
          "metaphysik": "metafísica",
          "sätze": "oraciones",
          "satz": "oración, frase",
          "welt": "mundo",
          "seele": "alma",
          "falsch": "falsa",
          "prüfen": "comprobar",
          "zeigt": "muestra",
          "gefühl": "sentimiento",
          "stört": "molesta",
          "schlägt": "(vorschlagen) propone",
          "nur": "solo, nada más que",
          "summt": "tararea, zumba",
          "spart": "ahorra",
          "erzählt": "cuenta (so erzählt man es: así lo cuentan)",
          "nie": "nunca",
          "siehst": "(nachsehen) te fijás",
          "autor": "autor",
          "lieber": "mejor, más bien",
          "sätzen": "oraciones",
          "ohne": "sin",
          "bei": "con, en"
        },
        "questions": [
          [
            "¿Cuál es el problema con «el mundo tiene un alma», según el grupo?",
            ["ya se demostró que es falsa", "no hay manera de comprobarla", "no se entiende lo que dice"],
            "no hay manera de comprobarla"
          ],
          [
            "¿Qué propone Hahn?",
            ["que Neurath no hable más", "que Schlick lea más rápido", "que Neurath diga solo «M»"],
            "que Neurath diga solo «M»"
          ],
          [
            "¿Quién escribió el libro que leen?",
            ["Wittgenstein", "Moritz Schlick", "Hans Hahn"],
            "Wittgenstein"
          ]
        ],
        "vf": [
          ["Wittgenstein kommt jeden Donnerstag.", "falsch", "am Donnerstag kommt er nie"],
          ["Das Buch ist von Ludwig Wittgenstein.", "richtig"],
          ["Das Buch ist teuer.", "steht nicht im Text"],
          ["Satz eins kann man prüfen.", "richtig"],
          ["Wittgenstein kennt Neurath gut.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá las dos partes de siehst … nach y de schlägt … vor",
          "targets": ["siehst", "nach", "schlägt", "vor"]
        },
        "prev": "Viena, 1926: todos los jueves un grupo lee un libro difícil, y Neurath, enorme como un elefante, interrumpe siempre con la misma palabra.",
        "guess": {
          "q": "Antes de presentarles a Wittgenstein, ¿qué les pide Schlick a sus amigos?",
          "options": ["que no discutan con él", "que le hagan todas las preguntas", "que no le nombren el libro"],
          "right": 0
        },
        "idea": {
          "who": "Rudolf Carnap",
          "title": "¿Qué quiere decir una frase?",
          "text": "Para el grupo, una oración dice algo del mundo solo si sabemos qué experiencia la confirmaría o la desmentiría. Lo demás puede consolar o emocionar, pero no informa. Carnap lo dijo en 1932 con malicia: los metafísicos son músicos sin talento musical. La regla tiene un problema serio, que ellos mismos discutieron: ¿con qué experiencia se comprueba la regla? Por eso la fueron corrigiendo durante años."
        }
      },
      {
        "id": "pu-13",
        "week": 9,
        "level": "A1",
        "emoji": "🚋",
        "title": "Fragen Sie nur wenig!",
        "tema": "filosofía",
        "grammar": "el imperativo (Sie y du) y mit der + transporte",
        "text": "Montag, 20. Juni 1927. Heute kommt Wittgenstein. Komm mit! Schlick wohnt in der Prinz-Eugen-Straße. Fahr mit der Straßenbahn, Linie D, und steig aus!\n\nVorher sagt Schlick zu Carnap: Fangen Sie keine Diskussion an! Hören Sie zu, und lassen Sie ihn sprechen! Fragen Sie nur wenig!\n\nDas ist neu für Carnap. Am Donnerstag diskutieren alle, und das ist für sie Philosophie.\n\nDann ist Wittgenstein da. Er sucht jedes Wort, und man sieht den Kampf in seinem Gesicht. Carnap schreibt ins Tagebuch: «Sehr interessanter, origineller, sympathischer Mensch.»\n\nAm 4. Juli sind sie wieder bei Schlick. Zuerst sprechen sie über Mathematik. Dann nimmt Wittgenstein ein Buch und liest vor. Es ist kein Buch über Logik.",
        "gloss": {
          "linie": "línea",
          "vorher": "antes",
          "diskussion": "discusión, debate",
          "hören": "(zuhören) escuchen",
          "lassen": "dejen",
          "wenig": "poco",
          "philosophie": "filosofía",
          "dann": "después",
          "sucht": "busca",
          "wort": "palabra",
          "kampf": "lucha",
          "gesicht": "cara",
          "seinem": "su",
          "tagebuch": "diario personal",
          "origineller": "original",
          "sympathischer": "simpático",
          "mensch": "persona",
          "wieder": "otra vez",
          "bei": "en lo de",
          "zuerst": "primero",
          "mathematik": "matemática",
          "logik": "lógica",
          "diskutieren": "discuten, debaten"
        },
        "questions": [
          [
            "¿Qué consejo da Schlick antes de la visita?",
            ["escuchar mucho y preguntar poco", "discutir con él frase por frase", "hablarle de lógica desde el principio"],
            "escuchar mucho y preguntar poco"
          ],
          [
            "¿Qué es hacer filosofía para el grupo de los jueves?",
            ["discutir entre todos", "escribir en silencio", "escuchar a un maestro"],
            "discutir entre todos"
          ],
          [
            "¿Qué opina Carnap de Wittgenstein después de verlo?",
            ["que es raro, callado y bastante antipático", "que no entiende nada de matemática", "que es interesante, original y simpático"],
            "que es interesante, original y simpático"
          ]
        ],
        "vf": [
          ["Schlick wohnt in der Prinz-Eugen-Straße.", "richtig"],
          ["Carnap findet Wittgenstein nicht interessant.", "falsch", "Sehr interessanter, origineller, sympathischer Mensch"],
          ["Wittgenstein kommt mit der Straßenbahn.", "steht nicht im Text"],
          ["Wittgenstein kommt am Donnerstag zu Schlick.", "falsch", "Montag, 20. Juni 1927. Heute kommt Wittgenstein."],
          ["Wittgenstein liest ein Buch über Logik vor.", "falsch", "Es ist kein Buch über Logik"]
        ],
        "hunt": {
          "label": "Tocá los imperativos (con Sie y con du)",
          "targets": ["komm", "fahr", "steig", "fangen", "hören", "lassen", "fragen"]
        },
        "prev": "El grupo quiere conocer al autor del libro. Schlick por fin invita a Wittgenstein a su casa.",
        "guess": {
          "q": "Wittgenstein abre un libro y lee en voz alta. ¿Qué lee?",
          "options": ["una página nueva sobre los límites del lenguaje", "unas cartas de su familia", "unos versos cómicos que conocen los chicos"],
          "right": 2
        },
        "idea": {
          "who": "Ludwig Wittgenstein",
          "title": "Decir y mostrar",
          "text": "El libro que leían, el «Tractatus» (1921), termina así: de lo que no se puede hablar, hay que callar. Varios del Círculo entendieron: fuera de la ciencia no hay nada que decir. Para Wittgenstein era casi al revés: la ética, la belleza y el sentido de la vida no entran en las frases, pero son lo que más importa, y se muestran en cómo vivimos. Mismo libro, dos lecturas."
        }
      },
      {
        "id": "pu-14",
        "week": 9,
        "level": "A1",
        "emoji": "✉️",
        "title": "Bleiben Sie hier!",
        "tema": "sociología",
        "grammar": "el imperativo con Sie y con du; los verbos del transporte",
        "text": "Es ist Wilhelm Busch! Buschs Verse sind lustig, und fast jedes Kind kennt «Max und Moritz». An anderen Abenden liest Wittgenstein Gedichte aus Indien und dreht den Freunden den Rücken zu. So erzählt man es.\n\nCarnap denkt: Dieser Mann ist wie ein Künstler. 1929 will Wittgenstein nur noch Schlick und Waismann sehen. Für Carnap heißt das: Bleib zu Hause!\n\nDa kommt ein Brief aus Bonn. Die Universität dort ruft: Kommen Sie zu uns, Herr Schlick! Die Stelle ist sehr gut. Und in Wien hat Schlick auch Gegner.\n\nSeine Freunde und Studenten bitten ihn: Gehen Sie nicht weg! Bleiben Sie hier! Schlick denkt lange nach. Steigt er in den Zug ein?",
        "gloss": {
          "verse": "versos",
          "lustig": "divertidos",
          "fast": "casi",
          "anderen": "otras",
          "gedichte": "poemas",
          "dreht": "(den Rücken zudrehen) da la espalda",
          "freunden": "a los amigos",
          "rücken": "espalda",
          "erzählt": "cuenta (so erzählt man es: así lo cuentan)",
          "denkt": "piensa",
          "dieser": "este",
          "künstler": "artista",
          "nur": "solo (nur noch: ya solamente)",
          "brief": "carta",
          "dort": "de ahí, allá",
          "ruft": "llama",
          "uns": "nosotros (zu uns: con nosotros)",
          "stelle": "puesto, trabajo",
          "weg": "afuera (weggehen: irse)",
          "gegner": "adversarios",
          "bitten": "le piden"
        },
        "questions": [
          [
            "¿Qué lee Wittgenstein algunas noches, según cuentan?",
            ["versos sobre la ciudad de Viena", "poemas, de espaldas a los demás", "cartas de Bonn, en voz muy baja"],
            "poemas, de espaldas a los demás"
          ],
          [
            "¿A quiénes quiere ver Wittgenstein desde 1929?",
            ["solo a Schlick y a Carnap", "solo a Carnap y a Waismann", "solo a Schlick y a Waismann"],
            "solo a Schlick y a Waismann"
          ],
          [
            "¿Qué le ofrecen a Schlick en Bonn?",
            ["un puesto muy bueno", "una casa con jardín", "un premio por su libro"],
            "un puesto muy bueno"
          ]
        ],
        "vf": [
          ["Die Verse von Busch sind lustig.", "richtig"],
          ["1929 trifft Wittgenstein nur noch Carnap.", "falsch", "will Wittgenstein nur noch Schlick und Waismann sehen"],
          ["Schlick war schon oft in Bonn.", "steht nicht im Text"],
          ["Viele Kinder kennen «Max und Moritz».", "richtig"],
          ["Schlick hat in Wien Freunde und Gegner.", "richtig"]
        ],
        "hunt": {
          "label": "Tocá los imperativos",
          "targets": ["bleib", "kommen", "gehen", "bleiben"]
        },
        "prev": "Schlick pidió no discutir con Wittgenstein. En la segunda visita, el invitado abre un libro que no es de lógica y lee en voz alta.",
        "guess": {
          "q": "¿Qué decide Schlick?",
          "options": ["se va a Bonn con su familia", "se queda en Viena con el grupo", "se va, pero vuelve cada mes"],
          "right": 1
        },
        "idea": {
          "who": "Albert O. Hirschman",
          "title": "Irse o levantar la voz",
          "text": "Cuando algo anda mal en un país, una empresa o una universidad, quedan dos caminos, dice Hirschman en «Salida, voz y lealtad» (1970): irse, o quedarse y protestar. Lo que inclina la balanza es la lealtad, el cariño por el lugar. La salida es más limpia, pero si se van los que mejor ven los problemas, ¿quién queda para decirlos? Guardá la pregunta: en esta historia vuelve muchas veces."
        }
      },
      {
        "id": "pu-15",
        "week": 10,
        "level": "A1",
        "emoji": "🏘️",
        "title": "Ein Museum ohne Könige",
        "tema": "política",
        "grammar": "los posesivos (sein, ihr), es gibt + acusativo y los adjetivos después de sein",
        "text": "Schlick bleibt! Seine Freunde sind froh. Ihre Gruppe hat jetzt einen Namen: «Der Wiener Kreis». Der Name ist Neuraths Idee.\n\nNeurath hat ein Museum im Rathaus. Dort gibt es keine Könige und kein Gold, nur Bilder. Ein Haus auf dem Bild heißt: tausend Wohnungen. Jeder versteht das.\n\nWien ist «rot» und baut für Arbeiter. Der Karl-Marx-Hof ist noch nicht fertig. Er ist einen Kilometer lang und hat 1382 Wohnungen. Ihre Küche ist klein, aber jede Wohnung hat Wasser, Licht und eine Toilette. Ein Bad gibt es nicht.\n\nDonnerstag, 7. November 1929. Schlick und Carnap sind im Café. Ihr Thema ist heute nicht die Logik: In der Universität gibt es Krawalle. Am Freitag will Carnap seine Vorlesung anfangen. Aber die Tür ist zu.",
        "gloss": {
          "froh": "contentos",
          "kreis": "círculo",
          "rathaus": "municipalidad",
          "dort": "ahí",
          "könige": "reyes",
          "gold": "oro",
          "bilder": "imágenes, dibujos",
          "bild": "imagen, dibujo",
          "rot": "roja (gobernada por los socialdemócratas)",
          "baut": "construye",
          "arbeiter": "obreros",
          "licht": "luz",
          "thema": "tema",
          "logik": "lógica",
          "krawalle": "disturbios, desmanes",
          "vorlesung": "curso (en la universidad)",
          "zu": "cerrada",
          "gruppe": "grupo",
          "fertig": "terminado"
        },
        "questions": [
          [
            "¿Qué hay en el museo de Neurath?",
            ["cuadros de los reyes de Austria", "monedas de oro muy antiguas", "dibujos que todos entienden"],
            "dibujos que todos entienden"
          ],
          [
            "¿Qué les falta a los departamentos del Karl-Marx-Hof?",
            ["una cocina propia", "un lugar para bañarse", "un baño con inodoro"],
            "un lugar para bañarse"
          ],
          [
            "¿Por qué Carnap no puede empezar su curso?",
            ["porque la universidad está cerrada", "porque el café está lleno de gente", "porque nadie se anotó en el curso"],
            "porque la universidad está cerrada"
          ]
        ],
        "vf": [
          ["Schlick geht nach Bonn.", "falsch", "Schlick bleibt!"],
          ["Der Karl-Marx-Hof hat 1382 Wohnungen.", "richtig"],
          ["Carnap wohnt im Karl-Marx-Hof.", "steht nicht im Text"],
          ["Der Name «Wiener Kreis» kommt von Neurath.", "richtig"],
          ["Carnap fängt am Freitag seine Vorlesung an.", "falsch", "Am Freitag will Carnap seine Vorlesung anfangen. Aber die Tür ist zu."]
        ],
        "hunt": {
          "label": "Tocá los posesivos (sein-, ihr-)",
          "targets": ["seine", "ihre", "ihr"]
        },
        "prev": "Bonn le ofrece un puesto a Schlick y sus amigos de Viena le piden que no se vaya.",
        "guess": {
          "q": "¿Por qué hay disturbios en la universidad?",
          "options": ["por el precio de los cursos", "por ataques a estudiantes judíos", "por una huelga de profesores"],
          "right": 1
        },
        "idea": {
          "who": "Otto Neurath",
          "title": "Las palabras separan, las imágenes unen",
          "text": "Neurath creía que la democracia necesita ciudadanos que entiendan los números: cuántas casas, cuántos enfermos, quién gana cuánto. Con el dibujante Gerd Arntz y con Marie Reidemeister creó un idioma de figuritas: cada una vale siempre la misma cantidad, y para decir «más» se ponen más figuritas, no una más grande. «Las palabras separan, las imágenes unen», decía. De ahí vienen, en parte, los carteles de los aeropuertos."
        }
      },
      {
        "id": "pu-16",
        "week": 10,
        "level": "A1",
        "emoji": "🕳️",
        "title": "Ein Mann sagt nichts",
        "tema": "filosofía",
        "grammar": "los posesivos (sein, dein, ihr) y es gibt + acusativo",
        "text": "Nationalistische Studenten schlagen jüdische Studenten. Darum ist die Universität zu.\n\nIn der Boltzmanngasse geht es weiter. Die Studentin Rose Rand schreibt alles auf. Kurt Gödel sagt fast nichts. Er ist vierundzwanzig.\n\nAm 26. August 1930 ist Gödel mit Carnap im Café Reichsrat. Da erzählt er seine Entdeckung. Bau ein System mit Regeln für die Mathematik! Dann gibt es immer einen Satz wie diesen: Er ist wahr, aber dein System kann ihn nicht beweisen. Nimm noch eine Regel dazu! Wieder gibt es so einen Satz. Es bleibt immer eine Lücke.\n\nIm Oktober kommt ein Student ins Café und spricht mit Carnap über seine Arbeit. Ihr Thema ist die Logik, und sein Professor ist Schlick. Der Student heißt Johann Nelböck. Vergiss seinen Namen nicht!",
        "gloss": {
          "nationalistische": "nacionalistas",
          "schlagen": "les pegan a",
          "jüdische": "judíos (jüdische Studenten: estudiantes judíos)",
          "darum": "por eso",
          "zu": "cerrada",
          "weiter": "adelante (es geht weiter: sigue)",
          "fast": "casi",
          "erzählt": "cuenta",
          "entdeckung": "descubrimiento",
          "regeln": "reglas",
          "mathematik": "matemática",
          "satz": "oración, enunciado",
          "wahr": "verdadero",
          "beweisen": "demostrar",
          "wieder": "otra vez",
          "lücke": "hueco, agujero",
          "thema": "tema",
          "logik": "lógica",
          "professor": "profesor (de universidad)",
          "vergiss": "olvidés (vergiss nicht: no te olvides)",
          "bau": "construí",
          "system": "sistema",
          "ins": "al",
          "regel": "regla",
          "diesen": "este",
          "dazu": "(dazunehmen) agregá"
        },
        "questions": [
          [
            "¿Quién anota lo que se dice los jueves?",
            ["Rose Rand", "Kurt Gödel", "Johann Nelböck"],
            "Rose Rand"
          ],
          [
            "¿Qué descubre Gödel?",
            ["que la matemática tiene errores", "que con más reglas se arregla", "que a todo sistema le falta algo"],
            "que a todo sistema le falta algo"
          ],
          [
            "¿Sobre qué trabaja Nelböck?",
            ["sobre la música", "sobre la lógica", "sobre la matemática"],
            "sobre la lógica"
          ]
        ],
        "vf": [
          ["Kurt Gödel spricht sehr viel.", "falsch", "Kurt Gödel sagt fast nichts"],
          ["Schlick ist Nelböcks Professor.", "richtig"],
          ["Rose Rand hat eine Schwester.", "steht nicht im Text"],
          ["Gödel trinkt im Café Reichsrat Tee.", "steht nicht im Text"],
          ["Carnap findet Nelböcks Arbeit gut.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los posesivos (dein, sein-, ihr)",
          "targets": ["seine", "dein", "ihr", "sein", "seinen"]
        },
        "prev": "Schlick se quedó y el grupo ya tiene nombre: el Círculo de Viena. Pero un viernes de 1929 Carnap encuentra cerrada la universidad.",
        "guess": {
          "q": "¿Qué va a pasar entre Nelböck y su profesor?",
          "options": ["Nelböck lo va a amenazar de muerte", "Nelböck va a ser su ayudante", "Nelböck le va a robar una idea"],
          "right": 0
        },
        "idea": {
          "who": "Kurt Gödel",
          "title": "Verdadero, pero sin demostración",
          "text": "Muchos esperaban encerrar toda la matemática en un sistema de reglas seguras. Gödel mostró en 1931 que no se puede: si el sistema alcanza para la aritmética y no se contradice, siempre hay enunciados verdaderos que no puede demostrar. Tampoco puede probar desde adentro que está libre de contradicciones. No quiere decir que «todo es relativo» ni que la matemática falle: quiere decir que la verdad es más grande que cualquier máquina de demostrar."
        }
      },
      {
        "id": "pu-17",
        "week": 11,
        "level": "A2",
        "emoji": "☎️",
        "title": "Der Sohn vom Bauernhof",
        "tema": "sociología",
        "grammar": "el Perfekt con haben: hat … studiert, hat … geschrieben",
        "text": "Nelböcks Vater hat einen Bauernhof, aber wenig Geld. Der Sohn hat in Wien Philosophie studiert. Sein Zimmer hat fast alles gekostet, also hat er Stunden gegeben. 1930 hat er seine Arbeit geschrieben, gegen die Metaphysik. 1931 hat er den Doktor gemacht.\n\nEr hat eine Studentin geliebt, Sylvia Borowicka. Sie hat ihn nicht geliebt. Später hat er erzählt: Sylvia mag Schlick, und Schlick mag sie. Stimmt das? Niemand hat es bewiesen.\n\nIm Juni 1931 hat Nelböck zu Sylvia gesagt: Er will den Professor erschießen. Schlick hat die Polizei gerufen. Ärzte haben Nelböck untersucht, und drei Monate hat er in der Klinik am Steinhof verbracht. Dann haben sie geschrieben: Er ist gesund.\n\nJetzt klingelt bei Schlick das Telefon. Es klingelt noch einmal. Und noch einmal.",
        "gloss": {
          "bauernhof": "granja, chacra",
          "wenig": "poca",
          "geld": "plata",
          "philosophie": "filosofía",
          "gegen": "contra",
          "metaphysik": "metafísica",
          "doktor": "doctorado",
          "geliebt": "querido (hat geliebt: quiso)",
          "mag": "quiere (le gusta)",
          "stimmt": "es cierto",
          "bewiesen": "demostrado",
          "erschießen": "matar de un tiro",
          "polizei": "policía",
          "untersucht": "revisado, examinado",
          "klinik": "clínica (psiquiátrica)",
          "gesund": "sano",
          "klingelt": "suena",
          "bei": "en lo de",
          "einmal": "una vez (noch einmal: otra vez)",
          "stunden": "clases (Stunden geben: dar clases)",
          "monate": "meses",
          "professor": "profesor (de universidad)",
          "fast": "casi",
          "verbracht": "pasado (tiempo)",
          "gegeben": "dado",
          "gesagt": "dicho",
          "gerufen": "llamado"
        },
        "questions": [
          [
            "¿Cómo se pagó Nelböck los estudios?",
            ["con la plata de su padre", "dando clases particulares", "trabajando en la granja"],
            "dando clases particulares"
          ],
          [
            "¿Qué se sabe de Schlick y Sylvia?",
            ["solo lo que contó Nelböck, sin pruebas", "que se iban a casar ese mismo verano", "que él la echó de la universidad"],
            "solo lo que contó Nelböck, sin pruebas"
          ],
          [
            "¿Qué hizo Schlick cuando supo de la amenaza?",
            ["llamó a los médicos", "habló con Sylvia", "llamó a la policía"],
            "llamó a la policía"
          ]
        ],
        "vf": [
          ["Nelböck hat in Wien studiert.", "richtig"],
          ["Sylvia hat Nelböck geliebt.", "falsch", "Sie hat ihn nicht geliebt"],
          ["Nelböck hat viele Geschwister.", "steht nicht im Text"],
          ["Nelböcks Vater hat nicht viel Geld.", "richtig"],
          ["Die Ärzte haben geschrieben: Er ist nicht gesund.", "falsch", "Dann haben sie geschrieben: Er ist gesund."]
        ],
        "hunt": {
          "label": "Tocá los participios del Perfekt",
          "targets": ["studiert", "gekostet", "gegeben", "geschrieben", "gemacht", "geliebt", "erzählt", "bewiesen", "gesagt", "gerufen", "untersucht", "verbracht"]
        },
        "prev": "Gödel mostró que toda matemática tiene un hueco. Y en un café Carnap habló con un alumno de Schlick: Johann Nelböck.",
        "guess": {
          "q": "Schlick pide ayuda. ¿Qué hace la policía?",
          "options": ["lo protege un tiempo y después deja de hacerlo", "mete preso a Nelböck por un año", "le prohíbe a Nelböck entrar en la universidad"],
          "right": 0
        },
        "idea": {
          "who": "Max Scheler",
          "title": "El resentimiento",
          "text": "Scheler lo estudió en 1912, a partir de Nietzsche. No es simple enojo: es una herida que se guarda, porque uno se siente impotente, y que con el tiempo cambia los valores. Lo que no pude tener deja de ser deseable y pasa a ser malo. Explica un ánimo, no un crimen: miles de doctores sin trabajo vivieron en esa Viena sin amenazar a nadie. Entender no es justificar."
        }
      },
      {
        "id": "pu-18",
        "week": 11,
        "level": "A2",
        "emoji": "🎻",
        "title": "«Der Mörder» am Telefon",
        "tema": "política",
        "grammar": "el Perfekt con haben, también con verbos separables (angerufen, aufgehört)",
        "text": "Nelböck hat oft angerufen. Im Juni 1932 hat er Schlick in der Universität getroffen und laut mit ihm gestritten. Schlick hat wieder die Polizei gerufen, und die Ärzte haben Nelböck neun Tage in der Klinik behalten.\n\nEine Zeit lang hat die Polizei Schlick geschützt. Dann hat sie damit aufgehört: Nelböck hat nur geredet!\n\nZu Hause hat Schlick ihn nur «den Mörder» genannt. Ein Student hat Schlick oft in den Hörsaal gebracht. Der Student hat abends bei ihm auch Geige gespielt.\n\nEinmal hat Schlick zu einem Kollegen gesagt: Bald glaubt die Polizei, ich bin der Verrückte. Und er hat traurig gelächelt. Aber er hat weiter unterrichtet.\n\nAm 12. Februar 1934 hört Wien Kanonen. Die Armee schießt auf Wohnungen. Sie schießt auf den Karl-Marx-Hof!",
        "gloss": {
          "laut": "a los gritos",
          "ihm": "él",
          "gestritten": "discutido, peleado",
          "polizei": "policía",
          "klinik": "clínica (psiquiátrica)",
          "behalten": "retenido, dejado adentro",
          "geschützt": "protegido",
          "damit": "con eso (hat damit aufgehört: dejó de hacerlo)",
          "mörder": "asesino",
          "genannt": "llamado",
          "hörsaal": "aula (de la universidad)",
          "geige": "violín",
          "einmal": "una vez",
          "traurig": "con tristeza",
          "gelächelt": "sonreído",
          "glaubt": "cree",
          "verrückte": "loco",
          "weiter": "(weiter unterrichten) seguir enseñando",
          "unterrichtet": "enseñado, dado clase",
          "kanonen": "cañones",
          "armee": "ejército",
          "schießt": "dispara",
          "kollegen": "colega",
          "hört": "oye",
          "wieder": "otra vez",
          "oft": "muchas veces",
          "bei": "en lo de",
          "gesagt": "dicho",
          "gerufen": "llamado"
        },
        "questions": [
          [
            "¿Por qué la policía deja de proteger a Schlick?",
            ["porque Nelböck se fue de Viena", "porque Nelböck seguía en la clínica", "porque Nelböck solo había hablado"],
            "porque Nelböck solo había hablado"
          ],
          [
            "¿Quién lo acompaña al aula?",
            ["un alumno que toca el violín", "un policía de la guardia", "un portero de la universidad"],
            "un alumno que toca el violín"
          ],
          [
            "¿Qué teme Schlick, según le cuenta a un colega?",
            ["que la policía crea que el loco es él", "que la universidad lo eche de su puesto", "que sus alumnos no vuelvan más a clase"],
            "que la policía crea que el loco es él"
          ]
        ],
        "vf": [
          ["Schlick hat noch einmal die Polizei gerufen.", "richtig"],
          ["Schlick hat dann nicht mehr unterrichtet.", "falsch", "Aber er hat weiter unterrichtet"],
          ["Der Student hat auch Gitarre gespielt.", "steht nicht im Text"],
          ["Die Ärzte haben Nelböck neun Wochen in der Klinik behalten.", "falsch", "die Ärzte haben Nelböck neun Tage in der Klinik behalten"],
          ["Schlick hat abends auch Geige gespielt.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los participios del Perfekt",
          "targets": ["angerufen", "getroffen", "gestritten", "gerufen", "behalten", "geschützt", "aufgehört", "geredet", "genannt", "gebracht", "gespielt", "gelächelt", "gesagt", "unterrichtet"]
        },
        "prev": "Nelböck amenazó de muerte a Schlick y pasó tres meses internado. Apenas sale, el teléfono de Schlick empieza a sonar.",
        "guess": {
          "q": "El ejército ataca los barrios obreros. Neurath, el del museo, está de viaje. ¿Cómo se salva?",
          "options": ["se esconde en el sótano del museo", "un telegrama en clave le avisa que no vuelva", "la policía lo detiene en la estación y lo suelta"],
          "right": 1
        },
        "idea": {
          "who": "John Stuart Mill",
          "title": "¿Cuándo una palabra ya es un acto?",
          "text": "En «Sobre la libertad» (1859) Mill defendió el derecho a decir casi cualquier cosa, pero puso un ejemplo famoso: escribir en un diario que los vendedores de trigo matan de hambre a los pobres está permitido; gritarlo ante una multitud furiosa, en la puerta de uno de ellos, no. El límite es el daño a otro. Con Schlick la policía tuvo que decidir de qué lado caía un hombre que «solo» hablaba."
        }
      },
      {
        "id": "pu-19",
        "week": 12,
        "level": "A2",
        "emoji": "📨",
        "title": "Carnap wartet",
        "tema": "política",
        "grammar": "el Perfekt con sein (ist gefahren, ist geblieben) y war / hatte",
        "text": "Nach vier Tagen war der Kampf vorbei. Viele Arbeiter waren tot, und Österreich war eine Diktatur.\n\nNeurath war in Moskau. Da ist ein Telegramm gekommen: «Carnap erwartet dich.» Das war ein Code. Carnap war in Prag, also war Wien gefährlich! Neurath ist nach Prag gefahren und später mit Olga nach Holland. Sein Museum war weg.\n\nSchlick ist geblieben. Er hat gegen die Verbote protestiert, aber es hat nicht geholfen. Im Juli ist Hans Hahn gestorben. Der Kreis war jetzt klein.\n\nUnd Nelböck? Er hatte fast eine Stelle. Aber im Januar 1935 ist ein Brief gekommen: Nein! Im Mai hat er eine Pistole gekauft.\n\nMontag, 22. Juni 1936. Schlick ist mit der Linie D gefahren. Kurz nach neun war er in der Universität.",
        "gloss": {
          "kampf": "combate",
          "vorbei": "terminado",
          "arbeiter": "obreros",
          "tot": "muertos",
          "diktatur": "dictadura",
          "da": "entonces",
          "telegramm": "telegrama",
          "code": "clave, código",
          "gefährlich": "peligrosa",
          "weg": "desaparecido (war weg: ya no estaba)",
          "gegen": "contra",
          "verbote": "prohibiciones",
          "protestiert": "protestado",
          "geholfen": "servido, ayudado",
          "gestorben": "muerto (ist gestorben: murió)",
          "kreis": "círculo",
          "fast": "casi",
          "stelle": "puesto, trabajo",
          "brief": "carta",
          "pistole": "pistola",
          "linie": "línea (de tranvía)",
          "erwartet": "espera"
        },
        "questions": [
          [
            "¿Qué quería decir en realidad el telegrama?",
            ["que Carnap estaba en peligro", "que no volviera a Viena", "que volviera pronto a Viena"],
            "que no volviera a Viena"
          ],
          [
            "¿Quién muere en julio de 1934?",
            ["Hans Hahn", "Otto Neurath", "Rudolf Carnap"],
            "Hans Hahn"
          ],
          [
            "¿Qué hace Nelböck en mayo de 1935?",
            ["compra una pistola", "consigue un trabajo", "recibe una carta"],
            "compra una pistola"
          ]
        ],
        "vf": [
          ["Neurath war in Moskau.", "richtig"],
          ["Schlick ist nach Holland gefahren.", "falsch", "Schlick ist geblieben"],
          ["Neurath hat das Telegramm zu Hause vergessen.", "steht nicht im Text"],
          ["Nelböck hat die Stelle nicht bekommen.", "richtig"],
          ["Carnap ist später auch nach Holland gefahren.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá war, waren y hatte (el Präteritum de sein y haben)",
          "targets": ["war", "waren", "hatte"]
        },
        "prev": "La policía dejó de cuidar a Schlick. En febrero de 1934 el ejército dispara contra el Karl-Marx-Hof, y Neurath está de viaje.",
        "guess": {
          "q": "Esa mañana Nelböck ya está esperando. ¿Dónde?",
          "options": ["en la puerta del aula", "en el café de enfrente", "en la escalera, adentro"],
          "right": 2
        },
        "idea": {
          "who": "Hans Kelsen",
          "title": "Defender la democracia",
          "text": "Kelsen, jurista de Viena, ayudó a escribir la Constitución austríaca de 1920. En 1932 se preguntó qué debe hacer una democracia cuando la mayoría ya no la quiere, y contestó algo duro: no puede salvarse con una dictadura, porque dejaría de ser lo que defiende. Hay que serle fiel, escribió, aunque el barco se hunda. Un año después, el canciller Dollfuß gobernaba sin Parlamento. ¿Kelsen era noble o ingenuo? Se discute todavía."
        }
      },
      {
        "id": "pu-20",
        "week": 12,
        "level": "A2",
        "emoji": "🕘",
        "title": "Zwanzig nach neun",
        "tema": "filosofía",
        "grammar": "el Perfekt con haben y con sein, y war / hatte",
        "text": "Es war die letzte Vorlesung vor den Ferien. Schlick ist in die Universität gekommen und die Treppe hinaufgestiegen. Er hat mit einer Studentin gesprochen.\n\nDa ist ein Mann mit Brille schnell vorbeigegangen. Auf der Treppe ist er stehen geblieben. Es war Johann Nelböck. Um zwanzig nach neun hat er viermal geschossen.\n\nKurz danach war Moritz Schlick tot. Er war 54 Jahre alt. Den Hörsaal hat er nicht mehr erreicht.\n\nNelböck ist nicht weggelaufen. Die Polizei hat ihn mitgenommen.\n\nDann ist Viktor Matejka zur Polizei gekommen. Er hat eine Volkshochschule geleitet. Auf dem Tisch war die Pistole, und unter der Pistole war ein Papier. Nelböck hatte nur dieses Papier in der Tasche, sagt Matejka. Er hat es sofort erkannt.",
        "gloss": {
          "letzte": "última",
          "vorlesung": "clase (en la universidad)",
          "ferien": "vacaciones",
          "treppe": "escalera",
          "hinaufgestiegen": "subido",
          "da": "entonces",
          "brille": "anteojos",
          "vorbeigegangen": "pasado (de largo)",
          "stehen": "(stehen bleiben) pararse, detenerse",
          "geschossen": "disparado",
          "sofort": "enseguida, en el acto",
          "tot": "muerto",
          "hörsaal": "aula",
          "erreicht": "alcanzado (hat nicht erreicht: no llegó)",
          "weggelaufen": "escapado corriendo",
          "polizei": "policía",
          "volkshochschule": "universidad popular (cursos para adultos)",
          "pistole": "pistola",
          "unter": "debajo de",
          "papier": "papel",
          "erkannt": "reconocido",
          "danach": "después (kurz danach: poco después)",
          "geleitet": "dirigido"
        },
        "questions": [
          [
            "¿Con quién hablaba Schlick en la escalera?",
            ["con Matejka", "con un colega", "con una alumna"],
            "con una alumna"
          ],
          [
            "¿Qué hizo Nelböck después de disparar?",
            ["salió corriendo", "se quedó ahí quieto", "subió hasta el aula"],
            "se quedó ahí quieto"
          ],
          [
            "¿Qué vio Matejka sobre la mesa?",
            ["una pistola y un papel", "unos anteojos y un papel", "una pistola y un libro"],
            "una pistola y un papel"
          ]
        ],
        "vf": [
          ["Nelböck hat viermal geschossen.", "richtig"],
          ["Die Polizei hat Nelböck nicht gefunden.", "falsch", "Die Polizei hat ihn mitgenommen"],
          ["Die Studentin hat laut gesprochen.", "steht nicht im Text"],
          ["Schlick war schon im Hörsaal.", "falsch", "Den Hörsaal hat er nicht mehr erreicht"],
          ["Nelböck hatte auch ein Buch in der Tasche.", "falsch", "Nelböck hatte nur dieses Papier in der Tasche"]
        ],
        "hunt": {
          "label": "Tocá los participios del Perfekt con sein (ist … gekommen)",
          "targets": ["gekommen", "hinaufgestiegen", "vorbeigegangen", "geblieben", "weggelaufen"]
        },
        "prev": "22 de junio de 1936. Neurath está a salvo en Holanda, Hahn murió y Nelböck tiene una pistola. Schlick llega a la universidad en el tranvía D.",
        "guess": {
          "q": "Matejka reconoce el papel al instante. ¿Qué es?",
          "options": ["una carta que él mismo le había mandado a Nelböck", "una lista con nombres de otros profesores", "una hoja arrancada de un libro de Schlick"],
          "right": 0
        },
        "idea": {
          "who": "Karl Popper",
          "title": "Que mueran las teorías",
          "text": "Popper, vienés y crítico amistoso del Círculo, pensaba que una teoría vale cuando se anima a decir qué la desmentiría. De ahí sacó una idea sobre la civilización: los animales mueren por sus errores; nosotros podemos dejar que las teorías mueran en nuestro lugar. Discutir, corregir, abandonar una idea: nadie sale herido. Una bala en una escalera es exactamente lo contrario: destruye a la persona y deja la idea sin contestar."
        }
      },
      {
        "id": "pu-21",
        "week": 13,
        "level": "A2",
        "emoji": "✒️",
        "title": "Wem gibt man die Schuld?",
        "tema": "historia",
        "grammar": "el dativo: artículos, pronombres (ihm, uns, ihnen) y verbos como geben, helfen, antworten",
        "text": "Der Brief war von Matejka! Im Januar 1935 hat er ihn Nelböck geschickt: Die Volkshochschule gibt ihm keinen Kurs. Ein Kollege hat Matejka von der Klinik erzählt.\n\nSchlick hat diesen Brief nicht geschrieben. Aber Nelböck hat ihm die Schuld gegeben. Matejka hat später gemeint: Eigentlich war die Kugel für mich.\n\nWarum hat Nelböck geschossen? Der Brief gibt uns eine Antwort, aber es gibt mehr. Einige Historiker sagen: Er war krank. Andere antworten ihnen: Es war Eifersucht. Und andere: Der Hass in der Politik hat ihm geholfen.\n\nIn New York zeigt ein Freund Carnap eine Zeitung. Jetzt weiß er es: Schlick ist tot.\n\nIn Wien schreibt im Juli jemand über den Mord. Er gibt nicht nur dem Mörder die Schuld. Wem noch?",
        "gloss": {
          "brief": "carta",
          "geschickt": "mandado",
          "volkshochschule": "universidad popular",
          "klinik": "clínica (psiquiátrica)",
          "schuld": "culpa",
          "gemeint": "opinado, dicho",
          "eigentlich": "en realidad",
          "kugel": "bala",
          "warum": "por qué",
          "geschossen": "disparado",
          "einige": "algunos",
          "historiker": "historiadores",
          "krank": "enfermo",
          "andere": "otros",
          "eifersucht": "celos",
          "hass": "odio",
          "politik": "política",
          "tot": "muerto",
          "mord": "asesinato",
          "mörder": "asesino",
          "gegeben": "dado (die Schuld geben: echar la culpa)",
          "geholfen": "ayudado"
        },
        "questions": [
          [
            "¿Por qué Matejka le negó el curso a Nelböck?",
            ["porque supo que había estado internado", "porque Schlick le pidió que no lo tomara", "porque casi no había alumnos anotados"],
            "porque supo que había estado internado"
          ],
          [
            "¿A quién culpaba Nelböck por esa carta?",
            ["a Matejka", "a Schlick", "a un médico"],
            "a Schlick"
          ],
          [
            "¿Qué dicen los historiadores sobre el motivo?",
            ["que fue solamente por los celos", "que fue solamente por la política", "que hay varias causas posibles"],
            "que hay varias causas posibles"
          ]
        ],
        "vf": [
          ["Der Brief war von Matejka.", "richtig"],
          ["Schlick hat Nelböck den Brief geschickt.", "falsch", "Schlick hat diesen Brief nicht geschrieben"],
          ["Carnap hat der Frau von Schlick geschrieben.", "steht nicht im Text"],
          ["Carnap war in New York.", "richtig"],
          ["Matejka hat Schlick gut gekannt.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los pronombres en dativo (ihm, uns, ihnen) y la palabra que pregunta por el dativo",
          "targets": ["ihm", "uns", "ihnen", "wem"]
        },
        "prev": "Nelböck mató a Schlick en la escalera de la universidad. En la policía, Matejka ve el arma y, debajo, un papel que reconoce.",
        "guess": {
          "q": "En julio, una revista de Viena también reparte culpas. ¿A quién señala?",
          "options": ["a los médicos que soltaron a Nelböck", "a la policía, que dejó de cuidar a Schlick", "al propio muerto, por sus ideas"],
          "right": 2
        },
        "idea": {
          "who": "Donald Davidson",
          "title": "Tener una razón no es actuar por ella",
          "text": "En 1963 el filósofo Donald Davidson distinguió dos cosas que confundimos: las razones que alguien tiene y la razón por la que actúa. Nelböck podía dar varias: celos, un trabajo perdido, sus creencias. Todas pueden ser ciertas como razones, y aun así no sabemos cuál movió la mano. Además, él mismo fue cambiando su explicación según quién escuchaba. Por eso acá los historiadores suman pistas y no dictan una respuesta única."
        }
      },
      {
        "id": "pu-22",
        "week": 14,
        "level": "A2",
        "emoji": "📰",
        "title": "Der Tote auf der Anklagebank",
        "tema": "política",
        "grammar": "las preposiciones de dos casos (in, auf, hinter, unter, vor…): dónde y adónde",
        "text": "Am 12. Juli 1936 liegt die Zeitschrift «Schönere Zukunft» an den Kiosken in Wien. Auf einer Seite steht ein Artikel über Schlick. Unter dem Titel steht: von Prof. Dr. Austriacus. Aber an der Universität gibt es keinen Professor mit diesem Namen.\n\nDer Mord war schrecklich, schreibt er. Dann setzt er den Toten auf die Anklagebank. Schlick hat den Studenten Gott und die Seele genommen, und so ist Nelböck krank geworden. In Wien sollen nur Christen Philosophie unterrichten.\n\nUnd die Juden, schreibt er, lieben Schlick. Schlick war Protestant und kein Jude. Das ist für Austriacus kein Problem: Er stellt ihn neben die Juden. Die Logik, meint er, ist jüdisch, und Schlick liebt die Logik.\n\nEs gibt auch andere Stimmen. Die Autorin Hilde Spiel hat früher in Schlicks Hörsaal gesessen. In einer Zeitung steht ihr Artikel: Schlick war für seine Schüler ein Vorbild.\n\nHeute sagen die Historiker: Hinter dem Namen Austriacus steckt Johannes Sauter. Er unterrichtet selbst an der Universität Wien.\n\nIm Mai 1937 geht im Gericht eine Tür auf. Nelböck kommt in den Saal und steht vor den Richtern.",
        "gloss": {
          "zeitschrift": "revista",
          "schönere": "más hermoso (Schönere Zukunft: Un futuro más hermoso)",
          "zukunft": "futuro",
          "artikel": "artículo",
          "dr": "doctor",
          "mord": "asesinato",
          "schrecklich": "horrible",
          "toten": "muerto",
          "anklagebank": "banquillo de los acusados",
          "seele": "alma",
          "juden": "judíos",
          "jude": "judío",
          "jüdisch": "judía (adjetivo)",
          "logik": "lógica",
          "andere": "otras",
          "stimmen": "voces",
          "autorin": "escritora",
          "hörsaal": "aula",
          "vorbild": "modelo, ejemplo",
          "steckt": "se esconde",
          "gericht": "tribunal",
          "saal": "sala",
          "richtern": "jueces",
          "unterrichten": "enseñar",
          "christen": "cristianos",
          "philosophie": "filosofía",
          "unterrichtet": "enseña",
          "protestant": "protestante",
          "selbst": "él mismo",
          "kiosken": "kioscos",
          "historiker": "historiadores",
          "krank": "enfermo",
          "titel": "título"
        },
        "questions": [
          [
            "¿Qué hace el artículo de «Austriacus»?",
            ["condena el crimen y defiende a Schlick", "condena el crimen, pero culpa a la víctima", "condena a Nelböck y también a los jueces"],
            "condena el crimen, pero culpa a la víctima"
          ],
          [
            "¿Cómo une a Schlick con los judíos, si no era judío?",
            ["dice que la lógica es judía", "dice que su mujer es judía", "dice que sus alumnos son judíos"],
            "dice que la lógica es judía"
          ],
          [
            "¿Quién era «Austriacus»?",
            ["un profesor de la misma universidad", "un cura de un pueblo cerca de Bonn", "el director de la misma revista"],
            "un profesor de la misma universidad"
          ]
        ],
        "vf": [
          ["Schlick war Protestant.", "richtig"],
          ["Hilde Spiel hat Schlick nicht gekannt.", "falsch", "hat früher in Schlicks Hörsaal gesessen"],
          ["Hilde Spiel kennt Sauter gut.", "steht nicht im Text"],
          ["Für Hilde Spiel war Schlick ein guter Lehrer.", "richtig"],
          ["Einen Professor Austriacus gibt es an der Universität nicht.", "richtig"]
        ],
        "hunt": {
          "label": "Tocá los verbos de lugar: los que ponen (stellen, setzen) y los que dicen dónde está algo (liegen, stehen, sitzen, stecken)",
          "targets": ["liegt", "steht", "setzt", "stellt", "gesessen", "steckt"]
        },
        "prev": "La carta era de la universidad popular, pero Nelböck culpó a Schlick. En julio de 1936 alguien escribe sobre el crimen y reparte culpas.",
        "guess": {
          "q": "¿Qué decide el tribunal en mayo de 1937?",
          "options": ["la pena de muerte", "diez años de cárcel", "un hospital psiquiátrico para siempre"],
          "right": 1
        },
        "idea": {
          "who": "Jean-Paul Sartre",
          "title": "Antisemitismo sin judío",
          "text": "Schlick era alemán y protestante, y la familia de su madre era la del poeta nacionalista Arndt. Igual lo atacaron «por judío». En 1946 Sartre explicó este mecanismo: el antisemita no llega al odio después de mirar los hechos; elige el odio primero y acomoda los hechos después. Si el judío no existiera, escribió, el antisemita lo inventaría. Por eso no sirve contestarle con un árbol genealógico: entrar en esa cuenta ya es aceptar que habría un origen culpable."
        }
      },
      {
        "id": "pu-23",
        "week": 15,
        "level": "A2",
        "emoji": "⚖️",
        "title": "Das Urteil",
        "tema": "filosofía",
        "grammar": "el adjetivo después de der / die / das y dieser",
        "text": "Wien, 24. Mai 1937. Der angeklagte Doktor steht vor den Richtern. Schlicks neue Philosophie, sagt er, hat ihm den alten Glauben genommen und den letzten Halt.\n\nAber 1930 hat Nelböck auch gegen die Metaphysik geschrieben, 103 Seiten lang. Damals war er der gute Schüler. Jetzt regiert der katholische Diktator Schuschnigg, und diese Erklärung passt in die neue Zeit.\n\nNelböck spricht auch über die junge Studentin, und er weint. Dann spricht Schlicks Sohn Albert: Der Vater hat Nelböck immer «den Mörder» genannt.\n\nAm dritten Tag kommt das Urteil. Nelböck ist nicht verrückt, sagt das Gericht. Es nennt drei Gründe: die unglückliche Liebe, die verlorene Stelle und «die grundverschiedene Weltanschauung». Welcher Grund war der wahre? Diese schwere Frage bleibt offen. Die Strafe: zehn Jahre Gefängnis.\n\nDann kommt der März 1938. Die deutschen Soldaten sind in Wien, und Hitler steht auf dem hohen Balkon am Heldenplatz. Der ganze Platz ist voll. Für viele Menschen in Wien beginnt jetzt die dunkle Zeit. Und für den Mann in der kleinen Zelle?",
        "gloss": {
          "doktor": "doctor",
          "richtern": "jueces",
          "philosophie": "filosofía",
          "glauben": "fe",
          "halt": "apoyo, sostén",
          "gegen": "contra",
          "metaphysik": "metafísica",
          "damals": "en ese entonces",
          "regiert": "gobierna",
          "katholische": "católico",
          "diktator": "dictador",
          "erklärung": "explicación",
          "mörder": "asesino",
          "verrückt": "loco",
          "urteil": "sentencia",
          "gericht": "tribunal",
          "unglückliche": "desdichado",
          "verlorene": "perdido",
          "grundverschiedene": "totalmente distinta",
          "weltanschauung": "visión del mundo",
          "gründe": "motivos",
          "grund": "motivo",
          "wahre": "verdadero",
          "strafe": "pena",
          "gefängnis": "cárcel",
          "beginnt": "empieza",
          "zelle": "celda",
          "voll": "lleno",
          "hohen": "alto",
          "angeklagte": "acusado",
          "genannt": "llamado",
          "platz": "plaza",
          "passt": "encaja",
          "weint": "llora"
        },
        "questions": [
          [
            "¿Qué contradicción hay en la defensa de Nelböck?",
            ["nunca había sido alumno de Schlick", "su propia tesis iba contra la metafísica", "antes había dicho que no conocía a Schlick"],
            "su propia tesis iba contra la metafísica"
          ],
          [
            "¿Qué dice la sentencia sobre los motivos?",
            ["nombra uno solo: los celos", "nombra uno solo: la locura", "nombra tres y no elige uno"],
            "nombra tres y no elige uno"
          ],
          [
            "¿Qué pasa en Viena en marzo de 1938?",
            ["Hitler aparece ante una plaza llena", "la plaza se llena de gente contra Hitler", "Schuschnigg habla en el balcón"],
            "Hitler aparece ante una plaza llena"
          ]
        ],
        "vf": [
          ["Nelböck ist nicht verrückt, sagt das Gericht.", "richtig"],
          ["Die Strafe ist zwanzig Jahre Gefängnis.", "falsch", "Die Strafe: zehn Jahre Gefängnis"],
          ["Sylvia Borowicka steht am ersten Tag vor den Richtern.", "steht nicht im Text"],
          ["1930 war Nelböck noch für die Metaphysik.", "falsch", "1930 hat Nelböck auch gegen die Metaphysik geschrieben"],
          ["Albert Schlick hat auch Philosophie studiert.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los adjetivos declinados después de der, die, das, den, dem, diese (y neue, después de Schlicks)",
          "targets": ["angeklagte", "junge", "neue", "alten", "letzten", "gute", "katholische", "dritten", "unglückliche", "verlorene", "grundverschiedene", "wahre", "schwere", "deutschen", "hohen", "ganze", "dunkle", "kleinen"]
        },
        "prev": "Una revista culpó al muerto por sus ideas, y lo trató de judío sin que lo fuera. En mayo de 1937 empieza el juicio a Nelböck.",
        "guess": {
          "q": "Los nazis gobiernan Austria. ¿Qué pasa con Nelböck?",
          "options": ["sale de la cárcel mucho antes", "lo juzgan otra vez, y peor", "cumple la condena entera"],
          "right": 0
        },
        "idea": {
          "who": "David Hume y Moritz Schlick",
          "title": "Sin metafísica, ¿sin moral?",
          "text": "Hume notó en 1740 que de cómo son las cosas no se puede deducir, sin más, cómo deben ser. El Círculo tomó en serio esa distancia: la ciencia no dicta deberes. Los acusaron de dejar a los jóvenes sin moral. Pero Schlick escribió un libro entero sobre ética (1930): decía que la bondad no nace del miedo ni de la obligación, sino de la alegría de ver bien a los otros. Se puede discutir; vacío no es."
        }
      },
      {
        "id": "pu-24",
        "week": 16,
        "level": "A2",
        "emoji": "🔓",
        "title": "Schneller frei",
        "tema": "política",
        "grammar": "el comparativo (kürzer als, älter als), el superlativo y so … wie",
        "text": "Zehn Jahre sind lang. Aber für Nelböck waren sie kürzer als für andere: Am 11. Oktober 1938 war er auf Bewährung frei. Sauter hat ihm geholfen und an den Minister in Berlin geschrieben. Der Mord war Politik, hat er erklärt, und Nelböck hasst die Juden.\n\nSchlicks Freunde hatten es schwerer als sein Mörder. Waismann war schon in England: In Wien hat ihn die Universität noch früher entlassen, schon 1936. Karl Menger ist in Amerika geblieben. Viktor Kraft war älter als die meisten im Kreis. Er ist geblieben, aber er hat seine Arbeit verloren: Für die Nazis war seine Frau Jüdin.\n\nRose Rand hat länger studiert als die meisten anderen. 1924 hat sie angefangen, und erst im Juli 1938 hatte sie den Doktor. Aber als Jüdin hatte sie jetzt Berufsverbot. Dann hat sie einen Kochkurs gemacht. Das war kein Hobby: Für die Ausreise war dieses Papier so wichtig wie der Pass.\n\nAm ruhigsten war Kurt Gödel. Er war kein Jude, und die Politik war ihm nicht so wichtig wie die Logik. 1939 ist er sogar aus Amerika nach Wien zurückgekommen. War er dort sicherer als die anderen?",
        "gloss": {
          "andere": "otros",
          "anderen": "otros",
          "geholfen": "ayudado",
          "minister": "ministro",
          "mord": "asesinato",
          "mörder": "asesino",
          "politik": "política",
          "hasst": "odia",
          "juden": "judíos",
          "jude": "judío",
          "jüdin": "judía",
          "entlassen": "despedido",
          "kreis": "círculo",
          "verloren": "perdido",
          "erst": "recién",
          "doktor": "doctorado",
          "berufsverbot": "prohibición de ejercer su profesión",
          "kochkurs": "curso de cocina",
          "ausreise": "salida del país",
          "papier": "papel, certificado",
          "wichtig": "importante",
          "logik": "lógica",
          "sogar": "incluso",
          "sicherer": "más seguro",
          "dort": "ahí",
          "bewährung": "libertad condicional (auf Bewährung: en libertad condicional)"
        },
        "questions": [
          [
            "¿Quién ayudó a Nelböck a salir?",
            ["Sauter, el del artículo", "Matejka, el de la carta", "Albert, el hijo de Schlick"],
            "Sauter, el del artículo"
          ],
          [
            "¿Por qué Kraft perdió su trabajo?",
            ["porque era el más viejo de todo el grupo", "porque para los nazis su mujer era judía", "porque se fue a Inglaterra con Waismann"],
            "porque para los nazis su mujer era judía"
          ],
          [
            "¿Para qué hizo Rose Rand un curso de cocina?",
            ["lo necesitaba para poder irse del país", "quería abrir un restaurante en Viena", "le gustaba cocinar en el tiempo libre"],
            "lo necesitaba para poder irse del país"
          ]
        ],
        "vf": [
          ["Am 11. Oktober 1938 war Nelböck frei.", "richtig"],
          ["Karl Menger ist nach Wien zurückgekommen.", "falsch", "Karl Menger ist in Amerika geblieben"],
          ["Rose Rand hat in Wien ein Restaurant aufgemacht.", "steht nicht im Text"],
          ["Rose Rand hat vierzehn Jahre lang studiert.", "richtig"],
          ["Waismann hat seine Stelle erst 1938 verloren.", "falsch", "In Wien hat ihn die Universität noch früher entlassen, schon 1936"]
        ],
        "hunt": {
          "label": "Tocá los comparativos y superlativos",
          "targets": ["kürzer", "schwerer", "früher", "älter", "meisten", "länger", "ruhigsten", "sicherer"]
        },
        "prev": "El tribunal le dio a Nelböck diez años de cárcel. Diez meses después, Hitler habla en Viena ante una multitud.",
        "guess": {
          "q": "Gödel cree que la política no es asunto suyo. ¿Qué le pasa en 1939?",
          "options": ["la universidad lo nombra profesor", "un grupo de nazis lo ataca en la calle", "la policía le prohíbe la matemática"],
          "right": 1
        },
        "idea": {
          "who": "Ernst Fraenkel",
          "title": "El Estado doble",
          "text": "Fraenkel, abogado judío en Berlín hasta 1938, describió desde adentro el Estado nazi (1941): eran dos a la vez. Uno seguía con sus leyes, contratos y sellos, como cualquiera. El otro no tenía reglas: decidía según convenía al poder. Quién caía bajo cada uno también lo decidía el poder. Por eso un asesino podía salir con todos los papeles en orden, y una doctora necesitaba un curso de cocina para escapar."
        }
      },
      {
        "id": "pu-25",
        "week": 17,
        "level": "A2",
        "emoji": "👓",
        "title": "Die Brille",
        "tema": "sociología",
        "grammar": "los verbos reflexivos (sich fühlen, sich waschen…) y el cuerpo",
        "text": "Kurt Gödel fühlt sich schon lange nicht gut. Nach Schlicks Tod hatte er einen Zusammenbruch und war in einem Sanatorium. Jetzt hat er Angst vor Gift im Essen. Jeden Tag misst er sich die Temperatur. Auch sein Herz ist krank, meint er. Die Ärzte finden nichts, aber er glaubt ihnen nicht.\n\nSeine Frau Adele kümmert sich um ihn. Sie kocht, setzt sich an den Tisch und probiert zuerst. Dann beruhigt er sich und isst auch. Früher hat sie in einem Nachtlokal gearbeitet, und Gödels Eltern haben sich geärgert. Aber ohne Adele isst Kurt fast nichts.\n\nFür Politik interessiert er sich nicht. Leider interessiert sich die Politik für ihn. Die Universität gibt ihm keine Stelle mehr: Er hatte jüdische Lehrer. Und die Armee findet ihn gesund genug für den Krieg.\n\nAn einem Tag im Herbst 1939 gehen Kurt und Adele in der Nähe der Universität spazieren. Da kommen junge Nazis. Warum er? Vielleicht irren sie sich und halten ihn für einen Juden. Sicher weiß man es nicht. Sie packen ihn und schlagen ihn. Seine Brille fällt auf den Boden.",
        "gloss": {
          "tod": "muerte",
          "zusammenbruch": "colapso nervioso",
          "sanatorium": "sanatorio",
          "gift": "veneno",
          "misst": "mide",
          "meint": "cree, opina",
          "kümmert": "(sich kümmern) se ocupa",
          "beruhigt": "(sich beruhigen) se tranquiliza",
          "nachtlokal": "local nocturno, cabaret",
          "geärgert": "(sich ärgern) enojado",
          "ohne": "sin",
          "politik": "política",
          "interessiert": "(sich interessieren) se interesa",
          "jüdische": "judíos (jüdische Lehrer: maestros judíos)",
          "armee": "ejército",
          "gesund": "sano",
          "genug": "bastante",
          "krieg": "guerra",
          "spazieren": "(spazieren gehen) pasear",
          "vielleicht": "quizás",
          "irren": "(sich irren) se equivocan",
          "halten": "(halten für) toman por",
          "juden": "judío",
          "packen": "agarran",
          "schlagen": "pegan",
          "fällt": "cae"
        },
        "questions": [
          [
            "¿Cómo logra Adele que Kurt coma?",
            ["prueba la comida antes que él", "le lee un libro mientras come", "le da un remedio para el hambre"],
            "prueba la comida antes que él"
          ],
          [
            "¿Qué opina el ejército de Gödel?",
            ["que está demasiado enfermo", "que está sano para la guerra", "que es demasiado viejo para pelear"],
            "que está sano para la guerra"
          ],
          [
            "¿Por qué lo atacan, según parece?",
            ["porque saben que es profesor", "porque no quiere ir a la guerra", "porque lo toman por judío"],
            "porque lo toman por judío"
          ]
        ],
        "vf": [
          ["Adele probiert das Essen zuerst.", "richtig"],
          ["Gödel fühlt sich nach Schlicks Tod sehr gut.", "falsch", "Nach Schlicks Tod hatte er einen Zusammenbruch"],
          ["Adele hat sich den Arm gebrochen.", "steht nicht im Text"],
          ["Adele hat auch an der Universität studiert.", "steht nicht im Text"],
          ["Die jungen Nazis waren Studenten.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá el pronombre reflexivo",
          "targets": ["sich"]
        },
        "prev": "El asesino salió libre y los amigos de Schlick se van o pierden todo. Solo Gödel vuelve tranquilo a Viena.",
        "guess": {
          "q": "Unos nazis le pegan a Gödel en plena calle. ¿Quién lo salva?",
          "options": ["un policía que pasa por ahí", "nadie: se lo llevan preso", "Adele, con su paraguas"],
          "right": 2
        },
        "idea": {
          "who": "William I. Thomas",
          "title": "Lo que se cree real tiene efectos reales",
          "text": "En 1928 el sociólogo William I. Thomas y la socióloga Dorothy Swaine Thomas escribieron: si las personas definen una situación como real, es real en sus consecuencias. Gödel no era judío, pero si le pegaron por creerlo judío, el golpe fue de verdad. El teorema explica rumores, corridas bancarias y persecuciones. No dice que todo sea inventado: dice que una mentira creída por muchos se vuelve un hecho con el que hay que vivir."
        }
      },
      {
        "id": "pu-26",
        "week": 18,
        "level": "A2",
        "emoji": "☂️",
        "title": "Der lange Weg",
        "tema": "historia",
        "grammar": "weil, dass y wenn con el verbo al final; deshalb",
        "text": "Adele schlägt, so erzählt man, mit ihrem Regenschirm auf die jungen Männer ein. Sie laufen weg. Gödel ist nicht verletzt, aber jetzt versteht er, dass er nicht bleiben kann.\n\nDie Reise ist kompliziert, weil im Atlantik Krieg ist. Deshalb fahren sie nicht nach Westen, sondern nach Osten. Im Januar 1940 steigen sie in den Zug. Sie fahren durch ganz Russland, weil nur dieser Weg offen ist. Von Japan bringt sie ein Schiff nach Amerika. Wenn man auf die Karte schaut, sieht man, dass das fast eine Reise um die Welt ist.\n\nIn Princeton wohnt auch Albert Einstein, und die beiden werden Freunde. Später sagt Einstein, dass er nur noch ins Institut kommt, weil er dann mit Gödel nach Hause gehen darf. Nach Wien kommt Gödel nie mehr zurück.\n\nUnd Otto Neurath? Er wohnt in Den Haag, aber ohne Olga, denn sie ist 1937 gestorben. Marie, die Kollegin aus dem Museum, arbeitet mit ihm. Sie hoffen, dass Holland sicher ist. Aber am 10. Mai 1940 kommen die deutschen Soldaten auch dorthin. Vier Tage später brennt Rotterdam. Wenn die Nazis Neurath finden, ist er verloren.\n\nEr geht mit Marie zum Hafen. Wenn es kein Boot gibt, sagt er zu ihr, fährt er auf einem Stück Holz.",
        "gloss": {
          "regenschirm": "paraguas",
          "schlägt": "(einschlagen auf) les pega a",
          "weg": "camino; (laufen weg) salen corriendo",
          "verletzt": "herido",
          "kompliziert": "complicado",
          "atlantik": "Atlántico",
          "krieg": "guerra",
          "westen": "oeste",
          "sondern": "sino",
          "osten": "este",
          "schaut": "mira",
          "welt": "mundo",
          "beiden": "dos (die beiden: los dos)",
          "institut": "instituto",
          "gestorben": "muerto (ist gestorben: murió)",
          "kollegin": "compañera de trabajo",
          "dorthin": "allá",
          "brennt": "arde",
          "verloren": "perdido",
          "hafen": "puerto",
          "fast": "casi",
          "holz": "madera",
          "ohne": "sin"
        },
        "questions": [
          [
            "¿Por qué los Gödel viajan hacia el este?",
            ["porque en el Atlántico hay guerra", "porque Einstein los espera en Japón", "porque el pasaje es más barato"],
            "porque en el Atlántico hay guerra"
          ],
          [
            "¿Para qué va Einstein al instituto, según dice él?",
            ["para volver caminando a casa con Gödel", "para usar la biblioteca por la mañana", "para dar clases a los más jóvenes"],
            "para volver caminando a casa con Gödel"
          ],
          [
            "¿Qué pasa en Holanda en mayo de 1940?",
            ["llegan Kurt y Adele Gödel", "entra el ejército alemán", "muere la mujer de Neurath"],
            "entra el ejército alemán"
          ]
        ],
        "vf": [
          ["Olga ist 1937 gestorben.", "richtig"],
          ["Gödel ist später wieder nach Wien gezogen.", "falsch", "Nach Wien kommt Gödel nie mehr zurück"],
          ["Einstein hat Neurath in Holland besucht.", "steht nicht im Text"],
          ["Einstein und Gödel gehen zusammen nach Hause.", "richtig"],
          ["Von Russland fahren sie mit dem Zug nach Amerika.", "falsch", "Von Japan bringt sie ein Schiff nach Amerika"]
        ],
        "hunt": {
          "label": "Tocá las conjunciones que mandan el verbo al final",
          "targets": ["dass", "weil", "wenn"]
        },
        "prev": "Gödel, enfermo desde la muerte de Schlick, no quería saber de política. Un día de 1939 unos nazis le pegan en la calle.",
        "guess": {
          "q": "El puerto está lleno de gente que quiere escapar. ¿Cómo salen Neurath y Marie?",
          "options": ["en un bote salvavidas que toman unos estudiantes", "en el barco de la reina, con papeles falsos", "a pie, por la playa, hasta Bélgica"],
          "right": 0
        },
        "idea": {
          "who": "Robert K. Merton",
          "title": "La ciencia necesita democracia",
          "text": "En 1942, con Europa ocupada, el sociólogo Robert Merton escribió qué reglas hacen posible la ciencia. Una de ellas: a una afirmación se la juzga por las pruebas y no por la raza, la nación o la religión de quien la dice. Los nazis hacían lo contrario: hablaban de «física alemana» y de matemática «judía». Una universidad así puede tener edificios, sellos y profesores, pero echa a muchos de los que mejor piensan."
        }
      },
      {
        "id": "pu-27",
        "week": 20,
        "level": "A2",
        "emoji": "⛵",
        "title": "Ein Schiff auf dem Meer",
        "tema": "filosofía",
        "grammar": "las preposiciones con acusativo (durch, für, gegen, ohne, um) y con dativo (aus, bei, mit, nach, seit, von, zu)",
        "text": "Im Hafen liegt noch ein Rettungsboot. Vier Studenten haben es einfach genommen, ohne Erlaubnis. Neurath und Marie springen hinein, und mit ihnen mehr als vierzig Menschen. Viele von ihnen sind Juden. Für so viele Leute ist das Boot zu klein. Es heißt «Zeemanshoop», also «Hoffnung für Seeleute».\n\nSie fahren durch die Nacht nach England. Ein Student steuert. Er ist erst zwanzig. Der Kompass funktioniert nicht, also fahren sie nach den Sternen.\n\nFür Neurath ist dieses Bild nicht neu. Seit vielen Jahren vergleicht er das Wissen mit einem Schiff. Wir sind wie Seeleute, schreibt er. Unser Schiff ist auf dem Meer, und wir müssen es dort umbauen. Zum Hafen können wir nicht zurück. Wir nehmen ein altes Brett weg und setzen ein neues ein, Stück für Stück, und das Schiff muss dabei schwimmen. Ein festes Land für das Wissen gibt es nicht.\n\nAm 15. Mai sieht sie ein englisches Kriegsschiff und holt alle an Bord. Gerettet! Aber die Polizei schaut in Neuraths Papiere. Seit 1938 gehört Österreich zu Deutschland, und England ist im Krieg gegen Deutschland. Für die Engländer ist er ein Feind. Sie bringen ihn ins Gefängnis und dann auf eine Insel, hinter einen Zaun. Marie kommt in ein anderes Lager.",
        "gloss": {
          "hafen": "puerto",
          "rettungsboot": "bote salvavidas",
          "einfach": "simplemente",
          "erlaubnis": "permiso",
          "springen": "saltan",
          "hinein": "adentro",
          "juden": "judíos",
          "hoffnung": "esperanza",
          "seeleute": "marineros",
          "steuert": "maneja el timón",
          "kompass": "brújula",
          "erst": "recién (tiene apenas)",
          "vergleicht": "compara",
          "wissen": "saber, conocimiento",
          "umbauen": "reconstruir",
          "brett": "tabla",
          "weg": "(wegnehmen) sacamos",
          "dabei": "mientras tanto",
          "festes": "firme",
          "kriegsschiff": "buque de guerra",
          "bord": "(an Bord) a bordo",
          "gerettet": "salvados",
          "polizei": "policía",
          "schaut": "mira",
          "papiere": "documentos",
          "krieg": "guerra",
          "feind": "enemigo",
          "insel": "isla",
          "zaun": "alambrado",
          "lager": "campo (de internación)",
          "funktioniert": "funciona",
          "sternen": "estrellas (nach den Sternen fahren: guiarse por las estrellas)",
          "setzen": "(einsetzen) ponemos",
          "gefängnis": "cárcel",
          "englisches": "inglés"
        },
        "questions": [
          [
            "¿De dónde salió el bote?",
            ["lo tomaron cuatro estudiantes", "lo alquiló Neurath con Marie", "lo mandó el gobierno inglés"],
            "lo tomaron cuatro estudiantes"
          ],
          [
            "¿Qué quiere decir Neurath con el barco?",
            ["que el saber ya llegó a un puerto firme", "que el saber hay que empezarlo de cero", "que el saber se corrige mientras se usa"],
            "que el saber se corrige mientras se usa"
          ],
          [
            "¿Por qué encierran a Neurath en Inglaterra?",
            ["porque sus papeles son de un país enemigo", "porque ayudó a robar el bote salvavidas", "porque no tiene plata para el viaje"],
            "porque sus papeles son de un país enemigo"
          ]
        ],
        "vf": [
          ["Das Boot ist für die vielen Menschen zu klein.", "richtig"],
          ["Die Studenten haben das Boot gekauft.", "falsch", "Vier Studenten haben es einfach genommen, ohne Erlaubnis"],
          ["Neurath verliert im Boot seine Brille.", "steht nicht im Text"],
          ["Der Kompass hilft ihnen in der Nacht.", "falsch", "Der Kompass funktioniert nicht, also fahren sie nach den Sternen"],
          ["Marie bleibt mit Neurath im gleichen Lager.", "falsch", "Marie kommt in ein anderes Lager"]
        ],
        "hunt": {
          "label": "Tocá las preposiciones que siempre van con acusativo (durch, für, gegen, ohne)",
          "targets": ["durch", "für", "gegen", "ohne"]
        },
        "prev": "Los Gödel llegaron a América por el camino más largo. En Holanda, Neurath y Marie buscan un barco con los nazis detrás.",
        "guess": {
          "q": "Neurath está preso como «enemigo». ¿Quién lo ayuda a salir?",
          "options": ["los cuatro estudiantes del bote", "amigos famosos, entre ellos Einstein", "el gobierno de Holanda"],
          "right": 1
        },
        "idea": {
          "who": "Otto Neurath",
          "title": "Reparar el barco en alta mar",
          "text": "Descartes quería demoler todo y construir el saber sobre una roca segura. Neurath contesta que esa roca no existe: ya estamos navegando. Ninguna frase es intocable, ni siquiera las de la observación, y ninguna se revisa sola: cada tabla se apoya en las otras. Pero eso no es «vale todo»: si sacás demasiadas juntas, te hundís. El filósofo Quine hizo famosa la imagen. Sirve también para una lengua: la arreglás mientras la hablás."
        }
      },
      {
        "id": "pu-28",
        "week": 22,
        "level": "B1",
        "emoji": "📮",
        "title": "Zwei Bitten",
        "tema": "política",
        "grammar": "el Präteritum y los verbos con preposición (warten auf, bitten um, sich kümmern um, denken an)",
        "text": "Neurath wartete mehr als acht Monate auf seine Freiheit. Freunde kümmerten sich um ihn, sogar Einstein. Im Februar 1941 war er frei. Er heiratete Marie, und in Oxford machten sie wieder Bilder für alle.\n\nRose Rand hatte weniger Glück. Sie kam 1939 nach London, ohne Pass und fast ohne Geld. Zuerst arbeitete sie als Krankenschwester, später in einer Metallfabrik. Aber sie dachte weiter über Logik nach. Sie schrieb Briefe an Neurath, an Wittgenstein, an viele andere. Sie bat um Arbeit, um Bücher, um Hilfe, und sie wartete auf Antworten. Die Protokolle von den Donnerstagen hatte sie noch.\n\nAuch in Österreich bat jemand um etwas: Nelböck wollte wieder «Doktor» heißen und unterrichten. 1941 schrieb er: Schlick war ein jüdischer Lehrer, und der Mord war ein Dienst für den Nationalsozialismus. Im Prozess von 1937 sprach er noch von seinem Glauben und seiner Liebe.\n\nDie Beamten dachten über den Brief nach und sagten Nein. Sogar für sie war so ein Mann eine Gefahr.\n\nNeurath starb am 22. Dezember 1945. In Wien erinnerte sich Viktor Kraft an die alten Freunde und schrieb ein Buch über sie. Ein Satz darin machte jemanden wütend.",
        "gloss": {
          "freiheit": "libertad",
          "kümmerten": "(sich kümmern um) se ocuparon de",
          "heiratete": "se casó con",
          "wieder": "otra vez",
          "fast": "casi",
          "krankenschwester": "enfermera",
          "metallfabrik": "fábrica metalúrgica",
          "logik": "lógica",
          "bat": "(bitten um) pidió",
          "protokolle": "actas (de las reuniones)",
          "doktor": "doctor",
          "unterrichten": "enseñar",
          "jüdischer": "judío (adjetivo)",
          "mord": "asesinato",
          "dienst": "servicio",
          "nationalsozialismus": "nazismo",
          "prozess": "juicio",
          "glauben": "fe",
          "beamten": "funcionarios",
          "gefahr": "peligro",
          "starb": "murió",
          "satz": "frase",
          "darin": "ahí adentro",
          "wütend": "furioso"
        },
        "questions": [
          [
            "¿De qué trabaja Rose Rand en Inglaterra?",
            ["de enfermera y después en una fábrica", "de profesora en la ciudad de Oxford", "de cocinera en un hotel de Londres"],
            "de enfermera y después en una fábrica"
          ],
          [
            "¿Qué pide Nelböck en 1941?",
            ["volver a la granja de su familia", "recuperar su título y dar clases", "plata para empezar otro juicio"],
            "recuperar su título y dar clases"
          ],
          [
            "¿Por qué dicen que no?",
            ["porque también para ellos es un peligro", "porque la carta llegó demasiado tarde", "porque no creen que haya matado a nadie"],
            "porque también para ellos es un peligro"
          ]
        ],
        "vf": [
          ["Neurath heiratete Marie.", "richtig"],
          ["Rose Rand kam mit viel Geld nach London.", "falsch", "ohne Pass und fast ohne Geld"],
          ["Wittgenstein antwortete Rose Rand sofort.", "steht nicht im Text"],
          ["1941 sagte Nelböck etwas anderes als 1937.", "richtig"],
          ["Einstein besuchte Neurath in Oxford.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los verbos en Präteritum que van con preposición (warten auf, bitten um, nachdenken über…)",
          "targets": ["wartete", "kümmerten", "bat", "dachte", "dachten", "erinnerte"]
        },
        "prev": "Neurath cruzó el mar en un bote salvavidas y los ingleses lo encerraron. Rose Rand, con su curso de cocina, también llegó a Inglaterra.",
        "guess": {
          "q": "1951: por una frase de su libro, Kraft recibe una carta del tribunal. ¿Quién le hace juicio?",
          "options": ["la familia de Schlick", "el propio Nelböck", "la universidad"],
          "right": 1
        },
        "idea": {
          "who": "Hannah Arendt",
          "title": "El derecho a tener derechos",
          "text": "Rose Rand no tenía ciudadanía: para cada oficina era un problema, no una persona. Arendt, que también vivió años sin patria, lo pensó en 1951: los derechos humanos se dicen de todos, pero en la práctica los garantiza un Estado. Quien queda afuera de todos los Estados pierde algo anterior: un lugar donde su palabra cuente. Lo llamó «el derecho a tener derechos». ¿Quién lo cuida, si no es ningún país?"
        }
      },
      {
        "id": "pu-29",
        "week": 24,
        "level": "B1",
        "emoji": "📕",
        "title": "Der Mann, der blieb",
        "tema": "historia",
        "grammar": "las oraciones de relativo (der, die, das, dem, den; con preposición)",
        "text": "Viktor Kraft war der Mann, der in Wien blieb. Nach 1945 bekam er die Stelle zurück, die ihm die Nazis wegnahmen. Er war jetzt der Lehrer, bei dem junge Leute etwas über die alten Donnerstage hörten. Eine Studentin, die Ingeborg Bachmann hieß, wurde später als Dichterin berühmt.\n\n1950 erschien Krafts Buch «Der Wiener Kreis». Darin steht, dass der Mann, der Schlick erschoss, ein Psychopath war und sich verfolgt fühlte. Das war der Satz, der jemanden wütend machte.\n\n1951 bekam Kraft Post vom Gericht. Der Mann, der gegen ihn klagte, war Johann Nelböck. Er lebte ruhig in Wien und arbeitete in einer Firma, die mit Erdöl zu tun hatte. Das Gericht, vor dem er 1937 stand, fand ihn gesund. Also durfte ihn, meinte er, niemand krank nennen.\n\nKraft war über siebzig. Seine Tochter erzählte später, dass er Angst hatte: Der Mann, der gegen ihn klagte, war ein Mörder. Deshalb gab Kraft nach. Es gab einen Kompromiss, über den man wenig weiß.\n\nDrei Jahre später starb Nelböck. Er war ein Bürger, gegen den die Polizei nichts mehr hatte. Und die Treppe, auf der Schlick starb? Jeden Tag gingen Studenten über die Stelle, und nichts erinnerte an ihn.",
        "gloss": {
          "hieß": "se llamaba",
          "wurde": "se hizo",
          "dichterin": "poeta",
          "berühmt": "famosa",
          "erschien": "apareció, salió",
          "kreis": "círculo",
          "erschoss": "mató de un tiro",
          "psychopath": "psicópata",
          "verfolgt": "perseguido",
          "satz": "frase",
          "wütend": "furioso",
          "gericht": "tribunal",
          "klagte": "(klagen gegen) le hacía juicio a",
          "erdöl": "petróleo",
          "gesund": "sano",
          "nennen": "llamar",
          "gab": "(nachgeben) cedió; (es gab) hubo",
          "kompromiss": "arreglo, acuerdo",
          "starb": "murió",
          "bürger": "ciudadano",
          "polizei": "policía",
          "treppe": "escalera",
          "wegnahmen": "quitaron",
          "mörder": "asesino",
          "meinte": "opinaba"
        },
        "questions": [
          [
            "¿Por qué Nelböck le hace juicio a Kraft?",
            ["porque el libro no lo nombra nunca", "porque el libro cuenta su infancia", "porque el libro lo llama psicópata"],
            "porque el libro lo llama psicópata"
          ],
          [
            "¿Por qué Kraft acepta un acuerdo?",
            ["porque el tribunal lo obliga", "porque le tiene miedo", "porque cambia de opinión"],
            "porque le tiene miedo"
          ],
          [
            "¿Qué había en la escalera en esos años?",
            ["nada que recordara el crimen", "un cartel con el nombre de Schlick", "una placa contra el racismo"],
            "nada que recordara el crimen"
          ]
        ],
        "vf": [
          ["Ingeborg Bachmann studierte bei Kraft.", "richtig"],
          ["Kraft lebte nach 1945 in Amerika.", "falsch", "Viktor Kraft war der Mann, der in Wien blieb"],
          ["Nelböck schrieb selbst ein Buch über Schlick.", "steht nicht im Text"],
          ["Nelböck fand nach 1945 keine Arbeit.", "falsch", "Er lebte ruhig in Wien und arbeitete in einer Firma"],
          ["Krafts Tochter hat auch bei Schlick studiert.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los pronombres relativos dem y den (con su preposición: bei dem, vor dem, über den, gegen den)",
          "targets": ["dem", "den"]
        },
        "prev": "Hasta los nazis le dijeron que no a Nelböck. Neurath murió en Oxford y Viktor Kraft escribió la historia del Círculo.",
        "guess": {
          "q": "¿Qué hay hoy en el lugar donde cayó Schlick?",
          "options": ["una inscripción en el piso", "una estatua en el patio", "nada: la escalera ya no existe"],
          "right": 0
        },
        "idea": {
          "who": "Alexander y Margarete Mitscherlich",
          "title": "No poder hacer el duelo",
          "text": "En 1967 los psicoanalistas Alexander y Margarete Mitscherlich preguntaron por qué en la Alemania de posguerra casi nadie hablaba de lo que había hecho o admirado. La gente trabajaba, reconstruía y cambiaba de tema. Lo llamaron «la incapacidad de hacer el duelo». Austria tenía además una frase cómoda: haber sido «la primera víctima» de Hitler. Un silencio así no necesita censura: alcanza con que a todos les resulte incómodo preguntar qué pasó en esa escalera."
        }
      },
      {
        "id": "pu-30",
        "week": 26,
        "level": "B1",
        "emoji": "🪜",
        "title": "Was auf der Treppe steht",
        "tema": "filosofía",
        "grammar": "el genitivo (des, der), wegen, trotz, während y las preguntas indirectas con ob y con W-",
        "text": "Erst 1993, mehr als ein halbes Jahrhundert nach dem Mord, bekam die Treppe eine Inschrift im Boden. Dort liest man den Namen des Philosophen und diesen Satz: «Ein durch Rassismus und Intoleranz vergiftetes geistiges Klima hat zur Tat beigetragen.»\n\nDas Wort «beigetragen» ist vorsichtig. Trotz der vielen Akten wissen wir bis heute nicht, was im Kopf des Mörders war. Manche Historiker sprechen von Krankheit, Eifersucht und Rache. Andere fragen, ob ihm die Reden und Zeitungen dieser Jahre Mut machten.\n\nUnd was blieb vom Kreis? Wegen des Exils leben seine Fragen heute überall. Gödels Idee steckt auch in der Theorie des Computers. Neuraths Figuren haben Enkel auf den Schildern jedes Flughafens. Rose Rands Protokolle liegen in einem Archiv in Amerika. Ohne sie wüssten wir wenig über die Donnerstage.\n\nDie Linie D fährt noch immer. Schlick schrieb einmal, dass der Sinn des Lebens die Jugend ist: das Spiel, also alles, was man ohne Zweck und mit Freude tut. Kann man diesen Satz prüfen? Neurath würde wohl summen. Aber vielleicht möchtest du trotzdem wissen, ob Schlick recht hatte.",
        "gloss": {
          "mord": "asesinato",
          "inschrift": "inscripción",
          "treppe": "escalera",
          "satz": "frase",
          "rassismus": "racismo",
          "intoleranz": "intolerancia",
          "vergiftetes": "envenenado",
          "geistiges": "intelectual (geistiges Klima: clima de ideas)",
          "tat": "hecho, crimen",
          "beigetragen": "contribuido",
          "wort": "palabra",
          "vorsichtig": "prudente",
          "akten": "expedientes",
          "mörders": "asesino",
          "manche": "algunos",
          "historiker": "historiadores",
          "eifersucht": "celos",
          "rache": "venganza",
          "mut": "coraje, ánimo",
          "kreis": "círculo",
          "exils": "exilio",
          "überall": "en todas partes",
          "figuren": "figuritas",
          "enkel": "nietos",
          "schildern": "carteles",
          "protokolle": "actas",
          "archiv": "archivo",
          "wüssten": "sabríamos",
          "linie": "línea (de tranvía)",
          "jugend": "juventud",
          "zweck": "finalidad",
          "prüfen": "comprobar",
          "summen": "tararear, zumbar (M, M, M…)",
          "steckt": "está metida",
          "reden": "discursos",
          "recht": "razón (recht haben: tener razón)"
        },
        "questions": [
          [
            "¿Qué dice la inscripción de 1993?",
            ["que el racismo de la época contribuyó al crimen", "que el asesino cumplió la orden de un partido", "que Schlick murió por una vieja enfermedad"],
            "que el racismo de la época contribuyó al crimen"
          ],
          [
            "¿Por qué importan los protocolos de Rose Rand?",
            ["porque cuentan qué se hablaba los jueves", "porque explican por qué disparó Nelböck", "porque Kraft los usó en el juicio contra Nelböck"],
            "porque cuentan qué se hablaba los jueves"
          ],
          [
            "Según Schlick, ¿dónde está el sentido de la vida?",
            ["en cumplir siempre con el propio deber", "en lo que se hace por gusto, como jugando", "en hacer cada día algo útil para los demás"],
            "en lo que se hace por gusto, como jugando"
          ]
        ],
        "vf": [
          ["Die Inschrift ist im Boden der Treppe.", "richtig"],
          ["Man weiß genau, was im Kopf des Mörders war.", "falsch", "wissen wir bis heute nicht, was im Kopf des Mörders war"],
          ["Die Inschrift war sehr teuer.", "steht nicht im Text"],
          ["Gödels Idee ist auch heute noch wichtig.", "richtig"],
          ["Die alte Straßenbahnlinie gibt es noch.", "richtig"]
        ],
        "hunt": {
          "label": "Tocá los artículos y demostrativos en genitivo (des, dieser, jedes)",
          "targets": ["des", "dieser", "jedes"]
        },
        "prev": "Nelböck le hizo juicio a Kraft por llamarlo psicópata, y Kraft, con miedo, arregló. En la escalera nada recordaba a Schlick.",
        "idea": {
          "who": "Karl Jaspers",
          "title": "Cuatro clases de culpa",
          "text": "En 1946 el filósofo Karl Jaspers separó cuatro culpas. La criminal es de quien comete el delito, y la juzga un tribunal. La política es de todos los ciudadanos por lo que hace su Estado. La moral la conoce cada uno en su conciencia. Y la metafísica (sí, con M) alcanza a quien sobrevive y no hizo todo lo posible. «Austriacus» culpó al muerto, pero no disparó. ¿En cuál de las cuatro lo pondrías?"
        }
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
