# -*- coding: utf-8 -*-
"""Semana 40 — Εν πάση περιπτώσει.  El registro culto: lo que queda de la katharévousa
(εν τω μεταξύ, εν πάση περιπτώσει, εκ των υστέρων, εν λόγω), el genitivo culto (της πόλεως),
las preposiciones cultas (κατά, υπέρ, εναντίον, προς, λόγω, μέσω, βάσει), ο οποίος / του οποίου
y los participios cultos (ο υπάρχων, τα ισχύοντα, ο εργαζόμενος, ο ενδιαφερόμενος)."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

EXP = "Completá con la expresión culta."
GEN = "Completá con el genitivo culto (-εως)."
OP = "Completá con ο οποίος en la forma que va."

WEEK = {
    "week": 40,
    "title": "Εν πάση περιπτώσει",
    "level": "B2",
    "focus": "El castellano formal guarda latín congelado («a posteriori», «grosso modo»); el griego formal guarda griego antiguo y katharévousa. Esta semana: las expresiones fijas (εν τω μεταξύ, εν πάση περιπτώσει, εκ των υστέρων, εν λόγω), el genitivo culto (της πόλεως), las preposiciones cultas con genitivo (υπέρ, κατά, εναντίον, λόγω, μέσω, βάσει) y προς, ο οποίος para escribir, y los participios cultos (ο ισχύων νόμος, οι εργαζόμενοι).",
    "fare": "Leer carteles, avisos, documentos y diarios escritos en registro formal, escribir una frase formal sin que suene a traducción, y leer la historia de Kapodistrias, el primer gobernador, y de la pelea de dos siglos entre la katharévousa y la demótica.",
    "tema": "El registro culto: expresiones fijas con εν, εκ, εξ (εν τω μεταξύ, εν πάση περιπτώσει, εκ των υστέρων, εν μέρει, εξαρχής, εφεξής, εν λόγω, δεδομένου ότι), el genitivo culto en -εως (της πόλεως, εκ φύσεως, πρώτης τάξεως), κατά, υπέρ, εναντίον, λόγω, μέσω, βάσει + genitivo, προς + acusativo, ο οποίος / του οποίου, el participio activo (ο υπάρχων, τα ισχύοντα, ενδιαφέρων) y el pasivo en -όμενος / -ούμενος (ο εργαζόμενος, ο ενδιαφερόμενος); Kapodistrias y la cuestión de la lengua",
    "keys": [
        "Las expresiones cultas no se declinan ni se tocan: *εν τω μεταξύ* (mientras tanto), *εν πάση περιπτώσει* (en todo caso), *εκ των υστέρων* (después de los hechos), *ο εν λόγω υπάλληλος* (el empleado en cuestión).",
        "El genitivo culto de los femeninos en -η es -εως, con ω: *της πόλεως, της καταστάσεως, εκ φύσεως*. En la charla, *της πόλης*.",
        "*υπέρ, εναντίον, λόγω, μέσω, βάσει* van con **genitivo**: *υπέρ της πρότασης, λόγω της απεργίας*. *προς* va con acusativo: *προς τη θάλασσα*.",
        "*κατά* cambia con el caso: *κατά του νόμου* es «contra la ley», *κατά τον νόμο* es «según la ley».",
        "*ο οποίος* concuerda con la palabra a la que se refiere: *η πόλη στην οποία γεννήθηκα*. «Cuyo» es *του οποίου / της οποίας*, que concuerda con el dueño, no con lo poseído.",
        "Participio activo: *ο ισχύων νόμος, η υπάρχουσα κατάσταση, ένα ενδιαφέρον βιβλίο*. Pasivo: *ο εργαζόμενος, οι ενδιαφερόμενοι*, con el acento fijo en -όμενος / -ούμενος.",
    ],
    "lesson": {
        "intro": "En castellano decís «a posteriori», «grosso modo» o «per cápita» sin saber latín: son pedazos de una lengua vieja que quedaron congelados en la nueva. El griego tiene lo mismo, y en cantidad, porque durante más de un siglo el Estado escribió en *καθαρεύουσα*, una lengua «purificada» que imitaba al griego antiguo. En 1976 la lengua oficial pasó a ser la *δημοτική*, la de la gente, pero los diarios, las leyes, los carteles y los documentos siguen llenos de restos de la katharévousa. Esta semana aprendés a reconocerlos y a usar los más comunes: las expresiones fijas, el genitivo culto, las preposiciones que piden genitivo, *ο οποίος* y los participios cultos. La buena noticia: mucho de esto el castellano ya lo tiene, porque viene de la misma fuente.",
        "parts": [
            {"h": "Εν τω μεταξύ: las expresiones fijas y el genitivo culto", "blocks": [0, 1]},
            {"h": "Υπέρ ή κατά: las preposiciones cultas y ο οποίος", "blocks": [2, 3, 4]},
            {"h": "Ο ισχύων νόμος, οι εργαζόμενοι: los participios cultos", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Εν τω μεταξύ, εν πάση περιπτώσει: las expresiones fijas",
                "r": "Son pedazos de griego antiguo que quedaron enteros, como nuestro «a priori»: ***εν τω μεταξύ***, mientras tanto; ***εν πάση περιπτώσει***, en todo caso. *Εν* es «en», y *εκ* o *εξ*, «de».",
                "table": {"head": ["Expresión culta", "Castellano", "De todos los días"], "rows": [
                    ["εν τω μεταξύ", "mientras tanto", "στο μεταξύ"],
                    ["εν πάση περιπτώσει", "en todo caso", "σε κάθε περίπτωση"],
                    ["εκ των υστέρων", "después de los hechos, a posteriori", "μετά, αργότερα"],
                    ["εν μέρει", "en parte", "κατά ένα μέρος"],
                    ["εξαρχής", "desde el principio", "από την αρχή"],
                    ["εφεξής", "en adelante", "στο εξής"],
                    ["ο εν λόγω…", "el … en cuestión", "αυτός ο…"],
                    ["δεδομένου ότι", "dado que", "αφού, επειδή"],
                ]},
                "ex": [
                    ["*Εν τω μεταξύ* ο Νίκος είχε φύγει.", "Mientras tanto, Nikos ya se había ido."],
                    ["*Εν πάση περιπτώσει*, θα σας ενημερώσουμε αύριο.", "En todo caso, les avisamos mañana."],
                    ["*Εκ των υστέρων* καταλάβαμε το λάθος μας.", "Después de los hechos entendimos nuestro error."],
                    ["Ο *εν λόγω* υπάλληλος δεν εργάζεται πια εδώ.", "El empleado en cuestión ya no trabaja acá."],
                    ["*Δεδομένου ότι* το κατάστημα είναι κλειστό, θα έρθουμε αύριο.", "Dado que el local está cerrado, venimos mañana."],
                ],
                "warn": ("No se arman ni se corrigen con las reglas del griego de hoy: se aprenden enteras. *Εν "
    "τω μεταξύ* se oye mucho al hablar, y también *στο μεταξύ*."),
                "tip": "Ya usabas una: *εντάξει* es *εν τάξει*, «en orden».",
                "q": [
                    q("«En todo caso» es…", "εν πάση περιπτώσει", ["εν πάση περιπτώσει", "εν τω μεταξύ", "εκ των υστέρων"],
                      why="*περίπτωση* es «caso»; *εν τω μεταξύ* es «mientras tanto» y *εκ των υστέρων*, «después»."),
                    q("«El documento en cuestión» es…", "το εν λόγω έγγραφο", ["το εν λόγω έγγραφο", "το λόγω έγγραφο", "το έγγραφο εν μέρει"],
                      why="*εν λόγω* no se separa y va adelante, como un adjetivo."),
                    q("*εντάξει* viene de…", "εν τάξει, «en orden»", ["εν τάξει, «en orden»", "εν τω μεταξύ, «mientras tanto»", "εκ των υστέρων, «después»"],
                      why="*Εν τάξει* era «en orden», y de tanto decirlo se pegó en una palabra: está bien."),
                ],
            },
            {
                "h": "Της πόλεως: el genitivo culto",
                "r": ("En carteles y papeles vas a leer *της πόλ**εως*** en lugar de *της πόλης*. Es lo mismo, "
    "en la forma antigua. Lo hacen las que tienen plural en *-εις*: *της κυβερνήσ**εως***. "
    "Aparte, *Ελλάδα* tiene su propia forma antigua: *της Ελλάδ**ος***."),
                "table": {"head": ["Nominativo", "Genitivo de todos los días", "Genitivo culto", "Dónde lo ves"], "rows": [
                    ["η πόλη", "της πόλης", "της πόλεως", "οι κάτοικοι της πόλεως"],
                    ["η κατάσταση", "της κατάστασης", "της καταστάσεως", "λόγω της καταστάσεως"],
                    ["η απόφαση", "της απόφασης", "της αποφάσεως", "βάσει της αποφάσεως"],
                    ["η φύση", "της φύσης", "της φύσεως", "εκ φύσεως"],
                    ["η τάξη", "της τάξης", "της τάξεως", "ξενοδοχείο πρώτης τάξεως"],
                    ["η Ελλάδα", "της Ελλάδας", "της Ελλάδος", "Τράπεζα της Ελλάδος"],
                ]},
                "ex": [
                    ["Οι κάτοικοι *της πόλεως* ψήφισαν υπέρ της πρότασης.", "Los habitantes de la ciudad votaron a favor de la propuesta."],
                    ["Ο άνθρωπος είναι *εκ φύσεως* πολιτικό ζώο.", "El ser humano es por naturaleza un animal político."],
                    ["Μείναμε σε ένα ξενοδοχείο *πρώτης τάξεως*.", "Paramos en un hotel de primera categoría."],
                    ["Η εικόνα *της καταστάσεως* δεν είναι καλή.", "El panorama de la situación no es bueno."],
                    ["Η *Τράπεζα της Ελλάδος* ιδρύθηκε το 1927.", "El Banco de Grecia se fundó en 1927."],
                ],
                "warn": "Se escribe con *ω*. Y en una charla suena a discurso.",
                "q": [
                    q("El genitivo culto de *η πόλη* es…", "της πόλεως", ["της πόλεως", "της πόλεις", "της πόλις"],
                      why="El culto es *-εως*, con *ω* y la fuerza en la antepenúltima: *πόλεως*."),
                    q("*εκ φύσεως* quiere decir…", "por naturaleza", ["por naturaleza", "fuera de la ciudad", "desde el principio"],
                      why="*φύσις* es la naturaleza, la de «física», y *εκ*, «de, por»."),
                ],
            },
            {
                "h": "Υπέρ ή κατά: a favor y en contra",
                "r": "***Υπέρ*** es a favor, y ***εναντίον***, en contra. Las dos llevan la forma de «del»: *υπέρ **της** πρότασης*, *εναντίον **του** νόμου*.",
                "p": ["*Κατά* hace dos cosas, y te avisa el artículo. *Κατά **του** νόμου*, contra la ley. *Κατά **τον** νόμο*, según la ley."],
                "table": {"head": ["Preposición", "Caso", "Castellano", "Ejemplo"], "rows": [
                    ["υπέρ", "genitivo", "a favor de", "υπέρ της πρότασης"],
                    ["εναντίον", "genitivo", "en contra de", "εναντίον του νόμου, εναντίον μου"],
                    ["κατά", "genitivo", "contra", "κατά της μεταρρύθμισης"],
                    ["κατά", "acusativo", "según", "κατά τον Αριστοτέλη, κατά τη γνώμη μου"],
                    ["κατά", "acusativo", "durante", "κατά τον πόλεμο"],
                ]},
                "ex": [
                    ["Ψήφισα *υπέρ της* πρότασης.", "Voté a favor de la propuesta."],
                    ["Οι εργαζόμενοι είναι *κατά της* μεταρρύθμισης.", "Los trabajadores están en contra de la reforma."],
                    ["*Κατά τον* Αριστοτέλη, ο άνθρωπος είναι πολιτικό ζώο.", "Según Aristóteles, el ser humano es un animal político."],
                    ["*Κατά τον* πόλεμο η οικογένειά του έμενε στο εξωτερικό.", "Durante la guerra su familia vivía en el exterior."],
                    ["Στη συνέλευση όλοι ήταν *εναντίον του*.", "En la asamblea todos estaban en contra de él."],
                ],
                "q": [
                    q("«Contra la ley» es…", "κατά του νόμου", ["κατά του νόμου", "κατά τον νόμο", "υπέρ του νόμου"],
                      why="Con genitivo, *κατά* es «contra»; con acusativo, *κατά τον νόμο*, es «según»."),
                    q("«A favor de la propuesta» es…", "υπέρ της πρότασης", ["υπέρ της πρότασης", "υπέρ την πρόταση", "υπέρ για την πρόταση"],
                      why="*Υπέρ* lleva genitivo, como nuestro «a favor de»: *της πρότασης*, y nada en el medio."),
                ],
            },
            {
                "h": "Λόγω, μέσω, βάσει, προς",
                "r": ("Tres palabras más llevan detrás la forma de «del», como *υπέρ*. ***Λόγω** της απεργίας* "
    "es «debido a la huelga». ***Μέσω** του υπουργείου* es «por medio del ministerio». "
    "***Βάσει** του νόμου* es «según la ley»."),
  "p": ["*Μέσω* sirve también para un viaje: ***μέσω** Αθήνας* es «vía Atenas».",
    ("*Προς*, hacia, es distinta. Lleva la forma de *τον* y *την*: *περπατάμε **προς τη** "
     "θάλασσα*, caminamos hacia el mar.")],
                "table": {"head": ["Preposición", "Caso", "Castellano", "Ejemplo", "De todos los días"], "rows": [
                    ["λόγω", "genitivo", "debido a", "λόγω της απεργίας", "εξαιτίας, γιατί…"],
                    ["μέσω", "genitivo", "por medio de, vía", "μέσω Αθήνας", "από"],
                    ["βάσει", "genitivo", "sobre la base de", "βάσει του νόμου", "σύμφωνα με"],
                    ["προς", "acusativo", "hacia; a, para con", "προς τη θάλασσα", "se usa igual"],
                ]},
                "ex": [
                    ["Το σχολείο έκλεισε *λόγω της* απεργίας.", "La escuela cerró debido a la huelga."],
                    ["Η πτήση άργησε *λόγω* καιρού.", "El vuelo se demoró por el tiempo."],
                    ["Πήγαμε στη Ρώμη *μέσω* Αθήνας.", "Fuimos a Roma vía Atenas."],
                    ["*Βάσει του* νόμου, το κατάστημα πρέπει να κλείνει στις εννέα.", "Según la ley, el local tiene que cerrar a las nueve."],
                    ["Περπατούσαμε αργά *προς τη* θάλασσα.", "Caminábamos despacio hacia el mar."],
                ],
                "warn": "*Λόγω*, con *ω*, es «debido a». *Ο λόγος*, con su artículo, es la razón o el discurso.",
                "q": [
                    q("«Vía Atenas» es…", "μέσω Αθήνας", ["μέσω Αθήνας", "λόγω Αθήνας", "προς Αθήνας"],
                      why="*μέσω* es «a través de», y pide genitivo: *Αθήνας*."),
                    q("«Debido a la huelga» es…", "λόγω της απεργίας", ["λόγω της απεργίας", "λόγω την απεργία", "λόγω στην απεργία"],
                      why="*Λόγω* lleva genitivo y nada en el medio: *της απεργίας*."),
                    q("¿Qué preposición va con acusativo?", "προς", ["προς", "μέσω", "βάσει"],
                      why="*μέσω* y *βάσει* piden genitivo: *μέσω Αθήνας*, *βάσει του νόμου*."),
                ],
            },
            {
                "h": "Ο οποίος, του οποίου: «el cual» y «cuyo»",
                "r": "*Ο οποίος* es «el cual», y se usa al escribir, sobre todo detrás de *με*, *σε* y *για*: *ο φίλος **με τον οποίο** δουλεύω*, el amigo con el que trabajo.",
                "p": ["«Cuyo» es *του οποίου* o *της οποίας*, y copia al dueño: *η γυναίκα, ο γιος **της οποίας**…*, la mujer cuyo hijo."],
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["Nominativo", "ο οποίος / οι οποίοι", "η οποία / οι οποίες", "το οποίο / τα οποία"],
                    ["Genitivo", "του οποίου / των οποίων", "της οποίας / των οποίων", "του οποίου / των οποίων"],
                    ["Acusativo", "τον οποίο / τους οποίους", "την οποία / τις οποίες", "το οποίο / τα οποία"],
                ]},
                "ex": [
                    ["Ο φίλος *με τον οποίο* δουλεύω είναι από την Κρήτη.", "El amigo con el cual trabajo es de Creta."],
                    ["Η πόλη *στην οποία* γεννήθηκα είναι μικρή.", "La ciudad en la cual nací es chica."],
                    ["Το ζήτημα *για το οποίο* μιλάμε είναι σοβαρό.", "El asunto del cual hablamos es serio."],
                    ["Ο συγγραφέας, το βιβλίο *του οποίου* διάβασα, ζει στην Αθήνα.", "El escritor, cuyo libro leí, vive en Atenas."],
                    ["Η γυναίκα, ο γιος *της οποίας* είναι γιατρός, μένει δίπλα μας.", "La mujer, cuyo hijo es médico, vive al lado nuestro."],
                ],
                "warn": "Nosotros miramos lo que se tiene, «cuy**a** casa». El griego mira de quién es.",
                "tip": "Al hablar, *που*.",
                "more": ["El orden *του οποίου το βιβλίο* (con el «cuyo» antes de lo poseído) también existe: *ο συγγραφέας, του οποίου το βιβλίο διάβασα…*. Los dos órdenes son correctos; el de la tabla es el más común al escribir."],
                "q": [
                    q("«La ciudad en la cual nací» es *η πόλη στην ___ γεννήθηκα*.", "οποία", ["οποία", "οποίο", "οποίας"],
                      why="*πόλη* es femenina: *στην οποία*, los dos en acusativo."),
                    q("«La mujer, cuyo hijo es médico» es *η γυναίκα, ο γιος ___ είναι γιατρός*.", "της οποίας", ["της οποίας", "του οποίου", "ο οποίος"],
                      why="La dueña es la mujer: *της οποίας*; *του οποίου* sería de un varón."),
                ],
            },
            {
                "h": "Ο ισχύων νόμος: el participio activo",
                "r": ("«La ley que rige» es «la ley vige**nte**». Ese final nuestro cambia en griego con la "
    "palabra que acompaña. Con *ο* es *-ων*: *ο ισχύ**ων** νόμος*, la ley vigente. Con *η* "
    "es *-ουσα*: *μια ενδιαφέρ**ουσα** ιδέα*, una idea interesante."),
  "p": [("Con *το* es *-ον*, a veces con la fuerza ahí: *ένα ενδιαφέρ**ον** βιβλίο*, un libro "
     "interesante; *το παρ**όν** έγγραφο*, el presente documento."),
    "Solos, *το παρόν* es el presente y *το παρελθόν*, el pasado. «Del pasado» es *του παρελθ**όντος***."],
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["Nominativo", "ο υπάρχων", "η υπάρχουσα", "το υπάρχον"],
                    ["Genitivo", "του υπάρχοντος", "της υπάρχουσας", "του υπάρχοντος"],
                    ["Acusativo", "τον υπάρχοντα", "την υπάρχουσα", "το υπάρχον"],
                    ["Nom. plural", "οι υπάρχοντες", "οι υπάρχουσες", "τα υπάρχοντα"],
                    ["Gen. plural", "των υπαρχόντων", "των υπαρχουσών", "των υπαρχόντων"],
                ]},
                "ex": [
                    ["Ο *ισχύων* νόμος δεν το επιτρέπει.", "La ley vigente no lo permite."],
                    ["Η *υπάρχουσα* κατάσταση δεν αλλάζει εύκολα.", "La situación actual no cambia fácilmente."],
                    ["Σύμφωνα με τα *ισχύοντα*, τα καταστήματα κλείνουν στις εννέα.", "Según las normas vigentes, los locales cierran a las nueve."],
                    ["Διάβασα ένα πολύ *ενδιαφέρον* βιβλίο.", "Leí un libro muy interesante."],
                    ["Οι ιστορικοί γράφουν για τα λάθη του *παρελθόντος*.", "Los historiadores escriben sobre los errores del pasado."],
                ],
                "warn": ("No los armes vos con cualquier verbo. Aprendé los que veas escritos. Al hablar se dice "
    "con *που*: *ο νόμος **που ισχύει***, la ley que rige."),
                "q": [
                    q("«Una idea interesante» es…", "μια ενδιαφέρουσα ιδέα", ["μια ενδιαφέρουσα ιδέα", "μια ενδιαφέρον ιδέα", "μια ενδιαφέρων ιδέα"],
                      why="*Ιδέα* es femenina: *ενδιαφέρουσα*. *Ενδιαφέρων* es de un hombre, y *ενδιαφέρον*, neutro."),
                    q("El genitivo de *το παρελθόν* es…", "του παρελθόντος", ["του παρελθόντος", "του παρελθόν", "του παρόντος"],
                      why="*-όν* hace *-όντος*: *παρελθόντος*. *Του παρόντος* es del presente."),
                ],
            },
            {
                "h": "Ο εργαζόμενος, ο ενδιαφερόμενος: el participio en -όμενος / -ούμενος",
                "r": ("*-μένος* dice cómo quedó algo. *-όμενος* y *-ούμενος* dicen quién está en eso, "
    "haciéndolo o recibiéndolo: *ο εργαζ**όμενος***, el que trabaja; *ο κατηγορ**ούμενος***, "
    "el acusado. Salen de verbos en *-μαι*."),
                "table": {"head": ["Verbo", "Participio", "Castellano", "Ejemplo"], "rows": [
                    ["εργάζομαι", "ο εργαζόμενος", "el trabajador", "Οι εργαζόμενοι ζητούν αυξήσεις."],
                    ["ενδιαφέρομαι", "ο ενδιαφερόμενος", "el interesado", "Οι ενδιαφερόμενοι να τηλεφωνήσουν."],
                    ["έρχομαι", "ερχόμενος", "que viene, próximo", "την ερχόμενη εβδομάδα"],
                    ["λέγομαι", "λεγόμενος", "llamado, el así llamado", "η λεγόμενη καθαρεύουσα"],
                    ["κατηγορούμαι", "ο κατηγορούμενος", "el acusado", "Ο κατηγορούμενος δήλωσε ότι είναι αθώος."],
                ]},
                "ex": [
                    ["Οι *εργαζόμενοι* ζητούν μεγαλύτερους μισθούς.", "Los trabajadores piden sueldos más altos."],
                    ["Οι *ενδιαφερόμενοι* μπορούν να τηλεφωνήσουν στο υπουργείο.", "Los interesados pueden llamar al ministerio."],
                    ["Ο *κατηγορούμενος* δήλωσε ότι είναι αθώος.", "El acusado declaró que es inocente."],
                    ["Η *λεγόμενη* καθαρεύουσα ήταν η γλώσσα του κράτους.", "La llamada katharévousa era la lengua del Estado."],
                    ["Θα τα πούμε την *ερχόμενη* εβδομάδα.", "Nos vemos la semana que viene."],
                ],
                "warn": "En *οι εργαζ**ό**μενοι* la fuerza se queda en la *ό*. Solo se corre en «de los»: *των εργαζομ**έ**νων*.",
                "q": [
                    q("«Los trabajadores» es…", "οι εργαζόμενοι", ["οι εργαζόμενοι", "οι εργαζομένων", "οι εργασίες"],
                      why="El acento no se mueve en *οι εργαζόμενοι*; baja recién en el genitivo, *των εργαζομένων*."),
                    q("*την ερχόμενη εβδομάδα* quiere decir…", "la semana que viene", ["la semana que viene", "la semana pasada", "toda la semana"],
                      why="*ερχόμενος* es «que viene», de *έρχομαι*; la pasada es *την περασμένη*."),
                ],
            },
        ],
    },
    "vocab": [
        ["ο οποίος", "el cual, la cual, lo cual (que)", "Η φίλη με την οποία μένω είναι από την Κρήτη."],
        ["εν τω μεταξύ", "mientras tanto", "Εν τω μεταξύ, η Μαρία είχε τελειώσει τη δουλειά."],
        ["εν πάση περιπτώσει", "en todo caso", "Δεν ξέρω αν θα έρθει. Εν πάση περιπτώσει, θα τον περιμένουμε."],
        ["εκ των υστέρων", "a posteriori, después de los hechos", "Εκ των υστέρων όλοι ήξεραν τι έπρεπε να γίνει."],
        ["εν μέρει", "en parte", "Έχεις εν μέρει δίκιο."],
        ["εξαρχής", "desde el principio", "Εξαρχής ήξερα ότι το σχέδιο ήταν δύσκολο."],
        ["κατά", "según, durante (+ acusativo); contra (+ genitivo)", "Κατά τη γνώμη μου, ο νόμος δεν είναι δίκαιος."],
        ["υπέρ", "a favor de (+ genitivo)", "Η πλειοψηφία ψήφισε υπέρ της πρότασης."],
        ["εναντίον", "en contra de, contra (+ genitivo)", "Στη συνέλευση όλοι ήταν εναντίον του."],
        ["προς", "hacia; a, para con (+ acusativo)", "Το πλοίο πήγαινε προς τον Πειραιά."],
        ["λόγω", "debido a, por (+ genitivo)", "Η πτήση ακυρώθηκε λόγω του καιρού."],
        ["μέσω", "por medio de, vía (+ genitivo)", "Ταξιδέψαμε στο Λονδίνο μέσω Παρισιού."],
        ["βάσει", "sobre la base de, según (+ genitivo)", "Βάσει του νόμου, τα καταστήματα κλείνουν την Κυριακή."],
        ["εν λόγω", "en cuestión, el mencionado", "Δεν βρήκαμε το εν λόγω έγγραφο."],
        ["δεδομένου ότι", "dado que", "Δεδομένου ότι βρέχει, η εκδρομή θα γίνει την άλλη εβδομάδα."],
        ["ο ενδιαφερόμενος", "el interesado", "Οι ενδιαφερόμενοι μπορούν να έρθουν στο γραφείο μας από τις εννέα."],
        ["ο εργαζόμενος", "el trabajador", "Οι εργαζόμενοι του υπουργείου κάνουν απεργία."],
        ["υπάρχων", "existente, actual", "Η υπάρχουσα κατάσταση δεν μπορεί να συνεχιστεί."],
        ["ισχύω", "estar vigente; valer", "Αυτός ο νόμος ισχύει από το 2010."],
        ["το μέλλον", "el futuro", "Κανείς δεν ξέρει τι θα φέρει το μέλλον."],
        ["το παρελθόν", "el pasado", "Πρέπει να μαθαίνουμε από τα λάθη του παρελθόντος."],
        ["το παρόν", "el presente", "Ζήσε το παρόν!"],
        ["το προϊόν", "el producto", "Αγοράζουμε ελληνικά προϊόντα: λάδι, τυρί και κρασί."],
        ["το καθεστώς", "el régimen", "Το παλιό καθεστώς έπεσε μετά την επανάσταση."],
        ["η καθαρεύουσα", "la katharévousa, la lengua «purificada»", "Οι νόμοι γράφονταν στην καθαρεύουσα."],
        ["η δημοτική", "la dimotikí, la lengua popular", "Σήμερα γράφουμε και μιλάμε τη δημοτική."],
        ["η διάλεκτος", "el dialecto", "Στην Κρήτη μιλάνε μια ωραία διάλεκτο."],
        ["το ζήτημα", "la cuestión, el asunto", "Αυτό είναι ένα σοβαρό ζήτημα."],
        ["η μεταρρύθμιση", "la reforma", "Η κυβέρνηση ανακοίνωσε μια μεγάλη μεταρρύθμιση στην εκπαίδευση."],
        ["ο κυβερνήτης", "el gobernador; el comandante de un barco o un avión", "Ο Καποδίστριας ήταν ο πρώτος κυβερνήτης της Ελλάδας."],
        ["η δολοφονία", "el asesinato", "Η δολοφονία του Καποδίστρια έγινε στο Ναύπλιο."],
        ["δολοφονώ", "asesinar", "Τον δολοφόνησαν έξω από μια εκκλησία."],
        ["ο διπλωμάτης", "el diplomático", "Ο πατέρας της ήταν διπλωμάτης και έζησε σε πολλές χώρες."],
        ["ο υπουργός", "el ministro", "Ο υπουργός Παιδείας μίλησε στη Βουλή."],
        ["το υπουργείο", "el ministerio", "Η αδερφή μου δουλεύει στο Υπουργείο Εξωτερικών."],
        ["η εκπαίδευση", "la educación, la enseñanza", "Η δημόσια εκπαίδευση είναι πολύ σημαντική για μια χώρα."],
        ["το νόμισμα", "la moneda", "Το νόμισμα της Ελλάδας σήμερα είναι το ευρώ."],
        ["η διαμάχη", "la disputa", "Η διαμάχη για τη γλώσσα κράτησε πολλά χρόνια."],
        ["η ταραχή", "el disturbio", "Μετά την απόφαση έγιναν ταραχές στην πόλη."],
        ["επίσημος", "oficial; formal", "Τα ελληνικά είναι επίσημη γλώσσα της Ευρωπαϊκής Ένωσης."],
        ["λαϊκός", "popular", "Μας αρέσει πολύ η λαϊκή μουσική."],
        ["καθιερώνω", "establecer, consagrar", "Ο νόμος του 1976 καθιέρωσε τη δημοτική στα σχολεία."],
        ["καταργώ", "abolir, derogar", "Η κυβέρνηση κατάργησε τον παλιό νόμο."],
        ["εφαρμόζω", "aplicar", "Ο νέος νόμος θα εφαρμοστεί από τον Ιανουάριο."],
        ["αφορά", "concierne, tiene que ver con; en cuanto a", "Όσον αφορά τα λεφτά, θα μιλήσουμε αύριο."],
        ["αναφέρομαι", "referirse", "Σε ποιο έγγραφο αναφέρεστε;"],
        ["εφεξής", "en adelante", "Εφεξής το κατάστημα θα κλείνει στις οκτώ."],
        ["ο τύπος", "la forma; el tipo; la prensa", "Ο τύπος έγραψε πολλά για την απεργία."],
        ["το κείμενο", "el texto", "Διάβασε το κείμενο και απάντησε στις ερωτήσεις."],
        ["το έγγραφο", "el documento", "Χρειάζομαι ένα επίσημο έγγραφο από τον δήμο."],
    ],
    "items": [
        # parte 0 — expresiones fijas y genitivo culto (1-16)
        ch(0, "Elegí: «Mientras tanto».", "Φτάσαμε στις δέκα. ___ ο Νίκος είχε φύγει.", "Εν τω μεταξύ", ["Εν τω μεταξύ", "Εν πάση περιπτώσει", "Εκ των υστέρων"], "*εν τω μεταξύ* es «mientras tanto», lo que pasaba al mismo tiempo. *εν πάση περιπτώσει* es «en todo caso» y *εκ των υστέρων*, «después de los hechos»."),
        ch(0, "Elegí: «En todo caso».", "Δεν ξέρω αν θα έρθω. ___, θα σου τηλεφωνήσω.", "Εν πάση περιπτώσει", ["Εν πάση περιπτώσει", "Εν τω μεταξύ", "Εν μέρει"], "«En todo caso» es *εν πάση περιπτώσει*: pase lo que pase, te llamo. *εν μέρει* es «en parte»."),
        ch(0, "¿Qué significa?", "Εκ των υστέρων καταλάβαμε το λάθος μας.", "Después de los hechos entendimos nuestro error.", ["Después de los hechos entendimos nuestro error.", "Desde el principio entendimos nuestro error.", "En parte entendimos nuestro error."], "*εκ των υστέρων* es «a posteriori», cuando ya pasó. «Desde el principio» sería *εξαρχής* y «en parte», *εν μέρει*."),
        ch(0, "Elegí: «El empleado en cuestión ya no trabaja acá».", "Ο ___ υπάλληλος δεν εργάζεται πια εδώ.", "εν λόγω", ["εν λόγω", "λόγω", "εν μέρει"], "«En cuestión» es *εν λόγω*, entre el artículo y el sustantivo. *λόγω* sin *εν* es «debido a»: otra palabra."),
        ch(0, "Elegí: «Dado que el local está cerrado…».", "___ το κατάστημα είναι κλειστό, θα έρθουμε αύριο.", "Δεδομένου ότι", ["Δεδομένου ότι", "Εν τω μεταξύ", "Εξαρχής"], "*δεδομένου ότι* es «dado que»: da la razón, como *αφού* o *επειδή*. Las otras dos no explican por qué."),
        li(0, "εν πάση περιπτώσει", ["εν πάση περιπτώσει", "εν τω μεταξύ", "εκ των υστέρων"], "*εν πάση περιπτώσει*: «en todo caso». Fijate en *πάση*, con una sola σ, y en *περιπτώσει*, con ει al final."),
        ch(0, "Elegí el genitivo culto de η πόλη.", "Οι κάτοικοι της ___ ψήφισαν υπέρ της πρότασης.", "πόλεως", ["πόλεως", "πόλης", "πόλεις"], "El genitivo culto de los femeninos en -η es -εως, con ω: *της πόλεως*. *πόλεις* es el plural (οι πόλεις) y no va después de *της*."),
        ch(0, "¿Qué significa?", "Μείναμε σε ένα ξενοδοχείο πρώτης τάξεως.", "Paramos en un hotel de primera categoría.", ["Paramos en un hotel de primera categoría.", "Paramos en un hotel en el primer piso.", "Paramos en el primer hotel de la ciudad."], "*πρώτης τάξεως* es una frase fija con el genitivo culto de *η τάξη* (el orden, el grado): «de primera categoría». El piso sería *ο όροφος*."),
        cz(0, "Completá: «En todo caso, les avisamos mañana».", "___, θα σας ενημερώσουμε αύριο.", "Εν πάση περιπτώσει", ["εν πάση περιπτώσει", "Σε κάθε περίπτωση", "σε κάθε περίπτωση"], note="*εν πάση περιπτώσει* va entera y no cambia: es griego antiguo congelado, como «a posteriori» en castellano."),
        cz(0, EXP, "Η Μαρία μαγείρευε. Εν τω ___, ο Νίκος διάβαζε εφημερίδα.", "μεταξύ", note="*εν τω μεταξύ*, «mientras tanto»: dos cosas que pasaban a la vez, por eso los dos imperfectos."),
        cz(0, GEN, "Η εικόνα της ___ δεν είναι καλή. (η κατάσταση)", "καταστάσεως", note="*η κατάσταση → της καταστάσεως*: -εως con ω, y el acento en la sílaba justo antes de -εως (*στά*)."),
        cz(0, GEN, "Ο άνθρωπος είναι εκ ___ πολιτικό ζώο. (η φύση)", "φύσεως", note="*εκ φύσεως* es «por naturaleza», una frase fija con el genitivo culto de *η φύση*. Con ω, como todos los -εως."),
        tr(0, "En todo caso, te llamo mañana.", "Εν πάση περιπτώσει, θα σου τηλεφωνήσω αύριο.", ["Εν πάση περιπτώσει, σε παίρνω τηλέφωνο αύριο.", "Σε κάθε περίπτωση, θα σε πάρω τηλέφωνο αύριο.", "Σε κάθε περίπτωση, θα σε πάρω αύριο.", "Σε κάθε περίπτωση, θα σου τηλεφωνήσω αύριο.", "Εν πάση περιπτώσει, θα σε πάρω τηλέφωνο αύριο.", "Εν πάση περιπτώσει, θα σε πάρω αύριο.", "Εν πάση περιπτώσει, σου τηλεφωνώ αύριο.", "Εν πάση περιπτώσει, αύριο θα σου τηλεφωνήσω.", "Εν πάση περιπτώσει, θα σε πάρω τηλέφωνο αύριο.", "Εν πάση περιπτώσει, αύριο θα σε πάρω τηλέφωνο.", "Σε κάθε περίπτωση, θα σου τηλεφωνήσω αύριο.", "Σε κάθε περίπτωση, αύριο θα σου τηλεφωνήσω.", "Σε κάθε περίπτωση, θα σε πάρω τηλέφωνο αύριο.", "Σε κάθε περίπτωση, αύριο θα σε πάρω τηλέφωνο."], "«Te llamo mañana» habla del futuro: en griego, *θα* + el tema de una vez. «En todo caso»: *εν πάση περιπτώσει* (o la de todos los días, *σε κάθε περίπτωση*)."),
        ty(0, "Pasá al registro culto: cambiá «στο μεταξύ» por la expresión culta.", "Στο μεταξύ, η κυβέρνηση άλλαξε.", "Εν τω μεταξύ, η κυβέρνηση άλλαξε.", note="*στο μεταξύ* es la forma de todos los días; la culta es *εν τω μεταξύ*, con el dativo antiguo *τω*. El resto de la frase no cambia."),
        fx(0, "Ο Νίκος έφυγε εν το μεταξύ.", "το", "τω", "articulo", "La expresión está congelada: *εν τω μεταξύ*, con *τω* (un dativo que ya no existe). *εν το μεταξύ* mezcla lo viejo con lo nuevo; la forma de hoy sería *στο μεταξύ*."),
        di(0, "Εκ των υστέρων καταλάβαμε το λάθος μας.", note="*Εκ* con κ; *υστέρων* con υ y ω (un genitivo plural); *καταλάβαμε* con el acento en λά."),
        # parte 1 — preposiciones cultas y ο οποίος (17-38)
        ch(1, "Elegí: «Voté a favor de la propuesta».", "Ψήφισα ___ της πρότασης.", "υπέρ", ["υπέρ", "κατά", "εναντίον"], "«A favor de» es *υπέρ* + genitivo. *κατά* y *εναντίον* con genitivo dicen lo contrario: «en contra de»."),
        ch(1, "Elegí: «Eso va contra la ley».", "Αυτό είναι κατά ___ νόμου.", "του", ["του", "τον", "το"], "*κατά* + genitivo es «contra»: *κατά του νόμου*. Con acusativo, *κατά τον νόμο*, sería «según la ley», lo contrario."),
        ch(1, "¿Qué significa?", "Κατά τον Αριστοτέλη, ο άνθρωπος είναι πολιτικό ζώο.", "Según Aristóteles, el ser humano es un animal político.", ["Según Aristóteles, el ser humano es un animal político.", "Contra Aristóteles, el ser humano es un animal político.", "A favor de Aristóteles, el ser humano es un animal político."], "*κατά* + acusativo (*τον Αριστοτέλη*) es «según». «Contra» pediría genitivo (*κατά του Αριστοτέλη*)."),
        ch(1, "Elegí: «La escuela cerró debido a la huelga».", "Το σχολείο έκλεισε ___ της απεργίας.", "λόγω", ["λόγω", "μέσω", "προς"], "«Debido a» es *λόγω* + genitivo. *μέσω* es «por medio de» y *προς*, «hacia»."),
        ch(1, "Elegí: «Fuimos a Roma vía Atenas».", "Πήγαμε στη Ρώμη ___ Αθήνας.", "μέσω", ["μέσω", "λόγω", "βάσει"], "«Vía, pasando por» es *μέσω*. Con nombres de ciudad va sin artículo: *μέσω Αθήνας*."),
        ch(1, "Elegí el caso que pide λόγω.", "Η πτήση άργησε λόγω ___.", "του καιρού", ["του καιρού", "τον καιρό", "στον καιρό"], "*λόγω* pide genitivo: *λόγω του καιρού* (o *λόγω καιρού*). El castellano «debido al tiempo» empuja al acusativo o a *σε*: los dos están mal."),
        li(1, "εναντίον", ["εναντίον", "εν λόγω", "εν μέρει"], "*εναντίον*: «en contra de», con el acento en la última sílaba. Va con genitivo: *εναντίον του νόμου*."),
        cz(1, "Completá: «Sobre la base de la ley».", "___ του νόμου, το κατάστημα πρέπει να κλείνει στις εννέα.", "Βάσει", ["βάσει"], note="*βάσει* + genitivo es «sobre la base de, según». Termina en -ει: es una forma vieja de *η βάση*, la «base» del castellano."),
        cz(1, "Completá con el artículo en el caso que va.", "Οι εργαζόμενοι είναι εναντίον ___ μεταρρύθμισης.", "της", note="*εναντίον* pide genitivo: *της μεταρρύθμισης*. Fijate que el sustantivo ya está en genitivo (-ης)."),
        cz(1, "Completá con el artículo: «hacia el mar».", "Περπατούσαμε αργά προς ___ θάλασσα.", "τη", note="*προς* es la que va con **acusativo**: *προς τη θάλασσα*. Delante de θ la ν cae o queda: *τη* o *την*."),
        ch(1, "Elegí: «La ciudad en la cual nací es chica».", "Η πόλη στην ___ γεννήθηκα είναι μικρή.", "οποία", ["οποία", "οποίο", "οποίος"], "*η πόλη* es femenina: *η οποία*, y con *σε*, *στην οποία*. El género lo da la palabra griega, no la castellana."),
        ch(1, "Elegí: «El escritor, cuyo libro leí, vive en Atenas».", "Ο συγγραφέας, το βιβλίο ___ διάβασα, ζει στην Αθήνα.", "του οποίου", ["του οποίου", "το οποίο", "της οποίας"], "«Cuyo» es el genitivo: *του οποίου*, masculino porque el dueño es *ο συγγραφέας*. *το οποίο* sería «el cual» (el libro mismo)."),
        ch(1, "Elegí: «La mujer, cuyo hijo es médico, vive al lado nuestro».", "Η γυναίκα, ο γιος ___ είναι γιατρός, μένει δίπλα μας.", "της οποίας", ["της οποίας", "του οποίου", "ο οποίος"], "En castellano «cuyo» concuerda con «hijo»; en griego concuerda con el dueño, *η γυναίκα*: *της οποίας*."),
        cz(1, OP, "Ο φίλος με τον ___ δουλεύω είναι από την Κρήτη.", "οποίο", note="Después de *με τον* va el acusativo masculino: *τον οποίο*. Masculino porque se refiere a *ο φίλος*."),
        cz(1, OP, "Οι μαθητές, οι γονείς των ___ ήρθαν στο σχολείο, ήταν πολύ καλοί.", "οποίων", note="«Cuyos padres»: el genitivo plural *των οποίων*, porque los dueños son *οι μαθητές* (plural)."),
        cz(1, OP, "Οι διπλωμάτες, με τους ___ μίλησε ο υπουργός, ήταν από τη Γαλλία.", "οποίους", note="*με τους* pide acusativo plural masculino: *τους οποίους*, por *οι διπλωμάτες*."),
        tr(1, "Voté en contra de la propuesta.", "Ψήφισα κατά της πρότασης.", ["Ψήφισα ενάντια στην πρόταση.", "Καταψήφισα την πρόταση.", "Ψήφισα εναντίον της πρότασης.", "Ψήφισα κατά της προτάσεως.", "Ψήφισα εναντίον της προτάσεως."], "«En contra de» es *κατά* o *εναντίον*, las dos con genitivo: *της πρότασης* (o la culta, *της προτάσεως*)."),
        tr(1, "La escuela cerró debido a la huelga.", "Το σχολείο έκλεισε λόγω της απεργίας.", ["Το σχολείο έκλεισε λόγω απεργίας.", "Λόγω της απεργίας το σχολείο έκλεισε.", "Λόγω της απεργίας, το σχολείο έκλεισε.", "Λόγω απεργίας το σχολείο έκλεισε.", "Λόγω απεργίας, το σχολείο έκλεισε."], "*λόγω* + genitivo, sin preposición: *λόγω της απεργίας*. «Cerró», una vez: aoristo, *έκλεισε*."),
        tr(1, "El amigo con el cual trabajo es de Creta.", "Ο φίλος με τον οποίο δουλεύω είναι από την Κρήτη.", ["Ο φίλος που δουλεύω μαζί του είναι από την Κρήτη.", "Ο φίλος με τον οποίο εργάζομαι είναι από την Κρήτη.", "Ο φίλος, με τον οποίο δουλεύω, είναι από την Κρήτη.", "Ο φίλος, με τον οποίο εργάζομαι, είναι από την Κρήτη."], "«Con el cual» es *με τον οποίο*: masculino por *ο φίλος* y acusativo porque va después de *με*. Sin pronombre de vuelta."),
        ty(1, "Uní las dos frases con «του οποίου» (cuyo).", "Ο συγγραφέας ζει στην Αθήνα. Διάβασα το βιβλίο του.", "Ο συγγραφέας, το βιβλίο του οποίου διάβασα, ζει στην Αθήνα.", ["Ο συγγραφέας, του οποίου το βιβλίο διάβασα, ζει στην Αθήνα."], "*του* (su, de él) se vuelve *του οποίου* y va pegado a lo poseído: *το βιβλίο του οποίου*. La frase nueva va entre comas, en el medio."),
        fx(1, "Πήγαμε στη Ρώμη λόγω Αθήνας.", "λόγω", "μέσω", "preposicion", "«Vía Atenas», pasando por Atenas, es *μέσω Αθήνας*. *λόγω* es «debido a»: no fueron a Roma por culpa de Atenas."),
        di(1, "Η πόλη στην οποία γεννήθηκα είναι κοντά στη θάλασσα.", note="*οποία* con οι y ί; *γεννήθηκα* con doble ν y η; *θάλασσα* con doble σ."),
        # parte 2 — los participios cultos (39-50)
        ch(2, "Elegí: «La ley vigente no lo permite».", "Ο ___ νόμος δεν το επιτρέπει.", "ισχύων", ["ισχύων", "ισχύουσα", "ισχύον"], "*ο νόμος* es masculino: *ο ισχύων*. *ισχύουσα* es el femenino e *ισχύον*, el neutro."),
        ch(2, "Elegí: «Es una idea muy interesante».", "Είναι μια πολύ ___ ιδέα.", "ενδιαφέρουσα", ["ενδιαφέρουσα", "ενδιαφέρων", "ενδιαφέρον"], "*η ιδέα* es femenina: *ενδιαφέρουσα*. Como en castellano «interesante» es un participio, pero en griego cambia con el género."),
        ch(2, "Elegí: «Los interesados pueden llamar al ministerio».", "Οι ___ μπορούν να τηλεφωνήσουν στο υπουργείο.", "ενδιαφερόμενοι", ["ενδιαφερόμενοι", "ενδιαφερόμενο", "ενδιαφέροντες"], "«Los interesados», los que se interesan: *οι ενδιαφερόμενοι*, con -όμενοι. *ενδιαφερμένοι* no existe y *ενδιαφέροντες* es «interesantes»."),
        li(2, "οι εργαζόμενοι", ["οι εργαζόμενοι", "οι ενδιαφερόμενοι", "οι κατηγορούμενοι"], "*οι εργαζόμενοι*: «los trabajadores», los que trabajan (de *εργάζομαι*)."),
        cz(2, "Completá con el participio de υπάρχω.", "Η ___ κατάσταση δεν αλλάζει εύκολα.", "υπάρχουσα", note="*η κατάσταση* es femenina: *η υπάρχουσα*, con -ουσα. Como «la situación existente»."),
        cz(2, "Completá con el genitivo de «το παρελθόν».", "Οι ιστορικοί γράφουν για τα λάθη του ___.", "παρελθόντος", note="Estos neutros toman una sílaba de más en el genitivo: *το παρελθόν → του παρελθόντος*, como *το παρόν → του παρόντος*."),
        cz(2, "Completá con el participio de εργάζομαι.", "Οι ___ ζητούν μεγαλύτερους μισθούς.", "εργαζόμενοι", note="*εργάζομαι → ο εργαζόμενος, οι εργαζόμενοι*: los que trabajan. El acento queda fijo en la ό."),
        cz(2, "Completá con «interesante» (ενδιαφέρων).", "Διάβασα ένα πολύ ___ βιβλίο.", "ενδιαφέρον", note="*το βιβλίο* es neutro: *ενδιαφέρον*. El femenino sería *ενδιαφέρουσα* y el masculino, *ενδιαφέρων*."),
        tr(2, "Los trabajadores votaron en contra de la reforma.", "Οι εργαζόμενοι ψήφισαν κατά της μεταρρύθμισης.", ["Οι εργαζόμενοι ψήφισαν ενάντια στη μεταρρύθμιση.", "Οι εργαζόμενοι καταψήφισαν τη μεταρρύθμιση.", "Οι εργαζόμενοι ψήφισαν εναντίον της μεταρρύθμισης.", "Οι εργαζόμενοι ψήφισαν κατά της μεταρρυθμίσεως.", "Οι εργαζόμενοι ψήφισαν εναντίον της μεταρρυθμίσεως.", "Οι εργάτες ψήφισαν κατά της μεταρρύθμισης.", "Οι εργάτες ψήφισαν εναντίον της μεταρρύθμισης."], "«Los trabajadores»: *οι εργαζόμενοι*, el participio hecho sustantivo. «En contra de»: *κατά* o *εναντίον* con genitivo."),
        ty(2, "Pasá al registro culto con el participio: «ο νόμος που ισχύει» → «ο … νόμος».", "Ο νόμος που ισχύει δεν το επιτρέπει.", "Ο ισχύων νόμος δεν το επιτρέπει.", ["Δεν το επιτρέπει ο ισχύων νόμος."], note="*που ισχύει* se vuelve un participio delante del sustantivo, como «la ley vigente»: *ο ισχύων νόμος*, masculino por *ο νόμος*."),
        fx(2, "Είναι μια πολύ ενδιαφέρον ιδέα.", "ενδιαφέρον", "ενδιαφέρουσα", "concordancia", "*η ιδέα* es femenina: *ενδιαφέρουσα*. *ενδιαφέρον* es el neutro (*ένα ενδιαφέρον βιβλίο*). En castellano «interesante» no cambia; en griego, sí."),
        di(2, "Οι ενδιαφερόμενοι μπορούν να τηλεφωνήσουν στο υπουργείο.", note="*ενδιαφερόμενοι* con οι al final y acento en ό; *υπουργείο* con ει y ο."),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Ο Καποδίστριας, ο πρώτος κυβερνήτης",
            "tema": "historia",
            "grammar": "El registro culto: ο οποίος, λόγω y εναντίον con genitivo, εν τω μεταξύ, εκ των υστέρων",
            "text": """
