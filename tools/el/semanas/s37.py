# -*- coding: utf-8 -*-
"""Semana 37 — Τη Μαρία την ξέρω.  El orden marcado: el objeto adelante con su pronombre
(το βιβλίο το διάβασα); los pronombres fuertes (εμένα μου αρέσει); ο εαυτός μου; ο ένας τον άλλο."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

PD = "Completá con el pronombre débil."
FU = "Completá con la forma fuerte del pronombre."
REC = "Completá el «uno al otro»."

WEEK = {
    "week": 37,
    "title": "Τη Μαρία την ξέρω",
    "level": "B2",
    "focus": "El griego mueve las palabras como el castellano del Río de la Plata: «A María la conozco», «Lo vi a Juan». Esta semana: el objeto adelante con su pronombre (Τη Μαρία την ξέρω), los pronombres fuertes (εμένα μου αρέσει, για σένα), «me faltás» para decir que extrañás (μου λείπεις), «a mí mismo» (τον εαυτό μου) y «uno al otro» (ο ένας τον άλλο).",
    "fare": "Hablar de lo que sentís (el enojo, los celos, la vergüenza, la soledad), pelearte y amigarte, decir que extrañás a alguien, resaltar de quién hablás, y leer la historia de Bizancio: Constantinopla, Justiniano y Santa Sofía.",
    "tema": "El orden marcado: el objeto adelante con su pronombre (το βιβλίο το διάβασα, τη Μαρία την ξέρω), el objeto repetido atrás (τον είδα τον Πέτρο), los pronombres fuertes (εμένα, εσένα, αυτόν, για μένα, εμένα μου αρέσει), μου λείπεις, los verbos de las emociones (θυμώνω με, ερωτεύομαι, εμπιστεύομαι), ο εαυτός μου, ο ένας τον άλλο; Bizancio, una pelea y una disculpa",
    "keys": [
        "Si el objeto definido va adelante como tema, se repite con el pronombre débil, como en castellano: *Τη Μαρία την ξέρω. Το βιβλίο το διάβασα.*",
        "El objeto directo va sin preposición (*Τη Μαρία την ξέρω*); el indirecto lleva *σε* y se repite con el genitivo: *Στη Μαρία της είπα την αλήθεια.*",
        "Los pronombres fuertes son *εμένα, εσένα, αυτόν, αυτήν, αυτό, εμάς, εσάς, αυτούς*: se dicen solos, resaltan y van después de preposición (*για μένα, με σένα*).",
        "«A mí me gusta» es *Εμένα μου αρέσει*. «Te extraño» es *Μου λείπεις*: el que falta es el sujeto.",
        "*ερωτεύομαι* va con acusativo, sin preposición, y *εμπιστεύομαι* también, sobre todo con personas: *Ερωτεύτηκα την Άννα. Σε εμπιστεύομαι.*",
        "«A mí mismo» es *τον εαυτό μου* (masculino aunque hable una mujer); «uno al otro» es *ο ένας τον άλλο*.",
    ],
    "lesson": {
        "intro": "En castellano decís «El libro ya lo leí» o «A María la conozco de chica»: ponés adelante aquello de lo que hablás y lo repetís con un pronombre. Y en el Río de la Plata decís también «Lo vi a Juan», con el objeto repetido atrás. El griego hace exactamente lo mismo, así que esta semana el castellano te regala mucho. Lo que hay que aprender son los detalles: cuándo va la preposición y cuándo no, qué pronombre fuerte va en cada lugar, cómo se dice «te extraño» (al revés que en castellano), «a mí mismo» y «uno al otro». Y con eso, las palabras de las emociones: pelearse, enojarse, tener celos, pedir perdón y amigarse.",
        "parts": [
            {"h": "El objeto adelante: Τη Μαρία την ξέρω", "blocks": [0, 1]},
            {"h": "Εμένα μου αρέσει: los pronombres fuertes y los verbos de las emociones", "blocks": [2, 3, 4]},
            {"h": "Ο εαυτός μου, ο ένας τον άλλο", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Το βιβλίο το διάβασα: el objeto adelante",
                "r": "Mirá estas dos frases: *Διάβασα το βιβλίο* y *Το βιβλίο το διάβασα*. Dicen lo mismo, pero la segunda habla **del libro**: lo pone adelante como tema, como «El libro lo leí». Cuando un objeto **definido** (con *τον, την, το, τους, τις, τα*) va antes del verbo como tema, se repite con su **pronombre débil**. Si lo sacás, la frase dice otra cosa: *Τον Γιώργο ξέρει η Άννα* (semana 5) remarca, «es a Yorgos al que conoce Anna», y no a otro. El pronombre concuerda con el sustantivo griego en género y número: *την πόλη την ξέρω* (la ciudad, femenino), *το πρόβλημα το λύσαμε* (neutro, aunque «el problema» sea masculino), *τους φίλους μου τους βλέπω*.",
                "table": {"head": ["Objeto adelante", "Pronombre", "Ejemplo"], "rows": [
                    ["τον Νίκο", "τον", "Τον Νίκο τον ξέρω από παιδί."],
                    ["τη Μαρία", "την", "Τη Μαρία την είδα χθες."],
                    ["το βιβλίο", "το", "Το βιβλίο το διάβασα."],
                    ["τους φίλους", "τους", "Τους φίλους μου τους βλέπω κάθε Σάββατο."],
                    ["τις λέξεις", "τις", "Τις λέξεις τις έμαθα."],
                    ["τα κλειδιά", "τα", "Τα κλειδιά τα βρήκα."],
                ]},
                "ex": [
                    ["*Τη Μαρία την* ξέρω από το σχολείο.", "A María la conozco de la escuela."],
                    ["*Το βιβλίο το* διάβασα, αλλά δεν μου άρεσε.", "El libro lo leí, pero no me gustó."],
                    ["*Τα λεφτά τα* έδωσα στον Νίκο.", "La plata se la di a Nikos."],
                    ["*Τους γονείς μου τους* βλέπω κάθε Κυριακή.", "A mis viejos los veo todos los domingos."],
                    ["*Την πόλη την* ξέρω καλά, γιατί έμενα εκεί.", "La ciudad la conozco bien, porque vivía ahí."],
                ],
                "warn": "Dos errores típicos. Uno: ponerle a la persona la «a» del castellano: *Στη Μαρία την ξέρω* está mal; el objeto directo no lleva preposición: *Τη Μαρία την ξέρω*. Dos: elegir el pronombre por el género castellano: «el problema lo resolvimos» es *Το πρόβλημα το λύσαμε*, con *το*, porque *πρόβλημα* es neutro.",
                "tip": "Lo que ponés adelante es *το θέμα* de la frase, aquello de lo que hablás. *θέμα* viene de un verbo antiguo que quería decir «poner»: el tema es «lo puesto», y de la misma raíz salen «tesis» y «síntesis» (lo puesto junto).",
                "more": [
                    "Si el objeto va adelante para **contrastar**, con la voz fuerte, no se repite, como en la semana 5: *ΤΗ ΜΑΡΙΑ είδα, όχι την Ελένη* («A MARÍA vi, no a Eleni»). Tampoco se repite un objeto indefinido: *Ένα βιβλίο αγόρασα, όχι δύο*. Para empezar, quedate con la regla de arriba: tema adelante, pronombre al lado.",
                ],
                "q": [
                    q("«A Nikos lo conozco» es…", "Τον Νίκο τον ξέρω.", ["Τον Νίκο τον ξέρω.", "Στον Νίκο τον ξέρω.", "Ο Νίκος τον ξέρω."],
                      why="Nikos es el conocido: *τον Νίκο*, y *τον* lo repite; con *ο* conocería él."),
                    q("«La ciudad la conozco bien»: *Την πόλη ___ ξέρω καλά.*", "την", ["την", "τον", "το"],
                      why="El pronombre repite a *την πόλη*, femenina: *την*."),
                    q("En *Το κρασί το έφερε ο Νίκος*, ¿quién trajo el vino?", "Nikos", ["Nikos", "el vino", "no se sabe"],
                      why="*ο Νίκος* está en nominativo, y el *το* repite al vino, que es lo traído."),
                ],
            },
            {
                "h": "Στη Μαρία της το είπα: el indirecto adelante, el objeto repetido atrás",
                "r": "Con el objeto **indirecto** pasa lo mismo que en castellano («A María le dije la verdad»): va adelante con *σε* y se repite con el pronombre **genitivo**: *Στη Μαρία της είπα την αλήθεια. Στον Νίκο του αρέσει το θέατρο.* Y hay un orden más, que el rioplatense conoce bien: el pronombre adelante y el objeto **atrás**, repetido: *Τον είδα τον Πέτρο* («Lo vi a Petros»), *Την ξέρω τη Μαρία*. También acá el directo va sin preposición. La prueba: si en castellano decís «la» o «lo», es directo (sin *σε*, pronombre *τον, την, το*); si decís «le», es indirecto (*σε* + *του, της*).",
                "table": {"head": ["Orden neutro", "Objeto adelante", "Objeto atrás, repetido"], "rows": [
                    ["Ξέρω τη Μαρία.", "Τη Μαρία την ξέρω.", "Την ξέρω τη Μαρία."],
                    ["Διάβασα το βιβλίο.", "Το βιβλίο το διάβασα.", "Το διάβασα το βιβλίο."],
                    ["Είδα τον Πέτρο χθες.", "Τον Πέτρο τον είδα χθες.", "Τον είδα χθες τον Πέτρο."],
                    ["Είπα την αλήθεια στη Μαρία.", "Στη Μαρία της είπα την αλήθεια.", "—"],
                ]},
                "ex": [
                    ["*Στη Μαρία της* είπα την αλήθεια.", "A María le dije la verdad."],
                    ["*Στον Νίκο του* αρέσει πολύ το θέατρο.", "A Nikos le gusta mucho el teatro."],
                    ["*Τον* είδα χθες *τον Πέτρο*.", "Lo vi ayer a Petros."],
                    ["*Την* αγαπάει πολύ *τη γυναίκα του*.", "La quiere mucho a su mujer."],
                    ["*Στην Άννα της* λείπει η Κρήτη.", "Anna extraña Creta (a Anna le falta Creta)."],
                ],
                "warn": "El error es cruzar los dos objetos. Directo: *Τη Μαρία την ξέρω* (sin *σε*, pronombre *την*). Indirecto: *Στη Μαρία της είπα* (con *σε*, pronombre *της*). *Στη Μαρία την ξέρω* y *Τη Μαρία της είπα* están mal.",
                "tip": "En España «lo vi a Juan» suena raro; en el Río de la Plata es lo normal. Al griego le pasa como a vos: *Τον είδα τον Γιάννη* es lo más natural del mundo. Tu oído ya está entrenado.",
                "q": [
                    q("«A Anna le dije todo» es…", "Στην Άννα της τα είπα όλα.", ["Στην Άννα της τα είπα όλα.", "Την Άννα της τα είπα όλα.", "Στην Άννα την τα είπα όλα."],
                      why="«A Anna» es *στην Άννα*, y lo repite *της*; *τα* es «todo»."),
                    q("«Lo vi a Petros» es…", "Τον είδα τον Πέτρο.", ["Τον είδα τον Πέτρο.", "Τον είδα στον Πέτρο.", "Του είδα τον Πέτρο."],
                      why="Es al que viste: *τον* y *τον Πέτρο*, los dos en acusativo y sin *σε*."),
                ],
            },
            {
                "h": "Εμένα, εσένα, αυτόν: los pronombres fuertes",
                "r": "*εμένα* y *εσένα* los conocés desde la semana 14. Son las formas **fuertes**: las que se pueden decir solas, con la voz fuerte, y las que van **después de una preposición**. Sirven para tres cosas: para **contrastar**, con el débil al lado (*Εμένα με ξέρει, εσένα όχι*); para **contestar** con una sola palabra (*— Ποιον περιμένεις; — Εσένα!*); y **después de preposición** (*για μένα, με σένα, χωρίς εσένα, με αυτήν*). Después de una preposición, *εμένα* y *εσένα* suelen perder la ε-: *για μένα, από σένα, σε μένα*; las dos formas se escriben.",
                "table": {"head": ["Persona", "Débil", "Fuerte", "Con preposición"], "rows": [
                    ["yo", "με", "εμένα", "για μένα"],
                    ["vos", "σε", "εσένα", "με σένα"],
                    ["él", "τον", "αυτόν", "με αυτόν"],
                    ["ella", "την", "αυτήν", "με αυτήν"],
                    ["eso", "το", "αυτό", "από αυτό"],
                    ["nosotros", "μας", "εμάς", "για μας"],
                    ["ustedes", "σας", "εσάς", "με σας"],
                    ["ellos, ellas", "τους, τις, τα", "αυτούς, αυτές, αυτά", "με αυτούς"],
                ]},
                "ex": [
                    ["*Εμένα* με ξέρει, *εσένα* όχι.", "A mí me conoce, a vos no."],
                    ["— Ποιον περιμένεις; — *Εσένα*!", "—¿A quién esperás? —¡A vos!"],
                    ["Αυτό το δώρο είναι *για σένα*.", "Este regalo es para vos."],
                    ["Θέλω να μιλήσω *με αυτήν*, όχι *με αυτόν*.", "Quiero hablar con ella, no con él."],
                    ["Χωρίς *εσάς* δεν μπορούμε να κάνουμε τίποτα.", "Sin ustedes no podemos hacer nada."],
                ],
                "warn": "Después de una preposición no va el débil: *για με* o *με σε* no existen; es *για μένα, με σένα*. Y no pongas *εγώ, εσύ*: el castellano dice «para mí», no «para yo», y el griego tampoco: *για μένα*, no *για εγώ*. Para «conmigo» y «con vos» tenés además *μαζί μου, μαζί σου*.",
                "tip": "*αυτός* quería decir «él mismo», y así entró al castellano: «automóvil» (se mueve solo), «autónomo» (se da su propia ley, *νόμος*), «autógrafo» (escrito por uno mismo).",
                "q": [
                    q("«Es para vos» es *Είναι…*", "για σένα", ["για σένα", "για σε", "για εσύ"],
                      why="Después de una preposición va el fuerte: *σένα*; *σε* va pegado al verbo."),
                    q("—¿A quién llamaste? —A ella: *— ___.*", "Αυτήν", ["Αυτήν", "Την", "Της"],
                      why="Sin verbo va el fuerte: *Αυτήν*; *την* necesita un verbo al lado."),
                ],
            },
            {
                "h": "Εμένα μου αρέσει, μου λείπεις",
                "r": "«A mí me gusta», «a vos te pasa»: el castellano repite el pronombre, y el griego también: *Εμένα μου αρέσει, εσένα σου αρέσει;* La sorpresa: para «a mí» y «a vos» la forma fuerte es la misma de siempre, *εμένα, εσένα* (en acusativo), y al lado va el débil en genitivo, *μου, σου*. Con un nombre se usa *σε*: *Στη Μαρία της αρέσει.* El mismo molde tiene **λείπω** (faltar, estar ausente), el verbo para **extrañar**: el griego no dice «yo extraño a Nikos» sino «a mí me falta Nikos»: *Μου λείπει ο Νίκος*. El que falta es el **sujeto**, en nominativo, y el verbo concuerda con él: *μου λείπεις* (me faltás: te extraño), *μου λείπουν οι φίλοι μου*.",
                "table": {"head": ["Persona", "Fuerte + débil", "Ejemplo"], "rows": [
                    ["yo", "εμένα μου", "Εμένα μου αρέσει η θάλασσα."],
                    ["vos", "εσένα σου", "Εσένα σου λείπει η Αργεντινή;"],
                    ["él, ella", "σε αυτόν του, σε αυτήν της", "Σε αυτήν της αρέσει το βουνό."],
                    ["nosotros", "εμάς μας", "Εμάς μας λείπουν οι φίλοι μας."],
                    ["ustedes", "εσάς σας", "Εσάς σας αρέσει το σπίτι;"],
                    ["un nombre", "στον Νίκο του, στη Μαρία της", "Στη Μαρία της λείπει ο Νίκος."],
                ]},
                "ex": [
                    ["*Εμένα μου* αρέσει η θάλασσα, *εσένα* σου αρέσει το βουνό.", "A mí me gusta el mar, a vos te gusta la montaña."],
                    ["*Μου λείπεις.*", "Te extraño (me faltás)."],
                    ["*Μου λείπει* η μητέρα μου.", "Extraño a mi mamá."],
                    ["*Σου λείπουν* οι φίλοι σου;", "¿Extrañás a tus amigos?"],
                    ["*Μας έλειψες* πολύ.", "Te extrañamos mucho (nos faltaste)."],
                ],
                "warn": "«Extraño a Nikos» no es *Λείπω τον Νίκο*, ni *Μου λείπει τον Νίκο*: el que falta va en nominativo, *Μου λείπει ο Νίκος*. Y cuidado con quién extraña a quién: *Μου λείπεις* es «te extraño», pero *Σου λείπω* es «me extrañás» (a vos te falto yo). Y «a mí me gusta» no es *Εγώ μου αρέσει*: la forma fuerte es *εμένα*.",
                "tip": "*λείπω* es de la familia de «elipsis» (la palabra que falta en la frase) y de «eclipse» (el sol que falta en el cielo).",
                "q": [
                    q("«Te extraño» es…", "Μου λείπεις.", ["Μου λείπεις.", "Σου λείπω.", "Σε λείπω."],
                      why="El que falta sos vos, *λείπεις*, y a mí, *μου*: «me faltás»."),
                    q("«A mí me gusta» es…", "Εμένα μου αρέσει.", ["Εμένα μου αρέσει.", "Εγώ μου αρέσει.", "Μου εμένα αρέσει."],
                      why="A mí es *Εμένα*, y se repite con *μου*; *Εγώ* es el que hace la acción."),
                    q("«Extraño a María» es…", "Μου λείπει η Μαρία.", ["Μου λείπει η Μαρία.", "Λείπω τη Μαρία.", "Μου λείπει τη Μαρία."],
                      why="María es la que falta: es el sujeto, *η Μαρία*."),
                ],
            },
            {
                "h": "Θυμώνω με, ερωτεύομαι, εμπιστεύομαι: con qué van",
                "r": "Los verbos de las emociones no siempre llevan la preposición del castellano. Algunos coinciden: **θυμώνω με** (enojarse con), **τσακώνομαι με** y **μαλώνω με** (pelearse con), **ντρέπομαι για** (tener vergüenza por). Otros van con **acusativo, sin preposición**, aunque en castellano lleven «de» o «en»: **ερωτεύομαι** κάποιον (enamorarse de alguien), **εμπιστεύομαι** κάποιον (confiar en alguien; con cosas también se oye *εμπιστεύομαι σε κάτι*), **ζηλεύω** κάποιον (tener celos de, envidiar a alguien). Y *μαλώνω* con acusativo es «retar»: *Η μητέρα μάλωσε το παιδί.* Con todos sirve el orden de esta semana: *Τη Μαρία την ερωτεύτηκε από την πρώτη μέρα.*",
                "table": {"head": ["Griego", "Castellano", "Ejemplo"], "rows": [
                    ["θυμώνω με κάποιον", "enojarse con alguien", "Θύμωσα με τον Νίκο."],
                    ["τσακώνομαι / μαλώνω με κάποιον", "pelearse con alguien", "Τσακώθηκα με τη Μαρία."],
                    ["μαλώνω κάποιον", "retar a alguien", "Η μητέρα μάλωσε το παιδί."],
                    ["ερωτεύομαι κάποιον", "enamorarse de alguien", "Ερωτεύτηκε την Άννα."],
                    ["εμπιστεύομαι κάποιον", "confiar en alguien", "Σε εμπιστεύομαι."],
                    ["ζηλεύω κάποιον", "tener celos de, envidiar a alguien", "Ζηλεύει τον αδερφό του."],
                    ["ντρέπομαι για κάτι", "tener vergüenza por algo", "Ντρέπομαι για αυτό που είπα."],
                ]},
                "ex": [
                    ["*Θύμωσα με* τον Νίκο, γιατί άργησε πάλι.", "Me enojé con Nikos, porque llegó tarde otra vez."],
                    ["Ο Πέτρος *ερωτεύτηκε τη* Μαρία σε ένα ταξίδι.", "Petros se enamoró de María en un viaje."],
                    ["*Σε εμπιστεύομαι.*", "Confío en vos."],
                    ["Τα παιδιά *τσακώνονται* όλη την ώρα.", "Los chicos se pelean todo el tiempo."],
                    ["*Ντράπηκα για* αυτό που είπα.", "Me dio vergüenza lo que dije."],
                ],
                "warn": "El castellano te hace poner una preposición que el griego no quiere: «me enamoré de ella» es *την ερωτεύτηκα*, no *ερωτεύτηκα από αυτήν*; «confío en vos» es, lo más natural, *σε εμπιστεύομαι* (*εμπιστεύομαι σε* se usa más con cosas: *στην κρίση του*). Pensalo como «la quiero», «te creo»: objeto directo.",
                "tip": "*ο έρωτας* es Eros, el dios del amor: de ahí «erótico». *η αγάπη* es el amor que se da, el de «ágape» (la comida que compartían los primeros cristianos). Y *η ζήλια* viene de la misma palabra antigua que el latín tomó y nos dejó en «celo» y «celos».",
                "q": [
                    q("«Me enamoré de Anna» es…", "Ερωτεύτηκα την Άννα.", ["Ερωτεύτηκα την Άννα.", "Ερωτεύτηκα από την Άννα.", "Ερωτεύτηκα της Άννας."],
                      why="*ερωτεύομαι* va directo, con acusativo y sin «de»."),
                    q("«Confío en vos» es…", "Σε εμπιστεύομαι.", ["Σε εμπιστεύομαι.", "Εμπιστεύομαι εσύ.", "Εμπιστεύομαι με σένα."],
                      why="*εμπιστεύομαι* va directo, sin «en»: *σε*, pegado al verbo."),
                ],
            },
            {
                "h": "Ο εαυτός μου: «a mí mismo»",
                "r": "«Me quiero», «me cuido»: en castellano el «me» alcanza. En griego, cuando uno se hace algo a sí mismo, muchas veces el verbo está en -μαι (*πλένομαι, ντύνομαι*, semana 10). Cuando no hay verbo en -μαι, o querés resaltar «a mí mismo», va **ο εαυτός μου**, con el posesivo débil de la persona: *τον εαυτό μου, τον εαυτό σου, τον εαυτό της*. Se declina como un masculino con el acento al final (*ο εαυτός, τον εαυτό, του εαυτού*) y es **masculino aunque hable una mujer**: *Η Μαρία αγαπάει τον εαυτό της*. Con *μας, σας, τους* se usa sobre todo el singular: *Πρέπει να προσέχουμε τον εαυτό μας.*",
                "table": {"head": ["Persona", "Acusativo", "Ejemplo"], "rows": [
                    ["yo", "τον εαυτό μου", "Μιλάω στον εαυτό μου."],
                    ["vos", "τον εαυτό σου", "Πρόσεχε τον εαυτό σου!"],
                    ["él / ella", "τον εαυτό του / της", "Η Άννα αγαπάει τον εαυτό της."],
                    ["nosotros", "τον εαυτό μας", "Πρέπει να προσέχουμε τον εαυτό μας."],
                    ["ustedes", "τον εαυτό σας", "Πιστέψτε στον εαυτό σας!"],
                    ["ellos, ellas", "τον εαυτό τους", "Δεν ξέρουν ακόμα τον εαυτό τους."],
                ]},
                "ex": [
                    ["Πρέπει να αγαπάς *τον εαυτό σου*.", "Tenés que quererte a vos mismo."],
                    ["Η Άννα μιλάει *στον εαυτό της* όταν μαγειρεύει.", "Anna habla sola cuando cocina."],
                    ["Μετά τον καβγά ντράπηκα για *τον εαυτό μου*.", "Después de la pelea tuve vergüenza de mí mismo."],
                    ["Με τους φίλους μου είμαι *ο εαυτός μου*.", "Con mis amigos soy yo mismo."],
                    ["Πρόσεχε *τον εαυτό σου*!", "¡Cuidate!"],
                ],
                "warn": "*την εαυτή της* no existe: *εαυτός* es masculino siempre, *Η Μαρία αγαπάει τον εαυτό της*. Y no lo confundas con «solo, sin ayuda»: «lo hice yo solo» es *το έκανα μόνος μου* (semana 22), no *ο εαυτός μου*.",
                "tip": "*εαυτός* tiene adentro a *αυτός*, «él mismo», el de «autobiografía» (la vida de uno mismo, escrita por uno mismo) y «autorretrato».",
                "more": ["*είμαι ο εαυτός μου* es «soy yo mismo, me muestro como soy»; *δεν είμαι ο εαυτός μου* es «no ando bien, no me reconozco»."],
                "q": [
                    q("«María se quiere a sí misma» es…", "Η Μαρία αγαπάει τον εαυτό της.", ["Η Μαρία αγαπάει τον εαυτό της.", "Η Μαρία την αγαπάει.", "Η Μαρία αγαπάει τον εαυτό μου."],
                      why="«A sí misma» es *τον εαυτό της*, siempre masculino; *την αγαπάει* es que quiere a otra."),
                    q("«Lo hice solo, sin ayuda» es…", "Το έκανα μόνος μου.", ["Το έκανα μόνος μου.", "Το έκανα ο εαυτός μου.", "Το έκανα τον εαυτό μου."],
                      why="*Μόνος μου* es «yo solo». *Ο εαυτός μου* es «mí mismo», cuando la acción cae sobre vos."),
                ],
            },
            {
                "h": "Ο ένας τον άλλο: «uno al otro»",
                "r": "«Se quieren», «nos ayudamos»: el castellano usa «se» o «nos». El griego tiene dos caminos. Algunos verbos tienen una forma en -μαι con ese sentido: *τσακώνονται* (se pelean), *αγαπιούνται* (se quieren), *αγκαλιάζονται* (se abrazan). Y con cualquier verbo sirve **ο ένας τον άλλο**: el primero en **nominativo** (es parte del sujeto), el segundo en el caso que pide el verbo: *ο ένας τον άλλο* (acusativo), *ο ένας στον άλλο* (con *σε*), *ο ένας με τον άλλο*, *ο ένας για τον άλλο*. El verbo va en plural. Con dos mujeres, *η μία την άλλη*; con un hombre y una mujer, el masculino. Para un grupo, también *μεταξύ μας, μεταξύ τους* (entre nosotros, entre ellos).",
                "table": {"head": ["El verbo pide", "Uno al otro", "Ejemplo"], "rows": [
                    ["acusativo", "ο ένας τον άλλο", "Βοηθάμε ο ένας τον άλλο."],
                    ["σε", "ο ένας στον άλλο", "Γράφουν ο ένας στον άλλο κάθε μέρα."],
                    ["με", "ο ένας με τον άλλο", "Μιλάνε ο ένας με τον άλλο."],
                    ["για", "ο ένας για τον άλλο", "Ζουν ο ένας για τον άλλο."],
                    ["dos mujeres", "η μία την άλλη", "Η Άννα και η Ελένη εμπιστεύονται η μία την άλλη."],
                    ["un grupo", "μεταξύ μας, μεταξύ τους", "Οι γείτονες τσακώνονται μεταξύ τους."],
                ]},
                "ex": [
                    ["Ο Νίκος και η Μαρία αγαπάνε *ο ένας τον άλλο*.", "Nikos y María se quieren."],
                    ["Η Άννα και η Ελένη εμπιστεύονται *η μία την άλλη*.", "Anna y Eleni confían una en la otra."],
                    ["Μετά τον καβγά δεν μιλούσαν *ο ένας στον άλλο*.", "Después de la pelea no se hablaban."],
                    ["Γράφαμε *ο ένας στον άλλο* κάθε εβδομάδα.", "Nos escribíamos todas las semanas."],
                    ["Οι γείτονες τσακώνονται *μεταξύ τους* κάθε μέρα.", "Los vecinos se pelean entre ellos todos los días."],
                ],
                "warn": "El «se» del castellano tienta a poner un pronombre: *Ο Νίκος και η Μαρία τους αγαπάνε* quiere decir «los quieren» (a otros). «Se quieren» es *αγαπάνε ο ένας τον άλλο*. Y el primero va en nominativo: *ο ένας*, no *τον ένα τον άλλο*.",
                "tip": "*άλλος* está en «alegoría» (decir una cosa para hablar de otra) y en «alergia», una palabra armada en el siglo XX con *άλλος* y *έργο*: una reacción «otra», distinta de la normal.",
                "more": ["Con neutros, *το ένα το άλλο*: *Τα παιδιά βοηθάνε το ένα το άλλο.*"],
                "q": [
                    q("«Se ayudan (uno al otro)» es…", "Βοηθάνε ο ένας τον άλλο.", ["Βοηθάνε ο ένας τον άλλο.", "Τους βοηθάνε.", "Βοηθάνε τον ένα τον άλλο."],
                      why="El que ayuda va en nominativo y el ayudado en acusativo: *ο ένας τον άλλο*."),
                    q("Dos amigas «se escriben»:", "Γράφουν η μία στην άλλη.", ["Γράφουν η μία στην άλλη.", "Γράφουν η μία την άλλη.", "Γράφουν ο ένας στον άλλο."],
                      why="Son dos mujeres, *η μία*, y se escribe «a» alguien: *στην άλλη*."),
                ],
            },
        ],
    },
    "vocab": [
        ["ο θυμός", "el enojo, la bronca", "Μίλησε με θυμό για την κυβέρνηση."],
        ["θυμώνω", "enojarse", "Μη θυμώνεις μαζί μου, δεν το ήξερα."],
        ["η ζήλια", "los celos; la envidia", "Η ζήλια του χάλασε τη σχέση τους."],
        ["ζηλεύω", "tener celos; envidiar", "Ζηλεύω τη Μαρία, γιατί μιλάει πέντε γλώσσες."],
        ["ο καβγάς", "la pelea", "Είχαμε έναν μεγάλο καβγά για τα λεφτά."],
        ["τσακώνομαι", "pelearse", "Τα παιδιά τσακώνονται όλη την ώρα."],
        ["μαλώνω", "pelearse; retar", "Η δασκάλα μάλωσε τον Γιώργο, γιατί άργησε."],
        ["η εμπιστοσύνη", "la confianza", "Χωρίς εμπιστοσύνη δεν υπάρχει φιλία."],
        ["εμπιστεύομαι", "confiar en", "Τον Νίκο τον εμπιστεύομαι."],
        ["η αγάπη", "el amor, el cariño", "Τα παιδιά χρειάζονται πολλή αγάπη."],
        ["ο έρωτας", "el amor, el enamoramiento", "Ο πρώτος έρωτας δεν ξεχνιέται."],
        ["ερωτεύομαι", "enamorarse", "Ερωτεύτηκα την Ελένη σε ένα ταξίδι στη Νάξο."],
        ["χωρίζω", "separar; separarse", "Ο Κώστας και η Άννα χώρισαν πριν από δύο χρόνια."],
        ["το διαζύγιο", "el divorcio", "Πήραν διαζύγιο μετά από δέκα χρόνια."],
        ["ο γάμος", "el casamiento", "Ο γάμος τους έγινε στη Σαντορίνη."],
        ["το συναίσθημα", "el sentimiento, la emoción", "Δεν είναι εύκολο να μιλάς για τα συναισθήματά σου."],
        ["η ντροπή", "la vergüenza", "Τι ντροπή! Ξέχασα τη γιορτή της."],
        ["ντρέπομαι", "tener vergüenza", "Ντρέπομαι να μιλήσω ελληνικά μπροστά σε πολλούς ανθρώπους."],
        ["η μοναξιά", "la soledad", "Τον χειμώνα στο νησί η μοναξιά είναι δύσκολη."],
        ["λείπω", "faltar; estar ausente; extrañar (el que falta es el sujeto)", "Μου λείπεις πολύ."],
        ["αγκαλιάζω", "abrazar", "Η γιαγιά αγκάλιασε τα παιδιά."],
        ["φιλάω", "besar", "Τη φίλησε και έφυγε."],
        ["πληγώνω", "lastimar, herir", "Δεν ήθελα να σε πληγώσω."],
        ["ο αυτοκράτορας", "el emperador", "Ο αυτοκράτορας έμενε σε ένα μεγάλο παλάτι."],
        ["η αυτοκράτειρα", "la emperatriz", "Η αυτοκράτειρα Θεοδώρα ήταν πολύ δυνατή γυναίκα."],
        ["η πρωτεύουσα", "la capital", "Η Αθήνα είναι η πρωτεύουσα της Ελλάδας από το 1834."],
        ["ο πατριάρχης", "el patriarca", "Ο πατριάρχης μένει στην Κωνσταντινούπολη."],
        ["ο χριστιανισμός", "el cristianismo", "Ο χριστιανισμός άλλαξε τον αρχαίο κόσμο."],
        ["η θρησκεία", "la religión", "Στο σχολείο έχουμε μάθημα θρησκείας."],
        ["η πίστη", "la fe", "Η πίστη της γιαγιάς μου ήταν πολύ δυνατή."],
        ["το ψηφιδωτό", "el mosaico", "Τα ψηφιδωτά της εκκλησίας είναι χρυσά."],
        ["ο τρούλος", "la cúpula", "Ο τρούλος της εκκλησίας είναι πολύ ψηλός."],
        ["το τείχος", "la muralla", "Τα τείχη της Πόλης ήταν πολύ ψηλά."],
        ["ο θρόνος", "el trono", "Ο γιος του βασιλιά ανέβηκε στον θρόνο."],
        ["η στάση", "la revuelta; la postura; la parada", "Περιμένω το λεωφορείο στη στάση."],
        ["το στέμμα", "la corona", "Ο αυτοκράτορας φορούσε χρυσό στέμμα."],
        ["ο κώδικας", "el código de leyes; el códice", "Ο κώδικας του Ιουστινιανού είναι πολύ σημαντικός."],
        ["ρωμαϊκός", "romano", "Στη Θεσσαλονίκη υπάρχει μια ρωμαϊκή αγορά."],
        ["βυζαντινός", "bizantino", "Πήγαμε στο Βυζαντινό Μουσείο της Αθήνας."],
        ["ορθόδοξος", "ortodoxo", "Οι περισσότεροι Έλληνες είναι ορθόδοξοι χριστιανοί."],
    ],
    "items": [
        # parte 0 — el objeto adelante con su pronombre (1-16)
        ch(0, "Elegí el pronombre.", "Τη Μαρία ___ ξέρω από το σχολείο.", "την", ["την", "τον", "της"], "*Τη Μαρία* es objeto directo y va adelante: se repite con *την*, como «A María la conozco». *της* sería el indirecto («le»)."),
        ch(0, "Elegí el pronombre.", "Το βιβλίο ___ διάβασα σε δύο μέρες.", "το", ["το", "τον", "την"], "*το βιβλίο* es neutro: el pronombre que lo repite es *το*. En castellano «el libro lo leí» lleva «lo» masculino; en griego manda el género griego."),
        ch(0, "Elegí el pronombre.", "Τους φίλους μου ___ βλέπω κάθε Σάββατο.", "τους", ["τους", "τις", "τα"], "*τους φίλους* es masculino plural: *τους*. *τις* es para femeninos (*τις φίλες*) y *τα*, para neutros."),
        ch(0, "Elegí la traducción.", "A Eleni la conozco bien.", "Την Ελένη την ξέρω καλά.", ["Την Ελένη την ξέρω καλά.", "Στην Ελένη την ξέρω καλά.", "Την Ελένη της ξέρω καλά."], "Objeto directo: sin la «a» del castellano (*σε*) y con el pronombre *την*. *της* es el pronombre del indirecto («le»)."),
        ch(0, "Elegí el pronombre.", "Στον Νίκο ___ αρέσει πολύ το θέατρο.", "του", ["του", "τον", "το"], "Con *αρέσει*, Nikos es objeto indirecto, como «A Nikos le gusta»: *σε* adelante y el genitivo *του*."),
        ch(0, "¿Qué significa?", "Τον είδα χθες τον Πέτρο.", "Lo vi ayer a Petros.", ["Lo vi ayer a Petros.", "Petros me vio ayer.", "Ayer Petros lo vio a él."], "*είδα* es «vi» (yo) y *τον Πέτρο* está en acusativo: es el objeto, repetido atrás como en «lo vi a Petros». «Petros lo vio» sería *Τον είδε ο Πέτρος*."),
        li(0, "Τη Μαρία την ξέρω.", ["Τη Μαρία την ξέρω.", "Η Μαρία με ξέρει.", "Τη Μαρία δεν την ξέρω."], "*Τη Μαρία την ξέρω*: «A María la conozco». *Η Μαρία με ξέρει* es «María me conoce» (ella es el sujeto)."),
        cz(0, PD, "Το κρασί ___ έφερε ο Κώστας.", "το", note="*το κρασί* es neutro y va adelante: se repite con *το*. El que trajo el vino es *ο Κώστας*, el sujeto, que va al final."),
        cz(0, PD, "Την πόλη ___ ξέρω καλά, γιατί έμενα εκεί.", "την", note="*η πόλη* es femenina, como «la ciudad»: *την*. Antes de ξ la ν se queda."),
        cz(0, PD, "Τα κλειδιά ___ βρήκα στην τσάντα μου.", "τα", note="*τα κλειδιά*, neutro plural: *τα*. En castellano «las llaves las encontré» es femenino; en griego, neutro."),
        cz(0, PD, "Στη Μαρία ___ είπα όλη την αλήθεια.", "της", note="«A María le dije»: indirecto, con *σε* adelante y el genitivo *της*. No *την*: eso sería «la»."),
        tr(0, "A Nikos lo conozco desde chico.", "Τον Νίκο τον ξέρω από παιδί.", ["Τον Νίκο τον ξέρω από μικρός.", "Τον Νίκο τον ξέρω από μικρό.", "Τον Νίκο τον ξέρω από μικρό παιδί.", "Τον Νίκο τον γνωρίζω από παιδί."], "Objeto adelante sin preposición (*Τον Νίκο*) y repetido con *τον*, como «A Nikos lo conozco». «Desde chico»: *από παιδί*."),
        tr(0, "El libro lo leí, pero no me gustó.", "Το βιβλίο το διάβασα, αλλά δεν μου άρεσε.", ["Το βιβλίο το διάβασα, όμως δεν μου άρεσε."], "*Το βιβλίο το διάβασα*: el mismo orden que el castellano, con *το* porque *βιβλίο* es neutro. «No me gustó»: aoristo, *δεν μου άρεσε*."),
        ty(0, "Poné el objeto adelante y repetilo con el pronombre.", "Ξέρω τη Μαρία.", "Τη Μαρία την ξέρω.", note="El objeto pasa adelante tal cual, en acusativo (*Τη Μαρία*), y al lado del verbo va el pronombre que concuerda: *την*."),
        fx(0, "Στη Μαρία την ξέρω από το σχολείο.", "Στη", "Τη", "preposicion", "Con *ξέρω* María es objeto directo: va sin *σε*, aunque el castellano diga «a María». *σε* es solo para el indirecto (*Στη Μαρία της είπα*)."),
        di(0, "Τα λεφτά τα έδωσα στον Νίκο.", note="*Τα λεφτά τα*: el objeto adelante y su pronombre, iguales. *έδωσα* con ω; *Νίκο* con ί."),
        # parte 1 — pronombres fuertes, μου λείπεις, los verbos de las emociones (17-34)
        ch(1, "Elegí la forma que se puede decir sola.", "— Ποιον περιμένεις; — ___!", "Εσένα", ["Εσένα", "Σε", "Εσύ"], "Para contestar con una sola palabra va la forma fuerte, *εσένα*. *σε* es débil y no se dice sola; *εσύ* es sujeto («vos»), y acá se pregunta por el objeto («¿a quién?»)."),
        ch(1, "Elegí.", "Αυτό το δώρο είναι για ___.", "σένα", ["σένα", "σε", "σου"], "Después de una preposición va la forma fuerte: *για σένα* (o *για εσένα*). *για σε* y *για σου* no existen."),
        ch(1, "Elegí: «A mí me gusta el mar, a vos la montaña».", "___ μου αρέσει η θάλασσα, εσένα σου αρέσει το βουνό.", "Εμένα", ["Εμένα", "Εγώ", "Μένα"], "La forma fuerte es *εμένα*, la de «a mí». *εγώ* es «yo», el sujeto. *μένα* sin ε- va solo después de preposición (*για μένα*)."),
        ch(1, "Elegí: «Extraño a mis amigos».", "Μου ___ οι φίλοι μου.", "λείπουν", ["λείπουν", "λείπει", "λείπω"], "Con *λείπω* el que falta es el sujeto: *οι φίλοι μου*, plural, así que el verbo va en plural: *λείπουν*."),
        ch(1, "Elegí: «Me enamoré de Eleni».", "Ερωτεύτηκα ___ Ελένη.", "την", ["την", "με την", "από την"], "*ερωτεύομαι* va con acusativo, sin preposición: «enamorarse de» es *ερωτεύομαι κάποιον*."),
        ch(1, "Elegí: «Me enojé con Nikos».", "Θύμωσα ___ τον Νίκο.", "με", ["με", "σε", "για"], "*θυμώνω με κάποιον*, como en castellano: «enojarse con»."),
        li(1, "Μου λείπεις.", ["Μου λείπεις.", "Σου λείπω.", "Μου λείπει."], "*Μου λείπεις*: «me faltás», o sea, te extraño. *Σου λείπω* es «me extrañás» y *Μου λείπει*, «lo (la) extraño»."),
        cz(1, FU, "Θέλω να μιλήσω με ___, όχι με τον αδερφό της. (ella)", "αυτήν", ["αυτή"], note="Después de preposición, la forma fuerte: *με αυτήν*. El débil *την* no puede ir después de *με*."),
        cz(1, FU, "___ μας αρέσει να τρώμε αργά το βράδυ. (nosotros)", "Εμάς", ["εμάς"], note="«A nosotros nos gusta»: la forma fuerte *εμάς* y al lado el débil *μας*, como *εμένα μου*."),
        cz(1, "Completá con el aoristo de λείπω.", "Μας ___ πολύ όταν ήσουν στην Κρήτη.", "έλειψες", note="«Te extrañamos» = «nos faltaste»: el sujeto es vos, *έλειψες*. El aoristo de *λείπω* es *έλειψα*."),
        cz(1, "Completá con el aoristo.", "Χθες ___ με τον αδερφό μου για τα λεφτά.", "τσακώθηκα", note="Aoristo de un verbo en -μαι: *τσακώνομαι → τσακώθηκα*. Y *με* como en castellano: «pelearse con»."),
        cz(1, "Completá con el aoristo.", "Ο Πέτρος ___ τη γυναίκα του από την πρώτη μέρα.", "ερωτεύτηκε", note="*ερωτεύομαι → ερωτεύτηκα, ερωτεύτηκε*. Y fijate: *τη γυναίκα του* va en acusativo, sin preposición, aunque el castellano diga «se enamoró de»."),
        tr(1, "Confío en vos.", "Σε εμπιστεύομαι.", ["Έχω εμπιστοσύνη σε σένα.", "Σου έχω εμπιστοσύνη.", "Εσένα σε εμπιστεύομαι.", "Εμπιστεύομαι εσένα.", "Εμπιστεύομαι σε σένα.", "Εμπιστεύομαι σε εσένα."], "*εμπιστεύομαι* va con acusativo: «confío en vos» es *σε εμπιστεύομαι*, sin preposición."),
        tr(1, "Extraño a mi mamá.", "Μου λείπει η μητέρα μου.", ["Μου λείπει η μαμά μου.", "Η μητέρα μου μου λείπει.", "Η μαμά μου μου λείπει."], "En griego la mamá es la que falta: sujeto en nominativo, *η μητέρα μου*, y a vos te falta: *μου λείπει*."),
        tr(1, "A mí no me gusta pelear.", "Εμένα δεν μου αρέσει να τσακώνομαι.", ["Εμένα δεν μου αρέσει να μαλώνω.", "Δεν μου αρέσει να τσακώνομαι.", "Δεν μου αρέσει να μαλώνω."], "«A mí me gusta» = *εμένα μου αρέσει*; con *δεν* en el medio: *Εμένα δεν μου αρέσει*. «Pelear» después de *αρέσει* va con *να*: *να τσακώνομαι* (en general, presente)."),
        ty(1, "Resaltá «a mí» con la forma fuerte adelante.", "Μου αρέσει η μουσική.", "Εμένα μου αρέσει η μουσική.", ["Εμένα μου αρέσει η μουσική"], note="La forma fuerte va adelante y el débil se queda: *Εμένα μου αρέσει*, como «A mí me gusta»."),
        fx(1, "Μου λείπει τη μητέρα μου.", "τη", "η", "caso", "Con *λείπω* el que falta es el sujeto: nominativo, *η μητέρα μου*. El castellano «extraño a mi mamá» empuja al acusativo."),
        di(1, "Εμένα μου αρέσει η θάλασσα, εσένα το βουνό.", note="*Εμένα* y *εσένα* con ε al principio y al final; *θάλασσα* con doble σ."),
        # parte 2 — ο εαυτός μου, ο ένας τον άλλο (35-50)
        ch(2, "Elegí.", "Πρέπει να αγαπάς τον ___ σου.", "εαυτό", ["εαυτό", "εαυτός", "εαυτού"], "Después de *τον*, acusativo: *τον εαυτό σου*. *εαυτός* es nominativo y *εαυτού*, genitivo."),
        ch(2, "Elegí: «Anna se cuida».", "Η Άννα προσέχει ___.", "τον εαυτό της", ["τον εαυτό της", "αυτήν", "τον εαυτό του"], "*εαυτός* es masculino aunque se trate de una mujer: *τον εαυτό*. Lo que cambia es el posesivo: *της*, porque es Anna."),
        ch(2, "Elegí: «Lo arreglé solo, sin ayuda».", "Το έφτιαξα ___.", "μόνος μου", ["μόνος μου", "ο εαυτός μου", "τον εαυτό μου"], "«Solo, sin ayuda» es *μόνος μου*. *τον εαυτό μου* es «a mí mismo», el objeto de la acción: no lo que acá se dice."),
        ch(2, "Elegí: «Nikos y María se quieren».", "Ο Νίκος και η Μαρία αγαπάνε ___.", "ο ένας τον άλλο", ["ο ένας τον άλλο", "τον ένα τον άλλο", "ο ένας ο άλλος"], "El primero va en nominativo (es parte del sujeto) y el segundo en el caso que pide *αγαπάω*, acusativo: *ο ένας τον άλλο*."),
        ch(2, "Elegí: dos amigas «se escriben».", "Η Άννα και η Ελένη γράφουν ___ κάθε εβδομάδα.", "η μία στην άλλη", ["η μία στην άλλη", "η μία την άλλη", "ο ένας στον άλλο"], "Son dos mujeres: *η μία… την άλλη*. Y *γράφω* pide *σε* para la persona («escribirle a alguien»): *η μία στην άλλη*."),
        li(2, "ο ένας τον άλλο", ["ο ένας τον άλλο", "ο ένας στον άλλο", "η μία την άλλη"], "*ο ένας τον άλλο*: «uno al otro», con acusativo. *ο ένας στον άλλο* lleva *σε* y *η μία την άλλη* es para dos mujeres."),
        cz(2, "Completá con ο εαυτός en la forma que va.", "Η Κατερίνα μιλάει στον ___ της όταν μαγειρεύει.", "εαυτό", note="*στον* es *σε* + *τον*: acusativo, *τον εαυτό*. Masculino aunque sea Katerina."),
        cz(2, "Completá con ο εαυτός en la forma que va.", "Με τους φίλους μου είμαι ο ___ μου.", "εαυτός", note="Después de *είμαι* va el nominativo: *είμαι ο εαυτός μου*, «soy yo mismo»."),
        cz(2, REC, "Μετά τον καβγά δεν μιλούσαν ο ένας ___ άλλο.", "στον", ["με τον"], note="*μιλάω σε κάποιον* (o *με κάποιον*): *ο ένας στον άλλο*. El primero queda en nominativo."),
        cz(2, REC, "Οι δύο αδερφές βοηθάνε η μία ___ άλλη.", "την", note="*βοηθάω* va con acusativo y son dos mujeres: *η μία την άλλη*."),
        cz(2, REC, "Ο Γιώργος και ο Κώστας ζηλεύουν ___ τον άλλο.", "ο ένας", note="El primero va en nominativo: *ο ένας*. No *τον ένα*: es parte del sujeto, como «uno» en «uno envidia al otro»."),
        tr(2, "¡Cuidate! (con εαυτός)", "Πρόσεχε τον εαυτό σου!", ["Να προσέχεις τον εαυτό σου!", "Πρόσεχε τον εαυτό σου.", "Να προσέχεις τον εαυτό σου.", "Πρόσεξε τον εαυτό σου!", "Πρόσεξε τον εαυτό σου."], "«Cuidarse» es *προσέχω τον εαυτό μου*: con *ο εαυτός* y el posesivo de la persona, *σου*. Como es un consejo para siempre, lo más común es el imperativo presente, *πρόσεχε*, o *να προσέχεις*."),
        tr(2, "Nos ayudamos uno al otro.", "Βοηθάμε ο ένας τον άλλο.", ["Βοηθάμε ο ένας τον άλλον.", "Βοηθούμε ο ένας τον άλλο.", "Βοηθούμε ο ένας τον άλλον.", "Βοηθάμε η μία την άλλη.", "Βοηθούμε η μία την άλλη."], "«Nos ayudamos» no lleva *μας*: el verbo va en plural (*βοηθάμε*) y después *ο ένας τον άλλο*."),
        ty(2, "Decilo con «uno al otro».", "Ο Νίκος αγαπάει τη Μαρία και η Μαρία αγαπάει τον Νίκο.", "Ο Νίκος και η Μαρία αγαπάνε ο ένας τον άλλο.", ["Ο Νίκος και η Μαρία αγαπούν ο ένας τον άλλο.", "Ο Νίκος και η Μαρία αγαπάνε ο ένας τον άλλον.", "Ο Νίκος και η Μαρία αγαπούν ο ένας τον άλλον.", "Ο Νίκος και η Μαρία αγαπιούνται."], "Los dos juntos son el sujeto, el verbo va en plural y después *ο ένας τον άλλο*: masculino, porque hay un hombre y una mujer."),
        fx(2, "Η Μαρία αγαπάει την εαυτή της.", "την εαυτή", "τον εαυτό", "genero", "*ο εαυτός* es masculino siempre, también para una mujer: *τον εαυτό της*. El femenino lo da el posesivo *της*."),
        di(2, "Πρέπει να πιστεύεις στον εαυτό σου.", note="*πιστεύεις* con ευ y ει; *εαυτό* empieza con ε y lleva αυ: «eaftó»."),
    ],
    "lecturas": [
        {
            "emoji": "🏛️",
            "title": "Το Βυζάντιο",
            "tema": "historia",
            "grammar": "El objeto adelante con su pronombre (τη νέα πόλη την ονόμασαν) y ο εαυτός (τον εαυτό τους)",
            "text": """
