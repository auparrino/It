# -*- coding: utf-8 -*-
"""Semana 46 — Das ist ja doch … (C1): partículas modales para sonar natural en la conversación."""
from itertools import product

from base import q, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


def V(*parts):
    """Todas las combinaciones: cada parte es un texto fijo o una lista de variantes."""
    return ["".join(p) for p in product(*[[x] if isinstance(x, str) else x for x in parts])]


WEEK = {
    "week": 46,
    "title": "Das ist ja doch …",
    "level": "C1",
    "focus": "Las palabritas que no se traducen pero cambian todo: las partículas modales que hacen que tu alemán suene humano.",
    "fare": "Sonar natural en la conversación: suavizar pedidos, mostrar sorpresa, reprochar con onda, tranquilizar y preguntar con interés.",
    "tema": "Partículas modales: ja, doch, mal, eben, halt, wohl, schon, denn, eigentlich, bloß / nur, ruhig, etwa; posición y combinaciones",
    "keys": [
        "Las partículas modales no cambian la información sino el **tono**: sorpresa, reproche, ánimo, impaciencia.",
        "Van en el **campo medio**, sin acento, nunca solas en la posición 1.",
        "*ja* = ya lo sabemos / ¡mirá vos!; *doch* = reproche o insistencia: *Das habe ich dir doch gesagt!*",
        "*mal* suaviza un pedido: *Kannst du mal kommen?*",
        "*eben / halt* = es lo que hay: *Das ist halt so*.",
        "*denn* en preguntas = interés: *Was ist denn los?*",
        "*bloß / nur* advierten: *Mach bloß keinen Fehler!*",
    ],
    "lesson": {
        "intro": "Tu alemán ya es correcto, pero ¿suena alemán? La diferencia está muchas veces en palabritas como *ja, doch, mal, halt*: no agregan información, pero dicen cómo te sentís. Esta semana, las partículas modales más usadas y cómo combinarlas.",
        "parts": [
            {"h": "Lo básico: ja, doch, mal", "blocks": [0, 1, 2]},
            {"h": "Resignarse, suponer, tranquilizar", "blocks": [3, 4]},
            {"h": "Preguntar, advertir y combinar", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Qué son las partículas modales",
                "r": "Son palabras chiquitas (*ja, doch, mal, halt, denn…*) que **no cambian la información** de la oración, sino la **actitud** del que habla. Sin ellas tu alemán es correcto, pero suena a manual. En castellano hacemos lo mismo con «che», «pero si…», «a ver», «dale», «y bueno». Tres reglas: van en el **campo medio** (después del verbo conjugado y, en general, después de los pronombres), **no llevan acento** y **nunca** van solas en la posición 1.",
                "table": {"head": ["Sin partícula", "Con partícula", "Matiz"], "rows": [
                    ["Komm her.", "Komm doch mal her.", "más amable, invitación"],
                    ["Was ist los?", "Was ist denn los?", "interés, preocupación"],
                    ["Das ist teuer.", "Das ist ja teuer!", "sorpresa"],
                    ["Das ist so.", "Das ist halt so.", "resignación"],
                ]},
                "ex": [
                    ["Du bist *ja* schon da!", "¡Ah, ya llegaste! (sorpresa)"],
                    ["Wo bleibst du *denn*?", "¿Pero dónde estás? (impaciencia)"],
                ],
                "warn": "Muchas de estas palabras tienen **otro** significado con acento o en otra posición: *ja* (sí), *doch* (sí, ante una pregunta negativa), *eben* (plano; recién), *schon* (ya), *denn* (porque). Como partículas, no se traducen así.",
                "tip": "Escuchá una serie o un podcast en alemán prestando atención solo a estas palabritas: aparecen en casi cada oración.",
                "q": [
                    q("¿Dónde va una partícula modal?", "en el campo medio, después del verbo conjugado", ["en el campo medio, después del verbo conjugado", "siempre en la posición 1", "al final, después de todo"]),
                    q("*Was ist denn los?* suena…", "interesado o preocupado", ["interesado o preocupado", "más formal", "más distante y frío"],
                      why="*denn* en una pregunta muestra interés: «¿qué pasa?». No la hace ni formal ni fría."),
                ],
            },
            {
                "h": "ja y doch",
                "r": "***ja*** marca algo que los dos **ya saben** (*Du weißt ja …* = como sabés) o una **sorpresa** en una exclamación (*Das ist ja toll!*). ***doch*** es más combativo: **recuerda** algo que el otro debería saber (a veces con reproche), **insiste** en una invitación o pide **confirmación** esperando un sí.",
                "table": {"head": ["Partícula", "Uso", "Ejemplo"], "rows": [
                    ["ja", "conocimiento compartido", "Du weißt ja, dass ich kein Fleisch esse."],
                    ["ja", "sorpresa", "Du bist ja ganz nass!"],
                    ["doch", "recordar, reprochar", "Das habe ich dir doch gestern gesagt!"],
                    ["doch", "invitar, insistir (imperativo)", "Setz dich doch!"],
                    ["doch", "confirmación esperando un sí", "Du kommst doch morgen, oder?"],
                ]},
                "ex": [
                    ["Das ist *ja* unglaublich!", "¡Pero es increíble!"],
                    ["Er wohnt *ja* in Hamburg, also kann er nicht kommen.", "Como (ya sabemos) vive en Hamburgo, no puede venir."],
                    ["Ich habe *doch* keine Zeit!", "¡Pero si no tengo tiempo!"],
                    ["Nimm *doch* noch ein Stück Kuchen!", "¡Dale, servite otro pedazo de torta!"],
                ],
                "warn": "El *doch* partícula no es el de las respuestas: *Kommst du nicht? – Doch!* (¡sí!) lleva acento y va solo. En *Ich habe doch keine Zeit*, *doch* no lleva acento.",
                "tip": "Nuestro «¡pero si…!» de queja (*¡Pero si te lo dije!*) es casi siempre *doch*: *Ich habe es dir doch gesagt!*",
                "q": [
                    q("«¡Pero si te lo dije ayer!»", "Ich habe es dir doch gestern gesagt!", ["Ich habe es dir doch gestern gesagt!", "Ich habe es dir ja gestern nicht gesagt!", "Ich habe doch es dir gestern gesagt!"]),
                    q("*Du bist ja ganz blass!* expresa…", "sorpresa", ["sorpresa", "un reproche", "una suposición"],
                      why="*ja* en una exclamación es «¡pero mirá!»: recién lo notaste. No reprocha nada."),
                ],
            },
            {
                "h": "mal (y doch mal)",
                "r": "***mal*** viene de *einmal* y **suaviza** pedidos e imperativos: les quita peso, como nuestro «a ver», «un toque» o «dale». Combinado con *doch* (*doch mal*), suena a sugerencia amistosa.",
                "ex": [
                    ["Kannst du *mal* kurz kommen?", "¿Podés venir un toque?"],
                    ["Guck *mal*!", "¡Mirá!"],
                    ["Zeig *mal* her!", "¡A ver, mostrame!"],
                    ["Ruf ihn *doch mal* an!", "¡Dale, llamalo!"],
                    ["Probier *doch mal* den Käse!", "¡Probá el queso, dale!"],
                ],
                "warn": "El orden es fijo: ***doch mal***, nunca *mal doch*. Y *mal* no es nuestro «mal» (eso es *schlecht*): es lo que queda de *einmal*.",
                "tip": "Un imperativo seco (*Komm her!*) puede sonar a orden militar. *Komm mal her!* es lo que dice cualquiera.",
                "q": [
                    q("¿Qué orden es correcto?", "Ruf doch mal an!", ["Ruf doch mal an!", "Ruf mal doch an!", "Ruf an doch mal!"]),
                    q("*Kannst du mal das Fenster aufmachen?* suena…", "como un pedido amable y casual", ["como un pedido amable y casual", "como una orden seca", "como una pregunta sobre si sos capaz de abrirla"]),
                ],
            },
            {
                "h": "eben y halt: es lo que hay",
                "r": "***eben*** y ***halt*** presentan algo como **evidente o inevitable**: no hay nada que discutir. Son casi sinónimos: *halt* es más coloquial y del sur (Baviera, Austria, Suiza); *eben*, más del norte y algo más neutro. Con imperativo dan un consejo resignado: «y bueno, entonces…».",
                "ex": [
                    ["Das ist *halt* so.", "Y bueno, es así."],
                    ["Er ist *eben* ein Perfektionist.", "Y, es un perfeccionista (qué le vas a hacer)."],
                    ["Wenn der Bus nicht kommt, nimm *eben* ein Taxi.", "Si no viene el colectivo, tomate un taxi y listo."],
                    ["Ich habe *halt* keine Lust.", "Y bueno, no tengo ganas."],
                ],
                "warn": "*eben* también es adjetivo (plano: *eine ebene Fläche*) y adverbio de tiempo (*Er ist eben gegangen* = se acaba de ir). El contexto decide.",
                "tip": "*Pech gehabt, das ist eben so.* Esa resignación tan alemana es tu *eben* / *halt*.",
                "q": [
                    q("«Y bueno, es así.»", "Das ist halt so.", ["Das ist halt so.", "Das ist mal so.", "Das ist denn so."]),
                    q("*halt* suena sobre todo…", "coloquial y del sur", ["coloquial y del sur", "formal y escrito", "antiguo"]),
                ],
            },
            {
                "h": "wohl y schon: suponer y tranquilizar",
                "r": "***wohl*** marca una **suposición**: «seguramente», «debe de». ***schon***, sin acento, **tranquiliza** (*Das wird schon klappen* = ya va a salir bien) o **concede** algo antes de un *aber* (*Das ist schon richtig, aber …*).",
                "ex": [
                    ["Er ist *wohl* krank, er geht nicht ans Telefon.", "Debe de estar enfermo, no atiende el teléfono."],
                    ["Sie hat *wohl* den Zug verpasst.", "Seguramente perdió el tren."],
                    ["Keine Sorge, das wird *schon* klappen.", "Tranqui, ya va a salir bien."],
                    ["Das ist *schon* richtig, aber es ist zu teuer.", "Eso es cierto, sí, pero es demasiado caro."],
                    ["Du wirst *schon* sehen.", "Ya vas a ver."],
                ],
                "warn": "*Er ist schon da* (tiempo) = ya está acá. *Das wird schon* (partícula) = va a salir bien. Y *wohl* no es «bien» (eso es *gut*): *Er ist wohl zu Hause* = probablemente está en casa.",
                "tip": "*wohl* se parece a los modales de suposición de la semana 37: *Er ist wohl krank* ≈ *Er dürfte krank sein*.",
                "q": [
                    q("*Er ist wohl müde.* significa…", "Seguramente está cansado.", ["Seguramente está cansado.", "Está bien cansado.", "Ya está cansado."],
                      why="*wohl* es una suposición: «debe de estar». *schon* sería «ya»."),
                    q("Tu amigo está nervioso por un examen. Le decís…", "Das schaffst du schon!", ["Das schaffst du schon!", "Das schaffst du halt!", "Das schaffst du etwa!"],
                      why="Ese *schon* tranquiliza: «vas a ver que podés». *halt* sería resignarse."),
                ],
            },
            {
                "h": "denn y eigentlich: preguntar con interés",
                "r": "En las **preguntas**, ***denn*** muestra interés, cercanía o impaciencia: en el habla es casi obligatorio, y sin él la pregunta puede sonar seca. ***eigentlich*** («en realidad») hace la pregunta **casual** o cambia de tema: «che, y …».",
                "ex": [
                    ["Wie heißt du *denn*?", "¿Y cómo te llamás?"],
                    ["Was ist *denn* hier los?", "¿Qué pasa acá?"],
                    ["Wo warst du *denn* so lange?", "¿Pero dónde estuviste tanto tiempo?"],
                    ["Wie alt bist du *eigentlich*?", "Che, ¿y cuántos años tenés?"],
                    ["Was machst du *eigentlich* beruflich?", "¿Y vos de qué trabajás, en realidad?"],
                ],
                "warn": "*denn* como partícula va **solo en preguntas**. En una afirmación, *denn* es el conector «porque» (semana 18) y va en posición 0: *Ich bleibe zu Hause, denn ich bin krank*.",
                "tip": "Combinados: *Wie heißt du denn eigentlich?*: primero *denn*, después *eigentlich*.",
                "q": [
                    q("¿En qué tipo de oración *denn* es partícula modal?", "en preguntas", ["en preguntas", "en órdenes", "en afirmaciones"]),
                    q("«Che, ¿y vos dónde vivís?» (cambio de tema)", "Wo wohnst du eigentlich?", ["Wo wohnst du eigentlich?", "Wo wohnst du halt?", "Wo wohnst du eben?"]),
                ],
            },
            {
                "h": "bloß, nur, ruhig, etwa",
                "r": "***bloß*** y ***nur*** **advierten** en los imperativos («¡ni se te ocurra!») e **intensifican** preguntas y deseos. ***ruhig*** da **permiso** («tranquilo, hacelo nomás»). ***etwa***, en una pregunta de sí o no, muestra **sorpresa negativa**: esperás que no sea así.",
                "table": {"head": ["Partícula", "Uso", "Ejemplo"], "rows": [
                    ["bloß / nur", "advertencia", "Mach bloß keinen Fehler!"],
                    ["bloß / nur", "pregunta desesperada", "Wo ist bloß mein Schlüssel?"],
                    ["nur / bloß", "deseo irreal", "Wenn ich nur mehr Zeit hätte!"],
                    ["ruhig", "permiso, ánimo", "Du kannst ruhig mitkommen."],
                    ["etwa", "sorpresa negativa", "Hast du etwa schon gegessen?"],
                ]},
                "ex": [
                    ["Sei *bloß* vorsichtig!", "¡Tené mucho cuidado, eh!"],
                    ["Was hat er sich *nur* dabei gedacht?", "¿Qué se le habrá cruzado por la cabeza?"],
                    ["Frag *ruhig*, wenn du etwas nicht verstehst.", "Preguntá nomás si no entendés algo."],
                    ["Bist du *etwa* schon müde?", "¿No me digas que ya estás cansado?"],
                ],
                "warn": "*ruhig* como adjetivo es «tranquilo, silencioso» (*ein ruhiges Zimmer*). Como partícula da permiso: *Iss ruhig!* = comé nomás, no hay problema.",
                "tip": "*etwa* fuera de las preguntas es «aproximadamente» (*etwa zehn Leute*). En *Bist du etwa krank?* es partícula: «¿no me digas que…?».",
                "q": [
                    q("«¡Ni se te ocurra llegar tarde!»", "Komm bloß nicht zu spät!", ["Komm bloß nicht zu spät!", "Komm ruhig zu spät!", "Komm etwa zu spät!"]),
                    q("*Du kannst ruhig das Fenster aufmachen.* significa…", "Abrí la ventana nomás, no hay problema.", ["Abrí la ventana nomás, no hay problema.", "Abrí la ventana sin hacer ruido.", "Tenés que abrir la ventana."]),
                ],
            },
            {
                "h": "Combinar partículas",
                "r": "En la conversación real se juntan dos o tres. El **orden** es bastante fijo: *ja* antes de *doch*, *doch* antes de *mal*, *denn* antes de *eigentlich*. Y van detrás de los pronombres, pero delante de *nicht* y de lo que querés destacar.",
                "table": {"head": ["Combinación", "Ejemplo", "Matiz"], "rows": [
                    ["ja doch", "Das ist ja doch nicht so schwer!", "sorpresa: al final no era tan difícil"],
                    ["doch mal", "Komm doch mal vorbei!", "invitación amistosa"],
                    ["halt mal", "Probier es halt mal!", "y bueno, probá"],
                    ["denn eigentlich", "Was willst du denn eigentlich?", "¿pero qué querés, en realidad?"],
                    ["doch nur / doch bloß", "Ich wollte doch nur helfen!", "¡pero si solo quería ayudar!"],
                    ["ja wohl", "Das ist ja wohl nicht dein Ernst!", "indignación: ¡no puede ser en serio!"],
                ]},
                "ex": [
                    ["Das ist *ja doch* nicht so schwer.", "Al final no es tan difícil, ¿eh?"],
                    ["Du hast es mir *ja* gar nicht erzählt!", "¡Pero si no me lo contaste!"],
                ],
                "warn": "No llenes de partículas un texto formal: en una carta (semana 45) o en un informe sobran. Son de la **lengua hablada** y de los mensajes entre conocidos.",
                "tip": "Si dudás, empezá por tres combinaciones seguras: *doch mal* (invitar), *ja wohl* (indignarte) y *denn eigentlich* (preguntar).",
                "q": [
                    q("¿Qué orden es correcto?", "Komm doch mal vorbei!", ["Komm doch mal vorbei!", "Komm mal doch vorbei!", "Komm vorbei doch mal!"]),
                    q("*Das ist ja wohl nicht dein Ernst!* expresa…", "indignación", ["indignación", "sorpresa agradable", "una suposición neutra"],
                      why="*ja wohl* + *nicht dein Ernst*: «no me vas a decir que va en serio». Es enojo."),
                ],
            },
        ],
    },
    "vocab": [
        ["doch", "pero si… (partícula: reproche, insistencia); sí (ante pregunta negativa)", "Das habe ich dir doch gesagt!"],
        ["mal", "a ver, un toque (partícula que suaviza)", "Kannst du mal kurz kommen?"],
        ["halt", "y bueno, es así (partícula, coloquial)", "Das ist halt so."],
        ["eben", "y bueno, es así (partícula); recién; plano", "Dann nimmst du eben den Bus."],
        ["wohl", "seguramente, debe de (partícula)", "Er ist wohl schon nach Hause gegangen."],
        ["bloß", "ni se te ocurra (advertencia); solo", "Sag bloß nichts zu Mama!"],
        ["eigentlich", "en realidad; che, y… (en preguntas)", "Wie alt bist du eigentlich?"],
        ["sowieso", "de todos modos, igual", "Ich wollte sowieso gerade gehen."],
        ["etwa", "¿no me digas que…? (partícula); aproximadamente", "Hast du etwa alles allein gegessen?"],
        ["übrigens", "por cierto, a propósito", "Übrigens, hast du morgen Zeit?"],
        ["schließlich", "al fin y al cabo; finalmente", "Ich muss ja nicht mitkommen, ich bin schließlich erwachsen."],
        ["die Modalpartikel", "la partícula modal", "Ohne Modalpartikeln klingt Deutsch oft sehr steif."],
        ["der Tonfall", "el tono (de voz)", "Ihr Tonfall war ziemlich unfreundlich."],
        ["gelassen", "sereno, tranquilo", "Sie bleibt immer gelassen, auch im Stress."],
        ["vorwurfsvoll", "en tono de reproche", "Sie sah mich vorwurfsvoll an."],
    ],
    "items": [
        # parte 0 — ja, doch, mal
        ch(0, "Elegí la partícula («¡pero si te lo dije!»).", "Ich habe es dir ___ gesagt!", "doch", ["doch", "etwa", "denn"], "Recordar con reproche: *doch*."),
        ch(0, "Elegí la partícula (sorpresa).", "Du bist ___ ganz nass! Regnet es?", "ja", ["ja", "wohl", "denn"], "Sorpresa en exclamación: *ja*."),
        ch(0, "Elegí la partícula (pedido suave).", "Kannst du ___ kurz das Fenster zumachen?", "mal", ["mal", "ja", "doch"], "*mal* suaviza el pedido: un toque."),
        ch(0, "Elegí la partícula (invitación insistente).", "Nimm ___ noch ein Stück Kuchen!", "doch", ["doch", "etwa", "denn"], "Insistir en una invitación: *doch*."),
        ch(0, "Elegí el orden correcto.", "Ruf ihn ___ an!", "doch mal", ["doch mal", "mal doch", "denn mal"], "Orden fijo: *doch mal*."),
        ch(0, "Elegí la partícula (algo que los dos saben).", "Du weißt ___, dass ich kein Fleisch esse.", "ja", ["ja", "wohl", "denn"], "Conocimiento compartido: *ja* (como sabés)."),
        ch(0, "¿En cuál *doch* es partícula modal?", "Elegí la oración.", "Das ist doch klar!", ["Das ist doch klar!", "Kommst du nicht? – Doch!", "Ich wollte gehen, doch es regnete."], "Sin acento y en el campo medio: partícula. Las otras son respuesta (¡sí!) y conector (pero)."),
        ch(0, "*Komm mal her!* comparado con *Komm her!* suena…", "Komm mal her!", "más amable", ["más amable", "más enojado", "más formal"], "*mal* quita peso a la orden."),
        cz(0, "Escribí la partícula (sorpresa).", "Du bist ___ schon da! Ich dachte, du kommst erst um acht.", "ja", note="Exclamación de sorpresa ante algo que recién notás: *ja*."),
        cz(0, "Escribí una partícula (invitación).", "Setz dich ___!", "doch", ["doch", "ruhig", "doch mal"], "*Setz dich doch!* (insistencia amable) o *Setz dich ruhig!* (permiso)."),
        cz(0, "Escribí la partícula («¡mirá!»).", "Guck ___! Da ist ein Eichhörnchen.", "mal", note="*Guck mal!* = ¡mirá!", accept=["mal", "doch mal"]),
        cz(0, "Escribí la partícula («¡pero si no tengo tiempo!»).", "Ich habe ___ keine Zeit! Das weißt du doch.", "doch", ["doch", "ja"], "Recordar algo obvio: *doch* (o *ja*)."),
        tr(0, "¡Mirá! (vos, con partícula)", "Guck mal!", ["Guck mal!", "Schau mal!", "Sieh mal!"], "Imperativo + *mal*."),
        tr(0, "¡Pero si ya lo sabés!", "Du weißt es doch schon!",
           V(["Du weißt es", "Du weißt das", "Das weißt du"], " ", ["doch", "ja"], " schon!")
           + V(["Du weißt es", "Du weißt das", "Das weißt du"], " ", ["doch", "ja"], "!"),
           "Recordar algo sabido: *doch* (o *ja*)."),
        li(0, "doch", ["doch", "Dach", "dich"], "*doch* (partícula; sí), *das Dach* (el techo), *dich* (te)."),
        # parte 1 — eben, halt, wohl, schon
        ch(1, "Elegí la partícula («tomate un taxi y listo»).", "Wenn der Bus nicht kommt, nimm ___ ein Taxi.", "eben", ["eben", "etwa", "denn"], "Consejo resignado: *eben* (o *halt*)."),
        ch(1, "Elegí la partícula (suposición).", "Er ist ___ krank, er geht nicht ans Telefon.", "wohl", ["wohl", "etwa", "denn"], "Suposición: *wohl* = debe de."),
        ch(1, "Elegí la partícula (tranquilizar).", "Keine Sorge, das wird ___ klappen.", "schon", ["schon", "etwa", "mal"], "*schon* tranquiliza: ya va a salir bien."),
        ch(1, "Elegí la partícula (resignación).", "Ich habe ___ keine Lust, was soll ich machen?", "halt", ["halt", "etwa", "denn"], "Es lo que hay: *halt*."),
        ch(1, "¿Qué significa?", "Sie hat wohl den Zug verpasst.", "Seguramente perdió el tren.", ["Seguramente perdió el tren.", "Le vino bien perder el tren.", "Esta vez sí perdió el tren."], "*wohl* = suposición."),
        ch(1, "Elegí la partícula (concesión antes de *aber*).", "Das ist ___ richtig, aber es ist zu teuer.", "schon", ["schon", "etwa", "mal"], "*schon …, aber*: concedés y después objetás."),
        ch(1, "*halt* y *eben* como partículas son…", "Das ist halt so. / Das ist eben so.", "casi sinónimos: «es lo que hay»", ["casi sinónimos: «es lo que hay»", "opuestos: aceptás o te quejás", "formas viejas del verbo *halten*"], "*halt* más coloquial y del sur; *eben* más del norte."),
        cz(1, "Escribí la partícula (resignación).", "Das ist ___ so.", "halt", ["halt", "eben", "nun mal", "nun einmal", "einfach"], "*Das ist halt so* / *Das ist eben so*. También *Das ist nun mal so*."),
        cz(1, "Escribí la partícula (es lo que hay).", "Er ist ___ ein Perfektionist, da kann man nichts machen.", "eben", ["eben", "halt", "nun mal", "nun einmal", "einfach"], "*eben* / *halt*: algo inevitable."),
        cz(1, "Escribí la partícula («ya vas a ver»).", "Du wirst ___ sehen!", "schon", note="*Du wirst schon sehen* = ya vas a ver.", accept=["schon", "ja", "noch"]),
        cz(1, "Escribí la partícula (suposición).", "Sie ist ___ schon zu Hause.", "wohl", ["wohl", "sicher", "bestimmt", "wahrscheinlich"], "*wohl* = seguramente (también *sicher, bestimmt, wahrscheinlich*)."),
        cz(1, "Escribí la partícula (ánimo).", "Keine Angst, das schaffst du ___!", "schon", note="*schon* = vas a poder, tranquilo.", accept=["schon", "doch"]),
        tr(1, "Y bueno, no tengo ganas.", "Ich habe halt keine Lust.",
           V(["Ich habe", "Ich hab"], " ", ["halt", "eben"], " keine Lust."),
           "Resignación: *halt* / *eben*."),
        tr(1, "Él debe de estar enfermo. (con partícula)", "Er ist wohl krank.", ["Er ist wohl krank.", "Er ist wohl gerade krank.", "Er wird wohl krank sein."], "Suposición con *wohl*."),
        ty(1, "Escribí en alemán, con *klappen*.", "«Ya va a salir bien.»", "Das wird schon klappen.", ["Das wird schon klappen.", "Es wird schon klappen.", "Das klappt schon."], "*schon* tranquiliza."),
        # parte 2 — denn, eigentlich, bloß, nur, ruhig, etwa, combinaciones
        ch(2, "Elegí la partícula (pregunta con interés).", "Was ist ___ hier los?", "denn", ["denn", "halt", "ruhig"], "En preguntas: *denn*."),
        ch(2, "Elegí la partícula (cambio de tema, casual).", "Wie alt bist du ___?", "eigentlich", ["eigentlich", "eben", "ruhig"], "*eigentlich* en preguntas: «che, y…»."),
        ch(2, "Elegí la partícula (advertencia).", "Mach ___ keinen Fehler!", "bloß", ["bloß", "ruhig", "eben"], "*bloß* advierte: ¡ni se te ocurra!"),
        ch(2, "Elegí la partícula (permiso).", "Du kannst ___ mitkommen, wir haben Platz.", "ruhig", ["ruhig", "bloß", "etwa"], "*ruhig* = nomás, sin problema."),
        ch(2, "Elegí la partícula (sorpresa negativa).", "Hast du ___ schon gegessen? Ich habe extra gekocht!", "etwa", ["etwa", "ruhig", "halt"], "*etwa* en pregunta: ¿no me digas que…?"),
        ch(2, "Elegí el orden correcto.", "Was willst du ___?", "denn eigentlich", ["denn eigentlich", "eigentlich denn", "mal denn"], "Orden: *denn* antes de *eigentlich*."),
        ch(2, "Elegí la combinación (indignación).", "Das ist ___ nicht dein Ernst!", "ja wohl", ["ja wohl", "wohl ja", "mal ja"], "*ja wohl* = ¡no puede ser en serio!"),
        ch(2, "¿En cuál *denn* es partícula modal?", "Elegí la oración.", "Wo bist du denn?", ["Wo bist du denn?", "Ich bleibe hier, denn ich bin müde.", "Er arbeitet mehr denn je."], "Partícula = en una pregunta. En la segunda es «porque»; en la tercera, *mehr denn je* = más que nunca."),
        cz(2, "Escribí una partícula (pregunta desesperada).", "Wo ist ___ mein Schlüssel?", "bloß", ["bloß", "nur", "denn"], "*bloß / nur* intensifican la pregunta (también *denn*)."),
        cz(2, "Escribí la partícula (deseo irreal).", "Wenn ich ___ mehr Zeit hätte!", "nur", ["nur", "bloß", "doch", "doch nur", "doch bloß"], "Deseo con Konjunktiv II: *wenn ich nur …!*"),
        cz(2, "Escribí la partícula (permiso).", "Frag ___, wenn du etwas nicht verstehst.", "ruhig", ["ruhig", "einfach"], "*ruhig* = preguntá nomás."),
        cz(2, "Escribí la partícula que falta (corrige lo que pensabas: «al final no…»).", "Das ist ja ___ nicht so schwer, wie ich dachte.", "doch", ["doch", "gar"], note="*ja doch*: al final no era tan difícil. Con *gar nicht* sería «para nada»."),
        tr(2, "¿Y cómo te llamás? (con partícula)", "Wie heißt du denn?", ["Wie heißt du denn?", "Wie heißt du eigentlich?", "Wie heißt du denn eigentlich?", "Und wie heißt du denn?", "Und wie heißt du eigentlich?", "Und wie heißt du denn eigentlich?"], "En preguntas: *denn* (o *eigentlich*)."),
        tr(2, "¡Pero si solo quería ayudar!", "Ich wollte doch nur helfen!",
           V("Ich wollte ", ["doch", "ja"], " ", ["nur", "bloß"], " helfen!"),
           "*doch nur*: ¡pero si solo…!"),
        ty(2, "Agregá dos partículas para una invitación amistosa.", "Komm vorbei!", "Komm doch mal vorbei!", note="*doch mal*, en ese orden."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Komm mal doch vorbei!", "mal doch", "doch mal", "orden", "Cuando se juntan, *doch* va antes que *mal*: *Komm doch mal vorbei!* Al revés suena raro a cualquier alemán, aunque cada partícula esté bien usada."),
        fx(2, "Wo denn wohnst du jetzt?", "denn wohnst du", "wohnst du denn", "orden", "Las partículas van en el campo medio, nunca antes del verbo: *Wo wohnst du denn jetzt?* El *denn* va detrás del verbo y del pronombre, no pegado a la palabra interrogativa."),
        fx(2, "Das ist nicht ja so schlimm.", "nicht ja", "ja nicht", "orden", "Las partículas van delante de *nicht*: *Das ist ja nicht so schlimm*. El *nicht* queda pegado a lo que niega (*so schlimm*)."),
        # dictado
        di(1, "Das wird schon klappen, du hast ja einen guten Plan.", note="*einen guten Plan*: acusativo masculino, *-en* en las dos palabras. *schon* (tranquilizar) y *ja* (ya lo sabemos) van sin acento, por eso cuesta oírlos."),
        di(0, "Gib mir doch mal den kleinen Schlüssel!", note="*mir* (dativo) y *den kleinen Schlüssel* (acusativo masculino, *-en* en las dos palabras). *doch mal*: primero *doch*, después *mal*."),
        # repaso intercalado
        tr(1, "Si hubieras venido, te habrías divertido.", "Wenn du gekommen wärst, hättest du Spaß gehabt.", ["Wärst du gekommen, hättest du Spaß gehabt.", "Wenn du gekommen wärest, hättest du Spaß gehabt.", "Wenn du gekommen wärst, hättest du dich amüsiert.", "Wärst du gekommen, hättest du dich amüsiert."], "Repaso (semana 30): irreal del pasado en las dos partes. *kommen* va con *sein* → *wärst gekommen*; *Spaß haben*, con *haben* → *hättest gehabt*. Cada verbo conserva su auxiliar."),
        cz(2, "Escribí la terminación del adjetivo.", "Das ist ja eine tolle Idee! Mit so einem gut___ Plan kann nichts schiefgehen.", "en", note="Repaso (semana 19): *mit* pide dativo; *einem* + masculino → *einem guten Plan*. Después de *einem*, el adjetivo va siempre con *-en*."),
        cz(1, "Escribí *weil* o *denn*.", "Ich komme halt nicht mit, ___ ich habe keine Zeit.", "denn", note="Repaso (semana 18): después del hueco viene *ich habe* (orden normal), así que es *denn*. Con *weil*, el verbo iría al final: *weil ich keine Zeit habe*."),
        cz(1, "Escribí el modal de suposición (Konjunktiv II de *dürfen*).", "Es ist schon zehn Uhr. Er ___ wohl schon zu Hause sein.", "dürfte", note="Repaso (semana 37): *dürfte* = «probablemente»: una suposición bastante segura, no un permiso. *wohl* la refuerza."),
        # producción
        ty(0, "En dos oraciones, con *ja* en la primera y *doch* en la segunda: recordale a tu amigo que el tren sale a las ocho y pedile que venga un poco antes.", "(Tu amigo siempre llega tarde)", "Der Zug fährt ja um acht. Komm doch etwas früher!",
           [a + " " + b for a in ("Der Zug fährt ja um acht.", "Der Zug fährt ja um acht Uhr.", "Du weißt ja, dass der Zug um acht fährt.", "Du weißt ja, dass der Zug um acht Uhr fährt.", "Der Zug fährt ja schon um acht.")
            for b in ("Komm doch etwas früher!", "Komm doch ein bisschen früher!", "Komm doch bitte etwas früher!", "Komm doch früher!", "Komm doch etwas früher.", "Komm doch ein bisschen früher.")],
           "*ja* = algo que los dos ya saben; va en el campo medio, después del verbo. *doch* en el imperativo insiste con buena onda. Ninguna de las dos va en la posición 1."),
    ],
}
