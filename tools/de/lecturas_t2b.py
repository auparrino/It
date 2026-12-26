# -*- coding: utf-8 -*-
"""La segunda lectura de cada semana de la segunda temporada del alemán (14 a
26): la vida de todos los días.  Ver lecturas_t1b.py y build_lecturas.py.
"""
from lecturas_t1b import _l, R, F, N

NOMBRES = """
Diego Köln Tom Lena Jonas Martín Clara Kaya Olga Lucía Salta Hamburg Sofía Nico Mendoza Carla
Brandt Bürgeramt Leipzig Oma Elsa Felix Ana Berger Bremen Paul Marie Krause Inés Weimar
Hannover Göttingen Anna Dresden Argentinien Deutschland Deutsch
"""

LECTURAS = {
    14: [_l("🔑", "Der Schlüssel ist im Karton", "in, auf, unter, an con «está» y «va»; stellen, legen, hängen y liegen", """
Am Samstag ist Diego umgezogen. In Deutschland macht man das oft ohne Firma: Man ruft Freunde an, und am Ende gibt es Pizza.

Um neun stehen acht Freunde vor der Tür. Tom trägt die Lampen in den Hof, Lena stellt die Stühle neben das Auto, und Jonas legt den Teppich auf das Autodach. Auf jedem Karton steht ein Wort: «Küche», «Bad», «Bücher». Um zwölf ist die alte Wohnung leer.

Vor dem neuen Haus sucht Diego den Schlüssel. Er liegt nicht in der Jacke, er hängt nicht an der Tasche, und unter dem Sitz liegt er auch nicht.

«Ich habe ihn heute Morgen in einen Karton gelegt», sagt Diego leise.

«In welchen?»

«In den Karton mit den Büchern.»

Es gibt elf Kartons mit Büchern. Acht Freunde setzen sich auf die Straße, machen alle Kartons auf und lesen. Um drei findet Lena den Schlüssel. Er liegt zwischen zwei Seiten in einem Krimi.

«Warte», sagt sie. «Ich möchte erst das Ende lesen.»
""", {"firma": "empresa", "trägt": "lleva, carga", "autodach": "techo del auto", "ohne": "sin", "oft": "muchas veces", "sich": "(setzen sich: se sientan)", "jedem": "cada", "leer": "vacío", "sitz": "asiento", "leise": "bajito", "welchen": "cuál", "findet": "encuentra", "krimi": "novela policial", "erst": "primero", "ende": "final", "zwischen": "entre", "auf": "sobre (machen auf: abren)", "freunde": "amigos", "straße": "calle", "steht": "está parado (auf dem Karton steht: en la caja dice)", "wort": "palabra"},
      [["¿Cómo se hace una mudanza típica, según el texto?", "con amigos, y después pizza", "con una empresa, y sin ayudar", "en varios días, de a poco"],
       ["¿Por qué no pueden entrar en la casa nueva?", "porque la llave quedó en una caja", "porque la llave quedó en la casa vieja", "porque la llave es de otra puerta"],
       ["¿Por qué Lena pide que esperen?", "porque quiere saber cómo termina el libro", "porque quiere comer primero", "porque está cansada de cargar cajas"]],
      [["Jonas legt den Teppich auf das Auto.", R], ["Die neue Wohnung ist im dritten Stock.", N], ["Diego findet den Schlüssel in der Jacke.", F, "Er liegt nicht in der Jacke"], ["Es gibt elf Kartons mit Büchern.", R], ["Lena hat viele Krimis zu Hause.", N]],
      ["Tocá los verbos de poner y de estar", "stehen stellt legt steht liegt hängt gelegt setzen"])],
    15: [_l("🧥", "Der grüne Mantel", "el adjetivo detrás de der, die, das y dieser (der grüne Mantel, in der linken Tasche)", """
Jeden Sonntag gibt es in Köln einen Flohmarkt. Clara sucht einen Mantel für den Winter. Der schwarze Mantel ist zu eng, und die braune Jacke ist zu kurz. Dann sieht sie den grünen Mantel.

«Welche Größe hat dieser Mantel?», fragt Clara.

«Die richtige», sagt der alte Mann. «Zwanzig Euro.»

Der Mantel passt, und die grüne Farbe steht ihr gut. Zu Hause findet Clara in der linken Tasche eine alte Kinokarte: 12. März 1987, Reihe 7, Platz 14. In der rechten Tasche liegt noch eine Karte: Reihe 7, Platz 15.

Zwei Karten! Wer hat den grünen Mantel getragen? Und wer war die andere Person?

Am nächsten Sonntag bringt Clara dem alten Mann die zwei Karten. Er sieht die kleinen Zettel lange an.

«Das ist der Mantel von meiner Frau», sagt er. «An diesem Abend habe ich sie kennengelernt. Der Film war schlecht.» Er lacht. «Den Mantel behalten Sie. Aber die alten Karten möchte ich gern haben.»
""", {"flohmarkt": "feria de cosas usadas", "jeden": "cada", "richtige": "(die richtige: el que va)", "kinokarte": "entrada de cine", "karte": "entrada", "karten": "entradas", "reihe": "fila", "platz": "asiento", "linken": "izquierdo", "rechten": "derecho", "getragen": "usado", "kennengelernt": "conocido", "andere": "otra", "person": "persona", "nächsten": "siguiente", "zettel": "papelitos", "lacht": "se ríe", "behalten": "quédese con", "schlecht": "mala", "winter": "invierno", "alte": "vieja", "dann": "entonces", "findet": "encuentra", "bringt": "lleva"},
      [["¿Qué encuentra Clara en los bolsillos?", "dos entradas de cine", "una carta y veinte euros", "una foto de 1987"],
       ["¿De quién era el tapado?", "de la mujer del vendedor", "de la madre del vendedor", "de una clienta del vendedor"],
       ["¿Con qué se queda el hombre?", "con las entradas", "con el tapado", "con la plata y nada más"]],
      [["Der schwarze Mantel passt Clara gut.", F, "Der schwarze Mantel ist zu eng"], ["Der Mantel kostet zwanzig Euro.", R], ["Der Film kommt aus Italien.", N], ["Der alte Mann möchte die Karten haben.", R], ["Die Frau von dem alten Mann hat den Film schön gefunden.", N]],
      ["Tocá los adjetivos que llevan terminación", "schwarze braune richtige andere grünen grüne alte linken rechten alten kleinen nächsten"])],
    16: [_l("🌧️", "Kein schlechtes Wetter", "el comparativo y el superlativo (kälter als, so … wie, am schönsten) y el tiempo", """
Lucía kommt aus Salta und wohnt seit Januar in Hamburg. In Salta scheint die Sonne öfter, und der Himmel ist blauer. In Hamburg ist im Winter alles grau: der Himmel, das Wasser und die Mäntel. Um vier Uhr ist es schon dunkel.

«Im Winter ist es hier nicht kälter als in den Bergen in Salta», sagt Lucía, «aber es ist nasser. Und der Wind ist stärker.»

Die Hamburger sehen das anders. Es regnet, und auf der Straße gehen so viele Leute spazieren wie im Sommer. «Es gibt kein schlechtes Wetter», sagt ihr Nachbar. «Es gibt nur falsche Kleidung!»

Im Februar kauft Lucía die beste Jacke im Geschäft. Sie ist teurer als die Miete in Salta, aber sie ist wärmer als drei Pullover.

Im Mai passiert es dann. An einem Dienstag sind es plötzlich 22 Grad. Alle Menschen sind im Park, die Tage sind länger, und die Leute sind netter. Auch der Nachbar liegt in der Sonne.

«Und jetzt?», fragt Lucía. «Ist das auch kein schlechtes Wetter?»

«Zu heiß», sagt der Nachbar.
""", {"scheint": "brilla", "spazieren": "(gehen spazieren: salen a caminar)", "dunkel": "oscuro", "bergen": "montañas", "stärker": "más fuerte", "anders": "de otra manera", "leute": "gente", "falsche": "equivocada", "kleidung": "ropa", "passiert": "pasa", "plötzlich": "de repente", "grad": "grados", "menschen": "personas", "nasser": "más húmedo", "schlechtes": "mal", "seit": "desde", "netter": "más amables", "nur": "solo", "grau": "gris", "geschäft": "negocio", "nachbar": "vecino", "öfter": "más seguido", "dann": "entonces", "mäntel": "tapados", "zu": "demasiado", "hamburger": "(die Hamburger: los de Hamburgo)", "alles": "todo", "blauer": "más azul"},
      [["¿Qué hacen los de Hamburgo cuando llueve?", "salen a caminar igual", "se quedan en su casa", "van a los negocios"],
       ["¿Qué quiere decir la frase del vecino?", "que alcanza con abrigarse bien", "que en Hamburgo casi no llueve", "que la ropa ahí es muy cara"],
       ["¿Por qué da risa el final?", "porque el vecino se queja del calor", "porque el vecino sale con campera", "porque vuelve a llover"]],
      [["In Hamburg ist es im Winter um vier Uhr hell.", F, "Um vier Uhr ist es schon dunkel."], ["In Salta ist die Sonne öfter da.", R], ["Lucía arbeitet in einem Geschäft.", N], ["Die neue Jacke war billig.", F, "Sie ist teurer als die Miete in Salta"], ["Im Mai sind die Tage länger.", R]],
      ["Tocá los adjetivos que comparan", "öfter blauer kälter nasser stärker beste teurer wärmer länger netter"])],
    17: [_l("🤒", "Tee, Bett, Tee", "los reflexivos (sich fühlen, sich ausruhen, sich die Hände waschen), wehtun y sollen", """
Seit Montag fühlt sich Sofía schlecht. Der Hals tut ihr weh, sie hat Husten, und ihr ist kalt. In Mendoza ist sie immer schnell zum Arzt gegangen und hat Tabletten bekommen.

In der Praxis sagt sie: «Ich habe mich erkältet. Was soll ich nehmen?»

Der Arzt sieht sich den Hals an. «Sie haben kein Fieber. Trinken Sie Tee und ruhen Sie sich aus.»

«Und welche Tabletten?»

«Keine. Tee mit Honig. Und schlafen Sie viel.»

Zu Hause ruft Sofía ihre Mutter in Mendoza an. «Der Arzt sagt, ich soll mich ins Bett legen und Tee trinken», erzählt sie. «Fünf Minuten hat er sich Zeit genommen!»

«Tee?», ruft die Mutter. «Das ist kein Arzt, das ist deine Oma!»

Sofía ärgert sich ein bisschen, aber sie macht sich einen Tee und legt sich hin. Am Freitag fühlt sie sich besser, und am Samstag ist sie wieder gesund.

Der Zettel vom Arzt liegt auf dem Tisch. Sofía soll sich eine Woche ausruhen, und der Chef bezahlt sie auch in dieser Woche. Das findet ihre Mutter dann doch sehr gut.
""", {"schlecht": "mal", "bekommen": "recibido", "honig": "miel", "ruft": "(ruft an: llama; ruft die Mutter: exclama)", "ärgert": "(ärgert sich: se enoja)", "zettel": "papel", "bezahlt": "le paga", "chef": "jefe", "doch": "(dann doch: al final sí)", "minuten": "minutos", "woche": "semana", "seit": "desde", "wieder": "otra vez", "schnell": "rápido", "welche": "qué", "gesund": "sana", "genommen": "tomado", "vom": "del", "tabletten": "pastillas", "husten": "tos", "bisschen": "(ein bisschen: un poco)"},
      [["¿Qué le receta el médico a Sofía?", "té y descanso", "pastillas para la garganta", "un análisis de sangre"],
       ["¿Qué piensa la madre del médico?", "que cualquiera da ese consejo", "que hizo muy bien en no dar pastillas", "que tendría que ir a verlo ella"],
       ["¿Qué le termina gustando a la madre?", "que le paguen los días en casa", "que se curó con una pastilla", "que el médico fue a la casa"]],
      [["Sofía hat hohes Fieber.", F, "Sie haben kein Fieber."], ["Am Samstag ist Sofía gesund.", R], ["Der Arzt kommt aus Mendoza.", N], ["Sofía soll viel schlafen.", R], ["Die Mutter arbeitet in einer Apotheke.", N]],
      ["Tocá los «me» y «se» de esta semana", "sich mich"])],
    18: [_l("🤝", "Sie, Frau Brandt, oder du?", "dass, weil, wenn y was, con el verbo al final", """
Nico arbeitet seit einem Monat in einem Büro in Leipzig. Mit den jungen Kollegen ist alles einfach: Alle sagen «du». Aber Frau Brandt ist sechzig, und Nico weiß nicht, was er sagen soll.

Er sagt «Sie», weil sie älter ist. Er weiß, dass das nie falsch ist. In Deutschland bietet nur die ältere Person das «Du» an, und wenn ein junger Mann das macht, ist das ein bisschen unhöflich.

Im Dezember gibt es ein Fest. Frau Brandt trinkt ein Glas Wein und sagt: «Wissen Sie, Nico, ich finde, dass wir ‹du› sagen können. Ich bin Renate.»

Nico freut sich, weil er jetzt richtig zum Team gehört.

Aber am Montag ist wieder alles anders. Frau Brandt sitzt im Büro und trinkt Kaffee. Sagt sie heute «du» oder «Sie»? Vielleicht hat sie es vergessen, weil es spät war. Nico wartet. Den ganzen Tag spricht er nicht mit ihr.

Um fünf Uhr zieht Frau Brandt den Mantel an. «Nico», sagt sie, «ich hoffe, dass du morgen wieder mit mir sprichst.»
""", {"einfach": "fácil", "bietet": "(bietet an: ofrece)", "person": "persona", "unhöflich": "descortés", "fest": "fiesta", "finde": "me parece", "freut": "(freut sich: se alegra)", "team": "equipo", "richtig": "de verdad", "vielleicht": "quizás", "vergessen": "olvidado", "ganzen": "(den ganzen Tag: todo el día)", "zieht": "(zieht an: se pone)", "hoffe": "espero", "nie": "nunca", "falsch": "incorrecto", "anders": "distinto", "nur": "solo", "renate": "Renate (nombre)", "kollegen": "compañeros", "wieder": "otra vez", "gehört": "pertenece", "monat": "mes", "büro": "oficina", "ältere": "mayor", "bisschen": "(ein bisschen: un poco)"},
      [["¿Quién puede proponer el «du»?", "la persona mayor", "el que llegó último", "cualquiera de los dos"],
       ["¿Qué teme Nico el lunes?", "que ella no se acuerde de lo que dijo", "que ella esté enojada con él", "que ella le pida más trabajo"],
       ["¿Qué hace Nico para no equivocarse?", "no le habla en todo el día", "le escribe un mail formal", "les pregunta a los otros"]],
      [["Nico sagt am Anfang «Sie» zu Frau Brandt.", R], ["Frau Brandt heißt Renate.", R], ["Frau Brandt hat drei Kinder.", N], ["Am Montag sagt Frau Brandt «Sie» zu Nico.", F, "ich hoffe, dass du morgen wieder mit mir sprichst"], ["Der Chef findet das «Du» nicht gut.", N]],
      ["Tocá las palabras que mandan el verbo al final", "was weil dass wenn"])],
    19: [_l("🕔", "Feierabend", "el adjetivo detrás de ein, kein, mein y sin artículo (ein neuer Kollege, einen langen Tag)", """
Carla hat einen neuen Job in einer kleinen Firma in Bremen. In ihrem alten Büro in Córdoba ist ein guter Mitarbeiter lange geblieben, und der Chef hat das gern gesehen.

Am ersten Tag macht Carla eine kurze Pause und arbeitet dann sehr schnell. Um fünf Uhr stehen alle auf. Herr Berger, ein freundlicher Kollege mit einem grauen Bart, zieht seine Jacke an.

«Schönen Feierabend!», sagt er.

Carla bleibt sitzen. Sie möchte einen guten Eindruck machen. Um sechs ist sie allein, um sieben macht jemand das Licht aus.

Am zweiten Tag ist es genauso. Am dritten Tag kommt die Chefin zu ihr. «Haben Sie ein großes Problem?», fragt sie.

«Nein! Warum?»

«Sie bleiben jeden Tag so lange. Ist das zu viel Arbeit? Brauchen Sie Hilfe?»

Jetzt versteht Carla. Hier ist ein langer Tag kein gutes Zeichen. Eine gute Mitarbeiterin ist um fünf fertig.

Seit dieser Woche geht Carla um fünf. Sie hat einen kleinen Garten gefunden, und am Abend trinkt sie kaltes Bier mit neuen Freunden. «Schönen Feierabend!» ist jetzt ihr liebster deutscher Satz.
""", {"feierabend": "fin de la jornada", "job": "trabajo", "geblieben": "quedado", "pause": "pausa", "bart": "barba", "zieht": "(zieht an: se pone)", "eindruck": "impresión", "jemand": "alguien", "licht": "luz", "genauso": "igual", "problem": "problema", "hilfe": "ayuda", "zeichen": "señal", "fertig": "lista, terminada", "garten": "jardín", "liebster": "preferida", "deutscher": "alemana", "satz": "frase", "allein": "sola", "grauen": "gris", "schönen": "lindo (schönen Feierabend!: ¡que descanses!)", "jeden": "cada", "aus": "de, en (macht aus: apaga)", "córdoba": "Córdoba", "ersten": "primer", "zweiten": "segundo", "dritten": "tercer", "versteht": "entiende"},
      [["¿Por qué Carla se queda después de las cinco?", "para causar una buena impresión", "para terminar un trabajo atrasado", "para charlar con Herr Berger"],
       ["¿Qué piensa la jefa cuando la ve quedarse?", "que no llega con el trabajo", "que es una empleada excelente", "que quiere cobrar más"],
       ["¿Qué aprende Carla?", "que irse a horario está bien visto", "que hay que avisar para quedarse", "que la pausa tiene que ser corta"]],
      [["Herr Berger hat einen Bart.", R], ["Carla geht am ersten Tag um fünf nach Hause.", F, "Um sechs ist sie allein"], ["Die Firma hat zwanzig Mitarbeiter.", N], ["Carla hat jetzt einen Garten.", R], ["Carla verdient mehr als in Córdoba.", N]],
      ["Tocá los adjetivos que van delante de una cosa", "neuen kleinen alten guter kurze freundlicher grauen schönen guten großes langer gutes gute kaltes liebster deutscher ersten zweiten dritten"])],
    20: [_l("🔁", "Ohne Konto keine Wohnung", "las preposiciones de acusativo (ohne, für, um) y de dativo (mit, bei, zu, von, seit, nach)", """
Seit zwei Wochen ist Martín in Göttingen, und seit zwei Wochen läuft er im Kreis.

Für die Wohnung braucht er ein Konto. Also geht er zur Bank. «Ohne eine Adresse in Deutschland kann ich kein Konto für Sie eröffnen», sagt die Frau am Schalter.

Eine Adresse bekommt man nur mit einer Wohnung. Also geht er zu dem Vermieter. «Ohne Konto keine Wohnung», sagt der.

Dann geht Martín zum Amt. Er wartet mit der Nummer 214 und einem Buch. Nach drei Stunden ist er bei Frau Krause.

«Ohne ein Papier von Ihrem Vermieter kann ich nichts für Sie machen», sagt sie.

«Und der Vermieter macht nichts ohne die Bank, und die Bank macht nichts ohne Sie!»

Frau Krause sieht ihn an. Seit zwanzig Jahren hört sie diesen Satz jeden Tag.

«Haben Sie Freunde hier?», fragt sie leise. «Wohnen Sie einen Monat bei einem Freund. Mit seiner Adresse gehen Sie zur Bank, mit dem Konto zum Vermieter und mit dem Vertrag kommen Sie wieder zu mir.»

Nach einem Monat hat Martín alles: Adresse, Konto, Wohnung. Und Frau Krause bekommt Blumen von ihm. Sie nimmt sie gern, aber sie braucht dafür ein Formular.
""", {"kreis": "(läuft im Kreis: da vueltas en círculo)", "läuft": "(läuft im Kreis: da vueltas en círculo)", "vermieter": "propietario, dueño", "eröffnen": "abrir (una cuenta)", "also": "entonces", "bekommt": "consigue, recibe", "adresse": "dirección", "papier": "papel", "satz": "frase", "vertrag": "contrato", "dafür": "para eso", "nichts": "nada", "leise": "bajito", "stunden": "horas", "hört": "escucha", "monat": "mes", "jeden": "cada", "nur": "solo", "wochen": "semanas", "blumen": "flores", "wieder": "de nuevo"},
      [["¿Cuál es el problema de Martín?", "cada trámite pide otro trámite antes", "no le alcanza la plata para alquilar", "perdió los papeles en el viaje"],
       ["¿Cómo lo resuelve Frau Krause?", "le dice que use la dirección de un amigo", "le llena ella misma el formulario", "llama por teléfono al banco"],
       ["¿Por qué es gracioso el final?", "porque hasta las flores llevan papeles", "porque las flores eran de plástico", "porque ella no lo reconoce"]],
      [["Martín wartet drei Stunden beim Amt.", R], ["Frau Krause arbeitet seit zwei Jahren beim Amt.", F, "Seit zwanzig Jahren hört sie diesen Satz jeden Tag."], ["Die Wohnung kostet 600 Euro.", N], ["Martín braucht ein Konto für die Wohnung.", R], ["Der Freund von Martín arbeitet bei der Bank.", N]],
      ["Tocá las preposiciones que piden siempre lo mismo (acusativo: ohne, für; dativo: las otras)", "seit für zur ohne mit zu zum nach bei von"])],
    21: [_l("🎒", "Als ich sechs war", "als con algo que pasó una vez, wenn con lo repetido y el Präteritum (war, hatte, bekam, ging)", """
Oma Elsa erzählte gern. «Als ich sechs war», sagte sie immer, «kam mein erster Schultag.»

In Deutschland bekommen Kinder an diesem Tag eine Schultüte. Sie ist aus Papier, so groß wie das Kind, und voll mit Süßigkeiten. Aber es war 1947, und es gab fast nichts zu kaufen. Als Elsa ihre Mutter fragte, wurde die Mutter still.

Am Morgen stand die Schultüte auf dem Tisch. Sie war blau, sehr schön und sehr groß. Elsa ging mit ihr durch die ganze Stadt, und alle Leute sahen sie an.

Als sie in der Klasse saß, machte sie die Tüte auf. Oben lag ein Apfel. Darunter waren nur Kartoffeln und altes Papier.

Elsa sagte nichts. Aber sie sah nach links, und das Kind neben ihr hatte auch Kartoffeln. Und nach rechts: Kartoffeln! Als die Lehrerin das sah, lachte sie und holte einen Topf.

«Wenn ich heute Kartoffelsuppe koche», sagte Oma Elsa, «bin ich wieder sechs Jahre alt.»

Und immer wenn ein Enkel in die Schule kam, legte sie oben in die Tüte einen Apfel. Und ganz unten, unter die Schokolade, eine Kartoffel.
""", {"erzählte": "contaba", "schultag": "día de clases", "schultüte": "cucurucho que reciben el primer día de escuela", "süßigkeiten": "golosinas", "voll": "lleno", "fast": "casi", "still": "callada", "ganze": "toda", "leute": "gente", "klasse": "aula", "tüte": "cucurucho", "darunter": "abajo", "kartoffeln": "papas", "kartoffel": "papa", "kartoffelsuppe": "sopa de papas", "lachte": "se rió", "holte": "fue a buscar", "topf": "olla", "enkel": "nieto", "schokolade": "chocolate", "papier": "papel", "nichts": "nada", "erster": "primer", "stand": "estaba (parado)", "lag": "estaba (acostado)", "saß": "estaba sentada", "oben": "arriba", "unten": "abajo", "legte": "ponía", "wurde": "(wurde still: se quedó callada)", "bekommen": "reciben", "ganz": "(ganz unten: bien abajo)", "wieder": "otra vez"},
      [["¿Por qué se quedó callada la mamá de Elsa?", "porque no había con qué llenar el cucurucho", "porque Elsa se portaba mal", "porque no quería mandarla a la escuela"],
       ["¿Qué descubre Elsa en el aula?", "que a todos les pusieron papas", "que ella es la única con papas", "que la maestra no les deja abrirlas"],
       ["¿Por qué pone una papa en el cucurucho de sus nietos?", "para recordar aquel día", "para que coman algo sano", "para hacerles una broma pesada"]],
      [["Der erste Schultag von Elsa war 1947.", R], ["In der Tüte waren viele Süßigkeiten.", F, "Darunter waren nur Kartoffeln und altes Papier."], ["Elsa hatte drei Brüder.", N], ["Die Lehrerin holte einen Topf.", R], ["Die Lehrerin war sehr jung.", N]],
      ["Tocá las palabras que dicen «cuando»", "als wenn"])],
    22: [_l("🗣️", "Auf Deutsch träumen", "los verbos con preposición (warten auf, sprechen über, träumen von) y darauf / worüber", """
Jeden Donnerstag wartet Ana im Café auf Felix. Sie treffen sich seit einem Jahr zum Tandem: Eine Stunde sprechen sie Deutsch, eine Stunde Spanisch.

Am Anfang hat sich Ana über jeden Fehler geärgert. Felix hat über seine Fehler gelacht. «Ich habe zu meiner Schwiegermutter in Lima ‹estoy muy caliente› gesagt», hat er erzählt, «und sie hat das Fenster zugemacht.»

Worüber sprechen sie? Über alles. Felix interessiert sich für Fußball, Ana interessiert sich für Politik. Sie diskutieren über Mieten, erzählen von ihren Familien und denken zusammen über Wörter nach. Ana kümmert sich um die Artikel, Felix kämpft mit «ser» und «estar».

Heute kommt Ana zu spät und ist ganz rot. «Ich muss dir etwas erzählen», sagt sie. «Ich habe heute Nacht auf Deutsch geträumt!»

«Endlich! Darauf haben wir ein Jahr gewartet! Und wovon hast du geträumt?»

«Von einer Prüfung. Alle haben mich etwas gefragt, und ich habe geantwortet.»

«Richtig?»

«Das weiß ich nicht», sagt Ana. «Du warst auch da und hast über meine Artikel gelacht.»
""", {"tandem": "tándem (cada uno enseña su idioma)", "fehler": "error, errores", "gelacht": "reído", "schwiegermutter": "suegra", "lima": "Lima", "zugemacht": "cerrado", "politik": "política", "diskutieren": "discuten", "familien": "familias", "wörter": "palabras", "artikel": "artículos (der, die, das)", "kämpft": "pelea", "geträumt": "soñado", "endlich": "por fin", "prüfung": "examen", "geantwortet": "contestado", "richtig": "bien", "anfang": "(am Anfang: al principio)", "kümmert": "(kümmert sich um: se ocupa de)", "geärgert": "(hat sich geärgert: se enojaba)", "worüber": "sobre qué", "wovon": "con qué (soñar)", "darauf": "a eso (esperar)", "nach": "(denken nach: reflexionan)", "ganz": "toda", "fenster": "ventana", "stunde": "hora", "etwas": "algo", "zusammen": "juntos", "spanisch": "castellano", "seit": "desde", "ser": "ser", "estar": "estar", "estoy": "estoy", "muy": "muy", "caliente": "caliente", "interessiert": "(interessiert sich für: le interesa)", "fußball": "fútbol"},
      [["¿Para qué se juntan Ana y Felix?", "para practicar el idioma del otro", "para preparar un examen", "para mirar partidos de fútbol"],
       ["¿Qué le quiso decir Felix a su suegra en Lima?", "que tenía calor", "que tenía fiebre", "que estaba enojado"],
       ["¿Por qué Felix se pone contento?", "porque Ana ya sueña en alemán", "porque Ana aprobó el examen", "porque Ana no hizo ningún error"]],
      [["Ana und Felix treffen sich am Donnerstag.", R], ["Felix interessiert sich für Politik.", F, "Felix interessiert sich für Fußball, Ana interessiert sich für Politik."], ["Ana lernt seit zwei Jahren Deutsch.", N], ["Ana hat von einer Prüfung geträumt.", R], ["Felix arbeitet in einer Schule.", N]],
      ["Tocá las palabras que juntan la preposición con «eso» o «qué»", "worüber darauf wovon"])],
    23: [_l("🌱", "Die Hecke darf 1,25 Meter hoch werden", "um … zu, damit, el infinitivo con zu y werden", """
Paul und Marie wohnen in Hannover im vierten Stock und träumen davon, Tomaten zu pflanzen. Um einen Schrebergarten zu bekommen, mussten sie sich in eine Liste eintragen. Sie haben vier Jahre gewartet.

Im März war es so weit: 300 Quadratmeter, ein kleines Haus aus Holz und ein Apfelbaum. Sie haben sofort angefangen zu arbeiten.

Am zweiten Samstag stand Herr Krause vom Verein vor der Tür. Er hatte einen Zollstock dabei.

«Ihre Hecke ist 1,40 Meter hoch», sagte er. «Sie darf nur 1,25 Meter hoch werden. Und von eins bis drei ist es verboten, Lärm zu machen.»

Paul wurde rot. «Wir sind hier, um frei zu sein!»

«Ich auch», sagte Herr Krause. «Deshalb gibt es Regeln. Damit alle frei sind.»

Marie hat dann Kaffee gemacht, um die Situation zu retten. Herr Krause hat sich gesetzt, um ihr zu zeigen, wie man Tomaten pflanzt. Er ist bis zum Abend geblieben.

Im August werden die Tomaten rot. Die Hecke ist genau 1,25 Meter hoch. Und jeden Samstag kommt Herr Krause vorbei, ohne Zollstock, aber mit Kuchen.

«Es wird ein guter Sommer», sagt er. Paul hat keine Lust mehr, frei zu sein. Er hat Hunger.
""", {"hecke": "cerco de plantas", "pflanzen": "plantar", "pflanzt": "planta", "schrebergarten": "parcela con huerta que alquila un club", "liste": "lista", "eintragen": "anotar", "weit": "(es war so weit: llegó el momento)", "quadratmeter": "metros cuadrados", "holz": "madera", "apfelbaum": "manzano", "verein": "club, asociación", "zollstock": "metro plegable, para medir", "dabei": "(hatte dabei: traía)", "verboten": "prohibido", "lärm": "ruido", "frei": "libre, libres", "deshalb": "por eso", "regeln": "reglas", "situation": "situación", "retten": "salvar", "zeigen": "mostrar", "vorbei": "(kommt vorbei: pasa a visitar)", "lust": "ganas", "genau": "exactamente", "sofort": "enseguida", "meter": "metros", "vierten": "cuarto", "tomaten": "tomates", "stock": "piso", "träumen": "sueñan", "davon": "con (soñar)", "hoch": "alto", "angefangen": "empezado", "bekommen": "conseguir", "geblieben": "quedado", "wurde": "(wurde rot: se puso colorado)", "stand": "estaba parado", "mehr": "(keine … mehr: ya no)", "eins": "la una", "jeden": "cada", "sommer": "verano"},
      [["¿Por qué viene Herr Krause la primera vez?", "porque el cerco es demasiado alto", "porque el ruido lo molesta", "porque falta pagar la cuota"],
       ["¿Para qué hay reglas, según él?", "para que todos puedan estar tranquilos", "para que nadie plante lo que quiera", "para que el club gane plata"],
       ["¿Cómo cambia la relación?", "él pasa los sábados a comer torta", "ellos dejan la parcela en agosto", "él les corta el cerco cada semana"]],
      [["Paul und Marie haben vier Jahre gewartet.", R], ["Die Hecke darf 1,40 Meter hoch sein.", F, "Sie darf nur 1,25 Meter hoch werden."], ["Der Garten kostet 200 Euro im Jahr.", N], ["Herr Krause hat keine Frau.", N], ["Im August sind die Tomaten rot.", R]],
      ["Tocá las palabras que dicen «para» o «para que»", "um damit"])],
    24: [_l("📚", "Das Buch, das zurückkam", "las oraciones de relativo (der, die, das, dem, in dem) con el verbo al final", """
In der Straße, in der Clara wohnt, gibt es einen alten Schrank mit Glastüren. Er ist für alle da. Wer ein Buch hat, das er nicht mehr braucht, stellt es hinein. Wer eins sucht, das ihm gefällt, nimmt es mit.

Im Herbst fand Clara dort einen Roman, den sie als Kind geliebt hatte. Auf der ersten Seite stand ein Satz, der sie neugierig machte: «Für Anna, die immer zu spät kommt. Dein H.»

Clara las das Buch in zwei Nächten. Dann schrieb sie darunter: «Gelesen in Dresden, im November, mit Tee. Clara», und brachte es zurück.

Im Frühling sah sie das Buch wieder. Jetzt gab es viele Sätze auf der Seite. Ein Student, der Prüfungen hatte. Eine Frau, die im Krankenhaus gelegen hatte. Ein Mann, dem das Ende nicht gefiel.

Ganz unten stand in roter Farbe: «Das ist mein Buch, das ich 1998 im Zug vergessen habe! Danke an alle, die es gelesen haben. Ich lasse es hier. Anna. PS: Ich bin wieder zu spät.»

Clara hat das Buch nicht nach Hause mitgenommen. Sie hat es wieder in den Schrank gestellt, der auf der Straße steht.
""", {"glastüren": "puertas de vidrio", "hinein": "adentro", "eins": "uno", "fand": "encontró", "roman": "novela", "geliebt": "querido", "satz": "frase", "sätze": "frases", "neugierig": "curiosa", "nächten": "noches", "darunter": "debajo", "prüfungen": "exámenes", "krankenhaus": "hospital", "gelegen": "estado internada", "gefiel": "gustó", "ende": "final", "unten": "abajo", "ganz": "(ganz unten: bien abajo)", "farbe": "color, tinta", "roter": "roja", "vergessen": "olvidado", "lasse": "dejo", "ps": "posdata", "mitgenommen": "llevado", "alle": "todos", "wer": "el que", "stand": "decía", "brachte": "(brachte zurück: devolvió)", "zurück": "(brachte zurück: devolvió)", "frühling": "primavera", "herbst": "otoño", "las": "leyó", "schrieb": "escribió", "h": "H.", "nimmt": "(nimmt mit: se lleva)", "seite": "página", "wieder": "otra vez", "dein": "tu", "november": "noviembre", "student": "estudiante"},
      [["¿Cómo funciona el armario de la calle?", "dejás uno, te llevás otro, gratis", "los alquila la biblioteca del barrio", "los vende un vecino por poca plata"],
       ["¿Qué hizo Clara antes de devolverlo?", "anotó cuándo y dónde lo leyó", "le puso una tapa nueva", "buscó a Anna por la ciudad"],
       ["¿Quién aparece al final?", "la dueña del libro perdido", "el hombre que firmaba con H", "la autora de la novela"]],
      [["Der Schrank steht in der Wohnung von Clara.", F, "In der Straße, in der Clara wohnt, gibt es einen alten Schrank"], ["Anna hat das Buch im Zug vergessen.", R], ["H. ist der Bruder von Anna.", N], ["Clara hat das Buch schon als Kind gekannt.", R], ["Das Buch hat 300 Seiten.", N]],
      ["Tocá los verbos que cierran una parte que empieza con der, die, das, den o dem («que»)", "wohnt braucht gefällt hatte machte kommt gefiel habe haben steht"])],
    25: [_l("🎟️", "Wenn wir gewinnen würden", "el Konjunktiv II: wenn … hätte / wäre, würde + infinitivo", """
Einmal im Jahr kauft Familie Berger ein Los. An diesem Abend sitzen alle am Tisch und machen Pläne.

«Wenn wir eine Million hätten, würde ich nie wieder arbeiten», sagt der Vater.

«Wenn du nicht arbeiten würdest, wärst du den ganzen Tag zu Hause», sagt die Mutter. «Das wäre mein Problem.»

«Ich hätte gern ein Pferd», sagt Lena.

«Wo würde das Pferd schlafen? Wir wohnen im dritten Stock!»

«Wenn wir reich wären, hätten wir ein Haus.»

«Ich würde in der Stadt bleiben», sagt Tom.

Nach einer Stunde sprechen alle sehr laut. Die Mutter will am Meer wohnen, der Vater in den Bergen. Tom sagt, er würde lieber allein leben. Lena weint, weil niemand das Pferd will.

«An eurer Stelle würde ich erst mal die Zahlen lesen», sagt Oma Inés.

Sie lesen die Zahlen. Keine ist richtig.

Einen Moment ist es ganz still. Dann lacht der Vater, und dann lachen alle.

«Zum Glück», sagt die Mutter. «Wenn wir gewonnen hätten, müssten wir jetzt umziehen.»

Nächstes Jahr kaufen sie wieder ein Los. Aber Lena sagt schon heute: Das Pferd könnte auch auf dem Balkon wohnen.
""", {"los": "billete de lotería", "pläne": "planes", "million": "millón", "nie": "nunca", "problem": "problema", "pferd": "caballo", "reich": "ricos", "laut": "fuerte", "weint": "llora", "eurer": "(an eurer Stelle: yo que ustedes)", "stelle": "(an eurer Stelle: yo que ustedes)", "zahlen": "números", "moment": "momento", "still": "silencio", "lacht": "se ríe", "lachen": "se ríen", "glück": "(zum Glück: por suerte)", "gewonnen": "ganado", "einmal": "una vez", "ganzen": "(den ganzen Tag: todo el día)", "bergen": "montañas", "allein": "solo", "erst": "(erst mal: primero)", "ganz": "totalmente", "niemand": "nadie", "dritten": "tercer", "stock": "piso", "nächstes": "(nächstes Jahr: el año que viene)", "richtig": "correcto", "familie": "familia", "wieder": "otra vez"},
      [["¿Qué pasa mientras hacen planes?", "se terminan peleando", "se dan cuenta de que ganaron", "se les pierde el billete"],
       ["¿Qué propone la abuela?", "mirar los números antes de discutir", "comprar una casa para todos", "darle el caballo a Lena"],
       ["¿Por qué la madre dice «por suerte»?", "porque no van a tener que mudarse", "porque el billete salió barato", "porque les tocó un premio chico"]],
      [["Lena möchte ein Pferd haben.", R], ["Der Vater möchte am Meer wohnen.", F, "Die Mutter will am Meer wohnen, der Vater in den Bergen."], ["Das Los kostet zehn Euro.", N], ["Die Familie hat gewonnen.", F, "Sie lesen die Zahlen. Keine ist richtig."], ["Tom würde gern allein wohnen.", R]],
      ["Tocá los verbos que imaginan algo", "hätten würde würdest wärst wäre hätte wären müssten könnte"])],
    26: [_l("📢", "Grund dafür ist ein Schaf", "el genitivo (wegen des…, der Anfang der Reise) y las preguntas indirectas con ob, wann, warum", """
Der Zug nach Hannover steht. Niemand weiß, warum er steht und wann er weiterfährt.

Am Anfang der Reise hat jeder auf sein Handy gesehen. Jetzt sieht eine Frau aus dem Fenster. «Wissen Sie, ob wir schon in der Nähe von Göttingen sind?», fragt sie ihren Nachbarn.

Eine Stimme sagt: «Wegen eines Tieres auf der Strecke haben wir etwa dreißig Minuten Verspätung. Grund dafür ist ein Schaf.»

Ein Schaf! Der ganze Wagen lacht. Ein Mann fragt, ob jemand das Schaf sehen kann. Ein Kind möchte wissen, wie das Schaf heißt.

Nach einer Stunde teilt eine alte Frau die Hälfte ihres Kuchens mit einem Studenten. Der Student erklärt ihr, wie man mit dem Handy telefoniert und Fotos schickt. Während der Pause ruft sie ihre Tochter an: «Ich weiß nicht, wann ich ankomme. Aber es ist sehr nett hier!»

Dann sagt die Stimme: «Das Schaf ist gegangen. Wir danken Ihnen und auch dem Schaf.»

Am Ende der Reise sagen alle «Tschüss» und «Alles Gute». Das passiert in deutschen Zügen fast nie. Die Mutter des Kindes fragt sich noch heute, ob das Schaf wirklich da war.
""", {"schaf": "oveja", "weiterfährt": "sigue viaje", "nähe": "(in der Nähe von: cerca de)", "stimme": "voz", "tieres": "animal", "strecke": "vía", "etwa": "más o menos", "minuten": "minutos", "verspätung": "demora", "grund": "motivo", "dafür": "de eso", "ganze": "todo", "wagen": "vagón", "lacht": "se ríe", "jemand": "alguien", "teilt": "comparte", "hälfte": "mitad", "student": "estudiante", "studenten": "estudiante", "erklärt": "explica", "pause": "pausa", "tochter": "hija", "ende": "final", "anfang": "principio", "passiert": "pasa", "zügen": "trenes", "fast": "casi", "nie": "nunca", "wirklich": "de verdad", "deutschen": "alemanes", "gute": "(alles Gute: que te vaya bien)", "telefoniert": "habla por teléfono", "fotos": "fotos", "jeder": "cada uno", "niemand": "nadie", "nachbarn": "el de al lado", "handy": "celular", "steht": "está parado", "stunde": "hora"},
      [["¿Por qué está parado el tren?", "porque hay un animal en la vía", "porque se rompió el motor", "porque el maquinista bajó"],
       ["¿Qué cambia entre los pasajeros?", "empiezan a hablar y a compartir", "se enojan y piden la plata", "se bajan y siguen a pie"],
       ["¿Qué duda le queda a la madre?", "si la oveja existió de verdad", "si llegó en el tren correcto", "si el estudiante era sincero"]],
      [["Am Anfang der Reise haben alle viel gesprochen.", F, "Am Anfang der Reise hat jeder auf sein Handy gesehen."], ["Die alte Frau teilt ihren Kuchen.", R], ["Der Student fährt nach Berlin.", N], ["Das Schaf ist am Ende weg.", R], ["Der Zug war sehr alt.", N]],
      ["Tocá las palabras que meten una pregunta adentro de otra frase", "warum wann ob wie"])],
}
