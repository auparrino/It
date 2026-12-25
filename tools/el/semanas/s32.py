# -*- coding: utf-8 -*-
"""Semana 32 — Θα ήθελα να σας ρωτήσω.  θα + imperfecto (cortesía y suposición), μακάρι, ας y el registro formal."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

CORT = "Completá con θα + imperfecto."

WEEK = {
    "week": 32,
    "title": "Θα ήθελα να σας ρωτήσω",
    "level": "B1",
    "focus": "La semana pasada viste θα + imperfecto en el condicional (αν είχα χρόνο, θα ερχόμουν). Ahora sale solo, sin αν: para pedir con cortesía, para suponer y para desear. Con μακάρι, ας y el trato de usted ya podés escribir un mail formal.",
    "fare": "Pedir algo con cortesía, tratar de usted, suponer lo que pasa o lo que pasó, desear algo (ojalá) y proponer (vayamos); escribir un mail formal a un hotel: el saludo, el pedido, el reclamo sin pelear, el adjunto y el cierre.",
    "tema": "θα ήθελα, θα μπορούσατε να…;, θα ήταν (suposición), μακάρι να, ας, el usted con εσείς, el mail formal; la ciudad y la felicidad en Aristóteles",
    "keys": [
        "*θα* + imperfecto es el condicional del castellano: *θα ήθελα* (quisiera), *θα μπορούσατε* (podría usted), *θα ήταν* (sería).",
        "Para pedir con cortesía: *Θα μπορούσατε να…;* y *Θα σας ενοχλούσε αν…;*",
        "El usted es *εσείς*, segunda del plural: *θέλετε;*, *σας*. Pero el adjetivo va en singular si es una persona: *είστε έτοιμη;*",
        "La suposición, como «estará» y «serían» del castellano: *θα είναι στο γραφείο*, *θα ήταν δέκα η ώρα*.",
        "*μακάρι να* + subjuntivo (ojalá venga), + imperfecto (ojalá estuviera), + pluscuamperfecto (ojalá hubiera sabido).",
        "*ας* + subjuntivo para proponer o dejar hacer: *ας πάμε*, *ας περιμένει*; negación *ας μην*.",
    ],
    "lesson": {
        "intro": "Hasta acá pedías con *θέλω* y *μπορείς*. Se entiende, pero en una recepción, en una oficina o en un mail suena seco. El griego suaviza igual que el castellano: pasa el verbo al condicional. Y el condicional ya lo tenés: es *θα* + imperfecto, el mismo de *αν είχα χρόνο, θα ερχόμουν*. Esta semana lo usamos para pedir, para suponer y para desear, y lo juntamos todo en un mail formal.",
        "parts": [
            {"h": "Pedir con cortesía y tratar de usted", "blocks": [0, 1, 2]},
            {"h": "Suponer, desear y proponer", "blocks": [3, 4, 5]},
            {"h": "El mail formal", "blocks": [6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "Θα ήθελα: el «quisiera» griego",
                "r": "Compará *Θέλω έναν καφέ* (quiero un café) con *Θα ήθελα έναν καφέ* (quisiera un café). La segunda es **θα + imperfecto**, el condicional que viste en la semana 31, ahora sin *αν*: el pedido queda «en el aire» y por eso suena amable. Es lo que hace el castellano con «querría» o «quisiera». Fijate en el aumento: *ήθελα* lo lleva, pero *θέλαμε, θέλατε* no, porque ya tienen tres sílabas.",
                "table": {"head": ["", "θα + ήθελα", "En castellano"], "rows": [
                    ["εγώ", "θα ήθελα", "quisiera, querría"],
                    ["εσύ", "θα ήθελες", "querrías"],
                    ["αυτός, αυτή", "θα ήθελε", "querría"],
                    ["εμείς", "θα θέλαμε", "querríamos"],
                    ["εσείς", "θα θέλατε", "querrían; querría usted"],
                    ["αυτοί", "θα ήθελαν", "querrían (ellos)"],
                ]},
                "ex": [
                    ["*Θα ήθελα* ένα δωμάτιο με θέα, παρακαλώ.", "Quisiera una habitación con vista, por favor."],
                    ["Τι *θα θέλατε* να πιείτε;", "¿Qué querría tomar? / ¿Qué querrían tomar?"],
                    ["*Θα θέλαμε* δύο εισιτήρια για το πλοίο.", "Querríamos dos pasajes para el barco."],
                    ["*Θα ήθελα* να σας ρωτήσω κάτι.", "Quisiera preguntarle algo."],
                ],
                "warn": "No lo cambies por *θα θέλω*: eso es futuro, «voy a querer». Y *ήθελα* solo, sin *θα*, es «quería»: en la calle también se oye para pedir (*ήθελα να σας ρωτήσω…*), pero lo más cortés y lo más seguro es *θα ήθελα*.",
                "tip": "Ya lo decías desde la semana 9 como fórmula. Ahora sabés de dónde sale: *θα* + *ήθελα*, el imperfecto de *θέλω*.",
                "q": [
                    q("¿Cómo se dice «quisiera»?", "θα ήθελα", ["θα ήθελα", "θα θέλω", "ήθελα"],
                      why="*θα* con imperfecto es «quisiera»; *θα θέλω* es «voy a querer»."),
                    q("«Querríamos» es…", "θα θέλαμε", ["θα θέλαμε", "θα ήθελαν", "θα θέλουμε"],
                      why="«Nosotros» es *-αμε*, y con tres sílabas no lleva *ή-*: *θα θέλαμε*."),
                    q("*θα θέλω* quiere decir…", "voy a querer", ["voy a querer", "quisiera", "quería"],
                      why="*Θέλω* es presente: con *θα*, futuro. «Quisiera» lleva el imperfecto: *θα ήθελα*."),
                ],
            },
            {
                "h": "Θα μπορούσατε να…; Pedir sin mandar",
                "r": "Para pedirle algo a alguien, el griego usa la misma receta: *Μπορείτε να…;* (¿puede…?) → *Θα μπορούσατε να…;* (¿podría…?). Los verbos en -ώ hacen el imperfecto en *-ούσα*, como *μπορούσα*: *ενοχλώ* → *θα σας ενοχλούσε;* (¿le molestaría?), *παρακαλώ* → *θα σας παρακαλούσα να…* (le rogaría que…). Después de *αν* va el imperfecto, como en la semana 31: *αν άνοιγα*.",
                "table": {"head": ["Directo", "Con cortesía", "En castellano"], "rows": [
                    ["Μπορείτε να…;", "Θα μπορούσατε να…;", "¿podría…?"],
                    ["Σας ενοχλεί αν…;", "Θα σας ενοχλούσε αν…;", "¿le molestaría si…?"],
                    ["Σας παρακαλώ να…", "Θα σας παρακαλούσα να…", "le rogaría que…"],
                    ["Είναι καλύτερα να…", "Θα ήταν καλύτερα να…", "sería mejor…"],
                ]},
                "ex": [
                    ["*Θα μπορούσατε* να μου πείτε πού είναι η είσοδος;", "¿Podría decirme dónde está la entrada?"],
                    ["*Θα σας ενοχλούσε* αν άνοιγα το παράθυρο;", "¿Le molestaría si abriera la ventana?"],
                    ["*Θα σας παρακαλούσα* να μου απαντήσετε σύντομα.", "Le rogaría que me contestara pronto."],
                    ["*Θα ήταν* καλύτερα να έρθετε το πρωί.", "Sería mejor que viniera a la mañana."],
                    ["*Θα μπορούσες* να με βοηθήσεις λίγο;", "¿Podrías ayudarme un poco?"],
                ],
                "warn": "Después de *να* va el subjuntivo de siempre, no otro imperfecto: *θα μπορούσατε να κλείσετε*, no *να κλείνατε*. El castellano pone el condicional solo en el primer verbo («¿podría cerrar?»), y el griego también: lo único que cambia es *μπορείτε* → *θα μπορούσατε*.",
                "tip": "*ενοχλώ* (molestar) viene de *όχλος*, «la multitud», de donde sale «oclocracia»: el gobierno de la muchedumbre. Lo que molesta es lo que te «amontona».",
                "q": [
                    q("¿Cómo se dice «¿podría…?»?", "Θα μπορούσατε να…;", ["Θα μπορούσατε να…;", "Θα μπορέσετε να…;", "Μπορούσατε να…;"],
                      why="Lo que hace amable el pedido es *θα* + imperfecto. *Θα μπορέσετε* es «¿va a poder?»."),
                    q("«¿Le molestaría si…?» es…", "Θα σας ενοχλούσε αν…;", ["Θα σας ενοχλούσε αν…;", "Θα σας ενοχλήσει αν…;", "Σας ενόχλησε αν…;"],
                      why="«Molestaría» es *θα* con imperfecto: *ενοχλούσε*; *θα σας ενοχλήσει* es «le va a molestar»."),
                    q("¿Qué va después de *θα μπορούσατε να*?", "el subjuntivo de siempre", ["el subjuntivo de siempre", "otro imperfecto", "el infinitivo"],
                      why="*Να* sigue pidiendo su forma de siempre: *να μου πείτε*. Lo cortés ya está en *θα μπορούσατε*."),
                ],
            },
            {
                "h": "El usted es εσείς",
                "r": "Acá el castellano engaña. Nuestro «usted» va con el verbo en tercera persona (¿usted quiere?); el griego trata de usted con la **segunda del plural**: *εσείς*, *θέλετε*, *σας*. A un señor solo: *Κύριε Νίκο, θέλετε έναν καφέ;* La tercera persona (*θέλει*) habla de otro, nunca de vos. Lo que sí queda en singular es el **adjetivo**: si le hablás a una sola persona, el adjetivo va en su género y en singular, aunque el verbo esté en plural.",
                "table": {"head": ["De vos", "De usted", "En castellano"], "rows": [
                    ["Θέλεις;", "Θέλετε;", "¿querés? / ¿quiere?"],
                    ["Τι κάνεις;", "Τι κάνετε;", "¿cómo andás? / ¿cómo está?"],
                    ["Το βιβλίο σου", "Το βιβλίο σας", "tu libro / su libro"],
                    ["Είσαι έτοιμη;", "Είστε έτοιμη;", "¿estás lista? / ¿está lista?"],
                    ["Περίμενε!", "Περιμένετε!", "¡esperá! / ¡espere!"],
                    ["Συγγνώμη…", "Με συγχωρείτε…", "perdoná / disculpe"],
                ]},
                "ex": [
                    ["Κυρία Παπαδοπούλου, *είστε* έτοιμη;", "Señora Papadopulu, ¿está lista?"],
                    ["Κύριε Παπαδόπουλε, *θέλετε* ένα ποτήρι νερό;", "Señor Papadópulos, ¿quiere un vaso de agua?"],
                    ["*Με συγχωρείτε*, πού είναι ο σταθμός;", "Disculpe, ¿dónde está la estación?"],
                    ["Πώς μπορώ να *σας* εξυπηρετήσω;", "¿En qué puedo atenderlo?"],
                ],
                "warn": "El error típico del hispanohablante: *Κύριε, θέλει καφέ;* Eso es «¿(él) quiere café?». Con usted, siempre la segunda del plural: *θέλετε*. Y no pongas el adjetivo en plural por arrastre: a una señora, *είστε κουρασμένη;*, no *κουρασμένες*.",
                "tip": "*κύριος* hace *κύριε* cuando llamás a alguien, y los apellidos en -ος también: *κύριε Παπαδόπουλε*. Los femeninos no cambian: *κυρία Παπαδοπούλου*.",
                "more": ["*συγχωρώ* es «perdonar»: *με συγχωρείτε* (disculpe) es la fórmula de usted; a un amigo, *συγγνώμη* o *με συγχωρείς*."],
                "q": [
                    q("¿Cómo le preguntás a un señor «¿quiere un café?»?", "Θέλετε έναν καφέ;", ["Θέλετε έναν καφέ;", "Θέλει έναν καφέ;", "Θέλεις έναν καφέ;"],
                      why="Un señor es *εσείς*: *θέλετε*. *Θέλει* preguntaría por otro, y *θέλεις* es de vos."),
                    q("A una señora: «¿está cansada?»", "Είστε κουρασμένη;", ["Είστε κουρασμένη;", "Είστε κουρασμένες;", "Είναι κουρασμένη;"],
                      why="El verbo va en plural, *είστε*, pero ella es una: *κουρασμένη*, en singular."),
                    q("«Disculpe» es…", "Με συγχωρείτε", ["Με συγχωρείτε", "Με συγχωρεί", "Συγχωρώ"],
                      why="*Με* y el verbo en «usted»: *συγχωρείτε*. *Συγχωρεί* sería «él me perdona»."),
                ],
            },
            {
                "h": "Θα είναι, θα ήταν: suponer",
                "r": "El castellano tiene un truco que el griego comparte: el futuro y el condicional sirven para **suponer**. «No contesta: estará en la oficina» es *Δεν απαντάει: θα είναι στο γραφείο*. «Cuando se fue, serían las diez» es *Όταν έφυγε, θα ήταν δέκα η ώρα*. *θα* + presente supone sobre ahora; *θα* + imperfecto, sobre antes.",
                "table": {"head": ["Suposición", "Sobre…", "En castellano"], "rows": [
                    ["θα είναι στο σπίτι", "ahora", "estará en casa"],
                    ["θα έχει πολλή δουλειά", "ahora", "tendrá mucho trabajo"],
                    ["θα ήταν δέκα η ώρα", "antes", "serían las diez"],
                    ["θα ήταν κουρασμένος", "antes", "estaría cansado"],
                ]},
                "ex": [
                    ["Ο Νίκος δεν απαντάει. *Θα είναι* στο μάθημα.", "Nikos no contesta. Estará en clase."],
                    ["Η Άννα δεν ήρθε ακόμα. *Θα έχει* πολλή δουλειά.", "Anna todavía no vino. Tendrá mucho trabajo."],
                    ["Όταν τον είδα, *θα ήταν* περίπου πενήντα χρονών.", "Cuando lo vi, tendría unos cincuenta años."],
                    ["Δεν μίλησε όλο το βράδυ. *Θα ήταν* στενοχωρημένη.", "No habló en toda la noche. Estaría mal."],
                ],
                "warn": "Sin contexto, *θα είναι εκεί* puede ser «va a estar ahí» (futuro) o «estará ahí» (supongo): lo decide la situación, igual que en castellano. «Debe de estar» también se dice *πρέπει να είναι*; el «estará» castellano es *θα είναι*.",
                "tip": "Si en castellano podés decir «estará» o «serían» pensando «supongo», en griego va *θα*: el mismo molde en las dos lenguas.",
                "more": ["Para algo ya hecho también vas a oír *θα έχει φύγει* (ya se habrá ido), con el futuro perfecto de la semana 27."],
                "q": [
                    q("«Estará en casa» (supongo) es…", "θα είναι στο σπίτι", ["θα είναι στο σπίτι", "ήταν στο σπίτι", "είναι στο σπίτι"],
                      why="*θα είναι* también es suponer, como «estará»; *είναι* solo es darlo por cierto."),
                    q("«Serían las diez» es…", "θα ήταν δέκα η ώρα", ["θα ήταν δέκα η ώρα", "θα είναι δέκα η ώρα", "ήταν δέκα η ώρα"],
                      why="La suposición sobre el pasado es *θα ήταν*; *θα είναι* es sobre ahora."),
                ],
            },
            {
                "h": "Μακάρι: ojalá",
                "r": "*μακάρι* es «ojalá», y como «ojalá» pide el verbo que sigue con *να*. El tiempo del verbo dice cuánto esperás: **subjuntivo** si puede pasar (*μακάρι να έρθει*, ojalá venga), **imperfecto** si hoy no es así (*μακάρι να ήμουν στην Κρήτη*, ojalá estuviera en Creta) y **pluscuamperfecto** si ya no tiene arreglo (*μακάρι να το είχα μάθει*, ojalá lo hubiera sabido). Solo, como respuesta, *Μακάρι!* es «¡ojalá!».",
                "table": {"head": ["Μακάρι να…", "Qué deseo", "En castellano"], "rows": [
                    ["μακάρι να έρθει", "que puede cumplirse", "ojalá venga"],
                    ["μακάρι να βρέξει", "que puede cumplirse", "ojalá llueva"],
                    ["μακάρι να ήμουν πλούσιος", "contra lo que hay hoy", "ojalá fuera rico"],
                    ["μακάρι να είχα χρόνο", "contra lo que hay hoy", "ojalá tuviera tiempo"],
                    ["μακάρι να το είχα μάθει", "sobre el pasado", "ojalá lo hubiera sabido"],
                ]},
                "ex": [
                    ["*Μακάρι να* έρθει και ο Πέτρος!", "¡Ojalá venga también Petros!"],
                    ["*Μακάρι να* ήμασταν στην παραλία τώρα.", "Ojalá estuviéramos en la playa ahora."],
                    ["*Μακάρι να* το είχα μάθει πριν.", "Ojalá lo hubiera sabido antes."],
                    ["Θα κερδίσουμε; – *Μακάρι!*", "¿Vamos a ganar? – ¡Ojalá!"],
                ],
                "warn": "Después de *μακάρι* no va *θα*: *μακάρι να έρθει*, no *μακάρι θα έρθει*. Y para el pasado vas a oír también el imperfecto solo (*μακάρι να το ήξερα*): en la calle se usa para los dos, pero el pluscuamperfecto es el que no deja dudas.",
                "tip": "*μακάρι* viene de *μακάριος*, «feliz, bienaventurado»: de ahí el nombre Macario. Y «ojalá» viene del árabe «si Dios quiere»: las dos lenguas desean mirando al cielo.",
                "q": [
                    q("«Ojalá venga» es…", "μακάρι να έρθει", ["μακάρι να έρθει", "μακάρι θα έρθει", "ας έρθει"],
                      why="*μακάρι* va siempre con *να*; *ας έρθει* es «que venga»."),
                    q("«Ojalá estuviera en Creta» es *Μακάρι να…*", "ήμουν στην Κρήτη", ["ήμουν στην Κρήτη", "είμαι στην Κρήτη", "θα ήμουν στην Κρήτη"],
                      why="Hoy no estás ahí: *να* con imperfecto, *ήμουν*."),
                    q("¿Qué tiempo va en «ojalá lo hubiera sabido»?", "el pluscuamperfecto: να το είχα μάθει", ["el pluscuamperfecto: να το είχα μάθει", "el presente: να το ξέρω", "el futuro: θα το ξέρω"],
                      why="Ya no se puede cambiar: *να* con *είχα*, *να το είχα μάθει*."),
                ],
            },
            {
                "h": "Ας: vayamos, que espere",
                "r": "*ας* + subjuntivo sirve para dos cosas que el castellano dice con el subjuntivo solo. Con **nosotros**, propone: *ας πάμε* (vayamos), *ας το αφήσουμε* (dejémoslo). Con **él, ella, ellos**, deja hacer o acepta: *ας περιμένει* (que espere), *ας έρθει* (que venga, si quiere). La negación es *ας μην*: *ας μην το πούμε* (no lo digamos).",
                "table": {"head": ["Con ας", "En castellano", "Para qué"], "rows": [
                    ["ας πάμε", "vayamos", "proponer"],
                    ["ας το αφήσουμε για αύριο", "dejémoslo para mañana", "proponer"],
                    ["ας καθίσουμε", "sentémonos", "proponer"],
                    ["ας μην μιλήσουμε τώρα", "no hablemos ahora", "proponer que no"],
                    ["ας περιμένει", "que espere", "dejar hacer"],
                    ["ας έρθουν", "que vengan", "dejar hacer"],
                ]},
                "ex": [
                    ["Είναι αργά. *Ας* πάμε σπίτι.", "Es tarde. Vayamos a casa."],
                    ["*Ας* το αφήσουμε για αύριο.", "Dejémoslo para mañana."],
                    ["Ο κύριος Νίκος είναι στο τηλέφωνο. *Ας* περιμένει λίγο.", "El señor Nikos está en el teléfono. Que espere un poco."],
                    ["*Ας μην* μιλήσουμε τώρα για τη δουλειά.", "No hablemos ahora del trabajo."],
                    ["*Ας* ελπίσουμε ότι θα έχει καλό καιρό.", "Esperemos que haga buen tiempo."],
                ],
                "warn": "*ας* no es «ojalá»: *ας έρθει* es «que venga» (por mí, está bien); «ojalá venga» es *μακάρι να έρθει*. Y con *ας* no va *να*: *ας πάμε*, no *ας να πάμε*.",
                "tip": "*Ας ελπίσουμε* (esperemos) cierra muy bien un mail: es cortés y no promete nada.",
                "q": [
                    q("«Vayamos» es…", "ας πάμε", ["ας πάμε", "μακάρι να πάμε", "πήγαμε"],
                      why="*Ας* + la forma de *να*: *ας πάμε*. *Μακάρι* es «ojalá», y *πήγαμε*, «fuimos»."),
                    q("«Que espere» es…", "ας περιμένει", ["ας περιμένει", "θα περίμενε", "περίμενε"],
                      why="*Ας* sirve también para otro: *ας περιμένει*. *Θα περίμενε* es «esperaría»."),
                    q("«No lo digamos» es…", "ας μην το πούμε", ["ας μην το πούμε", "ας δεν το πούμε", "μην ας το πούμε"],
                      why="*Ας* se niega con *μην*, detrás: *ας μην*. *Δεν* no va con deseos ni órdenes."),
                ],
            },
            {
                "h": "Pedir y quejarse sin pelear",
                "r": "En un mail formal se usa todo lo de esta semana. Para pedir: *Θα ήθελα…*, *Θα μπορούσατε να…;*, *Θα σας παρακαλούσα να…*. Para quejarse sin pelear, se informa en lugar de acusar: *Θα ήθελα να σας ενημερώσω ότι…* (quisiera informarle que…). Y para disculparse: *Ζητώ συγγνώμη για…*",
                "table": {"head": ["Para…", "Griego", "En castellano"], "rows": [
                    ["pedir", "Θα ήθελα να κάνω μια κράτηση.", "Quisiera hacer una reserva."],
                    ["pedir", "Θα μπορούσατε να ακυρώσετε την κράτηση;", "¿Podría cancelar la reserva?"],
                    ["preguntar", "Θα ήθελα μια πληροφορία.", "Quisiera un dato."],
                    ["quejarse", "Θα ήθελα να σας ενημερώσω ότι…", "Quisiera informarle que…"],
                    ["disculparse", "Ζητώ συγγνώμη για την καθυστέρηση.", "Pido disculpas por la demora."],
                    ["agradecer", "Σας ευχαριστώ για την εξυπηρέτηση.", "Le agradezco la atención."],
                ]},
                "ex": [
                    ["*Θα ήθελα να σας ενημερώσω ότι* το δωμάτιο δεν ήταν καθαρό.", "Quisiera informarle que la habitación no estaba limpia."],
                    ["Υπάρχει ένα *διαθέσιμο* δωμάτιο για το Σάββατο;", "¿Hay una habitación disponible para el sábado?"],
                    ["Ο *πελάτης* ζήτησε την *ακύρωση* της κράτησης.", "El cliente pidió la cancelación de la reserva."],
                    ["Η υπάλληλος ήταν πολύ *ευγενική*.", "La empleada fue muy amable."],
                ],
                "warn": "«Pedir» es *ζητάω*: sirve para pedir algo (*ζήτησα τον λογαριασμό*) y para pedir disculpas (*ζητώ συγγνώμη*). «Preguntar» es otro verbo, *ρωτάω*: no los mezcles. Y *παρακαλώ* es rogar, más formal.",
                "tip": "*ευγενικός* (amable) viene de *ευ* (bien) + *γένος* (linaje): el «bien nacido», como el nombre Eugenio.",
                "q": [
                    q("¿Cómo te quejás sin pelear?", "Θα ήθελα να σας ενημερώσω ότι…", ["Θα ήθελα να σας ενημερώσω ότι…", "Ντροπή σας!", "Δεν μου αρέσει τίποτα."],
                      why="*Θα ήθελα να σας ενημερώσω* dice lo mismo sin atacar. *Ντροπή σας* es «¡qué vergüenza!»."),
                    q("«Le agradezco la atención» es…", "Σας ευχαριστώ για την εξυπηρέτηση.", ["Σας ευχαριστώ για την εξυπηρέτηση.", "Σας ευχαριστώ για την κράτηση.", "Σας ευχαριστώ για την ακύρωση."],
                      why="*εξυπηρέτηση* es la atención; *κράτηση* es la reserva y *ακύρωση*, la cancelación."),
                ],
            },
            {
                "h": "Cómo se arma un mail formal",
                "r": "Un mail formal tiene cinco piezas. Arriba, el **θέμα** (el asunto). Después el saludo, con *αγαπητός* (querido, estimado) en la forma de quien lo recibe: *Αγαπητέ κύριε…*, *Αγαπητή κυρία…*. El cuerpo, de usted. Si mandás algo, va en el **συνημμένο** (el adjunto): *Σας επισυνάπτω…*. Y el cierre: *Με εκτίμηση* (atentamente) o, si hay confianza, *Φιλικά* (saludos cordiales).",
                "table": {"head": ["Pieza", "Griego", "En castellano"], "rows": [
                    ["el asunto", "Θέμα: Ακύρωση κράτησης", "Asunto: cancelación de reserva"],
                    ["el saludo (a un señor)", "Αγαπητέ κύριε Παπαδόπουλε,", "Estimado señor Papadópulos:"],
                    ["el saludo (a una señora)", "Αγαπητή κυρία Παπαδοπούλου,", "Estimada señora Papadopulu:"],
                    ["el comienzo", "Σας γράφω για την κράτησή μου.", "Le escribo por mi reserva."],
                    ["el adjunto", "Σας επισυνάπτω την απόδειξη.", "Le adjunto el recibo."],
                    ["el cierre formal", "Με εκτίμηση,", "Atentamente,"],
                    ["el cierre cordial", "Φιλικά,", "Saludos cordiales,"],
                ]},
                "ex": [
                    ["*Αγαπητή κυρία* Παπαδοπούλου,", "Estimada señora Papadopulu:"],
                    ["Σας στέλνω το εισιτήριο στο *συνημμένο*.", "Le mando el pasaje en el adjunto."],
                    ["Ποια είναι η ηλεκτρονική σας *διεύθυνση*;", "¿Cuál es su dirección de correo electrónico?"],
                    ["Ο *παραλήπτης* δεν απάντησε ακόμα.", "El destinatario todavía no contestó."],
                    ["*Με εκτίμηση*, Μαρία Παπαδοπούλου", "Atentamente, María Papadopulu"],
                ],
                "warn": "El saludo concuerda con quien recibe: *Αγαπητέ* a un señor, *Αγαπητή* a una señora, *Αγαπητοί* a varios. Y no termines un mail formal con *Γεια σου* ni con *Τα λέμε*: eso es de amigos.",
                "tip": "*η εκτίμηση* es «la estima»: *με εκτίμηση* es, palabra por palabra, «con estima». Y *επισυνάπτω* tiene adentro *συν* (con), como «sintaxis» y «síntesis»: lo que va «junto».",
                "more": [
                    "Las palabras de la lectura de Aristóteles también te suenan: *η φύση* (física), *η πολιτική* (política), *η φιλία* (bibliófilo, filosofía), *ο σκοπός* (telescopio: para «mirar» lejos; el *σκοπός* es adonde mirás), *κοινός* (cenobio: vida en común).",
                    "*η διεύθυνση* es la dirección de una casa y también la de un mail: *η ηλεκτρονική διεύθυνση*. Y es además «la dirección» de una empresa.",
                ],
                "q": [
                    q("¿Cómo saludás a una señora en un mail formal?", "Αγαπητή κυρία…", ["Αγαπητή κυρία…", "Αγαπητέ κυρία…", "Γεια σου, κυρία…"],
                      why="*Κυρία* es femenino: *αγαπητή*. *Αγαπητέ* es para un hombre, y *γεια σου*, para un amigo."),
                    q("«Atentamente» es…", "Με εκτίμηση", ["Με εκτίμηση", "Τα λέμε", "Καλή όρεξη"],
                      why="*Με εκτίμηση*, «con estima», cierra lo formal. *Τα λέμε* es «nos vemos»."),
                    q("¿Qué es *το συνημμένο*?", "el adjunto", ["el adjunto", "el asunto", "el destinatario"],
                      why="*συνημμένο* es «lo adjuntado»; el asunto es *το θέμα*."),
                ],
            },
            {
             "h": "Ζητάω, παραγγέλνω, παρακαλάω: los tres «pedir»",
             "r": "«Pedir» en general es **ζητάω**, y la cosa va directo en acusativo: *Ζήτησα βοήθεια.* Si pedís que alguien haga algo, sigue **να**: *Του ζήτησα να έρθει.* En el bar o en un negocio, **παραγγέλνω**: *Παραγγείλαμε δύο καφέδες.* Y **παρακαλάω** es rogar, pedir de rodillas.",
             "table": {
              "head": [
               "Griego",
               "Cuándo",
               "Ejemplo"
              ],
              "rows": [
               [
                "ζητάω + cosa",
                "un favor, ayuda, plata",
                "Ζήτησε συγγνώμη."
               ],
               [
                "ζητάω να",
                "que alguien haga algo",
                "Μου ζήτησε να περιμένω."
               ],
               [
                "παραγγέλνω",
                "en el bar, por internet",
                "Θέλετε να παραγγείλετε;"
               ],
               [
                "παρακαλάω",
                "rogar",
                "Σε παρακαλάω, μη φύγεις!"
               ]
              ]
             },
             "ex": [
              [
               "*Ζήτησα* βοήθεια από τον γείτονα.",
               "Le pedí ayuda al vecino."
              ],
              [
               "Μου *ζήτησε* να κλείσω την πόρτα.",
               "Me pidió que cerrara la puerta."
              ],
              [
               "*Παραγγείλαμε* ψάρι και σαλάτα.",
               "Pedimos pescado y ensalada."
              ]
             ],
             "warn": "Al que le pedís va con **από**: *Ζήτησα λεφτά από τον πατέρα μου* es «le pedí plata **a** mi papá». Y si querés saber algo, no pedís, preguntás: *ρωτάω*.",
             "tip": "*παρακαλώ*, «por favor», es este mismo *παρακαλάω*: estás diciendo «te ruego».",
             "q": [
              {
               "prompt": "En la taberna: «¿Ya quieren pedir?» es…",
               "answer": "Θέλετε να παραγγείλετε;",
               "options": [
                "Θέλετε να παραγγείλετε;",
                "Θέλετε να ρωτήσετε;",
                "Θέλετε να παρακαλέσετε;"
               ],
               "why": "Al mozo se le *παραγγέλνει*. *Ρωτάω* es preguntar."
              },
              {
               "prompt": "«Me pidió que esperara» es…",
               "answer": "Μου ζήτησε να περιμένω.",
               "options": [
                "Μου ζήτησε να περιμένω.",
                "Μου ζήτησε ότι περιμένω.",
                "Μου ζήτησε αν περιμένω."
               ],
               "why": "Pedir que alguien haga algo: *ζητάω **να***."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["ας", "partícula para proponer («vayamos») o dejar hacer («que espere»)", "Ας πάμε στην παραλία."],
        ["μακάρι", "ojalá", "Μακάρι να έρθεις κι εσύ."],
        ["το αίτημα", "el pedido, la solicitud", "Το αίτημά σας είναι δίκαιο."],
        ["η παράκληση", "el ruego, el pedido", "Έχω μια παράκληση: θα μπορούσατε να με βοηθήσετε;"],
        ["η ευγένεια", "la cortesía, la amabilidad", "Σας ευχαριστώ για την ευγένειά σας."],
        ["ευγενικός", "amable, cortés", "Η υπάλληλος ήταν πολύ ευγενική."],
        ["η εξυπηρέτηση", "la atención al cliente", "Η εξυπηρέτηση στο ξενοδοχείο ήταν τέλεια."],
        ["εξυπηρετώ", "atender (a un cliente)", "Πώς μπορώ να σας εξυπηρετήσω;"],
        ["ο πελάτης", "el cliente", "Ο πελάτης έχει πάντα δίκιο."],
        ["η κράτηση", "la reserva", "Θα ήθελα να κάνω μια κράτηση."],
        ["η ακύρωση", "la cancelación", "Η ακύρωση δεν κοστίζει τίποτα."],
        ["ακυρώνω", "cancelar", "Ακύρωσα την κράτηση χθες."],
        ["η πληροφορία", "la información, el dato", "Θα ήθελα μια πληροφορία."],
        ["ενημερώνω", "informar, avisar", "Θα σας ενημερώσω αύριο."],
        ["απαντάω", "contestar", "Δεν απάντησε στο μήνυμά μου."],
        ["ζητάω", "pedir", "Ζήτησα τον λογαριασμό."],
        ["ενοχλώ", "molestar", "Θα σας ενοχλούσε αν άνοιγα το παράθυρο;"],
        ["συγχωρώ", "perdonar", "Με συγχωρείτε, πού είναι ο σταθμός;"],
        ["το θέμα", "el tema, el asunto", "Ποιο είναι το θέμα του μηνύματος;"],
        ["ο παραλήπτης", "el destinatario", "Ο παραλήπτης δεν απάντησε."],
        ["η διεύθυνση", "la dirección", "Ποια είναι η διεύθυνσή σας;"],
        ["το συνημμένο", "el adjunto", "Η απόδειξη είναι στο συνημμένο."],
        ["επισυνάπτω", "adjuntar", "Σας επισυνάπτω την απόδειξη."],
        ["διαθέσιμος", "disponible", "Δεν υπάρχει διαθέσιμο δωμάτιο."],
        ["η φύση", "la naturaleza", "Ο άνθρωπος από τη φύση του ζει με άλλους."],
        ["η κοινωνία", "la sociedad", "Κανείς δεν ζει έξω από την κοινωνία."],
        ["η κοινότητα", "la comunidad", "Το χωριό είναι μια μικρή κοινότητα."],
        ["το σύνολο", "el conjunto", "Η πόλη είναι το σύνολο των πολιτών."],
        ["ο σκοπός", "el fin, el propósito", "Ποιος είναι ο σκοπός της πόλης;"],
        ["η ευτυχία", "la felicidad", "Όλοι θέλουμε την ευτυχία."],
        ["η αρετή", "la virtud", "Η δικαιοσύνη είναι αρετή."],
        ["η φιλία", "la amistad", "Η φιλία είναι απαραίτητη στη ζωή."],
        ["το αγαθό", "el bien", "Η υγεία είναι μεγάλο αγαθό."],
        ["κοινός", "común", "Έχουμε κοινούς φίλους."],
        ["απαραίτητος", "imprescindible", "Το διαβατήριο είναι απαραίτητο."],
        ["ανθρώπινος", "humano", "Το λάθος είναι ανθρώπινο."],
        ["πολιτικός", "político", "Ο Περικλής ήταν πολιτικός ηγέτης."],
        ["η πολιτική", "la política", "Δεν ασχολούμαι με την πολιτική."],
        ["φιλικός", "amistoso; en un mail, «saludos cordiales»", "Ήταν πολύ φιλικός μαζί μου."],
        ["η εκτίμηση", "la estima; en un mail, «atentamente»", "Με εκτίμηση, Μαρία Παπαδοπούλου."],
    ],
    "can": [],
    "items": [
        # parte 0 — pedir con cortesía y tratar de usted (1-17)
        ch(0, "¿Qué significa?", "Θα ήθελα έναν καφέ, παρακαλώ.", "Quisiera un café, por favor.", ["Quisiera un café, por favor.", "Voy a tomar un café, por favor.", "Ayer quise un café."], "*θα* + *ήθελα* (imperfecto) es el condicional: «quisiera». «Voy a tomar» sería *θα πιω*; y «ayer» sería *χθες*, en pasado."),
        ch(0, "Elegí la forma de θα + imperfecto.", "Εμείς θα ___ δύο εισιτήρια για το πλοίο. (θέλω)", "θέλαμε", ["θέλαμε", "ήθελα", "θέλουμε"], "Con tres sílabas el aumento se cae: *ήθελα*, pero *θέλαμε*. *θα θέλουμε* es futuro: «vamos a querer»."),
        ch(0, "Elegí la forma más cortés para pedir la cuenta.", "En la taberna, al mozo:", "Θα μπορούσατε να μας φέρετε τον λογαριασμό;", ["Θα μπορούσατε να μας φέρετε τον λογαριασμό;", "Μπορείς να μας φέρεις τον λογαριασμό;", "Θέλουμε να μας φέρετε τον λογαριασμό."], "*Θα μπορούσατε να…;* es «¿podría…?». *Μπορείς* también es amable, pero trata de vos; *Θέλουμε να…* es de usted, pero suena a exigencia."),
        ch(0, "Elegí: le hablás a un señor, de usted.", "___ να μου πείτε πού είναι η είσοδος;", "Θα μπορούσατε", ["Θα μπορούσατε", "Θα μπορούσε", "Θα μπορούσες"], "El usted griego es la segunda del plural: *θα μπορούσατε*. *θα μπορούσε* es «él podría»: la trampa de «usted podría»."),
        ch(0, "Elegí el adjetivo.", "Κυρία Παπαδοπούλου, είστε ___; (έτοιμος)", "έτοιμη", ["έτοιμη", "έτοιμες", "έτοιμοι"], "El verbo va en plural (*είστε*), pero le hablás a una sola señora: el adjetivo queda en femenino singular, *έτοιμη*."),
        li(0, "θα μπορούσατε", ["θα μπορούσατε", "θα μπορούσαμε", "θα μπορέσετε"], "*θα μπορούσατε*: «podría usted», «podrían». *-ατε* es «ustedes»; *-αμε*, «nosotros»; *θα μπορέσετε* es futuro."),
        cz(0, CORT, "Θα ___ να κλείσετε το παράθυρο; (μπορώ, usted)", "μπορούσατε", note="De usted: segunda del plural, *θα μπορούσατε*. Después, *να κλείσετε*, el subjuntivo de siempre."),
        cz(0, CORT, "Τι θα ___ να πιείτε; (θέλω, usted)", "θέλατε", note="*θέλατε* tiene tres sílabas: no lleva aumento. *Τι θα θέλατε;* es la pregunta del mozo."),
        cz(0, CORT, "Η Μαρία θα ___ να σας μιλήσει. (θέλω)", "ήθελε", note="«Ella»: *ήθελε*. Con dos sílabas hace falta el aumento ή- para el acento."),
        cz(0, CORT, "Θα σας ___ αν άνοιγα το παράθυρο; (ενοχλώ)", "ενοχλούσε", note="*ενοχλώ* va como *μπορώ*: *ενοχλούσα*; acá el sujeto es «eso», *ενοχλούσε*. «¿Le molestaría si abriera…?»"),
        tr(0, "Quisiera un café sin azúcar, por favor.", "Θα ήθελα έναν καφέ χωρίς ζάχαρη, παρακαλώ.", ["Θα ήθελα έναν καφέ χωρίς ζάχαρη.", "Παρακαλώ, θα ήθελα έναν καφέ χωρίς ζάχαρη."], "«Quisiera» es *θα ήθελα*. Y *έναν* lleva siempre su ν: es masculino."),
        tr(0, "¿Podría ayudarme? (a un señor, de usted)", "Θα μπορούσατε να με βοηθήσετε;", ["Θα μπορούσατε να με βοηθήσετε, παρακαλώ;", "Εσείς θα μπορούσατε να με βοηθήσετε;"], "«¿Podría…?» es *θα μπορούσατε*, segunda del plural aunque sea un solo señor. Una ayuda, una vez: *να με βοηθήσετε*."),
        tr(0, "¿Qué querrían comer? (a unos clientes)", "Τι θα θέλατε να φάτε;", ["Τι θα θέλατε να φάτε εσείς;", "Εσείς τι θα θέλατε να φάτε;"], "*θα θέλατε*, sin aumento; y *τρώω* → *να φάτε*."),
        ty(0, "Hacelo más cortés: usá θα + imperfecto.", "Θέλω ένα εισιτήριο για τη Νάξο.", "Θα ήθελα ένα εισιτήριο για τη Νάξο.", ["Θα ήθελα ένα εισιτήριο για τη Νάξο, παρακαλώ."], "*Θέλω* → *θα ήθελα*: el mismo pedido, en condicional, suena amable."),
        ty(0, "Pasá de vos a usted (εσείς).", "Μπορείς να μου πεις την ώρα;", "Μπορείτε να μου πείτε την ώρα;", ["Θα μπορούσατε να μου πείτε την ώρα;"], "De usted cambian los dos verbos a la segunda del plural: *μπορείτε* y *να μου πείτε*."),
        fx(0, "Κύριε Παπαδόπουλε, θέλει ένα ποτήρι νερό;", "θέλει", "θέλετε", "conjugacion", "Al señor le hablás de usted: segunda del plural, *θέλετε*. *θέλει* sería «¿(él) quiere?»."),
        di(0, "Θα ήθελα να σας ρωτήσω κάτι.", note="*ήθελα* con η y ε; *ρωτήσω* con ω y η; *σας* sin acento."),
        # parte 1 — suponer, desear y proponer (18-34)
        ch(1, "¿Qué significa?", "Ο Νίκος δεν απαντάει. Θα είναι στο γραφείο.", "Nikos no contesta. Estará en la oficina.", ["Nikos no contesta. Estará en la oficina.", "Nikos no contesta. Ayer fue a la oficina.", "Nikos no contesta. Estaba en la oficina."], "*θα είναι* supone, como «estará» en castellano: «supongo que está en la oficina»."),
        ch(1, "¿Qué significa?", "Όταν έφυγε, θα ήταν δέκα η ώρα.", "Cuando se fue, serían las diez.", ["Cuando se fue, serían las diez.", "Cuando se vaya, van a ser las diez.", "Cuando se fue, eran exactamente las diez."], "*θα ήταν* es suposición sobre el pasado: «serían». No es seguro, y por eso no es «exactamente»."),
        ch(1, "¿Qué significa?", "Μακάρι να έρθει και ο Πέτρος!", "¡Ojalá venga también Petros!", ["¡Ojalá venga también Petros!", "¡Que venga Petros, si quiere!", "¡Ojalá hubiera venido Petros!"], "*μακάρι να* + subjuntivo: un deseo que puede cumplirse. «Que venga» sería *ας έρθει*."),
        ch(1, "Elegí: un deseo que hoy no se cumple.", "Μακάρι να ___ στην Κρήτη τώρα! (είμαι, εγώ)", "ήμουν", ["ήμουν", "είμαι", "είχα"], "Contra lo que pasa hoy, *μακάρι να* + imperfecto: *ήμουν*, como «ojalá estuviera»."),
        ch(1, "¿Qué significa?", "Ας πάμε στην παραλία.", "Vayamos a la playa.", ["Vayamos a la playa.", "Fuimos a la playa.", "Ojalá vayamos a la playa."], "*ας* + «nosotros» propone: «vayamos». «Ojalá» sería *μακάρι*."),
        ch(1, "Elegí la palabra que falta.", "Είναι αργά. ___ το αφήσουμε για αύριο.", "Ας", ["Ας", "Μακάρι", "Αν"], "*ας* + subjuntivo propone: «dejémoslo». *μακάρι* pediría *να*, y *αν* deja la frase sin terminar."),
        li(1, "μακάρι", ["μακάρι", "μαχαίρι", "μαζί"], "*μακάρι* «makári»: ojalá. *μαχαίρι* es el cuchillo, con χ."),
        cz(1, "Completá con θα y el verbo, para suponer.", "Δεν απαντάει στο τηλέφωνο. ___ στο μάθημα. (είμαι, ella, ahora)", "Θα είναι", note="Suposición sobre ahora: *θα* + presente, *θα είναι*, «estará en clase»."),
        cz(1, "Completá con el pasado de είμαι: un deseo para ahora.", "Μακάρι να ___ πλούσιοι! (είμαι, εμείς)", "ήμασταν", ["ήμαστε"], "Contra lo que hay hoy: *μακάρι να* + imperfecto. «Nosotros»: *ήμασταν*, «ojalá fuéramos ricos»."),
        cz(1, "Completá con el subjuntivo (una vez).", "Είμαστε κουρασμένοι. Ας ___ λίγο. (κάθομαι, εμείς)", "καθίσουμε", ["κάτσουμε"], "*ας* va con el subjuntivo: *κάθομαι* → *να καθίσω*, así que *ας καθίσουμε*, «sentémonos»."),
        cz(1, "Completá con la negación que va con ας.", "Ας ___ μιλήσουμε τώρα για τη δουλειά.", "μην", note="*ας* se niega con *μην*, como *να*: *ας μην μιλήσουμε*. Con *δεν* no va."),
        tr(1, "Ojalá llueva mañana.", "Μακάρι να βρέξει αύριο.", ["Μακάρι αύριο να βρέξει.", "Αύριο μακάρι να βρέξει."], "«Ojalá» + subjuntivo es *μακάρι να* + subjuntivo. Una vez: *να βρέξει*."),
        tr(1, "Ojalá lo hubiera sabido.", "Μακάρι να το είχα μάθει.", ["Μακάρι να το ήξερα."], "Sobre el pasado, *μακάρι να* + pluscuamperfecto: *να το είχα μάθει* (*ξέρω* no tiene pluscuamperfecto: se usa el de *μαθαίνω*, «enterarse»). Con *ξέρω* va el imperfecto: *να το ήξερα*."),
        tr(1, "Esperemos un poco. (con ας)", "Ας περιμένουμε λίγο.", ["Ας περιμένουμε λίγο ακόμα."], "*ας* + «nosotros» propone: *ας περιμένουμε*. *περιμένω* tiene el mismo tema con *να*."),
        ty(1, "Contestá con una suposición: usá θα + είμαι.", "Πού είναι ο Κώστας; (en casa)", "Θα είναι στο σπίτι.", ["Θα είναι σπίτι.", "Ο Κώστας θα είναι στο σπίτι.", "Ο Κώστας θα είναι σπίτι.", "Θα είναι στο σπίτι του.", "Θα είναι σπίτι του."], "No sabés, suponés: *θα είναι*, como «estará en casa»."),
        fx(1, "Μακάρι θα έρθει αύριο η Ελένη.", "θα", "να", "conjugacion", "Después de *μακάρι* va *να* + subjuntivo, como «ojalá» pide el subjuntivo: *μακάρι να έρθει*."),
        di(1, "Ας το αφήσουμε για αύριο.", note="*ας* sin acento; *αφήσουμε* con η y ου; *αύριο* con αυ, que suena «av»."),
        # parte 2 — el mail formal (35-50)
        ch(2, "¿Cómo empieza un mail formal a una señora?", "___ κυρία Παπαδοπούλου,", "Αγαπητή", ["Αγαπητή", "Αγαπητέ", "Γεια σου"], "El saludo concuerda con quien recibe: a una señora, *Αγαπητή*. *Αγαπητέ* es para un señor; *Γεια σου*, para un amigo."),
        ch(2, "¿Cómo cerrás un mail formal a un hotel?", "…Σας ευχαριστώ πολύ.", "Με εκτίμηση,", ["Με εκτίμηση,", "Τα λέμε!", "Γεια σου!"], "*Με εκτίμηση* es «atentamente». *Τα λέμε* y *Γεια σου* son de amigos."),
        ch(2, "¿Qué es *το συνημμένο*?", "Σας στέλνω την απόδειξη στο συνημμένο.", "el adjunto", ["el adjunto", "el destinatario", "el asunto"], "*το συνημμένο* es el adjunto (de *επισυνάπτω*). El destinatario es *ο παραλήπτης* y el asunto, *το θέμα*."),
        ch(2, "La habitación estaba sucia. ¿Qué escribís para quejarte sin pelear?", "En el mail al hotel:", "Θα ήθελα να σας ενημερώσω ότι το δωμάτιο δεν ήταν καθαρό.", ["Θα ήθελα να σας ενημερώσω ότι το δωμάτιο δεν ήταν καθαρό.", "Το δωμάτιό σας ήταν χάλια και θέλω πίσω τα λεφτά μου. Ντροπή!", "Πρέπει να καθαρίσετε το δωμάτιο αμέσως, αλλιώς φεύγω σήμερα!"], "Quejarse sin pelear es informar con cortesía: *Θα ήθελα να σας ενημερώσω ότι…*. Las otras dos acusan o mandan."),
        ch(2, "Elegí la palabra.", "Ο άνθρωπος δεν ζει μόνος: ζει σε μια ___.", "κοινωνία", ["κοινωνία", "ευτυχία", "αρετή"], "*η κοινωνία* es la sociedad, de *κοινός* (común). *η ευτυχία* es la felicidad y *η αρετή*, la virtud."),
        li(2, "η ακύρωση", ["η ακύρωση", "η κράτηση", "η απάντηση"], "*η ακύρωση*: la cancelación, de *ακυρώνω*. Las tres terminan en -ση, como tantos sustantivos femeninos."),
        cz(2, "Completá con el verbo de la semana.", "Δεν μπορώ να έρθω. Θα ήθελα να ___ την κράτησή μου. (cancelar)", "ακυρώσω", note="*ακυρώνω* → *να ακυρώσω*, como *πληρώνω* → *να πληρώσω*."),
        cz(2, "Completá con el verbo de la semana.", "Σας ___ το εισιτήριο στο συνημμένο. (adjuntar, yo, presente)", "επισυνάπτω", note="*επισυνάπτω*: «adjunto». Adentro está *συν*, «con», como en «síntesis»."),
        cz(2, "Completá con el pronombre de usted.", "Σας ευχαριστώ για την απάντησή ___.", "σας", note="«Su respuesta», de usted: *σας*. Y como *απάντηση* lleva el acento en la antepenúltima, suma un segundo acento: *την απάντησή σας*."),
        tr(2, "¿Hay una habitación disponible para el sábado?", "Υπάρχει ένα διαθέσιμο δωμάτιο για το Σάββατο;", ["Υπάρχει διαθέσιμο δωμάτιο για το Σάββατο;", "Έχετε ένα διαθέσιμο δωμάτιο για το Σάββατο;", "Έχετε διαθέσιμο δωμάτιο για το Σάββατο;", "Υπάρχει δωμάτιο διαθέσιμο για το Σάββατο;", "Για το Σάββατο υπάρχει διαθέσιμο δωμάτιο;"], "*διαθέσιμος* concuerda con *το δωμάτιο*: neutro, *διαθέσιμο*."),
        tr(2, "Le escribo por mi reserva. (de usted)", "Σας γράφω για την κράτησή μου.", ["Σας γράφω για την κράτηση που έκανα."], "De usted, *σας*. Y *κράτηση* con *μου* suma un segundo acento: *την κράτησή μου*."),
        tr(2, "Pido disculpas por la demora.", "Ζητώ συγγνώμη για την καθυστέρηση.", ["Συγγνώμη για την καθυστέρηση.", "Ζητάω συγγνώμη για την καθυστέρηση.", "Σας ζητώ συγγνώμη για την καθυστέρηση.", "Σας ζητάω συγγνώμη για την καθυστέρηση."], "«Pedir disculpas» es *ζητώ συγγνώμη*, con el mismo *ζητάω* de pedir cualquier cosa. «Por» es *για*."),
        tr(2, "La amistad es imprescindible.", "Η φιλία είναι απαραίτητη.", ["Η φιλία είναι κάτι απαραίτητο."], "*η φιλία* es femenina: el adjetivo también, *απαραίτητη*."),
        ty(2, "Escribí el pedido con cortesía: empezá con Θα μπορούσατε.", "Στείλτε μου την απόδειξη.", "Θα μπορούσατε να μου στείλετε την απόδειξη;", ["Θα μπορούσατε να μου στείλετε την απόδειξη, παρακαλώ;"], "La orden *στείλτε* pasa a *θα μπορούσατε να* + subjuntivo: *να μου στείλετε*. Y se cierra con «;»."),
        fx(2, "Αγαπητέ κυρία Παπαδοπούλου,", "Αγαπητέ", "Αγαπητή", "genero", "A una señora: *Αγαπητή*. *Αγαπητέ* es la forma para llamar a un señor."),
        di(2, "Σας ευχαριστώ για την εξυπηρέτηση.", note="*ευχαριστώ* con ευ, que suena «ef»; *εξυπηρέτηση* con υ, η, έ y η al final."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "Μου ___ να κλείσω την πόρτα.", "ζήτησε", ["ζήτησε", "ρώτησε", "παρήγγειλε"], "Quería que lo hicieras → *ζητάω να*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Στην ταβέρνα ___ ψάρι και σαλάτα.", "παραγγείλαμε", ["παραγγείλαμε", "ρωτήσαμε", "παρακαλέσαμε"], "Al mozo → *παραγγέλνω*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Ζήτησα βοήθεια ___ τον γείτονα.", "από", ["από", "σε", "με"], "Al que le pedís va con *από*.")),
        bl(8, cz(2, "Completá.", "Του ζήτησα ___ έρθει νωρίς. (que)", "να", note="«Pedir **que**» es *ζητάω **να***.")),
        bl(8, cz(2, "Completá.", "Σε ___, μη φύγεις! (te ruego)", "παρακαλώ", ["παρακαλώ", "παρακαλάω"], note="Rogar → *παρακαλώ*, el mismo de «por favor».")),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Ο άνθρωπος είναι πολιτικό ζώο",
            "tema": "filosofía",
            "grammar": "θα + imperfecto (θα ήταν, θα ήθελε) y ας (ας σκεφτούμε)",
            "text": """
