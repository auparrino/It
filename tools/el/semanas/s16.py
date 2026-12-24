# -*- coding: utf-8 -*-
"""Semana 16 — Μου το έδωσε.  El objeto indirecto, los dos pronombres juntos, δικός μου y los verbos de dar."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

AOR = "Completá con el aoristo."
PRON = "Completá con el pronombre."

WEEK = {
    "week": 16,
    "title": "Μου το έδωσε",
    "level": "A2",
    "focus": "A quién le das, le decís o le mandás algo: *μου, σου, του, της* delante del verbo, o *σε* + acusativo si es un nombre. Y los dos pronombres juntos, en el mismo orden que «me lo dio»: *μου το έδωσε*.",
    "fare": "Hablar de regalos, fiestas y santos, prestar y devolver cosas, decir quién te dio qué y de quién es cada cosa.",
    "tema": "El objeto indirecto (genitivo débil y σε + acusativo), los dos pronombres juntos, δικός μου, y los aoristos έδωσα, έστειλα, έφερα, έδειξα",
    "keys": [
        "«A quién», con pronombre: **μου, σου, του, της, μας, σας, τους**, delante del verbo: *μου δίνει*, «me da».",
        "«A quién», con nombre: *σε* + acusativo: *Δίνω το βιβλίο στη Μαρία.* Sin repetir el pronombre.",
        "Los dos juntos: primero a quién, después qué: *μου το έδωσε*, *σου τα φέρνω*, *της το είπα*.",
        "Con *δεν*, *θα* y *να*, los pronombres quedan pegados al verbo: *δεν μου το είπε*, *θα σου το στείλω*, *θέλω να σου το δείξω*.",
        "De memoria: *δίνω → έδωσα*, *στέλνω → έστειλα*, *φέρνω → έφερα*, *δείχνω → έδειξα* (*να δώσω, να στείλω, να φέρω, να δείξω*).",
        "*δικός μου, δική μου, δικό μου* es «mío, mía»: concuerda con la cosa. Con un nombre va el genitivo: *είναι του Νίκου*.",
    ],
    "lesson": {
        "intro": "La semana 14 aprendiste a decir «lo veo», «la conozco». La 15, el genitivo: «la casa de María». Esta semana se juntan las dos cosas: para decir **a quién** le das algo, el griego usa el genitivo chiquito que ya conocés de *το βιβλίο μου*. Y después van los dos pronombres juntos, que salen en el mismo orden que en castellano.",
        "parts": [
            {"h": "A quién: μου, σου, του y στη Μαρία", "blocks": [0, 1, 2]},
            {"h": "Los dos juntos: μου το έδωσε", "blocks": [3, 4]},
            {"h": "De quién es; regalos, fiestas y deudas", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Μου, σου, του: a quién",
                "r": "Mirá estas dos: *το βιβλίο μου* (mi libro) y *μου δίνει το βιβλίο* (me da el libro). Es la misma palabrita. Detrás del sustantivo dice de quién es; **delante del verbo** dice **a quién**. Ya lo venís usando sin saberlo: *μου αρέσει* es, palabra por palabra, «me gusta».",
                "table": {"head": ["", "Pronombre", "Ejemplo", "En castellano"], "rows": [
                    ["εγώ", "μου", "μου δίνει", "me da"],
                    ["εσύ", "σου", "σου δίνει", "te da"],
                    ["αυτός", "του", "του δίνει", "le da (a él)"],
                    ["αυτή", "της", "της δίνει", "le da (a ella)"],
                    ["εμείς", "μας", "μας δίνει", "nos da"],
                    ["εσείς", "σας", "σας δίνει", "les da (a ustedes); le da (a usted)"],
                    ["αυτοί, αυτές, αυτά", "τους", "τους δίνει", "les da (a ellos, a ellas)"],
                ]},
                "ex": [
                    ["*Μου* δίνει το κλειδί.", "Me da la llave."],
                    ["Τι *σου* είπε ο Νίκος;", "¿Qué te dijo Nikos?"],
                    ["*Της* γράφω ένα μήνυμα.", "Le escribo un mensaje (a ella)."],
                    ["Δεν *τους* μιλάω.", "No les hablo."],
                    ["Θέλω να *του* πω κάτι.", "Quiero decirle algo (a él)."],
                ],
                "warn": "El «le» del castellano no dice si es él o ella. El griego sí: *του γράφω* (le escribo a él), *της γράφω* (le escribo a ella). Y no lo mezcles con los de la semana 14: *τον βλέπω* es «lo veo» (qué), *του μιλάω* es «le hablo» (a quién).",
                "tip": "Con *δεν*, *θα* y *να* el pronombre queda pegado al verbo, como en la semana 14: *δεν μου λέει*, *θα σου γράψω*, *να του πω*.",
                "more": ["Para un neutro en singular (*το παιδί*) el pronombre es *του*, como en el masculino: *Το παιδί πεινάει. Του δίνω ένα μήλο.*"],
                "q": [
                    q("¿Qué significa *σου γράφω*?", "te escribo", ["te escribo", "me escribís", "tu letra"],
                      why="*σου* delante del verbo es «a vos», y *γράφω*, «yo escribo»."),
                    q("«Le doy (a ella)» es…", "της δίνω", ["της δίνω", "του δίνω", "την δίνω"],
                      why="«A ella» es *της*; *την* es «la», la cosa que se da."),
                    q("¿Cómo se dice «no me habla»?", "δεν μου μιλάει", ["δεν μου μιλάει", "μου δεν μιλάει", "δεν μιλάει μου"],
                      why="El orden es *δεν*, pronombre y verbo: *δεν μου μιλάει*."),
                ],
            },
            {
                "h": "A María: σε + acusativo",
                "r": "Cuando «a quién» es un nombre o un sustantivo, va con **σε + acusativo**, igual que el lugar: *Δίνω το βιβλίο στη Μαρία.* Es el *στον / στην / στο* de la semana 6: el castellano hace lo mismo con su «a».",
                "table": {"head": ["Con el nombre", "Con el pronombre"], "rows": [
                    ["Δίνω το δώρο στον Νίκο.", "Του δίνω το δώρο."],
                    ["Δίνω το δώρο στη Μαρία.", "Της δίνω το δώρο."],
                    ["Δίνω το δώρο στο παιδί.", "Του δίνω το δώρο."],
                    ["Δίνω το δώρο στους φίλους μου.", "Τους δίνω το δώρο."],
                    ["Δίνω το δώρο στις φίλες μου.", "Τους δίνω το δώρο."],
                    ["Δίνω το δώρο στα παιδιά.", "Τους δίνω το δώρο."],
                ]},
                "ex": [
                    ["Έγραψα ένα γράμμα *στη γιαγιά μου*.", "Le escribí una carta a mi abuela."],
                    ["Τι θα πεις *στον πατέρα σου*;", "¿Qué le vas a decir a tu papá?"],
                    ["Η Ελένη μιλάει *στους καλεσμένους*.", "Eleni les habla a los invitados."],
                    ["Έγραψα *στην Άννα*, αλλά δεν *της* είπα τίποτα.", "Le escribí a Anna, pero no le dije nada."],
                ],
                "warn": "El castellano repite: «**le** di el libro **a María**». El griego elige uno: *Έδωσα το βιβλίο στη Μαρία* o *Της έδωσα το βιβλίο*. Lo normal es no armar *Της έδωσα το βιβλίο στη Μαρία*: a veces se oye, con una pausa antes de *στη Μαρία*, pero vos elegí uno.",
                "tip": "En plural hay un solo pronombre para ellos, ellas y los neutros: *τους*. *Τους γράφω* puede ser a mis amigos, a mis amigas o a los chicos.",
                "more": ["También vas a oír el nombre en genitivo, sin *σε*: *Έδωσα της Μαρίας το βιβλίο.* Quiere decir lo mismo, pero es menos común. Vos usá *στη Μαρία*."],
                "q": [
                    q("«Le escribo a Nikos» es *Γράφω…*", "στον Νίκο", ["στον Νίκο", "ο Νίκος", "τον Νίκο"],
                      why="El que recibe va con *σε*: *σε + τον* es *στον Νίκο*."),
                    q("*Δίνω το δώρο στις φίλες μου.* Con pronombre: *… δίνω το δώρο.*", "Τους", ["Τους", "Τις", "Της"],
                      why="«A ellas» también es *τους*; *τις* es «las», las cosas."),
                    q("¿Cuál está bien?", "Έδωσα το βιβλίο στη Μαρία.", ["Έδωσα το βιβλίο στη Μαρία.", "Της έδωσα το βιβλίο στη Μαρία.", "Έδωσα το βιβλίο τη Μαρία."],
                      why="O *στη Μαρία* o *της*, no los dos juntos como en castellano."),
                ],
            },
            {
                "h": "Los verbos de dar: έδωσα, έστειλα, έφερα, έδειξα",
                "r": "Los cuatro verbos que más piden un «a quién» tienen el aoristo irregular: *δίνω → έδωσα*, *στέλνω → έστειλα*, *φέρνω → έφερα*, *δείχνω → έδειξα*. Las terminaciones son las de siempre y el aumento *έ-* se cae en «nosotros» y «ustedes»: *δώσαμε*. Con *να* y *θα*, el mismo tema: *να δώσω, να στείλω, να φέρω, να δείξω*.",
                "table": {"head": ["Presente", "Aoristo (yo)", "Nosotros", "Con να / θα", "Castellano"], "rows": [
                    ["δίνω", "έδωσα", "δώσαμε", "να δώσω", "dar"],
                    ["στέλνω", "έστειλα", "στείλαμε", "να στείλω", "mandar"],
                    ["φέρνω", "έφερα", "φέραμε", "να φέρω", "traer"],
                    ["δείχνω", "έδειξα", "δείξαμε", "να δείξω", "mostrar"],
                    ["δανείζω", "δάνεισα", "δανείσαμε", "να δανείσω", "prestar"],
                    ["χαρίζω", "χάρισα", "χαρίσαμε", "να χαρίσω", "regalar"],
                    ["επιστρέφω", "επέστρεψα", "επιστρέψαμε", "να επιστρέψω", "devolver; volver"],
                ]},
                "ex": [
                    ["Ο Κώστας μου *έδωσε* τον αριθμό του.", "Kostas me dio su número."],
                    ["Σου *έστειλα* ένα μήνυμα χθες.", "Te mandé un mensaje ayer."],
                    ["Τι να *φέρω* στο πάρτι;", "¿Qué llevo a la fiesta?"],
                    ["Θα σας *δείξω* το σπίτι.", "Les voy a mostrar la casa."],
                    ["Της *δάνεισα* το αυτοκίνητό μου και δεν το *επέστρεψε* ακόμα.", "Le presté mi auto y todavía no lo devolvió."],
                ],
                "warn": "*στέλνω* y *φέρνω* pierden la ν en el pasado: *έστειλα*, *έφερα*. Y *επιστρέφω* lleva el aumento **adentro**: *επέστρεψα*. Es *επι-* + *στρέφω*, y la *έ-* va pegada al verbo de verdad. En *επιστρέψαμε* se cae, como la *έ-* de *δώσαμε*.",
                "tip": "Los cuatro viven en el castellano. De *δίνω* salen «dosis» y «antídoto». De *στέλνω*, «apóstol» (el enviado) y «epístola». De *φέρνω*, «semáforo» (el que lleva la señal). De *δείχνω*, «paradigma» (lo que se muestra al lado).",
                "more": ["*φέρνω* es traer y también llevar a donde está el otro: *Τι να φέρω στο πάρτι;* es «¿qué llevo a la fiesta?»."],
                "q": [
                    q("¿Cuál es el aoristo de *δίνω* (yo)?", "έδωσα", ["έδωσα", "έδωσε", "δώσω"],
                      why="*-α* es «yo»: *έδωσα*; *έδωσε* es «él dio» y *δώσω* va con *να* o *θα*."),
                    q("«Mandamos» (ayer) es…", "στείλαμε", ["στείλαμε", "έστειλαν", "στέλνουμε"],
                      why="*στείλαμε* ya tiene tres sílabas y no lleva *έ-*; *στέλνουμε* es presente."),
                    q("¿Cómo se dice «devolví»?", "επέστρεψα", ["επέστρεψα", "επιστρέφω", "επιστρέψω"],
                      why="*Επιστρέφω* guarda el aumento en el medio: *επ-έ-στρεψα*. *Επιστρέψω* va con *να* o *θα*."),
                ],
            },
            {
                "h": "Μου το έδωσε: los dos pronombres",
                "r": "Cuando van los dos pronombres, primero **a quién** (*μου, σου, του, της…*) y después **qué** (*το, την, τον, τα…*), los dos delante del verbo: *Μου το έδωσε.* Es el orden de «me lo dio»: acá el castellano te lo regala.",
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["μου το δίνει", "me lo da"],
                    ["σου το δίνω", "te lo doy"],
                    ["του το δίνω", "se lo doy (a él)"],
                    ["της το δίνω", "se lo doy (a ella)"],
                    ["μας το δίνει", "nos lo da"],
                    ["σας το δίνω", "se lo doy (a ustedes, a usted)"],
                    ["τους το δίνω", "se lo doy (a ellos, a ellas)"],
                ]},
                "ex": [
                    ["Το βιβλίο; *Μου το* έδωσε η Άννα.", "¿El libro? Me lo dio Anna."],
                    ["Τα κλειδιά; *Σου τα* έφερα χθες.", "¿Las llaves? Te las traje ayer."],
                    ["Δεν *του το* είπα.", "No se lo dije (a él)."],
                    ["Θα *σας τα* στείλω αύριο.", "Se los mando mañana (a ustedes)."],
                    ["Μπορείς να *μου το* δείξεις;", "¿Me lo podés mostrar?"],
                ],
                "warn": "En castellano «le» se vuelve «se» delante de «lo» y ya no sabés a quién: «se lo di». El griego no cambia nada: *του το έδωσα* (a él), *της το έδωσα* (a ella), *τους το έδωσα* (a ellos). Y con *να* y *θα* los pronombres no se cuelgan del verbo como en «quiero mostrártelo»: *θέλω να σου το δείξω*.",
                "tip": "El orden completo: *δεν / θα / να* + a quién + qué + verbo. *Δεν μου το είπε. Θα σου το δώσω.* Entre los pronombres y el verbo no entra nada.",
                "q": [
                    q("¿Qué significa *σου το έδωσα*?", "te lo di", ["te lo di", "me lo diste", "se lo di"],
                      why="Primero a quién, *σου*, y después qué, *το*; *έδωσα* es «yo di»."),
                    q("«Se lo dije (a ella)» es…", "της το είπα", ["της το είπα", "το της είπα", "την το είπα"],
                      why="Primero a quién, *της*, y después qué, *το*: *της το είπα*."),
                    q("«Te lo voy a mandar» es…", "θα σου το στείλω", ["θα σου το στείλω", "σου το θα στείλω", "θα το σου στείλω"],
                      why="*θα* va primero, y los dos pronombres pegados al verbo: a quién y qué."),
                ],
            },
            {
                "h": "¿Lo, la, los? El género de la cosa",
                "r": "El segundo pronombre copia el género y el número de la **cosa**, con las formas de la semana 14: *το δώρο* → *μου το έδωσε*; *την κάρτα* → *μου την έδωσε*; *τα λουλούδια* → *μου τα έδωσε*. El género es el de la palabra griega, no el de la castellana.",
                "table": {"head": ["La cosa", "«me lo, me la…»", "Ejemplo"], "rows": [
                    ["το δώρο", "μου το", "Μου το έφερε ο Πέτρος."],
                    ["την κάρτα", "μου την", "Μου την έστειλε η Ελένη."],
                    ["τον χάρτη", "μου τον", "Μου τον έδωσε ο Κώστας."],
                    ["τα λουλούδια", "μου τα", "Μου τα χάρισε η Μαρία."],
                    ["τις φωτογραφίες", "μου τις", "Μου τις έδειξε η Άννα."],
                    ["τους αριθμούς", "μου τους", "Μου τους είπε ο Νίκος."],
                ]},
                "ex": [
                    ["Η τούρτα; *Της την* έφερε η μητέρα της.", "¿La torta? Se la trajo su mamá."],
                    ["Τα λεφτά; Θα *σου τα* επιστρέψω αύριο.", "¿La plata? Te la devuelvo mañana."],
                    ["Ο λογαριασμός; *Μας τον* έφερε ο σερβιτόρος.", "¿La cuenta? Nos la trajo el mozo."],
                    ["Το γράμμα; *Τους το* έστειλα προχθές.", "¿La carta? Se la mandé anteayer (a ellos)."],
                ],
                "warn": "Acá manda el griego: «la llave» es *το κλειδί*, entonces «me la dio» es *μου το έδωσε*, con *το*. Lo mismo con *το γράμμα* (la carta) y *το λουλούδι* (la flor). Al revés: «el mapa» es *ο χάρτης* → *μου τον έδωσε*; «la cuenta» es *ο λογαριασμός* → *μας τον έφερε*.",
                "tip": "*τους* puede ser las dos cosas: «a ellos» (*τους το έδωσα*, se lo di) o «los» (*μου τους έδωσε*, me los dio). El lugar lo dice: el primero es a quién.",
                "more": ["Dos *μου* seguidos no son un error: *Ο φίλος μου μου το έδωσε.* El primero es «mi» (va con *ο φίλος*) y el segundo es «me» (va con el verbo)."],
                "q": [
                    q("*Τα κλειδιά;* – «Te las di ayer.»", "Σου τα έδωσα χθες.", ["Σου τα έδωσα χθες.", "Σου τις έδωσα χθες.", "Σου το έδωσα χθες."],
                      why="*τα κλειδιά* es neutro plural: «las» es *τα*."),
                    q("*Η κάρτα;* – «Me la mandó Anna.»", "Μου την έστειλε η Άννα.", ["Μου την έστειλε η Άννα.", "Μου το έστειλε η Άννα.", "Μου της έστειλε η Άννα."],
                      why="*η κάρτα* es femenina y es lo mandado: *την*; *της* sería «a ella»."),
                    q("En *Μου τους έδωσε*, ¿qué es *τους*?", "«los»: lo que me dio", ["«los»: lo que me dio", "«a ellos»", "«de ellos»"],
                      why="A quién ya está dicho, *μου*; el segundo es la cosa: *τους*, «los»."),
                ],
            },
            {
                "h": "Δικός μου: mío, tuyo, suyo",
                "r": "«Es mío» se dice con *δικός* + *μου, σου, του…*: *Το βιβλίο είναι δικό μου.* *δικός* es un adjetivo como *καλός* y concuerda con la **cosa**; el pronombre dice quién es el dueño. Si el dueño va con su nombre, alcanza el genitivo de la semana 15: *Είναι του Νίκου.*",
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["Singular", "δικός μου", "δική μου", "δικό μου"],
                    ["Plural", "δικοί μου", "δικές μου", "δικά μου"],
                ]},
                "ex": [
                    ["Αυτό το κινητό είναι *δικό σου*; – Όχι, είναι *του Νίκου*.", "¿Este celular es tuyo? – No, es de Nikos."],
                    ["Η τσάντα είναι *δική μου*.", "La cartera es mía."],
                    ["Τίνος είναι τα γυαλιά; – Είναι *δικά της*.", "¿De quién son los anteojos? – Son de ella."],
                    ["Το *δικό μου* σπίτι είναι μικρό. Το *δικό σας* είναι μεγάλο.", "Mi casa es chica. La de ustedes es grande."],
                    ["Ο Πέτρος έχει *δικό του* αυτοκίνητο.", "Petros tiene auto propio."],
                ],
                "warn": "*δικός* mira a la cosa y *μου / σου / του* al dueño: *η τσάντα είναι δική του* (la cartera es de él), no *δικός του*. Y donde el castellano dice «suyo» para todos, el griego separa: *δικό του* (de él), *δικό της* (de ella), *δικό τους* (de ellos).",
                "tip": "Con artículo es «el mío, la tuya»: *Το σπίτι μου είναι μικρό. Και το δικό σου;* Y sirve para remarcar: *το δικό μου σπίτι*, «mi casa (la mía, no otra)».",
                "q": [
                    q("«La cartera es mía» es *Η τσάντα είναι…*", "δική μου", ["δική μου", "δικό μου", "δικός μου"],
                      why="*δική* concuerda con la cartera, *η τσάντα*; el dueño lo dice *μου*."),
                    q("*Τα λεφτά είναι δικά της* quiere decir…", "la plata es de ella", ["la plata es de ella", "la plata es de él", "la plata es mía"],
                      why="El dueño lo dice *της*, «de ella»; *δικά* solo concuerda con *τα λεφτά*."),
                    q("*Είναι δικό σου;* – «No, es de María.»", "Όχι, είναι της Μαρίας.", ["Όχι, είναι της Μαρίας.", "Όχι, είναι η Μαρία.", "Όχι, είναι στη Μαρία."],
                      why="«De María» es genitivo: *της Μαρίας*."),
                ],
            },
            {
                "h": "Regalos, fiestas y deudas",
                "r": "*η γιορτή* es la fiesta y también **el santo**: el día del santo del que llevás el nombre. En Grecia el santo se festeja tanto como el cumpleaños: ese día te dicen *Χρόνια πολλά!* («muchos años», sirve también para el cumpleaños), te llaman y te traen un regalo o algo dulce. Con *εύχομαι* deseás: *Σου εύχομαι χρόνια πολλά.* Con *χρωστάω* debés: *Σου χρωστάω δέκα ευρώ.* Y «para» alguien es *για* + acusativo: *ένα δώρο για τη Μαρία*.",
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Χρόνια πολλά!", "¡Feliz cumpleaños! ¡Feliz santo!"],
                    ["Έχω γιορτή. / Έχω γενέθλια.", "Es mi santo. / Es mi cumpleaños."],
                    ["Σου εύχομαι χρόνια πολλά.", "Te deseo muchos años."],
                    ["Τι δώρο θα της πάρουμε;", "¿Qué regalo le compramos?"],
                    ["ένα δώρο για τη Μαρία", "un regalo para María"],
                    ["Μου δανείζεις το βιβλίο σου;", "¿Me prestás tu libro?"],
                    ["Σου χρωστάω δέκα ευρώ.", "Te debo diez euros."],
                    ["Θα σου τα επιστρέψω αύριο.", "Te los devuelvo mañana."],
                ]},
                "ex": [
                    ["Σήμερα *έχει γιορτή* ο Γιώργος. Θα του πάρουμε ένα δώρο.", "Hoy es el santo de Yorgos. Le vamos a comprar un regalo."],
                    ["Η Μαρία έφερε μια *τούρτα* με *κεριά* για τα γενέθλια του Πέτρου.", "María trajo una torta con velitas para el cumpleaños de Petros."],
                    ["Μου *χρωστάς* είκοσι ευρώ. – *Βέβαια!* Θα σου τα δώσω αύριο.", "Me debés veinte euros. – ¡Claro! Te los doy mañana."],
                    ["Τα *λεφτά* είναι *δικά μου*.", "La plata es mía."],
                    ["Θα σου γράψω *ξανά* αύριο.", "Te escribo de nuevo mañana."],
                ],
                "warn": "«La plata» es singular en castellano y plural neutro en griego: *τα λεφτά*, *τα χρήματα*. Por eso «es mía» es *είναι δικά μου* y «te la devuelvo» es *θα σου τα επιστρέψω*, con *τα*. Y *το χρέος* (la deuda) es neutro aunque termine en *-ος*; su plural, *τα χρέη*, por ahora solo para reconocer.",
                "tip": "*δώρο* está en Teodoro y Dorotea (*Θεόδωρος, Δωροθέα*): «regalo de dios». *χαρίζω* viene de *χάρη*, «gracia», como «carisma» y como *ευχαριστώ*. Y *νόμος* está en «autonomía» (darse la propia ley), «economía» y «astronomía».",
                "more": [
                    "*τα λεφτά* es la palabra de todos los días, como «la plata»; *τα χρήματα* es más neutra, como «el dinero».",
                    "*χρωστάω* va como *μιλάω*: *χρωστάω, χρωστάς, χρωστάει, χρωστάμε, χρωστάτε, χρωστάνε*. *εύχομαι* va como *έρχομαι*: *εύχομαι, εύχεσαι, εύχεται…*",
                ],
                "q": [
                    q("Es el santo de tu amiga. ¿Qué le decís?", "Χρόνια πολλά!", ["Χρόνια πολλά!", "Καλό ταξίδι!", "Χαίρω πολύ!"],
                      why="*Χρόνια πολλά!* es «muchos años»: sirve para el santo, el cumpleaños y las fiestas."),
                    q("«Me debés diez euros» es…", "Μου χρωστάς δέκα ευρώ.", ["Μου χρωστάς δέκα ευρώ.", "Σου χρωστάω δέκα ευρώ.", "Μου δανείζεις δέκα ευρώ."],
                      why="*-άς* es «vos» y *μου*, «a mí»: vos me debés; *δανείζω* es prestar."),
                    q("«La plata es mía» es *Τα λεφτά είναι…*", "δικά μου", ["δικά μου", "δική μου", "δικό μου"],
                      why="La plata es neutro plural, *τα λεφτά*: *δικά μου*."),
                ],
            },
        ],
    },
    "vocab": [
        ["δίνω", "dar", "Σου δίνω το κλειδί."],
        ["στέλνω", "mandar", "Στέλνω ένα μήνυμα στην Άννα."],
        ["φέρνω", "traer", "Ο σερβιτόρος φέρνει τον λογαριασμό."],
        ["δείχνω", "mostrar", "Μου δείχνει τον δρόμο."],
        ["δανείζω", "prestar", "Μου δανείζεις το βιβλίο σου;"],
        ["επιστρέφω", "devolver; volver", "Θα σου το επιστρέψω αύριο."],
        ["χρωστάω", "deber (plata o un favor)", "Σου χρωστάω δέκα ευρώ."],
        ["χαρίζω", "regalar", "Της χάρισα ένα βιβλίο."],
        ["εύχομαι", "desear, augurar", "Σου εύχομαι χρόνια πολλά!"],
        ["το δώρο", "el regalo", "Το δώρο είναι για τη Μαρία."],
        ["η γιορτή", "la fiesta; el santo", "Σήμερα έχω γιορτή."],
        ["η κάρτα", "la tarjeta", "Έγραψα μια κάρτα στη γιαγιά μου."],
        ["το γράμμα", "la carta; la letra", "Έστειλα ένα γράμμα στον Πέτρο."],
        ["το λουλούδι", "la flor", "Της έφερα λουλούδια."],
        ["η τούρτα", "la torta", "Η τούρτα είναι πολύ ωραία."],
        ["το κερί", "la vela", "Η τούρτα έχει δέκα κεριά."],
        ["τα χρήματα", "el dinero", "Δεν έχω χρήματα μαζί μου."],
        ["τα λεφτά", "la plata", "Τα λεφτά είναι στην τσάντα."],
        ["το χρέος", "la deuda", "Έχει ένα μεγάλο χρέος στην τράπεζα."],
        ["ο νόμος", "la ley", "Ο νόμος της πόλης είναι δίκαιος."],
        ["πλούσιος", "rico", "Δεν είναι πλούσιος, αλλά έχει φίλους."],
        ["φτωχός", "pobre", "Η οικογένειά του ήταν φτωχή."],
        ["ελεύθερος", "libre", "Είσαι ελεύθερος το βράδυ;"],
        ["ο δούλος", "el esclavo", "Ο δούλος δεν ήταν ελεύθερος άνθρωπος."],
        ["δικός", "propio; mío, tuyo, suyo", "Το βιβλίο είναι δικό μου."],
        ["δίκαιος", "justo", "Δεν είναι δίκαιο!"],
        ["ο καλεσμένος", "el invitado", "Οι καλεσμένοι έφεραν δώρα."],
        ["ξανά", "de nuevo", "Θα σου γράψω ξανά αύριο."],
        ["βέβαια", "claro, por supuesto", "Θα έρθεις στο πάρτι; – Βέβαια!"],
    ],
    "can": [
        ("Decir a quién le das, le decís o le mandás algo, con μου, σου, του o con στον / στη", [13, 14, 15]),
        ("Contar quién te dio, te mandó o te trajo algo, con los verbos de dar en pasado", [10, 11, 17]),
        ("Usar los dos pronombres juntos: μου το, σου τα, της το", [29, 30, 31, 32]),
        ("Decir de quién es algo con δικός μου y hablar de regalos, santos y deudas", [44, 45, 46, 47]),
    ],
    "items": [
        # parte 0 — a quién: μου, σου, του; στη Μαρία; los verbos de dar (1-17)
        ch(0, "¿Qué significa?", "Μου δίνει το κλειδί.", "Me da la llave.", ["Me da la llave.", "Le doy la llave.", "Es mi llave."], "*μου* delante del verbo es «me»: a quién. «Mi llave» sería *το κλειδί μου*, con *μου* detrás."),
        ch(0, "Elegí el pronombre.", "Η Μαρία έχει γενέθλια. ___ γράφω ένα μήνυμα.", "Της", ["Της", "Του", "Την"], "«Le escribo» a ella: *της*. El castellano no distingue («le»); el griego sí. *την* sería «la» (qué), no «a quién»."),
        ch(0, "Elegí el pronombre.", "Ο Νίκος; Δεν ___ μιλάω.", "του", ["του", "της", "σου"], "A él: *του μιλάω*. *της* sería a ella y *σου*, a vos."),
        ch(0, "¿Dónde va el pronombre? «No me dice nada.»", "Δεν ___ τίποτα.", "μου λέει", ["μου λέει", "λέει μου", "λέει εγώ"], "Como en castellano, el pronombre va delante del verbo y *δεν* delante de todo: *δεν μου λέει*."),
        ch(0, "Con el nombre: ¿cómo sigue?", "Έδωσα το βιβλίο ___.", "στη Μαρία", ["στη Μαρία", "η Μαρία", "με Μαρία"], "«A María» es *σε* + acusativo: *στη Μαρία*. El nominativo *η Μαρία* sería quien da, no quien recibe."),
        ch(0, "¿Cuál es el aoristo?", "στέλνω (εγώ, χθες)", "έστειλα", ["έστειλα", "στέλνω", "στείλω"], "*στέλνω* pierde la ν y cambia la vocal: *έστειλα*, con ει. *στείλω* es el tema de *να* y *θα*."),
        li(0, "έδωσα", ["έδωσα", "έδειξα", "έδωσε"], "*έδωσα*: di. *έδειξα* es «mostré», y *έδωσε*, con -ε, es «él, ella dio»."),
        cz(0, PRON, "Ο Γιώργος έχει γιορτή και ___ στέλνω μια κάρτα. (a él)", "του", note="«Le mando» a él: *του*. Va delante del verbo, como el «le» castellano."),
        cz(0, PRON, "Παιδιά, τι ___ είπε η μητέρα σας; (a ustedes)", "σας", note="«¿Qué les dijo?»: a ustedes, *σας*. Es la misma forma que el posesivo de *η μητέρα σας*: el lugar dice cuál es cuál."),
        cz(0, AOR, "Χθες η Ελένη μου ___ τις φωτογραφίες από το ταξίδι. (δείχνω)", "έδειξε", note="*δείχνω* → *έδειξα*, con ξ; «ella»: *έδειξε*."),
        cz(0, AOR, "Προχθές ___ ένα γράμμα στη γιαγιά μας. (στέλνω, εμείς)", "στείλαμε", note="*έστειλα*, pero en «nosotros» el aumento se cae: *στείλαμε*. Y «a la abuela» va con *σε*: *στη γιαγιά*."),
        cz(0, "Completá con el tema (el de *να* y *θα*).", "Τι να ___ στο πάρτι; (φέρνω, εγώ)", "φέρω", note="*φέρνω* → *να φέρω*, sin ν. En castellano decís «¿qué llevo?»; en griego, *να* + el tema."),
        tr(0, "Te escribo un mensaje.", "Σου γράφω ένα μήνυμα.", ["Εγώ σου γράφω ένα μήνυμα.", "Σου γράφω μήνυμα."], "«Te» = *σου*, delante del verbo. *το μήνυμα* es neutro: *ένα μήνυμα*."),
        tr(0, "Le di las llaves a Nikos.", "Έδωσα τα κλειδιά στον Νίκο.", ["Του Νίκου του έδωσα τα κλειδιά.", "Έδωσα στον Νίκο τα κλειδιά.", "Στον Νίκο έδωσα τα κλειδιά.", "Εγώ έδωσα τα κλειδιά στον Νίκο."], "El castellano repite («le… a Nikos»); el griego no: con el nombre alcanza *στον Νίκο*. *δίνω* → *έδωσα*, con ω."),
        tr(0, "¿Qué te dijo María?", "Τι σου είπε η Μαρία;", ["Η Μαρία τι σου είπε;"], "*σου είπε*: «te dijo». El sujeto con su artículo: *η Μαρία*. Y la pregunta termina en «;»."),
        fx(0, "Χθες έγραψα ένα μήνυμα την Άννα.", "την", "στην", "preposicion", "«A Anna» es a quién: lleva *σε*, *στην Άννα*. *την Άννα* sola sería el objeto directo («la vi a Anna»)."),
        di(0, "Τι σου έφερε ο Πέτρος;", note="*έφερε*, de *φέρνω*, sin ν en el pasado; y la pregunta con «;»."),
        # parte 1 — los dos juntos: μου το έδωσε (18-35)
        ch(1, "¿Qué significa?", "Μου το έδωσε η Άννα.", "Me lo dio Anna.", ["Me lo dio Anna.", "Se lo di a Anna.", "Te lo dio Anna."], "*μου το*: «me lo», en el mismo orden que el castellano. *η Άννα*, en nominativo, es quien lo dio."),
        ch(1, "Elegí el orden. «Te lo mando mañana.»", "___ αύριο.", "Θα σου το στείλω", ["Θα σου το στείλω", "Θα το σου στείλω", "Σου το θα στείλω"], "*θα* + a quién + qué + verbo: *θα σου το στείλω*. Primero a quién, como en «te lo»."),
        ch(1, "¿Lo, la o los?", "Τα λουλούδια; Μου ___ χάρισε η Ελένη.", "τα", ["τα", "το", "τις"], "*τα λουλούδια* es neutro plural: *τα*. «Las flores» es femenino en castellano, pero acá manda el griego."),
        ch(1, "¿Lo, la o los?", "Η κάρτα; Σου ___ έστειλα χθες.", "την", ["την", "το", "της"], "*η κάρτα* es femenino: *την*. *της* sería «a ella», no «la»."),
        ch(1, "«Se lo dije (a ella).»", "___ είπα.", "Της το", ["Της το", "Το της", "Την το"], "El «se» castellano no dice a quién; el griego sí: *της το είπα*. Primero a quién (*της*, genitivo), después qué (*το*)."),
        li(1, "σου το είπα", ["σου το είπα", "του το είπα", "μου το είπε"], "*σου το είπα*: te lo dije. Con τ, *του το είπα* sería «se lo dije a él»."),
        ch(1, "El género es el del griego.", "Το κλειδί; ___ έδωσα στον Κώστα.", "Το", ["Το", "Την", "Τον"], "«La llave» es femenino en castellano, pero *το κλειδί* es neutro: *το έδωσα*."),
        cz(1, "Completá con el pronombre de la cosa.", "Το βιβλίο; Σου ___ έφερα προχθές.", "το", note="*το βιβλίο*, neutro → *το*. Va después de *σου*: a quién, qué."),
        cz(1, "Completá con el pronombre de la cosa.", "Οι φωτογραφίες; Θα μας ___ δείξει η Άννα αύριο.", "τις", note="*οι φωτογραφίες*, femenino plural → *τις*. Con *θα*, los dos pronombres quedan pegados al verbo."),
        cz(1, "Completá con el pronombre de «a quién».", "Η Κατερίνα θέλει το βιβλίο της. Θα ___ το επιστρέψω αύριο. (a ella)", "της", note="«Se lo devuelvo» a ella: *της το*. El «se» castellano acá es *της*."),
        cz(1, "Completá con los dos pronombres.", "Έχω τον αριθμό του Νίκου: χθες ___ έδωσε η Ελένη. (a mí)", "μου τον", note="*ο αριθμός* es masculino → *τον*; a mí → *μου*. Primero a quién: *μου τον έδωσε*."),
        tr(1, "Te lo doy mañana. (el libro)", "Θα σου το δώσω αύριο.", ["Αύριο θα σου το δώσω.", "Σου το δίνω αύριο.", "Αύριο σου το δίνω.", "Εγώ θα σου το δώσω αύριο."], "El castellano promete en presente («te lo doy mañana»); en griego lo natural es *θα*: *θα σου το δώσω*."),
        tr(1, "Me la mandó Eleni. (la tarjeta)", "Μου την έστειλε η Ελένη.", ["Η Ελένη μου την έστειλε."], "*η κάρτα* → *την*; *στέλνω* → *έστειλε*. El sujeto puede ir al final."),
        tr(1, "No se lo dije. (a él; «lo»: eso)", "Δεν του το είπα.", ["Εγώ δεν του το είπα."], "*δεν* + a quién + qué + verbo. El «se» es *του* porque es a él."),
        ty(1, "Contestá que sí, cambiando *τα κλειδιά* y *στη Μαρία* por pronombres.", "Έδωσες τα κλειδιά στη Μαρία;", "Ναι, της τα έδωσα.", ["Της τα έδωσα.", "Ναι, εγώ της τα έδωσα."], "*στη Μαρία* → *της*; *τα κλειδιά* → *τα*. En castellano «se las di»; en griego, *της τα έδωσα*."),
        ty(1, "Escribí la oración de nuevo, con el pronombre en lugar de *το δώρο*.", "Ο Πέτρος μου έφερε το δώρο.", "Ο Πέτρος μου το έφερε.", ["Μου το έφερε ο Πέτρος."], "*το δώρο* → *το*, y pasa delante del verbo, después de *μου*: «me lo trajo»."),
        fx(1, "Θα το σου δείξω αύριο.", "το σου", "σου το", "orden", "Primero a quién y después qué, como en «te lo»: *θα σου το δείξω*."),
        di(1, "Δεν μου το είπε.", note="Tres palabritas sin acento delante del verbo: *δεν*, *μου*, *το*. Y *είπε* con ει."),
        # parte 2 — δικός μου; regalos, fiestas y deudas (36-50)
        ch(2, "Elegí la forma de *δικός*.", "Η τσάντα είναι ___ μου.", "δική", ["δική", "δικός", "δικό"], "*δικός* concuerda con la cosa: *η τσάντα* es femenino → *δική μου*. No importa si el dueño es varón o mujer."),
        ch(2, "Elegí la forma de *δικός*.", "Τα λεφτά είναι ___ του.", "δικά", ["δικά", "δική", "δικό"], "«La plata» es singular en castellano; *τα λεφτά* es neutro plural: *δικά του*."),
        li(2, "γιορτή", ["γιορτή", "γιατί", "γιαγιά"], "*γιορτή*: la fiesta y el santo. El acento va al final."),
        ch(2, "¿Qué le decís?", "Σήμερα έχει γιορτή η Άννα.", "Χρόνια πολλά!", ["Χρόνια πολλά!", "Καλό ταξίδι!", "Χαίρω πολύ!"], "*Χρόνια πολλά!*, «muchos años»: sirve para el santo y para el cumpleaños."),
        ch(2, "Elegí.", "– Είναι δικό σου αυτό το βιβλίο; – Όχι, είναι ___.", "του Νίκου", ["του Νίκου", "ο Νίκος", "στον Νίκο"], "Con el nombre del dueño va el genitivo de la semana 15: *του Νίκου*, «de Nikos»."),
        cz(2, "Completá con la forma de *δικός*.", "Αυτά τα γυαλιά είναι ___ σου;", "δικά", note="*τα γυαλιά* es neutro plural: *δικά σου*."),
        cz(2, "Completá con el verbo en presente.", "Κώστα, μου ___ πενήντα ευρώ! (χρωστάω, εσύ)", "χρωστάς", note="*χρωστάω* va como *μιλάω*: «vos», *χρωστάς*. Y a quién le debés va delante: *μου χρωστάς*."),
        cz(2, AOR, "Η Άννα μου ___ το βιβλίο της πριν από έναν μήνα. (δανείζω)", "δάνεισε", note="*δανείζω* → *δάνεισα*, regular: el acento sube a la antepenúltima. «Ella»: *δάνεισε*."),
        tr(2, "La cartera es mía.", "Η τσάντα είναι δική μου.", ["Είναι δική μου η τσάντα.", "Η τσάντα είναι η δική μου."], "«Mía» = *δική μου*: *δική* por *η τσάντα*, *μου* por el dueño."),
        tr(2, "Te debo diez euros.", "Σου χρωστάω δέκα ευρώ.", ["Σου χρωστώ δέκα ευρώ.", "Εγώ σου χρωστάω δέκα ευρώ."], "*χρωστάω* pide a quién, como «deber»: *σου χρωστάω*. *ευρώ* no cambia en plural."),
        tr(2, "Te la devuelvo mañana. (la plata: τα λεφτά)", "Θα σου τα επιστρέψω αύριο.", ["Θα σου τα δώσω πίσω αύριο.", "Θα σου τα γυρίσω αύριο.", "Αύριο θα σου τα επιστρέψω.", "Εγώ θα σου τα επιστρέψω αύριο.", "Σου τα επιστρέφω αύριο.", "Αύριο σου τα επιστρέφω."], "«La plata» es *τα λεφτά*, neutro plural: por eso «la» es *τα*. Y la promesa va con *θα*."),
        tr(2, "El regalo es de María, no es mío.", "Το δώρο είναι της Μαρίας, δεν είναι δικό μου.", ["Το δώρο είναι της Μαρίας, όχι δικό μου."], "Con el nombre, genitivo: *της Μαρίας*. Con «mío», *δικό μου*, neutro como *το δώρο*."),
        ty(2, "Contestá que sí, con *δικός*.", "Είναι το αυτοκίνητό σου;", "Ναι, είναι δικό μου.", ["Είναι δικό μου.", "Ναι, δικό μου είναι.", "Ναι, είναι το δικό μου."], "*το αυτοκίνητο* es neutro: *δικό*. Te preguntan con *σου* y contestás con *μου*."),
        fx(2, "Η κάρτα είναι δικό μου.", "δικό", "δική", "concordancia", "*η κάρτα* es femenino: *δική μου*. *δικός* concuerda con la cosa, como cualquier adjetivo."),
        di(2, "Σου εύχομαι χρόνια πολλά!", ["Σου εύχομαι χρόνια πολλά."], "*εύχομαι* con ευ, que acá suena «ef»; *πολλά* con dos λ."),
    ],
    "lecturas": [
        {
            "emoji": "⚖️",
            "title": "Ο Σόλων δίνει νόμους στην Αθήνα",
            "tema": "historia",
            "grammar": "el aoristo de los verbos de dar y los dos pronombres juntos (τους την, τους τα)",
            "text": """
