# -*- coding: utf-8 -*-
"""Semana 19 — Mein Beruf (A2): el adjetivo tras artículo indefinido y sin artículo, profesiones, el trabajo, buscar empleo."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401

WEEK = {
    "week": 19,
    "title": "Mein Beruf",
    "level": "A2",
    "focus": "Las otras dos declinaciones del adjetivo: después de *ein/kein/mein* y sin artículo; y el léxico del trabajo.",
    "fare": "Decir de qué trabajás y dónde, describir tu trabajo y a tus compañeros, leer un aviso de empleo y postularte.",
    "tema": "Profesiones, arbeiten als/bei, adjetivo tras ein/kein/mein, adjetivo sin artículo, avisos de empleo, la postulación",
    "keys": [
        "Profesión sin artículo, como en castellano: *Ich bin Lehrerin*. Con adjetivo, sí: *Sie ist eine gute Lehrerin*.",
        "*arbeiten als* (de qué), *bei* (en qué empresa), *in* (en qué lugar).",
        "Tras *ein/kein/mein*, el adjetivo marca el género donde el artículo no puede: *ein guter Job, ein gutes Gehalt*.",
        "Comparado con *der*: solo cambian tres casilleros (*-er, -es, -es*); el resto es igual (*-e* o *-en*).",
        "Sin artículo, el adjetivo toma la terminación de *der/die/das*: *guter Kaffee, frische Milch, kaltes Wasser*.",
        "Plural sin artículo: *nette Kollegen*; con *meine/keine*: *meine netten Kollegen*.",
    ],
    "lesson": {
        "intro": "En la semana 15 declinaste el adjetivo después de *der, die, das*. Ahora llegan los otros dos casos: después de *ein, kein, mein* y sin ningún artículo. Los vas a practicar hablando de tu trabajo, de tus compañeros y de los avisos de empleo, que están llenos de adjetivos.",
        "parts": [
            {"h": "Profesiones y lugares de trabajo", "blocks": [0, 1]},
            {"h": "El adjetivo después de ein, kein, mein", "blocks": [2, 3, 4]},
            {"h": "Sin artículo: los avisos de empleo", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "Was sind Sie von Beruf?",
                "r": "Para preguntar la profesión: *Was sind Sie von Beruf?* / *Was machst du beruflich?* Se contesta **sin artículo**, igual que en castellano: *Ich bin Ingenieur* (soy ingeniero). La forma femenina se arma casi siempre con **-in**, a veces con diéresis.",
                "table": {"head": ["Masculino", "Femenino", "Castellano"], "rows": [
                    ["der Verkäufer", "die Verkäuferin", "vendedor/a"],
                    ["der Ingenieur", "die Ingenieurin", "ingeniero/a"],
                    ["der Krankenpfleger", "die Krankenpflegerin", "enfermero/a"],
                    ["der Kellner", "die Kellnerin", "mozo/a"],
                    ["der Koch", "die Köchin", "cocinero/a"],
                    ["der Anwalt", "die Anwältin", "abogado/a"],
                    ["der Arzt", "die Ärztin", "médico/a"],
                ]},
                "ex": [
                    ["Was sind Sie von Beruf? – Ich bin *Krankenpflegerin*.", "¿Qué hace usted? – Soy enfermera."],
                    ["Mein Bruder ist *Koch*.", "Mi hermano es cocinero."],
                    ["Sie ist *Anwältin* und arbeitet viel.", "Es abogada y trabaja mucho."],
                ],
                "warn": "«Ich bin ein Lehrer» suena raro: con la profesión sola no va artículo. Pero si le agregás un adjetivo, vuelve: *Er ist **ein guter** Koch* (es un buen cocinero).",
                "tip": "*Was machst du?* puede ser «¿qué estás haciendo?»; para el trabajo es más claro *Was machst du beruflich?*",
                "q": [
                    q("«Soy abogada.»", "Ich bin Anwältin.", ["Ich bin Anwältin.", "Ich bin eine Anwältin.", "Ich bin Anwalt."],
                      why="La profesión va sin artículo, y una mujer es *Anwältin*: *-in* y diéresis. *Anwalt* es el varón."),
                    q("El femenino de *der Koch* es…", "die Köchin", ["die Köchin", "die Koch", "die Köche"],
                      why="El femenino suma *-in* y muchas veces diéresis: *Koch, Köchin*. *die Köche* son varios cocineros."),
                ],
            },
            {
                "h": "arbeiten als, bei, in",
                "r": "Con *arbeiten*, tres preposiciones: ***als*** + profesión (de qué), ***bei*** + empresa o persona (para quién), ***in*** + lugar (dónde). *bei* e *in* van con dativo.",
                "table": {"head": ["Pregunta", "Preposición", "Ejemplo"], "rows": [
                    ["¿De qué?", "als", "Ich arbeite als Programmierer."],
                    ["¿En qué empresa?", "bei", "Ich arbeite bei Siemens / bei einer Bank."],
                    ["¿Dónde?", "in", "Ich arbeite in einem Krankenhaus / in einem Büro."],
                ]},
                "ex": [
                    ["Sie arbeitet *als* Kellnerin *in* einem Café.", "Trabaja de moza en un café."],
                    ["Er arbeitet *bei* einer großen Firma.", "Trabaja en una empresa grande."],
                    ["Ich bin *selbstständig*.", "Trabajo por mi cuenta."],
                    ["Wie viel *verdienst* du? – Das sage ich nicht!", "¿Cuánto ganás? – ¡Eso no lo digo!"],
                ],
                "warn": "«Trabajo en Siemens» no es «in Siemens»: con el nombre de una empresa va *bei*: *Ich arbeite bei Siemens*. Y *als* no lleva artículo: *als Koch*, no «als ein Koch».",
                "more": ["*der Chef / die Chefin* = el jefe / la jefa; *der Kollege / die Kollegin* = el compañero / la compañera de trabajo."],
                "q": [
                    q("Completá: *Ich arbeite ___ Lehrer.*", "als", ["als", "wie", "bei"],
                      why="«Trabajo de» o «como» es *als*: *als Lehrer*. *wie* compara: trabajo como si fuera uno."),
                    q("Completá: *Sie arbeitet ___ Siemens.*", "bei", ["bei", "in", "als"],
                      why="La empresa donde trabajás va con *bei*. *als* es para el oficio (*als Köchin*), e *in*, para el lugar (*in einem Büro*)."),
                ],
            },
            {
                "h": "ein guter Job: el nominativo",
                "r": "Después de *der* el artículo ya muestra el género, y al adjetivo le alcanza con *-e*. Pero *ein* es igual en masculino y neutro, así que **el adjetivo se encarga de mostrar el género**: **-er** (masculino), **-e** (femenino), **-es** (neutro). Vale para *ein, kein* y los posesivos (*mein, dein, sein…*).",
                "table": {"head": ["Género", "Con der/die/das", "Con ein/kein/mein"], "rows": [
                    ["masculino", "der neue Chef", "ein neuer Chef"],
                    ["femenino", "die neue Chefin", "eine neue Chefin"],
                    ["neutro", "das neue Büro", "ein neues Büro"],
                    ["plural", "die neuen Kollegen", "meine neuen Kollegen"],
                ]},
                "ex": [
                    ["Das ist *ein interessanter* Beruf.", "Es una profesión interesante."],
                    ["Sie ist *eine nette* Kollegin.", "Es una compañera simpática."],
                    ["Wir haben *ein großes* Büro.", "Tenemos una oficina grande."],
                    ["*Meine neuen* Kollegen sind sehr jung.", "Mis compañeros nuevos son muy jóvenes."],
                ],
                "warn": "En plural, *ein* no existe; con *meine, keine, deine…* el adjetivo lleva **-en**: *keine guten Ideen*. Sin artículo, otra cosa: *gute Ideen* (lo ves en la parte 3).",
                "tip": "Mirá la *r* de *der* y la *s* de *das*: reaparecen en el adjetivo cuando el artículo no las tiene: *ein gute**r***, *ein gute**s***.",
                "q": [
                    q("Completá: *Das ist ein schwer___ Job.*", "schwerer", ["schwerer", "schwere", "schweres"],
                      why="*ein* no muestra que *Job* es masculino, así que lo muestra el adjetivo: *-er*, la *-r* de *der*."),
                    q("Completá: *Das ist mein neu___ Auto.*", "neues", ["neues", "neue", "neuer"],
                      why="*mein* no muestra que *Auto* es neutro; lo muestra el adjetivo: *-es*, la *-s* de *das*."),
                    q("Completá: *Das sind keine gut___ Nachrichten.*", "guten", ["guten", "gute", "guter"],
                      why="En plural, después de *keine* va siempre *-en*: *keine guten Nachrichten*."),
                ],
            },
            {
                "h": "Acusativo y dativo",
                "r": "En **acusativo** solo cambia el masculino, como siempre: *einen neuen Job*. En **dativo** el artículo ya muestra todo (*einem, einer*) y el adjetivo lleva **-en** en todos los géneros.",
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro", "Plural"], "rows": [
                    ["Nominativo", "ein guter Job", "eine gute Stelle", "ein gutes Gehalt", "meine guten Kollegen"],
                    ["Acusativo", "einen guten Job", "eine gute Stelle", "ein gutes Gehalt", "meine guten Kollegen"],
                    ["Dativo", "einem guten Job", "einer guten Stelle", "einem guten Gehalt", "meinen guten Kollegen"],
                ]},
                "ex": [
                    ["Ich suche *einen neuen* Job.", "Busco un trabajo nuevo."],
                    ["Sie hat *eine interessante* Stelle gefunden.", "Encontró un puesto interesante."],
                    ["Er arbeitet bei *einer kleinen* Firma.", "Trabaja en una empresa chica."],
                    ["Ich spreche mit *meinem neuen* Chef.", "Hablo con mi jefe nuevo."],
                    ["Wir arbeiten in *einem modernen* Büro.", "Trabajamos en una oficina moderna."],
                ],
                "warn": "*bei, mit, in* (dónde) piden dativo: «bei eine große Firma» está mal; es *bei **einer großen** Firma*. Y en dativo plural el sustantivo suma *-n* (si no termina ya en *-n* o *-s*): *mit meinen neuen Freunde**n***, *mit den Kinder**n***. Ojo: *der Kollege* suma *-n* también en singular, fuera del nominativo: *mit einem netten Kollege**n*** (la regla, en la semana 13).",
                "tip": "Regla corta: si el artículo termina en *-em, -er* (dativo) o *-en*, el adjetivo lleva *-en*.",
                "q": [
                    q("Completá: *Ich habe einen gut___ Chef.*", "guten", ["guten", "guter", "gutes"],
                      why="*Chef* es masculino y es el objeto: *einen guten*. La *-en* va en los dos."),
                    q("Completá: *Er arbeitet in einem groß___ Hotel.*", "großen", ["großen", "großes", "großem"],
                      why="El hotel es dónde trabaja: dativo, y después de *einem* el adjetivo siempre termina en *-en*."),
                    q("Completá: *Sie sucht eine neu___ Stelle.*", "neue", ["neue", "neuen", "neuer"],
                      why="En acusativo el femenino no cambia: *eine neue Stelle*. *neuen* sería para un masculino."),
                ],
            },
            {
                "h": "Lo que cambia respecto de der: tres casilleros",
                "r": "Si ya sabés la declinación con *der* (semana 15), te ahorrás casi todo: con *ein/kein/mein* **solo cambian tres casilleros**, justo donde *ein* no muestra el género: **nominativo masculino (-er)**, **nominativo neutro (-es)** y **acusativo neutro (-es)**. Todo lo demás es igual: *-e* o *-en*.",
                "table": {"head": ["Casillero", "Con der/das", "Con ein"], "rows": [
                    ["nominativo masculino", "der alte Kollege", "ein alter Kollege"],
                    ["nominativo neutro", "das alte Büro", "ein altes Büro"],
                    ["acusativo neutro", "das alte Büro", "ein altes Büro"],
                    ["(todo lo demás, igual)", "den alten Kollegen", "einen alten Kollegen"],
                ]},
                "ex": [
                    ["*Der* neue Kollege ist nett. – Ja, er ist *ein netter* Kollege.", "El compañero nuevo es simpático. – Sí, es un compañero simpático."],
                    ["Ich finde *das* neue Büro schön. – Wir haben *ein schönes* Büro.", "La oficina nueva me parece linda. – Tenemos una oficina linda."],
                ],
                "warn": "El error más común es poner *-e* en esos tres: «ein neue Chef», «ein gute Gehalt». Si hay *ein* sin terminación delante, el adjetivo necesita *-er* o *-es*.",
                "q": [
                    q("¿En cuál cambia la terminación respecto de *der/das*?", "ein großes Haus", ["ein großes Haus", "einem großen Haus", "einen großen Garten"],
                      why="*ein* no dice el género de *Haus*, y el adjetivo sí: *großes*, contra *das große Haus*. En las otras no cambia nada."),
                    q("Completá: *Er ist ein freundlich___ Mensch.*", "freundlicher", ["freundlicher", "freundliche", "freundlichen"],
                      why="*Mensch* es masculino y viene después de *ist*: *ein freundlicher Mensch*, con la *-r* de *der*."),
                ],
            },
            {
                "h": "Sin artículo: guter Kaffee, nette Kollegen",
                "r": "Cuando **no hay artículo** (sustantivos incontables, plurales generales, avisos), el adjetivo hace todo el trabajo: toma **la terminación que tendría *der/die/das***. *der → guter*, *die → gute*, *das → gutes*, *den → guten*, *dem → gutem*.",
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro", "Plural"], "rows": [
                    ["Nominativo", "guter Kaffee", "frische Milch", "kaltes Wasser", "nette Kollegen"],
                    ["Acusativo", "guten Kaffee", "frische Milch", "kaltes Wasser", "nette Kollegen"],
                    ["Dativo", "mit gutem Kaffee", "mit frischer Milch", "mit kaltem Wasser", "mit netten Kollegen"],
                ]},
                "ex": [
                    ["*Guter* Kaffee ist teuer.", "El buen café es caro."],
                    ["Ich trinke gern *kaltes* Wasser.", "Me gusta tomar agua fría."],
                    ["Wir suchen *freundliche* Mitarbeiter.", "Buscamos empleados amables."],
                    ["Ich arbeite gern mit *netten* Leuten.", "Me gusta trabajar con gente simpática."],
                ],
                "warn": "*Leute* es siempre plural: *nette Leute* (gente simpática), no «nette Leute ist». Y en plural sin artículo es *-e* (*gute Ideen*), pero con *keine/meine*, *-en* (*keine guten Ideen*).",
                "tip": "Pensá que el artículo «se esconde» en el adjetivo: *(der) gut**er** Wein*, *(dem) mit gut**em** Wein*.",
                "more": ["Lo mismo pasa detrás de un **número** y de *viele, einige, wenige, mehrere* (muchos, algunos, pocos, varios), que no son artículos: *zwei kleine Kinder, viele nette Leute, mit vielen netten Leuten* (los dos con *-en* en dativo).", "Y en los saludos de carta: *Lieber Peter, Liebe Anna* (masculino *-er*, femenino *-e*), *Liebe Grüße* (plural *-e*), *mit freundlichen Grüßen* (dativo plural *-en*)."],
                "q": [
                    q("Completá: *Ich trinke gern heiß___ Tee.*", "heißen", ["heißen", "heißer", "heiße"],
                      why="Sin artículo, el adjetivo toma su terminación: sería *den Tee*, así que *heißen Tee*."),
                    q("Completá: *Ich esse Brot mit frisch___ Butter.*", "frischer", ["frischer", "frische", "frischen"],
                      why="*mit* pide dativo, y *Butter* es femenina: sería *der Butter*, así que *frischer Butter*."),
                    q("Completá: *Wir haben flexibl___ Arbeitszeiten.*", "flexible", ["flexible", "flexiblen", "flexibler"],
                      why="Plural sin artículo: sería *die Arbeitszeiten*, así que *flexible*. Con *die* delante, sí, *flexiblen*."),
                ],
            },
            {
                "h": "Stellenanzeigen und Bewerbung",
                "r": "Los **avisos de empleo** (*Stellenanzeigen*) casi no usan artículos, así que están llenos de adjetivos sin artículo. Para postularte (*sich bewerben*) mandás una carta (*das Anschreiben*), tu CV (*der Lebenslauf*) y, si les gusta, te invitan a una entrevista (*das Vorstellungsgespräch*).",
                "ex": [
                    ["Wir suchen *eine engagierte* Verkäuferin in Vollzeit.", "Buscamos una vendedora comprometida, tiempo completo."],
                    ["Sie haben *gute* Deutschkenntnisse und *erste* Erfahrung im Verkauf.", "Usted tiene buen nivel de alemán y algo de experiencia en ventas."],
                    ["Wir bieten *ein gutes* Gehalt, *flexible* Arbeitszeiten und *ein junges* Team.", "Ofrecemos un buen sueldo, horarios flexibles y un equipo joven."],
                    ["Ich *bewerbe mich* um die Stelle als Koch.", "Me postulo para el puesto de cocinero."],
                    ["Morgen habe ich ein *Vorstellungsgespräch* und bin total nervös.", "Mañana tengo una entrevista y estoy re nervioso."],
                ],
                "warn": "*sich bewerben* es reflexivo y cambia la vocal: *ich bewerbe mich, du bewirbst dich, er bewirbt sich*. Perfekt: *Ich habe mich beworben*.",
                "more": [
                    "*Vollzeit / Teilzeit* = tiempo completo / medio tiempo. *(m/w/d)* en los avisos = masculino, femenino, diverso.",
                    "En el CV alemán suele ir una foto, la fecha de nacimiento y todo en orden cronológico inverso.",
                ],
                "q": [
                    q("Completá: *Wir bieten ein gut___ Gehalt.*", "gutes", ["gutes", "gute", "guten"],
                      why="*Gehalt* es neutro, y *ein* no lo muestra: *ein gutes Gehalt*."),
                    q("Completá: *Er ___ sich bei einer Bank.* (bewerben)", "bewirbt", ["bewirbt", "bewerbt", "bewerben"],
                      why="La *e* pasa a *i* con *er*: *er bewirbt sich*. *bewerben* es de *wir* o *sie*."),
                ],
            },
            {
                "h": "Er ist Deutscher; etwas Neues",
                "r": "Algunos adjetivos se usan como **sustantivo**: van con **mayúscula**, pero **se declinan como adjetivo**, con las terminaciones de esta semana: *der Deutsche / ein Deutscher*. Pasa con *Deutsche*, *Bekannte* (conocido), *Verwandte* (pariente), *Erwachsene* (adulto), *Jugendliche* (adolescente). Y después de *etwas, nichts, viel, wenig*, el adjetivo va con mayúscula y ***-es***: *etwas Neues, nichts Besonderes*.",
                "table": {"head": ["", "Masculino", "Femenino", "Plural"], "rows": [
                    ["con der / die", "der Deutsche", "die Deutsche", "die Deutschen"],
                    ["con ein / sin artículo", "ein Deutscher", "eine Deutsche", "Deutsche"],
                    ["con mein", "mein Bekannter", "meine Bekannte", "meine Bekannten"],
                ]},
                "ex": [
                    ["Er ist *Deutscher*, sie ist *Deutsche*.", "Él es alemán, ella es alemana."],
                    ["Das ist *ein Bekannter* von mir.", "Es un conocido mío."],
                    ["Am Wochenende besuchen wir *Verwandte*.", "El fin de semana visitamos parientes."],
                    ["Gibt es *etwas Neues*? – Nein, *nichts Besonderes*.", "¿Hay algo nuevo? – No, nada especial."],
                    ["Ich wünsche dir *alles Gute*!", "¡Te deseo lo mejor!"],
                ],
                "warn": "La nacionalidad va sin artículo, como en castellano, pero **con terminación**: *Er ist Deutscher* (no «Er ist Deutsch» ni «Er ist Deutsche»). Y «algo nuevo» no es «etwas neu»: es *etwas Neues*, con mayúscula y *-es*. *Deutsch* sin terminación es el idioma: *Ich lerne Deutsch*.",
                "tip": "Pensá en un sustantivo invisible: *ein Deutscher (Mann)*, *eine Deutsche (Frau)*. Por eso se declina igual que *ein deutscher Mann*.",
                "more": ["Con *alles* va *-e*: *alles Gute* (lo mejor), *alles Neue*.", "Casi todos los demás gentilicios son sustantivos comunes con *-er / -in*: *der Argentinier, die Argentinierin; der Spanier*. *Deutsche* es la gran excepción.", "Los participios hacen lo mismo (*der Angestellte, ein Angestellter*): lo ves en la semana 33."],
                "q": [
                    q("Completá: *Paul ist ___.* (alemán)", "Deutscher", ["Deutscher", "Deutsche", "Deutsch"],
                      why="«Alemán», de persona, es un adjetivo con mayúscula: *ein deutscher Mann*, *Deutscher*. *Deutsch* es el idioma."),
                    q("«algo nuevo»:", "etwas Neues", ["etwas Neues", "etwas neu", "etwas Neue"],
                      why="Después de *etwas* el adjetivo se vuelve sustantivo neutro: mayúscula y *-es*, *etwas Neues*."),
                    q("Completá: *Das ist meine ___.* (parienta, una mujer)", "Verwandte", ["Verwandte", "Verwandter", "Verwandten"],
                      why="Es una mujer: *meine Verwandte*, como *meine neue Freundin*. *Verwandter* es un varón."),
                ],
            },
            {
             "h": "Llevar y traer: mitbringen, mitnehmen, tragen, holen",
             "r": "El alemán mira si alguien llega o se va. ***mitbringen***: **llega** con algo (*Ich bringe Wein mit*). ***mitnehmen***: **se va** con algo (*Nimm die Jacke mit!*). ***tragen*** es cargarlo, o llevarlo puesto. Y ***holen***, ir a buscarlo y volver.",
             "table": {
              "head": [
               "Verbo",
               "Qué pasa",
               "Ejemplo"
              ],
              "rows": [
               [
                "mitbringen",
                "llega con la cosa",
                "Bring deine Freunde mit!"
               ],
               [
                "mitnehmen",
                "se va con la cosa",
                "Nimm den Hund mit!"
               ],
               [
                "bringen",
                "la alcanza, la acompaña",
                "Ich bringe dich nach Hause."
               ],
               [
                "tragen",
                "la carga, o la lleva puesta",
                "Er trägt eine Brille."
               ],
               [
                "holen",
                "va, la agarra y vuelve",
                "Ich hole Brot."
               ],
               [
                "abholen",
                "pasa a buscar",
                "Ich hole dich um acht ab."
               ]
              ]
             },
             "ex": [
              [
               "Hast du Hunger? Ich habe Pizza *mitgebracht*.",
               "¿Tenés hambre? Traje pizza."
              ],
              [
               "Darf ich die Zeitung *mitnehmen*?",
               "¿Me puedo llevar el diario?"
              ],
              [
               "Kannst du meinen Koffer *tragen*?",
               "¿Me podés llevar la valija?"
              ],
              [
               "Warte, ich *hole* ein Glas Wasser.",
               "Esperá, voy a buscar un vaso de agua."
              ]
             ],
             "warn": "Acá decimos «**llevo** un vino a la fiesta», pero el que te espera te ve **llegar** con el vino: *Ich bringe Wein mit*. Con *mitnehmen* te lo estarías llevando de la fiesta.",
             "tip": "*nehmen* es agarrar y *bringen*, entregar: el que agarra se va; el que entrega, llega.",
             "q": [
              {
               "prompt": "Vas a la fiesta de Anna con una torta. ¿Qué le escribís?",
               "answer": "Ich bringe einen Kuchen mit.",
               "options": [
                "Ich bringe einen Kuchen mit.",
                "Ich nehme einen Kuchen mit.",
                "Ich hole einen Kuchen ab."
               ],
               "why": "Vas a **llegar** con la torta: *mitbringen*, aunque acá digamos «llevo»."
              },
              {
               "prompt": "Llueve y tu amigo sale. ¿Qué le decís?",
               "answer": "Nimm den Schirm mit!",
               "options": [
                "Nimm den Schirm mit!",
                "Bring den Schirm mit!",
                "Hol den Schirm ab!"
               ],
               "why": "**Se va** con el paraguas: *mitnehmen*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["der Beruf", "la profesión", "Was sind Sie von Beruf?"],
        ["die Firma", "la empresa", "Sie arbeitet bei einer kleinen Firma."],
        ["der Kollege / die Kollegin", "el compañero / la compañera de trabajo", "Mein neuer Kollege kommt aus Polen."],
        ["der Chef / die Chefin", "el jefe / la jefa", "Unsere Chefin ist sehr streng."],
        ["der Koch / die Köchin", "el cocinero / la cocinera", "Er ist ein sehr guter Koch."],
        ["das Gehalt", "el sueldo", "Das Gehalt ist nicht schlecht."],
        ["verdienen", "ganar (dinero)", "In dem Job verdient man gut."],
        ["die Stelle", "el puesto de trabajo", "Ich habe eine neue Stelle gefunden."],
        ["die Anzeige", "el aviso, el anuncio", "Ich habe Ihre Anzeige in der Zeitung gelesen."],
        ["sich bewerben", "postularse", "Er bewirbt sich bei einer großen Bank."],
        ["die Bewerbung", "la postulación, la solicitud de empleo", "Vielen Dank für Ihre Bewerbung."],
        ["der Lebenslauf", "el currículum", "Bitte schicken Sie uns Ihren Lebenslauf."],
        ["das Vorstellungsgespräch", "la entrevista de trabajo", "Das Vorstellungsgespräch ist am Montag um zehn."],
        ["die Erfahrung", "la experiencia", "Haben Sie Erfahrung im Verkauf?"],
        ["die Arbeitszeit", "el horario de trabajo", "Wir haben flexible Arbeitszeiten."],
        ["selbstständig", "independiente, por cuenta propia", "Seit zwei Jahren bin ich selbstständig."],
    ],
    "items": [
        # parte 0 — profesiones y lugares de trabajo
        ch(0, "Elegí la forma correcta.", "«Soy ingeniero.»", "Ich bin Ingenieur.", ["Ich bin Ingenieur.", "Ich bin ein Ingenieur.", "Ich bin der Ingenieur."], "Profesión sola: sin artículo."),
        ch(0, "Elegí el femenino.", "der Arzt → ?", "die Ärztin", ["die Ärztin", "die Arzt", "die Ärzte"], "*-in* con diéresis: *die Ärztin*. (*die Ärzte* es el plural.)"),
        ch(0, "Elegí el femenino.", "der Anwalt → ?", "die Anwältin", ["die Anwältin", "die Anwalt", "die Anwälte"], "*die Anwältin*, con *ä*."),
        ch(0, "Elegí la preposición.", "Ich arbeite ___ Kellner.", "als", ["als", "wie", "bei"], "Profesión: *als*."),
        ch(0, "Elegí la preposición.", "Sie arbeitet ___ BMW.", "bei", ["bei", "in", "als"], "Empresa: *bei*."),
        ch(0, "Elegí la preposición.", "Er arbeitet ___ einem Restaurant.", "in", ["in", "als", "nach"], "Lugar: *in* + dativo."),
        ch(0, "¿Qué significa?", "Was machst du beruflich?", "¿De qué trabajás?", ["¿De qué trabajás?", "¿Qué estás haciendo ahora?", "¿Dónde trabajás?"], "*beruflich* = en lo laboral."),
        ch(0, "Elegí la forma correcta.", "«Es un buen cocinero.»", "Er ist ein guter Koch.", ["Er ist ein guter Koch.", "Er ist guter Koch.", "Er ist ein gute Koch."], "Con adjetivo vuelve el artículo, y *ein* + *-er*."),
        cz(0, "Escribí la preposición.", "Ich arbeite ___ Verkäuferin in einem Supermarkt.", "als", note="*als* + profesión, sin artículo."),
        cz(0, "Escribí la preposición.", "Mein Vater arbeitet ___ der Post. (es la empresa)", "bei", note="*bei der Post*: la empresa, con *bei*."),
        cz(0, "Escribí el femenino.", "Sie ist ___ von Beruf. (cocinera)", "Köchin", note="*der Koch → die Köchin*. " + MAY),
        tr(0, "Soy enfermera.", "Ich bin Krankenpflegerin.", ["Ich bin Krankenpflegerin.", "Ich bin Krankenschwester."], "Sin artículo. (*Krankenschwester* es la palabra tradicional.)"),
        tr(0, "¿De qué trabaja usted?", "Was sind Sie von Beruf?", ["Was sind Sie von Beruf?", "Was machen Sie beruflich?", "Was ist Ihr Beruf?", "Was arbeiten Sie?", "Als was arbeiten Sie?", "Welchen Beruf haben Sie?"], "La pregunta fija: *von Beruf*."),
        tr(0, "Trabajo en una empresa chica.", "Ich arbeite bei einer kleinen Firma.", ["Ich arbeite bei einer kleinen Firma.", "Ich arbeite in einer kleinen Firma."], "*bei* + dativo: *einer kleinen*."),
        ty(0, "Escribí en alemán, con artículo.", "«la profesión»", "der Beruf", note="*Was sind Sie von Beruf?* " + MAY),
        # parte 1 — adjetivo tras ein/kein/mein
        ch(1, "Elegí la terminación.", "Das ist ein interessant___ Beruf.", "interessanter", ["interessanter", "interessante", "interessanten"], "Nominativo masculino con *ein*: *-er*."),
        ch(1, "Elegí la terminación.", "Sie ist eine sympathisch___ Chefin.", "sympathische", ["sympathische", "sympathischer", "sympathischen"], "Femenino nominativo: *-e*."),
        ch(1, "Elegí la terminación.", "Wir haben ein klein___ Team.", "kleines", ["kleines", "kleine", "kleinen"], "Acusativo neutro con *ein*: *-es*."),
        ch(1, "Elegí la terminación.", "Ich suche einen neu___ Job.", "neuen", ["neuen", "neuer", "neue"], "Acusativo masculino: *einen … -en*."),
        ch(1, "Elegí la terminación.", "Er spricht mit seiner neu___ Kollegin.", "neuen", ["neuen", "neue", "neuer"], "Dativo (*seiner*): *-en*."),
        ch(1, "Elegí la terminación.", "Meine alt___ Kollegen waren netter.", "alten", ["alten", "alte", "alter"], "Plural con *meine*: *-en*."),
        ch(1, "¿Cuál es correcta?", "(Tengo un buen sueldo.)", "Ich habe ein gutes Gehalt.", ["Ich habe ein gutes Gehalt.", "Ich habe ein gute Gehalt.", "Ich habe einen guten Gehalt."], "*das Gehalt*, neutro: *ein gutes*."),
        ch(1, "¿Cuál es correcta?", "(Trabajo con un compañero simpático.)", "Ich arbeite mit einem netten Kollegen.", ["Ich arbeite mit einem netten Kollegen.", "Ich arbeite mit einem netter Kollege.", "Ich arbeite mit ein nettes Kollegen."], "*mit* + dativo: *einem netten Kollegen* (y *Kollege* suma *-n*)."),
        cz(1, "Escribí el adjetivo con su terminación.", "Das ist ein ___ Büro. (hell)", "helles", note="Neutro nominativo con *ein*: *-es*."),
        cz(1, "Escribí el adjetivo con su terminación.", "Er hat einen ___ Chef. (streng)", "strengen", note="Acusativo masculino: *-en*."),
        cz(1, "Escribí el adjetivo con su terminación.", "Sie arbeitet in einer ___ Bank. (groß)", "großen", note="Dativo femenino: *einer großen*."),
        cz(1, "Escribí el adjetivo con su terminación.", "Das ist kein ___ Job. (leicht)", "leichter", note="*kein* funciona como *ein*: masculino nominativo *-er*."),
        cz(1, "Escribí el adjetivo con su terminación.", "Unsere ___ Kollegin heißt Marta. (neu)", "neue", note="Femenino nominativo: *-e*."),
        tr(1, "Busco un trabajo nuevo.", "Ich suche einen neuen Job.", ["Ich suche einen neuen Job.", "Ich suche eine neue Stelle.", "Ich suche eine neue Arbeit.", "Ich suche einen neuen Arbeitsplatz."], "Acusativo: *einen neuen* / *eine neue*."),
        tr(1, "Es una profesión interesante.", "Das ist ein interessanter Beruf.", ["Das ist ein interessanter Beruf.", "Es ist ein interessanter Beruf."], "*der Beruf* → *ein interessanter*."),
        cz(1, "Escribí el comparativo de *gut* con su terminación.", "Sie sucht eine ___ Stelle.", "bessere", note="Comparativo *besser-* + femenino acusativo *-e*: *eine bessere Stelle* (semana 16)."),
        cz(1, "Escribí el comparativo de *groß* con su terminación.", "Wir brauchen ein ___ Büro.", "größeres", ["größeres", "groesseres"], "Con *ein* el neutro muestra *-es*: *größer-* + *-es* = *ein größeres Büro*."),
        tr(1, "Mis compañeros nuevos son simpáticos.", "Meine neuen Kollegen sind nett.", ["Meine neuen Kollegen sind nett.", "Meine neuen Kollegen sind sympathisch.", "Meine neuen Kolleginnen sind nett.", "Meine neuen Kolleginnen sind sympathisch."], "Plural con *meine*: *-en*; el predicativo no se declina."),
        # parte 2 — sin artículo, avisos y postulación
        ch(2, "Elegí la terminación.", "Ich trinke gern schwarz___ Tee.", "schwarzen", ["schwarzen", "schwarzer", "schwarze"], "Sin artículo, acusativo masculino (*den*): *-en*."),
        ch(2, "Elegí la terminación.", "Kalt___ Wasser ist gesund.", "Kaltes", ["Kaltes", "Kalte", "Kalten"], "Sin artículo, neutro (*das*): *-es*."),
        ch(2, "Elegí la terminación.", "Wir suchen freundlich___ Mitarbeiter.", "freundliche", ["freundliche", "freundlichen", "freundlicher"], "Plural sin artículo, acusativo: *-e*."),
        ch(2, "Elegí la terminación.", "Ich arbeite gern mit nett___ Leuten.", "netten", ["netten", "nette", "nettem"], "Plural dativo sin artículo: *-en* (como *den*)."),
        ch(2, "Elegí la terminación.", "Kaffee mit warm___ Milch, bitte.", "warmer", ["warmer", "warme", "warmen"], "Dativo femenino sin artículo (*der*): *-er*."),
        ch(2, "Elegí la forma correcta.", "Er ___ sich um die Stelle.", "bewirbt", ["bewirbt", "bewerbt", "bewirb"], "*bewerben*: *e → i* con *er*: *bewirbt*."),
        ch(2, "¿Qué significa?", "das Vorstellungsgespräch", "la entrevista de trabajo", ["la entrevista de trabajo", "la presentación de un producto", "la carta de presentación"], "*sich vorstellen* = presentarse."),
        cz(2, "Escribí el adjetivo con su terminación.", "Wir bieten ___ Arbeitszeiten. (flexibel)", "flexible", note="Plural sin artículo: *-e*. *flexibel* pierde la *e*: *flexible*."),
        cz(2, "Escribí el adjetivo con su terminación.", "Sie haben ___ Erfahrung im Verkauf. (erst)", "erste", note="Femenino acusativo sin artículo: *-e*."),
        cz(2, "Escribí el adjetivo con su terminación.", "___ Kaffee ist teuer. (gut)", "Guter", note="Masculino nominativo sin artículo (*der*): *-er*."),
        cz(2, "Escribí el adjetivo con su terminación.", "Ich wohne mit ___ Freunden zusammen. (alt)", "alten", note="Dativo plural sin artículo: *-en*."),
        cz(2, "Escribí el reflexivo.", "Ich habe ___ bei Siemens beworben.", "mich", note="*sich bewerben*: *ich habe mich beworben*."),
        tr(2, "Ofrecemos un buen sueldo y horarios flexibles.", "Wir bieten ein gutes Gehalt und flexible Arbeitszeiten.", ["Wir bieten ein gutes Gehalt und flexible Arbeitszeiten.", "Wir bieten flexible Arbeitszeiten und ein gutes Gehalt."], "*ein gutes* (neutro) y *flexible* (plural sin artículo)."),
        tr(2, "Mañana tengo una entrevista de trabajo.", "Morgen habe ich ein Vorstellungsgespräch.", ["Morgen habe ich ein Vorstellungsgespräch.", "Ich habe morgen ein Vorstellungsgespräch."], "*das Vorstellungsgespräch*."),
        ty(2, "Escribí en alemán, con artículo.", "«el currículum»", "der Lebenslauf", note="*das Leben* (la vida) + *der Lauf* (el recorrido). " + MAY),
        # parte 2 — sin artículo: números, viele y saludos
        cz(2, "Escribí *älter* con su terminación.", "Ich habe drei ___ Brüder.", "ältere", ["ältere", "aeltere"], "Detrás de un número no hay artículo: plural sin artículo → *-e*: *drei ältere Brüder* (comparativo *älter-* + *-e*)."),
        cz(2, "Escribí *jung* con su terminación.", "In der Firma arbeiten viele ___ Leute.", "junge", note="*viele* no es artículo: el adjetivo toma *-e* como sin artículo (*viele junge Leute*). Con *die* sería *die jungen Leute*."),
        ch(2, "Elegí la terminación.", "Ich habe mit vielen nett___ Kunden gesprochen.", "netten", ["netten", "nette", "nettem"], "Dativo plural: *vielen* y el adjetivo, los dos con *-en*."),
        ch(2, "Elegí el cierre de una carta formal.", "Mit ___ Grüßen", "freundlichen", ["freundlichen", "freundliche", "freundlicher"], "*mit* + dativo plural sin artículo → *-en*: *mit freundlichen Grüßen*."),
        # parte 2 — adjetivos sustantivados
        cz(2, "Escribí la nacionalidad como sustantivo.", "Er kommt aus Hamburg. Er ist ___.", "Deutscher", note="Adjetivo sustantivado, sin artículo, masculino → *-er*: *Er ist Deutscher*. Una mujer: *Sie ist Deutsche*. " + MAY),
        cz(2, "Escribí *neu* como sustantivo.", "Gibt es etwas ___?", "Neues", note="Después de *etwas*: mayúscula y *-es*: *etwas Neues*. «etwas neu» es el calco de «algo nuevo». " + MAY),
        cz(2, "Escribí *besonder-* como sustantivo.", "Im Urlaub haben wir nichts ___ gemacht.", "Besonderes", note="*nichts* + adjetivo con mayúscula y *-es*: *nichts Besonderes* (nada especial). " + MAY),
        ch(2, "Elegí la forma.", "Das ist ein ___ von mir. (conocido)", "Bekannter", ["Bekannter", "Bekannte", "Bekannten"], "Se declina como adjetivo: con *ein*, masculino nominativo *-er*: *ein Bekannter*."),
        ch(2, "Encontrá el error.", "¿Qué oración tiene un error?", "Ich habe etwas neu gekauft.", ["Ich habe etwas neu gekauft.", "Ich habe etwas Neues gekauft.", "Ich habe nichts Neues gekauft."], "«algo nuevo» = *etwas Neues*: mayúscula y *-es*."),
        tr(2, "Ella es alemana.", "Sie ist Deutsche.", ["Sie ist Deutsche.", "Sie ist deutsch."], "Sin artículo y con *-e* (femenino): *Deutsche*. *Sie ist deutsch* (adjetivo, en minúscula) también es correcto; lo que no va es «Sie ist eine Deutsch»."),
        tr(2, "No hay nada nuevo.", "Es gibt nichts Neues.", ["Es gibt nichts Neues.", "Nichts Neues."], "Una sola negación (*nichts*) y el adjetivo con mayúscula y *-es*."),
        tr(2, "Querido Peter: (al empezar un mail)", "Lieber Peter,", ["Lieber Peter,", "Lieber Peter", "Lieber Peter!"], "Sin artículo, masculino → *-er*: *Lieber Peter*. A una mujer: *Liebe Anna*."),
        # parte 2 — repaso: nicht o kein, y dónde va nicht
        ch(2, "Elegí la negación.", "Ich habe ___ Erfahrung als Koch.", "keine", ["keine", "nicht", "keinen"], "*Erfahrung* sin artículo → *keine Erfahrung*."),
        ch(2, "Elegí la negación normal.", "(No conozco a la jefa.)", "Ich kenne die Chefin nicht.", ["Ich kenne die Chefin nicht.", "Ich kenne keine Chefin.", "Ich nicht kenne die Chefin."], "Objeto con *die* → *nicht* al final. *keine Chefin* = «ninguna jefa»."),
        tr(2, "Ayer no trabajé en la oficina.", "Gestern habe ich nicht im Büro gearbeitet.", ["Gestern habe ich nicht im Büro gearbeitet.", "Ich habe gestern nicht im Büro gearbeitet.", "Gestern arbeitete ich nicht im Büro.", "Ich arbeitete gestern nicht im Büro."], "*nicht* después del tiempo (*gestern*) y antes del lugar (*im Büro*); el participio cierra."),
        ty(2, "Negá la oración con *nicht*.", "Ich habe den Lebenslauf geschickt.", "Ich habe den Lebenslauf nicht geschickt.", note="Después del objeto (*den Lebenslauf*) y antes del participio."),
        # parte 2 — repaso: wo o wohin, hin/her, tiempo sin preposición (semanas 12 y 14)
        cz(2, "Escribí el artículo definido (el, la, los).", "Ich stelle den Laptop auf ___ Schreibtisch. (der Schreibtisch)", "den", note="*stellen* = poner: destino (*Wohin?*), acusativo: *auf den Schreibtisch*."),
        ch(2, "Elegí.", "Mein Büro ist ___ dritten Stock.", "im", ["im", "ins", "in den"], "Dónde, sin movimiento: *in* + dativo → *im dritten Stock*."),
        tr(2, "Puse la llave en el cajón.", "Ich habe den Schlüssel in die Schublade gelegt.", ["Ich habe den Schlüssel in die Schublade gelegt.", "Ich habe den Schlüssel in die Schublade getan.", "Ich legte den Schlüssel in die Schublade."], "«Puse en» = destino: *in die Schublade* (acusativo). Después queda: *Der Schlüssel liegt in der Schublade*."),
        ch(2, "Elegí.", "Die Chefin ist in ihrem Büro und ruft: «Kommen Sie bitte ___!»", "rein", ["rein", "raus", "drinnen"], "Ella está adentro y el otro viene hacia ella: *rein* (*herein*). *drinnen* es dónde, no adónde."),
        tr(2, "Los viernes trabajo desde casa.", "Freitags arbeite ich von zu Hause.", ["Freitags arbeite ich von zu Hause.", "Ich arbeite freitags von zu Hause.", "Freitags arbeite ich von zu Hause aus.", "Ich arbeite freitags von zu Hause aus.", "Freitags arbeite ich im Homeoffice.", "Ich arbeite freitags im Homeoffice."], "Costumbre: *freitags* (todos los viernes), no *am Freitag* (un viernes concreto)."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Sie arbeitet in Siemens.", "in", "bei", "preposición", "Con el nombre de una empresa va *bei*: *bei Siemens*. *in* es para el lugar físico: *in einer Bank, in einem Büro*. «Trabaja en…» no sirve de guía."),
        fx(1, "Er hat einen neuer Chef.", "neuer", "neuen", "terminación", "Acusativo masculino: *einen neuen Chef*. La *-er* aparece solo en nominativo (*ein neuer Chef*), porque ahí *ein* no muestra el género y lo hace el adjetivo."),
        fx(2, "Wir suchen eine Köchin mit langjährige Erfahrung.", "langjährige", "langjähriger", "terminación", "Sin artículo, el adjetivo carga solo con el caso: *mit* pide dativo y *Erfahrung* es femenino → *langjähriger* (de muchos años), la misma terminación que *der*. Es la fórmula típica de los avisos."),
        # dictado
        di(1, "Ich habe einen netten Chef und eine nette Kollegin.", note="*einen netten* (acusativo masculino, *-en*) frente a *eine nette* (femenino, *-e*). Las *-n* finales se oyen poco: escuchalo lento."),
        di(1, "Mein neuer Kollege kommt aus Spanien.", note="*mein neuer*: nominativo masculino. *mein* no muestra el género, así que lo muestra el adjetivo con *-er*."),
        # repaso intercalado
        cz(2, "Escribí el conector («por eso»).", "Ich spreche gut Englisch, ___ habe ich die Stelle bekommen.", "deshalb", ["darum", "deswegen", "daher"], note="Repaso (semana 18): lo que sigue es la consecuencia y el verbo va enseguida (*habe ich*): *deshalb*. Con *weil* el verbo iría al final."),
        cz(2, "Escribí el pronombre reflexivo.", "Bewirbst du ___ bei der Firma?", "dich", note="Repaso (semana 17): *sich bewerben* con *du* → *dich*. El reflexivo cambia con la persona, igual que «te postulás»."),
        tr(2, "Gano menos que mi hermana.", "Ich verdiene weniger als meine Schwester.", note="Repaso (semana 16): «menos que» = *weniger als*. Después de un comparativo va siempre *als*, nunca *wie*."),
        tr(2, "Mañana tengo que llamar a la empresa.", "Morgen muss ich die Firma anrufen.", ["Ich muss morgen die Firma anrufen.", "Ich muss morgen bei der Firma anrufen.", "Morgen muss ich bei der Firma anrufen."], "Repaso (semanas 7-8): con modal, el separable va entero al final: *anrufen*. *jemanden anrufen* lleva acusativo, sin preposición (o *bei der Firma anrufen*)."),
        # producción
        ty(2, "Presentate en dos oraciones: sos cocinero o cocinera, trabajás en un restaurante chico y tenés mucha experiencia.", "(En la entrevista de trabajo)", "Ich bin Koch und arbeite in einem kleinen Restaurant. Ich habe viel Erfahrung.",
           [a + " " + b for a in ("Ich bin Koch und arbeite in einem kleinen Restaurant.", "Ich bin Köchin und arbeite in einem kleinen Restaurant.", "Ich arbeite als Koch in einem kleinen Restaurant.", "Ich arbeite als Köchin in einem kleinen Restaurant.", "Ich bin Koch. Ich arbeite in einem kleinen Restaurant.", "Ich bin Köchin. Ich arbeite in einem kleinen Restaurant.")
            for b in ("Ich habe viel Erfahrung.", "Ich habe sehr viel Erfahrung.")],
           "La profesión va sin artículo (*Ich bin Koch*, *als Köchin*). *in einem kleinen Restaurant*: dativo neutro con *einem*, adjetivo en *-en*."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "Kommst du heute Abend zu uns? Kannst du Brot ___?", "mitbringen", ["mitbringen", "mitnehmen", "tragen"], "**Llega** a casa con pan → *mitbringen*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Es ist kalt draußen. Du musst eine Jacke ___!", "mitnehmen", ["mitnehmen", "mitbringen", "abholen"], "**Se va** con la campera → *mitnehmen*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Mein Bruder ___ seit drei Jahren eine Brille.", "trägt", ["trägt", "bringt", "holt"], "Lo lleva puesto → *tragen*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Bleib sitzen, ich ___ dir ein Glas Wasser aus der Küche.", "hole", ["hole", "trage", "nehme"], "Va, lo agarra y vuelve → *holen*.")),
        bl(8, cz(2, "Completá.", "Was hast du mir aus Berlin ___? (traer)", "mitgebracht", note="**Llegó** con algo para vos → *mitgebracht*.")),
        bl(8, cz(2, "Completá.", "Der Koffer ist schwer. Kannst du ihn ___? (llevar, cargar)", "tragen", note="Cargarlo con los brazos → *tragen*.")),
        bl(8, tr(2, "¿Me puedo llevar el diario?", "Darf ich die Zeitung mitnehmen?", note="Te vas con el diario → *mitnehmen*.")),
    ],
}
