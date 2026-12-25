# -*- coding: utf-8 -*-
"""Semana 36 — Ξανα-, συν-, -τητα.  Formación de palabras: prefijos (ξανα-, ξε-, συν-, προ-, υπερ-, αντι-),
sufijos (-τής / -τρια, -ση, -μός, -τητα, -ικός, -σιμος), la α- que niega, diminutivos (-άκι, -ούλα, -ίτσα)
y compuestos (ασπρόμαυρος, μακρυμάλλης)."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

WEEK = {
    "week": 36,
    "title": "Ξανα-, συν-, -τητα",
    "level": "B2",
    "focus": "Desarmar palabras: una raíz y unas piezas que se pegan adelante (ξανα-, ξε-, συν-, προ-, υπερ-, αντι-) y atrás (-τής / -τρια, -ση, -μός, -τητα, -ικός, -σιμος). Con pocas piezas adivinás cientos de palabras, y el castellano te ayuda, porque copió muchas: hiper-, anti-, -ismo, la a- de «ateo».",
    "fare": "Hablar del trabajo y de las profesiones (la programadora, el enfermero, la vendedora), de internet (la página web, la contraseña, descargar), y deducir el sentido de una palabra nueva a partir de sus piezas.",
    "tema": "Prefijos (ξαναβλέπω, ξεκλειδώνω, συνεργάζομαι, προβλέπω, υπερβάλλω, αντιδράω), sufijos (ο πωλητής / η πωλήτρια, η πώληση, ο λογαριασμός, η ποιότητα, ιστορικός, χρήσιμος), la α- que niega (άχρηστος, άνεργος), diminutivos (το σπιτάκι, η γατούλα, η βολτίτσα) y compuestos (ασπρόμαυρος, η ιστοσελίδα); palabras que viajaron, el teletrabajo",
    "keys": [
        "*ξανα-* es «otra vez»: *ξαναβλέπω, ξαναδιαβάζω, ξαναγράφω* (aoristo *ξανάγραψα*). *ξε-* deshace: *κλειδώνω → ξεκλειδώνω*.",
        "*συν-* es «con-»: *συνεργάζομαι*; delante de π, β, φ, μ se vuelve *συμ-* (*συμφωνώ*) y delante de κ, γ, χ, *συγ-* (*ο συγγραφέας*).",
        "En el aoristo, el aumento queda entre el prefijo y el verbo: *προβλέπω → προέβλεψα*, *υπερβάλλω → υπερέβαλα*, *αντιδράω → αντέδρασα*.",
        "El que hace algo: *-τής / -της* y, para una mujer, *-τρια*: *ο πωλητής, η πωλήτρια*. La acción: *-ση* (femenino: *η πώληση*) y *-μός* (masculino: *ο λογαριασμός*).",
        "*-τητα* es la «-dad» del castellano: *η ποιότητα* (calidad), *η ποσότητα* (cantidad), *η ταχύτητα* (velocidad), *η δυνατότητα* (posibilidad).",
        "*-άκι* vuelve neutra cualquier palabra: *ο σκύλος → το σκυλάκι*. *-ούλα* e *-ίτσα* dejan el femenino: *η γατούλα, η βολτίτσα*.",
    ],
    "lesson": {
        "intro": "Ya sabés más griego del que creés: *πρόβλημα, δημοκρατία, κρίση, οικονομία*. Esta semana aprendés a desarmar palabras. Cada una tiene una raíz (*η ρίζα*) y unas piezas que se pegan adelante (prefijos) o atrás (sufijos). Con pocas piezas adivinás cientos de palabras nuevas: si sabés *δυνατός* (posible) y que *-τητα* es «-dad», ya sabés *η δυνατότητα*, «la posibilidad». Y el castellano te ayuda, porque copió muchas de estas piezas del griego: «hiper-», «anti-», «-ismo», la «a-» de «ateo». Todo esto, con las palabras del trabajo y de internet.",
        "parts": [
            {"h": "Prefijos: ξανα-, ξε-, συν-, προ-, υπερ-, αντι-", "blocks": [0, 1]},
            {"h": "Sufijos de sustantivos: -τής / -τρια, -ση, -μός, -τητα", "blocks": [2, 3, 4]},
            {"h": "Adjetivos, diminutivos y compuestos", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "Ξανα- y ξε-: hacer otra vez, deshacer",
                "r": "El castellano tiene «re-» (releer, reescribir) y «des-» (desatar, desvestirse). El griego tiene **ξανα-**, que se pega adelante de casi cualquier verbo y quiere decir «otra vez»: *βλέπω → ξαναβλέπω* (volver a ver), *διαβάζω → ξαναδιαβάζω*, *γράφω → ξαναγράφω*. Se conjuga igual que el verbo simple: *να ξαναδώ, ξαναείδα*. En el aoristo de los regulares el acento sube, como siempre, a la antepenúltima, y el aumento desaparece: *έγραψα → ξανάγραψα*. **ξε-** hace lo contrario de lo que dice el verbo: *κλειδώνω* (cerrar con llave) → *ξεκλειδώνω* (abrir con llave); *ντύνομαι* → *ξεντύνομαι* (desvestirse). Y a veces quiere decir «separar, sacar afuera»: *χωρίζω* (separar) → *ξεχωρίζω* (distinguir; destacarse).",
                "table": {"head": ["Verbo", "Con el prefijo", "Aoristo", "Qué agrega"], "rows": [
                    ["βλέπω", "ξαναβλέπω", "ξαναείδα (να ξαναδώ)", "otra vez"],
                    ["διαβάζω", "ξαναδιαβάζω", "ξαναδιάβασα", "otra vez"],
                    ["γράφω", "ξαναγράφω", "ξανάγραψα", "otra vez"],
                    ["κλειδώνω", "ξεκλειδώνω", "ξεκλείδωσα", "lo contrario"],
                    ["ντύνομαι", "ξεντύνομαι", "ξεντύθηκα", "lo contrario"],
                    ["χωρίζω", "ξεχωρίζω", "ξεχώρισα", "separar de los demás: distinguir"],
                ]},
                "ex": [
                    ["Θέλω να *ξαναδώ* αυτή την ταινία.", "Quiero volver a ver esta película."],
                    ["*Ξανάγραψα* το μήνυμα τρεις φορές.", "Reescribí el mensaje tres veces."],
                    ["*Κλείδωσες* την πόρτα; — Ναι, και τώρα δεν μπορώ να την *ξεκλειδώσω*!", "¿Cerraste la puerta con llave? — Sí, ¡y ahora no la puedo abrir!"],
                    ["Τα δύο κρασιά μοιάζουν πολύ: δεν μπορώ να τα *ξεχωρίσω*.", "Los dos vinos se parecen mucho: no los puedo distinguir."],
                    ["Το παιδί *ξεντύθηκε* και μπήκε στο μπάνιο.", "El chico se desvistió y se metió en el baño."],
                ],
                "warn": "No todo «re-» es *ξανα-*: «recordar» es *θυμάμαι*, «resolver» es *λύνω*, «reaccionar» es *αντιδράω*. *ξανα-* es solo «otra vez». Y en el aoristo no le dejes el aumento adentro: es *ξανάγραψα*, con el acento en la α de ξανα-. Si dudás, tenés la salida fácil: el adverbio *ξανά* después del verbo (*έγραψα ξανά*) dice lo mismo.",
                "tip": "*ξανα-* es el mismo *ξανά* (otra vez) que ya conocés, pegado al verbo. Y *κλειδώνω* sale de *το κλειδί*: el verbo que «pone la llave»; con *ξε-* se la sacás.",
                "q": [
                    q("«Volver a leer» es…", "ξαναδιαβάζω", ["ξαναδιαβάζω", "διαβάζω", "συνεχίζω να διαβάζω"],
                      why="*ξανα-* es «otra vez», pegado al verbo; *συνεχίζω να διαβάζω* es seguir leyendo."),
                    q("*ξεκλειδώνω* quiere decir…", "abrir con llave", ["abrir con llave", "volver a cerrar con llave", "perder la llave"],
                      why="*Ξε-* deshace: *κλειδώνω* es cerrar con llave, *ξεκλειδώνω*, abrir. *Ξανα-* es «otra vez»."),
                    q("«No los puedo distinguir» es *Δεν μπορώ να τους…*", "ξεχωρίσω", ["ξεχωρίσω", "κλειδώσω", "ξαναγράψω"],
                      why="*χωρίζω* es separar, y *ξεχωρίζω*, separar una cosa de otra con la vista."),
                ],
            },
            {
                "h": "Συν-, προ-, υπερ-, αντι-: los que el castellano ya conoce",
                "r": "Estos cuatro los conocés del castellano, porque son los mismos. **συν-** es «con-, co-»: *συνεργάζομαι* (colaborar, trabajar con otros), *η συνεργασία, ο συνεργάτης*. **προ-** es «pre-, pro-»: *προβλέπω* (prever). **υπερ-** es «hiper-, super-»: *υπερβάλλω* (exagerar: tirar más allá), *η υπερβολή*. **αντι-** es «anti-, contra-»: *αντιδράω* (reaccionar: actuar en contra), *η αντίδραση*. Dos detalles. *συν-* cambia según la letra que sigue, como «con-» en «componer» y «colaborar»: *συμ-* delante de π, β, φ, μ (*συμφωνώ*), *συγ-* delante de κ, γ, χ (*ο συγγραφέας*), *συλ-* delante de λ. Y en el aoristo, **el aumento va en el medio**, entre el prefijo y el verbo: *προ-έ-βλεψα, υπερ-έ-βαλα*; la ι de *αντι-* se cae delante de esa ε: *αντέδρασα*.",
                "table": {"head": ["Prefijo", "Castellano", "Presente", "Aoristo"], "rows": [
                    ["συν-", "con-, co-", "συνεργάζομαι", "συνεργάστηκα (να συνεργαστώ)"],
                    ["προ-", "pre-, pro-", "προβλέπω", "προέβλεψα (να προβλέψω)"],
                    ["υπερ-", "hiper-, super-", "υπερβάλλω", "υπερέβαλα (να υπερβάλω)"],
                    ["αντι-", "anti-, contra-", "αντιδράω", "αντέδρασα (να αντιδράσω)"],
                ]},
                "ex": [
                    ["*Συνεργάζομαι* με μια εταιρεία της Αθήνας.", "Colaboro con una empresa de Atenas."],
                    ["Κανείς δεν *προέβλεψε* την κρίση.", "Nadie previó la crisis."],
                    ["Μην *υπερβάλλεις*! Δεν ήταν τόσο άσχημα.", "¡No exageres! No fue tan feo."],
                    ["Πώς *αντέδρασε* ο διευθυντής;", "¿Cómo reaccionó el director?"],
                    ["Η *συνεργασία* μας ήταν πολύ καλή.", "Nuestra colaboración fue muy buena."],
                ],
                "warn": "El aumento no va adelante de todo: *προέβλεψα*, no *έπροβλεψα*. Y *υπερβάλλω* lleva λλ en el presente, pero una sola λ en el aoristo y en el subjuntivo: *υπερέβαλα, να υπερβάλω*. Con *μην* valen las dos: *μην υπερβάλλεις* (no te pases de exagerado, en general) y *μην υπερβάλεις* (esta vez).",
                "tip": "*η υπερβολή* es la «hipérbole» de las clases de lengua: decir más de lo que es. *βάλλω* es «tirar»: está en «balística» y en *το πρόβλημα*, lo que te tiran adelante. Y en *η αντίδραση* está *η δράση* (la acción), la misma raíz de «drama»: la acción en el teatro.",
                "q": [
                    q("«Previó» es…", "προέβλεψε", ["προέβλεψε", "προβλέπει", "προβλέψει"],
                      why="El aumento va adentro, después de *προ-*: *προ-έ-βλεψε*."),
                    q("*συν-* delante de φ se escribe…", "συμ-", ["συμ-", "συγ-", "συλ-"],
                      why="La ν se acomoda a la que sigue: con φ, μ (*συμφωνώ*); con κ, γ; con λ, λ."),
                    q("«¡No exageres!» es…", "Μην υπερβάλλεις!", ["Μην υπερβάλλεις!", "Μην προβλέπεις!", "Μην συνεργάζεσαι!"],
                      why="*υπερ-* es «de más»: *υπερβάλλω*, exagerar; *προβλέπω* es prever."),
                ],
            },
            {
                "h": "Ο πωλητής, η πωλήτρια: el que hace",
                "r": "El castellano arma «el que hace» con «-dor, -tor»: vender → vendedor, programar → programador. El griego usa **-τής** o **-της**: *πουλάω / πωλώ → ο πωλητής* (el vendedor), *προγραμματίζω → ο προγραμματιστής*, *νοσηλεύω* (cuidar enfermos) *→ ο νοσηλευτής*, *εργάζομαι → ο εργάτης* (el obrero), *ο συνεργάτης*. Para una mujer, la terminación casi siempre es **-τρια**, como la «-triz» de «actriz»: *η πωλήτρια, η προγραμματίστρια, η νοσηλεύτρια, η εργάτρια*. Se declinan como *ο μαθητής* y *η μαθήτρια*: *οι πωλητές, των πωλητών; οι πωλήτριες*. El acento no se adivina: unos lo llevan al final (*πωλητής, νοσηλευτής*) y otros no (*εργάτης, συνεργάτης*). En el femenino va siempre antes de -τρια: *πωλήτρια, εργάτρια*.",
                "table": {"head": ["Masculino", "Femenino", "Plural masculino", "Plural femenino"], "rows": [
                    ["ο πωλητής", "η πωλήτρια", "οι πωλητές", "οι πωλήτριες"],
                    ["ο προγραμματιστής", "η προγραμματίστρια", "οι προγραμματιστές", "οι προγραμματίστριες"],
                    ["ο νοσηλευτής", "η νοσηλεύτρια", "οι νοσηλευτές", "οι νοσηλεύτριες"],
                    ["ο εργάτης", "η εργάτρια", "οι εργάτες", "οι εργάτριες"],
                    ["ο δικηγόρος", "η δικηγόρος", "οι δικηγόροι", "οι δικηγόροι"],
                ]},
                "ex": [
                    ["Η αδελφή μου είναι *προγραμματίστρια*.", "Mi hermana es programadora."],
                    ["Ο *πωλητής* μάς έδειξε τρία κινητά.", "El vendedor nos mostró tres celulares."],
                    ["Οι *νοσηλευτές* του νοσοκομείου δουλεύουν και τη νύχτα.", "Los enfermeros del hospital trabajan también de noche."],
                    ["Οι *εργάτες* του λιμανιού σταμάτησαν τη δουλειά.", "Los obreros del puerto pararon el trabajo."],
                    ["Η *δικηγόρος* μου είναι πολύ καλή.", "Mi abogada es muy buena."],
                ],
                "warn": "El femenino de los -τής no es *-τή*: *η πωλητή* no existe; es *η πωλήτρια*. Y al revés: las profesiones en -ος no cambian para una mujer, cambia solo el artículo: *η δικηγόρος, η μηχανικός* (la ingeniera), *η γιατρός*. *η μηχανική* es otra cosa: la ingeniería, la disciplina.",
                "tip": "*ο εργάτης, η εργασία, συνεργάζομαι*: todo sale de *το έργο* (la obra), que está en «energía» (la fuerza que trabaja adentro), «ergonomía» y «alergia» (*άλλο* + *έργο*: una reacción distinta de la normal).",
                "more": ["*ο μηχανικός* es el ingeniero y también el mecánico: lo distingue la frase (*μηχανικός αυτοκινήτων*, mecánico de autos). Las profesiones van sin artículo después de *είμαι*, como en castellano: *είναι δικηγόρος*."],
                "q": [
                    q("«La vendedora» es…", "η πωλήτρια", ["η πωλήτρια", "η πώληση", "η πωλητής"],
                      why="La que vende es *η πωλήτρια*. *Η πώληση* es la venta, y *πωλητής*, el varón."),
                    q("«Los obreros» es…", "οι εργάτες", ["οι εργάτες", "τους εργάτες", "οι εργάτης"],
                      why="*εργάτης* hace el plural en *-ες*: *οι εργάτες*."),
                    q("«Mi hermana es abogada» es *Η αδελφή μου είναι…*", "δικηγόρος", ["δικηγόρος", "δικηγόροι", "δικηγόρου"],
                      why="*δικηγόρος* es igual para los dos: cambia solo el artículo, *η δικηγόρος*."),
                ],
            },
            {
                "h": "Η πώληση, ο λογαριασμός: la acción hecha sustantivo",
                "r": "Del verbo sale el nombre de la acción. El castellano usa «-ción» o «-sis» (reaccionar → reacción; crisis, análisis). El griego usa sobre todo **-ση**, femenino como *η λύση*, y **-μός**, masculino. El truco: se arman con el tema del aoristo, el de *να*. *να πωλήσω → η πώληση* (la venta), *να αντιδράσω → η αντίδραση*, *να δηλώσω → η δήλωση*, *να συζητήσω → η συζήτηση*. Con los verbos en -ίζω y -άζω sale muchas veces -μός: *να λογαριάσω → ο λογαριασμός*, *να ορίσω → ο ορισμός* (la definición). Y **-ισμός** es el «-ismo» del castellano: *ο τουρισμός, ο ρατσισμός*. Los -ση de tres sílabas o más llevan el acento en la antepenúltima, y todos se declinan como *η λύση*: *της πώλησης, οι πωλήσεις, των πωλήσεων*.",
                "table": {"head": ["Verbo (να…)", "Sustantivo", "Castellano"], "rows": [
                    ["να πωλήσω", "η πώληση", "la venta"],
                    ["να αντιδράσω", "η αντίδραση", "la reacción"],
                    ["να δηλώσω", "η δήλωση", "la declaración"],
                    ["να συζητήσω", "η συζήτηση", "la conversación, el debate"],
                    ["να λογαριάσω", "ο λογαριασμός", "la cuenta"],
                    ["να ορίσω", "ο ορισμός", "la definición"],
                ]},
                "ex": [
                    ["Οι *πωλήσεις* του μαγαζιού έπεσαν φέτος.", "Las ventas del negocio bajaron este año."],
                    ["Δεν περίμενα τέτοια *αντίδραση*.", "No esperaba semejante reacción."],
                    ["Τα νησιά ζουν από τον *τουρισμό*.", "Las islas viven del turismo."],
                    ["Ποιος είναι ο *ορισμός* της δημοκρατίας;", "¿Cuál es la definición de democracia?"],
                    ["Η *κρίση* του 2010 άλλαξε τη ζωή πολλών Ελλήνων.", "La crisis de 2010 cambió la vida de muchos griegos."],
                ],
                "warn": "Ojo con el género, que el castellano no ayuda: «el análisis», «el énfasis» son masculinos, pero en griego todos los -ση son femeninos: *η ανάλυση, η κρίση*. Al revés, «la cuenta», «la definición» son femeninos, y *ο λογαριασμός, ο ορισμός* son masculinos. Y el acento: *η πώληση* (πώ-), no *πωλήση*.",
                "tip": "*η κρίση* viene de *κρίνω*, «juzgar, separar»: la misma raíz de «criterio» y «crítica». Por eso *κρίση* es también «el juicio, el criterio»: *έχει καλή κρίση*, tiene buen criterio.",
                "q": [
                    q("«La venta» es…", "η πώληση", ["η πώληση", "ο πωλητής", "η πωλήτρια"],
                      why="De *πωλώ* sale *πώληση*, con *-ση*, y es femenina."),
                    q("«La reacción» es…", "η αντίδραση", ["η αντίδραση", "η αντίσταση", "η δράση"],
                      why="Es *αντι-*, «contra», más *δράση*, «acción»; *αντίσταση* es la resistencia."),
                    q("¿Qué género tiene *ορισμός* (la definición)?", "masculino", ["masculino", "femenino", "neutro"],
                      why="Termina en *-μός*, y todos los de *-μός* son masculinos."),
                ],
            },
            {
                "h": "Η ποιότητα: la «-dad» del castellano",
                "r": "Acá el castellano te da casi todo: **-τητα** es «-dad». *ποιος* (cuál, de qué clase) → *η ποιότητα*, «la calidad»; *πόσος* → *η ποσότητα*, «la cantidad»; *δυνατός* (posible) → *η δυνατότητα*, «la posibilidad»; *ταχύς* (veloz) → *η ταχύτητα*, «la velocidad». Se arma sobre el adjetivo: se saca la terminación y se pone *-ότητα* (o *-ύτητα* en los de -ύς). Todas son **femeninas** y llevan el acento en la antepenúltima: *η ποιότητα, της ποιότητας, οι ποιότητες*. En el genitivo plural el acento baja una sílaba: *των ποιοτήτων*.",
                "table": {"head": ["Adjetivo", "Sustantivo", "Castellano"], "rows": [
                    ["ποιος", "η ποιότητα", "la calidad"],
                    ["πόσος", "η ποσότητα", "la cantidad"],
                    ["δυνατός", "η δυνατότητα", "la posibilidad"],
                    ["ταχύς", "η ταχύτητα", "la velocidad"],
                    ["πραγματικός", "η πραγματικότητα", "la realidad"],
                    ["ικανός", "η ικανότητα", "la capacidad"],
                ]},
                "ex": [
                    ["Αυτό το ψωμί είναι καλής *ποιότητας*.", "Este pan es de buena calidad."],
                    ["Η *ταχύτητα* του ίντερνετ στο χωριό δεν είναι καλή.", "La velocidad de internet en el pueblo no es buena."],
                    ["Έχετε τη *δυνατότητα* να πληρώσετε με κάρτα.", "Tienen la posibilidad de pagar con tarjeta."],
                    ["Το όνειρο είναι ωραίο, αλλά η *πραγματικότητα* είναι άλλη.", "El sueño es lindo, pero la realidad es otra."],
                    ["Μια μικρή *ποσότητα* ζάχαρης φτάνει.", "Alcanza con una cantidad chica de azúcar."],
                ],
                "warn": "*ποιότητα* y *ποσότητα* se diferencian en una letra: *ποι-* viene de «cuál» (calidad) y *ποσ-* de «cuánto» (cantidad). Y la terminación se escribe con η: *-τητα*, no *-τιτα*.",
                "tip": "No es casualidad: en un diálogo de Cicerón, la palabra latina *qualitas* (de *qualis*, «cuál») aparece como invento nuevo para traducir el *ποιότης* de los filósofos griegos. De ahí sale «calidad», que es, pieza por pieza, *ποιότητα*.",
                "q": [
                    q("«La cantidad» es…", "η ποσότητα", ["η ποσότητα", "η ποιότητα", "η ισότητα"],
                      why="*ποσότητα* sale de *πόσο*, «cuánto»; *ποιότητα*, de *ποιος*, es la calidad."),
                    q("«De buena calidad» es…", "καλής ποιότητας", ["καλής ποιότητας", "καλή ποιότητας", "καλής ποιότητα"],
                      why="«De calidad» es genitivo, y el adjetivo también: *καλής ποιότητας*."),
                ],
            },
            {
                "h": "-ικός, -σιμος y la α- que niega",
                "r": "Tres piezas para armar adjetivos. **-ικός** es el «-ico» del castellano: *η ιστορία → ιστορικός*, *η οικονομία → οικονομικός*, *η πολιτική → πολιτικός*. **-σιμος** es «-ble», lo que se puede hacer: *χρήσιμος* (útil, de *η χρήση*, el uso), *πόσιμος* (potable: *πόσιμο νερό*), *διαθέσιμος* (disponible). Y **α-** (*αν-* delante de vocal) niega, como la «a-» de «ateo» o «anónimo»: *άχρηστος* (inútil), *άνεργος* (sin trabajo, de *το έργο*), *άγνωστος* (desconocido). Con α- el acento suele subir a la antepenúltima: *άχρηστος, άνεργος, άγνωστος*.",
                "table": {"head": ["Base", "Palabra nueva", "Castellano"], "rows": [
                    ["η ιστορία", "ιστορικός", "histórico"],
                    ["η οικονομία", "οικονομικός", "económico"],
                    ["η χρήση", "χρήσιμος", "útil"],
                    ["πίνω", "πόσιμος", "potable"],
                    ["η χρήση", "άχρηστος", "inútil"],
                    ["το έργο", "άνεργος", "desocupado"],
                    ["γνωστός", "άγνωστος", "desconocido"],
                ]},
                "ex": [
                    ["Αυτό το λεξικό είναι πολύ *χρήσιμο*.", "Este diccionario es muy útil."],
                    ["Το νερό εδώ είναι *πόσιμο*.", "El agua acá es potable."],
                    ["Ο αδελφός μου είναι *άνεργος* εδώ και έναν χρόνο.", "Mi hermano está desocupado desde hace un año."],
                    ["Το παλιό μου κινητό είναι *άχρηστο*: δεν ανοίγει.", "Mi celular viejo es inútil: no prende."],
                    ["Η Ακρόπολη είναι το πιο γνωστό *ιστορικό* μνημείο της Αθήνας.", "La Acrópolis es el monumento histórico más conocido de Atenas."],
                ],
                "warn": "«Inútil» no es *αχρήσιμος*: la α- se pega a otra forma, *άχρηστος*. Aprendelo como palabra entera. Y *οικονομικός* es «económico» en los dos sentidos: de la economía y barato (*ένα οικονομικό ξενοδοχείο*).",
                "tip": "La α- negativa es la de «ateo» (*άθεος*, sin dios), «anarquía» (*η αναρχία*, sin jefe) y «anónimo» (*ανώνυμος*, sin nombre). Y hay otra negación antigua, *ου*, que vive en *η ουτοπία*: *ου* (no) + *ο τόπος* (el lugar), «el lugar que no existe».",
                "q": [
                    q("«Útil» es…", "χρήσιμος", ["χρήσιμος", "άχρηστος", "χρήστης"],
                      why="*-σιμος* es «que sirve para»: *χρήσιμος*; *άχρηστος*, con *α-*, es «inútil»."),
                    q("«Agua potable» es…", "πόσιμο νερό", ["πόσιμο νερό", "πόσιμος νερό", "πόσιμη νερό"],
                      why="*νερό* es neutro: *πόσιμο*."),
                    q("«Desconocido» es…", "άγνωστος", ["άγνωστος", "διάσημος", "γνωστός"],
                      why="La *ά-* niega y se lleva el acento: *γνωστός*, *άγνωστος*."),
                ],
            },
            {
                "h": "Diminutivos: -άκι, -ούλα, -ίτσα",
                "r": "En castellano el diminutivo conserva el género: «el perro → el perrito». En griego, **-άκι** sirve para casi cualquier palabra y la vuelve **neutra**: *ο σκύλος → το σκυλάκι*, *ο καφές → το καφεδάκι*, *το σπίτι → το σπιτάκι*, *το παιδί → το παιδάκι*. Los femeninos tienen además **-ούλα** e **-ίτσα**, que siguen siendo femeninos: *η γάτα → η γατούλα*, *η μπλούζα → η μπλουζίτσα*, *η βόλτα → η βολτίτσα*. Y como en castellano, el diminutivo no siempre achica: también es cariño (*η μανούλα μου*) o le baja el tono a una invitación (*ένα καφεδάκι;*). El plural: *τα σπιτάκια, οι γατούλες, οι μπλουζίτσες*.",
                "table": {"head": ["Palabra", "Diminutivo", "Plural"], "rows": [
                    ["ο σκύλος", "το σκυλάκι", "τα σκυλάκια"],
                    ["ο καφές", "το καφεδάκι", "τα καφεδάκια"],
                    ["το σπίτι", "το σπιτάκι", "τα σπιτάκια"],
                    ["η γάτα", "η γατούλα", "οι γατούλες"],
                    ["η μπλούζα", "η μπλουζίτσα", "οι μπλουζίτσες"],
                ]},
                "ex": [
                    ["Έχουμε ένα *σπιτάκι* στη Νάξο.", "Tenemos una casita en Naxos."],
                    ["Θα πιούμε ένα *καφεδάκι*;", "¿Nos tomamos un cafecito?"],
                    ["Το *σκυλάκι* του γείτονα είναι πολύ γλυκό.", "El perrito del vecino es muy dulce."],
                    ["Η *γατούλα* κοιμάται στον καναπέ.", "La gatita duerme en el sillón."],
                    ["Πάμε μια *βολτίτσα* στην παραλία;", "¿Vamos a dar una vueltita por la playa?"],
                ],
                "warn": "*ο σκυλάκι* es el error de llevarse el género de «el perrito»: con -άκι todo es neutro, *το σκυλάκι*, y el adjetivo también: *ένα μικρό σκυλάκι*. El acento de -άκι va en la α: *σπιτάκι*, no *σπίτακι*.",
                "tip": "Muchos apellidos griegos son diminutivos: los cretenses en *-άκης* (*Καζαντζάκης*) y los que terminan en *-πουλος*, «el hijo de»: *Παπαδόπουλος* es el hijo del cura (*ο παπάς*).",
                "q": [
                    q("«El perrito» es…", "το σκυλάκι", ["το σκυλάκι", "ο σκυλάκι", "ο σκύλος"],
                      why="*-άκι* vuelve neutra la palabra: *το σκυλάκι*, aunque venga de *ο σκύλος*."),
                    q("El diminutivo de *η μπλούζα* es…", "η μπλουζίτσα", ["η μπλουζίτσα", "το μπλουζίτσα", "ο μπλουζίτσα"],
                      why="*-ίτσα* no cambia el género: sigue femenina. El que lo vuelve neutro es *-άκι*."),
                ],
            },
            {
                "h": "Palabras compuestas: ασπρόμαυρος, μακρυμάλλης",
                "r": "Una palabra compuesta (*μια σύνθετη λέξη*) pega dos raíces con una **-ο-** en el medio (el castellano hace lo mismo con una -i-: «pelirrojo», «agridulce»): *άσπρος + μαύρος → ασπρόμαυρος* (blanco y negro), *το αλάτι + το πιπέρι → το αλατοπίπερο*, *ο αέρας + ο δρόμος → το αεροδρόμιο*. A veces la -ο- no aparece: *μακρύς + τα μαλλιά → μακρυμάλλης* (de pelo largo; para reconocer). Algunas piezas se repiten mucho en internet: *τηλε-* (lejos: *η τηλεργασία*, el teletrabajo) e *ιστο-* (*ο ιστός*, la red, la telaraña: *η ιστοσελίδα*, la página web). El compuesto lleva **un solo acento**, y muchas veces en otro lugar que las piezas sueltas: *ασπρόμαυρος, αλατοπίπερο*.",
                "table": {"head": ["Piezas", "Compuesto", "Castellano"], "rows": [
                    ["άσπρος + μαύρος", "ασπρόμαυρος", "blanco y negro"],
                    ["το αλάτι + το πιπέρι", "το αλατοπίπερο", "la sal y la pimienta"],
                    ["μακρύς + τα μαλλιά", "μακρυμάλλης", "de pelo largo"],
                    ["τηλε- + η εργασία", "η τηλεργασία", "el teletrabajo"],
                    ["ο ιστός + η σελίδα", "η ιστοσελίδα", "la página web"],
                    ["το Σάββατο + η Κυριακή", "το Σαββατοκύριακο", "el fin de semana"],
                ]},
                "ex": [
                    ["Μου αρέσουν οι παλιές *ασπρόμαυρες* ταινίες.", "Me gustan las películas viejas en blanco y negro."],
                    ["Βάλε λίγο *αλατοπίπερο* στη σαλάτα.", "Ponele un poco de sal y pimienta a la ensalada."],
                    ["Ένας *μακρυμάλλης* νέος έπαιζε κιθάρα στην πλατεία.", "Un muchacho de pelo largo tocaba la guitarra en la plaza."],
                    ["Η *τηλεργασία* έγινε πολύ συνηθισμένη μετά το 2020.", "El teletrabajo se volvió muy común después de 2020."],
                    ["Η *ιστοσελίδα* του μουσείου έχει όλα τα ωράρια.", "La página web del museo tiene todos los horarios."],
                ],
                "warn": "No copies los acentos de las piezas: *άσπρος* y *μαύρος* tienen cada uno el suyo, pero el compuesto tiene uno solo, *ασπρόμαυρος*. Y se escribe todo junto.",
                "tip": "*τηλε-* es «lejos»: el de «teléfono» (la voz de lejos), «televisión» y «telescopio». *ο ιστός* está en «histología», el estudio de los tejidos. Y *το αεροδρόμιο* es, letra por letra, «aeródromo»: el camino del aire.",
                "q": [
                    q("«Blanco y negro» es…", "ασπρόμαυρος", ["ασπρόμαυρος", "άσπρος ή μαύρος", "ούτε άσπρος ούτε μαύρος"],
                      why="Los dos colores a la vez van en una sola palabra, unidos por una *ό*; *ή* es «o»."),
                    q("«La página web» es…", "η ιστοσελίδα", ["η ιστοσελίδα", "ο ιστός", "η σελίδα"],
                      why="*ιστός* es la red y *σελίδα*, la página: la red va adelante."),
                ],
            },
            {
             "h": "Ξοδεύω, καταναλώνω, σπαταλάω: los tres «gastar»",
             "r": "La plata va con **ξοδεύω**: *Ξόδεψα πενήντα ευρώ.* Lo que se acaba al usarlo, luz, agua o nafta, con **καταναλώνω**: *Το ψυγείο καταναλώνει πολύ ρεύμα.* Y si es al divino botón, plata o tiempo, **σπαταλάω**: *Μη σπαταλάς τον χρόνο σου!*",
             "table": {
              "head": [
               "Griego",
               "Qué se gasta",
               "Ejemplo"
              ],
              "rows": [
               [
                "ξοδεύω",
                "plata",
                "Ξοδεύει πολλά σε ρούχα."
               ],
               [
                "καταναλώνω",
                "luz, agua, nafta",
                "Καταναλώνουμε πολύ νερό."
               ],
               [
                "σπαταλάω",
                "algo, y al divino botón",
                "Σπατάλησε όλα τα λεφτά του."
               ]
              ]
             },
             "ex": [
              [
               "Πόσα *ξόδεψες* στο ταξίδι;",
               "¿Cuánto gastaste en el viaje?"
              ],
              [
               "Το παλιό αυτοκίνητο *καταναλώνει* πολλή βενζίνη.",
               "El auto viejo gasta mucha nafta."
              ],
              [
               "Μη *σπαταλάς* το νερό!",
               "¡No desperdicies el agua!"
              ]
             ],
             "warn": "Gastar plata **en** algo va con *σε* o con *για*: *Ξόδεψα εκατό ευρώ σε βιβλία*. Hablando, de un auto también se dice *καίει*, «quema»: *Καίει πολλή βενζίνη.*",
             "tip": "*καταναλώνω* es «consumir», y *ο καταναλωτής*, el consumidor de las publicidades.",
             "q": [
              {
               "prompt": "«Gasté cien euros» es…",
               "answer": "Ξόδεψα εκατό ευρώ.",
               "options": [
                "Ξόδεψα εκατό ευρώ.",
                "Κατανάλωσα εκατό ευρώ.",
                "Κέρδισα εκατό ευρώ."
               ],
               "why": "Es plata: *ξοδεύω*. *Κέρδισα* es «gané»."
              },
              {
               "prompt": "«¡No pierdas el tiempo!» es…",
               "answer": "Μη σπαταλάς τον χρόνο σου!",
               "options": [
                "Μη σπαταλάς τον χρόνο σου!",
                "Μην καταναλώνεις τον χρόνο σου!",
                "Μην παραγγέλνεις τον χρόνο σου!"
               ],
               "why": "Gastarlo al divino botón: *σπαταλάω*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["ξαναβλέπω", "volver a ver", "Θέλω να ξαναδώ αυτή την ταινία."],
        ["κλειδώνω", "cerrar con llave", "Κλείδωσες την πόρτα;"],
        ["ξεκλειδώνω", "abrir con llave; desbloquear", "Δεν μπορώ να ξεκλειδώσω το κινητό μου."],
        ["ξεχωρίζω", "distinguir; destacarse", "Η Ελένη ξεχωρίζει στην τάξη."],
        ["συνεργάζομαι", "colaborar", "Συνεργάζομαι με μια εταιρεία της Αθήνας."],
        ["η συνεργασία", "la colaboración", "Η συνεργασία μας ήταν πολύ καλή."],
        ["ο συνεργάτης", "el colaborador", "Ο Νίκος είναι ο καλύτερος συνεργάτης μου."],
        ["προβλέπω", "prever", "Κανείς δεν προέβλεψε την κρίση."],
        ["υπερβάλλω", "exagerar", "Μην υπερβάλλεις, δεν είναι τόσο δύσκολο."],
        ["η υπερβολή", "la exageración", "Αυτό που λες είναι υπερβολή."],
        ["αντιδράω", "reaccionar", "Πώς αντέδρασε ο διευθυντής;"],
        ["η αντίδραση", "la reacción", "Δεν περίμενα τέτοια αντίδραση."],
        ["ο εργάτης", "el obrero, el trabajador", "Οι εργάτες του λιμανιού σταμάτησαν τη δουλειά."],
        ["η εργασία", "el trabajo, la tarea", "Έχω πολλή εργασία αυτή την εβδομάδα."],
        ["το επάγγελμα", "la profesión", "Τι επάγγελμα κάνεις;"],
        ["ο δικηγόρος", "el abogado, la abogada", "Η δικηγόρος μου είναι πολύ καλή."],
        ["ο μηχανικός", "el ingeniero; el mecánico", "Η αδελφή μου είναι μηχανικός."],
        ["ο νοσηλευτής", "el enfermero", "Οι νοσηλευτές δουλεύουν και τη νύχτα."],
        ["ο προγραμματιστής", "el programador", "Η Κατερίνα είναι προγραμματίστρια."],
        ["ο πωλητής", "el vendedor", "Ο πωλητής μάς έδειξε τρία κινητά."],
        ["η πώληση", "la venta", "Οι πωλήσεις έπεσαν φέτος."],
        ["η ανεργία", "el desempleo", "Η ανεργία είναι μεγάλο πρόβλημα."],
        ["άνεργος", "desocupado", "Ο αδελφός μου είναι άνεργος."],
        ["η τηλεργασία", "el teletrabajo", "Η τηλεργασία έγινε συνηθισμένη μετά το 2020."],
        ["η ιστοσελίδα", "la página web", "Η ιστοσελίδα του μουσείου είναι πολύ χρήσιμη."],
        ["ο κωδικός", "la contraseña; el código", "Ξέχασα τον κωδικό μου."],
        ["κατεβάζω", "bajar; descargar", "Κατέβασα την εφαρμογή στο κινητό."],
        ["η ταχύτητα", "la velocidad", "Η ταχύτητα του ίντερνετ δεν είναι καλή."],
        ["η δυνατότητα", "la posibilidad", "Έχετε τη δυνατότητα να πληρώσετε με κάρτα."],
        ["η ποιότητα", "la calidad", "Αυτό το ψωμί είναι καλής ποιότητας."],
        ["η ποσότητα", "la cantidad", "Μια μικρή ποσότητα ζάχαρης φτάνει."],
        ["χρήσιμος", "útil", "Αυτό το λεξικό είναι πολύ χρήσιμο."],
        ["άχρηστος", "inútil", "Το παλιό μου κινητό είναι άχρηστο."],
        ["το σπιτάκι", "la casita", "Έχουμε ένα σπιτάκι στη Νάξο."],
        ["η κρίση", "la crisis; el juicio, el criterio", "Η κρίση του 2010 άλλαξε τη ζωή πολλών Ελλήνων."],
        ["η ουτοπία", "la utopía", "Μια πόλη χωρίς αυτοκίνητα δεν είναι ουτοπία."],
        ["η ρίζα", "la raíz", "Ποια είναι η ρίζα αυτής της λέξης;"],
        ["η προέλευση", "el origen", "Η λέξη έχει ελληνική προέλευση."],
        ["η σημασία", "el significado; la importancia", "Ποια είναι η σημασία αυτής της λέξης;"],
        ["σύνθετος", "compuesto; complejo", "Το «Σαββατοκύριακο» είναι σύνθετη λέξη."],
    ],
    "can": [],
    "items": [
        # parte 0 — prefijos (1-17)
        ch(0, "Elegí el verbo.", "Μου άρεσε πολύ η ταινία: θέλω να την ___.", "ξαναδώ", ["ξαναδώ", "ξεχάσω", "ξαναείδα"], "«Volver a ver» es *ξαναβλέπω*, y después de *να* va el tema del aoristo: *να ξαναδώ*. *ξε-* deshace, no repite, y *ξαναείδα* es el aoristo, que no va después de *να*."),
        ch(0, "¿Qué significa?", "Ξεκλείδωσα την πόρτα.", "Abrí la puerta con llave.", ["Abrí la puerta con llave.", "Volví a cerrar la puerta con llave.", "Perdí la llave de la puerta."], "*ξε-* hace lo contrario del verbo: *κλειδώνω* es cerrar con llave, *ξεκλειδώνω* es abrirla. «Volver a» sería *ξανα-*."),
        ch(0, "Elegí el verbo que va.", "Τα δύο κρασιά μοιάζουν πολύ: δεν μπορώ να τα ___.", "ξεχωρίσω", ["ξεχωρίσω", "κλειδώσω", "υπερβάλω"], "Si se parecen, lo difícil es distinguirlos: *ξεχωρίζω*, de *χωρίζω* (separar) con *ξε-*."),
        ch(0, "Elegí el aoristo.", "Κανείς δεν ___ την κρίση του 2008. (προβλέπω)", "προέβλεψε", ["προέβλεψε", "προβλέπει", "προβλέψει"], "Con prefijo, el aumento va en el medio: *προ-έ-βλεψε*. *έπροβλεψε* lo pone adelante de todo, y eso está mal. *προβλέψει* no va sin *να* o *θα*."),
        ch(0, "Elegí el aoristo.", "Πώς ___ ο διευθυντής όταν του το είπες; (αντιδράω)", "αντέδρασε", ["αντέδρασε", "αντιδράει", "αντιδράσει"], "El aumento va entre el prefijo y el verbo, y la ι de *αντι-* se cae delante de la ε: *αντέδρασε*. *αντιδράσει* no va sin *να* o *θα*."),
        li(0, "ξεκλειδώνω", ["ξεκλειδώνω", "κλειδώνω", "ξανακλειδώνω"], "*ξεκλειδώνω*, con *ξε-*: abrir con llave. *κλειδώνω* es cerrar y *ξανακλειδώνω*, volver a cerrar."),
        cz(0, "Completá con ξανα- + el verbo en la forma que va.", "Δεν κατάλαβα το κείμενο, γι' αυτό θα το ___ αύριο. (διαβάζω, otra vez, una sola vez)", "ξαναδιαβάσω", ["διαβάσω ξανά"], "«Otra vez» es *ξανα-* pegado al verbo, y una sola vez mañana pide el futuro con el tema del aoristo: *θα το ξαναδιαβάσω*. También vale *θα το διαβάσω ξανά*."),
        cz(0, "Completá con el aoristo.", "Το μήνυμα είχε πολλά λάθη και το ___ από την αρχή. (ξαναγράφω, yo)", "ξανάγραψα", ["έγραψα ξανά"], "Aoristo de *ξαναγράφω*: el aumento desaparece y el acento sube a la α de ξανα-: *ξανάγραψα*. También vale *το έγραψα ξανά*."),
        cz(0, "Completá con el verbo.", "Χάσαμε το κλειδί και δεν μπορούμε να ___ την πόρτα. (ξεκλειδώνω)", "ξεκλειδώσουμε", note="Después de *να*, el tema del aoristo: *ξεκλείδωσα → να ξεκλειδώσουμε*. Es *nosotros*, como *χάσαμε*."),
        cz(0, "Completá con el aoristo.", "Πέρσι ___ με μια εταιρεία από την Ισπανία. (συνεργάζομαι, yo)", "συνεργάστηκα", note="*συνεργάζομαι* hace el aoristo como los -μαι: *συνεργάστηκα*. Con *πέρσι*, aoristo, no perfecto."),
        cz(0, "Completá con el verbo en la forma que va.", "Μην ___! Δεν ήταν τόσο άσχημα. (υπερβάλλω, vos)", "υπερβάλλεις", ["υπερβάλεις"], "Con *μην* valen las dos: *μην υπερβάλλεις* (λλ, el presente) y *μην υπερβάλεις* (una λ, el tema del aoristo)."),
        ch(0, "¿Cómo se escribe συν- + φωνώ (estar de acuerdo)?", "συν + φωνώ", "συμφωνώ", ["συμφωνώ", "συνφωνώ", "συγφωνώ"], "Delante de π, β, φ, μ, *συν-* se vuelve *συμ-*, como «con-» en «componer»: *συμφωνώ*."),
        tr(0, "No exageres, no es tan difícil.", "Μην υπερβάλλεις, δεν είναι τόσο δύσκολο.", ["Μην υπερβάλεις, δεν είναι τόσο δύσκολο.", "Μην υπερβάλλετε, δεν είναι τόσο δύσκολο.", "Μην υπερβάλετε, δεν είναι τόσο δύσκολο."], "«No exageres»: *μην* + *υπερβάλλεις* (o *υπερβάλεις*, con una λ). Ojo: λλ solo en el presente."),
        tr(0, "Quiero volver a ver Atenas.", "Θέλω να ξαναδώ την Αθήνα.", ["Θέλω να δω ξανά την Αθήνα.", "Θέλω να δω την Αθήνα ξανά."], "«Volver a ver» es *ξαναβλέπω*; después de *θέλω να*, *ξαναδώ*. Y la ciudad lleva artículo: *την Αθήνα*."),
        ty(0, "Reescribí la oración con ξανα- en lugar de ξανά.", "Διάβασα ξανά το βιβλίο.", "Ξαναδιάβασα το βιβλίο.", ["ξαναδιάβασα το βιβλίο", "Ξαναδιάβασα το βιβλίο"], "*διάβασα ξανά → ξαναδιάβασα*: el prefijo se pega adelante y el acento queda donde estaba, en *-διά-*, la antepenúltima."),
        fx(0, "Κανείς δεν έπροβλεψε την κρίση.", "έπροβλεψε", "προέβλεψε", "conjugacion", "El aumento va entre el prefijo y el verbo: *προ-έ-βλεψε*, no adelante de todo."),
        di(0, "Δεν προέβλεψε κανείς την αντίδρασή του.", note="*προέβλεψε* con el aumento en el medio; *αντίδρασή του* con dos acentos, porque *του* se apoya en una palabra con el acento en la antepenúltima."),
        # parte 1 — -τής / -τρια, -ση, -μός, -τητα (18-34)
        ch(1, "Elegí el femenino.", "Η Μαρία είναι ___ σε ένα μαγαζί με κινητά. (ο πωλητής)", "πωλήτρια", ["πωλήτρια", "πωλητή", "πωλητής"], "Para una mujer, *-τής* pasa a *-τρια*: *η πωλήτρια*, como «actor → actriz». *πωλητή* es el acusativo masculino."),
        ch(1, "Elegí el plural.", "Οι ___ του νοσοκομείου δουλεύουν και τη νύχτα. (ο νοσηλευτής)", "νοσηλευτές", ["νοσηλευτές", "νοσηλευτών", "νοσηλευτής"], "Los -τής hacen el plural en -τές, como *οι μαθητές*: *οι νοσηλευτές*. *-οί* es de los -ός."),
        ch(1, "¿Qué significa?", "Η αδελφή μου είναι μηχανικός.", "Mi hermana es ingeniera.", ["Mi hermana es ingeniera.", "Mi hermana es abogada.", "Mi hermana es enfermera."], "*ο / η μηχανικός*: las profesiones en -ος no cambian para una mujer. Abogada es *δικηγόρος* y enfermera, *νοσηλεύτρια*."),
        ch(1, "Elegí el sustantivo.", "Η ___ του σπιτιού έγινε τον Μάιο. (la venta)", "πώληση", ["πώληση", "πωλητής", "πωλήτρια"], "La acción de vender es *η πώληση* (de *να πωλήσω*). *πωλητής* y *πωλήτρια* son las personas que venden."),
        ch(1, "Elegí: ¿calidad o cantidad?", "Το ψωμί είναι ακριβό, αλλά έχει πολύ καλή ___: το φτιάχνουν με τα χέρια.", "ποιότητα", ["ποιότητα", "ποσότητα", "ταχύτητα"], "Hecho a mano y caro habla de lo bueno que es: *η ποιότητα* (de *ποιος*). *ποσότητα* (de *πόσος*) es cuánto hay."),
        li(1, "η ποσότητα", ["η ποσότητα", "η ποιότητα", "η ταχύτητα"], "*ποσότητα*, con σ: «cantidad», de *πόσος*. *ποιότητα* es «calidad»."),
        di(1, "Η ποιότητα είναι πιο σημαντική από την ποσότητα.", note="*ποιότητα* (ποι-) y *ποσότητα* (ποσ-), las dos con -τητα: η antes de -τα. *σημαντική* concuerda con *η ποιότητα*, femenina."),
        cz(1, "Completá con el sustantivo en -ση.", "Δεν περίμενα τέτοια ___ από τον Νίκο. (αντιδράω)", "αντίδραση", note="Del tema del aoristo (*να αντιδράσω*) sale *η αντίδραση*, con el acento en la antepenúltima. Es femenina: *τέτοια*."),
        cz(1, "Completá con el femenino.", "Η Κατερίνα είναι ___ σε μια μεγάλη εταιρεία. (ο προγραμματιστής)", "προγραμματίστρια", note="*-τής* → *-τρια* para una mujer, y el acento va antes: *προγραμματίστρια*."),
        cz(1, "Completá con el plural.", "Οι ___ του λιμανιού σταμάτησαν τη δουλειά. (ο εργάτης)", "εργάτες", note="*ο εργάτης → οι εργάτες*, como *ο μαθητής → οι μαθητές*; el acento no se mueve."),
        cz(1, "Completá con el sustantivo en -τητα.", "Έχετε τη ___ να πληρώσετε και με κάρτα. (δυνατός)", "δυνατότητα", note="*δυνατός* (posible) + *-ότητα*: *η δυνατότητα*, «la posibilidad». -τητα es la «-dad» del castellano."),
        cz(1, "Completá con el genitivo.", "Αυτό το λάδι είναι πολύ καλής ___. (η ποιότητα)", "ποιότητας", note="«De buena calidad» es un genitivo: *καλής ποιότητας*. Las -τητα hacen el genitivo singular con -ς: *της ποιότητας*."),
        cz(1, "Completá con el sustantivo en -μός.", "Τα νησιά ζουν από τον ___. (el turismo)", "τουρισμό", note="«-ismo» es *-ισμός*, masculino: *ο τουρισμός*. Después de *από τον*, acusativo sin -ς: *τον τουρισμό*."),
        tr(1, "El desempleo es el problema más grande del país.", "Η ανεργία είναι το μεγαλύτερο πρόβλημα της χώρας.", ["Το μεγαλύτερο πρόβλημα της χώρας είναι η ανεργία.", "Η ανεργία είναι το πιο μεγάλο πρόβλημα της χώρας.", "Το πιο μεγάλο πρόβλημα της χώρας είναι η ανεργία."], "*η ανεργία*: *αν-* (sin) + *έργο* (trabajo). *το πρόβλημα* es neutro: *το μεγαλύτερο*."),
        tr(1, "Mi hermano es abogado y mi hermana, enfermera.", "Ο αδελφός μου είναι δικηγόρος και η αδελφή μου νοσηλεύτρια.", ["Ο αδελφός μου είναι δικηγόρος και η αδελφή μου νοσοκόμα.", "Ο αδελφός μου είναι δικηγόρος και η αδελφή μου είναι νοσοκόμα.", "Ο αδελφός μου είναι δικηγόρος και η αδελφή μου είναι νοσηλεύτρια.", "Ο αδελφός μου είναι δικηγόρος, και η αδελφή μου νοσηλεύτρια.", "Ο αδελφός μου είναι δικηγόρος, και η αδελφή μου είναι νοσηλεύτρια."], "La profesión va sin artículo, como en castellano. *νοσηλευτής → νοσηλεύτρια* para una mujer."),
        ty(1, "Pasá al femenino.", "Ο πωλητής και ο νοσηλευτής είναι φίλοι.", "Η πωλήτρια και η νοσηλεύτρια είναι φίλες.", ["η πωλήτρια και η νοσηλεύτρια είναι φίλες", "Η πωλήτρια και η νοσηλεύτρια είναι φίλες"], "*-τής → -τρια*: *η πωλήτρια, η νοσηλεύτρια*. Y *φίλοι → φίλες*."),
        fx(1, "Η πωλητή μάς έδειξε τρία κινητά.", "πωλητή", "πωλήτρια", "genero", "El femenino de *ο πωλητής* es *η πωλήτρια*, con -τρια. *πωλητή* es el acusativo del masculino."),
        # parte 2 — adjetivos, diminutivos, compuestos (35-50)
        ch(2, "Elegí el adjetivo.", "Αυτό το λεξικό είναι πολύ ___: το ανοίγω κάθε μέρα.", "χρήσιμο", ["χρήσιμο", "άχρηστο", "χρήσιμος"], "Si lo abrís todos los días, es útil: *χρήσιμο*, en neutro porque *το λεξικό* es neutro. *άχρηστο* es lo contrario."),
        ch(2, "Elegí el diminutivo.", "Θα πιούμε ένα ___;", "καφεδάκι", ["καφεδάκι", "καφετέρια", "καφές"], "*ο καφές* es masculino: su diminutivo es con -άκι, que lo vuelve neutro: *ένα καφεδάκι*. -ούλα e -ίτσα son para los femeninos."),
        di(2, "Ο αδελφός μου είναι άνεργος, αλλά ψάχνει δουλειά.", note="*άνεργος*: *αν-* + *έργο*, con el acento en la antepenúltima. *δουλειά* con ει."),
        ch(2, "¿Qué significa?", "Είναι άνεργος εδώ και έναν χρόνο.", "Está desocupado desde hace un año.", ["Está desocupado desde hace un año.", "Trabaja mucho desde hace un año.", "Es obrero desde hace un año."], "*άνεργος*: la α- (αν-) niega *το έργο*, el trabajo. Obrero es *εργάτης*."),
        ch(2, "Elegí la palabra.", "Μου αρέσουν οι παλιές ___ ταινίες.", "ασπρόμαυρες", ["ασπρόμαυρες", "ασπρόμαυρα", "ασπρόμαυροι"], "El compuesto lleva un solo acento, en la antepenúltima: *ασπρόμαυρες*. No se copia el acento de *άσπρος* ni el de *μαύρος*."),
        ch(2, "¿Qué quiere decir *ουτοπία*, pieza por pieza?", "η ουτοπία = ου + ο τόπος", "el lugar que no existe", ["el lugar que no existe", "el lugar donde todo va bien", "el lugar que está lejos"], "*ου* es una negación antigua y *ο τόπος* es el lugar: «el no-lugar», el lugar que no existe."),
        li(2, "το σπιτάκι", ["το σπιτάκι", "το σπίτι", "τα σπιτάκια"], "*το σπιτάκι*: el diminutivo en -άκι, con el acento en la α. *τα σπιτάκια* es el plural."),
        cz(2, "Completá con el diminutivo.", "Έχουμε ένα ___ στη Νάξο, κοντά στη θάλασσα. (το σπίτι)", "σπιτάκι", note="*το σπίτι → το σπιτάκι*: -άκι, con el acento en la α."),
        cz(2, "Completá con el diminutivo en -ούλα.", "Η ___ μας κοιμάται όλη μέρα στον καναπέ. (η γάτα)", "γατούλα", note="Los femeninos pueden hacer el diminutivo con -ούλα y siguen femeninos: *η γατούλα*."),
        cz(2, "Completá con el adjetivo que dice lo contrario.", "Το κινητό μου χάλασε και τώρα είναι ___. (lo contrario de χρήσιμος)", "άχρηστο", note="Lo contrario de *χρήσιμος* es *άχρηστος*, con α- y otra forma de la raíz; en neutro por *το κινητό*."),
        cz(2, "Completá con el adjetivo en -ικός.", "Η Ακρόπολη είναι το πιο σημαντικό ___ μνημείο της Αθήνας. (η ιστορία)", "ιστορικό", note="*η ιστορία* + *-ικός* = *ιστορικός*, como «histórico». En neutro, por *το μνημείο*."),
        cz(2, "Completá con la palabra compuesta.", "Βάλε λίγο ___ στη σαλάτα. (το αλάτι + το πιπέρι)", "αλατοπίπερο", note="*αλάτι* + *-ο-* + *πιπέρι* = *το αλατοπίπερο*, todo junto y con un solo acento."),
        tr(2, "La página web del museo es muy útil.", "Η ιστοσελίδα του μουσείου είναι πολύ χρήσιμη.", ["Η ιστοσελίδα του μουσείου είναι πάρα πολύ χρήσιμη."], "*η ιστοσελίδα* es femenina (por *η σελίδα*): el adjetivo va en femenino, *χρήσιμη*."),
        tr(2, "Necesito tu contraseña para descargar el archivo.", "Χρειάζομαι τον κωδικό σου για να κατεβάσω το αρχείο.", ["Χρειάζομαι τον κωδικό σου, για να κατεβάσω το αρχείο.", "Μου χρειάζεται ο κωδικός σου για να κατεβάσω το αρχείο."], "«La contraseña» es masculina en griego: *ο κωδικός*, y como objeto, *τον κωδικό*. «Descargar» es *κατεβάζω* (bajar), y después de *για να*, *κατεβάσω*."),
        ty(2, "Pasá los animales al diminutivo (fijate en el artículo).", "Ο σκύλος και η γάτα παίζουν στον κήπο.", "Το σκυλάκι και η γατούλα παίζουν στον κήπο.", ["το σκυλάκι και η γατούλα παίζουν στον κήπο", "Το σκυλάκι και η γατούλα παίζουν στον κήπο"], "Con -άκι, *ο σκύλος* se vuelve neutro: *το σκυλάκι*. *η γάτα* con -ούλα sigue femenina: *η γατούλα*."),
        fx(2, "Ο σκυλάκι του γείτονα είναι πολύ γλυκό.", "Ο", "Το", "genero", "Con -άκι, todo es neutro: *το σκυλάκι*, aunque *ο σκύλος* sea masculino. Fijate que *γλυκό* ya está en neutro."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "Χθες ___ εκατό ευρώ στην αγορά.", "ξόδεψα", ["ξόδεψα", "κατανάλωσα", "έκλεισα"], "Es plata → *ξοδεύω*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Το εργοστάσιο ___ τεράστιες ποσότητες ενέργειας.", "καταναλώνει", ["καταναλώνει", "πληρώνει", "κερδίζει"], "La energía se acaba al usarla → *καταναλώνω*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Μη ___ τον χρόνο σου με αυτό το παιχνίδι!", "σπαταλάς", ["σπαταλάς", "κερδίζεις", "πληρώνεις"], "Al divino botón → *σπαταλάω*.")),
        bl(8, cz(2, "Completá.", "Πόσα λεφτά ___ στο ταξίδι; (gastaste)", "ξόδεψες", note="Es plata → *ξοδεύω*, aoristo *ξόδεψες*.")),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Λέξεις που ταξίδεψαν",
            "tema": "filosofía",
            "grammar": "Formación de palabras: raíces, prefijos (α-, ου-) y sufijos (-ση, -ία, -ικός)",
            "text": """
