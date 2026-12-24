# -*- coding: utf-8 -*-
"""Lecturas de la primera temporada del alemán (serie «Lesen»): una por
semana, de la 2 a la 13, sobre historia, filosofía y política del mundo de
habla alemana.  El formato y los controles están en tools/de/build_lecturas.py.
"""

# Nombres propios que no se glosan (en alemán no se reconocen por la mayúscula).
NOMBRES = """
Martin Luther Wittenberg Immanuel Kant Königsberg Deutschland Deutsch Latein
Hannah Arendt Hannover Hitler Paris New York Jerusalem Adolf Eichmann
Jacob Wilhelm Grimm Hanau Dortchen Wild Hänsel Gretel Rotkäppchen
Mainz Johannes Johann Gutenberg Fust Texas
Appenzell Landsgemeinde
Berlin DDR Günter Schabowski Tagesschau Bornholmer Harald Jäger
Friedrich II
Weimar Wolfgang Goethe Frauenplan Carl August Schiller Charlotte
Otto Bismarck Reichstag
Lübeck Hanse London Brügge Bergen Nowgorod Lüneburg Hamburg HH
Wien Karl VI Maria Theresia Preußen Schlesien Ungarn Österreich Böhmen Marie Antoinette Ludwig Dauphin Frankreich Europa
"""

