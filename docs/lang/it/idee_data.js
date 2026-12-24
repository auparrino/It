/*
 * Idee: historia, filosofía y política en textos cortos, la serie «idee»
 * de las lecturas (docs/js/letture.js los suma a los demás episodios; el
 * nombre y la descripción de la serie están en letture_data.js → SERIES).
 *
 * window.IDEE_DATA = [texto, …].  Cada texto, como un episodio de
 * letture_data.js:
 *   id ("i-NN" el primero de la semana NN; "i-NNb", "i-NNc" los siguientes),
 *   series: "idee", week (la semana en que se abre: nunca antes), level (el
 *   de esa semana del curso), emoji, title,
 *   tema ("historia" | "filosofía" | "política"),
 *   grammar (qué gramática usa, en castellano),
 *   text (párrafos separados por \n\n),
 *   gloss {forma exacta del texto, en minúsculas: significado en castellano},
 *   questions: 3 × [pregunta en castellano, [3 o 4 opciones], respuesta],
 *   vf: 3 × [afirmación en italiano, "vero" | "falso" | "non si dice"],
 *   hunt: { label: consigna, targets: [formas exactas, en minúsculas] }
 *
 * Largo: semanas 1-13, 80-160 palabras; 14-26, 120-240; 27-39, 180-350;
 * 40-52, 250-500.  Control: python3 tools/lib/check_idee.py it
 *
 * Semanas 1-13: un texto por semana.
 */