Πολλές λέξεις που λες κάθε μέρα στα ισπανικά είναι ελληνικές: ιδέα, κρίση, οικονομία, σχολείο. Ταξίδεψαν από την Ελλάδα στη Ρώμη, πέρασαν στα λατινικά και από εκεί σε όλη την Ευρώπη. Η ρίζα τους, όμως, έχει πάντα μια ιστορία.

Η ιδέα βγαίνει από ένα αρχαίο ρήμα που σήμαινε «βλέπω». Στην αρχή ιδέα ήταν η μορφή ενός πράγματος, αυτό που βλέπει κανείς. Ο Πλάτων έδωσε στη λέξη μια νέα σημασία: για αυτόν οι ιδέες είναι οι αληθινές μορφές των πραγμάτων, και δεν τις βλέπουμε με τα μάτια αλλά με τη σκέψη.

Η κρίση έρχεται από το ρήμα κρίνω, που σήμαινε «χωρίζω» και «αποφασίζω». Οι γιατροί της εποχής του Ιπποκράτη έλεγαν κρίση τη στιγμή που μια αρρώστια αλλάζει δρόμο: ο άρρωστος ή γίνεται καλά ή πεθαίνει. Μια κρίση, λοιπόν, δεν είναι μόνο κάτι κακό: είναι η ώρα της απόφασης.

