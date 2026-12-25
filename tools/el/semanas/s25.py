# -*- coding: utf-8 -*-
"""Semana 25 — Βαριέμαι!  Los verbos en -ιέμαι y -ούμαι: presente, imperfecto y aoristo."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

AOR = "Completá con el aoristo."
PRES = "Completá con el presente."

WEEK = {
    "week": 25,
    "title": "Βαριέμαι!",
    "level": "B1",
    "focus": "Las dos familias de verbos en -μαι que faltaban: los en -ιέμαι (βαριέμαι, στενοχωριέμαι, παραπονιέμαι) y los en -ούμαι (ασχολούμαι, θεωρούμαι), en presente, imperfecto y aoristo.",
    "fare": "Decir que te aburrís, que no tenés ganas o que te hartaste; quejarte, preguntarte algo, contar que te pusiste mal; preguntar a qué se dedica alguien y decir de qué depende algo.",
    "tema": "Verbos en -ιέμαι y -ούμαι: presente, imperfecto (βαριόμουν) y aoristo (βαρέθηκα, ασχολήθηκα); θεωρώ / θεωρούμαι, αποτελείται από, εξαρτάται από; el ánimo",
    "keys": [
        "Los verbos en -ιέμαι: **-ιέμαι, -ιέσαι, -ιέται, -ιόμαστε, -ιέστε, -ιούνται**: *βαριέμαι, βαριέσαι, βαριέται, βαριόμαστε, βαριέστε, βαριούνται*.",
        "*βαριέμαι να* + verbo es «no tengo ganas de»: *Βαριέμαι να μαγειρέψω.* Y *Βαρέθηκα!* es «¡me harté!».",
        "El imperfecto lleva ο en todas las personas: *βαριόμουν, βαριόσουν, βαριόταν, βαριόμασταν, βαριόσασταν, βαριόνταν*.",
        "El aoristo es como *σηκώθηκα*: *βαρέθηκα, παραπονέθηκα*; *στενοχωρήθηκα, αναρωτήθηκα, συναντήθηκα, γεννήθηκα*. Con *να* y *θα*: *να βαρεθώ, θα στενοχωρηθεί*.",
        "Los verbos en -ούμαι: **-ούμαι, -είσαι, -είται, -ούμαστε, -είστε, -ούνται**: *Με τι ασχολείσαι;* Aoristo: *ασχολήθηκα*.",
        "*εξαρτάται από* + acusativo es «depende de»; *αποτελείται από*, «está compuesto de»; *θεωρείται* + nominativo, «es considerado».",
    ],
    "lesson": {
        "intro": "De los verbos en -μαι ya manejás dos familias: *σηκώνομαι* y *κοιμάμαι*. Faltan dos, y traen los verbos del ánimo: aburrirse, amargarse, quejarse. La primera, en *-ιέμαι*, es de todos los días; la segunda, en *-ούμαι*, es más chica y un poco más formal. Las terminaciones del pasado ya las conocés de las semanas 19 y 20: acá solo cambia lo que va adelante.",
        "parts": [
            {"h": "Los verbos en -ιέμαι", "blocks": [0, 1]},
            {"h": "El pasado: βαριόμουν y βαρέθηκα", "blocks": [2, 3]},
            {"h": "Los verbos en -ούμαι, depender y el ánimo", "blocks": [4, 5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Βαριέμαι: el presente en -ιέμαι",
                "r": "Mirá estas dos: *Συναντάω τον Νίκο* (me cruzo con Nikos) y *Συναντιέμαι με τον Νίκο* (me encuentro con Nikos). Muchos verbos en **-ιέμαι** son la otra cara de los verbos en -άω: *συναντάω* → *συναντιέμαι*, *κρατάω* → *κρατιέμαι*, *γεννάω* (parir) → *γεννιέμαι* (nacer). Las terminaciones: **-ιέμαι, -ιέσαι, -ιέται, -ιόμαστε, -ιέστε, -ιούνται**. Esa ι no hace sílaba: se pega a la vocal que sigue, que es la que lleva el acento.",
                "table": {"head": ["", "βαριέμαι", "En castellano"], "rows": [
                    ["εγώ", "βαριέμαι", "me aburro"],
                    ["εσύ", "βαριέσαι", "te aburrís"],
                    ["αυτός, αυτή, αυτό", "βαριέται", "se aburre"],
                    ["εμείς", "βαριόμαστε", "nos aburrimos"],
                    ["εσείς", "βαριέστε", "se aburren (ustedes); se aburre (usted)"],
                    ["αυτοί, αυτές, αυτά", "βαριούνται", "se aburren (ellos)"],
                ]},
                "ex": [
                    ["*Βαριέμαι* πολύ όταν βρέχει.", "Me aburro mucho cuando llueve."],
                    ["Γιατί *στενοχωριέσαι*;", "¿Por qué te ponés mal?"],
                    ["Ο πατέρας μου *παραπονιέται* για όλα.", "Mi papá se queja de todo."],
                    ["Δεν *βαριόμαστε* ποτέ μαζί σου.", "Con vos no nos aburrimos nunca."],
                    ["Τα παιδιά *βαριούνται* στο αυτοκίνητο.", "Los chicos se aburren en el auto."],
                ],
                "warn": "En «nosotros» y en «ellos» la ε se va: *βαριόμαστε*, *βαριούνται*. El error típico es seguir con la ε de las otras personas y decir *βαριέμαστε*, que está mal. Y el «me», «te», «se» del castellano no es una palabra aparte: ya está en la terminación.",
                "tip": "*βαριέμαι* viene de *βαρύς*, «pesado», la raíz de «barítono» (voz grave, pesada) y de «barómetro». Lo que te aburre «se te hace pesado».",
                "more": ["En la calle vas a oír también *βαριόσαστε* por *βαριέστε*: es la misma persona, más coloquial."],
                "q": [
                    q("«Ella se aburre» es *αυτή…*", "βαριέται", ["βαριέται", "βαριέσαι", "βαριέμαι"],
                      why="«Ella» es *-ιέται*; *-ιέσαι* es «vos» y *-ιέμαι*, «yo»."),
                    q("«Nos aburrimos» es…", "βαριόμαστε", ["βαριόμαστε", "βαριέστε", "βαριούνται"],
                      why="«Nosotros» cambia de vocal: *-ιόμαστε*; *βαριούνται* es «se aburren»."),
                    q("¿De qué verbo en -άω sale *συναντιέμαι*?", "συναντάω", ["συναντάω", "συνεχίζω", "συμφωνώ"],
                      why="Cambia *-άω* por *-ιέμαι*: *συναντάω*, *συναντιέμαι*."),
                ],
            },
            {
                "h": "Qué dice cada uno y con qué se arma",
                "r": "Cada verbo de esta familia trae su construcción. *βαριέμαι* solo es «me aburro»; con *να* + verbo es «no tengo ganas de», «me da fiaca»; con un acusativo es «estoy harto de». *στενοχωριέμαι* (ponerse mal, amargarse) va con *με* o *για*; *παραπονιέμαι* (quejarse), con *για*; *αναρωτιέμαι* (preguntarse), con *αν*, *πού*, *γιατί*; *συναντιέμαι* (encontrarse), con *με*.",
                "table": {"head": ["Verbo", "Cómo se arma", "Ejemplo"], "rows": [
                    ["βαριέμαι", "να + verbo", "Βαριέμαι να μαγειρέψω."],
                    ["βαριέμαι", "+ acusativo", "Βαριέμαι αυτή τη δουλειά."],
                    ["στενοχωριέμαι", "με / για + acusativo", "Στενοχωριέται με τον αδελφό της."],
                    ["παραπονιέμαι", "για + acusativo", "Παραπονιέται για τον καιρό."],
                    ["αναρωτιέμαι", "αν / πού / γιατί…", "Αναρωτιέμαι αν θα έρθει."],
                    ["συναντιέμαι", "με + acusativo", "Συναντιέμαι με την Άννα στις έξι."],
                    ["κρατιέμαι", "από + acusativo", "Το παιδί κρατιέται από το χέρι μου."],
                    ["γεννιέμαι", "(solo)", "Κάθε μέρα γεννιούνται πολλά παιδιά."],
                ]},
                "ex": [
                    ["*Βαριέμαι να* βγω σήμερα.", "Hoy no tengo ganas de salir."],
                    ["Μη *στενοχωριέσαι*, δεν έγινε τίποτα.", "No te pongas mal, no pasó nada."],
                    ["Οι γείτονες *παραπονιούνται για* τη μουσική.", "Los vecinos se quejan de la música."],
                    ["*Αναρωτιέμαι πού* έβαλα τα κλειδιά μου.", "Me pregunto dónde puse las llaves."],
                    ["Κάθε Παρασκευή *συναντιόμαστε* στην πλατεία.", "Todos los viernes nos encontramos en la plaza."],
                ],
                "warn": "«Quejarse **de**» no es *από*: es *παραπονιέμαι για*. Y no confundas *συναντάω* con *συναντιέμαι*: *συναντάω τον Νίκο* lleva el acusativo directo (me lo cruzo); *συναντιέμαι με τον Νίκο* es que quedamos en vernos. «Preguntarse» tampoco es *ρωτάω* con un pronombre: es *αναρωτιέμαι*.",
                "tip": "*στενοχωριέμαι* está hecho de *στενός* (angosto) y *χώρος* (espacio): quedarse sin lugar. En castellano pasa lo mismo: «angustia» viene de «angosto». Y adentro de *παραπονιέμαι* está *ο πόνος*, el dolor.",
                "q": [
                    q("*Βαριέμαι να διαβάσω* quiere decir…", "no tengo ganas de leer", ["no tengo ganas de leer", "me aburro cuando leo", "tengo que leer"],
                      why="*Βαριέμαι να* es que te da fiaca. Aburrirse es *βαριέμαι*, solo."),
                    q("«Se queja del precio» es *Παραπονιέται ___ την τιμή.*", "για", ["για", "από", "σε"],
                      why="En griego uno se queja «por» algo: *παραπονιέμαι για*."),
                    q("«Me encuentro con María» es…", "Συναντιέμαι με τη Μαρία.", ["Συναντιέμαι με τη Μαρία.", "Συναντιέμαι τη Μαρία.", "Συναντάω με τη Μαρία."],
                      why="Con *-ιέμαι* es quedar con alguien, y va *με*; *συναντάω* va directo."),
                ],
            },
            {
                "h": "El imperfecto: βαριόμουν",
                "r": "Para lo que pasaba seguido o duraba, el imperfecto. Las terminaciones son las de *ερχόμουν* y *καθόμουν* (semana 20), con la ι adelante: **-ιόμουν, -ιόσουν, -ιόταν, -ιόμασταν, -ιόσασταν, -ιόνταν**. Acá no hay nada que elegir: todas las personas llevan ο.",
                "table": {"head": ["", "βαριέμαι → βαριόμουν", "En castellano"], "rows": [
                    ["εγώ", "βαριόμουν", "me aburría"],
                    ["εσύ", "βαριόσουν", "te aburrías"],
                    ["αυτός, αυτή, αυτό", "βαριόταν", "se aburría"],
                    ["εμείς", "βαριόμασταν", "nos aburríamos"],
                    ["εσείς", "βαριόσασταν", "se aburrían (ustedes)"],
                    ["αυτοί, αυτές, αυτά", "βαριόνταν", "se aburrían (ellos)"],
                ]},
                "ex": [
                    ["Όταν ήμουν παιδί, *βαριόμουν* στο σχολείο.", "Cuando era chico, me aburría en la escuela."],
                    ["Η γιαγιά μου δεν *παραπονιόταν* ποτέ.", "Mi abuela no se quejaba nunca."],
                    ["Κάθε Σάββατο *συναντιόμασταν* στην πλατεία.", "Todos los sábados nos encontrábamos en la plaza."],
                    ["Τότε τα παιδιά *γεννιόνταν* στο σπίτι.", "En esa época los chicos nacían en la casa."],
                ],
                "warn": "El presente tiene ε (*βαριέμαι*) y el imperfecto, ο (*βαριόμουν*). El error típico es arrastrar la ε y decir *βαριέμουν*. Fijate en la terminación: *-όμουν*, igual que en *ερχόμουν*.",
                "tip": "Como en castellano, el imperfecto va con las palabras de la costumbre: *πάντα, συχνά, κάθε μέρα, όταν ήμουν παιδί*. «Me aburría» / «me aburrí» es el mismo contraste que *βαριόμουν* / *βαρέθηκα*.",
                "more": ["Vas a oír también *βαριόμουνα, βαριόσουνα* y, para «ellos», *βαριούνταν* o *βαριόντουσαν*: son las mismas formas, más coloquiales. Para «nosotros» y «ustedes» también valen *βαριόμαστε* y *βαριόσαστε*, iguales que en el presente: el contexto dice cuándo."],
                "q": [
                    q("«Me aburría» es…", "βαριόμουν", ["βαριόμουν", "βαριέμαι", "βαρέθηκα"],
                      why="*-ιόμουν* es «me aburría»; *βαρέθηκα* es «me harté»."),
                    q("«Nos encontrábamos» es…", "συναντιόμασταν", ["συναντιόμασταν", "συναντηθήκαμε", "συναντιόσασταν"],
                      why="*-ιόμασταν* es «nosotros», seguido; *συναντηθήκαμε* es una vez."),
                ],
            },
            {
                "h": "El aoristo: βαρέθηκα",
                "r": "Para lo que pasó una vez y terminó, el aoristo, que se arma como *σηκώθηκα* y *κοιμήθηκα* (semana 19). Casi todos hacen **-ήθηκα**: *στενοχωρήθηκα, αναρωτήθηκα, συναντήθηκα, γεννήθηκα, κρατήθηκα*. Dos hacen **-έθηκα**: *βαρέθηκα* y *παραπονέθηκα*. Para *να* y *θα*, sacás *-ηκα* y ponés *-ώ*: *να βαρεθώ, να βαρεθείς, να βαρεθεί, να βαρεθούμε, να βαρεθείτε, να βαρεθούν*.",
                "table": {"head": ["Presente", "Aoristo (yo)", "Nosotros", "Con να / θα", "Castellano"], "rows": [
                    ["βαριέμαι", "βαρέθηκα", "βαρεθήκαμε", "να βαρεθώ", "me aburrí; me harté"],
                    ["παραπονιέμαι", "παραπονέθηκα", "παραπονεθήκαμε", "να παραπονεθώ", "me quejé"],
                    ["στενοχωριέμαι", "στενοχωρήθηκα", "στενοχωρηθήκαμε", "να στενοχωρηθώ", "me puse mal"],
                    ["αναρωτιέμαι", "αναρωτήθηκα", "αναρωτηθήκαμε", "να αναρωτηθώ", "me pregunté"],
                    ["συναντιέμαι", "συναντήθηκα", "συναντηθήκαμε", "να συναντηθώ", "me encontré (con alguien)"],
                    ["γεννιέμαι", "γεννήθηκα", "γεννηθήκαμε", "να γεννηθώ", "nací"],
                    ["κρατιέμαι", "κρατήθηκα", "κρατηθήκαμε", "να κρατηθώ", "me agarré; me aguanté"],
                ]},
                "ex": [
                    ["Χθες *βαρέθηκα* στο πάρτι και έφυγα νωρίς.", "Ayer me aburrí en la fiesta y me fui temprano."],
                    ["*Βαρέθηκα* να περιμένω!", "¡Me harté de esperar!"],
                    ["Η Άννα *στενοχωρήθηκε* με την είδηση.", "Anna se puso mal con la noticia."],
                    ["*Συναντηθήκαμε* στο λιμάνι στις οκτώ.", "Nos encontramos en el puerto a las ocho."],
                    ["Μην το πεις στη μαμά: θα *στενοχωρηθεί*.", "No se lo digas a mamá: se va a poner mal."],
                ],
                "warn": "El acento es el del aoristo de siempre, en la antepenúltima: *βαρέθηκα*, pero *βαρεθήκαμε*, *βαρεθήκατε*. Y con *να* y *θα* salta a la última: *θα βαρεθώ*. No pongas *-ηκα* después de *θα*: *θα βαρέθηκα* no existe.",
                "tip": "*Βαρέθηκα!*, solo, es «¡me harté!», «¡basta!». Y *γεννιέμαι* tiene la raíz de «génesis», «genética» y «generación»: *γεννήθηκα το 1990*, nací en 1990.",
                "more": ["De *στενοχωριέμαι* vas a ver también *στενοχωρέθηκα*: es muy común en el habla, aunque el diccionario (ΛΚΝ) da *στενοχωρήθηκα*, que es la que conviene escribir."],
                "q": [
                    q("«Me harté» es…", "βαρέθηκα", ["βαρέθηκα", "βαριόμουν", "βαριέμαι"],
                      why="*βαρέθηκα*, una vez y ya está; *βαριόμουν* es «me aburría»."),
                    q("«Nos quejamos» (ayer) es…", "παραπονεθήκαμε", ["παραπονεθήκαμε", "παραπονέθηκαν", "παραπονιόμαστε"],
                      why="«Nosotros» lleva la fuerza en la antepenúltima: *παραπονε-θή-κα-με*."),
                    q("«No quiero que te aburras» es *Δεν θέλω να…*", "βαρεθείς", ["βαρεθείς", "βαρέθηκες", "βαρεθώ"],
                      why="El que no se tiene que aburrir sos vos: *-είς*, *βαρεθείς*."),
                ],
            },
            {
                "h": "Ασχολούμαι: los verbos en -ούμαι",
                "r": "La última familia es la otra cara de los verbos en -ώ de la semana 18: *θεωρώ* (considero) → *θεωρούμαι* (soy considerado). Las terminaciones: **-ούμαι, -είσαι, -είται, -ούμαστε, -είστε, -ούνται**. Los de esta semana: *ασχολούμαι με* (ocuparse de, dedicarse a), *μιμούμαι* (imitar), *διηγούμαι* (contar, narrar), *θεωρούμαι* y *αποτελούμαι*. El aoristo, en *-ήθηκα*: *ασχολήθηκα, μιμήθηκα, διηγήθηκα, θεωρήθηκα*.",
                "table": {"head": ["", "ασχολούμαι", "En castellano"], "rows": [
                    ["εγώ", "ασχολούμαι", "me dedico, me ocupo"],
                    ["εσύ", "ασχολείσαι", "te dedicás"],
                    ["αυτός, αυτή, αυτό", "ασχολείται", "se dedica"],
                    ["εμείς", "ασχολούμαστε", "nos dedicamos"],
                    ["εσείς", "ασχολείστε", "se dedican (ustedes); se dedica (usted)"],
                    ["αυτοί, αυτές, αυτά", "ασχολούνται", "se dedican (ellos)"],
                ]},
                "ex": [
                    ["Με τι *ασχολείσαι*; – Είμαι δάσκαλος.", "¿A qué te dedicás? – Soy maestro."],
                    ["Η Ελένη *ασχολείται* με τη μουσική.", "Eleni se dedica a la música."],
                    ["Το παιδί *μιμείται* τον πατέρα του.", "El nene imita a su papá."],
                    ["Ο παππούς *διηγείται* ιστορίες από το χωριό.", "El abuelo cuenta historias del pueblo."],
                    ["Πέρσι *ασχολήθηκα* πολύ με τα ελληνικά.", "El año pasado me dediqué mucho al griego."],
                ],
                "warn": "«¿A qué te dedicás?» no es *Τι κάνεις;*, que es «¿cómo andás?». Se pregunta *Με τι ασχολείσαι;*, con *με*: «ocuparse **de**» es *ασχολούμαι με*, no *από*. Y las personas con ει (*-είσαι, -είται, -είστε*) no llevan ου: *ασχολούσαι* no existe.",
                "tip": "*ασχολούμαι* es *α-* (sin) + *σχολή* (tiempo libre, de donde sale «escuela»): estar ocupado es «no tener ocio». El castellano hizo lo mismo con el latín: «negocio» es *nec* + *otium*, «no ocio». Y de *μιμούμαι* salen «mimo» y «mímica».",
                "more": ["El imperfecto de esta familia se usa poco; para reconocerlo: *ασχολούμουν, ασχολούσουν, ασχολούνταν, ασχολούμασταν, ασχολούσασταν, ασχολούνταν*."],
                "q": [
                    q("«Ella se dedica a la música» es *___ με τη μουσική.*", "Ασχολείται", ["Ασχολείται", "Ασχολείσαι", "Ασχολούμαι"],
                      why="«Ella» es *-είται*; *ασχολείσαι* es «vos» y *ασχολούμαι*, «yo»."),
                    q("¿Cómo preguntás «¿a qué te dedicás?»?", "Με τι ασχολείσαι;", ["Με τι ασχολείσαι;", "Τι κάνεις;", "Από τι ασχολείσαι;"],
                      why="*ασχολούμαι* va con *με*, y la preposición abre la pregunta: *Με τι*."),
                    q("«Me dediqué» es…", "ασχολήθηκα", ["ασχολήθηκα", "ασχολούμαι", "ασχολήθηκε"],
                      why="Los verbos en *-ούμαι* pasan a *-ήθηκα*: *ασχολήθηκα*."),
                ],
            },
            {
                "h": "Θεωρώ, θεωρείται, αποτελείται, εξαρτάται",
                "r": "Tres verbos para hablar de ideas y de política. **θεωρώ** es «considerar»: lleva dos acusativos (*Τον θεωρώ φίλο μου*) o *ότι*. **θεωρούμαι** es «ser considerado» y lo que sigue va en nominativo: *Ο Θαλής θεωρείται ο πρώτος φιλόσοφος.* **αποτελείται από** es «está compuesto de». Y **εξαρτάται από** es «depende de»; solo, *Εξαρτάται* es la respuesta «Depende».",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["θεωρώ + acusativo", "considerar", "Τον θεωρώ καλό γιατρό."],
                    ["θεωρώ ότι", "considerar que", "Θεωρώ ότι έχεις δίκιο."],
                    ["θεωρούμαι + nominativo", "ser considerado", "Θεωρείται επικίνδυνος."],
                    ["αποτελείται από", "está compuesto de", "Η εβδομάδα αποτελείται από επτά μέρες."],
                    ["εξαρτάται από", "depende de", "Εξαρτάται από τον καιρό."],
                ]},
                "ex": [
                    ["Οι Αθηναίοι τον *θεωρούσαν* επικίνδυνο.", "Los atenienses lo consideraban peligroso."],
                    ["Ο Αριστείδης *θεωρείται* δίκαιος άνθρωπος.", "Arístides es considerado un hombre justo."],
                    ["Το διαμέρισμα *αποτελείται από* τρία δωμάτια.", "El departamento tiene (está compuesto de) tres ambientes."],
                    ["Θα ψηφίσεις; – *Εξαρτάται*.", "¿Vas a votar? – Depende."],
                    ["Η απόφαση *εξαρτάται από* την *ψήφο* της *πλειοψηφίας*.", "La decisión depende del voto de la mayoría."],
                ],
                "warn": "«Depende **de**» y «compuesto **de**» tientan con el genitivo: no. Van con *από* + acusativo: *εξαρτάται από τον καιρό*. Y cuidado con *η ψήφος*: termina en -ος pero es **femenina**: *η ψήφος, την ψήφο, μία ψήφος*. El castellano («el voto») empuja para el otro lado.",
                "tip": "*εξαρτάται* es, por dentro, «cuelga de»: la misma imagen que «de-pender» (pender es colgar). *θεωρώ* es la raíz de «teoría»; *η δύναμη*, la de «dinámico» y «dinamita»; *το όστρακο*, la de «ostracismo» y «ostra». Y *η πλειοψηφία* es «más votos».",
                "more": ["*έχεις δίκιο* es «tenés razón» (de *δίκαιος*, justo). En plural, *εξαρτάται* hace *εξαρτώνται*: *Όλα εξαρτώνται από εσένα.*"],
                "q": [
                    q("«Depende del tiempo» es *Εξαρτάται…*", "από τον καιρό", ["από τον καιρό", "του καιρού", "με τον καιρό"],
                      why="*εξαρτάται* va con *από* más acusativo: *από τον καιρό*."),
                    q("*Θεωρείται σοφός* quiere decir…", "es considerado sabio", ["es considerado sabio", "considera al sabio", "quiere ser sabio"],
                      why="*-είται* es pasiva: lo consideran a él; «considera» es *θεωρεί*."),
                    q("¿Qué género tiene *ψήφος*?", "femenino: η ψήφος", ["femenino: η ψήφος", "masculino: ο ψήφος", "neutro: το ψήφος"],
                      why="Termina en *-ος* pero es femenina, como *η έξοδος*. Por eso es *την ψήφο*."),
                ],
            },
            {
                "h": "El ánimo: λυπάμαι, κέφι, διάθεση",
                "r": "Para decir cómo andás de ganas. **λυπάμαι** (lo siento, lo lamento) va como *κοιμάμαι*; su aoristo es *λυπήθηκα*. **έχω κέφι** es estar de buen humor, con ganas; **δεν έχω διάθεση να…**, no estar de ánimo para algo. *Τι βαρεμάρα!* es «¡qué fiaca!», «¡qué embole!». Y dos palabras para matizar: **μάλλον** (probablemente; más bien) y **τουλάχιστον** (por lo menos).",
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Λυπάμαι.", "Lo siento."],
                    ["Λυπάμαι που άργησα.", "Siento haber llegado tarde."],
                    ["Έχω κέφι.", "Estoy de buen humor, tengo ganas."],
                    ["Δεν έχω κέφι για τίποτα.", "No tengo ganas de nada."],
                    ["Δεν έχω διάθεση να βγω.", "No estoy de ánimo para salir."],
                    ["Τι βαρεμάρα!", "¡Qué fiaca! ¡Qué aburrimiento!"],
                    ["μάλλον", "probablemente; más bien"],
                    ["τουλάχιστον", "por lo menos"],
                ]},
                "ex": [
                    ["*Λυπάμαι*, δεν μπορώ να έρθω.", "Lo siento, no puedo ir."],
                    ["Σήμερα δεν έχω *κέφι* για τίποτα.", "Hoy no tengo ganas de nada."],
                    ["Δεν έχω *διάθεση* να μαγειρέψω.", "No estoy de ánimo para cocinar."],
                    ["*Μάλλον* θα μείνω στο σπίτι.", "Probablemente me quede en casa."],
                    ["*Τουλάχιστον* δεν βρέχει.", "Por lo menos no llueve."],
                ],
                "warn": "*συγγνώμη* y *λυπάμαι* no son lo mismo: con *συγγνώμη* pedís perdón o permiso (pisaste a alguien, querés pasar); con *λυπάμαι* lamentás algo, sea o no culpa tuya. Y con los verbos de sentimiento el «que» suele ser *που*: *λυπάμαι που…*, *χαίρομαι που ήρθες*.",
                "tip": "*το κέφι* no viene del griego antiguo: llegó del turco (*keyif*), que lo tomó del árabe. Es la palabra de la fiesta griega: cuando hay *κέφι*, se canta y se baila.",
                "q": [
                    q("¿Qué decís para lamentar que no podés ir?", "Λυπάμαι.", ["Λυπάμαι.", "Παρακαλώ.", "Ορίστε."],
                      why="*Λυπάμαι* es «lo siento»; *Παρακαλώ* es «por favor» y *Ορίστε*, «acá tiene»."),
                    q("*Μάλλον θα έρθει* quiere decir…", "probablemente venga", ["probablemente venga", "por lo menos viene", "ya vino"],
                      why="*Μάλλον* es «probablemente», y *θα* dice que todavía no pasó."),
                    q("«No tengo ganas» es *Δεν έχω…*", "κέφι", ["κέφι", "κίνδυνο", "ψήφο"],
                      why="*κέφι* son las ganas; *κίνδυνος* es peligro y *ψήφος*, voto."),
                ],
            },
            {
             "h": "Με νοιάζει, μου αρέσει: ¿με o μου?",
             "r": "Hay verbos que van en tercera persona, como nuestro «me gusta». La cosa es el sujeto y la persona, una palabrita adelante. Con unos es **μου**: *μου αρέσει, μου λείπει, μου φαίνεται*. Con otros, **με**: *με νοιάζει* (me importa), *με ενδιαφέρει* (me interesa), *με πειράζει* (me molesta). Para vos y para él pasa lo mismo: *σου αρέσει* pero ***σε** ενδιαφέρει*; *του αρέσει* pero ***τον** ενδιαφέρει*.",
             "table": {
              "head": [
               "Griego",
               "Castellano",
               "¿Cuál?"
              ],
              "rows": [
               [
                "με νοιάζει",
                "me importa",
                "με"
               ],
               [
                "με ενδιαφέρει",
                "me interesa",
                "με"
               ],
               [
                "με πειράζει",
                "me molesta",
                "με"
               ],
               [
                "με πονάει",
                "me duele",
                "με"
               ],
               [
                "μου αρέσει",
                "me gusta",
                "μου"
               ],
               [
                "μου λείπει",
                "extraño, me falta",
                "μου"
               ],
               [
                "μου φαίνεται",
                "me parece",
                "μου"
               ],
               [
                "μου χρειάζεται",
                "me hace falta",
                "μου"
               ]
              ]
             },
             "ex": [
              [
               "Δεν *με νοιάζει* τι λένε.",
               "No me importa lo que dicen."
              ],
              [
               "*Σε πειράζει* να ανοίξω το παράθυρο;",
               "¿Te molesta si abro la ventana?"
              ],
              [
               "*Μου λείπουν* οι φίλοι μου.",
               "Extraño a mis amigos."
              ],
              [
               "*Την ενδιαφέρει* πολύ η ιστορία.",
               "A ella le interesa mucho la historia."
              ]
             ],
             "warn": "«Te extraño» es *μου λείπεις*: «me faltás». El que falta es el otro, y el verbo cambia con él: *μου λείπ**εις***, te extraño; *μου λείπ**ουν***, los extraño.",
             "tip": "Probá con «a él»: si en griego dirías *τον*, es de los de *με*; si dirías *του*, de los de *μου*. *Τον νοιάζει*, *του αρέσει*.",
             "q": [
              {
               "prompt": "«No me importa» es…",
               "answer": "Δεν με νοιάζει.",
               "options": [
                "Δεν με νοιάζει.",
                "Δεν μου νοιάζει.",
                "Δεν εγώ νοιάζει."
               ],
               "why": "*Νοιάζει* es de los de *με*."
              },
              {
               "prompt": "«Te extraño» es…",
               "answer": "Μου λείπεις.",
               "options": [
                "Μου λείπεις.",
                "Σου λείπω.",
                "Με λείπεις."
               ],
               "why": "«Me faltás»: *μου*, y el verbo en vos. *Σου λείπω* es «me extrañás»."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["βαριέμαι", "aburrirse; no tener ganas", "Βαριέμαι να μαγειρέψω."],
        ["στενοχωριέμαι", "ponerse mal, amargarse", "Μη στενοχωριέσαι."],
        ["παραπονιέμαι", "quejarse", "Παραπονιέται για τον καιρό."],
        ["αναρωτιέμαι", "preguntarse", "Αναρωτιέμαι αν θα έρθει."],
        ["συναντιέμαι", "encontrarse con alguien", "Συναντιόμαστε στις έξι στην πλατεία."],
        ["γεννιέμαι", "nacer", "Κάθε μέρα γεννιούνται πολλά παιδιά."],
        ["κρατιέμαι", "agarrarse; aguantarse", "Το παιδί κρατιέται από το χέρι της μητέρας του."],
        ["ασχολούμαι", "ocuparse de, dedicarse a", "Με τι ασχολείσαι;"],
        ["θεωρούμαι", "ser considerado", "Η Αθήνα θεωρείται η πατρίδα της δημοκρατίας."],
        ["θεωρώ", "considerar", "Τον θεωρώ καλό φίλο."],
        ["αποτελούμαι", "estar compuesto de", "Η εβδομάδα αποτελείται από επτά μέρες."],
        ["εξαρτάται", "depende", "Εξαρτάται από τον καιρό."],
        ["μιμούμαι", "imitar", "Το παιδί μιμείται τον αδελφό του."],
        ["διηγούμαι", "contar, narrar", "Η γιαγιά διηγείται ένα παραμύθι."],
        ["λυπάμαι", "lamentar, sentirlo", "Λυπάμαι πολύ."],
        ["ο κίνδυνος", "el peligro", "Στη θάλασσα υπάρχει πάντα κίνδυνος."],
        ["επικίνδυνος", "peligroso", "Αυτός ο δρόμος είναι επικίνδυνος."],
        ["η ψήφος", "el voto", "Κάθε πολίτης έχει μία ψήφο."],
        ["ψηφίζω", "votar", "Την Κυριακή ψηφίζουμε."],
        ["το όστρακο", "el pedazo de vasija; la concha", "Έγραψε ένα όνομα πάνω στο όστρακο."],
        ["η εξορία", "el exilio, el destierro", "Έζησε δέκα χρόνια στην εξορία."],
        ["διώχνω", "echar", "Οι Αθηναίοι έδιωξαν τον Αριστείδη από την πόλη."],
        ["ο αρχηγός", "el jefe, el líder", "Ο αρχηγός μίλησε στους στρατιώτες."],
        ["η δύναμη", "la fuerza; el poder", "Δεν έχω δύναμη να σηκωθώ."],
        ["η πλειοψηφία", "la mayoría", "Η πλειοψηφία ψήφισε «ναι»."],
        ["η βαρεμάρα", "el aburrimiento, la fiaca", "Τι βαρεμάρα σήμερα!"],
        ["η διάθεση", "el ánimo, las ganas", "Δεν έχω διάθεση να βγω."],
        ["το κέφι", "el buen humor, las ganas", "Σήμερα έχω πολύ κέφι."],
        ["μάλλον", "más bien; probablemente", "Μάλλον θα βρέξει."],
        ["τουλάχιστον", "por lo menos", "Τουλάχιστον δεν κάνει κρύο."],
    ],
    "can": [
        ("Decir que te aburrís o que no tenés ganas de algo", [12, 16, 28]),
        ("Quejarte, preguntarte algo y contar que te pusiste mal", [13, 14, 31]),
        ("Contar en pasado: me aburrí, me harté, nací, nos encontramos", [23, 25, 30]),
        ("Preguntar a qué se dedica alguien y decir de qué depende algo", [45, 46, 48]),
    ],
    "items": [
        # parte 0 — los verbos en -ιέμαι, en presente (1-17)
        ch(0, "¿Qué significa?", "Βαριέμαι να μαγειρέψω.", "No tengo ganas de cocinar.", ["No tengo ganas de cocinar.", "No tengo tiempo de cocinar.", "Tengo que ponerme a cocinar."], "*βαριέμαι να* + verbo: «no tengo ganas de», «me da fiaca». El castellano lo dice con «tener»; el griego, con un solo verbo."),
        ch(0, "Elegí.", "Ο Πέτρος ___ στο μάθημα. (βαριέμαι)", "βαριέται", ["βαριέται", "βαριέμαι", "βαριέσαι"], "«Él»: *-ιέται*, *βαριέται*. El «se» de «se aburre» ya está en la terminación."),
        ch(0, "Elegí.", "Εμείς δεν ___ ποτέ μαζί σου. (βαριέμαι)", "βαριόμαστε", ["βαριόμαστε", "βαριέστε", "βαριούνται"], "En «nosotros» la ε se cambia por ο: *βαριόμαστε*. *βαριέστε* es «ustedes» y *βαριούνται*, «ellos»."),
        ch(0, "Elegí.", "Οι γείτονες ___ για τη μουσική. (παραπονιέμαι)", "παραπονιούνται", ["παραπονιούνται", "παραπονιέμαι", "παραπονιέται"], "«Ellos»: *-ιούνται*, con ου. *παραπονιέται* es «él, ella»."),
        ch(0, "¿Qué preposición va?", "Η Ελένη παραπονιέται ___ τον καιρό.", "για", ["για", "από", "σε"], "«Quejarse de» es *παραπονιέμαι για*. El «de» del castellano tienta con *από*, pero no va."),
        ch(0, "¿*συναντάω* o *συναντιέμαι*?", "Αύριο ___ με τον Νίκο στις έξι.", "συναντιέμαι", ["συναντιέμαι", "συναντάω", "συναντάει"], "Con *με* va *συναντιέμαι*: «me encuentro con». *συναντάω* lleva el acusativo directo: *συναντάω τον Νίκο*."),
        li(0, "βαριέσαι", ["βαριέσαι", "βαριέται", "βαριέστε"], "*βαριέσαι*: te aburrís. Termina en -σαι, como *είσαι* y *κοιμάσαι*."),
        cz(0, PRES, "Γιατί ___; Τι έγινε; (στενοχωριέμαι, εσύ)", "στενοχωριέσαι", note="«Vos»: *-ιέσαι*, *στενοχωριέσαι*. El acento va en la ε, no en la ι."),
        cz(0, PRES, "Η Μαρία ___ αν θα βρέξει αύριο. (αναρωτιέμαι)", "αναρωτιέται", note="«Ella»: *αναρωτιέται*. «Preguntarse si» es *αναρωτιέμαι αν*, sin ningún pronombre aparte."),
        cz(0, PRES, "Κάθε Παρασκευή ___ με τους φίλους μας στην πλατεία. (συναντιέμαι, εμείς)", "συναντιόμαστε", note="«Nosotros»: *-ιόμαστε*, con ο: *συναντιόμαστε*."),
        cz(0, PRES, "Εσείς δεν ___ ποτέ; (βαριέμαι)", "βαριέστε", ["βαριόσαστε"], "«Ustedes»: *-ιέστε*, *βαριέστε*. Vuelve la ε: solo «nosotros» y «ellos» la cambian."),
        tr(0, "No tengo ganas de salir. (con βαριέμαι)", "Βαριέμαι να βγω.", ["Βαριέμαι να βγαίνω.", "Βαριέμαι να βγω έξω.", "Βαριέμαι να βγαίνω έξω.", "Εγώ βαριέμαι να βγω."], "*βαριέμαι να* + verbo. *βγαίνω* hace *να βγω* (semana 14)."),
        tr(0, "Mi madre se queja del tiempo (del clima).", "Η μητέρα μου παραπονιέται για τον καιρό.", ["Η μαμά μου παραπονιέται για τον καιρό.", "Για τον καιρό παραπονιέται η μητέρα μου."], "*παραπονιέμαι για* + acusativo: *για τον καιρό*. Sin pronombre aparte para el «se»."),
        tr(0, "Me pregunto dónde está Nikos.", "Αναρωτιέμαι πού είναι ο Νίκος.", ["Αναρωτιέμαι πού βρίσκεται ο Νίκος.", "Αναρωτιέμαι ο Νίκος πού είναι.", "Εγώ αναρωτιέμαι πού είναι ο Νίκος."], "*αναρωτιέμαι* + la pregunta indirecta. *πού* lleva acento porque pregunta, y Nikos, su artículo."),
        ty(0, "Pasá la oración al plural: cambiá *το παιδί* por *τα παιδιά*.", "Το παιδί βαριέται στο σπίτι.", "Τα παιδιά βαριούνται στο σπίτι.", ["Τα παιδιά βαριούνται σπίτι."], "«Ellos»: *-ιούνται*. En griego de hoy el neutro plural lleva el verbo en plural: *τα παιδιά βαριούνται*."),
        fx(0, "Εμείς βαριέμαστε πολύ στο γραφείο.", "βαριέμαστε", "βαριόμαστε", "conjugacion", "En «nosotros» va ο: *βαριόμαστε*. La ε es de *βαριέμαι, βαριέσαι, βαριέται, βαριέστε*."),
        di(0, "Μη στενοχωριέσαι, δεν έγινε τίποτα.", note="*στενοχωριέσαι*: ω en el medio (de *χώρος*) y -αι al final, que suena «e». La prohibición, con *μην* + el verbo."),
        # parte 1 — el imperfecto y el aoristo (18-33)
        ch(1, "Elegí: lo que pasaba seguido.", "Όταν ήμουν παιδί, ___ πάντα στο σχολείο. (βαριέμαι, εγώ)", "βαριόμουν", ["βαριόμουν", "βαρέθηκα", "βαριέμαι"], "*πάντα* y *όταν ήμουν παιδί* piden el imperfecto: «me aburría», *βαριόμουν*, con ο. *βαρέθηκα* es «me aburrí»."),
        ch(1, "¿Qué significa?", "Βαρέθηκα να περιμένω.", "Me harté de esperar.", ["Me harté de esperar.", "Tengo ganas de esperar.", "Me voy a cansar de esperar."], "*βαρέθηκα* es el aoristo de *βαριέμαι*: «me aburrí» y también «me harté»."),
        ch(1, "Elegí el aoristo.", "Χθες η Ελένη ___ πολύ με την είδηση. (στενοχωριέμαι)", "στενοχωρήθηκε", ["στενοχωρήθηκε", "στενοχωριέται", "στενοχωρήθηκα"], "*χθες*, una vez: aoristo. «Ella»: *στενοχωρήθηκε*. *στενοχωρήθηκα* es «yo»."),
        ch(1, "Elegí.", "Ο Σωκράτης ___ στην Αθήνα το 470 π.Χ.", "γεννήθηκε", ["γεννήθηκε", "γεννιέται", "γέννησε"], "«Nació»: *γεννήθηκε*, de *γεννιέμαι*. *γέννησε* es de *γεννάω*, «parir»: lo dice la madre."),
        li(1, "βαρέθηκα", ["βαρέθηκα", "βαρέθηκε", "βαρεθήκαμε"], "*βαρέθηκα*: me aburrí, me harté. La -α final es la de «yo»; fijate dónde cae el acento en *βαρεθήκαμε*."),
        cz(1, AOR, "Χθες στο πάρτι ___ πολύ και έφυγα νωρίς. (βαριέμαι, εγώ)", "βαρέθηκα", note="*βαριέμαι* → *βαρέθηκα*, con ε antes de -θηκα. Es uno de los dos en *-έθηκα*."),
        cz(1, AOR, "Χθες το βράδυ οι γείτονες ___ για τη μουσική. (παραπονιέμαι)", "παραπονέθηκαν", ["παραπονεθήκανε"], "*παραπονιέμαι* → *παραπονέθηκα*; «ellos»: *παραπονέθηκαν*."),
        cz(1, AOR, "Προχθές ___ με την Κατερίνα στο λιμάνι. (συναντιέμαι, εμείς)", "συναντηθήκαμε", note="*συναντιέμαι* → *συναντήθηκα*; en «nosotros» el acento queda en la antepenúltima: *συναντηθήκαμε*."),
        cz(1, "Completá con el imperfecto.", "Όταν μέναμε στο χωριό, δεν ___ ποτέ. (βαριέμαι, εμείς)", "βαριόμασταν", ["βαριόμαστε"], "Lo que pasaba todo el tiempo: imperfecto. «Nosotros»: *-ιόμασταν*, como *ερχόμασταν* (también vale *βαριόμαστε*)."),
        cz(1, "Completá con el tema del aoristo (un viaje, una vez).", "Χωρίς βιβλίο θα ___ στο πλοίο. (βαριέμαι, εσύ)", "βαρεθείς", note="*βαρέθηκα* → sacás *-ηκα* y ponés *-ώ*: *θα βαρεθώ, θα βαρεθείς*. El acento va al final."),
        tr(1, "Ayer me aburrí en la clase.", "Χθες βαρέθηκα στο μάθημα.", ["Βαρέθηκα στο μάθημα χθες.", "Χθες στο μάθημα βαρέθηκα.", "Εγώ χθες βαρέθηκα στο μάθημα.", "Χθες εγώ βαρέθηκα στο μάθημα."], "Una vez, ayer: aoristo, *βαρέθηκα*. «Me aburría» sería *βαριόμουν*."),
        tr(1, "Mis hijos nacieron en Atenas.", "Τα παιδιά μου γεννήθηκαν στην Αθήνα.", ["Στην Αθήνα γεννήθηκαν τα παιδιά μου.", "Τα παιδιά μου γεννήθηκαν στην Αθήνα."], "*γεννιέμαι* → *γεννήθηκα*, *γεννήθηκαν*: ya lo usabas como fórmula («nací»); ahora sabés de dónde sale."),
        tr(1, "Me harté de esperar.", "Βαρέθηκα να περιμένω.", ["Εγώ βαρέθηκα να περιμένω.", "Βαρέθηκα πια να περιμένω."], "*βαρέθηκα να* + verbo. Va *να περιμένω*, la forma del presente: lo que cansa es algo que dura."),
        ty(1, "Pasá a ayer: cambiá *σήμερα* por *χθες* y poné el verbo en aoristo.", "Σήμερα η Άννα στενοχωριέται με τον αδελφό της.", "Χθες η Άννα στενοχωρήθηκε με τον αδελφό της.", ["Χθες η Άννα στενοχωρέθηκε με τον αδελφό της."], "*στενοχωριέμαι* → *στενοχωρήθηκα*; «ella»: *στενοχωρήθηκε*."),
        fx(1, "Χθες βαρέθηκαμε πολύ στο θέατρο.", "βαρέθηκαμε", "βαρεθήκαμε", "tilde", "El acento no puede ir más atrás que la antepenúltima: *βαρέθηκα*, pero *βαρεθήκαμε*."),
        di(1, "Βαρέθηκα να περιμένω το λεωφορείο.", note="*βαρέθηκα* con ε y η; *λεωφορείο* con ω y ει."),
        # parte 2 — los verbos en -ούμαι, depender y el ánimo (34-50)
        ch(2, "Elegí.", "Με τι ___; – Είμαι γιατρός. (ασχολούμαι, εσύ)", "ασχολείσαι", ["ασχολείσαι", "ασχολούμαι", "ασχολείται"], "«Vos»: *-είσαι*, *ασχολείσαι*. Es la pregunta de «¿a qué te dedicás?»."),
        ch(2, "¿*θεωρεί* o *θεωρείται*?", "Ο Θαλής ___ ο πρώτος φιλόσοφος.", "θεωρείται", ["θεωρείται", "θεωρεί", "θεωρούνται"], "«Es considerado»: *θεωρείται*, y lo que sigue va en nominativo. *θεωρεί* sería «él considera», y falta a quién."),
        ch(2, "Elegí.", "Το διαμέρισμα ___ από τρία δωμάτια.", "αποτελείται", ["αποτελείται", "αποτελούμαι", "αποτελούνται"], "*αποτελείται από*: «está compuesto de». El sujeto es *το διαμέρισμα*, una sola cosa: tercera del singular."),
        ch(2, "¿Cómo se dice «del tiempo»?", "Θα πάμε στην παραλία; – Εξαρτάται ___.", "από τον καιρό", ["από τον καιρό", "του καιρού", "με τον καιρό"], "«Depende de» es *εξαρτάται από* + acusativo. El «de» del castellano no es acá un genitivo."),
        ch(2, "¿Qué significa?", "Μάλλον θα βρέξει.", "Probablemente va a llover.", ["Probablemente va a llover.", "Por lo menos va a llover.", "Probablemente ya llovió."], "*μάλλον* es «probablemente». «Por lo menos» es *τουλάχιστον*."),
        ch(2, "Elegí el artículo.", "Κάθε πολίτης έχει ___ ψήφο.", "μία", ["μία", "έναν", "ένας"], "*η ψήφος* es femenina aunque termine en -ος: *μία ψήφο*. «El voto» del castellano engaña."),
        li(2, "ασχολείται", ["ασχολείται", "ασχολείσαι", "ασχολείστε"], "*ασχολείται*: se dedica. Las tres suenan parecido; cambia la consonante: τ, σ, στ."),
        cz(2, PRES, "Η Ελένη ___ με τη μουσική. (ασχολούμαι)", "ασχολείται", note="«Ella»: *-είται*, con ει: *ασχολείται*."),
        cz(2, PRES, "Εμείς ___ με την πολιτική. (ασχολούμαι)", "ασχολούμαστε", note="«Nosotros»: *-ούμαστε*. Con ου van *εγώ, εμείς* y *αυτοί*; con ει, las otras tres."),
        cz(2, AOR, "Πέρσι ο Κώστας ___ πολύ με τον κήπο του. (ασχολούμαι)", "ασχολήθηκε", note="*ασχολούμαι* → *ασχολήθηκα*; «él»: *ασχολήθηκε*."),
        cz(2, PRES, "Τώρα η γιαγιά ___ μια ιστορία στα παιδιά. (διηγούμαι)", "διηγείται", note="*διηγούμαι* va como *ασχολούμαι*: «ella», *διηγείται*."),
        tr(2, "¿A qué te dedicás?", "Με τι ασχολείσαι;", ["Τι δουλειά κάνεις;", "Εσύ με τι ασχολείσαι;", "Με τι ασχολείσαι εσύ;"], "*ασχολούμαι με*: la preposición va adelante, con *τι*. *Τι κάνεις;* es otra cosa: «¿cómo andás?»."),
        tr(2, "Depende del precio.", "Εξαρτάται από την τιμή.", ["Από την τιμή εξαρτάται."], "*εξαρτάται από* + acusativo: *από την τιμή*."),
        tr(2, "Lo siento, hoy no tengo ganas. (con κέφι)", "Λυπάμαι, σήμερα δεν έχω κέφι.", ["Συγγνώμη, σήμερα δεν έχω κέφι.", "Συγγνώμη, δεν έχω κέφι σήμερα.", "Λυπάμαι, δεν έχω κέφι σήμερα.", "Λυπάμαι, αλλά σήμερα δεν έχω κέφι.", "Λυπάμαι, αλλά δεν έχω κέφι σήμερα.", "Λυπάμαι, σήμερα δεν έχω διάθεση.", "Λυπάμαι, δεν έχω διάθεση σήμερα."], "*λυπάμαι* para lamentar; *δεν έχω κέφι*, «no tengo ganas», sin artículo."),
        ty(2, "Decilo sin decir quién lo considera: empezá con *Ο Αριστείδης* y usá *θεωρούμαι*.", "Οι Αθηναίοι θεωρούν τον Αριστείδη δίκαιο.", "Ο Αριστείδης θεωρείται δίκαιος.", ["Ο Αριστείδης θεωρείται δίκαιος από τους Αθηναίους."], "Con *θεωρείται* todo pasa al nominativo: *ο Αριστείδης… δίκαιος*, con su -ς."),
        fx(2, "Ο ψήφος του πολίτη είναι ελεύθερη.", "Ο", "Η", "genero", "*η ψήφος* es femenina: por eso *ελεύθερη*. Lo que está mal es el artículo."),
        di(2, "Λυπάμαι, αλλά δεν έχω διάθεση σήμερα.", note="*λυπάμαι* con υ y -αι; *διάθεση* con η al final, como *η απόφαση* y *η ερώτηση*."),
        # lo que piden los programas oficiales y no estaba
        bl(7, ch(2, "Elegí la forma correcta.", "Εμένα δεν ___ ενδιαφέρει το ποδόσφαιρο.", "με", ["με", "μου", "το"], "*Ενδιαφέρει* es de los de ***με***.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Ο Νίκος κολυμπάει κάθε μέρα: ___ αρέσει πολύ η θάλασσα.", "του", ["του", "τον", "το"], "*Αρέσει* es de los de ***μου***: a él, *του*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Η Άννα διαβάζει πολύ: ___ ενδιαφέρει η ιστορία.", "την", ["την", "της", "τη"], "A ella, con los de ***με*** → *την*.")),
        bl(7, cz(2, "Completá.", "___ πειράζει να καθίσω εδώ; (a vos)", "Σε", note="*Πειράζει* es de los de *με*: a vos, *σε*.")),
        bl(7, cz(2, "Completá.", "___ λείπεις πολύ! Πότε θα γυρίσεις; (a mí)", "Μου", note="«Me faltás»: *λείπει* es de los de *μου*.")),
        bl(7, tr(2, "Te extraño.", "Μου λείπεις", note="«Me faltás»: *μου λείπεις*.")),
        bl(7, fx(2, "Δεν μου νοιάζει τι λένε οι άλλοι.", "μου", "με", "pronombre", "*Νοιάζει* es de los de *με*.")),
        bl(6, ch(2, "Elegí la forma correcta.", "Χαίρομαι ___ ήρθες στο πάρτι!", "που", ["που", "να", "αν"], "Con lo que sentís, el «que» es *που*.")),
        bl(6, cz(2, "Completá.", "Λυπάμαι ___ άργησα τόσο πολύ. (que)", "που", note="*Λυπάμαι **που***: con los verbos de sentir.")),
    ],
    "lecturas": [
        {
            "emoji": "🏺",
            "title": "Ο οστρακισμός",
            "tema": "política",
            "grammar": "el imperfecto de lo que se hacía cada año y los verbos de la semana (θεωρώ, διηγούμαι, βαρέθηκα, παραπονέθηκα)",
            "text": """
