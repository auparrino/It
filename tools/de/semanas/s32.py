# -*- coding: utf-8 -*-
"""Semana 32 — Eine Entscheidung treffen (B1): Nomen-Verb-Verbindungen en el trabajo."""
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
    "week": 32,
    "title": "Eine Entscheidung treffen",
    "level": "B1",
    "focus": "Las Nomen-Verb-Verbindungen: un sustantivo que pone el significado y un verbo que casi solo pone la gramática.",
    "fare": "Participar en una reunión de trabajo: proponer, preguntar, avisar, poner algo a disposición y tomar decisiones con las fórmulas de la oficina.",
    "tema": "Nomen-Verb-Verbindungen (treffen, stellen, nehmen, kommen, bringen, stehen), Bescheid, reuniones, el mundo laboral",
    "keys": [
        "*eine Entscheidung treffen* = *entscheiden*: el sustantivo da el sentido; el verbo, la gramática.",
        "El verbo se conjuga y el sustantivo queda al final: *Er hat keine Entscheidung getroffen*.",
        "Negación: *keine Frage stellen*, pero *nicht in Frage kommen*.",
        "Pares: *zur Verfügung stellen* (alguien da) / *zur Verfügung stehen* (está disponible).",
        "*Bescheid sagen* + dativo, sin artículo: *Sag mir Bescheid!*",
        "*in Frage kommen* = ser una opción; *in Frage stellen* = poner en duda.",
    ],
    "lesson": {
        "intro": "En la oficina casi nadie dice *entscheiden* a secas: dice *eine Entscheidung treffen*. Estas parejas fijas de sustantivo y verbo (Nomen-Verb-Verbindungen) son el idioma de las reuniones, los mails de trabajo y los diarios. El castellano también las tiene (tomar una decisión, dar aviso), pero el verbo casi nunca coincide.",
        "parts": [
            {"h": "Qué son y cómo funcionan", "blocks": [0, 1]},
            {"h": "Las más usadas en el trabajo", "blocks": [2, 3, 4]},
            {"h": "En la reunión", "blocks": [5, 6, 7, 8]},
        ],
        "blocks": [
            {
                "h": "Un sustantivo y un verbo casi vacío",
                "r": "«Tomar una decisión» es decidir, dicho más largo. El alemán formal lo hace todo el tiempo: *eine **Entscheidung treffen***, *eine **Frage stellen***. El sentido está en la primera palabra, y el verbo solo acompaña.",
                "p": ["Se aprenden de a dos, porque el verbo no se adivina. En las consignas se llaman *Nomen-Verb-Verbindungen*."],
                "table": {"head": ["Nomen-Verb-Verbindung", "Verbo simple", "Castellano"], "rows": [
                    ["eine Entscheidung treffen", "entscheiden", "tomar una decisión"],
                    ["eine Frage stellen", "fragen", "hacer una pregunta"],
                    ["einen Vorschlag machen", "vorschlagen", "hacer una propuesta"],
                    ["eine Antwort geben", "antworten", "dar una respuesta"],
                    ["Kritik üben", "kritisieren", "criticar, formular críticas"],
                    ["Bescheid sagen", "informieren", "avisar"],
                ]},
                "ex": [
                    ["Wir müssen heute *eine Entscheidung treffen*.", "Hoy tenemos que tomar una decisión."],
                    ["Darf ich *eine Frage stellen*?", "¿Puedo hacer una pregunta?"],
                    ["Meine Kollegin *macht einen Vorschlag*.", "Mi compañera hace una propuesta."],
                    ["Der Bericht *übt* scharfe *Kritik* an der Firma.", "El informe critica duramente a la empresa."],
                ],
                "warn": "El nuestro no sirve. Una decisión no se «toma» con *nehmen*, y una pregunta no se «hace» con *machen*.",
                "q": [
                    q("Completá: *Wir müssen eine Entscheidung ___.*", "treffen", ["treffen", "nehmen", "machen"],
                      why="La pareja es fija: *eine Entscheidung treffen*. El «tomar» castellano no se traduce con *nehmen*."),
                    q("¿Qué verbo simple equivale a *eine Frage stellen*?", "fragen", ["fragen", "stellen", "antworten"],
                      why="El significado está en el sustantivo, *die Frage*: el verbo simple es *fragen*. *stellen* acá casi no dice nada."),
                ],
            },
            {
                "h": "El verbo se conjuga, el sustantivo se queda",
                "r": "El verbo se mueve como cualquier otro, y la otra palabra se queda al final: *wir **treffen** morgen eine **Entscheidung***; *wir **haben** eine Entscheidung **getroffen***.",
                "p": ["Para decir que no, mirá si lleva *eine*. Si la lleva, *keine*: *wir haben **keine** Entscheidung getroffen*. Si es una frase fija con *in* o *zu*, *nicht* justo antes: *das kommt **nicht** in Frage*."],
                "ex": [
                    ["Die Chefin *trifft* morgen *eine Entscheidung*.", "La jefa toma mañana una decisión."],
                    ["Sie *hat* noch *keine Entscheidung getroffen*.", "Todavía no tomó ninguna decisión."],
                    ["Wir *müssen* den Kunden *Bescheid sagen*.", "Tenemos que avisarles a los clientes."],
                    ["Ich weiß nicht, ob er *einen Vorschlag macht*.", "No sé si va a hacer una propuesta."],
                    ["Das *kommt nicht in Frage*.", "Eso no es una opción. / Ni hablar."],
                ],
                "q": [
                    q("¿Cuál es correcta?", "Das kommt nicht in Frage.", ["Das kommt nicht in Frage.", "Das kommt in Frage nicht.", "Das nicht kommt in Frage."],
                      why="*in Frage* cierra la expresión, como un prefijo: el *nicht* va justo antes."),
                    q("Completá: *Wir haben noch ___ Entscheidung getroffen.*", "keine", ["keine", "nicht", "kein"],
                      why="*Entscheidung* es un sustantivo sin artículo, y femenino: *keine*."),
                ],
            },
            {
                "h": "Con treffen, stellen y nehmen",
                "r": ("Muchas de estas expresiones se arman con uno de tres verbos. «Tomar una decisión» es "
    "*eine Entscheidung **treffen***. «Presentar una solicitud» es *einen Antrag "
    "**stellen***. «Tener consideración con alguien» es *Rücksicht **nehmen** auf*."),
  "p": [("No traduzcas el verbo, porque suelto quiere decir otra cosa: *treffen* es "
     "«encontrarse», y acá no hay ningún encuentro. Aprendé las dos palabras juntas, como si "
     "fueran una.")],
                "table": {"head": ["Alemán", "Castellano"], "rows": [
                    ["eine Entscheidung treffen", "tomar una decisión"],
                    ["eine Vereinbarung treffen", "llegar a un acuerdo"],
                    ["eine Frage stellen", "hacer una pregunta"],
                    ["einen Antrag stellen", "presentar una solicitud"],
                    ["Rücksicht nehmen auf + Akk.", "tener consideración con"],
                    ["Stellung nehmen zu + Dat.", "tomar posición sobre, opinar sobre"],
                    ["etwas in Anspruch nehmen", "llevar (tiempo), hacer uso de"],
                    ["etwas zur Kenntnis nehmen", "tomar nota de algo"],
                ]},
                "ex": [
                    ["Wir haben mit der Firma *eine Vereinbarung getroffen*.", "Llegamos a un acuerdo con la empresa."],
                    ["Bitte *nehmen* Sie *Rücksicht auf* die Kollegen im Großraumbüro.", "Por favor, tenga consideración con los compañeros de la oficina abierta."],
                    ["Der Abteilungsleiter *nimmt* morgen *zu* dem Vorschlag *Stellung*.", "El jefe de área se pronuncia mañana sobre la propuesta."],
                    ["Das Projekt *nimmt* viel Zeit *in Anspruch*.", "El proyecto lleva mucho tiempo."],
                    ["Ich habe Ihre Mail *zur Kenntnis genommen*.", "Tomé nota de su mail."],
                ],
                "q": [
                    q("Completá: *Bitte nehmen Sie Rücksicht ___ die Nachbarn.*", "auf", ["auf", "an", "für"],
                      why="*Rücksicht nehmen* va con *auf* y acusativo."),
                    q("*Das nimmt viel Zeit in Anspruch* significa…", "Eso lleva mucho tiempo.", ["Eso lleva mucho tiempo.", "Eso ahorra mucho tiempo.", "Eso reclama por el tiempo."],
                      why="*in Anspruch nehmen* es ocupar, insumir. No hay reclamo: reclamar por algo es *sich beschweren über*."),
                ],
            },
            {
                "h": "Con kommen, stehen, bringen: el par activo y el par sin agente",
                "r": "Muchas vienen de a dos. Si alguien lo hace, *stellen* o *bringen*: *ich **stelle** dir das Auto **zur Verfügung***, te lo pongo a disposición. Si la cosa está o llega sola, *stehen* o *kommen*: *das Auto **steht zur Verfügung***, está disponible.",
                "table": {"head": ["Alguien lo hace", "Pasa / está", "Castellano"], "rows": [
                    ["etwas zur Verfügung stellen", "zur Verfügung stehen", "poner / estar a disposición"],
                    ["etwas zur Sprache bringen", "zur Sprache kommen", "plantear un tema / salir el tema"],
                    ["etwas zum Abschluss bringen", "zum Abschluss kommen", "concluir algo / llegar a su fin"],
                    ["etwas in Gang bringen", "in Gang kommen", "poner en marcha / arrancar"],
                    ["etwas zum Ausdruck bringen", "zum Ausdruck kommen", "expresar algo / expresarse"],
                ]},
                "ex": [
                    ["Die Firma *stellt* uns einen Laptop *zur Verfügung*.", "La empresa nos pone una laptop a disposición."],
                    ["Der Raum *steht* Ihnen den ganzen Tag *zur Verfügung*.", "La sala está a su disposición todo el día."],
                    ["Sie hat das Problem in der Sitzung *zur Sprache gebracht*.", "Ella planteó el problema en la reunión."],
                    ["Auch das Budget *kam zur Sprache*.", "También salió el tema del presupuesto."],
                    ["Endlich *kommt* das Projekt *in Gang*.", "Por fin arranca el proyecto."],
                ],
                "warn": "Con *in Frage* no funciona así. *Das **kommt** nicht in Frage* es «ni hablar». *Den Plan in Frage **stellen*** es ponerlo en duda.",
                "q": [
                    q("Completá: *Der Drucker ___ allen zur Verfügung.*", "steht", ["steht", "stellt", "liegt"],
                      why="*zur Verfügung stehen* es estar disponible. *stellen* sería ponerla a disposición de alguien."),
                    q("*Sie stellt den Plan in Frage* significa…", "Pone en duda el plan.", ["Pone en duda el plan.", "Pregunta por el plan.", "El plan es una opción."],
                      why="*in Frage stellen* es cuestionar. Preguntar por el plan sería *nach dem Plan fragen*."),
                ],
            },
            {
                "h": "Bescheid: avisar y estar al tanto",
                "r": "Avisar es ***Bescheid sagen***: *sag **mir** Bescheid!*, ¡avisame! Estar al tanto es ***Bescheid wissen***: *ich **weiß Bescheid***, ya sé.",
                "ex": [
                    ["Sag *mir* bitte *Bescheid*, wenn du fertig bist.", "Avisame cuando termines."],
                    ["Ich *gebe Ihnen* morgen *Bescheid*.", "Le aviso mañana."],
                    ["Kannst du *der Chefin Bescheid sagen*?", "¿Le podés avisar a la jefa?"],
                    ["*Weißt* du über das neue Projekt *Bescheid*?", "¿Estás al tanto del proyecto nuevo?"],
                ],
                "warn": ("Cuando te avisan a vos, se dice *mir*, no *mich*: *sag mir Bescheid*. *Bescheid* va sin "
    "artículo. *Der Bescheid*, con artículo, es la carta que te manda una oficina pública."),
                "more": ["Más formal que *Bescheid sagen*: *jemanden in Kenntnis setzen* (poner a alguien en conocimiento). En un mail: *Bitte setzen Sie mich in Kenntnis, sobald…*"],
                "q": [
                    q("Completá: *Sag ___ bitte Bescheid!*", "mir", ["mir", "mich", "zu mir"],
                      why="A quien le avisás va en dativo: *Sag mir Bescheid*, como *sag mir etwas*. *mich* es acusativo."),
                    q("*Ich weiß Bescheid* significa…", "Estoy al tanto.", ["Estoy al tanto.", "Te aviso.", "Recibí una resolución."],
                      why="*Bescheid wissen* es estar enterado. Avisar es *Bescheid sagen* o *Bescheid geben*."),
                ],
            },
            {
                "h": "¿Para qué usarlas? Registro y matiz",
                "r": ("Suenan a oficina y a noticiero. *Wir **treffen** morgen eine **Entscheidung*** va en un "
    "mail de trabajo. A un amigo le decís *wir **entscheiden** morgen*."),
                "p": ["Algunas no tienen reemplazo, y las usás siempre: *eine Rolle **spielen***, tener importancia; *in Kraft **treten***, entrar en vigor."],
                "table": {"head": ["Más coloquial", "Más formal (Nomen-Verb-Verbindung)"], "rows": [
                    ["Wir entscheiden morgen.", "Wir treffen morgen eine Entscheidung."],
                    ["Ich möchte etwas fragen.", "Ich möchte eine Frage stellen."],
                    ["Das geht auf keinen Fall.", "Das kommt nicht in Frage."],
                    ["Die Firma gibt Ihnen einen Laptop.", "Die Firma stellt Ihnen einen Laptop zur Verfügung."],
                    ["Wir sind mit dem Projekt fertig.", "Wir haben das Projekt zum Abschluss gebracht."],
                    ["Das Gesetz gilt ab Mai.", "Das Gesetz tritt im Mai in Kraft."],
                ]},
                "ex": [
                    ["Das neue Gesetz *tritt* am ersten Mai *in Kraft*.", "La nueva ley entra en vigor el primero de mayo."],
                    ["Geld *spielt* dabei keine *Rolle*.", "La plata ahí no importa."],
                ],
                "q": [
                    q("¿Cuál suena más formal?", "Wir treffen morgen eine Entscheidung.", ["Wir treffen morgen eine Entscheidung.", "Wir entscheiden morgen.", "Morgen entscheiden wir."],
                      why="Un sustantivo con un verbo vacío, *eine Entscheidung treffen*, suena a acta. *entscheiden* es de todos los días."),
                    q("Completá: *Das Gesetz tritt im Mai in ___.*", "Kraft", ["Kraft", "Gang", "Frage"],
                      why="Una ley *tritt in Kraft*, entra en vigor. *in Gang* se pone algo en marcha, e *in Frage*, en duda."),
                ],
            },
            {
                "h": "El vocabulario de la reunión",
                "r": "Una reunión, *die Sitzung*, tiene sus temas del día, *die Tagesordnung*. Alguien toma nota, *führt das **Protokoll***. Se vota, *die Abstimmung*, y se decide algo, *der Beschluss*.",
                "table": {"head": ["Alemán", "Castellano"], "rows": [
                    ["etwas auf die Tagesordnung setzen", "poner algo en el orden del día"],
                    ["das Protokoll führen", "levantar el acta"],
                    ["einen Einwand erheben", "plantear una objeción"],
                    ["zur Abstimmung kommen", "someterse a votación"],
                    ["einen Beschluss fassen", "tomar una resolución"],
                    ["Zustimmung finden", "obtener aprobación"],
                    ["eine Rolle spielen", "tener importancia, jugar un papel"],
                ]},
                "ex": [
                    ["Was steht heute *auf der Tagesordnung*?", "¿Qué hay hoy en el orden del día?"],
                    ["Frau Weber *führt* heute *das Protokoll*.", "La señora Weber levanta hoy el acta."],
                    ["Der Vorschlag *kommt* morgen *zur Abstimmung*.", "La propuesta se vota mañana."],
                    ["Am Ende hat der Vorstand *einen Beschluss gefasst*.", "Al final, el directorio tomó una resolución."],
                    ["Die Idee hat breite *Zustimmung gefunden*.", "La idea obtuvo amplia aprobación."],
                ],
                "warn": "Cada una con su verbo: *einen Beschluss **fassen***, *das Protokoll **führen***, *eine Entscheidung **treffen***.",
                "q": [
                    q("Completá: *Der Vorstand hat einen Beschluss ___.*", "gefasst", ["gefasst", "gemacht", "genommen"],
                      why="*einen Beschluss* se *fasst*; *eine Entscheidung* se *trifft*. Decir lo mismo con *machen* suena a traducción."),
                    q("Completá: *Wer führt heute das ___?*", "Protokoll", ["Protokoll", "Beschluss", "Bescheid"],
                      why="*das Protokoll führen* es levantar el acta. *der Beschluss* es la resolución, y no va con *das*."),
                ],
            },
            {
             "h": "Pensar y creer: glauben, denken an, überlegen",
             "r": "Si te parece algo, *glauben*: *ich **glaube**, er kommt*. Si pensás en alguien, *denken an*: *ich **denke an** dich*. Si lo estás decidiendo, *überlegen*: *ich **überlege** es mir*, lo voy a pensar.",
             "table": {
              "head": [
               "Verbo",
               "Cuándo",
               "Ejemplo"
              ],
              "rows": [
               [
                "glauben, denken",
                "te parece",
                "Ich glaube, es regnet."
               ],
               [
                "denken an + Akk.",
                "pensar en alguien o en algo",
                "Ich denke oft an dich."
               ],
               [
                "überlegen, ob",
                "evaluar, decidir",
                "Ich überlege, ob ich gehe."
               ],
               [
                "sich etwas überlegen",
                "pensarlo bien",
                "Ich überlege es mir."
               ],
               [
                "halten für",
                "considerar",
                "Ich halte das für falsch."
               ],
               [
                "glauben an + Akk.",
                "tener fe en",
                "Sie glaubt an Gott."
               ]
              ]
             },
             "ex": [
              [
               "Ich *glaube*, du hast recht.",
               "Creo que tenés razón."
              ],
              [
               "*Denkst* du noch *an* mich?",
               "¿Todavía pensás en mí?"
              ],
              [
               "Lass mich kurz *überlegen*.",
               "Dejame pensar un segundo."
              ],
              [
               "Ich *halte* ihn *für* einen guten Arzt.",
               "Me parece un buen médico."
              ]
             ],
             "q": [
              {
               "prompt": "Te ofrecen un trabajo y no estás seguro.",
               "answer": "Ich überlege es mir.",
               "options": [
                "Ich überlege es mir.",
                "Ich glaube es.",
                "Ich denke daran."
               ],
               "why": "Lo estás evaluando: *überlegen*. *Ich glaube es* es «lo creo»."
              },
              {
               "prompt": "«Pienso en vos.»",
               "answer": "Ich denke an dich.",
               "options": [
                "Ich denke an dich.",
                "Ich denke in dich.",
                "Ich überlege dich."
               ],
               "why": "Pensar **en** alguien: *denken **an*** + acusativo."
              }
             ]
            },
            {
             "h": "Hacer: machen, tun, lassen, es ist",
             "r": ("Una cosa concreta se hace con *machen*: *ich **mache** Kaffee*. Si lo hace otro por "
    "vos, va *lassen*: *ich **lasse** mir die Haare schneiden*, me hago cortar el pelo. Y el "
    "clima no hace nada: «hace frío» es ***es ist** kalt*."),
             "p": [("*Tun* queda en frases que ya conocés. *Es **tut** weh* es «me duele», *es **tut** mir "
     "leid* es «lo siento» e *ich habe viel zu **tun***, «tengo mucho que hacer».")],
             "table": {
              "head": [
               "Castellano",
               "Alemán",
               "Ejemplo"
              ],
              "rows": [
               [
                "hacer café, deporte, ruido",
                "machen",
                "Wer macht heute das Abendessen?"
               ],
               [
                "hacerse cortar el pelo",
                "lassen",
                "Ich lasse mir die Haare schneiden."
               ],
               [
                "hace frío, hace sol",
                "es ist, die Sonne scheint",
                "Heute ist es kalt."
               ],
               [
                "tener mucho que hacer",
                "viel zu tun haben",
                "Ich habe viel zu tun."
               ],
               [
                "hacer mal, doler",
                "weh tun",
                "Mein Fuß tut weh."
               ],
               [
                "hacer como si",
                "so tun, als ob",
                "Er tut so, als ob er schläft."
               ]
              ]
             },
             "ex": [
              [
               "Ich *mache* gerade Kaffee. Willst du auch einen?",
               "Estoy haciendo café. ¿Querés uno?"
              ],
              [
               "Ich *lasse* mir morgen die Haare schneiden.",
               "Mañana me hago cortar el pelo."
              ],
              [
               "Zieh dich warm an, es *ist* kalt!",
               "Abrigate, ¡hace frío!"
              ],
              [
               "Heute habe ich viel zu *tun*.",
               "Hoy tengo mucho que hacer."
              ]
             ],
             "warn": ("«**Hace** dos años» tampoco va con *machen*. Si ya pasó, es ***vor** zwei Jahren*. Si "
    "todavía sigue, es ***seit** zwei Jahren*."),
             "q": [
              {
               "prompt": "«Hace frío.»",
               "answer": "Es ist kalt.",
               "options": [
                "Es ist kalt.",
                "Es macht kalt.",
                "Es tut kalt."
               ],
               "why": "El clima **es**, no hace."
              },
              {
               "prompt": "«Me duele el pie.»",
               "answer": "Mein Fuß tut weh.",
               "options": [
                "Mein Fuß tut weh.",
                "Mein Fuß macht weh.",
                "Mein Fuß lässt weh."
               ],
               "why": "Frase hecha con *tun*: *weh tun*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["die Sitzung", "la reunión, la sesión", "Die Sitzung beginnt um zehn Uhr."],
        ["die Tagesordnung", "el orden del día", "Was steht heute auf der Tagesordnung?"],
        ["das Protokoll", "el acta", "Wer führt heute das Protokoll?"],
        ["der Beschluss", "la resolución, la decisión formal", "Der Vorstand hat einen Beschluss gefasst."],
        ["die Abstimmung", "la votación", "Der Vorschlag kommt morgen zur Abstimmung."],
        ["der Vorschlag", "la propuesta", "Meine Kollegin hat einen guten Vorschlag gemacht."],
        ["die Zustimmung", "la aprobación, el apoyo", "Die Idee hat viel Zustimmung gefunden."],
        ["der Vorstand", "el directorio, la comisión directiva", "Der Vorstand trifft sich einmal im Monat."],
        ["die Vereinbarung", "el acuerdo", "Wir haben eine Vereinbarung getroffen."],
        ["der Bescheid", "el aviso; la resolución oficial", "Gib mir bitte Bescheid, wenn du ankommst."],
        ["die Verfügung", "la disposición", "Der Raum steht Ihnen den ganzen Tag zur Verfügung."],
        ["der Kompromiss", "el acuerdo intermedio, la solución de compromiso", "Nach langer Diskussion haben wir einen Kompromiss geschlossen."],
        ["das Anliegen", "el asunto, el pedido (que alguien plantea)", "Ich habe ein Anliegen: Können wir über mein Gehalt sprechen?"],
        ["der Anspruch", "el derecho, la pretensión", "Die Renovierung nimmt viel Zeit in Anspruch."],
        ["die Kenntnis", "el conocimiento (de un hecho)", "Ich habe Ihre Nachricht zur Kenntnis genommen."],
    ],
    "items": [
        # parte 0 — qué son y cómo funcionan
        ch(0, "Elegí el verbo.", "Wir müssen heute eine Entscheidung ___.", "treffen", ["treffen", "nehmen", "machen"], "«Tomar una decisión» = *eine Entscheidung treffen*, nunca *nehmen*."),
        ch(0, "Elegí el verbo.", "Darf ich Ihnen eine Frage ___?", "stellen", ["stellen", "machen", "geben"], "«Hacer una pregunta» = *eine Frage stellen*."),
        ch(0, "¿Qué verbo simple equivale?", "einen Vorschlag machen", "vorschlagen", ["vorschlagen", "versprechen", "vorstellen"], "*der Vorschlag* viene de *vorschlagen* (proponer)."),
        ch(0, "¿Qué verbo simple equivale?", "Kritik üben", "kritisieren", ["kritisieren", "trainieren", "korrigieren"], "Acá *üben* no es «practicar»: *Kritik üben* = criticar, en registro formal."),
        ch(0, "Elegí la negación.", "Der Chef hat noch ___ Entscheidung getroffen.", "keine", ["keine", "nicht", "kein"], "Sustantivo con artículo indefinido → *kein*, declinado: *keine Entscheidung*."),
        ch(0, "Elegí la oración correcta.", "(Eso no es una opción.)", "Das kommt nicht in Frage.", ["Das kommt nicht in Frage.", "Das kommt in Frage nicht.", "Das nicht kommt in Frage."], "*nicht* va justo antes de la frase fija."),
        ch(0, "Elegí el orden correcto.", "(Ella todavía no tomó una decisión.)", "Sie hat noch keine Entscheidung getroffen.", ["Sie hat noch keine Entscheidung getroffen.", "Sie hat getroffen noch keine Entscheidung.", "Sie hat noch getroffen keine Entscheidung."], "Perfekt: el participio al final y el sustantivo justo antes."),
        ch(0, "Elegí el orden correcto.", "(… porque él hace una propuesta.)", "…, weil er einen Vorschlag macht.", ["…, weil er einen Vorschlag macht.", "…, weil er macht einen Vorschlag.", "…, weil macht er einen Vorschlag."], "Con *weil* el verbo conjugado va al final, detrás del sustantivo."),
        cz(0, "Escribí el verbo que falta.", "Ich möchte eine Frage ___.", "stellen", note="*eine Frage stellen*: con el modal, el verbo va al final en infinitivo."),
        cz(0, "Escribí el participio de *treffen*.", "Wir haben gestern eine Entscheidung ___.", "getroffen", note="*treffen – traf – getroffen*."),
        cz(0, "Escribí la forma de *machen*.", "Mein Kollege ___ immer gute Vorschläge.", "macht", note="*einen Vorschlag machen*; acá en plural: *Vorschläge machen*."),
        cz(0, "Escribí la negación (no).", "Das kommt ___ in Frage!", "nicht", note="Frase fija con preposición → *nicht*."),
        cz(0, "Escribí la negación.", "Er hat mir ___ Antwort gegeben.", "keine", note="*eine Antwort* → *keine Antwort*."),
        tr(0, "Tenemos que tomar una decisión.", "Wir müssen eine Entscheidung treffen.", ["Wir müssen eine Entscheidung treffen.", "Wir müssen uns entscheiden."], note="*treffen* va al final, en infinitivo, por el modal."),
        tr(0, "¿Puedo hacer una pregunta?", "Darf ich eine Frage stellen?", ["Darf ich eine Frage stellen?", "Kann ich eine Frage stellen?", "Darf ich etwas fragen?", "Darf ich Sie etwas fragen?", "Darf ich dich etwas fragen?", "Dürfte ich eine Frage stellen?"], "*eine Frage stellen*, nunca *machen*."),
        ty(0, "Escribí la Nomen-Verb-Verbindung, en infinitivo.", "«dar una respuesta»", "eine Antwort geben", ["eine Antwort geben", "Antwort geben"], "*eine Antwort geben* = *antworten*."),
        # parte 1 — las más usadas
        ch(1, "Elegí el verbo.", "Bitte ___ Sie Rücksicht auf die Kollegen.", "nehmen", ["nehmen", "geben", "machen"], "*Rücksicht nehmen auf* + acusativo."),
        ch(1, "Elegí la preposición.", "Der Minister nimmt morgen ___ dem Bericht Stellung.", "zu", ["zu", "über", "auf"], "*Stellung nehmen zu* + dativo: *zu dem (zum) Bericht*."),
        ch(1, "¿Qué significa?", "Das kommt nicht in Frage!", "¡Ni hablar!", ["¡Ni hablar!", "Eso no es una pregunta.", "Eso lo dudamos."], "*in Frage kommen* = ser una opción; negado, «de ninguna manera»."),
        ch(1, "¿Qué significa?", "Sie stellt das Ergebnis in Frage.", "Pone en duda el resultado.", ["Pone en duda el resultado.", "Pregunta por el resultado.", "El resultado es posible."], "*in Frage stellen* = poner en duda."),
        ch(1, "Elegí el verbo.", "Der Laptop ___ Ihnen ab Montag zur Verfügung.", "steht", ["steht", "stellt", "gibt"], "El laptop «está» a disposición: *stehen*. *stellen* necesita a alguien que lo ponga."),
        ch(1, "Elegí el verbo.", "Die Firma ___ uns einen Raum zur Verfügung.", "stellt", ["stellt", "steht", "legt"], "La empresa hace algo y hay objeto (*einen Raum*): *zur Verfügung stellen*."),
        ch(1, "Elegí el pronombre.", "Sag ___ bitte Bescheid!", "mir", ["mir", "mich", "zu mir"], "*Bescheid sagen* + dativo: *mir*."),
        cz(1, "Escribí la contracción.", "Der neue Drucker steht allen ___ Verfügung.", "zur", note="*zu + der = zur*: *die Verfügung* es femenino."),
        cz(1, "Escribí el participio de *bringen*.", "Sie hat das Thema in der Sitzung zur Sprache ___.", "gebracht", note="Alguien plantea el tema: *zur Sprache bringen – gebracht*."),
        cz(1, "Escribí el verbo en presente (con *ich*).", "Ich ___ Ihnen morgen Bescheid.", "gebe", ["gebe", "sage"], "*Bescheid geben* o *Bescheid sagen*: las dos sirven."),
        cz(1, "Escribí la palabra que falta.", "Weißt du schon ___? – Ja, Paul hat mir alles erzählt.", "Bescheid", note="*Bescheid wissen* = estar al tanto, sin artículo."),
        cz(1, "Escribí el sustantivo.", "Das Projekt nimmt viel Zeit in ___.", "Anspruch", note="*in Anspruch nehmen* = llevar (tiempo). " + MAY),
        cz(1, "Escribí el verbo en presente (el proyecto arranca).", "Endlich ___ das Projekt in Gang.", "kommt", note="Arranca solo, sin agente: *in Gang kommen*."),
        tr(1, "Avisame, por favor.", "Sag mir bitte Bescheid.", ["Sag mir bitte Bescheid.", "Bitte sag mir Bescheid.", "Sag mir Bescheid.", "Gib mir bitte Bescheid.", "Bitte gib mir Bescheid.", "Gib mir Bescheid."], "*Bescheid sagen/geben* + dativo, sin artículo."),
        tr(1, "La sala está a su disposición.", "Der Raum steht Ihnen zur Verfügung.", ["Der Raum steht Ihnen zur Verfügung.", "Der Saal steht Ihnen zur Verfügung.", "Der Raum steht zu Ihrer Verfügung.", "Der Saal steht zu Ihrer Verfügung.", "Der Sitzungsraum steht Ihnen zur Verfügung."], "La sala «está»: *zur Verfügung stehen* + dativo."),
        tr(1, "Eso no es una opción.", "Das kommt nicht in Frage.", ["Das kommt nicht in Frage.", "Das kommt nicht infrage.", "Das ist keine Option."], "*in Frage* o *infrage*: las dos grafías valen."),
        ty(1, "Escribí el sustantivo, con artículo.", "«la consideración» (*___ nehmen auf*)", "die Rücksicht", note="*Rücksicht nehmen auf* + acusativo. " + MAY),
        # parte 2 — en la reunión
        ch(2, "Elegí el participio.", "Am Ende hat der Vorstand einen Beschluss ___.", "gefasst", ["gefasst", "gemacht", "genommen"], "*einen Beschluss fassen* = tomar una resolución."),
        ch(2, "Elegí el verbo.", "Wer ___ heute das Protokoll?", "führt", ["führt", "fährt", "stellt"], "*das Protokoll führen* = levantar el acta. Ojo: *fährt* es de *fahren*."),
        ch(2, "Elegí la versión formal.", "Wir entscheiden morgen.", "Wir treffen morgen eine Entscheidung.", ["Wir treffen morgen eine Entscheidung.", "Wir nehmen morgen eine Entscheidung.", "Wir machen morgen eine Entscheidung."], "Solo *treffen* va con *Entscheidung*."),
        ch(2, "Elegí el verbo.", "Das neue Gesetz ___ im Mai in Kraft.", "tritt", ["tritt", "kommt", "steht"], "*in Kraft treten* = entrar en vigor; *treten → er tritt*."),
        ch(2, "¿Qué significa?", "Der Vorschlag hat breite Zustimmung gefunden.", "Muchos apoyaron la propuesta.", ["Muchos apoyaron la propuesta.", "Por fin encontraron la propuesta.", "La propuesta fue rechazada."], "*Zustimmung finden* = obtener aprobación."),
        ch(2, "Elegí el sustantivo.", "Geld spielt dabei keine ___.", "Rolle", ["Rolle", "Frage", "Bedeutung"], "*eine Rolle spielen* = tener importancia."),
        ch(2, "Elegí el artículo.", "Wir setzen das Thema auf ___ Tagesordnung.", "die", ["die", "der", "den"], "*setzen* = movimiento: *auf* + acusativo, *die Tagesordnung*."),
        cz(2, "Escribí el verbo en infinitivo.", "Ich möchte einen Einwand ___.", "erheben", ["erheben", "vorbringen", "machen", "äußern"], note="*einen Einwand erheben* = plantear una objeción. También *vorbringen* o *äußern*; *machen* es más coloquial."),
        cz(2, "Escribí el participio de *bringen*.", "Wir haben das Projekt pünktlich zum Abschluss ___.", "gebracht", note="*zum Abschluss bringen* = concluir."),
        cz(2, "Escribí la contracción.", "Der Vorschlag kommt morgen ___ Abstimmung.", "zur", note="*zu + der Abstimmung = zur Abstimmung*."),
        cz(2, "Escribí el sustantivo.", "Was steht heute auf der ___? – Das Budget und die Urlaubsplanung.", "Tagesordnung", ["Tagesordnung", "Agenda"], note="*die Tagesordnung* = el orden del día. " + MAY),
        cz(2, "Escribí el participio de *nehmen*.", "Ich habe Ihre Mail zur Kenntnis ___.", "genommen", note="*zur Kenntnis nehmen* = tomar nota."),
        tr(2, "El directorio tomó una resolución.", "Der Vorstand hat einen Beschluss gefasst.", ["Der Vorstand hat einen Beschluss gefasst.", "Der Vorstand fasste einen Beschluss."], "*einen Beschluss fassen*."),
        tr(2, "Llegamos a un acuerdo.", "Wir haben eine Vereinbarung getroffen.", ["Wir haben eine Vereinbarung getroffen.", "Wir trafen eine Vereinbarung.", "Wir haben uns geeinigt.", "Wir einigten uns.", "Wir haben eine Einigung erzielt.", "Wir haben eine Einigung gefunden.", "Wir sind zu einer Einigung gekommen."], "*eine Vereinbarung treffen*, como *eine Entscheidung treffen*. También *sich einigen*: *Wir haben uns geeinigt*."),
        tr(2, "La empresa nos pone una laptop a disposición.", "Die Firma stellt uns einen Laptop zur Verfügung.", ["Die Firma stellt uns einen Laptop zur Verfügung.", "Das Unternehmen stellt uns einen Laptop zur Verfügung.", "Die Firma stellt uns ein Laptop zur Verfügung.", "Das Unternehmen stellt uns ein Laptop zur Verfügung."], "Alguien da algo: *zur Verfügung stellen*. (*Laptop* es *der* o *das*.)"),
        ty(2, "Escribí en alemán, con artículo.", "«el orden del día»", "die Tagesordnung", note="*der Tag* + *die Ordnung*: manda la última palabra. " + MAY),
        li(2, "Tagesordnung", ["Tagesordnung", "Tageszeitung", "Tagesablauf"], "*die Tagesordnung* = el orden del día."),
        # encontrá el error, dictado y repaso (semanas 18 a 31)
        fx(0, "Wir müssen heute eine Entscheidung machen.", "machen", "treffen", "calco", "Una decisión no se «hace» en alemán: se dice *eine Entscheidung treffen*. «Tomar» o «hacer» una decisión es calco: el verbo de estas combinaciones se aprende pegado al sustantivo."),
        fx(1, "Darf ich eine Frage machen?", "machen", "stellen", "calco", "Una pregunta se «pone»: *eine Frage stellen*. «Hacer una pregunta» no se traduce palabra por palabra."),
        fx(1, "Ich gebe dich morgen Bescheid.", "dich", "dir", "caso", "*Bescheid geben* funciona como *geben*: a quién se le avisa va en dativo: *dir*. En castellano «te aviso» no deja ver el caso."),
        di(1, "Wir haben gestern einen wichtigen Beschluss gefasst.", note="*einen wichtigen Beschluss*: masculino en acusativo, con -en en el artículo y en el adjetivo."),
        di(2, "Der Vorschlag wurde vom Vorstand angenommen.", ["Der Vorschlag wurde von dem Vorstand angenommen."], "*vom* = *von dem*, dativo. *wurde*, con u: pasiva en pasado."),
        ty(1, "Escribí dos oraciones: ya decidiste algo y le vas a avisar a tu jefa. Usá *eine Entscheidung treffen* (en Perfekt) y *Bescheid geben*.", "(ya tomé una decisión · mañana le aviso a mi jefa)", "Ich habe schon eine Entscheidung getroffen. Morgen gebe ich meiner Chefin Bescheid.", _mix(["Ich habe schon eine Entscheidung getroffen.", "Ich habe bereits eine Entscheidung getroffen.", "Ich habe eine Entscheidung getroffen."], ["Morgen gebe ich meiner Chefin Bescheid.", "Ich gebe meiner Chefin morgen Bescheid.", "Ich gebe morgen meiner Chefin Bescheid.", "Morgen sage ich meiner Chefin Bescheid.", "Ich sage meiner Chefin morgen Bescheid."]), "*getroffen* es el participio de *treffen*. *Bescheid geben* pide dativo: *meiner Chefin*. Si empezás con *Morgen*, el verbo va enseguida."),
        cz(2, "Escribí *weil* o *denn*.", "Die Sitzung fällt aus, ___ der Chef ist krank.", "denn", note="Repaso de la semana 18: el verbo *ist* va segundo, no al final, así que es *denn*. Con *weil* sería *weil der Chef krank ist*."),
        cz(2, "Escribí la palabra que falta.", "Der Vertrag ist gestern unterschrieben ___.", "worden", note="Repaso de la semana 31: Perfekt de la pasiva = *ist* + participio + *worden*, sin *ge-*."),
        tr(2, "Después de escribir el acta, se la mandé al jefe.", "Nachdem ich das Protokoll geschrieben hatte, schickte ich es dem Chef.", _mix(["Nachdem ich das Protokoll geschrieben hatte, schickte ich es dem Chef.", "Nachdem ich das Protokoll geschrieben hatte, schickte ich es an den Chef.", "Nachdem ich das Protokoll geschrieben hatte, habe ich es dem Chef geschickt.", "Nachdem ich das Protokoll geschrieben hatte, habe ich es an den Chef geschickt."]), "Repaso de la semana 28: *nachdem* + Plusquamperfekt (*geschrieben hatte*) para lo anterior. Después de la coma, el verbo enseguida: *schickte ich*."),
        cz(2, "Escribí la pregunta (wo- + preposición).", "___ denkst du? – An die Sitzung morgen.", "Woran", note="Repaso de la semana 22: *denken an* + cosa → se pregunta con *wo(r)-* + preposición: *Woran?* Para una persona: *An wen?*"),
        # lo que la lección explicaba y casi no se practicaba
        bl(7, ch(2, "Elegí la forma correcta.", "Das ist ein gutes Angebot. Ich muss es mir ___.", "überlegen", ["überlegen", "glauben", "denken"], "«Lo voy a pensar» → *sich überlegen*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Ich denke oft ___ meine Großmutter.", "an", ["an", "in", "über"], "Pensar **en** alguien: *denken **an***.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Ich ___, es regnet gleich.", "glaube", ["glaube", "überlege", "halte"], "Te parece → *glauben*.")),
        bl(7, cz(2, "Completá.", "Wir überlegen noch, ___ wir das Haus kaufen.", "ob", note="Todavía hay un sí y un no → *überlegen, ob*.")),
        bl(7, cz(2, "Completá.", "Ich halte ihn ___ einen guten Arzt. (me parece)", "für", note="*Halten **für***: considerar.")),
        bl(7, tr(2, "Pienso en vos.", "Ich denke an dich", note="*Denken **an*** + acusativo.")),
        bl(7, fx(2, "Ich denke immer in dich.", "in", "an", "adjetivo", "«Pensar **en**» es *denken **an***.")),
        # más práctica (4.6)
        bl(8, ch(2, "Elegí la forma correcta.", "Au! Das ___ weh!", "tut", ["tut", "macht", "lässt"], "Frase hecha con *tun*: *weh tun*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Ich ___ mir morgen beim Friseur die Haare schneiden.", "lasse", ["lasse", "mache", "tue"], "Lo hace otro → *lassen*.")),
        bl(8, ch(2, "Elegí la forma correcta.", "Zieh dich warm an, heute ___ es kalt!", "ist", ["ist", "macht", "tut"], "El clima **es**, no hace.")),
        bl(8, cz(2, "Completá.", "Es ___ mir leid, ich habe keine Zeit.", "tut", note="Frase hecha: *es tut mir leid*.")),
        bl(8, cz(2, "Completá.", "Wer ___ heute das Abendessen? (preparar)", "macht", note="Algo concreto que preparás → *machen*.")),
        bl(8, tr(2, "Hoy hace mucho frío.", "Heute ist es sehr kalt", accept=["Heute ist es sehr kalt", "Es ist heute sehr kalt"], note="El clima **es**: *es ist kalt*.")),
        bl(8, fx(2, "Heute macht es sehr kalt.", "macht", "ist", "calco", "El clima **es**, no hace: *ist es kalt*.")),
    ],
}
