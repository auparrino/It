# -*- coding: utf-8 -*-
"""Semana 34 — Το πρόβλημα του κράτους.  Las declinaciones cultas: neutros en -ος, -μα y femeninos en -η / -εις,
masculinos en -έας y -ής, femeninos en -ος; adjetivos en -ής / -ές y en -ύς / -ιά / -ύ."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

GEN = "Completá con el genitivo."
PL = "Completá con el plural."
ADJ = "Completá con el adjetivo en la forma que va."

WEEK = {
    "week": 34,
    "title": "Το πρόβλημα του κράτους",
    "level": "B2",
    "focus": "Las palabras de la política, de la historia y de las ideas son cultas, y se declinan distinto: το κράτος hace του κράτους y τα κράτη, το πρόβλημα corre el acento, ο συγγραφέας hace οι συγγραφείς, η είσοδος es femenina aunque termine en -ος. Y dos tipos de adjetivos nuevos: ακριβής y βαθύς.",
    "fare": "Hablar de la sociedad y del Estado (el gobierno, la administración, la situación, las relaciones), nombrar profesiones como el escritor, el fiscal o el intérprete, describir tamaño, altura y profundidad, y leer un texto de historia o de política sin tropezar con los genitivos.",
    "tema": "Neutros en -ος (το κράτος, του κράτους, τα κράτη), -μα con el acento que se corre (του προβλήματος, των προβλημάτων), -η / -εις (των λύσεων), masculinos en -έας (οι συγγραφείς) y en -ής (οι συγγενείς), femeninos en -ος (η είσοδος), adjetivos en -ής / -ές (ακριβής) y en -ύς / -ιά / -ύ (βαθύς); Alejandro y el mundo helenístico, el Estado griego de hoy",
    "keys": [
        "Hay neutros en -ος: *το κράτος, του κράτους, τα κράτη, των κρατών*. El plural termina en -η, no en -α.",
        "Los neutros en -μα suman una sílaba y el acento se corre: *το πρόβλημα, του προβλήματος, των προβλημάτων*.",
        "Los femeninos en -η hacen el genitivo plural en -εων, con el acento en la antepenúltima: *των λύσεων, των κυβερνήσεων*.",
        "*ο συγγραφέας* hace el plural *οι συγγραφείς* (nominativo y acusativo) y *των συγγραφέων*; *ο συγγενής*, *οι συγγενείς*.",
        "Algunos -ος son femeninos y se declinan como *ο δρόμος*: *η είσοδος, την είσοδο, της εισόδου*.",
        "*ακριβής* (exacto) sirve para masculino y femenino; el neutro es *ακριβές*. *βαθύς, βαθιά, βαθύ*: la -ύ queda solo en *βαθύς* y *βαθύ*; las demás formas llevan -ι- (*βαθιά, βαθιοί, βαθιού*).",
    ],
    "lesson": {
        "intro": "Hasta acá hablaste de la casa, del café y del viaje. Pero en cuanto abrís un diario o un libro de historia aparecen otras palabras: *το κράτος* (el Estado), *η κυβέρνηση* (el gobierno), *ο συγγραφέας* (el escritor), *διεθνής* (internacional). Son palabras cultas, muchas vienen del griego antiguo, y se declinan con moldes que todavía no viste. No son difíciles: son pocos moldes y cada uno tiene una marca que se reconoce enseguida. Y el castellano te ayuda, porque más de la mitad de estas palabras ya las conocés de otro modo: democracia, etnia, biblioteca, batiscafo.",
        "parts": [
            {"h": "Neutros en -ος y en -μα, femeninos en -η: el acento que se mueve", "blocks": [0, 1, 2]},
            {"h": "Masculinos en -έας y en -ής, femeninos en -ος", "blocks": [3, 4]},
            {"h": "Adjetivos cultos: ακριβής y βαθύς", "blocks": [5, 6, 7]},
            {"h": "Palabras griegas que ya usás", "blocks": [8]},
        ],
        "blocks": [
            {
                "h": "Το κράτος, του κράτους, τα κράτη",
                "r": "Algunas palabras en *-ος* no son masculinas: ***το** κράτος*, el Estado; ***το** έθνος*, la nación; ***το** μέγεθος*, el tamaño. Ya sabías ***το** λάθος*, el error.",
                "p": ["Cambian a su manera. «Del Estado» es *του κράτ**ους***, y en plural, *τα κράτ**η***."],
                "table": {"head": ["Caso", "Singular", "Plural", "Con el acento atrás"], "rows": [
                    ["Nominativo", "το κράτος", "τα κράτη", "το μέγεθος → τα μεγέθη"],
                    ["Acusativo", "το κράτος", "τα κράτη", "το μέγεθος → τα μεγέθη"],
                    ["Genitivo", "του κράτους", "των κρατών", "του μεγέθους → των μεγεθών"],
                ]},
                "ex": [
                    ["Η Ελλάδα είναι ένα μικρό *κράτος*.", "Grecia es un Estado chico."],
                    ["Η Βουλή είναι μέρος του *κράτους*.", "El parlamento es parte del Estado."],
                    ["Τα Ηνωμένα *Έθνη* είναι στη Νέα Υόρκη.", "Las Naciones Unidas están en Nueva York."],
                    ["*Τι είδους* μουσική σου αρέσει;", "¿Qué tipo de música te gusta?"],
                    ["Στο *τέλος* της ταινίας όλοι έκλαιγαν.", "Al final de la película todos lloraban."],
                ],
                "warn": "No es *ο κράτος* ni *τα κράτα*. El artículo es lo que te avisa.",
                "more": [
                    "*Τι είδους…;* (¿qué tipo de…?) es un genitivo fijo: *τι είδους βιβλία διαβάζεις;* Lo vas a oír todo el tiempo.",
                    "*το λάθος* y *το χρέος* van igual: *του λάθους, τα λάθη; του χρέους, τα χρέη*.",
                ],
                "q": [
                    q("«Del Estado» es…", "του κράτους", ["του κράτους", "του κράτος", "της κράτους"],
                      why="Los neutros en *-ος* hacen el genitivo en *-ους*, y el artículo es *του*."),
                    q("El plural de *το έθνος* es…", "τα έθνη", ["τα έθνη", "οι έθνη", "τα έθνος"],
                      why="Neutro en *-ος*: el plural lleva *τα* y termina en *-η*, *τα έθνη*."),
                    q("¿Qué género tiene *το μέγεθος* (el tamaño)?", "neutro", ["neutro", "masculino", "femenino"],
                      why="Lleva *το*: es neutro, aunque termine en *-ος* como *ο δρόμος*."),
                ],
            },
            {
                "h": "Του προβλήματος: el acento que se corre en -μα",
                "r": ("Los de *-μα* suman una sílaba. La fuerza nunca puede caer más allá de la tercera desde "
    "el final, así que a veces se corre: *το **πρό**βλημα*, *του προ**βλή**ματος*, *τα "
    "προ**βλή**ματα*. En *το **θέ**μα*, *του **θέ**ματος* no hace falta moverla."),
                "p": ["En «de los problemas» se corre otra vez: *των προβλη**μά**των*."],
                "table": {"head": ["Caso", "το θέμα", "το πρόβλημα"], "rows": [
                    ["Nominativo singular", "το θέμα", "το πρόβλημα"],
                    ["Genitivo singular", "του θέματος", "του προβλήματος"],
                    ["Nominativo plural", "τα θέματα", "τα προβλήματα"],
                    ["Genitivo plural", "των θεμάτων", "των προβλημάτων"],
                ]},
                "ex": [
                    ["Η λύση του *προβλήματος* δεν είναι εύκολη.", "La solución del problema no es fácil."],
                    ["Τα *προβλήματα* της πόλης είναι πολλά.", "Los problemas de la ciudad son muchos."],
                    ["Η Βουλή συζητάει τα *δικαιώματα* των πολιτών.", "El parlamento discute los derechos de los ciudadanos."],
                    ["Η λίστα των *ονομάτων* είναι στην πόρτα.", "La lista de los nombres está en la puerta."],
                    ["Στο τέλος του *μαθήματος* έχουμε εξέταση.", "Al final de la clase tenemos examen."],
                ],
                "q": [
                    q("«Del problema» es…", "του προβλήματος", ["του προβλήματος", "του πρόβλημα", "των προβλημάτων"],
                      why="Suma *-τος* y el acento baja una sílaba: *προβλήματος*."),
                    q("«De los temas» es…", "των θεμάτων", ["των θεμάτων", "των θέματα", "του θέματος"],
                      why="Genitivo plural: *των* y *-άτων*. *Του θέματος* es de uno solo."),
                ],
            },
            {
                "h": "Η λύση, των λύσεων",
                "r": "Los femeninos como *η πόλη* hacen «de las» con *-εων*: *η λύση*, *οι λύσ**εις***, *των λύσ**εων***, de las soluciones. Son casi todas ideas: *η σχέση*, la relación; *η κυβέρνηση*, el gobierno.",
                "table": {"head": ["Caso", "η λύση", "η κυβέρνηση"], "rows": [
                    ["Nominativo singular", "η λύση", "η κυβέρνηση"],
                    ["Genitivo singular", "της λύσης", "της κυβέρνησης"],
                    ["Nominativo y acusativo plural", "οι λύσεις, τις λύσεις", "οι κυβερνήσεις, τις κυβερνήσεις"],
                    ["Genitivo plural", "των λύσεων", "των κυβερνήσεων"],
                ]},
                "ex": [
                    ["Δεν υπάρχει εύκολη *λύση*.", "No hay una solución fácil."],
                    ["Οι *σχέσεις* των δύο κρατών είναι καλές.", "Las relaciones de los dos Estados son buenas."],
                    ["Η Βουλή συζητάει τις αποφάσεις της *κυβέρνησης*.", "El parlamento discute las decisiones del gobierno."],
                    ["Τα προβλήματα των μεγάλων *πόλεων* είναι ίδια παντού.", "Los problemas de las grandes ciudades son iguales en todos lados."],
                    ["Η *κατάσταση* είναι δύσκολη, αλλά θα βρούμε λύση.", "La situación es difícil, pero vamos a encontrar una solución."],
                ],
                "warn": "La fuerza no va al final: *των **λύ**σεων*, *των κυβερ**νή**σεων*.",
                "more": ["En textos formales vas a leer también *της λύσεως*, *της καταστάσεως*: es el genitivo culto, que se ve en la semana 40. Por ahora alcanza con reconocerlo."],
                "q": [
                    q("«De las soluciones» es…", "των λύσεων", ["των λύσεων", "των λύσεις", "της λύσης"],
                      why="*Λύση* hace *των λύσεων*, con el acento corrido. *Της λύσης* es de una sola."),
                    q("El plural de *η σχέση* es…", "οι σχέσεις", ["οι σχέσεις", "οι σχέση", "τις σχέσεις"],
                      why="Como *η πόλη*, hace el plural en *-εις*: *οι σχέσεις*."),
                ],
            },
            {
                "h": "Ο συγγραφέας, οι συγγραφείς",
                "r": "Muchas profesiones terminan en *-έας* y hacen el plural en *-είς*: *ο συγγραφ**έας***, el escritor, *οι συγγραφ**είς***. Igual *ο γραμματέας*, el secretario, y *ο ιερέας*, el sacerdote.",
                "table": {"head": ["Caso", "Singular", "Plural"], "rows": [
                    ["Nominativo", "ο συγγραφέας", "οι συγγραφείς"],
                    ["Acusativo", "τον συγγραφέα", "τους συγγραφείς"],
                    ["Genitivo", "του συγγραφέα", "των συγγραφέων"],
                ]},
                "ex": [
                    ["Ο Καζαντζάκης είναι διάσημος *συγγραφέας*.", "Kazantzakis es un escritor famoso."],
                    ["Θέλω να μιλήσω με τον *εισαγγελέα*.", "Quiero hablar con el fiscal."],
                    ["Οι *συγγραφείς* της εποχής έγραφαν στα ελληνικά.", "Los escritores de la época escribían en griego."],
                    ["Στο δικαστήριο υπήρχε και ένας *διερμηνέας*.", "En el tribunal había también un intérprete."],
                    ["Η *γραμματέας* του διευθυντή είναι στο γραφείο.", "La secretaria del director está en la oficina."],
                ],
                "warn": "*Οι συγγραφέες* no existe. Y a los que ves, igual: *είδα τους συγγραφ**είς***.",
                "q": [
                    q("«Los escritores» es…", "οι συγγραφείς", ["οι συγγραφείς", "οι συγγραφέας", "των συγγραφέων"],
                      why="Los masculinos en *-έας* hacen el plural en *-είς*: *οι συγγραφείς*."),
                    q("«Vi al fiscal» es *Είδα…*", "τον εισαγγελέα", ["τον εισαγγελέα", "τον εισαγγελέας", "τους εισαγγελέα"],
                      why="Es uno solo y es al que viste: *τον*, y el nombre pierde la *-ς*."),
                ],
            },
            {
                "h": "Ο συγγενής y los femeninos en -ος",
                "r": ("Algunas palabras en *-ος* van con *η*, porque son femeninas. ***Η** είσοδος* es la "
    "entrada y ***η** έξοδος*, la salida. También ***η** μέθοδος*, el método, y ***η** "
    "ψήφος*, el voto, que para nosotros son masculinas."),
  "p": [("El final cambia como el de *ο δρόμος*. Solo el artículo es femenino: *δεν βρίσκω "
     "**την** είσοδ**ο***, no encuentro la entrada."),
    ("*Ο συγγενής*, el pariente, es de otro grupo. En plural termina en *-είς*: *οι "
     "συγγεν**είς***, los parientes.")],
                "table": {"head": ["Caso", "ο συγγενής", "η είσοδος"], "rows": [
                    ["Nominativo singular", "ο συγγενής", "η είσοδος"],
                    ["Acusativo singular", "τον συγγενή", "την είσοδο"],
                    ["Genitivo singular", "του συγγενή", "της εισόδου"],
                    ["Nominativo plural", "οι συγγενείς", "οι είσοδοι"],
                    ["Acusativo plural", "τους συγγενείς", "τις εισόδους"],
                    ["Genitivo plural", "των συγγενών", "των εισόδων"],
                ]},
                "ex": [
                    ["Στη γιορτή μου ήρθαν όλοι οι *συγγενείς*.", "A mi santo vinieron todos los parientes."],
                    ["Δεν έχω *συγγενείς* στην Ελλάδα.", "No tengo parientes en Grecia."],
                    ["Η *είσοδος* του μουσείου είναι από την πλατεία.", "La entrada del museo es por la plaza."],
                    ["Δεν βρίσκω την *έξοδο*.", "No encuentro la salida."],
                    ["Αυτή η *μέθοδος* είναι πολύ καλή για τα ελληνικά.", "Este método es muy bueno para el griego."],
                ],
                "warn": ("El *-ος* te empuja a poner *ο*. Acá el final no sirve para saber el género. Aprendé la "
    "palabra junto con su *η*."),
                "q": [
                    q("«La salida» es…", "η έξοδος", ["η έξοδος", "ο έξοδος", "το έξοδο"],
                      why="*Έξοδος*, como *οδός*, es femenina aunque acabe en *-ος*. Se ve en el artículo."),
                    q("«Los parientes» es…", "οι συγγενείς", ["οι συγγενείς", "οι συγγενής", "τον συγγενή"],
                      why="*συγγενής* hace el plural en *-είς*: *οι συγγενείς*."),
                    q("«No encuentro la entrada» es *Δεν βρίσκω…*", "την είσοδο", ["την είσοδο", "τον είσοδο", "την είσοδος"],
                      why="Es femenina, *την*, y como toda palabra en *-ος* pierde la *-ς* en acusativo."),
                ],
            },
            {
                "h": "Ακριβής, ακριβές: adjetivos en -ής",
                "r": "Algunos adjetivos terminan en *-ής* y son iguales para él y para ella: ***ο** ακριβής*, ***η** ακριβής*, exacto, exacta. Con *το*, *-ές*: *το ακριβ**ές***. En plural, *-είς*.",
                "p": ["Van así *διεθνής*, internacional; *σαφής*, claro; *υγιής*, sano."],
                "table": {"head": ["Caso", "Masculino y femenino", "Neutro"], "rows": [
                    ["Nominativo singular", "ακριβής", "ακριβές"],
                    ["Acusativo singular", "ακριβή", "ακριβές"],
                    ["Genitivo singular", "ακριβούς", "ακριβούς"],
                    ["Nominativo y acusativo plural", "ακριβείς", "ακριβή"],
                    ["Genitivo plural", "ακριβών", "ακριβών"],
                ]},
                "ex": [
                    ["Ποια είναι η *ακριβής* ώρα;", "¿Cuál es la hora exacta?"],
                    ["Θέλω μια *σαφή* απάντηση.", "Quiero una respuesta clara."],
                    ["Η Θεσσαλονίκη έχει *διεθνές* αεροδρόμιο.", "Salónica tiene aeropuerto internacional."],
                    ["Το παιδί είναι *υγιές*.", "El chico está sano."],
                    ["Οι βροχές ήταν *συνεχείς* όλη την εβδομάδα.", "Las lluvias fueron continuas toda la semana."],
                ],
                "warn": "*Ακριβ**ής*** es exacto, y *ακριβ**ός***, caro.",
                "q": [
                    q("«Exacto» (el adjetivo: «la hora exacta») es…", "ακριβής", ["ακριβής", "ακριβός", "ακριβώς"],
                      why="El adjetivo es *ακριβής*; *ακριβός* es «caro» y *ακριβώς*, «exactamente»."),
                    q("«Un aeropuerto internacional» es…", "ένα διεθνές αεροδρόμιο", ["ένα διεθνές αεροδρόμιο", "ένα διεθνής αεροδρόμιο", "ένα διεθνή αεροδρόμιο"],
                      why="*αεροδρόμιο* es neutro, y el neutro de *-ής* es *-ές*: *διεθνές*."),
                    q("«Quiero una respuesta clara» es *Θέλω μια…*", "σαφή απάντηση", ["σαφή απάντηση", "σαφές απάντηση", "σαφείς απάντηση"],
                      why="*απάντηση* es femenina y es lo que querés: acusativo, *σαφή*."),
                ],
            },
            {
                "h": "Βαθύς, βαθιά, βαθύ: adjetivos en -ύς",
                "r": ("Algunos adjetivos muy usados terminan en *-ύς*. *Βαθύς* es profundo y *βαρύς*, pesado. "
    "*Μακρύς* es largo y *ελαφρύς*, liviano. Con una palabra de *η* terminan en *-ιά*: *η "
    "θάλασσα είναι βαθ**ιά***, el mar es profundo."),
  "p": [("La *ύ* está cuando hablás de una sola cosa con *ο*, *τον* o *το*: *ο βαθ**ύς***, *τον "
     "βαθ**ύ***, *το βαθ**ύ***. En lo demás hay una *ι*: *οι βαθ**ιοί***, *οι βαθ**ιές***.")],
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["Nominativo singular", "βαθύς", "βαθιά", "βαθύ"],
                    ["Acusativo singular", "βαθύ", "βαθιά", "βαθύ"],
                    ["Genitivo singular", "βαθιού", "βαθιάς", "βαθιού"],
                    ["Nominativo plural", "βαθιοί", "βαθιές", "βαθιά"],
                    ["Acusativo plural", "βαθιούς", "βαθιές", "βαθιά"],
                    ["Genitivo plural", "βαθιών", "βαθιών", "βαθιών"],
                ]},
                "ex": [
                    ["Η θάλασσα εδώ είναι πολύ *βαθιά*.", "El mar acá es muy profundo."],
                    ["Αυτή η βαλίτσα είναι *βαριά*.", "Esta valija es pesada."],
                    ["Ήταν ένα *μακρύ* ταξίδι.", "Fue un viaje largo."],
                    ["Οι δρόμοι της πόλης είναι *πλατιοί*.", "Las calles de la ciudad son anchas."],
                    ["Το βράδυ τρώω κάτι *ελαφρύ*.", "A la noche como algo liviano."],
                ],
                "warn": ("*Μακριά* es «larga» y también «lejos». Lo aclara la frase. Si describe una cosa, es "
    "«larga». Si dice dónde está algo, es «lejos»."),
                "more": ["*ταχύς* (veloz) es culto y tiene otro femenino: *ο ταχύς, η ταχεία, το ταχύ*. Está adentro de *το ταχυδρομείο* (el correo): *ταχύ* + *δρόμος*, el camino rápido."],
                "q": [
                    q("«El mar profundo» es…", "η βαθιά θάλασσα", ["η βαθιά θάλασσα", "η βαθύ θάλασσα", "η βαθύς θάλασσα"],
                      why="*θάλασσα* es femenina, y el femenino de *-ύς* es *-ιά*: *βαθιά*."),
                    q("«Valijas pesadas» es…", "βαριές βαλίτσες", ["βαριές βαλίτσες", "βαρύς βαλίτσες", "βαρύ βαλίτσες"],
                      why="*βαλίτσες* es femenino plural: *βαριές*."),
                    q("*μακριά* puede ser…", "«larga» o «lejos»", ["«larga» o «lejos»", "solo «lejos»", "solo «largo», masculino"],
                      why="Son dos palabras que se escriben igual: el femenino de *μακρύς* y el adverbio."),
                ],
            },
            {
             "h": "Τεμπέλης, φαγάς, καφετής: cómo es la gente y de qué color",
             "r": "Para decir cómo es alguien: *τεμπέλ**ης***, *τεμπέλ**α***, vago, vaga; *φαγ**άς***, *φαγ**ού***, comilón, comilona. Y los colores que salen de una cosa: *καφετ**ής***, *καφετ**ιά***, *καφετ**ί***, marrón.",
             "table": {
              "head": [
               "Él",
               "Ella",
               "Neutro",
               "Ellos"
              ],
              "rows": [
               [
                "τεμπέλης",
                "τεμπέλα",
                "τεμπέλικο",
                "τεμπέληδες"
               ],
               [
                "ζηλιάρης",
                "ζηλιάρα",
                "ζηλιάρικο",
                "ζηλιάρηδες"
               ],
               [
                "φαγάς",
                "φαγού",
                "φαγάδικο",
                "φαγάδες"
               ],
               [
                "υπναράς",
                "υπναρού",
                "υπναράδικο",
                "υπναράδες"
               ],
               [
                "καφετής",
                "καφετιά",
                "καφετί",
                "καφετιοί"
               ]
              ]
             },
             "ex": [
              [
               "Ο αδελφός μου είναι *υπναράς*.",
               "Mi hermano es un dormilón."
              ],
              [
               "Η γάτα μας είναι μεγάλη *φαγού*.",
               "Nuestra gata es muy comilona."
              ],
              [
               "Δεν είναι *τεμπέληδες*, είναι κουρασμένοι.",
               "No son vagos, están cansados."
              ],
              [
               "Φοράει μια *καφετιά* φούστα.",
               "Lleva una pollera marrón."
              ]
             ],
             "warn": ("En plural, *τεμπέλης* y *φαγάς* suman *-δες*, como los abuelos: *οι τεμπέλη**δες***, "
    "*οι φαγά**δες***. Los colores no: *οι καφετ**ιοί***."),
             "q": [
              {
               "prompt": "«Mi hermana es una dormilona» es…",
               "answer": "Η αδελφή μου είναι υπναρού.",
               "options": [
                "Η αδελφή μου είναι υπναρού.",
                "Η αδελφή μου είναι υπναράς.",
                "Η αδελφή μου είναι υπναράδες."
               ],
               "why": "*-άς* es él, *-ού* es ella."
              },
              {
               "prompt": "El plural de *ο τεμπέλης* es…",
               "answer": "οι τεμπέληδες",
               "options": [
                "οι τεμπέληδες",
                "οι τεμπέλες",
                "τα τεμπέλικα"
               ],
               "why": "Los hombres en *-ης* hacen *-ηδες*. *Οι τεμπέλες* son ellas."
              }
             ]
            },
            {
                "h": "Palabras griegas que ya usás, y allá son otra cosa",
                "r": "Usamos muchas palabras griegas, y casi siempre ayudan: *η δημοκρατία*, *το πρόβλημα*. Las de esta lista cambiaron en el viaje, y allá quieren decir otra cosa.",
                "table": {"head": ["Griego", "Es", "Te hace pensar en", "Eso se dice"], "rows": [
                    ["η εμπάθεια", "el rencor", "empatía", "η ενσυναίσθηση"],
                    ["ο ιδιώτης", "el particular", "idiota", "ο ηλίθιος"],
                    ["η απολογία", "la defensa del acusado", "apology (disculpa)", "η συγγνώμη"],
                    ["το γυμνάσιο", "la secundaria", "gimnasio", "το γυμναστήριο"],
                    ["το περιοδικό", "la revista", "periódico", "η εφημερίδα"],
                    ["η αγωνία", "la angustia, el suspenso", "agonía", "το ψυχορράγημα"],
                ]},
                "ex": [
                    ["Μιλάει γι' αυτόν με *εμπάθεια*.", "Habla de él con rencor."],
                    ["Το σπίτι ανήκει σε *ιδιώτη*.", "La casa es de un particular."],
                    ["Ο γιος μου πάει στο *γυμνάσιο*.", "Mi hijo va a la secundaria."],
                    ["Περιμέναμε τα αποτελέσματα με *αγωνία*.", "Esperábamos los resultados con angustia."],
                ],
                "tip": "*Ιδιώτης* viene de *ίδιος*, «propio»: el que se ocupaba de lo suyo y no de la ciudad. Para los atenienses eso no era un elogio, y de ahí salió nuestro insulto.",
                "q": [
                    q("*Ο γιατρός είναι ιδιώτης* quiere decir que…", "atiende en forma privada", ["atiende en forma privada", "no sabe nada", "es de otro país"],
                      why="*Ιδιώτης* es un particular, alguien que no trabaja para el Estado."),
                    q("«Compré una revista» es…", "Αγόρασα ένα περιοδικό.", ["Αγόρασα ένα περιοδικό.", "Αγόρασα μια εφημερίδα.", "Αγόρασα ένα βιβλίο."],
                      why="*Το περιοδικό* sale cada tanto: es la revista. El diario, de todos los días, es *η εφημερίδα*: ahí está *ημέρα*, «día»."),
                ],
            },
        ],
    },
    "vocab": [
        ["το κράτος", "el Estado", "Το κράτος πληρώνει τους δασκάλους."],
        ["το έθνος", "la nación", "Τα Ηνωμένα Έθνη είναι στη Νέα Υόρκη."],
        ["το μέγεθος", "el tamaño", "Το μέγεθος του δωματίου είναι καλό."],
        ["το πλήθος", "la multitud; la gran cantidad", "Ένα πλήθος ανθρώπων περίμενε στην πλατεία."],
        ["το έδαφος", "el suelo; el territorio", "Το βιβλίο έπεσε στο έδαφος."],
        ["το ύψος", "la altura", "Ποιο είναι το ύψος του Ολύμπου;"],
        ["το βάθος", "la profundidad; el fondo", "Στο βάθος του δρόμου είναι η θάλασσα."],
        ["το τέλος", "el fin, el final", "Στο τέλος της ταινίας έκλαψα."],
        ["το είδος", "el tipo, la especie", "Τι είδους μουσική σου αρέσει;"],
        ["το δάσος", "el bosque", "Πήγαμε βόλτα στο δάσος."],
        ["το πάθος", "la pasión", "Μιλάει για την ιστορία με πάθος."],
        ["ο συγγραφέας", "el escritor, la escritora", "Ο Καζαντζάκης είναι διάσημος συγγραφέας."],
        ["ο γραμματέας", "el secretario, la secretaria", "Η γραμματέας απαντάει στο τηλέφωνο."],
        ["ο ιερέας", "el sacerdote, el cura", "Ο ιερέας του χωριού είναι πολύ καλός άνθρωπος."],
        ["ο διερμηνέας", "el intérprete", "Στο δικαστήριο χρειάστηκα διερμηνέα."],
        ["ο εισαγγελέας", "el fiscal", "Ο εισαγγελέας κατηγόρησε τον υπάλληλο."],
        ["ο συγγενής", "el pariente, la pariente", "Όλοι οι συγγενείς μου μένουν στην Κρήτη."],
        ["ακριβής", "exacto", "Ποια είναι η ακριβής διεύθυνση;"],
        ["διεθνής", "internacional", "Το αεροδρόμιο της Αθήνας είναι διεθνές."],
        ["συνεχής", "continuo", "Η συνεχής βροχή χάλασε τις διακοπές μας."],
        ["σαφής", "claro, preciso", "Η απάντησή του ήταν σαφής."],
        ["υγιής", "sano", "Το παιδί είναι υγιές."],
        ["βαθύς", "profundo", "Η θάλασσα εδώ είναι βαθιά."],
        ["βαρύς", "pesado", "Η βαλίτσα μου είναι πολύ βαριά."],
        ["μακρύς", "largo", "Ήταν ένα μακρύ ταξίδι."],
        ["πλατύς", "ancho", "Ο δρόμος μπροστά στο σπίτι είναι πλατύς."],
        ["ελαφρύς", "liviano", "Το βράδυ τρώω κάτι ελαφρύ."],
        ["ταχύς", "veloz (culto)", "Το ταχύ πλοίο φτάνει στη Νάξο σε τρεις ώρες."],
        ["η κυβέρνηση", "el gobierno", "Η κυβέρνηση έχει πολλά προβλήματα."],
        ["η διοίκηση", "la administración", "Η διοίκηση του νοσοκομείου είναι στον δεύτερο όροφο."],
        ["η κατάσταση", "la situación; el estado", "Η κατάσταση είναι δύσκολη, αλλά θα βρούμε λύση."],
        ["η σχέση", "la relación", "Έχω καλή σχέση με τους γείτονές μου."],
        ["η λύση", "la solución", "Κάθε πρόβλημα έχει μια λύση."],
        ["η παράδοση", "la tradición; la entrega", "Το πανηγύρι του χωριού είναι μια παλιά παράδοση."],
        ["η αυτοκρατορία", "el imperio", "Η αυτοκρατορία του Αλεξάνδρου ήταν πολύ μεγάλη."],
        ["η εκστρατεία", "la campaña militar", "Η εκστρατεία του Αλεξάνδρου ξεκίνησε το 334 π.Χ."],
        ["ο διάδοχος", "el sucesor, el heredero", "Ο βασιλιάς δεν είχε διάδοχο."],
        ["η βιβλιοθήκη", "la biblioteca", "Διαβάζω στη βιβλιοθήκη του πανεπιστημίου."],
        ["ο πολιτισμός", "la civilización; la cultura", "Ο αρχαίος ελληνικός πολιτισμός είναι πολύ σημαντικός."],
        ["απλώνω", "extender; tender (la ropa)", "Άπλωσα τα ρούχα στο μπαλκόνι."],
    ],
    "can": [],
    "items": [
        # parte 0 — neutros en -ος y en -μα, femeninos en -η (1-17)
        ch(0, "Elegí el artículo.", "___ κράτος πληρώνει τους δασκάλους.", "Το", ["Το", "Ο", "Η"], "*κράτος* es uno de los neutros en -ος: *το κράτος*. En castellano «el Estado» es masculino, y la -ος tienta a poner *ο*."),
        ch(0, "Elegí el genitivo.", "Η Βουλή είναι μέρος του ___. (το κράτος)", "κράτους", ["κράτους", "κράτη", "κράτος"], "Los neutros en -ος hacen el genitivo en -ους: *του κράτους*. *κράτου* sería el genitivo de un masculino como *δρόμος*, y *κράτος* es el nominativo."),
        ch(0, "Elegí el plural.", "Στην Ευρώπη υπάρχουν πολλά ___. (το έθνος)", "έθνη", ["έθνη", "έθνος", "εθνών"], "El plural de los neutros en -ος termina en -η: *τα έθνη*. *-οι* es de los masculinos y *-α*, de los neutros en -ο."),
        ch(0, "Elegí el genitivo.", "Η λύση του ___ δεν είναι εύκολη. (το πρόβλημα)", "προβλήματος", ["προβλήματος", "προβλήματα", "προβλημάτων"], "El genitivo de -μα suma una sílaba (-ματος) y el acento no puede quedar cuatro sílabas atrás: *προβλήματος*."),
        ch(0, "Elegí el genitivo plural.", "Τα προβλήματα των μεγάλων ___ είναι ίδια παντού. (η πόλη)", "πόλεων", ["πόλεων", "πόλεις", "πόλης"], "Después de *των* va el genitivo plural: *των πόλεων*. *πόλεις* es nominativo o acusativo plural y *πόλης*, genitivo singular."),
        li(0, "του κράτους", ["του κράτους", "τα κράτη", "το κράτος"], "*του κράτους*: el genitivo, con -ους al final. *τα κράτη* es el plural y *το κράτος*, el nominativo."),
        cz(0, GEN, "Η διοίκηση του ___ είναι στην Αθήνα. (το κράτος)", "κράτους", note="Neutro en -ος: genitivo en -ους, *του κράτους*. No *του κράτου*: esa es la terminación de los masculinos."),
        cz(0, GEN, "Τι ___ βιβλία διαβάζεις; (το είδος)", "είδους", note="*Τι είδους…;* («¿qué tipo de…?») es un genitivo fijo: *το είδος → του είδους*."),
        cz(0, PL, "Μετά τη μεγάλη φωτιά, τα ___ του βουνού είναι μαύρα. (το δάσος)", "δάση", note="*το δάσος → τα δάση*: plural en -η. «Los bosques» es masculino en castellano, pero en griego es neutro."),
        cz(0, GEN, "Ποιο είναι το θέμα του ___; (το μάθημα)", "μαθήματος", note="*το μάθημα → του μαθήματος*: se suma la sílaba -ματ- y el acento baja a la antepenúltima."),
        cz(0, "Completá con el genitivo plural.", "Η λίστα των ___ είναι στην πόρτα. (το όνομα)", "ονομάτων", note="Genitivo plural de -μα: *-μάτων*, con el acento en la penúltima: *των ονομάτων*."),
        cz(0, "Completá con el genitivo plural.", "Το βιβλίο μιλάει για τον ρόλο των ___ στη ζωή του χωριού. (η παράδοση)", "παραδόσεων", note="Femenino en -η: genitivo plural en -εων y el acento en la antepenúltima: *πα-ρα-δό-σε-ων*."),
        tr(0, "El Estado y la nación no son lo mismo.", "Το κράτος και το έθνος δεν είναι το ίδιο.", ["Το κράτος και το έθνος δεν είναι ίδια.", "Το κράτος δεν είναι το ίδιο με το έθνος.", "Το κράτος δεν είναι το ίδιο πράγμα με το έθνος.", "Το κράτος και το έθνος δεν είναι το ίδιο πράγμα."], "Los dos son neutros en -ος: *το κράτος*, *το έθνος*. «Lo mismo» es *το ίδιο*."),
        tr(0, "Los problemas del gobierno son muchos.", "Τα προβλήματα της κυβέρνησης είναι πολλά.", ["Η κυβέρνηση έχει πολλά προβλήματα.", "Είναι πολλά τα προβλήματα της κυβέρνησης."], "«Del gobierno»: genitivo de *η κυβέρνηση*, *της κυβέρνησης*. Y *τα προβλήματα* es neutro: *πολλά*, no *πολλοί*."),
        ty(0, "Pasá todo al plural.", "Η λύση του προβλήματος", "Οι λύσεις των προβλημάτων", ["οι λύσεις των προβλημάτων"], note="*η λύση → οι λύσεις*; *του προβλήματος → των προβλημάτων*, con el acento que baja una sílaba más."),
        fx(0, "Ο κράτος πληρώνει τους δασκάλους.", "Ο", "Το", "genero", "*κράτος* es neutro aunque termine en -ος: *το κράτος*. No te guíes por «el Estado»."),
        di(0, "Οι σχέσεις των δύο κρατών είναι καλές.", note="*σχέσεις* con ει al final; *κρατών* con el acento en la última, como todo genitivo plural de los neutros en -ος."),
        # parte 1 — masculinos en -έας y -ής, femeninos en -ος (18-34)
        ch(1, "Elegí el plural.", "Οι ___ της εποχής έγραφαν στα ελληνικά. (ο συγγραφέας)", "συγγραφείς", ["συγγραφείς", "συγγραφέα", "συγγραφέας"], "El plural de los -έας es culto: *οι συγγραφείς*, con ει. *συγγραφέες* no existe y *συγγραφέας* es el singular."),
        ch(1, "Elegí el acusativo.", "Ο δικαστής κάλεσε τον ___. (ο εισαγγελέας)", "εισαγγελέα", ["εισαγγελέα", "εισαγγελέας", "εισαγγελείς"], "En singular, los -έας van como *ο ταμίας*: acusativo sin -ς, *τον εισαγγελέα*. *εισαγγελείς* es plural."),
        ch(1, "Elegí el artículo.", "___ είσοδος του μουσείου είναι από την πλατεία.", "Η", ["Η", "Ο", "Το"], "*η είσοδος* es femenina aunque termine en -ος, como «la entrada» en castellano."),
        ch(1, "Elegí la forma.", "Δεν έχω ___ στην Ελλάδα. (ο συγγενής, en plural)", "συγγενείς", ["συγγενείς", "συγγενής", "συγγενών"], "*ο συγγενής → οι συγγενείς, τους συγγενείς*: el acusativo plural es igual al nominativo, con ει."),
        ch(1, "¿Qué significa?", "Στο δικαστήριο υπήρχε ένας διερμηνέας.", "En el tribunal había un intérprete.", ["En el tribunal había un intérprete.", "En el tribunal había un fiscal.", "En el tribunal había un secretario."], "*ο διερμηνέας* es el intérprete. El fiscal es *ο εισαγγελέας* y el secretario, *ο γραμματέας*."),
        li(1, "οι συγγραφείς", ["οι συγγραφείς", "ο συγγραφέας", "των συγγραφέων"], "*οι συγγραφείς*: el plural, con el acento en ει. *ο συγγραφέας* es el singular y *των συγγραφέων*, el genitivo plural."),
        cz(1, GEN, "Το βιβλίο του ___ είναι πολύ καλό. (ο συγγραφέας)", "συγγραφέα", note="Genitivo singular de -έας: se cae la -ς, *του συγγραφέα*, como *του ταμία*."),
        cz(1, PL, "Οι ___ της εκκλησίας ήρθαν στη γιορτή. (ο ιερέας)", "ιερείς", note="*ο ιερέας → οι ιερείς*: el plural culto en -είς, no *ιερέες*."),
        cz(1, "Completá con el acusativo.", "Πρέπει να μιλήσω με τον ___ του διευθυντή. (ο γραμματέας)", "γραμματέα", note="Después de *με τον*, acusativo: *τον γραμματέα*, sin -ς."),
        cz(1, "Completá con el genitivo plural.", "Η γνώμη των ___ μου είναι σημαντική για μένα. (ο συγγενής)", "συγγενών", note="*ο συγγενής*: genitivo plural en -ών, *των συγγενών*, con el acento al final."),
        cz(1, "Completá con el acusativo.", "Δεν βρίσκω την ___. (η έξοδος)", "έξοδο", note="Femenino en -ος con las terminaciones de *ο δρόμος*: acusativo sin -ς, *την έξοδο*."),
        cz(1, GEN, "Η πόρτα της ___ είναι κλειστή. (η είσοδος)", "εισόδου", note="*η είσοδος → της εισόδου*: genitivo en -ου, y el acento baja una sílaba, como en *του ανθρώπου*."),
        tr(1, "Mi pariente es intérprete.", "Ο συγγενής μου είναι διερμηνέας.", ["Η συγγενής μου είναι διερμηνέας."], "*ο συγγενής* y *ο διερμηνέας*: para una mujer cambia solo el artículo, *η συγγενής μου*. Y la profesión va sin artículo, como en castellano."),
        tr(1, "Los escritores y los intérpretes trabajan con palabras.", "Οι συγγραφείς και οι διερμηνείς δουλεύουν με λέξεις.", ["Οι συγγραφείς και οι διερμηνείς εργάζονται με λέξεις.", "Οι συγγραφείς και οι διερμηνείς δουλεύουν με τις λέξεις.", "Οι συγγραφείς και οι διερμηνείς εργάζονται με τις λέξεις."], "Los dos son -έας: plural en -είς, *οι συγγραφείς*, *οι διερμηνείς*."),
        ty(1, "Pasá todo al plural.", "Ο ιερέας μιλάει με τον εισαγγελέα.", "Οι ιερείς μιλάνε με τους εισαγγελείς.", ["Οι ιερείς μιλούν με τους εισαγγελείς."], "Nominativo y acusativo plural de -έας son iguales: *οι ιερείς*, *τους εισαγγελείς*. Cambia solo el artículo."),
        fx(1, "Οι συγγραφέες ήρθαν στη βιβλιοθήκη.", "συγγραφέες", "συγγραφείς", "plural", "El plural de *ο συγγραφέας* es *οι συγγραφείς*: no se suma -ες como en *οι καφέδες*."),
        di(1, "Η έξοδος είναι δεξιά, δίπλα στην είσοδο.", note="*έξοδος* y *είσοδο* con ο (no ω); *είσοδο* empieza con ει. Las dos son femeninas: *η*, *την*."),
        # parte 2 — adjetivos en -ής / -ές y en -ύς / -ιά / -ύ (35-50)
        ch(2, "¿Qué significa?", "Ποια είναι η ακριβής ώρα;", "¿Cuál es la hora exacta?", ["¿Cuál es la hora exacta?", "¿Cuál es la hora cara?", "¿Por qué es tan cara la hora?"], "*ακριβής* es «exacto»; «caro» es *ακριβός*. La -ής acentuada te avisa."),
        ch(2, "Elegí el adjetivo.", "Η Θεσσαλονίκη έχει ___ αεροδρόμιο. (διεθνής)", "διεθνές", ["διεθνές", "διεθνής", "διεθνή"], "*το αεροδρόμιο* es neutro: el neutro de los -ής termina en -ές, *διεθνές*."),
        ch(2, "Elegí el adjetivo.", "Η θάλασσα εδώ είναι πολύ ___. (βαθύς)", "βαθιά", ["βαθιά", "βαθύ", "βαθύς"], "Femenino de *βαθύς*: *βαθιά*. La -ύ queda solo en el masculino y el neutro singular."),
        ch(2, "Elegí: ¿«caro» o «exacto»?", "Το ρολόι μου είναι φτηνό, αλλά πολύ ___: δεν χάνει ούτε ένα λεπτό.", "ακριβές", ["ακριβές", "ακριβό", "ακριβής"], "Es barato, así que no puede ser caro (*ακριβό*): es exacto. *το ρολόι* es neutro: *ακριβές*, no *ακριβής*."),
        ch(2, "Elegí el adjetivo.", "Αυτές οι βαλίτσες είναι πολύ ___. (βαρύς)", "βαριές", ["βαριές", "βαρύς", "βαριά"], "Femenino plural: *βαριές*, con -ι-. *βαριά* es femenino singular o neutro plural."),
        li(2, "βαθιά", ["βαθιά", "βαθύ", "βαριά"], "*βαθιά*: profunda. *βαθύ* es el neutro y *βαριά* es «pesada»."),
        cz(2, ADJ, "Θέλω μια ___ απάντηση: ναι ή όχι; (σαφής)", "σαφή", note="Acusativo femenino singular de los -ής: *σαφή*, sin -ς, como *την ακριβή ώρα*."),
        cz(2, ADJ, "Το παιδί είναι ___ και δυνατό. (υγιής)", "υγιές", note="*το παιδί* es neutro: el neutro de *υγιής* es *υγιές*."),
        cz(2, ADJ, "Η βροχή ήταν ___ όλη τη νύχτα. (συνεχής)", "συνεχής", note="Femenino nominativo: igual que el masculino, *συνεχής*. El artículo *η* ya dice el género."),
        cz(2, ADJ, "Ήταν ένα ___ ταξίδι. (μακρύς)", "μακρύ", note="*το ταξίδι* es neutro: *μακρύ*. Es una de las formas que conservan la -ύ."),
        cz(2, ADJ, "Οι δρόμοι της πόλης είναι ___. (πλατύς)", "πλατιοί", note="Masculino plural: aparece la -ι- y la terminación de *καλοί*: *πλατιοί*."),
        tr(2, "La valija es liviana, pero el bolso es pesado.", "Η βαλίτσα είναι ελαφριά, αλλά η τσάντα είναι βαριά.", ["Η βαλίτσα είναι ελαφριά, αλλά η τσάντα βαριά.", "Η βαλίτσα είναι ελαφρά, αλλά η τσάντα είναι βαριά.", "Η βαλίτσα είναι ελαφρά, αλλά η τσάντα βαριά."], "*η βαλίτσα* y *η τσάντα* son femeninas: *ελαφριά*, *βαριά*, con -ιά. «El bolso» es masculino en castellano, pero *τσάντα* no."),
        tr(2, "Es un problema internacional.", "Είναι ένα διεθνές πρόβλημα.", ["Είναι διεθνές πρόβλημα.", "Αυτό είναι ένα διεθνές πρόβλημα.", "Αυτό είναι διεθνές πρόβλημα."], "*το πρόβλημα* es neutro (aunque «el problema» sea masculino): *διεθνές*."),
        ty(2, "Pasá todo al plural.", "Ο συγγενής μου είναι υγιής.", "Οι συγγενείς μου είναι υγιείς.", ["Οι συγγενείς μου είναι υγιείς"], note="Los dos hacen -είς: el sustantivo *συγγενείς* y el adjetivo *υγιείς*. Mismo molde."),
        fx(2, "Η θάλασσα είναι βαθύ εδώ.", "βαθύ", "βαθιά", "concordancia", "*η θάλασσα* es femenina: *βαθιά*. *βαθύ* es neutro."),
        di(2, "Ο δρόμος είναι μακρύς και η βαλίτσα βαριά.", note="*μακρύς* con υ y acento al final; *βαριά* con ι: la -ύ queda solo en el masculino y neutro singular."),
        # lo que piden los programas oficiales y no estaba
        bl(7, ch(2, "Elegí la forma correcta.", "Ο αδελφός μου είναι ___: κοιμάται ως το μεσημέρι!", "υπναράς", ["υπναράς", "υπναρού", "υπναράδες"], "Es él → *-άς*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Η γάτα μας είναι πολύ ___: τρώει όλη μέρα!", "φαγού", ["φαγού", "φαγάς", "φαγάδες"], "Es ella → *-ού*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Η Άννα δεν είναι ___, είναι κουρασμένη.", "τεμπέλα", ["τεμπέλα", "τεμπέλης", "τεμπέλικο"], "Es ella → *τεμπέλ**α***.")),
        bl(7, cz(2, "Completá.", "Οι μαθητές δεν είναι ___, διαβάζουν πολύ. (τεμπέλης)", "τεμπέληδες", note="Ellos → *τεμπέλ**ηδες***.")),
        bl(7, cz(2, "Completá.", "Φοράει μια ___ φούστα. (καφετής)", "καφετιά", note="*Η φούστα* es femenina → *-ιά*.")),
        bl(7, fx(2, "Η Μαρία είναι λίγο τεμπέλης.", "τεμπέλης", "τεμπέλα", "genero", "Es ella: *τεμπέλα*.")),
        # palabras griegas que ya usás (4.8)
        bl(8, ch(3, "¿Qué quiere decir?", "Ο δικαστής άκουσε την απολογία.", "la defensa del acusado", ["la defensa del acusado", "el pedido de disculpas", "el elogio"], "Delante de un juez: lo que dice el acusado para defenderse. La disculpa es *η συγγνώμη*.")),
        bl(8, ch(3, "¿Qué quiere decir?", "Μιλάει για όλους με εμπάθεια.", "con rencor", ["con rencor", "con comprensión", "con indiferencia"], "Al revés que nuestra «empatía»: es mala voluntad.")),
        bl(8, ch(3, "Elegí la palabra que va. (el gimnasio)", "Κάθε πρωί πάω στο ___ και τρέχω.", "γυμναστήριο", ["γυμναστήριο", "γυμνάσιο", "σχολείο"], "Donde se hace ejercicio: *το γυμναστήριο*. *Το γυμνάσιο* es la secundaria.")),
        bl(8, ch(3, "Elegí la palabra que va.", "Διαβάζω την ___ κάθε μέρα. (el diario)", "εφημερίδα", ["εφημερίδα", "ταινία", "ιστορία"], "De todos los días: *η εφημερίδα*, con *ημέρα* adentro. *Το περιοδικό* es la revista.")),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Ο Αλέξανδρος και ο ελληνιστικός κόσμος",
            "tema": "historia",
            "grammar": "Las declinaciones cultas: του κράτους, τα έθνη, του μεγέθους, των εθνών",
            "text": """
