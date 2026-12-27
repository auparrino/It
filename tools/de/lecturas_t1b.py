# -*- coding: utf-8 -*-
"""La segunda lectura de cada semana de la primera temporada del alemán (2 a
13): la vida de todos los días.  La primera, la de historia, filosofía y
política, está en lecturas_t1.py; el formato, en build_lecturas.py.
"""


def _l(emoji, title, grammar, text, gloss, qs, vf, hunt):
    """qs: [pregunta, la buena, otra, otra]; la buena cambia de lugar sola."""
    out = []
    for i, (q, bien, a, b) in enumerate(qs):
        k = (i + len(title)) % 3
        o = [a, b]
        o.insert(k, bien)
        out.append([q, o, bien])
    return {"emoji": emoji, "title": title, "tema": "vida", "grammar": grammar, "text": text, "gloss": gloss,
            "questions": out, "vf": vf, "hunt": {"label": hunt[0], "targets": hunt[1].split()}}


NOMBRES = """
Marta Paul Rosario Berlin Kantstraße Weber Yilmaz Schmidt Nowak Argentinien
Pablo Anna Köln Mozart Olga Kaya Bello Julia Carla Córdoba Krause Martín Jonas
Schulz Tom Erika Deutschland Buenos Aires Lena Diego Hamm Düsseldorf Clara Inés
"""

R, F, N = "richtig", "falsch", "steht nicht im Text"

