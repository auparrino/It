# -*- coding: utf-8 -*-
"""Lecturas de la segunda temporada del alemán (serie «Lesen»): una por
semana, de la 14 a la 26, sobre historia, filosofía, política y sociología
del mundo de habla alemana.  El formato y los controles están en
tools/de/build_lecturas.py.
"""

# Nombres propios que no se glosan (en alemán no se reconocen por la mayúscula).
NOMBRES = """
Frankfurt Paulskirche Germania Hof Milani Casino Preußen Bundestag
Georg Simmel Berlin Straßburg
Tambora Indonesien Europa Schweizer Württemberg Russland Amerika Katharina Alexander Wilhelm Hohenheim Cannstatt Oktoberfest München
Wien Ignaz Semmelweis
Arthur Schopenhauer Hegel Deutschland
Max Weber
Voigt Köpenick
Marie Juchacz Landsberg Weimar SPD
Marienthal Jahoda Österreich
Ludwig Wittgenstein Trattenbach Cambridge
Norbert Elias London Erasmus
Friedrich Nietzsche
Wolfgang Kapp Dresden Stuttgart Schweden
"""

LECTURAS = {
    14: [
        {
            "emoji": "⛪",
            "title": "Ein Parlament in der Kirche",
            "tema": "política",
            "grammar": "las preposiciones de dos casos (in, auf, über, vor, hinter) y stellen / stehen, setzen / sitzen, hängen",
            "text": """
Frankfurt, 18. Mai 1848. In vielen Städten gibt es Revolutionen, und jetzt hat Deutschland ein Parlament. Aber wohin gehen die Abgeordneten? In die Paulskirche: Dort ist viel Platz.

Eine Kirche ist kein Parlament. Der Altar muss weg. Vor die Wand stellt man einen Tisch für den Präsidenten, und über den Tisch hängt man ein Bild. Die Frau auf dem Bild hat eine Fahne und ein Schwert: Sie heißt Germania und ist das Symbol für Deutschland. Die Orgel sieht man nicht mehr, sie ist hinter dem Bild. Auf der Galerie sitzen die Zuschauer.

Und wo sitzen die Abgeordneten? Links sitzen die Demokraten: Viele wollen eine Republik. Rechts sitzen die Konservativen, und in der Mitte sitzen die Liberalen.

Am Abend gehen sie ins Gasthaus oder ins Café. Die Demokraten gehen in den «Deutschen Hof», die Konservativen ins «Café Milani», viele Liberale ins «Casino». Parteien gibt es noch nicht. Darum heißen die Gruppen wie ihre Lokale.

1849 möchte das Parlament dem König von Preußen die Krone geben. Der König sagt Nein, und bald ist das Parlament am Ende. Aber noch heute sitzen die Parteien im Bundestag links, rechts oder in der Mitte.
""",
            "gloss": {
                "revolutionen": "revoluciones", "abgeordneten": "diputados", "altar": "altar", "weg": "afuera (muss weg: hay que sacarlo)",
                "fahne": "bandera", "schwert": "espada", "symbol": "símbolo", "darum": "por eso", "orgel": "órgano (de iglesia)", "galerie": "galería, balcón interior",
                "zuschauer": "espectadores", "demokraten": "demócratas", "republik": "república", "konservativen": "conservadores",
                "liberalen": "liberales", "liberale": "liberales", "mitte": "centro", "parlament": "parlamento", "platz": "lugar", "kirche": "iglesia", "parteien": "partidos políticos", "gruppen": "grupos",
                "gasthaus": "fonda", "lokale": "bares, locales", "krone": "corona", "könig": "rey", "ende": "(am Ende sein: estar terminado)",
            },
            "questions": [
                ["¿Por qué el parlamento va a la Paulskirche?", ["porque no tiene altar", "porque tiene mucho lugar", "porque queda en el centro"], "porque tiene mucho lugar"],
                ["¿Qué tapa el cuadro de Germania?", ["el altar", "la galería", "el órgano"], "el órgano"],
                ["¿Qué hace que ese parlamento se termine pronto?", ["el rey de Prusia rechaza la corona", "los conservadores dejan la iglesia", "los partidos no eligen presidente"], "el rey de Prusia rechaza la corona"],
            ],
            "vf": [
                ["Die Konservativen sitzen in der Kirche links.", "falsch", "Rechts sitzen die Konservativen"],
                ["Das Bild hängt über dem Tisch.", "richtig"],
                ["Der Präsident kommt aus Berlin.", "steht nicht im Text"],
                ["1848 gibt es in Deutschland schon Parteien.", "falsch", "Parteien gibt es noch nicht"],
                ["Der König von Preußen möchte die Krone.", "falsch", "Der König sagt Nein"],
            ],
            "hunt": {"label": "Tocá las preposiciones de dos casos, solas o pegadas al artículo",
                     "targets": ["in", "ins", "im", "am", "auf", "über", "vor", "hinter"]},
        },
    ],
    15: [
        {
            "emoji": "👗",
            "title": "Wer macht die Mode?",
            "tema": "sociología",
            "grammar": "el adjetivo entre el artículo definido (o dieser, welcher) y el sustantivo: das neue Kleid, den alten Mantel",
            "text": """
Berlin, um 1900. Georg Simmel hält an der Universität Vorlesungen, und der Saal ist immer voll. Aber ein Gehalt hat er nicht: Seine Familie ist jüdisch, und das gefällt den konservativen Kollegen nicht.

1905 schreibt er ein Buch über die Mode. Warum trägt man in diesem Jahr den engen Rock und im nächsten den weiten? Der enge Rock ist nicht bequem, und der weite ist nicht praktisch. Simmel sagt: Darum geht es nicht.

Die Mode beginnt oben, bei den reichen Familien. Die reiche Frau kauft das neue Kleid und zeigt damit ihren Platz in der Gesellschaft. Die Nachbarin sieht das neue Kleid und möchte auch so aussehen. Sie kauft den gleichen Rock und die gleichen Schuhe. Und dann? Dann gefällt der reichen Frau das Kleid nicht mehr, und sie sucht die nächste Mode. So beginnt das alte Spiel noch einmal.

Und der Mann ohne Mode? Er trägt immer den alten Mantel. Ist er frei? Nein: Auch er schaut zuerst auf die Mode und macht dann das Gegenteil.

Welchen Pullover trägst du heute? Und wer hat diese Farbe gewählt: du oder die Mode?
""",
            "gloss": {
                "mode": "moda", "schaut": "mira", "hält": "(Vorlesungen halten: dar clases)", "vorlesungen": "clases en la universidad", "saal": "sala", "voll": "llena",
                "gehalt": "sueldo", "jüdisch": "judía", "konservativen": "conservadores", "kollegen": "colegas", "weiten": "ancho", "weite": "ancho",
                "praktisch": "práctico", "darum": "(darum geht es nicht: no se trata de eso)", "reichen": "rica, ricas", "reiche": "rica",
                "damit": "con eso", "gesellschaft": "sociedad", "gleichen": "mismo, mismos",
                "nächste": "siguiente", "nächsten": "que viene", "ohne": "sin", "gegenteil": "contrario", "frei": "libre", "familie": "familia", "familien": "familias",
                "warum": "por qué", "beginnt": "empieza", "bei": "en, entre", "platz": "lugar", "nachbarin": "vecina", "aussehen": "verse",
                "einmal": "(noch einmal: otra vez)", "gewählt": "elegido",
            },
            "questions": [
                ["¿Por qué Simmel no tiene sueldo?", ["porque no tiene alumnos", "porque su familia es judía", "porque su familia es rica"], "porque su familia es judía"],
                ["¿Qué dice Simmel de la pollera angosta y de la ancha?", ["que la comodidad no importa", "que la angosta es cómoda", "que la ancha es más práctica"], "que la comodidad no importa"],
                ["¿Por qué el hombre del sobretodo viejo tampoco es libre?", ["porque mira la moda y hace lo mismo", "porque quiere parecerse a las familias ricas", "porque mira la moda y hace lo contrario"], "porque mira la moda y hace lo contrario"],
            ],
            "vf": [
                ["Simmel schreibt 1905 ein Buch über die Mode.", "richtig"],
                ["Die Mode beginnt bei der Nachbarin.", "falsch", "Die Mode beginnt oben, bei den reichen Familien"],
                ["Simmel trägt gern den schwarzen Mantel.", "steht nicht im Text"],
                ["Reiche Frauen tragen die neue Mode zuerst.", "richtig"],
                ["Simmel sagt: Der Mann ohne Mode ist frei.", "falsch", "Ist er frei? Nein: Auch er schaut zuerst auf die Mode"],
            ],
            "hunt": {"label": "Tocá los adjetivos con terminación que van después del artículo (también si falta el sustantivo)",
                     "targets": ["konservativen", "engen", "weiten", "enge", "weite", "reichen", "reiche", "neue", "gleichen", "nächste", "nächsten", "alte", "alten"]},
        },
    ],
    16: [
        {
            "emoji": "🌋",
            "title": "Der kalte Sommer 1816",
            "tema": "historia",
            "grammar": "el comparativo y el superlativo (kälter als, so viel wie, der größte)",
            "text": """
Indonesien, April 1815. Der Vulkan Tambora bricht aus. Es ist der größte Ausbruch in der modernen Geschichte. Asche und Gase steigen sehr hoch in den Himmel und bleiben lange dort.

In Europa kennt fast niemand den Vulkan. Aber der Sommer 1816 ist viel kälter und nasser als normal. In den Schweizer Bergen schneit es sogar im Juli.

In Württemberg ist die Ernte schlecht. 1817 kostet das Getreide fast dreimal so viel wie 1815. Am schlimmsten ist es für die Armen: Sie backen Brot mit Stroh und essen Gras. Viele Familien gehen nach Russland oder nach Amerika. Dort, hoffen sie, ist das Leben besser.

Die Königin heißt Katharina. Sie ist jünger als der König und kennt die mächtigsten Leute in Europa: Zar Alexander ist ihr Bruder. Jetzt organisiert sie Suppe und Arbeit für die Armen.

1818 gründet König Wilhelm in Hohenheim eine Schule für die Landwirtschaft. Heute ist sie eine Universität. Im gleichen Jahr gibt es in Cannstatt ein Fest für die Bauern. Die Bauern mit den schönsten Tieren bekommen einen Preis. Das Fest gibt es noch heute: Es ist kleiner als das Oktoberfest in München, aber fast so alt wie das Oktoberfest.
""",
            "gloss": {
                "vulkan": "volcán", "bricht": "(bricht aus: entra en erupción)", "ausbruch": "erupción", "modernen": "moderna",
                "asche": "ceniza", "gase": "gases", "steigen": "suben", "himmel": "cielo", "nasser": "más lluvioso (nass: mojado)", "sogar": "hasta, incluso", "ernte": "cosecha",
                "getreide": "cereal", "dreimal": "tres veces", "schlimmsten": "(am schlimmsten: lo peor)",
                "armen": "pobres", "gras": "pasto", "stroh": "paja", "hoffen": "esperan", "königin": "reina", "könig": "rey",
                "mächtigsten": "más poderosos", "zar": "zar", "organisiert": "organiza", "gründet": "funda", "landwirtschaft": "agricultura",
                "gleichen": "mismo", "bauern": "campesinos", "preis": "premio", "schlecht": "mala",
                "familien": "familias", "leben": "vida", "leute": "gente", "tieren": "animales", "fast": "casi",
            },
            "questions": [
                ["¿Qué comen los más pobres en Württemberg?", ["pan de cereal, y fruta", "pan con paja, y pasto", "carne de sus animales"], "pan con paja, y pasto"],
                ["¿Qué hace la reina Katharina?", ["organiza una fiesta anual para campesinos", "funda una escuela para los campesinos", "organiza sopa y trabajo para los pobres"], "organiza sopa y trabajo para los pobres"],
                ["¿Qué campesinos reciben un premio en la fiesta de Cannstatt?", ["los de los animales más lindos", "los de los animales más grandes", "los de la cosecha más grande"], "los de los animales más lindos"],
            ],
            "vf": [
                ["1817 ist das Getreide billiger als 1815.", "falsch", "1817 kostet das Getreide fast dreimal so viel wie 1815"],
                ["Katharina ist jünger als der König.", "richtig"],
                ["Heute gibt es das Fest in Cannstatt nicht mehr.", "falsch", "Das Fest gibt es noch heute"],
                ["Der Sommer 1817 ist auch sehr kalt.", "steht nicht im Text"],
                ["Das Fest in Cannstatt ist billiger als das Oktoberfest.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los comparativos y los superlativos (la palabra sola, sin am ni als)",
                     "targets": ["größte", "kälter", "nasser", "schlimmsten", "besser", "jünger", "mächtigsten", "schönsten", "kleiner"]},
        },
    ],
    17: [
        {
            "emoji": "🧼",
            "title": "Wasch dir die Hände!",
            "tema": "historia",
            "grammar": "los reflexivos en acusativo y en dativo (sich fragen, sich die Hände waschen) y sollen",
            "text": """
Wien, 1846. Das große Krankenhaus hat zwei Kliniken für Geburten. In der ersten Klinik arbeiten Ärzte und Studenten, in der zweiten arbeiten Hebammen. In der ersten Klinik sterben viel mehr Mütter als in der zweiten: Sie bekommen Fieber und Schmerzen, und ein paar Tage später sind sie tot. Viele Frauen fürchten sich und möchten lieber in die zweite Klinik.

Der junge Arzt Ignaz Semmelweis fragt sich: Was ist hier anders? 1847 verletzt ein Student bei einer Autopsie einen Arzt am Finger. Auch der Arzt bekommt Fieber und stirbt.

Jetzt versteht Semmelweis das Problem. Die Ärzte kommen oft direkt von den Toten zu den Müttern. Sie waschen sich die Hände nur mit Seife, und das ist nicht genug. Semmelweis sagt, alle sollen sich die Hände mit Chlorkalk waschen. 1848 stirbt in der ersten Klinik nur noch etwa eine von hundert Müttern.

Aber viele Kollegen ärgern sich. Sind die Ärzte schuld am Fieber? Das möchten sie nicht hören. 1850 geht Semmelweis aus Wien weg.

Heute sagt jeder Arzt: Fühlst du dich krank? Dann ruh dich aus, und wasch dir die Hände!
""",
            "gloss": {
                "kliniken": "clínicas", "klinik": "clínica", "geburten": "partos", "hebammen": "parteras", "sterben": "mueren", "stirbt": "muere",
                "krankenhaus": "hospital", "paar": "(ein paar: unos pocos)", "hören": "oír", "tot": "muertas", "fürchten": "(fürchten sich: tienen miedo)", "anders": "distinto",
                "verletzt": "lastima, hiere", "autopsie": "autopsia", "finger": "dedo", "direkt": "directamente", "toten": "muertos",
                "seife": "jabón", "genug": "suficiente", "chlorkalk": "cal clorada (un desinfectante)", "etwa": "más o menos",
                "kollegen": "colegas", "ärgern": "(ärgern sich: se enojan)", "schuld": "(schuld sein an: tener la culpa de)", "weg": "(geht weg: se va)",
            },
            "questions": [
                ["¿Quiénes trabajan en la clínica donde mueren menos madres?", ["las parteras", "los estudiantes", "los médicos"], "las parteras"],
                ["¿Qué hace que Semmelweis entienda el problema?", ["la fiebre de un estudiante", "la muerte de un médico herido", "la muerte de una madre joven"], "la muerte de un médico herido"],
                ["¿Qué cambia Semmelweis en el lavado de manos?", ["se lavan dos veces con jabón", "se lavan antes de la autopsia", "se lavan con cal clorada"], "se lavan con cal clorada"],
            ],
            "vf": [
                ["Viele Frauen möchten lieber in die zweite Klinik.", "richtig"],
                ["1848 sterben in der ersten Klinik mehr Mütter als 1846.", "falsch", "1848 stirbt in der ersten Klinik nur noch etwa eine von hundert Müttern"],
                ["1850 geht Semmelweis aus Wien weg.", "richtig"],
                ["Die zweite Klinik ist kleiner als die erste.", "steht nicht im Text"],
                ["Nach einer Autopsie stirbt auch ein Arzt.", "richtig"],
            ],
            "hunt": {"label": "Tocá los pronombres reflexivos",
                     "targets": ["sich", "dich", "dir"]},
        },
    ],
    18: [
        {
            "emoji": "🎓",
            "title": "Zwei Philosophen, eine Stunde",
            "tema": "filosofía",
            "grammar": "weil, dass y wenn (verbo al final) y denn",
            "text": """
Berlin, 1820. Hegel ist der bekannteste Philosoph in Deutschland. Wenn er an der Universität spricht, ist der Saal voll.

Arthur Schopenhauer ist 32 Jahre alt und hat schon ein Buch mit 700 Seiten geschrieben, aber fast niemand kauft es. Jetzt darf er in Berlin Vorlesungen halten, und er kann die Stunde wählen. Er wählt genau die Stunde von Hegel. Warum? Er meint, dass Hegel ein Scharlatan ist. Und wahrscheinlich hofft er, dass die Studenten zu ihm kommen, wenn sie beide vergleichen können.

Aber es kommen nur wenige. Man weiß nicht genau, wie viele; in manchen Büchern steht, dass es fünf waren. Im Winter gibt es keine Vorlesung, weil zu wenige Studenten zu Schopenhauer wollen.

Schopenhauer braucht kein Gehalt, denn er hat Geld von seinem Vater. Deshalb kann er später ganz offen schreiben, dass viele Professoren nicht für die Philosophie leben, sondern von der Philosophie.

Erst 1851 hat ein Buch von ihm Erfolg. Hegel kann das nicht mehr sehen, weil er schon zwanzig Jahre tot ist.

Und was meinst du? Hat man recht, wenn der Saal voll ist?
""",
            "gloss": {
                "philosoph": "filósofo", "bekannteste": "más conocido", "saal": "sala", "voll": "llena",
                "vorlesungen": "clases en la universidad", "vorlesung": "clase en la universidad", "halten": "(Vorlesungen halten: dar clases)", "scharlatan": "charlatán, farsante",
                "wahrscheinlich": "probablemente", "vergleichen": "comparar", "wenige": "pocos", "manchen": "algunos", "gehalt": "sueldo", "offen": "abiertamente", "fast": "casi", "wählen": "elegir", "wählt": "elige",
                "genau": "exactamente, justo", "beide": "a los dos", "leben": "viven",
                "professoren": "profesores", "philosophie": "filosofía", "erst": "recién", "erfolg": "éxito", "tot": "muerto",
            },
            "questions": [
                ["¿Qué piensa Schopenhauer de Hegel?", ["que es un gran filósofo", "que es un charlatán", "que vive de su padre"], "que es un charlatán"],
                ["¿Qué espera Schopenhauer cuando elige la hora de Hegel?", ["que los alumnos lo prefieran", "que Hegel vaya a escucharlo", "que la universidad le pague"], "que los alumnos lo prefieran"],
                ["¿Qué critica Schopenhauer de muchos profesores?", ["que viven para la filosofía", "que hablan mal de Hegel", "que viven de la filosofía"], "que viven de la filosofía"],
            ],
            "vf": [
                ["Schopenhauer hat Geld von seinem Vater.", "richtig"],
                ["1820 kaufen viele Studenten das Buch von Schopenhauer.", "falsch", "aber fast niemand kauft es"],
                ["Hegel findet, dass Schopenhauer recht hat.", "steht nicht im Text"],
                ["Zu Schopenhauer kommen nicht viele Studenten.", "richtig"],
                ["Schopenhauer bekommt 1851 viel Geld für sein Buch.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá las conjunciones que dicen «que», «si» o «cuando», y «porque»",
                     "targets": ["wenn", "dass", "weil", "denn"]},
        },
    ],
    19: [
        {
            "emoji": "🧪",
            "title": "Kein sicherer Beruf",
            "tema": "sociología",
            "grammar": "el adjetivo después de ein / kein / sein y sin artículo (ein kleiner Saal, mit guter Arbeit)",
            "text": """
München, 7. November 1917. Es ist Krieg. In einem kleinen Saal wartet ein junges Publikum: Studenten haben den Soziologen Max Weber eingeladen. Sein Thema ist «Wissenschaft als Beruf». Die Studenten suchen einen neuen Weg für ihr Leben. Sie hoffen, dass Weber ihnen eine klare Antwort gibt.

Aber Weber beginnt mit dem Geld. Ein junger Wissenschaftler in Amerika bekommt ein kleines, aber festes Gehalt. In Deutschland bekommt er zuerst gar kein Gehalt. Und auch mit guter Arbeit findet er vielleicht nie eine feste Stelle, weil der Zufall eine große Rolle spielt. Eine wissenschaftliche Karriere, sagt Weber, ist «ein wilder Hazard».

Dann kommt ein harter Satz: Ein guter Professor ist kein Prophet. Er kann den Studenten klares Denken beibringen, aber keinen neuen Glauben geben. Die Frage «Wie sollen wir leben?» muss jeder selbst beantworten.

Warum geht man dann in die Wissenschaft? Nur mit echter Leidenschaft, meint Weber. Am Ende gibt er einen einfachen Rat: Macht eure tägliche Arbeit!

Das ist vielleicht keine schöne Antwort. Aber es ist eine ehrliche Antwort, und man liest sie noch heute.
""",
            "gloss": {
                "krieg": "guerra", "saal": "sala", "publikum": "público", "soziologen": "sociólogo", "wissenschaft": "ciencia, vida académica",
                "klare": "clara", "klares": "claro", "wissenschaftler": "científico, académico", "festes": "fijo", "feste": "fijo, estable", "zufall": "azar",
                "rolle": "papel (eine Rolle spielen: jugar un papel)", "wissenschaftliche": "académica", "karriere": "carrera", "wilder": "salvaje", "hazard": "juego de azar (palabra de Weber)",
                "prophet": "profeta", "denken": "pensar (das Denken: el pensamiento)", "glauben": "fe", "beibringen": "enseñar", "beantworten": "contestar", "echter": "verdadera", "leidenschaft": "pasión",
                "rat": "consejo", "tägliche": "diario", "ehrliche": "honesta", "thema": "tema", "weg": "camino", "leben": "vida, vivir", "beginnt": "empieza",
                "vielleicht": "quizás", "harter": "duro", "satz": "frase", "selbst": "(jeder selbst: cada uno por su cuenta)", "professor": "profesor", "ende": "final", "einfachen": "simple",
            },
            "questions": [
                ["¿Cuánto cobra en América un académico joven?", ["nada, al principio", "poco, pero seguro", "mucho, si tiene suerte"], "poco, pero seguro"],
                ["Según Weber, ¿por qué un buen académico quizás no consigue un puesto fijo?", ["porque el azar pesa mucho", "porque le falta pasión", "porque el sueldo es bajo"], "porque el azar pesa mucho"],
                ["¿Qué hace falta para dedicarse a la ciencia, según Weber?", ["una creencia verdadera", "un puesto bien pagado", "una pasión verdadera"], "una pasión verdadera"],
            ],
            "vf": [
                ["In Deutschland bekommt ein junger Wissenschaftler zuerst ein gutes Gehalt.", "falsch", "In Deutschland bekommt er zuerst gar kein Gehalt"],
                ["Studenten haben Weber eingeladen.", "richtig"],
                ["Weber trinkt am Abend mit den Studenten Bier.", "steht nicht im Text"],
                ["Weber möchte den Studenten einen neuen Glauben geben.", "falsch", "aber keinen neuen Glauben geben"],
                ["Weber wohnt seit 1917 in München.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los adjetivos con terminación (todos van después de ein, kein, eure… o sin artículo)",
                     "targets": ["kleinen", "junges", "neuen", "klare", "junger", "kleines", "harter", "festes", "guter", "feste", "große",
                                 "wissenschaftliche", "wilder", "klares", "echter", "einfachen", "tägliche", "schöne", "ehrliche"]},
        },
    ],
    20: [
        {
            "emoji": "🪖",
            "title": "Der falsche Hauptmann",
            "tema": "historia",
            "grammar": "las preposiciones con acusativo (für, ohne, gegen, durch) y con dativo (seit, nach, bei, aus, mit, von, zu)",
            "text": """
1906 ist Wilhelm Voigt 57 Jahre alt. Seit ein paar Monaten ist er frei, nach fünfzehn Jahren im Gefängnis. Er wohnt bei seiner Schwester in der Nähe von Berlin und arbeitet als Schuhmacher in einer Fabrik. Aber für die Polizei ist er ein gefährlicher Mann: Seit August darf er dort nicht mehr wohnen. Einen Pass hat er auch nicht.

Voigt kauft eine gebrauchte Uniform. Am 16. Oktober geht er mit der Uniform durch Berlin, trifft Soldaten auf der Straße und gibt ihnen einen Befehl. Etwa zehn Männer fahren mit ihm nach Köpenick. Kein Soldat fragt nach seinem Ausweis.

Im Rathaus verhaftet er den Bürgermeister. Dann geht er zur Kasse und nimmt 3557 Mark. Er unterschreibt sogar eine Quittung, mit einem falschen Namen. Gegen fünf Uhr ist er weg.

Zehn Tage später findet ihn die Polizei. Voigt sagt, dass er nur einen Pass gesucht hat. Aber in diesem Rathaus gibt es gar keine Pässe, und die Richter glauben ihm nicht: Er muss für vier Jahre ins Gefängnis.

Ganz Deutschland lacht. Ohne Uniform ist Voigt niemand, mit Uniform kann er alles. 1908 lässt ihn der Kaiser frei. Seit 1996 steht vor dem Rathaus ein Hauptmann aus Bronze.
""",
            "gloss": {
                "hauptmann": "capitán", "frei": "libre (lässt ihn frei: lo deja libre)", "gefängnis": "cárcel", "nähe": "(in der Nähe von: cerca de)",
                "schuhmacher": "zapatero", "gefährlicher": "peligroso", "gebrauchte": "usado", "uniform": "uniforme",
                "trifft": "encuentra", "soldaten": "soldados", "soldat": "soldado", "befehl": "orden", "rathaus": "municipalidad", "verhaftet": "arresta",
                "bürgermeister": "intendente", "mark": "marcos (moneda)", "sogar": "hasta, incluso", "quittung": "recibo", "falschen": "falso",
                "richter": "jueces", "gegen": "a eso de (con una hora)", "weg": "(ist weg: ya no está)", "etwa": "unos, más o menos", "paar": "(ein paar: unos pocos)",
                "fabrik": "fábrica", "polizei": "policía", "kasse": "caja", "lacht": "se ríe", "lässt": "(lässt ihn frei: lo deja libre)", "kaiser": "emperador", "bronze": "bronce",
            },
            "questions": [
                ["¿Por qué Voigt ya no puede vivir con su hermana?", ["porque la policía no lo deja", "porque no le dieron un pasaporte", "porque vuelve a la cárcel"], "porque la policía no lo deja"],
                ["¿Qué dice Voigt cuando lo encuentra la policía?", ["que solo necesitaba la plata", "que solo buscaba un pasaporte", "que solo cumplía una orden"], "que solo buscaba un pasaporte"],
                ["¿Por qué no le creen los jueces?", ["porque ya tenía un pasaporte", "porque los soldados lo acusaron", "porque allá no daban pasaportes"], "porque allá no daban pasaportes"],
            ],
            "vf": [
                ["Voigt unterschreibt mit seinem richtigen Namen.", "falsch", "Er unterschreibt sogar eine Quittung, mit einem falschen Namen"],
                ["Voigt wohnt zuerst bei seiner Schwester.", "richtig"],
                ["Der Bürgermeister bekommt einen Brief von Voigt.", "steht nicht im Text"],
                ["Kein Soldat möchte wissen, wer Voigt ist.", "richtig"],
                ["1906 ist Voigt seit fünfzehn Jahren frei.", "falsch", "Seit ein paar Monaten ist er frei, nach fünfzehn Jahren im Gefängnis"],
            ],
            "hunt": {"label": "Tocá las preposiciones que piden siempre el mismo caso, solas o pegadas al artículo (las de dónde / adónde no)",
                     "targets": ["für", "ohne", "gegen", "durch", "seit", "nach", "bei", "von", "aus", "mit", "zur"]},
        },
    ],
    21: [
        {
            "emoji": "🎙️",
            "title": "Meine Herren und Damen!",
            "tema": "política",
            "grammar": "el Präteritum (durfte, musste, ging, sprach) y als / wenn",
            "text": """
Als Marie Juchacz ein Kind war, durften Frauen in Deutschland nicht wählen. In Preußen durften sie nicht einmal Mitglied in einer Partei sein. Ihre Familie wohnte in Landsberg und hatte wenig Geld. Nach der Schule musste Marie arbeiten: zuerst als Dienstmädchen, dann in einer Fabrik und in der Krankenpflege. Später nähte sie Kleider.

Ihre Ehe war nicht glücklich. Sie nahm ihre zwei Kinder und ging nach Berlin. Als Frauen 1908 endlich in die Parteien durften, ging sie in die SPD.

Im November 1918 war der Krieg zu Ende, und der Kaiser musste gehen. Jetzt bekamen die Frauen das Wahlrecht, und im Januar 1919 wählten sie zum ersten Mal.

Am 19. Februar 1919 ging Marie Juchacz im Parlament in Weimar nach vorn. Zum ersten Mal sprach eine Frau im nationalen Parlament. Sie sagte: «Meine Herren und Damen!» Da lachten viele. Aber sie sprach ruhig weiter. Die Frauen mussten der Regierung nicht danken, sagte sie: Das Wahlrecht war kein Geschenk, es war selbstverständlich.

Damals saßen 37 Frauen im Parlament. Heute lacht niemand mehr, wenn eine Frau im Parlament spricht.
""",
            "gloss": {
                "einmal": "(nicht einmal: ni siquiera)", "wählen": "votar", "wählten": "votaron", "mitglied": "miembro", "familie": "familia",
                "partei": "partido político", "parteien": "partidos políticos", "dienstmädchen": "mucama", "krankenpflege": "cuidado de enfermos", "nähte": "cosía",
                "ehe": "matrimonio", "endlich": "por fin", "krieg": "guerra", "ende": "(zu Ende sein: terminarse)", "kaiser": "emperador", "wahlrecht": "derecho al voto",
                "bekamen": "recibieron", "parlament": "parlamento", "vorn": "(nach vorn: al frente)", "damen": "señoras", "lachten": "se rieron", "lacht": "se ríe", "ruhig": "tranquila",
                "weiter": "(sprach weiter: siguió hablando)", "regierung": "gobierno", "nationalen": "nacional", "selbstverständlich": "lo más natural, lo que corresponde",
            },
            "questions": [
                ["¿Qué no podían hacer las mujeres en Prusia cuando Marie era chica?", ["trabajar en una fábrica", "entrar en un partido", "terminar la escuela"], "entrar en un partido"],
                ["¿Qué pasa cuando ella empieza su discurso?", ["muchos se ríen", "muchos aplauden", "muchos se van"], "muchos se ríen"],
                ["¿Qué hizo Marie Juchacz en 1908?", ["entró en un partido", "votó por primera vez", "habló en el parlamento"], "entró en un partido"],
            ],
            "vf": [
                ["Marie Juchacz ging mit ihren Kindern nach Berlin.", "richtig"],
                ["Im November 1918 wählten die Frauen zum ersten Mal.", "falsch", "im Januar 1919 wählten sie zum ersten Mal"],
                ["Marie Juchacz sprach im Parlament eine Stunde lang.", "steht nicht im Text"],
                ["Marie Juchacz dankte der Regierung für das Wahlrecht.", "falsch", "Die Frauen mussten der Regierung nicht danken"],
                ["Ihr Mann blieb allein in Landsberg.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá todos los verbos en Präteritum",
                     "targets": ["war", "durften", "wohnte", "hatte", "musste", "nähte", "nahm", "ging", "bekamen", "wählten",
                                 "sprach", "sagte", "lachten", "mussten", "saßen"]},
        },
    ],
    22: [
        {
            "emoji": "⌚",
            "title": "Worauf warten die Männer?",
            "tema": "sociología",
            "grammar": "los verbos con preposición (warten auf, sich interessieren für, sprechen über) y worauf / daran",
            "text": """
Marienthal war ein Dorf in Österreich mit einer großen Textilfabrik. 1930 machte die Fabrik zu. In 367 von 478 Familien hatte bald niemand mehr Arbeit.

Ende 1931 kam eine Gruppe aus Wien. Marie Jahoda, eine junge Psychologin, und ihre Kollegen interessierten sich für eine einfache Frage: Was machen Menschen mit so viel freier Zeit? Lesen sie mehr? Kümmern sie sich mehr um Politik?

Das Gegenteil war der Fall. Die Bibliothek kostete nichts mehr, aber die Leute nahmen nur noch halb so viele Bücher mit nach Hause wie früher. Sie sprachen weniger über Politik. Die Zeitung war für Arbeitslose billiger, trotzdem verzichteten viele auf sie.

Die Forscher standen auch mit einer Uhr hinter einem Fenster und achteten auf die Dorfstraße. Die Frauen gingen schneller als die Männer, denn zu Hause wartete viel Arbeit auf sie. Die Männer blieben oft stehen. Worauf warteten sie? Auf nichts. Von hundert Männern trugen 88 keine Uhr.

1933 erschien das Buch «Die Arbeitslosen von Marienthal». Es erinnert uns daran, dass Arbeit nicht nur Geld bringt. Sie gibt dem Tag auch eine Form.
""",
            "gloss": {
                "textilfabrik": "fábrica textil", "familien": "familias", "ende": "a fines de", "gruppe": "grupo", "psychologin": "psicóloga", "einfache": "simple",
                "menschen": "personas", "kümmern": "(sich kümmern um: ocuparse de)", "politik": "política", "gegenteil": "contrario", "fall": "(der Fall sein: ser así)", "bibliothek": "biblioteca", "halb": "la mitad (halb so viele: la mitad)",
                "weniger": "menos", "verzichteten": "(verzichten auf: renunciar a, dejar)", "arbeitslose": "desocupados", "arbeitslosen": "desocupados",
                "forscher": "investigadores", "trugen": "llevaban puesto", "dorfstraße": "calle del pueblo", "achteten": "(achten auf: prestar atención a, observar)", "erschien": "salió, se publicó", "form": "forma",
            },
            "questions": [
                ["¿A cuánta gente del pueblo le faltaba el trabajo?", ["a la mitad de las familias", "a la mayoría de las familias", "a una de cada diez familias"], "a la mayoría de las familias"],
                ["¿Por qué las mujeres caminaban más rápido?", ["las esperaban los hombres", "las miraban los investigadores", "las esperaba trabajo en casa"], "las esperaba trabajo en casa"],
                ["¿Qué muestra que tantos hombres no llevaran reloj?", ["que la hora ya no les importaba", "que siempre andaban apurados", "que estaban esperando a alguien"], "que la hora ya no les importaba"],
            ],
            "vf": [
                ["Die Männer in Marienthal gingen schneller als die Frauen.", "falsch", "Die Frauen gingen schneller als die Männer"],
                ["Die Bibliothek kostete nichts mehr.", "richtig"],
                ["Marie Jahoda wohnte als Kind in Marienthal.", "steht nicht im Text"],
                ["Viele Arbeitslose lasen keine Zeitung mehr.", "richtig"],
                ["1932 kam eine neue Fabrik nach Marienthal.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los verbos que van con una preposición fija (el verbo, no la preposición) y los compuestos worauf y daran",
                     "targets": ["interessierten", "kümmern", "sprachen", "verzichteten", "achteten", "wartete", "warteten", "worauf", "erinnert", "daran"]},
        },
    ],
    23: [
        {
            "emoji": "🏔️",
            "title": "Der Millionär wird Lehrer",
            "tema": "filosofía",
            "grammar": "werden (llegar a ser y futuro), el infinitivo con zu, um … zu y damit",
            "text": """
1919 kommt Ludwig Wittgenstein aus dem Krieg nach Wien zurück. Er ist dreißig Jahre alt, und durch das Erbe von seinem Vater ist er einer von den reichsten Männern in Österreich. Er hat auch ein kurzes Buch über Logik geschrieben und glaubt, dass es für die Philosophie jetzt nichts mehr zu tun gibt.

Was wird er nun machen? Er beschließt, sein ganzes Geld seinen Geschwistern zu geben und Lehrer zu werden. Um in einer Volksschule zu arbeiten, muss er zuerst selbst wieder lernen: Er macht eine Ausbildung mit viel jüngeren Leuten.

1920 beginnt er, in Trattenbach zu unterrichten, einem kleinen Dorf in den Bergen. Damit die Kinder besser schreiben, macht er später mit ihnen ein eigenes Wörterbuch. Aber er ist ungeduldig, und manchmal schlägt er die Kinder. 1926 schlägt er einen Jungen auf den Kopf, und der Junge wird ohnmächtig. Danach will Wittgenstein nie wieder Lehrer sein.

Er arbeitet als Gärtner und plant mit einem Freund ein Haus für seine Schwester. Langsam versteht er, dass sein Buch doch nicht alle Probleme löst. 1929 geht er nach Cambridge zurück, um noch einmal anzufangen. Seine neuen Ideen werden die Philosophie verändern.
""",
            "gloss": {
                "krieg": "guerra", "erbe": "herencia", "logik": "lógica", "philosophie": "filosofía", "ganzes": "toda", "volksschule": "escuela primaria",
                "unterrichten": "dar clases", "eigenes": "propio", "wörterbuch": "diccionario", "schlägt": "les pega, golpea", "ohnmächtig": "(ohnmächtig werden: desmayarse)",
                "gärtner": "jardinero", "löst": "resuelve", "verändern": "cambiar", "reichsten": "más ricos", "nun": "ahora", "selbst": "él mismo", "wieder": "de nuevo (nie wieder: nunca más)", "ungeduldig": "impaciente", "manchmal": "a veces",
            },
            "questions": [
                ["¿Por qué deja de ser maestro?", ["le ofrecieron un puesto en Cambridge", "le pegó a un chico, que se desmayó", "quiso hacerle una casa a la hermana"], "le pegó a un chico, que se desmayó"],
                ["¿Para qué hace un diccionario con los chicos?", ["para que lean su libro", "para que aprendan lógica", "para que escriban mejor"], "para que escriban mejor"],
                ["¿Por qué vuelve a la filosofía?", ["porque ve que su libro no alcanza", "porque ya gastó toda su herencia", "porque su hermana se lo pide"], "porque ve que su libro no alcanza"],
            ],
            "vf": [
                ["Wittgenstein wird Lehrer, um reich zu werden.", "falsch", "sein ganzes Geld seinen Geschwistern zu geben und Lehrer zu werden"],
                ["1929 geht Wittgenstein nach Cambridge zurück.", "richtig"],
                ["Wittgenstein war als Lehrer sehr geduldig.", "falsch", "er ist ungeduldig, und manchmal schlägt er die Kinder"],
                ["Wittgenstein plant das Haus für seine Schwester allein.", "falsch", "plant mit einem Freund ein Haus für seine Schwester"],
                ["Der Junge kommt nach einer Woche wieder in die Schule.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá las formas de werden y las palabritas que dicen «para» o van delante de un infinitivo",
                     "targets": ["wird", "werden", "um", "zu", "damit"]},
        },
    ],
    24: [
        {
            "emoji": "🍴",
            "title": "Mit drei Fingern essen",
            "tema": "sociología",
            "grammar": "las oraciones de relativo (der, die, das, dem, wo, was) con el verbo al final",
            "text": """
Norbert Elias war ein Soziologe, den lange fast niemand kannte. 1933 musste er aus Deutschland weg, weil er Jude war. In London saß er oft in der Bibliothek und las alte Bücher, die gutes Benehmen erklärten.

In einem Buch, das Erasmus 1530 für Kinder schrieb, fand er zum Beispiel diese Regel: Man soll das Fleisch mit drei Fingern nehmen, nicht mit der ganzen Hand. Damals stand oft nur eine Schüssel auf dem Tisch, aus der alle aßen. Eine Gabel war etwas, was nur wenige Leute benutzten.

Warum änderte sich das? Elias suchte die Antwort am Hof, wo viele Menschen eng zusammenlebten. Dort beobachtete jeder den anderen. Langsam schämten sich die Leute für Dinge, die früher normal waren. Und eine Regel, die zuerst von außen kam, war am Ende im eigenen Kopf. Das ist der Prozess, dem Elias den Namen «Zivilisation» gab.

1939 druckte ein Verlag in der Schweiz das Buch, aber dann begann der Krieg, und kaum jemand las es. Die Nazis ermordeten seine Mutter, der er aus England nicht helfen konnte. Erst das Taschenbuch, das 1976 erschien, machte ihn berühmt. Da war Elias fast achtzig.
""",
            "gloss": {
                "soziologe": "sociólogo", "bibliothek": "biblioteca", "benehmen": "comportamiento, modales", "jude": "judío",
                "regel": "regla", "fingern": "dedos", "ganzen": "toda", "schüssel": "fuente, bol", "benutzten": "usaban", "hof": "corte", "menschen": "personas",
                "änderte": "(änderte sich: cambió)", "zusammenlebten": "convivían", "beobachtete": "observaba", "schämten": "(schämten sich für: les daba vergüenza)", "außen": "afuera", "eigenen": "propia", "prozess": "proceso",
                "zivilisation": "civilización", "druckte": "imprimió", "verlag": "editorial", "gabel": "tenedor", "fast": "casi", "anderen": "otro", "dinge": "cosas", "ende": "final", "begann": "empezó", "krieg": "guerra", "kaum": "casi (kaum jemand: casi nadie)", "nazis": "nazis",
                "ermordeten": "asesinaron", "erst": "recién", "taschenbuch": "edición de bolsillo", "erschien": "salió, se publicó", "berühmt": "famoso",
            },
            "questions": [
                ["¿Qué leía Elias en Londres?", ["libros de cuentos para chicos", "libros sobre buenos modales", "libros sobre la cocina antigua"], "libros sobre buenos modales"],
                ["¿Cómo se comía a menudo en la época de Erasmo?", ["cada uno con su tenedor", "cada uno de su plato", "todos de una misma fuente"], "todos de una misma fuente"],
                ["¿Qué hizo famoso a Elias?", ["la primera edición suiza de 1939", "la edición de bolsillo de 1976", "la edición inglesa de 1933"], "la edición de bolsillo de 1976"],
            ],
            "vf": [
                ["Elias war 1939 schon berühmt.", "falsch", "Erst das Taschenbuch, das 1976 erschien, machte ihn berühmt"],
                ["Elias ging aus Deutschland weg, weil er Jude war.", "richtig"],
                ["Elias aß immer mit einer Gabel aus Silber.", "steht nicht im Text"],
                ["Am Hof sah jeder, was die anderen machten.", "richtig"],
                ["Erasmus schrieb sein Buch für die Leute am Hof.", "falsch", "In einem Buch, das Erasmus 1530 für Kinder schrieb"],
            ],
            "hunt": {"label": "Tocá el verbo conjugado que cierra cada oración de relativo",
                     "targets": ["kannte", "erklärten", "schrieb", "aßen", "benutzten", "zusammenlebten", "waren", "kam", "gab", "konnte", "erschien"]},
        },
    ],
    25: [
        {
            "emoji": "⏳",
            "title": "Noch einmal, genau so",
            "tema": "filosofía",
            "grammar": "el Konjunktiv II (würde, wäre, hätte, könnte, sollte) y wenn irreal",
            "text": """
Im August 1881 ging Friedrich Nietzsche in den Schweizer Bergen an einem See spazieren. Neben einem großen Stein blieb er stehen, denn plötzlich kam ihm ein Gedanke. Ein Jahr später machte er daraus eine Frage:

Was wäre, wenn nachts ein Dämon in dein Zimmer kommen würde? Er würde dir sagen, dass du dieses Leben noch einmal leben musst, und nicht nur einmal, sondern unendlich oft. Nichts wäre neu. Jeder Schmerz und jede Freude würden zurückkommen, auch diese Spinne und dieses Mondlicht zwischen den Bäumen.

Was würdest du tun? Würdest du den Dämon hassen? Oder könntest du ihm sagen, dass du noch nie etwas Schöneres gehört hast?

Nietzsche hatte kein leichtes Leben: Er war oft krank und oft allein. Auch seine Kopfschmerzen würden unendlich oft zurückkommen. Trotzdem wollte er Ja sagen können.

Die Frage ist wie eine Prüfung. Wenn alles zurückkommen würde, hätte jede kleine Entscheidung ein großes Gewicht. Willst du diesen Abend, diesen Streit, diese Arbeit wirklich noch einmal? Wenn deine Antwort Nein wäre, solltest du vielleicht etwas ändern. Du könntest morgen anfangen.
""",
            "gloss": {
                "see": "lago", "stein": "piedra", "gedanke": "idea", "plötzlich": "de golpe", "zurückkommen": "volver", "ändern": "cambiar", "daraus": "de eso", "dämon": "demonio",
                "unendlich": "infinitamente", "schmerz": "dolor", "freude": "alegría", "spinne": "araña", "mondlicht": "luz de la luna", "bäumen": "árboles", "hassen": "odiar",
                "schöneres": "más lindo", "prüfung": "prueba, examen", "entscheidung": "decisión", "gewicht": "peso", "streit": "pelea",
            },
            "questions": [
                ["¿Cómo se le ocurrió la idea a Nietzsche?", ["soñando, una noche de luna", "enfermo, solo en su cuarto", "caminando junto a un lago"], "caminando junto a un lago"],
                ["¿Por qué era difícil para Nietzsche decir que sí?", ["volverían sus dolores de cabeza", "tendría que vivir una vida nueva", "el demonio no lo dejaría dormir"], "volverían sus dolores de cabeza"],
                ["¿Para qué sirve la pregunta?", ["para conocer el futuro", "para pesar cada decisión", "para olvidar los dolores"], "para pesar cada decisión"],
            ],
            "vf": [
                ["In dem neuen Leben wäre alles anders.", "falsch", "Nichts wäre neu"],
                ["Nietzsche war oft krank.", "richtig"],
                ["Nietzsche war nie allein.", "falsch", "Er war oft krank und oft allein"],
                ["Nietzsche würde gern immer in der Schweiz leben.", "steht nicht im Text"],
                ["Nietzsche sprach mit einem Freund über den Dämon.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá las formas del Konjunktiv II: lo imaginado, no lo que pasó",
                     "targets": ["wäre", "würde", "würden", "würdest", "könntest", "hätte", "solltest"]},
        },
    ],
    26: [
        {
            "emoji": "🚋",
            "title": "Ein Putsch ohne Strom",
            "tema": "política",
            "grammar": "el genitivo (des, der) con wegen, trotz, während, y las preguntas indirectas con ob y wie",
            "text": """
In der Nacht zum 13. März 1920 marschierten Soldaten nach Berlin. Sie waren gegen die Regierung der jungen Republik. Die Minister fragten die Generäle, ob die Armee ihnen helfen würde. Die meisten Generäle wollten nicht. So musste die Regierung noch in der Nacht fliehen, zuerst nach Dresden, dann nach Stuttgart.

Am Morgen saß der Nationalist Wolfgang Kapp im Büro des Kanzlers. Er hatte Soldaten und Waffen, aber wusste er auch, wie man ein Land regiert?

Die Gewerkschaften riefen die Arbeiter zum Streik auf, und etwa zwölf Millionen Menschen machten mit. Während des Streiks fuhren fast keine Züge, und es gab keine Zeitungen. Wegen des Streiks hatte Berlin auch kein Wasser, kein Gas und keinen Strom. Kapp brauchte Geld, aber die Beamten der Reichsbank gaben ihm nichts. In den Ministerien wollten viele nicht für ihn arbeiten.

Trotz der Soldaten war der Putsch nach vier Tagen zu Ende. Am 17. März gab Kapp auf, und später floh er nach Schweden. Dieses Mal war die Macht des Militärs kleiner als die Macht der Arbeiter.

Die Regierung kam zurück, aber eine Frage blieb offen: ob die Republik ihrer eigenen Armee vertrauen konnte.
""",
            "gloss": {
                "putsch": "golpe de Estado", "strom": "electricidad", "marschierten": "marcharon", "soldaten": "soldados", "regierung": "gobierno", "republik": "república",
                "minister": "ministros", "generäle": "generales", "armee": "ejército", "fliehen": "huir", "floh": "huyó", "fast": "casi", "gab": "(gab … auf: abandonó; es gab: había)", "nationalist": "nacionalista", "kanzlers": "canciller", "waffen": "armas", "regiert": "gobierna",
                "gewerkschaften": "sindicatos", "riefen": "(riefen … auf: llamaron a)", "arbeiter": "obreros", "menschen": "personas", "gas": "gas", "beamten": "empleados públicos", "reichsbank": "banco central",
                "ministerien": "ministerios", "macht": "poder", "militärs": "ejército, militares", "offen": "abierta", "eigenen": "propio", "vertrauen": "confiar en",
            },
            "questions": [
                ["¿Por qué tuvo que huir el gobierno?", ["los obreros hicieron una huelga general", "los generales no quisieron ayudarlo", "los empleados no le dieron plata"], "los generales no quisieron ayudarlo"],
                ["¿Qué hizo el Banco Central?", ["le prestó plata a Kapp", "les pagó a los huelguistas", "no le dio plata a Kapp"], "no le dio plata a Kapp"],
                ["¿Cómo terminó el golpe?", ["Kapp abandonó y huyó a Suecia", "Kapp cayó preso en Stuttgart", "los generales echaron a Kapp"], "Kapp abandonó y huyó a Suecia"],
            ],
            "vf": [
                ["Während des Streiks fuhren in Berlin alle Züge.", "falsch", "Während des Streiks fuhren fast keine Züge"],
                ["Die Regierung ging zuerst nach Dresden.", "richtig"],
                ["Kapp fragte in Schweden, ob er dort Arbeit finden könnte.", "steht nicht im Text"],
                ["Der Putsch dauerte weniger als eine Woche.", "richtig"],
                ["Kapp bekam von der Reichsbank kein Geld.", "richtig"],
            ],
            "hunt": {"label": "Tocá las preposiciones de genitivo, el artículo des y las palabras que abren una pregunta indirecta",
                     "targets": ["wegen", "trotz", "während", "des", "ob", "wie"]},
        },
    ],
}