Το 594 π.Χ. η Αθήνα είχε ένα μεγάλο πρόβλημα. Οι πλούσιοι είχαν τη γη και τα χρήματα. Οι φτωχοί είχαν μόνο χρέη. Ένας φτωχός πήρε χρήματα από έναν πλούσιο και δεν τα επέστρεψε; Ο πλούσιος τον έκανε δούλο του. Ένας Αθηναίος ήταν δούλος στην πόλη του!

Οι Αθηναίοι έδωσαν την εξουσία στον Σόλωνα. Ο Σόλων ήταν ποιητής και σοφός άνθρωπος. Πρώτα έσβησε τα χρέη των φτωχών: αυτό έχει ένα όνομα, «σεισάχθεια». Μετά έδωσε στην πόλη έναν νόμο: ένας Αθηναίος δεν μπορεί να είναι δούλος για τα χρέη του. Οι φτωχοί Αθηναίοι ήταν ξανά ελεύθεροι. Οι ξένοι δούλοι, όχι: ο νόμος ήταν μόνο για τους πολίτες.

Οι φτωχοί ζήτησαν και τη γη των πλουσίων: ο Σόλων δεν τους την έδωσε. Οι πλούσιοι ζήτησαν πίσω τα χρήματά τους: δεν τους τα έδωσε. Το ξέρουμε από τα ποιήματά του. Κανείς δεν ήταν ευχαριστημένος. Ίσως έτσι είναι ένας δίκαιος νόμος.

