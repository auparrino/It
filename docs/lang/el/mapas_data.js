/*
 * Mapas de preposiciones del griego (docs/js/mapas.js los dibuja).
 *
 * La idea que cambia todo para el hispanohablante: *σε* sirve para estar y
 * para ir («en» y «a» son la misma palabra), y para precisar se le pone un
 * adverbio delante (*μέσα σε*, adentro; *πάνω σε*, encima).  *από* es de
 * dónde sale algo, de dónde sos y por dónde pasa; *για*, el rumbo de un
 * viaje; *προς*, el lado hacia el que vas, sin decir si llegás.  Los bloques
 * se suman al final de la lección de la semana 15, donde se enseñan los
 * adverbios de lugar.  *προς* se explica en detalle en la semana 40: acá se
 * muestra y no se pregunta.
 *
 * Escena: lm (caja | zona | superficie | punto | casa), mov ("" | hacia |
 * idaVuelta | desde | por | rumbo | lazo), label (el lugar, en griego),
 * prep, cap (el ejemplo) y es (la idea en castellano) para el epígrafe.
 * pos (debajo | encima | delante | detras | lado) la ubica respecto del
 * fondo; lm "dos" es el espacio entre dos cosas.  Esas escenas van en las
 * fichas de preposiciones (docs/js/preposiciones.js).
 */
