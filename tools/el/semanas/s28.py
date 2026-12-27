# -*- coding: utf-8 -*-
"""Semana 28 — Απαγορεύεται το κάπνισμα.  La pasiva en presente e imperfecto; los impersonales."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

PRES = "Completá con la pasiva en presente."
IMP = "Completá con la pasiva en imperfecto."
IMPERS = "Completá con el verbo impersonal (la pista está en castellano)."

WEEK = {
    "week": 28,
    "title": "Απαγορεύεται το κάπνισμα",
    "level": "B1",
    "focus": "La pasiva griega no se arma con «ser» + participio: es el mismo verbo con las terminaciones de -μαι que ya sabés. Con ella se dice el «se» del castellano: se vende, se alquila, se elegían.",
    "fare": "Leer carteles y reglas (qué se permite y qué se prohíbe), decir que algo se vende, se usa o se escribe de tal manera, contar cómo funcionaba una institución y decir que algo parece, va a pasar, vale la pena o alcanza.",
    "tema": "La pasiva en presente (γράφεται, πουλιέται, θεωρείται) e imperfecto (γραφόταν, γράφονταν); el agente con από; el «se» del castellano; los impersonales (φαίνεται, πρόκειται, χρειάζεται, επιτρέπεται, απαγορεύεται, αρκεί, αξίζει, συμβαίνει, μπορεί να)",
    "keys": [
        "La pasiva es el verbo con las terminaciones de -μαι: *γράφω* → *γράφεται* (se escribe), *γράφονται* (se escriben).",
        "Los en -άω hacen -ιέται como *βαριέμαι*: *πουλάω* → *πουλιέται, πουλιούνται*; los en -ώ, -είται: *χρησιμοποιείται, θεωρείται, πωλείται*.",
        "El que hace la acción va con *από* + acusativo: *Οι νόμοι ψηφίζονται από τη Βουλή.*",
        "El imperfecto rima con *ερχόμουν*: *γραφόταν* (eso), *γράφονταν* (ellos), con el acento atrás.",
        "*Απαγορεύεται το κάπνισμα*: lo prohibido va en nominativo, porque es el sujeto; o *απαγορεύεται να* + verbo.",
        "Impersonales, en tercera del singular aunque hables de vos o de nosotros: *φαίνεται ότι, πρόκειται να / για, χρειάζεται να, αρκεί να, αξίζει να, μπορεί να* («puede que»).",
    ],
    "lesson": {
        "intro": "El castellano tiene un comodín para no decir quién hace algo: el «se» (se vende, se alquila, se prohíbe). El griego no tiene ese «se», pero tiene algo que ya conocés: las terminaciones de -μαι. Con ellas arma la pasiva, que llena las paredes de Grecia: *Ενοικιάζεται*, *Πωλείται*, *Απαγορεύεται το κάπνισμα*. Esta semana la usás para leer carteles y para contar cómo funcionaba la democracia de Atenas.",
        "parts": [
            {"h": "La pasiva en presente", "blocks": [0, 1, 2]},
            {"h": "La pasiva en imperfecto: cómo funcionaba", "blocks": [3, 4]},
            {"h": "Carteles e impersonales", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Γράφεται: el verbo con las terminaciones de -μαι",
                "r": "«¿Cómo **se escribe**?» es *πώς **γράφεται**;* Nuestro «se» es en griego el final de los verbos en *-μαι*: *γράφει*, escribe; *γράφ**εται***, se escribe; *γράφ**ονται***, se escriben.",
                "p": ["Se llama voz pasiva. Importa lo que se hace, y no quién lo hace."],
                "table": {"head": ["", "εκλέγω → εκλέγομαι", "En castellano"], "rows": [
                    ["εγώ", "εκλέγομαι", "soy elegido, -a"],
                    ["εσύ", "εκλέγεσαι", "sos elegido, -a"],
                    ["αυτός, αυτή, αυτό", "εκλέγεται", "es elegido, -a; se elige"],
                    ["εμείς", "εκλεγόμαστε", "somos elegidos"],
                    ["εσείς", "εκλέγεστε", "son elegidos (ustedes)"],
                    ["αυτοί, αυτές, αυτά", "εκλέγονται", "son elegidos; se eligen"],
                ]},
                "ex": [
                    ["Πώς *γράφεται* το όνομά σας;", "¿Cómo se escribe su nombre?"],
                    ["Πώς *λέγεται* αυτό στα ελληνικά;", "¿Cómo se dice esto en griego?"],
                    ["Οι βουλευτές *εκλέγονται* κάθε τέσσερα χρόνια.", "Los diputados se eligen cada cuatro años."],
                    ["Αυτό το βιβλίο *διαβάζεται* εύκολα.", "Este libro se lee fácil."],
                ],
                "warn": "«¿Cómo se dice?» es *πώς **λέγεται**;* *Πώς λέει;* sería «¿cómo dice él?».",
                "more": ["Con una persona de sujeto, dos verbos de plata cambian de lado: *πληρώνω* es pagar y *πληρώνομαι*, que me paguen, cobrar; *δανείζω* es prestar y *δανείζομαι*, que me presten, pedir prestado: *Δανείζομαι λεφτά από έναν φίλο*."],
                "q": [
                    q("«Se escribe» es…", "γράφεται", ["γράφεται", "γράφει", "γράφετε"],
                      why="«Se escribe» es *-εται*; *γράφετε*, con *ε*, es «ustedes escriben»."),
                    q("«Los diputados son elegidos» es *Οι βουλευτές…*", "εκλέγονται", ["εκλέγονται", "εκλέγουν", "εκλέγεται"],
                      why="Los diputados son varios y no eligen: *-ονται*, *εκλέγονται*."),
                    q("¿Qué significa *Πώς λέγεται αυτό;*?", "¿Cómo se dice esto?", ["¿Cómo se dice esto?", "¿Qué dice él?", "¿Quién dijo esto?"],
                      why="*-εται* es «se»: *λέγεται*, «se dice»; «él dice» es *λέει*."),
                ],
            },
            {
                "h": "Πουλιούνται, θεωρείται: las otras dos familias",
                "r": "Los de *-άω* hacen como *βαριέμαι*: *πουλ**ιέται***, se vende; *πουλ**ιούνται***, se venden. Los de *-ώ*, como *ασχολούμαι*: *χρησιμοποι**είται***, se usa.",
                "table": {"head": ["Activo", "Eso (singular)", "Ellos (plural)", "Castellano"], "rows": [
                    ["γράφω", "γράφεται", "γράφονται", "se escribe(n)"],
                    ["πληρώνω", "πληρώνεται", "πληρώνονται", "se paga(n)"],
                    ["πουλάω", "πουλιέται", "πουλιούνται", "se vende(n)"],
                    ["συζητάω", "συζητιέται", "συζητιούνται", "se discute(n)"],
                    ["θεωρώ", "θεωρείται", "θεωρούνται", "es (son) considerado(s)"],
                    ["χρησιμοποιώ", "χρησιμοποιείται", "χρησιμοποιούνται", "se usa(n)"],
                    ["πωλώ (formal)", "πωλείται", "πωλούνται", "se vende(n), en carteles"],
                ]},
                "ex": [
                    ["Εδώ *πουλιούνται* εισιτήρια για το πλοίο.", "Acá se venden pasajes para el barco."],
                    ["Το σπίτι της γιαγιάς *πουλιέται*.", "La casa de la abuela está en venta."],
                    ["*Πωλείται* αυτοκίνητο.", "Se vende auto. (cartel)"],
                    ["Το κινητό *χρησιμοποιείται* για όλα.", "El celular se usa para todo."],
                    ["Ο Θαλής *θεωρείται* ο πρώτος φιλόσοφος.", "Tales es considerado el primer filósofo."],
                ],
                "warn": "Si son varios, el verbo va en plural: ***πουλιούνται** εισιτήρια*. En los carteles vas a leer ***πωλείται***, que es lo mismo, más formal.",
                "q": [
                    q("«Se venden diarios» es…", "πουλιούνται εφημερίδες", ["πουλιούνται εφημερίδες", "πουλιέται εφημερίδες", "πουλάει εφημερίδες"],
                      why="Los diarios son el sujeto y son varios: *πουλιούνται*."),
                    q("«Se usa» es…", "χρησιμοποιείται", ["χρησιμοποιείται", "χρησιμοποιεί", "χρησιμοποιούνται"],
                      why="*-είται* es «se usa», uno solo; *-ούνται*, «se usan»."),
                    q("¿Qué significa el cartel *Πωλείται*?", "Se vende", ["Se vende", "Se alquila", "Cerrado"],
                      why="*Πωλείται* es «se vende», en culto; «se alquila» es *Ενοικιάζεται*."),
                ],
            },
            {
                "h": "Από: quién lo hace, y cuándo no hay pasiva",
                "r": "Si decís quién lo hace, va con *από*: *οι νόμοι ψηφίζονται **από** τη Βουλή*, las leyes las vota el Parlamento. Al hablar, en ese caso, es más natural decirlo al derecho.",
                "table": {"head": ["Castellano", "Griego", "Por qué"], "rows": [
                    ["Las leyes son votadas por el parlamento.", "Οι νόμοι ψηφίζονται από τη Βουλή.", "pasiva + από"],
                    ["La farmacia abre a las nueve.", "Το φαρμακείο ανοίγει στις εννιά.", "activo: abre sola"],
                    ["La computadora no funciona.", "Ο υπολογιστής δεν λειτουργεί.", "activo: funcionar"],
                    ["Acá se come bien.", "Εδώ τρως καλά.", "la gente: el «vos»"],
                    ["Se dice que…", "Λένε ότι… / Λέγεται ότι…", "la gente: «ellos» o pasiva"],
                ]},
                "ex": [
                    ["Οι βουλευτές εκλέγονται *από τους πολίτες*.", "Los diputados son elegidos por los ciudadanos."],
                    ["Η εφημερίδα διαβάζεται *από πολύ κόσμο*.", "El diario lo lee mucha gente."],
                    ["Το κατάστημα *ανοίγει* στις δέκα.", "El negocio abre a las diez."],
                    ["Το τηλέφωνο δεν *λειτουργεί*.", "El teléfono no funciona."],
                ],
                "warn": "No todo «se» es así. Un negocio abre y cierra solo: *το φαρμακείο **ανοίγει** στις οκτώ*.",
                "q": [
                    q("«Por el parlamento» (el que hace la acción) es…", "από τη Βουλή", ["από τη Βουλή", "για τη Βουλή", "με τη Βουλή"],
                      why="El que hace la acción va con *από*; *για* es «para» o «sobre»."),
                    q("«El negocio abre a las nueve» es *Το κατάστημα…*", "ανοίγει", ["ανοίγει", "ανοίγεται", "ανοίγονται"],
                      why="Los negocios abren «solos»: activo, *ανοίγει*. El «se» no siempre es pasiva."),
                ],
            },
            {
                "h": "Γραφόταν, γράφονταν: el imperfecto pasivo",
                "r": "«Se escribía» es *γραφ**όταν***, y «se escribían», *γράφ**ονταν***. Son los finales de *ερχόταν* y *έρχονταν*.",
                "table": {"head": ["", "εκλέγομαι", "πουλιέμαι", "θεωρούμαι"], "rows": [
                    ["εγώ", "εκλεγόμουν", "πουλιόμουν", "θεωρούμουν"],
                    ["εσύ", "εκλεγόσουν", "πουλιόσουν", "θεωρούσουν"],
                    ["αυτός, αυτή, αυτό", "εκλεγόταν", "πουλιόταν", "θεωρούνταν"],
                    ["εμείς", "εκλεγόμασταν", "πουλιόμασταν", "θεωρούμασταν"],
                    ["εσείς", "εκλεγόσασταν", "πουλιόσασταν", "θεωρούσασταν"],
                    ["αυτοί, αυτές, αυτά", "εκλέγονταν", "πουλιόνταν", "θεωρούνταν"],
                ]},
                "ex": [
                    ["Παλιά τα γράμματα *γράφονταν* με το χέρι.", "Antes las cartas se escribían a mano."],
                    ["Η Σαντορίνη *λεγόταν* παλιά Θήρα.", "Santorini antes se llamaba Thera."],
                    ["Στην αρχαία Αθήνα οι στρατηγοί *εκλέγονταν* κάθε χρόνο.", "En la Atenas antigua los generales se elegían cada año."],
                    ["Παλιά το ψωμί *πουλιόταν* μόνο στον φούρνο.", "Antes el pan se vendía solo en la panadería."],
                    ["Για πολλούς Αθηναίους ο Σωκράτης *θεωρούνταν* επικίνδυνος.", "Para muchos atenienses Sócrates era considerado peligroso."],
                ],
                "warn": "Una letra separa hoy de ayer: *γράφοντα**ι***, se escriben; *γράφοντα**ν***, se escribían.",
                "more": ["En la charla vas a oír también *γραφότανε* y, para «ellos», *γραφόντουσαν* o *πουλιούνταν*: son las mismas formas, más coloquiales. Y en los -ούμαι, a veces *θεωρείτο*, más formal."],
                "q": [
                    q("«Se escribían» es…", "γράφονταν", ["γράφονταν", "γράφονται", "γραφόταν"],
                      why="*-ονταν* es «ellos» en pasado; *-ονται*, presente; *-όταν*, uno solo."),
                    q("«Se vendía» es…", "πουλιόταν", ["πουλιόταν", "πουλιέται", "πουλούσε"],
                      why="*-ιόταν* es «se vendía»; *πουλούσε* es «vendía», él."),
                    q("«Era considerado» es…", "θεωρούνταν", ["θεωρούνταν", "θεωρείται", "θεωρούσε"],
                      why="*-ούνταν* es el pasado de *θεωρείται*; *θεωρούσε* es «consideraba»."),
                ],
            },
            {
                "h": "Cómo funcionaba: contar una institución",
                "r": "Para explicar cómo era algo antes, nuestro «se sorteaban» o «se votaba»: *τα αξιώματα **κληρώνονταν***, los cargos se sorteaban. Va con *παλιά*, *τότε* o *κάθε χρόνο*.",
                "table": {"head": ["Activo", "Presente (eso)", "Imperfecto (eso)", "Imperfecto (ellos)"], "rows": [
                    ["εκλέγω", "εκλέγεται", "εκλεγόταν", "εκλέγονταν"],
                    ["κληρώνω", "κληρώνεται", "κληρωνόταν", "κληρώνονταν"],
                    ["ψηφίζω", "ψηφίζεται", "ψηφιζόταν", "ψηφίζονταν"],
                    ["προτείνω", "προτείνεται", "προτεινόταν", "προτείνονταν"],
                    ["πληρώνω", "πληρώνεται", "πληρωνόταν", "πληρώνονταν"],
                    ["συζητάω", "συζητιέται", "συζητιόταν", "συζητιόνταν"],
                    ["χρησιμοποιώ", "χρησιμοποιείται", "χρησιμοποιούνταν", "χρησιμοποιούνταν"],
                    ["κάνω (→ γίνομαι)", "γίνεται", "γινόταν", "γίνονταν"],
                ]},
                "ex": [
                    ["Οι περισσότεροι άρχοντες *κληρώνονταν*.", "La mayoría de los magistrados se sorteaban."],
                    ["Οι νόμοι *συζητιόνταν* και *ψηφίζονταν* στη συνέλευση.", "Las leyes se discutían y se votaban en la asamblea."],
                    ["Κάθε πρόταση *συζητιόταν* πρώτα στη Βουλή.", "Cada propuesta se discutía primero en el consejo."],
                    ["Πώς *γινόταν* η κλήρωση;", "¿Cómo se hacía el sorteo?"],
                    ["Τότε το σπίτι *χρησιμοποιούνταν* για σχολείο.", "En esa época la casa se usaba como escuela."],
                ],
                "warn": "«Se hace» es ***γίνεται***. *Κάνεται* no existe.",
                "q": [
                    q("«Los magistrados se sorteaban» es *Οι άρχοντες…*", "κληρώνονταν", ["κληρώνονταν", "κληρώνονται", "κλήρωναν"],
                      why="A ellos los sorteaban, y era costumbre: *-ονταν*."),
                    q("«¿Cómo se hacía?» es…", "Πώς γινόταν;", ["Πώς γινόταν;", "Πώς γίνεται;", "Πώς έκανε;"],
                      why="*γινόταν* es «se hacía»; *γίνεται* es «se hace» y *έκανε*, «hizo», él."),
                ],
            },
            {
                "h": "Απαγορεύεται το κάπνισμα: los carteles",
                "r": "***Απαγορεύεται***, prohibido, y ***επιτρέπεται***, permitido. Detrás va una cosa, *απαγορεύεται **η είσοδος***, o *να* con un verbo, *απαγορεύεται **να** παρκάρετε*.",
                "table": {"head": ["Cartel", "Castellano"], "rows": [
                    ["Απαγορεύεται το κάπνισμα", "Prohibido fumar"],
                    ["Απαγορεύεται η είσοδος", "Prohibida la entrada"],
                    ["Είσοδος / Έξοδος", "Entrada / Salida"],
                    ["Ενοικιάζεται", "Se alquila"],
                    ["Ενοικιάζονται δωμάτια", "Se alquilan habitaciones"],
                    ["Πωλείται", "Se vende"],
                    ["Ωράριο λειτουργίας", "Horario de atención"],
                    ["Η είσοδος επιτρέπεται μόνο στα μέλη", "Entrada solo para socios"],
                ]},
                "ex": [
                    ["*Απαγορεύεται το κάπνισμα* σε όλο το ξενοδοχείο.", "Prohibido fumar en todo el hotel."],
                    ["*Απαγορεύεται να* παρκάρετε μπροστά στην είσοδο.", "Prohibido estacionar frente a la entrada."],
                    ["Στην παραλία *δεν επιτρέπονται* τα ποδήλατα.", "En la playa no se permiten bicicletas."],
                    ["*Ενοικιάζονται* δωμάτια με θέα στη θάλασσα.", "Se alquilan habitaciones con vista al mar."],
                    ["*Επιτρέπεται* να μπω;", "¿Se puede pasar?"],
                ],
                "warn": "Lo prohibido es lo que manda, así que va con *η* y no con *την*. Y si son varios, *απαγορεύ**ονται** τα ποδήλατα*.",
                "tip": "*Η είσοδος*, la entrada, y *η έξοδος*, la salida, son femeninas aunque terminen en *-ος*.",
                "q": [
                    q("«Prohibida la entrada» es…", "Απαγορεύεται η είσοδος", ["Απαγορεύεται η είσοδος", "Απαγορεύεται την είσοδο", "Απαγορεύει η είσοδος"],
                      why="Lo prohibido es el sujeto: nominativo, *η είσοδος*."),
                    q("«Se alquilan habitaciones» es…", "Ενοικιάζονται δωμάτια", ["Ενοικιάζονται δωμάτια", "Ενοικιάζεται δωμάτια", "Ενοικιάζουν δωμάτια"],
                      why="Las habitaciones son varias y son el sujeto: *-ονται*."),
                    q("¿De qué género es *η έξοδος*?", "femenino", ["femenino", "masculino", "neutro"],
                      why="Lleva *η*: es de las femeninas en *-ος*, como *η είσοδος*."),
                ],
            },
            {
                "h": "Φαίνεται, πρόκειται, αξίζει: los impersonales",
                "r": ("En «parece que», «vale la pena» o «está previsto que», el verbo queda siempre igual, "
    "hables de quien hables. Quién lo hace se ve en el verbo que sigue: *πρόκειται να "
    "**φύγω***, me voy a ir; *πρόκειται να **φύγουμε***, nos vamos a ir."),
  "p": [("*Φαίνεται ότι* es «parece que». *Αξίζει να* es «vale la pena»: *αξίζει να το δεις*, "
     "vale la pena verlo. *Χρειάζεται να* es «hace falta que» y *αρκεί να*, «alcanza con que»."),
    ("*Πρόκειται* tiene dos sentidos, y te avisa la palabra de atrás. Con *να* es algo que "
     "está previsto. Con *για* es «se trata de»: *πρόκειται **για** λάθος*, se trata de un "
     "error.")],
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["φαίνεται ότι…", "parece que…", "Φαίνεται ότι θα βρέξει."],
                    ["πρόκειται να…", "va a… (está previsto)", "Το μουσείο πρόκειται να κλείσει."],
                    ["πρόκειται για…", "se trata de…", "Πρόκειται για ένα παλιό σπίτι."],
                    ["χρειάζεται να…", "hace falta que…", "Δεν χρειάζεται να πληρώσεις τώρα."],
                    ["αρκεί να…", "basta con que…", "Αρκεί να δείξεις το εισιτήριο."],
                    ["αξίζει να…", "vale la pena…", "Αξίζει να δεις τη Νάξο."],
                    ["συμβαίνει", "pasa, ocurre", "Τι συμβαίνει;"],
                    ["μπορεί να…", "puede que…", "Μπορεί να έρθω αργά."],
                ]},
                "ex": [
                    ["*Φαίνεται ότι* το κατάστημα έκλεισε.", "Parece que el negocio cerró."],
                    ["*Πρόκειται να* φύγουμε την άλλη εβδομάδα.", "Vamos a irnos la semana que viene (está previsto)."],
                    ["*Δεν χρειάζεται*, ευχαριστώ.", "No hace falta, gracias."],
                    ["*Αξίζει να* πας στο μουσείο.", "Vale la pena que vayas al museo."],
                    ["*Μπορεί να* βρέξει αύριο.", "Puede que llueva mañana."],
                ],
                "warn": ("*Μπορεί* y *μπορώ* se parecen y no son lo mismo. ***Μπορεί** να έρθω* es «puede que "
    "vaya», y no cambia nunca. ***Μπορώ** να έρθω* es «puedo ir», y cambia con la persona."),
                "more": ["En pasado: *φαινόταν, χρειαζόταν, απαγορευόταν, επιτρεπόταν, άξιζε, αρκούσε* y, con aumento adelante, *επρόκειτο*."],
                "q": [
                    q("«Puede que llegue tarde» es…", "Μπορεί να αργήσω.", ["Μπορεί να αργήσω.", "Μπορώ να αργήσω.", "Πρέπει να αργήσω."],
                      why="*μπορεί να* no cambia: «puede que»; *μπορώ να* es «soy capaz de»."),
                    q("«Se trata de un error» es…", "Πρόκειται για λάθος.", ["Πρόκειται για λάθος.", "Πρόκειται να λάθος.", "Αξίζει για λάθος."],
                      why="*πρόκειται* va con *για*: «se trata de»."),
                    q("«Vale la pena verlo» es…", "Αξίζει να το δεις.", ["Αξίζει να το δεις.", "Αρκεί να το δεις.", "Συμβαίνει να το δεις."],
                      why="*αξίζει* es «vale la pena»; *αρκεί* es «alcanza con»."),
                ],
            },
            {
             "h": "Μένω, μου πάει, κανονίζω: los tres «quedar»",
             "r": "Quedarse en un lugar es *μένω*: ***έμεινα** στο σπίτι*. Que la ropa te quede linda, *μου πάει*: ***σου πάει** το μπλε!* Quedar con alguien, *κανονίζω*: ***κανονίσαμε** να βρεθούμε στις οκτώ*.",
             "table": {
              "head": [
               "Griego",
               "Castellano",
               "Ejemplo"
              ],
              "rows": [
               [
                "μένω",
                "quedarse; vivir",
                "Μείνε λίγο ακόμα!"
               ],
               [
                "μένει, έμεινε",
                "queda, quedó algo",
                "Έμεινε λίγο ψωμί."
               ],
               [
                "μου πάει",
                "me queda lindo",
                "Σου πάει αυτό το φόρεμα."
               ],
               [
                "κανονίζω να",
                "quedar en",
                "Κανονίσαμε να φάμε μαζί."
               ],
               [
                "είναι, βρίσκεται",
                "quedar, estar en un lugar",
                "Πού είναι το ξενοδοχείο;"
               ]
              ]
             },
             "ex": [
              [
               "Χθες *έμεινα* στο σπίτι.",
               "Ayer me quedé en casa."
              ],
              [
               "Δεν *έμεινε* τίποτα.",
               "No quedó nada."
              ],
              [
               "Το κόκκινο σου *πάει* πολύ.",
               "El rojo te queda muy bien."
              ],
              [
               "*Κανονίσαμε* να συναντηθούμε το Σάββατο.",
               "Quedamos en encontrarnos el sábado."
              ]
             ],
             "warn": "«**Me** quedé» va sin «me»: *έμεινα*.",
             "q": [
              {
               "prompt": "«Ese vestido te queda lindo» es…",
               "answer": "Σου πάει αυτό το φόρεμα.",
               "options": [
                "Σου πάει αυτό το φόρεμα.",
                "Σου μένει αυτό το φόρεμα.",
                "Σου είναι αυτό το φόρεμα."
               ],
               "why": "La ropa te «va»: *σου πάει*."
              },
              {
               "prompt": "«Quedamos en vernos a las ocho» es…",
               "answer": "Κανονίσαμε να βρεθούμε στις οκτώ.",
               "options": [
                "Κανονίσαμε να βρεθούμε στις οκτώ.",
                "Μείναμε να βρεθούμε στις οκτώ.",
                "Πήγαμε να βρεθούμε στις οκτώ."
               ],
               "why": "Arreglaron un encuentro: *κανονίζω να*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["επιτρέπω", "permitir", "Ο γιατρός δεν μου επιτρέπει να πίνω καφέ."],
        ["απαγορεύω", "prohibir", "Ο πατέρας απαγορεύει στα παιδιά να παίζουν μπάλα στο σαλόνι."],
        ["πρόκειται", "se trata de; va a (algo previsto)", "Πρόκειται για ένα πολύ παλιό σπίτι."],
        ["αρκεί", "basta", "Αρκεί να έρθεις στις οκτώ."],
        ["αξίζει", "vale la pena; merece", "Αξίζει να δεις τη Νάξο."],
        ["το κάπνισμα", "el fumar", "Το κάπνισμα απαγορεύεται στα λεωφορεία."],
        ["καπνίζω", "fumar", "Ο παππούς δεν καπνίζει πια."],
        ["η πινακίδα", "el cartel; la chapa", "Τι λέει η πινακίδα;"],
        ["ο κανόνας", "la regla", "Κάθε παιχνίδι έχει τους κανόνες του."],
        ["η είσοδος", "la entrada", "Η είσοδος είναι δεξιά."],
        ["η έξοδος", "la salida", "Πού είναι η έξοδος;"],
        ["το πάρκινγκ", "el estacionamiento", "Το ξενοδοχείο έχει πάρκινγκ."],
        ["παρκάρω", "estacionar", "Πού μπορώ να παρκάρω;"],
        ["πουλάω", "vender", "Ο μανάβης πουλάει φρέσκα φρούτα."],
        ["ενοικιάζεται", "se alquila", "Ενοικιάζεται διαμέρισμα στον τρίτο όροφο."],
        ["το κατάστημα", "el local, el negocio", "Το κατάστημα κλείνει στις εννέα."],
        ["το ωράριο", "el horario de atención", "Ποιο είναι το ωράριο του φαρμακείου;"],
        ["χρησιμοποιώ", "usar", "Χρησιμοποιώ το κινητό για όλα."],
        ["λειτουργώ", "funcionar", "Ο υπολογιστής δεν λειτουργεί."],
        ["εκλέγω", "elegir por voto", "Οι πολίτες εκλέγουν τους βουλευτές."],
        ["κληρώνω", "sortear", "Οι Αθηναίοι κλήρωναν τους δικαστές."],
        ["η κλήρωση", "el sorteo", "Η κλήρωση γίνεται το Σάββατο."],
        ["η βουλή", "el parlamento; el consejo", "Η Βουλή ψηφίζει τους νόμους."],
        ["ο βουλευτής", "el diputado; el consejero", "Ο βουλευτής μίλησε στη Βουλή."],
        ["η συνέλευση", "la asamblea", "Η συνέλευση των γειτόνων είναι την Τρίτη."],
        ["ο άρχοντας", "el magistrado; el gobernante", "Οι άρχοντες της Αθήνας κληρώνονταν."],
        ["το αξίωμα", "el cargo", "Είχε ένα μεγάλο αξίωμα στην πόλη."],
        ["το δικαίωμα", "el derecho", "Κάθε πολίτης έχει δικαίωμα να ψηφίσει."],
        ["η υποχρέωση", "la obligación", "Έχω πολλές υποχρεώσεις αυτή την εβδομάδα."],
        ["το μέλος", "el miembro", "Η Άννα είναι μέλος της συνέλευσης."],
        ["η πρόταση", "la propuesta; la oración", "Έχω μια πρόταση: πάμε για καφέ;"],
        ["προτείνω", "proponer", "Τι προτείνεις να κάνουμε;"],
        ["συζητάω", "discutir, conversar", "Συζητάμε για πολιτική κάθε βράδυ."],
        ["το μέρος", "el lugar; la parte", "Είναι ένα ήσυχο μέρος."],
        ["ο θεσμός", "la institución", "Η οικογένεια είναι ένας παλιός θεσμός."],
        ["ίσος", "igual", "Όλοι οι πολίτες είναι ίσοι."],
        ["η ισότητα", "la igualdad", "Η δημοκρατία θέλει ισότητα."],
        ["δημόσιος", "público", "Η παραλία είναι δημόσια."],
        ["ιδιωτικός", "privado", "Αυτό είναι ιδιωτικό πάρκινγκ."],
        ["υποχρεωτικός", "obligatorio", "Το μάθημα είναι υποχρεωτικό."],
    ],
    "can": [
        ("Decir que algo se vende, se usa o se escribe así (la pasiva en presente)", [6, 10, 14, 15]),
        ("Contar cómo funcionaba algo antes: se elegían, se sorteaban", [22, 28, 30, 31]),
        ("Leer y escribir carteles: qué se permite y qué se prohíbe", [35, 36, 44, 48]),
        ("Decir que algo parece, va a pasar, hace falta, basta o vale la pena", [38, 41, 42, 46]),
    ],
    "items": [
        # parte 0 — la pasiva en presente (1-19)
        ch(0, "¿Qué significa?", "Πώς γράφεται το όνομά σας;", "¿Cómo se escribe su nombre?", ["¿Cómo se escribe su nombre?", "¿Cómo escribe usted su nombre?", "¿Quién escribió su nombre?"], "*γράφεται* es pasiva: «se escribe». «¿Cómo escribe usted?» sería *Πώς γράφετε;*, con -ετε. Las dos suenan igual: mirá la ται."),
        ch(0, "Elegí la pasiva.", "Οι βουλευτές ___ κάθε τέσσερα χρόνια. (εκλέγω)", "εκλέγονται", ["εκλέγονται", "εκλέγουν", "εκλέγεται"], "Los diputados no eligen: son elegidos. Pasiva y plural, *εκλέγονται*. *εκλέγουν* sería «eligen ellos»."),
        ch(0, "Elegí.", "Πώς ___ αυτό στα ελληνικά;", "λέγεται", ["λέγεται", "λέει", "λέγονται"], "«¿Cómo se dice?»: *Πώς λέγεται;*. *Πώς λέει;* es «¿cómo dice él?», y *αυτό* es singular: no va *λέγονται*."),
        ch(0, "¿Activo o pasivo?", "Ο Νίκος ___ ένα γράμμα στη γιαγιά του.", "γράφει", ["γράφει", "γράφεται", "γράφονται"], "Acá Nikos hace la acción y *ένα γράμμα* es el objeto: activo, *γράφει*. La pasiva es para cuando lo escrito es el sujeto."),
        li(0, "πουλιούνται", ["πουλιούνται", "πουλιέται", "πουλάνε"], "*πουλιούνται*: se venden. El «se» del castellano está en la terminación *-ιούνται*, como en *βαριούνται*."),
        ch(0, "Elegí.", "Εδώ ___ εισιτήρια για το πλοίο.", "πουλιούνται", ["πουλιούνται", "πουλιέται", "πουλιόμαστε"], "*εισιτήρια* es plural y es el sujeto: *πουλιούνται*. En castellano de la calle se oye «se vende pasajes»; en griego, no."),
        ch(0, "¿Qué dice el cartel en el auto?", "Πωλείται.", "Se vende.", ["Se vende.", "Se alquila.", "Prohibido estacionar."], "*πωλείται* es la pasiva de *πωλώ*, la forma formal de *πουλάω*: la de los carteles. «Se alquila» es *ενοικιάζεται*."),
        ch(0, "Elegí la preposición.", "Οι νόμοι ψηφίζονται ___ τη Βουλή.", "από", ["από", "για", "με"], "El que hace la acción va con *από*: «por el parlamento». El «por» del castellano tienta con *για*, pero *για* es «para» o el motivo."),
        ch(0, "¿Pasiva o no? «La farmacia abre a las nueve.»", "Το φαρμακείο ___ στις εννέα.", "ανοίγει", ["ανοίγει", "ανοίγεται", "ανοίγονται"], "Los negocios abren y cierran solos: activo, *ανοίγει*. No es «es abierta»."),
        cz(0, PRES, "Το σπίτι της γιαγιάς ___. (πουλάω)", "πουλιέται", note="*πουλάω* hace la pasiva como *βαριέμαι*: *πουλιέται*, «se vende, está en venta». Una sola casa: singular."),
        cz(0, PRES, "Αυτό το κινητό ___ για όλα. (χρησιμοποιώ)", "χρησιμοποιείται", note="Los en -ώ hacen -είται, como *θεωρείται*: *χρησιμοποιείται*, «se usa»."),
        cz(0, PRES, "Τα ελληνικά ___ με το ελληνικό αλφάβητο. (γράφω)", "γράφονται", note="*τα ελληνικά* es plural y es el sujeto: *γράφονται*, «se escriben». Con -ονται, como *έρχονται*."),
        cz(0, PRES, "Ο Θαλής ___ ο πρώτος φιλόσοφος. (θεωρώ)", "θεωρείται", note="«Es considerado»: *θεωρείται*, de la semana 25. Y lo que es considerado va en nominativo: *ο πρώτος φιλόσοφος*."),
        tr(0, "Acá se venden diarios.", "Εδώ πουλιούνται εφημερίδες.", ["Πουλιούνται εφημερίδες εδώ.", "Εδώ πωλούνται εφημερίδες.", "Πωλούνται εφημερίδες εδώ.", "Εδώ πουλάνε εφημερίδες.", "Πουλάνε εφημερίδες εδώ."], "Los diarios son el sujeto: plural, *πουλιούνται εφημερίδες*. También vale el «ellos» de la gente: *πουλάνε εφημερίδες*."),
        tr(0, "¿Cómo se escribe tu nombre?", "Πώς γράφεται το όνομά σου;", ["Το όνομά σου πώς γράφεται;"], "*γράφεται*, pasiva, sin ningún pronombre para el «se». Y *το όνομά σου* con el segundo acento."),
        tr(0, "Los diputados son elegidos por los ciudadanos.", "Οι βουλευτές εκλέγονται από τους πολίτες.", ["Από τους πολίτες εκλέγονται οι βουλευτές."], "Pasiva plural, *εκλέγονται*, y el que hace la acción con *από* + acusativo: *από τους πολίτες*."),
        ty(0, "Pasá a la pasiva: el objeto pasa a ser sujeto y el que hace la acción va con *από*.", "Οι πολίτες ψηφίζουν τους νόμους.", "Οι νόμοι ψηφίζονται από τους πολίτες.", ["Από τους πολίτες ψηφίζονται οι νόμοι."], "*τους νόμους* pasa a sujeto, en nominativo: *οι νόμοι*. El verbo, pasivo y plural; *οι πολίτες* pasa a *από τους πολίτες*."),
        fx(0, "Εδώ πουλιέται φρέσκα ψάρια.", "πουλιέται", "πουλιούνται", "concordancia", "*φρέσκα ψάρια* es plural y es el sujeto: *πουλιούνται*. El «se vende pescados» de la calle no pasa en griego."),
        di(0, "Πώς λέγεται αυτό στα ελληνικά;", note="*λέγεται* con -αι al final, que suena «e»; la pregunta, con «;»."),
        # parte 1 — la pasiva en imperfecto (20-34)
        ch(1, "Elegí el imperfecto.", "Παλιά τα γράμματα ___ με το χέρι. (γράφω)", "γράφονταν", ["γράφονταν", "γράφονται", "γραφόταν"], "*παλιά*, algo que se hacía siempre: imperfecto. *τα γράμματα* es plural: *γράφονταν*. *γράφονται* es el presente."),
        ch(1, "¿Qué significa?", "Η Σαντορίνη λεγόταν παλιά Θήρα.", "Santorini antes se llamaba Thera.", ["Santorini antes se llamaba Thera.", "Santorini hoy se llama Thera.", "En Santorini antes se hablaba de Thera."], "*λεγόταν* es el imperfecto de *λέγεται*: «se llamaba». Lo confirma *παλιά*."),
        ch(1, "Elegí.", "Στην αρχαία Αθήνα οι στρατηγοί ___ κάθε χρόνο. (εκλέγω)", "εκλέγονταν", ["εκλέγονταν", "εκλεγόταν", "εκλέγουν"], "Pasado que se repetía (*κάθε χρόνο*) y plural (*οι στρατηγοί*): *εκλέγονταν*. *εκλεγόταν* es «eso, él»."),
        ch(1, "¿Presente o imperfecto?", "Σήμερα το κάπνισμα απαγορεύεται στα εστιατόρια, αλλά παλιά ___.", "επιτρεπόταν", ["επιτρεπόταν", "επιτρέπεται", "επιτρέπονταν"], "*παλιά* pide imperfecto, y *το κάπνισμα* es singular: *επιτρεπόταν*. *επιτρέπονταν* sería plural."),
        li(1, "γραφόταν", ["γραφόταν", "γράφεται", "γράφονταν"], "*γραφόταν*: se escribía. El acento en la ό, como *ερχόταν*."),
        ch(1, "Elegí.", "Τότε, το 399 π.Χ., για πολλούς Αθηναίους ο Σωκράτης ___ επικίνδυνος. (θεωρώ)", "θεωρούνταν", ["θεωρούνταν", "θεωρείται", "θεωρούσε"], "Sócrates era considerado peligroso: pasiva en imperfecto, *θεωρούνταν*. *θεωρούσε* es activo, «él consideraba»."),
        cz(1, IMP, "Πώς ___ η κλήρωση στην αρχαία Αθήνα; (γίνομαι)", "γινόταν", note="«Se hacía» es *γινόταν*: *κάνω* casi no tiene pasiva y la pone *γίνομαι*. Imperfecto, como *ερχόταν*."),
        cz(1, IMP, "Παλιά το ψωμί ___ μόνο στον φούρνο. (πουλάω)", "πουλιόταν", note="*πουλιέται* → *πουλιόταν*, con ο, como *βαριόταν*."),
        cz(1, IMP, "Οι περισσότεροι άρχοντες ___ κάθε χρόνο. (κληρώνω)", "κληρώνονταν", note="Plural y algo que se repetía: *κληρώνονταν*, con el acento atrás como *έρχονταν*."),
        cz(1, IMP, "Κάθε πρόταση ___ πρώτα στη Βουλή. (συζητάω)", "συζητιόταν", ["συζητούνταν"], "*συζητιέται* → *συζητιόταν*. También se oye la forma de los -ούμαι, *συζητούνταν*."),
        tr(1, "Antes los libros se escribían a mano.", "Παλιά τα βιβλία γράφονταν με το χέρι.", ["Παλιότερα τα βιβλία γράφονταν με το χέρι.", "Παλιά τα βιβλία γραφόντουσαν με το χέρι.", "Τα βιβλία παλιά γράφονταν με το χέρι.", "Παλιά έγραφαν τα βιβλία με το χέρι.", "Παλιά τα βιβλία τα έγραφαν με το χέρι."], "*τα βιβλία* es el sujeto, plural: *γράφονταν*. También vale el «ellos» de la gente: *έγραφαν*."),
        tr(1, "En la Atenas antigua los jueces se sorteaban.", "Στην αρχαία Αθήνα οι δικαστές κληρώνονταν.", ["Οι δικαστές στην αρχαία Αθήνα κληρώνονταν.", "Στην αρχαία Αθήνα κληρώνονταν οι δικαστές.", "Οι δικαστές κληρώνονταν στην αρχαία Αθήνα."], "Lo que se hacía siempre: imperfecto pasivo, *κληρώνονταν*. El «se» no lleva pronombre."),
        ty(1, "Pasá al imperfecto y empezá con *Τότε*.", "Το σπίτι χρησιμοποιείται για σχολείο.", "Τότε το σπίτι χρησιμοποιούνταν για σχολείο.", ["Τότε το σπίτι χρησιμοποιούταν για σχολείο.", "Το σπίτι τότε χρησιμοποιούνταν για σχολείο."], "Los en -ούμαι hacen el imperfecto en *-ούνταν*: *χρησιμοποιείται* → *χρησιμοποιούνταν*."),
        fx(1, "Πέρσι τα μαθήματα γίνονται κάθε πρωί.", "γίνονται", "γίνονταν", "conjugacion", "*πέρσι* y *κάθε πρωί*: algo que se hacía seguido en el pasado, imperfecto, *γίνονταν*. *γίνονται* es presente."),
        di(1, "Οι άρχοντες κληρώνονταν κάθε χρόνο.", note="*άρχοντες* con ο; *κληρώνονταν* con ω y la -ν final del imperfecto."),
        # parte 2 — carteles e impersonales (35-50)
        ch(2, "¿Qué dice el cartel?", "Απαγορεύεται το κάπνισμα.", "Prohibido fumar.", ["Prohibido fumar.", "Se permite fumar.", "Se venden cigarrillos."], "*απαγορεύεται*: está prohibido. Permitido sería *επιτρέπεται*."),
        ch(2, "Elegí: «Prohibida la entrada».", "Απαγορεύεται ___.", "η είσοδος", ["η είσοδος", "την είσοδο", "ο είσοδος"], "Lo prohibido es el sujeto: nominativo, *η είσοδος*. Y es femenino aunque termine en -ος, como «la entrada»."),
        ch(2, "Elegí.", "Στην παραλία δεν ___ τα ποδήλατα.", "επιτρέπονται", ["επιτρέπονται", "επιτρέπεται", "επιτρέπω"], "*τα ποδήλατα* es plural y es el sujeto: *επιτρέπονται*."),
        ch(2, "Elegí: está previsto.", "Το μουσείο ___ να κλείσει για δύο μήνες.", "πρόκειται", ["πρόκειται", "αρκεί", "χρειάζεται"], "Lo que está previsto: *πρόκειται να*. *αρκεί να* es «basta con que» y *χρειάζεται να*, «hace falta que»."),
        li(2, "απαγορεύεται", ["απαγορεύεται", "απαγορεύονται", "απαγορευόταν"], "*απαγορεύεται*: está prohibido. Una sola cosa prohibida, ahora."),
        ch(2, "«Puede que llegue tarde; todavía no sé.»", "___ να έρθω αργά· δεν ξέρω ακόμα.", "Μπορεί", ["Μπορεί", "Μπορώ", "Μπορείς"], "«Puede que» es *μπορεί να*, que no cambia de persona. *Μπορώ να έρθω* es «puedo venir», soy capaz."),
        cz(2, IMPERS, "___ να δεις το μουσείο: είναι πολύ ωραίο. (vale la pena)", "Αξίζει", note="«Vale la pena» es *αξίζει να*, en tercera del singular: la persona va en *να δεις*."),
        cz(2, IMPERS, "Δεν ___ να πληρώσεις τώρα· πληρώνεις στο τέλος. (hace falta)", "χρειάζεται", note="«No hace falta» es *δεν χρειάζεται*. No cambia: la persona va en *να πληρώσεις*."),
        cz(2, "Completá con *απαγορεύεται* o *απαγορεύονται*.", "Στο μουσείο ___ οι φωτογραφίες.", "απαγορεύονται", note="*οι φωτογραφίες* es plural y es el sujeto: *απαγορεύονται*."),
        tr(2, "Prohibido fumar.", "Απαγορεύεται το κάπνισμα.", ["Το κάπνισμα απαγορεύεται.", "Απαγορεύεται να καπνίζετε."], "*απαγορεύεται* lleva *να* + verbo (*να καπνίζετε*) o el sustantivo en nominativo, con su artículo: *το κάπνισμα*."),
        tr(2, "Se alquilan habitaciones.", "Ενοικιάζονται δωμάτια.", ["Νοικιάζονται δωμάτια."], "Plural: *ενοικιάζονται*. En la charla, *νοικιάζονται*, de *νοικιάζω*."),
        tr(2, "Basta con que muestres el pasaje.", "Αρκεί να δείξεις το εισιτήριο.", ["Φτάνει να δείξεις το εισιτήριο.", "Αρκεί να δείξεις το εισιτήριό σου.", "Αρκεί να δείξεις εισιτήριο."], "«Basta con que» es *αρκεί να*; la persona va en el verbo: *να δείξεις*."),
        tr(2, "¿Qué pasa? ¿Por qué no funciona el teléfono?", "Τι συμβαίνει; Γιατί δεν λειτουργεί το τηλέφωνο;", ["Τι συμβαίνει; Γιατί δεν δουλεύει το τηλέφωνο;", "Τι γίνεται; Γιατί δεν δουλεύει το τηλέφωνο;", "Τι συμβαίνει; Γιατί το τηλέφωνο δεν λειτουργεί;", "Τι γίνεται; Γιατί δεν λειτουργεί το τηλέφωνο;", "Τι γίνεται; Γιατί το τηλέφωνο δεν λειτουργεί;"], "*Τι συμβαίνει;* es «¿qué pasa?». Y «funcionar» es activo: *λειτουργεί*."),
        ty(2, "Escribí el cartel con *απαγορεύεται να*, hablándole a «ustedes»: «Prohibido estacionar frente a la entrada».", "(μπροστά σε: frente a)", "Απαγορεύεται να παρκάρετε μπροστά στην είσοδο.", ["Μπροστά στην είσοδο απαγορεύεται να παρκάρετε."], "*απαγορεύεται να* + el verbo con su persona: *να παρκάρετε*. Y *μπροστά στην είσοδο*, con la ν delante de vocal."),
        fx(2, "Απαγορεύεται την είσοδο μετά τις δέκα.", "την είσοδο", "η είσοδος", "caso", "Lo prohibido no es objeto: es el sujeto, en nominativo, *η είσοδος*."),
        di(2, "Αξίζει να δεις τη Νάξο.", note="*αξίζει* con ξ y ει; *δεις* con ει, como *να δει*."),
        # lo que la lección explicaba y casi no se practicaba
        bl(7, ch(2, "Elegí la forma correcta.", "Το μπλε σου ___ πολύ!", "πάει", ["πάει", "μένει", "είναι"], "La ropa te «va» → *σου πάει*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "___ να φάμε μαζί το Σάββατο.", "Κανονίσαμε", ["Κανονίσαμε", "Μείναμε", "Πήγαμε"], "Arreglaron un plan → *κανονίζω να*.")),
        bl(7, cz(2, "Completá.", "Χθες ___ στο σπίτι όλη μέρα. (me quedé)", "έμεινα", note="*Μένω*, aoristo *έμεινα*, y sin «me».")),
        bl(7, cz(2, "Completá.", "Δεν ___ ψωμί, πρέπει να αγοράσουμε. (quedó)", "έμεινε", note="Lo que queda *μένει*: *έμεινε*.")),
        bl(7, tr(2, "No quedó nada.", "Δεν έμεινε τίποτα", note="Lo que queda → *μένει*, *έμεινε*.")),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Πώς λειτουργεί η αθηναϊκή δημοκρατία",
            "tema": "política",
            "grammar": "la pasiva en presente (εκλέγονται, κληρώνονται, θεωρείται) y en imperfecto",
            "text": """
