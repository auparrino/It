/*
 * Contrastes del italiano (docs/js/contrastes.js explica el formato).
 *
 * conosin: qué pide cada verbo, contra el castellano.  El dueño: «me complican las
 * diferencias con el español en cuándo usar o no preposiciones, como parlare Marta en vez de
 * hablar con Marta».  Por eso están también los que van igual: quien aprendió que *chiamo
 * Marta* no lleva nada se lo saca a los que sí llevan.
 */
(function (root) {
  "use strict";
  var NADA = 0, A = 1, DI = 2, CON = 3, IN = 4, SU = 5, DA = 6;
  root.CONTRASTES_DATA = [
    {
      id: "conosin", tipo: "con", week: 9, t: "aspetto Marta · penso a Marta", sub: "Los verbos con o sin preposición", lengua: "el italiano",
      por: "El castellano pone «a» delante de una persona; el italiano, no. Pero algunos verbos piden la suya, y no siempre la misma que acá. Se aprenden **con el verbo**, de a cuatro montones.",
      g: [
        { n: "nada", op: "sin nada", es: "sin nada", vin: "p-nada" },
        { n: "a", p: "a", es: "a", cast: "a", vin: "p-a" },
        { n: "di", p: "di", es: "de", cast: "de", vin: "p-de" },
        { n: "con", p: "con", es: "con", cast: "con", vin: "p-con" },
        { n: "in", p: "in", es: "en", cast: "en", vin: "p-en" },
        { n: "su", p: "su", es: "sobre", vin: "p-sobre" },
        { n: "da", p: "da", es: "de, desde, a lo de", vin: "p-desde" }
      ],
      claves: [
        [9, "La «a» de persona no existe en italiano: *vedo Marta, aspetto Marta, aiuto Marta*. Si en castellano podés decir «**la** espero», «**la** ayudo», va sin nada.", 0, 1],
        [9, "Si decís «**le** hablo», «**le** escribo», «**le** pregunto», ahí sí va *a*: *scrivo **a** Marta, chiedo **a** Marta*. Con *parlare*, también *con*: *parlo **con** Marta*, nunca «parlo Marta».", 0, 1],
        [9, "*Dipendere* viene de *pendere*, colgar: se cuelga **da** algo. *Dipende **da** te*.", "da", 1],
        [9, "*Contare **su*** alguien: te apoyás encima. El castellano se apoya «con».", "su"],
        [9, "*Pensare **a***: el pensamiento va hacia alguien. *Penso **a** te*, pienso en vos."],
        [9, "Decidir, esperar, prometer o necesitar algo lleva *di*, que el castellano no pone: *decido **di** partire, spero **di** venire, ho bisogno **di** te*."],
        [9, "«Casarse con» se dice de dos maneras, y las dos están bien. Con *si*, lleva *con*: *Luca **si** sposa **con** Anna*. Sin *si*, no lleva nada: *Luca sposa Anna*. Lo que no va es mezclar: «sposa con Anna»."],
        [11, "*Chiamare* va sin nada y *telefonare* pide *a*, aunque los dos son «llamar a»: *chiamo Marta, telefono **a** Marta*."]
      ],
      // el mismo castellano en dos renglones: cada uno dice en qué se distingue del otro
      pareja: {
        "sposare": "Sin *si*: *Luca sposa Anna*. Con *si* es otro verbo, *sposarsi con*.",
        "sposarsi": "Con *si*: *Luca **si** sposa **con** Anna*. Sin *si*, nada: *Luca sposa Anna*.",
        "chiamare": "*Chiamo Marta*. El otro «llamar», *telefonare*, sí lleva *a*.",
        "telefonare": "*Telefono **a** Marta*. *Chiamare*, en cambio, no lleva nada: *chiamo Marta*.",
        "incontrare": "*Incontro Paola*. Con *mi*, *ti*, *si*, lleva *con*: *mi incontro **con** Paola*."
      },
      verbos: [
        ["aspettare", "esperar **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["aiutare", "ayudar **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["chiamare", "llamar **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["cercare", "buscar **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["ascoltare", "escuchar **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["vedere", "ver **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["conoscere", "conocer **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["salutare", "saludar **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["ringraziare", "agradecerle **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["invitare", "invitar **a** alguien", NADA, "sin", 9, "qualcuno"],
        ["sposare", "casarse **con** alguien", NADA, "sin", 9, "qualcuno"],
        ["incontrare", "encontrarse **con** alguien", NADA, "sin", 9, "qualcuno"],
        ["sognare", "soñar **con** alguien", NADA, "sin", 9, "qualcuno"],
        ["dovere", "tener **que** hacer algo", NADA, "sin", 9, "fare qualcosa"],
        ["decidere", "decidir hacer algo", DI, "con", 9, "fare qualcosa"],
        ["sperare", "esperar hacer algo", DI, "con", 9, "fare qualcosa"],
        ["promettere", "prometer hacer algo", DI, "con", 11, "fare qualcosa", "promess[oa]"],
        ["avere bisogno", "necesitar algo", DI, "con", 9, "qualcosa", "bisogno"],
        ["riuscire", "lograr hacer algo", A, "con", 9, "fare qualcosa"],
        ["provare", "intentar hacer algo", A, "con", 11, "fare qualcosa"],
        ["rispondere", "contestar algo", A, "con", 9, "qualcosa", "rispost[oa]"],
        ["pensare", "pensar **en** alguien", A, "otra", 9, "qualcuno"],
        ["credere", "creer **en** algo", A, "otra", 9, "qualcosa"],
        ["partecipare", "participar **en** algo", A, "otra", 9, "qualcosa"],
        ["fidarsi", "confiar **en** alguien", DI, "otra", 9, "qualcuno"],
        ["contare", "contar **con** alguien", SU, "otra", 9, "qualcuno"],
        ["dipendere", "depender **de** alguien", DA, "otra", 9, "qualcuno"],
        ["entrare", "entrar **a** un lugar", IN, "otra", 9, "un posto"],
        ["andare", "ir **a** lo de alguien", DA, "otra", 9, "qualcuno"],
        ["accontentarsi", "conformarse **con** algo", DI, "otra", 13, "qualcosa"],
        ["convincere", "convencer **de** hacer algo", A, "otra", 42, "fare qualcosa", "convint[oaie]"],
        ["parlare", "hablar **con** alguien", CON, "igual", 9, "qualcuno"],
        ["uscire", "salir **con** alguien", CON, "igual", 9, "qualcuno"],
        ["sposarsi", "casarse **con** alguien", CON, "igual", 9, "qualcuno"],
        ["telefonare", "llamar por teléfono **a** alguien", A, "igual", 9, "qualcuno"],
        ["scrivere", "escribirle **a** alguien", A, "igual", 9, "qualcuno", "scritt[oa]"],
        ["chiedere", "preguntarle **a** alguien", A, "igual", 9, "qualcuno", "chiest[oa]"],
        ["dire", "decirle **a** alguien", A, "igual", 11, "qualcuno", "detto"],
        ["cominciare", "empezar **a** hacer algo", A, "igual", 9, "fare qualcosa"],
        ["finire", "terminar **de** hacer algo", DI, "igual", 9, "fare qualcosa"],
        ["innamorarsi", "enamorarse **de** alguien", DI, "igual", 13, "qualcuno"],
        ["dimenticarsi", "olvidarse **de** algo", DI, "igual", 16, "qualcosa"],
        ["smettere", "dejar **de** hacer algo", DI, "igual", 42, "fare qualcosa", "smesso"]
      ],
      items: [
        [9, "Aspetto ___ davanti al cinema.", "Marta", "Espero a Marta delante del cine.", "aspettare", [["a Marta", A], ["con Marta", CON]]],
        [9, "Parlo ___ ogni sera.", "con Marta", "Hablo con Marta todas las noches.", "parlare", [["Marta", NADA], ["di Marta", DI]], "«Parlo Marta» no existe. *Parlo a Marta* es «le hablo a Marta», y también está bien.", ["a Marta"]],
        [9, "Penso ___ tutto il giorno.", "a te", "Pienso en vos todo el día.", "pensare", [["in te", IN], ["te", NADA]]],
        [9, "Chiamo ___ stasera.", "mia madre", "Llamo a mi mamá esta noche.", "chiamare", [["a mia madre", A], ["con mia madre", CON]]],
        [9, "Telefono ___ stasera.", "a mia madre", "Llamo por teléfono a mi mamá esta noche.", "telefonare", [["mia madre", NADA], ["con mia madre", CON]], "*Chiamare*, en cambio, va sin nada."],
        [9, "Aiuto ___ in cucina.", "Marco", "Ayudo a Marco en la cocina.", "aiutare", [["a Marco", A], ["con Marco", CON]]],
        [9, "Non so, dipende ___.", "da te", "No sé, depende de vos.", "dipendere", [["di te", DI], ["a te", A]]],
        [9, "Entro ___ e accendo la luce.", "in casa", "Entro a casa y prendo la luz.", "entrare", [["a casa", A], ["casa", NADA]]],
        [9, "Ascolto ___ con attenzione.", "il professore", "Escucho al profesor con atención.", "ascoltare", [["al professore", A], ["dal professore", DA]]],
        [9, "Cerco ___, è qui?", "Anna", "Busco a Anna, ¿está acá?", "cercare", [["a Anna", A], ["di Anna", DI]]],
        [9, "Vedo ___ ogni giovedì.", "i nonni", "Veo a los abuelos todos los jueves.", "vedere", [["ai nonni", A], ["dai nonni", DA]]],
        [9, "Conosci ___?", "mio fratello", "¿Conocés a mi hermano?", "conoscere", [["a mio fratello", A], ["con mio fratello", CON]]],
        [9, "Ho bisogno ___ per questo lavoro.", "di te", "Te necesito para este trabajo.", "avere bisogno", [["te", NADA], ["a te", A]]],
        [9, "Conto ___ per domani.", "su Marco", "Cuento con Marco para mañana.", "contare", [["con Marco", CON], ["Marco", NADA]]],
        [9, "Domani partecipo ___.", "al corso", "Mañana participo en el curso.", "partecipare", [["nel corso", IN], ["il corso", NADA]]],
        [9, "Mi fido ___.", "di Marta", "Confío en Marta.", "fidarsi", [["in Marta", IN], ["a Marta", A]]],
        [9, "Rispondo ___ domani.", "alla mail", "Contesto el mail mañana.", "rispondere", [["la mail", NADA], ["della mail", DI]]],
        [9, "Stasera vado ___.", "da Marta", "Esta noche voy a lo de Marta.", "andare", [["a Marta", A], ["di Marta", DI]]],
        [9, "Saluto ___ e vado via.", "gli amici", "Saludo a los amigos y me voy.", "salutare", [["agli amici", A], ["con gli amici", CON]]],
        [9, "Ringrazio ___ per l'invito.", "Marta", "Le agradezco a Marta la invitación.", "ringraziare", [["a Marta", A], ["di Marta", DI]]],
        [9, "Chiedo ___ dov'è la stazione.", "a un signore", "Le pregunto a un señor dónde está la estación.", "chiedere", [["un signore", NADA], ["di un signore", DI]]],
        [9, "Comincio ___ alle otto.", "a lavorare", "Empiezo a trabajar a las ocho.", "cominciare", [["lavorare", NADA], ["di lavorare", DI]]],
        [9, "Decido ___ domani.", "di partire", "Decido salir mañana.", "decidere", [["partire", NADA], ["a partire", A]]],
        [9, "Non riesco ___.", "a dormire", "No logro dormir.", "riuscire", [["dormire", NADA], ["di dormire", DI]]],
        [9, "Spero ___ presto.", "di tornare", "Espero volver pronto.", "sperare", [["tornare", NADA], ["a tornare", A]]],
        [9, "Devo ___ presto.", "partire", "Tengo que salir temprano.", "dovere", [["di partire", DI], ["a partire", A]]],
        [9, "Finisco ___ alle sei.", "di lavorare", "Termino de trabajar a las seis.", "finire", [["lavorare", NADA], ["a lavorare", A]]],
        [9, "Marta si sposa ___ a giugno.", "con Paolo", "Marta se casa con Paolo en junio.", "sposarsi", [["Paolo", NADA], ["a Paolo", A]], "Con *si*, *sposarsi con*; sin *si*, *sposare Paolo*."],
        [9, "Luca sposa ___ a giugno.", "Anna", "Luca se casa con Anna en junio.", "sposare", [["con Anna", CON], ["a Anna", A]], "Con *si*, en cambio, lleva *con*: *si sposa con Anna*."],
        [9, "Scrivo ___ una cartolina.", "a Paola", "Le escribo una postal a Paola.", "scrivere", [["Paola", NADA], ["da Paola", DA]]],
        [9, "Stasera esco ___.", "con gli amici", "Esta noche salgo con los amigos.", "uscire", [["gli amici", NADA], ["agli amici", A]]],
        [11, "Ho incontrato ___ in centro.", "Paola", "Me encontré con Paola en el centro.", "incontrare", [["con Paola", CON], ["a Paola", A]]],
        [11, "Ho invitato ___ a cena.", "i vicini", "Invité a los vecinos a cenar.", "invitare", [["ai vicini", A], ["con i vicini", CON]]],
        [11, "Ho sognato ___ stanotte.", "mio nonno", "Anoche soñé con mi abuelo.", "sognare", [["con mio nonno", CON], ["a mio nonno", A]]],
        [11, "Ho provato ___, ma niente.", "a chiamare", "Intenté llamar, pero nada.", "provare", [["chiamare", NADA], ["da chiamare", DA]]],
        [11, "Ho promesso ___ presto.", "di tornare", "Prometí volver temprano.", "promettere", [["tornare", NADA], ["a tornare", A]]],
        [11, "Ho detto ___ di aspettare.", "a Luca", "Le dije a Luca que esperara.", "dire", [["Luca", NADA], ["da Luca", DA]]],
        [13, "Mi accontento ___.", "di poco", "Me conformo con poco.", "accontentarsi", [["con poco", CON], ["a poco", A]]],
        [13, "Marco si innamora sempre ___.", "di tutte", "Marco siempre se enamora de todas.", "innamorarsi", [["da tutte", DA], ["a tutte", A]]],
        [16, "Mi sono dimenticato ___.", "del compleanno", "Me olvidé del cumpleaños.", "dimenticarsi", [["al compleanno", A], ["il compleanno", NADA]]],
        [21, "Non credo ___.", "ai fantasmi", "No creo en los fantasmas.", "credere", [["i fantasmi", NADA], ["dei fantasmi", DI]], "También se dice *credere nei fantasmi*.", ["nei fantasmi"]],
        [42, "Mi ha convinto ___.", "a restare", "Me convenció de quedarme.", "convincere", [["di restare", DI], ["restare", NADA]]],
        [42, "Ho smesso ___.", "di fumare", "Dejé de fumar.", "smettere", [["a fumare", A], ["fumare", NADA]]]
      ]
    },
    {
      id: "modos", tipo: "modo", week: 25, t: "è · sia · sarebbe · fosse", sub: "Indicativo, congiuntivo y condizionale",
      por: "«Creo que **está** en casa», pero *credo che **sia** a casa*. El italiano separa lo que **es** de lo que alguien **piensa, quiere o imagina**. Preguntate qué está haciendo el que habla.",
      pide: "¿Qué hace el que habla?",
      g: [
        { n: "indicativo", op: "Dice que es así", es: "es así, lo digo yo", corto: "es así", aca: "se dice que es así", vin: "=**está** en casa", week: 5 },
        { n: "condizionale", op: "Dice qué pasaría", es: "qué pasaría, o lo pido con cuidado", corto: "lo que pasaría", aca: "se dice qué pasaría, o se pide con cuidado", vin: "=**vendría**, pero no puedo", week: 20 },
        { n: "congiuntivo", op: "Es lo que alguien piensa o quiere", es: "es lo que alguien piensa, quiere o duda", corto: "lo piensa o lo quiere", aca: "es lo que alguien piensa, quiere o duda", vin: "=quiero que **venga**", week: 24, disp: true },
        { n: "congiuntivo imperfetto", op: "Pone una condición que no se da", es: "la condición que no se da: «si fuera»", corto: "si fuera", aca: "va la condición que no se da", vin: "=si **fuera** rico…", week: 30, disp: true }
      ],
      // lo pide la palabra, aunque se hable de un hecho
      disp: [
        [/(?:^|\s)(benché|sebbene|nonostante|malgrado|prima che|a meno che|senza che|affinché|purché|a condizione che|qualunque|chiunque|comunque|ovunque)(?=\s)/i, "Mirá: hay una palabra que pide el otro modo, *{p}*.", "Con *{p}* va siempre congiuntivo, aunque se hable de un hecho"],
        [/(?:^|\s)(?:più|meno|miglior\p{L}*|peggior\p{L}*|primo|prima|unic[oa]|sol[oa])\s.*\bche\b/iu, "Mirá lo que hay antes de *che*: «el más…», «el único…».", "Después de «el más… que», «el mejor que», «el único que», va congiuntivo"]
      ],
      tabla: [
        ["essere", "è", "sarebbe", "sia", "fosse"], ["avere", "ha", "avrebbe", "abbia", "avesse"], ["potere", "può", "potrebbe", "possa", "potesse"], ["dovere", "deve", "dovrebbe", "debba", "dovesse"],
        ["volere", "vuole", "vorrebbe", "voglia", "volesse"], ["sapere", "sa", "saprebbe", "sappia", "sapesse"], ["venire", "viene", "verrebbe", "venga", "venisse"], ["fare", "fa", "farebbe", "faccia", "facesse"],
        ["andare", "va", "andrebbe", "vada", "andasse"], ["dire", "dice", "direbbe", "dica", "dicesse"]
      ],
      mas: {
        io: [["essere", "sono", "sarei", "sia", "fossi"], ["avere", "ho", "avrei", "abbia", "avessi"], ["potere", "posso", "potrei", "possa", "potessi"], ["dovere", "devo", "dovrei", "debba", "dovessi"],
             ["volere", "voglio", "vorrei", "voglia", "volessi"], ["sapere", "so", "saprei", "sappia", "sapessi"], ["venire", "vengo", "verrei", "venga", "venissi"], ["fare", "faccio", "farei", "faccia", "facessi"]],
        loro: [], noi: [], voi: [], tu: []
      },
      nota: "Todo con *lui*, *lei* o *Lei*.",
      claves: [
        [25, "Creer, pensar y parecer piden *sia*, aunque el castellano diga «está»: *credo che **sia** a casa*. Es lo que pienso, no lo que sé.", 0, 1],
        [25, "*So che*, *sono sicuro che* y *secondo me* van con *è*: el que habla se la juega.", 0, 1],
        [25, "Al revés que el castellano: «cuando **venga**» es *quando **viene*** (o *verrà*). Es un hecho que va a pasar."],
        [30, "Detrás de *se*, nunca el condizionale: *se **avesse** tempo, **verrebbe***. Igual que «si **tuviera**, **vendría**».", 0, 1],
        [30, "*Magari*, *vorrei che* y *come se* piden *fosse*: ojalá fuera, querría que fuera, como si fuera."]
      ],
      leer: [
        [25, "Marta è a casa.", 0, "Marta está en casa."],
        [25, "Credo che Marta sia a casa.", 2, "Creo que Marta está en casa."],
        [25, "Marta sarebbe contenta.", 1, "Marta estaría contenta."],
        [25, "Spero che venga anche lui.", 2, "Espero que venga también él."],
        [25, "So che viene anche lui.", 0, "Sé que viene también él."],
        [25, "Lui verrebbe volentieri.", 1, "Él vendría con gusto."],
        [25, "Non penso che abbia ragione.", 2, "No creo que tenga razón."],
        [25, "Secondo me ha ragione.", 0, "Para mí, tiene razón."],
        [30, "Se avesse tempo…", 3, "Si tuviera tiempo…"],
        [30, "Magari fosse vero!", 3, "¡Ojalá fuera cierto!"],
        [30, "Avrebbe più tempo.", 1, "Tendría más tiempo."],
        [30, "Parla come se sapesse tutto.", 3, "Habla como si lo supiera todo."]
      ],
      items: [
        [25, "Credo che Marta ___ a casa. (essere)", "sia", "Creo que Marta está en casa.", 2, 0, "El castellano dice «está»; acá es lo que yo creo."],
        [25, "So che Marta ___ a casa. (essere)", "è", "Sé que Marta está en casa.", 0, 0, "*So che*: lo sé."],
        [25, "Secondo me Marta ___ ragione. (avere)", "ha", "Para mí, Marta tiene razón.", 0, 0, "*Secondo me* es una opinión, pero sin *che*: va como una afirmación."],
        [25, "Spero che lui ___ domani. (venire)", "venga", "Espero que venga mañana.", 2, 0, "Lo deseo, como en castellano."],
        [25, "Quando lui ___, mangiamo. (venire)", "viene", "Cuando venga, comemos.", 0, 0, "Al revés que el castellano: *quando* no lleva congiuntivo.", ["verrà"]],
        [25, "Penso che lui non ___ la verità. (sapere)", "sappia", "Pienso que no sabe la verdad.", 2, 0, "El castellano dice «sabe»; es lo que pienso."],
        [25, "Lei ___ aiutarmi, per favore? (potere)", "potrebbe", "¿Usted me podría ayudar, por favor?", 1, 0, "«Podría»: se pide con cuidado."],
        [25, "Con più tempo ___ anche lui. (venire)", "verrebbe", "Con más tiempo, vendría también él.", 1, 0, "No tiene tiempo: es lo que pasaría."],
        [25, "È meglio che lei ___ subito dal medico. (andare)", "vada", "Es mejor que vaya enseguida al médico.", 2, 0, "Lo quiere el que habla; todavía no pasa."],
        [25, "Sono sicuro che ___ tardi. (essere)", "è", "Estoy seguro de que es tarde.", 0, 0, "*Sono sicuro*: se la juega."],
        [25, "Marta ___ un caffè, grazie. (volere)", "vorrebbe", "Marta querría un café, gracias.", 1, 0, "«Querría»: se pide con cuidado."],
        [25, "Sembra che lui non ___ tempo. (avere)", "abbia", "Parece que no tiene tiempo.", 2, 0, "El castellano dice «tiene»; *sembra* no lo da por cierto."],
        [25, "Benché ___ stanco, lavora ancora. (essere)", "sia", "Aunque está cansado, sigue trabajando.", 2, 0, "*Benché* siempre lo pide, aunque sea cierto."],
        [30, "Se lui ___ più tempo, verrebbe. (avere)", "avesse", "Si tuviera más tiempo, vendría.", 3, 0, "No lo tiene: es la condición."],
        [30, "Se avesse più tempo, ___ anche lui. (venire)", "verrebbe", "Si tuviera más tiempo, también vendría él.", 1, 0, "La condición es *se avesse*; esto es lo que pasaría."],
        [30, "Vorrei che lei ___ qui. (essere)", "fosse", "Querría que ella estuviera acá.", 3, 0, "Con *vorrei che*, un paso más lejos que *voglio che sia*."],
        [30, "Parla come se ___ tutto lui. (sapere)", "sapesse", "Habla como si lo supiera todo él.", 3, 0, "*Come se*: no lo sabe."],
        [30, "Magari ___ vero! (essere)", "fosse", "¡Ojalá fuera cierto!", 3, 0, "Ojalá fuera: no lo es."],
        [30, "Se ___ bel tempo, andiamo al mare. (fare)", "fa", "Si hace buen tiempo, vamos al mar.", 0, 0, "Puede pasar, y vamos: *se* con indicativo, como en castellano."],
        [30, "Secondo i giornali il ministro ___ malato. (essere)", "sarebbe", "Según los diarios, el ministro estaría enfermo.", 1, 0, "La noticia sin confirmar, igual que «estaría»."]
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
