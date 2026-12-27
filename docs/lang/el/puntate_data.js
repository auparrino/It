/*
 * La historia por entregas del griego: Grigoris Lambrakis, 1963.
 * Diez episodios (semanas 3 a 7), todo real; las fuentes están en «src».
 * La forma está explicada en tools/lib/check_puntate.py, que la controla:
 *     python3 tools/lib/check_puntate.py el -v
 */
(function (root) {
  "use strict";
  root.PUNTATE_DATA = {
    title: "Ο δρόμος είναι κλειστός",
    titleEs: "El camino está cerrado",
    emoji: "🛺",
    blurb: "Grecia, 1963. Un médico llega solo a una ruta prohibida, con algo escondido bajo el saco. Un mes después, en Salónica, un lustrador de muebles oye una frase que no debía oír. Todo pasó de verdad.",
    names: "Λαμπράκης Λαμπράκη Γρηγόρη Μαραθώνας Μαραθώνα Ανδρέας Μπάμπης Παντελής Γιώργος Γιώργο Σπύρος Σπύρο Μανώλης Χρήστο Σαρτζετάκης Σαρτζετάκη Κόλλιας Ρωμαίος Βούλτεψης Μπέρτσος Θεσσαλονίκη",
    src: [
      ["iefimerida: la primera Marcha de la Paz, 21 de abril de 1963 (en griego)", "https://www.iefimerida.gr/stories/ta-dramatika-gegonota-tis-protis-poreias-eirinis"],
      ["CNN Greece: Grigoris Lambrakis, de Maratón a Salónica (en griego)", "https://www.cnn.gr/focus/story/196857/grigoris-lamprakis-o-pantotinos-marathonodromos-tis-eirinis-kai-tis-dimokratias"],
      ["Ta Nea: el crimen contado por Romaios, uno de los tres periodistas (en griego)", "https://www.tanea.gr/print/2018/08/16/greece/to-proto-thyma-tis-xountas/"],
      ["902.gr / Rizospastis, 1983: habla Yorgos Sotirjópulos, el lustrador (en griego)", "https://www.902.gr/eidisi/istoria/330370/24-5-1983-o-gkotzamanis-moy-eihe-pei-apopse-tha-skotoso-anthropo"],
      ["N. Karasová, «Parakratos in Post-Civil War Greece», tesis, Univ. Carolina de Praga, 2021 (en inglés)", "https://dspace.cuni.cz/bitstream/handle/20.500.11956/148809/140093695.pdf?sequence=1&isAllowed=y"],
      ["Ta Nea: Sartzetakis, el juez de instrucción (en griego)", "https://www.tanea.gr/2022/02/03/politics/xristos-sartzetakis-o-anakritis-stin-ypothesi-dolofonias-tou-grigori-lampraki/"],
      ["Wikipedia en griego: Γρηγόρης Λαμπράκης (el juicio y las penas)", "https://el.wikipedia.org/wiki/Γρηγόρης_Λαμπράκης"],
      ["Wikipedia en inglés: Grigoris Lambrakis", "https://en.wikipedia.org/wiki/Grigoris_Lambrakis"]
    ],
    episodes: [
      {
        id: "pu-01", week: 3, level: "A1", emoji: "🧥",
        title: "Το σακάκι",
        tema: "política",
        grammar: "ο / η / το, είμαι y el adjetivo",
        text: "Ελλάδα, 21 Απριλίου 1963. Είναι πρωί. Εδώ είναι ο Μαραθώνας. Η Αθήνα είναι μακριά: 42 χιλιόμετρα.\n\nΕδώ είναι η πορεία για την ειρήνη. Αλλά πού είναι ο κόσμος; Η πορεία είναι απαγορευμένη και ο δρόμος είναι κλειστός. Εδώ είναι μόνο η αστυνομία και ο Τύπος.\n\nΚαι ένας άντρας. Τον λένε Γρηγόρη Λαμπράκη. Είναι γιατρός. Είναι και βουλευτής, και ένας βουλευτής είναι ελεύθερος.\n\nΟ Λαμπράκης είναι μόνος. Το σακάκι είναι κλειστό, αλλά από κάτω είναι κάτι κρυφό. Τι είναι αυτό;",
        gloss: {
          "πρωί": "la mañana",
          "μακριά": "lejos",
          "πορεία": "marcha",
          "για": "por, para",
          "ειρήνη": "paz",
          "αλλά": "pero",
          "κόσμος": "gente",
          "απαγορευμένη": "prohibida",
          "κλειστός": "cerrado, cortado",
          "μόνο": "solamente",
          "αστυνομία": "policía",
          "τύπος": "prensa (ο Τύπος)",
          "γιατρός": "médico",
          "βουλευτής": "diputado",
          "ελεύθερος": "libre",
          "μόνος": "solo",
          "σακάκι": "saco",
          "κάτω": "abajo (από κάτω: debajo)",
          "κάτι": "algo",
          "κρυφό": "escondido, secreto"
        },
        questions: [
          ["¿Por qué no hay gente en la marcha?", ["porque está prohibida", "porque está muy lejos", "porque es muy temprano"], "porque está prohibida"],
          ["¿Quiénes están en Maratón, además de Lambrakis?", ["la policía y la prensa", "la policía y el ejército", "la prensa y otros diputados"], "la policía y la prensa"],
          ["¿Por qué Lambrakis puede estar ahí?", ["porque es diputado", "porque es médico", "porque vive en Maratón"], "porque es diputado"]
        ],
        vf: [
          ["Ο Λαμπράκης είναι γιατρός.", "σωστό"],
          ["Ο δρόμος είναι ανοιχτός.", "λάθος", "ο δρόμος είναι κλειστός"],
          ["Το σακάκι είναι ωραίο.", "δεν αναφέρεται"],
          ["Η Αθήνα δεν είναι μακριά.", "λάθος", "Η Αθήνα είναι μακριά: 42 χιλιόμετρα."],
          ["Ο Λαμπράκης είναι από την Αθήνα.", "δεν αναφέρεται"]
        ],
        hunt: { label: "Tocá los sustantivos femeninos (los que llevan η)", targets: ["ελλάδα", "αθήνα", "πορεία", "ειρήνη", "αστυνομία"] },
        guess: { q: "¿Qué lleva Lambrakis escondido debajo del saco?", options: ["una cámara de fotos", "un cartel de tela", "una carta al gobierno"], right: 1 },
        idea: {
          who: "La Declaración de Derechos inglesa (1689)",
          title: "¿Por qué un diputado tiene fueros?",
          text: "En la Inglaterra del siglo XVII, los reyes metían presos a los parlamentarios que los criticaban. En 1689 la Declaración de Derechos estableció que nadie podía ser juzgado afuera por lo que decía en el Parlamento. Después, muchas constituciones le pusieron también límites al arresto de los diputados. La idea no es premiar a una persona: es proteger a quien controla al poder. Esa mañana, el fuero abre un camino que para los demás está cerrado."
        }
      },
      {
        id: "pu-02", week: 3, level: "A1", emoji: "☮️",
        title: "Μια λέξη",
        tema: "filosofía",
        grammar: "ένας / μία / ένα, αυτός / αυτή / αυτό y el adjetivo",
        prev: "Maratón, 1963: la marcha por la paz está prohibida y el diputado Lambrakis llega solo, con algo escondido bajo el saco.",
        text: "Το σακάκι είναι ανοιχτό! Από κάτω είναι ένα πανό. Είναι μικρό. Εδώ είναι το σήμα για την ειρήνη και εδώ είναι μια λέξη: «ΕΛΛΑΣ».\n\n«Ζήτω η Ειρήνη!» λέει ο Λαμπράκης.\n\nΗ αστυνομία δεν είναι έτοιμη: αυτός ο άντρας είναι βουλευτής!\n\nΟ δρόμος είναι μεγάλος και ο Λαμπράκης είναι μόνος. Μόνος; Όχι! Εδώ είναι ένα παιδί: ο Ανδρέας. Είναι 16 χρονών. Αυτός εδώ είναι ο Μπάμπης, ένας κρεοπώλης. Και αυτός είναι ο Παντελής, ένας ηλεκτρολόγος. Η πορεία είναι πολύ μικρή, αλλά είναι εδώ.\n\nΚαι αυτό; Τι είναι αυτό; Είναι ένα μεγάλο αυτοκίνητο. Είναι η αστυνομία.",
        gloss: {
          "σακάκι": "saco",
          "ανοιχτό": "abierto",
          "κάτω": "abajo (από κάτω: debajo)",
          "πανό": "cartel de tela, pancarta",
          "σήμα": "símbolo",
          "για": "por, de",
          "ειρήνη": "paz",
          "λέξη": "palabra",
          "ελλας": "Grecia (forma culta de Ελλάδα)",
          "ζήτω": "¡viva!",
          "λέει": "dice",
          "αστυνομία": "policía",
          "έτοιμη": "lista, preparada",
          "βουλευτής": "diputado",
          "μόνος": "solo",
          "χρονών": "años (de edad)",
          "κρεοπώλης": "carnicero",
          "πορεία": "marcha",
          "αλλά": "pero",
          "αυτοκίνητο": "auto, vehículo"
        },
        questions: [
          ["¿Cómo es el cartel?", ["chico", "grande", "abierto"], "chico"],
          ["¿Qué palabra tiene escrita?", ["el nombre del país", "la palabra «paz»", "el nombre del diputado"], "el nombre del país"],
          ["¿Quiénes se suman a la marcha?", ["un chico, un carnicero y un electricista", "un médico, un chico y un electricista", "un diputado, un policía y un carnicero"], "un chico, un carnicero y un electricista"]
        ],
        vf: [
          ["Ο Μπάμπης είναι κρεοπώλης.", "σωστό"],
          ["Το πανό είναι μεγάλο.", "λάθος", "Είναι μικρό."],
          ["Ο Παντελής είναι από την Αθήνα.", "δεν αναφέρεται"],
          ["Ο Λαμπράκης δεν είναι μόνος.", "σωστό"],
          ["Το αυτοκίνητο είναι καινούριο.", "δεν αναφέρεται"]
        ],
        hunt: { label: "Tocá los adjetivos en neutro (terminan en -ο)", targets: ["ανοιχτό", "μικρό", "μεγάλο"] },
        guess: { q: "¿Qué hace la policía con el diputado?", options: ["lo encierra en una comisaría", "lo pasea durante horas y lo suelta", "lo deja llegar a Atenas a pie"], right: 1 },
        idea: {
          who: "Bertrand Russell (1872-1970)",
          title: "La paz como cuestión de vida o muerte",
          text: "La marcha la organizó un grupo de estudiantes que llevaba el nombre del filósofo Bertrand Russell. En 1955, Russell y Einstein firmaron un manifiesto: con la bomba atómica, una guerra puede terminar con toda la humanidad, así que hay que buscar otra manera de resolver los conflictos. Russell no era pacifista absoluto (apoyó la guerra contra Hitler). El símbolo del cartel lo dibujó Gerald Holtom en 1958, para la campaña británica contra las armas nucleares."
        }
      },
      {
        id: "pu-03", week: 4, level: "A1", emoji: "📨",
        title: "Ένα τηλεγράφημα",
        tema: "historia",
        grammar: "el presente de los verbos en -ω y στην / στο",
        prev: "Lambrakis abre el saco, muestra un cartel con la palabra «Grecia» y empieza a caminar; se le suman tres personas, y aparece un vehículo de la policía.",
        text: "Από χωριό σε χωριό: ο Λαμπράκης είναι μέσα στο μεγάλο αυτοκίνητο και η αστυνομία δεν έχει σχέδιο. Τώρα είναι βράδυ. Στο τέλος ο Λαμπράκης είναι ελεύθερος.\n\nΚαι γράφει ένα τηλεγράφημα: στην Ελλάδα, δυστυχώς, δεν έχουμε δημοκρατία.\n\nΑλλά τι άνθρωπος είναι αυτός; Είναι από ένα μικρό χωριό, αλλά μένει και δουλεύει στην Αθήνα. Έχει ένα μικρό ιατρείο, και εκεί ο φτωχός δεν πληρώνει. Είναι και αθλητής: 20 χρόνια πρώτος στην Ελλάδα στο άλμα!\n\nΤώρα είναι Μάιος. Ο Λαμπράκης έχει μια ομιλία στη Θεσσαλονίκη. Το θέμα είναι η ειρήνη. Αλλά στη Θεσσαλονίκη κάποιος ξέρει το πρόγραμμα. Και περιμένει.",
        gloss: {
          "βράδυ": "la noche",
          "μέσα": "adentro",
          "αυτοκίνητο": "auto, vehículo",
          "αστυνομία": "policía",
          "σχέδιο": "plan",
          "τέλος": "final (στο τέλος: al final)",
          "ελεύθερος": "libre",
          "δυστυχώς": "lamentablemente",
          "άνθρωπος": "hombre, persona",
          "ιατρείο": "consultorio",
          "εκεί": "ahí",
          "φτωχός": "pobre (el que es pobre)",
          "πληρώνει": "paga",
          "αθλητής": "atleta",
          "άλμα": "salto (acá, salto en largo)",
          "πρώτος": "primero",
          "χρόνια": "años",
          "ομιλία": "charla, discurso",
          "ειρήνη": "paz",
          "κάποιος": "alguien",
          "περιμένει": "espera"
        },
        questions: [
          ["¿Qué escribe Lambrakis en el telegrama?", ["que en Grecia no hay democracia", "que la marcha está prohibida", "que la policía no tiene un plan"], "que en Grecia no hay democracia"],
          ["¿Qué pasa con los pobres en su consultorio?", ["no pagan", "pagan menos", "pagan después"], "no pagan"],
          ["¿De qué va a hablar en Salónica?", ["de la paz", "de medicina", "de deporte"], "de la paz"]
        ],
        vf: [
          ["Ο Λαμπράκης μένει στην Αθήνα.", "σωστό"],
          ["Ο Λαμπράκης είναι από μια μεγάλη πόλη.", "λάθος", "Είναι από ένα μικρό χωριό"],
          ["Ο Λαμπράκης ξέρει αγγλικά.", "δεν αναφέρεται"],
          ["Στην ομιλία το θέμα είναι η δημοκρατία.", "λάθος", "Το θέμα είναι η ειρήνη."],
          ["Ο Λαμπράκης δεν είναι αθλητής.", "λάθος", "Είναι και αθλητής"]
        ],
        hunt: { label: "Tocá los verbos en la persona de «él / ella» (terminan en -ει)", targets: ["ξέρει", "γράφει", "μένει", "δουλεύει", "έχει", "πληρώνει", "περιμένει"] },
        guess: { q: "En Salónica se prepara algo. ¿Quién va a oír hablar de eso primero?", options: ["un lustrador de muebles", "un ministro del gobierno", "un periodista de Atenas"], right: 0 },
        idea: {
          who: "La Grecia de la posguerra civil",
          title: "La Constitución y su sombra",
          text: "Entre 1946 y 1949 Grecia tuvo una guerra civil, y la izquierda la perdió. La Constitución de 1952 prometía derechos, pero siguieron en uso leyes de emergencia contra los comunistas, aunque la contradecían. A ese segundo juego de leyes se lo llamó «paraconstitución» (παρασύνταγμα). La palabra nació en la izquierda y después la adoptaron los historiadores. Había elecciones y Parlamento; lo que no había era la misma ley para todos."
        }
      },
      {
        id: "pu-04", week: 4, level: "A1", emoji: "🪑",
        title: "Ο Γιώργος και ο Σπύρος",
        tema: "filosofía",
        grammar: "los verbos en -ω: yo, él; έχω y κάνω",
        prev: "La policía pasea a Lambrakis hasta la noche y lo suelta. Un mes después, el diputado tiene una charla en Salónica, y alguien lo está esperando.",
        text: "Θεσσαλονίκη, 22 Μαΐου 1963. Είναι πρωί. Ο Γιώργος έχει ένα μικρό μαγαζί. Κάνει ένα παλιό τραπέζι καινούριο. Στον τοίχο είναι μια εικόνα: ο Χριστός.\n\nΟ Σπύρος δουλεύει στον δρόμο. Έχει ένα τρίκυκλο και κάνει μεταφορές.\n\n– Σπύρο, έχω μια δουλειά, λέει ο Γιώργος.\n\n– Δεν μπορώ. Έχω άλλη δουλειά.\n\n– Πληρώνω καλά!\n\n– Δεν μπορώ, λέει ο Σπύρος. Απόψε κάνω μια μεγάλη τρέλα. Ίσως και ένα φονικό.\n\nΟ Γιώργος δεν δίνει σημασία.\n\nΤο βράδυ ο Λαμπράκης έχει ομιλία. Και ο Σπύρος έχει ένα τρίκυκλο.",
        gloss: {
          "πρωί": "la mañana",
          "μαγαζί": "negocio, taller",
          "παλιό": "viejo",
          "καινούριο": "nuevo",
          "τοίχο": "pared (ο τοίχος)",
          "εικόνα": "imagen, estampa",
          "τρίκυκλο": "triciclo a motor, con caja de carga",
          "μεταφορές": "fletes",
          "λέει": "dice",
          "μπορώ": "puedo",
          "άλλη": "otra",
          "πληρώνω": "pago",
          "απόψε": "esta noche",
          "τρέλα": "locura",
          "ίσως": "quizás",
          "φονικό": "asesinato, una muerte",
          "δίνει": "da (δεν δίνει σημασία: no le da importancia)",
          "σημασία": "importancia",
          "βράδυ": "la noche",
          "ομιλία": "charla, discurso"
        },
        questions: [
          ["¿De qué trabaja Spyros?", ["hace fletes con un triciclo", "arregla mesas en un negocio", "vende muebles en la calle"], "hace fletes con un triciclo"],
          ["¿Por qué Spyros no acepta el trabajo?", ["esa noche tiene otra cosa que hacer", "Yorgos le ofrece muy poca plata", "no trabaja con muebles tan viejos"], "esa noche tiene otra cosa que hacer"],
          ["¿Qué hace Yorgos con lo que oye?", ["no le da importancia", "llama a la policía", "le avisa a Lambrakis"], "no le da importancia"]
        ],
        vf: [
          ["Ο Γιώργος έχει ένα μαγαζί.", "σωστό"],
          ["Ο Σπύρος δουλεύει στο μαγαζί.", "λάθος", "Ο Σπύρος δουλεύει στον δρόμο."],
          ["Ο Γιώργος μένει στο μαγαζί.", "δεν αναφέρεται"],
          ["Ο Σπύρος έχει ένα μικρό σπίτι.", "δεν αναφέρεται"],
          ["Ο Σπύρος είναι φτωχός.", "δεν αναφέρεται"]
        ],
        hunt: { label: "Tocá los verbos en la persona de «yo» (terminan en -ω o -ώ)", targets: ["έχω", "μπορώ", "πληρώνω", "κάνω"] },
        guess: { q: "Esa noche, cuando le tiren piedras a la sala, ¿qué hace la policía?", options: ["saca de ahí a los que tiran", "mira y no hace nada", "suspende la charla"], right: 1 },
        idea: {
          who: "Carl Schmitt (1888-1985)",
          title: "Amigo o enemigo",
          text: "Para el jurista alemán Carl Schmitt, que después apoyó a Hitler, lo propio de la política es distinguir al amigo del enemigo. La idea describe bien un peligro: si el rival es un enemigo, casi todo vale contra él. Yorgos contó que de chico la madre lo asustaba así: «Comé, o te come Panagos, el comunista». Panagos era el vecino. La charla con Spyros también la contó él, ante la justicia y años después en un diario."
        }
      },
      {
        id: "pu-05", week: 5, level: "A1", emoji: "🎤",
        title: "Το μικρόφωνο",
        tema: "sociología",
        grammar: "el acusativo masculino: τον Λαμπράκη; χωρίς",
        prev: "A la mañana, Spyros le dice a Yorgos que esa noche va a hacer una gran locura, quizás una muerte. Yorgos no le da importancia.",
        text: "Είναι βράδυ. Ο κόσμος περιμένει τον Λαμπράκη. Έξω ένας άλλος κόσμος φωνάζει: «Θάνατος στον Λαμπράκη!» Πέφτει μια πέτρα. Και άλλη μία. Η αστυνομία έχει εδώ 180 άντρες. Βλέπει τον κόσμο, βλέπει την πέτρα και δεν κάνει τίποτα.\n\nΟ Λαμπράκης έχει ένα χτύπημα στο κεφάλι, αλλά είναι στο μικρόφωνο: «Προσοχή, προσοχή. Εδώ βουλευτής Λαμπράκης». Κάποιος θέλει τον Λαμπράκη νεκρό, λέει. Τώρα η αστυνομία ξέρει. Και δεν κάνει τίποτα.\n\nΕίναι δέκα το βράδυ. Ο Λαμπράκης είναι στον δρόμο. Ο δρόμος είναι κλειστός: χωρίς κόσμο, χωρίς αυτοκίνητο. Αλλά μια μηχανή δουλεύει.",
        gloss: {
          "βράδυ": "la noche",
          "περιμένει": "espera",
          "έξω": "afuera",
          "άλλος": "otro",
          "κόσμος": "gente",
          "φωνάζει": "grita",
          "θάνατος": "muerte",
          "πέφτει": "cae",
          "πέτρα": "piedra",
          "αστυνομία": "policía",
          "άντρες": "hombres",
          "βλέπει": "ve",
          "τίποτα": "nada",
          "χτύπημα": "golpe",
          "κεφάλι": "cabeza",
          "προσοχή": "atención",
          "βουλευτής": "diputado",
          "κάποιος": "alguien",
          "λέει": "dice",
          "νεκρό": "muerto",
          "αυτοκίνητο": "auto",
          "μηχανή": "motor (η μηχανή δουλεύει: está en marcha)"
        },
        questions: [
          ["¿Qué hace la policía cuando caen piedras?", ["mira y no hace nada", "detiene a un hombre", "cierra la calle"], "mira y no hace nada"],
          ["¿Qué denuncia Lambrakis por el micrófono?", ["que alguien lo quiere muerto", "que la policía tira piedras", "que no lo dejan hablar"], "que alguien lo quiere muerto"],
          ["¿Cómo está la calle cuando sale?", ["cortada y vacía", "llena de autos", "llena de gente"], "cortada y vacía"]
        ],
        vf: [
          ["Ο Λαμπράκης έχει ένα χτύπημα στο κεφάλι.", "σωστό"],
          ["Ο Λαμπράκης είναι χωρίς μικρόφωνο.", "λάθος", "είναι στο μικρόφωνο"],
          ["Ο Γιώργος είναι εκεί με τον κόσμο.", "δεν αναφέρεται"],
          ["Τώρα ο δρόμος δεν έχει κόσμο.", "σωστό"],
          ["Η αστυνομία δεν ξέρει τίποτα.", "λάθος", "Τώρα η αστυνομία ξέρει."]
        ],
        hunt: { label: "Tocá los sustantivos y nombres masculinos en acusativo (perdieron la -ς)", targets: ["λαμπράκη", "κόσμο", "δρόμο"] },
        guess: { q: "Hay un motor en marcha. Cuando aparezca, ¿quién va a reaccionar?", options: ["la policía, que lo persigue", "un hombre común, de un salto", "nadie, porque no hay testigos"], right: 1 },
        idea: {
          who: "Max Weber (1864-1920)",
          title: "¿De quién es la fuerza?",
          text: "En 1919 el sociólogo Max Weber definió el Estado por una pretensión: ser el único que puede usar la fuerza de manera legítima dentro de un territorio. Los demás solo pueden si él los autoriza. Entonces, ¿qué pasa cuando un grupo privado pega en la calle y 180 gendarmes miran? O el Estado perdió ese control, o lo está prestando. Esa duda, y no solo un crimen, es lo que se va a investigar en Salónica."
        }
      },
      {
        id: "pu-06", week: 5, level: "A1", emoji: "🐯",
        title: "Ο Τίγρης",
        tema: "sociología",
        grammar: "έναν, τον; με y χωρίς",
        prev: "Lambrakis denuncia por el micrófono que lo quieren matar; la policía oye y no hace nada. Él sale a una calle vacía, donde hay un motor en marcha.",
        text: "Από έναν μικρό δρόμο βγαίνει ένα τρίκυκλο. Πέφτει πάνω στον Λαμπράκη και φεύγει.\n\nΟ Λαμπράκης είναι κάτω, με ένα χτύπημα στο κεφάλι. Η αστυνομία δεν τρέχει.\n\nΑλλά ένας άντρας τρέχει: ο Μανώλης, «ο Τίγρης». Κάνει ένα άλμα και πέφτει μέσα στο τρίκυκλο! Εκεί είναι ένας άντρας με ένα ρόπαλο. Ο Τίγρης παλεύει μόνος, χωρίς αστυνομία. Το τρίκυκλο τρέχει ένα χιλιόμετρο.\n\nΤώρα ένας τροχονόμος πιάνει τον οδηγό. Είναι ο Σπύρος.\n\nΟ Λαμπράκης είναι στο νοσοκομείο. Και η αστυνομία έχει μία λέξη για το τρίκυκλο.",
        gloss: {
          "εκεί": "ahí",
          "βγαίνει": "sale",
          "τρίκυκλο": "triciclo a motor, con caja de carga",
          "τρέχει": "corre, va rápido",
          "πέφτει": "cae (πέφτει πάνω: se le va encima)",
          "πάνω": "encima",
          "φεύγει": "se va",
          "κάτω": "abajo, en el suelo",
          "χτύπημα": "golpe",
          "κεφάλι": "cabeza",
          "αστυνομία": "policía",
          "άλμα": "salto",
          "μέσα": "adentro",
          "ρόπαλο": "garrote",
          "παλεύει": "pelea, lucha",
          "μόνος": "solo",
          "τροχονόμος": "agente de tránsito",
          "πιάνει": "agarra, detiene",
          "οδηγό": "conductor (ο οδηγός)",
          "νοσοκομείο": "hospital",
          "λέξη": "palabra",
          "για": "para"
        },
        questions: [
          ["¿Qué hace el Tigre?", ["salta al triciclo", "maneja el triciclo", "cae debajo del triciclo"], "salta al triciclo"],
          ["¿Quién detiene al conductor?", ["un agente de tránsito", "uno de los 180 policías", "el Tigre, sin ayuda"], "un agente de tránsito"],
          ["¿Quién maneja el triciclo?", ["Spyros", "Yorgos", "Manolis"], "Spyros"]
        ],
        vf: [
          ["Ο Τίγρης παλεύει μόνος.", "σωστό"],
          ["Ο Λαμπράκης πιάνει τον οδηγό.", "λάθος", "Τώρα ένας τροχονόμος πιάνει τον οδηγό."],
          ["Ο Τίγρης ξέρει τον Γιώργο.", "δεν αναφέρεται"],
          ["Ο οδηγός είναι ο Σπύρος.", "σωστό"],
          ["Ο Σπύρος δεν είναι μόνος στο τρίκυκλο.", "σωστό"]
        ],
        hunt: { label: "Tocá los artículos masculinos en acusativo (también el que va pegado a σε)", targets: ["έναν", "στον", "τον"] },
        guess: { q: "La policía ya tiene una palabra para lo que pasó. ¿Cuál?", options: ["atentado", "accidente", "pelea"], right: 1 },
        idea: {
          who: "John Darley y Bibb Latané (1968)",
          title: "Si todos miran, nadie se mueve",
          text: "En 1968 dos psicólogos sociales, Darley y Latané, hicieron experimentos con emergencias simuladas. Cuantos más testigos creía tener al lado, menos ayudaba cada uno: la responsabilidad se repartía hasta que no era de nadie. Lo llamaron difusión de la responsabilidad. No es una ley de hierro: alcanza con uno que salga del montón para cambiar la escena. Los policías de esa noche son otra cosa: a ellos sí les tocaba actuar."
        }
      },
      {
        id: "pu-07", week: 6, level: "A1", emoji: "📰",
        title: "Η εφημερίδα",
        tema: "filosofía",
        grammar: "σε + artículo, πάω y υπάρχει",
        prev: "Un triciclo atropella a Lambrakis. El Tigre salta adentro, pelea, y un agente de tránsito detiene al conductor: es Spyros. La policía ya tiene una palabra para todo eso.",
        text: "Ο Γιώργος διαβάζει την εφημερίδα στο μαγαζί. Η αστυνομία λέει: «ατύχημα». Αλλά αυτός ξέρει την αλήθεια. Πού πάει τώρα; Στην αστυνομία; Όχι. Πάει σε έναν δικαστή, τον Χρήστο Σαρτζετάκη. Ο Σαρτζετάκης γράφει.\n\nΤην άλλη μέρα ο Γιώργος πάει πάλι εκεί. Στον δρόμο υπάρχει ένα φορτηγό. Ένα χέρι. Ένα χτύπημα στο κεφάλι.\n\nΤώρα ο Γιώργος είναι στο νοσοκομείο. Η πόρτα ανοίγει: είναι ένας στρατηγός. Για τον στρατηγό, αυτό είναι μια πτώση. Όχι, λέει ο Γιώργος, είναι χτύπημα.\n\nΥπάρχει και μια πρόταση, λέει ο Γιώργος: ένα διαμέρισμα για ένα «δεν ξέρω».",
        gloss: {
          "ανοίγει": "abre",
          "εφημερίδα": "diario",
          "μαγαζί": "negocio, taller",
          "ατύχημα": "accidente",
          "αλήθεια": "verdad",
          "αστυνομία": "policía",
          "δικαστή": "juez (ο δικαστής)",
          "άλλη": "otra (την άλλη μέρα: al día siguiente)",
          "πάλι": "de nuevo",
          "φορτηγό": "camión",
          "χέρι": "mano",
          "χτύπημα": "golpe",
          "κεφάλι": "cabeza",
          "νοσοκομείο": "hospital",
          "στρατηγός": "general",
          "στρατηγό": "general (ο στρατηγός)",
          "για": "para; a cambio de",
          "πτώση": "caída",
          "λέει": "dice",
          "πρόταση": "propuesta",
          "διαμέρισμα": "departamento"
        },
        questions: [
          ["¿Qué dice la policía sobre lo que pasó?", ["que fue un accidente", "que fue un crimen", "que Spyros se escapó"], "que fue un accidente"],
          ["¿A quién le cuenta Yorgos lo que sabe?", ["a un juez", "a la policía", "a un diario"], "a un juez"],
          ["Según Yorgos, ¿qué le ofrecen?", ["un departamento para que se calle", "un trabajo para que deje el negocio", "plata para que cambie de ciudad"], "un departamento para que se calle"]
        ],
        vf: [
          ["Ο Γιώργος πάει σε έναν δικαστή.", "σωστό"],
          ["Για τον Γιώργο είναι μια πτώση.", "λάθος", "Όχι, λέει ο Γιώργος, είναι χτύπημα."],
          ["Το νοσοκομείο είναι κοντά στο μαγαζί.", "δεν αναφέρεται"],
          ["Ο Γιώργος πάει στην αστυνομία.", "λάθος", "Πού πάει τώρα; Στην αστυνομία; Όχι."],
          ["Ο στρατηγός ξέρει τον Σαρτζετάκη.", "δεν αναφέρεται"]
        ],
        hunt: { label: "Tocá las tres formas de σε + artículo", targets: ["στο", "στην", "στον"] },
        guess: { q: "¿Qué hace Yorgos con la propuesta?", options: ["la acepta y cambia su historia", "la rechaza y mantiene lo que dijo", "se escapa de Grecia esa noche"], right: 1 },
        idea: {
          who: "Hannah Arendt (1906-1975)",
          title: "La verdad de los hechos",
          text: "En «Verdad y política» (1967), Hannah Arendt distingue las opiniones de los hechos. Una opinión se discute; un hecho, no: pasó o no pasó. Pero los hechos son frágiles, porque dependen de testigos, y a un testigo se lo puede asustar, comprar o hacer callar. Y sin hechos seguros, dice, la libertad de opinión es una farsa. Por eso la palabra «accidente» en un diario vale tanto, y la de un lustrador de muebles también."
        }
      },
      {
        id: "pu-08", week: 6, level: "A1", emoji: "🕸️",
        title: "Πίσω από το τρίκυκλο",
        tema: "política",
        grammar: "υπάρχει, πάω y las palabras de lugar",
        prev: "La policía dice «accidente». Yorgos le cuenta al juez Sartzetakis lo que sabe, lo golpean en la calle y, según él, le ofrecen un departamento para que se desdiga.",
        text: "Ο Γιώργος λέει όχι. Δεν θέλει διαμέρισμα.\n\nΕίναι 27 Μαΐου. Ο Λαμπράκης πεθαίνει. Την άλλη μέρα, στην Αθήνα, ο δρόμος είναι μια θάλασσα από κόσμο. «Ζει! Ζει!» φωνάζει ο κόσμος.\n\nΣτη Θεσσαλονίκη υπάρχει τώρα και ένα άλλο «τρίκυκλο»: ο Ρωμαίος, ο Βούλτεψης και ο Μπέρτσος. Δουλεύουν σε εφημερίδα στην Αθήνα, αλλά τώρα είναι εδώ: πάνε παντού και γράφουν.\n\nΤι υπάρχει πίσω από το τρίκυκλο; Υπάρχει μια οργάνωση. Ο Σπύρος είναι μέλος. Η αστυνομία ξέρει την οργάνωση. Ο κόσμος λέει «παρακράτος»: ένα άλλο κράτος, δίπλα στο κράτος.\n\nΟ δικαστής διαβάζει και γράφει. Για τον δικαστή, από το τρίκυκλο ένας δρόμος πάει ψηλά, πολύ ψηλά: στον στρατηγό.",
        gloss: {
          "λέει": "dice",
          "διαμέρισμα": "departamento",
          "πεθαίνει": "muere",
          "άλλη": "otra (την άλλη μέρα: al día siguiente)",
          "κόσμος": "gente",
          "ζει": "vive, está vivo",
          "φωνάζει": "grita",
          "άλλο": "otro",
          "τρίκυκλο": "triciclo (acá, también en broma: son tres)",
          "εφημερίδα": "diario",
          "παντού": "por todos lados",
          "για": "para, según",
          "πίσω": "atrás (πίσω από: detrás de)",
          "οργάνωση": "organización",
          "μέλος": "miembro",
          "αστυνομία": "policía",
          "παρακράτος": "Estado paralelo (παρά: al lado)",
          "κράτος": "Estado",
          "δικαστής": "juez",
          "δικαστή": "juez (ο δικαστής)",
          "ψηλά": "arriba, alto",
          "στρατηγό": "general (ο στρατηγός)"
        },
        questions: [
          ["¿Qué grita la gente en Atenas?", ["que Lambrakis vive", "que Lambrakis murió", "que fue un accidente"], "que Lambrakis vive"],
          ["¿Por qué el texto habla de «otro triciclo»?", ["porque los periodistas son tres", "porque los triciclos eran dos", "porque la policía tiene uno igual"], "porque los periodistas son tres"],
          ["¿A quién lleva el camino que sigue el juez?", ["al general", "a Yorgos", "a un periodista"], "al general"]
        ],
        vf: [
          ["Ο Σπύρος είναι μέλος σε μια οργάνωση.", "σωστό"],
          ["Ο Γιώργος θέλει το διαμέρισμα.", "λάθος", "Δεν θέλει διαμέρισμα."],
          ["Ο δικαστής πάει στην Αθήνα.", "δεν αναφέρεται"],
          ["Ο Ρωμαίος γράφει σε μια εφημερίδα.", "σωστό"],
          ["Ο Μπέρτσος είναι φίλος με τον δικαστή.", "δεν αναφέρεται"]
        ],
        hunt: { label: "Tocá las palabras que dicen dónde (no los sustantivos)", targets: ["παντού", "εδώ", "πίσω", "δίπλα", "ψηλά"] },
        guess: { q: "El fiscal más importante de Grecia llama por teléfono al juez. ¿Qué le reclama?", options: ["que metió preso a un oficial", "que trabaja demasiado lento", "que habla con los periodistas"], right: 0 },
        idea: {
          who: "Ernst Fraenkel (1898-1975)",
          title: "Dos Estados en uno",
          text: "En 1941 el jurista Ernst Fraenkel, exiliado de la Alemania nazi, describió un «Estado doble»: uno sigue la ley y otro actúa por encima de ella cuando le conviene. Grecia no era una dictadura nazi, pero allá también hablaron de un segundo Estado, el παρακράτος: grupos violentos sin cargo oficial, con protección de adentro. Hasta dónde llegaba esa protección, y si el primer ministro lo sabía, los historiadores lo siguen discutiendo."
        }
      },
      {
        id: "pu-09", week: 7, level: "A1", emoji: "☎️",
        title: "Το τηλέφωνο",
        tema: "política",
        grammar: "los verbos en -άω y la hora",
        prev: "Lambrakis muere y Atenas se llena de gente. Tres periodistas y el juez siguen el camino del triciclo: una organización, la policía y, para el juez, también un general.",
        text: "Είναι Ιούνιος. Η κυβέρνηση πέφτει. Γιατί; Για τον Λαμπράκη; Για μια διαφωνία με τον βασιλιά; Ο κόσμος ρωτάει και σήμερα.\n\nΜια μέρα το τηλέφωνο χτυπάει στο γραφείο. Είναι ο Κόλλιας, ο πρώτος εισαγγελέας στην Ελλάδα. Ρωτάει: ένας αξιωματικός στη φυλακή; Γιατί;\n\nΟ Σαρτζετάκης δεν είναι πολιτικός. Είναι δικαστής, και δεν σταματάει. Τον Σεπτέμβριο ο στρατηγός πάει στη φυλακή.\n\nΜετά έχουμε τη δίκη. Είναι 28 Δεκεμβρίου 1966. Στις έντεκα παρά τέταρτο το πρωί, δέκα ένορκοι κλείνουν την πόρτα. Περνάει μία ώρα. Περνάνε δώδεκα. Ο κόσμος περιμένει. Στις έντεκα παρά τέταρτο το βράδυ η πόρτα ανοίγει.",
        gloss: {
          "δικαστής": "juez",
          "κυβέρνηση": "gobierno",
          "πέφτει": "cae",
          "γιατί": "por qué",
          "για": "por",
          "διαφωνία": "desacuerdo",
          "βασιλιά": "rey (ο βασιλιάς)",
          "κόσμος": "gente",
          "χτυπάει": "suena",
          "πρώτος": "primero, principal",
          "εισαγγελέας": "fiscal",
          "αξιωματικός": "oficial",
          "φυλακή": "cárcel",
          "πολιτικός": "un político",
          "σταματάει": "para, se detiene",
          "στρατηγός": "general",
          "δίκη": "juicio",
          "ένορκοι": "miembros del jurado",
          "κλείνουν": "cierran",
          "περνάει": "pasa",
          "περιμένει": "espera",
          "ανοίγει": "se abre"
        },
        questions: [
          ["¿Por qué cae el gobierno, según el texto?", ["no se sabe: hay más de una versión", "por el caso Lambrakis, y nada más", "por una pelea con el rey, y nada más"], "no se sabe: hay más de una versión"],
          ["¿Qué hace el juez después del llamado?", ["sigue adelante", "deja el caso", "pide disculpas"], "sigue adelante"],
          ["¿Cuánto tiempo está reunido el jurado?", ["doce horas", "once horas", "una hora"], "doce horas"]
        ],
        vf: [
          ["Ο στρατηγός πάει στη φυλακή τον Σεπτέμβριο.", "σωστό"],
          ["Ο Σαρτζετάκης είναι πολιτικός.", "λάθος", "Ο Σαρτζετάκης δεν είναι πολιτικός."],
          ["Ο Κόλλιας είναι φίλος με τον βασιλιά.", "δεν αναφέρεται"],
          ["Ο βασιλιάς μιλάει με τον δικαστή στο τηλέφωνο.", "λάθος", "Μια μέρα το τηλέφωνο χτυπάει στο γραφείο. Είναι ο Κόλλιας, ο πρώτος εισαγγελέας στην Ελλάδα."],
          ["Η πόρτα ανοίγει το πρωί.", "λάθος", "Στις έντεκα παρά τέταρτο το βράδυ η πόρτα ανοίγει."]
        ],
        hunt: { label: "Tocá los verbos en -άω (él: -άει; ellos: -άνε)", targets: ["ρωτάει", "χτυπάει", "σταματάει", "περνάει", "περνάνε"], neutral: ["πάει"] },
        guess: { q: "¿Qué decide el jurado?", options: ["condena a todos, también al general", "condena a los del triciclo; el general, libre", "deja libres a todos: fue un accidente"], right: 1 },
        idea: {
          who: "Montesquieu (1689-1755)",
          title: "Un juez que no recibe órdenes",
          text: "En «El espíritu de las leyes» (1748), Montesquieu escribió que no hay libertad si el poder de juzgar no está separado del que hace las leyes y del que gobierna. La razón es práctica: el que tiene poder tiende a abusar de él, y hace falta que un poder frene a otro. En la vida real, esa separación a veces es una sola persona en una oficina que atiende el teléfono, escucha a un superior y sigue trabajando."
        }
      },
      {
        id: "pu-10", week: 7, level: "A1", emoji: "✍️",
        title: "Ένα γράμμα",
        tema: "historia",
        grammar: "repaso: acusativo, σε + artículo y verbos en -άω",
        prev: "El juez no cede y manda preso al general. En el juicio, el jurado se encierra doce horas; a la noche, la puerta se abre.",
        text: "Έντεκα χρόνια φυλακή για τον Σπύρο. 8,5 χρόνια για τον άλλο άντρα. Αλλά όχι για φόνο. Και ο στρατηγός; Ελεύθερος.\n\n21 Απριλίου 1967. Η Αθήνα ξυπνάει με τανκς στον δρόμο. Είναι η ίδια μέρα με την πορεία, τέσσερα χρόνια μετά! Τώρα δεν υπάρχει δημοκρατία. Πρωθυπουργός είναι ο Κόλλιας, ο άντρας από το τηλέφωνο. Ο Σπύρος βγαίνει από τη φυλακή, και ο Σαρτζετάκης μπαίνει.\n\nΑλλά στον τοίχο υπάρχει ένα γράμμα: Ζ. Είναι από το «ζει».\n\nΗ χούντα πέφτει. Το 1985 ο Σαρτζετάκης είναι πρόεδρος στην Ελλάδα. Και κάθε Νοέμβριο ο κόσμος τρέχει από τον Μαραθώνα στην Αθήνα για τον Λαμπράκη. Ο δρόμος είναι ανοιχτός.\n\nΤι μένει τώρα: η απόφαση ή το γράμμα;",
        gloss: {
          "χρόνια": "años",
          "φυλακή": "cárcel",
          "για": "para; por; en homenaje a",
          "φόνο": "asesinato (ο φόνος)",
          "στρατηγός": "general",
          "ελεύθερος": "libre",
          "ίδια": "misma",
          "πορεία": "marcha",
          "πρωθυπουργός": "primer ministro",
          "βγαίνει": "sale",
          "μπαίνει": "entra",
          "τοίχο": "pared (ο τοίχος)",
          "γράμμα": "letra",
          "ζει": "vive, está vivo",
          "χούντα": "junta militar, dictadura",
          "πέφτει": "cae",
          "πρόεδρος": "presidente",
          "κάθε": "cada",
          "κόσμος": "gente",
          "τρέχει": "corre",
          "ανοιχτός": "abierto",
          "μένει": "queda",
          "απόφαση": "sentencia, decisión"
        },
        questions: [
          ["¿Qué pasa con el general en el juicio?", ["queda libre", "recibe once años", "recibe ocho años y medio"], "queda libre"],
          ["¿Quién es el primer ministro después de los tanques?", ["el fiscal que llamó por teléfono", "el juez que siguió con el caso", "el general que quedó libre"], "el fiscal que llamó por teléfono"],
          ["¿Qué quiere decir la letra Ζ en la pared?", ["que Lambrakis vive", "que vuelve la democracia", "que la calle está cerrada"], "que Lambrakis vive"]
        ],
        vf: [
          ["Το 1985 ο Σαρτζετάκης είναι πρόεδρος.", "σωστό"],
          ["Το 1967 ο Σαρτζετάκης είναι πρωθυπουργός.", "λάθος", "Πρωθυπουργός είναι ο Κόλλιας"],
          ["Ο Γιώργος μιλάει με τον Σπύρο στη φυλακή.", "δεν αναφέρεται"],
          ["Το 1967 ο Σπύρος είναι ελεύθερος.", "σωστό"],
          ["Το 1985 η χούντα δεν υπάρχει.", "σωστό"]
        ],
        hunt: { label: "Tocá los verbos en la persona de «él / ella» (terminan en -ει)", targets: ["ξυπνάει", "βγαίνει", "μπαίνει", "υπάρχει", "ζει", "πέφτει", "τρέχει", "μένει"] },
        idea: {
          who: "Maurice Halbwachs (1877-1945)",
          title: "La memoria necesita lugares",
          text: "El sociólogo francés Maurice Halbwachs sostuvo, en 1925, que nadie recuerda del todo solo: la memoria se apoya en un grupo, en sus fechas, sus lugares y sus palabras. Un expediente se archiva; una letra en la pared, una novela, una película («Z», de Costa-Gavras, 1969) o una maratón anual siguen haciendo presente a alguien. La sentencia dice qué pudo probar un tribunal. Qué hace una sociedad con eso es otra decisión."
        }
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
