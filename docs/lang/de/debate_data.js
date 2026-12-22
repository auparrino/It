/*
 * Los cuatro dilemas del alemán: una pregunta abierta sobre lo que se acaba de
 * leer en las historias por entregas (pu-05 y pu-10, Georg Elser; pu-20 y pu-30,
 * el Círculo de Viena).  Cada postura trae el mejor argumento en contra, con la
 * gramática de la semana del episodio.  Los usa docs/js/debate.js.
 */
(function (root) {
  "use strict";

  root.DEBATE_DATA = {
    "pu-05": {
      week: 5,
      q: "¿Hizo bien Georg en no contarle a su hermana lo de la bomba?",
      qL: "Georg sagt Maria nichts über die Bombe. Ist das richtig?",
      sides: [
        { es: "Sí, callar estuvo bien.",
          l: "Ja, das ist richtig.",
          against: "Maria ist Georgs Schwester. Sie gibt dreißig Mark und fragt: Warum? Aber Georg hat keine Antwort. Das ist nicht fair. Die Gefahr ist groß, und Maria kennt sie nicht. Dann kommt die Polizei, und Maria versteht nichts. Braucht sie keine Antwort?",
          gloss: {"gibt": "da", "warum": "por qué", "fair": "justo", "gefahr": "peligro", "dann": "después", "polizei": "policía", "versteht": "entiende", "aber": "pero", "nichts": "nada", "antwort": "respuesta", "schwester": "hermana"} },
        { es: "No, tendría que haberle dicho la verdad.",
          l: "Nein, das ist falsch.",
          against: "Maria kennt den Plan nicht, und das ist gut für sie. Die Polizei kommt und fragt, und Maria hat keine Antwort. Sie hat also auch keine Schuld. So ist nur Georg in Gefahr. Das ist keine Lüge, das ist Liebe. Und vielleicht sagt Maria: Halt! Dann hat er ein Problem.",
          gloss: {"polizei": "policía", "also": "entonces, por lo tanto", "schuld": "culpa", "gefahr": "peligro", "nur": "solo", "lüge": "mentira", "liebe": "amor", "vielleicht": "quizás", "halt": "¡pará!", "dann": "entonces", "sagt": "dice", "antwort": "respuesta"} }
      ],
      use: [
        ["Das ist richtig.", "Está bien, es correcto."],
        ["Das ist falsch.", "Está mal."],
        ["Ja, aber …", "Sí, pero…"],
        ["Ich finde das gut.", "Me parece bien."],
        ["Ich finde das nicht gut.", "No me parece bien."],
        ["Das ist gut für …", "Es bueno para…"],
        ["Das ist fair. / Das ist nicht fair.", "Es justo. / No es justo."]
      ],
      model: [
        "Ja, das ist richtig. Maria kennt den Plan nicht, und das ist gut für sie. Die Polizei fragt, aber Maria hat keine Antwort.",
        "Nein, ich finde das nicht gut. Maria ist Georgs Schwester, und sie gibt dreißig Mark. Sie fragt: Warum? Georg hat keine Antwort, und das ist falsch."
      ]
    },

    "pu-10": {
      week: 7,
      q: "La luz de la Türkenstraße recuerda a Georg. ¿Tendría que nombrar también a los que mató la bomba, como Maria Henle?",
      qL: "Das Licht an der Türkenstraße ist für Georg. Muss man dort auch den Namen Maria Henle lesen können?",
      sides: [
        { es: "Sí, los dos nombres tienen que estar juntos.",
          l: "Ja, man muss dort auch Maria Henle sehen.",
          against: "Ein Licht kann nicht alles sagen. Georg will den Krieg stoppen, und das will viele Jahre niemand wissen. Jetzt hat er endlich einen Platz. Maria Henle soll auch einen Platz haben, aber nicht hier. Zwei Namen zusammen: Das kann man nicht verstehen. Man darf Mut und Unglück nicht mischen.",
          gloss: {"krieg": "guerra", "stoppen": "parar", "jahre": "años", "niemand": "nadie", "jetzt": "ahora", "endlich": "por fin", "platz": "lugar", "zusammen": "juntos", "mut": "coraje", "unglück": "desgracia", "mischen": "mezclar", "licht": "luz", "alles": "todo"} },
        { es: "No, cada uno necesita su propio lugar.",
          l: "Nein, Maria Henle soll einen Platz haben, aber nicht hier.",
          against: "Maria Henle will an diesem Abend nur arbeiten. Dann sind zwei Kinder ohne Mutter. Das Licht zeigt Georg, aber es sagt nichts über die Toten. Wer kann das wissen? Man sieht nur die halbe Geschichte. Ein Held muss kein Heiliger sein, und wir dürfen auch die Opfer nicht vergessen.",
          gloss: {"diesem": "esa", "dann": "después", "ohne": "sin", "licht": "luz", "zeigt": "muestra", "nichts": "nada", "toten": "muertos", "halbe": "media", "geschichte": "historia", "held": "héroe", "heiliger": "santo", "opfer": "víctimas", "vergessen": "olvidar", "nur": "solo"} }
      ],
      use: [
        ["Man muss …", "Hay que…"],
        ["Man darf nicht …", "No se debe…"],
        ["Man kann auch …", "También se puede…"],
        ["Ich finde, …", "Me parece que…"],
        ["Das ist richtig, aber …", "Es cierto, pero…"],
        ["zum Beispiel", "por ejemplo"],
        ["Hier soll … sein.", "Acá tendría que estar…"]
      ],
      model: [
        "Ich finde, man muss dort auch den Namen Maria Henle lesen können. Georg hat Mut, das ist richtig, aber acht Menschen sind tot. Man darf die Toten nicht vergessen.",
        "Ich finde, das Licht soll nur für Georg sein. Viele Jahre will niemand den Namen Georg Elser kennen. Maria Henle soll auch einen Platz haben, zum Beispiel in der Stadt. Zwei Namen zusammen kann man nicht gut verstehen."
      ]
    },

    "pu-20": {
      week: 12,
      q: "Schlick conocía el peligro. ¿Hizo bien en seguir dando clase en el mismo lugar?",
      qL: "Schlick hat die Gefahr gekannt, aber er ist geblieben. War das richtig?",
      sides: [
        { es: "Sí, hizo bien en seguir.",
          l: "Ja, das war richtig.",
          against: "Fünf Jahre lang hat Nelböck gedroht. Auf der Treppe war Schlick nicht allein: Eine Studentin ist mit ihm gegangen, und im Haus waren viele Menschen. Er hatte auch Freunde in Amerika. Dort hat er schon Vorlesungen gehalten. Warum ist er nicht dorthin gefahren? Mut ist gut, aber ein toter Lehrer kann nichts mehr erklären.",
          gloss: {"gedroht": "amenazado", "treppe": "escalera", "allein": "solo", "menschen": "personas", "dort": "ahí", "vorlesungen": "cursos (Vorlesungen halten: dar cursos)", "gehalten": "dado (un curso)", "warum": "por qué", "dorthin": "para allá", "mut": "coraje", "toter": "muerto", "erklären": "explicar"} },
        { es: "No, tendría que haberse ido o parado.",
          l: "Nein, das war ein Fehler.",
          against: "Schlick hat alles richtig gemacht. Zweimal hat er die Polizei gerufen, aber sie hat ihn nur kurz geschützt. Fünf Jahre im Versteck: Das ist kein Leben. Und ein Mann mit einer Pistole darf nicht entscheiden: Dieser Professor spricht, und dieser schweigt. Schlick ist geblieben, und so ist auch die Universität ein bisschen frei geblieben. Schuld hatte nur der Mörder.",
          gloss: {"alles": "todo", "polizei": "policía", "geschützt": "protegido", "versteck": "escondite", "leben": "vida", "pistole": "pistola", "entscheiden": "decidir", "dieser": "este", "schweigt": "se calla", "bisschen": "poquito", "frei": "libre", "schuld": "culpa", "mörder": "asesino"} }
      ],
      use: [
        ["Ich finde, …", "Me parece que…"],
        ["Das war richtig.", "Estuvo bien."],
        ["Das war ein Fehler.", "Fue un error."],
        ["Er hatte recht.", "Tenía razón."],
        ["Das stimmt, aber …", "Es cierto, pero…"],
        ["zum Beispiel", "por ejemplo"],
        ["Warum hat er nicht …?", "¿Por qué no…?"],
        ["Man darf nicht …", "No se debe…"]
      ],
      model: [
        "Ich finde, das war richtig. Schlick hat die Polizei gerufen und dann seine Arbeit gemacht. Er war Lehrer, und seine Studenten haben ihn gebraucht. Ein Mann mit einer Pistole darf nicht entscheiden: Dieser Professor muss gehen.",
        "Ich finde, das war ein Fehler. Schlick hat die Gefahr gekannt, und die Polizei hat ihm nicht lange geholfen. Warum hat er nicht ein Jahr in Amerika gearbeitet? Auf der Treppe waren zum Beispiel auch Studenten in Gefahr."
      ]
    },

    "pu-30": {
      week: 26,
      q: "Quien difunde odio, ¿tiene parte de la culpa cuando otro mata?",
      qL: "Ist jemand, der Hass verbreitet, mitschuldig, wenn ein anderer tötet?",
      sides: [
        { es: "Sí, quien difunde odio comparte la culpa.",
          l: "Ja, wer Hass verbreitet, trägt einen Teil der Schuld.",
          against: "Tausende lasen damals die gleichen Zeitungen, aber nur einer schoss. Wenn der Autor eines Textes schuldig ist, wo hört die Schuld dann auf: beim Drucker, beim Leser? Außerdem könnte jeder Täter sagen, dass nicht er schuld ist, sondern die Zeitung. Und eine Regierung könnte wegen dieser Regel jeden Kritiker bestrafen. Für eine Tat ist der verantwortlich, der sie tut.",
          gloss: {"tausende": "miles", "damals": "en ese entonces", "schoss": "disparó", "schuldig": "culpable", "drucker": "imprentero", "außerdem": "además", "täter": "autor del delito", "schuld": "culpa; (schuld sein) tener la culpa", "regierung": "gobierno", "regel": "regla", "kritiker": "crítico", "bestrafen": "castigar", "tat": "hecho, delito", "verantwortlich": "responsable"} },
        { es: "No, el único culpable es el que mata.",
          l: "Nein, schuld ist nur der, der die Tat begeht.",
          against: "Kein Mensch lebt allein im eigenen Kopf. Wer jahrelang schreibt, dass ein anderer Gift fürs Land ist, weiß, was er tut. Im Fall Schlick gab ein Autor dem Opfer die Schuld und half später dem Mörder. Worte können eine Tür öffnen, durch die ein anderer geht. Beide sind nicht gleich schuldig. Aber man darf fragen, wer die Tür aufgemacht hat.",
          gloss: {"eigenen": "propia (im eigenen Kopf: en su propia cabeza)", "jahrelang": "durante años", "gift": "veneno", "fall": "caso", "opfer": "víctima", "half": "ayudó a", "mörder": "asesino", "worte": "palabras", "beide": "los dos", "gleich": "igual de", "schuldig": "culpables"} }
      ],
      use: [
        ["Meiner Meinung nach …", "En mi opinión… (después va el verbo)"],
        ["Ich bin nicht sicher, ob …", "No estoy seguro de si… (verbo al final)"],
        ["Es stimmt, dass …, aber …", "Es cierto que…, pero…"],
        ["Das hängt davon ab, ob …", "Depende de si…"],
        ["Trotzdem …", "Aun así…"],
        ["Wegen + genitivo", "A causa de…"],
        ["schuld sein an + dativo", "tener la culpa de"],
        ["verantwortlich sein für + acusativo", "ser responsable de"]
      ],
      model: [
        "Meiner Meinung nach trägt der Autor einen Teil der Schuld. Es stimmt, dass er nicht geschossen hat, aber er hat jahrelang Hass verbreitet. Wer so schreibt, weiß, dass seine Leser ihm glauben. Trotzdem ist die Schuld des Mörders viel größer.",
        "Ich finde, dass nur der Täter schuld an der Tat ist. Viele Leute lesen schlimme Texte, und trotzdem tötet fast niemand. Wenn wir wegen eines Verbrechens Autoren bestrafen, haben bald alle Angst vor dem Schreiben. Den Hass kann man auch mit Argumenten bekämpfen."
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
