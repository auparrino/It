/* Abschlussprüfung C1 (semana 52): Hören, Lesen, Rekonstruktion y Schreiben,
 * en tres versiones (A, B, C).  Solo datos: la lógica está en docs/js/app.js
 * y la forma, explicada en docs/lang/it/esame_data.js (acá sin monólogo).
 * Strukturen y Wortschatz: tools/de/esame_c1.py.
 *
 * Los tamaños son los del Goethe-Zertifikat C1: un aporte a un foro de unas
 * 230 palabras y un mail formal de unas 140.  Las entrevistas son inventadas;
 * los datos de las lecturas (Schreber, Duden, la hora única) son verificables.
 * Control: tools/lib/test_esame.js.  Audio: tools/audio/grabar.py. */
(function (root) { "use strict";
  var ESAME = {
    ascolto: [
      { id: "asc-1", title: "Interview: Warum wir Dinge aufschieben", speakers: ["Moderator", "Psychologin"], sexes: ["m", "f"],
        turns: [
          ["A", "Guten Abend und herzlich willkommen. Wir alle kennen das: Die Steuererklärung liegt seit Wochen auf dem Tisch, und plötzlich putzt man die Fenster. Darüber spreche ich heute mit der Psychologin Miriam Hartwig. Frau Hartwig, sind wir einfach faul?"],
          ["B", "Nein, und das ist mir wichtig. Wer faul ist, tut nichts und fühlt sich wohl dabei. Wer aufschiebt, ist dagegen oft ausgesprochen fleißig, nur eben am falschen Ort. Und er hat die ganze Zeit ein schlechtes Gewissen. Das sieht man von außen nicht."],
          ["A", "Viele sagen, es liege am schlechten Zeitmanagement."],
          ["B", "Das habe ich früher auch geglaubt. Inzwischen sehe ich es anders: Es geht weniger um Zeit als um Gefühle. Eine Aufgabe macht uns Angst, sie langweilt uns, oder wir wissen nicht, wo wir anfangen sollen. Dieses unangenehme Gefühl wollen wir loswerden, und zwar sofort. Also öffnen wir den Kühlschrank."],
          ["A", "Und das funktioniert ja auch."],
          ["B", "Leider ja, für zehn Minuten. Genau deshalb lernen wir es so gut. Die Rechnung kommt später, und zwar mit Zinsen: Die Aufgabe ist noch da, die Zeit ist knapper, und das Gefühl ist schlimmer als vorher."],
          ["A", "Sie arbeiten mit Studierenden. Was beobachten Sie dort?"],
          ["B", "Dass es häufig gerade die Ehrgeizigen trifft. Wer glaubt, die erste Seite müsse schon perfekt sein, schreibt lieber gar keine. Eine Studentin hat mir einmal erzählt, sie habe drei Monate lang Literatur gesammelt, hundertvierzig Artikel, und keinen einzigen Satz geschrieben. Das Sammeln fühlte sich wie Arbeit an, war aber eine Flucht."],
          ["A", "Was haben Sie ihr geraten?"],
          ["B", "Einen absichtlich schlechten ersten Absatz zu schreiben. So schlecht, dass sie ihn niemandem zeigen würde. Sie hat gelacht, und zwei Tage später hatte sie fünf Seiten."],
          ["A", "Das klingt fast zu einfach. Was halten Sie von den vielen Apps, die uns disziplinieren sollen?"],
          ["B", "Sie schaden nicht, aber sie lösen das Problem auch nicht. Manche Leute verbringen einen ganzen Vormittag damit, ihre Aufgabenliste in schönen Farben anzulegen. Mehr hilft es, die Aufgabe so klein zu machen, dass sie lächerlich wirkt: nicht «die Steuer machen», sondern «den Ordner holen»."],
          ["A", "Gibt es denn Fälle, in denen das Aufschieben sogar gut ist?"],
          ["B", "Durchaus. Eine wütende Mail sollte man grundsätzlich bis zum nächsten Morgen liegen lassen. Und manche Entscheidungen werden besser, wenn man eine Nacht darüber schläft. Entscheidend ist, ob ich warte, weil es der Sache nützt, oder ob ich nur weglaufe."],
          ["A", "Und wann sollte man sich Hilfe suchen?"],
          ["B", "Wenn man regelmäßig Fristen versäumt, obwohl einem die Folgen bewusst sind, und wenn man anfängt, sich vor anderen zu verstecken. An den meisten Universitäten gibt es Beratungsstellen, die nichts kosten. Nur sollte man den Anruf nicht aufschieben."],
          ["A", "Ein gutes Schlusswort. Frau Hartwig, vielen Dank für das Gespräch."]
        ],
        questions: [
          ["Worin unterscheidet sich für Frau Hartwig, wer aufschiebt, von einem faulen Menschen?",
           ["Er fühlt sich dabei nicht wohl", "Er arbeitet weniger", "Er weiß nicht, dass er etwas tun muss", "Er putzt nur, wenn andere zusehen"], "Er fühlt sich dabei nicht wohl"],
          ["Was ist ihrer Ansicht nach die eigentliche Ursache?",
           ["Unangenehme Gefühle", "Zu wenig Zeit", "Zu viele Aufgaben auf einmal", "Fehlende Erfahrung im Beruf"], "Unangenehme Gefühle"],
          ["Warum gewöhnen wir uns das Aufschieben so leicht an?",
           ["Weil es kurzfristig wirklich hilft", "Weil die Folgen meistens ausbleiben", "Weil es uns andere Menschen vormachen", "Weil wir dabei Zeit und Geld sparen"], "Weil es kurzfristig wirklich hilft"],
          ["Wen trifft es an der Universität besonders oft?",
           ["Menschen mit hohen Ansprüchen", "Studierende im ersten Semester", "Studierende ohne Interesse am Fach", "Menschen, die nebenbei arbeiten müssen"], "Menschen mit hohen Ansprüchen"],
          ["Was war das Sammeln der Artikel in Wirklichkeit?",
           ["Ein Ausweichen vor dem Schreiben", "Eine notwendige Vorbereitung", "Ein Auftrag der Professorin", "Ein Zeichen dafür, dass sie sich langweilte"], "Ein Ausweichen vor dem Schreiben"],
          ["Welchen Rat gab die Psychologin der Studentin?",
           ["Mit einem schlechten Text zu beginnen", "Den Text zuerst einer Freundin zu zeigen", "Jeden Tag genau fünf Seiten zu schreiben", "Weniger Artikel zu lesen"], "Mit einem schlechten Text zu beginnen"],
          ["Wie beurteilt sie Apps gegen das Aufschieben?",
           ["Als harmlos, aber nicht ausreichend", "Als schädlich für junge Menschen", "Als beste Lösung für Studierende", "Als nützlich, solange sie schön aussehen"], "Als harmlos, aber nicht ausreichend"],
          ["Wann findet sie es vernünftig zu warten?",
           ["Wenn man gerade wütend ist", "Wenn eine Frist bald abläuft", "Wenn die Aufgabe sehr klein ist", "Wenn man eigentlich Hilfe bräuchte"], "Wenn man gerade wütend ist"]
        ],
        completa: [["Die Rechnung kommt später, und zwar mit ___.", "Zinsen"], ["Das Sammeln fühlte sich wie Arbeit an, war aber eine ___.", "Flucht"],
                   ["Man sollte die Aufgabe so klein machen, dass sie ___ wirkt.", "lächerlich"], ["Wer regelmäßig ___ versäumt, sollte sich Hilfe suchen.", "Fristen"]] },

      { id: "asc-2", title: "Reportage: Wenn der Melder piept", speakers: ["Reporterin", "Feuerwehrmann"], sexes: ["f", "m"],
        turns: [
          ["A", "Sie hören «Mittendrin». Heute bin ich in einem Dorf mit achthundert Einwohnern, bei der freiwilligen Feuerwehr. Vor mir sitzt Jochen Brandl, Elektriker und seit einem Jahr Kommandant. Herr Brandl, was passiert, wenn jetzt Ihr Melder piept?"],
          ["B", "Dann ist das Interview vorbei. Im Ernst: Ich lasse alles liegen und laufe los. In wenigen Minuten muss das erste Fahrzeug draußen sein. Ob ich gerade beim Kunden auf der Leiter stehe oder auf der Hochzeit meiner Schwester tanze, spielt keine Rolle."],
          ["A", "Ist Ihnen das wirklich passiert?"],
          ["B", "Das mit der Hochzeit, ja. Ich war im Anzug am Unfallort. Meine Schwester hat ein halbes Jahr nicht mit mir geredet. Inzwischen erzählt sie die Geschichte selbst am liebsten."],
          ["A", "Viele Hörer in der Stadt denken, bei der Feuerwehr arbeiteten nur Profis."],
          ["B", "In den Großstädten ist das auch weitgehend so. Aber die meisten Gemeinden könnten sich das gar nicht leisten. Auf dem Land löschen der Bäcker, die Lehrerin und der Elektriker. Und niemand bekommt dafür ein Gehalt."],
          ["A", "Wie viel hat das eigentlich noch mit Feuer zu tun?"],
          ["B", "Immer weniger. Bei uns war letztes Jahr nur jeder fünfte Einsatz ein Brand. Meistens geht es um Unfälle, um umgestürzte Bäume und um Keller, in denen das Wasser steht. Nach dem starken Regen im Juni haben wir drei Tage lang nur gepumpt."],
          ["A", "Finden Sie noch genug Nachwuchs?"],
          ["B", "Das ist unsere größte Sorge. Nicht weil die Jungen keine Lust hätten. Das höre ich oft, und es ärgert mich. Sie sind ja da, am Abend und am Wochenende. Aber tagsüber arbeiten sie vierzig Kilometer entfernt. Wenn es am Dienstag um elf brennt, sind wir manchmal nur zu fünft."],
          ["A", "Was tun Sie dagegen?"],
          ["B", "Wir alarmieren inzwischen immer gleich das Nachbardorf mit. Das war am Anfang nicht einfach. Es gab da eine alte Geschichte, ein Fußballspiel von 1987, fragen Sie nicht. Und wir haben die Frauen im Dorf direkt angesprochen. Früher hat man gewartet, bis sie von selbst kommen. Heute sind ein Drittel unserer Leute Frauen."],
          ["A", "Müssen die Arbeitgeber Sie denn gehen lassen?"],
          ["B", "Gesetzlich ja, und die Gemeinde ersetzt ihnen den Lohn. Trotzdem merkt man, ob ein Chef es gern tut. Meiner hat gesagt: Wenn es bei mir brennt, will ich ja auch, dass jemand kommt."],
          ["A", "Gibt es Einsätze, die Sie nicht vergessen?"],
          ["B", "Ja. Auf dem Land kennt man die Menschen, die man aus dem Auto holt. Darüber haben die Älteren früher nicht gesprochen. Man trank ein Bier und schwieg. Heute setzen wir uns nach schweren Einsätzen zusammen, und wer will, redet mit jemandem, der dafür ausgebildet ist. Das ist für mich der größte Fortschritt, größer als jedes neue Fahrzeug."],
          ["A", "Und warum machen Sie das alles?"],
          ["B", "Ich könnte jetzt etwas Großes sagen. Aber ehrlich gesagt: weil mich mein Nachbar mit sechzehn einfach mitgenommen hat. Und weil ich nie wieder gehen wollte."],
          ["A", "Herr Brandl, danke, und einen ruhigen Abend."],
          ["B", "Das sagt man bei uns nicht. Das bringt Unglück."]
        ],
        questions: [
          ["Was ist bei der Hochzeit seiner Schwester passiert?",
           ["Er musste mitten im Fest weg", "Er kam wegen eines Unfalls zu spät", "Er wurde beim Tanzen verletzt", "Er hatte den Termin ganz vergessen"], "Er musste mitten im Fest weg"],
          ["Warum haben kleine Gemeinden keine Berufsfeuerwehr?",
           ["Sie wäre zu teuer", "Sie ist dort nicht erlaubt", "Es brennt nie", "Die Einwohner sind dagegen"], "Sie wäre zu teuer"],
          ["Worum geht es bei den meisten Einsätzen?",
           ["Um Unfälle und Wasserschäden", "Um Brände in alten Häusern", "Um Alarme ohne echten Grund", "Um Übungen mit dem Nachbardorf"], "Um Unfälle und Wasserschäden"],
          ["Welches Vorurteil ärgert ihn?",
           ["Die Jugend habe kein Interesse", "Frauen seien für den Dienst zu schwach", "Auf dem Land passiere nie etwas", "Feuerwehrleute verdienten zu viel"], "Die Jugend habe kein Interesse"],
          ["Wann fehlen der Feuerwehr Leute?",
           ["An Werktagen tagsüber", "Am späten Samstagabend", "Mitten in der Nacht", "Vor allem im Winter"], "An Werktagen tagsüber"],
          ["Was machte die Zusammenarbeit mit dem Nachbardorf schwierig?",
           ["Ein alter Streit", "Die große Entfernung", "Die Kosten", "Der Mangel an Fahrzeugen"], "Ein alter Streit"],
          ["Wie hat die Feuerwehr mehr Frauen gewonnen?",
           ["Man hat sie direkt gefragt", "Man hat ihnen Geld angeboten", "Man hat geduldig auf sie gewartet", "Man hat kürzere Einsätze eingeführt"], "Man hat sie direkt gefragt"],
          ["Worin sieht er den größten Fortschritt?",
           ["Man spricht über schwere Einsätze", "Man hat endlich moderne Fahrzeuge", "Die Arbeitgeber zeigen mehr Verständnis", "Die Zahl der Brände ist gesunken"], "Man spricht über schwere Einsätze"]
        ],
        completa: [["Die meisten Gemeinden könnten sich das gar nicht ___.", "leisten"], ["Letztes Jahr war nur jeder fünfte Einsatz ein ___.", "Brand"],
                   ["Die Gemeinde ersetzt den Arbeitgebern den ___.", "Lohn"], ["Früher trank man ein Bier und ___.", "schwieg"]] },

      { id: "asc-3", title: "Gespräch: Ich sage «ich» und meine einen anderen", speakers: ["Moderatorin", "Dolmetscher"], sexes: ["f", "m"],
        turns: [
          ["A", "Schön, dass Sie da sind. Herr Ferrer, Sie sind in Montevideo geboren und dolmetschen seit fünfzehn Jahren an deutschen Gerichten. Was muss man können, außer zwei Sprachen?"],
          ["B", "Schweigen, glaube ich. Na ja, das klingt komisch bei einem Dolmetscher. Aber ich darf nichts hinzufügen und nichts weglassen, auch wenn es mir auf der Zunge liegt. Wenn ein Zeuge lügt und ich merke das, dann übersetze ich die Lüge, und zwar so gut ich kann."],
          ["A", "Auch wenn jemand den Richter beleidigt?"],
          ["B", "Gerade dann. Einmal hat ein Angeklagter den Staatsanwalt beschimpft, ziemlich kreativ sogar. Ich habe es übersetzt, in der Ich-Form, wie immer, und der ganze Saal hat mich angeschaut, als hätte ich das gesagt. Da bin ich schon rot geworden."],
          ["A", "Warum sprechen Sie in der Ich-Form?"],
          ["B", "Weil ich nicht über den Menschen rede, sondern an seiner Stelle. Wenn ich sage «Er sagt, er war zu Hause», dann steht plötzlich eine dritte Person zwischen den beiden. Das schafft Abstand, und es dauert auch länger."],
          ["A", "Was lässt sich am schwersten übersetzen?"],
          ["B", "Nicht die Fachwörter, die kann man lernen. Schwierig sind die kleinen Dinge. Ein Zeuge aus Uruguay sagt zum Beispiel «jetzt gleich», und er meint nicht sofort, sondern irgendwann heute. Oder jemand sagt «mehr oder weniger», und eigentlich heißt es nein. Da muss ich nachfragen, und das darf ich auch, ich muss es nur ankündigen."],
          ["A", "Spielt es eine Rolle, dass Sie aus derselben Gegend kommen wie manche Angeklagte?"],
          ["B", "Es ist eine Versuchung. Viele glauben, ich sei auf ihrer Seite, weil ich so rede wie ihre Cousins. In der Pause fragen sie mich, was sie sagen sollen. Dann gehe ich weg und trinke meinen Kaffee allein. Nicht aus Kälte, sondern weil mir sonst am Ende niemand mehr trauen könnte."],
          ["A", "Haben Sie sich einmal schwer geirrt?"],
          ["B", "Ja, am Anfang. Ich habe ein Datum falsch verstanden, den sechsten statt den sechzehnten. Gemerkt habe ich es erst in der U-Bahn. Ich bin zurückgefahren und habe es der Richterin gesagt. Ich dachte, das war's jetzt mit dem Beruf. Sie hat nur genickt und gesagt: Deswegen rufe ich Sie wieder an."],
          ["A", "Inzwischen übersetzen auch Programme recht gut. Haben Sie Angst um Ihre Arbeit?"],
          ["B", "Um manches schon. Briefe und Formulare, das macht die Maschine heute schneller als ich, da brauchen wir uns nichts vorzumachen. Aber im Gerichtssaal muss jemand verantwortlich sein. Ein Programm kann man nicht fragen, ob es sich sicher ist. Das heißt, fragen kann man es schon, es sagt halt immer ja."],
          ["A", "Träumen Sie eigentlich auf Deutsch oder auf Spanisch?"],
          ["B", "Das werde ich immer gefragt. Auf Deutsch, wenn ich zu spät komme. Auf Spanisch, wenn meine Großmutter vorkommt. Und manchmal dolmetsche ich im Traum zwischen meiner Großmutter und der Richterin, und die beiden verstehen sich ausgezeichnet."]
        ],
        questions: [
          ["Was macht der Dolmetscher, wenn ein Zeuge lügt?",
           ["Er übersetzt genau, was gesagt wurde", "Er informiert in der Pause das Gericht", "Er lässt den Satz einfach weg", "Er warnt den Zeugen vor den Folgen"], "Er übersetzt genau, was gesagt wurde"],
          ["Warum wurde er einmal rot?",
           ["Man sah ihn an, als hätte er geschimpft", "Er hatte ein Schimpfwort falsch übersetzt", "Der Staatsanwalt hatte ihn beleidigt", "Er hatte einen Satz nicht verstanden"], "Man sah ihn an, als hätte er geschimpft"],
          ["Welchen Vorteil hat die Ich-Form?",
           ["Sie schafft weniger Abstand", "Sie klingt deutlich höflicher", "Sie schützt den Dolmetscher", "Sie ist leichter zu lernen"], "Sie schafft weniger Abstand"],
          ["Was ist für ihn am schwersten zu übersetzen?",
           ["Einfache Wörter aus dem Alltag", "Juristische Fachbegriffe", "Sehr lange und komplizierte Sätze", "Beleidigungen, die kreativ sind"], "Einfache Wörter aus dem Alltag"],
          ["Warum trinkt er seinen Kaffee allein?",
           ["Um glaubwürdig zu bleiben", "Um sich in Ruhe vorzubereiten", "Weil er müde ist", "Weil die Richterin es verlangt hat"], "Um glaubwürdig zu bleiben"],
          ["Wie reagierte die Richterin auf seinen Fehler?",
           ["Sie schätzte seine Ehrlichkeit", "Sie beschwerte sich über ihn", "Sie hatte ihn schon bemerkt", "Sie gab ihm keine Arbeit mehr"], "Sie schätzte seine Ehrlichkeit"],
          ["Was kann ein Programm seiner Meinung nach nicht?",
           ["Verantwortung übernehmen", "Briefe schnell übersetzen", "Zwei Sprachen vergleichen", "Auf eine Frage antworten"], "Verantwortung übernehmen"],
          ["Wie klingt seine letzte Antwort?",
           ["Humorvoll und liebevoll", "Enttäuscht und müde", "Belehrend und ziemlich streng", "Unsicher und ängstlich"], "Humorvoll und liebevoll"]
        ],
        completa: [["Ich darf nichts hinzufügen und nichts ___.", "weglassen"], ["Viele glauben, ich sei auf ihrer ___.", "Seite"],
                   ["Ich habe ein ___ falsch verstanden.", "Datum"], ["Im Gerichtssaal muss jemand ___ sein.", "verantwortlich"]] }
    ],

    lettura: [
      { id: "let-1", title: "Ein Garten namens Schreber",
        paragraphs: [
          "Wer mit dem Zug in eine deutsche Großstadt fährt, sieht sie kurz vor dem Bahnhof: winzige Häuschen, sauber geschnittene Hecken, Apfelbäume, eine Fahne, manchmal ein Gartenzwerg. Fremde halten diese Siedlungen gelegentlich für Armenviertel. In Wirklichkeit handelt es sich um Kleingärten, von denen es in Deutschland rund neunhunderttausend gibt. Fast jeder nennt sie Schrebergärten, und fast jeder glaubt, ein Herr Schreber habe sie erfunden.",
          "Moritz Schreber war Arzt in Leipzig, und er hat nie einen Schrebergarten gesehen. Ihn beschäftigte die Gesundheit der Kinder, die in den engen, dunklen Straßen der wachsenden Industriestadt groß wurden. Sie sollten turnen und an der frischen Luft spielen. Er starb 1861. Erst einige Jahre später gründete ein Schuldirektor, Ernst Innozenz Hauschild, zusammen mit Eltern einen Verein, der in Leipzig einen Spielplatz anlegen ließ, und benannte ihn nach dem verstorbenen Arzt.",
          "Von Gärten war zunächst keine Rede. Ein Lehrer namens Heinrich Karl Gesell kam auf die Idee, am Rand der Wiese Beete anzulegen, damit die Kinder das Gärtnern lernten. Die Kinder verloren jedoch bald die Lust, das Unkraut nicht. Also griffen die Eltern zur Schaufel. Aus den Kinderbeeten wurden Familienbeete, man zog Zäune, und schließlich standen dort kleine Lauben. Der Name blieb, obwohl vom ursprünglichen Zweck wenig übrig war.",
          "In den beiden Weltkriegen und in den Jahren danach bekamen die Gärten eine Bedeutung, an die niemand gedacht hatte. Wer ein paar Quadratmeter Erde besaß, hatte Kartoffeln, Kohl und vielleicht ein Kaninchen. Nach 1945 wohnten viele Familien, deren Häuser zerstört waren, sogar in ihrer Laube. Was als Erholung begonnen hatte, war nun eine Frage des Überlebens.",
          "Heute schützt ein eigenes Bundesgesetz den Kleingarten. Die Pacht ist niedrig, dafür sind die Regeln streng. Die Laube darf höchstens vierundzwanzig Quadratmeter groß sein und nicht zum dauernden Wohnen dienen. Und wer nur Rasen mäht und grillt, bekommt Ärger: Nach einem Urteil des Bundesgerichtshofs soll ungefähr ein Drittel der Fläche für Obst und Gemüse genutzt werden. Ob die Hecke zu hoch ist, kontrolliert der Vorstand des Vereins, und zwar gern.",
          "Lange galten die Gärten als Inbegriff der Spießigkeit. Das hat sich geändert. In den Großstädten sind die Wartelisten lang, und neben dem Rentner, der seit vierzig Jahren dieselben Rosen schneidet, gräbt heute eine junge Familie aus dem vierten Stock. Zugleich wächst der Druck, denn wo Wohnungen fehlen, wecken große grüne Flächen Begehrlichkeiten. Vielleicht muss man sich an den Anfang erinnern: Es ging einmal darum, dass Kinder in einer engen Stadt Luft bekommen."
        ],
        titles: ["Billig, aber nicht frei", "Der Mann, der nichts davon wusste", "Ein Garten für jedes Kind", "Was man vom Zug aus sieht", "Begehrt und bedroht", "Als die Kinder keine Lust mehr hatten", "Warum die Vereine verschwinden", "Kartoffeln statt Erholung"],
        match: [3, 1, 5, 7, 0, 4],
        vf: [
          ["Reisende verwechseln Kleingärten manchmal mit einem Armenviertel.", true, "Fremde halten diese Siedlungen gelegentlich für Armenviertel."],
          ["Moritz Schreber legte in Leipzig den ersten dieser Gärten an.", false, "Moritz Schreber war Arzt in Leipzig, und er hat nie einen Schrebergarten gesehen."],
          ["Dem Verein ging es am Anfang um einen Platz zum Spielen.", true, "einen Verein, der in Leipzig einen Spielplatz anlegen ließ"],
          ["Die Eltern übernahmen die Beete, weil die Kinder das Interesse verloren.", true, "Die Kinder verloren jedoch bald die Lust, das Unkraut nicht. Also griffen die Eltern zur Schaufel."],
          ["Nach dem Zweiten Weltkrieg durfte niemand in einer Laube wohnen.", false, "Nach 1945 wohnten viele Familien, deren Häuser zerstört waren, sogar in ihrer Laube."],
          ["Wer seinen Garten nur zum Grillen nutzt, hält sich an die Regeln.", false, "Und wer nur Rasen mäht und grillt, bekommt Ärger"],
          ["In den großen Städten will heute kaum noch jemand einen Kleingarten.", false, "In den Großstädten sind die Wartelisten lang"],
          ["Der Mangel an Wohnungen ist für die Gärten eine Gefahr.", true, "wo Wohnungen fehlen, wecken große grüne Flächen Begehrlichkeiten"]
        ] },

      { id: "let-2", title: "Das Buch, das immer recht hat",
        paragraphs: [
          "«Steht das so im Duden?» In Deutschland beendet diese Frage fast jede Diskussion über ein Komma. Der Duden ist mehr als ein Buchtitel. Er ist eine Instanz, an die man sich wendet, wenn zwei Menschen gleichzeitig recht haben wollen. Dass dahinter ein Mann steckt, der Konrad hieß und eine Schule leitete, wissen die wenigsten.",
          "Als Konrad Duden in den siebziger Jahren des neunzehnten Jahrhunderts das Gymnasium in Schleiz leitete, herrschte in den deutschen Schulen ein Durcheinander. Viele Schulen hatten ihre eigenen Regeln, und manchmal schrieben sogar zwei Lehrer desselben Hauses dasselbe Wort verschieden. Für die Kinder war das nicht nur lästig, sondern ungerecht: Was gestern richtig gewesen war, wurde heute rot angestrichen.",
          "1880 veröffentlichte Duden, inzwischen Direktor in Hersfeld, ein schmales Wörterbuch mit rund siebenundzwanzigtausend Stichwörtern. Es kostete eine Mark und erklärte fast nichts; es zeigte vor allem, wie man die Wörter schreibt. Sein Grundsatz klang einfach: Schreib, wie du sprichst. Dass er dabei Kompromisse schließen musste, wusste er selbst am besten.",
          "Der Erfolg kam schneller als die amtliche Anerkennung. Reichskanzler Bismarck hatte seinen Beamten sogar verboten, die neue Schulorthographie zu benutzen. So lernten die Kinder eine Schreibung, die sie später im Amt wieder vergessen mussten. Erst 1901 einigte sich eine Konferenz in Berlin auf gemeinsame Regeln, die kurz darauf in Deutschland, Österreich und der Schweiz galten.",
          "Duden starb 1911, sein Name wurde zum Titel. Im geteilten Deutschland gab es zwei davon, einen aus Mannheim und einen aus Leipzig, und wer sie nebeneinanderlegt, liest zwischen den Stichwörtern Politik: Manche Wörter fehlten auf der einen, manche auf der anderen Seite. Nach der Wiedervereinigung erschien 1991 wieder ein gemeinsamer Band.",
          "Heute entscheidet der Duden streng genommen gar nichts mehr. Über die amtlichen Regeln wacht seit 2004 ein Rat, in dem mehrere Länder vertreten sind. Die Redaktion des Wörterbuchs versteht sich auch nicht als Polizei. Sie beobachtet, welche Wörter die Leute tatsächlich benutzen, und nimmt sie auf, wenn sie oft genug vorkommen. Regelmäßig empört sich dann jemand, weil ein Wort darin steht, das er hässlich findet. Dabei verwechselt er zwei Dinge: ein Wort zu verzeichnen und es zu empfehlen."
        ],
        titles: ["Zwei Länder, zwei Bände", "Beobachten, nicht befehlen", "In der Schule richtig, im Amt verboten", "Wenn zwei Menschen recht haben wollen", "Warum niemand mehr nachschlägt", "Ein Fehler, je nach Lehrer", "Klein, billig und ohne Erklärungen", "Ein Dichter gegen die Regeln"],
        match: [3, 5, 6, 2, 0, 1],
        vf: [
          ["Die meisten Deutschen wissen, dass Duden der Name eines Schulleiters war.", false, "Dass dahinter ein Mann steckt, der Konrad hieß und eine Schule leitete, wissen die wenigsten."],
          ["Ein Wort konnte an derselben Schule auf zwei Arten geschrieben werden.", true, "manchmal schrieben sogar zwei Lehrer desselben Hauses dasselbe Wort verschieden"],
          ["Das Wörterbuch von 1880 erklärte ausführlich, was die Wörter bedeuten.", false, "Es kostete eine Mark und erklärte fast nichts"],
          ["Duden war überzeugt, dass sein Grundsatz ohne Ausnahme funktionierte.", false, "Dass er dabei Kompromisse schließen musste, wusste er selbst am besten."],
          ["Bismarck unterstützte die neue Orthographie der Schulen.", false, "Reichskanzler Bismarck hatte seinen Beamten sogar verboten, die neue Schulorthographie zu benutzen."],
          ["Die Regeln von 1901 galten bald in drei Ländern.", true, "die kurz darauf in Deutschland, Österreich und der Schweiz galten"],
          ["An den Wörtern der beiden Bände ließ sich die Teilung des Landes erkennen.", true, "Manche Wörter fehlten auf der einen, manche auf der anderen Seite."],
          ["Dass ein Wort im Duden steht, ist noch keine Empfehlung.", true, "Dabei verwechselt er zwei Dinge: ein Wort zu verzeichnen und es zu empfehlen."]
        ] },

      { id: "let-3", title: "Als jede Stadt ihre eigene Zeit hatte",
        paragraphs: [
          "Wer um 1850 in Berlin mittags um zwölf auf die Uhr sah und jemanden in Köln hätte fragen können, wie spät es dort sei, hätte eine überraschende Antwort bekommen: kurz nach halb zwölf. Keiner der beiden hätte sich geirrt. Jede Stadt richtete sich nach ihrer eigenen Sonne, und die geht im Westen nun einmal später auf.",
          "Jahrhundertelang störte das niemanden. Wer mit der Kutsche von einer Stadt in die andere reiste, brauchte Tage und stellte bei der Ankunft, falls er überhaupt eine Taschenuhr besaß, den Zeiger ein wenig vor oder zurück. Der Unterschied ging im Staub der Straße unter. Zum Problem wurde er erst, als sich etwas schneller bewegte als ein Pferd.",
          "Die Eisenbahn machte aus der Eigenart eine Gefahr. Auf Strecken mit einem einzigen Gleis konnte ein Irrtum von wenigen Minuten Menschenleben kosten. Die Bahnen führten deshalb für ihren Betrieb einheitliche Zeiten ein, in vielen Fahrplänen für die Reisenden aber standen weiterhin die Ortszeiten. Am schlimmsten war es am Bodensee, an den damals fünf Staaten grenzten: Dort galten fünf verschiedene Zeiten, und wer umsteigen wollte, musste rechnen können.",
          "Dass man sich schließlich einigte, lag nicht nur an den Reisenden. Im März 1891 hielt der neunzigjährige Feldmarschall Moltke im Reichstag eine Rede, in der er eine einzige Zeit für das ganze Land forderte: Im Krieg müssten die Züge der Armee pünktlich sein. Wenige Wochen später war er tot, seine Argumente überlebten ihn. Am 1. April 1893 trat das Gesetz in Kraft. Seitdem richtet sich Deutschland nach dem fünfzehnten Längengrad, der durch Görlitz verläuft, ganz im Osten des Landes.",
          "Nicht alle waren begeistert. Im Westen mussten die Menschen, wenn die Fabrik um sechs Uhr öffnete, nun etwa eine halbe Stunde früher aufstehen, gemessen an der Sonne. Durfte der Staat wirklich bestimmen, wann Mittag ist? Auf den Dörfern änderte sich zunächst wenig. Die Kühe hatten das Gesetz nicht gelesen.",
          "Seit 1916 gibt es zudem eine Zeit, die mit der Sonne gar nichts mehr zu tun haben will: Mitten im Ersten Weltkrieg stellte Deutschland als eines der ersten Länder im Frühjahr die Uhren vor, um Kohle zu sparen. Die Sommerzeit wurde abgeschafft, wieder eingeführt und noch einmal abgeschafft; seit 1980 ist sie zurück, und jedes Jahr im März wird darüber gestritten, ob sie bleiben soll. Vielleicht ist das der Preis der gemeinsamen Zeit. Solange jede Stadt ihre eigene hatte, gab es am Bodensee fünf Uhren, aber keinen Streit darüber, welche die richtige sei."
        ],
        titles: ["Die Kirche gegen die Uhr", "Fünf Uhren an einem See", "Ein Streit, der jedes Jahr wiederkommt", "Zwölf Uhr ist nicht überall zwölf Uhr", "Die Rede eines alten Generals", "Warum Züge heute zu spät kommen", "Als niemand es eilig hatte", "Eine halbe Stunde weniger Schlaf"],
        match: [3, 6, 1, 4, 7, 2],
        vf: [
          ["Um 1850 gingen die Uhren in Köln anders als in Berlin.", true, "Jede Stadt richtete sich nach ihrer eigenen Sonne"],
          ["Wer mit der Kutsche reiste, ärgerte sich über den Zeitunterschied.", false, "Jahrhundertelang störte das niemanden."],
          ["Mit der Eisenbahn verschwanden die Ortszeiten sofort aus den Fahrplänen.", false, "in vielen Fahrplänen für die Reisenden aber standen weiterhin die Ortszeiten"],
          ["Moltke dachte bei seiner Forderung vor allem an die Armee.", true, "Im Krieg müssten die Züge der Armee pünktlich sein."],
          ["Als das Gesetz in Kraft trat, lebte Moltke nicht mehr.", true, "Wenige Wochen später war er tot, seine Argumente überlebten ihn."],
          ["Für die Menschen im Westen änderte sich durch das Gesetz nichts.", false, "nun etwa eine halbe Stunde früher aufstehen, gemessen an der Sonne"],
          ["Mit der Sommerzeit wollte man ursprünglich Kohle sparen.", true, "stellte Deutschland als eines der ersten Länder im Frühjahr die Uhren vor, um Kohle zu sparen"],
          ["Die Sommerzeit gilt seit 1916 ohne Unterbrechung.", false, "Die Sommerzeit wurde abgeschafft, wieder eingeführt und noch einmal abgeschafft"]
        ] }
    ],

    ricostruzione: [
      { id: "ric-1", title: "Der Schlüssel", paragraphs: [
        "Als Frau Lindner an einem Freitagabend nach Hause kam, stellte sie vor der Wohnungstür fest, dass ihr Schlüssel nicht in der Tasche war.",
        "Zuerst leerte sie die ganze Tasche auf der Treppe aus. Zum Vorschein kamen drei Kugelschreiber und ein alter Fahrschein, sonst nichts.",
        "Daraufhin klingelte sie bei ihrem Nachbarn, mit dem sie in neun Jahren kaum ein Wort gewechselt hatte, und bat ihn, telefonieren zu dürfen.",
        "Der alte Herr nickte, stellte ihr aber erst einmal einen Teller Suppe hin. Während sie aß, erfuhr sie, dass er früher Uhrmacher gewesen war.",
        "Erst nach dem Essen rief sie den Schlüsseldienst an, der eine Stunde brauchte und zweihundert Euro verlangte.",
        "Den Schlüssel fand sie am nächsten Morgen im Kühlschrank, neben der Butter. Seitdem isst sie jeden Freitag Suppe, und zwar eine Tür weiter."] },
      { id: "ric-2", title: "Das falsche Paket", paragraphs: [
        "Im Dezember brachte der Postbote ein Paket, auf dem zwar die richtige Hausnummer, aber ein unbekannter Name stand.",
        "Tobias nahm es trotzdem an, weil er dachte, jemand im Haus werde sich schon melden.",
        "Doch auch nach einer Woche hatte niemand danach gefragt. Deshalb hängte er einen Zettel in den Flur.",
        "Auf diesen Zettel antwortete am selben Abend ein Kind mit rotem Stift: «Das ist von meiner Oma. Sie schreibt unseren alten Namen.»",
        "Das Mädchen wohnte, wie sich herausstellte, mit seiner Mutter im fünften Stock und hatte seit Tagen auf das Paket gewartet.",
        "Zum Dank bekam Tobias zwei von den Keksen, die darin lagen. Sie waren steinhart, und er aß beide."] },
      { id: "ric-3", title: "Die letzte Straßenbahn", paragraphs: [
        "Kurz nach Mitternacht stieg Murat in die letzte Straßenbahn, setzte sich ans Fenster und schlief sofort ein.",
        "Er wachte erst auf, als es ganz still war. Die Lichter waren aus, und draußen standen andere Bahnen, eine neben der anderen.",
        "Da begriff er, dass man ihn im Depot vergessen hatte, und drückte auf jeden Knopf, den er finden konnte.",
        "Einer davon schien der richtige zu sein, denn nach einigen Minuten näherte sich das Licht einer Taschenlampe.",
        "Dahinter tauchte eine Frau in Arbeitskleidung auf, die gerade die Wagen putzte. Sie war weniger überrascht als er: «Sie sind diesen Monat schon der Dritte.»",
        "Nachdem sie ihm einen Kaffee gegeben hatte, brachte sie ihn zum Tor. Von dort ging er zu Fuß nach Hause, hellwach."] }
    ],

    scritture: [
      { id: "scr-1", kind: "argomentativo", words: 230, min: 200, max: 280,
        t: "In einem Online-Forum wird diskutiert, ob Universitäten feste Abgabefristen abschaffen sollten. Schreib einen Forumsbeitrag: Äußere deine Meinung, nenne Gründe für und gegen feste Fristen, beschreib ein Beispiel aus deiner Erfahrung und schlag einen Kompromiss vor.",
        punti: [["tu opinión", ["meinung", "erachtens", "ansicht", "ich finde", "ich bin der"]], ["razones a favor y en contra", ["einerseits", "dafür", "dagegen", "vorteil", "nachteil"]], ["un ejemplo tuyo", ["beispiel", "erfahrung", "als ich", "ich habe"]], ["la propuesta", ["vorschlag", "kompromiss", "könnte", "wäre"]]] },
      { id: "scr-2", kind: "formale", words: 140, min: 120, max: 180,
        t: "Du hast dich vor zwei Jahren um einen Kleingarten beworben und stehst noch immer auf der Warteliste. Schreib dem Vorstand des Vereins eine E-Mail: Erkläre, warum du schreibst, frag nach dem Stand deiner Bewerbung, begründe dein Interesse und biete deine Hilfe im Verein an.",
        punti: [["por qué escribís", ["ich schreibe", "ich wende mich", "vor zwei jahren", "beworben"]], ["la pregunta", ["ob ", "stand", "wann", "warteliste"]], ["tu interés", ["weil", "da ich", "interesse", "gern"]], ["la oferta", ["helfen", "hilfe", "biete", "unterstützen", "mitarbeiten"]]] },
      { id: "scr-3", kind: "argomentativo", words: 230, min: 200, max: 280,
        t: "Eine Zeitung fragt ihre Leser: «Sollten alle jungen Menschen ein Jahr lang etwas für die Gemeinschaft tun müssen?» Schreib einen Beitrag für das Forum: Äußere deine Meinung, nenne Gründe dafür und dagegen, beschreib, was ein solches Jahr in deinem Land bewirken könnte, und geh auf ein Gegenargument ein.",
        punti: [["tu opinión", ["meinung", "erachtens", "ansicht", "ich finde", "ich bin der"]], ["razones a favor y en contra", ["einerseits", "dafür", "dagegen", "vorteil", "nachteil"]], ["en tu país", ["in meinem land", "argentinien", "bei uns", "könnte"]], ["la objeción", ["zwar", "allerdings", "man könnte", "einwand", "trotzdem"]]] },
      { id: "scr-4", kind: "formale", words: 140, min: 120, max: 180,
        t: "Du hast bei einer Sprachschule einen Schreibkurs bezahlt, der zwei Tage vor dem Beginn abgesagt wurde. Schreib der Leitung eine E-Mail: Schildere, was passiert ist, erkläre, welche Folgen das für dich hat, verlange dein Geld zurück oder einen neuen Termin und setz eine Frist.",
        punti: [["qué pasó", ["abgesagt", "kurs", "bezahlt"]], ["las consecuencias", ["deshalb", "dadurch", "leider", "folge"]], ["el pedido", ["erstatten", "zurück", "termin", "geld"]], ["el plazo", ["bis ", "frist", "innerhalb", "spätestens"]]] },
      { id: "scr-5", kind: "argomentativo", words: 230, min: 200, max: 280,
        t: "In einem Forum steht die Frage: «Lohnt es sich noch, Fremdsprachen zu lernen, wenn Programme fast alles übersetzen?» Schreib einen Beitrag: Äußere deine Meinung, nenne Gründe dafür und dagegen, beschreib eine Situation, in der ein Programm nicht genügt, und gib den anderen im Forum einen Rat.",
        punti: [["tu opinión", ["meinung", "erachtens", "ansicht", "ich finde", "ich bin der"]], ["razones a favor y en contra", ["einerseits", "dafür", "dagegen", "vorteil", "nachteil"]], ["la situación", ["situation", "beispiel", "wenn man", "als ich"]], ["el consejo", ["empfehle", "rate", "sollte", "würde"]]] },
      { id: "scr-6", kind: "formale", words: 140, min: 120, max: 180,
        t: "Wegen einer Zugverspätung hast du einen wichtigen Termin beim Ausländeramt verpasst. Schreib der zuständigen Sachbearbeiterin eine E-Mail: Entschuldige dich, erkläre, was passiert ist, bitte um einen neuen Termin und frag, ob du die Unterlagen vorher per Mail schicken kannst.",
        punti: [["la disculpa", ["entschuldig", "leid", "bedaure"]], ["qué pasó", ["zug", "verspätung", "verpasst"]], ["el turno nuevo", ["neuen termin", "termin"]], ["los papeles", ["unterlagen", "schicken", "mail", "vorab"]]] }
    ],

    versioni: [
      { id: "A", ascolto: "asc-1", lettura: "let-1", ricostruzione: "ric-1", scrittura: ["scr-1", "scr-2"] },
      { id: "B", ascolto: "asc-2", lettura: "let-2", ricostruzione: "ric-2", scrittura: ["scr-3", "scr-4"] },
      { id: "C", ascolto: "asc-3", lettura: "let-3", ricostruzione: "ric-3", scrittura: ["scr-5", "scr-6"] }
    ]
  };
  function find(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  // Una versión con los objetos en lugar de los id.
  ESAME.versione = function (id) {
    var v = find(ESAME.versioni, id);
    return v && { id: v.id, ascolto: find(ESAME.ascolto, v.ascolto), monologo: null, lettura: find(ESAME.lettura, v.lettura),
                  ricostruzione: find(ESAME.ricostruzione, v.ricostruzione), scrittura: v.scrittura.map(function (x) { return find(ESAME.scritture, x); }) };
  };
  if (typeof module === "object" && module.exports) module.exports = ESAME; else root.EsameData = ESAME;
})(typeof window !== "undefined" ? window : globalThis);
