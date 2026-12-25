# -*- coding: utf-8 -*-
"""Semana 43 — Η οικονομία με αριθμούς.  Las cifras: los grandes números y su
concordancia (χίλιοι / χίλιες / χίλια, τρεις χιλιάδες, τρία εκατομμύρια, δισεκατομμύριο),
decimales y porcentajes (δύο κόμμα πέντε, τρία τοις εκατό), fracciones (το ένα τρίτο),
múltiplos (διπλάσιος, τριπλάσιος) y cómo se dice un cambio (αυξήθηκε κατά 3%, από … σε …)."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, TON  # noqa: F401

NUM = "Completá con el número en la forma que va."
LET = "Escribí la cifra en letras."

WEEK = {
    "week": 43,
    "title": "Η οικονομία με αριθμούς",
    "level": "B2",
    "focus": "La sección de economía de un diario son cifras: «la inflación subió un 3 %», «la deuda asciende a 300 mil millones», «un tercio de los jóvenes no tiene trabajo». Esta semana: los números grandes y cómo concuerdan (χίλιοι, χίλιες, χίλια; τρεις χιλιάδες; τρία εκατομμύρια), el δισεκατομμύριο que no es un billón, decimales y porcentajes (δύο κόμμα πέντε, τρία τοις εκατό), fracciones (το ένα τρίτο), múltiplos (διπλάσιος) y cómo se cuenta un cambio (αυξήθηκε κατά 3%, από 27% σε 18%).",
    "fare": "Leer una noticia económica, un informe o un gráfico y decir las cifras en voz alta sin trabarte, y leer la historia de la crisis de la deuda (2010-2018) y del camino de Grecia a la Comunidad Europea y al euro.",
    "tema": "Las cifras: χίλιοι / χίλιες / χίλια, η χιλιάδα (femenino: τρεις χιλιάδες), το εκατομμύριο y το δισεκατομμύριο (neutros: τρία εκατομμύρια), la coma decimal (κόμμα), τοις εκατό con el número en neutro, las fracciones con artículo y genitivo (το ένα τρίτο των εργαζομένων), διπλάσιος / τριπλάσιος con από, κατά + cuánto cambió y από … σε …; léxico de economía y trabajo; la crisis de la deuda y la entrada en Europa",
    "keys": [
        "*mil* concuerda: *χίλιοι εργαζόμενοι, χίλιες επιχειρήσεις, χίλια ευρώ*. Desde dos mil es el femenino *η χιλιάδα*: *δύο χιλιάδες, τρεις χιλιάδες, τέσσερις χιλιάδες*.",
        "*το εκατομμύριο* y *το δισεκατομμύριο* son neutros: *ένα εκατομμύριο, τρία εκατομμύρια, τέσσερα δισεκατομμύρια ευρώ*. *δισεκατομμύριο* son **mil millones**, no un billón.",
        "La coma decimal se lee *κόμμα* (2,5: *δύο κόμμα πέντε*) y el «por ciento» es *τοις εκατό*, con el número en neutro: *τρία τοις εκατό*.",
        "Las fracciones llevan artículo y lo dividido va en genitivo: *το ένα τρίτο των εργαζομένων, τα δύο τρίτα του προϋπολογισμού*.",
        "*διπλάσιος, τριπλάσιος* concuerdan y comparan con *από*: *το κόστος είναι διπλάσιο από πέρσι*; *πληρώνουμε το διπλάσιο*.",
        "Cuánto cambió: *κατά* (*αυξήθηκε κατά 3%*, subió un 3 %); de dónde a dónde: *από … σε …* (*μειώθηκε από 27% σε 18%*).",
    ],
    "lesson": {
        "intro": "Abrí cualquier diario griego en la página de economía: *πληθωρισμός 3%, ανεργία 12,5%, χρέος 350 δισεκατομμύρια, το ένα τρίτο των νέων*. Para leer eso hace falta más que contar hasta mil (semana 18). Esta semana aprendés a decir y a escribir las cifras de la economía: los números grandes, que en griego concuerdan con lo que se cuenta (cosa que el castellano no hace con «mil»), los decimales y los porcentajes, las fracciones, el doble y el triple, y las dos maneras de contar un cambio: cuánto subió algo y hasta dónde llegó. La parte fácil: el griego escribe las cifras como la Argentina, con punto para los miles y coma para los decimales. Y de paso, todo el léxico de la plata y el trabajo: el presupuesto, el déficit, la inflación, las jubilaciones.",
        "parts": [
            {"h": "Χίλιοι, χιλιάδες, εκατομμύρια: los números grandes", "blocks": [0, 1]},
            {"h": "Κόμμα, τοις εκατό, ένα τρίτο: decimales, porcentajes y fracciones", "blocks": [2, 3]},
            {"h": "Διπλάσιος, αυξήθηκε κατά: el doble y los cambios", "blocks": [4, 5, 6]},
        ],
        "blocks": [
            {
                "h": "Χίλιοι, χίλιες, χίλια: el mil que concuerda",
                "r": "En castellano «mil» no cambia: mil hombres, mil mujeres, mil euros. En la semana 18 viste que en griego los cientos concuerdan (*διακόσιοι άνθρωποι, διακόσιες φορές, διακόσια ευρώ*); **el mil también**: *χίλιοι* con masculino, *χίλιες* con femenino, *χίλια* con neutro (en genitivo, *χιλίων* para los tres). Desde dos mil, el mil se vuelve un sustantivo **femenino**, *η χιλιάδα*, y se cuenta como cualquier femenino: *δύο χιλιάδες, τρεις χιλιάδες, τέσσερις χιλιάδες, είκοσι μία χιλιάδες, διακόσιες χιλιάδες*. Fijate en las dos concordancias: lo que va **delante** de *χιλιάδες* concuerda con *χιλιάδες* (femenino), aunque cuentes euros; lo que va **después** concuerda con lo que contás: *δύο χιλιάδες τριακόσιοι εργαζόμενοι, δύο χιλιάδες τριακόσια ευρώ*. Lo contado va al lado, sin «de», en el caso que pide la frase.",
                "table": {"head": ["Cifra", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["1.000", "χίλιοι εργαζόμενοι", "χίλιες επιχειρήσεις", "χίλια ευρώ"],
                    ["3.000", "τρεις χιλιάδες εργαζόμενοι", "τρεις χιλιάδες επιχειρήσεις", "τρεις χιλιάδες ευρώ"],
                    ["21.000", "είκοσι μία χιλιάδες εργαζόμενοι", "είκοσι μία χιλιάδες επιχειρήσεις", "είκοσι μία χιλιάδες ευρώ"],
                    ["200.000", "διακόσιες χιλιάδες εργαζόμενοι", "διακόσιες χιλιάδες επιχειρήσεις", "διακόσιες χιλιάδες ευρώ"],
                    ["2.300", "δύο χιλιάδες τριακόσιοι εργαζόμενοι", "δύο χιλιάδες τριακόσιες επιχειρήσεις", "δύο χιλιάδες τριακόσια ευρώ"],
                ]},
                "ex": [
                    ["Στο συνέδριο ήρθαν *χίλιοι* επιχειρηματίες.", "Al congreso vinieron mil empresarios."],
                    ["Ο μισθός της είναι *χίλια* διακόσια ευρώ.", "Su sueldo es de mil doscientos euros."],
                    ["Στην πόλη υπάρχουν *τρεις χιλιάδες* επιχειρήσεις.", "En la ciudad hay tres mil empresas."],
                    ["Η εταιρεία έχασε *είκοσι μία χιλιάδες* ευρώ.", "La compañía perdió veintiún mil euros."],
                    ["Το συνδικάτο έχει *δύο χιλιάδες πεντακόσια* μέλη.", "El sindicato tiene dos mil quinientos afiliados."],
                ],
                "warn": "El castellano te hace decir «tres mil» sin pensar en el género. En griego *η χιλιάδα* es femenino, así que es *τρεις χιλιάδες*, no *τρία χιλιάδες*, aunque hables de euros, que son neutros. Y mil solo es *χίλια* (o *χίλιοι, χίλιες*), sin «uno» delante: *ένα χιλιάδα* no existe.",
                "tip": "*χίλια* está en «kilo» y «kilómetro» (semana 18). Y *η χιλιάδα* es el «millar» del castellano: un sustantivo para contar de a mil. Por eso *χιλιάδες άνθρωποι* son «miles de personas», igual que en castellano.",
                "q": [
                    q("«Mil mujeres» es…", "χίλιες γυναίκες", ["χίλιες γυναίκες", "χίλια γυναίκες", "χίλιοι γυναίκες"],
                      why="*χίλιοι* concuerda, y *γυναίκες* es femenino: *χίλιες*."),
                    q("«Tres mil euros» es…", "τρεις χιλιάδες ευρώ", ["τρεις χιλιάδες ευρώ", "τρία χιλιάδες ευρώ", "τρεις χίλια ευρώ"],
                      why="*χιλιάδα* es femenina: *τρεις*, no *τρία*; y de dos mil en adelante va *χιλιάδες*."),
                ],
            },
            {
                "h": "Εκατομμύρια και δισεκατομμύρια: millones y mil millones",
                "r": "Millón y mil millones son sustantivos **neutros**: *το εκατομμύριο, τα εκατομμύρια; το δισεκατομμύριο, τα δισεκατομμύρια*. Por eso el número de adelante va en neutro: *ένα εκατομμύριο, τρία εκατομμύρια, τέσσερα δισεκατομμύρια, διακόσια εκατομμύρια*. Lo que contás va al lado, como con *χιλιάδες*: *ένα εκατομμύριο ευρώ, δύο εκατομμύρια επισκέπτες*. Ojo con el «billón»: *το δισεκατομμύριο* son **mil millones** (el *billion* del inglés); el billón del castellano, un millón de millones, es *το τρισεκατομμύριο*. Una cifra larga se lee de mayor a menor y sin «και», y cada parte concuerda con su sustantivo: 1.300.000 es *ένα εκατομμύριο τριακόσιες χιλιάδες*. El genitivo plural, que vas a ver mucho en los diarios, es *εκατομμυρίων, δισεκατομμυρίων*: *ένα δάνειο δέκα δισεκατομμυρίων ευρώ* (un préstamo de diez mil millones).",
                "table": {"head": ["Cifra", "Griego", "Ojo"], "rows": [
                    ["1.000.000", "ένα εκατομμύριο", "neutro: ένα"],
                    ["3.000.000", "τρία εκατομμύρια", "neutro: τρία, no τρεις"],
                    ["1.300.000", "ένα εκατομμύριο τριακόσιες χιλιάδες", "χιλιάδες es femenino"],
                    ["1.000.000.000", "ένα δισεκατομμύριο", "mil millones"],
                    ["240.000.000.000", "διακόσια σαράντα δισεκατομμύρια", "doscientos cuarenta mil millones"],
                    ["1.000.000.000.000", "ένα τρισεκατομμύριο", "un billón del castellano"],
                ]},
                "ex": [
                    ["Η Ελλάδα έχει περίπου *δέκα εκατομμύρια* κατοίκους.", "Grecia tiene unos diez millones de habitantes."],
                    ["Η κυβέρνηση θα δανειστεί *τρία δισεκατομμύρια* ευρώ.", "El gobierno va a pedir prestados tres mil millones de euros."],
                    ["Ο προϋπολογισμός του δήμου είναι *ένα εκατομμύριο διακόσιες χιλιάδες* ευρώ.", "El presupuesto del municipio es de un millón doscientos mil euros."],
                    ["Το χρέος ανέρχεται σε *τριακόσια πενήντα δισεκατομμύρια* ευρώ.", "La deuda asciende a trescientos cincuenta mil millones de euros."],
                    ["Η χώρα πήρε ένα δάνειο *δέκα δισεκατομμυρίων* ευρώ.", "El país recibió un préstamo de diez mil millones de euros."],
                ],
                "warn": "*δισεκατομμύριο* no es «billón»: son mil millones. Si traducís «una deuda de 300 mil millones» con *τρισεκατομμύρια*, multiplicaste por mil. Y el número de adelante va en neutro: *τρία εκατομμύρια*, no *τρεις εκατομμύρια* (*τρεις* va con *χιλιάδες*, que es femenino).",
                "tip": "En griego antiguo *μύριοι* era «diez mil» (de ahí la «miríada» del castellano): cien veces diez mil, *εκατό* × *μύριοι*, es un millón, *εκατομμύριο*. Y *δισ-* es «dos veces», el mismo «di-» de «dilema» (dos premisas) y «díptico» (dos tablas).",
                "more": ["Sin número delante, «millones de personas» va con genitivo: *εκατομμύρια ανθρώπων*, como *χιλιάδες ανθρώπων* (también se oye *χιλιάδες άνθρωποι*)."],
                "q": [
                    q("«Tres millones» es…", "τρία εκατομμύρια", ["τρία εκατομμύρια", "τρεις εκατομμύρια", "τρία εκατομμύριο"],
                      why="*εκατομμύριο* es neutro: *τρία*, y en plural, *-ια*."),
                    q("*ένα δισεκατομμύριο* es…", "mil millones", ["mil millones", "un billón", "dos millones"],
                      why="El *δισεκατομμύριο* griego son nueve ceros; nuestro billón tiene doce."),
                    q("1.300.000 es…", "ένα εκατομμύριο τριακόσιες χιλιάδες", ["ένα εκατομμύριο τριακόσιες χιλιάδες", "ένα εκατομμύριο τριακόσια χιλιάδες", "ένα εκατομμύριο τριακόσιοι χιλιάδες"],
                      why="*χιλιάδες* es femenino, y los cientos concuerdan: *τριακόσιες*."),
                ],
            },
            {
                "h": "Κόμμα και τοις εκατό: decimales y porcentajes",
                "r": "Buena noticia: el griego escribe las cifras como la Argentina, con **punto para los miles y coma para los decimales**: 1.500 y 2,5. La coma se lee **κόμμα**: 2,5 es *δύο κόμμα πέντε*, 0,3 es *μηδέν κόμμα τρία*. El «por ciento» es **τοις εκατό**, que no cambia nunca (es un dativo antiguo, «sobre cien», como *εν τω μεταξύ* en la semana 40): 3 % es *τρία τοις εκατό*. El número de delante va en **neutro**: *ένα, τρία, τέσσερα τοις εκατό*. Si el porcentaje lleva artículo, el artículo también es neutro: *το 3%, στο 27%*; y con *το*, el verbo va en singular: *Το 61% ψήφισε «Όχι»*. La palabra «porcentaje» es *το ποσοστό*: *το ποσοστό της ανεργίας*. Para la mitad ya tenés *μισός, μισή, μισό* (*μισό κιλό*, semana 9), y 2½ se dice *δυόμισι*: *δυόμισι εκατομμύρια*.",
                "table": {"head": ["Se escribe", "Se lee"], "rows": [
                    ["2,5", "δύο κόμμα πέντε"],
                    ["0,3", "μηδέν κόμμα τρία"],
                    ["1%", "ένα τοις εκατό"],
                    ["3%", "τρία τοις εκατό"],
                    ["24%", "είκοσι τέσσερα τοις εκατό"],
                    ["2,5%", "δύο κόμμα πέντε τοις εκατό (δυόμισι τοις εκατό)"],
                    ["το 27%", "το είκοσι επτά τοις εκατό"],
                ]},
                "ex": [
                    ["Ο πληθωρισμός είναι *τρία τοις εκατό*.", "La inflación es del 3 %."],
                    ["Πέρσι η ανάπτυξη ήταν *δύο κόμμα πέντε* τοις εκατό.", "El año pasado el crecimiento fue del 2,5 %."],
                    ["Το *ποσοστό* της ανεργίας είναι *δώδεκα τοις εκατό*.", "La tasa de desempleo es del 12 %."],
                    ["Το επιτόκιο είναι *μηδέν κόμμα πέντε* τοις εκατό.", "La tasa de interés es del 0,5 %."],
                    ["*Το 61%* ψήφισε «Όχι».", "El 61 % votó «No»."],
                ],
                "warn": "No traduzcas «por ciento» palabra por palabra: no es *για εκατό* ni *σε εκατό*, es *τοις εκατό*, fijo. Y el número va en neutro: *τρία τοις εκατό, τέσσερα τοις εκατό*, no *τρεις* ni *τέσσερις*. Al escribir, la coma decimal es una coma, como en la Argentina: 2,5, no 2.5.",
                "tip": "*κόμμα* es la «coma» del castellano: las dos vienen de la misma palabra griega, «pedazo cortado». En griego es además el partido político (semana 41): *το κόμμα* y *τα κόμματα*. Y *τοις εκατό* lo tiene el castellano escondido en «por ciento»: «sobre cada cien».",
                "q": [
                    q("«3 %» se lee…", "τρία τοις εκατό", ["τρία τοις εκατό", "τρεις τοις εκατό", "τρία για εκατό"],
                      why="Los porcentajes van en neutro: *τρία*; y «por ciento» es fijo, *τοις εκατό*."),
                    q("«2,5» se lee…", "δύο κόμμα πέντε", ["δύο κόμμα πέντε", "δύο τελεία πέντε", "δύο και πέντε"],
                      why="El signo se lee con su nombre, *κόμμα*; *τελεία* es el punto."),
                ],
            },
            {
                "h": "Το ένα τρίτο: las fracciones",
                "r": "Las fracciones se arman casi como en castellano: arriba un número, abajo un ordinal (semana 18) en **neutro**: *ένα τρίτο* (1/3), *δύο τρίτα* (2/3), *ένα τέταρτο* (1/4, el mismo de *και τέταρτο*), *τρία τέταρτα* (3/4), *ένα πέμπτο* (1/5), *ένα δέκατο* (1/10). La diferencia con el castellano: la fracción **lleva artículo**, y lo que se divide va en **genitivo**, sin preposición. «Un tercio de los trabajadores» es *το ένα τρίτο των εργαζομένων*, literalmente «el un tercio de los trabajadores»; «dos tercios del presupuesto», *τα δύο τρίτα του προϋπολογισμού*. Con *το ένα τρίτο* el verbo va normalmente en singular (*το ένα τρίτο των νέων δεν έχει δουλειά*; en la charla también se oye el plural); con *τα δύο τρίτα*, en plural. La mitad es *το μισό*: *το μισό του μισθού μου*.",
                "table": {"head": ["Fracción", "Griego", "Ejemplo"], "rows": [
                    ["1/2", "το μισό", "το μισό του μισθού"],
                    ["1/3", "το ένα τρίτο", "το ένα τρίτο των κατοίκων"],
                    ["2/3", "τα δύο τρίτα", "τα δύο τρίτα του χρέους"],
                    ["1/4", "το ένα τέταρτο", "το ένα τέταρτο της παραγωγής"],
                    ["3/4", "τα τρία τέταρτα", "τα τρία τέταρτα των εξαγωγών"],
                    ["1/10", "το ένα δέκατο", "το ένα δέκατο του προϋπολογισμού"],
                ]},
                "ex": [
                    ["*Το ένα τρίτο* των νέων δεν έχει δουλειά.", "Un tercio de los jóvenes no tiene trabajo."],
                    ["*Τα δύο τρίτα* των εσόδων έρχονται από τους φόρους.", "Dos tercios de los ingresos vienen de los impuestos."],
                    ["Η οικονομία έχασε *το ένα τέταρτο* της παραγωγής της.", "La economía perdió un cuarto de su producción."],
                    ["Δίνω *το μισό* του μισθού μου για το νοίκι.", "Doy la mitad de mi sueldo para el alquiler."],
                    ["*Το ένα δέκατο* του προϋπολογισμού πάει στην εκπαίδευση.", "Un décimo del presupuesto va a la educación."],
                ],
                "warn": "El castellano dice «un tercio de» sin artículo y con «de»; el griego lo dice con artículo y genitivo: *το ένα τρίτο των εργαζομένων*. Y el ordinal va en **neutro**, aunque lo dividido sea masculino o femenino: *τα δύο τρίτα της παραγωγής*, no *οι δύο τρίτες*.",
                "tip": "*τέταρτο* ya lo conocías de la hora: *και τέταρτο* es «y cuarto», un cuarto de hora. Y *τέταρτος* es pariente del «tetra-» de «tetraedro» y «tetralogía».",
                "q": [
                    q("«Un tercio de los trabajadores» es…", "το ένα τρίτο των εργαζομένων", ["το ένα τρίτο των εργαζομένων", "ο ένας τρίτος των εργαζομένων", "το ένα τρίτο στους εργαζόμενους"],
                      why="La fracción es neutra, *το τρίτο*, y el todo va en genitivo: *των εργαζομένων*."),
                    q("«Dos tercios» es…", "τα δύο τρίτα", ["τα δύο τρίτα", "οι δύο τρίτοι", "τα δύο τρίτο"],
                      why="Dos es plural, y todo va en neutro: *τα δύο τρίτα*."),
                ],
            },
            {
                "h": "Διπλάσιος, τριπλάσιος: el doble y el triple",
                "r": "«El doble», «el triple»: en griego son adjetivos en **-πλάσιος, -πλάσια, -πλάσιο** que concuerdan con lo que comparás: *διπλάσιος* (doble), *τριπλάσιος* (triple), *τετραπλάσιος* (cuádruple), *πενταπλάσιος* (quíntuple), *δεκαπλάσιος* (diez veces más). Se usan como el comparativo (semana 23), con **από** + acusativo: *Το κόστος είναι διπλάσιο από πέρσι* (el costo es el doble que el año pasado), *Ο μισθός της είναι διπλάσιος από τον δικό μου*. Con el artículo neutro funcionan como sustantivo: *πληρώνουμε το διπλάσιο* (pagamos el doble), *κερδίζει το τριπλάσιο* (gana el triple). Y si querés, lo mismo se dice con *φορές*: *τρεις φορές μεγαλύτερο*.",
                "table": {"head": ["Cuántas veces", "Adjetivo", "Ejemplo"], "rows": [
                    ["×2", "διπλάσιος, -α, -ο", "Ο μισθός της είναι διπλάσιος από τον δικό μου."],
                    ["×3", "τριπλάσιος, -α, -ο", "Η ζήτηση είναι τριπλάσια από την προσφορά."],
                    ["×4", "τετραπλάσιος, -α, -ο", "Οι εξαγωγές έγιναν τετραπλάσιες."],
                    ["×5", "πενταπλάσιος, -α, -ο", "Το νοίκι είναι πενταπλάσιο από τότε που ήμουν φοιτητής."],
                    ["×10", "δεκαπλάσιος, -α, -ο", "Πληρώσαμε το δεκαπλάσιο."],
                ]},
                "ex": [
                    ["Το κόστος είναι *διπλάσιο* από πέρσι.", "El costo es el doble que el año pasado."],
                    ["Η ζήτηση είναι *τριπλάσια* από την προσφορά.", "La demanda es el triple de la oferta."],
                    ["Ο μισθός του είναι *διπλάσιος* από τον δικό μου.", "Su sueldo es el doble del mío."],
                    ["Στο κέντρο πληρώνεις *το διπλάσιο*.", "En el centro pagás el doble."],
                    ["Μέσα σε δέκα χρόνια οι εξαγωγές έγιναν *τετραπλάσιες*.", "En diez años las exportaciones se cuadruplicaron."],
                ],
                "warn": "En castellano «el doble» no cambia; en griego *διπλάσιος* concuerda como cualquier adjetivo: *ο μισθός είναι διπλάσιος, η τιμή είναι διπλάσια, το κόστος είναι διπλάσιο*. Mirá el sustantivo, no la frase castellana.",
                "tip": "*-πλάσιος* se parece al «-plo» de «duplo, triple, múltiplo»: la misma idea de «tantas veces». Y *διπλός* (doble, de dos capas) está en «diploma», un papel doblado en dos, y en *ο διπλωμάτης* (semana 40), el que llevaba esos papeles.",
                "q": [
                    q("«El costo es el doble» es *Το κόστος είναι ___*.", "διπλάσιο", ["διπλάσιο", "διπλάσιος", "διπλάσια"],
                      why="*κόστος* es neutro aunque termine en *-ος*: *διπλάσιο*."),
                    q("«Pagamos el triple» es…", "Πληρώνουμε το τριπλάσιο.", ["Πληρώνουμε το τριπλάσιο.", "Πληρώνουμε τον τριπλάσιο.", "Πληρώνουμε τρίτο."],
                      why="*Το τριπλάσιο*, neutro, es «el triple». *Τρίτο* es «tercero»."),
                ],
            },
            {
                "h": "Αυξήθηκε κατά 3%: cuánto cambió y hasta dónde",
                "r": "Un informe cuenta cambios: algo sube (*αυξάνεται, αυξήθηκε*), baja (*μειώνεται, μειώθηκε*), llega a un número (*φτάνει, έφτασε*). Para decir **cuánto** cambió, el griego usa **κατά** + acusativo (*κατά* con acusativo ya lo viste en la semana 40): *Οι τιμές αυξήθηκαν κατά 3%* (los precios subieron un 3 %), *Οι συντάξεις μειώθηκαν κατά ένα τρίτο*. Para decir **de dónde a dónde**, **από … σε …**: *Η ανεργία μειώθηκε από 27% σε 18%* (bajó del 27 % al 18 %). Y para decir solo **hasta dónde**, *σε* + artículo: *Ο πληθωρισμός αυξήθηκε στο 5%* (subió al 5 %). Es la diferencia del castellano entre «subió **un** 3 %» y «subió **al** 3 %»: *κατά* contra *στο*. Para el total, los diarios usan **ανέρχεται σε** («asciende a»): *Το χρέος ανέρχεται σε 350 δισεκατομμύρια ευρώ*.",
                "table": {"head": ["Lo que decís", "Griego", "Castellano"], "rows": [
                    ["cuánto cambió", "αυξήθηκε κατά 3%", "subió un 3 %"],
                    ["hasta dónde llegó", "αυξήθηκε στο 3%", "subió al 3 %"],
                    ["de dónde a dónde", "μειώθηκε από 27% σε 18%", "bajó del 27 % al 18 %"],
                    ["el total", "ανέρχεται σε δύο εκατομμύρια", "asciende a dos millones"],
                ]},
                "ex": [
                    ["Οι τιμές *αυξήθηκαν κατά* 3% μέσα σε έναν χρόνο.", "Los precios subieron un 3 % en un año."],
                    ["Η ανεργία *μειώθηκε από* 27% *σε* 18%.", "El desempleo bajó del 27 % al 18 %."],
                    ["Ο πληθωρισμός *έφτασε στο* 10%.", "La inflación llegó al 10 %."],
                    ["Οι συντάξεις *μειώθηκαν κατά* 20%.", "Las jubilaciones bajaron un 20 %."],
                    ["Το έλλειμμα *ανέρχεται σε* δύο δισεκατομμύρια ευρώ.", "El déficit asciende a dos mil millones de euros."],
                ],
                "warn": "Con el castellano «subió un 3 %», la tentación es *αυξήθηκε ένα 3%* o *αυξήθηκε σε 3%*. Lo primero no se dice; lo segundo dice otra cosa: que llegó **al** 3 %. Cuánto cambió: *κατά*. Hasta dónde llegó: *σε / στο*.",
                "tip": "*η αύξηση* y *η μείωση* (semana 42) son los sustantivos de estos verbos: *μια αύξηση κατά 3%*. Y *μειώνω* está en la «meiosis» de la biología, la división de la célula que reduce a la mitad los cromosomas.",
                "more": [
                    "Con artículo también se dice: *από το 27% στο 18%*. Las dos formas son correctas.",
                    "Los puntos de un porcentaje son *μονάδες* (de *η μονάδα*, la unidad): *η ανεργία μειώθηκε κατά δύο μονάδες* es que bajó, por ejemplo, del 12 % al 10 %.",
                ],
                "q": [
                    q("«Subió un 3 %» es…", "αυξήθηκε κατά 3%", ["αυξήθηκε κατά 3%", "αυξήθηκε στο 3%", "αυξήθηκε από 3%"],
                      why="*κατά* dice cuánto cambió; *στο 3%* sería «hasta el 3 %»."),
                    q("*μειώθηκε από 27% σε 18%* quiere decir…", "bajó del 27 % al 18 %", ["bajó del 27 % al 18 %", "bajó un 27 %", "bajó un 18 %"],
                      why="*Από… σε* da el punto de partida y el de llegada. Cuánto cambió se dice con *κατά*."),
                ],
            },
            {
             "h": "Καμιά δεκαριά, γύρω στα εκατό: calcular a ojo",
             "r": "Cuando no querés dar la cifra justa. **Περίπου** (más o menos) + número: *περίπου σαράντα*. **Γύρω σε** + número: *γύρω στα τριάντα ευρώ*. Y **καμιά** + un número en **-αριά**, que es nuestro «una dec**ena**», «una veint**ena**»: *καμιά δεκαριά* (unos diez), *καμιά εικοσαριά* (unos veinte).",
             "table": {
              "head": [
               "Número",
               "A ojo",
               "Castellano"
              ],
              "rows": [
               [
                "δέκα",
                "καμιά δεκαριά",
                "unos diez, una decena"
               ],
               [
                "δεκαπέντε",
                "καμιά δεκαπενταριά",
                "unos quince"
               ],
               [
                "είκοσι",
                "καμιά εικοσαριά",
                "unos veinte, una veintena"
               ],
               [
                "τριάντα",
                "καμιά τριανταριά",
                "unos treinta"
               ],
               [
                "πενήντα",
                "καμιά πενηνταριά",
                "unos cincuenta"
               ],
               [
                "εκατό",
                "καμιά εκατοστή",
                "unos cien"
               ]
              ]
             },
             "ex": [
              [
               "Ήρθαν *καμιά δεκαριά* φίλοι.",
               "Vinieron unos diez amigos."
              ],
              [
               "Κοστίζει *γύρω στα τριάντα* ευρώ.",
               "Cuesta alrededor de treinta euros."
              ],
              [
               "Είναι *περίπου* σαράντα χρονών.",
               "Tiene más o menos cuarenta años."
              ],
              [
               "Έστειλα *καμιά εικοσαριά* μηνύματα.",
               "Mandé unos veinte mensajes."
              ]
             ],
             "warn": "Acá *καμιά* no es «ninguna»: *καμιά δεκαριά* son **unos** diez. Y elegí uno solo: *περίπου δέκα* o *καμιά δεκαριά*, los dos juntos sobran. Cien es el raro: *καμιά **εκατοστή***.",
             "q": [
              {
               "prompt": "«Vinieron unos veinte» es…",
               "answer": "Ήρθαν καμιά εικοσαριά.",
               "options": [
                "Ήρθαν καμιά εικοσαριά.",
                "Ήρθαν κανένας είκοσι.",
                "Ήρθαν καμιά εικοστή."
               ],
               "why": "A ojo: *καμιά* + número en *-αριά*. *Εικοστή* es «vigésima»."
              },
              {
               "prompt": "«Cuesta alrededor de cien euros» es…",
               "answer": "Κοστίζει γύρω στα εκατό ευρώ.",
               "options": [
                "Κοστίζει γύρω στα εκατό ευρώ.",
                "Κοστίζει γύρω εκατό ευρώ.",
                "Κοστίζει γύρω από εκατό ευρώ."
               ],
               "why": "*Γύρω σε* + *τα*: *γύρω στα*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["η οικονομία", "la economía", "Ο τουρισμός είναι πολύ σημαντικός για την ελληνική οικονομία."],
        ["η ανάπτυξη", "el crecimiento, el desarrollo", "Πέρσι η ανάπτυξη ήταν δύο τοις εκατό."],
        ["η ύφεση", "la recesión", "Η χώρα ήταν σε ύφεση για έξι χρόνια."],
        ["ο πληθωρισμός", "la inflación", "Ο πληθωρισμός έφτασε στο πέντε τοις εκατό."],
        ["το έλλειμμα", "el déficit", "Το έλλειμμα του προϋπολογισμού μειώθηκε."],
        ["το πλεόνασμα", "el superávit", "Πέρσι ο προϋπολογισμός είχε πλεόνασμα, όχι έλλειμμα."],
        ["ο προϋπολογισμός", "el presupuesto", "Η Βουλή ψήφισε τον νέο προϋπολογισμό."],
        ["το εισόδημα", "el ingreso (de una persona o una familia)", "Το εισόδημά τους μειώθηκε κατά ένα τρίτο."],
        ["η δαπάνη", "el gasto", "Οι δαπάνες για την υγεία αυξήθηκαν."],
        ["το έσοδο", "el ingreso, la entrada de dinero", "Τα έσοδα από τον τουρισμό ήταν πολύ μεγάλα."],
        ["το επιτόκιο", "la tasa de interés", "Το επιτόκιο του δανείου είναι τρία τοις εκατό."],
        ["ο τόκος", "el interés (lo que se paga)", "Πληρώνω πολλούς τόκους για το δάνειο."],
        ["η δόση", "la cuota; la dosis", "Πληρώνω το αυτοκίνητο σε δώδεκα δόσεις."],
        ["το ομόλογο", "el bono", "Το κράτος πούλησε ομόλογα για να δανειστεί."],
        ["η μετοχή", "la acción (de una empresa); el participio", "Αγόρασε μετοχές μιας μεγάλης εταιρείας."],
        ["το χρηματιστήριο", "la bolsa", "Οι μετοχές έπεσαν στο χρηματιστήριο."],
        ["η επιχείρηση", "la empresa; la operación", "Η επιχείρησή του έχει είκοσι εργαζόμενους."],
        ["ο επιχειρηματίας", "el empresario", "Ο επιχειρηματίας άνοιξε δεύτερο κατάστημα."],
        ["ο εργοδότης", "el empleador", "Ο εργοδότης πληρώνει τους μισθούς κάθε μήνα."],
        ["το συνδικάτο", "el sindicato", "Το συνδικάτο ζητάει αύξηση των μισθών."],
        ["η σύνταξη", "la jubilación; la redacción; la sintaxis", "Η σύνταξη του παππού μου είναι οκτακόσια ευρώ."],
        ["ο συνταξιούχος", "el jubilado", "Στο χωριό μένουν κυρίως συνταξιούχοι."],
        ["η φορολογία", "la tributación, los impuestos", "Η κυβέρνηση άλλαξε τη φορολογία των επιχειρήσεων."],
        ["η λιτότητα", "la austeridad", "Τα χρόνια της λιτότητας ήταν δύσκολα για όλους."],
        ["το μνημόνιο", "el memorándum, el acuerdo de rescate", "Το πρώτο μνημόνιο ψηφίστηκε στη Βουλή τον Μάιο του 2010."],
        ["ο δανειστής", "el acreedor", "Η κυβέρνηση συζητούσε με τους δανειστές για πολλούς μήνες."],
        ["η χρεοκοπία", "la quiebra, la cesación de pagos", "Η χώρα ήταν πολύ κοντά στη χρεοκοπία."],
        ["το δημοψήφισμα", "el referéndum", "Το δημοψήφισμα έγινε στις 5 Ιουλίου 2015."],
        ["η ένωση", "la unión", "Η Ελλάδα είναι μέλος της Ευρωπαϊκής Ένωσης."],
        ["η ένταξη", "el ingreso, la incorporación", "Η ένταξη της Ελλάδας στην ευρωζώνη έγινε το 2001."],
        ["η ευρωζώνη", "la eurozona", "Η Ελλάδα μπήκε στην ευρωζώνη το 2001."],
        ["το ποσοστό", "el porcentaje", "Το ποσοστό της ανεργίας μειώθηκε."],
        ["τοις εκατό", "por ciento", "Οι τιμές αυξήθηκαν κατά τρία τοις εκατό."],
        ["το εκατομμύριο", "el millón", "Η Ελλάδα έχει περίπου δέκα εκατομμύρια κατοίκους."],
        ["το δισεκατομμύριο", "mil millones", "Η κυβέρνηση δανείστηκε δέκα δισεκατομμύρια ευρώ."],
        ["το τρίτο", "el tercio", "Το ένα τρίτο του μισθού μου πάει στο νοίκι."],
        ["διπλάσιος", "doble, el doble de", "Το νοίκι είναι διπλάσιο από πέρσι."],
        ["το κόστος", "el costo", "Το κόστος της ζωής στην Αθήνα αυξήθηκε."],
        ["η ζήτηση", "la demanda", "Το καλοκαίρι η ζήτηση για δωμάτια είναι μεγάλη."],
        ["η προσφορά", "la oferta", "Όταν η προσφορά είναι μικρή, οι τιμές ανεβαίνουν."],
        ["η παραγωγή", "la producción", "Πέρσι η παραγωγή λαδιού μειώθηκε."],
        ["η κατανάλωση", "el consumo", "Η κατανάλωση κρέατος μειώθηκε."],
        ["η εξαγωγή", "la exportación", "Το λάδι είναι μία από τις πιο σημαντικές εξαγωγές της Ελλάδας."],
        ["η εισαγωγή", "la importación; la introducción", "Οι εισαγωγές είναι μεγαλύτερες από τις εξαγωγές."],
        ["ο ανταγωνισμός", "la competencia (entre empresas)", "Ο ανταγωνισμός κάνει τις τιμές πιο φτηνές."],
        ["επενδύω", "invertir", "Η εταιρεία θα επενδύσει δύο εκατομμύρια ευρώ στην Κρήτη."],
        ["δανείζομαι", "pedir prestado", "Δανείστηκα πέντε χιλιάδες ευρώ από την τράπεζα."],
        ["απολύω", "despedir (del trabajo)", "Η επιχείρηση απέλυσε εκατό εργαζόμενους."],
        ["προσλαμβάνω", "contratar", "Το ξενοδοχείο θα προσλάβει είκοσι υπαλλήλους για το καλοκαίρι."],
        ["ανέρχομαι", "ascender a (una cifra)", "Το έλλειμμα ανέρχεται σε δύο δισεκατομμύρια ευρώ."],
    ],
    "items": [
        # parte 0 — los números grandes (1-17)
        ch(0, "Elegí: «Mil trabajadores».", "Στην επιχείρηση δουλεύουν ___ εργαζόμενοι.", "χίλιοι", ["χίλιοι", "χίλιες", "χίλια"], "*οι εργαζόμενοι* es masculino plural: *χίλιοι*. En castellano «mil» no cambia; en griego concuerda como *διακόσιοι*."),
        ch(0, "Elegí: «Cerraron mil empresas».", "Έκλεισαν ___ επιχειρήσεις.", "χίλιες", ["χίλιες", "χίλιοι", "χίλια"], "*η επιχείρηση* es femenino: *χίλιες επιχειρήσεις*. *χίλια* va con neutros (*χίλια ευρώ*) y *χίλιοι* con masculinos."),
        ch(0, "Elegí: «Tres mil euros».", "Το δάνειο είναι ___ χιλιάδες ευρώ.", "τρεις", ["τρεις", "τρία", "τρίτες"], "Lo que va delante de *χιλιάδες* concuerda con *η χιλιάδα*, que es femenino: *τρεις χιλιάδες*, aunque los euros sean neutros. *τρίτες* es un ordinal, «terceras»."),
        ch(0, "Elegí: «Tres millones de euros».", "Η εταιρεία έχασε ___ εκατομμύρια ευρώ.", "τρία", ["τρία", "τρεις", "τρίτα"], "*το εκατομμύριο* es neutro: *τρία εκατομμύρια*. *τρεις* va con femeninos como *χιλιάδες*; *τρίτα* son «tercios»."),
        ch(0, "¿Qué significa?", "Το χρέος ανέρχεται σε τριακόσια δισεκατομμύρια ευρώ.", "La deuda asciende a trescientos mil millones de euros.", ["La deuda asciende a trescientos mil millones de euros.", "La deuda asciende a trescientos billones de euros.", "La deuda asciende a trescientos millones de euros."], "*δισεκατομμύριο* son mil millones, el *billion* del inglés. El billón castellano sería *τρισεκατομμύριο*, y un millón, *εκατομμύριο*."),
        li(0, "δισεκατομμύριο", ["δισεκατομμύριο", "εκατομμύριο", "τρισεκατομμύριο"], "*δισεκατομμύριο*: mil millones. Escuchá el comienzo: *δισ-* (dos veces), *τρισ-* (tres veces) o nada."),
        ch(0, "¿Qué número es?", "ένα εκατομμύριο τριακόσιες χιλιάδες", "1.300.000", ["1.300.000", "1.000.300", "1.003.000"], "*ένα εκατομμύριο* (1.000.000) + *τριακόσιες χιλιάδες* (300.000). 1.000.300 sería *ένα εκατομμύριο τριακόσια*, sin χιλιάδες."),
        cz(0, NUM, "Ο μισθός της είναι ___ διακόσια ευρώ. (1.200)", "χίλια", note="*το ευρώ* es neutro: *χίλια διακόσια ευρώ*. El mil concuerda con lo que se cuenta, como los cientos."),
        cz(0, NUM, "Στην πλατεία ήταν ___ συνταξιούχοι. (1.000)", "χίλιοι", note="*οι συνταξιούχοι* es masculino: *χίλιοι*. Con mujeres sería *χίλιες* y con euros, *χίλια*."),
        cz(0, "Completá: «veinte mil».", "Η επιχείρηση πλήρωσε είκοσι ___ ευρώ φόρο.", "χιλιάδες", note="Desde dos mil, el mil es el sustantivo *η χιλιάδα*: *είκοσι χιλιάδες*. *χίλια* va solo, sin número delante."),
        cz(0, NUM, "Η Αθήνα έχει σχεδόν ___ εκατομμύρια κατοίκους. (4)", "τέσσερα", note="*το εκατομμύριο* es neutro: *τέσσερα εκατομμύρια*. Los habitantes van aparte, en el caso de la frase (*κατοίκους*, objeto de *έχει*)."),
        cz(0, NUM, "Το συνδικάτο έχει ___ χιλιάδες μέλη. (4)", "τέσσερις", note="*η χιλιάδα* es femenino: *τέσσερις χιλιάδες*, aunque *τα μέλη* sea neutro. Con millones sería *τέσσερα εκατομμύρια*."),
        ty(0, LET, "2.500.000 ευρώ", "δύο εκατομμύρια πεντακόσιες χιλιάδες ευρώ", ["δυόμισι εκατομμύρια ευρώ"], "*δύο εκατομμύρια* (neutro) + *πεντακόσιες χιλιάδες* (femenino, por χιλιάδες), sin «και». También vale *δυόμισι εκατομμύρια*."),
        ty(0, LET, "21.000 ευρώ", "είκοσι μία χιλιάδες ευρώ", note="El «uno» de 21 va en femenino, por *χιλιάδες*: *είκοσι μία χιλιάδες*. Con euros solos sería *είκοσι ένα ευρώ*."),
        tr(0, "La deuda asciende a trescientos mil millones de euros.", "Το χρέος ανέρχεται σε τριακόσια δισεκατομμύρια ευρώ.", ["Το χρέος ανέρχεται σε 300 δισεκατομμύρια ευρώ.", "Το χρέος ανέρχεται στα τριακόσια δισεκατομμύρια ευρώ.", "Το χρέος φτάνει τα τριακόσια δισεκατομμύρια ευρώ."], "«Mil millones» es *δισεκατομμύριο*, neutro: *τριακόσια δισεκατομμύρια*. «Asciende a» es *ανέρχεται σε*, con *σε* + acusativo."),
        fx(0, "Η κυβέρνηση θα δανειστεί τρεις δισεκατομμύρια ευρώ.", "τρεις", "τρία", "concordancia", "*το δισεκατομμύριο* es neutro: *τρία δισεκατομμύρια*. *τρεις* va con femeninos, como *τρεις χιλιάδες*."),
        di(0, "Στην πόλη υπάρχουν τρεις χιλιάδες επιχειρήσεις.", note="*τρεις* con ει; *χιλιάδες* con ι en la primera sílaba; *επιχειρήσεις* con ει, η y ει al final."),
        # parte 1 — decimales, porcentajes y fracciones (18-34)
        ch(1, "Elegí: «La inflación es del 3 %».", "Ο πληθωρισμός είναι τρία ___ εκατό.", "τοις", ["τοις", "για", "σε"], "«Por ciento» es *τοις εκατό*, una forma antigua congelada. Ni *για* ni *σε*: el «por» castellano no se traduce."),
        ch(1, "¿Cómo se lee?", "2,5%", "δύο κόμμα πέντε τοις εκατό", ["δύο κόμμα πέντε τοις εκατό", "δύο τελεία πέντε τοις εκατό", "είκοσι πέντε τοις εκατό"], "La coma decimal se lee *κόμμα*, como en castellano «dos coma cinco». *τελεία* es el punto, que en griego separa los miles."),
        ch(1, "Elegí: «El crecimiento fue del 4 %».", "Η ανάπτυξη ήταν ___ τοις εκατό.", "τέσσερα", ["τέσσερα", "τέσσερις", "τέταρτα"], "Delante de *τοις εκατό* el número va en neutro: *τέσσερα*. *τέταρτα* son «cuartos», una fracción."),
        li(1, "το ποσοστό", ["το ποσοστό", "το ποσό", "η ποσότητα"], "*το ποσοστό*: el porcentaje. *το ποσό* es el monto y *η ποσότητα*, la cantidad: las tres salen de *πόσο*."),
        ch(1, "Elegí: «Un tercio de los jóvenes no tiene trabajo».", "___ των νέων δεν έχει δουλειά.", "Το ένα τρίτο", ["Το ένα τρίτο", "Ο ένας τρίτος", "Το ένα τρίτα"], "La fracción es neutra y lleva artículo: *το ένα τρίτο*. *τρίτα* es plural y no va con *ένα*."),
        ch(1, "¿Qué significa?", "Τα τρία τέταρτα των εξαγωγών πηγαίνουν στην Ευρώπη.", "Tres cuartos de las exportaciones van a Europa.", ["Tres cuartos de las exportaciones van a Europa.", "Un cuarto de las exportaciones va a Europa.", "Las exportaciones a Europa subieron un 34 %."], "*τα τρία τέταρτα*: tres cuartos (3/4). Un cuarto sería *το ένα τέταρτο*."),
        cz(1, "Completá: «La inflación es del 3 %».", "Ο πληθωρισμός είναι τρία τοις ___.", "εκατό", note="*τοις εκατό* va entero y no cambia: «sobre cien»."),
        cz(1, NUM, "Το επιτόκιο είναι ___ τοις εκατό. (4%)", "τέσσερα", note="Delante de *τοις εκατό* va el neutro: *τέσσερα*, no *τέσσερις*."),
        cz(1, "Completá: «dos coma cinco».", "Η ανάπτυξη ήταν δύο ___ πέντε τοις εκατό.", "κόμμα", note="La coma decimal se lee *κόμμα*: *δύο κόμμα πέντε*. Con doble μ, como *το κόμμα* (el partido)."),
        cz(1, "Completá con el artículo: «Un tercio de los ingresos».", "___ ένα τρίτο των εσόδων έρχεται από τον τουρισμό.", "Το", ["το"], note="La fracción lleva artículo neutro: *το ένα τρίτο*. El castellano «un tercio» no lo tiene; el griego sí."),
        cz(1, "Completá con el artículo en genitivo: «un cuarto de su producción».", "Η χώρα έχασε το ένα τέταρτο ___ παραγωγής της.", "της", note="Lo que se divide va en genitivo, sin preposición: *της παραγωγής* (de *η παραγωγή*)."),
        cz(1, "Completá: «dos tercios».", "Τα δύο ___ του προϋπολογισμού πάνε σε μισθούς και συντάξεις.", "τρίτα", note="*δύο* pide plural, y la fracción es neutra: *τα δύο τρίτα*."),
        tr(1, "La inflación es del dos por ciento.", "Ο πληθωρισμός είναι δύο τοις εκατό.", ["Ο πληθωρισμός είναι 2%.", "Ο πληθωρισμός είναι στο δύο τοις εκατό.", "Ο πληθωρισμός είναι στο 2%."], "«Por ciento» es *τοις εκατό*. Fijate que el griego no pone «del»: *είναι δύο τοις εκατό*."),
        tr(1, "Un tercio de los jubilados vive en Atenas.", "Το ένα τρίτο των συνταξιούχων ζει στην Αθήνα.", ["Το ένα τρίτο των συνταξιούχων μένει στην Αθήνα.", "Το ένα τρίτο των συνταξιούχων ζουν στην Αθήνα.", "Το ένα τρίτο των συνταξιούχων μένουν στην Αθήνα."], "Artículo + fracción + genitivo: *το ένα τρίτο των συνταξιούχων*. El verbo, como en castellano, en singular (*ζει*); en la charla también se oye el plural."),
        ty(1, LET, "0,5%", "μηδέν κόμμα πέντε τοις εκατό", ["μισό τοις εκατό"], note="0 es *μηδέν*, la coma es *κόμμα* y el por ciento, *τοις εκατό*."),
        fx(1, "Η ανεργία είναι δώδεκα για εκατό.", "για", "τοις", "preposicion", "«Por ciento» no se traduce palabra por palabra: es *τοις εκατό*, fijo."),
        di(1, "Το ένα τρίτο των νέων δεν έχει δουλειά.", note="*τρίτο* con ί; *νέων* con έ y ω (genitivo plural); *δουλειά* con ει."),
        # parte 2 — el doble y los cambios (35-50)
        ch(2, "Elegí: «El costo es el doble que el año pasado».", "Το κόστος είναι ___ από πέρσι.", "διπλάσιο", ["διπλάσιο", "διπλάσιος", "διπλάσια"], "*το κόστος* es neutro (aunque termine en -ος, semana 34): *διπλάσιο*."),
        ch(2, "Elegí: «La demanda es el triple de la oferta».", "Η ζήτηση είναι ___ από την προσφορά.", "τριπλάσια", ["τριπλάσια", "τριπλάσιο", "τριπλάσιος"], "*η ζήτηση* es femenino: *τριπλάσια*. El múltiplo concuerda como cualquier adjetivo."),
        ch(2, "Elegí: «Los precios subieron un 3 %».", "Οι τιμές αυξήθηκαν ___ 3%.", "κατά", ["κατά", "σε", "από"], "Cuánto cambió: *κατά*. *σε* diría hasta dónde llegó (al 3 %) y *από*, desde dónde."),
        ch(2, "Elegí: «El desempleo bajó del 27 % al 18 %».", "Η ανεργία μειώθηκε από 27% ___ 18%.", "σε", ["σε", "κατά", "από"], "De dónde a dónde: *από … σε …*. *κατά 18%* sería «bajó un 18 %», otra cifra."),
        li(2, "διπλάσιος", ["διπλάσιος", "διπλωμάτης", "δεκαπλάσιος"], "*διπλάσιος*: doble. *δεκαπλάσιος* es diez veces más y *ο διπλωμάτης*, el diplomático."),
        ch(2, "¿Qué significa?", "Ο πληθωρισμός αυξήθηκε στο 5%.", "La inflación subió al 5 %.", ["La inflación subió al 5 %.", "La inflación subió un 5 %.", "La inflación bajó al 5 %."], "*στο 5%* es hasta dónde llegó: «al 5 %». «Un 5 %» sería *κατά 5%*. Y *αυξήθηκε* es subió, no bajó (*μειώθηκε*)."),
        cz(2, "Completá con «doble» en la forma que va.", "Ο μισθός της είναι ___ από τον δικό μου.", "διπλάσιος", note="*ο μισθός* es masculino: *διπλάσιος*. Se compara con *από* + acusativo, como el comparativo."),
        cz(2, "Completá con el artículo: «En el centro pagamos el doble».", "Στο κέντρο πληρώνουμε ___ διπλάσιο.", "το", note="Como sustantivo, el múltiplo va con artículo neutro: *το διπλάσιο*, «el doble»."),
        cz(2, "Completá: las jubilaciones bajaron «un 20 %».", "Οι συντάξεις μειώθηκαν ___ 20%.", "κατά", note="Cuánto bajaron: *κατά 20%*. «Al 20 %» sería *στο 20%*."),
        cz(2, "Completá: «del 3 % al 5 %».", "Το επιτόκιο αυξήθηκε από 3% ___ 5%.", "σε", ["στο"], note="*από … σε …*: de dónde a dónde. También vale con artículo: *από το 3% στο 5%*."),
        cz(2, "Completá con ανέρχομαι: «asciende a».", "Το έλλειμμα ___ σε δέκα δισεκατομμύρια ευρώ.", "ανέρχεται", note="*ανέρχεται σε* es «asciende a», el verbo de los diarios para un total. Tercera persona, como *έρχεται*."),
        tr(2, "Los precios subieron un cinco por ciento.", "Οι τιμές αυξήθηκαν κατά πέντε τοις εκατό.", ["Οι τιμές αυξήθηκαν κατά 5%.", "Οι τιμές ανέβηκαν κατά πέντε τοις εκατό.", "Οι τιμές ανέβηκαν κατά 5%."], "«Un 5 %» (cuánto subieron) es *κατά*. «Subieron» es una vez: aoristo, *αυξήθηκαν* o *ανέβηκαν*."),
        tr(2, "El desempleo bajó del 27 % al 18 %.", "Η ανεργία μειώθηκε από 27% σε 18%.", ["Η ανεργία μειώθηκε από το 27% στο 18%.", "Η ανεργία έπεσε από 27% σε 18%.", "Η ανεργία έπεσε από το 27% στο 18%.", "Η ανεργία μειώθηκε από είκοσι επτά τοις εκατό σε δεκαοκτώ τοις εκατό.", "Η ανεργία μειώθηκε από το είκοσι επτά τοις εκατό στο δεκαοκτώ τοις εκατό."], "De dónde a dónde: *από … σε …* (o con artículo, *από το … στο …*). «Bajó», una vez: *μειώθηκε* o *έπεσε*."),
        ty(2, "Escribí la frase con el múltiplo: «tres veces más grande» → τριπλάσιος.", "Η τιμή είναι τρεις φορές μεγαλύτερη από πέρσι.", "Η τιμή είναι τριπλάσια από πέρσι.", ["Η τιμή είναι τριπλάσια από ό,τι πέρσι."], note="*η τιμή* es femenino: *τριπλάσια*. El término de comparación sigue con *από*."),
        fx(2, "Η τιμή του ψωμιού είναι διπλάσιος από πέρσι.", "διπλάσιος", "διπλάσια", "concordancia", "Lo que se compara es *η τιμή*, femenino: *διπλάσια*. *του ψωμιού* es solo el genitivo que la acompaña."),
        di(2, "Ο πληθωρισμός αυξήθηκε κατά τρία τοις εκατό.", note="*πληθωρισμός* con η y ω; *αυξήθηκε* con αυ, ξ y η; *τοις* con οι."),
        # lo que piden los programas oficiales y no estaba
        bl(6, ch(2, "Elegí la forma correcta.", "Στο πάρτι ήρθαν καμιά ___ άτομα.", "δεκαριά", ["δεκαριά", "δέκατη", "δεκαετία"], "Unos diez, a ojo → *καμιά δεκ**αριά***.")),
        bl(6, ch(2, "Elegí la forma correcta.", "Το εισιτήριο κοστίζει γύρω ___ είκοσι ευρώ.", "στα", ["στα", "στις", "στους"], "*Τα είκοσι ευρώ*, neutro → *γύρω **στα***.")),
        bl(6, cz(2, "Completá.", "Ο γιατρός είναι ___ σαράντα χρονών. (más o menos)", "περίπου", note="Con el número de siempre → *περίπου*.")),
        bl(6, cz(2, "Completá.", "Περίμεναν ___ εικοσαριά άνθρωποι. (unos)", "καμιά", note="Acá *καμιά* no es «ninguna»: es «unos».")),
        bl(6, cz(2, "Completá.", "Έστειλα καμιά ___ μηνύματα. (unos treinta)", "τριανταριά", note="Treinta a ojo → *τριαντ**αριά***.")),
        bl(6, tr(2, "Vinieron unos diez amigos.", "Ήρθαν καμιά δεκαριά φίλοι", accept=["Ήρθαν καμιά δεκαριά φίλοι", "Ήρθαν περίπου δέκα φίλοι", "Ήρθαν γύρω στους δέκα φίλους"], note="*Καμιά δεκαριά*, o *περίπου δέκα*.")),
    ],
    "lecturas": [
        {
            "emoji": "📉",
            "title": "Η κρίση χρέους (2010-2018)",
            "tema": "historia",
            "grammar": "Las cifras: δισεκατομμύρια, τοις εκατό, το ένα τέταρτο, κατά y από … σε",
            "text": """