Το 330 μ.Χ. ο αυτοκράτορας Κωνσταντίνος έκανε μια παλιά ελληνική πόλη, το Βυζάντιο, πρωτεύουσα της Ρωμαϊκής Αυτοκρατορίας. Τη νέα πόλη την ονόμασαν Κωνσταντινούπολη. Οι Έλληνες τη λένε ακόμα και σήμερα απλώς «η Πόλη».

Οι κάτοικοί της δεν ονόμαζαν ποτέ τον εαυτό τους «Βυζαντινούς». Αυτό το όνομα το έδωσαν δυτικοί ιστορικοί πολύ αργότερα, τον 16ο αιώνα. Οι ίδιοι ήταν «Ρωμαίοι»: το κράτος τους ήταν η συνέχεια της Ρώμης. Μιλούσαν όμως ελληνικά, και από τον 7ο αιώνα τα ελληνικά έγιναν και η γλώσσα του κράτους.

Ο πιο γνωστός αυτοκράτορας ήταν ο Ιουστινιανός (527-565). Ήθελε να ξαναφτιάξει την παλιά αυτοκρατορία, και ο στρατηγός του, ο Βελισάριος, πήρε πίσω την Ιταλία και τη βόρεια Αφρική. Οι νομικοί του μάζεψαν τους ρωμαϊκούς νόμους σε έναν μεγάλο κώδικα. Αυτόν τον κώδικα τον μελετούν ακόμα οι φοιτητές της νομικής, και από αυτόν ξεκινάει το δίκαιο πολλών χωρών, και της Αργεντινής.