Στην αρχαία Αθήνα, μία φορά τον χρόνο, οι πολίτες αποφάσιζαν αν θα γίνει οστρακισμός. Η λέξη βγαίνει από το όστρακο: ένα κομμάτι από σπασμένο αγγείο. Τα όστρακα ήταν παντού και δεν κόστιζαν τίποτα.

Κάθε πολίτης έγραφε πάνω στο όστρακο το όνομα ενός ανθρώπου που θεωρούσε επικίνδυνο για τη δημοκρατία. Έπρεπε να ψηφίσουν τουλάχιστον έξι χιλιάδες πολίτες. Όποιος έπαιρνε τις περισσότερες ψήφους έφευγε από την πόλη για δέκα χρόνια. Δεν έχανε ούτε το σπίτι του ούτε τα χρήματά του.

Ο Πλούταρχος διηγείται μια ιστορία για τον Αριστείδη, που οι Αθηναίοι τον έλεγαν «Δίκαιο». Το 482 π.Χ. ένας χωρικός που δεν ήξερε γράμματα του έδωσε το όστρακό του και του είπε: «Γράψε εδώ "Αριστείδης"». «Τι κακό σου έκανε;» ρώτησε εκείνος. «Κανένα», απάντησε ο χωρικός, «αλλά βαρέθηκα να ακούω παντού ότι είναι δίκαιος». Ο Αριστείδης δεν παραπονέθηκε: έγραψε το όνομά του. Οι Αθηναίοι τον έδιωξαν, αλλά δύο χρόνια μετά, όταν ήρθαν οι Πέρσες, τον κάλεσαν πίσω.

