# -*- coding: utf-8 -*-
"""Semana 35 — Παρόλο που….  Los conectores: concesión (αν και, παρόλο που, ενώ, όμως), condición (εκτός αν, εφόσον, με την προϋπόθεση ότι) y finalidad y consecuencia (για να, ώστε, όσο… τόσο, άρα, δηλαδή)."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

UNI = "Uní las dos oraciones con el conector que se pide."

WEEK = {
    "week": 35,
    "title": "Παρόλο που…",
    "level": "B2",
    "focus": "Unir ideas como un adulto: «aunque», «mientras que», «salvo que», «siempre que», «para que», «tan… que», «cuanto más…, más». El griego tiene una palabra para cada una, y casi todas van con el verbo tal cual: sin el subjuntivo que pide el castellano.",
    "fare": "Dar argumentos a favor y en contra, poner condiciones, decir para qué hacés algo y qué resultó. Hablar del medio ambiente y del turismo en las islas. Y leer a los estoicos y a Epicuro, que discutían cómo vivir tranquilo en un mundo que no controlamos.",
    "tema": "Concesión (αν και, παρόλο που, ενώ, όμως), condición (εκτός αν, εφόσον, με την προϋπόθεση ότι), finalidad y consecuencia (για να, ώστε, τόσο… ώστε), conclusión y explicación (άρα, δηλαδή, όσο… τόσο); el medio ambiente, el turismo, estoicos y epicúreos",
    "keys": [
        "«Aunque» con un hecho real: *αν και* o *παρόλο που*, con el verbo como en cualquier oración: *Αν και βρέχει, θα βγω*.",
        "*ενώ* es «mientras» y también «mientras que»: *Εγώ πίνω καφέ, ενώ η Μαρία πίνει τσάι*.",
        "*όμως* («sin embargo») puede ir después de la primera palabra: *Ο καιρός όμως ήταν καλός*. *αλλά* va adelante.",
        "«Salvo que» es *εκτός αν*, que funciona como *αν*: *Θα πάμε, εκτός αν βρέξει*. «Salvo Nikos» es *εκτός από τον Νίκο*.",
        "«Siempre que» de condición es *εφόσον*; el de repetición es *κάθε φορά που*.",
        "«Para» y «para que» son una sola cosa: *για να* + verbo con persona. «Tan… que» es *τόσο… ώστε* (o *που*). «Cuanto más…, más…» es *όσο… τόσο*.",
    ],
    "lesson": {
        "intro": "Hasta ahora unías ideas con *και*, *αλλά*, *γιατί* y *αν*. Para argumentar hace falta más: «aunque», «salvo que», «siempre que», «para que», «tan… que», «por lo tanto». El griego tiene una palabra para cada una, y la buena noticia es que casi todas llevan el verbo como en cualquier oración: donde el castellano pide subjuntivo («aunque sea», «a menos que llueva»), el griego no cambia nada. Esta semana discutimos el turismo en las islas y escuchamos a dos escuelas de Atenas que buscaban lo mismo, la calma, por caminos opuestos.",
        "parts": [
            {"h": "Aunque, mientras que, sin embargo: la concesión", "blocks": [0, 1, 2]},
            {"h": "Salvo que, siempre que: la condición", "blocks": [3, 4]},
            {"h": "Para que, tan… que, por lo tanto: finalidad y consecuencia", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "Αν και, παρόλο που: «aunque» con un hecho",
                "r": "*Αν και* es «aunque», y *παρόλο που*, «a pesar de que»: ***αν και** βρέχει, θα βγω*, aunque llueve, voy a salir. El verbo va como siempre.",
                "table": {"head": ["Conector", "Ejemplo", "Castellano"], "rows": [
                    ["αν και", "Αν και βρέχει, θα βγω.", "Aunque llueve, voy a salir."],
                    ["παρόλο που", "Παρόλο που βρέχει, θα βγω.", "A pesar de que llueve, voy a salir."],
                    ["αν (semana 31)", "Αν βρέχει, δεν θα βγω.", "Si llueve, no voy a salir."],
                ]},
                "ex": [
                    ["*Αν και* βρέχει, οι τουρίστες είναι στην παραλία.", "Aunque llueve, los turistas están en la playa."],
                    ["*Παρόλο που* ήταν κουρασμένη, ήρθε στη συνάντηση.", "A pesar de que estaba cansada, vino a la reunión."],
                    ["Το νησί, *αν και* είναι μικρό, έχει πολλούς επισκέπτες.", "La isla, aunque es chica, tiene muchos visitantes."],
                    ["Δεν αποδέχτηκε την πρόταση, *παρόλο που* ο μισθός ήταν καλός.", "No aceptó la propuesta, a pesar de que el sueldo era bueno."],
                ],
                "warn": "Nosotros decimos «aunque **sea** caro». En griego no cambia nada: *αν και **είναι** ακριβό*.",
                "q": [
                    q("«Aunque es caro, lo compro» es…", "Αν και είναι ακριβό, το αγοράζω.",
                      ["Αν και είναι ακριβό, το αγοράζω.", "Αν είναι ακριβό, το αγοράζω.", "Αν και να είναι ακριβό, το αγοράζω."],
                      why="«Aunque» son dos palabras, *Αν και*, y después el verbo solo; *Αν* solo es «si»."),
                    q("*Παρόλο που* quiere decir…", "a pesar de que", ["a pesar de que", "para que", "salvo que"],
                      why="*Παρόλο που* es «a pesar de que»; «para que» es *για να* y «salvo que», *εκτός αν*."),
                ],
            },
            {
                "h": "Ενώ: «mientras» y «mientras que»",
                "r": "*Ενώ* ya lo usabas como «mientras». También es «mientras que», para comparar: *εγώ πίνω καφέ, **ενώ** η Μαρία πίνει τσάι*.",
                "p": ["Y es casi un «aunque» cuando algo no encaja: ***ενώ** ήξερε την αλήθεια, δεν είπε τίποτα*, sabía la verdad y no dijo nada."],
                "table": {"head": ["Uso", "Ejemplo", "Castellano"], "rows": [
                    ["tiempo (semana 21)", "Ενώ διάβαζα, χτύπησε το τηλέφωνο.", "Mientras leía, sonó el teléfono."],
                    ["contraste", "Εγώ πίνω καφέ, ενώ η Μαρία πίνει τσάι.", "Yo tomo café, mientras que María toma té."],
                    ["lo inesperado", "Ενώ ήξερε την αλήθεια, δεν είπε τίποτα.", "Aunque sabía la verdad, no dijo nada."],
                ]},
                "ex": [
                    ["Στο βουνό κάνει κρύο, *ενώ* στη θάλασσα κάνει ζέστη.", "En la montaña hace frío, mientras que en el mar hace calor."],
                    ["Ο Νίκος δουλεύει όλη μέρα, *ενώ* ο αδελφός του κάθεται.", "Nikos trabaja todo el día, mientras que su hermano está sentado sin hacer nada."],
                    ["Οι επισκέπτες σπαταλούν νερό, *ενώ* οι ντόπιοι το προσέχουν.", "Los visitantes derrochan agua, mientras que los lugareños la cuidan."],
                    ["*Ενώ* είχε χρήματα, ζούσε σαν φτωχός.", "Aunque tenía plata, vivía como un pobre."],
                ],
                "warn": "Va solo. *Ενώ που* no existe.",
                "q": [
                    q("*Εγώ πίνω καφέ, ενώ η Μαρία πίνει τσάι.* Acá *ενώ* es…", "«mientras que»: contrasta dos cosas",
                      ["«mientras que»: contrasta dos cosas", "«para que»", "«salvo que»"],
                      why="Uno toma una cosa y la otra, otra: acá *ενώ* compara, no marca el tiempo."),
                    q("«Aunque sabía la verdad, no dijo nada» puede decirse…", "Ενώ ήξερε την αλήθεια, δεν είπε τίποτα.",
                      ["Ενώ ήξερε την αλήθεια, δεν είπε τίποτα.", "Ενώ που ήξερε την αλήθεια, δεν είπε τίποτα.", "Για να ήξερε την αλήθεια, δεν είπε τίποτα."],
                      why="*Ενώ* va solo delante del verbo, sin *που*; *για να* es «para que»."),
                ],
            },
            {
                "h": "Όμως y αλλά: «pero» y «sin embargo»",
                "r": "*Αλλά* es «pero», y va siempre al principio. *Όμως* es «sin embargo», y puede ir en el medio: *ο καιρός **όμως** ήταν καλός*, el tiempo, sin embargo, era bueno.",
                "table": {"head": ["Dónde va", "Ejemplo"], "rows": [
                    ["αλλά: adelante", "Ήθελα να έρθω, αλλά δεν είχα χρόνο."],
                    ["όμως: adelante", "Ήθελα να έρθω. Όμως δεν είχα χρόνο."],
                    ["όμως: después de la primera palabra", "Ήθελα να έρθω. Εγώ όμως δεν είχα χρόνο."],
                    ["όμως: entre comas", "Ο καιρός, όμως, ήταν καλός."],
                ]},
                "ex": [
                    ["Το νησί είναι ωραίο. Το καλοκαίρι *όμως* έχει πολύ κόσμο.", "La isla es linda. En verano, sin embargo, tiene mucha gente."],
                    ["Ήθελα να πάω, *αλλά* δεν είχα χρήματα.", "Quería ir, pero no tenía plata."],
                    ["Όλοι μιλούσαν για ηδονή. Ο Επίκουρος *όμως* ζούσε με ψωμί και νερό.", "Todos hablaban de placer. Epicuro, en cambio, vivía de pan y agua."],
                    ["Ο Νίκος, *όμως*, δεν συμφωνούσε.", "Nikos, sin embargo, no estaba de acuerdo."],
                ],
                "warn": "Uno o el otro. *Αλλά όμως* lo dice dos veces.",
                "q": [
                    q("¿Cuál está bien?", "Εγώ όμως δεν συμφωνώ.", ["Εγώ όμως δεν συμφωνώ.", "Εγώ αλλά δεν συμφωνώ.", "Εγώ δεν όμως συμφωνώ."],
                      why="*Όμως* puede ir adentro, después de la primera palabra. *Αλλά* solo va al principio."),
                    q("*Ο καιρός όμως ήταν καλός* quiere decir…", "El tiempo, sin embargo, era bueno.",
                      ["El tiempo, sin embargo, era bueno.", "Como el tiempo era bueno…", "Si el tiempo era bueno…"],
                      why="*Όμως* en el medio sigue siendo «sin embargo». No es «como»: eso es *όπως* o *αφού*."),
                ],
            },
            {
                "h": "Εκτός αν: «salvo que», «a menos que»",
                "r": "*Εκτός αν* es «a menos que»: *θα πάμε στην παραλία, **εκτός αν βρέξει***, a menos que llueva. Detrás va lo mismo que detrás de *αν*. Con una cosa, *εκτός **από***: *όλοι εκτός **από** τον Νίκο*.",
                "table": {"head": ["Con αν + δεν", "Con εκτός αν", "Castellano"], "rows": [
                    ["Θα έρθω, αν δεν βρέξει.", "Θα έρθω, εκτός αν βρέξει.", "Voy a ir, salvo que llueva."],
                    ["Θα σε περιμένω, αν δεν αργήσεις πολύ.", "Θα σε περιμένω, εκτός αν αργήσεις πολύ.", "Te voy a esperar, a menos que tardes mucho."],
                    ["Δεν παίρνω ταξί, αν δεν βιάζομαι.", "Δεν παίρνω ταξί, εκτός αν βιάζομαι.", "No tomo taxi, salvo que esté apurado."],
                ]},
                "ex": [
                    ["Ήρθαν όλοι *εκτός από* τη Μαρία.", "Vinieron todos salvo María."],
                    ["Το πλοίο φεύγει στις οκτώ, *εκτός αν* έχει πολύ αέρα.", "El barco sale a las ocho, salvo que haya mucho viento."],
                    ["Δεν ανάβουμε το καλοριφέρ, *εκτός αν* η θερμοκρασία πέσει πολύ.", "No prendemos la calefacción, a menos que la temperatura baje mucho."],
                    ["Θα σε πάρω τηλέφωνο αύριο, *εκτός αν* με πάρεις εσύ πρώτος.", "Te llamo mañana, salvo que me llames vos primero."],
                ],
                "warn": "«Que **llueva**» tienta con *να*, y no va.",
                "q": [
                    q("«Vamos a salir, salvo que llueva» es…", "Θα βγούμε, εκτός αν βρέξει.",
                      ["Θα βγούμε, εκτός αν βρέξει.", "Θα βγούμε, εκτός να βρέξει.", "Θα βγούμε, αν και βρέχει."],
                      why="«Salvo que» es *εκτός αν* y el tema de *θα*; *αν και* es «aunque»."),
                    q("«Todos salvo Nikos» es…", "όλοι εκτός από τον Νίκο",
                      ["όλοι εκτός από τον Νίκο", "όλοι εκτός αν τον Νίκο", "όλοι εκτός ο Νίκος"],
                      why="Delante de una persona es *εκτός από* más acusativo; *εκτός αν* pide un verbo."),
                ],
            },
            {
                "h": "Εφόσον, με την προϋπόθεση ότι: «siempre que», «con la condición de que»",
                "r": "*Εφόσον* es «siempre que», como condición: *μπορείς να μπεις, **εφόσον** έχεις εισιτήριο*, podés entrar si tenés entrada. En un contrato, *με την προϋπόθεση ότι*, con la condición de que.",
                "p": ["También es «ya que»: ***εφόσον** δεν θέλεις, δεν θα πάμε*."],
                "table": {"head": ["Griego", "Castellano", "Qué dice"], "rows": [
                    ["εφόσον έχεις εισιτήριο", "siempre que tengas entrada", "condición"],
                    ["εφόσον δεν θέλεις", "dado que no querés", "causa ya sabida"],
                    ["με την προϋπόθεση ότι θα πληρώνεις", "con la condición de que pagues", "condición formal"],
                    ["κάθε φορά που έρχεται", "siempre que viene (cada vez que)", "repetición, no condición"],
                ]},
                "ex": [
                    ["Οι φοιτητές μπαίνουν στο μουσείο δωρεάν, *εφόσον* έχουν την κάρτα τους.", "Los estudiantes entran gratis al museo, siempre que tengan su credencial."],
                    ["*Εφόσον* το ήξερες, γιατί δεν μου το είπες;", "Si lo sabías, ¿por qué no me lo dijiste?"],
                    ["Θα σε βοηθήσω, *με την προϋπόθεση ότι* θα με βοηθήσεις κι εσύ.", "Te voy a ayudar, con la condición de que me ayudes vos también."],
                    ["*Κάθε φορά που* έρχεται, φέρνει κρασί.", "Siempre que viene, trae vino."],
                ],
                "warn": "«Siempre que viene trae vino» no es una condición. Ahí va *κάθε φορά που*.",
                "q": [
                    q("«Siempre que viene, trae vino» (cada vez) es…", "Κάθε φορά που έρχεται, φέρνει κρασί.",
                      ["Κάθε φορά που έρχεται, φέρνει κρασί.", "Εφόσον έρχεται, φέρνει κρασί.", "Εκτός αν έρχεται, φέρνει κρασί."],
                      why="«Cada vez que» es *κάθε φορά που*; *εφόσον* es «siempre y cuando» o «dado que»."),
                    q("*Εφόσον δεν θέλεις, δεν θα πάμε* quiere decir…", "Dado que no querés, no vamos a ir.",
                      ["Dado que no querés, no vamos a ir.", "Aunque no quieras, vamos a ir.", "Cada vez que no querés, no vamos."],
                      why="*Εφόσον* da la razón, «ya que no querés»; «aunque» sería *αν και*."),
                ],
            },
            {
                "h": "Για να: «para» y «para que»",
                "r": ("«Para» y «para que» se dicen igual en griego: *για να*. «Vine para verte» es *ήρθα "
    "**για να** σε **δω***. «Te lo digo para que lo sepas» es *σου το λέω **για να** το "
    "**ξέρεις***."),
                "p": [("No tenés que elegir entre dos formas. El final del verbo ya dice quién lo hace: *δω* "
     "soy yo y *ξέρεις* sos vos."),
    ("«Para no» y «para que no» son *για να **μην***: *μιλάω σιγά **για να μην** ξυπνήσει το "
     "μωρό*, hablo bajo para que no se despierte el bebé.")],
                "table": {"head": ["Castellano", "Griego"], "rows": [
                    ["Vine para verte.", "Ήρθα για να σε δω."],
                    ["Te lo digo para que lo sepas.", "Σου το λέω για να το ξέρεις."],
                    ["Junta plata para comprar una casa.", "Μαζεύει χρήματα για να αγοράσει σπίτι."],
                    ["Cerré la canilla para no derrochar agua.", "Έκλεισα τη βρύση για να μη σπαταλήσω νερό."],
                ]},
                "ex": [
                    ["Ο Νίκος πήγε στην Αθήνα *για να* σπουδάσει.", "Nikos fue a Atenas para estudiar."],
                    ["Κάνουμε ανακύκλωση *για να* μειώσουμε τα σκουπίδια.", "Reciclamos para reducir la basura."],
                    ["Μιλάω σιγά *για να μην* ξυπνήσει το μωρό.", "Hablo bajo para que no se despierte el bebé."],
                    ["Πρέπει να προστατέψουμε τα δάση *για να* έχουν τα παιδιά μας καθαρό αέρα.", "Tenemos que proteger los bosques para que nuestros hijos tengan aire limpio."],
                ],
                "warn": ("*Για* va sola delante de una cosa o de una persona: *ένα δώρο **για** τη Μαρία*, un "
    "regalo para María. Si lo que sigue es un verbo, hace falta el *να*."),
                "q": [
                    q("«Te lo digo para que lo sepas» es…", "Σου το λέω για να το ξέρεις.",
                      ["Σου το λέω για να το ξέρεις.", "Σου το λέω για το ξέρεις.", "Σου το λέω για να θα το ξέρεις."],
                      why="«Para que» es *για να* más el verbo; ni *για* solo ni *θα*."),
                    q("«Para no» es…", "για να μην", ["για να μην", "για να δεν", "για μην"],
                      why="*να* se niega con *μην*, también adentro de *για να*."),
                ],
            },
            {
                "h": "Ώστε: «tan… que», «de modo que»",
                "r": "«Tan cansado que se durmió» es ***τόσο** κουρασμένος **ώστε** κοιμήθηκε*. Al hablar, ***τόσο** … **που***.",
                "p": ["*Ώστε να* es «así», para lo que buscás: *μίλα δυνατά, **ώστε να** σε ακούσουν όλοι*, hablá fuerte, así te oyen todos."],
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Ήταν τόσο κουρασμένος ώστε κοιμήθηκε αμέσως.", "Estaba tan cansado que se durmió enseguida."],
                    ["Έκανε τόση ζέστη που έκλεισαν τα σχολεία.", "Hacía tanto calor que cerraron las escuelas."],
                    ["Ήρθαν τόσοι επισκέπτες ώστε δεν έφτασε το νερό.", "Vinieron tantos visitantes que no alcanzó el agua."],
                    ["Μίλα δυνατά, ώστε να σε ακούσουν όλοι.", "Hablá fuerte, así te escuchan todos."],
                ]},
                "ex": [
                    ["Το νησί κατανάλωσε *τόσο* νερό *ώστε* τον Αύγουστο δεν είχε άλλο.", "La isla consumió tanta agua que en agosto no le quedaba más."],
                    ["Κλείσαμε τα παράθυρα, *ώστε να μην* μπαίνει κρύο.", "Cerramos las ventanas, así no entra frío."],
                    ["Έβρεξε *τόσο* πολύ *που* είχαμε πλημμύρα στο χωριό.", "Llovió tanto que tuvimos una inundación en el pueblo."],
                ],
                "warn": "«Tanto calor» copia a la cosa: *τόσ**η** ζέστη*.",
                "q": [
                    q("«Estaba tan cansado que se durmió» es…", "Ήταν τόσο κουρασμένος ώστε κοιμήθηκε.",
                      ["Ήταν τόσο κουρασμένος ώστε κοιμήθηκε.", "Ήταν τόσο κουρασμένος ότι κοιμήθηκε.", "Ήταν τόσο κουρασμένος για κοιμήθηκε."],
                      why="«Tan… que» es *τόσο… ώστε*; *ότι* es el «que» de decir y creer."),
                    q("«Tantos visitantes» es…", "τόσοι επισκέπτες", ["τόσοι επισκέπτες", "τόσο επισκέπτες", "τόσα επισκέπτες"],
                      why="*επισκέπτες* es masculino plural: *τόσοι*."),
                ],
            },
            {
                "h": "Άρα, δηλαδή, όσο… τόσο: concluir y explicar",
                "r": "*Άρα* es «por lo tanto»: *δεν έχει ρεύμα, **άρα** δεν λειτουργεί το ψυγείο*. *Δηλαδή* es «o sea». Y «cuanto más leés, mejor escribís», ***όσο** πιο πολύ διαβάζεις, **τόσο** καλύτερα γράφεις*.",
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Σκέφτομαι, άρα υπάρχω.", "Pienso, luego existo."],
                    ["Θα φύγω σε δύο μέρες, δηλαδή την Πέμπτη.", "Me voy en dos días, o sea el jueves."],
                    ["Όσο περισσότερο διαβάζεις, τόσο καλύτερα γράφεις.", "Cuanto más leés, mejor escribís."],
                    ["Όσο πιο νωρίς φύγουμε, τόσο καλύτερα.", "Cuanto antes salgamos, mejor."],
                ]},
                "ex": [
                    ["Το νησί δεν έχει ποτάμια, *άρα* παίρνει νερό από τη θάλασσα.", "La isla no tiene ríos, por lo tanto saca agua del mar."],
                    ["Ο Επίκουρος ζητούσε την αταραξία, *δηλαδή* μια ψυχή χωρίς φόβο.", "Epicuro buscaba la ataraxia, es decir, un alma sin miedo."],
                    ["*Όσο* περισσότερα καταναλώνουμε, *τόσο* περισσότερα σκουπίδια κάνουμε.", "Cuanto más consumimos, más basura hacemos."],
                    ["*Όσο πιο* πολλοί τουρίστες έρχονται, *τόσο πιο* δύσκολα βρίσκουν σπίτι οι ντόπιοι.", "Cuantos más turistas vienen, más les cuesta a los lugareños encontrar casa."],
                ],
                "warn": "Acá decimos «**mientras** más leés». Ese «mientras» no es *ενώ*.",
                "tip": "*Δηλαδή;*, solo y preguntando, es «¿cómo sería eso?».",
                "more": [
                    "Palabras de esta semana con hijos en castellano: *η ηδονή* → *hedonismo*; *η αταραξία* → *ataraxia*; *η στοά* → *estoico* (los de la Stoa); *η λογική* → *lógica*; *η ενέργεια* → *energía*; *το κλίμα* → *clima*; *η θερμοκρασία* → *termómetro* (*θερμός*, caliente).",
                    "Para hablar del medio ambiente: *προστατεύω το περιβάλλον*, *μολύνω τη θάλασσα*, *σπαταλάω νερό*, *καταναλώνω ενέργεια*, *μειώνω τα σκουπίδια*, *αυξάνω την ανακύκλωση*. Y con la pasiva de la semana 28: *η θάλασσα μολύνεται*, *οι τιμές αυξάνονται*, *τα σκουπίδια μειώνονται*.",
                    "Y para los estoicos: *ελέγχω* (controlar) y *ο έλεγχος* (el control), *αποδέχομαι* (aceptar; aoristo *αποδέχτηκα*), *υπομένω* (soportar; aoristo *υπέμεινα*), *η μοίρα* (el destino). Y lo que sentimos: *η χαρά, η λύπη, η επιθυμία, η ηρεμία*.",
                ],
                "q": [
                    q("¿Cuál saca una conclusión («por lo tanto»)?", "άρα", ["άρα", "δηλαδή", "ενώ"],
                      why="*άρα* concluye; *δηλαδή* explica, «o sea», y *ενώ* contrasta."),
                    q("«Cuanto más leés, mejor escribís» es…", "Όσο περισσότερο διαβάζεις, τόσο καλύτερα γράφεις.",
                      ["Όσο περισσότερο διαβάζεις, τόσο καλύτερα γράφεις.", "Ενώ περισσότερο διαβάζεις, καλύτερα γράφεις.",
                       "Όσο περισσότερο διαβάζεις, ότι καλύτερα γράφεις."],
                      why="La pareja es *Όσο… τόσο…*, como «cuanto más… más…»."),
                ],
            },
            {
             "h": "Αντί να, αντί για, προκειμένου να: en vez de, con el fin de",
             "r": "«En vez de» con un verbo es ***αντί να***: ***αντί να** κοιμηθεί, βγήκε έξω*. Con una cosa, ***αντί για***: *τσάι **αντί για** καφέ*. En los diarios, ***προκειμένου να*** es «con el fin de».",
             "table": {
              "head": [
               "Griego",
               "Castellano",
               "Ejemplo"
              ],
              "rows": [
               [
                "αντί να + verbo",
                "en vez de hacer",
                "Αντί να πάρει ταξί, πήγε με τα πόδια."
               ],
               [
                "αντί για + cosa",
                "en lugar de una cosa",
                "Ήπια νερό αντί για κρασί."
               ],
               [
                "προκειμένου να",
                "con el fin de",
                "Έκλεισαν τον δρόμο προκειμένου να γίνουν έργα."
               ]
              ]
             },
             "ex": [
              [
               "*Αντί να* διαβάζει, κοιτάει το κινητό.",
               "En vez de estudiar, mira el celular."
              ],
              [
               "Θέλω ψάρι *αντί για* κρέας.",
               "Quiero pescado en vez de carne."
              ],
              [
               "Συναντήθηκαν *προκειμένου να* βρουν λύση.",
               "Se reunieron con el fin de encontrar una solución."
              ]
             ],
             "q": [
              {
               "prompt": "«En vez de llamar, vino» es…",
               "answer": "Αντί να τηλεφωνήσει, ήρθε.",
               "options": [
                "Αντί να τηλεφωνήσει, ήρθε.",
                "Αντί για τηλεφωνήσει, ήρθε.",
                "Αντί από τηλεφωνήσει, ήρθε."
               ],
               "why": "Sigue un verbo: *αντί να*."
              },
              {
               "prompt": "«Tomé té en vez de café» es…",
               "answer": "Ήπια τσάι αντί για καφέ.",
               "options": [
                "Ήπια τσάι αντί για καφέ.",
                "Ήπια τσάι αντί να καφέ.",
                "Ήπια τσάι προκειμένου καφέ."
               ],
               "why": "Sigue una cosa: *αντί για*, y va en acusativo, *καφέ*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["αν και", "aunque", "Αν και ήταν κουρασμένη, ήρθε στο πάρτι."],
        ["παρόλο που", "a pesar de que", "Παρόλο που βρέχει, οι τουρίστες είναι στην παραλία."],
        ["εφόσον", "siempre que, con tal de que; dado que", "Μπορείς να μπεις, εφόσον έχεις εισιτήριο."],
        ["ώστε", "de modo que; el «que» de «tan… que»", "Μίλα πιο δυνατά, ώστε να σε ακούσουν όλοι."],
        ["εκτός", "salvo, excepto; salvo que", "Ήρθαν όλοι εκτός από τον Νίκο."],
        ["όμως", "pero, sin embargo", "Το νησί είναι ωραίο. Το καλοκαίρι όμως έχει πολύ κόσμο."],
        ["άρα", "por lo tanto, entonces", "Δεν έχει ρεύμα, άρα δεν λειτουργεί το ψυγείο."],
        ["δηλαδή", "es decir, o sea", "Θα φύγω σε δύο μέρες, δηλαδή την Πέμπτη."],
        ["το περιβάλλον", "el medio ambiente; el entorno", "Πρέπει να προστατέψουμε το περιβάλλον."],
        ["η ρύπανση", "la contaminación", "Η ρύπανση στις μεγάλες πόλεις είναι μεγάλο πρόβλημα."],
        ["τα σκουπίδια", "la basura", "Μην αφήνεις τα σκουπίδια στην παραλία."],
        ["η ανακύκλωση", "el reciclaje", "Το χαρτί και το γυαλί πάνε για ανακύκλωση."],
        ["η ενέργεια", "la energía", "Ο ήλιος και ο αέρας μάς δίνουν καθαρή ενέργεια."],
        ["το κλίμα", "el clima", "Το κλίμα αλλάζει και τα καλοκαίρια είναι πιο ζεστά."],
        ["η θερμοκρασία", "la temperatura", "Σήμερα η θερμοκρασία θα φτάσει τους σαράντα βαθμούς."],
        ["η ξηρασία", "la sequía", "Μετά από τρεις μήνες χωρίς βροχή, το νησί έχει ξηρασία."],
        ["η πλημμύρα", "la inundación", "Μετά τη μεγάλη βροχή είχαμε πλημμύρα στο χωριό."],
        ["ο τουρισμός", "el turismo", "Ο τουρισμός είναι η μεγαλύτερη δουλειά του νησιού."],
        ["ο επισκέπτης", "el visitante", "Το μουσείο είχε χίλιους επισκέπτες σήμερα."],
        ["ο ντόπιος", "el lugareño, el del lugar", "Οι ντόπιοι ξέρουν τις καλύτερες παραλίες."],
        ["προστατεύω", "proteger", "Ο νόμος προστατεύει τα δάση."],
        ["μολύνω", "contaminar", "Τα πλοία μολύνουν τη θάλασσα."],
        ["καταναλώνω", "consumir", "Το καλοκαίρι το νησί καταναλώνει πολύ νερό."],
        ["σπαταλάω", "derrochar", "Μη σπαταλάς το νερό!"],
        ["αυξάνω", "aumentar", "Το ξενοδοχείο αύξησε τις τιμές."],
        ["μειώνω", "reducir", "Πρέπει να μειώσουμε τα σκουπίδια."],
        ["η ηδονή", "el placer", "Ο Επίκουρος έγραψε πολλά για την ηδονή."],
        ["η ηρεμία", "la calma", "Θέλω λίγη ηρεμία μετά τη δουλειά."],
        ["η αταραξία", "la imperturbabilidad, la ataraxia", "Ο σοφός ζει με αταραξία, χωρίς φόβο και χωρίς λύπη."],
        ["η λύπη", "la pena, la tristeza", "Έφυγε από το νησί με μεγάλη λύπη."],
        ["η χαρά", "la alegría", "Με μεγάλη χαρά!"],
        ["η επιθυμία", "el deseo", "Η επιθυμία για περισσότερα δεν τελειώνει ποτέ."],
        ["ο έλεγχος", "el control", "Η αστυνομία κάνει έλεγχο στον δρόμο."],
        ["ελέγχω", "controlar", "Δεν ελέγχουμε τον καιρό."],
        ["η μοίρα", "el destino", "Οι στωικοί αποδέχονταν τη μοίρα τους."],
        ["η στοά", "el pórtico; la galería", "Ο Ζήνων μιλούσε στους μαθητές του σε μια στοά."],
        ["ο στωικός", "el estoico", "Ο Μάρκος Αυρήλιος ήταν αυτοκράτορας και στωικός."],
        ["η λογική", "la razón; la lógica", "Αυτό που λες δεν έχει λογική."],
        ["υπομένω", "soportar", "Υπέμεινε τον πόνο χωρίς παράπονο."],
        ["αποδέχομαι", "aceptar", "Αποδέχτηκε την πρόταση της εταιρείας."],
    ],
    "can": [
        ("Decir «aunque» y «mientras que» con αν και, παρόλο που y ενώ", [8, 12, 15]),
        ("Poner condiciones: «salvo que», «siempre que», «con la condición de que»", [24, 28, 31]),
        ("Decir para qué y con qué resultado: για να, ώστε, τόσο… ώστε", [41, 45, 48]),
        ("Concluir y explicar: άρα, δηλαδή, όσο… τόσο", [44, 46, 47]),
    ],
    "items": [
        # parte 0 — aunque, mientras que, sin embargo (1-17)
        ch(0, "¿Qué significa?", "Αν και βρέχει, θα πάμε στην παραλία.", "Aunque llueve, vamos a ir a la playa.",
           ["Aunque llueve, vamos a ir a la playa.", "Si llueve, vamos a ir a la playa.", "Como llueve, no vamos a ir a la playa."],
           "*αν και* es «aunque»: la lluvia es un hecho y aun así vamos. Con *αν* solo sería «si llueve»: el *και* cambia todo."),
        ch(0, "Estaba muy cansado y aun así siguió trabajando. Elegí.", "___ ήταν πολύ κουρασμένος, δεν σταμάτησε να δουλεύει.", "Παρόλο που",
           ["Παρόλο που", "Επειδή", "Για να"],
           "Algo pasa a pesar de otra cosa: *παρόλο που*. *Επειδή* es «porque» y *για να*, «para»: ninguno dice «a pesar de»."),
        ch(0, "«Lo compro aunque es caro». Elegí.", "Το αγοράζω, αν και ___ ακριβό.", "είναι",
           ["είναι", "να είναι", "μην είναι"],
           "Después de *αν και* el verbo va como en cualquier oración: *είναι*. El castellano tienta el subjuntivo («aunque sea»), pero acá no hay *να*."),
        ch(0, "Elegí el conector que contrasta («mientras que»).", "Ο Νίκος δουλεύει όλη μέρα, ___ ο αδελφός του κάθεται στο σπίτι.", "ενώ",
           ["ενώ", "για να", "εκτός αν"],
           "Dos cosas puestas una al lado de la otra: *ενώ*, «mientras que». *για να* es «para» y *εκτός αν*, «salvo que»."),
        ch(0, "¿Cuál está bien?", "Elegí la oración correcta.", "Ο καιρός όμως ήταν καλός.",
           ["Ο καιρός όμως ήταν καλός.", "Ο καιρός αλλά ήταν καλός.", "Ο καιρός ήταν όμως αλλά καλός."],
           "*όμως* puede ir después de la primera palabra, como «sin embargo». *αλλά* va adelante, y juntos dicen dos veces lo mismo."),
        ch(0, "¿Qué significa?", "Ενώ ήξερε την αλήθεια, δεν είπε τίποτα.", "Aunque sabía la verdad, no dijo nada.",
           ["Aunque sabía la verdad, no dijo nada.", "Como sabía la verdad, no dijo nada.", "Para saber la verdad, no dijo nada."],
           "Acá *ενώ* marca lo inesperado: sabía, y aun así se calló. «Como» sería *επειδή* y «para», *για να*."),
        li(0, "παρόλο που", ["παρόλο που", "για να", "εκτός αν"],
           "*παρόλο που*: «a pesar de que». Se escribe *παρόλο* junto, y el *που* sin acento."),
        cz(0, "Completá con «aunque» (dos palabras).", "___ είναι μικρό, το νησί έχει πολλούς επισκέπτες.", "Αν και",
           ["αν και", "Παρόλο που", "παρόλο που"],
           "*Αν και* (o *Παρόλο που*): la isla es chica, y aun así tiene muchos visitantes. *Αν* solo sería una condición."),
        cz(0, "Completá con «mientras que».", "Εγώ πίνω καφέ, ___ η Μαρία πίνει τσάι.", "ενώ",
           note="El contraste va con *ενώ*, sin *που*. Es el mismo *ενώ* de la semana 21, que también es «mientras»."),
        cz(0, "Completá con «sin embargo»: va después de la primera palabra.", "Το νησί είναι ωραίο. Το καλοκαίρι ___ έχει πολύ κόσμο.", "όμως",
           note="*όμως* se mueve como «sin embargo»: *Το καλοκαίρι όμως…*. *αλλά* no podría ir ahí: va al principio."),
        cz(0, "Completá con el pasado de *έχω* (él).", "Αν και ___ πολλή δουλειά, ήρθε στο πάρτι.", "είχε",
           note="«Aunque tenía mucho trabajo»: un hecho del pasado: *είχε*. Sin *να* y sin subjuntivo."),
        tr(0, "Aunque llovía, salimos.", "Αν και έβρεχε, βγήκαμε.",
           ["Παρότι έβρεχε, βγήκαμε.", "Βγήκαμε, παρότι έβρεχε.", "Παρόλο που έβρεχε, βγήκαμε.", "Βγήκαμε, αν και έβρεχε.", "Βγήκαμε, παρόλο που έβρεχε.",
            "Αν και έβρεχε, βγήκαμε έξω.", "Παρόλο που έβρεχε, βγήκαμε έξω.", "Βγήκαμε έξω, αν και έβρεχε.", "Βγήκαμε έξω, παρόλο που έβρεχε."],
           "*Αν και* o *παρόλο που* + el imperfecto *έβρεχε* (llovía) y el aoristo *βγήκαμε* (salimos): el mismo contraste que en castellano."),
        tr(0, "Nikos trabaja, mientras que Yorgos estudia.", "Ο Νίκος δουλεύει, ενώ ο Γιώργος διαβάζει.",
           ["Ο Νίκος δουλεύει, ενώ ο Γιώργος σπουδάζει."],
           "«Mientras que» es *ενώ* solo. *σπουδάζει* si es una carrera; *διαβάζει* si está con los libros."),
        tr(0, "El hotel, sin embargo, no tenía agua.", "Το ξενοδοχείο όμως δεν είχε νερό.",
           ["Ωστόσο, το ξενοδοχείο δεν είχε νερό.", "Το ξενοδοχείο, ωστόσο, δεν είχε νερό.", "Το ξενοδοχείο, όμως, δεν είχε νερό.", "Όμως το ξενοδοχείο δεν είχε νερό.", "Όμως, το ξενοδοχείο δεν είχε νερό."],
           "«Sin embargo» es *όμως*, que va después del primer grupo (*το ξενοδοχείο*) o adelante. *αλλά* no se mueve así."),
        ty(0, UNI + " Empezá con «Παρόλο που».", "Ο Πέτρος είναι πλούσιος. Δεν ξοδεύει πολλά.",
           "Παρόλο που ο Πέτρος είναι πλούσιος, δεν ξοδεύει πολλά.",
           ["Παρόλο που είναι πλούσιος, ο Πέτρος δεν ξοδεύει πολλά.", "Παρόλο που ο Πέτρος είναι πλούσιος, δεν ξοδεύει πολλά χρήματα."],
           "*Παρόλο που* + el hecho (*είναι πλούσιος*), coma, y lo que pasa a pesar de eso. El verbo no cambia."),
        fx(0, "Αν και να είναι ακριβό, το αγοράζω.", "να είναι", "είναι", "conector",
           "Después de *αν και* no va *να*: *αν και είναι ακριβό*. Es el subjuntivo del castellano («aunque sea») el que tienta."),
        di(0, "Παρόλο που ήταν κουρασμένη, ήρθε στη συνάντηση.",
           note="*παρόλο* junto y *που* sin acento; *κουρασμένη* con η al final; *συνάντηση* con η."),
        # parte 1 — salvo que, siempre que (18-33)
        ch(1, "¿Qué significa?", "Θα πάμε στην παραλία, εκτός αν βρέξει.", "Vamos a ir a la playa, salvo que llueva.",
           ["Vamos a ir a la playa, salvo que llueva.", "Vamos a ir a la playa, aunque llueva.", "Vamos a ir a la playa porque llueve."],
           "*εκτός αν* es «salvo que»: si llueve, no vamos. «Aunque llueve» sería *αν και βρέχει*, y «porque», *επειδή*."),
        ch(1, "Elegí: «todos salvo Nikos».", "Ήρθαν όλοι ___ τον Νίκο.", "εκτός από",
           ["εκτός από", "εκτός αν", "παρόλο που"],
           "Con un sustantivo, *εκτός από* + acusativo. *εκτός αν* va con un verbo: «salvo que»."),
        ch(1, "«Siempre que» de condición («con tal de que»). Elegí.", "Μπορείς να πάρεις το αυτοκίνητο, ___ το φέρεις πίσω μέχρι το βράδυ.", "εφόσον",
           ["εφόσον", "παρόλο που", "για να"],
           "Una condición: *εφόσον*, y después el verbo como después de *αν* (*το φέρεις*). *παρόλο που* es «a pesar de que» y *για να*, «para»."),
        ch(1, "«Siempre que viene, trae vino» (= cada vez que). Elegí.", "___ έρχεται, φέρνει κρασί.", "Κάθε φορά που",
           ["Κάθε φορά που", "Εφόσον", "Εκτός αν"],
           "Este «siempre que» es repetición, «cada vez que»: *κάθε φορά που*. *Εφόσον* es el «siempre que» de la condición."),
        ch(1, "Elegí: «con la condición de que».", "Σου δίνουμε το δάνειο, με την ___ ότι θα πληρώνεις κάθε μήνα.", "προϋπόθεση",
           ["προϋπόθεση", "υπόσχεση", "δικαιολογία"],
           "*με την προϋπόθεση ότι*: «con la condición de que». *η υπόσχεση* es la promesa y *η δικαιολογία*, la excusa."),
        li(1, "εκτός αν", ["εκτός αν", "αν και", "εφόσον"],
           "*εκτός αν*: «salvo que». Suena parecido a *αν και* («aunque»), pero dice lo contrario: con *εκτός αν*, si pasa, se cancela."),
        cz(1, "Completá con «salvo que» (dos palabras).", "Θα σε περιμένω στο λιμάνι, ___ αργήσει το πλοίο.", "εκτός αν",
           ["εκτός κι αν"],
           "*εκτός αν* + el tema del aoristo (*αργήσει*), como después de *αν*. Hablando se oye también *εκτός κι αν*."),
        cz(1, "Completá con *βρέχει* (una vez, mañana).", "Αύριο θα πάμε στο βουνό, εκτός αν ___.", "βρέξει",
           note="Después de *εκτός αν* va lo mismo que después de *αν*: el tema del aoristo para una vez, *βρέξει*. Sin *να* y sin *θα*."),
        cz(1, "Completá con «siempre que» (con tal de que).", "Μπορείτε να μπείτε στο μουσείο, ___ έχετε εισιτήριο.", "εφόσον",
           ["αρκεί να", "φτάνει να", "με την προϋπόθεση ότι"], note="Una condición formal: *εφόσον*. «Cada vez que» sería *κάθε φορά που*, y acá no se trata de repetir."),
        cz(1, "Completá: «con la condición de que».", "Θα σε βοηθήσω, με την ___ ότι θα με βοηθήσεις κι εσύ.", "προϋπόθεση",
           note="*η προϋπόθεση*, con *ϋ*: *προ* + *υπό* + *θέση*, como «presuposición». Detrás va *ότι* y el verbo con *θα*."),
        tr(1, "Vamos a salir, salvo que llueva.", "Θα βγούμε, εκτός αν βρέξει.",
           ["Θα βγούμε, εκτός κι αν βρέξει.", "Εκτός αν βρέξει, θα βγούμε.", "Θα βγούμε έξω, εκτός αν βρέξει.", "Θα βγούμε έξω, εκτός κι αν βρέξει."],
           "«Salvo que llueva» es *εκτός αν βρέξει*: el castellano pide subjuntivo; el griego, el mismo tema que después de *αν*."),
        tr(1, "Vinieron todos salvo María.", "Ήρθαν όλοι εκτός από τη Μαρία.",
           ["Ήρθαν όλοι, εκτός από τη Μαρία.", "Όλοι ήρθαν εκτός από τη Μαρία.", "Όλοι ήρθαν, εκτός από τη Μαρία."],
           "Con un nombre, *εκτός από* + acusativo: *από τη Μαρία*. Sin *αν*: no hay verbo detrás."),
        tr(1, "Dado que no querés, no vamos a ir.", "Εφόσον δεν θέλεις, δεν θα πάμε.",
           ["Δεν θα πάμε, εφόσον δεν θέλεις.", "Εφόσον δεν θέλεις, δεν πάμε.", "Αφού δεν θέλεις, δεν θα πάμε."],
           "*εφόσον* también es «dado que», una causa que los dos ya saben. *αφού* (semana 27) dice lo mismo en la charla."),
        ty(1, UNI + " Usá «με την προϋπόθεση ότι».", "Η τράπεζα σού δίνει το δάνειο. Θα πληρώνεις κάθε μήνα.",
           "Η τράπεζα σού δίνει το δάνειο με την προϋπόθεση ότι θα πληρώνεις κάθε μήνα.",
           ["Η τράπεζα σού δίνει το δάνειο, με την προϋπόθεση ότι θα πληρώνεις κάθε μήνα.",
            "Η τράπεζα σου δίνει το δάνειο με την προϋπόθεση ότι θα πληρώνεις κάθε μήνα.",
            "Η τράπεζα σου δίνει το δάνειο, με την προϋπόθεση ότι θα πληρώνεις κάθε μήνα."],
           "La condición formal: *με την προϋπόθεση ότι* + el verbo entero, acá con *θα πληρώνεις* (todos los meses: presente)."),
        fx(1, "Θα πάμε στη θάλασσα, εκτός αν θα βρέξει.", "θα", None, "conector",
           "Después de *εκτός αν* no va *θα*, igual que después del *αν* de condición: *εκτός αν βρέξει*."),
        di(1, "Μπορείτε να μπείτε, εφόσον έχετε εισιτήριο.",
           note="*εφόσον* con ε, φ y ο; *μπείτε* con ει; *εισιτήριο* con ει, ι, η, ι."),
        # parte 2 — para que, tan… que, por lo tanto (34-50)
        ch(2, "¿Qué significa?", "Σου το λέω για να το ξέρεις.", "Te lo digo para que lo sepas.",
           ["Te lo digo para que lo sepas.", "Te lo digo porque lo sabés.", "Te lo digo aunque lo sabés."],
           "*για να* es «para» y «para que»: el griego no separa los dos. «Porque» sería *γιατί* y «aunque», *αν και*."),
        ch(2, "Elegí: «Vine para verte».", "Ήρθα ___ σε δω.", "για να",
           ["για να", "για", "ώστε"],
           "«Para» + verbo es *για να*: el *να* no se cae, porque el griego no tiene infinitivo. *για* solo va con sustantivos."),
        ch(2, "Elegí: «tan cansado que…».", "Ήταν τόσο κουρασμένος ___ κοιμήθηκε στον καναπέ.", "ώστε",
           ["ώστε", "ότι", "για να"],
           "El «que» del resultado es *ώστε* (o *που*). *ότι* es el de lo que se dice o se sabe, y *για να* es «para»."),
        ch(2, "Elegí: «cuanto más…, mejor…».", "___ περισσότερο διαβάζεις, τόσο καλύτερα γράφεις.", "Όσο",
           ["Όσο", "Ενώ", "Αν και"],
           "*Όσο … τόσο*: «cuanto más…, más…». El «mientras más» rioplatense tienta *Ενώ*, pero *ενώ* es tiempo o contraste."),
        ch(2, "Elegí el que saca una conclusión («por lo tanto»).", "Δεν έχει ρεύμα, ___ δεν λειτουργεί το πλυντήριο.", "άρα",
           ["άρα", "δηλαδή", "αν και"],
           "Una conclusión: *άρα*. *δηλαδή* dice lo mismo con otras palabras, y *αν και* es «aunque»."),
        ch(2, "Elegí: «es decir».", "Θα έρθω σε δύο μέρες, ___ την Πέμπτη.", "δηλαδή",
           ["δηλαδή", "άρα", "ώστε"],
           "«En dos días» y «el jueves» son lo mismo: *δηλαδή* explica. *άρα* sacaría una conclusión y *ώστε* un resultado."),
        li(2, "για να μην", ["για να μην", "ώστε να", "όσο πιο"],
           "*για να μην*: «para no», «para que no». La negación del *να* es *μην*, también detrás de *για*."),
        cz(2, "Completá con «para» (dos palabras).", "Πήγα στον φούρνο ___ αγοράσω ψωμί.", "για να",
           note="«Para» + verbo: *για να* + el tema del aoristo (*αγοράσω*). Sin *να*, el verbo queda colgado."),
        cz(2, "Completá con *ακούω* (ellos, una vez).", "Μίλα δυνατά, ώστε να σε ___ όλοι.", "ακούσουν",
           note="*ώστε να* va como cualquier *να*: tema del aoristo, *ακούσουν* (de *άκουσα*). El sujeto es *όλοι*: tercera del plural."),
        cz(2, "Completá: «Cuanto antes salgamos, mejor».", "Όσο πιο νωρίς φύγουμε, τόσο ___.", "καλύτερα",
           ["πιο καλά"],
           "*Όσο … τόσο* con un comparativo en cada mitad: *πιο νωρίς … καλύτερα*. «Mejor» como adverbio es *καλύτερα*."),
        cz(2, "Completá con «es decir».", "Ο Επίκουρος ζητούσε την αταραξία, ___ μια ψυχή χωρίς φόβο.", "δηλαδή",
           ["με άλλα λόγια"], note="*δηλαδή* explica una palabra difícil con otras más simples. Es pariente de *δηλώνω*: «dicho claro»."),
        tr(2, "Cerré la canilla para no derrochar agua.", "Έκλεισα τη βρύση για να μη σπαταλήσω νερό.",
           ["Έκλεισα τη βρύση για να μη σπαταλήσω το νερό.", "Έκλεισα τη βρύση για να μη σπαταλάω νερό.",
            "Έκλεισα τη βρύση για να μη σπαταλάω το νερό."],
           "«Para no» + infinitivo es *για να μη(ν)* + el verbo con persona: *σπαταλήσω* (yo). Delante de σ la ν puede caer."),
        tr(2, "Cuanto más trabaja, más gana.", "Όσο περισσότερο δουλεύει, τόσο περισσότερα κερδίζει.",
           ["Όσο πιο πολύ δουλεύει, τόσο πιο πολλά κερδίζει.", "Όσο περισσότερο δουλεύει, τόσο πιο πολλά κερδίζει.",
            "Όσο πιο πολύ δουλεύει, τόσο περισσότερα κερδίζει.", "Όσο περισσότερο δουλεύει, τόσο περισσότερο κερδίζει.",
            "Όσο πιο πολύ δουλεύει, τόσο περισσότερο κερδίζει.", "Όσο πιο πολύ δουλεύει, τόσο πιο πολύ κερδίζει.",
            "Όσο περισσότερο δουλεύει, τόσο πιο πολύ κερδίζει."],
           "«Cuanto más…, más…»: *Όσο περισσότερο … τόσο περισσότερα*. No es *ενώ*, aunque en Buenos Aires digamos «mientras más»."),
        tr(2, "No hay agua, por lo tanto no podemos quedarnos.", "Δεν υπάρχει νερό, άρα δεν μπορούμε να μείνουμε.",
           ["Δεν υπάρχει νερό, επομένως δεν μπορούμε να μείνουμε.", "Δεν υπάρχει νερό, οπότε δεν μπορούμε να μείνουμε.", "Δεν έχει νερό, επομένως δεν μπορούμε να μείνουμε.", "Δεν έχει νερό, οπότε δεν μπορούμε να μείνουμε.", "Δεν έχει νερό, άρα δεν μπορούμε να μείνουμε.", "Δεν υπάρχει νερό, άρα δεν μπορούμε να μείνουμε εδώ.",
            "Δεν έχει νερό, άρα δεν μπορούμε να μείνουμε εδώ."],
           "La conclusión va con *άρα*. «Quedarnos» es *να μείνουμε*: con *μπορώ* va *να*, como siempre."),
        ty(2, UNI + " Usá «τόση … ώστε».", "Έκανε πολλή ζέστη. Έκλεισαν τα σχολεία.",
           "Έκανε τόση ζέστη ώστε έκλεισαν τα σχολεία.",
           ["Έκανε τόση ζέστη, ώστε έκλεισαν τα σχολεία.", "Έκανε τόση ζέστη που έκλεισαν τα σχολεία.", "Έκανε τόση ζέστη, που έκλεισαν τα σχολεία."],
           "*τόση*, femenino, porque *η ζέστη* es femenino; *πολλή* se vuelve *τόση*. Después, *ώστε* + lo que resultó."),
        fx(2, "Ήταν τόσο κουρασμένη ότι δεν μπορούσε να περπατήσει.", "ότι", "ώστε", "conector",
           "«Tan… que» no es *τόσο… ότι*: *ότι* es el «que» de lo dicho o sabido. El resultado va con *ώστε* (o *που*).",
           ["Ήταν τόσο κουρασμένη που δεν μπορούσε να περπατήσει."]),
        di(2, "Πρέπει να μειώσουμε τα σκουπίδια για να προστατέψουμε το περιβάλλον.",
           note="*μειώσουμε* con ει y ω; *σκουπίδια* con ου; *προστατέψουμε* con ψ; *περιβάλλον* con dos λ."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "___ πάρει ταξί, πήγε με τα πόδια.", "Αντί να", ["Αντί να", "Αντί για", "Εκτός από"], "Sigue un verbo, *πάρει* → *αντί να*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Ήπια νερό ___ κρασί.", "αντί για", ["αντί για", "αντί να", "προκειμένου να"], "Sigue una cosa → *αντί για*.")),
        bl(8, cz(2, "Completá.", "Έμεινε στο σπίτι ___ να έρθει μαζί μας. (en vez de)", "αντί", note="*Αντί να* + verbo: en vez de venir.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Έκλεισαν τον δρόμο ___ γίνουν έργα.", "προκειμένου να", ["προκειμένου να", "αντί για", "παρόλο που"], "Es la finalidad, en lengua de diario → *προκειμένου να*.")),
        bl(8, cz(2, "Completá.", "Θέλω ψάρι αντί ___ κρέας.", "για", note="Una cosa en lugar de otra → *αντί για*.")),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Στωικοί και Επικούρειοι",
            "tema": "filosofía",
            "grammar": "los conectores: παρόλο που, ενώ, όμως, δηλαδή, άρα, εφόσον, ώστε",
            "text": (
                "Γύρω στο 300 π.Χ. η Αθήνα δεν ήταν πια η μεγάλη πόλη του Περικλή. Οι Μακεδόνες κυβερνούσαν τον ελληνικό κόσμο, "
                "και οι Αθηναίοι δεν αποφάσιζαν μόνοι τους για τον πόλεμο και την ειρήνη. Παρόλο που η πόλη είχε χάσει τη δύναμή της, "
                "έμεινε η πρωτεύουσα της φιλοσοφίας. Τότε άνοιξαν εκεί δύο νέες σχολές, που ρωτούσαν το ίδιο πράγμα: πώς ζει κανείς "
                "ευτυχισμένος σε έναν κόσμο που δεν τον ελέγχει;"
                "\n\n"
                "Ο Ζήνων ήρθε από το Κίτιο της Κύπρου και μιλούσε στους μαθητές του στην Ποικίλη Στοά, μια στοά με ζωγραφιές στην αγορά. "
                "Γι' αυτό τους έλεγαν «στωικούς». Για τους στωικούς ο κόσμος έχει λογική και ο καθένας έχει τη μοίρα του. "
                "Δεν μπορούμε να την αλλάξουμε, άρα πρέπει να την αποδεχτούμε και να ζούμε με αρετή."
                "\n\n"
                "Ο Επίκουρος, όμως, αγόρασε ένα σπίτι με κήπο και ζούσε εκεί με τους φίλους του. Στον Κήπο έμπαιναν και γυναίκες και δούλοι, "
                "κάτι πολύ σπάνιο για την εποχή. Για τον Επίκουρο ο σκοπός της ζωής είναι η ηδονή. Δεν εννοούσε τα μεγάλα τραπέζια: "
                "στην «Επιστολή προς Μενοικέα» γράφει ότι ηδονή είναι να μην πονάει το σώμα και να μην ταράζεται η ψυχή, δηλαδή η αταραξία. "
                "Ψωμί και νερό, γράφει, δίνουν τη μεγαλύτερη ηδονή, εφόσον πεινάς και διψάς. Και ο θάνατος δεν είναι τίποτα για εμάς: "
                "όσο ζούμε, δεν είναι εδώ, και όταν έρθει, δεν είμαστε εμείς."
                "\n\n"
                "Πάνω από τρεις αιώνες αργότερα, ο Επίκτητος, ένας στωικός που γεννήθηκε δούλος, δίδασκε ότι κάποια πράγματα "
                "εξαρτώνται από εμάς και άλλα όχι. Η γνώμη μας και η επιθυμία μας εξαρτώνται από εμάς. Το σώμα, τα χρήματα και η δόξα όχι. "
                "Δεν μας ταράζουν τα πράγματα, έλεγε, αλλά αυτό που σκεφτόμαστε για τα πράγματα."
                "\n\n"
                "Οι δύο σχολές διαφωνούσαν σε πολλά, ενώ ζητούσαν το ίδιο: μια ψυχή ήρεμη. Οι λέξεις τους έμειναν στις γλώσσες της Ευρώπης, "
                "αλλά άλλαξαν τόσο ώστε σήμερα «στωικός» είναι όποιος υπομένει χωρίς παράπονο, και «επικούρειος», άδικα, όποιος αγαπάει το καλό φαγητό."
            ),
            "gloss": {
                "π.χ": "antes de Cristo (προ Χριστού)",
                "περικλή": "Pericles",
                "μακεδόνες": "los macedonios",
                "ειρήνη": "la paz",
                "πρωτεύουσα": "la capital",
                "σχολές": "escuelas (de filosofía)",
                "ζήνων": "Zenón",
                "ποικίλη": "Pintada (la Stoa Pintada)",
                "ζωγραφιές": "pinturas",
                "επίκουρος": "Epicuro",
                "δούλοι": "esclavos",
                "σπάνιο": "raro, poco común",
                "εννοούσε": "quería decir",
                "επιστολή": "carta",
                "μενοικέα": "Meneceo, un discípulo",
                "ταράζεται": "se altera, se perturba",
                "επίκτητος": "Epicteto",
                "δίδασκε": "enseñaba",
                "εξαρτώνται": "dependen",
                "ταράζουν": "perturban",
                "άδικα": "injustamente",
                "γύρω": "alrededor de (γύρω στο: hacia)",
                "έμπαιναν": "entraban",
                "εμάς": "nosotros (forma fuerte, después de preposición)",
                "ζητούσαν": "buscaban (imperfecto de ζητάω)",
            },
            "questions": [
                ["Πού μιλούσε ο Ζήνων στους μαθητές του;", ["Σε μια στοά στην αγορά", "Σε ένα σπίτι με κήπο", "Σε ένα δωμάτιο στην αγορά"], "Σε μια στοά στην αγορά"],
                ["Τι πρέπει να κάνουμε με τη μοίρα μας, σύμφωνα με τους στωικούς;", ["Να την αποδεχτούμε", "Να την αλλάξουμε", "Να μην τη σκεφτόμαστε"], "Να την αποδεχτούμε"],
                ["Τι εξαρτάται από εμάς, σύμφωνα με τον Επίκτητο;", ["Η γνώμη μας και η επιθυμία μας", "Το σώμα μας και η γνώμη μας", "Η δόξα μας και τα χρήματά μας"], "Η γνώμη μας και η επιθυμία μας"],
            ],
            "vf": [
                ["Στον Κήπο του Επίκουρου έμπαιναν και γυναίκες.", "σωστό"],
                ["Ο Επίκτητος ζούσε στην εποχή του Ζήνωνα.", "λάθος", "Πάνω από τρεις αιώνες αργότερα, ο Επίκτητος"],
                ["Ο Ζήνων έγραψε πολλά βιβλία για τη μοίρα.", "δεν αναφέρεται"],
                ["Ο Ζήνων και ο Επίκουρος ήταν φίλοι.", "δεν αναφέρεται"],
                ["Ο Επίκτητος διάβασε τα βιβλία του Επίκουρου.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los conectores: aunque, mientras que, sin embargo, es decir, por lo tanto, siempre que, de modo que",
                     "targets": ["παρόλο", "ενώ", "όμως", "δηλαδή", "άρα", "εφόσον", "ώστε"]},
        },
        {
            "emoji": "🏝️",
            "title": "Τουρισμός στα νησιά",
            "tema": "política",
            "grammar": "argumentar a favor y en contra: αν και, ενώ, εφόσον, τόσο… ώστε, όσο… τόσο, με την προϋπόθεση ότι",
            "text": (
                "Η Σαντορίνη έχει περίπου δεκαπέντε χιλιάδες κατοίκους. Κάθε χρόνο όμως έρχονται εκεί πάνω από δύο εκατομμύρια επισκέπτες, "
                "πολλοί με τα μεγάλα κρουαζιερόπλοια. Είναι καλό αυτό για το νησί; Ρωτήσαμε δύο ντόπιους."
                "\n\n"
                "Ο Κώστας έχει ένα μικρό ξενοδοχείο στην Οία. «Αν και πολλοί παραπονιούνται, ο τουρισμός μάς έδωσε ζωή. Όταν ήμουν παιδί, "
                "οι νέοι έφευγαν για την Αθήνα για να βρουν δουλειά. Τώρα μένουν εδώ, ενώ έρχονται και άλλοι από έξω για να δουλέψουν. "
                "Ο τουρισμός δεν είναι πρόβλημα, εφόσον τον οργανώνουμε σωστά.»"
                "\n\n"
                "Η Ελένη είναι δασκάλα και έχει άλλη γνώμη. «Το καλοκαίρι το νησί καταναλώνει τόσο νερό ώστε δεν φτάνει για όλους. "
                "Δεν έχουμε ποτάμια, άρα παίρνουμε νερό από τη θάλασσα, με αφαλάτωση, που θέλει πολλή ενέργεια. "
                "Τα σκουπίδια αυξάνονται κάθε χρόνο, ενώ η ανακύκλωση είναι ακόμα λίγη. Και τα σπίτια; Οι ντόπιοι δεν βρίσκουν σπίτι να νοικιάσουν, "
                "γιατί πολλοί ιδιοκτήτες τα δίνουν στους τουρίστες, που πληρώνουν περισσότερα.»"
                "\n\n"
                "Το κράτος ψάχνει λύσεις. Από το 2025, όσοι φτάνουν με κρουαζιερόπλοιο στη Σαντορίνη και στη Μύκονο πληρώνουν είκοσι ευρώ "
                "τους καλοκαιρινούς μήνες. Κάποιοι λένε ότι είναι λίγα, δηλαδή ότι δεν θα αλλάξουν τίποτα. Άλλοι λένε ότι είναι μια αρχή."
                "\n\n"
                "Ο Κώστας και η Ελένη συμφωνούν σε ένα πράγμα: όσο περισσότεροι επισκέπτες έρχονται, τόσο πιο πολύ πρέπει να προστατεύουμε "
                "το νησί. «Θέλουμε τους επισκέπτες», λέει η Ελένη, «με την προϋπόθεση ότι θα σέβονται τον τόπο μας και τους ανθρώπους του.»"
            ),
            "gloss": {
                "σαντορίνη": "Santorini",
                "χιλιάδες": "miles",
                "κατοίκους": "habitantes",
                "εκατομμύρια": "millones",
                "κρουαζιερόπλοια": "cruceros (los barcos)",
                "κρουαζιερόπλοιο": "crucero (el barco)",
                "οία": "Ía, un pueblo de Santorini",
                "παραπονιούνται": "se quejan",
                "οργανώνουμε": "organizamos",
                "ποτάμια": "ríos",
                "αφαλάτωση": "desalinización (sacarle la sal al agua de mar)",
                "νοικιάσουν": "alquilar",
                "ιδιοκτήτες": "dueños",
                "μύκονο": "Míconos",
                "καλοκαιρινούς": "de verano",
                "σέβονται": "respetan",
                "τόπο": "el lugar, la tierra de uno",
            },
            "questions": [
                ["Γιατί ο Κώστας λέει ότι ο τουρισμός έδωσε ζωή στο νησί;", ["Γιατί οι νέοι βρίσκουν δουλειά εκεί", "Γιατί ήρθαν πολλοί νέοι από την Αθήνα", "Γιατί οι ντόπιοι νοικιάζουν τα σπίτια τους"], "Γιατί οι νέοι βρίσκουν δουλειά εκεί"],
                ["Από πού παίρνει νερό το νησί, σύμφωνα με την Ελένη;",
                 ["Από τη θάλασσα", "Από τα ποτάμια", "Από την Αθήνα"],
                 "Από τη θάλασσα"],
                ["Τι πληρώνουν από το 2025 όσοι φτάνουν το καλοκαίρι με κρουαζιερόπλοιο;", ["Είκοσι ευρώ", "Δύο ευρώ", "Δεκαπέντε ευρώ"], "Είκοσι ευρώ"],
            ],
            "vf": [
                ["Η Ελένη λέει ότι το καλοκαίρι το νερό δεν φτάνει για όλους.", "σωστό"],
                ["Ο Κώστας πιστεύει ότι ο τουρισμός είναι μόνο πρόβλημα.", "λάθος", "Ο τουρισμός δεν είναι πρόβλημα, εφόσον τον οργανώνουμε σωστά."],
                ["Η Ελένη έχει δύο παιδιά που δουλεύουν στον τουρισμό.", "δεν αναφέρεται"],
                ["Παλιά οι νέοι έφευγαν από το νησί για να δουλέψουν.", "σωστό"],
                ["Στη Σαντορίνη έρχονται λιγότεροι από ένα εκατομμύριο επισκέπτες.", "λάθος", "πάνω από δύο εκατομμύρια επισκέπτες"],
            ],
            "hunt": {"label": "Tocá los conectores: sin embargo, aunque, mientras que, siempre que, tan… que, por lo tanto, es decir, cuanto más",
                     "targets": ["όμως", "ενώ", "εφόσον", "ώστε", "άρα", "δηλαδή", "όσο", "τόσο"]},
        },
    ],
}
