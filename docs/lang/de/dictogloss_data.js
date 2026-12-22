/* Dictogloss: veinte textos, uno cada dos o tres semanas, con seis bloques léxicos a recuperar. Solo datos.
   Semanas 2-51.  El alumno escucha el texto dos veces, anota palabras clave y lo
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

    { week: 7, level: "A1", title: "Paul hat keine Zeit",
      es: "Paul tiene muchos hobbies y una semana complicada: cada día quiere hacer algo y cada día algo se lo impide.",
      text: "Paul hat viele Hobbys, aber er hat keine Zeit. Am Montag will er schwimmen, aber er muss bis sieben Uhr arbeiten. Am Dienstag möchte er kochen, aber er kann nicht gut kochen. Am Mittwoch will er Gitarre spielen, aber er darf in der Nacht keine Musik machen. Am Samstag schläft er bis elf Uhr. Und am Sonntag will er wandern, aber es regnet.",
      chunks: ["hat viele Hobbys", "muss bis sieben Uhr arbeiten", "kann nicht gut kochen", "Gitarre spielen", "darf in der Nacht", "will er wandern"],
      keywords: ["Hobbys", "Zeit", "schwimmen", "kochen", "Gitarre", "Musik", "Sonntag"],
      gloss: {
        "bis sieben Uhr": "hasta las siete",
        "es regnet": "llueve"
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

    { week: 15, level: "A2", title: "Welches Kleid?",
      es: "Mañana hay un casamiento y Anna, delante del espejo, no sabe qué ponerse. La hija lo tiene clarísimo.",
      text: "Morgen ist die Hochzeit, und Anna steht vor dem Spiegel. Welches Kleid soll sie nehmen? Das blaue ist schön, aber zu eng. Das grüne ist bequem, aber die Farbe steht ihr nicht. Sie probiert den schwarzen Rock und die weiße Bluse an. Auf dem Boden liegen schon alle Schuhe. Dann kommt ihre Tochter ins Zimmer und sagt: „Mama, nimm das rote Kleid! Das grüne hat Oma auch.“",
      chunks: ["vor dem Spiegel", "welches Kleid", "die Farbe steht ihr nicht", "den schwarzen Rock", "auf dem Boden", "das rote Kleid"],
      keywords: ["Hochzeit", "Spiegel", "Farbe", "Rock", "Bluse", "Schuhe", "Tochter"],
      gloss: {} },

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

    { week: 20, level: "A2", title: "Ein Konto in Wien",
      es: "Julia se mudó hace poco a Viena y quiere abrir una cuenta en el banco. Hacen falta un turno, un formulario y algo de paciencia.",
      text: "Seit einem Monat wohnt Julia in Wien, aber sie hat noch kein Konto. Heute geht sie mit ihrem Ausweis zur Bank. Der Mann am Schalter ist freundlich, aber ohne Termin geht es nicht. Am Freitag kommt sie wieder, füllt ein Formular aus und unterschreibt. Nach zehn Minuten ist alles fertig. Danach läuft sie durch den Park zur Post und schickt ihrer Mutter einen langen Brief.",
      chunks: ["seit einem Monat", "mit ihrem Ausweis", "ohne Termin geht es nicht", "füllt ein Formular aus", "durch den Park", "einen langen Brief"],
      keywords: ["Wien", "Konto", "Bank", "Schalter", "Freitag", "Post", "Mutter"],
      gloss: {
        "freundlich": "amable",
        "kommt sie wieder": "vuelve (wiederkommen: volver)"
      } },

    { week: 22, level: "B1", title: "Opa und die Nachrichten",
      es: "Todas las noches a las ocho, el abuelo mira el noticiero y se enoja con los políticos. La abuela tiene otro sueño.",
      text: "Jeden Abend um acht wartet mein Großvater auf die Nachrichten. Er interessiert sich für Politik, aber er ärgert sich über alle Politiker. „Worüber ärgerst du dich heute?“, fragt meine Oma. „Über den neuen Minister!“ Dann erinnert er sich an früher: Als er jung war, sprachen die Leute im Café über Politik und nicht im Internet. Meine Oma lacht und denkt an etwas anderes. Sie träumt von einem Abend ohne Fernseher. Aber dafür interessiert sich mein Großvater leider nicht.",
      chunks: ["auf die Nachrichten", "interessiert sich für Politik", "worüber ärgerst du dich", "erinnert er sich an früher", "denkt an etwas anderes", "träumt von einem Abend"],
      keywords: ["Großvater", "Nachrichten", "Politik", "Minister", "Café", "Oma", "Fernseher"],
      gloss: {
        "lacht": "se ríe (lachen: reírse)"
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