Είμαστε στην Αθήνα, στα μέσα του 4ου αιώνα π.Χ. Πώς παίρνονται οι αποφάσεις σε αυτή την πόλη; Δεν υπάρχει βασιλιάς, και οι νόμοι δεν γράφονται από λίγους πλούσιους.

Το πιο σημαντικό μέρος είναι η Εκκλησία του Δήμου, η συνέλευση των πολιτών. Γίνεται στην Πνύκα, έναν λόφο κοντά στην Ακρόπολη, περίπου σαράντα φορές τον χρόνο. Κάθε Αθηναίος πολίτης έχει δικαίωμα να πάει, να μιλήσει και να ψηφίσει. Στην αρχή ο κήρυκας ρωτάει: «Ποιος θέλει να μιλήσει;» Οι προτάσεις συζητιούνται και ψηφίζονται με τα χέρια.

Πριν φτάσει μια πρόταση στην Εκκλησία, συζητιέται στη Βουλή των πεντακοσίων. Τα μέλη της δεν εκλέγονται: κληρώνονται, πενήντα από κάθε φυλή, για έναν χρόνο. Με κλήρωση βγαίνουν και οι περισσότεροι άρχοντες και οι δικαστές. Λίγα αξιώματα δίνονται με εκλογές, όπως οι δέκα στρατηγοί, γιατί για τον πόλεμο χρειάζεται να είσαι ικανός. Ο Αριστοτέλης γράφει στα «Πολιτικά» ότι η κλήρωση θεωρείται δημοκρατική, ενώ η εκλογή θεωρείται ολιγαρχική.