Μετά ο Σόλων έφυγε από την Αθήνα για δέκα χρόνια. Γιατί; Ο Ηρόδοτος το λέει έτσι: ο Σόλων είναι μακριά, και οι Αθηναίοι δεν μπορούν να του πουν να αλλάξει τους νόμους του.
""",
            "gloss": {
                "π.χ": "a. C. (προ Χριστού: antes de Cristo)",
                "γη": "tierra",
                "αθηναίος": "ateniense",
                "αθηναίοι": "atenienses",
                "χρέη": "deudas (plural de το χρέος)",
                "σόλωνα": "Solón (después de στον)",
                "σόλων": "Solón, político y poeta ateniense",
                "ποιητής": "poeta",
                "πρώτα": "primero, antes que nada",
                "έσβησε": "borró, canceló (σβήνω)",
                "σεισάχθεια": "«sacudirse el peso»: así se llamó la cancelación de las deudas",
                "για": "por; para; durante",
                "ξένοι": "extranjeros",
                "ζήτησαν": "pidieron (ζητάω)",
                "ποιήματά": "poemas (το ποίημα)",
                "κανείς": "nadie (con δεν)",
                "ευχαριστημένος": "contento, conforme",
                "έτσι": "así",
                "ηρόδοτος": "Heródoto, historiador del siglo V a. C.",
                "αλλάξει": "cambiar (αλλάζω, να αλλάξω)",
            },
            "questions": [
                ["Antes de Solón, ¿qué le pasaba al pobre que no devolvía la plata?", ["El rico lo hacía su esclavo", "El rico le sacaba la tierra", "Tenía que irse de Atenas"], "El rico lo hacía su esclavo"],
                ["¿A quiénes no liberó la ley de Solón?", ["A los esclavos extranjeros", "A los atenienses sin tierra", "A los atenienses con deudas"], "A los esclavos extranjeros"],
                ["Según Heródoto, ¿de qué le sirvió a Solón irse diez años?", ["Nadie podía pedirle que cambiara las leyes", "Pudo escribir sus poemas sin que lo molestaran", "Los pobres recibieron por fin su tierra"], "Nadie podía pedirle que cambiara las leyes"],
            ],
            "vf": [
                ["Ο Σόλων ήταν και ποιητής.", "σωστό"],
                ["Ο Σόλων έδωσε τη γη των πλουσίων στους φτωχούς.", "λάθος", "ο Σόλων δεν τους την έδωσε"],
                ["Ο Σόλων πήγε με πλοίο στην Αίγυπτο.", "δεν αναφέρεται"],
                ["Μετά τον νόμο, οι ξένοι δούλοι ήταν ελεύθεροι.", "λάθος", "Οι ξένοι δούλοι, όχι"],
                ["Η οικογένεια του Σόλωνα είχε μεγάλα χρέη.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en aoristo (lo que alguien hizo)",
                     "targets": ["πήρε", "επέστρεψε", "έκανε", "έδωσαν", "έσβησε", "έδωσε", "ζήτησαν", "έφυγε"]},
        },
        {
            "emoji": "🎁",
            "title": "Ένα δώρο για τη γιορτή της",
            "tema": "vida",
            "grammar": "μου, σου, της, σας, τους delante del verbo y los dos pronombres juntos (μου το, σου τα, της το)",
            "text": """
