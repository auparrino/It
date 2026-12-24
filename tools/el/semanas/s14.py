# -*- coding: utf-8 -*-
"""Semana 14 — Τον ξέρεις;  Los pronombres débiles de objeto directo, αυτός / εκείνος con artículo y ocho aoristos irregulares."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

AOR = "Completá con el aoristo."
PRON = "Completá con el pronombre (lo, la, los, las…)."

WEEK = {
    "week": 14,
    "title": "Τον ξέρεις;",
    "level": "A2",
    "focus": "«Lo veo», «la busqué», «no los encuentro»: los pronombres chicos que van delante del verbo. Son casi iguales al artículo que ya sabés, y van en el mismo lugar que en castellano.",
    "fare": "Hablar de lo que buscás, perdés y encontrás sin repetir la palabra, decir a quién conocés, señalar «este» y «aquel», y contar por dónde entraste, saliste, subiste y bajaste.",
    "tema": "Pronombres débiles de objeto directo (με, σε, τον, την, το, μας, σας, τους, τις, τα) y su lugar; εμένα / εσένα; αυτός y εκείνος con artículo; aoristos irregulares: βγήκα, μπήκα, ανέβηκα, κατέβηκα, έβαλα, έμαθα, κατάλαβα, βρήκα",
    "keys": [
        "«Lo, la, los, las» son iguales al artículo en acusativo: *τον, την, το, τους, τις, τα*. Con *με, σε, μας, σας* está la serie completa.",
        "Van delante del verbo, como en castellano: *τον ξέρω* (lo conozco), *το βρήκα* (lo encontré).",
        "Con *δεν*, *θα* y *να*, el pronombre queda pegado al verbo: *δεν τον ξέρω*, *θα το πάρω*, *θέλω να το δω*.",
        "El género es el de la palabra griega: *το κλειδί* → *το έχω* (la tengo).",
        "*εμένα* y *εσένα* resaltan: *Εμένα με λένε Νίκο. Εσένα;*",
        "*αυτός* y *εκείνος* llevan el artículo detrás: *αυτός ο άνθρωπος*, *εκείνη η τσάντα*.",
        "De memoria: *βγήκα, μπήκα, ανέβηκα, κατέβηκα, έβαλα, έμαθα, κατάλαβα, βρήκα*; con *να* y *θα*: *βγω, μπω, ανέβω, κατέβω, βάλω, μάθω, καταλάβω, βρω*.",
    ],
    "lesson": {
        "intro": "Empieza la segunda temporada. Hasta acá, para decir «lo vi» tenías que repetir el nombre: *είδα τον Νίκο*. Esta semana aprendés a decir *τον είδα*. La sorpresa es buena: casi todas las formas ya las conocés, porque son las del artículo. Con ellas, y con un puñado de verbos nuevos, vas a poder buscar el celular por toda la casa.",
        "parts": [
            {"h": "Lo, la, los, las: los pronombres débiles", "blocks": [0, 1, 2]},
            {"h": "Resaltar y señalar: εμένα, αυτός, εκείνος", "blocks": [3, 4]},
            {"h": "Entrar, salir, buscar y encontrar", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Τον, την, το: «lo» y «la»",
                "r": "En castellano decís «lo veo», «la conozco»: una palabrita delante del verbo, en lugar del nombre. El griego hace lo mismo, y la palabrita ya la sabés: es **igual al artículo en acusativo**. *Βλέπω τον Νίκο* → *Τον βλέπω*. *Ξέρω τη Μαρία* → *Την ξέρω*. *Έχω το κλειδί* → *Το έχω*.",
                "table": {"head": ["Con el nombre", "Con el pronombre", "En castellano"], "rows": [
                    ["Βλέπω τον Νίκο.", "Τον βλέπω.", "Lo veo."],
                    ["Ξέρω τη Μαρία.", "Την ξέρω.", "La conozco."],
                    ["Θέλω τον καφέ.", "Τον θέλω.", "Lo quiero."],
                    ["Ψάχνω την τσάντα.", "Την ψάχνω.", "La busco."],
                    ["Έχω το κλειδί.", "Το έχω.", "La tengo (la llave)."],
                ]},
                "ex": [
                    ["Ο Κώστας; Ναι, *τον* ξέρω.", "¿Kostas? Sí, lo conozco."],
                    ["Η ταινία είναι καλή. *Την* είδα χθες.", "La película es buena. La vi ayer."],
                    ["Πού είναι το κινητό μου; – *Το* έχω εγώ.", "¿Dónde está mi celular? – Lo tengo yo."],
                    ["Ωραίο το πορτοφόλι! Πού *το* αγόρασες;", "¡Linda la billetera! ¿Dónde la compraste?"],
                ],
                "warn": "El género es el de la palabra **griega**, no el de la castellana. «La llave» es *το κλειδί* y «la billetera» es *το πορτοφόλι*, neutros: *το έχασα* (la perdí). Y «el bolso» es *η τσάντα*: *την έχασα*.",
                "tip": "Estos pronombres no llevan acento y se dicen pegados al verbo, como si fueran una sola palabra con él. La pregunta de la semana: *Τον ξέρεις;* (¿lo conocés?).",
                "q": [
                    q("¿Qué significa *Την ξέρω*?", "La conozco.", ["La conozco.", "Lo conozco.", "Me conoce."],
                      why="*Την* es «la» y *ξέρω* es «yo conozco»: la conozco a ella."),
                    q("Perdiste la billetera (*το πορτοφόλι*). «La perdí» es…", "Το έχασα.", ["Το έχασα.", "Την έχασα.", "Έχασα το."],
                      why="*το πορτοφόλι* es neutro: *το*, y va delante del verbo."),
                    q("¿A qué se parecen *τον, την, το*?", "al artículo en acusativo", ["al artículo en acusativo", "a los posesivos", "al verbo *είμαι*"]),
                ],
            },
            {
                "h": "La serie completa: με, σε, μας, σας, τους, τις, τα",
                "r": "En plural pasa lo mismo: *τους* (los), *τις* (las), *τα* (los, las de un neutro). Y para «me», «te», «nos»: *με, σε, μας*. Para «a ustedes» (o «a usted», de respeto), *σας*. Dos ya los usabas sin saberlo: en *με λένε Νίκο* y *σε λένε Άννα*, *με* y *σε* son estos pronombres: «me llaman», «te llaman».",
                "table": {"head": ["Pronombre", "Castellano", "Ejemplo", "Traducción"], "rows": [
                    ["με", "me", "Με ξέρει.", "Me conoce."],
                    ["σε", "te", "Σε βλέπω.", "Te veo."],
                    ["τον", "lo", "Τον περιμένω.", "Lo espero."],
                    ["την", "la", "Την αγαπάω.", "La quiero."],
                    ["το", "lo, la (neutro)", "Το θέλω.", "Lo quiero."],
                    ["μας", "nos", "Μας περιμένουν.", "Nos esperan."],
                    ["σας", "los, las (a ustedes); lo, la (a usted)", "Σας ακούω.", "Los escucho."],
                    ["τους", "los", "Τους ξέρω.", "Los conozco."],
                    ["τις", "las", "Τις βλέπω.", "Las veo."],
                    ["τα", "los, las (neutro)", "Τα έχω.", "Los tengo."],
                ]},
                "ex": [
                    ["Ο Πέτρος *με* περιμένει στον σταθμό.", "Petros me espera en la estación."],
                    ["*Σε* ακούω, αλλά δεν *σε* βλέπω.", "Te escucho, pero no te veo."],
                    ["Τα παιδιά; *Τα* είδα στην πλατεία.", "¿Los chicos? Los vi en la plaza."],
                    ["Οι φίλες μου έρχονται σήμερα. *Τις* περιμένω.", "Mis amigas vienen hoy. Las espero."],
                    ["Πού είναι τα γυαλιά μου; Δεν *τα* βρίσκω.", "¿Dónde están mis anteojos? No los encuentro."],
                ],
                "warn": "*τα παιδιά*, *τα κλειδιά* y *τα γυαλιά* son neutros: el pronombre es *τα*, no *τους*. Y *μας, σας, τους* son las mismas palabras que los posesivos, pero cambian de lugar: detrás del nombre son «nuestro, su» (*ο φίλος μας*) y delante del verbo, «nos, los» (*μας ξέρει*).",
                "tip": "No hay que aprender diez palabras: son *με, σε, μας, σας* más el artículo en acusativo, que usás desde la semana 5.",
                "q": [
                    q("¿Qué significa *Μας περιμένουν*?", "Nos esperan.", ["Nos esperan.", "Los esperamos.", "Me esperan."],
                      why="*Μας* es «nos» y *-ουν*, «ellos»: ellos nos esperan."),
                    q("*Τα κλειδιά;* «Los tengo» es…", "Τα έχω.", ["Τα έχω.", "Τους έχω.", "Τις έχω."],
                      why="*τα κλειδιά* es neutro plural: el pronombre es *τα*."),
                    q("En *ο φίλος μας*, ¿qué es *μας*?", "un posesivo: «nuestro»", ["un posesivo: «nuestro»", "un pronombre: «nos»", "un artículo"]),
                ],
            },
            {
                "h": "Dónde va: con δεν, θα y να",
                "r": "El pronombre va **justo delante del verbo**, y nada se mete entre los dos. Las palabritas *δεν*, *θα* y *να* quedan antes: *δεν τον ξέρω*, *θα το πάρω*, *θέλω να το δω*. Si hay dos, primero *δεν* y después *θα*: *δεν θα το πάρω*. En el pasado es igual: *το βρήκα*, *δεν το βρήκα*.",
                "table": {"head": ["Castellano", "Griego", "El orden"], "rows": [
                    ["Lo conozco.", "Τον ξέρω.", "pronombre + verbo"],
                    ["No lo conozco.", "Δεν τον ξέρω.", "δεν + pronombre + verbo"],
                    ["Lo voy a comprar.", "Θα το αγοράσω.", "θα + pronombre + verbo"],
                    ["Quiero verlo.", "Θέλω να το δω.", "να + pronombre + verbo"],
                    ["No lo voy a comprar.", "Δεν θα το αγοράσω.", "δεν + θα + pronombre + verbo"],
                    ["Lo encontré.", "Το βρήκα.", "pronombre + verbo"],
                ]},
                "ex": [
                    ["*Δεν την* ξέρω καλά.", "No la conozco bien."],
                    ["*Θα σε* δω αύριο.", "Te voy a ver mañana."],
                    ["Μπορείς *να με* περιμένεις;", "¿Podés esperarme?"],
                    ["Το βιβλίο είναι ωραίο. Θέλω *να το* διαβάσω.", "El libro es lindo. Quiero leerlo."],
                    ["Τα εισιτήρια; *Δεν τα* αγόρασα ακόμα.", "¿Los pasajes? Todavía no los compré."],
                ],
                "warn": "El castellano dice «quiero verlo» o «lo quiero ver». El griego no hace ninguna de las dos cosas: no pega el pronombre detrás (*θέλω να δω το* está mal) ni lo sube al primer verbo (*το θέλω να δω* está mal). Va entre *να* y su verbo: *θέλω να το δω*.",
                "tip": "Pensá en *να το δω* como un bloque que no se abre. Lo mismo *θα το δω* y *δεν το είδα*.",
                "more": [
                    "Cuando ponés el nombre adelante para resaltarlo, el pronombre lo repite, igual que en castellano: *Τον Νίκο τον ξέρω* (a Nikos lo conozco), *Τα κλειδιά τα έχω εγώ* (las llaves las tengo yo).",
                    "Con las órdenes («¡tomalo!») el pronombre va detrás del verbo. Se ve en la semana 17.",
                ],
                "q": [
                    q("¿Cómo se dice «No lo conozco» (a él)?", "Δεν τον ξέρω.", ["Δεν τον ξέρω.", "Τον δεν ξέρω.", "Δεν ξέρω τον."],
                      why="El orden es *δεν*, pronombre y verbo: *δεν τον ξέρω*."),
                    q("«Quiero comprarlo» (*το βιβλίο*) es…", "Θέλω να το αγοράσω.", ["Θέλω να το αγοράσω.", "Το θέλω να αγοράσω.", "Θέλω να αγοράσω το."],
                      why="El pronombre va entre *να* y el verbo: *να το αγοράσω*."),
                    q("«Te voy a esperar» es…", "Θα σε περιμένω.", ["Θα σε περιμένω.", "Σε θα περιμένω.", "Θα περιμένω σε."],
                      why="El pronombre va entre *θα* y el verbo: *θα σε περιμένω*."),
                ],
            },
            {
                "h": "Εμένα, εσένα: para resaltar",
                "r": "Los pronombres débiles no se pueden decir solos ni con fuerza. Para resaltar o contrastar («a mí», «a vos») hay formas fuertes: *εμένα* y *εσένα*. Muchas veces van junto con la débil, igual que en castellano «a mí me…»: *Εμένα με ξέρει* (a mí me conoce). Por ahora alcanza con reconocerlas.",
                "table": {"head": ["Débil", "Fuerte", "Ejemplo", "Traducción"], "rows": [
                    ["με", "εμένα", "Εμένα με λένε Νίκο.", "A mí me dicen Nikos (yo me llamo Nikos)."],
                    ["σε", "εσένα", "Εσένα πώς σε λένε;", "¿Y vos cómo te llamás?"],
                    ["τον", "αυτόν", "Αυτόν δεν τον ξέρω.", "A él no lo conozco."],
                    ["την", "αυτή(ν)", "Αυτήν την ξέρω καλά.", "A ella la conozco bien."],
                ]},
                "ex": [
                    ["*Εμένα* με λένε Άννα. *Εσένα*;", "Yo me llamo Anna. ¿Y vos?"],
                    ["*Εσένα* σε αγαπάει, όχι *εμένα*.", "Te quiere a vos, no a mí."],
                    ["*Εμένα* δεν με ρώτησε.", "A mí no me preguntó."],
                    ["Θέλεις καφέ; – Ναι! *Εμένα* μου αρέσει πολύ.", "¿Querés café? – ¡Sí! A mí me gusta mucho."],
                ],
                "warn": "*εγώ* es el que hace la acción y *εμένα*, el que la recibe: como «yo» y «a mí». Con *με λένε* va *εμένα*: *Εμένα με λένε Νίκο*. Decir *Εγώ με λένε* es el mismo error que «yo me dicen».",
                "tip": "*εμένα* y *εσένα* sí se pueden decir solas, como respuesta: *Εσένα;* (¿y a vos?) – *Εμένα;* (¿a mí?).",
                "q": [
                    q("¿Qué significa *Εσένα σε ξέρει*?", "A vos te conoce.", ["A vos te conoce.", "Vos lo conocés.", "A mí me conoce."],
                      why="*σε* es «te», y *εσένα* lo repite para remarcar: el que conoce es otro."),
                    q("Para resaltar «a mí» se dice…", "εμένα", ["εμένα", "εγώ", "με"],
                      why="*εμένα* es el «a mí» que se puede remarcar; *εγώ* es el que hace la acción."),
                ],
            },
            {
                "h": "Αυτός ο άνθρωπος, εκείνη η τσάντα",
                "r": "«Este» es *αυτός, αυτή, αυτό* y «aquel», *εκείνος, εκείνη, εκείνο* (cambian como *καλός, καλή, καλό*). El castellano dice «este hombre», sin artículo. El griego **deja el artículo**: *αυτός ο άνθρωπος*, palabra por palabra «este el hombre». En acusativo cambian los dos: *Ξέρω αυτόν τον άνθρωπο*.",
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["este (sujeto)", "αυτός ο άνθρωπος", "αυτή η τσάντα", "αυτό το πράγμα"],
                    ["este (acusativo)", "αυτόν τον άνθρωπο", "αυτή την τσάντα", "αυτό το πράγμα"],
                    ["aquel (sujeto)", "εκείνος ο άνθρωπος", "εκείνη η τσάντα", "εκείνο το πράγμα"],
                    ["aquel (acusativo)", "εκείνον τον άνθρωπο", "εκείνη την τσάντα", "εκείνο το πράγμα"],
                ]},
                "ex": [
                    ["*Αυτός ο* άνθρωπος είναι φιλόσοφος.", "Este hombre es filósofo."],
                    ["*Εκείνη η* γυναίκα είναι η μητέρα μου.", "Aquella mujer es mi madre."],
                    ["Τι είναι *αυτό το* πράγμα;", "¿Qué es esta cosa?"],
                    ["Θέλω *αυτή την* τσάντα, όχι *εκείνη*.", "Quiero esta cartera, no aquella."],
                    ["Ξέρεις *εκείνον τον* άντρα;", "¿Conocés a aquel hombre?"],
                ],
                "warn": "El error del hispanohablante es comerse el artículo: *αυτός άνθρωπος* no se dice. Van las dos palabras: *αυτός ο άνθρωπος*. Solos, sin nombre detrás, no llevan artículo: *Τι είναι αυτό;*",
                "tip": "*εκείνος* sale de *εκεί* (allá): es el que está allá. Y de *άνθρωπος* vienen «antropología» y «filántropo», el amigo (*φίλος*) de la gente.",
                "more": [
                    "En plural es igual: *αυτοί οι φίλοι*, *εκείνες οι τσάντες*, *αυτά τα κλειδιά*.",
                    "*αυτή την τσάντα* se escribe también *αυτήν την τσάντα*: valen las dos.",
                ],
                "q": [
                    q("«Este libro» es…", "αυτό το βιβλίο", ["αυτό το βιβλίο", "αυτό βιβλίο", "το αυτό βιβλίο"],
                      why="Entre «este» y la cosa va el artículo: *αυτό το βιβλίο*."),
                    q("«Aquella casa» (*το σπίτι*) es…", "εκείνο το σπίτι", ["εκείνο το σπίτι", "εκείνη η σπίτι", "εκείνος το σπίτι"],
                      why="*σπίτι* es neutro: *εκείνο το*, los dos en neutro."),
                    q("Completá: *Βλέπεις ___ άνθρωπο;* (a aquel)", "εκείνον τον", ["εκείνον τον", "εκείνος ο", "εκείνο το"],
                      why="Es al que ves: los dos en acusativo masculino, *εκείνον τον*."),
                ],
            },
            {
                "h": "Ocho aoristos de memoria: βγήκα, μπήκα…",
                "r": "Ocho verbos muy usados tienen un aoristo que no se arma con la regla. Los cuatro de movimiento terminan en *-ηκα*: *βγαίνω* → *βγήκα* (salí), *μπαίνω* → *μπήκα* (entré), *ανεβαίνω* → *ανέβηκα* (subí), *κατεβαίνω* → *κατέβηκα* (bajé). Los otros pierden el *-αίν-* del presente: *μαθαίνω* → *έμαθα*, *καταλαβαίνω* → *κατάλαβα*; y *βάζω* → *έβαλα*, *βρίσκω* → *βρήκα*. Las terminaciones son las de siempre.",
                "table": {"head": ["Presente", "Aoristo (yo)", "Nosotros", "Con να / θα", "Castellano"], "rows": [
                    ["βγαίνω", "βγήκα", "βγήκαμε", "να βγω", "salí"],
                    ["μπαίνω", "μπήκα", "μπήκαμε", "να μπω", "entré"],
                    ["ανεβαίνω", "ανέβηκα", "ανεβήκαμε", "να ανέβω", "subí"],
                    ["κατεβαίνω", "κατέβηκα", "κατεβήκαμε", "να κατέβω", "bajé"],
                    ["βάζω", "έβαλα", "βάλαμε", "να βάλω", "puse"],
                    ["μαθαίνω", "έμαθα", "μάθαμε", "να μάθω", "aprendí; me enteré"],
                    ["καταλαβαίνω", "κατάλαβα", "καταλάβαμε", "να καταλάβω", "entendí"],
                    ["βρίσκω", "βρήκα", "βρήκαμε", "να βρω", "encontré"],
                ]},
                "ex": [
                    ["Χθες το βράδυ *βγήκα* με τους φίλους μου.", "Anoche salí con mis amigos."],
                    ["Η Ελένη *μπήκε* στο δωμάτιο.", "Eleni entró a la habitación."],
                    ["*Ανεβήκαμε* στο λεωφορείο και *κατεβήκαμε* στο λιμάνι.", "Subimos al colectivo y bajamos en el puerto."],
                    ["Πού *έβαλες* τα κλειδιά;", "¿Dónde pusiste las llaves?"],
                    ["Συγγνώμη, δεν *κατάλαβα*. Θέλω να *καταλάβω*!", "Perdón, no entendí. ¡Quiero entender!"],
                ],
                "warn": "*βγήκα* (salí) y *βρήκα* (encontré) se distinguen por una letra, γ o ρ. Y ojo con «salir»: *βγαίνω* es salir de un lugar o salir a pasear (*βγαίνω από το σπίτι*, *βγαίνω με φίλους*); *φεύγω* es irse (*φεύγω για την Κρήτη*).",
                "tip": "Los temas cortos *βγω, μπω, βρω* van como *δω* y *πω*: *βγω, βγεις, βγει, βγούμε, βγείτε, βγουν*. Y fijate en las preposiciones: se entra y se sube *σε* (*μπαίνω στο σπίτι*, *ανεβαίνω στο λεωφορείο*); se sale y se baja *από* (*βγαίνω από το σπίτι*, *κατεβαίνω από το λεωφορείο*).",
                "more": [
                    "*ανεβαίνω* y *κατεβαίνω* son el mismo verbo con dos comienzos: *ανα-* (arriba) y *κατα-* (abajo). El castellano los tiene en «ánodo» y «cátodo», el camino de subida y el de bajada; y el verbo de base, que es «andar», está en «acróbata», el que anda en puntas de pie.",
                    "*έμαθα* es «aprendí» y también «me enteré»: *Το έμαθες;* (¿te enteraste?).",
                ],
                "q": [
                    q("¿Cómo se dice «salí»?", "βγήκα", ["βγήκα", "βρήκα", "μπήκα"],
                      why="*βγήκα* es «salí»; *βρήκα*, con *ρ*, es «encontré» y *μπήκα*, «entré»."),
                    q("«Subimos» (ayer) es…", "ανεβήκαμε", ["ανεβήκαμε", "ανέβηκαν", "ανεβαίνουμε"],
                      why="El acento va en la antepenúltima: *ανε-βή-κα-με*."),
                    q("«Quiero entrar» es *Θέλω να…*", "μπω", ["μπω", "μπήκα", "μπαίνω"],
                      why="Después de *να* va el tema corto, *μπω*; *μπήκα* es «entré»."),
                ],
            },
            {
                "h": "Buscar, perder, encontrar",
                "r": "Los otros seis verbos de la semana son regulares. Fijate en el tema: *ψάχνω* → *έψαξα* (busqué), *κοιτάζω* → *κοίταξα* (miré), *γνωρίζω* → *γνώρισα* (conocí), *αφήνω* → *άφησα* (dejé), *κρατάω* → *κράτησα* (sostuve) y *ξεχνάω* → *ξέχασα* (me olvidé), con *-ασα* y no *-ησα*. Con los pronombres ya podés contar una búsqueda entera: *Το έψαξα παντού. Δεν το βρήκα.*",
                "table": {"head": ["Presente", "Aoristo (yo)", "Con να / θα", "Castellano"], "rows": [
                    ["ψάχνω", "έψαξα", "να ψάξω", "buscar"],
                    ["κοιτάζω", "κοίταξα", "να κοιτάξω", "mirar"],
                    ["γνωρίζω", "γνώρισα", "να γνωρίσω", "conocer"],
                    ["ξεχνάω", "ξέχασα", "να ξεχάσω", "olvidarse de"],
                    ["κρατάω", "κράτησα", "να κρατήσω", "tener en la mano, sostener"],
                    ["αφήνω", "άφησα", "να αφήσω", "dejar"],
                ]},
                "ex": [
                    ["*Ψάχνω* το πορτοφόλι μου. Το *έψαξα* παντού!", "Busco mi billetera. ¡La busqué por todas partes!"],
                    ["Ίσως το *άφησες* στο γραφείο.", "Quizás la dejaste en la oficina."],
                    ["*Ξέχασα* τα γυαλιά μου στο σπίτι.", "Me olvidé los anteojos en casa."],
                    ["Τη Μαρία τη *γνώρισα* πέρσι σε ένα πάρτι.", "A María la conocí el año pasado en una fiesta."],
                    ["Τι *κρατάς*; – Τα κλειδιά σου.", "¿Qué tenés en la mano? – Tus llaves."],
                ],
                "warn": "«Buscar a alguien» y «olvidarse de algo» no llevan preposición en griego: *ψάχνω τον Νίκο*, *ξέχασα τα κλειδιά*. Y hay dos «conocer»: *τον ξέρω* es «lo conozco» (ya sé quién es); *τον γνώρισα* es «lo conocí» (ese día lo vi por primera vez).",
                "tip": "De la raíz de *γνωρίζω* vienen «diagnóstico» y «agnóstico»; de *κόσμος*, «cosmos» y «cosmopolita»; de *αρχή* (principio), «arcaico» y «arqueología»; de *πρώτος*, «protagonista»; de *αριθμός*, «aritmética». Y *φιλόσοφος* es *φίλος* + *σοφός*: el amigo de la sabiduría.",
                "more": [
                    "*ο κόσμος* es «el mundo» y también «la gente»: *Στην αγορά έχει πολύ κόσμο* (en el mercado hay mucha gente).",
                    "*ξεχνάω να* + tema es «olvidarse de» hacer algo: *Ξέχασα να πάρω ψωμί* (me olvidé de comprar pan).",
                ],
                "q": [
                    q("¿Cuál es el aoristo de *ψάχνω* (yo)?", "έψαξα", ["έψαξα", "έψαχνα", "ψάξω"],
                      why="*ψάχνω* hace el aoristo en *-ξ-* y lleva *έ-*: *έψαξα*."),
                    q("«Me olvidé» es…", "ξέχασα", ["ξέχασα", "ξεχνάω", "ξεχάσω"],
                      why="Es pasado: el acento va atrás y termina en *-α*; *ξεχάσω* va con *να* o *θα*."),
                    q("*Τον γνώρισα πέρσι* quiere decir…", "Lo conocí el año pasado.", ["Lo conocí el año pasado.", "Lo conozco desde el año pasado.", "Me conoció el año pasado."],
                      why="En pasado, *γνώρισα* es «conocí», la primera vez; *τον* es «lo»."),
                ],
            },
        ],
    },
    "vocab": [
        ["βγαίνω", "salir", "Το βράδυ βγαίνω με τους φίλους μου."],
        ["μπαίνω", "entrar", "Μπαίνω στο σπίτι και κλείνω την πόρτα."],
        ["ανεβαίνω", "subir", "Ανεβαίνω στο λεωφορείο."],
        ["κατεβαίνω", "bajar", "Κατεβαίνουμε στον σταθμό."],
        ["βάζω", "poner", "Βάζω τα κλειδιά στην τσάντα."],
        ["ψάχνω", "buscar", "Ψάχνω τα γυαλιά μου."],
        ["κοιτάζω", "mirar", "Η γάτα κοιτάζει το ψάρι."],
        ["γνωρίζω", "conocer", "Θέλω να γνωρίσω την αδελφή σου."],
        ["ξεχνάω", "olvidarse de", "Πάντα ξεχνάω το όνομά του."],
        ["κρατάω", "tener en la mano, sostener", "Η Μαρία κρατάει ένα βιβλίο."],
        ["αφήνω", "dejar", "Αφήνω το αυτοκίνητο στο λιμάνι."],
        ["το πορτοφόλι", "la billetera", "Έχασα το πορτοφόλι μου."],
        ["η τσάντα", "la cartera, el bolso", "Η τσάντα είναι στην καρέκλα."],
        ["τα γυαλιά", "los anteojos", "Πού είναι τα γυαλιά μου;"],
        ["το μήνυμα", "el mensaje", "Έγραψα ένα μήνυμα στον Νίκο."],
        ["ο αριθμός", "el número", "Δεν έχω τον αριθμό σου."],
        ["η τσέπη", "el bolsillo", "Το κινητό είναι στην τσέπη μου."],
        ["το πράγμα", "la cosa", "Τι είναι αυτό το πράγμα;"],
        ["ο άνθρωπος", "la persona, el ser humano", "Ο Πέτρος είναι καλός άνθρωπος."],
        ["ο κόσμος", "el mundo; la gente", "Στην αγορά έχει πολύ κόσμο."],
        ["ο φιλόσοφος", "el filósofo", "Ο Σωκράτης ήταν φιλόσοφος."],
        ["η φιλοσοφία", "la filosofía", "Μου αρέσει πολύ η φιλοσοφία."],
        ["η αρχή", "el principio, el comienzo", "Στην αρχή δεν κατάλαβα τίποτα."],
        ["εκείνος", "aquel", "Εκείνος ο άντρας είναι ο πατέρας μου."],
        ["πρώτος", "primero", "Η πρώτη μέρα στη δουλειά ήταν ωραία."],
        ["σοφός", "sabio", "Ο παππούς μου είναι σοφός άνθρωπος."],
        ["παντού", "en todas partes", "Έψαξα παντού."],
        ["ίσως", "quizás", "Ίσως είναι στο γραφείο."],
        ["μόνο", "solo, solamente", "Έχω μόνο πέντε ευρώ."],
        ["εντάξει", "está bien, listo", "Εντάξει, τα λέμε αύριο."],
    ],
    "can": [
        ("Decir «lo veo», «la busqué», «no los encuentro» sin repetir el nombre", [7, 8, 14, 17]),
        ("Poner el pronombre en su lugar con δεν, θα y να", [11, 13, 16, 18]),
        ("Señalar «este» y «aquel» con el artículo", [28, 29, 30]),
        ("Contar que saliste, entraste, buscaste y encontraste algo", [37, 40, 43, 47]),
    ],
    "items": [
        # parte 0 — los pronombres débiles (1-19)
        ch(0, "¿Qué significa?", "Τον ξέρω.", "Lo conozco.", ["Lo conozco.", "La conozco.", "Me conoce."], "*τον* es «lo»: igual al artículo masculino en acusativo. «La conozco» sería *την ξέρω* y «me conoce», *με ξέρει*."),
        ch(0, "Reemplazá el nombre por el pronombre.", "Ξέρω τη Μαρία. → ___ ξέρω.", "Την", ["Την", "Τον", "Το"], "*η Μαρία* es femenino: *την*. Es la misma palabra que el artículo de *τη Μαρία*."),
        ch(0, "Reemplazá el nombre por el pronombre.", "Έχασα το πορτοφόλι μου. → ___ έχασα.", "Το", ["Το", "Την", "Τον"], "En castellano «la billetera» es femenino, pero *το πορτοφόλι* es neutro: *το έχασα*. Manda el género griego."),
        ch(0, "Reemplazá el nombre por el pronombre.", "Ψάχνω τα γυαλιά μου. → ___ ψάχνω.", "Τα", ["Τα", "Τους", "Τις"], "*τα γυαλιά* es neutro plural: *τα*. *τους* es para un masculino plural (*τους φίλους*) y *τις*, para un femenino (*τις φίλες*)."),
        ch(0, "¿Qué significa?", "Μας περιμένουν.", "Nos esperan.", ["Nos esperan.", "Los esperamos.", "Me esperan."], "*μας* delante del verbo es «nos»; el verbo, *περιμένουν*, es «ellos». «Los esperamos» sería *τους περιμένουμε*."),
        li(0, "τσάντα", ["τσάντα", "τσέπη", "τσάι"], "*η τσάντα*: la cartera, el bolso. *η τσέπη* es el bolsillo. Las tres empiezan con τσ, la «ch» de «chau»."),
        cz(0, PRON, "Πού είναι η τσάντα μου; Δεν ___ βλέπω.", "την", note="*η τσάντα* es femenino: *την*. Va entre *δεν* y el verbo. Delante de β se oye también sin ν, *τη βλέπω*: valen las dos."),
        cz(0, PRON, "Ο Κώστας; Ναι, ___ ξέρω καλά.", "τον", note="*ο Κώστας* es masculino: *τον ξέρω*, «lo conozco»."),
        cz(0, PRON, "Τα παιδιά είναι στην πλατεία. ___ βλέπεις;", "Τα", ["τα"], "*τα παιδιά* es neutro: *τα*. El castellano dice «los», pero el griego sigue su propio género."),
        cz(0, PRON, "Οι φίλες μου έρχονται αύριο. ___ περιμένω στον σταθμό.", "Τις", ["τις"], "*οι φίλες* es femenino plural: *τις*, como el artículo de *τις φίλες*."),
        ch(0, "¿Cómo se dice «No lo conozco» (a él)?", "No lo conozco.", "Δεν τον ξέρω.", ["Δεν τον ξέρω.", "Τον δεν ξέρω.", "Δεν ξέρω τον."], "Nada se mete entre el pronombre y el verbo: *δεν* va antes de los dos, y el pronombre no va detrás."),
        ch(0, "Elegí: «Quiero verla» (la película, *η ταινία*).", "Θέλω ___.", "να τη δω", ["να τη δω", "τη να δω", "να δω τη"], "El pronombre va entre *να* y su verbo. No se pega detrás, como en «verla», ni sube delante de *να*."),
        cz(0, "Completá con el pronombre: «voy a comprarlo» (*το εισιτήριο*).", "Θα ___ αγοράσω αύριο.", "το", note="*το εισιτήριο* es neutro: *το*. Con el futuro, el orden es *θα* + pronombre + verbo."),
        tr(0, "No lo veo. (a él)", "Δεν τον βλέπω.", ["Εγώ δεν τον βλέπω.", "Δεν τον βλέπω εγώ.", "Αυτόν δεν τον βλέπω."], "*δεν* + *τον* + verbo. El orden es el del castellano: «no lo veo»."),
        tr(0, "¿Me esperás?", "Με περιμένεις;", ["Εσύ με περιμένεις;", "Θα με περιμένεις;", "Με περιμένεις εσύ;"], "*με* es «me», el mismo de *με λένε*. Y la pregunta termina con «;»."),
        tr(0, "Mañana te voy a ver.", "Αύριο θα σε δω.", ["Θα σε δω αύριο.", "Αύριο εγώ θα σε δω.", "Εγώ θα σε δω αύριο.", "Εγώ αύριο θα σε δω."], "*θα* + *σε* + verbo. *βλέπω* tiene el tema irregular *δω*: *θα σε δω*."),
        ty(0, "Contestá que sí, con el pronombre en lugar de *τα κλειδιά*.", "Έχεις τα κλειδιά;", "Ναι, τα έχω.", ["Τα έχω.", "Ναι, τα έχω εγώ.", "Ναι, εγώ τα έχω.", "Τα έχω εγώ."], "*τα κλειδιά* es neutro plural: *τα έχω*, «las tengo»."),
        fx(0, "Δεν ξέρω τον καλά.", "ξέρω τον", "τον ξέρω", "orden", "El pronombre va delante del verbo, no detrás: *δεν τον ξέρω καλά*."),
        di(0, "Τον ξέρεις; Όχι, δεν τον ξέρω.", ["Τον ξέρεις; Όχι δεν τον ξέρω."], "*τον*, con ο y sin acento; *ξέρεις* con ει al final, la de «vos». La pregunta, con «;»."),
        # parte 1 — εμένα / εσένα; αυτός y εκείνος con artículo (20-32)
        ch(1, "¿Qué significa?", "Εμένα με λένε Άννα. Εσένα;", "Yo me llamo Anna. ¿Y vos?", ["Yo me llamo Anna. ¿Y vos?", "Vos te llamás Anna. ¿Y yo?", "Ella se llama Anna. ¿Y él?"], "*εμένα* resalta a *με* («a mí me dicen») y *εσένα* es «¿y a vos?»."),
        ch(1, "Elegí la forma que resalta: «A mí no me preguntó.»", "___ δεν με ρώτησε.", "Εμένα", ["Εμένα", "Εγώ", "Εσένα"], "El que recibe la acción es *εμένα*, «a mí». *εγώ* es «yo», el que la hace; *εσένα* es «a vos», y no va con *με*."),
        ch(1, "Elegí.", "___ άνθρωπος είναι φιλόσοφος.", "Αυτός ο", ["Αυτός ο", "Αυτός", "Ο αυτός"], "*αυτός* con un nombre lleva el artículo detrás: *αυτός ο άνθρωπος*, «este el hombre»."),
        ch(1, "Elegí.", "___ τσάντα είναι πολύ ακριβή.", "Εκείνη η", ["Εκείνη η", "Εκείνος η", "Εκείνη"], "*η τσάντα* es femenino: *εκείνη*, y con su artículo: *εκείνη η τσάντα*."),
        ch(1, "Elegí: a quién conocés va en acusativo.", "Ξέρεις ___ άντρα;", "εκείνον τον", ["εκείνον τον", "εκείνος ο", "εκείνο το"], "Después del verbo, el acusativo: cambian *εκείνος* y el artículo, *εκείνον τον άντρα*. *εκείνο το* es neutro."),
        li(1, "εκείνος", ["εκείνος", "εκείνη", "εκείνο"], "*εκείνος*, con -ος: masculino. *εκείνη* es femenino y *εκείνο*, neutro."),
        cz(1, "Completá con *εκείνος* en la forma que corresponde.", "___ το σπίτι είναι πολύ μεγάλο.", "Εκείνο", ["εκείνο"], "*το σπίτι* es neutro: *εκείνο το σπίτι*. En castellano «casa» es femenino, pero manda el griego."),
        cz(1, "Completá con *αυτός* en acusativo.", "Θέλω ___ τον χάρτη.", "αυτόν", note="*τον χάρτη* está en acusativo, y *αυτός* lo sigue: *αυτόν τον χάρτη*, con ν final."),
        tr(1, "Este libro es bueno.", "Αυτό το βιβλίο είναι καλό.", ["Το βιβλίο αυτό είναι καλό.", "Είναι καλό αυτό το βιβλίο."], "*το βιβλίο* es neutro: *αυτό*, y el artículo no se va: *αυτό το βιβλίο*."),
        tr(1, "Aquella mujer es mi madre.", "Εκείνη η γυναίκα είναι η μητέρα μου.", ["Εκείνη η γυναίκα είναι η μαμά μου.", "Η γυναίκα εκείνη είναι η μητέρα μου.", "Εκείνη η γυναίκα είναι μητέρα μου."], "*εκείνη η γυναίκα*: «aquella» + artículo + nombre. Y *η μητέρα μου* también lleva su artículo."),
        tr(1, "Quiero esta cartera.", "Θέλω αυτή την τσάντα.", ["Θέλω αυτήν την τσάντα.", "Εγώ θέλω αυτή την τσάντα.", "Εγώ θέλω αυτήν την τσάντα.", "Αυτή την τσάντα θέλω.", "Αυτήν την τσάντα θέλω.", "Θέλω την τσάντα αυτή."], "Lo que querés va en acusativo: *αυτή την τσάντα*. Delante de τσ el artículo conserva la ν."),
        fx(1, "Εκείνος άνθρωπος είναι ο πατέρας μου.", "Εκείνος άνθρωπος", "Εκείνος ο άνθρωπος", "articulo", "Falta el artículo: en griego «aquel hombre» es *εκείνος ο άνθρωπος*."),
        di(1, "Αυτός ο άνθρωπος είναι σοφός.", note="*αυτός* con αυ, que acá suena «af»; *άνθρωπος* con θ y con ω en el medio; *σοφός* con ο."),
        # parte 2 — entrar, salir, buscar y encontrar (33-50)
        ch(2, "¿De qué verbo es?", "βγήκα", "βγαίνω (salir)", ["βγαίνω (salir)", "βρίσκω (encontrar)", "βάζω (poner)"], "*βγαίνω* → *βγήκα* (salí). El aoristo de *βρίσκω* es *βρήκα*, con ρ, y el de *βάζω*, *έβαλα*."),
        ch(2, "Elegí la forma que va con *να*.", "Θέλω να ___ από το σπίτι. (βγαίνω)", "βγω", ["βγω", "βγήκα", "βγαίνει"], "Con *να* va el tema: *βγαίνω* → *να βγω*. *βγήκα* es el aoristo, «salí»; *βγαίνει* es «él sale»."),
        ch(2, "Elegí el aoristo.", "Πού ___ τα γυαλιά μου; Δεν τα βρίσκω. (βάζω, εγώ)", "έβαλα", ["έβαλα", "έβαλε", "βάλω"], "*βάζω* → *έβαλα*, con λ: irregular. *βάλω* es el tema, y necesita *να* o *θα*."),
        li(2, "βγήκα", ["βγήκα", "βρήκα", "μπήκα"], "*βγήκα* «vyíka»: salí. *βρήκα* es «encontré» y *μπήκα*, «entré»."),
        cz(2, AOR, "Χθες το βράδυ ___ με τους φίλους μου. (βγαίνω, εγώ)", "βγήκα", note="*βγαίνω* → *βγήκα*: de memoria, con η."),
        cz(2, AOR, "Η Ελένη ___ στο δωμάτιο και έκλεισε την πόρτα. (μπαίνω)", "μπήκε", note="*μπαίνω* → *μπήκα*; «ella»: *μπήκε*. Se entra *σε*: *στο δωμάτιο*."),
        cz(2, AOR, "___ από το λεωφορείο στην πλατεία. (κατεβαίνω, εμείς)", "Κατεβήκαμε", ["κατεβήκαμε"], "*κατέβηκα*, pero en «nosotros» hay una sílaba más y el acento queda en la antepenúltima: *κατεβήκαμε*."),
        cz(2, AOR, "Έψαξα παντού, αλλά δεν ___ το πορτοφόλι μου. (βρίσκω, εγώ)", "βρήκα", note="*βρίσκω* → *βρήκα*, con ρ: encontré."),
        cz(2, "Completá con el tema (la forma que va con *να*).", "Δεν μπορώ να ___ τα κλειδιά μου. (βρίσκω, εγώ)", "βρω", note="*βρίσκω* → *να βρω*: una sola sílaba, sin acento, como *να δω* y *να πω*."),
        cz(2, AOR, "Συγγνώμη, δεν ___. (καταλαβαίνω, εγώ)", "κατάλαβα", note="*καταλαβαίνω* pierde el *-αίν-*: *κατάλαβα*, con el acento en la antepenúltima."),
        tr(2, "Perdí mi billetera. La busqué en todas partes.", "Έχασα το πορτοφόλι μου. Το έψαξα παντού.", ["Έχασα το πορτοφόλι μου. Έψαξα παντού.", "Έχασα το πορτοφόλι μου. Παντού το έψαξα.", "Έχασα το πορτοφόλι μου, το έψαξα παντού.", "Εγώ έχασα το πορτοφόλι μου. Το έψαξα παντού."], "*το πορτοφόλι* es neutro: «la busqué» es *το έψαξα*. *ψάχνω* → *έψαξα*, con ξ."),
        tr(2, "¿Dónde pusiste las llaves?", "Πού έβαλες τα κλειδιά;", ["Πού τα έβαλες τα κλειδιά;", "Τα κλειδιά πού τα έβαλες;", "Εσύ πού έβαλες τα κλειδιά;", "Πού έβαλες εσύ τα κλειδιά;"], "*βάζω* → *έβαλα*; «vos»: *έβαλες*. *πού* de pregunta lleva acento."),
        tr(2, "La conocí el año pasado. (a María)", "Τη γνώρισα πέρσι.", ["Πέρσι τη γνώρισα.", "Τη Μαρία τη γνώρισα πέρσι.", "Εγώ τη γνώρισα πέρσι."], "«Conocí» (por primera vez) es *γνώρισα*, no una forma de *ξέρω*. El pronombre, delante: *τη γνώρισα* (o *την γνώρισα*)."),
        tr(2, "Me olvidé los anteojos en la oficina.", "Ξέχασα τα γυαλιά μου στο γραφείο.", ["Ξέχασα τα γυαλιά στο γραφείο.", "Στο γραφείο ξέχασα τα γυαλιά μου.", "Εγώ ξέχασα τα γυαλιά μου στο γραφείο.", "Τα γυαλιά μου τα ξέχασα στο γραφείο."], "*ξεχνάω* → *ξέχασα*, con *-ασα*. Va sin «me» y sin preposición: *ξέχασα τα γυαλιά*."),
        ty(2, "Pasá a ayer: cambiá *σήμερα* por *χθες* y poné el verbo en aoristo.", "Σήμερα βγαίνω νωρίς από τη δουλειά.", "Χθες βγήκα νωρίς από τη δουλειά.", ["Χθες βγήκα από τη δουλειά νωρίς.", "Χθες εγώ βγήκα νωρίς από τη δουλειά."], "*βγαίνω* → *βγήκα*. Se sale *από*: *από τη δουλειά*."),
        ty(2, "Contestá que sí, con el pronombre en lugar de *το κινητό*.", "Βρήκες το κινητό σου;", "Ναι, το βρήκα.", ["Το βρήκα.", "Ναι, το βρήκα εγώ.", "Ναι, εγώ το βρήκα."], "*το κινητό* es neutro: *το βρήκα*, «lo encontré»."),
        fx(2, "Χθες ανέβηκαμε στο λεωφορείο.", "ανέβηκαμε", "ανεβήκαμε", "tilde", "El acento no puede ir más atrás de la antepenúltima: *ανέβηκα*, pero *ανεβήκαμε*."),
        di(2, "Έψαξα παντού και το βρήκα στην τσέπη μου.", note="*έψαξα* con ψ y ξ; *βρήκα* con η; *τσέπη* termina en η, y *στην* conserva la ν delante de τσ."),
    ],
    "lecturas": [
        {
            "emoji": "💧",
            "title": "Ο Θαλής από τη Μίλητο",
            "tema": "filosofía",
            "grammar": "el aoristo y los pronombres τον, την, το, τα delante del verbo",
            "text": """
