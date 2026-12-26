/*
 * Contrastes del griego (docs/js/contrastes.js explica el formato).
 *
 * conosin: qué pide cada verbo, contra el castellano.  En griego la mayoría de los verbos
 * que acá llevan «a», «de», «en» o «con» van directo, con acusativo: βοηθάω τον Νίκο,
 * θυμάμαι τον παππού, σκέφτομαι τη Μαρία.
 */
(function (root) {
  "use strict";
  var NADA = 0, SE = 1, ME = 2, GIA = 3, APO = 4;
  root.CONTRASTES_DATA = [
    {
      id: "conosin", tipo: "con", week: 11, t: "βοηθάω τον Νίκο · μιλάω με τον Νίκο", sub: "Los verbos con o sin preposición", lengua: "el griego", junta: { "στη": "σε", "στην": "σε", "στον": "σε", "στο": "σε", "στα": "σε", "στους": "σε", "στις": "σε" },
      por: "Ayudar **a**, acordarse **de**, soñar **con**, pensar **en**: el castellano pone cuatro preposiciones distintas y el griego, ninguna. El que recibe la acción va directo, sin -ς. Los que sí piden una se aprenden **con el verbo**.",
      g: [
        { n: "nada", op: "sin nada", es: "sin nada", vin: "p-nada" },
        { n: "σε", p: "σε", es: "a, en", cast: "a|en", vin: "p-a" },
        { n: "με", p: "με", es: "con", cast: "con", vin: "p-con" },
        { n: "για", p: "για", es: "por, para, sobre", cast: "por|para", vin: "p-para" },
        { n: "από", p: "από", es: "de, desde", cast: "de", vin: "p-desde" }
      ],
      claves: [
        [11, "La «a» de persona no existe en griego: *βλέπω **τον** Νίκο, περιμένω **τον** Νίκο, βοηθάω **τον** Νίκο*.", 0, 1],
        [11, "Dar, escribir y decir le mandan algo a alguien: ahí sí va *σε*, pegada al artículo. *Δίνω το βιβλίο **στην** Άννα*.", 0, 1],
        [11, "*Θυμάμαι* ya es «acordarse **de**» y *ονειρεύομαι*, «soñar **con**»: la preposición está adentro del verbo.", 0, 1],
        [11, "Dos maneras de llamar: *παίρνω τηλέφωνο **τη** μαμά*, sin nada; *τηλεφωνώ **στη** μαμά*, con *σε*."],
        [11, "Reírse **de** algo es *γελάω **με***; parecerse **a** alguien, *μοιάζω **με***."]
      ],
      pareja: {
        "παίρνω τηλέφωνο": "*Παίρνω τηλέφωνο **τη** μαμά*, sin nada. El otro «llamar», *τηλεφωνώ*, lleva *σε*.",
        "τηλεφωνώ": "*Τηλεφωνώ **στη** μαμά*. En cambio, *παίρνω τηλέφωνο **τη** μαμά*, sin nada."
      },
      verbos: [
        ["βοηθάω", "ayudar **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["περιμένω", "esperar **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["βλέπω", "ver **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["ξέρω", "conocer **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["ρωτάω", "preguntarle **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["ψάχνω", "buscar **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["ακούω", "escuchar **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["παίρνω τηλέφωνο", "llamar **a** alguien", NADA, "sin", 11, "κάποιον", "τηλέφωνο"],
        ["ευχαριστώ", "agradecerle **a** alguien", NADA, "sin", 11, "κάποιον"],
        ["συναντάω", "encontrarse **con** alguien", NADA, "sin", 11, "κάποιον"],
        ["θυμάμαι", "acordarse **de** alguien", NADA, "sin", 11, "κάποιον"],
        ["φοβάμαι", "tenerle miedo **a** algo", NADA, "sin", 11, "κάτι"],
        ["σκέφτομαι", "pensar **en** alguien", NADA, "sin", 11, "κάποιον"],
        ["ονειρεύομαι", "soñar **con** algo", NADA, "sin", 11, "κάτι"],
        ["παντρεύομαι", "casarse **con** alguien", NADA, "sin", 11, "κάποιον"],
        ["παίζω", "jugar **a** algo", NADA, "sin", 11, "ποδόσφαιρο"],
        ["ξεχνάω", "olvidarse **de** algo", NADA, "sin", 26, "κάτι", "ξεχάσεις|ξέχασα"],
        ["ερωτεύομαι", "enamorarse **de** alguien", NADA, "sin", 37, "κάποιον", "ερωτεύτηκε"],
        ["εμπιστεύομαι", "confiar **en** alguien", NADA, "sin", 37, "κάποιον"],
        ["απαντάω", "contestar algo", SE, "con", 11, "κάτι"],
        ["μοιάζω", "parecerse **a** alguien", ME, "otra", 11, "κάποιον"],
        ["γελάω", "reírse **de** algo", ME, "otra", 11, "κάτι"],
        ["ασχολούμαι", "ocuparse **de** algo", ME, "otra", 37, "κάτι", "ασχολείται"],
        ["μιλάω", "hablar **con** alguien", ME, "igual", 11, "κάποιον"],
        ["δίνω", "darle algo **a** alguien", SE, "igual", 11, "κάποιον"],
        ["γράφω", "escribirle **a** alguien", SE, "igual", 11, "κάποιον"],
        ["τηλεφωνώ", "llamar por teléfono **a** alguien", SE, "igual", 11, "κάποιον"],
        ["φτάνω", "llegar **a** un lugar", SE, "igual", 11, "ένα μέρος"],
        ["πιστεύω", "creer **en** algo", SE, "igual", 11, "κάτι"],
        ["φεύγω", "irse **de** un lugar", APO, "igual", 11, "ένα μέρος"],
        ["εξαρτάται", "depender **de** alguien", APO, "igual", 11, "κάποιον"]
      ],
      items: [
        [11, "Περιμένω ___ μπροστά στο σινεμά.", "τον Νίκο", "Espero a Nikos delante del cine.", "περιμένω", [["στον Νίκο", SE], ["με τον Νίκο", ME]]],
        [11, "Βοηθάω ___ στην κουζίνα.", "τη μαμά", "Ayudo a mamá en la cocina.", "βοηθάω", [["στη μαμά", SE], ["με τη μαμά", ME]]],
        [11, "Ρωτάω ___ πού είναι ο σταθμός.", "τη Μαρία", "Le pregunto a María dónde está la estación.", "ρωτάω", [["στη Μαρία", SE], ["από τη Μαρία", APO]]],
        [11, "Βλέπω ___ κάθε Πέμπτη.", "τη γιαγιά", "Veo a la abuela todos los jueves.", "βλέπω", [["στη γιαγιά", SE], ["με τη γιαγιά", ME]]],
        [11, "Ξέρεις ___;", "τον φίλο μου", "¿Conocés a mi amigo?", "ξέρω", [["στον φίλο μου", SE], ["με τον φίλο μου", ME]]],
        [11, "Ψάχνω ___. Είναι εδώ;", "τον Γιώργο", "Busco a Yorgos. ¿Está acá?", "ψάχνω", [["στον Γιώργο", SE], ["με τον Γιώργο", ME]], "", ["για τον Γιώργο"]],
        [11, "Παίρνω τηλέφωνο ___ το βράδυ.", "τη μαμά μου", "Llamo a mi mamá a la noche.", "παίρνω τηλέφωνο", [["στη μαμά μου", SE], ["με τη μαμά μου", ME]]],
        [11, "Τηλεφωνώ ___ το βράδυ.", "στη μαμά μου", "Llamo por teléfono a mi mamá a la noche.", "τηλεφωνώ", [["τη μαμά μου", NADA], ["με τη μαμά μου", ME]]],
        [11, "Φοβάμαι ___.", "τον σκύλο", "Le tengo miedo al perro.", "φοβάμαι", [["στον σκύλο", SE], ["από τον σκύλο", APO]]],
        [11, "Σκέφτομαι ___ όλη μέρα.", "τη Μαρία", "Pienso en María todo el día.", "σκέφτομαι", [["στη Μαρία", SE], ["με τη Μαρία", ME]]],
        [11, "Ονειρεύομαι ___.", "τη θάλασσα", "Sueño con el mar.", "ονειρεύομαι", [["με τη θάλασσα", ME], ["στη θάλασσα", SE]]],
        [11, "Παίζω ___ το Σάββατο.", "ποδόσφαιρο", "Juego al fútbol (ποδόσφαιρο) los sábados.", "παίζω", [["σε ποδόσφαιρο", SE], ["με ποδόσφαιρο", ME]]],
        [11, "Συναντάω ___ στο κέντρο.", "την Άννα", "Me encuentro con Anna en el centro.", "συναντάω", [["με την Άννα", ME], ["στην Άννα", SE]]],
        [11, "Παντρεύεται ___ τον Ιούνιο.", "τον Γιάννη", "Se casa con Yannis en junio.", "παντρεύομαι", [["από τον Γιάννη", APO], ["στον Γιάννη", SE]], "También se dice *με τον Γιάννη*.", ["με τον Γιάννη"]],
        [11, "Ακούω ___.", "τον Νίκο", "Escucho a Nikos.", "ακούω", [["στον Νίκο", SE], ["από τον Νίκο", APO]]],
        [11, "Ευχαριστώ ___ για το δώρο.", "τη Μαρία", "Le agradezco a María el regalo.", "ευχαριστώ", [["στη Μαρία", SE], ["από τη Μαρία", APO]]],
        [11, "Μιλάω ___ κάθε μέρα.", "με τον Νίκο", "Hablo con Nikos todos los días.", "μιλάω", [["τον Νίκο", NADA], ["από τον Νίκο", APO]], "*Μιλάω στον Νίκο* es «le hablo», y también está bien.", ["στον Νίκο"]],
        [11, "Δίνω το βιβλίο ___.", "στην Άννα", "Le doy el libro a Anna.", "δίνω", [["την Άννα", NADA], ["με την Άννα", ME]]],
        [11, "Γράφω ένα μήνυμα ___.", "στον Νίκο", "Le escribo un mensaje a Nikos.", "γράφω", [["τον Νίκο", NADA], ["με τον Νίκο", ME]]],
        [11, "Φεύγω ___ στις οκτώ.", "από το σπίτι", "Me voy de casa a las ocho.", "φεύγω", [["το σπίτι", NADA], ["με το σπίτι", ME]]],
        [11, "Φτάνω ___ στις δέκα.", "στο γραφείο", "Llego a la oficina a las diez.", "φτάνω", [["το γραφείο", NADA], ["με το γραφείο", ME]]],
        [11, "Μοιάζει ___.", "με τη μαμά της", "Se parece a su mamá.", "μοιάζω", [["τη μαμά της", NADA], ["από τη μαμά της", APO]], "También se dice *στη μαμά της*.", ["στη μαμά της"]],
        [11, "Όλοι γελάνε ___.", "με τον Νίκο", "Todos se ríen de Nikos.", "γελάω", [["από τον Νίκο", APO], ["τον Νίκο", NADA]]],
        [11, "Πιστεύω ___.", "στην αγάπη", "Creo en el amor (η αγάπη).", "πιστεύω", [["την αγάπη", NADA], ["από την αγάπη", APO]]],
        [11, "Δεν ξέρω. Εξαρτάται ___.", "από τον Νίκο", "No sé. Depende de Nikos.", "εξαρτάται", [["στον Νίκο", SE], ["με τον Νίκο", ME]]],
        [14, "Απαντάω ___ αύριο.", "στο μήνυμα", "Contesto el mensaje mañana.", "απαντάω", [["το μήνυμα", NADA], ["από το μήνυμα", APO]]],
        [15, "Θυμάμαι ___.", "τον παππού", "Me acuerdo del abuelo.", "θυμάμαι", [["από τον παππού", APO], ["στον παππού", SE]]],
        [26, "Μην ξεχάσεις ___!", "τα κλειδιά", "¡No te olvides de las llaves!", "ξεχνάω", [["από τα κλειδιά", APO], ["στα κλειδιά", SE]]],
        [37, "Ο Νίκος ερωτεύτηκε ___.", "τη Μαρία", "Nikos se enamoró de María.", "ερωτεύομαι", [["από τη Μαρία", APO], ["με τη Μαρία", ME]]],
        [37, "Εμπιστεύομαι ___.", "την Άννα", "Confío en Anna.", "εμπιστεύομαι", [["στην Άννα", SE], ["με την Άννα", ME]]],
        [37, "Ασχολείται ___.", "με τα παιδιά", "Se ocupa de los chicos.", "ασχολούμαι", [["από τα παιδιά", APO], ["τα παιδιά", NADA]]]
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