LECTURAS = {
    2: [_l("🔔", "Zwanzig Klingeln", "sein, heißen, wohnen y kommen; du y Sie; las preguntas con W", """
Marta kommt aus Rosario, aber heute ist sie in Berlin. Paul wohnt hier, in der Kantstraße 12. Aber wo? Hier sind zwanzig Klingeln und keine Nummern. Nur Namen: «Weber», «Yilmaz», «Schmidt», «Nowak» …

Paul ist ein Vorname. Marta schreibt: «Hallo, Paul! Ich bin hier. Wie heißt du?»

Paul schreibt: «Ich heiße Paul!»

Marta schreibt: «Ja, ja! Und der Nachname?»

«Ach so! Nowak.»

Eine Frau ist auch da. «Guten Tag! Wer sind Sie?»

«Guten Tag! Ich bin Marta. Ich komme aus Argentinien. Und Sie? Wohnen Sie hier?»

«Ja. Ich bin Frau Schmidt. Willkommen in Berlin!»
""", {"klingeln": "timbres", "keine": "ningún (keine Nummern: ningún número)", "nummern": "números", "nur": "solo", "namen": "nombres",
      "vorname": "nombre de pila", "nachname": "apellido", "schreibt": "escribe", "ach": "(ach so!: ¡ah, claro!)", "da": "ahí", "willkommen": "bienvenida", "der": "(in der: en la)", "aber": "pero", "heute": "hoy", "auch": "también", "eine": "una", "ein": "un"},
      [["¿Por qué Marta no sabe qué timbre tocar?", "porque los timbres solo tienen apellidos", "porque los timbres solo tienen números", "porque los timbres no tienen nada escrito"],
       ["¿Cómo se llama Paul de apellido?", "Nowak", "Weber", "Schmidt"],
       ["¿Quién es la señora de la puerta?", "alguien que vive en la casa", "la mamá de Paul", "una amiga de Marta"]],
      [["Marta kommt aus Berlin.", F, "Marta kommt aus Rosario"], ["Frau Schmidt wohnt in der Kantstraße.", R], ["Paul ist Student.", N], ["Paul heißt Paul Nowak.", R], ["Frau Schmidt kommt aus Köln.", N]],
      ["Tocá las formas de sein (ser y estar)", "ist sind bin"])],
    3: [_l("🏷️", "Überall Zettel", "der / die / das, ein / eine, kein / keine y el plural", """
Pablo ist Student. Hier ist ein Tisch, und hier ist ein Zettel: «der Tisch». Die Lampe? «die Lampe». Das Buch? «das Buch». Überall sind Zettel. Auch die Stühle, die Bücher und die Tür haben Zettel.

Heute ist Anna da. Sie ist eine Freundin und kommt aus Köln.

«Was ist das?», fragt Anna.

«Das ist eine Tür.»

«Ja, aber der Zettel ist falsch! Das ist kein ‹der›. Das ist ‹die Tür›.»

«Oh!»

Mozart ist auch da. Mozart ist kein Mann und kein Kind. Mozart ist eine Katze. Und das hier? Ein Zettel! «die Katze».

«Der Zettel ist richtig!», sagt Anna.
""", {"überall": "por todos lados", "zettel": "papelito, papelitos", "falsch": "mal, equivocado", "richtig": "bien, correcto", "fragt": "pregunta", "sagt": "dice", "katze": "gata", "da": "acá, presente", "haben": "tienen", "aber": "pero", "heute": "hoy", "oh": "oh"},
      [["¿Para qué son los papelitos?", "para aprender el artículo de cada cosa", "para encontrar las cosas que se pierden", "para saber de quién es cada cosa"],
       ["¿Qué papelito está mal?", "el de la puerta", "el de la mesa", "el de la gata"],
       ["¿Quién es Mozart?", "la gata", "el vecino", "un nene"]],
      [["Der Zettel für die Tür ist falsch.", R], ["Anna kommt aus Berlin.", F, "Sie ist eine Freundin und kommt aus Köln."], ["Die Lampe ist neu.", N], ["Mozart ist ein Kind.", F, "Mozart ist kein Mann und kein Kind."], ["Die Katze ist fünf Jahre alt.", N]],
      ["Tocá las formas de «un» y «ningún» (ein, eine, kein)", "ein eine kein"])],
    4: [_l("🐕", "Ein Hund für zwei", "haben, el presente regular y el acusativo: einen Hund, keinen Hund, ihn", """
Im Supermarkt hängt ein Zettel: «Haben Sie einen Hund und keine Zeit? Ich habe Zeit und keinen Hund! Olga».

Olga ist siebzig. Sie hat eine Schwester, einen Bruder und viel Zeit. Einen Hund hat sie nicht. Die Wohnung ist zu klein.

Herr Kaya hat einen Hund: Bello. Herr Kaya arbeitet viel und hat keine Frau und keine Kinder. Er findet den Zettel und fragt Olga: «Kennen Sie Bello? Er ist sehr nett!»

Heute kennt Olga ihn gut. Sie hat immer noch keinen Hund. Aber sie besucht Bello jeden Tag, und Bello liebt sie. Und Herr Kaya? Er hat jetzt Zeit, und er hat eine Freundin im Haus.
""", {"im": "en el, en la", "aber": "pero", "supermarkt": "supermercado", "hängt": "cuelga, hay colgado", "zettel": "papelito, aviso", "siebzig": "setenta", "zu": "demasiado", "klein": "chica", "findet": "encuentra", "fragt": "pregunta a", "heute": "hoy", "immer": "(immer noch: todavía)", "noch": "(immer noch: todavía)", "besucht": "visita", "jeden": "cada (jeden Tag: todos los días)", "jetzt": "ahora", "gut": "bien", "viel": "mucho", "kennt": "conoce"},
      [["¿Qué ofrece Olga en el papelito?", "cuidar un perro ajeno", "vender su perro", "limpiar departamentos"],
       ["¿Por qué Olga no tiene un perro propio?", "porque vive en un lugar chico", "porque los perros le dan miedo", "porque trabaja todo el día"],
       ["¿Qué cambia para Herr Kaya?", "gana tiempo y una amiga", "se queda sin su perro", "consigue otro trabajo"]],
      [["Olga hat jetzt einen Hund.", F, "Sie hat immer noch keinen Hund."], ["Herr Kaya hat drei Kinder.", F, "Herr Kaya arbeitet viel und hat keine Frau und keine Kinder."], ["Olga hat eine Schwester.", R], ["Bello ist zwei Jahre alt.", N], ["Herr Kaya arbeitet viel.", R]],
      ["Tocá las palabras que cambiaron porque dicen lo que alguien tiene o conoce (acusativo masculino)", "einen keinen den ihn"])],
    5: [_l("🍾", "Leere Flaschen sind Geld", "los números, los precios y kosten", """
Ein Wasser kostet neunundzwanzig Cent. Julia kauft eine Flasche und bezahlt vierundfünfzig Cent. Warum? Die Flasche kostet auch Geld: fünfundzwanzig Cent. Das ist das «Pfand».

Ist die Flasche leer? Julia bringt die Flasche zum Supermarkt, und der Automat gibt das Geld zurück. Eine Flasche Bier bringt acht Cent, eine Flasche Wasser fünfundzwanzig.

Heute hat Julia zwanzig Flaschen Wasser und zehn Flaschen Bier. Was macht das? Fünf Euro und achtzig Cent! Sie kauft ein Brot und zwei Brötchen.

Leere Flaschen sind in Deutschland kein Müll. Viele Menschen haben nicht viel Geld und sammeln Flaschen. Vier Flaschen, ein Euro.
""", {"flasche": "botella", "flaschen": "botellas", "leer": "vacía", "leere": "vacías", "pfand": "seña, depósito que te devuelven", "bringt": "lleva (bringt acht Cent: da ocho centavos)", "zum": "al", "supermarkt": "supermercado", "automat": "máquina", "gibt": "(gibt zurück: devuelve)", "zurück": "(gibt zurück: devuelve)", "müll": "basura", "menschen": "personas", "sammeln": "juntan", "geld": "plata", "bezahlt": "paga", "warum": "por qué", "viele": "muchas", "heute": "hoy", "cent": "centavos", "kauft": "compra", "auch": "también"},
      [["¿Por qué Julia paga más de lo que cuesta el agua?", "porque paga también la botella", "porque paga también un impuesto", "porque compra dos botellas"],
       ["¿Cuánto le devuelven hoy a Julia?", "5,80 euros", "5,40 euros", "8,50 euros"],
       ["¿Por qué hay gente que junta botellas?", "porque necesita la plata", "porque cuida el medio ambiente", "porque la ciudad les paga un sueldo"]],
      [["Eine leere Flasche Bier bringt fünfundzwanzig Cent.", F, "Eine Flasche Bier bringt acht Cent"], ["Julia kauft heute ein Brot.", R], ["Julia hat heute dreißig Flaschen.", R], ["Der Supermarkt ist am Sonntag offen.", N], ["Das Brot kostet drei Euro.", N]],
      ["Tocá los números escritos en letras, del dos en adelante", "neunundzwanzig vierundfünfzig fünfundzwanzig acht zwanzig zehn fünf achtzig zwei vier"])],
    6: [_l("🤫", "Heute ist Sonntag!", "los verbos que cambian la vocal (schläft, isst, liest, spricht), los días y la hora", """
Es ist Sonntag, zehn Uhr. Carla kommt aus Córdoba und wohnt jetzt in Köln. Sie putzt die Wohnung und hört Musik, sehr laut.

Um Viertel nach zehn ist Herr Krause da, der Nachbar. Er spricht leise: «Guten Morgen! Heute ist Sonntag.»

«Ja», sagt Carla, «am Montag arbeite ich.»

«Am Sonntag ist hier Ruhe. Meine Frau schläft bis elf.»

Oh! Am Sonntag putzt man nicht, und die Supermärkte sind zu. Was macht Carla? Sie liest ein Buch, sie isst Nudeln, und um zwei fährt sie Fahrrad.

Um halb vier ist Herr Krause wieder da. Er spricht sehr laut: «Kaffee und Kuchen, bei uns! Jetzt!» Carla isst drei Stück.
""", {"putzt": "limpia", "hört": "escucha", "laut": "fuerte, a todo volumen", "leise": "bajito", "viertel": "cuarto (Viertel nach zehn: diez y cuarto)", "nach": "(Viertel nach zehn: diez y cuarto)", "nachbar": "vecino", "ruhe": "silencio", "man": "uno (putzt man nicht: no se limpia)", "supermärkte": "supermercados", "zu": "cerrados", "nudeln": "fideos", "wieder": "otra vez", "bei": "(bei uns: en casa)", "uns": "(bei uns: en casa)", "stück": "porciones", "bis": "hasta", "da": "ahí", "sagt": "dice", "jetzt": "ahora", "oh": "ah", "fahrrad": "bicicleta"},
      [["¿Qué hace mal Carla?", "hace ruido un domingo", "invita gente un domingo", "se levanta tarde un domingo"],
       ["¿Por qué habla bajito Herr Krause?", "porque su mujer duerme", "porque está enfermo", "porque le da vergüenza"],
       ["¿A qué vuelve Herr Krause a la tarde?", "a invitarla a tomar café", "a quejarse otra vez", "a pedirle un disco"]],
      [["Um halb vier isst Carla Kuchen.", R], ["Frau Krause schläft am Sonntag bis zehn.", F, "Meine Frau schläft bis elf."], ["Carla fährt um zwei Fahrrad.", R], ["Herr Krause kommt aus Köln.", N], ["Am Montag schläft Carla lange.", F, "am Montag arbeite ich"]],
      ["Tocá los verbos que cambiaron la vocal", "spricht schläft liest isst fährt"])],
    7: [_l("🚦", "Drei Uhr nachts", "los verbos modales (dürfen, müssen, können, wollen) y el infinitivo al final", """
Es ist drei Uhr nachts in Berlin. Die Straße ist leer: kein Auto, kein Fahrrad, kein Bus. Aber die Ampel ist rot.

Ein Mann steht da und wartet. Martín kommt aus Buenos Aires und will nicht warten.

«Darf ich gehen?», fragt er.

«Nein. Bei Rot muss man warten.»

«Aber hier kann man alles sehen! Da ist kein Auto!»

«Kinder können uns sehen», sagt der Mann.

«Kinder? Um drei Uhr nachts?»

Der Mann möchte etwas sagen, aber er sagt nichts. Bei Rot muss man in Deutschland fünf Euro bezahlen, wenn man geht. Jetzt ist die Ampel grün. Der Mann lacht: «Jetzt dürfen Sie!»
""", {"nachts": "de la noche", "bus": "colectivo", "bezahlen": "pagar", "leer": "vacía", "ampel": "semáforo", "rot": "rojo", "grün": "verde", "steht": "está parado", "da": "ahí", "bei": "(bei Rot: con el semáforo en rojo)", "wenn": "si", "lacht": "se ríe", "fragt": "pregunta", "sagt": "dice", "etwas": "algo", "nichts": "nada", "alles": "todo", "uns": "a nosotros", "man": "uno, la gente", "straße": "calle", "wartet": "espera", "warten": "esperar"},
      [["¿Por qué Martín quiere cruzar?", "porque no viene nadie", "porque está apurado", "porque el semáforo no anda"],
       ["¿Qué razón da el hombre para esperar?", "que los puede ver un chico", "que los puede ver la policía", "que puede venir un auto"],
       ["¿Qué pasa si cruzás en rojo?", "pagás cinco euros", "vas a la comisaría", "te sacan el documento"]],
      [["Martín möchte warten.", F, "Martín kommt aus Buenos Aires und will nicht warten."], ["Die Straße ist leer.", R], ["Der Mann wohnt in Berlin.", N], ["Bei Rot darf man in Deutschland gehen.", F, "Bei Rot muss man warten."], ["Der Mann hat zwei Kinder.", N]],
      ["Tocá las formas de poder, tener que y querer", "will darf muss kann können möchte dürfen"])],
    8: [_l("📅", "In drei Wochen, um halb fünf", "los verbos separables (anrufen, mitkommen, vorhaben, aufstehen) y la hora", """
Martín ruft Jonas an: «Ich gehe jetzt einen Kaffee trinken. Kommst du mit?»

«Jetzt? Das geht leider nicht. Warte, ich sehe nach …» Jonas macht den Kalender auf. «Am Montag lerne ich, am Mittwoch kaufe ich ein, und am Samstag lädt meine Schwester mich ein. Hast du in drei Wochen Zeit? Am Donnerstag, um halb fünf?»

In drei Wochen! Martín schreibt den Termin nicht auf.

Drei Wochen später sieht Martín zu Hause fern. Es ist Donnerstag, vier Uhr dreißig. Es klingelt.

«Hallo!», sagt Jonas. «Es ist halb fünf. Ich bringe Kuchen mit!»

Martín macht schnell Kaffee. Der Nachmittag ist sehr schön, und um sieben holt Jonas den Kalender: «Wann treffen wir uns wieder?»
""", {"nach": "(ich sehe nach: me fijo)", "sehe": "(ich sehe nach: me fijo)", "macht": "(macht auf: abre)", "kalender": "agenda", "termin": "cita", "schreibt": "(schreibt auf: anota)", "auf": "(macht auf: abre; schreibt auf: anota)", "später": "después", "klingelt": "suena el timbre", "bringe": "(bringe mit: traigo)", "holt": "va a buscar", "wieder": "de nuevo", "schnell": "rápido", "geht": "(das geht nicht: no se puede)", "sagt": "dice", "wochen": "semanas", "warte": "esperá", "nachmittag": "tarde"},
      [["¿Qué quiere hacer Martín?", "tomar un café enseguida", "tomar un café el jueves", "ver una película"],
       ["¿Qué hace Martín con la cita?", "no la anota y se la olvida", "la cambia para otro día", "la anota en la agenda"],
       ["¿Cómo llega Jonas?", "puntual y con torta", "media hora tarde", "puntual y sin avisar nada"]],
      [["Jonas hat heute Zeit.", F, "«Jetzt? Das geht leider nicht."], ["Am Mittwoch kauft Jonas ein.", R], ["Jonas kommt um vier.", F, "Es ist halb fünf."], ["Martín sieht einen Film mit Jonas.", N], ["Jonas bringt Kuchen mit.", R]],
      ["Tocá los pedacitos que se separaron del verbo", "an mit nach auf ein fern"])],
    9: [_l("📌", "Sechs Zettel", "el imperativo: Machen Sie…, nehmt…, komm…, gib mir…", """
Zettel 1: «An alle Nachbarn! Machen Sie bitte die Tür zu! Es ist kalt! Familie Schulz, erster Stock.»

Zettel 2: «Liebe Familie Schulz! Seien Sie bitte leise! Es ist jeden Abend laut! Zweiter Stock.»

Zettel 3: «Hallo, zweiter Stock! Nehmt eure Fahrräder aus dem Flur! Oder fahrt mit dem Bus! Tom, dritter Stock.»

Zettel 4: «Tom! Lies Zettel 2! Du bist auch laut!»

Zettel 5: «Seid doch nett! Kommt alle am Freitag um sieben! Es gibt Suppe. Bringt bitte Stühle mit! Oma Erika, vierter Stock.»

Zettel 6: «Liebe Erika, vielen Dank! Gib mir bitte das Rezept! Und komm auch mal zu mir! Tom.»
""", {"zettel": "papelito, nota", "stock": "piso", "erster": "primer", "zweiter": "segundo", "dritter": "tercer", "vierter": "cuarto", "familie": "familia", "kalt": "(es ist kalt: hace frío)", "laut": "ruidoso", "bringt": "traigan (bringt mit)", "leise": "sin ruido", "liebe": "querida", "jeden": "cada", "flur": "pasillo", "eure": "sus (de ustedes)", "rezept": "receta", "doch": "(seid doch nett: a ver si son amables)", "mal": "(komm auch mal: vení alguna vez)", "alle": "todos", "zu": "(machen Sie zu: cierren)", "vielen": "(vielen Dank: muchas gracias)", "dank": "(vielen Dank: muchas gracias)", "nachbarn": "vecinos", "oma": "abuela", "suppe": "sopa"},
      [["¿Qué les molesta a los del segundo piso?", "el ruido de la familia Schulz", "las bicicletas del pasillo", "el frío que entra por la puerta"],
       ["¿Cómo arregla la pelea Erika?", "los invita a todos a comer", "escribe las reglas de la casa", "llama al dueño del edificio"],
       ["¿Qué le pide Tom a Erika?", "la receta de la sopa", "una silla para el viernes", "que no haga ruido"]],
      [["Familie Schulz wohnt im ersten Stock.", R], ["Am Freitag gibt es Pizza.", F, "Es gibt Suppe."], ["Erika hat einen Hund.", N], ["Tom möchte das Rezept haben.", R], ["Der zweite Stock hat ein Auto.", N]],
      ["Tocá los verbos que piden algo", "machen seien nehmt fahrt lies seid kommt bringt gib komm"])],
    10: [_l("🗝️", "Zimmer frei", "los posesivos (unser, dein, ihr), es gibt y el adjetivo después de ist", """
«Unsere WG sucht dich! Wir sind drei: Lena, ihr Hund und ich, Tom. Unsere Wohnung ist alt, aber gemütlich. Dein Zimmer ist klein und hell. Es gibt ein Bett und einen Schrank, aber keinen Tisch. Die Miete: 380 Euro warm.»

Carla schreibt, und am Dienstag sieht sie die Wohnung.

Lena zeigt alles: «Das ist unsere Küche. Hier ist mein Regal, das ist Toms Regal, und das ist dein Regal. Das Bad ist klein. Einen Balkon gibt es leider nicht.»

Der Hund sucht seinen Ball, und Carla findet ihn im Schrank. Jetzt liebt der Hund Carla.

Am Abend schreibt Tom: «Elf Leute möchten das Zimmer. Aber unser Hund sagt, das Zimmer ist dein Zimmer!»
""", {"wg": "departamento compartido", "warm": "con gastos incluidos", "zeigt": "muestra", "alles": "todo", "ball": "pelota", "leute": "personas", "sagt": "dice", "ihr": "su (de ella)", "regal": "estante", "sucht": "busca", "findet": "encuentra", "leider": "lamentablemente", "schreibt": "escribe", "liebt": "quiere", "hund": "perro"},
      [["¿Qué le falta a la pieza?", "una mesa", "una cama", "luz"],
       ["¿Qué hace Carla cuando visita el departamento?", "encuentra la pelota del perro", "cocina con Lena", "firma el contrato"],
       ["¿Por qué eligen a Carla?", "porque al perro le gustó", "porque paga más que los otros", "porque llegó primera"]],
      [["Die Wohnung ist neu.", F, "Unsere Wohnung ist alt, aber gemütlich."], ["Es gibt einen Balkon.", F, "Einen Balkon gibt es leider nicht."], ["Lena hat einen Hund.", R], ["Carla arbeitet in Köln.", N], ["Das Zimmer ist hell.", R]],
      ["Tocá los posesivos (mi, tu, su, nuestro)", "unsere ihr dein mein seinen unser"])],
    11: [_l("📦", "Wer hat mein Paket?", "el Perfekt con haben (hat geklingelt, hat genommen, habe gefragt)", """
Am Montag hat der Postbote geklingelt, aber Clara hat gearbeitet. Am Abend hat sie einen Zettel gefunden: «Ihr Nachbar hat das Paket angenommen.» Welcher Nachbar? Das hat der Postbote nicht geschrieben.

Clara hat zuerst im ersten Stock gefragt. Herr Kaya hat das Paket nicht gesehen, aber er hat Tee gemacht. Im zweiten Stock hat Olga viel erzählt und Kuchen gebracht. Im dritten Stock hat ein Student Musik gemacht, und Clara hat eine Stunde zugehört.

Im vierten Stock hat eine Frau gelacht: «Ich habe Ihr Paket!»

Drei Jahre hat Clara hier gewohnt, und an einem Abend hat sie alle Nachbarn kennengelernt. Im Paket? Nur eine Lampe. Clara hat sie nie gebraucht.
""", {"paket": "paquete", "postbote": "cartero", "geklingelt": "tocado el timbre", "zettel": "papelito", "angenommen": "recibido (en nombre de otro)", "welcher": "qué, cuál", "zuerst": "primero", "ersten": "primer", "zweiten": "segundo", "dritten": "tercer", "vierten": "cuarto", "stock": "piso", "erzählt": "contado", "gebracht": "traído", "stunde": "hora", "zugehört": "escuchado", "gelacht": "reído", "kennengelernt": "conocido", "nie": "nunca", "gewohnt": "vivido", "gebraucht": "necesitado, usado", "nur": "solo", "nachbar": "vecino", "nachbarn": "vecinos", "student": "estudiante", "einem": "(an einem Abend: en una noche)"},
      [["¿Por qué Clara va piso por piso?", "porque el papelito no dice qué vecino lo tiene", "porque el cartero se equivocó de edificio", "porque quiere invitar a todos los vecinos"],
       ["¿Qué pasa en el tercer piso?", "Clara se queda oyendo música", "Clara come torta", "nadie le abre a Clara"],
       ["¿Qué fue lo mejor de esa noche?", "conocer a los vecinos", "recuperar la lámpara", "terminar el trabajo"]],
      [["Der Postbote hat am Montag geklingelt.", R], ["Herr Kaya hat das Paket angenommen.", F, "Herr Kaya hat das Paket nicht gesehen"], ["Die Lampe hat 50 Euro gekostet.", N], ["Clara hat drei Jahre hier gewohnt.", R], ["Der Student hat Gitarre gespielt.", N]],
      ["Tocá los verbos que cierran la frase en pasado", "geklingelt gearbeitet gefunden angenommen geschrieben gefragt gesehen gemacht erzählt gebracht zugehört gelacht gewohnt kennengelernt gebraucht"])],
    12: [_l("🚆", "Ein Zug, zwei Züge", "el Perfekt con sein (bin gefahren, ist gekommen) y war / hatte", """
Letztes Jahr ist Diego mit dem Zug von Berlin nach Köln gefahren. Der Zug war lang, und Diego hatte Hunger. Er ist aufgestanden und hat im Zug ein Brötchen gegessen. Seine Tasche ist in Wagen 23 geblieben.

In Hamm ist etwas passiert: Aus einem Zug sind zwei geworden! Ein Teil ist nach Köln gefahren, der andere nach Düsseldorf. Diego war im falschen Teil. Seine Tasche ist allein nach Köln gereist.

In Düsseldorf ist er sofort ausgestiegen und hat die Bahn angerufen. Eine Frau in Wagen 23 hatte die Tasche schon.

Eine Stunde später ist Diego in Köln angekommen. Die Frau war noch da, mit der Tasche. «Das ist mir auch schon passiert», hat sie gesagt.
""", {"wagen": "vagón", "tasche": "bolso", "teil": "parte", "andere": "otra", "falschen": "equivocada", "einem": "un", "geworden": "(sind geworden: se hicieron)", "gereist": "viajado", "sofort": "enseguida", "ausgestiegen": "bajado", "später": "después", "noch": "todavía", "mir": "a mí", "allein": "solo", "bahn": "empresa de trenes", "gesagt": "dicho", "etwas": "algo", "stunde": "hora", "angerufen": "llamado por teléfono", "aufgestanden": "levantado", "schon": "ya"},
      [["¿Por qué se levanta Diego?", "porque tiene hambre", "porque llegó a su estación", "porque busca su bolso"],
       ["¿Qué pasa en Hamm?", "el tren se divide en dos", "el tren se rompe", "Diego baja a comprar"],
       ["¿Quién tiene el bolso?", "una pasajera del vagón 23", "un empleado del tren", "la policía de Colonia"]],
      [["Diego ist in Wagen 23 geblieben.", F, "Er ist aufgestanden und hat im Zug ein Brötchen gegessen. Seine Tasche ist in Wagen 23 geblieben."], ["Diego war zuerst in Düsseldorf und dann in Köln.", R], ["Die Tasche war sehr teuer.", N], ["Die Tasche ist nach Köln gefahren.", R], ["Diego hat in Köln Freunde besucht.", N]],
      ["Tocá los verbos que hicieron el pasado con sein", "gefahren aufgestanden geblieben passiert geworden gereist ausgestiegen angekommen"])],
    13: [_l("🏺", "Die Vase reist", "el dativo: dem, der, ihr, ihm, y verbos como schenken, gefallen, danken", """
Oma Inés schenkt ihrer Enkelin Clara eine Vase. Clara dankt ihr, aber die Vase gefällt ihr nicht. Sie ist groß, grün und hat Augen.

Im Mai hat Claras Tante Geburtstag. Clara schenkt der Tante die Vase. Die Tante sagt: «Wie schön!» Aber sie gefällt auch ihr nicht. Im Juli gibt sie die Vase dem Nachbarn. Der Nachbar gibt sie seiner Lehrerin, und die Lehrerin schenkt sie einem Freund.

Im Dezember feiert Oma Inés Geburtstag. Alle gratulieren ihr. Ein Freund bringt ihr ein Paket. Oma Inés macht es auf und ist glücklich:

«So eine Vase! Die gefällt mir! Genau so eine habe ich im März meiner Clara geschenkt.»

Clara sagt nichts. Der Tante ist sehr heiß.
""", {"vase": "florero", "enkelin": "nieta", "augen": "ojos", "genau": "exactamente (genau so eine: una igualita)", "paket": "paquete", "macht": "(macht auf: abre)", "auf": "(macht auf: abre)", "glücklich": "feliz", "heiß": "(der Tante ist heiß: a la tía le da calor)", "tante": "tía", "nichts": "nada", "alle": "todos", "nachbarn": "vecino", "grün": "verde", "claras": "de Clara", "feiert": "festeja", "bringt": "trae"},
      [["¿Por qué Clara regala el florero?", "porque no le gusta", "porque es muy caro", "porque se está por mudar"],
       ["¿Quién se lo regala a la abuela en diciembre?", "un amigo", "su nieta", "la tía de Clara"],
       ["¿Qué no sabe la abuela?", "que es el mismo florero", "que Clara lo rompió", "que la tía no vino"]],
      [["Der Tante gefällt die Vase.", F, "Aber sie gefällt auch ihr nicht."], ["Oma Inés gefällt die Vase.", R], ["Die Vase kommt aus Italien.", N], ["Die Tante hat im Juli Geburtstag.", F, "Im Mai hat Claras Tante Geburtstag."], ["Der Nachbar ist Lehrer.", N]],
      ["Tocá las palabras en dativo (a quién), menos *der*", "ihrer ihr dem seiner einem mir meiner"])],
}