Η Μίλητος είναι σήμερα στην Τουρκία. Πριν από 2.600 χρόνια ήταν μια μεγάλη ελληνική πόλη με λιμάνι. Από εκεί ήταν ο Θαλής. Πολλοί λένε ότι είναι ο πρώτος φιλόσοφος.

Ο Θαλής κοίταξε τον κόσμο και έκανε μια ερώτηση: από πού έρχονται όλα τα πράγματα; Ποια είναι η αρχή; Την απάντηση δεν την έψαξε στους θεούς: την έψαξε μέσα στον κόσμο. Και είπε: η αρχή είναι το νερό. Ο Θαλής δεν έγραψε βιβλία, ή δεν τα βρήκαμε ποτέ. Την ιδέα του την ξέρουμε από τον Αριστοτέλη.

Ο Ηρόδοτος γράφει ότι οι Λυδοί και οι Μήδοι είχαν πόλεμο. Ξαφνικά η μέρα έγινε νύχτα (οι αστρονόμοι λένε ότι ήταν το 585 π.Χ.). Οι στρατιώτες κοίταξαν τον ουρανό, άφησαν τα όπλα και έκαναν ειρήνη. Λέει ότι ο Θαλής το είπε πριν. Σήμερα πολλοί δεν το πιστεύουν.

