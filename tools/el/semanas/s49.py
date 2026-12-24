# -*- coding: utf-8 -*-
"""Semana 49 — Με ακούτε;  La escucha larga: las señales que ordenan una charla
(πρώτον, στη συνέχεια, πάμε τώρα σε, συνοψίζοντας, τέλος), la reformulación
(δηλαδή, με άλλα λόγια, εννοώ, θέλω να πω), pedir que repitan y aclaren (με
ακούτε;, μπορείτε να το επαναλάβετε;, αν κατάλαβα καλά), las muletillas y la
lengua que se acorta; el léxico de la salud y la ciencia.  Recuadro, solo
reconocer: el griego de Chipre (έν, ίντα, τζαι), el de Creta y el Greeklish."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

_PERDON = ["Με συγχωρείτε", "Συγγνώμη"]
_PEDIR = ["Μπορείτε", "Θα μπορούσατε"]
_FUERTE = ["%s, δεν άκουσα καλά. %s να μιλήσετε %sπιο δυνατά;" % (a, b, c)
           for a in _PERDON for b in _PEDIR for c in ("λίγο ", "")]

WEEK = {
    "week": 49,
    "title": "Με ακούτε;",
    "level": "C1",
    "focus": "Ya leés diarios, leyes y a Kavafis. Pero una entrevista de radio de ocho minutos, una clase o un pódcast todavía te pasan por encima: hablan rápido, se corrigen, dicen *ε…, λοιπόν, κοιτάξτε* y vuelven a empezar. Esta semana aprendés a seguir un discurso largo: los carteles que lo ordenan, la reformulación que te da una segunda oportunidad, las muletillas que podés dejar pasar y cómo pedir que te repitan. Con eso, el léxico de la salud y de la ciencia, y las otras voces del griego: Chipre, Creta y el Greeklish de los mensajes.",
    "fare": "Seguir una entrevista, una clase o un pódcast largo y tomar notas; pedir que te repitan o te aclaren; hablar de salud y de ciencia; reconocer el griego de Chipre y de Creta y pasar el Greeklish a griego; y leer la historia de Chipre desde 1960 y una entrevista sobre cómo se prueba una vacuna.",
    "tema": "La escucha larga: πρώτον, στη συνέχεια, πάμε τώρα σε, συνοψίζοντας, τέλος / τελικά; δηλαδή, με άλλα λόγια, εννοώ / σημαίνει; με ακούτε;, επαναλαμβάνω, διακόπτω, αν κατάλαβα καλά; las muletillas (ε, λοιπόν, κοιτάξτε, βασικά, έτσι;) y la elisión; la salud y la ciencia (η μέθοδος, ο ασθενής, το σύμπτωμα); el griego de Chipre y de Creta, el Greeklish; Chipre, 1960-2004",
    "keys": [
        "Una charla larga tiene carteles: *Θα σας μιλήσω για…* (anuncia), *πρώτον, δεύτερον, στη συνέχεια* (enumera), *πάμε τώρα σε…* (cambia de tema), *συνοψίζοντας, κλείνοντας* (cierra).",
        "*τέλος* es «por último» en una lista; *τελικά*, «al final, resultó que»; *τέλος πάντων*, «en fin».",
        "*δηλαδή, με άλλα λόγια, θέλω να πω, εννοώ* anuncian que lo mismo viene dicho otra vez, más simple: si te perdiste la primera, esperá la segunda.",
        "Una persona *εννοεί* (quiere decir); una palabra *σημαίνει* (significa): *Τι εννοείτε;* pero *Τι σημαίνει αυτή η λέξη;*",
        "Para pedir: *Με ακούτε; Μπορείτε να το επαναλάβετε; Θα μπορούσατε να μιλήσετε πιο αργά; Αν κατάλαβα καλά, …*",
        "Las muletillas (*ε, λοιπόν, κοιτάξτε, βασικά, ξέρετε, έτσι;*) no traen información: al tomar notas, dejalas pasar.",
        "La ciencia habla griego, con trampas: *η μέθοδος* es femenina, *ο ασθενής* hace *οι ασθενείς*, *το άτομο* es también «la persona» y *το εγκεφαλικό* es el ACV.",
    ],
    "lesson": {
        "intro": "Leer te da tiempo: volvés atrás, buscás la palabra, releés. Escuchar no: la voz sigue. Por eso una entrevista de radio, una clase o un pódcast de cinco a ocho minutos es otro deporte, y no se gana entendiendo cada palabra, sino sabiendo **dónde mirar**. El que habla te ayuda más de lo que parece: anuncia lo que va a decir, numera, avisa cuando cambia de tema, repite lo importante con otras palabras y al final resume. El castellano hace lo mismo («en primer lugar», «o sea», «para cerrar»), así que tu oído ya sabe buscar esas señales; solo te falta reconocerlas en griego. Esta semana, en tres partes: los carteles de una charla larga y cómo pedir que te repitan; lo que es propio de lo oral (muletillas, palabras que se comen) y el léxico de la salud y la ciencia, que es el de tantas entrevistas; y, para reconocer, las otras voces del griego: Chipre, Creta y el Greeklish.",
        "parts": [
            {"h": "Seguir una charla larga: carteles, reformulación y pedidos", "blocks": [0, 1, 2]},
            {"h": "Lo oral y la ciencia: muletillas, elisiones y palabras de la salud", "blocks": [3, 4]},
            {"h": "Otras voces: Chipre, Creta y el Greeklish (solo reconocer)", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Πρώτον… Πάμε τώρα… Συνοψίζοντας: los carteles de una charla",
                "r": "El que da una clase o contesta una entrevista larga va dejando carteles, como en castellano. **Anuncia**: *Θα σας μιλήσω για…* (les voy a hablar de…), *Σήμερα θα δούμε…* (hoy vamos a ver…). **Enumera**: *πρώτον, δεύτερον, τρίτον*, *πρώτα απ' όλα* (antes que nada), *στη συνέχεια* (a continuación), *έπειτα* (después), y para el último punto, **τέλος** (por último). **Cambia de tema**: *Πάμε τώρα σε…* (vamos ahora a…), *Περνάμε στο δεύτερο θέμα*. **Cierra**: *συνοψίζοντας* (resumiendo), *κλείνοντας* o *για να κλείσω* (para cerrar), *με λίγα λόγια* (en pocas palabras). Fijate en los gerundios de la semana 30: *συνοψίζοντας* viene de *συνοψίζω* (resumir), *κλείνοντας* de *κλείνω*. Cuando oís uno de estos carteles, anotá un número o una flecha: es el esqueleto de tus notas.",
                "table": {"head": ["Para qué", "Griego", "Castellano"], "rows": [
                    ["anunciar", "Θα σας μιλήσω για τον εγκέφαλο.", "Les voy a hablar del cerebro."],
                    ["enumerar", "Πρώτον… Δεύτερον… Στη συνέχεια… Τέλος…", "Primero… Segundo… A continuación… Por último…"],
                    ["cambiar de tema", "Πάμε τώρα στην πρόληψη.", "Vamos ahora a la prevención."],
                    ["resumir", "Συνοψίζοντας: …", "Resumiendo: …"],
                    ["cerrar", "Κλείνοντας, θα ήθελα να πω ότι…", "Para cerrar, quisiera decir que…"],
                ]},
                "ex": [
                    ["*Σήμερα θα δούμε* τρία πράγματα για τον ύπνο.", "Hoy vamos a ver tres cosas sobre el sueño."],
                    ["*Πρώτον*, η διατροφή. *Δεύτερον*, ο ύπνος. *Τέλος*, το άγχος.", "Primero, la alimentación. Segundo, el sueño. Por último, el estrés."],
                    ["*Πάμε τώρα* στο δεύτερο θέμα μας, την πρόληψη.", "Vamos ahora a nuestro segundo tema, la prevención."],
                    ["*Συνοψίζοντας*: η πρόληψη είναι η καλύτερη θεραπεία.", "Resumiendo: la prevención es el mejor tratamiento."],
                    ["*Κλείνοντας*, θα ήθελα να σας ευχαριστήσω.", "Para cerrar, quisiera agradecerles."],
                ],
                "warn": "«Finalmente» tiene tres caras en griego. Para el último punto de una lista va **τέλος**: *Τέλος, το άγχος.* **τελικά** es «al final, resultó que»: *Τελικά δεν ήρθε* (al final no vino), no numera nada. Y *τέλος πάντων* (semana 46) es «en fin», para cortar un tema. Si en una lista oís *τελικά*, no es el último punto: es una conclusión.",
                "tip": "*συνοψίζω* viene de *η σύνοψη*, la «sinopsis» del castellano: *συν* (junto) + *όψη* (vista), «ver todo junto». Es la misma *όψη* de «óptica» y «miopía».",
                "q": [
                    q("En una lista, «por último, el estrés» es…", "Τέλος, το άγχος.", ["Τέλος, το άγχος.", "Τελικά, το άγχος.", "Τέλος πάντων, το άγχος."],
                      why="*Τέλος*, al principio, cierra una lista. *Τελικά* es «al final resultó que»."),
                    q("*Πάμε τώρα στο δεύτερο θέμα* quiere decir que el que habla…", "cambia de tema", ["cambia de tema", "resume lo que dijo", "pide que le repitan"],
                      why="*Πάμε στο* es «pasemos a»: abre otro punto. Resumir es *συνοψίζοντας*."),
                    q("*Συνοψίζοντας* es…", "resumiendo", ["resumiendo", "repitiendo", "interrumpiendo"],
                      why="De *σύνοψη*, sinopsis: ver todo junto. Repetir es *επαναλαμβάνω*."),
                ],
            },
            {
                "h": "Δηλαδή, με άλλα λόγια: cuando lo dicen dos veces",
                "r": "Lo oral se repite, y eso te salva. Cuando el que habla siente que fue difícil, lo vuelve a decir más simple, y lo avisa: **δηλαδή** (es decir, o sea), **με άλλα λόγια** (en otras palabras), **θέλω να πω** y **εννοώ** (quiero decir), **πιο απλά** (más simple), **για παράδειγμα** o *ας πούμε* (por ejemplo), **όπως είπα και πριν** (como dije antes), **το ξαναλέω** (lo repito). Si te perdiste la frase difícil, esperá la que viene después del *δηλαδή*: suele ser la misma idea en palabras de todos los días. Y lo que se repite dos o tres veces en una charla es casi siempre lo que hay que anotar. El verbo **εννοώ** (εννοείς, εννοεί; aoristo *εννόησα*) es «querer decir» y se conjuga como *μπορώ*: *Τι εννοείτε;* (¿qué quiere decir?).",
                "table": {"head": ["Griego", "Castellano", "Qué anuncia"], "rows": [
                    ["δηλαδή", "es decir, o sea", "lo mismo, más claro"],
                    ["με άλλα λόγια", "en otras palabras", "lo mismo, dicho de otro modo"],
                    ["θέλω να πω / εννοώ", "quiero decir", "una corrección o una aclaración"],
                    ["πιο απλά", "más simple", "la versión fácil"],
                    ["για παράδειγμα / ας πούμε", "por ejemplo", "un caso concreto"],
                    ["όπως είπα και πριν", "como dije antes", "algo importante que vuelve"],
                ]},
                "ex": [
                    ["Ο ιός αλλάζει συνέχεια· *δηλαδή*, το εμβόλιο πρέπει να αλλάζει κι αυτό.", "El virus cambia todo el tiempo; o sea, la vacuna también tiene que cambiar."],
                    ["*Με άλλα λόγια*: δεν ξέρουμε ακόμα.", "En otras palabras: todavía no sabemos."],
                    ["Ήταν ένα μικρό πείραμα, *θέλω να πω*, με λίγους ανθρώπους.", "Fue un experimento chico, quiero decir, con poca gente."],
                    ["— Τι *εννοείτε* με αυτό; — *Εννοώ* ότι χρειαζόμαστε περισσότερα δεδομένα.", "— ¿Qué quiere decir con eso? — Quiero decir que necesitamos más datos."],
                    ["*Όπως είπα και πριν*, η πρόληψη είναι το πιο σημαντικό.", "Como dije antes, la prevención es lo más importante."],
                ],
                "warn": "*εννοώ* no es «entender» (eso es *καταλαβαίνω*): es «querer decir». Y lo dice **una persona**: *Τι εννοείτε;* Cuando preguntás por **una palabra**, el verbo es *σημαίνει*: *Τι σημαίνει «διάγνωση»;*, no *Τι εννοεί «διάγνωση»;*. El castellano usa «querer decir» para las dos cosas («¿qué quiere decir esta palabra?»); el griego no.",
                "tip": "*εννοώ* y *η έννοια* (el concepto) vienen de *ο νους*, la mente: la misma raíz de *το νόημα* (el sentido, semana 48) y de la «paranoia» del castellano (*παρά* + *νους*: la mente que se va de costado).",
                "q": [
                    q("«¿Qué significa la palabra *σύμπτωμα*?» es…", "Τι σημαίνει η λέξη «σύμπτωμα»;", ["Τι σημαίνει η λέξη «σύμπτωμα»;", "Τι εννοεί η λέξη «σύμπτωμα»;", "Τι καταλαβαίνει η λέξη «σύμπτωμα»;"],
                      why="Las palabras *σημαίνουν*; las personas *εννοούν*, quieren decir."),
                    q("Lo que viene después de *δηλαδή* suele ser…", "la misma idea, más simple", ["la misma idea, más simple", "un tema nuevo", "una pregunta al público"],
                      why="*Δηλαδή* es «es decir»: si te perdiste la primera, ahí viene de nuevo, más fácil."),
                    q("*Εννοώ ότι…* es…", "Quiero decir que…", ["Quiero decir que…", "Entiendo que…", "Pienso que…"],
                      why="*εννοώ* es «quiero decir»; *καταλαβαίνω* es entender y *νομίζω*, pensar."),
                ],
            },
            {
                "h": "Με ακούτε; Pedir que repitan y aclarar",
                "r": "En una videollamada, en una clase o por teléfono vas a necesitar estas frases. Para saber si te oyen: **Με ακούτε;** (¿me escuchan?, ¿me oye?) o **Ακούγομαι;** (¿se me escucha?). Cuando no entendiste: **Με συγχωρείτε, δεν άκουσα καλά**; **Ορίστε;** con tono de pregunta (¿perdón?, ¿cómo?, semana 5); **Μπορείτε να το επαναλάβετε;** (¿puede repetirlo?), del verbo **επαναλαμβάνω** (repetir; *επανέλαβα, να επαναλάβω*); **Θα μπορούσατε να μιλήσετε λίγο πιο αργά / πιο δυνατά;** (más despacio, más fuerte; el *θα* de cortesía de la semana 32). Para comprobar lo que entendiste, la mejor frase de todas: **Αν κατάλαβα καλά, …** (si entendí bien, …). Y el que entrevista usa otras: **Πείτε μας…** (cuéntenos), **Να σας ρωτήσω κάτι;**, **Να σας διακόψω για λίγο;** (¿lo interrumpo un momento?), de **διακόπτω** (interrumpir; *διέκοψα, να διακόψω*).",
                "table": {"head": ["Situación", "Griego", "Castellano"], "rows": [
                    ["¿me oyen?", "Με ακούτε; / Ακούγομαι;", "¿Me escuchan? / ¿Se me escucha?"],
                    ["no oí", "Με συγχωρείτε, δεν άκουσα καλά.", "Perdón, no escuché bien."],
                    ["que repita", "Μπορείτε να το επαναλάβετε;", "¿Puede repetirlo?"],
                    ["más despacio", "Θα μπορούσατε να μιλήσετε πιο αργά;", "¿Podría hablar más despacio?"],
                    ["comprobar", "Αν κατάλαβα καλά, …", "Si entendí bien, …"],
                    ["interrumpir", "Να σας διακόψω για λίγο;", "¿Lo interrumpo un momento?"],
                ]},
                "ex": [
                    ["*Με ακούτε;* Η σύνδεση δεν είναι πολύ καλή.", "¿Me escuchan? La conexión no es muy buena."],
                    ["Με συγχωρείτε, *μπορείτε να το επαναλάβετε*;", "Perdón, ¿puede repetirlo?"],
                    ["*Θα μπορούσατε να μιλήσετε* λίγο πιο αργά;", "¿Podría hablar un poco más despacio?"],
                    ["*Αν κατάλαβα καλά*, το πείραμα κράτησε δύο χρόνια.", "Si entendí bien, el experimento duró dos años."],
                    ["*Να σας διακόψω* για λίγο; Τι εννοείτε «μικρό δείγμα»;", "¿Lo interrumpo un momento? ¿Qué quiere decir «una muestra chica»?"],
                ],
                "warn": "«¿Se me escucha?» no es *Με ακούγεται;*: el griego dice *Ακούγομαι;* (en pasiva: «¿soy oído?») o *Με ακούτε;* El «se» castellano no se traduce. Y un *Επαναλάβετε!* seco suena a orden de profesor: pedilo con *Μπορείτε να…* o *Θα μπορούσατε να…*.",
                "tip": "*επαναλαμβάνω* está hecho de *επί* + *ανά* + *λαμβάνω* (tomar): «volver a tomar». La retórica llama «epanalepsis» a repetir una palabra al principio y al final de una frase: el mismo verbo.",
                "q": [
                    q("«¿Se me escucha?» es…", "Ακούγομαι;", ["Ακούγομαι;", "Με ακούγεται;", "Ακούτε;"],
                      why="*-ομαι* es «se me»: *ακούγομαι*, me oyen; *Ακούτε;* es «¿oyen?»."),
                    q("Para comprobar lo que entendiste decís…", "Αν κατάλαβα καλά, …", ["Αν κατάλαβα καλά, …", "Τελικά, …", "Τέλος, …"],
                      why="«Si entendí bien…» y repetís lo que creés. *Τέλος* y *τελικά* ordenan, no preguntan."),
                ],
            },
            {
                "h": "Ε…, λοιπόν, κοιτάξτε: las muletillas y la lengua que se come sílabas",
                "r": "Nadie habla como escribe. En una entrevista vas a oír **muletillas**, palabras que llenan el silencio mientras se piensa y no traen información: **ε…** (eh…), **λοιπόν** (bueno, entonces; abre o retoma), **κοιτάξτε** / **κοίτα** (miren, mirá; anuncia una explicación), **ξέρετε** / **ξέρεις** (¿sabés?), **βασικά** (básicamente), **ουσιαστικά** (en el fondo), **κάπως έτσι** (algo así), **έτσι;** o **σωστά;** al final (¿no?, ¿cierto?), y las de la semana 46 (*ας πούμε, τέλος πάντων*). Al tomar notas, dejalas pasar. Lo oral además **se come sílabas**, con el apóstrofo de la semana 38: *μου 'πε* (μου είπε), *θα 'ρθει* (θα έρθει), *το 'χω* (το έχω), *πού 'ναι;* (πού είναι;). Y empieza frases que no termina: *Το εμβόλιο… δηλαδή, η μελέτη για το εμβόλιο…*. Para tus notas, el truco es el **estilo nominal** de la semana 42: no escribas *Το πείραμα κράτησε δύο χρόνια*, escribí *πείραμα: 2 χρόνια*.",
                "table": {"head": ["Muletilla", "Para qué", "Castellano"], "rows": [
                    ["ε…", "pensar", "eh…"],
                    ["λοιπόν", "abrir, retomar", "bueno, entonces"],
                    ["κοιτάξτε / κοίτα", "anunciar una explicación", "miren / mirá"],
                    ["ξέρετε / ξέρεις", "buscar complicidad", "¿sabés?"],
                    ["βασικά, ουσιαστικά", "ganar tiempo", "básicamente, en el fondo"],
                    ["έτσι; / σωστά;", "pedir acuerdo", "¿no?, ¿cierto?"],
                ]},
                "ex": [
                    ["*Λοιπόν*, πού είχαμε μείνει;", "Bueno, ¿dónde habíamos quedado?"],
                    ["*Κοιτάξτε*, το θέμα είναι πιο απλό απ' ό,τι φαίνεται.", "Miren, el tema es más simple de lo que parece."],
                    ["*Ε… βασικά*, ο ιός αλλάζει πολύ γρήγορα, *έτσι;*", "Eh… básicamente, el virus cambia muy rápido, ¿no?"],
                    ["*Μου 'πε* ότι *θα 'ρθει* αύριο.", "Me dijo que viene mañana."],
                    ["*Το 'χω* ακούσει, αλλά δεν ξέρω *πού 'ναι*.", "Lo escuché nombrar, pero no sé dónde queda."],
                ],
                "warn": "*λοιπόν* no es el «luego» de un razonamiento escrito: en la charla es «bueno, entonces». Para una conclusión en un texto serio van *επομένως* o *συνεπώς* (semana 41). Y no copies las muletillas cuando escribís: en un mail formal, *βασικά* y *κοιτάξτε* sobran.",
                "tip": "*λοιπόν* era en griego antiguo *το λοιπόν*, «lo que queda, lo restante»: «en lo que queda…», «entonces». Lo seguís viendo en *κ.λπ.*, *και λοιπά*, «y lo demás»: el «etcétera» griego.",
                "q": [
                    q("¿Cuál de estas palabras no trae información y podés dejar fuera de tus notas?", "βασικά", ["βασικά", "εμβόλιο", "δύο χρόνια"],
                      why="*βασικά* es una muletilla, «básicamente»; las otras dos son datos."),
                    q("*Θα 'ρθει* es…", "θα έρθει", ["θα έρθει", "θα είναι", "θα έρχεται"],
                      why="Se comió la *έ-* de *έρθει*, «va a venir»."),
                    q("En un texto formal, «por lo tanto» es mejor…", "επομένως", ["επομένως", "λοιπόν", "κοιτάξτε"],
                      why="*Επομένως* es de lengua cuidada. *Λοιπόν* sirve, pero en la charla suena a «bueno…»."),
                ],
            },
            {
                "h": "Η διάγνωση, ο ασθενής: la ciencia habla griego, con trampas",
                "r": "Las entrevistas largas suelen ser de salud y de ciencia, y ahí el castellano te regala medio diccionario: *η διάγνωση* (diagnóstico), *το σύμπτωμα* (síntoma), *η θεραπεία* (terapia), *ο εγκέφαλος* (encéfalo: el cerebro), *ο πνεύμονας* (el pulmón: neumonía), *ο καρκίνος* (carcinoma: el cáncer), *το μικρόβιο*, *η πανδημία*, *ο πλανήτης*. Pero ojo con cuatro trampas. **El género**: *η μέθοδος* es femenina, aunque termine en -ος, como *η οδός*. **La declinación culta**: *ο ασθενής* (el paciente) se declina como un adjetivo en -ής: *του ασθενούς, οι ασθενείς, των ασθενών*; *το σύμπτωμα* hace *του συμπτώματος, τα συμπτώματα* (semana 34). **El sentido**: *η θεραπεία* es cualquier «tratamiento», no solo la terapia; *το άτομο* es el átomo y también **la persona** (*δέκα ευρώ το άτομο*, diez euros por persona); *το εγκεφαλικό* es el ACV, y *η πίεση* es también la presión arterial (*μου μέτρησε την πίεση*, me tomó la presión). **La palabra que no esperás**: *η εγχείρηση* es la operación (en el quirófano), *το έμφραγμα* el infarto, *το άγχος* el estrés o la ansiedad.",
                "table": {"head": ["Griego", "Formas", "Castellano"], "rows": [
                    ["η μέθοδος", "της μεθόδου, οι μέθοδοι", "el método (¡femenino!)"],
                    ["ο ασθενής", "του ασθενούς, οι ασθενείς", "el paciente"],
                    ["το σύμπτωμα", "του συμπτώματος, τα συμπτώματα", "el síntoma"],
                    ["η διάγνωση", "της διάγνωσης, οι διαγνώσεις", "el diagnóstico"],
                    ["ο ιός", "του ιού, οι ιοί", "el virus"],
                    ["το άτομο", "του ατόμου, τα άτομα", "el átomo; la persona"],
                    ["το εγκεφαλικό", "του εγκεφαλικού", "el ACV"],
                ]},
                "ex": [
                    ["*Η* καινούργια *μέθοδος* είναι πιο γρήγορη.", "El método nuevo es más rápido."],
                    ["Οι *ασθενείς* περιμένουν τη *διάγνωση*.", "Los pacientes esperan el diagnóstico."],
                    ["Ποια είναι τα *συμπτώματα* της ασθένειας;", "¿Cuáles son los síntomas de la enfermedad?"],
                    ["Το δείπνο κοστίζει τριάντα ευρώ *το άτομο*.", "La cena cuesta treinta euros por persona."],
                    ["Ο παππούς μου έπαθε *εγκεφαλικό* πέρσι.", "Mi abuelo tuvo un ACV el año pasado."],
                ],
                "warn": "*η μέθοδος* lleva artículo y adjetivo femeninos: *μια καινούργια μέθοδος*, no *ένας καινούργιος μέθοδος*. Y *ο ασθενής* no hace *οι ασθενής* en plural: el plural es *οι ασθενείς*, con -είς, como *οι συγγενείς*.",
                "tip": "*η εγχείρηση* tiene adentro *η χείρ*, la mano: operar es «poner las manos». Es la misma mano de la «cirugía» (*χειρουργία*, trabajo con la mano) y del «quiropráctico». Y *ο πνεύμονας* viene de *πνέω*, soplar: el de «neumonía» y «neumático».",
                "q": [
                    q("«Un método nuevo» es…", "μια καινούργια μέθοδος", ["μια καινούργια μέθοδος", "ένας καινούργιος μέθοδος", "ένα καινούργιο μέθοδο"],
                      why="*μέθοδος* es femenina aunque termine en *-ος*: *μια καινούργια*."),
                    q("«Los pacientes» es…", "οι ασθενείς", ["οι ασθενείς", "οι ασθενής", "οι ασθενών"],
                      why="*ασθενής* hace el plural en *-είς*: *ασθενείς*."),
                    q("*δέκα ευρώ το άτομο* es…", "diez euros por persona", ["diez euros por persona", "diez euros el átomo", "diez euros cada uno de los objetos"],
                      why="*άτομο* es «lo que no se divide»: el átomo y también una persona."),
                ],
            },
            {
                "h": "Ίντα κάμνεις; El griego de Chipre (solo reconocer)",
                "r": "En Chipre se escribe y se enseña el griego estándar (el de las noticias y de la escuela), pero en la calle se habla **το κυπριακό ιδίωμα**, el habla de Chipre, con su propia **προφορά**. Si escuchás una entrevista a un grecochipriota (*ο Ελληνοκύπριος*), vas a reconocer el griego, pero con estas diferencias. **ίντα** es *τι*: *Ίντα κάμνεις;* (Τι κάνεις;); y *κάμνω* es *κάνω*. **έν** es *είναι*: *Πού έν ο Γιώργος;* (Πού είναι ο Γιώργος;); y también se oye *εν* por *δεν*: *Εν ξέρω* (Δεν ξέρω). La κ delante de ε, ι suena como nuestra «ch», y se escribe **τζ**: *τζαι* es *και*. Las consonantes dobles se pronuncian dobles, como en italiano: *θάλασσα* con una σ larga. Y *λαλώ* es *λέω*: *Ίντα λαλείς;* (Τι λες;). No hace falta que lo hables; alcanza con no perderte.",
                "table": {"head": ["Chipre", "Griego de Atenas", "Castellano"], "rows": [
                    ["Ίντα κάμνεις;", "Τι κάνεις;", "¿Qué hacés?, ¿cómo estás?"],
                    ["Πού έν ο Γιώργος;", "Πού είναι ο Γιώργος;", "¿Dónde está Yorgos?"],
                    ["Εν ξέρω.", "Δεν ξέρω.", "No sé."],
                    ["εγώ τζαι εσύ", "εγώ και εσύ", "yo y vos"],
                    ["Ίντα λαλείς;", "Τι λες;", "¿Qué decís?"],
                ]},
                "ex": [
                    ["*Ίντα κάμνεις*, Μαρία;", "¿Cómo estás, María? (Τι κάνεις;)"],
                    ["*Πού έν* το σπίτι σου;", "¿Dónde está tu casa? (Πού είναι;)"],
                    ["Εγώ *τζαι* η Άννα πάμε στη Λεμεσό.", "Ana y yo vamos a Limasol. (και)"],
                    ["*Εν ξέρω*, ρώτα τον Νίκο.", "No sé, preguntale a Nikos. (Δεν ξέρω)"],
                ],
                "warn": "Estas formas no son errores: son otra variedad del griego, con siglos de historia. Pero son **para reconocer**: en un examen o en un mail escribís *τι, είναι, και, δεν*. Y no confundas el *έν* chipriota (es) con el *εν* culto de la semana 40 (*εν τω μεταξύ*), que es «en».",
                "tip": "El chipriota conserva cosas que el griego de Atenas perdió: las consonantes dobles pronunciadas, como en el griego antiguo, y muchas ν finales (*να φάμεν*). Por eso a un ateniense le suena antiguo y rural a la vez. *το ιδίωμα* viene de *ίδιος*, «propio»: el habla propia de un lugar, como el «idioma» y el «idiotismo» del castellano.",
                "q": [
                    q("*Ίντα κάμνεις;* es, en griego de Atenas…", "Τι κάνεις;", ["Τι κάνεις;", "Πού είσαι;", "Πότε έρχεσαι;"],
                      why="*Ίντα* es *τι* y *κάμνεις*, *κάνεις*: ¿cómo andás?"),
                    q("*τζαι* es…", "και", ["και", "τι", "δεν"],
                      why="En Chipre, la κ delante de «e» se ablanda: *και* se vuelve *τζαι*."),
                ],
            },
            {
                "h": "Creta y el Greeklish: ίντα, κουζουλός y «8a ertheis?»",
                "r": "**Creta** tiene un habla muy viva, y los cretenses la usan con orgullo. También ahí *ίντα* (o *ήντα*) es *τι*: *Ίντα θες;* (¿qué querés?). Como en Chipre, la κ delante de ε, ι suena a menudo como una «ch» (*τσαι* por *και*). Hay palabras propias, como **κουζουλός** (loco), y muchos apellidos terminan en **-άκης** (*Καζαντζάκης*, *Θεοδωράκης*). Se canta la **μαντινάδα**, dos versos de quince sílabas que riman, muchas veces improvisados, con la lira cretense. Si alguien tiene *κρητική προφορά* (acento cretense), lo reconocés por esa «ch» y por la melodía. El **Greeklish** (*Greek* + *English*) es otra cosa: el griego escrito con letras latinas, como se escribía en los celulares y en internet de los años noventa, cuando las pantallas no tenían letras griegas. Todavía se ve en mensajes: *Ti kaneis? 8a ertheis avrio?* Hay dos maneras de transcribir: por el **sonido** (*i* para η, ι, υ, ει, οι; *th* para θ; *ks* para ξ) y por la **forma** de la letra (*8* para θ, *3* para ξ, *w* para ω, *x* para χ). Para pasarlo a griego tenés que saber la palabra: elegir entre η, ι, υ, ει, οι, entre ο y ω, poner el acento y el «;».",
                "table": {"head": ["Greeklish", "Letra", "Ejemplo", "Griego"], "rows": [
                    ["8 / th", "θ", "8a / tha", "θα"],
                    ["3 / ks", "ξ", "3erw / kserw", "ξέρω"],
                    ["w / o", "ω / ο", "kalw", "καλώ"],
                    ["x / h", "χ", "exw", "έχω"],
                    ["i", "η, ι, υ, ει, οι", "kaneis", "κάνεις"],
                    ["ps", "ψ", "psomi", "ψωμί"],
                ]},
                "ex": [
                    ["*Ίντα* θες, κουμπάρε;", "¿Qué querés, compadre? (Creta: Τι θες;)"],
                    ["Αυτός είναι *κουζουλός*!", "¡Ese está loco! (Creta)"],
                    ["Μιλάει με *κρητική προφορά*.", "Habla con acento cretense."],
                    ["*Ti kaneis? 8a ertheis avrio?* → Τι κάνεις; Θα έρθεις αύριο;", "¿Cómo estás? ¿Venís mañana?"],
                ],
                "warn": "Pasar Greeklish a griego es justo lo difícil para un hispanohablante: *kaneis* puede ser *κάνεις* (hacés) o *κανείς* (nadie), según dónde va el acento, y la *i* puede ser cinco letras distintas. No adivines: pensá qué palabra es y cómo se escribe. Y una pregunta en griego termina en «;», aunque el Greeklish ponga «?».",
                "tip": "El griego en letras latinas es más viejo que internet: en las islas del Egeo, los griegos católicos de Quíos, Siros o Naxos escribieron durante siglos su griego con el alfabeto latino. A esa escritura se la llamó *φραγκοχιώτικα*, «el griego de los francos de Quíos».",
                "q": [
                    q("En Greeklish, *8a* es…", "θα", ["θα", "βα", "να"],
                      why="El 8 se parece a la *θ*: *8a* es *θα*."),
                    q("*κουζουλός* es…", "loco", ["loco", "triste", "rico"],
                      why="*Κουζουλός* es loco, en Creta. Se oye, no hace falta decirlo."),
                ],
            },
        ],
    },
    "vocab": [
        ["η επιστήμη", "la ciencia", "Η επιστήμη δεν δίνει πάντα γρήγορες απαντήσεις."],
        ["ο επιστήμονας", "el científico", "Ο επιστήμονας εξήγησε το πείραμα στους δημοσιογράφους."],
        ["το πείραμα", "el experimento", "Το πείραμα κράτησε δύο χρόνια."],
        ["η θεωρία", "la teoría", "Στη θεωρία όλα είναι εύκολα· στην πράξη, όχι."],
        ["η μέθοδος", "el método", "Αυτή η μέθοδος είναι πιο γρήγορη από την παλιά."],
        ["η παρατήρηση", "la observación", "Η επιστήμη αρχίζει από την παρατήρηση."],
        ["το εργαστήριο", "el laboratorio; el taller", "Δουλεύει σε ένα εργαστήριο του πανεπιστημίου."],
        ["το δείγμα", "la muestra", "Η νοσοκόμα πήρε ένα δείγμα αίματος."],
        ["το δεδομένο", "el dato", "Τα δεδομένα δείχνουν ότι η θεραπεία βοηθάει."],
        ["η ανακάλυψη", "el descubrimiento", "Η ανακάλυψη της πενικιλίνης άλλαξε την ιατρική."],
        ["η εφεύρεση", "el invento", "Το τηλέφωνο ήταν μια μεγάλη εφεύρεση."],
        ["το κύτταρο", "la célula", "Το σώμα μας έχει πάρα πολλά κύτταρα."],
        ["το γονίδιο", "el gen", "Κάθε κύτταρο έχει τα ίδια γονίδια."],
        ["ο ιός", "el virus", "Ο ιός της γρίπης αλλάζει κάθε χρόνο."],
        ["το μικρόβιο", "el microbio", "Τα μικρόβια δεν φαίνονται με το μάτι."],
        ["το εμβόλιο", "la vacuna", "Έκανα το εμβόλιο της γρίπης τον Οκτώβριο."],
        ["η λοίμωξη", "la infección", "Ο γιατρός λέει ότι έχει μια ελαφριά λοίμωξη."],
        ["η πανδημία", "la pandemia", "Η πανδημία του 2020 άλλαξε τη ζωή μας."],
        ["το σύμπτωμα", "el síntoma", "Ποια είναι τα συμπτώματα της ασθένειας;"],
        ["η διάγνωση", "el diagnóstico", "Η διάγνωση ήταν γρήγορη και σωστή."],
        ["η θεραπεία", "el tratamiento; la terapia", "Η θεραπεία κρατάει τρεις εβδομάδες."],
        ["η εγχείρηση", "la operación (quirúrgica)", "Μετά την εγχείρηση έμεινε δύο μέρες στο νοσοκομείο."],
        ["ο ασθενής", "el paciente", "Ο ασθενής περιμένει τον γιατρό."],
        ["η ασθένεια", "la enfermedad", "Είναι μια σπάνια ασθένεια."],
        ["ο καρκίνος", "el cáncer", "Το κάπνισμα προκαλεί καρκίνο του πνεύμονα."],
        ["το έμφραγμα", "el infarto", "Ο θείος μου έπαθε έμφραγμα στα πενήντα του."],
        ["το εγκεφαλικό", "el ACV", "Μετά το εγκεφαλικό δεν μπορούσε να μιλήσει καλά."],
        ["ο εγκέφαλος", "el cerebro", "Ο εγκέφαλος χρειάζεται ύπνο."],
        ["το αίμα", "la sangre", "Έδωσα αίμα στο νοσοκομείο."],
        ["ο πνεύμονας", "el pulmón", "Το κάπνισμα κάνει κακό στους πνεύμονες."],
        ["η αναπνοή", "la respiración", "Πάρε μια βαθιά αναπνοή."],
        ["η πίεση", "la presión (también la arterial)", "Ο γιατρός μού μέτρησε την πίεση."],
        ["η διατροφή", "la alimentación", "Η μεσογειακή διατροφή είναι πολύ υγιεινή."],
        ["η πρόληψη", "la prevención", "Η πρόληψη είναι καλύτερη από τη θεραπεία."],
        ["η κατάθλιψη", "la depresión", "Η κατάθλιψη είναι ασθένεια, όχι αδυναμία."],
        ["το άγχος", "la ansiedad, el estrés", "Έχω πολύ άγχος πριν από τις εξετάσεις."],
        ["ο πλανήτης", "el planeta", "Η Γη είναι ο τρίτος πλανήτης από τον Ήλιο."],
        ["το σύμπαν", "el universo", "Πόσο μεγάλο είναι άραγε το σύμπαν;"],
        ["το άτομο", "el átomo; la persona", "Το εισιτήριο κοστίζει δέκα ευρώ το άτομο."],
        ["η ύλη", "la materia", "Το σύμπαν δεν είναι μόνο ύλη."],
        ["η τεχνητή νοημοσύνη", "la inteligencia artificial", "Η τεχνητή νοημοσύνη γράφει ήδη κείμενα."],
        ["η προφορά", "la pronunciación, el acento", "Έχει κρητική προφορά."],
        ["το ιδίωμα", "el habla regional", "Στην Κύπρο μιλούν το κυπριακό ιδίωμα."],
        ["ο Τουρκοκύπριος", "el turcochipriota", "Ο Μεχμέτ είναι Τουρκοκύπριος από τη Λευκωσία."],
        ["ο Ελληνοκύπριος", "el grecochipriota", "Ο πατέρας της Άννας είναι Ελληνοκύπριος από τη Λεμεσό."],
        ["η διχοτόμηση", "la partición", "Η διχοτόμηση της Κύπρου κρατάει από το 1974."],
        ["ο αγνοούμενος", "el desaparecido", "Οι οικογένειες των αγνοουμένων περιμένουν ακόμα απαντήσεις."],
        ["η επανένωση", "la reunificación", "Πολλοί ελπίζουν ακόμα στην επανένωση του νησιού."],
        ["η αποικία", "la colonia", "Η Κύπρος ήταν βρετανική αποικία μέχρι το 1960."],
        ["το οδόφραγμα", "la barricada; el puesto de control", "Πέρασαν το οδόφραγμα της οδού Λήδρας με την ταυτότητά τους."],
    ],
    "items": [
        # parte 0 — carteles, reformulación, pedir que repitan (1-17)
        ch(0, "Elegí: el último punto de una lista, «por último, el estrés».", "Πρώτον, η διατροφή. Δεύτερον, ο ύπνος. ___, το άγχος.", "Τέλος", ["Τέλος", "Τελικά", "Τέλος πάντων"],
           "Para el último punto de una lista va *τέλος*, «por último». *τελικά* es «al final, resultó que» y *τέλος πάντων*, «en fin»: el castellano dice «finalmente» para todo, el griego no."),
        ch(0, "¿Qué hace el que habla?", "Πάμε τώρα στο δεύτερο θέμα μας, την πρόληψη.", "Cambia de tema.", ["Cambia de tema.", "Resume lo que dijo.", "Pide que le repitan."],
           "*Πάμε τώρα σε…* es «vamos ahora a…»: el cartel del cambio de tema. En tus notas, un número nuevo."),
        ch(0, "¿Qué hace el que habla?", "Συνοψίζοντας: η πρόληψη είναι η καλύτερη θεραπεία.", "Resume y cierra.", ["Resume y cierra.", "Anuncia un tema nuevo.", "Da un ejemplo."],
           "*συνοψίζοντας* es el gerundio de *συνοψίζω*, «resumiendo». Lo que sigue es lo que hay que anotar sí o sí."),
        ch(0, "¿Qué pregunta el periodista?", "Τι εννοείτε με αυτό;", "¿Qué quiere decir con eso?", ["¿Qué quiere decir con eso?", "¿Qué entiende de eso?", "¿Qué significa esta palabra?"],
           "*εννοώ* es «querer decir» y lo dice una persona: *Τι εννοείτε;*. «Entender» es *καταλαβαίνω*; para una palabra, *σημαίνει*."),
        ch(0, "Elegí: «¿Qué significa la palabra *διάγνωση*?».", "Τι ___ η λέξη «διάγνωση»;", "σημαίνει", ["σημαίνει", "εννοεί", "καταλαβαίνει"],
           "Una palabra *σημαίνει* (significa); una persona *εννοεί* (quiere decir). El castellano usa «querer decir» para las dos, el griego no."),
        li(0, "δηλαδή", ["δηλαδή", "δηλώνει", "δυνατά"],
           "*δηλαδή*: es decir, o sea, con el acento al final. Después de él viene lo mismo, más simple: no te lo pierdas."),
        cz(0, "Completá: «En otras palabras: todavía no sabemos».", "Με άλλα ___: δεν ξέρουμε ακόμα.", "λόγια",
           note="*με άλλα λόγια* es «en otras palabras»: *τα λόγια*, las palabras dichas, no *λέξεις*. Anuncia que viene lo mismo, dicho de otro modo."),
        cz(0, "Completá con el gerundio de κλείνω: «Para cerrar, quisiera agradecerles».", "___, θα ήθελα να σας ευχαριστήσω.", "Κλείνοντας", ["κλείνοντας"],
           note="El gerundio en -οντας (semana 30): *κλείνω → κλείνοντας*. Es el cartel del final, como *συνοψίζοντας*."),
        cz(0, "Completá: «¿Me escuchan? ¿Se me escucha bien?».", "Με ___; Ακούγομαι καλά;", "ακούτε",
           note="*Με ακούτε;* es la primera frase de toda videollamada: *εσείς* de *ακούω*, *ακούτε*. *Ακούγομαι;* es «¿se me escucha?»."),
        cz(0, "Completá con επαναλαμβάνω: «Perdón, ¿puede repetirlo?».", "Με συγχωρείτε, μπορείτε να το ___;", "επαναλάβετε",
           note="Después de *να*, la forma de una vez: *να επαναλάβω, να επαναλάβετε*. Fijate que el tema pierde la μ: *επαναλαμβάνω → επανέλαβα, να επαναλάβω*."),
        cz(0, "Completá con εννοώ: «¿Qué quiere decir (usted) con eso?».", "Τι ___ με αυτό;", "εννοείτε",
           note="*εννοώ* se conjuga como *μπορώ*: *εννοείς, εννοεί, εννοείτε*. Con *εσείς* de cortesía, *εννοείτε*."),
        tr(0, "Perdón, no escuché bien. ¿Puede hablar un poco más fuerte?", _FUERTE[0], _FUERTE[1:],
           "«Perdón» es *Με συγχωρείτε* (o *Συγγνώμη*); «más fuerte», *πιο δυνατά*. Con *Θα μπορούσατε* queda todavía más cortés (semana 32)."),
        tr(0, "Si entendí bien, el experimento duró dos años.", "Αν κατάλαβα καλά, το πείραμα κράτησε δύο χρόνια.",
           ["Αν κατάλαβα καλά, το πείραμα διήρκεσε δύο χρόνια.", "Αν κατάλαβα καλά, κράτησε δύο χρόνια το πείραμα."],
           "*Αν κατάλαβα καλά* es la frase para comprobar: aoristo, porque entendiste una vez. «Durar» es *κρατάω*: *κράτησε*."),
        ty(0, "Pedile con cortesía que hable más despacio (a usted).", "(πιο αργά)", "Θα μπορούσατε να μιλήσετε πιο αργά;",
           ["Θα μπορούσατε να μιλήσετε λίγο πιο αργά;", "Μπορείτε να μιλήσετε πιο αργά;", "Μπορείτε να μιλήσετε λίγο πιο αργά;"],
           "*Θα μπορούσατε να…* o *Μπορείτε να…* + *μιλήσετε* (la forma de una vez). La pregunta termina en «;»."),
        fx(0, "Πρώτον, η διατροφή. Δεύτερον, ο ύπνος. Τελικά, το άγχος.", "Τελικά", "Τέλος", "lexico",
           "En una lista, «por último» es *τέλος*. *τελικά* es «al final, resultó que»: no numera, concluye."),
        fx(0, "Τι εννοεί η λέξη «σύμπτωμα»;", "εννοεί", "σημαίνει", "lexico",
           "Una palabra *σημαίνει*; *εννοεί* lo dice una persona («quiere decir»)."),
        di(0, "Με συγχωρείτε, μπορείτε να το επαναλάβετε;",
           note="*συγχωρείτε* con γχ y -ει-; *επαναλάβετε* con β (sin la μ del presente) y el acento en -λά-."),
        # parte 1 — muletillas, elisión, salud y ciencia (18-34)
        ch(1, "¿Qué hace *λοιπόν* acá?", "Λοιπόν, πού είχαμε μείνει;", "Retoma la charla: «bueno…».", ["Retoma la charla: «bueno…».", "Saca una conclusión: «por lo tanto».", "Pide que le repitan."],
           "En la charla, *λοιπόν* abre o retoma: «bueno, entonces». En un texto, para concluir van *επομένως, συνεπώς*."),
        ch(1, "Tomás notas. ¿Qué palabra podés dejar pasar?", "Ε… βασικά, ο ιός αλλάζει πολύ γρήγορα, έτσι;", "βασικά", ["βασικά", "ιός", "γρήγορα"],
           "*βασικά* es muletilla, como *ε…* y *έτσι;*: no trae información. Lo que anotás: *ιός: αλλάζει γρήγορα*."),
        ch(1, "¿Qué significa?", "Μου 'πε ότι θα 'ρθει.", "Me dijo que va a venir.", ["Me dijo que va a venir.", "Me dice que vino.", "Le dije que viniera."],
           "La lengua hablada se come vocales (semana 38): *μου 'πε* = *μου είπε*, *θα 'ρθει* = *θα έρθει*."),
        li(1, "εγκέφαλος", ["εγκέφαλος", "εγκεφαλικό", "κεφάλι"],
           "*ο εγκέφαλος*: el cerebro (el «encéfalo»). *το εγκεφαλικό* es el ACV y *το κεφάλι*, la cabeza."),
        ch(1, "Elegí el artículo.", "___ μέθοδος που χρησιμοποιούμε είναι καινούργια.", "Η", ["Η", "Ο", "Το"],
           "*η μέθοδος* es femenina aunque termine en -ος, como *η οδός*. El castellano «el método» te tira para el masculino."),
        ch(1, "Elegí: «Los pacientes esperan afuera».", "Οι ___ περιμένουν έξω.", "ασθενείς", ["ασθενείς", "ασθενής", "ασθενούς"],
           "*ο ασθενής* se declina como un adjetivo en -ής: plural *οι ασθενείς*; *του ασθενούς* es el genitivo singular."),
        ch(1, "¿Qué significa?", "Ο παππούς μου έπαθε εγκεφαλικό.", "Mi abuelo tuvo un ACV.", ["Mi abuelo tuvo un ACV.", "Mi abuelo es muy inteligente.", "A mi abuelo le duele la cabeza."],
           "*το εγκεφαλικό* es el ACV: un adjetivo que se volvió sustantivo («el [ataque] cerebral»). Con *παθαίνω*, lo que te pasa."),
        cz(1, "Completá con el genitivo: «los síntomas del paciente».", "τα συμπτώματα του ___", "ασθενούς",
           note="*ο ασθενής, του ασθενούς*: la declinación culta de los adjetivos en -ής (como *συνεχής, του συνεχούς*)."),
        cz(1, "Completá con el plural de η μέθοδος: «Hay dos métodos».", "Υπάρχουν δύο ___.", "μέθοδοι",
           note="*η μέθοδος* es femenina, pero se declina como *ο δρόμος*: *οι μέθοδοι*. El artículo cambia; la terminación, no."),
        ty(1, "Escribilo completo, sin elisiones.", "Μου 'πε ότι θα 'ρθει.", "Μου είπε ότι θα έρθει.", ["Μου είπε πως θα έρθει."],
           note="*μου 'πε* es *μου είπε* y *θα 'ρθει* es *θα έρθει*. Al escribir algo formal, sin apóstrofos."),
        cz(1, "Completá: «El médico me tomó la presión».", "Ο γιατρός μού μέτρησε την ___.", "πίεση",
           note="«Tomar la presión» es *μετράω την πίεση*: «medir». *η πίεση* es la presión, también la arterial."),
        cz(1, "Completá: «La operación duró tres horas».", "Η ___ κράτησε τρεις ώρες.", "εγχείρηση", ["επέμβαση"],
           note="La operación del quirófano es *η εγχείρηση* (de *χειρ*, la mano, como «cirugía»). Con γχ y dos η."),
        tr(1, "El médico hizo el diagnóstico.", "Ο γιατρός έκανε τη διάγνωση.",
           ["Τη διάγνωση την έκανε ο γιατρός.", "Η γιατρός έκανε τη διάγνωση."],
           "*η διάγνωση* (el diagnóstico) es femenina: el castellano dice «el», el griego *τη*. Delante de δ valen *τη* y *την*."),
        tr(1, "La prevención es el mejor tratamiento.", "Η πρόληψη είναι η καλύτερη θεραπεία.",
           ["Η καλύτερη θεραπεία είναι η πρόληψη."],
           "*η θεραπεία* es cualquier tratamiento, no solo la «terapia». Superlativo con artículo: *η καλύτερη* (semana 23)."),
        ty(1, "Pasá la frase al plural.", "Ο ασθενής περιμένει τη διάγνωση.", "Οι ασθενείς περιμένουν τη διάγνωση.",
           note="*ο ασθενής → οι ασθενείς*, y el verbo en plural: *περιμένουν*. La διάγνωση sigue siendo una."),
        fx(1, "Ο μέθοδος αυτή δεν είναι καινούργια.", "Ο", "Η", "genero",
           "*η μέθοδος* es femenina: lo dice el adjetivo (*καινούργια*). El -ος engaña, como en *η οδός*."),
        di(1, "Ο ασθενής έχει άγχος και πρόβλημα με την αναπνοή.",
           note="*ασθενής* con θ y ή; *άγχος* con γχ; *αναπνοή* con πν y ή final."),
        # parte 2 — Chipre, Creta, Greeklish (35-50)
        ch(2, "En Chipre oís esto. ¿Qué es en griego de Atenas?", "Ίντα κάμνεις;", "Τι κάνεις;", ["Τι κάνεις;", "Πού είσαι;", "Πότε έρχεσαι;"],
           "En chipriota *ίντα* es *τι* y *κάμνω* es *κάνω*. Solo para reconocer."),
        ch(2, "En Chipre oís esto. ¿Qué es en griego de Atenas?", "Πού έν ο Γιώργος;", "Πού είναι ο Γιώργος;", ["Πού είναι ο Γιώργος;", "Πού πάει ο Γιώργος;", "Πού ήταν ο Γιώργος;"],
           "El *έν* chipriota es *είναι*, en presente. No es el *εν* culto («en») de *εν τω μεταξύ*."),
        ch(2, "En Chipre oís esto. ¿Qué es en griego de Atenas?", "Εγώ τζαι η Μαρία", "Εγώ και η Μαρία", ["Εγώ και η Μαρία", "Εγώ χωρίς τη Μαρία", "Εγώ ή η Μαρία"],
           "La κ delante de ε, ι suena «ch» en Chipre y se escribe τζ: *τζαι* es *και*."),
        li(2, "ιδίωμα", ["ιδίωμα", "ίδιο", "ιδέα"],
           "*το ιδίωμα*: el habla de un lugar. Viene de *ίδιος*, «propio»: el acento va en -δί-, y sigue -ωμα."),
        ch(2, "En Creta oís esto. ¿Qué quiere decir *κουζουλός*?", "Αυτός είναι κουζουλός!", "loco", ["loco", "triste", "rico"],
           "*κουζουλός* es una palabra cretense: «loco». No la vas a necesitar escribir, pero en Creta la vas a oír."),
        ch(2, "En Greeklish, ¿qué letra es el 8?", "8a ertheis avrio?", "θ", ["θ", "β", "ο"],
           "El Greeklish copia la forma: el 8 se parece a la θ. Lo mismo el 3 por ξ y la w por ω."),
        ty(2, "Pasá el Greeklish a griego, con acentos y «;».", "Ti kaneis?", "Τι κάνεις;",
           note="*kaneis* es *κάνεις* (hacés): *ei* es ει y el acento va en κά-. Y la pregunta griega termina en «;»."),
        ty(2, "Pasá el Greeklish a griego, con acentos y «;».", "8a ertheis avrio?", "Θα έρθεις αύριο;",
           note="*8* es θ; *ertheis* es *έρθεις* (ει, no ι); *avrio* es *αύριο*, con αυ y ύ."),
        ty(2, "Pasá el Greeklish a griego, con acentos.", "Den 3erw ti na pw.", "Δεν ξέρω τι να πω.",
           note="*3* es ξ y *w* es ω: *ξέρω*, *πω*. *τι* y *πω* son de una sílaba: sin acento."),
        ty(2, "Pasá la frase chipriota al griego de Atenas.", "Ίντα κάμνει ο Γιώργος;", "Τι κάνει ο Γιώργος;",
           note="*ίντα* → *τι*, *κάμνει* → *κάνει*. El resto es igual."),
        cz(2, "Completá: «Mehmet es turcochipriota».", "Ο Μεχμέτ είναι ___ και μιλάει τουρκικά και ελληνικά.", "Τουρκοκύπριος",
           note="*ο Τουρκοκύπριος* va con mayúscula, como los gentilicios: *Τούρκος* + *Κύπριος*, con el acento en -κύ-."),
        cz(2, "Completá: «Mucha gente espera todavía la reunificación de la isla».", "Πολλοί περιμένουν ακόμα την ___ του νησιού.", "επανένωση",
           note="*η επανένωση*: *επί* + *ανά* + *ένωση* (la unión), «volver a unir». En acusativo después de *περιμένουν*: *την επανένωση*."),
        tr(2, "Habla con acento cretense.", "Μιλάει με κρητική προφορά.",
           ["Μιλά με κρητική προφορά.", "Έχει κρητική προφορά."],
           "El acento de una región es *η προφορά*, no *ο τόνος* (el acento escrito o el tono de la voz). *κρητική*, femenino, como *προφορά*."),
        tr(2, "Es un científico grecochipriota.", "Είναι Ελληνοκύπριος επιστήμονας.",
           ["Είναι ένας Ελληνοκύπριος επιστήμονας.", "Είναι επιστήμονας Ελληνοκύπριος."],
           "*Ελληνοκύπριος* va con mayúscula, delante de *επιστήμονας* como un adjetivo. «Un» se puede omitir, como con las profesiones."),
        fx(2, "Γεια σου, τι κανείς;", "κανείς", "κάνεις", "tilde",
           "*κάνεις* (hacés) lleva el acento en κά-; *κανείς* es «nadie». En Greeklish las dos son *kaneis*: el acento lo ponés vos."),
        di(2, "Ο Τουρκοκύπριος και ο Ελληνοκύπριος μιλούν για την επανένωση.",
           note="*Κύπριος* con υ y ύ; *μιλούν* con ού; *επανένωση* con ω y η final."),
    ],
    "lecturas": [
        {
            "emoji": "🗺️",
            "title": "Η Κύπρος: 1960, 1974 και μετά",
            "tema": "historia",
            "grammar": "La pasiva en aoristo y el léxico de Chipre (αποικία, Ελληνοκύπριοι, οδοφράγματα, επανένωση)",
            "text": """
