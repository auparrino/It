/* Enigmas del griego (docs/js/enigmas.js; los controla tools/lib/check_enigmas.js). */
(function (root) {
  "use strict";
  root.ENIGMAS_DATA = [
    { id: "en-01", tipo: "quien", week: 21, emoji: "📷", title: "Επτά κύριοι, τρεις καρέκλες", es: "Siete señores, tres sillas",
      intro: "Atenas, abril de 1896. Se juegan los primeros Juegos Olímpicos modernos, y el fotógrafo Albert Meyer retrata al comité que los inventó. Son siete, de siete países, y nadie anotó quién es quién. Quedaron una nota suya y las postales que mandaron esa semana.",
      q: "¿Quién es cada uno, y cuál era el presidente?",
      // de izquierda a derecha, mirando la foto
      filas: [{ n: "de pie, atrás", l: ["A", "B", "C", "D"] }, { n: "sentados, adelante", l: ["E", "F", "G"] }],
      piezas: [
        { id: "coubertin", n: "Pierre de Coubertin", c: "Coubertin", sub: "francés, barón" },
        { id: "vikelas", n: "Dimitrios Vikelas", c: "Vikelas", sub: "griego, escritor" },
        { id: "butovski", n: "Alekséi Butovski", c: "Butovski", sub: "ruso, general" },
        { id: "balck", n: "Viktor Balck", c: "Balck", sub: "sueco, militar" },
        { id: "kemeny", n: "Ferenc Kemény", c: "Kemény", sub: "húngaro, director de escuela" },
        { id: "guth", n: "Jiří Guth", c: "Guth", sub: "checo, profesor" },
        { id: "gebhardt", n: "Willibald Gebhardt", c: "Gebhardt", sub: "alemán, doctor" }
      ],
      sol: { gebhardt: "A", guth: "B", kemeny: "C", balck: "D", coubertin: "E", vikelas: "F", butovski: "G" },
      pistas: { coubertin: 1, vikelas: 1, butovski: 2, balck: 2, kemeny: 3, guth: 4, gebhardt: 4 },
      docs: [
        { tipo: "Nota del fotógrafo a su ayudante",
          text: "Επτά κύριοι, επτά χώρες και μόνο τρεις καρέκλες! Οι τρεις κάθονται μπροστά και οι τέσσερις στέκονται πίσω τους. Στη μέση κάθεται ο πρόεδρος της επιτροπής. Βάλε τα ονόματα, σε παρακαλώ: εγώ δεν τα ξέρω.",
          gloss: { "κύριοι": "señores", "στέκονται": "estar de pie", "μέση": "medio", "πρόεδρος": "presidente", "επιτροπής": "comité", "καρέκλες": "sillas", "χώρες": "países" } },
        { tipo: "Postal de Coubertin a un amigo",
          text: "Φτάσαμε μαζί, ο Βικέλας κι εγώ. Μου έδειξε την καρέκλα στη μέση, αλλά δεν κάθισα. Γέλασε, κάθισε εκεί και με φώναξε δίπλα του. «Εσύ θα καθίσεις εδώ μια άλλη μέρα», μου είπε.",
          gloss: { "Γέλασε": "reírse", "φώναξε": "llamar", "μέση": "medio", "έδειξε": "mostrar" } },
        { tipo: "Postal del general Butovski a su mujer",
          text: "Αγαπητή μου, με πονάνε τα πόδια μου! Έφτασα τελευταίος και καρέκλα δεν υπήρχε. Ο Σουηδός καθόταν. Με είδε, σηκώθηκε αμέσως και μου έδωσε τη θέση του. Τώρα στέκεται ακριβώς πίσω μου. Δίπλα μου κάθεται ένας συγγραφέας και μιλάμε για βιβλία.",
          gloss: { "Αγαπητή": "querida", "τελευταίος": "último", "υπήρχε": "haber", "Σουηδός": "sueco", "θέση": "lugar", "συγγραφέας": "escritor", "στέκεται": "estar de pie", "ακριβώς": "exactamente, justo" } },
        { tipo: "Postal de Kemény a sus alumnos",
          text: "Αγαπητά μου παιδιά, εγώ δεν κάθομαι. Στέκομαι ανάμεσα στον Σουηδό και στον καλό μου φίλο. Είναι κι αυτός δάσκαλος, και μιλάμε όλη μέρα για το σχολείο.",
          gloss: { "Αγαπητά": "queridos", "Στέκομαι": "estar de pie", "Σουηδό": "sueco", "ανάμεσα": "entre" } },
        { tipo: "Postal de Gebhardt a su madre",
          text: "Μητέρα, κοίτα τη φωτογραφία: πίσω, στην άκρη αριστερά, είμαι εγώ. Δίπλα μου στέκεται ο φίλος του Ούγγρου. Δεν κατάλαβα το όνομά του.",
          gloss: { "άκρη": "punta", "Ούγγρου": "húngaro", "στέκεται": "estar de pie", "κοίτα": "mirar" } }
      ],
      final: { q: "¿Quién era el presidente del comité?", a: "F",
        no: { E: "Es lo que todos creen: Coubertin inventó los Juegos. Pero ¿en qué silla dice el fotógrafo que estaba el presidente?" },
        nada: "La nota del fotógrafo dice dónde estaba sentado el presidente." },
      // la forma que decide · lo que dice · lo que parece decir (para el control y para el final)
      trampas: [
        ["δεν κάθισα… κάθισε εκεί", "«No me senté; se sentó él ahí.» En griego *-α* es yo y *-ε* es él o ella, al revés de lo que suena. El que lo lee como «cantó, canté» sienta a Coubertin en el medio, que además es lo que uno espera."],
        ["Με είδε, σηκώθηκε αμέσως και μου έδωσε τη θέση του", "«Me vio, se levantó y me dio su lugar.» *με* es «a mí»: el que se levanta es el sueco. Leído al revés, el general se queda de pie, muy caballero, y el sueco sentado; pero Kemény lo tiene al lado, atrás."],
        ["ο φίλος του Ούγγρου", "«El amigo **del** húngaro», no «su amigo húngaro». El que está al lado de Gebhardt no es Kemény: es el amigo de Kemény."]
      ],
      fin: { t: "El del medio no es Coubertin",
        p: "Es Dimitrios Vikelas, el escritor. El primer presidente del Comité Olímpico fue griego porque la regla decía que presidía alguien del país de los Juegos siguientes. Coubertin vino después: *Εσύ θα καθίσεις εδώ μια άλλη μέρα*.",
        foto: ["https://commons.wikimedia.org/wiki/Special:FilePath/Ioc_ath06.jpg?width=900", "La foto de Albert Meyer. De pie: Gebhardt, Guth, Kemény y Balck. Sentados: Coubertin, Vikelas y Butovski."] },
      real: "La foto y los lugares son ciertos, y Vikelas presidió hasta que terminaron esos Juegos. Las postales y lo de la silla son inventados. Entre los fundadores había un argentino que no está en la foto: José Benjamín Zubiaur, rector del Colegio Nacional de Concepción del Uruguay.",
      src: [["La foto (Wikimedia Commons)", "https://commons.wikimedia.org/wiki/File:Ioc_ath06.jpg"], ["Dimitrios Vikelas (Wikipedia, en inglés)", "https://en.wikipedia.org/wiki/Demetrius_Vikelas"],
            ["Los fundadores de 1894 (Journal of Olympic History, PDF)", "https://isoh.org/wp-content/uploads/2019/04/rebels-of-1894.pdf"]] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