Στις 25 Νοεμβρίου έχει γιορτή η Κατερίνα. Στην Ελλάδα η γιορτή είναι μεγάλη μέρα: οι φίλοι έρχονται στο σπίτι, σου φέρνουν ένα γλυκό ή λουλούδια και σου λένε «Χρόνια πολλά!».

Ο Νίκος και η Ελένη ψάχνουν ένα δώρο.

– Τι θα της πάρουμε; ρωτάει ο Νίκος. Ένα βιβλίο;

– Όχι. Της χάρισα ένα βιβλίο πέρσι και δεν το διάβασε ακόμα.

– Μια τσάντα;

– Έχει δέκα τσάντες! Ξέρεις κάτι; Πριν από μία εβδομάδα έχασε το πορτοφόλι. Μου το είπε χθες.

– Τέλεια, ένα πορτοφόλι! Έχεις λεφτά; Εγώ δεν έχω.

– Πάλι; Μου χρωστάς ήδη είκοσι ευρώ!

– Θα σου τα επιστρέψω τη Δευτέρα.

Το βράδυ πήγαν στην Κατερίνα με το πορτοφόλι, μια κάρτα και μια τούρτα. Της το έδωσαν στην πόρτα. Εκείνη το άνοιξε και γέλασε.

– Είναι πολύ ωραίο! Τι να σας πω… Σήμερα το πρωί βρήκα το δικό μου. Ήταν μέσα σε μια τσάντα.

