# -*- coding: utf-8 -*-
"""Semana 17 — Έλα! Πάρε!  El imperativo (γράψε / γράφε), los irregulares, el pronombre detrás y la prohibición con μην."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

IMP = "Completá con el imperativo (εσύ, una sola vez)."
IMPS = "Completá con el imperativo (εσείς, una sola vez)."
PROH = "Completá la prohibición."

WEEK = {
    "week": 17,
    "title": "Έλα! Πάρε!",
    "level": "A2",
    "focus": "Pedir, mandar y aconsejar: el imperativo. Sale del tema que ya usás con να y θα, con una -ε para «vos» y un -τε para «ustedes». Y para prohibir no hay forma nueva: μην + lo que ya sabés.",
    "fare": "Seguir y dar una receta, dar instrucciones y consejos, pedirle algo a alguien («traémelo», «decime») y decirle que no lo haga.",
    "tema": "El imperativo de aoristo (γράψε, γράψτε) y de presente (γράφε, γράφετε), los irregulares (έλα, πάρε, πες, δες, φάε…), el pronombre detrás (πες μου, πάρ' το), la prohibición con μην",
    "keys": [
        "El imperativo de una sola vez sale del tema de *θα*: *θα γράψω* → **γράψε** (vos), **γράψτε** (ustedes, usted).",
        "En «vos» el acento sube a la antepenúltima si hay lugar: *διάβασε, αγόρασε, άνοιξε*; en «ustedes» va justo antes de -τε: *διαβάστε, αγοράστε, ανοίξτε*.",
        "De memoria: *έλα, πάρε, φέρε, πες, δες, φάε, πιες, κάτσε, βγες, μπες, δώσε, βάλε* y *πήγαινε*.",
        "Con el imperativo el pronombre va detrás, como en castellano: *πες μου*, *πάρ' το*, *διάβασέ το*, *φέρ' μου το*.",
        "Para prohibir, *μην* + la forma que va con *να*, y el pronombre vuelve adelante: *πες το* → *μην το πεις*.",
        "Para lo de todos los días, el imperativo sale del presente: *γράφε, διάβαζε, πρόσεχε, μίλα*.",
    ],
    "lesson": {
        "intro": "Hasta acá contaste lo que hacés, lo que querés, lo que vas a hacer y lo que hiciste. Ahora le vas a hablar al otro para que haga algo: «vení», «tomá», «decime», «no te vayas». Es el **imperativo**. La mitad ya la sabés: *έλα* lo oíste mil veces, y el resto sale del tema de *να* y *θα*. Lo practicamos en la cocina, con una receta.",
        "parts": [
            {"h": "Γράψε, γράψτε y los irregulares", "blocks": [0, 1, 2]},
            {"h": "El pronombre detrás y la prohibición", "blocks": [3, 4]},
            {"h": "Γράφε: lo de siempre, las recetas y los consejos", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Γράψε: el imperativo para «vos»",
                "r": "Para pedirle algo a alguien, tomá la forma de *θα* y cambiá el final por *-ε*: *θα γράψω*, ***γράψε!***, ¡escribí!; *θα ανοίξω*, ***άνοιξε!***, ¡abrí!",
                "p": ["La fuerza se va lo más atrás que puede: *θα δια**βά**σω*, ***διά**βασε!*"],
                "table": {"head": ["Presente", "Con θα", "Imperativo (εσύ)", "Castellano"], "rows": [
                    ["γράφω", "θα γράψω", "γράψε", "escribí"],
                    ["κόβω", "θα κόψω", "κόψε", "cortá"],
                    ["διαβάζω", "θα διαβάσω", "διάβασε", "leé"],
                    ["αγοράζω", "θα αγοράσω", "αγόρασε", "comprá"],
                    ["ανοίγω", "θα ανοίξω", "άνοιξε", "abrí"],
                    ["κλείνω", "θα κλείσω", "κλείσε", "cerrá"],
                    ["μιλάω", "θα μιλήσω", "μίλησε", "hablá"],
                    ["περιμένω", "θα περιμένω", "περίμενε", "esperá"],
                    ["δοκιμάζω", "θα δοκιμάσω", "δοκίμασε", "probá"],
                ]},
                "ex": [
                    ["*Γράψε* το όνομά σου εδώ.", "Escribí tu nombre acá."],
                    ["*Άνοιξε* το παράθυρο, παρακαλώ.", "Abrí la ventana, por favor."],
                    ["*Περίμενε* λίγο!", "¡Esperá un poco!"],
                    ["*Κόψε* το ψωμί με το μαχαίρι.", "Cortá el pan con el cuchillo."],
                    ["*Δοκίμασε* τη σαλάτα.", "Probá la ensalada."],
                ],
                "warn": "*Έγραψε*, con *έ-*, es «escribió». *Γράψε* es la orden. En los verbos largos las dos se escriben igual, y lo aclara la situación.",
                "tip": "Se parece al nuestro: «escribí», «cortá», «probá», una sola palabra corta.",
                "q": [
                    q("¿Cuál es el imperativo de *διαβάζω* (vos, una vez)?", "διάβασε", ["διάβασε", "διάβασα", "διαβάσεις"],
                      why="Es el tema de *θα*, *διαβάσ-*, con *-ε* y el acento bien atrás: *διάβασε*."),
                    q("*Γράψε!* quiere decir…", "¡escribí!", ["¡escribí!", "escribió", "voy a escribir"],
                      why="*Γράψε*, sin *έ-*, es la orden. «Escribió» es *έγραψε*."),
                    q("«¡Cerrá!» es…", "κλείσε", ["κλείσε", "έκλεισε", "κλείσω"],
                      why="*κλείσε* es la orden; *έκλεισε*, con *έ-*, es «cerró»."),
                ],
            },
            {
                "h": "Γράψτε: «ustedes» y «usted»",
                "r": "Para varios, o para alguien de usted, lo mismo con *-τε*: ***γράψτε***, ***διαβάστε***, ***ανοίξτε***. Algunos llevan *-ετε*: ***περιμένετε***, esperen; ***φύγετε***, váyanse.",
                "table": {"head": ["Con θα", "εσύ", "εσείς", "Castellano"], "rows": [
                    ["θα γράψω", "γράψε", "γράψτε", "escriban; escriba"],
                    ["θα διαβάσω", "διάβασε", "διαβάστε", "lean; lea"],
                    ["θα ανοίξω", "άνοιξε", "ανοίξτε", "abran; abra"],
                    ["θα κόψω", "κόψε", "κόψτε", "corten; corte"],
                    ["θα μιλήσω", "μίλησε", "μιλήστε", "hablen; hable"],
                    ["θα προσθέσω", "πρόσθεσε", "προσθέστε", "agreguen; agregue"],
                    ["θα περιμένω", "περίμενε", "περιμένετε", "esperen; espere"],
                    ["θα μείνω", "μείνε", "μείνετε", "quédense; quédese"],
                ]},
                "ex": [
                    ["Παιδιά, *ανοίξτε* τα βιβλία σας.", "Chicos, abran sus libros."],
                    ["*Περιμένετε* εδώ, παρακαλώ.", "Espere acá, por favor. / Esperen acá, por favor."],
                    ["*Κόψτε* τις ντομάτες και *προσθέστε* αλάτι.", "Corten los tomates y agreguen sal."],
                    ["*Γράψτε* τον αριθμό σας εδώ.", "Escriba su número acá."],
                ],
                "warn": "La fuerza se corre: ***διά**βασε* a uno, *δια**βάσ**τε* a varios.",
                "tip": "Con *παρακαλώ* queda más amable: *περιμένετε, παρακαλώ*.",
                "q": [
                    q("«Abran» es…", "ανοίξτε", ["ανοίξτε", "άνοιξε", "ανοίξουν"],
                      why="«Ustedes» es *-τε*: *ανοίξτε*; *άνοιξε* es para uno solo, de vos."),
                    q("A un señor que no conocés le decís «espere» con…", "περιμένετε", ["περιμένετε", "περίμενε", "περιμένει"],
                      why="A un desconocido se lo trata de usted, con *-τε*: *περιμένετε*."),
                    q("¿Dónde va el acento en *διαβάστε*?", "en la sílaba de antes de -τε", ["en la sílaba de antes de -τε", "en la primera sílaba", "en la última sílaba"],
                      why="En estos imperativos el acento queda cerca del final: *δια-βά-στε*, pegado al *-τε*."),
                ],
            },
            {
                "h": "Los irregulares: έλα, πάρε, πες…",
                "r": ("Las órdenes de todos los días son cortas y se saben de memoria. ***Πες*** es «decí», "
    "***δες*** es «mirá» y ***πάρε*** es «agarrá». ***Μπες*** es «entrá» y ***βγες*** es "
    "«salí»."),
                "p": [("Tres no salen de la forma de *θα*. ***Έλα*** es «vení», ***κάτσε*** es «sentate» y "
     "***πήγαινε*** es «andá». Si les hablás a varios, «vengan» es ***ελάτε***.")],
                "table": {"head": ["Verbo", "εσύ", "εσείς", "Castellano"], "rows": [
                    ["έρχομαι", "έλα", "ελάτε", "vení"],
                    ["πάω", "πήγαινε", "πηγαίνετε", "andá"],
                    ["παίρνω", "πάρε", "πάρτε", "tomá, agarrá"],
                    ["φέρνω", "φέρε", "φέρτε", "traé"],
                    ["δίνω", "δώσε", "δώστε", "da"],
                    ["βάζω", "βάλε", "βάλτε", "poné"],
                    ["λέω", "πες", "πείτε", "decí"],
                    ["βλέπω", "δες", "δείτε", "mirá, fijate"],
                    ["τρώω", "φάε", "φάτε", "comé"],
                    ["πίνω", "πιες", "πιείτε", "tomá (bebé)"],
                    ["κάθομαι", "κάτσε", "καθίστε", "sentate"],
                    ["βγαίνω", "βγες", "βγείτε", "salí"],
                    ["μπαίνω", "μπες", "μπείτε", "entrá"],
                ]},
                "ex": [
                    ["*Έλα* εδώ, Μαρία!", "¡Vení acá, María!"],
                    ["*Πάρε* ένα πιάτο και *κάτσε*.", "Agarrá un plato y sentate."],
                    ["*Φάε* λίγο ψωμί και *πιες* το γάλα σου.", "Comé un poco de pan y tomá la leche."],
                    ["*Ελάτε* στο σπίτι μας το Σάββατο.", "Vengan a casa el sábado."],
                    ["*Βγες* από την κουζίνα!", "¡Salí de la cocina!"],
                ],
                "warn": ("*Πες*, sin *ι*, es «decí». *Πιες*, con *ι*, es «tomá», pero solo para beber. Si es "
    "«tomá» de agarrar, va *πάρε*."),
                "tip": ("*Έλα* se oye todo el día. Quiere decir «vení», también «dale», y muchas veces se dice "
    "al atender el teléfono a un conocido."),
                "more": [
                    "En plural vas a oír también *πέστε, δέστε, πιέστε* y *κάτσετε*: son las mismas formas, más coloquiales.",
                    "Otros que conviene reconocer: *ανέβα* (subí), *κατέβα* (bajá), *βρες* (encontrá), *μάθε* (aprendé), *κάνε* (hacé) y *άσε* (dejá), el corto de *άφησε*.",
                ],
                "q": [
                    q("¿Cómo se dice «vení»?", "έλα", ["έλα", "πήγαινε", "πάρε"],
                      why="«Vení» es *έλα*; *πήγαινε* es «andá» y *πάρε*, «tomá»."),
                    q("¿De qué verbo es *πες*?", "λέω (decir)", ["λέω (decir)", "πίνω (tomar)", "πάω (ir)"],
                      why="*πες* es «decí», de *λέω*; de *πίνω* es *πιες* y de *πάω*, *πήγαινε*."),
                    q("«Coman» (ustedes) es…", "φάτε", ["φάτε", "φάε", "φάγατε"],
                      why="*φάτε* es para varios; *φάε* es para uno y *φάγατε* es «comieron»."),
                ],
            },
            {
                "h": "El pronombre va detrás: πες μου, πάρ' το",
                "r": "En una orden, la palabrita va detrás, igual que en castellano: ***πες μου***, decime; ***πάρε το***, tomalo; ***φέρε μου το***, traémelo. Se escribe separada.",
                "p": [("Al hablar, los cortos pierden la *-ε* delante de *το*, *τον*, *την* o *τα*, y se pone "
     "un apóstrofo: ***πάρ' το***, ***πάρ' τα***.")],
                "table": {"head": ["Castellano", "Griego", "Qué pasa"], "rows": [
                    ["decime", "πες μου", "a quién: μου, σου, του, της, μας, τους"],
                    ["tomalo", "πάρ' το", "πάρε + το"],
                    ["ponelo acá", "βάλ' το εδώ", "βάλε + το"],
                    ["leelo", "διάβασέ το", "segundo acento"],
                    ["esperame", "περίμενέ με", "segundo acento"],
                    ["traémelo", "φέρ' μου το", "primero a quién, después qué"],
                    ["díganme", "πείτε μου", "con -τε, igual"],
                ]},
                "ex": [
                    ["*Πες μου* το όνομά σου.", "Decime tu nombre."],
                    ["Το κλειδί είναι στο τραπέζι. *Πάρ' το*.", "La llave está en la mesa. Agarrala."],
                    ["*Δώσε μου* ένα πιρούνι, παρακαλώ.", "Dame un tenedor, por favor."],
                    ["Ωραίο βιβλίο! *Διάβασέ το*.", "¡Lindo libro! Leelo."],
                    ["Δεν ξέρω τον δρόμο. *Δείξε μου* τον χάρτη.", "No conozco el camino. Mostrame el mapa."],
                ],
                "warn": ("Si la fuerza está en la tercera sílaba contando desde el final, aparece una segunda al "
    "final: *άνοιξ**έ** το*, *περίμεν**έ** με*."),
                "more": [
                    "Con dos pronombres vas a oír los dos órdenes: *φέρ' μου το* y *φέρ' το μου*. Están bien los dos.",
                    "Sin apóstrofo también se entiende: *πάρε το, φέρε το*. Si escribís entero *φέρε μου το*, la norma pide un acento en *μου*: *φέρε μού το*.",
                ],
                "q": [
                    q("«Decime» es…", "πες μου", ["πες μου", "μου πες", "πες εγώ"],
                      why="Con la orden el pronombre va atrás, como en «decime»: *πες μου*."),
                    q("¿Cómo se escribe «leelo»?", "διάβασέ το", ["διάβασέ το", "το διάβασε", "διαβάσε το"],
                      why="El pronombre va atrás, y como el acento está tan lejos aparece otro: *διάβασέ το*."),
                    q("En *φέρ' μου το*, ¿qué es *μου*?", "a quién se lo traen: «me»", ["a quién se lo traen: «me»", "la cosa que traen", "un posesivo: «mi»"],
                      why="Hay dos pronombres: *το* es la cosa y *μου*, a quién se la traen."),
                ],
            },
            {
                "h": "Prohibir: μην + lo que ya sabés",
                "r": "Para prohibir, *μην* y la forma que va con *να*: *να πας*, ***μην πας!***, ¡no vayas! El castellano también cambia: «andá», pero «no vayas».",
                "p": ["La palabrita vuelve adelante: *πες το*, decilo; *μην **το** πεις*, no lo digas."],
                "table": {"head": ["Sí", "No (εσύ)", "No (εσείς)", "Castellano"], "rows": [
                    ["πήγαινε", "μην πας", "μην πάτε", "no vayas"],
                    ["έλα", "μην έρθεις", "μην έρθετε", "no vengas"],
                    ["πες το", "μην το πεις", "μην το πείτε", "no lo digas"],
                    ["φάε", "μην φας", "μην φάτε", "no comas"],
                    ["άνοιξε", "μην ανοίξεις", "μην ανοίξετε", "no abras"],
                    ["βάλε", "μην βάλεις", "μην βάλετε", "no pongas"],
                    ["πάρ' το", "μην το πάρεις", "μην το πάρετε", "no lo agarres"],
                ]},
                "ex": [
                    ["*Μην ανοίξεις* την πόρτα!", "¡No abras la puerta!"],
                    ["*Μην ξεχάσεις* τα κλειδιά σου.", "No te olvides las llaves."],
                    ["*Μην το πεις* στη Μαρία.", "No se lo digas a María."],
                    ["Παιδιά, *μην φύγετε* ακόμα.", "Chicos, no se vayan todavía."],
                    ["*Μην βάλεις* πολύ αλάτι.", "No pongas mucha sal."],
                ],
                "warn": "*Μην πες* no existe. Y con *δεν* no es una orden: *δεν πας* es «no vas».",
                "more": [
                    "La ν de *μην* sigue la regla de *την*: se queda delante de vocal, de κ, π, τ, ξ, ψ y de μπ, ντ, γκ (*μην πας, μην ανοίξεις, μην το πεις*); delante de las otras consonantes vas a ver también *μη*: *μη φύγεις, μη βάλεις*. La app acepta las dos.",
                    "Con el presente, *μην* dice «dejá de…» o «no … nunca»: *Μη μιλάς!* (¡no hables!), *Μη φοβάσαι* (no tengas miedo). Se trabaja más adelante.",
                ],
                "q": [
                    q("¿Cómo se dice «no vayas»?", "μην πας", ["μην πας", "μην πήγαινε", "δεν πήγαινε"],
                      why="Prohibir es *μην* + la forma de *να*: *να πας, μην πας*. *Δεν* no da órdenes."),
                    q("«No lo digas» es…", "μην το πεις", ["μην το πεις", "μην πες το", "μην πεις το"],
                      why="Al prohibir, el pronombre vuelve adelante y el verbo es el de *να*: *μην το πεις*."),
                    q("¿Qué forma del verbo va después de *μην*?", "la que va con να", ["la que va con να", "el imperativo", "el pasado (έφυγες)"],
                      why="*Να φύγεις, μην φύγεις*: es la misma forma. El imperativo nunca se niega."),
                ],
            },
            {
                "h": "Γράφε: el imperativo de todos los días",
                "r": "Nuestro «escribí» sirve para una vez y para siempre. El griego tiene dos. Una vez, ***γράψε** το όνομά σου*. Seguido, ***γράφε** μου κάθε εβδομάδα*.",
                "p": ["El de siempre sale del presente: *γράφω*, *γράφε*; *διαβάζω*, *διάβαζε*. Si en la frase hay *κάθε μέρα*, *πάντα* o *συχνά*, va ese."],
                "table": {"head": ["Verbo", "Una vez (εσύ / εσείς)", "Seguido (εσύ / εσείς)"], "rows": [
                    ["γράφω", "γράψε / γράψτε", "γράφε / γράφετε"],
                    ["διαβάζω", "διάβασε / διαβάστε", "διάβαζε / διαβάζετε"],
                    ["προσέχω", "πρόσεξε / προσέξτε", "πρόσεχε / προσέχετε"],
                    ["τρώω", "φάε / φάτε", "τρώγε / τρώτε"],
                    ["πίνω", "πιες / πιείτε", "πίνε / πίνετε"],
                    ["μιλάω", "μίλησε / μιλήστε", "μίλα / μιλάτε"],
                    ["ρωτάω", "ρώτησε / ρωτήστε", "ρώτα / ρωτάτε"],
                    ["περπατάω", "περπάτησε / περπατήστε", "περπάτα / περπατάτε"],
                ]},
                "ex": [
                    ["*Γράφε* μου συχνά!", "¡Escribime seguido!"],
                    ["*Διάβαζε* λίγο κάθε μέρα.", "Leé un poco todos los días."],
                    ["*Πρόσεχε* στον δρόμο!", "¡Tené cuidado en la calle!"],
                    ["*Μίλα* ελληνικά με τους φίλους σου.", "Hablá griego con tus amigos."],
                    ["*Πίνε* πολύ νερό το καλοκαίρι.", "Tomá mucha agua en verano."],
                ],
                "tip": "Si dudás con algo para ahora, usá el de una vez: *κλείσε την πόρτα*.",
                "more": [
                    "Con algunos verbos el de presente se usa también para un pedido de ahora: *πήγαινε* (andá), *μίλα* (hablá), *κοίτα* (mirá), *περίμενε* (esperá).",
                ],
                "q": [
                    q("«Leé todos los días» es *___ κάθε μέρα*.", "διάβαζε", ["διάβαζε", "διάβασε", "διαβάζεις"],
                      why="Todos los días pide el tema del presente, con ζ: *διάβαζε*. *Διάβασε* es una sola vez."),
                    q("¿Cuál es el imperativo de presente de *μιλάω* (vos)?", "μίλα", ["μίλα", "μίλησε", "μιλάς"],
                      why="*μίλα* es hablar siempre o seguir hablando; *μίλησε* es una sola vez."),
                    q("Para pedir algo una sola vez, ahora, va…", "γράψε", ["γράψε", "γράφε", "γράφεις"],
                      why="*Γράψε*, con ψ, es una vez. *Γράφε* es «escribí seguido» o «seguí escribiendo»."),
                ],
            },
            {
                "h": "En la cocina: la receta y el consejo",
                "r": "Una receta es una fila de órdenes: *πάρε*, *κόψε*, *βάλε*, *ανακάτεψε*, *ψήσε*. Los pasos se ordenan con *πρώτα*, primero; *μετά*, después; *στο τέλος*, al final.",
                "table": {"head": ["Verbo", "εσύ", "εσείς", "Castellano"], "rows": [
                    ["κόβω", "κόψε", "κόψτε", "cortá"],
                    ["προσθέτω", "πρόσθεσε", "προσθέστε", "agregá"],
                    ["ανακατεύω", "ανακάτεψε", "ανακατέψτε", "mezclá, revolvé"],
                    ["βράζω", "βράσε", "βράστε", "herví"],
                    ["ψήνω", "ψήσε", "ψήστε", "asá, horneá"],
                    ["μαγειρεύω", "μαγείρεψε", "μαγειρέψτε", "cociná"],
                    ["δοκιμάζω", "δοκίμασε", "δοκιμάστε", "probá"],
                    ["προσέχω", "πρόσεξε", "προσέξτε", "tené cuidado"],
                ]},
                "ex": [
                    ["*Πρώτα* κόψε το κρεμμύδι και το σκόρδο.", "Primero cortá la cebolla y el ajo."],
                    ["*Μετά* βράσε τις πατάτες σε μια κατσαρόλα.", "Después herví las papas en una olla."],
                    ["Πρόσθεσε αλάτι, πιπέρι και λίγο λεμόνι και ανακάτεψε *γρήγορα*.", "Agregá sal, pimienta y un poco de limón y revolvé rápido."],
                    ["*Στο τέλος* ψήσε το ψάρι στον φούρνο.", "Al final asá el pescado en el horno."],
                    ["Μια συμβουλή: πρώτα δοκίμασε το φαγητό και μετά βάλε αλάτι.", "Un consejo: primero probá la comida y después poné sal."],
                ],
                "warn": "*Ο φούρνος* es el horno, y también la panadería: *πάω στον φούρνο*. *Η φέτα* es el queso, y también una rodaja.",
                "more": [
                    "Un consejo más suave se da con *να*: *Να προσέχεις!* (cuidate), *Να μου γράψεις* (escribime, ¿eh?). Es la forma de la semana 11, usada sola.",
                    "*το φαγητό* es «la comida»; *καλή όρεξη!* es «¡buen provecho!».",
                ],
                "q": [
                    q("¿Qué significa *πρώτα*?", "primero", ["primero", "después", "al final"],
                      why="*Πρώτα* es primero; después es *μετά*, y al final, *στο τέλος*."),
                    q("«Agreguen sal» (ustedes) es…", "προσθέστε αλάτι", ["προσθέστε αλάτι", "πρόσθεσε αλάτι", "προσθέτουν αλάτι"],
                      why="«Ustedes» es *-τε*: *προσθέστε*; *πρόσθεσε* es para uno solo."),
                    q("*Πάω στον φούρνο* puede querer decir…", "voy a la panadería", ["voy a la panadería", "voy a la heladera", "voy al mercado"],
                      why="*Ο φούρνος* es el horno y también la panadería, donde está el horno. La heladera es *το ψυγείο*."),
                ],
            },
            {
             "h": "Φέρνω, παίρνω, πηγαίνω: traer, llevarse, llevar",
             "r": "Si alguien viene con la cosa, *φέρνω*: ***φέρε** μου το βιβλίο!* Si se va con ella, *παίρνω*: ***πάρε** το παλτό σου!* Y llevar a alguien a un lugar es *πηγαίνω*: ***πηγαίνω** τα παιδιά στο σχολείο*.",
             "table": {
              "head": [
               "Griego",
               "Castellano",
               "Ejemplo"
              ],
              "rows": [
               [
                "φέρνω",
                "traer",
                "Φέρε μου ένα ποτήρι."
               ],
               [
                "παίρνω",
                "llevarse",
                "Πάρε τα κλειδιά σου."
               ],
               [
                "πηγαίνω",
                "llevar a un lugar",
                "Πηγαίνω τον Νίκο στο λιμάνι."
               ],
               [
                "φοράω",
                "llevar puesto",
                "Φοράει γυαλιά."
               ]
              ]
             },
             "ex": [
              [
               "*Φέρε* μου λίγο νερό, σε παρακαλώ.",
               "Traeme un poco de agua, por favor."
              ],
              [
               "Κάνει κρύο: *πάρε* το παλτό σου!",
               "Hace frío: ¡llevate el saco!"
              ],
              [
               "*Πηγαίνω* τα παιδιά στο σχολείο.",
               "Llevo a los chicos a la escuela."
              ],
              [
               "Η Άννα *φοράει* μια κόκκινη φούστα.",
               "Anna lleva una pollera roja."
              ]
             ],
             "warn": "*Παίρνω* hace mucho más: tomar un colectivo, comprar, llamar por teléfono.",
             "q": [
              {
               "prompt": "«¡Traeme el libro!» es…",
               "answer": "Φέρε μου το βιβλίο!",
               "options": [
                "Φέρε μου το βιβλίο!",
                "Πήγαινε μου το βιβλίο!",
                "Φόρα μου το βιβλίο!"
               ],
               "why": "Alguien viene con la cosa: *φέρνω*, y su imperativo es *φέρε*."
              },
              {
               "prompt": "Tu amiga sale y hace frío. ¿Qué le decís?",
               "answer": "Πάρε το παλτό σου!",
               "options": [
                "Πάρε το παλτό σου!",
                "Φέρε το παλτό σου!",
                "Πήγαινε το παλτό σου!"
               ],
               "why": "Se va con el saco: *παίρνω*, imperativo *πάρε*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["η συνταγή", "la receta", "Η συνταγή της γιαγιάς μου είναι πολύ καλή."],
        ["το αλάτι", "la sal", "Βάλε λίγο αλάτι στη σαλάτα."],
        ["το πιπέρι", "la pimienta", "Δεν θέλω πιπέρι."],
        ["το αυγό", "el huevo", "Το πρωί τρώω ένα αυγό."],
        ["το κρεμμύδι", "la cebolla", "Κόψε ένα κρεμμύδι."],
        ["το σκόρδο", "el ajo", "Δεν μου αρέσει το σκόρδο."],
        ["η φέτα", "el queso feta; la rodaja", "Θέλω μια σαλάτα με φέτα."],
        ["το λεμόνι", "el limón", "Βάλε λίγο λεμόνι στο ψάρι."],
        ["το πιάτο", "el plato", "Φέρε μου ένα πιάτο, παρακαλώ."],
        ["το ποτήρι", "el vaso", "Πιες ένα ποτήρι νερό."],
        ["το μαχαίρι", "el cuchillo", "Κόψε το ψωμί με το μαχαίρι."],
        ["το πιρούνι", "el tenedor", "Δεν έχω πιρούνι."],
        ["το κουτάλι", "la cuchara", "Πάρε ένα κουτάλι."],
        ["η κατσαρόλα", "la olla", "Βάλε νερό στην κατσαρόλα."],
        ["ο φούρνος", "el horno; la panadería", "Αγοράζω ψωμί από τον φούρνο."],
        ["μαγειρεύω", "cocinar", "Ο πατέρας μου μαγειρεύει κάθε μέρα."],
        ["κόβω", "cortar", "Κόβω τις ντομάτες."],
        ["ανακατεύω", "mezclar, revolver", "Ανακάτεψε τη σαλάτα."],
        ["βράζω", "hervir", "Βράζω δύο αυγά."],
        ["ψήνω", "asar; hornear", "Ψήνω το ψάρι στον φούρνο."],
        ["προσθέτω", "agregar", "Πρόσθεσε λίγο λάδι."],
        ["δοκιμάζω", "probar", "Δοκίμασε το γλυκό!"],
        ["προσέχω", "tener cuidado; prestar atención", "Πρόσεχε στον δρόμο!"],
        ["η συμβουλή", "el consejo", "Θέλω μια συμβουλή."],
        ["ο τρόπος", "la manera, el modo", "Ξέρω έναν καλό τρόπο."],
        ["ο ναός", "el templo", "Ο ναός είναι πάνω στην Ακρόπολη."],
        ["ο θεός", "el dios", "Ο Απόλλωνας είναι ο θεός της μουσικής."],
        ["ο εαυτός", "uno mismo, sí mismo", "Πρόσεχε τον εαυτό σου."],
        ["γρήγορα", "rápido", "Έλα γρήγορα!"],
        ["έτσι", "así", "Κάνε το έτσι."],
    ],
    "can": [
        ("Pedirle algo a una persona o a varias: γράψε, γράψτε, έλα, ελάτε", [8, 10, 13, 15]),
        ("Usar el pronombre detrás del imperativo: πες μου, πάρ' το", [25, 28, 29, 31]),
        ("Prohibir con μην: μην πας, μην το πεις", [26, 30, 32, 33]),
        ("Seguir y dar una receta, y dar un consejo para todos los días", [41, 42, 44, 47]),
    ],
    "items": [
        # parte 0 — γράψε, γράψτε y los irregulares (1-19)
        ch(0, "¿Qué significa?", "Γράψε το όνομά σου εδώ.", "Escribí tu nombre acá.", ["Escribí tu nombre acá.", "Escribió su nombre acá.", "Voy a escribir tu nombre acá."], "*γράψε* es el imperativo: tema de *θα γράψω* + -ε, sin aumento. «Escribió» sería *έγραψε*."),
        ch(0, "Elegí.", "Παιδιά, ___ τα βιβλία σας. (ανοίγω)", "ανοίξτε", ["ανοίξτε", "άνοιξε", "ανοίξουν"], "Les hablás a varios (*παιδιά*): -τε, con el acento justo antes, *ανοίξτε*. *άνοιξε* es para uno solo."),
        ch(0, "Le hablás de usted. Elegí.", "Κυρία Παπαδοπούλου, ___ εδώ, παρακαλώ. (περιμένω)", "περιμένετε", ["περιμένετε", "περίμενε", "περιμένεις"], "De usted se habla con la forma de *εσείς*: *περιμένετε*. *περίμενε* es de vos."),
        li(0, "γράψε", ["γράψε", "έγραψε", "γράψτε"], "*γράψε*: ¡escribí! Sin la έ- de adelante (*έγραψε* es «escribió») y sin la τ de *γράψτε* (ustedes)."),
        ch(0, "¿De qué verbo es?", "πες", "λέω (decir)", ["λέω (decir)", "πίνω (tomar)", "πάω (ir)"], "*λέω* → *να πω* → *πες*. El de *πίνω* es *πιες*, con ι, y el de *πάω* es *πήγαινε*."),
        ch(0, "Llamá a María: «¡vení acá!».", "___ εδώ, Μαρία! (έρχομαι)", "Έλα", ["Έλα", "Ελάτε", "Ήρθες"], "«Vení» es *έλα*: no sale de *έρχομαι*, hay que saberlo de memoria. *ελάτε* es para varios y *ήρθες* es «viniste»."),
        ch(0, "¿Cuál es la forma para «ustedes»?", "φάε → ___", "φάτε", ["φάτε", "φάγατε", "φάμε"], "*φάε* (comé) → *φάτε* (coman). *φάγατε* es el aoristo, «comieron», y *φάμε* es «nosotros» con *να* o *θα*."),
        cz(0, IMP, "Μαρία, ___ το παράθυρο, παρακαλώ. (κλείνω)", "κλείσε", note="*κλείνω* → *θα κλείσω* → *κλείσε*: tema + -ε, sin aumento (*έκλεισε* es «cerró»)."),
        cz(0, IMP, "Άννα, ___ ένα κιλό ντομάτες από την αγορά. (αγοράζω)", "αγόρασε", note="*θα αγοράσω* → *αγόρασε*, con el acento en la antepenúltima. Se escribe igual que «compró»: lo aclara la situación."),
        cz(0, IMPS, "Παιδιά, ___ το μάθημα. (διαβάζω)", "διαβάστε", note="Para varios, -τε, y el acento baja a la sílaba de antes: *διάβασε*, pero *διαβάστε*."),
        cz(0, IMP, "Ελένη, ___ ένα ποτήρι νερό. (πίνω)", "πιες", note="*πίνω* → *να πιω* → *πιες*: irregular y de una sílaba, sin acento escrito."),
        cz(0, IMPS, "Παιδιά, ___ στο σπίτι μου το Σάββατο. (έρχομαι)", "ελάτε", note="*έλα* → *ελάτε*, con el acento al final. No sale de *έρχομαι*: de memoria."),
        tr(0, "Vení acá, por favor.", "Έλα εδώ, παρακαλώ.", ["Παρακαλώ, έλα εδώ.", "Έλα εδώ, σε παρακαλώ."], "«Vení» es *έλα*. Con *παρακαλώ* la orden se vuelve un pedido."),
        tr(0, "Comé la ensalada.", "Φάε τη σαλάτα.", ["Φάε τη σαλάτα σου."], "*τρώω* → *να φάω* → *φάε*. Y lo que se come va en acusativo: *τη σαλάτα*."),
        tr(0, "Siéntense, por favor. (a varias personas)", "Καθίστε, παρακαλώ.", ["Παρακαλώ, καθίστε.", "Κάτσετε, παρακαλώ.", "Παρακαλώ, κάτσετε.", "Καθίστε, σας παρακαλώ."], "*κάτσε* (sentate) → *καθίστε* (siéntense; siéntese). Sirve también para tratar de usted."),
        ty(0, "Pasá la orden a *εσείς*.", "Πάρε το λεωφορείο.", "Πάρτε το λεωφορείο.", ["Πάρτε το λεωφορείο!", "Εσείς πάρτε το λεωφορείο."], "*πάρε* → *πάρτε*: la -ε se cambia por -τε."),
        fx(0, "Παιδιά, έλα εδώ!", "έλα", "ελάτε", "conjugacion", "*παιδιά* son varios: va la forma de *εσείς*, *ελάτε*."),
        di(0, "Έλα εδώ και κάτσε.", note="*έλα* con una sola λ y el acento en la έ; *κάτσε* con τσ."),
        fx(0, "Διαβάσε το γράμμα, παρακαλώ.", "Διαβάσε", "Διάβασε", "tilde", "En «vos» el acento sube a la antepenúltima: *διάβασε*. El acento en -ά- es el del plural, *διαβάστε*."),
        # parte 1 — el pronombre detrás y la prohibición (20-36)
        ch(1, "¿Cómo se dice «decime»?", "___ το όνομά σου.", "Πες μου", ["Πες μου", "Μου πες", "Πες εγώ"], "Con el imperativo el pronombre va detrás, como en castellano: *πες μου*. Y «me» (a mí) es *μου*, no *εγώ*."),
        ch(1, "«Leelo» (το γράμμα). Elegí la forma bien escrita.", "Το γράμμα είναι από τη Μαρία. ___.", "Διάβασέ το", ["Διάβασέ το", "Το διάβασε", "Διαβάσε το"], "El pronombre va detrás, y como *διάβασε* lleva el acento en la antepenúltima, suma un segundo acento: *διάβασέ το*. *Το διάβασε* es «lo leyó»."),
        ch(1, "¿Cómo se dice «no vayas»?", "___ στην αγορά σήμερα.", "Μην πας", ["Μην πας", "Μην πήγαινε", "Δεν πήγαινε"], "La prohibición es *μην* + la forma que va con *να*: *να πας* → *μην πας*. El imperativo no se niega."),
        ch(1, "¿Cómo se dice «no lo digas»?", "Πες το. → ___.", "Μην το πεις", ["Μην το πεις", "Μην πες το", "Μην πεις το"], "Con *μην* el pronombre vuelve adelante del verbo, y el verbo es el de *να*: *μην το πεις*."),
        li(1, "πάρ' το", ["πάρ' το", "βάλ' το", "φέρ' το"], "*πάρ' το*: «tomalo, agarralo». Es *πάρε* + *το*; la -ε se cae y se escribe el apóstrofo."),
        cz(1, "Completá con el pronombre: «a ella».", "Η Μαρία δεν ξέρει τον δρόμο. Δείξε ___ τον χάρτη.", "της", note="A quién le mostrás va con el pronombre de la semana 16: *της* (a ella). Detrás del imperativo: *δείξε της*."),
        cz(1, PROH, "Μην ___ την πόρτα! (ανοίγω, εσύ)", "ανοίξεις", note="*μην* + la forma de *να*: *να ανοίξεις* → *μην ανοίξεις*. No *μην άνοιξε*."),
        cz(1, PROH, "Παιδιά, μην ___ ακόμα. (φεύγω, εσείς)", "φύγετε", note="*φεύγω* → *να φύγω*; para *εσείς*: *μην φύγετε*, «no se vayan»."),
        tr(1, "Decime tu nombre.", "Πες μου το όνομά σου.", note="*πες μου*, con el pronombre detrás. Y *το όνομά σου* con sus dos acentos, como en la semana 8."),
        tr(1, "Agarralo. (το κλειδί)", "Πάρ' το.", ["Πάρε το.", "Πάρ' το!", "Πάρε το!"], "*πάρε* + *το* → *πάρ' το*. El pronombre es neutro porque *το κλειδί* es neutro, aunque «la llave» sea femenino."),
        tr(1, "No tomes el vino.", "Μην πιεις το κρασί.", ["Μην πίνεις το κρασί.", "Μην το πιεις το κρασί.", "Το κρασί μην το πιεις."], "*μην* + *πιεις*, la forma de *να πιω*. No *μην πιες*: el imperativo no se niega."),
        tr(1, "Traeme un vaso de agua, por favor.", "Φέρε μου ένα ποτήρι νερό, παρακαλώ.", ["Φέρ' μου ένα ποτήρι νερό, παρακαλώ.", "Παρακαλώ, φέρε μου ένα ποτήρι νερό.", "Παρακαλώ, φέρ' μου ένα ποτήρι νερό.", "Φέρε μου, παρακαλώ, ένα ποτήρι νερό."], "*φέρε μου*: «traeme». Y «un vaso de agua» va sin «de»: *ένα ποτήρι νερό*."),
        ty(1, "Prohibilo: decí lo contrario con *μην*.", "Πες το.", "Μην το πεις.", ["Μην το πεις!"], "El pronombre pasa adelante y el verbo es el de *να*: *πες το* → *μην το πεις*."),
        ty(1, "Prohibilo: decí lo contrario con *μην*.", "Βάλε αλάτι.", "Μην βάλεις αλάτι.", ["Μην βάλεις αλάτι!"], "*βάλε* → *να βάλεις* → *μην βάλεις*. Delante de β vale también *μη βάλεις*."),
        fx(1, "Μην πες τίποτα στη Μαρία.", "πες", "πεις", "conjugacion", "Después de *μην* no va el imperativo: va la forma de *να*, *πεις*."),
        fx(1, "Δεν φύγεις ακόμα, παρακαλώ!", "Δεν", "Μην", "negacion", "La prohibición lleva *μην*, no *δεν*: *Μην φύγεις*."),
        di(1, "Πες μου τι θέλεις.", note="*πες* y *μου* son de una sílaba: sin acento. *θέλεις* con ει al final."),
        # parte 2 — γράφε, las recetas y los consejos (37-50)
        ch(2, "¿Una vez o seguido? Elegí.", "___ μου κάθε εβδομάδα! (γράφω)", "Γράφε", ["Γράφε", "Γράψε", "Γράφεις"], "*κάθε εβδομάδα*: se repite, así que va el imperativo de presente, *γράφε*. *γράψε* es para una vez."),
        ch(2, "¿Cuál es el imperativo de presente? (vos)", "μιλάω", "μίλα", ["μίλα", "μίλησε", "μιλάς"], "Los verbos en -άω hacen el imperativo de presente en -α: *μίλα*. *μίλησε* es el de una vez."),
        ch(2, "Elegí.", "Κόβω το κρέας με ___.", "το μαχαίρι", ["το μαχαίρι", "το κουτάλι", "το ποτήρι"], "Se corta con el cuchillo: *το μαχαίρι*. *το κουτάλι* es la cuchara y *το ποτήρι*, el vaso."),
        li(2, "πρόσεχε", ["πρόσεχε", "πρόσεξε", "προσέχει"], "*πρόσεχε*, con χ: el imperativo de presente, «tené cuidado» (siempre). *πρόσεξε*, con ξ, es el de una vez."),
        cz(2, "Completá con el imperativo de presente (εσύ): es un consejo para todos los meses.", "Κάθε μήνα ___ ένα βιβλίο. (διαβάζω)", "διάβαζε", note="*κάθε μήνα*: se repite. Imperativo de presente, con el acento en la antepenúltima: *διάβαζε*."),
        cz(2, "Completá la receta (εσείς, una sola vez).", "Μετά ___ το κρεμμύδι με ένα μαχαίρι. (κόβω)", "κόψτε", note="*κόβω* → *θα κόψω* → *κόψτε*. Muchas recetas escritas van con *εσείς*."),
        cz(2, "Completá la receta (εσύ, una sola vez).", "Στο τέλος ___ λίγο αλάτι και πιπέρι. (προσθέτω)", "πρόσθεσε", note="*προσθέτω* → *θα προσθέσω* → *πρόσθεσε*, con el acento en la antepenúltima."),
        tr(2, "Cortá el limón con el cuchillo.", "Κόψε το λεμόνι με το μαχαίρι.", ["Κόψε το λεμόνι με μαχαίρι.", "Κόψε το λεμόνι με ένα μαχαίρι.", "Με το μαχαίρι κόψε το λεμόνι."], "*κόβω* → *κόψε*. «Con» el cuchillo es *με* + acusativo."),
        tr(2, "Probá la torta. (a un amigo)", "Δοκίμασε την τούρτα.", ["Δοκίμασε την τούρτα!"], "*δοκιμάζω* → *θα δοκιμάσω* → *δοκίμασε*, con el acento en la antepenúltima."),
        tr(2, "No pongas ajo en la ensalada.", "Μην βάλεις σκόρδο στη σαλάτα.", ["Μην βάζεις σκόρδο στη σαλάτα.", "Μην βάλεις το σκόρδο στη σαλάτα.", "Στη σαλάτα μην βάλεις σκόρδο.", "Μην βάλεις σκόρδο μέσα στη σαλάτα."], "*μην* + *βάλεις* (la forma de *να βάλω*). El imperativo *βάλε* no se niega."),
        ty(2, "Pasá la receta a *εσείς*.", "Πάρε δύο αυγά και βάλε λίγο αλάτι.", "Πάρτε δύο αυγά και βάλτε λίγο αλάτι.", note="*πάρε* → *πάρτε*, *βάλε* → *βάλτε*: los dos cambian la -ε por -τε."),
        ty(2, "Pasá el consejo de *εσείς* a *εσύ*.", "Μιλάτε ελληνικά κάθε μέρα.", "Μίλα ελληνικά κάθε μέρα.", ["Μίλα ελληνικά κάθε μέρα!"], "Es un consejo para todos los días: imperativo de presente. *μιλάτε* → *μίλα*."),
        fx(2, "Παιδιά, κόψε τις ντομάτες.", "κόψε", "κόψτε", "conjugacion", "*παιδιά* son varios: *κόψτε*, con -τε."),
        di(2, "Κόψε το κρεμμύδι και πρόσθεσε αλάτι.", note="*κρεμμύδι* con dos μ y con υ; *πρόσθεσε* con el acento en la primera sílaba."),
        # lo que la lección explicaba y casi no se practicaba
        bl(7, ch(2, "Elegí la forma correcta.", "___ μου ένα ποτήρι νερό από την κουζίνα!", "Φέρε", ["Φέρε", "Πήγαινε", "Φόρα"], "Viene con el vaso → *φέρνω*, imperativo *φέρε*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Βρέχει και φεύγεις. ___ ομπρέλα μαζί σου!", "Πάρε", ["Πάρε", "Φέρε", "Πήγαινε"], "Se va con el paraguas → *παίρνω*, imperativo *πάρε*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Κάθε πρωί ___ τα παιδιά στο σχολείο.", "πηγαίνω", ["πηγαίνω", "φοράω", "πηγαίνει"], "Los llevás a un lugar → *πηγαίνω*, y sos vos: *-ω*.")),
        bl(7, cz(2, "Completá.", "Η Άννα ___ μια κόκκινη φούστα σήμερα. (lleva puesta)", "φοράει", ["φοράει", "φορά"], note="Llevar puesto → *φοράω*.")),
        bl(7, tr(2, "¡Traeme el libro!", "Φέρε μου το βιβλίο!", note="Viene con la cosa → *φέρε*.")),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Γνώθι σαυτόν",
            "tema": "filosofía",
            "grammar": "El imperativo (γνώρισε, μάθε) y la prohibición con μην",
            "text": (
                "Στους Δελφούς ήταν ο ναός του θεού Απόλλωνα. Στην είσοδο του ναού οι αρχαίοι Έλληνες έγραψαν δύο μικρές φράσεις. "
                "Σήμερα δεν έχουμε τις πέτρες, αλλά ξέρουμε τις φράσεις από τον Πλάτωνα και από τον Παυσανία.\n\n"
                "Η πρώτη φράση λέει: «Γνώθι σαυτόν». Στα σημερινά ελληνικά: «Γνώρισε τον εαυτό σου». "
                "Η δεύτερη λέει: «Μηδέν άγαν», δηλαδή «Τίποτα υπερβολικό»: μην φας πολύ, μην πιεις πολύ, μην μιλήσεις πολύ.\n\n"
                "Ποιος έγραψε τις φράσεις; Δεν ξέρουμε. Οι αρχαίοι είπαν: οι επτά σοφοί, ο Θαλής, ο Σόλων και άλλοι πέντε.\n\n"
                "Σε έναν διάλογο του Πλάτωνα, ο Κριτίας έχει μια ωραία ιδέα: το «Γνώθι σαυτόν» δεν είναι συμβουλή· είναι ο χαιρετισμός του θεού. "
                "Οι άνθρωποι λένε «γεια σου»· ο θεός λέει στον επισκέπτη: «Μάθε ποιος είσαι».\n\n"
                "Και ο Σωκράτης; Στον «Φαίδρο» του Πλάτωνα λέει, με λίγα λόγια: πρώτα θέλω να γνωρίσω τον εαυτό μου· "
                "δεν το έκανα ακόμα και δεν έχω χρόνο για άλλα πράγματα.\n\n"
                "2.500 χρόνια μετά, η συμβουλή είναι ακόμα καλή. Δοκίμασε!"
            ),
            "gloss": {
                "είσοδο": "entrada",
                "αρχαίοι": "antiguos",
                "φράσεις": "frases",
                "φράση": "frase",
                "πέτρες": "piedras",
                "σημερινά": "de hoy",
                "δεύτερη": "segunda",
                "δηλαδή": "es decir",
                "υπερβολικό": "en exceso, exagerado",
                "ποιος": "quién",
                "άλλοι": "otros",
                "άλλα": "otras",
                "διάλογο": "diálogo",
                "χαιρετισμός": "saludo",
                "επισκέπτη": "visitante",
                "λόγια": "palabras (με λίγα λόγια: en pocas palabras)",
                "σωκράτης": "Sócrates",
                "γνώθι": "conocé (griego antiguo)",
                "σαυτόν": "a vos mismo (griego antiguo)",
                "άγαν": "demasiado (griego antiguo)",
                "γνώρισε": "conocé (de γνωρίζω)",
                "γνωρίσω": "conocer (να γνωρίσω)",
                "πράγματα": "cosas",
            },
            "questions": [
                ["¿Cómo conocemos hoy las dos frases?", ["Porque las citan Platón y Pausanias", "Porque las piedras están en Delfos", "Porque Critias las copió en el templo"], "Porque las citan Platón y Pausanias"],
                ["Según los antiguos, ¿quién escribió las dos frases?", ["los siete sabios", "los sacerdotes del templo", "Platón y Pausanias"], "los siete sabios"],
                ["¿Qué dice Sócrates en el «Fedro», en pocas palabras?", ["Que todavía no se conoce a sí mismo", "Que ya se conoce bastante bien", "Que no quiere perder tiempo en eso"], "Que todavía no se conoce a sí mismo"],
            ],
            "vf": [
                ["Οι δύο φράσεις ήταν στον ναό του Απόλλωνα.", "σωστό"],
                ["Το «Μηδέν άγαν» λέει: φάε και πιες πολύ.", "λάθος", "μην φας πολύ, μην πιεις πολύ"],
                ["Ο Σωκράτης πήγε στους Δελφούς.", "δεν αναφέρεται"],
                ["Ο Παυσανίας γνώρισε τον Πλάτωνα.", "δεν αναφέρεται"],
                ["Ο ναός του Απόλλωνα είχε δύο εισόδους.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los imperativos y los verbos que van con μην", "targets": ["γνώρισε", "φας", "πιεις", "μιλήσεις", "μάθε", "δοκίμασε"]},
        },
        {
            "emoji": "🥗",
            "title": "Η χωριάτικη σαλάτα",
            "tema": "vida",
            "grammar": "Una receta en imperativo, con el pronombre detrás y μην",
            "text": (
                "Κάθε καλοκαίρι, σε κάθε ταβέρνα της Ελλάδας, υπάρχει μια χωριάτικη σαλάτα. Η συνταγή της γιαγιάς μου είναι απλή:\n\n"
                "«Πάρε δύο μεγάλες ντομάτες, ένα αγγούρι, ένα κρεμμύδι και μία πράσινη πιπεριά. "
                "Πλύνε τα λαχανικά και κόψ' τα σε μεγάλα κομμάτια, όχι μικρά! Βάλ' τα σε ένα μεγάλο πιάτο. "
                "Πρόσθεσε ελιές και λίγο αλάτι. Μετά βάλε τη φέτα πάνω στη σαλάτα, ένα μεγάλο κομμάτι: μην την κόψεις! "
                "Στο τέλος ρίξε λάδι και λίγη ρίγανη. Μην βάλεις μαρούλι, και πρόσεξε: μην ανακατέψεις τη σαλάτα στην κουζίνα. "
                "Φέρε τη σαλάτα στο τραπέζι έτσι και φάε με φρέσκο ψωμί.»\n\n"
                "Και μια συμβουλή του παππού μου: στο τέλος πάρε λίγο ψωμί και βάλ' το μέσα στο λάδι του πιάτου. Οι Έλληνες το αγαπάνε πολύ.\n\n"
                "Και μια μικρή ιστορία: η ντομάτα ήρθε από την Αμερική και έφτασε στην Ελλάδα μόλις τον 19ο αιώνα. "
                "Ο Σωκράτης και ο Πλάτων δεν έφαγαν ποτέ χωριάτικη! Καλή όρεξη!"
            ),
            "gloss": {
                "χωριάτικη": "de pueblo, campesina (de χωριό); la ensalada griega",
                "απλή": "simple",
                "αγγούρι": "pepino",
                "πιπεριά": "morrón, ají",
                "πλύνε": "lavá (de πλένω)",
                "κομμάτια": "pedazos",
                "κομμάτι": "pedazo",
                "ρίξε": "echá (de ρίχνω)",
                "λίγη": "un poco de",
                "ρίγανη": "orégano",
                "μαρούλι": "lechuga",
                "ιστορία": "historia",
                "μέσα": "adentro (μέσα σε: dentro de)",
                "μόλις": "recién, apenas",
                "αιώνα": "siglo",
                "όρεξη": "apetito (καλή όρεξη: buen provecho)",
            },
            "questions": [
                ["¿Cómo va el queso feta en esta receta?", ["Entero, arriba de todo", "Cortado en pedazos grandes", "Mezclado con el aceite"], "Entero, arriba de todo"],
                ["¿Qué dice la abuela que NO hay que hacer en la cocina?", ["Mezclar la ensalada", "Cortar los tomates", "Agregar las aceitunas"], "Mezclar la ensalada"],
                ["¿Qué consejo da el abuelo para el final?", ["Mojar pan en el aceite del plato", "Comer la feta con pan fresco", "Ponerle un poco más de aceite y sal"], "Mojar pan en el aceite del plato"],
            ],
            "vf": [
                ["Η γιαγιά λέει: κόψε τα λαχανικά σε μεγάλα κομμάτια.", "σωστό"],
                ["Ο παππούς δεν τρώει ποτέ κρεμμύδι.", "δεν αναφέρεται"],
                ["Η σαλάτα της γιαγιάς έχει μαρούλι.", "λάθος", "Μην βάλεις μαρούλι"],
                ["Οι αρχαίοι Έλληνες δεν είχαν ντομάτες.", "σωστό"],
                ["Ο παππούς αγοράζει το λάδι από έναν φίλο του.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los imperativos de la receta", "targets": ["πάρε", "πλύνε", "πρόσθεσε", "βάλε", "ρίξε", "πρόσεξε", "φέρε", "φάε"]},
        },
    ],
}