Και κάτι ακόμα: από τις αρχές του 4ου αιώνα οι πολίτες πληρώνονται για να πάνε στην Εκκλησία. Έτσι μπορούν να έρθουν και οι φτωχοί, που ζουν από τη δουλειά κάθε μέρας.

Όμως αυτή η ισότητα έχει όρια. Πολίτες θεωρούνται μόνο οι άντρες με Αθηναίους γονείς. Πόσοι είναι; Δεν το ξέρουμε σίγουρα· οι ιστορικοί σήμερα λένε περίπου τριάντα χιλιάδες. Οι γυναίκες, οι δούλοι και οι μέτοικοι, οι ξένοι που ζουν στην πόλη, δεν ψηφίζουν. Η δημοκρατία είναι η εξουσία του δήμου, αλλά ο δήμος είναι ένα μικρό μέρος από τους ανθρώπους της πόλης.
""",
            "gloss": {"περίπου": "más o menos", 
                "μέσα": "mediados (στα μέσα: a mediados)",
                "όμως": "pero, sin embargo",
                "εκκλησία": "la asamblea (η Εκκλησία του Δήμου)",
                "πνύκα": "la Pnyx, colina de Atenas",
                "λόφο": "colina (ο λόφος)",
                "κήρυκας": "el heraldo, el pregonero",
                "πεντακοσίων": "de los quinientos",
                "φυλή": "tribu (Atenas tenía diez)",
                "εκλογές": "elecciones",
                "εκλογή": "la elección",
                "ικανός": "capaz",
                "αριστοτέλης": "Aristóteles",
                "πολιτικά": "la Política, el libro de Aristóteles",
                "δημοκρατική": "democrática",
                "ολιγαρχική": "oligárquica (el poder de pocos)",
                "όρια": "límites",
                "χιλιάδες": "miles",
                "ιστορικοί": "historiadores (ο ιστορικός)",
                "σίγουρα": "con seguridad",
                "μέτοικοι": "metecos, extranjeros residentes",
            },
            "questions": [
                ["Πού γίνεται η Εκκλησία του Δήμου;", ["στην Πνύκα", "στην Ακρόπολη", "στη Βουλή"], "στην Πνύκα"],
                ["Ποιοι βγαίνουν με εκλογές;", ["οι δέκα στρατηγοί", "οι δικαστές", "τα μέλη της Βουλής"], "οι δέκα στρατηγοί"],
                ["Γιατί πληρώνονται οι πολίτες για την Εκκλησία;", ["για να μπορούν να έρθουν και οι φτωχοί", "γιατί η Εκκλησία γίνεται κάθε μέρα", "για να ψηφίζουν τους δέκα στρατηγούς"], "για να μπορούν να έρθουν και οι φτωχοί"],
            ],
            "vf": [
                ["Οι πολίτες ψηφίζουν με τα χέρια.", "σωστό"],
                ["Οι γυναίκες ψηφίζουν στην Εκκλησία.", "λάθος", "Οι γυναίκες, οι δούλοι και οι μέτοικοι, οι ξένοι που ζουν στην πόλη, δεν ψηφίζουν."],
                ["Η Εκκλησία γίνεται πάντα το πρωί.", "δεν αναφέρεται"],
                ["Η πρόταση πηγαίνει πρώτα στη Βουλή και μετά στην Εκκλησία.", "σωστό"],
                ["Οι περισσότεροι άρχοντες δεν βγαίνουν με εκλογές.", "σωστό"],
            ],
            "hunt": {"label": "Tocá los verbos en pasiva en plural (-ονται, -ούνται)",
                     "targets": ["παίρνονται", "γράφονται", "συζητιούνται", "ψηφίζονται", "εκλέγονται", "κληρώνονται", "δίνονται", "πληρώνονται", "θεωρούνται"]},
        },
        {
            "emoji": "🏖️",
            "title": "Τι επιτρέπεται και τι απαγορεύεται",
            "tema": "vida",
            "grammar": "la pasiva y los impersonales de los carteles (απαγορεύεται, επιτρέπεται, φαίνεται, αρκεί, αξίζει)",
            "text": """