Ο Πλάτων γράφει μια ιστορία, ίσως όχι αληθινή. Ένα βράδυ ο Θαλής περπατάει και κοιτάζει τα αστέρια. Δεν βλέπει ένα πηγάδι και πέφτει μέσα. Μια γυναίκα τον βλέπει και γελάει: θέλει να καταλάβει τον ουρανό και δεν βλέπει τα πόδια του! Ο Πλάτων λέει ότι ο κόσμος γελάει έτσι με όλους τους φιλοσόφους.
""",
            "gloss": {
                "ελληνική": "griega", "πολλοί": "muchos", "ότι": "que", "ερώτηση": "pregunta",
                "όλα": "todas", "πράγματα": "cosas (plural de το πράγμα)", "ποια": "cuál",
                "απάντηση": "respuesta", "θεούς": "dioses (ο θεός)", "μέσα": "adentro; μέσα σε: dentro de",
                "π.χ": "a. C. (προ Χριστού, antes de Cristo)",
                "πόλεμο": "guerra (ο πόλεμος)", "έγινε": "se hizo, se volvió", "νύχτα": "noche",
                "στρατιώτες": "soldados", "ουρανό": "cielo (ο ουρανός)", "όπλα": "armas",
                "ειρήνη": "paz", "πιστεύουν": "creen", "ιστορία": "historia", "αληθινή": "verdadera",
                "αστέρια": "estrellas", "πηγάδι": "pozo", "πέφτει": "se cae", "γελάει": "se ríe",
                "έτσι": "así", "όλους": "todos", "αστρονόμοι": "astrónomos",
            },
            "questions": [
                ["¿Por qué dejaron de pelear los dos ejércitos?", ["porque el día se hizo noche", "porque Tales habló con ellos", "porque se quedaron sin agua"], "porque el día se hizo noche"],
                ["¿Por qué conocemos hoy la idea de Tales?", ["porque la cuenta Aristóteles", "porque tenemos sus libros", "porque la escribió Heródoto"], "porque la cuenta Aristóteles"],
                ["Según la historia que cuenta Platón, ¿de qué se ríe la mujer?", ["de que Tales mira el cielo y no ve dónde pisa", "de que Tales no sabe nadar", "de que Tales le tiene miedo a la noche"], "de que Tales mira el cielo y no ve dónde pisa"],
            ],
            "vf": [
                ["Ο Θαλής είπε ότι η αρχή είναι το νερό.", "σωστό"],
                ["Η Μίλητος είναι σήμερα στην Ελλάδα.", "λάθος"],
                ["Ο Θαλής είχε τρία παιδιά.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en aoristo, lo que pasó y terminó (ήταν, είχαν y έγινε no cuentan)",
                     "targets": ["κοίταξε", "έκανε", "έψαξε", "είπε", "έγραψε", "βρήκαμε", "κοίταξαν", "άφησαν", "έκαναν"]},
        },
        {
            "emoji": "📱",
            "title": "Έχασα το κινητό μου",
            "tema": "vida",
            "grammar": "los pronombres το, τα, με, σε, την y los aoristos de la semana",
            "text": """