Ο Ιωάννης Καποδίστριας γεννήθηκε το 1776 στην Κέρκυρα, η οποία τότε ανήκε στη Βενετία. Σπούδασε ιατρική στην Πάντοβα της Ιταλίας και γύρισε στο νησί του ως γιατρός. Πολύ γρήγορα όμως άφησε την ιατρική για την πολιτική.

Από το 1800 έως το 1807 τα Επτάνησα ήταν ένα μικρό ανεξάρτητο κράτος, η Επτάνησος Πολιτεία, και ο νέος Καποδίστριας έγινε ένας από τους πιο σημαντικούς ανθρώπους της διοίκησής της. Όταν αυτό το κράτος καταργήθηκε, μπήκε στη ρωσική διπλωματική υπηρεσία. Εκεί έκανε μεγάλη καριέρα: από το 1816 έως το 1822 ήταν ένας από τους δύο υπουργούς Εξωτερικών του τσάρου. Στο Συνέδριο της Βιέννης (1814-1815) υποστήριξε την ανεξαρτησία και την ουδετερότητα της Ελβετίας, η οποία τον τιμά ακόμα και σήμερα.

Το 1820 η Φιλική Εταιρεία του πρόσφερε την αρχηγία της, αλλά εκείνος αρνήθηκε. Το 1827 όμως, στη μέση της Επανάστασης, η Εθνοσυνέλευση της Τροιζήνας τον εξέλεξε κυβερνήτη της Ελλάδας για επτά χρόνια. Έφτασε τον Ιανουάριο του 1828. Η χώρα την οποία βρήκε ήταν κατεστραμμένη από τον πόλεμο: δεν υπήρχε στρατός, ούτε διοίκηση, ούτε σχολεία, ούτε νόμισμα.

