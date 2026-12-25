# -*- coding: utf-8 -*-
"""Semana 31 — Das muss gemacht werden (B1): pasiva con modales, pasiva en Perfekt y Zustandspassiv."""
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
    "week": 31,
    "title": "Das muss gemacht werden",
    "level": "B1",
    "focus": "Completar la pasiva: lo que hay que hacer, lo que ya se hizo y cómo quedó.",
    "fare": "Entender instrucciones y carteles, pedir una reparación y contar qué se arregló en la oficina o en casa.",
    "tema": "Pasiva con modales (muss … werden), pasiva en Perfekt (ist … worden), Zustandspassiv (ist geöffnet); instrucciones, oficina, reparaciones",
    "keys": [
        "Con modal: *Der Drucker muss repariert werden* (participio + *werden* al final).",
        "Pasado: *musste … werden*; subordinada: *…, dass es repariert werden muss*.",
        "*darf nicht … werden* = está prohibido; *muss nicht … werden* = no hace falta.",
        "Perfekt pasivo: *ist* + participio + ***worden***: *Die Tür ist repariert worden*.",
        "*worden* con otro participio; *geworden* sin él: *Er ist Arzt geworden*.",
        "Zustandspassiv = *sein* + participio: *Die Tür ist geschlossen* (está cerrada).",
    ],
    "lesson": {
        "intro": "En la semana 27 armaste la pasiva en presente y Präteritum. Ahora la completás con las tres piezas que más vas a cruzarte en la vida diaria: lo que **hay que** hacer (carteles, manuales, la oficina), lo que **ya se hizo** (en Perfekt, como se habla) y cómo **está** algo después: abierto, cerrado, arreglado, tapado.",
        "parts": [
            {"h": "Pasiva con modales", "blocks": [0, 1, 2]},
            {"h": "Pasiva en Perfekt: ist … worden", "blocks": [3, 4]},
            {"h": "Zustandspassiv: ist geöffnet", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "modal + participio + werden",
                "r": "Para decir qué **tiene que, puede o debe** hacerse, juntás un modal con la pasiva: el **modal conjugado** en el casillero 2 y, al final, participio + ***werden*** en infinitivo. *Die Heizung **muss** repariert **werden*** = hay que arreglar la calefacción.",
                "table": {"head": ["Activa con man", "Pasiva con modal"], "rows": [
                    ["Man muss den Drucker reparieren.", "Der Drucker muss repariert werden."],
                    ["Man kann das Formular online ausfüllen.", "Das Formular kann online ausgefüllt werden."],
                    ["Man darf hier nicht parken.", "Hier darf nicht geparkt werden."],
                    ["Man soll die Rechnung bis Freitag bezahlen.", "Die Rechnung soll bis Freitag bezahlt werden."],
                ]},
                "ex": [
                    ["Der Wasserhahn *muss* ausgetauscht *werden*.", "Hay que cambiar la canilla."],
                    ["Die Tür *kann* nur von innen geöffnet *werden*.", "La puerta solo se puede abrir desde adentro."],
                    ["Die Steckdose *sollte* bald repariert *werden*.", "Habría que arreglar pronto el enchufe."],
                ],
                "warn": "El modal concuerda con el **sujeto de la pasiva**: *Die Fenster **müssen** geputzt werden* (plural), *Der Drucker **muss** repariert werden* (singular). Y *werden* queda en infinitivo, al final.",
                "tip": "«Hay que arreglarlo», «se tiene que arreglar», «tiene que ser arreglado»: en alemán, todo eso es *muss repariert werden*.",
                "q": [
                    q("Completá: *Die Heizung muss repariert ___.*", "werden", ["werden", "wird", "worden"],
                      why="Con un modal, el que cierra queda en infinitivo: *repariert werden*, ser reparada."),
                    q("Completá: *Die Fenster ___ geputzt werden.*", "müssen", ["müssen", "muss", "musst"],
                      why="El modal concuerda con *die Fenster*, que son varias: *müssen*. *geputzt werden* no cambia."),
                ],
            },
            {
                "h": "En pasado y en la subordinada",
                "r": "En pasado, el modal va en **Präteritum** (*musste, konnte, durfte, sollte*) y el final no cambia: *Der Drucker **musste** repariert werden*. En la subordinada, el modal conjugado va **al final de todo**: *…, weil der Drucker repariert werden **muss***.",
                "ex": [
                    ["Gestern *musste* der ganze Server neu installiert *werden*.", "Ayer hubo que reinstalar todo el servidor."],
                    ["Das Problem *konnte* schnell gelöst *werden*.", "El problema se pudo resolver rápido."],
                    ["Ich glaube, dass die Leitung ausgetauscht werden *muss*.", "Creo que hay que cambiar el caño."],
                    ["Der Techniker sagt, dass das Gerät nicht mehr repariert werden *kann*.", "El técnico dice que el aparato ya no se puede arreglar."],
                ],
                "warn": "En la subordinada el final es participio + *werden* + modal: *…, dass das Gerät repariert werden kann*, no *…, dass das Gerät kann repariert werden*.",
                "q": [
                    q("Completá: *Ich weiß nicht, ob das heute noch ___.*", "erledigt werden kann", ["erledigt werden kann", "kann erledigt werden", "werden erledigt kann"],
                      why="Con *ob* cierra el modal, y delante quedan el participio y *werden*: *erledigt werden kann*."),
                    q("Completá: *Gestern ___ das Büro früher geschlossen werden.*", "musste", ["musste", "muss", "müssen"],
                      why="*Gestern* pide pasado, y *das Büro* es uno solo: *musste*."),
                ],
            },
            {
                "h": "Instrucciones, carteles y normas",
                "r": "La pasiva con modal es el idioma de **carteles, manuales y reglamentos**: dice qué hay que hacer sin hablarle a nadie en particular.",
                "ex": [
                    ["Das Gerät *muss* vor der Reinigung ausgeschaltet *werden*.", "Antes de limpiar el aparato hay que apagarlo."],
                    ["Dieser Raum *darf* nicht betreten *werden*.", "Prohibido entrar en este cuarto."],
                    ["Der Filter *sollte* einmal im Jahr gewechselt *werden*.", "Conviene cambiar el filtro una vez por año."],
                    ["Die Anleitung *muss* genau befolgt *werden*.", "Hay que seguir las instrucciones al pie de la letra."],
                ],
                "warn": "*darf nicht … werden* es **prohibición** («no se puede, está prohibido»). Para «no hace falta» va *muss nicht*: *Das muss nicht heute erledigt werden* (no hace falta hacerlo hoy).",
                "tip": "*sollte* + pasiva suena a recomendación amable, típica de los manuales: *sollte gewechselt werden*.",
                "more": [
                    "Otra forma muy usada de «no hace falta»: ***brauchen nicht zu*** + infinitivo = *muss nicht*. *Du brauchst nicht zu kommen* = no hace falta que vengas; *Das braucht nicht heute erledigt zu werden* = no hace falta hacerlo hoy. Ojo: *brauchen* lleva **zu** (con separables, en el medio: *Du brauchst nicht anzurufen*), a diferencia de *müssen*.",
                    "Con ***nur zu*** es «solo tenés que»: *Du brauchst nur anzurufen* = solo tenés que llamar. Hablando, mucha gente se come el *zu* (*Du brauchst nicht kommen*), pero por escrito va siempre.",
                ],
                "q": [
                    q("«No hace falta que me esperes»:", "Du brauchst nicht auf mich zu warten.", ["Du brauchst nicht auf mich zu warten.", "Du darfst nicht auf mich warten.", "Du brauchst nicht auf mich warten zu."],
                      why="*brauchen nicht* lleva *zu* delante del verbo: *zu warten*. *darfst nicht* sería una prohibición."),
                    q("¿Qué significa *Hier darf nicht geraucht werden*?", "Está prohibido fumar acá.", ["Está prohibido fumar acá.", "No hace falta fumar acá.", "Acá se fumó."],
                      why="*darf nicht* prohíbe. «No hace falta» sería *muss nicht*."),
                    q("«No hace falta firmarlo hoy.»", "Das muss nicht heute unterschrieben werden.", ["Das muss nicht heute unterschrieben werden.", "Das darf nicht heute unterschrieben werden.", "Das muss nicht heute unterschrieben worden."],
                      why="«No hace falta» es *muss nicht*; *darf nicht* prohíbe. Y con un modal va *werden*, no *worden*."),
                ],
            },
            {
                "h": "ist + participio + worden",
                "r": "Para contar qué **se hizo** en Perfekt (lo más común al hablar), la pasiva lleva ***sein*** + participio + ***worden***: *Der Drucker **ist** repariert **worden*** = arreglaron la impresora.",
                "table": {"head": ["Tiempo", "Pasiva", "Castellano"], "rows": [
                    ["Präsens", "Die Tür wird repariert.", "Están arreglando la puerta."],
                    ["Präteritum", "Die Tür wurde repariert.", "Se arregló la puerta."],
                    ["Perfekt", "Die Tür ist repariert worden.", "Se arregló la puerta."],
                    ["Plusquamperfekt", "Die Tür war repariert worden.", "Se había arreglado la puerta."],
                ]},
                "ex": [
                    ["Die Heizung *ist* gestern *repariert worden*.", "Ayer arreglaron la calefacción."],
                    ["Unsere Wohnung *ist* letztes Jahr *renoviert worden*.", "Nuestro departamento fue renovado el año pasado."],
                    ["*Sind* die Rechnungen schon *bezahlt worden*?", "¿Ya se pagaron las facturas?"],
                ],
                "warn": "El auxiliar es siempre ***sein***, nunca *haben*: *Die Tür **ist** repariert worden*, no *hat repariert worden*. Es porque *werden* hace su Perfekt con *sein*.",
                "tip": "Hablando se usa más el Perfekt (*ist … worden*); por escrito, el Präteritum (*wurde*). Dicen lo mismo.",
                "q": [
                    q("Completá: *Die Fenster ___ geputzt worden.*", "sind", ["sind", "haben", "werden"],
                      why="La pasiva en Perfekt va siempre con *sein*, y *die Fenster* es plural: *sind geputzt worden*."),
                    q("Completá: *Der Brief ist schon geschickt ___.*", "worden", ["worden", "geworden", "werden"],
                      why="Alguien la mandó: es pasiva, y su participio va sin *ge-*, *worden*. *geworden* es «se puso»."),
                ],
            },
            {
                "h": "¿worden o geworden?",
                "r": "*werden* tiene dos participios. Como verbo solo («volverse», «ponerse», «llegar a ser») es ***geworden***. Como auxiliar de la pasiva pierde el *ge-*: ***worden***.",
                "table": {"head": ["Uso", "Ejemplo", "Castellano"], "rows": [
                    ["werden solo → geworden", "Er ist Arzt geworden.", "Se recibió de médico."],
                    ["werden solo → geworden", "Es ist kalt geworden.", "Se puso frío."],
                    ["pasiva → worden", "Er ist operiert worden.", "Lo operaron."],
                    ["pasiva → worden", "Das Haus ist verkauft worden.", "Se vendió la casa."],
                ]},
                "warn": "Si hay **otro participio** delante, va *worden*: *repariert worden, gebaut worden*. Si no lo hay, *geworden*: *teuer geworden, krank geworden*.",
                "more": ["En la subordinada, *ist* se va al final: *Ich weiß, dass der Fehler schon korrigiert worden ist.*"],
                "q": [
                    q("Completá: *Das Wetter ist schlecht ___.*", "geworden", ["geworden", "worden", "werden"],
                      why="El tiempo «se puso» feo: *werden* solo, *geworden*. No hay nadie que lo haya hecho."),
                    q("Completá: *Die Straße ist gesperrt ___.*", "worden", ["worden", "geworden", "werden"],
                      why="Alguien cortó la calle: pasiva, *gesperrt worden*. *geworden* sería «se puso»."),
                ],
            },
            {
                "h": "sein + participio: el estado",
                "r": "El **Zustandspassiv** no cuenta una acción sino el **resultado**: cómo **está** algo. Se arma con ***sein*** + participio. *Die Tür **ist** geschlossen* = la puerta está cerrada. Es nuestro «estar» + participio.",
                "ex": [
                    ["Das Büro *ist* von 9 bis 17 Uhr *geöffnet*.", "La oficina está abierta de 9 a 17."],
                    ["Der Drucker *ist* schon *repariert*.", "La impresora ya está arreglada."],
                    ["Die Straße *war* wegen Bauarbeiten *gesperrt*.", "La calle estaba cortada por obras."],
                    ["Alles *ist erledigt*.", "Está todo hecho."],
                ],
                "warn": "No lo confundas con el Perfekt activo: *Ich bin gefahren* es «fui»; *Die Tür ist geschlossen* es «está cerrada». La pista: en el Zustandspassiv el sujeto **no hace** nada; algo le hicieron y así quedó.",
                "tip": "Es nuestro par «se cierra / está cerrada»: *wird geschlossen* (la acción) ↔ *ist geschlossen* (el estado).",
                "q": [
                    q("«La tienda está cerrada.»", "Das Geschäft ist geschlossen.", ["Das Geschäft ist geschlossen.", "Das Geschäft wird geschlossen.", "Das Geschäft hat geschlossen worden."],
                      why="Está así: *ist* + participio. *wird geschlossen* es que la están cerrando."),
                    q("Completá: *Der Tisch ___ schon gedeckt.* (ya está puesta)", "ist", ["ist", "wird", "hat"],
                      why="*schon* y «ya está» piden el resultado: *ist gedeckt*. *wird gedeckt* es que la están poniendo ahora."),
                ],
            },
            {
                "h": "¿Proceso o estado? wird o ist",
                "r": "Con ***werden*** contás la **acción** (alguien la hace, está pasando); con ***sein***, el **resultado** que queda.",
                "table": {"head": ["Proceso (werden)", "Estado (sein)"], "rows": [
                    ["Die Tür wird um 8 Uhr geöffnet.", "Die Tür ist bis 18 Uhr geöffnet."],
                    ["Das Auto wird gerade repariert.", "Das Auto ist repariert."],
                    ["Die Rechnung wurde gestern bezahlt.", "Die Rechnung ist bezahlt."],
                    ["Der Laden wird um 20 Uhr geschlossen.", "Der Laden ist sonntags geschlossen."],
                ]},
                "ex": [
                    ["Das Auto *wird* gerade *repariert*. Morgen *ist* es *repariert*.", "Están arreglando el auto. Mañana va a estar arreglado."],
                ],
                "warn": "*Die Tür ist geöffnet worden* (alguien la abrió: Perfekt pasivo) ≠ *Die Tür ist geöffnet* (está abierta: estado). Un *worden* cambia todo.",
                "q": [
                    q("¿Proceso o estado? *Die Wohnung ist renoviert.*", "estado", ["estado", "proceso", "pasado"],
                      why="*ist* + participio es cómo está: ya renovado. El proceso sería *wird renoviert*."),
                    q("Completá: *Das Auto ___ gerade repariert.* (lo están arreglando)", "wird", ["wird", "ist", "hat"],
                      why="*gerade*, «justo ahora», muestra la acción en marcha: *wird repariert*. *ist repariert* es que ya está."),
                ],
            },
            {
                "h": "En la oficina y con el técnico",
                "r": "Para pedir, explicar y contar una reparación combinás todo: lo que **hay que** hacer (modal + pasiva), lo que **ya se hizo** (*ist … worden*) y cómo **está** (*ist* + participio).",
                "table": {"head": ["Para…", "Ejemplo"], "rows": [
                    ["decir qué hay que hacer", "Der Wasserhahn muss ausgetauscht werden."],
                    ["contar qué se hizo", "Das Ersatzteil ist schon bestellt worden."],
                    ["describir cómo está", "Der Abfluss ist verstopft."],
                    ["preguntar", "Kann das bis Freitag erledigt werden?"],
                ]},
                "ex": [
                    ["Bei uns ist die Spüle verstopft. Kann das heute noch repariert werden?", "Se nos tapó la pileta. ¿Lo pueden arreglar hoy?"],
                    ["Der Kostenvoranschlag ist schon geschickt worden.", "Ya se mandó el presupuesto."],
                    ["Ist der Auftrag schon erledigt?", "¿Ya está terminado el encargo?"],
                ],
                "warn": "En castellano el pedido va con «se» o con «ustedes» («¿lo pueden arreglar?»); en alemán, la pasiva con *kann* es igual de cortés y no nombra a nadie: *Kann das heute noch repariert werden?*",
                "tip": "Con Konjunktiv II es todavía más amable: *Könnte das bis Freitag erledigt werden?*",
                "q": [
                    q("«¿Se puede terminar para el viernes?»", "Kann das bis Freitag erledigt werden?", ["Kann das bis Freitag erledigt werden?", "Kann das bis Freitag erledigt worden?", "Wird das bis Freitag erledigt können?"],
                      why="El modal manda y la pasiva cierra en infinitivo: participio + *werden*. *worden* va solo con *ist* o *sind*."),
                    q("«La canilla pierde: hay que cambiarla.»", "Der Wasserhahn ist undicht, er muss ausgetauscht werden.", ["Der Wasserhahn ist undicht, er muss ausgetauscht werden.", "Der Wasserhahn wird undicht, er muss ausgetauscht worden.", "Der Wasserhahn ist undicht, er muss austauschen werden."],
                      why="«Hay que cambiarla» es modal + participio + *werden*: *ausgetauscht werden*. Con *austauschen* no hay pasiva."),
                ],
            },
            {
             "h": "Alto y bajo: groß, hoch, laut",
             "r": "«Alto» y «bajo» se reparten en tres pares. Una **persona**: ***groß* / *klein***. Una **medida** (un precio, una montaña, la fiebre): ***hoch* / *niedrig***. La **voz** o la música: ***laut* / *leise***.",
             "table": {
              "head": [
               "Qué",
               "Alto",
               "Bajo"
              ],
              "rows": [
               [
                "una persona",
                "groß",
                "klein"
               ],
               [
                "un precio, una montaña, la fiebre",
                "hoch",
                "niedrig"
               ],
               [
                "la voz, la música",
                "laut",
                "leise"
               ],
               [
                "el sol, un vuelo",
                "hoch",
                "tief"
               ]
              ]
             },
             "ex": [
              [
               "Mein Bruder ist *groß*, ich bin *klein*.",
               "Mi hermano es alto, yo soy bajo."
              ],
              [
               "Die Preise sind zu *hoch*.",
               "Los precios son demasiado altos."
              ],
              [
               "Der Lohn ist sehr *niedrig*.",
               "El sueldo es muy bajo."
              ],
              [
               "Sprich bitte *leise*, das Baby schläft.",
               "Hablá bajo, por favor, que el bebé duerme."
              ]
             ],
             "warn": "*hoch* pierde la *c* cuando lleva terminación: *der Berg ist hoch*, pero *ein **hoher** Berg*. Y una persona no es *hoch*: es *groß*.",
             "tip": "Si se puede escribir con un número (un precio, una altura, la fiebre), es *hoch* o *niedrig*. Si se oye, *laut* o *leise*.",
             "q": [
              {
               "prompt": "«Hablá más bajo.»",
               "answer": "Sprich leiser!",
               "options": [
                "Sprich leiser!",
                "Sprich niedriger!",
                "Sprich kleiner!"
               ],
               "why": "Es la voz: *leise*, y al comparar, *leiser*."
              },
              {
               "prompt": "«Mi hermana es alta.»",
               "answer": "Meine Schwester ist groß.",
               "options": [
                "Meine Schwester ist groß.",
                "Meine Schwester ist hoch.",
                "Meine Schwester ist laut."
               ],
               "why": "Una persona es *groß*. *Hoch* es una torre, y *laut*, que grita."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["der Handwerker", "el técnico, el operario (plomero, electricista…)", "Der Handwerker kommt morgen um acht."],
        ["die Werkstatt", "el taller", "Das Auto muss in die Werkstatt gebracht werden."],
        ["das Ersatzteil", "el repuesto", "Das Ersatzteil ist schon bestellt worden."],
        ["der Kostenvoranschlag", "el presupuesto (de un trabajo)", "Können Sie mir einen Kostenvoranschlag schicken?"],
        ["die Anleitung", "las instrucciones, el manual", "Laut Anleitung muss das Gerät zuerst ausgeschaltet werden."],
        ["die Wartung", "el mantenimiento, el service", "Die Wartung der Heizung ist für Montag geplant."],
        ["austauschen", "cambiar, reemplazar (una pieza)", "Die Batterie muss ausgetauscht werden."],
        ["erledigen", "hacer, resolver (una tarea)", "Der Auftrag ist schon erledigt."],
        ["beschädigt", "dañado", "Das Paket ist beim Transport beschädigt worden."],
        ["verstopft", "tapado (un caño, un desagüe)", "Das Waschbecken ist schon wieder verstopft."],
        ["undicht", "que pierde (agua o aire)", "Das Fenster ist undicht, es zieht."],
        ["der Wasserhahn", "la canilla", "Der Wasserhahn tropft die ganze Nacht."],
        ["die Steckdose", "el enchufe (de la pared)", "Diese Steckdose funktioniert nicht."],
        ["der Drucker", "la impresora", "Der Drucker im Büro ist schon wieder kaputt."],
        ["der Auftrag", "el encargo, el pedido de trabajo", "Der Auftrag muss bis Ende der Woche erledigt werden."],
    ],
    "items": [
        # parte 0 — pasiva con modales
        ch(0, "Elegí la forma correcta.", "Der Drucker muss repariert ___.", "werden", ["werden", "worden", "wird"], "Con modal: participio + *werden* (infinitivo) al final."),
        ch(0, "Elegí el modal.", "Die Fenster ___ geputzt werden.", "müssen", ["müssen", "muss", "müsst"], "El modal concuerda con *die Fenster* (plural)."),
        ch(0, "¿Qué significa?", "Das kann nicht repariert werden.", "No se puede arreglar.", ["No se puede arreglar.", "No hace falta arreglarlo.", "No lo arreglaron."], "*kann nicht … werden* = no se puede."),
        ch(0, "Elegí el final.", "Ich glaube, dass die Leitung ___.", "ausgetauscht werden muss", ["ausgetauscht werden muss", "muss ausgetauscht werden", "ausgetauscht muss werden"], "Subordinada: participio + *werden* + modal."),
        ch(0, "Pasá a pasiva.", "Man muss die Rechnung bezahlen.", "Die Rechnung muss bezahlt werden.", ["Die Rechnung muss bezahlt werden.", "Die Rechnung muss bezahlen werden.", "Die Rechnung müssen bezahlt werden."], "*die Rechnung* pasa a sujeto; *muss* + *bezahlt werden*."),
        ch(0, "¿Qué significa?", "Das Formular muss nicht ausgedruckt werden.", "No hace falta imprimirlo.", ["No hace falta imprimirlo.", "Está prohibido imprimirlo.", "Hay que imprimirlo."], "*muss nicht* = no hace falta; prohibido sería *darf nicht*."),
        cz(0, "Escribí la palabra que falta.", "Das Gerät darf nicht geöffnet ___.", "werden", note="*darf nicht geöffnet werden*: prohibido abrirlo."),
        cz(0, "Escribí el participio de *austauschen*.", "Die Batterie muss ___ werden.", "ausgetauscht", note="Separable: *aus-ge-tauscht*."),
        cz(0, "Escribí *müssen* en Präteritum.", "Gestern ___ der Server neu gestartet werden.", "musste", note="Pasado: *musste* + participio + *werden*."),
        cz(0, "Escribí *können* en Präteritum.", "Das Problem ___ leider nicht gelöst werden.", "konnte", note="*konnte … gelöst werden* = no se pudo resolver."),
        cz(0, "Escribí el participio de *erledigen*.", "Das muss bis morgen ___ werden.", "erledigt", note="Sin *ge-* (empieza con *er-*): *erledigt*."),
        tr(0, "Hay que arreglar la impresora.", "Der Drucker muss repariert werden.", ["Der Drucker muss repariert werden.", "Man muss den Drucker reparieren.", "Wir müssen den Drucker reparieren."], "«hay que» + pasiva: *muss repariert werden*."),
        tr(0, "Acá no se puede estacionar. (es una prohibición)", "Hier darf nicht geparkt werden.", ["Hier darf nicht geparkt werden.", "Es darf hier nicht geparkt werden.", "Hier darf man nicht parken.", "Man darf hier nicht parken.", "Hier ist Parken verboten.", "Hier ist das Parken verboten.", "Parken ist hier verboten.", "Das Parken ist hier verboten."], "Prohibición: *darf nicht … werden*."),
        ty(0, "Pasá a pasiva con el modal.", "Man soll den Filter einmal im Jahr wechseln.", "Der Filter soll einmal im Jahr gewechselt werden.", ["Der Filter soll einmal im Jahr gewechselt werden.", "Einmal im Jahr soll der Filter gewechselt werden."], "*den Filter* → *der Filter*; *soll* + *gewechselt werden*."),
        li(0, "Steckdose", ["Steckdose", "Stecknadel", "Spraydose"], "*die Steckdose* = el enchufe de la pared."),
        # parte 1 — Perfekt pasivo, worden / geworden
        ch(1, "Elegí el auxiliar.", "Die Heizung ___ gestern repariert worden.", "ist", ["ist", "hat", "wird"], "Perfekt pasivo: siempre *sein*."),
        ch(1, "Elegí la forma.", "Der Brief ist schon geschickt ___.", "worden", ["worden", "geworden", "werden"], "Hay otro participio (*geschickt*): *worden*."),
        ch(1, "Elegí la forma.", "Er ist Arzt ___.", "geworden", ["geworden", "worden", "werden"], "*werden* solo («llegar a ser»): *geworden*."),
        ch(1, "¿Qué significa?", "Er ist gestern operiert worden.", "Lo operaron ayer.", ["Lo operaron ayer.", "Operó ayer.", "Se volvió cirujano ayer."], "*ist operiert worden* = pasiva en Perfekt."),
        ch(1, "Elegí el auxiliar.", "Die Rechnungen ___ noch nicht bezahlt worden.", "sind", ["sind", "ist", "haben"], "Sujeto plural + *sein*: *sind … worden*."),
        ch(1, "Elegí el final.", "Ich weiß, dass der Fehler schon ___.", "korrigiert worden ist", ["korrigiert worden ist", "korrigiert ist worden", "ist korrigiert worden"], "Subordinada: *ist* al final de todo."),
        cz(1, "Escribí *worden* o *geworden*.", "Es ist plötzlich kalt ___.", "geworden", note="Sin otro participio: *geworden* («se puso frío»)."),
        cz(1, "Escribí *worden* o *geworden*.", "Das Paket ist beim Transport beschädigt ___.", "worden", note="Pasiva: *beschädigt worden*."),
        cz(1, "Escribí la forma de *sein*.", "___ die Ersatzteile schon bestellt worden?", "Sind", note="Pregunta en plural: *Sind … bestellt worden?*"),
        cz(1, "Escribí el participio de *renovieren*.", "Das Bad ist letztes Jahr ___ worden.", "renoviert", note="Verbos en *-ieren*: sin *ge-*: *renoviert*."),
        cz(1, "Escribí *sein* en Präteritum.", "Als wir ankamen, ___ das Fenster schon repariert worden.", "war", note="Plusquamperfekt pasivo: *war … worden*."),
        tr(1, "Ayer arreglaron la calefacción.", "Die Heizung ist gestern repariert worden.", ["Die Heizung ist gestern repariert worden.", "Gestern ist die Heizung repariert worden.", "Die Heizung wurde gestern repariert.", "Gestern wurde die Heizung repariert.", "Man hat die Heizung gestern repariert.", "Gestern hat man die Heizung repariert."], "«arreglaron» sin sujeto concreto = pasiva: *ist repariert worden*."),
        tr(1, "¿Ya se pagó la factura?", "Ist die Rechnung schon bezahlt worden?", ["Ist die Rechnung schon bezahlt worden?", "Ist die Rechnung bereits bezahlt worden?", "Wurde die Rechnung schon bezahlt?", "Wurde die Rechnung bereits bezahlt?", "Ist die Rechnung schon bezahlt?", "Hat man die Rechnung schon bezahlt?", "Hat man die Rechnung bereits bezahlt?", "Ist die Rechnung bereits bezahlt?"], "*Ist … bezahlt worden?* (o, como estado, *Ist … bezahlt?*)."),
        ty(1, "Pasá al Perfekt.", "Die Wohnung wurde verkauft.", "Die Wohnung ist verkauft worden.", note="*wurde* + participio → *ist* + participio + *worden*."),
        li(1, "worden", ["worden", "Norden", "geworden"], "*worden*: el participio de la pasiva, sin *ge-*."),
        # parte 2 — Zustandspassiv
        ch(2, "Elegí la forma. (La puerta está cerrada.)", "Die Tür ___ geschlossen.", "ist", ["ist", "wird", "hat"], "Estado: *sein* + participio."),
        ch(2, "Elegí la forma. (Están arreglando el auto.)", "Das Auto ___ gerade repariert.", "wird", ["wird", "ist", "hat"], "Proceso en marcha: *werden*."),
        ch(2, "¿Proceso o estado?", "Der Laden ist sonntags geschlossen.", "estado", ["estado", "proceso", "pasado"], "*ist geschlossen* = está cerrado."),
        ch(2, "¿Qué significa?", "Die Tür ist geöffnet worden.", "Alguien abrió la puerta.", ["Alguien abrió la puerta.", "La puerta está abierta.", "La puerta se va a abrir."], "Con *worden* es la acción (Perfekt pasivo), no el estado."),
        ch(2, "Elegí la oración. (El encargo ya está terminado.)", "Der Auftrag … erledigt.", "Der Auftrag ist schon erledigt.", ["Der Auftrag ist schon erledigt.", "Der Auftrag wird schon erledigt.", "Der Auftrag hat schon erledigt."], "Resultado: *ist erledigt*."),
        cz(2, "Escribí *ist* o *wird*.", "Das Büro ___ von 9 bis 17 Uhr geöffnet.", "ist", note="Horario = estado: *ist geöffnet*."),
        cz(2, "Escribí *ist* o *wird*.", "Der Müll ___ jeden Montag abgeholt.", "wird", note="Acción que se repite: *wird abgeholt* (semana 27)."),
        cz(2, "Escribí el participio de *verstopfen*.", "Der Abfluss ist ___.", "verstopft", note="*verstopfen* → *verstopft*: tapado."),
        cz(2, "Escribí *sein* en Präteritum.", "Die Straße ___ gestern wegen Bauarbeiten gesperrt.", "war", note="Estado en el pasado: *war gesperrt*."),
        cz(2, "Escribí el participio de *beschädigen*.", "Leider ist die Ware ___.", "beschädigt", note="*be-* no lleva *ge-*: *beschädigt*."),
        tr(2, "La oficina está cerrada.", "Das Büro ist geschlossen.", ["Das Büro ist geschlossen.", "Das Büro ist zu.", "Das Büro hat geschlossen."], "Estado: *ist geschlossen* (coloquial: *ist zu*)."),
        tr(2, "¿Se puede terminar para el viernes?", "Kann das bis Freitag erledigt werden?", ["Kann das bis Freitag erledigt werden?", "Kann es bis Freitag erledigt werden?", "Könnte das bis Freitag erledigt werden?", "Kann man das bis Freitag erledigen?", "Kann das bis Freitag fertig gemacht werden?", "Kann das bis Freitag fertiggemacht werden?", "Kann das bis Freitag fertiggestellt werden?", "Kann das bis Freitag beendet werden?", "Kann man das bis Freitag fertig machen?", "Kann man das bis Freitag fertigmachen?", "Kann man das bis Freitag beenden?"], "Pedido cortés con modal + pasiva."),
        tr(2, "La canilla pierde.", "Der Wasserhahn ist undicht.", ["Der Wasserhahn ist undicht.", "Der Wasserhahn tropft.", "Der Hahn tropft."], "*undicht* = que pierde; *tropfen* = gotear."),
        ty(2, "Describí cómo quedó, con *sein* + participio.", "Man hat die Rechnung bezahlt.", "Die Rechnung ist bezahlt.", note="Resultado: *ist bezahlt* (está pagada)."),
        ty(2, "Escribí en alemán, con artículo.", "«el repuesto»", "das Ersatzteil", note="*der Ersatz* (reemplazo) + *das Teil* (pieza): neutro. " + MAY),
        # parte 0 — brauchen nicht / nur zu (= muss nicht), frente a darf nicht
        ch(0, "Elegí la forma correcta.", "(No hace falta que vengas mañana: ya terminamos.) Du ___ morgen nicht zu kommen.", "brauchst", ["brauchst", "darfst", "musst"], "*brauchen nicht zu* = no hace falta (= *musst nicht*). *darfst nicht* sería prohibido, y *müssen* no lleva *zu*."),
        ch(0, "Elegí la forma correcta.", "(Está prohibido estacionar acá.) Hier ___ man nicht parken.", "darf", ["darf", "braucht", "muss"], "Prohibición: *darf nicht*. *braucht nicht zu* y *muss nicht* son «no hace falta»."),
        cz(0, "Escribí el infinitivo con *zu* de *anrufen*.", "Wenn du Hilfe brauchst, brauchst du nur ___.", "anzurufen", note="*brauchen nur zu* = solo tenés que. Con separable, *zu* en el medio: *anzurufen*."),
        tr(0, "No hace falta que me esperes.", "Du brauchst nicht auf mich zu warten.", ["Du brauchst nicht auf mich zu warten.", "Du musst nicht auf mich warten.", "Ihr braucht nicht auf mich zu warten.", "Ihr müsst nicht auf mich warten.", "Sie brauchen nicht auf mich zu warten.", "Sie müssen nicht auf mich warten."], "«No hace falta que…» = *brauchst nicht zu* (o *musst nicht*). Ojo: no es *darfst nicht* (prohibido), y nuestro subjuntivo «esperes» desaparece."),
        ty(0, "Reescribí con *brauchen*.", "Du musst nicht kommen.", "Du brauchst nicht zu kommen.", note="*muss nicht* = *braucht nicht zu*: con *brauchen* el infinitivo lleva *zu*."),
        # encontrá el error, dictado y repaso (semanas 13 a 26)
        fx(0, "Der Drucker muss heute noch repariert wird.", "wird", "werden", "verbo", "Con modal, *werden* va en infinitivo al final: *muss … repariert werden*. El modal ya está conjugado; el otro verbo no se conjuga."),
        fx(1, "Der Wasserhahn ist gestern repariert geworden.", "geworden", "worden", "auxiliar", "En la pasiva, el participio de *werden* pierde el *ge-*: *ist repariert worden*. *geworden* es «se volvió, llegó a ser»: *Er ist Arzt geworden*."),
        fx(1, "Ich glaube, dass der Drucker schon ist repariert worden.", "ist repariert worden", "repariert worden ist", "orden", "En la subordinada el verbo conjugado (*ist*) va al final de todo, después de *repariert worden*."),
        di(1, "Der Wasserhahn ist von einem Handwerker repariert worden.", note="*von einem Handwerker*: dativo masculino, con -em. Y *worden*, sin *ge-*."),
        di(0, "Die Rechnung muss bis zum Ende des Monats bezahlt werden.", note="*zum* = *zu dem*; *des Monats*, genitivo con -s; y *werden* cierra la oración."),
        ty(1, "Contá en dos oraciones cómo va el arreglo del baño: una con *ist … worden* y otra con *muss … werden*.", "(la canilla ya fue cambiada · el baño todavía hay que limpiarlo)", "Der Wasserhahn ist schon ausgetauscht worden. Das Bad muss noch geputzt werden.", _mix(["Der Wasserhahn ist schon ausgetauscht worden.", "Der Wasserhahn ist bereits ausgetauscht worden.", "Der Wasserhahn ist schon gewechselt worden.", "Der Wasserhahn ist bereits gewechselt worden."], ["Das Bad muss noch geputzt werden.", "Das Bad muss noch gereinigt werden.", "Das Bad muss noch sauber gemacht werden.", "Das Badezimmer muss noch geputzt werden.", "Das Badezimmer muss noch gereinigt werden."]), "Perfekt de la pasiva: *ist* + participio + *worden* (sin ge-). Con modal: *muss* + participio + *werden*, al final."),
        cz(2, "Escribí *wenn* u *ob*.", "Der Handwerker hat gefragt, ___ wir morgen zu Hause sind.", "ob", note="Repaso de la semana 26: pregunta indirecta de sí o no → *ob* («si»). *wenn* es el «si» de las condiciones."),
        cz(2, "Escribí el pronombre (a mí).", "Kannst du ___ bitte die Anleitung geben?", "mir", note="Repaso de la semana 13: a quién se le da algo va en dativo: *mir*. *mich* sería acusativo, y con *geben* el acusativo ya es *die Anleitung*."),
        cz(2, "Escribí la forma de *werden* que falta.", "Ich ___ den Wasserhahn gern selbst reparieren, aber ich habe keine Zeit.", "würde", note="Repaso de la semana 25: lo que harías → *würde* + infinitivo, con ü. *wurde* (sin ü) es el pasado."),
        cz(2, "Escribí *als* o *wie*.", "Der neue Drucker ist genauso laut ___ der alte.", "wie", note="Repaso de la semana 16: igualdad (*so*, *genauso* + adjetivo) → *wie*. *als* solo después de un comparativo: *lauter als*."),
        # lo que la lección explicaba y casi no se practicaba
        bl(8, ch(2, "Elegí la forma correcta.", "Mein Vater ist sehr ___, fast zwei Meter.", "groß", ["groß", "hoch", "laut"], "Una persona es *groß*, aunque mida dos metros.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Der Lohn ist hier leider sehr ___.", "niedrig", ["niedrig", "klein", "leise"], "Un sueldo es un número → *niedrig*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Sprich bitte ___, wir sind in der Bibliothek!", "leiser", ["leiser", "niedriger", "kleiner"], "La voz → *leise*, *leiser*.")),
        bl(8, cz(2, "Completá.", "Die Preise sind zu ___. (altos)", "hoch", note="Un precio es un número → *hoch*.")),
        bl(8, cz(2, "Completá.", "Mach die Musik aus, sie ist zu ___! (alta)", "laut", note="La música se oye → *laut*.")),
        bl(8, fx(2, "Meine Schwester ist höher als ich.", "höher", "größer", "adjetivo", "Entre personas se compara con *größer*. *Höher* es una torre.")),
    ],
}
