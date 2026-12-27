# -*- coding: utf-8 -*-
"""Semana 22 — Θα γράφω ή θα γράψω;  El aspecto en el futuro, con να y en el imperativo; όταν / μόλις / αφού / πριν / μέχρι να."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

FUT = "Completá con el futuro (θα + verbo). Fijate si es una costumbre o una sola vez."
SUB = "Completá con el verbo en la forma que va después de να."
IMP = "Completá con el imperativo."
CUANDO = "Completá con el verbo."

WEEK = {
    "week": 22,
    "title": "Θα γράφω ή θα γράψω;",
    "level": "B1",
    "focus": "El griego tiene dos futuros: uno para lo que vas a hacer una vez y otro para lo que vas a hacer seguido. La misma elección aparece con να y en el imperativo. Y «cuando llegue» se dice con όταν y el tema de una vez, sin θα.",
    "fare": "Contar tus propósitos (ir al gimnasio, estudiar todos los días, dejar los dulces), organizar la semana, prometer algo y decir qué vas a hacer cuando, apenas o antes de que pase otra cosa.",
    "tema": "El aspecto en el futuro y con να (θα γράφω / θα γράψω), en el imperativo (γράφε / γράψε), y όταν, μόλις, αφού, πριν, μέχρι να con el subjuntivo",
    "keys": [
        "Una sola vez, algo entero: *θα* + el tema que ya usás con *να* (*αύριο θα γράψω*).",
        "Una costumbre o algo que dura: *θα* + el presente (*θα γράφω κάθε μέρα*).",
        "Lo mismo con *να*: *θέλω να γυμναστώ σήμερα*, pero *θέλω να γυμνάζομαι κάθε μέρα*.",
        "Después de *αρχίζω να*, *συνεχίζω να* y *σταματάω να* va el presente: *σταμάτησα να τρώω γλυκά*.",
        "En el imperativo también: *γράφε μου συχνά* (seguido), *γράψε μου αύριο* (una vez).",
        "«Cuando llegue»: *όταν φτάσω*, sin *θα* y sin *να*. Igual con *μόλις* y *αφού*; *πριν* puede llevar *να*, y *μέχρι να* lo lleva.",
    ],
    "lesson": {
        "intro": "La semana pasada elegiste entre *έγραφα* y *έγραψα*: lo que duraba y lo que pasó. El castellano te regalaba esa diferencia («escribía» / «escribí»). Esta semana el griego hace lo mismo hacia adelante, y ahí el castellano ya no ayuda: «voy a escribir» sirve para las dos cosas. Vas a aprender a elegir, y con eso a contar tus propósitos y a decir «cuando llegue, te llamo».",
        "parts": [
            {"h": "Dos futuros: θα γράφω y θα γράψω", "blocks": [0, 1]},
            {"h": "Lo mismo con να y en el imperativo", "blocks": [2, 3]},
            {"h": "Cuando llegue, apenas termines, antes de irte", "blocks": [4, 5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Una vez o seguido",
                "r": "«Voy a escribir» tiene dos formas, según si es una vez o seguido: *αύριο **θα γράψω***, mañana voy a escribir; ***θα γράφω** κάθε εβδομάδα*, voy a escribir todas las semanas.",
                "p": ["Es la misma elección del pasado. Si dirías «escribí», va *θα γράψω*. Si dirías «escribía», *θα γράφω*, que sale del presente."],
                "table": {"head": ["Verbo", "Seguido: θα + presente", "Una vez: θα + el tema de να"], "rows": [
                    ["γράφω", "θα γράφω", "θα γράψω"],
                    ["διαβάζω", "θα διαβάζω", "θα διαβάσω"],
                    ["τρώω", "θα τρώω", "θα φάω"],
                    ["πίνω", "θα πίνω", "θα πιω"],
                    ["περπατάω", "θα περπατάω", "θα περπατήσω"],
                    ["τηλεφωνώ", "θα τηλεφωνώ", "θα τηλεφωνήσω"],
                    ["σηκώνομαι", "θα σηκώνομαι", "θα σηκωθώ"],
                    ["γυμνάζομαι", "θα γυμνάζομαι", "θα γυμναστώ"],
                ]},
                "ex": [
                    ["Αύριο *θα γράψω* στη Μαρία.", "Mañana le voy a escribir a María. (una vez)"],
                    ["Στο εξής *θα γράφω* στη Μαρία κάθε Κυριακή.", "De ahora en más le voy a escribir a María todos los domingos."],
                    ["Το βράδυ *θα φάω* μια σαλάτα.", "A la noche voy a comer una ensalada. (esta noche)"],
                    ["Από Δευτέρα *θα τρώω* σαλάτα κάθε βράδυ.", "Desde el lunes voy a comer ensalada todas las noches."],
                    ["Αύριο *θα σηκωθώ* στις έξι.", "Mañana me voy a levantar a las seis."],
                ],
                "warn": "*Θα γράψω κάθε μέρα* suena raro. Con *κάθε μέρα* va *θα γράφω*.",
                "more": ["*πάω* tiene una forma larga para lo que se repite: *πηγαίνω*. Por eso «voy a ir al gimnasio tres veces por semana» es *θα πηγαίνω στο γυμναστήριο τρεις φορές την εβδομάδα*, y «mañana voy a ir» es *αύριο θα πάω*. Ya la viste en el imperfecto: *πήγαινα*."],
                "q": [
                    q("¿Cuál dice una costumbre?", "θα γράφω", ["θα γράφω", "θα γράψω", "έγραψα"],
                      why="*Θα γράφω*, con φ, es seguido. *Θα γράψω* es una vez, y *έγραψα* ya pasó."),
                    q("«Mañana me voy a levantar a las seis» es *Αύριο…*", "θα σηκωθώ στις έξι", ["θα σηκωθώ στις έξι", "θα σηκώνομαι στις έξι", "σηκώθηκα στις έξι"],
                      why="Mañana es una sola vez: tema del aoristo, *σηκωθώ*."),
                    q("Para «voy a ir todos los días», ¿qué forma de *πάω* va?", "θα πηγαίνω", ["θα πηγαίνω", "θα πάω", "πήγα"],
                      why="Todos los días es costumbre: el presente de ir es *πηγαίνω*; *θα πάω* es una vez."),
                ],
            },
            {
                "h": "Las palabras que te avisan",
                "r": "Con *κάθε μέρα*, *συχνά*, *πάντα*, *τακτικά* (regularmente) o *στο εξής* (de ahora en más), la de siempre: *θα γράφω*. Con *αύριο*, *μια φορά*, *σε λίγο* (dentro de un rato) o *σύντομα* (pronto), la de una vez: *θα γράψω*.",
                "table": {"head": ["Con estas palabras…", "…va", "Ejemplo"], "rows": [
                    ["κάθε μέρα, κάθε πρωί", "θα + presente", "Θα περπατάω κάθε πρωί."],
                    ["συχνά, πάντα, τακτικά", "θα + presente", "Θα γυμνάζομαι τακτικά."],
                    ["στο εξής, από Δευτέρα (una costumbre nueva)", "θα + presente", "Στο εξής θα πίνω νερό."],
                    ["τρεις φορές την εβδομάδα", "θα + presente", "Θα πηγαίνω τρεις φορές την εβδομάδα."],
                    ["αύριο, το βράδυ, στις οκτώ", "θα + tema de una vez", "Αύριο θα περπατήσω μέχρι το λιμάνι."],
                    ["σύντομα, σε λίγο, μια φορά", "θα + tema de una vez", "Θα σου τηλεφωνήσω σύντομα."],
                ]},
                "ex": [
                    ["Στο εξής *θα γυμνάζομαι* τακτικά.", "De ahora en más voy a hacer ejercicio regularmente."],
                    ["Θα σου *τηλεφωνήσω* σε λίγο.", "Te llamo dentro de un rato."],
                    ["Το καλοκαίρι *θα κολυμπάω* κάθε πρωί.", "En verano voy a nadar todas las mañanas."],
                    ["Το Σάββατο *θα κολυμπήσουμε* στη θάλασσα.", "El sábado vamos a nadar en el mar."],
                    ["Αύριο *θα διαβάζω* όλη μέρα.", "Mañana voy a estar estudiando todo el día."],
                ],
                "warn": "Manda lo que querés decir, no la fecha. Si mañana vas a estudiar todo el día, *αύριο **θα διαβάζω** όλη μέρα*.",
                "q": [
                    q("¿Qué pide *κάθε μέρα*?", "θα + el presente", ["θα + el presente", "θα + el tema de una vez", "el aoristo"],
                      why="«Todos los días» es costumbre, y la costumbre lleva el tema del presente."),
                    q("«Te llamo pronto» es *Θα σου … σύντομα*.", "τηλεφωνήσω", ["τηλεφωνήσω", "τηλεφωνώ", "τηλεφώνησα"],
                      why="Una llamada sola: *τηλεφωνήσω*; *θα σου τηλεφωνώ* serían muchas."),
                    q("¿Qué significa *στο εξής*?", "de ahora en más", ["de ahora en más", "hasta ahora", "dentro de un rato"],
                      why="*Στο εξής* mira para adelante: de acá en más. «Hasta ahora» es *μέχρι τώρα*."),
                ],
            },
            {
                "h": "Να γράφω o να γράψω",
                "r": ("Con *να* elegís igual que con *θα*. Si es una vez, *θέλω να **γυμναστώ** σήμερα*, "
    "quiero hacer ejercicio hoy. Si es una costumbre, *θέλω να **γυμνάζομαι** κάθε μέρα*, "
    "quiero hacer ejercicio todos los días."),
                "p": [("Tres verbos piden siempre la forma del presente, porque hablan de algo que dura. "
     "*Αρχίζω να* es «empezar a», *συνεχίζω να* es «seguir» y *σταματάω να* es «dejar de». "
     "*Άρχισα να **μαθαίνω*** es «empecé a aprender».")],
                "table": {"head": ["", "Una vez", "Seguido"], "rows": [
                    ["θέλω να", "Θέλω να φάω κάτι.", "Θέλω να τρώω υγιεινά."],
                    ["πρέπει να", "Πρέπει να πάω στον γιατρό.", "Πρέπει να πηγαίνω στον γιατρό κάθε μήνα."],
                    ["μπορώ να", "Μπορώ να σου τηλεφωνήσω αύριο.", "Μπορώ να σου τηλεφωνώ κάθε βράδυ."],
                    ["αρχίζω να", "—", "Αρχίζω να καταλαβαίνω."],
                    ["συνεχίζω να", "—", "Συνεχίζω να μαθαίνω ελληνικά."],
                    ["σταματάω να", "—", "Σταμάτησα να τρώω γλυκά."],
                ]},
                "ex": [
                    ["Θέλω *να γυμνάζομαι* τρεις φορές την εβδομάδα.", "Quiero hacer ejercicio tres veces por semana."],
                    ["Σήμερα θέλω *να κοιμηθώ* νωρίς.", "Hoy quiero dormirme temprano."],
                    ["Άρχισα *να μαθαίνω* ελληνικά πέρσι.", "Empecé a aprender griego el año pasado."],
                    ["Ο Πέτρος σταμάτησε *να πίνει* καφέ το βράδυ.", "Petros dejó de tomar café a la noche."],
                    ["Αποφάσισα *να ξεκινήσω* τη Δευτέρα.", "Decidí arrancar el lunes."],
                ],
                "more": ["*υπόσχομαι να* (prometer) y *αποφασίζω να* (decidir) van con cualquiera de los dos, según lo que prometas o decidas: *υπόσχομαι να σου γράψω αύριο* (una vez), *υπόσχομαι να σου γράφω συχνά* (seguido)."],
                "q": [
                    q("«Quiero comer sano» (como costumbre) es *Θέλω να … υγιεινά*.", "τρώω", ["τρώω", "φάω", "έφαγα"],
                      why="Como costumbre, el tema del presente: *τρώω*; *να φάω* es una comida."),
                    q("Después de *σταματάω να* va…", "el presente", ["el presente", "el tema de una vez", "el aoristo"],
                      why="Se deja algo que se venía haciendo: la acción dura, y va el presente."),
                    q("«Empecé a entender» es *Άρχισα να…*", "καταλαβαίνω", ["καταλαβαίνω", "καταλάβω", "κατάλαβα"],
                      why="Lo que empieza dura: después de *αρχίζω να* va siempre el presente."),
                ],
            },
            {
                "h": "Γράφε o γράψε",
                "r": ("Las órdenes de la semana 17 también eligen. Una vez es ***γράψε** μου αύριο*, escribime "
    "mañana. Seguido es ***γράφε** μου συχνά*, escribime seguido."),
  "p": [("Al prohibir pasa lo mismo. *Μην **φας** το γλυκό* es «no te comas el dulce», una sola "
     "vez. *Μην **τρως** γλυκά* es «no comas dulces», nunca.")],
                "table": {"head": ["Verbo", "Seguido, en general", "Una vez, ahora"], "rows": [
                    ["γράφω", "γράφε", "γράψε"],
                    ["διαβάζω", "διάβαζε", "διάβασε"],
                    ["τρώω", "τρώγε", "φάε"],
                    ["πίνω", "πίνε", "πιες"],
                    ["περπατάω", "περπάτα", "περπάτησε"],
                    ["(prohibir) γράφω", "μην γράφεις", "μην γράψεις"],
                    ["(prohibir) τρώω", "μην τρως", "μην φας"],
                ]},
                "ex": [
                    ["*Γράφε* μου συχνά!", "¡Escribime seguido!"],
                    ["*Γράψε* το όνομά σου εδώ.", "Escribí tu nombre acá."],
                    ["*Πίνε* πολύ νερό το καλοκαίρι.", "Tomá mucha agua en verano."],
                    ["*Πιες* ένα ποτήρι νερό.", "Tomate un vaso de agua."],
                    ["*Μην τρως* γλυκά κάθε βράδυ.", "No comas dulces todas las noches."],
                ],
                "warn": ("Un consejo para siempre va con la forma de seguido: ***πίνε** πολύ νερό*, tomá mucha "
    "agua. Con *πιες* parece que hablás de ahora."),
                "more": ["Los verbos en -μαι casi no usan un imperativo de costumbre: se dice con *να* y el presente. *Να γυμνάζεσαι τακτικά* (hacé ejercicio regularmente), *να σηκώνεσαι νωρίς* (levantate temprano, como costumbre)."],
                "q": [
                    q("A un amigo que se muda lejos: «¡Escribime seguido!»", "Γράφε μου συχνά!", ["Γράφε μου συχνά!", "Γράψε μου συχνά!", "Γράφω μου συχνά!"],
                      why="«Seguido» es *συχνά*: orden de presente, *Γράφε*; *Γράψε* es una vez."),
                    q("«Tomate un vaso de agua» (ahora) es…", "Πιες ένα ποτήρι νερό.", ["Πιες ένα ποτήρι νερό.", "Πίνε ένα ποτήρι νερό.", "Πιω ένα ποτήρι νερό."],
                      why="Un vaso, ahora: *Πιες*; *Πίνε* sería «tomá siempre»."),
                    q("¿Cuál prohíbe una costumbre?", "Μην τρως γλυκά.", ["Μην τρως γλυκά.", "Μην φας το γλυκό.", "Δεν έφαγες το γλυκό."],
                      why="*τρως* es el tema del presente: costumbre; *φας* es este postre, ahora."),
                ],
            },
            {
                "h": "Όταν φτάσω: «cuando llegue»",
                "r": "«Cuando llegue, te llamo» es ***όταν φτάσω**, θα σου τηλεφωνήσω*. Detrás de *όταν* va el verbo solo, sin *θα* y sin *να*.",
                "p": [("Igual con *μόλις*, apenas, y *αφού*, después de que: ***μόλις φτάσω***, apenas llegue. "
     "En la otra mitad va el futuro o una orden.")],
                "table": {"head": ["Palabra", "Ejemplo", "En castellano"], "rows": [
                    ["όταν", "Όταν φτάσω, θα σου τηλεφωνήσω.", "Cuando llegue, te llamo."],
                    ["όταν", "Όταν γυρίσεις, θα φάμε μαζί.", "Cuando vuelvas, comemos juntos."],
                    ["μόλις", "Μόλις τελειώσεις, έλα.", "Apenas termines, vení."],
                    ["μόλις", "Μόλις φτάσουμε, θα σου στείλω μήνυμα.", "En cuanto lleguemos, te mando un mensaje."],
                    ["αφού", "Αφού φάμε, θα πάμε μια βόλτα.", "Después de comer, vamos a dar una vuelta."],
                ]},
                "ex": [
                    ["Όταν *τελειώσω* τη δουλειά, θα πάω στο γυμναστήριο.", "Cuando termine el trabajo, voy a ir al gimnasio."],
                    ["Μόλις *φτάσεις*, πάρε με τηλέφωνο.", "Apenas llegues, llamame."],
                    ["Αφού *διαβάσω*, θα ξεκουραστώ.", "Después de estudiar, voy a descansar."],
                    ["Όταν *έρθει* ο Νίκος, θα ξεκινήσουμε.", "Cuando venga Nikos, arrancamos."],
                ],
                "tip": "Si hablás de una costumbre, el presente: *όταν **τελειώνω** τη δουλειά, πηγαίνω στο γυμναστήριο*.",
                "more": ["*μόλις* con el aoristo es «recién»: *μόλις έφτασα* (recién llego, acabo de llegar). Y *αφού* también puede ser «ya que»: *αφού δεν θέλεις, δεν θα πάμε* (ya que no querés, no vamos)."],
                "q": [
                    q("«Cuando llegue, te llamo» empieza con…", "Όταν φτάσω", ["Όταν φτάσω", "Όταν να φτάσω", "Όταν έφτασα"],
                      why="Después de *όταν* el verbo va solo, sin *να*; *έφτασα* ya pasó."),
                    q("¿Qué significa *μόλις τελειώσεις*?", "apenas termines", ["apenas termines", "antes de que termines", "hasta que termines"],
                      why="*μόλις* es «apenas»; «antes de que» es *πριν* y «hasta que», *μέχρι να*."),
                    q("«Después de comer, vamos» es *… φάμε, θα πάμε*.", "Αφού", ["Αφού", "Πριν", "Μέχρι"],
                      why="Primero comen y después van: *Αφού*, «después de que»; *Πριν* es al revés."),
                ],
            },
            {
                "h": "Πριν y μέχρι να",
                "r": "«Antes de irte» es ***πριν φύγεις***, y «hasta que vuelvas», ***μέχρι να γυρίσεις***. El griego dice siempre quién: *πριν **φάω***, antes de comer yo; *πριν **φάμε***, antes de comer nosotros.",
                "p": ["Con una cosa, *πριν **από***: *πριν **από** τη δουλειά*. *Μέχρι* va solo, para un lugar o una hora: *μέχρι τις πέντε*."],
                "table": {"head": ["", "Con un verbo", "Con un sustantivo"], "rows": [
                    ["antes", "πριν (να) φύγεις", "πριν από τη δουλειά"],
                    ["hasta", "μέχρι να γυρίσεις", "μέχρι τις οκτώ, μέχρι το λιμάνι"],
                    ["después", "αφού φάμε", "μετά τη δουλειά"],
                ]},
                "ex": [
                    ["*Πριν φύγεις*, κλείσε τα παράθυρα.", "Antes de irte, cerrá las ventanas."],
                    ["Θα σε περιμένω *μέχρι να γυρίσεις*.", "Te voy a esperar hasta que vuelvas."],
                    ["Θα τρέχω μισή ώρα *πριν από* τη δουλειά.", "Voy a correr media hora antes del trabajo."],
                    ["Θα μείνω εδώ *μέχρι να τελειώσει* το μάθημα.", "Me voy a quedar acá hasta que termine la clase."],
                    ["Θα περπατήσουμε *μέχρι* την πλατεία.", "Vamos a caminar hasta la plaza."],
                ],
                "more": ["«Sin» + verbo también lleva *να*: *Έφυγε χωρίς να πει τίποτα* (se fue sin decir nada)."],
                "q": [
                    q("«Antes de irte» es…", "πριν φύγεις", ["πριν φύγεις", "πριν από φύγεις", "πριν έφυγες"],
                      why="Delante de un verbo, *πριν* va solo y con el tema de *να*: *φύγεις*. *Από* es para sustantivos."),
                    q("«Hasta que vuelvas» es…", "μέχρι να γυρίσεις", ["μέχρι να γυρίσεις", "μέχρι γύρισες", "πριν γυρίσεις"],
                      why="*μέχρι να* es «hasta que»; *πριν γυρίσεις* es «antes de que vuelvas»."),
                    q("«Hasta las ocho» es…", "μέχρι τις οκτώ", ["μέχρι τις οκτώ", "μέχρι να τις οκτώ", "πριν τις οκτώ"],
                      why="Delante de una hora no va *να*: *μέχρι τις οκτώ*."),
                ],
            },
            {
                "h": "Propósitos y promesas",
                "r": ("Con estos verbos contás un propósito. *Αποφασίζω να* es «decidir» y *υπόσχομαι να* es "
    "«prometer». *Ξεκινάω* es «arrancar», *συνεχίζω* es «seguir» y *σταματάω* es «parar»."),
                "p": ["*Προλαβαίνω* es llegar a tiempo. Si no llegaste a tomar el colectivo, decís *δεν **πρόλαβα** το λεωφορείο*."],
                "table": {"head": ["Presente", "Aoristo", "Con να / θα", "Castellano"], "rows": [
                    ["αποφασίζω", "αποφάσισα", "να αποφασίσω", "decidir"],
                    ["υπόσχομαι", "υποσχέθηκα", "να υποσχεθώ", "prometer"],
                    ["ξεκινάω", "ξεκίνησα", "να ξεκινήσω", "arrancar, empezar"],
                    ["συνεχίζω", "συνέχισα", "να συνεχίσω", "seguir, continuar"],
                    ["σταματάω", "σταμάτησα", "να σταματήσω", "parar; dejar de"],
                    ["προλαβαίνω", "πρόλαβα", "να προλάβω", "llegar a tiempo; alcanzar a"],
                    ["οργανώνω", "οργάνωσα", "να οργανώσω", "organizar"],
                    ["γυμνάζομαι", "γυμνάστηκα", "να γυμναστώ", "hacer ejercicio"],
                    ["υπερασπίζομαι", "υπερασπίστηκα", "να υπερασπιστώ", "defender"],
                ]},
                "ex": [
                    ["*Αποφάσισα* να πηγαίνω στο γυμναστήριο τακτικά.", "Decidí ir al gimnasio regularmente."],
                    ["Σου *υπόσχομαι* να σταματήσω.", "Te prometo parar."],
                    ["Ο στόχος μου είναι να *γυμνάζομαι* τρεις φορές την εβδομάδα.", "Mi objetivo es hacer ejercicio tres veces por semana."],
                    ["Δεν *πρόλαβα* το λεωφορείο.", "No llegué a tomar el colectivo."],
                    ["Πρέπει να *οργανώσω* το πρόγραμμα της εβδομάδας.", "Tengo que organizar el horario de la semana."],
                ],
                "warn": ("«Yo solo» cambia con la persona. Un hombre dice *μόν**ος** μου* y una mujer dice "
    "*μόν**η** μου*. *Μόνο*, con *-ο*, es «solamente»."),
                "q": [
                    q("¿Qué significa *δεν πρόλαβα το λεωφορείο*?", "no llegué a tomar el colectivo", ["no llegué a tomar el colectivo", "no esperé el colectivo", "no me gustó el colectivo"],
                      why="*προλαβαίνω* es llegar a tiempo: el colectivo ya se había ido."),
                    q("Una mujer dice «hago ejercicio sola»: *Γυμνάζομαι…*", "μόνη μου", ["μόνη μου", "μόνος μου", "μόνο μου"],
                      why="Habla una mujer: *μόνη*; *μόνος μου* lo dice un varón."),
                    q("¿Cuál es el aoristo de *υπόσχομαι*?", "υποσχέθηκα", ["υποσχέθηκα", "υποσχεθώ", "υποσχόμουν"],
                      why="*υποσχέθηκα* es «prometí»; *υποσχόμουν* es «prometía»."),
                ],
            },
            {
             "h": "Αφήνω, σταματάω, παρατάω: los tres «dejar»",
             "r": "Dejar algo en un lugar, o permitir, es *αφήνω*: ***άφησα** τα κλειδιά στο τραπέζι*. Dejar **de**, *σταματάω να*: ***σταμάτησα να** καπνίζω*. Largar todo, *παρατάω*: ***παράτησε** τη δουλειά του*.",
             "table": {
              "head": [
               "Griego",
               "Castellano",
               "Ejemplo"
              ],
              "rows": [
               [
                "αφήνω",
                "dejar en un lugar; permitir",
                "Άφησα την τσάντα στο αυτοκίνητο."
               ],
               [
                "σταματάω να",
                "dejar de",
                "Σταμάτησε να βρέχει."
               ],
               [
                "παρατάω",
                "largar, abandonar",
                "Παράτησε το σχολείο."
               ]
              ]
             },
             "ex": [
              [
               "*Άφησα* τα κλειδιά στο σπίτι.",
               "Dejé las llaves en casa."
              ],
              [
               "*Σταμάτησα* να καπνίζω πέρσι.",
               "Dejé de fumar el año pasado."
              ],
              [
               "*Παράτησε* τη δουλειά του και πήγε σε ένα νησί.",
               "Largó el trabajo y se fue a una isla."
              ],
              [
               "*Άσε* με να κοιμηθώ!",
               "¡Dejame dormir!"
              ]
             ],
             "warn": "*Άφησε* se acorta al hablar: ***άσε με!***, ¡dejame!",
             "q": [
              {
               "prompt": "«Dejé de fumar» es…",
               "answer": "Σταμάτησα να καπνίζω.",
               "options": [
                "Σταμάτησα να καπνίζω.",
                "Άφησα να καπνίζω.",
                "Παράτησα να καπνίζω."
               ],
               "why": "Es «dejar **de**»: *σταματάω να*, con el tema del presente."
              },
              {
               "prompt": "«Dejé la valija en el hotel» es…",
               "answer": "Άφησα τη βαλίτσα στο ξενοδοχείο.",
               "options": [
                "Άφησα τη βαλίτσα στο ξενοδοχείο.",
                "Σταμάτησα τη βαλίτσα στο ξενοδοχείο.",
                "Έμεινα τη βαλίτσα στο ξενοδοχείο."
               ],
               "why": "La pusiste en un lugar y te fuiste: *αφήνω*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["το γυμναστήριο", "el gimnasio", "Πηγαίνω στο γυμναστήριο τρεις φορές την εβδομάδα."],
        ["η γυμναστική", "la gimnasia", "Κάνω γυμναστική κάθε πρωί."],
        ["η άσκηση", "el ejercicio", "Αυτή η άσκηση είναι για την πλάτη."],
        ["το πρόγραμμα", "el programa; el horario", "Ποιο είναι το πρόγραμμα της εβδομάδας;"],
        ["ο στόχος", "el objetivo", "Ο στόχος μου είναι να μάθω ελληνικά."],
        ["η προσπάθεια", "el esfuerzo, el intento", "Έκανα μεγάλη προσπάθεια."],
        ["η συνήθεια", "la costumbre, el hábito", "Η γυμναστική είναι καλή συνήθεια."],
        ["η απόφαση", "la decisión", "Πήρα μια απόφαση."],
        ["αποφασίζω", "decidir", "Αποφάσισα να ξεκινήσω τη Δευτέρα."],
        ["υπόσχομαι", "prometer", "Υπόσχομαι να σου γράφω συχνά."],
        ["ο όρκος", "el juramento", "Οι στρατιώτες έδωσαν όρκο."],
        ["η πατρίδα", "la patria", "Η πατρίδα μου είναι η Αργεντινή."],
        ["το όπλο", "el arma", "Οι στρατιώτες πήραν τα όπλα τους."],
        ["υπερασπίζομαι", "defender", "Θα υπερασπιστώ τον φίλο μου."],
        ["συνεχίζω", "seguir, continuar", "Συνεχίζω να μαθαίνω ελληνικά."],
        ["σταματάω", "parar; dejar de", "Το λεωφορείο σταματάει στην πλατεία."],
        ["προλαβαίνω", "llegar a tiempo; alcanzar a", "Δεν πρόλαβα το λεωφορείο."],
        ["οργανώνω", "organizar", "Η Μαρία οργανώνει ένα πάρτι."],
        ["γυμνάζομαι", "hacer ejercicio", "Γυμνάζομαι πριν από τη δουλειά."],
        ["ξεκινάω", "arrancar, empezar", "Το μάθημα ξεκινάει στις έξι."],
        ["μόλις", "apenas, en cuanto", "Μόλις φτάσω, θα σου γράψω."],
        ["μέχρι", "hasta", "Δουλεύω μέχρι τις πέντε."],
        ["το λεπτό", "el minuto", "Έρχομαι σε πέντε λεπτά."],
        ["σύντομα", "pronto", "Θα σε δω σύντομα."],
        ["τακτικά", "regularmente", "Γυμνάζομαι τακτικά."],
        ["στο εξής", "de ahora en más", "Στο εξής θα σηκώνομαι νωρίς."],
        ["μόνος", "solo", "Ο παππούς μένει μόνος του."],
        ["δυνατός", "fuerte", "Ο αδελφός μου είναι πολύ δυνατός."],
        ["υγιεινός", "sano, saludable", "Η σαλάτα είναι υγιεινή."],
        ["ο έφηβος", "el adolescente; el efebo", "Ο γιος μου είναι έφηβος."],
    ],
    "can": [
        ("Decir qué voy a hacer una vez y qué voy a hacer seguido, eligiendo entre θα γράψω y θα γράφω", [8, 11, 13, 14]),
        ("Contar mis propósitos con να: empezar a, seguir, dejar de", [25, 26, 31, 47]),
        ("Dar un consejo general o pedir algo para ahora con el imperativo que corresponde", [28, 29, 32]),
        ("Decir qué voy a hacer cuando, apenas, antes de que o hasta que pase otra cosa", [44, 45, 46, 48]),
    ],
    "items": [
        # parte 0 — dos futuros (1-17)
        ch(0, "¿Qué significa?", "Θα σου γράφω κάθε εβδομάδα.", "Te voy a escribir todas las semanas.", ["Te voy a escribir todas las semanas.", "Te voy a escribir la semana que viene.", "Te escribía todas las semanas."], "*θα* + el presente (*γράφω*) es el futuro de la costumbre, y *κάθε εβδομάδα* lo confirma. «Te escribía» sería *σου έγραφα*."),
        ch(0, "Elegí. Es una sola llamada.", "Αύριο θα ___ στη γιαγιά μου. (τηλεφωνώ)", "τηλεφωνήσω", ["τηλεφωνήσω", "τηλεφωνώ", "τηλεφώνησα"], "Una llamada, mañana: el tema de una vez, *θα τηλεφωνήσω*. En castellano «voy a llamar» no cambia; en griego sí."),
        ch(0, "Elegí.", "Στο εξής θα ___ νωρίς κάθε πρωί. (σηκώνομαι)", "σηκώνομαι", ["σηκώνομαι", "σηκωθώ", "σηκώθηκα"], "*στο εξής* y *κάθε πρωί* hablan de una costumbre nueva: *θα* + el presente, *θα σηκώνομαι*. *θα σηκωθώ* es para una mañana sola."),
        ch(0, "¿Cuál de estas frases habla de una costumbre?", "Tres frases con el gimnasio.", "Θα πηγαίνω στο γυμναστήριο.", ["Θα πηγαίνω στο γυμναστήριο.", "Θα πάω στο γυμναστήριο.", "Πήγα στο γυμναστήριο."], "*πηγαίνω* es la forma de *πάω* para lo que se repite: *θα πηγαίνω*, voy a ir (seguido). *θα πάω* es una vez y *πήγα* ya pasó."),
        ch(0, "Elegí.", "Από Δευτέρα θα ___ στη δουλειά με τα πόδια κάθε μέρα. (πάω)", "πηγαίνω", ["πηγαίνω", "πάω", "πήγα"], "Con *κάθε μέρα* va la forma larga: *θα πηγαίνω*. En castellano decimos «voy a ir» para las dos cosas."),
        li(0, "θα γράφω", ["θα γράφω", "θα γράψω", "θα γράφει"], "*θα γράφω*, con φ: voy a escribir seguido. Con ψ, *θα γράψω*, es una vez. La diferencia es una sola letra: hay que afinar el oído."),
        cz(0, FUT, "Στο εξής ___ νερό κάθε πρωί. (πίνω, εγώ)", "θα πίνω", note="*στο εξής* y *κάθε πρωί*: una costumbre. *θα* + el presente, *θα πίνω*. «Una vez» sería *θα πιω*."),
        cz(0, FUT, "Το βράδυ ___ μόνο μια σαλάτα. (τρώω, εγώ; esta noche)", "θα φάω", note="Una comida, esta noche: el tema de una vez, *θα φάω*. *θα τρώω* sería «voy a comer (todas las noches)»."),
        cz(0, FUT, "Τον Ιανουάριο ___ στο γυμναστήριο τρεις φορές την εβδομάδα. (πάω, εμείς)", "θα πηγαίνουμε", note="Tres veces por semana, todo el mes: se repite. *πάω* usa su forma larga, *θα πηγαίνουμε*."),
        cz(0, FUT, "Αύριο το πρωί ___ στις έξι: έχω πτήση. (σηκώνομαι, εγώ)", "θα σηκωθώ", note="Una mañana, por un vuelo: *θα σηκωθώ*, con el tema que viste en la semana 19 (*σηκώθηκα* → *να σηκωθώ*)."),
        cz(0, FUT, "Κάθε Κυριακή ___ στη μητέρα μου. (τηλεφωνώ, εγώ)", "θα τηλεφωνώ", note="*κάθε Κυριακή*: todos los domingos. *θα* + el presente, *θα τηλεφωνώ*."),
        tr(0, "De ahora en más voy a caminar todos los días.", "Στο εξής θα περπατάω κάθε μέρα.", ["Από εδώ και πέρα θα περπατάω κάθε μέρα.", "Από δω και πέρα θα περπατάω κάθε μέρα.", "Από τώρα και στο εξής θα περπατάω κάθε μέρα.", "Στο εξής θα περπατώ κάθε μέρα.", "Στο εξής κάθε μέρα θα περπατάω.", "Θα περπατάω κάθε μέρα στο εξής.", "Στο εξής εγώ θα περπατάω κάθε μέρα.", "Στο εξής κάθε μέρα θα περπατώ.", "Θα περπατώ κάθε μέρα στο εξής."], "«Todos los días» pide el presente detrás de *θα*: *θα περπατάω*. Con *θα περπατήσω* dirías una sola caminata."),
        tr(0, "Mañana voy a caminar hasta el puerto.", "Αύριο θα περπατήσω μέχρι το λιμάνι.", ["Θα περπατήσω μέχρι το λιμάνι αύριο.", "Αύριο εγώ θα περπατήσω μέχρι το λιμάνι.", "Αύριο θα περπατήσω ως το λιμάνι.", "Θα περπατήσω αύριο μέχρι το λιμάνι."], "Una caminata, mañana, con principio y fin: *θα περπατήσω*. Y *μέχρι* va directo con el lugar: *μέχρι το λιμάνι*, sin *σε*."),
        tr(0, "Te voy a escribir todas las semanas. (a un amigo)", "Θα σου γράφω κάθε εβδομάδα.", ["Κάθε εβδομάδα θα σου γράφω.", "Εγώ θα σου γράφω κάθε εβδομάδα."], "«Todas las semanas»: *θα γράφω*, con φ. Y *σου* delante del verbo, como en la semana 16."),
        ty(0, "Cambiá «αύριο» por «κάθε μέρα» y acomodá el verbo.", "Αύριο θα διαβάσω ελληνικά.", "Κάθε μέρα θα διαβάζω ελληνικά.", ["Θα διαβάζω ελληνικά κάθε μέρα.", "Κάθε μέρα θα διαβάζω τα ελληνικά.", "Κάθε μέρα εγώ θα διαβάζω ελληνικά."], "Con *κάθε μέρα* el verbo vuelve al tema del presente: *θα διαβάσω* → *θα διαβάζω*. La ζ es la del presente; la σ, la de una vez."),
        fx(0, "Στο εξής θα φάω φρούτα κάθε πρωί.", "φάω", "τρώω", "aspecto", "*στο εξής* y *κάθε πρωί* son una costumbre: *θα τρώω*. *θα φάω* es para una sola comida."),
        di(0, "Θα γυμνάζομαι τακτικά.", note="*γυμνάζομαι* con υ y con αι al final; *τακτικά* lleva el acento en la última."),
        # parte 1 — con να y en el imperativo (18-34)
        ch(1, "Elegí.", "Θέλω να ___ ελληνικά κάθε μέρα. (μιλάω)", "μιλάω", ["μιλάω", "μιλήσω", "μίλησα"], "Con *κάθε μέρα*, también detrás de *να* va el presente: *θέλω να μιλάω*. *να μιλήσω* sería hablar una vez."),
        ch(1, "Elegí.", "Αρχίζω να ___ τα ελληνικά. (καταλαβαίνω)", "καταλαβαίνω", ["καταλαβαίνω", "καταλάβω", "κατάλαβα"], "Después de *αρχίζω να* va el presente: lo que empieza es algo que dura. *αρχίζω να καταλαβαίνω*."),
        ch(1, "Elegí.", "Σταμάτησα να ___ γλυκά. (τρώω)", "τρώω", ["τρώω", "φάω", "έφαγα"], "*σταματάω να* + presente: se corta una costumbre. En castellano «dejé de comer», con infinitivo; en griego, *να τρώω*."),
        ch(1, "Tu amigo se va a vivir lejos. ¿Qué le decís?", "¡Escribime seguido!", "Γράφε μου συχνά!", ["Γράφε μου συχνά!", "Γράψε μου συχνά!", "Γράφω μου συχνά!"], "*συχνά* pide el imperativo de la costumbre: *γράφε*. *γράψε* es para una vez (*γράψε μου αύριο*)."),
        ch(1, "Tu amigo tiene sed ahora. ¿Qué le decís?", "Tomate un vaso de agua.", "Πιες ένα ποτήρι νερό.", ["Πιες ένα ποτήρι νερό.", "Πίνε ένα ποτήρι νερό.", "Πιω ένα ποτήρι νερό."], "Un vaso, ahora: el imperativo de una vez, *πιες*. *πίνε* es el consejo general (*πίνε πολύ νερό*)."),
        ch(1, "Elegí.", "Μην ___ γλυκά κάθε βράδυ! (τρώω, εσύ)", "τρως", ["τρως", "φας", "τρώγε"], "Prohibir una costumbre: *μην* + el presente, *μην τρως*. *μην φας* es para una vez. Y detrás de *μην* no va el imperativo (*τρώγε*)."),
        li(1, "γράφε", ["γράφε", "γράψε", "γράφετε"], "*γράφε*, con φ: escribí seguido (a vos). *γράψε* es «escribí» una vez y *γράφετε*, «escriben» o «escriban seguido» (ustedes)."),
        cz(1, SUB, "Θέλω να ___ κάθε πρωί πριν από τη δουλειά. (γυμνάζομαι, εγώ)", "γυμνάζομαι", note="*κάθε πρωί*: una costumbre. Detrás de *να* va el presente, *να γυμνάζομαι*. Una sola vez sería *να γυμναστώ*."),
        cz(1, SUB, "Συνεχίζω να ___ ελληνικά. (μαθαίνω, εγώ)", "μαθαίνω", note="Después de *συνεχίζω να* va el presente: lo que sigue es algo en marcha. *να μαθαίνω*, no *να μάθω*."),
        cz(1, SUB, "Σήμερα θέλω να ___ νωρίς: είμαι πολύ κουρασμένος. (κοιμάμαι, εγώ)", "κοιμηθώ", note="Hoy, una vez: el tema de la semana 19, *κοιμήθηκα* → *να κοιμηθώ*."),
        cz(1, IMP, "___ μου ένα μήνυμα αύριο το πρωί. (στέλνω, εσύ)", "Στείλε", note="Un mensaje, mañana: el imperativo de una vez, *στείλε* (de *έστειλα*, *να στείλω*)."),
        cz(1, IMP, "___ πολύ νερό το καλοκαίρι: κάνει ζέστη. (πίνω, εσύ; un consejo general)", "Πίνε", note="Un consejo para todo el verano: el imperativo de la costumbre, *πίνε*. *πιες* es para un vaso, ahora."),
        tr(1, "Quiero hacer ejercicio todos los días.", "Θέλω να γυμνάζομαι κάθε μέρα.", ["Κάθε μέρα θέλω να γυμνάζομαι.", "Εγώ θέλω να γυμνάζομαι κάθε μέρα.", "Θέλω να κάνω γυμναστική κάθε μέρα.", "Θέλω κάθε μέρα να γυμνάζομαι."], "«Todos los días»: detrás de *να* el presente, *να γυμνάζομαι*. Con *να γυμναστώ* dirías «quiero hacer ejercicio (hoy)»."),
        tr(1, "Dejé de comer dulces.", "Σταμάτησα να τρώω γλυκά.", ["Εγώ σταμάτησα να τρώω γλυκά.", "Σταμάτησα να τρώω τα γλυκά."], "*σταματάω να* + presente: *να τρώω*. El «de» del castellano no se traduce: el enlace es *να*."),
        tr(1, "No comas dulces todas las noches. (a un amigo)", "Μην τρως γλυκά κάθε βράδυ.", ["Να μην τρως γλυκά κάθε βράδυ.", "Κάθε βράδυ μην τρως γλυκά.", "Μην τρως γλυκά κάθε βράδυ!", "Μην τρως κάθε βράδυ γλυκά."], "Prohibir una costumbre: *μην* + el presente, *μην τρως*. *μην φας* sería «no te comas (este)»."),
        fx(1, "Άρχισα να μάθω ελληνικά πέρσι.", "μάθω", "μαθαίνω", "aspecto", "Después de *αρχίζω να* va el presente: *άρχισα να μαθαίνω*. Lo que empieza es algo que dura."),
        di(1, "Γράφε μου συχνά.", note="*γράφε* con φ (la costumbre) y *συχνά* con υ y el acento al final."),
        # parte 2 — όταν, μόλις, αφού, πριν, μέχρι να; propósitos (35-50)
        ch(2, "Elegí.", "Όταν ___ στο σπίτι, θα σου τηλεφωνήσω. (φτάνω, εγώ)", "φτάσω", ["φτάσω", "να φτάσω", "έφτασα"], "«Cuando llegue»: *όταν* + el tema de una vez, sin *να*. El subjuntivo del castellano tienta a poner *να*, pero no va. *έφτασα* es pasado."),
        ch(2, "Elegí.", "Μόλις ___ τη δουλειά, έλα στο γυμναστήριο. (τελειώνω, εσύ)", "τελειώσεις", ["τελειώσεις", "να τελειώσεις", "τελείωσες"], "*μόλις* funciona como *όταν*: el tema de una vez, sin *να*. «Apenas termines»: *μόλις τελειώσεις*."),
        ch(2, "¿Qué significa?", "Θα σε περιμένω μέχρι να γυρίσεις.", "Te voy a esperar hasta que vuelvas.", ["Te voy a esperar hasta que vuelvas.", "Te voy a esperar cuando vuelvas.", "Te esperé antes de que volvieras."], "*μέχρι να* + verbo es «hasta que». «Cuando vuelvas» sería *όταν γυρίσεις*."),
        ch(2, "Elegí.", "Πριν ___, κλείσε τα παράθυρα. (φεύγω, εσύ)", "φύγεις", ["φύγεις", "έφυγες", "από φύγεις"], "«Antes de irte»: *πριν* + el tema de una vez con su persona, *πριν φύγεις*. *πριν από* va solo con sustantivos."),
        li(2, "όταν φτάσω", ["όταν φτάσω", "όταν φτάνω", "όταν έφτασα"], "*όταν φτάσω*: cuando llegue (esa vez que todavía no pasó). *όταν φτάνω* es «cuando llego» (siempre) y *όταν έφτασα*, «cuando llegué»."),
        cz(2, CUANDO, "Αφού ___, θα πάμε μια βόλτα. (τρώω, εμείς)", "φάμε", note="*αφού* (después de que) va como *όταν*: el tema de una vez, sin *θα* ni *να*. *τρώω* → *φάμε*."),
        cz(2, CUANDO, "Θα μείνω εδώ μέχρι να ___ το μάθημα. (τελειώνω, το μάθημα)", "τελειώσει", note="*μέχρι να* + el tema de una vez. El que termina es *το μάθημα*: tercera persona, *τελειώσει*."),
        cz(2, CUANDO, "Μόλις ___ στο αεροδρόμιο, θα σου στείλω μήνυμα. (φτάνω, εμείς)", "φτάσουμε", note="«En cuanto lleguemos»: *μόλις φτάσουμε*, sin *θα*. El futuro va en la otra mitad: *θα σου στείλω*."),
        cz(2, SUB, "Υπόσχομαι να ___ ελληνικά κάθε μέρα. (διαβάζω, εγώ)", "διαβάζω", note="Lo que prometés es una costumbre (*κάθε μέρα*): *να διαβάζω*. Prometer una vez sería *να διαβάσω*."),
        tr(2, "Cuando llegue, te voy a llamar por teléfono. (a un amigo)", "Όταν φτάσω, θα σου τηλεφωνήσω.", ["Θα σου τηλεφωνήσω όταν φτάσω.", "Όταν φτάσω, θα σε πάρω τηλέφωνο.", "Θα σε πάρω τηλέφωνο όταν φτάσω.", "Όταν φτάσω, εγώ θα σου τηλεφωνήσω."], "«Cuando llegue»: *όταν φτάσω*, sin *θα* y sin *να*. Y una llamada: *θα τηλεφωνήσω*."),
        tr(2, "Apenas termines, vení. (a un amigo)", "Μόλις τελειώσεις, έλα.", ["Έλα μόλις τελειώσεις.", "Μόλις τελειώσεις, έλα!", "Μόλις τελειώσεις, έλα εδώ."], "*μόλις* + el tema de una vez, y en la otra mitad el imperativo: *έλα*."),
        tr(2, "Antes de irte, cerrá la puerta. (a un amigo)", "Πριν φύγεις, κλείσε την πόρτα.", ["Πριν να φύγεις, κλείσε την πόρτα.", "Κλείσε την πόρτα πριν φύγεις.", "Κλείσε την πόρτα πριν να φύγεις."], "No hay infinitivo: «antes de irte» es *πριν φύγεις* (o *πριν να φύγεις*), con la persona en el verbo."),
        tr(2, "Decidí arrancar el lunes.", "Αποφάσισα να ξεκινήσω τη Δευτέρα.", ["Αποφάσισα να αρχίσω τη Δευτέρα.", "Εγώ αποφάσισα να ξεκινήσω τη Δευτέρα.", "Αποφάσισα να ξεκινήσω από Δευτέρα.", "Αποφάσισα να ξεκινήσω από τη Δευτέρα."], "Arrancar es un momento, una vez: *να ξεκινήσω*. Y «el lunes» va en acusativo y sin preposición: *τη Δευτέρα*."),
        ty(2, "Uní las dos oraciones con «όταν».", "Θα τελειώσω τη δουλειά. Μετά θα πάω στο γυμναστήριο.", "Όταν τελειώσω τη δουλειά, θα πάω στο γυμναστήριο.", ["Θα πάω στο γυμναστήριο όταν τελειώσω τη δουλειά.", "Όταν τελειώσω τη δουλειά, μετά θα πάω στο γυμναστήριο."], "Detrás de *όταν* se cae el *θα*: *όταν τελειώσω*. El futuro queda solo en la otra mitad."),
        fx(2, "Όταν να γυρίσω, θα φάμε μαζί.", "να γυρίσω", "γυρίσω", "subordinada", "Detrás de *όταν* no va *να*: *όταν γυρίσω*. El subjuntivo del castellano («cuando vuelva») tienta a poner *να*, pero el griego usa el verbo solo."),
        di(2, "Μόλις φτάσω, θα σου γράψω.", note="*μόλις* con ο e ι; *φτάσω* y *γράψω* terminan en ω, la de «yo»."),
        # lo que la lección explicaba y casi no se practicaba
        bl(7, ch(2, "Elegí la forma correcta.", "___ να καπνίζω πριν από έναν χρόνο. (dejé de)", "Σταμάτησα", ["Σταμάτησα", "Άφησα", "Παράτησα"], "«Dejar **de**» → *σταματάω να*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "___ την τσάντα μου στο λεωφορείο! (dejé)", "Άφησα", ["Άφησα", "Σταμάτησα", "Έμεινα"], "Quedó en un lugar → *αφήνω*.")),
        bl(7, cz(2, "Completá.", "___ με να κοιμηθώ! (dejame)", "Άσε", ["Άσε", "Άφησε"], note="Hablando, *άφησε* se acorta a *άσε*.")),
        bl(7, cz(2, "Completá.", "Επιτέλους ___ να βρέχει. (dejó de)", "σταμάτησε", note="«Dejó **de** llover» → *σταμάτησε να*, con el tema del presente.")),
        bl(7, tr(2, "Dejé las llaves en casa.", "Άφησα τα κλειδιά στο σπίτι", note="Las pusiste en un lugar y te fuiste → *αφήνω*.")),
    ],
    "lecturas": [
        {
            "emoji": "🛡️",
            "title": "Ο όρκος των εφήβων",
            "tema": "historia",
            "grammar": "El futuro de una vez y el de costumbre (θα αφήσω / θα υπερασπίζομαι)",
            "text": (
                "Στην αρχαία Αθήνα, τον τέταρτο αιώνα π.Χ., ένα αγόρι γινόταν πολίτης στα δεκαοκτώ του χρόνια. "
                "Πρώτα έπρεπε να δώσει έναν όρκο. Οι έφηβοι πήγαιναν στο ιερό της Αγλαύρου, κάτω από την Ακρόπολη, "
                "και υπόσχονταν μπροστά στους θεούς.\n\n"
                "Ο όρκος υπάρχει ακόμα: είναι γραμμένος σε μια πέτρα από τις Αχαρνές, κοντά στην Αθήνα. "
                "Στα νέα ελληνικά λέει:\n\n"
                "«Δεν θα ντροπιάσω τα ιερά όπλα. Δεν θα αφήσω μόνο του τον στρατιώτη δίπλα μου. "
                "Θα υπερασπίζομαι τα ιερά της πόλης. Θα αφήσω την πατρίδα μεγαλύτερη και καλύτερη. "
                "Θα ακούω τους άρχοντες και τους νόμους. Θα τιμώ τους θεούς των πατέρων μου.»\n\n"
                "Και οι μάρτυρες; Οι θεοί, βέβαια. Αλλά και το σιτάρι, τα αμπέλια, οι ελιές και οι συκιές της πατρίδας. "
                "Η πατρίδα, λοιπόν, δεν ήταν μόνο η πόλη με τους ναούς της: ήταν και τα δέντρα και το ψωμί της.\n\n"
                "Μετά τον όρκο οι νέοι ήταν στρατιώτες για δύο χρόνια. Όταν τελείωναν, ζούσαν πια με τους άλλους πολίτες."
            ),
            "gloss": {
                "γινόταν": "se hacía, llegaba a ser",
                "αιώνα": "siglo",
                "ιερό": "santuario",
                "γραμμένος": "escrito",
                "πέτρα": "piedra",
                "ντροπιάσω": "deshonrar (θα ντροπιάσω: voy a deshonrar)",
                "ιερά": "sagradas; los lugares y las cosas sagradas",
                "μεγαλύτερη": "más grande",
                "καλύτερη": "mejor",
                "άρχοντες": "los gobernantes, los magistrados",
                "τιμώ": "honrar",
                "μάρτυρες": "testigos",
                "σιτάρι": "trigo",
                "αμπέλια": "viñas",
                "συκιές": "higueras",
            },
            "questions": [
                ["¿Dónde se conserva el texto del juramento?", ["En una piedra de Acarnas", "En un libro de un efebo", "En una piedra de la Acrópolis"], "En una piedra de Acarnas"],
                ["¿Qué promete el efebo sobre la patria?", ["Dejarla más grande y mejor", "Cuidar sus olivos y su trigo", "No irse nunca a otra ciudad"], "Dejarla más grande y mejor"],
                ["¿Qué promete sobre el soldado que tiene al lado?", ["No dejarlo solo", "Darle sus armas", "Enseñarle las leyes"], "No dejarlo solo"],
            ],
            "vf": [
                ["Οι έφηβοι έδιναν τον όρκο μπροστά στους θεούς.", "σωστό"],
                ["Μετά τον όρκο οι νέοι ήταν στρατιώτες για δέκα χρόνια.", "λάθος", "Μετά τον όρκο οι νέοι ήταν στρατιώτες για δύο χρόνια."],
                ["Όλοι οι έφηβοι ήξεραν να γράφουν.", "δεν αναφέρεται"],
                ["Οι πατέρες άκουγαν τον όρκο των παιδιών τους.", "δεν αναφέρεται"],
                ["Το ιερό της Αγλαύρου ήταν πολύ μικρό.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos del juramento que van después de θα", "targets": ["ντροπιάσω", "αφήσω", "υπερασπίζομαι", "ακούω", "τιμώ"]},
        },
        {
            "emoji": "🏋️",
            "title": "Από Δευτέρα γυμναστήριο",
            "tema": "vida",
            "grammar": "θα + presente para los propósitos; μόλις y όταν con el tema de una vez",
            "text": (
                "Πρώτη Ιανουαρίου. Ο Κώστας κάθεται στον καναπέ με ένα χαρτί και γράφει τις αποφάσεις του για τη νέα χρονιά.\n\n"
                "«Από Δευτέρα θα πηγαίνω στο γυμναστήριο τρεις φορές την εβδομάδα. Θα σηκώνομαι στις επτά και θα τρέχω μισή ώρα "
                "πριν από τη δουλειά. Δεν θα τρώω γλυκά κάθε βράδυ. Θα μαγειρεύω υγιεινά και θα πίνω πολύ νερό. "
                "Και θα κόψω το κάπνισμα!»\n\n"
                "Η αδελφή του, η Άννα, γελάει: «Τα ίδια έλεγες και πέρσι. Πήγες στο γυμναστήριο δύο φορές και μετά σταμάτησες.»\n\n"
                "«Φέτος θα είναι αλλιώς», λέει ο Κώστας. «Μόλις τελειώσουν οι γιορτές, θα ξεκινήσω.»\n\n"
                "«Γιατί δεν ξεκινάς σήμερα; Πάμε μια βόλτα τώρα!»\n\n"
                "«Τώρα; Έξω κάνει κρύο. Και πρέπει πρώτα να φάμε τη βασιλόπιτα.»\n\n"
                "Η Άννα του δίνει ένα μεγάλο κομμάτι. «Εντάξει. Αλλά όταν φας, θα περπατήσουμε μέχρι το λιμάνι. "
                "Μια συνήθεια αρχίζει με το πρώτο βήμα, όχι με ένα χαρτί.»\n\n"
                "Ο Κώστας κοιτάζει τη βασιλόπιτα και μετά το παράθυρο. «Καλά», λέει. «Αλλά μόνο μέχρι την πλατεία.»"
            ),
            "gloss": {
                "χαρτί": "papel",
                "χρονιά": "año (el año que se vive: η νέα χρονιά, el año nuevo)",
                "κόψω": "cortar (θα κόψω το κάπνισμα: voy a dejar de fumar)",
                "κάπνισμα": "el fumar, el cigarrillo",
                "φέτος": "este año",
                "αλλιώς": "distinto, de otra manera",
                "γιορτές": "las fiestas (de fin de año)",
                "βασιλόπιτα": "la rosca de Año Nuevo, que lleva una moneda adentro",
                "κομμάτι": "pedazo, porción",
                "βήμα": "paso",
            },
            "questions": [
                ["¿Cuántas veces por semana piensa ir Kostas al gimnasio?", ["Tres", "Dos", "Siete"], "Tres"],
                ["¿Qué pasó el año pasado con el gimnasio?", ["Fue dos veces y después dejó", "Fue dos semanas y después dejó", "Fue recién después de las fiestas"], "Fue dos veces y después dejó"],
                ["¿Qué le propone Anna para cuando termine de comer?", ["Caminar hasta el puerto", "Caminar hasta la plaza", "Ir juntos al gimnasio"], "Caminar hasta el puerto"],
            ],
            "vf": [
                ["Ο Κώστας θέλει να κόψει το κάπνισμα.", "σωστό"],
                ["Ο Κώστας θέλει να ξεκινήσει σήμερα.", "λάθος", "Μόλις τελειώσουν οι γιορτές, θα ξεκινήσω."],
                ["Η Άννα γυμνάζεται τρεις φορές την εβδομάδα.", "δεν αναφέρεται"],
                ["Πέρσι ο Κώστας πήγε λίγες φορές στο γυμναστήριο.", "σωστό"],
                ["Η Άννα θέλει να πάνε στο λιμάνι με το αυτοκίνητο.", "λάθος", "θα περπατήσουμε μέχρι το λιμάνι"],
            ],
            "hunt": {"label": "Tocá los verbos de los propósitos de costumbre (θα + presente)", "targets": ["πηγαίνω", "σηκώνομαι", "τρέχω", "τρώω", "μαγειρεύω", "πίνω"]},
        },
    ],
}