Η Κατερίνα νοίκιασε ένα διαμέρισμα στη Θεσσαλονίκη για το καλοκαίρι. Την πρώτη μέρα βρήκε στην είσοδο της πολυκατοικίας μια πινακίδα με τους κανόνες:

«Απαγορεύεται το κάπνισμα στις σκάλες και στο ασανσέρ. Τα σκουπίδια βγαίνουν μετά τις οκτώ το βράδυ. Το πάρκινγκ χρησιμοποιείται μόνο από τους ενοίκους. Δεν επιτρέπεται η μουσική μετά τις έντεκα.» Κάτω από την πινακίδα κάποιος είχε γράψει με μολύβι: «Και το ασανσέρ δεν λειτουργεί από τον Μάρτιο».

Η Κατερίνα γέλασε. Φαίνεται ότι σε κάθε πολυκατοικία υπάρχει ένας γείτονας που γράφει κανόνες και ένας άλλος που του απαντάει.

Το Σάββατο πήγε στη θάλασσα. Στην παραλία υπήρχαν κι εκεί πινακίδες: «Ενοικιάζονται ομπρέλες και ξαπλώστρες», «Απαγορεύονται τα σκυλιά», «Απαγορεύεται το ψάρεμα». Ένας κύριος από το μπαρ της είπε ότι, για να καθίσει, πρέπει να νοικιάσει ξαπλώστρα. Η Κατερίνα όμως ήξερε κάτι: στην Ελλάδα ο νόμος λέει ότι η ακτή είναι δημόσια. Αρκεί να έχεις τη δική σου πετσέτα. Δεν χρειάζεται να πληρώσεις τίποτα.

