# -*- coding: utf-8 -*-
"""Semana 45 — Sehr geehrte Damen und Herren (C1): registro formal, cartas y alemán administrativo."""
from itertools import product

from base import q, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


def V(*parts):
    """Todas las combinaciones: cada parte es un texto fijo o una lista de variantes."""
    return ["".join(p) for p in product(*[[x] if isinstance(x, str) else x for x in parts])]


WEEK = {
    "week": 45,
    "title": "Sehr geehrte Damen und Herren",
    "level": "C1",
    "focus": "Cambiar de registro a voluntad: del chat con amigos a la carta formal y al alemán de las oficinas públicas.",
    "fare": "Escribir un reclamo o una solicitud formal sin errores de fórmula, y entender (y pasar a alemán llano) una carta de una *Behörde*.",
    "tema": "Registro formal e informal, la carta y el mail formal, Redemittel para reclamar y solicitar, Behördendeutsch, abreviaturas",
    "keys": [
        "*Sehr geehrte Damen und Herren,* + coma, y el texto sigue con **minúscula**.",
        "*Mit freundlichen Grüßen* va sin coma ni punto.",
        "*Sie, Ihnen, Ihr* (usted) siempre con mayúscula.",
        "Formal: *erhalten* en vez de *kriegen*, *mitteilen* en vez de *sagen*.",
        "*Sollten Sie Fragen haben, …* = si tuviera preguntas…",
        "El *Behördendeutsch* ama los sustantivos, la pasiva y *sein + zu*: *Der Antrag ist einzureichen*.",
    ],
    "lesson": {
        "intro": "En Alemania, casi todo trámite pasa por una carta: reclamar, rescindir un contrato, pedir un permiso, impugnar una resolución. Esta semana: los registros del alemán, las fórmulas fijas de la carta formal y cómo leer el alemán de las oficinas públicas sin desesperar.",
        "parts": [
            {"h": "Registro y forma de la carta", "blocks": [0, 1, 2]},
            {"h": "Reclamar y solicitar", "blocks": [3, 4, 8]},
            {"h": "El alemán de las oficinas", "blocks": [5, 6, 7]},
        ],
        "blocks": [
            {
                "h": "Tres registros",
                "r": "El alemán marca mucho el **registro**. Lo que con amigos es normal, en una carta formal suena grosero o infantil; y al revés, un mensaje a un amigo con *erhalten* y *mitteilen* suena a oficina. La tabla muestra la misma idea en tres niveles.",
                "table": {"head": ["Coloquial", "Estándar", "Formal / escrito"], "rows": [
                    ["kriegen", "bekommen", "erhalten"],
                    ["gucken", "sehen, schauen", "betrachten"],
                    ["kapieren", "verstehen", "nachvollziehen"],
                    ["Bescheid sagen", "Bescheid geben, informieren", "mitteilen"],
                    ["rüberschicken", "schicken", "zusenden, übermitteln"],
                    ["kaputt", "defekt", "beschädigt, funktionsunfähig"],
                    ["Sorry!", "Entschuldigung!", "Wir bitten um Entschuldigung."],
                ]},
                "ex": [
                    ["Hast du meine Nachricht *gekriegt*?", "¿Te llegó mi mensaje? (amigos)"],
                    ["Haben Sie meine E-Mail *bekommen*?", "¿Recibió mi mail? (estándar)"],
                    ["Wir bestätigen hiermit, Ihr Schreiben *erhalten* zu haben.", "Por la presente confirmamos haber recibido su carta. (formal)"],
                ],
                "warn": "El error más común no es olvidarse del *Sie*, sino **mezclar**: arrancar con *Sehr geehrte Frau Weber* y seguir con *Ich hab das nicht kapiert*. Elegí un registro y sostenelo.",
                "q": [
                    q("¿Cuál es el equivalente formal de *kriegen*?", "erhalten", ["erhalten", "kapieren", "holen"]),
                    q("*mitteilen* es la versión formal de…", "sagen", ["sagen", "schicken", "fragen"]),
                ],
            },
            {
                "h": "Saludo y despedida",
                "r": "La carta formal tiene fórmulas fijas. Después del saludo va **coma**, y el texto sigue en la línea siguiente con **minúscula** (salvo que la primera palabra sea un sustantivo o *Sie*). La despedida **no** lleva coma.",
                "table": {"head": ["Registro", "Saludo", "Despedida"], "rows": [
                    ["formal, destinatario desconocido", "Sehr geehrte Damen und Herren,", "Mit freundlichen Grüßen"],
                    ["formal, con nombre", "Sehr geehrte Frau Dr. Schmidt, / Sehr geehrter Herr Weber,", "Mit freundlichen Grüßen"],
                    ["semiformal (colegas)", "Liebe Frau Klein, / Hallo Herr Braun,", "Viele Grüße / Beste Grüße"],
                    ["informal", "Liebe Anna, / Lieber Tom, / Hallo Jonas,", "Liebe Grüße / Bis bald"],
                ]},
                "ex": [
                    ["Sehr geehrte Damen und Herren, *hiermit* möchte ich mich über … beschweren.", "Estimados señores: por la presente quiero quejarme de …"],
                    ["*Sehr geehrter* Herr Weber, …", "Estimado señor Weber: …"],
                    ["*Sehr geehrte* Frau Professorin Lang, …", "Estimada profesora Lang: …"],
                ],
                "warn": "*geehrt-* concuerda: *Sehr geehrt****er*** *Herr*, *Sehr geehrt****e*** *Frau*. En castellano ponemos dos puntos («Estimado señor:»); en alemán, **coma**. Nunca *Mit freundlichen Grüßen,* con coma, ni la abreviatura *MfG* en una carta seria.",
                "tip": "Los títulos académicos se mantienen: *Sehr geehrte Frau Dr. Schmidt*.",
                "q": [
                    q("Completá: *Sehr ___ Herr Müller,*", "geehrter", ["geehrter", "geehrte", "geehrten"]),
                    q("¿Qué despedida es correcta en una carta formal?", "Mit freundlichen Grüßen", ["Mit freundlichen Grüßen", "Mit freundlichen Grüßen,", "MfG"]),
                ],
            },
            {
                "h": "La estructura de la carta",
                "r": "Una carta o mail formal alemán sigue un orden fijo. El **asunto** (*der Betreff*) va en negrita, hoy sin la palabra *Betreff*. La primera oración va **al grano**: el alemán formal no empieza con «Espero que se encuentre bien».",
                "table": {"head": ["Parte", "Ejemplo"], "rows": [
                    ["Betreff (asunto)", "Kündigung meines Mietvertrags zum 31. März"],
                    ["Bezug (referencia)", "Ihr Schreiben vom 3. Mai, Aktenzeichen 45/2026"],
                    ["Anrede (saludo)", "Sehr geehrte Damen und Herren,"],
                    ["Einleitung (motivo)", "hiermit kündige ich … / Bezug nehmend auf Ihr Schreiben vom … teile ich Ihnen mit, dass …"],
                    ["Hauptteil (cuerpo)", "los hechos, en orden y con fechas"],
                    ["Schluss (cierre)", "Für Rückfragen stehe ich Ihnen gern zur Verfügung."],
                    ["Gruß (despedida) y firma", "Mit freundlichen Grüßen / Ana López"],
                    ["Anlage(n) (adjuntos)", "Kopie der Rechnung"],
                ]},
                "ex": [
                    ["*Hiermit* kündige ich meinen Vertrag fristgerecht zum 31. März.", "Por la presente rescindo mi contrato, en término, al 31 de marzo."],
                    ["*Bezug nehmend auf* Ihr Schreiben vom 3. Mai teile ich Ihnen mit, dass …", "En referencia a su carta del 3 de mayo, le comunico que …"],
                ],
                "warn": "*Sie, Ihnen, Ihr* (usted) van **siempre** con mayúscula; *sie, ihnen, ihr* con minúscula son «ella / ellos». *Ich danke Ihnen für Ihr Schreiben* ≠ *Ich danke ihnen für ihr Schreiben* (a ellos, por la carta de ellos).",
                "tip": "Las fechas: *am 3. Mai 2026* o *vom 03.05.2026*. El punto después del número indica ordinal: *der 3.* = *der dritte*.",
                "more": ["*Bezug nehmend auf* también se escribe junto: *bezugnehmend auf*. Las dos grafías están admitidas."],
                "q": [
                    q("En *Ich danke Ihnen*, *Ihnen* es…", "usted (formal)", ["usted (formal)", "ellos", "ella"]),
                    q("¿Con qué empieza el texto de una carta formal alemana?", "con el motivo, directo", ["con el motivo, directo", "preguntando cómo está el otro", "con una disculpa por la molestia"]),
                ],
            },
            {
                "h": "Reclamar con firmeza",
                "r": "Un reclamo (*die Beschwerde*, *die Reklamation*) en alemán es **firme pero cortés**: hechos, fechas y un pedido concreto con plazo. Las advertencias se formulan con frases hechas, nunca con insultos ni mayúsculas.",
                "table": {"head": ["Para…", "Redemittel"], "rows": [
                    ["presentar el problema", "Ich wende mich an Sie, weil … / Leider muss ich Ihnen mitteilen, dass …"],
                    ["describir", "Am 12. März habe ich … bestellt. Die Ware ist beschädigt angekommen."],
                    ["exigir", "Ich fordere Sie hiermit auf, den Betrag bis zum 30. April zu erstatten."],
                    ["pedir", "Ich bitte Sie, mir umgehend Ersatz zu schicken."],
                    ["advertir", "Sollte ich bis zum … keine Antwort erhalten, sehe ich mich gezwungen, rechtliche Schritte einzuleiten."],
                ]},
                "ex": [
                    ["*Ich wende mich an Sie*, weil meine Bestellung bis heute nicht angekommen ist.", "Me dirijo a usted porque mi pedido hasta hoy no llegó."],
                    ["*Ich fordere Sie hiermit auf*, den Mangel innerhalb von 14 Tagen zu beheben.", "Por la presente lo intimo a subsanar el defecto dentro de los 14 días."],
                ],
                "warn": "*sich wenden an* + acusativo es reflexivo: *Ich wende* ***mich*** *an Sie*, no *Ich wende an Sie*.",
                "tip": "*Sollte ich … erhalten, …*: con *sollte* adelante no hace falta *wenn*. Es el condicional típico de las cartas (lo ves en el bloque siguiente).",
                "q": [
                    q("Completá: *Ich wende ___ an Sie, weil …*", "mich", ["mich", "mir", "sich"]),
                    q("*den Betrag erstatten* significa…", "devolver el importe", ["devolver el importe", "pagar una multa", "cobrar intereses"]),
                ],
            },
            {
                "h": "Solicitar con cortesía: Konjunktiv y sollte",
                "r": "Para pedir, el registro formal usa el **Konjunktiv II** de cortesía (semana 25) y una construcción muy de carta: ***Sollten Sie …***, que reemplaza a *wenn* poniendo el verbo **primero**. Para solicitar algo oficialmente: *Hiermit beantrage ich …* («por la presente solicito …»).",
                "table": {"head": ["Con wenn", "Con sollte (formal)"], "rows": [
                    ["Wenn Sie Fragen haben, …", "Sollten Sie Fragen haben, …"],
                    ["Wenn die Zahlung nicht eingeht, …", "Sollte die Zahlung nicht eingehen, …"],
                ]},
                "ex": [
                    ["Ich *wäre* Ihnen dankbar, wenn Sie mir die Unterlagen bis Freitag zusenden *könnten*.", "Le agradecería que me enviara la documentación a más tardar el viernes."],
                    ["*Hiermit beantrage ich* die Verlängerung meiner Aufenthaltserlaubnis.", "Por la presente solicito la prórroga de mi permiso de residencia."],
                    ["*Sollten Sie* weitere Unterlagen *benötigen*, lassen Sie es mich bitte wissen.", "Si necesitara más documentación, hágamelo saber, por favor."],
                    ["Für Rückfragen *stehe ich Ihnen* gern *zur Verfügung*.", "Quedo a su disposición para cualquier consulta."],
                    ["Vielen Dank *im Voraus*.", "Muchas gracias de antemano."],
                ],
                "warn": "Después de *Sollten Sie Fragen haben*, la principal arranca con el **verbo**: *Sollten Sie Fragen haben, wenden Sie sich bitte an …*. Y este *sollte* no significa «deber»: es solo un «si».",
                "q": [
                    q("¿Cuál es la versión formal de *Wenn Sie Fragen haben*?", "Sollten Sie Fragen haben", ["Sollten Sie Fragen haben", "Sollen Sie Fragen haben", "Sie sollten Fragen haben"]),
                    q("Completá: *Ich ___ Ihnen dankbar, wenn Sie mir helfen könnten.*", "wäre", ["wäre", "würde", "werde"]),
                ],
            },
            {
                "h": "Behördendeutsch: el alemán de las oficinas",
                "r": "Las *Behörden* (oficinas públicas) escriben en un alemán propio: muchos **sustantivos** (semana 38), **pasiva** y ***sein* + zu** (semana 40), **Nomen-Verb-Verbindungen** (semana 32) y compuestos larguísimos. No es otro idioma: es todo lo que ya viste, junto.",
                "table": {"head": ["Behördendeutsch", "Alemán llano"], "rows": [
                    ["einen Antrag stellen", "etwas beantragen"],
                    ["Widerspruch einlegen", "offiziell widersprechen"],
                    ["jemanden in Kenntnis setzen", "jemanden informieren"],
                    ["etwas in Anspruch nehmen", "etwas nutzen"],
                    ["Der Antrag ist bis zum 1. Juni einzureichen.", "Sie müssen den Antrag bis zum 1. Juni abgeben."],
                    ["Bei Nichtbeachtung wird ein Bußgeld erhoben.", "Wenn Sie das nicht beachten, müssen Sie eine Strafe zahlen."],
                ]},
                "ex": [
                    ["Die *Aufenthaltserlaubnis* ist rechtzeitig vor Ablauf zu *verlängern*.", "El permiso de residencia debe renovarse a tiempo, antes de su vencimiento."],
                    ["Wir setzen Sie hiermit *in Kenntnis*, dass Ihr Antrag bewilligt wurde.", "Por la presente le informamos que su solicitud fue aprobada."],
                ],
                "warn": "*ist einzureichen* parece activa, pero es una **obligación** con sentido pasivo: «debe presentarse». No significa «está presentado».",
                "tip": "Para entender un compuesto largo, leelo **de atrás para adelante**: *Aufenthalts·erlaubnis* = el permiso (*Erlaubnis*) de residencia (*Aufenthalt*).",
                "q": [
                    q("*Die Unterlagen sind beizufügen* significa…", "hay que adjuntar la documentación", ["hay que adjuntar la documentación", "la documentación ya está adjunta", "no hace falta la documentación"]),
                    q("*Widerspruch einlegen* significa…", "presentar una impugnación formal", ["presentar una impugnación formal", "romper un contrato", "pedir un turno"]),
                ],
            },
            {
                "h": "Leer un Bescheid",
                "r": "Un *Bescheid* es la resolución de una oficina: te aprueban o te rechazan algo. Al final trae la *Rechtsbehelfsbelehrung*: cómo y en qué **plazo** (*die Frist*) podés impugnarla. Fijate en los verbos al final de cada oración y en las fechas.",
                "ex": [
                    ["Ihr Antrag vom 2. Februar wird hiermit *abgelehnt*.", "Por la presente se rechaza su solicitud del 2 de febrero."],
                    ["Gegen diesen Bescheid kann innerhalb eines Monats nach Bekanntgabe *Widerspruch eingelegt werden*.", "Contra esta resolución puede interponerse una impugnación dentro del mes de su notificación."],
                    ["Bitte geben Sie bei Rückfragen stets das *Aktenzeichen* an.", "En caso de consultas, indique siempre el número de expediente."],
                    ["Die Erstattung *erfolgt* innerhalb von vier Wochen.", "El reintegro se realiza dentro de las cuatro semanas."],
                ],
                "warn": "*innerhalb eines Monats* (genitivo, semana 41) o *innerhalb von vier Wochen*: la *Frist* en Alemania es estricta. Una impugnación que llega un día tarde no se tiene en cuenta.",
                "tip": "*erfolgen* («realizarse, tener lugar») es el verbo comodín de las oficinas: *Die Zahlung erfolgt …*, *Die Zustellung erfolgt …*. En alemán llano: *Wir zahlen …*, *Wir schicken …*.",
                "more": ["*bewilligt* = aprobado (una solicitud); *abgelehnt* = rechazado; *vorläufig* = provisorio; *unverzüglich* = sin demora."],
                "q": [
                    q("¿Qué es *die Frist*?", "el plazo", ["el plazo", "la multa", "el formulario"]),
                    q("*Ihr Antrag wurde bewilligt* significa…", "su solicitud fue aprobada", ["su solicitud fue aprobada", "su solicitud fue rechazada", "su solicitud está incompleta"]),
                ],
            },
            {
                "h": "Abreviaturas de cartas",
                "r": "Las cartas formales están llenas de abreviaturas. Llevan **punto**, y si abrevian varias palabras, un espacio entre ellas: *z. Hd.*, *i. A.*",
                "table": {"head": ["Abreviatura", "Completa", "Significado"], "rows": [
                    ["z. Hd.", "zu Händen", "a la atención de"],
                    ["i. A.", "im Auftrag", "por orden de (firma un empleado)"],
                    ["bzgl.", "bezüglich", "respecto de"],
                    ["ggf.", "gegebenenfalls", "en caso de ser necesario"],
                    ["gem.", "gemäß", "según, conforme a"],
                    ["Az.", "Aktenzeichen", "número de expediente"],
                    ["Anl.", "Anlage", "adjunto"],
                    ["u. a.", "unter anderem", "entre otras cosas"],
                ]},
                "ex": [
                    ["Weber GmbH, *z. Hd.* Frau Schulz", "Weber S. R. L., a la atención de la Sra. Schulz"],
                    ["Bitte senden Sie uns *ggf.* weitere Nachweise.", "De ser necesario, envíenos más comprobantes."],
                    ["*Gemäß* § 5 des Vertrags ist die Kündigung schriftlich einzureichen.", "Según el art. 5 del contrato, la rescisión debe presentarse por escrito."],
                ],
                "warn": "*gemäß* y *bezüglich* rigen distinto caso: *gemäß* va con **dativo** (*gemäß dem Vertrag*); *bezüglich*, con **genitivo** (*bezüglich Ihrer Anfrage*).",
                "tip": "En el cuerpo del texto, mejor escribí las palabras enteras; las abreviaturas van en encabezados, referencias y notas.",
                "q": [
                    q("*z. Hd.* significa…", "a la atención de", ["a la atención de", "por ejemplo", "con referencia a"]),
                    q("¿Qué caso lleva *bezüglich*?", "genitivo", ["genitivo", "dativo", "acusativo"]),
                ],
            },
            {
                "h": "Haber hecho: el infinitivo perfecto con zu",
                "r": "Cuando lo que decís con *zu* **ya pasó**, el infinitivo va en pasado: **participio + *zu haben*** o ***zu sein*** (el mismo auxiliar del Perfekt). *Ich freue mich, Sie **kennengelernt zu haben*** = me alegra haberlo conocido. Es muy de cartas y mails formales: agradecer, lamentar, confirmar.",
                "table": {"head": ["Presente (ahora o después)", "Pasado (ya pasó)"], "rows": [
                    ["Ich freue mich, Sie kennenzulernen.", "Ich freue mich, Sie kennengelernt zu haben."],
                    ["Ich bedauere, Ihnen das mitzuteilen.", "Ich bedauere, Ihnen nicht früher geantwortet zu haben."],
                    ["Er behauptet, krank zu sein.", "Er behauptet, krank gewesen zu sein."],
                    ["Sie hofft, pünktlich anzukommen.", "Sie ist froh, pünktlich angekommen zu sein."],
                ]},
                "ex": [
                    ["Wir bedauern, Sie nicht rechtzeitig *informiert zu haben*.", "Lamentamos no haberlo informado a tiempo."],
                    ["Ich bestätige hiermit, die Unterlagen *erhalten zu haben*.", "Por la presente confirmo haber recibido la documentación."],
                ],
                "warn": "El castellano dice «haber + participio» y el alemán lo da vuelta: **participio + zu + haben**, al final. Nada de «zu haben erhalten». Con verbos de movimiento o cambio, *zu sein*: *angekommen zu sein*.",
                "q": [
                    q("«Me alegra haberlo conocido»:", "Ich freue mich, Sie kennengelernt zu haben.", ["Ich freue mich, Sie kennengelernt zu haben.", "Ich freue mich, Sie zu haben kennengelernt.", "Ich freue mich, Sie kennenzulernen haben."]),
                    q("Completá: *Er ist froh, rechtzeitig angekommen zu ___.*", "sein", ["sein", "haben", "werden"]),
                ],
            },
        ],
    },
    "vocab": [
        ["die Behörde", "la oficina pública, el organismo", "Die Behörde hat meinen Antrag noch nicht bearbeitet."],
        ["die Mahnung", "el aviso de deuda, la intimación de pago", "Nach zwei Wochen kam die erste Mahnung."],
        ["das Aktenzeichen", "el número de expediente", "Bitte geben Sie immer das Aktenzeichen an."],
        ["fristgerecht", "en término, dentro del plazo", "Hiermit kündige ich fristgerecht zum 31. März."],
        ["die Bescheinigung", "el certificado, la constancia", "Für den Antrag brauche ich eine Bescheinigung meines Arbeitgebers."],
        ["der Widerspruch", "la impugnación; la contradicción", "Gegen den Bescheid lege ich Widerspruch ein."],
        ["zuständig", "competente, a cargo", "Welches Amt ist für meinen Antrag zuständig?"],
        ["die Anlage", "el adjunto (de una carta)", "In der Anlage finden Sie eine Kopie der Rechnung."],
        ["der Betreff", "el asunto (de un mail o una carta)", "Schreiben Sie bitte einen klaren Betreff."],
        ["die Erstattung", "el reintegro, la devolución", "Ich bitte um Erstattung des Betrags."],
        ["der Sachbearbeiter", "el empleado a cargo del trámite", "Der zuständige Sachbearbeiter ist im Urlaub."],
        ["beantragen", "solicitar (formalmente)", "Ich möchte ein Visum beantragen."],
        ["beifügen", "adjuntar", "Bitte fügen Sie eine Kopie Ihres Passes bei."],
        ["einreichen", "presentar (documentos)", "Die Unterlagen müssen bis Freitag eingereicht werden."],
        ["umgehend", "de inmediato, a la brevedad", "Bitte antworten Sie umgehend."],
        ["hiermit", "por la presente", "Hiermit kündige ich meinen Vertrag."],
    ],
    "items": [
        # parte 0 — registro y forma de la carta
        ch(0, "Elegí la forma correcta.", "Sehr ___ Frau Schneider,", "geehrte", ["geehrte", "geehrter", "geehrten"], "*Frau* → *Sehr geehrte*."),
        ch(0, "Elegí la forma correcta.", "Sehr ___ Herr Dr. Weber,", "geehrter", ["geehrter", "geehrte", "geehrtes"], "*Herr* → *Sehr geehrter*."),
        ch(0, "Elegí el verbo formal.", "Haben Sie meine Unterlagen ___?", "erhalten", ["erhalten", "gekriegt", "kapiert"], "Formal: *erhalten*. *kriegen* es coloquial."),
        ch(0, "Elegí el saludo.", "No sabés quién va a leer tu carta.", "Sehr geehrte Damen und Herren,", ["Sehr geehrte Damen und Herren,", "Liebe Kolleginnen und Kollegen,", "Sehr geehrte Leute,"], "Destinatario desconocido: *Sehr geehrte Damen und Herren,*"),
        ch(0, "¿Cómo sigue el texto después del saludo?", "Sehr geehrte Damen und Herren …", "coma, y minúscula en la línea siguiente", ["coma, y minúscula en la línea siguiente", "dos puntos, y mayúscula en la línea siguiente", "coma, y mayúscula en la línea siguiente"], "En alemán: coma, y el texto sigue con minúscula."),
        ch(0, "¿Qué significa, con minúscula?", "Wir danken ihnen für ihr Schreiben.", "Les agradecemos a ellos su carta.", ["Les agradecemos a ellos su carta.", "Le agradecemos a usted su carta.", "Nos agradecen nuestra carta."], "*ihnen / ihr* con minúscula = ellos. Usted sería *Ihnen / Ihr*."),
        ch(0, "Elegí el verbo formal.", "Bitte ___ Sie uns Ihre neue Adresse mit.", "teilen", ["teilen", "sagen", "informieren"], "*mitteilen* (separable) = comunicar: *teilen Sie … mit*."),
        cz(0, "Escribí la palabra que falta (despedida formal).", "Mit freundlichen ___", "Grüßen", note="*Mit freundlichen Grüßen*, sin coma. " + MAY),
        cz(0, "Escribí la palabra («por la presente»).", "___ kündige ich meinen Vertrag zum 31. März.", "Hiermit", note="*Hiermit* = por la presente."),
        cz(0, "Escribí la preposición.", "Bezug nehmend ___ Ihr Schreiben vom 3. Mai teile ich Ihnen mit, dass …", "auf", note="*Bezug nehmend auf* + acusativo."),
        cz(0, "Escribí el verbo formal de «preguntar» (reflexivo): *sich erkundigen nach* = informarse sobre, consultar por.","Ich möchte mich nach dem Stand meines Antrags ___.", "erkundigen", note="*sich nach etwas erkundigen* = informarse, consultar."),
        tr(0, "Por la presente rescindo mi contrato.", "Hiermit kündige ich meinen Vertrag.", ["Hiermit kündige ich meinen Vertrag.", "Ich kündige hiermit meinen Vertrag."], "*kündigen* = rescindir (contrato, alquiler, trabajo)."),
        tr(0, "Estimada señora Weber:", "Sehr geehrte Frau Weber,", ["Sehr geehrte Frau Weber,", "Sehr geehrte Frau Weber"], "Coma, no dos puntos. *Frau* → *geehrte*."),
        ty(0, "Escribí la versión formal de *kriegen*.", "kriegen → …", "erhalten", note="*kriegen* (coloquial) → *bekommen* (estándar) → *erhalten* (formal)."),
        li(0, "erhalten", ["erhalten", "enthalten", "behalten"], "*erhalten* (recibir), *enthalten* (contener), *behalten* (quedarse con)."),
        # parte 0 — repaso: Herrn y el adjetivo sin artículo en las fórmulas
        cz(0, "Escribí la forma de *Herr* (en el sobre o el asunto).", "An ___ Thomas Weber, Hauptstraße 5, 10115 Berlin", "Herrn", note="*an* + acusativo y *der Herr* es masculino con *-n*: *an Herrn Weber*. Solo en el saludo, que es nominativo, va *Herr*: *Sehr geehrter Herr Weber*. " + MAY),
        ch(0, "Encontrá el error.", "¿Qué frase tiene un error?", "Ich habe mit Herr Weber telefoniert.", ["Ich habe mit Herr Weber telefoniert.", "Ich habe mit Herrn Weber telefoniert.", "Herr Weber hat mich angerufen."], "*mit* + dativo: *Herrn Weber*. *Herr* sin *-n* solo como sujeto o en el saludo."),
        ch(0, "Elegí la terminación (saludo informal a un hombre).", "Lieb___ Tom,", "Lieber", ["Lieber", "Liebe", "Lieben"], "Sin artículo, nominativo masculino: *-er* (semana 19). A una mujer: *Liebe Anna*."),
        cz(0, "Escribí *freundlich* con su terminación.", "Mit ___ Grüßen", "freundlichen", note="*mit* + dativo plural sin artículo → *-en*, como *den*. Por eso también *Mit besten Grüßen*, pero *Viele Grüße* y *Liebe Grüße* (acusativo plural, *-e*)."),
        # parte 1 — reclamar y solicitar
        ch(1, "Elegí el pronombre.", "Ich wende ___ an Sie, weil meine Bestellung nicht angekommen ist.", "mich", ["mich", "mir", "uns"], "*sich an jemanden wenden*: reflexivo en acusativo."),
        ch(1, "Elegí la palabra.", "___ Sie Fragen haben, wenden Sie sich bitte an uns.", "Sollten", ["Sollten", "Sollen", "Würden"], "*Sollten Sie …* = *Wenn Sie …*, en registro formal."),
        ch(1, "Elegí la forma correcta.", "Ich ___ Ihnen dankbar, wenn Sie mir die Unterlagen zusenden könnten.", "wäre", ["wäre", "bin", "würde"], "Cortesía: Konjunktiv II, *ich wäre Ihnen dankbar*."),
        ch(1, "Elegí la palabra.", "Für Rückfragen stehe ich Ihnen gern zur ___.", "Verfügung", ["Verfügung", "Hilfe", "Frage"], "*zur Verfügung stehen* = estar a disposición."),
        ch(1, "Elegí el verbo.", "Hiermit ___ ich die Verlängerung meines Visums.", "beantrage", ["beantrage", "frage", "bewerbe"], "*beantragen* = solicitar formalmente."),
        ch(1, "Elegí la continuación correcta.", "Sollte ich keine Antwort erhalten, …", "sehe ich mich gezwungen, rechtliche Schritte einzuleiten.", ["sehe ich mich gezwungen, rechtliche Schritte einzuleiten.", "ich sehe mich gezwungen, rechtliche Schritte einzuleiten.", "ich mich gezwungen sehe, rechtliche Schritte einzuleiten."], "Tras la condición con *sollte*, la principal arranca con el verbo."),
        ch(1, "Elegí la palabra.", "Ich fordere Sie hiermit auf, den Betrag ___ erstatten.", "zu", ["zu", "um", "dass"], "*jemanden auffordern, etwas zu tun*: infinitivo con *zu*."),
        cz(1, "Escribí la palabra («de antemano»).", "Vielen Dank im ___.", "Voraus", note="*im Voraus* = de antemano. " + MAY),
        cz(1, "Escribí el adverbio formal («de inmediato»).", "Ich bitte Sie, mir ___ Ersatz zu schicken.", "umgehend", ["umgehend", "unverzüglich", "sofort"], "*umgehend* o *unverzüglich*: muy de carta."),
        tr(1, "Por favor, envíenos los documentos hasta el viernes. (formal)", "Bitte senden Sie uns die Unterlagen bis Freitag zu.",
           V(["Bitte senden Sie uns", "Senden Sie uns bitte", "Bitte schicken Sie uns", "Schicken Sie uns bitte"], [" die Unterlagen", " die Dokumente"], " bis Freitag", [" zu.", "."])
           + V(["Senden", "Schicken"], " Sie uns ", ["die Unterlagen", "die Dokumente"], " bitte bis Freitag", [" zu.", "."]),
           "Imperativo formal: verbo + *Sie* al principio, con *bitte*. *zusenden* es separable: *zu* al final (también vale *senden* sin *zu*)."),
        cz(1, "Escribí el verbo formal de «decir».", "Leider muss ich Ihnen ___, dass die Ware beschädigt ist.", "mitteilen", note="*mitteilen* = comunicar."),
        cz(1, "Escribí la palabra (condición formal, sin *wenn*).", "___ die Zahlung nicht eingehen, erhalten Sie eine Mahnung.", "Sollte", note="*Sollte die Zahlung nicht eingehen* = si el pago no llegara."),
        tr(1, "Me dirijo a usted porque mi pedido no llegó.", "Ich wende mich an Sie, weil meine Bestellung nicht angekommen ist.",
           V("Ich wende mich an Sie, ", ["weil", "da"], " meine ", ["Bestellung", "Lieferung"], " nicht angekommen ist.")
           + V("Ich wende mich an Sie, ", ["weil", "da"], " meine ", ["Bestellung", "Lieferung"], " noch nicht angekommen ist."),
           "*sich an jemanden wenden*; *weil* manda el verbo al final."),
        tr(1, "Muchas gracias de antemano.", "Vielen Dank im Voraus.", ["Vielen Dank im Voraus.", "Herzlichen Dank im Voraus.", "Besten Dank im Voraus.", "Ich danke Ihnen im Voraus."], "*im Voraus* = de antemano."),
        tr(1, "Si tuviera preguntas, llámeme. (formal, con *sollte*)", "Sollten Sie Fragen haben, rufen Sie mich an.",
           V("Sollten Sie Fragen haben, rufen Sie mich ", ["", "bitte "], "an."),
           "*Sollten Sie …*: verbo primero; después, la principal también con el verbo primero."),
        ty(1, "Escribí la fórmula de cierre: «Quedo a su disposición para consultas» (empieza con *Für Rückfragen*).", "«Quedo a su disposición para consultas.»", "Für Rückfragen stehe ich Ihnen gern zur Verfügung.",
           V("Für Rückfragen stehe ich Ihnen ", ["gern", "gerne", "jederzeit gern", "jederzeit gerne", "jederzeit"], " zur Verfügung."),
           "*zur Verfügung stehen* + dativo (*Ihnen*)."),
        # parte 2 — Behördendeutsch
        ch(2, "¿Qué significa?", "Der Antrag ist bis zum 1. Juni einzureichen.", "Hay que presentar la solicitud hasta el 1 de junio.", ["Hay que presentar la solicitud hasta el 1 de junio.", "La solicitud fue presentada el 1 de junio.", "La solicitud se puede presentar después del 1 de junio."], "*sein + zu* = obligación: debe presentarse."),
        ch(2, "Elegí la palabra.", "Gegen den Bescheid kann ___ eingelegt werden.", "Widerspruch", ["Widerspruch", "Antrag", "Anlage"], "*Widerspruch einlegen* = impugnar."),
        ch(2, "¿Qué significa en alemán llano?", "Die Erstattung erfolgt innerhalb von vier Wochen.", "Sie bekommen das Geld spätestens in vier Wochen zurück.", ["Sie bekommen das Geld spätestens in vier Wochen zurück.", "Sie müssen das Geld spätestens in vier Wochen zahlen.", "Sie bekommen spätestens in vier Wochen einen Termin."], "*die Erstattung* = el reintegro; *erfolgen* = realizarse."),
        ch(2, "¿Qué significa *z. Hd.*?", "Weber GmbH, z. Hd. Frau Schulz", "a la atención de", ["a la atención de", "por orden de", "entre otras cosas"], "*z. Hd.* = *zu Händen*."),
        ch(2, "Elegí la forma correcta.", "bezüglich ___ Anfrage vom 3. Mai", "Ihrer", ["Ihrer", "Ihre", "Ihren"], "*bezüglich* + genitivo: *Ihrer Anfrage*."),
        ch(2, "Elegí la forma correcta.", "gemäß ___ Vertrag", "dem", ["dem", "des", "den"], "*gemäß* + dativo: *gemäß dem Vertrag*."),
        ch(2, "Leé de atrás para adelante. ¿Qué es?", "die Aufenthaltserlaubnis", "el permiso de residencia", ["el permiso de residencia", "la estadía permitida en un hotel", "la residencia de estudiantes"], "*Aufenthalt* (residencia) + *Erlaubnis* (permiso)."),
        cz(2, "Escribí la palabra («número de expediente»).", "Bitte geben Sie stets das ___ an.", "Aktenzeichen", note="*das Aktenzeichen* (Az.). " + MAY),
        cz(2, "Escribí la palabra.", "Wir setzen Sie hiermit in ___, dass Ihr Antrag bewilligt wurde.", "Kenntnis", note="*jemanden in Kenntnis setzen* = informar. " + MAY),
        cz(2, "Escribí *beifügen* en la construcción *sein + zu*.", "Die Unterlagen sind dem Antrag ___.", "beizufügen", note="Separable: el *zu* va en el medio, *bei·zu·fügen*."),
        cz(2, "Escribí el artículo en genitivo.", "Der Widerspruch ist innerhalb ___ Monats einzulegen.", "eines", note="*innerhalb* + genitivo: *eines Monats*."),
        tr(2, "Su solicitud fue rechazada.", "Ihr Antrag wurde abgelehnt.", ["Ihr Antrag wurde abgelehnt.", "Ihr Antrag ist abgelehnt worden."], "Pasiva: *wurde abgelehnt*. *Ihr* (usted) con mayúscula."),
        ty(2, "Pasá a alemán llano, con *müssen* y *Sie*.", "Der Antrag ist bis Freitag einzureichen.", "Sie müssen den Antrag bis Freitag einreichen.",
           V("Sie müssen den Antrag bis Freitag ", ["einreichen", "abgeben"], ".")
           + ["Der Antrag muss bis Freitag eingereicht werden.", "Der Antrag muss bis Freitag abgegeben werden."],
           "*sein + zu* = *müssen* (con sentido pasivo)."),
        ty(2, "Escribí la palabra completa.", "ggf.", "gegebenenfalls", note="*ggf.* = *gegebenenfalls*: en caso de ser necesario."),
        tr(2, "En el adjunto encontrará una copia de la factura.", "In der Anlage finden Sie eine Kopie der Rechnung.",
           V(["In der Anlage", "Anbei", "Als Anlage", "Im Anhang"], " ", ["finden", "erhalten"], " Sie eine Kopie der Rechnung."),
           "*in der Anlage* o *anbei* = adjunto. En un mail, también *im Anhang*."),
        # parte 1 — infinitivo perfecto con zu
        ch(1, "Elegí la forma correcta.", "Wir bedauern, Ihre Anfrage nicht früher ___.", "beantwortet zu haben", ["beantwortet zu haben", "zu haben beantwortet", "zu beantworten haben"], "Algo que ya pasó: participio + *zu haben*, todo al final. El castellano «haber respondido» va en el orden inverso."),
        cz(1, "Escribí el auxiliar en infinitivo (*haben* o *sein*).", "Ich bin froh, die Prüfung bestanden zu ___.", "haben", note="*Ich habe bestanden* → *bestanden zu haben*: el mismo auxiliar que en el Perfekt."),
        tr(1, "Lamento no haberle escrito antes. (formal)", "Ich bedauere, Ihnen nicht früher geschrieben zu haben.", ["Ich bedauere, Ihnen nicht früher geschrieben zu haben.", "Ich bedauere, Ihnen nicht eher geschrieben zu haben.", "Ich bedauere, Ihnen nicht schon früher geschrieben zu haben.", "Es tut mir leid, Ihnen nicht früher geschrieben zu haben.", "Ich bedauere, dass ich Ihnen nicht früher geschrieben habe.", "Es tut mir leid, dass ich Ihnen nicht früher geschrieben habe.", "Ich bedaure, Ihnen nicht früher geschrieben zu haben.", "Ich bedaure, Ihnen nicht eher geschrieben zu haben.", "Ich bedaure, Ihnen nicht schon früher geschrieben zu haben.", "Ich bedaure, dass ich Ihnen nicht früher geschrieben habe."], "Mismo sujeto y algo que ya pasó: *geschrieben zu haben*, al final. Con *dass* también vale: *dass ich Ihnen nicht früher geschrieben habe*."),
        # parte 1 — repaso: preguntas indirectas en cartas (ob / wenn / W-)
        ch(1, "Elegí el conector.", "Ich möchte wissen, ___ mein Antrag schon bearbeitet wurde.", "ob", ["ob", "wenn", "dass"], "«si ya se tramitó» es una pregunta de sí o no → *ob*. *wenn* es «si» de condición."),
        tr(1, "Le agradecería que me dijera si el formulario está completo. (formal)", "Ich wäre Ihnen dankbar, wenn Sie mir sagen könnten, ob das Formular vollständig ist.", ["Ich wäre Ihnen dankbar, wenn Sie mir sagen könnten, ob das Formular vollständig ist.", "Ich wäre Ihnen dankbar, wenn Sie mir mitteilen könnten, ob das Formular vollständig ist.", "Ich wäre Ihnen dankbar, wenn Sie mir sagen würden, ob das Formular vollständig ist.", "Ich wäre Ihnen dankbar, wenn Sie mir mitteilen würden, ob das Formular vollständig ist.", "Ich wäre Ihnen sehr dankbar, wenn Sie mir sagen könnten, ob das Formular vollständig ist.", "Ich wäre Ihnen sehr dankbar, wenn Sie mir mitteilen könnten, ob das Formular vollständig ist."], "Las dos clases de «si» juntas: *wenn* (condición de cortesía) y *ob* (pregunta). Las dos con el verbo al final."),
        ty(1, "Pasá a pregunta indirecta formal, empezando con *Könnten Sie mir mitteilen, …*", "Wann bekomme ich den Bescheid?", "Könnten Sie mir mitteilen, wann ich den Bescheid bekomme?", ["Könnten Sie mir mitteilen, wann ich den Bescheid bekomme?", "Könnten Sie mir mitteilen, wann ich den Bescheid erhalte?", "Könnten Sie mir mitteilen wann ich den Bescheid bekomme?"], "La palabra W se queda (*wann*) y el verbo pasa al final: *wann ich den Bescheid bekomme*."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Ich beziehe mich zu Ihrem Schreiben vom 3. Mai.", "zu Ihrem", "auf Ihr", "preposición", "*sich beziehen auf* + acusativo: *Ich beziehe mich auf Ihr Schreiben*. Al cambiar la preposición cambia el caso: de *Ihrem* (dativo) a *Ihr* (acusativo neutro)."),
        fx(1, "Sollten Sie Fragen haben, Sie können mich gern anrufen.", "Sie können", "können Sie", "orden", "*Sollten Sie Fragen haben* ocupa la posición 1 (es como una oración con *wenn*), así que la principal sigue con el verbo: *…, können Sie mich gern anrufen*."),
        fx(1, "Ich freue mich, Sie persönlich kennengelernt zu sein.", "zu sein", "zu haben", "auxiliar", "El infinitivo pasado usa el auxiliar del Perfekt: *Ich habe Sie kennengelernt*, así que *kennengelernt zu haben*. *zu sein* es para verbos con *sein*: *froh, angekommen zu sein*."),
        # dictado
        di(1, "Hiermit beantrage ich einen neuen Termin bei Ihrem Sachbearbeiter.", note="*einen neuen Termin*: acusativo masculino, *-en* en las dos palabras. *bei Ihrem Sachbearbeiter*: *bei* pide dativo, con *-em*."),
        di(2, "Bitte fügen Sie dem Antrag eine Kopie Ihres Ausweises bei.", note="*beifügen* + dativo: *dem Antrag* (*-m*). *Ihres Ausweises*: genitivo masculino, *-es* en el posesivo y en el sustantivo. *bei* va al final: es separable."),
        # repaso intercalado
        cz(2, "Escribí el artículo.", "Das Formular liegt schon auf ___ Schreibtisch des Sachbearbeiters.", "dem", note="Repaso (semana 14): *liegen* es un estado (¿dónde?): dativo, *auf dem Schreibtisch*. Con *legen* (lo ponés ahí) sería *auf den Schreibtisch*."),
        cz(1, "Escribí *wurde* o *würde*.", "Ich ___ mich freuen, wenn Sie mir bald antworten könnten.", "würde", note="Repaso (semana 25): cortesía = Konjunktiv II, *würde* + infinitivo (con *ü*). *wurde* es pasado: «me alegré». En una carta formal, esa diéresis es la diferencia entre pedir y contar."),
        cz(1, "Escribí la palabra (da- + preposición).", "Ich möchte Sie ___ hinweisen, dass die Frist morgen endet.", "darauf", note="Repaso (semana 22): *hinweisen auf* + una oración con *dass* → *darauf hinweisen, dass …*. El *da(r)-* anuncia la oración que viene."),
        tr(2, "Cuando llegó la carta, el plazo ya había vencido. (vencer un plazo: ablaufen)", "Als der Brief ankam, war die Frist schon abgelaufen.", [a + b for a in ("Als der Brief ankam, ", "Als der Brief kam, ", "Als das Schreiben ankam, ") for b in ("war die Frist schon abgelaufen.", "war die Frist bereits abgelaufen.")], "Repaso (semanas 21 y 28): una vez en el pasado → *als*. Lo anterior va en Plusquamperfekt con *sein* (*war … abgelaufen*), porque *ablaufen* no tiene objeto."),
        # producción
        ty(0, "Empezá un reclamo formal en dos oraciones: que te referís a la factura del 3 de mayo y que por la presente solicitás el reembolso del importe (con *hiermit*).", "(Reclamo por una factura)", "Ich beziehe mich auf Ihre Rechnung vom 3. Mai. Hiermit beantrage ich die Erstattung des Betrags.",
           [a + " " + b for a in ("Ich beziehe mich auf Ihre Rechnung vom 3. Mai.", "Ich schreibe Ihnen bezüglich Ihrer Rechnung vom 3. Mai.", "Ich beziehe mich auf die Rechnung vom 3. Mai.", "Ich schreibe Ihnen wegen Ihrer Rechnung vom 3. Mai.")
            for b in ("Hiermit beantrage ich die Erstattung des Betrags.", "Hiermit beantrage ich die Erstattung des Betrages.", "Hiermit beantrage ich die Rückerstattung des Betrags.", "Hiermit fordere ich die Erstattung des Betrags.", "Hiermit bitte ich um die Erstattung des Betrags.")],
           "*sich beziehen auf* + acusativo (*Ihre Rechnung*), o *bezüglich* + genitivo (*Ihrer Rechnung*). *Hiermit* ocupa la posición 1, así que sigue el verbo: *beantrage ich*. *des Betrags*: genitivo."),
    ],
}