Ο Καποδίστριας άρχισε από το μηδέν. Οργάνωσε τη διοίκηση και τον στρατό, ίδρυσε σχολεία και ένα ορφανοτροφείο στην Αίγινα, την πρώτη πρωτεύουσα, και το 1828 καθιέρωσε το πρώτο νόμισμα του νέου κράτους, τον φοίνικα. Μια γνωστή ιστορία λέει ότι, για να πείσει τους αγρότες να καλλιεργήσουν πατάτες, έβαλε στρατιώτες να τις φυλάνε. Οι αγρότες σκέφτηκαν ότι κάτι τόσο καλά φυλαγμένο θα είχε μεγάλη αξία, και τις έκλεψαν. Η ιστορία είναι μάλλον θρύλος, αλλά οι Έλληνες τη διηγούνται ακόμα.

Κυβέρνησε όμως με σκληρό τρόπο, σχεδόν μόνος του. Δεν εμπιστευόταν τους τοπικούς άρχοντες, οι οποίοι είχαν πολεμήσει στην Επανάσταση και ήθελαν εξουσία. Οι διαμάχες έγιναν ταραχές. Το 1831 οι Υδραίοι, οι οποίοι ήταν εναντίον του, κατέστρεψαν μέρος του ελληνικού στόλου στον Πόρο, και ο κυβερνήτης έβαλε στη φυλακή τον αρχηγό της Μάνης, τον Πετρόμπεη Μαυρομιχάλη.