Η Κύπρος είναι το τρίτο μεγαλύτερο νησί της Μεσογείου. Το 1878 η Οθωμανική Αυτοκρατορία παρέδωσε τη διοίκηση του νησιού στη Βρετανία, και το 1925 η Κύπρος έγινε επίσημα βρετανική αποικία. Οι Ελληνοκύπριοι, σχεδόν τα τέσσερα πέμπτα του πληθυσμού, ήθελαν την ένωση με την Ελλάδα· οι Τουρκοκύπριοι, λίγο λιγότερο από το ένα πέμπτο, φοβούνταν αυτή τη λύση. Από το 1955 μέχρι το 1959 η οργάνωση ΕΟΚΑ, με αρχηγό τον Γεώργιο Γρίβα, πολέμησε με τα όπλα εναντίον των Βρετανών.

Η ένωση όμως δεν ήρθε. Με τις συμφωνίες της Ζυρίχης και του Λονδίνου (1959), η Κύπρος έγινε ανεξάρτητο κράτος στις 16 Αυγούστου 1960. Πρώτος πρόεδρος ήταν ο αρχιεπίσκοπος Μακάριος και αντιπρόεδρος ο Τουρκοκύπριος Φαζίλ Κουτσιούκ. Το Σύνταγμα μοίραζε την εξουσία ανάμεσα στις δύο κοινότητες, και η Ελλάδα, η Τουρκία και η Βρετανία έγιναν «εγγυήτριες δυνάμεις». Η Βρετανία κράτησε και δύο στρατιωτικές βάσεις, που υπάρχουν ακόμα.