Τον Οκτώβριο του 2009 η Ελλάδα είχε νέα κυβέρνηση, με πρωθυπουργό τον Γιώργο Παπανδρέου. Λίγες μέρες μετά τις εκλογές, ο νέος υπουργός Οικονομικών ανακοίνωσε ότι το έλλειμμα της χρονιάς δεν θα ήταν περίπου 6%, όπως έλεγαν οι προηγούμενες εκτιμήσεις, αλλά πάνω από 12% του ΑΕΠ. Αργότερα οι επίσημοι αριθμοί έδειξαν ότι ήταν περίπου 15%. Το χρέος ήταν ακόμα μεγαλύτερο πρόβλημα: περίπου 127% του ΑΕΠ.

Οι αγορές σταμάτησαν να εμπιστεύονται τη χώρα. Τα επιτόκια των ελληνικών ομολόγων ανέβηκαν τόσο, που το κράτος δεν μπορούσε πια να δανειστεί. Τον Μάιο του 2010 η Ελλάδα συμφώνησε στο πρώτο μνημόνιο με τις χώρες της ευρωζώνης και το Διεθνές Νομισματικό Ταμείο: δάνεια εκατόν δέκα δισεκατομμυρίων ευρώ, με αντάλλαγμα σκληρή λιτότητα.

