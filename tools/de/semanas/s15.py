# -*- coding: utf-8 -*-
"""Semana 15 — Der blaue Pullover (A2): el adjetivo tras artículo definido, dieser y welcher, la ropa."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401

WEEK = {
    "week": 15,
    "title": "Der blaue Pullover",
    "level": "A2",
    "focus": "El adjetivo delante del sustantivo: después de *der, die, das* solo toma *-e* o *-en*.",
    "fare": "Comprar ropa: pedir talle y color, probarte algo, decir qué te queda bien y cuál te llevás.",
    "tema": "Declinación del adjetivo tras artículo definido, dieser y welcher, colores, ropa, en el negocio",
    "keys": [
        "Después del verbo, el adjetivo no cambia: *Der Pullover ist blau*.",
        "Delante del sustantivo, sí: *der blaue Pullover*.",
        "Tras *der / die / das*, solo dos terminaciones: *-e* y *-en*.",
        "*-e* en el nominativo singular y en el acusativo femenino y neutro; *-en* en todo lo demás.",
        "*dieser* (este) y *welcher* (cuál) se declinan como *der*.",
        "*Welchen Pullover nimmst du? – Den blauen.*",
    ],
    "lesson": {
        "intro": "En la semana 10 dijiste *Die Wohnung ist hell*. Para decir «el pulóver azul» el adjetivo se pone delante y lleva terminación. Después del artículo definido, son solo dos.",
        "parts": [
            {"h": "El adjetivo después de der, die, das", "blocks": [0, 1, 2]},
            {"h": "dieser y welcher", "blocks": [3, 4, 7]},
            {"h": "En el negocio de ropa", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Antes o después del sustantivo",
                "r": "El adjetivo va adelante de la cosa, al revés que en castellano, y ahí se le agrega una terminación: *der **blaue** Pullover*. Si va después de *ist*, queda pelado: *der Pullover ist **blau***.",
                "ex": [
                    ["Der Pullover ist *blau*.", "El pulóver es azul."],
                    ["*Der blaue* Pullover ist teuer.", "El pulóver azul es caro."],
                    ["Die Hose ist *schwarz*.", "El pantalón es negro."],
                    ["Ich nehme *die schwarze* Hose.", "Me llevo el pantalón negro."],
                ],
                "warn": "*Der Pullover blaue* es el orden nuestro. En alemán el color va primero.",
                "q": [
                    q("¿Qué oración es correcta?", "Ich kaufe den blauen Pullover.", ["Ich kaufe den blauen Pullover.", "Ich kaufe den Pullover blauen.", "Ich kaufe den blau Pullover."],
                      why="Delante del sustantivo el adjetivo lleva terminación, y con *den* es *-en*: *den blauen Pullover*."),
                    q("En *Die Jacke ist teuer*, ¿*teuer* lleva terminación?", "No: va después del verbo", ["No: va después del verbo", "Sí: -e", "Sí: -en"],
                      why="Después de *sein* el adjetivo queda pelado: *teuer*. La terminación es solo delante del sustantivo."),
                ],
            },
            {
                "h": "Nominativo y acusativo",
                "r": "Detrás de *der*, *die* y *das*, el adjetivo lleva *-e*: *der rot**e** Rock*, *die grün**e** Jacke*, *das weiß**e** Hemd*. Si el artículo pasa a *den*, lleva *-en*: *ich nehme den rot**en** Rock*.",
                "p": ["El único que cambia cuando es lo que comprás o mirás es el masculino, igual que siempre. *Die* y *das* quedan como estaban, y el adjetivo también."],
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro"], "rows": [
                    ["Nominativ", "der blaue Pullover", "die blaue Jacke", "das blaue Hemd"],
                    ["Akkusativ", "den blauen Pullover", "die blaue Jacke", "das blaue Hemd"],
                ]},
                "ex": [
                    ["*Der rote* Rock ist schön.", "La pollera roja es linda."],
                    ["Ich nehme *den roten* Rock.", "Me llevo la pollera roja."],
                    ["*Das weiße* Hemd ist zu klein.", "La camisa blanca es demasiado chica."],
                    ["Ich probiere *die grüne* Jacke an.", "Me pruebo la campera verde."],
                ],
                "warn": "El masculino marca dos veces: *d**en** blau**en** Pullover*. *Den blaue* está a mitad de camino.",
                "q": [
                    q("Completá: *Ich kaufe den schwarz___ Mantel.*", "-en", ["-en", "-e", "-er"],
                      why="Masculino y objeto: *den … -en*, dos marcas. Con *-e* sería el sujeto, *der schwarze Mantel*."),
                    q("Completá: *Das neu___ Kleid ist schön.*", "-e", ["-e", "-en", "-es"],
                      why="*das Kleid* es el sujeto y el artículo ya muestra el género: alcanza con *-e*, *das neue Kleid*."),
                ],
            },
            {
                "h": "Dativo y plural: siempre -en",
                "r": ("Detrás de *der*, *die* y *das*, en dativo y en plural no hay nada que pensar, porque el "
    "adjetivo termina siempre en *-en*. «Con la campera roja» es *mit der rot**en** Jacke*. "
    "«A la nena» es *dem klein**en** Mädchen*. «Los zapatos nuevos» son *die neu**en** "
    "Schuhe*."),
                "p": [("Entonces alcanza con recordar dónde va la *-e*. Son los tres casos de la pantalla "
     "anterior: *der*, *die* y *das* cuando el artículo no cambió. En todo lo demás va *-en*.")],
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro", "Plural"], "rows": [
                    ["Nominativ", "der neue Rock", "die neue Bluse", "das neue Kleid", "die neuen Schuhe"],
                    ["Akkusativ", "den neuen Rock", "die neue Bluse", "das neue Kleid", "die neuen Schuhe"],
                    ["Dativ", "dem neuen Rock", "der neuen Bluse", "dem neuen Kleid", "den neuen Schuhen"],
                ]},
                "ex": [
                    ["*Die neuen* Schuhe sind bequem.", "Los zapatos nuevos son cómodos."],
                    ["Sie geht mit *der roten* Jacke zur Arbeit.", "Va al trabajo con la campera roja."],
                    ["Er hilft *der alten* Frau.", "Ayuda a la señora mayor."],
                    ["Das Kleid gehört *dem kleinen* Mädchen.", "El vestido es de la nena."],
                ],
                "warn": ("*Die* sirve para una sola cosa y para muchas, y ahí está la trampa. Una campera es *die "
    "neu**e** Jacke*. Varios zapatos son *die neu**en** Schuhe*."),
                "tip": "Si no te acordás, poné *-en*: es la que más veces acierta.",
                "more": ["*teuer* y *dunkel* pierden la *e* cuando llevan un final: *die teuren Schuhe, der dunkle Mantel*."],
                "q": [
                    q("Completá: *mit dem schwarz___ Mantel*", "-en", ["-en", "-e", "-em"],
                      why="*dem* es dativo, y en dativo el adjetivo siempre termina en *-en*. La *-m* ya la lleva el artículo."),
                    q("Completá: *Die rot___ Schuhe sind teuer.*", "-en", ["-en", "-e", "-es"],
                      why="*Schuhe* es plural: después de *die* plural va *-en*. Con *-e* sería una sola cosa, *die rote Jacke*."),
                ],
            },
            {
                "h": "dieser y welcher",
                "r": "*dieser* (este, ese) y *welcher* (¿cuál?, ¿qué?) llevan las terminaciones del artículo definido. El adjetivo que sigue se comporta igual que después de *der*.",
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro", "Plural"], "rows": [
                    ["Nominativ", "dieser", "diese", "dieses", "diese"],
                    ["Akkusativ", "diesen", "diese", "dieses", "diese"],
                    ["Dativ", "diesem", "dieser", "diesem", "diesen"],
                ]},
                "ex": [
                    ["*Welcher* Pullover gefällt dir? – *Dieser* hier.", "¿Qué pulóver te gusta? – Este."],
                    ["*Welche* Größe haben Sie?", "¿Qué talle tiene?"],
                    ["*Dieses* Hemd ist zu eng.", "Esta camisa es demasiado ajustada."],
                    ["Ich nehme *diesen* grauen Rock.", "Me llevo esta pollera gris."],
                    ["In *welchem* Geschäft hast du die Jacke gekauft?", "¿En qué negocio compraste la campera?"],
                ],
                "warn": "*dieses* (neutro) termina en *-es*, como *das*: *dieses Kleid*. «dieser Kleid» está mal.",
                "tip": "Mirá la última letra del artículo: *der → dieser, die → diese, das → dieses, den → diesen, dem → diesem*.",
                "more": [("*welcher* pregunta **cuál** dentro de un grupo concreto (*Welcher Pullover, der blaue "
     "oder der graue?*). *Was für ein…?* pregunta **qué tipo, qué clase**: *Was für eine "
     "Jacke suchst du? – Eine Regenjacke.* Ahí *ein* cambia según lo que la cosa hace en la "
     "frase (*Was für einen Mantel suchen Sie?*): *für* no decide nada. En plural va sin "
     "*ein*: *Was für Schuhe?*")],
                "q": [
                    q("Completá: *___ Jacke nimmst du?*", "Welche", ["Welche", "Welcher", "Welches"],
                      why="*Jacke* es femenina: *welche*, como *die*. *welcher* es como *der*, y *welches*, como *das*."),
                    q("Completá: *Ich kaufe dies___ Mantel.*", "-en", ["-en", "-er", "-es"],
                      why="*der Mantel* es lo que comprás, acusativo: *diesen*, como *den*. *dieser* sería el sujeto."),
                ],
            },
            {
                "h": "Den blauen: sin repetir el sustantivo",
                "r": "Si ya se sabe de qué hablás, omitís el sustantivo y queda artículo + adjetivo, **con la misma terminación**.",
                "ex": [
                    ["Welchen Pullover nimmst du? – *Den blauen*.", "¿Qué pulóver te llevás? – El azul."],
                    ["Welche Jacke gefällt dir? – *Die grüne*.", "¿Qué campera te gusta? – La verde."],
                    ["Welches Hemd ziehst du an? – *Das weiße*.", "¿Qué camisa te ponés? – La blanca."],
                    ["Mit welchem Kleid gehst du zur Hochzeit? – Mit *dem roten*.", "¿Con qué vestido vas al casamiento? – Con el rojo."],
                ],
                "warn": "«el azul» en castellano no cambia; en alemán el caso sigue mandando: *Der blaue gefällt mir* (sujeto) / *Ich nehme den blauen* (objeto).",
                "q": [
                    q("*Welchen Rock kaufst du?* – (la corta)", "Den kurzen.", ["Den kurzen.", "Der kurze.", "Den kurze."],
                      why="El *Rock* sigue siendo el objeto, aunque no se diga: *den kurzen*. *der kurze* sería el sujeto."),
                    q("*Welche Schuhe?* – (los negros)", "Die schwarzen.", ["Die schwarzen.", "Die schwarze.", "Den schwarzen."],
                      why="Los zapatos son plural: *die schwarzen*. *die schwarze* sería una sola cosa, femenina."),
                ],
            },
            {
                "h": "Ropa y colores",
                "r": "Aprendé cada prenda **con su artículo**: de eso depende la terminación del adjetivo.",
                "table": {"head": ["Alemán", "Castellano"], "rows": [
                    ["der Pullover", "el pulóver"],
                    ["der Mantel", "el tapado, el abrigo"],
                    ["der Rock", "la pollera"],
                    ["die Hose", "el pantalón"],
                    ["die Jacke", "la campera"],
                    ["die Bluse", "la blusa"],
                    ["das Hemd", "la camisa"],
                    ["das Kleid", "el vestido"],
                    ["das T-Shirt", "la remera"],
                    ["die Schuhe", "los zapatos"],
                ]},
                "warn": "*die Hose* es singular: un pantalón = *eine Hose*. Y *der Rock* es la pollera; la música es *die Rockmusik*.",
                "more": [("Colores: *schwarz, weiß, rot, blau, grün, gelb, grau, braun*. Con *dunkel-* y *hell-*: "
     "*dunkelblau* (azul oscuro), *hellgrün* (verde claro). "),
    " *lila* y *rosa*, en el alemán estándar, no cambian nunca: *das rosa Kleid*."],
                "q": [
                    q("¿Cómo se dice «la pollera»?", "der Rock", ["der Rock", "die Rock", "das Rock"],
                      why="La pollera es masculina en alemán: *der Rock*. El género castellano acá engaña."),
                    q("«un pantalón» es…", "eine Hose", ["eine Hose", "ein Hose", "eine Hosen"],
                      why="*die Hose* es femenina y singular, aunque tenga dos piernas: *eine Hose*."),
                ],
            },
            {
                "h": "En el negocio",
                "r": "Probarse algo es *anprobieren*: *kann ich den Pullover anprobieren?* Para decir cómo te queda hay dos verbos, los dos con *mir*.",
                "p": ["*Passen* es de talle: *die Hose **passt** mir nicht*, no me entra. *Stehen* es de verse lindo: *die Jacke **steht** dir gut*, te queda bien."],
                "ex": [
                    ["Kann ich Ihnen helfen? – Ja, ich suche eine Jacke.", "¿La puedo ayudar? – Sí, busco una campera."],
                    ["Welche Größe haben Sie? – Größe 38.", "¿Qué talle tiene? – Talle 38."],
                    ["Kann ich den Pullover *anprobieren*?", "¿Me puedo probar el pulóver?"],
                    ["Die Umkleidekabine ist dort hinten.", "El probador está allá al fondo."],
                    ["Die Hose *passt* mir nicht. Sie ist *zu* eng.", "El pantalón no me entra. Es demasiado ajustado."],
                    ["Die Farbe *steht* dir gut!", "¡Ese color te queda bien!"],
                    ["Ich nehme die blaue Hose.", "Me llevo el pantalón azul."],
                ],
                "warn": "*Zu* delante de un adjetivo es «demasiado», y siempre es un problema: ***zu** klein*. «Muy» es *sehr*: ***sehr** schön*.",
                "q": [
                    q("«Me queda chico»:", "Das ist mir zu klein.", ["Das ist mir zu klein.", "Das ist mir sehr klein.", "Das bleibt mir klein."],
                      why="«Me queda chico» es *zu klein*, demasiado chico para mí. *sehr* solo dice «muy», y *bleiben* es quedarse en un lugar."),
                    q("«¿Me puedo probar el vestido?»", "Kann ich das Kleid anprobieren?", ["Kann ich das Kleid anprobieren?", "Kann ich das Kleid probieren an?", "Kann ich anprobieren das Kleid?"],
                      why="Con *kann*, el verbo va entero y al final: *anprobieren*. No se parte ni se adelanta."),
                ],
            },
            {
                "h": "Den finde ich gut: der, die, das sin sustantivo",
                "r": ("Al hablar, *der*, *die* y *das* pueden ir solos, como nuestro «ese» y «esa». Te "
    "preguntan por una peli, *der Film*, y contestás ***den** finde ich langweilig*, esa me "
    "parece aburrida."),
                "p": [("Van adelante, y el verbo sigue segundo. Cambian igual que el artículo. Con una palabra "
     "de *der*, si es lo que mirás o comprás, va *den*, y después de *mit*, va *dem*. Con una "
     "de *die* queda *die*, y después de *mit*, *der*."),
    ("Hay una sola forma nueva, *denen*. Es para varios y va después de *mit*: *die Nachbarn? "
     "Mit **denen** rede ich nicht*, ¿los vecinos? Con esos no hablo.")],
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro", "Plural"], "rows": [
                    ["Nominativ", "der", "die", "das", "die"],
                    ["Akkusativ", "den", "die", "das", "die"],
                    ["Dativ", "dem", "der", "dem", "denen"],
                ]},
                "ex": [
                    ["Wie findest du den Film? – *Den* finde ich langweilig.", "¿Qué te parece la peli? – Me parece aburrida."],
                    ["Die Jacke? *Die* ist super!", "¿La campera? ¡Está buenísima!"],
                    ["Kennst du Paul? – Ja, *den* kenne ich.", "¿Conocés a Paul? – Sí, lo conozco."],
                    ["Mit *dem* rede ich nicht mehr.", "Con ese no hablo más."],
                    ["Die Nachbarn? Mit *denen* habe ich keinen Kontakt.", "¿Los vecinos? Con ellos no tengo contacto."],
                ],
                "warn": "Si hablás de una persona suena un poco despectivo, como nuestro «ese». Con respeto se dice *er* o *sie*.",
                "more": ["Estas mismas formas, con *denen* incluido, vuelven en la semana 24 como pronombres relativos: *der Film, den ich gesehen habe*."],
                "q": [
                    q("*Wie findest du den Rock? – ___ finde ich zu kurz.*", "Den", ["Den", "Der", "Das"],
                      why="*der Rock* es lo que encuentro corto: objeto, *den*. Con *der* sería el sujeto."),
                    q("*Die Schuhe? ___ sind zu teuer.*", "Die", ["Die", "Denen", "Das"],
                      why="Los zapatos son el sujeto, en plural: *die*. *denen* es dativo."),
                    q("*Die Kollegen? Mit ___ arbeite ich gern.*", "denen", ["denen", "den", "die"],
                      why="*mit* pide dativo, y el *den* plural, solo, se alarga: *denen*."),
                ],
            },
        ],
    },
    "vocab": [
        ["der Pullover", "el pulóver", "Der blaue Pullover ist warm."],
        ["die Hose", "el pantalón", "Die schwarze Hose ist zu eng."],
        ["das Hemd", "la camisa", "Er trägt das weiße Hemd."],
        ["die Jacke", "la campera", "Ich nehme die grüne Jacke."],
        ["der Rock", "la pollera", "Der kurze Rock gefällt mir."],
        ["das Kleid", "el vestido", "Das rote Kleid ist sehr schön."],
        ["der Mantel", "el tapado, el abrigo", "Im Winter trage ich den langen Mantel."],
        ["die Bluse", "la blusa", "Die weiße Bluse kostet 30 Euro."],
        ["der Schuh", "el zapato (pl. die Schuhe)", "Die neuen Schuhe sind bequem."],
        ["die Größe", "el talle; el tamaño", "Welche Größe haben Sie?"],
        ["die Farbe", "el color", "Welche Farbe gefällt dir?"],
        ["anprobieren", "probarse (ropa)", "Kann ich den Rock anprobieren?"],
        ["tragen", "llevar puesto; cargar", "Sie trägt heute das blaue Kleid."],
        ["die Umkleidekabine", "el probador", "Die Umkleidekabine ist dort hinten."],
        ["eng", "ajustado, estrecho", "Die Hose ist mir zu eng."],
        ["bequem", "cómodo", "Diese Schuhe sind sehr bequem."],
    ],
    "items": [
        # parte 0 — el adjetivo tras der, die, das
        ch(0, "Elegí la terminación.", "Der rot___ Rock ist schön.", "-e", ["-e", "-en", "-er"], "Nominativo masculino tras *der*: *-e*."),
        ch(0, "Elegí la terminación.", "Ich kaufe den grün___ Pullover.", "-en", ["-en", "-e", "-es"], "Acusativo masculino: *den … -en*."),
        ch(0, "Elegí la terminación.", "Das weiß___ Hemd ist zu klein.", "-e", ["-e", "-es", "-en"], "Nominativo neutro tras *das*: *-e*."),
        ch(0, "Elegí la terminación.", "Ich nehme die schwarz___ Hose.", "-e", ["-e", "-en", "-er"], "Acusativo femenino: *-e*, igual que el nominativo."),
        ch(0, "Elegí la terminación.", "Die neu___ Schuhe sind bequem.", "-en", ["-en", "-e", "-er"], "Plural: siempre *-en*."),
        ch(0, "Elegí la terminación.", "Sie geht mit der rot___ Jacke.", "-en", ["-en", "-e", "-er"], "Dativo (*mit der*): siempre *-en*."),
        ch(0, "Elegí la oración correcta.", "(El vestido azul es caro.)", "Das blaue Kleid ist teuer.", ["Das blaue Kleid ist teuer.", "Das Kleid blaue ist teuer.", "Das blaues Kleid ist teuer."], "El adjetivo va antes del sustantivo y, tras *das*, termina en *-e*."),
        cz(0, "Escribí *alt* con su terminación.", "Der ___ Mantel ist noch warm.", "alte", note="Nominativo masculino tras *der*: *-e*."),
        cz(0, "Escribí *neu* con su terminación.", "Ich trage heute den ___ Mantel.", "neuen", note="Acusativo masculino: *den neuen*."),
        cz(0, "Escribí *klein* con su terminación.", "Das ___ T-Shirt kostet zehn Euro.", "kleine", note="Nominativo neutro tras *das*: *-e*."),
        cz(0, "Escribí *grau* con su terminación.", "Ich probiere die ___ Bluse an.", "graue", note="Acusativo femenino: *-e*."),
        cz(0, "Escribí *schwarz* con su terminación.", "Sie kommt mit dem ___ Rock.", "schwarzen", note="Dativo: *-en*."),
        cz(0, "Escribí *teuer* con su terminación.", "Die ___ Schuhe gefallen mir.", "teuren", note="Plural: *-en*; y *teuer* pierde la *e*: *teuren*."),
        tr(0, "La campera verde es linda.", "Die grüne Jacke ist schön.", ["Die grüne Jacke ist schön.", "Die grüne Jacke ist hübsch."], "Nominativo femenino: *die grüne*."),
        tr(0, "Compro el pulóver gris.", "Ich kaufe den grauen Pullover.", ["Ich kaufe den grauen Pullover.", "Ich nehme den grauen Pullover.", "Ich kaufe mir den grauen Pullover."], "Acusativo masculino: *den grauen*."),
        tr(0, "Los zapatos negros son caros.", "Die schwarzen Schuhe sind teuer.", note="Plural: *die schwarzen*; *teuer* después del verbo no cambia."),
        # parte 1 — dieser y welcher
        ch(1, "Elegí la forma.", "___ Pullover gefällt dir?", "Welcher", ["Welcher", "Welche", "Welches"], "*der Pullover*, sujeto: *welcher*."),
        ch(1, "Elegí la forma.", "___ Kleid ist zu teuer.", "Dieses", ["Dieses", "Dieser", "Diesen"], "*das Kleid*: *dieses*, como *das*."),
        ch(1, "Elegí la forma.", "Ich nehme ___ Rock.", "diesen", ["diesen", "dieser", "diesem"], "Acusativo masculino: *diesen*, como *den*."),
        ch(1, "Elegí la forma.", "In ___ Geschäft hast du das gekauft?", "welchem", ["welchem", "welchen", "welches"], "*in* + dativo (dónde), *das Geschäft*: *welchem*."),
        ch(1, "Elegí la respuesta.", "Welchen Mantel nimmst du?", "Den langen.", ["Den langen.", "Der lange.", "Den lange."], "Acusativo masculino: *den langen*."),
        ch(1, "Elegí la respuesta.", "Welche Hose gefällt dir?", "Die blaue.", ["Die blaue.", "Die blauen.", "Den blauen."], "Sujeto femenino singular: *die blaue*."),
        li(1, "welche", ["welche", "welcher", "Wäsche"], "*welche* termina en *e*; *welcher*, en *er*. *die Wäsche* es la ropa para lavar."),
        cz(1, "Escribí *dieser* en la forma correcta.", "___ Jacke ist zu klein.", "Diese", note="*die Jacke* → *diese*."),
        cz(1, "Escribí *dieser* en la forma correcta.", "Ich kaufe ___ Schuhe.", "diese", note="Plural acusativo: *diese*."),
        cz(1, "Escribí *dieser* en la forma correcta.", "Was kostet ___ Hemd?", "dieses", note="*das Hemd* → *dieses*."),
        cz(1, "Escribí *welcher* en la forma correcta.", "___ Größe haben Sie?", "Welche", note="*die Größe* → *welche*."),
        cz(1, "Escribí *welcher* en la forma correcta.", "Mit ___ Bus fährst du?", "welchem", note="*mit* + dativo, *der Bus*: *welchem*."),
        cz(1, "Escribí *weiß* con su terminación.", "Welches Hemd? – Das ___.", "weiße", ["weiße", "weisse"], "Neutro tras *das*: *das weiße*."),
        tr(1, "¿Qué campera te gusta?", "Welche Jacke gefällt dir?", note="*die Jacke* → *welche*; *gefallen* + dativo."),
        tr(1, "Me llevo este vestido.", "Ich nehme dieses Kleid.", ["Ich nehme dieses Kleid.", "Ich kaufe dieses Kleid."], "*das Kleid* → *dieses*."),
        ty(1, "Respondé: la roja.", "Welchen Rock kaufst du?", "Den roten.", ["Den roten.", "Den roten Rock.", "Ich kaufe den roten.", "Ich kaufe den roten Rock."], "*der Rock* en acusativo: *den roten*."),
        # parte 1 — welcher o was für ein
        ch(1, "Elegí la pregunta.", "Hier sind zwei Hemden. ___ gefällt dir besser?", "Welches", ["Welches", "Was für eins", "Welcher"], "Elegís entre dos concretos → *welcher*; *das Hemd* → *welches*."),
        cz(1, "Escribí la forma de *ein*.", "Was für ___ Mantel suchen Sie? – Einen Wintermantel.", "einen", note="*Was für ein…?* = ¿qué tipo de…? *ein* toma el caso del verbo (*suchen* + acusativo → *einen*); el *für* de esta pregunta no cambia nada."),
        tr(1, "¿Qué tipo de campera buscás?", "Was für eine Jacke suchst du?", ["Was für eine Jacke suchst du?", "Was für eine Jacke suchen Sie?"], "«qué tipo de» = *Was für ein…?*; *welche Jacke* sería «cuál de estas»."),
        # parte 1 — der, die, das como pronombre
        cz(1, "Escribí el pronombre (der, den, dem…).", "Wie findest du den Rock? – ___ finde ich zu kurz.", "Den", note="*der Rock* es el objeto de *finden* → *den*, adelante y sin sustantivo."),
        cz(1, "Escribí el pronombre (der, die, das…).", "Die Schuhe? ___ sind super!", "Die", note="Plural sujeto: *die*. Reemplaza a *sie* en la charla."),
        cz(1, "Escribí la palabra corta que reemplaza al nombre (der, die, das…, en dativo).", "Die Kollegen? Mit ___ arbeite ich gern.", "denen", note="Dativo plural del pronombre: *denen* (no *den*, que es el artículo)."),
        ch(1, "Elegí el pronombre.", "Kennst du Lisa? – Ja, ___ kenne ich gut.", "die", ["die", "der", "den"], "Lisa es el objeto (acusativo femenino): *die*, igual que el artículo."),
        ch(1, "Encontrá el error.", "¿Qué oración tiene un error?", "Den ich kenne nicht.", ["Den ich kenne nicht.", "Den kenne ich nicht.", "Ich kenne den nicht."], "Con el pronombre adelante, el verbo sigue segundo: *Den kenne ich nicht*."),
        tr(1, "¿La campera? Me la llevo.", "Die Jacke? Die nehme ich.", ["Die Jacke? Die nehme ich.", "Die Jacke? Ich nehme sie.", "Die Jacke? Die kaufe ich.", "Die Jacke? Ich kaufe sie."], "En la charla, *die* adelante (= «esa»); *ich nehme sie* también vale. Sin «me»: *nehmen* no es reflexivo."),
        # parte 2 — en el negocio
        ch(2, "¿Cómo se dice?", "«la pollera»", "der Rock", ["der Rock", "die Rock", "das Rock"], "*der Rock*: masculino."),
        ch(2, "¿Cómo se dice?", "«la camisa»", "das Hemd", ["das Hemd", "die Hemd", "der Hemd"], "*das Hemd*: neutro."),
        ch(2, "Elegí.", "Die Hose ist mir ___ eng. Haben Sie Größe 40?", "zu", ["zu", "zu viel", "genug"], "Problema de talle: *zu* (demasiado)."),
        ch(2, "Elegí.", "Kann ich die Jacke ___?", "anprobieren", ["anprobieren", "probieren an", "anprobiere"], "Con *kann*, el infinitivo va entero al final."),
        ch(2, "Elegí el verbo.", "Größe 38 ist zu klein. Die Hose ___ mir nicht.", "passt", ["passt", "gefällt", "bleibt"], "Talle: *passen* + dativo."),
        ch(2, "Elegí el pronombre.", "Kann ich ___ helfen? (a usted)", "Ihnen", ["Ihnen", "Sie", "Ihr"], "*helfen* + dativo: *Ihnen*."),
        cz(2, "Escribí la parte separable.", "Ich probiere den Rock ___.", "an", note="*anprobieren*: *an* va al final."),
        cz(2, "Escribí la palabra que falta.", "Welche ___ haben Sie? – 42.", "Größe", ["Größe", "Groesse"], "*die Größe* = el talle. " + MAY),
        cz(2, "Escribí *rot* con su terminación.", "Ich nehme den ___ Pullover.", "roten", note="Acusativo masculino: *den roten*."),
        cz(2, "Escribí la forma de *tragen* (llevar puesto; cambia la vocal como *fahren*).","Er ___ heute die blaue Jacke.", "trägt", note="*tragen* cambia *a → ä*: *er trägt*."),
        cz(2, "Escribí la forma de *gefallen*.", "Die grünen Schuhe ___ mir.", "gefallen", note="Sujeto plural: *gefallen*."),
        cz(2, "Escribí *eng* con su terminación.", "Die ___ Hose passt mir nicht.", "enge", note="Nominativo femenino tras *die*: *-e*."),
        tr(2, "¿Me puedo probar el vestido?", "Kann ich das Kleid anprobieren?", ["Kann ich das Kleid anprobieren?", "Darf ich das Kleid anprobieren?"], "*anprobieren* entero al final, tras el modal."),
        tr(2, "El pantalón es demasiado caro.", "Die Hose ist zu teuer.", note="*zu* = demasiado; *die Hose* es singular."),
        tr(2, "Me llevo la camisa blanca.", "Ich nehme das weiße Hemd.", ["Ich nehme das weiße Hemd.", "Ich kaufe das weiße Hemd.", "Ich nehme das weisse Hemd.", "Ich kaufe das weisse Hemd.", "Das weiße Hemd nehme ich."], "*das Hemd* es neutro: *das weiße*."),
        ty(2, "Escribí en alemán, con artículo.", "«el probador»", "die Umkleidekabine", ["die Umkleidekabine", "die Kabine"], MAY),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Ich nehme den blaue Pullover.", "blaue", "blauen", "terminación", "Después de *den* (acusativo masculino) el adjetivo va con *-en*: *den blauen Pullover*. La *-e* sola queda para el nominativo (*der blaue*) y para *die/das* en acusativo."),
        fx(0, "Mit der rote Jacke gehe ich ins Konzert.", "rote", "roten", "terminación", "Ese *der* no es nominativo: es dativo femenino, por *mit*. En dativo, después del artículo, el adjetivo va siempre con *-en*: *mit der roten Jacke*."),
        fx(1, "Welcher Hose gefällt dir?", "Welcher", "Welche", "género", "«El pantalón» es masculino en castellano, pero *die Hose* es femenino: *Welche Hose?* *welcher/welche/welches* llevan las mismas terminaciones que *der/die/das*."),
        # dictado
        di(0, "Ich probiere den grünen Rock an.", note="*den grünen*: acusativo masculino, las dos palabras terminan en *-n*. Si te sonó «de grüne», escuchalo más lento."),
        di(2, "Das weiße Hemd gefällt mir nicht.", ["Das weisse Hemd gefällt mir nicht."], "*das weiße Hemd* es el sujeto (nominativo neutro): adjetivo en *-e*. Ojo: *das Hemd* es neutro aunque «la camisa» sea femenino."),
        # repaso intercalado
        cz(2, "Escribí el artículo definido (el, la, los).", "Die Jacke hängt schon in ___ Schrank.", "dem", note="Repaso (semana 14): *hängen* acá es un estado: ¿dónde? → dativo masculino, *in dem Schrank* (*im Schrank*)."),
        cz(2, "Escribí el artículo definido (el, la, los).", "Leg den Pullover bitte auf ___ Bett!", "das", note="Repaso (semana 14): *legen* es una acción: ¿adónde? → acusativo neutro, *auf das Bett* (o *aufs Bett*)."),
        tr(2, "Le regalo una blusa a mi hermana.", "Ich schenke meiner Schwester eine Bluse.", ["Meiner Schwester schenke ich eine Bluse."], "Repaso (semana 13): quien recibe va en dativo (*meiner Schwester*) y lo que se regala en acusativo (*eine Bluse*). Sin «le» ni «a»: el caso ya lo dice."),
        tr(2, "Ayer me probé una campera.", "Ich habe gestern eine Jacke anprobiert.", ["Gestern habe ich eine Jacke anprobiert.", "Gestern probierte ich eine Jacke an.", "Ich probierte gestern eine Jacke an."], "Repaso (semana 11): *anprobieren* termina en *-ieren*, así que el participio va sin *ge-*: *anprobiert* (no «angeprobiert»). Va con *haben*, y el «me» no se traduce."),
        # producción
        ty(2, "Escribí dos oraciones en el negocio: preguntá si te podés probar el pantalón negro y decí que la campera azul es demasiado chica.", "(En el negocio de ropa)", "Kann ich die schwarze Hose anprobieren? Die blaue Jacke ist zu klein.",
           [a + " " + b for a in ("Kann ich die schwarze Hose anprobieren?", "Darf ich die schwarze Hose anprobieren?", "Kann ich die schwarze Hose mal anprobieren?", "Darf ich die schwarze Hose mal anprobieren?", "Kann ich bitte die schwarze Hose anprobieren?", "Darf ich bitte die schwarze Hose anprobieren?")
            for b in ("Die blaue Jacke ist zu klein.", "Die blaue Jacke ist mir zu klein.", "Die blaue Jacke ist leider zu klein.")],
           "*die Hose* y *die Jacke* son femeninos: con *die*, en nominativo o acusativo, el adjetivo va en *-e* (*die schwarze Hose, die blaue Jacke*). Con *kann/darf*, *anprobieren* va al final."),
        # lo que la lección explicaba y casi no se practicaba
        bl(0, ch(0, "Elegí la forma correcta.", "Der Pullover ist ___.", "blau", ["blau", "blaue", "blauen"], "Después de *ist*, sin terminación.")),
        bl(0, ch(0, "Elegí la forma correcta.", "Der ___ Pullover ist teuer.", "blaue", ["blaue", "blau", "blauen"], "Pegado a la cosa, lleva terminación: *der blaue*.")),
        bl(0, cz(0, "Completá.", "Die Schuhe sind ___, aber die Hose ist blau. (negros)", "schwarz", note="Después de *sind* no cambia, ni en plural.")),
        bl(0, fx(0, "Die Jacke ist sehr teure.", "teure", "teuer", "adjetivo", "Suelto, después de *ist*, el adjetivo no lleva nada: *teuer*.")),
    ],
}
