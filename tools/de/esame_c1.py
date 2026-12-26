# -*- coding: utf-8 -*-
"""Strukturen y Wortschatz del examen C1 de alemán (semana 52), en tres
versiones.  Lo demás del examen está en docs/lang/de/esame_data.js.

No entran en las rondas de la semana 52: solo en course["items"], de donde
los toma la pantalla del examen (app.js, esameItems) por «prova» y «ver».
build_course.py controla que toda palabra que se escribe esté enseñada o a la
vista (tools/lib/vocab_norma.py).
"""
HUECO = "Completá con una sola palabra, o con el verbo entre paréntesis en la forma que va."
OTRA = "Decí lo mismo de otra manera: escribí solo lo que falta en el hueco."
FORMA = "Formá la palabra que va a partir de la que está entre paréntesis."
ELEGIR = "Elegí la palabra que va."

T1 = "Text 1: Ein Garten auf dem Dach"
T2 = "Text 2: Die neue Nachbarin"
T3 = "Text 3: Wozu brauchen wir noch Karten?"


def c(ver, text, stem, answer, note, *accept):
    return dict(type="cloze", prova="strutture", ver=ver, text=text, prompt=HUECO, stem=stem, answer=answer, accept=[answer] + list(accept), note=note)


def t(ver, stem, answer, note, *accept):
    return dict(type="typed", prova="strutture", ver=ver, prompt=OTRA, stem=stem, answer=answer, accept=[answer] + list(accept), note=note)


def f(ver, stem, answer, note, *accept):
    return dict(type="cloze", prova="lessico", ver=ver, prompt=FORMA, stem=stem, answer=answer, accept=[answer] + list(accept), note=note)


def e(ver, stem, options, note, prompt=ELEGIR):
    """La primera opción es la buena; la app las mezcla."""
    return dict(type="choice", prova="lessico", ver=ver, prompt=prompt, stem=stem, answer=options[0], options=options, note=note)