Η οικονομία είναι σύνθετη λέξη: οίκος, δηλαδή σπίτι, και νόμος. Στην αρχή δεν είχε σχέση με τις τράπεζες: ήταν η τέχνη να οργανώνεις ένα σπίτι. Ο Ξενοφών, μαθητής του Σωκράτη, έγραψε ένα βιβλίο με τίτλο «Οικονομικός», για το πώς οργανώνει κανείς το σπίτι και τα χωράφια του.

Το σχολείο έχει την πιο παράξενη ιστορία. Η αρχαία λέξη σχολή σήμαινε «ελεύθερος χρόνος». Ο Αριστοτέλης γράφει ότι δουλεύουμε για να έχουμε σχολή, όπως κάνουμε πόλεμο για να έχουμε ειρήνη. Ο ελεύθερος χρόνος ήταν ο χρόνος της σκέψης και της συζήτησης, και έτσι η σχολή έγινε ο τόπος όπου μαθαίνει κανείς. Από την ίδια ρίζα είναι και το ρήμα ασχολούμαι: α και σχολή, «δεν έχω ελεύθερο χρόνο».

Η τελευταία λέξη δεν είναι αρχαία. Το 1516 ο Άγγλος Τόμας Μορ έγραψε στα λατινικά ένα βιβλίο για ένα νησί με τέλεια πολιτεία και το ονόμασε Ουτοπία: ου, δηλαδή «όχι», και τόπος. Είναι ο τόπος που δεν υπάρχει. Η λέξη είναι ελληνική μόνο στη ρίζα: την έφτιαξε ένας Άγγλος.
""",
            "gloss": {
                "έφτιαξε": "hizo, armó",
                "λατινικά": "el latín",
                "ρήμα": "verbo",
                "σήμαινε": "significaba (imperfecto de σημαίνω)",
                "μορφή": "la forma",
                "μορφές": "las formas",
                "σκέψη": "el pensamiento",
                "σκέψης": "del pensamiento",
                "κρίνω": "juzgar; separar",
                "ιπποκράτη": "Hipócrates, el médico (siglo V a. C.)",
                "αρρώστια": "la enfermedad",
                "οίκος": "casa (palabra antigua)",
                "τέχνη": "el arte, la técnica",
                "ξενοφών": "Jenofonte",
                "τίτλο": "título",
                "παράξενη": "rara, extraña",
                "σχολή": "el tiempo libre (sentido antiguo); hoy, la facultad",
                "τόπος": "el lugar",
                "άγγλος": "inglés",
                "πολιτεία": "Estado, organización de la ciudad",
                "τελευταία": "última",
            },
            "questions": [
                ["Ποιος έγραψε τον «Οικονομικό»;", ["ο Ξενοφών", "ο Πλάτων", "ο Αριστοτέλης"], "ο Ξενοφών"],
                ["Από ποιες λέξεις είναι η «οικονομία»;", ["οίκος και νόμος", "οίκος και τέχνη", "οίκος και κρίνω"], "οίκος και νόμος"],
                ["Ποιος έφτιαξε τη λέξη «ουτοπία»;", ["ένας Άγγλος", "ένας Έλληνας", "ένας Ισπανός"], "ένας Άγγλος"],
            ],
            "vf": [
                ["Για τους γιατρούς της εποχής του Ιπποκράτη, κρίση ήταν η στιγμή που μια αρρώστια αλλάζει δρόμο.", "σωστό"],
                ["Ο Τόμας Μορ έγραψε την «Ουτοπία» στα ελληνικά.", "λάθος", "έγραψε στα λατινικά ένα βιβλίο"],
                ["Ο Τόμας Μορ έγραψε και άλλα βιβλία.", "δεν αναφέρεται"],
                ["Στην αρχή η λέξη «οικονομία» ήταν για τις τράπεζες.", "λάθος", "Στην αρχή δεν είχε σχέση με τις τράπεζες"],
                ["Για τον Πλάτωνα, βλέπουμε τις ιδέες με τα μάτια.", "λάθος", "δεν τις βλέπουμε με τα μάτια αλλά με τη σκέψη"],
            ],
            "hunt": {"label": "Tocá los sustantivos hechos con sufijo (-ση, -ία, -ψη)",
                     "targets": ["οικονομία", "κρίση", "σημασία", "σκέψη", "απόφασης", "συζήτησης", "ουτοπία"]},
        },
        {
            "emoji": "💻",
            "title": "Δουλειά από το σπίτι",
            "tema": "vida",
            "grammar": "Formación de palabras: ξανα-, ξε-, -τρια, -τητα y diminutivos",
            "text": """
