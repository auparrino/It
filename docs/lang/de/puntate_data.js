/*
 * Historia por entregas del alemán: Georg Elser, el carpintero de Königsbronn.
 * Diez episodios reales (semanas 3 a 7), uno por día de estudio.
 * Formato y controles: tools/lib/check_puntate.py.  Fuentes: el campo «src».
 */
(function (root) {
  "use strict";

  root.PUNTATE_DATA = {
    "title": "Der Schreiner und die Säule",
    "titleEs": "El carpintero y la columna",
    "emoji": "🪚",
    "blurb": "Múnich, 1939. Un hombre se deja encerrar, noche tras noche, en el salón vacío de una cervecería. Nadie sabe quién es ni qué hace junto a esa columna. Una historia real sobre un oficio, una decisión tomada a solas y lo que cuesta.",
    "names": "Georg Georgs Elser München Bürgerbräukeller Königsbronn Adolf Hitler Göring Goebbels Stuttgart Maria Henle Türkenstraße Friedrichshafen Konstanz Schweiz Xaver Rieger Waldemar Zipperer Berlin Sachsenhausen Dachau England Eller Niemöller Nazis SS",
    "src": [
      ["Berliner Verhörprotokoll de Georg Elser, 19 al 23 de noviembre de 1939 (Georg-Elser-Arbeitskreis)", "https://www.georg-elser-arbeitskreis.de/texts/geverhoer5.htm"],
      ["Georg Elser und das Attentat vom 8. November 1939 (Gedenkstätte Deutscher Widerstand)", "https://www.georg-elser.de/verhoere-haft-und-tod/vernehmungen"],
      ["Der Hitler-Gegner Georg Elser: materiales (Landeszentrale für politische Bildung Baden-Württemberg, 2014)", "https://www.lpb-bw.de/fileadmin/lpb_hauptportal/pdf/bausteine_materialien/materialien_elser_2014.pdf"],
      ["Barbara Distel (directora del memorial de Dachau): Der Häftling Georg Elser, 2005", "https://www.georg-elser-arbeitskreis.de/texts/distel.htm"],
      ["Peter Koblank: Die Opfer des Bürgerbräuattentats", "https://www.mythoselser.de/elser-opfer.htm"],
      ["Peter Steinbach y Johannes Tuchel: Georg Elser (Die Zeit, 1999)", "https://www.georg-elser-arbeitskreis.de/texts/zeit1999-4445.htm"],
      ["Waldemar Zipperer gestorben (Badische Zeitung, 14-7-2011)", "https://www.georg-elser-arbeitskreis.de/texts/badischezeitung20110714.htm"],
      ["Ehrungen: los homenajes a Elser desde 1970 (Gedenkstätte Deutscher Widerstand)", "https://www.georg-elser.de/nach-1945/ehrungen"]
    ],
    "episodes": [
      {
        "id": "pu-01",
        "week": 3,
        "level": "A1",
        "emoji": "🔦",
        "title": "Licht im Saal",
        "tema": "historia",
        "grammar": "ein / eine y kein / keine; sein y kommen",
        "text": "München, August 1939. Der Saal im Bürgerbräukeller ist groß. Es ist Nacht. Die Tür ist zu. Hier sind keine Gäste.\n\nUnten sind zwei Hunde, und sie sind laut. Oben, auf der Galerie, ist ein Mann. Er heißt Georg. Er ist klein, und er ist sehr still.\n\nIst er Kellner? Nein. Ist er ein Dieb? Nein, er ist kein Dieb. Hier oben sind ein Stuhl, eine Säule und eine Taschenlampe. Über der Taschenlampe ist ein Taschentuch: Das Licht ist schwach.\n\nDa! Die Tür ist offen. Wer ist das? Das ist ein Mann, auch er mit Taschenlampe. Das Licht ist unten. Jetzt kommt es nach oben.",
        "gloss": {
          "saal": "salón",
          "im": "en el",
          "zu": "cerrada",
          "gäste": "clientes",
          "unten": "abajo",
          "zwei": "dos",
          "hunde": "perros",
          "laut": "ruidosos (ladran)",
          "oben": "arriba",
          "auf": "en (auf der Galerie: en la galería)",
          "über": "sobre, encima de",
          "still": "callado, sin hacer ruido",
          "kellner": "mozo",
          "dieb": "ladrón",
          "säule": "columna",
          "taschenlampe": "linterna",
          "taschentuch": "pañuelo",
          "licht": "luz",
          "schwach": "débil",
          "da": "ahí (acá: ¡de golpe!)",
          "jetzt": "ahora",
          "nach": "hacia (nach oben: para arriba)"
        },
        "questions": [
          [
            "¿Dónde está Georg?",
            ["abajo, con los dos perros", "arriba, en la galería", "abajo, junto a la puerta"],
            "arriba, en la galería"
          ],
          [
            "¿Por qué su linterna da poca luz?",
            ["porque la tapa un pañuelo", "porque la tapa la columna", "porque le queda poca pila"],
            "porque la tapa un pañuelo"
          ],
          [
            "¿Qué pasa al final?",
            ["Georg baja con su linterna", "entran los perros a la galería", "entra otro hombre con linterna"],
            "entra otro hombre con linterna"
          ]
        ],
        "vf": [
          ["Georg ist Kellner.", "falsch", "Ist er Kellner? Nein."],
          ["Der Saal ist groß.", "richtig"],
          ["Georg kommt aus München.", "steht nicht im Text"],
          ["Georg ist nicht groß.", "richtig"],
          ["Oben sind zwei Hunde.", "falsch", "Unten sind zwei Hunde"]
        ],
        "hunt": {
          "label": "Tocá ein, eine y kein, keine (el artículo indeterminado y su negación)",
          "targets": ["ein", "eine", "kein", "keine"]
        },
        "guess": {
          "q": "El otro hombre sube con su linterna. ¿Qué pasa?",
          "options": ["encuentra a Georg y lo echa a la calle", "recorre la galería y no ve a Georg", "reconoce a Georg y no dice nada"],
          "right": 1
        },
        "idea": {
          "who": "E. P. Thompson",
          "title": "La historia desde abajo",
          "text": "Durante mucho tiempo la historia contó sobre todo a reyes, generales y ministros. En los años 60 el historiador inglés E. P. Thompson la miró desde abajo: en su libro sobre la clase obrera inglesa (1963) quiso rescatar del olvido a tejedores y artesanos, gente que también pensaba, elegía y actuaba. Acá el protagonista es un hombre que nadie mira. Fijate cuántas veces, en esta historia, eso cambia todo."
        }
      },
      {
        "id": "pu-02",
        "week": 3,
        "level": "A1",
        "emoji": "🪚",
        "title": "Wer ist Georg?",
        "tema": "historia",
        "grammar": "er / sie / es para personas y cosas; der / die / das",
        "text": "Der Mann mit der Taschenlampe sieht Georg nicht. Die Tür ist wieder zu.\n\nWer ist Georg? Er heißt Georg Elser, und er ist Schreiner. Ein Tisch, ein Stuhl, eine Uhr aus Holz: Das ist Georgs Arbeit, und sie ist sehr gut. Er kommt aus Königsbronn. Das ist keine Stadt, das ist ein Dorf. Es ist klein. Georg ist auch Musiker.\n\nJetzt wohnt er in München. Er ist Erfinder, sagt er. Und in der Nacht ist er hier, im Saal.\n\nDa ist die Säule. Sie ist groß. Und hier spricht jedes Jahr ein Mann, immer im November, immer vor der Säule. Wie heißt er? Er heißt Adolf Hitler.",
        "gloss": {
          "taschenlampe": "linterna",
          "sieht": "ve",
          "wieder": "otra vez",
          "zu": "cerrada",
          "schreiner": "carpintero",
          "uhr": "reloj",
          "holz": "madera",
          "arbeit": "trabajo",
          "dorf": "pueblo",
          "jetzt": "ahora",
          "erfinder": "inventor",
          "sagt": "dice",
          "im": "en el (im November: en noviembre)",
          "saal": "salón",
          "säule": "columna",
          "spricht": "habla, da un discurso",
          "jedes": "cada",
          "jahr": "año",
          "immer": "siempre",
          "vor": "delante de (vor der Säule: delante de la columna)",
          "da": "ahí"
        },
        "questions": [
          [
            "¿De qué trabaja Georg?",
            ["es relojero", "es carpintero", "es sereno"],
            "es carpintero"
          ],
          [
            "¿Qué les dice a los demás en Múnich?",
            ["que es carpintero", "que es músico", "que es inventor"],
            "que es inventor"
          ],
          [
            "¿Por qué importa esa columna?",
            ["porque Hitler habla ahí delante", "porque Georg la hizo de madera", "porque es la más grande del salón"],
            "porque Hitler habla ahí delante"
          ]
        ],
        "vf": [
          ["Königsbronn ist eine Stadt.", "falsch", "Das ist keine Stadt, das ist ein Dorf"],
          ["Georg ist Schreiner und Musiker.", "richtig"],
          ["Die Säule ist schön.", "steht nicht im Text"],
          ["Georg wohnt jetzt in Königsbronn.", "falsch", "Jetzt wohnt er in München"],
          ["Hitler wohnt in München.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los pronombres er, sie, es (también reemplazan cosas: el trabajo, el pueblo, la columna)",
          "targets": ["er", "sie", "es"]
        },
        "prev": "Agosto de 1939: Georg está escondido de noche en un salón vacío de Múnich, y un hombre con linterna sube hacia él.",
        "guess": {
          "q": "¿Por qué un carpintero pasa las noches junto a esa columna?",
          "options": ["prepara, por su cuenta, un atentado contra Hitler", "trabaja para el servicio secreto de otro país", "arregla la columna por encargo del partido"],
          "right": 0
        },
        "idea": {
          "who": "Eric Hobsbawm",
          "title": "La tradición inventada",
          "text": "En 1923 Hitler intentó un golpe de Estado que empezó en este salón y fracasó. Ya en el poder, convirtió esa derrota en una fiesta anual, con discurso en el mismo lugar. En 1983 el historiador Eric Hobsbawm llamó «tradiciones inventadas» a ritos así: bastante nuevos, pero repetidos hasta que parecen venir de lejos y enseñan qué hay que admirar. Acá repetir tiene un riesgo: cualquiera sabe dónde va a estar el jefe, y qué día."
        }
      },
      {
        "id": "pu-03",
        "week": 4,
        "level": "A1",
        "emoji": "🤐",
        "title": "Ein Mann, ein Plan",
        "tema": "filosofía",
        "grammar": "haben y el acusativo masculino (einen, keinen, den, ihn)",
        "text": "1938. Georg arbeitet in einer Fabrik. Die Arbeiter haben Angst: Kommt ein Krieg? Und sie haben wenig Geld.\n\nViele machen den Hitlergruß. Georg macht ihn nicht. Er hat einen Plan: ein Attentat auf Hitler, Göring und Goebbels. Er hat keinen Chef, und kein Freund kennt den Plan. Im November ist er in München. Er findet den Saal, aber er findet keine Polizei.\n\nIst das Attentat eine Sünde? «Im tieferen Sinne, nein», sagt Georg später. Aber 1939 betet er viel.\n\nMünchen, August 1939. Georg hat im Saal ein Versteck. Es ist Morgen, und die Tür ist offen. Da kommt ein Mann. Er braucht eine Schachtel, und er findet Georg.",
        "gloss": {
          "fabrik": "fábrica",
          "arbeiter": "obreros",
          "angst": "miedo",
          "krieg": "guerra",
          "wenig": "poco",
          "geld": "plata",
          "viele": "muchos",
          "hitlergruß": "saludo nazi (con el brazo en alto)",
          "attentat": "atentado",
          "auf": "contra",
          "sünde": "pecado",
          "im": "en el",
          "tieferen": "más profundo",
          "sinne": "sentido",
          "sagt": "dice",
          "später": "más tarde",
          "aber": "pero",
          "betet": "reza",
          "saal": "salón",
          "versteck": "escondite",
          "schachtel": "caja de cartón",
          "da": "entonces"
        },
        "questions": [
          [
            "¿Por qué tienen miedo los obreros en 1938?",
            ["porque la fábrica va a cerrar", "porque puede venir una guerra", "porque los vigila la policía"],
            "porque puede venir una guerra"
          ],
          [
            "¿Quién más conoce el plan?",
            ["solo su jefe de la fábrica", "solo un amigo de Múnich", "nadie, ni siquiera un amigo"],
            "nadie, ni siquiera un amigo"
          ],
          [
            "¿Para qué entra el hombre al escondite?",
            ["para buscar una caja", "para dejar una caja", "para buscar a Georg"],
            "para buscar una caja"
          ]
        ],
        "vf": [
          ["Georg macht den Hitlergruß.", "falsch", "Georg macht ihn nicht"],
          ["Georg hat einen Plan und keinen Chef.", "richtig"],
          ["Die Fabrik ist in München.", "steht nicht im Text"],
          ["Ein Mann findet Georg im Versteck.", "richtig"],
          ["Georgs Freunde haben auch Angst.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá el acusativo masculino (einen, keinen, den, ihn)",
          "targets": ["einen", "keinen", "den", "ihn"]
        },
        "prev": "El hombre de la linterna no lo vio. Georg es carpintero, y delante de esa columna habla Hitler todos los noviembres.",
        "guess": {
          "q": "El hombre encuentra a Georg en el escondite. ¿Qué hace?",
          "options": ["grita y llama enseguida a la policía", "se ríe y le pide que lo ayude con las cajas", "toma su caja y se va sin decir una palabra"],
          "right": 2
        },
        "idea": {
          "who": "Juan de Salisbury y Tomás de Aquino",
          "title": "¿Se puede matar a un tirano?",
          "text": "En 1159 Juan de Salisbury escribió que matar a un tirano no solo está permitido: es justo, porque el tirano ataca la ley. Un siglo después, Tomás de Aquino puso un freno: si cada particular decide por su cuenta, también los malvados van a matar a gobernantes buenos; contra el tirano tiene que actuar una autoridad pública. Georg decide solo, y en su país toda la autoridad es de Hitler. ¿Alcanza con tener razón?"
        }
      },
      {
        "id": "pu-04",
        "week": 4,
        "level": "A1",
        "emoji": "✉️",
        "title": "Der Brief im Garten",
        "tema": "sociología",
        "grammar": "el presente regular: las formas en -t (macht, arbeitet, findet…)",
        "text": "Der Mann holt eine Schachtel. Er sagt kein Wort und geht. Georg hat keine Zeit. Er schreibt einen Brief. Aber der Brief ist nur Theater.\n\nDann kommt der Direktor. Er fragt: Was macht Georg hier? Georg hat einen Furunkel, sagt er, und er schreibt einen Brief. Einen Brief schreibt man im Garten, sagt der Direktor. Georg geht in den Garten und trinkt einen Kaffee.\n\nIn der Nacht arbeitet er an der Säule, auf den Knien. Die Arbeit macht Lärm. Aber die Toilette macht auch Lärm, alle zehn Minuten. Dann arbeitet Georg. Dann wartet er.\n\nEin Abend im Herbst: Im Versteck ist keine Schachtel! Georg findet die Arbeitshose. Aber sie ist schön zusammengelegt. Wer macht das?",
        "gloss": {
          "holt": "agarra, se lleva",
          "schachtel": "caja de cartón",
          "sagt": "dice",
          "wort": "palabra",
          "brief": "carta",
          "furunkel": "forúnculo (un grano infectado)",
          "im": "en el",
          "garten": "jardín",
          "auf": "sobre (auf den Knien: de rodillas)",
          "knien": "rodillas",
          "arbeit": "trabajo",
          "lärm": "ruido",
          "aber": "pero",
          "alle": "cada (alle zehn Minuten: cada diez minutos)",
          "dann": "entonces; después",
          "wartet": "espera",
          "herbst": "otoño",
          "versteck": "escondite",
          "minuten": "minutos",
          "arbeitshose": "pantalón de trabajo",
          "zusammengelegt": "doblado",
          "an": "en, junto a",
          "säule": "columna",
          "nur": "solo, nada más que"
        },
        "questions": [
          [
            "¿Para qué escribe Georg la carta?",
            ["para pedir trabajo", "para disimular", "para despedirse"],
            "para disimular"
          ],
          [
            "¿Cuándo trabaja Georg en la columna?",
            ["cuando ladran los perros", "cuando no está el director", "cuando hace ruido el baño"],
            "cuando hace ruido el baño"
          ],
          [
            "¿Qué encuentra Georg en el escondite vacío?",
            ["su pantalón de trabajo, doblado", "la caja de cartón de siempre", "la carta que escribió el otro día"],
            "su pantalón de trabajo, doblado"
          ]
        ],
        "vf": [
          ["Georg trinkt im Garten einen Kaffee.", "richtig"],
          ["Im Herbst ist im Versteck eine Schachtel.", "falsch", "Im Versteck ist keine Schachtel!"],
          ["Der Direktor wohnt in München.", "steht nicht im Text"],
          ["In der Nacht arbeitet Georg nicht.", "falsch", "In der Nacht arbeitet er an der Säule"],
          ["Der Mann mit der Schachtel fragt viel.", "falsch", "Er sagt kein Wort und geht"]
        ],
        "hunt": {
          "label": "Tocá los verbos regulares en presente con la terminación -t",
          "targets": ["holt", "sagt", "geht", "schreibt", "kommt", "fragt", "macht", "trinkt", "arbeitet", "wartet", "findet"],
          "neutral": ["hat", "ist"]
        },
        "prev": "En 1938 Georg decidió, solo, matar a Hitler. Ahora un empleado lo encuentra en su escondite.",
        "guess": {
          "q": "Alguien vació el escondite y dobló el pantalón. ¿Qué hace Georg?",
          "options": ["deja todo y se escapa de Múnich", "sigue trabajando esa misma noche", "les pregunta a los mozos quién fue"],
          "right": 1
        },
        "idea": {
          "who": "Erving Goffman",
          "title": "El mejor escondite es un papel",
          "text": "En su libro más conocido (1959), el sociólogo Erving Goffman comparó la vida diaria con un teatro: cada uno actúa un papel (cliente, mozo, jefe) y los demás lo aceptan mientras la escena cierre. Un hombre agachado entre cajas es sospechoso; un hombre que escribe una carta es un cliente, a lo sumo un poco raro. Georg cambia de papel en un minuto, y el director solo lo manda al jardín."
        }
      },
      {
        "id": "pu-05",
        "week": 5,
        "level": "A1",
        "emoji": "💶",
        "title": "Dreißig Mark",
        "tema": "filosofía",
        "grammar": "los números, los precios y kosten",
        "text": "Georg fragt nicht. Er arbeitet auch in dieser Nacht. Die Hose ist jetzt in der Säule.\n\nEr arbeitet über dreißig Nächte. Ein Knie ist krank: Zwei oder drei Wochen braucht er einen Arzt. Im August hat er fast vierhundert Mark. Aber das Zimmer in der Türkenstraße kostet siebzehn Mark fünfzig, und Essen und Bier kosten auch.\n\n6. November: Er ist fertig. In der Säule ist eine Bombe mit zwei Uhren.\n\nIn Stuttgart wohnt Georgs Schwester Maria. Georg kommt und sagt: Er muss «über den Zaun». Das ist die Grenze. Warum? «Ich muss», sagt er.\n\nEr hat noch zehn Mark, und er fragt: Hat Maria fünfzehn? Maria gibt dreißig! Georg kauft eine Fahrkarte. In die Schweiz? Nein: nach München.",
        "gloss": {
          "dieser": "esta",
          "hose": "pantalón",
          "jetzt": "ahora",
          "säule": "columna",
          "über": "más de; (über den Zaun) por encima de",
          "fast": "casi",
          "aber": "pero",
          "essen": "la comida",
          "warum": "por qué",
          "knie": "rodilla",
          "krank": "enferma",
          "wochen": "semanas",
          "fertig": "listo: terminó",
          "bombe": "bomba",
          "uhren": "relojes",
          "sagt": "dice",
          "muss": "tiene que; (ich muss) tengo que",
          "zaun": "cerco, alambrado",
          "grenze": "frontera",
          "noch": "todavía (le quedan)",
          "gibt": "da",
          "fahrkarte": "pasaje",
          "nach": "a, hacia"
        },
        "questions": [
          [
            "¿Qué le explica Georg a su hermana?",
            ["que hay una bomba en un salón", "que tiene que cruzar la frontera", "que necesita plata para el médico"],
            "que tiene que cruzar la frontera"
          ],
          [
            "¿Cuánta plata le da Maria?",
            ["el doble de lo que él pide", "justo lo que él pide", "la mitad de lo que él pide"],
            "el doble de lo que él pide"
          ],
          [
            "¿Adónde va Georg después de Stuttgart?",
            ["directo a Suiza", "de vuelta a Königsbronn", "de vuelta a Múnich"],
            "de vuelta a Múnich"
          ]
        ],
        "vf": [
          ["Das Zimmer kostet sechzig Mark.", "falsch", "kostet siebzehn Mark fünfzig"],
          ["Georg braucht einen Arzt.", "richtig"],
          ["Maria hat zwei Kinder.", "steht nicht im Text"],
          ["Georgs Arbeit ist im November fertig.", "richtig"],
          ["Maria wohnt nicht in München.", "richtig"]
        ],
        "hunt": {
          "label": "Tocá los números escritos con letras",
          "targets": ["dreißig", "vierhundert", "siebzehn", "fünfzig", "zwei", "drei", "zehn", "fünfzehn"]
        },
        "prev": "Alguien vació el escondite y le dobló el pantalón. En la columna, a Georg todavía le falta trabajo.",
        "guess": {
          "q": "Georg vuelve al salón a revisar su reloj. ¿Cómo lo encuentra?",
          "options": ["anda bien, a la hora justa", "está parado desde ayer", "atrasa casi diez minutos"],
          "right": 0
        },
        "idea": {
          "who": "Immanuel Kant",
          "title": "Dos deberes que chocan",
          "text": "Kant, el filósofo del deber, pedía actuar solo según reglas que uno querría para todos. Su prueba incomoda a Georg: ¿querrías que cualquiera ponga una bomba si está seguro de tener razón? Kant rechazó incluso el derecho a matar a un gobernante tirano (1797): pensaba que, sin una autoridad común, no hay ley que proteja a nadie. ¿Y cuando es el Estado el que destruye la ley? Eso se discute todavía hoy."
        }
      },
      {
        "id": "pu-06",
        "week": 5,
        "level": "A1",
        "emoji": "🚢",
        "title": "Der Garten an der Grenze",
        "tema": "historia",
        "grammar": "los números, los precios y la hora con 24 horas",
        "text": "7. November, zweiundzwanzig Uhr. Georg hat ein Ohr an der Säule: Tick, tack. Die Uhren gehen richtig.\n\n8. November. Georg trinkt zwei Kaffee und kauft eine Fahrkarte: elf Mark. In Friedrichshafen hat er Zeit und geht zum Friseur. Dann kommt das Schiff.\n\nIn München hören über tausend Menschen Hitler. In Konstanz geht Georg durch einen Garten. Er kennt die Stadt gut. In der Tasche hat er eine Zange und eine Postkarte: Das ist der Bürgerbräukeller in München!\n\nEs ist zwanzig Uhr fünfundvierzig. Das Tor ist offen. Da ist die Schweiz! Ein Mann ruft.",
        "gloss": {
          "uhr": "hora (zwanzig Uhr: las 20)",
          "ohr": "oreja",
          "an": "contra, pegada a",
          "säule": "columna",
          "uhren": "relojes",
          "fahrkarte": "pasaje",
          "zum": "a lo de, al",
          "friseur": "peluquero",
          "dann": "después",
          "schiff": "barco",
          "hören": "escuchan",
          "menschen": "personas",
          "durch": "por, a través de",
          "garten": "jardín",
          "zange": "tenaza (para cortar alambre)",
          "postkarte": "postal",
          "tor": "portón",
          "da": "ahí",
          "ruft": "llama, grita",
          "tick": "tic",
          "richtig": "bien, a la hora justa",
          "über": "más de"
        },
        "questions": [
          [
            "¿Para qué vuelve Georg al salón?",
            ["para escuchar el discurso", "para escuchar los relojes", "para cambiar los relojes"],
            "para escuchar los relojes"
          ],
          [
            "¿Qué hace en Friedrichshafen mientras espera el barco?",
            ["compra el pasaje", "toma dos cafés", "va al peluquero"],
            "va al peluquero"
          ],
          [
            "¿Qué cosa peligrosa para él lleva en el bolsillo?",
            ["una postal del Bürgerbräukeller", "una foto de los dos relojes", "un plano del salón de la cervecería"],
            "una postal del Bürgerbräukeller"
          ]
        ],
        "vf": [
          ["Die Fahrkarte kostet elf Mark.", "richtig"],
          ["Georg kennt Konstanz nicht.", "falsch", "Er kennt die Stadt gut"],
          ["Das Schiff ist teuer.", "steht nicht im Text"],
          ["Zwei Kaffee kosten eine Mark.", "steht nicht im Text"],
          ["Der Friseur ist auch Musiker.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los números escritos con letras",
          "targets": ["zweiundzwanzig", "zwei", "elf", "tausend", "zwanzig", "fünfundvierzig"]
        },
        "prev": "El 6 de noviembre la bomba quedó lista. Georg se despidió de su hermana, pero volvió a Múnich a controlar el reloj.",
        "guess": {
          "q": "Un hombre llama a Georg en el jardín. ¿Quién es?",
          "options": ["un guardia suizo", "un viejo amigo de Konstanz", "un aduanero alemán"],
          "right": 2
        },
        "idea": {
          "who": "Max Weber",
          "title": "La frontera y el empleado",
          "text": "Para Max Weber, el Estado moderno funciona gracias a empleados que aplican reglas escritas sin mirar a quién. Esa frialdad protege, porque nadie depende del capricho de un señor. Pero Weber vio también la otra cara: la máquina sigue andando igual para cualquiera que se adueñe de ella. En una frontera se ve claro: un portón abierto, una línea en un jardín y un empleado de turno deciden quién se salva."
        }
      },
      {
        "id": "pu-07",
        "week": 6,
        "level": "A1",
        "emoji": "🚂",
        "title": "Der Zug um halb zehn",
        "tema": "filosofía",
        "grammar": "los verbos con cambio vocálico (spricht, fährt, nimmt…) y la hora con um, halb y nach",
        "text": "Der Mann heißt Xaver Rieger und ist vom deutschen Zoll. Sein Kollege heißt Waldemar Zipperer. Rieger nimmt alles aus Georgs Taschen.\n\nMünchen, um acht Uhr. Hitler spricht. Heute spricht er nicht lange: Er fährt in der Nacht nach Berlin. Das Wetter ist schlecht. Er nimmt kein Flugzeug, er nimmt den Zug um halb zehn. Um sieben nach neun verlässt er den Saal.\n\nMaria Henle ist Kellnerin. Sie hat einen Mann und zwei Kinder. Hitler spricht, und niemand bringt Bier. Jetzt ist er weg, und die Frauen arbeiten wieder. Über hundert Menschen sind noch da.\n\nIn der Säule gehen die Uhren. Es ist zwanzig nach neun.",
        "gloss": {
          "vom": "de la, del",
          "zoll": "aduana",
          "sein": "su",
          "kollege": "compañero",
          "alles": "todo",
          "wetter": "tiempo (el clima)",
          "schlecht": "malo",
          "flugzeug": "avión",
          "zug": "tren",
          "verlässt": "deja, se va de",
          "saal": "salón",
          "kellnerin": "moza",
          "deutschen": "alemana (vom deutschen Zoll: de la aduana alemana)",
          "bringt": "trae, sirve",
          "niemand": "nadie",
          "jetzt": "ahora",
          "weg": "se fue (weg: lejos, afuera)",
          "wieder": "otra vez",
          "über": "más de",
          "menschen": "personas",
          "da": "ahí (noch da: todavía ahí)",
          "säule": "columna"
        },
        "questions": [
          [
            "¿Por qué se va Hitler tan temprano?",
            ["para tomar el avión a Berlín", "para tomar el tren a Berlín", "para dar otro discurso esa noche"],
            "para tomar el tren a Berlín"
          ],
          [
            "¿Por qué no viaja en avión?",
            ["por lo caro que es", "por miedo a una bomba", "por el mal tiempo"],
            "por el mal tiempo"
          ],
          [
            "¿Cuándo vuelven a trabajar las mozas?",
            ["cuando termina el discurso", "cuando empieza el discurso", "a la mañana siguiente"],
            "cuando termina el discurso"
          ]
        ],
        "vf": [
          ["Hitler fährt mit dem Zug nach Berlin.", "richtig"],
          ["Um zwanzig nach neun ist der Saal leer.", "falsch", "Über hundert Menschen sind noch da"],
          ["Maria Henle kommt aus München.", "steht nicht im Text"],
          ["Um zwanzig nach neun ist Hitler nicht im Saal.", "richtig"],
          ["Die Frauen bringen Bier, und Hitler spricht.", "falsch", "Hitler spricht, und niemand bringt Bier"]
        ],
        "hunt": {
          "label": "Tocá los verbos que cambian la vocal con er (spricht, fährt, nimmt, verlässt)",
          "targets": ["spricht", "fährt", "nimmt", "verlässt"]
        },
        "prev": "Georg está a unos metros de Suiza, con una postal del Bürgerbräukeller en el bolsillo, cuando un hombre lo llama.",
        "guess": {
          "q": "Son las nueve y veinte en Múnich. ¿Qué pasa en el salón?",
          "options": ["los relojes de la columna se paran un minuto antes", "la bomba explota con más de cien personas adentro", "una moza oye el tictac y todos llegan a salir"],
          "right": 1
        },
        "idea": {
          "who": "Blaise Pascal",
          "title": "La nariz de Cleopatra",
          "text": "En el siglo XVII Pascal anotó que, si la nariz de Cleopatra hubiera sido más corta, habría cambiado toda la faz de la Tierra. Hablaba del amor y de la vanidad humana: causas mínimas, efectos enormes. Acá son trece minutos y un poco de mal tiempo. ¿Qué habría pasado con el cielo despejado? No se puede saber, pero la pregunta ayuda a ver que nada de esto era inevitable."
        }
      },
      {
        "id": "pu-08",
        "week": 6,
        "level": "A1",
        "emoji": "🕳️",
        "title": "Die Postkarte",
        "tema": "filosofía",
        "grammar": "los verbos con cambio vocálico (stirbt, liest, schlägt…) y las fechas",
        "text": "Die Bombe explodiert. Sieben Menschen sterben. Später stirbt noch ein Mann. Auch Maria Henle ist tot. Hitler lebt.\n\nIn Konstanz liest die Polizei die Nachricht aus München. Dann sieht sie auch Georgs Postkarte: der Bürgerbräukeller! Georg fährt nach München, aber mit der Polizei.\n\nMan schlägt ihn. Er spricht nicht über die Bombe. Dann sieht ein Kommissar Georgs Knie: Es ist noch krank. In der Nacht auf den 14. November spricht Georg. Ja, er ist der Mann. Er hat keinen Chef und keinen Helfer.\n\nBerlin, am 23. November. Drei Kommissare fragen und schreiben. Dann kommt diese Frage: Acht Menschen sind tot. Ist Ihnen das gleichgültig?",
        "gloss": {
          "explodiert": "explota",
          "menschen": "personas",
          "sterben": "mueren",
          "später": "más tarde (unos días después)",
          "stirbt": "muere",
          "tot": "muerta (tot sind: están muertos)",
          "lebt": "vive",
          "nachricht": "noticia",
          "dann": "después",
          "postkarte": "postal",
          "aber": "pero",
          "polizei": "policía",
          "schlägt": "pega (man schlägt ihn: le pegan)",
          "über": "sobre",
          "sieht": "ve",
          "kommissar": "comisario",
          "knie": "rodilla",
          "krank": "enferma",
          "helfer": "ayudante",
          "diese": "esta",
          "ihnen": "a usted (ist Ihnen das…?: ¿a usted eso le es…?)",
          "gleichgültig": "indiferente"
        },
        "questions": [
          [
            "¿Qué hace sospechoso a Georg en Konstanz?",
            ["la rodilla enferma", "la postal del salón", "el pasaje de barco"],
            "la postal del salón"
          ],
          [
            "¿Qué lo delata en Múnich?",
            ["la postal del salón", "la carta a su hermana", "la rodilla enferma"],
            "la rodilla enferma"
          ],
          [
            "¿Con quién hizo el atentado, según él?",
            ["con nadie: solo", "con dos amigos", "con los ingleses"],
            "con nadie: solo"
          ]
        ],
        "vf": [
          ["Maria Henle lebt.", "falsch", "Auch Maria Henle ist tot"],
          ["In Berlin fragen drei Kommissare.", "richtig"],
          ["Die Postkarte ist neu.", "steht nicht im Text"],
          ["Georg spricht am 8. November über die Bombe.", "falsch", "In der Nacht auf den 14. November spricht Georg"],
          ["Der Kommissar kommt aus Berlin.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los verbos que cambian la vocal con él, ella o man (stirbt, liest, sieht, fährt, schlägt, spricht)",
          "targets": ["stirbt", "liest", "sieht", "fährt", "schlägt", "spricht"]
        },
        "prev": "Hitler dejó el salón a las 21:07 para tomar un tren. A las 21:20 las mozas ya trabajaban otra vez.",
        "guess": {
          "q": "Le preguntan si los ocho muertos le dan igual. ¿Qué contesta Georg?",
          "options": ["que no, que no le da igual", "que todos eran enemigos", "que no piensa contestar"],
          "right": 0
        },
        "idea": {
          "who": "Albert Camus",
          "title": "Los justos",
          "text": "En 1905 un revolucionario ruso, Kaliáyev, debía tirar una bomba contra el carruaje del gran duque Serguéi. Vio adentro a la mujer del duque y a dos chicos, y no la tiró. Dos días después lo mató, y también murió su cochero. Camus hizo con eso la obra «Los justos» (1949): ¿hay un límite aun para la causa más justa? Georg no estaba ahí para ver quién quedaba en el salón."
        }
      },
      {
        "id": "pu-09",
        "week": 7,
        "level": "A1",
        "emoji": "🪕",
        "title": "Eine Zither in der Zelle",
        "tema": "política",
        "grammar": "los verbos modales (können, müssen, wollen, dürfen, sollen) con el infinitivo al final",
        "text": "«Nein, das ist mir nicht gleichgültig», sagt Georg. Das Ziel ist Hitler, und Georg will noch mehr Tote verhindern.\n\nEin Schreiner, allein? Die Nazis können es nicht glauben. Georg muss die Bombe noch einmal bauen, und er kann es. Aber die Zeitungen sagen: Der Plan kommt aus England.\n\nGeorg soll leben: Nach dem Krieg wollen die Nazis einen Prozess machen. Jetzt ist er im KZ, in Sachsenhausen und dann in Dachau. In der Zelle darf er mit Holz arbeiten und Zither spielen. Aber er darf nicht mit Gefangenen sprechen.\n\nAm 9. April 1945 kommt ein Brief aus Berlin: «Eller» soll sterben, und fast niemand darf es wissen. Eller, das ist Georg. Am Abend isst er in der Zelle. Da kommt ein SS-Mann.",
        "gloss": {
          "mir": "a mí",
          "gleichgültig": "indiferente",
          "ziel": "blanco, objetivo",
          "leben": "vivir (seguir vivo)",
          "holz": "madera",
          "tote": "muertos",
          "verhindern": "evitar",
          "schreiner": "carpintero",
          "allein": "solo",
          "glauben": "creer",
          "bombe": "bomba",
          "einmal": "una vez (noch einmal: otra vez)",
          "bauen": "construir",
          "zeitungen": "diarios",
          "krieg": "guerra",
          "prozess": "juicio",
          "kz": "campo de concentración (Konzentrationslager)",
          "zelle": "celda",
          "zither": "cítara",
          "gefangenen": "(otros) presos",
          "brief": "carta",
          "sterben": "morir",
          "niemand": "nadie",
          "fast": "casi"
        },
        "questions": [
          [
            "¿Cómo demuestra Georg que la bomba es suya?",
            ["dibuja la columna", "la construye otra vez", "muestra los relojes"],
            "la construye otra vez"
          ],
          [
            "¿Qué dicen los diarios nazis?",
            ["que el plan era solo de Georg", "que la bomba la pusieron dos suizos", "que la culpa es de Inglaterra"],
            "que la culpa es de Inglaterra"
          ],
          [
            "¿Qué tiene prohibido Georg en el campo?",
            ["tocar música en la celda", "hablar con otros presos", "trabajar con madera"],
            "hablar con otros presos"
          ]
        ],
        "vf": [
          ["Georg darf in der Zelle Zither spielen.", "richtig"],
          ["Georg kann die Bombe nicht noch einmal bauen.", "falsch", "Georg muss die Bombe noch einmal bauen, und er kann es"],
          ["Georg will in der Zelle ein Buch lesen.", "steht nicht im Text"],
          ["Die Nazis glauben: Ein Schreiner kann das nicht allein machen.", "richtig"],
          ["Die Zither kommt aus Königsbronn.", "steht nicht im Text"]
        ],
        "hunt": {
          "label": "Tocá los verbos modales (will, wollen, können, muss, kann, soll, darf)",
          "targets": ["will", "wollen", "können", "muss", "kann", "soll", "darf"]
        },
        "prev": "La bomba mató a ocho personas, no a Hitler. La rodilla enferma delató a Georg, y en Berlín le preguntan por los muertos.",
        "guess": {
          "q": "Casi un año después, la madre todavía busca noticias. ¿Qué lee sobre su hijo en el diario?",
          "options": ["que es un héroe de la resistencia", "que es un hombre de la SS", "que es un espía de los ingleses"],
          "right": 1
        },
        "idea": {
          "who": "Hannah Arendt",
          "title": "El mal con membrete",
          "text": "La orden pide «liquidar» a «Eller» sin llamar la atención, y ya trae escrito el informe: murió en un bombardeo. Hannah Arendt, que siguió el juicio a Eichmann, habló de la «banalidad del mal» (1963): crímenes enormes hechos como un trámite, por gente que cumple y no piensa en lo que hace. Y agregó que obedecen los chicos; un adulto que «obedece» en política, en realidad, apoya."
        }
      },
      {
        "id": "pu-10",
        "week": 7,
        "level": "A1",
        "emoji": "🕯️",
        "title": "Eine Minute Licht",
        "tema": "sociología",
        "grammar": "los modales, wissen y las oraciones con und, aber, oder",
        "text": "Die SS erschießt Georg noch am Abend. Zwanzig Tage später ist Dachau frei.\n\n1946 will die Mutter wissen: Lebt Georg noch? Aber in der Zeitung muss sie lesen: Er ist ein SS-Mann. Das sagt Pastor Niemöller. Er kennt nur Gerüchte aus dem KZ. Die Mutter schreibt: Ein Toter kann nicht antworten.\n\nErst 1970 kann man Georgs Protokoll lesen. Er ist kein SS-Mann, und der Plan ist sein Plan. 1979 bekommt Zipperer, der Mann vom Zoll, einen Orden für seine Firma. Georg hat kein Grab.\n\nHeute kann man an der Türkenstraße, Georgs Straße, ein Licht sehen, jeden Abend um 21.20 Uhr, eine Minute lang.\n\nIst Georg ein Held? Und wer darf das sagen: die Mutter, die Kinder von Maria Henle oder wir?",
        "gloss": {
          "erschießt": "fusila, mata de un tiro",
          "später": "después",
          "frei": "libre",
          "lebt": "vive",
          "zeitung": "diario",
          "gerüchte": "rumores",
          "kz": "campo de concentración",
          "toter": "muerto",
          "antworten": "responder",
          "erst": "recién",
          "protokoll": "acta (del interrogatorio)",
          "an": "en, junto a",
          "bekommt": "recibe",
          "vom": "de la, del",
          "zoll": "aduana",
          "orden": "condecoración",
          "für": "por",
          "grab": "tumba",
          "sein": "su",
          "licht": "luz",
          "jeden": "cada",
          "held": "héroe",
          "firma": "empresa"
        },
        "questions": [
          [
            "¿Qué quiere saber la madre en 1946?",
            ["quién mató a su hijo", "si su hijo todavía vive", "dónde enterraron al hijo"],
            "si su hijo todavía vive"
          ],
          [
            "¿En qué se basa Niemöller?",
            ["en el acta de Georg", "en una carta de la madre", "en rumores del campo"],
            "en rumores del campo"
          ],
          [
            "¿Qué pasa cada noche a las 21:20 junto a la Türkenstraße?",
            ["se prende una luz", "suena una cítara", "se lee su nombre"],
            "se prende una luz"
          ]
        ],
        "vf": [
          ["1979 bekommt Zipperer einen Orden für seine Firma.", "richtig"],
          ["Man kann das Licht an der Türkenstraße am Morgen sehen.", "falsch", "jeden Abend um 21.20 Uhr"],
          ["Georgs Mutter will nach München fahren.", "steht nicht im Text"],
          ["1946 kann man Georgs Protokoll lesen.", "falsch", "Erst 1970 kann man Georgs Protokoll lesen"],
          ["Georgs Grab ist in Dachau.", "falsch", "Georg hat kein Grab"]
        ],
        "hunt": {
          "label": "Tocá los modales y las formas de wissen y kennen",
          "targets": ["will", "wissen", "muss", "kennt", "kann", "darf"]
        },
        "prev": "Los jefes nazis no creían que un carpintero hubiera actuado solo. El 9 de abril de 1945 llega la orden, y un SS entra en su celda.",
        "idea": {
          "who": "Maurice Halbwachs",
          "title": "Quién decide a quién recordamos",
          "text": "El sociólogo Maurice Halbwachs explicó que nunca recordamos del todo solos: cada grupo reconstruye el pasado desde lo que hoy le importa. Murió en el campo de Buchenwald en marzo de 1945, unas semanas antes que Georg. Un carpintero que vio y decidió solo quizás incomodaba a los que no habían hecho nada; un falso agente tranquilizaba. ¿Se puede honrar a Georg y también a Maria Henle, sin tapar a ninguno de los dos?"
        }
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