Ο Αριστοτέλης γεννήθηκε το 384 π.Χ. στα Στάγειρα, στη βόρεια Ελλάδα. Όταν ήταν δεκαεπτά χρονών, ήρθε στην Αθήνα και έμεινε είκοσι χρόνια στην Ακαδημία του Πλάτωνα. Αργότερα έγινε δάσκαλος του νεαρού Αλεξάνδρου και το 335 π.Χ. άνοιξε στην Αθήνα τη δική του σχολή, το Λύκειο. Ανάμεσα στα έργα του που σώθηκαν είναι τα «Πολιτικά», ένα βιβλίο για την πόλη.

Ας σκεφτούμε, λέει, πώς γεννιέται μια πόλη. Πρώτα ένας άντρας και μια γυναίκα κάνουν οικογένεια. Πολλές οικογένειες μαζί κάνουν ένα χωριό. Πολλά χωριά μαζί κάνουν μια πόλη, που έχει ό,τι χρειάζεται και δεν εξαρτάται από κανέναν. Η πόλη γεννήθηκε από την ανάγκη να ζήσουμε, αλλά ο σκοπός της είναι να ζήσουμε καλά.

Γιατί ο άνθρωπος χρειάζεται την πόλη; Ο Αριστοτέλης απαντά με μια φράση που έμεινε διάσημη: ο άνθρωπος είναι από τη φύση του πολιτικό ζώο, πιο πολιτικό από τις μέλισσες. Τα ζώα έχουν φωνή και δείχνουν τον πόνο τους. Ο άνθρωπος έχει λόγο: μπορεί να συζητήσει τι μας συμφέρει και τι μας βλάπτει, τι είναι δίκαιο και τι άδικο. Αυτό το κάνει μόνο μέσα σε μια κοινότητα.