Η Ελένη είναι προγραμματίστρια σε μια εταιρεία της Θεσσαλονίκης, αλλά εδώ και χρόνια δουλεύει από το σπίτι. Η εταιρεία τής έδωσε αυτή τη δυνατότητα στην αρχή της πανδημίας, και η Ελένη δεν θέλει να γυρίσει στο γραφείο.

Το πρωί ξυπνάει στις οχτώ, φτιάχνει ένα καφεδάκι και κάθεται στο γραφειάκι της, δίπλα στο παράθυρο. Ανοίγει τον υπολογιστή, γράφει τον κωδικό της και ξεκλειδώνει την οθόνη. Πρώτα διαβάζει τα μηνύματα των συνεργατών της. Στις δέκα έχουν συνάντηση με κάμερα: πέντε άνθρωποι σε πέντε πόλεις, ο καθένας στο σπιτάκι του.

Η συνεργασία δεν είναι πάντα εύκολη. Σήμερα η ταχύτητα του ίντερνετ δεν είναι καλή και η εικόνα σταματάει κάθε λίγο. «Με ακούτε;» ρωτάει ο Νίκος. «Δεν σε ακούμε καλά, πες το ξανά!» λέει η Ελένη. Τελικά κλείνουν τις κάμερες και μιλάνε μόνο με τη φωνή. Τότε η γατούλα της Ελένης ανεβαίνει στο τραπέζι, κάθεται πάνω στον υπολογιστή και όλοι γελάνε.