Στις 27 Σεπτεμβρίου 1831 (9 Οκτωβρίου με το νέο ημερολόγιο) ο Καποδίστριας πήγαινε το πρωί στην εκκλησία του Αγίου Σπυρίδωνα στο Ναύπλιο. Στην πόρτα τον περίμεναν ο αδερφός και ο γιος του Πετρόμπεη, ο Κωνσταντίνος και ο Γεώργιος Μαυρομιχάλης. Τον πυροβόλησαν και τον μαχαίρωσαν. Η δολοφονία έγινε λόγω οικογενειακής εκδίκησης, αλλά και λόγω της πολιτικής διαμάχης. Εν τω μεταξύ η χώρα έπεσε στο χάος, και το 1832 οι Μεγάλες Δυνάμεις διάλεξαν για την Ελλάδα έναν βασιλιά, τον Όθωνα.

Εκ των υστέρων, οι ιστορικοί κρίνουν το έργο του με δύο τρόπους. Για κάποιους ήταν ένας τύραννος· για τους περισσότερους ήταν ο άνθρωπος ο οποίος έφτιαξε από το μηδέν τους θεσμούς του νέου κράτους.
""",
            "gloss": {
                "ανήκε": "pertenecía (de ανήκω)",
                "καριέρα": "la carrera profesional",
                "εξέλεξε": "eligió (de εκλέγω)",
                "ως": "como, en calidad de",
                "έως": "hasta",
                "διοίκησής": "de su administración (de η διοίκηση)",
                "ρωσική": "rusa",
                "διπλωματική": "diplomática",
                "υπηρεσία": "el servicio",
                "τσάρου": "del zar",
                "συνέδριο": "el congreso",
                "ουδετερότητα": "la neutralidad",
                "τιμά": "honra (de τιμάω)",
                "πρόσφερε": "ofreció (de προσφέρω)",
                "αρχηγία": "la jefatura, el mando",
                "εθνοσυνέλευση": "la asamblea nacional",
                "κατεστραμμένη": "destruida (participio culto de καταστρέφω)",
                "ορφανοτροφείο": "el orfanato",
                "φοίνικα": "el fénix (la moneda; de ο φοίνικας)",
                "αγρότες": "los campesinos",
                "καλλιεργήσουν": "cultivar (de καλλιεργώ)",
                "φυλάνε": "custodiar (de φυλάω)",
                "φυλαγμένο": "custodiado",
                "αξία": "el valor",
                "σκληρό": "duro",
                "τοπικούς": "locales",
                "πυροβόλησαν": "le dispararon (de πυροβολώ)",
                "μαχαίρωσαν": "lo apuñalaron (de μαχαιρώνω)",
                "οικογενειακής": "familiar",
                "εκδίκησης": "de la venganza (de η εκδίκηση)",
                "χάος": "el caos",
                "δυνάμεις": "las potencias (Μεγάλες Δυνάμεις: Gran Bretaña, Francia y Rusia)",
                "κρίνουν": "juzgan (de κρίνω)",
            },
            "questions": [
                ["Πού σπούδασε ιατρική ο Καποδίστριας;", ["Στην Πάντοβα", "Στην Κέρκυρα", "Στη Βιέννη"], "Στην Πάντοβα"],
                ["Τι ήταν ο «φοίνικας»;", ["Το πρώτο νόμισμα του κράτους", "Το πρώτο σχολείο της Αίγινας", "Το πρώτο πλοίο του στόλου"], "Το πρώτο νόμισμα του κράτους"],
                ["Ποιοι σκότωσαν τον Καποδίστρια;", ["Ο αδερφός και ο γιος του Πετρόμπεη", "Ο Πετρόμπεης και ο αδερφός του", "Οι Υδραίοι που κατέστρεψαν τον στόλο"], "Ο αδερφός και ο γιος του Πετρόμπεη"],
            ],
            "vf": [
                ["Ο Καποδίστριας δέχτηκε να γίνει αρχηγός της Φιλικής Εταιρείας.", "λάθος", "η Φιλική Εταιρεία του πρόσφερε την αρχηγία της, αλλά εκείνος αρνήθηκε"],
                ["Η ιστορία με τις πατάτες είναι μάλλον θρύλος.", "σωστό"],
                ["Ο Καποδίστριας μιλούσε πολλές ξένες γλώσσες.", "δεν αναφέρεται"],
                ["Το Ναύπλιο δεν ήταν η πρώτη πρωτεύουσα.", "σωστό"],
                ["Στο Συνέδριο της Βιέννης ο Καποδίστριας υποστήριξε την ανεξαρτησία της Ελλάδας.", "λάθος", "υποστήριξε την ανεξαρτησία και την ουδετερότητα της Ελβετίας"],
            ],
            "hunt": {"label": "Tocá las formas de «el cual» y las dos preposiciones cultas, «a causa de» y «en contra de»",
                     "targets": ["οποία", "οποίοι", "οποίος", "εναντίον", "λόγω"]},
        },
        {
            "emoji": "📜",
            "title": "Το γλωσσικό ζήτημα",
            "tema": "historia",
            "grammar": "La katharévousa y lo que queda de ella: ο οποίος, κατά, υπέρ, los participios (τα λεγόμενα, οι επόμενες)",
            "text": """