Χθες το βράδυ βγήκα με τη Μαρία. Ανεβήκαμε στο λεωφορείο και κατεβήκαμε στην πλατεία. Φάγαμε σε μια ταβέρνα και γύρισα στο σπίτι πολύ αργά.

Σήμερα το πρωί ψάχνω το κινητό μου και δεν το βρίσκω. Το έψαξα στην τσάντα: τίποτα. Κοίταξα στις τσέπες μου: βρήκα το πορτοφόλι και δύο κλειδιά, αλλά όχι το κινητό. Πού το έβαλα; Ίσως το άφησα στην ταβέρνα. Ίσως το ξέχασα στο λεωφορείο!

Η αδελφή μου μπήκε στο σπίτι.

— Τι ψάχνεις;

— Το κινητό μου. Μπορείς να με πάρεις τηλέφωνο;

— Εντάξει, σε παίρνω τώρα.

Ακούσαμε κάτι μακριά. Πήγα στο δωμάτιό μου και το βρήκα: ήταν κάτω από το κρεβάτι, δίπλα στα γυαλιά μου.

Είχα ένα μήνυμα από τη Μαρία: «Έφτασες καλά; Εγώ δεν βρίσκω τα κλειδιά μου. Μήπως τα είδες;» Κοίταξα τα δύο κλειδιά. Δεν τα ξέρω: δεν είναι τα κλειδιά μου! Την πήρα αμέσως τηλέφωνο: «Μαρία, τα έχω εγώ!»
""",
            "gloss": {
                "μια": "una (como μία)", "τσέπες": "bolsillos (plural de η τσέπη)",
                "τηλέφωνο": "teléfono; παίρνω τηλέφωνο: llamar por teléfono",
                "πάρεις": "tema de παίρνω: να με πάρεις τηλέφωνο, que me llames",
                "κάτω": "abajo; κάτω από: debajo de", "δίπλα": "al lado",
                "μήπως": "¿por casualidad…?, ¿no será que…?", "αμέσως": "enseguida",
                "δωμάτιό": "habitación (το δωμάτιο; con μου suma un segundo acento)",
            },
            "questions": [
                ["¿Dónde estaba el celular?", ["debajo de la cama", "en la taberna", "en el colectivo"], "debajo de la cama"],
                ["¿Cómo lo encontró?", ["la hermana lo llamó y lo oyeron sonar", "María se lo llevó a la casa", "lo vio al lado de la billetera"], "la hermana lo llamó y lo oyeron sonar"],
                ["Además de las llaves, ¿qué tenía en los bolsillos?", ["la billetera", "los anteojos", "el boleto del colectivo"], "la billetera"],
            ],
            "vf": [
                ["Το κινητό ήταν κάτω από το κρεβάτι.", "σωστό"],
                ["Το κινητό ήταν στην ταβέρνα.", "λάθος"],
                ["Η Μαρία μένει κοντά στην πλατεία.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los aoristos de los verbos nuevos de esta semana",
                     "targets": ["βγήκα", "ανεβήκαμε", "κατεβήκαμε", "έψαξα", "κοίταξα", "έβαλα", "άφησα", "ξέχασα", "μπήκε"]},
        },
    ],
}
