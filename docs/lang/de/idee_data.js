/*
 * Ideen: historia, filosofía, política y sociología del mundo de lengua
 * alemana en textos cortos, la serie «idee» de las lecturas
 * (docs/js/letture.js los suma a los demás episodios; el nombre y la
 * descripción de la serie están en letture_data.js → SERIES).  Ninguno
 * repite tema ni figura principal de «Lesen» (tools/de/lecturas_t*.py),
 * de «Puntate» ni de los textos reales.
 *
 * window.IDEE_DATA = [texto, …].  Cada texto, como un episodio de
 * letture_settimana.js:
 *   id ("i-NN": la semana en que se abre), series: "idee", week, level (el
 *   de esa semana del curso), emoji, title,
 *   tema ("historia" | "filosofía" | "política" | "sociología"),
 *   grammar (qué gramática usa, en castellano),
 *   text (párrafos separados por \n\n),
 *   gloss {forma exacta del texto, en minúsculas: significado en castellano},
 *   questions: 3 × [pregunta en castellano, [3 o 4 opciones], respuesta],
 *   vf: 5 × [afirmación en alemán, "richtig" | "falsch" | "steht nicht im
 *   Text"] y, en cada falsa, el trozo del texto que la desmiente,
 *   hunt: { label: consigna, targets: [formas exactas, en minúsculas] }
 * El trozo que contesta cada pregunta y el que dice cada verdadera van en
 * citas_data.js (CITAS_DATA y CITAS_VF).
 *
 * Largo, el de «Lesen»: semanas 2-13, 50-120 palabras; 14-26, 100-200;
 * 27-39, 180-320; 40-52, 280-480.  Son 21 textos, en 21 semanas de la 2 a
 * la 50: 9 hasta la 26 y 12 después.
 * Control: python3 tools/lib/check_idee.py de (IDEE_NOMBRES: los nombres
 * propios que no se glosan; en alemán la mayúscula no los distingue).
 */