Το 532 όμως ο Ιουστινιανός σχεδόν έχασε τον θρόνο. Στον Ιππόδρομο, οι οπαδοί των δύο ομάδων, οι Πράσινοι και οι Βένετοι, ενώθηκαν εναντίον του και φώναζαν «Νίκα!», δηλαδή «νίκησε!». Η στάση κράτησε μια εβδομάδα και η μισή πόλη κάηκε. Ο αυτοκράτορας σκεφτόταν να φύγει με πλοίο. Ο ιστορικός Προκόπιος γράφει ότι τότε η αυτοκράτειρα Θεοδώρα είπε ότι εκείνη δεν θα έφευγε, γιατί «η βασιλεία είναι καλό σάβανο». Ο Ιουστινιανός έμεινε, και οι στρατιώτες του σκότωσαν στον Ιππόδρομο, όπως γράφει ο ίδιος ιστορικός, πάνω από τριάντα χιλιάδες ανθρώπους.

Πάνω στα καμένα ο Ιουστινιανός έχτισε την Αγία Σοφία, σε λιγότερο από έξι χρόνια (532-537). Τον μεγάλο τρούλο της τον βλέπουν ακόμα όσοι πάνε στην Πόλη. Λένε ότι ο αυτοκράτορας μπήκε μέσα και είπε «Σολομώντα, σε νίκησα», αλλά αυτή η ιστορία γράφτηκε αιώνες αργότερα.