Ο οστρακισμός προστάτευε την πόλη από έναν άνθρωπο με πολλή δύναμη. Η ιστορία όμως δείχνει και τον κίνδυνο: η πλειοψηφία μπορεί να διώξει κάποιον μόνο επειδή τον βαρέθηκε.
""",
            "gloss": {
                "οστρακισμός": "ostracismo",
                "κομμάτι": "pedazo",
                "σπασμένο": "roto (de σπάω)",
                "αγγείο": "vasija",
                "κόστιζαν": "costaban",
                "έπρεπε": "había que (el pasado de πρέπει)",
                "χιλιάδες": "miles (έξι χιλιάδες: seis mil)",
                "π.χ": "antes de Cristo (προ Χριστού)",
                "χωρικός": "campesino, hombre de pueblo",
                "ήξερε": "sabía (δεν ήξερε γράμματα: no sabía leer ni escribir)",
                "κακό": "mal, daño",
                "απάντησε": "contestó",
                "προστάτευε": "protegía",
                "διώξει": "echar (de διώχνω: να διώξει)",
                "όμως": "sin embargo, pero",
            },
            "questions": [
                ["¿Sobre qué escribían los atenienses el nombre?", ["sobre un pedazo de vasija rota", "sobre una piedra de la plaza", "sobre una vasija entera"], "sobre un pedazo de vasija rota"],
                ["¿Qué le pasaba al que recibía más votos?", ["se iba diez años, pero no perdía la casa", "se iba para siempre y perdía la casa", "se quedaba en la ciudad, pero sin votar"], "se iba diez años, pero no perdía la casa"],
                ["¿Qué pasó con Arístides dos años después, cuando vinieron los persas?", ["los atenienses lo llamaron de vuelta", "los atenienses lo volvieron a echar", "volvió a la ciudad sin permiso"], "los atenienses lo llamaron de vuelta"],
            ],
            "vf": [
                ["Ο Αριστείδης έγραψε το όνομά του στο όστρακο του χωρικού.", "σωστό"],
                ["Ο Αριστείδης παραπονέθηκε στον χωρικό.", "λάθος", "Ο Αριστείδης δεν παραπονέθηκε: έγραψε το όνομά του."],
                ["Ο χωρικός ψήφιζε για πρώτη φορά.", "δεν αναφέρεται"],
                ["Ο χωρικός δεν μπορούσε να γράψει ο ίδιος το όνομα.", "σωστό"],
                ["Οι πολίτες αποφάσιζαν για οστρακισμό κάθε μήνα.", "λάθος", "μία φορά τον χρόνο"],
            ],
            "hunt": {"label": "Tocá los verbos en imperfecto",
                     "targets": ["αποφάσιζαν", "ήταν", "κόστιζαν", "έγραφε", "θεωρούσε", "έπρεπε", "έπαιρνε", "έφευγε", "έχανε", "έλεγαν", "ήξερε", "προστάτευε"]},
        },
        {
            "emoji": "🌧️",
            "title": "Ένα βροχερό Σαββατοκύριακο",
            "tema": "vida",
            "grammar": "los verbos en -ιέμαι y -ούμαι en presente, imperfecto y aoristo",
            "text": """