Η συνεργασία κράτησε λίγο. Τον Δεκέμβριο του 1963 άρχισαν συγκρούσεις ανάμεσα στις δύο κοινότητες. Στη Λευκωσία, λέγεται, ένας Βρετανός αξιωματικός χάραξε σε έναν χάρτη μια γραμμή με πράσινο μολύβι· από τότε τη λένε «Πράσινη Γραμμή». Το 1964 ήρθαν στο νησί στρατιώτες του ΟΗΕ, που μένουν εκεί μέχρι σήμερα.

Στις 15 Ιουλίου 1974 η χούντα της Αθήνας οργάνωσε πραξικόπημα εναντίον του Μακαρίου, που σώθηκε και έφυγε από το νησί. Πέντε μέρες μετά, στις 20 Ιουλίου, ο τουρκικός στρατός αποβιβάστηκε στη βόρεια ακτή. Η χούντα στην Αθήνα κατέρρευσε σε λίγες μέρες, αλλά τον Αύγουστο ο τουρκικός στρατός προχώρησε ξανά και έφτασε να ελέγχει περίπου το 37% του νησιού. Περίπου διακόσιες χιλιάδες Ελληνοκύπριοι έγιναν πρόσφυγες στον ίδιο τους τον τόπο, και χιλιάδες Τουρκοκύπριοι πήγαν από τον νότο στον βορρά. Οι Ελληνοκύπριοι της Αμμοχώστου έφυγαν, και μια ολόκληρη συνοικία της πόλης, τα Βαρώσια, κλείστηκε με συρματόπλεγμα και έμεινε άδεια για δεκαετίες. Από τις συγκρούσεις του 1963-1964 και του 1974 περίπου χίλιοι πεντακόσιοι Ελληνοκύπριοι και πεντακόσιοι Τουρκοκύπριοι δηλώθηκαν αγνοούμενοι.