Λιτότητα σήμαινε μειώσεις μισθών και συντάξεων, νέους φόρους και λιγότερες δαπάνες για την υγεία και την εκπαίδευση. Το 2012 ήρθε δεύτερο μνημόνιο και, μαζί του, το λεγόμενο «κούρεμα»: οι ιδιώτες που είχαν ελληνικά ομόλογα έχασαν πάνω από το μισό της αξίας τους. Η ύφεση ήταν βαθιά. Από το 2008 έως το 2013 η οικονομία έχασε περίπου το ένα τέταρτο της παραγωγής της. Η ανεργία αυξήθηκε από 8% σε 27,5%, και στους νέους ξεπέρασε το 50%. Εκατοντάδες χιλιάδες άνθρωποι, πολλοί με πτυχία, έφυγαν στο εξωτερικό.

Τον Ιανουάριο του 2015 κέρδισε τις εκλογές ο ΣΥΡΙΖΑ του Αλέξη Τσίπρα, ο οποίος υποσχόταν το τέλος των μνημονίων. Οι συζητήσεις με τους δανειστές κράτησαν πέντε μήνες χωρίς συμφωνία. Στις 27 Ιουνίου ο Τσίπρας ανακοίνωσε δημοψήφισμα για την πρόταση των δανειστών. Οι τράπεζες έκλεισαν, και κάθε πολίτης μπορούσε να βγάζει από τον λογαριασμό του μόνο εξήντα ευρώ την ημέρα. Στις 5 Ιουλίου το 61,3% ψήφισε «Όχι». Μία εβδομάδα αργότερα όμως η κυβέρνηση συμφώνησε σε τρίτο πρόγραμμα, ογδόντα έξι δισεκατομμυρίων ευρώ, με νέα μέτρα λιτότητας.

