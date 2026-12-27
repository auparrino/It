# -*- coding: utf-8 -*-
"""La segunda lectura de cada semana de la tercera temporada del alemán (27 a
39): la vida de todos los días.  Ver lecturas_t1b.py y build_lecturas.py.
Los hechos de la 33 (Dortmund 2011, Düsseldorf 1986), la 38 (el conteo de
pájaros del NABU) y la 39 (la ley de 63 letras) están verificados.
"""
from lecturas_t1b import _l, R, F, N

NOMBRES = """
Hermann Clara Olga Kaya Tom Lena Martín Buenos Aires Jonas Köln Carla Bremen Berger
Yilmaz Nowak Weber Dortmund Düsseldorf Martin Kippenberger Joseph Beuys Felix Ana
Lindensee Hartmann Elsa Dresden Paul Marie Diego Krause Leipzig Sofía Mecklenburg Vorpommern
Deutschland Deutsche Deutschen Deutsch Hamburg
"""

LECTURAS = {
    27: [_l("🥣", "Hermann wird gefüttert", "la voz pasiva (wird gefüttert, werden verteilt, wurde gegeben) y lassen", """
Clara hat ein Glas mit grauem Teig bekommen, dazu einen Brief. «Ich bin Hermann», steht darin. «Ich lebe! Ich darf nicht in den Kühlschrank gestellt werden. Bitte lass mich atmen!»

Hermann ist ein Teig, der von Freund zu Freund weitergegeben wird. Zehn Tage lang wird er gepflegt wie ein Haustier. Am ersten Tag lässt man ihn in Ruhe. Dann wird er jeden Tag einmal gerührt. Am fünften Tag wird er gefüttert: mit Mehl, Zucker und Milch. Danach wird wieder gerührt, und am zehnten Tag ist Hermann so groß, dass er geteilt werden muss.

Er wird in vier Teile geteilt. Aus einem Teil wird ein Kuchen gebacken. Die anderen drei werden verschenkt, mit einem Brief.

Clara findet die Idee wunderbar. Ein Hermann wird Olga gebracht, einer Herrn Kaya und einer Tom. Zehn Tage später hat jeder von ihnen wieder drei Gläser. Bald wird im ganzen Haus gebacken. Im Treppenhaus riecht es nach Kuchen, und niemand isst mehr zu Abend.

Nach sechs Wochen steht wieder ein Glas vor Claras Tür. Und noch eins. Und noch eins.

An der Haustür hängt jetzt ein Zettel, der von allen unterschrieben wurde: «In diesem Haus werden keine Teige mehr angenommen.»
""", {"wieder": "otra vez", "teig": "masa", "teige": "masas", "grauem": "gris", "atmen": "respirar", "haustier": "mascota", "ruhe": "paz (in Ruhe lassen: dejar tranquilo)", "gerührt": "revuelto", "gefüttert": "alimentado", "mehl": "harina", "zucker": "azúcar", "geteilt": "dividido", "teile": "partes", "teil": "parte", "verschenkt": "regaladas", "riecht": "huele", "treppenhaus": "escalera del edificio", "gepflegt": "cuidado", "wunderbar": "maravillosa", "weitergegeben": "pasado (de mano en mano)", "dazu": "además", "gebacken": "horneado", "angenommen": "aceptadas", "haustür": "puerta de entrada", "ganzen": "todo", "eins": "uno", "ersten": "primer", "fünften": "quinto", "zehnten": "décimo", "claras": "de Clara", "bald": "pronto", "danach": "después", "herrn": "al señor", "einmal": "una vez", "unterschrieben": "firmado", "jeder": "cada uno"},
      [["¿Qué hay que hacer con Hermann el quinto día?", "darle de comer", "ponerlo en la heladera", "regalarlo"],
       ["¿Por qué se llena la casa de masa?", "porque cada uno la reparte entre tres más", "porque Clara cocina para todos", "porque la venden en la escalera"],
       ["¿Qué deciden los vecinos al final?", "no recibir más masas", "abrir una panadería juntos", "echar a Clara del edificio"]],
      [["Hermann muss im Kühlschrank stehen.", F, "Ich darf nicht in den Kühlschrank gestellt werden."], ["Aus einem Teil wird ein Kuchen gebacken.", R], ["Der erste Hermann kam aus Hamburg.", N], ["Olga hat einen Hermann bekommen.", R], ["Herr Kaya mag keinen Kuchen.", N]],
      ["Tocá los participios de la pasiva (lo que le hacen a la masa o al papel)", "gestellt weitergegeben gepflegt gerührt gefüttert geteilt gebacken verschenkt gebracht unterschrieben angenommen"])],
    28: [_l("🕖", "Punkt sieben", "el Plusquamperfekt (hatte gelernt, war gekommen) y nachdem, bevor, sobald, während", """
Nachdem Martín drei Jahre in Deutschland gelebt hatte, war er stolz auf eine Sache: Er kam nie mehr zu spät. Früher war er immer eine Stunde nach der Zeit gekommen, wie zu Hause in Buenos Aires. Einmal hatte Jonas die Suppe schon weggestellt, bevor Martín klingelte.

Also machte er dieses Mal alles richtig. Jonas hatte ihn für Samstag um sieben eingeladen. Bevor Martín losging, kaufte er Blumen. Er hatte gelesen, dass man sie ohne Papier übergibt. Während er im Bus saß, übte er: «Vielen Dank für die Einladung!»

Um zehn vor sieben stand er vor dem Haus. Er wartete, bis die Uhr sieben zeigte. Punkt sieben klingelte er.

Lange passierte nichts. Sobald die Tür aufging, wusste Martín, dass etwas nicht stimmte. Jonas trug einen alten Bademantel. Er hatte nasse Haare und eine Scheibe Brot in der Hand.

«Martín! Wie schön! Aber …»

«Bin ich zu spät?»

«Nein», sagte Jonas. «Du bist eine Woche zu früh.»

Nachdem sie beide lange gelacht hatten, holte Jonas noch einen Teller. Es gab Brot mit Käse, und die Blumen stellten sie in ein Bierglas. Es wurde der beste Abend des Jahres.

Am nächsten Samstag war Martín wieder um Punkt sieben da. Jonas trug einen Anzug und hatte drei Stunden gekocht. Es war sehr elegant und ein bisschen langweilig.
""", {"wieder": "otra vez", "sache": "cosa", "weggestellt": "guardado", "klingelte": "tocaba el timbre", "losging": "salir", "übergibt": "entrega", "übte": "practicaba", "punkt": "(Punkt sieben: siete en punto)", "aufging": "se abrió", "stimmte": "(etwas stimmte nicht: algo andaba mal)", "bademantel": "bata", "nasse": "mojado", "scheibe": "rebanada", "gelacht": "reído", "teller": "plato", "bierglas": "vaso de cerveza", "elegant": "elegante", "trug": "llevaba puesto", "nie": "(nie mehr: nunca más)", "also": "así que", "mal": "vez", "richtig": "bien", "beide": "los dos", "holte": "fue a buscar", "nächsten": "siguiente", "wusste": "supo", "haare": "pelo", "vielen": "(vielen Dank: muchas gracias)", "stolz": "orgulloso", "einmal": "una vez", "zeigte": "marcó", "anzug": "traje", "passierte": "pasó"},
      [["¿Qué le había pasado antes a Martín con Jonas?", "llegó cuando ya habían guardado la sopa", "llegó sin flores y sin avisar", "llegó a la casa equivocada"],
       ["¿Cuál fue el error esta vez?", "fue el sábado anterior", "tocó el timbre de otro piso", "llegó una hora tarde"],
       ["¿Cuál de las dos noches prefirió Martín?", "la del pan con queso", "la de la cena preparada", "le dieron igual las dos"]],
      [["Martín lebt seit drei Jahren in Deutschland.", R], ["Jonas hatte drei Freunde eingeladen.", N], ["Martín klingelte um zehn vor sieben.", F, "Er wartete, bis die Uhr sieben zeigte."], ["Am zweiten Samstag trug Jonas einen Anzug.", R], ["Die Blumen waren rot.", N]],
      ["Tocá los conectores de tiempo", "nachdem bevor während bis sobald"])],
    29: [_l("🚗", "Ein Auto für vier", "entweder … oder, weder … noch, sowohl … als auch, zwar … aber, je … desto", """
Vier Nachbarn in Köln, vier Autos, und jeden Abend dieselbe Frage: Wo ist ein Parkplatz frei? Entweder fuhr man zwanzig Minuten im Kreis, oder man parkte falsch.

Eines Tages rechnete Frau Yilmaz nach. Ihr Auto stand 23 von 24 Stunden am Tag. Es kostete sowohl Steuern als auch Versicherung, und es wurde zwar älter, aber nicht benutzt. Den Nachbarn ging es genauso.

«Wir brauchen nicht vier Autos», sagte sie. «Wir brauchen eins und einen Kalender.»

Am Anfang war es schwierig. Herr Nowak ließ weder Benzin im Tank noch das Radio in Ruhe. Tom vergaß nicht nur seinen Schal im Auto, sondern auch einmal eine Pizza. Und an Weihnachten wollten natürlich alle fahren.

Dann machten sie drei Regeln. Erstens: Wer fährt, tankt. Zweitens: Je früher man das Auto reserviert, desto sicherer bekommt man es. Drittens: Man isst entweder vorher oder nachher, aber nicht im Auto.

Inzwischen funktioniert es seit zwei Jahren. Je länger sie teilen, desto weniger fahren sie. Zum Supermarkt geht niemand mehr allein: Entweder nimmt einer die Listen von allen mit, oder sie fahren zu viert und trinken danach Kaffee.

Das Auto ist zwar weder neu noch schön, aber es hat einen Namen. Es heißt «Uns».
""", {"falsch": "mal", "parkplatz": "lugar para estacionar", "kreis": "(im Kreis fahren: dar vueltas)", "rechnete": "(rechnete nach: sacó la cuenta)", "nach": "(rechnete nach: sacó la cuenta)", "versicherung": "seguro", "benzin": "nafta", "tank": "tanque", "radio": "radio", "ruhe": "paz (in Ruhe lassen: no tocar)", "natürlich": "por supuesto", "regeln": "reglas", "erstens": "primero", "zweitens": "segundo", "drittens": "tercero", "tankt": "carga nafta", "reserviert": "reserva", "sicherer": "más seguro", "vorher": "antes", "nachher": "después", "funktioniert": "funciona", "teilen": "comparten", "listen": "listas", "viert": "(zu viert: los cuatro juntos)", "dieselbe": "la misma", "eines": "(eines Tages: un día)", "kalender": "calendario", "benutzt": "usado", "genauso": "igual", "ließ": "dejaba", "parkte": "estacionaba", "frei": "libre", "inzwischen": "ya", "vergaß": "se olvidaba", "eins": "uno", "weihnachten": "Navidad", "schwierig": "difícil", "allein": "solo", "namen": "nombre", "minuten": "minutos", "uns": "nosotros, nuestro", "steuern": "impuestos"},
      [["¿Qué descubre Frau Yilmaz?", "que su auto casi no se usa", "que su auto gasta mucha nafta", "que su auto está mal estacionado"],
       ["¿Qué hacía mal Herr Nowak?", "dejaba el auto sin nafta", "comía adentro del auto", "no avisaba que lo usaba"],
       ["¿Qué pasa cuanto más tiempo comparten?", "usan menos el auto", "pelean más por el auto", "quieren comprar otro"]],
      [["Tom hat einmal eine Pizza im Auto vergessen.", R], ["Das Auto ist ganz neu.", F, "Das Auto ist zwar weder neu noch schön"], ["Frau Yilmaz arbeitet in Bremen.", N], ["Wer fährt, muss tanken.", R], ["Das Auto hat 5000 Euro gekostet.", N]],
      ["Tocá estas palabras de pareja: entweder, oder, weder, noch, sowohl, zwar, je, desto", "entweder oder weder noch sowohl zwar je desto"])],
    30: [_l("📧", "An alle", "el pasado imaginado: hätte ich doch …, wenn ich … hätte, wäre …; als ob", """
Um 10:14 Uhr drückte Carla auf «Senden». Um 10:15 Uhr wünschte sie, sie wäre nie geboren worden.

Die Mail war für ihre Kollegin Lena gewesen. «Der neue Plan vom Chef ist schrecklich», stand darin. «Hätte er doch vorher jemanden gefragt!» Aber oben, neben «An», stand nicht «Lena». Dort stand «Alle». Hundertzwölf Personen.

Hätte sie nur einmal hingesehen! Wenn sie nicht so müde gewesen wäre, hätte sie es bemerkt. Wenn sie Kaffee getrunken hätte, wäre das nicht passiert. Und wenn sie zu Lena gegangen wäre, statt zu schreiben, hätte niemand etwas gehört.

Im Büro war es still. Alle sahen auf ihre Bildschirme, als ob sie nichts gelesen hätten. Herr Berger lächelte, als wäre heute sein Geburtstag.

Um elf kam eine Antwort vom Chef. Auch an alle. Carla konnte sie fast nicht öffnen.

«Liebe Carla, du hast recht. Ich hätte euch fragen sollen. Wenn mir das früher jemand gesagt hätte, hätten wir eine Menge Zeit gespart. Heute um drei sprechen wir gemeinsam über den Plan. Es gibt Kuchen.»

Um drei saßen alle zusammen. Es wurde ein besserer Plan.

«Du warst sehr mutig», sagte ein junger Kollege danach.

Carla dachte kurz nach. Sie hätte ihm die Wahrheit sagen können.

«Danke», sagte sie.
""", {"worden": "(geboren worden: nacida)", "drückte": "apretó", "senden": "enviar", "wünschte": "deseó", "geboren": "(geboren worden: nacida)", "schrecklich": "espantoso", "darin": "ahí", "jemanden": "a alguien", "personen": "personas", "hingesehen": "mirado", "bemerkt": "notado", "bildschirme": "pantallas", "lächelte": "sonreía", "fast": "casi", "menge": "(eine Menge: un montón de)", "gespart": "ahorrado", "gemeinsam": "juntos", "mutig": "valiente", "wahrheit": "verdad", "nach": "(dachte nach: pensó)", "vorher": "antes", "oben": "arriba", "still": "en silencio", "hundertzwölf": "ciento doce", "statt": "en vez de", "zusammen": "juntos", "nie": "nunca", "passiert": "pasado", "plan": "plan", "recht": "(du hast recht: tenés razón)", "neben": "al lado de"},
      [["¿Cuál fue el error de Carla?", "le mandó el mail a toda la empresa", "le mandó el mail a otra Lena", "se olvidó de adjuntar el plan"],
       ["¿Cómo reacciona el jefe?", "le da la razón delante de todos", "la llama a su oficina a las tres", "hace de cuenta que no lo leyó"],
       ["¿Qué se guarda Carla al final?", "que fue sin querer", "que el plan era de ella", "que Lena no la ayudó"]],
      [["Die Mail war für Herrn Berger.", F, "Die Mail war für ihre Kollegin Lena gewesen."], ["Der Chef findet, dass Carla recht hat.", R], ["Carla hatte an diesem Morgen drei Kaffee getrunken.", F, "Wenn sie Kaffee getrunken hätte, wäre das nicht passiert."], ["Der junge Kollege heißt Paul.", N], ["Um drei gab es Kuchen.", R]],
      ["Tocá los verbos que imaginan lo que no pasó", "hätte wäre hätten"])],
    31: [_l("🛗", "Dieser Aufzug wird bald repariert", "la pasiva con modal (muss repariert werden) y en el pasado (ist repariert worden)", """
Montag, erste Woche. Am Aufzug hängt ein Schild: «Dieser Aufzug ist kaputt. Er wird bald repariert.»

Freitag, erste Woche. Jemand hat mit Bleistift darunter geschrieben: «Was heißt ‹bald›?»

Zweite Woche. Ein neues Schild: «Ein Ersatzteil muss bestellt werden. Der Aufzug kann leider nicht benutzt werden. Die Hausverwaltung.»

Dritte Woche. Daneben klebt ein Zettel: «Ich bin 81 und wohne im fünften Stock. Können meine Einkäufe bitte auch repariert werden? Elsa Hartmann.»

Dritte Woche, einen Tag später. Eine Liste, mit Kugelschreiber geschrieben: «Montag: Tom. Dienstag: Familie Kaya. Mittwoch: Clara. Donnerstag: Felix. Wer noch? Die Taschen von Frau Hartmann müssen vor zwölf Uhr nach oben gebracht werden.»

Fünfte Woche. «Das Ersatzteil ist geliefert worden, aber es war das falsche.»

Darunter, in drei verschiedenen Schriften: «Natürlich.» «Natürlich.» «Wer möchte Kuchen? 5. Stock, Sonntag, 15 Uhr. E. H.»

Achte Woche. «Der Aufzug ist repariert worden und kann wieder benutzt werden. Wir danken für Ihre Geduld.»

Neunte Woche. Alle fahren wieder mit dem Aufzug. Niemand trifft sich mehr auf der Treppe.

Zehnte Woche. Ein kleiner Zettel, eine ruhige Handschrift: «Der Aufzug funktioniert leider sehr gut. Die Liste wird trotzdem nicht abgehängt. Kuchen gibt es weiter jeden Sonntag. Bitte zu Fuß kommen! E. H.»
""", {"schild": "cartel", "geliefert": "entregado", "bleistift": "lápiz", "darunter": "abajo", "hausverwaltung": "administración del edificio", "daneben": "al lado", "klebt": "está pegado", "einkäufe": "compras", "kugelschreiber": "birome", "verschiedenen": "distintas", "schriften": "letras (de distintas personas)", "natürlich": "por supuesto", "geduld": "paciencia", "handschrift": "letra", "funktioniert": "funciona", "abgehängt": "descolgada", "weiter": "todavía, como siempre", "benutzt": "usado", "bestellt": "pedido", "treppe": "escalera", "liste": "lista", "e": "E.", "h": "H.", "erste": "primera", "zweite": "segunda", "dritte": "tercera", "fünfte": "quinta", "fünften": "quinto", "achte": "octava", "neunte": "novena", "zehnte": "décima", "stock": "piso", "bald": "pronto", "oben": "arriba", "falsche": "equivocado", "wieder": "de nuevo", "elsa": "Elsa", "trifft": "(trifft sich: se encuentra)", "später": "después"},
      [["¿Qué problema tiene Frau Hartmann?", "no puede subir las compras", "no puede pagar el arreglo", "no puede leer los carteles"],
       ["¿Qué pasó en la quinta semana?", "llegó una pieza equivocada", "el ascensor volvió a andar", "se cayó la lista"],
       ["¿Por qué escribe «leider», «por desgracia», si el ascensor anda bien?", "porque ya no se cruza con los vecinos", "porque le da miedo usarlo", "porque hace demasiado ruido"]],
      [["Tom hilft am Montag.", R], ["Der Aufzug ist nach einer Woche repariert worden.", F, "Achte Woche. «Der Aufzug ist repariert worden"], ["Die Reparatur hat 4000 Euro gekostet.", N], ["Frau Hartmann wohnt im fünften Stock.", R], ["Clara wohnt im dritten Stock.", N]],
      ["Tocá las formas de werden (la acción que alguien hace)", "wird werden worden"])],
    32: [_l("🪑", "Tagesordnungspunkt 4", "las parejas de sustantivo y verbo: eine Entscheidung treffen, zur Sprache bringen, in Frage kommen", """
Einmal im Jahr findet im Haus die große Versammlung statt. Auf der Tagesordnung stehen fünf Punkte. Punkt 1 bis 3 sind nach zwölf Minuten erledigt. Dann kommt Punkt 4: die Bank im Hof.

Olga bringt das Thema zur Sprache. «Ich stelle den Antrag, dass wir im Hof eine Bank aufstellen.»

Herr Nowak nimmt sofort Stellung dazu: «Eine Bank kommt nicht in Frage! Dann sitzen dort Leute.»

«Das ist die Idee», sagt Olga.

Frau Yilmaz stellt eine Frage: «Welche Farbe?» Das war ein Fehler. Eine halbe Stunde lang wird über Farben diskutiert. Tom macht den Vorschlag, die Bank grün zu streichen. Clara übt Kritik an Grün. Ein Herr aus dem zweiten Stock, der noch nie etwas gesagt hat, hält eine Rede über Holz.

Um zehn Uhr abends möchte die Verwalterin endlich zu einem Ergebnis kommen. «Können wir bitte eine Entscheidung treffen?»

«Wir müssen auf die Nachbarn Rücksicht nehmen», sagt Herr Nowak.

«Wir sind die Nachbarn», sagt Olga.

Um halb elf treffen sie eine Vereinbarung: Es gibt eine Bank, aber nur für ein Jahr und ohne Farbe.

Das war vor sechs Jahren. Die Bank steht immer noch da. Im Sommer spielt sie im Leben des Hauses eine wichtige Rolle. Und wer sitzt dort jeden Abend, mit einer Zeitung und einem Bier? Herr Nowak. Er sagt Bescheid, wenn jemand auf seinem Platz sitzt.
""", {"versammlung": "asamblea", "statt": "(findet statt: tiene lugar)", "punkte": "puntos", "punkt": "punto", "minuten": "minutos", "erledigt": "resueltos", "bank": "banco (para sentarse)", "hof": "patio", "thema": "tema", "aufstellen": "poner, colocar", "sofort": "enseguida", "fehler": "error", "farben": "colores", "farbe": "color", "diskutiert": "discutido", "streichen": "pintar", "rede": "(hält eine Rede: da un discurso)", "hält": "(hält eine Rede: da un discurso)", "holz": "madera", "verwalterin": "administradora", "endlich": "por fin", "ergebnis": "resultado", "dazu": "al respecto", "leute": "gente", "halbe": "media", "lang": "durante", "abends": "de la noche", "einmal": "una vez", "nie": "nunca", "zweiten": "segundo", "stock": "piso", "platz": "lugar", "immer": "(immer noch: todavía)", "antrag": "propuesta, solicitud", "kritik": "crítica", "übt": "(übt Kritik: critica)"},
      [["¿Por qué Herr Nowak no quiere el banco?", "porque se va a sentar gente", "porque es demasiado caro", "porque no le gusta el color"],
       ["¿Por qué la pregunta de Frau Yilmaz fue un error?", "porque abrió una discusión larguísima", "porque era sobre otro punto", "porque ofendió a Olga"],
       ["¿Cuál es la ironía del final?", "el que se oponía es el que más lo usa", "nadie se sienta nunca en el banco", "Olga pide ahora que lo saquen"]],
      [["Über die ersten drei Punkte wurde lange diskutiert.", F, "Punkt 1 bis 3 sind nach zwölf Minuten erledigt."], ["Die Bank hat keine Farbe.", R], ["Olga hat die Bank bezahlt.", N], ["Clara findet Grün nicht gut.", R], ["Die Bank hat 300 Euro gekostet.", N]],
      ["Tocá los sustantivos que forman pareja con un verbo", "sprache antrag stellung frage vorschlag kritik rede ergebnis entscheidung rücksicht vereinbarung rolle bescheid"])],
    33: [_l("🧽", "Zu sauber", "los participios delante de la cosa (die putzende Frau, das zerstörte Werk)", """
Im Herbst 2011 stand in einem Dortmunder Museum ein hoher Turm aus Holz. Darunter stand eine Gummiwanne mit einem getrockneten, weißlichen Fleck, als wäre dort Wasser aus der Decke getropft. Das Werk von Martin Kippenberger war 800 000 Euro wert.

Für die Putzfrau war es eine schmutzige Wanne. Also machte sie ihre Arbeit, und sie machte sie gut. Danach standen erschrockene Museumsleute vor einem strahlend sauberen Kunstwerk. Der gemalte Fleck war weg.

Es war nicht das erste Mal. 1986 wurde in der Düsseldorfer Akademie eine Ecke voll Butter weggeputzt. Leider war auch sie Kunst, ein Werk von Joseph Beuys.

Die Zeitungen lachten, und viele Lesende lachten mit. Aber die Geschichte ist nicht nur lustig. Ein Kind kann nicht sehen, ob ein vergessener Eimer in einer Ausstellung Kunst ist oder nicht. Eine putzende Frau auch nicht, wenn es ihr niemand sagt. In Dortmund gab es übrigens eine geltende Regel: Das Putzpersonal sollte Abstand zu den Werken halten. Die Regel war offenbar nicht bei allen angekommen.

Das Werk blieb trotzdem im Museum stehen, mit seiner gereinigten Wanne. Und wer genau hinsieht, stellt sich vielleicht die beste Frage: Wer hat hier eigentlich etwas geschaffen, und wer hat etwas zerstört?
""", {"turm": "torre", "holz": "madera", "darunter": "debajo", "gummiwanne": "batea de goma", "wanne": "batea", "getrockneten": "seca", "weißlichen": "blancuzca", "fleck": "mancha", "getropft": "goteado", "decke": "techo", "wert": "(war … wert: valía)", "putzfrau": "mujer de la limpieza", "putzende": "que limpia", "schmutzige": "sucia", "erschrockene": "espantados", "museumsleute": "gente del museo", "strahlend": "resplandeciente", "sauberen": "limpia", "kunstwerk": "obra de arte", "gemalte": "pintada", "akademie": "academia", "ecke": "rincón", "voll": "lleno de", "butter": "manteca", "weggeputzt": "quitado al limpiar", "lesende": "lectores", "lachten": "se rieron", "lustig": "gracioso", "eimer": "balde", "übrigens": "por cierto", "geltende": "vigente", "regel": "regla", "putzpersonal": "personal de limpieza", "abstand": "distancia", "halten": "mantener", "offenbar": "evidentemente", "gereinigten": "limpiada", "genau": "con atención", "hinsieht": "mira", "geschaffen": "creado", "zerstört": "destruido", "dortmunder": "de Dortmund", "düsseldorfer": "de Düsseldorf", "mal": "vez", "danach": "después", "werken": "obras", "werk": "obra", "kunst": "arte", "museum": "museo", "eigentlich": "en realidad", "vielleicht": "quizás", "vergessener": "olvidado", "hoher": "alta"},
      [["¿Por qué la mujer limpió la batea?", "porque para ella estaba sucia", "porque se lo pidió el museo", "porque se le cayó agua adentro"],
       ["¿Qué había pasado en Düsseldorf en 1986?", "también limpiaron una obra", "también robaron una obra", "también se quemó una obra"],
       ["¿Qué quiere hacer pensar el texto?", "que no siempre se ve qué es arte", "que el arte moderno no vale nada", "que hay que limpiar menos los museos"]],
      [["Das Werk war 800 000 Euro wert.", R], ["Die Putzfrau musste das Werk bezahlen.", N], ["Das Werk von Beuys stand in Dortmund.", F, "1986 wurde in der Düsseldorfer Akademie eine Ecke voll Butter weggeputzt. Leider war auch sie Kunst, ein Werk von Joseph Beuys."], ["Es gab eine Regel für das Putzpersonal.", R], ["Kippenberger ist in Dortmund geboren.", N]],
      ["Tocá los participios que describen una cosa o a alguien", "getrockneten erschrockene strahlend gemalte lesende vergessener putzende geltende gereinigten"])],
    34: [_l("🔋", "Ein Prozent", "obwohl, trotzdem, sodass, so … dass, indem, ohne … zu, statt … zu", """
Um neun Uhr morgens hatte Felix noch ein Prozent Akku. Um 9:04 Uhr war das Handy tot, und das Ladekabel lag in Hamburg.

Zuerst war er so nervös, dass er dreimal in einer Stunde auf den schwarzen Bildschirm sah. Obwohl er seit zehn Jahren in dieser Stadt wohnte, wusste er den Weg zum Zahnarzt nicht. Er fand ihn trotzdem, indem er eine alte Dame fragte. Sie erklärte ihn so genau, dass er auch noch erfuhr, wo es das beste Brot gab und warum ihr Sohn geschieden war.

Im Wartezimmer las er eine Zeitschrift über Pferde, statt Nachrichten zu lesen. Er interessierte sich nicht für Pferde. Trotzdem weiß er jetzt sehr viel über sie.

Mittags hatte er keine Karte im Handy, sodass er bar bezahlen musste. Er zählte die Münzen, ohne sich zu schämen.

Am Nachmittag wartete er im Park auf Ana. Sie kam zwanzig Minuten zu spät. Obwohl er ihr nicht schreiben konnte, blieb er einfach sitzen. Er sah zu, wie ein Hund versuchte, einen viel zu großen Ast nach Hause zu tragen, sodass er die Zeit ganz vergaß.

«Warum hast du nicht geantwortet?», rief Ana. «Ich habe mir solche Sorgen gemacht!»

«Ich war den ganzen Tag da», sagte Felix.

Am Abend hat er ein neues Kabel gekauft. Er hat das Handy geladen und es dabei in ein anderes Zimmer gelegt. Dort liegt es seitdem jeden Sonntag, ohne dass jemand es vermisst. Außer seiner Mutter.
""", {"dabei": "mientras tanto", "akku": "batería", "prozent": "por ciento", "tot": "muerto", "ladekabel": "cargador", "bildschirm": "pantalla", "dame": "señora", "genau": "en detalle", "erfuhr": "se enteró", "geschieden": "divorciado", "wartezimmer": "sala de espera", "zeitschrift": "revista", "pferde": "caballos", "nachrichten": "noticias", "bar": "en efectivo", "zählte": "contó", "münzen": "monedas", "schämen": "tener vergüenza", "zu": "(sah zu: miró; viel zu großen: demasiado grande)", "ast": "rama", "versuchte": "intentaba", "vergaß": "olvidó", "geantwortet": "contestado", "solche": "tanta (preocupación)", "sorgen": "(sich Sorgen machen: preocuparse)", "kabel": "cable", "geladen": "cargado", "vermisst": "extraña", "außer": "salvo", "zuerst": "al principio", "nervös": "nervioso", "dreimal": "tres veces", "mittags": "al mediodía", "rief": "gritó", "morgens": "de la mañana", "minuten": "minutos", "ganz": "del todo", "ganzen": "todo", "einfach": "simplemente", "seitdem": "desde entonces", "zahnarzt": "dentista", "erklärte": "explicó", "wusste": "sabía"},
      [["¿Cómo encontró Felix el camino al dentista?", "se lo preguntó a una señora", "lo buscó en un mapa de papel", "siguió a otro paciente"],
       ["¿Qué hizo mientras esperaba a Ana?", "miró a un perro con una rama", "leyó una revista de caballos", "buscó un teléfono público"],
       ["¿Qué quiere decir su respuesta a Ana?", "que ese día estuvo presente de verdad", "que ella se equivocó de parque", "que él no salió de su casa"]],
      [["Felix hat bar bezahlt.", R], ["Das Ladekabel lag beim Zahnarzt.", F, "das Ladekabel lag in Hamburg"], ["Ana kam pünktlich.", F, "Sie kam zwanzig Minuten zu spät."], ["Der Hund gehörte der alten Dame.", N], ["Am Sonntag liegt das Handy in einem anderen Zimmer.", R]],
      ["Tocá las palabras que unen dos ideas (aunque, igual, de modo que, haciendo, sin, en vez de)", "obwohl trotzdem sodass indem ohne statt"])],
    35: [_l("🐊", "Das Krokodil vom Lindensee", "el Konjunktiv I del diario: er habe gesehen, es sei, man solle", """
Lindensee, 3. August. Ein Badegast hat gestern am Lindensee angeblich ein Krokodil gesehen. Er habe gerade schwimmen wollen, erklärte der 54-Jährige unserer Zeitung, als im Wasser etwas Langes, Grünes aufgetaucht sei. Es habe Augen gehabt. Er sei sofort weggelaufen.

4. August. Zwei weitere Zeugen haben sich gemeldet. Eine Frau sagte, das Tier sei mindestens zwei Meter lang. Ihr Mann meinte, es seien eher drei. Die Polizei teilte mit, man nehme die Sache ernst. Das Baden sei bis auf Weiteres verboten.

6. August. Mehr als tausend Menschen kamen am Sonntag zum See. Der Besitzer des Kiosks erklärte, er habe noch nie so viel Eis verkauft. Ob er Angst habe? Nein, sagte er, das Krokodil könne gern noch bleiben.

8. August. Ein Experte aus dem Zoo erklärte, ein Krokodil könne in diesem See nicht leben. Dafür sei das Wasser zu kalt. Eine Schülerin sagte, das wisse sie auch.

9. August. Taucher haben gestern das Krokodil aus dem Wasser geholt. Es sei 2,40 Meter lang, teilte die Polizei mit, und es bestehe aus Holz. Der alte Baumstamm habe wohl seit dem Winter im See gelegen.

10. August. Wie wir erfahren haben, wird der Baumstamm nicht verbrannt. Der Bürgermeister sagte, er bekomme einen Platz vor dem Rathaus. Der Kioskbesitzer hat ihm schon Augen gemalt.
""", {"tier": "animal", "badegast": "bañista", "angeblich": "supuestamente", "krokodil": "cocodrilo", "jährige": "(der 54-Jährige: el hombre de 54 años)", "aufgetaucht": "aparecido", "weggelaufen": "salido corriendo", "weitere": "más, otros", "zeugen": "testigos", "mindestens": "por lo menos", "eher": "más bien", "ernst": "en serio", "weiteres": "(bis auf Weiteres: hasta nuevo aviso)", "sache": "asunto", "baden": "bañarse", "besitzer": "dueño", "kiosks": "quiosco", "kioskbesitzer": "dueño del quiosco", "experte": "experto", "zoo": "zoológico", "taucher": "buzos", "bestehe": "(bestehe aus: era de)", "holz": "madera", "baumstamm": "tronco", "erfahren": "sabido, enterado", "verbrannt": "quemado", "bürgermeister": "intendente", "rathaus": "municipalidad", "gemalt": "pintado", "see": "lago", "augen": "ojos", "gemeldet": "presentado", "langes": "largo", "grünes": "verde", "sofort": "enseguida", "nie": "nunca", "tausend": "mil", "schülerin": "alumna", "meter": "metros", "wohl": "seguramente", "geholt": "sacado", "platz": "lugar", "dafür": "para eso", "gerade": "justo"},
      [["¿Qué dice el primer testigo?", "que vio algo verde y con ojos", "que el animal lo mordió", "que vio dos cocodrilos"],
       ["¿A quién le convino la noticia?", "al dueño del quiosco", "al experto del zoológico", "a la policía"],
       ["¿Qué era en realidad?", "un tronco viejo", "un animal del zoológico", "un juguete de goma"]],
      [["Das Baden wurde verboten.", R], ["Der Experte hielt das Krokodil für echt.", F, "ein Krokodil könne in diesem See nicht leben"], ["Die Schülerin ist zwölf Jahre alt.", N], ["Der Baumstamm wird verbrannt.", F, "wird der Baumstamm nicht verbrannt"], ["Das «Krokodil» war 2,40 Meter lang.", R]],
      ["Tocá los verbos que cuentan lo que dijo otro (sin asegurarlo)", "habe sei seien nehme könne wisse bestehe bekomme"])],
    36: [_l("✍️", "Das von niemandem gelesene Heft", "el participio con todo adelante (die von der Großmutter geschriebenen Rezepte)", """
Nach dem Tod ihrer Großmutter fand Marie in einer lange nicht geöffneten Schublade ein Heft. Die mit blauer Tinte geschriebenen Seiten sahen wunderschön aus. Lesen konnte sie kein Wort.

Es war nicht Deutsch, dachte sie zuerst. Es war doch Deutsch. Die früher in allen Schulen gelernte Schrift wird seit den vierziger Jahren kaum noch unterrichtet. Für heutige Augen besteht sie aus lauter kleinen Zacken: Ein «e» sieht aus wie ein «n», und ein «n» wie gar nichts.

In einem Altenheim in Dresden fand Marie Hilfe. Einmal pro Woche trifft sich dort eine von Freiwilligen organisierte Gruppe. Die meisten sind über achtzig. Menschen bringen ihnen auf Dachböden gefundene Briefe, in Bibeln notierte Namen und an der Front geschriebene Postkarten.

Herr Hartmann, 91, setzte die Brille auf und lachte. «Das hier ist kein Tagebuch», sagte er. «Das ist Pflaumenkuchen.»

Seite für Seite las er Marie die von der Großmutter gesammelten Rezepte vor. Aber zwischen Mehl und Zucker standen Sätze, die niemand erwartet hatte: «Heute für Karl gebacken. Er hat wieder nichts gesagt.» Und zwei Rezepte später: «Er hat gefragt!»

Karl war Maries Großvater. Der an diesem Tag gebackene Kuchen war ein Apfelkuchen mit zu viel Zimt.

Marie backt ihn jetzt jedes Jahr. Die im Heft stehende Menge Zimt hat sie nie geändert.
""", {"tod": "muerte", "geöffneten": "abierto", "schublade": "cajón", "heft": "cuaderno", "tinte": "tinta", "geschriebenen": "escritas", "wunderschön": "hermosas", "schrift": "escritura", "vierziger": "(vierziger Jahre: años cuarenta)", "kaum": "(kaum noch: casi ya no)", "unterrichtet": "enseñada", "heutige": "de hoy", "augen": "ojos", "besteht": "(besteht aus: está hecha de)", "lauter": "puros", "zacken": "dientecitos, picos", "gar": "(gar nichts: absolutamente nada)", "altenheim": "hogar de ancianos", "freiwilligen": "voluntarios", "organisierte": "organizado", "gruppe": "grupo", "dachböden": "altillos", "gefundene": "encontradas", "bibeln": "biblias", "notierte": "anotados", "front": "frente (de guerra)", "postkarten": "postales", "tagebuch": "diario íntimo", "pflaumenkuchen": "torta de ciruelas", "gesammelten": "juntadas", "mehl": "harina", "zucker": "azúcar", "sätze": "frases", "erwartet": "esperado", "karl": "Karl", "gebacken": "horneado", "gebackene": "horneada", "apfelkuchen": "torta de manzana", "zimt": "canela", "backt": "hornea", "stehende": "(im Heft stehende: que figura en el cuaderno)", "menge": "cantidad", "geändert": "cambiado", "gelernte": "aprendida", "geschriebene": "escritas", "maries": "de Marie", "e": "e", "n": "n", "wort": "palabra", "doch": "sí que", "zuerst": "primero", "blauer": "azul", "einmal": "una vez", "pro": "por", "hilfe": "ayuda", "lachte": "se rió", "großvater": "abuelo", "zwischen": "entre", "nie": "nunca", "achtzig": "ochenta", "namen": "nombres", "großmutter": "abuela"},
      [["¿Por qué Marie no puede leer el cuaderno?", "porque está en una letra antigua", "porque está en otro idioma", "porque la tinta se borró"],
       ["¿Qué hay entre las recetas?", "una historia de amor", "una deuda con un vecino", "un pedido de perdón"],
       ["¿Por qué no cambia la cantidad de canela?", "porque así fue aquella torta", "porque le gusta muy dulce", "porque no entiende el número"]],
      [["Das Heft lag in einer Schublade.", R], ["Herr Hartmann ist 91 Jahre alt.", R], ["Karl war der Bruder der Großmutter.", F, "Karl war Maries Großvater."], ["Die Gruppe trifft sich jeden Tag.", F, "Einmal pro Woche trifft sich dort eine von Freiwilligen organisierte Gruppe."], ["Marie arbeitet in einer Bäckerei.", N]],
      ["Tocá los participios que cierran todo lo que va adelante de la cosa", "geöffneten geschriebenen gelernte organisierte gefundene notierte geschriebene gesammelten gebackene stehende"])],
    37: [_l("🔭", "Die Wohnung gegenüber", "suponer: er muss … sein, könnte, dürfte; dicen que: soll, will", """
In der Wohnung gegenüber brennt jede Nacht ab zwei Uhr Licht. Das ganze Haus fragt sich, warum.

«Er muss Künstler sein», sagt Olga. «Kein normaler Mensch hat so viele Pflanzen.»

«Oder ein Dieb», meint Herr Nowak. «Tagsüber sieht man ihn nie. Er kann keinen richtigen Beruf haben.»

Tom hat eine andere Theorie. Der Mann soll früher beim Zirkus gearbeitet haben. Das will Toms Friseur von einem Kunden gehört haben. Im Supermarkt hat ihn Frau Yilmaz mit zwanzig Kilo Mehl gesehen. «Er dürfte eine große Familie haben», sagt sie, «oder ein großes Problem.»

Clara hat ihn einmal im Treppenhaus getroffen. Er habe müde ausgesehen, erzählt sie, und er habe nach etwas gerochen. Nach etwas Warmem.

«Es könnte Gift gewesen sein», sagt Herr Nowak.

An einem Sonntag klingelt es bei allen gleichzeitig. Vor jeder Tür steht eine Papiertüte. Darin liegen vier Brötchen, noch warm, und eine Karte: «Hallo! Ich bin der Neue von gegenüber. Seit März habe ich die Bäckerei an der Ecke. Ich stehe leider nachts auf und dürfte Sie mit meinem Licht gestört haben. Entschuldigung! Ihr Emil Weber.»

Es ist lange still auf der Treppe.

«Ich habe ja immer gesagt, dass er Bäcker sein muss», sagt Herr Nowak und beißt in sein Brötchen.
""", {"gegenüber": "de enfrente", "brennt": "está prendida", "künstler": "artista", "normaler": "normal", "pflanzen": "plantas", "tagsüber": "de día", "richtigen": "verdadero", "zirkus": "circo", "friseur": "peluquero", "mehl": "harina", "kilo": "kilos", "treppenhaus": "escalera", "gerochen": "olido", "warmem": "(nach etwas Warmem: a algo calentito)", "gleichzeitig": "al mismo tiempo", "papiertüte": "bolsa de papel", "darin": "adentro", "ecke": "esquina", "nachts": "de noche", "gestört": "molestado", "still": "en silencio", "treppe": "escalera", "bäcker": "panadero", "beißt": "muerde", "theorie": "teoría", "problem": "problema", "licht": "luz", "emil": "Emil", "toms": "de Tom", "ganze": "todo", "nie": "nunca", "neue": "nuevo", "einmal": "una vez", "familie": "familia", "ja": "(ya) lo", "kunden": "cliente", "klingelt": "suena el timbre", "mensch": "persona"},
      [["¿En qué se basa Herr Nowak para sospechar?", "en que de día no se lo ve", "en que le falta una bicicleta", "en que lo vio con una bolsa"],
       ["¿Por qué tiene la luz prendida de noche?", "porque a esa hora se levanta a trabajar", "porque nunca logra dormirse temprano", "porque cuida las plantas de noche"],
       ["¿Qué muestra la última frase de Herr Nowak?", "que se acomoda según le conviene", "que lo había adivinado al principio", "que ya conocía a Emil Weber"]],
      [["Emil Weber hat eine Bäckerei.", R], ["Olga glaubt, dass der Mann Künstler ist.", R], ["Der Mann hat früher im Zirkus gearbeitet.", N], ["Clara hat den Mann nie gesehen.", F, "Clara hat ihn einmal im Treppenhaus getroffen."], ["Herr Nowak kauft jeden Tag Brötchen.", N]],
      ["Tocá los verbos con que suponen o repiten un rumor", "muss kann soll will dürfte könnte"])],
    38: [_l("🐦", "Eine Stunde für die Vögel", "el estilo nominal: die Zählung der Vögel, beim Zählen, trotz der Kälte, nach der Auswertung", """
Jeden Januar sitzen in Deutschland mehr als hunderttausend Menschen eine Stunde lang am Fenster und zählen Vögel. Bei der Zählung geht es um eine einfache Frage: Wie geht es den Vögeln im Winter?

Die Durchführung ist leicht. Man braucht einen Garten, einen Balkon oder einen Park, einen Bleistift und Geduld. Während der Beobachtung wird von jeder Art nur die höchste Zahl notiert, die man gleichzeitig sieht. So wird kein Vogel zweimal gezählt. Nach dem Ende der Stunde schickt man die Zahlen an den Naturschutzbund.

Paul macht seit sechs Jahren mit. Trotz der Kälte sitzt er auf dem Balkon, mit einem Fernglas, das älter ist als er. Vor Beginn der Zählung kocht er Tee. Dann passiert oft vierzig Minuten lang nichts.

Die Auswertung der Daten ist wertvoll für die Forschung. 2026 beteiligten sich über 145 000 Menschen. Das Ergebnis macht Sorgen: Pro Garten wurden im Durchschnitt nur noch etwa 32 Vögel gezählt, so wenige wie nie zuvor. Auf Platz eins landete der Spatz.

Eine Ursache für den Rückgang ist nicht leicht zu finden. Aber für Paul liegt die Bedeutung der Aktion auch woanders. «Es ist die einzige Stunde im Jahr», sagt er, «in der ich nur aus dem Fenster sehe.»

Dieses Jahr stand auf seiner Liste: drei Meisen, zwei Spatzen, eine Katze.
""", {"hunderttausend": "cien mil", "zählen": "cuentan", "vögel": "pájaros", "vögeln": "pájaros", "vogel": "pájaro", "zählung": "conteo", "durchführung": "realización", "bleistift": "lápiz", "geduld": "paciencia", "beobachtung": "observación", "art": "especie", "höchste": "más alto", "notiert": "anotado", "gleichzeitig": "al mismo tiempo", "zweimal": "dos veces", "gezählt": "contado", "naturschutzbund": "asociación de protección de la naturaleza", "kälte": "frío", "fernglas": "largavistas", "daten": "datos", "wertvoll": "valioso", "beteiligten": "(sich beteiligen: participar)", "durchschnitt": "promedio", "nie": "(wie nie zuvor: como nunca)", "zuvor": "antes", "landete": "terminó, quedó", "spatz": "gorrión", "spatzen": "gorriones", "ursache": "causa", "aktion": "campaña", "woanders": "en otro lado", "einzige": "única", "meisen": "paros (pajaritos)", "katze": "gata", "einfache": "simple", "zahl": "número", "zahlen": "números", "ende": "final", "beginn": "comienzo", "passiert": "pasa", "minuten": "minutos", "pro": "por", "etwa": "unos", "platz": "puesto", "liste": "lista", "lang": "durante", "sorgen": "(macht Sorgen: preocupa)", "leicht": "fácil", "bedeutung": "importancia", "januar": "enero", "rückgang": "baja"},
      [["¿Por qué se anota solo el número más alto que se ve a la vez?", "para no contar dos veces al mismo pájaro", "para terminar antes de una hora", "para que gane la especie más común"],
       ["¿Qué mostró el conteo de 2026?", "que hay menos pájaros que nunca", "que participa menos gente que antes", "que los gorriones desaparecieron"],
       ["¿Qué le gusta a Paul del conteo?", "pasar una hora solo mirando", "ganarle a su mujer", "usar el largavistas nuevo"]],
      [["Man kann auch im Park zählen.", R], ["Paul macht zum ersten Mal mit.", F, "Paul macht seit sechs Jahren mit."], ["Der Spatz war auf Platz eins.", R], ["Pauls Frau zählt auch Vögel.", N], ["Man zählt einen ganzen Tag lang.", F, "sitzen in Deutschland mehr als hunderttausend Menschen eine Stunde lang am Fenster"]],
      ["Tocá los sustantivos que salieron de un verbo", "zählung durchführung beobachtung beginn auswertung forschung ergebnis rückgang bedeutung"])],
    39: [_l("🧩", "Das längste Wort", "cómo se arman las palabras: un-, -bar, -los, -keit, -ung y los compuestos", """
Sofía fand Deutsch unlernbar. Schuld waren die Wörter. Kein Mensch, sagte sie, brauche ein Wort mit dreißig Buchstaben.

«Es geht noch länger», sagte ihr Lehrer. In Mecklenburg-Vorpommern gab es ein Gesetz mit einem unaussprechlichen Namen: Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz. Dreiundsechzig Buchstaben! Es ging darum, wer die Etiketten auf dem Rindfleisch kontrolliert. 2013 wurde es abgeschafft, und in den Zeitungen stand, Deutschland habe sein längstes Wort verloren.

«Das Wort ist nicht unlesbar», sagte der Lehrer. «Es ist nur ein Zug. Man muss die Wagen zählen.»

Er zeigte ihr, wie es geht. Man beginnt hinten, denn der letzte Wagen sagt, was es ist: ein Gesetz. Alles davor erklärt nur, was für eins.

Zuerst war es hoffnungslos. Dann wurde es ein Spiel. Sofía las im Bus die Schilder: «Haltestellenverbot»? Das gab es nicht, das hatte sie falsch gelesen. «Fahrradabstellmöglichkeit»: eine Möglichkeit, das Fahrrad abzustellen. Machbar!

Nach einem Monat baute sie selbst welche. Wenn sie etwas nicht wusste, klebte sie zwei Wörter zusammen und hoffte. Oft lachten die Leute. Aber oft gab es das Wort.

Neulich hat sie ihrer Mutter geschrieben, dass sie Heimweh habe. «Heim» und «Weh»: das Haus, das wehtut. Dafür, dachte sie, gibt es im Spanischen kein Wort. Zumindest keins, das so kurz ist.
""", {"unlernbar": "imposible de aprender", "schuld": "culpa (schuld waren: la culpa era de)", "wörter": "palabras", "wort": "palabra", "buchstaben": "letras", "gesetz": "ley", "unaussprechlichen": "impronunciable", "namen": "nombre", "rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz": "ley de transferencia de las tareas de control del etiquetado de la carne vacuna", "rindfleisch": "carne vacuna", "etiketten": "etiquetas", "kontrolliert": "controla", "abgeschafft": "derogada", "verloren": "perdido", "unlesbar": "ilegible", "wagen": "vagón, vagones", "hinten": "por atrás", "davor": "lo de adelante", "eins": "uno", "hoffnungslos": "sin esperanza", "spiel": "juego", "schilder": "carteles", "haltestellenverbot": "prohibición de paradas (no existe)", "fahrradabstellmöglichkeit": "lugar para dejar la bicicleta", "abzustellen": "dejar, estacionar", "baute": "construía", "klebte": "pegaba", "hoffte": "esperaba (que anduviera)", "zusammen": "juntas", "neulich": "hace poco", "heimweh": "nostalgia de la casa", "heim": "hogar", "weh": "dolor", "wehtut": "duele", "spanischen": "castellano", "zumindest": "al menos", "dreiundsechzig": "sesenta y tres", "mensch": "persona", "darum": "(es ging darum: se trataba de)", "zählen": "contar", "zeigte": "mostró", "letzte": "último", "zuerst": "al principio", "falsch": "mal", "wusste": "sabía", "lachten": "se reían", "leute": "gente", "monat": "mes", "keins": "ninguna", "dafür": "para eso", "oft": "muchas veces", "länger": "más largo", "erklärt": "explica", "selbst": "ella misma", "welche": "algunas"},
      [["¿Por dónde aconseja empezar el profesor?", "por la última parte de la palabra", "por la primera parte de la palabra", "por la parte más larga"],
       ["¿Qué hacía Sofía cuando le faltaba una palabra?", "juntaba dos y probaba", "la decía en castellano", "la buscaba en un diccionario"],
       ["¿Por qué «Heimweh» la convence?", "porque dice mucho en poco", "porque se parece al castellano", "porque es difícil de pronunciar"]],
      [["Das Gesetz gibt es seit 2013 nicht mehr.", R], ["Das Wort hat dreiundsechzig Buchstaben.", R], ["Der Lehrer kommt aus Mecklenburg.", N], ["Man beginnt vorne im Wort.", F, "Man beginnt hinten, denn der letzte Wagen sagt, was es ist"], ["Sofía lernt seit zwei Jahren Deutsch.", N]],
      ["Tocá las palabras armadas con un-, -bar, -los o -keit", "unlernbar unaussprechlichen unlesbar hoffnungslos möglichkeit fahrradabstellmöglichkeit machbar"])],
}