Και αν κάποιος ζούσε εντελώς μόνος και δεν χρειαζόταν κανέναν; Τότε, γράφει, δεν θα ήταν άνθρωπος: θα ήταν ή θηρίο ή θεός.

Τι σημαίνει «ζω καλά»; Για τον Αριστοτέλη ο σκοπός της πόλης είναι η ευτυχία των πολιτών, και η ευτυχία δεν είναι ο πλούτος: είναι μια ζωή με αρετή και με φίλους.

Το ίδιο βιβλίο, βέβαια, δέχεται τη σκλαβιά και κρατάει τις γυναίκες έξω από την πολιτική. Θα ήθελε κανείς να ρωτήσει τον Αριστοτέλη: ποιοι είναι τελικά οι πολίτες;
""",
            "gloss": {"συζητήσει": "discuta", "ό,τι": "lo que", 
                "αριστοτέλης": "Aristóteles (384-322 a. C.)",
                "στάγειρα": "Estagira, su ciudad natal",
                "βόρεια": "del norte",
                "νεαρού": "joven (de ο νεαρός)",
                "σχολή": "escuela (de filosofía)",
                "λύκειο": "el Liceo, la escuela de Aristóteles",
                "πολιτικά": "la «Política», el libro de Aristóteles",
                "ζώα": "animales (plural de το ζώο)",
                "μέλισσες": "abejas",
                "φωνή": "voz",
                "συμφέρει": "conviene (de ahí το συμφέρον)",
                "βλάπτει": "perjudica, hace daño",
                "άδικο": "injusto",
                "εντελώς": "completamente",
                "χρειαζόταν": "necesitaba (de χρειάζομαι)",
                "θηρίο": "fiera, bestia",
                "πλούτος": "la riqueza",
                "κανείς": "uno (θα ήθελε κανείς: uno querría)",
            },
            "questions": [
                ["Πώς γεννιέται μια πόλη, σύμφωνα με τον Αριστοτέλη;", ["από πολλά χωριά μαζί", "από πολλούς άντρες μαζί", "από μία μόνο οικογένεια"], "από πολλά χωριά μαζί"],
                ["Ποιος είναι ο σκοπός της πόλης, σύμφωνα με τον Αριστοτέλη;", ["να ζούμε καλά", "να ζούμε πλούσιοι", "να ζούμε ελεύθεροι"], "να ζούμε καλά"],
                ["Τι θα ήταν ένας άνθρωπος που ζει εντελώς μόνος;", ["ή θηρίο ή θεός", "ή δούλος ή θηρίο", "ή φιλόσοφος ή θεός"], "ή θηρίο ή θεός"],
            ],
            "vf": [
                ["Ο Αριστοτέλης έμεινε είκοσι χρόνια στην Ακαδημία του Πλάτωνα.", "σωστό"],
                ["Για τον Αριστοτέλη η ευτυχία είναι ο πλούτος.", "λάθος", "η ευτυχία δεν είναι ο πλούτος"],
                ["Ο Αλέξανδρος διάβασε τα «Πολιτικά».", "δεν αναφέρεται"],
                ["Ο Αριστοτέλης συμφωνούσε πάντα με τον Πλάτωνα.", "δεν αναφέρεται"],
                ["Στο Λύκειο σπούδαζαν και γυναίκες.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras de la familia de πόλη (πόλη, πολίτης, πολιτικός)",
                     "targets": ["πόλη", "πόλης", "πολιτικά", "πολιτικό", "πολιτών", "πολιτική", "πολίτες"]},
        },
        {
            "emoji": "✉️",
            "title": "Ένα επίσημο μήνυμα",
            "tema": "vida",
            "grammar": "θα + imperfecto para pedir (θα ήθελα, θα μπορούσατε, θα σας παρακαλούσα), ας y el trato de usted",
            "text": """