(function (root) {
  "use strict";

  root.IDEE_DATA = [
    { id: "i-01", series: "idee", week: 1, level: "A1", emoji: "🌋", title: "L'ultimo giorno di Pompei",
      tema: "historia", grammar: "essere y avere en presente",
      text: "È l'anno 79 dopo Cristo. Pompei è una città romana vicino a Napoli. Ha strade, case, botteghe, terme e un teatro. Sopra la città c'è il Vesuvio: per gli abitanti è solo una montagna verde.\n\n" +
        "Ma il Vesuvio è un vulcano. Un giorno c'è un'eruzione, e in poche ore Pompei è sotto la cenere. Per molti secoli la città non ha nome: è un segreto sotto la terra.\n\n" +
        "Abbiamo un testimone: Plinio il Giovane. Ha diciassette anni ed è a Miseno, dall'altra parte del golfo. Più tardi scrive due lettere a Tacito, lo storico. Lo zio, Plinio il Vecchio, è il capo della flotta: va verso il vulcano e non torna.\n\n" +
        "Oggi Pompei è di nuovo aperta. Le case hanno ancora i colori, sui muri c'è qualche scritta e nel forno c'è il pane del 79.",
      gloss: { botteghe: "tiendas, talleres", terme: "baños públicos", sopra: "arriba de", abitanti: "habitantes", montagna: "montaña",
               ore: "horas", sotto: "debajo de", cenere: "ceniza", secoli: "siglos", terra: "tierra", testimone: "testigo",
               diciassette: "diecisiete", golfo: "golfo", tardi: "tarde", lettere: "cartas", storico: "historiador",
               zio: "tío", capo: "jefe", flotta: "flota", verso: "hacia", torna: "vuelve", muri: "paredes", scritta: "inscripción", qualche: "alguna",
               forno: "horno", pane: "pan", aperta: "abierta", giovane: "joven", vecchio: "viejo" },
      questions: [
        ["¿Qué es el Vesuvio para la gente de Pompeya?", ["una montaña verde", "un volcán peligroso", "un templo romano"], "una montaña verde"],
        ["¿Quién cuenta la erupción?", ["Plinio el Joven", "Tácito", "un soldado de la flota"], "Plinio el Joven"],
        ["¿Qué se ve hoy en Pompeya?", ["colores, inscripciones y pan en el horno", "solo ceniza", "una ciudad moderna"], "colores, inscripciones y pan en el horno"]
      ],
      vf: [
        ["Plinio il Vecchio è il capo della flotta.", "vero"],
        ["Plinio il Vecchio torna a casa.", "falso", "va verso il vulcano e non torna"],
        ["Plinio il Giovane ha un fratello.", "non si dice"]
      ],
      hunt: { label: "Tocá las formas de essere y avere", targets: ["è", "ha", "hanno", "abbiamo"] } },

    { id: "i-02", series: "idee", week: 2, level: "A1", emoji: "💰", title: "I banchieri di Firenze",
      tema: "historia", grammar: "sustantivos: género y plural",
      text: "Firenze, anno 1450. Nelle strade ci sono mercanti, artigiani, pittori e banchieri. La città è ricca: la lana e la seta vanno in tutta Europa.\n\n" +
        "I Medici sono banchieri. Hanno banche a Roma, a Venezia, a Londra e a Bruges. Prestano soldi ai mercanti, ai re e anche ai papi. Ma Firenze è una repubblica: i Medici non sono re né principi.\n\n" +
        "Cosimo de' Medici è un uomo prudente. Non ha una corona, ma ha amici in tutti i consigli della città. Gli uomini di Cosimo decidono molte cose, e tutti a Firenze sanno chi comanda.\n\n" +
        "Con i soldi arrivano gli artisti: architetti, scultori, pittori. Le chiese e i palazzi di Firenze diventano opere d'arte. Ancora oggi milioni di turisti visitano le città d'arte della Toscana.",
      gloss: { mercanti: "comerciantes", artigiani: "artesanos", pittori: "pintores", banchieri: "banqueros", lana: "lana", seta: "seda",
               prestano: "prestan", soldi: "dinero", papi: "papas", "né": "ni", corona: "corona", consigli: "consejos (de gobierno)",
               decidono: "deciden", arrivano: "llegan", scultori: "escultores", chiese: "iglesias",
               palazzi: "palacios", diventano: "se vuelven", opere: "obras", sanno: "saben", comanda: "manda", ricca: "rica", uomini: "hombres", banche: "bancos" },
      questions: [
        ["¿De qué viven los Médici?", ["de la banca", "de la guerra", "de la Iglesia"], "de la banca"],
        ["¿Cosimo es rey de Florencia?", ["no, Florencia es una república", "sí, desde 1400", "no, es papa"], "no, Florencia es una república"],
        ["¿Qué pasa con el dinero de los Médici?", ["llegan artistas y la ciudad se llena de arte", "se pierde en Londres", "lo reparten entre los pobres"], "llegan artistas y la ciudad se llena de arte"]
      ],
      vf: [
        ["I Medici hanno una banca a Londra.", "vero"],
        ["Cosimo de' Medici ha una corona.", "falso", "Non ha una corona, ma ha amici in tutti i consigli della città"],
        ["Cosimo ha cinque figli.", "non si dice"]
      ],
      hunt: { label: "Tocá los sustantivos en plural en -i y en -e", targets: ["mercanti", "pittori", "banchieri", "banche", "papi", "uomini", "chiese", "palazzi"], neutral: ["medici", "tutti", "molte", "strade", "artigiani", "soldi", "principi", "amici", "consigli", "cose", "artisti", "architetti", "scultori", "opere", "milioni", "turisti"] } },

    { id: "i-03", series: "idee", week: 3, level: "A1", emoji: "📜", title: "Dante, l'uomo senza casa",
      tema: "historia", grammar: "artículos y preposiciones articuladas",
      text: "Dante Alighieri è un poeta, ma è anche un uomo politico. Nel 1300 è uno dei priori, i capi della città di Firenze. In città ci sono due partiti, i Bianchi e i Neri, e Dante è con i Bianchi.\n\n" +
        "Alla fine del 1301 vincono i Neri. Dante è a Roma, dal papa, e non torna più. Nel 1302 arriva la condanna: l'esilio e, se torna, il rogo.\n\n" +
        "Per quasi vent'anni Dante va da una città all'altra: Verona, la Lunigiana, Ravenna. È lo straniero, l'ospite, l'uomo senza casa. Ma nell'esilio scrive la Commedia: un viaggio nell'Inferno, nel Purgatorio e nel Paradiso. Nell'Inferno ci sono anche gli amici e i nemici di Firenze.\n\n" +
        "Dante muore a Ravenna nel 1321. Le ossa del poeta sono ancora lì. Da secoli Firenze chiede le ossa del suo poeta, ma Ravenna dice di no.",
      gloss: { priori: "priores (magistrados)", capi: "jefes", partiti: "partidos", vincono: "ganan", torna: "vuelve", arriva: "llega",
               condanna: "condena", esilio: "exilio", rogo: "hoguera", quasi: "casi", straniero: "extranjero", ospite: "huésped",
               viaggio: "viaje", nemici: "enemigos", muore: "muere", ossa: "huesos", secoli: "siglos", chiede: "pide", scrive: "escribe",
               va: "va", dice: "dice" },
      questions: [
        ["¿Por qué Dante no vuelve a Florencia?", ["porque ganan sus enemigos y lo condenan", "porque prefiere Roma", "porque el papa lo nombra obispo"], "porque ganan sus enemigos y lo condenan"],
        ["¿Qué escribe Dante en el exilio?", ["la Comedia", "una historia de Roma", "las leyes de Verona"], "la Comedia"],
        ["¿Dónde está Dante cuando ganan sus enemigos?", ["en Roma, con el papa", "en Florencia, en su casa", "en Ravena, con un amigo"], "en Roma, con el papa"]
      ],
      vf: [
        ["Dante è con i Neri.", "falso", "Dante è con i Bianchi"],
        ["Nell'Inferno di Dante ci sono persone di Firenze.", "vero"],
        ["Dante ha tre figli.", "non si dice"]
      ],
      hunt: { label: "Tocá los artículos lo, l' y gli, y las preposiciones articuladas", targets: ["lo", "l'esilio", "gli", "nell'inferno", "nel", "della", "dal", "del", "l'ospite", "l'uomo", "nell'esilio", "dei", "alla", "all'altra"] } },

    { id: "i-04", series: "idee", week: 4, level: "A1", emoji: "🦊", title: "Il leone e la volpe",
      tema: "filosofía", grammar: "adjetivos: concordancia, bello y buono",
      text: "Niccolò Machiavelli è un funzionario della Repubblica di Firenze: un uomo intelligente, curioso e ironico. Nel 1512 tornano i Medici, la repubblica cade e Machiavelli perde il lavoro. Va in una piccola casa di campagna, vicino a San Casciano.\n\n" +
        "Il giorno è lungo e noioso: Machiavelli va nel bosco e gioca a carte all'osteria. Ma la sera, in una lettera famosa a un amico, racconta un piccolo rito: entra nello studio, mette vestiti belli ed eleganti e legge i grandi autori antichi.\n\n" +
        "Così nasce Il Principe, un libro breve e scandaloso. Per Machiavelli un buon principe non è sempre buono: è forte come il leone e furbo come la volpe. La politica vera non è la politica ideale.\n\n" +
        "Il libro è pubblicato nel 1532, dopo la morte dell'autore.",
      gloss: { funzionario: "funcionario", tornano: "vuelven", cade: "cae", perde: "pierde", lavoro: "trabajo", campagna: "campo",
               lungo: "largo", noioso: "aburrido", bosco: "bosque", gioca: "juega", carte: "cartas", osteria: "taberna",
               sera: "noche, tarde", lettera: "carta", racconta: "cuenta", rito: "rito", entra: "entra", studio: "estudio, escritorio",
               mette: "se pone", vestiti: "ropa", legge: "lee", antichi: "antiguos", nasce: "nace", breve: "breve", leone: "león",
               furbo: "astuto", volpe: "zorro", morte: "muerte", va: "va", pubblicato: "publicado" },
      questions: [
        ["¿Por qué Maquiavelo se va al campo?", ["porque vuelven los Médici y pierde el trabajo", "porque está enfermo", "porque escribe mejor en el bosque"], "porque vuelven los Médici y pierde el trabajo"],
        ["¿Qué hace Maquiavelo de noche?", ["se pone ropa elegante y lee a los antiguos", "juega a las cartas", "va a Florencia"], "se pone ropa elegante y lee a los antiguos"],
        ["Según El Príncipe, ¿cómo es un buen príncipe?", ["fuerte como el león y astuto como el zorro", "siempre bueno", "pobre y honesto"], "fuerte como el león y astuto como el zorro"]
      ],
      vf: [
        ["Machiavelli gioca a carte all'osteria.", "vero"],
        ["Machiavelli è vivo quando il libro è pubblicato.", "falso", "Il libro è pubblicato nel 1532, dopo la morte dell'autore"],
        ["Machiavelli ha molti figli.", "non si dice"]
      ],
      hunt: { label: "Tocá los adjetivos que concuerdan con su sustantivo", targets: ["intelligente", "piccola", "noioso", "belli", "eleganti", "grandi", "antichi", "breve", "scandaloso", "buon", "furbo", "vera", "ideale", "curioso", "ironico", "lungo", "famosa", "piccolo", "buono", "forte"] } },

    { id: "i-05", series: "idee", week: 5, level: "A1", emoji: "⚖️", title: "Un libro contro la tortura",
      tema: "filosofía", grammar: "presente de los verbos regulares",
      text: "Milano, 1764. Cesare Beccaria ha ventisei anni. Con alcuni amici, i fratelli Pietro e Alessandro Verri, discute di leggi e di giustizia. Poi scrive un libro piccolo e coraggioso: Dei delitti e delle pene.\n\n" +
        "Nel libro Beccaria domanda: perché usiamo la tortura? Un uomo forte resiste al dolore e non parla, anche se è colpevole. Un uomo debole parla, anche se è innocente. Quindi la tortura non trova la verità: premia i forti e punisce i deboli.\n\n" +
        "E la pena di morte? Per Beccaria non è utile e non è giusta. Conta una pena certa, non una pena crudele.\n\n" +
        "Il libro viaggia per l'Europa: in Francia Voltaire scrive un commento al libro. Nel 1786 il Granducato di Toscana abolisce la pena di morte: è il primo Stato moderno senza la pena capitale.",
      gloss: { alcuni: "algunos", fratelli: "hermanos", leggi: "leyes", coraggioso: "valiente", delitti: "delitos", pene: "penas",
               domanda: "pregunta", colpevole: "culpable", debole: "débil", deboli: "débiles", quindi: "por lo tanto",
               premia: "premia", punisce: "castiga", morte: "muerte", certa: "segura", conta: "cuenta, importa", crudele: "cruel", tortura: "tortura", "verità": "verdad", giusta: "justa", innocente: "inocente",
               viaggia: "viaja", commento: "comentario", granducato: "gran ducado", abolisce: "suprime", capitale: "capital", ventisei: "veintiséis" },
      questions: [
        ["¿Quién comenta el libro de Beccaria en Francia?", ["Voltaire", "Rousseau", "Montesquieu"], "Voltaire"],
        ["¿Qué importa más para Beccaria?", ["que la pena sea segura", "que la pena sea cruel", "que la pena sea pública"], "que la pena sea segura"],
        ["¿Qué hace Toscana en 1786?", ["suprime la pena de muerte", "prohíbe el libro", "encarcela a Beccaria"], "suprime la pena de muerte"]
      ],
      vf: [
        ["Beccaria scrive il libro a Milano.", "vero"],
        ["Per Beccaria la tortura trova la verità.", "falso", "la tortura non trova la verità: premia i forti e punisce i deboli"],
        ["Beccaria parla con Voltaire a Parigi.", "non si dice"]
      ],
      hunt: { label: "Tocá los verbos regulares en presente (-are, -ere, -ire)", targets: ["discute", "scrive", "domanda", "usiamo", "resiste", "parla", "trova", "premia", "punisce", "conta", "viaggia", "abolisce"] } },

    { id: "i-06", series: "idee", week: 6, level: "A1", emoji: "🔭", title: "Galileo davanti ai giudici",
      tema: "historia", grammar: "presente de los verbos irregulares y modales",
      text: "Padova, 1610. Galileo Galilei guarda il cielo con un cannocchiale. Vede le montagne della Luna e quattro piccole lune intorno a Giove. Per lui la Terra non sta ferma al centro del mondo: gira intorno al Sole, come dice Copernico.\n\n" +
        "Ma la Chiesa non vuole questa idea. Nel 1633 Galileo ha quasi settant'anni e deve andare a Roma, davanti al tribunale dell'Inquisizione. Galileo sa che non può vincere: in ginocchio, dice che Copernico ha torto.\n\n" +
        "Poi va a casa, ad Arcetri, vicino a Firenze, e lì rimane fino alla morte, nel 1642. Non può uscire, ma non sta fermo: fa esperimenti e scrive un altro libro.\n\n" +
        "E la frase «Eppur si muove»? È famosa, ma è una leggenda: nei documenti del processo non c'è. Nel 1992 papa Giovanni Paolo II riconosce gli errori della Chiesa.",
      gloss: { cannocchiale: "telescopio", intorno: "alrededor", ferma: "quieta", fermo: "quieto", gira: "gira", vuole: "quiere",
               quasi: "casi", deve: "debe", davanti: "delante", sa: "sabe", "può": "puede", vincere: "ganar", ginocchio: "de rodillas (ginocchio: rodilla)",
               torto: "no tiene razón (avere torto)", rimane: "se queda", fino: "hasta", morte: "muerte", uscire: "salir",
               eppur: "y sin embargo", muove: "mueve", processo: "proceso, juicio", riconosce: "reconoce", "settant'anni": "setenta años" },
      questions: [
        ["¿Qué ve Galileo con el telescopio?", ["montañas en la Luna y cuatro lunas de Júpiter", "un planeta nuevo", "la Tierra inmóvil"], "montañas en la Luna y cuatro lunas de Júpiter"],
        ["¿Qué dice Galileo ante el tribunal?", ["que Copérnico se equivoca", "que la Iglesia se equivoca", "nada"], "que Copérnico se equivoca"],
        ["¿Cuándo reconoce la Iglesia sus errores con Galileo?", ["en 1992", "en 1642", "en 1633"], "en 1992"]
      ],
      vf: [
        ["Dopo il processo Galileo vive ad Arcetri.", "vero"],
        ["Ad Arcetri Galileo non fa più niente.", "falso", "fa esperimenti e scrive un altro libro"],
        ["Galileo ha molti amici a Roma.", "non si dice"]
      ],
      hunt: { label: "Tocá los verbos irregulares y los modales", targets: ["sta", "dice", "vuole", "ha", "deve", "andare", "sa", "può", "va", "rimane", "fa", "è", "uscire"] } },

    { id: "i-07", series: "idee", week: 7, level: "A2", emoji: "🗳️", title: "Il re di maggio",
      tema: "política", grammar: "números y fechas",
      text: "Domenica 2 giugno e lunedì 3 giugno 1946: gli italiani votano. Le città sono ancora in rovina dopo la guerra, ma la domanda è semplice: monarchia o repubblica? Per la prima volta in un voto nazionale votano anche le donne.\n\n" +
        "Il re è Umberto II. È sul trono solo dal 9 maggio, dopo l'abdicazione del padre, Vittorio Emanuele III. Molti italiani non perdonano alla monarchia i vent'anni di fascismo.\n\n" +
        "Il risultato: dodici milioni e settecentomila voti per la repubblica, dieci milioni e settecentomila per la monarchia. Due milioni di differenza. Il Nord vota repubblica, il Sud in gran parte monarchia.\n\n" +
        "Il 13 giugno Umberto parte per il Portogallo. Il suo regno dura circa un mese: per questo è «il re di maggio». Ogni anno, il 2 giugno, è la Festa della Repubblica.",
      gloss: { votano: "votan", vota: "vota", rovina: "ruinas", guerra: "guerra", domanda: "pregunta", volta: "vez", donne: "mujeres", trono: "trono",
               abdicazione: "abdicación", padre: "padre", perdonano: "perdonan", milioni: "millones", settecentomila: "setecientos mil",
               voti: "votos", regno: "reino", dura: "dura", circa: "más o menos", mese: "mes", gran: "gran", parte: "parte; se va" },
      questions: [
        ["¿Cómo vota el Sur?", ["en gran parte por la monarquía", "en gran parte por la república", "mitad y mitad"], "en gran parte por la monarquía"],
        ["¿Qué tiene de especial ese voto para las mujeres?", ["votan por primera vez en una votación nacional", "no pueden votar", "votan solo en el Sur"], "votan por primera vez en una votación nacional"],
        ["¿Por qué a Umberto II lo llaman «el rey de mayo»?", ["porque reina poco más de un mes", "porque nace en mayo", "porque vuelve en mayo"], "porque reina poco más de un mes"]
      ],
      vf: [
        ["La repubblica vince con due milioni di voti in più.", "vero"],
        ["Il Sud vota in gran parte repubblica.", "falso", "il Sud in gran parte monarchia"],
        ["Umberto II ha due figli.", "non si dice"]
      ],
      hunt: { label: "Tocá las palabras de los números", targets: ["dodici", "milioni", "settecentomila", "dieci", "due", "vent'anni"] } },

    { id: "i-08", series: "idee", week: 8, level: "A2", emoji: "🔥", title: "Quanti mondi?",
      tema: "filosofía", grammar: "preguntas e interrogativos",
      text: "Quanti mondi ci sono nell'universo? Soltanto uno, dice la Chiesa del Cinquecento: la Terra al centro, e il cielo tutto intorno. Infiniti, risponde Giordano Bruno, un frate di Nola, vicino a Napoli. Per lui ogni stella è un sole, e intorno a ogni sole ci sono altri mondi, forse con altri abitanti.\n\n" +
        "Chi è questo frate? Perché fa paura? Bruno lascia il convento e viaggia per l'Europa: Ginevra, Parigi, Londra, Wittenberg, Praga. Insegna, scrive, discute con tutti, e non è mai d'accordo con nessuno.\n\n" +
        "Nel 1592 torna in Italia, a Venezia. È un errore: arriva l'Inquisizione. Il processo dura quasi otto anni. Bruno non cambia idea.\n\n" +
        "Il 17 febbraio 1600 Bruno muore sul rogo, a Roma, in Campo de' Fiori. Oggi nella piazza c'è la sua statua. Che cosa è più forte, il fuoco o un'idea?",
      gloss: { quanti: "cuántos", mondi: "mundos", intorno: "alrededor", infiniti: "infinitos", risponde: "responde", frate: "fraile",
               stella: "estrella", abitanti: "habitantes", paura: "miedo", lascia: "deja", convento: "convento", viaggia: "viaja",
               insegna: "enseña", mai: "nunca", nessuno: "nadie", torna: "vuelve", arriva: "llega", processo: "proceso, juicio",
               dura: "dura", quasi: "casi", muore: "muere", rogo: "hoguera", fuoco: "fuego", cinquecento: "siglo XVI", forse: "quizás" },
      questions: [
        ["Según Bruno, ¿cuántos mundos hay?", ["infinitos", "uno solo", "siete"], "infinitos"],
        ["¿Qué pasa cuando Bruno vuelve a Italia?", ["lo arresta la Inquisición", "lo nombran obispo", "abre una escuela en Venecia"], "lo arresta la Inquisición"],
        ["¿Qué hay hoy en Campo de' Fiori?", ["una estatua de Bruno", "un convento", "una iglesia"], "una estatua de Bruno"]
      ],
      vf: [
        ["Per Bruno ogni stella è un sole.", "vero"],
        ["Per Bruno ci sono abitanti solo sulla Terra.", "falso", "ci sono altri mondi, forse con altri abitanti"],
        ["A Londra Bruno abita con la regina.", "non si dice"]
      ],
      hunt: { label: "Tocá las palabras para preguntar", targets: ["quanti", "chi", "perché", "che", "cosa"] } },

    { id: "i-09", series: "idee", week: 9, level: "A2", emoji: "🧣", title: "I Mille",
      tema: "historia", grammar: "preposiciones: a, in, da y las articuladas",
      text: "È la notte del 5 maggio 1860. Circa mille volontari partono da Quarto, vicino a Genova, su due navi a vapore. Il capo è Giuseppe Garibaldi, un marinaio di Nizza con la camicia rossa.\n\n" +
        "L'11 maggio i Mille sbarcano a Marsala, in Sicilia. L'isola è parte del Regno delle Due Sicilie, che ha un esercito molto più grande. Ma molti siciliani vanno con Garibaldi. Da Marsala i volontari vanno a Calatafimi, e da Calatafimi a Palermo.\n\n" +
        "Ad agosto Garibaldi passa lo stretto e va in Calabria. Il 7 settembre entra a Napoli in treno, da Salerno: il re Francesco II è già a Gaeta.\n\n" +
        "Il 26 ottobre, vicino a Teano, Garibaldi incontra il re del Piemonte, Vittorio Emanuele II, e dà il Sud al re. Pochi mesi dopo, nel 1861, nasce il Regno d'Italia.",
      gloss: { volontari: "voluntarios", partono: "parten", navi: "barcos", vapore: "vapor", capo: "jefe", marinaio: "marinero",
               camicia: "camisa", rossa: "roja", sbarcano: "desembarcan", isola: "isla", regno: "reino", esercito: "ejército",
               stretto: "estrecho", treno: "tren", incontra: "se encuentra con", sud: "sur", mesi: "meses", nasce: "nace", notte: "noche", circa: "unos, cerca de" },
      questions: [
        ["¿De dónde salen los Mil?", ["de Quarto, cerca de Génova", "de Nápoles", "de Marsala"], "de Quarto, cerca de Génova"],
        ["¿Cómo entra Garibaldi en Nápoles?", ["en tren", "a caballo", "en barco"], "en tren"],
        ["¿Qué hace Garibaldi en Teano?", ["le entrega el Sur al rey del Piamonte", "se proclama rey", "vuelve a Nizza"], "le entrega el Sur al rey del Piamonte"]
      ],
      vf: [
        ["Garibaldi è di Nizza.", "vero"],
        ["Il re Francesco II aspetta Garibaldi a Napoli.", "falso", "il re Francesco II è già a Gaeta"],
        ["Molti volontari sono studenti.", "non si dice"]
      ],
      hunt: { label: "Tocá las preposiciones a, in, da y las articuladas", targets: ["da", "a", "in", "ad", "del", "delle", "al", "nel"] } },

    { id: "i-10", series: "idee", week: 10, level: "A2", emoji: "🏛️", title: "Roma senza re",
      tema: "historia", grammar: "el presente y los pronombres",
      text: "Nel 509 avanti Cristo Roma è una piccola città vicino al fiume Tevere. I romani non vogliono più un re: lo mandano via e non lo chiamano più.\n\n" +
        "Nasce così la repubblica. La parola viene dal latino «res publica»: la cosa di tutti. Ogni anno i cittadini scelgono due consoli. Perché due? Perché nessuno deve avere tutto il potere. Un console controlla l'altro, e dopo un anno torna a casa.\n\n" +
        "Poi c'è il senato: trecento uomini di famiglie ricche che discutono le leggi e danno consigli ai consoli. Il popolo li ascolta, ma non sempre è d'accordo. I poveri chiedono più diritti e alla fine li ottengono: i tribuni li difendono e possono dire «veto», cioè «io lo vieto».",
      gloss: { fiume: "río", re: "rey", nasce: "nace", scelgono: "eligen", consoli: "cónsules", nessuno: "nadie",
               potere: "poder", console: "cónsul", leggi: "leyes", consigli: "consejos", popolo: "pueblo", poveri: "pobres",
               diritti: "derechos", ottengono: "consiguen", tribuni: "tribunos", difendono: "defienden", vieto: "prohíbo",
               cittadini: "ciudadanos", ricche: "ricas", latino: "latín", senato: "senado", veto: "veto (en latín: «prohíbo»)" },
      questions: [
        ["¿Qué hacen los romanos con el rey?", ["lo echan", "lo eligen cónsul", "lo mandan al senado"], "lo echan"],
        ["¿De dónde viene la palabra «república»?", ["del latín: la cosa de todos", "del griego: la ciudad libre", "del nombre del primer rey"], "del latín: la cosa de todos"],
        ["¿Qué pueden hacer los tribunos?", ["prohibir una decisión", "elegir al rey", "escribir todas las leyes"], "prohibir una decisión"]
      ],
      vf: [
        ["I consoli restano al potere per un anno.", "vero"],
        ["Il senato è fatto di uomini poveri.", "falso", "trecento uomini di famiglie ricche"],
        ["I tribuni sono dieci.", "non si dice"]
      ],
      hunt: { label: "Tocá los pronombres de objeto directo", targets: ["lo", "li"] } },

    { id: "i-11", series: "idee", week: 11, level: "A2", emoji: "🧸", title: "La casa dei bambini",
      tema: "historia", grammar: "passato prossimo con avere y essere",
      text: "Maria Montessori è nata nel 1870 a Chiaravalle, nelle Marche. Nel 1896 ha finito gli studi di medicina a Roma: è stata una delle prime donne medico in Italia.\n\n" +
        "Ha lavorato con bambini disabili e ha capito una cosa importante: i bambini imparano con le mani, non solo con le orecchie. Allora ha studiato pedagogia e ha cercato un metodo nuovo.\n\n" +
        "Il 6 gennaio 1907 ha aperto la prima Casa dei Bambini a San Lorenzo, un quartiere povero di Roma. I bambini hanno trovato tavoli e sedie piccole, oggetti da toccare, lavori veri. Le maestre non hanno dato ordini: hanno osservato.\n\n" +
        "Il metodo è andato in tutto il mondo. Negli anni Trenta il fascismo ha chiuso le scuole Montessori, e lei è partita. È morta in Olanda nel 1952.",
      gloss: { nata: "nacida (è nata: nació)", finito: "terminado", studi: "estudios", donne: "mujeres", capito: "entendido",
               imparano: "aprenden", mani: "manos", orecchie: "orejas", cercato: "buscado", aperto: "abierto", quartiere: "barrio",
               povero: "pobre", trovato: "encontrado", sedie: "sillas", toccare: "tocar", lavori: "trabajos", maestre: "maestras",
               dato: "dado", ordini: "órdenes", chiuso: "cerrado", partita: "ido (è partita: se fue)", morta: "muerta (è morta: murió)",
               olanda: "Holanda", disabili: "con discapacidad", tavoli: "mesas" },
      questions: [
        ["¿Qué estudia primero Maria Montessori?", ["medicina", "derecho", "música"], "medicina"],
        ["¿Qué descubre con los chicos?", ["que aprenden con las manos", "que aprenden solo escuchando", "que no quieren aprender"], "que aprenden con las manos"],
        ["¿Cuándo abre la primera Casa dei Bambini?", ["en 1907", "en 1896", "en 1952"], "en 1907"]
      ],
      vf: [
        ["La prima Casa dei Bambini è a Roma.", "vero"],
        ["Il fascismo ha aperto molte scuole Montessori.", "falso", "il fascismo ha chiuso le scuole Montessori"],
        ["A San Lorenzo ci sono cinquanta bambini.", "non si dice"]
      ],
      hunt: { label: "Tocá los participios del passato prossimo", targets: ["nata", "finito", "stata", "lavorato", "capito", "studiato", "cercato", "aperto", "trovato", "dato", "osservato", "andato", "chiuso", "partita", "morta"] } },

    { id: "i-12", series: "idee", week: 12, level: "A2", emoji: "📓", title: "Istruitevi!",
      tema: "política", grammar: "reflexivos e imperativo",
      text: "Torino, 1919. Antonio Gramsci, un giovane sardo, scrive su un nuovo giornale, L'Ordine Nuovo. Il giornale si rivolge agli operai delle fabbriche, e sotto il titolo ha tre imperativi: «Istruitevi. Agitatevi. Organizzatevi.»\n\n" +
        "Per Gramsci un operaio non deve solo lavorare: deve anche studiare, leggere, capire. Il potere, dice, non si tiene solo con la forza, ma anche con le idee, la scuola, i giornali. Lui chiama questo «egemonia».\n\n" +
        "Nel 1926 il regime fascista lo arresta e nel 1928 un tribunale lo condanna a vent'anni di carcere. In prigione Gramsci si ammala, ma non si ferma: scrive migliaia di pagine, i Quaderni del carcere, e molte lettere ai figli e alla famiglia.\n\n" +
        "Muore a Roma nel 1937. Oggi i suoi quaderni si leggono in tutto il mondo.",
      gloss: { giornale: "diario", giornali: "diarios", rivolge: "se dirige (si rivolge)", operai: "obreros", operaio: "obrero", fabbriche: "fábricas",
               sotto: "debajo de", istruitevi: "instrúyanse", agitatevi: "agítense", organizzatevi: "organícense", potere: "poder",
               tiene: "se mantiene (si tiene)", forza: "fuerza", egemonia: "hegemonía", arresta: "arresta", condanna: "condena",
               carcere: "cárcel", ammala: "se enferma (si ammala)", ferma: "se detiene (si ferma)", migliaia: "miles",
               quaderni: "cuadernos", figli: "hijos", sardo: "sardo, de Cerdeña", muore: "muere", lettere: "cartas" },
      questions: [
        ["¿A quién le habla el diario de Gramsci?", ["a los obreros de las fábricas", "a los soldados", "a los estudiantes de Roma"], "a los obreros de las fábricas"],
        ["Para Gramsci, ¿con qué se mantiene el poder?", ["con la fuerza y también con las ideas", "solo con la fuerza", "solo con el dinero"], "con la fuerza y también con las ideas"],
        ["¿Qué piden los tres imperativos del diario?", ["estudiar, agitarse y organizarse", "trabajar, ahorrar y callar", "leer, votar y tener paciencia"], "estudiar, agitarse y organizarse"]
      ],
      vf: [
        ["Dal carcere Gramsci scrive anche ai figli.", "vero"],
        ["Il giornale di Gramsci è per i professori.", "falso", "Il giornale si rivolge agli operai delle fabbriche"],
        ["L'Ordine Nuovo costa poco.", "non si dice"]
      ],
      hunt: { label: "Tocá los imperativos y los verbos reflexivos (con si)", targets: ["istruitevi", "agitatevi", "organizzatevi", "rivolge", "ammala", "ferma", "si"], skip: ["si tiene", "si leggono"] } },

    { id: "i-13", series: "idee", week: 13, level: "A2", emoji: "📕", title: "Fondata sul lavoro",
      tema: "política", grammar: "repaso: presente, passato prossimo, pronombres e imperativo",
      text: "Il 2 giugno 1946 gli italiani hanno votato due volte: per la repubblica e per l'Assemblea Costituente. Nell'assemblea ci sono 556 persone: comunisti, socialisti, cattolici, liberali. Solo ventuno sono donne.\n\n" +
        "In politica sono avversari, ma hanno lavorato insieme per un anno e mezzo. Il 22 dicembre 1947 hanno approvato la Costituzione, e il primo gennaio 1948 è entrata in vigore.\n\n" +
        "Leggi l'articolo 1: «L'Italia è una Repubblica democratica, fondata sul lavoro.» Poi l'articolo 3: tutti i cittadini sono uguali davanti alla legge, senza distinzione di sesso, di razza, di lingua, di religione. E l'articolo 11: «L'Italia ripudia la guerra».\n\n" +
        "Dopo vent'anni di dittatura, queste parole sono una promessa. Non ricordarle solo il 2 giugno: chiediti ogni giorno: sono vere?",
      gloss: { volte: "veces", ventuno: "veintiuna", donne: "mujeres", avversari: "adversarios", insieme: "juntos", mezzo: "medio",
               approvato: "aprobado", entrata: "entrado", vigore: "vigencia (entrare in vigore: entrar en vigencia)", fondata: "fundada",
               lavoro: "trabajo", uguali: "iguales", davanti: "delante de", legge: "ley", ripudia: "repudia, rechaza", guerra: "guerra",
               dittatura: "dictadura", cattolici: "católicos", cittadini: "ciudadanos", comunisti: "comunistas", socialisti: "socialistas", distinzione: "distinción", razza: "raza", sesso: "sexo", promessa: "promesa", ricordarle: "recordarlas", chiediti: "preguntate", leggi: "leé" },
      questions: [
        ["¿Cuántas mujeres hay en la Asamblea Constituyente?", ["veintiuna", "556", "ninguna"], "veintiuna"],
        ["¿Cuándo entra en vigencia la Constitución?", ["el 1 de enero de 1948", "el 2 de junio de 1946", "el 22 de diciembre de 1946"], "el 1 de enero de 1948"],
        ["¿Qué dice el artículo 11?", ["que Italia repudia la guerra", "que Italia es una monarquía", "que todos deben trabajar"], "que Italia repudia la guerra"]
      ],
      vf: [
        ["Nell'assemblea ci sono partiti diversi.", "vero"],
        ["La Costituzione è entrata in vigore nel 1946.", "falso", "il primo gennaio 1948 è entrata in vigore"],
        ["L'assemblea si riunisce a Milano.", "non si dice"]
      ],
      hunt: { label: "Tocá los participios del passato prossimo y los imperativos", targets: ["votato", "lavorato", "approvato", "entrata", "leggi", "ricordarle", "chiediti"] } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
