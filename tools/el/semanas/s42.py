# -*- coding: utf-8 -*-
"""Semana 42 — Σύμφωνα με πληροφορίες.  La lengua de la prensa: titulares, nominalización
(η αύξηση των τιμών), la pasiva impersonal (λέγεται ότι, φέρεται να, αναμένεται, εκτιμάται),
las citas y las fuentes; dato, declaración y rumor."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

SUS = "Completá con el sustantivo que sale del verbo."
PAS = "Completá con la pasiva impersonal."

WEEK = {
    "week": 42,
    "title": "Σύμφωνα με πληροφορίες",
    "level": "B2",
    "focus": "Leer el diario en griego: cómo se arma un titular (Παραιτήθηκε ο υπουργός, Κλειστά τα σχολεία), el sustantivo en lugar del verbo (η αύξηση των τιμών), el «se dice», «se espera», «se estima» de la prensa (λέγεται ότι, αναμένεται να, εκτιμάται ότι), el «habría renunciado» del rumor (φέρεται να παραιτήθηκε) y las fórmulas de las fuentes (σύμφωνα με, όπως δήλωσε).",
    "fare": "Leer y resumir una noticia, distinguir el dato de la declaración y del rumor, citar una fuente, hablar de la tele, la radio y los diarios, y leer la historia de la Catástrofe de Asia Menor (1922) y de los refugiados que fundaron barrios enteros.",
    "tema": "La lengua de la prensa: titulares, nominalización (η αύξηση, η μείωση, η εξέλιξη, η υποχώρηση, ο ξεριζωμός), la pasiva impersonal (λέγεται ότι, πιστεύεται ότι, εκτιμάται ότι, αναμένεται να, αναμένονται), φέρεται να, σύμφωνα με, κατά, όπως δήλωσε, los verbos de cita, επιβεβαιώνω y διαψεύδω; los medios; la Catástrofe de Asia Menor y tres diarios",
    "keys": [
        "El titular ahorra: sin artículo al principio (*Νέα αύξηση στην τιμή του ψωμιού*), con el verbo adelante (*Παραιτήθηκε ο υπουργός*) o sin verbo (*Κλειστά τα σχολεία*).",
        "El diario prefiere el sustantivo al verbo: *Οι τιμές αυξήθηκαν → η αύξηση των τιμών*. El «de» del castellano es el genitivo: *των τιμών*, no *από τις τιμές*.",
        "El «se» de «se dice», «se espera», «se estima» es la pasiva: *λέγεται ότι, αναμένεται να, εκτιμάται ότι*. Con un sujeto en plural, plural: *Αναμένονται βροχές*.",
        "El «habría renunciado» del rumor no lleva *θα*: es *φέρεται να παραιτήθηκε* (o *φέρεται να έχει παραιτηθεί*), y *φέρεται* concuerda: *φέρονται*.",
        "«Según» es *σύμφωνα με* + acusativo (*σύμφωνα με την ανακοίνωση*) o *κατά* + acusativo; *σύμφωνα με πληροφορίες* es una fuente sin nombre.",
        "La cita va primero y el verbo después, con el sujeto atrás: *«Δεν θα παραιτηθώ», δήλωσε ο υπουργός.* *επιβεβαιώνω* confirma; *διαψεύδω* (aoristo *διέψευσα*) desmiente.",
    ],
    "lesson": {
        "intro": "Leer el diario es el examen de fuego de cualquier idioma: frases largas, palabras cultas, sustantivos donde esperás verbos. La buena noticia es que la prensa griega se parece mucho a la nuestra. También dice «Renunció el ministro» con el verbo adelante, también escribe «el aumento de los precios» en vez de «los precios aumentaron», también tiene su «se dice que» y su «según fuentes oficiales». Esta semana aprendés esos moldes, y con ellos lo más importante: saber qué te están contando, si un dato, una declaración o un rumor. Y en la lectura, el año que los griegos llaman simplemente «la Catástrofe»: 1922.",
        "parts": [
            {"h": "El titular y el sustantivo: η αύξηση των τιμών", "blocks": [0, 1]},
            {"h": "Λέγεται ότι, φέρεται να: el «se dice» y el «habría»", "blocks": [2, 3]},
            {"h": "Σύμφωνα με: las fuentes, las citas y el rumor", "blocks": [4, 5, 6]},
        ],
        "blocks": [
            {
                "h": "Παραιτήθηκε ο υπουργός: cómo se arma un titular",
                "r": "Un titular griego, como uno de Buenos Aires, ahorra palabras. Estos son los moldes más comunes. **Un sustantivo, sin verbo y sin artículo al principio**: *Νέα αύξηση στην τιμή του ψωμιού*, *Σεισμός στην Κρήτη*. **El verbo adelante y el sujeto atrás**: *Παραιτήθηκε ο υπουργός Υγείας*. **El presente para lo que va a pasar**, como en castellano: *Κλείνει το λιμάνι λόγω απεργίας* (la huelga: *η απεργία*). **Un adjetivo o un lugar sin *είναι***: *Κλειστά τα σχολεία λόγω χιονιού*, *Στους δρόμους οι αγρότες* (el agricultor: *ο αγρότης*). Y el de la cita: **quién habla, dos puntos y la frase entre comillas**: *Υπουργός: «Δεν θα παραιτηθώ»*. Al leer, devolvele al titular lo que le falta: el artículo y el verbo.",
                "table": {"head": ["Molde", "Titular", "En castellano"], "rows": [
                    ["sustantivo, sin verbo", "Νέα αύξηση στην τιμή του ψωμιού", "Nuevo aumento del precio del pan"],
                    ["verbo adelante, sujeto atrás", "Παραιτήθηκε ο υπουργός Υγείας", "Renunció el ministro de Salud"],
                    ["presente por futuro", "Κλείνει το λιμάνι λόγω απεργίας", "Cierra el puerto por una huelga"],
                    ["sin είναι", "Κλειστά τα σχολεία λόγω χιονιού", "Cerradas las escuelas por la nieve"],
                    ["quién habla: «cita»", "Υπουργός: «Δεν θα παραιτηθώ»", "Ministro: «No voy a renunciar»"],
                ]},
                "ex": [
                    ["*Σεισμός* στην Κρήτη: κανένας τραυματίας", "Sismo en Creta: ningún herido (el herido: ο τραυματίας)"],
                    ["*Στους δρόμους* οι αγρότες", "Los agricultores, en las calles"],
                    ["*Ανοίγει* τη Δευτέρα ο νέος σταθμός του μετρό", "El lunes abre la nueva estación del subte"],
                    ["*Μείωση* στις τιμές των φαρμάκων", "Baja en los precios de los remedios"],
                    ["Πρωθυπουργός: *«Οι εκλογές θα γίνουν το φθινόπωρο»*", "Primer ministro: «Las elecciones van a ser en otoño»"],
                ],
                "warn": "Dos errores típicos. Uno: el adjetivo sin verbo concuerda con el sustantivo griego, no con el castellano: «Cerradas las escuelas» es *Κλειστά τα σχολεία*, neutro plural, porque *σχολείο* es neutro; no *Κλειστές*. Dos: leer el presente del titular como algo que ya pasa: *Κλείνει το λιμάνι* puede ser «el puerto va a cerrar»; lo que ya pasó, el diario lo pone en aoristo: *Έκλεισε το λιμάνι*.",
                "tip": "*Το άρθρο* es el artículo del diario y también el de la gramática (*ο, η, το*). Quería decir «articulación», como la de los huesos: de ahí la «artritis» y la «artrosis». Y *το πρωτοσέλιδο* es la tapa: la *πρώτη σελίδα*.",
                "q": [
                    q("«Renunció el ministro» como titular es…", "Παραιτήθηκε ο υπουργός", ["Παραιτήθηκε ο υπουργός", "Θα παραιτηθεί ο υπουργός", "Ο υπουργός παραιτείται αύριο"],
                      why="El titular pone el verbo adelante y en pasado; con *θα* todavía no renunció."),
                    q("«Cerradas las escuelas» es…", "Κλειστά τα σχολεία", ["Κλειστά τα σχολεία", "Κλειστές τα σχολεία", "Κλειστοί τα σχολεία"],
                      why="*Τα σχολεία* es neutro plural: *κλειστά*. El verbo «están» se cae en el titular."),
                    q("En *Υπουργός: «Δεν θα παραιτηθώ»*, ¿quién dice que no va a renunciar?", "el ministro", ["el ministro", "el diario", "el lector"],
                      why="Los dos puntos dicen quién habla: el que está antes, *Υπουργός*."),
                ],
            },
            {
                "h": "Η αύξηση των τιμών: el sustantivo en lugar del verbo",
                "r": "El diario prefiere el sustantivo al verbo. En vez de *Οι τιμές αυξήθηκαν* («los precios aumentaron») escribe *η αύξηση των τιμών* («el aumento de los precios»). El castellano hace lo mismo, así que el molde ya lo conocés: el verbo se vuelve sustantivo, y lo que era su sujeto o su objeto pasa al **genitivo**, que es el «de» castellano: *η κυβέρνηση μείωσε τους φόρους* (el impuesto: *ο φόρος*) → *η μείωση των φόρων*. Los sufijos son los de la semana 36: **-ση** (y **-ξη, -ψη** según la consonante) para la acción, siempre femeninos; **-μός**, masculinos; y unos cuantos en **-ή**. Los de -ση hacen *της αύξησης*, *οι αυξήσεις*, *των αυξήσεων* (semana 34). Verbos de la tabla: *αυξάνω* (aumentar; *αυξάνομαι, αυξήθηκε*: aumentar solo), *μειώνω* (bajar, reducir; *μειώθηκε*), *εξελίσσομαι* (desarrollarse), *ανακοινώνω* (anunciar; *ανακοινώθηκε*), *υποχωρώ* (retroceder), *ξεριζώνω* (arrancar de raíz; la raíz: *η ρίζα*), *ανταλλάσσω* (intercambiar), *καταστρέφω* (destruir).",
                "table": {"head": ["Verbo", "Sustantivo", "En el diario"], "rows": [
                    ["αυξάνω", "η αύξηση", "η αύξηση των τιμών"],
                    ["μειώνω", "η μείωση", "η μείωση των φόρων"],
                    ["εξελίσσομαι", "η εξέλιξη", "οι εξελίξεις στην Ευρώπη"],
                    ["δηλώνω", "η δήλωση", "η δήλωση του υπουργού"],
                    ["ανακοινώνω", "η ανακοίνωση", "η ανακοίνωση της αστυνομίας"],
                    ["υποχωρώ", "η υποχώρηση", "η υποχώρηση του στρατού"],
                    ["εγκαταλείπω", "η εγκατάλειψη", "η εγκατάλειψη των χωριών"],
                    ["ξεριζώνω", "ο ξεριζωμός", "ο ξεριζωμός των προσφύγων"],
                    ["ανταλλάσσω", "η ανταλλαγή", "η ανταλλαγή πληθυσμών (la población: ο πληθυσμός)"],
                    ["καταστρέφω", "η καταστροφή", "η καταστροφή της πόλης"],
                ]},
                "ex": [
                    ["Οι τιμές αυξήθηκαν. → *Η αύξηση των τιμών*", "Los precios aumentaron. → El aumento de los precios"],
                    ["Η κυβέρνηση μείωσε τους φόρους. → *Η μείωση των φόρων*", "El gobierno bajó los impuestos. → La baja de los impuestos"],
                    ["*Η ανακοίνωση του υπουργείου* ήρθε το βράδυ.", "El comunicado del ministerio llegó a la noche."],
                    ["Περιμένουμε *τις εξελίξεις*.", "Esperamos las novedades (cómo sigue la cosa)."],
                    ["*Ο ξεριζωμός των προσφύγων* άλλαξε την Ελλάδα.", "El desarraigo de los refugiados cambió Grecia."],
                ],
                "warn": "Dos trampas del castellano. El «de» no es *από*: «el aumento de los precios» es *η αύξηση των τιμών*, con genitivo, no *η αύξηση από τις τιμές*. Y el género: los sustantivos en -ση son femeninos aunque el castellano diga «el aumento», «el comunicado»: *μια μεγάλη αύξηση*, *η ανακοίνωση*.",
                "more": ["Los aoristos de las palabras de la semana: *εγκαταλείπω → εγκατέλειψα* (con el aumento adentro), *καίω → έκαψα* (y *κάηκε*: se quemó), *εγκαθίσταμαι → εγκαταστάθηκα*, *μεταδίδω → μετέδωσα*, *δημοσιεύω → δημοσίευσα*, *σχολιάζω → σχολίασα*."],
                "tip": "*Η καταστροφή* es nuestra «catástrofe»: *κατά* («hacia abajo») y *στροφή* («vuelta»), una vuelta que lo tira todo abajo. De *στροφή* sale también la «estrofa», el giro del coro en el teatro.",
                "q": [
                    q("«El aumento de los precios» es…", "η αύξηση των τιμών", ["η αύξηση των τιμών", "η αύξηση από τις τιμές", "ο αύξηση των τιμών"],
                      why="Lo que sube va en genitivo, *των τιμών*. Y *αύξηση* es femenina: *η*."),
                    q("El sustantivo de *δηλώνω* es…", "η δήλωση", ["η δήλωση", "η ανακοίνωση", "η διάψευση"],
                      why="De *-ώνω* sale *-ωση*: *δήλωση*; *ανακοίνωση* es de *ανακοινώνω*."),
                    q("*Η μείωση των φόρων* quiere decir que los impuestos…", "bajaron", ["bajaron", "subieron", "no cambiaron"],
                      why="*μείωση* es de *μειώνω*, bajar; subir es *αύξηση*."),
                ],
            },
            {
                "h": "Λέγεται ότι, αναμένεται να: el «se dice» de la prensa",
                "r": "El castellano tiene el «se» impersonal: «se dice que», «se cree que», «se estima que», «se espera que». La prensa griega usa para eso la **pasiva** en tercera persona (semana 28): *λέγεται ότι* (se dice que), *πιστεύεται ότι* (se cree que), *εκτιμάται ότι* (se estima que), *αναμένεται να* (se espera que), *θεωρείται* (se considera). Con *ότι* va lo que se dice o se calcula; con *να* + subjuntivo, lo que se espera que pase: *Αναμένεται να ανακοινωθεί αύριο* (se espera que se anuncie mañana). Si hay un sustantivo sujeto, el verbo concuerda con él, como en «se esperan lluvias»: *Αναμένονται βροχές*, *Εκτιμώνται ζημιές* (el daño: *η ζημιά*). Para el pasado: *ανακοινώθηκε ότι* (se anunció que) y *όπως αναμενόταν* (como se esperaba).",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["λέγεται ότι", "se dice que", "Λέγεται ότι ο υπουργός θα παραιτηθεί."],
                    ["πιστεύεται ότι", "se cree que", "Πιστεύεται ότι η φωτιά ξεκίνησε από ένα σπίτι."],
                    ["εκτιμάται ότι", "se estima que", "Εκτιμάται ότι έφυγαν χιλιάδες άνθρωποι."],
                    ["αναμένεται να", "se espera que", "Αναμένεται να βρέξει το Σάββατο."],
                    ["αναμένονται + plural", "se esperan", "Αναμένονται βροχές στη βόρεια Ελλάδα."],
                    ["ανακοινώθηκε ότι", "se anunció que", "Ανακοινώθηκε ότι το μουσείο θα κλείσει."],
                    ["όπως αναμενόταν", "como se esperaba", "Όπως αναμενόταν, η πρόταση απορρίφθηκε."],
                ]},
                "ex": [
                    ["*Λέγεται ότι* το κανάλι θα κλείσει.", "Se dice que el canal va a cerrar."],
                    ["*Αναμένεται να* μιλήσει ο πρωθυπουργός το βράδυ.", "Se espera que el primer ministro hable a la noche."],
                    ["*Αναμένονται* νέες δηλώσεις αύριο.", "Se esperan nuevas declaraciones mañana."],
                    ["*Εκτιμάται ότι* χάθηκαν χιλιάδες σπίτια.", "Se estima que se perdieron miles de casas."],
                    ["*Όπως αναμενόταν*, το υπουργείο διέψευσε τη φήμη.", "Como se esperaba, el ministerio desmintió el rumor."],
                ],
                "warn": "«Se esperan lluvias» va en plural en castellano y en griego también: *Αναμένονται βροχές*, no *Αναμένεται βροχές*. Pero con *ότι* o con *να* el verbo queda en singular: *Αναμένεται να βρέξει*, *Λέγεται ότι…*. Y el «se» no se traduce con ninguna palabra: la pasiva ya es el «se».",
                "tip": "*αναμένω* tiene adentro a *μένω*, «quedarse»: esperar es quedarse hasta que algo llegue, como en *περιμένω*. Y *εκτιμάω* es de la familia de *η τιμή* (el precio, el honor): estimar es ponerle precio a algo.",
                "q": [
                    q("«Se esperan lluvias» es…", "Αναμένονται βροχές.", ["Αναμένονται βροχές.", "Αναμένεται βροχές.", "Αναμένει βροχές."],
                      why="*Βροχές* es plural y es el sujeto: *αναμένονται*. En castellano también: «se esperan»."),
                    q("«Se estima que…» es…", "Εκτιμάται ότι…", ["Εκτιμάται ότι…", "Εκτιμάται να…", "Σε εκτιμάει ότι…"],
                      why="*Εκτιμάται* va con *ότι*, porque lo afirma; *να* va con *αναμένεται*."),
                    q("*Αναμένεται να μιλήσει ο υπουργός* quiere decir…", "Se espera que hable el ministro.", ["Se espera que hable el ministro.", "El ministro espera hablar.", "El ministro habló, como se esperaba."],
                      why="*Αναμένεται* es «se espera», sin decir quién; y con *να* todavía no pasó."),
                ],
            },
            {
                "h": "Φέρεται να: el «habría renunciado» del rumor",
                "r": "Para el rumor, el periodismo en castellano usa el condicional: «el ministro **habría renunciado**», «el acusado **estaría** en el exterior». El griego no usa *θα* para eso: usa **φέρεται να**, «según se dice». *φέρεται* concuerda con el sujeto (*φέρεται*, *φέρονται*) y después va *να* con el verbo de lo que se dice: si se dice que **pasó**, aoristo de indicativo o perfecto (*Ο υπουργός φέρεται να παραιτήθηκε* o *φέρεται να έχει παραιτηθεί*); si se dice que **está pasando**, presente (*Ο κατηγορούμενος φέρεται να βρίσκεται στο εξωτερικό*; el exterior: *το εξωτερικό*). Es un *να* especial: casi siempre *να* lleva subjuntivo, pero después de *φέρεται* puede ir un pasado como *παραιτήθηκε* o *είπε*. *ο κατηγορούμενος* es el acusado: el participio de *κατηγορώ* (semanas 21 y 40).",
                "table": {"head": ["Periodismo en castellano", "Griego"], "rows": [
                    ["El ministro habría renunciado.", "Ο υπουργός φέρεται να παραιτήθηκε. / Φέρεται να έχει παραιτηθεί."],
                    ["El acusado estaría en el exterior.", "Ο κατηγορούμενος φέρεται να βρίσκεται στο εξωτερικό."],
                    ["Los dos hombres habrían entrado por la ventana.", "Οι δύο άντρες φέρονται να μπήκαν από το παράθυρο."],
                    ["La actriz habría dicho que…", "Η ηθοποιός φέρεται να είπε ότι…"],
                ]},
                "ex": [
                    ["Ο υπουργός *φέρεται να παραιτήθηκε* χθες το βράδυ.", "El ministro habría renunciado anoche."],
                    ["Οι δύο άντρες *φέρονται να μπήκαν* από το παράθυρο.", "Los dos hombres habrían entrado por la ventana."],
                    ["Ο κατηγορούμενος *φέρεται να βρίσκεται* στο εξωτερικό.", "El acusado estaría en el exterior."],
                    ["Ο δήμαρχος *φέρεται να ήξερε* τα πάντα από την αρχή.", "El intendente lo habría sabido todo desde el principio."],
                    ["Η ηθοποιός *φέρεται να είπε* ότι θα σταματήσει το θέατρο.", "La actriz habría dicho que va a dejar el teatro."],
                ],
                "warn": "No traduzcas el «habría» del rumor con *θα*: *Ο υπουργός θα είχε παραιτηθεί* es «el ministro habría renunciado (si…)», una condición (semana 31), no un rumor. Y *φέρεται* concuerda con el sujeto: *Οι δύο άντρες φέρονται να…*, no *φέρεται*.",
                "tip": "*φέρομαι* es la pasiva de *φέρω*, «llevar»: el rumor «lleva» a alguien hacia lo que se dice de él. De *φέρω* sale el «semáforo» (el que lleva una señal, *σήμα*), la «metáfora» (llevar una palabra a otro lugar) y el «ánfora» (la que se lleva de los dos lados).",
                "q": [
                    q("«El ministro habría renunciado» (un rumor) es…", "Ο υπουργός φέρεται να παραιτήθηκε.", ["Ο υπουργός φέρεται να παραιτήθηκε.", "Ο υπουργός θα είχε παραιτηθεί.", "Ο υπουργός παραιτήθηκε."],
                      why="*Φέρεται να* es el rumor de los diarios. *Θα είχε παραιτηθεί* es «si…, habría renunciado»."),
                    q("«Los acusados estarían en Creta»: *Οι κατηγορούμενοι ___ να βρίσκονται στην Κρήτη.*", "φέρονται", ["φέρονται", "φέρεται", "φέρνουν"],
                      why="*Οι κατηγορούμενοι* es plural: *φέρονται*. *Φέρνουν* es «traen»."),
                ],
            },
            {
                "h": "Σύμφωνα με την ανακοίνωση: las fuentes y las citas",
                "r": "Una noticia seria dice de dónde saca cada cosa. Las fórmulas: **σύμφωνα με** + acusativo, «según»: *σύμφωνα με την ανακοίνωση, σύμφωνα με τον υπουργό*; sin artículo, *σύμφωνα με πληροφορίες* es «según información», o sea, de alguien que no se nombra. **κατά** + acusativo (semana 40) dice lo mismo, más corto y más culto: *κατά την αστυνομία*. **όπως** + verbo dice quién lo dijo: *όπως δήλωσε ο υπουργός, όπως μετέδωσε το κανάλι*. Y **πηγές** + genitivo: *πηγές του υπουργείου* (fuentes del ministerio). La cita textual va entre comillas «…», las mismas que usamos, y el verbo que la presenta va **después**, con el sujeto atrás, como en castellano: *«Δεν θα παραιτηθώ», δήλωσε ο υπουργός.* Los verbos de cita: *δήλωσε* (declaró), *τόνισε* (subrayó), *πρόσθεσε* (agregó; de *προσθέτω*), *σημείωσε* (señaló), *υποστήριξε* (sostuvo), *ανέφερε* (informó).",
                "table": {"head": ["Fórmula", "Qué dice de la fuente", "Ejemplo"], "rows": [
                    ["σύμφωνα με + acusativo", "la fuente tiene nombre", "Σύμφωνα με την ανακοίνωση του υπουργείου…"],
                    ["σύμφωνα με πληροφορίες", "la fuente no se nombra", "Σύμφωνα με πληροφορίες, η κυβέρνηση ετοιμάζει νέο νόμο."],
                    ["κατά + acusativo", "lo mismo, más culto", "Κατά την αστυνομία, δεν υπάρχουν τραυματίες."],
                    ["όπως + verbo", "quién lo dijo", "Όπως μετέδωσε το κανάλι, η φωτιά έσβησε."],
                    ["«…», δήλωσε + sujeto", "la cita textual", "«Δεν θα παραιτηθώ», δήλωσε ο υπουργός."],
                ]},
                "ex": [
                    ["*Σύμφωνα με την ανακοίνωση*, το λιμάνι θα κλείσει για δύο μέρες.", "Según el comunicado, el puerto va a cerrar dos días."],
                    ["*Σύμφωνα με πληροφορίες*, η κυβέρνηση ετοιμάζει νέο νόμο.", "Según información (sin fuente), el gobierno prepara una nueva ley."],
                    ["*Κατά τον ανταποκριτή μας*, η κατάσταση στην πόλη είναι ήσυχη.", "Según nuestro corresponsal, la situación en la ciudad está tranquila."],
                    ["«Δεν ήξερα τίποτα», *δήλωσε* ο δήμαρχος.", "«No sabía nada», declaró el intendente."],
                    ["«Η απόφαση δεν θα αλλάξει», *τόνισε* η υπουργός.", "«La decisión no va a cambiar», subrayó la ministra."],
                ],
                "warn": "A «según» no le saques el *με*: es *σύμφωνα με την ανακοίνωση*, no *σύμφωνα την ανακοίνωση*. Y después va acusativo: *σύμφωνα με τον υπουργό*, no *σύμφωνα με του υπουργού*. Con *κατά* pasa lo mismo: «según» es *κατά* + acusativo (*κατά τον υπουργό*); con genitivo, *κατά* es «contra» (semana 40).",
                "tip": "*σύμφωνα* es de la familia de *η συμφωνία* (el acuerdo) y de la «sinfonía»: *συν* («con») y *φωνή* («voz»), voces que suenan juntas. Decir *σύμφωνα με την πηγή* es sonar de acuerdo con la fuente.",
                "q": [
                    q("«Según la policía» es…", "σύμφωνα με την αστυνομία", ["σύμφωνα με την αστυνομία", "σύμφωνα την αστυνομία", "σύμφωνα με της αστυνομίας"],
                      why="*Σύμφωνα* lleva *με* + acusativo: *με την αστυνομία*, no el genitivo."),
                    q("*Σύμφωνα με πληροφορίες* quiere decir que…", "la fuente no se nombra", ["la fuente no se nombra", "lo dice el gobierno", "es un comunicado oficial"],
                      why="«Informaciones» sin dueño: el diario sabe quién se lo dijo y no lo cuenta."),
                    q("*«Δεν θα παραιτηθώ», ___ ο υπουργός.*", "δήλωσε", ["δήλωσε", "δήλωση", "δηλώθηκε"],
                      why="Después de la cita va el verbo, *δήλωσε*, «declaró»; *δήλωση* es el sustantivo."),
                ],
            },
            {
                "h": "Γεγονός, δήλωση ή φήμη: dato, declaración o rumor",
                "r": "Leer bien el diario es saber qué clase de cosa te cuentan. **El dato** (*το γεγονός*): lo que informa una fuente oficial o lo que el diario da por cierto, con el verbo en indicativo y nada alrededor: *Το υπουργείο ανακοίνωσε ότι…*, *Η αστυνομία επιβεβαίωσε ότι…*. **La declaración** (*η δήλωση*): lo que alguien dijo: *Ο υπουργός δήλωσε ότι…*, *«…», τόνισε*. Es seguro que lo dijo, no que sea verdad. **El rumor** (*η φήμη*): *λέγεται ότι, φέρεται να, κυκλοφορούν φήμες* (corren rumores; *κυκλοφορώ*: circular), *σύμφωνα με ανεπιβεβαίωτες πληροφορίες* (según información sin confirmar; *ανεπιβεβαίωτος* es *επιβεβαιώνω* con la *α-* que niega, semana 36). Dos verbos mueven un rumor: **επιβεβαιώνω** (confirmar) lo vuelve dato; **διαψεύδω** (desmentir) lo tira abajo: *Το υπουργείο διέψευσε τις φήμες.* El sustantivo: *η διάψευση* (el desmentido).",
                "table": {"head": ["Qué es", "Marcas", "Ejemplo"], "rows": [
                    ["dato", "ανακοίνωσε, επιβεβαίωσε, indicativo solo", "Η αστυνομία επιβεβαίωσε ότι δεν υπάρχουν τραυματίες."],
                    ["declaración", "δήλωσε, τόνισε, «…»", "«Δεν ήξερα τίποτα», δήλωσε ο δήμαρχος."],
                    ["rumor", "λέγεται, φέρεται να, φήμες, ανεπιβεβαίωτες πληροφορίες", "Κυκλοφορούν φήμες ότι το κανάλι θα κλείσει."],
                    ["rumor desmentido", "διέψευσε, η διάψευση", "Το κανάλι διέψευσε τις φήμες."],
                ]},
                "ex": [
                    ["Η αστυνομία *επιβεβαίωσε* ότι δεν υπάρχουν τραυματίες.", "La policía confirmó que no hay heridos."],
                    ["Ο υπουργός *δήλωσε* ότι δεν ήξερε τίποτα.", "El ministro declaró que no sabía nada."],
                    ["*Κυκλοφορούν φήμες* ότι ο προπονητής θα φύγει.", "Corren rumores de que el técnico se va."],
                    ["Το υπουργείο *διέψευσε* τις φήμες για νέους φόρους.", "El ministerio desmintió los rumores de nuevos impuestos."],
                    ["*Σύμφωνα με ανεπιβεβαίωτες πληροφορίες*, η εκπομπή δεν θα συνεχιστεί.", "Según información sin confirmar, el programa no va a seguir."],
                ],
                "warn": "*διαψεύδω* no es «mentir»: es «desmentir», decir que algo **no** es cierto. «Mentir» es *λέω ψέματα*. Y fijate en el aoristo: *διέψευσα, διέψευσε*, con el aumento adentro (*δια-* → *διέ-*), como *επέτρεψε* (semana 28) y *απέρριψε* (semana 41); *επιβεβαίωσα* no lleva aumento adentro.",
                "tip": "*Η φήμη* y la «fama» del latín son primas: las dos vienen de una raíz que quería decir «hablar», la misma de «afasia» (no poder hablar) y «profeta» (el que habla antes). Por eso *φήμη* es el rumor y también la fama: lo que dice la gente.",
                "q": [
                    q("*Το υπουργείο διέψευσε τη φήμη* quiere decir que el ministerio…", "dijo que el rumor no es cierto", ["dijo que el rumor no es cierto", "confirmó el rumor", "inventó el rumor"],
                      why="*Διαψεύδω* tiene adentro *ψεύδος*, mentira: decir que es falso. Confirmar es *επιβεβαιώνω*."),
                    q("¿Cuál de estas frases es un rumor?", "Ο προπονητής φέρεται να έφυγε.", ["Ο προπονητής φέρεται να έφυγε.", "Ο προπονητής δήλωσε ότι έφυγε.", "Η ομάδα ανακοίνωσε ότι έφυγε ο προπονητής."],
                      why="*φέρεται να* es «habría»; *δήλωσε* y *ανακοίνωσε* tienen quien responda."),
                ],
            },
            {
             "h": "Οι λόγοι, τα λόγια: dos plurales, dos sentidos",
             "r": "Algunos masculinos en *-ος* tienen dos plurales, y cada uno dice otra cosa. De *ο λόγος*: **οι λόγοι** son las razones, o los discursos; **τα λόγια**, las palabras, lo que uno dice. De *ο χρόνος*: **τα χρόνια** son los años; **οι χρόνοι**, los tiempos del verbo.",
             "table": {
              "head": [
               "Singular",
               "Plural en -οι",
               "Plural en -ια, -α"
              ],
              "rows": [
               [
                "ο λόγος",
                "οι λόγοι: las razones, los discursos",
                "τα λόγια: las palabras"
               ],
               [
                "ο χρόνος",
                "οι χρόνοι: los tiempos del verbo",
                "τα χρόνια: los años"
               ],
               [
                "ο καπνός",
                "οι καπνοί: el humo",
                "τα καπνά: el tabaco"
               ]
              ]
             },
             "ex": [
              [
               "Υπάρχουν πολλοί *λόγοι* για αυτή την απόφαση.",
               "Hay muchas razones para esta decisión."
              ],
              [
               "Τα *λόγια* του υπουργού προκάλεσαν αντιδράσεις.",
               "Las palabras del ministro provocaron reacciones."
              ],
              [
               "Πέρασαν δέκα *χρόνια* από τις εκλογές.",
               "Pasaron diez años desde las elecciones."
              ],
              [
               "Με λίγα *λόγια*, δεν άλλαξε τίποτα.",
               "En pocas palabras, no cambió nada."
              ]
             ],
             "warn": "Lo que acompaña sigue el género del plural: *πολλ**οί** λόγοι*, pero *πολλ**ά** λόγια*; *για προσωπικ**ούς** λόγους*, por motivos personales.",
             "q": [
              {
               "prompt": "«Por motivos personales» es…",
               "answer": "για προσωπικούς λόγους",
               "options": [
                "για προσωπικούς λόγους",
                "για προσωπικά λόγια",
                "για προσωπικούς χρόνους"
               ],
               "why": "Son razones: *οι λόγοι*, y en acusativo *λόγους*."
              },
              {
               "prompt": "«En pocas palabras» es…",
               "answer": "με λίγα λόγια",
               "options": [
                "με λίγα λόγια",
                "με λίγους λόγους",
                "με λίγα χρόνια"
               ],
               "why": "Lo que se dice: *τα λόγια*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["ο τίτλος", "el título; el titular", "Ο τίτλος του άρθρου ήταν πολύ μεγάλος."],
        ["το πρωτοσέλιδο", "la tapa del diario", "Η φωτογραφία του σεισμού ήταν στο πρωτοσέλιδο."],
        ["το άρθρο", "el artículo (del diario, de la gramática, de una ley)", "Διάβασα ένα ενδιαφέρον άρθρο για την Κρήτη."],
        ["ο αρθρογράφος", "el columnista", "Ο αρθρογράφος γράφει κάθε Κυριακή για την πολιτική."],
        ["ο συντάκτης", "el redactor", "Ο συντάκτης έγραψε το ρεπορτάζ σε δύο ώρες."],
        ["ο ανταποκριτής", "el corresponsal", "Ο ανταποκριτής του καναλιού στέλνει νέα από τις Βρυξέλλες."],
        ["η πηγή", "la fuente (de agua; de una noticia)", "Ο δημοσιογράφος δεν είπε ποια ήταν η πηγή του."],
        ["το ρεπορτάζ", "el reportaje", "Είδα ένα ρεπορτάζ για τα νησιά στην τηλεόραση."],
        ["η δήλωση", "la declaración", "Η δήλωση του υπουργού έγινε το πρωί."],
        ["η ανακοίνωση", "el comunicado, el anuncio", "Το υπουργείο έβγαλε ανακοίνωση το βράδυ."],
        ["η εκπομπή", "el programa (de radio o de tele)", "Η εκπομπή αρχίζει στις εννιά."],
        ["το δελτίο", "el noticiero; el boletín", "Ο πατέρας μου βλέπει κάθε βράδυ το δελτίο των οκτώ."],
        ["ο τηλεθεατής", "el televidente", "Πολλοί τηλεθεατές τηλεφώνησαν στην εκπομπή."],
        ["ο ακροατής", "el oyente", "Ο σταθμός έχει πολλούς ακροατές το πρωί."],
        ["ο αναγνώστης", "el lector", "Οι αναγνώστες γράφουν σχόλια κάτω από το άρθρο."],
        ["το κανάλι", "el canal", "Σε ποιο κανάλι είναι ο αγώνας;"],
        ["το ραδιόφωνο", "la radio", "Ο παππούς ακούει ραδιόφωνο όλη μέρα."],
        ["η τηλεόραση", "la televisión", "Δεν έχουμε τηλεόραση στο σπίτι."],
        ["η ενημέρωση", "la información, la puesta al día", "Τα μέσα ενημέρωσης μίλησαν για τον σεισμό όλη μέρα."],
        ["η δημοσκόπηση", "la encuesta", "Σύμφωνα με τη δημοσκόπηση, το κόμμα είναι πρώτο."],
        ["η φήμη", "el rumor; la fama", "Κυκλοφορεί μια φήμη ότι το κανάλι θα κλείσει."],
        ["η λογοκρισία", "la censura", "Με τη λογοκρισία οι δημοσιογράφοι δεν μπορούν να γράφουν ελεύθερα."],
        ["δημοσιεύω", "publicar", "Η εφημερίδα δημοσίευσε τη φωτογραφία στο πρωτοσέλιδο."],
        ["μεταδίδω", "transmitir", "Το κανάλι μετέδωσε τον αγώνα ζωντανά."],
        ["σχολιάζω", "comentar", "Ο υπουργός δεν ήθελε να σχολιάσει τη φήμη."],
        ["το σχόλιο", "el comentario", "Κάτω από το άρθρο υπάρχουν πολλά σχόλια."],
        ["διαψεύδω", "desmentir", "Το υπουργείο διέψευσε την πληροφορία."],
        ["επιβεβαιώνω", "confirmar", "Η αστυνομία επιβεβαίωσε την είδηση."],
        ["αναμένεται", "se espera", "Αναμένεται να βρέξει αύριο."],
        ["φέρεται", "según se dice (el «habría» del rumor)", "Ο υπουργός φέρεται να παραιτήθηκε."],
        ["εκτιμάται", "se estima", "Εκτιμάται ότι ήρθαν χιλιάδες επισκέπτες."],
        ["η αύξηση", "el aumento", "Η αύξηση των τιμών είναι μεγάλη."],
        ["η μείωση", "la baja, la reducción", "Η κυβέρνηση ανακοίνωσε μείωση των φόρων."],
        ["η εξέλιξη", "el desarrollo, la evolución; en plural, las novedades", "Περιμένουμε τις εξελίξεις."],
        ["η καταστροφή", "la catástrofe, la destrucción", "Ο σεισμός έφερε μεγάλη καταστροφή στο νησί."],
        ["ο πρόσφυγας", "el refugiado", "Ο παππούς μου ήταν πρόσφυγας από τη Σμύρνη."],
        ["η προσφυγιά", "el exilio de los refugiados; la vida de refugiado", "Η γιαγιά μου δεν ήθελε να μιλάει για την προσφυγιά."],
        ["η ανταλλαγή", "el intercambio", "Η ανταλλαγή των πληθυσμών έγινε μετά το 1923."],
        ["το μέτωπο", "el frente; la frente", "Ο αδερφός του πολέμησε στο μέτωπο."],
        ["η υποχώρηση", "la retirada", "Η υποχώρηση του στρατού κράτησε δύο εβδομάδες."],
        ["η προκυμαία", "el muelle, la costanera", "Το βράδυ περπατάμε στην προκυμαία."],
        ["η συνοικία", "el barrio", "Μένουμε σε μια ήσυχη συνοικία."],
        ["ο οικισμός", "el asentamiento", "Οι πρόσφυγες έχτισαν έναν οικισμό έξω από την πόλη."],
        ["η μειονότητα", "la minoría", "Η μειονότητα έχει τα δικά της σχολεία."],
        ["η ταυτότητα", "la identidad; el documento", "Ξέχασα την ταυτότητά μου στο σπίτι."],
        ["η μνήμη", "la memoria", "Η μνήμη του παππού μου είναι ακόμα πολύ καλή."],
        ["ο ξεριζωμός", "el desarraigo", "Οι πρόσφυγες δεν ξέχασαν ποτέ τον ξεριζωμό."],
        ["εγκαταλείπω", "abandonar", "Πολλοί νέοι εγκαταλείπουν τα χωριά."],
        ["εγκαθίσταμαι", "instalarse, establecerse", "Η οικογένειά μου εγκαταστάθηκε στον Πειραιά το 1923."],
        ["καίω", "quemar", "Η φωτιά έκαψε όλο το δάσος."],
    ],
    "items": [
        # parte 0 — el titular y la nominalización (1-17)
        ch(0, "Elegí el titular.", "Renunció el ministro de Salud.", "Παραιτήθηκε ο υπουργός Υγείας", ["Παραιτήθηκε ο υπουργός Υγείας", "Θα παραιτηθεί ο υπουργός Υγείας", "Παραιτείται αύριο ο υπουργός Υγείας"], "Lo que ya pasó, el titular lo pone en aoristo y con el verbo adelante, como «Renunció el ministro». *Θα παραιτηθεί* y *Παραιτείται αύριο* anuncian algo que todavía no pasó."),
        ch(0, "Elegí la forma que concuerda.", "___ τα σχολεία λόγω χιονιού", "Κλειστά", ["Κλειστά", "Κλειστές", "Κλειστοί"], "Sin *είναι*, el adjetivo igual concuerda con el sustantivo: *τα σχολεία* es neutro plural, así que *κλειστά*. «Cerradas» empuja al femenino, pero manda el género griego."),
        ch(0, "¿Qué significa el titular?", "Κλείνει τη Δευτέρα το λιμάνι", "El lunes cierra el puerto.", ["El lunes cierra el puerto.", "El lunes cerró el puerto.", "El puerto cierra todos los lunes."], "Presente de titular para lo que viene, como en castellano. «Cerró» sería aoristo (*Έκλεισε*), y «todos los lunes» sería *κάθε Δευτέρα*."),
        ch(0, "Elegí el sustantivo.", "Οι τιμές αυξήθηκαν. → Η ___ των τιμών", "αύξηση", ["αύξηση", "αυξημένη", "μείωση"], "De *αυξάνω* sale *η αύξηση*, con -ση, el sufijo de la acción. Por eso es femenino: *η αύξηση*, aunque «el aumento» sea masculino."),
        ch(0, "Elegí la traducción.", "la baja de los impuestos", "η μείωση των φόρων", ["η μείωση των φόρων", "η μείωση από τους φόρους", "ο μείωση των φόρων"], "El «de» castellano es el genitivo: *των φόρων*. *από* no sirve acá. Y *μείωση*, en -ση, es femenino: *η*."),
        ch(0, "¿Qué significa?", "ο ξεριζωμός των προσφύγων", "el desarraigo de los refugiados", ["el desarraigo de los refugiados", "los refugiados arrancaron sus raíces", "el regreso de los refugiados"], "*ξεριζωμός* sale de *ξεριζώνω* (arrancar de raíz) con -μός. El genitivo *των προσφύγων* es «de los refugiados»: los que sufren el desarraigo."),
        li(0, "η ανακοίνωση", ["η ανακοίνωση", "η ανταλλαγή", "η ενημέρωση"], "*η ανακοίνωση*, «el comunicado»: de *ανακοινώνω*. *η ανταλλαγή* es el intercambio y *η ενημέρωση*, la información."),
        cz(0, SUS + " (μειώνω)", "Η κυβέρνηση ανακοίνωσε τη ___ των φόρων.", "μείωση", note="*μειώνω → η μείωση*. Después, el genitivo: *των φόρων*, «de los impuestos»."),
        cz(0, SUS + " (δηλώνω)", "Η ___ του υπουργού έγινε το πρωί.", "δήλωση", note="*δηλώνω → η δήλωση*, con -ση. El artículo *Η* ya te dice que es femenino."),
        cz(0, "Completá con el genitivo de «οι τιμές».", "Η αύξηση ___ ανησυχεί τον κόσμο.", "των τιμών", note="«El aumento de los precios»: genitivo plural, *των τιμών*. No *από τις τιμές*: el «de» del castellano acá es genitivo."),
        cz(0, SUS + " (υποχωρώ)", "Η ___ του στρατού άρχισε τον Αύγουστο.", "υποχώρηση", note="*υποχωρώ → η υποχώρηση*: la retirada. El aoristo es *υποχώρησα*, y el sustantivo guarda la misma -ησ-."),
        cz(0, SUS + " (εγκαταλείπω)", "Η ___ των χωριών είναι μεγάλο πρόβλημα.", "εγκατάλειψη", note="*εγκαταλείπω → η εγκατάλειψη*: el aoristo es *εγκατέλειψα* (con ψ), y el sustantivo usa la misma consonante: -ψη."),
        tr(0, "Nuevo aumento del precio del pan (titular).", "Νέα αύξηση στην τιμή του ψωμιού", ["Νέα αύξηση της τιμής του ψωμιού", "Νέα αύξηση στην τιμή του ψωμιού.", "Νέα αύξηση της τιμής του ψωμιού."], "Titular sin verbo y sin artículo al principio: *Νέα αύξηση…* El precio del pan: *η τιμή του ψωμιού*, con genitivo."),
        tr(0, "Renunció el ministro (titular).", "Παραιτήθηκε ο υπουργός", ["Παραιτήθηκε ο υπουργός.", "Ο υπουργός παραιτήθηκε", "Ο υπουργός παραιτήθηκε."], "Aoristo de *παραιτούμαι* (semana 41): *παραιτήθηκε*. En el titular, el verbo suele ir adelante, como en castellano."),
        ty(0, "Pasalo a titular: un sustantivo en lugar del verbo, sin artículo al principio.", "Οι τιμές των φαρμάκων μειώθηκαν.", "Μείωση των τιμών των φαρμάκων", ["Μείωση των τιμών των φαρμάκων.", "Μείωση στις τιμές των φαρμάκων", "Μείωση στις τιμές των φαρμάκων."], "*μειώθηκαν → μείωση*, y el sujeto (*οι τιμές*) pasa a genitivo: *των τιμών*. El titular arranca sin artículo."),
        fx(0, "Η αύξηση από τις τιμές ανησυχεί τον κόσμο.", "από τις τιμές", "των τιμών", "caso", "«El aumento de los precios» no lleva *από*: el «de» que une dos sustantivos es el genitivo, *των τιμών*."),
        di(0, "Η ανακοίνωση του υπουργείου ήρθε το βράδυ.", note="*ανακοίνωση* con οι y ω; *υπουργείου* con ει y ου al final."),
        # parte 1 — la pasiva impersonal y φέρεται να (18-35)
        ch(1, "Elegí: «Se esperan lluvias en el norte de Grecia».", "___ βροχές στη βόρεια Ελλάδα.", "Αναμένονται", ["Αναμένονται", "Αναμένεται", "Αναμένει"], "El sujeto es *βροχές*, plural: el verbo va en plural, *αναμένονται*, como «se esperan». *Αναμένει* es activo: «(él) espera»."),
        ch(1, "Elegí: «Se dice que el canal va a cerrar».", "___ ότι το κανάλι θα κλείσει.", "Λέγεται", ["Λέγεται", "Λέει", "Λέγονται"], "El «se dice» es la pasiva, *λέγεται*. *Λέει* es «(él) dice». Y con *ότι* va en singular: *λέγονται* no."),
        ch(1, "Elegí: «Se espera que hable el ministro».", "Αναμένεται ___ ο υπουργός.", "να μιλήσει", ["να μιλήσει", "ότι μιλήσει", "να μίλησε"], "Lo que se espera que pase va con *να* + subjuntivo: *να μιλήσει*. *ότι* no lleva subjuntivo, y lo que se espera todavía no pasó: *να μίλησε* no va."),
        ch(1, "¿Qué significa?", "Ο υπουργός φέρεται να παραιτήθηκε.", "El ministro habría renunciado.", ["El ministro habría renunciado.", "El ministro ya renunció.", "El ministro va a renunciar."], "*φέρεται να* marca el rumor: es el «habría» del periodismo. «Renunció», como dato, sería *Ο υπουργός παραιτήθηκε*."),
        ch(1, "Elegí.", "Οι δύο άντρες ___ να μπήκαν από το παράθυρο.", "φέρονται", ["φέρονται", "φέρεται", "φέρνουν"], "*φέρεται* concuerda con el sujeto: dos hombres, plural, *φέρονται*. *φέρνουν* es «traen»."),
        ch(1, "Elegí: «Como se esperaba, la propuesta fue rechazada».", "___, η πρόταση απορρίφθηκε.", "Όπως αναμενόταν", ["Όπως αναμενόταν", "Όπως αναμένεται", "Όπως αναμένονταν"], "«Se esperaba» es pasado: el imperfecto pasivo, *αναμενόταν*. *αναμένεται* es presente, y *αναμένονταν* es plural, pero acá no hay sujeto en plural."),
        li(1, "αναμένεται", ["αναμένεται", "αναμένονται", "αναφέρεται"], "*αναμένεται*: «se espera», en singular. *αναμένονται* es el plural y *αναφέρεται*, «se refiere» o «se menciona»."),
        cz(1, PAS + " (λέω)", "___ ότι ο προπονητής θα φύγει.", "Λέγεται", ["λέγεται"], note="«Se dice que»: la pasiva de *λέω*, *λέγεται*, en singular porque sigue *ότι*."),
        cz(1, "Completá con εκτιμάται o εκτιμώνται.", "___ ότι έφυγαν από την πόλη χιλιάδες άνθρωποι.", "Εκτιμάται", ["εκτιμάται"], note="Con *ότι*, el verbo queda en singular: *εκτιμάται ότι…* Lo que viene después (*χιλιάδες άνθρωποι*) es sujeto de *έφυγαν*, no de *εκτιμάται*."),
        cz(1, "Completá con αναμένεται o αναμένονται.", "Το βράδυ ___ νέες δηλώσεις του πρωθυπουργού.", "αναμένονται", note="El sujeto es *νέες δηλώσεις*, plural: *αναμένονται*, como «se esperan nuevas declaraciones»."),
        cz(1, "Completá con φέρεται o φέρονται.", "Ο κατηγορούμενος ___ να βρίσκεται στο εξωτερικό.", "φέρεται", note="Un solo acusado: *φέρεται*. Es el «estaría» del periodismo: «el acusado estaría en el exterior»."),
        cz(1, "Completá con el aoristo de λέω: «la actriz habría dicho».", "Η ηθοποιός φέρεται να ___ ότι θα σταματήσει το θέατρο.", "είπε", ["έχει πει"], note="Después de *φέρεται να*, lo que se dice que pasó va en pasado: *είπε* (o el perfecto *έχει πει*). Acá *να* no pide subjuntivo."),
        tr(1, "Se dice que el canal va a cerrar.", "Λέγεται ότι το κανάλι θα κλείσει.", ["Λένε ότι το κανάλι θα κλείσει.", "Λένε ότι θα κλείσει το κανάλι.", "Λέγεται πως το κανάλι θα κλείσει.", "Λέγεται ότι θα κλείσει το κανάλι.", "Λέγεται πως θα κλείσει το κανάλι."], "«Se dice que» = *λέγεται ότι* (o *πως*). Y «va a cerrar», una vez: *θα κλείσει*."),
        tr(1, "Se espera que llueva el sábado.", "Αναμένεται να βρέξει το Σάββατο.", ["Αναμένεται ότι θα βρέξει το Σάββατο.", "Το Σάββατο αναμένεται να βρέξει.", "Αναμένεται βροχή το Σάββατο."], "Lo que se espera que pase: *αναμένεται να* + subjuntivo, *να βρέξει*. El verbo, en singular."),
        tr(1, "El ministro habría renunciado (según se dice).", "Ο υπουργός φέρεται να παραιτήθηκε.", ["Ο υπουργός φέρεται να έχει παραιτηθεί.", "Φέρεται να παραιτήθηκε ο υπουργός.", "Φέρεται να έχει παραιτηθεί ο υπουργός."], "El «habría» del rumor es *φέρεται να*, con el pasado: *παραιτήθηκε* o *έχει παραιτηθεί*. Con *θα είχε παραιτηθεί* sería una condición, no un rumor."),
        ty(1, "Pasalo a la pasiva impersonal: «Se estima que…».", "Οι δημοσιογράφοι εκτιμούν ότι ήρθαν χιλιάδες άνθρωποι.", "Εκτιμάται ότι ήρθαν χιλιάδες άνθρωποι.", ["Εκτιμάται πως ήρθαν χιλιάδες άνθρωποι.", "Εκτιμάται ότι ήρθαν χιλιάδες άνθρωποι"], "Se saca quién estima y queda la pasiva en singular: *Εκτιμάται ότι…* Lo demás no cambia."),
        fx(1, "Αναμένεται βροχές στα νησιά.", "Αναμένεται", "Αναμένονται", "concordancia", "El sujeto es *βροχές*, plural: *Αναμένονται βροχές*, como «se esperan lluvias». El singular va solo con *ότι* o *να*."),
        di(1, "Αναμένεται να μιλήσει ο πρωθυπουργός το βράδυ.", note="*Αναμένεται* termina en -αι; *πρωθυπουργός* tiene ω, θ, υ y ου."),
        # parte 2 — las fuentes, las citas, dato / declaración / rumor (36-50)
        ch(2, "Elegí: «según la policía».", "___ την αστυνομία, δεν υπάρχουν τραυματίες.", "Σύμφωνα με", ["Σύμφωνα με", "Σύμφωνα", "Σύμφωνα από"], "«Según» es *σύμφωνα με* + acusativo: sin el *με* no funciona, y *από* no va."),
        ch(2, "¿Qué clase de información es?", "Κυκλοφορούν φήμες ότι ο δήμαρχος θα παραιτηθεί.", "un rumor", ["un rumor", "un dato confirmado", "una declaración del intendente"], "*Κυκλοφορούν φήμες*: «corren rumores». Nadie confirmó nada y el intendente no dijo nada."),
        ch(2, "¿Qué clase de información es?", "«Δεν ήξερα τίποτα», δήλωσε ο δήμαρχος.", "una declaración", ["una declaración", "un dato confirmado", "un rumor"], "Cita y *δήλωσε*: es una declaración. Es seguro que lo dijo; que sea verdad, no lo sabemos."),
        ch(2, "Elegí: el ministerio dijo que los rumores no son ciertos.", "Το υπουργείο ___ τις φήμες.", "διέψευσε", ["διέψευσε", "επιβεβαίωσε", "δημοσίευσε"], "*διαψεύδω* es «desmentir»: aoristo *διέψευσε*. *επιβεβαίωσε* es lo contrario, «confirmó»."),
        li(2, "διέψευσε", ["διέψευσε", "διάβασε", "δήλωσε"], "*διέψευσε*: «desmintió», con el aumento adentro (*δια-* → *διέ-*). *διάβασε* es «leyó» y *δήλωσε*, «declaró»."),
        cz(2, "Completá con la palabra que falta.", "Σύμφωνα ___ πληροφορίες, η κυβέρνηση ετοιμάζει νέο νόμο.", "με", note="«Según» es *σύμφωνα με*. Sin artículo, *πληροφορίες* es una fuente que no se nombra."),
        cz(2, "Completá con el aoristo de δηλώνω.", "«Η απόφαση δεν θα αλλάξει», ___ η υπουργός.", "δήλωσε", note="Después de la cita, el verbo y el sujeto: *δήλωσε η υπουργός*, como «declaró la ministra». El aoristo de *δηλώνω* es *δήλωσα*."),
        cz(2, "Completá con el aoristo de επιβεβαιώνω.", "Η αστυνομία ___ ότι δεν υπάρχουν τραυματίες.", "επιβεβαίωσε", note="*επιβεβαιώνω → επιβεβαίωσα*: el acento sube y no hay aumento adentro. Una confirmación de la policía es un dato."),
        cz(2, "Completá con el aoristo de διαψεύδω.", "Ο προπονητής ___ ότι θα φύγει από την ομάδα.", "διέψευσε", note="*διαψεύδω → διέψευσα*, con la *ε* del aumento entre *δι-* y el verbo: *διέψευσε*. Desmintió que se va."),
        tr(2, "Según el comunicado, el puerto va a cerrar dos días.", "Σύμφωνα με την ανακοίνωση, το λιμάνι θα κλείσει για δύο μέρες.", ["Σύμφωνα με την ανακοίνωση, το λιμάνι θα κλείσει δύο μέρες.", "Σύμφωνα με την ανακοίνωση, το λιμάνι θα μείνει κλειστό για δύο μέρες.", "Σύμφωνα με την ανακοίνωση, το λιμάνι θα μείνει κλειστό δύο μέρες.", "Κατά την ανακοίνωση, το λιμάνι θα κλείσει για δύο μέρες.", "Κατά την ανακοίνωση, το λιμάνι θα κλείσει δύο μέρες."], "*σύμφωνα με* + acusativo: *την ανακοίνωση* (femenina, aunque «el comunicado» sea masculino). *κατά την ανακοίνωση* también vale."),
        tr(2, "«No voy a renunciar», declaró el ministro.", "«Δεν θα παραιτηθώ», δήλωσε ο υπουργός.", ["\"Δεν θα παραιτηθώ\", δήλωσε ο υπουργός.", "Δεν θα παραιτηθώ, δήλωσε ο υπουργός.", "«Δεν πρόκειται να παραιτηθώ», δήλωσε ο υπουργός."], "La cita adelante, el verbo y el sujeto después, como en castellano. «No voy a renunciar», una vez: *Δεν θα παραιτηθώ*."),
        tr(2, "El canal desmintió el rumor.", "Το κανάλι διέψευσε τη φήμη.", ["Το κανάλι διέψευσε την φήμη."], "*διαψεύδω → διέψευσε*, con el aumento adentro. *η φήμη* es femenina: *τη φήμη*."),
        ty(2, "Pasalo a cita textual: la cita adelante, después el verbo y el sujeto.", "Ο δήμαρχος δήλωσε ότι δεν ήξερε τίποτα.", "«Δεν ήξερα τίποτα», δήλωσε ο δήμαρχος.", ["\"Δεν ήξερα τίποτα\", δήλωσε ο δήμαρχος.", "Δεν ήξερα τίποτα, δήλωσε ο δήμαρχος."], "En la cita habla él: la persona cambia (*ήξερε → ήξερα*, semana 33). El verbo de cita va después: *δήλωσε ο δήμαρχος*."),
        fx(2, "Σύμφωνα με του υπουργού, η απόφαση δεν θα αλλάξει.", "του υπουργού", "τον υπουργό", "caso", "*σύμφωνα με* pide acusativo: *σύμφωνα με τον υπουργό*. El genitivo no va después de *με*."),
        di(2, "Σύμφωνα με πληροφορίες, το κανάλι θα κλείσει.", note="*Σύμφωνα* con υ y ω; *πληροφορίες* con η, dos ο y -ίες al final."),
        # más práctica (4.6)
        bl(6, ch(2, "Elegí la forma correcta.", "Ο υπουργός παραιτήθηκε για προσωπικούς ___.", "λόγους", ["λόγους", "λόγια", "λόγοι"], "Son motivos → *οι λόγοι*, en acusativo.")),
        bl(6, ch(2, "Elegí la forma correcta.", "Τα ___ του προέδρου ήταν σκληρά.", "λόγια", ["λόγια", "λόγοι", "λόγους"], "Lo que dijo → *τα λόγια*.")),
        bl(6, cz(2, "Completá.", "Υπάρχουν πολλοί ___ για αυτή την απόφαση. (razones)", "λόγοι", note="Razones → *οι λόγοι*.")),
        bl(6, cz(2, "Completá.", "Με λίγα ___, δεν άλλαξε τίποτα. (palabras)", "λόγια", note="Lo que se dice → *τα λόγια*.")),
        bl(6, cz(2, "Completá.", "Πέρασαν πέντε ___ από τις εκλογές. (años)", "χρόνια", note="Los años → *τα χρόνια*.")),
        bl(6, fx(2, "Παραιτήθηκε για προσωπικά λόγια.", "προσωπικά λόγια", "προσωπικούς λόγους", "lexico", "Son motivos, no palabras: *λόγους*.")),
    ],
    "lecturas": [
        {
            "emoji": "⚓",
            "title": "Η Μικρασιατική Καταστροφή (1922)",
            "tema": "historia",
            "grammar": "Los sustantivos de la prensa (η υποχώρηση, η ανταλλαγή, ο ξεριζωμός), la pasiva (γράφτηκαν, εξαιρέθηκαν, λέγεται) y las fuentes (σύμφωνα με)",
            "text": """
