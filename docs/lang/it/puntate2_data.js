/*
 * La segunda historia por entregas del italiano: Giacomo Matteotti, 1924, en
 * veinte episodios (semanas 8 a 26).  Todo lo que se cuenta está en las
 * fuentes de `src`; entre comillas van solo frases documentadas.  Lo que los
 * historiadores discuten (si Mussolini dio la orden, la pista del petróleo,
 * el hallazgo de la Quartarella) se cuenta como discutido.
 * Formato y control: python3 tools/lib/check_puntate.py it -v
 */
(function (root) {
  "use strict";

  root.PUNTATE2_DATA = {
    title: "Il posto vuoto",
    titleEs: "El lugar vacío",
    emoji: "🪑",
    blurb: "Roma, junio de 1924. De noche, una portera ve un auto negro que da vueltas con las luces apagadas, y en la cocina anotan la patente en un calendario. Al día siguiente, un vecino del barrio sale a pie y le dice a su mujer que vuelve para cenar.",
    names: "Roma Ester Domenico Mancini Tevere Pisanelli Giacomo Matteotti Mussolini Benito Velia Lungotevere Modigliani Renato Amilcare Palazzo Chigi Termini Milano Amerigo Dumini Cesare Rossi Mauro Del Giudice Ceka Aventino Filippo Turati Croce Benedetto Vico Flaminia Quartarella Ovidio Caratelli Trapani Fratta Bologna Ferrara Gargano Guglielmo Tancredi Marinelli Giuseppe Donati Emilio De Bono Popolo Mondo Nicodemo Vasto Farinacci Faggella Catania Sicilia Chieti Magno Pasquale Galliano Londra Sinclair Parigi Ritis Tisde Aristodemo Matteo Gian Carlo Camera Senato Parlamento Italia Costituzione",
    src: [
      ["Mauro Canali, «Matteotti, Giacomo», Dizionario Biografico degli Italiani (Treccani)", "https://www.treccani.it/enciclopedia/giacomo-matteotti_(Dizionario-Biografico)/"],
      ["Il Giaki e il Chini. Cronache della vita di Giacomo Matteotti e Velia Titta (Casa Museo Giacomo Matteotti, 2024)", "https://archivio.casamuseogiacomomatteotti.it/wp-content/uploads/2024/12/Il-Giaki-e-il-Chini.-Cronache-della-vita-di-Giacomo-Matteotti-e-Velia-Titta.pdf"],
      ["Museo Virtuale Matteotti: el crimen, las investigaciones, los procesos", "https://museovirtualematteotti.it/en/the-rooms/il-delitto-le-indagini-i-processi/"],
      ["Discurso de Matteotti en la Cámara, 30 de mayo de 1924 (versión taquigráfica)", "https://ansa.it/documents/1717067115203_Discorso.pdf"],
      ["Roberto Poggi, «Il delitto Matteotti» (Circolo Rosselli Milano)", "https://www.circolorossellimilano.org/MaterialePDF/il_delitto_matteotti.pdf"],
      ["Costantino De Robbio, «A margine del Processo Matteotti. La coerenza di un magistrato in tempo di regime» (Giustizia Insieme, 2024)", "https://giustiziainsieme.it/print/articolo_pdf?id=3108"],
      ["Universidad de Chieti, muestra por los cien años del proceso Matteotti: perfiles biográficos", "https://www.unich.it/sites/default/files/2026-03/profili_biografici.pdf"],
      ["Universidad de Chieti, la misma muestra: el contexto histórico (la instrucción, la denuncia de Donati, el proceso)", "https://www.unich.it/sites/default/files/2026-03/contesto_storico.pdf"],
      ["Discurso de Mussolini del 3 de enero de 1925 (Wikisource)", "https://it.wikisource.org/wiki/Italia_-_3_gennaio_1925,_Discorso_sul_delitto_Matteotti"],
      ["«La Camera ricorda Matteotti, il suo scranno non sarà più occupato», AGI, 30 de mayo de 2024", "https://www.agi.it/politica/news/2024-05-30/centenario-morte-matteotti-cerimonia-camera-26584997/"]
    ],
    episodes: [
      { id: "pu-11", week: 8, level: "A2", emoji: "🗓️", title: "Un'auto a fari spenti",
        tema: "sociología", grammar: "preguntas con chi, che cosa, dove, perché, quale",
        text: "Roma, lunedì 9 giugno 1924, di sera. Ester è la portiera di un palazzo in via Mancini, vicino al Tevere. A quest'ora la strada è buia e non c'è nessuno.\n\n" +
          "Ester nota un'auto nera ed elegante. Perché va così piano? E perché ha i fari spenti? L'auto passa, torna, resta ferma all'angolo. Ci sono anche tre uomini a piedi: vanno su e giù per la strada, fino al fiume. Chi sono? Che cosa cercano?\n\n" +
          "Nel quartiere i furti sono un problema serio, ed Ester ha paura dei ladri. Quando Domenico, il marito, torna dall'osteria, lei racconta tutto. Sono le undici di sera. Che cosa possono fare due portieri?\n\n" +
          "In cucina, al muro, c'è un calendario. I due scrivono un numero sul calendario: 55-12169. È la targa dell'auto.\n\n" +
          "È un gesto piccolo. Ma dove vanno davvero quegli uomini? E quale casa guardano?",
        gloss: { portiera: "portera, encargada de un edificio", buia: "oscura", nota: "nota, se da cuenta de", fari: "faros, luces del auto", spenti: "apagados", ferma: "quieta, parada", fiume: "río",
                 furti: "robos", ladri: "ladrones", portieri: "porteros", muro: "pared", targa: "patente (del auto)", gesto: "gesto", giù: "abajo (su e giù: de una punta a la otra)", fino: "hasta", quartiere: "barrio", osteria: "taberna" },
        questions: [
          ["¿Qué le llama la atención a Ester?", ["un auto lento y sin luces", "un auto rápido y sin patente", "un auto con la puerta abierta"], "un auto lento y sin luces"],
          ["¿Qué piensan los porteros que son esos hombres?", ["ladrones de casas", "policías de civil", "clientes de la taberna"], "ladrones de casas"],
          ["¿Qué hacen Ester y Domenico?", ["anotan la patente", "llaman a la policía", "hablan con los hombres"], "anotan la patente"]
        ],
        vf: [
          ["L'auto è nera ed elegante.", "vero"],
          ["I tre uomini restano sempre dentro l'auto.", "falso", "Ci sono anche tre uomini a piedi: vanno su e giù per la strada"],
          ["Domenico conosce uno dei tre uomini.", "non si dice"],
          ["Domenico è a casa tutta la sera.", "falso", "Domenico, il marito, torna dall'osteria"],
          ["Di sera in via Mancini c'è molta gente.", "falso", "A quest'ora la strada è buia e non c'è nessuno"]
        ],
        hunt: { label: "Tocá las palabras que abren las preguntas (chi, perché, dove…)", targets: ["perché", "chi", "che", "cosa", "dove", "quale"] },
        guess: { q: "¿Quién vive en la casa que miran esos hombres?", options: ["un banquero que guarda oro en su casa", "un testigo escondido de un gran robo", "un diputado que desafió al gobierno"], right: 2 },
        idea: { who: "Jane Jacobs", title: "Ojos en la calle",
          text: "En Muerte y vida de las grandes ciudades (1961), Jacobs sostuvo que la paz de una vereda no la garantiza sobre todo la policía, sino una red casi invisible de gente que mira: porteros, comerciantes, vecinos que se asoman. Nadie los nombra guardianes; cuidan la calle porque la sienten propia. Ester no sabe qué está viendo, pero sabe cómo es su calle cuando todo está bien, y esa noche algo no encaja." } },

      { id: "pu-12", week: 8, level: "A2", emoji: "🗳️", title: "Come votano gli italiani?",
        tema: "política", grammar: "preguntas y orden de la oración",
        text: "Chi abita lì vicino, in via Pisanelli? Giacomo Matteotti: trentanove anni, una moglie, tre figli piccoli. È un deputato socialista. Mussolini è già il capo del governo, ma in Italia c'è ancora un Parlamento.\n\n" +
          "Dieci giorni prima, il 30 maggio, Giacomo parla alla Camera. Il tema sono le elezioni di aprile, una grande vittoria dei fascisti. Ma come votano gli italiani? Lui porta i fatti: in molti paesi i fascisti controllano ogni voto, e c'è gente che vota dieci o venti volte.\n\n" +
          "I deputati fascisti gridano: «Non è vero!». Può continuare, dice il presidente, «ma prudentemente». E che cosa risponde Giacomo? «Io chiedo di parlare non prudentemente, né imprudentemente, ma parlamentarmente!»\n\n" +
          "Parla per oltre un'ora. Alla fine chiede una cosa enorme: annullare l'elezione della maggioranza.\n\n" +
          "Poi sorride ai compagni: adesso voi preparate il discorso per il mio funerale. È solo uno scherzo? Dieci giorni dopo, un'auto a fari spenti gira intorno a casa sua.",
        gloss: { capo: "jefe", gridano: "gritan", né: "ni", chiede: "pide", chiedo: "pido", maggioranza: "mayoría",
                 sorride: "sonríe", scherzo: "broma", fari: "faros, luces", spenti: "apagados", intorno: "alrededor", volte: "veces", fatti: "hechos", deputato: "diputado", deputati: "diputados", oltre: "más de", prudentemente: "con prudencia", parlamentarmente: "como se habla en un parlamento", funerale: "funeral", paesi: "pueblos" },
        questions: [
          ["¿Qué denuncia Matteotti sobre las elecciones?", ["que los fascistas controlaron los votos", "que los fascistas perdieron en los pueblos", "que el presidente contó mal los votos"], "que los fascistas controlaron los votos"],
          ["¿Qué pide al final de su discurso?", ["anular la elección de la mayoría", "anular la elección del presidente", "controlar otra vez los votos"], "anular la elección de la mayoría"],
          ["¿Qué les dice después a sus compañeros?", ["que preparen el discurso para su funeral", "que preparen la respuesta al presidente", "que preparen el discurso para la Cámara"], "que preparen el discurso para su funeral"]
        ],
        vf: [
          ["Matteotti parla per oltre un'ora.", "vero"],
          ["Per il presidente, Matteotti deve gridare.", "falso", "Può continuare, dice il presidente, «ma prudentemente»"],
          ["La moglie ascolta il discorso alla Camera.", "non si dice"],
          ["Matteotti ha tre bambini.", "vero"],
          ["Mussolini risponde al discorso di Matteotti.", "non si dice"]
        ],
        hunt: { label: "Tocá las palabras que abren las preguntas (chi, che, come…)", targets: ["chi", "come", "che", "cosa"], skip: ["che vota", "cosa enorme"] },
        prev: "De noche, dos porteros ven un auto negro que vigila una calle de Roma y anotan la patente en el calendario de la cocina.",
        guess: { q: "¿Qué hace Matteotti al día siguiente, el 10 de junio?", options: ["sale de su casa a pie y sin custodia", "sube a un tren a Viena con su familia", "duerme en la Cámara para estar a salvo"], right: 0 },
        idea: { who: "Norberto Bobbio", title: "Dos preguntas al poder",
          text: "Bobbio distinguió dos preguntas que se le pueden hacer a quien manda. Una es por la legitimidad: ¿con qué título tenés el poder? La otra es por la legalidad: ¿lo ejercés según las leyes? Mussolini contesta la primera con millones de votos. Matteotti va justo ahí: si la gente no pudo votar libremente, el título es falso. Por eso su discurso duele más que un insulto." } },

      { id: "pu-13", week: 9, level: "A2", emoji: "👒", title: "Senza cappello",
        tema: "historia", grammar: "preposiciones a, da, in",
        text: "Martedì 10 giugno, verso le quattro e mezza del pomeriggio. A Roma fa caldo. Giacomo esce di casa senza cappello, con dieci lire in tasca e una busta bianca sotto il braccio. Dentro ci sono delle carte: da giorni prepara un discorso sui conti dello Stato. Deve parlare domani, alla Camera.\n\n" +
          "Dice a Velia, sua moglie, che torna per cena, verso le sette e mezza. Velia guarda dalla finestra finché può. Giacomo saluta il carabiniere davanti al portone e va verso il fiume, a piedi, da solo.\n\n" +
          "Sul Lungotevere non c'è quasi nessuno. Due ragazzini giocano lì vicino. All'angolo, da due ore, c'è un'auto nera con le tendine chiuse. Ester e Domenico guardano da dietro le persiane: è l'auto del calendario. In quell'auto, con questo caldo, ci sono cinque uomini.\n\n" +
          "Giacomo attraversa la strada. Dall'auto scendono tre uomini e corrono verso di lui.",
        gloss: { tasca: "bolsillo", busta: "sobre", sotto: "debajo de", braccio: "brazo", carte: "papeles", conti: "cuentas", finché: "mientras, hasta donde", portone: "puerta de calle",
                 fiume: "río", quasi: "casi", ragazzini: "chicos", tendine: "cortinitas", chiuse: "cerradas", dietro: "detrás de", persiane: "persianas", scendono: "bajan", corrono: "corren" },
        questions: [
          ["¿Qué prepara Matteotti desde hace días?", ["un discurso sobre las cuentas del Estado", "un discurso sobre las elecciones de abril", "un artículo sobre los robos del barrio"], "un discurso sobre las cuentas del Estado"],
          ["¿Qué le promete a Velia?", ["que vuelve para cenar", "que vuelve en dos horas", "que la espera en la Cámara"], "que vuelve para cenar"],
          ["¿Por qué el auto les resulta conocido a los porteros?", ["es el que anotaron", "es el de un vecino", "es el de un carabinero"], "es el que anotaron"]
        ],
        vf: [
          ["Giacomo ha una busta bianca.", "vero"],
          ["Il carabiniere va con Giacomo fino al fiume.", "falso", "Giacomo saluta il carabiniere davanti al portone e va verso il fiume, a piedi, da solo."],
          ["Il cappello di Giacomo è nuovo.", "non si dice"],
          ["Giacomo vuole tornare prima delle otto.", "vero"],
          ["Nell'auto nera ci sono tre uomini.", "falso", "In quell'auto, con questo caldo, ci sono cinque uomini"]
        ],
        hunt: { label: "Tocá las preposiciones a, da, in (solas, sin artículo pegado)", targets: ["a", "da", "in"], neutral: ["dalla", "alla", "all'angolo", "dall'auto"] },
        prev: "En la Cámara, el diputado Matteotti denuncia el fraude y pide anular la elección de los fascistas; diez días después, un auto ronda su casa.",
        guess: { q: "¿Qué hace Velia cuando Giacomo no vuelve a cenar?", options: ["llama enseguida a la policía", "lo espera despierta toda la noche", "sale a buscarlo por el río"], right: 1 },
        idea: { who: "Luigi Einaudi", title: "Conocer para decidir",
          text: "Einaudi, economista y después presidente de Italia, tituló «Conocer para deliberar» una de sus Prédicas inútiles, de los años cincuenta. La idea es sencilla y exigente: antes de votar hay que saber. Los parlamentos nacieron, en buena parte, para revisar en qué gastaba el rey. Matteotti pertenece a esa familia de aburridos peligrosos: pasa las tardes en la biblioteca sumando números, y un número bien sumado puede hacer más daño que un grito." } },

      { id: "pu-14", week: 9, level: "A2", emoji: "🌹", title: "Petali di rosa",
        tema: "filosofía", grammar: "preposiciones simples y articuladas",
        text: "Le sette e mezza, le otto, le nove. Giacomo non torna. Velia aspetta un biglietto: quando fa tardi, a volte lui manda un biglietto a casa. Ma non arriva niente.\n\n" +
          "Velia resta sul balcone per ore, fino alle cinque di mattina. Di notte un vento caldo porta in camera dei petali di rosa secchi, dal giardino del piano di sopra. Per lei è un brutto segno.\n\n" +
          "Perché non chiama la polizia? In casa ci sono tre bambini piccoli, e Giacomo ha molti nemici: un passo sbagliato può essere un pericolo per lui.\n\n" +
          "La mattina dopo manda due lettere: una alla Camera e una al partito. Tutte e due sono per Giacomo. Nel pomeriggio, finalmente, scrive a un amico, il deputato Modigliani. Lui va subito da Velia e poi, verso le otto di sera, va alla polizia.\n\n" +
          "Da un giorno nessuno sa dov'è Giacomo Matteotti. Ma in via Mancini, in una cucina, c'è ancora un numero sul calendario.",
        gloss: { volte: "veces (a volte: a veces)", petali: "pétalos", rosa: "rosa", secchi: "secos", vento: "viento", segno: "señal", nemici: "enemigos", passo: "paso", sbagliato: "equivocado",
                 pericolo: "peligro", partito: "partido", tutte: "todas (tutte e due: las dos)", finalmente: "por fin", balcone: "balcón", niente: "nada" },
        questions: [
          ["¿Qué espera Velia esa noche?", ["un mensaje de Giacomo", "una carta del partido", "la visita de un amigo"], "un mensaje de Giacomo"],
          ["¿Por qué no avisa enseguida a la policía?", ["teme ponerlo en peligro", "espera una respuesta de la Cámara", "cree que está en lo de un amigo"], "teme ponerlo en peligro"],
          ["¿Qué hace Modigliani?", ["avisa a la policía", "escribe a la Cámara", "se queda con Velia"], "avisa a la policía"]
        ],
        vf: [
          ["Velia aspetta sul balcone fino alla mattina.", "vero"],
          ["Le due lettere di Velia sono per la polizia.", "falso", "La mattina dopo manda due lettere: una alla Camera e una al partito. Tutte e due sono per Giacomo."],
          ["Il giardino del piano di sopra è di un medico.", "non si dice"],
          ["Modigliani abita vicino a Velia.", "non si dice"],
          ["I bambini dormono nella camera della madre.", "non si dice"]
        ],
        hunt: { label: "Tocá las preposiciones con artículo pegado (alla, dal, sul…)", targets: ["sul", "alle", "dal", "del", "alla", "al", "nel"], neutral: ["dei"] },
        prev: "Matteotti sale a pie, sin sombrero y con un sobre bajo el brazo; en el Lungotevere, tres hombres bajan de un auto y corren hacia él.",
        guess: { q: "¿A nombre de quién está alquilado el auto negro?", options: ["de un ladrón conocido en el barrio", "de una embajada extranjera", "del director de un diario fascista"], right: 2 },
        idea: { who: "Roland Barthes", title: "El que espera",
          text: "En Fragmentos de un discurso amoroso (1977), Barthes describió la espera como una obra de teatro en varios actos: primero uno calcula la demora, después se enoja, después se angustia, y al final vive el duelo de alguien que tal vez solo perdió el tranvía. Lo que define al que ama, dice, es que espera. Velia recorre esos actos en un balcón, con una diferencia: ella sabe que su miedo tiene motivos." } },

      { id: "pu-15", week: 10, level: "A2", emoji: "🔢", title: "Cinque, cinque, uno, due…",
        tema: "sociología", grammar: "lo, la, li, gli: los que van con el verbo",
        text: "Giovedì 12 giugno la polizia cerca dei testimoni e li trova. Sono due ragazzini, Renato e Amilcare. Hanno dieci anni e giocano spesso sul Lungotevere.\n\n" +
          "I poliziotti li ascoltano. Tre uomini aggrediscono Giacomo, ma lui lotta e butta a terra un uomo. Un altro gli dà un pugno. Renato va vicino, e un uomo gli dà uno schiaffo: via di qui! Poi portano Giacomo verso l'auto e lo chiudono dentro. L'auto parte, e il clacson copre le grida.\n\n" +
          "Chi è l'uomo dello schiaffo? Renato non lo conosce, ma ricorda bene la sua faccia.\n\n" +
          "Dalla finestra del suo studio, un avvocato vede l'auto e scrive il numero: 55-12169. Anche Ester e Domenico hanno un numero. Lo leggono sul calendario: è uguale.\n\n" +
          "La sera la polizia trova l'auto. I vetri sono rotti e dentro c'è sangue. Un garage la affitta ai clienti. E chi è il cliente di questi giorni? Il direttore di un giornale fascista.",
        gloss: { testimoni: "testigos", aggrediscono: "agreden", lotta: "pelea, lucha", butta: "tira", pugno: "trompada", schiaffo: "cachetada", grida: "gritos", clacson: "bocina", copre: "tapa",
                 ragazzini: "chicos", vetri: "vidrios", rotti: "rotos", sangue: "sangre", affitta: "alquila", uguale: "igual", studio: "estudio, oficina" },
        questions: [
          ["¿Qué le pasa a Renato cuando se acerca?", ["un hombre le pega", "un hombre lo sube al auto", "un hombre le da un sobre"], "un hombre le pega"],
          ["¿Qué tienen en común el abogado y los porteros?", ["anotaron el mismo número", "conocen a los cinco hombres", "trabajan en el mismo garage"], "anotaron el mismo número"],
          ["¿Quién es el cliente que alquiló el auto?", ["el director de un diario", "el dueño de un garage", "el jefe de la policía"], "el director de un diario"]
        ],
        vf: [
          ["Giacomo lotta contro gli uomini.", "vero"],
          ["Il numero dei portieri è diverso dal numero dell'avvocato.", "falso", "Lo leggono sul calendario: è uguale"],
          ["Amilcare va a scuola in via Pisanelli.", "non si dice"],
          ["Renato ricorda la faccia di un uomo.", "vero"],
          ["I due ragazzini hanno la stessa età.", "vero"]
        ],
        hunt: { label: "Tocá los pronombres lo, li, gli, la (los que reemplazan a alguien o algo)", targets: ["li", "lo", "gli", "la"], skip: ["la polizia", "la sua", "la sera"] },
        prev: "Velia espera toda la noche en el balcón; al día siguiente, un amigo diputado denuncia que Giacomo Matteotti desapareció.",
        guess: { q: "¿A quién va a ver Velia para pedirle noticias?", options: ["al rey, en su palacio", "al papa, en el Vaticano", "a Mussolini, en su despacho"], right: 2 },
        idea: { who: "Darley y Latané", title: "¿Quién avisa?",
          text: "En 1968, los psicólogos John Darley y Bibb Latané hicieron creer a unos estudiantes que alguien se descomponía en la pieza de al lado. Quien creía ser el único que lo oía casi siempre pedía ayuda; quien pensaba que había otros escuchando, muchas menos veces. La responsabilidad, repartida, se diluye. Por eso valen tanto un abogado que anota, dos porteros con un calendario y un chico que no se calla: ninguno le dejó la tarea a otro." } },

      { id: "pu-16", week: 10, level: "A2", emoji: "🧵", title: "Un filo di speranza",
        tema: "filosofía", grammar: "lo, la, le con el verbo; lei, lui sueltos",
        text: "A metà giugno Velia va a Palazzo Chigi. Vuole vedere Mussolini, e lui la riceve. Il colloquio è breve, in piedi.\n\n" +
          "Velia non lo prega. Gli fa poche domande, fredde e sicure. Mussolini le risponde: «Un filo di speranza c'è». Anni dopo, in una lettera, Velia ricorda ancora quelle parole e quell'uomo. Secondo lei, in quella stanza, l'uomo che ha paura è lui.\n\n" +
          "Fuori c'è una macchina del governo: può portarla a casa. Velia non la vuole e prende un taxi.\n\n" +
          "Il 13 giugno, in Parlamento, Mussolini parla del delitto con orrore: solo un suo nemico, dice, può pensare una cosa così diabolica.\n\n" +
          "Ma il suo segretario racconta poi un'altra storia. La mattina dell'11 giugno, quando Velia aspetta ancora notizie, un uomo gli dà una busta per Mussolini. Il segretario la porta al capo, e lui la apre. Dentro c'è il passaporto di Giacomo.",
        gloss: { metà: "mediados (a metà)", filo: "hilo", speranza: "esperanza", colloquio: "conversación, entrevista", piedi: "de pie (in piedi)", prega: "ruega, suplica", stanza: "habitación", delitto: "crimen",
                 orrore: "horror", nemico: "enemigo", diabolica: "diabólica", busta: "sobre", capo: "jefe", macchina: "auto", passaporto: "pasaporte", fredde: "frías" },
        questions: [
          ["¿Cómo se comporta Velia delante de Mussolini?", ["pregunta con frialdad", "suplica en voz baja", "acusa en voz alta"], "pregunta con frialdad"],
          ["¿Por qué toma un taxi?", ["no quiere el auto del gobierno", "no encuentra el auto del gobierno", "no quiere volver a su casa"], "no quiere el auto del gobierno"],
          ["Según el secretario, ¿qué había en el sobre?", ["el pasaporte de Giacomo", "el discurso de Giacomo", "una carta de Velia"], "el pasaporte de Giacomo"]
        ],
        vf: [
          ["Il colloquio di Velia con Mussolini è breve.", "vero"],
          ["Velia torna a casa con la macchina del governo.", "falso", "Velia non la vuole e prende un taxi"],
          ["Mussolini scrive una lettera ai figli di Velia.", "non si dice"],
          ["Il segretario apre la busta.", "falso", "Il segretario la porta al capo, e lui la apre"],
          ["Velia porta i figli a Palazzo Chigi.", "non si dice"]
        ],
        hunt: { label: "Tocá los pronombres de objeto (la, lo, gli, le y los pegados al infinitivo)", targets: ["la", "lo", "gli", "le", "portarla"], skip: ["la mattina"], neutral: ["lei", "lui"] },
        prev: "Dos chicos cuentan el secuestro, y la patente del calendario lleva al director de un diario amigo de Mussolini.",
        guess: { q: "¿Con quién trabaja el jefe de los cinco hombres?", options: ["con la oficina de prensa de Mussolini", "con los enemigos secretos de Mussolini", "con una banda de ladrones del puerto"], right: 0 },
        idea: { who: "Hannah Arendt", title: "Los hechos son frágiles",
          text: "En «Verdad y política» (1967), Arendt separó dos clases de verdad. Una demostración se puede rehacer mañana; un hecho, si se borra, puede perderse para siempre, porque depende de testigos y de papeles. Por eso el poder no suele discutir los hechos incómodos: los tapa o los convierte en una opinión más. Un pasaporte en un sobre es una de esas cosas chicas y tercas contra las que una frase amable no puede nada." } },

      { id: "pu-17", week: 11, level: "A2", emoji: "🧳", title: "La valigia",
        tema: "política", grammar: "passato prossimo",
        text: "Torniamo alla notte del 12 giugno. Alla stazione Termini un uomo è salito sul treno per Milano. Poi ha visto i poliziotti ed è sceso, ma loro lo hanno fermato. Nella sua valigia hanno trovato dei pantaloni sporchi di sangue: sono i pantaloni di Giacomo.\n\n" +
          "L'uomo è Amerigo Dumini. Non è un semplice ladro. Lavora con Cesare Rossi, il capo dell'ufficio stampa di Mussolini.\n\n" +
          "In poche settimane la polizia ha preso quasi tutta la banda. Un giudice, Mauro Del Giudice, è andato in carcere e ha fatto domande agli uomini di Dumini. Così è venuta fuori una parola: Ceka. È una squadra segreta, nata per picchiare i nemici del governo.\n\n" +
          "Mussolini ha mandato via Rossi, e Rossi ha capito: adesso il colpevole è lui. Il 22 giugno è andato da solo al carcere. Prima, però, ha scritto alcune pagine. E in quelle pagine c'è il nome di Mussolini.",
        gloss: { torniamo: "volvamos", sporchi: "sucios", sangue: "sangre", ladro: "ladrón", capo: "jefe", stampa: "prensa", banda: "banda", giudice: "juez", carcere: "cárcel", squadra: "grupo, brigada",
                 picchiare: "golpear", nemici: "enemigos", colpevole: "culpable", pantaloni: "pantalones", poliziotti: "policías", preso: "agarrado (ha preso: agarró)", nata: "nacida, creada" },
        questions: [
          ["¿Qué encuentran en la valija de Dumini?", ["ropa de Giacomo con sangre", "papeles de Giacomo con sangre", "un pasaporte con otro nombre"], "ropa de Giacomo con sangre"],
          ["¿Qué es la Ceka?", ["un grupo que golpea a opositores", "un grupo que vigila a los jueces", "una oficina de prensa fascista"], "un grupo que golpea a opositores"],
          ["¿Qué entiende Rossi cuando Mussolini lo echa?", ["que le van a echar la culpa", "que lo van a nombrar jefe", "que le van a robar las páginas"], "que le van a echar la culpa"]
        ],
        vf: [
          ["Dumini è salito sul treno, ma non è partito per Milano.", "vero"],
          ["La polizia ha portato Rossi in carcere con la forza.", "falso", "Il 22 giugno è andato da solo al carcere"],
          ["La madre di Dumini è andata alla stazione.", "non si dice"],
          ["La Ceka è un giornale del governo.", "falso", "È una squadra segreta"],
          ["Cesare Rossi è un poliziotto.", "falso", "Cesare Rossi, il capo dell'ufficio stampa di Mussolini"]
        ],
        hunt: { label: "Tocá los participios del passato prossimo", targets: ["salito", "visto", "sceso", "fermato", "trovato", "preso", "andato", "fatto", "venuta", "mandato", "capito", "scritto"], neutral: ["nata"] },
        prev: "Mussolini le dice a Velia que hay «un hilo de esperanza»; según su secretario, ya había recibido el pasaporte de Giacomo.",
        guess: { q: "¿Qué hacen los diputados de la oposición?", options: ["entran al gobierno para vigilarlo", "dejan de entrar a la Cámara", "forman su propia brigada armada"], right: 1 },
        idea: { who: "Max Weber", title: "¿De quién es la fuerza?",
          text: "En La política como vocación (1919), Weber definió al Estado por un rasgo: reclama con éxito, dentro de un territorio, el monopolio de la violencia legítima. La policía detiene, el juez condena; los demás, no. Por eso la Ceka es tan rara. El gobierno ya tiene policías y cárceles, y aun así arma una brigada en las sombras: justamente porque quiere hacer cosas que ninguna ley le permite firmar." } },

      { id: "pu-18", week: 11, level: "A2", emoji: "🏛️", title: "Garofani rossi",
        tema: "política", grammar: "passato prossimo con essere y avere",
        text: "Sul Lungotevere qualcuno ha disegnato per terra una croce nera. Poi sono arrivati i garofani rossi, uno dopo l'altro. La polizia ha cercato di fermare la gente, ma i fiori sono tornati ogni giorno, per settimane.\n\n" +
          "Dopo la messa per Giacomo, in piazza del Popolo, duecento persone sono rimaste intorno a Velia. Qualcuno ha promesso vendetta. Lei ha alzato le braccia. «Vendetta no», ha risposto. E ha pregato in ginocchio, lì sulla piazza.\n\n" +
          "Il 27 giugno i deputati dell'opposizione hanno preso una decisione. Non entrano più in aula: prima il governo deve dire la verità. Questa protesta ha un nome: «Aventino», come il colle dell'antica Roma. Secondo gli antichi, tanti secoli fa il popolo è uscito dalla città per protesta, ed è andato lì. Senza il popolo, i potenti non governano nessuno.\n\n" +
          "Adesso in aula ci sono molti posti vuoti, e tutti guardano una persona sola. Il re può mandare via Mussolini. Basta una firma.",
        gloss: { disegnato: "dibujado", croce: "cruz", garofani: "claveles", promesso: "prometido", vendetta: "venganza", alzato: "levantado", braccia: "brazos", pregato: "rezado", ginocchio: "de rodillas (in ginocchio)",
                 aula: "sala de sesiones", colle: "colina", potenti: "poderosos", governano: "gobiernan", vuoti: "vacíos", secoli: "siglos", deputati: "diputados", opposizione: "oposición", intorno: "alrededor", messa: "misa", settimane: "semanas" },
        questions: [
          ["¿Qué hace la gente en el lugar del secuestro?", ["lleva claveles rojos", "dibuja claveles rojos", "borra una cruz negra"], "lleva claveles rojos"],
          ["¿Qué contesta Velia cuando piden venganza?", ["que no, y se pone a rezar", "que no, y se va de la plaza", "que sí, pero más adelante"], "que no, y se pone a rezar"],
          ["¿Qué condición ponen los diputados para volver?", ["que el gobierno diga la verdad", "que el rey firme una ley nueva", "que Velia pueda entrar al aula"], "que el gobierno diga la verdad"]
        ],
        vf: [
          ["I fiori sono tornati ogni giorno.", "vero"],
          ["Il 27 giugno i deputati dell'opposizione sono tornati in aula.", "falso", "Non entrano più in aula"],
          ["Ester ha portato un garofano sul Lungotevere.", "non si dice"],
          ["Velia non vuole vendetta.", "vero"],
          ["Il re ha ricevuto i deputati dell'opposizione.", "non si dice"]
        ],
        hunt: { label: "Tocá los participios que van con essere (arrivati, tornati…)", targets: ["arrivati", "tornati", "rimaste", "uscito", "andato"] },
        prev: "En la valija de Dumini aparece ropa con sangre; el jefe de prensa de Mussolini se entrega, pero antes deja escritas unas páginas.",
        guess: { q: "¿Qué hace el rey?", options: ["echa a Mussolini con un decreto", "se calla y deja todo como está", "se va de Roma con su familia"], right: 1 },
        idea: { who: "Albert Hirschman", title: "Irse o hablar",
          text: "En Salida, voz y lealtad (1970), Hirschman pensó qué hacemos cuando una institución se arruina: irnos, protestar desde adentro o aguantar por lealtad. Irse es una señal fuerte, pero tiene un costo: el que se va ya no puede levantar la voz donde se decide. Los del Aventino querían que su ausencia gritara. Todo dependía de que alguien, afuera, la escuchara." } },

      { id: "pu-19", week: 12, level: "A2", emoji: "🧥", title: "Cercate nel lago",
        tema: "historia", grammar: "reflexivos e imperativo",
        text: "Il re non si muove. Riceve Mussolini, lo saluta e tace. Il Senato vota: 225 sì al governo, e c'è anche il sì del filosofo Benedetto Croce. A luglio un decreto mette la museruola ai giornali. Mussolini chiude la Camera per una lunga vacanza.\n\n" +
          "Ma dov'è Giacomo? Le voci si moltiplicano. Cercate nel lago di Vico, dice qualcuno. I giudici si mettono in viaggio, gli uomini cercano per giorni: niente. È una falsa pista.\n\n" +
          "Velia ha una paura precisa: forse non può neanche seppellire suo marito. Ogni notte, a mezzanotte, scende da sola sul Lungotevere, si mette in ginocchio e prega. Gli amici la seguono, ma si fermano lontano.\n\n" +
          "Così passa luglio. Poi, a metà agosto, un operaio lavora lungo la via Flaminia, fuori Roma. In un canale per l'acqua vede qualcosa e si ferma. È una giacca. È sporca di sangue, e non ha una manica.",
        gloss: { muove: "se mueve (si muove)", tace: "se calla", museruola: "bozal", voci: "rumores", pista: "pista", seppellire: "enterrar", ginocchio: "de rodillas (in ginocchio)", prega: "reza",
                 operaio: "obrero", canale: "canal", giacca: "saco, chaqueta", sporca: "sucia", sangue: "sangre", manica: "manga", lago: "lago", neanche: "ni siquiera", metà: "mediados (a metà)", moltiplicano: "se multiplican (si moltiplicano)" },
        questions: [
          ["¿Qué hace el rey con Mussolini?", ["lo recibe y se calla", "lo recibe y lo reprende", "lo saluda y le da su voto"], "lo recibe y se calla"],
          ["¿Qué encuentran en el lago?", ["nada, la pista es falsa", "una chaqueta con sangre", "la manga de una chaqueta"], "nada, la pista es falsa"],
          ["¿Qué hace Velia a medianoche?", ["reza donde lo secuestraron", "busca a orillas del lago", "se reúne con los amigos"], "reza donde lo secuestraron"]
        ],
        vf: [
          ["Gli amici di Velia si fermano lontano da lei.", "vero"],
          ["Benedetto Croce vota contro il governo.", "falso", "c'è anche il sì del filosofo Benedetto Croce"],
          ["L'operaio si mette la giacca.", "non si dice"],
          ["Velia ha chiesto aiuto al re.", "non si dice"],
          ["L'operaio abita vicino alla via Flaminia.", "non si dice"]
        ],
        hunt: { label: "Tocá los verbos reflexivos (el verbo, sin el si) y el imperativo", targets: ["muove", "moltiplicano", "cercate", "mettono", "mette", "fermano", "ferma"], skip: ["mette la"] },
        prev: "La oposición deja la Cámara y espera que el rey eche a Mussolini; en el Lungotevere, la gente llena de claveles el lugar del secuestro.",
        guess: { q: "¿Qué tiene de raro la chaqueta?", options: ["es de otro hombre, más bajo que Giacomo", "tiene una carta de Mussolini en el bolsillo", "está muy bien para llevar dos meses ahí"], right: 2 },
        idea: { who: "Pauline Boss", title: "Duelo sin cuerpo",
          text: "En los años setenta, estudiando a familias de soldados desaparecidos en Vietnam, la investigadora Pauline Boss le puso nombre a una pena distinta: la pérdida ambigua. Sin cuerpo y sin certeza, la esperanza traba el duelo y el duelo parece una traición a la esperanza. No es una debilidad de quien espera, decía: es la situación la que enferma. En la Argentina no hace falta explicarlo mucho." } },

      { id: "pu-20", week: 12, level: "A2", emoji: "🐕", title: "Il cane si ferma",
        tema: "filosofía", grammar: "reflexivos e imperativo",
        text: "Velia riconosce la giacca: è di Giacomo.\n\n" +
          "Il 16 agosto un carabiniere in vacanza, Ovidio Caratelli, cammina con il cane Trapani nel bosco della Quartarella, a venti chilometri da Roma. A un certo punto il cane si agita. Caratelli si ferma e infila un bastone nella terra. Lì sotto c'è Giacomo.\n\n" +
          "Eppure qualcosa non torna. La giacca è in ottimo stato: come può essere lì da due mesi? E perché tutto viene fuori adesso, con la Camera chiusa e gli italiani al mare? Forse qualcuno sa da sempre dov'è il corpo. I giudici lo sospettano, ma non riescono a provarlo.\n\n" +
          "Il governo ha fretta: un treno, subito, per Fratta, il paese di Giacomo. Velia passa la notte senza dormire, poi si decide: niente funerale a Roma. Aspetta, le dice il vecchio amico Turati, non partire: Roma vuole salutare Giacomo. Ma lei teme altri scontri e altre vedove.\n\n" +
          "Al ministro, però, scrive una lettera. C'è una condizione.",
        gloss: { paese: "pueblo", infila: "clava, mete", bosco: "bosque", bastone: "palo, bastón", agita: "se pone inquieto (si agita)", eppure: "y sin embargo", torna: "cierra, cuadra (non torna)", ottimo: "muy buen", corpo: "cuerpo", sospettano: "sospechan",
                 fretta: "apuro", teme: "teme", scontri: "choques, enfrentamientos", vedove: "viudas", cane: "perro", riconosce: "reconoce", riescono: "logran", provarlo: "probarlo", giacca: "saco, chaqueta", sotto: "abajo" },
        questions: [
          ["¿Por qué los jueces desconfían del hallazgo?", ["la chaqueta está en buen estado", "la chaqueta no es la de Giacomo", "el perro va directo hasta el lugar"], "la chaqueta está en buen estado"],
          ["¿Qué le pide Turati a Velia?", ["que Roma pueda despedir a Giacomo", "que Roma no se entere de la fecha", "que el funeral se haga en Fratta"], "que Roma pueda despedir a Giacomo"],
          ["¿Por qué Velia no quiere un funeral en Roma?", ["teme que haya más muertos", "teme que no vaya nadie", "tiene apuro por volver"], "teme que haya más muertos"]
        ],
        vf: [
          ["Il cane Trapani si agita nel bosco.", "vero"],
          ["I giudici riescono a provare i loro sospetti.", "falso", "I giudici lo sospettano, ma non riescono a provarlo."],
          ["Caratelli conosce Giacomo da molti anni.", "non si dice"],
          ["Per i giudici, forse qualcuno conosce già quel posto.", "vero"],
          ["Caratelli è nel bosco per lavoro.", "falso", "un carabiniere in vacanza"]
        ],
        hunt: { label: "Tocá los verbos reflexivos (sin el si) y los imperativos", targets: ["agita", "ferma", "aspetta", "partire", "decide"] },
        prev: "Después de un verano de pistas falsas, un obrero encuentra en un canal una chaqueta con sangre y sin una manga.",
        guess: { q: "¿Qué condición pone Velia en la carta?", options: ["que no aparezca ninguna camisa negra", "que Mussolini vaya y pida perdón", "que el gobierno pague todo el viaje"], right: 0 },
        idea: { who: "Hegel", title: "Antígona tiene razón, y Creonte también",
          text: "En la tragedia de Sófocles, Antígona quiere enterrar a su hermano y el rey lo prohíbe en nombre de la ciudad. Hegel la leyó así: no chocan el bien y el mal, chocan dos deberes verdaderos, el de la familia y el de la comunidad, y cada uno es ciego para el otro. Velia y Turati no son enemigos. Pero un mismo muerto puede ser, a la vez, un marido y un símbolo." } },

      { id: "pu-21", week: 13, level: "A2", emoji: "🚂", title: "Nessuna camicia nera",
        tema: "sociología", grammar: "repaso: passato prossimo, pronombres, imperativo",
        text: "Le camicie nere sono la divisa dei fascisti. Velia non le vuole vedere: né sul treno, né al cimitero. «Voglio viaggiare come semplice cittadina italiana», ha scritto al ministro. Niente carrozze speciali, niente favori.\n\n" +
          "Il treno è partito di sera, quasi di nascosto. Velia, però, non è salita: è arrivata a Fratta il giorno dopo. Alla stazione di Bologna i fascisti hanno circondato il treno, con insulti e minacce. Ma la mattina dopo, nella piccola stazione di Fratta, gli amici hanno preso la bara a braccia e l'hanno portata a casa.\n\n" +
          "Al funerale sono venute circa diecimila persone. Da Ferrara mille operai sono arrivati in bicicletta. Al cimitero i carabinieri hanno chiuso l'entrata, e i contadini hanno saltato il muro. Vendetta!, ha gridato qualcuno. Andate a casa, ha risposto Velia.\n\n" +
          "Per il governo la storia finisce qui, sotto i fiori. Ma a Roma, su un tavolo, le carte continuano a crescere. E un vecchio giudice le legge una per una.",
        gloss: { divisa: "uniforme", cittadina: "ciudadana", carrozze: "vagones", nascosto: "a escondidas (di nascosto)", circondato: "rodeado", insulti: "insultos", minacce: "amenazas", bara: "ataúd", braccia: "brazos (a braccia: a pulso)", operai: "obreros",
                 contadini: "campesinos", saltato: "saltado", muro: "muro", vendetta: "venganza", gridato: "gritado", crescere: "crecer", giudice: "juez", cimitero: "cementerio", carte: "papeles", camicie: "camisas" },
        questions: [
          ["¿Cómo quiere viajar Velia?", ["como una ciudadana cualquiera", "como la viuda de un ministro", "como invitada del gobierno"], "como una ciudadana cualquiera"],
          ["¿Qué pasa en la estación de Bolonia?", ["los fascistas rodean el tren", "los obreros rodean el tren", "los amigos bajan el ataúd"], "los fascistas rodean el tren"],
          ["¿Qué hacen los campesinos en el cementerio?", ["saltan el muro para entrar", "piden permiso para entrar", "se quedan del otro lado"], "saltan el muro para entrar"]
        ],
        vf: [
          ["Mille operai sono arrivati in bicicletta.", "vero"],
          ["Velia ha chiesto una carrozza speciale.", "falso", "Niente carrozze speciali, niente favori"],
          ["Turati ha parlato al cimitero di Fratta.", "non si dice"],
          ["Velia non è partita con il treno di Giacomo.", "vero"],
          ["Anche al cimitero Velia ha detto di no alla vendetta.", "vero"]
        ],
        hunt: { label: "Tocá los participios del passato prossimo", targets: ["scritto", "partito", "salita", "arrivata", "circondato", "preso", "portata", "venute", "arrivati", "chiuso", "saltato", "gridato", "risposto"], neutral: ["nascosto"] },
        prev: "Un carabinero y su perro encuentran el cuerpo en un bosque; Velia acepta llevarlo a su pueblo, pero le pone una condición al ministro.",
        guess: { q: "¿Qué descubre el juez cuando sigue la plata?", options: ["que una embajada mandó un cheque", "que nadie pagó nada: fue solo odio", "que el partido fascista pagó el hotel"], right: 2 },
        idea: { who: "Émile Durkheim", title: "Llorar en grupo",
          text: "En Las formas elementales de la vida religiosa (1912), Durkheim notó que un funeral no es solo una suma de tristezas privadas. Cuando un grupo pierde a uno de los suyos, se junta, canta, camina, y en ese movimiento vuelve a sentirse grupo. El rito no consuela con ideas, consuela con cuerpos que hacen lo mismo a la vez. Mil bicicletas en la ruta a Fratta dicen lo que ningún diario puede escribir." } },

      { id: "pu-22", week: 14, level: "A2", emoji: "📂", title: "Al giudice non basta",
        tema: "política", grammar: "verbos como piacere: bastare, mancare, servire, sembrare",
        text: "Mauro Del Giudice ha sessantasette anni e viene da un paese del Gargano, sul mare. Con lui lavora un altro magistrato, Guglielmo Tancredi.\n\n" +
          "Il governo ha già i suoi colpevoli: cinque uomini violenti, in carcere. Ma al giudice non bastano. Gli serve una risposta più difficile: chi ha dato l'ordine?\n\n" +
          "Così i due hanno seguito i soldi. Chi ha pagato l'albergo e i pranzi di Dumini e dei suoi amici? Il partito fascista. Al giudice questo non è piaciuto per niente, e ha bloccato tre milioni di lire del partito. Anche in carcere, del resto, a Dumini non manca niente: il partito gli paga il ristorante, i vestiti e le sigarette.\n\n" +
          "A ottobre Dumini ha raccontato la sua storia. Ha deciso tutto da solo, dice, e Giacomo è morto per un malore improvviso. Ai due magistrati non è sembrata vera: la giacca parla di un colpo di coltello.\n\n" +
          "A novembre l'inchiesta è quasi finita: quarantaquattro fascicoli. In carcere ci sono già due uomini di fiducia di Mussolini, Rossi e Marinelli. Manca un nome solo, ma un giudice non può arrestare il capo del governo.\n\n" +
          "Al giudice restano poche settimane di lavoro. Poi, il 6 dicembre, un giornalista spedisce una lettera al Senato.",
        gloss: { colpevoli: "culpables", carcere: "cárcel", serve: "hace falta (gli serve)", manca: "falta", malore: "descompostura", improvviso: "repentino", colpo: "golpe, puñalada (colpo di coltello)", coltello: "cuchillo",
                 inchiesta: "investigación", fascicoli: "expedientes, carpetas", fiducia: "confianza", arrestare: "detener", capo: "jefe", spedisce: "manda", bloccato: "congelado, bloqueado", giudice: "juez", magistrato: "magistrado, funcionario judicial", magistrati: "magistrados", resto: "por otra parte (del resto)", giacca: "saco, chaqueta" },
        questions: [
          ["¿Qué quiere saber el juez, además de quién mató a Giacomo?", ["quién dio la orden", "quién vendió el auto", "quién vendió el cuchillo"], "quién dio la orden"],
          ["¿Por qué bloquea la plata del partido fascista?", ["pagaba los gastos de los presos", "pagaba los gastos de los jueces", "pagaba la campaña de los diarios"], "pagaba los gastos de los presos"],
          ["¿Por qué no le creen a Dumini?", ["la chaqueta muestra una puñalada", "la chaqueta no tiene ninguna marca", "el médico habla de un infarto"], "la chaqueta muestra una puñalada"]
        ],
        vf: [
          ["In carcere a Dumini non manca niente.", "vero"],
          ["Il giudice crede alla storia di Dumini.", "falso", "Ai due magistrati non è sembrata vera"],
          ["A Tancredi piace molto il mare.", "non si dice"],
          ["Il partito ha pagato solo l'albergo.", "falso", "il partito gli paga il ristorante, i vestiti e le sigarette"],
          ["Marinelli ha parlato con il giudice.", "non si dice"]
        ],
        hunt: { label: "Tocá los verbos que funcionan como piacere (bastano, serve, manca…)", targets: ["bastano", "serve", "manca", "piaciuto", "sembrata", "restano"] },
        prev: "Diez mil personas despiden a Giacomo en su pueblo, sin una sola camisa negra; en Roma, un viejo juez sigue leyendo.",
        guess: { q: "¿Para qué escribe el periodista al Senado?", options: ["para acusar al ex jefe de la policía", "para defender el buen nombre de Mussolini", "para contar un secreto de la familia"], right: 0 },
        idea: { who: "Montesquieu", title: "Que el poder frene al poder",
          text: "En El espíritu de las leyes (1748), Montesquieu partió de una observación poco optimista: todo el que tiene poder tiende a abusar de él, y sigue hasta que encuentra un límite. La solución no es buscar gobernantes buenos, sino disponer las cosas para que un poder frene a otro. Si quien hace las leyes o las ejecuta también juzga, no hay libertad. Un juez de sesenta y siete años con cuarenta y cuatro carpetas es ese freno, en persona." } },

      { id: "pu-23", week: 15, level: "A2", emoji: "📰", title: "Un uomo onesto",
        tema: "sociología", grammar: "imperfetto y passato prossimo",
        text: "Giuseppe Donati dirigeva Il Popolo, un giornale cattolico. Era un uomo onesto e coraggioso, ma aveva un dubbio: i giudici volevano davvero arrivare in alto? Secondo lui, no.\n\n" +
          "Così ha deciso di fare da solo. Il 6 dicembre 1924 ha accusato davanti al Senato l'ex capo della polizia, Emilio De Bono: aiutava la squadra di Dumini, diceva, e nascondeva le prove. Donati voleva aiutare la verità.\n\n" +
          "Ma De Bono era senatore, e per legge solo il Senato poteva giudicare un senatore. Del Giudice, a un passo dalla fine, ha dovuto consegnare le sue carte. Mentre lui aspettava, i senatori leggevano. Molti dovevano il posto a Mussolini. Passavano i mesi, e i segreti dell'inchiesta non erano più segreti.\n\n" +
          "Da vecchio, Del Giudice ha scritto che quella denuncia è stata la causa principale del disastro. E la denuncia veniva da un amico della verità.\n\n" +
          "Ma già prima di Capodanno c'era posto per un colpo di scena. Il 27 dicembre gli italiani hanno aperto Il Mondo, un giornale dell'opposizione. C'erano le pagine di Cesare Rossi, scritte a giugno, prima del carcere. L'uomo che lavorava accanto a Mussolini adesso parlava.",
        gloss: { capo: "jefe", squadra: "brigada, banda", nascondeva: "escondía", prove: "pruebas", giudicare: "juzgar", accusato: "acusado", senatore: "senador", senatori: "senadores", opposizione: "oposición", colpo: "golpe (colpo di scena: giro inesperado)", capodanno: "Año Nuevo", consegnare: "entregar", dovevano: "debían", inchiesta: "investigación",
                 accanto: "al lado de", carcere: "cárcel", coraggioso: "valiente", alto: "alto (in alto: arriba)", giudici: "jueces", carte: "papeles" },
        questions: [
          ["¿Por qué Donati actúa por su cuenta?", ["desconfía de los jueces", "desconfía de los senadores", "se lo pide Del Giudice"], "desconfía de los jueces"],
          ["¿Por qué el juez tiene que entregar sus papeles?", ["a un senador lo juzga el Senado", "a un policía lo juzga el Senado", "a un senador lo juzga el gobierno"], "a un senador lo juzga el Senado"],
          ["¿Qué aparece en el diario el 27 de diciembre?", ["lo que Rossi escribió en junio", "lo que Rossi escribió en la cárcel", "lo que De Bono dijo al Senado"], "lo que Rossi escribió en junio"]
        ],
        vf: [
          ["Donati dirigeva un giornale cattolico.", "vero"],
          ["I senatori hanno restituito le carte in pochi giorni.", "falso", "Passavano i mesi, e i segreti dell'inchiesta non erano più segreti"],
          ["Donati conosceva Velia da bambino.", "non si dice"],
          ["Donati e Del Giudice si conoscevano bene.", "non si dice"],
          ["Anche De Bono ha letto le pagine di Rossi.", "non si dice"]
        ],
        hunt: { label: "Tocá los verbos en imperfetto", targets: ["dirigeva", "era", "aveva", "volevano", "aiutava", "diceva", "nascondeva", "voleva", "poteva", "aspettava", "leggevano", "dovevano", "passavano", "erano", "veniva", "c'erano", "lavorava", "parlava"] },
        prev: "El juez Del Giudice descubre que el partido fascista les pagaba los gastos a los acusados y está por terminar; un periodista escribe al Senado.",
        guess: { q: "¿Qué dicen las páginas de Rossi?", options: ["que Giacomo murió por accidente", "que detrás de la violencia estaba Mussolini", "que los culpables son los socialistas"], right: 1 },
        idea: { who: "Robert K. Merton", title: "Sin querer",
          text: "En 1936, el sociólogo Robert Merton publicó un artículo sobre las consecuencias no buscadas de las acciones que sí tienen un propósito. Uno calcula mal, no sabe algo o está tan seguro de su causa que no mira alrededor, y el resultado sale al revés. No hace falta mala fe. Donati quería empujar la puerta de la justicia y, con toda su honestidad, la cerró. Las buenas intenciones no vienen con garantía." } },

      { id: "pu-24", week: 16, level: "A2", emoji: "🎄", title: "C'è qualcuno?",
        tema: "historia", grammar: "reflexivos en pasado y trapassato prossimo",
        text: "Che cosa aveva scritto Rossi? Che dietro le violenze c'era Mussolini. La squadra segreta non si era mossa da sola: anche altre volte, secondo lui, il capo aveva voluto quelle aggressioni. Rossi conosceva bene la macchina, perché ci aveva lavorato dentro.\n\n" +
          "Bisognava credergli? Rossi era accusato e si difendeva. Per questo gli storici usano le sue pagine con prudenza. Ma in quei giorni quasi tutti si sono chiesti la stessa cosa: Mussolini è finito?\n\n" +
          "Molti fascisti si erano già allontanati e avevano restituito la tessera. L'opposizione si è riempita di speranza: aspettava ancora il re. Il re, però, non si è fatto sentire. E i capi della milizia si sono presentati da Mussolini: basta, gli hanno detto, con le mezze misure.\n\n" +
          "Il 3 gennaio 1925 Mussolini è entrato alla Camera. Molti posti erano vuoti: i deputati dell'Aventino non si erano mai più seduti lì. Lui si è alzato e ha letto l'articolo 47 della legge fondamentale dello Stato: la Camera ha il diritto di accusare i ministri.\n\n" +
          "Poi si è fermato e ha fatto una domanda a tutti. C'è qualcuno, qui, che vuole usare questo articolo contro di me?",
        gloss: { mossa: "movido (si era mossa: se había movido)", aggressioni: "agresiones", macchina: "maquinaria", bisognava: "había que",
                 storici: "historiadores", restituito: "devuelto", tessera: "carnet", allontanati: "alejado (si erano allontanati)", milizia: "milicia fascista", mezze: "medias (mezze misure: medias tintas)", misure: "medidas",
                 seduti: "sentado (si erano seduti)", riempita: "llenado (si è riempita)", accusato: "acusado", accusare: "acusar", opposizione: "oposición", segreta: "secreta", fatto: "hecho (non si è fatto sentire: no dio señales)", diritto: "derecho", dietro: "detrás de" },
        questions: [
          ["¿Por qué los historiadores leen con cuidado a Rossi?", ["estaba acusado y se defendía", "estaba enojado y exageraba", "estaba preso y no recordaba"], "estaba acusado y se defendía"],
          ["¿Qué le piden a Mussolini los jefes de la milicia?", ["que actúe con dureza", "que renuncie al cargo", "que espere al rey"], "que actúe con dureza"],
          ["¿Qué lee Mussolini en la Cámara?", ["un artículo de la ley", "las páginas de Rossi", "una carta de la milicia"], "un artículo de la ley"]
        ],
        vf: [
          ["Alcuni fascisti avevano restituito la tessera.", "vero"],
          ["Il 3 gennaio tutti i deputati dell'opposizione si sono seduti in aula.", "falso", "Molti posti erano vuoti: i deputati dell'Aventino non si erano mai più seduti lì."],
          ["Rossi ha passato il Natale con Dumini.", "non si dice"],
          ["L'opposizione sperava nel re.", "vero"],
          ["Rossi non sapeva niente della squadra segreta.", "falso", "La squadra segreta non si era mossa da sola: anche altre volte, secondo lui, il capo aveva voluto quelle aggressioni. Rossi conosceva bene la macchina, perché ci aveva lavorato dentro."]
        ],
        hunt: { label: "Tocá los participios de los verbos con si (si è alzato, si erano seduti…)", targets: ["mossa", "chiesti", "allontanati", "riempita", "fatto", "presentati", "seduti", "alzato", "fermato"], skip: ["fatto una"] },
        prev: "La denuncia de un hombre honesto le saca el caso al juez; pero a fin de año un diario publica lo que Rossi había escrito contra Mussolini.",
        guess: { q: "¿Quién se levanta a acusar a Mussolini?", options: ["Turati, que vuelve a la Cámara ese día", "un general, muy amigo del rey", "nadie: se acusa él mismo"], right: 2 },
        idea: { who: "Maquiavelo", title: "El centauro",
          text: "En el capítulo XVIII de El príncipe, Maquiavelo recuerda que a Aquiles lo educó un centauro. La lección: hay dos maneras de pelear, con las leyes, que es la de los hombres, y con la fuerza, que es la de las bestias, y quien gobierna tiene que saber usar las dos. A fines de 1924, a Mussolini las leyes ya no lo protegen. ¿Qué hace un centauro cuando la mitad humana no le alcanza?" } },

      { id: "pu-25", week: 17, level: "A2", emoji: "🎭", title: "Io solo",
        tema: "filosofía", grammar: "demostrativos, indefinidos y posesivos",
        text: "Nessuno si è alzato. Quelli che potevano accusarlo, quasi tutti, non c'erano: i loro posti erano vuoti da sei mesi. In aula c'erano soprattutto i suoi.\n\n" +
          "Allora Mussolini si è accusato da solo. «Assumo, io solo, la responsabilità politica, morale, storica di tutto quanto è avvenuto», ha detto. E se il fascismo era un'associazione di criminali, ha aggiunto, la responsabilità era sua. I suoi deputati hanno applaudito a lungo.\n\n" +
          "Era una confessione? Rileggiamo quelle tre parole: politica, morale, storica. Manca la parola che interessa a un giudice: penale. Mussolini non ha detto «ho dato io l'ordine»; anzi, ha detto che la Ceka non esisteva. Quello che offriva con una mano, lo toglieva con l'altra. Era una sfida, e ognuno l'ha capita benissimo.\n\n" +
          "Quella stessa notte il ministro dell'Interno ha mandato dei telegrammi segreti: mano dura contro qualsiasi nemico del governo. Per molti storici la dittatura comincia quel giorno, in un'aula con troppi posti vuoti.\n\n" +
          "E il processo per Giacomo? Dipendeva ancora da qualcuno che voleva leggere tutte le carte. Quel qualcuno era il vecchio Del Giudice. E qualche mese dopo ha ricevuto una visita.",
        gloss: { soprattutto: "sobre todo", avvenuto: "ocurrido", aggiunto: "agregado", applaudito: "aplaudido", rileggiamo: "releamos", penale: "penal",
                 anzi: "es más, al contrario", toglieva: "sacaba", sfida: "desafío", benissimo: "muy bien", accusarlo: "acusarlo", accusato: "acusado", responsabilità: "responsabilidad", confessione: "confesión", criminali: "criminales", telegrammi: "telegramas", nemico: "enemigo", giudice: "juez", vuoti: "vacíos" },
        questions: [
          ["¿Por qué nadie acusa a Mussolini?", ["casi todos los opositores faltaban", "casi todos los opositores callaban", "casi todos los opositores dudaban"], "casi todos los opositores faltaban"],
          ["¿Qué clase de responsabilidad NO asume?", ["la penal", "la moral", "la política"], "la penal"],
          ["¿Qué pasa esa misma noche?", ["salen órdenes contra los opositores", "vuelven a la Cámara los opositores", "sale la orden de cerrar la Ceka"], "salen órdenes contra los opositores"]
        ],
        vf: [
          ["Secondo Mussolini, la Ceka non esisteva.", "vero"],
          ["Mussolini ha detto: «Ho dato io l'ordine».", "falso", "Mussolini non ha detto «ho dato io l'ordine»"],
          ["Velia ha ascoltato il discorso alla radio.", "non si dice"],
          ["In aula c'erano soprattutto i nemici di Mussolini.", "falso", "In aula c'erano soprattutto i suoi"],
          ["I suoi deputati hanno ascoltato in silenzio.", "falso", "I suoi deputati hanno applaudito a lungo"]
        ],
        hunt: { label: "Tocá los indefinidos (nessuno, tutti, qualche, ognuno…)", targets: ["nessuno", "tutti", "tutto", "ognuno", "tutte", "qualsiasi", "molti", "troppi", "qualche", "qualcuno"], neutral: ["altra", "l'altra", "quanto"] },
        prev: "Las páginas de Rossi dejan a Mussolini al borde de la caída; el 3 de enero pregunta en la Cámara quién se anima a acusarlo.",
        guess: { q: "¿Qué quieren de Del Giudice los que lo visitan?", options: ["que firme una sentencia más blanda", "que venda sus memorias a un diario", "que acuse a Velia de mentir"], right: 0 },
        idea: { who: "Karl Jaspers", title: "Cuatro culpas",
          text: "En 1946, con Alemania en ruinas, Jaspers pidió no mezclar las culpas. La penal la decide un juez y tiene un castigo. La política alcanza a los ciudadanos por lo que hace su Estado. La moral se arregla con la propia conciencia. La metafísica es la de seguir vivo cuando a otros los mataron. Quien dice «asumo toda la responsabilidad» sin aclarar cuál, muchas veces está eligiendo justo la que no lleva a la cárcel." } },

      { id: "pu-26", week: 18, level: "A2", emoji: "🖋️", title: "Né la miseria né la morte",
        tema: "filosofía", grammar: "negaciones: non… mai, più, niente, nessuno, né",
        text: "A giugno del 1925 il Senato ha chiuso il caso: contro De Bono, ha detto, non c'era niente di certo. Le carte sono tornate a Del Giudice. Ma accanto a lui non c'era più Tancredi: lo avevano mandato in un altro ufficio. Al suo posto lavorava Del Vasto, il cognato di Farinacci, un capo fascista molto duro.\n\n" +
          "All'inizio i due erano d'accordo: qualcuno aveva preparato quell'omicidio. Dopo quindici giorni Del Vasto è entrato nel suo ufficio con un'aria imbarazzata. Non era più sicuro. Forse, ha detto, gli uomini di Dumini volevano solo portare via Giacomo, non ucciderlo. Il vecchio giudice gli ha risposto che faceva ridere i polli.\n\n" +
          "Poi si è presentato il suo superiore, Faggella. Il regime non voleva scandali, gli ha spiegato, e serviva una sentenza leggera. Mai, ha risposto Del Giudice. Né la persecuzione, né la miseria e neanche la morte, ha detto, potevano fargli cambiare idea.\n\n" +
          "Nessuno poteva obbligarlo a firmare. Allora lo hanno premiato. A settembre è diventato procuratore generale a Catania, in Sicilia, lontano da Roma e dalle sue quarantaquattro cartelle. Mica male, come castigo.\n\n" +
          "I nuovi giudici non hanno visto nessun piano: per loro la morte di Giacomo era quasi un incidente. Il processo doveva svolgersi in una città tranquilla, lontano da tutti. A gennaio, prima dell'inizio, Velia ha preso la penna e ha scritto al tribunale.",
        gloss: { accanto: "al lado de", cognato: "cuñado", omicidio: "homicidio", imbarazzata: "incómodo, avergonzado (con un'aria imbarazzata)", ucciderlo: "matarlo", ridere: "reír", polli: "pollos (far ridere i polli: ser ridículo)", superiore: "superior, jefe",
                 leggera: "leve, liviana", svolgersi: "desarrollarse", persecuzione: "persecución", premiato: "premiado", procuratore: "fiscal", cartelle: "carpetas", castigo: "castigo", penna: "lapicera", capo: "jefe", miseria: "miseria", regime: "régimen", sentenza: "sentencia" },
        questions: [
          ["¿Qué cambia Del Vasto a los quince días?", ["ahora dice que no querían matarlo", "ahora dice que lo planearon todo", "ahora dice que no hubo secuestro"], "ahora dice que no querían matarlo"],
          ["¿Qué contesta Del Giudice a su superior?", ["que no va a cambiar de idea", "que no va a ir a Catania", "que necesita más tiempo"], "que no va a cambiar de idea"],
          ["¿Para qué sirve su ascenso?", ["para sacarlo del caso", "para premiarlo de verdad", "para mudar el proceso"], "para sacarlo del caso"]
        ],
        vf: [
          ["Tancredi non lavorava più con Del Giudice.", "vero"],
          ["Del Giudice ha firmato la sentenza che voleva il regime.", "falso", "Mai, ha risposto Del Giudice"],
          ["A Catania Del Giudice non conosceva nessuno.", "non si dice"],
          ["Il nuovo lavoro di Del Giudice era lontano da Roma.", "vero"],
          ["Anche Tancredi è andato in Sicilia.", "non si dice"]
        ],
        hunt: { label: "Tocá las palabras negativas que acompañan a non, y mica (niente, più, né…)", targets: ["niente", "più", "mai", "né", "neanche", "nessuno", "mica", "nessun"], neutral: ["non"] },
        prev: "Mussolini asume la responsabilidad «política, moral, histórica», nadie lo acusa, y esa noche empieza la dictadura.",
        guess: { q: "¿Qué dice Velia en la carta al tribunal?", options: ["que perdona a los cinco acusados", "que ella no va a participar del juicio", "que quiere hablar contra Mussolini"], right: 1 },
        idea: { who: "Étienne de La Boétie", title: "Con no servir alcanza",
          text: "Siendo casi un chico, a mediados del siglo XVI, La Boétie se preguntó cómo un solo hombre domina a miles. Su respuesta, en el Discurso de la servidumbre voluntaria: porque los miles le prestan los ojos, las manos y los pies. No propone matar al tirano, sino dejar de sostenerlo. Un juez que no firma no derriba nada. Pero obliga al poder a buscarse otro, y a que se note." } },

      { id: "pu-27", week: 20, level: "B1", emoji: "🌼", title: "La città camomilla",
        tema: "política", grammar: "condizionale presente",
        text: "«Volevo solo giustizia», ha scritto Velia. Il vero processo, secondo lei, era già svanito: restava solo un'ombra. A Chieti, quindi, lei non va.\n\n" +
          "Chieti, marzo 1926. Un giornalista la chiama «città camomilla»: calma, gentile, un po' addormentata. Mussolini vorrebbe un processo breve e silenzioso. Farinacci, il segretario del partito, preferirebbe uno spettacolo: difende Dumini, e le signore fasciste gli hanno cucito la toga.\n\n" +
          "In aula entra Renato, il ragazzino dello schiaffo. Riconoscerebbe quell'uomo tra mille? Sì: è Dumini.\n\n" +
          "I giudici fanno molte domande ai giurati. Quella che servirebbe non la fa nessuno: chi ha dato l'ordine, e perché? Gli storici la fanno ancora. Per alcuni sarebbe una vendetta per il discorso di maggio. Per altri la chiave potrebbe essere il petrolio: Giacomo aveva dei sospetti su un contratto tra il governo e una società americana, la Sinclair, e forse il giorno dopo voleva parlare anche di quello. Mancano le prove. Della sua busta bianca non sappiamo più niente.\n\n" +
          "Dopo otto giorni arriva la sentenza: per Dumini e altri due, quasi sei anni; gli altri sono liberi. Con l'amnistia, anche Dumini esce dopo due mesi.\n\n" +
          "Velia resta sola, con tre bambini e un cognome pericoloso. Avrebbe bisogno di qualcuno di cui fidarsi. E un giorno, alla porta, si presenta un vecchio collaboratore di Giacomo.",
        gloss: { svanito: "desvanecido, esfumado", ombra: "sombra", camomilla: "manzanilla", addormentata: "dormida", spettacolo: "espectáculo", cucito: "cosido", toga: "toga de abogado", ragazzino: "chico",
                 schiaffo: "cachetada", giurati: "jurados", vendetta: "venganza", chiave: "clave", sospetti: "sospechas", prove: "pruebas", busta: "sobre", fidarsi: "confiar", collaboratore: "colaborador", pericoloso: "peligroso", storici: "historiadores", petrolio: "petróleo" },
        questions: [
          ["¿Qué diferencia hay entre Mussolini y Farinacci?", ["uno quiere silencio y el otro, ruido", "uno quiere cárcel y el otro, perdón", "uno quiere Chieti y el otro, Roma"], "uno quiere silencio y el otro, ruido"],
          ["¿Por qué se menciona el petróleo?", ["es una posible causa del crimen", "es una prueba segura del crimen", "es el tema del discurso de mayo"], "es una posible causa del crimen"],
          ["¿Cuánto tiempo más pasa preso Dumini?", ["unos dos meses", "casi seis años", "unos ocho días"], "unos dos meses"]
        ],
        vf: [
          ["Renato ha riconosciuto Dumini.", "vero"],
          ["Gli storici hanno trovato la busta bianca di Giacomo.", "falso", "Della sua busta bianca non sappiamo più niente"],
          ["Farinacci ha pagato la toga con i suoi soldi.", "non si dice"],
          ["Velia è andata al processo di Chieti.", "falso", "A Chieti, quindi, lei non va"],
          ["Il giornalista ha parlato con Dumini.", "non si dice"]
        ],
        hunt: { label: "Tocá los verbos en condizionale", targets: ["sarebbe", "vorrebbe", "preferirebbe", "riconoscerebbe", "servirebbe", "potrebbe", "avrebbe"] },
        prev: "El viejo juez se niega a escribir la sentencia que le piden, y lo «premian» con un cargo lejos de Roma.",
        guess: { q: "¿Qué busca el hombre que llega a la casa de Velia?", options: ["llevarse a la familia a París", "casarse con ella y criar a los chicos", "contarle a la policía lo que oye ahí"], right: 2 },
        idea: { who: "Otto Kirchheimer", title: "El juicio como arma",
          text: "En Justicia política (1961), Kirchheimer, jurista alemán exiliado, estudió qué pasa cuando un gobierno usa los tribunales contra sus enemigos o a favor de sus amigos. El truco funciona porque un juicio da prestigio: hay togas, preguntas, plazos. Pero un juicio de verdad tiene un riesgo que el poder no soporta, y es que nadie sabe cómo termina. En Chieti, el final parecía escrito. Por eso Velia prefirió no prestarle su cara a la función." } },

      { id: "pu-28", week: 22, level: "B1", emoji: "👂", title: "L'amico di casa",
        tema: "sociología", grammar: "pronombres combinados: glielo, gliela, se lo, gliene",
        text: "Prima del processo, a Chieti, un giovane avvocato aveva lavorato per Velia, e i fascisti non gliel'avevano perdonato. Lei aveva ancora la penna stilografica di Giacomo. Gliel'ha regalata.\n\n" +
          "Poi è cominciata una vita strana. La polizia la seguiva dappertutto e prendeva nota di ogni visita. In casa, a capotavola, c'era un mazzo di garofani rossi, e nessuno si sedeva mai lì. Per Matteo, il figlio minore, il padre era solo un ritratto e quel posto vuoto. Un'estate la madre gliene ha parlato, finalmente.\n\n" +
          "Nel 1929 alcuni esuli di Parigi le hanno fatto una proposta: scappare all'estero con i figli. Velia era incerta. Ne ha parlato con Domenico De Ritis, un impiegato di banca che un tempo aveva collaborato con Giacomo. Sembrava un amico. Portava i ragazzi al cinema e allo stadio. Le lettere, lei gliele faceva leggere; i dubbi glieli raccontava. E lui glielo ripeteva sempre: è troppo pericoloso.\n\n" +
          "De Ritis ascoltava tutto. Poi lo scriveva, e la polizia se lo leggeva. Nei rapporti lui si chiamava Tisde. Velia aveva un nome in codice: Aristodemo. Qualche foglio arrivava anche sulla scrivania di Mussolini.\n\n" +
          "Velia, a quanto sappiamo, non se n'è mai accorta. E quando i soldi hanno cominciato a mancare, De Ritis lo ha saputo tra i primi.",
        gloss: { esuli: "exiliados", perdonato: "perdonado", stilografica: "lapicera fuente", dappertutto: "por todas partes", capotavola: "cabecera de la mesa", mazzo: "ramo", garofani: "claveles", scappare: "escapar", estero: "exterior",
                 incerta: "indecisa", rapporti: "informes", codice: "código", accorta: "dado cuenta (non se n'è mai accorta)", ritratto: "retrato", impiegato: "empleado", vuoto: "vacío", minore: "menor" },
        questions: [
          ["¿Qué le regala Velia al abogado?", ["la lapicera de Giacomo", "el retrato de Giacomo", "unos claveles rojos"], "la lapicera de Giacomo"],
          ["¿Para qué estaban los claveles en la mesa?", ["marcaban el lugar de Giacomo", "recibían a los amigos de París", "eran un regalo de De Ritis"], "marcaban el lugar de Giacomo"],
          ["¿Qué hace De Ritis con lo que oye?", ["lo escribe para la policía", "lo escribe para los de París", "lo guarda para protegerla"], "lo escribe para la policía"]
        ],
        vf: [
          ["De Ritis portava i ragazzi allo stadio.", "vero"],
          ["Velia ha scoperto subito il segreto di De Ritis.", "falso", "Velia, a quanto sappiamo, non se n'è mai accorta"],
          ["De Ritis aveva una moglie francese.", "non si dice"],
          ["La polizia controllava chi andava a casa di Velia.", "vero"],
          ["Velia raccontava a De Ritis anche i suoi dubbi.", "vero"]
        ],
        hunt: { label: "Tocá los pronombres combinados (glielo, gliene, se lo…)", targets: ["gliel'avevano", "gliel'ha", "gliene", "gliele", "glieli", "glielo", "se"], neutral: ["ne", "lo", "n'è"] },
        prev: "En Chieti, un juicio que esquiva la pregunta principal deja libre a Dumini en dos meses; a la casa de Velia llega un viejo colaborador de Giacomo.",
        guess: { q: "¿Quién termina prestándole plata a Velia?", options: ["el gobierno de Mussolini", "los exiliados de París", "un banco de Londres"], right: 0 },
        idea: { who: "James C. Scott", title: "Lo que se dice en la cocina",
          text: "En Los dominados y el arte de la resistencia (1990), Scott distinguió dos guiones. En público, frente al poder, se dice lo que conviene. En la cocina o en el fondo del bar circula el otro: la burla, la bronca, los planes. Ese segundo guion necesita un lugar seguro donde nadie escuche. Por eso a una dictadura le sirve tanto un informante: un falso amigo de la casa le roba a la gente el único lugar donde podía hablar." } },

      { id: "pu-29", week: 24, level: "B1", emoji: "💐", title: "Un aiuto dal nemico",
        tema: "filosofía", grammar: "congiuntivo presente",
        text: "Nel 1932 Velia rischiava di perdere tutto. I campi rendevano poco, i debiti crescevano, e nessuna banca voleva un cliente con quel cognome. De Ritis è andato a Parigi a chiedere aiuto agli amici di Giacomo. Ma loro avevano pochi soldi, e lui lavorava per la polizia: è tornato a mani vuote.\n\n" +
          "Poi l'amministratore di Velia ha bussato al ministero. La decisione è arrivata da Mussolini in persona: 550.000 lire subito, e poi un prestito della banca.\n\n" +
          "È difficile che un nemico faccia un regalo senza motivo. Pare che il regime voglia tenerla in Italia, in silenzio, e che speri di spegnere così un nome che fa ancora paura. E lei? C'è chi pensa che accetti troppo, e chi dubita che abbia davvero una scelta. Non credo che si possa giudicare facilmente una madre che trova chiuse tutte le porte.\n\n" +
          "Comunque, non si è piegata. Nel 1938 gli studenti fascisti hanno chiamato alle loro riunioni il figlio Gian Carlo. Velia è andata lì di persona, e un rapporto della polizia ha conservato le sue parole: suo figlio non sarà mai fascista, «giacché i fascisti gli hanno ucciso il padre».\n\n" +
          "Quattro mesi dopo, a giugno, Velia è morta. Al cimitero di Fratta un funzionario ha guardato i fiori dei figli e li ha fatti togliere. Erano rossi.\n\n" +
          "Sembra che la storia finisca qui. Ma in un paese del Gargano vive ancora un giudice molto vecchio. Ricorda tutto, e aspetta che qualcuno venga a chiederglielo.",
        gloss: { nemico: "enemigo", rischiava: "corría el riesgo", rendevano: "rendían", debiti: "deudas", amministratore: "administrador", bussato: "golpeado, llamado a la puerta", prestito: "préstamo", spegnere: "apagar",
                 giudicare: "juzgar", piegata: "doblegado (non si è piegata)", rapporto: "informe", conservato: "conservado", giacché: "ya que", ucciso: "matado", funzionario: "funcionario", togliere: "sacar", vuote: "vacías", regime: "régimen", ministero: "ministerio", campi: "campos" },
        questions: [
          ["¿Cómo termina el viaje de De Ritis a París?", ["vuelve con las manos vacías", "vuelve con un préstamo", "vuelve con la ayuda de amigos"], "vuelve con las manos vacías"],
          ["Según el texto, ¿qué parece buscar el régimen con el dinero?", ["que Velia se quede callada", "que Velia se vaya del país", "que Velia escriba a su favor"], "que Velia se quede callada"],
          ["¿Qué hace Velia cuando llaman a su hijo a las reuniones fascistas?", ["va en persona a decir que no", "lo deja ir, pero con miedo", "escribe una carta al ministerio"], "va en persona a decir que no"]
        ],
        vf: [
          ["Un funzionario ha fatto togliere i fiori rossi.", "vero"],
          ["Gli amici di Parigi hanno pagato i debiti di Velia.", "falso", "loro avevano pochi soldi, e lui lavorava per la polizia: è tornato a mani vuote"],
          ["Gian Carlo ha scritto una lettera a Mussolini.", "non si dice"],
          ["Velia ha scritto a Mussolini per i soldi.", "non si dice"],
          ["Anche Matteo è andato alle riunioni degli studenti.", "non si dice"]
        ],
        hunt: { label: "Tocá los verbos en congiuntivo presente", targets: ["faccia", "voglia", "speri", "accetti", "abbia", "possa", "finisca", "venga"] },
        prev: "Un amigo de la casa le cuenta a la policía todo lo que dice Velia, y ella no lo sabe; la plata empieza a faltar.",
        guess: { q: "¿Quién va a buscar al viejo juez?", options: ["un enviado de Mussolini, para callarlo", "la justicia de la Italia libre, en 1944", "el espía De Ritis, para pedirle perdón"], right: 1 },
        idea: { who: "Primo Levi", title: "La zona gris",
          text: "En Los hundidos y los salvados (1986), Levi escribió sobre quienes, bajo una violencia extrema, aceptaron algo del opresor. Llamó a ese espacio «zona gris» y pidió cuidado: antes de juzgar hay que mirar quién armó la trampa y cuánto margen quedaba. No quiere decir que todo dé lo mismo, porque Levi nunca confundió a víctimas y verdugos. El caso de Velia no es el de un campo, pero la advertencia le cabe entera." } },

      { id: "pu-30", week: 26, level: "B1", emoji: "🪑", title: "Il posto vuoto",
        tema: "historia", grammar: "repaso: los pasados, el condizionale y el congiuntivo",
        text: "Settembre 1944. Roma è libera da tre mesi. Mauro Del Giudice ha ottantasette anni quando la giustizia gli fa finalmente la domanda giusta: che cosa era successo, allora? Lui racconta tutto: le pressioni, le promesse, Catania. Non lo fa per vendetta, spiega. È vicino alla morte, e per questo chiede che gli credano.\n\n" +
          "I giudici cancellano la sentenza di Chieti. Il 2 giugno 1946 gli italiani scelgono la repubblica, e nell'assemblea che scriverà la Costituzione entrano due giovani deputati: Gian Carlo e Matteo Matteotti.\n\n" +
          "Nel 1947 c'è un nuovo processo, a Roma. Dumini prende l'ergastolo, ma nel 1956 è libero. Mussolini è morto da due anni, e nessun tribunale può più giudicarlo. Ha dato lui l'ordine? Molti storici ne sono convinti. Altri pensano che la sua responsabilità politica sia sicura, ma che manchi una prova certa di quell'ordine.\n\n" +
          "Dal 30 maggio 2024, cento anni dopo il discorso, alla Camera c'è un posto che resterà vuoto per sempre. È quello di Giacomo.\n\n" +
          "Due portieri hanno scritto un numero. Un ragazzino ha riconosciuto una faccia. Un giudice non ha firmato. Non hanno fermato la dittatura, eppure senza di loro oggi sapremmo molto meno. È possibile che la verità dipenda da gesti così piccoli? E chi vede un'auto a fari spenti e non dice niente, di che cosa è responsabile?",
        gloss: { vendetta: "venganza", cancellano: "anulan", sentenza: "sentencia", responsabilità: "responsabilidad", assemblea: "asamblea", ergastolo: "cadena perpetua", tribunale: "tribunal", giudicarlo: "juzgarlo", storici: "historiadores", prova: "prueba", dittatura: "dictadura",
                 eppure: "y sin embargo", gesti: "gestos", fari: "faros, luces", spenti: "apagados", vuoto: "vacío", portieri: "porteros", ragazzino: "chico", pressioni: "presiones" },
        questions: [
          ["¿Para qué habla Del Giudice en 1944?", ["para contar las presiones", "para vengarse del régimen", "para volver a su cargo"], "para contar las presiones"],
          ["¿Qué discuten todavía los historiadores?", ["si Mussolini dio la orden", "si Mussolini fue responsable", "si Dumini estaba en el auto"], "si Mussolini dio la orden"],
          ["¿Qué pasa con el lugar de Giacomo en la Cámara?", ["queda vacío para siempre", "lo ocupa uno de sus hijos", "quedó vacío hasta 2024"], "queda vacío para siempre"]
        ],
        vf: [
          ["Due figli di Giacomo sono entrati nell'assemblea.", "vero"],
          ["Dumini è rimasto in carcere fino alla morte.", "falso", "Dumini prende l'ergastolo, ma nel 1956 è libero."],
          ["Del Giudice ha votato per la repubblica.", "non si dice"],
          ["Per molti storici l'ordine è venuto da Mussolini.", "vero"],
          ["Del Giudice parla perché vuole vendetta.", "falso", "Non lo fa per vendetta, spiega"]
        ],
        hunt: { label: "Tocá los verbos en congiuntivo, futuro y condizionale", targets: ["credano", "scriverà", "sia", "manchi", "resterà", "sapremmo", "dipenda"] },
        prev: "Velia acepta el préstamo del régimen, pero no le entrega a sus hijos, y muere en 1938; en un pueblo del Gargano, el viejo juez Del Giudice todavía se acuerda de todo.",
        idea: { who: "Antonio Gramsci", title: "El peso muerto",
          text: "En febrero de 1917, un Gramsci de veintiséis años escribió «Odio a los indiferentes». La indiferencia, decía, es el peso muerto de la historia: parece no hacer nada y, sin embargo, trabaja, porque deja el lugar libre a los pocos que deciden. Es una página dura, y se puede discutir: no todos tienen la misma fuerza ni corren el mismo riesgo. Pero devuelve la pregunta a su lugar. ¿Qué habrías anotado vos en el calendario?" } }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
