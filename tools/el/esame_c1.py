# -*- coding: utf-8 -*-
"""Gramática y léxico del examen C1 de griego (semana 52), en tres versiones.
Lo demás del examen está en docs/lang/el/esame_data.js.  Igual que
tools/de/esame_c1.py: van al curso pero a ninguna semana, y el build controla
que lo que se escribe esté enseñado o a la vista.
"""
HUECO = "Completá con una sola palabra, o con el verbo entre paréntesis en la forma que va."
OTRA = "Decí lo mismo de otra manera: escribí solo lo que falta en el hueco."
FORMA = "Formá la palabra que va a partir de la que está entre paréntesis."
ELEGIR = "Elegí la palabra que va."

T1 = "Κείμενο 1: Ο κήπος του σχολείου"
T2 = "Κείμενο 2: Η καινούρια γειτόνισσα"
T3 = "Κείμενο 3: Σε τι χρησιμεύει ένας χάρτης;"


def c(ver, text, stem, answer, note, *accept):
    return dict(type="cloze", prova="strutture", ver=ver, text=text, prompt=HUECO, stem=stem, answer=answer, accept=[answer] + list(accept), note=note)


def t(ver, stem, answer, note, *accept):
    return dict(type="typed", prova="strutture", ver=ver, prompt=OTRA, stem=stem, answer=answer, accept=[answer] + list(accept), note=note)


def f(ver, stem, answer, note, *accept):
    return dict(type="cloze", prova="lessico", ver=ver, prompt=FORMA, stem=stem, answer=answer, accept=[answer] + list(accept), note=note)


def e(ver, stem, options, note, prompt=ELEGIR):
    """La primera opción es la buena; la app las mezcla."""
    return dict(type="choice", prova="lessico", ver=ver, prompt=prompt, stem=stem, answer=options[0], options=options, note=note)


