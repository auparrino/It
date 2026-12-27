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
 *   tema ("historia" | "filosofía" | "política" | "sociología"),
 *   grammar (qué gramática usa, en castellano),
 *   text (párrafos separados por \n\n),
 *   gloss {forma exacta del texto, en minúsculas: significado en castellano},
 *   questions: 3 × [pregunta en castellano, [3 o 4 opciones], respuesta],
 *   vf: 3 × [afirmación en italiano, "vero" | "falso" | "non si dice"], y en
 *   cada falsa, el trozo del texto que la desmiente,
 *   hunt: { label: consigna, targets: [formas exactas, en minúsculas] }
 *
 * Largo: semanas 1-13, 80-160 palabras; 14-26, 120-240; 27-39, 180-350;
 * 40-52, 250-500.  Control: python3 tools/lib/check_idee.py it
 *
 * Semanas 1-21: un texto por semana.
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
        ["¿Qué es el Vesuvio para la gente de Pompeya?", ["una montaña verde", "un volcán dormido", "un secreto antiguo"], "una montaña verde"],
        ["¿Quién cuenta la erupción?", ["Plinio el Joven", "Plinio el Viejo", "el historiador Tácito"], "Plinio el Joven"],
        ["¿Qué se ve hoy en Pompeya?", ["los colores de las casas", "los barcos de la flota", "dos cartas en las paredes"], "los colores de las casas"]
      ],
      vf: [
        ["Plinio il Vecchio è il capo della flotta.", "vero"],
        ["Plinio il Vecchio torna a casa.", "falso", "va verso il vulcano e non torna"],
        ["Tacito è un amico di Plinio il Giovane.", "non si dice"],
        ["Plinio il Giovane non è a Pompei.", "vero"],
        ["Oggi le case di Pompei non hanno colori.", "falso", "Le case hanno ancora i colori"]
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
        ["¿De qué viven los Médici?", ["de la banca", "de la seda", "de la pintura"], "de la banca"],
        ["¿Qué son los Médici en Florencia?", ["banqueros sin título", "príncipes sin corona", "reyes sin palacio"], "banqueros sin título"],
        ["¿Qué pasa con el dinero de los Médici?", ["llena la ciudad de arte", "llena de seda los palacios", "compra la corona de Cosimo"], "llena la ciudad de arte"]
      ],
      vf: [
        ["I Medici hanno una banca a Londra.", "vero"],
        ["Cosimo de' Medici ha una corona.", "falso", "Non ha una corona, ma ha amici in tutti i consigli della città"],
        ["Cosimo ha una casa a Venezia.", "non si dice"],
        ["Cosimo ha amici importanti, ma non è un re.", "vero"],
        ["I Medici hanno banche in molte città.", "vero"]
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
        ["¿Por qué Dante no vuelve a Florencia?", ["porque ganan los Negros y lo condenan", "porque el papa lo tiene preso en Roma", "porque los Blancos lo echan del partido"], "porque ganan los Negros y lo condenan"],
        ["¿Cuándo escribe Dante la Comedia?", ["en los años del exilio", "cuando es prior de Florencia", "en Roma, antes de la condena"], "en los años del exilio"],
        ["¿Dónde está Dante cuando ganan sus enemigos?", ["en Roma, con el papa", "en Florencia, en su casa", "en Verona, como huésped"], "en Roma, con el papa"]
      ],
      vf: [
        ["Dante è con i Neri.", "falso", "Dante è con i Bianchi"],
        ["Nell'Inferno di Dante ci sono persone di Firenze.", "vero"],
        ["A Roma Dante è con un amico.", "non si dice"],
        ["Oggi le ossa di Dante sono a Firenze.", "falso", "Dante muore a Ravenna nel 1321. Le ossa del poeta sono ancora lì."],
        ["A Verona Dante ha molti amici.", "non si dice"]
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
        ["¿Por qué Maquiavelo se va al campo?", ["porque se queda sin trabajo", "porque quiere escribir un libro", "porque en la ciudad se aburre"], "porque se queda sin trabajo"],
        ["¿Qué hace Maquiavelo de noche?", ["se viste de gala para leer", "juega a las cartas con un amigo", "escribe cartas en la taberna"], "se viste de gala para leer"],
        ["Según El Príncipe, ¿cómo es un buen príncipe?", ["fuerte y astuto", "siempre bueno", "curioso e irónico"], "fuerte y astuto"]
      ],
      vf: [
        ["Machiavelli gioca a carte all'osteria.", "vero"],
        ["Machiavelli è vivo quando il libro è pubblicato.", "falso", "Il libro è pubblicato nel 1532, dopo la morte dell'autore"],
        ["L'amico di Machiavelli è a Roma.", "non si dice"],
        ["La casa di campagna è molto grande.", "falso", "Va in una piccola casa di campagna"],
        ["Il Principe è un libro lungo.", "falso", "un libro breve e scandaloso"]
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
        ["¿Qué hace Voltaire con el libro de Beccaria?", ["escribe un comentario", "lo traduce al francés", "lo lleva a la Toscana"], "escribe un comentario"],
        ["¿Qué importa más para Beccaria?", ["que la pena sea segura", "que la pena sea cruel", "que la pena sea pública"], "que la pena sea segura"],
        ["¿Qué hace Toscana en 1786?", ["suprime la pena de muerte", "suprime todas las penas", "prohíbe el libro de Beccaria"], "suprime la pena de muerte"]
      ],
      vf: [
        ["Beccaria scrive il libro a Milano.", "vero"],
        ["Per Beccaria la tortura trova la verità.", "falso", "la tortura non trova la verità: premia i forti e punisce i deboli"],
        ["Beccaria parla con Voltaire a Parigi.", "non si dice"],
        ["I fratelli Verri abitano con Beccaria.", "non si dice"],
        ["Il libro di Beccaria costa poco.", "non si dice"]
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
        ["¿Qué ve Galileo con el telescopio?", ["montañas en la Luna", "montañas en Júpiter", "cuatro lunas en Marte"], "montañas en la Luna"],
        ["¿Qué dice Galileo ante el tribunal?", ["que Copérnico se equivoca", "que la Iglesia se equivoca", "que la Tierra se mueve"], "que Copérnico se equivoca"],
        ["¿Cuándo reconoce la Iglesia sus errores con Galileo?", ["en 1992", "en 1642", "en 1633"], "en 1992"]
      ],
      vf: [
        ["Dopo il processo Galileo vive ad Arcetri.", "vero"],
        ["Ad Arcetri Galileo non fa più niente.", "falso", "fa esperimenti e scrive un altro libro"],
        ["Galileo ha molti amici a Roma.", "non si dice"],
        ["Quando muore, Galileo è ancora ad Arcetri.", "vero"],
        ["Il papa legge i libri di Galileo.", "non si dice"]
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
        ["¿Cómo vota el Sur?", ["en gran parte por la monarquía", "en gran parte por la república", "mitad por una y mitad por otra"], "en gran parte por la monarquía"],
        ["¿Qué tiene de especial ese voto para las mujeres?", ["es su primer voto nacional", "votan un día más tarde", "votan solo las del Norte"], "es su primer voto nacional"],
        ["¿Por qué a Umberto II lo llaman «el rey de mayo»?", ["porque reina alrededor de un mes", "porque pierde el trono en mayo", "porque en mayo se va a Portugal"], "porque reina alrededor de un mes"]
      ],
      vf: [
        ["La repubblica ha due milioni di voti in più.", "vero"],
        ["Il Sud vota in gran parte repubblica.", "falso", "il Sud in gran parte monarchia"],
        ["Umberto II ha una casa grande in Portogallo.", "non si dice"],
        ["Vittorio Emanuele III è il padre di Umberto II.", "vero"],
        ["Umberto II è re per un anno.", "falso", "Il suo regno dura circa un mese"]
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
        ["Según Bruno, ¿cuántos mundos hay?", ["infinitos", "uno solo", "dos: Tierra y cielo"], "infinitos"],
        ["¿Qué pasa cuando Bruno vuelve a Italia?", ["cae en manos de la Inquisición", "vuelve a su convento de Nola", "cambia de idea en el proceso"], "cae en manos de la Inquisición"],
        ["¿Qué hay hoy en Campo de' Fiori?", ["una estatua de Bruno", "la casa natal de Bruno", "el convento de Bruno"], "una estatua de Bruno"]
      ],
      vf: [
        ["Per Bruno ogni stella è un sole.", "vero"],
        ["Per Bruno ci sono abitanti solo sulla Terra.", "falso", "ci sono altri mondi, forse con altri abitanti"],
        ["A Londra Bruno abita con la regina.", "non si dice"],
        ["Il processo a Bruno è molto lungo.", "vero"],
        ["Bruno e la Chiesa non sono d'accordo.", "vero"]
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
        ["¿De dónde salen los Mil?", ["de Quarto", "de Marsala", "de Nizza"], "de Quarto"],
        ["¿Cómo entra Garibaldi en Nápoles?", ["en tren, desde Salerno", "en barco, desde Calabria", "a pie, desde Palermo"], "en tren, desde Salerno"],
        ["¿Qué hace Garibaldi en Teano?", ["le entrega el Sur a un rey", "vence al rey Francesco II", "se proclama rey del Sur"], "le entrega el Sur a un rey"]
      ],
      vf: [
        ["Garibaldi è di Nizza.", "vero"],
        ["Il re Francesco II aspetta Garibaldi a Napoli.", "falso", "il re Francesco II è già a Gaeta"],
        ["Molti volontari sono studenti.", "non si dice"],
        ["L'esercito delle Due Sicilie è piccolo.", "falso", "L'isola è parte del Regno delle Due Sicilie, che ha un esercito molto più grande."],
        ["Il re del Piemonte arriva a Teano in treno.", "non si dice"]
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
        ["¿Qué hacen los romanos con el rey?", ["lo echan de la ciudad", "lo eligen como cónsul", "lo mandan al senado"], "lo echan de la ciudad"],
        ["¿Qué quiere decir «república» en latín?", ["la cosa de todos", "la casa del pueblo", "la ciudad sin rey"], "la cosa de todos"],
        ["¿Qué pueden hacer los tribunos?", ["prohibir una decisión", "elegir a los cónsules", "dar consejos al senado"], "prohibir una decisión"]
      ],
      vf: [
        ["I consoli restano al potere per un anno.", "vero"],
        ["Il senato è fatto di uomini poveri.", "falso", "trecento uomini di famiglie ricche"],
        ["I tribuni sono dieci.", "non si dice"],
        ["Nella Roma della repubblica decide un solo uomo.", "falso", "Ogni anno i cittadini scelgono due consoli"],
        ["Il popolo è sempre d'accordo con il senato.", "falso", "Il popolo li ascolta, ma non sempre è d'accordo"]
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
        ["¿Qué estudia primero Maria Montessori?", ["medicina", "pedagogía", "las dos juntas"], "medicina"],
        ["¿Qué descubre con los chicos?", ["que aprenden con las manos", "que aprenden solo de oído", "que aprenden con órdenes"], "que aprenden con las manos"],
        ["¿Cuándo abre la primera Casa dei Bambini?", ["en 1907", "en 1896", "en 1952"], "en 1907"]
      ],
      vf: [
        ["La prima Casa dei Bambini è a Roma.", "vero"],
        ["Il fascismo ha aperto molte scuole Montessori.", "falso", "il fascismo ha chiuso le scuole Montessori"],
        ["A San Lorenzo ci sono cinquanta bambini.", "non si dice"],
        ["Montessori ha scritto molti libri.", "non si dice"],
        ["In Olanda Montessori ha aperto una scuola.", "non si dice"]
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
        ["¿A quién le habla el diario de Gramsci?", ["a los obreros de las fábricas", "a los maestros de las escuelas", "a los dueños de las fábricas"], "a los obreros de las fábricas"],
        ["Para Gramsci, ¿con qué se mantiene el poder?", ["con la fuerza y con las ideas", "con la fuerza, sin las ideas", "con las ideas, sin la fuerza"], "con la fuerza y con las ideas"],
        ["¿Qué piden los tres imperativos del diario?", ["estudiar, agitarse y organizarse", "leer, trabajar y organizarse", "estudiar, votar y organizarse"], "estudiar, agitarse y organizarse"]
      ],
      vf: [
        ["Dal carcere Gramsci scrive anche ai figli.", "vero"],
        ["Il giornale di Gramsci è per i professori.", "falso", "Il giornale si rivolge agli operai delle fabbriche"],
        ["L'Ordine Nuovo costa poco.", "non si dice"],
        ["Quando è in prigione, Gramsci sta male.", "vero"],
        ["Il tribunale condanna anche gli amici di Gramsci.", "non si dice"]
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
        ["¿Cuántas mujeres hay en la Asamblea Constituyente?", ["21", "22", "556"], "21"],
        ["¿Cuándo entra en vigencia la Constitución?", ["el 1 de enero de 1948", "el 2 de junio de 1946", "el 22 de diciembre de 1947"], "el 1 de enero de 1948"],
        ["¿Qué dice el artículo 11?", ["que Italia rechaza la guerra", "que Italia se funda en el trabajo", "que todos son iguales ante la ley"], "que Italia rechaza la guerra"]
      ],
      vf: [
        ["Nell'assemblea ci sono partiti diversi.", "vero"],
        ["La Costituzione è entrata in vigore nel 1946.", "falso", "il primo gennaio 1948 è entrata in vigore"],
        ["L'assemblea lavora anche di notte.", "non si dice"],
        ["Nell'assemblea le donne sono poche.", "vero"],
        ["Comunisti e cattolici non hanno lavorato insieme.", "falso", "In politica sono avversari, ma hanno lavorato insieme"]
      ],
      hunt: { label: "Tocá los participios del passato prossimo y los imperativos", targets: ["votato", "lavorato", "approvato", "entrata", "leggi", "ricordarle", "chiediti"] } },

    { id: "i-14", series: "idee", week: 14, level: "A2", emoji: "🍝", title: "Abbasso la pasta!",
      tema: "sociología", grammar: "piacere y su familia: servire, sembrare, interessare",
      text: "Milano, 1930. In un ristorante elegante il poeta Marinetti, capo dei futuristi, si alza e fa un annuncio: abbasso la pasta! L'Italia la deve abolire.\n\n" +
        "Perché? A Marinetti piacciono le macchine, la velocità e la guerra. La pasta, secondo lui, rende gli uomini lenti, tristi e pacifici. All'Italia nuova servono corpi leggeri: riso, dunque, e non spaghetti. C'è anche una ragione pratica: il riso è italiano, il grano invece arriva dall'estero e costa caro. Al governo fascista questa idea non dispiace.\n\n" +
        "A dicembre il Manifesto della cucina futurista esce su un giornale di Torino. Via la pasta, ma via anche il coltello, la forchetta e i discorsi politici a tavola! A Napoli il programma non è piaciuto per niente: molti hanno protestato.\n\n" +
        "Poi è uscita una fotografia: Marinetti, al ristorante, con la forchetta piena di spaghetti. Gli sembrano buoni? Non risponde, ha la bocca occupata.\n\n" +
        "Oggi ci fa ridere, ma la domanda resta. Quando qualcuno, dall'alto, ti dice che cosa ti deve piacere, gli interessa davvero la tua cena?",
      gloss: { abbasso: "abajo, muera", futuristi: "futuristas", annuncio: "anuncio", abolire: "abolir", velocità: "velocidad", guerra: "guerra", rende: "vuelve (rendere)",
               lenti: "lentos", pacifici: "pacíficos", corpi: "cuerpos", leggeri: "livianos", grano: "trigo", estero: "extranjero", discorsi: "discursos",
               protestato: "protestado", piena: "llena", occupata: "ocupada", alto: "arriba (dall'alto: desde arriba)" },
      questions: [
        ["¿Por qué le conviene al gobierno la idea de Marinetti?", ["porque el trigo se compra afuera y es caro", "porque la pasta sale cara en los restaurantes", "porque el arroz viene de afuera y es barato"], "porque el trigo se compra afuera y es caro"],
        ["Además de la pasta, ¿qué quiere sacar de la mesa el manifiesto?", ["los cubiertos y la política", "los diarios y la política", "los cubiertos y el arroz"], "los cubiertos y la política"],
        ["¿Qué muestra la foto?", ["a Marinetti comiendo pasta", "a Marinetti comiendo arroz", "a Marinetti sin cubiertos"], "a Marinetti comiendo pasta"]
      ],
      vf: [
        ["Per Marinetti la pasta rende gli uomini pacifici.", "vero"],
        ["A Napoli il programma è piaciuto a tutti.", "falso", "A Napoli il programma non è piaciuto per niente"],
        ["A casa sua Marinetti mangia solo riso.", "non si dice"],
        ["Al governo fascista l'idea di Marinetti va bene.", "vero"],
        ["Anche Marinetti ha mangiato gli spaghetti.", "vero"]
      ],
      hunt: { label: "Tocá los verbos que funcionan como piacere", targets: ["piacciono", "servono", "dispiace", "piaciuto", "sembrano", "piacere", "interessa"] } },

    { id: "i-15", series: "idee", week: 15, level: "A2", emoji: "🔺", title: "La scuola del silenzio",
      tema: "filosofía", grammar: "imperfetto y passato prossimo",
      text: "Crotone, nel sud dell'Italia, nel sesto secolo prima di Cristo. Pitagora arriva in nave e apre una scuola. Ma non era una scuola come le altre.\n\n" +
        "I pitagorici mettevano tutto in comune: la casa, la tavola, i soldi. Ogni sera si chiedevano: che cosa ho fatto oggi? I nuovi dovevano tacere per cinque anni: ascoltavano il maestro, nascosto dietro una tenda, e non facevano domande. E nessuno mangiava fave. Perché? Non lo spiegavano. «L'ha detto lui», rispondevano, e la discussione finiva lì.\n\n" +
        "Gli stessi uomini, però, studiavano i numeri, la musica e le stelle. Per loro il mondo aveva un ordine, e chi capiva quell'ordine sapeva anche governare. Così per anni i pitagorici hanno deciso quasi tutto a Crotone: in segreto, dietro una porta chiusa.\n\n" +
        "Un giorno un uomo ricco, Cilone, ha chiesto di entrare. Loro hanno detto di no. Poco dopo, mentre i pitagorici erano riuniti in una casa, qualcuno ha dato fuoco alle porte.\n\n" +
        "Così raccontano gli antichi. Chi sa di più deve comandare? Forse. Ma almeno deve spiegare agli altri la storia delle fave.",
      gloss: { sesto: "sexto", secolo: "siglo", nave: "barco", pitagorici: "pitagóricos", tacere: "callar", nascosto: "escondido", tenda: "cortina", fave: "habas",
               discussione: "discusión", stelle: "estrellas", ordine: "orden", governare: "gobernar", segreto: "secreto", ricco: "rico",
               riuniti: "reunidos", fuoco: "fuego", antichi: "antiguos", comandare: "mandar" },
      questions: [
        ["¿Qué hacían los nuevos durante cinco años?", ["callar y escuchar", "preguntar y discutir", "cocinar y servir"], "callar y escuchar"],
        ["¿Por qué creían que podían gobernar la ciudad?", ["porque entendían el orden del mundo", "porque ponían todo el dinero en común", "porque el pueblo los había elegido"], "porque entendían el orden del mundo"],
        ["¿Qué pasó después de que rechazaron a Cilone?", ["alguien les incendió la casa", "Cilone abrió otra escuela", "Cilone entró en secreto"], "alguien les incendió la casa"]
      ],
      vf: [
        ["I pitagorici avevano i soldi in comune.", "vero"],
        ["La gente di Crotone sapeva come decidevano i pitagorici.", "falso", "Così per anni i pitagorici hanno deciso quasi tutto a Crotone: in segreto, dietro una porta chiusa."],
        ["Cilone conosceva bene la matematica.", "non si dice"],
        ["I nuovi parlavano molto con il maestro.", "falso", "I nuovi dovevano tacere per cinque anni"],
        ["Quel giorno anche Pitagora era nella casa.", "non si dice"]
      ],
      hunt: { label: "Tocá los verbos en imperfetto", targets: ["era", "mettevano", "chiedevano", "dovevano", "ascoltavano", "facevano", "mangiava", "spiegavano", "rispondevano", "finiva", "studiavano", "aveva", "capiva", "sapeva", "erano"] } },

    { id: "i-16", series: "idee", week: 16, level: "A2", emoji: "🛠️", title: "Lo sciopero alla rovescia",
      tema: "política", grammar: "reflexivos en pasado y trapassato prossimo",
      text: "Partinico, vicino a Palermo, inverno del 1956. Molti uomini non hanno un lavoro e le famiglie hanno fame. Danilo Dolci, un poeta che si è trasferito in Sicilia dal Nord, vive con loro.\n\n" +
        "Il 30 gennaio si sono riuniti sulla spiaggia per digiunare tutti insieme. È arrivata la polizia: digiunare in pubblico è vietato, a casa si può.\n\n" +
        "Ma come fa sciopero un uomo che non ha lavoro? Dolci e i suoi amici si erano fatti questa domanda, e avevano trovato una risposta strana: lavora gratis. È lo sciopero alla rovescia. Così il 2 febbraio centinaia di persone si sono alzate presto e si sono messe a riparare una vecchia strada. Il Comune l'aveva dimenticata da anni, tra buche e fango. Nessuno aveva portato un coltello, neanche per il pane.\n\n" +
        "La polizia è tornata. Loro si sono difesi con la Costituzione: per l'articolo 4 il lavoro è un diritto, e anche un dovere. Non è bastato. Dolci è rimasto in carcere fino al processo, a marzo.\n\n" +
        "Uno sciopero normale ferma una macchina. Questo ha mostrato una strada rotta, molte braccia e nessun padrone. Che reato è lavorare?",
      gloss: { sciopero: "huelga", rovescia: "al revés (alla rovescia)", digiunare: "ayunar", vietato: "prohibido", gratis: "gratis", riparare: "arreglar", buche: "pozos", fango: "barro",
               costituzione: "Constitución", dovere: "deber", carcere: "cárcel", processo: "juicio", braccia: "brazos", padrone: "patrón", reato: "delito", diritto: "derecho", centinaia: "cientos", rotta: "rota", difesi: "defendido",
               spiaggia: "playa", riuniti: "reunido", ferma: "para (fermare)", coltello: "cuchillo", comune: "la municipalidad", mostrato: "mostrado" },
      questions: [
        ["¿Qué les dice la policía el 30 de enero?", ["que ayunar en público está prohibido", "que hacer huelga está prohibido", "que reparar la calle está prohibido"], "que ayunar en público está prohibido"],
        ["¿Con qué se defienden cuando la policía vuelve?", ["con la Constitución", "con palas y cuchillos", "con la ley de huelga"], "con la Constitución"],
        ["¿Quién cuidaba esa calle antes de la huelga?", ["nadie, desde hacía años", "los desocupados, gratis", "la municipalidad, a veces"], "nadie, desde hacía años"]
      ],
      vf: [
        ["Nessuno aveva un coltello con sé.", "vero"],
        ["Dolci è tornato a casa la sera del 2 febbraio.", "falso", "Dolci è rimasto in carcere fino al processo, a marzo"],
        ["Il Comune ha pagato gli uomini a febbraio.", "non si dice"],
        ["Danilo Dolci è nato in Sicilia.", "falso", "si è trasferito in Sicilia dal Nord"],
        ["Gli uomini hanno riparato la strada per soldi.", "falso", "avevano trovato una risposta strana: lavora gratis. È lo sciopero alla rovescia."]
      ],
      hunt: { label: "Tocá los participios de los pasados con si y de los que cuentan algo anterior", targets: ["trasferito", "riuniti", "fatti", "trovato", "alzate", "messe", "dimenticata", "portato", "difesi"], neutral: ["arrivata", "tornata", "bastato", "rimasto", "mostrato"] } },

    { id: "i-17", series: "idee", week: 17, level: "A2", emoji: "🌀", title: "Quello che abbiamo fatto noi",
      tema: "filosofía", grammar: "relativos che y cui, posesivos, indefinidos",
      text: "Napoli, 1725. Giambattista Vico è un professore povero, con molti figli e pochi lettori. Ha scritto un libro in cui ha messo tutta la sua vita, la Scienza nuova, ma nessuno vuole pagare la stampa. Allora vende un anello che ha un bel diamante, e la paga lui.\n\n" +
        "In quegli anni quasi tutti ammirano Cartesio, per cui la vera scienza è la matematica e la storia è solo un racconto. Vico risponde con un'idea strana: conosciamo davvero soltanto quello che abbiamo fatto. Dio ha fatto la natura, e solo lui la capisce fino in fondo. Ma le leggi, le lingue, le città, i matrimoni, i funerali? Quelle cose sono opera nostra. Per questo possiamo capirle.\n\n" +
        "Anche i popoli antichi, secondo lui, avevano una loro logica: parlavano per immagini, come i bambini. Un tuono era la voce di un dio. Ogni favola nasconde qualche verità, e chi ha pazienza la trova.\n\n" +
        "Ai suoi tempi pochi l'hanno letto; un secolo dopo l'ha scoperto mezza Europa. La sua idea, però, ha un prezzo. Se la storia è opera nostra, sono nostri anche i suoi disastri. A chi altro possiamo dare la colpa?",
      gloss: { stampa: "impresión", anello: "anillo", diamante: "diamante", ammirano: "admiran", cartesio: "Descartes", scienza: "ciencia", racconto: "cuento, relato", fondo: "fondo (fino in fondo: del todo)",
               leggi: "leyes", matrimoni: "casamientos", funerali: "funerales", opera: "obra", antichi: "antiguos", logica: "lógica", immagini: "imágenes", tuono: "trueno",
               favola: "fábula, mito", nasconde: "esconde", pazienza: "paciencia", scoperto: "descubierto", disastri: "desastres", colpa: "culpa", popoli: "pueblos", lettori: "lectores", secolo: "siglo", vende: "vende" },
      questions: [
        ["¿Cómo paga Vico la impresión de su libro?", ["vendiendo un anillo", "vendiendo otros libros", "con el sueldo de profesor"], "vendiendo un anillo"],
        ["¿Qué piensa Descartes de la historia, según el texto?", ["que es un relato, no una ciencia", "que es la primera de las ciencias", "que es una obra de los hombres"], "que es un relato, no una ciencia"],
        ["¿Qué hay adentro de un mito antiguo, según Vico?", ["alguna verdad escondida", "un error de los pueblos", "la voz verdadera de un dios"], "alguna verdad escondida"]
      ],
      vf: [
        ["Per Vico gli antichi parlavano per immagini.", "vero"],
        ["Quando Vico era vivo, il suo libro ha avuto molti lettori.", "falso", "Ai suoi tempi pochi l'hanno letto"],
        ["Vico ha incontrato Cartesio a Napoli.", "non si dice"],
        ["Quell'anello era di sua moglie.", "non si dice"],
        ["Vico aveva letto tutti i libri di Cartesio.", "non si dice"]
      ],
      hunt: { label: "Tocá los posesivos, y los relativos che y cui", targets: ["sua", "cui", "che", "nostra", "loro", "suoi", "nostri"] } },

    { id: "i-18", series: "idee", week: 18, level: "A2", emoji: "🐴", title: "Io non firmo",
      tema: "política", grammar: "negaciones y exclamaciones",
      text: "Gorizia, novembre 1961. Franco Basaglia è da poco il direttore del manicomio. Un infermiere gli porta un registro: sono i malati che durante la notte hanno legato al letto. Manca soltanto una firma, come ogni mattina. Basaglia non dice niente, poi risponde nel suo dialetto: «Mi no firmo». Io non firmo.\n\n" +
        "Che silenzio, in quella stanza! Nessuno l'aveva mai fatto prima.\n\n" +
        "Lì dentro i malati non avevano né vestiti propri né uno specchio. Non decidevano più niente, neanche l'ora della cena, e nessuno li ascoltava. Per Basaglia quella vita non li curava affatto: era una seconda malattia. Non diceva mica che la prima non esiste. Diceva: prima della malattia c'è una persona.\n\n" +
        "Nel 1973, a Trieste, i malati e alcuni artisti hanno costruito un cavallo azzurro alto quattro metri. Che bello! Ma non passava dal cancello. Allora hanno rotto il cancello, e il cavallo è andato in città con centinaia di persone dietro.\n\n" +
        "Cinque anni dopo l'Italia ha deciso di chiudere i manicomi. La legge porta il nome di Basaglia, ma non ha risolto tutto: molte famiglie sono rimaste sole. Chi non vuole più i muri, che cosa deve costruire al loro posto?",
      gloss: { manicomio: "manicomio", manicomi: "manicomios", infermiere: "enfermero", registro: "registro", malati: "enfermos", malattia: "enfermedad", legato: "atado", firma: "firma", firmo: "firmo",
               specchio: "espejo", propri: "propios", curava: "curaba", costruito: "construido", costruire: "construir", cavallo: "caballo", azzurro: "celeste", cancello: "portón", rotto: "roto",
               risolto: "resuelto", muri: "paredes, muros", metri: "metros", artisti: "artistas", dialetto: "dialecto", centinaia: "centenares" },
      questions: [
        ["¿Qué tenía que firmar el director cada mañana?", ["la lista de los enfermos atados", "la lista de los enfermos curados", "la lista de los enfermos nuevos"], "la lista de los enfermos atados"],
        ["¿Qué pensaba Basaglia de la vida en el manicomio?", ["que enfermaba por segunda vez", "que era dura, pero curaba", "que la enfermedad no existía"], "que enfermaba por segunda vez"],
        ["¿Qué quedó sin resolver con la ley que cerró los manicomios?", ["muchas familias se quedaron solas", "muchos enfermos seguían atados", "muchos manicomios seguían abiertos"], "muchas familias se quedaron solas"]
      ],
      vf: [
        ["I malati non potevano decidere a che ora mangiare.", "vero"],
        ["Per Basaglia la malattia non esiste.", "falso", "Per Basaglia quella vita non li curava affatto: era una seconda malattia. Non diceva mica che la prima non esiste."],
        ["L'infermiere si è arrabbiato con il direttore.", "non si dice"],
        ["Il cavallo era troppo grande per il cancello.", "vero"],
        ["La legge è piaciuta a tutti i medici.", "non si dice"]
      ],
      hunt: { label: "Tocá las palabras que acompañan a non, y nessuno", targets: ["niente", "nessuno", "mai", "né", "più", "neanche", "affatto", "mica"] } },

    { id: "i-19", series: "idee", week: 19, level: "B1", emoji: "🏝️", title: "Su cartine di sigarette",
      tema: "política", grammar: "futuro semplice y anteriore",
      text: "Ventotene, estate del 1941. È un'isola piccolissima, dove il regime fascista tiene chiusi i suoi nemici. Fuori, Hitler ha quasi tutto il continente e i suoi soldati corrono verso Mosca. Non sembra il momento giusto per fare progetti.\n\n" +
        "Altiero Spinelli, Ernesto Rossi ed Eugenio Colorni, invece, scrivono del dopoguerra. Quando il nazismo avrà perso, dicono, ogni popolo vorrà tornare alla vita di prima, con la sua bandiera e il suo esercito. Sarà un errore: i figli combatteranno la stessa guerra dei padri. Bisognerà fare una cosa nuova, un'Europa unita con un solo esercito.\n\n" +
        "Allora, scrivono, la politica cambierà. La linea che conta non sarà quella tra destra e sinistra. Da una parte ci sarà chi vorrà il vecchio Stato nazionale, dall'altra chi lavorerà per uno Stato sopra le nazioni.\n\n" +
        "La carta manca: Rossi scrive su cartine di sigarette. Alcune donne portano il testo fuori dall'isola, di nascosto. Chi lo leggerà? Per il momento quasi nessuno.\n\n" +
        "Oggi un palazzo del Parlamento europeo si chiama Spinelli, e l'Europa ha una moneta ma non un esercito. I tre dell'isola avranno sognato troppo, o siamo noi che non abbiamo finito il lavoro?",
      gloss: { cartine: "papelitos para armar", sigarette: "cigarrillos", nemici: "enemigos", continente: "continente", soldati: "soldados", dopoguerra: "posguerra",
               nazismo: "nazismo", bandiera: "bandera", esercito: "ejército", combatteranno: "van a pelear", guerra: "guerra", destra: "derecha", sinistra: "izquierda", nascosto: "escondidas (di nascosto: a escondidas)",
               sognato: "soñado", parlamento: "Parlamento", regime: "régimen", errore: "error", moneta: "moneda", progetti: "proyectos", nazionale: "nacional", nazioni: "naciones", conta: "cuenta, importa", linea: "línea" },
      questions: [
        ["¿Quiénes están en la isla de Ventotene?", ["los enemigos del régimen", "los soldados de Hitler", "los amigos del gobierno"], "los enemigos del régimen"],
        ["¿Qué error va a cometer cada pueblo después de la guerra, según ellos?", ["querer volver a la vida de antes", "unirse con los pueblos vecinos", "querer una Europa sin ejército"], "querer volver a la vida de antes"],
        ["¿Cómo sale el texto de la isla?", ["lo sacan a escondidas unas mujeres", "lo mandan por correo unas mujeres", "lo saca Rossi entre sus cigarrillos"], "lo sacan a escondidas unas mujeres"]
      ],
      vf: [
        ["I tre scrivono mentre Hitler avanza verso Mosca.", "vero"],
        ["Oggi l'Europa ha un esercito unico.", "falso", "l'Europa ha una moneta ma non un esercito"],
        ["Spinelli torna a Ventotene da vecchio.", "non si dice"],
        ["All'inizio quasi nessuno ha letto il testo.", "vero"],
        ["Per loro la linea tra destra e sinistra resterà importante.", "falso", "La linea che conta non sarà quella tra destra e sinistra"]
      ],
      hunt: { label: "Tocá los verbos en futuro", targets: ["avrà", "vorrà", "sarà", "combatteranno", "bisognerà", "cambierà", "lavorerà", "leggerà", "avranno"] } },

    { id: "i-20", series: "idee", week: 20, level: "B1", emoji: "💀", title: "La faccia del colpevole",
      tema: "sociología", grammar: "condizionale presente: cortesía, deseo y noticia no confirmada",
      text: "Si può riconoscere un criminale prima del delitto? Per Cesare Lombroso, medico e professore a Torino, bastava guardarlo bene. Il ladro avrebbe le mani veloci e gli occhi piccoli; l'assassino, il naso grande e la mascella forte. Criminali, insomma, si nasce.\n\n" +
        "L'idea, raccontava lui, è nata davanti al cranio di Giuseppe Villella, un calabrese morto in carcere. In quell'osso c'era una piccola fossa in più, come in certe scimmie. Ecco la risposta! Il criminale sarebbe un uomo antico, nato per sbaglio nell'Ottocento.\n\n" +
        "La teoria è piaciuta moltissimo. Aveva l'aria della scienza: misure, tabelle, fotografie. Ed era comoda. Se la colpa è nell'osso, nessuno dovrebbe parlare di fame, di terra o di scuole.\n\n" +
        "Oggi sappiamo che quelle misure non provano niente. Lombroso, almeno, è stato coerente: ha lasciato il suo corpo alla scienza. Nel museo di Torino che porta il suo nome c'è ancora il suo scheletro. Sarebbe bello misurargli la mascella.\n\n" +
        "Intanto i computer hanno imparato a leggere le facce, in aeroporto e per strada. Alcuni vorrebbero usarli per trovare i colpevoli prima del delitto. Lombroso sarebbe contento. E noi, potremmo fidarci?",
      gloss: { colpevoli: "culpables", delitto: "delito, crimen", ladro: "ladrón", assassino: "asesino", mascella: "mandíbula", cranio: "cráneo", osso: "hueso", fossa: "hueco", scimmie: "monos", sbaglio: "error",
               ottocento: "siglo XIX", teoria: "teoría", misure: "medidas", tabelle: "tablas", provano: "prueban", coerente: "coherente", scheletro: "esqueleto", misurargli: "medirle",
               aeroporto: "aeropuerto", fidarci: "confiar", calabrese: "calabrés", carcere: "cárcel", comoda: "cómoda", criminale: "criminal", criminali: "criminales", scienza: "ciencia", intanto: "mientras tanto", corpo: "cuerpo", riconoscere: "reconocer" },
      questions: [
        ["¿Qué es un criminal, según Lombroso?", ["un hombre antiguo, nacido por error", "un hombre pobre, que tiene hambre", "un hombre enfermo, que se puede curar"], "un hombre antiguo, nacido por error"],
        ["¿Por qué dice el texto que la teoría era cómoda?", ["porque evitaba hablar del hambre", "porque no hacía falta medir nada", "porque servía también para los monos"], "porque evitaba hablar del hambre"],
        ["¿Qué hizo Lombroso con su propio cuerpo?", ["lo dejó para la ciencia", "lo hizo enterrar en Calabria", "prohibió que lo midieran"], "lo dejó para la ciencia"]
      ],
      vf: [
        ["Villella è morto in carcere.", "vero"],
        ["Oggi la scienza usa ancora le misure di Lombroso.", "falso", "Oggi sappiamo che quelle misure non provano niente."],
        ["Lombroso aveva la faccia di un assassino.", "non si dice"],
        ["La teoria di Lombroso ha avuto molto successo.", "vero"],
        ["Qualcuno vorrebbe trovare i colpevoli con il computer.", "vero"]
      ],
      hunt: { label: "Tocá los verbos en condizionale", targets: ["avrebbe", "sarebbe", "dovrebbe", "vorrebbero", "potremmo"] } },

    { id: "i-21", series: "idee", week: 21, level: "B1", emoji: "🫒", title: "L'altra Italia",
      tema: "historia", grammar: "las partículas ne y ci",
      text: "Nel 1935 il regime fascista arresta Carlo Levi, pittore e medico di Torino, e lo manda in Lucania, nel Sud più povero. Ci resterà quasi un anno, senza il permesso di uscire dal paese.\n\n" +
        "«Noi non siamo cristiani», gli dicono i contadini di Aliano. «Cristo si è fermato a Eboli.» Eboli è vicino a Salerno: lì la strada e il treno lasciano il mare e la gente. E «cristiano», per loro, vuol dire uomo. La storia, lo Stato, la speranza: ad Aliano non ci è mai arrivato nessuno.\n\n" +
        "Di Roma i contadini sanno poco, e non ne aspettano niente di buono: ne arrivano solo tasse e guerre. La malaria, invece, la conoscono tutti. Levi non fa il medico da anni, ma i malati lo chiamano, e lui ci va. Quando le autorità gli vietano di curarli, il paese ne parla per giorni, e ci manca poco a una rivolta.\n\n" +
        "Tornato libero, Levi non riesce a dimenticare. Ci pensa, ne scrive, e nel 1945 esce Cristo si è fermato a Eboli: mezza Italia ci scopre l'altra mezza.\n\n" +
        "Ai contadini aveva promesso di tornare. È sepolto nel cimitero di Aliano. E la domanda resta lì, in quel titolo: di chi è la colpa, di Cristo, che non ci è andato, o di chi ci è passato e non ne ha parlato?",
      gloss: { pittore: "pintor", permesso: "permiso", cristiani: "cristianos", cristiano: "cristiano", contadini: "campesinos", speranza: "esperanza", tasse: "impuestos", guerre: "guerras",
               malaria: "malaria", autorità: "autoridades", vietano: "prohíben", rivolta: "revuelta", sepolto: "enterrado", cimitero: "cementerio", titolo: "título", colpa: "culpa", promesso: "prometido", regime: "régimen", malati: "enfermos", scopre: "descubre", arresta: "arresta" },
      questions: [
        ["¿Qué quiere decir «cristiano» para los campesinos?", ["persona", "creyente", "forastero"], "persona"],
        ["¿Qué quieren decir con que Cristo se detuvo en Eboli?", ["que a su pueblo no llegó nadie", "que en su pueblo no creen en Dios", "que Eboli es un pueblo más cristiano"], "que a su pueblo no llegó nadie"],
        ["¿Qué pasa cuando le prohíben curar a los enfermos?", ["el pueblo casi se rebela", "Levi se va del pueblo", "el pueblo deja de llamarlo"], "el pueblo casi se rebela"]
      ],
      vf: [
        ["Levi va dai malati quando lo chiamano.", "vero"],
        ["Da Roma arrivano medici e medicine.", "falso", "Di Roma i contadini sanno poco, e non ne aspettano niente di buono: ne arrivano solo tasse e guerre."],
        ["Ad Aliano Levi ha dipinto i contadini.", "non si dice"],
        ["Levi non è più tornato ad Aliano.", "falso", "Ai contadini aveva promesso di tornare. È sepolto nel cimitero di Aliano."],
        ["Levi ha curato anche il sindaco di Aliano.", "non si dice"]
      ],
      hunt: { label: "Tocá las partículas ne y ci", targets: ["ne", "ci"] } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