Το 336 π.Χ. ο βασιλιάς της Μακεδονίας, ο Φίλιππος, σκοτώθηκε, και τον θρόνο πήρε ο γιος του, ο Αλέξανδρος. Ήταν μόνο είκοσι χρονών. Ο Αριστοτέλης ήταν παλιός δάσκαλός του, αλλά ο νέος βασιλιάς δεν ήθελε να γίνει φιλόσοφος: ήθελε να κατακτήσει την αυτοκρατορία των Περσών, το μεγαλύτερο κράτος της εποχής.

Η εκστρατεία ξεκίνησε το 334 π.Χ. Ο Αλέξανδρος νίκησε τον Πέρση βασιλιά Δαρείο στην Ισσό, πέρασε στην Αίγυπτο, όπου ίδρυσε την Αλεξάνδρεια, νίκησε ξανά τους Πέρσες στα Γαυγάμηλα και έφτασε μέχρι την Ινδία. Εκεί οι στρατιώτες του, κουρασμένοι από τόσα χρόνια μακριά από την πατρίδα, αρνήθηκαν να προχωρήσουν. Ο Αλέξανδρος γύρισε πίσω και πέθανε στη Βαβυλώνα το 323 π.Χ., όταν ήταν τριάντα δύο χρονών. Σε έντεκα χρόνια είχε απλώσει την εξουσία του σε ένα έδαφος τεράστιου μεγέθους, με πολλά έθνη και πολλές γλώσσες.