EXAMEN = [
    # ------------------------------------------------------------ versión A
    c("A", T1, "Πέρσι ___ (φυτεύω, sin decir quién) ένας κήπος στην αυλή του σχολείου.", "φυτεύτηκε",
      "«Se plantó un jardín»: pasó una vez y no se dice quién. El tema de *φύτεψα* con *-τηκε*: *φυτεύτηκε*."),
    c("A", T1, "Η ιδέα ήταν μιας δασκάλας, της ___ ο πατέρας ήταν αγρότης.", "οποίας",
      "«Cuyo padre» se dice «de la cual el padre»: *της οποίας*, porque habla de *η δασκάλα*."),
    c("A", T1, "Στην αρχή ο διευθυντής δίσταζε, ___ φοβόταν τα έξοδα.", "επειδή",
      "Lo que sigue es el motivo: *επειδή, γιατί, διότι*. También sirven *καθώς* y *αφού*.", "γιατί", "διότι", "καθώς", "αφού"),
    c("A", T1, "Παρά ___ ζέστη του Ιουλίου, οι ντομάτες μεγάλωσαν.", "τη",
      "*Παρά* con el sentido de «a pesar de» lleva acusativo: *παρά τη ζέστη*.", "την"),
    c("A", T1, "Αν δεν ___ (βοηθάω) οι γονείς, θα είχαμε σταματήσει.", "είχαν βοηθήσει",
      "«Si no hubieran ayudado»: ya pasó y no se puede cambiar, *αν* + *είχαν* + la forma fija *βοηθήσει*.", "βοηθούσαν"),
    c("A", T1, "Όσο περισσότερο δουλεύουν τα παιδιά, ___ πιο περήφανα είναι.", "τόσο", "«Cuanto más…, más…»: *όσο … τόσο*."),
    c("A", T1, "Τα λαχανικά δεν πουλιούνται, ___ μοιράζονται στη γειτονιά.", "αλλά",
      "El griego no separa «pero» de «sino»: para los dos, *αλλά*.", "μα"),
    c("A", T1, "Ό,τι κι ___ φυτέψουν, κάποιος θα το φάει.", "αν", "«Planten lo que planten»: *ό,τι κι αν* + la forma de una vez."),
    c("A", T1, "Μόλις ___ (τελειώνω) το μάθημα, όλοι τρέχουν στον κήπο.", "τελειώσει",
      "Primero termina, después corren: la forma de una vez, *τελειώσει*. Como pasa todos los días, *τελειώνει* también vale.", "τελειώνει"),
    c("A", T1, "Μακάρι να ___ (έχω) κι εμείς τέτοιον κήπο όταν ήμασταν μικροί!", "είχαμε",
      "Un deseo sobre algo que ya no puede ser va en pasado: *μακάρι να είχαμε*."),
    t("A", "Χτίζουν ένα καινούριο σχολείο. → ___ ένα καινούριο σχολείο.", "Χτίζεται",
      "Sin decir quién, el verbo cambia de terminación: *χτίζουν* → *χτίζεται*, «se construye»."),
    t("A", "Πρέπει να πληρώσεις το πρόστιμο ως την Παρασκευή. → Το πρόστιμο πρέπει να ___ ως την Παρασκευή.", "πληρωθεί",
      "«Tiene que ser pagada»: después de *να*, el tema con *-θεί*: *να πληρωθεί*."),
    t("A", "Έβρεχε πολύ και ο αγώνας αναβλήθηκε. → ___ της δυνατής βροχής, ο αγώνας αναβλήθηκε.", "Λόγω",
      "«Debido a»: *λόγω* o *εξαιτίας*, con genitivo: *της βροχής*.", "Εξαιτίας"),
    t("A", "«Θα έρθω αύριο», είπε η Μαρία. → Η Μαρία είπε ότι θα ερχόταν την ___ μέρα.", "επόμενη",
      "Contado después, «mañana» es «al día siguiente»: *την επόμενη μέρα*.", "άλλη"),
    t("A", "Ήταν άρρωστος, αλλά πήγε στη δουλειά. → ___ ήταν άρρωστος, πήγε στη δουλειά.", "Παρόλο που",
      "«Aunque», de algo que es cierto: *παρόλο που* o *αν και*. *Ακόμα κι αν* sería «aunque estuviera».", "Αν και", "Παρότι", "Μολονότι"),
    t("A", "Οι τιμές μειώθηκαν και όλοι χάρηκαν. → Η ___ των τιμών άρεσε σε όλους.", "μείωση",
      "De contar la acción a nombrarla: *μειώνω* → *η μείωση*, y lo que baja va en genitivo."),
    t("A", "Κλείδωσαν την πόρτα και δεν ανοίγει. → Η πόρτα είναι ___.", "κλειδωμένη",
      "Cómo quedó: el participio en *-μένος*, que concuerda con *η πόρτα*."),
    t("A", "Την ώρα που έβγαινε, έσβησε το φως. → ___, έσβησε το φως.", "Βγαίνοντας",
      "«Saliendo»: *-οντας* sobre el presente, y no cambia con la persona."),
    t("A", "Κρίμα που δεν ήρθες. → Μακάρι να ___ έρθει!", "είχες", "«Ojalá hubieras venido»: *μακάρι να είχες έρθει*."),
    t("A", "Μάλλον έχασε το τρένο. → Θα πρέπει να ___ το τρένο.", "έχασε",
      "«Debe de haber perdido el tren»: *θα πρέπει να* + el pasado.", "έχει χάσει"),
    f("A", "Η ___ (αποφασίζω) δεν ήταν εύκολη.", "απόφαση", "De los verbos en *-ζω*, el sustantivo suele ir en *-ση*: *η απόφαση*."),
    f("A", "Αυτό είναι ___ (δυνατός: que no puede ser).", "αδύνατο", "La *α-* de adelante niega, como en «amoral»: *αδύνατο*. El acento se corre."),
    f("A", "Αυτή η δουλειά θέλει ___ (υπεύθυνος).", "υπευθυνότητα", "*-ότητα* es nuestro «-idad»: *η υπευθυνότητα*, la responsabilidad."),
    f("A", "Η Μαρία είναι γνωστή ___ (τραγουδάω: la persona).", "τραγουδίστρια", "La mujer que lo hace: *-τρια*. El hombre, *τραγουδιστής*."),
    f("A", "Έκανα λάθη και πρέπει να ___ (γράφω: otra vez, yo) το γράμμα.", "ξαναγράψω", "*Ξανα-* es nuestro «re-»; después de *πρέπει να*, la forma de una vez: *ξαναγράψω*."),
    f("A", "Η ___ (λύνω) ήταν πολύ απλή.", "λύση", "*λύνω* → *η λύση*, la solución."),
    e("A", "Πρέπει να ___ μια απόφαση ως αύριο.", ["πάρουμε", "κάνουμε", "βάλουμε"], "Igual que en castellano, una decisión se toma: *παίρνω μια απόφαση*."),
    e("A", "Θα ήθελα να σας ___ μια ερώτηση.", ["κάνω", "βάλω", "πάρω"], "«Hacer una pregunta»: *κάνω μια ερώτηση*. En un texto formal, *θέτω*."),
    e("A", "Κανείς δεν έδωσε ___ στα λόγια του.", ["σημασία", "σημείο", "σήμα"], "«Prestar atención» es *δίνω σημασία*. *Σημείο* es un punto, y *σήμα*, una señal."),
    e("A", "Ο νόμος μπαίνει σε ___ τον Ιανουάριο.", ["ισχύ", "δύναμη", "δράση"], "«Entrar en vigencia»: *μπαίνει σε ισχύ*. *Δύναμη* es fuerza física, y *δράση*, acción."),
    e("A", "(Quedo a su disposición.) Παραμένω στη ___ σας.", ["διάθεσή", "διάταξή", "διάλεξή"], "La fórmula de las cartas: *στη διάθεσή σας*. *Διάταξη* es un artículo de una ley, y *διάλεξη*, una conferencia."),
    e("A", "(en realidad) Λέει ότι δουλεύει. Στην ___, κοιμάται.", ["πραγματικότητα", "πράξη", "περίπτωση"],
      "*Στην πραγματικότητα* corrige lo que parecía. *Στην πράξη* es «en la práctica»."),

    # ------------------------------------------------------------ versión B
    c("B", T2, "Το φθινόπωρο ___ (μετακομίζω) πάνω από μας μια ηλικιωμένη κυρία.", "μετακόμισε",
      "Pasó una vez: *μετακόμισε*. De *-ίζω* sale *-ισα*."),
    c("B", T2, "Από την πρώτη μέρα παραπονιόταν ___ τον θόρυβο.", "για", "«Quejarse de» es *παραπονιέμαι για*, con acusativo."),
    c("B", T2, "Εμείς όμως λείπαμε όλη μέρα, ___ δουλεύαμε και οι δύο.", "γιατί",
      "Explica por qué no estaban: *γιατί, επειδή, διότι, αφού*.", "επειδή", "διότι", "αφού", "καθώς"),
    c("B", T2, "Ένα βράδυ χτύπησε την πόρτα και ρώτησε ___ ακούγαμε κι εμείς κάτι.", "αν",
      "Una pregunta de sí o no, contada: *αν*. *Ότι* cuenta afirmaciones.", "εάν", "μήπως"),
    c("B", T2, "Ήταν σαν να μην ___ (κοιμάμαι) για μέρες.", "είχε κοιμηθεί",
      "«Como si no hubiera dormido»: *σαν να* + *είχε* + la forma fija *κοιμηθεί*."),
    c("B", T2, "Της είπα να περάσει μέσα, πράγμα ___ ξάφνιασε κι εμένα.", "που",
      "«Cosa que me sorprendió»: *πράγμα που* retoma toda la frase de antes."),
    c("B", T2, "Ενώ ___ (πίνω, nosotras) τσάι, ο θόρυβος άρχισε πάλι.", "πίναμε",
      "Estaban en eso cuando empezó: *ενώ* + el pasado que dura, *πίναμε*."),
    c("B", T2, "Ερχόταν από τον τοίχο, πίσω από ___ οποίο υπήρχε κάποτε ασανσέρ.", "τον",
      "*Πίσω από* lleva acusativo, y habla de *ο τοίχος*: *από τον οποίο*."),
    c("B", T2, "Ο διαχειριστής, ___ οποίο τα είπαμε την άλλη μέρα, έβαλε τα γέλια.", "στον",
      "Se lo dijimos **a él**: *σε* + *τον οποίο* = *στον οποίο*."),
    c("B", T2, "Από τότε μας χαιρετάει, ___ που ακόμα παραπονιέται.", "παρόλο",
      "«Aunque todavía se queja»: *παρόλο που*. *Αν και* iría sin *που*.", "παρ' όλο"),
    t("B", "Ανακαίνισαν το δημαρχείο. → Το δημαρχείο ___.", "ανακαινίστηκε",
      "«Fue renovado», una vez: *ανακαίνισα* → *ανακαινίστηκε*."),
    t("B", "Δεν επιτρέπεται να παρκάρετε εδώ. → ___ να παρκάρετε εδώ.", "Απαγορεύεται", "El cartel de siempre: *απαγορεύεται*, «está prohibido»."),
    t("B", "Χάρη στη βοήθειά της τελειώσαμε. → Τελειώσαμε ___ μας βοήθησε.", "επειδή",
      "Antes de un sustantivo, *χάρη σε*; antes de un verbo, *επειδή* o *γιατί*.", "γιατί", "διότι", "αφού"),
    t("B", "Δεν με ρώτησες, γι' αυτό δεν σου το είπα. → Αν με ___ ρωτήσει, θα σου το είχα πει.", "είχες",
      "«Si me hubieras preguntado»: *αν* + *είχες* + *ρωτήσει*."),
    t("B", "Ο κόσμος λέει ότι είναι πολύ πλούσιος. → ___ ότι είναι πολύ πλούσιος.", "Λέγεται",
      "«Se dice que»: *λέγεται ότι*. Es la forma con que un diario no se hace cargo."),
    t("B", "Ξέρω τη Μαρία από παιδί. → Τη Μαρία ___ ξέρω από παιδί.", "την",
      "Si «a María» pasa adelante, hay que repetirla antes del verbo, como acá: «a María **la** conozco»."),
    t("B", "Έφυγε και δεν χαιρέτησε. → Έφυγε χωρίς ___ χαιρετήσει.", "να", "«Sin saludar»: el griego no tiene infinitivo, va *χωρίς να* + verbo."),
    t("B", "Όποιος θέλει, μπορεί να έρθει. → ___ όσοι θέλουν μπορούν να έρθουν.", "Όλοι",
      "«Todos los que quieran»: *όλοι όσοι*, en plural. *Όποιος* es uno cualquiera."),
    t("B", "Διάβασε πρώτα και μετά απάντησε. → Διάβασε ___ απαντήσεις.", "πριν",
      "«Leé antes de contestar»: *πριν* + la forma de una vez. *Προτού* es más formal.", "προτού", "πριν να"),
    t("B", "Είναι τόσο ακριβό, που δεν μπορώ να το αγοράσω. → Είναι πολύ ακριβό ___ να το αγοράσω.", "για",
      "«Demasiado caro como para comprarlo»: *πολύ … για να*."),
    f("B", "Η ___ (προετοιμάζω) κράτησε έναν μήνα.", "προετοιμασία", "De los verbos en *-άζω* sale muchas veces *-ασία*: *η προετοιμασία*."),
    f("B", "Ο δάσκαλός μου ήταν πάντα ___ (υπομονή: que tiene paciencia).", "υπομονετικός", "*-τικός* hace el adjetivo: *υπομονετικός*, paciente."),
    f("B", "Το Σύνταγμα προστατεύει την ___ (ελεύθερος) του Τύπου.", "ελευθερία", "*-ία* sobre el adjetivo: *η ελευθερία*. El acento se corre."),
    f("B", "Τον χειμώνα ο δρόμος είναι ___ (κίνδυνος: que trae peligro).", "επικίνδυνος", "*επι-* + *κίνδυνος*: *επικίνδυνος*, peligroso."),
    f("B", "Αυτό το εργαλείο είναι ___ (χρήσιμος: que no sirve).", "άχρηστο", "La *α-* niega, y la terminación cambia: *χρήσιμο* → *άχρηστο*."),
    f("B", "Μετά την ___ (άρρωστος) έπρεπε να ξεκουραστεί.", "αρρώστια", "*άρρωστος* → *η αρρώστια*. *Ασθένεια*, la palabra de los médicos, no sale de ahí."),
    e("B", "Η εταιρεία μάς ___ μια καλή προσφορά.", ["έκανε", "έβαλε", "πήρε"], "«Hacer una oferta»: *κάνω μια προσφορά*."),
    e("B", "Δεν παίζει ___ αν βρέξει.", ["ρόλο", "χαρτί", "παιχνίδι"], "«No importa»: *δεν παίζει ρόλο*, no juega ningún papel."),
    e("B", "Πρέπει να ___ υπόψη και τους άλλους.", ["λάβουμε", "κρατήσουμε", "βάλουμε"], "«Tener en cuenta» es *λαμβάνω υπόψη* (o *παίρνω*). Con *έχω* es estar enterado."),
    e("B", "(la secundaria, los tres últimos años) Τελείωσε το ___ στη Θεσσαλονίκη.", ["λύκειο", "γυμνάσιο", "γυμναστήριο"],
      "El *γυμνάσιο* son los tres primeros años, y el *λύκειο*, los tres últimos. El *γυμναστήριο* es para hacer ejercicio."),
    e("B", "(Metí la pata hasta el fondo.) Στη συνέντευξη τα έκανα ___.", ["θάλασσα", "ποτάμι", "λίμνη"], "El modismo es con el mar: *τα έκανα θάλασσα*."),
    e("B", "Για ένα επιστημονικό κείμενο: ___ ότι ο αριθμός θα αυξηθεί.", ["Εκτιμάται", "Νομίζω εγώ", "Βάζω στοίχημα"],
      "El texto académico no dice «yo»: *εκτιμάται ότι*, «se estima que»."),

    # ------------------------------------------------------------ versión C
    c("C", T3, "Σχεδόν κανείς δεν ανοίγει πια χάρτη, ___ το κινητό ξέρει τον δρόμο.", "αφού",
      "«Ya que el celular sabe el camino»: *αφού*. También *γιατί, επειδή, εφόσον*.", "γιατί", "επειδή", "διότι", "καθώς", "εφόσον"),
    c("C", T3, "Το κινητό σπάνια κάνει λάθος, γι' αυτό ___ εμπιστευόμαστε.", "το",
      "«Confiar» en griego no lleva «en»: *εμπιστεύομαι κάτι*. Por eso *το*, «lo»."),
    c("C", T3, "Σε ένα πείραμα ___ (ζητάω, sin decir quién) από οδηγούς να ζωγραφίσουν τη διαδρομή.", "ζητήθηκε",
      "«Se les pidió»: *ζήτησα* → *ζητήθηκε*, en singular porque no hay sujeto."),
    c("C", T3, "___ καλύτερα δούλευε η συσκευή, τόσο χειρότερο ήταν το σχέδιο.", "Όσο", "«Cuanto mejor…, peor…»: *όσο … τόσο*."),
    c("C", T3, "Αυτό δεν σημαίνει ότι ___ να πετάξουμε το κινητό. (hay que)", "πρέπει", "*Πρέπει να*: no cambia con la persona.", "χρειάζεται", "θα πρέπει"),
    c("C", T3, "Μπορούμε όμως πού και πού να κάνουμε ___ να έχει τελειώσει η μπαταρία.", "σαν", "«Hacer como si»: *κάνω σαν να*."),
    c("C", T3, "Το μέρος στο ___ χάθηκες μια φορά δεν το ξεχνάς ποτέ.", "οποίο", "«El lugar en el que»: *στο οποίο*, neutro como *το μέρος*."),
    c("C", T3, "Αυτό οφείλεται στο ___ εκεί έπρεπε να κοιτάξεις προσεκτικά.", "ότι",
      "«Se debe a que»: *οφείλεται στο ότι*. El *στο* convierte toda la frase en una cosa."),
    c("C", T3, "Ακόμα και μια λάθος οδηγία μπορεί να είναι χρήσιμη, ___ καταλάβεις τι έγινε.", "αν", "Una condición que puede cumplirse: *αν* + la forma de una vez.", "εάν", "άμα", "εφόσον"),
    c("C", T3, "Εκτός ___ πηγαίνεις στον οδοντίατρο.", "αν", "«Salvo que»: *εκτός αν*. *Εκτός κι αν* también se dice.", "κι αν", "εάν"),
    t("C", "«Θα έρθεις μαζί μας;», με ρώτησε. → Με ρώτησε αν ___ μαζί τους.", "θα πάω",
      "Al contarlo, «venir» se vuelve «ir» y «vos» se vuelve «yo». El griego puede dejar el futuro o pasarlo a *θα πήγαινα*.", "θα πήγαινα", "θα έρθω", "θα ερχόμουν"),
    t("C", "Κάποιος πρέπει να ελέγξει τα έγγραφα. → Τα έγγραφα πρέπει να ___.", "ελεγχθούν",
      "«Tienen que ser revisados», en plural: *να ελεγχθούν*. Hablando, *ελεγχτούν*.", "ελεγχτούν"),
    t("C", "Αν και δούλεψε πολύ, δεν κέρδισε τίποτα. → ___ την πολλή δουλειά, δεν κέρδισε τίποτα.", "Παρά",
      "*Αν και* va con un verbo; con un sustantivo, *παρά* + acusativo."),
    t("C", "Το πρόβλημα είναι πολύ δύσκολο και δεν μπορώ να το λύσω. → Το πρόβλημα είναι ___ δύσκολο, που δεν μπορώ να το λύσω.", "τόσο",
      "«Tan difícil que»: *τόσο … που*."),
    t("C", "Σίγουρα τον πήρε ο ύπνος. → Θα τον ___ ο ύπνος.", "πήρε",
      "Para suponer algo que ya pasó, *θα* + el pasado: *θα τον πήρε ο ύπνος*, «se habrá dormido».", "έχει πάρει"),
    t("C", "Αν αυξηθούν οι τιμές, δεν αγοράζουμε. → Σε περίπτωση ___ των τιμών, δεν αγοράζουμε.", "αύξησης",
      "«En caso de aumento»: *σε περίπτωση* + genitivo, *η αύξηση* → *της αύξησης*."),
    t("C", "Σκούπισε και μετά βγήκε. → ___ σκουπίσει, βγήκε.", "Αφού",
      "«Después de barrer»: *αφού* + la forma de una vez, o *αφού σκούπισε*. *Πριν* daría vuelta el orden."),
    t("C", "Όταν τελείωσε η συνάντηση, έφυγαν. → Μετά ___ τέλος της συνάντησης, έφυγαν.", "το", "*Μετά* + acusativo: *μετά το τέλος*."),
    t("C", "Εκείνη τη μέρα άρχισαν όλα. → Θυμάμαι τη μέρα κατά ___ οποία άρχισαν όλα.", "την",
      "«El día en que»: *κατά την οποία*. *Κατά* con acusativo es «durante»."),
    t("C", "Ήθελε να διαβάσει Καβάφη και έμαθε ελληνικά. → Έμαθε ελληνικά ___ να διαβάσει Καβάφη.", "για", "«Para leer»: *για να* + verbo.", "ώστε"),
    f("C", "Το πλοίο έχει μία ώρα ___ (καθυστερώ).", "καθυστέρηση", "*-ση* sobre el verbo: *η καθυστέρηση*, el retraso."),
    f("C", "Η ουρά ήταν ___ (τέλος: que no termina nunca).", "ατελείωτη", "*α-* es «sin»: *ατελείωτη*, interminable.", "ατέλειωτη"),
    f("C", "Δείξε λίγη ___ (προσέχω).", "προσοχή", "*προσέχω* → *η προσοχή*: la *ε* del medio pasa a *ο*."),
    f("C", "Θέλουν τη ___ (συμμετέχω) όλων.", "συμμετοχή", "Igual que *προσέχω / προσοχή*: *συμμετέχω / συμμετοχή*."),
    f("C", "Η ___ (δίκαιος) αργεί, αλλά έρχεται.", "δικαιοσύνη", "*-σύνη* hace una cualidad: *η δικαιοσύνη*, la justicia."),
    f("C", "Έχασε το κλειδί και δεν μπορούσε να ___ (κλειδώνω: lo contrario) την πόρτα.", "ξεκλειδώσει", "*Ξε-* deshace lo hecho, como «des-»: *ξεκλειδώνω*."),
    e("C", "(avisar) Μπορείτε να με ___ ως αύριο;", ["ειδοποιήσετε", "προειδοποιήσετε", "συμβουλέψετε"], "*Ειδοποιώ* es avisar. Con *προ-* es advertir de un peligro."),
    e("C", "(asistir como público) Θα ήθελα να ___ το μάθημά σας.", ["παρακολουθήσω", "συμμετάσχω", "βοηθήσω"],
      "*Παρακολουθώ* va directo, sin *σε*. *Συμμετέχω* pide *σε*, y *βοηθάω* es ayudar."),
    e("C", "(desistir) ___ από το σχέδιο.", ["Παραιτηθήκαμε", "Αρνηθήκαμε", "Απορρίψαμε"], "Con *από* va *παραιτούμαι*. *Αρνούμαι* y *απορρίπτω* llevan la cosa directa."),
    e("C", "(Aflojá un poco.) Βάλε λίγο νερό στο ___ σου.", ["κρασί", "γάλα", "ούζο"], "El modismo es con vino: *βάζω νερό στο κρασί μου*, ceder un poco."),
    e("C", "(¿Qué querrá, me pregunto?) Τι να θέλει ___;", ["άραγε", "δήθεν", "τάχα μου"], "*Άραγε* se pregunta con curiosidad. *Δήθεν* y *τάχα* dicen que no te lo creés."),
    e("C", "Με την πρώτη ___ κατάλαβα ότι κάτι έκρυβε.", ["ματιά", "ματιού", "θέα"], "«A primera vista»: *με την πρώτη ματιά*. *Θέα* es la vista desde un balcón."),
]