(function (root) {
  "use strict";
  var PROMPT = "Elegí la preposición mirando el dibujo";
  root.MAPAS_DATA = {
    week: 15,
    scenes: {
      "se-punto":   { lm: "punto", label: "Αθήνα", prep: "σε", cap: "Μένω *στην* Αθήνα.", es: "Donde estás: nuestro «en»." },
      "se-hacia":   { lm: "punto", mov: "hacia", label: "Αθήνα", prep: "σε", cap: "Πάω *στην* Αθήνα.", es: "Adonde vas: nuestro «a». La misma palabra." },
      "se-casa":    { lm: "casa", mov: "hacia", label: "Νίκος", prep: "σε", cap: "Πάω *στον* Νίκο.", es: "A lo de alguien (y en lo de alguien: είμαι στον Νίκο)." },
      "mesa-se":    { lm: "caja", label: "ψυγείο", prep: "μέσα σε", cap: "Το γάλα είναι *μέσα στο* ψυγείο.", es: "Adentro: μέσα precisa, σε ata." },
      "pano-se":    { lm: "superficie", label: "τραπέζι", prep: "πάνω σε", cap: "Τα κλειδιά είναι *πάνω στο* τραπέζι.", es: "Encima, apoyado." },
      "apo-desde":  { lm: "punto", mov: "desde", label: "Πάτρα", prep: "από", cap: "Έρχομαι *από* την Πάτρα.", es: "El punto de partida." },
      "apo-lazo":   { lm: "zona", mov: "lazo", label: "Κρήτη", prep: "από", cap: "Είμαι *από* την Κρήτη.", es: "De dónde sos: también από." },
      "apo-por":    { lm: "zona", mov: "por", label: "πλατεία", prep: "από", cap: "Το λεωφορείο περνάει *από* την πλατεία.", es: "Por dónde pasa: otra vez από." },
      "gia-rumbo":  { lm: "zona", mov: "rumbo", label: "Κρήτη", prep: "για", cap: "Το πλοίο φεύγει *για* την Κρήτη.", es: "El rumbo del viaje: sale para…" },
      "pros-rumbo": { lm: "zona", mov: "rumbo", label: "θάλασσα", prep: "προς", cap: "Περπατάω *προς* τη θάλασσα.", es: "Para ese lado, sin decir si llegás." },
      // las que se arman con un adverbio: sus dibujos van en las fichas (js/preposiciones.js)
      "kato-apo":    { lm: "superficie", pos: "debajo", label: "τραπέζι", prep: "κάτω από", cap: "Ο σκύλος είναι *κάτω από* το τραπέζι.", es: "Debajo." },
      "piso-apo":    { lm: "caja", pos: "detras", label: "σπίτι", prep: "πίσω από", cap: "Ο κήπος είναι *πίσω από* το σπίτι.", es: "Detrás." },
      "brosta-se":   { lm: "caja", pos: "delante", label: "μουσείο", prep: "μπροστά σε", cap: "Σε περιμένω *μπροστά στο* μουσείο.", es: "Delante, cerca." },
      "dipla-se":    { lm: "caja", pos: "lado", label: "τράπεζα", prep: "δίπλα σε", cap: "Το φαρμακείο είναι *δίπλα στην* τράπεζα.", es: "Al lado." },
      "pano-apo":    { lm: "superficie", pos: "encima", label: "τραπέζι", prep: "πάνω από", cap: "Το φως είναι *πάνω από* το τραπέζι.", es: "Arriba, sin tocar. Apoyado es πάνω σε." },
      "anamesa-se":  { lm: "dos", label: "", prep: "ανάμεσα σε", cap: "Το μπάνιο είναι *ανάμεσα στην* κουζίνα και *στο* σαλόνι.", es: "Entre dos cosas." },
      // only for the exercises
      "q-grafeio":  { lm: "caja", label: "γραφείο" },
      "q-patra":    { lm: "punto", mov: "hacia", label: "Πάτρα" },
      "q-tsanta":   { lm: "caja", label: "τσάντα" },
      "q-kanapes":  { lm: "superficie", label: "καναπές" },
      "q-maria":    { lm: "casa", label: "Μαρία" },
      "q-spiti":    { lm: "caja", mov: "desde", label: "σπίτι" },
      "q-naxos":    { lm: "zona", mov: "rumbo", label: "Νάξος" },
      "q-chorio":   { lm: "zona", mov: "por", label: "χωριό" }
    },
    blocks: [
      {
        h: "El mapa de σε: estar, ir y precisar",
        r: "*σε* no dice si **estás** o si **vas**: eso lo dice el verbo (*μένω στην Αθήνα, πάω στην Αθήνα*). Y tampoco dice si algo está adentro o encima. Para **precisar**, se le pone un adverbio delante: *μέσα σε* (adentro), *πάνω σε* (encima, apoyado).",
        fig: ["se-punto", "se-hacia", "se-casa", "mesa-se", "pano-se"],
        ex: [
          ["Η Άννα είναι *στη* Θεσσαλονίκη.", "Anna está en Salónica."],
          ["Αύριο πάω *στη* Θεσσαλονίκη.", "Mañana voy a Salónica."],
          ["Το πορτοφόλι είναι *μέσα στην* τσάντα.", "La billetera está adentro de la cartera."],
          ["Η γάτα κοιμάται *πάνω στον* καναπέ.", "La gata duerme arriba del sillón."]
        ],
        warn: "El castellano dice «adentro **de**», «arriba **de**». Acá no hay ningún «de»: *μέσα στο ψυγείο, πάνω στο τραπέζι*, con *σε* y acusativo.",
        tip: "Si se entiende solo, alcanza con *σε*: *το γάλα είναι στο ψυγείο*. El adverbio va cuando querés que quede claro.",
        qq: [
          { fig: "q-grafeio", prompt: PROMPT, stem: "Η Άννα είναι ___ γραφείο.", answer: "στο", options: ["στο", "από το", "για το"] },
          { fig: "q-patra", prompt: PROMPT, stem: "Αύριο πάω ___ Πάτρα.", answer: "στην", options: ["στην", "από την", "την"] },
          { fig: "q-tsanta", prompt: PROMPT, stem: "Τα γυαλιά μου είναι ___ τσάντα.", answer: "μέσα στην", options: ["μέσα στην", "πάνω στην", "κάτω από την"] },
          { fig: "q-kanapes", prompt: PROMPT, stem: "Το κινητό σου είναι ___ καναπέ.", answer: "πάνω στον", options: ["πάνω στον", "μέσα στον", "κάτω από τον"] },
          { fig: "q-maria", prompt: PROMPT, stem: "Το βράδυ τρώμε ___ Μαρία.", answer: "στη", options: ["στη", "από τη", "για τη"] }
        ]
      },
      {
        h: "El mapa de από, για y προς: de dónde, por dónde, para dónde",
        r: "*από* es el **origen**: de dónde venís (*έρχομαι από την Πάτρα*) y de dónde sos (*είμαι από την Κρήτη*). También es el **paso**: por dónde pasás (*περνάει από την πλατεία*, «pasa por la plaza»). *για* es el **rumbo** de un viaje (*φεύγω για την Κρήτη*, «salgo para Creta»). Y *προς*, que vas a ver de nuevo en la semana 40, es la **dirección**: «hacia», para ese lado.",
        fig: ["apo-desde", "apo-lazo", "apo-por", "gia-rumbo", "pros-rumbo"],
        ex: [
          ["Βγήκα *από* το σπίτι στις οκτώ.", "Salí de casa a las ocho."],
          ["Ο παππούς μου είναι *από* τη Νάξο.", "Mi abuelo es de Naxos."],
          ["Η γάτα μπήκε *από* το παράθυρο.", "La gata entró por la ventana."],
          ["Μεθαύριο φεύγουμε *για* τη Θεσσαλονίκη.", "Pasado mañana salimos para Salónica."],
          ["Το αυτοκίνητο πάει *προς* το λιμάνι.", "El auto va para el lado del puerto."]
        ],
        warn: "«Pasar **por** la plaza» y «entrar **por** la ventana» no llevan *για*: van con *από*. *για* mira adónde vas a llegar, no por dónde pasás.",
        tip: "Con *πάω* llegás: *πάω στην Κρήτη*. Con *φεύγω* salís: *φεύγω για την Κρήτη* si vas para allá, *φεύγω από την Κρήτη* si la dejás.",
        qq: [
          { fig: "q-spiti", prompt: PROMPT, stem: "Στις οκτώ βγαίνω ___ σπίτι.", answer: "από το", options: ["από το", "στο", "για το"] },
          { fig: "apo-lazo", prompt: PROMPT, stem: "Η γιαγιά μου είναι ___ Κρήτη.", answer: "από την", options: ["από την", "στην", "για την"] },
          { fig: "q-naxos", prompt: PROMPT, stem: "Το πλοίο φεύγει ___ Νάξο.", answer: "για τη", options: ["για τη", "από τη", "στη"] },
          { fig: "q-chorio", prompt: PROMPT, stem: "Το λεωφορείο περνάει (pasa) ___ χωριό.", answer: "από το", options: ["από το", "στο", "για το"] },
          { fig: "apo-desde", prompt: PROMPT, stem: "Το λεωφορείο έρχεται ___ Πάτρα.", answer: "από την", options: ["από την", "στην", "για την"] }
        ]
      }
    ]
  };
})(typeof window !== "undefined" ? window : this);