Στις αρχές του εικοστού αιώνα στη Μικρά Ασία ζούσαν πάνω από ένα εκατομμύριο ορθόδοξοι χριστιανοί. Το κέντρο τους ήταν η Σμύρνη, ένα πλούσιο λιμάνι όπου ζούσαν μαζί Έλληνες, Τούρκοι, Αρμένιοι, Εβραίοι και Ευρωπαίοι έμποροι. Οι χριστιανοί ήταν τόσο πολλοί, που οι μουσουλμάνοι την έλεγαν «η άπιστη Σμύρνη».

Μετά τον Πρώτο Παγκόσμιο Πόλεμο οι νικητές επέτρεψαν στην Ελλάδα να στείλει στρατό στη Σμύρνη. Ο ελληνικός στρατός αποβιβάστηκε εκεί τον Μάιο του 1919. Το καλοκαίρι του 1921 προχώρησε βαθιά στην Ανατολία και έφτασε κοντά στην Άγκυρα, αλλά δεν μπόρεσε να την πάρει. Για έναν χρόνο το μέτωπο έμεινε πολύ μακριά από τη θάλασσα, και οι στρατιώτες ήταν κουρασμένοι.

Στις 26 Αυγούστου 1922 ο τουρκικός στρατός του Μουσταφά Κεμάλ επιτέθηκε. Το μέτωπο έσπασε μέσα σε λίγες μέρες και άρχισε η υποχώρηση: οι στρατιώτες έτρεχαν προς τη θάλασσα, και μαζί τους χιλιάδες χωρικοί εγκατέλειπαν τα χωριά τους. Στις 9 Σεπτεμβρίου ο τουρκικός στρατός μπήκε στη Σμύρνη. Τέσσερις μέρες αργότερα ξεκίνησε μια φωτιά που έκαψε τις ελληνικές και τις αρμένικες συνοικίες. Οι τουρκικές και οι εβραϊκές συνοικίες δεν κάηκαν. Δεκάδες χιλιάδες άνθρωποι περίμεναν μέρες ολόκληρες στην προκυμαία, ανάμεσα στη φωτιά και στη θάλασσα, ένα πλοίο για να φύγουν. Πόσοι σκοτώθηκαν δεν είναι γνωστό: οι εκτιμήσεις των ιστορικών διαφέρουν πολύ. Για το ποιος έβαλε τη φωτιά γράφτηκαν πολλά. Οι περισσότεροι ξένοι μάρτυρες κατηγόρησαν τον τουρκικό στρατό, ενώ η τουρκική πλευρά κατηγόρησε τους Αρμένιους και τους Έλληνες.

