# -*- coding: utf-8 -*-
"""Semana 44 — Da steppt der Bär (C1): expresiones idiomáticas, refranes y lengua coloquial."""
from itertools import product

from base import q, bl, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


def V(*parts):
    """Todas las combinaciones: cada parte es un texto fijo o una lista de variantes."""
    return ["".join(p) for p in product(*[[x] if isinstance(x, str) else x for x in parts])]


WEEK = {
    "week": 44,
    "title": "Da steppt der Bär",
    "level": "C1",
    "focus": "El alemán que no está en los manuales: modismos y refranes que usa todo el mundo y que no se entienden palabra por palabra.",
    "fare": "Entender y usar con gracia expresiones como *Schwein haben* o *die Daumen drücken*, y saber cuándo conviene no usarlas.",
    "tema": "Expresiones idiomáticas (animales, comida, cuerpo), entender y malentender, refranes, equivalencias con el castellano, registro y humor",
    "keys": [
        "*Schwein haben* = tener suerte; *Da steppt der Bär* = hay fiesta en serio.",
        "*Tomaten auf den Augen haben* = no ver lo evidente.",
        "*Ich drücke dir die Daumen* = cruzo los dedos por vos.",
        "*Ich verstehe nur Bahnhof* = no entiendo nada; *Das kommt mir spanisch vor* = me parece raro.",
        "El modismo es fijo, pero el verbo se conjuga y el pronombre cambia: *Er hat die Nase voll*.",
        "Muchos refranes tienen gemelo en castellano: *Lügen haben kurze Beine*.",
    ],
    "lesson": {
        "intro": "Podés tener la gramática perfecta y quedarte afuera de una conversación porque alguien dijo *Da hast du aber Schwein gehabt!*. Esta semana: los modismos y refranes más usados, qué significan, cómo se arman en la oración y en qué registro caben.",
        "parts": [
            {"h": "Animales, comida y cuerpo", "blocks": [0, 1, 2]},
            {"h": "Entender, meter la pata, dar en el clavo", "blocks": [3, 4, 5]},
            {"h": "Refranes y registro", "blocks": [6, 7, 8, 9]},
        ],
        "blocks": [
            {
                "h": "Animales: Schwein, Bär, Katze, Hund",
                "r": "*Schwein haben*, tener chancho, es tener suerte. *Da steppt der Bär*, ahí zapatea el oso, hay mucha fiesta. No se deducen: aprendé cada una entera, con su imagen.",
                "table": {"head": ["Modismo", "Significado", "En castellano"], "rows": [
                    ["Schwein haben", "tener mucha suerte", "tener una suerte bárbara"],
                    ["Da steppt der Bär.", "hay mucha fiesta, mucho movimiento", "está que arde"],
                    ["die Katze im Sack kaufen", "comprar sin mirar antes", "comprar a ciegas"],
                    ["Da liegt der Hund begraben.", "ahí está el problema", "ahí está el quid"],
                    ["einen Kater haben", "tener resaca", "estar de resaca"],
                    ["mit jemandem ein Hühnchen zu rupfen haben", "tener una cuenta pendiente", "tener que arreglar cuentas con alguien"],
                ]},
                "ex": [
                    ["Der Bus kam zu spät, aber der Zug auch – da *haben* wir *Schwein gehabt*!", "El colectivo llegó tarde, pero el tren también: ¡tuvimos una suerte bárbara!"],
                    ["Am Samstag ist Stadtfest, da *steppt der Bär*!", "El sábado es la fiesta de la ciudad: ¡va a estar que arde!"],
                    ["Nach der Party hatte er einen ordentlichen *Kater*.", "Después de la fiesta tenía una resaca tremenda."],
                ],
                "q": [
                    q("*Schwein haben* significa…", "tener suerte", ["tener suerte", "ser un chancho", "pasarla bomba"],
                      why="En Alemania el chancho trae suerte. No tiene nada que ver con ser un chancho."),
                    q("Si en una fiesta *steppt der Bär*…", "hay mucha diversión", ["hay mucha diversión", "hay un problema", "se terminó temprano"],
                      why="Si el oso zapatea, hay fiesta. No es una amenaza ni un problema."),
                ],
            },
            {
                "h": "Comida: Tomaten, Wurst, Keks, Senf",
                "r": "***Das ist mir wurst***, me da igual. ***Du gehst mir auf den Keks***, me tenés harto. Son para amigos, no para un mail. En esta frase *wurst* va con minúscula: ya no es la salchicha, es «indiferente».",
                "table": {"head": ["Modismo", "Significado", "En castellano"], "rows": [
                    ["Tomaten auf den Augen haben", "no ver lo evidente", "no ver lo que tenés adelante"],
                    ["Das ist mir wurst.", "me da igual", "me da lo mismo"],
                    ["Jetzt geht es um die Wurst.", "llegó el momento decisivo", "es ahora o nunca"],
                    ["jemandem auf den Keks gehen", "molestar a alguien", "romperle la paciencia a alguien"],
                    ["seinen Senf dazugeben", "opinar sin que te pregunten", "meter la cuchara"],
                    ["den Braten riechen", "olerse algo", "olerse algo raro"],
                    ["Das ist nicht mein Bier.", "no es asunto mío", "no es mi problema"],
                ]},
                "ex": [
                    ["Hast du *Tomaten auf den Augen*? Das Schild ist doch direkt vor dir!", "¿Estás ciego? ¡El cartel está justo adelante tuyo!"],
                    ["Ob wir Pizza oder Pasta essen, *ist mir wurst*.", "Si comemos pizza o pasta, me da igual."],
                    ["Mein Kollege *geht mir* mit seinen Witzen *auf den Keks*.", "Mi compañero me tiene harto con sus chistes."],
                    ["Muss er immer *seinen Senf dazugeben*?", "¿Siempre tiene que meter la cuchara?"],
                ],
                "warn": "Los dos llevan *mir*, como nuestro «me».",
                "q": [
                    q("Completá: *Du gehst ___ auf den Keks!*", "mir", ["mir", "mich", "ich"],
                      why="*jemandem auf den Keks gehen*: al que molestan va en dativo, *mir*. Como nuestro «me tenés harto»."),
                    q("*Das ist mir wurst* significa…", "me da igual", ["me da igual", "me parece raro", "estoy harto"],
                      why="Salchicha es «me da igual». Lo que parece raro es *spanisch*, y estar harto, *die Nase voll haben*."),
                ],
            },
            {
                "h": "El cuerpo: Daumen, Nase, Auge, Füße",
                "r": "Nosotros cruzamos los dedos; ellos aprietan los pulgares: *ich **drücke dir die Daumen***. *Die Nase voll haben* es estar harto, y *ein Auge zudrücken*, hacer la vista gorda.",
                "table": {"head": ["Modismo", "Significado", "En castellano"], "rows": [
                    ["jemandem die Daumen drücken", "desearle suerte a alguien", "cruzar los dedos por alguien"],
                    ["die Nase voll haben (von)", "estar harto", "estar hasta la coronilla"],
                    ["ein Auge zudrücken", "ser indulgente", "hacer la vista gorda"],
                    ["kalte Füße bekommen", "echarse atrás por miedo", "arrugar"],
                    ["Hals- und Beinbruch!", "¡mucha suerte!", "¡que te vaya bien!"],
                    ["unter vier Augen", "a solas, en privado", "entre nos"],
                ]},
                "ex": [
                    ["Morgen hast du die Prüfung? Ich *drücke dir die Daumen*!", "¿Mañana tenés el examen? ¡Cruzo los dedos por vos!"],
                    ["Ich *habe die Nase voll* von diesem Lärm.", "Estoy harto de este ruido."],
                    ["Diesmal *drücke* ich noch *ein Auge zu*.", "Esta vez todavía hago la vista gorda."],
                    ["Kurz vor der Hochzeit *bekam* er *kalte Füße*.", "Poco antes del casamiento, arrugó."],
                    ["Können wir kurz *unter vier Augen* sprechen?", "¿Podemos hablar un momento a solas?"],
                ],
                "q": [
                    q("Tu amiga tiene una entrevista mañana. Le decís…", "Ich drücke dir die Daumen!", ["Ich drücke dir die Daumen!", "Ich habe die Nase voll!", "Ich drücke ein Auge zu!"],
                      why="*die Daumen drücken*, apretar los pulgares, es «cruzar los dedos» por alguien."),
                    q("*die Nase voll haben* significa…", "estar harto", ["estar harto", "estar resfriado", "ser curioso"],
                      why="La nariz llena es de hartazgo, no de resfrío. Resfriado es *erkältet*."),
                ],
            },
            {
                "h": "No entender nada: Bahnhof, Schlauch y… España",
                "r": ("Si no entendés nada, decís ***ich verstehe nur Bahnhof***, «solo entiendo *estación*». "
    "Si no caés, ***ich stehe auf dem Schlauch***, «estoy parado en la manguera». Si algo te "
    "parece raro, ***das kommt mir spanisch vor***, «me suena a español»."),
  "p": [("Y cuando por fin caés, decís ***der Groschen ist gefallen***, «cayó la moneda». Es "
     "nuestro «me cayó la ficha».")],
                "table": {"head": ["Modismo", "Significado", "En castellano"], "rows": [
                    ["Ich verstehe nur Bahnhof.", "no entiendo nada", "me suena a chino"],
                    ["auf dem Schlauch stehen", "no caer, estar bloqueado", "no caer"],
                    ["Das kommt mir spanisch vor.", "me parece raro, sospechoso", "esto me huele raro"],
                    ["Das sind böhmische Dörfer für mich.", "no sé nada de eso", "para mí es chino básico"],
                    ["Der Groschen ist gefallen.", "por fin entendí", "me cayó la ficha"],
                ]},
                "ex": [
                    ["Er hat mir das Steuersystem erklärt, aber ich *verstehe nur Bahnhof*.", "Me explicó el sistema impositivo, pero no entendí nada."],
                    ["Sorry, ich *stehe* gerade *auf dem Schlauch*. Was meinst du?", "Perdón, no caigo. ¿Qué querés decir?"],
                    ["Dass er plötzlich so freundlich ist, *kommt mir spanisch vor*.", "Que de repente sea tan amable me resulta sospechoso."],
                    ["Ach so! Jetzt *ist der Groschen gefallen*.", "¡Ah, ahora me cayó la ficha!"],
                ],
                "tip": ("El *Groschen* era la monedita de diez *Pfennig* de los viejos aparatos automáticos. Es "
    "la misma imagen que nuestra ficha de teléfono, con otra moneda."),
                "q": [
                    q("*Ich verstehe nur Bahnhof* significa…", "no entiendo nada", ["no entiendo nada", "solo entiendo de trenes", "me parece raro"],
                      why="De todo lo que oye solo reconoce «estación». Se dice de lo que no se entiende, no de trenes."),
                    q("*Das kommt mir spanisch vor* significa…", "me parece raro", ["me parece raro", "suena a castellano", "me suena conocido"],
                      why="Para un alemán, lo raro suena a español. No dice nada del idioma."),
                ],
            },
            {
                "h": "Meter la pata, dar en el clavo",
                "r": ("«Meter la pata» es ***ins Fettnäpfchen treten***, pisar el platito de la grasa. «Dar en "
    "el clavo» es ***den Nagel auf den Kopf treffen***, pegarle al clavo en la cabeza. "
    "«Andar con vueltas» es ***um den heißen Brei herumreden***, hablar alrededor de la "
    "papilla caliente."),
                "table": {"head": ["Modismo", "Significado", "En castellano"], "rows": [
                    ["ins Fettnäpfchen treten", "decir o hacer algo inoportuno", "meter la pata"],
                    ["um den heißen Brei herumreden", "no ir al grano", "andar con vueltas"],
                    ["den Nagel auf den Kopf treffen", "acertar exactamente", "dar en el clavo"],
                    ["die Kirche im Dorf lassen", "no exagerar", "no hay que exagerar"],
                    ["jemanden auf den Arm nehmen", "burlarse de alguien", "tomarle el pelo a alguien, cargarlo"],
                    ["Tacheles reden", "hablar claro", "hablar sin vueltas"],
                ]},
                "ex": [
                    ["Mit meiner Frage nach seiner Ex *bin* ich voll *ins Fettnäpfchen getreten*.", "Con la pregunta por su ex metí la pata hasta el fondo."],
                    ["*Red nicht um den heißen Brei herum*, sag einfach, was los ist!", "¡No des vueltas, decí directamente qué pasa!"],
                    ["Mit dieser Bemerkung *hast* du *den Nagel auf den Kopf getroffen*.", "Con ese comentario diste en el clavo."],
                    ["Du *nimmst* mich doch *auf den Arm*!", "¡Me estás cargando!"],
                ],
                "q": [
                    q("Le preguntaste a una mujer para cuándo espera el bebé, y no está embarazada. ¿Qué hiciste?", "ins Fettnäpfchen getreten", ["ins Fettnäpfchen getreten", "auf dem Schlauch gestanden", "die Kirche im Dorf gelassen"],
                      why="Metiste la pata: *ins Fettnäpfchen treten*. *auf dem Schlauch stehen* es no caer, y *die Kirche im Dorf lassen*, no exagerar."),
                    q("*um den heißen Brei herumreden* significa…", "andar con vueltas", ["andar con vueltas", "meter la pata", "hablar demasiado rápido"],
                      why="Da vueltas alrededor de la papilla caliente y no la prueba. Meter la pata es *ins Fettnäpfchen treten*."),
                ],
            },
            {
                "h": "Fijos, pero vivos: los modismos en la oración",
                "r": "Las palabras de la frase no se cambian, pero el verbo sí se mueve: *ich **drücke** dir die Daumen*, *wir **haben** euch die Daumen **gedrückt***. Y *dir* cambia según a quién.",
                "table": {"head": ["Forma de diccionario", "En la oración"], "rows": [
                    ["jemandem die Daumen drücken", "Wir drücken euch die Daumen."],
                    ["die Nase voll haben", "Ich hatte die Nase voll."],
                    ["ein Auge zudrücken", "Kannst du nicht ein Auge zudrücken?"],
                    ["ins Fettnäpfchen treten", "…, weil ich ins Fettnäpfchen getreten bin."],
                    ["auf dem Schlauch stehen", "Sie stand total auf dem Schlauch."],
                ]},
                "warn": "Los nuestros no se traducen. «Estoy en la luna» es *ich bin **mit den Gedanken woanders***.",
                "q": [
                    q("Completá: *Wir ___ euch die Daumen.*", "drücken", ["drücken", "drückt", "drücke"],
                      why="El verbo del modismo se conjuga como siempre: *wir drücken*."),
                    q("«Estoy en la luna» se dice…", "Ich bin mit den Gedanken woanders.", ["Ich bin mit den Gedanken woanders.", "Ich bin auf dem Mond.", "Ich lebe hinter dem Mond."],
                      why="Traducido literal, *auf dem Mond* solo existe para los astronautas; *hinter dem Mond leben* es estar atrasado."),
                ],
            },
            {
                "h": "Refranes: Sprichwörter",
                "r": "Muchos tienen su par en castellano con otra imagen: *Der Apfel fällt nicht weit vom Stamm*, de tal palo, tal astilla. *Übung macht den Meister*, la práctica hace al maestro.",
                "table": {"head": ["Sprichwort", "En castellano"], "rows": [
                    ["Lügen haben kurze Beine.", "La mentira tiene patas cortas."],
                    ["Übung macht den Meister.", "La práctica hace al maestro."],
                    ["Aller Anfang ist schwer.", "Todo comienzo es difícil."],
                    ["Der Apfel fällt nicht weit vom Stamm.", "De tal palo, tal astilla."],
                    ["Morgenstund hat Gold im Mund.", "Al que madruga, Dios lo ayuda."],
                    ["Wer A sagt, muss auch B sagen.", "Lo que se empieza, se termina."],
                    ["Es ist noch kein Meister vom Himmel gefallen.", "Nadie nace sabiendo."],
                    ["Ende gut, alles gut.", "Bien está lo que bien acaba."],
                ]},
                "tip": "Muchas veces se dice solo la primera mitad, como hacemos nosotros.",
                "more": ["En un texto argumentativo un refrán puede cerrar un párrafo, pero en C1 se espera que no abuses: uno por texto alcanza."],
                "q": [
                    q("«De tal palo, tal astilla» es…", "Der Apfel fällt nicht weit vom Stamm.", ["Der Apfel fällt nicht weit vom Stamm.", "Übung macht den Meister.", "Aller Anfang ist schwer."],
                      why="La manzana cae cerca del tronco: el hijo sale al padre. Los otros hablan de practicar y de empezar."),
                    q("Completá: *Lügen haben kurze ___.*", "Beine", ["Beine", "Pfoten", "Füße"],
                      why="Son las piernas cortas de la mentira: *Beine*. *Füße* son los pies, y *Pfoten*, las patas de un animal."),
                ],
            },
            {
                "h": "Humor y registro: cuándo sí y cuándo no",
                "r": "Casi todas son para hablar con amigos. En un mail, *das ist mir wurst* pasa a *das ist mir **gleichgültig***. Si dudás, entendelas y no las uses.",
                "table": {"head": ["Coloquial (amigos)", "Neutro o formal"], "rows": [
                    ["Das ist mir wurst.", "Das ist mir gleichgültig."],
                    ["Ich habe die Nase voll.", "Ich bin mit der Situation sehr unzufrieden."],
                    ["Ich verstehe nur Bahnhof.", "Das ist mir leider nicht ganz klar."],
                    ["Du gehst mir auf den Keks.", "Das stört mich."],
                    ["Ich glaub, mein Schwein pfeift!", "Das ist ja kaum zu glauben!"],
                ]},
                "ex": [
                    ["*Ich glaub, mein Schwein pfeift!* Du hast im Lotto gewonnen?", "¡No lo puedo creer! ¿Ganaste la lotería?"],
                    ["*Alles hat ein Ende, nur die Wurst hat zwei.*", "Todo tiene un final, solo la salchicha tiene dos (dicho en broma para cerrar algo)."],
                ],
                "q": [
                    q("En un mail formal, en vez de *Das ist mir wurst*, escribís…", "Das ist mir gleichgültig.", ["Das ist mir gleichgültig.", "Das ist mir Käse.", "Das ist nicht mein Bier."],
                      why="*gleichgültig* es «indiferente», de registro neutro. *Käse* y *Bier* son tan de la charla como *wurst*."),
                    q("*Ich glaub, mein Schwein pfeift!* expresa…", "asombro", ["asombro", "suerte", "tristeza"],
                      why="Es una exclamación de sorpresa: «¡no lo puedo creer!». La suerte es *Schwein haben*."),
                ],
            },
            {
                "h": "Wer …, (der) …: el que…",
                "r": "«El que ríe último» es ***wer** zuletzt **lacht***, con el verbo al final. Después sigue el otro verbo: ***wer** zuletzt lacht, **lacht** am besten*.",
                "p": [("Si a esa persona le pasa algo con dativo, empieza con *wem*. Después se la retoma según "
     "lo que haga en la segunda parte: ***wem** das nicht passt, **der** kann gehen*, al que "
     "no le guste, que se vaya.")],
                "table": {"head": ["Parte con wer", "Principal", "Castellano"], "rows": [
                    ["Wer zuletzt lacht,", "lacht am besten.", "El que ríe último ríe mejor."],
                    ["Wer rastet,", "*der* rostet.", "El que se detiene se oxida."],
                    ["Wer zu spät kommt,", "*den* bestraft das Leben.", "Al que llega tarde, la vida lo castiga."],
                    ["*Wem* das nicht gefällt,", "*der* kann gehen.", "Al que no le guste, que se vaya."],
                ]},
                "ex": [
                    ["*Wer* Fragen *hat*, kann mich jederzeit anrufen.", "El que tenga preguntas puede llamarme cuando quiera."],
                    ["*Wer* A *sagt*, muss auch B sagen.", "Lo que se empieza, se termina."],
                ],
                "warn": "«El que **tenga** preguntas» cambia el verbo en castellano. En alemán, *wer Fragen **hat***.",
                "q": [
                    q("«El que ríe último ríe mejor.»", "Wer zuletzt lacht, lacht am besten.", ["Wer zuletzt lacht, lacht am besten.", "Der zuletzt lacht, lacht am besten.", "Wer lacht zuletzt, lacht am besten."],
                      why="«El que», en general, es *wer*, y el verbo va al final: *wer zuletzt lacht*."),
                    q("Completá: *___ das nicht passt, der kann ja gehen.*", "Wem", ["Wem", "Wer", "Wen"],
                      why="*passen* pide dativo: «a quien no le guste», *wem*. Después *der*, porque ahí es el sujeto."),
                ],
            },
            {
             "h": "Todmüde, eiskalt, steinreich: el «re» del alemán",
             "r": "Nuestro «recansado» se arma pegando otra palabra adelante: ***tod**müde*, muerto de cansancio; ***eis**kalt*, helado; ***stein**reich*, forrado en plata. Cada una tiene la suya.",
             "table": {
              "head": [
               "Adjetivo",
               "Reforzado",
               "La imagen"
              ],
              "rows": [
               [
                "müde",
                "todmüde",
                "muerto de cansancio"
               ],
               [
                "kalt",
                "eiskalt",
                "como el hielo"
               ],
               [
                "schnell",
                "blitzschnell",
                "como un rayo"
               ],
               [
                "dunkel",
                "stockdunkel",
                "una boca de lobo"
               ],
               [
                "leicht",
                "kinderleicht",
                "un juego de chicos"
               ],
               [
                "reich",
                "steinreich",
                "forrado en plata"
               ],
               [
                "neu",
                "nagelneu",
                "cero kilómetro"
               ],
               [
                "groß",
                "riesengroß",
                "gigantesco"
               ]
              ]
             },
             "ex": [
              [
               "Nach der Reise war ich *todmüde*.",
               "Después del viaje estaba muerto de cansancio."
              ],
              [
               "Das Wasser ist *eiskalt*!",
               "¡El agua está helada!"
              ],
              [
               "Im Keller war es *stockdunkel*.",
               "En el sótano no se veía nada."
              ],
              [
               "Die Prüfung war *kinderleicht*.",
               "El examen fue facilísimo."
              ]
             ],
             "warn": "No llevan *sehr*, porque ya están reforzadas.",
             "q": [
              {
               "prompt": "«Está forrada en plata.»",
               "answer": "Sie ist steinreich.",
               "options": [
                "Sie ist steinreich.",
                "Sie ist nagelneu.",
                "Sie ist sehr steinreich."
               ],
               "why": "*Steinreich*, y sin *sehr*: ya está reforzado."
              },
              {
               "prompt": "El auto salió hoy de la concesionaria. Está…",
               "answer": "nagelneu",
               "options": [
                "nagelneu",
                "kinderleicht",
                "stockdunkel"
               ],
               "why": "Nuevo, como un clavo sin usar: *nagelneu*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["die Redewendung", "el modismo, la expresión hecha", "Diese Redewendung kenne ich noch nicht."],
        ["das Sprichwort", "el refrán", "Wie heißt dieses Sprichwort auf Spanisch?"],
        ["Schwein haben", "tener suerte", "Da hast du aber Schwein gehabt!"],
        ["die Daumen drücken", "cruzar los dedos (por alguien, + dativo)", "Ich drücke dir morgen die Daumen."],
        ["Tomaten auf den Augen haben", "no ver lo evidente", "Hast du Tomaten auf den Augen?"],
        ["die Nase voll haben", "estar harto", "Ich habe die Nase voll von dem Regen."],
        ["auf dem Schlauch stehen", "no caer, estar bloqueado", "Ich stehe gerade total auf dem Schlauch."],
        ["ins Fettnäpfchen treten", "meter la pata", "Mit dieser Frage ist er ins Fettnäpfchen getreten."],
        ["um den heißen Brei herumreden", "andar con vueltas", "Red nicht um den heißen Brei herum!"],
        ["den Nagel auf den Kopf treffen", "dar en el clavo", "Mit deiner Analyse hast du den Nagel auf den Kopf getroffen."],
        ["jemanden auf den Arm nehmen", "tomarle el pelo a alguien", "Willst du mich auf den Arm nehmen?"],
        ["ein Auge zudrücken", "hacer la vista gorda", "Kannst du nicht ein Auge zudrücken?"],
        ["kalte Füße bekommen", "arrugar, echarse atrás", "Kurz vor dem Sprung bekam sie kalte Füße."],
        ["Das ist mir wurst.", "me da igual", "Ob es regnet oder nicht, das ist mir wurst."],
        ["Ich verstehe nur Bahnhof.", "no entiendo nada", "Bei Physik verstehe ich nur Bahnhof."],
        ["einen Kater haben", "estar de resaca", "Nach der Feier hatte er einen Kater."],
    ],
    "items": [
        # parte 0 — animales, comida, cuerpo
        ch(0, "Elegí la palabra.", "Wir haben den letzten Zug noch erwischt. Da haben wir ___ gehabt!", "Schwein", ["Schwein", "Hund", "Bär"], "*Schwein haben* = tener suerte."),
        ch(0, "Elegí el verbo.", "Ich ___ dir morgen die Daumen.", "drücke", ["drücke", "kreuze", "presse"], "En alemán se aprietan los pulgares: *die Daumen drücken*."),
        ch(0, "Elegí la palabra.", "Hast du ___ auf den Augen? Der Schlüssel liegt doch vor dir!", "Tomaten", ["Tomaten", "Sand", "ein Brett"], "*Tomaten auf den Augen haben* = no ver lo evidente."),
        ch(0, "¿Qué significa?", "Ich habe die Nase voll.", "Estoy harto.", ["Estoy harto.", "Estoy resfriado.", "Estoy lleno."], "*die Nase voll haben* = estar harto."),
        ch(0, "Elegí el verbo.", "Auf der Party gestern ___ der Bär!", "steppte", ["steppte", "lief", "schlief"], "*Da steppt der Bär*: había fiesta en serio."),
        ch(0, "Elegí el pronombre.", "Du gehst ___ auf den Keks.", "mir", ["mir", "mich", "ich"], "*jemandem auf den Keks gehen*: dativo."),
        ch(0, "Te preguntan si querés pizza o pasta y te da lo mismo.", "Pizza oder Pasta? – ___", "Das ist mir wurst.", ["Das ist mir wurst.", "Das ist nicht mein Bier.", "Da liegt der Hund begraben."], "*Das ist mir wurst*, me da igual. *Das ist nicht mein Bier* es «no es asunto mío», y *da liegt der Hund begraben*, «ahí está el problema»."),
        cz(0, "Escribí la palabra que falta («arrugó»).", "Kurz vor der Hochzeit bekam er kalte ___.", "Füße", note="*kalte Füße bekommen* = echarse atrás por miedo. " + MAY),
        cz(0, "Escribí la partícula separable.", "Diesmal drücke ich noch ein Auge ___.", "zu", note="*ein Auge zudrücken*: separable."),
        cz(0, "Escribí la palabra («resaca»).", "Nach der Party hatte sie einen ___.", "Kater", note="*einen Kater haben* = estar de resaca. " + MAY),
        cz(0, "Escribí la palabra («a solas»).", "Können wir kurz unter vier ___ sprechen?", "Augen", note="*unter vier Augen* = a solas. " + MAY),
        tr(0, "¡Cruzo los dedos por vos!", "Ich drücke dir die Daumen!", ["Ich drücke dir die Daumen!", "Ich drück dir die Daumen!"], "*jemandem die Daumen drücken*, con dativo."),
        tr(0, "Estoy harto de este ruido.", "Ich habe die Nase voll von diesem Lärm.",
           V(["Ich habe", "Ich hab"], " die Nase voll von ", ["diesem", "dem"], " Lärm.")
           + V(["Ich habe", "Ich hab"], " von ", ["diesem", "dem"], " Lärm die Nase voll.")
           + V(["Ich habe", "Ich hab"], [" diesen", " den"], " Lärm satt.")
           + V(["Ich habe", "Ich hab"], " genug von ", ["diesem", "dem"], " Lärm."),
           "*die Nase voll haben von* + dativo. También *etwas satthaben* + acusativo: *Ich habe diesen Lärm satt*."),
        tr(0, "¡Tuvimos suerte!", "Wir haben Schwein gehabt!",
           ["Wir haben Schwein gehabt!", "Wir hatten Schwein!", "Da haben wir Schwein gehabt!", "Wir haben Glück gehabt!", "Wir hatten Glück!", "Da haben wir Glück gehabt!"],
           "Coloquial: *Schwein haben*; neutro: *Glück haben*."),
        li(0, "Schwein", ["Schwein", "Schwan", "Schein"], "*Schwein* (chancho, y suerte), *Schwan* (cisne), *Schein* (billete, apariencia)."),
        # parte 1 — entender, meter la pata
        ch(1, "Elegí la palabra.", "Er hat mir die Steuererklärung erklärt, aber ich verstehe nur ___.", "Bahnhof", ["Bahnhof", "Spanisch", "Bahnsteig"], "*Ich verstehe nur Bahnhof* = no entiendo nada."),
        ch(1, "Elegí la palabra.", "Dass er plötzlich so nett ist, kommt mir ___ vor.", "spanisch", ["spanisch", "chinesisch", "deutsch"], "*Das kommt mir spanisch vor* = me parece raro."),
        ch(1, "¿Qué significa *auf dem Schlauch stehen*?", "Ich stehe gerade auf dem Schlauch.", "no caer, estar bloqueado", ["no caer, estar bloqueado", "meter la pata", "tomarle el pelo a alguien"], "*auf dem Schlauch stehen*: no te sale la idea."),
        ch(1, "Elegí el participio.", "Mit dieser Bemerkung hast du den Nagel auf den Kopf ___.", "getroffen", ["getroffen", "geschlagen", "gefunden"], "*den Nagel auf den Kopf treffen* = dar en el clavo."),
        ch(1, "Elegí la palabra.", "Red nicht um den heißen ___ herum!", "Brei", ["Brei", "Busch", "Stein"], "*um den heißen Brei herumreden* = andar con vueltas."),
        ch(1, "Elegí la palabra.", "Du willst mich doch auf den ___ nehmen!", "Arm", ["Arm", "Kopf", "Keks"], "*jemanden auf den Arm nehmen* = tomarle el pelo."),
        ch(1, "Elegí la continuación correcta.", "Gestern …", "bin ich total ins Fettnäpfchen getreten.", ["bin ich total ins Fettnäpfchen getreten.", "habe ich total ins Fettnäpfchen getreten.", "bin ich total im Fettnäpfchen getreten."], "*treten* con dirección: Perfekt con *sein*; participio *getreten*."),
        cz(1, "Escribí el participio («me cayó la ficha»).", "Ach so! Jetzt ist der Groschen ___.", "gefallen", note="*Der Groschen ist gefallen* = por fin entendí."),
        cz(1, "Escribí la palabra («no caigo»).", "Sorry, ich stehe gerade auf dem ___.", "Schlauch", note="*auf dem Schlauch stehen*. " + MAY),
        cz(1, "Escribí la palabra («no exageremos»).", "Wir sollten die Kirche im ___ lassen.", "Dorf", note="*die Kirche im Dorf lassen* = no exagerar. " + MAY),
        cz(1, "Escribí la partícula separable.", "Er redet immer um den heißen Brei ___.", "herum", note="*herumreden*: el *herum* va al final."),
        tr(1, "No entiendo nada. (con el modismo de la estación)", "Ich verstehe nur Bahnhof.", ["Ich verstehe nur Bahnhof.", "Ich versteh nur Bahnhof."], "*Ich verstehe nur Bahnhof*."),
        tr(1, "¡Me estás tomando el pelo!", "Du nimmst mich auf den Arm!",
           ["Du nimmst mich auf den Arm!", "Du nimmst mich doch auf den Arm!", "Willst du mich auf den Arm nehmen?", "Du willst mich auf den Arm nehmen!", "Du willst mich doch auf den Arm nehmen!"],
           "*jemanden auf den Arm nehmen*, con acusativo: *mich*."),
        tr(1, "Diste en el clavo.", "Du hast den Nagel auf den Kopf getroffen.",
           ["Du hast den Nagel auf den Kopf getroffen.", "Damit hast du den Nagel auf den Kopf getroffen.", "Da hast du den Nagel auf den Kopf getroffen."],
           "*den Nagel auf den Kopf treffen*: Perfekt con *haben*."),
        ty(1, "Escribí el modismo en infinitivo.", "«meter la pata»", "ins Fettnäpfchen treten", note="*ins Fettnäpfchen treten*: pisar el potecito de grasa."),
        # parte 2 — refranes y registro
        ch(2, "¿Cómo se dice?", "«La mentira tiene patas cortas.»", "Lügen haben kurze Beine.", ["Lügen haben kurze Beine.", "Lügen haben lange Nasen.", "Lügen haben kurze Arme."], "Igual que en castellano, pero en plural: *Lügen*."),
        ch(2, "Elegí la palabra.", "Der Apfel fällt nicht weit vom ___.", "Stamm", ["Stamm", "Stock", "Ast"], "*vom Stamm* (del tronco) = de tal palo, tal astilla."),
        ch(2, "Elegí la palabra.", "Übung macht den ___.", "Meister", ["Meister", "Lehrer", "Schüler"], "*Übung macht den Meister* = la práctica hace al maestro."),
        ch(2, "¿Cómo se dice?", "«Nadie nace sabiendo.»", "Es ist noch kein Meister vom Himmel gefallen.", ["Es ist noch kein Meister vom Himmel gefallen.", "Es ist nicht alles Gold, was glänzt.", "Man soll den Tag nicht vor dem Abend loben."], "Literal: todavía no cayó ningún maestro del cielo. Las otras: «no todo lo que brilla es oro» y «no cantes victoria antes de tiempo»."),
        ch(2, "Le escribís al banco. ¿Qué frase es adecuada?", "No entendiste una carta del banco.", "Das ist mir leider nicht ganz klar.", ["Das ist mir leider nicht ganz klar.", "Ich verstehe hier leider nur Bahnhof.", "Da stehe ich leider auf dem Schlauch."], "En registro formal, nada de modismos coloquiales."),
        ch(2, "¿Qué significa?", "Ich glaub, mein Schwein pfeift!", "¡No lo puedo creer!", ["¡No lo puedo creer!", "¡Tengo un hambre bárbara!", "¡Tuve muchísima suerte!"], "Asombro (coloquial). No confundir con *Schwein haben*."),
        ch(2, "Elegí la palabra.", "Morgenstund hat ___ im Mund.", "Gold", ["Gold", "Gott", "Geld"], "Al que madruga, Dios lo ayuda: la mañana tiene oro en la boca."),
        cz(2, "Escribí la letra que falta.", "Wer A sagt, muss auch ___ sagen.", "B", note="Lo que se empieza, se termina."),
        cz(2, "Escribí la palabra que falta.", "Aller ___ ist schwer.", "Anfang", note="*Aller Anfang ist schwer* = todo comienzo es difícil. " + MAY),
        cz(2, "Escribí la palabra que falta.", "Ende gut, ___ gut.", "alles", note="Bien está lo que bien acaba."),
        cz(2, "Escribí la palabra que falta.", "Alles hat ein Ende, nur die ___ hat zwei.", "Wurst", note="Dicho humorístico para cerrar algo. " + MAY),
        tr(2, "La práctica hace al maestro.", "Übung macht den Meister.", note="El refrán es fijo: *Übung macht den Meister*."),
        tr(2, "Todo comienzo es difícil.", "Aller Anfang ist schwer.", note="*Aller Anfang*: forma vieja y fija del refrán."),
        # parte 2 — wer …, (der) …
        ch(2, "Elegí el pronombre.", "___ zuletzt lacht, lacht am besten.", "Wer", ["Wer", "Der", "Was"], "«El que» sin antecedente = *wer*, con el verbo al final de su parte."),
        ch(2, "Elegí el pronombre.", "___ das nicht gefällt, der kann gehen.", "Wem", ["Wem", "Wer", "Wen"], "*gefallen* pide dativo: *wem*. La principal retoma en nominativo con *der*."),
        cz(2, "Escribí el pronombre que retoma.", "Wer mir hilft, ___ helfe ich auch.", "dem", note="*wer* es nominativo en su parte, pero *helfen* pide dativo en la principal → *dem* (obligatorio, porque los casos no coinciden)."),
        ch(2, "Encontrá el error.", "¿Qué oración tiene un error?", "Wer Fragen hat, er kann mich anrufen.", ["Wer Fragen hat, er kann mich anrufen.", "Wer Fragen hat, kann mich anrufen.", "Wer Fragen hat, der kann mich anrufen."], "Se retoma con *der* (o con nada), no con *er*; y después va el verbo."),
        tr(2, "El que tenga preguntas puede llamarme.", "Wer Fragen hat, kann mich anrufen.", ["Wer Fragen hat, kann mich anrufen.", "Wer Fragen hat, der kann mich anrufen.", "Wer eine Frage hat, kann mich anrufen.", "Wer eine Frage hat, der kann mich anrufen.", "Wer Fragen hat, kann mich gerne anrufen.", "Wer Fragen hat, kann mich gern anrufen.", "Wer Fragen hat, darf mich anrufen.", "Wer Fragen hat kann mich anrufen."], "«El que tenga» (subjuntivo) → *Wer … hat* (indicativo); después, verbo de la principal."),
        ty(2, "Pasá a registro formal (con *gleichgültig*).", "Das ist mir wurst.", "Das ist mir gleichgültig.", ["Das ist mir gleichgültig.", "Es ist mir gleichgültig.", "Das ist für mich gleichgültig."], "*gleichgültig* = indiferente; registro neutro o formal."),
        ty(2, "Escribí el refrán alemán.", "«De tal palo, tal astilla.»", "Der Apfel fällt nicht weit vom Stamm.", note="*Der Apfel fällt nicht weit vom Stamm*."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(1, "Gestern habe ich beim Abendessen ins Fettnäpfchen getreten.", "habe", "bin", "auxiliar", "*ins Fettnäpfchen treten* es «pisar» algo, un movimiento sin objeto directo: va con *sein*, *Gestern bin ich ins Fettnäpfchen getreten*. El modismo es fijo, pero la gramática del verbo sigue funcionando."),
        fx(0, "Ich drücke dich die Daumen.", "dich", "dir", "caso", "*jemandem die Daumen drücken*: la persona va en dativo, *dir*, porque *die Daumen* ya ocupa el acusativo. Dos objetos, uno de cada caso, como en *Ich gebe dir das Buch*."),
        fx(2, "Wer zuletzt lacht, er lacht am besten.", "er lacht", "lacht", "pronombre", "Después de *wer …*, la principal arranca con el verbo o con *der*: *Wer zuletzt lacht, (der) lacht am besten*. *er* no retoma a *wer*.", ["Wer zuletzt lacht, der lacht am besten."]),
        # dictado
        di(0, "Ich habe einem alten Freund die Daumen gedrückt.", note="*einem alten Freund*: dativo masculino, *-em* en el artículo y *-en* en el adjetivo. *die Daumen* es el acusativo (plural)."),
        di(1, "Er hat mit seinem Kommentar den Nagel auf den Kopf getroffen.", note="*mit seinem Kommentar*: dativo, *-em*. *den Nagel auf den Kopf*: dos acusativos masculinos con *den*. *getroffen*: participio de *treffen*."),
        # repaso intercalado
        cz(1, "Escribí *als* o *wenn*.", "Immer ___ ich ihn sehe, nimmt er mich auf den Arm.", "wenn", note="Repaso (semana 21): *immer wenn* = cada vez que. En presente es siempre *wenn*; *als* es solo para una vez en el pasado."),
        cz(0, "Escribí el relativo.", "Das ist der Kollege, ___ ich gestern die Daumen gedrückt habe.", "dem", note="Repaso (semana 24): *jemandem die Daumen drücken* pide dativo, así que el relativo es *dem* (masculino). El caso lo decide el verbo de la relativa, no *der Kollege*."),
        tr(2, "Ahorro plata para que mis hijos puedan estudiar.", "Ich spare Geld, damit meine Kinder studieren können.", ["Ich spare, damit meine Kinder studieren können.", "Ich spare Geld, damit meine Kinder studieren dürfen."], "Repaso (semana 23): otro sujeto (*meine Kinder*) → *damit*, con el verbo al final. *um … zu* solo sirve si el sujeto es el mismo."),
        cz(2, "Escribí *obwohl* o *trotzdem*.", "Er hatte kalte Füße bekommen, ___ ist er zur Hochzeit gegangen.", "trotzdem", ["trotzdem", "dennoch"], "Repaso (semana 34): el verbo (*ist*) va justo después del hueco: es *trotzdem*, adverbio en la posición 1. *obwohl* manda el verbo al final: *obwohl er kalte Füße bekommen hatte*."),
        # producción
        ty(1, "Contá en dos oraciones, en Perfekt: que ayer en la cena metiste la pata y que tu amigo no entendió nada (con *nur Bahnhof*).", "(Una cena complicada)", "Gestern bin ich beim Abendessen ins Fettnäpfchen getreten. Mein Freund hat nur Bahnhof verstanden.",
           [a + " " + b for a in ("Gestern bin ich beim Abendessen ins Fettnäpfchen getreten.", "Ich bin gestern beim Abendessen ins Fettnäpfchen getreten.", "Gestern beim Abendessen bin ich ins Fettnäpfchen getreten.")
            for b in ("Mein Freund hat nur Bahnhof verstanden.", "Meine Freundin hat nur Bahnhof verstanden.", "Und mein Freund hat nur Bahnhof verstanden.", "Mein Freund hat mal wieder nur Bahnhof verstanden.")],
           "*treten* (pisar) va con *sein*: *bin … getreten*; *verstehen* tiene objeto y va con *haben*. En el modismo solo se conjuga el verbo: *ins Fettnäpfchen* y *nur Bahnhof* no cambian."),
        # lo que la lección explicaba y casi no se practicaba
        bl(5, cz(1, "Completá.", "Morgen habt ihr die Prüfung? Wir drücken ___ die Daumen! (a ustedes)", "euch", note="El pronombre cambia con la persona: *euch die Daumen drücken*.")),
        bl(5, ch(1, "Elegí la forma correcta.", "Ich bin gestern leider ins Fettnäpfchen ___.", "getreten", ["getreten", "gegangen", "gefallen"], "El modismo es fijo: *ins Fettnäpfchen **treten***.")),
        bl(5, ch(1, "Elegí la forma correcta.", "Nach drei Stunden Warten ___ ich die Nase voll.", "hatte", ["hatte", "war", "wurde"], "*Die Nase voll **haben***: el verbo se conjuga, lo demás no.")),
        bl(5, cz(1, "Completá.", "Kannst du nicht ein Auge ___? Es war nur ein kleiner Fehler. (hacer la vista gorda)", "zudrücken", note="Con *kannst*, el verbo va entero al final: *zudrücken*.")),
        # lo que piden los programas oficiales y no estaba
        bl(9, ch(2, "Elegí la forma correcta.", "Nach zwölf Stunden Arbeit war ich ___.", "todmüde", ["todmüde", "steinreich", "kinderleicht"], "Muerto de cansancio → *todmüde*.")),
        bl(9, ch(2, "Elegí la forma correcta.", "Mach das Licht an, hier ist es ___!", "stockdunkel", ["stockdunkel", "blitzschnell", "nagelneu"], "Una boca de lobo → *stockdunkel*.")),
        bl(9, ch(2, "Elegí la forma correcta.", "Er hat drei Häuser und ein Schloss: Er ist ___.", "steinreich", ["steinreich", "eiskalt", "todmüde"], "Forrado en plata → *steinreich*.")),
        bl(9, cz(2, "Completá.", "Ich habe das Auto gestern gekauft, es ist ___. (cero kilómetro)", "nagelneu", note="Nuevo como un clavo sin usar.")),
        bl(9, cz(2, "Completá.", "Die Prüfung war ___: Alle haben bestanden. (un juego de chicos)", "kinderleicht", note="*Leicht* con chicos adelante.")),
        bl(9, cz(2, "Completá.", "Das Wasser war ___, keiner wollte rein. (como el hielo)", "eiskalt", note="*Kalt* con hielo adelante.")),
        bl(9, fx(2, "Ich war gestern Abend sehr todmüde.", "sehr todmüde", "todmüde", "lexico", "Ya está reforzado: no lleva *sehr*.")),
        # más práctica (4.6)
        bl(5, ch(1, "Elegí la forma correcta.", "Morgen hast du die Prüfung: Ich drücke ___ die Daumen!", "dir", ["dir", "dich", "du"], "*Jemand**em*** die Daumen drücken → *dir*.")),
        bl(5, cz(1, "Completá.", "Kannst du nicht ein Auge ___? (hacer la vista gorda)", "zudrücken", note="El separable, junto y al final: *zudrücken*.")),
    ],
}