Δεν όρισε διάδοχο. Λένε ότι, όταν τον ρώτησαν σε ποιον αφήνει το κράτος του, απάντησε «στον πιο δυνατό», αλλά αυτό είναι μάλλον μια ιστορία που διηγούνταν αργότερα. Οι στρατηγοί του πολέμησαν μεταξύ τους, και στο τέλος η αυτοκρατορία χωρίστηκε σε βασίλεια: οι Πτολεμαίοι κράτησαν την Αίγυπτο, οι Σελευκίδες τη Συρία και τη Μεσοποταμία, οι Αντιγονίδες τη Μακεδονία. Αυτή η εποχή, από το 323 μέχρι το 30 π.Χ., λέγεται ελληνιστική.

Το κέντρο του νέου πολιτισμού ήταν η Αλεξάνδρεια. Οι Πτολεμαίοι έχτισαν εκεί μια βιβλιοθήκη με ένα μεγάλο πλήθος βιβλίων: λένε ότι ήθελαν να έχουν κάθε βιβλίο του κόσμου. Ένας διευθυντής της, ο Ερατοσθένης, μέτρησε το μέγεθος της Γης με τη σκιά ενός ραβδιού και βρήκε έναν αριθμό πολύ κοντά στον σωστό.

Από την Αίγυπτο μέχρι το Αφγανιστάν, άνθρωποι πολλών εθνών μιλούσαν τώρα την ίδια γλώσσα, την ελληνική κοινή: μια διεθνής γλώσσα, όπως τα αγγλικά σήμερα. Σε αυτή τη γλώσσα γράφτηκε αργότερα η Καινή Διαθήκη. Και η τελευταία βασίλισσα των Πτολεμαίων, η Κλεοπάτρα, ήταν, όπως γράφει ο Πλούταρχος, η πρώτη της οικογένειάς της που έμαθε αιγυπτιακά.
""",
            "gloss": {
                "εθνών": "de los pueblos",
                "θρόνο": "el trono",
                "βασιλιά": "rey (ο βασιλιάς)",
                "κέντρο": "centro",
                "τελευταία": "última",
                "προχωρήσουν": "avanzar, seguir adelante",
                "τεράστιου": "enorme (de τεράστιος)",
                "όρισε": "designó, nombró (de ορίζω)",
                "διηγούνταν": "contaban (imperfecto de διηγούμαι)",
                "στρατηγοί": "los generales",
                "μεταξύ": "entre (μεταξύ τους: entre ellos)",
                "χωρίστηκε": "se dividió (de χωρίζω)",
                "βασίλεια": "reinos",
                "ελληνιστική": "helenística",
                "μέτρησε": "midió",
                "γης": "de la Tierra (η Γη)",
                "ραβδιού": "de un palo, de una vara (το ραβδί)",
                "κοινή": "la koiné, el griego común",
                "καινή": "nueva (culto)",
                "διαθήκη": "testamento (η Καινή Διαθήκη: el Nuevo Testamento)",
                "βασίλισσα": "reina",
                "αιγυπτιακά": "egipcio (la lengua)",
            },
            "questions": [
                ["Πόσων χρονών ήταν ο Αλέξανδρος όταν έγινε βασιλιάς;", ["είκοσι", "τριάντα δύο", "έντεκα"], "είκοσι"],
                ["Ποιοι κράτησαν την Αίγυπτο μετά τον Αλέξανδρο;", ["οι Πτολεμαίοι", "οι Σελευκίδες", "οι Αντιγονίδες"], "οι Πτολεμαίοι"],
                ["Τι μέτρησε ο Ερατοσθένης;", ["το μέγεθος της Γης", "το μέγεθος της βιβλιοθήκης", "το πλήθος των βιβλίων"], "το μέγεθος της Γης"],
            ],
            "vf": [
                ["Η κοινή ήταν μια γλώσσα που μιλούσαν από την Αίγυπτο μέχρι το Αφγανιστάν.", "σωστό"],
                ["Ο Αλέξανδρος όρισε έναν στρατηγό για διάδοχο.", "λάθος", "Δεν όρισε διάδοχο."],
                ["Ο Ερατοσθένης γεννήθηκε στην Αλεξάνδρεια.", "δεν αναφέρεται"],
                ["Στην Ινδία οι στρατιώτες ήθελαν να προχωρήσουν.", "λάθος", "Εκεί οι στρατιώτες του, κουρασμένοι από τόσα χρόνια μακριά από την πατρίδα, αρνήθηκαν να προχωρήσουν"],
                ["Η Κλεοπάτρα δεν μιλούσε αιγυπτιακά.", "λάθος", "η πρώτη της οικογένειάς της που έμαθε αιγυπτιακά"],
            ],
            "hunt": {"label": "Tocá los neutros en -ος (κράτος, έθνος, μέγεθος…) en cualquier caso",
                     "targets": ["κράτος", "έδαφος", "μεγέθους", "έθνη", "τέλος", "πλήθος", "μέγεθος", "εθνών"]},
        },
        {
            "emoji": "🏛️",
            "title": "Το κράτος και ο πολίτης",
            "tema": "política",
            "grammar": "Los nombres cultos del Estado: η κυβέρνηση, η διοίκηση, ο εισαγγελέας, των ιερέων, οι σχέσεις",
            "text": """
