# -*- coding: utf-8 -*-
"""Semana 48 — Stolz auf, abhängig von (C1): adjetivos y sustantivos con preposición, verbos y adjetivos con genitivo."""
from base import q, ch, li, cz, tr, ty, fx, di, MAY  # noqa: F401


def V(*xs):
    """Las respuestas, cada una también sin comas (la app no perdona una coma de menos)."""
    out = []
    for x in xs:
        for y in (x, x.replace(",", "")):
            if y not in out:
                out.append(y)
    return out


WEEK = {
    "week": 48,
    "title": "Stolz auf, abhängig von",
    "level": "C1",
    "focus": "El régimen: qué preposición (y qué caso) piden los adjetivos y sustantivos de los sentimientos y las relaciones, y los verbos y adjetivos que piden genitivo.",
    "fare": "Hablar de emociones, vínculos y dependencias con la preposición justa, y reconocer y usar el genitivo del registro elevado (gedenken, bedürfen, sich bewusst sein).",
    "tema": "Adjetivos con preposición, sustantivos con preposición, da-compuestos con adjetivos, verbos con genitivo, adjetivos con genitivo, psicología y relaciones",
    "keys": [
        "*stolz, neidisch, eifersüchtig, wütend* + *auf* (Akk.).",
        "*abhängig, überzeugt, begeistert, enttäuscht* + *von*; *zufrieden, einverstanden* + *mit* (Dat.).",
        "*interessiert an* + Dat., pero *gewöhnt an* + Akk.",
        "Sustantivos: *Interesse an, Angst vor, Lust auf, Sehnsucht nach, Kritik an, Liebe zu*.",
        "Con una oración, el da-compuesto: *Ich bin stolz darauf, dass …*",
        "Genitivo culto: *Wir gedenken der Opfer. Das bedarf einer Erklärung. Ich bin mir des Risikos bewusst.*",
    ],
    "lesson": {
        "intro": "En la semana 22 aprendiste los verbos con preposición (*warten auf, sich freuen über*). Los adjetivos y los sustantivos tienen el mismo problema: la preposición no se deduce del castellano, hay que aprenderla con la palabra. Y en el registro alto aparecen verbos que piden **genitivo**, una reliquia elegante que en el examen C1 se nota.",
        "parts": [
            {"h": "Adjetivos con preposición", "blocks": [0, 1, 2]},
            {"h": "Sustantivos con preposición", "blocks": [3, 4]},
            {"h": "El genitivo culto", "blocks": [5, 6]},
        ],
        "blocks": [
            {
                "h": "Adjetivos con auf, über y an",
                "r": "Muchos adjetivos de sentimientos van con **auf + acusativo** (hacia quién o qué se dirige el sentimiento) o **über + acusativo** (sobre qué hecho). Con *an* el caso cambia según el adjetivo: *interessiert an* + **dativo**, pero *gewöhnt an* + **acusativo**.",
                "table": {"head": ["Adjetivo", "Preposición + caso", "Ejemplo"], "rows": [
                    ["stolz", "auf + Akk.", "Sie ist stolz auf ihre Tochter."],
                    ["neidisch", "auf + Akk.", "Er ist neidisch auf den Erfolg seines Bruders."],
                    ["eifersüchtig", "auf + Akk.", "Er ist eifersüchtig auf ihren Kollegen."],
                    ["gespannt", "auf + Akk.", "Ich bin gespannt auf deine Antwort."],
                    ["wütend", "auf + Akk. (persona) / über + Akk. (hecho)", "Ich bin wütend auf ihn / über seine Lüge."],
                    ["froh, traurig", "über + Akk.", "Wir sind froh über die Nachricht."],
                    ["interessiert", "an + Dat.", "Sie ist an dem Projekt interessiert."],
                    ["gewöhnt", "an + Akk.", "Ich bin an den Lärm gewöhnt."],
                ]},
                "ex": [
                    ["Meine Eltern sind *stolz auf* mich.", "Mis viejos están orgullosos de mí."],
                    ["Wir sind *gespannt auf* das Ergebnis.", "Estamos expectantes por el resultado."],
                    ["Nach zehn Jahren in Berlin ist sie *an* das Wetter *gewöhnt*.", "Después de diez años en Berlín, está acostumbrada al clima."],
                ],
                "warn": "En castellano casi todo es «de»: orgulloso **de**, celoso **de**, envidioso **de**. En alemán no hay ni un *von* en esta tabla: *stolz **auf***, *eifersüchtig **auf***, *neidisch **auf***.",
                "tip": "*sich interessieren für* (verbo) pero *interessiert an* (adjetivo) e *Interesse an* (sustantivo). Aprendelos de a tres.",
                "q": [
                    q("Completá: *Sie ist stolz ___ ihren Sohn.*", "auf", ["auf", "von", "über"]),
                    q("Completá: *Ich bin an ___ gewöhnt.*", "die Kälte", ["die Kälte", "der Kälte", "von der Kälte"]),
                ],
            },
            {
                "h": "Adjetivos con von, mit, für, zu y um",
                "r": "Otro grupo grande va con preposiciones que piden **dativo** (*von, mit, zu*) o **acusativo** (*für, um*). Algunos aparecen todo el tiempo en las relaciones: *abhängig von*, *verheiratet mit*, *verantwortlich für*.",
                "table": {"head": ["Adjetivo", "Preposición + caso", "Ejemplo"], "rows": [
                    ["abhängig", "von + Dat.", "Er ist finanziell abhängig von seinen Eltern."],
                    ["überzeugt", "von + Dat.", "Sie ist von ihrer Idee überzeugt."],
                    ["begeistert", "von + Dat.", "Alle waren von dem Konzert begeistert."],
                    ["enttäuscht", "von + Dat. / über + Akk.", "Ich bin von dir enttäuscht."],
                    ["zufrieden, einverstanden", "mit + Dat.", "Bist du mit dem Vorschlag einverstanden?"],
                    ["verheiratet, befreundet", "mit + Dat.", "Sie ist mit einem Österreicher verheiratet."],
                    ["verantwortlich, zuständig, dankbar", "für + Akk.", "Wer ist für die Kinder verantwortlich?"],
                    ["bereit, fähig", "zu + Dat.", "Er ist zu allem bereit."],
                    ["besorgt", "um + Akk.", "Die Mutter ist besorgt um ihr Kind."],
                    ["angewiesen", "auf + Akk.", "Viele Rentner sind auf Hilfe angewiesen."],
                ]},
                "ex": [
                    ["Sie ist *mit* einem Musiker *verheiratet*.", "Está casada con un músico."],
                    ["Ich bin dir sehr *dankbar für* deine Hilfe.", "Te estoy muy agradecido por tu ayuda."],
                    ["Wir sind *auf* deine Unterstützung *angewiesen*.", "Dependemos de tu apoyo."],
                ],
                "warn": "«Depender de»: *abhängig **von*** (dependencia, a veces negativa) o *angewiesen **auf*** (necesitar algo para salir adelante). «Casado **con**» sí coincide: *verheiratet **mit***.",
                "tip": "El adjetivo suele ir al final, después del complemento: *Ich bin **mit dem Ergebnis** zufrieden.* Es el orden más natural en el campo medio.",
                "q": [
                    q("Completá: *Ich bin ___ dem Ergebnis zufrieden.*", "mit", ["mit", "von", "über"]),
                    q("Completá: *Er ist ___ seinen Eltern abhängig.*", "von", ["von", "an", "auf"]),
                    q("Completá: *Die Eltern sind besorgt ___ ihre Tochter.*", "um", ["um", "für", "über"]),
                ],
            },
            {
                "h": "Con una oración: darauf, dass …",
                "r": "Si lo que sigue a la preposición es una **oración** (con *dass*, con *zu* o una pregunta indirecta), la preposición se convierte en **da(r)- + preposición** y anuncia la oración: *stolz auf* → *stolz **darauf**, dass …*. Es lo mismo que viste con los verbos en la semana 22.",
                "ex": [
                    ["Ich bin stolz *darauf*, dass ich es allein geschafft habe.", "Estoy orgulloso de haberlo logrado solo."],
                    ["Sie ist *davon* überzeugt, dass er lügt.", "Está convencida de que miente."],
                    ["Wir sind *damit* einverstanden, die Sitzung zu verschieben.", "Estamos de acuerdo con postergar la reunión."],
                    ["Er ist *daran* gewöhnt, früh aufzustehen.", "Está acostumbrado a levantarse temprano."],
                    ["Ich bin gespannt *darauf*, wie sie reagiert.", "Tengo curiosidad por ver cómo reacciona."],
                ],
                "warn": "*darauf, dass*: el castellano dice «orgulloso **de que**», con la preposición pegada al *que*. En alemán la preposición se queda en la oración principal, dentro del *da-*: *stolz darauf, **dass***.",
                "more": ["Con algunos adjetivos el *da-* es opcional: *Ich bin (davon) überzeugt, dass …* Con otros es casi obligatorio: *Ich bin stolz darauf, dass …*"],
                "q": [
                    q("Completá: *Er ist ___ angewiesen, dass du ihm hilfst.*", "darauf", ["darauf", "dafür", "davon"]),
                    q("Completá: *Bist du ___ einverstanden, dass wir später kommen?*", "damit", ["damit", "dabei", "dazu"]),
                ],
            },
            {
                "h": "Sustantivos con preposición",
                "r": "Los sustantivos de sentimientos y relaciones también llevan su preposición fija. Muchos la heredan del verbo o del adjetivo (*stolz auf → der Stolz auf*), pero no todos.",
                "table": {"head": ["Sustantivo", "Preposición + caso", "Ejemplo"], "rows": [
                    ["das Interesse", "an + Dat.", "Sie hat großes Interesse an Kunst."],
                    ["die Angst / der Respekt", "vor + Dat.", "Er hat Angst vor der Prüfung."],
                    ["die Lust / die Hoffnung / die Antwort", "auf + Akk.", "Ich habe Lust auf ein Eis."],
                    ["die Sehnsucht", "nach + Dat.", "Die Sehnsucht nach der Heimat bleibt."],
                    ["die Liebe / die Zuneigung / die Beziehung", "zu + Dat.", "Ihre Liebe zur Musik ist groß."],
                    ["die Kritik / der Mangel", "an + Dat.", "Es gibt Kritik an der Reform."],
                    ["das Verständnis", "für + Akk.", "Ich habe Verständnis für deine Lage."],
                    ["das Vertrauen", "in + Akk. / zu + Dat.", "Das Vertrauen in die Politik sinkt."],
                    ["die Abneigung", "gegen + Akk.", "Er hat eine Abneigung gegen Lügen."],
                ]},
                "ex": [
                    ["Ich habe keine *Lust auf* Streit.", "No tengo ganas de pelear."],
                    ["Die *Angst vor* dem Scheitern lähmt viele Menschen.", "El miedo al fracaso paraliza a mucha gente."],
                    ["Sie hat eine enge *Beziehung zu* ihrer Großmutter.", "Tiene una relación muy estrecha con su abuela."],
                ],
                "warn": "«Miedo **a**» → *Angst **vor***; «ganas **de**» → *Lust **auf***; «nostalgia **de**» → *Sehnsucht **nach***. Traducir la preposición del castellano casi nunca funciona.",
                "tip": "*Lust auf* + sustantivo, pero con un verbo: *Ich habe Lust, ins Kino zu gehen* (infinitivo con *zu*, sin *auf*).",
                "q": [
                    q("Completá: *Hast du Lust ___ einen Kaffee?*", "auf", ["auf", "nach", "für"]),
                    q("Completá: *Er hat Angst ___ Hunden.*", "vor", ["vor", "von", "an"]),
                ],
            },
            {
                "h": "Del verbo al sustantivo: ¿cambia la preposición?",
                "r": "Al nominalizar (semana 38), a veces la preposición se mantiene y a veces cambia. Los cambios son pocos pero muy frecuentes, y los verbos sin preposición suelen ganar una.",
                "table": {"head": ["Verbo", "Sustantivo"], "rows": [
                    ["sich interessieren für", "das Interesse an + Dat."],
                    ["lieben + Akk.", "die Liebe zu + Dat."],
                    ["kritisieren + Akk.", "die Kritik an + Dat."],
                    ["vertrauen + Dat.", "das Vertrauen in + Akk. / zu + Dat."],
                    ["respektieren + Akk.", "der Respekt vor + Dat."],
                    ["sich fürchten vor", "die Furcht vor + Dat. (igual)"],
                    ["sich sehnen nach", "die Sehnsucht nach + Dat. (igual)"],
                    ["hoffen auf", "die Hoffnung auf + Akk. (igual)"],
                    ["sich erinnern an", "die Erinnerung an + Akk. (igual)"],
                ]},
                "ex": [
                    ["Er *kritisiert* die Regierung. → Seine *Kritik an* der Regierung ist scharf.", "Critica al gobierno. → Su crítica al gobierno es dura."],
                    ["Sie *liebt* die Natur. → Ihre *Liebe zur* Natur ist bekannt.", "Ama la naturaleza. → Su amor por la naturaleza es conocido."],
                    ["Ich *interessiere mich für* Geschichte. → Mein *Interesse an* Geschichte wächst.", "Me interesa la historia. → Mi interés por la historia crece."],
                ],
                "warn": "La trampa clásica es calcar el castellano: «interés **por**» no se traduce con *durch* ni con *von*. Lo normal es *Interesse **an** + Dat.*; *Interesse für* también se oye (*Interesse für etwas zeigen*), pero *an* es la opción segura en un texto formal.",
                "q": [
                    q("*kritisieren* → *die Kritik ___*", "an", ["an", "über", "gegen"]),
                    q("*lieben* → *die Liebe ___*", "zu", ["zu", "für", "an"]),
                ],
            },
            {
                "h": "Verbos con genitivo",
                "r": "Un grupo chico de verbos, casi todos del registro **formal o literario**, pide un objeto en **genitivo**. Los más importantes: *gedenken* (recordar con homenaje), *bedürfen* (requerir), *sich annehmen* (ocuparse de), *sich bedienen* (servirse de), *sich enthalten* (abstenerse de), *sich vergewissern* (asegurarse de). Y los verbos judiciales: *jemanden **einer Sache** anklagen / beschuldigen / verdächtigen*.",
                "table": {"head": ["Verbo", "Ejemplo", "Equivalente corriente"], "rows": [
                    ["gedenken", "Wir gedenken der Opfer.", "Wir erinnern an die Opfer."],
                    ["bedürfen", "Das bedarf einer Erklärung.", "Das braucht eine Erklärung."],
                    ["sich annehmen", "Sie nahm sich des Problems an.", "Sie kümmerte sich um das Problem."],
                    ["sich bedienen", "Er bediente sich eines Tricks.", "Er benutzte einen Trick."],
                    ["sich enthalten", "Zwei Abgeordnete enthielten sich der Stimme.", "Sie stimmten weder dafür noch dagegen."],
                    ["sich vergewissern", "Sie vergewisserte sich der Fakten.", "Sie prüfte die Fakten."],
                    ["anklagen, beschuldigen", "Er wurde des Diebstahls beschuldigt.", "Man warf ihm Diebstahl vor."],
                ]},
                "ex": [
                    ["Am 9. November *gedenkt* man *der Opfer* der Pogromnacht.", "El 9 de noviembre se recuerda a las víctimas del pogromo."],
                    ["Dieser Vorschlag *bedarf einer* gründlichen Prüfung.", "Esta propuesta requiere un análisis a fondo."],
                    ["Der Manager wurde *des Betrugs* angeklagt.", "El gerente fue acusado de fraude."],
                ],
                "warn": "«Acusar **de**» no es *von*: *jemanden **des** Mordes anklagen*, con genitivo. Y *bedürfen* es irregular: *es bedarf, es bedurfte, es hat bedurft*.",
                "tip": "*sich erinnern* también admite genitivo en lengua literaria: *Ich erinnere mich jenes Tages* = *Ich erinnere mich an jenen Tag*. Reconocelo; usalo solo si querés sonar solemne.",
                "q": [
                    q("Completá: *Wir gedenken ___.*", "der Toten", ["der Toten", "den Toten", "an die Toten"]),
                    q("Completá: *Das bedarf ___ Klärung.*", "einer", ["einer", "eine", "zu einer"]),
                ],
            },
            {
                "h": "Adjetivos con genitivo",
                "r": "Algunos adjetivos llevan un complemento en **genitivo**, casi siempre **delante** del adjetivo y a menudo con un dativo reflexivo: *sich **einer Sache** bewusst sein* (ser consciente), *sich **seiner Sache** sicher sein* (estar seguro de lo suyo). Otros: *wert, würdig, schuldig, müde, überdrüssig*.",
                "table": {"head": ["Adjetivo", "Ejemplo", "Significado"], "rows": [
                    ["bewusst", "Ich bin mir des Risikos bewusst.", "Soy consciente del riesgo."],
                    ["sicher", "Sie ist sich ihrer Sache sicher.", "Está segura de lo que hace."],
                    ["wert", "Das ist nicht der Rede wert.", "No vale la pena mencionarlo."],
                    ["würdig", "Er ist des Preises würdig.", "Es digno del premio."],
                    ["schuldig", "Er hat sich des Betrugs schuldig gemacht.", "Se hizo culpable de fraude."],
                    ["müde, überdrüssig", "Sie war des Wartens müde.", "Estaba cansada de esperar."],
                ]},
                "ex": [
                    ["Bist du dir *der Konsequenzen* bewusst?", "¿Sos consciente de las consecuencias?"],
                    ["Die Reise war *der Mühe* wert.", "El viaje valió la pena."],
                ],
                "warn": "*sich bewusst sein* lleva **dos** cosas: el reflexivo en dativo (*mir, dir, sich*) y la cosa en genitivo: *Ich bin **mir des** Problems bewusst.* Nada de *von* ni *über*.",
                "more": ["Lo normal con *wert*, también por escrito, es el acusativo: *Das ist einen Versuch wert* (vale la pena intentarlo), *Es ist die Mühe wert*. En expresiones fijas como *nicht der Rede wert*, genitivo."],
                "q": [
                    q("Completá: *Ich bin mir ___ bewusst.*", "der Gefahr", ["der Gefahr", "die Gefahr", "von der Gefahr"]),
                    q("¿Qué significa *Das ist nicht der Rede wert*?", "No hay de qué; no vale la pena mencionarlo.", ["No hay de qué; no vale la pena mencionarlo.", "No vale la pena discutir.", "El discurso no sirvió."]),
                ],
            },
        ],
    },
    "vocab": [
        ["stolz", "orgulloso (auf + Akk.)", "Die Großeltern sind sehr stolz auf ihre Enkelin."],
        ["abhängig", "dependiente (von + Dat.)", "Viele Jugendliche sind vom Handy abhängig."],
        ["neidisch", "envidioso (auf + Akk.)", "Er war neidisch auf das neue Auto seines Nachbarn."],
        ["eifersüchtig", "celoso (auf + Akk.)", "Sie ist eifersüchtig auf jede Kollegin ihres Mannes."],
        ["die Sehnsucht", "la nostalgia, el anhelo (nach + Dat.)", "In Berlin hatte sie oft Sehnsucht nach dem Meer."],
        ["die Zuneigung", "el cariño, el afecto (zu + Dat.)", "Er zeigt seine Zuneigung eher durch Taten als durch Worte."],
        ["die Abneigung", "la aversión, el rechazo (gegen + Akk.)", "Ich habe eine Abneigung gegen lange Sitzungen."],
        ["das Selbstwertgefühl", "la autoestima", "Lob kann das Selbstwertgefühl von Kindern stärken."],
        ["die Geborgenheit", "la sensación de estar protegido, el amparo", "Kinder brauchen Liebe und Geborgenheit."],
        ["die Bindung", "el vínculo, el apego", "Die Bindung zwischen Mutter und Kind beginnt sehr früh."],
        ["gekränkt", "ofendido, dolido", "Sie war gekränkt, weil niemand an ihren Geburtstag gedacht hatte."],
        ["nachtragend", "rencoroso", "Zum Glück ist mein Bruder nicht nachtragend."],
        ["überfordert", "desbordado, sobrepasado (mit + Dat.)", "Viele Eltern fühlen sich mit der Situation überfordert."],
        ["gedenken", "recordar, rendir homenaje (+ Gen.)", "Jedes Jahr gedenkt die Stadt der Opfer des Krieges."],
        ["bedürfen", "requerir, necesitar (+ Gen.; formal)", "Diese Entscheidung bedarf der Zustimmung des Vorstands."],
    ],
    "items": [
        # parte 0 — adjetivos con preposición
        ch(0, "Elegí la preposición.", "Sie ist sehr stolz ___ ihre Tochter.", "auf", ["auf", "von", "über"], "*stolz auf* + Akk., aunque en castellano sea «orgulloso de»."),
        ch(0, "Elegí la preposición.", "Er ist neidisch ___ den Erfolg seines Bruders.", "auf", ["auf", "an", "für"], "*neidisch auf* + Akk."),
        ch(0, "Elegí la preposición.", "Er ist eifersüchtig ___ den neuen Freund seiner Ex.", "auf", ["auf", "über", "mit"], "*eifersüchtig auf* + Akk.: el sentimiento apunta a alguien."),
        ch(0, "Elegí la preposición.", "Ich bin völlig abhängig ___ meinem Auto.", "von", ["von", "an", "auf"], "*abhängig von* + Dat."),
        ch(0, "Elegí el adjetivo.", "Wir sind mit dem Ergebnis sehr ___.", "zufrieden", ["zufrieden", "stolz", "interessiert"], "*zufrieden mit*; *stolz auf*, *interessiert an*."),
        ch(0, "Elegí el caso.", "Sie ist an ___ interessiert.", "dem Projekt", ["dem Projekt", "das Projekt", "des Projekts"], "*interessiert an* + dativo."),
        ch(0, "Elegí el caso.", "Ich bin an ___ gewöhnt.", "den Lärm", ["den Lärm", "dem Lärm", "des Lärms"], "*gewöhnt an* + acusativo (a diferencia de *interessiert an* + Dat.)."),
        ch(0, "Elegí el adjetivo.", "Wer ist hier für die Organisation ___?", "zuständig", ["zuständig", "abhängig", "einverstanden"], "*zuständig für* + Akk. = a cargo de."),
        cz(0, "Escribí la preposición.", "Ich bin ___ dir enttäuscht.", "von", note="*enttäuscht von* + persona o cosa (*von dir*, *vom Film*); con un hecho, también *über* + acusativo."),
        cz(0, "Escribí la preposición.", "Die Kinder sind ___ den Ausflug gespannt.", "auf", note="*gespannt auf* + Akk. = expectante por."),
        cz(0, "Escribí la preposición.", "Die Eltern sind sehr besorgt ___ ihren Sohn.", "um", note="*besorgt um* + Akk. = preocupado por."),
        cz(0, "Escribí la preposición.", "Viele Rentner sind ___ Hilfe angewiesen.", "auf", note="*angewiesen auf* + Akk. = depender de algo para arreglárselas."),
        cz(0, "Escribí el da-compuesto.", "Ich bin ___ überzeugt, dass wir das schaffen.", "davon", note="*überzeugt von* + oración → *davon, dass …*"),
        cz(0, "Escribí el da-compuesto.", "Er ist stolz ___, dass er die Prüfung bestanden hat.", "darauf", note="*stolz auf* + oración → *darauf, dass …* (con *r* porque *auf* empieza con vocal)."),
        tr(0, "Estoy orgulloso de mi equipo.", "Ich bin stolz auf mein Team.", ["Ich bin stolz auf mein Team.", "Ich bin stolz auf meine Mannschaft.", "Auf mein Team bin ich stolz."], "*stolz auf* + Akk."),
        tr(0, "Estamos de acuerdo con la propuesta.", "Wir sind mit dem Vorschlag einverstanden.", ["Wir sind mit dem Vorschlag einverstanden.", "Mit dem Vorschlag sind wir einverstanden.", "Wir sind einverstanden mit dem Vorschlag."], "*einverstanden mit* + Dat.; el adjetivo, al final."),
        tr(0, "Él está convencido de que tiene razón.", "Er ist davon überzeugt, dass er recht hat.", V("Er ist davon überzeugt, dass er recht hat.", "Er ist davon überzeugt, dass er Recht hat.", "Er ist überzeugt, dass er recht hat.", "Er ist überzeugt, dass er Recht hat."), "*davon überzeugt, dass …*; el *davon* acá es opcional."),
        # parte 1 — sustantivos con preposición
        ch(1, "Elegí la preposición.", "Hast du Lust ___ einen Spaziergang?", "auf", ["auf", "nach", "zu"], "*Lust auf* + Akk. = ganas de."),
        ch(1, "Elegí la preposición.", "Sie hat große Angst ___ Hunden.", "vor", ["vor", "von", "über"], "*Angst vor* + Dat. = miedo a."),
        ch(1, "Elegí la preposición.", "Er zeigt kein Interesse ___ Politik.", "an", ["an", "über", "auf"], "*Interesse an* + Dat., aunque el verbo sea *sich interessieren für*."),
        ch(1, "Elegí la preposición.", "Ich habe kein Verständnis ___ solches Verhalten.", "für", ["für", "an", "von"], "*Verständnis für* + Akk."),
        ch(1, "Elegí la preposición.", "Die Sehnsucht ___ der Heimat war groß.", "nach", ["nach", "auf", "zu"], "*Sehnsucht nach* + Dat. = nostalgia de."),
        ch(1, "Elegí la preposición.", "Ihre Liebe ___ Musik begann schon in der Kindheit.", "zur", ["zur", "an der", "für die"], "*Liebe zu* + Dat.: *zu der* → *zur*."),
        ch(1, "Elegí la preposición.", "In vielen Firmen gibt es einen Mangel ___ Fachkräften.", "an", ["an", "von", "für"], "*Mangel an* + Dat. = falta de."),
        cz(1, "Escribí la preposición.", "Die Opposition übt scharfe Kritik ___ der Regierung.", "an", note="*Kritik an* + Dat., aunque el verbo sea *kritisieren* + Akk."),
        cz(1, "Escribí la preposición.", "Wir haben noch keine Antwort ___ unsere Frage.", "auf", note="*Antwort auf* + Akk., como *antworten auf*."),
        cz(1, "Escribí la preposición.", "Sie hat eine enge Beziehung ___ ihrer Großmutter.", "zu", note="*Beziehung zu* + Dat."),
        cz(1, "Escribí la preposición.", "Seine Abneigung ___ Lügen ist bekannt.", "gegen", note="*Abneigung gegen* + Akk."),
        ty(1, "Escribí el sustantivo con su artículo y su preposición.", "sich interessieren für → …", "das Interesse an", ["das Interesse an", "Interesse an"], "El sustantivo cambia la preposición: *Interesse an* + Dat. " + MAY),
        ty(1, "Escribí el sustantivo con su artículo y su preposición.", "kritisieren → …", "die Kritik an", ["die Kritik an", "Kritik an"], "*kritisieren* + Akk. → *die Kritik an* + Dat."),
        tr(1, "Tengo miedo al fracaso.", "Ich habe Angst vor dem Scheitern.", V("Ich habe Angst vor dem Scheitern.", "Ich habe Angst vor dem Versagen.", "Ich habe Angst vor Misserfolg.", "Ich habe Angst, zu scheitern.", "Ich habe Angst zu scheitern."), "*Angst vor* + Dat. (*das Scheitern* = el fracaso)."),
        tr(1, "No tengo ganas de ir al cine.", "Ich habe keine Lust, ins Kino zu gehen.", V("Ich habe keine Lust, ins Kino zu gehen.", "Ich habe keine Lust aufs Kino.", "Ich habe keine Lust auf Kino."), "Con verbo: *Lust, … zu* + infinitivo; con sustantivo: *Lust auf*."),
        tr(1, "La confianza en la política está cayendo.", "Das Vertrauen in die Politik sinkt.", ["Das Vertrauen in die Politik sinkt.", "Das Vertrauen in die Politik nimmt ab.", "Das Vertrauen in die Politik geht zurück.", "Das Vertrauen in die Politik schwindet."], "*Vertrauen in* + Akk."),
        li(1, "die Sehnsucht", ["die Sehnsucht", "die Eifersucht", "die Sucht"], "*die Sehnsucht* = el anhelo; *die Eifersucht* = los celos; *die Sucht* = la adicción."),
        # parte 2 — genitivo
        ch(2, "Elegí el caso.", "Am Sonntag gedenken wir ___.", "der Opfer", ["der Opfer", "den Opfern", "die Opfer"], "*gedenken* + genitivo."),
        ch(2, "Elegí la forma.", "Diese Frage bedarf ___ genaueren Prüfung.", "einer", ["einer", "eine", "zu einer"], "*bedürfen* + genitivo: *einer Prüfung*."),
        ch(2, "Elegí el caso.", "Er wurde ___ beschuldigt.", "des Diebstahls", ["des Diebstahls", "den Diebstahl", "vom Diebstahl"], "*jemanden einer Sache beschuldigen*: la acusación va en genitivo."),
        ch(2, "Elegí el caso.", "Bist du dir ___ bewusst?", "des Risikos", ["des Risikos", "das Risiko", "vom Risiko"], "*sich (Dat.) einer Sache (Gen.) bewusst sein*."),
        ch(2, "Completá la expresión.", "Danke! – Ach, das ist nicht ___ wert.", "der Rede", ["der Rede", "die Rede", "zu reden"], "*nicht der Rede wert* = no hay de qué (genitivo fijo)."),
        ch(2, "¿Qué versión es más formal?", "(Ella se ocupó del problema.)", "Sie nahm sich des Problems an.", ["Sie nahm sich des Problems an.", "Sie kümmerte sich um das Problem.", "Sie hat sich um das Problem gekümmert."], "*sich einer Sache annehmen* + Gen. es registro elevado."),
        cz(2, "Escribí el artículo.", "Zwei Abgeordnete enthielten sich ___ Stimme.", "der", note="*sich der Stimme enthalten* = abstenerse (genitivo femenino: *der*)."),
        cz(2, "Escribí el artículo.", "Der Manager wurde ___ Betrugs angeklagt.", "des", note="*anklagen* + Akk. (persona) + Gen. (delito)."),
        cz(2, "Escribí el artículo.", "Er bediente sich ___ einfachen Tricks.", "eines", note="*sich einer Sache bedienen* = servirse de algo."),
        cz(2, "Escribí el posesivo.", "Sie ist sich ___ Sache sehr sicher.", "ihrer", note="*sich seiner Sache sicher sein*: genitivo femenino de *ihre* → *ihrer*."),
        ty(2, "Escribí el infinitivo.", "«requerir» (+ genitivo, formal: Das ___ einer Erklärung.)", "bedürfen", note="*bedürfen*: *es bedarf, es bedurfte, es hat bedurft*."),
        tr(2, "Recordamos a las víctimas. (homenaje, gedenken)", "Wir gedenken der Opfer.", note="*gedenken* + Gen. plural: *der Opfer*."),
        tr(2, "Eso requiere una explicación. (bedürfen)", "Das bedarf einer Erklärung.", ["Das bedarf einer Erklärung.", "Dies bedarf einer Erklärung."], "*bedürfen* + Gen.: *einer Erklärung*."),
        tr(2, "Soy consciente de mi responsabilidad.", "Ich bin mir meiner Verantwortung bewusst.", note="Dativo reflexivo *mir* + genitivo *meiner Verantwortung*."),
        ty(2, "Pasalo al registro literario, con genitivo.", "Ich erinnere mich an jenen Tag.", "Ich erinnere mich jenes Tages.", note="*sich erinnern* + Gen. es literario: *jenes Tages*."),
        # parte 0 — repaso: relativa con la preposición del adjetivo (semana 24) y el *es* que anuncia (semana 22)
        cz(0, "Escribí el relativo.", "Das ist die Arbeit, auf ___ ich am meisten stolz bin.", "die", note="*stolz auf* + acusativo, *die Arbeit* femenino → *auf die*. La preposición del adjetivo pasa delante del relativo; en castellano coloquial queda colgando («el trabajo que estoy orgulloso»)."),
        tr(0, "Es un problema del que todos somos conscientes.", "Das ist ein Problem, dessen wir uns alle bewusst sind.", V("Das ist ein Problem, dessen wir uns alle bewusst sind.", "Es ist ein Problem, dessen wir uns alle bewusst sind.", "Das ist ein Problem, über das wir uns alle im Klaren sind.", "Das ist ein Problem, das uns allen bewusst ist.", "Es ist ein Problem, das uns allen bewusst ist."), "*sich einer Sache bewusst sein* pide genitivo → relativo *dessen* (masculino/neutro). Más llano: *das uns allen bewusst ist*."),
        ch(0, "¿Va *es* o no?", "Dass er so abhängig von seinen Eltern ist, wundert ___.", "mich", ["mich", "es mich", "mich es"], "La oración con *dass* ocupa el Vorfeld: el *es* que la anuncia desaparece (*Es wundert mich, dass…* ↔ *Dass…, wundert mich*)."),
        # encontrá el error, dictado, repaso intercalado y producción
        # encontrá el error
        fx(0, "Ich bin stolz von meiner Tochter.", "von meiner", "auf meine", "preposición", "*stolz auf* + acusativo: *stolz auf meine Tochter*. El «orgulloso de» castellano empuja a *von*, pero la preposición del adjetivo hay que aprenderla con él, y con ella cambia el caso."),
        fx(0, "Ich bin an dem Wetter hier noch nicht gewöhnt.", "an dem", "an das", "caso", "*gewöhnt an* va con acusativo: *an das Wetter* (o *ans Wetter*). Ojo: *interessiert an* va con dativo. *an* es de dos casos y el adjetivo decide cuál.", ["Ich bin ans Wetter hier noch nicht gewöhnt."]),
        fx(1, "Ich interessiere mich sehr an Politik.", "an", "für", "preposición", "*sich interessieren für* + acusativo: *Ich interessiere mich für Politik*. El *an* (+ dativo) va con el adjetivo y el sustantivo: *interessiert an*, *Interesse an*. Del verbo al adjetivo, la preposición cambia."),
        # dictado
        di(0, "Mein Bruder ist sehr neidisch auf meinen neuen Job.", note="*neidisch auf* + acusativo: *meinen neuen Job*, masculino, con *-en* en el posesivo y en el adjetivo."),
        di(2, "Wir gedenken heute der Opfer des Krieges.", note="*gedenken* pide genitivo: *der Opfer* (plural) y *des Krieges* (masculino, con *-es*). Suenan como un nominativo, pero son genitivos."),
        # repaso intercalado
        cz(1, "Escribí *worden* o *geworden*.", "Er ist nach der Trennung sehr nachtragend ___.", "geworden", note="Repaso (semanas 23 y 31): *werden* + adjetivo (volverse) → *ist … geworden*. *worden* va solo con otro participio, en la pasiva: *Er ist verlassen worden*."),
        cz(0, "Escribí el relativo.", "Das ist die Freundin, auf ___ ich so stolz bin.", "die", note="Repaso (semana 24): *stolz auf* + acusativo, y *die Freundin* es femenino → *auf die*. La preposición va delante del relativo y el verbo, al final."),
        tr(2, "Aunque estaba cansada, fue a la fiesta.", "Obwohl sie müde war, ist sie zur Party gegangen.", [a + b for a, b in [("Obwohl sie müde war, ", "ist sie zur Party gegangen."), ("Obwohl sie müde war, ", "ging sie zur Party."), ("Obwohl sie müde war, ", "ist sie auf die Party gegangen."), ("Obwohl sie müde war, ", "ging sie auf die Party."), ("Sie ist zur Party gegangen, ", "obwohl sie müde war."), ("Sie ging zur Party, ", "obwohl sie müde war."), ("Sie ist auf die Party gegangen, ", "obwohl sie müde war."), ("Sie ging auf die Party, ", "obwohl sie müde war.")]], "Repaso (semana 34): *obwohl* manda el verbo al final (*müde war*), y la principal arranca con el verbo: *…, ist sie*. Con *trotzdem*: *Sie war müde, trotzdem ist sie …*."),
        cz(1, "Escribí la forma de *lassen*.", "Gefühle ___ sich nicht immer kontrollieren.", "lassen", note="Repaso (semana 40): *sich lassen* + infinitivo = «se puede». El sujeto es plural (*Gefühle*), así que *lassen*."),
        # producción
        ty(0, "Contá en dos oraciones: que estás orgulloso de tu hermana y que todavía no te acostumbraste al clima alemán (*stolz auf*, *gewöhnt an*).", "(Tu vida en Alemania)", "Ich bin stolz auf meine Schwester. Ich bin noch nicht an das deutsche Wetter gewöhnt.",
           [a + " " + b for a in ("Ich bin stolz auf meine Schwester.", "Ich bin sehr stolz auf meine Schwester.", "Auf meine Schwester bin ich stolz.")
            for b in ("Ich bin noch nicht an das deutsche Wetter gewöhnt.", "Ich bin noch nicht ans deutsche Wetter gewöhnt.", "Ich bin an das deutsche Wetter noch nicht gewöhnt.", "An das deutsche Wetter bin ich noch nicht gewöhnt.", "Ich bin noch nicht an das deutsche Klima gewöhnt.", "Ich bin noch nicht ans deutsche Klima gewöhnt.", "An das deutsche Klima bin ich noch nicht gewöhnt.", "Ich habe mich noch nicht an das deutsche Wetter gewöhnt.")],
           "*stolz auf* y *gewöhnt an* van con acusativo: *auf meine Schwester*, *an das* (*ans*) *deutsche Wetter*. *nicht* va antes del grupo con preposición y del participio."),
    ],
}
