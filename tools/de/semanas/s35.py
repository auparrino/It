# -*- coding: utf-8 -*-
"""Semana 35 — Er sagte, er sei krank (B2): discurso indirecto con Konjunktiv I (y II de reemplazo)."""
from base import q, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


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
    "week": 35,
    "title": "Er sagte, er sei krank",
    "level": "B2",
    "focus": "El discurso indirecto: contar lo que dijo otro con el Konjunktiv I, y con el Konjunktiv II cuando el I no se distingue.",
    "fare": "Leer y escribir noticias, citar declaraciones y contar lo que alguien dijo, preguntó o pidió, con la distancia que exige el periodismo.",
    "tema": "Konjunktiv I (presente, pasado, futuro), Konjunktiv II de reemplazo, preguntas y pedidos indirectos, verbos de decir, prensa y noticias",
    "keys": [
        "Konjunktiv I = raíz del infinitivo + *-e*: *er komme, er habe, er könne, er wisse*.",
        "*sein* es especial: *er sei, sie seien*.",
        "Si el Konjunktiv I es igual al indicativo, va el II: *sie haben → sie hätten*.",
        "Un solo pasado: *er habe gemacht, er sei gegangen*.",
        "Futuro: *er werde kommen*. Pedido u orden: *er solle warten*.",
        "Preguntas: *Sie fragte, ob er Zeit habe / wo er wohne*.",
    ],
    "lesson": {
        "intro": "Cuando un diario alemán cuenta lo que dijo un ministro, no escribe *Er sagt, er ist krank*, sino *Er sagt, er sei krank*. Ese *sei* es el **Konjunktiv I**: la forma que marca «esto lo dice él, no yo». En castellano lo hacemos con los tiempos (dijo que estaba enfermo); en alemán, con el modo.",
        "parts": [
            {"h": "El Konjunktiv I", "blocks": [0, 1]},
            {"h": "Reemplazos y tiempos", "blocks": [2, 3, 4, 8]},
            {"h": "Contar lo que dijo otro", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Formar el Konjunktiv I",
                "r": "Se forma con la **raíz del infinitivo** + ***-e, -est, -e, -en, -et, -en***. **Sin cambio vocálico** y sin irregularidades: *er komme, er habe, er fahre, er könne, er wisse*. En la práctica se usa sobre todo la **3.ª persona del singular**, porque es la que siempre se distingue del indicativo (*er kommt* ≠ *er komme*).",
                "table": {"head": ["Persona", "kommen", "haben", "können", "werden"], "rows": [
                    ["ich", "komme", "habe", "könne", "werde"],
                    ["du", "kommest", "habest", "könnest", "werdest"],
                    ["er, sie, es", "komme", "habe", "könne", "werde"],
                    ["wir", "kommen", "haben", "können", "werden"],
                    ["ihr", "kommet", "habet", "könnet", "werdet"],
                    ["sie, Sie", "kommen", "haben", "können", "werden"],
                ]},
                "ex": [
                    ["Er sagt, er *komme* morgen.", "Dice que viene mañana."],
                    ["Sie sagt, sie *habe* keine Zeit.", "Dice que no tiene tiempo."],
                    ["Der Minister erklärte, er *könne* dazu nichts sagen.", "El ministro declaró que no podía decir nada al respecto."],
                    ["Die Sprecherin sagt, sie *wisse* davon nichts.", "La vocera dice que no sabe nada de eso."],
                ],
                "warn": "Nada de cambio vocálico: *er fahre*, *er spreche*, *er nehme*, aunque en indicativo sea *er fährt, er spricht, er nimmt*. Y los modales pierden la irregularidad: *er könne, er müsse, er wolle, er dürfe*.",
                "q": [
                    q("Konjunktiv I de *er fährt*:", "er fahre", ["er fahre", "er führe", "er fähre"],
                      why="El Konjunktiv I sale del infinitivo, con *-e* y sin cambio de vocal: *fahren → er fahre*. *führe* es el II."),
                    q("Completá con el Konjunktiv I: *Er sagt, er ___ heute arbeiten.* (müssen)", "müsse", ["müsse", "muss", "müsste"],
                      why="El Konjunktiv I conserva la diéresis del infinitivo y suma *-e*: *müsse*. *müsste* es el II."),
                ],
            },
            {
                "h": "sein: el único irregular",
                "r": "*sein* tiene su propio Konjunktiv I, **distinto en todas las personas**: por eso es el más usado de todos.",
                "table": {"head": ["Persona", "Indicativo", "Konjunktiv I"], "rows": [
                    ["ich", "bin", "sei"],
                    ["du", "bist", "sei(e)st"],
                    ["er, sie, es", "ist", "sei"],
                    ["wir", "sind", "seien"],
                    ["ihr", "seid", "seiet"],
                    ["sie, Sie", "sind", "seien"],
                ]},
                "ex": [
                    ["Er sagte, er *sei* krank.", "Dijo que estaba enfermo."],
                    ["Die Lage *sei* ernst, sagte der Sprecher.", "La situación es grave, dijo el vocero."],
                    ["Die Kunden sagen, sie *seien* zufrieden.", "Los clientes dicen que están satisfechos."],
                ],
                "warn": "*sie seien* (Konjunktiv I) nunca se confunde con *sie sind*: por eso acá no hace falta reemplazo. Y no confundas *seid* (indicativo de *ihr*: *ihr seid*) con *seit* (desde hace): suenan igual.",
                "q": [
                    q("Completá con el Konjunktiv I: *Er sagt, das Hotel ___ zu teuer.*", "sei", ["sei", "ist", "wäre"],
                      why="El Konjunktiv I de *sein* es *sei*, sin *-e*. *wäre* es el II, el de lo imaginado."),
                    q("Completá con el Konjunktiv I: *Sie sagen, sie ___ müde.*", "seien", ["seien", "sind", "wären"],
                      why="En plural suma *-en*: *sie seien*. *wären* es el II, y acá el I se distingue bien."),
                ],
            },
            {
                "h": "Cuando el Konjunktiv I no se nota: el II",
                "r": "En varias personas el Konjunktiv I es **igual al indicativo** (*ich habe, wir haben, sie haben, sie kommen*). Como así no se nota que es discurso indirecto, se usa el **Konjunktiv II** (semana 25): *sie hätten, sie kämen, sie könnten*. Si el Konjunktiv II también se confunde con el Präteritum (verbos regulares: *sie arbeiteten*), va ***würde* + infinitivo**.",
                "table": {"head": ["Indicativo", "Konjunktiv I", "Se usa"], "rows": [
                    ["sie haben", "sie haben (igual)", "sie hätten"],
                    ["sie kommen", "sie kommen (igual)", "sie kämen / sie würden kommen"],
                    ["wir können", "wir können (igual)", "wir könnten"],
                    ["sie arbeiten", "sie arbeiten (igual)", "sie würden arbeiten"],
                    ["er hat", "er habe (distinto)", "er habe"],
                ]},
                "ex": [
                    ["Die Kollegen sagen, sie *hätten* keine Zeit.", "Los compañeros dicen que no tienen tiempo."],
                    ["Sie sagten, sie *könnten* nicht kommen.", "Dijeron que no podían venir."],
                    ["Die Studierenden erklärten, sie *würden* morgen *protestieren*.", "Los estudiantes declararon que mañana van a protestar."],
                ],
                "warn": "Acá el Konjunktiv II **no** significa «irreal» ni «cortés»: es solo el repuesto del I. *Sie sagen, sie hätten keine Zeit* = dicen que no tienen tiempo (no «que no tendrían»).",
                "tip": "Receta: probá el Konjunktiv I; si suena igual al indicativo, pasá al II; si el II suena igual al Präteritum, *würde* + infinitivo.",
                "more": ["*kämen* sale del Präteritum *kamen* + diéresis. Así se forma el Konjunktiv II de todos los verbos irregulares (*ging → ginge*, *blieb → bliebe*): lo ves en el bloque «Leer el Konjunktiv II de los irregulares», al final de esta parte."],
                "q": [
                    q("Completá como en un diario (con el reemplazo): *Die Nachbarn sagen, sie ___ nichts gehört.*", "hätten", ["hätten", "haben", "habe"],
                      why="*sie haben* es igual en los dos modos: no se nota la cita, y se pasa al II, *hätten*. *habe* es de *er*."),
                    q("Completá como en un diario (con el reemplazo): *Die Firmen sagen, sie ___ keine Fachkräfte finden.* (können)", "könnten", ["könnten", "können", "könne"],
                      why="*sie können* sería igual al indicativo: por eso se pasa al II, *könnten*. *könne* es de *er*."),
                ],
            },
            {
                "h": "Un solo pasado",
                "r": "El discurso indirecto tiene **una sola forma de pasado**: Konjunktiv I de ***haben*** o ***sein*** + **participio**. No importa si el original estaba en Präteritum, Perfekt o Plusquamperfekt: todo se reduce a *er habe gemacht* o *er sei gegangen*.",
                "table": {"head": ["Directo", "Indirecto"], "rows": [
                    ["„Ich war krank.“", "Er sagt, er sei krank gewesen."],
                    ["„Ich habe den Unfall gesehen.“", "Sie sagt, sie habe den Unfall gesehen."],
                    ["„Ich fuhr nach Rom.“", "Er sagt, er sei nach Rom gefahren."],
                    ["„Wir hatten Glück.“", "Sie sagen, sie hätten Glück gehabt."],
                    ["„Ich hatte das schon gewusst.“", "Er sagt, er habe das schon gewusst."],
                ]},
                "ex": [
                    ["Der Zeuge sagte, er *habe* nichts *gesehen*.", "El testigo dijo que no había visto nada."],
                    ["Die Polizei teilte mit, der Fahrer *sei* zu schnell *gefahren*.", "La policía informó que el conductor había ido demasiado rápido."],
                ],
                "warn": "«*Er sagte, er war krank gewesen*» o «*er sei krank war*» están mal. La forma es siempre auxiliar en Konjunktiv + participio: *er sei krank gewesen*. Elegí *haben* o *sein* como en el Perfekt (semanas 11 y 12).",
                "q": [
                    q("„Ich ging nach Hause.“ → *Er sagt, er ___ nach Hause gegangen.* (Konjunktiv I)", "sei", ["sei", "habe", "ist"],
                      why="*gehen* va con *sein*, en Konjunktiv I: *sei gegangen*. *ist* lo afirmaría el que escribe."),
                    q("„Ich kaufte ein Auto.“ → *Sie sagt, sie ___ ein Auto gekauft.* (Konjunktiv I)", "habe", ["habe", "sei", "hat"],
                      why="*kaufen* va con *haben*, en Konjunktiv I: *habe gekauft*. *hat* es el indicativo."),
                ],
            },
            {
                "h": "Futuro, pedidos y órdenes",
                "r": "El **futuro** se cuenta con *werde* + infinitivo: „Ich werde kommen.“ → *Er sagt, er werde kommen.* Los **imperativos** no tienen forma indirecta: se cuentan con ***sollen*** (orden, instrucción) o, en registro muy formal, con ***mögen*** (pedido cortés).",
                "table": {"head": ["Directo", "Indirecto"], "rows": [
                    ["„Ich werde anrufen.“", "Sie sagt, sie werde anrufen."],
                    ["„Warten Sie hier!“", "Er sagte, ich solle hier warten."],
                    ["„Ruf mich bitte an!“", "Sie sagte, ich solle sie anrufen."],
                    ["„Kommen Sie bitte pünktlich, Herr Klein!“", "Er bat, Herr Klein möge pünktlich kommen."],
                ]},
                "ex": [
                    ["Die Regierung kündigte an, sie *werde* die Steuern senken.", "El gobierno anunció que va a bajar los impuestos."],
                    ["Der Arzt sagte, ich *solle* mehr schlafen.", "El médico me dijo que durmiera más."],
                ],
                "warn": "En castellano el pedido indirecto va en subjuntivo («me dijo que esperara»). En alemán **no** se conjuga el verbo del pedido: va *sollen* en Konjunktiv + infinitivo al final: *Er sagte, ich solle warten.*",
                "q": [
                    q("„Warte hier!“ → *Sie sagte, ich ___ hier warten.* (Konjunktiv I)", "solle", ["solle", "soll", "wolle"],
                      why="Una orden contada por otro va con *sollen*, y en Konjunktiv I es *solle*. *wolle* diría que ella quiere hacerlo."),
                    q("„Ich werde helfen.“ → *Er sagt, er ___ helfen.* (Konjunktiv I)", "werde", ["werde", "wird", "wurde"],
                      why="El futuro contado es *werde*, el Konjunktiv I de *er wird*. *wurde* es pasado."),
                ],
            },
            {
                "h": "Cambiar personas, lugares y tiempos",
                "r": "Como en castellano, al contar lo que dijo otro cambian los **pronombres y posesivos** (*ich → er/sie*, *mein → sein/ihr*) y, si cambia el momento, también **las expresiones de tiempo y lugar**. El *dass* es **opcional**: con *dass*, verbo al final; sin *dass*, orden de principal.",
                "table": {"head": ["Directo", "Indirecto"], "rows": [
                    ["ich, mein", "er / sie, sein / ihr"],
                    ["heute", "an diesem Tag"],
                    ["morgen", "am nächsten Tag"],
                    ["gestern", "am Tag davor"],
                    ["hier", "dort"],
                ]},
                "ex": [
                    ["„Mein Chef ist heute nicht hier.“", "«Mi jefe hoy no está acá.»"],
                    ["Sie sagte, *ihr* Chef *sei* an diesem Tag nicht dort.", "Dijo que su jefe ese día no estaba allí."],
                    ["Er sagt, *dass* er krank *sei*.", "Dice que está enfermo. (con *dass*)"],
                    ["Er sagt, er *sei* krank.", "Dice que está enfermo. (sin *dass*)"],
                ],
                "warn": "Con *dass*, el verbo se va al final: *Er sagt, dass er krank sei*. Sin *dass*, queda en 2.º lugar: *Er sagt, er sei krank*. Mezclarlos («*Er sagt, dass er sei krank*») es un error muy frecuente.",
                "q": [
                    q("Completá con el Konjunktiv I: *Er sagt, dass er keine Zeit ___.*", "habe", ["habe", "hat", "haben"],
                      why="El Konjunktiv I de *haben* con *er* es *habe*, que cierra la oración. *hat* es el indicativo."),
                    q("„Ich komme morgen.“ (dicho hace un mes) → *Sie sagte, sie komme ___.*", "am nächsten Tag", ["am nächsten Tag", "morgen", "am Tag davor"],
                      why="Contado un mes después, «mañana» ya es otro día: *am nächsten Tag*, al día siguiente."),
                ],
            },
            {
                "h": "Preguntas indirectas",
                "r": "Las preguntas se cuentan como en la semana 26: con ***ob*** (sí o no) o con la **palabra W-**, verbo al final, y el verbo en **Konjunktiv I** (o II de reemplazo).",
                "ex": [
                    ["„Hat sie Zeit?“ → Er fragte, *ob* sie Zeit *habe*.", "Preguntó si ella tenía tiempo."],
                    ["„Wo wohnt er?“ → Sie fragte, *wo* er *wohne*.", "Preguntó dónde vivía él."],
                    ["„Wann kommen die Gäste?“ → Er fragte, *wann* die Gäste *kämen*.", "Preguntó cuándo venían los invitados."],
                    ["„Warum ist der Zug zu spät?“ → Ein Reisender fragte, *warum* der Zug zu spät *sei*.", "Un pasajero preguntó por qué el tren venía tarde."],
                ],
                "warn": "En la pregunta indirecta no va el orden de pregunta: «*Er fragte, ob hat sie Zeit*» está mal. Es una subordinada: *ob* / W- + … + verbo al final.",
                "q": [
                    q("„Ist das Museum geöffnet?“ → *Sie fragte, ob das Museum geöffnet ___.*", "sei", ["sei", "ist es", "seien"],
                      why="Con *ob* el verbo cierra, sin el *es* de la pregunta, y en Konjunktiv I: *sei*."),
                    q("„Wo arbeitet er?“ → *Ich fragte, wo er ___.*", "arbeite", ["arbeite", "arbeitet er", "arbeiten"],
                      why="En la pregunta contada el verbo cierra, en Konjunktiv I y sin repetir *er*: *arbeite*."),
                ],
            },
            {
                "h": "En los diarios y en la charla",
                "r": "En la prensa, el Konjunktiv I marca **distancia**: el periodista no afirma, **cita**. Por eso aparece con verbos como *sagen, erklären, betonen, behaupten, bestätigen, dementieren, mitteilen, berichten*, y puede seguir varias oraciones sin repetir el verbo de decir. En la **lengua hablada**, en cambio, casi todos usan el **indicativo** o *würde*: *Er hat gesagt, dass er krank ist.*",
                "table": {"head": ["Verbo", "Castellano"], "rows": [
                    ["behaupten", "afirmar, sostener (sin pruebas)"],
                    ["betonen", "subrayar, recalcar"],
                    ["bestätigen", "confirmar"],
                    ["dementieren", "desmentir"],
                    ["mitteilen", "comunicar, informar"],
                ]},
                "ex": [
                    ["Der Sprecher *betonte*, die Firma *habe* keine Fehler gemacht. Man *werde* die Vorwürfe prüfen.", "El vocero subrayó que la empresa no había cometido errores. Que se iban a examinar las acusaciones."],
                    ["Die Ministerin *dementierte*, dass sie zurücktreten *wolle*.", "La ministra desmintió que quisiera renunciar."],
                    ["Die Polizei teilte mit, es *sei* niemand verletzt worden. (traducción: «La policía informó que nadie resultó herido.»)", "Según la policía, nadie resultó herido."],
                ],
                "warn": "El Konjunktiv I **no** expresa duda del periodista ni que la frase sea falsa: es una cita neutra. Si el diario quiere marcar duda, lo dice con el verbo: *behaupten* (afirmar sin pruebas) ya sugiere «eso dice él».",
                "tip": "En los titulares se ve a menudo la versión corta con dos puntos: *Minister: Lage unter Kontrolle.* (los dos puntos ya marcan la cita, sin Konjunktiv)",
                "q": [
                    q("*Er dementierte den Bericht* significa…", "Desmintió el informe.", ["Desmintió el informe.", "Confirmó el informe.", "Escribió el informe."],
                      why="*dementieren* es desmentir. Confirmar es *bestätigen*."),
                    q("En una charla con amigos, lo más natural es…", "Er hat gesagt, dass er krank ist.", ["Er hat gesagt, dass er krank ist.", "Er hat gesagt, dass er ist krank.", "Er hat gesagt, er sei krank."],
                      why="Hablando alcanza con *dass* y el indicativo al final. *er sei krank* está bien, pero suena a diario."),
                ],
            },
            {
                "h": "Leer el Konjunktiv II de los irregulares",
                "r": "El Konjunktiv II propio de un verbo irregular se arma con la **raíz del Präteritum + diéresis (si es *a, o, u*) + *-e***: *kam → käme*, *ging → ginge*, *blieb → bliebe*. Hablando casi siempre se dice *würde* + infinitivo (*er würde kommen*), salvo con *wäre, hätte, wüsste, gäbe* y los modales. Pero en diarios y libros vas a leer estas formas todo el tiempo: tenés que reconocerlas.",
                "table": {"head": ["Infinitivo", "Präteritum", "Konjunktiv II"], "rows": [
                    ["kommen", "kam", "käme"],
                    ["gehen", "ging", "ginge"],
                    ["bleiben", "blieb", "bliebe"],
                    ["finden", "fand", "fände"],
                    ["liegen", "lag", "läge"],
                    ["halten", "hielt", "hielte"],
                    ["sehen", "sah", "sähe"],
                    ["nehmen", "nahm", "nähme"],
                    ["stehen", "stand", "stünde / stände"],
                    ["wissen", "wusste", "wüsste"],
                ]},
                "ex": [
                    ["*Als* er *kam*, war es schon spät.", "Cuando llegó, ya era tarde. (Präteritum: pasó)"],
                    ["*Wenn* er *käme*, wäre alles einfacher.", "Si viniera, todo sería más fácil. (irreal)"],
                    ["Sie sagten, sie *gingen* nicht zur Wahl.", "Dijeron que no iban a votar. (reemplazo: *gingen* es igual al Präteritum, por eso muchos escriben *sie würden nicht gehen*)"],
                    ["Das *fände* ich toll.", "Eso me parecería genial. (irreal: *fände*, de *fand*)"],
                ],
                "warn": "La diferencia con el Präteritum es a veces **una sola letra**: *kam / käme*, *lag / läge*, *ging / ginge*. Esa *-e* final (y la diéresis) es la que dice «irreal o citado». En castellano pasa algo parecido: «vino / viniera».",
                "tip": "Si el Präteritum no tiene *a, o, u*, no hay diéresis y solo suma la *-e*: *ging → ginge*, *blieb → bliebe*, *hielt → hielte*. En esos verbos sin diéresis, *wir/sie* es igual al Präteritum (*sie gingen*): por eso ahí se pasa a *würden gehen*. Con diéresis no hay problema: *sie kamen / sie kämen*.",
                "q": [
                    q("*Wenn sie käme, …* ¿Pasó o es irreal?", "irreal: si viniera", ["irreal: si viniera", "pasó: cuando vino", "futuro: cuando venga"],
                      why="*käme*, con diéresis, es Konjunktiv II. «Cuando vino» es *als sie kam*, y «cuando venga», *wenn sie kommt*."),
                    q("Konjunktiv II de *finden* (Präteritum *fand*):", "fände", ["fände", "finde", "fanden"],
                      why="Del Präteritum *fand*: diéresis y *-e*, *fände*. *fanden* es solo el pasado de varios."),
                    q("Konjunktiv II de *bleiben* (Präteritum *blieb*):", "bliebe", ["bliebe", "blieben", "bleibe"],
                      why="Del Präteritum *blieb* + *-e*: *bliebe*, sin diéresis porque la *i* no la lleva. *bleibe* es el presente."),
                ],
            },
        ],
    },
    "vocab": [
        ["die Schlagzeile", "el titular", "Die Schlagzeile stand auf allen Titelseiten."],
        ["die Meldung", "la noticia breve, el parte", "Laut einer Meldung der Polizei gab es keine Verletzten."],
        ["die Pressekonferenz", "la conferencia de prensa", "Die Ministerin gab gestern eine Pressekonferenz."],
        ["der Sprecher", "el vocero, el portavoz", "Der Sprecher sagte, die Firma habe keine Fehler gemacht."],
        ["die Nachrichtenagentur", "la agencia de noticias", "Die Nachrichtenagentur meldete einen Unfall auf der Autobahn."],
        ["die Quelle", "la fuente", "Ein guter Journalist prüft seine Quellen."],
        ["das Zitat", "la cita", "Das Zitat stammt aus einem Interview von 2019."],
        ["zitieren", "citar", "Die Zeitung zitiert einen Experten."],
        ["die Aussage", "la declaración", "Der Zeuge hat seine Aussage geändert."],
        ["der Zeuge", "el testigo", "Der Zeuge sagte, er habe nichts gesehen."],
        ["behaupten", "afirmar, sostener", "Er behauptet, er sei unschuldig."],
        ["betonen", "subrayar, recalcar", "Die Ministerin betonte, die Lage sei ernst."],
        ["bestätigen", "confirmar", "Die Polizei hat die Meldung bestätigt."],
        ["dementieren", "desmentir", "Die Regierung dementierte den Bericht."],
        ["mitteilen", "comunicar, informar", "Die Firma teilte mit, sie werde 200 Stellen streichen."],
        ["die Pressefreiheit", "la libertad de prensa", "Die Pressefreiheit ist ein Grundrecht."],
    ],
    "items": [
        # parte 0 — el Konjunktiv I
        ch(0, "Elegí el Konjunktiv I.", "Er sagt, er ___ morgen. (kommen)", "komme", ["komme", "kommt", "käme"], "Raíz *komm-* + *-e*."),
        ch(0, "Elegí el Konjunktiv I.", "Sie sagt, sie ___ keine Zeit. (haben)", "habe", ["habe", "hat", "hatte"], "*sie habe*: distinto de *sie hat*, así que sirve."),
        ch(0, "Elegí el Konjunktiv I.", "Er sagt, er ___ krank.", "sei", ["sei", "ist", "wäre"], "*sein* → *er sei*."),
        ch(0, "Elegí el Konjunktiv I.", "Sie erklärt, sie ___ nach Wien. (fahren)", "fahre", ["fahre", "fährt", "fähre"], "Sin cambio vocálico: *sie fahre*."),
        ch(0, "Elegí el Konjunktiv I.", "Der Minister sagt, er ___ dazu nichts sagen. (können)", "könne", ["könne", "kann", "konnte"], "Modal sin irregularidad: *er könne*."),
        ch(0, "Elegí el Konjunktiv I.", "Die Kunden sagen, sie ___ zufrieden.", "seien", ["seien", "sind", "sei"], "Plural de *sein*: *sie seien*."),
        ch(0, "Elegí el Konjunktiv I.", "Sie sagt, sie ___ davon nichts. (wissen)", "wisse", ["wisse", "weiß", "wüsste"], "Raíz del infinitivo *wiss-* + *-e*."),
        cz(0, "Escribí el Konjunktiv I de *haben*.", "Der Zeuge sagt, er ___ Angst.", "habe", note="*er habe*."),
        cz(0, "Escribí el Konjunktiv I de *sein*.", "Die Sprecherin sagt, die Lage ___ ernst.", "sei", note="*die Lage* = *sie* → *sei*."),
        cz(0, "Escribí el Konjunktiv I de *müssen*.", "Er sagt, er ___ heute länger arbeiten.", "müsse", note="Sin diéresis que cambie: raíz *müss-* + *-e*."),
        cz(0, "Escribí el Konjunktiv I de *sprechen*.", "Sie sagt, ihr Sohn ___ drei Sprachen.", "spreche", note="Sin cambio *e → i*: *er spreche*."),
        cz(0, "Escribí el Konjunktiv I de *wollen*.", "Der Trainer sagt, er ___ den Verein verlassen.", "wolle", note="*er wolle*, no *will*."),
        cz(0, "Escribí el Konjunktiv I de *sein*.", "Die Politiker sagen, sie ___ optimistisch.", "seien", note="*sie seien*."),
        tr(0, "Dice que está enfermo. (con Konjunktiv I)", "Er sagt, er sei krank.", _nc("Er sagt, er sei krank.", "Er sagt, dass er krank sei.", "Sie sagt, sie sei krank.", "Sie sagt, dass sie krank sei."), "Konjunktiv I de *sein*: *sei*."),
        tr(0, "Ella dice que no tiene tiempo. (con Konjunktiv I)", "Sie sagt, sie habe keine Zeit.", _nc("Sie sagt, sie habe keine Zeit.", "Sie sagt, dass sie keine Zeit habe."), "*sie habe*; con *dass*, verbo al final."),
        ty(0, "Escribí el Konjunktiv I (3.ª persona singular).", "nehmen → er ___", "nehme", ["nehme", "er nehme"], "Raíz del infinitivo + *-e*, sin cambio vocálico."),
        # parte 1 — reemplazos y tiempos
        ch(1, "Elegí la forma del discurso indirecto.", "Die Nachbarn sagen, sie ___ nichts gehört.", "hätten", ["hätten", "haben", "habe"], "*sie haben* = indicativo: va el Konjunktiv II *hätten*."),
        ch(1, "Elegí la forma del discurso indirecto.", "Die Gäste sagen, sie ___ später. (kommen)", "kämen", ["kämen", "kommen", "komme"], "*sie kommen* no se distingue: Konjunktiv II *kämen*."),
        ch(1, "Elegí el pasado indirecto.", "„Ich war in Berlin.“ → Er sagt, er ___ in Berlin gewesen.", "sei", ["sei", "habe", "war"], "*sein* hace Perfekt con *sein*: *er sei gewesen*."),
        ch(1, "Elegí el pasado indirecto.", "„Ich habe nichts gesehen.“ → Der Zeuge sagt, er ___ nichts gesehen.", "habe", ["habe", "ist", "sei"], "*er habe* se distingue del indicativo: no hace falta el II."),
        ch(1, "Elegí el futuro indirecto.", "„Wir werden die Steuern senken.“ → Die Regierung sagt, sie ___ die Steuern senken.", "werde", ["werde", "wird", "werden"], "*die Regierung* = *sie* singular → *werde*."),
        ch(1, "Elegí la forma en Konjunktiv.", "„Warten Sie hier!“ → Er sagte, ich ___ hier warten.", "solle", ["solle", "soll", "sollen"], "Orden → *sollen* en Konjunktiv I: *ich solle*."),
        ch(1, "Elegí la forma que se reconoce como Konjunktiv.", "Die Arbeiter erklärten, sie ___ morgen streiken.", "würden", ["würden", "werden", "wurden"], "*sie werden* no se distingue: *würden* + infinitivo."),
        cz(1, "Escribí el auxiliar (Konjunktiv).", "„Wir hatten Glück.“ → Sie sagen, sie ___ Glück gehabt.", "hätten", note="*sie haben* = indicativo → *hätten*."),
        cz(1, "Escribí el auxiliar (Konjunktiv I).", "„Ich fuhr zu schnell.“ → Der Fahrer gibt zu, er ___ zu schnell gefahren.", "sei", note="*fahren* hace Perfekt con *sein*."),
        cz(1, "Escribí el participio.", "„Ich war krank.“ → Sie sagt, sie sei krank ___.", "gewesen", note="Pasado indirecto: *sei* + *gewesen*."),
        cz(1, "Escribí el Konjunktiv de *können*.", "Die Kollegen sagen, sie ___ nicht kommen.", "könnten", note="*sie können* = indicativo → Konjunktiv II *könnten*."),
        cz(1, "Escribí el Konjunktiv I de *werden*.", "„Ich rufe morgen an.“ → Sie sagt, sie ___ morgen anrufen.", "werde", note="Futuro indirecto: *werde* + infinitivo."),
        cz(1, "Escribí el Konjunktiv I de *sollen*.", "„Ruf mich an!“ → Sie sagte, ich ___ sie anrufen.", "solle", note="Imperativo → *sollen*."),
        tr(1, "Dijo que no había visto nada.", "Er sagte, er habe nichts gesehen.", _nc("Er sagte, er habe nichts gesehen.", "Er sagte, dass er nichts gesehen habe.", "Sie sagte, sie habe nichts gesehen.", "Sie sagte, dass sie nichts gesehen habe.", "Er hat gesagt, er habe nichts gesehen.", "Sie hat gesagt, sie habe nichts gesehen.", "Er sagte, er hätte nichts gesehen.", "Er sagte, dass er nichts gesehen hätte.", "Sie sagte, sie hätte nichts gesehen.", "Sie sagte, dass sie nichts gesehen hätte.") + ["Er hat gesagt, dass er nichts gesehen hat.", "Sie hat gesagt, dass sie nichts gesehen hat.", "Er sagte, dass er nichts gesehen hatte.", "Sie sagte, dass sie nichts gesehen hatte."], "Un solo pasado: *habe* + participio. *hätte* también se usa, sobre todo hablando; en la prensa se prefiere *habe*."),
        tr(1, "Dicen que no tienen tiempo. (con Konjunktiv)", "Sie sagen, sie hätten keine Zeit.", _nc("Sie sagen, sie hätten keine Zeit.", "Sie sagen, dass sie keine Zeit hätten."), "*sie haben* = indicativo → *hätten*."),
        ty(1, "Pasá a discurso indirecto (empezá con *Er sagt, er*).", "„Ich bin nach Hause gegangen.“", "Er sagt, er sei nach Hause gegangen.", _nc("Er sagt, er sei nach Hause gegangen.", "Er sagt, dass er nach Hause gegangen sei."), "*gehen* → *sein*: *er sei gegangen*."),
        # parte 2 — contar lo que dijo otro
        ch(2, "Elegí el orden correcto.", "(Dice que tiene tiempo.)", "Er sagt, dass er Zeit habe.", ["Er sagt, dass er Zeit habe.", "Er sagt, dass er habe Zeit.", "Er sagt, er Zeit habe."], "Con *dass*, verbo al final; sin *dass*, en 2.º lugar."),
        ch(2, "Elegí el posesivo.", "„Mein Auto ist kaputt.“ → Sie sagt, ___ Auto sei kaputt.", "ihr", ["ihr", "mein", "sein"], "Lo dice ella: *mein* → *ihr*."),
        ch(2, "Elegí la pregunta indirecta.", "„Hat er Zeit?“ → Sie fragte, …", "… ob er Zeit habe.", ["… ob er Zeit habe.", "… ob hat er Zeit.", "… dass er Zeit habe."], "Pregunta de sí o no → *ob* + verbo al final."),
        ch(2, "Elegí la pregunta indirecta.", "„Wo wohnt sie?“ → Er fragte, …", "… wo sie wohne.", ["… wo sie wohne.", "… wo wohne sie.", "… ob sie wohne."], "Palabra W- + verbo al final, en Konjunktiv I."),
        ch(2, "¿Qué significa?", "Die Regierung dementierte den Bericht.", "El gobierno desmintió el informe.", ["El gobierno desmintió el informe.", "El gobierno confirmó el informe.", "El gobierno presentó el informe."], "*dementieren* = desmentir; *bestätigen* = confirmar."),
        ch(2, "¿Qué expresa el Konjunktiv I en la prensa?", "Der Sprecher sagte, die Firma habe keine Fehler gemacht.", "que el periodista cita, sin afirmarlo él", ["que el periodista cita, sin afirmarlo él", "que el periodista cree que es mentira", "que eso es algo irreal, que no ocurrió"], "Es distancia neutra, no duda ni irrealidad."),
        ch(2, "¿Qué es lo más natural en una charla?", "(Me dijo que estaba enfermo.)", "Er hat gesagt, dass er krank ist.", ["Er hat gesagt, dass er krank ist.", "Er hat gesagt, dass er ist krank.", "Er hat gesagt, er krank sei."], "Hablando, el indicativo es lo normal."),
        cz(2, "Escribí la palabra que falta.", "„Kommst du mit?“ → Sie fragte, ___ ich mitkomme.", "ob", note="Pregunta de sí o no → *ob*."),
        cz(2, "Escribí el Konjunktiv I de *sein*.", "„Warum ist der Zug zu spät?“ → Ein Reisender fragte, warum der Zug zu spät ___.", "sei", note="W- + verbo al final: *sei*."),
        cz(2, "Escribí el Konjunktiv I de *arbeiten*.", "„Wo arbeitet er?“ → Ich fragte, wo er ___.", "arbeite", note="*er arbeite*: raíz + *-e*."),
        cz(2, "Escribí el verbo (confirmar, Präteritum).", "Die Polizei ___ die Meldung: Es habe keine Verletzten gegeben.", "bestätigte", note="*bestätigen* = confirmar; regular: *bestätigte*."),
        cz(2, "Escribí la expresión de tiempo.", "„Ich komme morgen.“ (dicho la semana pasada) → Sie sagte, sie komme am ___ Tag.", "nächsten", ["nächsten", "folgenden", "darauffolgenden"], note="*morgen* → *am nächsten Tag*."),
        tr(2, "Ella preguntó si él tenía tiempo.", "Sie fragte, ob er Zeit habe.", _nc("Sie fragte, ob er Zeit habe.", "Sie fragte, ob er Zeit hätte.", "Sie hat gefragt, ob er Zeit habe.", "Sie hat gefragt, ob er Zeit hat.", "Sie fragte, ob er Zeit hat."), "*ob* + verbo al final; en la prensa, *habe*."),
        tr(2, "El médico me dijo que durmiera más.", "Der Arzt sagte, ich solle mehr schlafen.", _nc("Der Arzt sagte, ich solle mehr schlafen.", "Der Arzt sagte, dass ich mehr schlafen solle.", "Der Arzt hat gesagt, ich solle mehr schlafen.", "Der Arzt sagte, ich sollte mehr schlafen.", "Die Ärztin sagte, ich solle mehr schlafen.", "Die Ärztin hat gesagt, ich solle mehr schlafen.", "Die Ärztin sagte, ich sollte mehr schlafen.", "Der Arzt sagte mir, ich solle mehr schlafen.", "Der Arzt sagte mir, ich sollte mehr schlafen.", "Der Arzt hat mir gesagt, ich solle mehr schlafen.", "Der Arzt sagte mir, dass ich mehr schlafen solle.", "Die Ärztin sagte mir, ich solle mehr schlafen.", "Die Ärztin sagte mir, ich sollte mehr schlafen.", "Die Ärztin hat mir gesagt, ich solle mehr schlafen.", "Die Ärztin sagte mir, dass ich mehr schlafen solle.") + ["Der Arzt hat mir gesagt, dass ich mehr schlafen soll.", "Der Arzt hat mir gesagt, ich soll mehr schlafen.", "Der Arzt hat gesagt, dass ich mehr schlafen soll.", "Der Arzt hat gesagt, ich soll mehr schlafen."], "Pedido indirecto → *sollen*."),
        ty(2, "Escribí en alemán, con artículo.", "«el titular (de un diario)»", "die Schlagzeile", note="*die Schlagzeile*: *die Zeile* = la línea. " + MAY),
        li(2, "Pressekonferenz", ["Pressekonferenz", "Pressefreiheit", "Pressemeldung"], "*die Pressekonferenz* = la conferencia de prensa."),
        ch(2, "Elegí el pronombre.", "„Ich kann ___ das nicht leisten“, sagte er.", "mir", ["mir", "mich", "sich"], "*sich etwas leisten*: hay otro objeto (*das*), así que dativo: *mir*. En estilo indirecto quedaría *er könne sich das nicht leisten*."),
        ch(2, "Elegí el pronombre.", "„Stell ___ vor, wir haben gewonnen!“, rief sie.", "dir", ["dir", "dich", "sich"], "*sich etwas vorstellen* = imaginarse: dativo, *Stell dir vor!* (*Stell dich vor!* sería «¡presentate!»)."),
        ty(2, "Pasá al estilo indirecto (Konjunktiv I), empezando con *Sie sagte, sie…*", "„Ich wünsche mir mehr Zeit für meine Familie.“", "Sie sagte, sie wünsche sich mehr Zeit für ihre Familie.", ["Sie sagte, sie wünsche sich mehr Zeit für ihre Familie.", "Sie sagte, dass sie sich mehr Zeit für ihre Familie wünsche."], "*ich wünsche mir* → *sie wünsche sich*: el reflexivo cambia de persona (*mir* → *sich*) y el posesivo también (*meine* → *ihre*)."),
        # parte 1 — leer el Konjunktiv II de los irregulares
        ch(1, "¿Pasó o es irreal?", "Wenn er heute käme, könnten wir zusammen essen.", "irreal: si viniera hoy", ["irreal: si viniera hoy", "pasó: cuando vino hoy", "es una cita: dice que viene hoy"], "*käme* (con diéresis y *-e*) es Konjunktiv II: irreal. El Präteritum sería *kam*."),
        ch(1, "¿Pasó o es irreal?", "Als sie nach Hause kam, schlief das Kind schon.", "pasó: cuando llegó", ["pasó: cuando llegó", "irreal: si llegara", "es una cita: dice que llegó"], "*kam*, sin diéresis ni *-e*: Präteritum. Con *als* se cuenta algo que pasó una vez."),
        ch(1, "Elegí el Konjunktiv II.", "(Si yo supiera la respuesta, te la diría.) Wenn ich die Antwort ___, würde ich sie dir sagen.", "wüsste", ["wüsste", "wusste", "weiß"], "*wusste* + diéresis + *-e* = *wüsste*. *wusste* sería «sabía» (pasado real)."),
        ch(1, "Elegí el Konjunktiv II.", "(Ojalá se quedara más tiempo.) Wenn sie doch länger ___!", "bliebe", ["bliebe", "blieb", "bleibt"], "*blieb* + *-e* = *bliebe* (no hay *a, o, u*, así que no lleva diéresis). Hablando: *Wenn sie doch länger bleiben würde!*"),
        ch(1, "¿Qué significa?", "Ohne die Hilfe der Nachbarn läge das Haus heute in Trümmern.", "Sin la ayuda de los vecinos, hoy la casa estaría en ruinas.", ["Sin la ayuda de los vecinos, hoy la casa estaría en ruinas.", "Sin la ayuda de los vecinos, la casa quedó en ruinas.", "Sin la ayuda de los vecinos, la casa está en ruinas."], "*läge* (de *lag*) es Konjunktiv II: algo irreal. El Präteritum sería *lag*."),
        ch(1, "Elegí la forma que se usa hablando.", "(Si fuera a la fiesta, la vería.) Wenn ich zur Party ___, würde ich sie sehen.", "gehen würde", ["gehen würde", "ging", "gehe"], "En la charla, *würde* + infinitivo; *Wenn ich zur Party ginge* también es correcto, pero suena escrito. *ging* es Präteritum (fui) y *gehe* es Konjunktiv I, que no sirve para lo irreal."),
        cz(1, "Escribí el Konjunktiv II de *finden* (Präteritum *fand*).", "Ich ___ es gut, wenn wir früher anfangen würden.", "fände", note="*fand* + diéresis + *-e* = *fände*. *Ich fände es gut* (me parecería bien) es muy común, también hablando."),
        cz(1, "Escribí el Konjunktiv II de *kommen* (reemplazo del Konjunktiv I).", "Die Veranstalter sagten, es ___ mehr als 5000 Besucher.", "kämen", note="*sie kommen* en Konjunktiv I es igual al indicativo → Konjunktiv II *kämen* (de *kamen*). También se podría *es würden … kommen*, con *kommen* al final."),
        # parte 2 — repaso de la pasiva en pasado (semana 31) en noticias
        cz(2, "Escribí la palabra que falta (pasiva en pasado).", "Laut Polizei sei niemand verletzt ___.", "worden", note="Pasiva en pasado + Konjunktiv I: *sei … verletzt worden*. Con otro participio, *worden* va sin *ge-*."),
        cz(2, "Escribí el auxiliar en Konjunktiv I.", "Der Sprecher sagte, die Fabrik ___ bereits geschlossen worden.", "sei", note="*Die Fabrik ist geschlossen worden* → indirecto *die Fabrik sei geschlossen worden*. La pasiva hace el pasado con *sein*."),
        # encontrá el error, dictado y repaso (semanas 14 a 30)
        fx(0, "Sie sagte, sie seie sehr müde.", "seie", "sei", "conjugación", "*sein* es el único irregular del Konjunktiv I: *ich sei, er sei*, sin la *-e* final. La *-e* se cuela por *habe, komme*."),
        fx(1, "Er sagte, er habe gestern früh nach Hause gegangen.", "habe", "sei", "auxiliar", "En el discurso indirecto el auxiliar del Perfekt no cambia, solo pasa al Konjunktiv I. *gehen* va con *sein* → *er sei … gegangen*."),
        fx(2, "Sie fragte mich, wenn ich morgen Zeit habe.", "wenn", "ob", "conector", "La pregunta indirecta de sí o no va con *ob*. El castellano usa «si» para las dos cosas; el alemán separa: *wenn* (condición) y *ob* (pregunta)."),
        di(2, "Der Zeuge sagte, er habe einen blauen Wagen gesehen.", ["Der Zeuge sagte er habe einen blauen Wagen gesehen."], "*einen blauen Wagen*: masculino en acusativo, -en en el artículo y en el adjetivo. *habe*: Konjunktiv I."),
        di(1, "Laut der Meldung sei der Minister mit dem Auto gekommen.", note="*laut der Meldung*: femenino, con -er. *mit dem Auto*, con -em. *sei … gekommen*: pasado con *sein*."),
        ty(2, "Contá en dos oraciones, con Konjunktiv I, lo que dijo el vocero.", "(el vocero: «La empresa no tiene problemas. El jefe vuelve el lunes.»)", "Der Sprecher sagte, die Firma habe keine Probleme. Der Chef komme am Montag zurück.", _mix(["Der Sprecher sagte, die Firma habe keine Probleme.", "Der Sprecher sagte, das Unternehmen habe keine Probleme.", "Der Sprecher sagte, dass die Firma keine Probleme habe.", "Der Sprecher sagte, dass das Unternehmen keine Probleme habe.", "Der Sprecher erklärte, die Firma habe keine Probleme.", "Der Sprecher betonte, die Firma habe keine Probleme."], ["Der Chef komme am Montag zurück.", "Der Chef kehre am Montag zurück.", "Er sagte auch, der Chef komme am Montag zurück.", "Am Montag komme der Chef zurück."]), "Konjunktiv I = raíz + *-e*: *habe*, *komme*. La segunda oración puede ir sola: el Konjunktiv ya marca que sigue hablando el vocero."),
        cz(2, "Escribí *als* o *wenn*.", "Immer ___ der Minister eine Pressekonferenz gab, kamen viele Journalisten.", "wenn", note="Repaso de la semana 21: algo que se repetía en el pasado («cada vez que») → *wenn*, aunque sea pasado. *als* es para una sola vez."),
        cz(2, "Escribí el artículo definido (el, la, los).", "Der Sprecher stand vor ___ Rathaus. (das Rathaus)", "dem", note="Repaso de la semana 14: dónde estaba, sin movimiento → *vor* + dativo: *vor dem Rathaus*."),
        tr(2, "Si hubiera leído la noticia, te habría llamado.", "Wenn ich die Meldung gelesen hätte, hätte ich dich angerufen.", _mix(["Wenn ich die Meldung gelesen hätte, hätte ich dich angerufen.", "Wenn ich die Nachricht gelesen hätte, hätte ich dich angerufen.", "Hätte ich die Meldung gelesen, hätte ich dich angerufen.", "Hätte ich die Nachricht gelesen, hätte ich dich angerufen."]), "Repaso de la semana 30: irreal del pasado → *hätte* + participio en las dos partes. El «habría» castellano no es *würde*: *hätte ich dich angerufen*."),
        cz(2, "Escribí *nachdem* o *bevor*.", "___ die Zeitung die Meldung gedruckt hatte, dementierte der Minister alles.", "Nachdem", note="Repaso de la semana 28: primero se imprimió (Plusquamperfekt, *hatte*) y después vino lo otro → *nachdem*."),
    ],
}