Ο Μαρτίν ήρθε από την Αργεντινή στη Θεσσαλονίκη πριν από δύο μήνες. Η φίλη του η Ελένη δουλεύει γραμματέας σε έναν δήμο. Ένα βράδυ, στο καφενείο, ο Μαρτίν της κάνει πολλές ερωτήσεις για το ελληνικό κράτος.

— Ποιος κυβερνάει εδώ; Ο Πρόεδρος, όπως στην Αργεντινή;

— Όχι. Ο Πρόεδρος της Δημοκρατίας εκλέγεται από τη Βουλή για πέντε χρόνια και δεν κυβερνάει: ο ρόλος του είναι κυρίως συμβολικός. Η κυβέρνηση, με τον πρωθυπουργό και τους υπουργούς, κυβερνάει τη χώρα.

— Και ποιος διαλέγει τον πρωθυπουργό;

— Εμείς, οι πολίτες, με την ψήφο μας. Κάθε τέσσερα χρόνια ψηφίζουμε για τη Βουλή, που έχει τριακόσιους βουλευτές. Συνήθως ο αρχηγός του κόμματος με την πλειοψηφία στη Βουλή γίνεται πρωθυπουργός. Και ψηφίζουμε από τα δεκαεπτά!

— Και οι νόμοι;

