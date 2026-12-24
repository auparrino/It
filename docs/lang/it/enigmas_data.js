/* Enigmas del italiano (docs/js/enigmas.js; los controla tools/lib/check_enigmas.js). */
(function (root) {
  "use strict";
  root.ENIGMAS_DATA = [
    { id: "en-01", tipo: "interprete", week: 28, emoji: "🖋️", title: "Le parole di Elia", es: "Las palabras de Elia",
      intro: "Addis Abeba, comienzos de 1890. Hace unos meses el emperador Menelik firmó un tratado con Italia, y hoy vino un enviado, el *cavalier* Rinaldi, a repasar las condiciones. Rinaldi lee en italiano. Elia, un intérprete que cobra por hora, traduce. El consejero Habte escucha a Elia. Vos sos el copista: aprendiste italiano en el puerto, tenés delante el papel de Rinaldi y nadie te preguntó nada.",
      q: "¿Elia traduce lo que dice el papel? Y si no, ¿para quién trabaja?",
      quien: "Elia", voz: "Lo que lee Rinaldi", traduce: "Elia le dice a Habte",
      frases: [
        { text: "Eccellenza, il Re La saluta e La ringrazia dei cavalli.", dice: "Excelencia, el rey lo saluda y le agradece los caballos.",
          gloss: { "ringrazia": "agradecer", "cavalli": "caballos" }, o: ["Que el rey saluda a la emperatriz, y le agradece a ella", "Que el rey lo saluda y le regala los caballos"] },
        { text: "Il prezzo dei fucili è salito: Gliene mandiamo mille, e partono fra due mesi.", dice: "El precio de los fusiles subió: le mandamos mil, y salen dentro de dos meses.",
          gloss: { "fucili": "fusiles" }, o: ["Que los fusiles ya salieron, y son mil", "Que el precio subió, pero que los fusiles salieron hace dos meses"] },
        { text: "La banca Le presta quattro milioni di lire. Deve restituirli entro vent'anni.", dice: "El banco le presta cuatro millones de liras. Tiene que devolverlos dentro de veinte años.",
          gloss: { "restituirli": "devolverlos", "lire": "liras" }, miente: 1, a: 0, o: ["Que tiene hasta veinte años para devolverlos, y la cuenta ya corre", "Que no puede devolverlos antes de veinte años"] },
        { text: "Per la nuova frontiera chiediamo qualche villaggio sull'altopiano.", dice: "Para la nueva frontera pedimos un pueblo en el altiplano.",
          gloss: { "villaggio": "pueblo", "sull'altopiano": "en el altiplano", "frontiera": "frontera" }, miente: 1, a: 1, o: ["Que piden el pueblo que Habte elija", "Que piden varios pueblos"] },
        { text: "Gli inglesi ci hanno chiesto notizie del trattato. Non gli abbiamo ancora risposto.", dice: "Los ingleses nos preguntaron por el tratado. Todavía no les contestamos.",
          gloss: { "trattato": "tratado", "notizie": "noticias, información" }, o: ["Que al emperador todavía no le contestaron", "Que los ingleses pidieron una copia y no se la dieron"] },
        { text: "Secondo l'articolo 17, Sua Maestà consente di servirsi del nostro governo per tutti gli affari con le altre potenze.", dice: "Según el artículo 17, Su Majestad puede servirse de nuestro gobierno para todos los asuntos con las otras potencias.",
          gloss: { "consente": "aceptar, dar el consentimiento", "servirsi": "usar", "affari": "asuntos", "potenze": "potencias", "Maestà": "Majestad" }, miente: 1, a: 0, o: ["Que Su Majestad acepta tratar con las otras potencias a través de Italia, siempre", "Que el gobierno italiano le permite tratar con las otras potencias"] },
        { text: "L'accordo comincia a maggio, a meno che Lei non lo rifiuti.", dice: "El acuerdo empieza en mayo solo si usted lo acepta.",
          gloss: { "L'accordo": "el acuerdo", "rifiuti": "rechazar" }, miente: 1, a: 1, o: ["Que si Habte lo rechaza, el acuerdo empieza más tarde", "Que si Habte no contesta, el acuerdo empieza igual"] }
      ],
      resumen: "Habte repite lo que entendió: «Mil fusiles, veinte años sin pagar, un solo pueblo, un servicio que uso si quiero, y si no contesto no pasa nada. Es un regalo». Te mira. «¿Vos querías decir algo?»",
      final: { q: "¿Para quién trabaja Elia?", a: 0,
        o: ["Para Rinaldi: calla lo que el emperador entrega", "Para los rivales de Italia: hace quedar mal la oferta, para que no se firme", "Para nadie: se equivoca para los dos lados", "Para Habte: traduce bien, y el trato es bueno"],
        no: ["", "Si quisiera que no se firme, no le habría hecho un regalo.", "Fijate a quién le conviene cada cosa que cambió.", "Entonces Italia presta, da fusiles y no pide casi nada. ¿Dice eso el papel?"] },
      trampas: [
        ["La saluta · La ringrazia", "*La*, con mayúscula, es **usted**, también si es varón. No hay ninguna «ella»: Elia tradujo bien."],
        ["è salito · fra due mesi", "*Salire* es **subir**, y *fra due mesi*, dentro de dos meses. También estaba bien."],
        ["entro vent'anni", "*Entro* es **a más tardar en**. «Dentro de» es *fra*; Elia usó las mismas palabras para los dos."],
        ["qualche villaggio", "*Qualche* va siempre con singular y quiere decir **varios**."],
        ["Non gli abbiamo ancora risposto", "*Gli* es «a él», y también «a ellos». Bien traducido."],
        ["Sua Maestà consente", "El que *consente* es el emperador: no le dan un permiso, **se compromete**."],
        ["a meno che Lei non lo rifiuti", "*A meno che… non* es «a menos que», y ese *non* no niega. El que calla, acepta."]
      ],
      fin: { t: "Elia trabaja para Rinaldi",
        p: "Cada vez que el papel le pide algo al emperador, Elia lo suaviza; todo lo demás lo traduce bien, para que le crean. La frase seis es casi la del tratado de verdad: en el texto italiano, el emperador *consente di servirsi* del gobierno de Italia para tratar con los demás; en el amárico, **podía** hacerlo. Menelik se enteró cuando le escribió a la reina Victoria y ella le contestó que con él no podía tratar. En 1896, en Adua, venció al ejército italiano." },
      real: "El tratado de Uccialli, de 1889, dice cosas distintas en sus dos idiomas, y declara que las dos versiones «concuerdan perfectamente». El préstamo de cuatro millones existió. No fue culpa de un intérprete: los historiadores discuten si el enviado italiano, que sabía amárico, lo hizo a propósito. Rinaldi, Elia, Habte y las otras seis frases son inventados.",
      src: [["El tratado, en el decreto italiano (Universidad de Parma, PDF)", "https://gspi.unipr.it/sites/gspi/files/allegatiparagrafo/17-02-2015/documenti_-_treaty_of_wuchale_1889.pdf"],
            ["La primera guerra ítalo-etíope (Wikipedia, en inglés)", "https://en.wikipedia.org/wiki/First_Italo-Ethiopian_War"]] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