Για πάνω από έναν αιώνα οι Έλληνες είχαν δύο γλώσσες: μία για να μιλάνε και μία για να γράφουν. Η πρώτη ήταν η δημοτική, η γλώσσα του σπιτιού, του δρόμου και των λαϊκών τραγουδιών. Η δεύτερη ήταν η καθαρεύουσα, δηλαδή η «καθαρή» γλώσσα, πιο κοντά στα αρχαία. Η διαμάχη ανάμεσα στις δύο ονομάζεται «γλωσσικό ζήτημα».

Η ιστορία αρχίζει πριν από την Επανάσταση. Ο Αδαμάντιος Κοραής, ο λόγιος ο οποίος ζούσε στο Παρίσι, πίστευε ότι η γλώσσα του λαού έπρεπε να «καθαριστεί» από τις τουρκικές και τις ιταλικές λέξεις, αλλά όχι να γυρίσει στα αρχαία. Πρότεινε μια «μέση οδό». Οι λόγιοι μετά από αυτόν όμως πήγαν πολύ πιο μακριά, και στο νέο κράτος η γλώσσα των νόμων, της εκπαίδευσης και του τύπου έγινε η καθαρεύουσα.

Για τους απλούς ανθρώπους αυτή η γλώσσα ήταν δύσκολη. Ένα παιδί έλεγε στο σπίτι «ψάρι» και «νερό», και στο σχολείο έπρεπε να γράφει «ιχθύς» και «ύδωρ». Τα έγγραφα του κράτους ήταν κείμενα τα οποία πολλοί πολίτες δεν καταλάβαιναν.