— Η Βουλή ψηφίζει τους νόμους. Τα δικαστήρια είναι ανεξάρτητα: ούτε η κυβέρνηση ούτε η Βουλή μπορεί να πει σε έναν δικαστή τι να αποφασίσει. Ο εισαγγελέας κατηγορεί και ο δικαστής αποφασίζει. Και αν κάποιος δεν μιλάει ελληνικά, το κράτος του δίνει διερμηνέα.

— Κι εσύ τι κάνεις στον δήμο;

— Η διοίκηση δεν είναι μόνο στην Αθήνα. Η χώρα έχει δεκατρείς περιφέρειες και πάνω από τριακόσιους δήμους. Ο δήμος φροντίζει τους δρόμους, τις πλατείες και τα σκουπίδια. Εγώ βοηθάω τον κόσμο με τα χαρτιά του.

— Και ο ιερέας της γειτονιάς μου; Είναι δημόσιος υπάλληλος;

— Όχι ακριβώς, αλλά το κράτος πληρώνει τον μισθό των ιερέων. Οι σχέσεις του κράτους με την Εκκλησία είναι ένα παλιό θέμα συζήτησης.

— Ένα τελευταίο: είναι αλήθεια ότι η ψήφος είναι υποχρεωτική;

— Σύμφωνα με το Σύνταγμα, ναι. Στην πράξη, κανείς δεν τιμωρείται αν δεν ψηφίσει.

