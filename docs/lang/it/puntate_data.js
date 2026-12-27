/*
 * La historia por entregas del italiano: el proceso a Giordano Bruno, en diez
 * episodios (semanas 3 a 7).  Todo lo que se cuenta está en las fuentes de
 * `src`; las palabras de Bruno van contadas, no citadas entre comillas.
 * Formato y control: python3 tools/lib/check_puntate.py it -v
 */
(function (root) {
  "use strict";

  root.PUNTATE_DATA = {
    title: "L'uomo dei mondi infiniti",
    titleEs: "El hombre de los mundos infinitos",
    emoji: "🌌",
    blurb: "Venecia, 1592: un filósofo está encerrado con llave en la casa de su propio alumno. Enseña a recordar, dice que las estrellas son mundos, y esa noche alguien escribe una carta sobre él.",
    names: "Venezia Mocenigo Giordano Bruno Giovanni Bortolo Francoforte Germania Ciotti Roma Napoli Nola Parigi Enrico Londra Oxford Copernico Francesco Celestino Verona Udine Santori Ancona Pietro Bellarmino Navona Kaspar Schoppe Campo de' Fiori Napoleone Angelo Mercati Galileo",
    src: [
      ["Giovanni Aquilecchia, «Bruno, Giordano», Dizionario Biografico degli Italiani (Treccani)", "https://www.treccani.it/enciclopedia/giordano-bruno_(Dizionario-Biografico)/"],
      ["Germano Maifreda, The Trial of Giordano Bruno (Routledge, 2022, acceso abierto)", "https://library.oapen.org/bitstream/20.500.12657/104322/1/9781000602203.pdf"],
      ["Dilwyn Knox, «Giordano Bruno», Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/bruno/"],
      ["«Processo a Giordano Bruno», Wikipedia en italiano (con fragmentos de las actas)", "https://it.wikipedia.org/wiki/Processo_a_Giordano_Bruno"],
      ["Alberto A. Martínez, «Was Giordano Bruno Burned at the Stake for Believing in Exoplanets?», Scientific American", "https://www.scientificamerican.com/blog/observations/was-giordano-bruno-burned-at-the-stake-for-believing-in-exoplanets/"],
      ["«L'archivio del Sant'Uffizio al tempo di Napoleone Bonaparte», Ecclesia Dei", "https://www.ecclesiadei.it/larchivio-del-santuffizio-al-tempo-di-napoleone-bonaparte/"],
      ["Massimo Bucciantini, extracto de Campo dei Fiori. Storia di un monumento maledetto, Il Post", "https://www.ilpost.it/2015/03/25/storia-statua-giordano-bruno-roma/"],
      ["The History Blog, nota sobre el sumario del proceso y su hallazgo en 1940", "https://www.thehistoryblog.com/?p=15160"]
    ],
    episodes: [
      { id: "pu-01", week: 3, level: "A1", emoji: "🗝️", title: "La stanza chiusa",
        tema: "historia", grammar: "artículos y preposiciones articuladas",
        text: "Venezia, 1592. È una notte di maggio. In una stanza del palazzo Mocenigo c'è un uomo piccolo e magro, con un po' di barba nera. La porta è chiusa, e la chiave non è nella stanza.\n\n" +
          "L'uomo è Giordano Bruno, un filosofo. È l'ospite della casa, ed è il maestro di memoria del padrone, Giovanni Mocenigo. Ma per Bruno il corso è completo. Le cose del filosofo sono già in viaggio per la Germania.\n\n" +
          "Per il padrone, invece, no. Poco prima la scena è un'altra: Bruno è a letto, e all'improvviso nella camera ci sono Mocenigo, il servo Bortolo e cinque o sei gondolieri.\n\n" +
          "Adesso Bruno è al piano di sopra, solo, prigioniero. Mocenigo ha la chiave. Ha anche una penna e un foglio per una lettera. Bruno è vicino, ma la lettera non è per lui.",
        gloss: { maggio: "mayo", stanza: "pieza, habitación", magro: "flaco", barba: "barba", chiusa: "cerrada", ospite: "huésped", padrone: "dueño de casa",
                 viaggio: "viaje", invece: "en cambio", prima: "antes", letto: "cama", "all'improvviso": "de repente",
                 servo: "criado", gondolieri: "gondoleros", adesso: "ahora", piano: "piso", sopra: "arriba", prigioniero: "prisionero", foglio: "hoja" },
        questions: [
          ["¿Por qué Bruno no puede irse?", ["Mocenigo tiene la llave", "está enfermo, en la cama", "espera un barco a Alemania"], "Mocenigo tiene la llave"],
          ["¿Qué hace Bruno en esa casa?", ["le da clases de memoria al dueño", "le vende libros de filosofía", "le escribe las cartas al dueño"], "le da clases de memoria al dueño"],
          ["¿En qué no están de acuerdo los dos?", ["en si las clases terminaron", "en si Bruno debe pagar la casa", "en si hay que escribir la carta"], "en si las clases terminaron"]
        ],
        vf: [
          ["Le cose di Bruno sono già in viaggio.", "vero"],
          ["Nella camera ci sono solo Bruno e Mocenigo.", "falso", "nella camera ci sono Mocenigo, il servo Bortolo e cinque o sei gondolieri"],
          ["La lettera è per un amico.", "non si dice"],
          ["Bruno è in casa di Mocenigo.", "vero"],
          ["Per Mocenigo il corso non è completo.", "vero"]
        ],
        hunt: { label: "Tocá las preposiciones articuladas (del, nella, al…)", targets: ["del", "nella", "della", "al"], neutral: ["all'improvviso"] },
        guess: { q: "¿Para quién es la carta que escribe Mocenigo?", options: ["para los editores de Alemania", "para el inquisidor de Venecia", "para el embajador de Francia"], right: 1 },
        idea: { who: "Carlo Ginzburg", title: "Mirar una sola pieza",
          text: "En El queso y los gusanos (1976), Ginzburg contó el mundo del siglo XVI a través de un solo molinero del Friuli, Menocchio, juzgado por la Inquisición en la misma época que Bruno. Es la microhistoria: mirar muy de cerca un caso chico para ver cosas que de lejos no se notan. Las actas que sirvieron para condenar a esa gente son hoy lo que nos deja escucharla." } },

      { id: "pu-02", week: 3, level: "A1", emoji: "✉️", title: "Due lettere",
        tema: "sociología", grammar: "artículos, un / una y preposiciones articuladas",
        text: "La lettera di Mocenigo è per l'inquisitore, il giudice degli eretici. Ma all'inizio della storia ci sono altre due lettere.\n\n" +
          "Un anno prima, Mocenigo è a Venezia, nella libreria di Ciotti. Ha in mano un libro in latino. L'autore è Bruno, e il libraio conosce Bruno. Per Mocenigo, nella memoria di Bruno c'è un segreto.\n\n" +
          "Bruno è in Germania, a Francoforte. Lì arrivano le due lettere di Mocenigo, con un invito a Venezia: lezioni di memoria in cambio di buone condizioni.\n\n" +
          "Per Bruno l'Italia è un rischio. È un frate senza convento: a Napoli c'è un vecchio processo per eresia. Ma Venezia è una repubblica, e il papa è lontano. Bruno accetta l'invito.\n\n" +
          "Adesso, dopo la notte nella stanza chiusa, è di nuovo sera. Bruno è al piano terra. La porta è aperta, e davanti alla porta c'è un capitano con gli uomini dell'Inquisizione.",
        gloss: { giudice: "juez", eretici: "herejes", altre: "otras", prima: "antes", libraio: "librero", conosce: "conoce", arrivano: "llegan",
                 invito: "invitación", cambio: "a cambio (in cambio)", rischio: "riesgo", frate: "fraile", convento: "convento", processo: "proceso, juicio", eresia: "herejía",
                 papa: "papa (de Roma)", lontano: "lejos", adesso: "ahora", nuovo: "otra vez (di nuovo)", terra: "planta baja (piano terra)", davanti: "delante" },
        questions: [
          ["¿Qué ofrecen las dos cartas de Mocenigo?", ["buenas condiciones a cambio de clases", "dinero a cambio de un libro en latín", "un refugio a cambio de un secreto"], "buenas condiciones a cambio de clases"],
          ["¿Por qué volver a Italia es peligroso para Bruno?", ["tiene un viejo proceso por herejía", "el papa ya lo condenó por un libro", "le debe dinero a un convento"], "tiene un viejo proceso por herejía"],
          ["¿Qué lo tranquiliza de Venecia?", ["es una república, lejos del papa", "es una república, amiga del papa", "es una ciudad sin inquisidor"], "es una república, lejos del papa"]
        ],
        vf: [
          ["Il libro di Bruno è in latino.", "vero"],
          ["Le due lettere arrivano a Napoli.", "falso", "Bruno è in Germania, a Francoforte. Lì arrivano le due lettere"],
          ["Mocenigo ha una casa anche a Roma.", "non si dice"],
          ["Per Bruno l'Italia non è un rischio.", "falso", "Per Bruno l'Italia è un rischio"],
          ["Il libraio Ciotti è un amico di Mocenigo.", "non si dice"]
        ],
        hunt: { label: "Tocá los artículos un y una, y las palabras con el artículo l'", targets: ["un", "una", "l'inquisitore", "l'autore", "l'italia", "l'invito"], neutral: ["all'inizio", "dell'inquisizione"] },
        prev: "En Venecia, Mocenigo encierra con llave a su huésped, el filósofo Bruno, y esa noche escribe una carta.",
        guess: { q: "¿Adónde lleva el capitán a Bruno?", options: ["a un barco que sale para Roma", "a un convento de su orden, bien vigilado", "a la cárcel de la Inquisición en Venecia"], right: 2 },
        idea: { who: "Georg Simmel", title: "El poder de un secreto",
          text: "En 1908 Simmel notó que un secreto da valor a quien lo tiene: lo que se les niega a los demás parece precioso, aunque por dentro no haya gran cosa. De ahí el error típico de creer que todo lo misterioso es importante. Mocenigo no quiere solo aprender un método: quiere los secretos de la memoria, y si no aparecen, siente que lo estafaron." } },

      { id: "pu-03", week: 4, level: "A1", emoji: "🧠", title: "Il re e la memoria",
        tema: "historia", grammar: "adjetivos: concordancia",
        text: "Bruno è in una cella dell'Inquisizione, a Venezia. Tre giorni dopo è davanti ai giudici. Nella lettera di Mocenigo ci sono accuse gravi, e una parola pericolosa: magia.\n\n" +
          "Bruno racconta ai giudici una storia vera. Dieci anni prima è a Parigi: è un maestro straniero, ma le sue lezioni sono famose. Il re Enrico III è curioso, e un giorno Bruno è davanti al re. Quella memoria straordinaria è naturale o è magica?\n\n" +
          "Bruno mostra al re l'arte della memoria. È un'arte antica: nella mente ci sono dei luoghi ordinati e delle immagini strane, belle o brutte. Ogni immagine è una parola o un'idea. Non è magia, è scienza. Il re è contento, e Bruno ha un buon lavoro a Parigi.\n\n" +
          "È una bella storia. Ma nella lettera c'è anche un'altra accusa, breve e strana: per Bruno i mondi sono infiniti.",
        gloss: { "antica": "antigua", "magia": "magia", "magica": "mágica", cella: "celda", davanti: "delante", giudici: "jueces", accuse: "acusaciones", gravi: "graves", pericolosa: "peligrosa", racconta: "cuenta",
                 prima: "antes", straniero: "extranjero", mostra: "muestra", mente: "mente", luoghi: "lugares", ordinati: "ordenados", brutte: "feas",
                 ogni: "cada", scienza: "ciencia", altra: "otra", accusa: "acusación", infiniti: "infinitos" },
        questions: [
          ["¿Qué palabra peligrosa hay en la carta?", ["magia", "memoria", "ciencia"], "magia"],
          ["¿Qué quiere saber el rey de Francia?", ["si su memoria es natural", "si sus mundos son infinitos", "si su ciencia es antigua"], "si su memoria es natural"],
          ["¿Cómo funciona el arte de la memoria?", ["con lugares e imágenes en la mente", "con palabras mágicas en la mente", "con dibujos antiguos en un libro"], "con lugares e imágenes en la mente"]
        ],
        vf: [
          ["Il re è contento di Bruno.", "vero"],
          ["Per Bruno l'arte della memoria è una magia nuova.", "falso", "Non è magia, è scienza."],
          ["Il re Enrico ha un fratello a Venezia.", "non si dice"],
          ["A Parigi Bruno ha molti libri.", "non si dice"],
          ["Il re Enrico III è un uomo religioso.", "non si dice"]
        ],
        hunt: { label: "Tocá los adjetivos en femenino singular que terminan en -a", targets: ["pericolosa", "vera", "straordinaria", "magica", "antica", "bella", "strana"], neutral: ["quella", "un'altra"] },
        prev: "Mocenigo denuncia a Bruno, y un capitán de la Inquisición llega a buscarlo.",
        guess: { q: "¿Qué quiere decir Bruno con «mundos infinitos»?", options: ["que cada estrella es un sol con otras tierras", "que el alma vive muchas vidas en otros lugares", "que en la mente de cada uno cabe un mundo"], right: 0 },
        idea: { who: "Frances Yates", title: "Palacios en la cabeza",
          text: "En El arte de la memoria (1966), la historiadora Frances Yates siguió una técnica que ya describían Cicerón y otros romanos: imaginar un edificio, poner en cada lugar una imagen llamativa y después recorrerlo con la mente. Cuando los libros eran pocos y caros, recordar era un arte serio. Bruno la llevó más lejos: quería ordenar con imágenes todo el saber, y eso a algunos les parecía magia." } },

      { id: "pu-04", week: 4, level: "A1", emoji: "🕯️", title: "Una cena a Londra",
        tema: "filosofía", grammar: "adjetivos, questo y quello",
        text: "Londra, febbraio 1584, otto anni prima del carcere. È sera. In una casa elegante c'è una cena con persone importanti: cavalieri, un medico, due professori di Oxford. C'è anche un ospite italiano: Giordano Bruno.\n\n" +
          "Il tema della cena è il cielo. Per i due professori la Terra è ferma al centro, e l'universo è una grande palla chiusa. Per Copernico il centro è il Sole, ma anche quell'universo è chiuso.\n\n" +
          "Per Bruno l'universo è infinito, e non ha un centro. Le stelle della notte sono soli lontani, e intorno a quei soli ci sono altre terre come questa. Forse sono terre abitate.\n\n" +
          "I professori sono intolleranti, Bruno è offeso. La serata è un disastro. Ma da quella brutta cena nasce un libro nuovo e coraggioso, La cena de le ceneri. Di quella serata abbiamo solo il libro di Bruno.\n\n" +
          "Adesso, a Venezia, i giudici hanno la lista completa dei suoi libri. La domanda è semplice: questi libri sono contro la fede?",
        gloss: { febbraio: "febrero", prima: "antes", carcere: "cárcel", cavalieri: "caballeros", soli: "soles", ferma: "quieta", palla: "pelota, bola",
                 chiusa: "cerrada", chiuso: "cerrado", intorno: "alrededor", forse: "quizás", abitate: "habitadas", offeso: "ofendido", serata: "velada",
                 nasce: "nace", coraggioso: "valiente", ceneri: "cenizas (el Miércoles de Ceniza)", giudici: "jueces", domanda: "pregunta", fede: "fe" },
        questions: [
          ["¿Cómo es el universo para los dos profesores?", ["cerrado, con la Tierra en el centro", "cerrado, con el Sol en el centro", "infinito, con la Tierra en el centro"], "cerrado, con la Tierra en el centro"],
          ["¿Qué agrega Bruno a la idea de Copérnico?", ["que el universo no tiene centro", "que el universo está cerrado", "que el universo gira solo"], "que el universo no tiene centro"],
          ["¿Qué sale de esa mala noche?", ["un libro de Bruno", "un proceso en Oxford", "un viaje a Venecia"], "un libro de Bruno"]
        ],
        vf: [
          ["Per Bruno le stelle sono soli lontani.", "vero"],
          ["La serata è bella e tranquilla.", "falso", "La serata è un disastro"],
          ["Il medico è un vecchio amico di Copernico.", "non si dice"],
          ["Per Bruno altre terre sono forse abitate.", "vero"],
          ["Per Copernico il centro è la Terra.", "falso", "Per Copernico il centro è il Sole"]
        ],
        hunt: { label: "Tocá las formas de questo y quello", targets: ["quell'universo", "quei", "questa", "quella", "questi"] },
        prev: "Ante los jueces, Bruno explica que su memoria no es magia; pero la carta también habla de mundos infinitos.",
        guess: { q: "¿Cómo defiende Bruno sus libros ante los jueces?", options: ["dice que los imprenteros cambiaron sus ideas", "dice que ahí habla como filósofo, no como creyente", "dice que son errores de cuando era joven"], right: 1 },
        idea: { who: "Alexandre Koyré", title: "Romper la esfera",
          text: "En Del mundo cerrado al universo infinito (1957), Koyré mostró que la gran revolución no fue solo mover la Tierra. Copérnico cambió el centro, pero dejó el cosmos cerrado por una esfera de estrellas. Bruno sacó la pared: sin borde no hay centro, ni arriba ni abajo, ni un lugar privilegiado. No lo midió con instrumentos: lo pensó. Por eso es más un filósofo que un astrónomo." } },

      { id: "pu-05", week: 5, level: "A1", emoji: "⚖️", title: "Davanti ai giudici",
        tema: "filosofía", grammar: "presente de los verbos regulares",
        text: "Giugno 1592. I giudici domandano, Bruno risponde, e un notaio scrive ogni parola.\n\n" +
          "Bruno ripete spesso un'idea: nei libri parla come filosofo e usa la ragione. La fede è un'altra cosa. E i mondi infiniti? Bruno non nasconde la sua idea. Dio è infinito, spiega, e un Dio infinito non crea un mondo solo. Poi i giudici parlano della Trinità, e Bruno ammette dei dubbi.\n\n" +
          "Ma l'accusa è debole. C'è un testimone solo, Mocenigo, ed è un nemico. I librai parlano con i giudici e non confermano le accuse: con loro Bruno parla sempre come un buon cristiano.\n\n" +
          "Passano le settimane. Il 30 luglio i giudici chiamano Bruno ancora una volta. Per loro, dopo tanti anni nei paesi degli eretici, ci sono sicuramente altri errori. Insistono, ma Bruno risponde di no.\n\n" +
          "I giudici aspettano. Allora Bruno prende una decisione.",
        gloss: { "ragione": "razón", "filosofo": "filósofo", "infinito": "infinito", giudici: "jueces", domandano: "preguntan", notaio: "escribano", spesso: "a menudo", fede: "fe", nasconde: "esconde", infiniti: "infinitos",
                 spiega: "explica", ammette: "reconoce", dubbi: "dudas", accusa: "acusación", accuse: "acusaciones", debole: "débil", testimone: "testigo",
                 nemico: "enemigo", librai: "libreros", settimane: "semanas", luglio: "julio", volta: "vez", eretici: "herejes" },
        questions: [
          ["¿Cómo explica Bruno los mundos infinitos?", ["un Dios infinito no crea uno solo", "los leyó en los libros de los herejes", "la Trinidad los explica a todos"], "un Dios infinito no crea uno solo"],
          ["¿Por qué la acusación es débil?", ["hay un solo testigo, y es enemigo", "hay dos testigos, pero son amigos", "los libreros defienden a Mocenigo"], "hay un solo testigo, y es enemigo"],
          ["¿Qué sospechan los jueces el 30 de julio?", ["que Bruno calla otros errores", "que Mocenigo miente por odio", "que los libreros callan algo"], "que Bruno calla otros errores"]
        ],
        vf: [
          ["I librai non confermano le accuse di Mocenigo.", "vero"],
          ["Bruno nasconde ai giudici l'idea dei mondi infiniti.", "falso", "Bruno non nasconde la sua idea"],
          ["Il notaio legge i libri di Bruno a casa.", "non si dice"],
          ["Per i giudici ci sono altri errori di Bruno.", "vero"],
          ["Mocenigo parla con i librai.", "non si dice"]
        ],
        hunt: { label: "Tocá los verbos regulares en presente (-are, -ere, -ire)", targets: ["domandano", "risponde", "scrive", "ripete", "parla", "usa", "nasconde", "spiega", "crea", "ammette", "parlano", "confermano", "passano", "chiamano", "insistono", "aspettano", "prende"] },
        prev: "En Londres, una cena que termina mal le da a Bruno un libro sobre el universo infinito; ahora los jueces tienen la lista de sus libros.",
        guess: { q: "¿Qué hace Bruno delante de los jueces?", options: ["defiende sus libros hasta el final", "se queda callado y no contesta más", "se pone de rodillas y pide perdón"], right: 2 },
        idea: { who: "Averroes", title: "¿Dos verdades?",
          text: "En el siglo XII, el cordobés Averroes sostuvo que la verdad no puede contradecir a la verdad: si la razón demuestra algo y el texto sagrado parece decir otra cosa, hay que interpretar el texto. Un siglo después, en París, a sus seguidores cristianos los acusaron de creer en dos verdades. Cuando Bruno separa lo que piensa como filósofo de lo que se cree por fe, camina por ese borde, y los jueces lo saben." } },

      { id: "pu-06", week: 5, level: "A1", emoji: "🌟", title: "Una stella alla finestra",
        tema: "sociología", grammar: "presente de los verbos regulares",
        text: "Bruno cade in ginocchio e chiede perdono per tutti i suoi errori. I giudici ripetono l'ordine di tornare in piedi, ma all'inizio lui resta a terra. Promette una vita nuova.\n\n" +
          "Il processo sembra quasi finito. Invece passano i mesi, e Bruno resta in carcere. Divide la cella con altri prigionieri. Ci sono Francesco, che è un falegname di Napoli, un maestro di Udine, e Celestino, che è un frate di Verona. Bruno parla di tutto: dei santi, dell'inferno, delle stelle.\n\n" +
          "Una sera Bruno chiama Francesco alla finestra e mostra al falegname una stella. Quella stella, spiega, è un mondo. Tutte le stelle sono mondi. Nella piccola cella altri prigionieri ascoltano.\n\n" +
          "Intanto una copia del processo arriva a Roma. Un cardinale molto potente, Santori, legge le carte e scrive a Venezia: Bruno è un caso per Roma. Adesso il Senato di Venezia discute. Bruno aspetta la risposta.",
        gloss: { cade: "cae", ginocchio: "de rodillas (in ginocchio)", giudici: "jueces", piedi: "de pie (in piedi)", resta: "se queda", terra: "en el suelo (a terra)", processo: "proceso, juicio",
                 sembra: "parece", quasi: "casi", invece: "en cambio", divide: "comparte", cella: "celda", falegname: "carpintero", frate: "fraile",
                 mostra: "muestra", spiega: "explica", ascoltano: "escuchan", intanto: "mientras tanto", carte: "papeles", aspetta: "espera" },
        questions: [
          ["¿Qué hacen los jueces cuando Bruno se arrodilla?", ["le ordenan que se levante", "le ordenan que se quede así", "le perdonan los errores"], "le ordenan que se levante"],
          ["¿Qué le explica Bruno al carpintero?", ["que esa estrella es un mundo", "que esa estrella es un santo", "que esa estrella es el infierno"], "que esa estrella es un mundo"],
          ["¿Quién reclama a Bruno desde Roma?", ["el cardenal Santori", "el fraile Celestino", "el maestro de Udine"], "el cardenal Santori"]
        ],
        vf: [
          ["Francesco è un falegname di Napoli.", "vero"],
          ["Dopo il perdono Bruno torna in Germania.", "falso", "Invece passano i mesi, e Bruno resta in carcere"],
          ["Celestino conosce il cardinale Santori.", "non si dice"],
          ["Nella cella Bruno è solo.", "falso", "Divide la cella con altri prigionieri"],
          ["Per Santori il caso di Bruno è chiuso.", "falso", "Bruno è un caso per Roma"]
        ],
        hunt: { label: "Tocá los verbos regulares en presente (-are, -ere, -ire)", targets: ["cade", "chiede", "ripetono", "resta", "promette", "sembra", "passano", "divide", "parla", "chiama", "mostra", "spiega", "ascoltano", "arriva", "legge", "scrive", "discute", "aspetta"] },
        prev: "Bruno responde a todo ante los jueces de Venecia; el 30 de julio tiene que tomar una decisión.",
        guess: { q: "¿Qué contesta Venecia a Roma?", options: ["primero dice que no y después lo entrega", "lo entrega enseguida y sin discutir", "se niega y después lo deja libre"], right: 0 },
        idea: { who: "Erving Goffman", title: "Vivir sin puertas",
          text: "En Internados (1961), Goffman llamó «instituciones totales» a las cárceles, los cuarteles o los manicomios: lugares donde uno duerme, come y habla siempre con la misma gente y bajo la misma autoridad. Afuera elegimos qué mostrarle a cada quien; adentro ya no hay un lugar aparte donde bajar la guardia. En una celda compartida, hasta una charla sobre una estrella tiene público." } },

      { id: "pu-07", week: 6, level: "A1", emoji: "⛵", title: "Il Senato decide",
        tema: "política", grammar: "presente de los verbos irregulares y modales",
        text: "In ottobre Venezia dice di no: la Repubblica vuole decidere da sola. Ma il papa insiste, e Bruno non è veneziano: viene da Nola, vicino a Napoli. Nel gennaio del 1593 il Senato dice di sì.\n\n" +
          "Il 19 febbraio Bruno sale su una nave e va ad Ancona. Pochi giorni dopo è a Roma. La sua nuova cella è vicino a San Pietro.\n\n" +
          "La situazione è difficile, ma non è disperata. I giudici di Roma hanno le stesse carte e lo stesso accusatore, Mocenigo. Sanno che un testimone solo non può bastare. Bruno può ancora sperare.\n\n" +
          "Dopo qualche mese arriva una nuova denuncia. Non viene da Mocenigo. Ha tredici accuse, e una dice che per Bruno tutte le stelle sono mondi. L'autore sa molte cose: sa anche che cosa dice Bruno agli altri prigionieri, in carcere.\n\n" +
          "È un uomo della vecchia cella di Venezia.",
        gloss: { ottobre: "octubre", gennaio: "enero", febbraio: "febrero", cella: "celda", nave: "barco", stesse: "mismas", stesso: "mismo", carte: "papeles", accusatore: "acusador", testimone: "testigo", bastare: "alcanzar, bastar",
                 sperare: "tener esperanza", denuncia: "denuncia", tredici: "trece", accuse: "acusaciones", disperata: "desesperada", carcere: "cárcel" },
        questions: [
          ["¿Qué ayuda a que Venecia ceda?", ["Bruno no es veneciano", "Bruno pide ir a Roma", "aparece otro testigo"], "Bruno no es veneciano"],
          ["¿Por qué Bruno todavía puede tener esperanza en Roma?", ["un solo testigo no alcanza", "Mocenigo retira la denuncia", "las cartas quedaron en Venecia"], "un solo testigo no alcanza"],
          ["¿Qué tiene de raro la nueva denuncia?", ["cuenta lo que Bruno dice preso", "la firma otra vez Mocenigo", "trae las cartas de Venecia"], "cuenta lo que Bruno dice preso"]
        ],
        vf: [
          ["Bruno va ad Ancona con una nave.", "vero"],
          ["La nuova denuncia viene da Mocenigo.", "falso", "Non viene da Mocenigo"],
          ["Sulla nave Bruno sta male.", "non si dice"],
          ["Alla fine Venezia dà Bruno a Roma.", "vero"],
          ["La nuova denuncia parla anche delle stelle.", "vero"]
        ],
        hunt: { label: "Tocá los verbos irregulares y los modales conjugados en presente (è, va, vuole…)", targets: ["dice", "vuole", "è", "viene", "sale", "va", "hanno", "sanno", "può", "ha", "sa", "sono"] },
        prev: "Bruno pide perdón de rodillas, pero sigue preso; en la celda le muestra una estrella a un carpintero, y Roma lo reclama.",
        guess: { q: "¿Quién escribe la nueva denuncia?", options: ["Francesco, el carpintero de Nápoles", "Celestino, el fraile de Verona", "el maestro de Udine"], right: 1 },
        idea: { who: "Jean Bodin", title: "¿Quién manda acá?",
          text: "En 1576, en Los seis libros de la República, Bodin definió la soberanía: el poder supremo dentro de un territorio, que no recibe órdenes de otro. Tener la última palabra en un juicio es una de sus marcas. Por eso entregar un preso nunca es un trámite: Venecia, orgullosa de su independencia, tiene que elegir entre defenderla por un extranjero o quedar bien con el papa. Bruno viaja en ese cálculo." } },

      { id: "pu-08", week: 6, level: "A1", emoji: "📜", title: "Otto frasi",
        tema: "política", grammar: "presente de los verbos irregulares y modales",
        text: "La denuncia è di Celestino, il frate di Verona. Perché fa questo? I documenti non danno una risposta sicura. Ma adesso contro Bruno ci sono due accusatori.\n\n" +
          "Passano gli anni. A Roma i teologi leggono i libri di Bruno e cercano gli errori. Nel 1597 i giudici dicono a Bruno che deve lasciare l'idea dei molti mondi. Lui non vuole.\n\n" +
          "Nel gennaio del 1599 il gesuita Bellarmino prepara una lista: otto frasi di Bruno, otto eresie. Bruno può scegliere. Se abiura, rimane in carcere, ma vive. Se non abiura, muore.\n\n" +
          "Bruno dice di sì. Poi scrive al papa e vuole discutere. Dice ancora di sì, e scrive ancora. Così passa quasi un anno. Allora i giudici danno un limite: quaranta giorni.\n\n" +
          "Il 21 dicembre, prima di Natale, i giudici visitano il carcere e fanno la solita domanda: vuole abiurare? Bruno ha sette anni di carcere sulle spalle. Deve dire solo una parola.",
        gloss: { denuncia: "denuncia", frate: "fraile", contro: "contra", accusatori: "acusadores", errori: "errores", giudici: "jueces", gesuita: "jesuita", scegliere: "elegir", abiura: "se retracta", abiurare: "retractarse",
                 carcere: "cárcel", muore: "muere", quaranta: "cuarenta", dicembre: "diciembre", solita: "de siempre", spalle: "espaldas", quasi: "casi", eresie: "herejías", domanda: "pregunta", natale: "Navidad" },
        questions: [
          ["¿Qué orden recibe Bruno en 1597?", ["abandonar los muchos mundos", "escribir contra Copérnico", "hacer una lista de errores"], "abandonar los muchos mundos"],
          ["¿Qué pasa si Bruno se retracta?", ["sigue preso, pero vive", "queda libre, pero vigilado", "muere, pero sin tormento"], "sigue preso, pero vive"],
          ["¿Qué hace Bruno durante 1599?", ["dice que sí y vuelve a discutir", "dice que no y no escribe más", "pide cuarenta días para pensar"], "dice que sí y vuelve a discutir"]
        ],
        vf: [
          ["Adesso ci sono due accusatori.", "vero"],
          ["Nella lista di Bellarmino ci sono dodici frasi.", "falso", "otto frasi di Bruno, otto eresie"],
          ["Il papa risponde a Bruno con una lettera.", "non si dice"],
          ["Se abiura, Bruno esce dal carcere.", "falso", "Se abiura, rimane in carcere, ma vive"],
          ["Bellarmino parla con Celestino.", "non si dice"]
        ],
        hunt: { label: "Tocá los verbos irregulares y los modales conjugados en presente (è, va, vuole…)", targets: ["è", "fa", "danno", "sono", "dicono", "deve", "vuole", "può", "rimane", "dice", "fanno", "ha"], neutral: ["muore", "dire"] },
        prev: "Venecia entrega a Bruno, y a Roma llega una segunda denuncia: la escribe alguien de su vieja celda.",
        guess: { q: "¿Qué contesta Bruno el 21 de diciembre?", options: ["que acepta retractarse de las ocho", "que necesita más tiempo para pensarlo", "que no tiene nada de qué retractarse"], right: 2 },
        idea: { who: "John Locke", title: "No se cree por orden",
          text: "En la Carta sobre la tolerancia (1689), Locke razonó así: la fuerza puede hacer que alguien diga algo, pero no que lo crea. La cárcel o la hoguera no cambian una convicción; el entendimiento solo cede ante razones. Entonces, obligar a creer no salva a nadie: apenas fabrica hipócritas. Noventa años antes, a Bruno le piden justamente eso: una palabra dicha en voz alta." } },

      { id: "pu-09", week: 7, level: "A2", emoji: "⏳", title: "Giovedì 17 febbraio",
        tema: "historia", grammar: "números y fechas",
        text: "Bruno risponde di no: non ha niente da ritrattare.\n\n" +
          "L'8 febbraio 1600, in un palazzo di piazza Navona, Bruno ascolta la sentenza in ginocchio. È la condanna a morte. Nella sala c'è un giovane tedesco, Kaspar Schoppe, e in una lettera racconta la risposta di Bruno ai giudici. Il senso è questo: forse la vostra paura è grande, e la mia è piccola.\n\n" +
          "La notte tra il 16 e il 17 sette religiosi parlano con lui in carcere. Vogliono una parola, anche all'ultimo momento. Bruno non cambia idea.\n\n" +
          "Giovedì 17, di mattina, esce dal carcere. Non può parlare alla gente: ha la lingua bloccata. In Campo de' Fiori c'è il rogo. Bruno muore lì, a circa cinquantadue anni.\n\n" +
          "Perché muore? Forse la risposta è nelle carte: otto anni di processo, in un archivio di Roma. Restano lì per due secoli. Poi, nel 1810, gli uomini di Napoleone portano l'archivio a Parigi. Con l'archivio partono anche le carte di Bruno.",
        gloss: { ritrattare: "retirar, desdecirse", ascolta: "escucha", sentenza: "sentencia", ginocchio: "de rodillas (in ginocchio)", condanna: "condena", racconta: "cuenta", giudici: "jueces",
                 senso: "sentido", forse: "quizás", paura: "miedo", ultimo: "último", lingua: "lengua", bloccata: "trabada", rogo: "hoguera",
                 muore: "muere", circa: "más o menos", carte: "papeles", restano: "quedan", secoli: "siglos" },
        questions: [
          ["¿Cómo sabemos lo que Bruno contesta a la sentencia?", ["por la carta de un alemán", "por un libro de Bruno", "por las notas de los jueces"], "por la carta de un alemán"],
          ["¿Qué quieren los siete religiosos esa noche?", ["que se retracte a último momento", "que les cuente su último secreto", "que se prepare para la plaza"], "que se retracte a último momento"],
          ["¿Por qué Bruno no habla en la plaza?", ["tiene la lengua trabada", "promete no decir una palabra", "no quiere hablar más"], "tiene la lengua trabada"]
        ],
        vf: [
          ["Kaspar Schoppe è un giovane tedesco.", "vero"],
          ["Bruno ascolta la sentenza il 17 febbraio.", "falso", "L'8 febbraio 1600, in un palazzo di piazza Navona, Bruno ascolta la sentenza"],
          ["Mocenigo è in Campo de' Fiori.", "non si dice"],
          ["Bruno e Schoppe sono amici.", "non si dice"],
          ["In carcere Bruno scrive alla famiglia.", "non si dice"]
        ],
        hunt: { label: "Tocá los números en palabras", targets: ["sette", "cinquantadue", "otto", "due"], neutral: ["un", "una"] },
        prev: "Después de siete años preso, Bruno tiene que contestar por última vez si se retracta.",
        guess: { q: "¿Qué pasa en París con los papeles del proceso?", options: ["se pierden, vendidos como papel viejo", "Napoleón los publica contra el papa", "vuelven enteros a Roma y hoy se leen"], right: 0 },
        idea: { who: "Michel Foucault", title: "El castigo como teatro",
          text: "En Vigilar y castigar (1975), Foucault explicó que la ejecución pública era una ceremonia política: el poder ofendido se mostraba entero delante de la gente. Pero era un teatro con riesgo, porque el condenado tenía la última escena y el público podía ponerse de su lado. Una lengua trabada dice mucho: quienes organizan esa mañana también saben que las palabras de un hombre pueden arruinar la función." } },

      { id: "pu-10", week: 7, level: "A2", emoji: "🧀", title: "Una domenica di giugno",
        tema: "filosofía", grammar: "números, fechas y la hora",
        text: "Parigi, 1816. Riportare a Roma migliaia di volumi costa troppo. Così molti processi diventano carta vecchia: una parte va in una fabbrica di cartone, un'altra finisce nei negozi di salumi e formaggi. Le carte di Bruno non tornano a Roma. Probabilmente finiscono così.\n\n" +
          "Domenica 9 giugno 1889, alle undici, c'è un sole forte in Campo de' Fiori. La piazza è piena. C'è una statua nuova: è Bruno, con l'abito da frate. Per gli studenti è l'eroe della libertà. Per il papa è un insulto.\n\n" +
          "Il 15 novembre 1940, in Vaticano, Angelo Mercati trova un riassunto del processo. Ci sono la Trinità, Cristo, i santi, la magia. C'è anche la Terra in movimento, ma è solo un punto della lista. I mondi infiniti, invece, tornano molte volte. Per quale idea muore Bruno? Gli storici discutono ancora.\n\n" +
          "Nel 1633, davanti all'Inquisizione, Galileo dice di sì e vive. Bruno dice di no e muore. La Terra gira lo stesso. Un'idea vera ha bisogno di un martire?",
        gloss: { riportare: "llevar de vuelta", migliaia: "miles", volumi: "tomos", troppo: "demasiado", diventano: "se vuelven", carta: "papel", salumi: "fiambres", cartone: "cartón", muore: "muere",
                 formaggi: "quesos", abito: "hábito", frate: "fraile", eroe: "héroe", insulto: "insulto", riassunto: "resumen", movimento: "movimiento",
                 invece: "en cambio", volte: "veces", storici: "historiadores", stesso: "igual (lo stesso)", bisogno: "necesita (ha bisogno di)", martire: "mártir" },
        questions: [
          ["¿Dónde termina una parte de los procesos?", ["en negocios de quesos", "en una biblioteca de París", "en el archivo del Vaticano"], "en negocios de quesos"],
          ["¿Qué encuentra Mercati en 1940?", ["un resumen del proceso", "una carta escrita por Bruno", "el proceso completo"], "un resumen del proceso"],
          ["Según el resumen, ¿qué lugar tiene el movimiento de la Tierra?", ["es un punto más de la lista", "es la acusación principal", "es lo único que falta"], "es un punto más de la lista"]
        ],
        vf: [
          ["La statua ha l'abito da frate.", "vero"],
          ["Per il papa la statua è un regalo.", "falso", "Per il papa è un insulto"],
          ["Mercati va spesso in Campo de' Fiori.", "non si dice"],
          ["Per gli studenti Bruno è un eroe.", "vero"],
          ["Nel 1816 le carte di Bruno tornano a Roma.", "falso", "Le carte di Bruno non tornano a Roma"]
        ],
        hunt: { label: "Tocá el día de la semana, los meses y la hora", targets: ["domenica", "giugno", "undici", "novembre"] },
        prev: "Bruno no se retracta y muere en Campo de' Fiori; dos siglos después, los papeles de su proceso salen para París.",
        idea: { who: "Karl Jaspers", title: "Dos clases de verdad",
          text: "En La fe filosófica (1948), Jaspers comparó a Bruno con Galileo. Hay verdades que se demuestran: siguen en pie aunque uno las niegue, y por eso Galileo pudo ceder sin que la Tierra se detuviera. Y hay verdades que solo existen si alguien las sostiene con su vida: retractarse las rompe. Para Jaspers los dos fueron fieles a la verdad que defendían. ¿Cuáles de las tuyas son de una clase y cuáles de la otra?" } }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