Το 1888 ο Ιωάννης Ψυχάρης έγραψε στη δημοτική το βιβλίο «Το ταξίδι μου», το οποίο έγινε η σημαία των δημοτικιστών. Η διαμάχη όμως δεν έμεινε στα βιβλία. Το 1901 μια εφημερίδα δημοσίευσε τα Ευαγγέλια σε μετάφραση στη δημοτική. Έγιναν ταραχές στην Αθήνα, τα λεγόμενα «Ευαγγελικά», και σκοτώθηκαν άνθρωποι. Το 1903 έγιναν νέες ταραχές για μια παράσταση της «Ορέστειας» του Αισχύλου σε πιο απλή γλώσσα. Το 1911 το Σύνταγμα έγραψε ότι επίσημη γλώσσα του κράτους είναι η γλώσσα στην οποία είναι γραμμένοι το Σύνταγμα και οι νόμοι, δηλαδή η καθαρεύουσα.

Στον 20ό αιώνα η γλώσσα έγινε πολιτικό ζήτημα. Οι προοδευτικοί ήταν συνήθως υπέρ της δημοτικής και οι συντηρητικοί κατά. Η μεταρρύθμιση του 1917, με κυβέρνηση του Βενιζέλου, έφερε τη δημοτική στο δημοτικό σχολείο, αλλά οι επόμενες κυβερνήσεις άλλαζαν συνέχεια τους κανόνες. Το 1941 ο Μανόλης Τριανταφυλλίδης έδωσε τη μεγάλη γραμματική της δημοτικής. Η δικτατορία των συνταγματαρχών (1967-1974) έκανε την καθαρεύουσα ξανά υποχρεωτική παντού.