Η αυτοκρατορία κράτησε πάνω από χίλια χρόνια, μέχρι το 1453. Ήταν ορθόδοξη, μιλούσε ελληνικά και λεγόταν ρωμαϊκή. Γι' αυτό οι Έλληνες ονόμαζαν για αιώνες τον εαυτό τους «Ρωμιούς».
""",
            "gloss": {
                "ομάδων": "de los equipos",
                "μελετούν": "estudian",
                "ονόμασαν": "llamaron, pusieron de nombre (de ονομάζω)",
                "ονόμαζαν": "llamaban (de ονομάζω)",
                "απλώς": "simplemente",
                "κάτοικοί": "los habitantes",
                "δυτικοί": "occidentales",
                "βόρεια": "del norte",
                "συνέχεια": "la continuación",
                "νομικοί": "los juristas",
                "μάζεψαν": "juntaron, reunieron (de μαζεύω)",
                "νόμους": "las leyes (de ο νόμος)",
                "νομικής": "de (la facultad de) derecho",
                "δίκαιο": "el derecho",
                "οπαδοί": "los hinchas, los seguidores",
                "ενώθηκαν": "se unieron",
                "εναντίον": "contra",
                "κάηκε": "se quemó",
                "βασιλεία": "el poder del rey, el reinado",
                "σάβανο": "la mortaja",
                "καμένα": "lo quemado, las ruinas quemadas",
            },
            "questions": [
                ["Πότε έγινε η Κωνσταντινούπολη πρωτεύουσα;", ["Το 330", "Το 532", "Το 1453"], "Το 330"],
                ["Ποιος είπε, στη στάση του 532, ότι δεν θα έφευγε;", ["Η Θεοδώρα", "Ο Ιουστινιανός", "Ο Προκόπιος"], "Η Θεοδώρα"],
                ["Τι έκανε ο Ιουστινιανός μετά τη στάση;", ["Έχτισε την Αγία Σοφία", "Έχτισε ξανά τον Ιππόδρομο", "Έφυγε από την Πόλη με πλοίο"], "Έχτισε την Αγία Σοφία"],
            ],
            "vf": [
                ["Ο Ιουστινιανός έφυγε από την Πόλη την ώρα της στάσης.", "λάθος", "Ο Ιουστινιανός έμεινε"],
                ["Η Αγία Σοφία χτίστηκε σε λιγότερο από έξι χρόνια.", "σωστό"],
                ["Ο Προκόπιος έγραψε και για την Αγία Σοφία.", "δεν αναφέρεται"],
                ["Οι «Βυζαντινοί» έλεγαν τον εαυτό τους «Ρωμαίους».", "σωστό"],
                ["Ο Βελισάριος ήταν στον Ιππόδρομο την ώρα της στάσης.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá las palabras de esta semana sobre el imperio",
                     "targets": ["αυτοκράτορας", "πρωτεύουσα", "κώδικα", "θρόνο", "στάση", "αυτοκράτειρα", "τρούλο", "ορθόδοξη"]},
        },
        {
            "emoji": "💔",
            "title": "Ένας καβγάς και μια συγγνώμη",
            "tema": "vida",
            "grammar": "Los pronombres fuertes (εμένα, εσένα, αυτήν), el objeto adelante y ο ένας στον άλλο",
            "text": """
