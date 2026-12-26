# -*- coding: utf-8 -*-
"""Lecturas de la cuarta temporada del alemán (serie «Lesen»): una por
semana, de la 40 a la 52, ensayos, reportajes, reseñas y debates sobre
historia, filosofía, política y sociología del mundo de habla alemana.  El
formato y los controles están en tools/de/build_lecturas.py.
"""

# Nombres propios que no se glosan (en alemán no se reconocen por la mayúscula).
NOMBRES = """
Ferdinand von Schirach Terror
Steffen Mau Rostock Lütten Klein DDR Treuhand
Berlin Anton Wilhelm Amo Halle Ghana Afrika Götz Aly
Hitler Weimar Nietzsche Nietzsches Elisabeth Förster Bernhard Paraguay Nueva Germania Domenico Losurdo Colli Montinari
Ludwig Wittgenstein Wien
Schweiz Bern Max Frisch
Jürgen Habermas London Nancy Fraser
Rosa Luxemburg Breslau Lenin Trotzki Paul Levi
Alexander Margarete Mitscherlich Hermann Lübbe Richard Weizsäcker Sinti Roma Norbert Frei Polen Sowjetunion
Walter Benjamin Paris Theodor Adorno Mona Lisa
Tönnies Helmuth Plessner
Helmut Zilk Österreich Zürich Buenos Aires Madrid vos Europa
Ingeborg Bachmann Bonn Manhattan Klagenfurt Rom NSDAP
"""

