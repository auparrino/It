# -*- coding: utf-8 -*-
"""Lecturas de la tercera temporada del alemán (serie «Lesen»): una por
semana, de la 27 a la 39, sobre historia, filosofía, política y sociología
del mundo de habla alemana.  El formato y los controles están en
tools/de/build_lecturas.py.
"""

# Nombres propios que no se glosan (en alemán no se reconocen por la mayúscula).
NOMBRES = """
München Hitler Weiße Rose Sophie Hans Scholl Christoph Probst Skandinavien England Deutschland
Berlin Hasso Herschel Anita Astrid Bernauer Schönholzer
Felix Hermann Weil Buenos Aires Frankfurt Max Horkheimer Theodor Adorno New York Amerika
Walter Benjamin Frankreich USA Lisa Fittko Pyrenäen Portbou Hannah Arendt Marseille Paris
Margarete Lihotzky Wien Europa
Willy Brandt Warschau Polen Norwegen Spiegel
Käthe Karl Kollwitz Peter Belgien Vladslo
Köln Deutz Armando Rodrigues Sá Italien Spanien Portugal Türkei
Heidelberg Jaspers Gertrud Schweiz
Ulrich Beck Bamberg Tschernobyl Süddeutschland
Nürnberg Kaspar Hauser Baden Ansbach Innsbruck
Lise Meitner Otto Hahn Frisch Österreich Österreichs Holland Stockholm Kungälv Nature Hiroshima
Preußen Napoleon Halle Wilhelm Humboldt
"""