Το 1983 οι Τουρκοκύπριοι κήρυξαν δικό τους κράτος στον βορρά, που μόνο η Τουρκία το αναγνωρίζει. Για σχεδόν τριάντα χρόνια η Πράσινη Γραμμή έμεινε κλειστή: οι άνθρωποι δεν μπορούσαν να δουν τα σπίτια και τα χωριά τους. Τον Απρίλιο του 2003 άνοιξαν τα πρώτα οδοφράγματα, και μέσα σε λίγες μέρες χιλιάδες άνθρωποι πέρασαν από τη μία πλευρά στην άλλη. Κάποιοι βρήκαν στα σπίτια τους άλλες οικογένειες· άλλοι ξαναβρήκαν φίλους από το 1974. Τον Απρίλιο του 2004 έγινε δημοψήφισμα για το σχέδιο του ΟΗΕ, το λεγόμενο σχέδιο Ανάν: οι Τουρκοκύπριοι ψήφισαν «ναι», οι Ελληνοκύπριοι «όχι», με 76%. Λίγες μέρες μετά, η Κύπρος μπήκε στην Ευρωπαϊκή Ένωση χωρισμένη στα δύο. Η Λευκωσία είναι σήμερα η τελευταία μοιρασμένη πρωτεύουσα της Ευρώπης, και η επανένωση μένει ένα ανοιχτό ζήτημα.
""".strip(),
            "gloss": {
                "μεσογείου": "del Mediterráneo (η Μεσόγειος)",
                "αυτοκρατορία": "el imperio",
                "παρέδωσε": "entregó (de παραδίνω)",
                "διοίκηση": "la administración, el gobierno",
                "πέμπτα": "quintos (τα τέσσερα πέμπτα: cuatro quintos)",
                "πέμπτο": "un quinto",
                "εοκα": "EOKA, la organización armada grecochipriota",
                "γρίβα": "Grivas (Georgios Grivas, militar)",
                "αρχιεπίσκοπος": "el arzobispo",
                "εγγυήτριες": "garantes (de η εγγυήτρια)",
                "βάσεις": "bases (de η βάση)",
                "αξιωματικός": "un oficial (del ejército)",
                "χάραξε": "trazó (de χαράζω)",
                "μολύβι": "el lápiz",
                "χούντα": "la junta militar",
                "πραξικόπημα": "el golpe de Estado",
                "αποβιβάστηκε": "desembarcó (de αποβιβάζομαι)",
                "κατέρρευσε": "se derrumbó (de καταρρέω)",
                "συνοικία": "el barrio",
                "συρματόπλεγμα": "un alambrado de púas",
                "κήρυξαν": "proclamaron (de κηρύσσω)",
                "αναγνωρίζει": "reconoce (de αναγνωρίζω)",
                "νότο": "el sur (de ο νότος)",
                "δημοψήφισμα": "el referéndum",
            },
            "questions": [
                ["Πότε έγινε η Κύπρος ανεξάρτητο κράτος;", ["Το 1960", "Το 1925", "Το 1974"], "Το 1960"],
                ["Από πού πήρε το όνομά της η Πράσινη Γραμμή, σύμφωνα με το κείμενο;", ["Από το χρώμα ενός μολυβιού", "Από τα δέντρα της Λευκωσίας", "Από τη σημαία του ΟΗΕ"], "Από το χρώμα ενός μολυβιού"],
                ["Τι έγινε τον Απρίλιο του 2003;", ["Άνοιξαν τα πρώτα οδοφράγματα", "Η Κύπρος μπήκε στην Ευρωπαϊκή Ένωση", "Έγινε το δημοψήφισμα για το σχέδιο Ανάν"], "Άνοιξαν τα πρώτα οδοφράγματα"],
            ],
            "vf": [
                ["Ο Μακάριος ήταν ο πρώτος πρόεδρος της Κύπρου.", "σωστό"],
                ["Ο Μακάριος σκοτώθηκε στο πραξικόπημα του 1974.", "λάθος", "του Μακαρίου, που σώθηκε και έφυγε από το νησί"],
                ["Ο Γεώργιος Γρίβας γεννήθηκε στην Κύπρο.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los verbos en aoristo pasivo terminados en -θηκε, -θηκαν o -στηκε (σώθηκε…)",
                     "targets": ["σώθηκε", "αποβιβάστηκε", "κλείστηκε", "δηλώθηκαν"]},
        },
        {
            "emoji": "🔬",
            "title": "Τι ξέρουμε και πώς το ξέρουμε",
            "tema": "filosofía",
            "grammar": "Lo oral: muletillas (λοιπόν, κοιτάξτε), reformulación (δηλαδή, με άλλα λόγια) y el léxico de la ciencia",
            "text": """
