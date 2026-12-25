# -*- coding: utf-8 -*-
"""Semana 40 — Das lässt sich machen (B2): alternativas a la pasiva (sich lassen, -bar, sein + zu, es gilt zu, man)."""
from base import q, bl, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401

WEEK = {
    "week": 40,
    "title": "Das lässt sich machen",
    "level": "B2",
    "focus": "La pasiva con *können* o *müssen* es pesada; el alemán tiene cinco atajos para decir «se puede» y «se debe» sin *werden*.",
    "fare": "Entender reglamentos, condiciones de compra y avisos oficiales, y reclamar tus derechos como consumidor con el registro justo.",
    "tema": "Alternativas a la pasiva: sich lassen + infinitivo, adjetivos en -bar / -lich, sein + zu + infinitivo, es gilt zu, haben + zu, man; consumo y derechos",
    "keys": [
        "*Das lässt sich reparieren* = se puede reparar (= *kann repariert werden*).",
        "*-bar* = se puede: *reparierbar, waschbar, kündbar*.",
        "*sein + zu* = se puede **o** se debe: *Die Rechnung ist sofort zu bezahlen* (se debe).",
        "Con verbos separables, el *zu* va en el medio: *zurückzuschicken, auszufüllen*.",
        "*Es gilt, … zu* = hay que, se trata de; *haben + zu* = tener que (formal).",
        "*man* + activa es lo más simple: acusativo *einen*, dativo *einem*, posesivo *sein*.",
    ],
    "lesson": {
        "intro": "Compraste un lavarropas, se rompió y la letra chica dice: *Die Ware ist innerhalb von 14 Tagen zurückzuschicken*. Esta semana aprendés a leer (y a escribir) ese alemán de normas y contratos, que dice «se puede» y «se debe» sin usar la pasiva.",
        "parts": [
            {"h": "Se puede: sich lassen y -bar", "blocks": [0, 1, 2]},
            {"h": "Se puede o se debe: sein + zu, es gilt zu", "blocks": [3, 4]},
            {"h": "man y cómo elegir", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Cinco maneras de decir lo mismo",
                "r": "Ya sabés armar la pasiva con modal: *Das Gerät kann repariert werden*. Es correcta, pero larga. En la lengua escrita (y también en la hablada) hay **alternativas** con el mismo sentido. Las que expresan **posibilidad** son estas:",
                "table": {"head": ["Forma", "Ejemplo"], "rows": [
                    ["pasiva + können", "Das Gerät kann repariert werden."],
                    ["sich lassen + infinitivo", "Das Gerät lässt sich reparieren."],
                    ["adjetivo en -bar", "Das Gerät ist reparierbar."],
                    ["sein + zu + infinitivo", "Das Gerät ist (noch) zu reparieren."],
                    ["man + activa", "Man kann das Gerät reparieren."],
                ]},
                "ex": [
                    ["Der Akku *lässt sich* leicht *wechseln*.", "La batería se cambia fácilmente."],
                    ["Der Akku ist *austauschbar*.", "La batería es reemplazable."],
                ],
                "warn": "En castellano todo esto se resuelve con «se»: «se puede reparar», «se repara». El alemán no tiene **una** palabra que haga todo lo del «se»: según el caso va *man*, la pasiva o una de estas formas. Nunca traduzcas «se puede» como «sich kann».",
                "tip": "Si una oración tuya tiene *kann … werden*, probá reemplazarla por *lässt sich*: suele sonar más natural.",
                "q": [
                    q("*Das Gerät ist reparierbar* =", "Das Gerät kann repariert werden.", ["Das Gerät kann repariert werden.", "Das Gerät muss repariert werden.", "Das Gerät wurde repariert."],
                      why="*-bar* es «se puede»: *kann repariert werden*. *muss* diría que hay que arreglarlo."),
                    q("«Se puede reparar» no es…", "Es kann sich reparieren.", ["Es kann sich reparieren.", "Es lässt sich reparieren.", "Man kann es reparieren."],
                      why="*sich lassen*, *man kann* y *-bar* dicen «se puede». *kann sich reparieren* sería que se arregla solo."),
                ],
            },
            {
                "h": "sich lassen + infinitivo",
                "r": "*sich lassen* + infinitivo = **se puede** (= *können* + pasiva). El objeto de la acción es el sujeto de la oración, *lassen* se conjuga y el infinitivo va al final. En negación significa «no se puede»: *Das Fenster lässt sich nicht öffnen*.",
                "table": {"head": ["Tiempo", "Ejemplo"], "rows": [
                    ["Präsens", "Das Problem lässt sich lösen."],
                    ["Präteritum", "Das Problem ließ sich lösen."],
                    ["Perfekt", "Das Problem hat sich lösen lassen."],
                    ["Futur I", "Das Problem wird sich lösen lassen."],
                ]},
                "ex": [
                    ["Der Vertrag *lässt sich* jederzeit *kündigen*.", "El contrato se puede rescindir en cualquier momento."],
                    ["Die Tür *ließ sich* nicht *schließen*.", "La puerta no cerraba / no se podía cerrar."],
                    ["Der Drucker *hat sich* nicht *reparieren lassen*.", "No se pudo reparar la impresora."],
                    ["Das *lässt sich machen*.", "Eso se puede hacer / dale, se puede."],
                ],
                "warn": "Sin *sich*, *lassen* es «hacer que otro haga»: *Ich lasse das Handy reparieren* = mando a arreglar el celular. Con *sich* y una cosa como sujeto, es posibilidad: *Das Handy lässt sich reparieren* = el celular se puede arreglar.",
                "more": ["En el Perfekt, *lassen* va en infinitivo, como los modales: *hat sich nicht öffnen lassen* (nunca «gelassen» con otro verbo)."],
                "q": [
                    q("Completá: *Der Fehler ___ sich leicht beheben.*", "lässt", ["lässt", "lassen", "ist"],
                      why="El sujeto es *der Fehler*, uno: *lässt sich beheben*. *ist* pediría *zu*: *ist zu beheben*."),
                    q("*Ich lasse das Auto reparieren* significa…", "mando a arreglar el auto", ["mando a arreglar el auto", "el auto se puede arreglar", "dejo de arreglar el auto"],
                      why="Sin *sich*, con una persona de sujeto, es encargarlo. «Se puede arreglar» es *Das Auto lässt sich reparieren*."),
                ],
            },
            {
                "h": "-bar (y a veces -lich)",
                "r": "Ya viste el sufijo *-bar*: sobre la raíz de un verbo con objeto directo significa **«que se puede»**. Es la forma más corta y aparece en etiquetas, contratos y manuales. Con *un-* da la imposibilidad: *unbezahlbar* (impagable). Algunos verbos usan *-lich* con el mismo sentido: *erhältlich, verständlich, unvermeidlich*.",
                "table": {"head": ["Verbo", "Adjetivo", "Castellano"], "rows": [
                    ["waschen", "waschbar", "lavable"],
                    ["kündigen", "kündbar", "rescindible"],
                    ["recyceln", "recycelbar", "reciclable"],
                    ["erreichen", "erreichbar", "ubicable, localizable"],
                    ["bezahlen", "unbezahlbar", "impagable"],
                    ["erhalten", "erhältlich", "disponible (a la venta)"],
                ]},
                "ex": [
                    ["Die Verpackung ist zu 100 % *recycelbar*.", "El envase es 100 % reciclable."],
                    ["Der Kundenservice ist rund um die Uhr *erreichbar*.", "Atención al cliente está disponible las 24 horas."],
                    ["Das Produkt ist nur online *erhältlich*.", "El producto solo se consigue online."],
                ],
                "warn": "*-bar* solo funciona con verbos que tienen objeto directo: «schlafbar» o «gehbar» no existen (salvo *begehbar*, con *be-*: transitable).",
                "q": [
                    q("«La campera se puede lavar»: *Die Jacke ist ___.*", "waschbar", ["waschbar", "gewaschen", "waschbare"],
                      why="*-bar* es «que se puede»: *waschbar*. *gewaschen* es «lavada». Y después de *ist* no lleva terminación."),
                    q("«Los alquileres en Múnich no se pueden pagar»: *Die Mieten in München sind ___.*", "unbezahlbar", ["unbezahlbar", "unbezahlt", "bezahlbar"],
                      why="*un-* + *-bar*: que no se puede pagar. *unbezahlt* es que todavía no se pagó."),
                ],
            },
            {
                "h": "sein + zu + infinitivo",
                "r": "*sein* + *zu* + infinitivo equivale a una pasiva con **können** o con **müssen**: el contexto decide. En normas, avisos y contratos casi siempre es **obligación**; con *leicht, kaum, nicht* suele ser **posibilidad**.",
                "table": {"head": ["sein + zu", "Equivale a"], "rows": [
                    ["Die Rechnung ist sofort zu bezahlen.", "… muss sofort bezahlt werden."],
                    ["Das Formular ist vollständig auszufüllen.", "… muss vollständig ausgefüllt werden."],
                    ["Der Fehler ist leicht zu finden.", "… kann leicht gefunden werden."],
                    ["Das ist nicht zu glauben.", "Das kann man nicht glauben."],
                ]},
                "ex": [
                    ["Die Ware *ist* innerhalb von 14 Tagen *zurückzuschicken*.", "La mercadería debe devolverse dentro de los 14 días."],
                    ["Der Kassenbon *ist aufzubewahren*.", "Hay que conservar el ticket."],
                    ["Der Lärm *ist* kaum *zu ertragen*.", "El ruido es casi insoportable."],
                ],
                "warn": "Con verbos separables, *zu* va entre el prefijo y el verbo, todo junto: *zurückzuschicken, auszufüllen, einzureichen*. Nunca «zu zurückschicken».",
                "tip": "Pensá en nuestro «a + infinitivo» de los papeles: «total a pagar», «asuntos a tratar». *Der zu zahlende Betrag* es exactamente eso.",
                "q": [
                    q("*Die Rechnung ist bis Freitag zu bezahlen* =", "La factura debe pagarse hasta el viernes.", ["La factura debe pagarse hasta el viernes.", "La factura fue pagada el viernes.", "La factura se pagará el viernes."],
                      why="*ist … zu bezahlen* es una obligación que falta cumplir. Ya pagada sería *ist bezahlt*."),
                    q("Completá: *Das Formular ist bis Montag ___.* (abgeben)", "abzugeben", ["abzugeben", "zu abgeben", "abgeben"],
                      why="En un separable el *zu* va en el medio: *ab-zu-geben*."),
                ],
            },
            {
                "h": "es gilt zu, es bleibt zu, haben + zu",
                "r": "Otras construcciones con *zu* del registro escrito: **es gilt, … zu** = «hay que», «se trata de» (algo importante); **es bleibt abzuwarten** = «queda por ver». Y **haben + zu** + infinitivo = **tener que**, pero con sujeto activo y tono de orden formal: *Sie haben die Gebühr zu zahlen*.",
                "ex": [
                    ["*Es gilt*, die Rechte der Verbraucher *zu schützen*.", "Se trata de proteger los derechos de los consumidores."],
                    ["Jetzt *gilt es*, schnell eine Lösung *zu finden*.", "Ahora hay que encontrar rápido una solución."],
                    ["Ob das neue Gesetz hilft, *bleibt abzuwarten*.", "Queda por ver si la nueva ley ayuda."],
                    ["Mieter *haben* die Hausordnung *zu beachten*.", "Los inquilinos deben respetar el reglamento del edificio."],
                ],
                "warn": "*haben + zu* suena autoritario: *Sie haben pünktlich zu sein!* es una orden seca. En un mail amable, usá *müssen* o *bitte*.",
                "more": ["*sein + zu* y *haben + zu* vuelven en la semana 49, en la lengua académica: *Es ist davon auszugehen, dass …*"],
                "q": [
                    q("*Sie haben die Gebühr bis Montag zu zahlen* =", "Sie müssen die Gebühr bis Montag zahlen.", ["Sie müssen die Gebühr bis Montag zahlen.", "Sie haben die Gebühr bis Montag gezahlt.", "Sie können die Gebühr bis Montag zahlen."],
                      why="*haben + zu* es obligación, como «tener que». Ya pagado sería *haben … gezahlt*, sin *zu*."),
                    q("«Queda por ver»:", "Es bleibt abzuwarten.", ["Es bleibt abzuwarten.", "Es bleibt abwarten.", "Es bleibt zu abwarten."],
                      why="*abwarten* se separa: *abzuwarten*. *Es bleibt* + *zu* es «queda por»."),
                ],
            },
            {
                "h": "man: la alternativa de todos los días",
                "r": "*man* + verbo en activa es la forma más natural de la lengua hablada: *Man kann das Gerät reparieren*. *man* es siempre **3.ª persona singular** y se repite (no se reemplaza por *er*). En otros casos toma las formas de *ein*: acusativo **einen**, dativo **einem**; el posesivo es **sein**.",
                "table": {"head": ["Caso", "Forma", "Ejemplo"], "rows": [
                    ["nominativo", "man", "Hier darf man nicht rauchen."],
                    ["acusativo", "einen", "Das ärgert einen."],
                    ["dativo", "einem", "Das Geschäft muss einem das Geld erstatten."],
                    ["posesivo", "sein", "Man muss seinen Kassenbon aufbewahren."],
                ]},
                "ex": [
                    ["Wenn *man* etwas online kauft, hat *man* ein Widerrufsrecht.", "Si uno compra algo online, tiene derecho de arrepentimiento."],
                    ["Das sagt *einem* ja niemand.", "Eso no te lo dice nadie."],
                ],
                "warn": "*Wenn man einen Mangel findet, sollte er …* está mal: después de *man*, otra vez *man*. Y nuestro «uno» o el «vos» genérico («si comprás online, tenés derecho…») también se traducen con *man*.",
                "q": [
                    q("Completá: *Das Geschäft muss ___ das Geld erstatten.*", "einem", ["einem", "man", "einen"],
                      why="Al que le devuelven va en dativo, y *man* no tiene: se usa *einem*. *einen* es el acusativo."),
                    q("Completá: *Wenn man einen Mangel findet, sollte ___ ihn melden.*", "man", ["man", "er", "es"],
                      why="*man* se retoma con *man*. Con *er* parecería que habla de otra persona."),
                ],
            },
            {
                "h": "Qué forma elegir",
                "r": "Las alternativas no son del todo intercambiables. **man** y **sich lassen** sirven en cualquier registro. **-bar** es típico de etiquetas y descripciones. **sein + zu** y **haben + zu** son de normas, contratos y textos oficiales. Y algunos verbos admiten un reflexivo con sentido pasivo, sin modal: *Das Buch verkauft sich gut* (se vende bien).",
                "table": {"head": ["Situación", "Forma típica"], "rows": [
                    ["charla", "Man kann das umtauschen. / Das lässt sich machen."],
                    ["etiqueta, catálogo", "waschbar, recycelbar, kündbar"],
                    ["reglamento, contrato", "Der Ausweis ist vorzuzeigen."],
                    ["cartel", "Rauchen verboten. / Betreten nicht gestattet."],
                ]},
                "ex": [
                    ["Das neue Modell *verkauft sich* sehr gut.", "El modelo nuevo se vende muy bien."],
                    ["Das *versteht sich* von selbst.", "Eso se sobreentiende / es obvio."],
                    ["Der Ausweis *ist* am Eingang *vorzuzeigen*.", "El documento debe mostrarse en la entrada."],
                ],
                "warn": "*sein + zu* es ambiguo: *Das Gerät ist zu reparieren* puede ser «se puede reparar» o «hay que repararlo». Si querés ser claro, usá *lässt sich* (posibilidad) o *muss … werden* (obligación).",
                "q": [
                    q("¿Cuál **no** equivale a *Das Gerät kann repariert werden*?", "Das Gerät muss repariert werden.", ["Das Gerät muss repariert werden.", "Das Gerät lässt sich reparieren.", "Das Gerät ist reparierbar."],
                      why="*muss* es que hay que arreglarlo. *lässt sich* y *-bar* dicen, como *kann*, que se puede."),
                    q("*Das Buch verkauft sich gut* =", "El libro se vende bien.", ["El libro se vende bien.", "El libro tiene que venderse.", "El libro fue vendido."],
                      why="El sujeto es el libro y hay *sich*: es nuestro «se vende». No dice que haya que venderlo."),
                ],
            },
            {
             "h": "Etwas geschenkt bekommen: la pasiva del que recibe",
             "r": "El que **recibe** también puede ser el protagonista: ***bekommen*** + Partizip II al final. *Man schenkt **mir** ein Rad* → ***Ich** bekomme ein Rad geschenkt* (me regalan una bici). El que en la oración activa estaba en **dativo** pasa a ser el sujeto. Hablando se oye también *kriegen*.",
             "table": {
              "head": [
               "Activa",
               "Con bekommen",
               "Castellano"
              ],
              "rows": [
               [
                "Man schenkt mir ein Rad.",
                "Ich bekomme ein Rad geschenkt.",
                "Me regalan una bici."
               ],
               [
                "Man hat ihm den Weg erklärt.",
                "Er hat den Weg erklärt bekommen.",
                "Le explicaron el camino."
               ],
               [
                "Man schickt uns die Tickets.",
                "Wir bekommen die Tickets geschickt.",
                "Nos mandan las entradas."
               ],
               [
                "Man bezahlt ihr die Miete.",
                "Sie bekommt die Miete bezahlt.",
                "Le pagan el alquiler."
               ]
              ]
             },
             "ex": [
              [
               "Zum Geburtstag habe ich eine Uhr *geschenkt bekommen*.",
               "Para mi cumpleaños me regalaron un reloj."
              ],
              [
               "Sie *bekommt* die Miete vom Amt *bezahlt*.",
               "El alquiler se lo paga la oficina."
              ],
              [
               "Er hat alles genau *erklärt bekommen*.",
               "Le explicaron todo con detalle."
              ]
             ],
             "warn": "No es la pasiva de *werden*: ahí el protagonista es la cosa. ***Das Rad** wird mir geschenkt*, pero ***ich** bekomme das Rad geschenkt*. *Ich werde ein Rad geschenkt* no existe.",
             "tip": "Pensalo desde nuestro «**me lo** regalaron»: el «me» pasa a ser *ich*, y el «lo» sigue en acusativo.",
             "q": [
              {
               "prompt": "«Me regalaron un libro.»",
               "answer": "Ich habe ein Buch geschenkt bekommen.",
               "options": [
                "Ich habe ein Buch geschenkt bekommen.",
                "Ich bin ein Buch geschenkt worden.",
                "Ich habe ein Buch geschenkt."
               ],
               "why": "Recibís vos: *geschenkt bekommen*. La última dice que lo regalaste vos."
              },
              {
               "prompt": "«Al paciente le explican todo.»",
               "answer": "Der Patient bekommt alles erklärt.",
               "options": [
                "Der Patient bekommt alles erklärt.",
                "Der Patient wird alles erklärt.",
                "Dem Patienten bekommt alles erklärt."
               ],
               "why": "El que recibe es el sujeto, en nominativo: *der Patient bekommt*."
              }
             ]
            },
        ],
    },
    "vocab": [
        ["der Verbraucher", "el consumidor", "Der Verbraucher hat ein Recht auf Information."],
        ["die Gewährleistung", "la garantía legal", "Die Gewährleistung beträgt zwei Jahre."],
        ["der Umtausch", "el cambio (de un producto)", "Ein Umtausch ist nur mit Kassenbon möglich."],
        ["die Rücksendung", "la devolución (por envío)", "Die Rücksendung ist kostenlos."],
        ["der Widerruf", "la revocación, el arrepentimiento (de una compra)", "Der Widerruf muss innerhalb von 14 Tagen erfolgen."],
        ["erstatten", "reembolsar", "Das Geschäft hat mir den Kaufpreis erstattet."],
        ["der Mangel", "el defecto, la falla", "Das Gerät hat einen Mangel."],
        ["der Hersteller", "el fabricante", "Der Hersteller haftet für Schäden."],
        ["die Frist", "el plazo", "Die Frist endet am Freitag."],
        ["die Vorschrift", "la norma, el reglamento", "Das ist gegen die Vorschriften."],
        ["das Verbot", "la prohibición", "In Restaurants gilt ein Rauchverbot."],
        ["zulässig", "admisible, permitido (por ley)", "Diese Klausel ist nicht zulässig."],
        ["haften", "responder, ser responsable (por daños)", "Wer haftet für den Schaden?"],
        ["die Kündigungsfrist", "el plazo de preaviso (para rescindir)", "Die Kündigungsfrist beträgt drei Monate."],
        ["die Haltbarkeit", "la durabilidad; el vencimiento", "Achten Sie auf die Haltbarkeit der Lebensmittel."],
        ["das Kleingedruckte", "la letra chica", "Man sollte immer das Kleingedruckte lesen."],
    ],
    "items": [
        # parte 0 — sich lassen y -bar
        ch(0, "¿Qué oración dice lo mismo?", "Das Fenster kann nicht geöffnet werden.", "Das Fenster lässt sich nicht öffnen.", ["Das Fenster lässt sich nicht öffnen.", "Das Fenster lässt nicht öffnen.", "Das Fenster lässt sich nicht geöffnet."], "*sich lassen* + infinitivo = *können* + pasiva."),
        ch(0, "Elegí la forma.", "Der Fehler ___ sich leicht beheben.", "lässt", ["lässt", "lassen", "ist"], "Sujeto singular (*der Fehler*): *lässt*."),
        ch(0, "Elegí la forma.", "Der Drucker hat sich nicht reparieren ___.", "lassen", ["lassen", "gelassen", "lässt"], "Perfekt con otro infinitivo: *lassen* va en infinitivo."),
        ch(0, "Elegí el adjetivo.", "Das Gerät kann man reparieren. = Das Gerät ist ___.", "reparierbar", ["reparierbar", "repariert", "reparierbares"], "*-bar* = que se puede."),
        ch(0, "Elegí el adjetivo.", "Die Mieten kann niemand bezahlen. = Die Mieten sind ___.", "unbezahlbar", ["unbezahlbar", "unbezahlt", "bezahlbar"], "*un- … -bar* = que no se puede. *unbezahlt* = no pagado."),
        ch(0, "¿Qué significa?", "Ich lasse das Handy reparieren.", "Mando a arreglar el celular.", ["Mando a arreglar el celular.", "El celular se puede arreglar.", "Dejo de arreglar el celular."], "Sin *sich*, *lassen* = hacer que otro lo haga."),
        ch(0, "¿Qué significa?", "Das lässt sich machen.", "Eso se puede hacer.", ["Eso se puede hacer.", "Dejá que lo haga.", "Eso hay que hacerlo."], "*sich lassen* = posibilidad."),
        ch(0, "¿Qué significa?", "Die Uhr lässt sich nicht reparieren, also lasse ich sie auch nicht reparieren.", "El reloj no se puede arreglar, así que tampoco lo mando a arreglar.", ["El reloj no se puede arreglar, así que tampoco lo mando a arreglar.", "No dejo que arreglen el reloj, así que no se puede arreglar.", "El reloj no se deja arreglar, así que lo arreglo yo."], "Con *sich* y una cosa como sujeto: «se puede». Con una persona como sujeto y sin *sich*: «mandar a hacer» (semana 27)."),
        tr(0, "Mandé a arreglar la impresora, pero no se pudo arreglar.", "Ich habe den Drucker reparieren lassen, aber er hat sich nicht reparieren lassen.", ["Ich habe den Drucker reparieren lassen, aber er hat sich nicht reparieren lassen.", "Ich habe den Drucker reparieren lassen, aber er ließ sich nicht reparieren.", "Ich ließ den Drucker reparieren, aber er ließ sich nicht reparieren.", "Ich wollte den Drucker reparieren lassen, aber er ließ sich nicht reparieren.", "Ich wollte den Drucker reparieren lassen, aber er hat sich nicht reparieren lassen."], "Los dos *lassen* en Perfekt con doble infinitivo: *habe … reparieren lassen* (mandar a hacer) y *hat sich … reparieren lassen* (se pudo)."),
        cz(0, "Escribí la forma de *lassen*.", "Die Tür ___ sich nicht schließen.", "lässt", ["lässt", "laesst"], "*die Tür* = *sie* → *lässt*."),
        cz(0, "Escribí la forma de *lassen* en Präteritum.", "Gestern ___ sich das Problem schnell lösen.", "ließ", ["ließ", "liess"], "Präteritum de *lassen*: *ließ*."),
        cz(0, "Escribí el sufijo (se consigue en…).", "Das Produkt ist in allen Supermärkten erhält___.", "lich", note="*erhalten → erhältlich*: un *-lich* con sentido de *-bar*."),
        cz(0, "Escribí el sufijo (se puede reciclar).", "Die Verpackung ist recycel___.", "bar", note="*recycelbar* = reciclable."),
        cz(0, "Escribí el sufijo (se puede rescindir).", "Der Vertrag ist jederzeit künd___.", "bar", note="*kündbar* = rescindible."),
        ty(0, "Reescribí con *sich lassen*.", "Der Preis kann nicht geändert werden.", "Der Preis lässt sich nicht ändern.", note="*kann nicht … werden* → *lässt sich nicht* + infinitivo."),
        ty(0, "Reescribí con un adjetivo en *-bar*.", "Man kann den Kundenservice telefonisch erreichen.", "Der Kundenservice ist telefonisch erreichbar.", note="*erreichen → erreichbar*."),
        tr(0, "Eso se puede hacer.", "Das lässt sich machen.", ["Das lässt sich machen.", "Das ist machbar.", "Das kann man machen.", "Das kann gemacht werden.", "Das ist zu machen."], "*Das lässt sich machen*: la frase de la semana."),
        tr(0, "La batería no se puede cambiar.", "Der Akku lässt sich nicht wechseln.", ["Der Akku lässt sich nicht wechseln.", "Die Batterie lässt sich nicht wechseln.", "Der Akku lässt sich nicht austauschen.", "Die Batterie lässt sich nicht austauschen.", "Der Akku ist nicht austauschbar.", "Die Batterie ist nicht austauschbar.", "Man kann den Akku nicht wechseln.", "Man kann die Batterie nicht wechseln.", "Der Akku kann nicht gewechselt werden.", "Die Batterie kann nicht gewechselt werden."], "«No se puede» = *lässt sich nicht*, *ist nicht …bar* o *man kann nicht*."),
        # parte 1 — sein + zu, es gilt zu, haben + zu
        ch(1, "¿Qué significa?", "Die Rechnung ist bis Freitag zu bezahlen.", "La factura debe pagarse hasta el viernes.", ["La factura debe pagarse hasta el viernes.", "La factura se puede pagar el viernes.", "La factura fue pagada el viernes."], "En normas y facturas, *sein + zu* = obligación."),
        ch(1, "¿Qué significa?", "Der Fehler ist leicht zu finden.", "El error es fácil de encontrar.", ["El error es fácil de encontrar.", "El error tiene que encontrarse.", "El error fue encontrado."], "Con *leicht*, *sein + zu* = posibilidad."),
        ch(1, "Elegí la forma.", "Die Ware ist innerhalb von 14 Tagen ___.", "zurückzuschicken", ["zurückzuschicken", "zu zurückschicken", "zurückschicken"], "Separable: *zu* en el medio, todo junto."),
        ch(1, "¿Qué oración dice lo mismo?", "Das ist nicht zu glauben.", "Das kann man nicht glauben.", ["Das kann man nicht glauben.", "Das muss man nicht glauben.", "Das darf man nicht glauben."], "*nicht zu* + infinitivo = no se puede."),
        ch(1, "¿Qué significa?", "Jetzt gilt es, schnell eine Lösung zu finden.", "Ahora hay que encontrar rápido una solución.", ["Ahora hay que encontrar rápido una solución.", "Ahora lo que vale es una solución rápida.", "Ahora se encontró muy rápido una solución."], "*es gilt, … zu* = hay que, se trata de."),
        ch(1, "¿Qué oración dice lo mismo?", "Sie haben die Gebühr bis Montag zu zahlen.", "Sie müssen die Gebühr bis Montag zahlen.", ["Sie müssen die Gebühr bis Montag zahlen.", "Sie haben die Gebühr bis Montag gezahlt.", "Sie können die Gebühr bis Montag zahlen."], "*haben + zu* = tener que (formal)."),
        cz(1, "Escribí la partícula.", "Die Formulare sind vollständig aus___füllen.", "zu", note="*ausfüllen → auszufüllen*."),
        cz(1, "Escribí la palabra que falta.", "Der Lärm ist kaum ___ ertragen.", "zu", note="*kaum zu ertragen* = casi insoportable."),
        cz(1, "Escribí la forma de *gelten*.", "Es ___, die Rechte der Verbraucher zu schützen.", "gilt", note="*es gilt, … zu* = se trata de, hay que."),
        cz(1, "Escribí el infinitivo con *zu* de *abwarten*.", "Ob das neue Gesetz etwas ändert, bleibt ___.", "abzuwarten", note="*es bleibt abzuwarten* = queda por ver."),
        ty(1, "Reescribí con *sein + zu*.", "Der Antrag muss bis Ende Mai eingereicht werden.", "Der Antrag ist bis Ende Mai einzureichen.", note="*einreichen → einzureichen*; *muss … werden* → *ist … zu*."),
        ty(1, "Reescribí con *sein + zu*.", "Das Problem kann leicht gelöst werden.", "Das Problem ist leicht zu lösen.", note="Posibilidad con *leicht*: *ist leicht zu lösen*."),
        ty(1, "Reescribí con *sein + zu*.", "Man muss den Kassenbon aufbewahren.", "Der Kassenbon ist aufzubewahren.", note="El objeto pasa a sujeto; *aufbewahren → aufzubewahren*."),
        tr(1, "Eso no se puede creer.", "Das ist nicht zu glauben.", ["Das ist nicht zu glauben.", "Das kann man nicht glauben.", "Das ist kaum zu glauben.", "Das kann man kaum glauben."], "*nicht zu* + infinitivo = no se puede."),
        tr(1, "El formulario debe firmarse.", "Das Formular ist zu unterschreiben.", ["Das Formular ist zu unterschreiben.", "Das Formular muss unterschrieben werden.", "Man muss das Formular unterschreiben.", "Das Formular ist zu unterzeichnen.", "Das Formular muss unterzeichnet werden."], "*unterschreiben* es inseparable: *zu unterschreiben*, separado."),
        li(1, "die Gewährleistung", ["die Gewährleistung", "die Gewährung", "die Gewöhnung"], "*die Gewährleistung* = la garantía legal que da la ley."),
        # parte 2 — man, reflexivo pasivo, elegir
        ch(2, "Elegí la forma.", "Hier ___ man nicht rauchen.", "darf", ["darf", "dürfen", "darfst"], "*man* = 3.ª persona singular."),
        ch(2, "Elegí la forma.", "Wenn man etwas online kauft, ___ man es zurückschicken.", "kann", ["kann", "können", "kannst"], "*man kann*, aunque en castellano digas «podés»."),
        ch(2, "Elegí la forma.", "Das Geschäft muss ___ das Geld erstatten.", "einem", ["einem", "man", "einen"], "Dativo de *man*: *einem*."),
        ch(2, "Elegí el pronombre.", "Wenn man einen Mangel findet, sollte ___ ihn sofort melden.", "man", ["man", "er", "es"], "Después de *man*, se repite *man*."),
        ch(2, "¿Qué significa?", "Das neue Modell verkauft sich gut.", "El modelo nuevo se vende bien.", ["El modelo nuevo se vende bien.", "El modelo nuevo tiene que venderse.", "El modelo nuevo fue vendido."], "Reflexivo con sentido pasivo, sin modal."),
        ch(2, "¿Cuál NO equivale?", "Das Gerät kann repariert werden.", "Das Gerät muss repariert werden.", ["Das Gerät muss repariert werden.", "Das Gerät lässt sich reparieren.", "Das Gerät ist reparierbar."], "*muss* es obligación, no posibilidad."),
        ch(2, "Elegí el modal equivalente.", "Der Ausweis ist am Eingang vorzuzeigen. = Der Ausweis ___ am Eingang vorgezeigt werden.", "muss", ["muss", "kann", "darf"], "En un reglamento, *sein + zu* = obligación."),
        cz(2, "Escribí la forma de *verstehen*.", "Das ___ sich von selbst.", "versteht", note="*Das versteht sich von selbst* = es obvio."),
        cz(2, "Escribí *man* en dativo.", "Das sagt ___ niemand.", "einem", note="Dativo de *man*: *einem*."),
        cz(2, "Escribí el posesivo de *man*.", "Man muss ___ Rechnung aufbewahren.", "seine", note="El posesivo de *man* es *sein*; *die Rechnung* → *seine*."),
        ty(2, "Reescribí con *man*.", "Die Ware kann innerhalb von 14 Tagen zurückgegeben werden.", "Man kann die Ware innerhalb von 14 Tagen zurückgeben.", ["Man kann die Ware innerhalb von 14 Tagen zurückgeben.", "Die Ware kann man innerhalb von 14 Tagen zurückgeben.", "Innerhalb von 14 Tagen kann man die Ware zurückgeben."], "El sujeto de la pasiva pasa a objeto; el verbo, a activa."),
        ty(2, "Reescribí con *sich lassen*.", "Man kann den Vertrag online kündigen.", "Der Vertrag lässt sich online kündigen.", note="El objeto (*den Vertrag*) pasa a sujeto (*der Vertrag*)."),
        ty(2, "Reescribí con un adjetivo en *-bar*.", "Diese Flaschen kann man wiederverwenden.", "Diese Flaschen sind wiederverwendbar.", note="*wiederverwenden → wiederverwendbar*; plural: *sind*."),
        tr(2, "En esta sala no se puede fumar.", "In diesem Raum darf man nicht rauchen.", ["In diesem Raum darf man nicht rauchen.", "Man darf in diesem Raum nicht rauchen.", "In diesem Raum darf nicht geraucht werden.", "Rauchen ist in diesem Raum verboten.", "In diesem Raum ist Rauchen verboten.", "In diesem Saal darf man nicht rauchen.", "Man darf in diesem Saal nicht rauchen.", "In diesem Saal darf nicht geraucht werden.", "Rauchen ist in diesem Saal verboten.", "In diesem Saal ist Rauchen verboten.", "In diesem Zimmer darf man nicht rauchen.", "Man darf in diesem Zimmer nicht rauchen.", "In diesem Zimmer darf nicht geraucht werden.", "Rauchen ist in diesem Zimmer verboten.", "In diesem Zimmer ist Rauchen verboten."], "Prohibición: *darf man nicht* o la pasiva con modal."),
        tr(2, "Como consumidor, uno tiene derechos.", "Als Verbraucher hat man Rechte.", ["Als Verbraucher hat man Rechte.", "Als Verbraucherin hat man Rechte.", "Man hat als Verbraucher Rechte."], "«uno» = *man*; después de *Als Verbraucher*, verbo segundo."),
        tr(2, "Hay que leer la letra chica.", "Man muss das Kleingedruckte lesen.", ["Man muss das Kleingedruckte lesen.", "Das Kleingedruckte ist zu lesen.", "Das Kleingedruckte muss gelesen werden.", "Es gilt, das Kleingedruckte zu lesen.", "Man sollte das Kleingedruckte lesen."], "«Hay que» = *man muss* (o *ist zu*, más formal)."),
        # parte 1 — repaso (semana 31): brauchen nicht zu frente a haben zu
        ch(1, "Elegí la forma correcta.", "(No hace falta que usted pague nada.) Sie ___ nichts zu bezahlen.", "brauchen", ["brauchen", "müssen", "dürfen"], "*brauchen nicht/nichts zu* = no hace falta. Los modales *müssen* y *dürfen* nunca llevan *zu*: sería *Sie müssen nichts bezahlen*."),
        ty(1, "Reescribí con *brauchen … zu*.", "Sie müssen das Formular nicht ausfüllen.", "Sie brauchen das Formular nicht auszufüllen.", note="*muss nicht* = *braucht nicht zu*; separable: *auszufüllen*, con *zu* en el medio."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Das Fenster kann sich nicht öffnen.", "kann", "lässt", "calco", "«No se puede abrir» no es *kann sich*: el «se» castellano no pasa al alemán con *können*. Para la posibilidad, *sich lassen* + infinitivo: *Das Fenster lässt sich nicht öffnen* (o *Man kann das Fenster nicht öffnen*)."),
        fx(1, "Das Formular ist bis Freitag zu ausfüllen.", "zu ausfüllen", "auszufüllen", "infinitivo", "*ausfüllen* es separable: el *zu* va entre el prefijo y el verbo, todo junto, *auszufüllen*. Lo mismo con *zurückzuschicken, einzureichen, aufzubewahren*."),
        fx(2, "Man muss sein Kassenbon gut aufbewahren.", "sein", "seinen", "caso", "El posesivo de *man* es *sein*, pero lleva su terminación: *der Kassenbon* es masculino y acá es objeto directo, así que va en acusativo, *seinen Kassenbon* (como *einen*)."),
        # dictado
        di(0, "Die neue Jacke lässt sich mit kaltem Wasser waschen.", note="*mit kaltem Wasser*: sin artículo, el adjetivo carga la marca del dativo, *-em*. *die neue Jacke*: después de *die*, solo *-e*."),
        di(2, "Das Geschäft muss einem den ganzen Kaufpreis erstatten.", note="*einem*: dativo de *man*. *den ganzen Kaufpreis*: acusativo masculino, *-en* en el artículo y en el adjetivo. Las dos terminaciones casi no se oyen."),
        # repaso intercalado
        cz(2, "Escribí el artículo definido (el, la, los).", "Ich habe die Rechnung in ___ Schublade gelegt. (en el cajón de siempre: die Schublade)", "die", note="Repaso (semana 14): *legen* es poner, con destino (¿adónde?): acusativo, *in die Schublade*. Si dijeras dónde está (*liegen*), sería *in der Schublade*."),
        tr(2, "El paquete llegó ayer, pero ya lo devolví.", "Das Paket ist gestern angekommen, aber ich habe es schon zurückgeschickt.", [a + b for a in ("Das Paket ist gestern angekommen, aber ", "Das Paket ist gestern gekommen, aber ", "Das Paket kam gestern an, aber ", "Gestern ist das Paket angekommen, aber ") for b in ("ich habe es schon zurückgeschickt.", "ich habe es bereits zurückgeschickt.", "ich habe es schon zurückgegeben.")], "Repaso (semanas 11-12): *ankommen* (llegar) es cambio de lugar y va con *sein*; *zurückschicken* tiene objeto y va con *haben*. En castellano los dos llevan «haber»."),
        cz(2, "Escribí *weil*, *denn* o *deshalb*.", "Ich habe den Drucker zurückgeschickt, ___ er sich nicht reparieren ließ.", "weil", note="Repaso (semana 18): el verbo conjugado (*ließ*) está al final, así que va *weil*. Con *denn* el orden sería normal (*denn er ließ sich nicht reparieren*), y con *deshalb*, el verbo justo después."),
        cz(1, "Escribí *wurde* o *würde*.", "Das Gerät ___ letzte Woche repariert, aber es funktioniert schon wieder nicht.", "wurde", note="Repaso (semana 27): pasiva en pasado = *wurde* + participio (fue reparado). *würde* (con *ü*) es condicional: «se repararía». En el habla rápida la diéresis casi no se oye, pero cambia todo."),
        # producción
        ty(0, "Escribile al dueño del departamento en dos oraciones: que la ventana de tu cuarto no se puede abrir (con *sich lassen*) y que la calefacción no se puede reparar (con *-bar*).", "(Problemas en el departamento)", "Das Fenster in meinem Zimmer lässt sich nicht öffnen. Die Heizung ist nicht reparierbar.",
           [a + " " + b for a in ("Das Fenster in meinem Zimmer lässt sich nicht öffnen.", "Das Fenster in meinem Zimmer lässt sich nicht mehr öffnen.", "Das Fenster meines Zimmers lässt sich nicht öffnen.", "Das Fenster in meinem Zimmer lässt sich nicht aufmachen.")
            for b in ("Die Heizung ist nicht reparierbar.", "Die Heizung ist nicht mehr reparierbar.", "Und die Heizung ist nicht reparierbar.", "Außerdem ist die Heizung nicht reparierbar.")],
           "*lässt sich nicht* + infinitivo al final = no se puede. *-bar* sobre la raíz del verbo: *reparieren → reparierbar*, y con *nicht* adelante (o *unreparierbar*, que casi no se usa)."),
        # lo que piden los programas oficiales y no estaba
        bl(7, ch(2, "Elegí la forma correcta.", "Ich habe zum Geburtstag eine Uhr geschenkt ___.", "bekommen", ["bekommen", "geworden", "gewesen"], "El que recibe es *ich* → *bekommen*.")),
        bl(7, ch(2, "Elegí la forma correcta.", "___ bekommt die Miete vom Amt bezahlt.", "Er", ["Er", "Ihm", "Ihn"], "El que recibe pasa a ser el sujeto → nominativo.")),
        bl(7, ch(2, "Elegí la forma correcta.", "Er hat den Weg genau ___ bekommen.", "erklärt", ["erklärt", "erklären", "erklärend"], "*Bekommen* + Partizip II → *erklärt*.")),
        bl(7, cz(2, "Completá.", "Wir bekommen die Tickets per Post ___. (schicken)", "geschickt", note="*Bekommen* + Partizip II al final.")),
        bl(7, cz(2, "Completá.", "Der Patient ___ jeden Tag alles erklärt. (le explican)", "bekommt", note="El que recibe la explicación es el sujeto → *bekommt*.")),
        bl(7, tr(2, "Me regalaron una bici. (con *bekommen*)", "Ich habe ein Fahrrad geschenkt bekommen", accept=["Ich habe ein Fahrrad geschenkt bekommen", "Ich habe ein Rad geschenkt bekommen", "Ich bekam ein Fahrrad geschenkt", "Ich bekam ein Rad geschenkt"], note="El «me» pasa a ser *ich*.")),
        bl(7, fx(2, "Ich habe ein Buch geschenkt geworden.", "geworden", "bekommen", "auxiliar", "El que recibe va con *bekommen*, no con *werden*.")),
    ],
}