Τον Ιανουάριο του 1923, στη Λοζάνη της Ελβετίας, η Ελλάδα και η Τουρκία υπέγραψαν μια σύμβαση για την υποχρεωτική ανταλλαγή πληθυσμών. Το κριτήριο δεν ήταν η γλώσσα αλλά η θρησκεία: οι ορθόδοξοι της Τουρκίας θα έφευγαν για την Ελλάδα και οι μουσουλμάνοι της Ελλάδας για την Τουρκία. Πολλοί πρόσφυγες από την Καππαδοκία μιλούσαν τουρκικά, και πολλοί μουσουλμάνοι της Κρήτης μιλούσαν ελληνικά. Εξαιρέθηκαν οι Έλληνες της Κωνσταντινούπολης και οι μουσουλμάνοι της Δυτικής Θράκης. Τον Ιούλιο του ίδιου χρόνου η Συνθήκη της Λοζάνης όρισε τα νέα σύνορα.

Σύμφωνα με την απογραφή του 1928, στην Ελλάδα ζούσαν 1.221.849 πρόσφυγες, σε πληθυσμό περίπου έξι εκατομμυρίων: σχεδόν ένας στους πέντε κατοίκους. Πολλοί εγκαταστάθηκαν στα χωριά της Μακεδονίας που είχαν αφήσει οι μουσουλμάνοι. Άλλοι έχτισαν οικισμούς γύρω από την Αθήνα, τον Πειραιά και τη Θεσσαλονίκη. Έτσι γεννήθηκαν συνοικίες που με το όνομά τους θυμίζουν ακόμα τις χαμένες πατρίδες: η Νέα Σμύρνη, η Νέα Ιωνία, η Νέα Φιλαδέλφεια. Οι πρόσφυγες έφεραν μαζί τους τη μουσική τους, τις συνταγές τους και τη μνήμη του ξεριζωμού.