Ο Μαρτίν γελάει: — Η κατάσταση είναι πιο πολύπλοκη από ό,τι νόμιζα. Αλλά οι απαντήσεις σου ήταν πολύ σαφείς!
""",
            "gloss": {
                "πρόεδρος": "el presidente",
                "ρόλος": "el papel, el rol",
                "κυρίως": "sobre todo",
                "συμβολικός": "simbólico",
                "πρωθυπουργό": "el primer ministro",
                "πρωθυπουργός": "primer ministro",
                "υπουργούς": "los ministros",
                "κόμματος": "del partido (político)",
                "ανεξάρτητα": "independientes",
                "περιφέρειες": "regiones",
                "φροντίζει": "se ocupa de (de φροντίζω)",
                "σκουπίδια": "la basura",
                "χαρτιά": "los papeles, los trámites",
                "συζήτησης": "de discusión (η συζήτηση)",
                "σύνταγμα": "la Constitución",
                "πράξη": "la práctica (στην πράξη: en la práctica)",
                "τιμωρείται": "es castigado",
                "πολύπλοκη": "complicada",
                "τελευταίο": "último (ένα τελευταίο: una última cosa)",
                "ό,τι": "lo que (από ό,τι νόμιζα: de lo que creía)",
            },
            "questions": [
                ["Ποιος εκλέγει τον Πρόεδρο της Δημοκρατίας;", ["η Βουλή", "οι πολίτες", "ο πρωθυπουργός"], "η Βουλή"],
                ["Από ποια ηλικία ψηφίζουν οι πολίτες στην Ελλάδα;", ["από τα δεκαεπτά", "από τα δεκαοκτώ", "από τα είκοσι ένα"], "από τα δεκαεπτά"],
                ["Τι κάνει η Ελένη στον δήμο;", ["βοηθάει τον κόσμο με τα χαρτιά", "βοηθάει όσους δεν μιλάνε ελληνικά", "φροντίζει τους δρόμους της πόλης"], "βοηθάει τον κόσμο με τα χαρτιά"],
            ],
            "vf": [
                ["Η χώρα έχει δεκατρείς περιφέρειες.", "σωστό"],
                ["Η κυβέρνηση μπορεί να πει σε έναν δικαστή τι να αποφασίσει.", "λάθος", "ούτε η κυβέρνηση ούτε η Βουλή μπορεί να πει σε έναν δικαστή τι να αποφασίσει"],
                ["Ο Μαρτίν έχει ψηφίσει στην Αργεντινή.", "δεν αναφέρεται"],
                ["Οι ιερείς παίρνουν μισθό από το κράτος.", "σωστό"],
                ["Ο ιερέας της γειτονιάς είναι φίλος του Μαρτίν.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los nombres cultos de esta semana (-ος neutro, -η / -εις, -έας) en cualquier caso",
                     "targets": ["γραμματέας", "κράτος", "κυβέρνηση", "εισαγγελέας", "διερμηνέα", "διοίκηση", "ιερέων", "σχέσεις", "κατάσταση"]},
        },
    ],
}

WEEK["can"] = [
    ("Declinar los neutros en -ος y en -μα: του κράτους, τα κράτη, των προβλημάτων", [2, 7, 9, 15]),
    ("Usar los masculinos en -έας y -ής y los femeninos en -ος: οι συγγραφείς, οι συγγενείς, την είσοδο", [24, 25, 28, 32]),
    ("Hacer concordar los adjetivos como ακριβής y βαθύς con cualquier sustantivo", [41, 42, 45, 48]),
]