Απόσπασμα από μια ραδιοφωνική εκπομπή. Η δημοσιογράφος Μαρία Αντωνίου μιλάει με την Ελένη Μάρκου, γιατρό και ερευνήτρια σε ένα εργαστήριο της Αθήνας.

— Κυρία Μάρκου, με ακούτε;

— Σας ακούω πολύ καλά.

— Λοιπόν, πάμε κατευθείαν στο θέμα. Πώς ξέρουμε ότι ένα εμβόλιο δουλεύει;

— Κοιτάξτε, η ιστορία αρχίζει πολύ παλιά. Στην Αγγλία του 18ου αιώνα έλεγαν ότι οι γυναίκες που άρμεγαν τις αγελάδες δεν αρρώσταιναν από την ευλογιά, μια τρομερή ασθένεια της εποχής. Το 1796 ένας γιατρός, ο Έντουαρντ Τζένερ, έκανε ένα πείραμα σε ένα αγόρι οκτώ χρονών: του έδωσε πρώτα μια ελαφριά ασθένεια των αγελάδων και μετά την ευλογιά. Το αγόρι δεν αρρώστησε. Σήμερα κανένας γιατρός δεν θα είχε την άδεια για ένα τέτοιο πείραμα! Από τη λατινική λέξη για την αγελάδα πήρε το όνομά του το εμβόλιο σε πολλές γλώσσες, όπως στα ισπανικά.