Στην Τουρκία τα ίδια γεγονότα είναι το τέλος ενός πολέμου για την ανεξαρτησία. Στην Ελλάδα το 1922 λέγεται απλώς «η Καταστροφή».
""".strip(),
            "gloss": {
                "εικοστού": "vigésimo",
                "εκατομμύριο": "un millón",
                "εκατομμυρίων": "millones",
                "άπιστη": "infiel",
                "αποβιβάστηκε": "desembarcó",
                "επιτέθηκε": "atacó",
                "χωρικοί": "campesinos",
                "μάρτυρες": "testigos",
                "υπέγραψαν": "firmaron",
                "σύμβαση": "convenio",
                "υποχρεωτική": "obligatoria",
                "πληθυσμών": "poblaciones",
                "εξαιρέθηκαν": "quedaron exceptuados",
                "απογραφή": "censo",
                "θυμίζουν": "recuerdan, traen a la memoria",
                "χαμένες": "perdidas",
                "αρμένικες": "armenios",
                "εβραϊκές": "judíos",
                "κριτήριο": "criterio",
                "γύρω": "alrededor",
            },
            "questions": [
                ["Πότε έσπασε το ελληνικό μέτωπο;", ["Τον Αύγουστο του 1922", "Το καλοκαίρι του 1921", "Τον Σεπτέμβριο του 1922"], "Τον Αύγουστο του 1922"],
                ["Ποιοι εξαιρέθηκαν από την ανταλλαγή;", ["Οι Έλληνες της Κωνσταντινούπολης και οι μουσουλμάνοι της Δυτικής Θράκης", "Οι χριστιανοί της Καππαδοκίας και οι μουσουλμάνοι της Κρήτης", "Οι Έλληνες της Σμύρνης και οι μουσουλμάνοι της Δυτικής Θράκης"], "Οι Έλληνες της Κωνσταντινούπολης και οι μουσουλμάνοι της Δυτικής Θράκης"],
                ["Τι λέει η απογραφή του 1928;", ["Ένας στους πέντε κατοίκους ήταν πρόσφυγας.", "Ένας στους έξι κατοίκους ήταν πρόσφυγας.", "Πέντε εκατομμύρια κάτοικοι ήταν πρόσφυγες."], "Ένας στους πέντε κατοίκους ήταν πρόσφυγας."],
            ],
            "vf": [
                ["Πολλοί πρόσφυγες από την Καππαδοκία μιλούσαν τουρκικά.", "σωστό"],
                ["Ξέρουμε πόσοι άνθρωποι σκοτώθηκαν στη Σμύρνη.", "λάθος", "Πόσοι σκοτώθηκαν δεν είναι γνωστό"],
                ["Οι περισσότεροι πρόσφυγες ταξίδεψαν με ελληνικά πλοία.", "δεν αναφέρεται"],
                ["Η ανταλλαγή έγινε με κριτήριο τη θρησκεία.", "σωστό"],
                ["Η Νέα Σμύρνη είναι η πιο μεγάλη από αυτές τις συνοικίες.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los sustantivos que nombran una acción (los que salen de un verbo: -ση, -ξη, -μός, -ή)",
                     "targets": ["υποχώρηση", "εκτιμήσεις", "σύμβαση", "ανταλλαγή", "απογραφή", "ξεριζωμού", "καταστροφή"]},
        },
        {
            "emoji": "📰",
            "title": "Το ίδιο γεγονός σε τρεις εφημερίδες",
            "tema": "política",
            "grammar": "Titulares, la pasiva impersonal (αναμένεται, εκτιμάται), φέρεται να y las fuentes (σύμφωνα με)",
            "text": """
