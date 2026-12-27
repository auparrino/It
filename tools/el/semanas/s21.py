# -*- coding: utf-8 -*-
"""Semana 21 — Έγραφα ή έγραψα;  Imperfecto contra aoristo; los indefinidos, la doble negación y ούτε."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

SENAL = "Completá con el imperfecto o el aoristo, según la señal."
FONDO = "Completá: lo que duraba va en imperfecto; lo que pasó de golpe, en aoristo."

WEEK = {
    "week": 21,
    "title": "Έγραφα ή έγραψα;",
    "level": "B1",
    "focus": "Los dos pasados juntos: el imperfecto para lo que duraba o se repetía y el aoristo para lo que pasó y terminó. Es el contraste de «leía» y «leí», y el castellano te lo regala.",
    "fare": "Contar una anécdota con su fondo y su golpe (un viaje que salió mal, un accidente), y decir «alguien», «nadie», «en ningún lado», «ni», «todos», «otro» y «el mismo».",
    "tema": "Imperfecto contra aoristo, όταν, ενώ, καθώς, ξαφνικά; los indefinidos, la doble negación y ούτε",
    "keys": [
        "*έγραφα* es «escribía» (duraba o se repetía); *έγραψα* es «escribí» (pasó y terminó). Donde el castellano dice «leía», imperfecto; donde dice «leí», aoristo.",
        "El fondo en imperfecto y el hecho en aoristo: *Διάβαζα όταν χτύπησε το τηλέφωνο.*",
        "*ενώ* y *καθώς* («mientras») abren el fondo, con imperfecto; *ξαφνικά* («de repente») trae el hecho, con aoristo.",
        "Los verbos de la semana: *πέφτω* → *έπεσα*, *σπάω* → *έσπασα*, *χτυπάω* → *χτύπησα*, *πεθαίνω* → *πέθανα*, *συμβαίνει* → *συνέβη*.",
        "*κάποιος, κάπου, κάποτε* (alguien, en algún lado, alguna vez) y sus negativos *κανένας, πουθενά, ποτέ*, que van con *δεν*: *Δεν ήρθε κανένας.*",
        "*ούτε* es «ni» y «tampoco»; *όλος* lleva el artículo detrás (*όλος ο κόσμος*); *ο ίδιος* es «el mismo».",
    ],
    "lesson": {
        "intro": "La semana pasada aprendiste el imperfecto (*έγραφα*) y antes, el aoristo (*έγραψα*). Ahora los ponés uno al lado del otro. Tenés una ventaja enorme: el castellano hace la misma diferencia entre «escribía» y «escribí». Con eso ya podés contar una anécdota de verdad. Y de paso, las palabras para «alguien», «nadie» y «ni».",
        "parts": [
            {"h": "Lo que duraba y lo que pasó", "blocks": [0, 1]},
            {"h": "Los dos juntos: contar una anécdota", "blocks": [2, 3, 4]},
            {"h": "Alguien, nadie, ni, todos", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Έγραφα o έγραψα: «escribía» o «escribí»",
                "r": "Es nuestra elección entre «escribía» y «escribí». Algo que pasó y terminó, ***έγραψα** ένα γράμμα*. Algo que duraba, se repetía o estaba de fondo, ***έγραφα** κάθε εβδομάδα*.",
                "table": {"head": ["Presente", "Imperfecto", "Castellano", "Aoristo", "Castellano"], "rows": [
                    ["γράφω", "έγραφα", "escribía", "έγραψα", "escribí"],
                    ["διαβάζω", "διάβαζα", "leía", "διάβασα", "leí"],
                    ["δουλεύω", "δούλευα", "trabajaba", "δούλεψα", "trabajé"],
                    ["μαγειρεύω", "μαγείρευα", "cocinaba", "μαγείρεψα", "cociné"],
                    ["παίζω", "έπαιζα", "jugaba", "έπαιξα", "jugué"],
                    ["μιλάω", "μιλούσα", "hablaba", "μίλησα", "hablé"],
                    ["περπατάω", "περπατούσα", "caminaba", "περπάτησα", "caminé"],
                    ["τρώω", "έτρωγα", "comía", "έφαγα", "comí"],
                    ["πίνω", "έπινα", "tomaba", "ήπια", "tomé"],
                    ["πάω", "πήγαινα", "iba", "πήγα", "fui"],
                    ["βλέπω", "έβλεπα", "veía", "είδα", "vi"],
                    ["λέω", "έλεγα", "decía", "είπα", "dije"],
                    ["έρχομαι", "ερχόμουν", "venía", "ήρθα", "vine"],
                    ["κοιμάμαι", "κοιμόμουν", "dormía", "κοιμήθηκα", "dormí"],
                ]},
                "ex": [
                    ["Χθες *έφαγα* ψάρι.", "Ayer comí pescado."],
                    ["Όταν ήμουν παιδί, *έτρωγα* ψάρι κάθε Παρασκευή.", "Cuando era chico, comía pescado todos los viernes."],
                    ["Πέρσι *πήγαμε* στη Νάξο.", "El año pasado fuimos a Naxos."],
                    ["Τότε *πηγαίναμε* στη Νάξο κάθε καλοκαίρι.", "En esa época íbamos a Naxos todos los veranos."],
                ],
                "warn": "No uses el primero que aprendiste para todo. «Cuando era chico **jugaba**» es *όταν ήμουν παιδί **έπαιζα***.",
                "tip": "Traducilo. Si te sale «leía», *διάβαζα*. Si te sale «leí», *διάβασα*.",
                "more": [
                    "«Estaba leyendo» también es el imperfecto: *διάβαζα*. El griego no arma el pasado con «estar» + gerundio.",
                    "Unos pocos verbos tienen una sola forma para los dos pasados: *περίμενα* (esperaba y esperé), *έκανα* (hacía e hice). Y otros tienen un solo pasado: *ήμουν* (era, estaba, fui), *είχα* (tenía, tuve), *ήξερα* (sabía, supe), *ήθελα* (quería, quise). Si «supe» es «me enteré», va *έμαθα*: *Το έμαθα χθες*.",
                ],
                "q": [
                    q("¿Cuál es «leí» (una vez, y terminé)?", "διάβασα", ["διάβασα", "διάβαζα", "διαβάζω"],
                      why="Una vez, y con fin: *διάβασα*, con *σ*; *διάβαζα*, con *ζ*, es «leía»."),
                    q("*Τότε πηγαίναμε στη θάλασσα κάθε μέρα* quiere decir…", "en esa época íbamos al mar todos los días", ["en esa época íbamos al mar todos los días", "ese día fuimos al mar", "vamos a ir al mar todos los días"],
                      why="*πηγαίναμε* sale del presente: es costumbre, «íbamos»; «fuimos» es *πήγαμε*."),
                    q("«Estaba comiendo» es…", "έτρωγα", ["έτρωγα", "έφαγα", "ήμουν τρώω"],
                      why="«Estaba comiendo» es una sola palabra, el imperfecto: *έτρωγα*."),
                ],
            },
            {
                "h": "Las señales: κάθε μέρα, χθες, δύο ώρες",
                "r": "Hay palabras que te avisan. Con *κάθε μέρα*, *συχνά*, *πάντα* o *τότε*, lo que se repetía: *έγραφα*. Con *χθες στις οκτώ*, *μια φορά* o *ξαφνικά*, lo que pasó una vez: *έγραψα*.",
                "p": ["Que haya durado mucho no cambia nada. «Vivimos tres años en Salónica» ya terminó: ***μείναμε** τρία χρόνια*. «Vivíamos» sería *μέναμε*, el fondo de otra historia."],
                "table": {"head": ["Señal", "Castellano", "Va con", "Ejemplo"], "rows": [
                    ["κάθε μέρα, κάθε καλοκαίρι", "todos los días, todos los veranos", "imperfecto", "Κάθε μέρα έπαιζα μπάλα."],
                    ["συχνά, πάντα, συνήθως", "seguido, siempre, por lo general", "imperfecto", "Πηγαίναμε συχνά στο χωριό."],
                    ["όταν ήμουν παιδί, τότε", "cuando era chico, en esa época", "imperfecto", "Τότε έμενα στην Αθήνα."],
                    ["χθες, προχθές, πέρσι", "ayer, anteayer, el año pasado", "aoristo (un hecho)", "Χθες έπαιξα μπάλα."],
                    ["μια φορά, δύο φορές", "una vez, dos veces", "aoristo", "Πήγα μια φορά στη Ρόδο."],
                    ["για δύο ώρες, όλη μέρα", "dos horas, todo el día", "aoristo (un hecho entero)", "Κοιμήθηκα για δύο ώρες."],
                ]},
                "ex": [
                    ["Όταν ήμουν μικρή, *ξυπνούσα* πάντα νωρίς.", "Cuando era chica, siempre me despertaba temprano."],
                    ["Σήμερα *ξύπνησα* στις έξι.", "Hoy me desperté a las seis."],
                    ["*Μείναμε* τρία χρόνια στη Θεσσαλονίκη.", "Vivimos tres años en Salónica."],
                    ["Χθες *έβρεξε* όλη μέρα.", "Ayer llovió todo el día."],
                    ["*Έβρεχε* και δεν είχα ομπρέλα.", "Llovía y yo no tenía paraguas."],
                ],
                "q": [
                    q("¿Qué pasado va con *κάθε Κυριακή* (en esa época)?", "el imperfecto", ["el imperfecto", "el aoristo", "ninguno: va el presente"],
                      why="Todos los domingos es algo que se repetía: imperfecto. El aoristo es para una vez."),
                    q("«Ayer dormí diez horas» es *Χθες … δέκα ώρες*.", "κοιμήθηκα", ["κοιμήθηκα", "κοιμόμουν", "κοιμάμαι"],
                      why="Diez horas y se terminó: es un hecho entero, aoristo, aunque haya durado."),
                    q("*Έβρεχε* quiere decir…", "llovía", ["llovía", "llovió", "va a llover"],
                      why="*έβρεχε* sale de *βρέχω*, seguido: «llovía»; «llovió» es *έβρεξε*."),
                ],
            },
            {
                "h": "Διάβαζα όταν χτύπησε το τηλέφωνο",
                "r": "En una anécdota hay un fondo y algo que lo corta: ***διάβαζα** όταν **χτύπησε** το τηλέφωνο*, leía cuando sonó el teléfono.",
                "p": ["Si los dos van como hechos, uno pasó después del otro: ***είδα** μια ταινία όταν **ήρθε** ο Νίκος*, la vi después de que llegó."],
                "table": {"head": ["El fondo (imperfecto)", "El hecho (aoristo)", "Castellano"], "rows": [
                    ["Διάβαζα", "όταν χτύπησε το τηλέφωνο.", "Leía cuando sonó el teléfono."],
                    ["Κοιμόμουν", "όταν ήρθες.", "Dormía cuando viniste."],
                    ["Τρώγαμε", "όταν έφτασε ο Πέτρος.", "Estábamos comiendo cuando llegó Petros."],
                    ["Έβρεχε", "όταν βγήκαμε από το σπίτι.", "Llovía cuando salimos de casa."],
                    ["Περπατούσα στον δρόμο", "και ξαφνικά είδα τη Μαρία.", "Iba caminando por la calle y de repente vi a María."],
                ]},
                "ex": [
                    ["*Έβλεπα* μια ταινία όταν *ήρθε* ο Νίκος.", "Estaba viendo una película cuando vino Nikos."],
                    ["Όταν *ήρθε* ο Νίκος, *είδαμε* μια ταινία.", "Cuando vino Nikos, vimos una película. (Primero vino; después la vimos.)"],
                    ["*Μιλούσα* στο τηλέφωνο και δεν *άκουσα* την πόρτα.", "Estaba hablando por teléfono y no oí la puerta."],
                    ["Τι *έκανες* όταν σου *τηλεφώνησα*; – *Μαγείρευα*.", "¿Qué estabas haciendo cuando te llamé? – Cocinaba."],
                ],
                "tip": "*Χτυπάω* es golpear, y también lo que hacen el teléfono, el timbre y el despertador.",
                "q": [
                    q("En *Κοιμόμουν όταν χτύπησε το τηλέφωνο*, ¿cuál es el fondo?", "κοιμόμουν", ["κοιμόμουν", "χτύπησε", "όταν"],
                      why="El fondo es lo que venía pasando, *κοιμόμουν*; lo que corta es *χτύπησε*."),
                    q("«Estábamos comiendo cuando llegó» es…", "Τρώγαμε όταν έφτασε.", ["Τρώγαμε όταν έφτασε.", "Φάγαμε όταν έφτανε.", "Τρώμε όταν έφτασε."],
                      why="El fondo va en imperfecto, *τρώγαμε*, y lo que corta en aoristo, *έφτασε*."),
                    q("*Όταν ήρθε η Άννα, φάγαμε* quiere decir…", "cuando vino Anna, comimos (después)", ["cuando vino Anna, comimos (después)", "cuando vino Anna, estábamos comiendo", "cuando venía Anna, comíamos"],
                      why="Dos aoristos son dos hechos en fila; «estábamos comiendo» sería *τρώγαμε*."),
                ],
            },
            {
                "h": "Ενώ, καθώς, ξαφνικά, λοιπόν",
                "r": "*Ενώ* y *καθώς* son «mientras», y abren el fondo: ***ενώ** περπατούσα…* *Ξαφνικά*, de repente, trae lo que pasó. *Λοιπόν*, bueno, sirve para arrancar.",
                "table": {"head": ["Palabra", "Castellano", "Ejemplo", "Traducción"], "rows": [
                    ["ενώ", "mientras", "Ενώ έτρωγα, χτύπησε η πόρτα.", "Mientras comía, golpearon la puerta."],
                    ["καθώς", "mientras, a medida que", "Καθώς έβγαινα, είδα τον γείτονα.", "Mientras salía, vi al vecino."],
                    ["ξαφνικά", "de repente", "Ξαφνικά άρχισε να βρέχει.", "De repente empezó a llover."],
                    ["λοιπόν", "bueno, entonces", "Λοιπόν, τι έγινε μετά;", "Bueno, ¿y qué pasó después?"],
                    ["εκείνη τη στιγμή", "en ese momento", "Εκείνη τη στιγμή μπήκε ο δάσκαλος.", "En ese momento entró el maestro."],
                ]},
                "ex": [
                    ["*Ενώ* περίμενα το λεωφορείο, άρχισε να βρέχει.", "Mientras esperaba el colectivo, empezó a llover."],
                    ["*Καθώς* κατέβαινα από το πλοίο, έχασα το εισιτήριό μου.", "Mientras bajaba del barco, perdí mi pasaje."],
                    ["*Ενώ* εγώ δούλευα, εσύ κοιμόσουν.", "Mientras yo trabajaba, vos dormías."],
                    ["Καθόμουν στο μπαλκόνι και *ξαφνικά* άκουσα το όνομά μου.", "Estaba sentado en el balcón y de repente oí mi nombre."],
                ],
                "warn": "Detrás de «mientras» va lo que duraba: *ενώ **περπατούσα***, no *ενώ περπάτησα*.",
                "more": ["*ενώ* también contrapone, como «mientras que»: *Εγώ πίνω καφέ, ενώ η Άννα πίνει τσάι.*"],
                "q": [
                    q("¿Qué pasado va después de *ενώ* («mientras»)?", "el imperfecto", ["el imperfecto", "el aoristo", "el futuro"],
                      why="*Ενώ* muestra lo que estaba pasando de fondo: *ενώ έτρωγα*. Lo que interrumpe va en aoristo."),
                    q("«De repente» es…", "ξαφνικά", ["ξαφνικά", "καθώς", "λοιπόν"],
                      why="*Ξαφνικά* es de repente. *Καθώς* es «mientras», y *λοιπόν*, «bueno, entonces»."),
                    q("*Ενώ εγώ μαγείρευα, ο Νίκος διάβαζε* cuenta…", "dos cosas que pasaban a la vez", ["dos cosas que pasaban a la vez", "dos hechos, uno después del otro", "un hecho que corta a otro"],
                      why="Dos imperfectos con *ενώ* son dos cosas a la vez, y ninguna corta a la otra."),
                ],
            },
            {
                "h": "Los verbos de la anécdota: έπεσα, έσπασα, πέθανε, συνέβη",
                "r": ("Con estos verbos contás un accidente. ***Έπεσα*** es «me caí», ***έσπασε*** es «se "
    "rompió» y ***χτύπησα*** es «me golpeé». ***Πέθανε*** es «murió». Para preguntar qué "
    "ocurrió se dice ***τι συνέβη;***"),
                "table": {"head": ["Presente", "Imperfecto", "Aoristo", "Con να / θα", "Castellano"], "rows": [
                    ["πέφτω", "έπεφτα", "έπεσα", "να πέσω", "caerse"],
                    ["σπάω", "έσπαγα", "έσπασα", "να σπάσω", "romper, romperse"],
                    ["χτυπάω", "χτυπούσα", "χτύπησα", "να χτυπήσω", "golpear; sonar"],
                    ["πεθαίνω", "πέθαινα", "πέθανα", "να πεθάνω", "morir"],
                    ["κατηγορώ", "κατηγορούσα", "κατηγόρησα", "να κατηγορήσω", "acusar"],
                    ["συμβαίνει", "συνέβαινε", "συνέβη", "να συμβεί", "pasa, ocurre"],
                ]},
                "ex": [
                    ["*Έπεσα* από το ποδήλατο και *χτύπησα* το πόδι μου.", "Me caí de la bicicleta y me golpeé la pierna."],
                    ["Το ποτήρι *έπεσε* και *έσπασε*.", "El vaso se cayó y se rompió."],
                    ["Τι *συνέβη*; – Ένα ατύχημα στον δρόμο.", "¿Qué pasó? – Un accidente en la calle."],
                    ["Ο παππούς της *πέθανε* πέρσι.", "Su abuelo murió el año pasado."],
                    ["Τον *κατηγόρησαν*, αλλά ήταν αθώος.", "Lo acusaron, pero era inocente."],
                ],
                "warn": ("Nosotros decimos «**me** caí» y «**se** rompió». En griego esa palabrita no va: alcanza "
    "con *έπεσα* y *έσπασε*."),
                "more": ["*Τι έγινε;* (de *γίνομαι*) es la forma de todos los días para «¿qué pasó?»; *Τι συνέβη;* es un poco más cuidada. Las dos valen."],
                "q": [
                    q("¿Cuál es el aoristo de *πέφτω* (yo)?", "έπεσα", ["έπεσα", "έπεφτα", "πέσω"],
                      why="*Πέφτω* pierde la τ y la φ: *έπεσα*. *Έπεφτα* es «me caía», y *πέσω* va con *να* o *θα*."),
                    q("*Το πιάτο έσπασε* quiere decir…", "el plato se rompió", ["el plato se rompió", "el plato se cayó", "el plato se rompía"],
                      why="*έσπασε* es aoristo: «se rompió», una vez; «se cayó» es *έπεσε*."),
                    q("¿Cómo preguntás «¿qué pasó?»?", "Τι συνέβη;", ["Τι συνέβη;", "Τι συμβαίνει;", "Τι θα συμβεί;"],
                      why="*συνέβη* es «pasó»; *συμβαίνει* es «pasa» y *θα συμβεί*, «va a pasar»."),
                ],
            },
            {
                "h": "Κάποιος y κανένας: alguien y nadie",
                "r": ("Las que empiezan con *κά-* son las de «algún». *Κάποιος* es «alguien» y *κάτι* es "
    "«algo». *Κάπου* es «en algún lado» y *κάποτε* es «en otra época» o «algún día»."),
                "p": [("Sus contrarios van con *δεν*: ***δεν** ήρθε **κανένας***, no vino nadie. Igual que "
     "*κανένας* van *τίποτα*, nada, *πουθενά*, en ningún lado, y *ποτέ*, nunca.")],
                "table": {"head": ["Afirmativo", "Castellano", "Negativo (con δεν)", "Castellano"], "rows": [
                    ["κάποιος, κάποια, κάποιο", "alguien, alguno", "κανένας, καμία, κανένα", "nadie, ninguno"],
                    ["κάτι", "algo", "τίποτα", "nada"],
                    ["κάπου", "en algún lado", "πουθενά", "en ningún lado"],
                    ["κάποτε", "en otro tiempo; algún día", "ποτέ", "nunca"],
                ]},
                "ex": [
                    ["*Κάποιος* χτύπησε την πόρτα.", "Alguien golpeó la puerta."],
                    ["Δεν είδα *κανέναν* στον δρόμο.", "No vi a nadie en la calle."],
                    ["Τα γυαλιά μου είναι *κάπου* εδώ. – Δεν τα βλέπω *πουθενά*.", "Mis anteojos están por acá en algún lado. – No los veo por ningún lado."],
                    ["*Κάποτε* έμενα σε ένα νησί.", "En otro tiempo vivía en una isla."],
                    ["*Κανένας* δεν ήξερε *τίποτα*.", "Nadie sabía nada."],
                ],
                "warn": ("Nosotros decimos «nadie vino», sin «no». En griego el *δεν* se queda aunque empieces "
    "por «nadie»: *κανένας **δεν** ήρθε*."),
                "tip": "Con una cosa femenina es *καμία*: *δεν έχω **καμία** ιδέα*, no tengo ni idea.",
                "more": [
                    "*κανείς* es lo mismo que *κανένας*, un poco más cuidado: *Δεν ήρθε κανείς.*",
                    "*κάποιος* cambia como un adjetivo en -ος: *κάποιος κύριος*, *κάποια μέρα* (algún día), *κάποιο πρόβλημα*; en acusativo masculino, *κάποιον*.",
                    "En una pregunta, *κανένας* y *τίποτα* valen por «alguien» y «algo»: *Ήρθε κανένας;* (¿vino alguien?), *Θέλεις τίποτα;* (¿querés algo?).",
                ],
                "q": [
                    q("«No vino nadie» es…", "Δεν ήρθε κανένας.", ["Δεν ήρθε κανένας.", "Ήρθε κανένας.", "Δεν ήρθε κάτι."],
                      why="*Κανένας* no alcanza: el verbo lleva *δεν* igual. *Κάτι* es «algo»."),
                    q("¿Qué significa *πουθενά*?", "en ningún lado", ["en ningún lado", "en algún lado", "en todas partes"],
                      why="*Πουθενά*, con *δεν*, es en ningún lado. «En algún lado» es *κάπου*."),
                    q("¿Cuál está bien?", "Κανένας δεν ήξερε.", ["Κανένας δεν ήξερε.", "Κανένας ήξερε.", "Δεν κανένας ήξερε."],
                      why="Aunque *κανένας* vaya adelante, el *δεν* se queda, pegado al verbo."),
                ],
            },
            {
                "h": "Ούτε, όλος, άλλος, ο ίδιος, ο καθένας",
                "r": ("*Ούτε* es «ni» y también «tampoco»: *ούτε εγώ*, yo tampoco. *Άλλος* es «otro», *ο "
    "ίδιος* es «el mismo» y *ο καθένας* es «cada uno»."),
                "p": [("*Όλος* es «todo». El artículo va detrás, como en castellano: *όλη **η** μέρα*, todo el "
     "día, y *όλα **τα** παιδιά*, todos los chicos.")],
                "table": {"head": ["Palabra", "Masculino", "Femenino", "Neutro", "Ejemplo"], "rows": [
                    ["todo", "όλος", "όλη", "όλο", "όλη η οικογένεια"],
                    ["todos", "όλοι", "όλες", "όλα", "όλοι οι φίλοι μου"],
                    ["otro", "άλλος", "άλλη", "άλλο", "μια άλλη μέρα"],
                    ["el mismo", "ο ίδιος", "η ίδια", "το ίδιο", "την ίδια στιγμή"],
                    ["cada uno", "ο καθένας", "η καθεμία", "το καθένα", "ο καθένας στο σπίτι του"],
                ]},
                "ex": [
                    ["Δεν έχω *ούτε* χρόνο *ούτε* λεφτά.", "No tengo ni tiempo ni plata."],
                    ["Δεν πεινάω. – *Ούτε* εγώ.", "No tengo hambre. – Yo tampoco."],
                    ["*Όλοι* οι δικαστές ήταν πολίτες.", "Todos los jueces eran ciudadanos."],
                    ["Μένουμε στην *ίδια* γειτονιά, αλλά σε *άλλον* δρόμο.", "Vivimos en el mismo barrio, pero en otra calle."],
                    ["Ο Σωκράτης δεν έγραψε τίποτα *ο ίδιος*.", "Sócrates no escribió nada él mismo."],
                ],
                "warn": ("«Todos» cambia con la cosa. Con un masculino es ***όλοι** οι φίλοι*, con un femenino es "
    "***όλες** οι φίλες* y con un neutro es ***όλα** τα παιδιά*."),
                "more": [
                    "*όλα* solo, sin sustantivo, es «todo»: *Τα ξέρω όλα* (lo sé todo). *όλοι* solo es «todos»: *Ήρθαν όλοι.*",
                    "«Otro» en el sentido de «uno más» es *άλλον έναν* o *ακόμα έναν*: *Άλλον έναν καφέ, παρακαλώ.* *έναν άλλο καφέ* es un café distinto.",
                    "*ούτε* delante del verbo ya niega solo: *Ούτε ο Νίκος ήρθε* (Nikos tampoco vino).",
                ],
                "q": [
                    q("«Yo tampoco» es…", "Ούτε εγώ.", ["Ούτε εγώ.", "Και εγώ.", "Όχι εγώ."],
                      why="*Ούτε* es «tampoco». *Και εγώ* es «yo también», y *όχι εγώ*, «yo no»."),
                    q("«Todo el mundo» es…", "όλος ο κόσμος", ["όλος ο κόσμος", "όλος κόσμος", "ο όλος κόσμος"],
                      why="*Όλος* va primero y el artículo después: *όλος ο κόσμος*. Igual que «todo el»."),
                    q("*την ίδια μέρα* quiere decir…", "el mismo día", ["el mismo día", "otro día", "todo el día"],
                      why="*ίδια* es «misma»: el mismo día; «otro día» es *άλλη μέρα*."),
                ],
            },
            {
             "h": "Χρόνος, καιρός, ώρα, φορά: tiempo, rato, vez",
             "r": "El tiempo que pasa es *ο χρόνος*, que también es «año». El del cielo, *ο καιρός*. El del reloj, o un rato, *η ώρα*. Y si se puede contar, una vez, dos veces, *η φορά*.",
             "table": {
              "head": [
               "Griego",
               "Castellano",
               "Ejemplo"
              ],
              "rows": [
               [
                "ο χρόνος",
                "el tiempo que pasa; el año",
                "Πόσο χρόνο έχουμε;"
               ],
               [
                "ο καιρός",
                "el clima",
                "Ο καιρός είναι καλός."
               ],
               [
                "η ώρα",
                "la hora; el rato",
                "Τι ώρα είναι;"
               ],
               [
                "η φορά",
                "la vez",
                "Αυτή τη φορά θα κερδίσω."
               ]
              ]
             },
             "ex": [
              [
               "Ο *χρόνος* περνάει γρήγορα.",
               "El tiempo pasa rápido."
              ],
              [
               "Αύριο θα χαλάσει ο *καιρός*.",
               "Mañana se va a poner feo el tiempo."
              ],
              [
               "Μιλούσαμε πολλή *ώρα*.",
               "Charlamos un buen rato."
              ],
              [
               "Την πρώτη *φορά* φοβόμουν.",
               "La primera vez tenía miedo."
              ]
             ],
             "warn": "*Έχω **καιρό** να σε δω* no habla del clima: es «hace mucho que no te veo».",
             "q": [
              {
               "prompt": "«¡Qué lindo tiempo hace!» es…",
               "answer": "Τι ωραίος καιρός!",
               "options": [
                "Τι ωραίος καιρός!",
                "Τι ωραίος χρόνος!",
                "Τι ωραία φορά!"
               ],
               "why": "Es el del cielo: *καιρός*. *Χρόνος* es el que pasa."
              },
              {
               "prompt": "«La primera vez» es…",
               "answer": "η πρώτη φορά",
               "options": [
                "η πρώτη φορά",
                "η πρώτη ώρα",
                "ο πρώτος καιρός"
               ],
               "why": "Se puede contar, primera, segunda, tercera: *φορά*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["η δίκη", "el juicio", "Η δίκη άρχισε το πρωί."],
        ["ο δικαστής", "el juez", "Ο δικαστής ρώτησε τον μαθητή του Σωκράτη."],
        ["το δικαστήριο", "el tribunal", "Το δικαστήριο είναι κοντά στην πλατεία."],
        ["η κατηγορία", "la acusación; la categoría", "Ποια ήταν η κατηγορία;"],
        ["κατηγορώ", "acusar", "Γιατί με κατηγορείς; Δεν έκανα τίποτα."],
        ["η ποινή", "la pena, la condena", "Η ποινή ήταν δύο χρόνια φυλακή."],
        ["η φυλακή", "la cárcel", "Έμεινε έναν μήνα στη φυλακή."],
        ["αθώος", "inocente", "Ο άνθρωπος ήταν αθώος."],
        ["ένοχος", "culpable", "Το δικαστήριο τον βρήκε ένοχο."],
        ["πεθαίνω", "morir", "Ο Σωκράτης πέθανε το 399 π.Χ."],
        ["πέφτω", "caerse", "Πρόσεχε, θα πέσεις!"],
        ["χτυπάω", "golpear; sonar", "Χτύπησε το τηλέφωνο."],
        ["σπάω", "romper, romperse", "Έσπασα ένα ποτήρι."],
        ["συμβαίνει", "pasa, ocurre", "Τι συμβαίνει εδώ;"],
        ["το ατύχημα", "el accidente", "Είδα ένα ατύχημα στον δρόμο."],
        ["η καθυστέρηση", "la demora", "Το πλοίο έχει καθυστέρηση."],
        ["η πτήση", "el vuelo", "Η πτήση φεύγει στις δέκα."],
        ["η στιγμή", "el momento", "Περίμενε μια στιγμή, παρακαλώ."],
        ["ενώ", "mientras", "Ενώ έτρωγα, χτύπησε η πόρτα."],
        ["καθώς", "mientras, a medida que", "Καθώς περπατούσα, είδα τη Μαρία."],
        ["λοιπόν", "entonces, bueno", "Λοιπόν, τι θα κάνουμε;"],
        ["κάποιος", "alguien; alguno", "Κάποιος σε ψάχνει."],
        ["κανένας", "nadie; ninguno", "Δεν ήρθε κανένας."],
        ["κάπου", "en algún lado", "Τα κλειδιά είναι κάπου εδώ."],
        ["πουθενά", "en ningún lado", "Δεν βρίσκω πουθενά το κινητό μου."],
        ["κάποτε", "en otro tiempo; algún día", "Κάποτε έμενα στην Αθήνα."],
        ["ούτε", "ni; tampoco", "Δεν θέλω ούτε καφέ ούτε τσάι."],
        ["όλος", "todo", "Όλος ο κόσμος ήταν στην πλατεία."],
        ["άλλος", "otro", "Θα έρθω μια άλλη μέρα."],
        ["ο ίδιος", "el mismo", "Έχουμε το ίδιο όνομα."],
    ],
    "can": [
        ("Elegir entre imperfecto y aoristo: «leía» o «leí»", [8, 9, 12, 15]),
        ("Contar una anécdota con su fondo y su hecho: διάβαζα όταν χτύπησε το τηλέφωνο", [28, 29, 30, 32]),
        ("Decir qué pasó en un accidente: me caí, se rompió, sonó", [26, 31, 34]),
        ("Usar alguien, nadie, en ningún lado, ni y todos, con la doble negación", [46, 47, 48, 50]),
    ],
    "items": [
        # parte 0 — lo que duraba y lo que pasó (1-17)
        ch(0, "¿Qué significa?", "Όταν ήμουν παιδί, έπαιζα στην αυλή.", "Cuando era chico, jugaba en el patio.", ["Cuando era chico, jugaba en el patio.", "Cuando era chico, jugué en el patio.", "Cuando sea grande, voy a jugar en el patio."], "*έπαιζα*, con ζ, es el imperfecto: algo que se repetía. Es «jugaba», no «jugué» (*έπαιξα*)."),
        ch(0, "¿Imperfecto o aoristo?", "Χθες ___ ένα γράμμα στη γιαγιά μου και το έστειλα. (γράφω, εγώ)", "έγραψα", ["έγραψα", "έγραφα", "γράψω"], "Una carta, ayer, terminada (después la mandaste): un hecho entero, aoristo. En castellano también dirías «escribí»."),
        ch(0, "¿Imperfecto o aoristo?", "Όταν ήμασταν παιδιά, κάθε καλοκαίρι ___ στο χωριό του παππού. (πάω, εμείς)", "πηγαίναμε", ["πηγαίναμε", "πήγαμε", "θα πάμε"], "*κάθε καλοκαίρι* dice que se repetía: imperfecto, *πηγαίναμε* («íbamos»)."),
        ch(0, "¿Imperfecto o aoristo?", "Πέρσι ___ στην Κρήτη μία φορά. (πάω, εμείς)", "πήγαμε", ["πήγαμε", "πηγαίναμε", "πάμε"], "*μία φορά* cierra el hecho: aoristo, *πήγαμε* («fuimos»)."),
        ch(0, "¿Cuál cuenta un hecho terminado?", "comí una manzana", "Έφαγα ένα μήλο.", ["Έφαγα ένα μήλο.", "Έτρωγα ένα μήλο.", "Τρώω ένα μήλο."], "*έφαγα* es el aoristo: la manzana ya está comida. *έτρωγα* es «comía, estaba comiendo»."),
        ch(0, "¿Qué significa?", "Η Μαρία μιλούσε στο τηλέφωνο.", "María estaba hablando por teléfono.", ["María estaba hablando por teléfono.", "María ya habló por teléfono.", "María va a hablar por teléfono."], "*μιλούσε* es el imperfecto de *μιλάω*: «hablaba» o «estaba hablando». «Habló» sería *μίλησε*."),
        li(0, "διάβαζα", ["διάβαζα", "διάβασα", "διαβάζω"], "*διάβαζα*, con ζ: leía. Con σ, *διάβασα*, es «leí». Una sola letra separa los dos pasados."),
        cz(0, SENAL, "Όταν ήμουν μικρή, ___ γάλα κάθε πρωί. (πίνω, εγώ)", "έπινα", note="*κάθε πρωί* y *όταν ήμουν μικρή*: se repetía. Imperfecto, *έπινα* («tomaba»)."),
        cz(0, SENAL, "Χθες το βράδυ ___ δύο ποτήρια νερό και κοιμήθηκα. (πίνω, εγώ)", "ήπια", note="Un hecho de anoche, terminado, y después otro: aoristo, *ήπια* («tomé»)."),
        cz(0, SENAL, "Πέρσι ο Κώστας ___ ένα αυτοκίνητο. (αγοράζω)", "αγόρασε", note="Lo compró una vez y listo: aoristo, *αγόρασε*, con el acento en la antepenúltima."),
        cz(0, SENAL, "Τότε η γιαγιά μου ___ κεφτέδες κάθε Κυριακή. (μαγειρεύω)", "μαγείρευε", note="*κάθε Κυριακή*, en esa época: imperfecto, *μαγείρευε* («cocinaba»). El aoristo sería *μαγείρεψε*."),
        tr(0, "Ayer trabajé todo el día.", "Χθες δούλεψα όλη μέρα.", ["Χθες δούλεψα όλη τη μέρα.", "Χθες δούλεψα όλη την ημέρα.", "Δούλεψα όλη μέρα χθες.", "Δούλεψα όλη τη μέρα χθες.", "Χθες όλη μέρα δούλεψα.", "Εγώ χθες δούλεψα όλη μέρα.", "Χθες εργάστηκα όλη μέρα.", "Χθες εργάστηκα όλη τη μέρα."], "Duró todo el día, pero lo contás como un hecho entero: aoristo, igual que «trabajé» en castellano."),
        tr(0, "Cuando era chico, vivía en un pueblo.", "Όταν ήμουν παιδί, έμενα σε ένα χωριό.", ["Όταν ήμουν μικρός, έμενα σε ένα χωριό.", "Όταν ήμουν παιδί, έμενα σε χωριό.", "Όταν ήμουν μικρός, έμενα σε χωριό.", "Όταν ήμουν παιδί, ζούσα σε ένα χωριό.", "Όταν ήμουν μικρός, ζούσα σε ένα χωριό.", "Όταν ήμουν παιδί, ζούσα σε χωριό.", "Έμενα σε ένα χωριό όταν ήμουν παιδί.", "Έμενα σε ένα χωριό όταν ήμουν μικρός."], "«Vivía» es el fondo de una época: imperfecto, *έμενα* (o *ζούσα*). *έμεινα* sería «viví» o «me quedé»."),
        tr(0, "Esperamos dos horas en el aeropuerto.", "Περιμέναμε δύο ώρες στο αεροδρόμιο.", ["Περιμέναμε για δύο ώρες στο αεροδρόμιο.", "Περιμέναμε στο αεροδρόμιο δύο ώρες.", "Περιμέναμε στο αεροδρόμιο για δύο ώρες.", "Εμείς περιμέναμε δύο ώρες στο αεροδρόμιο.", "Στο αεροδρόμιο περιμέναμε δύο ώρες."], "*περιμένω* tiene una sola forma para los dos pasados: *περιμέναμε* es «esperamos» y «esperábamos». El *για* se puede poner o no."),
        ty(0, "Pasá a una sola vez: cambiá *κάθε μέρα* por *χθες* y poné el verbo en aoristo.", "Κάθε μέρα έτρωγα στο γραφείο.", "Χθες έφαγα στο γραφείο.", ["Χθες εγώ έφαγα στο γραφείο.", "Έφαγα στο γραφείο χθες."], "Con *χθες* es un hecho cerrado: *έτρωγα* («comía») pasa a *έφαγα* («comí»)."),
        fx(0, "Όταν ήμουν παιδί, έπαιξα κάθε μέρα στον δρόμο.", "έπαιξα", "έπαιζα", "aspecto", "*κάθε μέρα*, de chico: se repetía. Va el imperfecto, *έπαιζα* («jugaba»), con ζ."),
        di(0, "Τότε δεν είχαμε αυτοκίνητο και πηγαίναμε παντού με τα πόδια.", note="*πηγαίναμε* se escribe con η y αι; *παντού* lleva el acento al final. Los dos verbos pintan una época: imperfecto."),
        # parte 1 — los dos juntos: contar una anécdota (18-34)
        ch(1, "Elegí: «Leía cuando sonó el teléfono».", "Διάβαζα όταν ___ το τηλέφωνο. (χτυπάω)", "χτύπησε", ["χτύπησε", "χτυπούσε", "χτυπάει"], "El teléfono corta la lectura: es el hecho, en aoristo. «Leía cuando sonó», no «cuando sonaba»."),
        ch(1, "Elegí.", "Ενώ ___ στον δρόμο, είδα τον Πέτρο. (περπατάω, εγώ)", "περπατούσα", ["περπατούσα", "περπάτησα", "περπατάω"], "Después de *ενώ* («mientras») va el fondo, en imperfecto: *περπατούσα*."),
        ch(1, "¿Qué significa?", "Ενώ εγώ μαγείρευα, ο Νίκος κοιμόταν.", "Mientras yo cocinaba, Nikos dormía.", ["Mientras yo cocinaba, Nikos dormía.", "Cuando cociné, Nikos se durmió.", "Mientras yo cocino, Nikos duerme."], "Dos imperfectos con *ενώ*: dos cosas que pasaban a la vez."),
        ch(1, "¿Cuál es el aoristo?", "πέφτω (εγώ, χθες)", "έπεσα", ["έπεσα", "έπεφτα", "πέσω"], "*πέφτω* → *έπεσα*, con σ. *έπεφτα* es el imperfecto («me caía») y *έπεψα* no existe."),
        ch(1, "Elegí.", "Ο παππούς μου ___ το 2010. (πεθαίνω)", "πέθανε", ["πέθανε", "πέθαινε", "πεθαίνει"], "Un hecho con fecha: aoristo, *πέθανε* («murió»). *πέθαινε* sería «se estaba muriendo»."),
        ch(1, "¿Qué significa?", "Τον κατηγόρησαν, αλλά ήταν αθώος.", "Lo acusaron, pero era inocente.", ["Lo acusaron, pero era inocente.", "Lo acusaban, pero era culpable.", "Lo acusó, pero era inocente."], "*κατηγόρησαν* es aoristo, «ellos»: lo acusaron. *αθώος* es inocente; culpable es *ένοχος*."),
        li(1, "έπεσα", ["έπεσα", "έπεφτα", "έσπασα"], "*έπεσα*: me caí. *έπεφτα* es «me caía» y *έσπασα*, «rompí»."),
        cz(1, FONDO, "Καθώς ___ από το λεωφορείο, έπεσα. (κατεβαίνω, εγώ)", "κατέβαινα", note="*καθώς* («mientras») abre el fondo: imperfecto, *κατέβαινα* («bajaba»). El aoristo sería *κατέβηκα*."),
        cz(1, FONDO, "Έτρεχα στην αυλή και ξαφνικά ___. (πέφτω, εγώ)", "έπεσα", note="*ξαφνικά* trae el hecho: aoristo, *έπεσα*. «Corría y de repente me caí.»"),
        cz(1, FONDO, "Κοιμόμουν όταν ___ το ξυπνητήρι. (χτυπάω)", "χτύπησε", note="El despertador corta el sueño: aoristo, *χτύπησε* («sonó»)."),
        cz(1, FONDO, "Όταν έφτασα στο σπίτι, η Άννα ___ ήδη. (κοιμάμαι)", "κοιμόταν", ["κοιμότανε"], "Cuando llegué, ella ya estaba durmiendo: es el fondo, *κοιμόταν* («dormía»)."),
        tr(1, "Leía cuando sonó el teléfono.", "Διάβαζα όταν χτύπησε το τηλέφωνο.", ["Όταν χτύπησε το τηλέφωνο, διάβαζα.", "Εγώ διάβαζα όταν χτύπησε το τηλέφωνο.", "Διάβαζα όταν το τηλέφωνο χτύπησε.", "Διάβαζα, όταν χτύπησε το τηλέφωνο."], "El fondo en imperfecto (*διάβαζα*) y el hecho en aoristo (*χτύπησε*): como «leía» y «sonó»."),
        tr(1, "Mientras comíamos, vino Eleni.", "Ενώ τρώγαμε, ήρθε η Ελένη.", ["Την ώρα που τρώγαμε, ήρθε η Ελένη.", "Καθώς τρώγαμε, ήρθε η Ελένη.", "Ενώ τρώγαμε, η Ελένη ήρθε.", "Καθώς τρώγαμε, η Ελένη ήρθε.", "Ενώ εμείς τρώγαμε, ήρθε η Ελένη.", "Η Ελένη ήρθε ενώ τρώγαμε.", "Η Ελένη ήρθε καθώς τρώγαμε.", "Ήρθε η Ελένη ενώ τρώγαμε."], "*ενώ* (o *καθώς*) + imperfecto, *τρώγαμε*; lo que pasó, en aoristo, *ήρθε*. Y el nombre con su artículo: *η Ελένη*."),
        tr(1, "Me caí en la calle y rompí mis anteojos.", "Έπεσα στον δρόμο και έσπασα τα γυαλιά μου.", ["Έπεσα στον δρόμο κι έσπασα τα γυαλιά μου.", "Εγώ έπεσα στον δρόμο και έσπασα τα γυαλιά μου."], "Dos hechos seguidos, dos aoristos: *έπεσα* y *έσπασα*. «Caerse» no lleva «se» en griego."),
        ty(1, "Uní las dos oraciones con *όταν*: la primera es el fondo.", "Έβλεπα μια ταινία. Ήρθε ο Νίκος.", "Έβλεπα μια ταινία όταν ήρθε ο Νίκος.", ["Έβλεπα μια ταινία, όταν ήρθε ο Νίκος.", "Όταν ήρθε ο Νίκος, έβλεπα μια ταινία.", "Έβλεπα μια ταινία όταν ο Νίκος ήρθε.", "Όταν ήρθε ο Νίκος έβλεπα μια ταινία."], "*όταν* + aoristo trae el hecho que corta: «estaba viendo una película cuando vino Nikos»."),
        fx(1, "Ενώ περπάτησα στην παραλία, βρήκα ένα πορτοφόλι.", "περπάτησα", "περπατούσα", "aspecto", "Después de *ενώ* («mientras») va el imperfecto: *περπατούσα*. El hallazgo sí es aoristo: *βρήκα*."),
        di(1, "Ξαφνικά έπεσε το ποτήρι και έσπασε.", note="*ξαφνικά* lleva el acento al final; *έπεσε* y *έσπασε*, con σ. Dos hechos, dos aoristos."),
        # parte 2 — alguien, nadie, ni, todos (35-50)
        ch(2, "«No vino nadie a la fiesta.»", "Δεν ήρθε ___ στο πάρτι.", "κανένας", ["κανένας", "όλος", "ο ίδιος"], "«Nadie» es *κανένας*, y va con *δεν*, como en castellano «no vino nadie»."),
        ch(2, "«Alguien golpeó la puerta.»", "___ χτύπησε την πόρτα.", "Κάποιος", ["Κάποιος", "Κανένας", "Κάπου"], "«Alguien» es *κάποιος*. *κανένας* es «nadie» y pediría *δεν*; *κάπου* es «en algún lado»."),
        ch(2, "«No encuentro mis llaves en ningún lado.»", "Δεν βρίσκω τα κλειδιά μου ___.", "πουθενά", ["πουθενά", "κάπου", "παντού"], "«En ningún lado» es *πουθενά*, con *δεν*. *κάπου* es «en algún lado» y *παντού*, «en todas partes»."),
        ch(2, "«No vi a nadie.» ¿Cuál está bien?", "no vi a nadie", "Δεν είδα κανέναν.", ["Δεν είδα κανέναν.", "Είδα κανέναν.", "Κανέναν είδα."], "El negativo no alcanza solo: hace falta *δεν* delante del verbo. Y a quién ves va en acusativo: *κανέναν*."),
        ch(2, "«Yo tampoco.»", "– Δεν πεινάω. – ___ εγώ.", "Ούτε", ["Ούτε", "Και", "Όχι"], "Para sumarte a un «no», *ούτε εγώ*. *Και εγώ* es «yo también», y eso contesta a una frase afirmativa."),
        ch(2, "«Todos los chicos estaban en el patio.»", "___ τα παιδιά ήταν στην αυλή.", "Όλα", ["Όλα", "Όλοι", "Όλες"], "*τα παιδιά* es neutro plural: *όλα τα παιδιά*. *όλοι* es masculino y *όλες*, femenino."),
        li(2, "πουθενά", ["πουθενά", "παντού", "κάπου"], "*πουθενά*: en ningún lado. *παντού* es «en todas partes» y *κάπου*, «en algún lado»."),
        cz(2, "Completá con *κάπου*, *κάποτε* o *κάποιος*.", "Το κινητό μου είναι ___ εδώ, αλλά δεν το βλέπω. (en algún lado)", "κάπου", note="*κάπου*: en algún lado. Hace pareja con *πού;* (¿dónde?) y con su negativo *πουθενά*."),
        cz(2, "Completá con *πουθενά*, *κανένας* o *τίποτα*.", "Χθες δεν πήγαμε ___: μείναμε στο σπίτι. (a ningún lado)", "πουθενά", note="*πουθενά* vale para «en ningún lado» y «a ningún lado». Y el *δεν* sigue ahí."),
        cz(2, "Completá con la palabra que falta.", "Δεν έχω ούτε χρόνο ___ λεφτά. (ni)", "ούτε", note="«Ni… ni…» es *ούτε… ούτε…*, con *δεν* delante del verbo: *δεν έχω ούτε χρόνο ούτε λεφτά*."),
        cz(2, "Completá con *ίδιος* en la forma que corresponde.", "Έχουμε το ___ όνομα: τον λένε Νίκο και με λένε Νίκο. (mismo)", "ίδιο", note="*το όνομα* es neutro: *το ίδιο όνομα*. «El mismo» concuerda como un adjetivo: *ο ίδιος, η ίδια, το ίδιο*."),
        tr(2, "Nadie sabía nada.", "Κανένας δεν ήξερε τίποτα.", ["Κανείς δεν ήξερε τίποτα.", "Δεν ήξερε κανένας τίποτα.", "Δεν ήξερε κανείς τίποτα.", "Δεν ήξερε τίποτα κανένας.", "Δεν ήξερε τίποτα κανείς.", "Κανένας δεν ήξερε τίποτε.", "Κανείς δεν ήξερε τίποτε."], "En castellano «nadie sabía» va sin «no»; en griego el *δεν* se queda: *κανένας δεν ήξερε*. Y *ήξερα* es el único pasado de *ξέρω*."),
        tr(2, "No vino ni Nikos ni María.", "Δεν ήρθε ούτε ο Νίκος ούτε η Μαρία.", ["Δεν ήρθαν ούτε ο Νίκος ούτε η Μαρία.", "Ούτε ο Νίκος ούτε η Μαρία ήρθαν.", "Ούτε ο Νίκος ούτε η Μαρία ήρθε.", "Ούτε ο Νίκος ήρθε ούτε η Μαρία.", "Δεν ήρθε ο Νίκος ούτε η Μαρία."], "*ούτε… ούτε…* es «ni… ni…». Y los nombres llevan su artículo: *ο Νίκος*, *η Μαρία*."),
        ty(2, "Decí lo contrario, con *κανένας*.", "Ήρθαν όλοι.", "Δεν ήρθε κανένας.", ["Δεν ήρθε κανείς.", "Κανένας δεν ήρθε.", "Κανείς δεν ήρθε."], "Lo contrario de *όλοι* (todos) es *κανένας* (nadie), con el verbo en singular y con *δεν*."),
        fx(2, "Χθες είδα κανέναν στην πλατεία.", "είδα", "δεν είδα", "negacion", "*κανέναν* pide *δεν* delante del verbo: *δεν είδα κανέναν*, «no vi a nadie»."),
        di(2, "Όλος ο κόσμος ήταν στην πλατεία, αλλά εγώ δεν ήξερα κανέναν.", note="*όλος ο κόσμος*, con el artículo detrás de *όλος*; *κανέναν* termina en ν porque es acusativo masculino."),
        # lo que la lección explicaba y casi no se practicaba
        bl(7, ch(2, "Elegí la forma correcta.", "Τι ωραίος ___ σήμερα! Πάμε στη θάλασσα;", "καιρός", ["καιρός", "χρόνος", "τόπος"], "Es el del cielo → *καιρός*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Έχω πάει στην Κρήτη τρεις ___.", "φορές", ["φορές", "ώρες", "χρόνοι"], "Se cuentan: una, dos, tres → *φορά*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Ο ___ περνάει γρήγορα όταν είμαστε μαζί.", "χρόνος", ["χρόνος", "καιρός", "δρόμος"], "El que pasa → *χρόνος*.")),
        bl(7, cz(2, "Completá.", "Σε περίμενα πολλή ___ στη στάση. (un buen rato)", "ώρα", note="*Πολλή ώρα* es «un buen rato».")),
        bl(7, cz(2, "Completá.", "Την πρώτη ___ δεν κατάλαβα τίποτα. (vez)", "φορά", note="Primera, segunda, tercera → *φορά*.")),
    ],
    "lecturas": [
        {
            "emoji": "⚖️",
            "title": "Η δίκη του Σωκράτη (399 π.Χ.)",
            "tema": "historia",
            "grammar": "Imperfecto para el fondo y aoristo para los hechos; κανένας, όλοι, ο ίδιος, ούτε",
            "text": (
                "Το 399 π.Χ. ο Σωκράτης ήταν εβδομήντα χρονών. Για πολλά χρόνια περπατούσε κάθε μέρα στην αγορά και ρωτούσε τους ανθρώπους: "
                "«Τι είναι δίκαιο;» Κανένας δεν ήξερε την απάντηση, ούτε ο ίδιος. Οι νέοι τον αγαπούσαν· κάποιοι άλλοι θύμωναν.\n\n"
                "Τότε τρεις πολίτες, ο Μέλητος, ο Άνυτος και ο Λύκων, τον κατηγόρησαν για δύο πράγματα: δεν πίστευε στους θεούς της πόλης "
                "και χαλούσε τους νέους. Οι δικαστές ήταν πεντακόσιοι, όλοι απλοί πολίτες. Ο Σωκράτης μίλησε ο ίδιος. Δεν ζήτησε συγγνώμη.\n\n"
                "Οι δικαστές τον βρήκαν ένοχο, αλλά όχι όλοι: πολλοί ψήφισαν «αθώος». Μετά ο Μέλητος ζήτησε ποινή θανάτου, και το δικαστήριο είπε ναι.\n\n"
                "Ο Σωκράτης έμεινε στη φυλακή περίπου έναν μήνα. Ενώ περίμενε, μιλούσε με τους φίλους του για την ψυχή. "
                "Ο φίλος του ο Κρίτων ήθελε να τον βοηθήσει να φύγει. Ο Σωκράτης δεν δέχτηκε. Σε ένα βιβλίο του Πλάτωνα εξηγεί γιατί: "
                "έζησε όλη του τη ζωή με τους νόμους της πόλης και δεν ήθελε να τους αφήσει.\n\n"
                "Ένα βράδυ ήπιε το κώνειο και πέθανε ανάμεσα στους φίλους του. Από τότε οι φιλόσοφοι ρωτούν: μπορεί η πλειοψηφία να κάνει λάθος;"
            ),
            "gloss": {
                "νέους": "jóvenes",
                "εβδομήντα": "setenta", "πολλά": "muchos", "θύμωναν": "se enojaban",
                "πίστευε": "creía", "χαλούσε": "echaba a perder, corrompía", "πεντακόσιοι": "quinientos",
                "απλοί": "simples, comunes", "ζήτησε": "pidió", "πολλοί": "muchos", "ψήφισαν": "votaron",
                "περίπου": "más o menos", "ψυχή": "alma", "εξηγεί": "explica", "κώνειο": "cicuta",
                "πλειοψηφία": "mayoría", "λάθος": "error (κάνω λάθος: equivocarse)",
            },
            "questions": [
                ["¿Cómo se defendió Sócrates delante de los jueces?", ["habló él mismo, sin pedir perdón", "habló él mismo y pidió perdón", "habló por él su amigo Critón"], "habló él mismo, sin pedir perdón"],
                ["¿Quiénes eran los jueces?", ["quinientos ciudadanos comunes", "los tres ciudadanos que lo acusaron", "quinientos filósofos y políticos"], "quinientos ciudadanos comunes"],
                ["¿De qué hablaba con sus amigos en la cárcel?", ["del alma", "del juicio", "de su familia"], "del alma"],
            ],
            "vf": [
                ["Ο Σωκράτης έμεινε στη φυλακή περίπου έναν μήνα.", "σωστό"],
                ["Όλοι οι δικαστές βρήκαν τον Σωκράτη ένοχο.", "λάθος", "όχι όλοι: πολλοί ψήφισαν «αθώος»"],
                ["Η γυναίκα του Σωκράτη ήταν στο δικαστήριο.", "δεν αναφέρεται"],
                ["Ο Σωκράτης έφυγε από τη φυλακή με τον Κρίτωνα.", "λάθος", "Ο φίλος του ο Κρίτων ήθελε να τον βοηθήσει να φύγει. Ο Σωκράτης δεν δέχτηκε."],
                ["Ο Πλάτων ήταν στη φυλακή εκείνο το βράδυ.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los indefinidos: nadie, el mismo, algunos, otros, todos, toda",
                     "targets": ["κανένας", "ίδιος", "κάποιοι", "άλλοι", "όλοι", "όλη"]},
        },
        {
            "emoji": "🧳",
            "title": "Ένα ταξίδι που πήγε στραβά",
            "tema": "vida",
            "grammar": "El relato de un viaje: fondo en imperfecto, hechos en aoristo; ενώ, καθώς, ξαφνικά, πουθενά, κάποιος",
            "text": (
                "Πέρσι τον Ιούλιο πήγα στην Ελλάδα. Λοιπόν, ακούστε τι συνέβη.\n\n"
                "Η πτήση μου έφευγε από το Μπουένος Άιρες στις δέκα το βράδυ. Έφτασα στο αεροδρόμιο νωρίς, αλλά η πτήση είχε καθυστέρηση: τρεις ώρες. "
                "Περίμενα, διάβαζα, έπινα καφέδες. Κανένας δεν μας έλεγε τίποτα.\n\n"
                "Στη Ρώμη έτρεξα πολύ, αλλά έχασα τη δεύτερη πτήση. Η άλλη έφευγε το άλλο πρωί. Κοιμήθηκα σε μια καρέκλα του αεροδρομίου.\n\n"
                "Επιτέλους έφτασα στην Αθήνα. Ενώ όλοι οι άλλοι έπαιρναν τις βαλίτσες τους, εγώ περίμενα. Η βαλίτσα μου δεν ήταν πουθενά. "
                "Ρώτησα έναν υπάλληλο. «Ίσως είναι ακόμα στη Ρώμη», μου είπε. «Ίσως κάπου αλλού.»\n\n"
                "Έφυγα από το αεροδρόμιο χωρίς ρούχα και χωρίς οδοντόβουρτσα. Καθώς έβγαινα, έβρεχε. Τον Ιούλιο! Στην Αθήνα!\n\n"
                "Το βράδυ όμως καθόμουν σε μια ταβέρνα στην Πλάκα, με ένα καινούριο μπλουζάκι, και έτρωγα κεφτέδες. "
                "Ξαφνικά χτύπησε το κινητό μου: η βαλίτσα ήταν στο ξενοδοχείο. Κάποιος την έφερε από τη Ρώμη. "
                "Την ίδια στιγμή ο σερβιτόρος μου έφερε ένα γλυκό «από το μαγαζί». Τελικά, δεν ήταν κακό ταξίδι."
            ),
            "gloss": {
                "αλλού": "en otro lado", "ρούχα": "ropa", "οδοντόβουρτσα": "cepillo de dientes",
                "όμως": "pero, sin embargo", "καινούριο": "nuevo", "μπλουζάκι": "remera",
                "μαγαζί": "local, negocio (από το μαγαζί: invita la casa)", "τελικά": "al final", "κακό": "malo",
                "έπαιρναν": "agarraban, retiraban (imperfecto de παίρνω)", "ακούστε": "escuchen",
            },
            "questions": [
                ["¿Dónde durmió en Roma?", ["en una silla del aeropuerto", "en un hotel del aeropuerto", "en un hotel del centro"], "en una silla del aeropuerto"],
                ["¿Qué pasó con la valija?", ["alguien la trajo desde Roma", "él volvió a Roma a buscarla", "la encontró un empleado en Atenas"], "alguien la trajo desde Roma"],
                ["¿Qué estaba haciendo cuando sonó el celular?", ["comía albóndigas en una taberna", "comía un postre en una taberna", "se compraba ropa nueva en Plaka"], "comía albóndigas en una taberna"],
            ],
            "vf": [
                ["Ο σερβιτόρος έφερε ένα γλυκό.", "σωστό"],
                ["Ο υπάλληλος ήξερε πού ήταν η βαλίτσα.", "λάθος", "«Ίσως είναι ακόμα στη Ρώμη», μου είπε."],
                ["Το εισιτήριο για την Ελλάδα ήταν πολύ ακριβό.", "δεν αναφέρεται"],
                ["Η πτήση από το Μπουένος Άιρες δεν έφυγε στις δέκα.", "σωστό"],
                ["Όταν έφτασε στην Αθήνα, ο καιρός δεν ήταν καλός.", "σωστό"],
            ],
            "hunt": {"label": "Tocá los imperfectos (no cuentan ήταν, είχε ni περίμενα, que no tienen otra forma)",
                     "targets": ["έφευγε", "διάβαζα", "έπινα", "έλεγε", "έπαιρναν", "έβγαινα", "έβρεχε", "καθόμουν", "έτρωγα"]},
        },
    ],
}