— Και σήμερα;

— Σήμερα η μέθοδος έχει φάσεις. Στην πρώτη φάση το εμβόλιο δίνεται σε λίγους υγιείς εθελοντές, ας πούμε σε είκοσι ή πενήντα. Εκεί ψάχνουμε κυρίως αν είναι ασφαλές. Στη δεύτερη φάση οι εθελοντές είναι εκατοντάδες, και στην τρίτη, δεκάδες χιλιάδες.

— Δηλαδή, με άλλα λόγια, όσο προχωράμε, τόσο περισσότεροι άνθρωποι;

— Ακριβώς. Και εδώ είναι το πιο σημαντικό: οι εθελοντές χωρίζονται στην τύχη σε δύο ομάδες. Η μία παίρνει το εμβόλιο, η άλλη ένα «ψεύτικο» εμβόλιο, νερό με αλάτι, ας πούμε. Το λέμε εικονικό φάρμακο. Και ούτε οι εθελοντές ούτε οι γιατροί ξέρουν ποιος πήρε τι.

— Γιατί είναι τόσο σημαντικό αυτό;

— Γιατί ο εγκέφαλός μας μας ξεγελάει. Αν ξέρω ότι πήρα το «καλό» φάρμακο, ε… νιώθω καλύτερα, έτσι; Και ο γιατρός, αν ξέρει, βλέπει αυτό που θέλει να δει. Μόνο αν συγκρίνουμε τις δύο ομάδες βλέπουμε τι κάνει πραγματικά το εμβόλιο.

