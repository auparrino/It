# -*- coding: utf-8 -*-
"""Semana 18 — Πού πονάς;  Los verbos en -ώ, «me duele», los consejos, los números que se declinan."""
from base import q, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

PRES = "Completá con el presente."
AOR = "Completá con el aoristo."

WEEK = {
    "week": 18,
    "title": "Πού πονάς;",
    "level": "A2",
    "focus": "El último tipo de verbo activo: los que terminan en -ώ con acento (μπορώ, οδηγώ, ζω). Con ellos y con πονάω ya podés ir al médico: decir qué te duele, entender la receta y dar un consejo.",
    "fare": "Decir qué te duele y desde cuándo, entender «tres veces por día», aconsejar a un amigo enfermo, llamar por teléfono y disculparte por llegar tarde; decir un año, un piso y preguntar «¿cuál?» y «¿cuántos?».",
    "tema": "Los verbos en -ώ (tipo B2) en presente y aoristo; με πονάει; πρέπει να y καλύτερα να; numerales que se declinan, números hasta 1000 y años, ordinales, ποιος y πόσος",
    "keys": [
        "Los verbos en *-ώ* hacen *-ώ, -είς, -εί, -ούμε, -είτε, -ούν*: *μπορώ, μπορείς, μπορεί, μπορούμε, μπορείτε, μπορούν*.",
        "Su aoristo es en *-ησα* (*τηλεφώνησα, οδήγησα, άργησα, έζησα*) y, en unos pocos, en *-εσα*: *μπόρεσα, κάλεσα, πόνεσα*.",
        "«Me duele la cabeza»: *με πονάει το κεφάλι μου*. Lo que duele es el sujeto: si son dos, *με πονάνε τα πόδια μου*.",
        "Para aconsejar: *πρέπει να πας στον γιατρό*, *καλύτερα να μείνεις στο σπίτι*; en negativo, *να μην*.",
        "El 1, el 3 y el 4 cambian con el género: *τρεις φορές*, *τρία χάπια*; los cientos también: *διακόσιες φορές*, *διακόσια ευρώ*.",
        "*ποιος, ποια, ποιο* y *πόσος, πόση, πόσο* se declinan: *Ποιον είδες;*, *Πόσες φορές;*",
    ],
    "lesson": {
        "intro": "Ya conocés los verbos en -ω (*γράφω*), en -άω (*μιλάω*) y en -μαι (*σηκώνομαι*). Falta una familia, chica pero muy usada: los verbos en **-ώ**, con el acento al final. Uno lo usás desde la semana 11, *μπορώ*, y otro desde el primer día: *ευχαριστώ*. Esta semana los ordenamos, vamos al médico con ellos y, de paso, cerramos los números: los que cambian con el género, los cientos, los años y los ordinales.",
        "parts": [
            {"h": "Los verbos en -ώ", "blocks": [0, 1]},
            {"h": "Me duele: el cuerpo, el médico y los consejos", "blocks": [2, 3]},
            {"h": "Números que se declinan, años, ordinales, ποιος y πόσος", "blocks": [4, 5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "El presente de los verbos en -ώ",
                "r": ("*Μπορώ* es «puedo», *μπορείς* es «podés» y *μπορεί* es «puede». Son los finales de "
    "*γράφω*, pero acá la fuerza cae siempre en ellos. Con «nosotros» y «ellos» aparece "
    "*-ού-*: *μπορ**ούμε***, podemos, y *μπορ**ούν***, pueden."),
                "p": [("Hay cinco más que van igual. *Οδηγώ* es «manejo», *τηλεφωνώ* es «llamo por teléfono» y "
     "*αργώ* es «tardo». *Προσπαθώ* es «intento» y *ζω* es «vivo».")],
                "table": {"head": ["", "μπορώ", "οδηγώ", "ζω"], "rows": [
                    ["εγώ", "μπορώ", "οδηγώ", "ζω"],
                    ["εσύ", "μπορείς", "οδηγείς", "ζεις"],
                    ["αυτός, αυτή", "μπορεί", "οδηγεί", "ζει"],
                    ["εμείς", "μπορούμε", "οδηγούμε", "ζούμε"],
                    ["εσείς", "μπορείτε", "οδηγείτε", "ζείτε"],
                    ["αυτοί", "μπορούν", "οδηγούν", "ζουν"],
                ]},
                "ex": [
                    ["Ο Νίκος *οδηγεί* πολύ γρήγορα.", "Nikos maneja muy rápido."],
                    ["Πού *ζείτε*; – *Ζούμε* στο Μπουένος Άιρες.", "¿Dónde viven? – Vivimos en Buenos Aires."],
                    ["Η Ελένη *αργεί* πάντα στο μάθημα.", "Eleni siempre llega tarde a la clase."],
                    ["*Προσπαθώ* να μάθω ελληνικά.", "Intento aprender griego."],
                    ["Τα παιδιά *τηλεφωνούν* στη γιαγιά τους κάθε Κυριακή.", "Los chicos llaman a su abuela todos los domingos."],
                ],
                "warn": ("Son otro grupo que el de *μιλάω*. Para saber cuál es cuál, fijate en la forma de «vos»: "
    "*μιλ**άς***, hablás, pero *μπορ**είς***, podés."),
                "tip": ("Ya usabas dos verbos de este grupo, *ευχαριστώ* y *παρακαλώ*. Si agradecen varios, "
    "dicen *ευχαριστ**ούμε***."),
                "more": [
                    "*ζω* es corto y sus formas de una sílaba no llevan acento escrito: *ζω, ζεις, ζει, ζουν*. De *ζω* salen *το ζώο* (el animal) y nuestro «zoológico».",
                    "*ζω* y *μένω*: los dos sirven para decir dónde vivís (*ζω / μένω στην Αθήνα*). Pero «estar vivo» o «vivir bien» es *ζω*, y «quedarse» es *μένω*.",
                ],
                "q": [
                    q("«Vos podés» es…", "μπορείς", ["μπορείς", "μπορείτε", "μπορεί"],
                      why="«Vos» en esta familia es *-είς*: *μπορείς*; el *-άς* es de *μιλάω*."),
                    q("«Nosotros vivimos» es…", "ζούμε", ["ζούμε", "ζουν", "ζείτε"],
                      why="«Nosotros» es *-ούμε*: *ζούμε*; *ζείτε* es «ustedes viven»."),
                    q("¿Cuál de estos verbos es de la familia de *μπορώ*?", "ευχαριστώ", ["ευχαριστώ", "μιλάω", "γράφω"],
                      why="Termina en *-ώ* acentuada, como *μπορώ*: *ευχαριστώ, ευχαριστείς*."),
                ],
            },
            {
                "h": "El aoristo: -ησα (y unos pocos en -εσα)",
                "r": ("El pasado de estos verbos termina casi siempre en *-ησα*, como *μίλησα*. *Τηλεφώνησα* "
    "es «llamé por teléfono», *οδήγησα* es «manejé» y *άργησα* es «llegué tarde»."),
                "p": [("Hay tres que terminan en *-εσα* y se aprenden aparte. *Μπόρεσα* es «pude», *κάλεσα* es "
     "«invité» y *πόνεσα* es «tuve dolor»."),
    ("Con *θα* y con *να* se queda la misma vocal: *θα τηλεφων**ήσω***, voy a llamar, y *δεν "
     "θα μπορ**έσω***, no voy a poder.")],
                "table": {"head": ["Presente", "Con να / θα", "Aoristo (yo)", "Aoristo (nosotros)", "Castellano"], "rows": [
                    ["τηλεφωνώ", "να τηλεφωνήσω", "τηλεφώνησα", "τηλεφωνήσαμε", "llamé por teléfono"],
                    ["οδηγώ", "να οδηγήσω", "οδήγησα", "οδηγήσαμε", "manejé"],
                    ["αργώ", "να αργήσω", "άργησα", "αργήσαμε", "tardé, llegué tarde"],
                    ["προσπαθώ", "να προσπαθήσω", "προσπάθησα", "προσπαθήσαμε", "intenté"],
                    ["ζω", "να ζήσω", "έζησα", "ζήσαμε", "viví"],
                    ["μπορώ", "να μπορέσω", "μπόρεσα", "μπορέσαμε", "pude"],
                    ["καλώ", "να καλέσω", "κάλεσα", "καλέσαμε", "llamé, invité"],
                    ["πονάω", "να πονέσω", "πόνεσα", "πονέσαμε", "tuve dolor (με πόνεσε: me dolió)"],
                ]},
                "ex": [
                    ["Χθες *τηλεφώνησα* στον γιατρό.", "Ayer llamé al médico."],
                    ["Συγγνώμη, *άργησα*!", "Perdón, ¡llegué tarde!"],
                    ["Δεν *μπόρεσα* να έρθω στο πάρτι.", "No pude venir a la fiesta."],
                    ["Ο παππούς μου *έζησε* ενενήντα χρόνια.", "Mi abuelo vivió noventa años."],
                    ["Θα σε *καλέσω* στα γενέθλιά μου.", "Te voy a invitar a mi cumpleaños."],
                ],
                "warn": ("Nosotros decimos «**la** llamé». En griego se le llama **a** alguien, y va la palabrita "
    "de «a ella»: ***της** τηλεφώνησα*. Con el nombre es *τηλεφώνησα **στη** Μαρία*."),
                "q": [
                    q("¿Cuál es el aoristo de *τηλεφωνώ* (yo)?", "τηλεφώνησα", ["τηλεφώνησα", "τηλεφώνησε", "τηλεφωνήσω"],
                      why="Los en *-ώ* hacen *-ησα*, con el acento atrás: *τηλεφώνησα*. En *-ε*, llamó él."),
                    q("«No pude» es…", "δεν μπόρεσα", ["δεν μπόρεσα", "δεν μπόρεσε", "δεν μπορώ"],
                      why="Es de los pocos con *-εσ-*: *μπόρεσα*; *δεν μπορώ* es «no puedo»."),
                    q("«La llamé por teléfono» es…", "της τηλεφώνησα", ["της τηλεφώνησα", "την τηλεφώνησα", "η τηλεφώνησα"],
                      why="En griego se le llama «a» alguien: *της*, y no *την*."),
                ],
            },
            {
                "h": "Με πονάει το κεφάλι: me duele la cabeza",
                "r": ("Se arma casi como en castellano. ***Με πονάει** το κεφάλι μου* es «me duele la cabeza». "
    "Si duelen dos cosas, el verbo va en plural: ***με πονάνε** τα πόδια μου*, me duelen los "
    "pies. Y se agrega *μου*, como si dijeras «mi cabeza»."),
                "p": ["También vas a oír *μου πονάει*. El pasado es *με **πόνεσε***, me dolió."],
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Πού πονάς; / Πού πονάτε;", "¿Dónde te duele? / ¿Dónde le duele?"],
                    ["Με πονάει το κεφάλι μου.", "Me duele la cabeza."],
                    ["Με πονάει ο λαιμός μου.", "Me duele la garganta."],
                    ["Με πονάνε τα δόντια μου.", "Me duelen los dientes."],
                    ["Τον πονάει η πλάτη του.", "Le duele la espalda (a él)."],
                    ["Έχω πυρετό.", "Tengo fiebre."],
                    ["Είμαι άρρωστος. / Είμαι άρρωστη.", "Estoy enfermo. / Estoy enferma."],
                    ["Τι έχεις; – Δεν είμαι καλά.", "¿Qué tenés? – No estoy bien."],
                ]},
                "ex": [
                    ["*Με πονάει* το στόμα μου.", "Me duele la boca."],
                    ["Τι έχεις; – *Με πονάνε* τα μάτια μου.", "¿Qué tenés? – Me duelen los ojos."],
                    ["Τη Μαρία *την πονάει* το χέρι της.", "A María le duele la mano."],
                    ["Χθες *με πόνεσε* πολύ το αυτί μου.", "Ayer me dolió mucho el oído."],
                    ["Έχω έναν *πόνο* εδώ, στην καρδιά.", "Tengo un dolor acá, en el corazón."],
                ],
                "warn": ("El género no es el nuestro. *Το χέρι*, la mano, y *το κεφάλι*, la cabeza, son neutros. "
    "*Ο λαιμός*, la garganta, es masculino."),
                "tip": ("Varias partes del cuerpo están en el nombre de su médico. *Καρδιά* está en "
    "«cardiólogo», *δόντι* en «odontólogo» y *πόδι* en «podólogo»."),
                "more": [
                    "*το χέρι* es la mano y también el brazo; *το πόδι*, el pie y también la pierna. Los plurales: *τα χέρια, τα πόδια, τα μάτια, τα αυτιά, τα δόντια*.",
                    "A un enfermo se le desea *Περαστικά!* («que se te pase»).",
                ],
                "q": [
                    q("«Me duelen los dientes» es…", "Με πονάνε τα δόντια μου.", ["Με πονάνε τα δόντια μου.", "Με πονάει τα δόντια μου.", "Με πονάνε οι δόντια μου."],
                      why="Los dientes son varios y son el sujeto: *πονάνε*; y *δόντια* es neutro, *τα*."),
                    q("«La mano» en griego es…", "το χέρι", ["το χέρι", "η χέρι", "ο χέρι"],
                      why="*χέρι* termina en *-ι*: es neutro, aunque digamos «la mano»."),
                    q("*Πού πονάς;* pregunta…", "dónde te duele", ["dónde te duele", "dónde vivís", "cuánto te duele"],
                      why="*πονάω* es doler y *πού*, «dónde»: el médico pregunta por el lugar."),
                ],
            },
            {
                "h": "Consejos y recetas: πρέπει να, καλύτερα να",
                "r": "Para «tenés que», ***πρέπει να** πας στον γιατρό*. Más suave, «mejor quedate», ***καλύτερα να** μείνεις στο σπίτι*. Para lo contrario, *να μην*.",
                "p": ["Una receta dice cuántas veces: *τρεις φορές **την ημέρα***, tres veces por día. Ese «por» no se traduce."],
                "table": {"head": ["Griego", "Castellano"], "rows": [
                    ["Πρέπει να πας στον γιατρό.", "Tenés que ir al médico."],
                    ["Πρέπει να πάρεις αυτό το φάρμακο.", "Tenés que tomar este remedio."],
                    ["Καλύτερα να μείνεις στο σπίτι.", "Mejor quedate en casa."],
                    ["Καλύτερα να μην οδηγήσεις.", "Mejor no manejes."],
                    ["μία φορά την ημέρα", "una vez por día"],
                    ["δύο φορές την εβδομάδα", "dos veces por semana"],
                    ["ένα χάπι το πρωί και ένα το βράδυ", "una pastilla a la mañana y una a la noche"],
                ]},
                "ex": [
                    ["Έχεις πυρετό; *Καλύτερα να* μείνεις στο κρεβάτι.", "¿Tenés fiebre? Mejor quedate en la cama."],
                    ["*Πρέπει να* τηλεφωνήσεις στον γιατρό.", "Tenés que llamar al médico."],
                    ["*Καλύτερα να μην* πιεις καφέ το βράδυ.", "Mejor no tomes café a la noche."],
                    ["Θα πάρετε το χάπι *τρεις φορές την ημέρα*.", "Va a tomar la pastilla tres veces por día."],
                ],
                "warn": "Un remedio no se bebe. Se toma con *παίρνω*: ***παίρνω** ένα χάπι*.",
                "more": ["*γιατρός* sirve para él y para ella: *ο γιατρός* es el médico y *η γιατρός*, la médica. Cambia solo el artículo: *Πρέπει να δεις τη γιατρό.*"],
                "q": [
                    q("«Mejor andá al médico» es…", "Καλύτερα να πας στον γιατρό.", ["Καλύτερα να πας στον γιατρό.", "Καλύτερα πας στον γιατρό.", "Καλύτερα θα πας στον γιατρό."],
                      why="*Καλύτερα* va con *να*: *καλύτερα να πας*, «mejor que vayas»."),
                    q("«Dos veces por día» es…", "δύο φορές την ημέρα", ["δύο φορές την ημέρα", "δύο φορά την ημέρα", "δύο φορές για ημέρα"],
                      why="Dos es plural, *φορές*, y «por día» se dice con *την ημέρα*, sin preposición."),
                    q("¿Con qué verbo «se toma» una pastilla?", "παίρνω", ["παίρνω", "πίνω", "τρώω"],
                      why="Los remedios se «toman» con *παίρνω*, como un colectivo. *Πίνω* es para lo líquido."),
                ],
            },
            {
                "h": "Uno, tres y cuatro cambian con el género",
                "r": "Nosotros cambiamos «un» y «una». El griego cambia también el tres y el cuatro: ***τρεις** φορές*, tres veces, pero ***τρία** χάπια*, tres pastillas. Lo mismo ***τέσσερις*** y ***τέσσερα***.",
                "p": [("*Τρεις* y *τέσσερις* van con las cosas de *ο* y de *η*. *Τρία* y *τέσσερα*, con las de "
     "*το*, y para contar. Hasta el cien, los que no terminan en uno, tres o cuatro quedan "
     "siempre igual.")],
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["1", "ένας (acusativo: έναν)", "μία", "ένα"],
                    ["3", "τρεις", "τρεις", "τρία"],
                    ["4", "τέσσερις", "τέσσερις", "τέσσερα"],
                    ["ejemplo", "τρεις μήνες", "τρεις φορές", "τρία χάπια"],
                ]},
                "ex": [
                    ["Το φάρμακο, *τρεις* φορές την ημέρα.", "El remedio, tres veces por día."],
                    ["Πήρα *τρία* χάπια.", "Tomé tres pastillas."],
                    ["Περίμενα *τέσσερις* ώρες στο νοσοκομείο.", "Esperé cuatro horas en el hospital."],
                    ["Έχουν *τέσσερα* παιδιά: *τρεις* γιους και *μία* κόρη.", "Tienen cuatro hijos: tres varones y una mujer."],
                    ["Είναι είκοσι *τριών* χρονών.", "Tiene veintitrés años."],
                ],
                "warn": "En los números largos cambia el final: *είκοσι **τρεις** μέρες*, *είκοσι **τρία** χρόνια*.",
                "more": [
                    "13 y 14 hacen lo mismo: *δεκατρείς / δεκατρία*, *δεκατέσσερις / δεκατέσσερα*.",
                    "En genitivo son *τριών* y *τεσσάρων*: se usan sobre todo para la edad (*είναι τεσσάρων χρονών*).",
                ],
                "q": [
                    q("«Tres veces» es…", "τρεις φορές", ["τρεις φορές", "τρία φορές", "τρίτες φορές"],
                      why="*φορά* es femenina: *τρεις*; *τρία* es solo para los neutros."),
                    q("«Cuatro pastillas» es…", "τέσσερα χάπια", ["τέσσερα χάπια", "τέσσερις χάπια", "τέταρτα χάπια"],
                      why="*χάπι* es neutro: *τέσσερα*; *τέσσερις* es para masculinos y femeninos."),
                    q("¿Cuál de estos números NO cambia con el género?", "πέντε", ["πέντε", "τρία", "ένα"],
                      why="*πέντε* sirve para los tres géneros; solo cambian uno, tres y cuatro."),
                ],
            },
            {
                "h": "Los cientos, el mil y los años",
                "r": ("Cien es *εκατό*, y delante de otro número, *εκατόν*: *εκατόν είκοσι*. Los demás "
    "terminan en *-κόσια*: *διακόσια*, *τριακόσια*. Mil es *χίλια*, y dos mil, *δύο "
    "χιλιάδες*."),
                "p": ["Un año se dice entero, con *το*: ***το** χίλια εννιακόσια ογδόντα*, en 1980. Sin ninguna palabra para «en».",
                 "Del 200 al 1000 cambian con lo que contás: *διακόσι**ες** φορές*, *διακόσι**οι** άνθρωποι*."],
                "table": {"head": ["Número", "Griego"], "rows": [
                    ["100 / 101", "εκατό / εκατόν ένα"],
                    ["200", "διακόσια"],
                    ["300", "τριακόσια"],
                    ["400", "τετρακόσια"],
                    ["500", "πεντακόσια"],
                    ["600", "εξακόσια"],
                    ["700", "επτακόσια"],
                    ["800", "οκτακόσια"],
                    ["900", "εννιακόσια"],
                    ["1000", "χίλια"],
                    ["2000", "δύο χιλιάδες"],
                    ["1980", "χίλια εννιακόσια ογδόντα"],
                    ["2026", "δύο χιλιάδες είκοσι έξι"],
                ]},
                "ex": [
                    ["Το νοίκι είναι *πεντακόσια* ευρώ.", "El alquiler es de quinientos euros."],
                    ["Στο νοσοκομείο δουλεύουν *τριακόσιοι* γιατροί.", "En el hospital trabajan trescientos médicos."],
                    ["Σου το είπα *χίλιες* φορές!", "¡Te lo dije mil veces!"],
                    ["Ο παππούς μου ήρθε στην Αργεντινή *το 1950*.", "Mi abuelo vino a la Argentina en 1950."],
                    ["Το *480 π.Χ.* οι Αθηναίοι πήγαν στη Σαλαμίνα.", "En el 480 a. C. los atenienses fueron a Salamina."],
                ],
                "warn": "No va ningún «y» en el medio.",
                "q": [
                    q("¿Cómo se dice 500?", "πεντακόσια", ["πεντακόσια", "πενήντα", "πέντε χιλιάδες"],
                      why="*-κόσια* son los cientos: *πεντακόσια*, 500; *πενήντα* es 50 y *πέντε χιλιάδες*, 5000."),
                    q("«Doscientas veces» es…", "διακόσιες φορές", ["διακόσιες φορές", "διακόσια φορές", "διακόσιοι φορές"],
                      why="*φορές* es femenino plural, y los cientos concuerdan: *διακόσιες*."),
                    q("«En 2004» es…", "το 2004", ["το 2004", "σε 2004", "με το 2004"],
                      why="El año lleva *το* y nada más. *Σε 2004* es calco del castellano."),
                ],
            },
            {
                "h": "Primero, segundo, tercero: los ordinales",
                "r": "*Πρώτος*, *δεύτερος*, *τρίτος* cambian como cualquier adjetivo: *η **πρώτη** φορά*, la primera vez; *ο **δεύτερος** όροφος*, el segundo piso; *το **τρίτο** παιδί*.",
                "table": {"head": ["", "Ordinal", "Dónde lo viste"], "rows": [
                    ["1.º", "πρώτος", "protagonista, prototipo"],
                    ["2.º", "δεύτερος", "η Δευτέρα (lunes: el segundo día)"],
                    ["3.º", "τρίτος", "η Τρίτη (martes)"],
                    ["4.º", "τέταρτος", "η Τετάρτη (miércoles); και τέταρτο (y cuarto)"],
                    ["5.º", "πέμπτος", "η Πέμπτη (jueves)"],
                    ["6.º", "έκτος", "έξι"],
                    ["7.º", "έβδομος", "η εβδομάδα (la semana: siete días)"],
                    ["8.º", "όγδοος", "ογδόντα"],
                    ["9.º", "ένατος", "εννέα"],
                    ["10.º", "δέκατος", "δέκα"],
                ]},
                "ex": [
                    ["Μένω στον *τρίτο* όροφο.", "Vivo en el tercer piso."],
                    ["Είναι η *πρώτη* μου φορά στην Ελλάδα.", "Es mi primera vez en Grecia."],
                    ["Το *δεύτερο* παιδί της είναι γιατρός.", "Su segundo hijo es médico."],
                    ["Ο Ιπποκράτης έζησε τον *πέμπτο* αιώνα π.Χ.", "Hipócrates vivió en el siglo V a. C. (ο αιώνας: el siglo)"],
                ],
                "warn": "«El tercer piso» no es *ο τρία όροφος*. Es *ο **τρίτος** όροφος*.",
                "tip": "Los días salen de ahí. *Δευτέρα* es el segundo y *Πέμπτη*, el quinto, porque se cuenta desde el domingo.",
                "q": [
                    q("«La tercera vez» es…", "η τρίτη φορά", ["η τρίτη φορά", "η τρία φορά", "η τρεις φορά"],
                      why="«Tercera» es *τρίτη*; *τρεις* y *τρία* son «tres»."),
                    q("¿Qué ordinal se esconde en *Πέμπτη* (jueves)?", "quinto", ["quinto", "cuarto", "primero"],
                      why="*Πέμπτη* es «la quinta»: los griegos cuentan desde el domingo. La cuarta, *Τετάρτη*, es el miércoles."),
                    q("«El segundo piso» es…", "ο δεύτερος όροφος", ["ο δεύτερος όροφος", "ο δύο όροφος", "η Δευτέρα όροφος"],
                      why="*όροφος* es masculino: *δεύτερος*; *Δευτέρα* es el lunes."),
                ],
            },
            {
                "h": "Ποιος; Πόσος; — quién, cuál, cuánto",
                "r": ("«Quién» y «cuál» son la misma palabra, y cambia según por quién preguntás. Por un "
    "hombre es ***ποιος***: ***ποιος** ήρθε;*, ¿quién vino? Por una mujer es ***ποια***: "
    "***ποια** είναι αυτή;*, ¿quién es ella?"),
                "p": [("Si preguntás a quién viste o a quién esperás, el masculino pasa a *ποιον*: ***ποιον** "
     "είδες;*, ¿a quién viste?"),
    ("«Cuánto» también cambia, según lo que contás: ***πόσες** φορές;*, ¿cuántas veces?, pero "
     "***πόσα** βιβλία;*, ¿cuántos libros?")],
                "table": {"head": ["", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["quién, cuál (sujeto)", "ποιος", "ποια", "ποιο"],
                    ["a quién, cuál (acusativo)", "ποιον", "ποια", "ποιο"],
                    ["de quién (genitivo)", "ποιανού", "ποιανής", "ποιανού"],
                    ["quiénes, cuáles (sujeto)", "ποιοι", "ποιες", "ποια"],
                    ["a quiénes, cuáles (acusativo)", "ποιους", "ποιες", "ποια"],
                    ["cuánto, cuánta", "πόσος", "πόση", "πόσο"],
                    ["cuántos, cuántas (sujeto)", "πόσοι", "πόσες", "πόσα"],
                    ["cuántos, cuántas (acusativo)", "πόσους", "πόσες", "πόσα"],
                ]},
                "ex": [
                    ["*Ποιος* είναι ο γιατρός σου;", "¿Quién es tu médico?"],
                    ["*Ποιον* είδες στο νοσοκομείο; – Τον Κώστα.", "¿A quién viste en el hospital? – A Kostas."],
                    ["*Ποια* μέρα θα πας στον γιατρό;", "¿Qué día vas a ir al médico?"],
                    ["Με *ποιον* μιλάς;", "¿Con quién hablás?"],
                    ["*Πόσες* φορές την ημέρα παίρνεις το φάρμακο;", "¿Cuántas veces por día tomás el remedio?"],
                    ["*Πόσοι* άνθρωποι περιμένουν;", "¿Cuántas personas esperan?"],
                ],
                "warn": "*Τι*, «qué», no cambia nunca. Y para preguntar un precio va siempre *πόσο*: *πόσο κάνει;*, ¿cuánto sale?",
                "more": ["Para el genitivo vas a ver también las formas cortas *ποιου* y *ποιας*, y en plural *ποιων*: *Ποιανού* y *ποιου* valen lo mismo."],
                "q": [
                    q("«¿A quién invitaste?» es…", "Ποιον κάλεσες;", ["Ποιον κάλεσες;", "Ποιος κάλεσες;", "Ποιανού κάλεσες;"],
                      why="Es al que invitaste: acusativo, *Ποιον*; *Ποιος* pregunta por el que hace."),
                    q("«¿Cuántas horas?» es…", "Πόσες ώρες;", ["Πόσες ώρες;", "Πόσα ώρες;", "Πόσοι ώρες;"],
                      why="*ώρες* es femenino plural: *Πόσες*."),
                    q("Preguntás por una mujer: «¿Quién es?»", "Ποια είναι;", ["Ποια είναι;", "Ποιος είναι;", "Ποιον είναι;"],
                      why="Es una mujer y es el sujeto: *Ποια*; *Ποιος* es para un varón."),
                ],
            },
        ],
    },
    "vocab": [
        ["τηλεφωνώ", "llamar por teléfono", "Θα σου τηλεφωνήσω αύριο."],
        ["οδηγώ", "manejar; guiar", "Δεν οδηγώ το βράδυ."],
        ["ζω", "vivir", "Ζούμε σε ένα μικρό χωριό."],
        ["αργώ", "tardar, llegar tarde", "Το λεωφορείο αργεί πάντα."],
        ["προσπαθώ", "intentar, tratar de", "Προσπαθώ να καταλάβω."],
        ["καλώ", "llamar; invitar", "Σε καλώ στο σπίτι μου."],
        ["πονάω", "doler; tener dolor", "Πού πονάς;"],
        ["το σώμα", "el cuerpo", "Με πονάει το σώμα μου."],
        ["το κεφάλι", "la cabeza", "Με πονάει το κεφάλι μου."],
        ["το μάτι", "el ojo", "Τα μάτια της είναι πράσινα."],
        ["το αυτί", "la oreja, el oído", "Με πονάει το αυτί μου."],
        ["το στόμα", "la boca", "Ανοίξτε το στόμα σας."],
        ["το δόντι", "el diente", "Το παιδί έχει τέσσερα δόντια."],
        ["το χέρι", "la mano; el brazo", "Δώσε μου το χέρι σου."],
        ["το πόδι", "el pie; la pierna", "Με πονάνε τα πόδια μου."],
        ["η πλάτη", "la espalda", "Τον πονάει η πλάτη του."],
        ["ο λαιμός", "la garganta; el cuello", "Ο λαιμός μου είναι κόκκινος."],
        ["η καρδιά", "el corazón", "Έχει καλή καρδιά."],
        ["ο γιατρός", "el médico", "Πρέπει να πας στον γιατρό."],
        ["το φάρμακο", "el remedio", "Πήρες το φάρμακό σου;"],
        ["το χάπι", "la pastilla", "Παίρνω ένα χάπι το πρωί."],
        ["ο πυρετός", "la fiebre", "Το παιδί έχει πυρετό."],
        ["ο πόνος", "el dolor", "Έχω έναν πόνο στην πλάτη."],
        ["η υγεία", "la salud", "Η υγεία είναι το πρώτο πράγμα."],
        ["άρρωστος", "enfermo", "Ο Νίκος είναι άρρωστος."],
        ["το νοσοκομείο", "el hospital", "Η μητέρα μου δουλεύει στο νοσοκομείο."],
        ["η ιατρική", "la medicina", "Η κόρη μου θέλει να μάθει ιατρική."],
        ["ποιος", "quién; cuál", "Ποιος είναι αυτός ο κύριος;"],
        ["δεύτερος", "segundo", "Μένουμε στον δεύτερο όροφο."],
        ["η φορά", "la vez", "Είναι η πρώτη μου φορά εδώ."],
    ],
    "can": [
        ("Usar los verbos en -ώ en presente y en pasado: puedo, manejo, llamé, llegué tarde", [8, 10, 12, 13]),
        ("Decir qué me duele y cómo me siento", [24, 28, 29]),
        ("Dar un consejo con πρέπει να y καλύτερα να", [27, 30, 31]),
        ("Decir cuántas veces, en qué año y en qué piso, y preguntar con ποιος y πόσος", [42, 46, 47, 48]),
    ],
    "items": [
        # parte 0 — los verbos en -ώ (1-16)
        ch(0, "¿Qué significa?", "Ο Νίκος οδηγεί πολύ γρήγορα.", "Nikos maneja muy rápido.", ["Nikos maneja muy rápido.", "Nikos manejó muy rápido.", "Nikos camina muy rápido."], "*οδηγεί* es el presente de *οδηγώ*, «él»: maneja. «Manejó» sería *οδήγησε*."),
        ch(0, "Elegí.", "Εσύ ___ να έρθεις αύριο; (μπορώ)", "μπορείς", ["μπορείς", "μπορείτε", "μπορεί"], "*μπορώ* es de los en -ώ: *μπορείς*, con -είς. *μποράς* sería copiar a *μιλάς*, y no existe."),
        ch(0, "Elegí.", "Εμείς ___ στο Μπουένος Άιρες. (ζω)", "ζούμε", ["ζούμε", "ζουν", "ζείτε"], "En «nosotros» aparece -ού-: *ζούμε*, como *μπορούμε*. *ζείτε* es «ustedes»."),
        ch(0, "Elegí.", "Τα παιδιά ___ πάντα στο μάθημα. (αργώ)", "αργούν", ["αργούν", "αργείς", "αργεί"], "«Ellos»: *αργούν*. *αργάνε* sería la terminación de los en -άω (*μιλάνε*); *αργεί* es «él»."),
        ch(0, "Elegí el aoristo.", "Χθες ___ στη μητέρα μου. (τηλεφωνώ, εγώ)", "τηλεφώνησα", ["τηλεφώνησα", "τηλεφώνησε", "τηλεφωνήσω"], "*τηλεφωνώ* hace el aoristo con -ησ- y el acento sube a la antepenúltima: *τηλεφώνησα*."),
        ch(0, "¿Cuál es el aoristo de *μπορώ* (yo)?", "μπορώ → ___", "μπόρεσα", ["μπόρεσα", "μπόρεσε", "μπορέσω"], "*μπορώ* es de los pocos con -εσ-: *μπόρεσα*, con el acento en la antepenúltima."),
        li(0, "οδηγείς", ["οδηγείς", "οδηγεί", "οδηγείτε"], "*οδηγείς*: «vos manejás». La -ς final es la de «vos»; sin ella, *οδηγεί*, es «él»."),
        cz(0, PRES, "Η Ελένη ___ στον γιατρό. (τηλεφωνώ)", "τηλεφωνεί", note="«Ella»: -εί, con el acento en la terminación: *τηλεφωνεί*. Y a quién llama va con *σε*: *στον γιατρό*."),
        cz(0, PRES, "Εσείς πού ___; (ζω)", "ζείτε", note="«Ustedes»: -είτε, *ζείτε*, como *μπορείτε*."),
        cz(0, AOR, "Συγγνώμη, ___ λίγο. (αργώ, εγώ)", "άργησα", note="*αργώ* → *άργησα*: -ησ- y el acento en la antepenúltima. Es lo que decís cuando llegás tarde."),
        cz(0, AOR, "Το Σάββατο ___ τους φίλους μας στο σπίτι. (καλώ, εμείς)", "καλέσαμε", note="*καλώ* → *κάλεσα*, con -εσ-; en «nosotros» el acento queda en la antepenúltima: *καλέσαμε*."),
        tr(0, "Hoy no puedo manejar.", "Σήμερα δεν μπορώ να οδηγήσω.", ["Δεν μπορώ να οδηγήσω σήμερα.", "Δεν μπορώ σήμερα να οδηγήσω.", "Εγώ σήμερα δεν μπορώ να οδηγήσω.", "Σήμερα εγώ δεν μπορώ να οδηγήσω."], "*μπορώ να* + el tema: *οδηγώ* → *να οδηγήσω*, con -ησ-."),
        tr(0, "Ayer llamé por teléfono a María.", "Χθες τηλεφώνησα στη Μαρία.", ["Χθες πήρα τηλέφωνο τη Μαρία.", "Χθες πήρα τη Μαρία τηλέφωνο.", "Πήρα τηλέφωνο τη Μαρία χθες.", "Τηλεφώνησα στη Μαρία χθες.", "Τηλεφώνησα χθες στη Μαρία.", "Χθες εγώ τηλεφώνησα στη Μαρία.", "Εγώ χθες τηλεφώνησα στη Μαρία.", "Στη Μαρία τηλεφώνησα χθες."], "*τηλεφωνώ* pide *σε*: *στη Μαρία*, no *τη Μαρία*. El aoristo: *τηλεφώνησα*."),
        ty(0, "Pasá el verbo al aoristo.", "Ο Πέτρος προσπαθεί να μάθει ελληνικά.", "Ο Πέτρος προσπάθησε να μάθει ελληνικά.", ["Ο Πέτρος προσπάθησε να μάθει τα ελληνικά."], "*προσπαθώ* → *προσπάθησα*; «él»: *προσπάθησε*. Lo que sigue a *να* no cambia."),
        fx(0, "Η γιαγιά μου ζάει στο χωριό.", "ζάει", "ζει", "conjugacion", "*ζω* es de los en -ώ: *ζω, ζεις, ζει*. La terminación -άει es de los en -άω (*μιλάει*)."),
        di(0, "Ζούμε στην Αθήνα και οδηγούμε κάθε μέρα.", note="El «u» de «nosotros» se escribe *ου*: *ζούμε, οδηγούμε*. Y *οδηγούμε* lleva *η* en el medio."),
        # parte 1 — me duele, el médico y los consejos (17-33)
        ch(1, "¿Qué significa?", "Με πονάει το κεφάλι μου.", "Me duele la cabeza.", ["Me duele la cabeza.", "Me duele la mano.", "Le duele la cabeza."], "*με πονάει*: a mí. *το κεφάλι* es la cabeza (de ahí «cefalea»); «le duele» sería *τον πονάει* o *την πονάει*."),
        ch(1, "Elegí.", "Με ___ τα πόδια μου.", "πονάνε", ["πονάνε", "πονάει", "πονάω"], "Lo que duele es el sujeto, y acá son dos: *τα πόδια*. El verbo va en plural, *πονάνε*, como en «me duelen»."),
        ch(1, "¿Con qué parte del cuerpo ves?", "Βλέπω με ___.", "τα μάτια", ["τα μάτια", "τα αυτιά", "τα δόντια"], "*το μάτι*, el ojo; *τα μάτια*, los ojos. Con *τα αυτιά* escuchás y con *τα δόντια* comés."),
        ch(1, "Elegí el artículo.", "___ χέρι μου πονάει.", "Το", ["Το", "Η", "Ο"], "«La mano» es femenino en castellano, pero *το χέρι* es neutro, como casi todo lo que termina en -ι."),
        ch(1, "El médico te trata de usted. ¿Qué te pregunta?", "«¿Dónde le duele?»", "Πού πονάτε;", ["Πού πονάτε;", "Πού πονάς;", "Πού μένετε;"], "De usted se habla con la forma de *εσείς*: *πονάτε*. *Πού πονάς;* es para un amigo."),
        ch(1, "Elegí.", "Έχεις πυρετό; Καλύτερα ___ στο σπίτι. (μένω)", "να μείνεις", ["να μείνεις", "μείνεις", "να έμεινες"], "Después de *καλύτερα* va *να* + el tema, con la terminación del presente: *να μείνεις*."),
        li(1, "πονάει", ["πονάει", "πονάς", "πονάνε"], "*πονάει*: «duele». *πονάς* es «te duele (a vos)» y *πονάνε*, «duelen»."),
        cz(1, "Completá con el pronombre.", "Τι έχεις; – ___ πονάει ο λαιμός μου. (a mí)", "Με", ["Μου"], "A quién le duele va con el pronombre delante del verbo: *με πονάει*. También se oye *μου πονάει*."),
        cz(1, "Completá con el verbo en presente.", "Τα δόντια μου ___ πολύ. (πονάω)", "πονάνε", ["πονούν", "πονάν", "πονούνε"], "*τα δόντια* es plural y es el sujeto: *πονάνε*."),
        cz(1, "Completá con la palabra en la forma que corresponde.", "Η Άννα είναι ___: έχει πυρετό. (άρρωστος)", "άρρωστη", note="El adjetivo sigue a *η Άννα*: femenino, *άρρωστη*."),
        cz(1, "Completá el consejo.", "Καλύτερα να ___ ένα χάπι. (παίρνω, εσύ)", "πάρεις", note="*καλύτερα να* + el tema: *παίρνω* → *να πάρω, να πάρεις*. Y la pastilla «se toma» con *παίρνω*."),
        tr(1, "Me duele la espalda.", "Με πονάει η πλάτη μου.", ["Με πονάει η πλάτη.", "Μου πονάει η πλάτη.", "Μου πονάει η πλάτη μου.", "Πονάει η πλάτη μου.", "Η πλάτη μου πονάει.", "Η πλάτη μου με πονάει.", "Εμένα με πονάει η πλάτη μου."], "La espalda es el sujeto, en nominativo: *η πλάτη*. La persona va con *με* (o *μου*)."),
        tr(1, "Tengo fiebre y me duele la garganta.", "Έχω πυρετό και με πονάει ο λαιμός μου.", ["Έχω πυρετό και με πονάει ο λαιμός.", "Έχω πυρετό και μου πονάει ο λαιμός.", "Έχω πυρετό και μου πονάει ο λαιμός μου.", "Έχω πυρετό και πονάει ο λαιμός μου.", "Έχω πυρετό και ο λαιμός μου πονάει.", "Έχω πυρετό και ο λαιμός μου με πονάει."], "*έχω πυρετό*, sin artículo. Y «la garganta» es masculino en griego: *ο λαιμός*."),
        tr(1, "Tenés que ir al médico.", "Πρέπει να πας στον γιατρό.", ["Εσύ πρέπει να πας στον γιατρό.", "Πρέπει να πας σε γιατρό.", "Πρέπει να πας σε έναν γιατρό."], "*πρέπει να* + el tema: *πάω* → *να πας*. *πρέπει* no cambia con la persona."),
        tr(1, "Mejor no trabajes hoy.", "Καλύτερα να μην δουλέψεις σήμερα.", ["Σήμερα καλύτερα να μην δουλέψεις.", "Καλύτερα σήμερα να μην δουλέψεις."], "*καλύτερα να* y, en negativo, *να μην* (no *δεν*): *να μην δουλέψεις*."),
        fx(1, "Με πονάει η κεφάλι μου.", "η κεφάλι", "το κεφάλι", "genero", "«La cabeza» engaña: *το κεφάλι* es neutro, como *το χέρι* y *το πόδι*."),
        di(1, "Με πονάει το κεφάλι και έχω πυρετό.", note="*πονάει* con *ει* al final; *κεφάλι* con *ι* y *πυρετό* con *υ*."),
        # parte 2 — números, ordinales, ποιος y πόσος (34-50)
        ch(2, "Elegí.", "Το χάπι, ___ φορές την ημέρα. (3)", "τρεις", ["τρεις", "τρία", "τρίτες"], "*η φορά* es femenino: *τρεις φορές*. *τρία* es el neutro (y el de contar); *τρίτες* sería «terceras»."),
        ch(2, "Elegí.", "Έχω ___ παιδιά. (4)", "τέσσερα", ["τέσσερα", "τέσσερις", "τέταρτα"], "*το παιδί* es neutro: *τέσσερα παιδιά*. *τέσσερις* va con masculinos y femeninos."),
        ch(2, "Elegí.", "___ άνθρωποι περιμένουν στο νοσοκομείο. (200)", "Διακόσιοι", ["Διακόσιοι", "Διακόσια", "Διακόσιες"], "Los cientos concuerdan: *οι άνθρωποι* es masculino plural, *διακόσιοι*."),
        ch(2, "¿Qué año es?", "χίλια εννιακόσια ογδόντα", "1980", ["1980", "1908", "1890"], "*χίλια* (1000) + *εννιακόσια* (900) + *ογδόντα* (80). «Ocho» sería *οκτώ* y «noventa», *ενενήντα*."),
        ch(2, "Elegí.", "Μένω στον ___ όροφο. (3.º)", "τρίτο", ["τρίτο", "τρία", "τρεις"], "Para el piso va el ordinal, que concuerda con *τον όροφο*: *τον τρίτο όροφο*."),
        ch(2, "Elegí.", "___ είδες χθες; – Τον Κώστα.", "Ποιον", ["Ποιον", "Ποιος", "Ποια"], "Preguntás por el objeto de *είδες*: acusativo, *ποιον*. La respuesta lo confirma: *τον Κώστα*."),
        ch(2, "Elegí.", "___ φορές την ημέρα παίρνεις το φάρμακο;", "Πόσες", ["Πόσες", "Πόσα", "Πόσοι"], "*πόσος* sigue a su sustantivo: *οι φορές* es femenino plural, *πόσες φορές*."),
        li(2, "δεύτερος", ["δεύτερος", "δεύτερη", "δέκατος"], "*δεύτερος*: segundo. *δεύτερη* es el femenino y *δέκατος*, décimo."),
        cz(2, "Completá con el número, en letras.", "Περίμενα ___ ώρες στο νοσοκομείο. (4)", "τέσσερις", note="*η ώρα* es femenino: *τέσσερις ώρες*. *τέσσερα* es solo para neutros."),
        cz(2, "Completá con el ordinal en la forma que corresponde.", "Είναι η ___ φορά μου στην Ελλάδα. (πρώτος)", "πρώτη", note="El ordinal es un adjetivo y sigue a *η φορά*: *η πρώτη φορά*."),
        cz(2, "Completá con la forma de *ποιος*.", "___ είναι αυτή η κυρία; – Η γιατρός μου.", "Ποια", note="Preguntás por una mujer: *ποια*. Y fijate: «la médica» es *η γιατρός*, la misma palabra con el artículo femenino."),
        cz(2, "Completá con el número, en letras.", "Το εισιτήριο κάνει ___ ευρώ. (500)", "πεντακόσια", note="*πέντε* + *-κόσια*: *πεντακόσια*. *το ευρώ* es neutro y no cambia en plural."),
        tr(2, "¿Cuántas veces por día?", "Πόσες φορές την ημέρα;", ["Πόσες φορές την μέρα;", "Πόσες φορές την ημέρα"], "*πόσες* concuerda con *φορές*. «Por día» es el acusativo solo: *την ημέρα*."),
        tr(2, "Vivo en el segundo piso.", "Μένω στον δεύτερο όροφο.", ["Ζω στον δεύτερο όροφο.", "Εγώ μένω στον δεύτερο όροφο.", "Στον δεύτερο όροφο μένω."], "El ordinal va en el caso de su sustantivo: *στον δεύτερο όροφο*, acusativo."),
        ty(2, "Escribí el año en letras.", "1821", "χίλια οκτακόσια είκοσι ένα", ["χίλια οχτακόσια είκοσι ένα"], "Mil (*χίλια*), ochocientos (*οκτακόσια*), veintiuno (*είκοσι ένα*), sin ningún «y». Es el año en que empezó la revolución griega."),
        fx(2, "Παίρνω το φάρμακο τρία φορές την ημέρα.", "τρία", "τρεις", "concordancia", "*η φορά* es femenino: *τρεις φορές*. *τρία* es para los neutros: *τρία χάπια*."),
        di(2, "Ποιος είναι ο γιατρός σου;", note="*ποιος* se escribe con *οι* y sin acento; la pregunta termina en «;»."),
    ],
    "lecturas": [
        {
            "emoji": "⚕️",
            "title": "Ο Ιπποκράτης και η ιατρική",
            "tema": "historia",
            "grammar": "los verbos en -ώ, ποιος y πόσος, los ordinales",
            "text": """
Τον πέμπτο αιώνα π.Χ. πολλοί Έλληνες λένε: την αρρώστια τη στέλνουν οι θεοί. Ο άρρωστος πάει στον ναό του Ασκληπιού, κοιμάται εκεί και περιμένει ένα όνειρο.

Ο Ιπποκράτης ζει εκείνα τα χρόνια στην Κω, ένα νησί κοντά στη Μικρά Ασία. Είναι γιατρός και κάνει κάτι άλλο: κοιτάζει τον άρρωστο. Πού πονάει; Πόσες μέρες έχει πυρετό; Τι τρώει, πώς κοιμάται; Τα γράφει όλα, μέρα με τη μέρα, και προσπαθεί να καταλάβει την αιτία.

Ένα βιβλίο μιλάει για την επιληψία, την «ιερή νόσο». Ο γιατρός γράφει: δεν είναι ιερή. Έχει φυσική αιτία, και η αιτία είναι στον εγκέφαλο του ανθρώπου. Σε ένα άλλο βιβλίο διαβάζουμε μια συμβουλή: ο γιατρός πρέπει να βοηθήσει τον άρρωστο ή, τουλάχιστον, να μην του κάνει κακό.

Με το όνομά του έχουμε σήμερα περίπου εξήντα βιβλία. Δεν τα έγραψε όλα αυτός: τα έγραψαν πολλοί γιατροί. Και ο όρκος; Τον λέμε «όρκο του Ιπποκράτη», αλλά δεν ξέρουμε ποιος τον έγραψε. Οι γιατροί όμως τον λένε ακόμα, με άλλες λέξεις, και τον Ιπποκράτη τον καλούμε «πατέρα της ιατρικής».
""",
            "gloss": {
                "αιώνα": "siglo (ο αιώνας)", "πολλοί": "muchos", "αρρώστια": "enfermedad",
                "όνειρο": "sueño (lo que se sueña)", "άλλο": "otro, distinto", "όλα": "todo, todos",
                "αιτία": "causa", "επιληψία": "epilepsia", "ιερή": "sagrada", "νόσο": "enfermedad (palabra culta: η νόσος)",
                "φυσική": "natural", "εγκέφαλο": "cerebro (ο εγκέφαλος)", "τουλάχιστον": "por lo menos",
                "κακό": "mal, daño", "περίπου": "más o menos", "όρκος": "juramento", "όρκο": "juramento (ο όρκος)", "π.χ": "a. C. (προ Χριστού: antes de Cristo)", "όμως": "sin embargo",
            },
            "questions": [
                ["¿Qué hace Hipócrates de distinto?", ["Mira al enfermo y anota lo que ve", "Manda al enfermo a dormir al templo", "Les pregunta la causa a los dioses"], "Mira al enfermo y anota lo que ve"],
                ["Según otro libro, ¿qué tiene que hacer el médico, por lo menos?", ["No hacerle daño al enfermo", "Decirle la verdad al enfermo", "Escribir todo sobre el enfermo"], "No hacerle daño al enfermo"],
                ["¿Qué dice el texto sobre el juramento?", ["Que no sabemos quién lo escribió", "Que lo escribió el mismo Hipócrates", "Que los médicos ya no lo dicen"], "Que no sabemos quién lo escribió"],
            ],
            "vf": [
                ["Ο Ιπποκράτης έγραψε όλα τα βιβλία με το όνομά του.", "λάθος", "Δεν τα έγραψε όλα αυτός: τα έγραψαν πολλοί γιατροί."],
                ["Ο Ιπποκράτης ζει στην Κω τον πέμπτο αιώνα π.Χ.", "σωστό"],
                ["Ο πατέρας του Ιπποκράτη ήταν γιατρός.", "δεν αναφέρεται"],
                ["Για τον γιατρό του βιβλίου, η επιληψία είναι ιερή.", "λάθος", "Ο γιατρός γράφει: δεν είναι ιερή."],
                ["Σήμερα οι γιατροί δεν λένε τον όρκο.", "λάθος", "Οι γιατροί όμως τον λένε ακόμα, με άλλες λέξεις"],
            ],
            "hunt": {"label": "Tocá las palabras que preguntan (dónde, cuántas, qué, cómo, quién)",
                     "targets": ["πού", "πόσες", "τι", "πώς", "ποιος"]},
        },
        {
            "emoji": "🩺",
            "title": "Στον γιατρό",
            "tema": "vida",
            "grammar": "με πονάει, los verbos en -ώ y los consejos con καλύτερα να",
            "text": """
Η Κατερίνα δεν είναι καλά. Από προχθές την πονάει ο λαιμός της, και χθες το βράδυ είχε πυρετό: τριάντα οκτώ και μισό. Το πρωί τηλεφώνησε στη δουλειά: «Σήμερα δεν μπορώ να έρθω». Μετά κάλεσε ένα ταξί και πήγε στον γιατρό.

— Καλημέρα σας. Πού πονάτε;

— Εδώ, στον λαιμό. Με πονάει και το κεφάλι μου, και δεν μπορώ να φάω.

— Πόσες μέρες πονάτε;

— Δύο. Χθες πήρα ένα χάπι, αλλά δεν με βοήθησε.

— Ανοίξτε το στόμα σας… Μάλιστα. Ο λαιμός σας είναι πολύ κόκκινος. Είναι μια ίωση, τίποτα σοβαρό. Θα πάρετε αυτό το φάρμακο τρεις φορές την ημέρα, μετά το φαγητό.

— Μπορώ να πάω στη δουλειά;

— Καλύτερα να μείνετε στο κρεβάτι σήμερα και αύριο. Και μην οδηγήσετε: το φάρμακο φέρνει ύπνο.

Η Κατερίνα πλήρωσε, πήρε τη συνταγή και πήγε στο φαρμακείο. Το βράδυ της τηλεφώνησε η μητέρα της: «Πώς είσαι, παιδί μου;» «Καλύτερα», είπε η Κατερίνα. «Αλλά ζω με τσάι και σούπα!»
""",
            "gloss": {
                "μισό": "medio (38 y medio)", "μάλιστα": "ajá, ya veo; sí (formal)", "ίωση": "virosis, un virus",
                "σοβαρό": "grave, serio", "φαγητό": "comida", "ύπνο": "sueño (ganas de dormir: ο ύπνος)",
                "συνταγή": "receta (también la del médico)", "καλύτερα": "mejor", "σούπα": "sopa",
                "ημέρα": "día (como μέρα)", "βοήθησε": "ayudó (de βοηθάω)",
            },
            "questions": [
                ["¿Desde cuándo le duele la garganta a Katerina?", ["Desde anteayer", "Desde ayer a la noche", "Desde esta mañana"], "Desde anteayer"],
                ["¿Cuántas veces por día tiene que tomar el remedio?", ["Tres", "Dos", "Una"], "Tres"],
                ["¿Qué hizo Katerina antes de ir al médico?", ["Llamó al trabajo", "Fue a la farmacia", "Llamó a su madre"], "Llamó al trabajo"],
            ],
            "vf": [
                ["Η Κατερίνα πήγε στον γιατρό με ταξί.", "σωστό"],
                ["Ο γιατρός λέει: «Είναι κάτι πολύ σοβαρό».", "λάθος", "Είναι μια ίωση, τίποτα σοβαρό."],
                ["Το φάρμακο κάνει δέκα ευρώ.", "δεν αναφέρεται"],
                ["Σήμερα η Κατερίνα δεν πήγε στη δουλειά.", "σωστό"],
                ["Το χάπι βοήθησε την Κατερίνα.", "λάθος", "Χθες πήρα ένα χάπι, αλλά δεν με βοήθησε."],
            ],
            "hunt": {"label": "Tocá los verbos en -ώ (en presente, en aoristo o después de μην)",
                     "targets": ["τηλεφώνησε", "μπορώ", "κάλεσε", "οδηγήσετε", "ζω"]},
        },
    ],
}
