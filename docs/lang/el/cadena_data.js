/*
 * Cadenas de casos (4.3): una historia mínima donde la misma palabra vuelve
 * en distintos casos.  El que aprende ya sabe qué función cumple; lo que
 * falla es la forma (Kolioussi 2005, con hispanohablantes).
 *
 * { id, week, t, es, f: [sus formas], text: con los huecos entre *asteriscos*,
 *   gloss: { palabra que todavía no se enseñó: castellano },
 *   why: [por qué en cada lugar, en orden] }
 * Control: node tools/lib/check_expediente.js el
 */
(function (root) {
  "use strict";

  root.CADENA_DATA = [
    { id: "cd-01", week: 6, t: "ο σταθμός", es: "la estación", f: ["ο σταθμός", "τον σταθμό", "στον σταθμό"],
      text: "— Συγγνώμη, πού είναι *ο σταθμός*; — Μακριά. Εδώ είναι το λιμάνι. — Αλλά το λεωφορείο πάει *στον σταθμό*; — Όχι, το λεωφορείο πάει στην παραλία. — Και η ταβέρνα απέναντι από *τον σταθμό*; Εκεί είναι η Μαρία. — Δεν ξέρω *τον σταθμό*, ξέρω την ταβέρνα! Πάμε με το αυτοκίνητο: εκεί κοντά είναι και *ο σταθμός*.",
      why: ["El que está en algún lado: sujeto.", "Adónde va: *σε* + *τον*, en una palabra.", "Después de *από*, acusativo.", "Lo que no conoce: acusativo.", "Va al final, pero es el que está ahí: sujeto."] },

    { id: "cd-02", week: 9, t: "ο χυμός", es: "el jugo", f: ["χυμός", "χυμό", "χυμοί", "χυμούς"],
      text: "— Καλημέρα! Θέλω έναν *χυμό*, παρακαλώ. — Έχουμε πολλούς *χυμούς*, και είναι φρέσκοι. Ο κόκκινος *χυμός* είναι με ντομάτα και ο πράσινος με μήλο. — Η ντομάτα δεν μου αρέσει. Αλλά μου αρέσουν οι *χυμοί* με πορτοκάλι. — Ορίστε! Από την Κρήτη! — Ευχαριστώ. Και πόσο κάνει ο *χυμός*; — Εννέα ευρώ. — Εννέα; Συγγνώμη, τώρα θέλω ένα νερό…",
      gloss: { "πολλούς": "muchos" },
      why: ["Lo que quiere: acusativo, sin *-ς*.", "Los que tienen: acusativo plural, *-ους*.", "El que es de tomate: sujeto.", "Los que le gustan: en griego son el sujeto, plural.", "El que cuesta: sujeto."] },

    { id: "cd-03", week: 9, t: "ο φίλος", es: "el amigo", f: ["φίλος", "φίλο", "φίλοι", "φίλους"],
      text: "Έχω έναν *φίλο* στην Αθήνα, τον Νίκο. Ο Νίκος έχει πολλούς *φίλους*. Το Σάββατο οι *φίλοι* του πάνε στην ταβέρνα: τρώνε ψάρι, πίνουν κρασί και μιλάνε. Ο Νίκος αγαπάει τους *φίλους* του και θέλει τρία μπουκάλια! Και ο λογαριασμός; Εκεί είναι ένας καλός *φίλος* και πληρώνει: εγώ.",
      gloss: { "πολλούς": "muchos" },
      why: ["Lo que tengo: acusativo, uno solo.", "Los que tiene: acusativo plural, *-ους*.", "Los que van: sujeto, plural.", "A los que quiere: acusativo plural.", "Con *είναι*, y es el que paga: nominativo."] },

    { id: "cd-04", week: 15, t: "ο γείτονας", es: "el vecino", f: ["ο γείτονας", "τον γείτονα", "του γείτονα", "οι γείτονες"],
      text: "Χθες έχασα τη γάτα μου. Ρώτησα *τον γείτονα*, αλλά *ο γείτονας* δεν την είδε. Μετά άκουσα κάτι πίσω από την πόρτα *του γείτονα*. «Είναι ο σκύλος μου», μου είπε *ο γείτονας*. Αλλά ο σκύλος *του γείτονα* κάνει «νιάου»; Τώρα το ξέρουν και *οι γείτονες* από τον τρίτο όροφο: η γάτα μου έχει δύο σπίτια.",
      gloss: { "νιάου": "miau" },
      why: ["Al que le pregunté: acusativo.", "El que no la vio: sujeto.", "La puerta **de** él: genitivo.", "El que habla: sujeto, aunque vaya después.", "El perro **de** él: genitivo.", "Los que lo saben: sujeto, plural."] },

    { id: "cd-05", week: 16, t: "το μάθημα", es: "la clase", f: ["το μάθημα", "του μαθήματος", "τα μαθήματα", "των μαθημάτων"],
      text: "Στον Πέτρο αρέσουν *τα μαθήματα* της κυρίας Ελένης, αλλά έρχεται πάντα στις επτά. Χθες, πριν αρχίσει *το μάθημα*, η κυρία Ελένη τού έδωσε ένα χαρτί με τις ώρες όλων *των μαθημάτων* για έναν μήνα. Ο Πέτρος το διάβασε δύο φορές. «Η αρχή αυτού *του μαθήματος* είναι στις έξι; Και εγώ μαθαίνω ελληνικά μόνο από τη μέση!» Σήμερα ήρθε στις έξι, αλλά την Πέμπτη *το μάθημα* αρχίζει στις επτά!",
      gloss: { "πριν αρχίσει": "antes de que empezara", "ώρες": "horas", "όλων": "de todos, de todas" },
      why: ["Lo que le gusta es el sujeto en griego, plural.", "La que iba a empezar: sujeto.", "Las horas **de** las clases: genitivo plural.", "El comienzo **de** la clase: genitivo, *-ματος*.", "La que es a las siete: sujeto."] },

    { id: "cd-06", week: 18, t: "ο φίλος μου", es: "mi amigo", f: ["φίλος", "φίλο", "φίλου", "φίλε"],
      text: "Ο *φίλος* μου ο Πέτρος αγόρασε αυτοκίνητο. Πήγα στο σπίτι του *φίλου* μου και του είπα: «Τι ωραίο, *φίλε* μου! Πάμε μια βόλτα;» Μπήκα στο αυτοκίνητο με τον *φίλο* μου. Πέντε λεπτά, δέκα λεπτά… τίποτα. «Έλα, *φίλε*, θα αργήσουμε!» Μετά ο *φίλος* μου με κοίταξε και μου έδωσε το κλειδί: «Εγώ δεν ξέρω να οδηγώ. Εσύ;»",
      gloss: { "λεπτά": "minutos" },
      why: ["El que compró: sujeto.", "La casa **de** mi amigo: genitivo.", "Le hablo a él: vocativo, *-ε*.", "Después de *με*, acusativo.", "Lo llamo: vocativo.", "El que me miró: sujeto."] },

    { id: "cd-07", week: 20, t: "ο ψαράς", es: "el pescador", f: ["ψαράς", "ψαρά", "ψαράδες", "ψαράδων"],
      text: "Στο λιμάνι ζούσε ένας παλιός *ψαράς*. Οι άλλοι *ψαράδες* γύριζαν κάθε πρωί με πολλά ψάρια, αλλά η τσάντα του *ψαρά* δεν είχε ποτέ τίποτα. Μια μέρα ρώτησα τον *ψαρά* γιατί. «Εγώ πάω για τη θάλασσα», μου είπε. «Και τι τρως;» Γέλασε και μου έδειξε την ταβέρνα των *ψαράδων*: «Ψάρια. Τα αγοράζω από τους άλλους *ψαράδες*.»",
      why: ["El que vivía ahí: sujeto.", "Los que volvían: sujeto; en plural suma *-δες*.", "La bolsa **del** pescador: genitivo, igual al acusativo.", "Al que le pregunté: acusativo.", "La taberna **de** los pescadores: genitivo plural.", "Después de *από*, acusativo plural, igual al sujeto."] },

    { id: "cd-08", week: 21, t: "η γυναίκα", es: "la mujer", f: ["η γυναίκα", "τη γυναίκα", "της γυναίκας", "οι γυναίκες", "των γυναικών"],
      text: "Στο καφενείο του χωριού δεν έμπαιναν ποτέ *οι γυναίκες*. Μια μέρα μπήκε *η γυναίκα* του δασκάλου, κάθισε σε ένα τραπέζι και είπε: «Έναν καφέ». Όλοι κοίταζαν *τη γυναίκα* και κανείς δεν μιλούσε. Μόνο το ποτήρι *της γυναίκας* ακουγόταν. Την Κυριακή ήρθαν άλλες δύο, και μετά πέντε. Τώρα η Κυριακή είναι η μέρα όλων *των γυναικών*, και *οι γυναίκες* μένουν εκεί μέχρι το βράδυ.",
      gloss: { "έμπαιναν": "entraban", "όλων": "de todas" },
      why: ["Las que no entraban: sujeto, plural.", "La que entró: sujeto.", "A la que miraban: acusativo; la *-ν* cae delante de *γ*.", "El vaso **de** la mujer: genitivo.", "El día **de** las mujeres: genitivo plural, con el acento al final.", "Las que se quedan: sujeto, plural."] },

    { id: "cd-09", week: 23, t: "ο μικρός αδελφός", es: "el hermano menor", f: ["ο μικρός αδελφός", "τον μικρό αδελφό", "του μικρού αδελφού", "οι μικροί αδελφοί"],
      text: "Όταν έσπασε το παράθυρο, η μητέρα μου κοίταξε εμένα, όχι *τον μικρό αδελφό* μου. Η μπάλα ήταν *του μικρού αδελφού* μου, αλλά εκείνη τη στιγμή *ο μικρός αδελφός* μου κοιμόταν. Έτσι είπε. Γιατί *οι μικροί αδελφοί* είναι πάντα αθώοι; Πέρασαν τριάντα χρόνια, και σήμερα *ο μικρός αδελφός* μου είναι δικαστής.",
      gloss: { "Πέρασαν": "pasaron" },
      why: ["Al que no miró: acusativo.", "La pelota era **de** él: genitivo, las dos palabras.", "El que dormía: sujeto.", "Los que son inocentes: sujeto, plural.", "El que es juez: sujeto."] },

    { id: "cd-10", week: 34, t: "το κράτος", es: "el Estado", f: ["το κράτος", "του κράτους", "τα κράτη", "των κρατών"],
      text: "Λένε ότι ένας βασιλιάς δήλωσε κάποτε πως *το κράτος* ήταν αυτός. Όταν πέθανε, όμως, οι νόμοι *του κράτους* συνέχισαν να ισχύουν, και οι υπάλληλοί του πήγαν κανονικά στη δουλειά τους. Έτσι γίνεται σε όλα *τα κράτη*: οι άρχοντες φεύγουν και *το κράτος* μένει. Μένουν και τα χρέη του, βέβαια. Γι' αυτό η ιστορία όλων *των κρατών* είναι πιο μεγάλη από την ιστορία των βασιλιάδων.",
      gloss: { "όμως": "sin embargo", "όλων": "de todos" },
      why: ["El que «era él»: sujeto.", "Las leyes **del** Estado: genitivo, *-ους*.", "Después de *σε*, acusativo: el plural es *κράτη*.", "El que queda: sujeto.", "La historia **de** los Estados: genitivo plural."] },

    { id: "cd-11", week: 35, t: "η έξοδος", es: "la salida", f: ["η έξοδος", "την έξοδο", "της εξόδου", "οι έξοδοι", "τις εξόδους"],
      text: "Το θέατρο ήταν παλιό, και η πινακίδα έλεγε ότι *η έξοδος* ήταν δεξιά. Το βράδυ του σεισμού όλοι έτρεξαν δεξιά, αλλά η πόρτα *της εξόδου* ήταν κλειδωμένη. «Πού είναι όλες *οι έξοδοι*;» φώναζε ο διευθυντής στον υπάλληλο. Τότε ένα παιδί έδειξε *την έξοδο* που κανείς δεν είχε σκεφτεί: το παράθυρο. Από τότε, πριν αρχίσει το έργο, ο διευθυντής ελέγχει ο ίδιος *τις εξόδους*, μία μία.",
      why: ["La que estaba a la derecha: sujeto. Termina en *-ος* y es femenina.", "La puerta **de** la salida: genitivo, y el acento baja.", "Las que busca, todas: sujeto de *είναι*, plural.", "Lo que mostró: acusativo.", "Lo que controla, en plural: *-ους* también en femenino."] },

    { id: "cd-12", week: 36, t: "ο συγγραφέας", es: "el escritor", f: ["ο συγγραφέας", "τον συγγραφέα", "του συγγραφέα", "οι συγγραφείς", "των συγγραφέων"],
      text: "Χθες ήρθε στην τάξη *ο συγγραφέας* του βιβλίου που διαβάζουμε. Μια μαθήτρια ρώτησε *τον συγγραφέα* τι σημαίνει το τέλος. «Δεν ξέρω», απάντησε εκείνος. Κανείς δεν μίλησε. «Νομίζετε ότι *οι συγγραφείς* έχουν όλες τις απαντήσεις; Η δουλειά όλων *των συγγραφέων* είναι οι ερωτήσεις.» Στο βιβλίο της μαθήτριας, κάτω από την υπογραφή *του συγγραφέα*, υπάρχει μόνο ένα «;».",
      gloss: { "όλων": "de todos" },
      why: ["El que vino: sujeto, aunque vaya después.", "A quien le preguntó: acusativo.", "Los que tienen: sujeto; el plural es *-είς*.", "El trabajo **de** los escritores: genitivo plural.", "La firma **del** escritor: genitivo."] },

    { id: "cd-13", week: 40, t: "ο οποίος", es: "el cual, que", f: ["ο οποίος", "τον οποίο", "του οποίου", "στον οποίο", "οι οποίοι"],
      text: "Ο γείτονας, *ο οποίος* δεν χαιρετάει ποτέ κανέναν, έγραψε ένα γράμμα στον Νίκο, *στον οποίο* δεν είχε μιλήσει ποτέ. Το γράμμα αφορούσε έναν σκύλο, *του οποίου* η φωνή ακουγόταν όλη τη νύχτα. Ο Νίκος απάντησε ότι ο σκύλος, *τον οποίο* άκουγε και ο ίδιος, δεν ήταν δικός του. Από τότε οι δύο άντρες, *οι οποίοι* δεν κοιμούνται καθόλου, πίνουν τσάι μαζί στις τρεις το πρωί.",
      why: ["El vecino es el que no saluda: sujeto.", "Hablarle **a** él: *σε* + acusativo.", "La voz **de** ese perro, «cuya voz»: genitivo.", "El perro es lo que oía: acusativo.", "Los que no duermen: sujeto, plural."] },

    { id: "cd-14", week: 42, t: "η κυβέρνηση", es: "el gobierno", f: ["η κυβέρνηση", "την κυβέρνηση", "της κυβέρνησης", "οι κυβερνήσεις", "των κυβερνήσεων"],
      text: "Τη Δευτέρα *η κυβέρνηση* ανακοίνωσε ότι οι τιμές δεν θα αυξηθούν. Την Τρίτη, σύμφωνα με πηγές *της κυβέρνησης*, μπορεί να αυξηθούν λίγο. Την Τετάρτη ένας δημοσιογράφος ρώτησε *την κυβέρνηση* τι ισχύει. «Εξαρτάται», του απάντησαν. Στο καφενείο κανείς δεν σχολίασε το θέμα. «Έτσι κάνουν *οι κυβερνήσεις*», είπε μόνο ο παππούς μου, ο οποίος έχει δει τριάντα. «Οι υποσχέσεις όλων *των κυβερνήσεων* είναι σαν τον καιρό: πάρε ομπρέλα.»",
      gloss: { "όλων": "de todos" },
      why: ["La que anunció: sujeto.", "Fuentes **del** gobierno: genitivo.", "A quien le preguntó: acusativo.", "Los que hacen eso: sujeto, plural.", "Las promesas **de** los gobiernos: genitivo plural, y el acento baja."] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