Στις 20 Αυγούστου 2018 η Ελλάδα βγήκε από το τελευταίο πρόγραμμα. Σε οκτώ χρόνια είχε δανειστεί πάνω από διακόσια πενήντα δισεκατομμύρια ευρώ, και το χρέος της ήταν πια μεγαλύτερο από πριν: πάνω από 175% του ΑΕΠ. Οι οικονομολόγοι ακόμα διαφωνούν: ήταν η λιτότητα το φάρμακο ή μέρος της αρρώστιας;
""",
            "gloss": {
                "αεπ": "el PBI (Ακαθάριστο Εγχώριο Προϊόν)",
                "οικονομικών": "de Economía (υπουργός Οικονομικών: ministro de Economía)",
                "εκτιμήσεις": "las estimaciones (de η εκτίμηση)",
                "αγορές": "los mercados (de η αγορά)",
                "εμπιστεύονται": "confiar en (de εμπιστεύομαι)",
                "διεθνές": "internacional",
                "νομισματικό": "monetario",
                "ταμείο": "el fondo (Διεθνές Νομισματικό Ταμείο: el FMI)",
                "αντάλλαγμα": "lo que se da a cambio (με αντάλλαγμα: a cambio de)",
                "σήμαινε": "significaba (de σημαίνω)",
                "σκληρή": "dura",
                "βγάζει": "sacar (de βγάζω)",
                "κούρεμα": "el corte de pelo; la quita de una deuda",
                "αξίας": "del valor (de η αξία)",
                "ιδιώτες": "los particulares, los inversores privados (de ο ιδιώτης)",
                "βαθιά": "profunda",
                "έως": "hasta",
                "ξεπέρασε": "superó (de ξεπερνάω)",
                "εκατοντάδες": "cientos (de η εκατοντάδα)",
                "πτυχία": "títulos universitarios (de το πτυχίο)",
                "υποσχόταν": "prometía (de υπόσχομαι)",
                "μέτρα": "las medidas (de το μέτρο)",
                "οικονομολόγοι": "los economistas",
                "αρρώστιας": "de la enfermedad (de η αρρώστια)",
            },
            "questions": [
                ["Πόσο ήταν το έλλειμμα του 2009, σύμφωνα με τη νέα κυβέρνηση τον Οκτώβριο του 2009;", ["Πάνω από 12% του ΑΕΠ", "Περίπου 6% του ΑΕΠ", "Περίπου 127% του ΑΕΠ"], "Πάνω από 12% του ΑΕΠ"],
                ["Πόσα λεφτά μπορούσε να βγάζει ο καθένας από την τράπεζα τις μέρες του δημοψηφίσματος;", ["Εξήντα ευρώ την ημέρα", "Εξήντα ευρώ την εβδομάδα", "Εκατόν δέκα ευρώ την ημέρα"], "Εξήντα ευρώ την ημέρα"],
                ["Πόσα δισεκατομμύρια ευρώ ήταν τα δάνεια του πρώτου μνημονίου;", ["Εκατόν δέκα", "Ογδόντα έξι", "Διακόσια πενήντα"], "Εκατόν δέκα"],
            ],
            "vf": [
                ["Η ανεργία των νέων ξεπέρασε το 50%.", "σωστό"],
                ["Το 2018 το χρέος ήταν μικρότερο από ό,τι το 2009.", "λάθος", "το χρέος της ήταν πια μεγαλύτερο από πριν"],
                ["Πολλές μικρές επιχειρήσεις έκλεισαν στα χρόνια της κρίσης.", "δεν αναφέρεται"],
                ["Στο δημοψήφισμα οι περισσότεροι ψήφισαν «Ναι».", "λάθος", "το 61,3% ψήφισε «Όχι»"],
                ["Οι περισσότεροι νέοι που έφυγαν πήγαν στη Γερμανία.", "δεν αναφέρεται"],
            ],
            "hunt": {"label": "Tocá los sustantivos de cantidad (mil millones, miles, cientos) y las fracciones (un cuarto, la mitad); no los números sueltos",
                     "targets": ["δισεκατομμυρίων", "δισεκατομμύρια", "χιλιάδες", "τέταρτο", "μισό", "εκατοντάδες"]},
        },
        {
            "emoji": "🇪🇺",
            "title": "Η Ελλάδα στην Ευρώπη",
            "tema": "política",
            "grammar": "Las cifras: ordinales y porcentajes, τοις εκατό, κάτω από 3%, από … σε …",
            "text": """
