/*
 * Mapas de preposiciones del alemán (docs/js/mapas.js los dibuja).
 *
 * La idea que cambia todo para el hispanohablante: el castellano marca el
 * movimiento con la preposición (en → a); el alemán, con in, an y auf, deja
 * la preposición quieta y cambia el caso: dativo si estás (wo?), acusativo
 * si vas (wohin?).  Con ciudades y personas, en cambio, cambia la palabra:
 * nach, in, aus; zu, bei, von.  Los bloques se suman al final de la lección
 * de la semana 14, la de las preposiciones de dos casos.
 *
 * Escena: lm (caja | zona | superficie | punto | casa), mov ("" | hacia |
 * idaVuelta | desde | por | rumbo | lazo), label (el lugar, en alemán),
 * prep, cap (el ejemplo) y es (la idea en castellano) para el epígrafe.
 */
(function (root) {
  "use strict";
  var PROMPT = "Elegí la preposición mirando el dibujo";
  root.MAPAS_DATA = {
    week: 14,
    scenes: {
      "in-wo":      { lm: "caja", label: "Küche", prep: "in", cap: "Die Katze ist *in der* Küche.", es: "Está adentro (wo?): dativo." },
      "in-wohin":   { lm: "caja", mov: "hacia", label: "Küche", prep: "in", cap: "Die Katze läuft *in die* Küche.", es: "Va hacia adentro (wohin?): acusativo." },
      "auf-wo":     { lm: "superficie", label: "Tisch", prep: "auf", cap: "Das Handy liegt *auf dem* Tisch.", es: "Está apoyado encima (wo?): dativo." },
      "auf-wohin":  { lm: "superficie", mov: "hacia", label: "Tisch", prep: "auf", cap: "Ich lege das Handy *auf den* Tisch.", es: "Va a parar encima (wohin?): acusativo." },
      "an-wo":      { lm: "pared", label: "Fenster", prep: "an", cap: "Anna sitzt *am* Fenster.", es: "Está junto a algo (wo?): dativo, an dem = am." },
      "an-wohin":   { lm: "pared", mov: "hacia", label: "Fenster", prep: "an", cap: "Anna geht *ans* Fenster.", es: "Va hasta ahí (wohin?): acusativo, an das = ans." },
      "nach-hacia": { lm: "punto", mov: "hacia", label: "Berlin", prep: "nach", cap: "Ich fahre *nach* Berlin.", es: "Vas a una ciudad o a un país sin artículo." },
      "in-punto":   { lm: "punto", label: "Berlin", prep: "in", cap: "Ich bin *in* Berlin.", es: "Estás en una ciudad o en un país." },
      "aus-lazo":   { lm: "punto", mov: "lazo", label: "Berlin", prep: "aus", cap: "Ich komme *aus* Berlin.", es: "No es un viaje: es de dónde sos." },
      "aus-caja":   { lm: "caja", mov: "desde", label: "Haus", prep: "aus", cap: "Sie kommt *aus dem* Haus.", es: "Sale de adentro: siempre dativo." },
      "zu-hacia":   { lm: "casa", mov: "hacia", label: "Anna", prep: "zu", cap: "Ich gehe *zu* Anna.", es: "Vas a lo de alguien: siempre dativo." },
      "bei-casa":   { lm: "casa", label: "Anna", prep: "bei", cap: "Ich bin *bei* Anna.", es: "Estás en lo de alguien: siempre dativo." },
      "von-desde":  { lm: "casa", mov: "desde", label: "Anna", prep: "von", cap: "Ich komme *von* Anna.", es: "Venís de lo de alguien: siempre dativo." },
      // the other two-case ones: their drawings go with their cards (js/preposiciones.js)
      "unter-wo":      { lm: "superficie", pos: "debajo", label: "Tisch", prep: "unter", cap: "Der Hund schläft *unter dem* Tisch.", es: "Está debajo (wo?): dativo." },
      "unter-wohin":   { lm: "superficie", pos: "debajo", mov: "hacia", label: "Tisch", prep: "unter", cap: "Der Hund läuft *unter den* Tisch.", es: "Se mete debajo (wohin?): acusativo." },
      "ueber-wo":      { lm: "superficie", pos: "encima", label: "Tisch", prep: "über", cap: "Die Lampe hängt *über dem* Tisch.", es: "Está arriba, sin tocar (wo?): dativo." },
      "ueber-wohin":   { lm: "superficie", pos: "encima", mov: "hacia", label: "Tisch", prep: "über", cap: "Ich hänge die Lampe *über den* Tisch.", es: "La ponés arriba (wohin?): acusativo." },
      "vor-wo":        { lm: "caja", pos: "delante", label: "Haus", prep: "vor", cap: "Das Auto steht *vor dem* Haus.", es: "Está delante (wo?): dativo." },
      "vor-wohin":     { lm: "caja", pos: "delante", mov: "hacia", label: "Haus", prep: "vor", cap: "Ich stelle das Auto *vor das* Haus.", es: "Lo ponés delante (wohin?): acusativo." },
      "hinter-wo":     { lm: "caja", pos: "detras", label: "Haus", prep: "hinter", cap: "Der Garten liegt *hinter dem* Haus.", es: "Está detrás (wo?): dativo." },
      "neben-wo":      { lm: "caja", pos: "lado", label: "Bank", prep: "neben", cap: "Das Café ist *neben der* Bank.", es: "Está al lado (wo?): dativo." },
      "neben-wohin":   { lm: "caja", pos: "lado", mov: "hacia", label: "Tür", prep: "neben", cap: "Ich stelle den Stuhl *neben die* Tür.", es: "Lo ponés al lado (wohin?): acusativo." },
      "zwischen-wo":   { lm: "dos", label: "Bank und Post", prep: "zwischen", cap: "Das Café liegt *zwischen der* Bank und *der* Post.", es: "Está en el medio de dos (wo?): dativo." },
      // only for the exercises
      "q-kino":     { lm: "caja", mov: "hacia", label: "Kino" },
      "q-bad":      { lm: "caja", label: "Bad" },
      "q-sofa":     { lm: "superficie", label: "Sofa" },
      "q-stuhl":    { lm: "superficie", mov: "hacia", label: "Stuhl" },
      "q-meer":     { lm: "pared", label: "Meer" },
      "q-tuer":     { lm: "pared", mov: "hacia", label: "Tür" },
      "q-rom":      { lm: "punto", mov: "hacia", label: "Rom" },
      "q-wien":     { lm: "punto", mov: "lazo", label: "Wien" },
      "q-tasche":   { lm: "caja", mov: "desde", label: "Tasche" },
      "q-paul-hin": { lm: "casa", mov: "hacia", label: "Paul" },
      "q-paul":     { lm: "casa", label: "Paul" },
      "q-paul-her": { lm: "casa", mov: "desde", label: "Paul" }
    },
    blocks: [
      {
        h: "El mapa: la misma preposición, dos casos",
        r: "Con *in*, *auf* y *an* la preposición dice la **forma del lugar**: adentro (*in*), arriba de una superficie (*auf*), pegado a algo o en el borde (*an*). El **caso** dice si estás o si vas: el punto quieto (*wo?*) pide **dativo**; la flecha que llega (*wohin?*), **acusativo**.",
        fig: ["in-wo", "in-wohin", "auf-wo", "auf-wohin", "an-wo", "an-wohin"],
        ex: [
          ["Wir sind *im* Park.", "Estamos en el parque."],
          ["Wir gehen *in den* Park.", "Vamos al parque."],
          ["Die Flasche steht *auf dem* Tisch.", "La botella está en la mesa."],
          ["Ich stelle die Flasche *auf den* Tisch.", "Pongo la botella en la mesa."],
          ["Wir fahren *ans* Meer.", "Vamos al mar."]
        ],
        warn: "El castellano avisa el movimiento con otra preposición (*estoy en* el parque, *voy al* parque). El alemán deja *in* y cambia el artículo: *im Park*, *in den Park*.",
        tip: "*unter*, *über*, *vor*, *hinter*, *neben* y *zwischen* funcionan igual: *Die Katze schläft unter dem Bett* (está), *Die Katze läuft unter das Bett* (va).",
        qq: [
          { fig: "in-wohin", prompt: PROMPT, stem: "Die Katze läuft ___ Küche.", answer: "in die", options: ["in die", "in der", "auf der"] },
          { fig: "q-kino", prompt: PROMPT, stem: "Heute Abend gehen wir ___ Kino.", answer: "ins", options: ["ins", "im", "am"] },
          { fig: "q-bad", prompt: PROMPT, stem: "Mein Vater ist noch ___ Bad.", answer: "im", options: ["im", "ins", "ans"] },
          { fig: "q-sofa", prompt: PROMPT, stem: "Das Kind sitzt ___ Sofa.", answer: "auf dem", options: ["auf dem", "auf das", "ins"] },
          { fig: "q-stuhl", prompt: PROMPT, stem: "Ich lege die Jacke ___ Stuhl.", answer: "auf den", options: ["auf den", "auf dem", "in den"] },
          { fig: "q-meer", prompt: PROMPT, stem: "Unser Hotel liegt ___ Meer.", answer: "am", options: ["am", "ans", "ins"] },
          { fig: "q-tuer", prompt: PROMPT, stem: "Anna geht schnell ___ Tür.", answer: "an die", options: ["an die", "an der", "auf der"] }
        ]
      },
      {
        h: "El mapa: adónde, dónde, de dónde",
        r: "Con ciudades y personas no cambia el caso: cambia la **preposición**. Una ciudad o un país sin artículo: *nach* (vas), *in* (estás), *aus* (sos de ahí). Una persona: *zu* (vas a su casa), *bei* (estás), *von* (venís). *aus* es también salir **de adentro**. *zu*, *bei*, *von* y *aus* piden siempre **dativo**, haya movimiento o no.",
        fig: ["nach-hacia", "in-punto", "aus-lazo", "aus-caja", "zu-hacia", "bei-casa", "von-desde"],
        ex: [
          ["Wir fahren *nach* Wien.", "Vamos a Viena."],
          ["Meine Schwester wohnt *in* Wien.", "Mi hermana vive en Viena."],
          ["Heute esse ich *bei* Paul.", "Hoy como en lo de Paul."],
          ["Ich gehe *zu* meiner Mutter.", "Voy a lo de mi mamá."],
          ["Er nimmt den Schlüssel *aus der* Tasche.", "Saca la llave del bolso."]
        ],
        warn: "Los países con artículo no van con *nach*: *in die Schweiz* (vas), *in der Schweiz* (estás), *aus der Schweiz* (sos de ahí).",
        tip: "«De» son dos: *aus* si es tu origen o sale de adentro (*aus Berlin, aus dem Haus*); *von* si viene de una persona (*von Anna*).",
        qq: [
          { fig: "q-rom", prompt: PROMPT, stem: "Im Mai fliegen wir ___ Rom.", answer: "nach", options: ["nach", "in", "bei"] },
          { fig: "q-wien", prompt: PROMPT, stem: "Meine Oma kommt ___ Wien.", answer: "aus", options: ["aus", "nach", "bei"] },
          { fig: "q-tasche", prompt: PROMPT, stem: "Ich nehme das Handy ___ Tasche.", answer: "aus der", options: ["aus der", "in die", "auf der"] },
          { fig: "q-paul-hin", prompt: PROMPT, stem: "Morgen gehe ich ___ Paul.", answer: "zu", options: ["zu", "bei", "nach"] },
          { fig: "q-paul", prompt: PROMPT, stem: "Heute Abend essen wir ___ Paul.", answer: "bei", options: ["bei", "zu", "nach"] },
          { fig: "q-paul-her", prompt: PROMPT, stem: "Ich komme jetzt ___ Paul.", answer: "von", options: ["von", "zu", "aus"] }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : this);