Σάββατο πρωί. Βρέχει από την Πέμπτη και όλη η οικογένεια είναι στο σπίτι. Κανείς δεν έχει κέφι.

Ο Πέτρος, δεκαπέντε χρονών, κάθεται στον καναπέ με το κινητό. «Βαριέμαι!» λέει κάθε πέντε λεπτά. Η αδελφή του, η Άννα, στενοχωριέται επειδή δεν θα συναντηθεί με τις φίλες της στην πλατεία. Ο πατέρας παραπονιέται για τον καιρό, για τις ειδήσεις και για το ίντερνετ, που είναι πιο αργό από ποτέ. Η μητέρα αναρωτιέται γιατί δεν έμεινε στο γραφείο.

«Τι θα φάμε;» ρωτάει ο Πέτρος. «Εξαρτάται», απαντάει η μητέρα. «Ποιος θα μαγειρέψει;» Κανείς δεν μιλάει. Όλοι βαριούνται να μαγειρέψουν.

Το απόγευμα τηλεφωνεί η γιαγιά. «Όταν ήμουν παιδί», διηγείται, «δεν βαριόμασταν ποτέ. Δεν είχαμε ούτε τηλεόραση ούτε κινητά, αλλά παίζαμε χαρτιά και λέγαμε ιστορίες». Ο Πέτρος δεν την πιστεύει και πολύ, αλλά ψάχνει και βρίσκει μια τράπουλα στην ντουλάπα.