LECTURAS = {
    2: [
        {
            "emoji": "🗽",
            "title": "Wer ist Hannah Arendt?",
            "tema": "filosofía",
            "grammar": "sein, kommen, wohnen y las preguntas con W (wer, wo, woher)",
            "text": """
Wer ist das? Das ist Hannah Arendt. Sie ist Philosophin. Woher kommt sie? Sie kommt aus Hannover. Als Kind wohnt sie in Königsberg: das ist die Stadt von Kant.

1933 ist Hitler Kanzler. Hannah Arendt ist Jüdin, und Deutschland ist gefährlich. Wo wohnt sie jetzt? In Paris. Und 1941? In New York. Dort ist sie Professorin.

1961 ist sie in Jerusalem, beim Prozess gegen Adolf Eichmann. Wer ist Eichmann? Ein Nazi, ein Organisator vom Holocaust. Ist er ein Monster? Nein: er ist normal, ein Bürokrat. Das ist die «Banalität des Bösen».
""",
            "gloss": {
                "philosophin": "filósofa", "als": "como (als Kind: de chica)", "kanzler": "canciller",
                "jüdin": "judía", "gefährlich": "peligroso", "jetzt": "ahora", "dort": "allá",
                "professorin": "profesora", "beim": "en el", "gegen": "contra",
                "organisator": "organizador", "vom": "del", "bürokrat": "burócrata", "banalität": "banalidad", "des": "del", "bösen": "mal",
            },
            "questions": [
                ["¿Dónde vive Hannah Arendt de chica?", ["en Königsberg", "en Nueva York", "en París"], "en Königsberg"],
                ["¿Dónde vive cuando Hitler ya es canciller?", ["en Hannover", "en París", "en Nueva York"], "en París"],
                ["¿Qué hace en Nueva York?", ["trabaja en un diario", "estudia derecho", "enseña en la universidad"], "enseña en la universidad"],
            ],
            "vf": [
                ["Hannah Arendt kommt aus Berlin.", "falsch", "Sie kommt aus Hannover"],
                ["1941 wohnt Hannah Arendt in New York.", "richtig"],
                ["Eichmann ist ein Monster.", "falsch", "Nein: er ist normal, ein Bürokrat"],
            ],
            "hunt": {"label": "Tocá las palabras que preguntan y las formas de sein",
                     "targets": ["wer", "woher", "wo", "ist"]},
        },
    ],
    3: [
        {
            "emoji": "📜",
            "title": "Ein Mann und ein Buch",
            "tema": "historia",
            "grammar": "der / die / das, ein / eine y kein / keine",
            "text": """
Das ist Martin Luther. Er kommt aus Deutschland und wohnt in Wittenberg. Wittenberg ist keine große Stadt. Luther ist Lehrer und Mönch. Das Haus ist alt, das Zimmer ist klein. Hier sind ein Tisch, ein Stuhl und eine Lampe.

Die Bibel ist ein Buch. Aber sie ist auf Latein, und Latein ist schwer. Ein Kind, eine Frau, ein Mann aus Wittenberg: sie lesen kein Latein. Luther sagt: «Das ist nicht gut. Das Buch ist für alle.»

Luther übersetzt die Bibel. Jetzt ist sie auf Deutsch, und das Deutsch ist nicht schwer. Das Buch ist sehr bekannt, und Luther auch.
""",
            "gloss": {
                "große": "grande", "mönch": "monje", "alt": "viejo", "klein": "chico", "bibel": "Biblia",
                "aber": "pero", "auf": "en (un idioma)", "schwer": "difícil", "lesen": "leen", "sagt": "dice",
                "für": "para", "alle": "todos", "übersetzt": "traduce", "jetzt": "ahora",
                "bekannt": "conocido", "nicht": "no",
            },
            "questions": [
                ["¿Dónde vive Lutero?", ["en Wittenberg", "en Berlín", "en Roma"], "en Wittenberg"],
                ["¿Qué muebles hay en el cuarto de Lutero?", ["una mesa y una silla", "una cama y una mesa", "dos sillas y una cama"], "una mesa y una silla"],
                ["¿Cómo es el alemán de su Biblia?", ["difícil, como el latín", "fácil de leer", "muy antiguo"], "fácil de leer"],
            ],
            "vf": [
                ["Wittenberg ist eine große Stadt.", "falsch", "Wittenberg ist keine große Stadt"],
                ["Luther ist Lehrer.", "richtig"],
                ["Das Zimmer ist groß.", "falsch", "das Zimmer ist klein"],
            ],
            "hunt": {"label": "Tocá los «un, una» y sus negaciones, los «ningún, ninguna»",
                     "targets": ["ein", "eine", "kein", "keine"]},
        },
    ],
    4: [
        {
            "emoji": "📚",
            "title": "Zwei Brüder und ein Wörterbuch",
            "tema": "historia",
            "grammar": "el presente regular, haben y el acusativo (einen, den)",
            "text": """
Jacob und Wilhelm Grimm sind Brüder. Sie kommen aus Hanau und haben viele Geschwister. 1796 ist der Vater tot, und die Familie hat wenig Geld. Die Brüder lernen und arbeiten viel.

Sie haben einen Plan: sie sammeln Märchen. Freunde erzählen, und die Brüder notieren. Eine Frau, Dortchen Wild, kennt viele Märchen; 1825 heiratet Wilhelm sie. 1812 machen die Brüder ein Buch: «Kinder- und Hausmärchen». Heute kennt die Welt «Hänsel und Gretel» und «Rotkäppchen».

1838 beginnen sie ein Wörterbuch. Sie brauchen viel Zeit. Wilhelm macht den Buchstaben D, Jacob macht A, B, C und E. 1863 stirbt Jacob beim Wort «Frucht». Das Wörterbuch ist erst 1961 fertig.
""",
            "gloss": {
                "tot": "muerto", "familie": "familia", "wenig": "poco", "geld": "plata", "sammeln": "juntan, coleccionan",
                "märchen": "cuentos (de hadas)", "erzählen": "cuentan", "notieren": "anotan", "hausmärchen": "cuentos del hogar",
                "welt": "mundo", "beginnen": "empiezan", "wörterbuch": "diccionario", "stirbt": "muere", "beim": "en la",
                "wort": "palabra", "frucht": "fruta", "erst": "recién", "fertig": "terminado",
            },
            "questions": [
                ["¿Qué pasa en la familia Grimm en 1796?", ["muere el padre", "nace Wilhelm", "se mudan a Berlín"], "muere el padre"],
                ["¿Qué hacen los hermanos con los cuentos?", ["escuchan a amigos y los anotan", "los inventan solos", "los traducen del francés"], "escuchan a amigos y los anotan"],
                ["¿Quién les cuenta muchos cuentos?", ["la madre de los dos", "un librero de Hanau", "la futura mujer de Wilhelm"], "la futura mujer de Wilhelm"],
            ],
            "vf": [
                ["Die Familie Grimm hat viel Geld.", "falsch", "die Familie hat wenig Geld"],
                ["Wilhelm heiratet Dortchen Wild.", "richtig"],
                ["Wilhelm macht den Buchstaben A.", "falsch", "Wilhelm macht den Buchstaben D"],
            ],
            "hunt": {"label": "Tocá las formas de haben y los artículos masculinos en acusativo",
                     "targets": ["haben", "hat", "einen", "den"]},
        },
    ],
    5: [
        {
            "emoji": "🖨️",
            "title": "Was kostet eine Bibel?",
            "tema": "historia",
            "grammar": "los números, los precios y kosten",
            "text": """
Mainz, um 1450. Johannes Gutenberg hat eine Idee: Buchstaben aus Metall. Er macht ein A, ein B, ein C, viele tausend Buchstaben, und druckt ein Buch: die Bibel.

Die Bibel hat 1282 Seiten. Eine Seite hat zwei Spalten, eine Spalte hat zweiundvierzig Zeilen. Gutenberg druckt etwa hundertachtzig Bibeln, auf Papier und auf Pergament. Papier ist billig, Pergament ist teuer.

Die Arbeit kostet viel Geld. Johann Fust leiht Gutenberg 1600 Gulden. 1455 verliert Gutenberg einen Prozess gegen Fust.

Heute existieren noch neunundvierzig Bibeln. Was kostet eine Bibel heute? 1978 kauft die Universität von Texas eine Bibel für 2,4 Millionen Dollar.
""",
            "gloss": {
                "idee": "idea", "druckt": "imprime", "bibel": "Biblia", "bibeln": "Biblias", "spalten": "columnas",
                "spalte": "columna", "etwa": "unos, más o menos", "papier": "papel", "pergament": "pergamino",
                "geld": "plata", "leiht": "presta", "gulden": "florines (monedas)", "verliert": "pierde",
                "gegen": "contra", "für": "por", "millionen": "millones",
            },
            "questions": [
                ["¿Cuál es la idea de Gutenberg?", ["letras de metal", "papel barato", "una Biblia en alemán"], "letras de metal"],
                ["¿Cuántas líneas tiene una columna?", ["42", "2", "1282"], "42"],
                ["¿Cuántas de esas Biblias quedan hoy?", ["49", "180", "1282"], "49"],
            ],
            "vf": [
                ["Pergament ist billig.", "falsch", "Pergament ist teuer"],
                ["Die Bibel hat 1282 Seiten.", "richtig"],
                ["Eine Seite hat zwei Spalten.", "richtig"],
            ],
            "hunt": {"label": "Tocá los números escritos con letras",
                     "targets": ["tausend", "zwei", "zweiundvierzig", "hundertachtzig", "neunundvierzig"]},
        },
    ],
    6: [
        {
            "emoji": "🕰️",
            "title": "Die Uhr von Königsberg",
            "tema": "filosofía",
            "grammar": "los verbos con cambio vocálico (isst, liest, schläft…), la hora y la rutina",
            "text": """
Immanuel Kant wohnt in Königsberg. Er ist Philosoph und hat einen festen Plan für den Tag.

Um fünf Uhr ist die Nacht zu Ende: Kant schläft nicht mehr. Er trinkt Tee, aber er isst kein Frühstück. Am Morgen arbeitet er: er liest und schreibt. Dann fährt er nicht, er geht zu Fuß zur Universität und spricht dort über Philosophie.

Um ein Uhr isst er mit Freunden. Kant spricht gern: über Politik, über Länder und Städte. Aber er sieht sie nie: er bleibt immer in Königsberg.

Am Nachmittag, um halb vier, nimmt er den Hut und geht spazieren. Die Nachbarn sehen Kant und sagen: «Jetzt ist es halb vier.» Kant ist die Uhr von Königsberg. Um zehn Uhr schläft er.
""",
            "gloss": {
                "philosoph": "filósofo", "festen": "fijo", "plan": "plan", "ende": "fin (zu Ende: terminada)",
                "mehr": "más (nicht mehr: ya no)", "schreibt": "escribe", "dann": "después", "geht": "va",
                "fuß": "pie (zu Fuß: a pie)", "universität": "universidad", "dort": "allá", "über": "sobre",
                "philosophie": "filosofía", "für": "para", "gern": "con gusto", "politik": "política",
                "sieht": "ve", "nie": "nunca", "bleibt": "se queda", "immer": "siempre", "nachmittag": "tarde",
                "hut": "sombrero", "spazieren": "pasear", "nachbarn": "vecinos", "sehen": "ven", "sagen": "dicen",
                "jetzt": "ahora", "aber": "pero", "zur": "a la", "von": "de", "mit": "con",
            },
            "questions": [
                ["¿Qué hace Kant a la mañana?", ["lee y escribe", "duerme hasta tarde", "pasea con amigos"], "lee y escribe"],
                ["¿De qué habla Kant en el almuerzo?", ["de política, países y ciudades", "solo de filosofía", "de su familia"], "de política, países y ciudades"],
                ["¿Cómo va Kant a la universidad?", ["a pie", "a caballo", "en coche"], "a pie"],
            ],
            "vf": [
                ["Kant isst am Morgen Brot und Käse.", "falsch", "er isst kein Frühstück"],
                ["Kant geht um halb vier spazieren.", "richtig"],
                ["Kant fährt gern in andere Städte.", "falsch", "er bleibt immer in Königsberg"],
            ],
            "hunt": {"label": "Tocá los verbos que cambian la vocal con er",
                     "targets": ["schläft", "isst", "liest", "fährt", "spricht", "nimmt", "sieht"]},
        },
    ],
    7: [
        {
            "emoji": "🗡️",
            "title": "Wer darf wählen?",
            "tema": "política",
            "grammar": "los verbos modales (dürfen, können, wollen, müssen) y el infinitivo al final",
            "text": """
Appenzell, Schweiz, ein Sonntag im April. Tausende Männer und Frauen stehen auf dem Platz: das ist die Landsgemeinde. Hier macht das Volk die Gesetze. Ja oder nein? Alle heben die Hand.

Aber wer darf hier wählen? Lange nur die Männer. Ein Mann kann den Degen mitbringen: der Degen ist der Ausweis.

Und die Frauen? 1971 dürfen die Frauen in der Schweiz national wählen. Aber hier, auf dem Platz, dürfen sie nicht wählen: die Männer wollen das nicht. Auch 1990 sagen sie Nein.

Im November 1990 muss das Bundesgericht entscheiden: die Frauen dürfen wählen. 1991 stehen sie auch auf dem Platz.
""",
            "gloss": {
                "stehen": "están (de pie)", "platz": "plaza", "volk": "pueblo", "gesetze": "leyes",
                "heben": "levantan", "wählen": "votar", "nur": "solo", "degen": "espada",
                "mitbringen": "llevar consigo", "ausweis": "documento", "national": "a nivel nacional",
                "bundesgericht": "Tribunal Federal", "entscheiden": "decidir",
            },
            "questions": [
                ["¿Quién hace las leyes en la Landsgemeinde?", ["el pueblo, en la plaza", "un parlamento", "un rey"], "el pueblo, en la plaza"],
                ["¿Para qué sirve la espada?", ["es el documento del hombre que vota", "es para pelear", "es un regalo"], "es el documento del hombre que vota"],
                ["¿Cuándo se juntan en la plaza?", ["un domingo de noviembre", "un domingo de abril", "el primer día del año"], "un domingo de abril"],
            ],
            "vf": [
                ["1971 dürfen die Frauen in der Schweiz national wählen.", "richtig"],
                ["1990 sagen die Männer Ja.", "falsch", "Auch 1990 sagen sie Nein"],
                ["Die Landsgemeinde dauert vier Stunden.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los verbos modales",
                     "targets": ["darf", "kann", "dürfen", "wollen", "muss"]},
        },
    ],
    8: [
        {
            "emoji": "🧱",
            "title": "Sofort, unverzüglich",
            "tema": "historia",
            "grammar": "los verbos separables (anfangen, fernsehen, vorlesen, aufmachen) y la hora",
            "text": """
Ost-Berlin, 9. November 1989. Um sechs Uhr fängt eine Pressekonferenz an. Günter Schabowski spricht, und in der DDR sehen viele fern.

Um kurz vor sieben liest Schabowski einen Zettel vor: die Bürger der DDR dürfen jetzt in den Westen reisen. Ein Journalist fragt: ab wann? Schabowski sagt: «sofort, unverzüglich».

Um acht Uhr ist die Nachricht in der Tagesschau. Tausende Berliner gehen zur Grenze an der Bornholmer Straße. Die Soldaten dort haben keinen Befehl.

Um halb zwölf macht der Offizier Harald Jäger das Tor auf. Die Menschen gehen in den Westen. Die Mauer ist offen.
""",
            "gloss": {
                "ost-berlin": "Berlín Este", "pressekonferenz": "conferencia de prensa", "zettel": "papelito",
                "bürger": "ciudadanos", "westen": "Oeste", "reisen": "viajar", "sofort": "ya",
                "unverzüglich": "inmediatamente", "nachricht": "noticia", "zur": "a la", "grenze": "frontera",
                "dort": "allá", "befehl": "orden", "tor": "portón", "menschen": "personas", "mauer": "muro",
            },
            "questions": [
                ["¿Qué lee Schabowski a las siete menos poco?", ["un papelito: la gente de la RDA puede viajar al Oeste", "una carta del canciller", "el diario de la mañana"], "un papelito: la gente de la RDA puede viajar al Oeste"],
                ["¿Qué orden tienen los soldados de la frontera?", ["ninguna", "abrir el portón", "cerrar la calle"], "ninguna"],
                ["¿Quién abre el portón en la Bornholmer Straße?", ["el oficial Harald Jäger", "Günter Schabowski", "un periodista"], "el oficial Harald Jäger"],
            ],
            "vf": [
                ["Die Pressekonferenz fängt um neun Uhr an.", "falsch", "Um sechs Uhr fängt eine Pressekonferenz an"],
                ["Um halb zwölf ist das Tor offen.", "richtig"],
                ["Viele Berliner gehen zur Grenze.", "richtig"],
            ],
            "hunt": {"label": "Tocá las dos partes de cada verbo separable",
                     "targets": ["fängt", "an", "sehen", "fern", "liest", "vor", "macht", "auf"],
                     "skip": ["an der", "vor sieben"]},
        },
    ],
    9: [
        {
            "emoji": "💡",
            "title": "Habe Mut!",
            "tema": "filosofía",
            "grammar": "el imperativo (du, ihr, Sie)",
            "text": """
Berlin, 1783. Ein Pfarrer fragt in einer Zeitschrift: «Was ist Aufklärung?» Im Dezember 1784 antwortet Kant aus Königsberg.

Für Kant denken viele nicht selbst. Ein Buch, ein Pfarrer oder ein Arzt denkt für sie. Das ist bequem. Kant nennt das «Unmündigkeit».

Die Antwort ist auf Latein: «Sapere aude!» Kant übersetzt: «Habe Mut …» Also: Denk selbst! Frag! Lies!

Und der König, Friedrich II.? Kant zitiert ihn: «Räsoniert, so viel ihr wollt …; aber gehorcht!» Und Sie? Antworten Sie selbst!
""",
            "gloss": {
                "pfarrer": "pastor", "zeitschrift": "revista", "aufklärung": "Ilustración", "denken": "piensan",
                "selbst": "por sí mismos", "denkt": "piensa", "bequem": "cómodo",
                "unmündigkeit": "minoría de edad", "sapere": "saber (en latín)", "aude": "atrévete (en latín)", "übersetzt": "traduce",
                "mut": "coraje", "denk": "pensá", "könig": "rey", "zitiert": "cita", "räsoniert": "razonen",
                "gehorcht": "obedezcan",
            },
            "questions": [
                ["¿Qué pregunta hace el pastor en 1783?", ["¿Qué es la Ilustración?", "¿Quién es el rey?", "¿Qué es la libertad?"], "¿Qué es la Ilustración?"],
                ["¿Cuánto tarda en llegar la respuesta de Kant?", ["una semana", "más o menos un año", "más de diez años"], "más o menos un año"],
                ["¿Qué dice el rey en la cita?", ["razonen, pero obedezcan", "voten", "no obedezcan"], "razonen, pero obedezcan"],
            ],
            "vf": [
                ["Kant antwortet 1784.", "richtig"],
                ["«Sapere aude!» ist Deutsch.", "falsch", "Die Antwort ist auf Latein: «Sapere aude!»"],
                ["Der Pfarrer wohnt in Königsberg.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los imperativos: lo que alguien manda hacer",
                     "targets": ["habe", "denk", "frag", "lies", "räsoniert", "gehorcht", "antworten"]},
        },
    ],
    10: [
        {
            "emoji": "🏛️",
            "title": "Zwei Häuser in Weimar",
            "tema": "historia",
            "grammar": "los posesivos (sein, seine, ihre), el adjetivo predicativo y es gibt",
            "text": """
Weimar, 1802. Johann Wolfgang von Goethe wohnt am Frauenplan. Sein Haus ist groß und hell. Es gibt viele Zimmer, Bilder, Bücher und Steine: Goethe sammelt alles. Sein Garten ist ruhig. Das Haus ist ein Geschenk vom Herzog Carl August.

Friedrich Schiller kauft 1802 ein Haus in Weimar. Seine Wohnung ist nicht groß. Oben ist sein Arbeitszimmer: es gibt einen Tisch, ein Bett und ein Sofa. Schiller schreibt oft in der Nacht.

Goethe erzählt später: in Schillers Schreibtisch liegen faule Äpfel. Seine Frau Charlotte erklärt: Schiller braucht den Geruch für seine Arbeit.

Die zwei Häuser sind nicht weit. Heute sind ihre Häuser Museen.
""",
            "gloss": {
                "bilder": "cuadros", "schreibtisch": "escritorio", "steine": "piedras", "sammelt": "colecciona", "garten": "jardín",
                "geschenk": "regalo", "vom": "del", "herzog": "duque", "oben": "arriba", "oft": "a menudo",
                "erzählt": "cuenta", "liegen": "hay (están tiradas)", "faule": "podridas", "erklärt": "explica",
                "geruch": "olor", "weit": "lejos", "museen": "museos",
            },
            "questions": [
                ["¿De quién recibió Goethe su casa?", ["de su amigo Schiller", "de su mujer, Charlotte", "del duque Carl August"], "del duque Carl August"],
                ["¿Cuándo escribe Schiller a menudo?", ["de noche", "a la mañana", "los domingos"], "de noche"],
                ["¿Qué son hoy las dos casas?", ["museos", "escuelas", "casas de familia"], "museos"],
            ],
            "vf": [
                ["Schillers Wohnung ist sehr groß.", "falsch", "Seine Wohnung ist nicht groß"],
                ["Goethes Haus ist ein Geschenk.", "richtig"],
                ["Die zwei Häuser sind sehr weit.", "falsch", "Die zwei Häuser sind nicht weit"],
            ],
            "hunt": {"label": "Tocá los posesivos",
                     "targets": ["sein", "seine", "ihre"]},
        },
    ],
    11: [
        {
            "emoji": "🏥",
            "title": "Bismarcks Plan",
            "tema": "política",
            "grammar": "el Perfekt con haben (hat verboten, hat gewählt)",
            "text": """
Deutschland, um 1880. Die Arbeiter arbeiten viel, und das Leben ist hart. Ein Arbeiter ist krank? Dann hat er kein Geld.

Kanzler Otto von Bismarck hat die Sozialdemokraten nicht gemocht. 1878 hat er ihre Vereine und Zeitungen verboten. Aber die Arbeiter haben die Partei weiter gewählt.

Dann hat Bismarck einen Plan gehabt: der Staat hilft, und die Arbeiter wollen keine Revolution. 1883 hat der Reichstag die Krankenversicherung beschlossen, 1884 die Unfallversicherung, 1889 die Rente. Die Krankenversicherung und die Rente haben Arbeiter und Chefs zusammen bezahlt, die Unfallversicherung nur die Chefs.

Hat der Plan funktioniert? Die Sozialdemokraten haben weiter gewonnen. Aber die Idee hat überlebt: Deutschland hat das System noch heute.
""",
            "gloss": {
                "leben": "vida", "hart": "dura", "krank": "enfermo", "geld": "plata",
                "sozialdemokraten": "socialdemócratas", "vereine": "asociaciones", "verboten": "prohibido",
                "gewählt": "votado", "partei": "partido", "staat": "Estado", "hilft": "ayuda", "krankenversicherung": "seguro de salud",
                "beschlossen": "aprobado", "unfallversicherung": "seguro de accidentes", "rente": "jubilación",
                "chefs": "patrones", "gewonnen": "ganado", "überlebt": "sobrevivido",
            },
            "questions": [
                ["¿Qué pasa con un obrero enfermo hacia 1880?", ["se queda sin plata", "va gratis a un buen hospital", "cobra una jubilación"], "se queda sin plata"],
                ["¿Qué hace Bismarck en 1878?", ["prohíbe las asociaciones y los diarios socialdemócratas", "crea el seguro de salud", "funda un partido"], "prohíbe las asociaciones y los diarios socialdemócratas"],
                ["¿Quién paga el seguro de salud?", ["los obreros y los patrones juntos", "solo el Estado", "solo los obreros"], "los obreros y los patrones juntos"],
            ],
            "vf": [
                ["1883 hat der Reichstag die Krankenversicherung beschlossen.", "richtig"],
                ["Bismarck hat die Sozialdemokraten gemocht.", "falsch", "Otto von Bismarck hat die Sozialdemokraten nicht gemocht"],
                ["Bismarck hat Fabriken gekauft.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los participios del Perfekt con haben",
                     "targets": ["gemocht", "verboten", "gewählt", "gehabt", "beschlossen", "bezahlt", "funktioniert", "gewonnen", "überlebt"]},
        },
    ],
    12: [
        {
            "emoji": "⛵",
            "title": "Die Königin der Hanse",
            "tema": "historia",
            "grammar": "el Perfekt con sein (sind gefahren) y war / hatte",
            "text": """
Im Mittelalter war Lübeck die «Königin der Hanse». Die Hanse war kein Staat: sie war ein Bund von Städten und Kaufleuten. Sie hatte keinen König, aber sie hatte Schiffe, die Koggen.

Die Kaufleute sind weit gereist. Sie sind nach London, Brügge, Bergen und Nowgorod gefahren. Aus Bergen ist Stockfisch gekommen, aus Nowgorod Pelz und Wachs. Salz aus Lüneburg ist über Lübeck nach Norden gegangen.

1669 war der letzte Hansetag. Danach ist die Hanse verschwunden. Aber auf den Autos aus Hamburg steht noch heute HH: Hansestadt Hamburg.
""",
            "gloss": {
                "mittelalter": "Edad Media", "königin": "reina", "staat": "Estado", "bund": "liga",
                "könig": "rey", "koggen": "cocas (barcos de la Hansa)", "stockfisch": "bacalao seco",
                "pelz": "pieles", "wachs": "cera", "salz": "sal", "norden": "Norte", "letzte": "último",
                "hansetag": "asamblea de la Hansa", "verschwunden": "desaparecido", "hansestadt": "ciudad hanseática",
            },
            "questions": [
                ["¿Qué pasó en 1669?", ["la Hansa se reunió por última vez", "se hundieron los barcos de la Hansa", "Lübeck eligió un rey"], "la Hansa se reunió por última vez"],
                ["¿Qué llegaba de Novgorod?", ["pieles y cera", "bacalao seco", "sal"], "pieles y cera"],
                ["¿Qué quiere decir HH en los autos de Hamburgo?", ["Hansestadt Hamburg", "Haus Hamburg", "Hafen Hamburg"], "Hansestadt Hamburg"],
            ],
            "vf": [
                ["Die Hanse hatte mehr als tausend Schiffe.", "steht nicht im Text"],
                ["Die Kaufleute sind nach London gefahren.", "richtig"],
                ["Eine Kogge war sehr teuer.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá war / hatte y los participios del Perfekt con sein",
                     "targets": ["war", "hatte", "gereist", "gefahren", "gekommen", "gegangen", "verschwunden"]},
        },
    ],
    13: [
        {
            "emoji": "👑",
            "title": "Wem gehören die Länder?",
            "tema": "historia",
            "grammar": "el dativo: artículos, pronombres (ihr) y verbos con dativo (gehören, gefallen, helfen)",
            "text": """
Wien, 1740. Kaiser Karl VI. ist tot. Er hat keinen Sohn, und seine Länder gehören jetzt seiner Tochter: Maria Theresia ist 23 Jahre alt.

Das gefällt vielen Fürsten nicht. Friedrich II. von Preußen nimmt ihr Schlesien weg. Aber die Ungarn helfen ihr, und Maria Theresia behält Österreich, Ungarn und Böhmen.

Sie hat sechzehn Kinder. Sie sucht ihren Töchtern Männer in ganz Europa: Marie Antoinette heiratet 1770 Ludwig, den Dauphin von Frankreich.

1774 gibt sie dem Land eine Reform: die Schulpflicht. Kinder müssen sechs Jahre in die Schule gehen. Die Schule gehört jetzt nicht nur den Reichen: sie gehört allen Kindern. Maria Theresia stirbt 1780.
""",
            "gloss": {
                "kaiser": "emperador", "tot": "muerto", "fürsten": "príncipes", "weg": "(nimmt weg: quita)",
                "behält": "conserva", "ganz": "toda", "dauphin": "heredero del trono", "reform": "reforma",
                "schulpflicht": "escuela obligatoria", "reichen": "ricos", "stirbt": "muere",
            },
            "questions": [
                ["¿Por qué las tierras pasan a Maria Theresia?", ["porque su padre no tiene un hijo varón", "porque se casa con un rey", "porque gana una guerra"], "porque su padre no tiene un hijo varón"],
                ["¿Quién la ayuda?", ["los húngaros", "Federico II", "Francia"], "los húngaros"],
                ["¿Con qué tierras se queda María Teresa?", ["con Austria, Silesia y Prusia", "con Austria, Hungría y Bohemia", "con Hungría, Silesia y Francia"], "con Austria, Hungría y Bohemia"],
            ],
            "vf": [
                ["Maria Theresia hat sechzehn Kinder.", "richtig"],
                ["Friedrich II. hilft Maria Theresia.", "falsch", "Friedrich II. von Preußen nimmt ihr Schlesien weg"],
                ["Maria Theresia spricht gut Französisch.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los dativos: el pronombre, o la palabra que va delante del sustantivo (el sustantivo no)",
                     "targets": ["seiner", "vielen", "ihr", "ihren", "dem", "den", "allen"], "skip": ["den dauphin"]},
        },
    ],
}
