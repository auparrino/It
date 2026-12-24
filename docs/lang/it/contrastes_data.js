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
        [11, "*Chiamare* va sin nada y *telefonare* pide *a*, aunque los dos son «llamar a»: *chiamo Marta, telefono **a** Marta*."]
      ],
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
        [9, "Domani partecipo ___.", "alla riunione", "Mañana participo en la reunión.", "partecipare", [["nella riunione", IN], ["la riunione", NADA]]],
        [9, "Mi fido ___.", "di Marta", "Confío en Marta.", "fidarsi", [["in Marta", IN], ["a Marta", A]]],
        [9, "Rispondo ___ domani.", "alla mail", "Contesto el mail mañana.", "rispondere", [["la mail", NADA], ["della mail", DI]]],
        [9, "Stasera vado ___.", "da Marta", "Esta noche voy a lo de Marta.", "andare", [["a Marta", A], ["di Marta", DI]]],
        [9, "Saluto ___ e vado via.", "i colleghi", "Saludo a los compañeros y me voy.", "salutare", [["ai colleghi", A], ["con i colleghi", CON]]],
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
        [9, "Non credo ___.", "ai fantasmi", "No creo en los fantasmas.", "credere", [["i fantasmi", NADA], ["dei fantasmi", DI]], "También se dice *credere nei fantasmi*.", ["nei fantasmi"]],
        [11, "Ho incontrato ___ in centro.", "Paola", "Me encontré con Paola en el centro.", "incontrare", [["con Paola", CON], ["a Paola", A]]],
        [11, "Ho invitato ___ a cena.", "i vicini", "Invité a los vecinos a cenar.", "invitare", [["ai vicini", A], ["con i vicini", CON]]],
        [11, "Ho sognato ___ stanotte.", "mio nonno", "Anoche soñé con mi abuelo.", "sognare", [["con mio nonno", CON], ["a mio nonno", A]]],
        [11, "Ho provato ___, ma niente.", "a chiamare", "Intenté llamar, pero nada.", "provare", [["chiamare", NADA], ["da chiamare", DA]]],
        [11, "Ho promesso ___ presto.", "di tornare", "Prometí volver temprano.", "promettere", [["tornare", NADA], ["a tornare", A]]],
        [11, "Ho detto ___ di aspettare.", "a Luca", "Le dije a Luca que esperara.", "dire", [["Luca", NADA], ["da Luca", DA]]],
        [13, "Mi accontento ___.", "di poco", "Me conformo con poco.", "accontentarsi", [["con poco", CON], ["a poco", A]]],
        [13, "Marco si innamora sempre ___.", "di tutte", "Marco siempre se enamora de todas.", "innamorarsi", [["da tutte", DA], ["a tutte", A]]],
        [16, "Mi sono dimenticato ___.", "del compleanno", "Me olvidé del cumpleaños.", "dimenticarsi", [["al compleanno", A], ["il compleanno", NADA]]],
        [42, "Mi ha convinto ___.", "a restare", "Me convenció de quedarme.", "convincere", [["di restare", DI], ["restare", NADA]]],
        [42, "Ho smesso ___.", "di fumare", "Dejé de fumar.", "smettere", [["a fumare", A], ["fumare", NADA]]]
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