Το βράδυ παίζουν όλοι μαζί στο τραπέζι της κουζίνας. Η Άννα κερδίζει, ο πατέρας παραπονιέται ξανά και ο Πέτρος γελάει. Έξω βρέχει ακόμα. «Τουλάχιστον», λέει η μητέρα, «σήμερα δεν βαρεθήκαμε όλη μέρα».
""",
            "gloss": {
                "αργό": "lento",
                "απαντάει": "contesta",
                "τηλεόραση": "televisión",
                "χαρτιά": "cartas, naipes",
                "τράπουλα": "mazo de cartas",
                "κερδίζει": "gana",
                "χρονών": "años (de edad)",
                "ειδήσεις": "noticias (plural de η είδηση)",
            },
            "questions": [
                ["¿Por qué se pone mal Anna?", ["porque no va a ver a sus amigas", "porque internet anda muy lento", "porque pierde a las cartas"], "porque no va a ver a sus amigas"],
                ["¿Qué contesta la madre cuando Petros pregunta qué van a comer?", ["que depende de quién cocine", "que ella no piensa cocinar", "que le toca cocinar a él"], "que depende de quién cocine"],
                ["Según la abuela, ¿qué hacían de chicos?", ["jugaban a las cartas y contaban historias", "jugaban a las cartas y miraban televisión", "escuchaban historias y dormían temprano"], "jugaban a las cartas y contaban historias"],
            ],
            "vf": [
                ["Το βράδυ όλη η οικογένεια παίζει χαρτιά.", "σωστό"],
                ["Το Σάββατο έχει ήλιο.", "λάθος", "Βρέχει από την Πέμπτη"],
                ["Ο πατέρας δουλεύει σε τράπεζα.", "δεν αναφέρεται"],
                ["Η γιαγιά μένει σε ένα χωριό.", "δεν αναφέρεται"],
                ["Η Άννα είναι πιο μικρή από τον Πέτρο.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en -ιέμαι y -ούμαι (en cualquier tiempo)",
                     "targets": ["βαριέμαι", "στενοχωριέται", "συναντηθεί", "παραπονιέται", "αναρωτιέται", "βαριούνται", "διηγείται", "βαριόμασταν", "βαρεθήκαμε"]},
        },
    ],
}
