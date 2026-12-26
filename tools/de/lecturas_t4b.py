# -*- coding: utf-8 -*-
"""La segunda lectura de cada semana de la cuarta temporada del alemán (40 a
52): la vida de todos los días.  Ver lecturas_t1b.py y build_lecturas.py.
"""
from lecturas_t1b import _l, R, F, N

NOMBRES = """
Felix Lena Tom Clara Olga Nowak Hartmann Elsa Kaya Yilmaz Berger Martín Carla Sofía Diego Ana Jonas
Buenos Aires Rosario Córdoba Weber Krause Schulz Dresden Leipzig Köln Bremen Hamburg Berlin
Altendorf Marie Paul Deutschland Deutsche Deutschen Deutsch Argentinien
"""

LECTURAS = {
    40: [_l("🔧", "Es lässt sich fast alles reparieren", "lo que se puede hacer: lässt sich, -bar, ist zu + infinitivo, man", """
Jeden ersten Samstag im Monat riecht es im Gemeindesaal nach Kaffee und verbranntem Kabel. Dann öffnet das Reparaturcafé. Zehn Freiwillige warten mit Schraubenziehern, Nähmaschinen und viel Geduld. Man bringt etwas Kaputtes mit, setzt sich an einen Tisch und repariert es: nicht allein, sondern mit jemandem, der es kann.

Die Regeln hängen an der Tür. «1. Die Hilfe ist kostenlos. 2. Ein Erfolg ist nicht garantierbar. 3. Schrauben sind in die Schachtel zu legen, nicht in die Hosentasche.»

Felix kommt mit seinem Toaster. «Der ist nicht mehr zu retten», sagt er. Der Hersteller hatte ihm geschrieben, das Modell sei nicht reparierbar; ein neues koste nur dreißig Euro.

Frau Hartmann, früher Elektrikerin, setzt die Brille auf. «Nicht reparierbar heißt meistens: nicht aufschraubbar.» Sie zeigt auf den Boden des Geräts. Unten sitzt eine Schraube, die sich mit keinem normalen Werkzeug öffnen lässt. In ihrem Koffer liegt eins, das sich doch eignet.

Innen findet sich eine Menge Krümel und ein Draht, der sich gelöst hat. Das lässt sich in fünf Minuten beheben. Nach sechs Minuten springt eine warme Scheibe Brot in die Luft, und der ganze Saal klatscht. Felix isst sie sofort auf, ohne Butter, vor lauter Freude.

Nicht jede Geschichte geht so aus. Am Nebentisch ist ein Radio nicht mehr zu retten, weil das Ersatzteil nicht mehr erhältlich ist. Trotzdem geht der Besitzer zufrieden nach Hause. «Jetzt weiß ich wenigstens, woran es gestorben ist», sagt er.

An einer Wand wird gezählt. Von hundert Geräten waren im letzten Jahr siebenundsechzig zu retten. Bei zwölf war nur der Stecker nicht in der Steckdose gewesen.

Beim Abschied fragt Felix, was er zu bezahlen habe. «Nichts», sagt Frau Hartmann. «Aber nächsten Monat sitzen Sie auf dieser Seite des Tisches. Toaster können Sie ja jetzt.»
""", {"freiwillige": "voluntarios", "schraubenziehern": "destornilladores", "nähmaschinen": "máquinas de coser", "geduld": "paciencia", "kabel": "cable", "regeln": "reglas", "riecht": "huele", "gemeindesaal": "salón comunitario", "verbranntem": "quemado", "reparaturcafé": "café de reparaciones", "kaputtes": "roto", "garantierbar": "que se puede garantizar", "schrauben": "tornillos", "schachtel": "cajita", "hosentasche": "bolsillo del pantalón", "toaster": "tostadora", "retten": "salvar", "modell": "modelo", "elektrikerin": "electricista", "aufschraubbar": "que se puede destornillar", "butter": "manteca", "lauter": "pura (vor lauter Freude: de pura alegría)", "freude": "alegría", "sofort": "enseguida", "boden": "base", "unten": "abajo", "schraube": "tornillo", "werkzeug": "herramienta", "eignet": "(sich eignet: sirve)", "innen": "adentro", "menge": "montón", "krümel": "migas", "draht": "cable, alambre", "gelöst": "soltado", "scheibe": "rebanada", "klatscht": "aplaude", "nebentisch": "mesa de al lado", "besitzer": "dueño", "wenigstens": "al menos", "woran": "de qué", "gestorben": "muerto", "gezählt": "contado", "stecker": "enchufe (del aparato)", "abschied": "despedida", "meistens": "casi siempre", "beheben": "arreglar", "saal": "salón", "erfolg": "éxito", "hersteller": "fabricante", "siebenundsechzig": "sesenta y siete", "nächsten": "que viene", "ganze": "todo", "luft": "aire", "wand": "pared"},
      [["¿Por qué el fabricante dice que no se arregla?", "porque está hecho para que no se abra", "porque es un modelo muy viejo", "porque le falta un repuesto"],
       ["¿Por qué se va conforme el dueño de la radio?", "porque ahora sabe qué se rompió", "porque le regalaron otra", "porque volvió a funcionar"],
       ["¿Qué le «cobran» a Felix?", "que la próxima vez ayude él", "que deje la tostadora", "que traiga café para todos"]],
      [["Die Hilfe im Reparaturcafé ist kostenlos.", R], ["Frau Hartmann war früher Lehrerin.", F, "Frau Hartmann, früher Elektrikerin, setzt die Brille auf."], ["Zwölf Geräte waren gar nicht kaputt.", R], ["Der Toaster war ein Geschenk.", N], ["Das Radio funktioniert wieder.", F, "Am Nebentisch ist ein Radio nicht mehr zu retten"]],
      ["Tocá las palabras en -bar (lo que se puede) y las formas de lassen", "garantierbar reparierbar aufschraubbar lässt"])],
    41: [_l("🥖", "Der letzte Laden im Dorf", "aufgrund, infolge, trotz, statt, innerhalb, laut + genitivo; ohne … zu y ohne dass", """
Aufgrund sinkender Einnahmen schloss 2019 in Altendorf der letzte Laden. Der Besitzer war 74 und fand niemanden, der ihn übernehmen wollte. Infolge der Schließung gab es innerhalb eines Jahres auch keinen Bäcker, keinen Geldautomaten und keinen Grund mehr, sich auf dem Platz zu treffen.

Angesichts dieser Lage taten die 612 Einwohner etwas Ungewöhnliches: Statt eines Beschwerdebriefs gründeten sie eine Firma. Jeder konnte einen Anteil kaufen, für zweihundert Euro. Laut einer alten Lehrerin war das «der teuerste Liter Milch meines Lebens, aber der beste».

Mittels dieser Anteile kamen innerhalb von vier Monaten 58 000 Euro zusammen. Handwerker aus dem Dorf arbeiteten am Wochenende, ohne eine Rechnung zu schreiben. Die Regale stammten aus einem Schulkeller, die Kasse aus einem Museum. Sie funktioniert, trotz ihres Alters. Statt eines Namens bekam der Laden eine Frage, über die Tür gemalt: «Brauchst du noch was?» Sie gefiel allen, außer dem Lehrer, wegen des kleinen «was».

Am ersten Morgen standen hundert Leute vor der Tür. Am zweiten waren es neun.

«Ein Laden stirbt nicht, weil er schlecht ist», sagt Marie, die Geschäftsführerin. «Er stirbt, ohne dass es jemand merkt, weil alle am Samstag in die Stadt fahren.» Also änderten sie das Konzept. Außerhalb der Öffnungszeiten kommt man jetzt mit einer Karte hinein. Hinter der Kasse stehen zwei Tische, an denen man Kaffee trinken kann, ohne gleich wieder gehen zu müssen. Und einmal pro Woche schneidet dort jemand Haare.

Einem Bericht der Zeitung zufolge macht der Laden inzwischen einen kleinen Gewinn: 1 214 Euro im letzten Jahr. Hinsichtlich der Zukunft ist man trotzdem vorsichtig.

Was sich wirklich verändert hat, steht in keiner Bilanz. Seit es den Laden wieder gibt, weiß man im Dorf, wer krank ist. Wer zwei Tage lang kein Brot holt, bekommt es gebracht.
""", {"namens": "nombre", "gemalt": "pintada", "gefiel": "gustó", "außer": "salvo", "laden": "negocio", "sinkender": "en baja", "schloss": "cerró", "besitzer": "dueño", "schließung": "cierre", "geldautomaten": "cajero automático", "lage": "situación", "taten": "hicieron", "einwohner": "habitantes", "ungewöhnliches": "fuera de lo común", "beschwerdebriefs": "carta de queja", "gründeten": "fundaron", "anteil": "parte, acción", "anteile": "partes", "liter": "litro", "stammten": "venían", "schulkeller": "sótano de la escuela", "alters": "edad", "stirbt": "se muere", "geschäftsführerin": "gerenta", "konzept": "idea, modelo", "öffnungszeiten": "horario de atención", "hinein": "(hineinkommen: entrar)", "schneidet": "corta", "bilanz": "balance", "wirklich": "de verdad", "verändert": "cambiado", "zukunft": "futuro", "merkt": "se da cuenta", "änderten": "cambiaron", "inzwischen": "ya, a esta altura", "zusammen": "(kamen zusammen: se juntaron)", "gleich": "enseguida", "platz": "plaza", "holt": "viene a buscar", "lang": "durante", "grund": "motivo", "einmal": "una vez", "niemanden": "a nadie", "schlecht": "malo", "zweihundert": "doscientos", "laut": "según", "monaten": "meses", "dorf": "pueblo", "haare": "pelo", "kasse": "caja", "teuerste": "más caro", "gebracht": "traído"},
      [["¿Qué hicieron los vecinos en vez de quejarse?", "compraron acciones de un negocio propio", "pidieron un crédito al banco", "convencieron al dueño de volver"],
       ["¿Por qué cambiaron la idea del negocio?", "porque al segundo día no iba casi nadie", "porque la caja vieja se rompió", "porque el diario los criticó"],
       ["¿Cuál es la ganancia que no figura en el balance?", "que se cuidan entre ellos", "que el pan sale más barato", "que volvió el cajero automático"]],
      [["Jeder Anteil kostete zweihundert Euro.", R], ["Am zweiten Tag kamen hundert Leute.", F, "Am zweiten waren es neun."], ["Der Laden verkauft auch Zeitungen.", N], ["Der Laden macht heute einen kleinen Gewinn.", R], ["Die Handwerker haben eine hohe Rechnung geschickt.", F, "Handwerker aus dem Dorf arbeiteten am Wochenende, ohne eine Rechnung zu schreiben."]],
      ["Tocá las preposiciones de causa, tiempo, medio o fuente, «a pesar de» y «en vez de»", "aufgrund wegen infolge innerhalb angesichts statt laut mittels trotz außerhalb zufolge hinsichtlich"])],
    42: [_l("✉️", "Leserbriefe: Vier Tage sind genug?", "contrastar y opinar: während, hingegen, einerseits … andererseits, allerdings, meines Erachtens", """
Am Dienstag haben wir über eine Firma in Bremen berichtet, die nur noch von Montag bis Donnerstag arbeitet, bei gleichem Lohn. Selten haben wir so viele Briefe bekommen. Drei davon drucken wir hier ab.

Endlich! Meines Erachtens ist diese Idee längst fällig. In meiner Abteilung wird freitags ab elf nur noch über das Wochenende geredet. Befürworter der Fünf-Tage-Woche tun gern so, als entstünde Leistung durch Sitzen. Das Gegenteil ist der Fall: Wer ausgeruht ist, macht weniger Fehler. Darüber hinaus hätte ich dann einen Tag für meine Mutter, die Hilfe braucht. Zudem würde an diesem Tag kein Auto von mir auf der Straße stehen, was allen nützt. (Carla M., Bremen)

Und wer pflegt Sie? Einerseits gönne ich jedem seinen freien Freitag. Andererseits arbeite ich in einem Krankenhaus. Während eine Werbeagentur ihre Kunden bis Montag warten lassen kann, können wir unsere Patienten nicht am Donnerstagabend nach Hause schicken. In manchen Berufen lässt sich die Arbeit verdichten, in anderen hingegen nicht: Eine Stunde am Bett bleibt eine Stunde. Ich bin deshalb nicht gegen die Idee. Ich frage mich allerdings, wer sie bezahlt. (Elsa H., Dresden)

Rechnen hilft. Frau H. hat recht, zieht jedoch den falschen Schluss. Gerade weil in der Pflege so viele kündigen, sollte man dort beginnen. Zwar braucht man zunächst mehr Personal, aber jede Kündigung, die man vermeidet, spart Geld. Mein Betrieb mit vierzig Leuten hat es versucht. Im ersten Halbjahr gab es zwar weniger Krankmeldungen, dafür aber mehr Streit um den Montagmorgen. Wir machen dennoch weiter, denn krank zur Arbeit kommt bei uns niemand mehr. (Paul B., Leipzig)

Anmerkung der Redaktion: Auch bei uns wurde diskutiert. Die Hälfte der Kollegen war dafür, die andere Hälfte war am Freitag nicht zu erreichen.
""", {"zunächst": "primero", "nützt": "conviene", "berichtet": "informado", "gleichem": "igual", "lohn": "sueldo", "selten": "pocas veces", "drucken": "(drucken ab: publicamos)", "längst": "hace rato", "fällig": "(ist fällig: ya tendría que haberse hecho)", "abteilung": "sector", "freitags": "los viernes", "geredet": "hablado", "entstünde": "surgiera", "gegenteil": "contrario", "ausgeruht": "descansado", "pflegt": "cuida", "gönne": "(jemandem etwas gönnen: alegrarse de que lo tenga)", "krankenhaus": "hospital", "werbeagentur": "agencia de publicidad", "patienten": "pacientes", "verdichten": "comprimir", "pflege": "cuidado de enfermos", "schluss": "conclusión", "personal": "personal", "halbjahr": "semestre", "krankmeldungen": "licencias por enfermedad", "streit": "peleas", "anmerkung": "nota", "redaktion": "redacción", "erreichen": "(zu erreichen: ubicable)", "kündigung": "renuncia", "kündigen": "renuncian", "versucht": "probado", "gerade": "justamente", "dafür": "a favor; a cambio", "endlich": "por fin", "m": "M.", "b": "B.", "h": "H.", "rechnen": "hacer cuentas", "freien": "libre", "ab": "a partir de (drucken ab: publicamos)", "donnerstagabend": "jueves a la noche", "montagmorgen": "lunes a la mañana", "leistung": "rendimiento", "bett": "cama", "davon": "de esas", "vierzig": "cuarenta", "zieht": "(einen Schluss ziehen: sacar una conclusión)", "hälfte": "mitad", "betrieb": "empresa"},
      [["¿Qué objeta la carta de Dresden?", "que hay trabajos que no se pueden acortar", "que la gente descansaría demasiado", "que los clientes se quejarían"],
       ["¿En qué corrige Paul B. a la señora del hospital?", "en que ahí convendría empezar", "en que ahí no falta personal", "en que ahí nadie renuncia"],
       ["¿Cuál es el chiste de la nota final?", "que media redacción ya no trabaja los viernes", "que media redacción no leyó las cartas", "que media redacción renunció"]],
      [["Carla M. ist für die Vier-Tage-Woche.", R], ["Elsa H. arbeitet in einer Werbeagentur.", F, "Andererseits arbeite ich in einem Krankenhaus."], ["Paul B. hat vierzig Mitarbeiter.", R], ["Die Firma in Bremen verkauft Möbel.", N], ["Im Betrieb von Paul B. gab es mehr Krankmeldungen.", F, "gab es zwar weniger Krankmeldungen"]],
      ["Tocá las palabras que contrastan o conceden", "aber einerseits andererseits während hingegen allerdings jedoch zwar dennoch"])],
    43: [_l("🌫️", "Das hätte man mir sagen sollen", "hätte … sollen / können, als ob, zu … als dass, es sei denn", """
Als ich vor sieben Jahren nach Deutschland kam, bekam ich viele Ratschläge. Nimm eine dicke Jacke mit. Sei pünktlich. Lern den Dativ. Alles richtig, alles nützlich, und ich bin bis heute für die Jacke dankbar. Aber das Wichtigste hätte man mir auch sagen sollen.

«Wir müssen uns mal treffen» ist zum Beispiel kein Termin, sondern ein freundliches Auf Wiedersehen. Ich habe wochenlang gewartet, als ob gleich jemand anrufen würde. Umgekehrt hätte man mir sagen können, dass «Komm Samstag um vier» genau das bedeutet. Ich kam um fünf, mit Wein. Die Torte war aufgegessen, und man sah mich an, als wäre ich von einem Unfall gekommen.

Man hätte mich warnen sollen, dass Schweigen hier nicht unbedingt ein Problem ist. In meinen ersten Monaten redete ich in jede Pause hinein, als müsste ich ein Feuer löschen. Ein Kollege sagte später, er habe sich gefragt, wann ich atme.

Und das Glas! Beim Anstoßen sieht man sich in die Augen. Ich hatte auf die Gläser geschaut, damit nichts passiert. Mein ganzer Tisch war beleidigt, zu höflich allerdings, als dass es jemand gesagt hätte. Ich erfuhr es drei Jahre danach, auf einer Hochzeit.

Aber auch ich hätte manches anders machen können. Ich hätte fragen sollen, statt zu raten. Ich hätte nicht so tun dürfen, als verstünde ich alles. Man sagt nie zu früh «Wie bitte?», es sei denn, man ist gerade beim Zahnarzt.

Inzwischen stehe ich selbst auf der anderen Seite. Letzte Woche ist in unserem Haus eine junge Frau aus Rosario eingezogen. Ich habe ihr eine Liste geschrieben, elf Punkte lang. Sie hat sie höflich gelesen. Dann hat sie gefragt, warum in jeder Dusche ein Abzieher hängt.

Das hätte mir auch mal jemand erklären müssen.
""", {"ratschläge": "consejos", "dicke": "gruesa", "wichtigste": "más importante", "wochenlang": "semanas enteras", "umgekehrt": "al revés", "bedeutet": "significa", "warnen": "avisar, advertir", "schweigen": "silencio", "unbedingt": "necesariamente", "redete": "hablaba", "hinein": "(in jede Pause hinein: en cada pausa)", "löschen": "apagar", "atme": "respiro", "anstoßen": "brindis", "gläser": "copas", "geschaut": "mirado", "beleidigt": "ofendido", "höflich": "amable, educado", "erfuhr": "me enteré", "manches": "algunas cosas", "raten": "adivinar", "eingezogen": "mudado", "punkte": "puntos", "augen": "ojos", "unfall": "accidente", "feuer": "fuego", "gleich": "en cualquier momento", "genau": "exactamente", "pause": "pausa", "hochzeit": "casamiento", "nie": "nunca", "gerade": "justo", "liste": "lista", "zahnarzt": "dentista", "später": "después", "danach": "después", "richtig": "cierto", "beispiel": "ejemplo", "mal": "alguna vez", "aufgegessen": "terminada", "inzwischen": "a esta altura", "nützlich": "útil", "dusche": "ducha", "abzieher": "secador de goma para los vidrios", "monaten": "meses", "ganzer": "toda", "nimm": "llevá", "passiert": "pase"},
      [["¿Qué quería decir en realidad «Wir müssen uns mal treffen»?", "nada concreto: no era una invitación", "que lo iban a llamar esa semana", "que se habían enojado con él"],
       ["¿Por qué se ofendieron en el brindis?", "porque no los miró a los ojos", "porque rompió una copa", "porque brindó con agua"],
       ["¿Qué muestra la pregunta de la chica?", "que siempre queda algo sin explicar", "que no leyó la lista", "que él nunca limpia el baño"]],
      [["Der Erzähler kam mit Wein zur Einladung.", R], ["Die Torte schmeckte sehr gut.", N], ["Der Erzähler hat früher in jede Pause hineingeredet.", R], ["Er erfuhr sofort, warum der Tisch beleidigt war.", F, "Ich erfuhr es drei Jahre danach, auf einer Hochzeit."], ["Die junge Frau arbeitet in einem Büro.", N]],
      ["Tocá los verbos que imaginan lo que no fue", "hätte würde wäre müsste verstünde"])],
    44: [_l("🐻", "Wörtlich übersetzt", "los modismos dentro de una historia: nur Bahnhof verstehen, die Daumen drücken, ins Fettnäpfchen treten", """
Mein Vater spricht kein Deutsch, aber er liebt Wörterbücher. Als er mich zum ersten Mal in Köln besuchte, hatte er eins dabei, so dick wie ein Ziegelstein, und den festen Plan, alles allein zu verstehen.

Am ersten Abend waren wir bei Freunden eingeladen. Ich hatte ihm vorher gesagt, dass am nächsten Tag meine Prüfung war. Lena sagte zu mir: «Ich drücke dir die Daumen!» Mein Vater blätterte. Dann sah er auf meine Hände, ganz besorgt.

Jonas erzählte von seinem Chef. «Der geht mir auf den Keks», sagte er, «aber ehrlich gesagt ist mir das inzwischen wurst.» Mein Vater blätterte schneller. «Gibt es noch etwas zu essen?», flüsterte er auf Spanisch.

Später ging es um die Wohnung, die Jonas fast gekauft hätte, ohne sie zu sehen. «Man kauft doch nicht die Katze im Sack!», rief Lena. Da legte mein Vater das Wörterbuch weg. Er schaute mich an, als wäre ich unter Verrückte geraten.

Ich erklärte ihm alles auf dem Heimweg. Er lachte, bis er stehen bleiben musste. Dann wurde er ernst. «Und wie übersetze ich euch ‹tener la sartén por el mango›?», fragte er. «Die Pfanne am Griff haben?»

«Das würde niemand verstehen.»

«Siehst du», sagte er zufrieden. «Dann stehen sie auch mal auf dem Schlauch.»

Am letzten Abend wollte er sich bei allen bedanken. Er hatte einen Satz vorbereitet, allein, mit dem Ziegelstein. Er stand auf, hob das Glas und sagte langsam und fast ohne Akzent: «Ihr habt alle nicht alle Tassen im Schrank.»

Es wurde sehr still. Dann lachte der ganze Tisch, bis die Gläser wackelten. Er war voll ins Fettnäpfchen getreten, und er war glücklich.

Bis heute glaubt er, es heiße, dass man bei ihnen immer willkommen ist. Ich habe es nie über mich gebracht, den Fehler zu korrigieren. Irgendwie stimmt es ja auch.
""", {"wörterbücher": "diccionarios", "wörterbuch": "diccionario", "dabei": "(hatte dabei: traía)", "dick": "gordo", "ziegelstein": "ladrillo", "festen": "firme", "blätterte": "pasaba las hojas", "besorgt": "preocupado", "flüsterte": "susurró", "spanisch": "castellano", "rief": "exclamó", "weg": "(legte weg: guardó)", "geraten": "ido a parar", "verrückte": "locos", "heimweg": "camino a casa", "ernst": "serio", "pfanne": "sartén", "griff": "mango", "vorbereitet": "preparado", "satz": "frase", "hob": "levantó", "akzent": "acento", "tassen": "(nicht alle Tassen im Schrank haben: estar loco)", "schrank": "(nicht alle Tassen im Schrank haben: estar loco)", "still": "silencio", "wackelten": "temblaban", "glücklich": "feliz", "willkommen": "bienvenido", "gebracht": "(nicht über sich bringen: no animarse a)", "korrigieren": "corregir", "stimmt": "es cierto", "tener": "tener", "la": "la", "sartén": "sartén", "por": "por", "el": "el", "mango": "mango", "eins": "uno", "vorher": "antes", "bedanken": "dar las gracias", "fast": "casi", "inzwischen": "a esta altura", "sack": "bolsa", "prüfung": "examen", "schaute": "miró", "gläser": "copas", "voll": "de lleno", "erklärte": "expliqué", "lachte": "se rió", "irgendwie": "de alguna manera", "nie": "nunca", "ganze": "toda", "wurst": "(das ist mir wurst: me da igual)", "ehrlich": "(ehrlich gesagt: la verdad)"},
      [["¿Por qué el padre le mira las manos a su hijo?", "porque entiende lo de los pulgares al pie de la letra", "porque vio que estaba lastimado", "porque quería ver si temblaba"],
       ["¿Qué les dijo en realidad en el brindis?", "que estaban todos locos", "que siempre eran bienvenidos", "que les faltaban tazas"],
       ["¿Por qué el hijo no lo corrige?", "porque en el fondo le parece verdad", "porque tampoco conoce la frase", "porque el padre se ofendería"]],
      [["Der Vater benutzt ein dickes Wörterbuch.", R], ["Jonas hat eine Wohnung gekauft, ohne sie zu sehen.", F, "die Jonas fast gekauft hätte, ohne sie zu sehen"], ["Der Vater weiß heute, was sein Satz bedeutet.", F, "Bis heute glaubt er, es heiße, dass man bei ihnen immer willkommen ist."], ["Der Vater war drei Wochen in Köln.", N], ["Der ganze Tisch lachte.", R]],
      ["Tocá la palabra con imagen de cada modismo", "daumen keks wurst katze schlauch tassen fettnäpfchen"])],
    45: [_l("🐓", "Betreff: Ihr Hahn", "la carta formal: Sehr geehrte…, hiermit, bezugnehmend, ich bitte Sie … zu, sollten Sie …", """
Betreff: Ihr Hahn

Sehr geehrter Herr Krause,

hiermit wende ich mich an Sie, weil Ihr Hahn seit dem 2. April täglich um 4:40 Uhr kräht. Ich bitte Sie, geeignete Maßnahmen zu ergreifen und mir bis zum 30. April mitzuteilen, wie Sie das Problem zu lösen gedenken.

Mit freundlichen Grüßen
Dr. Weber, Gartenstraße 8

Betreff: Ihr Schreiben vom 21. April

Sehr geehrter Herr Dr. Weber,

Ihr Schreiben habe ich erhalten. Der Hahn heißt Oskar. Er wohnt länger in der Gartenstraße als Sie. Bezüglich der Uhrzeit muss ich Ihnen leider mitteilen, dass er keine Uhr besitzt.

Hochachtungsvoll
H. Krause

Betreff: Zweite Aufforderung

Sehr geehrter Herr Krause,

ich bedauere, noch keine Lösung erhalten zu haben. Sollte sich bis zum 15. Mai nichts ändern, sehe ich mich gezwungen, die zuständige Behörde zu informieren. Als Anlage füge ich eine Liste der Uhrzeiten bei.

Mit freundlichen Grüßen
Dr. Weber

Betreff: Ihre Liste

Sehr geehrter Herr Dr. Weber,

vielen Dank für die Liste. Meine Frau und ich haben sie mit Interesse gelesen. Am 3. Mai hat Oskar demnach gar nicht gekräht. Wir haben daraufhin nachgesehen: Er war krank. Ohne Ihr Schreiben hätten wir es nicht bemerkt. Als Dank erlaube ich mir, zehn Eier beizufügen.

Mit freundlichen Grüßen
Horst Krause

Betreff: Eier

Lieber Herr Krause,

die Eier waren ausgezeichnet. Wie geht es Oskar? Heute Morgen war es so still, dass ich verschlafen habe. Ich wäre Ihnen dankbar, wenn Sie mich kurz informieren könnten.

Viele Grüße
Martin Weber

Betreff: AW: Eier

Lieber Martin,

Oskar kräht wieder, wie du sicher gehört hast. Kommt doch am Sonntag zum Frühstück, deine Frau und du! Um neun. Oder um 4:40 Uhr, falls ihr sowieso wach seid.

Horst

PS: Den Brief an die Behörde kannst du wegwerfen. Mein Sohn arbeitet dort. Er hat ihn uns vorgelesen.
""", {"hahn": "gallo", "kräht": "canta (el gallo)", "gekräht": "cantado (el gallo)", "geeignete": "adecuadas", "ergreifen": "(Maßnahmen ergreifen: tomar medidas)", "gedenken": "(zu lösen gedenken: piensa resolver)", "uhrzeit": "hora", "uhrzeiten": "horarios", "besitzt": "posee", "hochachtungsvoll": "con la mayor consideración (muy formal)", "aufforderung": "intimación", "gezwungen": "obligado", "bei": "(füge bei: adjunto)", "füge": "(füge bei: adjunto)", "beizufügen": "adjuntar", "oskar": "Oskar", "horst": "Horst", "martin": "Martin", "dr": "Dr.", "gartenstraße": "calle Gartenstraße", "h": "H.", "ps": "posdata", "aw": "(AW: respuesta, «Re:»)", "daraufhin": "a raíz de eso", "nachgesehen": "ido a ver", "bemerkt": "notado", "still": "silencioso", "verschlafen": "quedado dormido", "wach": "despiertos", "wegwerfen": "tirar", "vorgelesen": "leído en voz alta", "ausgezeichnet": "excelentes", "zweite": "segunda", "falls": "si", "demnach": "según eso", "gar": "(gar nicht: para nada)", "erlaube": "(erlaube ich mir: me permito)", "sowieso": "de todos modos", "ändern": "cambiar", "liste": "lista", "interesse": "interés", "april": "abril", "sicher": "seguramente", "vielen": "(vielen Dank: muchas gracias)", "eier": "huevos", "problem": "problema", "gehört": "oído"},
      [["¿Qué le contesta Krause sobre el horario?", "que el gallo no tiene reloj", "que el gallo ya no canta", "que él también se despierta a esa hora"],
       ["¿Para qué terminó sirviendo la lista?", "para descubrir que el gallo estaba enfermo", "para hacer la denuncia en la oficina", "para echar al vecino de la calle"],
       ["¿Qué revela la posdata?", "que la carta a la oficina ya se había mandado", "que el hijo de Krause crió al gallo", "que Weber nunca pensó en quejarse"]],
      [["Oskar wohnt schon länger in der Straße als Herr Weber.", R], ["Am 3. Mai hat Oskar zweimal gekräht.", F, "Am 3. Mai hat Oskar demnach gar nicht gekräht."], ["Herr Krause schickt Herrn Weber Eier.", R], ["Herr Weber hat eine Katze.", N], ["Die Behörde hat den Hahn verboten.", N]],
      ["Tocá las palabras que solo van en una carta formal", "geehrter hiermit mitzuteilen mitteilen gedenken bezüglich hochachtungsvoll bedauere beizufügen anlage"])],
    46: [_l("☎️", "Ich ruf ja nur kurz an", "las partículas (ja, doch, mal, halt, eben, wohl, denn, eigentlich) en una charla de verdad", """
«Hallo, Mama. Ich bin's.»

«Clara! Ist denn was passiert?»

«Nein, wieso denn? Ich ruf ja nur kurz an.»

«Du rufst doch sonst immer sonntags an. Heute ist Dienstag.»

«Man kann ja wohl auch mal am Dienstag anrufen.»

«Natürlich, Kind. Ich freu mich doch. Was machst du denn gerade?»

«Nichts. Ich sitze halt so da. Regnet es bei euch eigentlich auch?»

«Schon den ganzen Tag. Dein Vater ist trotzdem im Garten. Er spricht mit den Tomaten, glaube ich. Du kennst ihn ja.»

«Mhm.»

«Clara?»

«Ja?»

«Du bist aber still heute.»

«Ich bin eben müde. Im Büro ist es zurzeit halt ein bisschen viel. Ist ja auch egal.»

«Egal ist das nicht. Hast du denn heute überhaupt schon was gegessen?»

«Mama! Ich bin vierunddreißig!»

«Das ist doch keine Antwort.»

«… Brot.»

«Brot ist ja wohl kein Abendessen. Mach dir doch mal eine Suppe. Im Schrank steht bestimmt noch die mit den Linsen, die ich dir mitgegeben habe.»

«Die hab ich wohl vergessen.»

«Siehst du. Und jetzt sag schon: Wie heißt er?»

«Wer denn? Es gibt keinen Er! Es ist bloß … Ach, ich weiß auch nicht. Manchmal ist die Wohnung halt so leise.»

«Das kenne ich. Als du ausgezogen bist, hat Papa eine Woche lang für drei gedeckt. Aus Versehen, hat er gesagt.»

«Das hast du mir ja nie erzählt!»

«Du hast eben nie gefragt. Weißt du was? Wir kommen am Samstag einfach mal vorbei.»

«Ihr müsst doch nicht extra …»

«Müssen nicht. Dein Vater muss sowieso ein Regal anschauen, irgendwo bei euch in der Nähe.»

«Was denn für ein Regal?»

«Das sucht er noch. Iss jetzt deine Suppe, Kind.»

«Mach ich. Du, Mama?»

«Ja?»

«Schön, dass du drangegangen bist.»

«Ich geh doch immer dran.»
""", {"irgendwo": "en algún lado", "tomaten": "tomates", "wieso": "por qué", "sonst": "normalmente", "sonntags": "los domingos", "natürlich": "claro", "gerade": "ahora", "mhm": "ajá", "zurzeit": "por estos días", "überhaupt": "(überhaupt schon: siquiera)", "linsen": "lentejas", "mitgegeben": "dado para que te llevaras", "bestimmt": "seguro", "ausgezogen": "ido de casa", "gedeckt": "puesto la mesa", "versehen": "(aus Versehen: sin querer)", "einfach": "simplemente", "extra": "a propósito", "anschauen": "mirar", "nähe": "(in der Nähe: cerca)", "drangegangen": "atendido", "dran": "(drangehen: atender)", "vierunddreißig": "treinta y cuatro", "abendessen": "cena", "ach": "ay", "still": "callada", "egal": "(ist egal: no importa)", "leise": "silenciosa", "manchmal": "a veces", "ganzen": "todo", "nie": "nunca", "mama": "mamá", "papa": "papá", "vorbei": "(kommen vorbei: pasamos)", "s": "(ich bin's: soy yo)", "bin's": "(ich bin's: soy yo)", "passiert": "pasado", "ruf": "(ruf an: llamo)", "freu": "(freu mich: me alegro)", "lang": "durante", "bisschen": "(ein bisschen: un poco)", "iss": "comé", "geh": "(geh dran: atiendo)", "suppe": "sopa", "schrank": "alacena", "müde": "cansada", "garten": "jardín"},
      [["¿Qué le pasa a Clara, aunque no lo diga?", "se siente sola", "está enferma", "se peleó con el novio"],
       ["¿Qué cuenta la madre sobre el padre?", "que también extrañó cuando ella se fue", "que se olvidó de su cumpleaños", "que no quiere ir a visitarla"],
       ["¿Qué pasa con el estante?", "es una excusa para ir a verla", "se lo van a regalar a Clara", "ya lo compraron y no entra"]],
      [["Clara ruft normalerweise am Sonntag an.", R], ["Clara hat heute eine Suppe gekocht.", F, "Die hab ich wohl vergessen."], ["Clara hat zwei Schwestern.", N], ["Die Eltern wollen am Samstag kommen.", R], ["Der Vater ist krank.", N]],
      ["Tocá estas partículas: denn, doch, wohl, mal, halt, eben, bloß, eigentlich", "denn doch wohl mal halt eigentlich eben bloß"])],
    47: [_l("📰", "Mann beißt Hund", "el orden de las palabras: qué va primero, qué va al final y dónde se pone nicht", """
In der Redaktion unserer Lokalzeitung hängt ein Satz an der Wand: «Hund beißt Mann ist keine Nachricht. Mann beißt Hund ist eine.» Der Satz ist alt. Neu ist, was unsere Praktikantin letzte Woche darunter geschrieben hat: «Den Mann beißt der Hund. Und jetzt?»

Damit hat sie recht. Im Deutschen entscheidet nicht der Platz, wer wen beißt, sondern der Artikel. «Den Mann» kann ganz vorne stehen und wird trotzdem gebissen. Das ist praktisch, denn nach vorne gehört, worüber man gerade spricht. Nach hinten gehört die Überraschung.

Wie wichtig das ist, lernt man an Überschriften. Am Montag stand bei uns: «Bürgermeister eröffnet nicht den neuen Spielplatz». Fünf Anrufe vor neun Uhr, einer davon aus dem Rathaus. Wer hat ihn dann eröffnet? Und warum nicht er? Gemeint war etwas viel Harmloseres: Er eröffnet ihn noch nicht, weil die Rutsche fehlt. Steht das «nicht» vor dem Spielplatz, so klingt es, als habe er stattdessen etwas anderes eröffnet.

Am Mittwoch dann das Gegenteil: «Nicht die Katze hat die Feuerwehr gerettet». Die Katze hatte niemanden gerettet. Und auch sie selbst war nicht gerettet worden; sie war ganz allein vom Baum gestiegen, während elf Männer zusahen.

Seitdem haben wir eine Regel. Jede Überschrift wird laut vorgelesen, und zwar dreimal, jedes Mal mit einer anderen Betonung. Bedeutet sie dreimal dasselbe, darf sie gedruckt werden. Wenn nicht, beginnt jemand von vorn, meistens der, der sie geschrieben hat.

Die Praktikantin hat inzwischen einen festen Platz bei uns. Zum Abschied vom Praktikum hat sie uns eine Karte geschrieben: «Gelernt habe ich viel. Bezahlt wurde ich nicht. Bleiben möchte ich trotzdem.»

Drei Sätze, und jeder beginnt mit dem, was zählt. Den mittleren Satz haben wir sofort geändert. Den Rest haben wir an die Wand gehängt.
""", {"beißt": "muerde", "gebissen": "mordido", "rathaus": "municipalidad", "davon": "de ellas", "redaktion": "redacción", "lokalzeitung": "diario local", "praktikantin": "pasante", "darunter": "debajo", "vorne": "adelante", "hinten": "atrás", "überraschung": "sorpresa", "überschriften": "titulares", "überschrift": "titular", "bürgermeister": "intendente", "eröffnet": "inaugura, inaugurado", "spielplatz": "plaza de juegos", "anrufe": "llamadas", "gemeint": "(gemeint war: lo que se quería decir era)", "harmloseres": "más inofensivo", "rutsche": "tobogán", "gegenteil": "contrario", "feuerwehr": "bomberos", "gerettet": "rescatado", "gestiegen": "bajado", "zusahen": "miraban", "seitdem": "desde entonces", "vorgelesen": "leído en voz alta", "dreimal": "tres veces", "gedruckt": "impreso", "festen": "fijo", "abschied": "despedida", "praktikum": "pasantía", "zählt": "cuenta, importa", "mittleren": "del medio", "geändert": "cambiado", "rest": "resto", "gehängt": "colgado", "stattdessen": "en su lugar", "baum": "árbol", "allein": "sola", "klingt": "suena", "platz": "lugar", "artikel": "artículo", "bedeutet": "significa", "dasselbe": "lo mismo", "vorn": "(von vorn: de cero)", "meistens": "casi siempre", "regel": "regla", "laut": "en voz alta", "satz": "frase", "sätze": "frases", "wen": "a quién", "deutschen": "alemán", "praktisch": "práctico", "nachricht": "noticia", "mal": "vez", "fehlt": "falta", "inzwischen": "a esta altura", "niemanden": "a nadie", "bezahlt": "pagada", "ganz": "(ganz vorne: bien adelante)", "wichtig": "importante", "anderen": "otro", "sofort": "enseguida"},
      [["¿Qué decide quién muerde a quién en alemán?", "el artículo", "el orden", "el verbo"],
       ["¿Por qué llamaron los lectores el lunes?", "porque el título daba a entender otra cosa", "porque faltaba el tobogán en la plaza", "porque el intendente había renunciado"],
       ["¿Qué quiere decir que cambiaron «la frase del medio»?", "que empezaron a pagarle", "que corrigieron un error de gramática", "que sacaron esa frase de la tarjeta"]],
      [["In «Den Mann beißt der Hund» wird der Mann gebissen.", R], ["Die Feuerwehr hat die Katze gerettet.", F, "Und auch sie selbst war nicht gerettet worden; sie war ganz allein vom Baum gestiegen"], ["Überschriften werden jetzt laut vorgelesen.", R], ["Der Bürgermeister war sehr wütend.", N], ["Die Praktikantin studiert in Leipzig.", N]],
      ["Tocá lo que está en el primer lugar de la oración para darle fuerza (participios e infinitivos)", "gemeint gelernt bezahlt bleiben"])],
    48: [_l("🍽️", "Ein Tisch für eine Person", "adjetivos y sustantivos con preposición: Angst vor, stolz auf, zufrieden mit, gewöhnt an, darauf, dass", """
Früher hatte Diego Angst vor einer einzigen Frage: «Kommt noch jemand?» Der Kellner meinte sie freundlich. Diego hörte darin ein Urteil.

Er war neu in Hamburg, zufrieden mit seiner Arbeit, aber nicht gewöhnt an die Abende. Die Sehnsucht nach den langen Tischen in Córdoba kam immer gegen acht. Also kaufte er etwas im Supermarkt und aß im Stehen, abhängig von der Mikrowelle und eifersüchtig auf jedes beleuchtete Fenster.

Im Februar hatte die Mikrowelle genug von ihm. Es regnete. Diego ging in das kleine Lokal an der Ecke und sagte, bevor der Kellner fragen konnte: «Eine Person. Ich bin mir der Situation bewusst.»

Der Kellner lachte nicht. «Fensterplatz?», fragte er.

Es war schwerer als erwartet. Zehn Minuten lang war Diego überzeugt davon, dass ihn alle ansahen. Dann merkte er, dass niemand Interesse an ihm hatte. Die Leute waren mit sich selbst beschäftigt, mit ihren Handys, mit ihrem Streit. Am Nebentisch saß eine ältere Frau, ebenfalls allein, und aß ihren Fisch mit einer Ruhe, auf die er neidisch war.

«Beim ersten Mal nimmt man ein Buch mit», sagte sie, ohne aufzusehen. «Beim zweiten Mal vergisst man, es zu lesen.»

Er kam wieder. Mit der Zeit freute er sich darauf, für niemanden interessant sein zu müssen. Er hörte zu, er schmeckte, was er aß. Und er war ein wenig stolz darauf, dass der Kellner ihn nun mit Namen begrüßte.

Einsamkeit, denkt er heute, ist die Angst davor, allein zu sein. Hat man sie einmal hinter sich, ist es einfach nur Abendessen.

Neulich setzte sich ein junger Mann an den Nebentisch, das Handy wie eine Mauer vor sich. «Kommt noch jemand?», fragte der Kellner. Der junge Mann wurde rot.

Diego legte sein Buch zur Seite. «Beim ersten Mal nimmt man ein Buch mit», sagte er. «Möchten Sie meins?»
""", {"einzigen": "única", "urteil": "juicio, condena", "stehen": "(im Stehen: parado)", "mikrowelle": "microondas", "beleuchtete": "iluminada", "genug": "(hatte genug: se hartó)", "lokal": "restaurante", "ecke": "esquina", "situation": "situación", "fensterplatz": "mesa junto a la ventana", "schwerer": "más difícil", "erwartet": "esperado", "beschäftigt": "ocupada", "streit": "pelea", "nebentisch": "mesa de al lado", "ebenfalls": "también", "ruhe": "calma", "aufzusehen": "levantar la vista", "wenig": "(ein wenig: un poco)", "nun": "ahora", "namen": "(mit Namen: por su nombre)", "begrüßte": "saludaba", "einsamkeit": "soledad", "abendessen": "cena", "neulich": "hace poco", "mauer": "muralla", "meins": "el mío", "seite": "(zur Seite: a un lado)", "person": "persona", "kellner": "mozo", "darin": "ahí", "merkte": "se dio cuenta", "davor": "a eso", "schmeckte": "saboreaba", "minuten": "minutos", "lang": "durante", "mal": "vez", "lachte": "se rió", "zeit": "(mit der Zeit: con el tiempo)", "handys": "celulares", "fisch": "pescado", "vergisst": "se olvida", "einmal": "una vez", "einfach": "simplemente", "hinter": "detrás de", "niemanden": "nadie", "freute": "(freute sich darauf: esperaba con ganas)", "supermarkt": "supermercado"},
      [["¿Por qué le molestaba la pregunta del mozo?", "porque sentía que lo juzgaban", "porque no entendía el idioma", "porque siempre esperaba a alguien"],
       ["¿Qué descubre la primera noche?", "que nadie se fija en él", "que todos lo están mirando", "que la comida es mala"],
       ["¿Qué hace con el chico del final?", "repite el gesto que tuvieron con él", "le pide que se siente en otra mesa", "le cuenta la historia de su vida"]],
      [["Diego war mit seiner Arbeit unzufrieden.", F, "zufrieden mit seiner Arbeit"], ["Die ältere Frau aß allein.", R], ["Der Kellner kennt Diegos Namen.", R], ["Die ältere Frau war früher Kellnerin.", N], ["Diego las bei seinem ersten Besuch das ganze Buch.", N]],
      ["Tocá los adjetivos que piden una preposición", "zufrieden gewöhnt abhängig eifersüchtig überzeugt neidisch stolz beschäftigt"])],
    49: [_l("🛒", "Warum die andere Schlange immer schneller ist", "el texto académico: es wird angenommen, es handelt sich um, es ist davon auszugehen, in Betracht ziehen", """
Es wird häufig behauptet, man stehe im Supermarkt grundsätzlich in der falschen Schlange. Im Folgenden soll gezeigt werden, dass diese Beobachtung zutrifft, der Schluss daraus jedoch nicht.

Zunächst ist die einfache Rechnung zu nennen. Angenommen, es gibt drei Kassen, und bei keiner ist vorher zu erkennen, wie schnell es geht. Dann beträgt die Wahrscheinlichkeit, die schnellste gewählt zu haben, ein Drittel. Mit anderen Worten: In zwei von drei Fällen ist eine der Nachbarschlangen schneller. Es handelt sich also nicht um Pech, sondern um Statistik.

Darüber hinaus ist die Wahrnehmung in Betracht zu ziehen. Wer überholt, sieht die anderen nur kurz. Wer überholt wird, sieht sie lange. Es ist davon auszugehen, dass man sich an die lange Zeit besser erinnert. Hinzu kommt, dass eine schnelle Schlange kein Ereignis ist. Niemand erzählt zu Hause, er habe heute zügig bezahlt. Gespeichert werden vor allem die Niederlagen, und zwar mit Uhrzeit und Namen des Supermarkts.

Aus diesen Überlegungen ergibt sich ein praktischer Vorschlag, der in vielen Postfilialen und Flughäfen bereits Anwendung findet: eine einzige Schlange für alle Schalter. Die durchschnittliche Wartezeit wird dadurch nicht zwingend kürzer. Es zeigt sich jedoch, dass die Wartenden zufriedener sind, weil niemand mehr überholt werden kann. Offenbar ist nicht das Warten das Problem, sondern der Vergleich.

Einschränkend sei darauf hingewiesen, dass ein wesentlicher Faktor bisher unberücksichtigt blieb: die Person vor einem, die ihr Kleingeld zählt. Hierzu liegen keine zuverlässigen Daten vor. Auch der Einfluss von Kindern, die an der Kasse etwas Süßes entdecken, wäre in einer eigenen Studie zu untersuchen.

Abschließend bleibt festzuhalten: Die Wahl der Kasse ist nahezu bedeutungslos. Der Verfasser dieses Textes hat dies am vergangenen Samstag überprüft. Er stand in der linken Schlange. Die rechte war schneller.
""", {"schlange": "cola, fila", "zunächst": "en primer lugar", "dadurch": "por eso", "gespeichert": "guardadas", "niederlagen": "derrotas", "uhrzeit": "hora", "namen": "nombre", "supermarkts": "supermercado", "süßes": "dulce", "entdecken": "descubren", "eigenen": "propio", "grundsätzlich": "por principio, siempre", "zutrifft": "es cierta", "nennen": "mencionar", "angenommen": "supongamos", "kassen": "cajas", "kasse": "caja", "erkennen": "darse cuenta", "beträgt": "es de", "wahrscheinlichkeit": "probabilidad", "drittel": "tercio", "nachbarschlangen": "filas de al lado", "pech": "mala suerte", "statistik": "estadística", "wahrnehmung": "percepción", "überholt": "pasa, pasado (de adelantarse)", "hinzu": "(hinzu kommt: a eso se suma)", "ereignis": "acontecimiento", "zügig": "con rapidez", "überlegungen": "reflexiones", "postfilialen": "sucursales de correo", "flughäfen": "aeropuertos", "einzige": "única", "wartezeit": "tiempo de espera", "zwingend": "necesariamente", "wartenden": "los que esperan", "vergleich": "comparación", "einschränkend": "como salvedad", "faktor": "factor", "unberücksichtigt": "sin considerar", "kleingeld": "monedas", "hierzu": "sobre esto", "zuverlässigen": "confiables", "vor": "delante de (liegen vor: hay disponibles)", "festzuhalten": "dejar asentado", "nahezu": "casi", "bedeutungslos": "sin importancia", "vergangenen": "pasado", "überprüft": "comprobado", "wahl": "elección", "daten": "datos", "abschließend": "para cerrar", "folgenden": "(im Folgenden: a continuación)", "häufig": "seguido", "rechnung": "cuenta", "worten": "palabras", "zählt": "cuenta", "durchschnittliche": "promedio", "wesentlicher": "esencial", "offenbar": "por lo visto", "bereits": "ya", "schalter": "ventanillas", "verfasser": "autor", "praktischer": "práctica", "problem": "problema", "vorher": "de antemano", "schnellste": "más rápida", "gewählt": "elegido", "einfache": "sencilla", "bisher": "hasta ahora", "person": "persona", "linken": "izquierda", "rechte": "derecha", "supermarkt": "supermercado", "fällen": "casos"},
      [["¿Por qué casi siempre hay una fila más rápida que la tuya?", "porque con tres cajas es lo más probable", "porque uno elige mal cuando está apurado", "porque los cajeros trabajan a ritmos distintos"],
       ["¿Por qué funciona mejor una fila única?", "porque nadie ve que otro se le adelanta", "porque se espera la mitad de tiempo", "porque hace falta menos personal"],
       ["¿Qué tiene de cómico el final?", "el autor también cayó en la fila lenta", "el autor compró en otro supermercado", "el autor no quiso esperar"]],
      [["Eine einzige Schlange macht das Warten immer kürzer.", F, "Die durchschnittliche Wartezeit wird dadurch nicht zwingend kürzer."], ["In zwei von drei Fällen ist eine andere Schlange schneller.", R], ["Der Verfasser stand in der linken Schlange.", R], ["Der Supermarkt des Verfassers hat fünf Kassen.", N], ["Über das Kleingeld gibt es viele Daten.", F, "Hierzu liegen keine zuverlässigen Daten vor."]],
      ["Tocá los verbos y participios de las fórmulas de un trabajo escrito", "behauptet gezeigt nennen angenommen handelt ziehen auszugehen ergibt findet zeigt hingewiesen liegen untersuchen festzuhalten"])],
    50: [_l("✂️", "Der Roman in drei Sätzen", "retomar y conectar: dies, letzterer, was, womit, nämlich, und zwar, kurz gesagt", """
Unser Deutschlehrer, Herr Schulz, hatte eine Leidenschaft: Zusammenfassungen. Sein Prinzip lautete: Was sich nicht kürzen lässt, hat man nicht verstanden. Dies galt für Gedichte, Kochrezepte und Liebesbriefe.

Im letzten Schuljahr kam etwas, womit niemand gerechnet hatte. Wir sollten einen Roman von sechshundert Seiten zusammenfassen, und zwar in drei Sätzen. Es gab zwei Reaktionen. Die einen schimpften, die anderen kürzten. Letztere merkten bald, dass Schimpfen leichter gewesen wäre.

Zunächst schrieb jeder eine Seite. Anschließend strichen wir die Namen, denn die Hauptfigur hieß in jeder Fassung anders, was peinlich war. Danach fielen die Landschaften weg, was niemandem leidtat, und zuletzt die Nebenfiguren. Es blieb etwas Merkwürdiges übrig, nämlich genau das, worüber wir uns stritten. War es nun ein Buch über den Krieg oder eines über einen Vater, der nicht reden kann? Ersteres stand hinten auf dem Umschlag. Letzteres stand nirgends, war aber kaum zu bestreiten.

Eine Mitschülerin, Ana, gab ein einziges Blatt ab. Darauf stand: «Ein Sohn wartet auf ein Wort. Der Vater hat es. Er stirbt damit.» Herr Schulz las es laut vor und sagte lange nichts, was bei ihm selten vorkam.

Im Gegensatz dazu bekam mein Text mehrere rote Striche. «Zu lang», stand am Rand, obwohl es genau drei Sätze waren. Einer davon hatte allerdings elf Kommas, wodurch der Trick auffiel.

Vor Kurzem habe ich Herrn Schulz wiedergetroffen, auf dem Markt, zwischen Kartoffeln und Kohl. Er ist inzwischen über achtzig und erkannte mich sofort, und zwar an den Kommas. Ich fragte ihn, wie es ihm in all den Jahren ergangen sei. Er überlegte kurz.

«Viel gelesen», sagte er. «Gut gegessen. Die richtige Frau.»

Dann sah er auf seinen Einkaufszettel und strich etwas durch. Kurz gesagt: Er hatte seine Hausaufgaben gemacht.
""", {"erkannte": "reconoció", "sofort": "enseguida", "niemandem": "a nadie", "leidtat": "dio pena", "zuletzt": "por último", "nebenfiguren": "personajes secundarios", "leidenschaft": "pasión", "prinzip": "principio", "lautete": "decía", "gedichte": "poemas", "kochrezepte": "recetas de cocina", "liebesbriefe": "cartas de amor", "schuljahr": "año escolar", "sechshundert": "seiscientas", "reaktionen": "reacciones", "schimpften": "protestaron", "schimpfen": "protestar", "merkten": "se dieron cuenta", "strichen": "tachamos", "strich": "(strich durch: tachó)", "durch": "(strich durch: tachó)", "hauptfigur": "protagonista", "hieß": "se llamaba", "fassung": "versión", "peinlich": "vergonzoso", "landschaften": "paisajes", "weg": "(fielen weg: se cayeron)", "fielen": "(fielen weg: se cayeron)", "merkwürdiges": "raro", "übrig": "(blieb übrig: quedó)", "stritten": "peleábamos", "krieg": "guerra", "hinten": "atrás", "umschlag": "tapa", "nirgends": "en ningún lado", "bestreiten": "negar", "mitschülerin": "compañera de clase", "gab": "(gab ab: entregó)", "ab": "(gab ab: entregó)", "blatt": "hoja", "stirbt": "se muere", "laut": "en voz alta", "vorkam": "pasaba", "striche": "marcas", "rand": "margen", "kommas": "comas", "trick": "truco", "auffiel": "se notó", "wiedergetroffen": "vuelto a encontrar", "kohl": "repollo", "ergangen": "(wie es ihm ergangen sei: cómo le había ido)", "einkaufszettel": "lista de las compras", "hausaufgaben": "tarea", "einziges": "única", "selten": "pocas veces", "roman": "novela", "sätzen": "frases", "sätze": "frases", "achtzig": "ochenta", "kürzten": "acortaron", "genau": "exactamente", "namen": "nombres", "wort": "palabra", "ersteres": "lo primero", "letzteres": "lo segundo", "letztere": "estos últimos", "seite": "página", "seiten": "páginas", "reden": "hablar", "galt": "valía", "gerechnet": "(rechnen mit: esperarse)", "zusammenfassen": "resumir", "nun": "entonces", "mehrere": "varias", "richtige": "correcta", "überlegte": "pensó", "kartoffeln": "papas", "markt": "mercado", "danach": "después", "zwischen": "entre", "kurzem": "(vor Kurzem: hace poco)", "inzwischen": "ya", "kürzen": "acortar"},
      [["¿Qué pensaba Herr Schulz sobre resumir?", "que solo se puede si entendiste", "que arruina los buenos libros", "que sirve para no leer"],
       ["¿Por qué quedó mal parado el texto del narrador?", "porque hizo trampa con las comas", "porque escribió más de tres frases", "porque copió el de Ana"],
       ["¿Qué hace Herr Schulz en el mercado?", "resume su propia vida en tres frases", "corrige la lista de un vecino", "se olvida del nombre de su alumno"]],
      [["Der Roman hatte sechshundert Seiten.", R], ["Ana hat zwei Seiten geschrieben.", F, "Eine Mitschülerin, Ana, gab ein einziges Blatt ab."], ["Herr Schulz hat den Roman selbst geschrieben.", N], ["Herr Schulz ist heute über achtzig.", R], ["Ana ist heute Schriftstellerin.", N]],
      ["Tocá estas palabras: dies, womit, wodurch, worüber, nämlich, letztere, letzteres, ersteres", "dies womit letztere nämlich ersteres letzteres wodurch worüber"])],
    51: [_l("🎁", "Ein Regal zum Geburtstag", "los falsos amigos (Regal, Gymnasium, Rente, Firma, Notiz, Artist, brav) en una historia", """
Meine Freundin Sofía lernte Deutsch in Rosario, und zwar schnell. Ihr Geheimnis: Sie vertraute den Wörtern, die sie schon kannte. In Leipzig wurde das zu einem Abenteuer.

Es begann mit Jonas' Geburtstag. Sofía schrieb in die Gruppe: «Ich bringe ein großes Regal mit!» Alle waren beeindruckt. Jonas räumte eine ganze Wand frei. Am Samstag stand sie mit einem kleinen Päckchen vor der Tür und verstand nicht, warum im Zimmer eine so große Lücke war.

Auf der Arbeit sollte sie einen Vertrag unterschreiben. «Hier fehlt noch meine Firma», sagte sie. Der Chef erklärte ihr geduldig, die Firma sei schon da, sie sitze gerade darin.

Beim Mittagessen erzählte sie, ihr Neffe gehe dreimal pro Woche ins Gymnasium. «Nur dreimal?», fragte eine Kollegin streng. «Und die anderen Tage?» – «Da ruht er sich aus.» Danach hielt man die argentinischen Schulen für sehr modern.

Einmal schrieb ihr die Nachbarin: «Unser Hund ist brav.» Sofía ging eine Woche lang nur noch über den Hinterhof. Umgekehrt stellte sie Frau Yilmaz ihren Cousin als «Artist» vor. Er malt Landschaften. Frau Yilmaz wollte wissen, ob er auch auf dem Seil laufe und ob das nicht gefährlich sei.

Am schönsten war die Sache mit der Rente. Sofía suchte ein Zimmer und fragte einen älteren Herrn am Telefon, wie hoch seine Rente sei. Es wurde still in der Leitung. «Das ist eine sehr persönliche Frage», sagte er schließlich. Dann nannte er ihr die Summe, und zwar auf den Cent genau. Sie sprachen eine Stunde. Das Zimmer war längst vergeben, aber sie bekam eine Einladung zum Kaffee.

Heute führt Sofía ein kleines Heft. Auf der ersten Seite steht: «Notiz: keine Nachricht. Nur für mich.»

Jonas hat die Wand übrigens nie wieder zugestellt. Dort hängt jetzt, in einem Rahmen, das Geschenkpapier.
""", {"geheimnis": "secreto", "vertraute": "confiaba en", "abenteuer": "aventura", "beeindruckt": "impresionados", "räumte": "(räumte frei: despejó)", "frei": "(räumte frei: despejó)", "päckchen": "paquetito", "lücke": "hueco", "geduldig": "con paciencia", "mittagessen": "almuerzo", "neffe": "sobrino", "streng": "severa", "ruht": "(ruht sich aus: descansa)", "hielt": "(hielt für: creyó que eran)", "argentinischen": "argentinas", "modern": "modernas", "hinterhof": "patio de atrás", "umgekehrt": "al revés", "cousin": "primo", "vor": "(stellte vor: presentó)", "malt": "pinta", "landschaften": "paisajes", "seil": "cuerda floja", "gefährlich": "peligroso", "leitung": "línea", "persönliche": "personal", "nannte": "dijo", "summe": "suma", "vergeben": "(war vergeben: ya estaba dado)", "längst": "hacía rato", "führt": "lleva", "heft": "cuaderno", "zugestellt": "tapado con muebles", "rahmen": "marco", "geschenkpapier": "papel de regalo", "gruppe": "grupo", "wörtern": "palabras", "übrigens": "por cierto", "genau": "(auf den Cent genau: con centavos)", "cent": "centavo", "still": "silencio", "sache": "asunto", "dreimal": "tres veces", "schließlich": "al final", "einladung": "invitación", "seite": "página", "nie": "nunca", "gerade": "justo", "danach": "después", "darin": "adentro", "erklärte": "explicó", "ganze": "entera", "wand": "pared", "lang": "durante", "jonas": "Jonas", "fehlt": "falta", "telefon": "teléfono", "herrn": "señor", "kannte": "conocía"},
      [["¿Por qué Jonas despejó la pared?", "porque esperaba una estantería", "porque se estaba por mudar", "porque quería pintar"],
       ["¿Por qué Sofía evitaba al perro?", "porque entendió que era furioso", "porque lo escuchó ladrar", "porque la había mordido"],
       ["¿Qué le preguntó sin querer al señor del teléfono?", "cuánto cobraba de jubilación", "cuánto salía el alquiler", "cuántos años tenía"]],
      [["Sofía hat Jonas ein Regal geschenkt.", F, "Am Samstag stand sie mit einem kleinen Päckchen vor der Tür"], ["Der Cousin von Sofía malt Landschaften.", R], ["Sofía hat das Zimmer bekommen.", F, "Das Zimmer war längst vergeben"], ["Der ältere Herr lädt Sofía zum Kaffee ein.", R], ["Der Hund der Nachbarin ist drei Jahre alt.", N]],
      ["Tocá los falsos amigos", "regal firma gymnasium brav artist rente notiz"])],
    52: [_l("🎓", "Fünfzehn Minuten", "todo junto: estilo indirecto, irreales, conectores, pasiva y partículas", """
Um 13:20 Uhr sitzt Martín auf einem Flur, der nach Putzmittel riecht, und wiederholt im Kopf einen Satz: «Meines Erachtens überwiegen die Vorteile.» Neben ihm sitzt eine Frau aus Vietnam und isst einen Apfel, ohne ein Geräusch zu machen. Um 13:35 Uhr ist er dran. Mündliche Prüfung, C1.

Vor neun Jahren sagte er in Buenos Aires seinen ersten deutschen Satz: «Ich bin Martín.» Danach kam lange nichts. Hätte man ihm damals erzählt, dass er eines Tages freiwillig über Vor- und Nachteile von Selbstbedienungskassen sprechen würde, hätte er das Fenster geöffnet und wäre gegangen.

Drinnen sitzen zwei Prüferinnen. Die eine lächelt, die andere schreibt, noch bevor er etwas gesagt hat. Das Thema wird gezogen: «Sollte man Dinge, die man nicht versteht, trotzdem unterschreiben?»

Einerseits, beginnt Martín. Und dann passiert es: Das Wort ist weg. Nicht irgendeins, sondern das, worauf der ganze Satz gebaut war. Früher wäre er rot geworden. Früher hätte er «Entschuldigung» gesagt, vielleicht dreimal.

«Mir fehlt gerade ein Wort», sagt er. «Es ist das Gegenteil von Vertrauen, aber freundlicher.»

«Vorsicht?», fragt die Prüferin, die schreibt. Sie hat aufgehört zu schreiben.

«Vorsicht! Genau.» Und plötzlich ist es keine Prüfung mehr. Er erzählt von einem Mietvertrag, den er unterschrieben hatte, ohne das Kleingedruckte zu lesen, und davon, wie er deshalb zwei Jahre lang jeden zweiten Samstag die Treppe putzen musste. Die Prüferin lacht. Das ist im Protokoll nicht vorgesehen.

Nach fünfzehn Minuten ist es vorbei. Man teile ihm das Ergebnis schriftlich mit, heißt es, es könne sechs Wochen dauern.

Auf dem Flur steht die Frau aus Vietnam auf. «Wie war's denn?», fragt sie.

Martín überlegt. Er könnte sagen, es sei gut gelaufen. Er könnte sagen, er habe ein Wort vergessen.

«Ach», sagt er, «wir haben uns eigentlich nur unterhalten.»

Erst auf der Straße merkt er, was er da gesagt hat. Und dass er es nicht vorher geübt hatte.
""", {"flur": "pasillo", "putzmittel": "producto de limpieza", "riecht": "huele", "kopf": "cabeza", "überwiegen": "pesan más", "geräusch": "ruido", "dran": "(ist dran: le toca)", "mündliche": "oral", "vietnam": "Vietnam", "damals": "en ese entonces", "freiwillig": "por su voluntad", "nachteile": "desventajas", "vorteile": "ventajas", "vor": "delante de, hace (Vor- und Nachteile: ventajas y desventajas)", "selbstbedienungskassen": "cajas de autoservicio", "drinnen": "adentro", "prüferinnen": "examinadoras", "prüferin": "examinadora", "lächelt": "sonríe", "gezogen": "sorteado", "dinge": "cosas", "irgendeins": "una cualquiera", "gebaut": "construida", "dreimal": "tres veces", "gegenteil": "contrario", "vertrauen": "confianza", "vorsicht": "cuidado, cautela", "aufgehört": "dejado", "treppe": "escalera", "putzen": "limpiar", "vorgesehen": "previsto", "vorbei": "terminado", "schriftlich": "por escrito", "gelaufen": "(es sei gut gelaufen: que había salido bien)", "unterhalten": "charlado", "geübt": "practicado", "wiederholt": "repite", "satz": "frase", "eines": "(eines Tages: un día)", "plötzlich": "de repente", "fehlt": "falta", "wort": "palabra", "worauf": "sobre la que", "kleingedruckte": "letra chica", "merkt": "se da cuenta", "erst": "recién", "vorher": "antes", "war's": "(wie war's: cómo fue)", "s": "(wie war's: cómo fue)", "ach": "ah", "passiert": "pasa", "ganze": "toda", "genau": "exacto", "minuten": "minutos", "mietvertrag": "contrato de alquiler", "davon": "de eso", "lang": "durante", "gerade": "justo ahora", "weg": "(ist weg: no está)", "thema": "tema", "prüfung": "examen", "deutschen": "alemana", "deshalb": "por eso", "gegangen": "ido"},
      [["¿Qué hace Martín cuando se le va la palabra?", "la explica con otras", "pide perdón tres veces", "cambia de tema"],
       ["¿Qué señal hay de que dejó de ser un examen?", "la examinadora deja de escribir y se ríe", "le permiten usar el diccionario", "termina antes de los quince minutos"],
       ["¿De qué se da cuenta en la calle?", "de que habló sin haberlo preparado", "de que la palabra era otra", "de que se dejó algo en el pasillo"]],
      [["Martín hat vor neun Jahren angefangen, Deutsch zu lernen.", R], ["Eine Prüferin hilft Martín mit dem Wort.", R], ["Das Ergebnis bekommt Martín sofort.", F, "es könne sechs Wochen dauern"], ["Die Frau aus Vietnam wohnt in Berlin.", N], ["Martín hatte den Mietvertrag genau gelesen.", F, "ohne das Kleingedruckte zu lesen"]],
      ["Tocá los verbos que imaginan o que cuentan lo que dijo otro", "hätte würde wäre teile könne könnte sei habe"])],
}