LECTURAS = {
    40: [
        {
            "emoji": "⚖️",
            "title": "Unantastbar",
            "tema": "política",
            "grammar": "las alternativas a la pasiva: sich lassen, -bar, sein + zu, haben + zu y man",
            "text": """
«Die Würde des Menschen ist unantastbar.» Mit diesem Satz beginnt die deutsche Verfassung, das Grundgesetz vom 23. Mai 1949. Er ist kurz, und er ist seltsam. Vier Jahre nach dem Ende der Diktatur wusste jeder, wie leicht sich die Würde von Menschen verletzen lässt. Warum schrieb man also «unantastbar»?

Der Satz beschreibt nicht, was ist. Er sagt, was zu achten ist: Der Staat hat die Würde aller Menschen zu schützen. Und die Autoren, unter ihnen nur vier Frauen, gingen noch weiter. Fast alles in der Verfassung ist änderbar, wenn zwei Drittel des Parlaments zustimmen. Die Grundsätze des ersten Artikels sind es nicht: Sie lassen sich auch mit hundert Prozent der Stimmen nicht abschaffen.

Was bedeutet das in der Praxis? Nach dem 11. September 2001 wollte man besser vorbereitet sein. Ein Gesetz von 2005 gab der Armee das Recht, ein entführtes Flugzeug abzuschießen, wenn es als Waffe benutzt wird. Die Rechnung sah einfach aus: wenige Passagiere gegen viele Menschen am Boden. Doch 2006 erklärte das Verfassungsgericht dieses Gesetz für ungültig. Ein Staat, der unschuldige Passagiere tötet, um andere zu retten, behandelt sie wie Dinge. Menschenleben sind nicht verrechenbar.

Überzeugt das? 2015 brachte der Autor Ferdinand von Schirach den Fall ins Theater. In seinem Stück «Terror» schießt ein Pilot eine Maschine mit 164 Passagieren ab, um ein volles Stadion zu retten, und das Publikum hat zu entscheiden: schuldig oder nicht? An den meisten Abenden wurde der Pilot freigesprochen. Als das Fernsehen 2016 den Film zeigte, stimmten sogar 86,9 Prozent für «nicht schuldig».

Ist das Gericht also weltfremd? Man kann es auch anders sehen. Ein Grundrecht braucht man gerade dann, wenn es die Mehrheit stört. Was man selbst als Pilot tun würde, lässt sich zu Hause auf dem Sofa kaum beantworten. Eine andere Frage ist leichter lösbar: Soll es ein Gesetz geben, in dem schon vorher steht, wen der Staat opfern darf? «Unantastbar» heißt hier nur: Diese Tür bleibt zu.
""",
            "gloss": {
                "würde": "dignidad (en «tun würde»: haría)", "unantastbar": "intangible, inviolable", "verfassung": "constitución",
                "grundgesetz": "Ley Fundamental (la constitución alemana)", "verletzen": "vulnerar", "achten": "respetar",
                "änderbar": "modificable", "drittel": "tercios", "grundsätze": "principios", "abschaffen": "abolir",
                "entführtes": "secuestrado", "abzuschießen": "derribar (a tiros)", "waffe": "arma",
                "verfassungsgericht": "Tribunal Constitucional", "ungültig": "nula, sin validez", "unschuldige": "inocentes",
                "tötet": "mata", "retten": "salvar", "verrechenbar": "que se puede compensar (una con otra)",
                "schießt": "(schießt … ab:) derriba", "schuldig": "culpable", "freigesprochen": "absuelto",
                "weltfremd": "alejado de la realidad", "grundrecht": "derecho fundamental",
                "lösbar": "que se puede resolver", "opfern": "sacrificar", "stück": "obra (de teatro)",
                "satz": "frase", "seltsam": "raro", "diktatur": "dictadura", "staat": "Estado",
                "bedeutet": "significa", "behandelt": "trata",
                "publikum": "público",
                "gericht": "tribunal", "stört": "molesta",
                "vorbereitet": "preparado",
                "dinge": "cosas", "theater": "teatro", "pilot": "piloto", "parlaments": "parlamento",
            },
            "questions": [
                ["¿Por qué al texto le parece rara la primera frase de la constitución?", ["porque es demasiado larga para abrir una constitución", "porque en 1949 sabían lo fácil que era vulnerarla", "porque en 1949 nadie entendía la palabra «dignidad»"], "porque en 1949 sabían lo fácil que era vulnerarla"],
                ["¿Qué permitía la ley de 2005?", ["derribar un avión usado como arma", "derribar un avión sin pasajeros", "cambiar los primeros artículos"], "derribar un avión usado como arma"],
                ["¿Cómo defiende el autor al tribunal al final?", ["la ley no puede fijar de antemano a quién sacrificar", "la mayoría del público casi siempre tiene razón", "un piloto entrenado sabe decidir mejor que un juez"], "la ley no puede fijar de antemano a quién sacrificar"],
            ],
            "vf": [
                ["2006 erklärte das Verfassungsgericht das Gesetz von 2005 für ungültig.", "richtig"],
                ["Mit zwei Dritteln der Stimmen lassen sich auch die Grundsätze des ersten Artikels abschaffen.", "falsch", "Sie lassen sich auch mit hundert Prozent der Stimmen nicht abschaffen"],
                ["Ferdinand von Schirach war früher selbst Pilot.", "steht nicht im Text"],
                ["Das Publikum fand den Piloten meistens schuldig.", "falsch", "An den meisten Abenden wurde der Pilot freigesprochen"],
                ["Ein Grundrecht darf die Mehrheit auch stören.", "richtig"],
            ],
            "hunt": {"label": "Tocá los adjetivos en -bar y las formas de lassen (se puede / no se puede)",
                     "targets": ["unantastbar", "änderbar", "verrechenbar", "lösbar", "lässt", "lassen"]},
        },
    ],
    41: [
        {
            "emoji": "🦴",
            "title": "Der Bruch unter der Haut",
            "tema": "sociología",
            "grammar": "las preposiciones con genitivo del registro escrito (aufgrund, infolge, angesichts…) y zufolge con dativo",
            "text": """
Am 3. Oktober 1990 wurde Deutschland wieder ein Land. Auf dem Papier war alles innerhalb eines Jahres erledigt: Im November 1989 fiel die Mauer, im Herbst danach gab es die DDR nicht mehr. Angesichts dieses Tempos sprechen viele bis heute von einem Wunder. Der Soziologe Steffen Mau, 1968 in Rostock geboren, spricht lieber von Knochen.

In seinem Buch «Lütten Klein» (2019) kehrt er in die Plattenbausiedlung zurück, in der er aufgewachsen ist. Er beschreibt den Osten als eine Gesellschaft mit Frakturen. Ein gebrochener Knochen kann heilen. Aber manchmal wächst er schief zusammen, und man bewegt sich ein Leben lang anders, obwohl außen nichts zu sehen ist.

Woher kommen diese Brüche? 1990 übernahm eine Behörde, die Treuhand, etwa 8500 Betriebe der DDR mit mehr als vier Millionen Beschäftigten, um sie zu verkaufen. Ende 1994 gab es in den privatisierten Firmen noch rund 1,5 Millionen Arbeitsplätze. Infolge dieses Umbaus verloren viele nicht nur ihr Einkommen, sondern auch ihren Platz. Außerdem kamen die neuen Chefs oft aus dem Westen. Aufgrund dieser Erfahrung, so Mau, fanden sich die Ostdeutschen über Nacht auf den unteren Stufen der neuen Gesellschaft wieder, und das kurz nachdem sie selbst eine Regierung gestürzt hatten.

Es wäre bequem, alles der Treuhand vorzuwerfen. Mau tut das nicht. Seiner Analyse zufolge haben die Frakturen zwei Ursachen: die DDR, in der der Aufstieg am Ende schwer geworden war, und die Art der Vereinigung. Auch hinsichtlich der Erfolge ist er genau: Materiell geht es den meisten besser als früher.

Und wie sehen es die Leute selbst? In einer Umfrage, die Mau zitiert, sieht sich mehr als ein Drittel der Ostdeutschen als Bürger zweiter Klasse. In einer anderen nennen rund zwei Drittel die Einheit einen Erfolg. Die einen zeigen auf Löhne, Renten, neue Straßen und freie Wahlen. Mittels einer Tabelle lässt sich das gut beweisen. Die anderen wollen statt einer Rechnung eine Geschichte hören: Wer durfte entscheiden, und wessen Leben zählte plötzlich nichts mehr? Vielleicht haben beide recht. Ein Knochen heilt nicht schneller, weil man dem Patienten erklärt, dass die Operation ein Erfolg war. Aber ohne Operation heilt mancher Knochen gar nicht.
""",
            "gloss": {
                "wunder": "milagro", "knochen": "huesos, hueso", "plattenbausiedlung": "barrio de monoblocks",
                "frakturen": "fracturas", "heilen": "sanar", "wächst": "(wächst … zusammen:) suelda",
                "schief": "torcido", "brüche": "quiebres, fracturas", "übernahm": "se hizo cargo de", "behörde": "organismo público",
                "betriebe": "empresas", "umbaus": "reconversión", "stufen": "escalones", "gestürzt": "derrocado",
                "vorzuwerfen": "reprochar", "aufstieg": "ascenso social",
                "vereinigung": "unificación", "einheit": "unidad",
                "zählte": "valía", "drittel": "tercio", "renten": "jubilaciones", "mauer": "muro",
                "tempos": "ritmo, velocidad", "soziologe": "sociólogo", "osten": "Este", "westen": "Oeste",
                "einkommen": "ingresos", "ostdeutschen": "alemanes del Este",
                "art": "manera", "umfrage": "encuesta", "bürger": "ciudadanos", "klasse": "clase (zweiter Klasse: de segunda)",
                "tabelle": "tabla, planilla", "plötzlich": "de golpe",
                "kehrt": "(kehrt … zurück:) vuelve", "außen": "por fuera", "beschäftigten": "empleados",
                "löhne": "sueldos", "beweisen": "demostrar", "beide": "los dos",
                "privatisierten": "privatizadas", "außerdem": "además", "ursachen": "causas", "patienten": "paciente", "wahlen": "elecciones",
            },
            "questions": [
                ["¿Para qué sirve la imagen del hueso roto?", ["para contar una fractura que tuvo Mau cuando era chico", "para decir que el Este ya sanó, aunque haya tardado", "para mostrar que algo puede sanar mal sin que se note"], "para mostrar que algo puede sanar mal sin que se note"],
                ["¿De dónde salen las fracturas, según Mau?", ["de la Treuhand y de los jefes que vinieron del Oeste", "de la RDA y de la manera de unificar el país", "de los sueldos y de las jubilaciones del Este"], "de la RDA y de la manera de unificar el país"],
                ["¿Qué sugiere el último párrafo?", ["que los logros y las quejas pueden ser ciertos a la vez", "que los números prueban que las quejas no tienen razón", "que la mayoría del Este preferiría volver a la RDA"], "que los logros y las quejas pueden ser ciertos a la vez"],
            ],
            "vf": [
                ["Steffen Mau ist in Lütten Klein aufgewachsen.", "richtig"],
                ["Für Mau ist allein die Treuhand an den Frakturen schuld.", "falsch", "Seiner Analyse zufolge haben die Frakturen zwei Ursachen"],
                ["Maus Eltern verloren nach 1990 ihre Arbeit.", "steht nicht im Text"],
                ["Mau hat früher selbst bei der Treuhand gearbeitet.", "steht nicht im Text"],
                ["Viele der neuen Chefs waren keine Ostdeutschen.", "richtig"],
            ],
            "hunt": {"label": "Tocá las preposiciones del registro escrito (las de genitivo, como aufgrund, y zufolge, que va detrás y con dativo)",
                     "targets": ["innerhalb", "angesichts", "infolge", "aufgrund", "zufolge", "hinsichtlich", "mittels", "statt"]},
        },
    ],
    42: [
        {
            "emoji": "🪧",
            "title": "Eine Straße wechselt den Namen",
            "tema": "historia",
            "grammar": "los conectores para debatir: einerseits … andererseits, hingegen, während, wohingegen, allerdings, dennoch, zudem",
            "text": """
Am 23. August 2025 wird in Berlin gefeiert: Mehrere Hundert Menschen stehen auf einem Platz und warten auf ein Straßenschild. Über dreihundert Jahre lang hieß die Straße Mohrenstraße. «Mohr» ist ein altes Wort für schwarze Menschen, und viele empfinden es heute als Beleidigung. Jetzt trägt die Straße den Namen eines Philosophen: Anton Wilhelm Amo.

Wer war das? Amo wurde um 1700 im heutigen Ghana geboren und kam als Kind an den Hof eines deutschen Herzogs, vermutlich nicht freiwillig. Er studierte in Halle, schrieb 1729 über die Rechte schwarzer Menschen in Europa und unterrichtete später an drei Universitäten. Der Text von 1729 ist allerdings verloren. 1747 kehrte Amo nach Afrika zurück.

Um das Schild wurde jahrelang gestritten. Ein Name im Stadtplan, sagen die Befürworter, ist nicht neutral, er ist eine Ehrung. Um 1700 mussten junge Afrikaner in Berlin als Diener und Musiker am Hof arbeiten. An sie soll man erinnern, aber mit dem Namen eines Menschen und nicht mit seiner Hautfarbe.

Die Gegner hingegen warnen davor, die Geschichte einfach aufzuräumen. Der Historiker Götz Aly ging vor Gericht; der alte Name, so sein Argument, sei nie böse gemeint gewesen. Das Gericht wies die Klage 2023 ab, aber aus rechtlichen Gründen: Über Straßennamen entscheidet der Bezirk, solange er nicht willkürlich handelt. Ob das Wort rassistisch ist, hatte das Gericht nicht zu entscheiden. Außerdem ärgerten sich Anwohner über den Weg zum neuen Namen: Man hatte sie informiert, aber nicht gefragt.

Einerseits verschwindet mit dem alten Schild ein Stück Vergangenheit, über das man sprechen konnte. Andererseits macht ein neuer Name Fragen möglich, die vorher kaum jemand stellte. Den Philosophen Amo kannten lange nur Spezialisten, während heute jeder Taxifahrer seinen Namen eintippt. Dennoch wäre es naiv zu glauben, dass ein Schild allein genügt. Ein Name erklärt nichts, wohingegen eine gute Tafel daneben viel erklären kann.

Zudem gibt es ein Detail, das beiden Seiten gefallen dürfte. Das alte Schild blieb noch sechs Monate hängen, rot durchgestrichen, aber lesbar. Vielleicht war das die ehrlichste Lösung: Man sah, dass die Stadt ihre Meinung geändert hatte.
""",
            "gloss": {
                "straßenschild": "cartel de la calle", "mohrenstraße": "calle de los moros (los negros)", "mohr": "moro, negro (hoy ofensivo)",
                "empfinden": "sienten", "beleidigung": "insulto", "hof": "corte", "herzogs": "duque", "freiwillig": "por propia voluntad",
                "gestritten": "discutido", "ehrung": "homenaje", "diener": "sirvientes", "hautfarbe": "color de piel", "aufzuräumen": "ordenar, limpiar",
                "klage": "demanda", "gericht": "tribunal", "wies": "(wies … ab:) rechazó", "gemeint": "(böse gemeint:) dicho con mala intención",
                "rechtlichen": "legales", "rassistisch": "racista", "anwohner": "vecinos de la calle", "vergangenheit": "pasado",
                "eintippt": "teclea", "naiv": "ingenuo", "genügt": "alcanza", "tafel": "placa (con una explicación)", "durchgestrichen": "tachado",
                "philosophen": "filósofo", "historiker": "historiador", "spezialisten": "especialistas",
                "böse": "mal", "stück": "pedazo", "beiden": "ambos",
                "hieß": "se llamaba", "detail": "detalle", "unterrichtete": "dio clases", "jahrelang": "durante años",
                "daneben": "al lado",
                "willkürlich": "de manera arbitraria", "bezirk": "distrito (de la ciudad)", "handelt": "actúa",
            },
            "questions": [
                ["¿Qué argumento dan los que quieren cambiar el nombre?", ["que un nombre en el mapa es un homenaje", "que el nombre viejo confundía a los taxistas", "que Amo vivió varios años en esa calle"], "que un nombre en el mapa es un homenaje"],
                ["¿Por qué el tribunal rechazó la demanda?", ["porque la palabra vieja es racista", "porque los vecinos no fueron consultados", "porque el nombre lo decide el distrito"], "porque el nombre lo decide el distrito"],
                ["¿Por qué al autor le gusta el cartel tachado?", ["porque era más barato que poner una placa nueva", "porque mostraba que la ciudad cambió de opinión", "porque el nombre viejo ya no se podía leer"], "porque mostraba que la ciudad cambió de opinión"],
            ],
            "vf": [
                ["Der Text, den Amo 1729 schrieb, ist verloren.", "richtig"],
                ["Die Anwohner durften über den neuen Namen abstimmen.", "falsch", "Man hatte sie informiert, aber nicht gefragt"],
                ["Götz Aly wohnt noch heute in dieser Straße.", "steht nicht im Text"],
                ["Amo blieb bis zum Ende seines Lebens in Deutschland.", "falsch", "1747 kehrte Amo nach Afrika zurück"],
                ["Das Gericht entschied, dass das alte Wort rassistisch ist.", "falsch", "Ob das Wort rassistisch ist, hatte das Gericht nicht zu entscheiden"],
            ],
            "hunt": {"label": "Tocá los conectores que contraponen, matizan o suman: hay nueve distintos (aber y und no cuentan)",
                     "targets": ["allerdings", "hingegen", "außerdem", "einerseits", "andererseits", "während", "dennoch", "wohingegen", "zudem"]},
        },
    ],
    43: [
        {
            "emoji": "✂️",
            "title": "Als hätte er es selbst geschrieben",
            "tema": "filosofía",
            "grammar": "als ob y als + Konjunktiv II, hätte + doble infinitivo, es sei denn y zu …, als dass",
            "text": """
Zwischen 1932 und 1934 besuchte Hitler mehrmals ein Haus in Weimar. Dort empfing ihn eine alte Frau, als wäre er ein Freund der Familie: Elisabeth Förster-Nietzsche, die Schwester des Philosophen. Nietzsche selbst war seit 1900 tot, und seit seinem Zusammenbruch 1889 konnte er sich nicht mehr wehren.

Die Schwester besaß sein Archiv, und sie hatte einen Plan. Aus seinen Notizen ließ sie ein Buch machen, «Der Wille zur Macht». Es erschien 1901 und fünf Jahre später noch einmal, viel dicker, und es wurde verkauft, als hätte Nietzsche sein Hauptwerk noch selbst beendet. Auch Briefe fälschte sie: Man sollte sehen, wie sehr der Bruder sie bewunderte.

Dabei hätte gerade sie wissen müssen, was ihr Bruder von Antisemiten hielt. Ihr Mann, Bernhard Förster, war ein bekannter Antisemit; mit ihm hatte sie in Paraguay eine «deutsche» Kolonie gegründet, Nueva Germania. Nietzsche kam 1885 nicht einmal zur Hochzeit. Ein Jahr später schlug er in «Jenseits von Gut und Böse» vor, «die antisemitischen Schreihälse des Landes zu verweisen».

Damit scheint der Fall klar: ein freier Geist, eine böse Schwester, eine Fälschung. Diese Version ist beliebt, denn sie ist bequem. Sie klingt so, als ob Nietzsche ohne Elisabeth ein harmloser Autor wäre. So einfach ist es nicht, es sei denn, man liest nur die Hälfte. Das Lob der Sklaverei, der Spott über das Mitleid, die harten Worte über die Schwachen: Das alles steht in Büchern, die er selbst veröffentlicht hat. Darauf hat der italienische Philosoph Domenico Losurdo hingewiesen.

Was hätte man also tun sollen? Die Nazis hätten ihn nicht so leicht benutzen können, wenn man genauer gelesen hätte, denn über den Nationalismus und jede «Herde» spottete er. Umgekehrt hätten seine Verteidiger die dunklen Seiten nicht verschweigen dürfen.

Heute gibt es die Ausgabe der Italiener Colli und Montinari. Sie druckt die Notizen so, wie sie im Heft stehen, und nicht als Buch, das es nie gab. Ein Freispruch ist das nicht. Nietzsche ist zu widersprüchlich, als dass ihn ein politisches Lager für sich allein haben könnte. Vielleicht hilft eine einfache Regel: Misstrauisch sollte man werden, sobald ein Philosoph genau das sagt, was man hören möchte.
""",
            "gloss": {
                "empfing": "recibía", "zusammenbruch": "colapso", "wehren": "defenderse", "besaß": "poseía", "wille": "voluntad", "macht": "poder",
                "erschien": "se publicó", "hauptwerk": "obra principal", "fälschte": "falsificó",
                "bewunderte": "admiraba", "jenseits": "más allá", "böse": "mal (en el título); mala",
                "schreihälse": "gritones, vociferantes", "verweisen": "expulsar (des Landes: del país)", "beliebt": "popular",
                "harmloser": "inofensivo", "sklaverei": "esclavitud", "spott": "burla", "mitleid": "compasión",
                "herde": "rebaño", "verteidiger": "defensores", "verschweigen": "callar, ocultar",
                "freispruch": "absolución", "widersprüchlich": "contradictorio", "lager": "bando", "misstrauisch": "desconfiado",
                "antisemitischen": "antisemitas", "antisemiten": "antisemitas", "hielt": "(von … hielt:) pensaba de", "lob": "elogio", "ausgabe": "edición",
                "philosoph": "filósofo", "tot": "muerto",
                "notizen": "notas", "beendet": "terminado", "hingewiesen": "señalado (darauf hinweisen: hacer notar)",
                "heft": "cuaderno", "regel": "regla",
                "mehrmals": "varias veces", "schlug": "(schlug … vor:) propuso", "umgekehrt": "a la inversa",
                "philosophen": "filósofo", "archiv": "archivo", "nazis": "nazis", "nationalismus": "nacionalismo", "spottete": "se burlaba",
            },
            "questions": [
                ["¿Qué había fundado la hermana con su marido?", ["un diario de Weimar", "el archivo de Nietzsche", "una colonia en Paraguay"], "una colonia en Paraguay"],
                ["¿Qué quería lograr la hermana al falsificar cartas?", ["que se viera cuánto la admiraba él", "que nadie supiera que él estaba enfermo", "que el archivo valiera más plata"], "que se viera cuánto la admiraba él"],
                ["¿Qué hace distinta a la edición de Colli y Montinari?", ["imprime las notas como están, sin inventar un libro", "saca las partes oscuras para defender a Nietzsche", "ordena las notas para formar un libro nuevo"], "imprime las notas como están, sin inventar un libro"],
            ],
            "vf": [
                ["Nietzsche fehlte 1885 bei der Hochzeit seiner Schwester.", "richtig"],
                ["Domenico Losurdo sagt, dass Nietzsche ohne seine Schwester ein harmloser Autor wäre.", "falsch", "Das alles steht in Büchern, die er selbst veröffentlicht hat. Darauf hat der italienische Philosoph Domenico Losurdo hingewiesen."],
                ["Hitler hat in Weimar Nietzsches Notizen gelesen.", "steht nicht im Text"],
                ["Nietzsches Schwester war mit einem Antisemiten verheiratet.", "richtig"],
                ["Auch Nietzsche selbst hat hart über die Schwachen geschrieben.", "richtig"],
            ],
            "hunt": {"label": "Tocá todos los verbos en Konjunktiv II de haben, sein y können (el «como si» y los reproches)",
                     "targets": ["wäre", "hätte", "hätten", "könnte"]},
        },
    ],
    44: [
        {
            "emoji": "🪲",
            "title": "Tomaten, Käfer und andere Wörter",
            "tema": "filosofía",
            "grammar": "los modismos: Bahnhof verstehen, Tomaten auf den Augen haben, um den heißen Brei herumreden…",
            "text": """
Stellen Sie sich jemanden vor, der erst seit Kurzem Deutsch lernt. Er sitzt in Wien in der Straßenbahn und hört hinter sich: «Ich verstehe nur Bahnhof.» Er schaut aus dem Fenster und sucht die Züge. Jedes Wort dieses Satzes steht in seinem Wörterbuch, und trotzdem fehlt ihm das Wichtigste. Was genau fehlt ihm?

Über diese Frage hat Ludwig Wittgenstein, 1889 in Wien geboren, sein Leben lang nachgedacht. Als junger Mann glaubte er, ein Satz sei ein Bild der Wirklichkeit. Das war elegant. Später merkte er, dass er Tomaten auf den Augen gehabt hatte: Er hatte übersehen, was wir mit Wörtern alles tun. Wir befehlen, bitten, danken, grüßen, fluchen, erzählen Witze. In den «Philosophischen Untersuchungen», die 1953, zwei Jahre nach seinem Tod, erschienen, redet er nicht um den heißen Brei herum: In sehr vielen Fällen sei die Bedeutung eines Wortes «sein Gebrauch in der Sprache».

Bei den Redewendungen trifft das den Nagel auf den Kopf. Wer nur das Tier kennt, der versteht nicht, warum man jemandem gratuliert, der Schwein gehabt hat. Das Wort hat keinen geheimen Inhalt. Es hat eine Rolle in einem Spiel, das die anderen schon spielen. Wittgenstein nennt das ein Sprachspiel. Eine Sprache lernt man also weniger wie eine Liste und mehr wie Fußball: Man spielt mit.

Und wenn es um etwas geht, was nur ich fühle? Auch dafür hat er ein Bild. Angenommen, jeder hätte eine Schachtel, in die kein anderer schauen kann, und jeder würde den Inhalt «Käfer» nennen. Dann könnte in jeder Schachtel etwas anderes liegen; sie könnte sogar leer sein. Für das Gespräch wäre das gleichgültig. Mit dem Wort «Schmerz» ist es ähnlich. Es funktioniert nicht, weil wir in die anderen hineinsehen, sondern weil wir weinen, trösten, einen Arzt rufen.

Manchen Lesern kommt das spanisch vor: Ist mein Schmerz also nichts? Nein, antwortet Wittgenstein, er ist kein Etwas, aber auch nicht ein Nichts.

Wer Deutsch lernt, darf sich über diese Philosophie freuen. Eine Redewendung lernt man nicht, indem man sie auswendig lernt. Der Groschen fällt erst, wenn man sie zum ersten Mal im richtigen Moment benutzt und niemand sich wundert.
""",
            "gloss": {
                "käfer": "escarabajo", "wirklichkeit": "realidad", "übersehen": "pasado por alto", "befehlen": "damos órdenes",
                "fluchen": "insultamos, decimos malas palabras", "witze": "chistes", "untersuchungen": "investigaciones", "erschienen": "se publicaron",
                "gebrauch": "uso", "geheimen": "secreto", "inhalt": "contenido", "sprachspiel": "juego de lenguaje",
                "schachtel": "caja", "hineinsehen": "miramos adentro de", "trösten": "consolamos",
                "indem": "(indem man …:) por el solo hecho de", "wundert": "se extraña", "bedeutung": "significado",
                "angenommen": "supongamos que", "tod": "muerte",
                "satzes": "frase", "satz": "frase", "wörterbuch": "diccionario", "wichtigste": "más importante", "philosophischen": "filosóficas",
                "tier": "animal", "philosophie": "filosofía",
                "schaut": "mira", "nachgedacht": "reflexionado", "auswendig": "de memoria",
            },
            "questions": [
                ["¿Qué creía Wittgenstein de joven sobre las oraciones?", ["que eran una imagen de la realidad", "que eran jugadas dentro de un juego", "que escondían lo que uno siente adentro"], "que eran una imagen de la realidad"],
                ["¿Qué muestra la caja con el escarabajo?", ["que todos sentimos lo mismo, aunque no lo digamos", "que la palabra «dolor» no tiene ningún sentido", "que la palabra sirve aunque nadie vea la caja ajena"], "que la palabra sirve aunque nadie vea la caja ajena"],
                ["¿Cuándo se aprende de verdad un modismo, según el texto?", ["cuando lo repetís tantas veces que lo sabés de memoria", "cuando encontrás la traducción en el diccionario", "cuando lo usás en el momento justo y nadie se extraña"], "cuando lo usás en el momento justo y nadie se extraña"],
            ],
            "vf": [
                ["Die «Philosophischen Untersuchungen» erschienen erst nach Wittgensteins Tod.", "richtig"],
                ["Der ältere Wittgenstein glaubte noch immer, dass jeder Satz ein Bild der Wirklichkeit ist.", "falsch", "Später merkte er, dass er Tomaten auf den Augen gehabt hatte"],
                ["Wer «Käfer» sagt, hat in die Schachteln der anderen geschaut.", "falsch", "jeder hätte eine Schachtel, in die kein anderer schauen kann"],
                ["Wittgenstein hat in Wien selbst Fußball gespielt.", "steht nicht im Text"],
                ["Für Wittgenstein lernt man eine Sprache wie ein Spiel.", "richtig"],
            ],
            "hunt": {"label": "Tocá los sustantivos que forman parte de un modismo (como Bahnhof en «Ich verstehe nur Bahnhof»)",
                     "targets": ["bahnhof", "tomaten", "augen", "brei", "nagel", "kopf", "schwein", "groschen"]},
        },
    ],
    45: [
        {
            "emoji": "🗂️",
            "title": "Betreff: Einsicht in meine Akte",
            "tema": "política",
            "grammar": "el registro formal: la carta, los verbos de oficina (beantragen, erhalten, mitteilen) y zu + infinitivo perfecto",
            "text": """
«Sehr geehrte Damen und Herren, hiermit beantrage ich Einsicht in meine Akte.» So oder ähnlich dürften 1990 viele Briefe in der Schweiz begonnen haben. Mehr als 300 000 Anfragen erhielten die Behörden damals. Die Bürger wollten wissen, ob es über sie eine «Fiche» gab, eine Karteikarte der politischen Polizei.

Im November 1989 hatte ein Bericht des Parlaments das Land erschüttert: Die Bundespolizei hatte etwa 900 000 solche Karten angelegt. In Berlin fiel die Mauer, und in Bern erfuhr man, dass auch die neutrale Schweiz ihre Bürger beobachtet hatte. Ein Name konnte aufgrund einer Rede, einer Reise oder einer Demonstration auf eine solche Karte kommen.

Auch der Schriftsteller Max Frisch bekam Post. Am 1. August 1990, ausgerechnet am Nationalfeiertag, erhielt er die Kopie seiner Fiche: dreizehn Seiten über vierzig Jahre seines Lebens. Die Polizei war überzeugt, den Staat geschützt zu haben. Frisch reagierte wie ein strenger Lehrer. Er las die Einträge, korrigierte Fehler und ergänzte, was fehlte. Seinen Text nannte er «Ignoranz als Staatsschutz?». Er starb 1991, ohne ihn veröffentlicht zu haben; als Buch erschien er erst 2015.

Der Titel ist klug, denn er fragt nicht, ob der Staat zu viel wusste. Er fragt, ob der Staat überhaupt etwas verstanden hatte. Eine Karteikarte kann mitteilen, wann jemand wohin gefahren ist. Den Grund kann sie nicht mitteilen.

Und die Neutralität? Neutral zu sein heißt, im Streit der anderen nicht Partei zu ergreifen. Die Polizei aber hatte vor allem Linke beobachtet. Nach außen neutral, nach innen parteiisch, sagten deshalb die Kritiker. Andere erinnerten an den Kalten Krieg: Jeder Staat müsse sich schützen, und eine Diktatur sei die Schweiz nie gewesen. Gestritten wurde darüber offen. Im März 1990 protestierten in Bern rund 30 000 Menschen gegen den «Schnüffelstaat», und niemand konnte ihnen verbieten, Anträge einzureichen.

Vielleicht liegt hier der Unterschied. Eine Demokratie erkennt man nicht daran, dass ihre Behörden keine Fehler machen. Man erkennt sie daran, dass man ihnen schreiben kann: «Ich bitte Sie, mir umgehend eine Kopie zuzusenden», und dass jemand antworten muss. Mit freundlichen Grüßen.
""",
            "gloss": {
                "einsicht": "acceso, consulta", "akte": "expediente", "karteikarte": "ficha",
                "fiche": "ficha (palabra suiza)", "erschüttert": "conmocionado",
                "angelegt": "abierto, hecho (fichas)", "erfuhr": "se enteró", "mauer": "muro",
                "nationalfeiertag": "fiesta nacional", "einträge": "anotaciones", "ergänzte": "completó, agregó", "ignoranz": "ignorancia",
                "staatsschutz": "protección del Estado", "partei": "(Partei ergreifen:) tomar partido", "ergreifen": "tomar",
                "linke": "gente de izquierda", "schnüffelstaat": "Estado que husmea, Estado espía", "erschien": "salió, se publicó",
                "strenger": "severo",
                "erhielten": "recibieron (de erhalten)", "erhielt": "recibió (de erhalten)", "parlaments": "parlamento", "demonstration": "manifestación", "ausgerechnet": "justamente",
                "staat": "Estado", "nannte": "llamó", "diktatur": "dictadura", "unterschied": "diferencia",
                "demokratie": "democracia", "erkennt": "reconoce", "zuzusenden": "enviar(me)",
                "überhaupt": "en realidad, siquiera", "außen": "(nach außen:) hacia afuera", "innen": "(nach innen:) puertas adentro",
                "parteiisch": "parcial, que toma partido", "kalten": "(Kalter Krieg:) Guerra Fría", "gestritten": "discutido",
                "bundespolizei": "policía federal", "titel": "título",
            },
            "questions": [
                ["¿Qué querían saber los que escribían a las autoridades?", ["si la policía vigilaba a otros partidos", "si la policía tenía una ficha sobre ellos", "si había espías alemanes en el gobierno suizo"], "si la policía tenía una ficha sobre ellos"],
                ["¿Por qué podía terminar alguien en una ficha?", ["por un discurso, un viaje o una marcha", "por pedirle una copia a la policía", "por escribirle una carta al Parlamento"], "por un discurso, un viaje o una marcha"],
                ["Según el final, ¿en qué se reconoce una democracia?", ["en que las autoridades no se equivocan", "en que las autoridades no vigilan a nadie", "en que las autoridades tienen que contestar"], "en que las autoridades tienen que contestar"],
            ],
            "vf": [
                ["Frischs Text über seine Fiche erschien erst nach seinem Tod als Buch.", "richtig"],
                ["Die Polizei beobachtete alle politischen Gruppen gleich stark.", "falsch", "Die Polizei aber hatte vor allem Linke beobachtet"],
                ["Max Frisch nahm im März 1990 an der Demonstration in Bern teil.", "steht nicht im Text"],
                ["Auf Frischs Fiche stand auch sein Beruf.", "steht nicht im Text"],
                ["Frisch schickte seinen Text an die Polizei.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los verbos formales de cartas y oficinas (pedir, recibir, comunicar, presentar, enviar), en la forma en que aparecen",
                     "targets": ["beantrage", "erhielten", "erhielt", "mitteilen", "einzureichen", "zuzusenden"]},
        },
    ],
    46: [
        {
            "emoji": "☕",
            "title": "Wer hört hier eigentlich zu?",
            "tema": "política",
            "grammar": "las partículas modales: ja, doch, mal, eben, halt, denn, eigentlich, wohl, ruhig",
            "text": """
Samstagabend, das Handy liegt auf dem Tisch. Unter einem Artikel über Radwege stehen zweitausend Kommentare, und nach zehn Minuten fragt man sich: Was ist hier eigentlich los? Und wer hört denn hier noch zu?

Mit solchen Fragen hat sich Jürgen Habermas ein Leben lang beschäftigt; im März 2026 ist er mit 96 Jahren gestorben. 1962 erschien sein Buch «Strukturwandel der Öffentlichkeit». Das klingt ja furchtbar abstrakt, gemeint ist aber etwas Einfaches. In den Londoner Kaffeehäusern des 18. Jahrhunderts saßen Leute zusammen, lasen Zeitung und stritten über Politik. Dort zählte das bessere Argument und nicht der Titel, jedenfalls in der Theorie. Was wichtig war, bestimmte nicht mehr allein der Hof, sondern auch das Publikum.

Moment mal, wer durfte denn da überhaupt hinein? Frauen saßen dort kaum, Arbeiter auch nicht. Die amerikanische Philosophin Nancy Fraser hat das 1990 deutlich gesagt: Der Ausschluss sei kein Unfall gewesen, er habe zu dieser Öffentlichkeit gehört. Habermas hat Schwächen seines Modells später zugegeben. Wegwerfen muss man es ja trotzdem nicht. Auch ein Ideal, das nie erfüllt wurde, kann man doch benutzen, um die Wirklichkeit zu kritisieren.

Mit 93 Jahren kam er auf das Thema zurück. Sein kleines Buch von 2022 handelt von den digitalen Plattformen. Sie haben uns alle zu möglichen Autoren gemacht, und das ist erst einmal eine gute Nachricht. Nur: Eine Zeitung prüft, kürzt und haftet für ihre Texte. Eine Plattform macht das eben meistens nicht. So entstehen Räume, in denen man sich gegenseitig recht gibt und die anderen gar nicht mehr hört.

Stimmt das? Die Forschung ist vorsichtiger, die Blasen sind wohl weniger dicht, als er glaubte. Und die Leute im Kaffeehaus waren sicher auch nicht immer höflich. So sind Menschen halt.

Seine Frage bleibt trotzdem die richtige. Alle können reden, aber eine Demokratie braucht auch Leute, die zuhören. Bevor Sie also den nächsten Kommentar schreiben: Lesen Sie doch mal einen, der Ihnen nicht gefällt, bis zum letzten Satz. Zustimmen müssen Sie ja nicht. Und dann antworten Sie ruhig. Dafür ist die Öffentlichkeit ja da.
""",
            "gloss": {
                "radwege": "bicisendas", "strukturwandel": "cambio estructural", "furchtbar": "terriblemente", "stritten": "discutían",
                "zählte": "contaba, valía", "hof": "corte (del rey)", "ausschluss": "exclusión", "schwächen": "puntos débiles",
                "erfüllt": "cumplido", "wirklichkeit": "realidad", "kürzt": "acorta",
                "entstehen": "surgen", "gegenseitig": "mutuamente", "blasen": "burbujas", "dicht": "cerradas, herméticas", "lasen": "leían",
                "gemeint": "(gemeint ist:) se refiere a", "abstrakt": "abstracto",
                "bestimmte": "decidía", "erschien": "salió, se publicó", "kaffeehäusern": "cafés",
                "zugegeben": "admitido", "beschäftigt": "ocupado (de un tema)", "plattformen": "plataformas", "plattform": "plataforma",
                "titel": "título", "publikum": "público", "philosophin": "filósofa", "digitalen": "digitales", "demokratie": "democracia",
                "satz": "frase",
                "jahrhunderts": "siglo", "überhaupt": "en definitiva, siquiera", "wegwerfen": "tirar", "jedenfalls": "al menos", "handelt": "trata",
            },
            "questions": [
                ["¿Qué era nuevo en los cafés de Londres?", ["que valía el título, no la plata", "que valía el argumento, no el título", "que la corte iba a discutir con el público"], "que valía el argumento, no el título"],
                ["¿Qué objeta Nancy Fraser?", ["que excluir era parte de esa esfera pública", "que en los cafés no se hablaba de política", "que Habermas nunca admitió sus errores"], "que excluir era parte de esa esfera pública"],
                ["¿Qué pasa en las redes, según Habermas?", ["cada empresa corrige lo que la gente escribe", "cada vez menos gente se anima a escribir", "cada grupo se da la razón y no oye al resto"], "cada grupo se da la razón y no oye al resto"],
            ],
            "vf": [
                ["Habermas hat später Schwächen seines Modells zugegeben.", "richtig"],
                ["In den Londoner Kaffeehäusern saßen genauso viele Frauen wie Männer.", "falsch", "Frauen saßen dort kaum"],
                ["Habermas hatte selbst kein Konto bei den großen Plattformen.", "steht nicht im Text"],
                ["Habermas sieht in den Plattformen nur Nachteile.", "falsch", "Sie haben uns alle zu möglichen Autoren gemacht, und das ist erst einmal eine gute Nachricht"],
                ["Eine Zeitung ist für ihre Texte verantwortlich.", "richtig"],
            ],
            "hunt": {"label": "Tocá las partículas modales, las palabritas que dan el tono: hay nueve distintas (überhaupt no cuenta)",
                     "targets": ["eigentlich", "denn", "ja", "mal", "doch", "eben", "wohl", "halt", "ruhig"]},
        },
    ],
    47: [
        {
            "emoji": "✍️",
            "title": "Ein Satz am linken Rand",
            "tema": "política",
            "grammar": "el orden fino de la oración: la posición de nicht, nicht … sondern, y qué va en el Vorfeld",
            "text": """
«Freiheit ist immer nur Freiheit des anders Denkenden.» Kaum ein politischer Satz wird in Deutschland öfter zitiert. Er steht auf Plakaten, in Reden, in Schulbüchern. Geschrieben hat ihn Rosa Luxemburg 1918 im Gefängnis in Breslau. Wo genau? Nicht im Haupttext, sondern am linken Rand, als Bemerkung ohne Hinweis, wohin sie gehört. Das ist keineswegs unwichtig.

Der Text handelt von der russischen Revolution. Eine Liberale war Luxemburg nicht. Lenin und Trotzki lobt sie ausdrücklich: Sie seien mit gutem Beispiel vorangegangen. Trotzdem macht sie ihnen einen Vorwurf: Das gewählte Parlament haben sie aufgelöst, die Presse und die Versammlungen unterdrückt. Ohne Wahlen, ohne Presse, ohne freien Kampf der Meinungen aber, so ihr Argument, stirbt das öffentliche Leben, und übrig bleibt lediglich die Bürokratie.

Wem gehört der Satz also? Die einen machen aus Luxemburg eine Liberale von heute. Die anderen erinnern daran, dass sie nicht die bürgerliche, sondern eine sozialistische Demokratie wollte. Beide Seiten sollten einfach weiterlesen. Den Grund für die Freiheit nennt sie selbst: Es gehe ihr nicht um «Gerechtigkeit», sondern um die Wirkung. Die politische Freiheit belehre und heile, und das tue sie nicht mehr, sobald sie zum Privileg werde. Das ist keine freundliche Bitte, sondern eine Warnung: Eine Macht, die keinen Widerspruch mehr hört, wird nicht stärker, sondern dümmer.

Beenden konnte Luxemburg den Text nicht. Am 15. Januar 1919 wurde sie in Berlin von Soldaten ermordet. Veröffentlicht hat das Manuskript erst 1922 ihr früherer Anwalt Paul Levi.

Die DDR ehrte sie jedes Jahr im Januar mit einer großen Demonstration. 1988 wollten Bürgerrechtler dort mit ihren eigenen Plakaten mitlaufen. Auf einigen stand ausgerechnet dieser Satz. Weit kamen sie nicht: Die Plakate wurden heruntergerissen, die Leute festgenommen. Einen besseren Beweis für ihre Bemerkung am Rand hätte sie sich kaum ausdenken können.
""",
            "gloss": {
                "denkenden": "que piensa (anders Denkenden: del que piensa distinto)", "gefängnis": "cárcel",
                "rand": "margen", "lobt": "elogia", "vorangegangen": "(mit gutem Beispiel vorangegangen:) dado el ejemplo",
                "aufgelöst": "disuelto", "versammlungen": "reuniones, asambleas", "unterdrückt": "reprimido",
                "übrig": "(übrig bleibt:) queda", "bürgerliche": "burguesa", "gerechtigkeit": "justicia", "wirkung": "efecto",
                "belehre": "enseña", "heile": "cura", "macht": "poder", "dümmer": "más tonto", "ermordet": "asesinada",
                "ehrte": "homenajeaba", "bürgerrechtler": "activistas por los derechos civiles", "heruntergerissen": "arrancados",
                "festgenommen": "detenida", "beweis": "prueba", "ausdenken": "inventar, imaginar", "wahlen": "elecciones", "bürokratie": "burocracia",
                "liberale": "liberal", "privileg": "privilegio",
                "manuskript": "manuscrito", "stirbt": "muere",
                "plakate": "carteles",
                "satz": "frase", "hinweis": "indicación", "russischen": "rusa",
                "demokratie": "democracia", "beide": "ambos",
                "beenden": "terminar", "demonstration": "manifestación",
                "handelt": "trata", "kampf": "lucha", "warnung": "advertencia",
                "presse": "prensa",
                "unwichtig": "sin importancia", "revolution": "revolución", "sozialistische": "socialista",
            },
            "questions": [
                ["¿Dónde está la frase en el manuscrito?", ["en el título, como un resumen del texto", "al final, como la última línea del texto", "en el margen, como un comentario suelto"], "en el margen, como un comentario suelto"],
                ["¿Por qué defiende la libertad, según el texto?", ["por su efecto: enseña y cura", "por justicia, para todos igual", "por respeto a la burguesía"], "por su efecto: enseña y cura"],
                ["¿Por qué lo de 1988 «demuestra» la frase?", ["porque detuvieron a gente que la llevaba en un cartel", "porque la RDA puso la frase en sus propios carteles", "porque ese año nadie quiso ir a la manifestación"], "porque detuvieron a gente que la llevaba en un cartel"],
            ],
            "vf": [
                ["Das Manuskript wurde erst nach Luxemburgs Tod veröffentlicht.", "richtig"],
                ["Paul Levi bekam für das Manuskript viel Geld.", "steht nicht im Text"],
                ["Lenin las das Manuskript und schrieb eine wütende Antwort.", "steht nicht im Text"],
                ["Luxemburg fand an Lenin und Trotzki nichts Gutes.", "falsch", "Lenin und Trotzki lobt sie ausdrücklich"],
                ["1988 konnten die Bürgerrechtler ihre Plakate bis zum Schluss tragen.", "falsch", "Die Plakate wurden heruntergerissen"],
            ],
            "hunt": {"label": "Tocá las palabras que niegan (kein y kaum no cuentan) y la que corrige lo negado, y fijate qué niega cada una: toda la oración o una sola parte",
                     "targets": ["nicht", "keineswegs", "sondern"]},
        },
    ],
    48: [
        {
            "emoji": "🕯️",
            "title": "Kann ein Land trauern?",
            "tema": "historia",
            "grammar": "adjetivos y sustantivos con preposición (stolz auf, abhängig von, Angst vor) y verbos con genitivo (gedenken, bedürfen)",
            "text": """
1967 erschien ein Buch, dessen Titel berühmter wurde als sein Inhalt: «Die Unfähigkeit zu trauern». Alexander und Margarete Mitscherlich, beide Psychoanalytiker, wollten etwas erklären, was sie jeden Tag sahen. Warum waren die Westdeutschen so stolz auf ihre neuen Autos und Fabriken, und warum schwiegen sie über die Jahre davor?

Ihre Antwort war unbequem. Millionen hatten Hitler nicht nur gehorcht, sie hatten ihn geliebt, und sie waren abhängig von diesem Gefühl. 1945 war der geliebte «Führer» tot und wertlos. Auf einen solchen Verlust folgt normalerweise Trauer. Stattdessen, so das Buch, wachten die Leute wie aus einem Rausch auf, waren zu keiner Trauer fähig und stürzten sich in den Wiederaufbau. Heute wird das Buch oft zitiert, als ginge es nur um das fehlende Mitleid mit den Opfern. Zuerst ging es aber um den Abschied von Hitler, über den niemand sprach.

Kann man ein ganzes Volk auf die Couch legen? Schon damals hatten manche Leser Zweifel daran. 1983 drehte der Philosoph Hermann Lübbe das Argument um: Man habe die Vergangenheit nicht verdrängt, sondern beschwiegen, und dieses Schweigen sei nötig gewesen, damit aus Hitlers Anhängern Bürger einer Demokratie werden konnten. Zufrieden mit dem Schweigen waren aber vor allem die, die etwas zu verbergen hatten. Die Überlebenden waren darauf angewiesen, dass endlich jemand sprach.

Am 8. Mai 1985, vierzig Jahre nach dem Kriegsende, tat es der Bundespräsident. «Der 8. Mai war ein Tag der Befreiung», sagte Richard von Weizsäcker im Bundestag. Für viele Konservative war er bis dahin ein Tag der Niederlage gewesen. Dann gedachte Weizsäcker der Toten: der sechs Millionen Juden, der Menschen aus der Sowjetunion und Polen, der Sinti und Roma, der Homosexuellen.

Ist eine solche Rede schon Trauer? Der Historiker Norbert Frei ist davon nicht überzeugt. Weizsäcker habe zu viel über Hitler gesprochen und zu wenig über die Verantwortung der Eliten. Vielleicht sollte man sich dessen bewusst sein: Gedenken ist leichter als Erinnern. Für das eine genügt eine Kerze. Das andere bedarf einer Frage, die am Familientisch schwerer fällt als im Parlament: Und wo warst du?
""",
            "gloss": {
                "trauern": "hacer un duelo", "trauer": "duelo", "erschien": "se publicó", "inhalt": "contenido", "unfähigkeit": "incapacidad",
                "schwiegen": "callaban", "gehorcht": "obedecido", "rausch": "borrachera", "stürzten": "(se) lanzaron",
                "wiederaufbau": "reconstrucción", "mitleid": "compasión", "opfern": "víctimas", "abschied": "despedida",
                "volk": "pueblo", "couch": "diván", "vergangenheit": "pasado", "verdrängt": "reprimido (en psicología)", "beschwiegen": "callado",
                "schweigen": "silencio", "anhängern": "seguidores", "verbergen": "esconder", "überlebenden": "sobrevivientes",
                "befreiung": "liberación", "niederlage": "derrota", "drehte": "(drehte … um:) dio vuelta",
                "führer": "líder (Hitler)", "genügt": "alcanza con", "dessen": "cuyo (dessen Titel); de esto (dessen bewusst)",
                "gedachte": "recordó, homenajeó", "juden": "judíos",
                "bundespräsident": "presidente federal", "konservative": "conservadores",
                "titel": "título", "beide": "los dos", "westdeutschen": "alemanes occidentales",
                "philosoph": "filósofo", "nötig": "necesario", "demokratie": "democracia",
                "historiker": "historiador",
                "wachten": "(wachten … auf:) se despertaron", "zweifel": "dudas", "dahin": "(bis dahin:) hasta entonces",
                "verantwortung": "responsabilidad",
                "psychoanalytiker": "psicoanalistas", "unbequem": "incómoda", "homosexuellen": "homosexuales", "eliten": "élites",
            },
            "questions": [
                ["¿Qué les llamaba la atención a los Mitscherlich?", ["el orgullo por el pasado y la falta de trabajo", "el orgullo por lo nuevo y el silencio sobre antes", "el silencio sobre lo nuevo y la culpa por la guerra"], "el orgullo por lo nuevo y el silencio sobre antes"],
                ["¿Qué sostiene Lübbe?", ["que el silencio hizo falta para llegar a la democracia", "que había que hablar de todo apenas terminó la guerra", "que casi nadie había apoyado de verdad a Hitler"], "que el silencio hizo falta para llegar a la democracia"],
                ["¿Qué le critica Norbert Frei al discurso de 1985?", ["que habla mucho de Hitler y poco de las élites", "que no nombra a los judíos ni a los homosexuales", "que habla de derrota y no de liberación"], "que habla mucho de Hitler y poco de las élites"],
            ],
            "vf": [
                ["Weizsäcker nannte den 8. Mai einen Tag der Befreiung.", "richtig"],
                ["Vor 1985 sahen alle Konservativen im 8. Mai einen Tag der Befreiung.", "falsch", "Für viele Konservative war er bis dahin ein Tag der Niederlage gewesen"],
                ["Margarete Mitscherlich saß 1985 bei der Rede im Bundestag.", "steht nicht im Text"],
                ["Die Westdeutschen sprachen wenig über die Vergangenheit.", "richtig"],
                ["Norbert Frei ist mit der Rede von 1985 nicht zufrieden.", "richtig"],
            ],
            "hunt": {"label": "Tocá los adjetivos que piden una preposición fija o el genitivo (como stolz auf)",
                     "targets": ["stolz", "abhängig", "fähig", "zufrieden", "angewiesen", "überzeugt", "bewusst"]},
        },
    ],
    49: [
        {
            "emoji": "🖼️",
            "title": "Was fehlt der besten Kopie?",
            "tema": "filosofía",
            "grammar": "la lengua académica: es wird erörtert, es ist davon auszugehen, es sei darauf hingewiesen, zur Diskussion stellen, in Betracht ziehen",
            "text": """
Im Folgenden wird eine Frage erörtert, die im Zeitalter der künstlichen Intelligenz wieder aktuell ist: Was verliert ein Kunstwerk, wenn man es beliebig oft kopieren kann? Zur Diskussion gestellt wurde sie schon 1936 von Walter Benjamin. Sein Aufsatz «Das Kunstwerk im Zeitalter seiner technischen Reproduzierbarkeit» erschien zuerst auf Französisch, denn der Autor lebte als Flüchtling in Paris.

Zunächst ist der wichtigste Begriff zu klären. Auch der besten Kopie, so Benjamin, fehlt eines: «das Hier und Jetzt des Kunstwerks», seine Existenz an einem bestimmten Ort. Was durch die Technik verkümmert, nennt er «Aura». Definiert wird sie als «einmalige Erscheinung einer Ferne, so nah sie sein mag». Es ist davon auszugehen, dass Benjamin diesen Verlust spürte. Es sei jedoch darauf hingewiesen, dass er ihn nicht nur beklagte. Die ältesten Kunstwerke standen im Dienst des Rituals, zuerst der Magie, dann der Religion. Erst die Kopie befreit sie davon, denn sie kommt zu den Leuten nach Hause.

Daraus werden politische Schlüsse gezogen. Eine Kunst ohne Kult, etwa das Kino, könnte den Massen dienen. Der Faschismus geht den umgekehrten Weg: Die Massen kommen bei ihm zum Ausdruck, aber ihre Rechte bekommen sie nicht. Es handelt sich um das, was Benjamin die «Ästhetisierung der Politik» nennt. Am Ende, so schreibt er, stehe immer der Krieg.

Gegen diese Thesen lässt sich vieles einwenden. Theodor W. Adorno nahm schon im März 1936 in einem Brief Stellung und warnte: Das Lachen des Publikums im Kino sei keineswegs revolutionär. Außerdem ist die Aura offenbar zäher als erwartet. Vor der «Mona Lisa» stehen täglich Tausende, gerade weil sie das Bild von so vielen Kopien kennen. Es ist also in Betracht zu ziehen, dass die Kopie die Aura nicht zerstört, sondern erst herstellt.

Abschließend sei auf die heute zu lösende Aufgabe hingewiesen. Eine Maschine, die Bilder erzeugt, kopiert kein Original mehr; ein solches hat es nie gegeben. Ob der Begriff der Aura hier noch Anwendung findet, bleibt zu prüfen. Kaum zu bestreiten ist dagegen Benjamins Einsicht, dass Technik nie nur Technik ist: Sie verändert, wie wir sehen, und damit auch, wem wir glauben.
""",
            "gloss": {
                "zeitalter": "época, era", "künstlichen": "artificial", "kunstwerk": "obra de arte",
                "beliebig": "cuantas veces se quiera", "aufsatz": "ensayo", "reproduzierbarkeit": "reproductibilidad", "erschien": "se publicó",
                "flüchtling": "refugiado", "klären": "aclarar", "verkümmert": "se atrofia",
                "einmalige": "única, irrepetible", "erscheinung": "aparición", "ferne": "lejanía", "mag": "(so nah sie sein mag:) por cerca que esté", "beklagte": "lamentaba",
                "rituals": "ritual", "befreit": "libera", "kult": "culto", "massen": "masas", "dienen": "servir",
                "faschismus": "fascismo", "ästhetisierung": "estetización", "zäher": "más resistente",
                "erzeugt": "genera", "bestreiten": "discutir, negar", "einsicht": "idea, comprensión",
                "revolutionär": "revolucionaria", "spürte": "sentía", "dienst": "servicio",
                "umgekehrten": "inverso",
                "intelligenz": "inteligencia", "technischen": "técnica", "zunächst": "en primer lugar", "publikums": "público", "abschließend": "para terminar",
                "einwenden": "objetar", "warnte": "advirtió", "offenbar": "al parecer", "verliert": "pierde",
                "aura": "aura", "religion": "religión",
            },
            "questions": [
                ["¿Qué le falta a la mejor copia, según Benjamin?", ["una técnica tan fina como la original", "un público que la mire con respeto", "su presencia en un lugar determinado"], "su presencia en un lugar determinado"],
                ["¿Qué hace el fascismo con las masas, según Benjamin?", ["les da derechos, sin dejarlas expresarse", "las deja expresarse, sin darles derechos", "las libera de la magia y de la religión"], "las deja expresarse, sin darles derechos"],
                ["¿Para qué usa el texto el caso de la «Mona Lisa»?", ["para sugerir que las copias pueden crear el aura", "para mostrar que las copias destruyen el aura", "para probar que la gente ya no mira los originales"], "para sugerir que las copias pueden crear el aura"],
            ],
            "vf": [
                ["Benjamins Aufsatz erschien zuerst auf Französisch.", "richtig"],
                ["Adorno hielt das Lachen des Publikums im Kino für revolutionär.", "falsch", "Das Lachen des Publikums im Kino sei keineswegs revolutionär"],
                ["Benjamin schrieb den Aufsatz in New York.", "falsch", "der Autor lebte als Flüchtling in Paris"],
                ["Benjamin ging in Paris gern ins Kino.", "steht nicht im Text"],
                ["Eine Maschine, die Bilder erzeugt, braucht kein Original.", "richtig"],
            ],
            "hunt": {"label": "Tocá el sustantivo de cada construcción fija con verbo: zur … stellen, … ziehen (2), zum … kommen, … nehmen, … finden",
                     "targets": ["diskussion", "schlüsse", "ausdruck", "stellung", "betracht", "anwendung"]},
        },
    ],
    50: [
        {
            "emoji": "🏘️",
            "title": "Dorf oder Großstadt?",
            "tema": "sociología",
            "grammar": "las remisiones: dies, Ersterer / Letzterer, wobei, womit, wodurch, weshalb; resumir y referir tesis",
            "text": """
Die Geschichte der deutschen Soziologie lässt sich auch als Streit um zwei Wörter erzählen. Er beginnt 1887 mit einem Buch von Ferdinand Tönnies: «Gemeinschaft und Gesellschaft». Erstere findet man in der Familie, im Dorf, unter Freunden. Man gehört dazu, ohne zu fragen, ob es sich lohnt. Letztere ist die Welt der Verträge, des Geldes und der Großstadt, das heißt, jeder benutzt den anderen als Mittel für seine Zwecke.

Tönnies, selbst auf einem Bauernhof geboren, vertritt die These, dass sich die Geschichte vom Dorf zur Großstadt bewegt, wobei er betont, dass beide Formen in der Wirklichkeit immer gemischt vorkommen. Viele Leser überlasen dies. Nach dem Ersten Weltkrieg träumte ein Teil der Jugend von einer warmen Gemeinschaft, womit vor allem eines gemeint war: Schluss mit der kalten modernen Welt.

1924 widerspricht der Philosoph Helmuth Plessner. Sein Essay «Grenzen der Gemeinschaft» befasst sich mit einer überraschenden Frage: Wie viel Nähe hält ein Mensch aus? In der totalen Gemeinschaft muss jeder sein Inneres zeigen, wodurch er schutzlos wird. Takt, Höflichkeit, sogar eine Maske seien deshalb keine Lügen, sondern Formen des Respekts. Plessner räumt ein, dass es ohne Familie und Freunde nicht geht. Falsch sei es aber, einen ganzen Staat nach diesem Modell zu bauen.

Neun Jahre später versprachen die Nationalsozialisten eine «Volksgemeinschaft», aus der sie von Anfang an Menschen ausschlossen. Plessners Vater kam aus einer jüdischen Familie, weshalb der Sohn 1933 seine Stelle an der Universität verlor und schließlich in die Niederlande floh.

Demnach hätte Plessner recht und Tönnies unrecht? So einfach ist es nicht. Ersterer erklärt, warum wir nicht ins Dorf zurückwollen, wo jeder alles über uns weiß. Letzterer erklärt, warum uns die Großstadt trotzdem müde macht. Kurz gesagt: Wir wollen beides, oft am selben Abend. In der U-Bahn sind wir froh, dass uns niemand anspricht, und gleichzeitig schreiben wir der Familiengruppe, dass wir bald da sind.

Dies ist vielleicht kein Widerspruch, sondern eine Kunst: Nähe, in der man noch atmen kann, und Freiheit, in der man nicht friert.
""",
            "gloss": {
                "gemeinschaft": "comunidad", "zwecke": "fines, propósitos", "wirklichkeit": "realidad", "überlasen": "pasaron por alto (al leer)", "weltkrieg": "guerra mundial",
                "nähe": "cercanía", "hält": "(hält … aus:) aguanta", "inneres": "interior", "schutzlos": "indefenso", "takt": "tacto",
                "volksgemeinschaft": "«comunidad del pueblo» (término nazi)", "ausschlossen": "excluían",
                "jüdischen": "judía", "floh": "huyó", "atmen": "respirar", "friert": "pasa frío", "mittel": "medio",
                "lohnt": "conviene, vale la pena", "gemischt": "mezcladas", "anspricht": "dirige la palabra", "stelle": "puesto",
                "versprachen": "prometieron", "gemeint": "(gemeint war:) se quería decir", "nationalsozialisten": "nazis",
                "soziologie": "sociología", "welt": "mundo", "philosoph": "filósofo", "grenzen": "límites", "staat": "Estado",
                "niederlande": "Países Bajos", "unrecht": "(hätte unrecht:) estaría equivocado",
                "verträge": "contratos", "überraschenden": "sorprendente",
            },
            "questions": [
                ["¿Qué caracteriza a la «Gesellschaft» de Tönnies?", ["los contratos, la plata y la utilidad", "la familia, los amigos y la confianza", "la vida de pueblo y las tradiciones"], "los contratos, la plata y la utilidad"],
                ["¿Por qué Plessner defiende la cortesía y hasta la máscara?", ["porque protegen y son una forma de respeto", "porque sirven para engañar mejor a los demás", "porque unen al pueblo en una comunidad total"], "porque protegen y son una forma de respeto"],
                ["En el párrafo que empieza con «Demnach», ¿quién es «Letzterer»?", ["Tönnies", "Plessner", "el padre de Plessner"], "Tönnies"],
            ],
            "vf": [
                ["Plessner verlor 1933 seine Stelle an der Universität.", "richtig"],
                ["Für Tönnies gibt es in der Wirklichkeit nur reine Gemeinschaften.", "falsch", "dass beide Formen in der Wirklichkeit immer gemischt vorkommen"],
                ["Tönnies und Plessner haben sich an der Universität kennengelernt.", "steht nicht im Text"],
                ["Tönnies hat Plessners Essay gelesen.", "steht nicht im Text"],
                ["Plessner meint, dass zu viel Nähe schaden kann.", "richtig"],
            ],
            "hunt": {"label": "Tocá las palabras que remiten a lo ya dicho: las que dicen «esto», «el primero», «el último» o «con lo cual, por lo cual»",
                     "targets": ["erstere", "letztere", "wobei", "dies", "womit", "wodurch", "weshalb", "ersterer", "letzterer"]},
        },
    ],
    51: [
        {
            "emoji": "🥔",
            "title": "Erdäpfelsalat bleibt Erdäpfelsalat",
            "tema": "sociología",
            "grammar": "repaso: contar lo que opina otro (sie gehöre, man nehme) y «como si» (als ob … wohnte); para leer: Austria y Suiza",
            "text": """
Kann man wegen eines Salats über Europa streiten? In Österreich schon. Im Juni 1994 stimmte das Land über den Beitritt zur Europäischen Union ab, und viele hatten Angst, darin zu verschwinden. Der Wiener Bürgermeister Helmut Zilk ließ Plakate kleben, auf denen stand: «Erdäpfelsalat bleibt Erdäpfelsalat.» Das war witzig und ernst zugleich. Es ging um Kartoffeln, gemeint war die Identität.

Der Satz bekam sogar eine juristische Form. Zum Vertrag, der im Jänner 1995 in Kraft trat, gehört ein eigenes Protokoll mit 23 österreichischen Wörtern, darunter Erdäpfel, Paradeiser, Marille und Topfen. Sie gelten in der EU genauso viel wie die Ausdrücke aus Deutschland. Kritiker merkten an, dass auf der Liste nur Essen steht; Wörter aus Recht und Verwaltung fehlen. Als ob die Identität eines Landes in der Küche wohnte.

Warum so viel Lärm um ein paar Vokabeln? Nach 1945 brauchte Österreich eine Grenze. Sieben Jahre lang hatte es zu Hitlers Reich gehört, und nicht wenige hatten 1938 gejubelt. Nach dem Krieg wollte man möglichst nichts mehr mit den Deutschen zu tun haben. Dafür war ein eigenes Wort nützlich. Es schützte vor dem großen Nachbarn und manchmal auch vor der eigenen Geschichte.

In der Schweiz liegt die Sache anders. Dort schreibt man Hochdeutsch, im Alltag aber spricht man Mundart, im Spital genauso wie in der Bank. Im Mai 2011 stimmte der Kanton Zürich darüber ab, welche Sprache im Kindergarten gelten soll. Knapp 54 Prozent waren für die Mundart: Sie gehöre zur Kultur und stärke die Identität. Die Gegner fanden, man nehme den Kindern so den frühen, spielerischen Zugang zur Sprache der Schule. Für ein Kind, das zu Hause Spanisch spricht, ist das keine kleine Frage. Das «Grüezi» öffnet ihm den Spielplatz, das Hochdeutsch später das Gymnasium.

Wem gehört also die deutsche Sprache? Sie hat mehrere Zentren, sagt die Linguistik, und das Deutsch aus Wien ist kein Fehler. Wer aus Buenos Aires kommt, der kennt das: Um «vos» zu sagen, hat dort niemand auf eine Erlaubnis aus Madrid gewartet. Wenn Sie also heuer nach Wien fahren, bestellen Sie ruhig Erdäpfel. Mit «Kartoffeln» wird man Sie auch verstehen. Aber lächeln wird man nur beim anderen Wort.
""",
            "gloss": {
                "beitritt": "ingreso", "bürgermeister": "intendente", "plakate": "carteles", "kleben": "pegar", "gemeint": "(gemeint war:) en realidad se hablaba de",
                "erdäpfelsalat": "ensalada de papas", "erdäpfel": "papas", "verwaltung": "administración", "reich": "imperio, Reich", "gejubelt": "festejado, vitoreado",
                "hochdeutsch": "alemán estándar", "spielerischen": "a través del juego", "zugang": "acceso",
                "zentren": "centros", "linguistik": "lingüística", "merkten": "(merkten an:) señalaron", "kanton": "cantón", "stärke": "fortalece (cita indirecta)",
                "identität": "identidad", "juristische": "jurídica", "vokabeln": "palabras", "witzig": "gracioso", "kraft": "(in Kraft trat:) entró en vigor",
                "gelten": "valen; rigen", "paar": "(ein paar:) unas", "grenze": "frontera",
                "darunter": "entre ellas", "zugleich": "a la vez", "möglichst": "en lo posible", "nützlich": "útil", "schützte": "protegía",
                "darin": "ahí adentro",
            },
            "questions": [
                ["¿Qué quería decir el cartel del intendente?", ["que Austria iba a perder sus palabras en Europa", "que Austria seguiría siendo Austria en Europa", "que había que votar en contra de Europa"], "que Austria seguiría siendo Austria en Europa"],
                ["¿Para qué le sirvieron a Austria sus palabras después de 1945?", ["para despegarse de los alemanes", "para vender más en el extranjero", "para entrar antes en Europa"], "para despegarse de los alemanes"],
                ["¿Qué compara el texto con el «vos» de Buenos Aires?", ["el alemán de Viena, que tampoco es un error", "el alemán de Berlín, que es el único correcto", "el alemán de los contratos de la Unión Europea"], "el alemán de Viena, que tampoco es un error"],
            ],
            "vf": [
                ["Im Kanton Zürich war 2011 eine Mehrheit für die Mundart im Kindergarten.", "richtig"],
                ["In der Schweiz spricht man in der Bank Hochdeutsch.", "falsch", "im Alltag aber spricht man Mundart, im Spital genauso wie in der Bank"],
                ["Helmut Zilk aß selbst am liebsten Erdäpfelsalat.", "steht nicht im Text"],
                ["Im Protokoll stehen auch Wörter aus dem Recht.", "falsch", "Wörter aus Recht und Verwaltung fehlen"],
                ["Im Protokoll stehen mehr als hundert österreichische Wörter.", "falsch", "ein eigenes Protokoll mit 23 österreichischen Wörtern"],
            ],
            "hunt": {"label": "Tocá los verbos con los que el texto cuenta lo que opinan otros, y el del «como si»",
                     "targets": ["gehöre", "stärke", "nehme", "wohnte"]},
        },
    ],
    52: [
        {
            "emoji": "🎙️",
            "title": "Zumutbar",
            "tema": "vida",
            "grammar": "repaso final: discurso indirecto con Konjunktiv I, irreales, pasiva y alternativas, conectores",
            "text": """
Im März 1959 stand in Bonn eine 32-jährige Autorin vor Männern, die im Krieg das Augenlicht verloren hatten. Der Bund der Kriegsblinden verlieh jedes Jahr einen Preis für das beste Hörspiel, und diesmal ging er an Ingeborg Bachmann für «Der gute Gott von Manhattan». Man hätte eine höfliche Dankrede erwarten können. Stattdessen sprach sie über die Wahrheit.

Der Schriftsteller, erklärte sie, ermutige die anderen zur Wahrheit; umgekehrt werde er von seinem Publikum ermutigt, das die Wahrheit von ihm fordere und wolle, dass ihm die Augen aufgehen. Ausgerechnet vor Blinden von offenen Augen zu reden, klingt taktlos. Es war das Gegenteil: Sie nahm ihre Zuhörer ernst. Dann fiel der Satz, der bis heute zitiert wird: «Die Wahrheit nämlich ist dem Menschen zumutbar.»

Das Wort «zumutbar» verdient einen zweiten Blick. Es kommt aus der Sprache der Ämter: Ein Arbeitsweg von einer Stunde kann zumutbar sein. In «zumuten» steckt aber auch «Mut». Bachmann sagt nicht, die Wahrheit sei schön oder mache glücklich. Sie sagt nur, man könne sie ertragen.

Welche Wahrheit war gemeint? Bachmann, 1926 in Klagenfurt geboren, war elf, als Hitlers Soldaten einmarschierten. Ihr Vater war schon Jahre früher in die NSDAP eingetreten. In ihrer Erzählung «Unter Mördern und Irren» trifft sich in Wien nach dem Krieg eine Männerrunde, zu der ehemalige Nazis gehören, aber auch Juden. An einem Abend fehlen zwei von ihnen, und bald schwärmen einige vom Krieg. Deutlicher lässt sich kaum zeigen, was Höflichkeit alles verdecken kann.

Dennoch ist dem Satz etwas entgegenzuhalten. Ist jede Wahrheit zu jeder Zeit zumutbar? Ein Arzt würde einwenden, es komme darauf an, wie man sie sage. Und wer seine Grobheit gern «Ehrlichkeit» nennt, der könnte glauben, Bachmann habe ihm die Erlaubnis dazu gegeben. Das hat sie nicht. Zumutbar ist die Wahrheit nur, wenn man sie zuerst sich selbst zumutet.

1973 starb Bachmann in Rom, mit 47 Jahren. Trotz aller Fälle, Verben und Vorsilben haben Sie diesen Text bis hierher gelesen; vor einem Jahr hätten Sie es nicht gekonnt. Auch eine fremde Sprache ist eine Zumutung, und offensichtlich eine zumutbare.
""",
            "gloss": {
                "zumutbar": "exigible, que se le puede pedir a uno", "zumuten": "exigirle a alguien (algo difícil)",
                "zumutung": "exigencia, abuso", "augenlicht": "vista", "bund": "asociación", "kriegsblinden": "ciegos de guerra", "blinden": "ciegos",
                "verlieh": "otorgaba", "hörspiel": "radioteatro", "ermutige": "alienta",
                "taktlos": "falto de tacto", "ämter": "oficinas públicas", "mut": "coraje", "steckt": "se esconde", "einmarschierten": "entraron marchando",
                "mördern": "asesinos", "irren": "locos", "männerrunde": "grupo de hombres", "schwärmen": "(se) entusiasman (hablando de)", "verdecken": "tapar",
                "grobheit": "grosería", "ehrlichkeit": "sinceridad", "vorsilben": "prefijos", "juden": "judíos",
                "gemeint": "(war gemeint:) se quería decir", "wahrheit": "verdad",
                "blick": "mirada", "ehemalige": "antiguos, ex", "offensichtlich": "evidentemente",
                "umgekehrt": "a la inversa", "aufgehen": "(die Augen aufgehen:) se le abran los ojos", "gegenteil": "contrario", "eingetreten": "entrado (en un partido)",
                "erzählung": "cuento", "einwenden": "objetar",
                "ermutigt": "alentado", "nazis": "nazis",
            },
            "questions": [
                ["¿Por qué obra le dieron el premio a Bachmann?", ["por un cuento sobre Viena", "por un libro de poemas", "por una obra de radioteatro"], "por una obra de radioteatro"],
                ["¿Qué muestra la escena de «Unter Mördern und Irren»?", ["que la cortesía tapa lo que algunos piensan", "que en Viena ya nadie habla de la guerra", "que los judíos y los nazis se hicieron amigos"], "que la cortesía tapa lo que algunos piensan"],
                ["¿Qué condición pone el texto para la frase de Bachmann?", ["exigírsela primero a los demás", "exigírsela primero a uno mismo", "decirla solo a quien la pide"], "exigírsela primero a uno mismo"],
            ],
            "vf": [
                ["Bachmanns Vater war schon in der NSDAP, bevor Hitlers Soldaten einmarschierten.", "richtig"],
                ["Das Wort «zumutbar» kommt aus der Kirche.", "falsch", "Es kommt aus der Sprache der Ämter"],
                ["Bachmann war noch ein Kind, als Hitlers Soldaten kamen.", "richtig"],
                ["Nach der Rede stellten die Zuhörer viele Fragen.", "steht nicht im Text"],
                ["Bachmann hat später noch andere Hörspiele geschrieben.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los verbos en Konjunktiv I (lo que dice otro: sei, habe, könne…)",
                     "targets": ["ermutige", "werde", "fordere", "wolle", "sei", "mache", "könne", "komme", "sage", "habe"]},
        },
    ],
}
