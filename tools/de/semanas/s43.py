# -*- coding: utf-8 -*-
"""Semana 43 — Als ob nichts wäre (C1): als ob / als wenn, modales en Konjunktiv II pasado y es sei denn."""
from itertools import product

from base import q, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


def V(*parts):
    """Todas las combinaciones: cada parte es un texto fijo o una lista de variantes."""
    return ["".join(p) for p in product(*[[x] if isinstance(x, str) else x for x in parts])]


WEEK = {
    "week": 43,
    "title": "Als ob nichts wäre",
    "level": "C1",
    "focus": "El Konjunktiv II en su versión más fina: comparar con lo irreal, reprochar lo que no se hizo y poner condiciones con *es sei denn*.",
    "fare": "Describir a alguien que actúa como si nada, reprocharle (y reprocharte) lo que habría que haber hecho, y anunciar la única excepción a un plan.",
    "tema": "als ob / als wenn / als + Konjunktiv II presente y pasado, modales en Konjunktiv II pasado (hätte machen sollen), es sei denn, zu … als dass; reproches",
    "keys": [
        "*als ob* + Konjunktiv II: *Er tut so, als ob er alles wüsste* (al mismo tiempo).",
        "Para algo anterior, Konjunktiv II pasado: *Sie sieht aus, als ob sie nicht geschlafen hätte*.",
        "Sin *ob*, el verbo va pegado a *als*: *als wäre nichts passiert*.",
        "Reproches: *Du hättest anrufen sollen / können / müssen*: *hätte* + dos infinitivos.",
        "En la subordinada, *hätte* va **antes** de los dos infinitivos: *…, dass ich hätte anrufen sollen*.",
        "*es sei denn* = a menos que, con indicativo: *Wir kommen, es sei denn, es regnet*.",
    ],
    "lesson": {
        "intro": "Hay gente que actúa como si nada hubiera pasado, y hay cosas que tendríamos que haber hecho y no hicimos. Para las dos cosas el alemán usa el Konjunktiv II, con algunas construcciones que a nivel C1 tenés que dominar.",
        "parts": [
            {"h": "Como si: als ob, als wenn, als", "blocks": [0, 1, 2]},
            {"h": "Lo que tendrías que haber hecho", "blocks": [3, 4, 5, 8, 9]},
            {"h": "Excepciones y consecuencias irreales", "blocks": [6, 7]},
        ],
        "blocks": [
            {
                "h": "als ob / als wenn: comparar con lo que no es",
                "r": "En la semana 30 viste *als ob* con el Konjunktiv II presente. Repaso: *als ob* (o *als wenn*, igual de correcto) compara con algo **irreal o dudoso**: «como si». Es subordinante, el verbo va al **final** y va en **Konjunktiv II** cuando la comparación es **simultánea**. Lo típico: *so tun, als ob* («hacer como si») y *aussehen / klingen / sich anfühlen, als ob*.",
                "ex": [
                    ["Er tut so, *als ob* er alles *wüsste*.", "Hace como si supiera todo."],
                    ["Du redest, *als wenn* du der Chef *wärst*.", "Hablás como si fueras el jefe."],
                    ["Es fühlt sich an, *als ob* ich schon ewig hier *wohnen würde*.", "Se siente como si viviera acá desde siempre."],
                    ["Er gibt das Geld aus, *als ob* er Millionär *wäre*.", "Gasta la plata como si fuera millonario."],
                ],
                "warn": "En castellano «como si» va con subjuntivo imperfecto (*como si supiera*); en alemán, con Konjunktiv II: *als ob er wüsste*, no *als ob er weiß*. En el habla se oye el indicativo, y en la prensa a veces el Konjunktiv I (*als ob er alles wisse*), pero en un texto C1 lo seguro es el Konjunktiv II.",
                "tip": "Con verbos regulares usá *würde* + infinitivo (*als ob er arbeiten würde*); con *sein, haben, wissen* y los modales, la forma propia: *wäre, hätte, wüsste, könnte*.",
                "q": [
                    q("Completá: *Er tut so, als ob er krank ___.*", "wäre", ["wäre", "ist", "war"],
                      why="No está enfermo, lo hace creer: *wäre*. *ist* lo daría por cierto."),
                    q("*als wenn* es…", "lo mismo que *als ob*", ["lo mismo que *als ob*", "«cuando»", "«aunque»"],
                      why="*als wenn* también es «como si», menos usado. No tiene nada que ver con el *wenn* de «cuando»."),
                ],
            },
            {
                "h": "Como si hubiera pasado: als ob + Konjunktiv II pasado",
                "r": "Si lo que imaginás es **anterior** a la acción principal, usás el **Konjunktiv II pasado**: *hätte* / *wäre* + participio. Es nuestro «como si hubiera…». La elección entre *hätte* y *wäre* es la misma que en el Perfekt.",
                "table": {"head": ["Comparación", "Forma", "Ejemplo"], "rows": [
                    ["simultánea", "wäre / hätte / würde + inf.", "Er tut, als ob er müde wäre."],
                    ["anterior (con haben)", "hätte + participio", "Er tut, als ob er nichts gehört hätte."],
                    ["anterior (con sein)", "wäre + participio", "Sie lacht, als ob nichts passiert wäre."],
                ]},
                "ex": [
                    ["Sie sieht aus, *als ob* sie die ganze Nacht nicht *geschlafen hätte*.", "Parece como si no hubiera dormido en toda la noche."],
                    ["Er begrüßte mich, *als ob* wir uns erst gestern *gesehen hätten*.", "Me saludó como si nos hubiéramos visto recién ayer."],
                    ["Sie tat, *als ob* sie nie dort *gewesen wäre*.", "Hizo como si nunca hubiera estado ahí."],
                ],
                "warn": "*passieren, geschehen, gehen, kommen, sein* y los demás verbos que hacen el Perfekt con *sein* usan *wäre*: *als ob nichts passiert wäre*, no *passiert hätte*.",
                "q": [
                    q("Completá: *Er tut so, als ob er den Brief nie ___ hätte.*", "bekommen", ["bekommen", "bekommt", "bekäme"],
                      why="*hätte* al final pide un participio: *bekommen hätte*, «hubiera recibido»."),
                    q("Completá: *Sie redet, als ob nichts geschehen ___.*", "wäre", ["wäre", "hätte", "ist"],
                      why="*geschehen* va con *sein*: *geschehen wäre*. *ist* lo contaría como un hecho."),
                ],
            },
            {
                "h": "als + verbo: la versión sin ob",
                "r": "En el registro escrito (y en el título de esta semana) se suele omitir *ob*: entonces el **verbo conjugado** va **inmediatamente después de *als***, y el resto queda igual. El sentido no cambia.",
                "table": {"head": ["Con ob / wenn", "Sin ob"], "rows": [
                    ["als ob nichts passiert wäre", "als wäre nichts passiert"],
                    ["als ob er alles wüsste", "als wüsste er alles"],
                    ["als wenn sie krank wäre", "als wäre sie krank"],
                    ["als ob er nichts gehört hätte", "als hätte er nichts gehört"],
                ]},
                "ex": [
                    ["Er tut, *als wüsste* er alles.", "Hace como si supiera todo."],
                    ["Sie lebt weiter, *als wäre* nichts gewesen.", "Sigue con su vida como si nada."],
                    ["Er sah mich an, *als hätte* er einen Geist gesehen.", "Me miró como si hubiera visto un fantasma."],
                    ["Es klingt, *als hätte* jemand an die Tür geklopft.", "Suena como si alguien hubiera golpeado la puerta."],
                ],
                "warn": "No mezcles las dos: *als ob wäre nichts* o *als nichts passiert wäre* están mal. Con *ob*, verbo al final; sin *ob*, verbo pegado a *als*.",
                "tip": "*Als ob!*, solo y con ironía, es nuestro «¡Sí, seguro!»: *Er will pünktlich sein? Als ob!*",
                "q": [
                    q("Completá sin *ob*: *Er tut, als ___ er nichts gesehen.*", "hätte", ["hätte", "hatte", "hat"],
                      why="Sin *ob*, el verbo va enseguida y sigue imaginado: *als hätte er*. *hatte* sería un hecho."),
                    q("¿Qué oración es correcta?", "Sie lacht, als wäre nichts passiert.", ["Sie lacht, als wäre nichts passiert.", "Sie lacht, als nichts passiert wäre.", "Sie lacht, als ob wäre nichts passiert."],
                      why="Con *als* solo, el verbo va pegado. Al final va únicamente con *als ob*."),
                ],
            },
            {
                "h": "hätte + doble infinitivo",
                "r": "Para un **reproche** o un **arrepentimiento** con modal en pasado, el alemán no usa el participio del modal sino su **infinitivo**: *hätte* + infinitivo del verbo + infinitivo del modal. Es el «doble infinitivo»: *Du hättest anrufen sollen* = «tendrías que haber llamado».",
                "table": {"head": ["Modal", "Matiz", "Ejemplo"], "rows": [
                    ["sollen", "consejo o deber no cumplido", "Du hättest früher kommen sollen."],
                    ["müssen", "obligación clara (más fuerte)", "Ich hätte es wissen müssen."],
                    ["können", "posibilidad desperdiciada; reproche", "Du hättest mir helfen können!"],
                    ["nicht dürfen", "no estaba permitido / no tendría que", "Das hätte nicht passieren dürfen."],
                    ["nicht müssen", "no hacía falta", "Du hättest nicht kochen müssen."],
                ]},
                "ex": [
                    ["Wir *hätten* das Spiel gewinnen *können*.", "Podríamos haber ganado el partido."],
                    ["Sie *hätten* mich vorher fragen *müssen*.", "Me tendrían que haber preguntado antes."],
                    ["Das *hättest* du mir früher sagen *sollen*!", "¡Eso me lo tendrías que haber dicho antes!"],
                ],
                "warn": "No digas *Du hättest anrufen gesollt*: con otro verbo al lado, el modal queda en infinitivo (*sollen*). Y siempre es *hätte*, aunque el verbo principal sea de movimiento: *Du hättest kommen sollen*, nunca *wärst kommen sollen*.",
                "tip": "«¡Me podrías haber avisado!» con tono de queja = *Du hättest mir Bescheid sagen können!*: acá *können* es reproche, no una posibilidad neutra.",
                "q": [
                    q("Completá: *Du hättest früher kommen ___.*", "sollen", ["sollen", "gesollt", "sollst"],
                      why="*hätte* + dos infinitivos: *kommen sollen*. *gesollt* no aparece cuando hay otro verbo."),
                    q("Completá: *Wir ___ den früheren Zug nehmen sollen.*", "hätten", ["hätten", "wären", "würden"],
                      why="*hätte* + dos infinitivos: *nehmen sollen*. Con un modal es siempre *haben*, nunca *wäre*."),
                ],
            },
            {
                "h": "Reprochar y reprocharse",
                "r": "Los reproches se refuerzan o se suavizan con palabras chicas: *wenigstens* («por lo menos»), *lieber* («mejor»), *auch* («también»). Y para contar el reproche de otro: *jemandem etwas vorwerfen* (reprocharle algo a alguien).",
                "ex": [
                    ["Du *hättest* wenigstens anrufen *können*!", "¡Por lo menos podrías haber llamado!"],
                    ["Ich *hätte* lieber zu Hause bleiben *sollen*.", "Mejor me hubiera quedado en casa."],
                    ["Das *hättest* du dir sparen *können*.", "Te lo podrías haber ahorrado."],
                    ["Man *hätte* die Bürger früher informieren *müssen*.", "Habría que haber informado antes a los ciudadanos."],
                    ["Sie *wirft* ihm *vor*, dass er nie zuhört.", "Le reprocha que nunca escucha."],
                ],
                "warn": "*vorwerfen* lleva **dativo** de persona y acusativo de cosa: *Sie wirft* ***ihm*** *Leichtsinn vor*. Es separable: el *vor* va al final.",
                "tip": "*Das hättest du dir sparen können* es el clásico para cuando alguien hizo un comentario innecesario.",
                "q": [
                    q("¿Cómo decís «¡Por lo menos podrías haber llamado!»?", "Du hättest wenigstens anrufen können!", ["Du hättest wenigstens anrufen können!", "Du hättest wenigstens angerufen können!", "Du hättest wenigstens anrufen gekonnt!"],
                      why="Con el modal al final van dos infinitivos: *anrufen können*, no *angerufen* ni *gekonnt*."),
                    q("Completá: *Sie wirft ___ Unpünktlichkeit vor.* (a él)", "ihm", ["ihm", "ihn", "er"],
                      why="*jemandem etwas vorwerfen*: la persona, en dativo, *ihm*; el reproche, en acusativo."),
                ],
            },
            {
                "h": "En la subordinada: hätte va adelante",
                "r": "Cuando esta construcción va en una **subordinada** (*dass, weil, obwohl…*), hay una excepción famosa a la regla del verbo al final: *hätte* **no** va último, sino **antes** de los dos infinitivos.",
                "table": {"head": ["Principal", "Subordinada"], "rows": [
                    ["Ich hätte anrufen sollen.", "…, dass ich hätte anrufen sollen."],
                    ["Er hätte nicht fahren dürfen.", "…, weil er nicht hätte fahren dürfen."],
                    ["Wir hätten helfen können.", "…, obwohl wir hätten helfen können."],
                ]},
                "ex": [
                    ["Mir ist klar, dass ich früher *hätte* reagieren *sollen*.", "Tengo claro que tendría que haber reaccionado antes."],
                    ["Er ist sauer, weil wir ihn *hätten* einladen *müssen*.", "Está enojado porque lo tendríamos que haber invitado."],
                ],
                "warn": "*…, dass ich anrufen sollen hätte* está mal. El orden es: *hätte* + infinitivo + modal, todo junto al final.",
                "tip": "Pensalo como un bloque fijo de tres piezas que nunca se desarma: *hätte – machen – sollen*.",
                "more": ["Lo mismo pasa con el Perfekt de los modales en subordinada: *…, weil ich nicht habe kommen können*."],
                "q": [
                    q("¿Qué orden es correcto?", "…, dass ich hätte anrufen sollen.", ["…, dass ich hätte anrufen sollen.", "…, dass ich anrufen sollen hätte.", "…, dass ich hätte angerufen sollen."],
                      why="Con dos infinitivos al final, *hätte* se pone delante de ellos: *hätte anrufen sollen*."),
                    q("Completá: *Er ärgert sich, weil er die Wohnung ___ kaufen können.*", "hätte", ["hätte", "wäre", "würde"],
                      why="Terminan dos infinitivos, *kaufen können*: el auxiliar es *hätte*, delante de los dos."),
                ],
            },
            {
                "h": "es sei denn: a menos que",
                "r": "*es sei denn* («a menos que», «salvo que») introduce la **única excepción** a lo que acabás de decir. La fórmula está en Konjunktiv I, pero lo que sigue va en **indicativo**: con coma y orden de oración principal (verbo segundo), o con *dass* y verbo al final. Siempre va **después** de la principal.",
                "table": {"head": ["Conector", "Significado", "Orden"], "rows": [
                    ["es sei denn, …", "a menos que", "coma + verbo 2.º (o *dass* + verbo al final)"],
                    ["außer wenn …", "excepto si", "verbo al final"],
                    ["sonst …", "si no, de lo contrario", "verbo 2.º"],
                ]},
                "ex": [
                    ["Wir fahren morgen los, *es sei denn*, es regnet.", "Salimos mañana, a menos que llueva."],
                    ["Ich komme gern, *es sei denn*, ich muss länger arbeiten.", "Voy con gusto, salvo que tenga que trabajar más."],
                    ["Das Gesetz tritt im Mai in Kraft, *es sei denn, dass* das Gericht es stoppt.", "La ley entra en vigor en mayo, a menos que el tribunal la frene."],
                ],
                "warn": "En castellano «a menos que» pide subjuntivo (*a menos que llueva*). En alemán, después de *es sei denn* va **indicativo**: *es sei denn, es regnet*, no *es regne* ni *es würde regnen*.",
                "tip": "*es sei denn* no abre la oración: primero el plan, después la excepción.",
                "q": [
                    q("Completá: *Ich gehe joggen, es sei denn, es ___.*", "regnet", ["regnet", "regne", "würde regnen"],
                      why="Después de *es sei denn* sigue una oración común, en indicativo. El Konjunktiv ya está en *sei*."),
                    q("*es sei denn* significa…", "a menos que", ["a menos que", "es decir", "por lo tanto"],
                      why="Es la excepción: voy, a menos que. «Es decir» es *das heißt*."),
                ],
            },
            {
                "h": "zu …, als dass: demasiado como para",
                "r": "Una estructura de C1: *zu* + adjetivo en la principal y *als dass* + **Konjunktiv II** en la subordinada. Dice que algo es **demasiado** como para que ocurra una consecuencia; como esa consecuencia no ocurre, va en Konjunktiv.",
                "ex": [
                    ["Das Problem ist *zu* komplex, *als dass* man es schnell lösen *könnte*.", "El problema es demasiado complejo como para resolverlo rápido."],
                    ["Er ist *zu* stolz, *als dass* er sich entschuldigen *würde*.", "Es demasiado orgulloso como para pedir perdón."],
                    ["Die Zeit war *zu* knapp, *als dass* wir alles *hätten* besprechen *können*.", "El tiempo fue demasiado corto como para que pudiéramos hablar de todo."],
                ],
                "warn": "Si el sujeto es el mismo, también podés usar *um … zu* (semana 23): *Er ist zu stolz, um sich zu entschuldigen*. Con *als dass*, el verbo va en **Konjunktiv II**, no en indicativo.",
                "q": [
                    q("Completá: *Der Text ist zu lang, als dass ich ihn heute lesen ___.*", "könnte", ["könnte", "kann", "konnte"],
                      why="Es algo que no va a pasar: después de *als dass* va *könnte*. *kann* lo daría por posible."),
                    q("¿Qué significa *zu müde, als dass er arbeiten könnte*?", "demasiado cansado como para poder trabajar", ["demasiado cansado como para poder trabajar", "tan cansado que trabaja igual", "cansado porque trabajó"],
                      why="*zu …, als dass* cierra la puerta: no puede trabajar. «Tan cansado que» sería *so müde, dass*."),
                ],
            },
            {
                "h": "¿Reproche, obligación o suposición?",
                "r": "Con el mismo modal y los mismos verbos salen tres cosas distintas. **Reproche** (no pasó): *Er **hätte** kommen **müssen*** = tendría que haber venido. **Obligación real en el pasado** (pasó): *Er **hat** kommen **müssen*** / *Er musste kommen* = tuvo que venir. **Suposición** (semana 37): *Er **muss** gekommen **sein*** = debe de haber venido. La pista: *hätte* = irreal; *hat* + doble infinitivo = obligación real; modal en presente + participio + *haben/sein* = suposición.",
                "table": {"head": ["Alemán", "Castellano", "Qué dice"], "rows": [
                    ["Er hätte kommen müssen.", "Tendría que haber venido.", "no vino: reproche"],
                    ["Er hat kommen müssen.", "Tuvo que venir.", "vino, obligado"],
                    ["Er muss gekommen sein.", "Debe de haber venido.", "supongo que vino"],
                    ["Er dürfte gekommen sein.", "Probablemente vino.", "supongo (probable)"],
                    ["Er kann nicht gekommen sein.", "No puede haber venido.", "lo descarto"],
                ]},
                "ex": [
                    ["Die Tür ist offen. Jemand *muss* hier *gewesen sein*.", "La puerta está abierta. Alguien debe de haber estado acá."],
                    ["Du *hättest* abschließen *müssen*!", "¡Tendrías que haber cerrado con llave!"],
                ],
                "warn": "En castellano «debe (de) haber venido» es suposición y «tendría que haber venido», reproche, pero se confunden fácil. En alemán el auxiliar decide: *muss gekommen sein* (suposición) no es *hätte kommen müssen* (reproche).",
                "q": [
                    q("*Sie muss den Zug verpasst haben* significa…", "debe de haber perdido el tren", ["debe de haber perdido el tren", "tuvo que perder el tren", "tendría que haber perdido el tren"],
                      why="*muss* + *verpasst haben* deduce algo que ya pasó. El reproche sería *hätte … verpassen müssen*."),
                    q("«Tendrías que haber llamado» (reproche):", "Du hättest anrufen müssen.", ["Du hättest anrufen müssen.", "Du musst angerufen haben.", "Du hast anrufen müssen."],
                      why="El reproche es *hätte* + dos infinitivos. *musst angerufen haben* es una suposición: «debés de haber llamado»."),
                ],
            },
            {
                "h": "La pasiva en Konjunktiv",
                "r": "Las piezas ya las tenés: la pasiva en pasado (*ist … worden*, semana 31) y los Konjunktiv. Juntas aparecen mucho en la prensa y en los textos formales. **Konjunktiv I** (cita): *Es **sei** niemand verletzt **worden*** = según dicen, nadie resultó herido. **Konjunktiv II pasado** (irreal): *Wenn der Fehler früher erkannt worden **wäre**, …* = si el error se hubiera detectado antes. **Con modal** (reproche): *Das **hätte** früher gemacht **werden müssen*** = habría que haberlo hecho antes.",
                "table": {"head": ["Forma", "Ejemplo", "Castellano"], "rows": [
                    ["K I pasado", "Es sei niemand verletzt worden.", "(Según dicen) no hubo heridos."],
                    ["K II pasado", "Wenn das früher erkannt worden wäre, …", "Si eso se hubiera detectado antes, …"],
                    ["K II + modal", "Das hätte verhindert werden können.", "Eso se podría haber evitado."],
                    ["K II + modal", "Das hätte früher gemacht werden müssen.", "Habría que haberlo hecho antes."],
                ]},
                "ex": [
                    ["Wenn die Brücke rechtzeitig repariert *worden wäre*, *wäre* der Unfall nicht passiert.", "Si se hubiera reparado el puente a tiempo, el accidente no habría pasado."],
                    ["Der Schaden *hätte* leicht *vermieden werden können*.", "El daño se podría haber evitado fácilmente."],
                ],
                "warn": "Como en el Perfekt pasivo: si ya hay un participio, va *worden* (sin *ge-*), y el auxiliar es *sein*: *wäre … erkannt worden*, nunca «hätte erkannt worden» ni «wäre erkannt geworden». Con modal, en cambio, va *hätte* + participio + *werden* + modal en infinitivo.",
                "tip": "Leelo de atrás para adelante: *gemacht werden müssen* = «tener que ser hecho»; *hätte* adelante = «habría».",
                "q": [
                    q("Completá: *Wenn das früher bemerkt ___ wäre, …*", "worden", ["worden", "geworden", "werden"],
                      why="Alguien lo hubiera notado: es pasiva, y su participio es *worden*, sin *ge-*."),
                    q("«Eso se podría haber evitado»:", "Das hätte verhindert werden können.", ["Das hätte verhindert werden können.", "Das wäre verhindert worden können.", "Das hätte verhindert worden können."],
                      why="Van *hätte*, el participio y dos infinitivos: *verhindert werden können*. *worden* no va con un modal."),
                ],
            },
        ],
    },
    "vocab": [
        ["der Vorwurf", "el reproche", "Diesen Vorwurf weise ich entschieden zurück."],
        ["vorwerfen", "reprochar (jemandem etwas)", "Sie wirft ihm vor, dass er nie zuhört."],
        ["die Ausrede", "la excusa", "Das ist doch nur eine Ausrede!"],
        ["vortäuschen", "fingir, simular", "Er hat die Krankheit nur vorgetäuscht."],
        ["sich verstellen", "fingir, disimular", "Du musst dich vor mir nicht verstellen."],
        ["gleichgültig", "indiferente", "Er tut so, als wäre ihm alles gleichgültig."],
        ["unverschämt", "descarado, caradura", "Was für eine unverschämte Antwort!"],
        ["fahrlässig", "negligente", "Es war fahrlässig, die Tür offen zu lassen."],
        ["rechtzeitig", "a tiempo", "Hättest du dich rechtzeitig angemeldet, hättest du einen Platz bekommen."],
        ["die Rücksicht", "la consideración (por los demás)", "Du hättest mehr Rücksicht auf die Nachbarn nehmen sollen."],
        ["ahnen", "sospechar, intuir", "Das konnte doch niemand ahnen!"],
        ["sich einmischen", "meterse (en algo ajeno)", "Misch dich nicht in meine Angelegenheiten ein!"],
        ["beleidigt", "ofendido", "Sie ist so beleidigt, als hätte ich sie angeschrien."],
        ["die Gewissensbisse", "el remordimiento (en plural)", "Er hatte Gewissensbisse, weil er nicht angerufen hatte."],
        ["die Einbildung", "la imaginación (lo imaginado), la ilusión", "Das ist reine Einbildung."],
    ],
    "items": [
        # parte 0 — als ob / als wenn / als
        ch(0, "Elegí la forma correcta.", "Er tut so, als ob er alles ___. (wissen)", "wüsste", ["wüsste", "weiß", "wusste"], "Comparación irreal y simultánea: Konjunktiv II, *wüsste*."),
        ch(0, "Elegí la forma correcta.", "Sie sieht aus, als ob sie nicht geschlafen ___.", "hätte", ["hätte", "wäre", "hat"], "Anterior y con *haben* (*hat geschlafen*): *geschlafen hätte*."),
        ch(0, "Elegí la forma correcta.", "Er benimmt sich, als ob nichts passiert ___.", "wäre", ["wäre", "hätte", "ist"], "*passieren* hace el Perfekt con *sein*: *passiert wäre*."),
        ch(0, "Elegí la continuación correcta.", "Er tut, …", "als hätte er nichts gehört.", ["als hätte er nichts gehört.", "als er nichts gehört hätte.", "als ob hätte er nichts gehört."], "Sin *ob*, el verbo va pegado a *als*."),
        ch(0, "¿Qué significa?", "Du redest, als wärst du der Chef.", "Hablás como si fueras el jefe.", ["Hablás como si fueras el jefe.", "Hablás porque sos el jefe.", "Hablás cuando sos el jefe."], "*als wärst du* = *als ob du wärst*: como si fueras."),
        cz(0, "Escribí la forma de *sein*.", "Er tut so, als ob er krank ___.", "wäre", note="*als ob* + Konjunktiv II: *wäre*."),
        cz(0, "Escribí la forma de *sein* (sin *ob*).", "Sie lacht, als ___ nichts gewesen.", "wäre", note="*als wäre nichts gewesen* = como si nada."),
        cz(0, "Escribí el participio de *sehen*.", "Er sieht mich an, als ob er mich nie ___ hätte.", "gesehen", note="Konjunktiv II pasado: *hätte* + participio."),
        cz(0, "Escribí la forma de *haben* (sin *ob*).", "Es klingt, als ___ jemand geklopft.", "hätte", note="*als hätte jemand geklopft*: verbo pegado a *als*."),
        cz(0, "Escribí la forma de *haben* (sin *ob*, con *du*).", "Du tust ja so, als ___ du nichts davon gewusst.", "hättest", note="*als hättest du … gewusst*."),
        tr(0, "Él hace como si no me conociera.", "Er tut so, als ob er mich nicht kennen würde.",
           V("Er tut", [" so,", ","], " ", ["als ob", "als wenn"], " er mich nicht ", ["kennen würde", "kennte"], ".")
           + V("Er tut", [" so,", ","], " als ", ["würde er mich nicht kennen", "kennte er mich nicht"], "."),
           "*so tun, als ob* + Konjunktiv II (con *kennen*, lo normal es *kennen würde*)."),
        tr(0, "Ella me saludó como si nada hubiera pasado.", "Sie hat mich begrüßt, als ob nichts passiert wäre.",
           V(["Sie hat mich begrüßt", "Sie begrüßte mich"], ", ", ["als ob", "als wenn"], " nichts ", ["passiert", "geschehen"], " wäre.")
           + V(["Sie hat mich begrüßt", "Sie begrüßte mich"], ", als wäre nichts ", ["passiert", "geschehen"], "."),
           "Anterior + verbo con *sein*: *passiert wäre*."),
        tr(0, "Ella parece como si hubiera llorado. (llorar: weinen)", "Sie sieht aus, als ob sie geweint hätte.",
           V("Sie sieht ", ["", "so "], "aus, ", ["als ob", "als wenn"], " sie geweint hätte.")
           + V("Sie sieht ", ["", "so "], "aus, als hätte sie geweint."),
           "*aussehen, als ob* + Konjunktiv II pasado: *geweint hätte*."),
        ty(0, "Escribí en alemán el título de la semana: «como si nada» (literal: como si nada fuera).", "«como si nada»", "als ob nichts wäre", ["als ob nichts wäre", "als wäre nichts", "als wenn nichts wäre"], "Con *ob*, verbo al final; sin *ob*, *als wäre nichts*."),
        li(0, "wüsste", ["wüsste", "wusste", "wüste"], "*wüsste* (Konjunktiv II) con ü; *wusste* (Präteritum) con u; *die Wüste* es el desierto."),
        # parte 1 — reproches con doble infinitivo
        ch(1, "Elegí la forma correcta.", "Du hättest früher kommen ___.", "sollen", ["sollen", "gesollt", "sollst"], "Doble infinitivo: el modal queda en infinitivo."),
        ch(1, "Elegí la forma correcta.", "Schade! Wir ___ das Spiel gestern gewinnen können.", "hätten", ["hätten", "wären", "würden"], "Siempre *hätte* + doble infinitivo, también con verbos de movimiento."),
        ch(1, "¿Qué significa?", "Ich hätte es wissen müssen.", "Lo tendría que haber sabido.", ["Lo tendría que haber sabido.", "Al final tuve que saberlo.", "Lo voy a tener que saber."], "*hätte … müssen* = tendría que haber…"),
        ch(1, "Elegí la forma correcta.", "Das hätte nicht passieren ___.", "dürfen", ["dürfen", "gedurft", "darf"], "*nicht dürfen*: no tendría que haber pasado."),
        ch(1, "¿Qué expresa?", "Du hättest mir helfen können!", "un reproche: podías ayudarme y no lo hiciste", ["un reproche: podías ayudarme y no lo hiciste", "una suposición: quizás me ayudes mañana", "un pedido amable: ¿me podrías ayudar?"], "*hätte … können* con signo de exclamación: posibilidad desperdiciada."),
        ch(1, "Elegí la continuación correcta.", "Ich weiß, dass ich …", "mehr hätte lernen sollen.", ["mehr hätte lernen sollen.", "mehr lernen sollen hätte.", "mehr hätte gelernt sollen."], "En subordinada, *hätte* va antes del doble infinitivo."),
        cz(1, "Escribí la forma de *haben*.", "Ihr ___ mich anrufen können!", "hättet", note="*ihr hättet* + doble infinitivo."),
        cz(1, "Escribí el modal («podrías»).", "Du hättest wenigstens Bescheid sagen ___!", "können", note="*hätte … können*: reproche."),
        cz(1, "Escribí la forma de *haben*.", "Er ist enttäuscht, weil wir ihn ___ einladen sollen.", "hätten", note="En la subordinada: *hätten einladen sollen*."),
        cz(1, "Escribí el pronombre (a él).", "Sie wirft ___ vor, dass er gelogen hat.", "ihm", note="*vorwerfen* + dativo de persona."),
        cz(1, "Escribí la forma de *haben*.", "Man ___ die Bürger früher informieren müssen.", "hätte", note="*man hätte … müssen* = habría que haber…"),
        tr(1, "Tendrías que haber llamado.", "Du hättest anrufen sollen.", ["Du hättest anrufen sollen.", "Du hättest anrufen müssen."], "*hätte* + infinitivo + *sollen*."),
        tr(1, "Podríamos haber ganado.", "Wir hätten gewinnen können.", note="*hätten gewinnen können*: doble infinitivo."),
        tr(1, "Eso no tendría que haber pasado.", "Das hätte nicht passieren dürfen.",
           V("Das hätte nicht ", ["passieren", "geschehen"], " ", ["dürfen", "sollen"], "."),
           "*nicht … dürfen*: no estaba permitido que pasara."),
        ty(1, "Pasá a subordinada. Escribí solo lo que sigue a *dass ich*.", "Ich hätte früher reagieren sollen. → Mir ist klar, dass ich …", "früher hätte reagieren sollen", note="*hätte* va antes de los dos infinitivos."),
        # parte 2 — es sei denn, zu … als dass
        ch(2, "Elegí la forma correcta.", "Wir fahren morgen los, es sei denn, es ___.", "regnet", ["regnet", "regne", "würde regnen"], "Después de *es sei denn*, indicativo."),
        ch(2, "¿Qué significa *es sei denn*?", "Ich komme mit, es sei denn, ich bin krank.", "a menos que", ["a menos que", "es decir", "por lo tanto"], "*es sei denn* = a menos que, salvo que."),
        ch(2, "Elegí la continuación correcta.", "Ich komme mit, es sei denn, …", "ich muss arbeiten.", ["ich muss arbeiten.", "ich arbeiten muss.", "muss ich arbeiten."], "Sin *dass*, orden de principal: verbo en 2.º lugar."),
        ch(2, "Elegí la forma correcta.", "Er ist zu stolz, als dass er sich entschuldigen ___.", "würde", ["würde", "wird", "hat"], "*zu …, als dass* + Konjunktiv II."),
        ch(2, "Elegí la palabra.", "Das Problem ist ___ komplex, als dass man es schnell lösen könnte.", "zu", ["zu", "so", "sehr"], "La estructura es *zu* + adjetivo …, *als dass*."),
        ch(2, "Elegí la forma correcta.", "Die Zeit war zu knapp, als dass wir alles ___ besprechen können.", "hätten", ["hätten", "haben", "wären"], "Konjunktiv II pasado con modal: *hätten besprechen können*."),
        cz(2, "Escribí la palabra que falta.", "Ich helfe dir, es sei ___, ich habe keine Zeit.", "denn", note="*es sei denn* = a menos que."),
        cz(2, "Escribí la palabra que falta.", "Der Vertrag verlängert sich automatisch, es ___ denn, Sie kündigen schriftlich.", "sei", note="Fórmula fija en Konjunktiv I: *es sei denn*."),
        cz(2, "Escribí la palabra que falta.", "Die Aufgabe ist zu schwer, als ___ ein Kind sie lösen könnte.", "dass", note="*zu …, als dass*."),
        cz(2, "Escribí la forma de *können*.", "Er spricht zu leise, als dass man ihn verstehen ___.", "könnte", note="Consecuencia irreal: Konjunktiv II, *könnte*."),
        cz(2, "Escribí la forma de *sein* (sin *ob*).", "Er tut, als ___ ihm alles gleichgültig.", "wäre", note="*als wäre ihm alles gleichgültig* = como si todo le diera igual."),
        tr(2, "Vamos a ir, a menos que llueva.", "Wir gehen hin, es sei denn, es regnet.",
           V(["Wir gehen hin", "Wir gehen", "Wir werden hingehen", "Wir kommen", "Wir fahren hin"], ", es sei denn, ", ["es regnet", "dass es regnet"], ".") + ["Wir gehen hin, außer es regnet.", "Wir gehen hin, außer wenn es regnet.", "Wir gehen, außer es regnet.", "Wir gehen, außer wenn es regnet."],
           "*es sei denn* + indicativo: *es regnet*."),
        tr(2, "Es demasiado tarde como para que podamos cambiar algo.", "Es ist zu spät, als dass wir etwas ändern könnten.",
           V("Es ist zu spät, als dass wir ", ["", "noch "], "etwas ", ["", "daran "], "ändern könnten."),
           "*zu spät, als dass* + Konjunktiv II: *könnten*."),
        ty(2, "Escribí la fórmula alemana de tres palabras que significa «a menos que».", "«a menos que»", "es sei denn", note="*es sei denn*, siempre detrás de la principal."),
        tr(2, "Él hace como si todo le diera igual.", "Er tut so, als ob ihm alles egal wäre.",
           V("Er tut", [" so,", ","], " ", ["als ob", "als wenn"], " ihm alles ", ["egal", "gleichgültig"], " wäre.")
           + V("Er tut", [" so,", ","], " als wäre ihm alles ", ["egal", "gleichgültig"], "."),
           "*ihm ist alles egal* → *als ob ihm alles egal wäre*."),
        # parte 1 — reproche, obligación o suposición (repaso de la semana 37)
        ch(1, "Elegí la oración.", "(Supongo que se olvidó del turno.)", "Er muss den Termin vergessen haben.", ["Er muss den Termin vergessen haben.", "Er hätte den Termin vergessen müssen.", "Er hat den Termin vergessen müssen."], "Suposición sobre el pasado: modal en presente + *vergessen haben*. *hätte … müssen* sería reproche."),
        ch(1, "Elegí la oración.", "(No vino, y estuvo mal: tendría que haber venido.)", "Er hätte kommen müssen.", ["Er hätte kommen müssen.", "Er muss gekommen sein.", "Er hat kommen müssen."], "Reproche por algo que no pasó: *hätte* + doble infinitivo."),
        ch(1, "Elegí la oración.", "(Vino porque lo obligaron.)", "Er hat kommen müssen.", ["Er hat kommen müssen.", "Er hätte kommen müssen.", "Er muss gekommen sein."], "Obligación real en el pasado: *hat … kommen müssen* (o *musste kommen*)."),
        ch(1, "¿Qué significa?", "Sie dürfte die Nachricht schon gelesen haben.", "Probablemente ya leyó el mensaje.", ["Probablemente ya leyó el mensaje.", "Tendría que haber leído el mensaje.", "Tenía permiso para leer el mensaje."], "*dürfte* + infinitivo perfecto = suposición probable sobre el pasado."),
        tr(1, "Debe de haberse quedado dormido. (no oyó el despertador)", "Er muss verschlafen haben.", ["Er muss verschlafen haben.", "Er muss wohl verschlafen haben.", "Er wird verschlafen haben.", "Er wird wohl verschlafen haben.", "Er dürfte verschlafen haben.", "Er hat wohl verschlafen."], "Suposición: *muss* + *verschlafen haben*. No *hätte verschlafen müssen* (reproche)."),
        # parte 1 — la pasiva en Konjunktiv
        ch(1, "Elegí la forma correcta.", "Wenn der Fehler früher erkannt ___, hätte man ihn beheben können.", "worden wäre", ["worden wäre", "geworden wäre", "worden hätte"], "Pasiva en Konjunktiv II pasado: participio + *worden* + *wäre*. Con otro participio, *worden* sin *ge-*, y siempre con *sein*."),
        ch(1, "¿Qué significa?", "Das hätte früher gemacht werden müssen.", "Habría que haberlo hecho antes.", ["Habría que haberlo hecho antes.", "Eso tuvo que hacerse antes.", "Eso debe de haberse hecho antes."], "*hätte* + participio + *werden müssen* = pasiva con modal en Konjunktiv II pasado: algo que no se hizo y debía hacerse."),
        cz(1, "Escribí *worden* o *geworden*.", "Wäre das Haus besser gebaut ___, wäre es nicht eingestürzt.", "worden", note="Con otro participio (*gebaut*) la pasiva usa *worden*. *geworden* es solo cuando *werden* es el verbo principal (*Er ist Arzt geworden*)."),
        tr(1, "El accidente se podría haber evitado.", "Der Unfall hätte verhindert werden können.", ["Der Unfall hätte verhindert werden können.", "Der Unfall hätte vermieden werden können.", "Man hätte den Unfall verhindern können.", "Man hätte den Unfall vermeiden können.", "Den Unfall hätte man verhindern können.", "Den Unfall hätte man vermeiden können."], "Pasiva + modal en Konjunktiv II pasado: *hätte* + participio + *werden können*. También con *man*: *Man hätte … verhindern können*."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Er tut so, als ob er nichts weiß.", "weiß", "wüsste", "modo", "Después de *als ob* va Konjunktiv II: *als ob er nichts wüsste*. Es nuestro «como si supiera». El indicativo (*weiß*) se oye en la charla, pero en un texto cuidado es un error.", ["Er tut so, als ob er nichts wisse."]),
        fx(1, "Du hättest mich anrufen gemusst.", "gemusst", "müssen", "forma verbal", "Con otro infinitivo, el modal no va en participio sino en infinitivo: *Du hättest mich anrufen müssen* (doble infinitivo). *gemusst* solo aparece cuando el modal está solo: *Ich habe das gemusst*."),
        fx(1, "Er ärgert sich, weil er das Angebot annehmen sollen hätte.", "annehmen sollen hätte", "hätte annehmen sollen", "orden", "En subordinada con doble infinitivo, *hätte* no va al final sino delante de los dos infinitivos: *weil er das Angebot hätte annehmen sollen*. Es la gran excepción al verbo al final."),
        # dictado
        di(0, "Sie sah mich an, als hätte sie einen Geist gesehen.", note="*als* + verbo: sin *ob*, el verbo conjugado (*hätte*) va enseguida. *einen Geist*: acusativo masculino, con *-en*; *ein Geist* sería el sujeto."),
        di(1, "Du hättest deinem Bruder früher helfen sollen.", note="*deinem Bruder*: *helfen* pide dativo, con *-em*. *hättest … helfen sollen*: doble infinitivo, el modal no va en participio."),
        # repaso intercalado
        cz(1, "Escribí la forma de *sein* o *haben* (Konjunktiv II).", "Wenn du früher losgefahren ___, hättest du den Zug noch erreicht.", "wärst", ["wärst", "wärest"], "Repaso (semana 12): *losfahren* es movimiento, así que va con *sein*, y en el irreal también: *wärst losgefahren*. *erreichen* tiene objeto: *hättest erreicht*."),
        cz(2, "Escribí *denn*, *weil* o *deshalb*.", "Ich war zu müde, ___ bin ich nicht mitgekommen.", "deshalb", ["deshalb", "deswegen", "darum", "daher"], "Repaso (semana 34): el verbo (*bin*) va justo después del hueco, así que es *deshalb*, que ocupa la posición 1. *denn* no cambia el orden (*denn ich war …*) y *weil* manda el verbo al final."),
        tr(2, "El jefe dice que no tiene tiempo. (discurso indirecto, formal)", "Der Chef sagt, er habe keine Zeit.", ["Der Chef sagt, dass er keine Zeit habe.", "Der Chef sagt, er hätte keine Zeit.", "Der Chef sagt, dass er keine Zeit hätte.", "Die Chefin sagt, sie habe keine Zeit."], "Repaso (semana 35): en un registro formal, lo que dice otro va en Konjunktiv I: *er habe*. Así queda claro que lo cuenta él, no vos. Con *dass*, el verbo va al final."),
        cz(0, "Escribí la terminación del adjetivo.", "Er tat so, als hätte er einen wichtig___ Termin.", "en", note="Repaso (semana 19): *einen* + masculino en acusativo → *einen wichtigen Termin*. Que el verbo esté en Konjunktiv no cambia las terminaciones."),
        # producción
        ty(1, "Reprochale a un amigo en dos oraciones: que tendría que haberte avisado (*hättest … sollen*) y que no haga como si no hubiera pasado nada (*als ob* o *als*).", "(Tu amigo no vino y no avisó)", "Du hättest mir Bescheid sagen sollen. Tu nicht so, als ob nichts passiert wäre.",
           [a + " " + b for a in ("Du hättest mir Bescheid sagen sollen.", "Du hättest mir Bescheid geben sollen.", "Du hättest mich anrufen sollen.", "Du hättest mir wenigstens Bescheid sagen sollen.")
            for b in ("Tu nicht so, als ob nichts passiert wäre.", "Tu nicht so, als wäre nichts passiert.", "Tu nicht so, als wenn nichts passiert wäre.", "Tu doch nicht so, als ob nichts passiert wäre.", "Tu doch nicht so, als wäre nichts passiert.", "Tu nicht so, als ob nichts gewesen wäre.", "Tu nicht so, als wäre nichts gewesen.")],
           "Reproche: *hättest* + infinitivo + *sollen* al final. «Como si no hubiera pasado nada»: Konjunktiv II pasado, *passiert wäre* (con *sein*); sin *ob*, el verbo va enseguida: *als wäre nichts passiert*."),
    ],
}