Το βράδυ τηλεφώνησε στη γιαγιά της. «Όταν ήμουν μικρή», είπε η γιαγιά, «δεν απαγορευόταν τίποτα. Κάπνιζαν παντού, ακόμα και στο λεωφορείο». «Και ήταν καλύτερα;» ρώτησε η Κατερίνα. «Όχι», γέλασε η γιαγιά. «Μερικοί κανόνες αξίζει να υπάρχουν».
""",
            "gloss": {
                "πολυκατοικίας": "edificio de departamentos (η πολυκατοικία)",
                "σκάλες": "escaleras",
                "ασανσέρ": "ascensor",
                "σκουπίδια": "basura",
                "ενοίκους": "inquilinos (ο ένοικος)",
                "μολύβι": "lápiz",
                "μάρτιο": "marzo",
                "απαντάει": "contesta",
                "ομπρέλες": "sombrillas",
                "ξαπλώστρες": "reposeras",
                "ξαπλώστρα": "reposera",
                "υπήρχαν": "había (de υπάρχει)",
                "σκυλιά": "perros",
                "ψάρεμα": "la pesca",
                "μπαρ": "bar",
                "όμως": "pero, sin embargo",
                "ήξερε": "sabía (de ξέρω)",
                "πετσέτα": "toalla",
            },
            "questions": [
                ["Ποιος μπορεί να χρησιμοποιεί το πάρκινγκ;", ["οι ένοικοι", "οι γείτονες", "οι επισκέπτες"], "οι ένοικοι"],
                ["Τι έγραψε κάποιος κάτω από τους κανόνες της πολυκατοικίας;", ["ότι το ασανσέρ δεν λειτουργεί από τον Μάρτιο", "ότι το πάρκινγκ χρησιμοποιείται και από άλλους", "ότι θέλει μουσική και μετά τις έντεκα"], "ότι το ασανσέρ δεν λειτουργεί από τον Μάρτιο"],
                ["Τι λέει η γιαγιά για τους κανόνες;", ["ότι μερικοί αξίζει να υπάρχουν", "ότι παλιά ήταν περισσότεροι", "ότι κανένας δεν χρειάζεται"], "ότι μερικοί αξίζει να υπάρχουν"],
            ],
            "vf": [
                ["Τα σκουπίδια βγαίνουν το βράδυ.", "σωστό"],
                ["Στην παραλία επιτρέπονται τα σκυλιά.", "λάθος", "«Απαγορεύονται τα σκυλιά»"],
                ["Η Κατερίνα έχει σκύλο.", "δεν αναφέρεται"],
                ["Ο γείτονας με το μολύβι μένει στον πρώτο όροφο.", "δεν αναφέρεται"],
                ["Η γιαγιά κάπνιζε όταν ήταν νέα.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en pasiva (lo que se prohíbe, se permite, se alquila o se usa)",
                     "targets": ["απαγορεύεται", "χρησιμοποιείται", "επιτρέπεται", "ενοικιάζονται", "απαγορεύονται", "απαγορευόταν"]},
        },
    ],
}