(function (root) {
  "use strict";

  root.IDEE_NOMBRES = "Ötzi Erika Helmut Simon Nürnberg Alpen Ötztaler Italien Österreich Bozen Südtirol Wien " +
    "Friedrich Fröbel Thüringen Blankenburg Preußen Margarethe Schurz Wisconsin USA Hans Augsburg Jakob Fugger Fuggerei " +
    "Maria Sibylla Merian Frankfurt Dorothea Surinam Südamerika Hannover Gottfried Wilhelm Leibniz Lissabon Voltaire Candide Pangloss " +
    "Rudolf Meringer Sigmund Freud Bertha Kinsky Suttner Arthur Paris Alfred Nobel Georgien Sarajevo " +
    "London Karl Marx Engels Peter Stallybrass Göring Fritz Sauckel " +
    "Davos Ernst Cassirer Martin Heidegger Hamburg Freiburg Kant Emmanuel Levinas York Belvédère NSDAP " +
    "Donau Bruno Kreisky Zwentendorf Berlin Magnus Hirschfeld SA Nizza Moses Mendelssohn Zürich Johann Caspar Lavater Gotthold Ephraim Lessing Nathan Saladin " +
    "Altdorf Gessler Wilhelm Tell Dänemark Schiller Hitler Niklas Luhmann Lüneburg Bielefeld " +
    "Lothar Trotha Herero Nama Namibia Waterberg Afrika Vaihinger Adam Smith " +
    "Hermann Quirnbach Dachau Argentinien Olivos Buenos Aires Silvia Klaus Eichmann Chacabuco Bauer Israel Coronel Suárez Josef Mengele " +
    "Hartmut Rosa Lörrach Jena Schütz Edmund Husserl";

  root.IDEE_DATA = [
    { id: "i-02", series: "idee", week: 2, level: "A1", emoji: "🧊", title: "Der Mann im Eis",
      tema: "historia", grammar: "sein, kommen, wohnen, heißen y las preguntas con W",
      text: "September 1991. Erika und Helmut Simon kommen aus Nürnberg. Sie sind in den Alpen. Dort, im Eis, ist ein Mann. Er ist tot. Wer ist das? Ist er ein Tourist?\n\n" +
        "Nein. Der Mann ist sehr alt: über 5000 Jahre! Wie heißt er? Das weiß niemand. Aber das Eis ist in den Ötztaler Alpen, und ein Journalist in Wien schreibt: «Ötzi».\n\n" +
        "Woher kommt Ötzi, aus Österreich oder aus Italien? Er ist an der Grenze: Italien ist hier, und Österreich ist nur 93 Meter weit weg. Heute «wohnt» er in Bozen, in Südtirol. Dort ist ein Museum für Ötzi. Und wo ist Bozen? In Italien. Aber viele Menschen dort sprechen Deutsch.",
      gloss: { eis: "hielo", dort: "ahí", tot: "muerto", tourist: "turista", alt: "viejo", "über": "más de", jahre: "años", "weiß": "sabe",
               niemand: "nadie", journalist: "periodista", schreibt: "escribe", grenze: "frontera", nur: "solo", meter: "metros", weit: "lejos",
               weg: "de distancia (weit weg)", heute: "hoy", museum: "museo", "für": "para", viele: "muchas", menschen: "personas", sprechen: "hablan", aber: "pero", oder: "o", september: "septiembre" },
      questions: [
        ["¿De dónde sale el nombre «Ötzi»?", ["del museo donde está hoy", "de los Alpes donde aparece", "del apellido de un turista"], "de los Alpes donde aparece"],
        ["¿De qué lado de la frontera está el hielo con Ötzi?", ["del lado de Austria", "del lado de Alemania", "del lado de Italia"], "del lado de Italia"],
        ["¿Qué dice el texto de Bozen?", ["está en Italia y muchos hablan alemán", "está en Austria y muchos hablan italiano", "está en Italia y nadie habla alemán"], "está en Italia y muchos hablan alemán"]
      ],
      vf: [
        ["Ötzi ist ein Tourist aus Nürnberg.", "falsch", "Erika und Helmut Simon kommen aus Nürnberg."],
        ["Das Museum ist in Bozen.", "richtig"],
        ["Erika Simon ist Journalistin.", "steht nicht im Text"],
        ["Österreich ist nicht weit weg.", "richtig"],
        ["Ötzi ist 500 Jahre alt.", "falsch", "Der Mann ist sehr alt: über 5000 Jahre!"]
      ],
      hunt: { label: "Tocá las palabras que preguntan (quién, cómo, de dónde, dónde)", targets: ["wer", "wie", "woher", "wo"] } },

    { id: "i-04", series: "idee", week: 4, level: "A1", emoji: "🌱", title: "Ein Garten für Kinder",
      tema: "historia", grammar: "el presente regular, haben y el acusativo (einen Ball, den Kindergarten)",
      text: "Friedrich Fröbel kommt aus Thüringen. Er ist Lehrer und hat eine Idee: Kleine Kinder lernen nicht nur mit dem Buch. Sie spielen, und sie lernen.\n\n" +
        "1840 gründet Fröbel in Blankenburg ein Haus für Kinder. Aber das Haus braucht einen Namen. Er findet ihn bei einem Spaziergang: «Kindergarten». Ein Kind ist wie eine Pflanze: Es braucht Zeit und Licht. Die Kinder dort haben einen Ball und einen Würfel. Sie bauen, singen und spielen.\n\n" +
        "Ist das gefährlich? Der Minister in Preußen sagt Ja. 1851 verbietet er den Kindergarten. Fröbel stirbt 1852. Erst 1860 haben die Kinder in Preußen wieder einen Kindergarten.\n\n" +
        "Aber eine Schülerin von Fröbel, Margarethe Schurz, wohnt jetzt in den USA. 1856 gründet sie auch einen. Das Wort ist dort noch heute deutsch: «kindergarten».",
      gloss: { gründet: "funda", dem: "el", namen: "nombre", bei: "durante", einem: "un", spaziergang: "paseo", wie: "como", pflanze: "planta", licht: "luz",
               dort: "ahí", ball: "pelota", "würfel": "cubo", bauen: "construyen", singen: "cantan", "gefährlich": "peligroso", minister: "ministro", sagt: "dice",
               verbietet: "prohíbe", stirbt: "muere", erst: "recién", wieder: "de nuevo", "schülerin": "alumna", jetzt: "ahora", wort: "palabra", noch: "todavía", heute: "hoy",
               kleine: "chicos", nur: "solo", idee: "idea", "für": "para", aber: "pero", mit: "con" },
      questions: [
        ["¿Con qué compara Fröbel a un chico?", ["con una planta", "con un cubo", "con un jardín"], "con una planta"],
        ["¿Quién funda el jardín de Estados Unidos?", ["el ministro de Prusia", "una alumna de Fröbel", "el propio Fröbel"], "una alumna de Fröbel"],
        ["¿Qué pasa en Prusia en 1860?", ["los jardines cierran", "los jardines cambian de nombre", "los jardines vuelven"], "los jardines vuelven"]
      ],
      vf: [
        ["Fröbel hat 1860 noch einen Kindergarten.", "falsch", "Fröbel stirbt 1852."],
        ["Fröbel hat keine Kinder.", "steht nicht im Text"],
        ["Die Kinder haben einen Ball.", "richtig"],
        ["Margarethe Schurz lernt Englisch.", "steht nicht im Text"],
        ["Der Minister findet den Kindergarten gut.", "falsch", "1851 verbietet er den Kindergarten."]
      ],
      hunt: { label: "Tocá los «un» y los «el» que llevan -n o -en porque son lo que uno tiene, busca o encuentra", targets: ["einen", "den"], skip: ["den usa"] } },

    { id: "i-07", series: "idee", week: 7, level: "A1", emoji: "🏰", title: "Ein Jahr und ein Tag",
      tema: "política", grammar: "los verbos modales (müssen, dürfen, wollen, können) y el infinitivo al final",
      text: "Deutschland, um 1200. Hans ist Bauer, aber er ist nicht frei: Er hat einen Herrn. Hans ist eine erfundene Figur, aber viele Bauern leben so. Er muss für den Herrn arbeiten. Er darf nicht weggehen.\n\n" +
        "Hans will das nicht mehr. Was kann er machen? Er kann in die Stadt gehen. Dort muss er ein Jahr und einen Tag bleiben. Dann ist er frei, und der Herr darf ihn nicht mehr holen.\n\n" +
        "Aber der Herr kann ihn suchen. Manchmal findet er Hans und hat sieben Zeugen: Dann muss Hans zurück.\n\n" +
        "In der Stadt ist Hans arm, und regieren darf er nicht: Das wollen die Reichen allein machen.\n\n" +
        "«Stadtluft macht frei», sagen wir heute. Aber der Satz kommt erst aus dem 19. Jahrhundert.",
      gloss: { um: "hacia", bauer: "campesino", bauern: "campesinos", frei: "libre", herrn: "señor, amo", herr: "señor, amo", erfundene: "inventada", figur: "personaje", leben: "viven", so: "así, tan",
               weggehen: "irse", mehr: "más (nicht mehr: ya no)", dort: "ahí", bleiben: "quedarse", holen: "ir a buscar, llevarse", zeugen: "testigos", "zurück": "volver", manchmal: "a veces",
               arm: "pobre", regieren: "gobernar", reichen: "ricos", allein: "solos", stadtluft: "el aire de la ciudad", satz: "frase", jahrhundert: "siglo", erst: "recién", dem: "el", dann: "entonces", "für": "para" },
      questions: [
        ["¿Cuándo queda libre Hans?", ["cuando consigue siete testigos en la ciudad", "cuando pasa un año y un día en la ciudad", "cuando encuentra trabajo en la ciudad"], "cuando pasa un año y un día en la ciudad"],
        ["¿Qué no puede hacer Hans en la ciudad?", ["gobernar", "trabajar", "quedarse"], "gobernar"],
        ["¿Qué dice el texto de la frase «Stadtluft macht frei»?", ["es de la Edad Media", "la dicen los campesinos", "es mucho más nueva"], "es mucho más nueva"]
      ],
      vf: [
        ["Hans muss für den Herrn arbeiten.", "richtig"],
        ["Der Herr kann Hans mit sieben Zeugen zurückholen.", "richtig"],
        ["In der Stadt ist Hans reich.", "falsch", "In der Stadt ist Hans arm, und regieren darf er nicht"],
        ["Hans will in der Stadt heiraten.", "steht nicht im Text"],
        ["Hans kann nicht lesen.", "steht nicht im Text"]
      ],
      hunt: { label: "Tocá los verbos que dicen «tiene que», «puede», «le está permitido» y «quiere»", targets: ["muss", "darf", "will", "kann", "wollen"] } },

    { id: "i-10", series: "idee", week: 10, level: "A1", emoji: "🔔", title: "88 Cent im Jahr",
      tema: "sociología", grammar: "los posesivos (sein, seine, ihre, deine) y es gibt",
      text: "Augsburg, 1521. Jakob Fugger ist Kaufmann und Bankier, und sein Geld ist überall. Sogar der Kaiser braucht seinen Kredit. Aber in seiner Stadt gibt es viele arme Leute. Fugger baut für sie kleine Häuser: die Fuggerei.\n\n" +
        "Heute gibt es dort 67 Häuser und 140 Wohnungen. Etwa 150 Menschen wohnen dort. Und ihre Miete? 88 Cent im Jahr! Strom und Heizung kosten extra.\n\n" +
        "Nicht jeder darf dort wohnen. Man muss arm und katholisch sein und aus Augsburg kommen. Und es gibt eine Regel: Die Leute beten jeden Tag für Fugger und seine Familie.\n\n" +
        "Um zehn Uhr abends macht der Nachtwächter sein Tor zu. Dein Bus kommt zu spät? Dann bezahlst du 50 Cent. Nach Mitternacht kostet es einen Euro: mehr als deine Miete im Jahr!",
      gloss: { kaufmann: "comerciante", bankier: "banquero", "überall": "en todas partes", sogar: "hasta, incluso", kaiser: "emperador", kredit: "crédito", arme: "pobres", arm: "pobre", baut: "construye",
               dort: "ahí", etwa: "más o menos", strom: "electricidad", heizung: "calefacción", katholisch: "católico", regel: "regla", beten: "rezan", "nachtwächter": "sereno, guardián nocturno",
               tor: "portón", mitternacht: "medianoche", als: "que (mehr als: más que)", extra: "aparte", mehr: "más", nach: "después de", jeder: "cualquiera", menschen: "personas", leute: "gente", familie: "familia", geld: "plata" },
      questions: [
        ["¿Qué tiene que hacer todos los días la gente de la Fuggerei?", ["cerrar el portón", "pagar cincuenta centavos", "rezar por los Fugger"], "rezar por los Fugger"],
        ["¿Qué paga aparte el que vive ahí?", ["la luz y la calefacción", "la puerta y el sereno", "la escuela y el médico"], "la luz y la calefacción"],
        ["¿Por qué le sale caro a uno llegar después de medianoche?", ["paga dos veces el colectivo", "paga más que el alquiler de un año", "paga lo mismo que un mes de luz"], "paga más que el alquiler de un año"]
      ],
      vf: [
        ["Der Kaiser braucht Geld von Fugger.", "richtig"],
        ["Fugger wohnt auch in der Fuggerei.", "steht nicht im Text"],
        ["Ihre Miete ist 88 Euro im Jahr.", "falsch", "88 Cent im Jahr!"],
        ["Ein Mann aus Berlin darf dort wohnen.", "falsch", "Man muss arm und katholisch sein und aus Augsburg kommen."],
        ["Es gibt dort 140 Häuser.", "falsch", "Heute gibt es dort 67 Häuser und 140 Wohnungen."]
      ],
      hunt: { label: "Tocá los «su» y los «tu»", targets: ["sein", "seinen", "seiner", "seine", "ihre", "dein", "deine"], skip: ["sein und"] } },

    { id: "i-13", series: "idee", week: 13, level: "A2", emoji: "🐛", title: "Die Frau und die Raupen",
      tema: "historia", grammar: "el dativo: a quién se le da, se le muestra o se lo ayuda (ihr, ihnen, den Raupen); el Perfekt",
      text: "Maria Sibylla Merian kommt 1647 in Frankfurt zur Welt. Ihr Stiefvater ist Maler und zeigt ihr seine Arbeit. Mit 13 Jahren sammelt sie Raupen.\n\n" +
        "«Insekten kommen aus dem Schlamm», sagen damals viele Leute. Merian glaubt ihnen nicht. Sie gibt den Raupen Blätter, wartet und zeichnet. So sieht sie alles: das Ei, die Raupe, die Puppe und den Schmetterling.\n\n" +
        "1699 ist sie 52 Jahre alt. Sie hat ihre Bilder verkauft und ist mit ihrer Tochter Dorothea nach Surinam in Südamerika gefahren. Dort haben versklavte Frauen ihr geholfen. Sie haben ihr Pflanzen gezeigt und ihr von ihrem Leben erzählt. Das steht auch in ihrem Buch.\n\n" +
        "1705 ist das Buch fertig. Merian malt jedes Tier mit seiner Pflanze: Das ist neu und hat den Forschern sehr gefallen.",
      gloss: { zur: "al (zur Welt kommen: nacer)", welt: "mundo", stiefvater: "padrastro", maler: "pintor", sammelt: "junta", raupen: "orugas", raupe: "oruga", insekten: "insectos", schlamm: "barro",
               damals: "en esa época", glaubt: "cree", "blätter": "hojas", zeichnet: "dibuja", ei: "huevo", puppe: "crisálida", schmetterling: "mariposa",
               versklavte: "esclavizadas", pflanzen: "plantas", pflanze: "planta", leben: "vida", fertig: "terminado", malt: "pinta", tier: "animal", forschern: "investigadores", so: "así", leute: "gente", bilder: "cuadros", dort: "ahí", geholfen: "ayudado", gezeigt: "mostrado" },
      questions: [
        ["¿Cómo sabe Merian de dónde viene la mariposa?", ["lo lee en el libro del padrastro", "les da hojas a las orugas y espera", "se lo explican los investigadores de Surinam"], "les da hojas a las orugas y espera"],
        ["¿Con qué paga el viaje?", ["con la venta de sus cuadros", "con la plata de su padrastro", "con la venta de su libro"], "con la venta de sus cuadros"],
        ["¿Qué tiene de nuevo su libro?", ["muestra plantas sin ningún animal", "muestra animales de Alemania", "muestra cada animal con su planta"], "muestra cada animal con su planta"]
      ],
      vf: [
        ["Merian glaubt: Insekten kommen aus dem Schlamm.", "falsch", "Merian glaubt ihnen nicht."],
        ["Ihre Tochter ist mit ihr nach Surinam gefahren.", "richtig"],
        ["Frauen in Surinam haben Merian geholfen.", "richtig"],
        ["Dorothea hat auch ein Buch geschrieben.", "steht nicht im Text"],
        ["Ihr Stiefvater zeigt ihr seine Arbeit.", "richtig"]
      ],
      hunt: { label: "Tocá los «a ella» y «a ellos», y el artículo del que recibe algo", targets: ["ihr", "ihnen", "den"], skip: ["ihr stiefvater", "den schmetterling"] } },

    { id: "i-16", series: "idee", week: 16, level: "A2", emoji: "🌍", title: "Die beste aller Welten",
      tema: "filosofía", grammar: "el comparativo y el superlativo (stärker als, so … wie, die beste, am besten)",
      text: "Hannover, um 1700. Gottfried Wilhelm Leibniz arbeitet als Bibliothekar, aber er kann viel mehr als seine Kollegen: Er ist Philosoph und Mathematiker, und er hat eine Maschine gebaut. Sie soll schneller rechnen als ein Mensch.\n\n" +
        "1710 schreibt er ein Buch über eine alte Frage. Gott ist gut, und niemand ist stärker als Gott. Warum gibt es dann Krieg, Krankheit und Schmerz? Leibniz antwortet: Gott kennt alle möglichen Welten und wählt die beste. Unsere Welt ist nicht perfekt, aber eine bessere ist nicht möglich.\n\n" +
        "1755 gibt es in Lissabon ein Erdbeben, und Tausende Menschen sterben. Ist das wirklich die beste Welt? Der Franzose Voltaire glaubt es nicht. 1759 schreibt er «Candide». Die Personen in dem Roman erleben die schlimmsten Dinge, aber der Lehrer Pangloss bleibt optimistisch: Alles ist am besten so.\n\n" +
        "Der Roman ist kürzer und lustiger als das Buch von Leibniz, und die meisten Leute kennen heute nur Pangloss. Aber Leibniz ist nicht so naiv wie er. Er sagt nicht: «Alles ist gut.» Er sagt: «Anders ist es noch schlechter.» Das ist kein so schöner Trost.",
      gloss: { welten: "mundos", welt: "mundo", bibliothekar: "bibliotecario", philosoph: "filósofo", mathematiker: "matemático", maschine: "máquina", rechnen: "hacer cuentas",
               gott: "Dios", krieg: "guerra", krankheit: "enfermedad", schmerz: "dolor", "möglichen": "posibles", "möglich": "posible", "wählt": "elige", perfekt: "perfecto", erdbeben: "terremoto",
               tausende: "miles de", sterben: "mueren", franzose: "francés", glaubt: "cree", personen: "personajes", roman: "novela", erleben: "viven, les pasan", dinge: "cosas", optimistisch: "optimista", naiv: "ingenuo", anders: "de otra manera", trost: "consuelo", dann: "entonces", menschen: "personas", gebaut: "construido", warum: "por qué", wirklich: "de verdad", schlimmsten: "peores", lustiger: "más divertida", leute: "gente", schlechter: "peor" },
      questions: [
        ["¿Qué pregunta quiere contestar Leibniz?", ["por qué hay dolor si Dios es bueno", "por qué Dios no creó otros mundos", "por qué la gente ya no cree en Dios"], "por qué hay dolor si Dios es bueno"],
        ["¿Qué hace Pangloss en la novela de Voltaire?", ["discute con Leibniz sobre Lisboa", "escribe un libro sobre el terremoto", "repite que todo es para mejor"], "repite que todo es para mejor"],
        ["Según el texto, ¿qué quiere decir Leibniz de verdad?", ["que el mundo no tiene problemas", "que cualquier otro mundo sería peor", "que el mundo mejora cada año"], "que cualquier otro mundo sería peor"]
      ],
      vf: [
        ["Der Roman ist länger als das Buch von Leibniz.", "falsch", "Der Roman ist kürzer und lustiger als das Buch von Leibniz"],
        ["Leibniz findet die Welt perfekt.", "falsch", "Unsere Welt ist nicht perfekt, aber eine bessere ist nicht möglich."],
        ["Voltaire hat Leibniz in Hannover besucht.", "steht nicht im Text"],
        ["Leibniz kann viel und hat auch eine Maschine gebaut.", "richtig"],
        ["Die meisten Leute kennen das Buch von Leibniz nicht so gut.", "richtig"]
      ],
      hunt: { label: "Tocá las palabras que comparan (más fuerte, mejor, el peor…)", targets: ["mehr", "schneller", "stärker", "beste", "bessere", "schlimmsten", "besten", "kürzer", "lustiger", "meisten", "schlechter"] } },

    { id: "i-18", series: "idee", week: 18, level: "A2", emoji: "🗣️", title: "Die Sitzung ist geschlossen",
      tema: "filosofía", grammar: "dass, weil y wenn, con el verbo al final",
      text: "Wien, kurz vor 1900. Im Parlament beginnt eine Sitzung. Der Präsident steht auf und sagt: «Ich erkläre die Sitzung für geschlossen!» Alle lachen. Erst jetzt merkt er, dass er das falsche Wort gesagt hat.\n\n" +
        "Der Professor Rudolf Meringer sammelt solche Fehler. Er meint, dass der Präsident einen geheimen Wunsch hat: Er möchte die Sitzung beenden, weil er nichts Gutes erwartet.\n\n" +
        "Der Arzt Sigmund Freud liest das und findet es sehr interessant. 1901 schreibt er selbst über Versprecher. Er denkt, dass sie oft kein Zufall sind. Wenn wir einen Namen vergessen oder ein falsches Wort sagen, spricht vielleicht ein Wunsch mit. Wir wissen das nicht, weil er uns peinlich ist.\n\n" +
        "Viele Linguisten sehen das heute anders. Sie sagen, dass «offen» und «geschlossen» im Kopf sehr nah beieinander liegen. Wenn wir müde sind oder schnell sprechen, nehmen wir manchmal das falsche. Dann ist ein Fehler nur ein Fehler.\n\n" +
        "Trotzdem sagt man auf Deutsch noch heute «ein freudscher Versprecher», wenn ein Fehler zu viel erzählt. Also Vorsicht, wenn dein Chef kommt und du «Auf Wiedersehen!» sagst.",
      gloss: { sitzung: "sesión", parlament: "parlamento", "präsident": "presidente", "erkläre": "declaro", geschlossen: "cerrada, levantada", merkt: "se da cuenta", falsche: "equivocada", falsches: "equivocada", sammelt: "junta, colecciona",
               solche: "ese tipo de", geheimen: "secreto", wunsch: "deseo", beenden: "terminar", erwartet: "espera", versprecher: "lapsus", zufall: "casualidad", vergessen: "olvidamos", peinlich: "vergonzoso", linguisten: "lingüistas",
               anders: "de otra manera", offen: "abierto", nah: "cerca", beieinander: "una de otra", manchmal: "a veces", trotzdem: "igual, aun así", freudscher: "freudiano", vorsicht: "cuidado", selbst: "él mismo", erst: "recién", beginnt: "empieza", wort: "palabra", professor: "profesor", vielleicht: "quizás" },
      questions: [
        ["¿Por qué se ríen todos en el parlamento?", ["porque el presidente se olvida del saludo", "porque el presidente «cierra» en vez de abrir", "porque el presidente habla rápido y no se entiende"], "porque el presidente «cierra» en vez de abrir"],
        ["Para Freud, ¿qué hay muchas veces detrás de un lapsus?", ["un deseo que nos da vergüenza", "un error de la escuela", "una palabra que no conocemos"], "un deseo que nos da vergüenza"],
        ["¿Qué contestan muchos lingüistas?", ["que nos equivocamos porque mentimos", "que nos equivocamos por miedo al propio jefe", "que las palabras opuestas se nos cruzan"], "que las palabras opuestas se nos cruzan"]
      ],
      vf: [
        ["Freud kennt den Präsidenten gut.", "steht nicht im Text"],
        ["Der Präsident merkt sofort selbst, dass das Wort falsch ist.", "falsch", "Alle lachen. Erst jetzt merkt er, dass er das falsche Wort gesagt hat."],
        ["Freud denkt, dass jeder Fehler ein Zufall ist.", "falsch", "Er denkt, dass sie oft kein Zufall sind."],
        ["Heute sind sich alle einig, dass Freud recht hat.", "falsch", "Viele Linguisten sehen das heute anders."],
        ["Man macht mehr Fehler, wenn man müde ist.", "richtig"]
      ],
      hunt: { label: "Tocá las palabritas que mandan el verbo al final (que, porque, si/cuando)", targets: ["dass", "weil", "wenn"] } },

    { id: "i-21", series: "idee", week: 21, level: "B1", emoji: "🕊️", title: "Die Waffen nieder!",
      tema: "política", grammar: "el Präteritum (war, arbeitete, fuhr, bekam) y als para algo que pasó una vez",
      text: "Als Bertha Kinsky dreißig war, suchte sie eine Stelle. Sie war Gräfin, aber sie brauchte Geld. In Wien unterrichtete sie bei der Familie Suttner die vier Töchter. Dort verliebte sie sich in den Sohn Arthur. Das gefiel seiner Mutter nicht, und Bertha musste gehen.\n\n" +
        "Sie fuhr nach Paris und arbeitete für einen reichen Schweden: Alfred Nobel. Aber schon nach zwei Wochen kam sie zurück und heiratete Arthur heimlich. Das Paar lebte neun Jahre lang in Georgien und hatte wenig Geld.\n\n" +
        "1889 erschien ihr Roman «Die Waffen nieder!». Darin erzählt eine Frau, was der Krieg ihr nahm. Viele Verlage wollten das Buch nicht. In einem Militärstaat, meinte einer, konnte man so etwas nicht drucken. Aber als es endlich erschien, lasen es Tausende.\n\n" +
        "Bertha von Suttner gründete Vereine für den Frieden und schrieb Nobel viele Briefe. 1905 bekam sie als erste Frau den Friedensnobelpreis. Trotzdem lachten viele über die «Friedens-Bertha».\n\n" +
        "Sie starb am 21. Juni 1914. Eine Woche später fielen in Sarajevo zwei Schüsse, und bald begann der Erste Weltkrieg.",
      gloss: { "gräfin": "condesa", unterrichtete: "les daba clase a", verliebte: "se enamoró (sich verlieben)", schweden: "sueco", heimlich: "a escondidas", paar: "pareja", lebte: "vivió", waffen: "armas", nieder: "abajo", erschien: "salió, se publicó", roman: "novela", krieg: "guerra", verlage: "editoriales",
               "militärstaat": "Estado militar", drucken: "imprimir", tausende: "miles", "gründete": "fundó", vereine: "asociaciones", frieden: "paz", friedensnobelpreis: "Premio Nobel de la Paz", "friedens-bertha": "la Berta de la paz", starb: "murió", fielen: "cayeron (Schüsse fallen: se oyen tiros)", "schüsse": "tiros", weltkrieg: "guerra mundial", meinte: "opinó", begann: "empezó", heiratete: "se casó con", als: "cuando; como", familie: "familia", reichen: "rico", endlich: "por fin" },
      questions: [
        ["¿Por qué tuvo que irse Bertha de la casa Suttner?", ["se enamoró del hijo y a la madre no le gustó", "se peleó con las cuatro hijas a las que educaba", "encontró un trabajo mejor en París"], "se enamoró del hijo y a la madre no le gustó"],
        ["¿Qué problema tuvo con su novela?", ["casi nadie la quiso leer", "muchas editoriales la rechazaron", "el emperador la hizo prohibir"], "muchas editoriales la rechazaron"],
        ["¿Qué pasó una semana después de su muerte?", ["le dieron el Premio Nobel", "terminó de golpe una larga guerra", "mataron a alguien en Sarajevo"], "mataron a alguien en Sarajevo"]
      ],
      vf: [
        ["Als Bertha dreißig war, hatte sie viel Geld.", "falsch", "Sie war Gräfin, aber sie brauchte Geld."],
        ["Bertha arbeitete viele Jahre für Alfred Nobel.", "falsch", "Aber schon nach zwei Wochen kam sie zurück"],
        ["Bertha und Arthur hatten in Georgien drei Kinder.", "steht nicht im Text"],
        ["Vor Bertha von Suttner bekam keine Frau den Friedensnobelpreis.", "richtig"],
        ["Als der Erste Weltkrieg begann, war sie schon tot.", "richtig"]
      ],
      hunt: { label: "Tocá los verbos en pasado que cambian por dentro (ir en coche, venir, dar gusto, recibir…)", targets: ["gefiel", "fuhr", "kam", "erschien", "nahm", "lasen", "schrieb", "bekam", "starb", "fielen", "begann"], neutral: ["war", "musste", "konnte"] } },

    { id: "i-24", series: "idee", week: 24, level: "B1", emoji: "🧥", title: "Der Mantel, der ins Pfandhaus ging",
      tema: "filosofía", grammar: "las oraciones de relativo (der, die, den, dem, in dem, was) con el verbo al final",
      text: "London, Februar 1852. Karl Marx wohnt mit seiner Familie in zwei Zimmern, die klein und ärmlich sind. Er schreibt einen Brief an Friedrich Engels, den Freund, der ihm oft Geld schickt. Darin steht ein Satz, der traurig und komisch zugleich ist: Er kann nicht mehr ausgehen, weil seine Röcke im Pfandhaus sind.\n\n" +
        "Ein Rock war damals eine lange Jacke, die Männer trugen. Und ein Pfandhaus ist ein Ort, an dem man für seine Sachen Geld bekommt und sie später zurückkaufen kann.\n\n" +
        "Für Marx war das nicht nur ein Problem mit der Kälte. Er arbeitete im Lesesaal des Britischen Museums. Der Forscher Peter Stallybrass meint: Einen Mann, der keinen ordentlichen Mantel trug, ließ man dort nicht hinein. Ohne Mantel gab es also kein Buch.\n\n" +
        "Das Buch, an dem Marx so viele Jahre schrieb, erschien 1867: «Das Kapital». Und was steht gleich am Anfang? Ein Rock! Er ist so viel wert wie zwanzig Ellen Leinwand. Ein Rock, den man trägt, hält warm. Ein Rock, den man verkauft, ist nur eine Zahl. Vielleicht versteht das keiner besser als ein Mann, der ohne Mantel zu Hause sitzt.",
      gloss: { pfandhaus: "casa de empeño", "ärmlich": "pobres, humildes", satz: "frase", zugleich: "a la vez", "röcke": "levitas, sacos largos", rock: "levita (hoy: pollera)", damals: "en esa época", trugen: "usaban", trug: "llevaba puesto", ort: "lugar", "zurückkaufen": "volver a comprar", "kälte": "frío", lesesaal: "sala de lectura",
               des: "del", britischen: "Británico", museums: "museo", forscher: "investigador", ordentlichen: "decente", "ließ": "dejaban (lassen)", erschien: "salió, se publicó", kapital: "capital", wert: "vale (wert sein)", ellen: "varas (medida)", leinwand: "lienzo, tela", "hält": "mantiene (hält warm: abriga)", zahl: "número", ohne: "sin", komisch: "cómico", familie: "familia", traurig: "triste", ausgehen: "salir", sachen: "cosas", vielleicht: "quizás" },
      questions: [
        ["¿Por qué no puede salir Marx?", ["porque sus abrigos están empeñados", "porque está enfermo por el frío", "porque Engels ya no le manda más plata"], "porque sus abrigos están empeñados"],
        ["Según Stallybrass, ¿qué le pasaba a un hombre mal vestido en el museo?", ["tenía que pagar la entrada", "tenía que leer de pie", "no lo dejaban entrar"], "no lo dejaban entrar"],
        ["¿Qué diferencia hace el texto sobre la levita?", ["la de Marx vale más que la de un comerciante", "puesta, abriga; en venta, es un precio", "la de antes abrigaba más que la de hoy"], "puesta, abriga; en venta, es un precio"]
      ],
      vf: [
        ["Engels ist ein Freund, der Marx mit Geld hilft.", "richtig"],
        ["«Das Kapital» erschien 1852.", "falsch", "Das Buch, an dem Marx so viele Jahre schrieb, erschien 1867"],
        ["Ein Rock war damals eine Jacke für Frauen.", "falsch", "Ein Rock war damals eine lange Jacke, die Männer trugen."],
        ["Engels hat den Mantel zurückgekauft.", "steht nicht im Text"],
        ["Marx brauchte den Mantel auch für seine Arbeit.", "richtig"]
      ],
      hunt: { label: "Tocá los «que» que siguen a una coma (la persona o la cosa de la que se habla)", targets: ["der", "die", "den", "dem"], skip: ["der forscher", "der kälte", "den freund"] } },

    { id: "i-27", series: "idee", week: 27, level: "B1", emoji: "🎧", title: "Vier Sprachen im Kopfhörer",
      tema: "historia", grammar: "la voz pasiva en presente y en pasado (wird gewechselt, wurde übersetzt), y la que no dice quién (es wird diskutiert)",
      text: "Nürnberg, November 1945. Hermann Göring und andere mächtige Nazis stehen vor Gericht. Die Richter kommen aus vier Ländern, und im Saal wird Deutsch, Englisch, Französisch und Russisch gesprochen. Wie versteht man sich da?\n\n" +
        "Bis dahin wurde vor Gericht Satz für Satz übersetzt: Einer redet, alle warten, dann redet der Dolmetscher. Mit vier Sprachen dauert das ewig. Deshalb wird in Nürnberg etwas Neues probiert. Im Saal werden Kabel gelegt, und auf jedem Platz liegt ein Kopfhörer. In Kabinen aus Glas, die oben offen sind, sitzen immer drei Dolmetscher. Sie hören zu und sprechen gleichzeitig.\n\n" +
        "Es gibt auch zwei Lampen. Bei Gelb soll man langsamer reden, bei Rot muss man aufhören. Nach 85 Minuten wird die Gruppe gewechselt, denn die Arbeit ist anstrengend, und was hier erzählt wird, ist schrecklich. Eine junge Dolmetscherin bittet um eine andere Aufgabe. Im Saal wird beschrieben, was sie in ihrer Heimatstadt selbst gesehen hat.\n\n" +
        "Auch die Angeklagten hören genau zu. Von Göring wird ein Satz erzählt: Er braucht keinen guten Anwalt, sondern einen guten Dolmetscher. Fritz Sauckel ließ Millionen Menschen aus ganz Europa zur Zwangsarbeit nach Deutschland bringen. Er wird zum Tode verurteilt und glaubt auch dann noch, dass das Urteil falsch übersetzt wurde.\n\n" +
        "Es wurde nicht falsch übersetzt. Nach weniger als einem Jahr war der Prozess zu Ende. Das neue System wurde bald von den Vereinten Nationen übernommen, und heute wird bei fast jeder internationalen Konferenz so gearbeitet. Nur nach den Namen der Frauen und Männer in den Kabinen wurde lange nicht gefragt.",
      gloss: { "mächtige": "poderosos", gericht: "tribunal", richter: "jueces", dahin: "entonces (bis dahin)", dolmetscher: "intérprete", dolmetscherin: "intérprete", ewig: "una eternidad", probiert: "probado", kabel: "cables", "kopfhörer": "auricular", kabinen: "cabinas", glas: "vidrio", gleichzeitig: "al mismo tiempo",
               gewechselt: "cambiado", anstrengend: "agotador", schrecklich: "espantoso", heimatstadt: "ciudad natal", angeklagten: "acusados", anwalt: "abogado", zwangsarbeit: "trabajo forzado", tode: "muerte", verurteilt: "condenado", urteil: "sentencia",
               vereinten: "Unidas", nationen: "Naciones", "übernommen": "adoptado", konferenz: "conferencia", redet: "habla", reden: "hablar", beschrieben: "descripto", aufgabe: "tarea", nazis: "nazis", saal: "sala", englisch: "inglés", "französisch": "francés", russisch: "ruso", satz: "frase", "übersetzt": "traducido", gruppe: "grupo", selbst: "ella misma", genau: "con atención", falsch: "mal", system: "sistema", internationalen: "internacional" },
      questions: [
        ["¿Qué problema resuelve el sistema nuevo?", ["traducir de a una frase era lentísimo", "los jueces no querían hablar en alemán", "había muy pocos intérpretes en Alemania"], "traducir de a una frase era lentísimo"],
        ["¿Por qué una intérprete pide otra tarea?", ["porque la luz roja la pone nerviosa", "porque oye contar lo que ella vivió", "porque 85 minutos seguidos son demasiado para ella"], "porque oye contar lo que ella vivió"],
        ["¿Qué cree Sauckel sobre su condena?", ["que se la deben a su abogado", "que la traducción estaba mal", "que los jueces no lo escucharon"], "que la traducción estaba mal"]
      ],
      vf: [
        ["In jeder Kabine sitzt ein Dolmetscher allein.", "falsch", "In Kabinen aus Glas, die oben offen sind, sitzen immer drei Dolmetscher."],
        ["Bei Rot muss man langsamer reden.", "falsch", "Bei Gelb soll man langsamer reden, bei Rot muss man aufhören."],
        ["Das System wurde später auch von den Vereinten Nationen benutzt.", "richtig"],
        ["Die Dolmetscher bekamen viel Geld.", "steht nicht im Text"],
        ["Der Prozess dauerte weniger als ein Jahr.", "richtig"]
      ],
      hunt: { label: "Tocá los participios que cierran una pasiva (se traduce, se cambia, se describe…)", targets: ["gesprochen", "übersetzt", "probiert", "gelegt", "gewechselt", "erzählt", "beschrieben", "verurteilt", "übernommen", "gearbeitet", "gefragt"] } },

    { id: "i-29", series: "idee", week: 29, level: "B1", emoji: "⛷️", title: "Zwei Philosophen im Schnee",
      tema: "filosofía", grammar: "los conectores de dos partes (sowohl … als auch, weder … noch, entweder … oder, zwar … aber, je … desto, nicht nur … sondern auch)",
      text: "Davos, März 1929. In dem Ort in den Schweizer Bergen treffen sich Professoren und Studenten aus mehreren Ländern. Am 26. März warten im Hotel Belvédère etwa zweihundert Leute auf ein Duell: Ernst Cassirer gegen Martin Heidegger.\n\n" +
        "Cassirer ist 54 und kommt aus Hamburg, einer großen, modernen Stadt. Er ist sowohl höflich als auch sehr gebildet, und er sucht immer das Gemeinsame. Heidegger ist fünfzehn Jahre jünger und fährt gern Ski. Er will weder höflich sein noch alte Antworten wiederholen.\n\n" +
        "Die beiden streiten über Kant und über seine große Frage: Was ist der Mensch? Für Cassirer müssen wir zwar sterben, aber wir bauen uns eine eigene Welt aus Sprache, Kunst und Wissenschaft. Das macht uns frei. Heidegger glaubt das nicht. Am Anfang steht für ihn nicht die Kultur, sondern die Angst. Je ehrlicher ein Mensch an seinen Tod denkt, desto freier ist er.\n\n" +
        "Viele junge Leute fanden Heidegger spannender. Am Ende der Kurse spielten Studenten die beiden Professoren auf der Bühne. Emmanuel Levinas machte sich die Haare weiß, war Cassirer und sagte immer wieder: «Ich bin versöhnlich.» Alle lachten.\n\n" +
        "Vier Jahre später musste man sich entscheiden: entweder für die Nazis oder gegen sie. Heidegger wurde 1933 nicht nur Rektor in Freiburg, sondern auch Mitglied der NSDAP. Cassirer verlor seine Stelle, weil er Jude war, und ging ins Exil. 1945 starb er in New York. Auch Levinas war Jude. Er dachte später nicht gern an diesen lustigen Abend zurück.\n\n" +
        "Zwar ist man nachher immer klüger, aber eine Frage bleibt: Ist der Mann, der das Gemeinsame sucht, wirklich der langweiligere?",
      gloss: { ort: "lugar", duell: "duelo", gebildet: "culto", gemeinsame: "lo común, lo que une", wiederholen: "repetir", streiten: "discuten", sterben: "morir", tod: "muerte", wissenschaft: "ciencia", ehrlicher: "más honestamente", freier: "más libre", "bühne": "escenario",
               "versöhnlich": "conciliador", rektor: "rector", mitglied: "miembro", exil: "exilio", starb: "murió", nachher: "después", "klüger": "más inteligente", kultur: "cultura", verlor: "perdió", jude: "judío", spannender: "más apasionante", modernen: "moderna", eigene: "propio", wieder: "de nuevo (immer wieder: una y otra vez)", kunst: "arte", professoren: "profesores", ski: "esquí", beiden: "dos", welt: "mundo", entscheiden: "decidir", nazis: "nazis" },
      questions: [
        ["¿Qué hace libre al hombre, según Cassirer?", ["la conciencia de que va a morir", "el mundo de cultura que se arma", "la vida lejos de las ciudades"], "el mundo de cultura que se arma"],
        ["¿De qué se reían los estudiantes en la última función?", ["de que Cassirer siempre quisiera conciliar", "de que Heidegger no supiera esquiar del todo bien", "de que los dos dijeran lo mismo"], "de que Cassirer siempre quisiera conciliar"],
        ["¿Por qué Levinas no recuerda con gusto esa noche?", ["porque actuó mal y nadie se rio", "porque Heidegger se enojó con él por la burla", "por lo que pasó después con los nazis"], "por lo que pasó después con los nazis"]
      ],
      vf: [
        ["Heidegger war älter als Cassirer.", "falsch", "Heidegger ist fünfzehn Jahre jünger und fährt gern Ski."],
        ["Cassirer und Heidegger haben sich nach 1933 noch einmal getroffen.", "steht nicht im Text"],
        ["Für Heidegger ist die Angst wichtiger als die Kultur.", "richtig"],
        ["Heidegger trat 1933 in die Partei der Nazis ein.", "richtig"],
        ["Cassirer blieb bis zu seinem Tod in Deutschland.", "falsch", "Cassirer verlor seine Stelle, weil er Jude war, und ging ins Exil."]
      ],
      hunt: { label: "Tocá las dos mitades de «no solo… sino también», «ni… ni», «tanto… como», «o… o» y «cuanto… más»", targets: ["sowohl", "weder", "noch", "je", "desto", "entweder", "oder", "nur", "sondern"], neutral: ["als", "auch", "nicht", "zwar", "aber"], skip: ["sondern die"] } },

    { id: "i-31", series: "idee", week: 31, level: "B1", emoji: "⚛️", title: "Das Kraftwerk, das nie lief",
      tema: "política", grammar: "la pasiva con verbos modales (soll gefragt werden), en Perfekt (ist gebaut worden) y de estado (ist geplant)",
      text: "In Zwentendorf an der Donau, nicht weit von Wien, steht ein ganz besonderes Kraftwerk. Es ist komplett gebaut worden, aber es ist nie eingeschaltet worden.\n\n" +
        "1972 wurde mit dem Bau begonnen. Österreich brauchte Strom, und Atomkraft war modern. Aber mit den Jahren stellten immer mehr Menschen Fragen. Was passiert bei einem Unfall? Und wohin soll der Müll gebracht werden? In Wien und in den Dörfern wurde diskutiert, gestritten und protestiert. Schließlich beschloss die Regierung: Das Volk soll gefragt werden.\n\n" +
        "Bundeskanzler Bruno Kreisky war für das Ja. Er deutete sogar an, dass er bei einem Nein vielleicht zurücktritt. Das war nicht klug. Plötzlich ging es nicht mehr nur um Strom, denn wer Kreisky nicht mochte, hatte einen Grund mehr, Nein zu sagen.\n\n" +
        "Am 5. November 1978 ist abgestimmt worden: 50,5 Prozent Nein, 49,5 Prozent Ja. Es fehlten rund 30 000 Stimmen. Das Kraftwerk war fertig, es hatte Milliarden gekostet, und nun durfte es nicht benutzt werden. Noch im Dezember ist ein Gesetz beschlossen worden: Ohne eine Volksabstimmung kann in Österreich kein Atomkraftwerk betrieben werden. Kreisky trat übrigens nicht zurück. Im Jahr danach gewann er die Wahlen.\n\n" +
        "Und das Kraftwerk? Es ist nicht abgerissen worden. Teile davon sind an deutsche Kraftwerke geliefert worden, Techniker sind hier ausgebildet worden, und sogar Filme sind gedreht worden. Seit 2009 wird doch noch Strom produziert: Auf dem Gelände stehen Solarzellen. Der Reaktor ist leer und kann besichtigt werden. So nah an das Herz eines Kraftwerks darf man sonst nirgends.",
      gloss: { kraftwerk: "central eléctrica", kraftwerke: "centrales", kraftwerks: "central", komplett: "por completo", eingeschaltet: "encendida", strom: "electricidad", atomkraft: "energía atómica", atomkraftwerk: "central atómica", unfall: "accidente", "müll": "residuos", gestritten: "peleado, discutido",
               volk: "pueblo", deutete: "insinuó (andeuten)", "zurücktritt": "renuncia", abgestimmt: "votado", stimmen: "votos", milliarden: "miles de millones", gesetz: "ley", beschlossen: "aprobado, resuelto", beschloss: "resolvió", volksabstimmung: "plebiscito", betrieben: "puesta a funcionar", abgerissen: "demolida", techniker: "técnicos", gedreht: "filmado",
               "gelände": "predio", solarzellen: "paneles solares", reaktor: "reactor", besichtigt: "visitado", nirgends: "en ningún lado", sonst: "otro (sonst nirgends: en ningún otro lado)", teile: "partes", ausgebildet: "formados", trat: "renunció (zurücktreten)", grund: "motivo", bundeskanzler: "canciller", dem: "el", bau: "construcción", gebaut: "construida", geliefert: "entregadas", protestiert: "protestado", diskutiert: "discutido", klug: "inteligente", nah: "cerca", herz: "corazón", "schließlich": "al final", "plötzlich": "de golpe", prozent: "por ciento", rund: "unos, cerca de", nun: "ahora", "übrigens": "por cierto", produziert: "producida" },
      questions: [
        ["Según el texto, ¿por qué fue un error lo que insinuó Kreisky?", ["porque la gente dejó de hablar de la energía", "porque ahora se podía votar contra él", "porque tuvo que renunciar en diciembre"], "porque ahora se podía votar contra él"],
        ["¿Qué dice la ley de diciembre de 1978?", ["no se puede usar energía atómica sin un plebiscito", "hay que demoler la central de Zwentendorf", "el canciller tiene que consultar siempre al parlamento"], "no se puede usar energía atómica sin un plebiscito"],
        ["¿Qué se hace hoy en Zwentendorf?", ["electricidad con el reactor", "repuestos para otras centrales", "electricidad con el sol"], "electricidad con el sol"]
      ],
      vf: [
        ["Das Kraftwerk ist nie fertig gebaut worden.", "falsch", "Es ist komplett gebaut worden, aber es ist nie eingeschaltet worden."],
        ["1978 hat es in dem Kraftwerk einen Unfall gegeben.", "steht nicht im Text"],
        ["Das Ergebnis war sehr knapp.", "richtig"],
        ["Kreisky hat nach der Abstimmung noch eine Wahl gewonnen.", "richtig"],
        ["Der Reaktor darf nicht besucht werden.", "falsch", "Der Reaktor ist leer und kann besichtigt werden."]
      ],
      hunt: { label: "Tocá las palabras que cierran la pasiva: «ha sido…» y «ser…»", targets: ["worden", "werden"] } },

    { id: "i-33", series: "idee", week: 33, level: "B2", emoji: "🔥", title: "Die brennende Bibliothek",
      tema: "sociología", grammar: "los participios como adjetivo (ein lachendes Gesicht, die geplünderte Bibliothek) y como sustantivo (die Ratsuchenden)",
      text: "Berlin, Juli 1919. Der Arzt Magnus Hirschfeld eröffnet ein Institut, das es noch nirgends auf der Welt gibt: Hier wird die Sexualität erforscht. Streitende Paare, fragende Jugendliche und verzweifelte Männer kommen hierher. Männer, die Männer lieben, können nach dem Paragrafen 175 ins Gefängnis kommen. Für sie ist das Institut oft der einzige Ort mit offenen Türen. Die Ratsuchenden bekommen eine Antwort, und an den gut besuchten Frageabenden bleibt man sogar anonym.\n\n" +
        "Hirschfeld ist überzeugt, dass Wissen zu Gerechtigkeit führt. Schon 1897 hat er mit Freunden einen Verein gegründet, der gegen den Paragrafen kämpft. Aber mit dem wachsenden Erfolg wächst auch der Hass. 1920 wird er nach einem Vortrag in München auf der Straße verprügelt.\n\n" +
        "Am 6. Mai 1933 stürmen schreiende Studenten das Haus, später kommt die SA. Die gesammelten Bücher, Bilder und Akten werden weggebracht. Vier Tage danach liegen mehr als zehntausend Bände aus der geplünderten Bibliothek auf dem Berliner Opernplatz. Auch ein Kopf aus Bronze landet im brennenden Papier: der von Hirschfeld.\n\n" +
        "Er selbst lebt da schon im Ausland. In einem dunklen Kino in Paris sieht er die Nachrichten: lachende Gesichter, fliegende Bücher, sein brennendes Lebenswerk. Zwei Jahre später stirbt er in Nizza, an seinem 67. Geburtstag.\n\n" +
        "Der verhasste Paragraf lebte länger. Die Nazis machten ihn noch strenger, und die junge Bundesrepublik behielt die verschärfte Version bis 1969. Ganz verschwunden ist er erst 1994. Fotos von den brennenden Büchern kennt fast jeder. Woher viele dieser Bücher kamen, wissen nur wenige.",
      gloss: { brennenden: "en llamas", brennendes: "en llamas", eröffnet: "inaugura", "sexualität": "sexualidad", erforscht: "investigada", verzweifelte: "desesperados", paragrafen: "artículo de la ley", paragraf: "artículo de la ley", "gefängnis": "cárcel", ort: "lugar", ratsuchenden: "los que buscan consejo", anonym: "anónimo",
               "überzeugt": "convencido", gerechtigkeit: "justicia", "kämpft": "lucha", wachsenden: "creciente", "wächst": "crece", hass: "odio", vortrag: "conferencia", "verprügelt": "golpeado", "stürmen": "toman por asalto", schreiende: "que gritan", akten: "expedientes", "bände": "tomos", "geplünderten": "saqueada", opernplatz: "Plaza de la Ópera",
               bronze: "bronce", landet: "va a parar", lebenswerk: "la obra de su vida", verhasste: "odiado", strenger: "más duro", behielt: "conservó", "verschärfte": "endurecida", version: "versión", verschwunden: "desaparecido", nirgends: "en ningún lado", streitende: "que se pelean", gegründet: "fundado", selbst: "mismo", stirbt: "muere", bundesrepublik: "República Federal", dem: "el", jugendliche: "jóvenes", wissen: "el saber; saben", welt: "mundo", paare: "parejas", gesichter: "caras", nazis: "nazis" },
      questions: [
        ["¿Qué ofrecían las noches de preguntas del instituto?", ["ayuda para salir de la cárcel", "respuestas sin tener que decir quién eras", "una conferencia de Hirschfeld en Múnich"], "respuestas sin tener que decir quién eras"],
        ["¿Cómo se entera Hirschfeld de la quema?", ["la ve en un cine, en otro país", "la ve desde la plaza de Berlín", "se la cuenta un estudiante"], "la ve en un cine, en otro país"],
        ["¿Qué pasó con el artículo 175 después de la guerra?", ["lo borraron enseguida, con las otras leyes nazis", "Alemania Occidental lo hizo todavía más duro", "Alemania Occidental mantuvo la versión nazi"], "Alemania Occidental mantuvo la versión nazi"]
      ],
      vf: [
        ["Hirschfeld war am 6. Mai 1933 im Institut.", "falsch", "Er selbst lebt da schon im Ausland."],
        ["Die meisten Leute wissen, woher die verbrannten Bücher kamen.", "falsch", "Woher viele dieser Bücher kamen, wissen nur wenige."],
        ["Das Institut hatte nur männliche Ärzte.", "steht nicht im Text"],
        ["Hirschfeld wurde schon vor 1933 angegriffen.", "richtig"],
        ["Seit 1994 gibt es den Paragrafen 175 nicht mehr.", "richtig"]
      ],
      hunt: { label: "Tocá los participios en -end- (algo que está pasando: que ríe, que arde…)", targets: ["brennenden", "brennendes", "streitende", "fragende", "ratsuchenden", "wachsenden", "schreiende", "lachende", "fliegende"] } },

    { id: "i-35", series: "idee", week: 35, level: "B2", emoji: "💍", title: "Drei Ringe und eine Falle",
      tema: "filosofía", grammar: "el Konjunktiv I para contar lo que dijo otro (er sei, er habe, er wolle, er solle)",
      text: "1769 bekommt Moses Mendelssohn in Berlin ein Buch. Der Pfarrer Johann Caspar Lavater aus Zürich hat es übersetzt und ihm gewidmet. Dieses Buch beweise, dass das Christentum wahr sei, schreibt er. Mendelssohn solle öffentlich erklären, was daran falsch sei. Könne er das nicht, müsse er Christ werden.\n\n" +
        "Das ist eine Falle. Mendelssohn ist der berühmteste jüdische Philosoph seiner Zeit, aber als Jude hat er in Preußen nur wenige Rechte. Wenn er das Christentum angreift, ist das gefährlich. Wenn er schweigt, glauben alle, er habe keine Argumente. Er antwortet ruhig: Er sei von seiner Religion überzeugt, aber er wolle niemanden bekehren und mit niemandem darüber streiten. Auch wer anders glaube, könne ein guter Mensch sein.\n\n" +
        "Zehn Jahre später schreibt sein Freund Gotthold Ephraim Lessing ein Theaterstück. Lessing hat selbst Ärger mit einem Pfarrer gehabt und darf nicht mehr alles drucken lassen, was er über Religion denkt. Also geht er auf die Bühne. In «Nathan der Weise» fragt der Sultan Saladin den Juden Nathan, welche Religion die wahre sei.\n\n" +
        "Nathan antwortet mit einer Geschichte. Ein Vater habe einen Ring, der beliebt mache, bei Gott und bei den Menschen. Er habe aber drei Söhne und liebe alle gleich. Deshalb lasse er zwei Kopien machen. Nach seinem Tod sage jeder Sohn, nur sein Ring sei echt. Der Richter könne das nicht entscheiden. Vielleicht sei der echte Ring schon lange verloren. Jeder solle durch sein Leben zeigen, dass seiner der richtige sei.\n\n" +
        "Viele sehen in Nathan ein Porträt von Mendelssohn. Die Nazis verboten das Stück. Nach 1945 kam es in die Schulen zurück. Welche Religion die wahre ist, steht nicht darin. Genau das ist die Antwort.",
      gloss: { falle: "trampa", pfarrer: "pastor", gewidmet: "dedicado", beweise: "demuestra (dice él)", christentum: "cristianismo", "öffentlich": "en público", christ: "cristiano", "jüdische": "judío", jude: "judío", juden: "judío", rechte: "derechos", angreift: "ataca", schweigt: "se calla", argumente: "argumentos", "überzeugt": "convencido",
               bekehren: "convertir", streiten: "discutir", "theaterstück": "obra de teatro", "stück": "obra", "ärger": "problemas, lío", drucken: "imprimir", "bühne": "escenario", weise: "sabio", sultan: "sultán", beliebt: "querido", gott: "Dios", kopien: "copias", echt: "auténtico", echte: "auténtico", tod: "muerte", richter: "juez", verloren: "perdido", "porträt": "retrato", verboten: "prohibieron", religion: "religión", wahre: "verdadera", wahr: "verdadero", anders: "de otra manera", niemandem: "nadie", "übersetzt": "traducido", philosoph: "filósofo", "gefährlich": "peligroso", selbst: "él mismo", nazis: "nazis" },
      questions: [
        ["¿Por qué es una trampa el pedido de Lavater?", ["porque contestar es peligroso y callar parece perder", "porque el libro está escrito en un idioma que no entiende", "porque Lavater ya sabe que es cristiano en secreto"], "porque contestar es peligroso y callar parece perder"],
        ["¿Por qué Lessing escribe para el teatro?", ["porque Mendelssohn se lo pide", "porque ya no puede imprimir todo lo que piensa", "porque el pastor le encarga una obra sobre la religión"], "porque ya no puede imprimir todo lo que piensa"],
        ["¿Qué aconseja el juez de la historia?", ["hacer un cuarto anillo para todos", "devolverle los tres anillos al padre", "que cada hijo lo muestre con su vida"], "que cada hijo lo muestre con su vida"]
      ],
      vf: [
        ["Mendelssohn wurde Christ.", "falsch", "Er sei von seiner Religion überzeugt"],
        ["Mendelssohn und Lessing waren Freunde.", "richtig"],
        ["Lavater hat das Stück von Lessing gesehen.", "steht nicht im Text"],
        ["Der Vater liebt einen Sohn mehr als die anderen.", "falsch", "Er habe aber drei Söhne und liebe alle gleich."],
        ["Saladin war mit der Antwort zufrieden.", "steht nicht im Text"]
      ],
      hunt: { label: "Tocá los verbos que cuentan lo que dijo otro, sin asegurarlo (er sei, er habe…)", targets: ["beweise", "sei", "solle", "könne", "müsse", "habe", "wolle", "glaube", "mache", "liebe", "lasse", "sage"] } },

    { id: "i-37", series: "idee", week: 37, level: "B2", emoji: "🍎", title: "Der berühmteste Schweizer hat wohl nie gelebt",
      tema: "historia", grammar: "suponer con modales (dürfte, muss, kann kaum) y contar lo que dicen otros (soll gehangen haben)",
      text: "Altdorf, mitten in der Schweiz, um 1307. Auf dem Platz soll ein Hut gehangen haben, der Hut des mächtigen Gessler. Jeder musste ihn grüßen. Ein Mann, der Wilhelm Tell hieß, soll einfach vorbeigegangen sein. Zur Strafe musste er seinem Sohn einen Apfel vom Kopf schießen. Tell traf den Apfel, und später soll er Gessler getötet haben. So, sagt man, hat die Freiheit der Schweiz begonnen.\n\n" +
        "Die Geschichte ist wunderbar. Sie dürfte nur nicht wahr sein. In den Dokumenten aus dieser Zeit hat niemand einen Tell gefunden. Zum ersten Mal steht sein Name in einem Buch, das um 1472 geschrieben wurde, mehr als 150 Jahre später. Und noch etwas: Schon um 1200 erzählte man in Dänemark von einem Mann, der seinem Sohn einen Apfel vom Kopf schießen musste. Das kann kaum ein Zufall sein. Die Geschichte muss aus dem Norden in die Alpen gewandert sein.\n\n" +
        "1760 schrieben zwei Männer aus Bern genau das: Tell sei «ein dänisches Märchen». Der Ärger war groß, und in Altdorf wurde das kleine Buch öffentlich verbrannt.\n\n" +
        "1804 machte Friedrich Schiller aus Tell einen Helden für die ganze Welt, obwohl er selbst nie in der Schweiz gewesen war. Auch die Nazis mochten sein Theaterstück zuerst. 1941 aber verbot Hitler es. Vielleicht hatte er endlich verstanden, worum es geht: Ein einfacher Mann tötet einen Tyrannen. Da dürfte er an sich selbst gedacht haben.\n\n" +
        "Muss ein Held gelebt haben, damit er wichtig ist? Viele Schweizer wissen, dass Tell eine Figur aus einem Märchen sein dürfte, und mögen ihn trotzdem. Vielleicht ist die richtige Frage nicht, ob es ihn gab, sondern wer ihn brauchte und wozu.",
      gloss: { "mächtigen": "poderoso", "grüßen": "saludar", vorbeigegangen: "pasado de largo", strafe: "castigo", "schießen": "disparar, bajar de un tiro", traf: "acertó, le dio a", "getötet": "matado", "tötet": "mata", wahr: "verdad", dokumenten: "documentos", zufall: "casualidad", gewandert: "viajado, migrado",
               "dänisches": "danés", "märchen": "cuento", "ärger": "enojo", "öffentlich": "en público", verbrannt: "quemado", helden: "héroe", held: "héroe", "theaterstück": "obra de teatro", tyrannen: "tirano", figur: "personaje", wozu: "para qué", gehangen: "colgado", mitten: "en el medio de", verbot: "prohibió", freiheit: "libertad", selbst: "mismo", "hieß": "se llamaba", wunderbar: "maravillosa", kaum: "apenas (kann kaum: es difícil que)", norden: "norte", welt: "mundo", nazis: "nazis" },
      questions: [
        ["¿Qué hace dudar de que Tell existió?", ["que Schiller nunca viajó a Suiza", "que su nombre aparece mucho más tarde", "que en Altdorf nadie conocía a Gessler"], "que su nombre aparece mucho más tarde"],
        ["¿Qué pasó en Altdorf con el librito de 1760?", ["lo vendieron en toda Suiza", "lo mandaron a Dinamarca", "lo quemaron en público"], "lo quemaron en público"],
        ["¿Por qué habrá prohibido Hitler la obra, según el texto?", ["porque el héroe mata a un tirano", "porque el autor no era suizo", "porque la historia venía de Dinamarca"], "porque el héroe mata a un tirano"]
      ],
      vf: [
        ["In Dänemark gab es eine ähnliche Geschichte.", "richtig"],
        ["Sicher ist, dass Tell um 1307 gelebt hat.", "falsch", "In den Dokumenten aus dieser Zeit hat niemand einen Tell gefunden."],
        ["Schiller kannte die Schweiz von vielen Reisen.", "falsch", "obwohl er selbst nie in der Schweiz gewesen war"],
        ["Der Sohn von Tell hieß Walter.", "steht nicht im Text"],
        ["1941 durfte man das Stück in Deutschland nicht mehr spielen.", "richtig"]
      ],
      hunt: { label: "Tocá los verbos que suponen o que repiten lo que dicen otros (dicen que, debe de, ha de)", targets: ["soll", "dürfte", "kann", "muss"], skip: ["muss ein"] } },

    { id: "i-39", series: "idee", week: 39, level: "B2", emoji: "🗃️", title: "Neunzigtausend Zettel",
      tema: "sociología", grammar: "cómo se arman las palabras (un-, -bar, -los, -keit, -heit, -ung, los compuestos)",
      text: "«Ich denke ja nicht alles allein», sagte der Soziologe Niklas Luhmann in einem Interview. Wer half ihm? Kein Mitarbeiter, sondern ein unauffälliges Möbelstück: sechs Holzkästen voller Papier, sein Zettelkasten.\n\n" +
        "Luhmann, 1927 in Lüneburg geboren, war zuerst Jurist und Beamter. Um 1951 begann er, beim Lesen Notizen zu machen. Dafür nahm er dünnes Papier, oft die Rückseite von schon benutzten Blättern. Der Kasten sollte klein und vom Schreibtisch aus erreichbar sein.\n\n" +
        "Neunzigtausend Zettel klingen unglaublich. Aber das Besondere ist nicht die Menge, sondern die Unordnung. Wer unter «Freiheit» oder «Freundschaft» sucht, findet kein eigenes Fach. Jeder Zettel hat nur eine unveränderliche Nummer, und auf vielen stehen die Nummern von anderen Zetteln. So führt ein Gedanke über Verwaltung plötzlich zu einem Gedanken über Liebe. Suchte Luhmann etwas, fand er oft etwas anderes. Der Kasten konnte ihn überraschen, und deshalb war er für ihn kein Werkzeug, sondern ein Gesprächspartner.\n\n" +
        "Ab 1968 war Luhmann Professor an der neuen Universität Bielefeld. Dort fragte man ihn nach seinem Forschungsprojekt. Seine Antwort ist berühmt: «Theorie der Gesellschaft; Laufzeit: 30 Jahre; Kosten: keine.» 1997 erschien das Buch, fast pünktlich. Ein Jahr später starb er.\n\n" +
        "Auch seine Theorie klingt am Anfang unmenschlich: Die Gesellschaft besteht nicht aus Menschen, sondern aus Kommunikation. Das heißt nicht, dass Menschen wertlos sind. Es heißt: Was ich denke, bleibt unsichtbar, bis ich es sage. Und wenn ich es sage, gehört es nicht mehr nur mir, denn die anderen machen damit, was sie wollen. Vielleicht hat er das von seinen Zetteln gelernt. Heute kann jeder in diesem Kasten lesen, kostenlos, im Internet.",
      gloss: { zettel: "papelitos, fichas", zetteln: "papelitos", soziologe: "sociólogo", unauffälliges: "que no llama la atención", "möbelstück": "mueble", "holzkästen": "cajas de madera", kasten: "caja, fichero", zettelkasten: "fichero", jurist: "abogado", beamter: "empleado del Estado", "dünnes": "fino", "rückseite": "dorso", erreichbar: "a mano",
               menge: "cantidad", unordnung: "desorden", fach: "compartimento", "unveränderliche": "que no cambia", gedanke: "idea", gedanken: "idea", verwaltung: "administración", werkzeug: "herramienta", "gesprächspartner": "interlocutor", forschungsprojekt: "proyecto de investigación", laufzeit: "duración", kosten: "costos", unmenschlich: "inhumana", besteht: "está hecha (bestehen aus)",
               kommunikation: "comunicación", wertlos: "sin valor", unsichtbar: "invisible", kostenlos: "gratis", starb: "murió", theorie: "teoría", freundschaft: "amistad", gesellschaft: "sociedad", unglaublich: "increíble", notizen: "notas", "plötzlich": "de golpe" },
      questions: [
        ["¿Qué tenía de especial el fichero?", ["estaba ordenado por temas, como un diccionario", "los papelitos se mandaban unos a otros por números", "solo Luhmann podía entender su letra"], "los papelitos se mandaban unos a otros por números"],
        ["¿Qué contestó cuando le preguntaron por su proyecto?", ["que tardaría treinta años y no costaría nada", "que necesitaba plata para treinta empleados", "que ya lo tenía escrito en el fichero"], "que tardaría treinta años y no costaría nada"],
        ["¿Qué quiere decir que la sociedad está hecha de comunicación?", ["que la gente no tiene ningún valor", "que hablar es más fácil que pensar", "que solo cuenta lo que se llega a decir"], "que solo cuenta lo que se llega a decir"]
      ],
      vf: [
        ["Luhmann hat seine Notizen nach Themen geordnet.", "falsch", "Wer unter «Freiheit» oder «Freundschaft» sucht, findet kein eigenes Fach."],
        ["Luhmann war schon als junger Mann Professor in Bielefeld.", "falsch", "Luhmann, 1927 in Lüneburg geboren, war zuerst Jurist und Beamter."],
        ["Luhmann hat einen Computer benutzt.", "steht nicht im Text"],
        ["Man kann die Zettel heute im Internet lesen.", "richtig"],
        ["Der Kasten brachte Luhmann auf neue Ideen.", "richtig"]
      ],
      hunt: { label: "Tocá las palabras que empiezan con un- (lo contrario)", targets: ["unauffälliges", "unglaublich", "unordnung", "unveränderliche", "unmenschlich", "unsichtbar"] } },

    { id: "i-41", series: "idee", week: 41, level: "B2", emoji: "⚖️", title: "Das Wort, das hundert Jahre fehlte",
      tema: "política", grammar: "las preposiciones con genitivo de lo escrito (infolge, aufgrund, angesichts, innerhalb, hinsichtlich, mittels, statt) y zufolge",
      text: "Am 2. Oktober 1904 unterschrieb der deutsche General Lothar von Trotha einen Befehl. Innerhalb der deutschen Grenze, so stand dort, werde jeder Herero erschossen, mit oder ohne Gewehr. Diese Grenze lag in Afrika. Das heutige Namibia war seit zwanzig Jahren eine deutsche Kolonie und hieß Deutsch-Südwestafrika.\n\n" +
        "Infolge der deutschen Herrschaft hatten die Herero immer mehr Land und Vieh verloren. Aufgrund dieses Unrechts begannen sie im Januar 1904 einen Aufstand. Im August kam es am Waterberg zu einer großen Schlacht. Danach flohen Tausende in die Wüste, und die Soldaten sperrten die Wasserstellen. Viele starben vor Durst. Auch die Nama kämpften und wurden verfolgt. Wer überlebte, kam in ein Lager, und dort starb fast die Hälfte der Gefangenen. Schätzungen zufolge wurden 40 000 bis 60 000 Herero und etwa 10 000 Nama getötet.\n\n" +
        "In Deutschland sprach lange kaum jemand davon. Angesichts der Verbrechen der Nazis schien die Kolonialzeit klein und weit weg zu sein. Statt eines klaren Wortes gab es vorsichtige Sätze. Erst 2015 benutzte das Auswärtige Amt offiziell das Wort «Völkermord», allerdings nicht ohne zu erklären, dass daraus keine rechtlichen Folgen entstehen.\n\n" +
        "2021 stellten beide Regierungen eine gemeinsame Erklärung vor. Deutschland versprach 1,1 Milliarden Euro innerhalb von dreißig Jahren, nicht als Entschädigung, sondern als Hilfe für die Entwicklung des Landes. Hinsichtlich dieses Unterschieds gab es sofort Streit. Vertreter der Herero und der Nama kritisierten, man habe über sie verhandelt, ohne sie an den Tisch zu holen. Einige gingen in Namibia vor Gericht. Ende 2025 war die Erklärung noch immer nicht unterschrieben.\n\n" +
        "Lässt sich eine solche Schuld überhaupt bezahlen? Mittels einer Überweisung sicher nicht. Aber ein Wort allein ist auch bequem, besonders für den, der es sagt. Die Nachkommen fragen nach beidem, und sie fragen nach dem Land, auf dem ihre Familien früher lebten.\n\n" +
        "Manches hat sich bewegt. 2011, 2014 und 2018 gab Deutschland Schädel von Toten zurück, die man damals zu angeblich wissenschaftlichen Zwecken in deutsche Sammlungen gebracht hatte. Und seit 2025 hat Namibia einen eigenen Gedenktag, den 28. Mai. Er erinnert an den Tag im Jahr 1907, an dem der Befehl kam, die Lager zu schließen. Vielleicht hat auch das mit Sprache zu tun: Was keinen Namen hat, kann man leicht vergessen. Was einen Namen und einen Tag im Kalender hat, nicht mehr so leicht.",
      gloss: { general: "general", befehl: "orden", grenze: "frontera", erschossen: "fusilado", gewehr: "fusil", kolonie: "colonia", herrschaft: "dominio", vieh: "ganado", unrechts: "injusticia", aufstand: "levantamiento", schlacht: "batalla", flohen: "huyeron", "wüste": "desierto", sperrten: "cerraron", wasserstellen: "aguadas", durst: "sed",
               verfolgt: "perseguidos", "überlebte": "sobrevivió", lager: "campo (de prisioneros)", gefangenen: "prisioneros", "schätzungen": "estimaciones", verbrechen: "crímenes", kolonialzeit: "época colonial", "auswärtige": "de Relaciones Exteriores (Auswärtiges Amt)", "völkermord": "genocidio", rechtlichen: "legales", "erklärung": "declaración", milliarden: "miles de millones", "entschädigung": "indemnización",
               vertreter: "representantes", verhandelt: "negociado", gericht: "la justicia, el tribunal", schuld: "culpa", "überweisung": "transferencia", nachkommen: "descendientes", "schädel": "cráneos", angeblich: "supuestamente", zwecken: "fines", sammlungen: "colecciones", gedenktag: "día de la memoria", schien: "parecía", "getötet": "matados", streit: "pelea", verloren: "perdido", wissenschaftlichen: "científicos", folgen: "consecuencias", allerdings: "eso sí, aunque", "hieß": "se llamaba", "deutsch-südwestafrika": "África del Sudoeste Alemana", nazis: "nazis", klaren: "clara", offiziell: "oficialmente", daraus: "de eso", beide: "los dos", gemeinsame: "conjunta", unterschieds: "diferencia", kritisierten: "criticaron", "überhaupt": "realmente", beidem: "las dos cosas", toten: "muertos" },
      questions: [
        ["¿Qué dijo Alemania cuando usó la palabra «genocidio» en 2015?", ["que iba a devolver las tierras a las familias", "que eso no traía obligaciones legales", "que la palabra la había elegido Namibia"], "que eso no traía obligaciones legales"],
        ["¿Qué critican los representantes de los herero y los nama?", ["que la plata llega demasiado rápido y sin control", "que Namibia no quiere negociar", "que se negoció sobre ellos sin invitarlos"], "que se negoció sobre ellos sin invitarlos"],
        ["¿Qué recuerda el 28 de mayo?", ["la orden de cerrar los campos de prisioneros", "la batalla del Waterberg", "la orden de fusilar que firmó el general von Trotha"], "la orden de cerrar los campos de prisioneros"]
      ],
      vf: [
        ["Der Aufstand der Herero begann nach dem Befehl des Generals.", "falsch", "Aufgrund dieses Unrechts begannen sie im Januar 1904 einen Aufstand."],
        ["Deutschland nennt das Geld eine Entschädigung.", "falsch", "nicht als Entschädigung, sondern als Hilfe für die Entwicklung des Landes"],
        ["Der General von Trotha kam später vor Gericht.", "steht nicht im Text"],
        ["Viele Herero starben in der Wüste, weil sie kein Wasser hatten.", "richtig"],
        ["Ende 2025 war die Erklärung unterschrieben.", "falsch", "Ende 2025 war die Erklärung noch immer nicht unterschrieben."]
      ],
      hunt: { label: "Tocá las palabras que dicen «a raíz de», «debido a», «ante», «dentro de», «en cuanto a», «por medio de», «en vez de» y «según»", targets: ["innerhalb", "infolge", "aufgrund", "zufolge", "angesichts", "statt", "hinsichtlich", "mittels"] } },

    { id: "i-43", series: "idee", week: 43, level: "C1", emoji: "♟️", title: "Eine nützliche Lüge",
      tema: "filosofía", grammar: "als ob / als + Konjunktiv II (como si), hätte + dos infinitivos, es sei denn, zu …, als dass",
      text: "Angenommen, Sie spielen Schach. Sie bewegen ein kleines Stück Holz und tun so, als wäre es ein König. Niemand hält Sie deshalb für verrückt, und niemand sagt, Sie hätten gelogen. Der Philosoph Hans Vaihinger war überzeugt, dass unser ganzes Denken so ähnlich funktioniert.\n\n" +
        "1911 erschien sein Hauptwerk, «Die Philosophie des Als Ob». Den größten Teil hatte er schon mehr als dreißig Jahre vorher geschrieben, mit Mitte zwanzig. Er hätte das Manuskript also längst veröffentlichen können, aber es blieb in der Schublade. Dann wurden seine Augen immer schlechter, und er musste aufhören zu unterrichten. Erst jetzt gab er das Buch heraus. Es hatte über achthundert Seiten und wurde trotzdem ein Erfolg.\n\n" +
        "Die These klingt zuerst wie ein Scherz: Viele unserer Begriffe sind falsch, und wir brauchen sie trotzdem. Ein Richter behandelt eine Firma, als wäre sie eine Person. Der Ökonom Adam Smith rechnet mit Menschen, die handeln, als ob sie nur an ihren eigenen Vorteil dächten. Und wir alle leben, als ob der Mensch vollkommen frei wäre, denn sonst könnten wir niemanden loben und niemanden bestrafen. Vaihinger nennt das Fiktionen.\n\n" +
        "Von Hypothesen unterscheidet er sie streng. Eine Hypothese will wahr sein und muss geprüft werden. Eine Fiktion weiß, dass sie nicht wahr ist; sie muss sich nur lohnen. Gefährlich wird es, sobald wir das vergessen. Dann streicht man das «als ob», und aus einem Werkzeug wird ein Dogma.\n\n" +
        "Ist diese Idee nicht zu bequem, als dass man ihr trauen könnte? Wenn alles erlaubt ist, was nützt, könnte sich auch jeder Lügner auf Vaihinger berufen. Man müsste ihm wohl antworten: Der Lügner will ja gerade, dass die anderen das «als ob» nicht bemerken. Der Schachspieler dagegen hat nichts zu verbergen.\n\n" +
        "Vaihinger starb im Dezember 1933. Er war liberal und gegen den Krieg gewesen, und die Nazis schwiegen über ihn, als hätte es ihn nie gegeben. Dabei hätte man gerade damals auf ihn hören sollen. Auch die «Rasse» war eine Fiktion, an die Millionen glaubten, als ob sie Natur wäre. Diese Fiktion hat Menschen das Leben gekostet.\n\n" +
        "Wer eine Sprache lernt, kennt das harmlose Spiel übrigens gut. Man redet, als könnte man sie schon, es sei denn, man möchte sein Leben lang schweigen. Und eines Tages ist es keine Fiktion mehr.",
      gloss: { angenommen: "supongamos", schach: "ajedrez", "könig": "rey", "verrückt": "loco", gelogen: "mentido", "überzeugt": "convencido", hauptwerk: "obra principal", manuskript: "manuscrito", schublade: "cajón", scherz: "broma", begriffe: "conceptos", richter: "juez", "ökonom": "economista", handeln: "actúan", vorteil: "ventaja, beneficio",
               "dächten": "pensaran (denken)", vollkommen: "completamente", loben: "elogiar", bestrafen: "castigar", fiktionen: "ficciones", fiktion: "ficción", hypothesen: "hipótesis", hypothese: "hipótesis", streng: "estrictamente", wahr: "verdadera", lohnen: "valer la pena (sich lohnen)", werkzeug: "herramienta", dogma: "dogma", streicht: "tacha, borra", trauen: "confiar en", "nützt": "sirve", "lügner": "mentiroso",
               berufen: "apoyarse (sich berufen auf)", verbergen: "esconder", schwiegen: "callaron", rasse: "raza", harmlose: "inofensivo", bewegen: "mueven", bemerken: "noten", "schachspieler": "jugador de ajedrez", these: "tesis", liberal: "liberal", schweigen: "callar", "längst": "hace rato", person: "persona", natur: "naturaleza", veröffentlichen: "publicar", philosoph: "filósofo", philosophie: "filosofía", behandelt: "trata", rechnet: "cuenta (rechnen mit: contar con)", erlaubt: "permitido", nazis: "nazis", "übrigens": "por cierto" },
      questions: [
        ["¿Qué diferencia hay entre una hipótesis y una ficción, según Vaihinger?", ["la hipótesis busca ser cierta y la ficción, servir", "la hipótesis es de la ciencia y la ficción, del arte", "la hipótesis engaña y la ficción se puede probar"], "la hipótesis busca ser cierta y la ficción, servir"],
        ["¿Cuándo se vuelve peligrosa una ficción?", ["cuando la usa un juez o un economista", "cuando nos olvidamos de que lo es", "cuando deja de dar ganancia"], "cuando nos olvidamos de que lo es"],
        ["¿Qué distingue al mentiroso del que juega al ajedrez?", ["el que juega sabe las reglas de memoria", "el mentiroso cree en lo que dice", "el mentiroso esconde el «como si»"], "el mentiroso esconde el «como si»"]
      ],
      vf: [
        ["Vaihinger hat das Buch erst mit sechzig Jahren angefangen.", "falsch", "Den größten Teil hatte er schon mehr als dreißig Jahre vorher geschrieben, mit Mitte zwanzig."],
        ["Vaihinger spielte selbst gern Schach.", "steht nicht im Text"],
        ["Für Vaihinger sind falsche Begriffe immer nutzlos.", "falsch", "Viele unserer Begriffe sind falsch, und wir brauchen sie trotzdem."],
        ["Die Nazis haben Vaihinger gelobt.", "falsch", "die Nazis schwiegen über ihn, als hätte es ihn nie gegeben"],
        ["Das dicke Buch hatte Erfolg.", "richtig"]
      ],
      hunt: { label: "Tocá los verbos de lo que no es así o no fue así (fuera, hubiera, pudiera, pensara…)", targets: ["wäre", "hätten", "hätte", "dächten", "könnten", "könnte", "müsste"] } },

    { id: "i-45", series: "idee", week: 45, level: "C1", emoji: "✉️", title: "Betreff: Ein Brief aus Coronel Suárez",
      tema: "historia", grammar: "la carta formal (hiermit beantragen wir, wandte sich an, erhielt, teilte mit) y zu + infinitivo perfecto (gefunden zu haben)",
      text: "Dieser Brief ist erfunden. Die Geschichte darin ist es nicht.\n\n" +
        "Betreff: Antrag auf eine Gedenktafel für Lothar Hermann\n\n" +
        "Sehr geehrte Damen und Herren,\n\n" +
        "hiermit beantragen wir, die Klasse 10 b, eine Gedenktafel für einen Mann, den in unserer Stadt kaum jemand kennt. Gestatten Sie uns, diesen Antrag kurz zu begründen.\n\n" +
        "Lothar Hermann wurde 1901 im Westerwald geboren. 1935 verhaftete ihn die Gestapo. Im Lager Dachau wurde er so geschlagen, dass er auf einem Auge blind wurde. Ende 1938 gelang ihm die Flucht nach Südamerika. Um 1954 lebte er in Olivos bei Buenos Aires. Dort lernte seine Tochter Silvia einen jungen Mann kennen, der Klaus hieß. Sein Nachname war Eichmann.\n\n" +
        "Herr Hermann konnte inzwischen kaum noch etwas sehen. Umso genauer achtete er auf das, was ihm seine Tochter berichtete. Bald war er sicher, den Mann gefunden zu haben, der den Transport von Millionen Juden in die Todeslager organisiert hatte. Den jüdischen Organisationen in Buenos Aires teilte er seinen Verdacht mit, ohne Erfolg. Daraufhin wandte er sich an Fritz Bauer, den obersten Staatsanwalt in Hessen.\n\n" +
        "Herr Bauer erhielt diese Nachricht 1957 und nahm sie ernst. Selbst ein Verfolgter der Nazis, misstraute er der deutschen Justiz: Jemand hätte Eichmann warnen können. Er leitete die Information deshalb heimlich nach Israel weiter. Dort bezweifelte man die Angaben eines fast blinden Zeugen. Herr Hermann, der nun in Coronel Suárez wohnte, gab nicht auf. Im Oktober 1959 diktierte er dort einen weiteren Brief, diesmal direkt nach Israel. Wenig später traf noch ein zweiter Hinweis ein, und im Mai 1960 wurde Eichmann gefasst.\n\n" +
        "Einen Dank erhielt Herr Hermann nicht. Im März 1961 verhaftete ihn sogar die argentinische Polizei, weil sie ihn für den KZ-Arzt Josef Mengele hielt. Erst nach etwa zwei Wochen kam er frei. Die Belohnung, um die er mehrmals bat, sprach ihm Israel erst in den Siebzigerjahren zu. 1974 starb er.\n\n" +
        "Uns ist bewusst, dass eine Tafel Geld kostet. Dennoch bitten wir Sie, unseren Antrag zu prüfen. Herr Hermann hatte weder ein Amt noch eine Waffe. Er hat Briefe geschrieben und auf Antwort bestanden. Wir lernen gerade in der Schule, wie man das macht, und meinen, von ihm etwas gelernt zu haben.\n\n" +
        "Für Rückfragen stehen wir Ihnen gern zur Verfügung. Ihrer Antwort sehen wir mit Interesse entgegen.\n\n" +
        "Mit freundlichen Grüßen\n\n" +
        "die Klasse 10 b",
      gloss: { erfunden: "inventada", antrag: "solicitud", gedenktafel: "placa conmemorativa", tafel: "placa", gestatten: "permítannos", "begründen": "fundamentar", westerwald: "Westerwald (región de sierras)", verhaftete: "detuvo", gestapo: "la policía secreta nazi", lager: "campo", geschlagen: "golpeado", blind: "ciego", blinden: "ciego", gelang: "logró (gelingen)", flucht: "huida", umso: "tanto más", todeslager: "campos de exterminio",
               verdacht: "sospecha", daraufhin: "entonces, a raíz de eso", obersten: "máximo", staatsanwalt: "fiscal", hessen: "Hesse", verfolgter: "perseguido", misstraute: "desconfiaba de", justiz: "justicia", leitete: "pasó (weiterleiten)", heimlich: "en secreto", bezweifelte: "puso en duda", zeugen: "testigo", diktierte: "dictó", hinweis: "dato, pista", gefasst: "capturado", belohnung: "recompensa",
               sprach: "otorgó (zusprechen)", waffe: "arma", bestanden: "insistido (bestehen auf)", bewusst: "consciente (uns ist bewusst: sabemos bien)", "jüdischen": "judías", transport: "transporte", angaben: "datos", wandte: "se dirigió (sich wenden an)", juden: "judíos", inzwischen: "mientras tanto, ya", "kz-arzt": "médico de un campo de concentración", organisationen: "organizaciones", klasse: "clase, curso", "hieß": "se llamaba", erhielt: "recibió", nazis: "nazis", nun: "ahora" },
      questions: [
        ["¿Por qué Bauer no le pasó el dato a la justicia alemana?", ["porque temía que alguien le avisara a Eichmann", "porque no le creía a un testigo casi ciego", "porque Hermann le pidió que no lo hiciera"], "porque temía que alguien le avisara a Eichmann"],
        ["¿Qué le pasó a Hermann en marzo de 1961?", ["lo premiaron en Israel", "lo confundieron con otro nazi", "lo llamaron como testigo a un juicio"], "lo confundieron con otro nazi"],
        ["¿Qué dicen los alumnos que aprendieron de él?", ["a no esperar nada de las oficinas", "a investigar sin decírselo a nadie", "a escribir y a exigir una respuesta"], "a escribir y a exigir una respuesta"]
      ],
      vf: [
        ["Die Klasse 10 b hat diesen Brief wirklich geschrieben.", "falsch", "Dieser Brief ist erfunden."],
        ["Hermann teilte seinen Verdacht zuerst Fritz Bauer mit.", "falsch", "Den jüdischen Organisationen in Buenos Aires teilte er seinen Verdacht mit, ohne Erfolg."],
        ["Silvia und Klaus wollten heiraten.", "steht nicht im Text"],
        ["In Israel glaubte man Hermann am Anfang nicht.", "richtig"],
        ["Es gab außer Hermann noch einen zweiten Hinweis.", "richtig"]
      ],
      hunt: { label: "Tocá los verbos de la lengua de oficina (solicitar, permitir, recibir, comunicar, dirigirse…)", targets: ["beantragen", "gestatten", "teilte", "wandte", "erhielt", "leitete", "sprach", "prüfen"], neutral: ["begründen", "berichtete", "bitten"] } },

    { id: "i-47", series: "idee", week: 47, level: "C1", emoji: "⏱️", title: "Wo ist die gesparte Zeit?",
      tema: "sociología", grammar: "qué va primero en la oración, dónde se pone nicht y nicht … sondern; keineswegs, kaum",
      text: "Zeit haben wir gespart wie keine Generation vor uns. Die Wäsche macht die Maschine, den Brief ersetzt die Mail, und zum Supermarkt fahren wir in zehn Minuten, statt eine Stunde zu gehen. Eigentlich müssten wir am Abend also auf dem Sofa sitzen und uns langweilen. Das tut aber kaum jemand. Wo ist sie geblieben, die gesparte Zeit?\n\n" +
        "Diese Frage beschäftigt den Soziologen Hartmut Rosa seit vielen Jahren. Geboren wurde er 1965 in Lörrach, Professor ist er in Jena, und 2005 veröffentlichte er ein dickes Buch mit einem kurzen Titel: «Beschleunigung». Seine Antwort ist einfach, aber nicht angenehm. Für eine Mail brauchen wir nicht so lange wie für einen Brief, sondern nur halb so lange. Wir schreiben aber nicht genauso viele, sondern fünfmal so viele. Am Ende haben wir nicht mehr Zeit, sondern weniger.\n\n" +
        "Schuld daran ist, so Rosa, nicht der Einzelne. Müde sind wir nicht, weil wir schlecht planen, sondern weil unsere Gesellschaft nur stabil bleibt, wenn sie wächst. Wer stehen bleibt, der fällt zurück. Getrieben werden wir dabei weniger von der Gier als von der Angst. Ein Kurs in Achtsamkeit hilft deshalb nicht viel, denn das Problem steckt keineswegs nur in unserem Kopf.\n\n" +
        "Was dann? Einfach langsamer werden? Auch das genügt ihm nicht. 2016 hat er ein Gegenwort vorgeschlagen: Resonanz. Gemeint ist ein Moment, in dem uns etwas berührt und wir darauf antworten: ein Lied, ein Gespräch, ein Berg. Kaufen lässt sich so ein Moment nicht, und auf Knopfdruck kommt er nie. Wer eine teure Konzertkarte hat, der hat noch lange keine Gänsehaut.\n\n" +
        "Kritik gab es natürlich auch. Zu romantisch sei das, sagten die einen, nicht genau genug, sagten die anderen. Dass Romantisches darin steckt, bestreitet Rosa nicht einmal. Nur findet er es nicht genug, der Welt immer wieder zu erklären, wie schlecht sie ist.\n\n" +
        "Ein Beispiel von ihm ist erstaunlich klein: das Rasenmähen. Das könnte auch ein Roboter machen oder ein Gärtner. Rosa aber mäht lieber selbst, denn dabei ist er draußen, und den Kopf hat er frei. Zeit spart er damit nicht. Er bekommt sie.",
      gloss: { generation: "generación", ersetzt: "reemplaza", langweilen: "aburrirnos", "beschäftigt": "ocupa", soziologen: "sociólogo", beschleunigung: "aceleración", schuld: "culpable", einzelne: "individuo", stabil: "estable", "wächst": "crece", getrieben: "empujados", gier: "codicia", achtsamkeit: "atención plena (mindfulness)", steckt: "está metido, hay", keineswegs: "de ninguna manera", gegenwort: "palabra contraria", resonanz: "resonancia",
               "berührt": "toca, conmueve", knopfdruck: "tocando un botón (auf Knopfdruck)", "gänsehaut": "piel de gallina", romantisch: "romántico", romantisches: "algo romántico", bestreitet: "niega", erstaunlich: "sorprendentemente", "rasenmähen": "cortar el pasto", "gärtner": "jardinero", "mäht": "corta el pasto", roboter: "robot", angenehm: "agradable", titel: "título", "genügt": "alcanza", konzertkarte: "entrada para un concierto", "wäsche": "ropa sucia", "draußen": "afuera", welt: "mundo" },
      questions: [
        ["¿Por qué el mail no nos dio más tiempo?", ["porque leerlo lleva más que leer una carta", "porque ahora escribimos muchos más", "porque los contestamos de noche"], "porque ahora escribimos muchos más"],
        ["Para Rosa, ¿de dónde viene el apuro?", ["de una sociedad obligada a crecer", "de la codicia de cada uno", "de que nadie aprendió a planificar"], "de una sociedad obligada a crecer"],
        ["¿Qué dice el texto de la resonancia?", ["que se aprende en un curso", "que hace falta ir más despacio para sentirla", "que no se compra ni sale cuando uno quiere"], "que no se compra ni sale cuando uno quiere"]
      ],
      vf: [
        ["Rosa meint, jeder sei selbst schuld an seinem Stress.", "falsch", "Schuld daran ist, so Rosa, nicht der Einzelne."],
        ["Rosa spielt in seiner Freizeit ein Instrument.", "steht nicht im Text"],
        ["Eine Konzertkarte garantiert noch keine Resonanz.", "richtig"],
        ["Rosa gibt zu, dass seine Idee etwas Romantisches hat.", "richtig"],
        ["Rosa hat einen Roboter für den Rasen gekauft.", "falsch", "Rosa aber mäht lieber selbst"]
      ],
      hunt: { label: "Tocá las palabras que niegan o achican (no, apenas, de ninguna manera, nunca, ningún)", targets: ["nicht", "kaum", "keineswegs", "nie", "keine"], neutral: ["weniger", "nur"] } },

    { id: "i-50", series: "idee", week: 50, level: "C1", emoji: "🧭", title: "Der Fremde und sein Labyrinth",
      tema: "sociología", grammar: "retomar y conectar (dies, Ersterer / Letzterer, was, womit, wobei, weshalb), precisar (nämlich, und zwar, das heißt) y resumir",
      text: "Tagsüber arbeitete Alfred Schütz in einer Wiener Bank, nachts schrieb er Philosophie. Sein Vorbild Edmund Husserl soll ihn einmal so beschrieben haben: am Tag Bankier, in der Nacht Philosoph. Dies ging so bis 1938. Als die Nazis in Österreich einmarschierten, war Schütz gerade beruflich in Paris, wobei er Glück im Unglück hatte: Er war Jude und kehrte nicht zurück. 1939 kam er mit seiner Familie nach New York, womit ein zweites Leben begann.\n\n" +
        "1944 veröffentlichte er dort einen kurzen Aufsatz, und zwar auf Englisch. Er heißt «Der Fremde» und befasst sich mit einer Frage, die jeder Einwanderer kennt: Was weiß man eigentlich, wenn man irgendwo zu Hause ist?\n\n" +
        "Schütz vertritt die These, dass man vor allem Rezepte besitzt. Man weiß zum Beispiel, wie man grüßt, wie man etwas ablehnt und wann ein «Vielleicht» in Wahrheit ein Nein ist. Solange dies funktioniert, fragt niemand nach dem Grund. Der Fremde hat ebenfalls Rezepte, nämlich die von zu Hause. In der neuen Umgebung helfen sie ihm aber nicht mehr, weshalb er über Dinge nachdenken muss, die für alle anderen selbstverständlich sind.\n\n" +
        "Zwischen dem Einheimischen und dem Fremden besteht demnach ein seltsamer Unterschied. Ersterer lebt in seiner Kultur, ohne sie zu sehen. Letzterer sieht sie, ohne in ihr zu leben.\n\n" +
        "Daraus zieht Schütz zwei Schlüsse. Erstens ist der Fremde objektiver als die Gruppe, was ihn nicht unbedingt beliebt macht. Zweitens gilt er leicht als undankbar. Man bietet ihm doch ein schützendes Haus an! Für ihn ist dieses Haus aber zunächst ein Labyrinth, das heißt ein Ort, in dem er jede Richtung verloren hat.\n\n" +
        "Auch über die Sprache äußert sich Schütz. Ein Wörterbuch und eine Grammatik reichen ihm zufolge nicht aus. Frei verfügt man über eine Sprache erst, wenn man in ihr Liebesbriefe geschrieben hat, und wenn man in ihr beten und fluchen kann.\n\n" +
        "Gegen den Aufsatz wird eingewandt, dass er nur eine Seite beschreibt. Der Fremde soll sich anpassen. Was die Gruppe dabei zu lernen hat, bleibt offen. Dieser Einwand ist berechtigt, denn auch Rezepte ändern sich, sobald jemand Neues in der Küche steht.\n\n" +
        "Kurz gesagt: Fremd zu sein macht müde, aber es macht auch klug. Wer eine neue Sprache lernt, darf beides sein, ein wenig verloren und ein wenig wacher als vorher. Und den ersten Fluch, der auf Deutsch ganz von allein kommt, sollte man ruhig feiern.",
      gloss: { "tagsüber": "de día", vorbild: "modelo, referente", bankier: "banquero", einmarschierten: "entraron con las tropas", jude: "judío", "unglück": "desgracia", aufsatz: "ensayo", fremde: "forastero", fremden: "forastero", fremd: "extranjero, forastero", einwanderer: "inmigrante", besitzt: "posee", "grüßt": "saluda", ablehnt: "rechaza", umgebung: "entorno", einheimischen: "el del lugar", ersterer: "el primero", letzterer: "el segundo, este último",
               "schlüsse": "conclusiones", unbedingt: "necesariamente", beliebt: "querido", undankbar: "desagradecido", "schützendes": "que protege", labyrinth: "laberinto", ort: "lugar", "äußert": "opina (sich äußern)", "verfügt": "dispone (verfügen über)", liebesbriefe: "cartas de amor", beten: "rezar", fluchen: "putear, maldecir", fluch: "mala palabra", anpassen: "adaptarse", einwand: "objeción", eingewandt: "objetado", berechtigt: "justificada",
               wacher: "más despierto", demnach: "por lo tanto", kultur: "cultura", verloren: "perdido", befasst: "se ocupa (sich befassen mit)", "zunächst": "al principio", solange: "mientras", kehrte: "volvió (zurückkehren)", these: "tesis", philosophie: "filosofía", philosoph: "filósofo", nazis: "nazis", irgendwo: "en algún lugar", wahrheit: "verdad (in Wahrheit: en realidad)", seltsamer: "extraña", objektiver: "más objetivo", richtung: "dirección" },
      questions: [
        ["¿Qué son las «recetas» de Schütz?", ["lo que uno sabe hacer en su sociedad sin pensarlo", "las reglas que un país les da a los inmigrantes", "los consejos que la gente le da al forastero"], "lo que uno sabe hacer en su sociedad sin pensarlo"],
        ["¿Por qué el forastero pasa por desagradecido?", ["porque critica a la gente en voz alta", "porque no siente como refugio lo que le dan", "porque no quiere aprender el idioma del lugar"], "porque no siente como refugio lo que le dan"],
        ["¿Qué se le critica al ensayo?", ["que no diga nada sobre los idiomas", "que hable mal de los que emigran", "que no diga qué debe aprender el grupo"], "que no diga qué debe aprender el grupo"]
      ],
      vf: [
        ["Schütz schrieb seine Bücher während der Arbeit in der Bank.", "falsch", "Tagsüber arbeitete Alfred Schütz in einer Wiener Bank, nachts schrieb er Philosophie."],
        ["Schütz fand New York laut und zu groß.", "steht nicht im Text"],
        ["Wer in einer Kultur zu Hause ist, sieht sie meistens nicht.", "richtig"],
        ["Für Schütz genügen Wörterbuch und Grammatik.", "falsch", "Ein Wörterbuch und eine Grammatik reichen ihm zufolge nicht aus."],
        ["Husserl hat Schütz in New York besucht.", "steht nicht im Text"]
      ],
      hunt: { label: "Tocá las palabras que retoman o enlazan lo dicho (esto, el primero, este último, con lo cual, por lo cual, a saber…)", targets: ["dies", "wobei", "womit", "weshalb", "nämlich", "demnach", "ersterer", "letzterer", "daraus"], neutral: ["was", "zwar"] } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