Τη Δευτέρα το δημοτικό συμβούλιο μιας μεγάλης ελληνικής πόλης αποφάσισε κάτι απλό: από τον Σεπτέμβριο η κεντρική πλατεία και οι δρόμοι γύρω της θα κλείσουν για τα αυτοκίνητα. Την Τρίτη το πρωί τρεις εφημερίδες της πόλης έγραψαν για το ίδιο γεγονός, αλλά με πολύ διαφορετικούς τίτλους.

Η πρώτη έγραψε στο πρωτοσέλιδο: «Κλείνει για τα αυτοκίνητα η κεντρική πλατεία». Η δεύτερη: «Χάος στο κέντρο: οι έμποροι στα κάγκελα». Η τρίτη: «Ο δήμαρχος χαρίζει την πόλη στους πεζούς».

Ο πρώτος τίτλος λέει μόνο το γεγονός. Το άρθρο δίνει τα στοιχεία: πότε, πού και πώς. Σύμφωνα με την ανακοίνωση του δήμου, τα λεωφορεία και τα ταξί θα περνάνε κανονικά, και οι κάτοικοι θα μπορούν να μπαίνουν με το αυτοκίνητό τους τη νύχτα. Ο συντάκτης δημοσιεύει και δύο δηλώσεις: του δημάρχου, που μιλάει για «μια πόλη για τους ανθρώπους», και του προέδρου των εμπόρων, που φοβάται ότι τα μαγαζιά θα χάσουν πελάτες.

