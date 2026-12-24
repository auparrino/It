# -*- coding: utf-8 -*-
"""Lecturas de la primera temporada del griego (serie «Διαβάζω»).

Dos por semana, de la 3 a la 13: la primera de historia, filosofía o
política; la segunda, de la vida diaria de la semana (los temas están en
TEMARIO.md, «Lecturas de la temporada 1»).  Cada texto usa solo la gramática
vista hasta su semana; lo que no se enseñó va en la glosa.  El formato y los
controles están en build_lecturas.py.
"""

LECTURAS = {
    3: [
        {
            "emoji": "🏛️",
            "title": "Ο Σωκράτης",
            "tema": "filosofía",
            "grammar": "ο / η / το, είμαι y el adjetivo",
            "text": """
Αυτός είναι ο Σωκράτης. Είναι από την Αθήνα. Η Αθήνα είναι μια μεγάλη και ωραία πόλη.

Ο Σωκράτης δεν είναι πλούσιος. Το σπίτι είναι μικρό. Δεν είναι ωραίος, αλλά είναι καλός φίλος.

Ο Σωκράτης είναι φιλόσοφος. Αλλά πού είναι το βιβλίο; Δεν είναι εδώ! Ο δρόμος είναι το σχολείο. «Τι είναι το καλό; Τι είναι το ωραίο;» Αυτή είναι η φιλοσοφία: μια μεγάλη ερώτηση.

«Εγώ δεν είμαι σοφός», λέει ο Σωκράτης. Και αυτό είναι πολύ σοφό!
""",
            "gloss": {
                "πόλη": "ciudad", "πλούσιος": "rico", "αλλά": "pero", "φιλόσοφος": "filósofo",
                "σχολείο": "escuela", "φιλοσοφία": "filosofía", "ερώτηση": "pregunta",
                "σοφός": "sabio", "λέει": "dice", "σοφό": "sabio (neutro)",
            },
            "questions": [
                ["¿Qué pregunta Sócrates?", ["qué es lo bueno y qué es lo lindo", "quién es rico y quién es pobre", "dónde está la escuela"], "qué es lo bueno y qué es lo lindo"],
                ["¿Cómo es la casa de Sócrates?", ["chica", "grande y linda", "no se dice"], "chica"],
                ["¿Qué dice Sócrates de él mismo?", ["que no es sabio", "que es buen amigo", "que es rico"], "que no es sabio"],
            ],
            "vf": [
                ["Η Αθήνα είναι μια μεγάλη πόλη.", "σωστό"],
                ["Ο Σωκράτης είναι πλούσιος.", "λάθος", "Ο Σωκράτης δεν είναι πλούσιος."],
                ["Το σπίτι είναι ωραίο.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los adjetivos en masculino (terminan en -ος)",
                     "targets": ["πλούσιος", "ωραίος", "καλός", "σοφός"]},
        },
        {
            "emoji": "🏠",
            "title": "Το σπίτι μου",
            "tema": "vida",
            "grammar": "ο / η / το, αυτός / αυτή / αυτό y el adjetivo",
            "text": """
Με λένε Μαρτίν και είμαι από την Αργεντινή. Αυτό είναι το σπίτι μου. Δεν είναι μεγάλο, αλλά είναι ωραίο.

Η πόρτα είναι μικρή και παλιά. Το παράθυρο είναι μεγάλο και ο ήλιος είναι καλός.

Αυτό είναι το τραπέζι και αυτή είναι η καρέκλα. Εδώ είναι ένα βιβλίο και ένα κινητό. Το βιβλίο είναι για την Ελλάδα. Το κινητό είναι καινούριο.

Η θάλασσα δεν είναι κοντά. Αλλά ο δρόμος είναι ήσυχος και ο καφές εδώ είναι πολύ καλός!
""",
            "gloss": {
                "μου": "mi (va después: το σπίτι μου)", "αλλά": "pero", "παλιά": "vieja",
                "για": "sobre", "καινούριο": "nuevo", "κοντά": "cerca", "ήσυχος": "tranquilo",
            },
            "questions": [
                ["¿Cómo es la casa de Martín?", ["no es grande, pero es linda", "grande y vieja", "chica y fea"],
                 "no es grande, pero es linda"],
                ["¿De qué trata el libro?", ["de Grecia", "de la Argentina", "del mar"], "de Grecia"],
                ["¿Qué es nuevo?", ["el celular", "la puerta", "la mesa"], "el celular"],
            ],
            "vf": [
                ["Η πόρτα είναι μικρή.", "σωστό"],
                ["Η θάλασσα είναι κοντά.", "λάθος", "Η θάλασσα δεν είναι κοντά."],
                ["Το τραπέζι είναι παλιό.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras neutras (las que llevan το)",
                     "targets": ["σπίτι", "παράθυρο", "τραπέζι", "βιβλίο", "κινητό"]},
        },
    ],
    4: [
        {
            "emoji": "📜",
            "title": "Ο Πλάτων και ο Αριστοτέλης",
            "tema": "filosofía",
            "grammar": "el presente de los verbos en -ω",
            "text": """
Ο Πλάτων είναι από την Αθήνα και μένει στην Αθήνα. Είναι φιλόσοφος. Ο δάσκαλος είναι ο Σωκράτης, αλλά ο Σωκράτης δεν γράφει. Ο Πλάτων γράφει πολύ.

Ο Πλάτων έχει ένα σχολείο. Το όνομα είναι «Ακαδημία». Το σχολείο δεν είναι στην πόλη· είναι λίγο έξω.

Ο Αριστοτέλης δεν είναι από την Αθήνα. Είναι από μια μικρή πόλη στη Μακεδονία. Τώρα μένει στην Αθήνα και μαθαίνει στην Ακαδημία. Μένει εκεί 20 χρόνια! Διαβάζει πολύ. Είναι καλός μαθητής, αλλά δεν λέει πάντα «ναι». Και αυτό είναι φιλοσοφία.
""",
            "gloss": {
                "φιλόσοφος": "filósofo", "δάσκαλος": "maestro", "σχολείο": "escuela", "έξω": "afuera",
                "εκεί": "ahí", "χρόνια": "años", "μαθητής": "alumno", "λέει": "dice", "πάντα": "siempre",
                "φιλοσοφία": "filosofía",
            },
            "questions": [
                ["¿De quién no dice el texto de qué ciudad es?", ["de Sócrates", "de Platón", "de Aristóteles"], "de Sócrates"],
                ["¿Dónde está la Academia?", ["un poco afuera de la ciudad", "en Macedonia", "en la casa de Sócrates"],
                 "un poco afuera de la ciudad"],
                ["¿De dónde es Aristóteles?", ["de una ciudad chica de Macedonia", "de Atenas, como Platón", "de una isla"], "de una ciudad chica de Macedonia"],
            ],
            "vf": [
                ["Ο Αριστοτέλης διαβάζει πολύ.", "σωστό"],
                ["Ο Σωκράτης γράφει πολύ.", "λάθος", "ο Σωκράτης δεν γράφει"],
                ["Ο Αριστοτέλης έχει ένα μεγάλο σπίτι.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en la persona de «él» (terminan en -ει)",
                     "targets": ["μένει", "γράφει", "έχει", "μαθαίνει", "διαβάζει", "λέει"]},
        },
        {
            "emoji": "🌎",
            "title": "Η Ελένη μένει στο Μπουένος Άιρες",
            "tema": "vida",
            "grammar": "el presente de los verbos en -ω",
            "text": """
Η Ελένη είναι από ένα μικρό χωριό στην Κρήτη. Τώρα μένει στο Μπουένος Άιρες. Η πόλη είναι πολύ μεγάλη. Εδώ η θάλασσα δεν είναι θάλασσα: είναι ένα μεγάλο ποτάμι!

Η Ελένη δουλεύει σε ένα γραφείο. Η δουλειά είναι καλή, αλλά δύσκολη. Ξέρει ελληνικά και αγγλικά, και τώρα μαθαίνει ισπανικά. Καταλαβαίνει πολύ, αλλά γράφει λίγο.

Ο Μαρτίν είναι ένας φίλος από το γραφείο. Αυτός μαθαίνει ελληνικά.

– Τι κάνεις, Ελένη;

– Διαβάζω ένα βιβλίο, αλλά δεν καταλαβαίνω τίποτα!

– Εγώ ξέρω ισπανικά, εσύ ξέρεις ελληνικά. Έχω μια ιδέα!
""",
            "gloss": {
                "ποτάμι": "río", "σε": "en", "δύσκολη": "difícil", "τίποτα": "nada",
                "μια": "una (como μία)", "ιδέα": "idea",
            },
            "questions": [
                ["¿Qué hace poco Eleni en castellano?", ["escribir", "entender", "trabajar"], "escribir"],
                ["¿Qué idioma está aprendiendo Eleni?", ["castellano", "inglés", "griego"], "castellano"],
                ["¿Quién es Martín?", ["un amigo de la oficina", "el jefe de Eleni", "un amigo de Creta"],
                 "un amigo de la oficina"],
            ],
            "vf": [
                ["Η Ελένη ξέρει αγγλικά.", "σωστό"],
                ["Ο Μαρτίν μαθαίνει αγγλικά.", "λάθος", "τώρα μαθαίνει ισπανικά"],
                ["Η Ελένη έχει ένα μεγάλο σπίτι.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en la persona de «yo» (terminan en -ω)",
                     "targets": ["διαβάζω", "καταλαβαίνω", "ξέρω", "έχω"]},
        },
    ],
    5: [
        {
            "emoji": "🍷",
            "title": "Το συμπόσιο",
            "tema": "historia",
            "grammar": "πίνω, τρώω, έχω y el acusativo",
            "text": """
Αθήνα, 416 π.Χ. Ο Αγάθων έχει ένα συμπόσιο στο σπίτι. «Συμπόσιο» είναι «πίνω μαζί».

Ο κόσμος τρώει λίγο: ψωμί, τυρί και ένα γλυκό. Και πίνει κρασί. Αλλά ο Έλληνας δεν πίνει το κρασί χωρίς νερό! Κρασί χωρίς νερό πίνει μόνο ο βάρβαρος.

Ο Σωκράτης είναι και αυτός στο συμπόσιο. Πίνει πολύ, αλλά είναι πολύ καλά. Ο κόσμος έχει μια ερώτηση: «Τι είναι ο έρωτας;» Ο Αγάθων έχει μια ιδέα και ο Σωκράτης έχει μια ιδέα.

Ο Πλάτων γράφει ένα βιβλίο με αυτό το όνομα: «Συμπόσιο».
""",
            "gloss": {
                "π.χ": "antes de Cristo (προ Χριστού)", "συμπόσιο": "simposio, banquete", "μαζί": "juntos",
                "κόσμος": "gente", "μόνο": "solo, solamente", "βάρβαρος": "bárbaro (el que no es griego)",
                "ερώτηση": "pregunta", "έρωτας": "amor", "ιδέα": "idea",
            },
            "questions": [
                ["¿Qué quiere decir «simposio»?", ["tomar juntos", "comer mucho", "leer un libro"], "tomar juntos"],
                ["¿Qué se come esa noche?", ["pan, queso y un postre", "pescado y aceitunas", "nada: solo se toma"], "pan, queso y un postre"],
                ["¿Cuál es la pregunta de la noche?", ["qué es el amor", "qué es el vino", "quién es Platón"],
                 "qué es el amor"],
            ],
            "vf": [
                ["Ο Σωκράτης είναι στο συμπόσιο.", "σωστό"],
                ["Ο Σωκράτης έχει ένα συμπόσιο στο σπίτι.", "λάθος", "Ο Αγάθων έχει ένα συμπόσιο στο σπίτι."],
                ["Ο Πλάτων τρώει ψωμί με τυρί.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá lo que se come y se toma",
                     "targets": ["ψωμί", "τυρί", "γλυκό", "κρασί", "νερό"]},
        },
        {
            "emoji": "☕",
            "title": "Στο καφενείο",
            "tema": "vida",
            "grammar": "el acusativo: έναν καφέ, τον λογαριασμό",
            "text": """
Ο Νίκος και η Άννα είναι σε ένα καφενείο στην Αθήνα. Το καφενείο είναι μικρό και παλιό.

– Καλημέρα σας! Τι θέλετε;

– Εγώ θέλω έναν καφέ χωρίς ζάχαρη, λέει ο Νίκος.

– Και εγώ ένα τσάι με γάλα, παρακαλώ. Έχετε γλυκό;

– Έχουμε ένα πολύ ωραίο γλυκό με γάλα.

– Ωραία! Ένα γλυκό και ένα νερό.

Ο Νίκος πίνει τον καφέ και διαβάζει. Η Άννα τρώει το γλυκό και δεν λέει τίποτα: είναι πολύ καλό!

– Τον λογαριασμό, παρακαλώ. Πόσο κάνει;

– Εννέα ευρώ.

– Ορίστε. Ευχαριστούμε!
""",
            "gloss": {
                "σε": "en", "καφενείο": "café (el lugar)", "παλιό": "viejo", "λέει": "dice",
                "ωραία": "¡qué bien!", "τίποτα": "nada",
            },
            "questions": [
                ["¿Cómo quiere el café Nikos?", ["sin azúcar", "con leche", "con azúcar"], "sin azúcar"],
                ["¿Qué toma Anna?", ["un té con leche", "un café", "un jugo"], "un té con leche"],
                ["¿Cuánto es la cuenta?", ["nueve euros", "siete euros", "diez euros"], "nueve euros"],
            ],
            "vf": [
                ["Η Άννα τρώει ένα γλυκό.", "σωστό"],
                ["Ο Νίκος πίνει ένα τσάι.", "λάθος", "Ο Νίκος πίνει τον καφέ"],
                ["Το καφενείο έχει και μπίρα.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las formas en acusativo masculino",
                     "targets": ["έναν", "καφέ", "τον", "λογαριασμό"]},
        },
    ],
    6: [
        {
            "emoji": "🏺",
            "title": "Η αρχαία αγορά",
            "tema": "historia",
            "grammar": "υπάρχει, πάω y στον / στην / στο",
            "text": """
Η αρχαία αγορά είναι στην Αθήνα, κοντά στην Ακρόπολη.

Τι υπάρχει εκεί; Υπάρχει ένας μεγάλος δρόμος. Δεξιά και αριστερά υπάρχει ένα μαγαζί με ψωμί, ένα μαγαζί με κρασί, ένα με τυρί. Υπάρχει και μια μεγάλη στοά. Δίπλα στην αγορά είναι ένας ωραίος ναός. Είναι εκεί και τώρα!

Ο Σωκράτης πάει στην αγορά κάθε μέρα. Δεν θέλει ψωμί ή κρασί. Πάει στη στοά ή σε ένα μαγαζί και ρωτάει: «Τι είναι το καλό;» Ο Σωκράτης δεν έχει γραφείο: το γραφείο είναι η αγορά.
""",
            "gloss": {
                "αρχαία": "antigua", "αγορά": "ágora, plaza del mercado", "μαγαζί": "negocio",
                "στοά": "pórtico, galería con columnas", "ναός": "templo", "κάθε": "cada (κάθε μέρα: todos los días)",
                "ρωτάει": "pregunta",
            },
            "questions": [
                ["¿Dónde está el ágora antigua?", ["cerca de la Acrópolis", "cerca del puerto", "lejos de Atenas"],
                 "cerca de la Acrópolis"],
                ["¿Qué hay al lado del ágora?", ["un templo", "una farmacia", "una estación"], "un templo"],
                ["¿Qué se vende en los negocios del ágora?", ["pan, vino y queso", "pescado y fruta", "ropa y libros"], "pan, vino y queso"],
            ],
            "vf": [
                ["Ο ναός υπάρχει και τώρα.", "σωστό"],
                ["Ο Σωκράτης έχει ένα γραφείο στο σπίτι.", "λάθος", "Ο Σωκράτης δεν έχει γραφείο: το γραφείο είναι η αγορά."],
                ["Ο Σωκράτης πάει στην αγορά με έναν φίλο.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras que dicen dónde",
                     "targets": ["κοντά", "εκεί", "δεξιά", "αριστερά", "δίπλα"]},
        },
        {
            "emoji": "💊",
            "title": "Πού είναι το φαρμακείο;",
            "tema": "vida",
            "grammar": "πού είναι: κοντά, μακριά, δίπλα, απέναντι",
            "text": """
Η Λουκία είναι από την Αργεντινή και τώρα είναι στην Αθήνα. Είναι τουρίστρια. Είναι σε μια πλατεία, αλλά δεν ξέρει πού είναι το φαρμακείο.

– Συγγνώμη, υπάρχει φαρμακείο εδώ κοντά;

– Ναι, υπάρχει ένα και δεν είναι μακριά. Πάτε ευθεία σε αυτόν τον δρόμο. Στην τράπεζα πάτε δεξιά. Το φαρμακείο είναι αριστερά, δίπλα στο σούπερ μάρκετ και απέναντι από το ξενοδοχείο.

– Ευχαριστώ πολύ! Και ο σταθμός;

– Ο σταθμός είναι λίγο μακριά. Πάτε με τα πόδια; Με το λεωφορείο είναι πέντε λεπτά.

– Ευχαριστώ! Δεν ξέρω καλά ελληνικά...

– Ξέρετε πολύ καλά! Καλό δρόμο!
""",
            "gloss": {
                "τουρίστρια": "turista (mujer)", "ευθεία": "derecho, todo recto", "πόδια": "pies (με τα πόδια: a pie)",
                "λεπτά": "minutos", "αυτόν": "este (acusativo de αυτός)", "απέναντι": "enfrente",
            },
            "questions": [
                ["¿De dónde es Lucía?", ["de la Argentina", "de España", "de Grecia"], "de la Argentina"],
                ["¿Dónde está la farmacia?", ["al lado del supermercado", "al lado del banco", "enfrente de la estación"],
                 "al lado del supermercado"],
                ["¿Cuánto se tarda en colectivo hasta la estación?", ["cinco minutos", "diez minutos", "una hora"],
                 "cinco minutos"],
            ],
            "vf": [
                ["Το φαρμακείο είναι απέναντι από το ξενοδοχείο.", "σωστό"],
                ["Ο σταθμός είναι πολύ κοντά.", "λάθος", "Ο σταθμός είναι λίγο μακριά."],
                ["Η Λουκία μένει σε ένα ξενοδοχείο.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los lugares de la ciudad",
                     "targets": ["πλατεία", "φαρμακείο", "τράπεζα", "ξενοδοχείο", "σταθμός"]},
        },
    ],
    7: [
        {
            "emoji": "🏮",
            "title": "Ο Διογένης",
            "tema": "filosofía",
            "grammar": "los verbos en -άω y la hora",
            "text": """
Ο Διογένης είναι από τη Σινώπη, αλλά μένει στην Αθήνα. Δεν έχει σπίτι και δεν έχει δουλειά. Μένει σε ένα πιθάρι, κοντά στην αγορά.

Το πρωί ξυπνάει νωρίς και περπατάει στην αγορά. Μιλάει με τον κόσμο και ρωτάει πολύ. Πεινάει; Τρώει λίγο ψωμί. Διψάει; Πίνει νερό.

Μια μέρα, στις δώδεκα το μεσημέρι, περπατάει στην αγορά με ένα λυχνάρι.

– Τι κάνεις; ρωτάει ένας Αθηναίος.

– Ψάχνω έναν άνθρωπο!

Είναι μόνο μια ιστορία; Δεν ξέρουμε. Ένας άλλος Διογένης γράφει αυτή την ιστορία σε ένα βιβλίο, 500 χρόνια μετά.
""",
            "gloss": {
                "πιθάρι": "tinaja", "αγορά": "ágora, plaza del mercado", "κόσμο": "gente (ο κόσμος)",
                "λυχνάρι": "lámpara de aceite", "ψάχνω": "busco", "άνθρωπο": "persona, hombre (ο άνθρωπος)",
                "μόνο": "solo, solamente", "ιστορία": "historia, cuento", "χρόνια": "años", "μετά": "después",
            },
            "questions": [
                ["¿Qué hace Diógenes a la mañana?", ["habla con la gente en el ágora", "duerme hasta el mediodía", "lee en su tinaja"], "habla con la gente en el ágora"],
                ["¿Qué come y qué toma?", ["un poco de pan y agua", "pescado y vino", "queso y leche"], "un poco de pan y agua"],
                ["¿Quién escribe esta historia?", ["otro Diógenes, 500 años después", "Platón", "el mismo Diógenes"],
                 "otro Diógenes, 500 años después"],
            ],
            "vf": [
                ["Ο Διογένης ξυπνάει νωρίς.", "σωστό"],
                ["Ο Διογένης έχει ένα μεγάλο σπίτι.", "λάθος", "Δεν έχει σπίτι"],
                ["Ο Διογένης αγαπάει το κρασί.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en -άω (en la persona de «él»: -άει)",
                     "targets": ["ξυπνάει", "περπατάει", "μιλάει", "ρωτάει", "πεινάει", "διψάει"]},
        },
        {
            "emoji": "🗓️",
            "title": "Η εβδομάδα της Μαρίας",
            "tema": "vida",
            "grammar": "la hora (στις…) y los días de la semana",
            "text": """
Η Μαρία μένει στη Θεσσαλονίκη και δουλεύει σε μια τράπεζα. Συνήθως ξυπνάει στις επτά, πίνει έναν καφέ και στις οκτώ πάει στη δουλειά με το λεωφορείο.

Τη Δευτέρα και την Τετάρτη, στις έξι το απόγευμα, μαθαίνει ισπανικά. Την Τρίτη το βράδυ μιλάει με τη μαμά στο κινητό: μία ώρα! Την Πέμπτη ξυπνάει πολύ νωρίς, στις πέντε και μισή, και πάει στο αεροδρόμιο: έχει δουλειά στην Αθήνα.

Την Παρασκευή το βράδυ πάει με μια φίλη σε μια ταβέρνα. Το Σάββατο είναι ελεύθερη: ξυπνάει αργά και περπατάει στην παραλία. Και την Κυριακή; Την Κυριακή δεν κάνει σχεδόν τίποτα. Αγαπάει πολύ την Κυριακή!
""",
            "gloss": {
                "συνήθως": "generalmente", "μισή": "media (πέντε και μισή: cinco y media)", "ελεύθερη": "libre",
                "τίποτα": "nada", "σχεδόν": "casi",
                "μια": "una (como μία)",
            },
            "questions": [
                ["¿A qué hora se despierta María generalmente?", ["a las siete", "a las ocho", "a las cinco y media"],
                 "a las siete"],
                ["¿Qué hace el lunes y el miércoles a la tarde?", ["aprende castellano", "habla con la mamá", "va a una taberna"],
                 "aprende castellano"],
                ["¿Por qué va al aeropuerto el jueves?", ["tiene trabajo en Atenas", "se va de vacaciones", "llega una amiga"],
                 "tiene trabajo en Atenas"],
            ],
            "vf": [
                ["Το Σάββατο η Μαρία περπατάει στην παραλία.", "σωστό"],
                ["Την Κυριακή η Μαρία δουλεύει στην τράπεζα.", "λάθος", "Την Κυριακή δεν κάνει σχεδόν τίποτα."],
                ["Η μαμά μένει στην Αθήνα.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los días de la semana",
                     "targets": ["δευτέρα", "τετάρτη", "τρίτη", "πέμπτη", "παρασκευή", "σάββατο", "κυριακή"]},
        },
    ],
    8: [
        {
            "emoji": "👑",
            "title": "Η οικογένεια του Αλέξανδρου",
            "tema": "historia",
            "grammar": "los posesivos (μου, του, της) y el plural",
            "text": """
Ο Αλέξανδρος είναι από τη Μακεδονία. Ο πατέρας του, ο Φίλιππος, είναι βασιλιάς. Η μητέρα του είναι η Ολυμπιάδα. Αυτή δεν είναι από τη Μακεδονία: είναι από την Ήπειρο.

Ο Αλέξανδρος έχει μία αδελφή, την Κλεοπάτρα. Έχει και άλλα αδέλφια, γιατί ο πατέρας του έχει επτά γυναίκες! Η Θεσσαλονίκη είναι και αυτή αδελφή του, αλλά η μητέρα της είναι άλλη. Σήμερα μια μεγάλη πόλη έχει το όνομά της.

Ο Αλέξανδρος είναι δεκατριών χρονών και ο πατέρας του θέλει έναν καλό δάσκαλο. Ο δάσκαλος είναι ο Αριστοτέλης! Ο Αλέξανδρος και οι φίλοι του μαθαίνουν μαζί. Τα μαθήματα δεν είναι στην πόλη: είναι σε ένα μικρό χωριό.
""",
            "gloss": {
                "βασιλιάς": "rey", "άλλα": "otros", "αδέλφια": "hermanos (y hermanas)", "γιατί": "porque",
                "γυναίκες": "esposas, mujeres", "άλλη": "otra", "δάσκαλο": "maestro (ο δάσκαλος)",
                "δάσκαλος": "maestro", "μαζί": "juntos", "μαθήματα": "clases",
            },
            "questions": [
                ["¿Quién es Cleopatra en este texto?", ["la hermana de Alejandro", "la madre de Alejandro", "una reina de Egipto"], "la hermana de Alejandro"],
                ["¿Dónde son las clases de Alejandro?", ["en un pueblo chico", "en la ciudad de su padre", "en Atenas"], "en un pueblo chico"],
                ["¿Cuántos años tiene Alejandro cuando llega su maestro?", ["trece", "tres", "treinta"], "trece"],
            ],
            "vf": [
                ["Ο Αριστοτέλης είναι δάσκαλος.", "σωστό"],
                ["Η Ολυμπιάδα είναι από τη Μακεδονία.", "λάθος", "Αυτή δεν είναι από τη Μακεδονία: είναι από την Ήπειρο."],
                ["Η Κλεοπάτρα είναι παντρεμένη.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras de la familia",
                     "targets": ["πατέρας", "μητέρα", "αδελφή", "αδέλφια"]},
        },
        {
            "emoji": "📸",
            "title": "Η οικογένειά μου",
            "tema": "vida",
            "grammar": "los posesivos y la familia",
            "text": """
Αυτή είναι μια φωτογραφία από το καλοκαίρι. Είναι η οικογένειά μου, στο σπίτι μας στη Νάξο.

Ο ψηλός άντρας είναι ο πατέρας μου, ο Γιώργος. Είναι γιατρός. Δίπλα είναι η μητέρα μου, η Σοφία.

Τα αδέλφια μου είναι δύο: ο Πέτρος και η Κατερίνα. Ο Πέτρος είναι παντρεμένος. Η γυναίκα του είναι από την Ισπανία και τα παιδιά τους μιλάνε ελληνικά και ισπανικά. Ο γιος τους είναι πέντε χρονών και η κόρη τους δύο.

Ο παππούς και η γιαγιά μου είναι στη μέση. Δεν είναι νέοι, αλλά είναι πολύ καλά. Ο σκύλος μας είναι κάτω από το τραπέζι. Και εγώ; Εγώ δεν είμαι στη φωτογραφία: εγώ έχω το κινητό!
""",
            "gloss": {
                "φωτογραφία": "foto", "καλοκαίρι": "verano", "άντρας": "hombre", "γιατρός": "médico",
                "αδέλφια": "hermanos (y hermanas)", "γυναίκα": "esposa, mujer", "μέση": "medio (στη μέση: en el medio)",
                "κάτω": "abajo (κάτω από: debajo de)",
            },
            "questions": [
                ["¿Dónde está la casa de la familia?", ["en Naxos", "en España", "en Atenas"], "en Naxos"],
                ["¿Qué idiomas hablan los hijos de Petros?", ["griego y castellano", "griego e inglés", "solo castellano"],
                 "griego y castellano"],
                ["¿Qué trabajo tiene el padre?", ["es médico", "es maestro", "es pescador"], "es médico"],
            ],
            "vf": [
                ["Ο πατέρας είναι ψηλός.", "σωστό"],
                ["Ο σκύλος είναι κάτω από την καρέκλα.", "λάθος", "Ο σκύλος μας είναι κάτω από το τραπέζι."],
                ["Η Κατερίνα είναι παντρεμένη.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los posesivos (mi, nuestro, su)",
                     "targets": ["μου", "μας", "του", "τους"]},
        },
    ],
    9: [
        {
            "emoji": "🗣️",
            "title": "Η αγορά: αγοράζω και μιλάω",
            "tema": "política",
            "grammar": "el plural y el acusativo plural",
            "text": """
Στην αρχαία Αθήνα οι Αθηναίοι αγοράζουν στην αγορά ψάρια, ελιές, λάδι, φρούτα και λαχανικά. Τα φρέσκα ψάρια είναι ακριβά· οι ελιές και το ψωμί είναι φτηνά.

Αλλά στην αγορά οι Αθηναίοι δεν αγοράζουν μόνο. Εκεί μιλάνε για την πόλη: για τους νόμους, για τον πόλεμο, για τα χρήματα. Αυτό τους αρέσει πολύ!

Και η λέξη; Πρώτα υπάρχει η «αγορά»: είναι το μέρος για τους πολίτες, και εκεί μιλάνε. Μετά, από την «αγορά», έχουμε το «αγοράζω»: «πάω στην αγορά». Πρώτα μιλάω, μετά πληρώνω!
""",
            "gloss": {
                "αρχαία": "antigua", "μόνο": "solo, solamente", "για": "sobre; para", "νόμους": "leyes (ο νόμος)",
                "πόλεμο": "guerra (ο πόλεμος)", "χρήματα": "plata, dinero", "λέξη": "palabra",
                "πρώτα": "primero", "μέρος": "lugar", "πολίτες": "ciudadanos (ο πολίτης)",
            },
            "questions": [
                ["¿Qué es caro en el ágora?", ["el pescado fresco", "las aceitunas", "el pan"], "el pescado fresco"],
                ["¿De qué hablan los atenienses en el ágora?", ["de las leyes, la guerra y la plata", "de la familia", "del clima"],
                 "de las leyes, la guerra y la plata"],
                ["¿Qué otra cosa compran los atenienses, además de pescado y pan?", ["aceitunas, aceite y verduras", "huevos, leche y carne", "ropa, zapatos y libros"], "aceitunas, aceite y verduras"],
            ],
            "vf": [
                ["Οι ελιές είναι φτηνές.", "σωστό"],
                ["Στην αγορά οι Αθηναίοι δεν μιλάνε.", "λάθος", "Εκεί μιλάνε για την πόλη"],
                ["Οι Αθηναίοι αγοράζουν πορτοκάλια.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los sustantivos en plural",
                     "targets": ["ψάρια", "ελιές", "φρούτα", "λαχανικά", "νόμους", "πολίτες"]},
        },
        {
            "emoji": "🍅",
            "title": "Στη λαϊκή",
            "tema": "vida",
            "grammar": "el plural, los colores y μου αρέσει / μου αρέσουν",
            "text": """
Κάθε Σάββατο πρωί η Κατερίνα πάει στη λαϊκή. Η λαϊκή είναι μια αγορά στον δρόμο, μία μέρα την εβδομάδα. Τα φρούτα και τα λαχανικά είναι φρέσκα και φτηνά.

– Καλημέρα! Πόσο κάνουν οι ντομάτες;

– Ένα ευρώ και ογδόντα το κιλό. Είναι από την Κρήτη, πολύ καλές!

– Ωραία. Θέλω δύο κιλά ντομάτες και ένα κιλό πατάτες. Έχετε πράσινα μήλα;

– Όχι, έχω μόνο κόκκινα. Αλλά έχω ωραία πορτοκάλια.

– Δεν μου αρέσουν πολύ τα πορτοκάλια. Ένα κιλό κόκκινα μήλα, παρακαλώ.

– Ορίστε. Πέντε ευρώ και εξήντα.

Η Κατερίνα πληρώνει. Μετά αγοράζει μαύρες ελιές, τυρί και ένα φρέσκο ψάρι. Της αρέσει πολύ η λαϊκή: ο κόσμος μιλάει και όλα έχουν χρώμα.
""",
            "gloss": {
                "κάθε": "cada, todos los", "λαϊκή": "feria del barrio", "μόνο": "solo, solamente",
                "μετά": "después", "της": "a ella (της αρέσει: le gusta)", "κόσμος": "gente",
                "όλα": "todo", "χρώμα": "color",
            },
            "questions": [
                ["¿Qué compra al final, después de pagar?", ["aceitunas, queso y pescado", "pan, vino y huevos", "más tomates y naranjas"], "aceitunas, queso y pescado"],
                ["¿Cuánto sale el kilo de tomates?", ["1,80 euros", "5,60 euros", "2 euros"], "1,80 euros"],
                ["¿Qué manzanas compra?", ["rojas", "verdes", "no compra manzanas"], "rojas"],
            ],
            "vf": [
                ["Οι ντομάτες είναι από την Κρήτη.", "σωστό"],
                ["Η Κατερίνα αγοράζει πορτοκάλια.", "λάθος", "Δεν μου αρέσουν πολύ τα πορτοκάλια."],
                ["Η Κατερίνα πάει στη λαϊκή με το λεωφορείο.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los adjetivos (colores y cómo está la mercadería)",
                     "targets": ["φρέσκα", "φτηνά", "πράσινα", "κόκκινα", "μαύρες", "φρέσκο"]},
        },
    ],
    10: [
        {
            "emoji": "🌿",
            "title": "Ο Κήπος του Επίκουρου",
            "tema": "filosofía",
            "grammar": "los verbos en -μαι y la frecuencia (σπάνια, ποτέ)",
            "text": """
Ο Επίκουρος είναι από τη Σάμο, αλλά μένει στην Αθήνα. Έχει ένα σπίτι με έναν μεγάλο κήπο, λίγο έξω από την πόλη. Εκεί μένει με τους φίλους του. Στον Κήπο έρχονται και γυναίκες και δούλοι: αυτό είναι σπάνιο στην αρχαία Ελλάδα.

Οι φίλοι σηκώνονται το πρωί, τρώνε ψωμί, πίνουν νερό και κάθονται στον κήπο. Μιλάνε και διαβάζουν. Σπάνια πίνουν κρασί. Ποτέ δεν πάνε στην αγορά για πολιτική.

Ο Επίκουρος δεν χρειάζεται πολλά. Γράφει σε έναν φίλο: θέλει λίγο τυρί, και αυτό είναι μια γιορτή.

Και ο θάνατος; Ο Επίκουρος δεν φοβάται. Η ιδέα του είναι αυτή: όταν είμαι εγώ εδώ, ο θάνατος δεν είναι εδώ· όταν έρχεται ο θάνατος, εγώ δεν είμαι εδώ.
""",
            "gloss": {
                "κήπο": "jardín (ο κήπος)", "έξω": "afuera", "δούλοι": "esclavos (ο δούλος)",
                "αρχαία": "antigua", "για": "para; sobre", "πολιτική": "política",
                "πολλά": "muchas cosas", "γιορτή": "fiesta", "θάνατος": "muerte", "όταν": "cuando",
            },
            "questions": [
                ["¿Dónde vive Epicuro con sus amigos?", ["en una casa con jardín, un poco afuera de Atenas", "en Samos", "al lado del ágora"],
                 "en una casa con jardín, un poco afuera de Atenas"],
                ["¿Qué es raro en la Grecia antigua?", ["que al Jardín vayan mujeres y esclavos", "que los amigos tomen agua", "que un filósofo escriba"],
                 "que al Jardín vayan mujeres y esclavos"],
                ["¿Por qué Epicuro no le tiene miedo a la muerte?", ["porque cuando él está, la muerte no está", "porque tiene muchos amigos", "porque es joven"],
                 "porque cuando él está, la muerte no está"],
            ],
            "vf": [
                ["Οι φίλοι πίνουν σπάνια κρασί.", "σωστό"],
                ["Ο Επίκουρος πάει συχνά στην αγορά για πολιτική.", "λάθος", "Ποτέ δεν πάνε στην αγορά για πολιτική."],
                ["Ο Επίκουρος κοιμάται στον κήπο.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en -μαι (terminan en -ται o -νται)",
                     "targets": ["έρχονται", "σηκώνονται", "κάθονται", "χρειάζεται", "φοβάται", "έρχεται"]},
        },
        {
            "emoji": "⏰",
            "title": "Κάθε μέρα",
            "tema": "vida",
            "grammar": "los verbos en -μαι y la rutina",
            "text": """
Ο Αλέξης είναι φοιτητής στη Θεσσαλονίκη. Κάθε μέρα σηκώνεται στις επτά και μισή. Δεν του αρέσει, αλλά το μάθημα αρχίζει στις εννέα! Πλένεται, ντύνεται και τρώει πρωινό: συχνά ψωμί με τυρί, σπάνια κάτι άλλο. Πάντα πίνει έναν καφέ.

Πάει στο πανεπιστήμιο με το λεωφορείο. Στο λεωφορείο κάθεται και διαβάζει. Μετά το μάθημα κάθεται με τους φίλους του στην πλατεία. Το απόγευμα δουλεύει σε ένα καφενείο, γιατί χρειάζεται χρήματα.

Το βράδυ έρχεται στο σπίτι πολύ κουρασμένος. Κάνει ένα μπάνιο, τρώει και διαβάζει λίγο στο κρεβάτι. Ποτέ δεν κοιμάται πριν από τις δώδεκα. Το Σάββατο όμως δεν σηκώνεται πριν από τις έντεκα. «Τη Δευτέρα θυμάμαι τι είναι το πρωί», λέει.
""",
            "gloss": {
                "φοιτητής": "estudiante (de la universidad)", "μάθημα": "clase", "αρχίζει": "empieza",
                "κάτι": "algo", "άλλο": "otro, otra cosa", "πανεπιστήμιο": "universidad", "γιατί": "porque",
                "χρήματα": "plata, dinero", "όμως": "en cambio, sin embargo", "λέει": "dice",
            },
            "questions": [
                ["¿A qué hora se levanta Alexis?", ["a las siete y media", "a las nueve", "a las once"], "a las siete y media"],
                ["¿Qué hace en el colectivo?", ["lee", "duerme", "habla con los amigos"], "lee"],
                ["¿Qué hace los sábados?", ["no se levanta antes de las once", "trabaja en el café", "va a la universidad"],
                 "no se levanta antes de las once"],
            ],
            "vf": [
                ["Ο Αλέξης πίνει πάντα έναν καφέ το πρωί.", "σωστό"],
                ["Ο Αλέξης κοιμάται πριν από τις δώδεκα.", "λάθος", "Ποτέ δεν κοιμάται πριν από τις δώδεκα."],
                ["Ο Αλέξης μένει με την οικογένειά του.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras que dicen cada cuánto o cuándo",
                     "targets": ["κάθε", "συχνά", "σπάνια", "πάντα", "ποτέ", "μετά", "πριν"]},
        },
    ],
    11: [
        {
            "emoji": "🗳️",
            "title": "Ο πολίτης",
            "tema": "política",
            "grammar": "μπορώ να… y πρέπει να…",
            "text": """
Αθήνα, πριν από 2.500 χρόνια. Ο πολίτης είναι πάντα άντρας, και ο πατέρας και η μητέρα του είναι από την Αθήνα. Μια γυναίκα δεν μπορεί να είναι πολίτης. Ένας δούλος δεν μπορεί.

Τι μπορεί να κάνει ο πολίτης; Μπορεί να πάει στην Εκκλησία, σε έναν λόφο κοντά στην Ακρόπολη. Εκεί ένας άντρας ρωτάει: «Ποιος θέλει να μιλήσει;» Κάθε πολίτης μπορεί να μιλήσει: δεν χρειάζεται μεγάλο όνομα. Μετά η Εκκλησία ψηφίζει.

Τι πρέπει να κάνει; Πρέπει να πάει στον πόλεμο. Πρέπει να ξέρει τον νόμο. Και πρέπει να βοηθάει την πόλη.

Ένας πολίτης δεν θέλει να ξέρει τίποτα και μένει πάντα στο σπίτι του; Ο Περικλής λέει: αυτός ο άντρας δεν είναι ήσυχος, είναι άχρηστος.
""",
            "gloss": {
                "πολίτης": "ciudadano", "δούλος": "esclavo", "εκκλησία": "asamblea (hoy: iglesia)",
                "λόφο": "colina (ο λόφος)", "ποιος": "quién", "ψηφίζει": "vota",
                "πόλεμο": "guerra (ο πόλεμος)", "νόμο": "ley (ο νόμος)", "ήσυχος": "tranquilo",
                "άχρηστος": "inútil",
            },
            "questions": [
                ["¿Quién puede ser ciudadano?", ["un hombre de padre y madre atenienses", "cualquier persona que viva en Atenas", "solo un hombre rico"],
                 "un hombre de padre y madre atenienses"],
                ["¿Qué puede hacer cualquier ciudadano en la Asamblea?", ["hablar", "pagar", "escribir la ley"], "hablar"],
                ["Después de hablar, ¿qué hace la Asamblea?", ["vota", "le pregunta a Pericles", "va a la guerra"], "vota"],
            ],
            "vf": [
                ["Ο πολίτης πρέπει να πάει στον πόλεμο.", "σωστό"],
                ["Μια γυναίκα μπορεί να μιλήσει στην Εκκλησία.", "λάθος", "Μια γυναίκα δεν μπορεί να είναι πολίτης."],
                ["Ο πολίτης πρέπει να έχει σπίτι στην πόλη.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos que van después de να",
                     "targets": ["είναι", "κάνει", "πάει", "μιλήσει", "ξέρει", "βοηθάει"]},
        },
        {
            "emoji": "🎬",
            "title": "Θέλεις να πάμε σινεμά;",
            "tema": "vida",
            "grammar": "θέλω να…, μπορώ να…, πρέπει να…",
            "text": """
– Γεια σου, Δήμητρα! Τι κάνεις απόψε; Θέλεις να πάμε σινεμά;

– Δεν ξέρω, Κώστα. Πρέπει να διαβάσω: αύριο έχω μάθημα. Τι ταινία θέλεις να δούμε;

– Μια παλιά ελληνική ταινία. Αρχίζει στις εννέα. Μπορούμε να πάμε μαζί με το αυτοκίνητό μου.

– Στις εννέα... Μπορώ να διαβάσω το απόγευμα. Εντάξει, έρχομαι! Πρέπει να πάρουμε εισιτήρια τώρα;

– Όχι, μπορούμε να πάρουμε εκεί. Αλλά πρέπει να είμαστε στο σινεμά στις εννέα παρά τέταρτο.

– Ωραία. Μετά θέλεις να φάμε κάτι; Ξέρω μια καλή ταβέρνα εκεί κοντά.

– Γιατί όχι; Αλλά δεν θέλω να είμαι στο σπίτι πολύ αργά.

– Μπορείς να περιμένεις στην πλατεία στις οκτώ και μισή;

– Ναι, μπορώ. Τα λέμε εκεί!
""",
            "gloss": {
                "απόψε": "esta noche", "σινεμά": "cine", "μάθημα": "clase", "παλιά": "vieja",
                "ελληνική": "griega", "αρχίζει": "empieza", "εντάξει": "está bien, dale",
                "εισιτήρια": "entradas (το εισιτήριο)", "λέμε": "decimos (τα λέμε: nos vemos)",
            },
            "questions": [
                ["¿Qué van a ver?", ["una película griega vieja", "una película griega nueva", "una obra de teatro"], "una película griega vieja"],
                ["¿A qué hora empieza la película?", ["a las nueve", "a las nueve menos cuarto", "a las ocho y media"],
                 "a las nueve"],
                ["¿Dónde se encuentran?", ["en la plaza", "en la taberna", "en la casa de Dimitra"], "en la plaza"],
            ],
            "vf": [
                ["Ο Κώστας έχει αυτοκίνητο.", "σωστό"],
                ["Πρέπει να πάρουν εισιτήρια τώρα.", "λάθος", "Όχι, μπορούμε να πάρουμε εκεί."],
                ["Η ταινία είναι πολύ καλή.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos que van después de να",
                     "targets": ["πάμε", "διαβάσω", "δούμε", "πάρουμε", "φάμε", "περιμένεις", "είμαστε", "είμαι"]},
        },
    ],
    12: [
        {
            "emoji": "⛵",
            "title": "480 π.Χ.: τι θα κάνουν οι Αθηναίοι;",
            "tema": "historia",
            "grammar": "el futuro con θα",
            "text": """
Είναι καλοκαίρι, 480 π.Χ. Οι Πέρσες έρχονται στην Ελλάδα με τον Ξέρξη και με έναν πολύ μεγάλο στρατό. Οι Αθηναίοι φοβούνται. Τι θα κάνουν;

Το μαντείο στους Δελφούς λέει: ένα ξύλινο τείχος θα σώσει την πόλη. Τι είναι αυτό; Ο Θεμιστοκλής έχει μια ιδέα: το ξύλινο τείχος είναι τα πλοία!

Οι Αθηναίοι δεν θα μείνουν στην πόλη. Οι γυναίκες και τα παιδιά θα φύγουν. Οι άντρες θα πάνε με τα πλοία στη Σαλαμίνα, ένα νησί κοντά στην Αθήνα. Εκεί η θάλασσα είναι στενή: ο Ξέρξης έχει πολλά πλοία, αλλά εκεί δεν θα έχουν χώρο.

Οι Πέρσες θα πάρουν την Αθήνα. Αλλά τον Σεπτέμβριο, στη Σαλαμίνα, θα χάσουν.
""",
            "gloss": {
                "π.χ": "antes de Cristo (προ Χριστού)", "στρατό": "ejército (ο στρατός)", "μαντείο": "oráculo",
                "ξύλινο": "de madera", "τείχος": "muralla", "σώσει": "salvar (θα σώσει: va a salvar)",
                "στενή": "angosta", "πολλά": "muchos", "χώρο": "lugar, espacio (ο χώρος)",
                "χάσουν": "perder (θα χάσουν: van a perder)",
            },
            "questions": [
                ["¿De quién es la idea de que el muro son los barcos?", ["de Temístocles", "del oráculo", "de Jerjes"], "de Temístocles"],
                ["¿Qué van a hacer los hombres de Atenas?", ["ir en barco a Salamina", "quedarse en la ciudad", "ir a Delfos"], "ir en barco a Salamina"],
                ["¿Por qué conviene pelear en Salamina?", ["porque el mar es angosto y los muchos barcos de Jerjes no tienen lugar", "porque está lejos de Atenas", "porque ahí llueve mucho"],
                 "porque el mar es angosto y los muchos barcos de Jerjes no tienen lugar"],
            ],
            "vf": [
                ["Οι Αθηναίοι θα φύγουν από την πόλη.", "σωστό"],
                ["Οι Πέρσες δεν θα πάρουν την Αθήνα.", "λάθος", "Οι Πέρσες θα πάρουν την Αθήνα."],
                ["Ο Θεμιστοκλής θα πάει στους Δελφούς.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en futuro (los que van después de θα)",
                     "targets": ["κάνουν", "σώσει", "μείνουν", "φύγουν", "πάνε", "πάρουν", "χάσουν"]},
        },
        {
            "emoji": "🏖️",
            "title": "Τον Αύγουστο θα πάμε στη Νάξο",
            "tema": "vida",
            "grammar": "el futuro con θα",
            "text": """
Τον Αύγουστο η Άννα και ο Γιάννης θα πάνε διακοπές στη Νάξο. Θα φύγουν από τον Πειραιά με το πλοίο στις επτά το πρωί και θα φτάσουν το μεσημέρι. Θα μείνουν δέκα μέρες σε ένα μικρό ξενοδοχείο κοντά στην παραλία.

Τον Αύγουστο στη Νάξο κάνει ζέστη και δεν βρέχει ποτέ. Την πρώτη μέρα θα κολυμπήσουν και θα φάνε φρέσκο ψάρι. Μια μέρα θα πάνε με το λεωφορείο σε ένα ήσυχο χωριό στο βουνό.

Η Άννα είναι έτοιμη: έχει τη βαλίτσα της και τα εισιτήρια. Ο Γιάννης δεν είναι έτοιμος.

– Πού είναι το διαβατήριό μου;

– Δεν χρειάζεσαι διαβατήριο, Γιάννη. Η Νάξος είναι στην Ελλάδα!

– Και πότε θα γυρίσουμε;

– Στις είκοσι. Τη Δευτέρα θα είμαστε στη δουλειά.
""",
            "gloss": {
                "φτάσουν": "llegar (θα φτάσουν: van a llegar)", "μέρες": "días (η μέρα)", "πρώτη": "primera",
                "ήσυχο": "tranquilo", "βουνό": "montaña", "εισιτήρια": "pasajes (το εισιτήριο)",
            },
            "questions": [
                ["¿Dónde van a parar?", ["en un hotel chico, cerca de la playa", "en un pueblo de la montaña", "en la casa de unos amigos"], "en un hotel chico, cerca de la playa"],
                ["¿Cuánto tiempo se van a quedar?", ["diez días", "veinte días", "una semana"], "diez días"],
                ["¿Qué día vuelven?", ["el veinte", "el diez", "el lunes"], "el veinte"],
            ],
            "vf": [
                ["Η Άννα έχει τα εισιτήρια.", "σωστό"],
                ["Τον Αύγουστο στη Νάξο βρέχει πολύ.", "λάθος", "κάνει ζέστη και δεν βρέχει ποτέ"],
                ["Το ξενοδοχείο είναι ακριβό.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en futuro (los que van después de θα)",
                     "targets": ["πάνε", "φύγουν", "φτάσουν", "μείνουν", "κολυμπήσουν", "φάνε", "γυρίσουμε", "είμαστε"]},
        },
    ],
    13: [
        {
            "emoji": "🏃",
            "title": "Ο Μαραθώνας, 490 π.Χ.",
            "tema": "historia",
            "grammar": "el aoristo (el pasado terminado)",
            "text": """
Το 490 π.Χ. οι Πέρσες ήρθαν στην Ελλάδα με 600 πλοία και έφτασαν στον Μαραθώνα, κοντά στην Αθήνα. Οι Αθηναίοι δεν έμειναν στην πόλη: πήγαν εκεί με τον Μιλτιάδη. Ήταν λίγοι, αλλά νίκησαν. Οι Πέρσες πήραν τα πλοία τους και έφυγαν.

Και μετά; Ο θρύλος λέει: ένας Αθηναίος έτρεξε από τον Μαραθώνα στην Αθήνα, είπε «Νικήσαμε!» και πέθανε. Αλλά ο Ηρόδοτος έγραψε για τον Μαραθώνα και δεν έγραψε τίποτα για αυτό. Άλλοι έγραψαν την ιστορία 600 χρόνια μετά.

Σήμερα ο μαραθώνιος είναι 42 χιλιόμετρα. Ο πρώτος έγινε στην Αθήνα το 1896: ένας Έλληνας, ο Σπύρος Λούης, έφτασε πρώτος.
""",
            "gloss": {
                "π.χ": "antes de Cristo (προ Χριστού)", "νίκησαν": "ganaron (νικάω: ganar, vencer)",
                "θρύλος": "leyenda", "έτρεξε": "corrió (τρέχω: correr)", "πέθανε": "murió",
                "ιστορία": "historia", "μαραθώνιος": "maratón", "χιλιόμετρα": "kilómetros",
                "πρώτος": "primero", "έγινε": "se hizo, tuvo lugar",
            },
            "questions": [
                ["¿Qué hicieron los atenienses cuando llegaron los persas?", ["fueron a Maratón con Milcíades", "se quedaron en la ciudad", "se fueron en barco"],
                 "fueron a Maratón con Milcíades"],
                ["¿Quién es Spiros Luis?", ["el que ganó la primera maratón", "un soldado de Milcíades", "un historiador antiguo"], "el que ganó la primera maratón"],
                ["¿Cuándo escribieron otros la historia del que corrió hasta Atenas?", ["600 años después", "ese mismo año", "en 1896"], "600 años después"],
            ],
            "vf": [
                ["Οι Πέρσες έφυγαν με τα πλοία τους.", "σωστό"],
                ["Οι Πέρσες νίκησαν στον Μαραθώνα.", "λάθος", "Ήταν λίγοι, αλλά νίκησαν."],
                ["Ο Μιλτιάδης πέθανε στον Μαραθώνα.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en aoristo (pasado)",
                     "targets": ["ήρθαν", "έφτασαν", "πήγαν", "πήραν", "έφυγαν", "είπε", "έγραψε", "έφτασε", "νίκησαν", "νικήσαμε", "έμειναν", "έτρεξε", "πέθανε", "έγραψαν", "έγινε"]},
        },
        {
            "emoji": "🎉",
            "title": "Τι έκανα το Σαββατοκύριακο",
            "tema": "vida",
            "grammar": "el aoristo (el pasado terminado)",
            "text": """
Το Σάββατο ξύπνησα αργά. Ήπια έναν καφέ, διάβασα λίγο και το μεσημέρι πήγα στην αγορά. Αγόρασα ψάρι και λαχανικά και έφαγα στο σπίτι με την αδελφή μου.

Το απόγευμα πήγαμε μαζί στο μουσείο και είδαμε πράγματα από την αρχαία Αθήνα. Το βράδυ ο φίλος μου ο Πέτρος έκανε ένα πάρτι. Ήρθαν πολλοί φίλοι, ακούσαμε μουσική και μιλήσαμε πολύ. Γύρισα στο σπίτι στις τρεις!

Την Κυριακή κάναμε μια εκδρομή στη θάλασσα. Ξαφνικά άρχισε να βρέχει. Δεν κολυμπήσαμε, αλλά φάγαμε πολύ καλά σε ένα εστιατόριο. Στο λεωφορείο έχασα το κινητό μου! Ευτυχώς μια κυρία βρήκε το κινητό κάτω από μια καρέκλα.

Χθες το βράδυ ήμουν πολύ κουρασμένος, αλλά το Σαββατοκύριακο ήταν τέλειο.
""",
            "gloss": {
                "πράγματα": "cosas (το πράγμα)", "αρχαία": "antigua", "πολλοί": "muchos",
                "μουσική": "música", "ευτυχώς": "por suerte", "κυρία": "señora",
                "κάτω": "abajo (κάτω από: debajo de)",
            },
            "questions": [
                ["¿Con quién fue al museo?", ["con su hermana", "con Petros", "solo"], "con su hermana"],
                ["¿A qué hora volvió a casa el sábado?", ["a las tres", "a las doce", "no se dice"], "a las tres"],
                ["¿Qué pasó con el celular?", ["lo perdió en el colectivo y una señora lo encontró", "se le mojó con la lluvia", "lo dejó en el restaurante"],
                 "lo perdió en el colectivo y una señora lo encontró"],
            ],
            "vf": [
                ["Την Κυριακή άρχισε να βρέχει.", "σωστό"],
                ["Το Σάββατο ξύπνησε νωρίς.", "λάθος", "Το Σάββατο ξύπνησα αργά."],
                ["Στο εστιατόριο έφαγαν ψάρι.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en aoristo en la persona de «yo» (terminan en -α)",
                     "targets": ["ξύπνησα", "ήπια", "διάβασα", "πήγα", "αγόρασα", "έφαγα", "γύρισα", "έχασα"]},
        },
    ],
}
