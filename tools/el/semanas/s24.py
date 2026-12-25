# -*- coding: utf-8 -*-
"""Semana 24 — Που, ότι ή να;  Los tres «que» del castellano, αν y μήπως, επειδή y γι' αυτό, ό,τι / όποιος / όπου."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

QUE = "Completá con el «que» que corresponde: που, ότι o να."

WEEK = {
    "week": 24,
    "title": "Που, ότι ή να;",
    "level": "B1",
    "focus": "El castellano dice «que» para todo; el griego reparte ese trabajo entre tres palabras: που para describir, ότι para lo que se sabe, se dice o se cree, y να para lo que se quiere.",
    "fare": "Opinar y decir si estás de acuerdo, comentar una noticia, contar lo que dice otro, decir por qué, y describir a alguien o algo con una oración entera.",
    "tema": "που relativo; ότι / πως y να; αν y μήπως en la pregunta indirecta; επειδή, γιατί, γι' αυτό; ό,τι, όποιος, όπου",
    "keys": [
        "*που* (sin acento) es el «que» que describe: *ο άνθρωπος που μένει εδώ*, *το βιβλίο που διαβάζω*. No cambia con el género ni con el número.",
        "Con «a quien», «con quien», «cuyo», *που* sigue igual y un pronombre chico hace el resto: *ο φίλος που του έγραψα*, *η φίλη που μένω μαζί της*.",
        "*ότι* (o *πως*) es el «que» de lo que se sabe, se dice o se cree: *νομίζω ότι έχεις δίκιο*.",
        "*να* es el «que» de lo que se quiere o se pide: *θέλω να έρθεις*. No digas *θέλω ότι*.",
        "El «si» de la duda es *αν*: *δεν ξέρω αν θα έρθει*. *μήπως* pregunta con cuidado: *Μήπως ξέρετε…;*",
        "*επειδή* y *γιατί* dan la causa; *γι' αυτό*, la consecuencia. *ό,τι* (con coma) es «lo que», *όποιος* «el que» y *όπου* «donde».",
    ],
    "lesson": {
        "intro": "«El libro **que** leo», «creo **que** llueve», «quiero **que** vengas»: en castellano es la misma palabra tres veces. En griego son tres palabras distintas, y elegir bien es lo que te hace sonar a B1. No hay formas nuevas que estudiar: los verbos ya los tenés. Esta semana aprendés a unir oraciones, y con eso a opinar y a comentar una noticia.",
        "parts": [
            {"h": "Που: el «que» que describe", "blocks": [0, 1]},
            {"h": "Ότι, να, αν y μήπως", "blocks": [2, 3, 4]},
            {"h": "Por qué, lo que, el que", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Που: el «que» que describe",
                "r": "Mirá estas dos: *Ο άνθρωπος **που** μένει δίπλα είναι γιατρός* y *Το βιβλίο **που** διαβάζω είναι καλό*. Cuando el «que» viene detrás de un sustantivo y dice cuál es o cómo es, en griego es **που**. Es más fácil que en castellano: *που* no cambia con el género, el número ni el caso, y sirve para «que», «quien» y «el cual».",
                "table": {"head": ["Griego", "Castellano", "Qué hace που"], "rows": [
                    ["ο άνθρωπος που μένει εδώ", "la persona que vive acá", "es el sujeto"],
                    ["η γυναίκα που δουλεύει εδώ", "la mujer que trabaja acá", "es el sujeto"],
                    ["το βιβλίο που διαβάζω", "el libro que leo", "es el objeto"],
                    ["οι φίλοι που είδα χθες", "los amigos que vi ayer", "es el objeto"],
                    ["τα μηνύματα που έστειλες", "los mensajes que mandaste", "es el objeto"],
                ]},
                "ex": [
                    ["Ο άνθρωπος *που* μένει δίπλα είναι γιατρός.", "La persona que vive al lado es médico."],
                    ["Το βιβλίο *που* διαβάζω είναι πολύ καλό.", "El libro que estoy leyendo es muy bueno."],
                    ["Πού είναι τα γυαλιά *που* αγόρασα χθες;", "¿Dónde están los anteojos que compré ayer?"],
                    ["Έχω μια φίλη *που* μιλάει πέντε γλώσσες.", "Tengo una amiga que habla cinco idiomas."],
                ],
                "warn": "No lo confundas con *πού*, con acento, que pregunta «¿dónde?»: *Πού μένεις;* El relativo *που* va sin acento. En el tercer ejemplo están los dos. Y no busques una palabra para «quien»: *η γυναίκα που δουλεύει εδώ*, no *η γυναίκα ποια δουλεύει*.",
                "tip": "En castellano a veces se puede sacar el relativo y poner un adjetivo; en griego también. Pero *που* no se puede omitir como el «that» del inglés: *το βιβλίο που διαβάζω*, con *που*.",
                "more": [
                    "Cuando *που* es el objeto, vas a oír muchas veces un pronombre de más: *ο φίλος που τον ξέρεις* (el amigo que conocés), *ένα βιβλίο που το διάβασα πέρσι*. Está bien dicho, sobre todo al hablar. Sin el pronombre también está bien: empezá por ahí.",
                    "En los diarios y en los textos formales vas a leer *ο οποίος, η οποία, το οποίο* («el cual, la cual, lo cual»), que se declina como un adjetivo: *ο άνθρωπος ο οποίος μένει εδώ*. Por ahora alcanza con reconocerlo: al hablar, *που*.",
                ],
                "q": [
                    q("«El libro que leo» es *το βιβλίο … διαβάζω*.", "που", ["που", "ότι", "να"],
                      why="Describe al libro: *που*; *ότι* va después de decir, saber o creer."),
                    q("¿Cuál pregunta «¿dónde?»?", "πού, con acento", ["πού, con acento", "που, sin acento", "las dos"],
                      why="El acento es lo que pregunta: *Πού μένεις;* Sin acento, *που* es «que»."),
                    q("«Las amigas que viven acá»: ¿cómo cambia *που* en plural?", "no cambia", ["no cambia", "pasa a *πού*, con acento", "pasa a *ποιες*"],
                      why="*Που* es fijo: ni género ni número. *Ποιες* pregunta «¿cuáles?»."),
                ],
            },
            {
                "h": "A quien, con quien, cuyo, donde: που + un pronombre",
                "r": "El castellano cambia el relativo: «a quien», «con la que», «cuyo», «donde». El griego hablado deja *που* como está y agrega adentro de la oración un **pronombre chico** que dice el papel: *ο φίλος που **του** έδωσα το βιβλίο* (palabra por palabra: «el amigo que le di el libro»), *η φίλη που μένω μαζί **της***. Para el lugar y el momento, *που* solo: *το χωριό που γεννήθηκα*.",
                "table": {"head": ["Castellano", "Griego", "Palabra por palabra"], "rows": [
                    ["el amigo al que le di el libro", "ο φίλος που του έδωσα το βιβλίο", "el amigo que le di el libro"],
                    ["la amiga con la que vivo", "η φίλη που μένω μαζί της", "la amiga que vivo con ella"],
                    ["el vecino cuya hija es médica", "ο γείτονας που η κόρη του είναι γιατρός", "el vecino que su hija es médica"],
                    ["el pueblo donde nací", "το χωριό που γεννήθηκα", "el pueblo que nací"],
                    ["el día que llegaste", "η μέρα που έφτασες", "el día que llegaste"],
                ]},
                "ex": [
                    ["Αυτός είναι ο γείτονας που *του* δάνεισα το ποδήλατο.", "Este es el vecino al que le presté la bicicleta."],
                    ["Η φίλη που μένω μαζί *της* είναι από την Ισπανία.", "La amiga con la que vivo es de España."],
                    ["Έχω έναν φίλο που η αδελφή *του* δουλεύει σε εφημερίδα.", "Tengo un amigo cuya hermana trabaja en un diario."],
                    ["Το σπίτι *που* μένω είναι κοντά στη θάλασσα.", "La casa donde vivo queda cerca del mar."],
                ],
                "warn": "No traduzcas «con la que» palabra por palabra: *η φίλη με που μένω* no existe. La preposición no puede ir delante de *που*: va al final, con su pronombre (*μαζί της*). Y el pronombre copia al sustantivo: *ο φίλος… του*, *η φίλη… της*, *οι φίλοι… τους*.",
                "tip": "Es lo que hacemos al hablar rápido en el Río de la Plata: «el pibe que le presté la bici», «la chica que salgo con ella». En castellano está mal visto; en griego es la manera normal de decirlo.",
                "q": [
                    q("«La amiga con la que vivo» es *η φίλη που μένω…*", "μαζί της", ["μαζί της", "μαζί του", "με που"],
                      why="El *που* no lleva preposición: la repetís atrás, *μαζί της*, «con ella»."),
                    q("*Ο φίλος που … έγραψα* («el amigo al que le escribí»): ¿qué falta?", "του", ["του", "τον", "της"],
                      why="Se le escribe «a él»: *του*; *τον* sería «lo»."),
                    q("*Το χωριό που γεννήθηκα* quiere decir…", "el pueblo donde nací", ["el pueblo donde nací", "el pueblo que conocí", "¿en qué pueblo nací?"],
                      why="*που* sin acento describe, y ahí vale por «donde»; preguntar sería con *πού*."),
                ],
            },
            {
                "h": "Ότι y πως: lo que se sabe, se dice o se cree",
                "r": "Ahora el «que» viene detrás de un **verbo**: «creo que…», «dice que…», «sé que…». Si lo que sigue es una información (algo que se sabe, se dice, se cree, se ve o se lee), el griego pone **ότι**. *πως* (sin acento) es lo mismo, un poco más coloquial. Detrás va un verbo normal, en el tiempo que haga falta.",
                "table": {"head": ["Verbo", "Ejemplo", "Castellano"], "rows": [
                    ["νομίζω", "Νομίζω ότι έχεις δίκιο.", "Creo que tenés razón."],
                    ["πιστεύω", "Πιστεύω ότι θα αλλάξει γνώμη.", "Creo que va a cambiar de opinión."],
                    ["ξέρω", "Ξέρω ότι είναι αλήθεια.", "Sé que es verdad."],
                    ["λέω", "Λέει πως δεν έχει χρόνο.", "Dice que no tiene tiempo."],
                    ["διαβάζω", "Διάβασα ότι θα βρέξει.", "Leí que va a llover."],
                    ["σημαίνει", "Αυτό σημαίνει ότι συμφωνείς.", "Eso significa que estás de acuerdo."],
                ]},
                "ex": [
                    ["*Νομίζω ότι* ο Νίκος έχει δίκιο.", "Creo que Nikos tiene razón."],
                    ["Η εφημερίδα *γράφει ότι* η είδηση είναι ψέμα.", "El diario dice que la noticia es mentira."],
                    ["*Συμφωνώ* μαζί σου: *πιστεύω πως* είναι λάθος.", "Estoy de acuerdo con vos: creo que es un error."],
                    ["*Δεν νομίζω ότι* θα έρθει.", "No creo que venga."],
                ],
                "warn": "En castellano «no creo que venga» pide subjuntivo. En griego no hace falta cambiar nada: *δεν νομίζω ότι θα έρθει*, con el futuro de siempre. Y ojo con los parecidos: *πως* (que) no lleva acento y *πώς* (¿cómo?) sí; *ότι* (que) es una palabra y *ό,τι* (lo que), con coma, es otra: la ves al final de la lección.",
                "tip": "Para opinar: *νομίζω ότι…* (me parece que), *πιστεύω ότι…* (creo que, más firme), *κατά τη γνώμη μου…* (en mi opinión), *έχεις δίκιο* (tenés razón), *συμφωνώ μαζί σου* y *διαφωνώ με τον Κώστα*. *συμφωνώ* es «sonar juntos»: de ahí viene «sinfonía».",
                "more": [
                    "Después de los verbos de sentimiento, el «que» es *που*: *Χαίρομαι που ήρθες* (me alegro de que hayas venido), *Συγγνώμη που άργησα* (perdón por llegar tarde). Lo que alegra o molesta es un hecho, no una opinión.",
                    "Vas a oír también *δεν νομίζω να έρθει*: con la negación, *νομίζω* acepta *να*. Para escribir, quedate con *ότι*.",
                ],
                "q": [
                    q("«Creo que tenés razón» es *Νομίζω … έχεις δίκιο*.", "ότι", ["ότι", "που", "να"],
                      why="Después de creer va *ότι*; *που* describe una cosa y *να* es para querer."),
                    q("¿Qué otra palabra puede ir en lugar de *ότι*?", "πως, sin acento", ["πως, sin acento", "πώς, con acento", "που"],
                      why="*Πως*, sin acento, es *ότι*. Con acento, *πώς*, es «¿cómo?»."),
                    q("«No creo que venga» es…", "Δεν νομίζω ότι θα έρθει.", ["Δεν νομίζω ότι θα έρθει.", "Δεν νομίζω που έρθει.", "Δεν νομίζω ότι να έρθει."],
                      why="El griego no cambia de modo: *ότι* y el futuro, *θα έρθει*."),
                ],
            },
            {
                "h": "Να: lo que se quiere, se pide o se espera",
                "r": "Si lo que sigue al «que» no es una información sino algo que **se quiere, se pide o se aconseja**, el griego usa **να**, el mismo de la semana 11. La novedad es que el sujeto puede ser otro: *θέλω να έρθω* (quiero venir) y *θέλω να έρθ**εις*** (quiero que vengas). Donde el castellano pone «que» + subjuntivo, el griego pone *να*.",
                "table": {"head": ["Con ότι: una información", "Con να: un deseo o un pedido"], "rows": [
                    ["Λέει ότι έρχεται. (Dice que viene.)", "Μου λέει να έρθω. (Me dice que vaya.)"],
                    ["Ξέρω ότι διαβάζεις. (Sé que estudiás.)", "Θέλω να διαβάσεις. (Quiero que estudies.)"],
                    ["Πιστεύω ότι θα βρει δουλειά. (Creo que va a encontrar trabajo.)", "Ελπίζω να βρει δουλειά. (Espero que encuentre trabajo.)"],
                    ["Μου είπε ότι περιμένει. (Me dijo que está esperando.)", "Μου είπε να περιμένω. (Me dijo que esperara.)"],
                ]},
                "ex": [
                    ["*Θέλω να έρθεις* στο πάρτι μου.", "Quiero que vengas a mi fiesta."],
                    ["Ο γιατρός μου είπε *να πίνω* πολύ νερό.", "El médico me dijo que tomara mucha agua."],
                    ["*Ελπίζω να είσαι* καλά.", "Espero que estés bien."],
                    ["Η Μαρία *λέει ότι* θα έρθει, αλλά εγώ *θέλω να* έρθει νωρίς.", "María dice que va a venir, pero yo quiero que venga temprano."],
                ],
                "warn": "El error del hispanohablante es traducir «que» por *ότι* en todos lados: *θέλω ότι έρθεις* no existe. Con *θέλω* va *να*. Y *λέω* cambia de sentido según lo que siga: con *ότι* cuenta, con *να* manda.",
                "tip": "*ελπίζω* acepta los dos: *ελπίζω να έρθεις* y *ελπίζω ότι θα έρθεις* dicen casi lo mismo. Para despedirte en un mensaje: *Ελπίζω να είσαι καλά.* La Esperanza que quedó en la caja de Pandora se llamaba *Ελπίς*: es la misma palabra.",
                "q": [
                    q("«Quiero que vengas» es…", "Θέλω να έρθεις.", ["Θέλω να έρθεις.", "Θέλω ότι έρθεις.", "Θέλω που έρθεις."],
                      why="Lo que se quiere va con *να*, y el verbo lleva la persona: *έρθεις*, vos."),
                    q("*Μου είπε να περιμένω* quiere decir…", "Me dijo que esperara.", ["Me dijo que esperara.", "Me dijo que está esperando.", "Le dije que esperara."],
                      why="*να* después de *είπε* es un pedido; «está esperando» sería con *ότι*."),
                    q("«Espero que estés bien» es *Ελπίζω … είσαι καλά*.", "να", ["να", "που", "αν"],
                      why="*Ελπίζω* va con *να*, como todo lo que se desea."),
                ],
            },
            {
                "h": "Αν y μήπως: preguntar sin preguntar",
                "r": "Una pregunta puede ir adentro de otra oración: «no sé **si** viene», «pregunta **dónde** está». El «si» de la duda es **αν**. Las palabras que preguntan (*πού, πότε, πώς, τι, ποιος, γιατί*) se quedan como están, con su acento. **μήπως** es un «si» con cuidado: «¿no será que…?», «¿por casualidad…?». Con *φοβάμαι* dice lo que temés que pase.",
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Δεν ξέρω αν θα έρθει.", "No sé si va a venir."],
                    ["Ρώτησε αν έχουμε χρόνο.", "Preguntó si tenemos tiempo."],
                    ["Δεν ξέρω πού είναι.", "No sé dónde está."],
                    ["Μήπως ξέρετε πού είναι η τράπεζα;", "¿Por casualidad sabe dónde queda el banco?"],
                    ["Φοβάμαι ότι θα αργήσω.", "Me temo que voy a llegar tarde."],
                    ["Φοβάμαι μήπως χάσω το λεωφορείο.", "Tengo miedo de perder el colectivo."],
                    ["Φοβάμαι να ταξιδέψω μόνος.", "Me da miedo viajar solo."],
                ]},
                "ex": [
                    ["Δεν ξέρω *αν* η είδηση είναι σωστή.", "No sé si la noticia es correcta."],
                    ["Η Άννα ρωτάει *αν* θέλεις καφέ.", "Anna pregunta si querés café."],
                    ["*Μήπως* είδες τα κλειδιά μου;", "¿No habrás visto mis llaves?"],
                    ["Φοβάμαι *μήπως* είναι ψέμα.", "Tengo miedo de que sea mentira."],
                    ["Εξήγησέ μου *τι* σημαίνει αυτή η λέξη.", "Explicame qué significa esta palabra."],
                ],
                "warn": "Para la duda («no sé si…», «pregunta si…»), después de *δεν ξέρω* y de *ρωτάω* va *αν*, no *ότι* (con *ότι*, *δεν ξέρω* es «no sé que…», otra cosa). Y en la pregunta de adentro no se cambia el orden ni el tiempo: *Πού είναι;* → *Δεν ξέρω πού είναι.* Con *φοβάμαι* hay tres caminos: *ότι* + futuro (lo doy por seguro), *μήπως* + el tema de *να* (puede pasar) y *να* (me da miedo hacerlo).",
                "tip": "*Μήπως…;* al principio vuelve amable cualquier pregunta: *Μήπως έχετε ώρα;* (¿no tendrá hora?), *Μήπως μπορείς να με βοηθήσεις;* Usalo con desconocidos.",
                "q": [
                    q("«No sé si va a venir» es *Δεν ξέρω … θα έρθει*.", "αν", ["αν", "ότι να", "που"],
                      why="Es una duda, «si»: *αν*; con *ότι* lo darías por cierto."),
                    q("¿Para qué sirve *Μήπως…;* al principio de una pregunta?", "para preguntar con amabilidad", ["para preguntar con amabilidad", "para negar", "para dar una orden"],
                      why="*Μήπως* es «¿no será que…?»: suaviza la pregunta, no la niega."),
                    q("«No sé dónde está» es…", "Δεν ξέρω πού είναι.", ["Δεν ξέρω πού είναι.", "Δεν ξέρω που είναι.", "Δεν ξέρω αν πού είναι."],
                      why="Sigue siendo una pregunta, «dónde»: *πού*, con acento."),
                ],
            },
            {
                "h": "Επειδή, γιατί, γι' αυτό: la causa y la consecuencia",
                "r": "*γιατί* ya lo usás para preguntar «¿por qué?» y para contestar «porque». **επειδή** también es «porque», y es el que puede abrir la oración («como…»). **γι' αυτό** («por eso») va del otro lado: presenta la consecuencia. La misma idea, dos caminos: *Δεν ήρθα επειδή ήμουν άρρωστος* y *Ήμουν άρρωστος, γι' αυτό δεν ήρθα*.",
                "table": {"head": ["Palabra", "Presenta…", "Ejemplo"], "rows": [
                    ["γιατί", "la causa (en el medio)", "Δεν ήρθα γιατί ήμουν άρρωστος."],
                    ["επειδή", "la causa (en el medio o al principio)", "Επειδή έβρεχε, μείναμε στο σπίτι."],
                    ["γι' αυτό", "la consecuencia", "Έβρεχε, γι' αυτό μείναμε στο σπίτι."],
                ]},
                "ex": [
                    ["Δεν διάβασα την εφημερίδα *επειδή* δεν είχα χρόνο.", "No leí el diario porque no tuve tiempo."],
                    ["*Επειδή* ήταν αργά, πήραμε ταξί.", "Como era tarde, tomamos un taxi."],
                    ["Η οθόνη του κινητού μου έσπασε, *γι' αυτό* δεν είδα το μήνυμά σου.", "Se me rompió la pantalla del celular, por eso no vi tu mensaje."],
                    ["*Γιατί* διαφωνείς; – *Γιατί* νομίζω ότι είναι λάθος.", "¿Por qué no estás de acuerdo? – Porque me parece que es un error."],
                ],
                "warn": "El «como» de causa del castellano («como llovía, nos quedamos») no es *όπως* ni *σαν*, que comparan: es *επειδή*. Y cuando la causa va primero en una oración de dos partes, no la abras con *γιατί*: *Επειδή έβρεχε, μείναμε*. *γιατί* abre la oración cuando contestás una pregunta.",
                "tip": "*γι' αυτό* es *για αυτό*, «para eso, por eso»: la α se cae y queda el apóstrofo. Se escribe en dos palabras.",
                "q": [
                    q("«Como era tarde, tomamos un taxi» empieza con…", "Επειδή", ["Επειδή", "Όπως", "Γι' αυτό"],
                      why="La causa va adelante, «como, porque»: *Επειδή*; *γι' αυτό* es «por eso»."),
                    q("*Ήμουν άρρωστος, … δεν ήρθα.*", "γι' αυτό", ["γι' αυτό", "επειδή", "γιατί"],
                      why="Lo que sigue es la consecuencia, «por eso»; *επειδή* y *γιατί* traen la causa."),
                    q("¿Qué presenta *γι' αυτό*?", "la consecuencia", ["la consecuencia", "la causa", "una duda"],
                      why="*Γι' αυτό* es «por eso»: lo que viene es el resultado. La causa va con *επειδή* o *γιατί*."),
                ],
            },
            {
                "h": "Ό,τι, όποιος, όπου: lo que, el que, donde",
                "r": "Tres relativos que no necesitan un sustantivo adelante. **ό,τι** (con coma adentro) es «lo que, todo lo que»: *Πάρε ό,τι θέλεις*. **όποιος** es «el que, quien»: *Όποιος θέλει, μπορεί να έρθει*; se declina como un adjetivo (*όποιος, όποια, όποιο*; *όποιον*). **όπου** es «donde, en cualquier lado que»: *Κάθισε όπου θέλεις*. Los tres dejan abierta la elección. Para un «lo que» preciso, *αυτό που*: *Αυτό που λες είναι σωστό*.",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["ό,τι", "lo que, todo lo que", "Κάνε ό,τι θέλεις."],
                    ["όποιος, όποια, όποιο", "el que, la que, quien", "Όποιος διαφωνεί, μπορεί να μιλήσει."],
                    ["όπου", "donde, donde sea que", "Πάμε όπου θέλεις."],
                    ["αυτό που", "lo que (eso que)", "Δεν κατάλαβα αυτό που είπες."],
                ]},
                "ex": [
                    ["Στο ίντερνετ ο καθένας γράφει *ό,τι* θέλει.", "En internet cada uno escribe lo que quiere."],
                    ["*Όποιος* ψάχνει, βρίσκει.", "El que busca, encuentra."],
                    ["Μπορείς να καλέσεις *όποιον* θέλεις.", "Podés invitar a quien quieras."],
                    ["*Όπου* πάω, παίρνω μαζί μου τον υπολογιστή.", "A donde voy, llevo la computadora."],
                    ["*Αυτό που* λες είναι σωστό, αλλά δεν συμφωνώ.", "Lo que decís es correcto, pero no estoy de acuerdo."],
                ],
                "warn": "*ότι* y *ό,τι* suenan igual y solo los separa una coma: *Ξέρω ότι θέλεις* (sé que querés) y *Ξέρω ό,τι θέλεις* (sé todo lo que querés). Y fijate en los acentos: *πού* pregunta, *που* describe, *όπου* deja elegir.",
                "tip": "Varias palabras de la semana están escondidas en el castellano: *η εφημερίδα* es «la de un día», como «efímero»; *το ποτάμι* está en «hipopótamo» (caballo de río) y en «Mesopotamia» (entre ríos); *το ψέμα* en «seudónimo» (nombre falso); *σημαίνει* en «semáforo» y «semántica»; *εξηγώ* en «exégesis»; *η γνώμη* en «diagnóstico».",
                "q": [
                    q("«Hacé lo que quieras» es *Κάνε … θέλεις*.", "ό,τι", ["ό,τι", "ότι", "που"],
                      why="«Lo que» es *ό,τι*, con coma; *ότι* es el «que» de «dijo que»."),
                    q("«El que quiera puede venir» empieza con…", "Όποιος", ["Όποιος", "Ποιος", "Που"],
                      why="«El que, cualquiera que» es *όποιος*; *ποιος* pregunta «quién»."),
                    q("*Κάθισε όπου θέλεις* quiere decir…", "Sentate donde quieras.", ["Sentate donde quieras.", "¿Dónde querés sentarte?", "Sentate cuando quieras."],
                      why="*όπου* es «donde sea»; preguntar es *πού* y «cuando» es *όταν*."),
                ],
            },
            {
             "h": "Και οι δύο, οι τρεις μας: los dos, nosotros tres",
             "r": "«Los dos», uno **y** el otro, es **και οι δύο**, con *και* adelante: *Ήρθαν και οι δύο.* Cambia con el género y con el caso: *και τα δύο παιδιά*, *και τις δύο φορές*. «Nosotros tres» es **οι τρεις μας**, el número y la palabrita de «nuestro». Y «ninguno de los dos», **κανένας από τους δύο**, con *δεν* en el verbo.",
             "table": {
              "head": [
               "Griego",
               "Castellano"
              ],
              "rows": [
               [
                "και οι δύο φίλοι",
                "los dos amigos, ambos"
               ],
               [
                "και τα δύο",
                "los dos (cosas, chicos)"
               ],
               [
                "οι δυο μας, οι τρεις μας",
                "nosotros dos, nosotros tres"
               ],
               [
                "οι δυο σας",
                "ustedes dos"
               ],
               [
                "κανένας από τους δύο",
                "ninguno de los dos"
               ]
              ]
             },
             "ex": [
              [
               "Ο Νίκος και ο Πέτρος; Ήρθαν *και οι δύο*.",
               "¿Nikos y Petros? Vinieron los dos."
              ],
              [
               "Ποιο θέλεις; – Θέλω *και τα δύο*!",
               "¿Cuál querés? – ¡Quiero los dos!"
              ],
              [
               "Θα πάμε *οι τρεις μας*.",
               "Vamos a ir nosotros tres."
              ],
              [
               "*Κανένας από τους δύο* δεν απάντησε.",
               "Ninguno de los dos contestó."
              ]
             ],
             "warn": "Sin *και* cambia: *οι δύο φίλοι* son «los dos amigos» de los que venimos hablando; ***και** οι δύο φίλοι*, los dos, no uno solo.",
             "q": [
              {
               "prompt": "«Quiero los dos» (los libros, *τα βιβλία*) es…",
               "answer": "Θέλω και τα δύο.",
               "options": [
                "Θέλω και τα δύο.",
                "Θέλω και οι δύο.",
                "Θέλω και τους δύο."
               ],
               "why": "*Τα βιβλία* es neutro: *και **τα** δύο*."
              },
              {
               "prompt": "«Vamos nosotros tres» es…",
               "answer": "Πάμε οι τρεις μας.",
               "options": [
                "Πάμε οι τρεις μας.",
                "Πάμε και μας τρεις.",
                "Πάμε οι τρεις τους."
               ],
               "why": "El número y *μας*, detrás."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["που", "que (relativo)", "Το βιβλίο που διαβάζω είναι καλό."],
        ["ότι", "que", "Ξέρω ότι έχεις δουλειά."],
        ["πως", "que", "Λέει πως δεν έχει χρόνο."],
        ["αν", "si", "Δεν ξέρω αν θα έρθει."],
        ["μήπως", "¿no será que…?; por si", "Μήπως ξέρετε τι ώρα είναι;"],
        ["επειδή", "porque", "Δεν ήρθα επειδή ήμουν άρρωστος."],
        ["νομίζω", "creer, opinar", "Νομίζω ότι έχεις δίκιο."],
        ["πιστεύω", "creer", "Δεν πιστεύω αυτή την είδηση."],
        ["ελπίζω", "esperar, tener esperanza", "Ελπίζω να είσαι καλά."],
        ["συμφωνώ", "estar de acuerdo", "Συμφωνώ μαζί σου."],
        ["διαφωνώ", "no estar de acuerdo", "Διαφωνώ με τον αδελφό μου."],
        ["εξηγώ", "explicar", "Ο δάσκαλος εξηγεί το μάθημα."],
        ["σημαίνει", "significa", "Τι σημαίνει αυτή η λέξη;"],
        ["αλλάζω", "cambiar", "Θέλω να αλλάξω δουλειά."],
        ["η γνώμη", "la opinión", "Ποια είναι η γνώμη σου;"],
        ["η είδηση", "la noticia", "Άκουσες την είδηση;"],
        ["η εφημερίδα", "el diario", "Διαβάζω εφημερίδα κάθε πρωί."],
        ["το ίντερνετ", "internet", "Το βρήκα στο ίντερνετ."],
        ["ο υπολογιστής", "la computadora", "Δουλεύω στον υπολογιστή όλη μέρα."],
        ["η οθόνη", "la pantalla", "Η οθόνη του κινητού μου έσπασε."],
        ["το ποτάμι", "el río", "Το χωριό είναι δίπλα σε ένα ποτάμι."],
        ["η φωτιά", "el fuego", "Τα παιδιά κάθονται κοντά στη φωτιά."],
        ["η αλλαγή", "el cambio", "Φοβάται τις αλλαγές."],
        ["η φράση", "la frase", "Δεν κατάλαβα αυτή τη φράση."],
        ["η αλήθεια", "la verdad", "Πες μου την αλήθεια."],
        ["το ψέμα", "la mentira", "Αυτό είναι ψέμα."],
        ["το λάθος", "el error", "Έκανα ένα λάθος."],
        ["σωστός", "correcto", "Η απάντησή σου είναι σωστή."],
        ["επίσης", "también; igualmente", "Καλό Σαββατοκύριακο! – Επίσης!"],
        ["σοβαρός", "serio", "Είναι ένα σοβαρό πρόβλημα."],
    ],
    "can": [
        ("Describir a alguien o algo con una oración con που", [9, 10, 11, 13]),
        ("Opinar y contar lo que dice otro con ότι, y pedir con να", [30, 31, 33, 35]),
        ("Decir lo que no sabés o temés con αν y μήπως", [32, 36]),
        ("Dar la causa y la consecuencia, y decir «lo que» y «el que»", [46, 47, 48]),
    ],
    "items": [
        # parte 0 — που (1-16)
        ch(0, "¿Qué significa?", "Ο άνθρωπος που μένει δίπλα είναι γιατρός.", "La persona que vive al lado es médico.", ["La persona que vive al lado es médico.", "¿Dónde vive el médico de al lado?", "La persona dice que al lado vive un médico."], "*που* sin acento, detrás de un sustantivo, es el relativo: «que». «¿Dónde?» sería *πού*, con acento, y «dice que» llevaría *ότι*."),
        ch(0, "¿Cuál va?", "Το σπίτι ___ νοίκιασα είναι μικρό.", "που", ["που", "πού", "ότι"], "Viene detrás de un sustantivo (*το σπίτι*) y lo describe: *που*, sin acento. *πού* pregunta «¿dónde?» y *ότι* va detrás de un verbo como *νομίζω*."),
        ch(0, "¿Cómo se dice «quien» acá?", "Η γυναίκα ___ δουλεύει εδώ είναι η αδελφή μου.", "που", ["που", "ποια", "να"], "Para «que», «quien» y «la cual» alcanza con *που*, que no cambia. *ποια* es para preguntar: *Ποια δουλεύει εδώ;*"),
        ch(0, "Elegí el pronombre que falta: «el amigo al que le di el libro».", "Ο φίλος που ___ έδωσα το βιβλίο μένει στην Κρήτη.", "του", ["του", "τον", "της"], "«A quien» es *που* + el pronombre de objeto indirecto, que va en genitivo: *του* (a él). *τον* sería objeto directo y *της*, «a ella»."),
        li(0, "νομίζω", ["νομίζω", "γνωρίζω", "νομίζει"], "*νομίζω*: creo, me parece. La -ω final es la de «yo»; *νομίζει* es «él, ella»."),
        cz(0, QUE, "Το βιβλίο ___ διαβάζω είναι πολύ καλό.", "που", note="Detrás de un sustantivo, para decir cuál es: *που*, sin acento."),
        cz(0, "Completá con el pronombre: «la amiga con la que vivo».", "Η φίλη που μένω μαζί ___ είναι από την Ισπανία.", "της", note="La preposición no va delante de *που*: va al final con su pronombre. *η φίλη* es femenino: *μαζί της*."),
        cz(0, "Completá con el pronombre: «el vecino al que le presté la bicicleta».", "Αυτός είναι ο γείτονας που ___ δάνεισα το ποδήλατο.", "του", note="«Al que le presté»: *που* + *του*, el pronombre de objeto indirecto (genitivo) de «él»."),
        tr(0, "El libro que compré ayer es caro.", "Το βιβλίο που αγόρασα χθες είναι ακριβό.", ["Το βιβλίο που το αγόρασα χθες είναι ακριβό.", "Είναι ακριβό το βιβλίο που αγόρασα χθες.", "Το βιβλίο που χθες αγόρασα είναι ακριβό.", "Το βιβλίο το οποίο αγόρασα χθες είναι ακριβό."], "«Que» detrás de un sustantivo: *που*. No cambia aunque sea el objeto de *αγόρασα*."),
        tr(0, "El hombre que trabaja acá es mi vecino.", "Ο άντρας που δουλεύει εδώ είναι ο γείτονάς μου.", ["Ο άντρας που δουλεύει εδώ είναι γείτονάς μου.", "Ο άνθρωπος που δουλεύει εδώ είναι ο γείτονάς μου.", "Ο άνθρωπος που δουλεύει εδώ είναι γείτονάς μου.", "Ο άντρας που εργάζεται εδώ είναι ο γείτονάς μου.", "Ο άνθρωπος που εργάζεται εδώ είναι ο γείτονάς μου.", "Ο άντρας ο οποίος δουλεύει εδώ είναι ο γείτονάς μου."], "*που* hace de sujeto de *δουλεύει* y no cambia. Y *ο γείτονάς μου* lleva su segundo acento, como en la semana 8."),
        ty(0, "Uní las dos oraciones con *που*.", "Έχω έναν φίλο. Ο φίλος μένει στην Αθήνα.", "Έχω έναν φίλο που μένει στην Αθήνα.", ["Έχω έναν φίλο, που μένει στην Αθήνα.", "Έχω έναν φίλο ο οποίος μένει στην Αθήνα."], "El sustantivo repetido desaparece y en su lugar va *που*: *έναν φίλο που μένει…*"),
        ty(0, "Uní las dos oraciones con *που*. Empezá con *Είδαμε*.", "Είδαμε μια ταινία. Η ταινία ήταν πολύ καλή.", "Είδαμε μια ταινία που ήταν πολύ καλή.", ["Είδαμε μια ταινία, που ήταν πολύ καλή.", "Είδαμε μια ταινία η οποία ήταν πολύ καλή."], "*που* reemplaza a *η ταινία* de la segunda oración y no cambia por ser femenino."),
        tr(0, "La amiga con la que vivo se llama Anna.", "Η φίλη που μένω μαζί της λέγεται Άννα.", ["Η φίλη που μένω μαζί της τη λένε Άννα.", "Η φίλη που μένω μαζί της είναι η Άννα.", "Η φίλη μου που μένω μαζί της λέγεται Άννα.", "Η φίλη με την οποία μένω λέγεται Άννα.", "Η φίλη που μένουμε μαζί λέγεται Άννα."], "«Con la que»: *που* al principio y la preposición al final con su pronombre, *μαζί της*."),
        fx(0, "Ο άνθρωπος πού μιλάει τώρα είναι ο δάσκαλός μου.", "πού", "που", "tilde", "El relativo va sin acento: *που*. Con acento, *πού* pregunta «¿dónde?»."),
        fx(0, "Το μήνυμα ότι έστειλες δεν έφτασε.", "ότι", "που", "conector", "Detrás de un sustantivo (*το μήνυμα*), el «que» es *που*. *ότι* va detrás de un verbo de decir, saber o creer."),
        di(0, "Το σπίτι που μένω είναι κοντά στη θάλασσα.", note="*που* sin acento: es el relativo, acá con el sentido de «donde». *θάλασσα*, con dos σ."),
        # parte 1 — ότι, να, αν, μήπως (17-38)
        ch(1, "¿Qué significa?", "Η Μαρία λέει ότι θα έρθει.", "María dice que va a venir.", ["María dice que va a venir.", "María me dice que vaya.", "María quiere venir."], "*λέει ότι* cuenta una información: dice que va a venir. Para un pedido sería *λέει να*."),
        ch(1, "¿Qué significa?", "Η Μαρία μου λέει να έρθω.", "María me dice que vaya.", ["María me dice que vaya.", "María me dice que va a venir.", "María dice que fui."], "*λέω να* es un pedido: el «que» + subjuntivo del castellano. *έρθω* es «yo»."),
        ch(1, "¿Cuál va?", "Θέλω ___ έρθεις στο πάρτι.", "να", ["να", "ότι", "που"], "Lo que se quiere va con *να*: *θέλω να έρθεις*, «quiero que vengas». *θέλω ότι* no existe."),
        ch(1, "¿Cuál va?", "Νομίζω ___ ο Νίκος έχει δίκιο.", "ότι", ["ότι", "να", "που"], "Lo que se cree o se opina va con *ότι*: *νομίζω ότι…* *που* va detrás de un sustantivo."),
        ch(1, "¿Cuál va?", "Δεν ξέρω ___ θα έρθει η Ελένη. (si)", "αν", ["αν", "να", "που"], "El «si» de la duda es *αν*: *δεν ξέρω αν θα έρθει*."),
        ch(1, "Querés preguntarle a un desconocido con amabilidad. ¿Cómo empezás?", "___ ξέρετε πού είναι η τράπεζα;", "Μήπως", ["Μήπως", "Επειδή", "Ότι"], "*Μήπως…;* vuelve amable la pregunta: «¿por casualidad sabe…?». Y adentro, *πού* con acento, porque pregunta."),
        ch(1, "¿Cuál va?", "Φοβάμαι ___ χάσω το λεωφορείο.", "μήπως", ["μήπως", "αν", "που"], "Lo que temés que pase: *φοβάμαι μήπως* + el tema de *να* (*χάσω*). Con *ότι* iría el futuro: *φοβάμαι ότι θα χάσω*."),
        li(1, "ελπίζω", ["ελπίζω", "αλλάζω", "ελπίζει"], "*ελπίζω*: espero, tengo esperanza. No lo confundas con *περιμένω*, que es esperar a alguien o algo."),
        cz(1, QUE, "Πιστεύω ___ η είδηση είναι σωστή.", "ότι", ["πως"], "Lo que se cree: *πιστεύω ότι* (o *πως*)."),
        cz(1, QUE, "Ο γιατρός μου είπε ___ πίνω πολύ νερό. (que tome)", "να", note="Es un consejo, no una información: *μου είπε να πίνω*. Con *ότι* sería «me dijo que tomo mucha agua»."),
        cz(1, "Completá: «si».", "Η Άννα ρωτάει ___ θέλεις καφέ.", "αν", ["μήπως"], "Detrás de *ρωτάω*, el «si» es *αν*. *μήπως* también se oye acá."),
        cz(1, "Completá con el verbo.", "Ελπίζω να ___ καλά. (είμαι, εσύ)", "είσαι", note="*ελπίζω να* + verbo: «espero que estés bien». *είμαι* no cambia de tema con *να*."),
        cz(1, "Completá con el verbo en presente.", "Εγώ λέω ναι και εσύ λες όχι: εμείς οι δύο ___. (διαφωνώ)", "διαφωνούμε", note="*διαφωνώ* es un verbo en -ώ como *μπορώ* (semana 18): nosotros, *διαφωνούμε*."),
        tr(1, "Creo que tenés razón.", "Νομίζω ότι έχεις δίκιο.", ["Νομίζω πως έχεις δίκιο.", "Πιστεύω ότι έχεις δίκιο.", "Πιστεύω πως έχεις δίκιο.", "Εγώ νομίζω ότι έχεις δίκιο.", "Νομίζω ότι εσύ έχεις δίκιο."], "Una opinión: *νομίζω ότι*. «Tener razón» es *έχω δίκιο*."),
        tr(1, "Quiero que vengas mañana.", "Θέλω να έρθεις αύριο.", ["Αύριο θέλω να έρθεις.", "Θέλω αύριο να έρθεις.", "Εγώ θέλω να έρθεις αύριο.", "Θέλω να έρθεις εσύ αύριο."], "«Quiero que» + subjuntivo es *θέλω να* con el verbo en la persona del otro: *έρθεις*."),
        tr(1, "No sé si Nikos está en casa.", "Δεν ξέρω αν ο Νίκος είναι στο σπίτι.", ["Δεν ξέρω αν είναι ο Νίκος στο σπίτι.", "Δεν ξέρω αν ο Νίκος είναι σπίτι.", "Δεν ξέρω αν είναι ο Νίκος σπίτι.", "Δεν ξέρω αν είναι στο σπίτι ο Νίκος.", "Δεν ξέρω αν είναι σπίτι ο Νίκος.", "Εγώ δεν ξέρω αν ο Νίκος είναι στο σπίτι."], "El «si» de la duda detrás de *δεν ξέρω* es *αν*."),
        tr(1, "Kostas dice que no está de acuerdo.", "Ο Κώστας λέει ότι δεν συμφωνεί.", ["Ο Κώστας λέει πως δεν συμφωνεί.", "Ο Κώστας λέει ότι διαφωνεί.", "Ο Κώστας λέει πως διαφωνεί."], "Lo que alguien dice: *λέει ότι*. *συμφωνώ* es en -ώ: él, *συμφωνεί*."),
        tr(1, "Espero que encuentres tus llaves.", "Ελπίζω να βρεις τα κλειδιά σου.", ["Ελπίζω ότι θα βρεις τα κλειδιά σου.", "Ελπίζω πως θα βρεις τα κλειδιά σου."], "*ελπίζω να* + el tema: *βρίσκω* → *να βρω, να βρεις*. También vale *ελπίζω ότι θα βρεις*."),
        ty(1, "Contá lo que dice Petros. Empezá con *Ο Πέτρος λέει ότι…*", "Ο Πέτρος: «Είμαι κουρασμένος.»", "Ο Πέτρος λέει ότι είναι κουρασμένος.", ["Ο Πέτρος λέει πως είναι κουρασμένος."], "Detrás de *λέει ότι* el verbo pasa a «él»: *είμαι* → *είναι*. Nada más cambia."),
        ty(1, "Meté la pregunta adentro de la oración. Empezá con *Δεν ξέρω…*", "Πού είναι τα γυαλιά μου;", "Δεν ξέρω πού είναι τα γυαλιά μου.", ["Εγώ δεν ξέρω πού είναι τα γυαλιά μου."], "La palabra que pregunta se queda igual, con su acento (*πού*), y el orden no cambia."),
        fx(1, "Θέλω ότι πας στον γιατρό σήμερα.", "ότι", "να", "conector", "Lo que se quiere va con *να*: *θέλω να πας*. *ότι* es para lo que se sabe, se dice o se cree."),
        di(1, "Νομίζω ότι έχεις δίκιο.", note="*ότι* es una sola palabra, sin coma. *δίκιο* se escribe con ι las dos veces."),
        # parte 2 — επειδή, γι' αυτό, ό,τι, όποιος, όπου (39-50)
        ch(2, "¿Causa o consecuencia?", "Ήμουν άρρωστος, ___ δεν ήρθα.", "γι' αυτό", ["γι' αυτό", "επειδή", "ότι"], "No venir es la consecuencia de estar enfermo: *γι' αυτό*, «por eso». *επειδή* presentaría la causa."),
        ch(2, "¿Cómo empieza? «Como llovía, nos quedamos en casa.»", "___ έβρεχε, μείναμε στο σπίτι.", "Επειδή", ["Επειδή", "Όπως", "Γι' αυτό"], "El «como» de causa es *επειδή*. *όπως* compara («tal como») y *γι' αυτό* presenta la consecuencia."),
        ch(2, "¿Cuál va? «Llevate lo que quieras.»", "Πάρε ___ θέλεις.", "ό,τι", ["ό,τι", "ότι", "που"], "«Lo que, todo lo que» es *ό,τι*, con coma. *ότι* sin coma es el «que» de *νομίζω ότι*."),
        ch(2, "¿Cuál va? «El que quiera puede venir.»", "___ θέλει μπορεί να έρθει.", "Όποιος", ["Όποιος", "Ποιος", "Που"], "«El que, quien» sin sustantivo adelante es *όποιος*. *ποιος* pregunta y *που* necesita un sustantivo delante."),
        li(2, "επειδή", ["επειδή", "επίσης", "παιδί"], "*επειδή*: porque. El acento va al final: e-pi-dí."),
        cz(2, "Completá: «porque».", "Δεν αγόρασα την εφημερίδα ___ δεν είχα λεφτά.", "επειδή", ["διότι", "γιατί"], "La causa: *επειδή* o *γιατί*. En el medio de la oración valen los dos."),
        cz(2, "Completá: «donde quieras».", "Κάθισε ___ θέλεις.", "όπου", note="«Donde» sin sustantivo adelante, dejando elegir: *όπου*. *πού* es para preguntar."),
        tr(2, "No vine porque estaba enfermo.", "Δεν ήρθα επειδή ήμουν άρρωστος.", ["Δεν ήρθα διότι ήμουν άρρωστος.", "Δεν ήρθα διότι ήμουν άρρωστη.", "Δεν ήρθα γιατί ήμουν άρρωστος.", "Δεν ήρθα, επειδή ήμουν άρρωστος.", "Δεν ήρθα, γιατί ήμουν άρρωστος.", "Δεν ήρθα επειδή ήμουν άρρωστη.", "Δεν ήρθα γιατί ήμουν άρρωστη.", "Δεν ήρθα, επειδή ήμουν άρρωστη.", "Δεν ήρθα, γιατί ήμουν άρρωστη.", "Επειδή ήμουν άρρωστος, δεν ήρθα.", "Επειδή ήμουν άρρωστη, δεν ήρθα."], "La causa con *επειδή* o *γιατί*. Lo que duraba va en imperfecto (*ήμουν*) y lo que pasó, en aoristo (*δεν ήρθα*)."),
        tr(2, "Hacé lo que quieras.", "Κάνε ό,τι θέλεις.", ["Κάνε ό,τι θες.", "Να κάνεις ό,τι θέλεις.", "Κάνε εσύ ό,τι θέλεις."], "«Lo que» abierto, sin decir qué: *ό,τι*, con coma. El imperativo de *κάνω* es *κάνε*."),
        ty(2, "Uní las dos oraciones con *γι' αυτό* (por eso).", "Δεν είχα χρόνο. Δεν διάβασα την εφημερίδα.", "Δεν είχα χρόνο, γι' αυτό δεν διάβασα την εφημερίδα.", ["Δεν είχα χρόνο, γι’ αυτό δεν διάβασα την εφημερίδα.", "Δεν είχα χρόνο γι’ αυτό δεν διάβασα την εφημερίδα.", "Δεν είχα χρόνο, για αυτό δεν διάβασα την εφημερίδα.", "Δεν είχα χρόνο και γι' αυτό δεν διάβασα την εφημερίδα.", "Δεν είχα χρόνο, και γι' αυτό δεν διάβασα την εφημερίδα.", "Δεν είχα χρόνο. Γι' αυτό δεν διάβασα την εφημερίδα.", "Δεν είχα χρόνο. Γι’ αυτό δεν διάβασα την εφημερίδα."], "Primero la causa, después *γι' αυτό* y la consecuencia. Se escribe con apóstrofo: *γι' αυτό*."),
        fx(2, "Γιατί ήταν αργά, πήραμε ταξί.", "Γιατί", "Επειδή", "conector", "Cuando la causa abre una oración de dos partes va *επειδή*. *γιατί* abre solo la respuesta a una pregunta."),
        di(2, "Όποιος θέλει, μπορεί να αλλάξει γνώμη.", note="*όποιος* con οι; *αλλάξει* con dos λ y ξ; *γνώμη* con ω y η."),
        # más práctica (4.6)
        bl(7, ch(2, "Elegí la forma correcta.", "Ποιο βιβλίο θέλεις; – Θέλω ___!", "και τα δύο", ["και τα δύο", "και οι δύο", "και τις δύο"], "*Το βιβλίο* es neutro → *και **τα** δύο*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Θα πάμε οι τρεις ___: εσύ, εγώ και η Άννα.", "μας", ["μας", "σας", "τους"], "«Nosotros» tres → *οι τρεις **μας***.")),
        bl(7, cz(2, "Completá.", "Ο Νίκος και ο Πέτρος; Ήρθαν ___ οι δύο! (los dos)", "και", note="Uno **y** el otro: *και οι δύο*.")),
        bl(7, cz(2, "Completá.", "Κανένας από ___ δύο δεν ήρθε. (de los dos amigos)", "τους", note="*Από* + acusativo → *τους δύο*.")),
        bl(7, tr(2, "Quiero los dos. (los libros)", "Θέλω και τα δύο", note="*Τα βιβλία*: *και τα δύο*.")),
        bl(7, fx(2, "Κανένας από τους δύο ήρθε.", "ήρθε", "δεν ήρθε", "negacion", "*Κανένας* pide *δεν* en el verbo.")),
    ],
    "lecturas": [
        {
            "emoji": "🌊",
            "title": "Ο Ηράκλειτος και το ποτάμι",
            "tema": "filosofía",
            "grammar": "που relativo, ότι detrás de decir y creer, επειδή, ό,τι",
            "text": (
                "Ο Ηράκλειτος έζησε στην Έφεσο γύρω στο 500 π.Χ. Έγραψε ένα βιβλίο που χάθηκε: σήμερα έχουμε μόνο μικρές φράσεις, που τις βρίσκουμε σε βιβλία άλλων. Επειδή έγραφε δύσκολα, οι αρχαίοι τον έλεγαν «Σκοτεινό».\n\n"
                "Πολλοί νομίζουν ότι ο Ηράκλειτος είπε «τα πάντα ρει». Η αλήθεια είναι ότι αυτή η φράση δεν υπάρχει σε κανένα κομμάτι του βιβλίου του. Τη βρίσκουμε πολλούς αιώνες αργότερα, σε ανθρώπους που εξηγούν τη φιλοσοφία του. Ο Πλάτων γράφει ότι, όπως έλεγε ο Ηράκλειτος, δεν μπορείς να μπεις δύο φορές στο ίδιο ποτάμι.\n\n"
                "Τι είπε ο ίδιος; Μια φράση του λέει ότι σε αυτούς που μπαίνουν στα ίδια ποτάμια τρέχουν άλλα και άλλα νερά. Δεν λέει ότι το ποτάμι δεν υπάρχει. Πολλοί το εξηγούν έτσι: το ποτάμι μένει το ίδιο επειδή το νερό του αλλάζει. Νερό που δεν τρέχει δεν είναι ποτάμι· είναι λίμνη.\n\n"
                "Για τον Ηράκλειτο, ο κόσμος είναι μια φωτιά που ζει πάντα: ανάβει και σβήνει με μέτρο. Πίστευε ότι η αλλαγή δεν είναι λάθος του κόσμου. Είναι ο τρόπος που υπάρχει ό,τι υπάρχει."
            ),
            "gloss": {
                "ηράκλειτος": "Heráclito",
                "γύρω": "alrededor de, hacia",
                "π.χ": "antes de Cristo (προ Χριστού)",
                "ό,τι": "lo que, todo lo que",
                "χάθηκε": "se perdió",
                "σκοτεινό": "oscuro",
                "πολλοί": "muchos",
                "πάντα": "acá: todas las cosas (τα πάντα); también «siempre»",
                "ρει": "fluye (griego antiguo)",
                "κομμάτι": "pedazo, fragmento",
                "αιώνες": "siglos",
                "αργότερα": "más tarde",
                "πλάτων": "Platón",
                "λίμνη": "lago",
                "ανάβει": "se enciende",
                "σβήνει": "se apaga",
                "μέτρο": "medida",
            },
            "questions": [
                ["¿De dónde conocemos hoy lo que escribió Heráclito?", ["De frases citadas en libros de otros", "De su libro, guardado en Éfeso", "De un libro que le dedicó Platón"], "De frases citadas en libros de otros"],
                ["Según el texto, ¿qué es el agua que no corre?", ["Un lago, no un río", "Un río, pero quieto", "Un río que se apagó"], "Un lago, no un río"],
                ["Según el texto, ¿por qué el río sigue siendo el mismo?", ["Porque su agua cambia", "Porque su agua es la misma", "Porque su agua no se mueve"], "Porque su agua cambia"],
            ],
            "vf": [
                ["Οι αρχαίοι έλεγαν τον Ηράκλειτο «Σκοτεινό» επειδή έγραφε δύσκολα.", "σωστό"],
                ["Ο Ηράκλειτος έλεγε ότι ο κόσμος είναι νερό.", "λάθος", "ο κόσμος είναι μια φωτιά που ζει πάντα"],
                ["Ο Ηράκλειτος ταξίδεψε στην Αθήνα.", "δεν αναφέρεται"],
                ["Το «τα πάντα ρει» υπάρχει στα κομμάτια του βιβλίου του.", "λάθος", "αυτή η φράση δεν υπάρχει σε κανένα κομμάτι του βιβλίου του"],
                ["Ο Πλάτων διάβασε όλο το βιβλίο του Ηράκλειτου.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los «que» y sus parientes (που, ότι, ό,τι, επειδή) y los verbos de decir y creer que llevan ότι detrás", "targets": ["που", "ότι", "ό,τι", "επειδή", "νομίζουν", "γράφει", "λέει", "πίστευε"]},
        },
        {
            "emoji": "📰",
            "title": "Τι λένε οι ειδήσεις;",
            "tema": "vida",
            "grammar": "ότι y να, αν y μήπως, επειδή y γι' αυτό, όποιος y ό,τι",
            "text": (
                "— Κώστα, διάβασες την είδηση που έχουν σήμερα όλες οι εφημερίδες;\n\n"
                "— Όχι ακόμα. Τι λένε;\n\n"
                "— Λένε ότι ο δήμος αποφάσισε να κλείσει το κέντρο της πόλης για τα αυτοκίνητα κάθε Κυριακή. Όποιος θέλει να πάει εκεί θα πηγαίνει με το μετρό, με το ποδήλατο ή με τα πόδια.\n\n"
                "— Σοβαρά; Και οι άνθρωποι που μένουν εκεί;\n\n"
                "— Η εφημερίδα γράφει ότι οι κάτοικοι θα μπορούν να μπαίνουν με το αυτοκίνητό τους. Εγώ νομίζω ότι είναι καλή ιδέα, επειδή το κέντρο θα γίνει πιο ήσυχο και πιο καθαρό.\n\n"
                "— Δεν συμφωνώ. Φοβάμαι μήπως χάσουν δουλειά τα μαγαζιά. Ο θείος μου, που έχει ένα εστιατόριο εκεί, λέει ότι οι περισσότεροι πελάτες του έρχονται με αυτοκίνητο.\n\n"
                "— Ίσως. Στο ίντερνετ όμως διάβασα ότι σε άλλες πόλεις τα μαγαζιά δούλεψαν καλύτερα μετά από μια τέτοια αλλαγή.\n\n"
                "— Δεν ξέρω αν είναι αλήθεια. Στο ίντερνετ ο καθένας γράφει ό,τι θέλει.\n\n"
                "— Έχεις δίκιο, γι' αυτό ρωτάω και εσένα! Ελπίζω μόνο να μην αλλάξουν γνώμη σε έναν μήνα.\n\n"
                "— Θα δούμε. Πάντως την Κυριακή θα πάρω το ποδήλατο."
            ),
            "gloss": {
                "κέντρο": "centro",
                "σοβαρά": "¿en serio?",
                "μαγαζιά": "negocios, comercios",
                "θείος": "tío",
                "πελάτες": "clientes",
                "όμως": "pero, sin embargo",
                "καθένας": "cada uno, cualquiera",
                "δίκιο": "razón (έχεις δίκιο: tenés razón)",
                "εσένα": "a vos",
                "πάντως": "de todos modos",
                "ό,τι": "lo que, todo lo que",
            },
            "questions": [
                ["¿Por qué le parece bien la idea a la otra persona?", ["Porque el centro va a ser más tranquilo", "Porque los vecinos del centro la pidieron", "Porque el subte va a funcionar mejor"], "Porque el centro va a ser más tranquilo"],
                ["¿Qué leyó en internet la otra persona?", ["Que en otras ciudades los negocios mejoraron", "Que en otras ciudades los negocios perdieron", "Que en otras ciudades cambiaron de opinión"], "Que en otras ciudades los negocios mejoraron"],
                ["¿Qué piensa Kostas de lo que se lee en internet?", ["Que cada uno escribe lo que quiere", "Que es más serio que los diarios", "Que sirve para cambiar de opinión"], "Que cada uno escribe lo que quiere"],
            ],
            "vf": [
                ["Οι κάτοικοι του κέντρου θα μπορούν να μπαίνουν με το αυτοκίνητό τους.", "σωστό"],
                ["Ο θείος του Κώστα έχει ένα φαρμακείο στο κέντρο.", "λάθος", "Ο θείος μου, που έχει ένα εστιατόριο εκεί"],
                ["Το μετρό θα είναι φτηνότερο την Κυριακή.", "δεν αναφέρεται"],
                ["Ο Κώστας φοβάται για τη δουλειά των μαγαζιών.", "σωστό"],
                ["Την Κυριακή ο Κώστας θα πάει με το ποδήλατο.", "σωστό"],
            ],
            "hunt": {"label": "Tocá las palabras que unen oraciones: los tres «que», el «si», la causa y los relativos abiertos", "targets": ["που", "ότι", "αν", "μήπως", "επειδή", "όποιος", "ό,τι"]},
        },
    ],
}