Θέμα: Αλλαγή κράτησης

Αγαπητή κυρία Παπαδοπούλου,

Σας γράφω για την κράτησή μου στο ξενοδοχείο σας στη Νάξο, από τις 12 μέχρι τις 19 Ιουλίου, για εμένα και τη γυναίκα μου. Δυστυχώς η πτήση μας από τη Μαδρίτη άλλαξε και θα φτάσουμε μία μέρα αργότερα. Θα ήθελα λοιπόν να σας ρωτήσω: θα μπορούσατε να αλλάξετε την κράτηση από τις 13 μέχρι τις 20 Ιουλίου; Αν δεν υπάρχει διαθέσιμο δωμάτιο, θα σας παρακαλούσα να ακυρώσετε την πρώτη νύχτα χωρίς χρέωση.

Θα ήθελα επίσης μια πληροφορία: υπάρχει λεωφορείο από το λιμάνι μέχρι το ξενοδοχείο; Το πλοίο μας φτάνει στις δέκα το βράδυ και θα ήταν καλύτερα να μην περιμένουμε ταξί.

Σας επισυνάπτω την επιβεβαίωση της κράτησης. Ζητώ συγγνώμη για την αλλαγή και σας ευχαριστώ πολύ.

Με εκτίμηση,
Μαρτίν Γκαρσία

