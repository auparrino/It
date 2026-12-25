# -*- coding: utf-8 -*-
"""Semana 28 — Nachdem er gegessen hatte (B1): Plusquamperfekt y conectores temporales para contar una historia."""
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

WEEK = {
    "week": 28,
    "title": "Nachdem er gegessen hatte",
    "level": "B1",
    "focus": "El pasado del pasado y los conectores de tiempo: ordenar los hechos de una historia.",
    "fare": "Contar una historia o una biografía, decir qué pasó antes, después, mientras y desde cuándo.",
    "tema": "Plusquamperfekt; nachdem, bevor, während, seitdem, bis, sobald; biografías, contar una historia",
    "keys": [
        "Plusquamperfekt = *hatte / war* + participio: *Ich hatte schon gegessen*.",
        "Sirve para lo que pasó **antes** de otro momento del pasado.",
        "*Nachdem er gegessen hatte, ging er*: Plusquamperfekt + Präteritum.",
        "*bevor, sobald, bis* + presente para el futuro: el alemán no tiene subjuntivo ahí.",
        "*während* = mientras; *seitdem* = desde que (si sigue, presente).",
        "Subordinada adelante → la principal arranca con el verbo.",
    ],
    "lesson": {
        "intro": "Para contar una historia no alcanza con poner verbos en pasado: hay que ordenarlos. Esta semana sumás el «había hecho» del alemán y seis conectores que dicen qué pasó antes, después, al mismo tiempo, desde cuándo y hasta cuándo. Con eso ya podés contar una vida entera.",
        "parts": [
            {"h": "El pasado del pasado", "blocks": [0, 1]},
            {"h": "Antes y después: nachdem, bevor, sobald", "blocks": [2, 3, 4]},
            {"h": "Mientras, desde, hasta: contar una vida", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "hatte / war + participio",
                "r": "El **Plusquamperfekt** es lo que **ya había pasado** antes de otro momento del pasado. Se arma como el Perfekt, pero con el **Präteritum del auxiliar**: *hatte* o *war* + participio al final. En castellano es igual: «había comido», «había llegado».",
                "table": {"head": ["Persona", "con haben", "con sein"], "rows": [
                    ["ich", "hatte gegessen", "war gefahren"],
                    ["du", "hattest gegessen", "warst gefahren"],
                    ["er, sie, es", "hatte gegessen", "war gefahren"],
                    ["wir", "hatten gegessen", "waren gefahren"],
                    ["ihr", "hattet gegessen", "wart gefahren"],
                    ["sie, Sie", "hatten gegessen", "waren gefahren"],
                ]},
                "ex": [
                    ["Ich *hatte* schon *gegessen*.", "Ya había comido."],
                    ["Sie *war* nach Berlin *gezogen*.", "Se había mudado a Berlín."],
                    ["Wir *hatten* die Karten schon *gekauft*.", "Ya habíamos comprado las entradas."],
                ],
                "warn": "*haben* o *sein*: la misma elección que en el Perfekt (semana 12). Movimiento o cambio de estado → *war*: *Er war nach Hause gefahren*, no *Er hatte nach Hause gefahren*.",
                "tip": "Si sabés el Perfekt, ya sabés el Plusquamperfekt: *hat* pasa a *hatte*, *ist* pasa a *war*.",
                "q": [
                    q("Completá: *Ich ___ den Film schon gesehen.* (Plusquamperfekt)", "hatte", ["hatte", "war", "wurde"],
                      why="*sehen* va con *haben*: en el pasado del pasado, *hatte gesehen*."),
                    q("Completá: *Sie ___ schon gegangen.* (Plusquamperfekt)", "war", ["war", "hatte", "wurde"],
                      why="*gehen* va con *sein*: en el pasado del pasado, *war gegangen*. Es «ya se había ido»."),
                ],
            },
            {
                "h": "¿Para qué sirve?",
                "r": "El Plusquamperfekt solo tiene sentido **en relación con otro pasado**: marca qué pasó **antes**. Lo típico: la historia avanza en Präteritum y, cuando querés volver atrás, saltás al Plusquamperfekt.",
                "table": {"head": ["Antes (Plusquamperfekt)", "Después (el relato)"], "rows": [
                    ["Der Zug war abgefahren.", "Wir kamen an."],
                    ["Sie hatte schlecht geschlafen.", "Sie war müde."],
                    ["Er war in Italien aufgewachsen.", "Er erzählte es uns."],
                ]},
                "ex": [
                    ["Als wir ankamen, *war* der Zug schon *abgefahren*.", "Cuando llegamos, el tren ya se había ido."],
                    ["Sie war müde, weil sie schlecht *geschlafen hatte*.", "Estaba cansada porque había dormido mal."],
                    ["Er erzählte, dass er in Italien *aufgewachsen war*.", "Contó que se había criado en Italia."],
                ],
                "warn": "No lo uses solo porque algo es «muy pasado»: *1990 habe ich in Rom gewohnt* va en Perfekt o Präteritum. El Plusquamperfekt necesita otro punto del pasado que venga después.",
                "tip": "En la subordinada, el auxiliar cierra la oración: *…, weil sie schlecht geschlafen **hatte***.",
                "q": [
                    q("Completá: *Als wir ankamen, ___ der Film schon angefangen.*", "hatte", ["hatte", "war", "wurde"],
                      why="*anfangen* va con *haben*, y empezó antes de que llegáramos: *hatte angefangen*."),
                    q("*Als ich kam, war Paul schon gegangen.* ¿Qué pasó primero?", "Paul se fue.", ["Paul se fue.", "Yo llegué.", "Las dos cosas a la vez."],
                      why="*war gegangen* es anterior a *kam*: cuando llegué, ya no estaba."),
                ],
            },
            {
                "h": "nachdem: después de que",
                "r": "*nachdem* (después de que) abre una subordinada: verbo al final. Lo que dice es **anterior** a la principal, así que va un tiempo «más atrás».",
                "table": {"head": ["Subordinada con nachdem", "Principal"], "rows": [
                    ["Plusquamperfekt: *Nachdem er gegessen hatte,*", "Präteritum: *ging er spazieren.*"],
                    ["Perfekt: *Nachdem er gegessen hat,*", "Präsens: *geht er spazieren.*"],
                ]},
                "ex": [
                    ["*Nachdem* sie das Abitur *gemacht hatte*, studierte sie Medizin.", "Después de terminar el secundario, estudió medicina."],
                    ["*Nachdem* wir *ausgewandert waren*, lernten wir Deutsch.", "Después de emigrar, aprendimos alemán."],
                    ["*Nachdem* ich *gefrühstückt habe*, fahre ich zur Arbeit.", "Después de desayunar, voy al trabajo."],
                ],
                "warn": "En castellano decimos «después de comer», con infinitivo. En alemán *nachdem* necesita una oración con sujeto: *Nachdem ich gegessen hatte*, nunca *Nachdem essen*. Si es solo un sustantivo, usás la preposición *nach*: *nach dem Essen*.",
                "tip": "Con la subordinada adelante, la principal arranca con el verbo: *Nachdem er gegessen hatte, **ging** er…* (verbo, coma, verbo).",
                "q": [
                    q("Completá: *Nachdem er die Firma ___ hatte, wurde er reich.*", "gegründet", ["gegründet", "gründete", "gründen"],
                      why="*hatte* pide un participio: *gegründet hatte*, «había fundado»."),
                    q("Completá: *Nachdem sie angekommen ___, rief sie ihre Mutter an.*", "war", ["war", "hatte", "wurde"],
                      why="*ankommen* va con *sein*: *angekommen war*. *hatte* es para los verbos con *haben*."),
                ],
            },
            {
                "h": "bevor: antes de que",
                "r": "*bevor* (antes de que, antes de) también manda el verbo al final. A diferencia de *nachdem*, no hace falta cambiar de tiempo: las dos partes suelen ir en el **mismo tiempo**.",
                "ex": [
                    ["*Bevor* ich nach Deutschland *ging*, lernte ich ein bisschen Deutsch.", "Antes de irme a Alemania, aprendí un poco de alemán."],
                    ["Ruf mich an, *bevor* du *kommst*.", "Llamame antes de venir."],
                    ["*Bevor* er Schriftsteller *wurde*, arbeitete er als Lehrer.", "Antes de ser escritor, trabajó de profesor."],
                ],
                "warn": "«Antes de + infinitivo» no se arma con *zu*: *Bevor ich esse…*, no *Bevor zu essen*. Con un sustantivo va la preposición *vor*: *vor dem Essen*.",
                "more": ["*bevor* (conjunción) no es *vorher* (adverbio, «antes»): *Ich esse. Vorher wasche ich mir die Hände.*"],
                "q": [
                    q("«Antes de irse, cerró la ventana.»", "Bevor er ging, schloss er das Fenster.", ["Bevor er ging, schloss er das Fenster.", "Bevor zu gehen, schloss er das Fenster.", "Bevor er ging, er schloss das Fenster."],
                      why="*bevor* no lleva infinitivo: va con sujeto y verbo al final, *bevor er ging*. Y después de la coma sigue el otro verbo."),
                    q("Completá: *___ dem Frühstück lese ich die Zeitung.*", "Vor", ["Vor", "Bevor", "Vorher"],
                      why="*dem Frühstück* es un sustantivo: *vor*. *bevor* necesita un verbo: *bevor ich frühstücke*."),
                ],
            },
            {
                "h": "sobald: en cuanto",
                "r": "*sobald* = «en cuanto, apenas»: lo de la principal pasa **inmediatamente después**. Muy común para el futuro, con presente: *Sobald ich Zeit habe, rufe ich dich an*.",
                "ex": [
                    ["*Sobald* ich *ankomme*, schreibe ich dir.", "Apenas llegue, te escribo."],
                    ["*Sobald* sie das Geld *gespart hatte*, kaufte sie ein Ticket.", "En cuanto juntó la plata, se compró un pasaje."],
                    ["Ich rufe dich an, *sobald* ich mehr *weiß*.", "Te llamo en cuanto sepa algo más."],
                ],
                "warn": "Para el futuro el castellano pide subjuntivo («en cuanto **llegue**»); el alemán usa el **presente** de siempre: *sobald ich ankomme*. No hay subjuntivo que buscar.",
                "tip": "*sobald* y *wenn* se parecen; *sobald* subraya que es **enseguida**.",
                "q": [
                    q("Completá: *Sobald der Film ___, gehen wir.*", "zu Ende ist", ["zu Ende ist", "ist zu Ende", "zu Ende war"],
                      why="*sobald* manda el verbo al final, y lo demás está en presente: *zu Ende ist*."),
                    q("«Apenas llegue, te llamo.»", "Sobald ich ankomme, rufe ich dich an.", ["Sobald ich ankomme, rufe ich dich an.", "Sobald ich ankomme, ich rufe dich an.", "Sobald ankomme ich, rufe ich dich an."],
                      why="La parte de *sobald* cierra con su verbo, y después de la coma viene el otro: *rufe ich*."),
                ],
            },
            {
                "h": "während: mientras",
                "r": "*während* como conjunción = «mientras»: dos cosas **al mismo tiempo**, en el mismo tiempo verbal. En la semana 26 lo viste como preposición con genitivo (*während des Studiums*); acá abre una oración con el verbo al final.",
                "table": {"head": ["Preposición (+ genitivo)", "Conjunción (+ oración)"], "rows": [
                    ["während des Studiums", "während er studierte"],
                    ["während der Reise", "während wir reisten"],
                ]},
                "ex": [
                    ["*Während* sie *studierte*, arbeitete sie in einem Café.", "Mientras estudiaba, trabajaba en un café."],
                    ["Ich koche, *während* du den Tisch *deckst*.", "Yo cocino mientras vos ponés la mesa."],
                ],
                "warn": "*Während er studierte, arbeitete er…*, no *Während er studierte, er arbeitete…*: después de la coma va el verbo.",
                "q": [
                    q("Completá: *Während ich ___, hörte ich Musik.*", "kochte", ["kochte", "gekocht", "koche"],
                      why="*hörte* está en pasado, y las dos cosas pasaban juntas: *kochte*."),
                    q("Completá: *___ des Krieges lebte die Familie in Wien.*", "Während", ["Während", "Bevor", "Seitdem"],
                      why="Delante hay un genitivo, *des Krieges*, sin verbo: *während*, durante. *bevor* y *seitdem* piden verbo."),
                ],
            },
            {
                "h": "seitdem y bis: desde que, hasta que",
                "r": "*seitdem* (o *seit*) = «desde que»: algo empezó y **sigue**. Como con la preposición *seit* (semana 20), si sigue hasta hoy va en **presente**. *bis* = «hasta que»: marca el final.",
                "ex": [
                    ["*Seitdem* ich in Berlin *wohne*, fahre ich viel Fahrrad.", "Desde que vivo en Berlín, ando mucho en bici."],
                    ["*Seit* er *ausgewandert ist*, hat er Heimweh.", "Desde que emigró, extraña su tierra."],
                    ["Wir warten, *bis* der Regen *aufhört*.", "Esperamos hasta que pare la lluvia."],
                    ["Sie arbeitete dort, *bis* sie in den Ruhestand *ging*.", "Trabajó ahí hasta que se jubiló."],
                ],
                "warn": "En «hasta que **pare**» el castellano pide subjuntivo; el alemán, presente: *bis der Regen aufhört*. Y «hace dos años que vivo acá» es *Ich wohne seit zwei Jahren hier*: presente, no Perfekt.",
                "more": ["*seitdem* también es adverbio («desde entonces»), con el verbo segundo: *2015 bin ich ausgewandert. Seitdem lebe ich in Hamburg.*"],
                "q": [
                    q("Completá: *___ ich Deutsch lerne, verstehe ich viele Lieder.*", "Seitdem", ["Seitdem", "Bis", "Bevor"],
                      why="Empezó y sigue hasta hoy: *seitdem*. *bis* marca el final, y *bevor*, lo de antes."),
                    q("Completá: *Warte hier, ___ ich zurückkomme.*", "bis", ["bis", "seit", "nachdem"],
                      why="Volver es el final de la espera: *bis*. *seit* marca el comienzo."),
                ],
            },
            {
                "h": "Contar una biografía",
                "r": "En una biografía escrita el relato va en **Präteritum**, y los conectores ordenan la vida. Si la subordinada va adelante, ocupa el casillero 1: la principal arranca con el **verbo**.",
                "table": {"head": ["Conector", "Significado", "Tiempos"], "rows": [
                    ["nachdem", "después de que", "Plusquamperfekt → Präteritum"],
                    ["bevor", "antes de que", "el mismo tiempo"],
                    ["während", "mientras", "el mismo tiempo"],
                    ["seitdem", "desde que", "presente si sigue hoy"],
                    ["bis", "hasta que", "el mismo tiempo"],
                    ["sobald", "en cuanto", "presente para el futuro"],
                ]},
                "ex": [
                    ["Marie Curie *wuchs* in Warschau *auf*.", "Marie Curie se crió en Varsovia."],
                    ["*Nachdem* sie die Schule *abgeschlossen hatte*, *arbeitete* sie als Hauslehrerin.", "Después de terminar la escuela, trabajó de institutriz."],
                    ["1891 *zog* sie nach Paris, wo sie Physik *studierte*.", "En 1891 se mudó a París, donde estudió física."],
                    ["*Bevor* sie 1934 *starb*, *hatte* sie zwei Nobelpreise *gewonnen*.", "Antes de morir, en 1934, había ganado dos premios Nobel."],
                ],
                "warn": "*Nachdem sie die Schule abgeschlossen hatte, sie arbeitete…* está mal: después de la coma va directo el verbo: *…, arbeitete sie*.",
                "tip": "Los años van solos, sin preposición: *1891 zog sie nach Paris*. Nada de «in 1891» (o, más largo, *im Jahr 1891*).",
                "q": [
                    q("¿Qué oración es correcta?", "Nachdem er ausgewandert war, gründete er eine Firma.", ["Nachdem er ausgewandert war, gründete er eine Firma.", "Nachdem er ausgewandert war, er gründete eine Firma.", "Nachdem er war ausgewandert, gründete er eine Firma."],
                      why="La primera parte cierra con *war*, y después de la coma viene el otro verbo: *gründete er*."),
                    q("«En 1990 se mudó a Hamburgo.»", "1990 zog er nach Hamburg.", ["1990 zog er nach Hamburg.", "In 1990 zog er nach Hamburg.", "1990 er zog nach Hamburg."],
                      why="El año va solo o con *im Jahr*, nunca con *in*. Y ocupa el primer lugar: sigue *zog*."),
                ],
            },
            {
             "h": "Cambiar: ändern, wechseln, tauschen",
             "r": "«Cambiar» son tres verbos. ***ändern***: la cosa sigue siendo la misma, pero queda distinta (*den Text ändern*). ***wechseln***: sacás una y ponés otra del mismo tipo (*den Arzt wechseln*). ***tauschen***: vos me das, yo te doy (*die Plätze tauschen*).",
             "table": {
              "head": [
               "Verbo",
               "Cuándo",
               "Con qué"
              ],
              "rows": [
               [
                "ändern",
                "queda distinta",
                "den Plan, den Text, das Rezept"
               ],
               [
                "sich ändern",
                "cambia sola",
                "Die Zeiten ändern sich."
               ],
               [
                "wechseln",
                "una por otra",
                "den Arzt, die Schule, das Thema, Geld"
               ],
               [
                "tauschen",
                "vos me das, yo te doy",
                "die Plätze, Bücher"
               ],
               [
                "umtauschen",
                "devolver y llevarse otra",
                "die Hose im Geschäft"
               ],
               [
                "sich umziehen",
                "cambiarse de ropa",
                "Ich ziehe mich um."
               ]
              ]
             },
             "ex": [
              [
               "Ich habe den letzten Satz *geändert*.",
               "Cambié la última oración."
              ],
              [
               "Wir *wechseln* jetzt das Thema.",
               "Ahora cambiamos de tema."
              ],
              [
               "Wollen wir die Plätze *tauschen*?",
               "¿Cambiamos los asientos?"
              ],
              [
               "Ich möchte diese Hose *umtauschen*.",
               "Quisiera cambiar este pantalón."
              ]
             ],
             "warn": "*umziehen* sin *sich* es **mudarse** de casa: *Wir ziehen um*, nos mudamos; *Ich ziehe mich um*, me cambio de ropa.",
             "tip": "El «de» del castellano te avisa: cambiar **el** plan, *den Plan ändern*; cambiar **de** médico, *den Arzt wechseln*.",
             "q": [
              {
               "prompt": "Dejaste a tu médico y ahora vas a otro.",
               "answer": "Ich habe den Arzt gewechselt.",
               "options": [
                "Ich habe den Arzt gewechselt.",
                "Ich habe den Arzt geändert.",
                "Ich habe den Arzt getauscht."
               ],
               "why": "Sacaste uno y pusiste otro: *wechseln*. *Geändert* sería que el mismo médico quedó distinto."
              },
              {
               "prompt": "Corregís el final de tu mail.",
               "answer": "Ich ändere den Schluss.",
               "options": [
                "Ich ändere den Schluss.",
                "Ich wechsle den Schluss.",
                "Ich tausche den Schluss."
               ],
               "why": "El mail es el mismo, con otro final: *ändern*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["aufwachsen", "criarse, crecer", "Sie ist in einem kleinen Dorf aufgewachsen."],
        ["auswandern", "emigrar", "Nachdem er ausgewandert war, lebte er in Kanada."],
        ["zurückkehren", "volver, regresar", "Nach dem Krieg kehrte die Familie nach Wien zurück."],
        ["die Heimat", "la tierra natal, el lugar de uno", "Er vermisst seine Heimat."],
        ["gründen", "fundar", "1998 gründete sie eine eigene Firma."],
        ["erfinden", "inventar", "Wer hat das Telefon erfunden?"],
        ["die Erfindung", "el invento", "Das Rad ist eine sehr alte Erfindung."],
        ["berühmt", "famoso", "Mit ihrem ersten Roman wurde sie berühmt."],
        ["der Erfolg", "el éxito", "Nach vielen Jahren hatte er endlich Erfolg."],
        ["scheitern", "fracasar", "Sein erstes Projekt ist gescheitert."],
        ["die Jugend", "la juventud, la adolescencia", "In seiner Jugend spielte er Fußball."],
        ["der Ruhestand", "la jubilación, el retiro", "Seit 2020 ist mein Vater im Ruhestand."],
        ["das Ereignis", "el acontecimiento", "Die Hochzeit war ein großes Ereignis."],
        ["der Schriftsteller", "el escritor", "Bevor er Schriftsteller wurde, war er Arzt."],
        ["der Krieg", "la guerra", "Während des Krieges lebten sie in der Schweiz."],
    ],
    "items": [
        # parte 0 — Plusquamperfekt
        ch(0, "Elegí el auxiliar (Plusquamperfekt).", "Ich ___ schon gegessen.", "hatte", ["hatte", "war", "wurde"], "*essen* va con *haben*: *ich hatte gegessen*."),
        ch(0, "Elegí el auxiliar (Plusquamperfekt).", "Wir ___ schon nach Hause gegangen.", "waren", ["waren", "hatten", "wurden"], "Movimiento → *sein*: *wir waren gegangen*."),
        ch(0, "Elegí el auxiliar (Plusquamperfekt).", "Der Zug ___ schon abgefahren.", "war", ["war", "hatte", "wurde"], "*abfahren* va con *sein*: *war abgefahren*."),
        ch(0, "¿Qué tiempo es?", "Sie hatte das Buch gelesen.", "Plusquamperfekt", ["Plusquamperfekt", "Perfekt", "Präteritum"], "*hatte* + participio = Plusquamperfekt («había leído»)."),
        ch(0, "Elegí el participio.", "Er war in Italien ___.", "aufgewachsen", ["aufgewachsen", "aufwachsen", "aufwuchs"], "*aufwachsen* → *aufgewachsen*, con *ge* en el medio."),
        ch(0, "¿Qué pasó primero?", "Als ich ankam, war Paul schon gegangen.", "Paul se fue.", ["Paul se fue.", "Yo llegué.", "Las dos cosas a la vez."], "El Plusquamperfekt (*war gegangen*) marca lo anterior."),
        cz(0, "Escribí *hatte* o *war*.", "Als wir ankamen, ___ das Konzert schon angefangen.", "hatte", note="*anfangen* va con *haben*: *hatte angefangen*."),
        cz(0, "Escribí *hatte* o *war*.", "Er war müde, weil er nicht gut geschlafen ___.", "hatte", note="*schlafen* va con *haben*; en la subordinada, el auxiliar al final."),
        cz(0, "Escribí *hatte* o *war*.", "Bevor sie nach Berlin kam, ___ sie zwei Jahre in Wien gewesen.", "war", note="*sein* hace el Perfekt con *sein*: *war gewesen*."),
        cz(0, "Escribí el participio de *auswandern*.", "Seine Großeltern waren 1950 nach Argentinien ___.", "ausgewandert", note="Separable: *aus-ge-wandert*, con *sein*."),
        cz(0, "Escribí la forma de *haben*.", "Wir ___ die Karten schon gekauft, aber dann wurde das Konzert abgesagt.", "hatten", note="*wir hatten gekauft*: lo anterior a la cancelación. *wir haben gekauft* sería lo mismo que se cuenta, no lo de antes."),
        tr(0, "Ya había comido.", "Ich hatte schon gegessen.", ["Ich hatte schon gegessen.", "Ich hatte bereits gegessen."], "«había» + participio = *hatte* + participio."),
        tr(0, "Cuando llegamos, el tren ya se había ido.", "Als wir ankamen, war der Zug schon abgefahren.", ["Als wir ankamen, war der Zug schon abgefahren.", "Als wir ankamen, war der Zug bereits abgefahren.", "Als wir ankamen, war der Zug schon weg.", "Der Zug war schon abgefahren, als wir ankamen.", "Als wir angekommen sind, war der Zug schon abgefahren.", "Als wir ankamen, war der Zug bereits weg."], "*abfahren* es irse: con *sein*, *war abgefahren*. Lo anterior va en Plusquamperfekt; el relato, en Präteritum."),
        ty(0, "Pasá al Plusquamperfekt.", "Sie ist nach Berlin gezogen.", "Sie war nach Berlin gezogen.", note="*ist* → *war*; el participio no cambia."),
        li(0, "ausgewandert", ["ausgewandert", "eingewandert", "gewandert"], "*ausgewandert* = emigrado; *eingewandert* = inmigrado."),
        # parte 1 — nachdem, bevor, sobald
        ch(1, "Elegí la forma correcta.", "Nachdem er gegessen ___, ging er spazieren.", "hatte", ["hatte", "hat", "war"], "Principal en Präteritum → *nachdem* + Plusquamperfekt."),
        ch(1, "Elegí la forma correcta.", "Nachdem ich gefrühstückt habe, ___ ich zur Arbeit.", "fahre", ["fahre", "fuhr", "gefahren"], "*nachdem* + Perfekt → principal en presente."),
        ch(1, "Elegí el conector.", "___ du gehst, mach bitte das Licht aus.", "Bevor", ["Bevor", "Nachdem", "Seitdem"], "«Antes de irte»: *bevor*."),
        ch(1, "¿Qué oración es correcta?", "(Después de llegar, me llamó.)", "Nachdem sie angekommen war, rief sie mich an.", ["Nachdem sie angekommen war, rief sie mich an.", "Nachdem sie angekommen war, sie rief mich an.", "Nachdem sie war angekommen, rief sie mich an."], "Verbo al final en la subordinada; verbo primero en la principal."),
        ch(1, "Elegí el conector.", "___ ich das Ergebnis habe, schreibe ich dir.", "Sobald", ["Sobald", "Bevor", "Während"], "«En cuanto lo tenga»: *sobald* + presente."),
        ch(1, "¿Preposición o conjunción?", "___ dem Essen trinken wir einen Kaffee.", "Nach", ["Nach", "Nachdem", "Danach"], "Con un sustantivo va la preposición *nach* + dativo."),
        cz(1, "Escribí el conector (después de que).", "___ wir das Haus gekauft hatten, hatten wir kein Geld mehr.", "Nachdem", note="Plusquamperfekt en la subordinada: *nachdem*."),
        cz(1, "Escribí *hatte* o *war*.", "Nachdem sie zurückgekehrt ___, suchte sie eine Wohnung.", "war", note="*zurückkehren* es movimiento: *war zurückgekehrt*."),
        cz(1, "Escribí el conector (antes de que).", "Er las alles noch einmal, ___ er den Brief abschickte.", "bevor", note="«Antes de mandarla»: *bevor* + oración.", accept=["bevor", "ehe"]),
        cz(1, "Escribí el conector (en cuanto).", "Ich komme, ___ ich fertig bin.", "sobald", note="*sobald* + presente, aunque hable del futuro."),
        cz(1, "Escribí *gründen* en Präteritum.", "Nachdem er sein Studium abgebrochen hatte, ___ er eine Firma.", "gründete", note="Principal en Präteritum, con el verbo primero: *gründete er*."),
        tr(1, "Después de comer, fuimos al parque.", "Nachdem wir gegessen hatten, gingen wir in den Park.", ["Nachdem wir gegessen hatten, gingen wir in den Park.", "Nachdem wir gegessen hatten, sind wir in den Park gegangen.", "Wir gingen in den Park, nachdem wir gegessen hatten.", "Nach dem Essen gingen wir in den Park.", "Nach dem Essen sind wir in den Park gegangen."], "«Después de + infinitivo» = *nachdem* + oración completa (o *nach dem Essen*)."),
        tr(1, "Antes de irme, te llamo.", "Bevor ich gehe, rufe ich dich an.", ["Bevor ich gehe, rufe ich dich an.", "Bevor ich gehe, ruf ich dich an.", "Ich rufe dich an, bevor ich gehe.", "Ich ruf dich an, bevor ich gehe."], "*bevor* + oración con sujeto; sin *zu*."),
        ty(1, "Uní las dos oraciones con *sobald*, empezando por *Sobald*.", "Ich habe Zeit. Ich helfe dir.", "Sobald ich Zeit habe, helfe ich dir.", note="Subordinada adelante: verbo al final, coma, verbo de la principal."),
        li(1, "gegründet", ["gegründet", "gegrüßt", "begründet"], "*gegründet* = fundado, de *gründen*."),
        # parte 2 — während, seitdem, bis, biografía
        ch(2, "Elegí el conector.", "(al mismo tiempo) ___ ich koche, deckst du den Tisch.", "Während", ["Während", "Bevor", "Nachdem"], "Simultaneidad: *während*."),
        ch(2, "Elegí el conector.", "Wir warten, ___ der Regen aufhört.", "bis", ["bis", "seit", "während"], "«Hasta que pare»: *bis* + presente."),
        ch(2, "Elegí el conector.", "___ er in Hamburg wohnt, fährt er viel Fahrrad.", "Seitdem", ["Seitdem", "Bis", "Bevor"], "Empezó y sigue: *seitdem* + presente."),
        ch(2, "Elegí el verbo.", "Seit sie in Deutschland ___, lernt sie Deutsch.", "ist", ["ist", "war", "wurde"], "Sigue hasta hoy: presente."),
        ch(2, "Elegí la oración correcta.", "(En 1891 se mudó a París.)", "1891 zog sie nach Paris.", ["1891 zog sie nach Paris.", "In 1891 zog sie nach Paris.", "1891 sie zog nach Paris."], "Año sin preposición, y el verbo segundo."),
        cz(2, "Escribí *während*, *bis* o *seit*.", "___ seines Studiums lebte er in Rom.", "Während", note="Acá *während* es preposición, con genitivo: *seines Studiums*. *seit* pediría dativo: *seit seinem Studium*."),
        cz(2, "Escribí el conector (hasta que).", "Sie arbeitete als Ärztin, ___ sie in den Ruhestand ging.", "bis", note="Marca el final: *bis*."),
        cz(2, "Escribí el conector (desde que).", "___ er berühmt ist, hat er keine Zeit mehr.", "Seitdem", ["Seitdem", "Seit"], "*seitdem* o *seit* + presente."),
        cz(2, "Escribí *zurückkehren* en Präteritum (solo la parte que falta).", "Nachdem der Krieg zu Ende gegangen war, ___ die Familie in ihre Heimat zurück.", "kehrte", note="Separable: *kehrte … zurück*."),
        cz(2, "Escribí el participio de *werden*.", "Nachdem er berühmt ___ war, zog er nach Berlin.", "geworden", note="*werden* → *geworden* (con *sein*): «se había vuelto famoso»."),
        tr(2, "Mientras (ella) estudiaba, trabajaba en un bar.", "Während sie studierte, arbeitete sie in einer Bar.", ["Während sie studierte, arbeitete sie in einer Bar.", "Sie arbeitete in einer Bar, während sie studierte.", "Während sie studiert hat, hat sie in einer Bar gearbeitet.", "Während sie studierte, hat sie in einer Bar gearbeitet.", "Sie hat in einer Bar gearbeitet, während sie studierte.", "Während sie studierte, arbeitete sie in einer Kneipe."], "*während* + verbo al final; después, verbo y sujeto."),
        tr(2, "Desde que vivo en Alemania, hablo mucho alemán.", "Seitdem ich in Deutschland wohne, spreche ich viel Deutsch.", ["Seitdem ich in Deutschland wohne, spreche ich viel Deutsch.", "Seit ich in Deutschland wohne, spreche ich viel Deutsch.", "Seitdem ich in Deutschland lebe, spreche ich viel Deutsch.", "Seit ich in Deutschland lebe, spreche ich viel Deutsch.", "Ich spreche viel Deutsch, seitdem ich in Deutschland wohne.", "Ich spreche viel Deutsch, seit ich in Deutschland wohne.", "Ich spreche viel Deutsch, seitdem ich in Deutschland lebe.", "Ich spreche viel Deutsch, seit ich in Deutschland lebe."], "Sigue hasta hoy: presente en las dos partes."),
        tr(2, "Esperá hasta que yo vuelva.", "Warte, bis ich zurückkomme.", ["Warte, bis ich zurückkomme.", "Warte, bis ich wiederkomme.", "Wartet, bis ich zurückkomme.", "Warten Sie, bis ich zurückkomme.", "Warte, bis ich zurück bin.", "Warte, bis ich wieder da bin.", "Warten Sie, bis ich zurück bin.", "Warte bis ich zurück bin."], "«hasta que vuelva» = *bis* + presente: *zurückkomme*."),
        # parte 2 — repaso: fechas y años en una biografía
        cz(2, "Escribí el año en letras.", "Goethe wurde 1749 geboren: ___.", "siebzehnhundertneunundvierzig", note="De 1100 a 1999, el año va en centenas: *siebzehnhundert* + *neunundvierzig* (unidad primero). Nada de *tausend*."),
        cz(2, "Escribí el ordinal. (28.)", "Er wurde am ___ August geboren.", "achtundzwanzigsten", note="Desde el 20, *-sten*; con *am*, *-en*: *am achtundzwanzigsten August* (*am 28. August*)."),
        tr(2, "Murió el 1 de marzo de 1932.", "Er starb am ersten März 1932.", ["Er starb am ersten März 1932.", "Er starb am 1. März 1932.", "Er ist am ersten März 1932 gestorben.", "Er ist am 1. März 1932 gestorben.", "Sie starb am ersten März 1932.", "Sie starb am 1. März 1932.", "Am 1. März 1932 starb er.", "Am ersten März 1932 starb er.", "Sie ist am 1. März 1932 gestorben.", "Sie ist am ersten März 1932 gestorben.", "Am 1. März 1932 ist er gestorben.", "Am 1. März 1932 starb sie."], "Día con ordinal (*am ersten*) y el año al final, sin preposición."),
        ty(2, "Uní con *nachdem* (lo primero pasó antes), empezando por *Nachdem*.", "Er wanderte aus. Er gründete eine Firma.", "Nachdem er ausgewandert war, gründete er eine Firma.", note="Lo anterior en Plusquamperfekt (*war ausgewandert*), la principal en Präteritum."),
        ty(2, "Pasá al Präteritum (estilo de biografía).", "Er ist 1920 nach Paris gezogen.", "Er zog 1920 nach Paris.", ["Er zog 1920 nach Paris.", "1920 zog er nach Paris."], "*ziehen – zog – ist gezogen*. En el Präteritum desaparecen el auxiliar y el participio: un solo verbo, en segundo lugar."),
        ty(2, "Pasá al Präteritum (estilo de biografía).", "Sie ist in einem kleinen Dorf aufgewachsen.", "Sie wuchs in einem kleinen Dorf auf.", note="*aufwachsen – wuchs auf – ist aufgewachsen*: irregular y separable, *auf* al final."),
        ty(2, "Pasá al Präteritum (estilo de biografía).", "Er hat 1952 den Nobelpreis gewonnen.", "Er gewann 1952 den Nobelpreis.", ["Er gewann 1952 den Nobelpreis.", "1952 gewann er den Nobelpreis."], "*gewinnen – gewann – gewonnen*: Präteritum con *a*, participio con *o*."),
        ty(2, "Pasá al Präteritum (estilo de biografía).", "Sie hat mit 30 Jahren ihr erstes Buch geschrieben.", "Sie schrieb mit 30 Jahren ihr erstes Buch.", note="*schreiben – schrieb – geschrieben*. Ojo: no «schreibte»."),
        ty(2, "Pasá al Präteritum (estilo de biografía).", "Er hat in Hamburg gewohnt und hat dort Medizin studiert.", "Er wohnte in Hamburg und studierte dort Medizin.", note="Regulares: *-te*. *wohnte, studierte*. En castellano elegirías entre «vivía» y «vivió»; en alemán es la misma forma."),
        ty(2, "Pasá al Präteritum (estilo de biografía).", "Sie ist 1985 in Berlin gestorben.", "Sie starb 1985 in Berlin.", ["Sie starb 1985 in Berlin.", "1985 starb sie in Berlin."], "*sterben – starb – ist gestorben* (e → a)."),
        ch(2, "Elegí la oración correcta (Präteritum).", "(Lo pensó mucho y después cerró la empresa.)", "Er dachte lange nach und schloss dann die Firma.", ["Er dachte lange nach und schloss dann die Firma.", "Er denkt lange nach und schließt dann die Firma.", "Er dächte lange nach und schlösse dann die Firma."], "*denken* es mixto: *dachte* (no «denkte»). *schließen* es irregular: *schloss* (no «schließte»)."),
        ty(2, "Escribí en alemán, con artículo.", "«el escritor»", "der Schriftsteller", note="*die Schrift* (el escrito) + *stellen*: antes, «eine Schrift stellen» era redactar un escrito. " + MAY),
        # repaso (semana 23): um … zu / damit, zu / dass
        ch(2, "Elegí la conjunción.", "Sie zog nach Paris, ___ Malerei zu studieren.", "um", ["um", "damit", "dass"], "Mismo sujeto (ella se muda, ella estudia) e infinitivo con *zu*: *um … zu*."),
        ch(2, "Elegí la conjunción.", "Die Eltern arbeiteten hart, ___ die Kinder studieren konnten.", "damit", ["damit", "um"], "Otro sujeto (los padres trabajan, los hijos estudian) → *damit* + verbo al final, en indicativo (nuestro «para que pudieran» va en subjuntivo)."),
        ty(2, "Uní con *damit* o *um … zu* (lo que corresponda).", "Er schrieb ihr jeden Tag. Sie sollte ihn nicht vergessen.", "Er schrieb ihr jeden Tag, damit sie ihn nicht vergaß.", ["Er schrieb ihr jeden Tag, damit sie ihn nicht vergaß.", "Er schrieb ihr jeden Tag, damit sie ihn nicht vergisst.", "Er schrieb ihr jeden Tag, damit sie ihn nicht vergessen würde."], "Sujetos distintos (él escribe, ella no olvida) → *damit*. El *sollte* desaparece: *damit* ya dice la finalidad."),
        tr(2, "Ella esperaba que él volviera.", "Sie hoffte, dass er zurückkam.", ["Sie hoffte, dass er zurückkam.", "Sie hoffte, dass er zurückkommt.", "Sie hoffte, dass er zurückkommen würde.", "Sie hoffte, er würde zurückkommen.", "Sie hoffte, dass er wiederkam.", "Sie hoffte, dass er wiederkommen würde.", "Sie hoffte, er käme zurück.", "Sie hoffte, dass er zurückkäme.", "Sie hoffte, dass er zurückkehrte.", "Sie hoffte, dass er zurückkehren würde."], "Otro sujeto → *dass*, sin subjuntivo como nuestro «volviera». *zurückzukommen* sería «esperaba volver» (ella misma)."),
        # parte 2 — repaso: als, wenn, wann en una biografía
        ch(2, "Elegí el conector.", "___ sie 20 war, zog sie nach Hamburg.", "Als", ["Als", "Wenn", "Wann"], "Una vez en el pasado (a los 20) → *als*. *wenn* en pasado es «cada vez que»; *wann*, solo para preguntar."),
        ch(2, "Elegí el conector.", "Immer ___ er Geld hatte, reiste er.", "wenn", ["wenn", "als", "wann"], "Algo repetido en el pasado («cada vez que») → *wenn*."),
        cz(2, "Escribí *als*, *wenn* o *wann*.", "Weißt du, ___ dein Opa geboren wurde?", "wann", note="Pregunta (indirecta) por el momento → *wann*. *als* y *wenn* no preguntan."),
        tr(2, "Cuando terminó la escuela, se fue a Mendoza. (él)", "Als er die Schule beendet hatte, ging er nach Mendoza.", ["Als er die Schule beendet hatte, ging er nach Mendoza.", "Als er mit der Schule fertig war, ging er nach Mendoza.", "Als er die Schule abgeschlossen hatte, ging er nach Mendoza.", "Nachdem er die Schule beendet hatte, ging er nach Mendoza.", "Nachdem er die Schule abgeschlossen hatte, ging er nach Mendoza.", "Als er die Schule beendete, ging er nach Mendoza.", "Als er die Schule beendet hatte, zog er nach Mendoza.", "Nachdem er die Schule beendet hatte, zog er nach Mendoza.", "Als er mit der Schule fertig war, zog er nach Mendoza.", "Als sie die Schule beendet hatte, ging sie nach Mendoza.", "Als sie mit der Schule fertig war, ging sie nach Mendoza."], "Una vez en el pasado → *als* (o *nachdem* + Plusquamperfekt). Nunca *wenn* para un hecho único."),
        # parte 1 — más sobald, bis, bevor
        tr(1, "Llamame en cuanto llegues.", "Ruf mich an, sobald du ankommst.", ["Ruf mich an, sobald du ankommst.", "Sobald du ankommst, ruf mich an.", "Ruf mich an, sobald du da bist.", "Sobald du da bist, ruf mich an.", "Ruf mich an, sobald du angekommen bist.", "Sobald du angekommen bist, ruf mich an."], "«en cuanto llegues» (subjuntivo) → *sobald* + presente (*ankommst*), con el separable junto al final."),
        ch(1, "Elegí la forma correcta.", "Sobald der Film ___, gehen wir essen.", "zu Ende ist", ["zu Ende ist", "zu Ende sei", "ist zu Ende"], "*sobald* + indicativo y verbo al final. El castellano dice «en cuanto termine», el alemán no usa subjuntivo."),
        cz(1, "Escribí el conector (en cuanto).", "___ ich etwas Neues weiß, sage ich dir Bescheid.", "Sobald", note="«En cuanto sepa algo» → *Sobald*; después, el verbo de la principal (*sage*)."),
        cz(1, "Escribí el conector (hasta que).", "Wir bleiben hier, ___ der Regen aufhört.", "bis", note="«hasta que pare» → *bis* + presente (*aufhört*), verbo al final."),
        ch(1, "Encontrá el error.", "¿Qué oración tiene un error?", "Bevor zu essen, wasche ich mir die Hände.", ["Bevor zu essen, wasche ich mir die Hände.", "Bevor ich esse, wasche ich mir die Hände.", "Vor dem Essen wasche ich mir die Hände."], "*bevor* no se arma con *zu*: lleva sujeto y verbo (*bevor ich esse*) o se usa *vor* + sustantivo (*vor dem Essen*)."),
        # parte 2 — repaso: relativas con preposición
        cz(2, "Escribí el relativo.", "Das ist die Stadt, in ___ meine Großeltern geheiratet haben.", "der", ["der"], "*in* + dativo, *die Stadt* femenino → *in der*. (También se dice *wo*, pero acá se pide el relativo.)"),
        tr(2, "Los amigos con los que viajó eran de Chile.", "Die Freunde, mit denen er gereist ist, kamen aus Chile.", ["Die Freunde, mit denen er gereist ist, kamen aus Chile.", "Die Freunde, mit denen er reiste, kamen aus Chile.", "Die Freunde, mit denen er gereist war, kamen aus Chile.", "Die Freunde, mit denen sie gereist ist, kamen aus Chile.", "Die Freunde, mit denen sie reiste, kamen aus Chile.", "Die Freunde, mit denen er gereist ist, waren aus Chile.", "Die Freunde, mit denen er reiste, waren aus Chile."], "Plural en dativo → *denen* (no «den»), con *mit* adelante."),
        # encontrá el error, dictado y repaso (semanas 18 a 27)
        fx(0, "Mein Onkel hatte schon nach Kanada ausgewandert.", "hatte", "war", "auxiliar", "*auswandern* es moverse de un lugar a otro: como en el Perfekt, va con *sein*: *war … ausgewandert*. El castellano dice «había» para todo; el alemán copia el auxiliar del Perfekt."),
        fx(1, "Nachdem sie das Studium beendet hatte, sie zog nach Berlin.", "sie zog", "zog sie", "orden", "La subordinada con *nachdem* ocupa la posición 1: después de la coma va primero el verbo y después el sujeto: *zog sie nach Berlin*."),
        fx(2, "Ich warte hier, bis du kommst nach Hause.", "kommst nach Hause", "nach Hause kommst", "orden", "*bis* es subordinante: el verbo conjugado va al final de todo, también después de *nach Hause*: *bis du nach Hause kommst*."),
        di(1, "Nachdem wir den Film gesehen hatten, gingen wir in eine Bar.", ["Nachdem wir den Film gesehen hatten gingen wir in eine Bar."], "*den Film*: masculino en acusativo, -en. *in eine Bar*: hacia dónde → acusativo. *hatten* y *gingen* con -en, por *wir*."),
        di(2, "Während des Krieges lebte sie bei ihrer Tante.", note="*während* + genitivo: *des Krieges*, con -es. *bei ihrer Tante*: dativo femenino, con -er."),
        ty(1, "Escribí dos oraciones sobre Ana: una con *nachdem* y otra con *bevor*, en pasado.", "(terminó la escuela → se mudó a Madrid · antes de irse, aprendió español: Spanisch)", "Nachdem Ana die Schule beendet hatte, zog sie nach Madrid. Bevor sie wegging, lernte sie Spanisch.", _mix(["Nachdem Ana die Schule beendet hatte, zog sie nach Madrid.", "Nachdem Ana die Schule abgeschlossen hatte, zog sie nach Madrid.", "Nachdem Ana mit der Schule fertig war, zog sie nach Madrid.", "Nachdem Ana die Schule beendet hatte, ist sie nach Madrid gezogen.", "Ana zog nach Madrid, nachdem sie die Schule beendet hatte."], ["Bevor sie wegging, lernte sie Spanisch.", "Bevor sie umzog, lernte sie Spanisch.", "Bevor sie nach Madrid zog, lernte sie Spanisch.", "Bevor sie wegging, hat sie Spanisch gelernt.", "Bevor sie umzog, hat sie Spanisch gelernt."]), "*nachdem* + Plusquamperfekt (*beendet hatte*) para lo que pasó antes; con *bevor*, los dos verbos en pasado. La subordinada adelante, y después de la coma, el verbo."),
        cz(2, "Escribí *weil* o *denn*.", "Er ist zurückgekehrt, ___ er Heimweh hatte.", "weil", note="Repaso de la semana 18: el verbo *hatte* está al final, así que es *weil*. Con *denn* el orden sería el normal: *denn er hatte Heimweh*."),
        cz(2, "Escribí *als* o *wenn*.", "___ ich ein Kind war, wollte ich Pilot werden.", "Als", note="Repaso de la semana 21: una etapa única del pasado (la infancia) → *als*. *wenn* es para lo que se repetía o para el presente y el futuro."),
        cz(2, "Escribí el adjetivo con su terminación.", "Sie war eine ___ Schriftstellerin. (berühmt)", "berühmte", note="Repaso de la semana 19: después de *eine*, femenino en nominativo → *-e*: *eine berühmte Schriftstellerin*."),
        tr(2, "El libro fue escrito en 1950.", "Das Buch wurde 1950 geschrieben.", ["Das Buch wurde 1950 geschrieben.", "1950 wurde das Buch geschrieben.", "Das Buch wurde im Jahr 1950 geschrieben.", "Im Jahr 1950 wurde das Buch geschrieben.", "Das Buch ist 1950 geschrieben worden."], "Repaso de la semana 27: «fue + participio» cuenta un hecho → *wurde* + participio. «war geschrieben» diría otra cosa (que ya estaba escrito)."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "Mein Zahnarzt ist umgezogen, also muss ich den Zahnarzt ___.", "wechseln", ["wechseln", "ändern", "tauschen"], "Cambiar **de** dentista: sacás uno y ponés otro → *wechseln*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Der Plan gefällt mir nicht. Können wir ihn ___?", "ändern", ["ändern", "wechseln", "umziehen"], "El plan sigue, y queda distinto → *ändern*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Du sitzt am Fenster und ich am Gang. Wollen wir ___?", "tauschen", ["tauschen", "ändern", "umziehen"], "Vos me das tu asiento y yo te doy el mío → *tauschen*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Die Hose ist zu klein. Ich möchte sie ___.", "umtauschen", ["umtauschen", "wechseln", "umziehen"], "La devolvés en el negocio y te llevás otra → *umtauschen*.")),
        bl(8, cz(2, "Completá.", "Entschuldigung, können Sie mir fünfzig Euro ___? (cambiar)", "wechseln", note="Un billete por otros más chicos → *wechseln*.")),
        bl(8, cz(2, "Completá.", "Ich habe den letzten Satz ___. (cambiar)", "geändert", note="El texto es el mismo, con otro final → *geändert*.")),
        bl(8, tr(2, "Cambiemos de tema.", "Wechseln wir das Thema", note="Cambiar **de** tema → *wechseln*.")),
        bl(8, fx(2, "Sie will den Beruf ändern und Lehrerin werden.", "ändern", "wechseln", "adjetivo", "Cambiar **de** profesión: deja una y toma otra → *wechseln*.")),
        # más práctica (4.6)
        bl(5, cz(2, "Completá.", "___ sie studierte, arbeitete sie in einem Café. (mientras)", "Während", note="Al mismo tiempo → *während*, y el verbo al final.")),
    ],
}