Η δεύτερη εφημερίδα δεν δίνει στοιχεία. Γράφει ότι «αναμένεται χάος» και ότι «εκτιμάται ότι δεκάδες μαγαζιά θα κλείσουν», αλλά δεν λέει ποιος το εκτιμά. Στο τέλος προσθέτει και μια φήμη: ο δήμαρχος φέρεται να θέλει να γίνει βουλευτής και να ψάχνει ψήφους στους νέους. Ποια είναι η πηγή; «Πληροφορίες», δηλαδή κανένας με όνομα.

Η τρίτη εφημερίδα παρουσιάζει μια δημοσκόπηση: εφτά στους δέκα κατοίκους είναι υπέρ. Δεν γράφει όμως ποιος έκανε τη δημοσκόπηση ούτε πόσους ανθρώπους ρώτησε. Και για τους εμπόρους, ούτε μία λέξη.

Καμία από τις τρεις εφημερίδες δεν έγραψε ψέματα για την απόφαση. Η διαφορά είναι τι διάλεξε να πει η καθεμία και πώς το είπε. Γι' αυτό ένας καλός αναγνώστης κάνει πάντα τρεις ερωτήσεις. Είναι γεγονός, δήλωση ή φήμη; Ποια είναι η πηγή; Και τι λείπει;