Αγαπητέ κύριε Γκαρσία,

Σας ευχαριστούμε για το μήνυμά σας. Το δωμάτιό σας είναι διαθέσιμο από τις 13 μέχρι τις 20 Ιουλίου και αλλάξαμε ήδη την κράτηση. Η πρώτη νύχτα ακυρώθηκε χωρίς χρέωση.

Για το λεωφορείο: δυστυχώς τέτοια ώρα δεν υπάρχει. Αν θέλετε, θα μπορούσαμε να σας περιμένουμε στο λιμάνι με το αυτοκίνητο του ξενοδοχείου. Σας παρακαλούμε μόνο να μας ενημερώσετε αν αλλάξει η ώρα του πλοίου. Θα θέλατε να σας κλείσουμε και ένα τραπέζι στο εστιατόριο για το πρώτο βράδυ;

Ας ελπίσουμε ότι θα έχετε καλό καιρό! Θα χαρούμε πολύ να σας γνωρίσουμε.

Φιλικά,
Ελένη Παπαδοπούλου
""",
            "gloss": {
                "αγαπητή": "estimada (a una señora)",
                "αγαπητέ": "estimado (a un señor)",
                "γυναίκα": "esposa; mujer",
                "νύχτα": "noche",
                "χρέωση": "cargo, cobro",
                "επιβεβαίωση": "confirmación",
                "ακυρώθηκε": "fue cancelada (de ακυρώνω)",
                "τέτοια": "a esa (τέτοια ώρα: a esa hora)",
                "κλείσουμε": "reservemos (κλείνω τραπέζι: reservar una mesa)",
                "χαρούμε": "nos alegraremos (de χαίρομαι)",
                "φιλικά": "saludos cordiales",
                "εκτίμηση": "estima (με εκτίμηση: atentamente)",
                "θέμα": "asunto",
            },
            "questions": [
                ["Γιατί θέλει ο κύριος Γκαρσία να αλλάξει την κράτηση;", ["γιατί άλλαξε η πτήση του", "γιατί άλλαξε η ώρα του πλοίου", "γιατί η γυναίκα του δεν μπορεί"], "γιατί άλλαξε η πτήση του"],
                ["Τι στέλνει μαζί με το μήνυμα;", ["την επιβεβαίωση της κράτησης", "τα εισιτήρια του πλοίου", "τα εισιτήρια για την πτήση τους"], "την επιβεβαίωση της κράτησης"],
                ["Τι προτείνει το ξενοδοχείο για το λιμάνι;", ["να τους περιμένει με το αυτοκίνητο", "να πάρουν το λεωφορείο στο λιμάνι", "να καλέσει ένα ταξί για εκείνους"], "να τους περιμένει με το αυτοκίνητο"],
            ],
            "vf": [
                ["Το ξενοδοχείο έχει και εστιατόριο.", "σωστό"],
                ["Το βράδυ υπάρχει λεωφορείο από το λιμάνι.", "λάθος", "Για το λεωφορείο: δυστυχώς τέτοια ώρα δεν υπάρχει."],
                ["Ο κύριος Γκαρσία έχει πάει άλλη φορά στη Νάξο.", "δεν αναφέρεται"],
                ["Ο κύριος Γκαρσία θα φτάσει στη Νάξο το βράδυ.", "σωστό"],
                ["Ο κύριος Γκαρσία πρέπει να πληρώσει την πρώτη νύχτα.", "λάθος", "Η πρώτη νύχτα ακυρώθηκε χωρίς χρέωση."],
            ],
            "hunt": {"label": "Tocá los verbos en imperfecto que van después de θα (la cortesía)",
                     "targets": ["ήθελα", "μπορούσατε", "παρακαλούσα", "ήταν", "μπορούσαμε", "θέλατε"]},
        },
    ],
}

WEEK["can"] = [
    ("Pedir algo con cortesía: θα ήθελα, θα μπορούσατε να…;", [7, 10, 11, 14]),
    ("Tratar de usted a alguien, con εσείς", [4, 15, 16]),
    ("Suponer, desear y proponer: θα είναι, μακάρι να, ας", [25, 29, 31, 32]),
    ("Escribir un mail formal: el saludo, el pedido, el adjunto y el cierre", [41, 45, 48, 49]),
]
