# -*- coding: utf-8 -*-
"""Semana 15 — Το σπίτι της Μαρίας.  El genitivo (του, της, των), los plurales
en -ματα y -εις, las fechas y dónde está cada cosa."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

GEN = "Completá con el genitivo (con su artículo)."

WEEK = {
    "week": 15,
    "title": "Το σπίτι της Μαρίας",
    "level": "A2",
    "focus": "El genitivo: el caso que hace el trabajo de nuestro «de». *Το σπίτι της Μαρίας* es «la casa de María», sin ninguna preposición: lo dicen el artículo y la terminación.",
    "fare": "Decir de quién es cada cosa, mostrar una casa cuarto por cuarto, decir dónde está cada cosa, hablar del alquiler y de la mudanza, y decir la fecha y tu cumpleaños.",
    "tema": "El genitivo singular y plural (του, της, των) con el acento que baja; los plurales en -ματα y en -εις; τίνος είναι;; las fechas (στις 25 Μαρτίου); πάνω σε, κάτω από, μέσα σε, πίσω από, μπροστά σε, ανάμεσα σε",
    "keys": [
        "«De» se dice con el genitivo, sin preposición: *το σπίτι της Μαρίας*, *το αυτοκίνητο του Νίκου*.",
        "Masculinos: *-ος* → *-ου* y los demás pierden la ς (*του πατέρα, του πολίτη*). Femeninos: suman una ς (*της Μαρίας, της πόλης*).",
        "Neutros: *-ο* → *-ου*, *-ι* → *-ιού* (*του σπιτιού*), *-μα* → *-ματος* (*του μαθήματος*).",
        "En plural, para los tres géneros: *των* y la terminación *-ων*: *των φίλων, των παιδιών, των γυναικών*.",
        "Dos plurales nuevos: *το μάθημα* → *τα μαθήματα* y *η πόλη* → *οι πόλεις*.",
        "*Τίνος είναι;* es «¿de quién es?». La fecha: *στις 25 Μαρτίου*. Y el lugar va sin genitivo: *πάνω στο τραπέζι, κάτω από το κρεβάτι*.",
    ],
    "lesson": {
        "intro": "Ya sabés decir *το σπίτι μου*, «mi casa». Pero ¿y «la casa de María»? En castellano alcanza con «de». El griego no usa una preposición: cambia el artículo y el final de la palabra. Ese es el **genitivo**, el último caso que te faltaba. Y con él vas a poder mostrar una casa entera y decir la fecha.",
        "parts": [
            {"h": "El genitivo en singular", "blocks": [0, 1, 2]},
            {"h": "El genitivo en plural y dos plurales nuevos", "blocks": [3, 4]},
            {"h": "De quién es, qué día es y dónde está", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "«De María»: el genitivo",
                "r": "«La casa de María» es *το σπίτι **της Μαρίας***. No hay ninguna palabra para «de»: cambian el artículo y el final del nombre. Con un varón, *το αυτοκίνητο **του Νίκου***.",
                "p": ["Esa forma se llama genitivo. El orden es el nuestro: primero la cosa y después el dueño."],
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["Nominativo (quién)", "ο", "η", "το"],
                    ["Acusativo (a quién, qué)", "τον", "την", "το"],
                    ["Genitivo (de quién)", "του", "της", "του"],
                    ["«de un, de una»", "ενός", "μιας", "ενός"],
                ]},
                "ex": [
                    ["Το σπίτι *της Μαρίας* είναι μεγάλο.", "La casa de María es grande."],
                    ["Το αυτοκίνητο *του Νίκου* είναι κόκκινο.", "El auto de Nikos es rojo."],
                    ["Η πόρτα *του δωματίου* είναι κλειστή.", "La puerta de la pieza está cerrada."],
                    ["Είναι το κινητό *ενός φίλου*.", "Es el celular de un amigo."],
                ],
                "warn": "*Από* es el «de» de dónde venís: *είμαι **από** την Αργεντινή*. Para el dueño no sirve.",
                "tip": "Ya usabas *το σπίτι **της***, su casa. Ahora le agregás el nombre.",
                "q": [
                    q("¿Cómo se dice «la casa de María»?", "το σπίτι της Μαρίας", ["το σπίτι της Μαρίας", "το σπίτι από τη Μαρία", "το σπίτι η Μαρία"],
                      why="El dueño va atrás y en genitivo, sin ninguna palabra para «de»: *της Μαρίας*."),
                    q("¿Cuál es el artículo de genitivo para un masculino?", "του", ["του", "τον", "της"],
                      why="*του* es «del»; *τον* es el del acusativo y *της*, el femenino."),
                    q("En *το βιβλίο του Νίκου*, ¿de quién es el libro?", "de Nikos", ["de Nikos", "de un chico", "de ella"],
                      why="*του Νίκου* es el genitivo de *ο Νίκος*: el dueño es él."),
                ],
            },
            {
                "h": "Los masculinos: -ου, o sin la ς",
                "r": "Los que terminan en *-ος* pasan a *-ου*: *ο φίλος*, *του φίλ**ου***. Los demás solo pierden la *ς*: *ο πατέρας*, *του πατέρα*; *ο καφές*, *του καφέ*.",
                "p": [("Muchas palabras largas en *-ος* que tienen la fuerza en la tercera sílaba contando "
     "desde el final la corren un lugar: *ο **άν**θρωπος*, *του αν**θρώ**που*."),
    ("Cuando llamás a alguien, el nombre va sin artículo y también pierde la *ς*: *Νίκο!*, "
     "*Κώστα!*, *Γιάννη!* Con «amigo» y «señor» termina en *-ε*: *φίλε*, *κύριε*.")],
                "table": {"head": ["Nominativo", "Genitivo", "Castellano"], "rows": [
                    ["ο φίλος", "του φίλου", "del amigo"],
                    ["ο Νίκος", "του Νίκου", "de Nikos"],
                    ["ο άνθρωπος", "του ανθρώπου", "de la persona"],
                    ["ο όροφος", "του ορόφου", "del piso"],
                    ["ο πατέρας", "του πατέρα", "del padre"],
                    ["ο γείτονας", "του γείτονα", "del vecino"],
                    ["ο Κώστας", "του Κώστα", "de Kostas"],
                    ["ο πολίτης", "του πολίτη", "del ciudadano"],
                    ["ο καναπές", "του καναπέ", "del sofá"],
                    ["ο παππούς", "του παππού", "del abuelo"],
                ]},
                "ex": [
                    ["Η γυναίκα *του αδελφού* μου είναι από την Κρήτη.", "La mujer de mi hermano es de Creta."],
                    ["Το σπίτι *του παππού* είναι στο χωριό.", "La casa del abuelo está en el pueblo."],
                    ["Ο σκύλος *του γείτονα* είναι στον κήπο μας.", "El perro del vecino está en nuestro jardín."],
                    ["Το όνομα *του δρόμου* είναι μεγάλο.", "El nombre de la calle es largo."],
                    ["Η εξουσία *του δήμου*: αυτό είναι η δημοκρατία.", "El poder del *δήμος*, que en griego antiguo era «el pueblo» (hoy es «el municipio»): eso es la democracia."],
                ],
                "warn": "La *ς* no se queda. *Του Νίκος* no existe.",
                "more": [
                    "En los masculinos que no terminan en *-ος* el genitivo es igual al acusativo: *τον πατέρα* / *του πατέρα*. Los distingue el artículo.",
                    "En los nombres de persona y en muchas palabras de todos los días el acento suele quedarse donde estaba: *του Αλέξανδρου*, *του Θόδωρου*.",
                ],
                "q": [
                    q("¿Cuál es el genitivo de *ο φίλος*?", "του φίλου", ["του φίλου", "του φίλος", "του φίλο"],
                      why="La *-ος* pasa a *-ου*, y el artículo, a *του*. *Φίλο* es el acusativo."),
                    q("¿Y el de *ο πατέρας*?", "του πατέρα", ["του πατέρα", "τον πατέρα", "του πατέρας"],
                      why="Los masculinos en *-ας* solo pierden la *-ς*: *του πατέρα*."),
                    q("En la lengua cuidada, ¿dónde va el acento en el genitivo de *ο άνθρωπος*?", "του ανθρώπου", ["του ανθρώπου", "του άνθρωπου", "του ανθρωπού"],
                      why="Con *-ου* el acento baja una sílaba: *ανθρώπου*. *Του άνθρωπου* se oye, pero no en la lengua cuidada."),
                ],
            },
            {
                "h": "Los femeninos suman una ς; los neutros",
                "r": "Los femeninos hacen lo contrario y suman una *ς*: *η Μαρία*, *της Μαρία**ς***; *η πόλη*, *της πόλη**ς***.",
                "p": [("Los de *το* más comunes tienen tres finales. *-ο* pasa a *-ου*: *του βιβλί**ου***. *-ι* "
     "pasa a *-ιού*, con la fuerza al final: *του σπιτ**ιού***. Y *-μα* pasa a *-ματος*: *του "
     "μαθή**ματος***.")],
                "table": {"head": ["Nominativo", "Genitivo", "Castellano"], "rows": [
                    ["η Μαρία", "της Μαρίας", "de María"],
                    ["η μητέρα", "της μητέρας", "de la madre"],
                    ["η αδελφή", "της αδελφής", "de la hermana"],
                    ["η πόλη", "της πόλης", "de la ciudad"],
                    ["το βιβλίο", "του βιβλίου", "del libro"],
                    ["το δωμάτιο", "του δωματίου", "de la pieza"],
                    ["το σπίτι", "του σπιτιού", "de la casa"],
                    ["το παιδί", "του παιδιού", "del chico"],
                    ["το μάθημα", "του μαθήματος", "de la lección"],
                    ["το διαμέρισμα", "του διαμερίσματος", "del departamento"],
                    ["το όνομα", "του ονόματος", "del nombre"],
                ]},
                "ex": [
                    ["Το νοίκι *του διαμερίσματος* είναι ακριβό.", "El alquiler del departamento es caro."],
                    ["Η πόρτα *της κουζίνας* είναι ανοιχτή.", "La puerta de la cocina está abierta."],
                    ["Τα κλειδιά *του σπιτιού* είναι στην τσέπη μου.", "Las llaves de la casa están en mi bolsillo."],
                    ["Οι δρόμοι *της πόλης* είναι μικροί.", "Las calles de la ciudad son chicas."],
                    ["Η μητέρα *του παιδιού* είναι η Άννα.", "La madre del chico es Anna."],
                ],
                "tip": "Esa *τ* la conocés de «problemático»: *το πρόβλημα*, *του προβλήμα**τ**ος*.",
                "more": [
                    "El adjetivo sigue al sustantivo también en genitivo, con las mismas terminaciones: *του μεγάλου σπιτιού*, *της μικρής πόλης*, *του καλού φίλου*.",
                    "En los neutros largos en *-ο* el acento también baja: *το αυτοκίνητο* → *του αυτοκινήτου*, *το δωμάτιο* → *του δωματίου*.",
                    "Las palabras que vienen de otros idiomas no cambian: *του ταξί, του μετρό, του πάρτι*.",
                ],
                "q": [
                    q("¿Cuál es el genitivo de *η Ελένη*?", "της Ελένης", ["της Ελένης", "της Ελένη", "του Ελένης"],
                      why="El femenino suma una *-ς*, y el artículo es *της*: *της Ελένης*."),
                    q("«De la casa» es…", "του σπιτιού", ["του σπιτιού", "του σπίτι", "το σπιτιού"],
                      why="Los neutros en *-ι* suman *-ού* con la fuerza al final: *του σπιτιού*."),
                    q("¿Y «del departamento»?", "του διαμερίσματος", ["του διαμερίσματος", "του διαμέρισμα", "τα διαμερίσματα"],
                      why="Los neutros en *-μα* suman *-τος*: *του διαμερίσματος*."),
                ],
            },
            {
                "h": "El plural: των … -ων",
                "r": "En plural es fácil: siempre *των*, y la palabra termina en *-ων*. *Των φίλ**ων***, *των βιβλί**ων***, *των παιδι**ών***.",
                "p": ["Lo único que hay que mirar es la fuerza, que muchas veces se corre hacia el final: *των γυναικ**ών***, *των ανθρ**ώ**πων*. Aprendelos de oído, con la tabla a mano."],
                "table": {"head": ["Nominativo plural", "Genitivo plural", "Castellano"], "rows": [
                    ["οι φίλοι", "των φίλων", "de los amigos"],
                    ["οι άνθρωποι", "των ανθρώπων", "de las personas"],
                    ["οι πολίτες", "των πολιτών", "de los ciudadanos"],
                    ["οι γείτονες", "των γειτόνων", "de los vecinos"],
                    ["οι γυναίκες", "των γυναικών", "de las mujeres"],
                    ["οι αδελφές", "των αδελφών", "de las hermanas"],
                    ["οι μητέρες", "των μητέρων", "de las madres"],
                    ["τα βιβλία", "των βιβλίων", "de los libros"],
                    ["τα δωμάτια", "των δωματίων", "de las piezas"],
                    ["τα παιδιά", "των παιδιών", "de los chicos"],
                    ["τα σπίτια", "των σπιτιών", "de las casas"],
                ]},
                "ex": [
                    ["Το δωμάτιο *των παιδιών* είναι πάνω.", "La pieza de los chicos está arriba."],
                    ["Τα σπίτια *των γειτόνων* είναι άσπρα.", "Las casas de los vecinos son blancas."],
                    ["Η πολιτική είναι δουλειά *των πολιτών*.", "La política es trabajo de los ciudadanos."],
                    ["Δεν ξέρω τα ονόματα *των δρόμων*.", "No sé los nombres de las calles."],
                ],
                "warn": "*Των* sirve para «de los» y «de las». No hay otra para mujeres.",
                "tip": "Ya sabías uno: *πόσων **χρονών** είσαι;*, ¿de cuántos años sos?",
                "q": [
                    q("¿Cuál es el artículo del genitivo plural femenino?", "των", ["των", "τις", "της"],
                      why="*Των* es uno solo para los tres géneros. *Της* es el femenino singular, y *τις*, «las» de objeto."),
                    q("«De los chicos» es…", "των παιδιών", ["των παιδιών", "των παιδιά", "του παιδιών"],
                      why="En plural los tres géneros llevan *των* y *-ων*: *των παιδιών*; *του* es para uno solo."),
                    q("¿Cuál es el genitivo plural de *ο άνθρωπος*?", "των ανθρώπων", ["των ανθρώπων", "των ανθρώπους", "των άνθρωποι"],
                      why="*-ων* para todos, y el acento baja una sílaba: *των ανθρώπων*."),
                ],
            },
            {
                "h": "Dos plurales que faltaban: -ματα y -εις",
                "r": ("Hay dos grupos que hacen el plural de otra manera. Las palabras en *-μα* suman *-τα*: "
    "*το μάθη**μα***, la clase, da *τα μαθή**ματα***. Y algunas femeninas en *-η* pasan a "
    "*-εις*: *η πόλη*, la ciudad, da *οι πόλ**εις***."),
                "table": {"head": ["", "το μάθημα", "η πόλη", "η λέξη"], "rows": [
                    ["Singular", "το μάθημα", "η πόλη", "η λέξη"],
                    ["Genitivo singular", "του μαθήματος", "της πόλης", "της λέξης"],
                    ["Plural", "τα μαθήματα", "οι πόλεις", "οι λέξεις"],
                    ["Acusativo plural", "τα μαθήματα", "τις πόλεις", "τις λέξεις"],
                    ["Genitivo plural", "των μαθημάτων", "των πόλεων", "των λέξεων"],
                ]},
                "ex": [
                    ["Σήμερα έχω δύο *μαθήματα*.", "Hoy tengo dos clases."],
                    ["Έχω τρία *μηνύματα* από τη Μαρία.", "Tengo tres mensajes de María."],
                    ["Η Αθήνα και η Θεσσαλονίκη είναι μεγάλες *πόλεις*.", "Atenas y Salónica son ciudades grandes."],
                    ["Δεν καταλαβαίνω αυτές τις *λέξεις*.", "No entiendo estas palabras."],
                    ["Τα *ονόματα* των *πόλεων* είναι στον χάρτη.", "Los nombres de las ciudades están en el mapa."],
                ],
                "warn": ("No todas las femeninas en *-η* hacen eso. *Η αδελφή*, la hermana, y *η φίλη*, la amiga, "
    "siguen como las demás: *οι αδελφ**ές***, *οι φίλ**ες***."),
                "tip": ("Hacen *-εις* casi todas las que terminan en *-ση*, *-ξη* y *-ψη*, como *η λέξη*, la "
    "palabra, que da *οι λέξεις*. *Η πόλη* se aprende aparte."),
                "more": ["Como *το μάθημα* van *το όνομα* (*τα ονόματα*), *το διαμέρισμα* (*τα διαμερίσματα*), *το μήνυμα* (*τα μηνύματα*), *το πράγμα* (*τα πράγματα*) y *το πρόβλημα* (*τα προβλήματα*). Como *η πόλη* va *η άνοιξη*."],
                "q": [
                    q("¿Cuál es el plural de *το μήνυμα*?", "τα μηνύματα", ["τα μηνύματα", "τα μήνυμα", "του μηνύματος"],
                      why="Los en *-μα* suman una sílaba: *-ματα*, y el acento se corre. *Μηνύματος* es «del mensaje»."),
                    q("¿Y el de *η πόλη*?", "οι πόλεις", ["οι πόλεις", "της πόλης", "οι πόλη"],
                      why="Los femeninos en *-η* como éste hacen *-εις*: *πόλεις*. *Της πόλης* es «de la ciudad»."),
                    q("¿Cuál hace el plural en *-ες* y no en *-εις*?", "η αδελφή", ["η αδελφή", "η λέξη", "η πόλη"],
                      why="*αδελφή* es de las comunes, *οι αδελφές*; *πόλη* y *λέξη* van con *-εις*."),
                ],
            },
            {
                "h": "Τίνος είναι; ¿De quién es?",
                "r": "«¿De quién es?» es ***Τίνος είναι;*** o, más de la calle, ***Ποιανού είναι;*** Se contesta con el dueño solo: *Του Νίκου*, de Nikos. *Της Μαρίας*.",
                "table": {"head": ["Pregunta", "Respuesta", "Castellano"], "rows": [
                    ["Τίνος είναι το κινητό;", "Του Πέτρου.", "¿De quién es el celular? – De Petros."],
                    ["Τίνος είναι η τσάντα;", "Της Ελένης.", "¿De quién es la cartera? – De Eleni."],
                    ["Ποιανού είναι τα γυαλιά;", "Του παππού.", "¿De quién son los anteojos? – Del abuelo."],
                    ["Τίνος είναι αυτό το δωμάτιο;", "Είναι των παιδιών.", "¿De quién es esta pieza? – Es de los chicos."],
                ]},
                "ex": [
                    ["*Τίνος* είναι αυτό το πορτοφόλι;", "¿De quién es esta billetera?"],
                    ["Είναι *του κυρίου Παπαδόπουλου*.", "Es del señor Papadópulos."],
                    ["*Ποιανού* είναι το αυτοκίνητο μπροστά στην πόρτα;", "¿De quién es el auto que está delante de la puerta?"],
                    ["Δεν είναι *της Άννας*, είναι *της αδελφής* της.", "No es de Anna, es de su hermana."],
                ],
                "warn": "No todo «de» es de dueño. Una botella de agua va sin nada, *ένα μπουκάλι νερό*. Y de dónde sos, con *από*.",
                "q": [
                    q("¿Cómo preguntás «¿de quién es?»?", "Τίνος είναι;", ["Τίνος είναι;", "Ποιος είναι;", "Τι είναι;"],
                      why="*Τίνος* es «de quién»; *Ποιος* es «quién» y *Τι*, «qué»."),
                    q("*Τίνος είναι το βιβλίο;* – Es de Kostas:", "Του Κώστα.", ["Του Κώστα.", "Ο Κώστας.", "Τον Κώστα."],
                      why="La respuesta también va en genitivo, «de Kostas»: *Του Κώστα*, sin la *-ς*."),
                    q("«Una botella de agua» es…", "ένα μπουκάλι νερό", ["ένα μπουκάλι νερό", "ένα μπουκάλι του νερού", "ένα μπουκάλι από νερό"],
                      why="Lo que hay adentro va al lado, sin «de»: *ένα ποτήρι κρασί, ένα κιλό μήλα*."),
                ],
            },
            {
                "h": "La fecha: στις 25 Μαρτίου",
                "r": "«El 25 de marzo» es ***στις** 25 **Μαρτίου***. El número va con *στις*, como las horas, y el mes, con el «de» de esta semana: *ο Μάρτιος*, *Μαρτί**ου***.",
                "p": ["El día 1 es especial, «la primera de»: ***την πρώτη** Μαΐου*."],
                "table": {"head": ["Mes", "En la fecha", "Mes", "En la fecha"], "rows": [
                    ["ο Ιανουάριος", "Ιανουαρίου", "ο Ιούλιος", "Ιουλίου"],
                    ["ο Φεβρουάριος", "Φεβρουαρίου", "ο Αύγουστος", "Αυγούστου"],
                    ["ο Μάρτιος", "Μαρτίου", "ο Σεπτέμβριος", "Σεπτεμβρίου"],
                    ["ο Απρίλιος", "Απριλίου", "ο Οκτώβριος", "Οκτωβρίου"],
                    ["ο Μάιος", "Μαΐου", "ο Νοέμβριος", "Νοεμβρίου"],
                    ["ο Ιούνιος", "Ιουνίου", "ο Δεκέμβριος", "Δεκεμβρίου"],
                ]},
                "ex": [
                    ["Τα γενέθλιά μου είναι *στις 14 Ιουλίου*.", "Mi cumpleaños es el 14 de julio."],
                    ["Τι ημερομηνία έχουμε σήμερα; – Σήμερα έχουμε *4 Δεκεμβρίου*.", "¿Qué fecha es hoy? – Hoy es 4 de diciembre."],
                    ["Θα μετακομίσουμε *την πρώτη Οκτωβρίου*.", "Nos vamos a mudar el primero de octubre."],
                    ["Πότε είναι τα γενέθλιά σου; – *Στις 3 Μαΐου*.", "¿Cuándo es tu cumpleaños? – El 3 de mayo."],
                ],
                "tip": "Tu cumpleaños va en plural: ***τα γενέθλιά** μου είναι στις…*",
                "more": ["Una ocasión también lleva *σε*: *στα γενέθλιά μου* (en mi cumpleaños), *στη γιορτή του*, *στην αρχή του μήνα* (a principios de mes), *στο τέλος*. Los días, los meses y las estaciones van solos: *την Τρίτη, τον Μάιο, το καλοκαίρι*.", "*Μαΐου* lleva dos puntitos y acento sobre la ι (ΐ): indican que se lee «ma-í-u», en tres sílabas, y no «mé-u»."],
                "q": [
                    q("¿Cómo se dice «el 10 de agosto»?", "στις 10 Αυγούστου", ["στις 10 Αυγούστου", "στις 10 Αύγουστος", "το 10 από Αύγουστο"],
                      why="El día va con *στις* y el mes, en genitivo: *Αυγούστου*."),
                    q("¿Cuál es el genitivo de *ο Μάρτιος*?", "Μαρτίου", ["Μαρτίου", "Μάρτιο", "Μάρτιος"],
                      why="El mes va en genitivo, *-ου*, y el acento baja: *Μαρτίου*. *Μάρτιο* es acusativo."),
                    q("«El primero de mayo» es…", "την πρώτη Μαΐου", ["την πρώτη Μαΐου", "στις ένα Μάιος", "το πρώτο Μάιο"],
                      why="El día 1 es «la primera», *την πρώτη*, y el mes va en genitivo."),
                ],
            },
            {
                "h": "Dónde está: πάνω στο, κάτω από το",
                "r": ("Para decir dónde está algo van dos palabras. La segunda es *σε* si la primera es "
    "*πάνω*, encima, *μέσα*, adentro, o *μπροστά*, delante: ***πάνω στο** τραπέζι*. Es *από* "
    "si la primera es *κάτω*, debajo, *πίσω*, detrás, o *έξω*, afuera: ***κάτω από το** "
    "τραπέζι*."),
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["πάνω σε", "encima de, sobre", "πάνω στο τραπέζι"],
                    ["κάτω από", "debajo de", "κάτω από το κρεβάτι"],
                    ["μέσα σε", "adentro de", "μέσα στην ντουλάπα"],
                    ["έξω από", "afuera de", "έξω από το σπίτι"],
                    ["μπροστά σε", "delante de", "μπροστά στην πόρτα"],
                    ["πίσω από", "detrás de", "πίσω από τον καναπέ"],
                    ["ανάμεσα σε … και …", "entre … y …", "ανάμεσα στην κουζίνα και στο σαλόνι"],
                ]},
                "ex": [
                    ["Τα κλειδιά είναι *πάνω στο* τραπέζι.", "Las llaves están encima de la mesa."],
                    ["Η γάτα κοιμάται *κάτω από το* κρεβάτι.", "La gata duerme debajo de la cama."],
                    ["Το γάλα είναι *μέσα στο* ψυγείο.", "La leche está adentro de la heladera."],
                    ["Ο κήπος είναι *πίσω από το* σπίτι.", "El jardín está detrás de la casa."],
                    ["Το μπάνιο είναι *ανάμεσα στο* υπνοδωμάτιο και *στην* κουζίνα.", "El baño está entre el dormitorio y la cocina."],
                ],
                "warn": ("Nosotros decimos «encima **de** la mesa», pero ese «de» no habla de un dueño. Por eso "
    "*πάνω του τραπεζιού* está mal."),
                "tip": "La primera palabra también sirve sola, sin nada detrás: *έξω κάνει κρύο*, afuera hace frío.",
                "more": [
                    "Con una persona se usa el pronombre corto, sin *σε* ni *από*: *δίπλα μου* (al lado mío), *μπροστά σου* (delante tuyo), *πίσω μας* (detrás nuestro). Igual que en el castellano rioplatense.",
                    "*πάνω από* es «por encima de», sin tocar: *πάνω από το τραπέζι υπάρχει ένα παράθυρο*. Y *μπροστά* se oye también con *από*: *μπροστά από το σπίτι*.",
                ],
                "q": [
                    q("¿Cómo se dice «debajo de la mesa»?", "κάτω από το τραπέζι", ["κάτω από το τραπέζι", "κάτω του τραπεζιού", "κάτω στο τραπέζι"],
                      why="«Debajo de» es *κάτω από* más acusativo."),
                    q("«Adentro de la heladera» es…", "μέσα στο ψυγείο", ["μέσα στο ψυγείο", "μέσα από ψυγείο", "μέσα του ψυγείου"],
                      why="«Adentro de» es *μέσα σε*: con *το ψυγείο*, *μέσα στο*."),
                    q("¿Qué va después de *πίσω*?", "από", ["από", "σε", "με"],
                      why="*πίσω από*, como *κάτω από*; *πάνω* y *μέσα* van con *σε*."),
                ],
            },
        ],
    },
    "vocab": [
        ["το διαμέρισμα", "el departamento", "Το διαμέρισμά μου είναι μικρό."],
        ["το νοίκι", "el alquiler", "Πόσο είναι το νοίκι;"],
        ["ο όροφος", "el piso (de un edificio)", "Το γραφείο είναι στον πρώτο όροφο."],
        ["η κουζίνα", "la cocina", "Η κουζίνα είναι δίπλα στο σαλόνι."],
        ["το σαλόνι", "el living", "Το σαλόνι έχει δύο παράθυρα."],
        ["το υπνοδωμάτιο", "el dormitorio", "Το υπνοδωμάτιο των παιδιών είναι μικρό."],
        ["το μπαλκόνι", "el balcón", "Πίνω τον καφέ μου στο μπαλκόνι."],
        ["ο τοίχος", "la pared", "Οι τοίχοι του δωματίου είναι άσπροι."],
        ["ο κήπος", "el jardín", "Το σπίτι έχει έναν μικρό κήπο."],
        ["ο γείτονας", "el vecino", "Ο γείτονάς μου είναι από την Κρήτη."],
        ["η γειτονιά", "el barrio", "Η γειτονιά μας είναι ωραία."],
        ["ο καναπές", "el sofá", "Η γάτα κοιμάται στον καναπέ."],
        ["η ντουλάπα", "el placard", "Η βαλίτσα είναι μέσα στην ντουλάπα."],
        ["το ψυγείο", "la heladera", "Το γάλα είναι στο ψυγείο."],
        ["νοικιάζω", "alquilar", "Νοικιάζουμε ένα διαμέρισμα στην Αθήνα."],
        ["μετακομίζω", "mudarse", "Τον Σεπτέμβριο θα μετακομίσω."],
        ["πάνω", "arriba; encima", "Το βιβλίο είναι πάνω στο τραπέζι."],
        ["κάτω", "abajo; debajo", "Ο σκύλος είναι κάτω από το κρεβάτι."],
        ["μέσα", "adentro", "Τα παιδιά είναι μέσα στο σπίτι."],
        ["έξω", "afuera", "Έξω κάνει κρύο."],
        ["πίσω", "atrás; detrás", "Ο κήπος είναι πίσω από το σπίτι."],
        ["μπροστά", "adelante; delante", "Το αυτοκίνητο είναι μπροστά στο σπίτι."],
        ["ανάμεσα", "entre, en el medio", "Το φαρμακείο είναι ανάμεσα στην τράπεζα και στο ξενοδοχείο."],
        ["τα γενέθλια", "el cumpleaños", "Σήμερα έχω γενέθλια."],
        ["η ημερομηνία", "la fecha", "Τι ημερομηνία έχουμε σήμερα;"],
        ["η δημοκρατία", "la democracia; la república", "Η δημοκρατία άρχισε στην Αθήνα."],
        ["ο δήμος", "el pueblo de una ciudad; el municipio", "Ο δήμος της Αθήνας είναι μεγάλος."],
        ["ο πολίτης", "el ciudadano", "Είμαι πολίτης της Αργεντινής."],
        ["η εξουσία", "el poder", "Η εξουσία είναι του δήμου."],
        ["η λέξη", "la palabra", "Δεν ξέρω αυτή τη λέξη."],
    ],
    "can": [
        ("Decir de quién es algo con el genitivo: το σπίτι της Μαρίας", [8, 11, 13]),
        ("Usar el genitivo plural y los plurales en -ματα y en -εις", [25, 27, 29]),
        ("Preguntar de quién es algo y decir una fecha", [44, 45, 48]),
        ("Decir dónde está cada cosa de la casa", [42, 46, 47]),
    ],
    "items": [
        # parte 0 — el genitivo en singular (1-17)
        ch(0, "¿Qué significa?", "Το σπίτι της Μαρίας είναι μεγάλο.", "La casa de María es grande.", ["La casa de María es grande.", "María va a la casa grande.", "La casa y María son grandes."], "*της Μαρίας* es genitivo: «de María». No hay ninguna palabra para «de»: lo dicen el artículo *της* y la ς del final."),
        ch(0, "Elegí el artículo.", "Το αυτοκίνητο ___ Νίκου είναι κόκκινο.", "του", ["του", "τον", "ο"], "El dueño va en genitivo: masculino, *του Νίκου*. *τον* es acusativo (a quién ves) y *ο*, nominativo (quién hace)."),
        ch(0, "Elegí.", "Η τσάντα ___ είναι στο σαλόνι.", "της Ελένης", ["της Ελένης", "την Ελένη", "η Ελένη"], "«De Eleni»: los femeninos suman una ς y el artículo es *της*. En castellano lo hace «de»; acá, la terminación."),
        ch(0, "¿Cuál es el genitivo?", "ο άνθρωπος", "του ανθρώπου", ["του ανθρώπου", "τον άνθρωπο", "του άνθρωπος"], "*-ος* → *-ου*, y el acento baja de la antepenúltima a la penúltima: *του ανθρώπου*."),
        ch(0, "Elegí.", "Το όνομα ___ είναι Κώστας.", "του γείτονα", ["του γείτονα", "του γείτονας", "τον γείτονα"], "Los masculinos que no terminan en *-ος* solo pierden la ς: *ο γείτονας* → *του γείτονα*. El *-ου* es de los en *-ος*."),
        li(0, "του παιδιού", ["του παιδιού", "το παιδί", "τα παιδιά"], "*του παιδιού*: «del chico». Los neutros en *-ι* hacen *-ιού*, con el acento al final."),
        cz(0, GEN, "Η πόρτα ___ είναι πράσινη. (το σπίτι)", "του σπιτιού", note="Neutro en *-ι*: *το σπίτι* → *του σπιτιού*, con el acento al final. El artículo es *του*, como en masculino."),
        cz(0, GEN, "Το κινητό ___ είναι στο τραπέζι. (η Άννα)", "της Άννας", note="Femenino: suma una ς. *η Άννα* → *της Άννας*. El nombre lleva su artículo, como siempre."),
        cz(0, GEN, "Η γάτα ___ κοιμάται στον κήπο μας. (ο γείτονας)", "του γείτονα", note="*ο γείτονας* pierde la ς: *του γείτονα*. Es igual al acusativo; cambia el artículo."),
        cz(0, GEN, "Τα παράθυρα ___ είναι μεγάλα. (το διαμέρισμα)", "του διαμερίσματος", note="Neutro en *-μα*: *-ματος*. *το διαμέρισμα* → *του διαμερίσματος*, con la τ de «problemático»."),
        tr(0, "El auto de Kostas es negro.", "Το αυτοκίνητο του Κώστα είναι μαύρο.", ["Το αμάξι του Κώστα είναι μαύρο.", "Του Κώστα το αυτοκίνητο είναι μαύρο.", "Είναι μαύρο το αυτοκίνητο του Κώστα."], "*ο Κώστας* pierde la ς: *του Κώστα*. Y no hay *από*: el «de» del dueño es el genitivo."),
        tr(0, "¿Dónde están las llaves del departamento?", "Πού είναι τα κλειδιά του διαμερίσματος;", ["Τα κλειδιά του διαμερίσματος πού είναι;"], "*το διαμέρισμα* → *του διαμερίσματος*. «Del» es *του* también para los neutros."),
        tr(0, "El hermano de Eleni vive en Atenas.", "Ο αδελφός της Ελένης μένει στην Αθήνα.", ["Ο αδελφός της Ελένης μένει στην Αθήνα.", "Στην Αθήνα μένει ο αδελφός της Ελένης."], "*η Ελένη* → *της Ελένης*: una ς más. El orden es el del castellano: primero el hermano, después de quién."),
        ty(0, "Armá «el … de …» con el genitivo.", "το νοίκι + το διαμέρισμα", "το νοίκι του διαμερίσματος", ["Το νοίκι του διαμερίσματος"], "La segunda palabra pasa al genitivo: *του διαμερίσματος*. La primera no cambia."),
        fx(0, "Η κουζίνα του σπίτι είναι μικρή.", "σπίτι", "σπιτιού", "caso", "Después de *του* la palabra también cambia: *το σπίτι* → *του σπιτιού*. El artículo solo no alcanza."),
        fx(0, "Αυτό είναι το βιβλίο της Μαρία.", "Μαρία", "Μαρίας", "caso", "Los femeninos suman una ς en el genitivo: *της Μαρίας*."),
        di(0, "Το σπίτι του παππού είναι στο χωριό.", note="*του παππού*: *ο παππούς* pierde la ς. Se escribe con ου, que suena «u», y con dos π."),
        # parte 1 — el genitivo en plural y los plurales nuevos (18-33)
        ch(1, "Elegí el artículo.", "Τα ονόματα ___ παιδιών είναι Νίκος και Άννα.", "των", ["των", "τους", "τα"], "En genitivo plural hay un solo artículo para los tres géneros: *των*. *των παιδιών*, «de los chicos»."),
        ch(1, "¿Cuál es el plural?", "το μάθημα", "τα μαθήματα", ["τα μαθήματα", "οι μαθήματα", "τα μάθημα"], "Los neutros en *-μα* hacen *-ματα*. El acento baja: no puede quedar más atrás que la antepenúltima."),
        ch(1, "¿Cuál es el plural?", "η πόλη", "οι πόλεις", ["οι πόλεις", "της πόλης", "οι πόλη"], "*η πόλη* es de los femeninos que hacen el plural en *-εις*: *οι πόλεις*."),
        ch(1, "Elegí.", "Τα μπαλκόνια ___ είναι μικρά.", "των σπιτιών", ["των σπιτιών", "των σπίτια", "του σπιτιών"], "«De las casas»: *των* y *-ιών*, con el acento al final, como en el singular *του σπιτιού*."),
        ch(1, "Elegí el plural.", "η τσέπη → οι ___", "τσέπες", ["τσέπες", "τσεπών", "τσέπη"], "*η τσέπη* va con los femeninos de siempre: *οι τσέπες*. En *-εις* van *η πόλη, η λέξη* y los en *-ση, -ξη, -ψη*."),
        li(1, "των πόλεων", ["των πόλεων", "της πόλης", "οι πόλεις"], "*των πόλεων*: «de las ciudades». El genitivo plural de *η πόλη* termina en *-εων*."),
        cz(1, "Completá con el genitivo plural (con su artículo).", "Τα σπίτια ___ είναι κοντά. (οι γείτονες)", "των γειτόνων", note="*των* + *-ων*: *οι γείτονες* → *των γειτόνων*. El acento baja a la penúltima."),
        cz(1, "Completá con el plural.", "Η Αθήνα και η Θεσσαλονίκη είναι μεγάλες ___. (η πόλη)", "πόλεις", note="*η πόλη* → *οι πόλεις*, con ει. No *πόλες*."),
        cz(1, "Completá con el plural.", "Σήμερα έχω δύο ___ ελληνικών. (το μάθημα)", "μαθήματα", note="*το μάθημα* → *τα μαθήματα*: sale la τ y el acento baja una sílaba."),
        cz(1, "Completá con el genitivo plural (con su artículo).", "Η μητέρα ___ δουλεύει σε μια τράπεζα. (τα παιδιά)", "των παιδιών", note="Los neutros en *-ι* hacen *-ιών*: *των παιδιών*. Es la terminación que ya tenías en *χρονών*."),
        tr(1, "No entiendo las palabras del mensaje.", "Δεν καταλαβαίνω τις λέξεις του μηνύματος.", ["Εγώ δεν καταλαβαίνω τις λέξεις του μηνύματος.", "Τις λέξεις του μηνύματος δεν τις καταλαβαίνω."], "Dos cosas nuevas: el plural *τις λέξεις* (de *η λέξη*) y el genitivo *του μηνύματος* (de *το μήνυμα*)."),
        tr(1, "Las casas de los vecinos son grandes.", "Τα σπίτια των γειτόνων είναι μεγάλα.", ["Είναι μεγάλα τα σπίτια των γειτόνων.", "Των γειτόνων τα σπίτια είναι μεγάλα."], "«De los» es *των*: *των γειτόνων*. El adjetivo concuerda con *τα σπίτια*: *μεγάλα*."),
        ty(1, "Pasá toda la oración al plural.", "Το μάθημα αρχίζει στις εννέα.", "Τα μαθήματα αρχίζουν στις εννέα.", ["Τα μαθήματα αρχίζουνε στις εννέα."], "*το μάθημα* → *τα μαθήματα*, y el verbo va a «ellos»: *αρχίζουν*."),
        ty(1, "Pasá toda la oración al plural.", "Η λέξη είναι μικρή.", "Οι λέξεις είναι μικρές.", ["Είναι μικρές οι λέξεις."], "*η λέξη* → *οι λέξεις*, pero el adjetivo hace su plural de siempre: *μικρές*."),
        fx(1, "Οι πόλες της Ελλάδας είναι ωραίες.", "πόλες", "πόλεις", "plural", "*η πόλη* hace el plural en *-εις*: *οι πόλεις*. El adjetivo sí va en *-ες*: *ωραίες*."),
        di(1, "Τα δωμάτια των παιδιών είναι πάνω.", note="*των* con ω, y *παιδιών* con αι y con el acento al final."),
        # parte 2 — de quién es, la fecha y dónde está (34-50)
        ch(2, "¿Cómo preguntás «¿de quién es?»?", "___ είναι αυτό το πορτοφόλι;", "Τίνος", ["Τίνος", "Ποιος", "Τι"], "*Τίνος είναι;* pregunta por el dueño. *Ποιος* es «quién» y *Τι*, «qué»."),
        ch(2, "Elegí la respuesta.", "Τίνος είναι τα γυαλιά; – ___", "Του πατέρα μου.", ["Του πατέρα μου.", "Ο πατέρας μου.", "Τον πατέρα μου."], "A *Τίνος;* se contesta en genitivo: *Του πατέρα μου*, «de mi papá»."),
        ch(2, "¿Cómo se dice la fecha?", "Τα γενέθλιά μου είναι ___.", "στις 25 Μαρτίου", ["στις 25 Μαρτίου", "στις 25 Μάρτιος", "στο 25 Μάρτιο"], "*στις* + el número + el mes en genitivo: *Μαρτίου*, «de marzo»."),
        ch(2, "Elegí.", "Η γάτα είναι κάτω ___ τραπέζι.", "από το", ["από το", "στο", "του"], "*κάτω* va con *από* y el acusativo: *κάτω από το τραπέζι*. El «de» de «debajo de» no es genitivo."),
        ch(2, "Elegí.", "Τα κλειδιά είναι πάνω ___ τραπέζι.", "στο", ["στο", "του", "το"], "*πάνω* va con *σε*, pegado al artículo: *πάνω στο τραπέζι*."),
        li(2, "Οκτωβρίου", ["Οκτωβρίου", "Οκτώβριος", "Οκτώβριο"], "*Οκτωβρίου*: «de octubre», la forma de la fecha. El acento bajó a la ι."),
        cz(2, "Completá con el mes como va en la fecha.", "Τα γενέθλια της Άννας είναι στις 3 ___. (ο Μάιος)", "Μαΐου", note="*ο Μάιος* → *Μαΐου*: genitivo, con los dos puntitos y el acento sobre la ι."),
        cz(2, "Completá con el mes como va en la fecha.", "Το πάρτι είναι στις 14 ___. (ο Ιούλιος)", "Ιουλίου", note="*ο Ιούλιος* → *Ιουλίου*: *-ος* → *-ου* y el acento baja."),
        cz(2, "Completá con *σε* o *από* y el artículo.", "Ο σκύλος κοιμάται πίσω ___ καναπέ.", "από τον", note="*πίσω* va con *από*, y después el acusativo: *από τον καναπέ*."),
        cz(2, "Completá con *σε* o *από* y el artículo (en una palabra si se pegan).", "Το γάλα είναι μέσα ___ ψυγείο.", "στο", note="*μέσα* va con *σε*, que se pega al artículo: *μέσα στο ψυγείο*."),
        tr(2, "¿De quién es esta cartera?", "Τίνος είναι αυτή η τσάντα;", ["Ποιανού είναι η τσάντα αυτή;", "Ποιανού είναι αυτή η τσάντα;", "Ποιανής είναι αυτή η τσάντα;", "Αυτή η τσάντα τίνος είναι;", "Αυτή η τσάντα ποιανού είναι;", "Τίνος είναι η τσάντα αυτή;"], "*Τίνος είναι;* (o *Ποιανού είναι;*). Y *αυτή* lleva detrás el artículo: *αυτή η τσάντα*."),
        tr(2, "Mi cumpleaños es el 20 de agosto. (el número, en cifras)", "Τα γενέθλιά μου είναι στις 20 Αυγούστου.", ["Στις 20 Αυγούστου είναι τα γενέθλιά μου.", "Τα γενέθλιά μου είναι στις είκοσι Αυγούστου.", "Έχω γενέθλια στις 20 Αυγούστου."], "*στις 20 Αυγούστου*: el mes en genitivo. Y *τα γενέθλιά μου* es plural, con sus dos acentos."),
        tr(2, "El placard está entre la puerta y la ventana.", "Η ντουλάπα είναι ανάμεσα στην πόρτα και στο παράθυρο.", ["Η ντουλάπα είναι ανάμεσα στην πόρτα και το παράθυρο.", "Ανάμεσα στην πόρτα και στο παράθυρο είναι η ντουλάπα."], "*ανάμεσα* va con *σε*: *στην πόρτα και στο παράθυρο*. Acusativo, no genitivo."),
        tr(2, "El jardín está detrás de la casa.", "Ο κήπος είναι πίσω από το σπίτι.", ["Ο κήπος βρίσκεται πίσω από το σπίτι.", "Πίσω από το σπίτι είναι ο κήπος.", "Ο κήπος είναι πίσω απ' το σπίτι."], "*πίσω από* + acusativo. «Detrás de la casa» no es *πίσω του σπιτιού*."),
        ty(2, "Contestá con una oración entera: es de Petros.", "Τίνος είναι το κινητό;", "Είναι του Πέτρου.", ["Το κινητό είναι του Πέτρου.", "Του Πέτρου είναι.", "Του Πέτρου.", "Είναι του Πέτρου το κινητό."], "*ο Πέτρος* → *του Πέτρου*: *-ος* → *-ου*."),
        fx(2, "Τα γυαλιά σου είναι πάνω του τραπεζιού.", "του τραπεζιού", "στο τραπέζι", "preposicion", "«Encima de» no lleva genitivo: *πάνω* va con *σε* y el acusativo, *πάνω στο τραπέζι*."),
        di(2, "Τα κλειδιά είναι μέσα στην τσάντα της Μαρίας.", note="*στην τσάντα* conserva la ν delante de τσ; *της Μαρίας* termina en ς, la marca del genitivo femenino."),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Η δημοκρατία: η εξουσία του δήμου",
            "tema": "política",
            "grammar": "El genitivo singular y plural",
            "text": (
                "Η λέξη «δημοκρατία» έχει δύο κομμάτια: «δήμος» και «κράτος». Ο δήμος είναι ο λαός μιας πόλης. "
                "Το κράτος, στα αρχαία ελληνικά, είναι η δύναμη, η εξουσία. Δημοκρατία είναι η εξουσία του δήμου."
                "\n\n"
                "Το 508 π.Χ. ο Κλεισθένης άλλαξε την πολιτική ζωή της Αθήνας. Πριν από εκείνον, λίγες μεγάλες οικογένειες "
                "είχαν μεγάλη δύναμη. Ο Κλεισθένης χώρισε την Αττική σε πολλούς μικρούς δήμους: χωριά και γειτονιές. "
                "Κάθε πολίτης πήρε το όνομα του δήμου του. Δεν ήταν μόνο «ο Νίκος, ο γιος του Πέτρου»: ήταν «ο Νίκος από "
                "τον δήμο των Αχαρνών». Πρώτα ο τόπος, μετά η οικογένεια."
                "\n\n"
                "Η λέξη «δημοκρατία» ίσως ήρθε αργότερα: τη βρίσκουμε στα βιβλία του Ηροδότου, πολλά χρόνια μετά τον "
                "Κλεισθένη. Αλλά ο δήμος της αρχαίας Αθήνας δεν ήταν όλοι οι άνθρωποι της πόλης. Οι γυναίκες, "
                "οι δούλοι και οι ξένοι δεν ήταν πολίτες."
                "\n\n"
                "Από τη λέξη «πόλη» βγαίνει ο «πολίτης», ο άνθρωπος της πόλης, και η «πολιτική»: τα κοινά πράγματα των "
                "πολιτών. Και σήμερα κάθε πόλη της Ελλάδας έχει τον δήμο της και τον δήμαρχό της."
            ),
            "gloss": {
                "κομμάτια": "partes, pedazos",
                "κράτος": "en griego antiguo, fuerza, poder; hoy, el Estado",
                "λαός": "el pueblo, la gente",
                "αρχαία": "antiguo (αρχαίας: de la antigua)",
                "αρχαίας": "de la antigua (genitivo de αρχαία)",
                "χωριά": "pueblos (plural de το χωριό)",
                "πολλά": "muchos",
                "δύναμη": "la fuerza, el poder",
                "κλεισθένης": "Clístenes, político ateniense",
                "άλλαξε": "cambió",
                "ζωή": "la vida",
                "χώρισε": "dividió",
                "αττική": "el Ática, la región de Atenas",
                "πολλούς": "muchos (πολλά χρόνια: muchos años)",
                "αχαρνών": "de Acarnas, un demo del Ática",
                "τόπος": "el lugar",
                "αργότερα": "más tarde",
                "ηροδότου": "de Heródoto, historiador del siglo V a. C.",
                "όλοι": "todos",
                "δούλοι": "los esclavos",
                "ξένοι": "los extranjeros",
                "κοινά": "comunes, de todos",
                "δήμαρχό": "el intendente, el alcalde",
            },
            "questions": [
                ["¿Qué quiere decir «δήμος» dentro de la palabra «δημοκρατία»?", ["el pueblo de una ciudad", "la fuerza, el poder", "las grandes familias"], "el pueblo de una ciudad"],
                ["¿Qué tiene hoy cada ciudad griega que viene de aquella época?", ["su «demo», con un intendente", "una familia con mucho poder", "su asamblea, con todos los vecinos"], "su «demo», con un intendente"],
                ["Según el texto, ¿dónde encontramos la palabra «δημοκρατία»?", ["en los libros de Heródoto", "en las leyes de Clístenes", "en los nombres de los demos"], "en los libros de Heródoto"],
            ],
            "vf": [
                ["Ο Κλεισθένης χώρισε την Αττική σε δήμους.", "σωστό"],
                ["Οι γυναίκες ήταν πολίτες στην αρχαία Αθήνα.", "λάθος", "Οι γυναίκες, οι δούλοι και οι ξένοι δεν ήταν πολίτες."],
                ["Ο Κλεισθένης έγραψε ένα βιβλίο για τους δήμους.", "δεν αναφέρεται"],
                ["Ο Ηρόδοτος έγραψε τα βιβλία του πριν από τον Κλεισθένη.", "λάθος", "στα βιβλία του Ηροδότου, πολλά χρόνια μετά τον Κλεισθένη"],
                ["Πριν από τον Κλεισθένη, ο λαός είχε μεγάλη δύναμη.", "λάθος", "λίγες μεγάλες οικογένειες είχαν μεγάλη δύναμη"],
            ],
            "hunt": {"label": "Tocá los genitivos (sin el artículo)", "targets": ["πόλης", "αρχαίας", "δήμου", "αθήνας", "πέτρου", "αχαρνών", "ηροδότου", "πολιτών", "ελλάδας"]},
        },
        {
            "emoji": "🏠",
            "title": "Το καινούριο διαμέρισμα",
            "tema": "vida",
            "grammar": "El genitivo y dónde está cada cosa",
            "text": (
                "Η φίλη μου η Κατερίνα μετακόμισε την περασμένη εβδομάδα. Το καινούριο διαμέρισμά της είναι στον τρίτο "
                "όροφο μιας παλιάς πολυκατοικίας στο Παγκράτι, μια γειτονιά της Αθήνας. Χθες πήγα να το δω."
                "\n\n"
                "Η πόρτα του διαμερίσματος είναι πράσινη: «το χρώμα της ελπίδας», λέει η Κατερίνα. Μπαίνεις και βλέπεις "
                "το σαλόνι: έναν καναπέ, ένα τραπέζι και, πάνω στο τραπέζι, τα κλειδιά του σπιτιού και τον λογαριασμό "
                "του ρεύματος. Δίπλα είναι η κουζίνα. Το ψυγείο είναι άδειο: μέσα υπάρχει μόνο ένα μπουκάλι νερό. "
                "Το υπνοδωμάτιο είναι μικρό. Η ντουλάπα είναι ανάμεσα στο κρεβάτι και στο παράθυρο, και οι βαλίτσες "
                "είναι ακόμα κάτω από το κρεβάτι."
                "\n\n"
                "Από το μπαλκόνι βλέπεις τον κήπο του γείτονα και τα μπαλκόνια των άλλων σπιτιών."
                "\n\n"
                "— Το νοίκι είναι ακριβό, λέει η Κατερίνα, αλλά αγαπάω αυτό το μπαλκόνι."
                "\n\n"
                "— Πότε θα κάνεις πάρτι; τη ρωτάω."
                "\n\n"
                "— Στις 12 Οκτωβρίου, στα γενέθλιά μου. Αλλά πρώτα πρέπει να αγοράσω καρέκλες!"
            ),
            "gloss": {
                "καινούριο": "nuevo",
                "τρίτο": "tercero",
                "παλιάς": "vieja, antigua",
                "πολυκατοικίας": "de un edificio de departamentos",
                "χρώμα": "el color",
                "ελπίδας": "de la esperanza",
                "ρεύματος": "de la luz, de la electricidad",
                "άδειο": "vacío",
                "μπουκάλι": "botella",
                "άλλων": "de las otras",
                "περασμένη": "pasada",
                "δίπλα": "al lado",
            },
            "questions": [
                ["¿En qué piso está el departamento de Katerina?", ["en el tercero", "en el segundo", "en el cuarto"], "en el tercero"],
                ["¿Qué hay adentro de la heladera?", ["una botella de agua", "una botella de leche", "nada, ni siquiera agua"], "una botella de agua"],
                ["¿Qué tiene que comprar Katerina antes de la fiesta?", ["sillas", "un sofá", "una mesa"], "sillas"],
            ],
            "vf": [
                ["Από το μπαλκόνι βλέπεις τον κήπο του γείτονα.", "σωστό"],
                ["Οι βαλίτσες είναι μέσα στην ντουλάπα.", "λάθος", "οι βαλίτσες είναι ακόμα κάτω από το κρεβάτι"],
                ["Η Κατερίνα πληρώνει 500 ευρώ νοίκι.", "δεν αναφέρεται"],
                ["Το διαμέρισμα της Κατερίνας έχει μπαλκόνι.", "σωστό"],
                ["Τα γενέθλια της Κατερίνας είναι τον Οκτώβριο.", "σωστό"],
            ],
            "hunt": {"label": "Tocá los genitivos (sin el artículo)", "targets": ["παλιάς", "πολυκατοικίας", "αθήνας", "διαμερίσματος", "ελπίδας", "σπιτιού", "ρεύματος", "γείτονα", "άλλων", "σπιτιών", "οκτωβρίου"]},
        },
    ],
}