– Δεν πειράζει, της είπε η Ελένη. Τώρα έχεις δύο. Μπορείς να δώσεις το ένα στον Νίκο.

– Και τι θα βάλω μέσα; τους είπε ο Νίκος.
""",
            "gloss": {
                "νοεμβρίου": "de noviembre (ο Νοέμβριος)",
                "χρόνια": "años («Χρόνια πολλά!»: ¡feliz santo!, ¡feliz cumpleaños!)",
                "πολλά": "muchos",
                "πάρουμε": "compramos, llevamos (παίρνω δώρο: comprar un regalo)",
                "τσάντες": "carteras (plural de η τσάντα)",
                "πάλι": "otra vez (como ξανά)",
                "γέλασε": "se rio (γελάω)",
                "πειράζει": "importa («δεν πειράζει»: no importa)",
                "βάλω": "pongo (βάζω, να βάλω)",
                "εκείνη": "ella, aquella",
            },
            "questions": [
                ["¿Por qué no le regalan un libro?", ["No leyó el que le dio Eleni", "Perdió el que le dio Nikos", "Ya tiene diez libros sin leer"], "No leyó el que le dio Eleni"],
                ["¿Quién le debe plata a quién?", ["Nikos a Eleni", "Eleni a Nikos", "Katerina a Nikos"], "Nikos a Eleni"],
                ["¿Qué le llevaron, además de la billetera?", ["Una tarjeta y una torta", "Una torta y unas flores", "Flores y una tarjeta"], "Una tarjeta y una torta"],
            ],
            "vf": [
                ["Η Κατερίνα έχει γιορτή τον Νοέμβριο.", "σωστό"],
                ["Η Κατερίνα έχει μόνο μία τσάντα.", "λάθος", "Έχει δέκα τσάντες!"],
                ["Η Κατερίνα είναι τριάντα χρονών.", "δεν αναφέρεται"],
                ["Τώρα η Κατερίνα έχει δύο πορτοφόλια.", "σωστό"],
                ["Η Κατερίνα βρήκε το πορτοφόλι της στον δρόμο.", "λάθος", "Ήταν μέσα σε μια τσάντα."],
            ],
            "hunt": {"label": "Tocá los pronombres débiles en genitivo, cada vez que aparecen (dicen a quién o de quién)",
                     "targets": ["σου", "της", "μου", "σας", "τους"]},
        },
    ],
}