— Να σας διακόψω για λίγο. Έχουμε ένα παράδειγμα με αριθμούς;

— Βεβαίως. Στη μεγάλη μελέτη για ένα από τα πρώτα εμβόλια κατά του κορονοϊού, το 2020, πήραν μέρος περίπου σαράντα τρεις χιλιάδες εθελοντές. Στην ομάδα με το εικονικό φάρμακο αρρώστησαν 162 άνθρωποι· στην ομάδα με το εμβόλιο, μόνο 8. Γι' αυτό λέμε ότι η αποτελεσματικότητα του εμβολίου ήταν περίπου 95%.

— Και ο άνθρωπος που λέει «εγώ έκανα το εμβόλιο και αρρώστησα»;

— Κοιτάξτε, η εμπειρία ενός ανθρώπου είναι αληθινή, αλλά δεν είναι απόδειξη. Ένα παράδειγμα δεν είναι δεδομένα. Η επιστήμη δεν λέει «σίγουρα»· λέει «με αυτά τα δεδομένα, αυτό είναι το πιο πιθανό». Και αν έρθουν καινούργια δεδομένα, αλλάζει γνώμη. Αυτό δεν είναι η αδυναμία της· είναι η δύναμή της.

— Κυρία Μάρκου, σας ευχαριστούμε πολύ.
""".strip(),
            "gloss": {
                "απόσπασμα": "el fragmento",
                "ραδιοφωνική": "de radio",
                "εκπομπή": "el programa (de radio o tele)",
                "ερευνήτρια": "investigadora",
                "κατευθείαν": "directamente",
                "άρμεγαν": "ordeñaban (de αρμέγω)",
                "αγελάδες": "las vacas (de η αγελάδα)",
                "αγελάδα": "la vaca",
                "αγελάδων": "de las vacas",
                "ευλογιά": "la viruela",
                "τρομερή": "terrible",
                "φάσεις": "fases (de η φάση)",
                "εθελοντές": "voluntarios (de ο εθελοντής)",
                "ασφαλές": "seguro, sin peligro",
                "εικονικό": "simulado (εικονικό φάρμακο: placebo)",
                "ξεγελάει": "engaña (de ξεγελάω)",
                "συγκρίνουμε": "comparamos (de συγκρίνω)",
                "κορονοϊού": "del coronavirus",
                "αποτελεσματικότητα": "la eficacia",
                "απόδειξη": "la prueba",
                "λατινική": "latina",
                "νιώθω": "me siento (de νιώθω)",
            },
            "questions": [
                ["Πόσων χρονών ήταν το αγόρι στο πείραμα του Τζένερ;", ["Οκτώ", "Δεκαοκτώ", "Πενήντα"], "Οκτώ"],
                ["Τι ψάχνουν κυρίως στην πρώτη φάση;", ["Αν το εμβόλιο είναι ασφαλές", "Αν το εμβόλιο είναι φτηνό", "Αν το εμβόλιο δουλεύει σε όλους"], "Αν το εμβόλιο είναι ασφαλές"],
                ["Τι είναι, κατά την κυρία Μάρκου, η εμπειρία ενός μόνο ανθρώπου;", ["Αληθινή, αλλά όχι απόδειξη", "Η πιο σίγουρη απόδειξη", "Ένα ψέμα που λέει ο ίδιος"], "Αληθινή, αλλά όχι απόδειξη"],
            ],
            "vf": [
                ["Στην τρίτη φάση οι εθελοντές είναι δεκάδες χιλιάδες.", "σωστό"],
                ["Στη μελέτη του 2020 αρρώστησαν περισσότεροι στην ομάδα με το εμβόλιο.", "λάθος", "στην ομάδα με το εμβόλιο, μόνο 8"],
                ["Η κυρία Μάρκου έχει δύο παιδιά.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las muletillas de la entrevista: «bueno», «mire», «o sea», «exacto» y «por supuesto»",
                     "targets": ["λοιπόν", "κοιτάξτε", "δηλαδή", "ακριβώς", "βεβαίως"]},
        },
    ],
}

WEEK["can"] = [
    ("Seguir el orden de una charla larga: anunciar, enumerar, cambiar de tema y cerrar", [1, 2, 3, 8, 15]),
    ("Pedir que me repitan o me aclaren, y entender una reformulación", [4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 16, 17]),
    ("Dejar pasar las muletillas, entender lo oral y hablar de salud y de ciencia", [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34]),
    ("Reconocer el griego de Chipre y de Creta, y pasar Greeklish a griego", [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]),
]
