# -*- coding: utf-8 -*-
"""Semana 24 — Der Mann, der… (B1): oraciones de relativo (nominativo, acusativo, dativo, con preposición, wo y was)."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401

WEEK = {
    "week": 24,
    "title": "Der Mann, der…",
    "level": "B1",
    "focus": "Nuestro «que» se convierte en *der, die, das, den, dem, denen*: el pronombre relativo toma el género del sustantivo y el caso de su función en la relativa.",
    "fare": "Describir personas y objetos, decir cuál es cuál y definir una palabra que no sabés con una frase.",
    "tema": "Pronombres relativos en nominativo, acusativo y dativo, relativas con preposición, wo y was, describir y definir",
    "keys": [
        "La relativa da información sobre un sustantivo: *der Mann, **der** dort steht*. Va entre comas y con el verbo al final.",
        "Género y número: los del sustantivo. Caso: el de su papel **dentro** de la relativa.",
        "Acusativo masculino: *den*; dativo: *dem, der, dem* y, en plural, *denen*.",
        "Con preposición, la preposición va adelante: *die Stadt, **in der** ich wohne*.",
        "*wo* para lugares; *was* después de *alles, etwas, nichts, das* y de toda una oración.",
        "Para definir: *Ein X ist ein Gegenstand, mit dem man…* / *jemand, der…*",
    ],
    "lesson": {
        "intro": "En castellano todo es «que»: el hombre que vive acá, el libro que leo, la amiga a la que ayudé. En alemán ese «que» cambia de forma según el sustantivo y según lo que hace en la oración. Parece mucho, pero las formas son casi las del artículo que ya conocés.",
        "parts": [
            {"h": "der, den, das: nominativo y acusativo", "blocks": [0, 1, 2]},
            {"h": "Dativo y relativas con preposición", "blocks": [3, 4]},
            {"h": "wo, was y definir", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "der Mann, der…: el relativo sujeto",
                "r": "Nuestro «que» de «el hombre que vive acá» copia el artículo: ***der** Mann, **der** hier wohnt*; ***die** Frau, **die** hier wohnt*; ***das** Kind, **das** hier wohnt*. El verbo va al final.",
                "p": ["En las consignas esta parte se llama *relativa*, y la palabrita que la abre, *relativo*."],
                "table": {"head": ["Sustantivo", "Relativa"], "rows": [
                    ["der Mann", "der Mann, der nebenan wohnt"],
                    ["die Kollegin", "die Kollegin, die fünf Sprachen spricht"],
                    ["das Gerät", "das Gerät, das den Kaffee macht"],
                    ["die Leute", "die Leute, die dort sitzen"],
                ]},
                "ex": [
                    ["Das ist der Mann, *der* nebenan *wohnt*.", "Ese es el hombre que vive al lado."],
                    ["Ich habe eine Kollegin, *die* fünf Sprachen *spricht*.", "Tengo una compañera que habla cinco idiomas."],
                    ["Kennst du die Leute, *die* dort *sitzen*?", "¿Conocés a la gente que está sentada ahí?"],
                ],
                "warn": "*Das* con una *s* es este «que». *Dass*, con dos, es el de «creo que».",
                "q": [
                    q("Completá: *Das ist die Frau, ___ im dritten Stock wohnt.*", "die", ["die", "der", "das"],
                      why="El relativo copia el género de *die Frau*, y ahí es el sujeto de *wohnt*: *die*."),
                    q("Completá: *Wo ist das Kind, ___ so laut singt?*", "das", ["das", "dass", "der"],
                      why="*das Kind* es neutro, y el relativo es *das*, con una *s*. *dass* une otra cosa: *ich weiß, dass…*"),
                ],
            },
            {
                "h": "den, die, das: el relativo objeto",
                "r": "Mirá qué hace esa persona o cosa en la segunda parte. Si hace algo, *der*: *der Mann, **der** mich kennt*, que me conoce. Si se lo hacen, *den*: *der Mann, **den** ich kenne*, que yo conozco.",
                "p": ["Cambia solo el masculino, como siempre. Para estar seguro, armá la segunda parte suelta: *ich kenne **den** Mann*. Ese *den* es el que va."],
                "table": {"head": ["Sustantivo", "Nominativo (sujeto)", "Acusativo (objeto)"], "rows": [
                    ["der Film", "der Film, der heute läuft", "der Film, den ich sehe"],
                    ["die Serie", "die Serie, die alle lieben", "die Serie, die ich schaue"],
                    ["das Buch", "das Buch, das hier liegt", "das Buch, das ich lese"],
                    ["die Schuhe", "die Schuhe, die mir passen", "die Schuhe, die ich trage"],
                ]},
                "ex": [
                    ["Der Pullover, *den* du *trägst*, ist schön.", "El pulóver que tenés puesto es lindo."],
                    ["Das ist der Kollege, *den* ich gestern *getroffen habe*.", "Ese es el compañero con el que me crucé ayer."],
                    ["Die Wohnung, *die* wir *suchen*, muss hell sein.", "El departamento que buscamos tiene que ser luminoso."],
                ],
                "q": [
                    q("Completá: *Der Film, ___ wir gestern gesehen haben, war super.*", "den", ["den", "der", "dem"],
                      why="*wir* es el sujeto, y la película, lo que vimos: objeto masculino, *den*."),
                    q("Completá: *Wie heißt der Kuchen, ___ du gebacken hast?*", "den", ["den", "der", "das"],
                      why="El que horneó sos vos, *du*; la torta es el objeto, y *der Kuchen* es masculino: *den*."),
                ],
            },
            {
                "h": "El verbo al final y las comas",
                "r": "La parte con «que» va siempre entre comas y termina en su verbo: *der Mann, der nebenan **wohnt**, ist nett*. Si hay dos verbos, cierra el que cambia con la persona: *das Buch, das ich kaufen **will***.",
                "p": ["Nosotros decimos «un departamento que **cueste** poco», con otra forma del verbo. En alemán va el presente: *eine Wohnung, die wenig **kostet***."],
                "ex": [
                    ["Das ist die App, *die* ich jeden Tag *benutze*.", "Esa es la app que uso todos los días."],
                    ["Ich suche eine Wohnung, *die* nicht so viel *kostet*.", "Busco un departamento que no cueste tanto."],
                    ["Das ist der Zug, *der* um sieben Uhr *abfährt*.", "Ese es el tren que sale a las siete."],
                    ["Hier ist das Rezept, *das* du *haben wolltest*.", "Acá está la receta que querías."],
                ],
                "q": [
                    q("¿Qué orden es correcto?", "Das ist die Frau, die gestern angerufen hat.", ["Das ist die Frau, die gestern angerufen hat.", "Das ist die Frau, die hat gestern angerufen.", "Das ist die Frau, die gestern hat angerufen."],
                      why="En la relativa el verbo conjugado cierra: primero el participio y último *hat*."),
                    q("Completá: *Ich kaufe das Handy, ___.*", "das mir gefällt", ["das mir gefällt", "das gefällt mir", "der mir gefällt"],
                      why="*das Handy* da *das*, y en la relativa el verbo va al final: *das mir gefällt*."),
                ],
            },
            {
                "h": "dem, der, dem, denen: el relativo en dativo",
                "r": "Si el verbo de la segunda parte lleva dativo, como *helfen* o *gefallen*, «que» también: *der Mann, **dem** ich helfe*, al que ayudo; *die Frau, **der** ich helfe*, a la que ayudo.",
                "table": {"head": ["Caso", "Masculino", "Femenino", "Neutro", "Plural"], "rows": [
                    ["Nominativo", "der", "die", "das", "die"],
                    ["Acusativo", "den", "die", "das", "die"],
                    ["Dativo", "dem", "der", "dem", "denen"],
                ]},
                "ex": [
                    ["Das ist der Nachbar, *dem* ich beim Umzug geholfen habe.", "Ese es el vecino al que ayudé con la mudanza."],
                    ["Die Frau, *der* das Auto gehört, wohnt im ersten Stock.", "La mujer de quien es el auto vive en el primer piso."],
                    ["Das Kind, *dem* ich das Buch geschenkt habe, liest viel.", "El nene al que le regalé el libro lee mucho."],
                    ["Das sind die Freunde, *denen* ich vertraue.", "Esos son los amigos en los que confío."],
                ],
                "warn": "Con varios es *denen*, y no *den*: *die Leute, **denen** ich helfe*.",
                "more": ["Existe también un genitivo relativo (*dessen, deren*: «cuyo, cuya»): *der Mann, dessen Auto…*. Lo vas a ver en la semana 26, junto con el genitivo."],
                "q": [
                    q("Completá: *Das ist die Kollegin, ___ ich oft helfe.*", "der", ["der", "die", "den"],
                      why="*helfen* pide dativo, y ella es femenina: *der*. *die* sería sujeto u objeto directo."),
                    q("Completá: *Die Kinder, ___ wir Geschenke kaufen, sind meine Neffen.*", "denen", ["denen", "den", "die"],
                      why="A los chicos les compramos algo: dativo plural, que en el relativo es *denen*, no *den*."),
                ],
            },
            {
                "h": "Con preposición: in der, mit dem, auf den",
                "r": "Igual que en «la ciudad **en la que** vivo», la palabrita va adelante: *die Stadt, **in der** ich wohne*; *der Freund, **mit dem** ich reise*. Ella decide el caso.",
                "p": ["Con los verbos de la semana 22 funciona igual: *warten auf*, *der Bus, **auf den** ich warte*."],
                "ex": [
                    ["Das ist die Stadt, *in der* ich geboren bin.", "Esa es la ciudad en la que nací."],
                    ["Der Freund, *mit dem* ich nach Chile gereist bin, heißt Max.", "El amigo con el que viajé a Chile se llama Max."],
                    ["Das ist das Thema, *über das* wir gestern gesprochen haben.", "Ese es el tema del que hablamos ayer."],
                    ["Die Kollegen, *mit denen* ich arbeite, sind sehr nett.", "Los compañeros con los que trabajo son muy amables."],
                    ["Das ist der Bus, *auf den* ich warte.", "Ese es el colectivo que estoy esperando."],
                ],
                "warn": "Al hablar decimos «la chica que salí con ella». En alemán eso no se puede: la palabrita va siempre adelante.",
                "more": ["El relativo **nunca se junta** con la preposición: *das Haus, **in dem** ich wohne* (no «im ich wohne»). Tampoco se junta cuando *dem* señala («en ese, en esa»): *In **dem** Haus wohnt Anna* = en esa casa; *im Haus* = en la casa."],
                "q": [
                    q("Completá: *Das ist der Freund, mit ___ ich in Urlaub fahre.*", "dem", ["dem", "den", "der"],
                      why="*mit* pide dativo, y *der Freund* es masculino: *mit dem*."),
                    q("Completá: *Das ist die Firma, für ___ ich arbeite.*", "die", ["die", "der", "denen"],
                      why="*für* pide acusativo, y *die Firma* es femenina: *für die*. *der* sería dativo."),
                ],
            },
            {
                "h": "wo para lugares",
                "r": "Para un lugar alcanza con *wo*: *die Stadt, **wo** ich wohne* dice lo mismo que *die Stadt, **in der** ich wohne*. Con el nombre de una ciudad, siempre *wo*: *Berlin, **wo** ich wohne*.",
                "ex": [
                    ["Berlin ist die Stadt, *wo* ich studiert habe.", "Berlín es la ciudad donde estudié."],
                    ["Das ist das Café, *wo* wir uns kennengelernt haben.", "Ese es el café donde nos conocimos."],
                    ["Ich fahre nach Salzburg, *wo* meine Tante wohnt.", "Voy a Salzburgo, donde vive mi tía."],
                    ["Wir fahren nach Hamburg, *woher* mein Opa kommt.", "Vamos a Hamburgo, de donde es mi abuelo."],
                ],
                "warn": "Es solo para lugares. Con una persona, *der Mann, **der** dort steht*.",
                "q": [
                    q("Completá: *Wien ist die Stadt, ___ ich am liebsten lebe.*", "wo", ["wo", "was", "die"],
                      why="Vivo **en** la ciudad: *wo*, o *in der*. *die* sola sería la ciudad que hace algo o que veo."),
                    q("Completá: *Das ist das Hotel, ___ wir gewohnt haben.*", "in dem", ["in dem", "in das", "das"],
                      why="Nos alojamos ahí: dónde, dativo, *in dem*. *in das* sería entrando, y *das* solo no dice «en»."),
                ],
            },
            {
                "h": "was: alles, was…",
                "r": "Detrás de *alles*, *etwas* y *nichts*, «que» es *was*: ***alles, was** ich habe*, todo lo que tengo.",
                "p": ["También va *was* para lo que pasó entero, como nuestro «lo que»: *er hat bestanden, **was** alle überrascht hat*, aprobó, lo que sorprendió a todos."],
                "table": {"head": ["Antecedente", "Ejemplo", "Castellano"], "rows": [
                    ["alles", "Das ist alles, was ich weiß.", "Es todo lo que sé."],
                    ["etwas", "Gibt es etwas, was du nicht isst?", "¿Hay algo que no comas?"],
                    ["nichts", "Es gibt nichts, was er nicht kann.", "No hay nada que él no sepa hacer."],
                    ["das", "Das, was du sagst, stimmt nicht.", "Lo que decís no es cierto."],
                    ["superlativo", "Das ist das Beste, was du machen kannst.", "Es lo mejor que podés hacer."],
                    ["toda la oración", "Er kommt immer zu spät, was mich ärgert.", "Siempre llega tarde, lo que me da bronca."],
                ]},
                "warn": "Con una cosa que tiene nombre va *das*: *das Buch, **das** ich lese*.",
                "q": [
                    q("Completá: *Das ist alles, ___ ich habe.*", "was", ["was", "das", "dass"],
                      why="Después de *alles* el relativo es *was*. *das* es para una cosa con nombre: *das Buch, das…*"),
                    q("Completá: *Er hat die Prüfung bestanden, ___ alle überrascht hat.*", "was", ["was", "das", "der"],
                      why="Lo que sorprendió no es el examen: es todo lo anterior. Para una oración entera, *was*."),
                ],
            },
            {
                "h": "Definir con una relativa",
                "r": "Si no sabés una palabra, explicala. Una persona, *jemand, **der**…* Una cosa, *ein Gerät, **mit dem** man…* Un lugar, *ein Ort, **wo**…* Y si no sabés ni qué es, *etwas, **was**…*",
                "ex": [
                    ["Ein Dosenöffner ist ein Gerät, *mit dem man* Dosen öffnet.", "Un abrelatas es un aparato con el que se abren latas."],
                    ["Eine Schere ist ein Gegenstand, *mit dem man* Papier schneidet.", "Una tijera es un objeto con el que se corta papel."],
                    ["Ein Bäcker ist jemand, *der* Brot backt.", "Un panadero es alguien que hace pan."],
                    ["Eine Bibliothek ist ein Ort, *wo* man Bücher ausleihen kann.", "Una biblioteca es un lugar donde se pueden pedir libros prestados."],
                    ["Ein Optimist ist ein Mensch, *der* immer das Positive sieht.", "Un optimista es una persona que siempre ve lo positivo."],
                ],
                "q": [
                    q("Completá: *Ein Lehrer ist jemand, ___ unterrichtet.*", "der", ["der", "den", "was"],
                      why="*jemand* cuenta como masculino, y es el que enseña: *der*. *den* sería el objeto."),
                    q("Completá: *Ein Werkzeug ist ein Gegenstand, mit ___ man arbeitet.*", "dem", ["dem", "den", "das"],
                      why="*mit* pide dativo, y *der Gegenstand* es masculino: *mit dem*."),
                ],
            },
            {
             "h": "Quedar: bleiben, übrig bleiben, sich verabreden",
             "r": "«Quedar» son varios verbos. Seguir en un lugar, *bleiben*: *ich **bleibe** zu Hause*. Sobrar, *übrig bleiben*. Arreglar un encuentro, *sich verabreden*.",
             "p": ["Si la ropa te queda linda, *sie **steht** dir*. Y si un lugar queda lejos, *es **liegt** weit weg*."],
             "table": {
              "head": [
               "Castellano",
               "Alemán",
               "Ejemplo"
              ],
              "rows": [
               [
                "quedarse",
                "bleiben",
                "Bleib hier!"
               ],
               [
                "quedar, sobrar",
                "übrig bleiben",
                "Ist noch Suppe übrig geblieben?"
               ],
               [
                "quedar con alguien",
                "sich verabreden mit",
                "Ich bin mit Anna verabredet."
               ],
               [
                "quedar lindo",
                "jemandem stehen",
                "Das Kleid steht dir."
               ],
               [
                "quedar en un lugar",
                "liegen",
                "Bonn liegt am Rhein."
               ]
              ]
             },
             "ex": [
              [
               "Gestern bin ich zu Hause *geblieben*.",
               "Ayer me quedé en casa."
              ],
              [
               "Vom Essen ist nichts *übrig geblieben*.",
               "De la comida no quedó nada."
              ],
              [
               "Wir haben uns für acht Uhr *verabredet*.",
               "Quedamos a las ocho."
              ],
              [
               "Wo *liegt* das Hotel?",
               "¿Dónde queda el hotel?"
              ]
             ],
             "warn": "*bleiben* no lleva «se»: *Ich bleibe hier*, nunca *Ich bleibe **mich***. Y en pasado va con *sein*: *ich **bin** geblieben*.",
             "q": [
              {
               "prompt": "«Quedó torta de ayer.»",
               "answer": "Es ist Kuchen übrig geblieben.",
               "options": [
                "Es ist Kuchen übrig geblieben.",
                "Der Kuchen steht uns.",
                "Wir haben uns mit dem Kuchen verabredet."
               ],
               "why": "Sobró: *übrig bleiben*."
              },
              {
               "prompt": "«Quedé con Paul a las seis.»",
               "answer": "Ich bin um sechs mit Paul verabredet.",
               "options": [
                "Ich bin um sechs mit Paul verabredet.",
                "Ich bin um sechs mit Paul übrig.",
                "Ich liege um sechs mit Paul."
               ],
               "why": "Arreglaron un encuentro: *verabredet sein*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["das Gerät", "el aparato", "Das ist ein Gerät, mit dem man Kaffee macht."],
        ["der Gegenstand", "el objeto", "Auf dem Tisch liegt ein Gegenstand, den ich nicht kenne."],
        ["das Werkzeug", "la herramienta", "Der Hammer ist ein Werkzeug, das jeder zu Hause braucht."],
        ["die Schere", "la tijera", "Hast du eine Schere, die gut schneidet?"],
        ["der Dosenöffner", "el abrelatas", "Ohne Dosenöffner kann ich die Dose nicht öffnen."],
        ["die Eigenschaft", "la característica, la cualidad", "Geduld ist eine Eigenschaft, die ich bewundere."],
        ["der Begriff", "el término, el concepto", "Kannst du mir diesen Begriff erklären?"],
        ["der Ausdruck", "la expresión", "Diesen Ausdruck habe ich noch nie gehört."],
        ["beschreiben", "describir", "Beschreib mir den Mann, den du gesehen hast."],
        ["der Erfinder", "el inventor", "Gutenberg ist der Erfinder, dem wir den Buchdruck verdanken."],
        ["jemand", "alguien", "Ein Koch ist jemand, der beruflich kocht."],
        ["zuverlässig", "confiable, responsable", "Ich suche einen Kollegen, der zuverlässig ist."],
        ["hilfsbereit", "servicial, dispuesto a ayudar", "Meine Nachbarin ist sehr hilfsbereit."],
        ["ehrlich", "sincero, honesto", "Er ist ein Mensch, der immer ehrlich ist."],
        ["ungeduldig", "impaciente", "Sei nicht so ungeduldig!"],
        ["der Charakter", "el carácter", "Sie hat einen starken Charakter."],
    ],
    "items": [
        # parte 0 — nominativo y acusativo
        ch(0, "Elegí el relativo.", "Das ist der Mann, ___ neben mir wohnt.", "der", ["der", "den", "dem"], "*der Mann* es sujeto de *wohnt*: nominativo *der*."),
        ch(0, "Elegí el relativo.", "Ich habe eine Freundin, ___ in Hamburg studiert.", "die", ["die", "der", "das"], "Femenino, sujeto: *die*."),
        ch(0, "Elegí el relativo.", "Das Auto, ___ dort steht, gehört meinem Vater.", "das", ["das", "dass", "der"], "Neutro, sujeto: *das* (con una s; *dass* es la conjunción)."),
        ch(0, "Elegí el relativo.", "Die Leute, ___ hier arbeiten, sind nett.", "die", ["die", "denen", "der"], "Plural, sujeto: *die*."),
        ch(0, "Elegí el relativo.", "Der Film, ___ ich gesehen habe, war langweilig.", "den", ["den", "der", "dem"], "*Ich habe den Film gesehen*: objeto → *den*."),
        ch(0, "Elegí el relativo.", "Wie findest du die Jacke, ___ ich gekauft habe?", "die", ["die", "den", "der"], "Femenino en acusativo: *die*, igual que en nominativo."),
        ch(0, "Elegí el orden correcto.", "(Es el compañero que viene todos los días en bici.)", "Das ist der Kollege, der jeden Tag mit dem Fahrrad kommt.", ["Das ist der Kollege, der jeden Tag mit dem Fahrrad kommt.", "Das ist der Kollege, der kommt jeden Tag mit dem Fahrrad.", "Das ist der Kollege, den jeden Tag mit dem Fahrrad kommt."], "Relativo sujeto *der* y verbo al final."),
        cz(0, "Escribí el relativo.", "Wo ist der Schlüssel, ___ auf dem Tisch lag?", "der", note="*der Schlüssel* es sujeto de *lag*: *der*."),
        cz(0, "Escribí el relativo.", "Das ist der Roman, ___ ich gerade lese.", "den", note="*Ich lese den Roman*: acusativo *den*."),
        cz(0, "Escribí el relativo.", "Das Kind, ___ dort spielt, ist mein Neffe.", "das", note="Neutro, sujeto: *das*."),
        cz(0, "Escribí el relativo.", "Ich suche eine Wohnung, ___ einen Balkon hat.", "die", note="*die Wohnung* es sujeto de *hat*: *die*."),
        cz(0, "Escribí el relativo.", "Kennst du den Mann, ___ wir gestern getroffen haben?", "den", note="*Wir haben den Mann getroffen*: objeto → *den*."),
        tr(0, "Es el libro que leo.", "Das ist das Buch, das ich lese.", ["Das ist das Buch, das ich lese.", "Das ist das Buch, das ich gerade lese.", "Das ist das Buch das ich lese.", "Es ist das Buch, das ich lese.", "Es ist das Buch, das ich gerade lese."], "*das Buch, das…*: relativo neutro, verbo al final."),
        tr(0, "Tengo un hermano que vive en Mendoza.", "Ich habe einen Bruder, der in Mendoza wohnt.", ["Ich habe einen Bruder, der in Mendoza wohnt.", "Ich habe einen Bruder, der in Mendoza lebt.", "Ich habe einen Bruder der in Mendoza wohnt."], "*einen Bruder* está en acusativo en la principal, pero en la relativa es sujeto: *der*."),
        tr(0, "El café que tomo es muy fuerte.", "Der Kaffee, den ich trinke, ist sehr stark.", ["Der Kaffee, den ich trinke, ist sehr stark."], "Objeto en la relativa: *den*. Después de la coma sigue la principal: *ist*."),
        # parte 1 — dativo y preposición
        ch(1, "Elegí el relativo.", "Das ist der Nachbar, ___ ich geholfen habe.", "dem", ["dem", "den", "der"], "*helfen* + dativo: *dem*."),
        ch(1, "Elegí el relativo.", "Die Frau, ___ das Haus gehört, ist Ärztin.", "der", ["der", "die", "dem"], "*gehören* + dativo; femenino → *der*."),
        ch(1, "Elegí el relativo.", "Das sind die Kollegen, mit ___ ich arbeite.", "denen", ["denen", "den", "die"], "*mit* + dativo plural: *denen*."),
        ch(1, "Elegí el relativo.", "Das ist der Bus, auf ___ ich warte.", "den", ["den", "dem", "der"], "*warten auf* + acusativo: *auf den*."),
        ch(1, "Elegí el relativo.", "Die Stadt, in ___ ich wohne, ist sehr grün.", "der", ["der", "die", "dem"], "*in* + dativo (dónde), femenino: *in der*."),
        ch(1, "Elegí el relativo.", "Das Thema, über ___ wir sprechen, ist wichtig.", "das", ["das", "dem", "den"], "*sprechen über* + acusativo, neutro: *über das*."),
        ch(1, "Elegí el relativo.", "Wie heißt das Mädchen, ___ du die Blumen geschenkt hast?", "dem", ["dem", "das", "der"], "*das Mädchen* es neutro; *schenken* + dativo de persona → *dem*."),
        cz(1, "Escribí el relativo.", "Die Freunde, ___ ich vertraue, kann ich immer anrufen.", "denen", note="*vertrauen* + dativo plural: *denen*."),
        cz(1, "Escribí el relativo.", "Das ist die Kollegin, mit ___ ich oft Mittag esse.", "der", note="*mit* + dativo femenino: *der*."),
        cz(1, "Escribí el relativo.", "Der Stuhl, auf ___ du sitzt, ist kaputt.", "dem", note="*sitzen auf* (dónde) + dativo: *dem*."),
        cz(1, "Escribí el relativo.", "Das ist die Reise, auf ___ ich mich so freue.", "die", note="*sich freuen auf* + acusativo, femenino: *die*."),
        cz(1, "Escribí el relativo.", "Der Mann, ___ ich das Paket gegeben habe, war sehr freundlich.", "dem", note="*geben*: la persona va en dativo → *dem*."),
        tr(1, "Es el amigo con el que viajé.", "Das ist der Freund, mit dem ich gereist bin.", ["Das ist der Freund, mit dem ich gereist bin.", "Das ist der Freund, mit dem ich gefahren bin.", "Das ist der Freund mit dem ich gereist bin.", "Es ist der Freund, mit dem ich gereist bin.", "Das ist der Freund, mit dem ich verreist bin."], "*mit dem* al principio de la relativa; *reisen* hace el Perfekt con *sein*."),
        tr(1, "La empresa para la que trabajo es grande.", "Die Firma, für die ich arbeite, ist groß.", ["Die Firma, für die ich arbeite, ist groß.", "Die Firma, bei der ich arbeite, ist groß.", "Die Firma, in der ich arbeite, ist groß.", "Das Unternehmen, für das ich arbeite, ist groß."], "*für* + acusativo: *für die*."),
        ty(1, "Escribí el relativo.", "dativo plural (a los que, a quienes)", "denen", note="Dativo plural: *denen*, no *den*."),
        # parte 1 — repaso: der/die/das demostrativo (semana 15) y adjetivo
        ch(1, "¿Relativo o demostrativo?", "Kennst du Tom? – Ja, den kenne ich gut.", "demostrativo: verbo segundo, «a ese»", ["demostrativo: verbo segundo, «a ese»", "relativo: verbo al final, «al que»", "artículo: acompaña a un sustantivo"], "Mismas formas que el relativo, pero acá abre una oración principal (verbo en 2.º lugar). El relativo manda el verbo al final: *Tom, den ich gut kenne*."),
        cz(1, "Escribí el demostrativo.", "Die Nachbarn? Mit ___ rede ich nicht mehr.", "denen", note="Dativo plural, igual que el relativo: *denen*. «mit den» sin sustantivo está mal."),
        cz(1, "Escribí el relativo.", "Das ist der Kollege, ___ ich jeden Tag helfe.", "dem", note="*helfen* + dativo → *dem*. Y ojo: *der Kollege* → *dem Kollegen* si lo nombrás en dativo."),
        cz(1, "Escribí *schwarz* con su terminación.", "Das ist der Mann mit dem ___ Hut.", "schwarzen", note="Dativo tras *dem*: *-en*."),
        cz(1, "Escribí *nett* con su terminación.", "Sie ist ein sehr ___ Mensch, der allen hilft.", "netter", note="*der Mensch* nominativo con *ein*: *-er* (semana 19). Y fijate: el relativo sigue al género alemán (*der*), aunque hable de una mujer."),
        # parte 2 — wo, was, definir
        ch(2, "Elegí el relativo.", "Das ist alles, ___ ich weiß.", "was", ["was", "das", "dass"], "Después de *alles*: *was*."),
        ch(2, "Elegí el relativo.", "Mendoza ist die Stadt, ___ ich geboren bin.", "wo", ["wo", "was", "die"], "Lugar: *wo* (o *in der*)."),
        ch(2, "Elegí el relativo.", "Es gibt nichts, ___ ihn interessiert.", "was", ["was", "das", "der"], "Después de *nichts*: *was*."),
        ch(2, "Elegí el relativo.", "Er hat mich angerufen, ___ mich sehr gefreut hat.", "was", ["was", "das", "dass"], "Se refiere a toda la oración: *was* («lo que»)."),
        ch(2, "Elegí el relativo.", "Ein Bäcker ist jemand, ___ Brot backt.", "der", ["der", "was", "den"], "Persona: *jemand, der…*"),
        ch(2, "Elegí el relativo.", "Ein Dosenöffner ist ein Gerät, mit ___ man Dosen öffnet.", "dem", ["dem", "das", "was"], "*das Gerät*, con *mit* + dativo: *mit dem*."),
        ch(2, "Elegí el relativo.", "Das ist das Schönste, ___ ich je gesehen habe.", "was", ["was", "das", "wo"], "Después de un superlativo neutro: *was*."),
        cz(2, "Escribí el relativo.", "Das, ___ du sagst, ist nicht richtig.", "was", note="*das, was…* = lo que."),
        cz(2, "Escribí el relativo.", "Gibt es etwas, ___ du nicht isst?", "was", accept=["was", "das"], note="Después de *etwas*: lo más común es *was* (también se usa *das*)."),
        cz(2, "Escribí el relativo.", "Eine Bibliothek ist ein Ort, ___ man Bücher ausleihen kann.", "wo", ["wo", "an dem"], "Lugar: *wo* (o *an dem*, por *der Ort*)."),
        cz(2, "Escribí el relativo.", "Eine Schere ist ein Gegenstand, mit ___ man Papier schneidet.", "dem", note="Concuerda con *der Gegenstand*: *mit dem*."),
        cz(2, "Escribí el relativo.", "Ein Kellner ist jemand, ___ im Restaurant arbeitet.", "der", note="*jemand, der…*"),
        tr(2, "Es todo lo que tengo.", "Das ist alles, was ich habe.", ["Das ist alles, was ich habe.", "Das ist alles was ich habe.", "Es ist alles, was ich habe."], "*alles, was…*"),
        tr(2, "Un taxista es alguien que maneja un taxi.", "Ein Taxifahrer ist jemand, der Taxi fährt.", ["Ein Taxifahrer ist jemand, der Taxi fährt.", "Ein Taxifahrer ist jemand, der ein Taxi fährt.", "Ein Taxifahrer ist jemand der Taxi fährt.", "Ein Taxifahrer ist jemand der ein Taxi fährt."], "Definir personas: *jemand, der…*"),
        ty(2, "Escribí en alemán.", "«todo lo que sé»", "alles, was ich weiß", ["alles, was ich weiß", "alles was ich weiß"], "*alles, was…*, con el verbo al final."),
        li(2, "jemand", ["jemand", "niemand", "jemals"], "*jemand* = alguien; *niemand* = nadie."),
        # parte 2 — repaso: preposiciones de lugar y de tiempo (semanas 14 y 20)
        cz(2, "Escribí el posesivo.", "Am Wochenende fahre ich mit ___ Schwester nach Hamburg. (mi)", "meiner", note="*mit* + dativo femenino: *meiner*. Con *für* u *ohne* sería *meine*."),
        cz(2, "Escribí el posesivo.", "Ich habe ein Geschenk für ___ Schwester gekauft. (mi)", "meine", note="*für* + acusativo; en femenino es igual al nominativo: *meine*."),
        ch(2, "Elegí.", "Ich komme gerade ___ Zahnarzt, mir tut alles weh.", "vom", ["vom", "beim", "zum"], "De dónde (persona, médico): *von* → *vom*. *beim* = dónde; *zum* = adónde."),
        tr(2, "Mañana voy a lo de mis viejos.", "Morgen fahre ich zu meinen Eltern.", ["Morgen fahre ich zu meinen Eltern.", "Ich fahre morgen zu meinen Eltern.", "Morgen gehe ich zu meinen Eltern.", "Ich gehe morgen zu meinen Eltern."], "«a lo de» (persona) = *zu* + dativo plural: *zu meinen Eltern*. Estando allá: *bei meinen Eltern*."),
        tr(2, "Me voy tres semanas a Italia.", "Ich fahre für drei Wochen nach Italien.", ["Ich fahre für drei Wochen nach Italien.", "Ich fliege für drei Wochen nach Italien.", "Ich fahre drei Wochen nach Italien.", "Ich fliege drei Wochen nach Italien.", "Für drei Wochen fahre ich nach Italien.", "Für drei Wochen fliege ich nach Italien."], "Duración prevista: *für drei Wochen*. *seit* sería algo que ya empezó."),
        ch(2, "Elegí la preposición.", "Der neue Kurs beginnt ___ zwei Wochen. (dentro de dos semanas)", "in", ["in", "nach", "vor"], "Plazo hacia el futuro: *in zwei Wochen*. *vor* = hace; *nach* = después de algo."),
        cz(2, "Escribí el artículo definido (el, la, los).", "Er hängt das Bild an ___ Wand. (die Wand)", "die", note="*hängen* con objeto: destino, acusativo: *an die Wand*. Después: *Das Bild hängt an der Wand*."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Das ist der Mann, den mir geholfen hat.", "den", "der", "caso", "El caso del relativo lo decide la relativa: ahí el hombre es quien ayuda, el sujeto → *der*. Que la principal diga *der Mann* no alcanza para saberlo."),
        fx(0, "Der Kollege, der kommt aus Spanien, ist sehr nett.", "kommt aus Spanien", "aus Spanien kommt", "orden", "La relativa es una subordinada: el verbo va al final, *der aus Spanien kommt*. Es el mismo orden que con *weil* o *dass*."),
        fx(1, "Die Frau, der ich gestern gesehen habe, ist meine Chefin.", "der", "die", "caso", "En la relativa (*ich habe sie gesehen*) la mujer es objeto directo → acusativo femenino, *die*. *der* sería dativo: *die Frau, der ich geholfen habe*."),
        # dictado
        di(1, "Das ist die Kollegin, mit der ich jeden Tag arbeite.", note="Preposición + relativo: *mit der* (dativo femenino) y el verbo *arbeite* al final."),
        di(0, "Der Film, den wir gesehen haben, war gut.", note="*den*: acusativo masculino (vimos la película: objeto directo). Escuchá la *-n*: no es *der* ni *dem*."),
        # repaso intercalado
        cz(2, "Escribí *um* o *damit*.", "Ich erkläre es dir noch einmal, ___ du es verstehst.", "damit", note="Repaso (semana 23): dos sujetos distintos (yo explico, vos entendés) → *damit*, con el verbo al final. *um … zu* solo cuando el sujeto es el mismo."),
        tr(2, "Mi hermano se hizo médico.", "Mein Bruder wurde Arzt.", ["Mein Bruder ist Arzt geworden."], "Repaso (semanas 21 y 23): «hacerse, llegar a ser» = *werden*: en pasado *wurde* o *ist … geworden* (con *sein*). Sin artículo delante de la profesión."),
        cz(2, "Escribí la preposición.", "Interessierst du dich ___ Musik?", "für", note="Repaso (semana 22): *sich interessieren für* + acusativo. «Interesarse en» o «por» no sirven de guía: la preposición va con el verbo."),
        cz(2, "Escribí *als* o *wenn*.", "___ meine Oma jung war, gab es noch keine Handys.", "Als", note="Repaso (semana 21): una época del pasado («cuando era joven») → *als*."),
        # producción
        ty(2, "Describí a dos personas con una relativa: tu vecina es una mujer que siempre ayuda; tu jefe es un hombre al que nadie entiende.", "(Describir con relativas)", "Meine Nachbarin ist eine Frau, die immer hilft. Mein Chef ist ein Mann, den niemand versteht.",
           [a + " " + b for a in ("Meine Nachbarin ist eine Frau, die immer hilft.", "Meine Nachbarin ist eine Frau, die immer hilfsbereit ist.", "Meine Nachbarin ist eine Frau, die allen hilft.", "Meine Nachbarin ist eine Frau, die immer allen hilft.", "Meine Nachbarin ist eine Frau, die uns immer hilft.")
            for b in ("Mein Chef ist ein Mann, den niemand versteht.", "Mein Chef ist ein Mann, den keiner versteht.")],
           "La vecina es quien ayuda (sujeto) → *die*; al jefe nadie lo entiende (objeto) → *den*. En las dos relativas, el verbo al final."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "Ist noch Suppe ___? Ich habe Hunger.", "übrig", ["übrig", "verabredet", "gelegen"], "Lo que sobra → *übrig*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Ich kann nicht, ich bin schon mit Paul ___.", "verabredet", ["verabredet", "übrig", "geblieben"], "Arreglaste un encuentro → *verabredet*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Das blaue Hemd ___ dir sehr gut!", "steht", ["steht", "bleibt", "liegt"], "La ropa que te queda lindo *steht dir*.")),
        bl(8, cz(2, "Completá.", "Gestern bin ich zu Hause ___. (quedarse)", "geblieben", note="*Bleiben* va con *sein* y sin «se»: *bin … geblieben*.")),
        bl(8, cz(2, "Completá.", "Wo ___ das Hotel? – Direkt am Bahnhof. (quedar)", "liegt", note="Dónde queda un lugar → *liegen*.")),
        bl(8, fx(2, "Ich bleibe mich heute zu Hause.", "bleibe mich", "bleibe", "adjetivo", "«**Me** quedo» no lleva nada en alemán: *ich bleibe*.")),
    ],
}
