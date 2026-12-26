/* Dictogloss: un texto por semana, con seis bloques léxicos a recuperar. Solo datos.
   Semanas 2-51 salvo las de jefe (13, 26, 39).  El alumno escucha el texto dos veces, anota palabras clave y lo
   reconstruye; la app puntúa la recuperación de los `chunks` (pedazos literales del texto,
   sin ß: la comparación de js/suoni.js la pierde).  Lo controla tools/de/check_radio.py. */
(function (root) {
  "use strict";
  var TESTI = [
    { week: 2, level: "A1", title: "Freunde in München",
      es: "Clara se presenta y presenta a tres amigos: de dónde vienen, dónde viven y cómo están hoy.",
      text: "Guten Tag! Ich heiße Clara Weber, und ich bin Lehrerin. Ich komme aus Österreich, aber ich wohne in München. Die Stadt ist sehr schön. Das ist Diego. Er ist ein Freund aus Mexiko, und er wohnt auch hier. Und das sind Anna und Paul. Sie kommen aus der Schweiz und sind Studenten. Heute sind wir sehr müde. Und du? Woher kommst du?",
      chunks: ["ich bin Lehrerin", "ich wohne in München", "sehr schön", "ein Freund aus Mexiko", "aus der Schweiz", "woher kommst du"],
      keywords: ["Clara", "Österreich", "München", "Diego", "Mexiko", "Schweiz", "Studenten"],
      gloss: {
        "aber": "pero"
      } },

    { week: 3, level: "A1", title: "Wo ist das Handy?",
      es: "Alguien muestra el cuarto de Lena, cosa por cosa. Faltan dos, y aparecen juntas.",
      text: "Das ist das Zimmer von Lena. Es ist nicht groß, aber sehr schön. Hier ist ein Tisch, und da ist ein Stuhl. Die Lampe ist neu, aber die Bücher sind alt. Und das Handy? Es ist nicht hier. Wo ist der Schlüssel? Er ist auch nicht da. Ah, die Tasche ist hier! Das Handy ist da, und der Schlüssel auch.",
      chunks: ["das Zimmer von Lena", "ein Tisch", "ein Stuhl", "die Lampe ist neu", "die Bücher sind alt", "wo ist der Schlüssel"],
      keywords: ["Zimmer", "Tisch", "Lampe", "Bücher", "Handy", "Schlüssel", "Tasche"],
      gloss: {
        "da": "ahí",
        "alt": "viejos",
        "aber": "pero",
        "von Lena": "de Lena"
      } },

    { week: 4, level: "A1", title: "Bruno, der Hund",
      es: "Lukas presenta a su familia y cuenta qué quiere cada uno. En la casa hay un perro que también opina.",
      text: "Ich heiße Lukas und habe einen Bruder und eine Schwester. Der Bruder lernt Spanisch, und die Schwester spielt Tennis. Die Eltern arbeiten sehr viel und haben keine Zeit. Wir haben auch einen Hund. Er heißt Bruno, und ich brauche ihn! Die Mutter möchte eine Katze. Der Vater möchte keine Katze, er möchte Ruhe. Und der Hund? Er möchte auch keine Katze.",
      chunks: ["eine Schwester", "lernt Spanisch", "haben keine Zeit", "wir haben auch einen Hund", "ich brauche ihn", "die Mutter möchte eine Katze"],
      keywords: ["Bruder", "Tennis", "Eltern", "Zeit", "Bruno", "Vater", "Ruhe"],
      gloss: {
        "Spanisch": "español",
        "Ruhe": "tranquilidad, silencio"
      } },

    { week: 5, level: "A1", title: "Auf dem Markt",
      es: "Una mañana de compras en el mercado: qué hace falta, cuánto cuesta y un café al final.",
      text: "Heute bin ich auf dem Markt. Ich brauche Brot, Käse und sechs Eier. Das Brot kostet vier Euro fünfzig. Das ist teuer, aber es ist sehr gut. Ein Kilo Äpfel kostet drei Euro. Der Käse kommt aus Österreich. Ich nehme ein Stück! Dann trinke ich einen Kaffee mit Milch. Der Kaffee ist nicht billig, aber die Frau im Café ist sehr nett.",
      chunks: ["auf dem Markt", "sechs Eier", "ein Kilo Äpfel", "ein Stück", "Kaffee mit Milch", "nicht billig"],
      keywords: ["Markt", "Brot", "Käse", "Eier", "Äpfel", "Österreich", "Kaffee"],
      gloss: {
        "aber": "pero",
        "Eier": "huevos (das Ei)",
        "Dann": "después",
        "nett": "amable, simpática"
      } },

    { week: 6, level: "A1", title: "Ninas Woche",
      es: "Un lunes de Nina, hora por hora, y un domingo en el que el desayuno llega muy tarde.",
      text: "Am Montag schläft Nina nur sechs Stunden. Um sieben Uhr trinkt sie einen Tee und isst ein Brötchen. Dann fährt sie in die Stadt, und um halb neun beginnt die Arbeit. Am Abend ist sie müde. Sie liest ein Buch, und um elf Uhr schläft sie schon. Aber am Sonntag ist alles anders: Da isst sie das Frühstück um zwölf Uhr!",
      chunks: ["schläft Nina nur sechs Stunden", "isst ein Brötchen", "um halb neun", "sie liest ein Buch", "um elf Uhr", "das Frühstück um zwölf Uhr"],
      keywords: ["Montag", "Tee", "Stadt", "Arbeit", "Abend", "müde", "Sonntag"],
      gloss: {
        "nur": "solo",
        "Stunden": "horas (die Stunde)",
        "Dann": "después",
        "in die Stadt": "a la ciudad",
        "Aber": "pero",
        "Da isst sie": "ese día come",
        "beginnt": "empieza (beginnen: empezar)",
        "anders": "distinto",
        "schon": "ya"
      } },

    { week: 7, level: "A1", title: "Paul hat keine Zeit",
      es: "Paul tiene muchos hobbies y una semana complicada: cada día quiere hacer algo y cada día algo se lo impide.",
      text: "Paul hat viele Hobbys, aber er hat keine Zeit. Am Montag will er schwimmen, aber er muss bis sieben Uhr arbeiten. Am Dienstag möchte er kochen, aber er kann nicht gut kochen. Am Mittwoch will er Gitarre spielen, aber er darf in der Nacht keine Musik machen. Am Samstag schläft er bis elf Uhr. Und am Sonntag will er wandern, aber es regnet.",
      chunks: ["hat viele Hobbys", "muss bis sieben Uhr arbeiten", "kann nicht gut kochen", "Gitarre spielen", "darf in der Nacht", "will er wandern"],
      keywords: ["Hobbys", "Zeit", "schwimmen", "kochen", "Gitarre", "Musik", "Sonntag"],
      gloss: {
        "bis sieben Uhr": "hasta las siete",
        "es regnet": "llueve"
      } },

    { week: 8, level: "A1", title: "Der Film fängt an",
      es: "Lena invita a Paul al cine el sábado. Él quiere ir, pero nunca llega a horario.",
      text: "Am Freitag ruft Lena Paul an und lädt ihn ein: „Morgen gehe ich ins Kino. Kommst du mit?“ Paul kommt gern mit. „Der Film fängt um Viertel nach acht an“, sagt Lena. „Ich hole dich um sieben ab.“ Um sieben schläft Paul noch auf dem Sofa. Um Viertel vor acht steht er auf. Der Film ist sehr gut, aber Lena sieht ihn allein. Sie ist immer pünktlich.",
      chunks: ["lädt ihn ein", "kommst du mit", "um Viertel nach acht", "ich hole dich um sieben ab", "auf dem Sofa", "Lena sieht ihn allein"],
      keywords: ["Freitag", "Paul", "Kino", "Film", "Sofa", "pünktlich"],
      gloss: {
        "ins Kino": "al cine",
        "noch": "todavía",
        "auf dem Sofa": "en el sofá",
        "aber": "pero",
        "allein": "sola",
        "immer": "siempre"
      } },

    { week: 9, level: "A1", title: "Zum Bahnhof, bitte!",
      es: "Alguien pregunta en la calle cómo llegar a la estación: caminando o en tranvía. El tren sale pronto.",
      text: "Entschuldigung, wo ist der Bahnhof? – Das ist nicht weit. Gehen Sie hier geradeaus und an der Kreuzung links. An der Ampel sehen Sie die Haltestelle. Nehmen Sie die Straßenbahn und steigen Sie am Markt aus. – Und zu Fuß? – Zu Fuß brauchen Sie zwanzig Minuten. – Oh nein! Der Zug fährt um zehn vor neun. – Dann laufen Sie! Es ist schon halb neun.",
      chunks: ["das ist nicht weit", "an der Kreuzung links", "sehen Sie die Haltestelle", "steigen Sie am Markt aus", "zwanzig Minuten", "um zehn vor neun"],
      keywords: ["Bahnhof", "geradeaus", "Ampel", "Markt", "Fuß", "Zug", "neun"],
      gloss: {
        "weit": "lejos",
        "an der Kreuzung": "en el cruce",
        "An der Ampel": "en el semáforo",
        "Dann": "entonces",
        "laufen": "corra (laufen: correr)",
        "schon": "ya"
      } },

    { week: 10, level: "A1", title: "Klein, aber gemütlich",
      es: "Alguien cuenta cómo es el departamento donde vive con la novia y la gata: los ambientes, el alquiler y el dueño.",
      text: "Unsere Wohnung ist klein, aber sehr gemütlich. Es gibt zwei Zimmer, eine Küche und ein Bad. Das Schlafzimmer ist ruhig und dunkel, das Wohnzimmer ist hell. Meine Freundin liebt ihren Balkon: Am Morgen trinkt sie dort Kaffee, und unsere Katze schläft. Im Flur gibt es keinen Schrank, nur mein Fahrrad. Die Miete ist hoch, aber unser Vermieter ist nett. Er ruft nie an!",
      chunks: ["aber sehr gemütlich", "ruhig und dunkel", "liebt ihren Balkon", "im Flur", "die Miete ist hoch", "ruft nie an"],
      keywords: ["Wohnung", "Zimmer", "Küche", "Balkon", "Katze", "Fahrrad", "Vermieter"],
      gloss: {
        "dort": "ahí",
        "nett": "amable, simpático",
        "nie": "nunca"
      } },

    { week: 11, level: "A2", title: "Ein Samstag mit Mia",
      es: "El sábado de Mia estuvo lleno: limpieza, compras, amigos. Uno de ellos no soltó el teléfono.",
      text: "Am Samstag hat Mia viel gemacht. Am Morgen hat sie die Küche geputzt und ihr Zimmer aufgeräumt. Dann hat sie eingekauft und ihre Oma angerufen. Am Nachmittag hat sie Freunde getroffen. Sie haben im Park gegrillt, Musik gehört und viele Fotos gemacht. Nur Tim hat nichts gegessen: Er hat zwei Stunden telefoniert! Und am Sonntag? Da hat Mia bis elf Uhr geschlafen und nichts gemacht.",
      chunks: ["die Küche geputzt", "ihre Oma angerufen", "Freunde getroffen", "im Park gegrillt", "hat nichts gegessen", "bis elf Uhr geschlafen"],
      keywords: ["Samstag", "Zimmer", "eingekauft", "Nachmittag", "Fotos", "Tim", "Sonntag"],
      gloss: {
        "Dann": "después",
        "gehört": "escuchado (hören: escuchar)",
        "nichts": "nada"
      } },

    { week: 12, level: "A2", title: "Der Koffer von Paul",
      es: "Unas vacaciones en la playa que empiezan con un problema: llegan todos, menos una valija.",
      text: "Letzten Sommer sind wir ans Meer gefahren. Um sechs Uhr sind wir aufgestanden, und am Abend sind wir endlich angekommen. Aber der Koffer von Paul war nicht da! In der Jugendherberge war es laut, aber der Strand war wunderbar. Wir sind jeden Tag geschwommen, und wir haben viel Fisch gegessen. Eine Woche später hat Paul seinen Koffer bekommen. Und am Tag danach sind wir nach Hause gefahren.",
      chunks: ["letzten Sommer", "ans Meer gefahren", "sind wir endlich angekommen", "in der Jugendherberge", "jeden Tag geschwommen", "nach Hause gefahren"],
      keywords: ["Sommer", "Meer", "Abend", "Koffer", "Strand", "Fisch", "Woche"],
      gloss: {
        "endlich": "por fin",
        "wunderbar": "maravilloso, maravillosa",
        "Fisch": "pescado",
        "bekommen": "recibido (bekommen: recibir)",
        "am Tag danach": "al día siguiente"
      } },

    { week: 14, level: "A2", title: "Dreißig Kartons",
      es: "Lea y Max se mudan. Cada cosa va encontrando su lugar, menos una muy chiquita.",
      text: "Heute ziehen Lea und Max um. Sie stellen das Sofa an die Wand und hängen den Spiegel in den Flur. Lea legt den Teppich auf den Boden, und Max stellt die Lampe neben das Bett. Die Katze liegt schon auf dem Sofa, zwischen zwei Kissen. „Und wo sind die Schlüssel?“, fragt Max. „In einem Karton“, sagt Lea. Leider stehen im Wohnzimmer noch dreißig Kartons.",
      chunks: ["an die Wand", "hängen den Spiegel", "auf den Boden", "neben das Bett", "zwischen zwei Kissen", "in einem Karton"],
      keywords: ["Lea", "Sofa", "Flur", "Teppich", "Lampe", "Katze", "Schlüssel", "Wohnzimmer"],
      gloss: {
        "ziehen Lea und Max um": "Lea y Max se mudan (umziehen: mudarse)"
      } },

    { week: 15, level: "A2", title: "Welches Kleid?",
      es: "Mañana hay un casamiento y Anna, delante del espejo, no sabe qué ponerse. La hija lo tiene clarísimo.",
      text: "Morgen ist die Hochzeit, und Anna steht vor dem Spiegel. Welches Kleid soll sie nehmen? Das blaue ist schön, aber zu eng. Das grüne ist bequem, aber die Farbe steht ihr nicht. Sie probiert den schwarzen Rock und die weiße Bluse an. Auf dem Boden liegen schon alle Schuhe. Dann kommt ihre Tochter ins Zimmer und sagt: „Mama, nimm das rote Kleid! Das grüne hat Oma auch.“",
      chunks: ["vor dem Spiegel", "welches Kleid", "die Farbe steht ihr nicht", "den schwarzen Rock", "auf dem Boden", "das rote Kleid"],
      keywords: ["Hochzeit", "Spiegel", "Farbe", "Rock", "Bluse", "Schuhe", "Tochter"],
      gloss: {} },

    { week: 16, level: "A2", title: "Der Regen im Juli",
      es: "Dos hermanos viven en puntas opuestas de Alemania y comparan el tiempo. Cada uno defiende su ciudad.",
      text: "Jonas wohnt in Hamburg, und seine Schwester wohnt in Freiburg, im Süden. Dort ist der Sommer wärmer als in Hamburg, und die Sonne scheint öfter. In Hamburg ist der Wind stärker, und die Wolken sind größer als die Häuser. „Aber bei uns ist die Luft am besten“, sagt Jonas. Im Winter besucht ihn seine Schwester nie. Sie kommt lieber im Juli: Da ist der Regen am wärmsten!",
      chunks: ["wärmer als in Hamburg", "die Sonne scheint öfter", "der Wind stärker", "die Luft am besten", "sie kommt lieber im Juli", "am wärmsten"],
      keywords: ["Jonas", "Schwester", "Freiburg", "Süden", "Wolken", "Luft", "Winter"],
      gloss: {
        "Süden": "sur",
        "scheint": "brilla (die Sonne scheint: hay sol)",
        "Luft": "aire",
        "bei uns": "acá, en nuestra ciudad",
        "nie": "nunca"
      } },

    { week: 17, level: "A2", title: "Zehn Stunden am Computer",
      es: "A Tomás le duele la espalda y va a la médica. El consejo no es una pastilla, y al jefe no le gusta nada.",
      text: "Seit einer Woche tut Tomás der Rücken weh, und er fühlt sich müde. Am Montag war er in der Praxis. Die Ärztin hat gefragt: „Arbeiten Sie viel am Computer?“ – „Ja, zehn Stunden am Tag.“ Jetzt soll er sich ausruhen, jeden Morgen schwimmen und weniger arbeiten. Tabletten braucht er nicht. Sein Chef findet das nicht gut. Aber Tomás sagt: „Mein Rücken ist wichtiger als die Arbeit!“",
      chunks: ["der Rücken weh", "fühlt sich müde", "zehn Stunden am Tag", "soll er sich ausruhen", "weniger arbeiten", "wichtiger als die Arbeit"],
      keywords: ["Rücken", "Praxis", "Ärztin", "Computer", "schwimmen", "Tabletten", "Chef"],
      gloss: {
        "Seit einer Woche": "desde hace una semana",
        "gefragt": "preguntó (fragen: preguntar)",
        "weniger": "menos",
        "Chef": "jefe"
      } },

    { week: 18, level: "A2", title: "Auto oder Fahrrad?",
      es: "Tim quiere comprar un auto y Eva no. Él se queda sin argumentos, pero no pierde la esperanza.",
      text: "Tim meint, dass sie ein Auto brauchen, weil seine Arbeit sehr weit ist. Eva glaubt, dass ein Auto zu teuer ist. Sie fährt lieber mit dem Fahrrad, weil das gesund ist. „Und wenn es regnet?“, fragt Tim. „Wenn es regnet, nehmen wir den Bus.“ Tim weiß, dass Eva recht hat, aber er sagt es nicht. Er hofft nur, dass es im Winter jeden Tag regnet.",
      chunks: ["dass sie ein Auto brauchen", "weil seine Arbeit sehr weit ist", "zu teuer", "mit dem Fahrrad", "nehmen wir den Bus", "dass Eva recht hat"],
      keywords: ["Tim", "Auto", "Eva", "gesund", "regnet", "Bus", "Winter"],
      gloss: {
        "weit": "lejos",
        "gesund": "sano, saludable"
      } },

    { week: 19, level: "A2", title: "Eine gute Köchin",
      es: "Sofia busca trabajo de cocinera y tiene una entrevista en un hotel chico. Salió bien, pero se olvidó de preguntar algo.",
      text: "Sofia hat einen alten Hund, eine kleine Wohnung und bald auch eine neue Stelle. Sie ist Köchin und hat viel Erfahrung. Im Internet hat sie eine interessante Anzeige gefunden: Ein kleines Hotel am Meer sucht eine gute Köchin. Gestern hatte sie ein langes Vorstellungsgespräch. Das Gehalt ist nicht hoch, aber die Chefin ist nett. Nur eine wichtige Frage hat Sofia vergessen: Darf ihr alter Hund mitkommen?",
      chunks: ["einen alten Hund", "viel Erfahrung", "eine interessante Anzeige", "ein kleines Hotel", "ein langes Vorstellungsgespräch", "das Gehalt ist nicht hoch"],
      keywords: ["Sofia", "Wohnung", "Köchin", "Internet", "Meer", "Chefin", "Frage"],
      gloss: {
        "bald": "pronto",
        "nett": "amable, simpática"
      } },

    { week: 20, level: "A2", title: "Ein Konto in Wien",
      es: "Julia se mudó hace poco a Viena y quiere abrir una cuenta en el banco. Hacen falta un turno, un formulario y algo de paciencia.",
      text: "Seit einem Monat wohnt Julia in Wien, aber sie hat noch kein Konto. Heute geht sie mit ihrem Ausweis zur Bank. Der Mann am Schalter ist freundlich, aber ohne Termin geht es nicht. Am Freitag kommt sie wieder, füllt ein Formular aus und unterschreibt. Nach zehn Minuten ist alles fertig. Danach läuft sie durch den Park zur Post und schickt ihrer Mutter einen langen Brief.",
      chunks: ["seit einem Monat", "mit ihrem Ausweis", "ohne Termin geht es nicht", "füllt ein Formular aus", "durch den Park", "einen langen Brief"],
      keywords: ["Wien", "Konto", "Bank", "Schalter", "Freitag", "Post", "Mutter"],
      gloss: {
        "freundlich": "amable",
        "kommt sie wieder": "vuelve (wiederkommen: volver)"
      } },

    { week: 21, level: "B1", title: "Der Baum meiner Großeltern",
      es: "Un recuerdo de infancia: un árbol alto, alguien que no se anima a bajar y un abuelo con una idea.",
      text: "Als ich klein war, fuhr ich jeden Sommer zu meinen Großeltern ins Dorf. Es gab dort keinen Fernseher, aber einen großen Baum. Meine Schwester und ich spielten Verstecken und kletterten jeden Tag hinauf. Einmal saß ich ganz oben und wollte nicht mehr hinunter, weil ich Angst hatte. Da kam mein Opa mit einem Buch. Er setzte sich unter den Baum und las ein Märchen, aber sehr leise. Ich konnte nichts verstehen. Als das Märchen zu Ende war, saß ich neben ihm.",
      chunks: ["fuhr ich jeden Sommer", "keinen Fernseher", "kletterten jeden Tag hinauf", "weil ich Angst hatte", "setzte sich unter den Baum", "neben ihm"],
      keywords: ["Großeltern", "Dorf", "Schwester", "oben", "Opa", "Buch", "Märchen"],
      gloss: {
        "Baum": "árbol",
        "hinauf": "para arriba",
        "ganz oben": "arriba de todo",
        "hinunter": "para abajo, bajar",
        "Angst": "miedo",
        "leise": "en voz baja",
        "zu Ende war": "terminó (zu Ende sein: terminar)"
      } },

    { week: 22, level: "B1", title: "Opa und die Nachrichten",
      es: "Todas las noches a las ocho, el abuelo mira el noticiero y se enoja con los políticos. La abuela tiene otro sueño.",
      text: "Jeden Abend um acht wartet mein Großvater auf die Nachrichten. Er interessiert sich für Politik, aber er ärgert sich über alle Politiker. „Worüber ärgerst du dich heute?“, fragt meine Oma. „Über den neuen Minister!“ Dann erinnert er sich an früher: Als er jung war, sprachen die Leute im Café über Politik und nicht im Internet. Meine Oma lacht und denkt an etwas anderes. Sie träumt von einem Abend ohne Fernseher. Aber dafür interessiert sich mein Großvater leider nicht.",
      chunks: ["auf die Nachrichten", "interessiert sich für Politik", "worüber ärgerst du dich", "erinnert er sich an früher", "denkt an etwas anderes", "träumt von einem Abend"],
      keywords: ["Großvater", "Nachrichten", "Politik", "Minister", "Café", "Oma", "Fernseher"],
      gloss: {
        "lacht": "se ríe (lachen: reírse)"
      } },

    { week: 23, level: "B1", title: "Drei gute Vorsätze",
      es: "En enero, un vecino promete tres cosas. En marzo queda poco, pero él le encuentra el lado bueno.",
      text: "Im Januar hat sich mein Nachbar drei Dinge vorgenommen: Er will aufhören zu rauchen, er will jeden Morgen schwimmen, um gesund zu bleiben, und er hat vor, an der Volkshochschule Italienisch zu lernen. Im Februar ist er zweimal geschwommen. Im März hat er wieder angefangen zu rauchen, und auf Italienisch kann er nur Pizza bestellen. Aber er bleibt ganz ruhig. „Nächstes Jahr werde ich es noch einmal versuchen“, sagt er. „Und ich muss mir keine neuen Vorsätze suchen!“",
      chunks: ["aufhören zu rauchen", "um gesund zu bleiben", "an der Volkshochschule", "wieder angefangen", "nächstes Jahr", "keine neuen Vorsätze"],
      keywords: ["Januar", "Nachbar", "schwimmen", "Italienisch", "Februar", "März", "Pizza"],
      gloss: {
        "Nachbar": "vecino",
        "Dinge": "cosas",
        "gesund": "sano",
        "wieder": "de nuevo",
        "zweimal": "dos veces",
        "bestellen": "pedir (en un restaurante)",
        "noch einmal": "otra vez"
      } },

    { week: 24, level: "B1", title: "Die Dose und der Dosenöffner",
      es: "La historia real de un aparato de cocina que llegó décadas más tarde que la lata que tenía que abrir.",
      text: "Der Dosenöffner ist ein Gerät, das fast jeder in der Küche hat. Aber er ist viel jünger als die Dose, für die man ihn braucht. Die Dose kam schon um 1810 aus England. Der erste Dosenöffner, den wir kennen, kam erst mehr als vierzig Jahre später. Und die Leute, denen dieses Werkzeug fehlte? Sie öffneten ihre Dosen mit einem Messer, einem Stein oder einem Hammer. Wer hungrig war, durfte also nicht ungeduldig sein.",
      chunks: ["das fast jeder in der Küche hat", "viel jünger als die Dose", "den wir kennen", "mehr als vierzig Jahre später", "denen dieses Werkzeug fehlte", "mit einem Messer"],
      keywords: ["Dosenöffner", "Gerät", "England", "Leute", "Stein", "Hammer", "ungeduldig"],
      gloss: {
        "Dose": "lata",
        "fast": "casi",
        "fehlte": "les faltaba (fehlen: faltar)",
        "Messer": "cuchillo",
        "Stein": "piedra",
        "Hammer": "martillo",
        "hungrig": "con hambre",
        "also": "entonces, así que"
      } },

    { week: 25, level: "B1", title: "Wenn ich mehr Zeit hätte",
      es: "Alguien imagina qué haría con más tiempo, desde un libro abandonado hasta los amigos, y descubre dónde está la trampa.",
      text: "Was würde ich machen, wenn ich mehr Zeit hätte? Ich würde jeden Morgen zu Fuß zur Arbeit gehen. Ich würde endlich das dicke Buch lesen, das seit zwei Jahren neben meinem Bett liegt. Ich könnte auch meine Freunde öfter einladen. Meine Schwester sagt: „An deiner Stelle würde ich weniger arbeiten.“ Sie hat recht, aber dann hätte ich weniger Geld. Vielleicht sollte ich einfach früher aufstehen. Aber dafür müsste ich ein anderer Mensch sein!",
      chunks: ["wenn ich mehr Zeit hätte", "meine Freunde öfter einladen", "neben meinem Bett", "an deiner Stelle", "hätte ich weniger Geld", "ein anderer Mensch"],
      keywords: ["Zeit", "Arbeit", "Buch", "Freunde", "Schwester", "Geld", "aufstehen"],
      gloss: {
        "dicke": "gordo",
        "einfach": "simplemente"
      } },

    { week: 27, level: "B1", title: "Fünfundzwanzig Cent",
      es: "En Alemania, una botella vacía vale plata: cómo funciona el depósito y qué pasa con las que quedan en el parque.",
      text: "In Deutschland werden viele leere Flaschen nicht in die Mülltonne geworfen. Schon beim Einkaufen wird ein Pfand bezahlt, bei Dosen und vielen Plastikflaschen sind es fünfundzwanzig Cent. Im Supermarkt wird die leere Flasche in einen Automaten gelegt, und das Geld wird zurückgegeben. Manche Flaschen aus Glas werden bis zu fünfzig Mal gefüllt. So werden weniger Rohstoffe verbraucht. Und die Flaschen, die im Park vergessen werden? Sie werden neben die Mülltonne gestellt, damit sie jemand mitnimmt, der das Geld braucht.",
      chunks: ["wird ein Pfand bezahlt", "die leere Flasche", "das Geld wird zurückgegeben", "bis zu fünfzig Mal", "im Park vergessen werden", "neben die Mülltonne gestellt"],
      keywords: ["Deutschland", "Dosen", "Cent", "Supermarkt", "Glas", "Rohstoffe", "Geld"],
      gloss: {
        "leere": "vacías, vacía",
        "Flaschen": "botellas (die Flasche)",
        "Dosen": "latas",
        "Plastikflaschen": "botellas de plástico",
        "Manche": "algunas",
        "Automaten": "máquina (der Automat)",
        "Glas": "vidrio",
        "gefüllt": "llenadas (füllen: llenar)",
        "geworfen": "tiradas (werfen: tirar)",
        "bis zu": "hasta"
      } },

    { week: 28, level: "B1", title: "Karls Briefe",
      es: "La historia de Karl, que a fines del siglo XIX dejó su pueblo y se fue a la Argentina: por qué se fue, qué hizo y qué quedó de él.",
      text: "Im Jahr 1890 verließ Karl sein Dorf. Nachdem sein Vater gestorben war, hatte die Familie kein Geld mehr. Bevor er auf das Schiff ging, hatte er seiner Mutter versprochen, jeden Monat zu schreiben. In Argentinien arbeitete er zuerst auf dem Land. Als er genug Geld verdient hatte, gründete er eine kleine Bäckerei. Seine Heimat vergaß er nie, aber er kehrte auch nie zurück. Heute liegen seine Briefe in einem Museum, und sein Brot gibt es immer noch.",
      chunks: ["nachdem sein Vater gestorben war", "auf das Schiff", "jeden Monat zu schreiben", "gründete er eine kleine Bäckerei", "in einem Museum", "immer noch"],
      keywords: ["Karl", "Dorf", "Familie", "Schiff", "Mutter", "Argentinien", "Heimat", "Brot"],
      gloss: {
        "verließ": "dejó, abandonó (verlassen: dejar un lugar)",
        "Schiff": "barco",
        "versprochen": "prometido (versprechen: prometer)",
        "genug": "suficiente"
      } },

    { week: 29, level: "B1", title: "Mit Kopf und Händen",
      es: "Jana terminó la secundaria y no sabe si estudiar o aprender un oficio. La abuela encuentra una tercera salida.",
      text: "Nach dem Abitur weiß Jana nicht, was sie machen soll. Entweder studiert sie Biologie, oder sie macht eine Ausbildung und lernt, Möbel zu bauen. Das Studium ist zwar interessant, aber lang. In der Werkstatt verdient sie sofort Geld, aber nicht viel. Je länger sie überlegt, desto schlechter schläft sie. Ihre Eltern sagen weder ja noch nein. Nur die Oma hat eine Idee: „Du hast nicht nur einen guten Kopf, sondern auch ruhige Hände. Werde doch Zahnärztin!“",
      chunks: ["nach dem Abitur", "macht eine Ausbildung", "zwar interessant, aber lang", "desto schlechter schläft sie", "weder ja noch nein", "sondern auch ruhige Hände"],
      keywords: ["Jana", "Biologie", "Möbel", "Geld", "Eltern", "Oma", "Zahnärztin"],
      gloss: {
        "Möbel": "muebles",
        "Werkstatt": "taller",
        "überlegt": "lo piensa (überlegen: pensar)",
        "Zahnärztin": "dentista (mujer)"
      } },

    { week: 30, level: "B1", title: "Der verpasste Zug",
      es: "Un hombre pierde el tren y entra al café de la estación. Diez años después, piensa en todo lo que no habría pasado si hubiera sido puntual.",
      text: "Wenn ich an diesem Morgen früher aufgestanden wäre, hätte ich den Zug nicht verpasst. Dann wäre ich auch nicht ins Café am Bahnhof gegangen. Dort war nur noch ein Platz frei, neben einer Frau mit einem dicken Buch. Fast hätte ich nichts gesagt, aber dann habe ich mich doch getraut. Heute sind wir seit zehn Jahren verheiratet. Mein Chef war damals sehr böse. Ich tat so, als ob es mir leidtäte, aber ich habe diesen Morgen nie bereut.",
      chunks: ["früher aufgestanden wäre", "ins Café am Bahnhof", "nur noch ein Platz frei", "fast hätte ich nichts gesagt", "seit zehn Jahren verheiratet", "nie bereut"],
      keywords: ["Morgen", "Zug", "Bahnhof", "Platz", "Frau", "Buch", "Chef"],
      gloss: {
        "dicken": "gordo",
        "verheiratet": "casados",
        "böse": "enojado",
        "als ob es mir leidtäte": "como si lo lamentara (es tut mir leid: lo lamento)"
      } },

    { week: 31, level: "B1", title: "Nur die Klingel",
      es: "La señora Berger compró una casa vieja y el técnico pasa a ver qué hay que arreglar. La lista es larga.",
      text: "Frau Berger hat ein altes Haus gekauft, und jetzt muss fast alles repariert werden. Das Dach ist undicht, ein Rohr ist verstopft, und die Steckdose im Bad darf nicht benutzt werden. Gestern kam der Handwerker mit dem Kostenvoranschlag. „Die Heizung ist vor fünfzig Jahren eingebaut worden“, sagte er. „Sie muss sofort ausgetauscht werden.“ – „Und was muss nicht repariert werden?“, fragte Frau Berger. Der Handwerker dachte lange nach. „Die Klingel“, sagte er schließlich. „Die ist schon gestohlen worden.“",
      chunks: ["das Dach ist undicht", "darf nicht benutzt werden", "mit dem Kostenvoranschlag", "vor fünfzig Jahren", "sofort ausgetauscht werden", "schon gestohlen worden"],
      keywords: ["Haus", "Rohr", "Steckdose", "Handwerker", "Heizung", "lange", "Klingel"],
      gloss: {
        "fast": "casi",
        "Dach": "techo",
        "Rohr": "caño",
        "benutzt": "usado (benutzen: usar)",
        "Heizung": "calefacción",
        "eingebaut": "instalada (einbauen: instalar)",
        "dachte lange nach": "lo pensó un rato largo (nachdenken: pensar)",
        "schließlich": "al final",
        "Klingel": "timbre",
        "gestohlen": "robado (stehlen: robar)"
      } },

    { week: 32, level: "B1", title: "Der Baum im Hof",
      es: "Los vecinos de un edificio se reúnen por un solo tema: un árbol que a una le saca la luz y a otro le gusta.",
      text: "Gestern hatten wir im Haus eine Sitzung, und auf der Tagesordnung stand nur der große Baum im Hof. Frau Klein machte den Vorschlag, ihn zu fällen, weil er ihr das Licht nimmt. Herr Yilmaz stellte eine einfache Frage: „Und wo wohnen dann die Vögel?“ Zwei Stunden lang konnten wir keine Entscheidung treffen. Dann hob ein Kind die Hand: „Frau Klein kann doch mit uns die Wohnung tauschen. Wir möchten die Vögel sehen.“ Es gab keine Abstimmung mehr. Der Kompromiss war gefunden.",
      chunks: ["auf der Tagesordnung", "machte den Vorschlag", "stellte eine einfache Frage", "keine Entscheidung treffen", "die Wohnung tauschen", "der Kompromiss war gefunden"],
      keywords: ["Sitzung", "Baum", "Klein", "Licht", "Vögel", "Kind", "Abstimmung"],
      gloss: {
        "Baum": "árbol",
        "Hof": "patio (el del edificio)",
        "fällen": "talar",
        "Licht": "luz",
        "Vögel": "pájaros (der Vogel)",
        "tauschen": "cambiar, intercambiar",
        "hob": "levantó (heben: levantar)",
        "einfache": "sencilla"
      } },

    { week: 33, level: "B2", title: "Der lesende Mann",
      es: "En un museo hay un cuadro raro: un hombre lee mientras detrás de él arde una ciudad. Una alumna aburrida hace la pregunta justa.",
      text: "Im ersten Saal des Museums hängt ein berühmtes Gemälde. Im Vordergrund sieht man einen lesenden Mann, im Hintergrund eine brennende Stadt. Der Lesende scheint nichts zu merken. Jeden Tag bleiben gut gelaunte Reisende vor dem Bild stehen, machen ein paar Fotos und gehen weiter. Gestern fragte eine gelangweilte Schülerin: „Warum steht er eigentlich nicht auf?“ Der überraschte Lehrer wusste keine Antwort. Da lächelte der schweigende Wärter und sagte: „Das frage ich mich seit zwanzig Jahren.“",
      chunks: ["ein berühmtes Gemälde", "einen lesenden Mann", "eine brennende Stadt", "gut gelaunte Reisende", "eine gelangweilte Schülerin", "seit zwanzig Jahren"],
      keywords: ["Museums", "Vordergrund", "Hintergrund", "Bild", "Fotos", "Lehrer", "Wärter"],
      gloss: {
        "Saal": "sala",
        "brennende": "en llamas (brennen: arder)",
        "scheint nichts zu merken": "parece no darse cuenta de nada",
        "gut gelaunte": "de buen humor",
        "ein paar": "unas, algunas",
        "gelangweilte": "aburrida",
        "schweigende": "callado (schweigen: callar)",
        "Wärter": "guardián, cuidador"
      } },

    { week: 34, level: "B2", title: "Elf Länder, ein Chor",
      es: "Amira llega a Colonia casi sin alemán y se mete en un coro. Años después, su fiesta termina con la policía en la puerta.",
      text: "Als Amira nach Köln kam, sprach sie kaum Deutsch. Trotzdem ging sie schon in der ersten Woche in einen Chor. Obwohl sie die Texte nicht verstand, sang sie lauter als alle anderen. In diesem Chor singen Menschen aus elf Ländern, deshalb hört man in der Pause mehr Sprachen als in den Liedern. Vor einem Jahr bekam Amira die deutsche Staatsangehörigkeit. Das Fest war so laut, dass die Nachbarn die Polizei riefen. Die Polizisten blieben allerdings bis zum Schluss, denn einer von ihnen war Tenor.",
      chunks: ["sprach sie kaum Deutsch", "in einen Chor", "obwohl sie die Texte nicht verstand", "lauter als alle anderen", "die deutsche Staatsangehörigkeit", "dass die Nachbarn die Polizei riefen"],
      keywords: ["Amira", "Köln", "Woche", "Pause", "Sprachen", "Fest", "Polizisten", "Tenor"],
      gloss: {
        "kaum": "apenas",
        "Chor": "coro",
        "sang": "cantaba (singen: cantar)",
        "Pause": "pausa, descanso",
        "Polizei": "policía",
        "Liedern": "canciones (das Lied)",
        "allerdings": "eso sí",
        "Schluss": "final",
        "Polizisten": "policías",
        "riefen": "llamaron (rufen: llamar)"
      } },

    { week: 35, level: "B2", title: "Das alte Kino",
      es: "Una noticia local: qué dijo la intendenta sobre el futuro del cine del barrio, qué publicó un diario y qué opinan los vecinos.",
      text: "Die Bürgermeisterin erklärte gestern auf einer Pressekonferenz, das alte Kino werde nicht geschlossen. Die Stadt habe genug Geld, und es gebe auch schon einen Käufer. Auf die Frage, wer das sei, antwortete sie, das könne sie noch nicht mitteilen. Am Abend behauptete eine Zeitung, der Käufer komme aus der Schweiz. Der Sprecher der Stadt wollte das weder bestätigen noch dementieren. Die Nachbarn sagen, sie hätten das alles schon einmal gehört, und gehen weiter jeden Freitag ins Kino.",
      chunks: ["auf einer Pressekonferenz", "werde nicht geschlossen", "die Stadt habe genug Geld", "wer das sei", "weder bestätigen noch dementieren", "sie hätten das alles"],
      keywords: ["Bürgermeisterin", "Kino", "Käufer", "Zeitung", "Schweiz", "Sprecher", "Nachbarn"],
      gloss: {
        "Bürgermeisterin": "intendenta",
        "erklärte": "explicó, declaró",
        "genug": "suficiente",
        "Käufer": "comprador"
      } },

    { week: 36, level: "B2", title: "Eine Karte aus Italien",
      es: "Una postal enviada en 1978 llega con décadas de atraso. Lo que dice cambia un poco la historia de la familia.",
      text: "Letzte Woche lag in unserem Briefkasten eine 1978 in Italien geschriebene Postkarte. Die an meine Großmutter geschickte Karte war mehr als vierzig Jahre unterwegs. Die vom Regen beschädigte Briefmarke konnte man kaum noch erkennen, die mit blauer Tinte geschriebenen Sätze aber schon: „Ich warte am Sonntag um zehn am Bahnhof auf dich. Wenn du nicht kommst, verstehe ich das.“ Meine Großmutter wurde ganz still. Der damals am Bahnhof wartende Mann war nicht mein Großvater.",
      chunks: ["in unserem Briefkasten", "mehr als vierzig Jahre unterwegs", "vom Regen beschädigte Briefmarke", "mit blauer Tinte", "um zehn am Bahnhof", "wurde ganz still"],
      keywords: ["Italien", "Postkarte", "Regen", "Sätze", "Sonntag", "still", "Großvater"],
      gloss: {
        "Briefkasten": "buzón",
        "Großmutter": "abuela",
        "unterwegs": "en camino",
        "kaum noch": "ya casi no",
        "erkennen": "reconocer, distinguir",
        "Tinte": "tinta",
        "still": "callada"
      } },

    { week: 37, level: "B2", title: "Krümel im Flur",
      es: "En un hotel junto a un lago dicen que hay un fantasma. Todas las mañanas falta torta, y hay una pista.",
      text: "In dem alten Hotel am See soll es spuken. Der Koch will nachts Schritte gehört haben, und ein Gast soll sogar eine weiße Frau gesehen haben. „Das muss der Wind gewesen sein“, sagt die Chefin. Der Koch ist anderer Meinung: Der Wind kann keinen Kuchen essen. Jeden Morgen fehlt nämlich ein Stück Apfelkuchen. Der Täter dürfte also ziemlich hungrig sein. Gestern fand der Koch endlich eine Spur aus Krümeln. Sie führte durch den Flur und endete vor dem Büro der Chefin.",
      chunks: ["soll es spuken", "will nachts Schritte gehört haben", "das muss der Wind gewesen sein", "fehlt nämlich ein Stück", "der Täter dürfte", "eine Spur aus Krümeln"],
      keywords: ["Hotel", "Koch", "Gast", "Wind", "Kuchen", "Flur", "Büro", "Chefin"],
      gloss: {
        "See": "lago (der See)",
        "Schritte": "pasos",
        "sogar": "hasta, incluso",
        "fehlt": "falta (fehlen: faltar)",
        "nämlich": "es que",
        "ziemlich": "bastante",
        "hungrig": "con hambre",
        "endlich": "por fin",
        "Krümeln": "migas (der Krümel)",
        "führte": "llevaba (führen: llevar)"
      } },

    { week: 38, level: "B2", title: "Eine Straße ohne Lärm",
      es: "Una universidad estudió qué pasó en una calle después de cerrarla a los autos: los comercios, el aire, el ruido y un problema sin resolver.",
      text: "Nach der Sperrung der Straße für Autos begann eine Untersuchung der Universität. Das Ergebnis überrascht: Trotz der Sorgen vieler Händler gab es keinen Rückgang des Umsatzes. Durch die Verbesserung der Luft ist auch die Zahl der Spaziergänger gestiegen. Nur bei Regen bleibt die Straße leer. Zur Lösung dieses Problems plant die Stadt jetzt den Bau eines langen Daches. Die Messung des Lärms zeigt übrigens etwas, womit niemand gerechnet hatte: Man hört wieder die Vögel.",
      chunks: ["eine Untersuchung der Universität", "keinen Rückgang des Umsatzes", "die Verbesserung der Luft", "nur bei Regen", "zur Lösung dieses Problems", "die Messung des Lärms"],
      keywords: ["Autos", "Ergebnis", "Händler", "Luft", "Spaziergänger", "Regen", "Vögel"],
      gloss: {
        "Sperrung": "cierre, corte (de una calle)",
        "Händler": "comerciantes",
        "Umsatzes": "facturación, ventas (der Umsatz)",
        "Spaziergänger": "gente que pasea",
        "leer": "vacía",
        "Daches": "techo (das Dach)",
        "übrigens": "por cierto",
        "gerechnet hatte": "había contado con, esperaba (rechnen mit)",
        "Vögel": "pájaros"
      } },

    { week: 40, level: "B2", title: "Ein Stuhl in zehn Minuten",
      es: "Una silla comprada por internet que se arma en diez minutos, según el anuncio. Devolverla tampoco es fácil.",
      text: "„Dieser Stuhl lässt sich in zehn Minuten aufbauen“, stand im Internet. Nach drei Stunden wusste ich, dass das nicht machbar ist. Die Anleitung war kaum lesbar, und eine Schraube ließ sich einfach nicht drehen. Also wollte ich den Stuhl zurückschicken. Im Kleingedruckten stand jedoch, die Ware sei nur in der ungeöffneten Verpackung zurückzusenden. Jetzt steht der Stuhl im Flur. Sitzen lässt sich darauf nicht, aber für nasse Jacken ist er durchaus brauchbar.",
      chunks: ["in zehn Minuten aufbauen", "kaum lesbar", "dass das nicht machbar ist", "im Kleingedruckten", "in der ungeöffneten Verpackung", "für nasse Jacken"],
      keywords: ["Stuhl", "Internet", "Stunden", "Anleitung", "Schraube", "Ware", "Flur"],
      gloss: {
        "aufbauen": "armar, montar",
        "kaum": "apenas, casi nada",
        "lesbar": "legible, que se puede leer",
        "Schraube": "tornillo",
        "einfach nicht": "no hubo caso",
        "drehen": "girar",
        "jedoch": "sin embargo",
        "Ware": "mercadería",
        "zurückzusenden": "mandar de vuelta (zurücksenden)",
        "nasse": "mojadas",
        "durchaus": "la verdad que sí",
        "brauchbar": "útil, que sirve"
      } },

    { week: 41, level: "B2", title: "Die Brauerei bleibt",
      es: "La cervecería de una ciudad chica pierde plata y piensa en despedir gente. Los vecinos no se quedan quietos.",
      text: "Aufgrund der hohen Energiepreise hat die Brauerei unserer Stadt im letzten Jahr Verluste gemacht. Angesichts der Krise wollte die Geschäftsführung zunächst dreißig Mitarbeiter entlassen. Innerhalb weniger Tage sammelten die Bewohner jedoch zehntausend Unterschriften. Dem Bürgermeister zufolge war das der Wendepunkt. Statt einer Schließung gab es am Ende einen Kompromiss: Alle arbeiten etwas weniger, und niemand verliert seine Stelle. Infolge der vielen Zeitungsberichte ist inzwischen sogar die Nachfrage gestiegen. Manchmal ist Solidarität eben auch ein gutes Geschäft.",
      chunks: ["aufgrund der hohen Energiepreise", "angesichts der Krise", "innerhalb weniger Tage", "dem Bürgermeister zufolge", "einen Kompromiss", "die Nachfrage gestiegen"],
      keywords: ["Brauerei", "Verluste", "Mitarbeiter", "Unterschriften", "Wendepunkt", "Stelle", "Solidarität"],
      gloss: {
        "Brauerei": "cervecería, fábrica de cerveza",
        "zunächst": "al principio",
        "sammelten": "juntaron (sammeln: juntar)",
        "Bewohner": "habitantes",
        "jedoch": "sin embargo",
        "Bürgermeister": "intendente",
        "inzwischen": "mientras tanto, a esta altura",
        "eben": "al fin y al cabo"
      } },

    { week: 42, level: "B2", title: "Sonntags geschlossen",
      es: "En Alemania, el domingo casi todos los comercios están cerrados. Unos lo defienden, otros lo quieren cambiar y un vecino se olvidó la leche.",
      text: "In Deutschland bleiben die meisten Geschäfte sonntags geschlossen, und das ist umstritten. Die Befürworter sagen, dass alle einen gemeinsamen freien Tag brauchen, während die Gegner mehr Freiheit fordern. Einerseits könnten Familien am Sonntag in Ruhe einkaufen, andererseits müsste dann jemand an der Kasse sitzen. Außerdem hat das Internet immer geöffnet, und dieser Einwand ist zweifellos berechtigt. Mein Nachbar hingegen hat zu dem Thema keinen Standpunkt. Er merkt allerdings jeden Sonntag, dass er die Milch vergessen hat, und klingelt bei mir.",
      chunks: ["die meisten Geschäfte", "während die Gegner mehr Freiheit fordern", "in Ruhe einkaufen", "an der Kasse", "dieser Einwand ist zweifellos berechtigt", "keinen Standpunkt"],
      keywords: ["Deutschland", "Befürworter", "Familien", "Internet", "Nachbar", "Sonntag", "Milch"],
      gloss: {
        "gemeinsamen": "en común",
        "Freiheit": "libertad",
        "fordern": "piden, reclaman",
        "in Ruhe": "con tranquilidad",
        "Kasse": "caja (donde se paga)",
        "merkt": "se da cuenta (merken: darse cuenta)",
        "klingelt": "toca el timbre (klingeln)"
      } },

    { week: 43, level: "C1", title: "Als wäre nichts passiert",
      es: "El hermano llega dos horas tarde al cumpleaños de la madre y pone cara de nada. La excusa dura exactamente un minuto.",
      text: "Mein Bruder tut immer so, als wüsste er alles. Gestern kam er zwei Stunden zu spät zum Geburtstag unserer Mutter und setzte sich an den Tisch, als wäre nichts passiert. „Du hättest wenigstens anrufen können“, sagte ich. Er sah mich an, als ob ich eine fremde Sprache spräche. Dann kam die übliche Ausrede: Der Akku sei leer gewesen. Ich hätte ihm gern geglaubt, aber in diesem Augenblick klingelte das Handy in seiner Tasche. Alle schwiegen. Nur unsere Mutter lachte, stellte ihm einen Teller hin und sagte: „Iss, bevor es kalt wird. Es sei denn, du hast auch den Hunger vergessen.“",
      chunks: ["als wüsste er alles", "als wäre nichts passiert", "du hättest wenigstens anrufen können", "eine fremde Sprache", "die übliche Ausrede", "in diesem Augenblick"],
      keywords: ["Bruder", "Geburtstag", "Tisch", "Akku", "Handy", "Tasche", "Teller", "Hunger"],
      gloss: {
        "wenigstens": "por lo menos",
        "übliche": "de siempre, habitual",
        "Akku": "batería",
        "leer": "vacía, descargada",
        "Augenblick": "momento, instante",
        "klingelte": "sonó (klingeln: sonar)",
        "schwiegen": "se quedaron callados (schweigen)",
        "Teller": "plato"
      } },

    { week: 44, level: "C1", title: "Kalte Füße vor der Hochzeit",
      es: "Una semana antes de casarse, un primo se asusta y no quiere decir de qué. La hermana lo descubre enseguida.",
      text: "Eine Woche vor der Hochzeit bekam mein Cousin kalte Füße. Am Telefon redete er lange um den heißen Brei herum, und ich verstand nur Bahnhof. Erst seine Schwester traf den Nagel auf den Kopf: „Du hast doch keine Angst vor der Ehe, du hast Angst vor dem Walzer!“ Er konnte nämlich nicht tanzen. Also übten wir jeden Abend in meiner Küche, bis die Nachbarn die Nase voll hatten. Am großen Tag drückten ihm alle die Daumen. Er trat der Braut nur dreimal auf den Fuß, und sie drückte ein Auge zu. Danach steppte der Bär bis fünf Uhr morgens.",
      chunks: ["Angst vor dem Walzer", "ich verstand nur Bahnhof", "den Nagel auf den Kopf", "die Nase voll hatten", "sie drückte ein Auge zu", "steppte der Bär"],
      keywords: ["Hochzeit", "Cousin", "Telefon", "Brei", "Schwester", "Küche", "Daumen", "Braut"],
      gloss: {
        "Cousin": "primo",
        "Ehe": "matrimonio",
        "Walzer": "vals",
        "nämlich": "es que",
        "übten": "practicamos (üben: practicar)",
        "Braut": "novia (la que se casa)",
        "trat": "pisó (jemandem auf den Fuß treten: pisar a alguien)"
      } },

    { week: 45, level: "C1", title: "Widerspruch",
      es: "Bruno Keller recibe un reclamo por el impuesto de un perro que no tiene. Contesta con toda formalidad.",
      text: "Sehr geehrte Damen und Herren, hiermit lege ich Widerspruch gegen Ihre Mahnung ein. In Ihrem Schreiben teilen Sie mir mit, dass ich die Hundesteuer nicht fristgerecht bezahlt hätte. Ich möchte Sie darauf hinweisen, dass ich keinen Hund besitze. Das von Ihnen erwähnte Tier gehört meiner Nachbarin und heißt zufällig genauso wie ich. Eine Bescheinigung meiner Vermieterin füge ich diesem Schreiben bei. Sollten Sie weitere Fragen haben, stehe ich Ihnen gern zur Verfügung. Bitte bestätigen Sie mir umgehend, dass sich die Angelegenheit damit erledigt hat. Mit freundlichen Grüßen, Bruno Keller",
      chunks: ["sehr geehrte Damen und Herren", "gegen Ihre Mahnung", "nicht fristgerecht bezahlt", "dass ich keinen Hund besitze", "eine Bescheinigung meiner Vermieterin", "stehe ich Ihnen gern zur Verfügung"],
      keywords: ["Widerspruch", "Schreiben", "Hundesteuer", "Tier", "Nachbarin", "Fragen", "Angelegenheit"],
      gloss: {
        "lege ich Widerspruch": "presento un reclamo (Widerspruch einlegen)",
        "Hundesteuer": "impuesto por tener perro (existe en Alemania)",
        "darauf hinweisen": "señalarle (jemanden auf etwas hinweisen)",
        "besitze": "poseo, tengo",
        "erwähnte": "mencionado",
        "Tier": "animal",
        "zufällig": "de casualidad",
        "genauso wie ich": "igual que yo",
        "Angelegenheit": "asunto"
      } },

    { week: 46, level: "C1", title: "Tee um vier Uhr morgens",
      es: "Alguien se queda afuera de su casa de madrugada, sin llave, y termina tomando té con una vecina a la que casi no conocía.",
      text: "„Was machen Sie denn hier?“, fragte mich die alte Nachbarin, als ich morgens um vier vor der Haustür saß. „Ich habe halt meinen Schlüssel vergessen“, sagte ich. „Das kann ja wohl jedem passieren.“ Sie lachte. „Ihnen ist das doch schon im März passiert! Kommen Sie mal herein, ich mache uns einen Tee.“ Eigentlich wollte ich nur höflich sein, aber dann erzählte sie bis sechs Uhr von ihrer Zeit als Pilotin. Seitdem weiß ich, wie wenig man die Leute im eigenen Haus kennt. Den Schlüssel habe ich übrigens am nächsten Tag gefunden. Er war die ganze Zeit in meiner Jacke.",
      chunks: ["was machen Sie denn hier", "ich habe halt meinen Schlüssel vergessen", "kommen Sie mal herein", "eigentlich wollte ich nur höflich sein", "im eigenen Haus", "die ganze Zeit"],
      keywords: ["Nachbarin", "Haustür", "März", "Tee", "Pilotin", "Leute", "Jacke"],
      gloss: {
        "herein": "para adentro (kommen Sie herein: pase)",
        "Pilotin": "piloto (mujer)",
        "eigenen": "propio"
      } },

    { week: 47, level: "C1", title: "Ausgerechnet am Tag der Prüfung",
      es: "Alguien se queda dormido el día del examen y sale corriendo sin el documento. En la puerta lo salva un detalle poco glorioso.",
      text: "Schuld war nicht der Zug, sondern ich. Ausgerechnet am Tag der Prüfung hatte ich den Wecker nicht gestellt. Zeit für einen Kaffee hatte ich an diesem Morgen nicht mehr. Meinen Ausweis hatte mir meine Schwester am Abend vorher extra auf den Küchentisch gelegt. Dort lag er immer noch, als ich schon außer Atem vor der Prüferin stand. „Gestern hatte ich ihn noch“, sagte ich leise. Sie sah mich lange an und lächelte. „Einen Ausweis brauche ich von Ihnen nicht. Sie habe ich hier schon dreimal gesehen.“ Bestanden habe ich die Prüfung diesmal übrigens auch nicht.",
      chunks: ["ausgerechnet am Tag der Prüfung", "den Wecker nicht gestellt", "am Abend vorher extra", "sah mich lange an", "einen Ausweis brauche ich von Ihnen nicht", "schon dreimal gesehen"],
      keywords: ["Schuld", "Zug", "Kaffee", "Schwester", "Küchentisch", "Prüferin", "Bestanden"],
      gloss: {
        "Schuld war": "la culpa fue de",
        "Wecker": "despertador",
        "außer Atem": "sin aliento, agitado",
        "leise": "en voz baja",
        "lächelte": "sonrió (lächeln: sonreír)",
        "diesmal": "esta vez", "extra": "a propósito, especialmente"
      } },

    { week: 48, level: "C1", title: "Respekt statt Mitleid",
      es: "Retrato de una abuela de ochenta años: de qué estaba orgullosa, qué la enojaba, a qué le tenía miedo y qué le envidiaban los nietos.",
      text: "Meine Großmutter war ihr Leben lang stolz auf ihre Unabhängigkeit. Mit achtzig Jahren war sie noch neugierig auf jede neue Nachbarin, und mit dem Alter war sie durchaus einverstanden. Nur eines machte sie wütend: wenn jemand sie wie ein Kind behandelte. „Ich bin an Respekt gewöhnt, nicht an Mitleid“, sagte sie dann. Ihre Angst vor Ärzten war allerdings berühmt, und ihre Sehnsucht nach dem Dorf ihrer Kindheit wurde mit den Jahren stärker. Wir Enkel waren oft neidisch auf ihre Ruhe. Erst heute bin ich mir bewusst, wie viel Mut dahintersteckte.",
      chunks: ["stolz auf ihre Unabhängigkeit", "wie ein Kind behandelte", "an Respekt gewöhnt", "Angst vor Ärzten", "Sehnsucht nach dem Dorf", "neidisch auf ihre Ruhe"],
      keywords: ["Leben", "Nachbarin", "Alter", "Mitleid", "Kindheit", "Enkel", "Mut"],
      gloss: {
        "behandelte": "trataba (behandeln: tratar)",
        "Mitleid": "lástima, compasión",
        "Enkel": "nietos",
        "Mut": "coraje",
        "dahintersteckte": "había detrás (dahinterstecken)"
      } },

    { week: 49, level: "C1", title: "Die Katze im Karton",
      es: "Un texto muy serio, con tono de facultad, sobre una pregunta doméstica: por qué los gatos se meten en las cajas.",
      text: "Im Folgenden wird der Frage nachgegangen, warum Katzen so gern in Kartons sitzen. In der Forschung wird angenommen, dass enge Räume den Tieren Sicherheit geben. Belegt wird diese Annahme durch eine Untersuchung aus einem niederländischen Tierheim: Neu angekommene Katzen, die einen Karton hatten, gewöhnten sich deutlich schneller an ihre Umgebung. Es sei allerdings darauf hingewiesen, dass an der Studie nur neunzehn Tiere teilnahmen. Offen bleibt zudem, warum der leere Karton interessanter ist als das teure Spielzeug, das darin geliefert wurde. Hier ist noch von erheblichem Forschungsbedarf auszugehen.",
      chunks: ["wird der Frage nachgegangen", "in der Forschung wird angenommen", "aus einem niederländischen Tierheim", "es sei allerdings darauf hingewiesen", "nur neunzehn Tiere", "der leere Karton"],
      keywords: ["Katzen", "Räume", "Sicherheit", "Annahme", "Umgebung", "Studie", "Spielzeug", "Forschungsbedarf"],
      gloss: {
        "nachgegangen": "investiga (einer Frage nachgehen: investigar una pregunta)",
        "Räume": "espacios (der Raum)",
        "Tieren": "animales",
        "Tiere": "animales (das Tier)",
        "niederländischen": "holandés",
        "Tierheim": "refugio de animales",
        "deutlich": "claramente",
        "Umgebung": "entorno",
        "teilnahmen": "participaron (teilnehmen)",
        "leere": "vacía",
        "geliefert": "entregado, traído (liefern)",
        "erheblichem": "considerable",
        "Forschungsbedarf": "necesidad de seguir investigando"
      } },

    { week: 50, level: "C1", title: "Lob der Liste",
      es: "El resumen de un artículo sobre la gente que hace listas, escrito por alguien que también tiene una.",
      text: "Die Autorin des Artikels geht der Frage nach, warum wir Listen schreiben. Dabei unterscheidet sie zwei Gruppen: Menschen, die alles aufschreiben, und Menschen, die alles vergessen. Erstere wirken gelassen, Letztere sind es. Dies zeigt sie an einem einfachen Beispiel: Wer eine Liste hat, sucht zuerst die Liste. Darüber hinaus hebt sie hervor, dass viele Aufgaben nur notiert werden, damit man sie später durchstreichen kann, womit sie wohl recht hat. Auch auf meinem Zettel steht nämlich gerade: „Zusammenfassung schreiben“. Das Fazit der Autorin ist demnach nicht überraschend, aber tröstlich: Eine unfertige Liste ist der beste Beweis dafür, dass man noch etwas vorhat.",
      chunks: ["warum wir Listen schreiben", "Erstere wirken gelassen", "an einem einfachen Beispiel", "darüber hinaus hebt sie hervor", "das Fazit der Autorin", "der beste Beweis"],
      keywords: ["Artikels", "Gruppen", "Aufgaben", "durchstreichen", "Zettel", "Zusammenfassung", "tröstlich"],
      gloss: {
        "geht der Frage nach": "investiga la pregunta (einer Frage nachgehen)",
        "wirken": "parecen, dan la impresión de estar",
        "durchstreichen": "tachar",
        "Zettel": "papelito",
        "tröstlich": "consolador",
        "unfertige": "sin terminar",
        "Beweis": "prueba (de algo)"
      } },

    { week: 51, level: "C1", title: "Drei Wörter für ein Brötchen",
      es: "Un viaje en tren de Hamburgo a Zúrich, con una parada en Múnich: en cada desayuno cambian el saludo y el nombre del pan.",
      text: "Auf der Reise von Hamburg nach Zürich habe ich gelernt, dass es nicht nur ein Deutsch gibt. Im Norden hieß es noch „Moin“, und ich bestellte ein Brötchen. In München begrüßte mich ein älterer Herr mit „Grüß Gott“, und aus dem Brötchen wurde eine Semmel. In der Schweiz hieß sie dann Weggli, und auch sonst verstand ich zunächst gar nichts: Zwei Frauen unterhielten sich auf Mundart, und erst als ich sie ansprach, wechselten sie ins Hochdeutsche. Früher hätte mich das verunsichert. Inzwischen finde ich, dass gerade diese Vielfalt den Reiz der Sprache ausmacht. Und wer alle Wörter für Brötchen kennt, muss schließlich nirgends hungern.",
      chunks: ["nicht nur ein Deutsch", "ein älterer Herr", "verstand ich zunächst gar nichts", "unterhielten sich auf Mundart", "den Reiz der Sprache", "nirgends hungern"],
      keywords: ["Reise", "Hamburg", "Norden", "München", "Semmel", "Schweiz", "Hochdeutsche", "Vielfalt"],
      gloss: {
        "hieß es": "se decía",
        "zunächst": "al principio",
        "Weggli": "pancito (en Suiza)",
        "auch sonst": "tampoco en lo demás",
        "ansprach": "les hablé (ansprechen: dirigirle la palabra a alguien)",
        "wechselten": "pasaron, cambiaron",
        "Hochdeutsche": "alemán estándar",
        "verunsichert": "hecho sentir inseguro",
        "Inzwischen": "ahora, a esta altura",
        "Reiz": "encanto",
        "ausmacht": "constituye, es lo que hace",
        "nirgends": "en ningún lado",
        "hungern": "pasar hambre"
      } }
  ];
  var api = { TESTI: TESTI };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DictoglossData = api;
})(typeof window !== "undefined" ? window : globalThis);