LECTURAS = {
    27: [
        {
            "emoji": "🌹",
            "title": "Papier aus der Luft",
            "tema": "historia",
            "grammar": "la voz pasiva en presente y Präteritum (y quién lo hace, con von)",
            "text": """
München, 1942. Eine Gruppe von Studenten will nicht mehr schweigen. Nachts schreiben sie Texte gegen Hitler und gegen den Krieg. Diese Flugblätter werden heimlich gedruckt, in Umschläge gesteckt und mit der Post verschickt. Die Gruppe nennt sich «Weiße Rose». Bald macht auch Sophie Scholl mit, 21 Jahre alt, Studentin der Biologie und der Philosophie.

Am 18. Februar 1943 gehen Sophie und ihr Bruder Hans mit einem Koffer in die Universität. Während der Vorlesungen sind die Flure leer, und die Flugblätter werden schnell vor die Türen gelegt. Am Ende ist noch ein Stapel Papier im Koffer. Sophie wirft ihn vom zweiten Stock in die große Halle hinunter. Das sieht der Hausmeister. Die Geschwister werden von ihm festgehalten und dann von der Gestapo verhaftet.

Vier Tage später stehen sie vor Gericht, zusammen mit ihrem Freund Christoph Probst. Der Prozess dauert nur wenige Stunden. Die drei werden zum Tode verurteilt und noch am selben Tag hingerichtet.

War alles umsonst? Nein. Ein Flugblatt wurde aus Deutschland geschmuggelt und kam über Skandinavien nach England. Dort wurde der Text noch einmal gedruckt, und im Sommer 1943 wurde er von britischen Flugzeugen über deutschen Städten abgeworfen. So kamen die Worte der «Weißen Rose» zurück: durch die Luft. An der Universität in München wird bis heute an die Gruppe erinnert.
""",
            "gloss": {
                "schweigen": "callar, quedarse callados", "krieg": "guerra", "flugblätter": "volantes, panfletos", "flugblatt": "volante, panfleto",
                "heimlich": "en secreto", "gedruckt": "impreso", "umschläge": "sobres", "gesteckt": "metido", "verschickt": "enviado",
                "rose": "rosa", "vorlesungen": "clases (en la universidad)", "stapel": "pila", "wirft": "tira", "halle": "hall",
                "hinunter": "hacia abajo", "hausmeister": "portero, encargado", "festgehalten": "retenido", "gestapo": "la policía secreta nazi", "verhaftet": "detenido, arrestado",
                "gericht": "tribunal", "prozess": "juicio", "tode": "(zum Tode: a muerte)", "verurteilt": "condenado",
                "hingerichtet": "ejecutado", "umsonst": "en vano", "geschmuggelt": "sacado de contrabando",
                "gruppe": "grupo", "texte": "textos", "text": "texto", "biologie": "biología", "philosophie": "filosofía", "selben": "mismo",
                "britischen": "británicos", "abgeworfen": "lanzado desde el aire", "worte": "palabras",
            },
            "questions": [
                ["¿Cómo se repartían los volantes en 1942?", ["lanzados desde aviones", "enviados por correo", "dejados en las puertas"], "enviados por correo"],
                ["¿Quién retiene primero a los hermanos en la universidad?", ["el portero", "la Gestapo", "un profesor"], "el portero"],
                ["¿Con qué llaman la atención en la universidad?", ["con papeles en las puertas", "con una valija olvidada", "con papeles tirados al hall"], "con papeles tirados al hall"],
            ],
            "vf": [
                ["Christoph Probst wird zusammen mit den Geschwistern verurteilt.", "richtig"],
                ["Der Prozess dauerte viele Tage.", "falsch", "Der Prozess dauert nur wenige Stunden"],
                ["Der Hausmeister bekam Geld für seine Hilfe.", "steht nicht im Text"],
                ["Der Hausmeister wirft das Papier in die Halle.", "falsch", "Sophie wirft ihn vom zweiten Stock in die große Halle hinunter"],
                ["Ein Text der Gruppe wurde auch in England gedruckt.", "richtig"],
            ],
            "hunt": {"label": "Tocá los participios de la pasiva (lo que se hace, con werden o wurde)",
                     "targets": ["gedruckt", "gesteckt", "verschickt", "gelegt", "festgehalten", "verhaftet", "verurteilt",
                                 "hingerichtet", "geschmuggelt", "abgeworfen", "erinnert"]},
        },
    ],
    28: [
        {
            "emoji": "🧱",
            "title": "Tunnel 29",
            "tema": "historia",
            "grammar": "el Plusquamperfekt y los conectores de tiempo (nachdem, bevor, während, bis, sobald)",
            "text": """
Bevor die Mauer kam, fuhren viele Berliner jeden Tag mit der U-Bahn von Ost nach West. In der Nacht zum 13. August 1961 wurde die Grenze geschlossen. Familien und Freunde lebten plötzlich in zwei Welten.

Hasso Herschel war noch 1961 in den Westen geflohen, aber seine Schwester Anita war mit ihrem Mann im Osten geblieben, und nun hatten die beiden ein Baby. Im Frühling 1962 lernte er zwei italienische Studenten kennen, die einen Plan hatten: einen Tunnel. Nachdem sie in der Bernauer Straße, direkt an der Mauer, einen Keller gefunden hatten, begannen sie zu graben.

Etwa dreißig Helfer gruben monatelang. Während oben die Soldaten standen, lagen die Studenten unten in der nassen Erde. Oft kam Wasser in den Tunnel, und sie mussten warten, bis es weg war. Auch das Geld war knapp, bis ein amerikanischer Fernsehsender die Filmrechte kaufte. Siebzehn Helfer protestierten später öffentlich: Sie fanden dieses Geschäft falsch.

Am 14. September 1962 war der Tunnel etwa 130 Meter lang. Sobald die Helfer im Osten den Boden eines Kellers geöffnet hatten, kamen die ersten Flüchtlinge. Auf den Knien krochen sie durch die Erde. Nach zwei Tagen waren 29 Menschen im Westen angekommen, auch Anita, ihr Mann und die kleine Astrid.

Heute erinnert eine Tafel in der Schönholzer Straße an den «Tunnel 29». Und Astrid, die als Baby durch die Erde gekommen war, machte 2011 einen Dokumentarfilm über ihren Onkel Hasso.
""",
            "gloss": {
                "mauer": "muro", "grenze": "frontera", "geschlossen": "cerrado", "welten": "mundos", "westen": "Oeste", "osten": "Este",
                "geflohen": "huido", "keller": "sótano", "kellers": "sótano", "graben": "cavar", "gruben": "cavaron", "helfer": "ayudantes",
                "monatelang": "durante meses", "soldaten": "soldados", "nassen": "mojada", "erde": "tierra", "knapp": "escaso",
                "fernsehsender": "canal de televisión", "filmrechte": "derechos de filmación", "ost": "este", "west": "oeste", "plötzlich": "de repente", "nun": "ahora", "beiden": "dos", "direkt": "justo", "amerikanischer": "estadounidense",
                "protestierten": "protestaron", "falsch": "incorrecto, mal",
                "öffentlich": "públicamente", "geschäft": "negocio", "flüchtlinge": "fugitivos, refugiados", "knien": "rodillas",
                "krochen": "se arrastraron, gatearon", "tafel": "placa", "dokumentarfilm": "documental", "onkel": "tío",
            },
            "questions": [
                ["¿Por qué Hasso Herschel se suma al plan del túnel?", ["su hermana quedó en el Este", "su bebé quedó en el Este", "quiere filmar una película"], "su hermana quedó en el Este"],
                ["¿Qué hacían los que cavaban cuando entraba agua?", ["la sacaban con baldes", "esperaban a que se fuera", "salían por el lado este"], "esperaban a que se fuera"],
                ["¿De dónde sale el nombre «Tunnel 29»?", ["de los metros que tenía", "de los ayudantes que cavaron", "de las personas que escaparon"], "de las personas que escaparon"],
            ],
            "vf": [
                ["Anita war 1961 mit ihrem Bruder geflohen.", "falsch", "seine Schwester Anita war mit ihrem Mann im Osten geblieben"],
                ["Der Tunnel begann in einem Keller in der Bernauer Straße.", "richtig"],
                ["Hasso und Anita haben noch einen Bruder.", "steht nicht im Text"],
                ["Astrid hat einen Film über ihren Vater gemacht.", "falsch", "machte 2011 einen Dokumentarfilm über ihren Onkel Hasso"],
                ["Der amerikanische Fernsehsender kam aus New York.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los conectores de tiempo que mandan el verbo al final (después de que, antes de que, mientras, hasta que, en cuanto)",
                     "targets": ["nachdem", "bevor", "während", "bis", "sobald"]},
        },
    ],
    29: [
        {
            "emoji": "🌾",
            "title": "Getreide, Geld und Theorie",
            "tema": "sociología",
            "grammar": "los conectores dobles (entweder … oder, weder … noch, sowohl … als auch, zwar … aber, je … desto)",
            "text": """
Felix Weil kam 1898 in Buenos Aires zur Welt. Sein Vater Hermann, ein Kaufmann aus Deutschland, war dort mit Getreide sehr reich geworden. Mit neun Jahren kam Felix nach Frankfurt, ging dort zur Schule und wurde später Marxist. Er hatte also sowohl Millionen als auch linke Ideen.

1923 gründeten Vater und Sohn in Frankfurt ein Institut, das die Gesellschaft erforschen sollte. Die Behörden bekamen zwar einen langen Plan, aber von Marxismus stand darin kein Wort. Von 1931 an leitete der Philosoph Max Horkheimer das Institut. Er wollte nicht nur Philosophen, sondern auch Ökonomen und Psychologen an einen Tisch bringen. Eine ihrer Fragen war: Warum gehorchen so viele Menschen, wenn sie dafür weder Brot noch Freiheit bekommen?

1933 schlossen die Nazis das Institut. Viele Mitarbeiter kamen aus jüdischen Familien. Sie konnten entweder fliehen oder ihr Leben riskieren. Horkheimer war aber vorsichtig gewesen: Das Geld des Instituts lag schon im Ausland, und so konnte die Arbeit in New York weitergehen.

Im Exil schrieb Horkheimer mit Theodor W. Adorno ein dunkles Buch: «Dialektik der Aufklärung». Eine seiner Ideen ist: Je besser die Menschen die Natur beherrschen, desto leichter beherrschen sie auch andere Menschen. Der Fortschritt bringt also nicht nur Freiheit, sondern auch neue Gewalt.

1951 war das Institut wieder in Frankfurt. Heute kennt man diese Philosophen als «Frankfurter Schule». Ihr Startkapital kam vom Getreide aus Argentinien.
""",
            "gloss": {
                "getreide": "granos, cereales", "kaufmann": "comerciante", "linke": "de izquierda", "millionen": "millones", "marxist": "marxista", "marxismus": "marxismo",
                "gesellschaft": "sociedad", "erforschen": "investigar", "behörden": "autoridades (oficinas del Estado)", "leitete": "dirigió",
                "ökonomen": "economistas", "psychologen": "psicólogos", "gehorchen": "obedecen", "freiheit": "libertad",
                "schlossen": "cerraron", "jüdischen": "judías", "fliehen": "huir", "ausland": "extranjero", "exil": "exilio",
                "welt": "(zur Welt kommen: nacer)", "wort": "palabra", "philosoph": "filósofo", "philosophen": "filósofos", "nazis": "nazis",
                "riskieren": "arriesgar", "weitergehen": "seguir", "wieder": "de nuevo", "darin": "ahí (adentro)",
                "dialektik": "dialéctica", "aufklärung": "Ilustración, Iluminismo", "natur": "naturaleza", "beherrschen": "dominan",
                "fortschritt": "progreso", "gewalt": "violencia", "startkapital": "capital inicial",
            },
            "questions": [
                ["¿Qué idea trae «Dialektik der Aufklärung»?", ["dominar la naturaleza nos hace más libres", "el progreso trae libertad y menos violencia", "dominar la naturaleza lleva a dominar a otros"], "dominar la naturaleza lleva a dominar a otros"],
                ["¿Qué no decía el plan que recibieron las autoridades?", ["que iba a estar en Fráncfort", "que sus ideas eran marxistas", "que iba a estudiar la sociedad"], "que sus ideas eran marxistas"],
                ["¿Por qué el trabajo pudo seguir en Nueva York?", ["la plata ya estaba en el extranjero", "Weil mandó plata desde Buenos Aires", "los nazis devolvieron la plata"], "la plata ya estaba en el extranjero"],
            ],
            "vf": [
                ["Im Institut arbeiteten nur Philosophen.", "falsch", "Er wollte nicht nur Philosophen, sondern auch Ökonomen und Psychologen an einen Tisch bringen"],
                ["Horkheimer und Adorno schrieben ein Buch zusammen.", "richtig"],
                ["1951 war das Institut noch in New York.", "falsch", "1951 war das Institut wieder in Frankfurt"],
                ["Die Mutter von Felix Weil kam aus Argentinien.", "steht nicht im Text"],
                ["Felix Weil ist in Argentinien geboren.", "richtig"],
            ],
            "hunt": {"label": "Tocá la primera palabra de cada conector doble (sowohl … als auch → sowohl)",
                     "targets": ["sowohl", "zwar", "nicht", "weder", "entweder", "je"]},
        },
    ],
    30: [
        {
            "emoji": "🧳",
            "title": "Ein Tag zu spät",
            "tema": "filosofía",
            "grammar": "el Konjunktiv II del pasado (wäre gekommen, hätte gewusst) y los irreales",
            "text": """
Im September 1940 war der deutsche Philosoph Walter Benjamin in Frankreich nicht mehr sicher. Er war Jude und musste vor den Nazis fliehen. Ein Visum für die USA hatte er schon, aber Frankreich ließ ihn nicht gehen.

Eine junge Frau, Lisa Fittko, zeigte ihm einen geheimen Weg über die Pyrenäen. Benjamin war 48 Jahre alt und hatte ein krankes Herz. Alle zehn Minuten machte er eine kurze Pause. In der Hand trug er eine schwere Tasche. Darin war ein Manuskript, das bis heute niemand gefunden hat.

Am Abend erreichte er mit einer kleinen Gruppe das spanische Dorf Portbou. Dort hörten sie, dass die Polizei seit diesem Tag keine Flüchtlinge mehr ins Land ließ: Am nächsten Morgen sollten sie zurück nach Frankreich. In dieser Nacht nahm sich Benjamin im Hotel wahrscheinlich das Leben. Danach durften die anderen weiterreisen.

Hannah Arendt, die ihn aus Paris kannte, hat später über diesen Zufall geschrieben. Wäre Benjamin einen Tag früher gekommen, wäre er ohne Probleme weitergereist. Und einen Tag später? Dann hätten die Leute in Marseille schon von der neuen Regel gehört, und Benjamin wäre gar nicht losgegangen. Nur an diesem einen Tag war die Katastrophe möglich.

Einen seiner letzten Texte, «Über den Begriff der Geschichte», hatte Benjamin vorher Arendt gegeben. Sie kam 1941 über Spanien nach New York und brachte den Text mit. Welche Bücher hätte Benjamin dort noch geschrieben? Wäre er in Amerika glücklich geworden? Das weiß niemand.
""",
            "gloss": {
                "jude": "judío", "fliehen": "huir", "visum": "visa", "geheimen": "secreto", "herz": "corazón", "schwere": "pesada",
                "manuskript": "manuscrito", "flüchtlinge": "refugiados", "polizei": "policía", "philosoph": "filósofo", "nazis": "nazis", "trug": "llevaba",
                "darin": "ahí adentro", "gruppe": "grupo", "spanische": "español", "texte": "textos", "text": "texto", "regel": "regla",
                "leben": "(sich das Leben nehmen: quitarse la vida)",
                "wahrscheinlich": "probablemente", "losgegangen": "salido, puesto en marcha", "katastrophe": "catástrofe", "geschichte": "historia",
            },
            "questions": [
                ["¿Cómo hizo Benjamin el cruce?", ["caminando toda la noche", "parando cada diez minutos", "parando diez minutos por hora"], "parando cada diez minutos"],
                ["¿Qué hicieron los otros del grupo después de esa noche?", ["volvieron a Francia", "se quedaron en el pueblo", "pudieron seguir viaje"], "pudieron seguir viaje"],
                ["¿Qué idea de Arendt cuenta el texto?", ["otro día se habría salvado", "en París se habría salvado", "en América habría sido feliz"], "otro día se habría salvado"],
            ],
            "vf": [
                ["Benjamin kam allein in Portbou an.", "falsch", "erreichte er mit einer kleinen Gruppe das spanische Dorf Portbou"],
                ["Benjamin hatte ein Visum für die USA.", "richtig"],
                ["Lisa Fittko hat Benjamin vorher in Berlin kennengelernt.", "steht nicht im Text"],
                ["Das Manuskript aus seiner Tasche ist heute in New York.", "falsch", "ein Manuskript, das bis heute niemand gefunden hat"],
                ["Benjamin sprach sehr gut Spanisch.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los auxiliares del Konjunktiv II (lo que no pasó); ojo: hatte, sin diéresis, sí pasó",
                     "targets": ["wäre", "hätte", "hätten"]},
        },
    ],
    31: [
        {
            "emoji": "⏱️",
            "title": "Eine Küche mit der Stoppuhr",
            "tema": "sociología",
            "grammar": "la pasiva con modales (muss gebaut werden), en Perfekt (ist gebaut worden) y de estado (ist geplant)",
            "text": """
Frankfurt, 1926. In der Stadt fehlen Wohnungen. Tausende müssen schnell gebaut werden, und die Miete darf nicht hoch sein. Für die Küche wird eine junge Architektin aus Wien geholt: Margarete Lihotzky.

Ihre Idee ist politisch. Immer mehr Frauen arbeiten im Büro oder in der Fabrik, aber zu Hause wartet die zweite Arbeit. Auch diese Arbeit, findet Lihotzky, kann wie in einer modernen Fabrik geplant werden. Mit der Stoppuhr wird jede Bewegung gemessen. Kein Schritt soll umsonst gemacht werden.

Die fertige Küche ist nur 1,9 Meter breit und 3,4 Meter lang. Hier ist alles geplant: Die Schränke sind fest eingebaut, für Mehl, Reis und Zucker gibt es kleine Schubladen aus Metall, und das Holz ist blaugrün gestrichen, weil man glaubt, dass Fliegen diese Farbe nicht mögen. In wenigen Jahren sind in Frankfurt rund zehntausend solche Küchen gebaut worden. Unsere moderne Einbauküche hat hier ihren Anfang.

Aber die Küche ist auch kritisiert worden. Die Schubladen konnten leicht von Kindern geöffnet werden, und für zwei Personen war der Raum zu klein. Fünfzig Jahre später sagten Feministinnen: In dieser Küche ist die Hausfrau allein gelassen worden. Was muss also geändert werden, die Küche oder die Familie?

Und Lihotzky? 1941 ist sie als Kommunistin von der Gestapo verhaftet worden, und erst 1945 war sie wieder frei. Sie ist fast 103 Jahre alt geworden. Mit hundert Jahren erzählte sie, dass sie vor 1926 nie selbst gekocht hatte. In Wien kochte ihre Mutter, und in Frankfurt ging sie ins Gasthaus.
""",
            "gloss": {
                "architektin": "arquitecta", "politisch": "política", "stoppuhr": "cronómetro", "bewegung": "movimiento", "gemessen": "medido", "schritt": "paso",
                "umsonst": "en vano", "breit": "de ancho", "eingebaut": "empotrados", "mehl": "harina", "reis": "arroz", "zucker": "azúcar", "metall": "metal",
                "holz": "madera", "blaugrün": "verde azulado", "gestrichen": "pintado", "fliegen": "moscas", "rund": "unas, alrededor de", "solche": "como esas",
                "einbauküche": "cocina con muebles a medida", "kritisiert": "criticado", "feministinnen": "feministas", "hausfrau": "ama de casa", "geändert": "cambiado",
                "kommunistin": "comunista", "gestapo": "la policía secreta nazi", "verhaftet": "detenido, arrestado", "selbst": "ella misma", "gasthaus": "fonda, taberna", "wieder": "de nuevo",
            },
            "questions": [
                ["¿Qué quería lograr Lihotzky con su cocina?", ["que la familia cocinara junta", "que la casa diera menos trabajo", "que la mujer dejara la fábrica"], "que la casa diera menos trabajo"],
                ["¿Qué criticaron las feministas cincuenta años después?", ["que los chicos abrían los cajones", "que no entraban dos personas", "que el ama de casa quedaba sola"], "que el ama de casa quedaba sola"],
                ["¿Qué le pasó a Lihotzky en 1941?", ["la detuvo la Gestapo", "diseñó otra cocina", "quedó otra vez en libertad"], "la detuvo la Gestapo"],
            ],
            "vf": [
                ["Die Küche war auch in Wien sehr beliebt.", "steht nicht im Text"],
                ["In Frankfurt sind rund zehntausend solche Küchen gebaut worden.", "richtig"],
                ["Lihotzky hatte in ihrer eigenen Wohnung auch so eine Küche.", "steht nicht im Text"],
                ["Als junge Frau in Wien kochte Lihotzky selbst.", "falsch", "In Wien kochte ihre Mutter"],
                ["Zwei Personen hatten in der Küche nicht genug Platz.", "richtig"],
            ],
            "hunt": {"label": "Tocá la palabra que cierra la pasiva con modal y la que cierra la pasiva en Perfekt (ojo: «llegar a ser» no es pasiva)",
                     "targets": ["werden", "worden"]},
        },
    ],
    32: [
        {
            "emoji": "🕯️",
            "title": "Vierzehn Sekunden",
            "tema": "política",
            "grammar": "sustantivo + verbo que dicen una sola cosa (eine Entscheidung treffen, in Kraft treten, eine Rolle spielen)",
            "text": """
Am 7. Dezember 1970 war Bundeskanzler Willy Brandt in Warschau. Ein Vertrag mit Polen sollte endlich den Dialog zwischen den beiden Ländern in Gang bringen. Fünfundzwanzig Jahre nach dem Krieg war das Misstrauen noch groß.

Vor der Unterschrift besuchte Brandt das Denkmal für die Helden des Warschauer Ghettos. Vor dem Denkmal lagen schon Blumen. Brandt ging einen Schritt zurück und fiel plötzlich auf die Knie. Etwa vierzehn Sekunden lang blieb er so, ohne ein Wort. Niemand hatte vorher Bescheid gewusst. Später schrieb Brandt, dass er nichts geplant hatte: Er traf die Entscheidung in diesem Moment, weil Worte nicht genug waren. Er selbst war 1933 vor den Nazis nach Norwegen geflohen. Nicht seine eigene Schuld brachte er zum Ausdruck, sondern die Schuld seines Landes.

In Deutschland stellten viele Menschen die Frage: Durfte ein Kanzler das tun? In einer Umfrage des «Spiegel» fanden 41 Prozent die Geste richtig, 48 Prozent fanden sie übertrieben. Die Opposition übte scharfe Kritik an dem Vertrag. Und in Polen kam der Kniefall kaum zur Sprache: Einige Zeitungen zeigten nur ein kleines Foto, auf dem man Brandt fast nicht sah.

1971 bekam Brandt den Friedensnobelpreis, und 1972 trat der Vertrag in Kraft. Was hat bei der Versöhnung die größere Rolle gespielt, das Papier oder die Geste? An den Text des Vertrags erinnert sich heute kaum jemand. An die vierzehn Sekunden erinnern sich sehr viele.
""",
            "gloss": {
                "bundeskanzler": "canciller federal", "kanzler": "canciller", "vertrag": "tratado", "vertrags": "tratado", "krieg": "guerra", "misstrauen": "desconfianza",
                "denkmal": "monumento", "helden": "héroes", "ghettos": "gueto (barrio donde los nazis encerraron a los judíos)", "schritt": "paso", "knie": "rodillas", "geflohen": "huido", "schuld": "culpa",
                "umfrage": "encuesta", "geste": "gesto", "übertrieben": "exagerado", "opposition": "oposición", "scharfe": "dura",
                "kniefall": "el acto de arrodillarse", "friedensnobelpreis": "premio Nobel de la Paz", "versöhnung": "reconciliación", "worte": "palabras",
                "beiden": "dos", "plötzlich": "de repente", "sekunden": "segundos", "wort": "palabra", "selbst": "(er selbst: él mismo)",
                "nazis": "nazis", "kaum": "casi no, apenas", "text": "texto", "dialog": "diálogo", "prozent": "por ciento",
            },
            "questions": [
                ["¿Cuándo decidió Brandt arrodillarse, según lo que escribió?", ["unos días antes del viaje", "al firmar el tratado", "en ese mismo momento"], "en ese mismo momento"],
                ["¿Por qué no se trataba de una culpa personal?", ["en 1933 había huido de los nazis", "en 1933 era demasiado joven para votar", "en 1933 había votado en contra"], "en 1933 había huido de los nazis"],
                ["¿Cómo mostraron el gesto algunos diarios polacos?", ["con una foto enorme en la tapa", "con una foto chica y poco clara", "con un dibujo contra el tratado"], "con una foto chica y poco clara"],
            ],
            "vf": [
                ["Der Vertrag trat noch 1970 in Kraft.", "falsch", "1972 trat der Vertrag in Kraft"],
                ["Brandt bekam den Friedensnobelpreis ein Jahr nach dem Kniefall.", "richtig"],
                ["Brandt hat am Abend mit seiner Frau telefoniert.", "steht nicht im Text"],
                ["In der Umfrage fanden die meisten die Geste richtig.", "falsch", "fanden 41 Prozent die Geste richtig, 48 Prozent fanden sie übertrieben"],
                ["An den Text des Vertrags erinnern sich heute viele.", "falsch", "An den Text des Vertrags erinnert sich heute kaum jemand"],
            ],
            "hunt": {"label": "Tocá el sustantivo de cada pareja sustantivo + verbo (el que pone el significado: Kritik üben → Kritik)",
                     "targets": ["gang", "bescheid", "entscheidung", "ausdruck", "frage", "kritik", "sprache", "kraft", "rolle"]},
        },
    ],
    33: [
        {
            "emoji": "🗿",
            "title": "Trauernde Eltern",
            "tema": "historia",
            "grammar": "los participios como adjetivo (der gefallene Sohn, eine kniende Mutter)",
            "text": """
Im August 1914 will Peter Kollwitz unbedingt in den Krieg. Er ist achtzehn und braucht die Erlaubnis seiner Eltern. Der Vater sagt zuerst Nein. Aber die Mutter, die berühmte Künstlerin Käthe Kollwitz, hilft dem Sohn, bis der Vater Ja sagt. Im Oktober stirbt Peter in Belgien.

Schon im Dezember beginnt Kollwitz, an einem Denkmal für den gefallenen Sohn zu arbeiten. Sie plant drei Figuren: einen liegenden Soldaten und seine Eltern. Aber die Arbeit gelingt ihr lange nicht. Am Ende hat sie achtzehn Jahre gebraucht, so viele Jahre, wie Peter gelebt hat.

1932 wird das Werk auf einem Friedhof in Belgien aufgestellt. Der tote Sohn fehlt. Man sieht nur noch einen knienden Vater und, ein Stück daneben, eine kniende Mutter. Er blickt mit geschlossenen Lippen nach unten. Sie hält mit beiden Händen ihren Mantel fest. Es sind die Gesichter von Karl und Käthe Kollwitz. Zwischen den schweigenden Eltern ist ein leerer Platz.

Hier gibt es keine kämpfenden Helden und keine triumphierenden Generäle. Einer Zeitung der Nazis gefiel das nicht: Eine deutsche Mutter sieht zum Glück anders aus, schrieb sie.

1942, in einem neuen Krieg, starb auch Käthes Enkel als Soldat. Er hieß Peter, wie der verlorene Sohn. Heute stehen die trauernden Eltern in Vladslo, vor den Gräbern von mehr als 25 000 Soldaten. Eins davon ist das Grab ihres Kindes.
""",
            "gloss": {
                "krieg": "guerra", "erlaubnis": "permiso", "denkmal": "monumento", "gefallenen": "caído (en la guerra)",
                "figuren": "figuras", "stirbt": "muere", "soldaten": "soldado, soldados", "soldat": "soldado", "gelingt": "(gelingt ihr nicht: no le sale)", "werk": "obra", "friedhof": "cementerio",
                "aufgestellt": "colocado", "knienden": "arrodillado", "kniende": "arrodillada", "blickt": "mira", "lippen": "labios", "geschlossenen": "cerrados",
                "schweigenden": "callados, silenciosos", "kämpfenden": "que combaten", "helden": "héroes", "triumphierenden": "triunfantes", "generäle": "generales",
                "enkel": "nieto", "verlorene": "perdido", "trauernden": "de luto, dolientes", "gräbern": "tumbas", "grab": "tumba", "tote": "muerto", "künstlerin": "artista", "beiden": "ambas", "gesichter": "caras",
                "nazis": "nazis", "hieß": "se llamaba", "daneben": "al lado", "liegenden": "tendido, acostado",
            },
            "questions": [
                ["¿Qué papel tuvo la madre en 1914?", ["dejó que decidiera el padre", "apoyó al padre frente al hijo", "apoyó al hijo frente al padre"], "apoyó al hijo frente al padre"],
                ["¿Qué dijo de la obra un diario nazi?", ["que faltaba la figura del hijo", "que una madre alemana no es así", "que había tardado demasiado"], "que una madre alemana no es así"],
                ["¿Qué había planeado Kollwitz al principio?", ["tres figuras, con el hijo acostado", "una madre sola, sin el padre", "un soldado tendido, sin sus padres"], "tres figuras, con el hijo acostado"],
            ],
            "vf": [
                ["Kollwitz hat achtzehn Jahre für das Denkmal gebraucht.", "richtig"],
                ["Der Zeitung der Nazis gefiel das Werk sehr.", "falsch", "Einer Zeitung der Nazis gefiel das nicht"],
                ["Auch der Enkel von Käthe Kollwitz starb als Soldat.", "richtig"],
                ["Der Vater hat bei der Arbeit am Denkmal geholfen.", "steht nicht im Text"],
                ["Der Platz zwischen den beiden Eltern ist leer.", "richtig"],
            ],
            "hunt": {"label": "Tocá los participios que van delante de un sustantivo, como adjetivos",
                     "targets": ["gefallenen", "liegenden", "knienden", "kniende", "geschlossenen", "schweigenden", "kämpfenden",
                                 "triumphierenden", "verlorene", "trauernden"]},
        },
    ],
    34: [
        {
            "emoji": "🛵",
            "title": "Ein Moped für den Millionsten",
            "tema": "sociología",
            "grammar": "obwohl, trotzdem, deshalb, folglich, weil y so … dass",
            "text": """
Köln-Deutz, 10. September 1964. Aus einem Zug steigen müde Arbeiter aus Portugal und Spanien. Plötzlich hört Armando Rodrigues de Sá, Zimmermann, 38 Jahre alt, seinen Namen. Obwohl er kaum etwas versteht, geht er nach vorne. Dort warten Fotografen, und jemand gibt ihm Blumen und ein Moped: Er ist der millionste Gastarbeiter! Ein schönes Geschenk, obwohl er gar keinen Führerschein hat.

Die deutsche Wirtschaft wuchs damals so schnell, dass überall Arbeiter fehlten. Deshalb hatte die Regierung seit 1955 Verträge mit Italien, Spanien, der Türkei, Portugal und anderen Ländern geschlossen. Schon das Wort sagt, was man wollte: Ein Gast geht wieder nach Hause. Folglich dachte fast niemand an Sprachkurse, Schulen oder Wohnungen für Familien. Etwa vierzehn Millionen Menschen kamen, bis die Regierung 1973 damit aufhörte. Die meisten gingen zurück, trotzdem blieben rund drei Millionen. Aus Gästen wurden Nachbarn.

Und der Mann mit dem Moped? Rodrigues arbeitete in mehreren Firmen und schickte den größten Teil seines Lohns nach Portugal, weil seine Familie dort lebte. Anfang der Siebzigerjahre wurde er krank und blieb in seinem Dorf. Er hatte Krebs. Die Behandlung war so teuer, dass die Familie ihr Geld dafür ausgeben musste. Durch seine Arbeit in Deutschland war er versichert, aber das wusste er wahrscheinlich gar nicht. 1979 starb er mit 53 Jahren.

Das Foto von 1964 ist trotzdem berühmt geblieben, und das Moped steht heute im Museum. Die zweite Hälfte der Geschichte kennen nur wenige, weil sie nicht so gut zu dem schönen Bild passt.
""",
            "gloss": {
                "zimmermann": "carpintero (de obra)", "gastarbeiter": "trabajador invitado (extranjero)", "wirtschaft": "economía", "wuchs": "crecía",
                "regierung": "gobierno", "verträge": "acuerdos (Verträge schließen: firmar acuerdos)", "geschlossen": "firmado", "lohns": "sueldo", "siebzigerjahre": "años setenta",
                "plötzlich": "de repente", "kaum": "casi no, apenas", "überall": "en todas partes", "krebs": "cáncer", "behandlung": "tratamiento", "versichert": "asegurado", "wahrscheinlich": "probablemente", "hälfte": "mitad",
                "geschichte": "historia", "rund": "unos, alrededor de", "millionste": "número un millón", "moped": "ciclomotor", "museum": "museo", "ausgeben": "gastar",
            },
            "questions": [
                ["¿Qué tenía de raro ese regalo para él?", ["no entendía para qué servía", "no tenía registro para manejarlo", "ya tenía otro igual en Portugal"], "no tenía registro para manejarlo"],
                ["¿Qué consecuencia tuvo pensar en «invitados»?", ["nadie pensó en escuelas ni casas", "faltaban obreros por todos lados", "se firmaron acuerdos con más países"], "nadie pensó en escuelas ni casas"],
                ["¿Dónde está hoy el ciclomotor?", ["en su pueblo", "en una fábrica", "en un museo"], "en un museo"],
            ],
            "vf": [
                ["Alle Gastarbeiter gingen zurück in ihre Länder.", "falsch", "Die meisten gingen zurück, trotzdem blieben rund drei Millionen"],
                ["Rodrigues schickte viel Geld nach Portugal.", "richtig"],
                ["Rodrigues hat in Deutschland einen Deutschkurs besucht.", "steht nicht im Text"],
                ["Die Behandlung kostete die Familie viel Geld.", "richtig"],
                ["Ein Fotograf hat Rodrigues später in Portugal besucht.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los conectores de causa, de consecuencia y de «a pesar de» (so … dass no cuenta)",
                     "targets": ["obwohl", "trotzdem", "deshalb", "folglich", "weil"]},
        },
    ],
    35: [
        {
            "emoji": "⚖️",
            "title": "Vier Arten von Schuld",
            "tema": "filosofía",
            "grammar": "el discurso indirecto con Konjunktiv I (er sei, er habe, es gebe) y II de reemplazo",
            "text": """
Heidelberg, Winter 1945/46. Deutschland ist zerstört, und im Hörsaal sitzen Studenten, die gerade noch Soldaten waren. Vorne steht der Philosoph Karl Jaspers. 1937 hatten ihm die Nazis die Stelle genommen, weil seine Frau Gertrud Jüdin war. Im April 1945 sollten beide in ein Lager gebracht werden. Die Amerikaner kamen zwei Wochen früher.

Jetzt spricht Jaspers über ein Thema, das kaum jemand hören will. Viele Deutsche sagen, sie hätten von nichts gewusst. Andere behaupten, das ganze Volk sei kriminell. Jaspers antwortet, beides sei zu einfach. Es gebe nicht nur eine Art von Schuld, sondern vier.

Kriminell schuldig sei nur, wer ein Gesetz gebrochen habe; darüber entscheide ein Gericht. Für die politische Schuld müssten alle Bürger zahlen, denn jeder trage Verantwortung für seinen Staat. Die moralische Schuld finde jeder nur in seinem eigenen Gewissen. Die vierte nennt Jaspers metaphysisch: Wer überlebt habe, während andere ermordet worden seien, könne sich nicht unschuldig fühlen. Auch sich selbst meint er damit: Dass wir leben, sei unsere Schuld.

Ein Volk als Ganzes, sagt Jaspers, könne man nicht moralisch verurteilen; das gehe nur bei einzelnen Menschen. 1946 wurde daraus ein kleines Buch, «Die Schuldfrage». Es fand wenig Interesse, und manche lasen nur, was ihnen gefiel: Es gebe keine kollektive Schuld. Die schwierigen Fragen an das eigene Gewissen lasen sie nicht so gern. Zwei Jahre später ging Jaspers in die Schweiz.
""",
            "gloss": {
                "schuld": "culpa", "art": "tipo, clase", "zerstört": "destruido", "hörsaal": "aula (de la universidad)", "soldaten": "soldados", "jüdin": "judía",
                "lager": "campo (de concentración)", "volk": "pueblo", "kriminell": "criminal, penalmente", "schuldig": "culpable", "gesetz": "ley", "gebrochen": "violado, roto", "gericht": "tribunal",
                "bürger": "ciudadanos", "verantwortung": "responsabilidad", "staat": "Estado", "moralische": "moral",
                "moralisch": "moralmente", "gewissen": "conciencia", "metaphysisch": "metafísica", "ermordet": "asesinados", "unschuldig": "inocente",
                "ganzes": "(als Ganzes: en su conjunto)", "verurteilen": "condenar", "schuldfrage": "la cuestión de la culpa",
                "kollektive": "colectiva", "manche": "algunos", "überlebt": "sobrevivido", "philosoph": "filósofo", "nazis": "nazis", "beide": "los dos",
                "beides": "las dos cosas", "amerikaner": "estadounidenses", "kaum": "casi no, apenas", "politische": "política", "daraus": "de ahí",
                "einzelnen": "individuales, tomados de a uno", "gefiel": "gustaba",
            },
            "questions": [
                ["¿Por qué Jaspers había perdido su puesto en 1937?", ["porque él mismo era judío", "porque se mudó a Suiza", "porque su mujer era judía"], "porque su mujer era judía"],
                ["¿Quién tiene culpa criminal, según Jaspers?", ["todos los ciudadanos", "solo el que violó una ley", "todos los sobrevivientes"], "solo el que violó una ley"],
                ["¿Qué leyeron algunos con gusto en el libro?", ["que no hay culpa colectiva", "que todo el pueblo es criminal", "que cada uno mire su conciencia"], "que no hay culpa colectiva"],
            ],
            "vf": [
                ["Über die kriminelle Schuld entscheidet ein Gericht.", "richtig"],
                ["Jaspers sagt, dass er selbst keine Schuld habe.", "falsch", "Auch sich selbst meint er damit"],
                ["Einige Studenten haben den Hörsaal verlassen.", "steht nicht im Text"],
                ["Jaspers sagt, das ganze Volk sei kriminell.", "falsch", "Andere behaupten, das ganze Volk sei kriminell. Jaspers antwortet, beides sei zu einfach."],
                ["1946 interessierten sich viele für das Buch.", "falsch", "Es fand wenig Interesse"],
            ],
            "hunt": {"label": "Tocá los verbos del discurso indirecto (Konjunktiv I, y Konjunktiv II cuando lo reemplaza)",
                     "targets": ["hätten", "sei", "gebe", "habe", "entscheide", "müssten", "trage", "finde", "seien", "könne", "gehe"]},
        },
    ],
    36: [
        {
            "emoji": "☁️",
            "title": "Die Wolke fragt nicht nach dem Pass",
            "tema": "sociología",
            "grammar": "los atributos de participio extendidos (eine vom Wind getragene Wolke)",
            "text": """
Im Frühling 1986 hat der in Bamberg lehrende Soziologe Ulrich Beck gerade ein Buch fertig geschrieben. Der von ihm gewählte Titel klingt seltsam: «Risikogesellschaft». Dann, am 26. April, explodiert der Reaktor von Tschernobyl. Eine vom Wind getragene Wolke zieht über halb Europa. Der Anfang Mai in Süddeutschland gefallene Regen ist radioaktiv, und viele Eltern fragen sich, ob ihre Kinder noch Milch trinken dürfen.

Beck schreibt noch im Mai ein neues Vorwort. Seine am Schreibtisch entstandene Theorie steht plötzlich jeden Tag in der Zeitung.

Früher, sagt Beck, hat man vor allem über das Geld gestritten: Wer bekommt wie viel? Jetzt streitet man auch über die Gefahren: Wer muss mit ihnen leben? Das Neue ist: Viele von der Industrie produzierte Gefahren kann man weder sehen noch riechen. Ob ein Salat giftig ist, sagt uns kein Auge, sondern nur ein Experte. Und oft sagt der nächste Experte das Gegenteil.

«Not ist hierarchisch, Smog ist demokratisch», schreibt Beck. Das heißt: Arm sind nicht alle, aber die von Autos und Fabriken verschmutzte Luft atmen auch die Reichen.

Stimmt das immer? Die direkt an der Autobahn wohnende Familie atmet schlechtere Luft als der am Waldrand lebende Chef. Auch die Gefahren sind also nicht für alle gleich groß. Trotzdem wird das 1986 erschienene Buch bis heute gelesen. Denn eine Frage bleibt: Wer entscheidet, wie viel Risiko normal ist?
""",
            "gloss": {
                "lehrende": "que enseña (en la universidad)", "soziologe": "sociólogo", "gewählte": "elegido", "titel": "título", "klingt": "suena", "seltsam": "raro",
                "risikogesellschaft": "sociedad del riesgo", "explodiert": "explota", "reaktor": "reactor (de una central nuclear)", "tschernobyl": "Chernóbil (hoy Ucrania)", "getragene": "llevada", "radioaktiv": "radiactiva",
                "vorwort": "prólogo", "entstandene": "surgida, nacida", "plötzlich": "de repente", "gefahren": "peligros", "industrie": "industria",
                "produzierte": "producidos", "riechen": "oler", "giftig": "tóxica", "experte": "experto", "gegenteil": "lo contrario",
                "not": "miseria, necesidad", "hierarchisch": "jerárquica", "smog": "smog", "demokratisch": "democrático", "atmen": "respiran", "atmet": "respira",
                "direkt": "justo", "autobahn": "autopista", "waldrand": "borde del bosque", "erschienene": "publicado",
            },
            "questions": [
                ["¿Qué pasó justo después de que Beck terminara el libro?", ["cambió el título por uno más raro", "explotó el reactor de Chernóbil", "los expertos criticaron su teoría"], "explotó el reactor de Chernóbil"],
                ["¿Qué tienen de nuevo estos riesgos, según Beck?", ["que solo afectan a los pobres", "que solo vienen del extranjero", "que solo los ve un experto"], "que solo los ve un experto"],
                ["Según Beck, ¿por qué se peleaba antes la gente?", ["por los peligros de la industria", "por el reparto de la plata", "por la opinión de los expertos"], "por el reparto de la plata"],
            ],
            "vf": [
                ["Beck schrieb nach Tschernobyl ein neues Vorwort.", "richtig"],
                ["Beck meint, dass man die neuen Gefahren leicht sehen kann.", "falsch", "Viele von der Industrie produzierte Gefahren kann man weder sehen noch riechen"],
                ["Beck hat selbst in der Nähe einer Autobahn gewohnt.", "steht nicht im Text"],
                ["Auch die Reichen müssen verschmutzte Luft atmen.", "richtig"],
                ["Viele Kinder in Süddeutschland wurden 1986 krank.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los participios que van justo delante de su sustantivo (die … wohnende Familie)",
                     "targets": ["lehrende", "gewählte", "getragene", "gefallene", "entstandene", "produzierte", "verschmutzte",
                                 "wohnende", "lebende", "erschienene"]},
        },
    ],
    37: [
        {
            "emoji": "🕵️",
            "title": "Der Junge ohne Geschichte",
            "tema": "historia",
            "grammar": "los modales que suponen (muss, dürfte, könnte, kann nicht) y los que cuentan lo que dicen otros (soll, will)",
            "text": """
Am 26. Mai 1828 steht in Nürnberg ein fremder Junge auf der Straße. Er ist etwa sechzehn, spricht nur wenige Worte und hat einen Brief in der Hand. Bei der Polizei schreibt er einen Namen auf: Kaspar Hauser.

Bald redet halb Europa über ihn. Kaspar will sein ganzes Leben allein in einem dunklen Raum verbracht haben, nur mit Wasser und Brot. Neugierige kommen, um ihn zu sehen, und ein Gerücht macht ihn berühmt: Er soll der Prinz von Baden sein. Gleich nach der Geburt soll man ihn gegen ein sterbendes Kind getauscht haben.

1829 findet man ihn mit einer Wunde am Kopf. Ein maskierter Mann soll ihn verletzt haben. Im Dezember 1833 kommt er in Ansbach mit einer Stichwunde nach Hause. Ein Unbekannter mit Bart soll es gewesen sein. Drei Tage später ist Kaspar tot. Der König bietet viel Geld für den Täter, aber niemand wird gefunden.

War es Mord? Es könnte ein politisches Verbrechen gewesen sein, meinten seine Freunde. Heute sehen es viele Forscher anders: Kaspar dürfte sich selbst verletzt haben, weil sich immer weniger Leute für ihn interessierten. Vielleicht wollte er gar nicht sterben.

2024 haben Wissenschaftler in Innsbruck Haare von ihm untersucht. Das Ergebnis: Er kann nicht der Prinz von Baden gewesen sein. Woher er wirklich kam, bleibt ein Geheimnis. Sicher ist nur eins: Die Leute müssen dieses Rätsel geliebt haben. Ein armer Junge war ihnen nicht genug. Sie wollten einen Prinzen.
""",
            "gloss": {
                "fremder": "desconocido", "worte": "palabras", "polizei": "policía", "verbracht": "pasado (tiempo)", "neugierige": "curiosos", "prinz": "príncipe", "prinzen": "príncipe",
                "sterbendes": "moribundo", "geburt": "nacimiento", "getauscht": "cambiado, intercambiado", "wunde": "herida", "maskierter": "enmascarado", "verletzt": "herido",
                "stichwunde": "herida de arma blanca", "unbekannter": "desconocido", "bart": "barba", "tot": "muerto", "könig": "rey", "bietet": "ofrece",
                "mord": "asesinato", "verbrechen": "crimen", "forscher": "investigadores", "wissenschaftler": "científicos", "untersucht": "analizado",
                "ergebnis": "resultado", "politisches": "político", "haare": "pelos, cabellos",
            },
            "questions": [
                ["¿Qué contaba Kaspar de su vida?", ["que era el príncipe de Baden", "que siempre vivió encerrado", "que lo cambiaron al nacer"], "que siempre vivió encerrado"],
                ["¿Qué tenía Kaspar cuando apareció en Núremberg?", ["una carta en la mano", "una herida en la cabeza", "la ropa de un príncipe"], "una carta en la mano"],
                ["¿Qué se contó de la herida de 1833?", ["que fue un hombre con máscara", "que se cayó en la calle", "que fue un desconocido de barba"], "que fue un desconocido de barba"],
            ],
            "vf": [
                ["Man hat den Täter von 1833 gefunden.", "falsch", "Der König bietet viel Geld für den Täter, aber niemand wird gefunden"],
                ["Kaspar starb drei Tage nach der Stichwunde.", "richtig"],
                ["1833 bot der König Geld für den Täter.", "richtig"],
                ["2024 hat man einen Brief von Kaspar untersucht.", "falsch", "2024 haben Wissenschaftler in Innsbruck Haare von ihm untersucht"],
                ["Kaspar lernte in Nürnberg einen Beruf.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá los modales de rumor o suposición (no wollte / wollten: esos quieren algo de verdad)",
                     "targets": ["will", "soll", "könnte", "dürfte", "kann", "müssen"]},
        },
    ],
    38: [
        {
            "emoji": "❄️",
            "title": "Die Lösung im Schnee",
            "tema": "historia",
            "grammar": "el estilo nominal (nach der Flucht, die Lösung des Problems, trotz ihrer Leistung)",
            "text": """
Im Juli 1938 verließ die Physikerin Lise Meitner heimlich Berlin. Mehr als dreißig Jahre hatte sie dort gelebt, und lange hatte sie mit dem Chemiker Otto Hahn geforscht. Aber sie kam aus einer jüdischen Familie, und seit dem Anschluss Österreichs schützte ihr österreichischer Pass sie nicht mehr. Nach der Flucht über Holland lebte sie in Stockholm, fast ohne Geld und ohne ein gutes Labor.

Die Verbindung zu Hahn blieb, per Post. Kurz vor Weihnachten kam ein Brief von ihm: Bei einer Untersuchung von Uran war Barium entstanden, ein viel leichteres Element. Für dieses Ergebnis hatte er keine Erklärung.

Meitner war gerade mit ihrem Neffen, dem Physiker Otto Frisch, in dem Dorf Kungälv. Während eines Spaziergangs im Schnee fanden die beiden die Lösung des Problems. Der Kern des Urans hatte sich geteilt, wie ein großer Tropfen Wasser. Auf einem Stück Papier machte Meitner die Berechnung der Energie: Sie war riesig. Im Februar 1939 folgte die Veröffentlichung in der Zeitschrift «Nature». Frisch gab dem Prozess auch einen englischen Namen: «fission», auf Deutsch Kernspaltung.

Und dann? Den Chemie-Nobelpreis für das Jahr 1944 bekam Otto Hahn allein. Trotz ihrer Leistung bekam Meitner ihn nie, obwohl man sie fast fünfzig Mal vorschlug. Die Einladung zum Bau der Atombombe lehnte sie 1943 ab. Nach der Zerstörung von Hiroshima nannten Journalisten sie trotzdem «Mutter der Atombombe». Das war das Letzte, was sie sein wollte.
""",
            "gloss": {
                "verließ": "dejó, abandonó", "physikerin": "física (científica)", "heimlich": "en secreto", "chemiker": "químico", "jüdischen": "judía",
                "anschluss": "anexión (de Austria, 1938)", "schützte": "protegía", "flucht": "huida", "uran": "uranio", "urans": "uranio", "barium": "bario", "entstanden": "surgido",
                "element": "elemento", "neffen": "sobrino", "physiker": "físico", "kern": "núcleo", "geteilt": "dividido", "tropfen": "gota", "berechnung": "cálculo", "riesig": "enorme",
                "veröffentlichung": "publicación", "fission": "fisión (en inglés)", "kernspaltung": "fisión nuclear", "chemie-nobelpreis": "premio Nobel de Química",
                "leistung": "logro", "atombombe": "bomba atómica", "lehnte": "(lehnte … ab: rechazó)", "zerstörung": "destrucción", "verbindung": "contacto",
                "weihnachten": "Navidad", "österreichischer": "austríaco", "leichteres": "más liviano", "beiden": "dos", "prozess": "proceso", "nannten": "llamaron",
                "journalisten": "periodistas", "vorschlug": "propuso", "geforscht": "investigado", "erklärung": "explicación",
            },
            "questions": [
                ["¿Cómo siguió trabajando con Hahn?", ["por teléfono", "en persona", "por carta"], "por carta"],
                ["¿Con qué comparan el núcleo de uranio?", ["con una gota de agua", "con una bola de nieve", "con un trozo de papel"], "con una gota de agua"],
                ["¿Qué hizo Meitner en 1943?", ["ayudó a construir la bomba", "rechazó trabajar en la bomba", "recibió el Nobel de Química"], "rechazó trabajar en la bomba"],
            ],
            "vf": [
                ["In Stockholm hatte Meitner Geld und ein gutes Labor.", "falsch", "fast ohne Geld und ohne ein gutes Labor"],
                ["Der Name «fission» kommt von Otto Frisch.", "richtig"],
                ["Hahn hat Meitner nach dem Krieg in Stockholm besucht.", "steht nicht im Text"],
                ["Meitner wurde oft für den Nobelpreis vorgeschlagen.", "richtig"],
                ["Meitner und ihr Neffe fanden die Lösung draußen im Schnee.", "richtig"],
            ],
            "hunt": {"label": "Tocá los sustantivos en -ung: cada uno esconde un verbo (die Lösung ← lösen)",
                     "targets": ["verbindung", "untersuchung", "erklärung", "lösung", "berechnung", "veröffentlichung", "kernspaltung",
                                 "leistung", "einladung", "zerstörung"]},
        },
    ],
    39: [
        {
            "emoji": "🏛️",
            "title": "Einsamkeit und Freiheit",
            "tema": "filosofía",
            "grammar": "la formación de palabras (-heit, -keit, -schaft, -bar, -los)",
            "text": """
1806 verliert Preußen gegen Napoleon, den Kaiser der Franzosen. Er schließt auch die Universität in Halle. Das Land ist besiegt, arm und fast hoffnungslos. Was macht ein Staat in dieser Lage? Preußen beginnt etwas, das kaum machbar scheint: Es gründet eine neue Universität, in Berlin.

Die Verantwortung bekommt 1809 Wilhelm von Humboldt. Er ist kein Professor. Als Kind ging er nie in eine öffentliche Schule, und sein Studium hat er ohne Abschluss beendet. Er ist Diplomat und liebt alte Sprachen. Nach nur sechzehn Monaten gibt er das Amt wieder ab, aber in dieser kurzen Zeit verändert er die Idee der Universität.

In einem kurzen Text erklärt er, was dort herrschen soll: «Einsamkeit und Freiheit». Einsamkeit, weil niemand für einen anderen denken kann. Freiheit, weil der Staat sich möglichst wenig einmischen soll. Für Humboldt ist die Wissenschaft kein fertiges Paket, sondern ein Problem, das nie ganz lösbar ist. Deshalb ist der Professor nicht für die Studenten da: Beide sind für die Wissenschaft da.

Im Oktober 1810 fängt der Unterricht an, mit nur 256 Studenten. Aber die Freiheit war nicht für alle erreichbar: Frauen durften in Preußen erst fast hundert Jahre später offiziell studieren.

Und heute? Die Hörsäle sind voll, und jedes Semester bringt neue Prüfungen. Kritiker sagen, dass von Humboldts Freiheit wenig übrig ist. Die Einsamkeit aber kennt jeder, der schon einmal nachts allein vor einer leeren Seite gesessen hat.
""",
            "gloss": {
                "preußen": "Prusia (un Estado alemán, con capital en Berlín)", "verliert": "pierde", "franzosen": "franceses", "kaiser": "emperador", "schließt": "cierra", "besiegt": "derrotado", "staat": "Estado", "lage": "situación",
                "verantwortung": "responsabilidad", "öffentliche": "pública", "beendet": "terminado", "diplomat": "diplomático", "amt": "cargo",
                "verändert": "cambia", "herrschen": "reinar", "einsamkeit": "soledad", "einmischen": "meterse, entrometerse", "möglichst": "lo más … posible (möglichst wenig: lo menos posible)", "lösbar": "que se puede resolver",
                "beide": "ambos", "offiziell": "oficialmente", "semester": "semestre", "kritiker": "críticos", "übrig": "de sobra (übrig sein: quedar)", "scheint": "parece", "fertiges": "terminado, listo", "hoffnungslos": "sin esperanza",
            },
            "questions": [
                ["¿En qué situación funda Prusia la nueva universidad?", ["después de ganar una guerra", "después de un siglo de paz", "después de perder una guerra"], "después de perder una guerra"],
                ["¿Qué tiene de curioso Humboldt para ese cargo?", ["no había terminado sus estudios", "no le interesaban los idiomas viejos", "había sido profesor en Halle"], "no había terminado sus estudios"],
                ["¿Por qué hace falta la soledad, según Humboldt?", ["porque la ciudad distrae", "porque nadie piensa por otro", "porque hay pocos profesores"], "porque nadie piensa por otro"],
            ],
            "vf": [
                ["Humboldt hatte das Amt viele Jahre lang.", "falsch", "Nach nur sechzehn Monaten gibt er das Amt wieder ab"],
                ["Am Anfang gab es in Berlin nur 256 Studenten.", "richtig"],
                ["Humboldt war Professor in Halle.", "falsch", "Er ist kein Professor"],
                ["Napoleon besuchte später die neue Universität in Berlin.", "steht nicht im Text"],
                ["Humboldt schrieb seine Texte immer nachts.", "steht nicht im Text"],
            ],
            "hunt": {"label": "Tocá las palabras formadas con -heit, -keit, -schaft, -bar y -los",
                     "targets": ["hoffnungslos", "machbar", "einsamkeit", "freiheit", "wissenschaft", "lösbar", "erreichbar"]},
        },
    ],
}
