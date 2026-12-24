# -*- coding: utf-8 -*-
"""Semana 38 — Die Lösung des Problems (B2): nominalización, estilo verbal y nominal, preposiciones en lugar de subordinadas."""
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

WEEK = {
    "week": 38,
    "title": "Die Lösung des Problems",
    "level": "B2",
    "focus": "El alemán de la ciencia y la técnica habla con sustantivos: lo que en la charla es un verbo, en el informe es una *-ung* con un genitivo.",
    "fare": "Leer y escribir textos de divulgación, informes y resúmenes, pasando de un estilo al otro: de la subordinada a la preposición y de vuelta.",
    "tema": "Nominalización: verbo → sustantivo (das Lesen, die Lösung, der Anstieg), sujeto y objeto en genitivo, adverbio → adjetivo, preposiciones nominales (bei, nach, vor, während, seit, wegen, trotz, zu, durch)",
    "keys": [
        "Estilo verbal: *Man löst das Problem.* Estilo nominal: *die Lösung des Problems*.",
        "El objeto (y el sujeto de un verbo sin objeto) pasa a **genitivo**: *der Anstieg der Preise*.",
        "El adverbio pasa a adjetivo declinado: *schnell steigen → der schnelle Anstieg*.",
        "El agente va con *durch*; un pronombre se vuelve posesivo: *wir entscheiden → unsere Entscheidung*.",
        "*wenn → bei*, *nachdem → nach*, *bevor → vor*, *weil → wegen*, *obwohl → trotz*, *um … zu → zum / zur*, *indem → durch*.",
        "Los infinitivos sustantivados son neutros (*das Lesen*); los de *-ung*, femeninos.",
    ],
    "lesson": {
        "intro": "*Nach der Auswertung der Daten…* Así empieza cualquier informe alemán. El estilo nominal parece un bloque de cemento, pero se arma con pocas reglas, y conocerlas te permite leerlo y desarmarlo.",
        "parts": [
            {"h": "Del verbo al sustantivo", "blocks": [0, 1]},
            {"h": "Sujeto, objeto y adverbio en el estilo nominal", "blocks": [2, 3]},
            {"h": "Preposiciones en lugar de subordinadas", "blocks": [4, 5, 6]},
        ],
        "blocks": [
            {
                "h": "Estilo verbal y estilo nominal",
                "r": "En la conversación contamos con **verbos** y subordinadas: *Nachdem wir die Daten ausgewertet hatten, …* En textos científicos, técnicos y administrativos se prefiere el **estilo nominal**: la acción se vuelve un sustantivo y la subordinada, una frase con preposición: *Nach der Auswertung der Daten …* Dice lo mismo, en menos palabras y con un tono más impersonal.",
                "table": {"head": ["Estilo verbal", "Estilo nominal"], "rows": [
                    ["Man löst das Problem.", "die Lösung des Problems"],
                    ["Die Preise steigen stark.", "der starke Anstieg der Preise"],
                    ["Wenn man das Gerät benutzt, …", "Bei der Benutzung des Geräts …"],
                    ["Weil die Kosten hoch sind, …", "Wegen der hohen Kosten …"],
                ]},
                "ex": [
                    ["Nachdem die Forscher die Proben untersucht hatten, veröffentlichten sie die Ergebnisse.", "Después de que los investigadores analizaron las muestras, publicaron los resultados."],
                    ["*Nach der Untersuchung der Proben* veröffentlichten die Forscher die Ergebnisse.", "Tras el análisis de las muestras, los investigadores publicaron los resultados."],
                ],
                "warn": "El castellano formal también nominaliza («tras el análisis de las muestras»), pero el alemán lo lleva mucho más lejos. No es un error de estilo: en un informe, escribir todo con subordinadas suena a charla.",
                "tip": "Para **entender** una frase nominal, preguntate: ¿qué verbo hay escondido en el sustantivo? ¿Quién hace qué? Y armá mentalmente la oración verbal.",
                "q": [
                    q("¿Cuál está en estilo nominal?", "Nach der Auswertung der Daten …", ["Nach der Auswertung der Daten …", "Nachdem wir die Daten ausgewertet hatten, …", "Wir werten die Daten aus, dann …"],
                      why="La acción es un sustantivo, *die Auswertung*, y no hay ningún verbo conjugado."),
                    q("¿Dónde es más típico el estilo nominal?", "en un informe técnico", ["en un informe técnico", "en un chat con amigos", "en una charla en un bar"],
                      why="El estilo nominal es de lo escrito y técnico. Con amigos se cuenta con verbos."),
                ],
            },
            {
                "h": "Cómo se forma el sustantivo",
                "r": "Hay cinco caminos frecuentes. El **infinitivo sustantivado** sirve con casi cualquier verbo y siempre es **neutro**. Los sustantivos en **-ung** son femeninos. Muchos verbos dan un sustantivo de **raíz**, masculino y a veces con cambio vocálico. Otros terminan en **-e** o en **-ion** (femeninos).",
                "table": {"head": ["Tipo", "Verbo", "Sustantivo"], "rows": [
                    ["infinitivo (das)", "lesen, messen, sinken", "das Lesen, das Messen, das Sinken"],
                    ["-ung (die)", "lösen, entwickeln, untersuchen", "die Lösung, die Entwicklung, die Untersuchung"],
                    ["raíz (der)", "ansteigen, verbrauchen, beginnen", "der Anstieg, der Verbrauch, der Beginn"],
                    ["-e (die)", "suchen, zunehmen, abnehmen", "die Suche, die Zunahme, die Abnahme"],
                    ["-ion (die)", "produzieren, reagieren", "die Produktion, die Reaktion"],
                ]},
                "ex": [
                    ["Das *Messen* der Temperatur dauert nur eine Minute.", "Medir la temperatura lleva solo un minuto."],
                    ["Die *Entwicklung* des Impfstoffs hat zwei Jahre gedauert.", "El desarrollo de la vacuna llevó dos años."],
                    ["Der *Verbrauch* von Strom ist gestiegen.", "Subió el consumo de electricidad."],
                ],
                "warn": "No todo verbo admite *-ung*: «die Verbrauchung» o «die Analysierung» no se usan. Si no conocés el sustantivo, el infinitivo sustantivado (*das Analysieren*) casi siempre funciona, aunque suena menos técnico.",
                "more": [
                    "Algunos sustantivos son irregulares: *verlieren → der Verlust*, *schützen → der Schutz*, *fallen → der Fall*, *zurückgehen → der Rückgang*.",
                    "La semana que viene vas a ver en detalle los sufijos *-ung, -heit, -keit, -schaft*.",
                ],
                "q": [
                    q("¿Qué artículo lleva *Forschen*?", "das", ["das", "die", "der"],
                      why="Un infinitivo hecho sustantivo es siempre neutro: *das Forschen*, el investigar."),
                    q("El sustantivo de *ansteigen* es…", "der Anstieg", ["der Anstieg", "die Steigung", "das Anstieg"],
                      why="Es la raíz del verbo sin nada, y esos sustantivos son masculinos: *der Anstieg*. *die Steigung* es la pendiente."),
                ],
            },
            {
                "h": "El objeto y el sujeto pasan a genitivo",
                "r": "Al nominalizar, el **objeto directo** del verbo pasa a **genitivo**: *Man untersucht die Proben → die Untersuchung der Proben*. Si el verbo no tiene objeto, el que pasa a genitivo es el **sujeto**: *Die Temperatur steigt → der Anstieg der Temperatur*. Cuando hay los dos, el objeto se queda con el genitivo y el agente va con **durch** + acusativo.",
                "table": {"head": ["Verbal", "Nominal"], "rows": [
                    ["Man untersucht die Proben.", "die Untersuchung der Proben"],
                    ["Die Temperatur steigt.", "der Anstieg der Temperatur"],
                    ["Fleming entdeckte das Penicillin.", "die Entdeckung des Penicillins durch Fleming"],
                    ["Wir entscheiden.", "unsere Entscheidung"],
                    ["Man produziert Autos.", "die Produktion von Autos"],
                ]},
                "ex": [
                    ["die Lösung *des* Problem*s*", "la solución del problema"],
                    ["die Erfindung *des* Telefon*s* durch Bell", "la invención del teléfono por parte de Bell"],
                    ["*Marie Curies* Entdeckung", "el descubrimiento de Marie Curie"],
                ],
                "warn": "En castellano todo va con «de»: «el descubrimiento del virus de los investigadores» es ambiguo. En alemán, el genitivo es para el objeto y el agente va con *durch*. Y un plural sin artículo no puede ir en genitivo solo: *die Produktion von Autos*, no «die Produktion Autos». Con un adjetivo sí, y es él quien lleva la marca, *-er*: *die Produktion **neuer** Autos*, *der Wert **alter** Briefe*.",
                "tip": "Un pronombre sujeto se vuelve posesivo: *er forscht → seine Forschung*, *sie entscheiden → ihre Entscheidung*.",
                "q": [
                    q("*Man löst das Problem* →", "die Lösung des Problems", ["die Lösung des Problems", "die Lösung das Problem", "die Lösung dem Problem"],
                      why="El objeto del verbo pasa a genitivo: *des Problems*, con *-s*."),
                    q("*Man testet Medikamente* →", "das Testen von Medikamenten", ["das Testen von Medikamenten", "das Testen Medikamente", "das Testen der Medikamenten"],
                      why="Un plural sin artículo no puede mostrar el genitivo: va con *von*, *von Medikamenten*."),
                ],
            },
            {
                "h": "El adverbio se vuelve adjetivo; la preposición se queda",
                "r": "Lo que en la oración verbal es un **adverbio** pasa a ser un **adjetivo declinado** delante del sustantivo: *Die Preise steigen schnell → der schnelle Anstieg der Preise*. Los complementos con **preposición** se mantienen (a veces con otra preposición): *teilnehmen an → die Teilnahme an*, *sich interessieren für → das Interesse an*.",
                "ex": [
                    ["Die Technik entwickelt sich rasant. → die *rasante* Entwicklung der Technik", "La técnica avanza a toda velocidad. → el vertiginoso desarrollo de la técnica"],
                    ["Die Firma reagiert schnell auf die Kritik. → die *schnelle* Reaktion der Firma *auf* die Kritik", "la rápida reacción de la empresa a las críticas"],
                    ["Viele Studierende nehmen am Kurs teil. → die Teilnahme *vieler* Studierender *am* Kurs", "la participación de muchos estudiantes en el curso"],
                    ["Das Gerät ist zuverlässig. → die *Zuverlässigkeit* des Geräts", "la fiabilidad del aparato"],
                ],
                "warn": "El adjetivo se declina como siempre: *der schnelle Anstieg*, pero *ein schneller Anstieg* y *wegen des schnellen Anstiegs*. No lo dejes sin terminación como el adverbio.",
                "more": ["Un adjetivo con *sein* también se nominaliza, con *-heit / -keit*: *Das Gerät ist sicher → die Sicherheit des Geräts*."],
                "q": [
                    q("*Die Kosten steigen deutlich* →", "der deutliche Anstieg der Kosten", ["der deutliche Anstieg der Kosten", "der deutlich Anstieg der Kosten", "der Anstieg deutlich der Kosten"]),
                    q("*Sie interessiert sich für Chemie* → ihr Interesse ___ Chemie", "an", ["an", "von", "zu"]),
                ],
            },
            {
                "h": "Cuándo: bei, nach, vor, während, seit",
                "r": "Las subordinadas temporales tienen su preposición nominal. El sustantivo va con artículo y en el caso que pide la preposición: *bei, nach, vor, seit* + dativo; *während* + genitivo.",
                "table": {"head": ["Subordinada", "Preposición", "Ejemplo nominal"], "rows": [
                    ["wenn / als", "bei", "bei der Benutzung des Geräts"],
                    ["nachdem", "nach", "nach der Auswertung der Daten"],
                    ["bevor", "vor", "vor dem Beginn des Versuchs"],
                    ["während", "während", "während der Messung"],
                    ["seit(dem)", "seit", "seit der Gründung der Firma"],
                ]},
                "ex": [
                    ["Wenn man das Gerät reinigt, muss man den Stecker ziehen. → *Bei der Reinigung* des Geräts muss man den Stecker ziehen.", "Al limpiar el aparato, hay que desenchufarlo."],
                    ["Bevor das Medikament zugelassen wird, wird es getestet. → *Vor der Zulassung* wird das Medikament getestet.", "Antes de su aprobación, el medicamento se prueba."],
                    ["Seit die Firma gegründet wurde, … → *Seit der Gründung* der Firma …", "Desde la fundación de la empresa …"],
                ],
                "warn": "*bei* no es solo «en lo de»: en estilo nominal es nuestro «al» + infinitivo: «al limpiar» = *bei der Reinigung*. Y *nach* + sustantivo es «después de / tras»: *nach dem Essen*.",
                "tip": "Con *vor* y *nach*, a veces el artículo desaparece en el estilo técnico: *vor Beginn des Versuchs*, *nach Ende der Messung*.",
                "q": [
                    q("*Nachdem die Daten ausgewertet waren* → ___ der Auswertung der Daten", "Nach", ["Nach", "Vor", "Bei"],
                      why="*Nachdem* + verbo pasa a *nach* + sustantivo. *Bei* es para lo que pasa a la vez."),
                    q("*Wenn man das Gerät benutzt* → ___ der Benutzung des Geräts", "Bei", ["Bei", "Seit", "Nach"]),
                ],
            },
            {
                "h": "Por qué, para qué, cómo: wegen, trotz, zu, durch, ohne",
                "r": "Causa, concesión, finalidad y modo también se condensan. *wegen* y *trotz* van con genitivo; *zu* (casi siempre contraído: *zum, zur*), *durch* y *ohne* conservan su caso de siempre.",
                "table": {"head": ["Subordinada", "Preposición", "Ejemplo nominal"], "rows": [
                    ["weil", "wegen (+ gen.)", "wegen der hohen Kosten"],
                    ["obwohl", "trotz (+ gen.)", "trotz der guten Ergebnisse"],
                    ["um … zu / damit", "zu (+ dat.)", "zum Schutz der Umwelt"],
                    ["indem", "durch (+ ac.)", "durch die Analyse der Daten"],
                    ["ohne dass / ohne … zu", "ohne (+ ac.)", "ohne vorherige Prüfung"],
                    ["falls / wenn", "bei (+ dat.)", "bei Regen"],
                ]},
                "ex": [
                    ["Weil die Nachfrage gestiegen ist, … → *Wegen der gestiegenen Nachfrage* …", "Por el aumento de la demanda …"],
                    ["Obwohl es viel Kritik gab, … → *Trotz der vielen Kritik* …", "Pese a las muchas críticas …"],
                    ["Um Energie einzusparen, … → *Zur Einsparung* von Energie …", "Para ahorrar energía …"],
                    ["Indem man Abfall trennt, … → *Durch die Trennung* von Abfall …", "Separando la basura …"],
                ],
                "warn": "*zum* va con sustantivos masculinos y neutros (*zum Schutz, zum Testen*); *zur*, con femeninos (*zur Einsparung, zur Lösung*). Fijate en el género del sustantivo, no en el verbo.",
                "q": [
                    q("*Obwohl die Ergebnisse gut sind* → ___ der guten Ergebnisse", "Trotz", ["Trotz", "Wegen", "Während"]),
                    q("*Um das Problem zu lösen* → ___ Lösung des Problems", "Zur", ["Zur", "Zum", "Beim"],
                      why="*um … zu* pasa a *zu* + sustantivo, y *die Lösung* es femenina: *zur Lösung*."),
                ],
            },
            {
                "h": "Desarmar el estilo nominal",
                "r": "Leer bien un texto técnico es, muchas veces, **volver al estilo verbal**: buscás el verbo escondido en el sustantivo, el genitivo te da el objeto (o el sujeto) y la preposición te dice qué conector usar. Al escribir, mezclá: una frase nominal por oración suele alcanzar.",
                "ex": [
                    ["*Trotz intensiver Forschung* gibt es noch kein Medikament.", "Obwohl man intensiv forscht, gibt es noch kein Medikament."],
                    ["*Bei steigender Temperatur* dehnt sich das Metall aus.", "Wenn die Temperatur steigt, dehnt sich das Metall aus."],
                    ["*Nach erfolgreicher Prüfung* erhalten Sie ein Zertifikat.", "Nachdem Sie die Prüfung erfolgreich bestanden haben, erhalten Sie ein Zertifikat."],
                ],
                "warn": "Una cadena de genitivos (*die Ergebnisse der Untersuchung der Proben des Labors*) es correcta, pero difícil de leer. En tu propio texto, cortala con una subordinada.",
                "tip": "Los *Nomen-Verb-Verbindungen* de la semana 32 son primos del estilo nominal: *zur Verfügung stellen* en vez de *geben*, *eine Entscheidung treffen* en vez de *entscheiden*.",
                "q": [
                    q("*Bei steigender Temperatur* = …", "Wenn die Temperatur steigt", ["Wenn die Temperatur steigt", "Obwohl die Temperatur steigt", "Bevor die Temperatur steigt"]),
                    q("*Durch die Analyse der Daten* = …", "Indem man die Daten analysiert", ["Indem man die Daten analysiert", "Obwohl man die Daten analysiert", "Nachdem man die Daten analysiert"],
                      why="*durch* dice con qué medio, y con un verbo eso es *indem*. *obwohl* sería «aunque»."),
                ],
            },
        ],
    },
    "vocab": [
        ["die Forschung", "la investigación (científica)", "Die Forschung braucht mehr Geld."],
        ["erforschen", "investigar, explorar", "Die Wissenschaftler erforschen das Klima."],
        ["der Wissenschaftler", "el científico", "Der Wissenschaftler hat ein neues Virus entdeckt."],
        ["die Untersuchung", "el estudio, el análisis, el examen", "Die Untersuchung der Proben dauert eine Woche."],
        ["die Entdeckung", "el descubrimiento", "Die Entdeckung des Penicillins war ein Zufall."],
        ["das Labor", "el laboratorio", "Die Proben werden im Labor untersucht."],
        ["der Fortschritt", "el progreso, el avance", "Die Medizin hat große Fortschritte gemacht."],
        ["das Ergebnis", "el resultado", "Die Ergebnisse der Studie sind überraschend."],
        ["die Probe", "la muestra; el ensayo", "Das Labor untersucht die Proben."],
        ["die Messung", "la medición", "Während der Messung darf man nichts berühren."],
        ["die Auswertung", "la evaluación, el análisis (de datos)", "Nach der Auswertung der Daten schreiben wir den Bericht."],
        ["der Anstieg", "el aumento, la suba", "Der Anstieg der Temperatur ist gefährlich."],
        ["der Rückgang", "la baja, la disminución", "Man beobachtet einen Rückgang der Arbeitslosigkeit."],
        ["der Verbrauch", "el consumo", "Der Verbrauch von Strom ist gestiegen."],
        ["die Herstellung", "la fabricación, la producción", "Die Herstellung von Batterien braucht viel Energie."],
        ["die Zulassung", "la aprobación, la habilitación", "Vor der Zulassung wird das Medikament getestet."],
    ],
    "items": [
        # parte 0 — del verbo al sustantivo
        ch(0, "Elegí el sustantivo.", "lösen →", "die Lösung", ["die Lösung", "die Löse", "das Lösung"], "*-ung* + femenino: *die Lösung*."),
        ch(0, "Elegí el sustantivo.", "ansteigen →", "der Anstieg", ["der Anstieg", "die Steigung", "das Anstieg"], "Sustantivo de raíz, masculino y con cambio vocálico: *der Anstieg*."),
        ch(0, "Elegí el artículo.", "___ Untersuchung", "die", ["die", "der", "das"], "Los sustantivos con el sufijo *-ung* (verbo + *-ung*) son femeninos (ojo: *der Sprung, der Schwung* no llevan sufijo)."),
        ch(0, "Elegí el artículo.", "___ Lesen ist anstrengend.", "das", ["das", "die", "der"], "Infinitivo sustantivado: siempre neutro."),
        ch(0, "Elegí el sustantivo.", "verbrauchen →", "der Verbrauch", ["der Verbrauch", "der Verbraucher", "das Verbrauch"], "Sustantivo de raíz: *der Verbrauch*."),
        ch(0, "Elegí el sustantivo.", "analysieren →", "die Analyse", ["die Analyse", "die Analytik", "das Analyse"], "*die Analyse*, femenina. *die Analytik* es la disciplina o el método."),
        ch(0, "¿Cuál está en estilo nominal?", "(Después de evaluar los datos …)", "Nach der Auswertung der Daten …", ["Nach der Auswertung der Daten …", "Nachdem wir die Daten ausgewertet hatten, …", "Wir haben die Daten ausgewertet und …"], "Preposición + sustantivo + genitivo: estilo nominal."),
        ty(0, "Escribí el sustantivo de entwickeln (no el infinitivo sustantivado), con der, die o das.", "entwickeln →", "die Entwicklung", note="*-ung*, femenino. " + MAY),
        ty(0, "Escribí el sustantivo de entdecken (no el infinitivo sustantivado), con der, die o das.", "entdecken →", "die Entdeckung", note="*-ung*, femenino. " + MAY),
        ty(0, "Escribí el sustantivo de herstellen (no el infinitivo sustantivado), con der, die o das.", "herstellen →", "die Herstellung", note="*-ung*, femenino; el prefijo se queda pegado. " + MAY),
        ty(0, "Escribí el sustantivo de beginnen (no el infinitivo sustantivado), con der, die o das.", "beginnen →", "der Beginn", note="Sustantivo de raíz, masculino. " + MAY),
        ty(0, "Escribí el sustantivo de zunehmen (no el infinitivo sustantivado), con der, die o das.", "zunehmen →", "die Zunahme", note="Terminación *-e*, femenino: *die Zunahme* (y *die Abnahme*). " + MAY),
        ty(0, "Escribí el sustantivo de schützen (no el infinitivo sustantivado), con der, die o das.", "schützen →", "der Schutz", note="Sustantivo de raíz, masculino. " + MAY),
        ty(0, "Escribí el sustantivo de produzieren (no el infinitivo sustantivado), con der, die o das.", "produzieren →", "die Produktion", note="*-ieren* → *-ion*, femenino. " + MAY),
        ty(0, "Escribí el sustantivo de verlieren (no el infinitivo sustantivado), con der, die o das.", "verlieren →", "der Verlust", note="Irregular: *der Verlust*. " + MAY),
        li(0, "die Erfindung", ["die Erfindung", "die Empfindung", "die Entfernung"], "*die Erfindung* (el invento) viene de *erfinden*."),
        # parte 1 — genitivo, durch, posesivo, adjetivo
        ch(1, "Nominalizá.", "Man löst das Problem. →", "die Lösung des Problems", ["die Lösung des Problems", "die Lösung das Problem", "die Lösung dem Problem"], "El objeto pasa a genitivo: *des Problems*."),
        ch(1, "Nominalizá.", "Die Preise steigen schnell. →", "der schnelle Anstieg der Preise", ["der schnelle Anstieg der Preise", "der schnell Anstieg der Preise", "der Anstieg schnell der Preise"], "Adverbio → adjetivo declinado delante del sustantivo."),
        ch(1, "Nominalizá.", "Fleming entdeckte das Penicillin. →", "die Entdeckung des Penicillins durch Fleming", ["die Entdeckung des Penicillins durch Fleming", "die Entdeckung des Penicillins von Flemings", "die Entdeckung das Penicillin durch Fleming"], "Objeto en genitivo; el agente, con *durch*."),
        ch(1, "Nominalizá.", "Man produziert Autos. →", "die Produktion von Autos", ["die Produktion von Autos", "die Produktion Autos", "die Produktion aus Autos"], "Plural sin artículo: *von* + dativo."),
        ch(1, "Nominalizá.", "Wir entscheiden. →", "unsere Entscheidung", ["unsere Entscheidung", "die Entscheidung uns", "die Entscheidung von wir"], "Pronombre sujeto → posesivo."),
        ch(1, "Nominalizá.", "Viele Studierende nehmen am Kurs teil. →", "die Teilnahme vieler Studierender am Kurs", ["die Teilnahme vieler Studierender am Kurs", "die Teilnahme vieler Studierender des Kurses", "die Teilnahme viele Studierende am Kurs"], "Sujeto en genitivo (*vieler Studierender*); la preposición *an* se queda."),
        cz(1, "Escribí el artículo definido (el, la, los) en genitivo.", "Man untersucht die Proben. → die Untersuchung ___ Proben", "der", note="Plural con artículo: genitivo *der*."),
        cz(1, "Escribí el artículo en genitivo.", "Man entwickelt ein neues Medikament. → die Entwicklung ___ neuen Medikaments", "eines", note="*ein Medikament* → genitivo *eines neuen Medikaments*."),
        cz(1, "Escribí el artículo definido (el, la, los) en genitivo.", "Die Arbeitslosigkeit geht zurück. → der Rückgang ___ Arbeitslosigkeit", "der", note="Verbo sin objeto: el sujeto (femenino) pasa a genitivo, *der*."),
        cz(1, "Escribí la preposición del agente.", "Die Studenten messen die Temperatur. → die Messung der Temperatur ___ die Studenten", "durch", note="Con objeto en genitivo, el agente va con *durch*."),
        cz(1, "Escribí el adjetivo declinado.", "Die Technik entwickelt sich rasant. → die ___ Entwicklung der Technik", "rasante", note="*die* + adjetivo en nominativo singular: *-e*."),
        cz(1, "Escribí la preposición.", "Sie interessiert sich für Physik. → ihr Interesse ___ Physik", "an", ["an", "fuer", "für"], "Lo más usual: *das Interesse an*; *für* también se oye."),
        ty(1, "Nominalizá (con der, die o das).", "Die Temperatur steigt.", "der Anstieg der Temperatur", ["der Anstieg der Temperatur", "das Steigen der Temperatur", "der Temperaturanstieg"], "Sujeto de un verbo sin objeto → genitivo."),
        ty(1, "Nominalizá (con der, die o das).", "Man wertet die Daten aus.", "die Auswertung der Daten", ["die Auswertung der Daten", "die Datenauswertung", "das Auswerten der Daten"], note="*auswerten → die Auswertung*; objeto en genitivo."),
        ty(1, "Nominalizá (con der, die o das).", "Das Gerät ist zuverlässig.", "die Zuverlässigkeit des Geräts", ["die Zuverlässigkeit des Geräts", "die Zuverlässigkeit des Gerätes"], "Adjetivo con *sein* → *-keit*; el sujeto en genitivo."),
        tr(1, "la investigación del clima", "die Erforschung des Klimas", ["die Erforschung des Klimas", "die Klimaforschung", "die Forschung zum Klima"], "*erforschen* tiene objeto: *das Klima → des Klimas*. O el compuesto *Klimaforschung*."),
        # parte 2 — preposiciones nominales
        ch(2, "Elegí la preposición.", "___ der Benutzung des Geräts muss man Handschuhe tragen. (= Wenn man das Gerät benutzt)", "Bei", ["Bei", "Nach", "Vor"], "*wenn* → *bei*."),
        ch(2, "Elegí la preposición.", "___ der Auswertung der Daten schrieben wir den Bericht. (= Nachdem wir die Daten ausgewertet hatten)", "Nach", ["Nach", "Vor", "Seit"], "*nachdem* → *nach*."),
        ch(2, "Elegí la preposición.", "___ Beginn des Versuchs muss alles sauber sein. (= Bevor der Versuch beginnt)", "Vor", ["Vor", "Nach", "Seit"], "*bevor* → *vor*."),
        ch(2, "Elegí la preposición.", "___ der hohen Kosten wurde das Projekt gestoppt. (= Weil die Kosten hoch waren)", "Wegen", ["Wegen", "Trotz", "Während"], "*weil* → *wegen* + genitivo."),
        ch(2, "Elegí la preposición.", "___ der guten Ergebnisse ist die Chefin unzufrieden. (= Obwohl die Ergebnisse gut sind)", "Trotz", ["Trotz", "Wegen", "Bei"], "*obwohl* → *trotz* + genitivo."),
        ch(2, "Elegí la preposición.", "___ Schutz der Umwelt trennen wir den Müll. (= Um die Umwelt zu schützen)", "Zum", ["Zum", "Zur", "Beim"], "*um … zu* → *zu*; *der Schutz* es masculino: *zum*."),
        cz(2, "Escribí la preposición.", "___ der Messung darf niemand den Raum betreten. (= Solange gemessen wird)", "Während", ["während"], "*während* + genitivo: *während der Messung*."),
        cz(2, "Escribí la preposición.", "___ der Gründung der Firma arbeitet sie dort. (= Seit die Firma gegründet wurde)", "Seit", ["seit"], "*seit(dem)* → *seit* + dativo."),
        cz(2, "Escribí el conector.", "___ es regnet, fällt das Experiment aus. (= Bei Regen fällt das Experiment aus.)", "Wenn", ["Wenn", "Falls"], "*bei Regen* = *wenn / falls es regnet*."),
        cz(2, "Escribí el sustantivo (einsparen).", "Zur ___ von Energie schalten wir die Geräte nachts aus.", "Einsparung", note="*einsparen → die Einsparung*; femenino, por eso *zur*."),
        cz(2, "Escribí la preposición.", "___ die Analyse der Daten fanden sie den Fehler. (= Indem sie die Daten analysierten)", "Durch", ["durch"], "*indem* → *durch* + acusativo."),
        ty(2, "Reescribí en estilo nominal, con *wegen*.", "Weil die Nachfrage steigt, investiert die Firma.", "Wegen der steigenden Nachfrage investiert die Firma.", ["Wegen der steigenden Nachfrage investiert die Firma.", "Die Firma investiert wegen der steigenden Nachfrage.", "Wegen des Anstiegs der Nachfrage investiert die Firma.", "Die Firma investiert wegen des Anstiegs der Nachfrage.", "Wegen steigender Nachfrage investiert die Firma.", "Die Firma investiert wegen steigender Nachfrage."], "*wegen* + genitivo; el verbo principal sigue segundo."),
        ty(2, "Reescribí en estilo nominal, con *vor*.", "Bevor das Medikament zugelassen wird, wird es getestet.", "Vor der Zulassung wird das Medikament getestet.", ["Vor der Zulassung wird das Medikament getestet.", "Vor seiner Zulassung wird das Medikament getestet.", "Das Medikament wird vor der Zulassung getestet.", "Das Medikament wird vor seiner Zulassung getestet.", "Vor der Zulassung des Medikaments wird es getestet.", "Vor der Zulassung des Medikamentes wird es getestet."], "*bevor* → *vor* + dativo; *zulassen → die Zulassung*."),
        ty(2, "Reescribí en estilo verbal, con *obwohl*.", "Trotz der vielen Fehler war der Versuch ein Erfolg.", "Obwohl es viele Fehler gab, war der Versuch ein Erfolg.", ["Obwohl es viele Fehler gab, war der Versuch ein Erfolg.", "Obwohl es viele Fehler gab war der Versuch ein Erfolg.", "Obwohl viele Fehler gemacht wurden, war der Versuch ein Erfolg.", "Obwohl viele Fehler gemacht wurden war der Versuch ein Erfolg.", "Obwohl man viele Fehler gemacht hat, war der Versuch ein Erfolg.", "Obwohl man viele Fehler machte, war der Versuch ein Erfolg.", "Der Versuch war ein Erfolg, obwohl es viele Fehler gab.", "Der Versuch war ein Erfolg, obwohl viele Fehler gemacht wurden.", "Der Versuch war ein Erfolg, obwohl man viele Fehler gemacht hat."], "*trotz* → *obwohl*; después de la subordinada, el verbo principal va primero: *war*."),
        tr(2, "Durante la medición no se puede hablar.", "Während der Messung darf man nicht sprechen.", ["Während der Messung darf man nicht sprechen.", "Während der Messung kann man nicht sprechen.", "Während der Messung darf nicht gesprochen werden.", "Man darf während der Messung nicht sprechen.", "Während der Messung darf man nicht reden."], "*während* + genitivo; prohibición: *darf man nicht*."),
        tr(2, "Después del análisis, los científicos publicaron los resultados.", "Nach der Analyse veröffentlichten die Wissenschaftler die Ergebnisse.", ["Nach der Analyse veröffentlichten die Wissenschaftler die Ergebnisse.", "Nach der Analyse haben die Wissenschaftler die Ergebnisse veröffentlicht.", "Nach der Untersuchung veröffentlichten die Wissenschaftler die Ergebnisse.", "Nach der Untersuchung haben die Wissenschaftler die Ergebnisse veröffentlicht.", "Nach der Auswertung veröffentlichten die Wissenschaftler die Ergebnisse.", "Nach der Auswertung haben die Wissenschaftler die Ergebnisse veröffentlicht."], "*nach* + dativo; después, verbo en posición 2 y el sujeto detrás."),
        # parte 2 — repaso: conectores verbales (semanas 23, 29 y 34) mezclados
        ty(2, "Reescribí en estilo verbal, con *indem*.", "Durch regelmäßiges Üben verbessert man seine Aussprache.", "Indem man regelmäßig übt, verbessert man seine Aussprache.", ["Indem man regelmäßig übt, verbessert man seine Aussprache.", "Man verbessert seine Aussprache, indem man regelmäßig übt."], "*durch* + sustantivo ↔ *indem* + verbo al final («practicando»)."),
        ch(2, "Elegí el conector.", "Die Ergebnisse waren gut. ___ war die Chefin unzufrieden.", "Trotzdem", ["Trotzdem", "Obwohl", "Trotz"], "Adverbio + verbo enseguida (*war die Chefin*) → *Trotzdem*. *obwohl* pediría el verbo al final; *trotz*, un sustantivo."),
        ch(2, "Elegí el conector.", "Wir trennen den Müll, ___ die Umwelt zu schützen.", "um", ["um", "damit", "indem"], "Infinitivo con *zu* y mismo sujeto → *um … zu*."),
        ty(2, "Reescribí en estilo verbal, con *damit*.", "Zur besseren Orientierung der Besucher hängen überall Schilder.", "Damit sich die Besucher besser orientieren können, hängen überall Schilder.", ["Damit sich die Besucher besser orientieren können, hängen überall Schilder.", "Damit die Besucher sich besser orientieren können, hängen überall Schilder.", "Überall hängen Schilder, damit sich die Besucher besser orientieren können.", "Überall hängen Schilder, damit die Besucher sich besser orientieren können.", "Damit sich die Besucher besser orientieren, hängen überall Schilder.", "Überall hängen Schilder, damit sich die Besucher besser orientieren."], "Otro sujeto (los visitantes) → *damit* + verbo al final; después de la coma, verbo de la principal (*hängen*)."),
        tr(2, "El experimento no fue ni barato ni rápido.", "Das Experiment war weder billig noch schnell.", ["Das Experiment war weder billig noch schnell.", "Der Versuch war weder billig noch schnell.", "Das Experiment war weder günstig noch schnell.", "Der Versuch war weder günstig noch schnell."], "«ni … ni» = *weder … noch*, sin otro *nicht*: la doble negación castellana no se copia."),
        ch(2, "Elegí el conector. (tanto … como)", "Für das Projekt brauchen wir ___ mehr Zeit ___ mehr Geld.", "sowohl … als auch", ["sowohl … als auch", "entweder … als auch", "nicht nur … aber auch"], "«tanto … como» = *sowohl … als auch*. Los pares no se mezclan: *nicht nur … sondern auch*."),
        # encontrá el error, dictado y repaso (semanas 12 a 35)
        fx(0, "Das Untersuchung dauerte zwei Jahre.", "Das", "Die", "género", "Los sustantivos con el sufijo *-ung* son siempre femeninos: *die Untersuchung*, *die Entwicklung*, *die Lösung*. No hay que adivinar: el sufijo decide el género."),
        fx(1, "Die schnell Entwicklung des Medikaments war ein großer Erfolg.", "schnell", "schnelle", "adjetivo", "Al pasar a sustantivo, el adverbio se vuelve adjetivo y se declina: *die schnelle Entwicklung* (de *Das Medikament wurde schnell entwickelt*)."),
        fx(2, "Während die Untersuchung wurden viele Proben genommen.", "die Untersuchung", "der Untersuchung", "caso", "*während* como preposición pide genitivo: *während der Untersuchung*. Con *während die …* tendría que seguir una oración con el verbo al final."),
        di(1, "Die Auswertung der neuen Daten dauert einen Monat.", note="*der neuen Daten*: genitivo plural, -er en el artículo y -en en el adjetivo. *einen Monat*: acusativo de tiempo."),
        di(2, "Nach der Entdeckung des Fehlers wurde das Labor geschlossen.", note="*nach der Entdeckung*: dativo femenino. *des Fehlers*: genitivo, con -s. Y *wurde*: pasiva en pasado."),
        ty(2, "Escribí dos oraciones de informe, en estilo nominal (sustantivos en vez de verbos).", "(la medición duró un mes · después de la evaluación de los datos, se publicaron los resultados)", "Die Messung dauerte einen Monat. Nach der Auswertung der Daten wurden die Ergebnisse veröffentlicht.", _mix(["Die Messung dauerte einen Monat.", "Die Messung dauerte einen Monat lang.", "Die Messung hat einen Monat gedauert."], ["Nach der Auswertung der Daten wurden die Ergebnisse veröffentlicht.", "Die Ergebnisse wurden nach der Auswertung der Daten veröffentlicht.", "Nach der Auswertung der Daten sind die Ergebnisse veröffentlicht worden.", "Nach der Datenauswertung wurden die Ergebnisse veröffentlicht."]), "*messen* → *die Messung*; *auswerten* → *die Auswertung*, con el objeto en genitivo (*der Daten*). *nach* + dativo en lugar de «después de que…»."),
        cz(2, "Escribí el auxiliar del Perfekt.", "Der Verbrauch ___ im letzten Jahr stark gestiegen.", "ist", note="Repaso de la semana 12: *steigen* es un cambio (algo sube) → *sein*: *ist gestiegen*."),
        cz(2, "Escribí el relativo.", "Das ist die Wissenschaftlerin, ___ Entdeckung alle überrascht hat.", "deren", note="Repaso de las semanas 24 y 26: «cuyo» con una dueña femenina → *deren*. Concuerda con *die Wissenschaftlerin*, no con *Entdeckung*."),
        cz(2, "Escribí *sein* en Konjunktiv I.", "Der Forscher betonte, die Ergebnisse ___ sicher.", "seien", note="Repaso de la semana 35: discurso indirecto → Konjunktiv I; de *sein*, en plural: *seien*."),
        tr(2, "Los resultados se publican el lunes.", "Die Ergebnisse werden am Montag veröffentlicht.", ["Die Ergebnisse werden am Montag veröffentlicht.", "Am Montag werden die Ergebnisse veröffentlicht."], "Repaso de la semana 27: «se publican» → pasiva con *werden* en plural (*die Ergebnisse*). El «se» no es *sich*."),
        cz(2, "Escribí el artículo definido (el, la, los).", "Trotz ___ hohen Kosten wurde das Projekt fortgesetzt.", "der", note="Repaso de las semanas 26 y 34: *trotz* + genitivo; en plural → *der hohen Kosten*."),
    ],
}