Το μεσημέρι η Ελένη τρώει στην κουζίνα και βγαίνει για μια βολτίτσα στο πάρκο. Το απόγευμα ξαναδιαβάζει τον κώδικα που έγραψε το πρωί και βρίσκει δύο λάθη. Στις έξι κλείνει τον υπολογιστή: η δουλειά τελείωσε.

Τι είναι καλύτερο; Η Ελένη λέει ότι η τηλεργασία έχει πολλά καλά: δεν χάνει μία ώρα στον δρόμο, δουλεύει με ησυχία και η ποιότητα της ζωής της είναι καλύτερη. Όμως της λείπουν οι συνάδελφοι, ο καφές στο διάλειμμα και η κουβέντα στον διάδρομο. «Δεν θέλω να υπερβάλω», λέει, «αλλά μερικές μέρες δεν μιλάω με κανέναν. Μόνο με τη γάτα». Γι' αυτό, μία φορά την εβδομάδα, πηγαίνει σε ένα καφέ όπου δουλεύουν κι άλλοι που, όπως αυτή, δεν έχουν γραφείο.
""",
            "gloss": {
                "πανδημίας": "de la pandemia",
                "καφεδάκι": "cafecito",
                "γραφειάκι": "escritorito",
                "οθόνη": "la pantalla",
                "κάμερα": "cámara",
                "εικόνα": "la imagen",
                "γατούλα": "gatita",
                "βολτίτσα": "vueltita, paseíto",
                "κώδικα": "el código (de un programa)",
                "λάθη": "errores (de το λάθος)",
                "ησυχία": "tranquilidad",
                "λείπουν": "le faltan, extraña (μου λείπει: lo extraño)",
                "κουβέντα": "la charla",
                "διάλειμμα": "el recreo, la pausa",
                "διάδρομο": "el pasillo",
            },
            "questions": [
                ["Τι κάνει η γάτα την ώρα της συνάντησης;", ["κάθεται πάνω στον υπολογιστή", "κοιμάται δίπλα στο παράθυρο", "τρώει στην κουζίνα της Ελένης"], "κάθεται πάνω στον υπολογιστή"],
                ["Γιατί κλείνουν τις κάμερες;", ["γιατί το ίντερνετ δεν είναι γρήγορο", "γιατί η γάτα κάθεται στον υπολογιστή", "γιατί ο Νίκος δεν ακούει τη φωνή τους"], "γιατί το ίντερνετ δεν είναι γρήγορο"],
                ["Τι βρίσκει η Ελένη το απόγευμα;", ["δύο λάθη στον κώδικα", "ένα λάθος στον κωδικό της", "δύο μηνύματα του Νίκου"], "δύο λάθη στον κώδικα"],
            ],
            "vf": [
                ["Η εταιρεία της Ελένης είναι στη Θεσσαλονίκη.", "σωστό"],
                ["Η Ελένη δουλεύει μέχρι αργά τη νύχτα.", "λάθος", "Στις έξι κλείνει τον υπολογιστή: η δουλειά τελείωσε."],
                ["Ο Νίκος έχει κι αυτός γάτα.", "δεν αναφέρεται"],
                ["Στη συνάντηση είναι όλοι στην ίδια πόλη.", "λάθος", "πέντε άνθρωποι σε πέντε πόλεις"],
                ["Η γάτα της Ελένης είναι μαύρη.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los diminutivos (-άκι, -ούλα, -ίτσα)",
                     "targets": ["καφεδάκι", "γραφειάκι", "σπιτάκι", "γατούλα", "βολτίτσα"]},
        },
    ],
}

WEEK["can"] = [
    ("Usar los prefijos ξανα-, ξε-, συν-, προ-, υπερ-, αντι-, con el aumento en su lugar: ξανάγραψα, προέβλεψα", [4, 7, 8, 11, 16]),
    ("Nombrar profesiones en masculino y femenino: ο πωλητής, η πωλήτρια, η δικηγόρος", [18, 26, 32, 33]),
    ("Armar sustantivos de acción y de cualidad: η αντίδραση, ο τουρισμός, η δυνατότητα, η ποιότητα", [25, 28, 29, 30]),
    ("Formar adjetivos, diminutivos y compuestos: χρήσιμος, άχρηστος, το σπιτάκι, το αλατοπίπερο", [42, 43, 44, 46, 49]),
]