Την Τετάρτη ο δήμος έβγαλε νέα ανακοίνωση και διέψευσε τη φήμη για τον δήμαρχο. Ο ίδιος δεν θέλησε να τη σχολιάσει. Η δεύτερη εφημερίδα δημοσίευσε τη διάψευση την Πέμπτη, στη σελίδα δεκαοχτώ, σε δέκα γραμμές.
""".strip(),
            "gloss": {
                "δημοτικό": "municipal",
                "συμβούλιο": "concejo",
                "έμποροι": "comerciantes",
                "εμπόρων": "comerciantes",
                "προέδρου": "del presidente",
                "κάγκελα": "rejas (στα κάγκελα: furiosos, en pie de guerra)",
                "χαρίζει": "regala",
                "πεζούς": "peatones",
                "στοιχεία": "datos",
                "κανονικά": "normalmente",
                "πελάτες": "clientes",
                "βουλευτής": "diputado",
                "ψήφους": "votos",
                "διάλεξε": "eligió",
                "καθεμία": "cada una",
                "απλό": "simple",
                "γύρω": "alrededor",
                "χάος": "caos",
                "γραμμές": "renglones",
            },
            "questions": [
                ["Ποιος τίτλος λέει μόνο το γεγονός;", ["ο πρώτος", "ο δεύτερος", "ο τρίτος"], "ο πρώτος"],
                ["Από πού βγαίνει η φήμη για τον δήμαρχο;", ["από «πληροφορίες» χωρίς όνομα", "από την ανακοίνωση του δήμου", "από τον πρόεδρο των εμπόρων"], "από «πληροφορίες» χωρίς όνομα"],
                ["Τι λείπει από την τρίτη εφημερίδα;", ["η γνώμη των εμπόρων", "η γνώμη των κατοίκων", "η απόφαση του δημάρχου"], "η γνώμη των εμπόρων"],
            ],
            "vf": [
                ["Τα λεωφορεία θα μπορούν να περνάνε από την πλατεία.", "σωστό"],
                ["Η δεύτερη εφημερίδα λέει ποιος εκτιμά ότι θα κλείσουν μαγαζιά.", "λάθος", "αλλά δεν λέει ποιος το εκτιμά"],
                ["Ο πρόεδρος των εμπόρων έχει μαγαζί στην πλατεία.", "δεν αναφέρεται"],
                ["Οι κάτοικοι δεν θα μπορούν ποτέ να μπαίνουν με αυτοκίνητο.", "λάθος", "οι κάτοικοι θα μπορούν να μπαίνουν με το αυτοκίνητό τους τη νύχτα"],
                ["Η δεύτερη εφημερίδα έβαλε τη διάψευση στο πρωτοσέλιδο.", "λάθος", "δημοσίευσε τη διάψευση την Πέμπτη, στη σελίδα δεκαοχτώ"],
            ],
            "hunt": {"label": "Tocá las palabras que nombran una clase de información (dato, declaración, rumor, desmentido…) o su fuente",
                     "targets": ["γεγονός", "στοιχεία", "ανακοίνωση", "δηλώσεις", "δήλωση", "φήμη", "πηγή", "πληροφορίες", "δημοσκόπηση", "διάψευση"]},
        },
    ],
}

WEEK["can"] = [
    ("Leer un titular y pasar un verbo a sustantivo: Παραιτήθηκε ο υπουργός, η αύξηση των τιμών", [1, 2, 8, 10, 13, 15, 16]),
    ("Decir «se dice», «se espera», «se estima» con la pasiva: λέγεται ότι, αναμένεται να, αναμένονται", [18, 19, 26, 27, 30, 31, 33, 34]),
    ("Contar un rumor con φέρεται να, sin el «habría» del castellano", [21, 22, 28, 29, 32]),
    ("Citar la fuente y distinguir dato, declaración y rumor: σύμφωνα με, «…», δήλωσε, διέψευσε", [36, 37, 38, 41, 42, 45, 46, 48, 49]),
]
