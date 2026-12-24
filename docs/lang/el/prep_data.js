/*
 * Fichas de las preposiciones griegas: con qué se usa cada una, cuándo, qué
 * verbos la piden y cuál es la trampa del castellano.  Para estudiar y para
 * consultar.  Solo los datos.
 *
 * Cada ficha: p, la preposición (o el grupo que se estudia junto); week, la
 * semana en que el curso la enseña por primera vez; es, los equivalentes;
 * idea, lo que tienen en común sus usos; caso, qué caso pide; junta, con qué
 * artículos se funde (en griego, solo *σε*); usos (t, con, cuando, week y
 * ejemplos); verbos que la piden; fijas, expresiones hechas; ojo, la trampa;
 * q, preguntas (u: el uso que practica cada una).
 *
 * Las combinaciones con adverbio van en dos fichas, igual que en los mapas
 * (mapas_data.js) y en los duelos: con *σε*, lo pegado o cercano (*πάνω σε,
 * μέσα σε, δίπλα σε*); con *από*, lo separado (*κάτω από, πίσω από, μακριά
 * από*).
 */
(function (root) {
  "use strict";
  root.PREP_DATA = { preps: [
    {
      p: "σε", vin: "p-a",
      week: 4,
      es: "en, a",
      idea: "El punto donde algo está o adonde llega: si es «en» o «a» lo dice el verbo, no la preposición.",
      caso: "Siempre acusativo: *στον σταθμό, σε έναν φίλο*.",
      junta: [["τον", "στον", 9], ["την", "στην", 9], ["το", "στο", 9], ["τους", "στους", 9], ["τις", "στις", 9], ["τα", "στα", 9]],
      usos: [
        { t: "Dónde está", con: "un lugar, con *είμαι, μένω, δουλεύω, κάθομαι*", cuando: "Cuando no hay movimiento: es nuestro «en».", week: 4,
          ex: [["Μένω *στην* Αθήνα.", "Vivo en Atenas."], ["Η Μαρία δουλεύει *στο* Μπουένος Άιρες.", "María trabaja en Buenos Aires."]] },
        { t: "Adónde va", con: "un lugar o una persona, con *πάω, έρχομαι, φτάνω, μπαίνω*", cuando: "Cuando llegás a un lugar, y también «a lo de» alguien.", week: 6,
          ex: [["Πάω *στο* λιμάνι.", "Voy al puerto."], ["Πάμε *στη* θάλασσα με το λεωφορείο;", "¿Vamos al mar en colectivo?"], ["Πάω *στον* Νίκο.", "Voy a lo de Nikos."]] },
        { t: "A qué hora, qué día del mes", con: "la hora y la fecha con número (*στις 25 Μαρτίου*)", cuando: "Con la hora y el número del día. Los días de la semana, los meses y las estaciones van sin *σε*, solo con el artículo.", week: 7,
          ex: [["Το μάθημα είναι *στις* έξι.", "La clase es a las seis."], ["Τρώμε *στη* μία.", "Comemos a la una."]] },
        { t: "Dentro de cuánto, en cuánto tiempo", con: "una cantidad de tiempo, sin artículo", cuando: "Para decir cuánto falta o cuánto tardaste.", week: 12,
          ex: [["Φεύγω *σε* δύο μέρες.", "Me voy dentro de dos días."], ["Θα γυρίσω *σε* έναν μήνα.", "Vuelvo dentro de un mes."]] },
        { t: "A quién", con: "una persona, con *δίνω, λέω, στέλνω, δείχνω, χρωστάω*", cuando: "Cuando le das, le decís o le mandás **algo** a alguien.", week: 16,
          ex: [["Έδωσα το βιβλίο *στη* Μαρία.", "Le di el libro a María."], ["Έστειλα ένα μήνυμα *στον* Νίκο.", "Le mandé un mensaje a Nikos."]] }
      ],
      verbos: [
        ["δίνω σε", "dar a", "Δίνω το κλειδί *στον* γείτονα."],
        ["λέω σε", "decir a", "Λέω την αλήθεια *στους* φίλους μου."],
        ["στέλνω σε", "mandar a", "Στέλνω μία κάρτα *στη* γιαγιά."],
        ["φτάνω σε", "llegar a", "Φτάνουμε *στο* νησί το βράδυ."],
        ["μπαίνω σε", "entrar a, en", "Μπαίνω *στο* μουσείο."],
        ["ανεβαίνω σε", "subir a", "Ανεβαίνω *στον* δεύτερο όροφο."],
        ["βάζω σε", "poner en", "Βάζω ζάχαρη *στον* καφέ."],
        ["πιστεύω σε", "creer en", "Πιστεύω *στη* δημοκρατία."]
      ],
      fijas: [
        ["στο σπίτι", "en casa, a casa"],
        ["στην αρχή", "al principio"],
        ["στο τέλος", "al final"],
        ["σε λίγο", "dentro de un rato"],
        ["στα ελληνικά", "en griego"],
        ["στο εξής", "de ahora en más"],
        ["στην υγειά μας!", "¡salud! (al brindar)"]
      ],
      ojo: "El «a» de «veo **a** Nikos» no se traduce: *βλέπω τον Νίκο*. «El lunes» y «en verano» van sin *σε*, solo con el artículo: *τη Δευτέρα, το καλοκαίρι*. Y con *ένας*, con un número o con *αυτός* no se junta: *σε ένα σπίτι, σε αυτό το σπίτι*.",
      q: [
        { s: "Η Άννα μένει ___ Αθήνα.", a: "στην", o: ["στην", "από την", "την"], u: 0, why: "Dónde vivís: *μένω σε*, y *σε + την = στην*." },
        { s: "Ο Νίκος δουλεύει ___ γραφείο.", a: "στο", o: ["στο", "το", "στην"], u: 0, why: "Dónde trabaja: *δουλεύω σε*, y *γραφείο* es neutro, *στο*." },
        { s: "Πάμε ___ θάλασσα με το αυτοκίνητο;", a: "στη", o: ["στη", "τη", "με τη"], u: 1, why: "Adónde vas: *πάω σε*, *στη θάλασσα*." },
        { s: "Το πλοίο έφτασε ___ λιμάνι.", a: "στο", o: ["στο", "το", "για το"], u: 1, why: "«Llegó **al** puerto»: *φτάνω σε*." },
        { s: "Το μάθημα είναι ___ έξι το απόγευμα.", a: "στις", o: ["στις", "τις", "σε"], u: 2, why: "La hora lleva *σε* con artículo: *στις έξι*." },
        { s: "Θα γυρίσω στην Αργεντινή ___ έναν μήνα.", a: "σε", o: ["σε", "στον", "από"], u: 3, why: "Cuánto falta: *σε*, y con *έναν* no se junta." },
        { s: "Έδωσα το βιβλίο ___ Μαρία.", a: "στη", o: ["στη", "τη", "με τη"], u: 4, why: "Lo dado es el libro; María es a quién: *στη Μαρία*." },
        { s: "Έστειλα ένα μήνυμα ___ γείτονα.", a: "στον", o: ["στον", "τον", "στην"], u: 4, why: "A quién se lo mandaste: *στέλνω σε*, *στον γείτονα*." }
      ]
    },
    {
      p: "από", vin: "p-desde",
      week: 2,
      es: "de, desde, por, que (al comparar)",
      idea: "El origen: de dónde sale una persona, un viaje, un regalo, una acción o una comparación.",
      caso: "Siempre acusativo: *από τον Πειραιά, από μένα*.",
      junta: [],
      usos: [
        { t: "De dónde sos", con: "un país, una ciudad, con *είμαι*", cuando: "Para decir de dónde es alguien. El lugar lleva artículo.", week: 2,
          ex: [["Είμαι *από* την Αργεντινή.", "Soy de la Argentina."], ["Αυτός είναι *από* την Ισπανία.", "Él es de España."]] },
        { t: "De dónde salís", con: "un lugar, con *φεύγω, έρχομαι, βγαίνω, γυρίζω, κατεβαίνω*", cuando: "Con el punto de partida: es nuestro «de» de movimiento.", week: 14,
          ex: [["Το πλοίο έφυγε *από* τον Πειραιά.", "El barco salió del Pireo."], ["Βγήκα *από* το σπίτι στις οκτώ.", "Salí de casa a las ocho."]] },
        { t: "Por dónde", con: "un lugar que atravesás, con *περνάω, μπαίνω*", cuando: "Cuando el lugar es de paso: es nuestro «por».", week: 15,
          ex: [["Το λεωφορείο περνάει *από* την πλατεία.", "El colectivo pasa por la plaza."], ["Η γάτα μπήκε *από* το παράθυρο.", "La gata entró por la ventana."]] },
        { t: "Desde cuándo", con: "una hora, un día, muchas veces con *μέχρι* (hasta)", cuando: "Con el momento en que algo empieza.", week: 22,
          ex: [["Δουλεύω *από* τις εννέα μέχρι τις πέντε.", "Trabajo de nueve a cinco."], ["Σε περιμένω *από* τις έξι!", "¡Te espero desde las seis!"]] },
        { t: "Más… que", con: "*πιο* y los adjetivos en *-τερος*", cuando: "Al comparar: el «que» de «más alto que».", week: 23,
          ex: [["Η Αθήνα είναι πιο μεγάλη *από* τη Θεσσαλονίκη.", "Atenas es más grande que Salónica."], ["Η αδελφή μου είναι μικρότερη *από* μένα.", "Mi hermana es más chica que yo."]] },
        { t: "Quién lo hizo, de qué está hecho", con: "la pasiva (*χτίστηκε, ιδρύθηκε*) y los materiales", cuando: "Con el «por» de «fue hecho por» y con el material.", week: 29,
          ex: [["Η Αλεξάνδρεια ιδρύθηκε *από* τον Μέγα Αλέξανδρο.", "Alejandría fue fundada por Alejandro Magno."], ["Ο ναός είναι *από* μάρμαρο.", "El templo es de mármol."]] }
      ],
      verbos: [
        ["φεύγω από", "irse de", "Φεύγω *από* το γραφείο στις πέντε."],
        ["βγαίνω από", "salir de", "Βγαίνω *από* το σπίτι."],
        ["κατεβαίνω από", "bajar de", "Κατεβαίνω *από* το λεωφορείο."],
        ["αγοράζω από", "comprar en, a", "Αγοράζω ψάρι *από* την αγορά."],
        ["ζητάω από", "pedir a", "Ζήτησα λεφτά *από* τον πατέρα μου."],
        ["εξαρτάται από", "depende de", "Εξαρτάται *από* τον καιρό."],
        ["αποτελείται από", "está compuesto de", "Η εβδομάδα αποτελείται *από* επτά μέρες."]
      ],
      fijas: [
        ["από πού;", "¿de dónde?"],
        ["από εδώ", "por acá"],
        ["από την αρχή", "desde el principio"],
        ["από κοντά", "de cerca"],
        ["ένας από εμάς", "uno de nosotros"],
        ["πρώτα απ' όλα", "antes que nada"]
      ],
      ojo: "Nuestro «de» no siempre es *από*. «La casa **de** María» es genitivo, sin preposición: *το σπίτι της Μαρίας*. *από* sirve para salir, venir o ser de un lugar.",
      q: [
        { s: "Η Ελένη είναι ___ Κρήτη.", a: "από την", o: ["από την", "για την", "της"], u: 0, why: "De dónde **es**: *είμαι από* + acusativo." },
        { s: "Το πλοίο έφυγε ___ Πειραιά και έφτασε στη Νάξο το βράδυ.", a: "από τον", o: ["από τον", "στον", "για τον"], u: 1, why: "Llegó a Naxos: del Pireo salió, *φεύγω από*." },
        { s: "Βγήκα ___ σπίτι στις οκτώ και πήγα στη δουλειά.", a: "από το", o: ["από το", "στο", "του"], u: 1, why: "«Salí **de** casa»: *βγαίνω από*." },
        { s: "Η γάτα μπήκε στην κουζίνα ___ παράθυρο.", a: "από το", o: ["από το", "στο", "για το"], u: 2, why: "La ventana es por donde pasó: *από το παράθυρο*." },
        { s: "Δουλεύω ___ εννέα μέχρι τις πέντε.", a: "από τις", o: ["από τις", "στις", "για τις"], u: 3, why: "«**De** nueve a cinco»: el comienzo es *από* y el final, *μέχρι*." },
        { s: "Η Αθήνα είναι πιο μεγάλη ___ Θεσσαλονίκη.", a: "από τη", o: ["από τη", "με τη", "στη"], u: 4, why: "«Más grande **que**»: *πιο… από*." },
        { s: "Η Αλεξάνδρεια ιδρύθηκε ___ Μέγα Αλέξανδρο.", a: "από τον", o: ["από τον", "με τον", "στον"], u: 5, why: "Quién la fundó: con la pasiva, *από*." }
      ]
    },
    {
      p: "με", vin: "p-con",
      week: 5,
      es: "con, en (un transporte)",
      idea: "Lo que va junto: la compañía, el ingrediente, la herramienta, el transporte.",
      caso: "Siempre acusativo: *με τον Νίκο, με μένα*.",
      junta: [],
      usos: [
        { t: "Con quién", con: "personas y animales", cuando: "Para la compañía, como nuestro «con».", week: 5,
          ex: [["Τρώω *με* τον Νίκο.", "Como con Nikos."], ["Μένω *με* τη Μαρία.", "Vivo con María."]] },
        { t: "Con qué viene", con: "ingredientes, sin artículo", cuando: "Al pedir o describir una comida o una bebida.", week: 5,
          ex: [["Πίνω καφέ *με* γάλα.", "Tomo café con leche."], ["Τρώω ψωμί *με* τυρί.", "Como pan con queso."]] },
        { t: "En qué vas", con: "transportes, con artículo", cuando: "Para decir en qué viajás: «en colectivo» es «con el colectivo».", week: 6,
          ex: [["Πάω στη δουλειά *με* το λεωφορείο.", "Voy al trabajo en colectivo."], ["Πάμε στο νησί *με* το πλοίο.", "Vamos a la isla en barco."]] },
        { t: "Con qué lo hacés", con: "herramientas y formas de pago", cuando: "Para el instrumento con el que hacés algo.", week: 17,
          ex: [["Κόβω το ψωμί *με* το μαχαίρι.", "Corto el pan con el cuchillo."], ["Πληρώνω *με* κάρτα.", "Pago con tarjeta."], ["Η γιαγιά διαβάζει *με* τα γυαλιά της.", "La abuela lee con los anteojos."]] },
        { t: "Según: σύμφωνα με", con: "una fuente: la policía, un diario, una ley, un autor", cuando: "Para decir de dónde sacaste la información.", week: 29,
          ex: [["*Σύμφωνα με* την αστυνομία, ο κλέφτης ήταν μόνος.", "Según la policía, el ladrón estaba solo."], ["*Σύμφωνα με* την εφημερίδα, οι κάτοικοι σώθηκαν.", "Según el diario, los vecinos se salvaron."]] }
      ],
      verbos: [
        ["μιλάω με", "hablar con", "Μιλάω *με* τη μητέρα μου κάθε μέρα."],
        ["παίζω με", "jugar con", "Παίζω *με* τον σκύλο."],
        ["μοιάζω με", "parecerse a", "Μοιάζει *με* τη γιαγιά της."],
        ["συμφωνώ με", "estar de acuerdo con", "Συμφωνώ *με* τον Πέτρο."],
        ["διαφωνώ με", "no estar de acuerdo con", "Διαφωνώ *με* την απόφαση."],
        ["ασχολούμαι με", "dedicarse a", "Ασχολείται *με* τη μουσική."]
      ],
      fijas: [
        ["με τα πόδια", "a pie"],
        ["μαζί με", "junto con"],
        ["με δυο λόγια", "en dos palabras, en resumen"],
        ["με τον καιρό", "con el tiempo"],
        ["με τίποτα", "de ninguna manera"],
        ["με το καλό!", "¡que sea para bien!, ¡que vaya bien!"]
      ],
      ojo: "«Voy **en** colectivo» es *με το λεωφορείο*; *στο λεωφορείο* es estar adentro. Y «casarse **con** Nikos» va sin preposición: *παντρεύομαι τον Νίκο*. No lo confundas con el *με* de *με λένε* («me»).",
      q: [
        { s: "Η Άννα μένει στην Αθήνα ___ Γιώργο.", a: "με τον", o: ["με τον", "στον", "από τον"], u: 0, why: "Yorgos es la compañía: *με τον Γιώργο*." },
        { s: "Έναν καφέ ___ γάλα, παρακαλώ.", a: "με", o: ["με", "σε", "από"], u: 1, why: "El ingrediente va con *με* y sin artículo." },
        { s: "Πώς πας στη δουλειά; – ___ μετρό.", a: "Με το", o: ["Με το", "Στο", "Από το"], u: 2, why: "Preguntan cómo vas: el transporte es *με* + artículo." },
        { s: "Πάμε στην Κρήτη ___ πλοίο.", a: "με το", o: ["με το", "στο", "για το"], u: 2, why: "El barco es en lo que viajás: *με το πλοίο*." },
        { s: "Κόβω το ψωμί ___ μαχαίρι.", a: "με το", o: ["με το", "στο", "από το"], u: 3, why: "El cuchillo es la herramienta: *με*." },
        { s: "Η γιαγιά διαβάζει ___ γυαλιά της.", a: "με τα", o: ["με τα", "στα", "από τα"], u: 3, why: "Los anteojos son con lo que lee: *με*." },
        { s: "Σύμφωνα ___ αστυνομία, ο κλέφτης ήταν μόνος.", a: "με την", o: ["με την", "στην", "της"], u: 4, why: "«Según» es *σύμφωνα με* + acusativo." }
      ]
    },
    {
      p: "για", vin: "p-para",
      week: 12,
      es: "para, por, sobre (un tema)",
      idea: "Hacia dónde apunta algo: un destino, una persona, un plazo, un tema.",
      caso: "Siempre acusativo: *για τη Νάξο, για μένα*.",
      junta: [],
      usos: [
        { t: "El rumbo de un viaje", con: "*φεύγω* y *ένα εισιτήριο*", cuando: "Cuando salís con destino a un lugar.", week: 12,
          ex: [["Μεθαύριο φεύγουμε *για* την Κρήτη.", "Pasado mañana salimos para Creta."], ["Θέλω ένα εισιτήριο *για* τη Νάξο.", "Quiero un pasaje para Naxos."]] },
        { t: "Por cuánto tiempo", con: "una cantidad de tiempo", cuando: "Para decir cuánto dura. Muchas veces se puede sacar: *θα μείνω (για) δύο μέρες*.", week: 12,
          ex: [["Θα μείνω *για* δύο εβδομάδες.", "Me voy a quedar por dos semanas."], ["Θα ταξιδέψουμε *για* τρεις μήνες.", "Vamos a viajar por tres meses."]] },
        { t: "Para quién, para qué", con: "personas, fiestas, comidas, un uso", cuando: "Con el destinatario de un regalo o el fin de una cosa.", week: 16,
          ex: [["Το δώρο είναι *για* τη Μαρία.", "El regalo es para María."], ["Θέλω ντομάτες *για* τη σαλάτα.", "Quiero tomates para la ensalada."]] },
        { t: "Sobre qué", con: "*μιλάω, διαβάζω, γράφω, ένα βιβλίο*", cuando: "Con el tema: «hablar de», «un libro sobre».", week: 24,
          ex: [["Μιλάμε *για* το ταξίδι.", "Hablamos del viaje."], ["Διάβασα ένα βιβλίο *για* τον Σωκράτη.", "Leí un libro sobre Sócrates."]] },
        { t: "Por qué: agradecer, disculparse, quejarse", con: "*ευχαριστώ, συγγνώμη, παραπονιέμαι*", cuando: "Con el motivo de las gracias, la disculpa o la queja.", week: 32,
          ex: [["Σας ευχαριστώ *για* την εξυπηρέτηση.", "Le agradezco la atención."], ["Συγγνώμη *για* την καθυστέρηση.", "Perdón por la demora."]] },
        { t: "Para + verbo: για να", con: "un verbo con persona", cuando: "Para la finalidad: «para verte», «para que sepas».", week: 35,
          ex: [["Ήρθα *για να* σε δω.", "Vine para verte."], ["Σου το λέω *για να* το ξέρεις.", "Te lo digo para que lo sepas."]] }
      ],
      verbos: [
        ["φεύγω για", "salir para", "Φεύγω *για* το αεροδρόμιο."],
        ["μιλάω για", "hablar de", "Μιλάει *για* τη δουλειά του."],
        ["ευχαριστώ για", "agradecer", "Σας ευχαριστώ *για* το δώρο."],
        ["παραπονιέμαι για", "quejarse de", "Παραπονιέται *για* τον καιρό."],
        ["ενδιαφέρομαι για", "interesarse por", "Ενδιαφέρομαι *για* την ιστορία."],
        ["είμαι έτοιμος για", "estar listo para", "Είμαι έτοιμος *για* το ταξίδι."]
      ],
      fijas: [
        ["γι' αυτό", "por eso"],
        ["για παράδειγμα", "por ejemplo"],
        ["για πρώτη φορά", "por primera vez"],
        ["για πάντα", "para siempre"],
        ["για λίγο", "por un rato"],
        ["πάμε για καφέ;", "¿vamos a tomar un café?"]
      ],
      ojo: "Nuestro «por» no siempre es *για*. «Por la ventana» (el paso) y «hecho por» son *από*; «por la mañana» va sin preposición, *το πρωί*. Y delante de un verbo, *για* solo no alcanza: *για να*.",
      q: [
        { s: "Το πλοίο φεύγει ___ Νάξο από τον Πειραιά.", a: "για τη", o: ["για τη", "από τη", "στη"], u: 0, why: "Sale del Pireo; Naxos es el rumbo: *φεύγω για*." },
        { s: "Θα μείνουμε στο νησί ___ δύο εβδομάδες.", a: "για", o: ["για", "σε", "με"], u: 1, why: "Cuánto dura la estadía: *για*." },
        { s: "Τα λουλούδια είναι ___ γιαγιά: έχει γιορτή σήμερα.", a: "για τη", o: ["για τη", "με τη", "τη"], u: 2, why: "Es su santo: el regalo es para ella, *για*." },
        { s: "Διάβασα ένα βιβλίο ___ ιστορία της Αθήνας.", a: "για την", o: ["για την", "στην", "από την"], u: 3, why: "El tema del libro: «sobre», *για*." },
        { s: "Σας ευχαριστώ ___ εξυπηρέτηση.", a: "για την", o: ["για την", "από την", "στην"], u: 4, why: "El motivo de las gracias: *ευχαριστώ για*." },
        { s: "Ήρθα στη Θεσσαλονίκη ___ δω τους γονείς μου.", a: "για να", o: ["για να", "για", "από"], u: 5, why: "Delante de un verbo, «para» es *για να*." }
      ]
    },
    {
      p: "πάνω σε, μέσα σε, δίπλα σε…", vin: "p-sobre",
      week: 6,
      es: "encima de, adentro de, al lado de, cerca de, delante de, entre",
      idea: "El adverbio dice la posición exacta y *σε* la ata al lugar: van con *σε* las cosas que se tocan o están cerca.",
      caso: "Acusativo, porque termina en *σε*: *δίπλα στον σταθμό*. *σε* se junta con el artículo, como siempre.",
      junta: [],
      usos: [
        { t: "Al lado, cerca: δίπλα σε, κοντά σε", con: "lugares y personas", cuando: "Para ubicar algo por lo que tiene cerca.", week: 6,
          ex: [["Το φαρμακείο είναι *δίπλα στην* τράπεζα.", "La farmacia está al lado del banco."], ["Μένω *κοντά στον* σταθμό.", "Vivo cerca de la estación."]] },
        { t: "Encima, apoyado: πάνω σε", con: "mesas, camas, sillones, techos", cuando: "Cuando una cosa toca a la otra desde arriba.", week: 15,
          ex: [["Τα κλειδιά είναι *πάνω στο* τραπέζι.", "Las llaves están encima de la mesa."], ["Η γάτα κοιμάται *πάνω στον* καναπέ.", "La gata duerme arriba del sillón."]] },
        { t: "Adentro: μέσα σε", con: "muebles, carteras, edificios", cuando: "Cuando querés remarcar que está adentro; si no, alcanza con *σε*.", week: 15,
          ex: [["Το γάλα είναι *μέσα στο* ψυγείο.", "La leche está adentro de la heladera."], ["Έβαλα το πορτοφόλι *μέσα στην* τσάντα.", "Puse la billetera adentro de la cartera."]] },
        { t: "Delante: μπροστά σε", con: "edificios, puertas, personas", cuando: "Con lo que está del lado del frente. También se oye *μπροστά από*.", week: 15,
          ex: [["Το αυτοκίνητο είναι *μπροστά στην* πόρτα.", "El auto está delante de la puerta."], ["Σε περιμένω *μπροστά στο* μουσείο.", "Te espero delante del museo."]] },
        { t: "Entre dos: ανάμεσα σε… και σε…", con: "dos cosas o dos personas", cuando: "Cuando algo está en el medio. Lo más claro es repetir *σε*; también se oye *ανάμεσα στην κουζίνα και το σαλόνι*.", week: 15,
          ex: [["Το μπάνιο είναι *ανάμεσα στην* κουζίνα και *στο* υπνοδωμάτιο.", "El baño está entre la cocina y el dormitorio."], ["Κάθομαι *ανάμεσα στη* Μαρία και *στον* Νίκο.", "Estoy sentado entre María y Nikos."]] },
        { t: "En menos de: μέσα σε + tiempo", con: "una cantidad de tiempo", cuando: "Para un plazo que no se pasa.", week: 43,
          ex: [["Οι τιμές αυξήθηκαν πολύ *μέσα σε* έναν χρόνο.", "Los precios subieron mucho en un año."], ["Όλα άλλαξαν *μέσα σε* λίγες μέρες.", "Todo cambió en pocos días."]] }
      ],
      verbos: [],
      fijas: [
        ["δίπλα μου, κοντά μου", "al lado mío, cerca mío"],
        ["μπροστά στα μάτια μου", "delante de mis ojos"],
        ["πάνω στην ώρα", "justo a tiempo"],
        ["πάνω κάτω", "más o menos"]
      ],
      ojo: "El castellano dice «cerca **de**», «encima **de**»; acá no hay «de»: *κοντά στο λιμάνι, πάνω στο τραπέζι*. Con un pronombre se cae la preposición: *δίπλα μου*. Y *πάνω από* es otra cosa: por encima, sin tocar.",
      q: [
        { s: "Το φαρμακείο είναι δίπλα ___ τράπεζα.", a: "στην", o: ["στην", "της", "την"], u: 0, why: "«Al lado **de**» es *δίπλα σε*: ni genitivo ni artículo solo." },
        { s: "Μένω κοντά ___ σταθμό.", a: "στον", o: ["στον", "από τον", "τον"], u: 0, why: "«Cerca **de**» es *κοντά σε*." },
        { s: "Το ψωμί και το κρασί είναι ___ τραπέζι: τρώμε!", a: "πάνω στο", o: ["πάνω στο", "κάτω από το", "πίσω από το"], u: 1, why: "La comida servida está apoyada encima: *πάνω σε*." },
        { s: "Το γάλα είναι κρύο: ήταν ___ ψυγείο όλη τη μέρα.", a: "μέσα στο", o: ["μέσα στο", "κάτω από το", "έξω από το"], u: 2, why: "Está fría porque estuvo adentro: *μέσα σε*." },
        { s: "Το ταξί είναι ___ πόρτα του σπιτιού και μας περιμένει.", a: "μπροστά στην", o: ["μπροστά στην", "μέσα στην", "πάνω στην"], u: 3, why: "Un taxi espera delante de la puerta: *μπροστά σε*." },
        { s: "Το σαλόνι είναι ___ κουζίνα και στο υπνοδωμάτιο.", a: "ανάμεσα στην", o: ["ανάμεσα στην", "έξω από την", "μέσα στην"], u: 4, why: "Hay dos cosas, y *σε* se repite: *ανάμεσα σε… και σε…*." },
        { s: "Όλα άλλαξαν ___ λίγες μέρες.", a: "μέσα σε", o: ["μέσα σε", "πάνω σε", "κοντά σε"], u: 5, why: "Con tiempo, «en menos de» es *μέσα σε*." }
      ]
    },
    {
      p: "κάτω από, πίσω από, έξω από…", vin: "p-debajo",
      week: 6,
      es: "debajo de, detrás de, afuera de, lejos de, enfrente de, por encima de",
      idea: "El adverbio dice la posición y *από* marca que una cosa queda aparte de la otra: abajo, atrás, afuera, lejos.",
      caso: "Acusativo, porque termina en *από*: *πίσω από τον καναπέ*.",
      junta: [],
      usos: [
        { t: "Lejos, enfrente: μακριά από, απέναντι από", con: "lugares", cuando: "Cuando hay distancia o una calle en el medio.", week: 6,
          ex: [["Το χωριό είναι *μακριά από* τη θάλασσα.", "El pueblo está lejos del mar."], ["Η ταβέρνα είναι *απέναντι από* το ξενοδοχείο.", "La taberna está enfrente del hotel."]] },
        { t: "Debajo: κάτω από", con: "muebles, árboles, papeles", cuando: "Con lo que tiene algo arriba.", week: 15,
          ex: [["Η γάτα κοιμάται *κάτω από* το κρεβάτι.", "La gata duerme debajo de la cama."], ["Το κλειδί είναι *κάτω από* το βιβλίο.", "La llave está debajo del libro."]] },
        { t: "Detrás: πίσω από", con: "edificios, muebles, puertas", cuando: "Con lo que queda tapado o del otro lado.", week: 15,
          ex: [["Ο κήπος είναι *πίσω από* το σπίτι.", "El jardín está detrás de la casa."], ["Τα παιδιά είναι *πίσω από* την πόρτα.", "Los chicos están detrás de la puerta."]] },
        { t: "Afuera: έξω από", con: "edificios, ciudades", cuando: "Cuando estás del lado de afuera, aunque sea pegado a la puerta.", week: 15,
          ex: [["Σε περιμένω *έξω από* το μουσείο.", "Te espero afuera del museo."], ["Μένουμε *έξω από* την πόλη.", "Vivimos en las afueras de la ciudad."]] },
        { t: "Por encima, más de: πάνω από", con: "lugares, y también cantidades", cuando: "Cuando algo está arriba sin tocar, o pasa de un número.", week: 15,
          ex: [["*Πάνω από* το κρεβάτι υπάρχει ένας χάρτης.", "Arriba de la cama hay un mapa."], ["Περιμένω *πάνω από* μία ώρα!", "¡Hace más de una hora que espero!"]] },
        { t: "A través: μέσα από", con: "*περνάω* y un lugar; también un medio para aprender", cuando: "Cuando cruzás algo por adentro.", week: 39,
          ex: [["Περάσαμε *μέσα από* το χωριό.", "Pasamos por adentro del pueblo."], ["Έμαθα ελληνικά *μέσα από* τα τραγούδια.", "Aprendí griego a través de las canciones."]] }
      ],
      verbos: [],
      fijas: [
        ["πίσω μου, απέναντί μου", "atrás mío, enfrente mío"],
        ["πάνω απ' όλα", "ante todo, por sobre todo"],
        ["κάτω από το μηδέν", "bajo cero"],
        ["τα λέω έξω από τα δόντια", "digo las cosas sin pelos en la lengua"]
      ],
      ojo: "Un truco: lo que se toca o está cerca va con *σε* (*πάνω στο, δίπλα στο*); lo que queda aparte, con *από* (*κάτω από, πίσω από, μακριά από*). Fijate en el par: *πάνω στο τραπέζι*, apoyado; *πάνω από το τραπέζι*, en el aire.",
      q: [
        { s: "Το χωριό είναι μακριά ___ πόλη.", a: "από την", o: ["από την", "στην", "της"], u: 0, why: "«Lejos **de**» es *μακριά από*." },
        { s: "Η τράπεζα είναι απέναντι ___ φαρμακείο.", a: "από το", o: ["από το", "του", "το"], u: 0, why: "«Enfrente **de**» es *απέναντι από* + acusativo." },
        { s: "Η γάτα φοβάται και είναι ___ κρεβάτι: δεν τη βλέπω.", a: "κάτω από το", o: ["κάτω από το", "πάνω στο", "μπροστά στο"], u: 1, why: "Si no se la ve, está debajo: *κάτω από*." },
        { s: "Δεν βλέπω τα παιδιά: είναι ___ πόρτα.", a: "πίσω από την", o: ["πίσω από την", "μπροστά στην", "πάνω στην"], u: 2, why: "La puerta los tapa: *πίσω από*." },
        { s: "Δεν μπήκα στο μουσείο. Σε περιμένω ___ πόρτα.", a: "έξω από την", o: ["έξω από την", "μέσα στην", "κάτω από την"], u: 3, why: "No entraste: estás afuera, *έξω από*." },
        { s: "Το εισιτήριο κάνει ___ πενήντα ευρώ: εξήντα!", a: "πάνω από", o: ["πάνω από", "κάτω από", "πάνω σε"], u: 4, why: "Sesenta es más de cincuenta: *πάνω από* + número." },
        { s: "Περάσαμε ___ χωριό, αλλά δεν σταματήσαμε.", a: "μέσα από το", o: ["μέσα από το", "μέσα στο", "πάνω στο"], u: 5, why: "Lo cruzaron sin quedarse: *περνάω μέσα από*." }
      ]
    },
    {
      p: "χωρίς", vin: "rg-sin",
      week: 5,
      es: "sin",
      idea: "Lo contrario de *με*: lo que falta, lo que no llevás, lo que no hacés.",
      caso: "Siempre acusativo: *χωρίς τον Νίκο, χωρίς εσένα*.",
      junta: [],
      usos: [
        { t: "Sin un ingrediente, sin una cosa", con: "comidas y cosas en general, sin artículo", cuando: "Al pedir o describir algo a lo que le falta algo.", week: 5,
          ex: [["Πίνω καφέ *χωρίς* ζάχαρη.", "Tomo café sin azúcar."], ["Ένα τσάι *χωρίς* γάλα, παρακαλώ.", "Un té sin leche, por favor."]] },
        { t: "Sin alguien, sin algo concreto", con: "personas y cosas conocidas, con artículo", cuando: "Cuando se sabe de quién o de qué hablás.", week: 12,
          ex: [["Δεν τρώμε *χωρίς* τον Νίκο.", "No comemos sin Nikos."], ["Δεν φεύγω *χωρίς* το διαβατήριό μου.", "No me voy sin mi pasaporte."]] },
        { t: "Sin + verbo: χωρίς να", con: "un verbo con persona", cuando: "Para «sin hacer algo» y «sin que alguien haga algo».", week: 22,
          ex: [["Έφυγε *χωρίς να* πει αντίο.", "Se fue sin decir chau."], ["Μπήκε *χωρίς να* χτυπήσει την πόρτα.", "Entró sin golpear la puerta."]] },
        { t: "Si no fuera por", con: "*θα* + imperfecto en la otra parte", cuando: "Para imaginar qué pasaría si algo o alguien no estuviera.", week: 31,
          ex: [["*Χωρίς* εσένα θα ήμουν πολύ μόνος.", "Sin vos estaría muy solo."], ["*Χωρίς* τον χάρτη θα χάναμε τον δρόμο.", "Sin el mapa nos perderíamos."]] }
      ],
      verbos: [],
      fijas: [
        ["χωρίς πρόβλημα", "sin problema"],
        ["χωρίς λόγο", "sin motivo"],
        ["χωρίς αμφιβολία", "sin duda"],
        ["χωρίς άλλο", "sin falta"]
      ],
      ojo: "«Sin comer» no lleva infinitivo, que en griego no existe: *χωρίς να φάω*, con *να* y la persona. Y «sin nada» es *χωρίς τίποτα*.",
      q: [
        { s: "Δεν θέλω ζάχαρη: πίνω τον καφέ ___ ζάχαρη.", a: "χωρίς", o: ["χωρίς", "με", "για"], u: 0, why: "No quiere azúcar: lo toma sin, *χωρίς*." },
        { s: "Μία σαλάτα ___ τυρί, παρακαλώ: δεν τρώω τυρί.", a: "χωρίς", o: ["χωρίς", "με", "από"], u: 0, why: "No come queso: la pide *χωρίς τυρί*." },
        { s: "Έχασα το διαβατήριό μου και δεν μπορώ να φύγω ___ αυτό.", a: "χωρίς", o: ["χωρίς", "με", "για"], u: 1, why: "Lo perdiste, y sin él no viajás: *χωρίς αυτό*." },
        { s: "Πού είναι ο Νίκος; Δεν τρώμε ___ Νίκο!", a: "χωρίς τον", o: ["χωρίς τον", "χωρίς ο", "χωρίς του"], u: 1, why: "*χωρίς* pide acusativo: *τον Νίκο*." },
        { s: "Έφυγε ___ πει τίποτα.", a: "χωρίς να", o: ["χωρίς να", "χωρίς", "χωρίς το"], u: 2, why: "Delante de un verbo, *χωρίς* necesita *να*." },
        { s: "___ χάρτη θα χάναμε τον δρόμο: ευτυχώς τον είχες εσύ.", a: "Χωρίς τον", o: ["Χωρίς τον", "Με τον", "Για τον"], u: 3, why: "Imaginás qué pasaría si no lo tuvieran: *χωρίς*." }
      ]
    },
    {
      p: "πριν από, μετά", vin: "ya-antes",
      week: 10,
      es: "antes de, después de, hace (dos días)",
      idea: "Lo que viene antes y lo que viene después de un momento: con un sustantivo, *πριν* lleva *από* y *μετά* va directo.",
      caso: "Acusativo las dos: *πριν από τη δουλειά, μετά τη δουλειά*.",
      junta: [],
      usos: [
        { t: "Antes de: πριν από", con: "sustantivos: comidas, clases, el trabajo", cuando: "Con el momento que viene después. Hablando también se oye sin *από*: *πριν τη δουλειά*.", week: 10,
          ex: [["Πλένομαι *πριν από* το πρωινό.", "Me lavo antes del desayuno."], ["Τρώω πάντα *πριν από* τη δουλειά.", "Siempre como antes del trabajo."]] },
        { t: "Después de: μετά", con: "los mismos sustantivos, sin otra preposición", cuando: "Con el momento que ya pasó. También se oye *μετά από*.", week: 10,
          ex: [["*Μετά* τη δουλειά πάω στο σπίτι.", "Después del trabajo voy a casa."], ["Τι κάνεις *μετά* το μάθημα;", "¿Qué hacés después de la clase?"]] },
        { t: "Hace dos días: πριν από + tiempo", con: "una cantidad de tiempo y un verbo en pasado", cuando: "Para contar cuánto hace que pasó algo.", week: 13,
          ex: [["Ήρθα στην Αθήνα *πριν από* δύο μέρες.", "Llegué a Atenas hace dos días."], ["Γύρισε *πριν από* έναν μήνα.", "Volvió hace un mes."]] },
        { t: "Sueltos: antes, después", con: "nada detrás", cuando: "Cuando ya se sabe antes o después de qué.", week: 13,
          ex: [["Το πρωί δουλεύω και *μετά* πάω στην παραλία.", "A la mañana trabajo y después voy a la playa."], ["Πού ήσουν *πριν*;", "¿Dónde estabas antes?"]] },
        { t: "Antes de + verbo: πριν", con: "un verbo con persona, sin *από*", cuando: "Para «antes de salir», «antes de que vengas».", week: 22,
          ex: [["Πλένω τα χέρια μου *πριν* φάω.", "Me lavo las manos antes de comer."], ["Κλείσε την πόρτα *πριν* φύγεις.", "Cerrá la puerta antes de irte."]] }
      ],
      verbos: [],
      fijas: [
        ["πριν από λίγο", "hace un ratito"],
        ["μετά από λίγο", "al rato"],
        ["μετά χαράς", "con mucho gusto"],
        ["μετά Χριστόν (μ.Χ.)", "después de Cristo"]
      ],
      ojo: "«Después **de**»: *μετά τη δουλειά*, sin *σε*. Con un verbo, «antes de» es *πριν* solo (*πριν φύγω*) y «después de» cambia de palabra: *αφού φάω*, «después de comer».",
      q: [
        { s: "Πλένομαι πάντα πριν ___ πρωινό.", a: "από το", o: ["από το", "στο", "με το"], u: 0, why: "«Antes **de**» + sustantivo es *πριν από*." },
        { s: "Στις οκτώ τρώμε πρωινό και στις εννέα έχουμε μάθημα: το μάθημα είναι ___ πρωινό.", a: "μετά το", o: ["μετά το", "πριν από το", "με το"], u: 1, why: "Las nueve vienen después de las ocho: *μετά* + acusativo." },
        { s: "___ δουλειά είμαι κουρασμένος και πάω στο σπίτι.", a: "Μετά τη", o: ["Μετά τη", "Πριν από τη", "Χωρίς τη"], u: 1, why: "Estás cansado porque ya trabajaste: *μετά τη δουλειά*." },
        { s: "Σήμερα είναι Τετάρτη. Ο Νίκος έφυγε τη Δευτέρα, ___ δύο μέρες.", a: "πριν από", o: ["πριν από", "μετά από", "σε"], u: 2, why: "Del lunes al miércoles: se fue **hace** dos días, *πριν από*." },
        { s: "Το πρωί δουλεύω και ___, το απόγευμα, πάω στην παραλία.", a: "μετά", o: ["μετά", "πριν", "πριν από"], u: 3, why: "Primero el trabajo y a la tarde la playa: *μετά*, suelto." },
        { s: "Φάε κάτι ___ φύγεις!", a: "πριν", o: ["πριν", "πριν από", "μετά"], u: 4, why: "Delante de un verbo, «antes de» es *πριν*, sin *από*." }
      ]
    },
    {
      p: "μέχρι", vin: "p-hasta",
      week: 22,
      es: "hasta",
      idea: "El límite: hasta qué momento, hasta qué lugar, hasta qué cantidad.",
      caso: "Acusativo: *μέχρι τις πέντε, μέχρι το λιμάνι*.",
      junta: [],
      usos: [
        { t: "Hasta cuándo", con: "horas, días, fechas", cuando: "Con el momento en que algo termina.", week: 22,
          ex: [["Δουλεύω *μέχρι* τις πέντε.", "Trabajo hasta las cinco."], ["Θα μείνουμε *μέχρι* την Κυριακή.", "Nos vamos a quedar hasta el domingo."]] },
        { t: "Hasta dónde", con: "lugares", cuando: "Con el punto donde se corta el camino.", week: 22,
          ex: [["Περπάτησα *μέχρι* το λιμάνι.", "Caminé hasta el puerto."], ["Το λεωφορείο πάει *μέχρι* την πλατεία.", "El colectivo va hasta la plaza."]] },
        { t: "De… a: από… μέχρι", con: "el comienzo y el final, en tiempo o en espacio", cuando: "Cuando decís los dos extremos.", week: 22,
          ex: [["Δουλεύω *από* τη Δευτέρα *μέχρι* την Παρασκευή.", "Trabajo de lunes a viernes."], ["Περπατήσαμε *από* το σπίτι *μέχρι* την παραλία.", "Caminamos de casa a la playa."]] },
        { t: "Hasta que: μέχρι να", con: "un verbo con persona", cuando: "Cuando el límite es algo que tiene que pasar.", week: 22,
          ex: [["Θα σε περιμένω *μέχρι να* γυρίσεις.", "Te voy a esperar hasta que vuelvas."], ["Μείνε εδώ *μέχρι να* τελειώσω.", "Quedate acá hasta que termine."]] },
        { t: "Como máximo", con: "números", cuando: "Para poner un tope.", week: 22,
          ex: [["Μπορείς να φέρεις *μέχρι* δύο φίλους.", "Podés traer hasta dos amigos."], ["Πληρώνω *μέχρι* πενήντα ευρώ.", "Pago hasta cincuenta euros."]] }
      ],
      verbos: [],
      fijas: [
        ["μέχρι τώρα", "hasta ahora"],
        ["μέχρι εδώ", "hasta acá"],
        ["μέχρι πότε;", "¿hasta cuándo?"],
        ["μέχρι το τέλος", "hasta el final"],
        ["ως τις πέντε", "hasta las cinco (*ως* dice lo mismo que *μέχρι*)"]
      ],
      ojo: "«Hasta luego» no lleva *μέχρι*: es *τα λέμε*. «Hasta que no vengas» va sin «no»: *μέχρι να έρθεις*. Y el «hasta» de «hasta Nikos vino» es *ακόμα και ο Νίκος*.",
      q: [
        { s: "Στις πέντε φεύγω από το γραφείο: δουλεύω ___ πέντε.", a: "μέχρι τις", o: ["μέχρι τις", "από τις", "για τις"], u: 0, why: "A las cinco se termina: *μέχρι τις πέντε*." },
        { s: "Το λεωφορείο δεν πάει στο λιμάνι: πάει μόνο ___ πλατεία.", a: "μέχρι την", o: ["μέχρι την", "με την", "χωρίς την"], u: 1, why: "La plaza es donde se corta el recorrido: *μέχρι*." },
        { s: "Έχω μάθημα από τη Δευτέρα ___ Πέμπτη.", a: "μέχρι την", o: ["μέχρι την", "από την", "χωρίς την"], u: 2, why: "«De lunes **a** jueves»: *από… μέχρι*." },
        { s: "Περπατήσαμε από το σπίτι ___ παραλία.", a: "μέχρι την", o: ["μέχρι την", "με την", "χωρίς την"], u: 2, why: "Los dos extremos del camino: *από… μέχρι*." },
        { s: "Μη φύγεις! Περίμενε εδώ ___ γυρίσω.", a: "μέχρι να", o: ["μέχρι να", "μέχρι", "για να"], u: 3, why: "Delante de un verbo, «hasta que» es *μέχρι να*." },
        { s: "Μπορείς να φέρεις ___ δέκα φίλους, όχι έντεκα.", a: "μέχρι", o: ["μέχρι", "από", "για"], u: 4, why: "Diez es el tope: *μέχρι δέκα*." }
      ]
    },
    {
      p: "προς", vin: "espera",
      week: 40,
      es: "hacia, para (el lado de), a (en una carta)",
      idea: "La dirección: vas o mirás para ese lado, sin decir si llegás.",
      caso: "Acusativo: *προς τη θάλασσα*.",
      junta: [],
      usos: [
        { t: "Hacia un lugar", con: "*περπατάω, πηγαίνω, γυρίζω, κοιτάζω* y un lugar", cuando: "Cuando importa el lado al que vas, no la llegada.", week: 40,
          ex: [["Περπατούσαμε αργά *προς* τη θάλασσα.", "Caminábamos despacio hacia el mar."], ["Το πλοίο πήγαινε *προς* τον Πειραιά.", "El barco iba hacia el Pireo."], ["Γύρισε το κεφάλι *προς* το παράθυρο.", "Giró la cabeza hacia la ventana."]] },
        { t: "Cerca de un momento", con: "*το βράδυ, το μεσημέρι, το τέλος*", cuando: "Para «hacia la noche», «hacia el final».", week: 40,
          ex: [["Θα έρθω *προς* το βράδυ.", "Voy a venir hacia la noche."], ["*Προς* το τέλος της ταινίας όλοι έκλαιγαν.", "Hacia el final de la película todos lloraban."]] },
        { t: "A quién va una carta", con: "personas y oficinas", cuando: "En el encabezado y en el registro formal.", week: 40,
          ex: [["Έγραψα μία επιστολή *προς* τον διευθυντή.", "Escribí una carta al director."], ["*Προς* το Υπουργείο Παιδείας", "Al Ministerio de Educación"]] },
        { t: "Con alguien: el trato", con: "*ευγενικός, η αγάπη, ο σεβασμός* (el respeto)", cuando: "Con el sentimiento o el trato que tenés hacia alguien.", week: 40,
          ex: [["Ήταν πάντα ευγενικός *προς* τους πελάτες.", "Siempre era amable con los clientes."], ["Ο σεβασμός *προς* τους νόμους είναι απαραίτητος.", "El respeto por las leyes es indispensable."]] }
      ],
      verbos: [],
      fijas: [
        ["προς το παρόν", "por ahora"],
        ["ως προς", "en cuanto a"],
        ["ένας προς έναν", "uno por uno"],
        ["προς τα πάνω, προς τα κάτω", "hacia arriba, hacia abajo"],
        ["προς τα πού;", "¿para qué lado?"]
      ],
      ojo: "Con *προς* no se sabe si llegás: «voy **a** la playa» es *πάω στην παραλία*; *πάω προς την παραλία* es «voy para el lado de la playa». Y el destino de un viaje, con *φεύγω*, es *για*.",
      q: [
        { s: "Δεν φτάσαμε ακόμα: περπατάμε ___ λιμάνι.", a: "προς το", o: ["προς το", "στο", "με το"], u: 0, why: "Todavía están en camino: la dirección, *προς*." },
        { s: "Άκουσε κάτι έξω και γύρισε το κεφάλι ___ παράθυρο.", a: "προς το", o: ["προς το", "με το", "χωρίς το"], u: 0, why: "Para qué lado giró la cabeza: *προς*." },
        { s: "Όλη τη μέρα έβρεχε, αλλά ___ βράδυ σταμάτησε.", a: "προς το", o: ["προς το", "με το", "για το"], u: 1, why: "«Hacia la noche»: *προς το βράδυ*." },
        { s: "Στην αρχή η ταινία δεν μου άρεσε, αλλά ___ τέλος έκλαιγα.", a: "προς το", o: ["προς το", "για το", "χωρίς το"], u: 1, why: "«Hacia el final»: *προς το τέλος*." },
        { s: "Έγραψα μία επιστολή ___ διευθυντή της εφημερίδας.", a: "προς τον", o: ["προς τον", "μέχρι τον", "χωρίς τον"], u: 2, why: "A quién va dirigida una carta formal: *προς*." },
        { s: "Ο υπάλληλος ήταν πολύ ευγενικός ___ πελάτες.", a: "προς τους", o: ["προς τους", "μέχρι τους", "χωρίς τους"], u: 3, why: "El trato **con** alguien: *ευγενικός προς*." }
      ]
    },
    {
      p: "κατά, υπέρ, εναντίον", vin: "pero",
      week: 40,
      es: "según, durante, contra; a favor de; en contra de",
      idea: "*κατά* con acusativo acompaña algo (según, durante, a eso de); con genitivo va en contra. *υπέρ* y *εναντίον* son los dos bandos.",
      caso: "*κατά* + acusativo: según, durante, a eso de. *κατά* + genitivo: contra. *υπέρ* y *εναντίον*: siempre genitivo.",
      junta: [],
      usos: [
        { t: "Según: κατά + acusativo", con: "un autor, una opinión, una ley", cuando: "Para citar a alguien. De todos los días, *σύμφωνα με*.", week: 40,
          ex: [["*Κατά* τον Αριστοτέλη, ο άνθρωπος είναι πολιτικό ζώο.", "Según Aristóteles, el ser humano es un animal político."], ["*Κατά* τη γνώμη μου, έχεις δίκιο.", "En mi opinión, tenés razón."]] },
        { t: "Durante: κατά + acusativo", con: "una guerra, una crisis, un viaje", cuando: "Con algo que dura, en un registro cuidado. Lo más común es *κατά τη διάρκεια* + genitivo.", week: 40,
          ex: [["*Κατά* τον πόλεμο η οικογένειά του έμενε στο εξωτερικό.", "Durante la guerra su familia vivía en el exterior."], ["*Κατά* το ταξίδι γνώρισε πολλούς ανθρώπους.", "Durante el viaje conoció a mucha gente."]] },
        { t: "A eso de: κατά + acusativo", con: "horas y partes del día", cuando: "Cuando la hora es aproximada.", week: 40,
          ex: [["Θα έρθω *κατά* τις πέντε.", "Voy a venir a eso de las cinco."], ["Θα φύγουμε *κατά* το μεσημέρι.", "Nos vamos a ir cerca del mediodía."]] },
        { t: "Contra: κατά + genitivo", con: "una propuesta, una ley, una guerra", cuando: "Para decir a qué te oponés.", week: 40,
          ex: [["Οι εργαζόμενοι είναι *κατά* της μεταρρύθμισης.", "Los trabajadores están en contra de la reforma."], ["Ψήφισα *κατά* της πρότασης.", "Voté contra la propuesta."]] },
        { t: "A favor de: υπέρ + genitivo", con: "una propuesta, una idea, una persona", cuando: "Para decir qué apoyás.", week: 40,
          ex: [["Ψήφισα *υπέρ* της πρότασης.", "Voté a favor de la propuesta."], ["Είμαστε *υπέρ* της ειρήνης.", "Estamos a favor de la paz."]] },
        { t: "En contra de: εναντίον + genitivo", con: "personas, enemigos, leyes; con pronombre, *εναντίον μου*", cuando: "Cuando hay pelea o ataque; es más fuerte que *κατά*.", week: 40,
          ex: [["Στη συνέλευση όλοι ήταν *εναντίον* του.", "En la asamblea todos estaban en contra de él."], ["Οι Έλληνες πολέμησαν *εναντίον* των Περσών.", "Los griegos pelearon contra los persas."]] }
      ],
      verbos: [
        ["ψηφίζω υπέρ / κατά", "votar a favor / en contra", "Ψηφίζω *κατά* του νόμου."],
        ["πολεμάω εναντίον", "pelear contra", "Πολέμησαν *εναντίον* των Περσών."]
      ],
      fijas: [
        ["κατά τη γνώμη μου", "en mi opinión"],
        ["κατά λάθος", "sin querer, por error"],
        ["κατά τύχη", "por casualidad"],
        ["κατά κάποιον τρόπο", "en cierto modo"],
        ["κατά μέσο όρο", "en promedio"],
        ["τα υπέρ και τα κατά", "los pros y los contras"]
      ],
      ojo: "Con *κατά* mirá el artículo, porque dice lo contrario: *κατά τον νόμο* es «según la ley» y *κατά του νόμου*, «contra la ley». Y «a favor **de**» no lleva preposición aparte: *υπέρ της πρότασης*.",
      q: [
        { s: "___ Αριστοτέλη, ο άνθρωπος είναι πολιτικό ζώο.", a: "Κατά τον", o: ["Κατά τον", "Κατά του", "Υπέρ του"], u: 0, why: "«Según» es *κατά* + acusativo: *τον*." },
        { s: "___ πόλεμο η γιαγιά μου ζούσε στο χωριό.", a: "Κατά τον", o: ["Κατά τον", "Κατά του", "Εναντίον του"], u: 1, why: "*πόλεμο* está en acusativo: «durante», *κατά τον πόλεμο*." },
        { s: "Δεν ξέρω την ώρα ακριβώς, αλλά θα έρθω ___ πέντε.", a: "κατά τις", o: ["κατά τις", "υπέρ των", "εναντίον των"], u: 2, why: "Hora aproximada: *κατά* + acusativo, *κατά τις πέντε*." },
        { s: "Ο βουλευτής δεν θέλει την πρόταση: ψήφισε κατά ___ πρότασης.", a: "της", o: ["της", "την", "στην"], u: 3, why: "«Contra» es *κατά* + genitivo: *της πρότασης*." },
        { s: "Μου αρέσει η πρόταση και θα ψηφίσω ___ της πρότασης.", a: "υπέρ", o: ["υπέρ", "κατά", "εναντίον"], u: 4, why: "Le gusta: a favor, *υπέρ* + genitivo." },
        { s: "Οι Έλληνες πολέμησαν ___ Περσών στον Μαραθώνα.", a: "εναντίον των", o: ["εναντίον των", "υπέρ των", "κατά τους"], u: 5, why: "Los persas eran el enemigo, y *Περσών* es genitivo: *εναντίον των*." }
      ]
    },
    {
      p: "λόγω, μέσω, βάσει", vin: "porque",
      week: 40,
      es: "debido a, por medio de (vía), según",
      idea: "Palabras cultas que quedaron congeladas: el motivo, el medio y la base de algo.",
      caso: "Siempre genitivo: *λόγω της απεργίας, μέσω Αθήνας, βάσει του νόμου*.",
      junta: [],
      usos: [
        { t: "Debido a: λόγω", con: "el clima, una huelga, una crisis", cuando: "En carteles, avisos y noticias. Hablando, *επειδή* o *γιατί* + verbo.", week: 40,
          ex: [["Το σχολείο έκλεισε *λόγω* της απεργίας.", "La escuela cerró debido a la huelga."], ["Η πτήση καθυστέρησε *λόγω* καιρού.", "El vuelo se demoró por el tiempo."]] },
        { t: "Por culpa de: εξαιτίας", con: "personas y problemas; con pronombre, *εξαιτίας σου*", cuando: "Cuando el motivo es algo malo o alguien tiene la culpa.", week: 40,
          ex: [["Χάσαμε το πλοίο *εξαιτίας* σου!", "¡Perdimos el barco por tu culpa!"], ["Μείναμε στο σπίτι *εξαιτίας* της βροχής.", "Nos quedamos en casa por culpa de la lluvia."]] },
        { t: "Por medio de, vía: μέσω", con: "ciudades de paso, internet, una oficina", cuando: "Para el camino o el canal por el que algo llega.", week: 40,
          ex: [["Πήγαμε στη Ρώμη *μέσω* Αθήνας.", "Fuimos a Roma vía Atenas."], ["Αγόρασα το εισιτήριο *μέσω* ίντερνετ.", "Compré el pasaje por internet."]] },
        { t: "Sobre la base de: βάσει", con: "leyes, reglas, datos", cuando: "En textos legales y formales. De todos los días, *σύμφωνα με*.", week: 40,
          ex: [["*Βάσει* του νόμου, το κατάστημα κλείνει στις εννέα.", "Según la ley, el local cierra a las nueve."], ["Αποφασίσαμε *βάσει* των αποτελεσμάτων.", "Decidimos sobre la base de los resultados."]] }
      ],
      verbos: [],
      fijas: [
        ["εν λόγω", "en cuestión (*το εν λόγω θέμα*, el tema en cuestión)"],
        ["λόγω τιμής", "palabra de honor"],
        ["βάσει σχεδίου", "según lo planeado"]
      ],
      ojo: "«Debido **a** la huelga» no lleva *σε* ni acusativo: *λόγω της απεργίας*. Y si el motivo es bueno, «gracias a» es *χάρη σε* + acusativo: *χάρη στον Νίκο*.",
      q: [
        { s: "Το πλοίο δεν φεύγει σήμερα ___ καιρού.", a: "λόγω", o: ["λόγω", "μέσω", "βάσει"], u: 0, why: "El mal tiempo es el motivo: *λόγω καιρού*." },
        { s: "Το μουσείο έκλεισε λόγω ___.", a: "της απεργίας", o: ["της απεργίας", "την απεργία", "στην απεργία"], u: 0, why: "*λόγω* pide genitivo, sin otra preposición." },
        { s: "Άργησες μία ώρα! Χάσαμε το πλοίο ___ σου!", a: "εξαιτίας", o: ["εξαιτίας", "μέσω", "βάσει"], u: 1, why: "Tiene la culpa por llegar tarde: *εξαιτίας σου*." },
        { s: "Πήγαμε στη Νέα Υόρκη ___ Λονδίνου.", a: "μέσω", o: ["μέσω", "λόγω", "βάσει"], u: 2, why: "Londres es la escala: «vía», *μέσω*." },
        { s: "Αγόρασα τα εισιτήρια ___ ίντερνετ, από το σπίτι.", a: "μέσω", o: ["μέσω", "λόγω", "βάσει"], u: 2, why: "Internet es el canal: *μέσω*." },
        { s: "Βάσει ___, το κατάστημα κλείνει στις εννέα.", a: "του νόμου", o: ["του νόμου", "τον νόμο", "στον νόμο"], u: 3, why: "*βάσει* pide genitivo: *του νόμου*." }
      ]
    },
    {
      p: "εκτός από", vin: "p-menos-ese",
      week: 35,
      es: "salvo, además de; fuera de (εκτός)",
      idea: "Algo queda afuera del grupo: para restarlo («salvo») o para sumarle otro («además de»).",
      caso: "*εκτός από* + acusativo. *εκτός* solo, «fuera de», + genitivo.",
      junta: [],
      usos: [
        { t: "Salvo", con: "*όλοι, όλα, κάθε*", cuando: "Cuando sacás a uno del grupo.", week: 35,
          ex: [["Ήρθαν όλοι *εκτός από* τη Μαρία.", "Vinieron todos salvo María."], ["Δουλεύω κάθε μέρα *εκτός από* την Κυριακή.", "Trabajo todos los días salvo el domingo."]] },
        { t: "Además de", con: "un *και* en la otra parte", cuando: "Cuando sumás: el *και* te avisa.", week: 35,
          ex: [["*Εκτός από* ελληνικά, ξέρω *και* ισπανικά.", "Además de griego, sé español."], ["*Εκτός από* τον Νίκο, ήρθε *και* ο Πέτρος.", "Además de Nikos, vino Petros."]] },
        { t: "Salvo que: εκτός αν", con: "un verbo, como *αν*", cuando: "Cuando la excepción es algo que puede pasar.", week: 35,
          ex: [["Θα πάμε, *εκτός αν* βρέξει.", "Vamos a ir, salvo que llueva."], ["Θα σε περιμένω, *εκτός αν* αργήσεις πολύ.", "Te voy a esperar, salvo que tardes mucho."]] },
        { t: "Fuera de: εκτός + genitivo", con: "*πόλης, Ελλάδας, σπιτιού*, sin artículo", cuando: "En frases cortas, bastante fijas.", week: 40,
          ex: [["Μένουμε *εκτός* πόλης.", "Vivimos fuera de la ciudad."], ["Εργάζεται *εκτός* Ελλάδας.", "Trabaja fuera de Grecia."]] }
      ],
      verbos: [],
      fijas: [
        ["εκτός λειτουργίας", "fuera de servicio"],
        ["εκτός ελέγχου", "fuera de control"],
        ["εκτός θέματος", "fuera de tema"],
        ["εκτός των άλλων", "entre otras cosas, además"]
      ],
      ojo: "La misma expresión resta y suma: *όλοι εκτός από τον Νίκο* es «todos menos Nikos», pero *εκτός από τον Νίκο, ήρθε και ο Πέτρος* quiere decir que vinieron los dos. El que decide es el *και*.",
      q: [
        { s: "Όλοι πλήρωσαν ___ Πέτρο: δεν είχε λεφτά.", a: "εκτός από τον", o: ["εκτός από τον", "μαζί με τον", "εκτός αν ο"], u: 0, why: "Petros no pagó: queda afuera, *εκτός από* + acusativo." },
        { s: "Δουλεύω κάθε μέρα ___ Κυριακή: τότε ξεκουράζομαι.", a: "εκτός από την", o: ["εκτός από την", "εκτός αν", "μαζί με την"], u: 0, why: "El domingo descansa: *εκτός από την Κυριακή*." },
        { s: "Εκτός από ελληνικά, ο Μαρτίν ξέρει ___ ισπανικά.", a: "και", o: ["και", "ούτε", "αν"], u: 1, why: "Sabe los dos idiomas: «además de… también», con *και*." },
        { s: "Θα πάμε στην παραλία, ___ βρέξει.", a: "εκτός αν", o: ["εκτός αν", "εκτός από", "εκτός"], u: 2, why: "Delante de un verbo, «salvo que» es *εκτός αν*." },
        { s: "Θα έρθω στις οκτώ, ___ χάσω το λεωφορείο.", a: "εκτός αν", o: ["εκτός αν", "εκτός από", "εκτός"], u: 2, why: "La excepción es algo que puede pasar, con verbo: *εκτός αν*." },
        { s: "Δεν μένουμε στην Αθήνα: μένουμε εκτός ___.", a: "πόλης", o: ["πόλης", "πόλη", "στην πόλη"], u: 3, why: "«Fuera de» es *εκτός* + genitivo: *πόλης*." }
      ]
    },
    {
      p: "παρά", vin: "aunque",
      week: 7,
      es: "menos (en la hora), a pesar de, más que",
      idea: "Algo que resta o que juega en contra.",
      caso: "«A pesar de» pide acusativo: *παρά τη βροχή*. En la hora, el número va tal cual.",
      junta: [],
      usos: [
        { t: "Menos cuarto, menos diez", con: "la hora", cuando: "Cuando pasó la media y restás minutos.", week: 7,
          ex: [["Είναι εννέα *παρά* τέταρτο.", "Son las nueve menos cuarto."], ["Το μάθημα είναι στις έξι *παρά* δέκα.", "La clase es a las seis menos diez."]] },
        { t: "A pesar de", con: "sustantivos: el frío, los problemas", cuando: "Cuando algo juega en contra y no alcanza para frenarte.", week: 35,
          ex: [["*Παρά* τη βροχή, βγήκαμε βόλτα.", "A pesar de la lluvia, salimos a pasear."], ["*Παρά* τα προβλήματα, το ταξίδι ήταν τέλειο.", "A pesar de los problemas, el viaje fue perfecto."]] },
        { t: "Más que, antes que", con: "*δεν είναι παρά…* y dichos", cuando: "Para «no es más que» y para elegir una cosa antes que otra.", week: 45,
          ex: [["Κάλλιο αργά *παρά* ποτέ.", "Mejor tarde que nunca."], ["Δεν είναι *παρά* ένα παιδί.", "No es más que un chico."]] }
      ],
      verbos: [],
      fijas: [
        ["παρ' όλα αυτά", "a pesar de todo"],
        ["παρά λίγο", "casi (*παρά λίγο να πέσω*, casi me caigo)"],
        ["παρά τη θέλησή μου", "contra mi voluntad"]
      ],
      ojo: "En la hora *παρά* es «menos», no «para»: *έξι παρά τέταρτο* son las 5:45. Y «a pesar de **que**», con verbo, es *παρόλο που*: *παρόλο που έβρεχε*.",
      q: [
        { s: "7:45. Είναι οκτώ ___ τέταρτο.", a: "παρά", o: ["παρά", "και", "από"], u: 0, why: "Faltan quince para las ocho: *παρά*." },
        { s: "5:50. Είναι έξι ___ δέκα.", a: "παρά", o: ["παρά", "και", "με"], u: 0, why: "Faltan diez para las seis: *παρά δέκα*." },
        { s: "___ βροχή, πήγαμε στην παραλία και κολυμπήσαμε!", a: "Παρά τη", o: ["Παρά τη", "Για τη", "Μέχρι τη"], u: 1, why: "La lluvia jugaba en contra y no los frenó: *παρά*." },
        { s: "Το νερό ήταν κρύο, αλλά κολυμπήσαμε ___ κρύο.", a: "παρά το", o: ["παρά το", "για το", "παρά του"], u: 1, why: "«A pesar del frío»: *παρά* + acusativo." },
        { s: "Μη φοβάσαι τον Νίκο: δεν είναι ___ ένα παιδί.", a: "παρά", o: ["παρά", "από", "για"], u: 2, why: "«No es **más que** un chico»: *δεν είναι παρά*." },
        { s: "Επιτέλους ήρθες! Κάλλιο αργά ___ ποτέ.", a: "παρά", o: ["παρά", "και", "με"], u: 2, why: "«Mejor tarde **que** nunca»: el dicho lleva *παρά*." }
      ]
    },
    {
      p: "αντί", vin: "p-en-vez",
      week: 36,
      es: "en vez de, en lugar de",
      idea: "Una cosa ocupa el lugar de otra.",
      caso: "*αντί για* + acusativo, lo de todos los días. *αντί* solo + genitivo, formal.",
      junta: [],
      usos: [
        { t: "En vez de una cosa: αντί για", con: "sustantivos", cuando: "Cuando cambiás una cosa por otra.", week: 36,
          ex: [["Πήρα τσάι *αντί για* καφέ.", "Pedí té en vez de café."], ["Αγόρασα ένα ποδήλατο *αντί για* αυτοκίνητο.", "Me compré una bicicleta en vez de un auto."]] },
        { t: "En vez de + verbo: αντί να", con: "un verbo con persona", cuando: "Cuando hacés una cosa y no la otra.", week: 36,
          ex: [["*Αντί να* διαβάσει, πήγε στην παραλία.", "En vez de estudiar, se fue a la playa."], ["Γιατί γελάς *αντί να* με βοηθήσεις;", "¿Por qué te reís en vez de ayudarme?"]] },
        { t: "En lugar de alguien, por una suma: αντί + genitivo", con: "cargos y precios", cuando: "En textos formales: quién reemplaza a quién y a qué precio.", week: 43,
          ex: [["Μίλησε ο υπουργός *αντί* του πρωθυπουργού.", "Habló el ministro en lugar del primer ministro."], ["Το σπίτι πουλήθηκε *αντί* εκατό χιλιάδων ευρώ.", "La casa se vendió por cien mil euros."]] }
      ],
      verbos: [],
      fijas: [
        ["αντ' αυτού", "en lugar de eso"]
      ],
      ojo: "Hablando, *αντί* no va solo con un sustantivo en acusativo: necesita *για* (*αντί για καφέ*). Y no es el *αντι-* de «antinatural», pegado a otra palabra, que quiere decir «contra».",
      q: [
        { s: "Δεν είχαν ψάρι και πήρα κρέας ___ ψάρι.", a: "αντί για", o: ["αντί για", "αντί να", "αντί από"], u: 0, why: "Delante de un sustantivo: *αντί για*." },
        { s: "Αγόρασα ένα ποδήλατο ___ αυτοκίνητο: είναι πιο φτηνό.", a: "αντί για", o: ["αντί για", "αντί να", "αντί σε"], u: 0, why: "Una cosa por otra, con sustantivo: *αντί για*." },
        { s: "___ δουλεύεις, παίζεις με το κινητό!", a: "Αντί να", o: ["Αντί να", "Αντί για", "Αντί"], u: 1, why: "Delante de un verbo: *αντί να*." },
        { s: "Βγήκε με φίλους ___ μείνει στο σπίτι.", a: "αντί να", o: ["αντί να", "αντί για", "αντί"], u: 1, why: "Una acción por otra, con verbo: *αντί να*." },
        { s: "Στη συνέλευση μίλησε ο υπουργός αντί ___ πρωθυπουργού.", a: "του", o: ["του", "τον", "στον"], u: 2, why: "Formal y sin *για*: *αντί* + genitivo, *του πρωθυπουργού*." },
        { s: "Το σπίτι πουλήθηκε ___ εκατό χιλιάδων ευρώ.", a: "αντί", o: ["αντί", "αντί για", "αντί να"], u: 2, why: "*χιλιάδων* es genitivo: el precio, en lo formal, va con *αντί* solo." }
      ]
    },
    {
      p: "μεταξύ", vin: "p-entre",
      week: 37,
      es: "entre",
      idea: "Lo que pasa o hay entre dos o más: una relación, una diferencia, un plazo.",
      caso: "Genitivo: *μεταξύ των δύο χωρών*. Con pronombre, el débil: *μεταξύ μας*.",
      junta: [],
      usos: [
        { t: "Entre nosotros, entre ellos", con: "*μας, σας, τους*", cuando: "Para lo que queda adentro de un grupo.", week: 37,
          ex: [["Οι γείτονες τσακώνονται *μεταξύ* τους.", "Los vecinos se pelean entre ellos."], ["Αυτό θα μείνει *μεταξύ* μας.", "Esto queda entre nosotros."]] },
        { t: "Entre dos partes", con: "países, personas, palabras: diferencias, acuerdos, guerras", cuando: "Con relaciones y diferencias, en un registro cuidado.", week: 40,
          ex: [["Η διαφορά *μεταξύ* των δύο λέξεων είναι μικρή.", "La diferencia entre las dos palabras es chica."], ["Η συμφωνία *μεταξύ* των δύο χωρών υπογράφηκε χθες.", "El acuerdo entre los dos países se firmó ayer."]] },
        { t: "Entre dos momentos", con: "horas y años, unidos con *και*", cuando: "Para un plazo con principio y fin.", week: 40,
          ex: [["Θα έρθω *μεταξύ* πέντε και έξι.", "Voy a venir entre las cinco y las seis."], ["Έζησε στο Παρίσι *μεταξύ* 1930 και 1940.", "Vivió en París entre 1930 y 1940."]] },
        { t: "Uno entre varios", con: "un grupo, o *άλλων*", cuando: "Para nombrar a algunos de una lista más larga.", week: 42,
          ex: [["*Μεταξύ* των καλεσμένων ήταν και ο δήμαρχος.", "Entre los invitados estaba el intendente."], ["Ο υπουργός μίλησε, *μεταξύ* άλλων, για την ειρήνη.", "El ministro habló, entre otras cosas, de la paz."]] }
      ],
      verbos: [],
      fijas: [
        ["μεταξύ μας", "acá entre nosotros"],
        ["εν τω μεταξύ", "mientras tanto"],
        ["μεταξύ άλλων", "entre otras cosas"],
        ["μεταξύ σοβαρού και αστείου", "medio en broma, medio en serio"]
      ],
      ojo: "Para ubicar algo en el espacio se usa más *ανάμεσα σε… και σε…*, con acusativo: *ανάμεσα στην κουζίνα και στο σαλόνι*. *μεταξύ* es más formal y pide genitivo: *μεταξύ των δύο πόλεων*.",
      q: [
        { s: "Μην το πεις σε κανέναν: θα μείνει μεταξύ ___.", a: "μας", o: ["μας", "εμάς", "εμείς"], u: 0, why: "Con *μεταξύ* va el pronombre débil: *μεταξύ μας*." },
        { s: "Οι δύο αδελφοί μιλάνε ισπανικά μεταξύ ___.", a: "τους", o: ["τους", "αυτούς", "αυτοί"], u: 0, why: "«Entre ellos»: *μεταξύ τους*." },
        { s: "Η διαφορά μεταξύ ___ είναι μεγάλη.", a: "των δύο πόλεων", o: ["των δύο πόλεων", "τις δύο πόλεις", "στις δύο πόλεις"], u: 1, why: "*μεταξύ* pide genitivo: *των δύο πόλεων*." },
        { s: "Η συμφωνία ___ δύο χωρών υπογράφηκε χθες.", a: "μεταξύ των", o: ["μεταξύ των", "μεταξύ τις", "ανάμεσα των"], u: 1, why: "*χωρών* es genitivo: *μεταξύ των*. *ανάμεσα* iría con *σε*." },
        { s: "Δεν ξέρω ακριβώς τι ώρα θα έρθω: ___ πέντε και έξι.", a: "μεταξύ", o: ["μεταξύ", "μέχρι", "ανάμεσα"], u: 2, why: "Un plazo con dos extremos: *μεταξύ… και…*." },
        { s: "Ο υπουργός μίλησε, ___ άλλων, για την ειρήνη.", a: "μεταξύ", o: ["μεταξύ", "υπέρ", "κατά"], u: 3, why: "«Entre otras cosas»: *μεταξύ άλλων*." }
      ]
    }
  ] };
})(typeof window !== "undefined" ? window : globalThis);
