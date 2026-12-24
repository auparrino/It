# -*- coding: utf-8 -*-
"""Semana 23 — Πιο μεγάλο, το καλύτερο.  Comparativo y superlativo; adverbios en -α; πολύς; σαν, όπως, τόσος… όσος, τέτοιος."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

POLYS = "Completá con la forma de πολύς."

WEEK = {
    "week": 23,
    "title": "Πιο μεγάλο, το καλύτερο",
    "level": "B1",
    "focus": "Comparar: «más… que» con πιο y από, las formas en una palabra (-τερος), los irregulares (καλύτερος, χειρότερος) y «el más» con el artículo adelante.",
    "fare": "Comparar ciudades, departamentos, ropa y precios; decir cuál es el mejor y cuál el peor; decir que algo es «como» otra cosa o «tan… como» otra.",
    "tema": "Comparativo (πιο, -τερος, από + acusativo) y superlativo (ο πιο, ο -τερος); irregulares; adverbios en -α; πολύς, πολλή, πολύ; σαν y όπως; τόσος… όσος; τέτοιος",
    "keys": [
        "«Más… que» es **πιο** + adjetivo + **από** + acusativo: *πιο ψηλός από τον Νίκο*.",
        "Muchos adjetivos tienen también una forma en una palabra, en *-ότερος*: *φτηνός* → *φτηνότερος*. Vale lo mismo que *πιο φτηνός*; las dos cosas juntas, no.",
        "De memoria: *καλύτερος* (mejor), *χειρότερος* (peor), *μεγαλύτερος* (más grande, mayor), *περισσότερος* (más cantidad), *λιγότερος* (menos).",
        "El superlativo es el comparativo con el artículo: *ο πιο ψηλός*, *η καλύτερη*, *το μεγαλύτερο νησί της Ελλάδας*.",
        "El adverbio sale del adjetivo con *-α*: *γρήγορος* → *γρήγορα*. Y *πολύς, πολλή, πολύ* concuerda; *πολύ* adverbio no cambia.",
        "«Como»: *σαν* + sustantivo (*σαν παιδί*), *όπως* + verbo (*όπως είπες*). «Tan… como»: *τόσο… όσο*. «Tal, así»: *τέτοιος*.",
    ],
    "lesson": {
        "intro": "Buenos Aires es más grande que Atenas, el colectivo es más barato que el taxi y tu abuela cocina mejor que nadie. Comparar es cosa de todos los días, y acá el castellano ayuda mucho: el griego también dice «más» + adjetivo. Cambian dos detalles: cómo se dice el «que» y unas formas en una sola palabra, como nuestros «mejor» y «peor».",
        "parts": [
            {"h": "Más que: el comparativo", "blocks": [0, 1, 2]},
            {"h": "El más, los adverbios y πολύς", "blocks": [3, 4, 5]},
            {"h": "Como, tan… como, tal", "blocks": [6, 7]},
        ],
        "blocks": [
            {
                "h": "Πιο… από: más… que",
                "r": "Para comparar, el griego pone **πιο** delante del adjetivo, igual que nuestro «más»: *πιο μεγάλος*, más grande. *πιο* no cambia; el adjetivo concuerda como de costumbre (*πιο μεγάλος, πιο μεγάλη, πιο μεγάλο*). El «que» de la comparación es **από**, y lo que sigue va en **acusativo**: *πιο ψηλός από τον Νίκο*.",
                "table": {"head": ["", "Griego", "Castellano"], "rows": [
                    ["masculino", "Ο Κώστας είναι πιο ψηλός από τον Νίκο.", "Kostas es más alto que Nikos."],
                    ["femenino", "Η Αθήνα είναι πιο μεγάλη από τη Θεσσαλονίκη.", "Atenas es más grande que Salónica."],
                    ["neutro", "Το κρασί είναι πιο ακριβό από το νερό.", "El vino es más caro que el agua."],
                    ["con pronombre", "Είναι πιο νέος από μένα.", "Es más joven que yo."],
                ]},
                "ex": [
                    ["Το ταξί είναι *πιο ακριβό από* το λεωφορείο.", "El taxi es más caro que el colectivo."],
                    ["Η Ελένη είναι *πιο ψηλή από* τον αδελφό της.", "Eleni es más alta que su hermano."],
                    ["Αυτό το διαμέρισμα είναι *πιο μικρό από* εκείνο.", "Este departamento es más chico que aquel."],
                    ["Σήμερα είμαι *πιο κουρασμένος από* χθες.", "Hoy estoy más cansado que ayer."],
                ],
                "warn": "El «que» de «más… que» no es *τι* ni *και*: es *από*. Y después de *από* va el acusativo, no el nominativo: *από τον Νίκο*, no *από ο Νίκος*. En castellano decimos «que yo»; en griego, *από μένα*.",
                "tip": "*από* es el «de, desde» que ya conocés (*από πού είσαι;*). Pensalo así: «más alto a partir de Nikos». Y «menos caro» se arma igual, con *λιγότερο*: *λιγότερο ακριβό από…*",
                "more": [
                    "Después de *από* los pronombres van en su forma fuerte: *από μένα, από σένα, από αυτόν, από αυτήν, από μας, από σας, από αυτούς*.",
                    "Para decir cuánto más, la cantidad va adelante: *πολύ πιο μεγάλος* (mucho más grande), *λίγο πιο ακριβό* (un poco más caro), *δύο χρόνια πιο νέος* (dos años más joven).",
                    "Después de *καλύτερα*, el «antes que» es *παρά*, y no cambia nada de lo que sigue: *Καλύτερα αργά παρά ποτέ*, más vale tarde que nunca. No es nuestro «para», que es *για*.",
                ],
                "q": [
                    q("¿Cómo se dice el «que» de «más alto que Nikos»?", "από", ["από", "τι", "και"],
                      why="En la comparación el «que» es *από*, el mismo «de» de «más de diez»."),
                    q("Elegí.", "τον Νίκο", ["τον Νίκο", "ο Νίκος", "του Νίκου"], stem="Η Μαρία είναι πιο ψηλή από ___.",
                      why="Después de *από* va acusativo: *τον Νίκο*. En castellano decimos «que Nikos», y no se nota."),
                    q("«Más chica» (una cocina, *η κουζίνα*) es…", "πιο μικρή", ["πιο μικρή", "πιο μικρός", "πια μικρή"],
                      why="*κουζίνα* es femenina: *μικρή*; y *πιο* es «más», *πια* es «ya»."),
                ],
            },
            {
                "h": "En una palabra: -τερος",
                "r": "Muchos adjetivos de todos los días tienen además un comparativo en **una sola palabra**: la *-ος* del final se cambia por **-ότερος** (*-ότερη, -ότερο*). *φτηνός* → *φτηνότερος*. Quiere decir exactamente lo mismo que *πιο φτηνός*, y se declina como cualquier adjetivo. El acento va en esa *ό*.",
                "table": {"head": ["Adjetivo", "Con πιο", "En una palabra", "Castellano"], "rows": [
                    ["φτηνός", "πιο φτηνός", "φτηνότερος", "más barato"],
                    ["ακριβός", "πιο ακριβός", "ακριβότερος", "más caro"],
                    ["μικρός", "πιο μικρός", "μικρότερος", "más chico; menor"],
                    ["ψηλός", "πιο ψηλός", "ψηλότερος", "más alto"],
                    ["νέος", "πιο νέος", "νεότερος", "más joven; más nuevo"],
                    ["ωραίος", "πιο ωραίος", "ωραιότερος", "más lindo"],
                    ["εύκολος", "πιο εύκολος", "ευκολότερος", "más fácil"],
                    ["δύσκολος", "πιο δύσκολος", "δυσκολότερος", "más difícil"],
                    ["γρήγορος", "πιο γρήγορος", "γρηγορότερος", "más rápido"],
                    ["παλιός", "πιο παλιός", "παλιότερος", "más viejo"],
                ]},
                "ex": [
                    ["Το λεωφορείο είναι *φτηνότερο* από το ταξί.", "El colectivo es más barato que el taxi."],
                    ["Η αδελφή μου είναι *μικρότερη* από μένα.", "Mi hermana es menor que yo."],
                    ["Τα ελληνικά είναι *δυσκολότερα* από τα ισπανικά;", "¿El griego es más difícil que el castellano?"],
                    ["Θέλω ένα *φτηνότερο* δωμάτιο.", "Quiero una habitación más barata."],
                ],
                "warn": "O *πιο* o *-τερος*: las dos cosas juntas, no. *πιο φτηνότερος* es como decir «más mejor». Y no todos los adjetivos tienen la forma corta: con los que terminan en *-μένος* (*κουρασμένος, παντρεμένος*) y con los que no se declinan (*μπλε*) va solo *πιο*.",
                "tip": "Ante la duda, usá *πιο*: sirve con todos. La forma en *-τερος* tenés que reconocerla, porque aparece mucho en lo que se lee. Y tres raíces que ya tenés en castellano: *νέος* (neo-: neolítico), *παλιός* (paleo-: paleolítico), *μικρός* (micro-: microscopio).",
                "more": [
                    "*γρήγορος* (rápido) es el adjetivo de *γρήγορα*, que ya conocés.",
                    "Fijate en la letra: es *-ότερος*, con ο. Las formas con υ (*καλύτερος, μεγαλύτερος*) son irregulares y vienen ahora.",
                ],
                "q": [
                    q("¿Cuál es el comparativo en una palabra de *ακριβός*?", "ακριβότερος", ["ακριβότερος", "πιο ακριβός", "ακριβά"],
                      why="*-ότερος* ya dice «más»; *πιο ακριβός* son dos palabras y *ακριβά* es un adverbio."),
                    q("*φτηνότερος* quiere decir lo mismo que…", "πιο φτηνός", ["πιο φτηνός", "ο πιο φτηνός", "πολύ φτηνός"],
                      why="*-τερος* es *πιο* en una palabra; con *ο* adelante sería «el más barato»."),
                    q("¿Cuál está mal?", "πιο μικρότερο", ["πιο μικρότερο", "πιο μικρό", "μικρότερο"],
                      why="*-τερο* ya dice «más»: con *πιο* lo dirías dos veces."),
                ],
            },
            {
                "h": "Los irregulares: καλύτερος, χειρότερος…",
                "r": "El castellano tiene «mejor», «peor», «mayor» y «menor». El griego tiene los suyos, y son los más usados. *μεγαλύτερος* y *μικρότερος* sirven también para la edad: *είναι μεγαλύτερος από μένα*, «es mayor que yo». Para lo malo, el adjetivo es *κακός* (malo), y para la cantidad, *πολύς* (mucho) y *λίγος* (poco).",
                "table": {"head": ["Adjetivo", "Comparativo", "Castellano"], "rows": [
                    ["καλός", "καλύτερος, καλύτερη, καλύτερο", "mejor"],
                    ["κακός", "χειρότερος, χειρότερη, χειρότερο", "peor"],
                    ["μεγάλος", "μεγαλύτερος, μεγαλύτερη, μεγαλύτερο", "más grande; mayor"],
                    ["πολύς", "περισσότερος, περισσότερη, περισσότερο", "más (cantidad)"],
                    ["λίγος", "λιγότερος, λιγότερη, λιγότερο", "menos"],
                ]},
                "ex": [
                    ["Αυτό το κρασί είναι *καλύτερο* από εκείνο.", "Este vino es mejor que aquel."],
                    ["Ο καιρός σήμερα είναι *χειρότερος* από χθες.", "El tiempo hoy está peor que ayer."],
                    ["Ο Πέτρος είναι τρία χρόνια *μεγαλύτερος* από την Άννα.", "Petros es tres años mayor que Anna."],
                    ["Θέλω *περισσότερο* χρόνο και *λιγότερη* δουλειά.", "Quiero más tiempo y menos trabajo."],
                    ["Η Αθήνα έχει *περισσότερους* κατοίκους από τη Θεσσαλονίκη.", "Atenas tiene más habitantes que Salónica."],
                ],
                "warn": "Nuestro «más» y «menos» no cambian («más tiempo, más plata»). *περισσότερος* y *λιγότερος* sí: concuerdan con el sustantivo. *περισσότερο χρόνο* (masculino), *περισσότερη δουλειά* (femenino), *περισσότερα λεφτά* (neutro plural). Y no existe *καλότερος*: es *καλύτερος*, con υ.",
                "tip": "*κακός* está en «cacofonía» (lo que suena mal) y *καλός* en «caligrafía» (la letra linda). *λίγος* viene de *ολίγος*: una oligarquía es el gobierno de pocos. Y *μεγάλος* está en «megáfono».",
                "more": [
                    "También vas a oír *πιο καλός*, *πιο μεγάλος*, *πιο πολύς* y *πιο λίγος*: valen lo mismo.",
                    "*ο κάτοικος* corre el acento en el acusativo plural, como *ο άνθρωπος*: *τους κατοίκους, τους ανθρώπους*.",
                ],
                "q": [
                    q("¿Cómo se dice «peor»?", "χειρότερος", ["χειρότερος", "κακός", "λιγότερος"],
                      why="*κακός* cambia entero: *χειρότερος*; *λιγότερος* es «menos»."),
                    q("Elegí.", "περισσότερη", ["περισσότερη", "περισσότερο", "περισσότερος"], stem="Σήμερα έχω ___ δουλειά από χθες.",
                      why="*δουλειά* es femenina, así que «más» concuerda: *περισσότερη*."),
                    q("*Είναι μεγαλύτερος από μένα* puede querer decir…", "Es mayor que yo.", ["Es mayor que yo.", "Es el más grande.", "Es tan grande como yo."],
                      why="*-τερος* con *από* compara a dos; «el más grande» llevaría *ο*."),
                ],
            },
            {
                "h": "El superlativo: ο πιο, ο καλύτερος",
                "r": "«El más alto», «la mejor»: como en castellano, el superlativo es el comparativo **con el artículo adelante**. *πιο ψηλός* (más alto) → *ο πιο ψηλός* (el más alto); *καλύτερη* (mejor) → *η καλύτερη* (la mejor). El grupo va en genitivo (*της τάξης*, del grado), con *σε* (*στον κόσμο*) o con *από* (*από όλους*).",
                "table": {"head": ["Comparativo", "Superlativo", "Castellano"], "rows": [
                    ["πιο ψηλός", "ο πιο ψηλός", "el más alto"],
                    ["πιο όμορφη", "η πιο όμορφη", "la más linda"],
                    ["φτηνότερο", "το φτηνότερο", "el más barato"],
                    ["καλύτερος", "ο καλύτερος", "el mejor"],
                    ["χειρότερη", "η χειρότερη", "la peor"],
                    ["μεγαλύτερο", "το μεγαλύτερο", "el más grande"],
                ]},
                "ex": [
                    ["Η Κρήτη είναι *το μεγαλύτερο* νησί της Ελλάδας.", "Creta es la isla más grande de Grecia."],
                    ["Ο Πέτρος είναι *ο καλύτερος* μαθητής της τάξης.", "Petros es el mejor alumno del grado."],
                    ["Ποια είναι *η πιο όμορφη* πόλη στον κόσμο;", "¿Cuál es la ciudad más linda del mundo?"],
                    ["Αυτό είναι *το πιο φτηνό* ξενοδοχείο του νησιού.", "Este es el hotel más barato de la isla."],
                    ["Ο Γιώργος είναι *ο πιο ψηλός* από όλους.", "Yorgos es el más alto de todos."],
                ],
                "warn": "Cuidado con el orden. En castellano decimos «la ciudad más linda», con el sustantivo en el medio. En griego todo va delante del sustantivo: artículo + *πιο* + adjetivo + sustantivo, *η πιο όμορφη πόλη*. No *η πόλη πιο όμορφη*.",
                "tip": "La diferencia entre «mejor» y «el mejor» es el artículo, nada más: *είναι καλύτερος* (es mejor) y *είναι ο καλύτερος* (es el mejor).",
                "more": [
                    "Leyendo vas a encontrar también formas en *-ότατος*: *ωραιότατος*, «lindísimo». Es nuestro «-ísimo»: no compara, dice «muy». Por ahora alcanza con reconocerlo.",
                ],
                "q": [
                    q("«El mejor» es…", "ο καλύτερος", ["ο καλύτερος", "καλύτερος", "ο πιο καλύτερος"],
                      why="Lo hace superlativo el artículo: *ο καλύτερος*. Sin él es «mejor», y con *πιο* sobra: ya es «más bueno»."),
                    q("¿Cómo se dice «la ciudad más grande»?", "η πιο μεγάλη πόλη", ["η πιο μεγάλη πόλη", "η πόλη πιο μεγάλη", "πιο η μεγάλη πόλη"],
                      why="El artículo va primero, y *πιο μεγάλη* queda entre él y *πόλη*."),
                    q("Elegí.", "της Ελλάδας", ["της Ελλάδας", "η Ελλάδα", "την Ελλάδα"], stem="Η Κρήτη είναι το μεγαλύτερο νησί ___.",
                      why="«De Grecia» es genitivo: *της Ελλάδας*."),
                ],
            },
            {
                "h": "Los adverbios en -α: γρήγορα, καλύτερα",
                "r": "Nuestro «-mente» es en griego una **-α**: el adjetivo cambia la *-ος* por *-α* y ya es adverbio. *γρήγορος* → *γρήγορα* (rápido, rápidamente), *ήσυχος* → *ήσυχα* (tranquilamente), *εύκολος* → *εύκολα* (fácilmente). Varios ya los conocías: *καλά, ωραία, τέλεια, αργά, σπάνια*. Se comparan igual: *πιο γρήγορα*; y los irregulares, *καλύτερα* (mejor) y *χειρότερα* (peor).",
                "table": {"head": ["Adjetivo", "Adverbio", "Comparativo", "Castellano"], "rows": [
                    ["καλός", "καλά", "καλύτερα", "bien → mejor"],
                    ["κακός", "άσχημα", "χειρότερα", "mal → peor"],
                    ["γρήγορος", "γρήγορα", "πιο γρήγορα", "rápido → más rápido"],
                    ["ήσυχος", "ήσυχα", "πιο ήσυχα", "tranquilo → más tranquilo"],
                    ["εύκολος", "εύκολα", "πιο εύκολα", "fácilmente → más fácilmente"],
                    ["πολύς", "πολύ", "περισσότερο", "mucho → más"],
                    ["λίγος", "λίγο", "λιγότερο", "poco → menos"],
                ]},
                "ex": [
                    ["Ο Γιάννης οδηγεί πολύ *γρήγορα*.", "Yanis maneja muy rápido."],
                    ["Σήμερα αισθάνομαι *καλύτερα*.", "Hoy me siento mejor."],
                    ["Μίλα *πιο ήσυχα*, παρακαλώ.", "Hablá más bajo, por favor."],
                    ["Στο χωριό ζούμε *πιο άνετα*.", "En el pueblo vivimos más cómodos."],
                    ["Πρέπει να κοιμάσαι *περισσότερο*.", "Tenés que dormir más."],
                ],
                "warn": "El adverbio no concuerda con nadie: *Η Μαρία οδηγεί γρήγορα*, no *γρήγορη*. Y ojo con «mejor»: si es adjetivo, concuerda (*ο καλύτερος γιατρός*); si dice cómo se hace algo, es *καλύτερα* y no cambia (*μιλάει καλύτερα*).",
                "tip": "En los adjetivos en *-ος*, el adverbio es igual al neutro plural (*γρήγορα αυτοκίνητα*, autos rápidos), y guarda el acento del adjetivo: *ήσυχος* → *ήσυχα*, *εύκολος* → *εύκολα*. Para «mal» se usa sobre todo *άσχημα*, de *άσχημος*: *αισθάνομαι άσχημα*.",
                "more": [
                    "Con *εύκολος* y *δύσκολος* tenés dos prefijos que el castellano heredó: *ευ-* (bien: eufonía, euforia) y *δυσ-* (mal: dislexia, disfunción).",
                    "También vas a oír *πιο πολύ* y *πιο λίγο*, que valen lo mismo que *περισσότερο* y *λιγότερο*.",
                ],
                "q": [
                    q("¿Cuál es el adverbio de *ήσυχος*?", "ήσυχα", ["ήσυχα", "ήσυχο", "ήσυχη"],
                      why="El adverbio termina en *-α*: *μιλάει ήσυχα*. *Ήσυχο* y *ήσυχη* son adjetivos."),
                    q("Elegí.", "καλύτερα", ["καλύτερα", "καλύτερη", "καλύτερος"], stem="Η Ελένη μιλάει ελληνικά ___ από μένα.",
                      why="Dice cómo habla, no cómo es ella: adverbio, *καλύτερα*, que no cambia."),
                    q("«Maneja rápido» (ella) es…", "Οδηγεί γρήγορα.", ["Οδηγεί γρήγορα.", "Οδηγεί γρήγορη.", "Οδηγεί γρήγορος."],
                      why="Dice cómo maneja: adverbio en *-α*, *γρήγορα*, sea varón o mujer."),
                ],
            },
            {
                "h": "Πολύς, πολλή, πολύ",
                "r": "*πολύ* ya lo usás desde la primera semana (*ευχαριστώ πολύ*). Pero «mucho» también es adjetivo y concuerda: «mucha gente», «muchos amigos». Tiene dos raíces: con **una λ y υ** en el nominativo y el acusativo singular del masculino y el neutro (*πολύς, πολύ*), y con **dos λ** en todo lo demás (*πολλή, πολλοί, πολλές, πολλά*).",
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["nominativo singular", "πολύς", "πολλή", "πολύ"],
                    ["acusativo singular", "πολύ", "πολλή", "πολύ"],
                    ["nominativo plural", "πολλοί", "πολλές", "πολλά"],
                    ["acusativo plural", "πολλούς", "πολλές", "πολλά"],
                ]},
                "ex": [
                    ["Έχει *πολύ* κόσμο στην αγορά.", "Hay mucha gente en el mercado."],
                    ["Σήμερα έχω *πολλή* δουλειά.", "Hoy tengo mucho trabajo."],
                    ["*Πολλοί* άνθρωποι μαθαίνουν ελληνικά.", "Muchas personas aprenden griego."],
                    ["Ήπια *πολλούς* καφέδες σήμερα.", "Tomé muchos cafés hoy."],
                    ["Το σπίτι είναι *πολύ* ωραίο.", "La casa es muy linda."],
                ],
                "warn": "*πολύ*, *πολλή* y *πολλοί* suenan exactamente igual, «polí»: la diferencia solo se escribe. Mirá el sustantivo: *πολύ κρασί* (neutro), *πολλή ζάχαρη* (femenino), *πολλοί φίλοι* (masculino plural). Y cuando es «muy» o «mucho» con un verbo, es adverbio y no cambia: *πολύ ωραία*, *δουλεύω πολύ*.",
                "tip": "Es el «poli-» del castellano: un polígono tiene muchos ángulos, un políglota habla muchas lenguas y el politeísmo tiene muchos dioses (*πολλοί θεοί*).",
                "more": [
                    "*λίγος* (poco) es regular, como *καλός*: *λίγος, λίγη, λίγο*; *λίγοι, λίγες, λίγα*. *Έχω λίγο χρόνο και λίγα λεφτά.*",
                ],
                "q": [
                    q("Elegí.", "πολλή", ["πολλή", "πολύ", "πολλά"], stem="Έχω ___ δουλειά.",
                      why="*δουλειά* es femenina: *πολλή*; *πολύ* es del neutro o es «muy»."),
                    q("Elegí.", "πολλούς", ["πολλούς", "πολλοί", "πολύς"], stem="Η Άννα έχει ___ φίλους.",
                      why="Los amigos son lo que tiene: acusativo plural, *πολλούς*."),
                    q("En *Είναι πολύ ακριβό*, la palabra *πολύ* es…", "un adverbio («muy»): no cambia", ["un adverbio («muy»): no cambia", "un adjetivo femenino", "un plural"],
                      why="Delante de un adjetivo es «muy» y queda fijo. Con un sustantivo es «mucho» y cambia: *πολλή ζέστη*."),
                ],
            },
            {
                "h": "Σαν y όπως: como",
                "r": "Nuestro «como» se reparte en dos. **σαν** va delante de un sustantivo o un pronombre: *σαν παιδί* (como un chico), *σαν τον πατέρα του* (como su padre). **όπως** va delante de un verbo o de una frase: *όπως είπες* (como dijiste), *όπως πάντα* (como siempre). Y «parecerse a» es *μοιάζω με* + acusativo.",
                "table": {"head": ["", "Griego", "Castellano"], "rows": [
                    ["σαν + sustantivo sin artículo", "Κολυμπάει σαν ψάρι.", "Nada como un pez."],
                    ["σαν + artículo o pronombre (acusativo)", "Είναι σαν τον πατέρα του. Είναι σαν εμένα.", "Es como su padre. Es como yo."],
                    ["όπως + verbo", "Κάνε όπως θέλεις.", "Hacé como quieras."],
                    ["όπως + adverbio", "Θα πάμε με το πλοίο, όπως πάντα.", "Vamos a ir en barco, como siempre."],
                ]},
                "ex": [
                    ["Ο παππούς μου τρώει *σαν* παιδί.", "Mi abuelo come como un chico."],
                    ["*Όπως* ξέρεις, αύριο δεν δουλεύω.", "Como sabés, mañana no trabajo."],
                    ["Το σπίτι είναι *όπως* ήταν πριν από είκοσι χρόνια.", "La casa está como estaba hace veinte años."],
                    ["Η κόρη μου *μοιάζει με* τη γιαγιά της.", "Mi hija se parece a su abuela."],
                ],
                "warn": "Ninguno de los dos es *πώς*. *πώς*, con acento, es el «¿cómo?» de la pregunta (*πώς σε λένε;*). El «como» que compara es *σαν* u *όπως*. Y «como dijiste» no se dice con *σαν*: es *όπως είπες*.",
                "tip": "Una regla que casi no falla: si en castellano podés decir «igual que un…», es *σαν*; si podés decir «tal como…», es *όπως*.",
                "more": [
                    "Con *μοιάζω* vas a oír también *σε*: *μοιάζει στον πατέρα του*. Y «se parecen» es *μοιάζουν*: *Τα δύο αδέλφια μοιάζουν πολύ.*",
                    "Si «como» quiere decir «en calidad de», el griego cuidado usa *ως*: *Μίλησε ως γιατρός* (habló como médico, porque lo es). Con *σαν* solo se parecería: *Μίλησε σαν γιατρός*.",
                ],
                "q": [
                    q("Elegí.", "σαν", ["σαν", "όπως", "πώς"], stem="Τρέχει ___ άλογο.",
                      why="Con un sustantivo solo, «como un caballo», va *σαν*."),
                    q("Elegí.", "Όπως", ["Όπως", "Σαν", "Πώς"], stem="___ είπες, το εστιατόριο ήταν ακριβό.",
                      why="Con un verbo atrás, «como dijiste», va *όπως*; *σαν* va con sustantivos."),
                    q("«Se parece a su madre» es…", "Μοιάζει με τη μητέρα του.", ["Μοιάζει με τη μητέρα του.", "Μοιάζει από τη μητέρα του.", "Μοιάζει η μητέρα του."],
                      why="*μοιάζω* se construye con *με*: *με τη μητέρα του*."),
                ],
            },
            {
                "h": "Τόσο… όσο y τέτοιος",
                "r": "«Tan… como» es **τόσο… όσο**: *τόσο ψηλός όσο ο Πέτρος*, tan alto como Petros. Con un sustantivo, las dos palabras concuerdan con él, como adjetivos: *τόσα βιβλία όσα εσύ*, tantos libros como vos. Solo, *τόσος* es «tanto»: *Τόσος κόσμος!* Y **τέτοιος** es «tal, así, semejante»: dice de qué clase es algo, y va delante del sustantivo: *τέτοια ώρα*, a una hora así.",
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["singular", "τόσος", "τόση", "τόσο"],
                    ["plural", "τόσοι", "τόσες", "τόσα"],
                    ["singular", "όσος", "όση", "όσο"],
                    ["plural", "όσοι", "όσες", "όσα"],
                    ["singular", "τέτοιος", "τέτοια", "τέτοιο"],
                    ["plural", "τέτοιοι", "τέτοιες", "τέτοια"],
                ]},
                "ex": [
                    ["Η Νάξος δεν είναι *τόσο* ακριβή *όσο* η Μύκονος.", "Naxos no es tan cara como Miconos."],
                    ["Δεν έχω *τόσα* χρήματα *όσα* εσύ.", "No tengo tanta plata como vos."],
                    ["Γιατί βάζεις *τόση* ζάχαρη στον καφέ;", "¿Por qué le ponés tanta azúcar al café?"],
                    ["Φάε *όσο* θέλεις.", "Comé cuanto quieras."],
                    ["Πού πας *τέτοια* ώρα;", "¿A dónde vas a esta hora?"],
                ],
                "warn": "Después de *όσο* no va el acusativo de *από*: va el caso que pide la frase, y en «tan alto como Petros» Petros es sujeto («como es Petros»), así que va en nominativo. *πιο ψηλός από τον Πέτρο*, pero *τόσο ψηλός όσο ο Πέτρος*. Y no confundas *τόσο* (cantidad: «tanto») con *τέτοιο* (de qué clase: «así»): *τόσα προβλήματα* son tantos problemas; *τέτοια προβλήματα*, problemas como esos.",
                "tip": "«Un día así», «una casa así»: en castellano el «así» va atrás; en griego *τέτοιος* va adelante, entre el artículo y el sustantivo: *μια τέτοια μέρα*, *ένα τέτοιο σπίτι*. Y para salir del paso, *κάτι τέτοιο*: «algo así».",
                "more": [
                    "*τόσο… όσο* se usa sobre todo con *δεν*: *δεν είναι τόσο δύσκολο όσο φαίνεται*, «no es tan difícil como parece».",
                ],
                "q": [
                    q("Elegí.", "ο Πέτρος", ["ο Πέτρος", "τον Πέτρο", "του Πέτρου"], stem="Ο Κώστας δεν είναι τόσο ψηλός όσο ___.",
                      why="Después de *όσο* va nominativo, el que también es alto; el acusativo va con *από*."),
                    q("«Tantos libros» es…", "τόσα βιβλία", ["τόσα βιβλία", "τόσο βιβλία", "τέτοια βιβλία"],
                      why="*βιβλία* es neutro plural: *τόσα*; *τέτοια* es «así, de esa clase»."),
                    q("¿Cómo se dice «una casa así»?", "ένα τέτοιο σπίτι", ["ένα τέτοιο σπίτι", "μία τέτοια σπίτι", "ένα τόσο σπίτι"],
                      why="*Σπίτι* es neutro: *ένα τέτοιο*. *Τόσο* es «tanto, tan», y le falta el adjetivo: *ένα τόσο μεγάλο σπίτι*."),
                ],
            },
        ],
    },
    "vocab": [
        ["σαν", "como (+ sustantivo)", "Κολυμπάει σαν ψάρι."],
        ["όπως", "como, tal como (+ verbo)", "Όπως ξέρεις, αύριο δεν δουλεύω."],
        ["τόσος", "tanto", "Γιατί έχει τόσο κόσμο σήμερα;"],
        ["τέτοιος", "tal, así", "Δεν θέλω να ακούω τέτοια πράγματα."],
        ["όσος", "cuanto; tanto como", "Πάρε όσα μήλα θέλεις."],
        ["πιο", "más", "Η Αθήνα είναι πιο μεγάλη από τη Θεσσαλονίκη."],
        ["καλύτερος", "mejor", "Αυτό το κρασί είναι καλύτερο από εκείνο."],
        ["χειρότερος", "peor", "Ο καιρός είναι χειρότερος από χθες."],
        ["περισσότερος", "más, en mayor cantidad", "Θέλω περισσότερο χρόνο."],
        ["λιγότερος", "menos", "Σήμερα έχω λιγότερη δουλειά."],
        ["ήσυχος", "tranquilo", "Η γειτονιά μας είναι πολύ ήσυχη."],
        ["καθαρός", "limpio", "Το δωμάτιο είναι καθαρό."],
        ["άνετος", "cómodo", "Ο καναπές είναι πολύ άνετος."],
        ["όμορφος", "lindo, hermoso", "Η Νάξος είναι ένα όμορφο νησί."],
        ["άσχημος", "feo", "Ο καιρός είναι άσχημος σήμερα."],
        ["εύκολος", "fácil", "Το μάθημα ήταν εύκολο."],
        ["δύσκολος", "difícil", "Τα ελληνικά δεν είναι δύσκολα."],
        ["ζεστός", "caliente; cálido", "Θέλω ένα ζεστό τσάι."],
        ["τα ρούχα", "la ropa", "Τα ρούχα μου είναι στη βαλίτσα."],
        ["το παπούτσι", "el zapato", "Αυτά τα παπούτσια είναι πολύ άνετα."],
        ["η τιμή", "el precio; el honor", "Η τιμή είναι καλή."],
        ["ο κάτοικος", "el habitante", "Το χωριό έχει εκατό κατοίκους."],
        ["ο πληθυσμός", "la población", "Ο πληθυσμός της πόλης είναι μεγάλος."],
        ["ο στρατός", "el ejército", "Η Σπάρτη είχε δυνατό στρατό."],
        ["ο βασιλιάς", "el rey", "Η Σπάρτη είχε δύο βασιλιάδες."],
        ["ο πόλεμος", "la guerra", "Ο πόλεμος τελείωσε."],
        ["η ειρήνη", "la paz", "Όλοι θέλουμε ειρήνη."],
        ["το πολίτευμα", "la forma de gobierno, el régimen político", "Η δημοκρατία είναι ένα πολίτευμα."],
        ["η διαφορά", "la diferencia", "Δεν βλέπω τη διαφορά."],
        ["μοιάζω", "parecerse", "Μοιάζεις με τον πατέρα σου."],
    ],
    "can": [
        ("Comparar dos cosas o dos personas: más, menos, mejor, peor que", [9, 14, 15, 16]),
        ("Decir cuál es el más grande, el mejor o el más barato de un grupo", [28, 33, 36, 37]),
        ("Decir cómo se hace algo (rápido, mejor) y usar «mucho» con la forma que corresponde", [29, 30, 31, 34, 35]),
        ("Decir que algo es como otra cosa, tan… como otra, o «así»", [44, 45, 47, 48]),
    ],
    "items": [
        # parte 0 — el comparativo (1-20)
        ch(0, "¿Qué significa?", "Η Αθήνα είναι πιο μεγάλη από τη Θεσσαλονίκη.", "Atenas es más grande que Salónica.", ["Atenas es más grande que Salónica.", "Atenas es tan grande como Salónica.", "Atenas es la más grande, y después Salónica."], "*πιο μεγάλη από*: «más grande que». «Tan… como» sería *τόσο… όσο*, y «la más grande» llevaría artículo: *η πιο μεγάλη*."),
        ch(0, "Elegí el «que» de la comparación.", "Ο Νίκος είναι πιο ψηλός ___ τον Κώστα.", "από", ["από", "τι", "και"], "En castellano decimos «más alto que»; en griego el «que» de la comparación es *από*: «más alto a partir de Kostas»."),
        ch(0, "Elegí.", "Η Μαρία είναι πιο νέα από ___.", "τον Πέτρο", ["τον Πέτρο", "ο Πέτρος", "του Πέτρου"], "Después de *από* va el acusativo: *τον Πέτρο*, sin ς. En castellano «que Petros» no cambia, y por eso se escapa el nominativo."),
        ch(0, "Elegí la forma que concuerda.", "Αυτή η τσάντα είναι ___ από εκείνη.", "ακριβότερη", ["ακριβότερη", "ακριβότερος", "ακριβότερο"], "La forma en *-τερος* se declina como cualquier adjetivo: *η τσάντα* es femenino, *ακριβότερη*."),
        ch(0, "¿Cuál es el comparativo de *καλός* en una palabra?", "καλός", "καλύτερος", ["καλύτερος", "πιο καλός", "πιο καλύτερος"], "Es irregular, como nuestro «mejor»: *καλύτερος*, con υ. *καλότερος* no existe, y *πιο καλύτερος* es «más mejor»."),
        ch(0, "Elegí.", "Σήμερα ο καιρός είναι ___ από χθες: βρέχει και κάνει κρύο.", "χειρότερος", ["χειρότερος", "καλύτερος", "λιγότερος"], "Llueve y hace frío: el tiempo está «peor», *χειρότερος*. *λιγότερος* es «menos» de cantidad."),
        ch(0, "¿Dónde va el acento? Elegí el comparativo de *φτηνός*.", "φτηνός", "φτηνότερος", ["φτηνότερος", "φτηνοτέρος", "φτήνοτερος"], "El acento va en la *ό* de *-ότερος*: *φτηνότερος*. Es la antepenúltima sílaba, lo más atrás que puede ir."),
        li(0, "χειρότερος", ["χειρότερος", "καλύτερος", "περισσότερος"], "*χειρότερος*, «peor». Empieza con χ, el sonido de nuestra j, y la ει suena «i»."),
        cz(0, "Completá con el comparativo en una palabra (-τερος).", "Το λεωφορείο είναι ___ από το ταξί. (φτηνός)", "φτηνότερο", note="*το λεωφορείο* es neutro: *φτηνότερο*. Vale lo mismo que *πιο φτηνό*."),
        cz(0, "Completá con el «que» de la comparación.", "Ο αδελφός μου είναι πιο νέος ___ μένα.", "από", note="«Más joven que yo»: *από μένα*. El «que» es *από* y el pronombre va en su forma fuerte, *μένα*."),
        cz(0, "Completá con el comparativo de μεγάλος.", "Η Ελένη είναι δύο χρόνια ___ από τον Γιάννη.", "μεγαλύτερη", ["πιο μεγάλη"], "Para la edad, «mayor» es *μεγαλύτερος*; con *η Ελένη*, *μεγαλύτερη*. La cantidad (*δύο χρόνια*) va adelante."),
        cz(0, "Completá con el artículo.", "Η Νάξος είναι πιο ήσυχη από ___ Αθήνα.", "την", note="Después de *από*, acusativo: *την Αθήνα*. Delante de vocal la ν se queda."),
        cz(0, "Completá con «más» (de cantidad), en una palabra.", "Θέλω ___ χρόνο και λιγότερη δουλειά.", "περισσότερο", ["πιο πολύ"], "Nuestro «más» no cambia; *περισσότερος* concuerda: *χρόνο* es masculino y está en acusativo, *περισσότερο χρόνο*."),
        tr(0, "Este departamento es más caro que aquel.", "Αυτό το διαμέρισμα είναι πιο ακριβό από εκείνο.", ["Αυτό το διαμέρισμα είναι ακριβότερο από εκείνο.", "Το διαμέρισμα αυτό είναι πιο ακριβό από εκείνο.", "Το διαμέρισμα αυτό είναι ακριβότερο από εκείνο."], "*πιο ακριβό* o *ακριβότερο*, en neutro como *το διαμέρισμα*; y el «que» es *από*."),
        tr(0, "Eleni es más alta que Nikos.", "Η Ελένη είναι πιο ψηλή από τον Νίκο.", ["Η Ελένη είναι ψηλότερη από τον Νίκο."], "El adjetivo concuerda con *η Ελένη* (*ψηλή*) y Nikos va en acusativo con su artículo: *από τον Νίκο*."),
        tr(0, "El vino es mejor que la cerveza.", "Το κρασί είναι καλύτερο από την μπίρα.", ["Το κρασί είναι πιο καλό από την μπίρα."], "«Mejor» es *καλύτερος*; con *το κρασί*, neutro: *καλύτερο*. Y *την μπίρα* guarda la ν delante de μπ."),
        tr(0, "Tengo menos plata que vos.", "Έχω λιγότερα λεφτά από σένα.", ["Έχω λιγότερα λεφτά από ό,τι εσύ.", "Έχω λιγότερα λεφτά από εσένα.", "Έχω λιγότερα χρήματα από σένα.", "Έχω λιγότερα χρήματα από εσένα.", "Εγώ έχω λιγότερα λεφτά από σένα.", "Εγώ έχω λιγότερα χρήματα από σένα.", "Έχω πιο λίγα λεφτά από σένα.", "Έχω πιο λίγα χρήματα από σένα."], "«Menos» no cambia en castellano; *λιγότερος* concuerda: *τα λεφτά* es neutro plural, *λιγότερα λεφτά*. Y «que vos» es *από σένα*."),
        ty(0, "Decí lo mismo con el comparativo en una sola palabra.", "Το αυτοκίνητο είναι πιο γρήγορο.", "Το αυτοκίνητο είναι γρηγορότερο.", ["Το αυτοκίνητο είναι γρηγορότερο"], "*γρήγορος* → *γρηγορότερος*: el acento pasa a la *ό* de la terminación. Y sin *πιο*: una cosa o la otra."),
        fx(0, "Ο Πέτρος είναι πιο καλύτερος από μένα στα ελληνικά.", "πιο καλύτερος", "καλύτερος", "comparativo", "*καλύτερος* ya quiere decir «más bueno»: con *πιο* sería «más mejor». O *καλύτερος* o *πιο καλός*.", ["Ο Πέτρος είναι πιο καλός από μένα στα ελληνικά."]),
        di(0, "Το δικό σου είναι καλύτερο από το δικό μου.", note="*καλύτερο* se escribe con υ, y *πιο* no hace falta. *δικό* va con ι."),
        # parte 1 — el superlativo, los adverbios y πολύς (21-39)
        ch(1, "¿Qué significa?", "Είναι ο καλύτερος μαθητής της τάξης.", "Es el mejor alumno del grado.", ["Es el mejor alumno del grado.", "Es mejor alumno que los del grado.", "Es un alumno muy bueno del grado."], "Con el artículo adelante, el comparativo pasa a superlativo: *ο καλύτερος*, «el mejor». El grupo va en genitivo: *της τάξης*."),
        ch(1, "Elegí.", "Η Κρήτη είναι το μεγαλύτερο νησί ___.", "της Ελλάδας", ["της Ελλάδας", "η Ελλάδα", "την Ελλάδα"], "«De Grecia»: el grupo del superlativo va en genitivo, *της Ελλάδας*."),
        ch(1, "Elegí.", "Ο Γιάννης οδηγεί πολύ ___.", "γρήγορα", ["γρήγορα", "γρήγορος", "γρήγορο"], "Dice cómo maneja: es un adverbio, en *-α*, y no concuerda con *ο Γιάννης*."),
        ch(1, "Elegí.", "Στην πλατεία έχει ___ κόσμο.", "πολύ", ["πολύ", "πολλή", "πολλοί"], "*ο κόσμος* es masculino y acá está en acusativo singular: *πολύ κόσμο*. «Gente» es femenino en castellano, pero eso no cuenta."),
        ch(1, "Elegí.", "Έχω ___ δουλειά σήμερα.", "πολλή", ["πολλή", "πολύ", "πολλές"], "*η δουλειά* es femenino singular: *πολλή*, con dos λ y η. Suena igual que *πολύ*, pero se escribe distinto."),
        ch(1, "Elegí.", "Η Άννα έχει ___ φίλους στην Αθήνα.", "πολλούς", ["πολλούς", "πολλοί", "πολύ"], "*φίλους* es acusativo plural masculino: *πολλούς*. *πολλοί* es el nominativo: *πολλοί φίλοι ήρθαν*."),
        li(1, "περισσότερο", ["περισσότερο", "λιγότερο", "χειρότερο"], "*περισσότερο*, «más». Lleva dos σ y el acento en la *ό*."),
        cz(1, "Completá con el superlativo: «el más».", "Ο Αύγουστος είναι ___ ζεστός μήνας του χρόνου.", "ο πιο", note="El superlativo es el comparativo con el artículo: *ο πιο ζεστός μήνας*. Todo va delante del sustantivo."),
        cz(1, "Completá con el adverbio.", "Μίλα πιο ___, παρακαλώ: το παιδί κοιμάται. (ήσυχος)", "ήσυχα", note="El adverbio cambia *-ος* por *-α* y guarda el acento: *ήσυχος* → *ήσυχα*. *πιο ήσυχα*, «más bajo, más tranquilo»."),
        cz(1, POLYS, "Το καλοκαίρι έρχονται ___ άνθρωποι στο νησί.", "πολλοί", note="*άνθρωποι* es nominativo plural masculino: *πολλοί*, con dos λ y οι."),
        cz(1, POLYS, "Δεν έχω ___ χρόνο.", "πολύ", note="*χρόνο* es masculino, acusativo singular: *πολύ*, con una λ y υ."),
        cz(1, "Completá con «mejor» (dice cómo habla).", "Η Κατερίνα μιλάει ελληνικά ___ από μένα.", "καλύτερα", ["πιο καλά"], "Dice cómo habla: es adverbio, *καλύτερα*, y no concuerda con *η Κατερίνα*. *καλύτερη* sería «ella es mejor»."),
        tr(1, "Es el día más lindo de mi vida.", "Είναι η πιο όμορφη μέρα της ζωής μου.", ["Είναι η πιο ωραία μέρα της ζωής μου.", "Είναι η ομορφότερη μέρα της ζωής μου.", "Είναι η ωραιότερη μέρα της ζωής μου.", "Αυτή είναι η πιο όμορφη μέρα της ζωής μου.", "Αυτή είναι η πιο ωραία μέρα της ζωής μου."], "«El día» es masculino, pero *η μέρα* es femenino: *η πιο όμορφη μέρα*. Y el orden: artículo, *πιο*, adjetivo, sustantivo."),
        tr(1, "Hoy me siento mejor.", "Σήμερα αισθάνομαι καλύτερα.", ["Σήμερα νιώθω καλύτερα.", "Νιώθω καλύτερα σήμερα.", "Αισθάνομαι καλύτερα σήμερα.", "Σήμερα αισθάνομαι πιο καλά.", "Αισθάνομαι πιο καλά σήμερα."], "«Mejor» dice cómo te sentís: es el adverbio, *καλύτερα*."),
        tr(1, "Tenemos muchos problemas.", "Έχουμε πολλά προβλήματα.", ["Εμείς έχουμε πολλά προβλήματα."], "«El problema» es masculino en castellano; *το πρόβλημα* es neutro y su plural es *τα προβλήματα*: *πολλά προβλήματα*."),
        tr(1, "Yorgos es el más alto de la familia.", "Ο Γιώργος είναι ο πιο ψηλός της οικογένειας.", ["Ο Γιώργος είναι ο ψηλότερος της οικογένειας.", "Ο Γιώργος είναι ο πιο ψηλός στην οικογένεια.", "Ο Γιώργος είναι ο ψηλότερος στην οικογένεια."], "*ο πιο ψηλός*, con el artículo; y «de la familia» en genitivo (*της οικογένειας*) o con *σε*."),
        ty(1, "Pasá al superlativo: «el más barato de la ciudad».", "Αυτό το εστιατόριο είναι φτηνό.", "Αυτό το εστιατόριο είναι το πιο φτηνό της πόλης.", ["Αυτό το εστιατόριο είναι το φτηνότερο της πόλης.", "Αυτό το εστιατόριο είναι το πιο φτηνό στην πόλη.", "Αυτό το εστιατόριο είναι το φτηνότερο στην πόλη."], "*το εστιατόριο* es neutro: *το πιο φτηνό* o *το φτηνότερο*. «De la ciudad»: *της πόλης*."),
        fx(1, "Η Αθήνα είναι η πόλη πιο μεγάλη της Ελλάδας.", "η πόλη πιο μεγάλη", "η πιο μεγάλη πόλη", "orden", "En castellano el sustantivo va en el medio («la ciudad más grande»); en griego va al final: *η πιο μεγάλη πόλη*.", ["Η Αθήνα είναι η μεγαλύτερη πόλη της Ελλάδας.", "Η Αθήνα είναι η πόλη η πιο μεγάλη της Ελλάδας."]),
        di(1, "Πολλοί άνθρωποι δουλεύουν πολύ.", note="Suenan igual: *πολλοί* (muchos, con *άνθρωποι*) lleva dos λ y οι; *πολύ* (mucho, adverbio) lleva una λ y υ."),
        # parte 2 — como, tan… como, tal (40-50)
        ch(2, "Elegí el «como» que va.", "Ο Πέτρος τρώει ___ παιδί.", "σαν", ["σαν", "όπως", "πώς"], "Delante de un sustantivo, «como» es *σαν*: *σαν παιδί*. *πώς* es el «¿cómo?» de la pregunta."),
        ch(2, "Elegí el «como» que va.", "___ ξέρεις, αύριο δεν δουλεύω.", "Όπως", ["Όπως", "Σαν", "Τόσο"], "Delante de un verbo, «como» es *όπως*: *όπως ξέρεις*, «como sabés»."),
        ch(2, "Elegí.", "Δεν έχω ___ βιβλία όσα εσύ.", "τόσα", ["τόσα", "τόσο", "τέτοια"], "«Tantos libros como vos»: *τόσος* concuerda con *βιβλία*, neutro plural, *τόσα*. *τέτοια βιβλία* serían «libros así»."),
        li(2, "τέτοιος", ["τέτοιος", "τόσος", "όσος"], "*τέτοιος*, «tal, así». La οι suena «i»: «tétios»."),
        cz(2, "Completá con «como».", "Η Άννα κολυμπάει ___ ψάρι.", "σαν", note="Delante de un sustantivo, *σαν*: «nada como un pez»."),
        cz(2, "Completá con la forma de τέτοιος.", "Δεν μου αρέσουν ___ ταινίες.", "τέτοιες", note="*οι ταινίες* es femenino plural: *τέτοιες*. Va delante del sustantivo: «películas así»."),
        tr(2, "Mi hijo se parece a su abuelo.", "Ο γιος μου μοιάζει με τον παππού του.", ["Ο γιος μου μοιάζει στον παππού του."], "«Parecerse a» es *μοιάζω με* + acusativo: *με τον παππού του*. El «a» del castellano acá es *με*."),
        tr(2, "Kostas no es tan alto como Petros.", "Ο Κώστας δεν είναι τόσο ψηλός όσο ο Πέτρος.", ["Ο Κώστας δεν είναι τόσο ψηλός όσο και ο Πέτρος."], "«Tan… como» es *τόσο… όσο*. Después de *όσο* va el nominativo: *ο Πέτρος*, con su ς."),
        tr(2, "Hacé como quieras. (a un amigo)", "Κάνε όπως θέλεις.", ["Κάνε όπως θες.", "Να κάνεις όπως θέλεις."], "Delante de un verbo, «como» es *όπως*. El griego no cambia de modo acá: *θέλεις*, el presente de siempre."),
        fx(2, "Ποτέ δεν είδα τέτοιο θάλασσα.", "τέτοιο", "τέτοια", "genero", "*η θάλασσα* es femenino: *τέτοια θάλασσα*, «un mar así». En castellano «el mar» despista."),
        di(2, "Δεν είναι τόσο εύκολο όσο φαίνεται.", note="*τόσο* y *όσο* van con ο; *εύκολο* empieza con ευ (suena «ef») y *φαίνεται* lleva αι dos veces."),
    ],
    "lecturas": [
        {
            "emoji": "⚖️",
            "title": "Αθήνα και Σπάρτη: δύο πόλεις, δύο πολιτεύματα",
            "tema": "política",
            "grammar": "El comparativo y el superlativo: πιο δυνατές, περισσότερη εξουσία, τον καλύτερο στρατό; σαν y όπως",
            "text": (
                "Τον πέμπτο αιώνα π.Χ. η Αθήνα και η Σπάρτη ήταν οι πιο δυνατές πόλεις της Ελλάδας. "
                "Αλλά η μία δεν έμοιαζε με την άλλη.\n\n"
                "Στην Αθήνα την εξουσία την είχε ο δήμος. Όλοι οι πολίτες μπορούσαν να πάνε στην Εκκλησία του Δήμου, "
                "να μιλήσουν και να ψηφίσουν. Τους περισσότερους άρχοντες τους διάλεγαν με κλήρο: "
                "για τους Αθηναίους αυτός ήταν ο πιο δίκαιος τρόπος.\n\n"
                "Η Σπάρτη είχε δύο βασιλιάδες και μια γερουσία με είκοσι οκτώ γέροντες, όλους πάνω από εξήντα χρονών. "
                "Κάθε χρόνο οι πολίτες διάλεγαν και πέντε εφόρους. Αυτοί είχαν συχνά περισσότερη εξουσία από τους βασιλιάδες.\n\n"
                "Η Αθήνα είχε τα περισσότερα πλοία και η Σπάρτη τον καλύτερο στρατό.\n\n"
                "Ποια πόλη ήταν πιο ελεύθερη; Ο Αθηναίος πολίτης ζούσε όπως ήθελε. Ο Σπαρτιάτης ζούσε σαν στρατιώτης από επτά χρονών. "
                "Οι γυναίκες ήταν πιο ελεύθερες στη Σπάρτη: γυμνάζονταν όπως οι άντρες και είχαν δική τους γη. "
                "Και στις δύο πόλεις υπήρχαν δούλοι. Στη Σπάρτη οι είλωτες ήταν πολύ περισσότεροι από τους πολίτες. "
                "Πιο ελεύθερη, λοιπόν, για ποιον;"
            ),
            "gloss": {
                "αιώνα": "siglo",
                "εκκλησία": "asamblea (la Εκκλησία του Δήμου, la asamblea del pueblo; hoy la palabra quiere decir «iglesia»)",
                "ψηφίσουν": "votar (ψηφίζω)",
                "άρχοντες": "magistrados, los que tenían un cargo",
                "διάλεγαν": "elegían (διαλέγω, elegir)",
                "κλήρο": "sorteo (με κλήρο: por sorteo)",
                "γερουσία": "consejo de ancianos; hoy, senado",
                "γέροντες": "ancianos",
                "εφόρους": "éforos, los cinco magistrados que vigilaban a los reyes",
                "γη": "tierra",
                "υπήρχαν": "había (de υπάρχει)",
                "είλωτες": "ilotas, los siervos de Esparta",
            },
            "questions": [
                ["¿Cómo se nombraba a la mayoría de los magistrados en Atenas?", ["Por sorteo", "Los elegían los reyes", "Los nombraba el consejo de ancianos"], "Por sorteo"],
                ["Según el texto, ¿quiénes tenían muchas veces más poder que los reyes de Esparta?", ["Los cinco éforos", "Los ilotas", "Los soldados"], "Los cinco éforos"],
                ["¿Qué dice el texto sobre los ilotas de Esparta?", ["Que eran muchos más que los ciudadanos", "Que podían votar una vez por año", "Que tenían tierra propia"], "Que eran muchos más que los ciudadanos"],
            ],
            "vf": [
                ["Η Σπάρτη είχε δύο βασιλιάδες.", "σωστό"],
                ["Η Αθήνα είχε καλύτερο στρατό από τη Σπάρτη.", "λάθος", "η Σπάρτη τον καλύτερο στρατό"],
                ["Οι Σπαρτιάτες έτρωγαν όλοι μαζί κάθε βράδυ.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras que comparan (πιο y las formas en -τερος)", "targets": ["πιο", "περισσότερους", "περισσότερη", "περισσότερα", "καλύτερο", "περισσότεροι"]},
        },
        {
            "emoji": "🏙️",
            "title": "Αθήνα ή Θεσσαλονίκη;",
            "tema": "vida",
            "grammar": "Comparar dos ciudades: πιο + adjetivo, περισσότερος, το μεγαλύτερο, το καλύτερο; όπως",
            "text": (
                "Η Κατερίνα βρήκε δουλειά σε δύο πόλεις και πρέπει να αποφασίσει: Αθήνα ή Θεσσαλονίκη; "
                "Ρωτάει τον φίλο της τον Δημήτρη.\n\n"
                "— Η Αθήνα είναι πολύ πιο μεγάλη, απαντάει εκείνος. Έχει περισσότερες δουλειές, περισσότερα θέατρα και μουσεία, "
                "και το αεροδρόμιό της είναι το μεγαλύτερο της χώρας. Αλλά τα νοίκια είναι πιο ακριβά, έχει πολλή κίνηση "
                "και χάνεις πολλές ώρες στον δρόμο.\n\n"
                "— Και η Θεσσαλονίκη;\n\n"
                "— Είναι η δεύτερη πόλη της Ελλάδας, αλλά μοιάζει με μεγάλη γειτονιά. Στο κέντρο πας παντού με τα πόδια, δίπλα στη θάλασσα. "
                "Η ζωή είναι πιο ήσυχη και λίγο πιο φτηνή, και το φαγητό, για πολλούς, είναι το καλύτερο της Ελλάδας. "
                "Το πρωί τρως μπουγάτσα! Έχει και πολλούς φοιτητές: το πανεπιστήμιό της είναι από τα μεγαλύτερα της χώρας.\n\n"
                "— Και ο καιρός;\n\n"
                "— Ο χειμώνας είναι πιο δύσκολος: κάνει περισσότερο κρύο. Το καλοκαίρι κάνει ζέστη, όπως και στην Αθήνα.\n\n"
                "— Δύσκολη απόφαση… Και εσύ πού μένεις;\n\n"
                "— Στην Πάτρα. Είναι πιο μικρή και από τις δύο, αλλά για μένα είναι η πιο όμορφη!"
            ),
            "gloss": {
                "απαντάει": "contesta (απαντάω, contestar)",
                "χώρας": "del país (η χώρα)",
                "κίνηση": "tránsito; movimiento",
                "κέντρο": "centro",
                "φαγητό": "comida",
                "μπουγάτσα": "bugatsa, un pastel de hojaldre relleno de crema o de queso, típico de Salónica",
                "φοιτητές": "estudiantes universitarios",
                "πανεπιστήμιό": "universidad (το πανεπιστήμιο)",
            },
            "questions": [
                ["¿Qué tiene que decidir Katerina?", ["En cuál de dos ciudades va a trabajar", "Dónde pasar las vacaciones", "Qué carrera estudiar"], "En cuál de dos ciudades va a trabajar"],
                ["Según Dimitris, ¿qué es peor en Atenas?", ["Los alquileres y el tránsito", "La comida", "El frío del invierno"], "Los alquileres y el tránsito"],
                ["¿Qué dice Dimitris del invierno en Salónica?", ["Que es más duro que en Atenas", "Que casi no hace frío", "Que es la mejor época para ir"], "Que es más duro que en Atenas"],
            ],
            "vf": [
                ["Η Αθήνα είναι πιο μεγάλη από τη Θεσσαλονίκη.", "σωστό"],
                ["Η Θεσσαλονίκη δεν έχει πανεπιστήμιο.", "λάθος", "το πανεπιστήμιό της είναι από τα μεγαλύτερα της χώρας"],
                ["Η Κατερίνα αποφάσισε να πάει στη Θεσσαλονίκη.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras que comparan (πιο y las formas en -τερος)", "targets": ["πιο", "περισσότερες", "περισσότερα", "μεγαλύτερο", "καλύτερο", "μεγαλύτερα", "περισσότερο"]},
        },
    ],
}