EXAMEN = [
    # ------------------------------------------------------------ versión A
    c("A", T1, "Seit drei Jahren wird auf dem Dach des Kaufhauses Gemüse ___ (anbauen).", "angebaut",
      "«Se cultiva»: *wird* + participio. En un verbo que se separa, el *ge-* va en el medio: *an-ge-baut*."),
    c("A", T1, "Die Idee stammt von einer Gruppe, ___ Mitglieder sich aus der Nachbarschaft kennen.", "deren",
      "«Cuyos miembros»: el dueño es *die Gruppe*, femenino, y por eso va *deren*. No importa que *Mitglieder* sea plural."),
    c("A", T1, "Anfangs war die Leitung skeptisch, ___ sie Angst vor hohen Kosten hatte.", "weil",
      "El verbo (*hatte*) está al final: eso pide *weil* o *da*. Con *denn* el orden sería el normal: *denn sie hatte Angst*.", "da"),
    c("A", T1, "Heute ist sie stolz ___ das Projekt.", "auf", "«Orgulloso de» es *stolz auf*, con acusativo."),
    c("A", T1, "Trotz ___ trockenen Sommers war die Ernte gut.", "des",
      "*Trotz* lleva genitivo. *Der Sommer* pasa a *des … Sommers*: la -s del final ya lo avisa."),
    c("A", T1, "Je mehr Leute mitmachen, ___ weniger Arbeit hat der Einzelne.", "desto",
      "«Cuanto más…, menos…»: *je … desto*. *Umso* también vale.", "umso"),
    c("A", T1, "An heißen Tagen ___ zweimal gegossen werden. (hay que)", "muss",
      "«Hay que regar», sin decir quién: *muss* + participio + *werden*. No hay sujeto, y el verbo va en singular."),
    c("A", T1, "Wer hier arbeitet, ___ fällt auf, wie ruhig die Stadt von oben wirkt.", "dem",
      "Lo que se nota se le nota a alguien: *mir fällt auf*. Por eso *wer…* se retoma con *dem*."),
    c("A", T1, "Hätte man uns das früher erzählt, ___ wir es nicht geglaubt.", "hätten",
      "Algo que ya no pasó: *hätte* en las dos partes. «Si nos lo hubieran contado, no lo habríamos creído»."),
    c("A", T1, "Das Gemüse wird nicht verkauft, ___ an die Helfer verteilt.", "sondern",
      "«No se vende, sino que se reparte»: después de una negación, *sondern*. *Aber* agrega algo, no corrige."),
    t("A", "Man kann das Problem lösen. → Das Problem lässt ___ lösen.", "sich",
      "*Sich lassen* + infinitivo es «se puede»: *das lässt sich lösen*."),
    t("A", "Man muss das Formular bis Freitag abgeben. → Das Formular ist bis Freitag ___.", "abzugeben",
      "*Sein* + *zu* + infinitivo es «hay que». Si el verbo se separa, el *zu* va en el medio: *ab-zu-geben*."),
    t("A", "Weil es stark regnete, fiel das Spiel aus. → ___ des starken Regens fiel das Spiel aus.", "Wegen",
      "Antes de un sustantivo no va *weil*, va *wegen* (o *aufgrund*), con genitivo: *des starken Regens*.", "Aufgrund", "Infolge"),
    t("A", "Sie sagte: «Ich habe keine Zeit.» → Der Zeitung sagte sie, sie ___ keine Zeit.", "habe",
      "Cuando un diario repite lo que dijo otro, usa *habe*: avisa que la frase es de ella. *Hätte* también se ve.", "hätte"),
    t("A", "Obwohl er krank war, ging er arbeiten. → Er war krank, ___ ging er arbeiten.", "trotzdem",
      "*Obwohl* manda el verbo al final. *Trotzdem* ocupa el primer lugar y el verbo viene enseguida: *trotzdem ging er*.", "dennoch"),
    t("A", "Nachdem sie angekommen war, rief sie an. → Nach ihrer ___ rief sie an.", "Ankunft",
      "De contar la acción a nombrarla: *ankommen* → *die Ankunft*."),
    t("A", "Die Firma hat den Vertrag unterschrieben. → Der Vertrag ist von der Firma unterschrieben ___.", "worden",
      "El pasado de *wird unterschrieben* es *ist unterschrieben worden*, sin *ge-*."),
    t("A", "Der Text, der gestern veröffentlicht wurde, ist kurz. → Der gestern ___ Text ist kurz.", "veröffentlichte",
      "El participio puesto delante es un adjetivo y lleva su terminación: *der veröffentlichte Text*."),
    t("A", "Leider habe ich nichts gesagt. → ___ ich doch etwas gesagt!", "Hätte",
      "«¡Ojalá hubiera dicho algo!»: *hätte* adelante de todo y *doch* en el medio."),
    t("A", "Wahrscheinlich ist er schon zu Hause. → Er ___ schon zu Hause sein.", "dürfte",
      "*Dürfte* + infinitivo es «debe de», algo probable. *Wird* también sirve para suponer; *muss* sería casi seguro.", "wird"),
    f("A", "Die ___ (entscheiden) fiel uns nicht leicht.", "Entscheidung", "*-ung* hace un sustantivo de un verbo, siempre femenino: *die Entscheidung*."),
    f("A", "Seine Antwort war völlig ___ (verstehen: que no se puede entender).", "unverständlich",
      "*verständlich* es «que se entiende»; *un-* le da vuelta el sentido."),
    f("A", "Ohne Ihre ___ (helfen) hätten wir es nicht geschafft.", "Hilfe", "El sustantivo de *helfen* cambia la vocal: *die Hilfe*."),
    f("A", "Das Wasser ist hier nicht ___ (trinken: que se puede tomar).", "trinkbar", "*-bar* es nuestro «-able»: *trinkbar*, que se puede tomar."),
    f("A", "Hier hat jeder die ___ (möglich) zu wählen.", "Möglichkeit", "De un adjetivo en *-lich*, el sustantivo se hace con *-keit*: *die Möglichkeit*."),
    f("A", "Er sucht seit Monaten ___ (Erfolg: sin éxito) eine Wohnung.", "erfolglos", "*-los* es «sin»: *erfolglos*, sin éxito."),
    e("A", "Wir müssen heute noch eine Entscheidung ___.", ["treffen", "nehmen", "machen"], "«Tomar una decisión» es *eine Entscheidung treffen*. *Nehmen* es la trampa del castellano."),
    e("A", "Darf ich Ihnen eine Frage ___?", ["stellen", "machen", "tun"], "Una pregunta «se pone»: *eine Frage stellen*."),
    e("A", "Die Zeitung hat auf die Wahl Einfluss ___.", ["genommen", "gemacht", "gegeben"], "«Influir en» es *Einfluss nehmen auf*."),
    e("A", "Das neue Gesetz tritt im Januar in ___.", ["Kraft", "Macht", "Gewalt"], "«Entrar en vigencia» es *in Kraft treten*. *Macht* y *Gewalt* son «poder» y «violencia»."),
    e("A", "(Agradecería una respuesta pronto.) Ich wäre Ihnen für eine baldige Antwort ___.", ["dankbar", "bedankt", "danke"],
      "*Dankbar* es «agradecido» y va con *für*. *Bedankt* es el participio de *sich bedanken* y no se usa así."),
    e("A", "(en realidad) ___ wollte ich nur kurz vorbeikommen.", ["Eigentlich", "Aktuell", "Eventuell"],
      "*Aktuell* es «en este momento» y *eventuell*, «quizás»: los dos se parecen al castellano y engañan."),

    # ------------------------------------------------------------ versión B
    c("B", T2, "Frau Olschewski ___ (ziehen) im Herbst in die Wohnung über uns.", "zog", "El pasado de los relatos: *ziehen, zog, gezogen*."),
    c("B", T2, "Von Anfang an beschwerte sie sich ___ den Lärm.", "über", "«Quejarse de» es *sich beschweren über*, con acusativo."),
    c("B", T2, "Dabei waren wir fast nie zu Hause, ___ mein Mann arbeitete nachts.", "denn",
      "El verbo está en su lugar normal (*mein Mann arbeitete*): va *denn*. Con *weil* iría al final."),
    c("B", T2, "Eines Abends klingelte sie und fragte, ___ wir auch das Klopfen hörten.", "ob",
      "Una pregunta de sí o no, contada: *ob*. *Wenn* es el «si» de las condiciones."),
    c("B", T2, "Sie sah aus, als ___ sie seit Tagen nicht geschlafen.", "hätte",
      "«Como si no hubiera dormido»: *als* + *hätte* enseguida, y el participio al final."),
    c("B", T2, "Ich bat sie herein, ___ mich selbst überraschte.", "was", "«Lo cual me sorprendió»: *was* retoma toda la frase de antes, no una palabra."),
    c("B", T2, "Während wir Tee ___ (trinken), begann es wieder.", "tranken", "*trinken, trank, getrunken*. Con *wir*, *tranken*, y al final por *während*."),
    c("B", T2, "Es kam aus der Wand, hinter ___ früher ein Aufzug gewesen war.", "der",
      "«Detrás de la cual había habido»: algo que está quieto detrás, dativo. *Die Wand* → *hinter der*."),
    c("B", T2, "Der Hausmeister, ___ wir am nächsten Tag davon erzählten, lachte nur.", "dem",
      "Se le cuenta a alguien: dativo. *Der Hausmeister* → *dem*."),
    c("B", T2, "Seit jenem Abend grüßt sie uns, ___ sie sich immer noch beschwert.", "obwohl",
      "«Aunque se sigue quejando»: el verbo está al final, va *obwohl*. *Trotzdem* no lo mandaría ahí.", "obgleich", "wenngleich"),
    t("B", "Man hat das Rathaus renoviert. → Das Rathaus ___ renoviert worden.", "ist",
      "En la pasiva, el pasado se arma con *sein*: *ist renoviert worden*. *Hat* es de la frase de antes."),
    t("B", "Es ist verboten, hier zu parken. → Hier ___ man nicht parken.", "darf",
      "«No se puede» porque está prohibido: *darf nicht*. *Muss nicht* sería «no hace falta»."),
    t("B", "Sie hat mir geholfen, und ich danke ihr. → Ich danke ihr ___ ihre Hilfe.", "für", "«Agradecer algo» lleva preposición: *danken für*."),
    t("B", "Wenn du mich gefragt hättest, hätte ich Ja gesagt. → ___ du mich gefragt, hätte ich Ja gesagt.", "Hättest",
      "Sin *wenn*, el verbo pasa al primer lugar: *Hättest du mich gefragt…*"),
    t("B", "Die Leute sagen, dass er sehr reich ist. → Er ___ sehr reich sein.", "soll", "*Soll* repite lo que dicen otros: «dicen que es rico»."),
    t("B", "Die Kinder, die schlafen, hören nichts. → Die ___ Kinder hören nichts.", "schlafenden",
      "El que está haciendo algo: infinitivo + *d* + la terminación del adjetivo: *die schlafenden Kinder*."),
    t("B", "Er ging weg und verabschiedete sich nicht. → Er ging weg, ohne ___ zu verabschieden.", "sich",
      "«Sin despedirse»: *ohne … zu*. El verbo es *sich verabschieden* y no pierde el *sich*."),
    t("B", "Er hat sich entschlossen zu kündigen. → Er hat den Entschluss ___ zu kündigen.", "gefasst",
      "«Tomar la resolución» es *einen Entschluss fassen*. *Treffen* va con *Entscheidung*."),
    t("B", "Zuerst musst du lesen, dann antworten. → Lies zuerst, ___ du antwortest.", "bevor", "«Leé antes de contestar»: *bevor*, y el verbo al final."),
    t("B", "Der Vorschlag ist sehr teuer, man kann ihn nicht annehmen. → Der Vorschlag ist zu teuer, ___ dass man ihn annehmen könnte.", "als",
      "«Demasiado caro como para aceptarlo»: *zu … als dass*, con *könnte*."),
    f("B", "Für den Vortrag braucht sie noch eine gute ___ (vorbereiten).", "Vorbereitung", "*-ung* sobre el verbo entero: *die Vorbereitung*."),
    f("B", "Mein Lehrer war immer ___ (Geduld: que tiene paciencia).", "geduldig", "*-ig* es «que tiene»: *geduldig*, paciente."),
    f("B", "Die ___ (frei) der Presse steht im Grundgesetz.", "Freiheit", "De un adjetivo corto, el sustantivo se hace con *-heit*: *die Freiheit*."),
    f("B", "Im Winter ist der Weg ___ (Gefahr: que trae peligro).", "gefährlich", "*-lich* sobre *Gefahr*, y la *a* pasa a *ä*: *gefährlich*."),
    f("B", "Mit ein bisschen Zeit ist das ___ (machen: que se puede hacer).", "machbar", "*-bar* sobre el verbo: *machbar*, factible."),
    f("B", "Deine Sorge ist ganz ___ (nötig: que no hace falta).", "unnötig", "*un-* le da vuelta el sentido: *unnötig*, innecesario."),
    e("B", "Die Firma hat uns ein gutes Angebot ___.", ["gemacht", "gestellt", "getroffen"], "*Ein Angebot machen*. Se «ponen» las preguntas (*stellen*) y se «encuentran» las decisiones (*treffen*)."),
    e("B", "Ob es regnet, spielt für uns keine ___.", ["Rolle", "Figur", "Aufgabe"], "«No importa» es *es spielt keine Rolle*. *Figur* es un personaje, no su papel."),
    e("B", "Wir sollten auch diese Möglichkeit in Betracht ___.", ["ziehen", "nehmen", "legen"], "«Tener en cuenta» es *in Betracht ziehen*."),
    e("B", "Er hat sich mit dem Essen große Mühe ___.", ["gegeben", "genommen", "gelegt"], "«Esmerarse» es *sich Mühe geben*."),
    e("B", "(la secundaria) Mit achtzehn verließ sie das ___.", ["Gymnasium", "Fitnessstudio", "Kollegium"],
      "*Das Gymnasium* es la secundaria. *Das Kollegium* son los docentes, y para hacer ejercicio está el *Fitnessstudio*."),
    e("B", "Für einen Text an der Universität: ___, dass die Zahl weiter steigt.", ["Es ist davon auszugehen", "Ich glaube ganz fest", "Es ist ja wohl klar"],
      "El texto académico evita el «yo» y no asegura de más: *es ist davon auszugehen*, «cabe suponer»."),

    # ------------------------------------------------------------ versión C
    c("C", T3, "Kaum jemand faltet heute noch eine Karte auf, ___ das Handy den Weg kennt.", "weil",
      "El verbo está al final (*kennt*). Va *weil* o *da* (porque), y también *seit* (desde que) o *wenn* (cuando).", "da"),
    c("C", T3, "Das Handy irrt sich selten, und wir verlassen uns ___. (en eso)", "darauf",
      "*Sich verlassen auf*. Como se habla de una cosa y no de una persona, *auf* + *es* es *darauf*."),
    c("C", T3, "In einem Versuch ___ Autofahrer gebeten, den Weg aus dem Kopf zu zeichnen.", "wurden",
      "«Se les pidió»: pasiva en pasado, *wurden* + participio. El sujeto es *Autofahrer*, plural."),
    c("C", T3, "___ besser das Gerät funktionierte, desto schlechter war die Zeichnung.", "Je", "*Je … desto*: «cuanto mejor…, peor…»."),
    c("C", T3, "Das heißt nicht, dass man auf die Technik verzichten ___. (tiene que)", "muss",
      "«No quiere decir que haya que renunciar»: *muss*, al final por *dass*. *Sollte* también queda bien.", "sollte", "müsste"),
    c("C", T3, "Man könnte aber ab und zu so tun, als ___ der Akku leer.", "wäre", "«Como si estuviera vacía»: *als* + *wäre* enseguida.", "sei"),
    c("C", T3, "Das Schöne ist: Den Ort, an ___ man sich einmal verlaufen hat, vergisst man nie.", "dem",
      "*Der Ort*, y es dónde pasó algo: *an dem*. El *den* del comienzo es otra cosa, el objeto de *vergessen*."),
    c("C", T3, "Das liegt ___, dass man dort genau hinsehen musste.", "daran", "«Se debe a que» es *das liegt daran, dass*: *liegen an*."),
    c("C", T3, "Auch eine falsch ___ (verstehen) Erklärung kann also nützlich sein.", "verstandene",
      "El participio (*verstanden*, sin *ge-*) puesto delante lleva terminación: *eine verstandene Erklärung*."),
    c("C", T3, "Es sei ___, man ist gerade auf dem Weg zum Zahnarzt.", "denn", "«A no ser que» es *es sei denn*, y después el orden normal."),
    t("C", "«Kommst du mit?», fragte sie. → Sie wollte wissen, ob ich ___.", "mitkomme",
      "La pregunta contada manda el verbo al final, y ahí el que se separa se junta: *mitkomme*.", "mitkäme", "mitkommen würde"),
    t("C", "Mir sagt man nichts. → Mir wird ___ gesagt.", "nichts", "«A mí no se me dice nada»: la persona sigue en dativo (*mir*) y *nichts* es el sujeto."),
    t("C", "Er hat viel gearbeitet, aber nichts verdient. → ___ er viel gearbeitet hat, hat er nichts verdient.", "Obwohl",
      "«Aunque trabajó mucho»: *obwohl* manda *hat* al final.", "Obgleich", "Wenngleich"),
    t("C", "Er hat ganz sicher verschlafen. → Er ___ verschlafen haben.", "muss", "«Seguro que se quedó dormido»: *muss* + participio + *haben*."),
    t("C", "Wenn die Kosten steigen, bauen wir nicht. → Bei ___ Kosten bauen wir nicht.", "steigenden",
      "Infinitivo + *d*, y la terminación del dativo plural que pide *bei*: *bei steigenden Kosten*."),
    t("C", "Das Gericht hat entschieden. → Das Gericht hat eine Entscheidung ___.", "getroffen",
      "*Entscheiden* = *eine Entscheidung treffen*. De un tribunal también se dice *fällen*.", "gefällt"),
    t("C", "Alle Fragen müssen beantwortet werden. → Alle Fragen sind ___ beantworten.", "zu", "*Sein* + *zu* + infinitivo: «hay que contestarlas todas»."),
    t("C", "Sie lernte Deutsch, um in Wien zu arbeiten. Ihr Mann half ihr. → Ihr Mann half ihr, ___ sie in Wien arbeiten konnte.", "damit",
      "Cuando el que hace y el que se beneficia son dos, «para que» es *damit*. *Um … zu* pide que sea el mismo."),
    t("C", "Kaum war ich eingeschlafen, klingelte das Telefon. → Ich war kaum eingeschlafen, ___ das Telefon klingelte.", "als",
      "«Apenas me había dormido, cuando sonó»: *kaum …, als*, una sola vez en el pasado. *Wenn* sería cada vez."),
    t("C", "Der Bericht wurde vor zwei Tagen geschrieben. → Der vor zwei Tagen ___ Bericht liegt hier.", "geschriebene",
      "Todo lo que en castellano va detrás se mete delante: *der vor zwei Tagen geschriebene Bericht*."),
    f("C", "Der Zug hat fast eine Stunde ___ (verspäten).", "Verspätung", "*-ung* sobre el verbo: *die Verspätung*. «Está atrasado» es *hat Verspätung*."),
    f("C", "Ihre Erklärung war kurz und ___ (verstehen: que se entiende).", "verständlich", "*-lich* sobre la raíz de *Verstand*: *verständlich*."),
    f("C", "Der Text war fast ___ (Fehler: sin errores).", "fehlerlos", "*-los* o *-frei* son «sin»: *fehlerlos, fehlerfrei*.", "fehlerfrei"),
    f("C", "Nach der ___ (krank) musste er sich lange ausruhen.", "Krankheit", "De un adjetivo corto, con *-heit*: *die Krankheit*."),
    f("C", "So habe ich es nicht gemeint, das war ein ___ (missverstehen).", "Missverständnis", "*Miss-* es «mal» y *-nis* hace el sustantivo: *das Missverständnis*."),
    f("C", "Die ___ (lösen) des Problems war ganz einfach.", "Lösung", "*-ung* sobre el verbo: *die Lösung*."),
    e("C", "Können Sie mir bis morgen Bescheid ___?", ["sagen", "machen", "stellen"], "«Avisar» es *Bescheid sagen* (o *geben*)."),
    e("C", "(asistir) Leider konnte ich an der Konferenz nicht ___.", ["teilnehmen", "assistieren", "besuchen"],
      "*An* pide *teilnehmen*. *Besuchen* va sin preposición, y *assistieren* es ayudar a un médico."),
    e("C", "Der Raum steht Ihnen den ganzen Tag zur ___.", ["Verfügung", "Ordnung", "Stelle"], "«Estar a disposición» es *zur Verfügung stehen*."),
    e("C", "Von dem Plan haben wir Abstand ___.", ["genommen", "gemacht", "gegeben"], "«Desistir de» es *Abstand nehmen von*."),
    e("C", "(No entiendo nada.) Bei Steuern verstehe ich nur ___.", ["Bahnhof", "Spanisch", "Chinesisch"],
      "El modismo es *nur Bahnhof verstehen*. *Das kommt mir spanisch vor* también existe, y es «me suena raro»."),
    e("C", "(con interés, no con enojo) Was machst du ___ hier?", ["denn", "ja", "doch"],
      "En una pregunta, *denn* la hace amable. *Ja* y *doch* van en frases que afirman."),
]