Το τέλος ήρθε μετά την πτώση της δικτατορίας. Το 1976, όταν υπουργός Παιδείας ήταν ο Γεώργιος Ράλλης, ένας νόμος καθιέρωσε τη δημοτική ως γλώσσα της εκπαίδευσης και του κράτους. Το 1982 καταργήθηκαν τα πνεύματα και δύο από τους τρεις τόνους, και καθιερώθηκε το μονοτονικό σύστημα, με έναν μόνο τόνο, με το οποίο γράφουμε σήμερα.

Η καθαρεύουσα όμως δεν πέθανε. Ζει στις εκφράσεις τις οποίες χρησιμοποιούμε κάθε μέρα: «εν τω μεταξύ», «εν πάση περιπτώσει», «εκ των υστέρων». Η νέα ελληνική είναι, στην πραγματικότητα, ένα μείγμα των δύο.
""",
            "gloss": {
                "γλωσσικό": "lingüístico, de la lengua",
                "λαού": "del pueblo (de ο λαός)",
                "ονομάζεται": "se llama (de ονομάζομαι)",
                "τουρκικές": "turcas",
                "ιταλικές": "italianas",
                "καθαριστεί": "ser limpiada, purificada (de καθαρίζω)",
                "μέση": "del medio (μέση οδό: camino del medio)",
                "οδό": "el camino (de η οδός)",
                "απλούς": "simples, comunes (de απλός)",
                "απλή": "simple",
                "δικτατορίας": "de la dictadura",
                "σύστημα": "el sistema",
                "εκφράσεις": "las expresiones (de η έκφραση)",
                "ιχθύς": "pez (forma antigua de ψάρι)",
                "ύδωρ": "agua (forma antigua de νερό)",
                "δημοτικιστών": "de los demoticistas, los partidarios de la demótica",
                "δημοσίευσε": "publicó (de δημοσιεύω)",
                "ευαγγέλια": "los Evangelios",
                "παράσταση": "la representación (de teatro)",
                "ορέστειας": "de la Orestíada (de Esquilo)",
                "προοδευτικοί": "los progresistas",
                "συντηρητικοί": "los conservadores",
                "γραμματική": "la gramática",
                "δικτατορία": "la dictadura",
                "συνταγματαρχών": "de los coroneles (de ο συνταγματάρχης)",
                "πτώση": "la caída",
                "ως": "como, en calidad de",
                "πνεύματα": "los espíritus (los signos sobre la vocal inicial)",
                "τόνους": "los acentos escritos (de ο τόνος)",
                "μονοτονικό": "monotónico, de un solo acento",
                "μείγμα": "la mezcla",
            },
            "questions": [
                ["Ποιος πρότεινε μια «μέση οδό» για τη γλώσσα;", ["Ο Κοραής", "Ο Ψυχάρης", "Ο Ράλλης"], "Ο Κοραής"],
                ["Τι άλλαξε το 1982;", ["Έμεινε ένας μόνο τόνος", "Έμειναν μόνο τα πνεύματα", "Έφυγαν και οι τρεις τόνοι"], "Έμεινε ένας μόνο τόνος"],
                ["Πότε έγινε η δημοτική γλώσσα της εκπαίδευσης και του κράτους;", ["Το 1976", "Το 1917", "Το 1982"], "Το 1976"],
            ],
            "vf": [
                ["Η δικτατορία των συνταγματαρχών ήταν υπέρ της καθαρεύουσας.", "σωστό"],
                ["Ο Κοραής ήθελε να γυρίσει η γλώσσα στα αρχαία.", "λάθος", "αλλά όχι να γυρίσει στα αρχαία"],
                ["Ο Ψυχάρης έζησε πολλά χρόνια στο Παρίσι.", "δεν αναφέρεται"],
                ["Στα «Ευαγγελικά» του 1901 δεν σκοτώθηκε κανείς.", "λάθος", "τα λεγόμενα «Ευαγγελικά», και σκοτώθηκαν άνθρωποι"],
                ["Οι προοδευτικοί ήταν συνήθως υπέρ της καθαρεύουσας.", "λάθος", "Οι προοδευτικοί ήταν συνήθως υπέρ της δημοτικής"],
            ],
            "hunt": {"label": "Tocá las formas de ο οποίος y los participios en -όμενος",
                     "targets": ["οποίος", "οποία", "οποίο", "οποίες", "λεγόμενα", "επόμενες"]},
        },
    ],
}

WEEK["can"] = [
    ("Usar las expresiones cultas fijas: εν τω μεταξύ, εν πάση περιπτώσει, εκ των υστέρων, εν λόγω", [1, 2, 3, 4, 5, 9, 10, 13, 14, 15]),
    ("Leer y escribir el genitivo culto en -εως: της πόλεως, εκ φύσεως, πρώτης τάξεως", [7, 8, 11, 12]),
    ("Usar υπέρ, κατά, εναντίον, λόγω, μέσω, βάσει y προς con su caso, y escribir ο οποίος y του οποίου", [17, 18, 20, 24, 25, 27, 29, 30, 33, 34, 35, 36]),
    ("Entender y usar los participios cultos: ο ισχύων νόμος, μια ενδιαφέρουσα ιδέα, οι εργαζόμενοι", [39, 40, 41, 43, 45, 46, 48, 49]),
]