Η Κατερίνα και ο Δημήτρης είναι μαζί τέσσερα χρόνια. Το περασμένο Σάββατο είχαν τον πρώτο τους μεγάλο καβγά.

Όλα άρχισαν με ένα μήνυμα. Ο Δημήτρης ήταν σε ένα πάρτι της δουλειάς, και στις δύο τη νύχτα του ήρθε ένα μήνυμα από μια συνάδελφο: «Πέρασα τέλεια μαζί σου απόψε!». Το μήνυμα το είδε πρώτη η Κατερίνα. Ζήλεψε και θύμωσε.

«Εμένα μου λες ότι θα γυρίσεις νωρίς, και σε σένα γράφουν άλλες στις δύο τη νύχτα;» φώναξε.

«Εγώ δεν έγραψα τίποτα! Εκείνη μου έγραψε», απάντησε ο Δημήτρης. «Δεν με εμπιστεύεσαι;»

«Εσένα σε εμπιστεύομαι. Αυτήν δεν την εμπιστεύομαι.»

Τσακώθηκαν για μία ώρα και είπαν ο ένας στον άλλο πράγματα που δεν τα πίστευαν. Στο τέλος ο Δημήτρης έφυγε και πήγε να κοιμηθεί στο σπίτι του αδερφού του.