Το 1961 η Ελλάδα υπέγραψε μια συμφωνία σύνδεσης με την Ευρωπαϊκή Οικονομική Κοινότητα, την ΕΟΚ, η οποία τότε είχε μόνο έξι μέλη. Ήταν η πρώτη χώρα που έκανε κάτι τέτοιο. Η δικτατορία του 1967 όμως πάγωσε τη σχέση: η Ευρώπη δεν ήθελε ένα στρατιωτικό καθεστώς στο τραπέζι της.

Μετά την πτώση της δικτατορίας, το 1974, ο Κωνσταντίνος Καραμανλής έκανε την ένταξη στην ΕΟΚ τον μεγάλο στόχο του. Για εκείνον η Ευρώπη δεν ήταν μόνο μια αγορά: ήταν εγγύηση για τη δημοκρατία. Η Ελλάδα έκανε αίτηση το 1975, και η συνθήκη υπογράφηκε στις 28 Μαΐου 1979 στο Ζάππειο, στην Αθήνα. Την 1η Ιανουαρίου 1981 η Ελλάδα έγινε το δέκατο μέλος της Κοινότητας.

Δεν συμφωνούσαν όλοι. Το ΠΑΣΟΚ του Ανδρέα Παπανδρέου, το οποίο κέρδισε τις εκλογές τον Οκτώβριο του 1981, ήταν τότε κατά της ΕΟΚ· ένα σύνθημα της εποχής έλεγε «ΕΟΚ και ΝΑΤΟ, το ίδιο συνδικάτο». Στην κυβέρνηση όμως ο Παπανδρέου δεν έβγαλε τη χώρα από την Κοινότητα. Αντίθετα, ζήτησε και πήρε περισσότερα χρήματα για τις φτωχότερες περιοχές. Τα επόμενα χρόνια τα ευρωπαϊκά ταμεία πλήρωσαν μεγάλο μέρος του κόστους για νέους δρόμους, γέφυρες και το μετρό της Αθήνας.

