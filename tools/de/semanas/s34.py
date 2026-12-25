# -*- coding: utf-8 -*-
"""Semana 34 — Obwohl, trotzdem, deshalb (B2): concesivos y consecutivos, y dónde va el verbo."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


def _mix(*slots):
    """Todas las combinaciones (una frase de cada lista), también sin comas y con punto en vez de «!»."""
    import itertools
    out = []
    for combo in itertools.product(*slots):
        s = " ".join(combo)
        for y in (s, s.replace(",", ""), s.replace("!", "."), s.replace(",", "").replace("!", ".")):
            if y not in out:
                out.append(y)
    return out


def _nc(*xs):
    """Cada variante, también sin comas (la corrección no saca las comas del medio)."""
    out = []
    for x in xs:
        for y in (x, x.replace(",", "")):
            if y not in out:
                out.append(y)
    return out


WEEK = {
    "week": 34,
    "title": "Obwohl, trotzdem, deshalb",
    "level": "B2",
    "focus": "Decir «aunque» y «por eso» de varias maneras, y saber en cada caso dónde va el verbo.",
    "fare": "Argumentar sobre la sociedad, la migración y la convivencia: oponer hechos, sacar consecuencias y encadenar razones sin errores de orden.",
    "tema": "obwohl / trotzdem / trotz, weil / da / deshalb, sodass, so … dass, folglich, also, posición del verbo, migración y convivencia",
    "keys": [
        "*obwohl* subordina: verbo al final. *Obwohl er müde ist, arbeitet er.*",
        "*trotzdem* es un adverbio: ocupa un lugar y el verbo va detrás. *Trotzdem arbeitet er.*",
        "*weil* da la causa; *deshalb* presenta la consecuencia: *Er ist krank, deshalb bleibt er zu Hause.*",
        "*sodass* = de modo que; *so* + adjetivo + *dass* = tan … que. Verbo al final.",
        "*und, aber, oder, denn, sondern* no cuentan: posición 0.",
        "*folglich* (formal), *daher, deswegen, darum* (neutros), *also* (entonces).",
    ],
    "lesson": {
        "intro": "Ya sabés *weil* y *dass* (semana 18) y *zwar … aber* (semana 29). Ahora completás el juego: decir lo mismo con una conjunción, con un adverbio o con una preposición, y saber qué le pasa al verbo en cada caso. Es lo que separa un texto B1 de uno B2.",
        "parts": [
            {"h": "Aunque: obwohl, trotzdem, trotz", "blocks": [0, 1, 2]},
            {"h": "Causa y consecuencia", "blocks": [3, 4, 5]},
            {"h": "El verbo según el conector", "blocks": [6, 7, 8, 9]},
        ],
        "blocks": [
            {
                "h": "obwohl: aunque, con verbo al final",
                "r": "*obwohl* introduce una **subordinada concesiva**: un hecho que **debería impedir** lo otro, pero no lo impide. Como *weil*, manda el **verbo conjugado al final**. Si la subordinada va primero, la principal **arranca con el verbo**: verbo, coma, verbo.",
                "ex": [
                    ["Er arbeitet weiter, *obwohl* er müde *ist*.", "Sigue trabajando, aunque está cansado."],
                    ["*Obwohl* sie seit zehn Jahren in Berlin *lebt*, *fühlt* sie sich manchmal fremd.", "Aunque vive hace diez años en Berlín, a veces se siente extranjera."],
                    ["*Obwohl* ich Deutsch gelernt *habe*, *verstehe* ich den Dialekt nicht.", "Aunque estudié alemán, no entiendo el dialecto."],
                ],
                "warn": "*obwohl* es para **hechos**. Si el «aunque» castellano es hipotético («aunque llueva mañana, vamos»), en alemán es ***auch wenn*** o ***selbst wenn***: *Auch wenn es morgen regnet, gehen wir.*",
                "tip": "Pista: si en castellano usás subjuntivo después de «aunque» porque **no sabés** si pasa, no es *obwohl*.",
                "q": [
                    q("Completá: *Er kommt, obwohl er keine Zeit ___.*", "hat", ["hat", "haben", "hätte"],
                      why="*obwohl* manda el verbo al final, pero sigue siendo de *er*: *hat*. Es un hecho, no algo imaginado."),
                    q("¿Cuál es correcta?", "Obwohl es regnet, gehen wir spazieren.", ["Obwohl es regnet, gehen wir spazieren.", "Obwohl es regnet, wir gehen spazieren.", "Obwohl regnet es, gehen wir spazieren."],
                      why="*obwohl* manda *regnet* al final, y después de la coma va el otro verbo: *gehen wir*."),
                ],
            },
            {
                "h": "trotzdem: igual, sin embargo",
                "r": "*trotzdem* dice lo mismo desde el otro lado: primero el obstáculo, después lo que pasa **igual**. No es una conjunción sino un **adverbio**: ocupa un lugar en la oración. Si va en la **posición 1**, el verbo va **inmediatamente detrás** y el sujeto después. También puede ir en el **campo medio**: *Er arbeitet trotzdem weiter.*",
                "ex": [
                    ["Er ist müde. *Trotzdem arbeitet er* weiter.", "Está cansado. Igual sigue trabajando."],
                    ["Er ist müde, *trotzdem arbeitet er* weiter.", "Está cansado; sin embargo, sigue trabajando."],
                    ["Er ist müde, aber er arbeitet *trotzdem* weiter.", "Está cansado, pero igual sigue trabajando."],
                    ["Die Wohnung ist teuer. Wir nehmen sie *trotzdem*.", "El departamento es caro. Igual lo tomamos."],
                ],
                "warn": "*Trotzdem er arbeitet* está mal: después de *trotzdem* en posición 1 viene **el verbo**. Es la misma regla que *Heute arbeite ich* (semana 6).",
                "tip": "Nuestro «igual» rioplatense («está lloviendo, pero voy igual») es casi siempre *trotzdem*.",
                "q": [
                    q("¿Cuál es correcta?", "Trotzdem kommt sie mit.", ["Trotzdem kommt sie mit.", "Trotzdem sie kommt mit.", "Trotzdem sie mitkommt."],
                      why="*Trotzdem* ocupa el primer lugar: segundo va el verbo, y *mit*, al final."),
                    q("Completá: *Es ist kalt. Wir gehen ___ schwimmen.*", "trotzdem", ["trotzdem", "obwohl", "trotz"],
                      why="Es un adverbio, va adentro de la oración: *trotzdem*. *trotz* pide un sustantivo, y *obwohl*, otra oración."),
                ],
            },
            {
                "h": "Una idea, tres construcciones",
                "r": "La misma relación «a pesar de» se arma con una **conjunción subordinante** (*obwohl*), con un **adverbio** (*trotzdem*) o con una **preposición + genitivo** (*trotz*, semana 26). Elegir bien te da variedad al escribir.",
                "table": {"head": ["Conector", "Qué es", "Ejemplo"], "rows": [
                    ["obwohl", "subordinante: verbo al final", "Obwohl es regnet, gehen wir spazieren."],
                    ["trotzdem", "adverbio: verbo en 2.º lugar", "Es regnet. Trotzdem gehen wir spazieren."],
                    ["trotz", "preposición + genitivo", "Trotz des Regens gehen wir spazieren."],
                    ["zwar … aber", "conector doble (semana 29)", "Es regnet zwar, aber wir gehen spazieren."],
                ]},
                "warn": "*trotz* va con **sustantivo**, nunca con una oración: «*trotz es regnet*» está mal. Y *obwohl* necesita verbo: «*obwohl des Regens*» tampoco existe.",
                "more": ["En el habla vas a oír *trotz dem Regen* (con dativo). Por escrito, usá el genitivo: *trotz des Regens*."],
                "q": [
                    q("Completá: *___ der Kritik hält die Regierung an dem Plan fest.*", "Trotz", ["Trotz", "Trotzdem", "Obwohl"],
                      why="*der Kritik* es un sustantivo: *trotz*. *obwohl* necesita un verbo al final."),
                    q("Completá: *___ die Kritik groß ist, hält die Regierung an dem Plan fest.*", "Obwohl", ["Obwohl", "Trotz", "Trotzdem"],
                      why="La oración termina en su verbo, *ist*: la abre *obwohl*. *trotz* va con un sustantivo."),
                ],
            },
            {
                "h": "weil y deshalb: la causa y la consecuencia",
                "r": "*weil* (semana 18) y *da* introducen la **causa**, con verbo al final. *deshalb* (y sus hermanos *deswegen, darum, daher*) presenta la **consecuencia** y es un **adverbio**: verbo justo detrás. Es la misma información contada desde el otro extremo. *da* se usa sobre todo **al comienzo** y en registro más formal, cuando la causa ya es conocida.",
                "table": {"head": ["Causa (verbo al final)", "Consecuencia (verbo en 2.º lugar)"], "rows": [
                    ["Er bleibt zu Hause, weil er krank ist.", "Er ist krank, deshalb bleibt er zu Hause."],
                    ["Da der Zug Verspätung hatte, kamen wir zu spät.", "Der Zug hatte Verspätung, deswegen kamen wir zu spät."],
                    ["Viele ziehen weg, weil die Mieten steigen.", "Die Mieten steigen, daher ziehen viele weg."],
                ]},
                "warn": "Mirá hacia dónde apunta: después de *weil* va **la causa**; después de *deshalb*, **el efecto**. «*Ich lerne Deutsch, deshalb ich will in Wien arbeiten*» tiene dos errores: la lógica al revés y el orden. Bien: *Ich will in Wien arbeiten, deshalb lerne ich Deutsch.*",
                "q": [
                    q("Completá: *Er ist krank, ___ bleibt er zu Hause.*", "deshalb", ["deshalb", "weil", "obwohl"],
                      why="Estar enfermo es la causa; detrás viene la consecuencia, con el verbo enseguida: *deshalb*."),
                    q("Completá: *Er bleibt zu Hause, ___ er krank ist.*", "weil", ["weil", "deshalb", "denn"],
                      why="Acá viene la causa y el verbo cierra: *weil*. *denn* también es «porque», pero no mueve el verbo."),
                ],
            },
            {
                "h": "sodass y so … dass: de modo que, tan … que",
                "r": "*sodass* (también *so dass*) introduce una **consecuencia** como subordinada: verbo al final. Si querés subrayar la **intensidad** («tan … que»), separás: ***so*** + adjetivo o adverbio en la principal, ***dass*** en la subordinada.",
                "ex": [
                    ["Es hat stark geschneit, *sodass* die Schule geschlossen *blieb*.", "Nevó mucho, de modo que la escuela quedó cerrada."],
                    ["Er war *so* müde, *dass* er sofort *einschlief*.", "Estaba tan cansado que se durmió enseguida."],
                    ["Sie spricht *so* schnell, *dass* ich sie nicht verstehen *kann*.", "Habla tan rápido que no la puedo entender."],
                    ["Die Kurse waren *so* voll, *dass* viele warten *mussten*.", "Los cursos estaban tan llenos que muchos tuvieron que esperar."],
                ],
                "warn": "«Tan … que» es *so … dass*, no «*zu … dass*» ni «*sehr … dass*». *zu* significa «demasiado» y va con *um … zu*: *Er ist zu müde, um zu arbeiten.*",
                "q": [
                    q("Completá: *Der Kurs war ___ voll, dass viele warten mussten.*", "so", ["so", "zu", "sehr"],
                      why="*so* + adjetivo + *dass*: tan lleno que. *zu voll* pediría *um … zu* o *als dass*."),
                    q("Completá: *Es regnete, sodass das Fest ___.*", "ausfiel", ["ausfiel", "fiel aus", "ausfallen"],
                      why="*sodass* manda el verbo al final y el separable se junta: *ausfiel*."),
                ],
            },
            {
                "h": "folglich, also, daher: el registro",
                "r": "Hay más adverbios consecutivos, todos con **verbo en 2.º lugar**. Lo que cambia es el **registro**: *also* es el de todos los días; *deshalb, deswegen, darum, daher* son neutros; *folglich* (por consiguiente) e *infolgedessen* son de texto escrito o formal.",
                "table": {"head": ["Conector", "Registro", "Ejemplo"], "rows": [
                    ["also", "coloquial, neutro", "Es ist spät, also gehen wir."],
                    ["darum / deswegen", "neutro, oral", "Ich hatte Hunger, darum habe ich gekocht."],
                    ["deshalb", "neutro (oral y escrito)", "Die Mieten steigen, deshalb ziehen viele an den Stadtrand."],
                    ["daher", "algo más formal, escrito", "Die Mieten steigen, daher ziehen viele an den Stadtrand."],
                    ["folglich", "formal, escrito", "Die Kurse sind kostenlos; folglich nehmen viele daran teil."],
                ]},
                "warn": "*also* es un falso amigo del inglés: en alemán **no** significa «también» (eso es *auch*), sino «entonces, así que, o sea».",
                "q": [
                    q("*Es ist spät, also gehen wir* significa…", "Es tarde, así que nos vamos.", ["Es tarde, así que nos vamos.", "Es tarde y también nos vamos.", "Aunque es tarde, nos vamos."],
                      why="*also* se parece a «also» del inglés, pero saca una consecuencia: así que. «También» es *auch*."),
                    q("¿Cuál es el más formal?", "folglich", ["folglich", "also", "darum"],
                      why="*folglich* es de informe, «por consiguiente». *also* y *darum* son de todos los días."),
                ],
            },
            {
                "h": "Tres casilleros para el verbo",
                "r": "Todo se reduce a **tres tipos** de conector. Los de **posición 0** unen dos oraciones sin ocupar lugar: el orden sigue normal. Los **subordinantes** mandan el verbo **al final**. Los **adverbios** ocupan la posición 1, y el verbo va **detrás**; también pueden ir en el campo medio.",
                "table": {"head": ["Tipo", "Conectores", "El verbo", "Ejemplo"], "rows": [
                    ["Posición 0", "und, aber, oder, denn, sondern", "en 2.º lugar, normal", "…, denn er ist krank."],
                    ["Subordinante", "weil, da, obwohl, sodass, dass, wenn", "al final", "…, weil er krank ist."],
                    ["Adverbio", "deshalb, trotzdem, folglich, also, daher", "detrás del conector", "…, deshalb bleibt er zu Hause."],
                ]},
                "ex": [
                    ["Sie lernt Deutsch, *denn* sie *will* in Wien studieren.", "Estudia alemán, porque quiere estudiar en Viena."],
                    ["Sie lernt Deutsch, *weil* sie in Wien studieren *will*.", "Estudia alemán porque quiere estudiar en Viena."],
                    ["Sie will in Wien studieren, *deshalb lernt* sie Deutsch.", "Quiere estudiar en Viena; por eso estudia alemán."],
                    ["Sie will in Wien studieren, sie lernt *deshalb* Deutsch.", "Quiere estudiar en Viena, así que estudia alemán."],
                ],
                "warn": "*denn* y *weil* significan casi lo mismo, pero el orden no: *denn er ist krank* / *weil er krank ist*. Y *aber* no cuenta, *trotzdem* sí: *…, aber er kommt trotzdem* / *…, trotzdem kommt er*.",
                "tip": "Prueba rápida: ¿podés mover la palabra al medio de la oración (*Er bleibt deshalb zu Hause*)? Entonces es un adverbio y el verbo va detrás de ella cuando la ponés primero. La única que se escapa es *aber*: también va al medio (*Er kommt aber nicht*), y adelante no mueve nada (*aber er kommt nicht*).",
                "q": [
                    q("¿Cuál es correcta?", "…, denn er ist krank.", ["…, denn er ist krank.", "…, denn ist er krank.", "…, denn er krank ist."],
                      why="*denn* no ocupa lugar: sigue una oración común, *er ist krank*. Con *weil*, sí, *ist* al final."),
                    q("¿Qué tipo de conector es *trotzdem*?", "un adverbio", ["un adverbio", "un subordinante", "de posición 0"],
                      why="Ocupa el primer lugar y el verbo le sigue: *trotzdem kommt er*. Un subordinante lo mandaría al final."),
                ],
            },
            {
                "h": "Argumentar sobre la convivencia",
                "r": "Con estos conectores armás argumentos sobre **sociedad y migración**: oponés un dato a otro (*obwohl, trotzdem*), explicás causas (*weil, da*) y sacás consecuencias (*deshalb, folglich, sodass*). Variar el conector hace que el texto suene de nivel B2.",
                "ex": [
                    ["Viele Zuwanderer sprechen gut Deutsch. *Trotzdem* finden sie oft keine Wohnung.", "Muchos inmigrantes hablan bien alemán. Igual muchas veces no consiguen departamento."],
                    ["*Obwohl* er seit Jahren hier lebt, hat er die Staatsangehörigkeit noch nicht beantragt.", "Aunque vive acá hace años, todavía no pidió la ciudadanía."],
                    ["Das Viertel ist sehr vielfältig, *deshalb* gibt es jedes Jahr ein Straßenfest.", "El barrio es muy diverso; por eso todos los años hay una fiesta en la calle."],
                    ["Viele haben Vorurteile, *weil* sie keine Migranten kennen.", "Muchos tienen prejuicios porque no conocen a ningún migrante."],
                    ["Die Integrationskurse sind kostenlos; *folglich* nehmen viele daran teil.", "Los cursos de integración son gratuitos; por consiguiente, muchos participan."],
                ],
                "warn": "En un texto argumentativo no repitas *aber* y *weil* en cada frase: alternalos con *trotzdem, obwohl, deshalb, folglich*. Pero ojo con el verbo cada vez que cambiás de tipo de conector.",
                "q": [
                    q("Completá: *Viele sprechen gut Deutsch. ___ finden sie keine Arbeit.*", "Trotzdem", ["Trotzdem", "Deshalb", "Obwohl"],
                      why="Hablar bien y no encontrar trabajo se contradicen: *trotzdem*. *obwohl* mandaría el verbo al final."),
                    q("Completá: *Das Viertel ist vielfältig, deshalb ___ es viele Feste.*", "gibt", ["gibt", "es gibt", "geben"],
                      why="*deshalb* ocupa el primer lugar: sigue el verbo, y el *es* ya está escrito detrás."),
                ],
            },
            {
                "h": "indem, ohne … zu, statt … zu: el gerundio castellano",
                "r": "El castellano usa el gerundio («se aprende **leyendo**») y «sin / en vez de + infinitivo». El alemán no tiene gerundio para eso: ***indem*** + verbo al final dice **cómo** se logra algo; ***ohne … zu*** / ***ohne dass*** dicen «sin…»; ***(an)statt … zu*** / ***(an)statt dass*** dicen «en vez de…». Igual que *um … zu* / *damit*: **mismo sujeto → zu + infinitivo**; **otro sujeto → dass**. *indem* siempre lleva sujeto y verbo conjugado.",
                "table": {"head": ["Castellano", "Alemán", "Regla"], "rows": [
                    ["Se aprende leyendo.", "Man lernt, *indem* man liest.", "indem + verbo al final"],
                    ["Se fue sin saludar.", "Er ging, *ohne* zu grüßen.", "mismo sujeto: ohne … zu"],
                    ["Se fue sin que nadie lo viera.", "Er ging, *ohne dass* ihn jemand sah.", "otro sujeto: ohne dass"],
                    ["En vez de estudiar, mira tele.", "*Statt* zu lernen, sieht er fern.", "mismo sujeto: (an)statt … zu"],
                    ["En vez de que ayude la ciudad, los vecinos hacen todo.", "*Statt dass* die Stadt hilft, machen die Nachbarn alles.", "otro sujeto: (an)statt dass"],
                ]},
                "ex": [
                    ["Sie hat Deutsch gelernt, *indem* sie viele Serien gesehen *hat*.", "Aprendió alemán mirando muchas series."],
                    ["Er ist nach Deutschland gekommen, *ohne* ein Wort Deutsch *zu sprechen*.", "Llegó a Alemania sin hablar una palabra de alemán."],
                    ["*Anstatt* zu klagen, sollten wir etwas tun.", "En vez de quejarnos, deberíamos hacer algo."],
                ],
                "warn": "El gerundio no se traduce con un participio: «Ich lerne hörend» no se dice; es *Ich lerne, **indem** ich zuhöre* (o *durch Zuhören*). Con «sin» o «en vez de» + infinitivo, no te olvides el *zu*: *ohne **zu** fragen*, nunca «ohne fragen». Y el subjuntivo castellano («sin que nadie lo viera») va en indicativo: *ohne dass ihn jemand **sah***.",
                "tip": "¿El gerundio responde a *Wie?* (¿cómo?, ¿de qué manera?) → *indem*. Si es «mientras» («Caminando por la calle, vi a Ana»), no es *indem*: *Als ich durch die Straße ging, …*",
                "q": [
                    q("«Se aprende practicando.»", "Man lernt, indem man übt.", ["Man lernt, indem man übt.", "Man lernt übend.", "Man lernt, indem übt man."],
                      why="*indem* dice cómo, y manda el verbo al final. El participio en *-d* no traduce este gerundio."),
                    q("«Se fue sin pagar.»", "Er ging, ohne zu bezahlen.", ["Er ging, ohne zu bezahlen.", "Er ging, ohne bezahlen.", "Er ging, ohne dass bezahlen."],
                      why="Es el mismo el que se va y el que no paga: *ohne … zu*. Sin el *zu* no se puede."),
                    q("«Lo hizo sin que yo lo supiera.»", "Er hat es gemacht, ohne dass ich es wusste.", ["Er hat es gemacht, ohne dass ich es wusste.", "Er hat es gemacht, ohne es zu wissen.", "Er hat es gemacht, ohne dass ich es wüsste zu."],
                      why="Lo hizo él y no lo sabía yo: con dos sujetos va *ohne dass*. *ohne es zu wissen* sería «sin saberlo él»."),
                ],
            },
            {
             "h": "«Depende»: es kommt darauf an, abhängen von, je nachdem",
             "r": "«Depende», solo, como respuesta: ***Es kommt darauf an.*** Si decís **de qué** depende: ***abhängen von*** + Dativ (*Das hängt vom Wetter ab*). Y para unir dos cosas, «según cómo…»: ***je nachdem***, con una pregunta detrás (*wie, wann, ob*) y el verbo al final.",
             "table": {
              "head": [
               "Castellano",
               "Alemán",
               "Ejemplo"
              ],
              "rows": [
               [
                "Depende.",
                "Es kommt darauf an.",
                "Kommst du mit? – Es kommt darauf an."
               ],
               [
                "depende de algo",
                "abhängen von + Dat.",
                "Der Preis hängt von der Größe ab."
               ],
               [
                "depende de si…",
                "es hängt davon ab, ob …",
                "Es hängt davon ab, ob ich Zeit habe."
               ],
               [
                "según cómo, según cuándo",
                "je nachdem, wie / wann / ob …",
                "Wir gehen, je nachdem, wie das Wetter ist."
               ]
              ]
             },
             "ex": [
              [
               "*Es kommt darauf an*, wann ihr fahrt.",
               "Depende de cuándo salgan ustedes."
              ],
              [
               "Der Preis *hängt von* der Größe *ab*.",
               "El precio depende del tamaño."
              ],
              [
               "Ich nehme das Rad oder den Bus, *je nachdem*, wie das Wetter ist.",
               "Voy en bici o en colectivo, según cómo esté el tiempo."
              ],
              [
               "Das *hängt* nur *von dir ab*.",
               "Eso depende solo de vos."
              ]
             ],
             "warn": "Cada verbo con la suya, y ninguna es el «de» que uno espera: *abhängen **von***, *ankommen **auf***. «Depende de vos» es *Das hängt **von dir** ab* o *Es kommt **auf dich** an*.",
             "tip": "*je nachdem* no va nunca solo con un sustantivo: siempre lo sigue una pregunta, *je nachdem, **wie** …*, *je nachdem, **ob** …*",
             "q": [
              {
               "prompt": "Te invitan y todavía no sabés. «Depende.»",
               "answer": "Es kommt darauf an.",
               "options": [
                "Es kommt darauf an.",
                "Es hängt ab.",
                "Es hängt von."
               ],
               "why": "Como respuesta sola: *Es kommt darauf an*. *Abhängen* necesita decir de qué."
              },
              {
               "prompt": "«Según cómo esté el tiempo…»",
               "answer": "je nachdem, wie das Wetter ist",
               "options": [
                "je nachdem, wie das Wetter ist",
                "je nachdem das Wetter",
                "es kommt an das Wetter"
               ],
               "why": "*Je nachdem* va con una pregunta detrás: *wie, wann, ob*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["die Einwanderung", "la inmigración", "Die Einwanderung hat die Stadt verändert."],
        ["der Zuwanderer", "el inmigrante", "Viele Zuwanderer besuchen einen Integrationskurs."],
        ["die Herkunft", "el origen, la procedencia", "Die Herkunft eines Menschen sagt nichts über seinen Charakter."],
        ["das Vorurteil", "el prejuicio", "Viele Vorurteile verschwinden, wenn man sich kennenlernt."],
        ["die Vielfalt", "la diversidad", "Die Vielfalt der Kulturen macht das Viertel interessant."],
        ["die Minderheit", "la minoría", "In diesem Land leben mehrere sprachliche Minderheiten."],
        ["die Staatsangehörigkeit", "la nacionalidad, la ciudadanía", "Sie hat die deutsche Staatsangehörigkeit beantragt."],
        ["die Einbürgerung", "la naturalización", "Für die Einbürgerung braucht man einen Sprachnachweis."],
        ["die Aufenthaltserlaubnis", "el permiso de residencia", "Seine Aufenthaltserlaubnis gilt zwei Jahre."],
        ["die Gleichberechtigung", "la igualdad de derechos", "Die Gleichberechtigung von Mann und Frau steht im Grundgesetz."],
        ["das Zusammenleben", "la convivencia", "Ein Straßenfest ist gut für das Zusammenleben im Viertel."],
        ["sich einleben", "adaptarse, acostumbrarse (a un lugar nuevo)", "Nach einem Jahr hat sie sich gut eingelebt."],
        ["ausgrenzen", "excluir, marginar", "Niemand sollte wegen seiner Herkunft ausgegrenzt werden."],
        ["benachteiligen", "perjudicar, discriminar", "Bei der Wohnungssuche werden Ausländer oft benachteiligt."],
        ["folglich", "por consiguiente", "Die Kurse sind kostenlos; folglich sind sie immer voll."],
    ],
    "items": [
        # parte 0 — obwohl, trotzdem, trotz
        ch(0, "Elegí el conector.", "Er arbeitet weiter, ___ er müde ist.", "obwohl", ["obwohl", "trotzdem", "trotz"], "Verbo al final (*ist*): subordinante → *obwohl*."),
        ch(0, "Elegí el conector.", "Er ist müde. ___ arbeitet er weiter.", "Trotzdem", ["Trotzdem", "Obwohl", "Trotz"], "Verbo justo detrás: adverbio → *trotzdem*."),
        ch(0, "Elegí el conector.", "___ des Regens gehen wir spazieren.", "Trotz", ["Trotz", "Trotzdem", "Obwohl"], "Sustantivo en genitivo: preposición *trotz*."),
        ch(0, "Elegí la continuación.", "Obwohl sie wenig Zeit hat, …", "… hilft sie uns.", ["… hilft sie uns.", "… sie hilft uns.", "… sie uns hilft."], "Después de la subordinada, la principal empieza con el verbo."),
        ch(0, "Elegí el orden correcto.", "(Igual vino.)", "Trotzdem ist er gekommen.", ["Trotzdem ist er gekommen.", "Trotzdem er ist gekommen.", "Trotzdem er gekommen ist."], "*trotzdem* en posición 1 → verbo conjugado detrás."),
        ch(0, "¿obwohl o auch wenn?", "___ es morgen regnet, machen wir das Fest. (no sabemos si va a llover)", "Auch wenn", ["Auch wenn", "Obwohl", "Trotzdem"], "Hipótesis, no hecho: *auch wenn*."),
        cz(0, "Escribí el conector.", "___ er seit zehn Jahren hier lebt, spricht er kaum Deutsch.", "Obwohl", note="Subordinada al principio, verbo *lebt* al final: *Obwohl*."),
        cz(0, "Escribí la forma de *haben*.", "Obwohl sie keine Zeit ___, hilft sie uns.", "hat", note="Con *obwohl*, el verbo conjugado al final."),
        cz(0, "Escribí el conector.", "Die Wohnung ist teuer. Wir nehmen sie ___.", "trotzdem", ["trotzdem", "dennoch"], note="Adverbio en el campo medio: «igual»."),
        cz(0, "Escribí el artículo definido (el, la, los) en genitivo.", "Trotz ___ Kritik hält die Regierung an dem Plan fest.", "der", note="*die Kritik* → genitivo *der Kritik*."),
        cz(0, "Escribí la forma de *sein* en pasado.", "Er ging zur Arbeit, obwohl er krank ___.", "war", note="Präteritum de *sein*, al final por *obwohl*."),
        tr(0, "Aunque está cansada, trabaja.", "Obwohl sie müde ist, arbeitet sie.", _nc("Obwohl sie müde ist, arbeitet sie.", "Sie arbeitet, obwohl sie müde ist."), "Verbo al final en la subordinada; verbo, coma, verbo."),
        tr(0, "Llueve. Igual vamos a pasear.", "Es regnet. Trotzdem gehen wir spazieren.", _nc("Es regnet. Trotzdem gehen wir spazieren.", "Es regnet, trotzdem gehen wir spazieren.", "Es regnet. Wir gehen trotzdem spazieren.", "Es regnet, wir gehen trotzdem spazieren.", "Es regnet, aber wir gehen trotzdem spazieren."), "*trotzdem* en posición 1 → verbo detrás."),
        tr(0, "A pesar de la lluvia jugamos al fútbol.", "Trotz des Regens spielen wir Fußball.", ["Trotz des Regens spielen wir Fußball.", "Wir spielen trotz des Regens Fußball.", "Trotz des Regens spielten wir Fußball.", "Wir spielten trotz des Regens Fußball.", "Trotz des Regens haben wir Fußball gespielt.", "Wir haben trotz des Regens Fußball gespielt."], "*trotz* + genitivo: *des Regens*."),
        ty(0, "Uní las dos oraciones con *obwohl* (empezá con *Ich*).", "Ich gehe zur Arbeit. Ich bin krank.", "Ich gehe zur Arbeit, obwohl ich krank bin.", _nc("Ich gehe zur Arbeit, obwohl ich krank bin."), "*obwohl* + verbo al final: *bin*."),
        # parte 1 — causa y consecuencia
        ch(1, "Elegí el conector.", "Er ist krank, ___ bleibt er zu Hause.", "deshalb", ["deshalb", "weil", "obwohl"], "Consecuencia + verbo detrás: *deshalb*."),
        ch(1, "Elegí el conector.", "Er bleibt zu Hause, ___ er krank ist.", "weil", ["weil", "deshalb", "denn"], "Causa con verbo al final: *weil*. (*denn* pediría *denn er ist krank*.)"),
        ch(1, "Elegí el conector.", "Es hat stark geschneit, ___ die Schule geschlossen blieb.", "sodass", ["sodass", "deshalb", "obwohl"], "Verbo al final y consecuencia: *sodass*."),
        ch(1, "Elegí la palabra.", "Der Kurs war ___ voll, dass viele warten mussten.", "so", ["so", "zu", "sehr"], "«Tan … que» = *so … dass*."),
        ch(1, "¿Cuál es el más formal?", "«por consiguiente»", "folglich", ["folglich", "also", "darum"], "*folglich* es de registro escrito y formal."),
        ch(1, "Elegí la continuación.", "Ich habe den Bus verpasst, …", "… deshalb bin ich zu spät gekommen.", ["… deshalb bin ich zu spät gekommen.", "… deshalb ich bin zu spät gekommen.", "… deshalb ich zu spät gekommen bin."], "*deshalb* + verbo conjugado + sujeto."),
        ch(1, "¿Qué significa *also*?", "Es ist schon spät, also gehen wir.", "entonces, así que", ["entonces, así que", "también", "sin embargo"], "*also* ≠ inglés *also*: «también» es *auch*."),
        cz(1, "Escribí un conector de consecuencia.", "Die Mieten sind gestiegen, ___ ziehen viele Familien an den Stadtrand.", "deshalb", ["deshalb", "deswegen", "darum", "daher", "folglich", "also", "somit", "infolgedessen"], "Adverbio + verbo detrás (*ziehen*)."),
        cz(1, "Escribí la forma de *können*.", "Sie spricht so schnell, dass ich sie nicht verstehen ___.", "kann", note="*dass* → verbo conjugado al final, detrás del infinitivo."),
        cz(1, "Escribí la palabra que falta.", "Er war ___ müde, dass er sofort einschlief.", "so", note="*so* + adjetivo … *dass*."),
        cz(1, "Escribí el conector de causa.", "___ der Zug Verspätung hatte, kamen wir zu spät.", "Weil", ["Weil", "Da"], "Causa con verbo al final; al comienzo, *da* suena más formal."),
        cz(1, "Escribí el conector (de modo que).", "Es regnete stark, ___ das Konzert abgesagt wurde.", "sodass", ["sodass", "so dass"], "Consecuencia en subordinada: *sodass* (o *so dass*)."),
        tr(1, "Está enfermo, por eso se queda en casa.", "Er ist krank, deshalb bleibt er zu Hause.", _nc("Er ist krank, deshalb bleibt er zu Hause.", "Er ist krank, deswegen bleibt er zu Hause.", "Er ist krank, darum bleibt er zu Hause.", "Er ist krank, daher bleibt er zu Hause.", "Er ist krank. Deshalb bleibt er zu Hause.", "Er ist krank. Deswegen bleibt er zu Hause.", "Er ist krank, er bleibt deshalb zu Hause.") + ["Er ist krank, also bleibt er zu Hause.", "Er ist krank und bleibt deshalb zu Hause."], "*deshalb* + verbo + sujeto."),
        tr(1, "Estaba tan cansado que se durmió enseguida.", "Er war so müde, dass er sofort einschlief.", _nc("Er war so müde, dass er sofort einschlief.", "Er war so müde, dass er sofort eingeschlafen ist.", "Er war so müde, dass er gleich einschlief.", "Er war so müde, dass er gleich eingeschlafen ist."), "*so … dass*, con el verbo al final."),
        ty(1, "Reescribí con *deshalb* (empezá con *Ich will*).", "Ich lerne Deutsch, weil ich in Wien arbeiten will.", "Ich will in Wien arbeiten, deshalb lerne ich Deutsch.", _nc("Ich will in Wien arbeiten, deshalb lerne ich Deutsch.", "Ich will in Wien arbeiten. Deshalb lerne ich Deutsch.", "Ich will in Wien arbeiten, deswegen lerne ich Deutsch.", "Ich will in Wien arbeiten, darum lerne ich Deutsch.", "Ich will in Wien arbeiten, daher lerne ich Deutsch."), "La causa pasa adelante; *deshalb* presenta la consecuencia."),
        # parte 1 — más sodass y so … dass
        cz(1, "Escribí el conector (de modo que).", "Der Zug hatte Verspätung, ___ ich meinen Anschluss verpasst habe.", "sodass", ["sodass", "so dass"], "Consecuencia como subordinada: *sodass* + verbo al final (*verpasst habe*)."),
        ch(1, "Encontrá el error.", "¿Qué oración tiene un error?", "Er war zu müde, dass er sofort einschlief.", ["Er war zu müde, dass er sofort einschlief.", "Er war so müde, dass er sofort einschlief.", "Er war sehr müde, sodass er sofort einschlief."], "«tan … que» = *so … dass*. *zu* es «demasiado» y va con *um … zu*: *zu müde, um zu arbeiten*."),
        tr(1, "Llovía tanto que nos quedamos en casa.", "Es regnete so stark, dass wir zu Hause blieben.", _nc("Es regnete so stark, dass wir zu Hause blieben.", "Es regnete so stark, dass wir zu Hause geblieben sind.", "Es hat so stark geregnet, dass wir zu Hause geblieben sind.", "Es regnete so viel, dass wir zu Hause blieben.", "Es regnete so viel, dass wir zu Hause geblieben sind.", "Es hat so viel geregnet, dass wir zu Hause geblieben sind.", "Es regnete so sehr, dass wir zu Hause blieben.", "Es hat so sehr geregnet, dass wir zu Hause geblieben sind.", "Es regnete stark, sodass wir zu Hause blieben.", "Es hat stark geregnet, sodass wir zu Hause geblieben sind."), "«tanto … que» con un verbo = *so stark / so viel … dass*; verbo al final."),
        ty(1, "Uní con *so … dass*.", "Die Wohnung war sehr teuer. Wir konnten sie nicht mieten.", "Die Wohnung war so teuer, dass wir sie nicht mieten konnten.", _nc("Die Wohnung war so teuer, dass wir sie nicht mieten konnten."), "*so* reemplaza a *sehr* en la principal; *dass* manda *konnten* al final, detrás del infinitivo."),
        # parte 2 — el verbo según el conector
        ch(2, "¿Cuál es correcta?", "(… porque está enfermo.)", "…, denn er ist krank.", ["…, denn er ist krank.", "…, denn ist er krank.", "…, denn er krank ist."], "*denn* es de posición 0: orden normal."),
        ch(2, "¿Cuál es correcta?", "(… pero igual viene.)", "…, aber er kommt trotzdem.", ["…, aber er kommt trotzdem.", "…, aber kommt er trotzdem.", "…, aber trotzdem er kommt."], "*aber* no cuenta; *trotzdem* puede ir en el campo medio."),
        ch(2, "¿Qué tipo de conector es?", "folglich", "un adverbio: verbo detrás", ["un adverbio: verbo detrás", "un subordinante: verbo al final", "de posición 0: no cuenta"], "Como *deshalb*: *Folglich nehmen viele teil.*"),
        ch(2, "Elegí el conector.", "Viele Zuwanderer sprechen gut Deutsch. ___ finden sie oft keine Wohnung.", "Trotzdem", ["Trotzdem", "Deshalb", "Obwohl"], "El dato contradice lo esperable: *trotzdem*."),
        ch(2, "Elegí el conector.", "Das Viertel ist sehr vielfältig, ___ gibt es jedes Jahr ein Straßenfest.", "deshalb", ["deshalb", "trotzdem", "obwohl"], "Consecuencia lógica: *deshalb*."),
        ch(2, "Elegí la oración correcta.", "(Como todavía no tiene la ciudadanía, no puede votar.)", "Da sie die Staatsangehörigkeit noch nicht hat, darf sie nicht wählen.", ["Da sie die Staatsangehörigkeit noch nicht hat, darf sie nicht wählen.", "Da sie hat die Staatsangehörigkeit noch nicht, darf sie nicht wählen.", "Da sie die Staatsangehörigkeit noch nicht hat, sie darf nicht wählen."], "*da* = verbo al final; después, verbo, coma, verbo."),
        cz(2, "Escribí la forma de *kennen*.", "Viele haben Vorurteile, weil sie keine Migranten ___.", "kennen", note="*weil* → verbo al final."),
        cz(2, "Escribí la forma de *leben*.", "Obwohl er seit Jahren hier ___, fühlt er sich noch fremd.", "lebt", note="*seit* + presente (semana 20); *obwohl* → verbo al final."),
        cz(2, "Escribí la forma de *vermissen*.", "Sie hat sich gut eingelebt, trotzdem ___ sie ihre Familie sehr.", "vermisst", note="*trotzdem* + verbo + sujeto."),
        cz(2, "Escribí un conector de consecuencia formal.", "Die Integrationskurse sind kostenlos; ___ nehmen viele Menschen daran teil.", "folglich", ["folglich", "deshalb", "deswegen", "daher", "darum", "infolgedessen", "somit"], "Adverbio + verbo detrás (*nehmen*)."),
        cz(2, "Escribí el conector de posición 0.", "Sie lernt jeden Tag Deutsch, ___ sie will in Wien studieren. (porque)", "denn", note="Orden normal (*sie will*): es *denn*, no *weil*."),
        tr(2, "Aunque vive acá hace años, no tiene la ciudadanía.", "Obwohl er seit Jahren hier lebt, hat er die Staatsangehörigkeit nicht.", _nc("Obwohl er seit Jahren hier lebt, hat er die Staatsangehörigkeit nicht.", "Obwohl sie seit Jahren hier lebt, hat sie die Staatsangehörigkeit nicht.", "Obwohl er seit Jahren hier lebt, hat er nicht die Staatsangehörigkeit.", "Obwohl sie seit Jahren hier lebt, hat sie nicht die Staatsangehörigkeit.", "Obwohl er schon seit Jahren hier lebt, hat er die Staatsangehörigkeit nicht.", "Obwohl sie schon seit Jahren hier lebt, hat sie die Staatsangehörigkeit nicht.", "Er hat die Staatsangehörigkeit nicht, obwohl er seit Jahren hier lebt.", "Sie hat die Staatsangehörigkeit nicht, obwohl sie seit Jahren hier lebt.") + ["Obwohl er seit Jahren hier wohnt, hat er die Staatsangehörigkeit nicht.", "Obwohl sie seit Jahren hier wohnt, hat sie die Staatsangehörigkeit nicht."], "*seit* + presente; *obwohl* + verbo al final."),
        tr(2, "Muchos tienen prejuicios porque no conocen a ningún migrante.", "Viele haben Vorurteile, weil sie keine Migranten kennen.", _nc("Viele haben Vorurteile, weil sie keine Migranten kennen.", "Viele Menschen haben Vorurteile, weil sie keine Migranten kennen.", "Viele haben Vorurteile, weil sie keine Migrantinnen und Migranten kennen.", "Viele haben Vorurteile, denn sie kennen keine Migranten.", "Viele haben Vorurteile, weil sie keinen Migranten kennen.", "Viele Menschen haben Vorurteile, weil sie keinen Migranten kennen.", "Viele haben Vorurteile, denn sie kennen keinen Migranten."), "*weil* + verbo al final; «ningún» = *keine*."),
        ty(2, "Escribí en alemán, con artículo.", "«el prejuicio»", "das Vorurteil", note="*vor* + *das Urteil* (el juicio). " + MAY),
        li(2, "Staatsangehörigkeit", ["Staatsangehörigkeit", "Selbstständigkeit", "Gleichberechtigung"], "*die Staatsangehörigkeit* = la nacionalidad."),
        # repaso (semana 23): finalidad y zu / dass, mezclados con causa y consecuencia
        ch(2, "Elegí el conector.", "Viele besuchen einen Sprachkurs, ___ schneller Arbeit zu finden.", "um", ["um", "damit", "sodass"], "Finalidad con el mismo sujeto e infinitivo con *zu*: *um … zu*. *sodass* es consecuencia y lleva verbo conjugado."),
        ch(2, "Elegí el conector.", "Die Stadt bietet Kurse an, ___ sich die Neuen besser integrieren können.", "damit", ["damit", "um", "deshalb"], "Otro sujeto (la ciudad / los recién llegados) → *damit*, verbo al final. *deshalb* pediría el verbo en segundo lugar."),
        ch(2, "Elegí la forma correcta.", "(Espero que encontremos pronto un departamento.) Ich hoffe, ___.", "dass wir bald eine Wohnung finden", ["dass wir bald eine Wohnung finden", "bald eine Wohnung zu finden", "um bald eine Wohnung zu finden"], "«Espero que encontremos»: el sujeto cambia (yo / nosotros) → *dass* + indicativo. Con el mismo sujeto sería *Ich hoffe, bald eine Wohnung zu finden*."),
        ty(2, "Uní con *um … zu* o *damit* (lo que corresponda).", "Sie lernt Deutsch. Ihre Kinder sollen zweisprachig aufwachsen.", "Sie lernt Deutsch, damit ihre Kinder zweisprachig aufwachsen.", ["Sie lernt Deutsch, damit ihre Kinder zweisprachig aufwachsen.", "Sie lernt Deutsch, damit ihre Kinder zweisprachig aufwachsen können."], "Sujetos distintos (ella aprende, los hijos crecen) → *damit* + verbo al final. El *sollen* se va: *damit* ya expresa la finalidad."),
        ty(2, "Uní con *um … zu* o *damit* (lo que corresponda).", "Sie lernt Deutsch. Sie will mit den Nachbarn sprechen.", "Sie lernt Deutsch, um mit den Nachbarn zu sprechen.", ["Sie lernt Deutsch, um mit den Nachbarn zu sprechen.", "Sie lernt Deutsch, um mit den Nachbarn sprechen zu können.", "Sie lernt Deutsch, damit sie mit den Nachbarn sprechen kann."], "Mismo sujeto (ella) → *um … zu*; el *will* desaparece. *damit sie …* es posible, pero con un solo sujeto suena más natural *um … zu*."),
        tr(2, "Ahorra para poder estudiar.", "Er spart, um studieren zu können.", ["Er spart, um studieren zu können.", "Sie spart, um studieren zu können.", "Er spart Geld, um studieren zu können.", "Sie spart Geld, um studieren zu können.", "Er spart, damit er studieren kann.", "Sie spart, damit sie studieren kann."], "Mismo sujeto → *um … zu*; el modal va último, con *zu*: *studieren zu können*. Nunca «für studieren»."),
        # parte 2 — indem
        ch(2, "Elegí el conector.", "Man kann viel Geld sparen, ___ man mit dem Fahrrad fährt.", "indem", ["indem", "damit", "ohne dass"], "«yendo en bici» dice **cómo** se ahorra → *indem* + verbo al final."),
        ch(2, "Encontrá el error.", "¿Qué oración tiene un error?", "Er verbessert sein Deutsch sprechend mit den Nachbarn.", ["Er verbessert sein Deutsch sprechend mit den Nachbarn.", "Er verbessert sein Deutsch, indem er mit den Nachbarn spricht.", "Er verbessert sein Deutsch durch Gespräche mit den Nachbarn."], "El gerundio castellano («hablando») no es un participio: *indem er … spricht* o *durch* + sustantivo."),
        cz(2, "Escribí la forma de *singen*.", "Sie integriert sich, indem sie in einem Chor ___.", "singt", note="*indem* → verbo conjugado al final."),
        tr(2, "Aprendí alemán mirando series.", "Ich habe Deutsch gelernt, indem ich Serien gesehen habe.", _nc("Ich habe Deutsch gelernt, indem ich Serien gesehen habe.", "Ich habe Deutsch gelernt, indem ich Serien geschaut habe.", "Ich habe Deutsch gelernt, indem ich Serien angesehen habe.", "Ich habe Deutsch gelernt, indem ich Serien angeschaut habe.", "Ich lernte Deutsch, indem ich Serien sah.", "Ich habe Deutsch gelernt, indem ich Serien sah.", "Ich habe Deutsch durch Serien gelernt.", "Ich habe Deutsch mit Serien gelernt."), "«mirando series» (cómo) → *indem ich Serien gesehen habe*; o *durch Serien*. Nunca «Serien sehend»."),
        ty(2, "Contestá con *indem*: ¿cómo encontraste amigos?", "Ich habe Freunde gefunden. Ich bin in einen Verein eingetreten.", "Ich habe Freunde gefunden, indem ich in einen Verein eingetreten bin.", _nc("Ich habe Freunde gefunden, indem ich in einen Verein eingetreten bin.", "Indem ich in einen Verein eingetreten bin, habe ich Freunde gefunden."), "*indem* + verbo al final (*eingetreten bin*)."),
        # parte 2 — ohne … zu / ohne dass
        ch(2, "Elegí la forma.", "Er ist gegangen, ___ sich zu verabschieden.", "ohne", ["ohne", "ohne dass", "statt dass"], "Mismo sujeto (él se va, él no saluda) e infinitivo con *zu* → *ohne … zu*."),
        ch(2, "Elegí la forma.", "Er ist gegangen, ___ es jemand gemerkt hat.", "ohne dass", ["ohne dass", "ohne", "ohne zu"], "Otro sujeto (*jemand*) → *ohne dass* + verbo al final, en indicativo."),
        tr(2, "Entró sin golpear. (golpear a la puerta: anklopfen)", "Er kam herein, ohne anzuklopfen.", _nc("Er kam herein, ohne anzuklopfen.", "Er ist hereingekommen, ohne anzuklopfen.", "Sie kam herein, ohne anzuklopfen.", "Sie ist hereingekommen, ohne anzuklopfen.", "Er kam herein, ohne zu klopfen.", "Er ist hereingekommen, ohne zu klopfen.", "Sie kam herein, ohne zu klopfen.", "Sie ist hereingekommen, ohne zu klopfen.", "Er kam rein, ohne anzuklopfen.", "Er kam rein, ohne zu klopfen."), "«sin + infinitivo» = *ohne … zu*; con separable, el *zu* va en el medio: *anzuklopfen*."),
        tr(2, "Lo logró sin que nadie lo ayudara.", "Er hat es geschafft, ohne dass ihm jemand geholfen hat.", _nc("Er hat es geschafft, ohne dass ihm jemand geholfen hat.", "Er schaffte es, ohne dass ihm jemand half.", "Er hat es geschafft, ohne dass jemand ihm geholfen hat.", "Sie hat es geschafft, ohne dass ihr jemand geholfen hat.", "Sie schaffte es, ohne dass ihr jemand half.", "Er hat es geschafft, ohne dass ihm einer geholfen hat.", "Er hat es geschafft, ohne dass ihm jemand half."), "Otro sujeto (*jemand*) → *ohne dass*, en indicativo aunque el castellano diga «ayudara». *helfen* + dativo: *ihm*."),
        ty(2, "Uní con *ohne … zu*.", "Er hat den Vertrag unterschrieben. Er hat ihn nicht gelesen.", "Er hat den Vertrag unterschrieben, ohne ihn zu lesen.", _nc("Er hat den Vertrag unterschrieben, ohne ihn zu lesen.", "Er hat den Vertrag unterschrieben, ohne ihn gelesen zu haben."), "Mismo sujeto → *ohne … zu*; el *nicht* desaparece porque *ohne* ya niega."),
        # parte 2 — (an)statt … zu / (an)statt dass
        ch(2, "Elegí el conector.", "(En vez de estudiar, mira tele todo el día.) ___ zu lernen, sieht er den ganzen Tag fern.", "Statt", ["Statt", "Ohne", "Damit"], "«En vez de estudiar» = *(An)statt … zu*. Mismo sujeto → infinitivo con *zu*."),
        cz(2, "Escribí la palabra que falta.", "Anstatt ___ die Stadt hilft, müssen die Nachbarn alles allein machen.", "dass", note="Otro sujeto (*die Stadt*) → *anstatt dass* + verbo al final."),
        ch(2, "Encontrá el error.", "¿Qué oración tiene un error?", "Statt arbeiten, schläft er.", ["Statt arbeiten, schläft er.", "Statt zu arbeiten, schläft er.", "Er schläft, anstatt zu arbeiten."], "Falta el *zu*: *statt zu arbeiten*. En castellano «en vez de trabajar» no lleva nada, en alemán sí."),
        tr(2, "En vez de quejarnos, deberíamos hacer algo.", "Statt zu klagen, sollten wir etwas tun.", _nc("Statt zu klagen, sollten wir etwas tun.", "Anstatt zu klagen, sollten wir etwas tun.", "Statt uns zu beschweren, sollten wir etwas tun.", "Anstatt uns zu beschweren, sollten wir etwas tun.", "Statt zu klagen, sollten wir etwas machen.", "Anstatt zu klagen, sollten wir etwas machen.", "Statt uns zu beschweren, sollten wir etwas machen.", "Anstatt uns zu beschweren, sollten wir etwas machen.", "Wir sollten etwas tun, statt zu klagen.", "Wir sollten etwas tun, anstatt zu klagen.", "Wir sollten etwas tun, statt uns zu beschweren.", "Wir sollten etwas tun, anstatt uns zu beschweren."), "Mismo sujeto → *(an)statt … zu*; la parte con *statt* ocupa la posición 1 → *sollten wir*."),
        # parte 2 — repaso mezclado: weder/entweder, je … desto, als, ob, relativas, sondern
        tr(2, "No tengo ni tiempo ni ganas.", "Ich habe weder Zeit noch Lust.", _nc("Ich habe weder Zeit noch Lust.", "Ich habe weder Zeit noch Lust dazu."), "*weder … noch* ya niega: nada de *nicht* ni *kein* (semana 29)."),
        ch(2, "Elegí el conector.", "___ wir finden bald eine Lösung, oder wir verlieren die Wohnung.", "Entweder", ["Entweder", "Weder", "Sowohl"], "«o … o» = *entweder … oder*. Acá *entweder* va afuera y sigue el orden normal (*wir finden*)."),
        tr(2, "Cuantos más vecinos conocés, mejor te sentís.", "Je mehr Nachbarn du kennst, desto besser fühlst du dich.", _nc("Je mehr Nachbarn du kennst, desto besser fühlst du dich.", "Je mehr Nachbarn du kennst, umso besser fühlst du dich.", "Je mehr Nachbarn man kennt, desto besser fühlt man sich.", "Je mehr Nachbarn man kennt, umso besser fühlt man sich.", "Je mehr Nachbarn du kennst, desto wohler fühlst du dich.", "Je mehr Nachbarn du kennst, umso wohler fühlst du dich."), "*je*: verbo al final (*kennst*); *desto* + comparativo + verbo + sujeto (*fühlst du dich*)."),
        ch(2, "Elegí el conector.", "___ ich 2015 nach Deutschland kam, sprach ich kein Wort Deutsch.", "Als", ["Als", "Wenn", "Wann"], "Una vez en el pasado → *als*."),
        cz(2, "Escribí el conector.", "Viele wissen nicht, ___ sie Anspruch auf einen Integrationskurs haben. (si)", "ob", note="«no saben **si**…» es una pregunta indirecta → *ob*, no *wenn*."),
        cz(2, "Escribí el relativo.", "Das ist die Nachbarin, mit ___ ich jeden Tag Deutsch spreche.", "der", note="*mit* + dativo femenino → *mit der*. La preposición va adelante del relativo."),
        tr(2, "Los vecinos con los que hablo son muy amables.", "Die Nachbarn, mit denen ich spreche, sind sehr nett.", _nc("Die Nachbarn, mit denen ich spreche, sind sehr nett.", "Die Nachbarn, mit denen ich rede, sind sehr nett.", "Die Nachbarn, mit denen ich spreche, sind sehr freundlich.", "Die Nachbarn, mit denen ich rede, sind sehr freundlich."), "Plural en dativo → *denen* (no «den»), con *mit* adelante."),
        ch(2, "Elegí el conector.", "Er kommt nicht aus Syrien, ___ aus dem Irak.", "sondern", ["sondern", "aber", "trotzdem"], "Después de *nicht*, para poner lo correcto («sino de Irak») → *sondern*."),
        # parte 0 — repaso: preposiciones (semana 20) y schon, noch, erst (semana 21)
        cz(0, "Escribí el artículo definido (el, la, los).", "Obwohl er gegen ___ Plan war, hat er mitgemacht. (der Plan)", "den", note="*gegen* + acusativo: *den Plan*."),
        ch(0, "Elegí el artículo.", "Trotz des Regens bin ich mit ___ Fahrrad gefahren.", "dem", ["dem", "das", "den"], "*trotz* + genitivo, pero *mit* + dativo: *mit dem Fahrrad*."),
        tr(0, "Aunque ya no trabaja, se levanta a las seis. (él)", "Obwohl er nicht mehr arbeitet, steht er um sechs auf.", ["Obwohl er nicht mehr arbeitet, steht er um sechs auf.", "Obwohl er nicht mehr arbeitet, steht er um sechs Uhr auf.", "Er steht um sechs auf, obwohl er nicht mehr arbeitet.", "Er steht um sechs Uhr auf, obwohl er nicht mehr arbeitet.", "Obwohl er nicht mehr arbeitet, steht er um 6 auf.", "Obwohl er nicht mehr arbeitet, steht er um 6 Uhr auf."], "«Ya no» = *nicht mehr*; con *obwohl*, verbo al final."),
        tr(0, "Recién empecé hace dos semanas.", "Ich habe erst vor zwei Wochen angefangen.", ["Ich habe erst vor zwei Wochen angefangen.", "Erst vor zwei Wochen habe ich angefangen.", "Ich habe erst vor zwei Wochen begonnen.", "Erst vor zwei Wochen habe ich begonnen."], "«Recién» (hace poco, menos de lo esperado) = *erst*; «hace» terminado = *vor*."),
        # encontrá el error, dictado y repaso (semanas 19 a 27)
        fx(0, "Obwohl es regnet, wir gehen spazieren.", "wir gehen", "gehen wir", "orden", "La subordinada con *obwohl* ocupa la posición 1: después de la coma va el verbo y después el sujeto: *gehen wir spazieren*."),
        fx(0, "Trotzdem dem Regen sind wir gegangen.", "Trotzdem dem Regen", "Trotz des Regens", "preposición", "Delante de un sustantivo va la preposición *trotz* + genitivo: *trotz des Regens*. *trotzdem* es un adverbio y va solo: *Es regnete. Trotzdem sind wir gegangen.*"),
        fx(1, "Ich war krank, deshalb ich bin zu Hause geblieben.", "deshalb ich bin", "deshalb bin ich", "orden", "*deshalb* ocupa la posición 1: el verbo viene enseguida: *deshalb bin ich*. El castellano «por eso yo me quedé» no cambia el orden; el alemán sí."),
        di(0, "Trotz des schlechten Wetters sind wir ans Meer gefahren.", note="*trotz* + genitivo: *des schlechten Wetters*, con -es y -en. *ans* = *an das*: hacia dónde, acusativo."),
        di(1, "Er hat keinen Job gefunden, deshalb ist er zurückgekehrt.", ["Er hat keinen Job gefunden deshalb ist er zurückgekehrt."], "*keinen Job*: masculino en acusativo, con -en. Y *deshalb* + verbo enseguida: *ist er*."),
        ty(2, "Escribí dos oraciones sobre una amiga que se mudó a Alemania: una con *obwohl* y otra con *deshalb*.", "(aunque al principio no hablaba alemán, se adaptó rápido · por eso ahora se siente como en casa)", "Obwohl sie am Anfang kein Deutsch sprach, hat sie sich schnell eingelebt. Deshalb fühlt sie sich jetzt zu Hause.", _mix(["Obwohl sie am Anfang kein Deutsch sprach, hat sie sich schnell eingelebt.", "Obwohl sie anfangs kein Deutsch sprach, hat sie sich schnell eingelebt.", "Obwohl sie am Anfang kein Deutsch gesprochen hat, hat sie sich schnell eingelebt.", "Obwohl sie am Anfang kein Deutsch sprach, lebte sie sich schnell ein.", "Sie hat sich schnell eingelebt, obwohl sie am Anfang kein Deutsch sprach."], ["Deshalb fühlt sie sich jetzt zu Hause.", "Deshalb fühlt sie sich jetzt wie zu Hause.", "Deshalb fühlt sie sich jetzt wohl.", "Sie fühlt sich deshalb jetzt zu Hause.", "Jetzt fühlt sie sich deshalb wie zu Hause."]), "*obwohl* manda el verbo al final; después de la coma, el verbo de la principal. *deshalb* en posición 1 → verbo enseguida: *Deshalb fühlt sie sich*."),
        cz(2, "Escribí *wurde*, *würde* o *worden*.", "Wenn ich mehr Zeit hätte, ___ ich einen Sprachkurs machen.", "würde", note="Repaso de la semana 25: lo que harías → *würde* + infinitivo. *wurde* es pasado (o pasiva) y *worden* va solo en la pasiva con *ist*."),
        cz(2, "Escribí el adjetivo con su terminación.", "Viele Menschen haben ___ Vorurteile. (alt)", "alte", note="Repaso de la semana 19: sin artículo, el adjetivo lleva la terminación que tendría el artículo: plural en acusativo (*die*) → *alte Vorurteile*."),
        tr(2, "En Alemania se habla mucho de la inmigración.", "In Deutschland wird viel über Einwanderung gesprochen.", ["In Deutschland wird viel über Einwanderung gesprochen.", "In Deutschland wird viel über die Einwanderung gesprochen.", "Es wird in Deutschland viel über Einwanderung gesprochen.", "Es wird in Deutschland viel über die Einwanderung gesprochen.", "In Deutschland spricht man viel über Einwanderung.", "In Deutschland spricht man viel über die Einwanderung."], "Repaso de las semanas 22 y 27: «se habla» → pasiva sin sujeto, siempre en singular: *wird … gesprochen*. Y «hablar de» = *sprechen über* + acusativo."),
        cz(2, "Escribí el artículo definido (el, la, los).", "Wegen ___ Krieges mussten viele Menschen ihre Heimat verlassen.", "des", note="Repaso de la semana 26: *wegen* + genitivo; *der Krieg* → *des Krieges*, con -es."),
        # lo que piden los programas oficiales y no estaba
        bl(9, ch(2, "Elegí la forma correcta.", "Kommst du morgen mit? – Es kommt darauf ___, wie lange ich arbeite.", "an", ["an", "ab", "auf"], "«Depende» → *es kommt darauf **an***.")),
        bl(9, ch(2, "Elegí la forma correcta.", "Der Preis hängt ___ der Größe ab.", "von", ["von", "auf", "an"], "*Abhängen* va con ***von***.")),
        bl(9, ch(2, "Elegí la forma correcta.", "Ich nehme das Rad oder den Bus, je ___, wie das Wetter ist.", "nachdem", ["nachdem", "desto", "mehr"], "«Según cómo» → *je nachdem, wie*.")),
        bl(9, cz(2, "Completá.", "Das hängt vom Wetter ___. (depende)", "ab", note="*abhängen*: el *ab* se va al final.")),
        bl(9, cz(2, "Completá.", "Es kommt ___ an, ob er Zeit hat. (depende)", "darauf", note="*Ankommen **auf*** → *darauf*.")),
        bl(9, tr(2, "Depende de vos.", "Das hängt von dir ab", accept=["Das hängt von dir ab", "Es hängt von dir ab", "Das kommt auf dich an", "Es kommt auf dich an"], note="*Abhängen **von** dir*, o *ankommen **auf** dich*.")),
        bl(9, fx(2, "Das hängt auf dem Wetter ab.", "auf dem", "vom", "preposicion", "*Abhängen* va con *von*: *vom Wetter*.")),
    ],
}