Τις επόμενες δύο μέρες δεν μιλούσαν ο ένας στον άλλο. Η Κατερίνα ήταν μόνη στο σπίτι και σκεφτόταν. Ήταν θυμωμένη, αλλά της έλειπε. Και κάτι άλλο την ενοχλούσε: ντρεπόταν για τον εαυτό της. Τη ζήλια της την ήξερε από παλιά. Την είχε και με τον προηγούμενο φίλο της.

Την Τρίτη το βράδυ χτύπησε το κουδούνι. Ήταν ο Δημήτρης, με λουλούδια.

«Συγγνώμη», είπε. «Έπρεπε να σου εξηγήσω αμέσως, όχι να φωνάζω.»

«Όχι, εγώ σου ζητάω συγγνώμη. Σε πλήγωσα χωρίς λόγο.»

Αγκαλιάστηκαν. Μετά κάθισαν στην κουζίνα και μίλησαν πολλή ώρα, ήρεμα, για την εμπιστοσύνη. «Ξέρεις», είπε η Κατερίνα, «εμπιστοσύνη δεν σημαίνει ότι δεν ζηλεύεις ποτέ. Σημαίνει ότι μιλάμε ο ένας στον άλλο πριν θυμώσουμε.»
""",
            "gloss": {
                "περασμένο": "pasado (el sábado pasado)",
                "πάρτι": "la fiesta",
                "συνάδελφο": "una compañera de trabajo (de ο/η συνάδελφος)",
                "τέλεια": "bárbaro, perfecto",
                "απόψε": "esta noche",
                "φώναξε": "gritó (de φωνάζω)",
                "θυμωμένη": "enojada",
                "ενοχλούσε": "molestaba (de ενοχλώ)",
                "προηγούμενο": "anterior",
                "επόμενες": "siguientes",
                "κουδούνι": "el timbre",
                "λουλούδια": "flores",
                "εξηγήσω": "explicar (de εξηγώ)",
                "λόγο": "motivo, razón (χωρίς λόγο: sin motivo)",
                "αγκαλιάστηκαν": "se abrazaron",
                "ήρεμα": "con calma, tranquilos",
                "σημαίνει": "significa, quiere decir",
            },
            "questions": [
                ["Γιατί θύμωσε η Κατερίνα;", ["Είδε το μήνυμα μιας συναδέλφου", "Ο Δημήτρης έγραψε σε μια άλλη", "Ο Δημήτρης ξέχασε τη γιορτή της"], "Είδε το μήνυμα μιας συναδέλφου"],
                ["Πού κοιμήθηκε ο Δημήτρης μετά τον καβγά;", ["Στο σπίτι του αδερφού του", "Στο σπίτι μιας συναδέλφου", "Στο σπίτι της Κατερίνας"], "Στο σπίτι του αδερφού του"],
                ["Τι είναι η εμπιστοσύνη για την Κατερίνα;", ["Να μιλάνε πριν θυμώσουν", "Να μη ζηλεύει κανείς ποτέ", "Να μην τσακώνονται ποτέ"], "Να μιλάνε πριν θυμώσουν"],
            ],
            "vf": [
                ["Η Κατερίνα ζήλευε και με τον προηγούμενο φίλο της.", "σωστό"],
                ["Ο Δημήτρης ήρθε την Τρίτη χωρίς τίποτα στα χέρια.", "λάθος", "Ήταν ο Δημήτρης, με λουλούδια."],
                ["Η συνάδελφος του Δημήτρη είναι παντρεμένη.", "δεν αναφέρεται"],
                ["Μετά τον καβγά δεν μίλησαν για δύο μέρες.", "σωστό"],
                ["Ο Δημήτρης ζήτησε πρώτος συγγνώμη.", "σωστό"],
            ],
            "hunt": {"label": "Tocá los verbos de las emociones y de la pelea, en cualquier forma",
                     "targets": ["ζήλεψε", "θύμωσε", "τσακώθηκαν", "έλειπε", "ντρεπόταν", "πλήγωσα", "εμπιστεύεσαι", "ζηλεύεις"]},
        },
    ],
}

WEEK["can"] = [
    ("Poner el objeto adelante y repetirlo con su pronombre: Τη Μαρία την ξέρω, Στη Μαρία της είπα", [1, 4, 9, 11, 12, 14]),
    ("Usar los pronombres fuertes y decir que extrañás a alguien: εμένα μου αρέσει, για σένα, μου λείπεις", [17, 18, 19, 20, 25, 26, 30]),
    ("Hablar de pelearse, enojarse, enamorarse y confiar con la construcción griega", [21, 22, 27, 28, 29, 31]),
    ("Decir «a mí mismo» y «uno al otro»: τον εαυτό μου, ο ένας τον άλλο", [35, 36, 38, 42, 45, 47, 48]),
]