Το επόμενο βήμα ήταν το ευρώ. Για να μπει στην ευρωζώνη, μια χώρα έπρεπε, ανάμεσα σε άλλα, να έχει έλλειμμα κάτω από 3% και χαμηλό πληθωρισμό. Τη δεκαετία του 1980 ο πληθωρισμός στην Ελλάδα ήταν συχνά πάνω από 15%· γύρω στο 2000 είχε πέσει κοντά στο 3%. Η Ελλάδα δεν μπήκε μαζί με τις πρώτες έντεκα χώρες το 1999, αλλά δύο χρόνια αργότερα, την 1η Ιανουαρίου 2001. Έναν χρόνο μετά, η δραχμή, ένα από τα πιο παλιά ονόματα νομίσματος στον κόσμο, έδωσε τη θέση της στο ευρώ: ένα ευρώ άξιζε 340,75 δραχμές.

Τι άλλαξε; Τα δάνεια έγιναν πολύ φτηνότερα, γιατί τα επιτόκια έπεσαν κοντά στα γερμανικά. Το κράτος, οι επιχειρήσεις και τα νοικοκυριά δανείστηκαν όσο ποτέ, και οι εισαγωγές αυξήθηκαν πολύ περισσότερο από τις εξαγωγές. Το 2004 μια απογραφή έδειξε ότι τα ελλείμματα των προηγούμενων χρόνων ήταν μεγαλύτερα από όσο έλεγαν τα επίσημα στοιχεία. Ήταν μια πρώτη προειδοποίηση για την κρίση που ήρθε λίγα χρόνια αργότερα.
""",
            "gloss": {
                "υπέγραψε": "firmó (de υπογράφω)",
                "σύνδεσης": "de asociación (de η σύνδεση)",
                "ευρωπαϊκή": "europea",
                "κοινότητα": "la comunidad",
                "πάγωσε": "congeló (de παγώνω)",
                "στρατιωτικό": "militar",
                "δικτατορία": "la dictadura",
                "δικτατορίας": "de la dictadura",
                "πτώση": "la caída",
                "βήμα": "el paso",
                "γύρω": "alrededor de (γύρω στο 2000: hacia el 2000)",
                "στόχο": "el objetivo (de ο στόχος)",
                "εγγύηση": "la garantía",
                "αίτηση": "la solicitud",
                "συνθήκη": "el tratado",
                "σύνθημα": "el lema, la consigna",
                "εποχής": "de la época (de η εποχή)",
                "περιοχές": "las regiones (de η περιοχή)",
                "ταμεία": "los fondos (de το ταμείο)",
                "γέφυρες": "los puentes (de η γέφυρα)",
                "χαμηλό": "bajo",
                "δεκαετία": "la década",
                "δραχμή": "la dracma, la moneda griega antes del euro",
                "δραχμές": "dracmas",
                "γερμανικά": "los alemanes (los de Alemania)",
                "απογραφή": "el inventario, la auditoría",
                "στοιχεία": "los datos (de το στοιχείο)",
                "προειδοποίηση": "la advertencia",
            },
            "questions": [
                ["Πότε έγινε η Ελλάδα μέλος της ΕΟΚ;", ["Το 1981", "Το 1961", "Το 1979"], "Το 1981"],
                ["Πόσες δραχμές άξιζε ένα ευρώ;", ["340,75", "430,75", "370,45"], "340,75"],
                ["Γιατί ήθελε ο Καραμανλής την ένταξη στην ΕΟΚ;", ["Τη θεωρούσε εγγύηση για τη δημοκρατία", "Τη θεωρούσε μόνο μια μεγάλη αγορά", "Ήθελε περισσότερα χρήματα για έργα"], "Τη θεωρούσε εγγύηση για τη δημοκρατία"],
            ],
            "vf": [
                ["Η Ελλάδα μπήκε στην ευρωζώνη μαζί με τις πρώτες έντεκα χώρες.", "λάθος", "Η Ελλάδα δεν μπήκε μαζί με τις πρώτες έντεκα χώρες το 1999, αλλά δύο χρόνια αργότερα"],
                ["Το ευρώ έκανε τα δάνεια πιο φτηνά.", "σωστό"],
                ["Τα ευρωπαϊκά ταμεία πλήρωσαν και νέα νοσοκομεία.", "δεν αναφέρεται"],
                ["Η δικτατορία έκανε πιο δύσκολη τη σχέση με την Ευρώπη.", "σωστό"],
                ["Ως πρωθυπουργός, ο Παπανδρέου κράτησε τη χώρα στην ΕΟΚ.", "σωστό"],
            ],
            "hunt": {"label": "Tocá los sustantivos y verbos de la lista de economía de esta semana",
                     "targets": ["ένταξη", "συνδικάτο", "κόστους", "ευρωζώνη", "έλλειμμα", "πληθωρισμό", "πληθωρισμός", "επιτόκια", "επιχειρήσεις", "δανείστηκαν", "εισαγωγές", "εξαγωγές", "ελλείμματα"]},
        },
    ],
}

WEEK["can"] = [
    ("Leer y escribir números grandes con su concordancia: χίλιες, τρεις χιλιάδες, τρία εκατομμύρια", [1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13, 14, 16, 17]),
    ("No confundir el δισεκατομμύριο (mil millones) con el billón del castellano", [5, 15]),
    ("Decir decimales, porcentajes y fracciones: δύο κόμμα πέντε, τρία τοις εκατό, το ένα τρίτο των εργαζομένων", [18, 19, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34]),
    ("Decir el doble y el triple, y contar un cambio con κατά y con από … σε", [35, 36, 37, 38, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]),
]
