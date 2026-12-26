/*
 * Lesen: las lecturas de cada semana del alemán (historia, filosofía,
 * política y vida), con glosas, preguntas de comprensión, richtig / falsch /
 * steht nicht im Text y la caza de formas.
 *
 * ARCHIVO GENERADO por tools/de/build_lecturas.py desde
 * tools/de/lecturas_t*.py y el «lecturas» de cada semana
 * (tools/de/semanas/sNN.py): no se edita a mano.  La forma es la de
 * docs/lang/pt/letture_settimana.js; la lógica está en docs/js/letture.js.
 */
(function (root) {
  "use strict";

  var TESTI = [
    {
      "id": "w-02",
      "week": 2,
      "n": 1,
      "level": "A1",
      "emoji": "🗽",
      "title": "Wer ist Hannah Arendt?",
      "tema": "filosofía",
      "grammar": "sein, kommen, wohnen y las preguntas con W (wer, wo, woher)",
      "text": "Wer ist das? Das ist Hannah Arendt. Sie ist Philosophin. Woher kommt sie? Sie kommt aus Hannover. Als Kind wohnt sie in Königsberg: das ist die Stadt von Kant.\n\n1933 ist Hitler Kanzler. Hannah Arendt ist Jüdin, und Deutschland ist gefährlich. Wo wohnt sie jetzt? In Paris. Und 1941? In New York. Dort ist sie Professorin.\n\n1961 ist sie in Jerusalem, beim Prozess gegen Adolf Eichmann. Wer ist Eichmann? Ein Nazi, ein Organisator vom Holocaust. Ist er ein Monster? Nein: er ist normal, ein Bürokrat. Das ist die «Banalität des Bösen».",
      "gloss": {
        "philosophin": "filósofa",
        "als": "como (als Kind: de chica)",
        "kanzler": "canciller",
        "jüdin": "judía",
        "gefährlich": "peligroso",
        "jetzt": "ahora",
        "dort": "allá",
        "professorin": "profesora",
        "beim": "en el",
        "gegen": "contra",
        "organisator": "organizador",
        "vom": "del",
        "bürokrat": "burócrata",
        "banalität": "banalidad",
        "des": "del",
        "bösen": "mal"
      },
      "questions": [
        [
          "¿Dónde vive Hannah Arendt de chica?",
          [
            "en Königsberg",
            "en Hannover",
            "en Jerusalén"
          ],
          "en Königsberg"
        ],
        [
          "¿Dónde vive cuando Hitler ya es canciller?",
          [
            "en Hannover",
            "en París",
            "en Nueva York"
          ],
          "en París"
        ],
        [
          "¿Qué hace en Nueva York?",
          [
            "trabaja de profesora",
            "sigue el juicio a Eichmann",
            "estudia en la universidad"
          ],
          "trabaja de profesora"
        ]
      ],
      "vf": [
        [
          "Hannah Arendt kommt aus Berlin.",
          "falsch",
          "Sie kommt aus Hannover"
        ],
        [
          "1941 wohnt Hannah Arendt in New York.",
          "richtig"
        ],
        [
          "Eichmann ist ein Monster.",
          "falsch",
          "Nein: er ist normal, ein Bürokrat"
        ],
        [
          "In Paris ist Hannah Arendt Professorin.",
          "steht nicht im Text"
        ],
        [
          "Eichmann kommt aus Berlin.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que preguntan y las formas de sein",
        "targets": [
          "wer",
          "woher",
          "wo",
          "ist"
        ]
      }
    },
    {
      "id": "w-02b",
      "week": 2,
      "n": 2,
      "level": "A1",
      "emoji": "🔔",
      "title": "Zwanzig Klingeln",
      "tema": "vida",
      "grammar": "sein, heißen, wohnen y kommen; du y Sie; las preguntas con W",
      "text": "Marta kommt aus Rosario, aber heute ist sie in Berlin. Paul wohnt hier, in der Kantstraße 12. Aber wo? Hier sind zwanzig Klingeln und keine Nummern. Nur Namen: «Weber», «Yilmaz», «Schmidt», «Nowak» …\n\nPaul ist ein Vorname. Marta schreibt: «Hallo, Paul! Ich bin hier. Wie heißt du?»\n\nPaul schreibt: «Ich heiße Paul!»\n\nMarta schreibt: «Ja, ja! Und der Nachname?»\n\n«Ach so! Nowak.»\n\nEine Frau ist auch da. «Guten Tag! Wer sind Sie?»\n\n«Guten Tag! Ich bin Marta. Ich komme aus Argentinien. Und Sie? Wohnen Sie hier?»\n\n«Ja. Ich bin Frau Schmidt. Willkommen in Berlin!»",
      "gloss": {
        "klingeln": "timbres",
        "keine": "ningún (keine Nummern: ningún número)",
        "nummern": "números",
        "nur": "solo",
        "namen": "nombres",
        "vorname": "nombre de pila",
        "nachname": "apellido",
        "schreibt": "escribe",
        "ach": "(ach so!: ¡ah, claro!)",
        "da": "ahí",
        "willkommen": "bienvenida",
        "der": "(in der: en la)",
        "aber": "pero",
        "heute": "hoy",
        "auch": "también",
        "eine": "una",
        "ein": "un"
      },
      "questions": [
        [
          "¿Por qué Marta no sabe qué timbre tocar?",
          [
            "porque los timbres solo tienen números",
            "porque los timbres solo tienen apellidos",
            "porque los timbres no tienen nada escrito"
          ],
          "porque los timbres solo tienen apellidos"
        ],
        [
          "¿Cómo se llama Paul de apellido?",
          [
            "Weber",
            "Schmidt",
            "Nowak"
          ],
          "Nowak"
        ],
        [
          "¿Quién es la señora de la puerta?",
          [
            "alguien que vive en la casa",
            "la mamá de Paul",
            "una amiga de Marta"
          ],
          "alguien que vive en la casa"
        ]
      ],
      "vf": [
        [
          "Marta kommt aus Berlin.",
          "falsch",
          "Marta kommt aus Rosario"
        ],
        [
          "Frau Schmidt wohnt in der Kantstraße.",
          "richtig"
        ],
        [
          "Paul ist Student.",
          "steht nicht im Text"
        ],
        [
          "Paul heißt Paul Nowak.",
          "richtig"
        ],
        [
          "Frau Schmidt kommt aus Köln.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las formas de sein (ser y estar)",
        "targets": [
          "ist",
          "sind",
          "bin"
        ]
      }
    },
    {
      "id": "w-03",
      "week": 3,
      "n": 3,
      "level": "A1",
      "emoji": "📜",
      "title": "Ein Mann und ein Buch",
      "tema": "historia",
      "grammar": "der / die / das, ein / eine y kein / keine",
      "text": "Das ist Martin Luther. Er kommt aus Deutschland und wohnt in Wittenberg. Wittenberg ist keine große Stadt. Luther ist Lehrer und Mönch. Das Haus ist alt, das Zimmer ist klein. Hier sind ein Tisch, ein Stuhl und eine Lampe.\n\nDie Bibel ist ein Buch. Aber sie ist auf Latein, und Latein ist schwer. Ein Kind, eine Frau, ein Mann aus Wittenberg: sie lesen kein Latein. Luther sagt: «Das ist nicht gut. Das Buch ist für alle.»\n\nLuther übersetzt die Bibel. Jetzt ist sie auf Deutsch, und das Deutsch ist nicht schwer. Das Buch ist sehr bekannt, und Luther auch.",
      "gloss": {
        "große": "grande",
        "mönch": "monje",
        "alt": "viejo",
        "klein": "chico",
        "bibel": "Biblia",
        "aber": "pero",
        "auf": "en (un idioma)",
        "schwer": "difícil",
        "lesen": "leen",
        "sagt": "dice",
        "für": "para",
        "alle": "todos",
        "übersetzt": "traduce",
        "jetzt": "ahora",
        "bekannt": "conocido",
        "nicht": "no"
      },
      "questions": [
        [
          "¿Qué es Wittenberg?",
          [
            "la ciudad de donde viene Lutero",
            "la ciudad donde vive Lutero",
            "una ciudad grande de Alemania"
          ],
          "la ciudad donde vive Lutero"
        ],
        [
          "¿Qué muebles hay en el cuarto de Lutero?",
          [
            "una mesa, una silla y una lámpara",
            "una cama, una silla y una lámpara",
            "una mesa, una cama y una lámpara"
          ],
          "una mesa, una silla y una lámpara"
        ],
        [
          "¿Cómo es el alemán de su Biblia?",
          [
            "difícil de leer",
            "fácil de leer",
            "parecido al latín"
          ],
          "fácil de leer"
        ]
      ],
      "vf": [
        [
          "Wittenberg ist eine große Stadt.",
          "falsch",
          "Wittenberg ist keine große Stadt"
        ],
        [
          "Luther ist Lehrer.",
          "richtig"
        ],
        [
          "Das Zimmer ist groß.",
          "falsch",
          "das Zimmer ist klein"
        ],
        [
          "Das Haus von Luther ist nicht neu.",
          "richtig"
        ],
        [
          "Luther ist alt.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los «un, una» y sus negaciones, los «ningún, ninguna»",
        "targets": [
          "ein",
          "eine",
          "kein",
          "keine"
        ]
      }
    },
    {
      "id": "w-03b",
      "week": 3,
      "n": 4,
      "level": "A1",
      "emoji": "🏷️",
      "title": "Überall Zettel",
      "tema": "vida",
      "grammar": "der / die / das, ein / eine, kein / keine y el plural",
      "text": "Pablo ist Student. Hier ist ein Tisch, und hier ist ein Zettel: «der Tisch». Die Lampe? «die Lampe». Das Buch? «das Buch». Überall sind Zettel. Auch die Stühle, die Bücher und die Tür haben Zettel.\n\nHeute ist Anna da. Sie ist eine Freundin und kommt aus Köln.\n\n«Was ist das?», fragt Anna.\n\n«Das ist eine Tür.»\n\n«Ja, aber der Zettel ist falsch! Das ist kein ‹der›. Das ist ‹die Tür›.»\n\n«Oh!»\n\nMozart ist auch da. Mozart ist kein Mann und kein Kind. Mozart ist eine Katze. Und das hier? Ein Zettel! «die Katze».\n\n«Der Zettel ist richtig!», sagt Anna.",
      "gloss": {
        "überall": "por todos lados",
        "zettel": "papelito, papelitos",
        "falsch": "mal, equivocado",
        "richtig": "bien, correcto",
        "fragt": "pregunta",
        "sagt": "dice",
        "katze": "gata",
        "da": "acá, presente",
        "haben": "tienen",
        "aber": "pero",
        "heute": "hoy",
        "oh": "oh"
      },
      "questions": [
        [
          "¿Para qué son los papelitos?",
          [
            "para encontrar las cosas que se pierden",
            "para saber de quién es cada cosa",
            "para aprender el artículo de cada cosa"
          ],
          "para aprender el artículo de cada cosa"
        ],
        [
          "¿Qué papelito está mal?",
          [
            "el de la puerta",
            "el de la mesa",
            "el de la gata"
          ],
          "el de la puerta"
        ],
        [
          "¿Quién es Mozart?",
          [
            "el vecino",
            "la gata",
            "un nene"
          ],
          "la gata"
        ]
      ],
      "vf": [
        [
          "Der Zettel für die Tür ist falsch.",
          "richtig"
        ],
        [
          "Anna kommt aus Berlin.",
          "falsch",
          "Sie ist eine Freundin und kommt aus Köln."
        ],
        [
          "Die Lampe ist neu.",
          "steht nicht im Text"
        ],
        [
          "Mozart ist ein Kind.",
          "falsch",
          "Mozart ist kein Mann und kein Kind."
        ],
        [
          "Die Katze ist fünf Jahre alt.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las formas de «un» y «ningún» (ein, eine, kein)",
        "targets": [
          "ein",
          "eine",
          "kein"
        ]
      }
    },
    {
      "id": "w-04",
      "week": 4,
      "n": 5,
      "level": "A1",
      "emoji": "📚",
      "title": "Zwei Brüder und ein Wörterbuch",
      "tema": "historia",
      "grammar": "el presente regular, haben y el acusativo (einen, den)",
      "text": "Jacob und Wilhelm Grimm sind Brüder. Sie kommen aus Hanau und haben viele Geschwister. 1796 ist der Vater tot, und die Familie hat wenig Geld. Die Brüder lernen und arbeiten viel.\n\nSie haben einen Plan: sie sammeln Märchen. Freunde erzählen, und die Brüder notieren. Eine Frau, Dortchen Wild, kennt viele Märchen; 1825 heiratet Wilhelm sie. 1812 machen die Brüder ein Buch: «Kinder- und Hausmärchen». Heute kennt die Welt «Hänsel und Gretel» und «Rotkäppchen».\n\n1838 beginnen sie ein Wörterbuch. Sie brauchen viel Zeit. Wilhelm macht den Buchstaben D, Jacob macht A, B, C und E. 1863 stirbt Jacob beim Wort «Frucht». Das Wörterbuch ist erst 1961 fertig.",
      "gloss": {
        "tot": "muerto",
        "familie": "familia",
        "wenig": "poco",
        "geld": "plata",
        "sammeln": "juntan, coleccionan",
        "märchen": "cuentos (de hadas)",
        "erzählen": "cuentan",
        "notieren": "anotan",
        "hausmärchen": "cuentos del hogar",
        "welt": "mundo",
        "beginnen": "empiezan",
        "wörterbuch": "diccionario",
        "stirbt": "muere",
        "beim": "en la",
        "wort": "palabra",
        "frucht": "fruta",
        "erst": "recién",
        "fertig": "terminado"
      },
      "questions": [
        [
          "¿Qué pasa en la familia Grimm en 1796?",
          [
            "muere el padre",
            "muere Jacob",
            "se casa Wilhelm"
          ],
          "muere el padre"
        ],
        [
          "¿Qué hacen los hermanos con los cuentos?",
          [
            "los cuentan y otros los anotan",
            "los anotan cuando otros los cuentan",
            "los inventan y después los anotan"
          ],
          "los anotan cuando otros los cuentan"
        ],
        [
          "¿Quién les cuenta muchos cuentos?",
          [
            "la futura mujer de Jacob",
            "una hermana de los Grimm",
            "la futura mujer de Wilhelm"
          ],
          "la futura mujer de Wilhelm"
        ]
      ],
      "vf": [
        [
          "Die Familie Grimm hat viel Geld.",
          "falsch",
          "die Familie hat wenig Geld"
        ],
        [
          "Wilhelm heiratet Dortchen Wild.",
          "richtig"
        ],
        [
          "Wilhelm macht den Buchstaben A.",
          "falsch",
          "Wilhelm macht den Buchstaben D"
        ],
        [
          "Das Wörterbuch ist 1863 fertig.",
          "falsch",
          "Das Wörterbuch ist erst 1961 fertig"
        ],
        [
          "Jacob hat keine Kinder.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las formas de haben y los artículos masculinos en acusativo",
        "targets": [
          "haben",
          "hat",
          "einen",
          "den"
        ]
      }
    },
    {
      "id": "w-04b",
      "week": 4,
      "n": 6,
      "level": "A1",
      "emoji": "🐕",
      "title": "Ein Hund für zwei",
      "tema": "vida",
      "grammar": "haben, el presente regular y el acusativo: einen Hund, keinen Hund, ihn",
      "text": "Im Supermarkt hängt ein Zettel: «Haben Sie einen Hund und keine Zeit? Ich habe Zeit und keinen Hund! Olga».\n\nOlga ist siebzig. Sie hat eine Schwester, einen Bruder und viel Zeit. Einen Hund hat sie nicht. Die Wohnung ist zu klein.\n\nHerr Kaya hat einen Hund: Bello. Herr Kaya arbeitet viel und hat keine Frau und keine Kinder. Er findet den Zettel und fragt Olga: «Kennen Sie Bello? Er ist sehr nett!»\n\nHeute kennt Olga ihn gut. Sie hat immer noch keinen Hund. Aber sie besucht Bello jeden Tag, und Bello liebt sie. Und Herr Kaya? Er hat jetzt Zeit, und er hat eine Freundin im Haus.",
      "gloss": {
        "im": "en el, en la",
        "aber": "pero",
        "supermarkt": "supermercado",
        "hängt": "cuelga, hay colgado",
        "zettel": "papelito, aviso",
        "siebzig": "setenta",
        "zu": "demasiado",
        "klein": "chica",
        "findet": "encuentra",
        "fragt": "pregunta a",
        "heute": "hoy",
        "immer": "(immer noch: todavía)",
        "noch": "(immer noch: todavía)",
        "besucht": "visita",
        "jeden": "cada (jeden Tag: todos los días)",
        "jetzt": "ahora",
        "gut": "bien",
        "viel": "mucho",
        "kennt": "conoce"
      },
      "questions": [
        [
          "¿Qué ofrece Olga en el papelito?",
          [
            "vender su perro",
            "limpiar departamentos",
            "cuidar un perro ajeno"
          ],
          "cuidar un perro ajeno"
        ],
        [
          "¿Por qué Olga no tiene un perro propio?",
          [
            "porque vive en un lugar chico",
            "porque los perros le dan miedo",
            "porque trabaja todo el día"
          ],
          "porque vive en un lugar chico"
        ],
        [
          "¿Qué cambia para Herr Kaya?",
          [
            "se queda sin su perro",
            "gana tiempo y una amiga",
            "consigue otro trabajo"
          ],
          "gana tiempo y una amiga"
        ]
      ],
      "vf": [
        [
          "Olga hat jetzt einen Hund.",
          "falsch",
          "Sie hat immer noch keinen Hund."
        ],
        [
          "Herr Kaya hat drei Kinder.",
          "falsch",
          "Herr Kaya arbeitet viel und hat keine Frau und keine Kinder."
        ],
        [
          "Olga hat eine Schwester.",
          "richtig"
        ],
        [
          "Bello ist zwei Jahre alt.",
          "steht nicht im Text"
        ],
        [
          "Herr Kaya arbeitet viel.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que cambiaron porque dicen lo que alguien tiene o conoce (acusativo masculino)",
        "targets": [
          "einen",
          "keinen",
          "den",
          "ihn"
        ]
      }
    },
    {
      "id": "w-05",
      "week": 5,
      "n": 7,
      "level": "A1",
      "emoji": "🖨️",
      "title": "Was kostet eine Bibel?",
      "tema": "historia",
      "grammar": "los números, los precios y kosten",
      "text": "Mainz, um 1450. Johannes Gutenberg hat eine Idee: Buchstaben aus Metall. Er macht ein A, ein B, ein C, viele tausend Buchstaben, und druckt ein Buch: die Bibel.\n\nDie Bibel hat 1282 Seiten. Eine Seite hat zwei Spalten, eine Spalte hat zweiundvierzig Zeilen. Gutenberg druckt etwa hundertachtzig Bibeln, auf Papier und auf Pergament. Papier ist billig, Pergament ist teuer.\n\nDie Arbeit kostet viel Geld. Johann Fust leiht Gutenberg 1600 Gulden. 1455 verliert Gutenberg einen Prozess gegen Fust.\n\nHeute existieren noch neunundvierzig Bibeln. Was kostet eine Bibel heute? 1978 kauft die Universität von Texas eine Bibel für 2,4 Millionen Dollar.",
      "gloss": {
        "idee": "idea",
        "druckt": "imprime",
        "bibel": "Biblia",
        "bibeln": "Biblias",
        "spalten": "columnas",
        "spalte": "columna",
        "etwa": "unos, más o menos",
        "papier": "papel",
        "pergament": "pergamino",
        "geld": "plata",
        "leiht": "presta",
        "gulden": "florines (monedas)",
        "verliert": "pierde",
        "gegen": "contra",
        "für": "por",
        "millionen": "millones"
      },
      "questions": [
        [
          "¿Cuál es la idea de Gutenberg?",
          [
            "vender papel barato",
            "hacer letras de metal",
            "prestar 1600 florines"
          ],
          "hacer letras de metal"
        ],
        [
          "¿Cuántas líneas tiene una columna?",
          [
            "24",
            "42",
            "2"
          ],
          "42"
        ],
        [
          "¿Cuántas de esas Biblias quedan hoy?",
          [
            "94",
            "180",
            "49"
          ],
          "49"
        ]
      ],
      "vf": [
        [
          "Pergament ist billig.",
          "falsch",
          "Pergament ist teuer"
        ],
        [
          "Die Bibel hat 1282 Seiten.",
          "richtig"
        ],
        [
          "Eine Seite hat zwei Spalten.",
          "richtig"
        ],
        [
          "Johann Fust hat eine Bibel aus Pergament.",
          "steht nicht im Text"
        ],
        [
          "Gutenberg braucht Geld für die Arbeit.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los números escritos con letras",
        "targets": [
          "tausend",
          "zwei",
          "zweiundvierzig",
          "hundertachtzig",
          "neunundvierzig"
        ]
      }
    },
    {
      "id": "w-05b",
      "week": 5,
      "n": 8,
      "level": "A1",
      "emoji": "🍾",
      "title": "Leere Flaschen sind Geld",
      "tema": "vida",
      "grammar": "los números, los precios y kosten",
      "text": "Ein Wasser kostet neunundzwanzig Cent. Julia kauft eine Flasche und bezahlt vierundfünfzig Cent. Warum? Die Flasche kostet auch Geld: fünfundzwanzig Cent. Das ist das «Pfand».\n\nIst die Flasche leer? Julia bringt die Flasche zum Supermarkt, und der Automat gibt das Geld zurück. Eine Flasche Bier bringt acht Cent, eine Flasche Wasser fünfundzwanzig.\n\nHeute hat Julia zwanzig Flaschen Wasser und zehn Flaschen Bier. Was macht das? Fünf Euro und achtzig Cent! Sie kauft ein Brot und zwei Brötchen.\n\nLeere Flaschen sind in Deutschland kein Müll. Viele Menschen haben nicht viel Geld und sammeln Flaschen. Vier Flaschen, ein Euro.",
      "gloss": {
        "flasche": "botella",
        "flaschen": "botellas",
        "leer": "vacía",
        "leere": "vacías",
        "pfand": "seña, depósito que te devuelven",
        "bringt": "lleva (bringt acht Cent: da ocho centavos)",
        "zum": "al",
        "supermarkt": "supermercado",
        "automat": "máquina",
        "gibt": "(gibt zurück: devuelve)",
        "zurück": "(gibt zurück: devuelve)",
        "müll": "basura",
        "menschen": "personas",
        "sammeln": "juntan",
        "geld": "plata",
        "bezahlt": "paga",
        "warum": "por qué",
        "viele": "muchas",
        "heute": "hoy",
        "cent": "centavos",
        "kauft": "compra",
        "auch": "también"
      },
      "questions": [
        [
          "¿Por qué Julia paga más de lo que cuesta el agua?",
          [
            "porque paga también la botella",
            "porque paga también un impuesto",
            "porque compra dos botellas"
          ],
          "porque paga también la botella"
        ],
        [
          "¿Cuánto le devuelven hoy a Julia?",
          [
            "5,40 euros",
            "5,80 euros",
            "8,50 euros"
          ],
          "5,80 euros"
        ],
        [
          "¿Por qué hay gente que junta botellas?",
          [
            "porque cuida el medio ambiente",
            "porque la ciudad les paga un sueldo",
            "porque necesita la plata"
          ],
          "porque necesita la plata"
        ]
      ],
      "vf": [
        [
          "Eine leere Flasche Bier bringt fünfundzwanzig Cent.",
          "falsch",
          "Eine Flasche Bier bringt acht Cent"
        ],
        [
          "Julia kauft heute ein Brot.",
          "richtig"
        ],
        [
          "Julia hat heute dreißig Flaschen.",
          "richtig"
        ],
        [
          "Der Supermarkt ist am Sonntag offen.",
          "steht nicht im Text"
        ],
        [
          "Das Brot kostet drei Euro.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los números escritos en letras, del dos en adelante",
        "targets": [
          "neunundzwanzig",
          "vierundfünfzig",
          "fünfundzwanzig",
          "acht",
          "zwanzig",
          "zehn",
          "fünf",
          "achtzig",
          "zwei",
          "vier"
        ]
      }
    },
    {
      "id": "w-06",
      "week": 6,
      "n": 9,
      "level": "A1",
      "emoji": "🕰️",
      "title": "Die Uhr von Königsberg",
      "tema": "filosofía",
      "grammar": "los verbos con cambio vocálico (isst, liest, schläft…), la hora y la rutina",
      "text": "Immanuel Kant wohnt in Königsberg. Er ist Philosoph und hat einen festen Plan für den Tag.\n\nUm fünf Uhr ist die Nacht zu Ende: Kant schläft nicht mehr. Er trinkt Tee, aber er isst kein Frühstück. Am Morgen arbeitet er: er liest und schreibt. Dann fährt er nicht, er geht zu Fuß zur Universität und spricht dort über Philosophie.\n\nUm ein Uhr isst er mit Freunden. Kant spricht gern: über Politik, über Länder und Städte. Aber er sieht sie nie: er bleibt immer in Königsberg.\n\nAm Nachmittag, um halb vier, nimmt er den Hut und geht spazieren. Die Nachbarn sehen Kant und sagen: «Jetzt ist es halb vier.» Kant ist die Uhr von Königsberg. Um zehn Uhr schläft er.",
      "gloss": {
        "philosoph": "filósofo",
        "festen": "fijo",
        "plan": "plan",
        "ende": "fin (zu Ende: terminada)",
        "mehr": "más (nicht mehr: ya no)",
        "schreibt": "escribe",
        "dann": "después",
        "geht": "va",
        "fuß": "pie (zu Fuß: a pie)",
        "universität": "universidad",
        "dort": "allá",
        "über": "sobre",
        "philosophie": "filosofía",
        "für": "para",
        "gern": "con gusto",
        "politik": "política",
        "sieht": "ve",
        "nie": "nunca",
        "bleibt": "se queda",
        "immer": "siempre",
        "nachmittag": "tarde",
        "hut": "sombrero",
        "spazieren": "pasear",
        "nachbarn": "vecinos",
        "sehen": "ven",
        "sagen": "dicen",
        "jetzt": "ahora",
        "aber": "pero",
        "zur": "a la",
        "von": "de",
        "mit": "con"
      },
      "questions": [
        [
          "¿Qué hace Kant a la mañana?",
          [
            "come con amigos",
            "lee y escribe",
            "sale a pasear"
          ],
          "lee y escribe"
        ],
        [
          "¿De qué habla Kant en el almuerzo?",
          [
            "de amigos y de vecinos",
            "de filosofía y de libros",
            "de política y de países"
          ],
          "de política y de países"
        ],
        [
          "¿Cómo va Kant a la universidad?",
          [
            "a pie",
            "a caballo",
            "en coche"
          ],
          "a pie"
        ]
      ],
      "vf": [
        [
          "Kant isst am Morgen Brot und Käse.",
          "falsch",
          "er isst kein Frühstück"
        ],
        [
          "Kant geht um halb vier spazieren.",
          "richtig"
        ],
        [
          "Kant fährt gern in andere Städte.",
          "falsch",
          "er bleibt immer in Königsberg"
        ],
        [
          "Kant spricht mit Freunden über Politik und Städte.",
          "richtig"
        ],
        [
          "Die Nachbarn sprechen mit Kant.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que cambian la vocal con er",
        "targets": [
          "schläft",
          "isst",
          "liest",
          "fährt",
          "spricht",
          "nimmt",
          "sieht"
        ]
      }
    },
    {
      "id": "w-06b",
      "week": 6,
      "n": 10,
      "level": "A1",
      "emoji": "🤫",
      "title": "Heute ist Sonntag!",
      "tema": "vida",
      "grammar": "los verbos que cambian la vocal (schläft, isst, liest, spricht), los días y la hora",
      "text": "Es ist Sonntag, zehn Uhr. Carla kommt aus Córdoba und wohnt jetzt in Köln. Sie putzt die Wohnung und hört Musik, sehr laut.\n\nUm Viertel nach zehn ist Herr Krause da, der Nachbar. Er spricht leise: «Guten Morgen! Heute ist Sonntag.»\n\n«Ja», sagt Carla, «am Montag arbeite ich.»\n\n«Am Sonntag ist hier Ruhe. Meine Frau schläft bis elf.»\n\nOh! Am Sonntag putzt man nicht, und die Supermärkte sind zu. Was macht Carla? Sie liest ein Buch, sie isst Nudeln, und um zwei fährt sie Fahrrad.\n\nUm halb vier ist Herr Krause wieder da. Er spricht sehr laut: «Kaffee und Kuchen, bei uns! Jetzt!» Carla isst drei Stück.",
      "gloss": {
        "putzt": "limpia",
        "hört": "escucha",
        "laut": "fuerte, a todo volumen",
        "leise": "bajito",
        "viertel": "cuarto (Viertel nach zehn: diez y cuarto)",
        "nach": "(Viertel nach zehn: diez y cuarto)",
        "nachbar": "vecino",
        "ruhe": "silencio",
        "man": "uno (putzt man nicht: no se limpia)",
        "supermärkte": "supermercados",
        "zu": "cerrados",
        "nudeln": "fideos",
        "wieder": "otra vez",
        "bei": "(bei uns: en casa)",
        "uns": "(bei uns: en casa)",
        "stück": "porciones",
        "bis": "hasta",
        "da": "ahí",
        "sagt": "dice",
        "jetzt": "ahora",
        "oh": "ah",
        "fahrrad": "bicicleta"
      },
      "questions": [
        [
          "¿Qué hace mal Carla?",
          [
            "hace ruido un domingo",
            "invita gente un domingo",
            "se levanta tarde un domingo"
          ],
          "hace ruido un domingo"
        ],
        [
          "¿Por qué habla bajito Herr Krause?",
          [
            "porque está enfermo",
            "porque su mujer duerme",
            "porque le da vergüenza"
          ],
          "porque su mujer duerme"
        ],
        [
          "¿A qué vuelve Herr Krause a la tarde?",
          [
            "a quejarse otra vez",
            "a pedirle un disco",
            "a invitarla a tomar café"
          ],
          "a invitarla a tomar café"
        ]
      ],
      "vf": [
        [
          "Um halb vier isst Carla Kuchen.",
          "richtig"
        ],
        [
          "Frau Krause schläft am Sonntag bis zehn.",
          "falsch",
          "Meine Frau schläft bis elf."
        ],
        [
          "Carla fährt um zwei Fahrrad.",
          "richtig"
        ],
        [
          "Herr Krause kommt aus Köln.",
          "steht nicht im Text"
        ],
        [
          "Am Montag schläft Carla lange.",
          "falsch",
          "am Montag arbeite ich"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que cambiaron la vocal",
        "targets": [
          "spricht",
          "schläft",
          "liest",
          "isst",
          "fährt"
        ]
      }
    },
    {
      "id": "w-07",
      "week": 7,
      "n": 11,
      "level": "A1",
      "emoji": "🗡️",
      "title": "Wer darf wählen?",
      "tema": "política",
      "grammar": "los verbos modales (dürfen, können, wollen, müssen) y el infinitivo al final",
      "text": "Appenzell, Schweiz, ein Sonntag im April. Tausende Männer und Frauen stehen auf dem Platz: das ist die Landsgemeinde. Hier macht das Volk die Gesetze. Ja oder nein? Alle heben die Hand.\n\nAber wer darf hier wählen? Lange nur die Männer. Ein Mann kann den Degen mitbringen: der Degen ist der Ausweis.\n\nUnd die Frauen? 1971 dürfen die Frauen in der Schweiz national wählen. Aber hier, auf dem Platz, dürfen sie nicht wählen: die Männer wollen das nicht. Auch 1990 sagen sie Nein.\n\nIm November 1990 muss das Bundesgericht entscheiden: die Frauen dürfen wählen. 1991 stehen sie auch auf dem Platz.",
      "gloss": {
        "stehen": "están (de pie)",
        "platz": "plaza",
        "volk": "pueblo",
        "gesetze": "leyes",
        "heben": "levantan",
        "wählen": "votar",
        "nur": "solo",
        "degen": "espada",
        "mitbringen": "llevar consigo",
        "ausweis": "documento",
        "national": "a nivel nacional",
        "bundesgericht": "Tribunal Federal",
        "entscheiden": "decidir"
      },
      "questions": [
        [
          "¿Quién hace las leyes en la Landsgemeinde?",
          [
            "el Tribunal Federal",
            "el pueblo de Appenzell",
            "el parlamento nacional"
          ],
          "el pueblo de Appenzell"
        ],
        [
          "¿Para qué sirve la espada?",
          [
            "vale como documento",
            "se levanta para votar",
            "se entrega al Tribunal"
          ],
          "vale como documento"
        ],
        [
          "¿Cuándo se juntan en la plaza?",
          [
            "un domingo de noviembre",
            "un domingo de abril",
            "un sábado de abril"
          ],
          "un domingo de abril"
        ]
      ],
      "vf": [
        [
          "1971 dürfen die Frauen in der Schweiz national wählen.",
          "richtig"
        ],
        [
          "1990 sagen die Männer Ja.",
          "falsch",
          "Auch 1990 sagen sie Nein"
        ],
        [
          "Die Landsgemeinde dauert vier Stunden.",
          "steht nicht im Text"
        ],
        [
          "Auf dem Platz sind auch Kinder.",
          "steht nicht im Text"
        ],
        [
          "1991 wählen auch die Frauen auf dem Platz.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos modales",
        "targets": [
          "darf",
          "kann",
          "dürfen",
          "wollen",
          "muss"
        ]
      }
    },
    {
      "id": "w-07b",
      "week": 7,
      "n": 12,
      "level": "A1",
      "emoji": "🚦",
      "title": "Drei Uhr nachts",
      "tema": "vida",
      "grammar": "los verbos modales (dürfen, müssen, können, wollen) y el infinitivo al final",
      "text": "Es ist drei Uhr nachts in Berlin. Die Straße ist leer: kein Auto, kein Fahrrad, kein Bus. Aber die Ampel ist rot.\n\nEin Mann steht da und wartet. Martín kommt aus Buenos Aires und will nicht warten.\n\n«Darf ich gehen?», fragt er.\n\n«Nein. Bei Rot muss man warten.»\n\n«Aber hier kann man alles sehen! Da ist kein Auto!»\n\n«Kinder können uns sehen», sagt der Mann.\n\n«Kinder? Um drei Uhr nachts?»\n\nDer Mann möchte etwas sagen, aber er sagt nichts. Bei Rot muss man in Deutschland fünf Euro bezahlen, wenn man geht. Jetzt ist die Ampel grün. Der Mann lacht: «Jetzt dürfen Sie!»",
      "gloss": {
        "nachts": "de la noche",
        "bus": "colectivo",
        "bezahlen": "pagar",
        "leer": "vacía",
        "ampel": "semáforo",
        "rot": "rojo",
        "grün": "verde",
        "steht": "está parado",
        "da": "ahí",
        "bei": "(bei Rot: con el semáforo en rojo)",
        "wenn": "si",
        "lacht": "se ríe",
        "fragt": "pregunta",
        "sagt": "dice",
        "etwas": "algo",
        "nichts": "nada",
        "alles": "todo",
        "uns": "a nosotros",
        "man": "uno, la gente",
        "straße": "calle",
        "wartet": "espera",
        "warten": "esperar"
      },
      "questions": [
        [
          "¿Por qué Martín quiere cruzar?",
          [
            "porque no viene nadie",
            "porque está apurado",
            "porque el semáforo no anda"
          ],
          "porque no viene nadie"
        ],
        [
          "¿Qué razón da el hombre para esperar?",
          [
            "que los puede ver la policía",
            "que los puede ver un chico",
            "que puede venir un auto"
          ],
          "que los puede ver un chico"
        ],
        [
          "¿Qué pasa si cruzás en rojo?",
          [
            "vas a la comisaría",
            "te sacan el documento",
            "pagás cinco euros"
          ],
          "pagás cinco euros"
        ]
      ],
      "vf": [
        [
          "Martín möchte warten.",
          "falsch",
          "Martín kommt aus Buenos Aires und will nicht warten."
        ],
        [
          "Die Straße ist leer.",
          "richtig"
        ],
        [
          "Der Mann wohnt in Berlin.",
          "steht nicht im Text"
        ],
        [
          "Bei Rot darf man in Deutschland gehen.",
          "falsch",
          "Bei Rot muss man warten."
        ],
        [
          "Der Mann hat zwei Kinder.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las formas de poder, tener que y querer",
        "targets": [
          "will",
          "darf",
          "muss",
          "kann",
          "können",
          "möchte",
          "dürfen"
        ]
      }
    },
    {
      "id": "w-08",
      "week": 8,
      "n": 13,
      "level": "A1",
      "emoji": "🧱",
      "title": "Sofort, unverzüglich",
      "tema": "historia",
      "grammar": "los verbos separables (anfangen, fernsehen, vorlesen, aufmachen) y la hora",
      "text": "Ost-Berlin, 9. November 1989. Um sechs Uhr fängt eine Pressekonferenz an. Günter Schabowski spricht, und in der DDR sehen viele fern.\n\nUm kurz vor sieben liest Schabowski einen Zettel vor: die Bürger der DDR dürfen jetzt in den Westen reisen. Ein Journalist fragt: ab wann? Schabowski sagt: «sofort, unverzüglich».\n\nUm acht Uhr ist die Nachricht in der Tagesschau. Tausende Berliner gehen zur Grenze an der Bornholmer Straße. Die Soldaten dort haben keinen Befehl.\n\nUm halb zwölf macht der Offizier Harald Jäger das Tor auf. Die Menschen gehen in den Westen. Die Mauer ist offen.",
      "gloss": {
        "ost-berlin": "Berlín Este",
        "pressekonferenz": "conferencia de prensa",
        "zettel": "papelito",
        "bürger": "ciudadanos",
        "westen": "Oeste",
        "reisen": "viajar",
        "sofort": "ya",
        "unverzüglich": "inmediatamente",
        "nachricht": "noticia",
        "zur": "a la",
        "grenze": "frontera",
        "dort": "allá",
        "befehl": "orden",
        "tor": "portón",
        "menschen": "personas",
        "mauer": "muro"
      },
      "questions": [
        [
          "¿Qué dice el papel que lee Schabowski?",
          [
            "que la gente puede viajar al Oeste",
            "que el portón se abre a medianoche",
            "que los soldados dejan la frontera"
          ],
          "que la gente puede viajar al Oeste"
        ],
        [
          "¿Qué orden tienen los soldados de la frontera?",
          [
            "abrir el portón",
            "cerrar la calle",
            "no tienen ninguna"
          ],
          "no tienen ninguna"
        ],
        [
          "¿Quién abre el portón en la Bornholmer Straße?",
          [
            "Schabowski",
            "Harald Jäger",
            "un periodista"
          ],
          "Harald Jäger"
        ]
      ],
      "vf": [
        [
          "Die Pressekonferenz fängt um neun Uhr an.",
          "falsch",
          "Um sechs Uhr fängt eine Pressekonferenz an"
        ],
        [
          "Um halb zwölf ist das Tor offen.",
          "richtig"
        ],
        [
          "Viele Berliner gehen zur Grenze.",
          "richtig"
        ],
        [
          "Schabowski geht auch in den Westen.",
          "steht nicht im Text"
        ],
        [
          "Um acht Uhr sehen viele die Nachricht im Fernsehen.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las dos partes de cada verbo separable",
        "targets": [
          "fängt",
          "an",
          "sehen",
          "fern",
          "liest",
          "vor",
          "macht",
          "auf"
        ],
        "skip": [
          "an der",
          "vor sieben"
        ]
      }
    },
    {
      "id": "w-08b",
      "week": 8,
      "n": 14,
      "level": "A1",
      "emoji": "📅",
      "title": "In drei Wochen, um halb fünf",
      "tema": "vida",
      "grammar": "los verbos separables (anrufen, mitkommen, vorhaben, aufstehen) y la hora",
      "text": "Martín ruft Jonas an: «Ich gehe jetzt einen Kaffee trinken. Kommst du mit?»\n\n«Jetzt? Das geht leider nicht. Warte, ich sehe nach …» Jonas macht den Kalender auf. «Am Montag lerne ich, am Mittwoch kaufe ich ein, und am Samstag lädt meine Schwester mich ein. Hast du in drei Wochen Zeit? Am Donnerstag, um halb fünf?»\n\nIn drei Wochen! Martín schreibt den Termin nicht auf.\n\nDrei Wochen später sieht Martín zu Hause fern. Es ist Donnerstag, vier Uhr dreißig. Es klingelt.\n\n«Hallo!», sagt Jonas. «Es ist halb fünf. Ich bringe Kuchen mit!»\n\nMartín macht schnell Kaffee. Der Nachmittag ist sehr schön, und um sieben holt Jonas den Kalender: «Wann treffen wir uns wieder?»",
      "gloss": {
        "nach": "(ich sehe nach: me fijo)",
        "sehe": "(ich sehe nach: me fijo)",
        "macht": "(macht auf: abre)",
        "kalender": "agenda",
        "termin": "cita",
        "schreibt": "(schreibt auf: anota)",
        "auf": "(macht auf: abre; schreibt auf: anota)",
        "später": "después",
        "klingelt": "suena el timbre",
        "bringe": "(bringe mit: traigo)",
        "holt": "va a buscar",
        "wieder": "de nuevo",
        "schnell": "rápido",
        "geht": "(das geht nicht: no se puede)",
        "sagt": "dice",
        "wochen": "semanas",
        "warte": "esperá",
        "nachmittag": "tarde"
      },
      "questions": [
        [
          "¿Qué quiere hacer Martín?",
          [
            "tomar un café el jueves",
            "tomar un café enseguida",
            "ver una película"
          ],
          "tomar un café enseguida"
        ],
        [
          "¿Qué hace Martín con la cita?",
          [
            "la cambia para otro día",
            "la anota en la agenda",
            "no la anota y se la olvida"
          ],
          "no la anota y se la olvida"
        ],
        [
          "¿Cómo llega Jonas?",
          [
            "puntual y con torta",
            "media hora tarde",
            "puntual y sin avisar nada"
          ],
          "puntual y con torta"
        ]
      ],
      "vf": [
        [
          "Jonas hat heute Zeit.",
          "falsch",
          "«Jetzt? Das geht leider nicht."
        ],
        [
          "Am Mittwoch kauft Jonas ein.",
          "richtig"
        ],
        [
          "Jonas kommt um vier.",
          "falsch",
          "Es ist halb fünf."
        ],
        [
          "Martín sieht einen Film mit Jonas.",
          "steht nicht im Text"
        ],
        [
          "Jonas bringt Kuchen mit.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los pedacitos que se separaron del verbo",
        "targets": [
          "an",
          "mit",
          "nach",
          "auf",
          "ein",
          "fern"
        ]
      }
    },
    {
      "id": "w-09",
      "week": 9,
      "n": 15,
      "level": "A1",
      "emoji": "💡",
      "title": "Habe Mut!",
      "tema": "filosofía",
      "grammar": "el imperativo (du, ihr, Sie)",
      "text": "Berlin, 1783. Ein Pfarrer fragt in einer Zeitschrift: «Was ist Aufklärung?» Im Dezember 1784 antwortet Kant aus Königsberg.\n\nFür Kant denken viele nicht selbst. Ein Buch, ein Pfarrer oder ein Arzt denkt für sie. Das ist bequem. Kant nennt das «Unmündigkeit».\n\nDie Antwort ist auf Latein: «Sapere aude!» Kant übersetzt: «Habe Mut …» Also: Denk selbst! Frag! Lies!\n\nUnd der König, Friedrich II.? Kant zitiert ihn: «Räsoniert, so viel ihr wollt …; aber gehorcht!» Und Sie? Antworten Sie selbst!",
      "gloss": {
        "pfarrer": "pastor",
        "zeitschrift": "revista",
        "aufklärung": "Ilustración",
        "denken": "piensan",
        "selbst": "por sí mismos",
        "denkt": "piensa",
        "bequem": "cómodo",
        "unmündigkeit": "minoría de edad",
        "sapere": "saber (en latín)",
        "aude": "atrévete (en latín)",
        "übersetzt": "traduce",
        "mut": "coraje",
        "denk": "pensá",
        "könig": "rey",
        "zitiert": "cita",
        "räsoniert": "razonen",
        "gehorcht": "obedezcan"
      },
      "questions": [
        [
          "¿Qué pregunta hace el pastor en 1783?",
          [
            "¿Qué es la Ilustración?",
            "¿Qué es la minoría de edad?",
            "¿Qué es la obediencia?"
          ],
          "¿Qué es la Ilustración?"
        ],
        [
          "¿Cuánto tarda en llegar la respuesta de Kant?",
          [
            "algunas semanas",
            "cerca de un año",
            "cerca de diez años"
          ],
          "cerca de un año"
        ],
        [
          "¿Qué dice el rey en la cita?",
          [
            "obedezcan sin razonar",
            "razonen y no obedezcan",
            "razonen, pero obedezcan"
          ],
          "razonen, pero obedezcan"
        ]
      ],
      "vf": [
        [
          "Kant antwortet 1784.",
          "richtig"
        ],
        [
          "«Sapere aude!» ist Deutsch.",
          "falsch",
          "Die Antwort ist auf Latein: «Sapere aude!»"
        ],
        [
          "Der Pfarrer wohnt in Königsberg.",
          "steht nicht im Text"
        ],
        [
          "Kant sagt: Selbst denken ist bequem.",
          "falsch",
          "Ein Buch, ein Pfarrer oder ein Arzt denkt für sie. Das ist bequem."
        ],
        [
          "Friedrich II. liest die Antwort von Kant.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los imperativos: lo que alguien manda hacer",
        "targets": [
          "habe",
          "denk",
          "frag",
          "lies",
          "räsoniert",
          "gehorcht",
          "antworten"
        ]
      }
    },
    {
      "id": "w-09b",
      "week": 9,
      "n": 16,
      "level": "A1",
      "emoji": "📌",
      "title": "Sechs Zettel",
      "tema": "vida",
      "grammar": "el imperativo: Machen Sie…, nehmt…, komm…, gib mir…",
      "text": "Zettel 1: «An alle Nachbarn! Machen Sie bitte die Tür zu! Es ist kalt! Familie Schulz, erster Stock.»\n\nZettel 2: «Liebe Familie Schulz! Seien Sie bitte leise! Es ist jeden Abend laut! Zweiter Stock.»\n\nZettel 3: «Hallo, zweiter Stock! Nehmt eure Fahrräder aus dem Flur! Oder fahrt mit dem Bus! Tom, dritter Stock.»\n\nZettel 4: «Tom! Lies Zettel 2! Du bist auch laut!»\n\nZettel 5: «Seid doch nett! Kommt alle am Freitag um sieben! Es gibt Suppe. Bringt bitte Stühle mit! Oma Erika, vierter Stock.»\n\nZettel 6: «Liebe Erika, vielen Dank! Gib mir bitte das Rezept! Und komm auch mal zu mir! Tom.»",
      "gloss": {
        "zettel": "papelito, nota",
        "stock": "piso",
        "erster": "primer",
        "zweiter": "segundo",
        "dritter": "tercer",
        "vierter": "cuarto",
        "familie": "familia",
        "kalt": "(es ist kalt: hace frío)",
        "laut": "ruidoso",
        "bringt": "traigan (bringt mit)",
        "leise": "sin ruido",
        "liebe": "querida",
        "jeden": "cada",
        "flur": "pasillo",
        "eure": "sus (de ustedes)",
        "rezept": "receta",
        "doch": "(seid doch nett: a ver si son amables)",
        "mal": "(komm auch mal: vení alguna vez)",
        "alle": "todos",
        "zu": "(machen Sie zu: cierren)",
        "vielen": "(vielen Dank: muchas gracias)",
        "dank": "(vielen Dank: muchas gracias)",
        "nachbarn": "vecinos",
        "oma": "abuela",
        "suppe": "sopa"
      },
      "questions": [
        [
          "¿Qué les molesta a los del segundo piso?",
          [
            "el ruido de la familia Schulz",
            "las bicicletas del pasillo",
            "el frío que entra por la puerta"
          ],
          "el ruido de la familia Schulz"
        ],
        [
          "¿Cómo arregla la pelea Erika?",
          [
            "escribe las reglas de la casa",
            "los invita a todos a comer",
            "llama al dueño del edificio"
          ],
          "los invita a todos a comer"
        ],
        [
          "¿Qué le pide Tom a Erika?",
          [
            "una silla para el viernes",
            "que no haga ruido",
            "la receta de la sopa"
          ],
          "la receta de la sopa"
        ]
      ],
      "vf": [
        [
          "Familie Schulz wohnt im ersten Stock.",
          "richtig"
        ],
        [
          "Am Freitag gibt es Pizza.",
          "falsch",
          "Es gibt Suppe."
        ],
        [
          "Erika hat einen Hund.",
          "steht nicht im Text"
        ],
        [
          "Tom möchte das Rezept haben.",
          "richtig"
        ],
        [
          "Der zweite Stock hat ein Auto.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que piden algo",
        "targets": [
          "machen",
          "seien",
          "nehmt",
          "fahrt",
          "lies",
          "seid",
          "kommt",
          "bringt",
          "gib",
          "komm"
        ]
      }
    },
    {
      "id": "w-10",
      "week": 10,
      "n": 17,
      "level": "A1",
      "emoji": "🏛️",
      "title": "Zwei Häuser in Weimar",
      "tema": "historia",
      "grammar": "los posesivos (sein, seine, ihre), el adjetivo predicativo y es gibt",
      "text": "Weimar, 1802. Johann Wolfgang von Goethe wohnt am Frauenplan. Sein Haus ist groß und hell. Es gibt viele Zimmer, Bilder, Bücher und Steine: Goethe sammelt alles. Sein Garten ist ruhig. Das Haus ist ein Geschenk vom Herzog Carl August.\n\nFriedrich Schiller kauft 1802 ein Haus in Weimar. Seine Wohnung ist nicht groß. Oben ist sein Arbeitszimmer: es gibt einen Tisch, ein Bett und ein Sofa. Schiller schreibt oft in der Nacht.\n\nGoethe erzählt später: in Schillers Schreibtisch liegen faule Äpfel. Seine Frau Charlotte erklärt: Schiller braucht den Geruch für seine Arbeit.\n\nDie zwei Häuser sind nicht weit. Heute sind ihre Häuser Museen.",
      "gloss": {
        "bilder": "cuadros",
        "schreibtisch": "escritorio",
        "steine": "piedras",
        "sammelt": "colecciona",
        "garten": "jardín",
        "geschenk": "regalo",
        "vom": "del",
        "herzog": "duque",
        "oben": "arriba",
        "oft": "a menudo",
        "erzählt": "cuenta",
        "liegen": "hay (están tiradas)",
        "faule": "podridas",
        "erklärt": "explica",
        "geruch": "olor",
        "weit": "lejos",
        "museen": "museos"
      },
      "questions": [
        [
          "¿De quién recibió Goethe su casa?",
          [
            "de su amigo Schiller",
            "de su mujer, Charlotte",
            "del duque Carl August"
          ],
          "del duque Carl August"
        ],
        [
          "¿Cuándo escribe Schiller a menudo?",
          [
            "de mañana",
            "de tarde",
            "de noche"
          ],
          "de noche"
        ],
        [
          "¿Qué son hoy las dos casas?",
          [
            "museos",
            "escuelas",
            "viviendas"
          ],
          "museos"
        ]
      ],
      "vf": [
        [
          "Schillers Wohnung ist sehr groß.",
          "falsch",
          "Seine Wohnung ist nicht groß"
        ],
        [
          "Goethes Haus ist ein Geschenk.",
          "richtig"
        ],
        [
          "Die zwei Häuser sind sehr weit.",
          "falsch",
          "Die zwei Häuser sind nicht weit"
        ],
        [
          "Schiller arbeitet oft in der Nacht.",
          "richtig"
        ],
        [
          "Goethe besucht Schiller am Sonntag.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los posesivos",
        "targets": [
          "sein",
          "seine",
          "ihre"
        ]
      }
    },
    {
      "id": "w-10b",
      "week": 10,
      "n": 18,
      "level": "A1",
      "emoji": "🗝️",
      "title": "Zimmer frei",
      "tema": "vida",
      "grammar": "los posesivos (unser, dein, ihr), es gibt y el adjetivo después de ist",
      "text": "«Unsere WG sucht dich! Wir sind drei: Lena, ihr Hund und ich, Tom. Unsere Wohnung ist alt, aber gemütlich. Dein Zimmer ist klein und hell. Es gibt ein Bett und einen Schrank, aber keinen Tisch. Die Miete: 380 Euro warm.»\n\nCarla schreibt, und am Dienstag sieht sie die Wohnung.\n\nLena zeigt alles: «Das ist unsere Küche. Hier ist mein Regal, das ist Toms Regal, und das ist dein Regal. Das Bad ist klein. Einen Balkon gibt es leider nicht.»\n\nDer Hund sucht seinen Ball, und Carla findet ihn im Schrank. Jetzt liebt der Hund Carla.\n\nAm Abend schreibt Tom: «Elf Leute möchten das Zimmer. Aber unser Hund sagt, das Zimmer ist dein Zimmer!»",
      "gloss": {
        "wg": "departamento compartido",
        "warm": "con gastos incluidos",
        "zeigt": "muestra",
        "alles": "todo",
        "ball": "pelota",
        "leute": "personas",
        "sagt": "dice",
        "ihr": "su (de ella)",
        "regal": "estante",
        "sucht": "busca",
        "findet": "encuentra",
        "leider": "lamentablemente",
        "schreibt": "escribe",
        "liebt": "quiere",
        "hund": "perro"
      },
      "questions": [
        [
          "¿Qué le falta a la pieza?",
          [
            "una cama",
            "luz",
            "una mesa"
          ],
          "una mesa"
        ],
        [
          "¿Qué hace Carla cuando visita el departamento?",
          [
            "encuentra la pelota del perro",
            "cocina con Lena",
            "firma el contrato"
          ],
          "encuentra la pelota del perro"
        ],
        [
          "¿Por qué eligen a Carla?",
          [
            "porque paga más que los otros",
            "porque al perro le gustó",
            "porque llegó primera"
          ],
          "porque al perro le gustó"
        ]
      ],
      "vf": [
        [
          "Die Wohnung ist neu.",
          "falsch",
          "Unsere Wohnung ist alt, aber gemütlich."
        ],
        [
          "Es gibt einen Balkon.",
          "falsch",
          "Einen Balkon gibt es leider nicht."
        ],
        [
          "Lena hat einen Hund.",
          "richtig"
        ],
        [
          "Carla arbeitet in Köln.",
          "steht nicht im Text"
        ],
        [
          "Das Zimmer ist hell.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los posesivos (mi, tu, su, nuestro)",
        "targets": [
          "unsere",
          "ihr",
          "dein",
          "mein",
          "seinen",
          "unser"
        ]
      }
    },
    {
      "id": "w-11",
      "week": 11,
      "n": 19,
      "level": "A2",
      "emoji": "🏥",
      "title": "Bismarcks Plan",
      "tema": "política",
      "grammar": "el Perfekt con haben (hat verboten, hat gewählt)",
      "text": "Deutschland, um 1880. Die Arbeiter arbeiten viel, und das Leben ist hart. Ein Arbeiter ist krank? Dann hat er kein Geld.\n\nKanzler Otto von Bismarck hat die Sozialdemokraten nicht gemocht. 1878 hat er ihre Vereine und Zeitungen verboten. Aber die Arbeiter haben die Partei weiter gewählt.\n\nDann hat Bismarck einen Plan gehabt: der Staat hilft, und die Arbeiter wollen keine Revolution. 1883 hat der Reichstag die Krankenversicherung beschlossen, 1884 die Unfallversicherung, 1889 die Rente. Die Krankenversicherung und die Rente haben Arbeiter und Chefs zusammen bezahlt, die Unfallversicherung nur die Chefs.\n\nHat der Plan funktioniert? Die Sozialdemokraten haben weiter gewonnen. Aber die Idee hat überlebt: Deutschland hat das System noch heute.",
      "gloss": {
        "leben": "vida",
        "hart": "dura",
        "krank": "enfermo",
        "geld": "plata",
        "sozialdemokraten": "socialdemócratas",
        "vereine": "asociaciones",
        "verboten": "prohibido",
        "gewählt": "votado",
        "partei": "partido",
        "staat": "Estado",
        "hilft": "ayuda",
        "krankenversicherung": "seguro de salud",
        "beschlossen": "aprobado",
        "unfallversicherung": "seguro de accidentes",
        "rente": "jubilación",
        "chefs": "patrones",
        "gewonnen": "ganado",
        "überlebt": "sobrevivido"
      },
      "questions": [
        [
          "¿Qué pasa con un obrero enfermo hacia 1880?",
          [
            "recibe ayuda del Estado",
            "se queda sin plata",
            "cobra una jubilación"
          ],
          "se queda sin plata"
        ],
        [
          "¿Qué hace Bismarck en 1878?",
          [
            "prohíbe diarios y asociaciones",
            "aprueba el seguro de salud",
            "aprueba la jubilación obrera"
          ],
          "prohíbe diarios y asociaciones"
        ],
        [
          "¿Quién paga el seguro de salud?",
          [
            "el Estado, con los patrones",
            "solamente los patrones",
            "los obreros y los patrones"
          ],
          "los obreros y los patrones"
        ]
      ],
      "vf": [
        [
          "1883 hat der Reichstag die Krankenversicherung beschlossen.",
          "richtig"
        ],
        [
          "Bismarck hat die Sozialdemokraten gemocht.",
          "falsch",
          "Otto von Bismarck hat die Sozialdemokraten nicht gemocht"
        ],
        [
          "Bismarck hat Fabriken gekauft.",
          "steht nicht im Text"
        ],
        [
          "Deutschland hat heute noch eine Krankenversicherung.",
          "richtig"
        ],
        [
          "1880 haben die Arbeiter zwölf Stunden am Tag gearbeitet.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los participios del Perfekt con haben",
        "targets": [
          "gemocht",
          "verboten",
          "gewählt",
          "gehabt",
          "beschlossen",
          "bezahlt",
          "funktioniert",
          "gewonnen",
          "überlebt"
        ]
      }
    },
    {
      "id": "w-11b",
      "week": 11,
      "n": 20,
      "level": "A2",
      "emoji": "📦",
      "title": "Wer hat mein Paket?",
      "tema": "vida",
      "grammar": "el Perfekt con haben (hat geklingelt, hat genommen, habe gefragt)",
      "text": "Am Montag hat der Postbote geklingelt, aber Clara hat gearbeitet. Am Abend hat sie einen Zettel gefunden: «Ihr Nachbar hat das Paket angenommen.» Welcher Nachbar? Das hat der Postbote nicht geschrieben.\n\nClara hat zuerst im ersten Stock gefragt. Herr Kaya hat das Paket nicht gesehen, aber er hat Tee gemacht. Im zweiten Stock hat Olga viel erzählt und Kuchen gebracht. Im dritten Stock hat ein Student Musik gemacht, und Clara hat eine Stunde zugehört.\n\nIm vierten Stock hat eine Frau gelacht: «Ich habe Ihr Paket!»\n\nDrei Jahre hat Clara hier gewohnt, und an einem Abend hat sie alle Nachbarn kennengelernt. Im Paket? Nur eine Lampe. Clara hat sie nie gebraucht.",
      "gloss": {
        "paket": "paquete",
        "postbote": "cartero",
        "geklingelt": "tocado el timbre",
        "zettel": "papelito",
        "angenommen": "recibido (en nombre de otro)",
        "welcher": "qué, cuál",
        "zuerst": "primero",
        "ersten": "primer",
        "zweiten": "segundo",
        "dritten": "tercer",
        "vierten": "cuarto",
        "stock": "piso",
        "erzählt": "contado",
        "gebracht": "traído",
        "stunde": "hora",
        "zugehört": "escuchado",
        "gelacht": "reído",
        "kennengelernt": "conocido",
        "nie": "nunca",
        "gewohnt": "vivido",
        "gebraucht": "necesitado, usado",
        "nur": "solo",
        "nachbar": "vecino",
        "nachbarn": "vecinos",
        "student": "estudiante",
        "einem": "(an einem Abend: en una noche)"
      },
      "questions": [
        [
          "¿Por qué Clara va piso por piso?",
          [
            "porque el cartero se equivocó de edificio",
            "porque el papelito no dice qué vecino lo tiene",
            "porque quiere invitar a todos los vecinos"
          ],
          "porque el papelito no dice qué vecino lo tiene"
        ],
        [
          "¿Qué pasa en el tercer piso?",
          [
            "Clara come torta",
            "nadie le abre a Clara",
            "Clara se queda oyendo música"
          ],
          "Clara se queda oyendo música"
        ],
        [
          "¿Qué fue lo mejor de esa noche?",
          [
            "conocer a los vecinos",
            "recuperar la lámpara",
            "terminar el trabajo"
          ],
          "conocer a los vecinos"
        ]
      ],
      "vf": [
        [
          "Der Postbote hat am Montag geklingelt.",
          "richtig"
        ],
        [
          "Herr Kaya hat das Paket angenommen.",
          "falsch",
          "Herr Kaya hat das Paket nicht gesehen"
        ],
        [
          "Die Lampe hat 50 Euro gekostet.",
          "steht nicht im Text"
        ],
        [
          "Clara hat drei Jahre hier gewohnt.",
          "richtig"
        ],
        [
          "Der Student hat Gitarre gespielt.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que cierran la frase en pasado",
        "targets": [
          "geklingelt",
          "gearbeitet",
          "gefunden",
          "angenommen",
          "geschrieben",
          "gefragt",
          "gesehen",
          "gemacht",
          "erzählt",
          "gebracht",
          "zugehört",
          "gelacht",
          "gewohnt",
          "kennengelernt",
          "gebraucht"
        ]
      }
    },
    {
      "id": "w-12",
      "week": 12,
      "n": 21,
      "level": "A2",
      "emoji": "⛵",
      "title": "Die Königin der Hanse",
      "tema": "historia",
      "grammar": "el Perfekt con sein (sind gefahren) y war / hatte",
      "text": "Im Mittelalter war Lübeck die «Königin der Hanse». Die Hanse war kein Staat: sie war ein Bund von Städten und Kaufleuten. Sie hatte keinen König, aber sie hatte Schiffe, die Koggen.\n\nDie Kaufleute sind weit gereist. Sie sind nach London, Brügge, Bergen und Nowgorod gefahren. Aus Bergen ist Stockfisch gekommen, aus Nowgorod Pelz und Wachs. Salz aus Lüneburg ist über Lübeck nach Norden gegangen.\n\n1669 war der letzte Hansetag. Danach ist die Hanse verschwunden. Aber auf den Autos aus Hamburg steht noch heute HH: Hansestadt Hamburg.",
      "gloss": {
        "mittelalter": "Edad Media",
        "königin": "reina",
        "staat": "Estado",
        "bund": "liga",
        "könig": "rey",
        "koggen": "cocas (barcos de la Hansa)",
        "stockfisch": "bacalao seco",
        "pelz": "pieles",
        "wachs": "cera",
        "salz": "sal",
        "norden": "Norte",
        "letzte": "último",
        "hansetag": "asamblea de la Hansa",
        "verschwunden": "desaparecido",
        "hansestadt": "ciudad hanseática"
      },
      "questions": [
        [
          "¿Qué pasó en 1669?",
          [
            "el último viaje de los barcos",
            "la última reunión de la Hansa",
            "la elección del rey de la Hansa"
          ],
          "la última reunión de la Hansa"
        ],
        [
          "¿Qué llegaba de Novgorod?",
          [
            "pieles y cera",
            "bacalao y sal",
            "cera y bacalao"
          ],
          "pieles y cera"
        ],
        [
          "¿Qué quiere decir HH en los autos de Hamburgo?",
          [
            "Hafenstadt Hamburg",
            "Hansestadt Hamburg",
            "Hauptstadt Hamburg"
          ],
          "Hansestadt Hamburg"
        ]
      ],
      "vf": [
        [
          "Die Hanse hatte mehr als tausend Schiffe.",
          "steht nicht im Text"
        ],
        [
          "Die Kaufleute sind nach London gefahren.",
          "richtig"
        ],
        [
          "Eine Kogge war sehr teuer.",
          "steht nicht im Text"
        ],
        [
          "Aus Nowgorod ist Stockfisch gekommen.",
          "falsch",
          "Aus Bergen ist Stockfisch gekommen"
        ],
        [
          "Kaufleute aus London sind nach Lübeck gefahren.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá war / hatte y los participios del Perfekt con sein",
        "targets": [
          "war",
          "hatte",
          "gereist",
          "gefahren",
          "gekommen",
          "gegangen",
          "verschwunden"
        ]
      }
    },
    {
      "id": "w-12b",
      "week": 12,
      "n": 22,
      "level": "A2",
      "emoji": "🚆",
      "title": "Ein Zug, zwei Züge",
      "tema": "vida",
      "grammar": "el Perfekt con sein (bin gefahren, ist gekommen) y war / hatte",
      "text": "Letztes Jahr ist Diego mit dem Zug von Berlin nach Köln gefahren. Der Zug war lang, und Diego hatte Hunger. Er ist aufgestanden und hat im Zug ein Brötchen gegessen. Seine Tasche ist in Wagen 23 geblieben.\n\nIn Hamm ist etwas passiert: Aus einem Zug sind zwei geworden! Ein Teil ist nach Köln gefahren, der andere nach Düsseldorf. Diego war im falschen Teil. Seine Tasche ist allein nach Köln gereist.\n\nIn Düsseldorf ist er sofort ausgestiegen und hat die Bahn angerufen. Eine Frau in Wagen 23 hatte die Tasche schon.\n\nEine Stunde später ist Diego in Köln angekommen. Die Frau war noch da, mit der Tasche. «Das ist mir auch schon passiert», hat sie gesagt.",
      "gloss": {
        "wagen": "vagón",
        "tasche": "bolso",
        "teil": "parte",
        "andere": "otra",
        "falschen": "equivocada",
        "einem": "un",
        "geworden": "(sind geworden: se hicieron)",
        "gereist": "viajado",
        "sofort": "enseguida",
        "ausgestiegen": "bajado",
        "später": "después",
        "noch": "todavía",
        "mir": "a mí",
        "allein": "solo",
        "bahn": "empresa de trenes",
        "gesagt": "dicho",
        "etwas": "algo",
        "stunde": "hora",
        "angerufen": "llamado por teléfono",
        "aufgestanden": "levantado",
        "schon": "ya"
      },
      "questions": [
        [
          "¿Por qué se levanta Diego?",
          [
            "porque tiene hambre",
            "porque llegó a su estación",
            "porque busca su bolso"
          ],
          "porque tiene hambre"
        ],
        [
          "¿Qué pasa en Hamm?",
          [
            "el tren se rompe",
            "el tren se divide en dos",
            "Diego baja a comprar"
          ],
          "el tren se divide en dos"
        ],
        [
          "¿Quién tiene el bolso?",
          [
            "un empleado del tren",
            "la policía de Colonia",
            "una pasajera del vagón 23"
          ],
          "una pasajera del vagón 23"
        ]
      ],
      "vf": [
        [
          "Diego ist in Wagen 23 geblieben.",
          "falsch",
          "Er ist aufgestanden und hat im Zug ein Brötchen gegessen. Seine Tasche ist in Wagen 23 geblieben."
        ],
        [
          "Diego war zuerst in Düsseldorf und dann in Köln.",
          "richtig"
        ],
        [
          "Die Tasche war sehr teuer.",
          "steht nicht im Text"
        ],
        [
          "Die Tasche ist nach Köln gefahren.",
          "richtig"
        ],
        [
          "Diego hat in Köln Freunde besucht.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que hicieron el pasado con sein",
        "targets": [
          "gefahren",
          "aufgestanden",
          "geblieben",
          "passiert",
          "geworden",
          "gereist",
          "ausgestiegen",
          "angekommen"
        ]
      }
    },
    {
      "id": "w-13",
      "week": 13,
      "n": 23,
      "level": "A2",
      "emoji": "👑",
      "title": "Wem gehören die Länder?",
      "tema": "historia",
      "grammar": "el dativo: artículos, pronombres (ihr) y verbos con dativo (gehören, gefallen, helfen)",
      "text": "Wien, 1740. Kaiser Karl VI. ist tot. Er hat keinen Sohn, und seine Länder gehören jetzt seiner Tochter: Maria Theresia ist 23 Jahre alt.\n\nDas gefällt vielen Fürsten nicht. Friedrich II. von Preußen nimmt ihr Schlesien weg. Aber die Ungarn helfen ihr, und Maria Theresia behält Österreich, Ungarn und Böhmen.\n\nSie hat sechzehn Kinder. Sie sucht ihren Töchtern Männer in ganz Europa: Marie Antoinette heiratet 1770 Ludwig, den Dauphin von Frankreich.\n\n1774 gibt sie dem Land eine Reform: die Schulpflicht. Kinder müssen sechs Jahre in die Schule gehen. Die Schule gehört jetzt nicht nur den Reichen: sie gehört allen Kindern. Maria Theresia stirbt 1780.",
      "gloss": {
        "kaiser": "emperador",
        "tot": "muerto",
        "fürsten": "príncipes",
        "weg": "(nimmt weg: quita)",
        "behält": "conserva",
        "ganz": "toda",
        "dauphin": "heredero del trono",
        "reform": "reforma",
        "schulpflicht": "escuela obligatoria",
        "reichen": "ricos",
        "stirbt": "muere"
      },
      "questions": [
        [
          "¿Por qué las tierras pasan a Maria Theresia?",
          [
            "porque los príncipes están de acuerdo",
            "porque se casa con un heredero francés",
            "porque el padre no tiene hijos varones"
          ],
          "porque el padre no tiene hijos varones"
        ],
        [
          "¿Quién la ayuda?",
          [
            "los franceses",
            "los húngaros",
            "los prusianos"
          ],
          "los húngaros"
        ],
        [
          "¿Con qué tierras se queda María Teresa?",
          [
            "con Austria, Silesia y Prusia",
            "con Austria, Hungría y Bohemia",
            "con Hungría, Silesia y Francia"
          ],
          "con Austria, Hungría y Bohemia"
        ]
      ],
      "vf": [
        [
          "Maria Theresia hat sechzehn Kinder.",
          "richtig"
        ],
        [
          "Friedrich II. hilft Maria Theresia.",
          "falsch",
          "Friedrich II. von Preußen nimmt ihr Schlesien weg"
        ],
        [
          "Maria Theresia spricht gut Französisch.",
          "steht nicht im Text"
        ],
        [
          "Schlesien gehört jetzt Friedrich II.",
          "richtig"
        ],
        [
          "Marie Antoinette ist die Schwester von Maria Theresia.",
          "falsch",
          "Sie sucht ihren Töchtern Männer in ganz Europa: Marie Antoinette heiratet 1770 Ludwig"
        ]
      ],
      "hunt": {
        "label": "Tocá los dativos: el pronombre, o la palabra que va delante del sustantivo (el sustantivo no)",
        "targets": [
          "seiner",
          "vielen",
          "ihr",
          "ihren",
          "dem",
          "den",
          "allen"
        ],
        "skip": [
          "den dauphin"
        ]
      }
    },
    {
      "id": "w-13b",
      "week": 13,
      "n": 24,
      "level": "A2",
      "emoji": "🏺",
      "title": "Die Vase reist",
      "tema": "vida",
      "grammar": "el dativo: dem, der, ihr, ihm, y verbos como schenken, gefallen, danken",
      "text": "Oma Inés schenkt ihrer Enkelin Clara eine Vase. Clara dankt ihr, aber die Vase gefällt ihr nicht. Sie ist groß, grün und hat Augen.\n\nIm Mai hat Claras Tante Geburtstag. Clara schenkt der Tante die Vase. Die Tante sagt: «Wie schön!» Aber sie gefällt auch ihr nicht. Im Juli gibt sie die Vase dem Nachbarn. Der Nachbar gibt sie seiner Lehrerin, und die Lehrerin schenkt sie einem Freund.\n\nIm Dezember feiert Oma Inés Geburtstag. Alle gratulieren ihr. Ein Freund bringt ihr ein Paket. Oma Inés macht es auf und ist glücklich:\n\n«So eine Vase! Die gefällt mir! Genau so eine habe ich im März meiner Clara geschenkt.»\n\nClara sagt nichts. Der Tante ist sehr heiß.",
      "gloss": {
        "vase": "florero",
        "enkelin": "nieta",
        "augen": "ojos",
        "genau": "exactamente (genau so eine: una igualita)",
        "paket": "paquete",
        "macht": "(macht auf: abre)",
        "auf": "(macht auf: abre)",
        "glücklich": "feliz",
        "heiß": "(der Tante ist heiß: a la tía le da calor)",
        "tante": "tía",
        "nichts": "nada",
        "alle": "todos",
        "nachbarn": "vecino",
        "grün": "verde",
        "claras": "de Clara",
        "feiert": "festeja",
        "bringt": "trae"
      },
      "questions": [
        [
          "¿Por qué Clara regala el florero?",
          [
            "porque es muy caro",
            "porque se está por mudar",
            "porque no le gusta"
          ],
          "porque no le gusta"
        ],
        [
          "¿Quién se lo regala a la abuela en diciembre?",
          [
            "un amigo",
            "su nieta",
            "la tía de Clara"
          ],
          "un amigo"
        ],
        [
          "¿Qué no sabe la abuela?",
          [
            "que Clara lo rompió",
            "que es el mismo florero",
            "que la tía no vino"
          ],
          "que es el mismo florero"
        ]
      ],
      "vf": [
        [
          "Der Tante gefällt die Vase.",
          "falsch",
          "Aber sie gefällt auch ihr nicht."
        ],
        [
          "Oma Inés gefällt die Vase.",
          "richtig"
        ],
        [
          "Die Vase kommt aus Italien.",
          "steht nicht im Text"
        ],
        [
          "Die Tante hat im Juli Geburtstag.",
          "falsch",
          "Im Mai hat Claras Tante Geburtstag."
        ],
        [
          "Der Nachbar ist Lehrer.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras en dativo (a quién), menos *der*",
        "targets": [
          "ihrer",
          "ihr",
          "dem",
          "seiner",
          "einem",
          "mir",
          "meiner"
        ]
      }
    },
    {
      "id": "w-14",
      "week": 14,
      "n": 25,
      "level": "A2",
      "emoji": "⛪",
      "title": "Ein Parlament in der Kirche",
      "tema": "política",
      "grammar": "las preposiciones de dos casos (in, auf, über, vor, hinter) y stellen / stehen, setzen / sitzen, hängen",
      "text": "Frankfurt, 18. Mai 1848. In vielen Städten gibt es Revolutionen, und jetzt hat Deutschland ein Parlament. Aber wohin gehen die Abgeordneten? In die Paulskirche: Dort ist viel Platz.\n\nEine Kirche ist kein Parlament. Der Altar muss weg. Vor die Wand stellt man einen Tisch für den Präsidenten, und über den Tisch hängt man ein Bild. Die Frau auf dem Bild hat eine Fahne und ein Schwert: Sie heißt Germania und ist das Symbol für Deutschland. Die Orgel sieht man nicht mehr, sie ist hinter dem Bild. Auf der Galerie sitzen die Zuschauer.\n\nUnd wo sitzen die Abgeordneten? Links sitzen die Demokraten: Viele wollen eine Republik. Rechts sitzen die Konservativen, und in der Mitte sitzen die Liberalen.\n\nAm Abend gehen sie ins Gasthaus oder ins Café. Die Demokraten gehen in den «Deutschen Hof», die Konservativen ins «Café Milani», viele Liberale ins «Casino». Parteien gibt es noch nicht. Darum heißen die Gruppen wie ihre Lokale.\n\n1849 möchte das Parlament dem König von Preußen die Krone geben. Der König sagt Nein, und bald ist das Parlament am Ende. Aber noch heute sitzen die Parteien im Bundestag links, rechts oder in der Mitte.",
      "gloss": {
        "revolutionen": "revoluciones",
        "abgeordneten": "diputados",
        "altar": "altar",
        "weg": "afuera (muss weg: hay que sacarlo)",
        "fahne": "bandera",
        "schwert": "espada",
        "symbol": "símbolo",
        "darum": "por eso",
        "orgel": "órgano (de iglesia)",
        "galerie": "galería, balcón interior",
        "zuschauer": "espectadores",
        "demokraten": "demócratas",
        "republik": "república",
        "konservativen": "conservadores",
        "liberalen": "liberales",
        "liberale": "liberales",
        "mitte": "centro",
        "parlament": "parlamento",
        "platz": "lugar",
        "kirche": "iglesia",
        "parteien": "partidos políticos",
        "gruppen": "grupos",
        "gasthaus": "fonda",
        "lokale": "bares, locales",
        "krone": "corona",
        "könig": "rey",
        "ende": "(am Ende sein: estar terminado)"
      },
      "questions": [
        [
          "¿Por qué el parlamento va a la Paulskirche?",
          [
            "porque no tiene altar",
            "porque tiene mucho lugar",
            "porque queda en el centro"
          ],
          "porque tiene mucho lugar"
        ],
        [
          "¿Qué tapa el cuadro de Germania?",
          [
            "el altar",
            "la galería",
            "el órgano"
          ],
          "el órgano"
        ],
        [
          "¿Qué hace que ese parlamento se termine pronto?",
          [
            "el rey de Prusia rechaza la corona",
            "los conservadores dejan la iglesia",
            "los partidos no eligen presidente"
          ],
          "el rey de Prusia rechaza la corona"
        ]
      ],
      "vf": [
        [
          "Die Konservativen sitzen in der Kirche links.",
          "falsch",
          "Rechts sitzen die Konservativen"
        ],
        [
          "Das Bild hängt über dem Tisch.",
          "richtig"
        ],
        [
          "Der Präsident kommt aus Berlin.",
          "steht nicht im Text"
        ],
        [
          "1848 gibt es in Deutschland schon Parteien.",
          "falsch",
          "Parteien gibt es noch nicht"
        ],
        [
          "Der König von Preußen möchte die Krone.",
          "falsch",
          "Der König sagt Nein"
        ]
      ],
      "hunt": {
        "label": "Tocá las preposiciones de dos casos, solas o pegadas al artículo",
        "targets": [
          "in",
          "ins",
          "im",
          "am",
          "auf",
          "über",
          "vor",
          "hinter"
        ]
      }
    },
    {
      "id": "w-14b",
      "week": 14,
      "n": 26,
      "level": "A2",
      "emoji": "🔑",
      "title": "Der Schlüssel ist im Karton",
      "tema": "vida",
      "grammar": "in, auf, unter, an con «está» y «va»; stellen, legen, hängen y liegen",
      "text": "Am Samstag ist Diego umgezogen. In Deutschland macht man das oft ohne Firma: Man ruft Freunde an, und am Ende gibt es Pizza.\n\nUm neun stehen acht Freunde vor der Tür. Tom trägt die Lampen in den Hof, Lena stellt die Stühle neben das Auto, und Jonas legt den Teppich auf das Autodach. Auf jedem Karton steht ein Wort: «Küche», «Bad», «Bücher». Um zwölf ist die alte Wohnung leer.\n\nVor dem neuen Haus sucht Diego den Schlüssel. Er liegt nicht in der Jacke, er hängt nicht an der Tasche, und unter dem Sitz liegt er auch nicht.\n\n«Ich habe ihn heute Morgen in einen Karton gelegt», sagt Diego leise.\n\n«In welchen?»\n\n«In den Karton mit den Büchern.»\n\nEs gibt elf Kartons mit Büchern. Acht Freunde setzen sich auf die Straße, machen alle Kartons auf und lesen. Um drei findet Lena den Schlüssel. Er liegt zwischen zwei Seiten in einem Krimi.\n\n«Warte», sagt sie. «Ich möchte erst das Ende lesen.»",
      "gloss": {
        "firma": "empresa",
        "trägt": "lleva, carga",
        "autodach": "techo del auto",
        "ohne": "sin",
        "oft": "muchas veces",
        "sich": "(setzen sich: se sientan)",
        "jedem": "cada",
        "leer": "vacío",
        "sitz": "asiento",
        "leise": "bajito",
        "welchen": "cuál",
        "findet": "encuentra",
        "krimi": "novela policial",
        "erst": "primero",
        "ende": "final",
        "zwischen": "entre",
        "auf": "sobre (machen auf: abren)",
        "freunde": "amigos",
        "straße": "calle",
        "steht": "está parado (auf dem Karton steht: en la caja dice)",
        "wort": "palabra"
      },
      "questions": [
        [
          "¿Cómo se hace una mudanza típica, según el texto?",
          [
            "con amigos, y después pizza",
            "con una empresa, y sin ayudar",
            "en varios días, de a poco"
          ],
          "con amigos, y después pizza"
        ],
        [
          "¿Por qué no pueden entrar en la casa nueva?",
          [
            "porque la llave quedó en la casa vieja",
            "porque la llave quedó en una caja",
            "porque la llave es de otra puerta"
          ],
          "porque la llave quedó en una caja"
        ],
        [
          "¿Por qué Lena pide que esperen?",
          [
            "porque quiere comer primero",
            "porque está cansada de cargar cajas",
            "porque quiere saber cómo termina el libro"
          ],
          "porque quiere saber cómo termina el libro"
        ]
      ],
      "vf": [
        [
          "Jonas legt den Teppich auf das Auto.",
          "richtig"
        ],
        [
          "Die neue Wohnung ist im dritten Stock.",
          "steht nicht im Text"
        ],
        [
          "Diego findet den Schlüssel in der Jacke.",
          "falsch",
          "Er liegt nicht in der Jacke"
        ],
        [
          "Es gibt elf Kartons mit Büchern.",
          "richtig"
        ],
        [
          "Lena hat viele Krimis zu Hause.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos de poner y de estar",
        "targets": [
          "stehen",
          "stellt",
          "legt",
          "steht",
          "liegt",
          "hängt",
          "gelegt",
          "setzen"
        ]
      }
    },
    {
      "id": "w-15",
      "week": 15,
      "n": 27,
      "level": "A2",
      "emoji": "👗",
      "title": "Wer macht die Mode?",
      "tema": "sociología",
      "grammar": "el adjetivo entre el artículo definido (o dieser, welcher) y el sustantivo: das neue Kleid, den alten Mantel",
      "text": "Berlin, um 1900. Georg Simmel hält an der Universität Vorlesungen, und der Saal ist immer voll. Aber ein Gehalt hat er nicht: Seine Familie ist jüdisch, und das gefällt den konservativen Kollegen nicht.\n\n1905 schreibt er ein Buch über die Mode. Warum trägt man in diesem Jahr den engen Rock und im nächsten den weiten? Der enge Rock ist nicht bequem, und der weite ist nicht praktisch. Simmel sagt: Darum geht es nicht.\n\nDie Mode beginnt oben, bei den reichen Familien. Die reiche Frau kauft das neue Kleid und zeigt damit ihren Platz in der Gesellschaft. Die Nachbarin sieht das neue Kleid und möchte auch so aussehen. Sie kauft den gleichen Rock und die gleichen Schuhe. Und dann? Dann gefällt der reichen Frau das Kleid nicht mehr, und sie sucht die nächste Mode. So beginnt das alte Spiel noch einmal.\n\nUnd der Mann ohne Mode? Er trägt immer den alten Mantel. Ist er frei? Nein: Auch er schaut zuerst auf die Mode und macht dann das Gegenteil.\n\nWelchen Pullover trägst du heute? Und wer hat diese Farbe gewählt: du oder die Mode?",
      "gloss": {
        "mode": "moda",
        "schaut": "mira",
        "hält": "(Vorlesungen halten: dar clases)",
        "vorlesungen": "clases en la universidad",
        "saal": "sala",
        "voll": "llena",
        "gehalt": "sueldo",
        "jüdisch": "judía",
        "konservativen": "conservadores",
        "kollegen": "colegas",
        "weiten": "ancho",
        "weite": "ancho",
        "praktisch": "práctico",
        "darum": "(darum geht es nicht: no se trata de eso)",
        "reichen": "rica, ricas",
        "reiche": "rica",
        "damit": "con eso",
        "gesellschaft": "sociedad",
        "gleichen": "mismo, mismos",
        "nächste": "siguiente",
        "nächsten": "que viene",
        "ohne": "sin",
        "gegenteil": "contrario",
        "frei": "libre",
        "familie": "familia",
        "familien": "familias",
        "warum": "por qué",
        "beginnt": "empieza",
        "bei": "en, entre",
        "platz": "lugar",
        "nachbarin": "vecina",
        "aussehen": "verse",
        "einmal": "(noch einmal: otra vez)",
        "gewählt": "elegido"
      },
      "questions": [
        [
          "¿Por qué Simmel no tiene sueldo?",
          [
            "porque no tiene alumnos",
            "porque su familia es judía",
            "porque su familia es rica"
          ],
          "porque su familia es judía"
        ],
        [
          "¿Qué dice Simmel de la pollera angosta y de la ancha?",
          [
            "que la comodidad no importa",
            "que la angosta es cómoda",
            "que la ancha es más práctica"
          ],
          "que la comodidad no importa"
        ],
        [
          "¿Por qué el hombre del sobretodo viejo tampoco es libre?",
          [
            "porque mira la moda y hace lo mismo",
            "porque quiere parecerse a las familias ricas",
            "porque mira la moda y hace lo contrario"
          ],
          "porque mira la moda y hace lo contrario"
        ]
      ],
      "vf": [
        [
          "Simmel schreibt 1905 ein Buch über die Mode.",
          "richtig"
        ],
        [
          "Die Mode beginnt bei der Nachbarin.",
          "falsch",
          "Die Mode beginnt oben, bei den reichen Familien"
        ],
        [
          "Simmel trägt gern den schwarzen Mantel.",
          "steht nicht im Text"
        ],
        [
          "Reiche Frauen tragen die neue Mode zuerst.",
          "richtig"
        ],
        [
          "Simmel sagt: Der Mann ohne Mode ist frei.",
          "falsch",
          "Ist er frei? Nein: Auch er schaut zuerst auf die Mode"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos con terminación que van después del artículo (también si falta el sustantivo)",
        "targets": [
          "konservativen",
          "engen",
          "weiten",
          "enge",
          "weite",
          "reichen",
          "reiche",
          "neue",
          "gleichen",
          "nächste",
          "nächsten",
          "alte",
          "alten"
        ]
      }
    },
    {
      "id": "w-15b",
      "week": 15,
      "n": 28,
      "level": "A2",
      "emoji": "🧥",
      "title": "Der grüne Mantel",
      "tema": "vida",
      "grammar": "el adjetivo detrás de der, die, das y dieser (der grüne Mantel, in der linken Tasche)",
      "text": "Jeden Sonntag gibt es in Köln einen Flohmarkt. Clara sucht einen Mantel für den Winter. Der schwarze Mantel ist zu eng, und die braune Jacke ist zu kurz. Dann sieht sie den grünen Mantel.\n\n«Welche Größe hat dieser Mantel?», fragt Clara.\n\n«Die richtige», sagt der alte Mann. «Zwanzig Euro.»\n\nDer Mantel passt, und die grüne Farbe steht ihr gut. Zu Hause findet Clara in der linken Tasche eine alte Kinokarte: 12. März 1987, Reihe 7, Platz 14. In der rechten Tasche liegt noch eine Karte: Reihe 7, Platz 15.\n\nZwei Karten! Wer hat den grünen Mantel getragen? Und wer war die andere Person?\n\nAm nächsten Sonntag bringt Clara dem alten Mann die zwei Karten. Er sieht die kleinen Zettel lange an.\n\n«Das ist der Mantel von meiner Frau», sagt er. «An diesem Abend habe ich sie kennengelernt. Der Film war schlecht.» Er lacht. «Den Mantel behalten Sie. Aber die alten Karten möchte ich gern haben.»",
      "gloss": {
        "flohmarkt": "feria de cosas usadas",
        "jeden": "cada",
        "richtige": "(die richtige: el que va)",
        "kinokarte": "entrada de cine",
        "karte": "entrada",
        "karten": "entradas",
        "reihe": "fila",
        "platz": "asiento",
        "linken": "izquierdo",
        "rechten": "derecho",
        "getragen": "usado",
        "kennengelernt": "conocido",
        "andere": "otra",
        "person": "persona",
        "nächsten": "siguiente",
        "zettel": "papelitos",
        "lacht": "se ríe",
        "behalten": "quédese con",
        "schlecht": "mala",
        "winter": "invierno",
        "alte": "vieja",
        "dann": "entonces",
        "findet": "encuentra",
        "bringt": "lleva"
      },
      "questions": [
        [
          "¿Qué encuentra Clara en los bolsillos?",
          [
            "una carta y veinte euros",
            "dos entradas de cine",
            "una foto de 1987"
          ],
          "dos entradas de cine"
        ],
        [
          "¿De quién era el tapado?",
          [
            "de la madre del vendedor",
            "de una clienta del vendedor",
            "de la mujer del vendedor"
          ],
          "de la mujer del vendedor"
        ],
        [
          "¿Con qué se queda el hombre?",
          [
            "con las entradas",
            "con el tapado",
            "con la plata y nada más"
          ],
          "con las entradas"
        ]
      ],
      "vf": [
        [
          "Der schwarze Mantel passt Clara gut.",
          "falsch",
          "Der schwarze Mantel ist zu eng"
        ],
        [
          "Der Mantel kostet zwanzig Euro.",
          "richtig"
        ],
        [
          "Der Film kommt aus Italien.",
          "steht nicht im Text"
        ],
        [
          "Der alte Mann möchte die Karten haben.",
          "richtig"
        ],
        [
          "Die Frau von dem alten Mann hat den Film schön gefunden.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos que llevan terminación",
        "targets": [
          "schwarze",
          "braune",
          "richtige",
          "andere",
          "grünen",
          "grüne",
          "alte",
          "linken",
          "rechten",
          "alten",
          "kleinen",
          "nächsten"
        ]
      }
    },
    {
      "id": "w-16",
      "week": 16,
      "n": 29,
      "level": "A2",
      "emoji": "🌋",
      "title": "Der kalte Sommer 1816",
      "tema": "historia",
      "grammar": "el comparativo y el superlativo (kälter als, so viel wie, der größte)",
      "text": "Indonesien, April 1815. Der Vulkan Tambora bricht aus. Es ist der größte Ausbruch in der modernen Geschichte. Asche und Gase steigen sehr hoch in den Himmel und bleiben lange dort.\n\nIn Europa kennt fast niemand den Vulkan. Aber der Sommer 1816 ist viel kälter und nasser als normal. In den Schweizer Bergen schneit es sogar im Juli.\n\nIn Württemberg ist die Ernte schlecht. 1817 kostet das Getreide fast dreimal so viel wie 1815. Am schlimmsten ist es für die Armen: Sie backen Brot mit Stroh und essen Gras. Viele Familien gehen nach Russland oder nach Amerika. Dort, hoffen sie, ist das Leben besser.\n\nDie Königin heißt Katharina. Sie ist jünger als der König und kennt die mächtigsten Leute in Europa: Zar Alexander ist ihr Bruder. Jetzt organisiert sie Suppe und Arbeit für die Armen.\n\n1818 gründet König Wilhelm in Hohenheim eine Schule für die Landwirtschaft. Heute ist sie eine Universität. Im gleichen Jahr gibt es in Cannstatt ein Fest für die Bauern. Die Bauern mit den schönsten Tieren bekommen einen Preis. Das Fest gibt es noch heute: Es ist kleiner als das Oktoberfest in München, aber fast so alt wie das Oktoberfest.",
      "gloss": {
        "vulkan": "volcán",
        "bricht": "(bricht aus: entra en erupción)",
        "ausbruch": "erupción",
        "modernen": "moderna",
        "asche": "ceniza",
        "gase": "gases",
        "steigen": "suben",
        "himmel": "cielo",
        "nasser": "más lluvioso (nass: mojado)",
        "sogar": "hasta, incluso",
        "ernte": "cosecha",
        "getreide": "cereal",
        "dreimal": "tres veces",
        "schlimmsten": "(am schlimmsten: lo peor)",
        "armen": "pobres",
        "gras": "pasto",
        "stroh": "paja",
        "hoffen": "esperan",
        "königin": "reina",
        "könig": "rey",
        "mächtigsten": "más poderosos",
        "zar": "zar",
        "organisiert": "organiza",
        "gründet": "funda",
        "landwirtschaft": "agricultura",
        "gleichen": "mismo",
        "bauern": "campesinos",
        "preis": "premio",
        "schlecht": "mala",
        "familien": "familias",
        "leben": "vida",
        "leute": "gente",
        "tieren": "animales",
        "fast": "casi"
      },
      "questions": [
        [
          "¿Qué comen los más pobres en Württemberg?",
          [
            "pan de cereal, y fruta",
            "pan con paja, y pasto",
            "carne de sus animales"
          ],
          "pan con paja, y pasto"
        ],
        [
          "¿Qué hace la reina Katharina?",
          [
            "organiza una fiesta anual para campesinos",
            "funda una escuela para los campesinos",
            "organiza sopa y trabajo para los pobres"
          ],
          "organiza sopa y trabajo para los pobres"
        ],
        [
          "¿Qué campesinos reciben un premio en la fiesta de Cannstatt?",
          [
            "los de los animales más lindos",
            "los de los animales más grandes",
            "los de la cosecha más grande"
          ],
          "los de los animales más lindos"
        ]
      ],
      "vf": [
        [
          "1817 ist das Getreide billiger als 1815.",
          "falsch",
          "1817 kostet das Getreide fast dreimal so viel wie 1815"
        ],
        [
          "Katharina ist jünger als der König.",
          "richtig"
        ],
        [
          "Heute gibt es das Fest in Cannstatt nicht mehr.",
          "falsch",
          "Das Fest gibt es noch heute"
        ],
        [
          "Der Sommer 1817 ist auch sehr kalt.",
          "steht nicht im Text"
        ],
        [
          "Das Fest in Cannstatt ist billiger als das Oktoberfest.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los comparativos y los superlativos (la palabra sola, sin am ni als)",
        "targets": [
          "größte",
          "kälter",
          "nasser",
          "schlimmsten",
          "besser",
          "jünger",
          "mächtigsten",
          "schönsten",
          "kleiner"
        ]
      }
    },
    {
      "id": "w-16b",
      "week": 16,
      "n": 30,
      "level": "A2",
      "emoji": "🌧️",
      "title": "Kein schlechtes Wetter",
      "tema": "vida",
      "grammar": "el comparativo y el superlativo (kälter als, so … wie, am schönsten) y el tiempo",
      "text": "Lucía kommt aus Salta und wohnt seit Januar in Hamburg. In Salta scheint die Sonne öfter, und der Himmel ist blauer. In Hamburg ist im Winter alles grau: der Himmel, das Wasser und die Mäntel. Um vier Uhr ist es schon dunkel.\n\n«Im Winter ist es hier nicht kälter als in den Bergen in Salta», sagt Lucía, «aber es ist nasser. Und der Wind ist stärker.»\n\nDie Hamburger sehen das anders. Es regnet, und auf der Straße gehen so viele Leute spazieren wie im Sommer. «Es gibt kein schlechtes Wetter», sagt ihr Nachbar. «Es gibt nur falsche Kleidung!»\n\nIm Februar kauft Lucía die beste Jacke im Geschäft. Sie ist teurer als die Miete in Salta, aber sie ist wärmer als drei Pullover.\n\nIm Mai passiert es dann. An einem Dienstag sind es plötzlich 22 Grad. Alle Menschen sind im Park, die Tage sind länger, und die Leute sind netter. Auch der Nachbar liegt in der Sonne.\n\n«Und jetzt?», fragt Lucía. «Ist das auch kein schlechtes Wetter?»\n\n«Zu heiß», sagt der Nachbar.",
      "gloss": {
        "scheint": "brilla",
        "spazieren": "(gehen spazieren: salen a caminar)",
        "dunkel": "oscuro",
        "bergen": "montañas",
        "stärker": "más fuerte",
        "anders": "de otra manera",
        "leute": "gente",
        "falsche": "equivocada",
        "kleidung": "ropa",
        "passiert": "pasa",
        "plötzlich": "de repente",
        "grad": "grados",
        "menschen": "personas",
        "nasser": "más húmedo",
        "schlechtes": "mal",
        "seit": "desde",
        "netter": "más amables",
        "nur": "solo",
        "grau": "gris",
        "geschäft": "negocio",
        "nachbar": "vecino",
        "öfter": "más seguido",
        "dann": "entonces",
        "mäntel": "tapados",
        "zu": "demasiado",
        "hamburger": "(die Hamburger: los de Hamburgo)",
        "alles": "todo",
        "blauer": "más azul"
      },
      "questions": [
        [
          "¿Qué hacen los de Hamburgo cuando llueve?",
          [
            "se quedan en su casa",
            "salen a caminar igual",
            "van a los negocios"
          ],
          "salen a caminar igual"
        ],
        [
          "¿Qué quiere decir la frase del vecino?",
          [
            "que en Hamburgo casi no llueve",
            "que la ropa ahí es muy cara",
            "que alcanza con abrigarse bien"
          ],
          "que alcanza con abrigarse bien"
        ],
        [
          "¿Por qué da risa el final?",
          [
            "porque el vecino se queja del calor",
            "porque el vecino sale con campera",
            "porque vuelve a llover"
          ],
          "porque el vecino se queja del calor"
        ]
      ],
      "vf": [
        [
          "In Hamburg ist es im Winter um vier Uhr hell.",
          "falsch",
          "Um vier Uhr ist es schon dunkel."
        ],
        [
          "In Salta ist die Sonne öfter da.",
          "richtig"
        ],
        [
          "Lucía arbeitet in einem Geschäft.",
          "steht nicht im Text"
        ],
        [
          "Die neue Jacke war billig.",
          "falsch",
          "Sie ist teurer als die Miete in Salta"
        ],
        [
          "Im Mai sind die Tage länger.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos que comparan",
        "targets": [
          "öfter",
          "blauer",
          "kälter",
          "nasser",
          "stärker",
          "beste",
          "teurer",
          "wärmer",
          "länger",
          "netter"
        ]
      }
    },
    {
      "id": "w-17",
      "week": 17,
      "n": 31,
      "level": "A2",
      "emoji": "🧼",
      "title": "Wasch dir die Hände!",
      "tema": "historia",
      "grammar": "los reflexivos en acusativo y en dativo (sich fragen, sich die Hände waschen) y sollen",
      "text": "Wien, 1846. Das große Krankenhaus hat zwei Kliniken für Geburten. In der ersten Klinik arbeiten Ärzte und Studenten, in der zweiten arbeiten Hebammen. In der ersten Klinik sterben viel mehr Mütter als in der zweiten: Sie bekommen Fieber und Schmerzen, und ein paar Tage später sind sie tot. Viele Frauen fürchten sich und möchten lieber in die zweite Klinik.\n\nDer junge Arzt Ignaz Semmelweis fragt sich: Was ist hier anders? 1847 verletzt ein Student bei einer Autopsie einen Arzt am Finger. Auch der Arzt bekommt Fieber und stirbt.\n\nJetzt versteht Semmelweis das Problem. Die Ärzte kommen oft direkt von den Toten zu den Müttern. Sie waschen sich die Hände nur mit Seife, und das ist nicht genug. Semmelweis sagt, alle sollen sich die Hände mit Chlorkalk waschen. 1848 stirbt in der ersten Klinik nur noch etwa eine von hundert Müttern.\n\nAber viele Kollegen ärgern sich. Sind die Ärzte schuld am Fieber? Das möchten sie nicht hören. 1850 geht Semmelweis aus Wien weg.\n\nHeute sagt jeder Arzt: Fühlst du dich krank? Dann ruh dich aus, und wasch dir die Hände!",
      "gloss": {
        "kliniken": "clínicas",
        "klinik": "clínica",
        "geburten": "partos",
        "hebammen": "parteras",
        "sterben": "mueren",
        "stirbt": "muere",
        "krankenhaus": "hospital",
        "paar": "(ein paar: unos pocos)",
        "hören": "oír",
        "tot": "muertas",
        "fürchten": "(fürchten sich: tienen miedo)",
        "anders": "distinto",
        "verletzt": "lastima, hiere",
        "autopsie": "autopsia",
        "finger": "dedo",
        "direkt": "directamente",
        "toten": "muertos",
        "seife": "jabón",
        "genug": "suficiente",
        "chlorkalk": "cal clorada (un desinfectante)",
        "etwa": "más o menos",
        "kollegen": "colegas",
        "ärgern": "(ärgern sich: se enojan)",
        "schuld": "(schuld sein an: tener la culpa de)",
        "weg": "(geht weg: se va)"
      },
      "questions": [
        [
          "¿Quiénes trabajan en la clínica donde mueren menos madres?",
          [
            "las parteras",
            "los estudiantes",
            "los médicos"
          ],
          "las parteras"
        ],
        [
          "¿Qué hace que Semmelweis entienda el problema?",
          [
            "la fiebre de un estudiante",
            "la muerte de un médico herido",
            "la muerte de una madre joven"
          ],
          "la muerte de un médico herido"
        ],
        [
          "¿Qué cambia Semmelweis en el lavado de manos?",
          [
            "se lavan dos veces con jabón",
            "se lavan antes de la autopsia",
            "se lavan con cal clorada"
          ],
          "se lavan con cal clorada"
        ]
      ],
      "vf": [
        [
          "Viele Frauen möchten lieber in die zweite Klinik.",
          "richtig"
        ],
        [
          "1848 sterben in der ersten Klinik mehr Mütter als 1846.",
          "falsch",
          "1848 stirbt in der ersten Klinik nur noch etwa eine von hundert Müttern"
        ],
        [
          "1850 geht Semmelweis aus Wien weg.",
          "richtig"
        ],
        [
          "Die zweite Klinik ist kleiner als die erste.",
          "steht nicht im Text"
        ],
        [
          "Nach einer Autopsie stirbt auch ein Arzt.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los pronombres reflexivos",
        "targets": [
          "sich",
          "dich",
          "dir"
        ]
      }
    },
    {
      "id": "w-17b",
      "week": 17,
      "n": 32,
      "level": "A2",
      "emoji": "🤒",
      "title": "Tee, Bett, Tee",
      "tema": "vida",
      "grammar": "los reflexivos (sich fühlen, sich ausruhen, sich die Hände waschen), wehtun y sollen",
      "text": "Seit Montag fühlt sich Sofía schlecht. Der Hals tut ihr weh, sie hat Husten, und ihr ist kalt. In Mendoza ist sie immer schnell zum Arzt gegangen und hat Tabletten bekommen.\n\nIn der Praxis sagt sie: «Ich habe mich erkältet. Was soll ich nehmen?»\n\nDer Arzt sieht sich den Hals an. «Sie haben kein Fieber. Trinken Sie Tee und ruhen Sie sich aus.»\n\n«Und welche Tabletten?»\n\n«Keine. Tee mit Honig. Und schlafen Sie viel.»\n\nZu Hause ruft Sofía ihre Mutter in Mendoza an. «Der Arzt sagt, ich soll mich ins Bett legen und Tee trinken», erzählt sie. «Fünf Minuten hat er sich Zeit genommen!»\n\n«Tee?», ruft die Mutter. «Das ist kein Arzt, das ist deine Oma!»\n\nSofía ärgert sich ein bisschen, aber sie macht sich einen Tee und legt sich hin. Am Freitag fühlt sie sich besser, und am Samstag ist sie wieder gesund.\n\nDer Zettel vom Arzt liegt auf dem Tisch. Sofía soll sich eine Woche ausruhen, und der Chef bezahlt sie auch in dieser Woche. Das findet ihre Mutter dann doch sehr gut.",
      "gloss": {
        "schlecht": "mal",
        "bekommen": "recibido",
        "honig": "miel",
        "ruft": "(ruft an: llama; ruft die Mutter: exclama)",
        "ärgert": "(ärgert sich: se enoja)",
        "zettel": "papel",
        "bezahlt": "le paga",
        "chef": "jefe",
        "doch": "(dann doch: al final sí)",
        "minuten": "minutos",
        "woche": "semana",
        "seit": "desde",
        "wieder": "otra vez",
        "schnell": "rápido",
        "welche": "qué",
        "gesund": "sana",
        "genommen": "tomado",
        "vom": "del",
        "tabletten": "pastillas",
        "husten": "tos",
        "bisschen": "(ein bisschen: un poco)"
      },
      "questions": [
        [
          "¿Qué le receta el médico a Sofía?",
          [
            "pastillas para la garganta",
            "un análisis de sangre",
            "té y descanso"
          ],
          "té y descanso"
        ],
        [
          "¿Qué piensa la madre del médico?",
          [
            "que cualquiera da ese consejo",
            "que hizo muy bien en no dar pastillas",
            "que tendría que ir a verlo ella"
          ],
          "que cualquiera da ese consejo"
        ],
        [
          "¿Qué le termina gustando a la madre?",
          [
            "que se curó con una pastilla",
            "que le paguen los días en casa",
            "que el médico fue a la casa"
          ],
          "que le paguen los días en casa"
        ]
      ],
      "vf": [
        [
          "Sofía hat hohes Fieber.",
          "falsch",
          "Sie haben kein Fieber."
        ],
        [
          "Am Samstag ist Sofía gesund.",
          "richtig"
        ],
        [
          "Der Arzt kommt aus Mendoza.",
          "steht nicht im Text"
        ],
        [
          "Sofía soll viel schlafen.",
          "richtig"
        ],
        [
          "Die Mutter arbeitet in einer Apotheke.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los «me» y «se» de esta semana",
        "targets": [
          "sich",
          "mich"
        ]
      }
    },
    {
      "id": "w-18",
      "week": 18,
      "n": 33,
      "level": "A2",
      "emoji": "🎓",
      "title": "Zwei Philosophen, eine Stunde",
      "tema": "filosofía",
      "grammar": "weil, dass y wenn (verbo al final) y denn",
      "text": "Berlin, 1820. Hegel ist der bekannteste Philosoph in Deutschland. Wenn er an der Universität spricht, ist der Saal voll.\n\nArthur Schopenhauer ist 32 Jahre alt und hat schon ein Buch mit 700 Seiten geschrieben, aber fast niemand kauft es. Jetzt darf er in Berlin Vorlesungen halten, und er kann die Stunde wählen. Er wählt genau die Stunde von Hegel. Warum? Er meint, dass Hegel ein Scharlatan ist. Und wahrscheinlich hofft er, dass die Studenten zu ihm kommen, wenn sie beide vergleichen können.\n\nAber es kommen nur wenige. Man weiß nicht genau, wie viele; in manchen Büchern steht, dass es fünf waren. Im Winter gibt es keine Vorlesung, weil zu wenige Studenten zu Schopenhauer wollen.\n\nSchopenhauer braucht kein Gehalt, denn er hat Geld von seinem Vater. Deshalb kann er später ganz offen schreiben, dass viele Professoren nicht für die Philosophie leben, sondern von der Philosophie.\n\nErst 1851 hat ein Buch von ihm Erfolg. Hegel kann das nicht mehr sehen, weil er schon zwanzig Jahre tot ist.\n\nUnd was meinst du? Hat man recht, wenn der Saal voll ist?",
      "gloss": {
        "philosoph": "filósofo",
        "bekannteste": "más conocido",
        "saal": "sala",
        "voll": "llena",
        "vorlesungen": "clases en la universidad",
        "vorlesung": "clase en la universidad",
        "halten": "(Vorlesungen halten: dar clases)",
        "scharlatan": "charlatán, farsante",
        "wahrscheinlich": "probablemente",
        "vergleichen": "comparar",
        "wenige": "pocos",
        "manchen": "algunos",
        "gehalt": "sueldo",
        "offen": "abiertamente",
        "fast": "casi",
        "wählen": "elegir",
        "wählt": "elige",
        "genau": "exactamente, justo",
        "beide": "a los dos",
        "leben": "viven",
        "professoren": "profesores",
        "philosophie": "filosofía",
        "erst": "recién",
        "erfolg": "éxito",
        "tot": "muerto"
      },
      "questions": [
        [
          "¿Qué piensa Schopenhauer de Hegel?",
          [
            "que es un gran filósofo",
            "que es un charlatán",
            "que vive de su padre"
          ],
          "que es un charlatán"
        ],
        [
          "¿Qué espera Schopenhauer cuando elige la hora de Hegel?",
          [
            "que los alumnos lo prefieran",
            "que Hegel vaya a escucharlo",
            "que la universidad le pague"
          ],
          "que los alumnos lo prefieran"
        ],
        [
          "¿Qué critica Schopenhauer de muchos profesores?",
          [
            "que viven para la filosofía",
            "que hablan mal de Hegel",
            "que viven de la filosofía"
          ],
          "que viven de la filosofía"
        ]
      ],
      "vf": [
        [
          "Schopenhauer hat Geld von seinem Vater.",
          "richtig"
        ],
        [
          "1820 kaufen viele Studenten das Buch von Schopenhauer.",
          "falsch",
          "aber fast niemand kauft es"
        ],
        [
          "Hegel findet, dass Schopenhauer recht hat.",
          "steht nicht im Text"
        ],
        [
          "Zu Schopenhauer kommen nicht viele Studenten.",
          "richtig"
        ],
        [
          "Schopenhauer bekommt 1851 viel Geld für sein Buch.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las conjunciones que dicen «que», «si» o «cuando», y «porque»",
        "targets": [
          "wenn",
          "dass",
          "weil",
          "denn"
        ]
      }
    },
    {
      "id": "w-18b",
      "week": 18,
      "n": 34,
      "level": "A2",
      "emoji": "🤝",
      "title": "Sie, Frau Brandt, oder du?",
      "tema": "vida",
      "grammar": "dass, weil, wenn y was, con el verbo al final",
      "text": "Nico arbeitet seit einem Monat in einem Büro in Leipzig. Mit den jungen Kollegen ist alles einfach: Alle sagen «du». Aber Frau Brandt ist sechzig, und Nico weiß nicht, was er sagen soll.\n\nEr sagt «Sie», weil sie älter ist. Er weiß, dass das nie falsch ist. In Deutschland bietet nur die ältere Person das «Du» an, und wenn ein junger Mann das macht, ist das ein bisschen unhöflich.\n\nIm Dezember gibt es ein Fest. Frau Brandt trinkt ein Glas Wein und sagt: «Wissen Sie, Nico, ich finde, dass wir ‹du› sagen können. Ich bin Renate.»\n\nNico freut sich, weil er jetzt richtig zum Team gehört.\n\nAber am Montag ist wieder alles anders. Frau Brandt sitzt im Büro und trinkt Kaffee. Sagt sie heute «du» oder «Sie»? Vielleicht hat sie es vergessen, weil es spät war. Nico wartet. Den ganzen Tag spricht er nicht mit ihr.\n\nUm fünf Uhr zieht Frau Brandt den Mantel an. «Nico», sagt sie, «ich hoffe, dass du morgen wieder mit mir sprichst.»",
      "gloss": {
        "einfach": "fácil",
        "bietet": "(bietet an: ofrece)",
        "person": "persona",
        "unhöflich": "descortés",
        "fest": "fiesta",
        "finde": "me parece",
        "freut": "(freut sich: se alegra)",
        "team": "equipo",
        "richtig": "de verdad",
        "vielleicht": "quizás",
        "vergessen": "olvidado",
        "ganzen": "(den ganzen Tag: todo el día)",
        "zieht": "(zieht an: se pone)",
        "hoffe": "espero",
        "nie": "nunca",
        "falsch": "incorrecto",
        "anders": "distinto",
        "nur": "solo",
        "renate": "Renate (nombre)",
        "kollegen": "compañeros",
        "wieder": "otra vez",
        "gehört": "pertenece",
        "monat": "mes",
        "büro": "oficina",
        "ältere": "mayor",
        "bisschen": "(ein bisschen: un poco)"
      },
      "questions": [
        [
          "¿Quién puede proponer el «du»?",
          [
            "el que llegó último",
            "cualquiera de los dos",
            "la persona mayor"
          ],
          "la persona mayor"
        ],
        [
          "¿Qué teme Nico el lunes?",
          [
            "que ella no se acuerde de lo que dijo",
            "que ella esté enojada con él",
            "que ella le pida más trabajo"
          ],
          "que ella no se acuerde de lo que dijo"
        ],
        [
          "¿Qué hace Nico para no equivocarse?",
          [
            "le escribe un mail formal",
            "no le habla en todo el día",
            "les pregunta a los otros"
          ],
          "no le habla en todo el día"
        ]
      ],
      "vf": [
        [
          "Nico sagt am Anfang «Sie» zu Frau Brandt.",
          "richtig"
        ],
        [
          "Frau Brandt heißt Renate.",
          "richtig"
        ],
        [
          "Frau Brandt hat drei Kinder.",
          "steht nicht im Text"
        ],
        [
          "Am Montag sagt Frau Brandt «Sie» zu Nico.",
          "falsch",
          "ich hoffe, dass du morgen wieder mit mir sprichst"
        ],
        [
          "Der Chef findet das «Du» nicht gut.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que mandan el verbo al final",
        "targets": [
          "was",
          "weil",
          "dass",
          "wenn"
        ]
      }
    },
    {
      "id": "w-19",
      "week": 19,
      "n": 35,
      "level": "A2",
      "emoji": "🧪",
      "title": "Kein sicherer Beruf",
      "tema": "sociología",
      "grammar": "el adjetivo después de ein / kein / sein y sin artículo (ein kleiner Saal, mit guter Arbeit)",
      "text": "München, 7. November 1917. Es ist Krieg. In einem kleinen Saal wartet ein junges Publikum: Studenten haben den Soziologen Max Weber eingeladen. Sein Thema ist «Wissenschaft als Beruf». Die Studenten suchen einen neuen Weg für ihr Leben. Sie hoffen, dass Weber ihnen eine klare Antwort gibt.\n\nAber Weber beginnt mit dem Geld. Ein junger Wissenschaftler in Amerika bekommt ein kleines, aber festes Gehalt. In Deutschland bekommt er zuerst gar kein Gehalt. Und auch mit guter Arbeit findet er vielleicht nie eine feste Stelle, weil der Zufall eine große Rolle spielt. Eine wissenschaftliche Karriere, sagt Weber, ist «ein wilder Hazard».\n\nDann kommt ein harter Satz: Ein guter Professor ist kein Prophet. Er kann den Studenten klares Denken beibringen, aber keinen neuen Glauben geben. Die Frage «Wie sollen wir leben?» muss jeder selbst beantworten.\n\nWarum geht man dann in die Wissenschaft? Nur mit echter Leidenschaft, meint Weber. Am Ende gibt er einen einfachen Rat: Macht eure tägliche Arbeit!\n\nDas ist vielleicht keine schöne Antwort. Aber es ist eine ehrliche Antwort, und man liest sie noch heute.",
      "gloss": {
        "krieg": "guerra",
        "saal": "sala",
        "publikum": "público",
        "soziologen": "sociólogo",
        "wissenschaft": "ciencia, vida académica",
        "klare": "clara",
        "klares": "claro",
        "wissenschaftler": "científico, académico",
        "festes": "fijo",
        "feste": "fijo, estable",
        "zufall": "azar",
        "rolle": "papel (eine Rolle spielen: jugar un papel)",
        "wissenschaftliche": "académica",
        "karriere": "carrera",
        "wilder": "salvaje",
        "hazard": "juego de azar (palabra de Weber)",
        "prophet": "profeta",
        "denken": "pensar (das Denken: el pensamiento)",
        "glauben": "fe",
        "beibringen": "enseñar",
        "beantworten": "contestar",
        "echter": "verdadera",
        "leidenschaft": "pasión",
        "rat": "consejo",
        "tägliche": "diario",
        "ehrliche": "honesta",
        "thema": "tema",
        "weg": "camino",
        "leben": "vida, vivir",
        "beginnt": "empieza",
        "vielleicht": "quizás",
        "harter": "duro",
        "satz": "frase",
        "selbst": "(jeder selbst: cada uno por su cuenta)",
        "professor": "profesor",
        "ende": "final",
        "einfachen": "simple"
      },
      "questions": [
        [
          "¿Cuánto cobra en América un académico joven?",
          [
            "nada, al principio",
            "poco, pero seguro",
            "mucho, si tiene suerte"
          ],
          "poco, pero seguro"
        ],
        [
          "Según Weber, ¿por qué un buen académico quizás no consigue un puesto fijo?",
          [
            "porque el azar pesa mucho",
            "porque le falta pasión",
            "porque el sueldo es bajo"
          ],
          "porque el azar pesa mucho"
        ],
        [
          "¿Qué hace falta para dedicarse a la ciencia, según Weber?",
          [
            "una creencia verdadera",
            "un puesto bien pagado",
            "una pasión verdadera"
          ],
          "una pasión verdadera"
        ]
      ],
      "vf": [
        [
          "In Deutschland bekommt ein junger Wissenschaftler zuerst ein gutes Gehalt.",
          "falsch",
          "In Deutschland bekommt er zuerst gar kein Gehalt"
        ],
        [
          "Studenten haben Weber eingeladen.",
          "richtig"
        ],
        [
          "Weber trinkt am Abend mit den Studenten Bier.",
          "steht nicht im Text"
        ],
        [
          "Weber möchte den Studenten einen neuen Glauben geben.",
          "falsch",
          "aber keinen neuen Glauben geben"
        ],
        [
          "Weber wohnt seit 1917 in München.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos con terminación (todos van después de ein, kein, eure… o sin artículo)",
        "targets": [
          "kleinen",
          "junges",
          "neuen",
          "klare",
          "junger",
          "kleines",
          "harter",
          "festes",
          "guter",
          "feste",
          "große",
          "wissenschaftliche",
          "wilder",
          "klares",
          "echter",
          "einfachen",
          "tägliche",
          "schöne",
          "ehrliche"
        ]
      }
    },
    {
      "id": "w-19b",
      "week": 19,
      "n": 36,
      "level": "A2",
      "emoji": "🕔",
      "title": "Feierabend",
      "tema": "vida",
      "grammar": "el adjetivo detrás de ein, kein, mein y sin artículo (ein neuer Kollege, einen langen Tag)",
      "text": "Carla hat einen neuen Job in einer kleinen Firma in Bremen. In ihrem alten Büro in Córdoba ist ein guter Mitarbeiter lange geblieben, und der Chef hat das gern gesehen.\n\nAm ersten Tag macht Carla eine kurze Pause und arbeitet dann sehr schnell. Um fünf Uhr stehen alle auf. Herr Berger, ein freundlicher Kollege mit einem grauen Bart, zieht seine Jacke an.\n\n«Schönen Feierabend!», sagt er.\n\nCarla bleibt sitzen. Sie möchte einen guten Eindruck machen. Um sechs ist sie allein, um sieben macht jemand das Licht aus.\n\nAm zweiten Tag ist es genauso. Am dritten Tag kommt die Chefin zu ihr. «Haben Sie ein großes Problem?», fragt sie.\n\n«Nein! Warum?»\n\n«Sie bleiben jeden Tag so lange. Ist das zu viel Arbeit? Brauchen Sie Hilfe?»\n\nJetzt versteht Carla. Hier ist ein langer Tag kein gutes Zeichen. Eine gute Mitarbeiterin ist um fünf fertig.\n\nSeit dieser Woche geht Carla um fünf. Sie hat einen kleinen Garten gefunden, und am Abend trinkt sie kaltes Bier mit neuen Freunden. «Schönen Feierabend!» ist jetzt ihr liebster deutscher Satz.",
      "gloss": {
        "feierabend": "fin de la jornada",
        "job": "trabajo",
        "geblieben": "quedado",
        "pause": "pausa",
        "bart": "barba",
        "zieht": "(zieht an: se pone)",
        "eindruck": "impresión",
        "jemand": "alguien",
        "licht": "luz",
        "genauso": "igual",
        "problem": "problema",
        "hilfe": "ayuda",
        "zeichen": "señal",
        "fertig": "lista, terminada",
        "garten": "jardín",
        "liebster": "preferida",
        "deutscher": "alemana",
        "satz": "frase",
        "allein": "sola",
        "grauen": "gris",
        "schönen": "lindo (schönen Feierabend!: ¡que descanses!)",
        "jeden": "cada",
        "aus": "de, en (macht aus: apaga)",
        "córdoba": "Córdoba",
        "ersten": "primer",
        "zweiten": "segundo",
        "dritten": "tercer",
        "versteht": "entiende"
      },
      "questions": [
        [
          "¿Por qué Carla se queda después de las cinco?",
          [
            "para terminar un trabajo atrasado",
            "para causar una buena impresión",
            "para charlar con Herr Berger"
          ],
          "para causar una buena impresión"
        ],
        [
          "¿Qué piensa la jefa cuando la ve quedarse?",
          [
            "que es una empleada excelente",
            "que quiere cobrar más",
            "que no llega con el trabajo"
          ],
          "que no llega con el trabajo"
        ],
        [
          "¿Qué aprende Carla?",
          [
            "que irse a horario está bien visto",
            "que hay que avisar para quedarse",
            "que la pausa tiene que ser corta"
          ],
          "que irse a horario está bien visto"
        ]
      ],
      "vf": [
        [
          "Herr Berger hat einen Bart.",
          "richtig"
        ],
        [
          "Carla geht am ersten Tag um fünf nach Hause.",
          "falsch",
          "Um sechs ist sie allein"
        ],
        [
          "Die Firma hat zwanzig Mitarbeiter.",
          "steht nicht im Text"
        ],
        [
          "Carla hat jetzt einen Garten.",
          "richtig"
        ],
        [
          "Carla verdient mehr als in Córdoba.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos que van delante de una cosa",
        "targets": [
          "neuen",
          "kleinen",
          "alten",
          "guter",
          "kurze",
          "freundlicher",
          "grauen",
          "schönen",
          "guten",
          "großes",
          "langer",
          "gutes",
          "gute",
          "kaltes",
          "liebster",
          "deutscher",
          "ersten",
          "zweiten",
          "dritten"
        ]
      }
    },
    {
      "id": "w-20",
      "week": 20,
      "n": 37,
      "level": "A2",
      "emoji": "🪖",
      "title": "Der falsche Hauptmann",
      "tema": "historia",
      "grammar": "las preposiciones con acusativo (für, ohne, gegen, durch) y con dativo (seit, nach, bei, aus, mit, von, zu)",
      "text": "1906 ist Wilhelm Voigt 57 Jahre alt. Seit ein paar Monaten ist er frei, nach fünfzehn Jahren im Gefängnis. Er wohnt bei seiner Schwester in der Nähe von Berlin und arbeitet als Schuhmacher in einer Fabrik. Aber für die Polizei ist er ein gefährlicher Mann: Seit August darf er dort nicht mehr wohnen. Einen Pass hat er auch nicht.\n\nVoigt kauft eine gebrauchte Uniform. Am 16. Oktober geht er mit der Uniform durch Berlin, trifft Soldaten auf der Straße und gibt ihnen einen Befehl. Etwa zehn Männer fahren mit ihm nach Köpenick. Kein Soldat fragt nach seinem Ausweis.\n\nIm Rathaus verhaftet er den Bürgermeister. Dann geht er zur Kasse und nimmt 3557 Mark. Er unterschreibt sogar eine Quittung, mit einem falschen Namen. Gegen fünf Uhr ist er weg.\n\nZehn Tage später findet ihn die Polizei. Voigt sagt, dass er nur einen Pass gesucht hat. Aber in diesem Rathaus gibt es gar keine Pässe, und die Richter glauben ihm nicht: Er muss für vier Jahre ins Gefängnis.\n\nGanz Deutschland lacht. Ohne Uniform ist Voigt niemand, mit Uniform kann er alles. 1908 lässt ihn der Kaiser frei. Seit 1996 steht vor dem Rathaus ein Hauptmann aus Bronze.",
      "gloss": {
        "hauptmann": "capitán",
        "frei": "libre (lässt ihn frei: lo deja libre)",
        "gefängnis": "cárcel",
        "nähe": "(in der Nähe von: cerca de)",
        "schuhmacher": "zapatero",
        "gefährlicher": "peligroso",
        "gebrauchte": "usado",
        "uniform": "uniforme",
        "trifft": "encuentra",
        "soldaten": "soldados",
        "soldat": "soldado",
        "befehl": "orden",
        "rathaus": "municipalidad",
        "verhaftet": "arresta",
        "bürgermeister": "intendente",
        "mark": "marcos (moneda)",
        "sogar": "hasta, incluso",
        "quittung": "recibo",
        "falschen": "falso",
        "richter": "jueces",
        "gegen": "a eso de (con una hora)",
        "weg": "(ist weg: ya no está)",
        "etwa": "unos, más o menos",
        "paar": "(ein paar: unos pocos)",
        "fabrik": "fábrica",
        "polizei": "policía",
        "kasse": "caja",
        "lacht": "se ríe",
        "lässt": "(lässt ihn frei: lo deja libre)",
        "kaiser": "emperador",
        "bronze": "bronce"
      },
      "questions": [
        [
          "¿Por qué Voigt ya no puede vivir con su hermana?",
          [
            "porque la policía no lo deja",
            "porque no le dieron un pasaporte",
            "porque vuelve a la cárcel"
          ],
          "porque la policía no lo deja"
        ],
        [
          "¿Qué dice Voigt cuando lo encuentra la policía?",
          [
            "que solo necesitaba la plata",
            "que solo buscaba un pasaporte",
            "que solo cumplía una orden"
          ],
          "que solo buscaba un pasaporte"
        ],
        [
          "¿Por qué no le creen los jueces?",
          [
            "porque ya tenía un pasaporte",
            "porque los soldados lo acusaron",
            "porque allá no daban pasaportes"
          ],
          "porque allá no daban pasaportes"
        ]
      ],
      "vf": [
        [
          "Voigt unterschreibt mit seinem richtigen Namen.",
          "falsch",
          "Er unterschreibt sogar eine Quittung, mit einem falschen Namen"
        ],
        [
          "Voigt wohnt zuerst bei seiner Schwester.",
          "richtig"
        ],
        [
          "Der Bürgermeister bekommt einen Brief von Voigt.",
          "steht nicht im Text"
        ],
        [
          "Kein Soldat möchte wissen, wer Voigt ist.",
          "richtig"
        ],
        [
          "1906 ist Voigt seit fünfzehn Jahren frei.",
          "falsch",
          "Seit ein paar Monaten ist er frei, nach fünfzehn Jahren im Gefängnis"
        ]
      ],
      "hunt": {
        "label": "Tocá las preposiciones que piden siempre el mismo caso, solas o pegadas al artículo (las de dónde / adónde no)",
        "targets": [
          "für",
          "ohne",
          "gegen",
          "durch",
          "seit",
          "nach",
          "bei",
          "von",
          "aus",
          "mit",
          "zur"
        ]
      }
    },
    {
      "id": "w-20b",
      "week": 20,
      "n": 38,
      "level": "A2",
      "emoji": "🔁",
      "title": "Ohne Konto keine Wohnung",
      "tema": "vida",
      "grammar": "las preposiciones de acusativo (ohne, für, um) y de dativo (mit, bei, zu, von, seit, nach)",
      "text": "Seit zwei Wochen ist Martín in Göttingen, und seit zwei Wochen läuft er im Kreis.\n\nFür die Wohnung braucht er ein Konto. Also geht er zur Bank. «Ohne eine Adresse in Deutschland kann ich kein Konto für Sie eröffnen», sagt die Frau am Schalter.\n\nEine Adresse bekommt man nur mit einer Wohnung. Also geht er zu dem Vermieter. «Ohne Konto keine Wohnung», sagt der.\n\nDann geht Martín zum Amt. Er wartet mit der Nummer 214 und einem Buch. Nach drei Stunden ist er bei Frau Krause.\n\n«Ohne ein Papier von Ihrem Vermieter kann ich nichts für Sie machen», sagt sie.\n\n«Und der Vermieter macht nichts ohne die Bank, und die Bank macht nichts ohne Sie!»\n\nFrau Krause sieht ihn an. Seit zwanzig Jahren hört sie diesen Satz jeden Tag.\n\n«Haben Sie Freunde hier?», fragt sie leise. «Wohnen Sie einen Monat bei einem Freund. Mit seiner Adresse gehen Sie zur Bank, mit dem Konto zum Vermieter und mit dem Vertrag kommen Sie wieder zu mir.»\n\nNach einem Monat hat Martín alles: Adresse, Konto, Wohnung. Und Frau Krause bekommt Blumen von ihm. Sie nimmt sie gern, aber sie braucht dafür ein Formular.",
      "gloss": {
        "kreis": "(läuft im Kreis: da vueltas en círculo)",
        "läuft": "(läuft im Kreis: da vueltas en círculo)",
        "vermieter": "propietario, dueño",
        "eröffnen": "abrir (una cuenta)",
        "also": "entonces",
        "bekommt": "consigue, recibe",
        "adresse": "dirección",
        "papier": "papel",
        "satz": "frase",
        "vertrag": "contrato",
        "dafür": "para eso",
        "nichts": "nada",
        "leise": "bajito",
        "stunden": "horas",
        "hört": "escucha",
        "monat": "mes",
        "jeden": "cada",
        "nur": "solo",
        "wochen": "semanas",
        "blumen": "flores",
        "wieder": "de nuevo"
      },
      "questions": [
        [
          "¿Cuál es el problema de Martín?",
          [
            "cada trámite pide otro trámite antes",
            "no le alcanza la plata para alquilar",
            "perdió los papeles en el viaje"
          ],
          "cada trámite pide otro trámite antes"
        ],
        [
          "¿Cómo lo resuelve Frau Krause?",
          [
            "le llena ella misma el formulario",
            "le dice que use la dirección de un amigo",
            "llama por teléfono al banco"
          ],
          "le dice que use la dirección de un amigo"
        ],
        [
          "¿Por qué es gracioso el final?",
          [
            "porque las flores eran de plástico",
            "porque ella no lo reconoce",
            "porque hasta las flores llevan papeles"
          ],
          "porque hasta las flores llevan papeles"
        ]
      ],
      "vf": [
        [
          "Martín wartet drei Stunden beim Amt.",
          "richtig"
        ],
        [
          "Frau Krause arbeitet seit zwei Jahren beim Amt.",
          "falsch",
          "Seit zwanzig Jahren hört sie diesen Satz jeden Tag."
        ],
        [
          "Die Wohnung kostet 600 Euro.",
          "steht nicht im Text"
        ],
        [
          "Martín braucht ein Konto für die Wohnung.",
          "richtig"
        ],
        [
          "Der Freund von Martín arbeitet bei der Bank.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las preposiciones que piden siempre lo mismo (acusativo: ohne, für; dativo: las otras)",
        "targets": [
          "seit",
          "für",
          "zur",
          "ohne",
          "mit",
          "zu",
          "zum",
          "nach",
          "bei",
          "von"
        ]
      }
    },
    {
      "id": "w-21",
      "week": 21,
      "n": 39,
      "level": "B1",
      "emoji": "🎙️",
      "title": "Meine Herren und Damen!",
      "tema": "política",
      "grammar": "el Präteritum (durfte, musste, ging, sprach) y als / wenn",
      "text": "Als Marie Juchacz ein Kind war, durften Frauen in Deutschland nicht wählen. In Preußen durften sie nicht einmal Mitglied in einer Partei sein. Ihre Familie wohnte in Landsberg und hatte wenig Geld. Nach der Schule musste Marie arbeiten: zuerst als Dienstmädchen, dann in einer Fabrik und in der Krankenpflege. Später nähte sie Kleider.\n\nIhre Ehe war nicht glücklich. Sie nahm ihre zwei Kinder und ging nach Berlin. Als Frauen 1908 endlich in die Parteien durften, ging sie in die SPD.\n\nIm November 1918 war der Krieg zu Ende, und der Kaiser musste gehen. Jetzt bekamen die Frauen das Wahlrecht, und im Januar 1919 wählten sie zum ersten Mal.\n\nAm 19. Februar 1919 ging Marie Juchacz im Parlament in Weimar nach vorn. Zum ersten Mal sprach eine Frau im nationalen Parlament. Sie sagte: «Meine Herren und Damen!» Da lachten viele. Aber sie sprach ruhig weiter. Die Frauen mussten der Regierung nicht danken, sagte sie: Das Wahlrecht war kein Geschenk, es war selbstverständlich.\n\nDamals saßen 37 Frauen im Parlament. Heute lacht niemand mehr, wenn eine Frau im Parlament spricht.",
      "gloss": {
        "einmal": "(nicht einmal: ni siquiera)",
        "wählen": "votar",
        "wählten": "votaron",
        "mitglied": "miembro",
        "familie": "familia",
        "partei": "partido político",
        "parteien": "partidos políticos",
        "dienstmädchen": "mucama",
        "krankenpflege": "cuidado de enfermos",
        "nähte": "cosía",
        "ehe": "matrimonio",
        "endlich": "por fin",
        "krieg": "guerra",
        "ende": "(zu Ende sein: terminarse)",
        "kaiser": "emperador",
        "wahlrecht": "derecho al voto",
        "bekamen": "recibieron",
        "parlament": "parlamento",
        "vorn": "(nach vorn: al frente)",
        "damen": "señoras",
        "lachten": "se rieron",
        "lacht": "se ríe",
        "ruhig": "tranquila",
        "weiter": "(sprach weiter: siguió hablando)",
        "regierung": "gobierno",
        "nationalen": "nacional",
        "selbstverständlich": "lo más natural, lo que corresponde"
      },
      "questions": [
        [
          "¿Qué no podían hacer las mujeres en Prusia cuando Marie era chica?",
          [
            "trabajar en una fábrica",
            "entrar en un partido",
            "terminar la escuela"
          ],
          "entrar en un partido"
        ],
        [
          "¿Qué pasa cuando ella empieza su discurso?",
          [
            "muchos se ríen",
            "muchos aplauden",
            "muchos se van"
          ],
          "muchos se ríen"
        ],
        [
          "¿Qué hizo Marie Juchacz en 1908?",
          [
            "entró en un partido",
            "votó por primera vez",
            "habló en el parlamento"
          ],
          "entró en un partido"
        ]
      ],
      "vf": [
        [
          "Marie Juchacz ging mit ihren Kindern nach Berlin.",
          "richtig"
        ],
        [
          "Im November 1918 wählten die Frauen zum ersten Mal.",
          "falsch",
          "im Januar 1919 wählten sie zum ersten Mal"
        ],
        [
          "Marie Juchacz sprach im Parlament eine Stunde lang.",
          "steht nicht im Text"
        ],
        [
          "Marie Juchacz dankte der Regierung für das Wahlrecht.",
          "falsch",
          "Die Frauen mussten der Regierung nicht danken"
        ],
        [
          "Ihr Mann blieb allein in Landsberg.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá todos los verbos en Präteritum",
        "targets": [
          "war",
          "durften",
          "wohnte",
          "hatte",
          "musste",
          "nähte",
          "nahm",
          "ging",
          "bekamen",
          "wählten",
          "sprach",
          "sagte",
          "lachten",
          "mussten",
          "saßen"
        ]
      }
    },
    {
      "id": "w-21b",
      "week": 21,
      "n": 40,
      "level": "B1",
      "emoji": "🎒",
      "title": "Als ich sechs war",
      "tema": "vida",
      "grammar": "als con algo que pasó una vez, wenn con lo repetido y el Präteritum (war, hatte, bekam, ging)",
      "text": "Oma Elsa erzählte gern. «Als ich sechs war», sagte sie immer, «kam mein erster Schultag.»\n\nIn Deutschland bekommen Kinder an diesem Tag eine Schultüte. Sie ist aus Papier, so groß wie das Kind, und voll mit Süßigkeiten. Aber es war 1947, und es gab fast nichts zu kaufen. Als Elsa ihre Mutter fragte, wurde die Mutter still.\n\nAm Morgen stand die Schultüte auf dem Tisch. Sie war blau, sehr schön und sehr groß. Elsa ging mit ihr durch die ganze Stadt, und alle Leute sahen sie an.\n\nAls sie in der Klasse saß, machte sie die Tüte auf. Oben lag ein Apfel. Darunter waren nur Kartoffeln und altes Papier.\n\nElsa sagte nichts. Aber sie sah nach links, und das Kind neben ihr hatte auch Kartoffeln. Und nach rechts: Kartoffeln! Als die Lehrerin das sah, lachte sie und holte einen Topf.\n\n«Wenn ich heute Kartoffelsuppe koche», sagte Oma Elsa, «bin ich wieder sechs Jahre alt.»\n\nUnd immer wenn ein Enkel in die Schule kam, legte sie oben in die Tüte einen Apfel. Und ganz unten, unter die Schokolade, eine Kartoffel.",
      "gloss": {
        "erzählte": "contaba",
        "schultag": "día de clases",
        "schultüte": "cucurucho que reciben el primer día de escuela",
        "süßigkeiten": "golosinas",
        "voll": "lleno",
        "fast": "casi",
        "still": "callada",
        "ganze": "toda",
        "leute": "gente",
        "klasse": "aula",
        "tüte": "cucurucho",
        "darunter": "abajo",
        "kartoffeln": "papas",
        "kartoffel": "papa",
        "kartoffelsuppe": "sopa de papas",
        "lachte": "se rió",
        "holte": "fue a buscar",
        "topf": "olla",
        "enkel": "nieto",
        "schokolade": "chocolate",
        "papier": "papel",
        "nichts": "nada",
        "erster": "primer",
        "stand": "estaba (parado)",
        "lag": "estaba (acostado)",
        "saß": "estaba sentada",
        "oben": "arriba",
        "unten": "abajo",
        "legte": "ponía",
        "wurde": "(wurde still: se quedó callada)",
        "bekommen": "reciben",
        "ganz": "(ganz unten: bien abajo)",
        "wieder": "otra vez"
      },
      "questions": [
        [
          "¿Por qué se quedó callada la mamá de Elsa?",
          [
            "porque Elsa se portaba mal",
            "porque no quería mandarla a la escuela",
            "porque no había con qué llenar el cucurucho"
          ],
          "porque no había con qué llenar el cucurucho"
        ],
        [
          "¿Qué descubre Elsa en el aula?",
          [
            "que a todos les pusieron papas",
            "que ella es la única con papas",
            "que la maestra no les deja abrirlas"
          ],
          "que a todos les pusieron papas"
        ],
        [
          "¿Por qué pone una papa en el cucurucho de sus nietos?",
          [
            "para que coman algo sano",
            "para recordar aquel día",
            "para hacerles una broma pesada"
          ],
          "para recordar aquel día"
        ]
      ],
      "vf": [
        [
          "Der erste Schultag von Elsa war 1947.",
          "richtig"
        ],
        [
          "In der Tüte waren viele Süßigkeiten.",
          "falsch",
          "Darunter waren nur Kartoffeln und altes Papier."
        ],
        [
          "Elsa hatte drei Brüder.",
          "steht nicht im Text"
        ],
        [
          "Die Lehrerin holte einen Topf.",
          "richtig"
        ],
        [
          "Die Lehrerin war sehr jung.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que dicen «cuando»",
        "targets": [
          "als",
          "wenn"
        ]
      }
    },
    {
      "id": "w-22",
      "week": 22,
      "n": 41,
      "level": "B1",
      "emoji": "⌚",
      "title": "Worauf warten die Männer?",
      "tema": "sociología",
      "grammar": "los verbos con preposición (warten auf, sich interessieren für, sprechen über) y worauf / daran",
      "text": "Marienthal war ein Dorf in Österreich mit einer großen Textilfabrik. 1930 machte die Fabrik zu. In 367 von 478 Familien hatte bald niemand mehr Arbeit.\n\nEnde 1931 kam eine Gruppe aus Wien. Marie Jahoda, eine junge Psychologin, und ihre Kollegen interessierten sich für eine einfache Frage: Was machen Menschen mit so viel freier Zeit? Lesen sie mehr? Kümmern sie sich mehr um Politik?\n\nDas Gegenteil war der Fall. Die Bibliothek kostete nichts mehr, aber die Leute nahmen nur noch halb so viele Bücher mit nach Hause wie früher. Sie sprachen weniger über Politik. Die Zeitung war für Arbeitslose billiger, trotzdem verzichteten viele auf sie.\n\nDie Forscher standen auch mit einer Uhr hinter einem Fenster und achteten auf die Dorfstraße. Die Frauen gingen schneller als die Männer, denn zu Hause wartete viel Arbeit auf sie. Die Männer blieben oft stehen. Worauf warteten sie? Auf nichts. Von hundert Männern trugen 88 keine Uhr.\n\n1933 erschien das Buch «Die Arbeitslosen von Marienthal». Es erinnert uns daran, dass Arbeit nicht nur Geld bringt. Sie gibt dem Tag auch eine Form.",
      "gloss": {
        "textilfabrik": "fábrica textil",
        "familien": "familias",
        "ende": "a fines de",
        "gruppe": "grupo",
        "psychologin": "psicóloga",
        "einfache": "simple",
        "menschen": "personas",
        "kümmern": "(sich kümmern um: ocuparse de)",
        "politik": "política",
        "gegenteil": "contrario",
        "fall": "(der Fall sein: ser así)",
        "bibliothek": "biblioteca",
        "halb": "la mitad (halb so viele: la mitad)",
        "weniger": "menos",
        "verzichteten": "(verzichten auf: renunciar a, dejar)",
        "arbeitslose": "desocupados",
        "arbeitslosen": "desocupados",
        "forscher": "investigadores",
        "trugen": "llevaban puesto",
        "dorfstraße": "calle del pueblo",
        "achteten": "(achten auf: prestar atención a, observar)",
        "erschien": "salió, se publicó",
        "form": "forma"
      },
      "questions": [
        [
          "¿A cuánta gente del pueblo le faltaba el trabajo?",
          [
            "a la mitad de las familias",
            "a la mayoría de las familias",
            "a una de cada diez familias"
          ],
          "a la mayoría de las familias"
        ],
        [
          "¿Por qué las mujeres caminaban más rápido?",
          [
            "las esperaban los hombres",
            "las miraban los investigadores",
            "las esperaba trabajo en casa"
          ],
          "las esperaba trabajo en casa"
        ],
        [
          "¿Qué muestra que tantos hombres no llevaran reloj?",
          [
            "que la hora ya no les importaba",
            "que siempre andaban apurados",
            "que estaban esperando a alguien"
          ],
          "que la hora ya no les importaba"
        ]
      ],
      "vf": [
        [
          "Die Männer in Marienthal gingen schneller als die Frauen.",
          "falsch",
          "Die Frauen gingen schneller als die Männer"
        ],
        [
          "Die Bibliothek kostete nichts mehr.",
          "richtig"
        ],
        [
          "Marie Jahoda wohnte als Kind in Marienthal.",
          "steht nicht im Text"
        ],
        [
          "Viele Arbeitslose lasen keine Zeitung mehr.",
          "richtig"
        ],
        [
          "1932 kam eine neue Fabrik nach Marienthal.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que van con una preposición fija (el verbo, no la preposición) y los compuestos worauf y daran",
        "targets": [
          "interessierten",
          "kümmern",
          "sprachen",
          "verzichteten",
          "achteten",
          "wartete",
          "warteten",
          "worauf",
          "erinnert",
          "daran"
        ]
      }
    },
    {
      "id": "w-22b",
      "week": 22,
      "n": 42,
      "level": "B1",
      "emoji": "🗣️",
      "title": "Auf Deutsch träumen",
      "tema": "vida",
      "grammar": "los verbos con preposición (warten auf, sprechen über, träumen von) y darauf / worüber",
      "text": "Jeden Donnerstag wartet Ana im Café auf Felix. Sie treffen sich seit einem Jahr zum Tandem: Eine Stunde sprechen sie Deutsch, eine Stunde Spanisch.\n\nAm Anfang hat sich Ana über jeden Fehler geärgert. Felix hat über seine Fehler gelacht. «Ich habe zu meiner Schwiegermutter in Lima ‹estoy muy caliente› gesagt», hat er erzählt, «und sie hat das Fenster zugemacht.»\n\nWorüber sprechen sie? Über alles. Felix interessiert sich für Fußball, Ana interessiert sich für Politik. Sie diskutieren über Mieten, erzählen von ihren Familien und denken zusammen über Wörter nach. Ana kümmert sich um die Artikel, Felix kämpft mit «ser» und «estar».\n\nHeute kommt Ana zu spät und ist ganz rot. «Ich muss dir etwas erzählen», sagt sie. «Ich habe heute Nacht auf Deutsch geträumt!»\n\n«Endlich! Darauf haben wir ein Jahr gewartet! Und wovon hast du geträumt?»\n\n«Von einer Prüfung. Alle haben mich etwas gefragt, und ich habe geantwortet.»\n\n«Richtig?»\n\n«Das weiß ich nicht», sagt Ana. «Du warst auch da und hast über meine Artikel gelacht.»",
      "gloss": {
        "tandem": "tándem (cada uno enseña su idioma)",
        "fehler": "error, errores",
        "gelacht": "reído",
        "schwiegermutter": "suegra",
        "lima": "Lima",
        "zugemacht": "cerrado",
        "politik": "política",
        "diskutieren": "discuten",
        "familien": "familias",
        "wörter": "palabras",
        "artikel": "artículos (der, die, das)",
        "kämpft": "pelea",
        "geträumt": "soñado",
        "endlich": "por fin",
        "prüfung": "examen",
        "geantwortet": "contestado",
        "richtig": "bien",
        "anfang": "(am Anfang: al principio)",
        "kümmert": "(kümmert sich um: se ocupa de)",
        "geärgert": "(hat sich geärgert: se enojaba)",
        "worüber": "sobre qué",
        "wovon": "con qué (soñar)",
        "darauf": "a eso (esperar)",
        "nach": "(denken nach: reflexionan)",
        "ganz": "toda",
        "fenster": "ventana",
        "stunde": "hora",
        "etwas": "algo",
        "zusammen": "juntos",
        "spanisch": "castellano",
        "seit": "desde",
        "ser": "ser",
        "estar": "estar",
        "estoy": "estoy",
        "muy": "muy",
        "caliente": "caliente",
        "interessiert": "(interessiert sich für: le interesa)",
        "fußball": "fútbol"
      },
      "questions": [
        [
          "¿Para qué se juntan Ana y Felix?",
          [
            "para preparar un examen",
            "para practicar el idioma del otro",
            "para mirar partidos de fútbol"
          ],
          "para practicar el idioma del otro"
        ],
        [
          "¿Qué le quiso decir Felix a su suegra en Lima?",
          [
            "que tenía fiebre",
            "que estaba enojado",
            "que tenía calor"
          ],
          "que tenía calor"
        ],
        [
          "¿Por qué Felix se pone contento?",
          [
            "porque Ana ya sueña en alemán",
            "porque Ana aprobó el examen",
            "porque Ana no hizo ningún error"
          ],
          "porque Ana ya sueña en alemán"
        ]
      ],
      "vf": [
        [
          "Ana und Felix treffen sich am Donnerstag.",
          "richtig"
        ],
        [
          "Felix interessiert sich für Politik.",
          "falsch",
          "Felix interessiert sich für Fußball, Ana interessiert sich für Politik."
        ],
        [
          "Ana lernt seit zwei Jahren Deutsch.",
          "steht nicht im Text"
        ],
        [
          "Ana hat von einer Prüfung geträumt.",
          "richtig"
        ],
        [
          "Felix arbeitet in einer Schule.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que juntan la preposición con «eso» o «qué»",
        "targets": [
          "worüber",
          "darauf",
          "wovon"
        ]
      }
    },
    {
      "id": "w-23",
      "week": 23,
      "n": 43,
      "level": "B1",
      "emoji": "🏔️",
      "title": "Der Millionär wird Lehrer",
      "tema": "filosofía",
      "grammar": "werden (llegar a ser y futuro), el infinitivo con zu, um … zu y damit",
      "text": "1919 kommt Ludwig Wittgenstein aus dem Krieg nach Wien zurück. Er ist dreißig Jahre alt, und durch das Erbe von seinem Vater ist er einer von den reichsten Männern in Österreich. Er hat auch ein kurzes Buch über Logik geschrieben und glaubt, dass es für die Philosophie jetzt nichts mehr zu tun gibt.\n\nWas wird er nun machen? Er beschließt, sein ganzes Geld seinen Geschwistern zu geben und Lehrer zu werden. Um in einer Volksschule zu arbeiten, muss er zuerst selbst wieder lernen: Er macht eine Ausbildung mit viel jüngeren Leuten.\n\n1920 beginnt er, in Trattenbach zu unterrichten, einem kleinen Dorf in den Bergen. Damit die Kinder besser schreiben, macht er später mit ihnen ein eigenes Wörterbuch. Aber er ist ungeduldig, und manchmal schlägt er die Kinder. 1926 schlägt er einen Jungen auf den Kopf, und der Junge wird ohnmächtig. Danach will Wittgenstein nie wieder Lehrer sein.\n\nEr arbeitet als Gärtner und plant mit einem Freund ein Haus für seine Schwester. Langsam versteht er, dass sein Buch doch nicht alle Probleme löst. 1929 geht er nach Cambridge zurück, um noch einmal anzufangen. Seine neuen Ideen werden die Philosophie verändern.",
      "gloss": {
        "krieg": "guerra",
        "erbe": "herencia",
        "logik": "lógica",
        "philosophie": "filosofía",
        "ganzes": "toda",
        "volksschule": "escuela primaria",
        "unterrichten": "dar clases",
        "eigenes": "propio",
        "wörterbuch": "diccionario",
        "schlägt": "les pega, golpea",
        "ohnmächtig": "(ohnmächtig werden: desmayarse)",
        "gärtner": "jardinero",
        "löst": "resuelve",
        "verändern": "cambiar",
        "reichsten": "más ricos",
        "nun": "ahora",
        "selbst": "él mismo",
        "wieder": "de nuevo (nie wieder: nunca más)",
        "ungeduldig": "impaciente",
        "manchmal": "a veces"
      },
      "questions": [
        [
          "¿Por qué deja de ser maestro?",
          [
            "le ofrecieron un puesto en Cambridge",
            "le pegó a un chico, que se desmayó",
            "quiso hacerle una casa a la hermana"
          ],
          "le pegó a un chico, que se desmayó"
        ],
        [
          "¿Para qué hace un diccionario con los chicos?",
          [
            "para que lean su libro",
            "para que aprendan lógica",
            "para que escriban mejor"
          ],
          "para que escriban mejor"
        ],
        [
          "¿Por qué vuelve a la filosofía?",
          [
            "porque ve que su libro no alcanza",
            "porque ya gastó toda su herencia",
            "porque su hermana se lo pide"
          ],
          "porque ve que su libro no alcanza"
        ]
      ],
      "vf": [
        [
          "Wittgenstein wird Lehrer, um reich zu werden.",
          "falsch",
          "sein ganzes Geld seinen Geschwistern zu geben und Lehrer zu werden"
        ],
        [
          "1929 geht Wittgenstein nach Cambridge zurück.",
          "richtig"
        ],
        [
          "Wittgenstein war als Lehrer sehr geduldig.",
          "falsch",
          "er ist ungeduldig, und manchmal schlägt er die Kinder"
        ],
        [
          "Wittgenstein plant das Haus für seine Schwester allein.",
          "falsch",
          "plant mit einem Freund ein Haus für seine Schwester"
        ],
        [
          "Der Junge kommt nach einer Woche wieder in die Schule.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las formas de werden y las palabritas que dicen «para» o van delante de un infinitivo",
        "targets": [
          "wird",
          "werden",
          "um",
          "zu",
          "damit"
        ]
      }
    },
    {
      "id": "w-23b",
      "week": 23,
      "n": 44,
      "level": "B1",
      "emoji": "🌱",
      "title": "Die Hecke darf 1,25 Meter hoch werden",
      "tema": "vida",
      "grammar": "um … zu, damit, el infinitivo con zu y werden",
      "text": "Paul und Marie wohnen in Hannover im vierten Stock und träumen davon, Tomaten zu pflanzen. Um einen Schrebergarten zu bekommen, mussten sie sich in eine Liste eintragen. Sie haben vier Jahre gewartet.\n\nIm März war es so weit: 300 Quadratmeter, ein kleines Haus aus Holz und ein Apfelbaum. Sie haben sofort angefangen zu arbeiten.\n\nAm zweiten Samstag stand Herr Krause vom Verein vor der Tür. Er hatte einen Zollstock dabei.\n\n«Ihre Hecke ist 1,40 Meter hoch», sagte er. «Sie darf nur 1,25 Meter hoch werden. Und von eins bis drei ist es verboten, Lärm zu machen.»\n\nPaul wurde rot. «Wir sind hier, um frei zu sein!»\n\n«Ich auch», sagte Herr Krause. «Deshalb gibt es Regeln. Damit alle frei sind.»\n\nMarie hat dann Kaffee gemacht, um die Situation zu retten. Herr Krause hat sich gesetzt, um ihr zu zeigen, wie man Tomaten pflanzt. Er ist bis zum Abend geblieben.\n\nIm August werden die Tomaten rot. Die Hecke ist genau 1,25 Meter hoch. Und jeden Samstag kommt Herr Krause vorbei, ohne Zollstock, aber mit Kuchen.\n\n«Es wird ein guter Sommer», sagt er. Paul hat keine Lust mehr, frei zu sein. Er hat Hunger.",
      "gloss": {
        "hecke": "cerco de plantas",
        "pflanzen": "plantar",
        "pflanzt": "planta",
        "schrebergarten": "parcela con huerta que alquila un club",
        "liste": "lista",
        "eintragen": "anotar",
        "weit": "(es war so weit: llegó el momento)",
        "quadratmeter": "metros cuadrados",
        "holz": "madera",
        "apfelbaum": "manzano",
        "verein": "club, asociación",
        "zollstock": "metro plegable, para medir",
        "dabei": "(hatte dabei: traía)",
        "verboten": "prohibido",
        "lärm": "ruido",
        "frei": "libre, libres",
        "deshalb": "por eso",
        "regeln": "reglas",
        "situation": "situación",
        "retten": "salvar",
        "zeigen": "mostrar",
        "vorbei": "(kommt vorbei: pasa a visitar)",
        "lust": "ganas",
        "genau": "exactamente",
        "sofort": "enseguida",
        "meter": "metros",
        "vierten": "cuarto",
        "tomaten": "tomates",
        "stock": "piso",
        "träumen": "sueñan",
        "davon": "con (soñar)",
        "hoch": "alto",
        "angefangen": "empezado",
        "bekommen": "conseguir",
        "geblieben": "quedado",
        "wurde": "(wurde rot: se puso colorado)",
        "stand": "estaba parado",
        "mehr": "(keine … mehr: ya no)",
        "eins": "la una",
        "jeden": "cada",
        "sommer": "verano"
      },
      "questions": [
        [
          "¿Por qué viene Herr Krause la primera vez?",
          [
            "porque el ruido lo molesta",
            "porque el cerco es demasiado alto",
            "porque falta pagar la cuota"
          ],
          "porque el cerco es demasiado alto"
        ],
        [
          "¿Para qué hay reglas, según él?",
          [
            "para que nadie plante lo que quiera",
            "para que el club gane plata",
            "para que todos puedan estar tranquilos"
          ],
          "para que todos puedan estar tranquilos"
        ],
        [
          "¿Cómo cambia la relación?",
          [
            "él pasa los sábados a comer torta",
            "ellos dejan la parcela en agosto",
            "él les corta el cerco cada semana"
          ],
          "él pasa los sábados a comer torta"
        ]
      ],
      "vf": [
        [
          "Paul und Marie haben vier Jahre gewartet.",
          "richtig"
        ],
        [
          "Die Hecke darf 1,40 Meter hoch sein.",
          "falsch",
          "Sie darf nur 1,25 Meter hoch werden."
        ],
        [
          "Der Garten kostet 200 Euro im Jahr.",
          "steht nicht im Text"
        ],
        [
          "Herr Krause hat keine Frau.",
          "steht nicht im Text"
        ],
        [
          "Im August sind die Tomaten rot.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que dicen «para» o «para que»",
        "targets": [
          "um",
          "damit"
        ]
      }
    },
    {
      "id": "w-24",
      "week": 24,
      "n": 45,
      "level": "B1",
      "emoji": "🍴",
      "title": "Mit drei Fingern essen",
      "tema": "sociología",
      "grammar": "las oraciones de relativo (der, die, das, dem, wo, was) con el verbo al final",
      "text": "Norbert Elias war ein Soziologe, den lange fast niemand kannte. 1933 musste er aus Deutschland weg, weil er Jude war. In London saß er oft in der Bibliothek und las alte Bücher, die gutes Benehmen erklärten.\n\nIn einem Buch, das Erasmus 1530 für Kinder schrieb, fand er zum Beispiel diese Regel: Man soll das Fleisch mit drei Fingern nehmen, nicht mit der ganzen Hand. Damals stand oft nur eine Schüssel auf dem Tisch, aus der alle aßen. Eine Gabel war etwas, was nur wenige Leute benutzten.\n\nWarum änderte sich das? Elias suchte die Antwort am Hof, wo viele Menschen eng zusammenlebten. Dort beobachtete jeder den anderen. Langsam schämten sich die Leute für Dinge, die früher normal waren. Und eine Regel, die zuerst von außen kam, war am Ende im eigenen Kopf. Das ist der Prozess, dem Elias den Namen «Zivilisation» gab.\n\n1939 druckte ein Verlag in der Schweiz das Buch, aber dann begann der Krieg, und kaum jemand las es. Die Nazis ermordeten seine Mutter, der er aus England nicht helfen konnte. Erst das Taschenbuch, das 1976 erschien, machte ihn berühmt. Da war Elias fast achtzig.",
      "gloss": {
        "soziologe": "sociólogo",
        "bibliothek": "biblioteca",
        "benehmen": "comportamiento, modales",
        "jude": "judío",
        "regel": "regla",
        "fingern": "dedos",
        "ganzen": "toda",
        "schüssel": "fuente, bol",
        "benutzten": "usaban",
        "hof": "corte",
        "menschen": "personas",
        "änderte": "(änderte sich: cambió)",
        "zusammenlebten": "convivían",
        "beobachtete": "observaba",
        "schämten": "(schämten sich für: les daba vergüenza)",
        "außen": "afuera",
        "eigenen": "propia",
        "prozess": "proceso",
        "zivilisation": "civilización",
        "druckte": "imprimió",
        "verlag": "editorial",
        "gabel": "tenedor",
        "fast": "casi",
        "anderen": "otro",
        "dinge": "cosas",
        "ende": "final",
        "begann": "empezó",
        "krieg": "guerra",
        "kaum": "casi (kaum jemand: casi nadie)",
        "nazis": "nazis",
        "ermordeten": "asesinaron",
        "erst": "recién",
        "taschenbuch": "edición de bolsillo",
        "erschien": "salió, se publicó",
        "berühmt": "famoso"
      },
      "questions": [
        [
          "¿Qué leía Elias en Londres?",
          [
            "libros de cuentos para chicos",
            "libros sobre buenos modales",
            "libros sobre la cocina antigua"
          ],
          "libros sobre buenos modales"
        ],
        [
          "¿Cómo se comía a menudo en la época de Erasmo?",
          [
            "cada uno con su tenedor",
            "cada uno de su plato",
            "todos de una misma fuente"
          ],
          "todos de una misma fuente"
        ],
        [
          "¿Qué hizo famoso a Elias?",
          [
            "la primera edición suiza de 1939",
            "la edición de bolsillo de 1976",
            "la edición inglesa de 1933"
          ],
          "la edición de bolsillo de 1976"
        ]
      ],
      "vf": [
        [
          "Elias war 1939 schon berühmt.",
          "falsch",
          "Erst das Taschenbuch, das 1976 erschien, machte ihn berühmt"
        ],
        [
          "Elias ging aus Deutschland weg, weil er Jude war.",
          "richtig"
        ],
        [
          "Elias aß immer mit einer Gabel aus Silber.",
          "steht nicht im Text"
        ],
        [
          "Am Hof sah jeder, was die anderen machten.",
          "richtig"
        ],
        [
          "Erasmus schrieb sein Buch für die Leute am Hof.",
          "falsch",
          "In einem Buch, das Erasmus 1530 für Kinder schrieb"
        ]
      ],
      "hunt": {
        "label": "Tocá el verbo conjugado que cierra cada oración de relativo",
        "targets": [
          "kannte",
          "erklärten",
          "schrieb",
          "aßen",
          "benutzten",
          "zusammenlebten",
          "waren",
          "kam",
          "gab",
          "konnte",
          "erschien"
        ]
      }
    },
    {
      "id": "w-24b",
      "week": 24,
      "n": 46,
      "level": "B1",
      "emoji": "📚",
      "title": "Das Buch, das zurückkam",
      "tema": "vida",
      "grammar": "las oraciones de relativo (der, die, das, dem, in dem) con el verbo al final",
      "text": "In der Straße, in der Clara wohnt, gibt es einen alten Schrank mit Glastüren. Er ist für alle da. Wer ein Buch hat, das er nicht mehr braucht, stellt es hinein. Wer eins sucht, das ihm gefällt, nimmt es mit.\n\nIm Herbst fand Clara dort einen Roman, den sie als Kind geliebt hatte. Auf der ersten Seite stand ein Satz, der sie neugierig machte: «Für Anna, die immer zu spät kommt. Dein H.»\n\nClara las das Buch in zwei Nächten. Dann schrieb sie darunter: «Gelesen in Dresden, im November, mit Tee. Clara», und brachte es zurück.\n\nIm Frühling sah sie das Buch wieder. Jetzt gab es viele Sätze auf der Seite. Ein Student, der Prüfungen hatte. Eine Frau, die im Krankenhaus gelegen hatte. Ein Mann, dem das Ende nicht gefiel.\n\nGanz unten stand in roter Farbe: «Das ist mein Buch, das ich 1998 im Zug vergessen habe! Danke an alle, die es gelesen haben. Ich lasse es hier. Anna. PS: Ich bin wieder zu spät.»\n\nClara hat das Buch nicht nach Hause mitgenommen. Sie hat es wieder in den Schrank gestellt, der auf der Straße steht.",
      "gloss": {
        "glastüren": "puertas de vidrio",
        "hinein": "adentro",
        "eins": "uno",
        "fand": "encontró",
        "roman": "novela",
        "geliebt": "querido",
        "satz": "frase",
        "sätze": "frases",
        "neugierig": "curiosa",
        "nächten": "noches",
        "darunter": "debajo",
        "prüfungen": "exámenes",
        "krankenhaus": "hospital",
        "gelegen": "estado internada",
        "gefiel": "gustó",
        "ende": "final",
        "unten": "abajo",
        "ganz": "(ganz unten: bien abajo)",
        "farbe": "color, tinta",
        "roter": "roja",
        "vergessen": "olvidado",
        "lasse": "dejo",
        "ps": "posdata",
        "mitgenommen": "llevado",
        "alle": "todos",
        "wer": "el que",
        "stand": "decía",
        "brachte": "(brachte zurück: devolvió)",
        "zurück": "(brachte zurück: devolvió)",
        "frühling": "primavera",
        "herbst": "otoño",
        "las": "leyó",
        "schrieb": "escribió",
        "h": "H.",
        "nimmt": "(nimmt mit: se lleva)",
        "seite": "página",
        "wieder": "otra vez",
        "dein": "tu",
        "november": "noviembre",
        "student": "estudiante"
      },
      "questions": [
        [
          "¿Cómo funciona el armario de la calle?",
          [
            "los alquila la biblioteca del barrio",
            "los vende un vecino por poca plata",
            "dejás uno, te llevás otro, gratis"
          ],
          "dejás uno, te llevás otro, gratis"
        ],
        [
          "¿Qué hizo Clara antes de devolverlo?",
          [
            "anotó cuándo y dónde lo leyó",
            "le puso una tapa nueva",
            "buscó a Anna por la ciudad"
          ],
          "anotó cuándo y dónde lo leyó"
        ],
        [
          "¿Quién aparece al final?",
          [
            "el hombre que firmaba con H",
            "la dueña del libro perdido",
            "la autora de la novela"
          ],
          "la dueña del libro perdido"
        ]
      ],
      "vf": [
        [
          "Der Schrank steht in der Wohnung von Clara.",
          "falsch",
          "In der Straße, in der Clara wohnt, gibt es einen alten Schrank"
        ],
        [
          "Anna hat das Buch im Zug vergessen.",
          "richtig"
        ],
        [
          "H. ist der Bruder von Anna.",
          "steht nicht im Text"
        ],
        [
          "Clara hat das Buch schon als Kind gekannt.",
          "richtig"
        ],
        [
          "Das Buch hat 300 Seiten.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que cierran una parte que empieza con der, die, das, den o dem («que»)",
        "targets": [
          "wohnt",
          "braucht",
          "gefällt",
          "hatte",
          "machte",
          "kommt",
          "gefiel",
          "habe",
          "haben",
          "steht"
        ]
      }
    },
    {
      "id": "w-25",
      "week": 25,
      "n": 47,
      "level": "B1",
      "emoji": "⏳",
      "title": "Noch einmal, genau so",
      "tema": "filosofía",
      "grammar": "el Konjunktiv II (würde, wäre, hätte, könnte, sollte) y wenn irreal",
      "text": "Im August 1881 ging Friedrich Nietzsche in den Schweizer Bergen an einem See spazieren. Neben einem großen Stein blieb er stehen, denn plötzlich kam ihm ein Gedanke. Ein Jahr später machte er daraus eine Frage:\n\nWas wäre, wenn nachts ein Dämon in dein Zimmer kommen würde? Er würde dir sagen, dass du dieses Leben noch einmal leben musst, und nicht nur einmal, sondern unendlich oft. Nichts wäre neu. Jeder Schmerz und jede Freude würden zurückkommen, auch diese Spinne und dieses Mondlicht zwischen den Bäumen.\n\nWas würdest du tun? Würdest du den Dämon hassen? Oder könntest du ihm sagen, dass du noch nie etwas Schöneres gehört hast?\n\nNietzsche hatte kein leichtes Leben: Er war oft krank und oft allein. Auch seine Kopfschmerzen würden unendlich oft zurückkommen. Trotzdem wollte er Ja sagen können.\n\nDie Frage ist wie eine Prüfung. Wenn alles zurückkommen würde, hätte jede kleine Entscheidung ein großes Gewicht. Willst du diesen Abend, diesen Streit, diese Arbeit wirklich noch einmal? Wenn deine Antwort Nein wäre, solltest du vielleicht etwas ändern. Du könntest morgen anfangen.",
      "gloss": {
        "see": "lago",
        "stein": "piedra",
        "gedanke": "idea",
        "plötzlich": "de golpe",
        "zurückkommen": "volver",
        "ändern": "cambiar",
        "daraus": "de eso",
        "dämon": "demonio",
        "unendlich": "infinitamente",
        "schmerz": "dolor",
        "freude": "alegría",
        "spinne": "araña",
        "mondlicht": "luz de la luna",
        "bäumen": "árboles",
        "hassen": "odiar",
        "schöneres": "más lindo",
        "prüfung": "prueba, examen",
        "entscheidung": "decisión",
        "gewicht": "peso",
        "streit": "pelea"
      },
      "questions": [
        [
          "¿Cómo se le ocurrió la idea a Nietzsche?",
          [
            "soñando, una noche de luna",
            "enfermo, solo en su cuarto",
            "caminando junto a un lago"
          ],
          "caminando junto a un lago"
        ],
        [
          "¿Por qué era difícil para Nietzsche decir que sí?",
          [
            "volverían sus dolores de cabeza",
            "tendría que vivir una vida nueva",
            "el demonio no lo dejaría dormir"
          ],
          "volverían sus dolores de cabeza"
        ],
        [
          "¿Para qué sirve la pregunta?",
          [
            "para conocer el futuro",
            "para pesar cada decisión",
            "para olvidar los dolores"
          ],
          "para pesar cada decisión"
        ]
      ],
      "vf": [
        [
          "In dem neuen Leben wäre alles anders.",
          "falsch",
          "Nichts wäre neu"
        ],
        [
          "Nietzsche war oft krank.",
          "richtig"
        ],
        [
          "Nietzsche war nie allein.",
          "falsch",
          "Er war oft krank und oft allein"
        ],
        [
          "Nietzsche würde gern immer in der Schweiz leben.",
          "steht nicht im Text"
        ],
        [
          "Nietzsche sprach mit einem Freund über den Dämon.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las formas del Konjunktiv II: lo imaginado, no lo que pasó",
        "targets": [
          "wäre",
          "würde",
          "würden",
          "würdest",
          "könntest",
          "hätte",
          "solltest"
        ]
      }
    },
    {
      "id": "w-25b",
      "week": 25,
      "n": 48,
      "level": "B1",
      "emoji": "🎟️",
      "title": "Wenn wir gewinnen würden",
      "tema": "vida",
      "grammar": "el Konjunktiv II: wenn … hätte / wäre, würde + infinitivo",
      "text": "Einmal im Jahr kauft Familie Berger ein Los. An diesem Abend sitzen alle am Tisch und machen Pläne.\n\n«Wenn wir eine Million hätten, würde ich nie wieder arbeiten», sagt der Vater.\n\n«Wenn du nicht arbeiten würdest, wärst du den ganzen Tag zu Hause», sagt die Mutter. «Das wäre mein Problem.»\n\n«Ich hätte gern ein Pferd», sagt Lena.\n\n«Wo würde das Pferd schlafen? Wir wohnen im dritten Stock!»\n\n«Wenn wir reich wären, hätten wir ein Haus.»\n\n«Ich würde in der Stadt bleiben», sagt Tom.\n\nNach einer Stunde sprechen alle sehr laut. Die Mutter will am Meer wohnen, der Vater in den Bergen. Tom sagt, er würde lieber allein leben. Lena weint, weil niemand das Pferd will.\n\n«An eurer Stelle würde ich erst mal die Zahlen lesen», sagt Oma Inés.\n\nSie lesen die Zahlen. Keine ist richtig.\n\nEinen Moment ist es ganz still. Dann lacht der Vater, und dann lachen alle.\n\n«Zum Glück», sagt die Mutter. «Wenn wir gewonnen hätten, müssten wir jetzt umziehen.»\n\nNächstes Jahr kaufen sie wieder ein Los. Aber Lena sagt schon heute: Das Pferd könnte auch auf dem Balkon wohnen.",
      "gloss": {
        "los": "billete de lotería",
        "pläne": "planes",
        "million": "millón",
        "nie": "nunca",
        "problem": "problema",
        "pferd": "caballo",
        "reich": "ricos",
        "laut": "fuerte",
        "weint": "llora",
        "eurer": "(an eurer Stelle: yo que ustedes)",
        "stelle": "(an eurer Stelle: yo que ustedes)",
        "zahlen": "números",
        "moment": "momento",
        "still": "silencio",
        "lacht": "se ríe",
        "lachen": "se ríen",
        "glück": "(zum Glück: por suerte)",
        "gewonnen": "ganado",
        "einmal": "una vez",
        "ganzen": "(den ganzen Tag: todo el día)",
        "bergen": "montañas",
        "allein": "solo",
        "erst": "(erst mal: primero)",
        "ganz": "totalmente",
        "niemand": "nadie",
        "dritten": "tercer",
        "stock": "piso",
        "nächstes": "(nächstes Jahr: el año que viene)",
        "richtig": "correcto",
        "familie": "familia",
        "wieder": "otra vez"
      },
      "questions": [
        [
          "¿Qué pasa mientras hacen planes?",
          [
            "se terminan peleando",
            "se dan cuenta de que ganaron",
            "se les pierde el billete"
          ],
          "se terminan peleando"
        ],
        [
          "¿Qué propone la abuela?",
          [
            "comprar una casa para todos",
            "mirar los números antes de discutir",
            "darle el caballo a Lena"
          ],
          "mirar los números antes de discutir"
        ],
        [
          "¿Por qué la madre dice «por suerte»?",
          [
            "porque el billete salió barato",
            "porque les tocó un premio chico",
            "porque no van a tener que mudarse"
          ],
          "porque no van a tener que mudarse"
        ]
      ],
      "vf": [
        [
          "Lena möchte ein Pferd haben.",
          "richtig"
        ],
        [
          "Der Vater möchte am Meer wohnen.",
          "falsch",
          "Die Mutter will am Meer wohnen, der Vater in den Bergen."
        ],
        [
          "Das Los kostet zehn Euro.",
          "steht nicht im Text"
        ],
        [
          "Die Familie hat gewonnen.",
          "falsch",
          "Sie lesen die Zahlen. Keine ist richtig."
        ],
        [
          "Tom würde gern allein wohnen.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que imaginan algo",
        "targets": [
          "hätten",
          "würde",
          "würdest",
          "wärst",
          "wäre",
          "hätte",
          "wären",
          "müssten",
          "könnte"
        ]
      }
    },
    {
      "id": "w-26",
      "week": 26,
      "n": 49,
      "level": "B1",
      "emoji": "🚋",
      "title": "Ein Putsch ohne Strom",
      "tema": "política",
      "grammar": "el genitivo (des, der) con wegen, trotz, während, y las preguntas indirectas con ob y wie",
      "text": "In der Nacht zum 13. März 1920 marschierten Soldaten nach Berlin. Sie waren gegen die Regierung der jungen Republik. Die Minister fragten die Generäle, ob die Armee ihnen helfen würde. Die meisten Generäle wollten nicht. So musste die Regierung noch in der Nacht fliehen, zuerst nach Dresden, dann nach Stuttgart.\n\nAm Morgen saß der Nationalist Wolfgang Kapp im Büro des Kanzlers. Er hatte Soldaten und Waffen, aber wusste er auch, wie man ein Land regiert?\n\nDie Gewerkschaften riefen die Arbeiter zum Streik auf, und etwa zwölf Millionen Menschen machten mit. Während des Streiks fuhren fast keine Züge, und es gab keine Zeitungen. Wegen des Streiks hatte Berlin auch kein Wasser, kein Gas und keinen Strom. Kapp brauchte Geld, aber die Beamten der Reichsbank gaben ihm nichts. In den Ministerien wollten viele nicht für ihn arbeiten.\n\nTrotz der Soldaten war der Putsch nach vier Tagen zu Ende. Am 17. März gab Kapp auf, und später floh er nach Schweden. Dieses Mal war die Macht des Militärs kleiner als die Macht der Arbeiter.\n\nDie Regierung kam zurück, aber eine Frage blieb offen: ob die Republik ihrer eigenen Armee vertrauen konnte.",
      "gloss": {
        "putsch": "golpe de Estado",
        "strom": "electricidad",
        "marschierten": "marcharon",
        "soldaten": "soldados",
        "regierung": "gobierno",
        "republik": "república",
        "minister": "ministros",
        "generäle": "generales",
        "armee": "ejército",
        "fliehen": "huir",
        "floh": "huyó",
        "fast": "casi",
        "gab": "(gab … auf: abandonó; es gab: había)",
        "nationalist": "nacionalista",
        "kanzlers": "canciller",
        "waffen": "armas",
        "regiert": "gobierna",
        "gewerkschaften": "sindicatos",
        "riefen": "(riefen … auf: llamaron a)",
        "arbeiter": "obreros",
        "menschen": "personas",
        "gas": "gas",
        "beamten": "empleados públicos",
        "reichsbank": "banco central",
        "ministerien": "ministerios",
        "macht": "poder",
        "militärs": "ejército, militares",
        "offen": "abierta",
        "eigenen": "propio",
        "vertrauen": "confiar en"
      },
      "questions": [
        [
          "¿Por qué tuvo que huir el gobierno?",
          [
            "los obreros hicieron una huelga general",
            "los generales no quisieron ayudarlo",
            "los empleados no le dieron plata"
          ],
          "los generales no quisieron ayudarlo"
        ],
        [
          "¿Qué hizo el Banco Central?",
          [
            "le prestó plata a Kapp",
            "les pagó a los huelguistas",
            "no le dio plata a Kapp"
          ],
          "no le dio plata a Kapp"
        ],
        [
          "¿Cómo terminó el golpe?",
          [
            "Kapp abandonó y huyó a Suecia",
            "Kapp cayó preso en Stuttgart",
            "los generales echaron a Kapp"
          ],
          "Kapp abandonó y huyó a Suecia"
        ]
      ],
      "vf": [
        [
          "Während des Streiks fuhren in Berlin alle Züge.",
          "falsch",
          "Während des Streiks fuhren fast keine Züge"
        ],
        [
          "Die Regierung ging zuerst nach Dresden.",
          "richtig"
        ],
        [
          "Kapp fragte in Schweden, ob er dort Arbeit finden könnte.",
          "steht nicht im Text"
        ],
        [
          "Der Putsch dauerte weniger als eine Woche.",
          "richtig"
        ],
        [
          "Kapp bekam von der Reichsbank kein Geld.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las preposiciones de genitivo, el artículo des y las palabras que abren una pregunta indirecta",
        "targets": [
          "wegen",
          "trotz",
          "während",
          "des",
          "ob",
          "wie"
        ]
      }
    },
    {
      "id": "w-26b",
      "week": 26,
      "n": 50,
      "level": "B1",
      "emoji": "📢",
      "title": "Grund dafür ist ein Schaf",
      "tema": "vida",
      "grammar": "el genitivo (wegen des…, der Anfang der Reise) y las preguntas indirectas con ob, wann, warum",
      "text": "Der Zug nach Hannover steht. Niemand weiß, warum er steht und wann er weiterfährt.\n\nAm Anfang der Reise hat jeder auf sein Handy gesehen. Jetzt sieht eine Frau aus dem Fenster. «Wissen Sie, ob wir schon in der Nähe von Göttingen sind?», fragt sie ihren Nachbarn.\n\nEine Stimme sagt: «Wegen eines Tieres auf der Strecke haben wir etwa dreißig Minuten Verspätung. Grund dafür ist ein Schaf.»\n\nEin Schaf! Der ganze Wagen lacht. Ein Mann fragt, ob jemand das Schaf sehen kann. Ein Kind möchte wissen, wie das Schaf heißt.\n\nNach einer Stunde teilt eine alte Frau die Hälfte ihres Kuchens mit einem Studenten. Der Student erklärt ihr, wie man mit dem Handy telefoniert und Fotos schickt. Während der Pause ruft sie ihre Tochter an: «Ich weiß nicht, wann ich ankomme. Aber es ist sehr nett hier!»\n\nDann sagt die Stimme: «Das Schaf ist gegangen. Wir danken Ihnen und auch dem Schaf.»\n\nAm Ende der Reise sagen alle «Tschüss» und «Alles Gute». Das passiert in deutschen Zügen fast nie. Die Mutter des Kindes fragt sich noch heute, ob das Schaf wirklich da war.",
      "gloss": {
        "schaf": "oveja",
        "weiterfährt": "sigue viaje",
        "nähe": "(in der Nähe von: cerca de)",
        "stimme": "voz",
        "tieres": "animal",
        "strecke": "vía",
        "etwa": "más o menos",
        "minuten": "minutos",
        "verspätung": "demora",
        "grund": "motivo",
        "dafür": "de eso",
        "ganze": "todo",
        "wagen": "vagón",
        "lacht": "se ríe",
        "jemand": "alguien",
        "teilt": "comparte",
        "hälfte": "mitad",
        "student": "estudiante",
        "studenten": "estudiante",
        "erklärt": "explica",
        "pause": "pausa",
        "tochter": "hija",
        "ende": "final",
        "anfang": "principio",
        "passiert": "pasa",
        "zügen": "trenes",
        "fast": "casi",
        "nie": "nunca",
        "wirklich": "de verdad",
        "deutschen": "alemanes",
        "gute": "(alles Gute: que te vaya bien)",
        "telefoniert": "habla por teléfono",
        "fotos": "fotos",
        "jeder": "cada uno",
        "niemand": "nadie",
        "nachbarn": "el de al lado",
        "handy": "celular",
        "steht": "está parado",
        "stunde": "hora"
      },
      "questions": [
        [
          "¿Por qué está parado el tren?",
          [
            "porque se rompió el motor",
            "porque hay un animal en la vía",
            "porque el maquinista bajó"
          ],
          "porque hay un animal en la vía"
        ],
        [
          "¿Qué cambia entre los pasajeros?",
          [
            "se enojan y piden la plata",
            "se bajan y siguen a pie",
            "empiezan a hablar y a compartir"
          ],
          "empiezan a hablar y a compartir"
        ],
        [
          "¿Qué duda le queda a la madre?",
          [
            "si la oveja existió de verdad",
            "si llegó en el tren correcto",
            "si el estudiante era sincero"
          ],
          "si la oveja existió de verdad"
        ]
      ],
      "vf": [
        [
          "Am Anfang der Reise haben alle viel gesprochen.",
          "falsch",
          "Am Anfang der Reise hat jeder auf sein Handy gesehen."
        ],
        [
          "Die alte Frau teilt ihren Kuchen.",
          "richtig"
        ],
        [
          "Der Student fährt nach Berlin.",
          "steht nicht im Text"
        ],
        [
          "Das Schaf ist am Ende weg.",
          "richtig"
        ],
        [
          "Der Zug war sehr alt.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que meten una pregunta adentro de otra frase",
        "targets": [
          "warum",
          "wann",
          "ob",
          "wie"
        ]
      }
    },
    {
      "id": "w-27",
      "week": 27,
      "n": 51,
      "level": "B1",
      "emoji": "🌹",
      "title": "Papier aus der Luft",
      "tema": "historia",
      "grammar": "la voz pasiva en presente y Präteritum (y quién lo hace, con von)",
      "text": "München, 1942. Eine Gruppe von Studenten will nicht mehr schweigen. Nachts schreiben sie Texte gegen Hitler und gegen den Krieg. Diese Flugblätter werden heimlich gedruckt, in Umschläge gesteckt und mit der Post verschickt. Die Gruppe nennt sich «Weiße Rose». Bald macht auch Sophie Scholl mit, 21 Jahre alt, Studentin der Biologie und der Philosophie.\n\nAm 18. Februar 1943 gehen Sophie und ihr Bruder Hans mit einem Koffer in die Universität. Während der Vorlesungen sind die Flure leer, und die Flugblätter werden schnell vor die Türen gelegt. Am Ende ist noch ein Stapel Papier im Koffer. Sophie wirft ihn vom zweiten Stock in die große Halle hinunter. Das sieht der Hausmeister. Die Geschwister werden von ihm festgehalten und dann von der Gestapo verhaftet.\n\nVier Tage später stehen sie vor Gericht, zusammen mit ihrem Freund Christoph Probst. Der Prozess dauert nur wenige Stunden. Die drei werden zum Tode verurteilt und noch am selben Tag hingerichtet.\n\nWar alles umsonst? Nein. Ein Flugblatt wurde aus Deutschland geschmuggelt und kam über Skandinavien nach England. Dort wurde der Text noch einmal gedruckt, und im Sommer 1943 wurde er von britischen Flugzeugen über deutschen Städten abgeworfen. So kamen die Worte der «Weißen Rose» zurück: durch die Luft. An der Universität in München wird bis heute an die Gruppe erinnert.",
      "gloss": {
        "schweigen": "callar, quedarse callados",
        "krieg": "guerra",
        "flugblätter": "volantes, panfletos",
        "flugblatt": "volante, panfleto",
        "heimlich": "en secreto",
        "gedruckt": "impreso",
        "umschläge": "sobres",
        "gesteckt": "metido",
        "verschickt": "enviado",
        "rose": "rosa",
        "vorlesungen": "clases (en la universidad)",
        "stapel": "pila",
        "wirft": "tira",
        "halle": "hall",
        "hinunter": "hacia abajo",
        "hausmeister": "portero, encargado",
        "festgehalten": "retenido",
        "gestapo": "la policía secreta nazi",
        "verhaftet": "detenido, arrestado",
        "gericht": "tribunal",
        "prozess": "juicio",
        "tode": "(zum Tode: a muerte)",
        "verurteilt": "condenado",
        "hingerichtet": "ejecutado",
        "umsonst": "en vano",
        "geschmuggelt": "sacado de contrabando",
        "gruppe": "grupo",
        "texte": "textos",
        "text": "texto",
        "biologie": "biología",
        "philosophie": "filosofía",
        "selben": "mismo",
        "britischen": "británicos",
        "abgeworfen": "lanzado desde el aire",
        "worte": "palabras"
      },
      "questions": [
        [
          "¿Cómo se repartían los volantes en 1942?",
          [
            "lanzados desde aviones",
            "enviados por correo",
            "dejados en las puertas"
          ],
          "enviados por correo"
        ],
        [
          "¿Quién retiene primero a los hermanos en la universidad?",
          [
            "el portero",
            "la Gestapo",
            "un profesor"
          ],
          "el portero"
        ],
        [
          "¿Con qué llaman la atención en la universidad?",
          [
            "con papeles en las puertas",
            "con una valija olvidada",
            "con papeles tirados al hall"
          ],
          "con papeles tirados al hall"
        ]
      ],
      "vf": [
        [
          "Christoph Probst wird zusammen mit den Geschwistern verurteilt.",
          "richtig"
        ],
        [
          "Der Prozess dauerte viele Tage.",
          "falsch",
          "Der Prozess dauert nur wenige Stunden"
        ],
        [
          "Der Hausmeister bekam Geld für seine Hilfe.",
          "steht nicht im Text"
        ],
        [
          "Der Hausmeister wirft das Papier in die Halle.",
          "falsch",
          "Sophie wirft ihn vom zweiten Stock in die große Halle hinunter"
        ],
        [
          "Ein Text der Gruppe wurde auch in England gedruckt.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los participios de la pasiva (lo que se hace, con werden o wurde)",
        "targets": [
          "gedruckt",
          "gesteckt",
          "verschickt",
          "gelegt",
          "festgehalten",
          "verhaftet",
          "verurteilt",
          "hingerichtet",
          "geschmuggelt",
          "abgeworfen",
          "erinnert"
        ]
      }
    },
    {
      "id": "w-27b",
      "week": 27,
      "n": 52,
      "level": "B1",
      "emoji": "🥣",
      "title": "Hermann wird gefüttert",
      "tema": "vida",
      "grammar": "la voz pasiva (wird gefüttert, werden verteilt, wurde gegeben) y lassen",
      "text": "Clara hat ein Glas mit grauem Teig bekommen, dazu einen Brief. «Ich bin Hermann», steht darin. «Ich lebe! Ich darf nicht in den Kühlschrank gestellt werden. Bitte lass mich atmen!»\n\nHermann ist ein Teig, der von Freund zu Freund weitergegeben wird. Zehn Tage lang wird er gepflegt wie ein Haustier. Am ersten Tag lässt man ihn in Ruhe. Dann wird er jeden Tag einmal gerührt. Am fünften Tag wird er gefüttert: mit Mehl, Zucker und Milch. Danach wird wieder gerührt, und am zehnten Tag ist Hermann so groß, dass er geteilt werden muss.\n\nEr wird in vier Teile geteilt. Aus einem Teil wird ein Kuchen gebacken. Die anderen drei werden verschenkt, mit einem Brief.\n\nClara findet die Idee wunderbar. Ein Hermann wird Olga gebracht, einer Herrn Kaya und einer Tom. Zehn Tage später hat jeder von ihnen wieder drei Gläser. Bald wird im ganzen Haus gebacken. Im Treppenhaus riecht es nach Kuchen, und niemand isst mehr zu Abend.\n\nNach sechs Wochen steht wieder ein Glas vor Claras Tür. Und noch eins. Und noch eins.\n\nAn der Haustür hängt jetzt ein Zettel, der von allen unterschrieben wurde: «In diesem Haus werden keine Teige mehr angenommen.»",
      "gloss": {
        "wieder": "otra vez",
        "teig": "masa",
        "teige": "masas",
        "grauem": "gris",
        "atmen": "respirar",
        "haustier": "mascota",
        "ruhe": "paz (in Ruhe lassen: dejar tranquilo)",
        "gerührt": "revuelto",
        "gefüttert": "alimentado",
        "mehl": "harina",
        "zucker": "azúcar",
        "geteilt": "dividido",
        "teile": "partes",
        "teil": "parte",
        "verschenkt": "regaladas",
        "riecht": "huele",
        "treppenhaus": "escalera del edificio",
        "gepflegt": "cuidado",
        "wunderbar": "maravillosa",
        "weitergegeben": "pasado (de mano en mano)",
        "dazu": "además",
        "gebacken": "horneado",
        "angenommen": "aceptadas",
        "haustür": "puerta de entrada",
        "ganzen": "todo",
        "eins": "uno",
        "ersten": "primer",
        "fünften": "quinto",
        "zehnten": "décimo",
        "claras": "de Clara",
        "bald": "pronto",
        "danach": "después",
        "herrn": "al señor",
        "einmal": "una vez",
        "unterschrieben": "firmado",
        "jeder": "cada uno"
      },
      "questions": [
        [
          "¿Qué hay que hacer con Hermann el quinto día?",
          [
            "ponerlo en la heladera",
            "darle de comer",
            "regalarlo"
          ],
          "darle de comer"
        ],
        [
          "¿Por qué se llena la casa de masa?",
          [
            "porque Clara cocina para todos",
            "porque la venden en la escalera",
            "porque cada uno la reparte entre tres más"
          ],
          "porque cada uno la reparte entre tres más"
        ],
        [
          "¿Qué deciden los vecinos al final?",
          [
            "no recibir más masas",
            "abrir una panadería juntos",
            "echar a Clara del edificio"
          ],
          "no recibir más masas"
        ]
      ],
      "vf": [
        [
          "Hermann muss im Kühlschrank stehen.",
          "falsch",
          "Ich darf nicht in den Kühlschrank gestellt werden."
        ],
        [
          "Aus einem Teil wird ein Kuchen gebacken.",
          "richtig"
        ],
        [
          "Der erste Hermann kam aus Hamburg.",
          "steht nicht im Text"
        ],
        [
          "Olga hat einen Hermann bekommen.",
          "richtig"
        ],
        [
          "Herr Kaya mag keinen Kuchen.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los participios de la pasiva (lo que le hacen a la masa o al papel)",
        "targets": [
          "gestellt",
          "weitergegeben",
          "gepflegt",
          "gerührt",
          "gefüttert",
          "geteilt",
          "gebacken",
          "verschenkt",
          "gebracht",
          "unterschrieben",
          "angenommen"
        ]
      }
    },
    {
      "id": "w-28",
      "week": 28,
      "n": 53,
      "level": "B1",
      "emoji": "🧱",
      "title": "Tunnel 29",
      "tema": "historia",
      "grammar": "el Plusquamperfekt y los conectores de tiempo (nachdem, bevor, während, bis, sobald)",
      "text": "Bevor die Mauer kam, fuhren viele Berliner jeden Tag mit der U-Bahn von Ost nach West. In der Nacht zum 13. August 1961 wurde die Grenze geschlossen. Familien und Freunde lebten plötzlich in zwei Welten.\n\nHasso Herschel war noch 1961 in den Westen geflohen, aber seine Schwester Anita war mit ihrem Mann im Osten geblieben, und nun hatten die beiden ein Baby. Im Frühling 1962 lernte er zwei italienische Studenten kennen, die einen Plan hatten: einen Tunnel. Nachdem sie in der Bernauer Straße, direkt an der Mauer, einen Keller gefunden hatten, begannen sie zu graben.\n\nEtwa dreißig Helfer gruben monatelang. Während oben die Soldaten standen, lagen die Studenten unten in der nassen Erde. Oft kam Wasser in den Tunnel, und sie mussten warten, bis es weg war. Auch das Geld war knapp, bis ein amerikanischer Fernsehsender die Filmrechte kaufte. Siebzehn Helfer protestierten später öffentlich: Sie fanden dieses Geschäft falsch.\n\nAm 14. September 1962 war der Tunnel etwa 130 Meter lang. Sobald die Helfer im Osten den Boden eines Kellers geöffnet hatten, kamen die ersten Flüchtlinge. Auf den Knien krochen sie durch die Erde. Nach zwei Tagen waren 29 Menschen im Westen angekommen, auch Anita, ihr Mann und die kleine Astrid.\n\nHeute erinnert eine Tafel in der Schönholzer Straße an den «Tunnel 29». Und Astrid, die als Baby durch die Erde gekommen war, machte 2011 einen Dokumentarfilm über ihren Onkel Hasso.",
      "gloss": {
        "mauer": "muro",
        "grenze": "frontera",
        "geschlossen": "cerrado",
        "welten": "mundos",
        "westen": "Oeste",
        "osten": "Este",
        "geflohen": "huido",
        "keller": "sótano",
        "kellers": "sótano",
        "graben": "cavar",
        "gruben": "cavaron",
        "helfer": "ayudantes",
        "monatelang": "durante meses",
        "soldaten": "soldados",
        "nassen": "mojada",
        "erde": "tierra",
        "knapp": "escaso",
        "fernsehsender": "canal de televisión",
        "filmrechte": "derechos de filmación",
        "ost": "este",
        "west": "oeste",
        "plötzlich": "de repente",
        "nun": "ahora",
        "beiden": "dos",
        "direkt": "justo",
        "amerikanischer": "estadounidense",
        "protestierten": "protestaron",
        "falsch": "incorrecto, mal",
        "öffentlich": "públicamente",
        "geschäft": "negocio",
        "flüchtlinge": "fugitivos, refugiados",
        "knien": "rodillas",
        "krochen": "se arrastraron, gatearon",
        "tafel": "placa",
        "dokumentarfilm": "documental",
        "onkel": "tío"
      },
      "questions": [
        [
          "¿Por qué Hasso Herschel se suma al plan del túnel?",
          [
            "su hermana quedó en el Este",
            "su bebé quedó en el Este",
            "quiere filmar una película"
          ],
          "su hermana quedó en el Este"
        ],
        [
          "¿Qué hacían los que cavaban cuando entraba agua?",
          [
            "la sacaban con baldes",
            "esperaban a que se fuera",
            "salían por el lado este"
          ],
          "esperaban a que se fuera"
        ],
        [
          "¿De dónde sale el nombre «Tunnel 29»?",
          [
            "de los metros que tenía",
            "de los ayudantes que cavaron",
            "de las personas que escaparon"
          ],
          "de las personas que escaparon"
        ]
      ],
      "vf": [
        [
          "Anita war 1961 mit ihrem Bruder geflohen.",
          "falsch",
          "seine Schwester Anita war mit ihrem Mann im Osten geblieben"
        ],
        [
          "Der Tunnel begann in einem Keller in der Bernauer Straße.",
          "richtig"
        ],
        [
          "Hasso und Anita haben noch einen Bruder.",
          "steht nicht im Text"
        ],
        [
          "Astrid hat einen Film über ihren Vater gemacht.",
          "falsch",
          "machte 2011 einen Dokumentarfilm über ihren Onkel Hasso"
        ],
        [
          "Der amerikanische Fernsehsender kam aus New York.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los conectores de tiempo que mandan el verbo al final (después de que, antes de que, mientras, hasta que, en cuanto)",
        "targets": [
          "nachdem",
          "bevor",
          "während",
          "bis",
          "sobald"
        ]
      }
    },
    {
      "id": "w-28b",
      "week": 28,
      "n": 54,
      "level": "B1",
      "emoji": "🕖",
      "title": "Punkt sieben",
      "tema": "vida",
      "grammar": "el Plusquamperfekt (hatte gelernt, war gekommen) y nachdem, bevor, sobald, während",
      "text": "Nachdem Martín drei Jahre in Deutschland gelebt hatte, war er stolz auf eine Sache: Er kam nie mehr zu spät. Früher war er immer eine Stunde nach der Zeit gekommen, wie zu Hause in Buenos Aires. Einmal hatte Jonas die Suppe schon weggestellt, bevor Martín klingelte.\n\nAlso machte er dieses Mal alles richtig. Jonas hatte ihn für Samstag um sieben eingeladen. Bevor Martín losging, kaufte er Blumen. Er hatte gelesen, dass man sie ohne Papier übergibt. Während er im Bus saß, übte er: «Vielen Dank für die Einladung!»\n\nUm zehn vor sieben stand er vor dem Haus. Er wartete, bis die Uhr sieben zeigte. Punkt sieben klingelte er.\n\nLange passierte nichts. Sobald die Tür aufging, wusste Martín, dass etwas nicht stimmte. Jonas trug einen alten Bademantel. Er hatte nasse Haare und eine Scheibe Brot in der Hand.\n\n«Martín! Wie schön! Aber …»\n\n«Bin ich zu spät?»\n\n«Nein», sagte Jonas. «Du bist eine Woche zu früh.»\n\nNachdem sie beide lange gelacht hatten, holte Jonas noch einen Teller. Es gab Brot mit Käse, und die Blumen stellten sie in ein Bierglas. Es wurde der beste Abend des Jahres.\n\nAm nächsten Samstag war Martín wieder um Punkt sieben da. Jonas trug einen Anzug und hatte drei Stunden gekocht. Es war sehr elegant und ein bisschen langweilig.",
      "gloss": {
        "wieder": "otra vez",
        "sache": "cosa",
        "weggestellt": "guardado",
        "klingelte": "tocaba el timbre",
        "losging": "salir",
        "übergibt": "entrega",
        "übte": "practicaba",
        "punkt": "(Punkt sieben: siete en punto)",
        "aufging": "se abrió",
        "stimmte": "(etwas stimmte nicht: algo andaba mal)",
        "bademantel": "bata",
        "nasse": "mojado",
        "scheibe": "rebanada",
        "gelacht": "reído",
        "teller": "plato",
        "bierglas": "vaso de cerveza",
        "elegant": "elegante",
        "trug": "llevaba puesto",
        "nie": "(nie mehr: nunca más)",
        "also": "así que",
        "mal": "vez",
        "richtig": "bien",
        "beide": "los dos",
        "holte": "fue a buscar",
        "nächsten": "siguiente",
        "wusste": "supo",
        "haare": "pelo",
        "vielen": "(vielen Dank: muchas gracias)",
        "stolz": "orgulloso",
        "einmal": "una vez",
        "zeigte": "marcó",
        "anzug": "traje",
        "passierte": "pasó"
      },
      "questions": [
        [
          "¿Qué le había pasado antes a Martín con Jonas?",
          [
            "llegó cuando ya habían guardado la sopa",
            "llegó sin flores y sin avisar",
            "llegó a la casa equivocada"
          ],
          "llegó cuando ya habían guardado la sopa"
        ],
        [
          "¿Cuál fue el error esta vez?",
          [
            "tocó el timbre de otro piso",
            "fue el sábado anterior",
            "llegó una hora tarde"
          ],
          "fue el sábado anterior"
        ],
        [
          "¿Cuál de las dos noches prefirió Martín?",
          [
            "la de la cena preparada",
            "le dieron igual las dos",
            "la del pan con queso"
          ],
          "la del pan con queso"
        ]
      ],
      "vf": [
        [
          "Martín lebt seit drei Jahren in Deutschland.",
          "richtig"
        ],
        [
          "Jonas hatte drei Freunde eingeladen.",
          "steht nicht im Text"
        ],
        [
          "Martín klingelte um zehn vor sieben.",
          "falsch",
          "Er wartete, bis die Uhr sieben zeigte."
        ],
        [
          "Am zweiten Samstag trug Jonas einen Anzug.",
          "richtig"
        ],
        [
          "Die Blumen waren rot.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los conectores de tiempo",
        "targets": [
          "nachdem",
          "bevor",
          "während",
          "bis",
          "sobald"
        ]
      }
    },
    {
      "id": "w-29",
      "week": 29,
      "n": 55,
      "level": "B1",
      "emoji": "🌾",
      "title": "Getreide, Geld und Theorie",
      "tema": "sociología",
      "grammar": "los conectores dobles (entweder … oder, weder … noch, sowohl … als auch, zwar … aber, je … desto)",
      "text": "Felix Weil kam 1898 in Buenos Aires zur Welt. Sein Vater Hermann, ein Kaufmann aus Deutschland, war dort mit Getreide sehr reich geworden. Mit neun Jahren kam Felix nach Frankfurt, ging dort zur Schule und wurde später Marxist. Er hatte also sowohl Millionen als auch linke Ideen.\n\n1923 gründeten Vater und Sohn in Frankfurt ein Institut, das die Gesellschaft erforschen sollte. Die Behörden bekamen zwar einen langen Plan, aber von Marxismus stand darin kein Wort. Von 1931 an leitete der Philosoph Max Horkheimer das Institut. Er wollte nicht nur Philosophen, sondern auch Ökonomen und Psychologen an einen Tisch bringen. Eine ihrer Fragen war: Warum gehorchen so viele Menschen, wenn sie dafür weder Brot noch Freiheit bekommen?\n\n1933 schlossen die Nazis das Institut. Viele Mitarbeiter kamen aus jüdischen Familien. Sie konnten entweder fliehen oder ihr Leben riskieren. Horkheimer war aber vorsichtig gewesen: Das Geld des Instituts lag schon im Ausland, und so konnte die Arbeit in New York weitergehen.\n\nIm Exil schrieb Horkheimer mit Theodor W. Adorno ein dunkles Buch: «Dialektik der Aufklärung». Eine seiner Ideen ist: Je besser die Menschen die Natur beherrschen, desto leichter beherrschen sie auch andere Menschen. Der Fortschritt bringt also nicht nur Freiheit, sondern auch neue Gewalt.\n\n1951 war das Institut wieder in Frankfurt. Heute kennt man diese Philosophen als «Frankfurter Schule». Ihr Startkapital kam vom Getreide aus Argentinien.",
      "gloss": {
        "getreide": "granos, cereales",
        "kaufmann": "comerciante",
        "linke": "de izquierda",
        "millionen": "millones",
        "marxist": "marxista",
        "marxismus": "marxismo",
        "gesellschaft": "sociedad",
        "erforschen": "investigar",
        "behörden": "autoridades (oficinas del Estado)",
        "leitete": "dirigió",
        "ökonomen": "economistas",
        "psychologen": "psicólogos",
        "gehorchen": "obedecen",
        "freiheit": "libertad",
        "schlossen": "cerraron",
        "jüdischen": "judías",
        "fliehen": "huir",
        "ausland": "extranjero",
        "exil": "exilio",
        "welt": "(zur Welt kommen: nacer)",
        "wort": "palabra",
        "philosoph": "filósofo",
        "philosophen": "filósofos",
        "nazis": "nazis",
        "riskieren": "arriesgar",
        "weitergehen": "seguir",
        "wieder": "de nuevo",
        "darin": "ahí (adentro)",
        "dialektik": "dialéctica",
        "aufklärung": "Ilustración, Iluminismo",
        "natur": "naturaleza",
        "beherrschen": "dominan",
        "fortschritt": "progreso",
        "gewalt": "violencia",
        "startkapital": "capital inicial"
      },
      "questions": [
        [
          "¿Qué idea trae «Dialektik der Aufklärung»?",
          [
            "dominar la naturaleza nos hace más libres",
            "el progreso trae libertad y menos violencia",
            "dominar la naturaleza lleva a dominar a otros"
          ],
          "dominar la naturaleza lleva a dominar a otros"
        ],
        [
          "¿Qué no decía el plan que recibieron las autoridades?",
          [
            "que iba a estar en Fráncfort",
            "que sus ideas eran marxistas",
            "que iba a estudiar la sociedad"
          ],
          "que sus ideas eran marxistas"
        ],
        [
          "¿Por qué el trabajo pudo seguir en Nueva York?",
          [
            "la plata ya estaba en el extranjero",
            "Weil mandó plata desde Buenos Aires",
            "los nazis devolvieron la plata"
          ],
          "la plata ya estaba en el extranjero"
        ]
      ],
      "vf": [
        [
          "Im Institut arbeiteten nur Philosophen.",
          "falsch",
          "Er wollte nicht nur Philosophen, sondern auch Ökonomen und Psychologen an einen Tisch bringen"
        ],
        [
          "Horkheimer und Adorno schrieben ein Buch zusammen.",
          "richtig"
        ],
        [
          "1951 war das Institut noch in New York.",
          "falsch",
          "1951 war das Institut wieder in Frankfurt"
        ],
        [
          "Die Mutter von Felix Weil kam aus Argentinien.",
          "steht nicht im Text"
        ],
        [
          "Felix Weil ist in Argentinien geboren.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá la primera palabra de cada conector doble (sowohl … als auch → sowohl)",
        "targets": [
          "sowohl",
          "zwar",
          "nicht",
          "weder",
          "entweder",
          "je"
        ]
      }
    },
    {
      "id": "w-29b",
      "week": 29,
      "n": 56,
      "level": "B1",
      "emoji": "🚗",
      "title": "Ein Auto für vier",
      "tema": "vida",
      "grammar": "entweder … oder, weder … noch, sowohl … als auch, zwar … aber, je … desto",
      "text": "Vier Nachbarn in Köln, vier Autos, und jeden Abend dieselbe Frage: Wo ist ein Parkplatz frei? Entweder fuhr man zwanzig Minuten im Kreis, oder man parkte falsch.\n\nEines Tages rechnete Frau Yilmaz nach. Ihr Auto stand 23 von 24 Stunden am Tag. Es kostete sowohl Steuern als auch Versicherung, und es wurde zwar älter, aber nicht benutzt. Den Nachbarn ging es genauso.\n\n«Wir brauchen nicht vier Autos», sagte sie. «Wir brauchen eins und einen Kalender.»\n\nAm Anfang war es schwierig. Herr Nowak ließ weder Benzin im Tank noch das Radio in Ruhe. Tom vergaß nicht nur seinen Schal im Auto, sondern auch einmal eine Pizza. Und an Weihnachten wollten natürlich alle fahren.\n\nDann machten sie drei Regeln. Erstens: Wer fährt, tankt. Zweitens: Je früher man das Auto reserviert, desto sicherer bekommt man es. Drittens: Man isst entweder vorher oder nachher, aber nicht im Auto.\n\nInzwischen funktioniert es seit zwei Jahren. Je länger sie teilen, desto weniger fahren sie. Zum Supermarkt geht niemand mehr allein: Entweder nimmt einer die Listen von allen mit, oder sie fahren zu viert und trinken danach Kaffee.\n\nDas Auto ist zwar weder neu noch schön, aber es hat einen Namen. Es heißt «Uns».",
      "gloss": {
        "falsch": "mal",
        "parkplatz": "lugar para estacionar",
        "kreis": "(im Kreis fahren: dar vueltas)",
        "rechnete": "(rechnete nach: sacó la cuenta)",
        "nach": "(rechnete nach: sacó la cuenta)",
        "versicherung": "seguro",
        "benzin": "nafta",
        "tank": "tanque",
        "radio": "radio",
        "ruhe": "paz (in Ruhe lassen: no tocar)",
        "natürlich": "por supuesto",
        "regeln": "reglas",
        "erstens": "primero",
        "zweitens": "segundo",
        "drittens": "tercero",
        "tankt": "carga nafta",
        "reserviert": "reserva",
        "sicherer": "más seguro",
        "vorher": "antes",
        "nachher": "después",
        "funktioniert": "funciona",
        "teilen": "comparten",
        "listen": "listas",
        "viert": "(zu viert: los cuatro juntos)",
        "dieselbe": "la misma",
        "eines": "(eines Tages: un día)",
        "kalender": "calendario",
        "benutzt": "usado",
        "genauso": "igual",
        "ließ": "dejaba",
        "parkte": "estacionaba",
        "frei": "libre",
        "inzwischen": "ya",
        "vergaß": "se olvidaba",
        "eins": "uno",
        "weihnachten": "Navidad",
        "schwierig": "difícil",
        "allein": "solo",
        "namen": "nombre",
        "minuten": "minutos",
        "uns": "nosotros, nuestro",
        "steuern": "impuestos"
      },
      "questions": [
        [
          "¿Qué descubre Frau Yilmaz?",
          [
            "que su auto gasta mucha nafta",
            "que su auto está mal estacionado",
            "que su auto casi no se usa"
          ],
          "que su auto casi no se usa"
        ],
        [
          "¿Qué hacía mal Herr Nowak?",
          [
            "dejaba el auto sin nafta",
            "comía adentro del auto",
            "no avisaba que lo usaba"
          ],
          "dejaba el auto sin nafta"
        ],
        [
          "¿Qué pasa cuanto más tiempo comparten?",
          [
            "pelean más por el auto",
            "usan menos el auto",
            "quieren comprar otro"
          ],
          "usan menos el auto"
        ]
      ],
      "vf": [
        [
          "Tom hat einmal eine Pizza im Auto vergessen.",
          "richtig"
        ],
        [
          "Das Auto ist ganz neu.",
          "falsch",
          "Das Auto ist zwar weder neu noch schön"
        ],
        [
          "Frau Yilmaz arbeitet in Bremen.",
          "steht nicht im Text"
        ],
        [
          "Wer fährt, muss tanken.",
          "richtig"
        ],
        [
          "Das Auto hat 5000 Euro gekostet.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá estas palabras de pareja: entweder, oder, weder, noch, sowohl, zwar, je, desto",
        "targets": [
          "entweder",
          "oder",
          "weder",
          "noch",
          "sowohl",
          "zwar",
          "je",
          "desto"
        ]
      }
    },
    {
      "id": "w-30",
      "week": 30,
      "n": 57,
      "level": "B1",
      "emoji": "🧳",
      "title": "Ein Tag zu spät",
      "tema": "filosofía",
      "grammar": "el Konjunktiv II del pasado (wäre gekommen, hätte gewusst) y los irreales",
      "text": "Im September 1940 war der deutsche Philosoph Walter Benjamin in Frankreich nicht mehr sicher. Er war Jude und musste vor den Nazis fliehen. Ein Visum für die USA hatte er schon, aber Frankreich ließ ihn nicht gehen.\n\nEine junge Frau, Lisa Fittko, zeigte ihm einen geheimen Weg über die Pyrenäen. Benjamin war 48 Jahre alt und hatte ein krankes Herz. Alle zehn Minuten machte er eine kurze Pause. In der Hand trug er eine schwere Tasche. Darin war ein Manuskript, das bis heute niemand gefunden hat.\n\nAm Abend erreichte er mit einer kleinen Gruppe das spanische Dorf Portbou. Dort hörten sie, dass die Polizei seit diesem Tag keine Flüchtlinge mehr ins Land ließ: Am nächsten Morgen sollten sie zurück nach Frankreich. In dieser Nacht nahm sich Benjamin im Hotel wahrscheinlich das Leben. Danach durften die anderen weiterreisen.\n\nHannah Arendt, die ihn aus Paris kannte, hat später über diesen Zufall geschrieben. Wäre Benjamin einen Tag früher gekommen, wäre er ohne Probleme weitergereist. Und einen Tag später? Dann hätten die Leute in Marseille schon von der neuen Regel gehört, und Benjamin wäre gar nicht losgegangen. Nur an diesem einen Tag war die Katastrophe möglich.\n\nEinen seiner letzten Texte, «Über den Begriff der Geschichte», hatte Benjamin vorher Arendt gegeben. Sie kam 1941 über Spanien nach New York und brachte den Text mit. Welche Bücher hätte Benjamin dort noch geschrieben? Wäre er in Amerika glücklich geworden? Das weiß niemand.",
      "gloss": {
        "jude": "judío",
        "fliehen": "huir",
        "visum": "visa",
        "geheimen": "secreto",
        "herz": "corazón",
        "schwere": "pesada",
        "manuskript": "manuscrito",
        "flüchtlinge": "refugiados",
        "polizei": "policía",
        "philosoph": "filósofo",
        "nazis": "nazis",
        "trug": "llevaba",
        "darin": "ahí adentro",
        "gruppe": "grupo",
        "spanische": "español",
        "texte": "textos",
        "text": "texto",
        "regel": "regla",
        "leben": "(sich das Leben nehmen: quitarse la vida)",
        "wahrscheinlich": "probablemente",
        "losgegangen": "salido, puesto en marcha",
        "katastrophe": "catástrofe",
        "geschichte": "historia"
      },
      "questions": [
        [
          "¿Cómo hizo Benjamin el cruce?",
          [
            "caminando toda la noche",
            "parando cada diez minutos",
            "parando diez minutos por hora"
          ],
          "parando cada diez minutos"
        ],
        [
          "¿Qué hicieron los otros del grupo después de esa noche?",
          [
            "volvieron a Francia",
            "se quedaron en el pueblo",
            "pudieron seguir viaje"
          ],
          "pudieron seguir viaje"
        ],
        [
          "¿Qué idea de Arendt cuenta el texto?",
          [
            "otro día se habría salvado",
            "en París se habría salvado",
            "en América habría sido feliz"
          ],
          "otro día se habría salvado"
        ]
      ],
      "vf": [
        [
          "Benjamin kam allein in Portbou an.",
          "falsch",
          "erreichte er mit einer kleinen Gruppe das spanische Dorf Portbou"
        ],
        [
          "Benjamin hatte ein Visum für die USA.",
          "richtig"
        ],
        [
          "Lisa Fittko hat Benjamin vorher in Berlin kennengelernt.",
          "steht nicht im Text"
        ],
        [
          "Das Manuskript aus seiner Tasche ist heute in New York.",
          "falsch",
          "ein Manuskript, das bis heute niemand gefunden hat"
        ],
        [
          "Benjamin sprach sehr gut Spanisch.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los auxiliares del Konjunktiv II (lo que no pasó); ojo: hatte, sin diéresis, sí pasó",
        "targets": [
          "wäre",
          "hätte",
          "hätten"
        ]
      }
    },
    {
      "id": "w-30b",
      "week": 30,
      "n": 58,
      "level": "B1",
      "emoji": "📧",
      "title": "An alle",
      "tema": "vida",
      "grammar": "el pasado imaginado: hätte ich doch …, wenn ich … hätte, wäre …; als ob",
      "text": "Um 10:14 Uhr drückte Carla auf «Senden». Um 10:15 Uhr wünschte sie, sie wäre nie geboren worden.\n\nDie Mail war für ihre Kollegin Lena gewesen. «Der neue Plan vom Chef ist schrecklich», stand darin. «Hätte er doch vorher jemanden gefragt!» Aber oben, neben «An», stand nicht «Lena». Dort stand «Alle». Hundertzwölf Personen.\n\nHätte sie nur einmal hingesehen! Wenn sie nicht so müde gewesen wäre, hätte sie es bemerkt. Wenn sie Kaffee getrunken hätte, wäre das nicht passiert. Und wenn sie zu Lena gegangen wäre, statt zu schreiben, hätte niemand etwas gehört.\n\nIm Büro war es still. Alle sahen auf ihre Bildschirme, als ob sie nichts gelesen hätten. Herr Berger lächelte, als wäre heute sein Geburtstag.\n\nUm elf kam eine Antwort vom Chef. Auch an alle. Carla konnte sie fast nicht öffnen.\n\n«Liebe Carla, du hast recht. Ich hätte euch fragen sollen. Wenn mir das früher jemand gesagt hätte, hätten wir eine Menge Zeit gespart. Heute um drei sprechen wir gemeinsam über den Plan. Es gibt Kuchen.»\n\nUm drei saßen alle zusammen. Es wurde ein besserer Plan.\n\n«Du warst sehr mutig», sagte ein junger Kollege danach.\n\nCarla dachte kurz nach. Sie hätte ihm die Wahrheit sagen können.\n\n«Danke», sagte sie.",
      "gloss": {
        "worden": "(geboren worden: nacida)",
        "drückte": "apretó",
        "senden": "enviar",
        "wünschte": "deseó",
        "geboren": "(geboren worden: nacida)",
        "schrecklich": "espantoso",
        "darin": "ahí",
        "jemanden": "a alguien",
        "personen": "personas",
        "hingesehen": "mirado",
        "bemerkt": "notado",
        "bildschirme": "pantallas",
        "lächelte": "sonreía",
        "fast": "casi",
        "menge": "(eine Menge: un montón de)",
        "gespart": "ahorrado",
        "gemeinsam": "juntos",
        "mutig": "valiente",
        "wahrheit": "verdad",
        "nach": "(dachte nach: pensó)",
        "vorher": "antes",
        "oben": "arriba",
        "still": "en silencio",
        "hundertzwölf": "ciento doce",
        "statt": "en vez de",
        "zusammen": "juntos",
        "nie": "nunca",
        "passiert": "pasado",
        "plan": "plan",
        "recht": "(du hast recht: tenés razón)",
        "neben": "al lado de"
      },
      "questions": [
        [
          "¿Cuál fue el error de Carla?",
          [
            "le mandó el mail a otra Lena",
            "le mandó el mail a toda la empresa",
            "se olvidó de adjuntar el plan"
          ],
          "le mandó el mail a toda la empresa"
        ],
        [
          "¿Cómo reacciona el jefe?",
          [
            "la llama a su oficina a las tres",
            "hace de cuenta que no lo leyó",
            "le da la razón delante de todos"
          ],
          "le da la razón delante de todos"
        ],
        [
          "¿Qué se guarda Carla al final?",
          [
            "que fue sin querer",
            "que el plan era de ella",
            "que Lena no la ayudó"
          ],
          "que fue sin querer"
        ]
      ],
      "vf": [
        [
          "Die Mail war für Herrn Berger.",
          "falsch",
          "Die Mail war für ihre Kollegin Lena gewesen."
        ],
        [
          "Der Chef findet, dass Carla recht hat.",
          "richtig"
        ],
        [
          "Carla hatte an diesem Morgen drei Kaffee getrunken.",
          "falsch",
          "Wenn sie Kaffee getrunken hätte, wäre das nicht passiert."
        ],
        [
          "Der junge Kollege heißt Paul.",
          "steht nicht im Text"
        ],
        [
          "Um drei gab es Kuchen.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que imaginan lo que no pasó",
        "targets": [
          "hätte",
          "wäre",
          "hätten"
        ]
      }
    },
    {
      "id": "w-31",
      "week": 31,
      "n": 59,
      "level": "B1",
      "emoji": "⏱️",
      "title": "Eine Küche mit der Stoppuhr",
      "tema": "sociología",
      "grammar": "la pasiva con modales (muss gebaut werden), en Perfekt (ist gebaut worden) y de estado (ist geplant)",
      "text": "Frankfurt, 1926. In der Stadt fehlen Wohnungen. Tausende müssen schnell gebaut werden, und die Miete darf nicht hoch sein. Für die Küche wird eine junge Architektin aus Wien geholt: Margarete Lihotzky.\n\nIhre Idee ist politisch. Immer mehr Frauen arbeiten im Büro oder in der Fabrik, aber zu Hause wartet die zweite Arbeit. Auch diese Arbeit, findet Lihotzky, kann wie in einer modernen Fabrik geplant werden. Mit der Stoppuhr wird jede Bewegung gemessen. Kein Schritt soll umsonst gemacht werden.\n\nDie fertige Küche ist nur 1,9 Meter breit und 3,4 Meter lang. Hier ist alles geplant: Die Schränke sind fest eingebaut, für Mehl, Reis und Zucker gibt es kleine Schubladen aus Metall, und das Holz ist blaugrün gestrichen, weil man glaubt, dass Fliegen diese Farbe nicht mögen. In wenigen Jahren sind in Frankfurt rund zehntausend solche Küchen gebaut worden. Unsere moderne Einbauküche hat hier ihren Anfang.\n\nAber die Küche ist auch kritisiert worden. Die Schubladen konnten leicht von Kindern geöffnet werden, und für zwei Personen war der Raum zu klein. Fünfzig Jahre später sagten Feministinnen: In dieser Küche ist die Hausfrau allein gelassen worden. Was muss also geändert werden, die Küche oder die Familie?\n\nUnd Lihotzky? 1941 ist sie als Kommunistin von der Gestapo verhaftet worden, und erst 1945 war sie wieder frei. Sie ist fast 103 Jahre alt geworden. Mit hundert Jahren erzählte sie, dass sie vor 1926 nie selbst gekocht hatte. In Wien kochte ihre Mutter, und in Frankfurt ging sie ins Gasthaus.",
      "gloss": {
        "architektin": "arquitecta",
        "politisch": "política",
        "stoppuhr": "cronómetro",
        "bewegung": "movimiento",
        "gemessen": "medido",
        "schritt": "paso",
        "umsonst": "en vano",
        "breit": "de ancho",
        "eingebaut": "empotrados",
        "mehl": "harina",
        "reis": "arroz",
        "zucker": "azúcar",
        "metall": "metal",
        "holz": "madera",
        "blaugrün": "verde azulado",
        "gestrichen": "pintado",
        "fliegen": "moscas",
        "rund": "unas, alrededor de",
        "solche": "como esas",
        "einbauküche": "cocina con muebles a medida",
        "kritisiert": "criticado",
        "feministinnen": "feministas",
        "hausfrau": "ama de casa",
        "geändert": "cambiado",
        "kommunistin": "comunista",
        "gestapo": "la policía secreta nazi",
        "verhaftet": "detenido, arrestado",
        "selbst": "ella misma",
        "gasthaus": "fonda, taberna",
        "wieder": "de nuevo"
      },
      "questions": [
        [
          "¿Qué quería lograr Lihotzky con su cocina?",
          [
            "que la familia cocinara junta",
            "que la casa diera menos trabajo",
            "que la mujer dejara la fábrica"
          ],
          "que la casa diera menos trabajo"
        ],
        [
          "¿Qué criticaron las feministas cincuenta años después?",
          [
            "que los chicos abrían los cajones",
            "que no entraban dos personas",
            "que el ama de casa quedaba sola"
          ],
          "que el ama de casa quedaba sola"
        ],
        [
          "¿Qué le pasó a Lihotzky en 1941?",
          [
            "la detuvo la Gestapo",
            "diseñó otra cocina",
            "quedó otra vez en libertad"
          ],
          "la detuvo la Gestapo"
        ]
      ],
      "vf": [
        [
          "Die Küche war auch in Wien sehr beliebt.",
          "steht nicht im Text"
        ],
        [
          "In Frankfurt sind rund zehntausend solche Küchen gebaut worden.",
          "richtig"
        ],
        [
          "Lihotzky hatte in ihrer eigenen Wohnung auch so eine Küche.",
          "steht nicht im Text"
        ],
        [
          "Als junge Frau in Wien kochte Lihotzky selbst.",
          "falsch",
          "In Wien kochte ihre Mutter"
        ],
        [
          "Zwei Personen hatten in der Küche nicht genug Platz.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá la palabra que cierra la pasiva con modal y la que cierra la pasiva en Perfekt (ojo: «llegar a ser» no es pasiva)",
        "targets": [
          "werden",
          "worden"
        ]
      }
    },
    {
      "id": "w-31b",
      "week": 31,
      "n": 60,
      "level": "B1",
      "emoji": "🛗",
      "title": "Dieser Aufzug wird bald repariert",
      "tema": "vida",
      "grammar": "la pasiva con modal (muss repariert werden) y en el pasado (ist repariert worden)",
      "text": "Montag, erste Woche. Am Aufzug hängt ein Schild: «Dieser Aufzug ist kaputt. Er wird bald repariert.»\n\nFreitag, erste Woche. Jemand hat mit Bleistift darunter geschrieben: «Was heißt ‹bald›?»\n\nZweite Woche. Ein neues Schild: «Ein Ersatzteil muss bestellt werden. Der Aufzug kann leider nicht benutzt werden. Die Hausverwaltung.»\n\nDritte Woche. Daneben klebt ein Zettel: «Ich bin 81 und wohne im fünften Stock. Können meine Einkäufe bitte auch repariert werden? Elsa Hartmann.»\n\nDritte Woche, einen Tag später. Eine Liste, mit Kugelschreiber geschrieben: «Montag: Tom. Dienstag: Familie Kaya. Mittwoch: Clara. Donnerstag: Felix. Wer noch? Die Taschen von Frau Hartmann müssen vor zwölf Uhr nach oben gebracht werden.»\n\nFünfte Woche. «Das Ersatzteil ist geliefert worden, aber es war das falsche.»\n\nDarunter, in drei verschiedenen Schriften: «Natürlich.» «Natürlich.» «Wer möchte Kuchen? 5. Stock, Sonntag, 15 Uhr. E. H.»\n\nAchte Woche. «Der Aufzug ist repariert worden und kann wieder benutzt werden. Wir danken für Ihre Geduld.»\n\nNeunte Woche. Alle fahren wieder mit dem Aufzug. Niemand trifft sich mehr auf der Treppe.\n\nZehnte Woche. Ein kleiner Zettel, eine ruhige Handschrift: «Der Aufzug funktioniert leider sehr gut. Die Liste wird trotzdem nicht abgehängt. Kuchen gibt es weiter jeden Sonntag. Bitte zu Fuß kommen! E. H.»",
      "gloss": {
        "schild": "cartel",
        "geliefert": "entregado",
        "bleistift": "lápiz",
        "darunter": "abajo",
        "hausverwaltung": "administración del edificio",
        "daneben": "al lado",
        "klebt": "está pegado",
        "einkäufe": "compras",
        "kugelschreiber": "birome",
        "verschiedenen": "distintas",
        "schriften": "letras (de distintas personas)",
        "natürlich": "por supuesto",
        "geduld": "paciencia",
        "handschrift": "letra",
        "funktioniert": "funciona",
        "abgehängt": "descolgada",
        "weiter": "todavía, como siempre",
        "benutzt": "usado",
        "bestellt": "pedido",
        "treppe": "escalera",
        "liste": "lista",
        "e": "E.",
        "h": "H.",
        "erste": "primera",
        "zweite": "segunda",
        "dritte": "tercera",
        "fünfte": "quinta",
        "fünften": "quinto",
        "achte": "octava",
        "neunte": "novena",
        "zehnte": "décima",
        "stock": "piso",
        "bald": "pronto",
        "oben": "arriba",
        "falsche": "equivocado",
        "wieder": "de nuevo",
        "elsa": "Elsa",
        "trifft": "(trifft sich: se encuentra)",
        "später": "después"
      },
      "questions": [
        [
          "¿Qué problema tiene Frau Hartmann?",
          [
            "no puede subir las compras",
            "no puede pagar el arreglo",
            "no puede leer los carteles"
          ],
          "no puede subir las compras"
        ],
        [
          "¿Qué pasó en la quinta semana?",
          [
            "el ascensor volvió a andar",
            "llegó una pieza equivocada",
            "se cayó la lista"
          ],
          "llegó una pieza equivocada"
        ],
        [
          "¿Por qué escribe «leider», «por desgracia», si el ascensor anda bien?",
          [
            "porque le da miedo usarlo",
            "porque hace demasiado ruido",
            "porque ya no se cruza con los vecinos"
          ],
          "porque ya no se cruza con los vecinos"
        ]
      ],
      "vf": [
        [
          "Tom hilft am Montag.",
          "richtig"
        ],
        [
          "Der Aufzug ist nach einer Woche repariert worden.",
          "falsch",
          "Achte Woche. «Der Aufzug ist repariert worden"
        ],
        [
          "Die Reparatur hat 4000 Euro gekostet.",
          "steht nicht im Text"
        ],
        [
          "Frau Hartmann wohnt im fünften Stock.",
          "richtig"
        ],
        [
          "Clara wohnt im dritten Stock.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las formas de werden (la acción que alguien hace)",
        "targets": [
          "wird",
          "werden",
          "worden"
        ]
      }
    },
    {
      "id": "w-32",
      "week": 32,
      "n": 61,
      "level": "B1",
      "emoji": "🕯️",
      "title": "Vierzehn Sekunden",
      "tema": "política",
      "grammar": "sustantivo + verbo que dicen una sola cosa (eine Entscheidung treffen, in Kraft treten, eine Rolle spielen)",
      "text": "Am 7. Dezember 1970 war Bundeskanzler Willy Brandt in Warschau. Ein Vertrag mit Polen sollte endlich den Dialog zwischen den beiden Ländern in Gang bringen. Fünfundzwanzig Jahre nach dem Krieg war das Misstrauen noch groß.\n\nVor der Unterschrift besuchte Brandt das Denkmal für die Helden des Warschauer Ghettos. Vor dem Denkmal lagen schon Blumen. Brandt ging einen Schritt zurück und fiel plötzlich auf die Knie. Etwa vierzehn Sekunden lang blieb er so, ohne ein Wort. Niemand hatte vorher Bescheid gewusst. Später schrieb Brandt, dass er nichts geplant hatte: Er traf die Entscheidung in diesem Moment, weil Worte nicht genug waren. Er selbst war 1933 vor den Nazis nach Norwegen geflohen. Nicht seine eigene Schuld brachte er zum Ausdruck, sondern die Schuld seines Landes.\n\nIn Deutschland stellten viele Menschen die Frage: Durfte ein Kanzler das tun? In einer Umfrage des «Spiegel» fanden 41 Prozent die Geste richtig, 48 Prozent fanden sie übertrieben. Die Opposition übte scharfe Kritik an dem Vertrag. Und in Polen kam der Kniefall kaum zur Sprache: Einige Zeitungen zeigten nur ein kleines Foto, auf dem man Brandt fast nicht sah.\n\n1971 bekam Brandt den Friedensnobelpreis, und 1972 trat der Vertrag in Kraft. Was hat bei der Versöhnung die größere Rolle gespielt, das Papier oder die Geste? An den Text des Vertrags erinnert sich heute kaum jemand. An die vierzehn Sekunden erinnern sich sehr viele.",
      "gloss": {
        "bundeskanzler": "canciller federal",
        "kanzler": "canciller",
        "vertrag": "tratado",
        "vertrags": "tratado",
        "krieg": "guerra",
        "misstrauen": "desconfianza",
        "denkmal": "monumento",
        "helden": "héroes",
        "ghettos": "gueto (barrio donde los nazis encerraron a los judíos)",
        "schritt": "paso",
        "knie": "rodillas",
        "geflohen": "huido",
        "schuld": "culpa",
        "umfrage": "encuesta",
        "geste": "gesto",
        "übertrieben": "exagerado",
        "opposition": "oposición",
        "scharfe": "dura",
        "kniefall": "el acto de arrodillarse",
        "friedensnobelpreis": "premio Nobel de la Paz",
        "versöhnung": "reconciliación",
        "worte": "palabras",
        "beiden": "dos",
        "plötzlich": "de repente",
        "sekunden": "segundos",
        "wort": "palabra",
        "selbst": "(er selbst: él mismo)",
        "nazis": "nazis",
        "kaum": "casi no, apenas",
        "text": "texto",
        "dialog": "diálogo",
        "prozent": "por ciento"
      },
      "questions": [
        [
          "¿Cuándo decidió Brandt arrodillarse, según lo que escribió?",
          [
            "unos días antes del viaje",
            "al firmar el tratado",
            "en ese mismo momento"
          ],
          "en ese mismo momento"
        ],
        [
          "¿Por qué no se trataba de una culpa personal?",
          [
            "en 1933 había huido de los nazis",
            "en 1933 era demasiado joven para votar",
            "en 1933 había votado en contra"
          ],
          "en 1933 había huido de los nazis"
        ],
        [
          "¿Cómo mostraron el gesto algunos diarios polacos?",
          [
            "con una foto enorme en la tapa",
            "con una foto chica y poco clara",
            "con un dibujo contra el tratado"
          ],
          "con una foto chica y poco clara"
        ]
      ],
      "vf": [
        [
          "Der Vertrag trat noch 1970 in Kraft.",
          "falsch",
          "1972 trat der Vertrag in Kraft"
        ],
        [
          "Brandt bekam den Friedensnobelpreis ein Jahr nach dem Kniefall.",
          "richtig"
        ],
        [
          "Brandt hat am Abend mit seiner Frau telefoniert.",
          "steht nicht im Text"
        ],
        [
          "In der Umfrage fanden die meisten die Geste richtig.",
          "falsch",
          "fanden 41 Prozent die Geste richtig, 48 Prozent fanden sie übertrieben"
        ],
        [
          "An den Text des Vertrags erinnern sich heute viele.",
          "falsch",
          "An den Text des Vertrags erinnert sich heute kaum jemand"
        ]
      ],
      "hunt": {
        "label": "Tocá el sustantivo de cada pareja sustantivo + verbo (el que pone el significado: Kritik üben → Kritik)",
        "targets": [
          "gang",
          "bescheid",
          "entscheidung",
          "ausdruck",
          "frage",
          "kritik",
          "sprache",
          "kraft",
          "rolle"
        ]
      }
    },
    {
      "id": "w-32b",
      "week": 32,
      "n": 62,
      "level": "B1",
      "emoji": "🪑",
      "title": "Tagesordnungspunkt 4",
      "tema": "vida",
      "grammar": "las parejas de sustantivo y verbo: eine Entscheidung treffen, zur Sprache bringen, in Frage kommen",
      "text": "Einmal im Jahr findet im Haus die große Versammlung statt. Auf der Tagesordnung stehen fünf Punkte. Punkt 1 bis 3 sind nach zwölf Minuten erledigt. Dann kommt Punkt 4: die Bank im Hof.\n\nOlga bringt das Thema zur Sprache. «Ich stelle den Antrag, dass wir im Hof eine Bank aufstellen.»\n\nHerr Nowak nimmt sofort Stellung dazu: «Eine Bank kommt nicht in Frage! Dann sitzen dort Leute.»\n\n«Das ist die Idee», sagt Olga.\n\nFrau Yilmaz stellt eine Frage: «Welche Farbe?» Das war ein Fehler. Eine halbe Stunde lang wird über Farben diskutiert. Tom macht den Vorschlag, die Bank grün zu streichen. Clara übt Kritik an Grün. Ein Herr aus dem zweiten Stock, der noch nie etwas gesagt hat, hält eine Rede über Holz.\n\nUm zehn Uhr abends möchte die Verwalterin endlich zu einem Ergebnis kommen. «Können wir bitte eine Entscheidung treffen?»\n\n«Wir müssen auf die Nachbarn Rücksicht nehmen», sagt Herr Nowak.\n\n«Wir sind die Nachbarn», sagt Olga.\n\nUm halb elf treffen sie eine Vereinbarung: Es gibt eine Bank, aber nur für ein Jahr und ohne Farbe.\n\nDas war vor sechs Jahren. Die Bank steht immer noch da. Im Sommer spielt sie im Leben des Hauses eine wichtige Rolle. Und wer sitzt dort jeden Abend, mit einer Zeitung und einem Bier? Herr Nowak. Er sagt Bescheid, wenn jemand auf seinem Platz sitzt.",
      "gloss": {
        "versammlung": "asamblea",
        "statt": "(findet statt: tiene lugar)",
        "punkte": "puntos",
        "punkt": "punto",
        "minuten": "minutos",
        "erledigt": "resueltos",
        "bank": "banco (para sentarse)",
        "hof": "patio",
        "thema": "tema",
        "aufstellen": "poner, colocar",
        "sofort": "enseguida",
        "fehler": "error",
        "farben": "colores",
        "farbe": "color",
        "diskutiert": "discutido",
        "streichen": "pintar",
        "rede": "(hält eine Rede: da un discurso)",
        "hält": "(hält eine Rede: da un discurso)",
        "holz": "madera",
        "verwalterin": "administradora",
        "endlich": "por fin",
        "ergebnis": "resultado",
        "dazu": "al respecto",
        "leute": "gente",
        "halbe": "media",
        "lang": "durante",
        "abends": "de la noche",
        "einmal": "una vez",
        "nie": "nunca",
        "zweiten": "segundo",
        "stock": "piso",
        "platz": "lugar",
        "immer": "(immer noch: todavía)",
        "antrag": "propuesta, solicitud",
        "kritik": "crítica",
        "übt": "(übt Kritik: critica)"
      },
      "questions": [
        [
          "¿Por qué Herr Nowak no quiere el banco?",
          [
            "porque es demasiado caro",
            "porque no le gusta el color",
            "porque se va a sentar gente"
          ],
          "porque se va a sentar gente"
        ],
        [
          "¿Por qué la pregunta de Frau Yilmaz fue un error?",
          [
            "porque abrió una discusión larguísima",
            "porque era sobre otro punto",
            "porque ofendió a Olga"
          ],
          "porque abrió una discusión larguísima"
        ],
        [
          "¿Cuál es la ironía del final?",
          [
            "nadie se sienta nunca en el banco",
            "el que se oponía es el que más lo usa",
            "Olga pide ahora que lo saquen"
          ],
          "el que se oponía es el que más lo usa"
        ]
      ],
      "vf": [
        [
          "Über die ersten drei Punkte wurde lange diskutiert.",
          "falsch",
          "Punkt 1 bis 3 sind nach zwölf Minuten erledigt."
        ],
        [
          "Die Bank hat keine Farbe.",
          "richtig"
        ],
        [
          "Olga hat die Bank bezahlt.",
          "steht nicht im Text"
        ],
        [
          "Clara findet Grün nicht gut.",
          "richtig"
        ],
        [
          "Die Bank hat 300 Euro gekostet.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los sustantivos que forman pareja con un verbo",
        "targets": [
          "sprache",
          "antrag",
          "stellung",
          "frage",
          "vorschlag",
          "kritik",
          "rede",
          "ergebnis",
          "entscheidung",
          "rücksicht",
          "vereinbarung",
          "rolle",
          "bescheid"
        ]
      }
    },
    {
      "id": "w-33",
      "week": 33,
      "n": 63,
      "level": "B2",
      "emoji": "🗿",
      "title": "Trauernde Eltern",
      "tema": "historia",
      "grammar": "los participios como adjetivo (der gefallene Sohn, eine kniende Mutter)",
      "text": "Im August 1914 will Peter Kollwitz unbedingt in den Krieg. Er ist achtzehn und braucht die Erlaubnis seiner Eltern. Der Vater sagt zuerst Nein. Aber die Mutter, die berühmte Künstlerin Käthe Kollwitz, hilft dem Sohn, bis der Vater Ja sagt. Im Oktober stirbt Peter in Belgien.\n\nSchon im Dezember beginnt Kollwitz, an einem Denkmal für den gefallenen Sohn zu arbeiten. Sie plant drei Figuren: einen liegenden Soldaten und seine Eltern. Aber die Arbeit gelingt ihr lange nicht. Am Ende hat sie achtzehn Jahre gebraucht, so viele Jahre, wie Peter gelebt hat.\n\n1932 wird das Werk auf einem Friedhof in Belgien aufgestellt. Der tote Sohn fehlt. Man sieht nur noch einen knienden Vater und, ein Stück daneben, eine kniende Mutter. Er blickt mit geschlossenen Lippen nach unten. Sie hält mit beiden Händen ihren Mantel fest. Es sind die Gesichter von Karl und Käthe Kollwitz. Zwischen den schweigenden Eltern ist ein leerer Platz.\n\nHier gibt es keine kämpfenden Helden und keine triumphierenden Generäle. Einer Zeitung der Nazis gefiel das nicht: Eine deutsche Mutter sieht zum Glück anders aus, schrieb sie.\n\n1942, in einem neuen Krieg, starb auch Käthes Enkel als Soldat. Er hieß Peter, wie der verlorene Sohn. Heute stehen die trauernden Eltern in Vladslo, vor den Gräbern von mehr als 25 000 Soldaten. Eins davon ist das Grab ihres Kindes.",
      "gloss": {
        "krieg": "guerra",
        "erlaubnis": "permiso",
        "denkmal": "monumento",
        "gefallenen": "caído (en la guerra)",
        "figuren": "figuras",
        "stirbt": "muere",
        "soldaten": "soldado, soldados",
        "soldat": "soldado",
        "gelingt": "(gelingt ihr nicht: no le sale)",
        "werk": "obra",
        "friedhof": "cementerio",
        "aufgestellt": "colocado",
        "knienden": "arrodillado",
        "kniende": "arrodillada",
        "blickt": "mira",
        "lippen": "labios",
        "geschlossenen": "cerrados",
        "schweigenden": "callados, silenciosos",
        "kämpfenden": "que combaten",
        "helden": "héroes",
        "triumphierenden": "triunfantes",
        "generäle": "generales",
        "enkel": "nieto",
        "verlorene": "perdido",
        "trauernden": "de luto, dolientes",
        "gräbern": "tumbas",
        "grab": "tumba",
        "tote": "muerto",
        "künstlerin": "artista",
        "beiden": "ambas",
        "gesichter": "caras",
        "nazis": "nazis",
        "hieß": "se llamaba",
        "daneben": "al lado",
        "liegenden": "tendido, acostado"
      },
      "questions": [
        [
          "¿Qué papel tuvo la madre en 1914?",
          [
            "dejó que decidiera el padre",
            "apoyó al padre frente al hijo",
            "apoyó al hijo frente al padre"
          ],
          "apoyó al hijo frente al padre"
        ],
        [
          "¿Qué dijo de la obra un diario nazi?",
          [
            "que faltaba la figura del hijo",
            "que una madre alemana no es así",
            "que había tardado demasiado"
          ],
          "que una madre alemana no es así"
        ],
        [
          "¿Qué había planeado Kollwitz al principio?",
          [
            "tres figuras, con el hijo acostado",
            "una madre sola, sin el padre",
            "un soldado tendido, sin sus padres"
          ],
          "tres figuras, con el hijo acostado"
        ]
      ],
      "vf": [
        [
          "Kollwitz hat achtzehn Jahre für das Denkmal gebraucht.",
          "richtig"
        ],
        [
          "Der Zeitung der Nazis gefiel das Werk sehr.",
          "falsch",
          "Einer Zeitung der Nazis gefiel das nicht"
        ],
        [
          "Auch der Enkel von Käthe Kollwitz starb als Soldat.",
          "richtig"
        ],
        [
          "Der Vater hat bei der Arbeit am Denkmal geholfen.",
          "steht nicht im Text"
        ],
        [
          "Der Platz zwischen den beiden Eltern ist leer.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los participios que van delante de un sustantivo, como adjetivos",
        "targets": [
          "gefallenen",
          "liegenden",
          "knienden",
          "kniende",
          "geschlossenen",
          "schweigenden",
          "kämpfenden",
          "triumphierenden",
          "verlorene",
          "trauernden"
        ]
      }
    },
    {
      "id": "w-33b",
      "week": 33,
      "n": 64,
      "level": "B2",
      "emoji": "🧽",
      "title": "Zu sauber",
      "tema": "vida",
      "grammar": "los participios delante de la cosa (die putzende Frau, das zerstörte Werk)",
      "text": "Im Herbst 2011 stand in einem Dortmunder Museum ein hoher Turm aus Holz. Darunter stand eine Gummiwanne mit einem getrockneten, weißlichen Fleck, als wäre dort Wasser aus der Decke getropft. Das Werk von Martin Kippenberger war 800 000 Euro wert.\n\nFür die Putzfrau war es eine schmutzige Wanne. Also machte sie ihre Arbeit, und sie machte sie gut. Danach standen erschrockene Museumsleute vor einem strahlend sauberen Kunstwerk. Der gemalte Fleck war weg.\n\nEs war nicht das erste Mal. 1986 wurde in der Düsseldorfer Akademie eine Ecke voll Butter weggeputzt. Leider war auch sie Kunst, ein Werk von Joseph Beuys.\n\nDie Zeitungen lachten, und viele Lesende lachten mit. Aber die Geschichte ist nicht nur lustig. Ein Kind kann nicht sehen, ob ein vergessener Eimer in einer Ausstellung Kunst ist oder nicht. Eine putzende Frau auch nicht, wenn es ihr niemand sagt. In Dortmund gab es übrigens eine geltende Regel: Das Putzpersonal sollte Abstand zu den Werken halten. Die Regel war offenbar nicht bei allen angekommen.\n\nDas Werk blieb trotzdem im Museum stehen, mit seiner gereinigten Wanne. Und wer genau hinsieht, stellt sich vielleicht die beste Frage: Wer hat hier eigentlich etwas geschaffen, und wer hat etwas zerstört?",
      "gloss": {
        "turm": "torre",
        "holz": "madera",
        "darunter": "debajo",
        "gummiwanne": "batea de goma",
        "wanne": "batea",
        "getrockneten": "seca",
        "weißlichen": "blancuzca",
        "fleck": "mancha",
        "getropft": "goteado",
        "decke": "techo",
        "wert": "(war … wert: valía)",
        "putzfrau": "mujer de la limpieza",
        "putzende": "que limpia",
        "schmutzige": "sucia",
        "erschrockene": "espantados",
        "museumsleute": "gente del museo",
        "strahlend": "resplandeciente",
        "sauberen": "limpia",
        "kunstwerk": "obra de arte",
        "gemalte": "pintada",
        "akademie": "academia",
        "ecke": "rincón",
        "voll": "lleno de",
        "butter": "manteca",
        "weggeputzt": "quitado al limpiar",
        "lesende": "lectores",
        "lachten": "se rieron",
        "lustig": "gracioso",
        "eimer": "balde",
        "übrigens": "por cierto",
        "geltende": "vigente",
        "regel": "regla",
        "putzpersonal": "personal de limpieza",
        "abstand": "distancia",
        "halten": "mantener",
        "offenbar": "evidentemente",
        "gereinigten": "limpiada",
        "genau": "con atención",
        "hinsieht": "mira",
        "geschaffen": "creado",
        "zerstört": "destruido",
        "dortmunder": "de Dortmund",
        "düsseldorfer": "de Düsseldorf",
        "mal": "vez",
        "danach": "después",
        "werken": "obras",
        "werk": "obra",
        "kunst": "arte",
        "museum": "museo",
        "eigentlich": "en realidad",
        "vielleicht": "quizás",
        "vergessener": "olvidado",
        "hoher": "alta"
      },
      "questions": [
        [
          "¿Por qué la mujer limpió la batea?",
          [
            "porque para ella estaba sucia",
            "porque se lo pidió el museo",
            "porque se le cayó agua adentro"
          ],
          "porque para ella estaba sucia"
        ],
        [
          "¿Qué había pasado en Düsseldorf en 1986?",
          [
            "también robaron una obra",
            "también limpiaron una obra",
            "también se quemó una obra"
          ],
          "también limpiaron una obra"
        ],
        [
          "¿Qué quiere hacer pensar el texto?",
          [
            "que el arte moderno no vale nada",
            "que hay que limpiar menos los museos",
            "que no siempre se ve qué es arte"
          ],
          "que no siempre se ve qué es arte"
        ]
      ],
      "vf": [
        [
          "Das Werk war 800 000 Euro wert.",
          "richtig"
        ],
        [
          "Die Putzfrau musste das Werk bezahlen.",
          "steht nicht im Text"
        ],
        [
          "Das Werk von Beuys stand in Dortmund.",
          "falsch",
          "1986 wurde in der Düsseldorfer Akademie eine Ecke voll Butter weggeputzt. Leider war auch sie Kunst, ein Werk von Joseph Beuys."
        ],
        [
          "Es gab eine Regel für das Putzpersonal.",
          "richtig"
        ],
        [
          "Kippenberger ist in Dortmund geboren.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los participios que describen una cosa o a alguien",
        "targets": [
          "getrockneten",
          "erschrockene",
          "strahlend",
          "gemalte",
          "lesende",
          "vergessener",
          "putzende",
          "geltende",
          "gereinigten"
        ]
      }
    },
    {
      "id": "w-34",
      "week": 34,
      "n": 65,
      "level": "B2",
      "emoji": "🛵",
      "title": "Ein Moped für den Millionsten",
      "tema": "sociología",
      "grammar": "obwohl, trotzdem, deshalb, folglich, weil y so … dass",
      "text": "Köln-Deutz, 10. September 1964. Aus einem Zug steigen müde Arbeiter aus Portugal und Spanien. Plötzlich hört Armando Rodrigues de Sá, Zimmermann, 38 Jahre alt, seinen Namen. Obwohl er kaum etwas versteht, geht er nach vorne. Dort warten Fotografen, und jemand gibt ihm Blumen und ein Moped: Er ist der millionste Gastarbeiter! Ein schönes Geschenk, obwohl er gar keinen Führerschein hat.\n\nDie deutsche Wirtschaft wuchs damals so schnell, dass überall Arbeiter fehlten. Deshalb hatte die Regierung seit 1955 Verträge mit Italien, Spanien, der Türkei, Portugal und anderen Ländern geschlossen. Schon das Wort sagt, was man wollte: Ein Gast geht wieder nach Hause. Folglich dachte fast niemand an Sprachkurse, Schulen oder Wohnungen für Familien. Etwa vierzehn Millionen Menschen kamen, bis die Regierung 1973 damit aufhörte. Die meisten gingen zurück, trotzdem blieben rund drei Millionen. Aus Gästen wurden Nachbarn.\n\nUnd der Mann mit dem Moped? Rodrigues arbeitete in mehreren Firmen und schickte den größten Teil seines Lohns nach Portugal, weil seine Familie dort lebte. Anfang der Siebzigerjahre wurde er krank und blieb in seinem Dorf. Er hatte Krebs. Die Behandlung war so teuer, dass die Familie ihr Geld dafür ausgeben musste. Durch seine Arbeit in Deutschland war er versichert, aber das wusste er wahrscheinlich gar nicht. 1979 starb er mit 53 Jahren.\n\nDas Foto von 1964 ist trotzdem berühmt geblieben, und das Moped steht heute im Museum. Die zweite Hälfte der Geschichte kennen nur wenige, weil sie nicht so gut zu dem schönen Bild passt.",
      "gloss": {
        "zimmermann": "carpintero (de obra)",
        "gastarbeiter": "trabajador invitado (extranjero)",
        "wirtschaft": "economía",
        "wuchs": "crecía",
        "regierung": "gobierno",
        "verträge": "acuerdos (Verträge schließen: firmar acuerdos)",
        "geschlossen": "firmado",
        "lohns": "sueldo",
        "siebzigerjahre": "años setenta",
        "plötzlich": "de repente",
        "kaum": "casi no, apenas",
        "überall": "en todas partes",
        "krebs": "cáncer",
        "behandlung": "tratamiento",
        "versichert": "asegurado",
        "wahrscheinlich": "probablemente",
        "hälfte": "mitad",
        "geschichte": "historia",
        "rund": "unos, alrededor de",
        "millionste": "número un millón",
        "moped": "ciclomotor",
        "museum": "museo",
        "ausgeben": "gastar"
      },
      "questions": [
        [
          "¿Qué tenía de raro ese regalo para él?",
          [
            "no entendía para qué servía",
            "no tenía registro para manejarlo",
            "ya tenía otro igual en Portugal"
          ],
          "no tenía registro para manejarlo"
        ],
        [
          "¿Qué consecuencia tuvo pensar en «invitados»?",
          [
            "nadie pensó en escuelas ni casas",
            "faltaban obreros por todos lados",
            "se firmaron acuerdos con más países"
          ],
          "nadie pensó en escuelas ni casas"
        ],
        [
          "¿Dónde está hoy el ciclomotor?",
          [
            "en su pueblo",
            "en una fábrica",
            "en un museo"
          ],
          "en un museo"
        ]
      ],
      "vf": [
        [
          "Alle Gastarbeiter gingen zurück in ihre Länder.",
          "falsch",
          "Die meisten gingen zurück, trotzdem blieben rund drei Millionen"
        ],
        [
          "Rodrigues schickte viel Geld nach Portugal.",
          "richtig"
        ],
        [
          "Rodrigues hat in Deutschland einen Deutschkurs besucht.",
          "steht nicht im Text"
        ],
        [
          "Die Behandlung kostete die Familie viel Geld.",
          "richtig"
        ],
        [
          "Ein Fotograf hat Rodrigues später in Portugal besucht.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los conectores de causa, de consecuencia y de «a pesar de» (so … dass no cuenta)",
        "targets": [
          "obwohl",
          "trotzdem",
          "deshalb",
          "folglich",
          "weil"
        ]
      }
    },
    {
      "id": "w-34b",
      "week": 34,
      "n": 66,
      "level": "B2",
      "emoji": "🔋",
      "title": "Ein Prozent",
      "tema": "vida",
      "grammar": "obwohl, trotzdem, sodass, so … dass, indem, ohne … zu, statt … zu",
      "text": "Um neun Uhr morgens hatte Felix noch ein Prozent Akku. Um 9:04 Uhr war das Handy tot, und das Ladekabel lag in Hamburg.\n\nZuerst war er so nervös, dass er dreimal in einer Stunde auf den schwarzen Bildschirm sah. Obwohl er seit zehn Jahren in dieser Stadt wohnte, wusste er den Weg zum Zahnarzt nicht. Er fand ihn trotzdem, indem er eine alte Dame fragte. Sie erklärte ihn so genau, dass er auch noch erfuhr, wo es das beste Brot gab und warum ihr Sohn geschieden war.\n\nIm Wartezimmer las er eine Zeitschrift über Pferde, statt Nachrichten zu lesen. Er interessierte sich nicht für Pferde. Trotzdem weiß er jetzt sehr viel über sie.\n\nMittags hatte er keine Karte im Handy, sodass er bar bezahlen musste. Er zählte die Münzen, ohne sich zu schämen.\n\nAm Nachmittag wartete er im Park auf Ana. Sie kam zwanzig Minuten zu spät. Obwohl er ihr nicht schreiben konnte, blieb er einfach sitzen. Er sah zu, wie ein Hund versuchte, einen viel zu großen Ast nach Hause zu tragen, sodass er die Zeit ganz vergaß.\n\n«Warum hast du nicht geantwortet?», rief Ana. «Ich habe mir solche Sorgen gemacht!»\n\n«Ich war den ganzen Tag da», sagte Felix.\n\nAm Abend hat er ein neues Kabel gekauft. Er hat das Handy geladen und es dabei in ein anderes Zimmer gelegt. Dort liegt es seitdem jeden Sonntag, ohne dass jemand es vermisst. Außer seiner Mutter.",
      "gloss": {
        "dabei": "mientras tanto",
        "akku": "batería",
        "prozent": "por ciento",
        "tot": "muerto",
        "ladekabel": "cargador",
        "bildschirm": "pantalla",
        "dame": "señora",
        "genau": "en detalle",
        "erfuhr": "se enteró",
        "geschieden": "divorciado",
        "wartezimmer": "sala de espera",
        "zeitschrift": "revista",
        "pferde": "caballos",
        "nachrichten": "noticias",
        "bar": "en efectivo",
        "zählte": "contó",
        "münzen": "monedas",
        "schämen": "tener vergüenza",
        "zu": "(sah zu: miró; viel zu großen: demasiado grande)",
        "ast": "rama",
        "versuchte": "intentaba",
        "vergaß": "olvidó",
        "geantwortet": "contestado",
        "solche": "tanta (preocupación)",
        "sorgen": "(sich Sorgen machen: preocuparse)",
        "kabel": "cable",
        "geladen": "cargado",
        "vermisst": "extraña",
        "außer": "salvo",
        "zuerst": "al principio",
        "nervös": "nervioso",
        "dreimal": "tres veces",
        "mittags": "al mediodía",
        "rief": "gritó",
        "morgens": "de la mañana",
        "minuten": "minutos",
        "ganz": "del todo",
        "ganzen": "todo",
        "einfach": "simplemente",
        "seitdem": "desde entonces",
        "zahnarzt": "dentista",
        "erklärte": "explicó",
        "wusste": "sabía"
      },
      "questions": [
        [
          "¿Cómo encontró Felix el camino al dentista?",
          [
            "lo buscó en un mapa de papel",
            "siguió a otro paciente",
            "se lo preguntó a una señora"
          ],
          "se lo preguntó a una señora"
        ],
        [
          "¿Qué hizo mientras esperaba a Ana?",
          [
            "miró a un perro con una rama",
            "leyó una revista de caballos",
            "buscó un teléfono público"
          ],
          "miró a un perro con una rama"
        ],
        [
          "¿Qué quiere decir su respuesta a Ana?",
          [
            "que ella se equivocó de parque",
            "que ese día estuvo presente de verdad",
            "que él no salió de su casa"
          ],
          "que ese día estuvo presente de verdad"
        ]
      ],
      "vf": [
        [
          "Felix hat bar bezahlt.",
          "richtig"
        ],
        [
          "Das Ladekabel lag beim Zahnarzt.",
          "falsch",
          "das Ladekabel lag in Hamburg"
        ],
        [
          "Ana kam pünktlich.",
          "falsch",
          "Sie kam zwanzig Minuten zu spät."
        ],
        [
          "Der Hund gehörte der alten Dame.",
          "steht nicht im Text"
        ],
        [
          "Am Sonntag liegt das Handy in einem anderen Zimmer.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que unen dos ideas (aunque, igual, de modo que, haciendo, sin, en vez de)",
        "targets": [
          "obwohl",
          "trotzdem",
          "sodass",
          "indem",
          "ohne",
          "statt"
        ]
      }
    },
    {
      "id": "w-35",
      "week": 35,
      "n": 67,
      "level": "B2",
      "emoji": "⚖️",
      "title": "Vier Arten von Schuld",
      "tema": "filosofía",
      "grammar": "el discurso indirecto con Konjunktiv I (er sei, er habe, es gebe) y II de reemplazo",
      "text": "Heidelberg, Winter 1945/46. Deutschland ist zerstört, und im Hörsaal sitzen Studenten, die gerade noch Soldaten waren. Vorne steht der Philosoph Karl Jaspers. 1937 hatten ihm die Nazis die Stelle genommen, weil seine Frau Gertrud Jüdin war. Im April 1945 sollten beide in ein Lager gebracht werden. Die Amerikaner kamen zwei Wochen früher.\n\nJetzt spricht Jaspers über ein Thema, das kaum jemand hören will. Viele Deutsche sagen, sie hätten von nichts gewusst. Andere behaupten, das ganze Volk sei kriminell. Jaspers antwortet, beides sei zu einfach. Es gebe nicht nur eine Art von Schuld, sondern vier.\n\nKriminell schuldig sei nur, wer ein Gesetz gebrochen habe; darüber entscheide ein Gericht. Für die politische Schuld müssten alle Bürger zahlen, denn jeder trage Verantwortung für seinen Staat. Die moralische Schuld finde jeder nur in seinem eigenen Gewissen. Die vierte nennt Jaspers metaphysisch: Wer überlebt habe, während andere ermordet worden seien, könne sich nicht unschuldig fühlen. Auch sich selbst meint er damit: Dass wir leben, sei unsere Schuld.\n\nEin Volk als Ganzes, sagt Jaspers, könne man nicht moralisch verurteilen; das gehe nur bei einzelnen Menschen. 1946 wurde daraus ein kleines Buch, «Die Schuldfrage». Es fand wenig Interesse, und manche lasen nur, was ihnen gefiel: Es gebe keine kollektive Schuld. Die schwierigen Fragen an das eigene Gewissen lasen sie nicht so gern. Zwei Jahre später ging Jaspers in die Schweiz.",
      "gloss": {
        "schuld": "culpa",
        "art": "tipo, clase",
        "zerstört": "destruido",
        "hörsaal": "aula (de la universidad)",
        "soldaten": "soldados",
        "jüdin": "judía",
        "lager": "campo (de concentración)",
        "volk": "pueblo",
        "kriminell": "criminal, penalmente",
        "schuldig": "culpable",
        "gesetz": "ley",
        "gebrochen": "violado, roto",
        "gericht": "tribunal",
        "bürger": "ciudadanos",
        "verantwortung": "responsabilidad",
        "staat": "Estado",
        "moralische": "moral",
        "moralisch": "moralmente",
        "gewissen": "conciencia",
        "metaphysisch": "metafísica",
        "ermordet": "asesinados",
        "unschuldig": "inocente",
        "ganzes": "(als Ganzes: en su conjunto)",
        "verurteilen": "condenar",
        "schuldfrage": "la cuestión de la culpa",
        "kollektive": "colectiva",
        "manche": "algunos",
        "überlebt": "sobrevivido",
        "philosoph": "filósofo",
        "nazis": "nazis",
        "beide": "los dos",
        "beides": "las dos cosas",
        "amerikaner": "estadounidenses",
        "kaum": "casi no, apenas",
        "politische": "política",
        "daraus": "de ahí",
        "einzelnen": "individuales, tomados de a uno",
        "gefiel": "gustaba"
      },
      "questions": [
        [
          "¿Por qué Jaspers había perdido su puesto en 1937?",
          [
            "porque él mismo era judío",
            "porque se mudó a Suiza",
            "porque su mujer era judía"
          ],
          "porque su mujer era judía"
        ],
        [
          "¿Quién tiene culpa criminal, según Jaspers?",
          [
            "todos los ciudadanos",
            "solo el que violó una ley",
            "todos los sobrevivientes"
          ],
          "solo el que violó una ley"
        ],
        [
          "¿Qué leyeron algunos con gusto en el libro?",
          [
            "que no hay culpa colectiva",
            "que todo el pueblo es criminal",
            "que cada uno mire su conciencia"
          ],
          "que no hay culpa colectiva"
        ]
      ],
      "vf": [
        [
          "Über die kriminelle Schuld entscheidet ein Gericht.",
          "richtig"
        ],
        [
          "Jaspers sagt, dass er selbst keine Schuld habe.",
          "falsch",
          "Auch sich selbst meint er damit"
        ],
        [
          "Einige Studenten haben den Hörsaal verlassen.",
          "steht nicht im Text"
        ],
        [
          "Jaspers sagt, das ganze Volk sei kriminell.",
          "falsch",
          "Andere behaupten, das ganze Volk sei kriminell. Jaspers antwortet, beides sei zu einfach."
        ],
        [
          "1946 interessierten sich viele für das Buch.",
          "falsch",
          "Es fand wenig Interesse"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos del discurso indirecto (Konjunktiv I, y Konjunktiv II cuando lo reemplaza)",
        "targets": [
          "hätten",
          "sei",
          "gebe",
          "habe",
          "entscheide",
          "müssten",
          "trage",
          "finde",
          "seien",
          "könne",
          "gehe"
        ]
      }
    },
    {
      "id": "w-35b",
      "week": 35,
      "n": 68,
      "level": "B2",
      "emoji": "🐊",
      "title": "Das Krokodil vom Lindensee",
      "tema": "vida",
      "grammar": "el Konjunktiv I del diario: er habe gesehen, es sei, man solle",
      "text": "Lindensee, 3. August. Ein Badegast hat gestern am Lindensee angeblich ein Krokodil gesehen. Er habe gerade schwimmen wollen, erklärte der 54-Jährige unserer Zeitung, als im Wasser etwas Langes, Grünes aufgetaucht sei. Es habe Augen gehabt. Er sei sofort weggelaufen.\n\n4. August. Zwei weitere Zeugen haben sich gemeldet. Eine Frau sagte, das Tier sei mindestens zwei Meter lang. Ihr Mann meinte, es seien eher drei. Die Polizei teilte mit, man nehme die Sache ernst. Das Baden sei bis auf Weiteres verboten.\n\n6. August. Mehr als tausend Menschen kamen am Sonntag zum See. Der Besitzer des Kiosks erklärte, er habe noch nie so viel Eis verkauft. Ob er Angst habe? Nein, sagte er, das Krokodil könne gern noch bleiben.\n\n8. August. Ein Experte aus dem Zoo erklärte, ein Krokodil könne in diesem See nicht leben. Dafür sei das Wasser zu kalt. Eine Schülerin sagte, das wisse sie auch.\n\n9. August. Taucher haben gestern das Krokodil aus dem Wasser geholt. Es sei 2,40 Meter lang, teilte die Polizei mit, und es bestehe aus Holz. Der alte Baumstamm habe wohl seit dem Winter im See gelegen.\n\n10. August. Wie wir erfahren haben, wird der Baumstamm nicht verbrannt. Der Bürgermeister sagte, er bekomme einen Platz vor dem Rathaus. Der Kioskbesitzer hat ihm schon Augen gemalt.",
      "gloss": {
        "tier": "animal",
        "badegast": "bañista",
        "angeblich": "supuestamente",
        "krokodil": "cocodrilo",
        "jährige": "(der 54-Jährige: el hombre de 54 años)",
        "aufgetaucht": "aparecido",
        "weggelaufen": "salido corriendo",
        "weitere": "más, otros",
        "zeugen": "testigos",
        "mindestens": "por lo menos",
        "eher": "más bien",
        "ernst": "en serio",
        "weiteres": "(bis auf Weiteres: hasta nuevo aviso)",
        "sache": "asunto",
        "baden": "bañarse",
        "besitzer": "dueño",
        "kiosks": "quiosco",
        "kioskbesitzer": "dueño del quiosco",
        "experte": "experto",
        "zoo": "zoológico",
        "taucher": "buzos",
        "bestehe": "(bestehe aus: era de)",
        "holz": "madera",
        "baumstamm": "tronco",
        "erfahren": "sabido, enterado",
        "verbrannt": "quemado",
        "bürgermeister": "intendente",
        "rathaus": "municipalidad",
        "gemalt": "pintado",
        "see": "lago",
        "augen": "ojos",
        "gemeldet": "presentado",
        "langes": "largo",
        "grünes": "verde",
        "sofort": "enseguida",
        "nie": "nunca",
        "tausend": "mil",
        "schülerin": "alumna",
        "meter": "metros",
        "wohl": "seguramente",
        "geholt": "sacado",
        "platz": "lugar",
        "dafür": "para eso",
        "gerade": "justo"
      },
      "questions": [
        [
          "¿Qué dice el primer testigo?",
          [
            "que el animal lo mordió",
            "que vio dos cocodrilos",
            "que vio algo verde y con ojos"
          ],
          "que vio algo verde y con ojos"
        ],
        [
          "¿A quién le convino la noticia?",
          [
            "al dueño del quiosco",
            "al experto del zoológico",
            "a la policía"
          ],
          "al dueño del quiosco"
        ],
        [
          "¿Qué era en realidad?",
          [
            "un animal del zoológico",
            "un tronco viejo",
            "un juguete de goma"
          ],
          "un tronco viejo"
        ]
      ],
      "vf": [
        [
          "Das Baden wurde verboten.",
          "richtig"
        ],
        [
          "Der Experte hielt das Krokodil für echt.",
          "falsch",
          "ein Krokodil könne in diesem See nicht leben"
        ],
        [
          "Die Schülerin ist zwölf Jahre alt.",
          "steht nicht im Text"
        ],
        [
          "Der Baumstamm wird verbrannt.",
          "falsch",
          "wird der Baumstamm nicht verbrannt"
        ],
        [
          "Das «Krokodil» war 2,40 Meter lang.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que cuentan lo que dijo otro (sin asegurarlo)",
        "targets": [
          "habe",
          "sei",
          "seien",
          "nehme",
          "könne",
          "wisse",
          "bestehe",
          "bekomme"
        ]
      }
    },
    {
      "id": "w-36",
      "week": 36,
      "n": 69,
      "level": "B2",
      "emoji": "☁️",
      "title": "Die Wolke fragt nicht nach dem Pass",
      "tema": "sociología",
      "grammar": "los atributos de participio extendidos (eine vom Wind getragene Wolke)",
      "text": "Im Frühling 1986 hat der in Bamberg lehrende Soziologe Ulrich Beck gerade ein Buch fertig geschrieben. Der von ihm gewählte Titel klingt seltsam: «Risikogesellschaft». Dann, am 26. April, explodiert der Reaktor von Tschernobyl. Eine vom Wind getragene Wolke zieht über halb Europa. Der Anfang Mai in Süddeutschland gefallene Regen ist radioaktiv, und viele Eltern fragen sich, ob ihre Kinder noch Milch trinken dürfen.\n\nBeck schreibt noch im Mai ein neues Vorwort. Seine am Schreibtisch entstandene Theorie steht plötzlich jeden Tag in der Zeitung.\n\nFrüher, sagt Beck, hat man vor allem über das Geld gestritten: Wer bekommt wie viel? Jetzt streitet man auch über die Gefahren: Wer muss mit ihnen leben? Das Neue ist: Viele von der Industrie produzierte Gefahren kann man weder sehen noch riechen. Ob ein Salat giftig ist, sagt uns kein Auge, sondern nur ein Experte. Und oft sagt der nächste Experte das Gegenteil.\n\n«Not ist hierarchisch, Smog ist demokratisch», schreibt Beck. Das heißt: Arm sind nicht alle, aber die von Autos und Fabriken verschmutzte Luft atmen auch die Reichen.\n\nStimmt das immer? Die direkt an der Autobahn wohnende Familie atmet schlechtere Luft als der am Waldrand lebende Chef. Auch die Gefahren sind also nicht für alle gleich groß. Trotzdem wird das 1986 erschienene Buch bis heute gelesen. Denn eine Frage bleibt: Wer entscheidet, wie viel Risiko normal ist?",
      "gloss": {
        "lehrende": "que enseña (en la universidad)",
        "soziologe": "sociólogo",
        "gewählte": "elegido",
        "titel": "título",
        "klingt": "suena",
        "seltsam": "raro",
        "risikogesellschaft": "sociedad del riesgo",
        "explodiert": "explota",
        "reaktor": "reactor (de una central nuclear)",
        "tschernobyl": "Chernóbil (hoy Ucrania)",
        "getragene": "llevada",
        "radioaktiv": "radiactiva",
        "vorwort": "prólogo",
        "entstandene": "surgida, nacida",
        "plötzlich": "de repente",
        "gefahren": "peligros",
        "industrie": "industria",
        "produzierte": "producidos",
        "riechen": "oler",
        "giftig": "tóxica",
        "experte": "experto",
        "gegenteil": "lo contrario",
        "not": "miseria, necesidad",
        "hierarchisch": "jerárquica",
        "smog": "smog",
        "demokratisch": "democrático",
        "atmen": "respiran",
        "atmet": "respira",
        "direkt": "justo",
        "autobahn": "autopista",
        "waldrand": "borde del bosque",
        "erschienene": "publicado"
      },
      "questions": [
        [
          "¿Qué pasó justo después de que Beck terminara el libro?",
          [
            "cambió el título por uno más raro",
            "explotó el reactor de Chernóbil",
            "los expertos criticaron su teoría"
          ],
          "explotó el reactor de Chernóbil"
        ],
        [
          "¿Qué tienen de nuevo estos riesgos, según Beck?",
          [
            "que solo afectan a los pobres",
            "que solo vienen del extranjero",
            "que solo los ve un experto"
          ],
          "que solo los ve un experto"
        ],
        [
          "Según Beck, ¿por qué se peleaba antes la gente?",
          [
            "por los peligros de la industria",
            "por el reparto de la plata",
            "por la opinión de los expertos"
          ],
          "por el reparto de la plata"
        ]
      ],
      "vf": [
        [
          "Beck schrieb nach Tschernobyl ein neues Vorwort.",
          "richtig"
        ],
        [
          "Beck meint, dass man die neuen Gefahren leicht sehen kann.",
          "falsch",
          "Viele von der Industrie produzierte Gefahren kann man weder sehen noch riechen"
        ],
        [
          "Beck hat selbst in der Nähe einer Autobahn gewohnt.",
          "steht nicht im Text"
        ],
        [
          "Auch die Reichen müssen verschmutzte Luft atmen.",
          "richtig"
        ],
        [
          "Viele Kinder in Süddeutschland wurden 1986 krank.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los participios que van justo delante de su sustantivo (die … wohnende Familie)",
        "targets": [
          "lehrende",
          "gewählte",
          "getragene",
          "gefallene",
          "entstandene",
          "produzierte",
          "verschmutzte",
          "wohnende",
          "lebende",
          "erschienene"
        ]
      }
    },
    {
      "id": "w-36b",
      "week": 36,
      "n": 70,
      "level": "B2",
      "emoji": "✍️",
      "title": "Das von niemandem gelesene Heft",
      "tema": "vida",
      "grammar": "el participio con todo adelante (die von der Großmutter geschriebenen Rezepte)",
      "text": "Nach dem Tod ihrer Großmutter fand Marie in einer lange nicht geöffneten Schublade ein Heft. Die mit blauer Tinte geschriebenen Seiten sahen wunderschön aus. Lesen konnte sie kein Wort.\n\nEs war nicht Deutsch, dachte sie zuerst. Es war doch Deutsch. Die früher in allen Schulen gelernte Schrift wird seit den vierziger Jahren kaum noch unterrichtet. Für heutige Augen besteht sie aus lauter kleinen Zacken: Ein «e» sieht aus wie ein «n», und ein «n» wie gar nichts.\n\nIn einem Altenheim in Dresden fand Marie Hilfe. Einmal pro Woche trifft sich dort eine von Freiwilligen organisierte Gruppe. Die meisten sind über achtzig. Menschen bringen ihnen auf Dachböden gefundene Briefe, in Bibeln notierte Namen und an der Front geschriebene Postkarten.\n\nHerr Hartmann, 91, setzte die Brille auf und lachte. «Das hier ist kein Tagebuch», sagte er. «Das ist Pflaumenkuchen.»\n\nSeite für Seite las er Marie die von der Großmutter gesammelten Rezepte vor. Aber zwischen Mehl und Zucker standen Sätze, die niemand erwartet hatte: «Heute für Karl gebacken. Er hat wieder nichts gesagt.» Und zwei Rezepte später: «Er hat gefragt!»\n\nKarl war Maries Großvater. Der an diesem Tag gebackene Kuchen war ein Apfelkuchen mit zu viel Zimt.\n\nMarie backt ihn jetzt jedes Jahr. Die im Heft stehende Menge Zimt hat sie nie geändert.",
      "gloss": {
        "tod": "muerte",
        "geöffneten": "abierto",
        "schublade": "cajón",
        "heft": "cuaderno",
        "tinte": "tinta",
        "geschriebenen": "escritas",
        "wunderschön": "hermosas",
        "schrift": "escritura",
        "vierziger": "(vierziger Jahre: años cuarenta)",
        "kaum": "(kaum noch: casi ya no)",
        "unterrichtet": "enseñada",
        "heutige": "de hoy",
        "augen": "ojos",
        "besteht": "(besteht aus: está hecha de)",
        "lauter": "puros",
        "zacken": "dientecitos, picos",
        "gar": "(gar nichts: absolutamente nada)",
        "altenheim": "hogar de ancianos",
        "freiwilligen": "voluntarios",
        "organisierte": "organizado",
        "gruppe": "grupo",
        "dachböden": "altillos",
        "gefundene": "encontradas",
        "bibeln": "biblias",
        "notierte": "anotados",
        "front": "frente (de guerra)",
        "postkarten": "postales",
        "tagebuch": "diario íntimo",
        "pflaumenkuchen": "torta de ciruelas",
        "gesammelten": "juntadas",
        "mehl": "harina",
        "zucker": "azúcar",
        "sätze": "frases",
        "erwartet": "esperado",
        "karl": "Karl",
        "gebacken": "horneado",
        "gebackene": "horneada",
        "apfelkuchen": "torta de manzana",
        "zimt": "canela",
        "backt": "hornea",
        "stehende": "(im Heft stehende: que figura en el cuaderno)",
        "menge": "cantidad",
        "geändert": "cambiado",
        "gelernte": "aprendida",
        "geschriebene": "escritas",
        "maries": "de Marie",
        "e": "e",
        "n": "n",
        "wort": "palabra",
        "doch": "sí que",
        "zuerst": "primero",
        "blauer": "azul",
        "einmal": "una vez",
        "pro": "por",
        "hilfe": "ayuda",
        "lachte": "se rió",
        "großvater": "abuelo",
        "zwischen": "entre",
        "nie": "nunca",
        "achtzig": "ochenta",
        "namen": "nombres",
        "großmutter": "abuela"
      },
      "questions": [
        [
          "¿Por qué Marie no puede leer el cuaderno?",
          [
            "porque está en otro idioma",
            "porque está en una letra antigua",
            "porque la tinta se borró"
          ],
          "porque está en una letra antigua"
        ],
        [
          "¿Qué hay entre las recetas?",
          [
            "una deuda con un vecino",
            "un pedido de perdón",
            "una historia de amor"
          ],
          "una historia de amor"
        ],
        [
          "¿Por qué no cambia la cantidad de canela?",
          [
            "porque así fue aquella torta",
            "porque le gusta muy dulce",
            "porque no entiende el número"
          ],
          "porque así fue aquella torta"
        ]
      ],
      "vf": [
        [
          "Das Heft lag in einer Schublade.",
          "richtig"
        ],
        [
          "Herr Hartmann ist 91 Jahre alt.",
          "richtig"
        ],
        [
          "Karl war der Bruder der Großmutter.",
          "falsch",
          "Karl war Maries Großvater."
        ],
        [
          "Die Gruppe trifft sich jeden Tag.",
          "falsch",
          "Einmal pro Woche trifft sich dort eine von Freiwilligen organisierte Gruppe."
        ],
        [
          "Marie arbeitet in einer Bäckerei.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los participios que cierran todo lo que va adelante de la cosa",
        "targets": [
          "geöffneten",
          "geschriebenen",
          "gelernte",
          "organisierte",
          "gefundene",
          "notierte",
          "geschriebene",
          "gesammelten",
          "gebackene",
          "stehende"
        ]
      }
    },
    {
      "id": "w-37",
      "week": 37,
      "n": 71,
      "level": "B2",
      "emoji": "🕵️",
      "title": "Der Junge ohne Geschichte",
      "tema": "historia",
      "grammar": "los modales que suponen (muss, dürfte, könnte, kann nicht) y los que cuentan lo que dicen otros (soll, will)",
      "text": "Am 26. Mai 1828 steht in Nürnberg ein fremder Junge auf der Straße. Er ist etwa sechzehn, spricht nur wenige Worte und hat einen Brief in der Hand. Bei der Polizei schreibt er einen Namen auf: Kaspar Hauser.\n\nBald redet halb Europa über ihn. Kaspar will sein ganzes Leben allein in einem dunklen Raum verbracht haben, nur mit Wasser und Brot. Neugierige kommen, um ihn zu sehen, und ein Gerücht macht ihn berühmt: Er soll der Prinz von Baden sein. Gleich nach der Geburt soll man ihn gegen ein sterbendes Kind getauscht haben.\n\n1829 findet man ihn mit einer Wunde am Kopf. Ein maskierter Mann soll ihn verletzt haben. Im Dezember 1833 kommt er in Ansbach mit einer Stichwunde nach Hause. Ein Unbekannter mit Bart soll es gewesen sein. Drei Tage später ist Kaspar tot. Der König bietet viel Geld für den Täter, aber niemand wird gefunden.\n\nWar es Mord? Es könnte ein politisches Verbrechen gewesen sein, meinten seine Freunde. Heute sehen es viele Forscher anders: Kaspar dürfte sich selbst verletzt haben, weil sich immer weniger Leute für ihn interessierten. Vielleicht wollte er gar nicht sterben.\n\n2024 haben Wissenschaftler in Innsbruck Haare von ihm untersucht. Das Ergebnis: Er kann nicht der Prinz von Baden gewesen sein. Woher er wirklich kam, bleibt ein Geheimnis. Sicher ist nur eins: Die Leute müssen dieses Rätsel geliebt haben. Ein armer Junge war ihnen nicht genug. Sie wollten einen Prinzen.",
      "gloss": {
        "fremder": "desconocido",
        "worte": "palabras",
        "polizei": "policía",
        "verbracht": "pasado (tiempo)",
        "neugierige": "curiosos",
        "prinz": "príncipe",
        "prinzen": "príncipe",
        "sterbendes": "moribundo",
        "geburt": "nacimiento",
        "getauscht": "cambiado, intercambiado",
        "wunde": "herida",
        "maskierter": "enmascarado",
        "verletzt": "herido",
        "stichwunde": "herida de arma blanca",
        "unbekannter": "desconocido",
        "bart": "barba",
        "tot": "muerto",
        "könig": "rey",
        "bietet": "ofrece",
        "mord": "asesinato",
        "verbrechen": "crimen",
        "forscher": "investigadores",
        "wissenschaftler": "científicos",
        "untersucht": "analizado",
        "ergebnis": "resultado",
        "politisches": "político",
        "haare": "pelos, cabellos"
      },
      "questions": [
        [
          "¿Qué contaba Kaspar de su vida?",
          [
            "que era el príncipe de Baden",
            "que siempre vivió encerrado",
            "que lo cambiaron al nacer"
          ],
          "que siempre vivió encerrado"
        ],
        [
          "¿Qué tenía Kaspar cuando apareció en Núremberg?",
          [
            "una carta en la mano",
            "una herida en la cabeza",
            "la ropa de un príncipe"
          ],
          "una carta en la mano"
        ],
        [
          "¿Qué se contó de la herida de 1833?",
          [
            "que fue un hombre con máscara",
            "que se cayó en la calle",
            "que fue un desconocido de barba"
          ],
          "que fue un desconocido de barba"
        ]
      ],
      "vf": [
        [
          "Man hat den Täter von 1833 gefunden.",
          "falsch",
          "Der König bietet viel Geld für den Täter, aber niemand wird gefunden"
        ],
        [
          "Kaspar starb drei Tage nach der Stichwunde.",
          "richtig"
        ],
        [
          "1833 bot der König Geld für den Täter.",
          "richtig"
        ],
        [
          "2024 hat man einen Brief von Kaspar untersucht.",
          "falsch",
          "2024 haben Wissenschaftler in Innsbruck Haare von ihm untersucht"
        ],
        [
          "Kaspar lernte in Nürnberg einen Beruf.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los modales de rumor o suposición (no wollte / wollten: esos quieren algo de verdad)",
        "targets": [
          "will",
          "soll",
          "könnte",
          "dürfte",
          "kann",
          "müssen"
        ]
      }
    },
    {
      "id": "w-37b",
      "week": 37,
      "n": 72,
      "level": "B2",
      "emoji": "🔭",
      "title": "Die Wohnung gegenüber",
      "tema": "vida",
      "grammar": "suponer: er muss … sein, könnte, dürfte; dicen que: soll, will",
      "text": "In der Wohnung gegenüber brennt jede Nacht ab zwei Uhr Licht. Das ganze Haus fragt sich, warum.\n\n«Er muss Künstler sein», sagt Olga. «Kein normaler Mensch hat so viele Pflanzen.»\n\n«Oder ein Dieb», meint Herr Nowak. «Tagsüber sieht man ihn nie. Er kann keinen richtigen Beruf haben.»\n\nTom hat eine andere Theorie. Der Mann soll früher beim Zirkus gearbeitet haben. Das will Toms Friseur von einem Kunden gehört haben. Im Supermarkt hat ihn Frau Yilmaz mit zwanzig Kilo Mehl gesehen. «Er dürfte eine große Familie haben», sagt sie, «oder ein großes Problem.»\n\nClara hat ihn einmal im Treppenhaus getroffen. Er habe müde ausgesehen, erzählt sie, und er habe nach etwas gerochen. Nach etwas Warmem.\n\n«Es könnte Gift gewesen sein», sagt Herr Nowak.\n\nAn einem Sonntag klingelt es bei allen gleichzeitig. Vor jeder Tür steht eine Papiertüte. Darin liegen vier Brötchen, noch warm, und eine Karte: «Hallo! Ich bin der Neue von gegenüber. Seit März habe ich die Bäckerei an der Ecke. Ich stehe leider nachts auf und dürfte Sie mit meinem Licht gestört haben. Entschuldigung! Ihr Emil Weber.»\n\nEs ist lange still auf der Treppe.\n\n«Ich habe ja immer gesagt, dass er Bäcker sein muss», sagt Herr Nowak und beißt in sein Brötchen.",
      "gloss": {
        "gegenüber": "de enfrente",
        "brennt": "está prendida",
        "künstler": "artista",
        "normaler": "normal",
        "pflanzen": "plantas",
        "tagsüber": "de día",
        "richtigen": "verdadero",
        "zirkus": "circo",
        "friseur": "peluquero",
        "mehl": "harina",
        "kilo": "kilos",
        "treppenhaus": "escalera",
        "gerochen": "olido",
        "warmem": "(nach etwas Warmem: a algo calentito)",
        "gleichzeitig": "al mismo tiempo",
        "papiertüte": "bolsa de papel",
        "darin": "adentro",
        "ecke": "esquina",
        "nachts": "de noche",
        "gestört": "molestado",
        "still": "en silencio",
        "treppe": "escalera",
        "bäcker": "panadero",
        "beißt": "muerde",
        "theorie": "teoría",
        "problem": "problema",
        "licht": "luz",
        "emil": "Emil",
        "toms": "de Tom",
        "ganze": "todo",
        "nie": "nunca",
        "neue": "nuevo",
        "einmal": "una vez",
        "familie": "familia",
        "ja": "(ya) lo",
        "kunden": "cliente",
        "klingelt": "suena el timbre",
        "mensch": "persona"
      },
      "questions": [
        [
          "¿En qué se basa Herr Nowak para sospechar?",
          [
            "en que de día no se lo ve",
            "en que le falta una bicicleta",
            "en que lo vio con una bolsa"
          ],
          "en que de día no se lo ve"
        ],
        [
          "¿Por qué tiene la luz prendida de noche?",
          [
            "porque nunca logra dormirse temprano",
            "porque a esa hora se levanta a trabajar",
            "porque cuida las plantas de noche"
          ],
          "porque a esa hora se levanta a trabajar"
        ],
        [
          "¿Qué muestra la última frase de Herr Nowak?",
          [
            "que lo había adivinado al principio",
            "que ya conocía a Emil Weber",
            "que se acomoda según le conviene"
          ],
          "que se acomoda según le conviene"
        ]
      ],
      "vf": [
        [
          "Emil Weber hat eine Bäckerei.",
          "richtig"
        ],
        [
          "Olga glaubt, dass der Mann Künstler ist.",
          "richtig"
        ],
        [
          "Der Mann hat früher im Zirkus gearbeitet.",
          "steht nicht im Text"
        ],
        [
          "Clara hat den Mann nie gesehen.",
          "falsch",
          "Clara hat ihn einmal im Treppenhaus getroffen."
        ],
        [
          "Herr Nowak kauft jeden Tag Brötchen.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos con que suponen o repiten un rumor",
        "targets": [
          "muss",
          "kann",
          "soll",
          "will",
          "dürfte",
          "könnte"
        ]
      }
    },
    {
      "id": "w-38",
      "week": 38,
      "n": 73,
      "level": "B2",
      "emoji": "❄️",
      "title": "Die Lösung im Schnee",
      "tema": "historia",
      "grammar": "el estilo nominal (nach der Flucht, die Lösung des Problems, trotz ihrer Leistung)",
      "text": "Im Juli 1938 verließ die Physikerin Lise Meitner heimlich Berlin. Mehr als dreißig Jahre hatte sie dort gelebt, und lange hatte sie mit dem Chemiker Otto Hahn geforscht. Aber sie kam aus einer jüdischen Familie, und seit dem Anschluss Österreichs schützte ihr österreichischer Pass sie nicht mehr. Nach der Flucht über Holland lebte sie in Stockholm, fast ohne Geld und ohne ein gutes Labor.\n\nDie Verbindung zu Hahn blieb, per Post. Kurz vor Weihnachten kam ein Brief von ihm: Bei einer Untersuchung von Uran war Barium entstanden, ein viel leichteres Element. Für dieses Ergebnis hatte er keine Erklärung.\n\nMeitner war gerade mit ihrem Neffen, dem Physiker Otto Frisch, in dem Dorf Kungälv. Während eines Spaziergangs im Schnee fanden die beiden die Lösung des Problems. Der Kern des Urans hatte sich geteilt, wie ein großer Tropfen Wasser. Auf einem Stück Papier machte Meitner die Berechnung der Energie: Sie war riesig. Im Februar 1939 folgte die Veröffentlichung in der Zeitschrift «Nature». Frisch gab dem Prozess auch einen englischen Namen: «fission», auf Deutsch Kernspaltung.\n\nUnd dann? Den Chemie-Nobelpreis für das Jahr 1944 bekam Otto Hahn allein. Trotz ihrer Leistung bekam Meitner ihn nie, obwohl man sie fast fünfzig Mal vorschlug. Die Einladung zum Bau der Atombombe lehnte sie 1943 ab. Nach der Zerstörung von Hiroshima nannten Journalisten sie trotzdem «Mutter der Atombombe». Das war das Letzte, was sie sein wollte.",
      "gloss": {
        "verließ": "dejó, abandonó",
        "physikerin": "física (científica)",
        "heimlich": "en secreto",
        "chemiker": "químico",
        "jüdischen": "judía",
        "anschluss": "anexión (de Austria, 1938)",
        "schützte": "protegía",
        "flucht": "huida",
        "uran": "uranio",
        "urans": "uranio",
        "barium": "bario",
        "entstanden": "surgido",
        "element": "elemento",
        "neffen": "sobrino",
        "physiker": "físico",
        "kern": "núcleo",
        "geteilt": "dividido",
        "tropfen": "gota",
        "berechnung": "cálculo",
        "riesig": "enorme",
        "veröffentlichung": "publicación",
        "fission": "fisión (en inglés)",
        "kernspaltung": "fisión nuclear",
        "chemie-nobelpreis": "premio Nobel de Química",
        "leistung": "logro",
        "atombombe": "bomba atómica",
        "lehnte": "(lehnte … ab: rechazó)",
        "zerstörung": "destrucción",
        "verbindung": "contacto",
        "weihnachten": "Navidad",
        "österreichischer": "austríaco",
        "leichteres": "más liviano",
        "beiden": "dos",
        "prozess": "proceso",
        "nannten": "llamaron",
        "journalisten": "periodistas",
        "vorschlug": "propuso",
        "geforscht": "investigado",
        "erklärung": "explicación"
      },
      "questions": [
        [
          "¿Cómo siguió trabajando con Hahn?",
          [
            "por teléfono",
            "en persona",
            "por carta"
          ],
          "por carta"
        ],
        [
          "¿Con qué comparan el núcleo de uranio?",
          [
            "con una gota de agua",
            "con una bola de nieve",
            "con un trozo de papel"
          ],
          "con una gota de agua"
        ],
        [
          "¿Qué hizo Meitner en 1943?",
          [
            "ayudó a construir la bomba",
            "rechazó trabajar en la bomba",
            "recibió el Nobel de Química"
          ],
          "rechazó trabajar en la bomba"
        ]
      ],
      "vf": [
        [
          "In Stockholm hatte Meitner Geld und ein gutes Labor.",
          "falsch",
          "fast ohne Geld und ohne ein gutes Labor"
        ],
        [
          "Der Name «fission» kommt von Otto Frisch.",
          "richtig"
        ],
        [
          "Hahn hat Meitner nach dem Krieg in Stockholm besucht.",
          "steht nicht im Text"
        ],
        [
          "Meitner wurde oft für den Nobelpreis vorgeschlagen.",
          "richtig"
        ],
        [
          "Meitner und ihr Neffe fanden die Lösung draußen im Schnee.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los sustantivos en -ung: cada uno esconde un verbo (die Lösung ← lösen)",
        "targets": [
          "verbindung",
          "untersuchung",
          "erklärung",
          "lösung",
          "berechnung",
          "veröffentlichung",
          "kernspaltung",
          "leistung",
          "einladung",
          "zerstörung"
        ]
      }
    },
    {
      "id": "w-38b",
      "week": 38,
      "n": 74,
      "level": "B2",
      "emoji": "🐦",
      "title": "Eine Stunde für die Vögel",
      "tema": "vida",
      "grammar": "el estilo nominal: die Zählung der Vögel, beim Zählen, trotz der Kälte, nach der Auswertung",
      "text": "Jeden Januar sitzen in Deutschland mehr als hunderttausend Menschen eine Stunde lang am Fenster und zählen Vögel. Bei der Zählung geht es um eine einfache Frage: Wie geht es den Vögeln im Winter?\n\nDie Durchführung ist leicht. Man braucht einen Garten, einen Balkon oder einen Park, einen Bleistift und Geduld. Während der Beobachtung wird von jeder Art nur die höchste Zahl notiert, die man gleichzeitig sieht. So wird kein Vogel zweimal gezählt. Nach dem Ende der Stunde schickt man die Zahlen an den Naturschutzbund.\n\nPaul macht seit sechs Jahren mit. Trotz der Kälte sitzt er auf dem Balkon, mit einem Fernglas, das älter ist als er. Vor Beginn der Zählung kocht er Tee. Dann passiert oft vierzig Minuten lang nichts.\n\nDie Auswertung der Daten ist wertvoll für die Forschung. 2026 beteiligten sich über 145 000 Menschen. Das Ergebnis macht Sorgen: Pro Garten wurden im Durchschnitt nur noch etwa 32 Vögel gezählt, so wenige wie nie zuvor. Auf Platz eins landete der Spatz.\n\nEine Ursache für den Rückgang ist nicht leicht zu finden. Aber für Paul liegt die Bedeutung der Aktion auch woanders. «Es ist die einzige Stunde im Jahr», sagt er, «in der ich nur aus dem Fenster sehe.»\n\nDieses Jahr stand auf seiner Liste: drei Meisen, zwei Spatzen, eine Katze.",
      "gloss": {
        "hunderttausend": "cien mil",
        "zählen": "cuentan",
        "vögel": "pájaros",
        "vögeln": "pájaros",
        "vogel": "pájaro",
        "zählung": "conteo",
        "durchführung": "realización",
        "bleistift": "lápiz",
        "geduld": "paciencia",
        "beobachtung": "observación",
        "art": "especie",
        "höchste": "más alto",
        "notiert": "anotado",
        "gleichzeitig": "al mismo tiempo",
        "zweimal": "dos veces",
        "gezählt": "contado",
        "naturschutzbund": "asociación de protección de la naturaleza",
        "kälte": "frío",
        "fernglas": "largavistas",
        "daten": "datos",
        "wertvoll": "valioso",
        "beteiligten": "(sich beteiligen: participar)",
        "durchschnitt": "promedio",
        "nie": "(wie nie zuvor: como nunca)",
        "zuvor": "antes",
        "landete": "terminó, quedó",
        "spatz": "gorrión",
        "spatzen": "gorriones",
        "ursache": "causa",
        "aktion": "campaña",
        "woanders": "en otro lado",
        "einzige": "única",
        "meisen": "paros (pajaritos)",
        "katze": "gata",
        "einfache": "simple",
        "zahl": "número",
        "zahlen": "números",
        "ende": "final",
        "beginn": "comienzo",
        "passiert": "pasa",
        "minuten": "minutos",
        "pro": "por",
        "etwa": "unos",
        "platz": "puesto",
        "liste": "lista",
        "lang": "durante",
        "sorgen": "(macht Sorgen: preocupa)",
        "leicht": "fácil",
        "bedeutung": "importancia",
        "januar": "enero",
        "rückgang": "baja"
      },
      "questions": [
        [
          "¿Por qué se anota solo el número más alto que se ve a la vez?",
          [
            "para terminar antes de una hora",
            "para no contar dos veces al mismo pájaro",
            "para que gane la especie más común"
          ],
          "para no contar dos veces al mismo pájaro"
        ],
        [
          "¿Qué mostró el conteo de 2026?",
          [
            "que participa menos gente que antes",
            "que los gorriones desaparecieron",
            "que hay menos pájaros que nunca"
          ],
          "que hay menos pájaros que nunca"
        ],
        [
          "¿Qué le gusta a Paul del conteo?",
          [
            "pasar una hora solo mirando",
            "ganarle a su mujer",
            "usar el largavistas nuevo"
          ],
          "pasar una hora solo mirando"
        ]
      ],
      "vf": [
        [
          "Man kann auch im Park zählen.",
          "richtig"
        ],
        [
          "Paul macht zum ersten Mal mit.",
          "falsch",
          "Paul macht seit sechs Jahren mit."
        ],
        [
          "Der Spatz war auf Platz eins.",
          "richtig"
        ],
        [
          "Pauls Frau zählt auch Vögel.",
          "steht nicht im Text"
        ],
        [
          "Man zählt einen ganzen Tag lang.",
          "falsch",
          "sitzen in Deutschland mehr als hunderttausend Menschen eine Stunde lang am Fenster"
        ]
      ],
      "hunt": {
        "label": "Tocá los sustantivos que salieron de un verbo",
        "targets": [
          "zählung",
          "durchführung",
          "beobachtung",
          "beginn",
          "auswertung",
          "forschung",
          "ergebnis",
          "rückgang",
          "bedeutung"
        ]
      }
    },
    {
      "id": "w-39",
      "week": 39,
      "n": 75,
      "level": "B2",
      "emoji": "🏛️",
      "title": "Einsamkeit und Freiheit",
      "tema": "filosofía",
      "grammar": "la formación de palabras (-heit, -keit, -schaft, -bar, -los)",
      "text": "1806 verliert Preußen gegen Napoleon, den Kaiser der Franzosen. Er schließt auch die Universität in Halle. Das Land ist besiegt, arm und fast hoffnungslos. Was macht ein Staat in dieser Lage? Preußen beginnt etwas, das kaum machbar scheint: Es gründet eine neue Universität, in Berlin.\n\nDie Verantwortung bekommt 1809 Wilhelm von Humboldt. Er ist kein Professor. Als Kind ging er nie in eine öffentliche Schule, und sein Studium hat er ohne Abschluss beendet. Er ist Diplomat und liebt alte Sprachen. Nach nur sechzehn Monaten gibt er das Amt wieder ab, aber in dieser kurzen Zeit verändert er die Idee der Universität.\n\nIn einem kurzen Text erklärt er, was dort herrschen soll: «Einsamkeit und Freiheit». Einsamkeit, weil niemand für einen anderen denken kann. Freiheit, weil der Staat sich möglichst wenig einmischen soll. Für Humboldt ist die Wissenschaft kein fertiges Paket, sondern ein Problem, das nie ganz lösbar ist. Deshalb ist der Professor nicht für die Studenten da: Beide sind für die Wissenschaft da.\n\nIm Oktober 1810 fängt der Unterricht an, mit nur 256 Studenten. Aber die Freiheit war nicht für alle erreichbar: Frauen durften in Preußen erst fast hundert Jahre später offiziell studieren.\n\nUnd heute? Die Hörsäle sind voll, und jedes Semester bringt neue Prüfungen. Kritiker sagen, dass von Humboldts Freiheit wenig übrig ist. Die Einsamkeit aber kennt jeder, der schon einmal nachts allein vor einer leeren Seite gesessen hat.",
      "gloss": {
        "preußen": "Prusia (un Estado alemán, con capital en Berlín)",
        "verliert": "pierde",
        "franzosen": "franceses",
        "kaiser": "emperador",
        "schließt": "cierra",
        "besiegt": "derrotado",
        "staat": "Estado",
        "lage": "situación",
        "verantwortung": "responsabilidad",
        "öffentliche": "pública",
        "beendet": "terminado",
        "diplomat": "diplomático",
        "amt": "cargo",
        "verändert": "cambia",
        "herrschen": "reinar",
        "einsamkeit": "soledad",
        "einmischen": "meterse, entrometerse",
        "möglichst": "lo más … posible (möglichst wenig: lo menos posible)",
        "lösbar": "que se puede resolver",
        "beide": "ambos",
        "offiziell": "oficialmente",
        "semester": "semestre",
        "kritiker": "críticos",
        "übrig": "de sobra (übrig sein: quedar)",
        "scheint": "parece",
        "fertiges": "terminado, listo",
        "hoffnungslos": "sin esperanza"
      },
      "questions": [
        [
          "¿En qué situación funda Prusia la nueva universidad?",
          [
            "después de ganar una guerra",
            "después de un siglo de paz",
            "después de perder una guerra"
          ],
          "después de perder una guerra"
        ],
        [
          "¿Qué tiene de curioso Humboldt para ese cargo?",
          [
            "no había terminado sus estudios",
            "no le interesaban los idiomas viejos",
            "había sido profesor en Halle"
          ],
          "no había terminado sus estudios"
        ],
        [
          "¿Por qué hace falta la soledad, según Humboldt?",
          [
            "porque la ciudad distrae",
            "porque nadie piensa por otro",
            "porque hay pocos profesores"
          ],
          "porque nadie piensa por otro"
        ]
      ],
      "vf": [
        [
          "Humboldt hatte das Amt viele Jahre lang.",
          "falsch",
          "Nach nur sechzehn Monaten gibt er das Amt wieder ab"
        ],
        [
          "Am Anfang gab es in Berlin nur 256 Studenten.",
          "richtig"
        ],
        [
          "Humboldt war Professor in Halle.",
          "falsch",
          "Er ist kein Professor"
        ],
        [
          "Napoleon besuchte später die neue Universität in Berlin.",
          "steht nicht im Text"
        ],
        [
          "Humboldt schrieb seine Texte immer nachts.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras formadas con -heit, -keit, -schaft, -bar y -los",
        "targets": [
          "hoffnungslos",
          "machbar",
          "einsamkeit",
          "freiheit",
          "wissenschaft",
          "lösbar",
          "erreichbar"
        ]
      }
    },
    {
      "id": "w-39b",
      "week": 39,
      "n": 76,
      "level": "B2",
      "emoji": "🧩",
      "title": "Das längste Wort",
      "tema": "vida",
      "grammar": "cómo se arman las palabras: un-, -bar, -los, -keit, -ung y los compuestos",
      "text": "Sofía fand Deutsch unlernbar. Schuld waren die Wörter. Kein Mensch, sagte sie, brauche ein Wort mit dreißig Buchstaben.\n\n«Es geht noch länger», sagte ihr Lehrer. In Mecklenburg-Vorpommern gab es ein Gesetz mit einem unaussprechlichen Namen: Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz. Dreiundsechzig Buchstaben! Es ging darum, wer die Etiketten auf dem Rindfleisch kontrolliert. 2013 wurde es abgeschafft, und in den Zeitungen stand, Deutschland habe sein längstes Wort verloren.\n\n«Das Wort ist nicht unlesbar», sagte der Lehrer. «Es ist nur ein Zug. Man muss die Wagen zählen.»\n\nEr zeigte ihr, wie es geht. Man beginnt hinten, denn der letzte Wagen sagt, was es ist: ein Gesetz. Alles davor erklärt nur, was für eins.\n\nZuerst war es hoffnungslos. Dann wurde es ein Spiel. Sofía las im Bus die Schilder: «Haltestellenverbot»? Das gab es nicht, das hatte sie falsch gelesen. «Fahrradabstellmöglichkeit»: eine Möglichkeit, das Fahrrad abzustellen. Machbar!\n\nNach einem Monat baute sie selbst welche. Wenn sie etwas nicht wusste, klebte sie zwei Wörter zusammen und hoffte. Oft lachten die Leute. Aber oft gab es das Wort.\n\nNeulich hat sie ihrer Mutter geschrieben, dass sie Heimweh habe. «Heim» und «Weh»: das Haus, das wehtut. Dafür, dachte sie, gibt es im Spanischen kein Wort. Zumindest keins, das so kurz ist.",
      "gloss": {
        "unlernbar": "imposible de aprender",
        "schuld": "culpa (schuld waren: la culpa era de)",
        "wörter": "palabras",
        "wort": "palabra",
        "buchstaben": "letras",
        "gesetz": "ley",
        "unaussprechlichen": "impronunciable",
        "namen": "nombre",
        "rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz": "ley de transferencia de las tareas de control del etiquetado de la carne vacuna",
        "rindfleisch": "carne vacuna",
        "etiketten": "etiquetas",
        "kontrolliert": "controla",
        "abgeschafft": "derogada",
        "verloren": "perdido",
        "unlesbar": "ilegible",
        "wagen": "vagón, vagones",
        "hinten": "por atrás",
        "davor": "lo de adelante",
        "eins": "uno",
        "hoffnungslos": "sin esperanza",
        "spiel": "juego",
        "schilder": "carteles",
        "haltestellenverbot": "prohibición de paradas (no existe)",
        "fahrradabstellmöglichkeit": "lugar para dejar la bicicleta",
        "abzustellen": "dejar, estacionar",
        "baute": "construía",
        "klebte": "pegaba",
        "hoffte": "esperaba (que anduviera)",
        "zusammen": "juntas",
        "neulich": "hace poco",
        "heimweh": "nostalgia de la casa",
        "heim": "hogar",
        "weh": "dolor",
        "wehtut": "duele",
        "spanischen": "castellano",
        "zumindest": "al menos",
        "dreiundsechzig": "sesenta y tres",
        "mensch": "persona",
        "darum": "(es ging darum: se trataba de)",
        "zählen": "contar",
        "zeigte": "mostró",
        "letzte": "último",
        "zuerst": "al principio",
        "falsch": "mal",
        "wusste": "sabía",
        "lachten": "se reían",
        "leute": "gente",
        "monat": "mes",
        "keins": "ninguna",
        "dafür": "para eso",
        "oft": "muchas veces",
        "länger": "más largo",
        "erklärt": "explica",
        "selbst": "ella misma",
        "welche": "algunas"
      },
      "questions": [
        [
          "¿Por dónde aconseja empezar el profesor?",
          [
            "por la primera parte de la palabra",
            "por la última parte de la palabra",
            "por la parte más larga"
          ],
          "por la última parte de la palabra"
        ],
        [
          "¿Qué hacía Sofía cuando le faltaba una palabra?",
          [
            "la decía en castellano",
            "la buscaba en un diccionario",
            "juntaba dos y probaba"
          ],
          "juntaba dos y probaba"
        ],
        [
          "¿Por qué «Heimweh» la convence?",
          [
            "porque dice mucho en poco",
            "porque se parece al castellano",
            "porque es difícil de pronunciar"
          ],
          "porque dice mucho en poco"
        ]
      ],
      "vf": [
        [
          "Das Gesetz gibt es seit 2013 nicht mehr.",
          "richtig"
        ],
        [
          "Das Wort hat dreiundsechzig Buchstaben.",
          "richtig"
        ],
        [
          "Der Lehrer kommt aus Mecklenburg.",
          "steht nicht im Text"
        ],
        [
          "Man beginnt vorne im Wort.",
          "falsch",
          "Man beginnt hinten, denn der letzte Wagen sagt, was es ist"
        ],
        [
          "Sofía lernt seit zwei Jahren Deutsch.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras armadas con un-, -bar, -los o -keit",
        "targets": [
          "unlernbar",
          "unaussprechlichen",
          "unlesbar",
          "hoffnungslos",
          "möglichkeit",
          "fahrradabstellmöglichkeit",
          "machbar"
        ]
      }
    },
    {
      "id": "w-40",
      "week": 40,
      "n": 77,
      "level": "B2",
      "emoji": "⚖️",
      "title": "Unantastbar",
      "tema": "política",
      "grammar": "las alternativas a la pasiva: sich lassen, -bar, sein + zu, haben + zu y man",
      "text": "«Die Würde des Menschen ist unantastbar.» Mit diesem Satz beginnt die deutsche Verfassung, das Grundgesetz vom 23. Mai 1949. Er ist kurz, und er ist seltsam. Vier Jahre nach dem Ende der Diktatur wusste jeder, wie leicht sich die Würde von Menschen verletzen lässt. Warum schrieb man also «unantastbar»?\n\nDer Satz beschreibt nicht, was ist. Er sagt, was zu achten ist: Der Staat hat die Würde aller Menschen zu schützen. Und die Autoren, unter ihnen nur vier Frauen, gingen noch weiter. Fast alles in der Verfassung ist änderbar, wenn zwei Drittel des Parlaments zustimmen. Die Grundsätze des ersten Artikels sind es nicht: Sie lassen sich auch mit hundert Prozent der Stimmen nicht abschaffen.\n\nWas bedeutet das in der Praxis? Nach dem 11. September 2001 wollte man besser vorbereitet sein. Ein Gesetz von 2005 gab der Armee das Recht, ein entführtes Flugzeug abzuschießen, wenn es als Waffe benutzt wird. Die Rechnung sah einfach aus: wenige Passagiere gegen viele Menschen am Boden. Doch 2006 erklärte das Verfassungsgericht dieses Gesetz für ungültig. Ein Staat, der unschuldige Passagiere tötet, um andere zu retten, behandelt sie wie Dinge. Menschenleben sind nicht verrechenbar.\n\nÜberzeugt das? 2015 brachte der Autor Ferdinand von Schirach den Fall ins Theater. In seinem Stück «Terror» schießt ein Pilot eine Maschine mit 164 Passagieren ab, um ein volles Stadion zu retten, und das Publikum hat zu entscheiden: schuldig oder nicht? An den meisten Abenden wurde der Pilot freigesprochen. Als das Fernsehen 2016 den Film zeigte, stimmten sogar 86,9 Prozent für «nicht schuldig».\n\nIst das Gericht also weltfremd? Man kann es auch anders sehen. Ein Grundrecht braucht man gerade dann, wenn es die Mehrheit stört. Was man selbst als Pilot tun würde, lässt sich zu Hause auf dem Sofa kaum beantworten. Eine andere Frage ist leichter lösbar: Soll es ein Gesetz geben, in dem schon vorher steht, wen der Staat opfern darf? «Unantastbar» heißt hier nur: Diese Tür bleibt zu.",
      "gloss": {
        "würde": "dignidad (en «tun würde»: haría)",
        "unantastbar": "intangible, inviolable",
        "verfassung": "constitución",
        "grundgesetz": "Ley Fundamental (la constitución alemana)",
        "verletzen": "vulnerar",
        "achten": "respetar",
        "änderbar": "modificable",
        "drittel": "tercios",
        "grundsätze": "principios",
        "abschaffen": "abolir",
        "entführtes": "secuestrado",
        "abzuschießen": "derribar (a tiros)",
        "waffe": "arma",
        "verfassungsgericht": "Tribunal Constitucional",
        "ungültig": "nula, sin validez",
        "unschuldige": "inocentes",
        "tötet": "mata",
        "retten": "salvar",
        "verrechenbar": "que se puede compensar (una con otra)",
        "schießt": "(schießt … ab:) derriba",
        "schuldig": "culpable",
        "freigesprochen": "absuelto",
        "weltfremd": "alejado de la realidad",
        "grundrecht": "derecho fundamental",
        "lösbar": "que se puede resolver",
        "opfern": "sacrificar",
        "stück": "obra (de teatro)",
        "satz": "frase",
        "seltsam": "raro",
        "diktatur": "dictadura",
        "staat": "Estado",
        "bedeutet": "significa",
        "behandelt": "trata",
        "publikum": "público",
        "gericht": "tribunal",
        "stört": "molesta",
        "vorbereitet": "preparado",
        "dinge": "cosas",
        "theater": "teatro",
        "pilot": "piloto",
        "parlaments": "parlamento"
      },
      "questions": [
        [
          "¿Por qué al texto le parece rara la primera frase de la constitución?",
          [
            "porque es demasiado larga para abrir una constitución",
            "porque en 1949 sabían lo fácil que era vulnerarla",
            "porque en 1949 nadie entendía la palabra «dignidad»"
          ],
          "porque en 1949 sabían lo fácil que era vulnerarla"
        ],
        [
          "¿Qué permitía la ley de 2005?",
          [
            "derribar un avión usado como arma",
            "derribar un avión sin pasajeros",
            "cambiar los primeros artículos"
          ],
          "derribar un avión usado como arma"
        ],
        [
          "¿Cómo defiende el autor al tribunal al final?",
          [
            "la ley no puede fijar de antemano a quién sacrificar",
            "la mayoría del público casi siempre tiene razón",
            "un piloto entrenado sabe decidir mejor que un juez"
          ],
          "la ley no puede fijar de antemano a quién sacrificar"
        ]
      ],
      "vf": [
        [
          "2006 erklärte das Verfassungsgericht das Gesetz von 2005 für ungültig.",
          "richtig"
        ],
        [
          "Mit zwei Dritteln der Stimmen lassen sich auch die Grundsätze des ersten Artikels abschaffen.",
          "falsch",
          "Sie lassen sich auch mit hundert Prozent der Stimmen nicht abschaffen"
        ],
        [
          "Ferdinand von Schirach war früher selbst Pilot.",
          "steht nicht im Text"
        ],
        [
          "Das Publikum fand den Piloten meistens schuldig.",
          "falsch",
          "An den meisten Abenden wurde der Pilot freigesprochen"
        ],
        [
          "Ein Grundrecht darf die Mehrheit auch stören.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos en -bar y las formas de lassen (se puede / no se puede)",
        "targets": [
          "unantastbar",
          "änderbar",
          "verrechenbar",
          "lösbar",
          "lässt",
          "lassen"
        ]
      }
    },
    {
      "id": "w-40b",
      "week": 40,
      "n": 78,
      "level": "B2",
      "emoji": "🔧",
      "title": "Es lässt sich fast alles reparieren",
      "tema": "vida",
      "grammar": "lo que se puede hacer: lässt sich, -bar, ist zu + infinitivo, man",
      "text": "Jeden ersten Samstag im Monat riecht es im Gemeindesaal nach Kaffee und verbranntem Kabel. Dann öffnet das Reparaturcafé. Zehn Freiwillige warten mit Schraubenziehern, Nähmaschinen und viel Geduld. Man bringt etwas Kaputtes mit, setzt sich an einen Tisch und repariert es: nicht allein, sondern mit jemandem, der es kann.\n\nDie Regeln hängen an der Tür. «1. Die Hilfe ist kostenlos. 2. Ein Erfolg ist nicht garantierbar. 3. Schrauben sind in die Schachtel zu legen, nicht in die Hosentasche.»\n\nFelix kommt mit seinem Toaster. «Der ist nicht mehr zu retten», sagt er. Der Hersteller hatte ihm geschrieben, das Modell sei nicht reparierbar; ein neues koste nur dreißig Euro.\n\nFrau Hartmann, früher Elektrikerin, setzt die Brille auf. «Nicht reparierbar heißt meistens: nicht aufschraubbar.» Sie zeigt auf den Boden des Geräts. Unten sitzt eine Schraube, die sich mit keinem normalen Werkzeug öffnen lässt. In ihrem Koffer liegt eins, das sich doch eignet.\n\nInnen findet sich eine Menge Krümel und ein Draht, der sich gelöst hat. Das lässt sich in fünf Minuten beheben. Nach sechs Minuten springt eine warme Scheibe Brot in die Luft, und der ganze Saal klatscht. Felix isst sie sofort auf, ohne Butter, vor lauter Freude.\n\nNicht jede Geschichte geht so aus. Am Nebentisch ist ein Radio nicht mehr zu retten, weil das Ersatzteil nicht mehr erhältlich ist. Trotzdem geht der Besitzer zufrieden nach Hause. «Jetzt weiß ich wenigstens, woran es gestorben ist», sagt er.\n\nAn einer Wand wird gezählt. Von hundert Geräten waren im letzten Jahr siebenundsechzig zu retten. Bei zwölf war nur der Stecker nicht in der Steckdose gewesen.\n\nBeim Abschied fragt Felix, was er zu bezahlen habe. «Nichts», sagt Frau Hartmann. «Aber nächsten Monat sitzen Sie auf dieser Seite des Tisches. Toaster können Sie ja jetzt.»",
      "gloss": {
        "freiwillige": "voluntarios",
        "schraubenziehern": "destornilladores",
        "nähmaschinen": "máquinas de coser",
        "geduld": "paciencia",
        "kabel": "cable",
        "regeln": "reglas",
        "riecht": "huele",
        "gemeindesaal": "salón comunitario",
        "verbranntem": "quemado",
        "reparaturcafé": "café de reparaciones",
        "kaputtes": "roto",
        "garantierbar": "que se puede garantizar",
        "schrauben": "tornillos",
        "schachtel": "cajita",
        "hosentasche": "bolsillo del pantalón",
        "toaster": "tostadora",
        "retten": "salvar",
        "modell": "modelo",
        "elektrikerin": "electricista",
        "aufschraubbar": "que se puede destornillar",
        "butter": "manteca",
        "lauter": "pura (vor lauter Freude: de pura alegría)",
        "freude": "alegría",
        "sofort": "enseguida",
        "boden": "base",
        "unten": "abajo",
        "schraube": "tornillo",
        "werkzeug": "herramienta",
        "eignet": "(sich eignet: sirve)",
        "innen": "adentro",
        "menge": "montón",
        "krümel": "migas",
        "draht": "cable, alambre",
        "gelöst": "soltado",
        "scheibe": "rebanada",
        "klatscht": "aplaude",
        "nebentisch": "mesa de al lado",
        "besitzer": "dueño",
        "wenigstens": "al menos",
        "woran": "de qué",
        "gestorben": "muerto",
        "gezählt": "contado",
        "stecker": "enchufe (del aparato)",
        "abschied": "despedida",
        "meistens": "casi siempre",
        "beheben": "arreglar",
        "saal": "salón",
        "erfolg": "éxito",
        "hersteller": "fabricante",
        "siebenundsechzig": "sesenta y siete",
        "nächsten": "que viene",
        "ganze": "todo",
        "luft": "aire",
        "wand": "pared"
      },
      "questions": [
        [
          "¿Por qué el fabricante dice que no se arregla?",
          [
            "porque es un modelo muy viejo",
            "porque le falta un repuesto",
            "porque está hecho para que no se abra"
          ],
          "porque está hecho para que no se abra"
        ],
        [
          "¿Por qué se va conforme el dueño de la radio?",
          [
            "porque ahora sabe qué se rompió",
            "porque le regalaron otra",
            "porque volvió a funcionar"
          ],
          "porque ahora sabe qué se rompió"
        ],
        [
          "¿Qué le «cobran» a Felix?",
          [
            "que deje la tostadora",
            "que la próxima vez ayude él",
            "que traiga café para todos"
          ],
          "que la próxima vez ayude él"
        ]
      ],
      "vf": [
        [
          "Die Hilfe im Reparaturcafé ist kostenlos.",
          "richtig"
        ],
        [
          "Frau Hartmann war früher Lehrerin.",
          "falsch",
          "Frau Hartmann, früher Elektrikerin, setzt die Brille auf."
        ],
        [
          "Zwölf Geräte waren gar nicht kaputt.",
          "richtig"
        ],
        [
          "Der Toaster war ein Geschenk.",
          "steht nicht im Text"
        ],
        [
          "Das Radio funktioniert wieder.",
          "falsch",
          "Am Nebentisch ist ein Radio nicht mehr zu retten"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras en -bar (lo que se puede) y las formas de lassen",
        "targets": [
          "garantierbar",
          "reparierbar",
          "aufschraubbar",
          "lässt"
        ]
      }
    },
    {
      "id": "w-41",
      "week": 41,
      "n": 79,
      "level": "B2",
      "emoji": "🦴",
      "title": "Der Bruch unter der Haut",
      "tema": "sociología",
      "grammar": "las preposiciones con genitivo del registro escrito (aufgrund, infolge, angesichts…) y zufolge con dativo",
      "text": "Am 3. Oktober 1990 wurde Deutschland wieder ein Land. Auf dem Papier war alles innerhalb eines Jahres erledigt: Im November 1989 fiel die Mauer, im Herbst danach gab es die DDR nicht mehr. Angesichts dieses Tempos sprechen viele bis heute von einem Wunder. Der Soziologe Steffen Mau, 1968 in Rostock geboren, spricht lieber von Knochen.\n\nIn seinem Buch «Lütten Klein» (2019) kehrt er in die Plattenbausiedlung zurück, in der er aufgewachsen ist. Er beschreibt den Osten als eine Gesellschaft mit Frakturen. Ein gebrochener Knochen kann heilen. Aber manchmal wächst er schief zusammen, und man bewegt sich ein Leben lang anders, obwohl außen nichts zu sehen ist.\n\nWoher kommen diese Brüche? 1990 übernahm eine Behörde, die Treuhand, etwa 8500 Betriebe der DDR mit mehr als vier Millionen Beschäftigten, um sie zu verkaufen. Ende 1994 gab es in den privatisierten Firmen noch rund 1,5 Millionen Arbeitsplätze. Infolge dieses Umbaus verloren viele nicht nur ihr Einkommen, sondern auch ihren Platz. Außerdem kamen die neuen Chefs oft aus dem Westen. Aufgrund dieser Erfahrung, so Mau, fanden sich die Ostdeutschen über Nacht auf den unteren Stufen der neuen Gesellschaft wieder, und das kurz nachdem sie selbst eine Regierung gestürzt hatten.\n\nEs wäre bequem, alles der Treuhand vorzuwerfen. Mau tut das nicht. Seiner Analyse zufolge haben die Frakturen zwei Ursachen: die DDR, in der der Aufstieg am Ende schwer geworden war, und die Art der Vereinigung. Auch hinsichtlich der Erfolge ist er genau: Materiell geht es den meisten besser als früher.\n\nUnd wie sehen es die Leute selbst? In einer Umfrage, die Mau zitiert, sieht sich mehr als ein Drittel der Ostdeutschen als Bürger zweiter Klasse. In einer anderen nennen rund zwei Drittel die Einheit einen Erfolg. Die einen zeigen auf Löhne, Renten, neue Straßen und freie Wahlen. Mittels einer Tabelle lässt sich das gut beweisen. Die anderen wollen statt einer Rechnung eine Geschichte hören: Wer durfte entscheiden, und wessen Leben zählte plötzlich nichts mehr? Vielleicht haben beide recht. Ein Knochen heilt nicht schneller, weil man dem Patienten erklärt, dass die Operation ein Erfolg war. Aber ohne Operation heilt mancher Knochen gar nicht.",
      "gloss": {
        "wunder": "milagro",
        "knochen": "huesos, hueso",
        "plattenbausiedlung": "barrio de monoblocks",
        "frakturen": "fracturas",
        "heilen": "sanar",
        "wächst": "(wächst … zusammen:) suelda",
        "schief": "torcido",
        "brüche": "quiebres, fracturas",
        "übernahm": "se hizo cargo de",
        "behörde": "organismo público",
        "betriebe": "empresas",
        "umbaus": "reconversión",
        "stufen": "escalones",
        "gestürzt": "derrocado",
        "vorzuwerfen": "reprochar",
        "aufstieg": "ascenso social",
        "vereinigung": "unificación",
        "einheit": "unidad",
        "zählte": "valía",
        "drittel": "tercio",
        "renten": "jubilaciones",
        "mauer": "muro",
        "tempos": "ritmo, velocidad",
        "soziologe": "sociólogo",
        "osten": "Este",
        "westen": "Oeste",
        "einkommen": "ingresos",
        "ostdeutschen": "alemanes del Este",
        "art": "manera",
        "umfrage": "encuesta",
        "bürger": "ciudadanos",
        "klasse": "clase (zweiter Klasse: de segunda)",
        "tabelle": "tabla, planilla",
        "plötzlich": "de golpe",
        "kehrt": "(kehrt … zurück:) vuelve",
        "außen": "por fuera",
        "beschäftigten": "empleados",
        "löhne": "sueldos",
        "beweisen": "demostrar",
        "beide": "los dos",
        "privatisierten": "privatizadas",
        "außerdem": "además",
        "ursachen": "causas",
        "patienten": "paciente",
        "wahlen": "elecciones"
      },
      "questions": [
        [
          "¿Para qué sirve la imagen del hueso roto?",
          [
            "para contar una fractura que tuvo Mau cuando era chico",
            "para decir que el Este ya sanó, aunque haya tardado",
            "para mostrar que algo puede sanar mal sin que se note"
          ],
          "para mostrar que algo puede sanar mal sin que se note"
        ],
        [
          "¿De dónde salen las fracturas, según Mau?",
          [
            "de la Treuhand y de los jefes que vinieron del Oeste",
            "de la RDA y de la manera de unificar el país",
            "de los sueldos y de las jubilaciones del Este"
          ],
          "de la RDA y de la manera de unificar el país"
        ],
        [
          "¿Qué sugiere el último párrafo?",
          [
            "que los logros y las quejas pueden ser ciertos a la vez",
            "que los números prueban que las quejas no tienen razón",
            "que la mayoría del Este preferiría volver a la RDA"
          ],
          "que los logros y las quejas pueden ser ciertos a la vez"
        ]
      ],
      "vf": [
        [
          "Steffen Mau ist in Lütten Klein aufgewachsen.",
          "richtig"
        ],
        [
          "Für Mau ist allein die Treuhand an den Frakturen schuld.",
          "falsch",
          "Seiner Analyse zufolge haben die Frakturen zwei Ursachen"
        ],
        [
          "Maus Eltern verloren nach 1990 ihre Arbeit.",
          "steht nicht im Text"
        ],
        [
          "Mau hat früher selbst bei der Treuhand gearbeitet.",
          "steht nicht im Text"
        ],
        [
          "Viele der neuen Chefs waren keine Ostdeutschen.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las preposiciones del registro escrito (las de genitivo, como aufgrund, y zufolge, que va detrás y con dativo)",
        "targets": [
          "innerhalb",
          "angesichts",
          "infolge",
          "aufgrund",
          "zufolge",
          "hinsichtlich",
          "mittels",
          "statt"
        ]
      }
    },
    {
      "id": "w-41b",
      "week": 41,
      "n": 80,
      "level": "B2",
      "emoji": "🥖",
      "title": "Der letzte Laden im Dorf",
      "tema": "vida",
      "grammar": "aufgrund, infolge, trotz, statt, innerhalb, laut + genitivo; ohne … zu y ohne dass",
      "text": "Aufgrund sinkender Einnahmen schloss 2019 in Altendorf der letzte Laden. Der Besitzer war 74 und fand niemanden, der ihn übernehmen wollte. Infolge der Schließung gab es innerhalb eines Jahres auch keinen Bäcker, keinen Geldautomaten und keinen Grund mehr, sich auf dem Platz zu treffen.\n\nAngesichts dieser Lage taten die 612 Einwohner etwas Ungewöhnliches: Statt eines Beschwerdebriefs gründeten sie eine Firma. Jeder konnte einen Anteil kaufen, für zweihundert Euro. Laut einer alten Lehrerin war das «der teuerste Liter Milch meines Lebens, aber der beste».\n\nMittels dieser Anteile kamen innerhalb von vier Monaten 58 000 Euro zusammen. Handwerker aus dem Dorf arbeiteten am Wochenende, ohne eine Rechnung zu schreiben. Die Regale stammten aus einem Schulkeller, die Kasse aus einem Museum. Sie funktioniert, trotz ihres Alters. Statt eines Namens bekam der Laden eine Frage, über die Tür gemalt: «Brauchst du noch was?» Sie gefiel allen, außer dem Lehrer, wegen des kleinen «was».\n\nAm ersten Morgen standen hundert Leute vor der Tür. Am zweiten waren es neun.\n\n«Ein Laden stirbt nicht, weil er schlecht ist», sagt Marie, die Geschäftsführerin. «Er stirbt, ohne dass es jemand merkt, weil alle am Samstag in die Stadt fahren.» Also änderten sie das Konzept. Außerhalb der Öffnungszeiten kommt man jetzt mit einer Karte hinein. Hinter der Kasse stehen zwei Tische, an denen man Kaffee trinken kann, ohne gleich wieder gehen zu müssen. Und einmal pro Woche schneidet dort jemand Haare.\n\nEinem Bericht der Zeitung zufolge macht der Laden inzwischen einen kleinen Gewinn: 1 214 Euro im letzten Jahr. Hinsichtlich der Zukunft ist man trotzdem vorsichtig.\n\nWas sich wirklich verändert hat, steht in keiner Bilanz. Seit es den Laden wieder gibt, weiß man im Dorf, wer krank ist. Wer zwei Tage lang kein Brot holt, bekommt es gebracht.",
      "gloss": {
        "namens": "nombre",
        "gemalt": "pintada",
        "gefiel": "gustó",
        "außer": "salvo",
        "laden": "negocio",
        "sinkender": "en baja",
        "schloss": "cerró",
        "besitzer": "dueño",
        "schließung": "cierre",
        "geldautomaten": "cajero automático",
        "lage": "situación",
        "taten": "hicieron",
        "einwohner": "habitantes",
        "ungewöhnliches": "fuera de lo común",
        "beschwerdebriefs": "carta de queja",
        "gründeten": "fundaron",
        "anteil": "parte, acción",
        "anteile": "partes",
        "liter": "litro",
        "stammten": "venían",
        "schulkeller": "sótano de la escuela",
        "alters": "edad",
        "stirbt": "se muere",
        "geschäftsführerin": "gerenta",
        "konzept": "idea, modelo",
        "öffnungszeiten": "horario de atención",
        "hinein": "(hineinkommen: entrar)",
        "schneidet": "corta",
        "bilanz": "balance",
        "wirklich": "de verdad",
        "verändert": "cambiado",
        "zukunft": "futuro",
        "merkt": "se da cuenta",
        "änderten": "cambiaron",
        "inzwischen": "ya, a esta altura",
        "zusammen": "(kamen zusammen: se juntaron)",
        "gleich": "enseguida",
        "platz": "plaza",
        "holt": "viene a buscar",
        "lang": "durante",
        "grund": "motivo",
        "einmal": "una vez",
        "niemanden": "a nadie",
        "schlecht": "malo",
        "zweihundert": "doscientos",
        "laut": "según",
        "monaten": "meses",
        "dorf": "pueblo",
        "haare": "pelo",
        "kasse": "caja",
        "teuerste": "más caro",
        "gebracht": "traído"
      },
      "questions": [
        [
          "¿Qué hicieron los vecinos en vez de quejarse?",
          [
            "compraron acciones de un negocio propio",
            "pidieron un crédito al banco",
            "convencieron al dueño de volver"
          ],
          "compraron acciones de un negocio propio"
        ],
        [
          "¿Por qué cambiaron la idea del negocio?",
          [
            "porque la caja vieja se rompió",
            "porque al segundo día no iba casi nadie",
            "porque el diario los criticó"
          ],
          "porque al segundo día no iba casi nadie"
        ],
        [
          "¿Cuál es la ganancia que no figura en el balance?",
          [
            "que el pan sale más barato",
            "que volvió el cajero automático",
            "que se cuidan entre ellos"
          ],
          "que se cuidan entre ellos"
        ]
      ],
      "vf": [
        [
          "Jeder Anteil kostete zweihundert Euro.",
          "richtig"
        ],
        [
          "Am zweiten Tag kamen hundert Leute.",
          "falsch",
          "Am zweiten waren es neun."
        ],
        [
          "Der Laden verkauft auch Zeitungen.",
          "steht nicht im Text"
        ],
        [
          "Der Laden macht heute einen kleinen Gewinn.",
          "richtig"
        ],
        [
          "Die Handwerker haben eine hohe Rechnung geschickt.",
          "falsch",
          "Handwerker aus dem Dorf arbeiteten am Wochenende, ohne eine Rechnung zu schreiben."
        ]
      ],
      "hunt": {
        "label": "Tocá las preposiciones de causa, tiempo, medio o fuente, «a pesar de» y «en vez de»",
        "targets": [
          "aufgrund",
          "wegen",
          "infolge",
          "innerhalb",
          "angesichts",
          "statt",
          "laut",
          "mittels",
          "trotz",
          "außerhalb",
          "zufolge",
          "hinsichtlich"
        ]
      }
    },
    {
      "id": "w-42",
      "week": 42,
      "n": 81,
      "level": "B2",
      "emoji": "🪧",
      "title": "Eine Straße wechselt den Namen",
      "tema": "historia",
      "grammar": "los conectores para debatir: einerseits … andererseits, hingegen, während, wohingegen, allerdings, dennoch, zudem",
      "text": "Am 23. August 2025 wird in Berlin gefeiert: Mehrere Hundert Menschen stehen auf einem Platz und warten auf ein Straßenschild. Über dreihundert Jahre lang hieß die Straße Mohrenstraße. «Mohr» ist ein altes Wort für schwarze Menschen, und viele empfinden es heute als Beleidigung. Jetzt trägt die Straße den Namen eines Philosophen: Anton Wilhelm Amo.\n\nWer war das? Amo wurde um 1700 im heutigen Ghana geboren und kam als Kind an den Hof eines deutschen Herzogs, vermutlich nicht freiwillig. Er studierte in Halle, schrieb 1729 über die Rechte schwarzer Menschen in Europa und unterrichtete später an drei Universitäten. Der Text von 1729 ist allerdings verloren. 1747 kehrte Amo nach Afrika zurück.\n\nUm das Schild wurde jahrelang gestritten. Ein Name im Stadtplan, sagen die Befürworter, ist nicht neutral, er ist eine Ehrung. Um 1700 mussten junge Afrikaner in Berlin als Diener und Musiker am Hof arbeiten. An sie soll man erinnern, aber mit dem Namen eines Menschen und nicht mit seiner Hautfarbe.\n\nDie Gegner hingegen warnen davor, die Geschichte einfach aufzuräumen. Der Historiker Götz Aly ging vor Gericht; der alte Name, so sein Argument, sei nie böse gemeint gewesen. Das Gericht wies die Klage 2023 ab, aber aus rechtlichen Gründen: Über Straßennamen entscheidet der Bezirk, solange er nicht willkürlich handelt. Ob das Wort rassistisch ist, hatte das Gericht nicht zu entscheiden. Außerdem ärgerten sich Anwohner über den Weg zum neuen Namen: Man hatte sie informiert, aber nicht gefragt.\n\nEinerseits verschwindet mit dem alten Schild ein Stück Vergangenheit, über das man sprechen konnte. Andererseits macht ein neuer Name Fragen möglich, die vorher kaum jemand stellte. Den Philosophen Amo kannten lange nur Spezialisten, während heute jeder Taxifahrer seinen Namen eintippt. Dennoch wäre es naiv zu glauben, dass ein Schild allein genügt. Ein Name erklärt nichts, wohingegen eine gute Tafel daneben viel erklären kann.\n\nZudem gibt es ein Detail, das beiden Seiten gefallen dürfte. Das alte Schild blieb noch sechs Monate hängen, rot durchgestrichen, aber lesbar. Vielleicht war das die ehrlichste Lösung: Man sah, dass die Stadt ihre Meinung geändert hatte.",
      "gloss": {
        "straßenschild": "cartel de la calle",
        "mohrenstraße": "calle de los moros (los negros)",
        "mohr": "moro, negro (hoy ofensivo)",
        "empfinden": "sienten",
        "beleidigung": "insulto",
        "hof": "corte",
        "herzogs": "duque",
        "freiwillig": "por propia voluntad",
        "gestritten": "discutido",
        "ehrung": "homenaje",
        "diener": "sirvientes",
        "hautfarbe": "color de piel",
        "aufzuräumen": "ordenar, limpiar",
        "klage": "demanda",
        "gericht": "tribunal",
        "wies": "(wies … ab:) rechazó",
        "gemeint": "(böse gemeint:) dicho con mala intención",
        "rechtlichen": "legales",
        "rassistisch": "racista",
        "anwohner": "vecinos de la calle",
        "vergangenheit": "pasado",
        "eintippt": "teclea",
        "naiv": "ingenuo",
        "genügt": "alcanza",
        "tafel": "placa (con una explicación)",
        "durchgestrichen": "tachado",
        "philosophen": "filósofo",
        "historiker": "historiador",
        "spezialisten": "especialistas",
        "böse": "mal",
        "stück": "pedazo",
        "beiden": "ambos",
        "hieß": "se llamaba",
        "detail": "detalle",
        "unterrichtete": "dio clases",
        "jahrelang": "durante años",
        "daneben": "al lado",
        "willkürlich": "de manera arbitraria",
        "bezirk": "distrito (de la ciudad)",
        "handelt": "actúa"
      },
      "questions": [
        [
          "¿Qué argumento dan los que quieren cambiar el nombre?",
          [
            "que un nombre en el mapa es un homenaje",
            "que el nombre viejo confundía a los taxistas",
            "que Amo vivió varios años en esa calle"
          ],
          "que un nombre en el mapa es un homenaje"
        ],
        [
          "¿Por qué el tribunal rechazó la demanda?",
          [
            "porque la palabra vieja es racista",
            "porque los vecinos no fueron consultados",
            "porque el nombre lo decide el distrito"
          ],
          "porque el nombre lo decide el distrito"
        ],
        [
          "¿Por qué al autor le gusta el cartel tachado?",
          [
            "porque era más barato que poner una placa nueva",
            "porque mostraba que la ciudad cambió de opinión",
            "porque el nombre viejo ya no se podía leer"
          ],
          "porque mostraba que la ciudad cambió de opinión"
        ]
      ],
      "vf": [
        [
          "Der Text, den Amo 1729 schrieb, ist verloren.",
          "richtig"
        ],
        [
          "Die Anwohner durften über den neuen Namen abstimmen.",
          "falsch",
          "Man hatte sie informiert, aber nicht gefragt"
        ],
        [
          "Götz Aly wohnt noch heute in dieser Straße.",
          "steht nicht im Text"
        ],
        [
          "Amo blieb bis zum Ende seines Lebens in Deutschland.",
          "falsch",
          "1747 kehrte Amo nach Afrika zurück"
        ],
        [
          "Das Gericht entschied, dass das alte Wort rassistisch ist.",
          "falsch",
          "Ob das Wort rassistisch ist, hatte das Gericht nicht zu entscheiden"
        ]
      ],
      "hunt": {
        "label": "Tocá los conectores que contraponen, matizan o suman: hay nueve distintos (aber y und no cuentan)",
        "targets": [
          "allerdings",
          "hingegen",
          "außerdem",
          "einerseits",
          "andererseits",
          "während",
          "dennoch",
          "wohingegen",
          "zudem"
        ]
      }
    },
    {
      "id": "w-42b",
      "week": 42,
      "n": 82,
      "level": "B2",
      "emoji": "✉️",
      "title": "Leserbriefe: Vier Tage sind genug?",
      "tema": "vida",
      "grammar": "contrastar y opinar: während, hingegen, einerseits … andererseits, allerdings, meines Erachtens",
      "text": "Am Dienstag haben wir über eine Firma in Bremen berichtet, die nur noch von Montag bis Donnerstag arbeitet, bei gleichem Lohn. Selten haben wir so viele Briefe bekommen. Drei davon drucken wir hier ab.\n\nEndlich! Meines Erachtens ist diese Idee längst fällig. In meiner Abteilung wird freitags ab elf nur noch über das Wochenende geredet. Befürworter der Fünf-Tage-Woche tun gern so, als entstünde Leistung durch Sitzen. Das Gegenteil ist der Fall: Wer ausgeruht ist, macht weniger Fehler. Darüber hinaus hätte ich dann einen Tag für meine Mutter, die Hilfe braucht. Zudem würde an diesem Tag kein Auto von mir auf der Straße stehen, was allen nützt. (Carla M., Bremen)\n\nUnd wer pflegt Sie? Einerseits gönne ich jedem seinen freien Freitag. Andererseits arbeite ich in einem Krankenhaus. Während eine Werbeagentur ihre Kunden bis Montag warten lassen kann, können wir unsere Patienten nicht am Donnerstagabend nach Hause schicken. In manchen Berufen lässt sich die Arbeit verdichten, in anderen hingegen nicht: Eine Stunde am Bett bleibt eine Stunde. Ich bin deshalb nicht gegen die Idee. Ich frage mich allerdings, wer sie bezahlt. (Elsa H., Dresden)\n\nRechnen hilft. Frau H. hat recht, zieht jedoch den falschen Schluss. Gerade weil in der Pflege so viele kündigen, sollte man dort beginnen. Zwar braucht man zunächst mehr Personal, aber jede Kündigung, die man vermeidet, spart Geld. Mein Betrieb mit vierzig Leuten hat es versucht. Im ersten Halbjahr gab es zwar weniger Krankmeldungen, dafür aber mehr Streit um den Montagmorgen. Wir machen dennoch weiter, denn krank zur Arbeit kommt bei uns niemand mehr. (Paul B., Leipzig)\n\nAnmerkung der Redaktion: Auch bei uns wurde diskutiert. Die Hälfte der Kollegen war dafür, die andere Hälfte war am Freitag nicht zu erreichen.",
      "gloss": {
        "zunächst": "primero",
        "nützt": "conviene",
        "berichtet": "informado",
        "gleichem": "igual",
        "lohn": "sueldo",
        "selten": "pocas veces",
        "drucken": "(drucken ab: publicamos)",
        "längst": "hace rato",
        "fällig": "(ist fällig: ya tendría que haberse hecho)",
        "abteilung": "sector",
        "freitags": "los viernes",
        "geredet": "hablado",
        "entstünde": "surgiera",
        "gegenteil": "contrario",
        "ausgeruht": "descansado",
        "pflegt": "cuida",
        "gönne": "(jemandem etwas gönnen: alegrarse de que lo tenga)",
        "krankenhaus": "hospital",
        "werbeagentur": "agencia de publicidad",
        "patienten": "pacientes",
        "verdichten": "comprimir",
        "pflege": "cuidado de enfermos",
        "schluss": "conclusión",
        "personal": "personal",
        "halbjahr": "semestre",
        "krankmeldungen": "licencias por enfermedad",
        "streit": "peleas",
        "anmerkung": "nota",
        "redaktion": "redacción",
        "erreichen": "(zu erreichen: ubicable)",
        "kündigung": "renuncia",
        "kündigen": "renuncian",
        "versucht": "probado",
        "gerade": "justamente",
        "dafür": "a favor; a cambio",
        "endlich": "por fin",
        "m": "M.",
        "b": "B.",
        "h": "H.",
        "rechnen": "hacer cuentas",
        "freien": "libre",
        "ab": "a partir de (drucken ab: publicamos)",
        "donnerstagabend": "jueves a la noche",
        "montagmorgen": "lunes a la mañana",
        "leistung": "rendimiento",
        "bett": "cama",
        "davon": "de esas",
        "vierzig": "cuarenta",
        "zieht": "(einen Schluss ziehen: sacar una conclusión)",
        "hälfte": "mitad",
        "betrieb": "empresa"
      },
      "questions": [
        [
          "¿Qué objeta la carta de Dresden?",
          [
            "que la gente descansaría demasiado",
            "que hay trabajos que no se pueden acortar",
            "que los clientes se quejarían"
          ],
          "que hay trabajos que no se pueden acortar"
        ],
        [
          "¿En qué corrige Paul B. a la señora del hospital?",
          [
            "en que ahí no falta personal",
            "en que ahí nadie renuncia",
            "en que ahí convendría empezar"
          ],
          "en que ahí convendría empezar"
        ],
        [
          "¿Cuál es el chiste de la nota final?",
          [
            "que media redacción ya no trabaja los viernes",
            "que media redacción no leyó las cartas",
            "que media redacción renunció"
          ],
          "que media redacción ya no trabaja los viernes"
        ]
      ],
      "vf": [
        [
          "Carla M. ist für die Vier-Tage-Woche.",
          "richtig"
        ],
        [
          "Elsa H. arbeitet in einer Werbeagentur.",
          "falsch",
          "Andererseits arbeite ich in einem Krankenhaus."
        ],
        [
          "Paul B. hat vierzig Mitarbeiter.",
          "richtig"
        ],
        [
          "Die Firma in Bremen verkauft Möbel.",
          "steht nicht im Text"
        ],
        [
          "Im Betrieb von Paul B. gab es mehr Krankmeldungen.",
          "falsch",
          "gab es zwar weniger Krankmeldungen"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que contrastan o conceden",
        "targets": [
          "aber",
          "einerseits",
          "andererseits",
          "während",
          "hingegen",
          "allerdings",
          "jedoch",
          "zwar",
          "dennoch"
        ]
      }
    },
    {
      "id": "w-43",
      "week": 43,
      "n": 83,
      "level": "C1",
      "emoji": "✂️",
      "title": "Als hätte er es selbst geschrieben",
      "tema": "filosofía",
      "grammar": "als ob y als + Konjunktiv II, hätte + doble infinitivo, es sei denn y zu …, als dass",
      "text": "Zwischen 1932 und 1934 besuchte Hitler mehrmals ein Haus in Weimar. Dort empfing ihn eine alte Frau, als wäre er ein Freund der Familie: Elisabeth Förster-Nietzsche, die Schwester des Philosophen. Nietzsche selbst war seit 1900 tot, und seit seinem Zusammenbruch 1889 konnte er sich nicht mehr wehren.\n\nDie Schwester besaß sein Archiv, und sie hatte einen Plan. Aus seinen Notizen ließ sie ein Buch machen, «Der Wille zur Macht». Es erschien 1901 und fünf Jahre später noch einmal, viel dicker, und es wurde verkauft, als hätte Nietzsche sein Hauptwerk noch selbst beendet. Auch Briefe fälschte sie: Man sollte sehen, wie sehr der Bruder sie bewunderte.\n\nDabei hätte gerade sie wissen müssen, was ihr Bruder von Antisemiten hielt. Ihr Mann, Bernhard Förster, war ein bekannter Antisemit; mit ihm hatte sie in Paraguay eine «deutsche» Kolonie gegründet, Nueva Germania. Nietzsche kam 1885 nicht einmal zur Hochzeit. Ein Jahr später schlug er in «Jenseits von Gut und Böse» vor, «die antisemitischen Schreihälse des Landes zu verweisen».\n\nDamit scheint der Fall klar: ein freier Geist, eine böse Schwester, eine Fälschung. Diese Version ist beliebt, denn sie ist bequem. Sie klingt so, als ob Nietzsche ohne Elisabeth ein harmloser Autor wäre. So einfach ist es nicht, es sei denn, man liest nur die Hälfte. Das Lob der Sklaverei, der Spott über das Mitleid, die harten Worte über die Schwachen: Das alles steht in Büchern, die er selbst veröffentlicht hat. Darauf hat der italienische Philosoph Domenico Losurdo hingewiesen.\n\nWas hätte man also tun sollen? Die Nazis hätten ihn nicht so leicht benutzen können, wenn man genauer gelesen hätte, denn über den Nationalismus und jede «Herde» spottete er. Umgekehrt hätten seine Verteidiger die dunklen Seiten nicht verschweigen dürfen.\n\nHeute gibt es die Ausgabe der Italiener Colli und Montinari. Sie druckt die Notizen so, wie sie im Heft stehen, und nicht als Buch, das es nie gab. Ein Freispruch ist das nicht. Nietzsche ist zu widersprüchlich, als dass ihn ein politisches Lager für sich allein haben könnte. Vielleicht hilft eine einfache Regel: Misstrauisch sollte man werden, sobald ein Philosoph genau das sagt, was man hören möchte.",
      "gloss": {
        "empfing": "recibía",
        "zusammenbruch": "colapso",
        "wehren": "defenderse",
        "besaß": "poseía",
        "wille": "voluntad",
        "macht": "poder",
        "erschien": "se publicó",
        "hauptwerk": "obra principal",
        "fälschte": "falsificó",
        "bewunderte": "admiraba",
        "jenseits": "más allá",
        "böse": "mal (en el título); mala",
        "schreihälse": "gritones, vociferantes",
        "verweisen": "expulsar (des Landes: del país)",
        "beliebt": "popular",
        "harmloser": "inofensivo",
        "sklaverei": "esclavitud",
        "spott": "burla",
        "mitleid": "compasión",
        "herde": "rebaño",
        "verteidiger": "defensores",
        "verschweigen": "callar, ocultar",
        "freispruch": "absolución",
        "widersprüchlich": "contradictorio",
        "lager": "bando",
        "misstrauisch": "desconfiado",
        "antisemitischen": "antisemitas",
        "antisemiten": "antisemitas",
        "hielt": "(von … hielt:) pensaba de",
        "lob": "elogio",
        "ausgabe": "edición",
        "philosoph": "filósofo",
        "tot": "muerto",
        "notizen": "notas",
        "beendet": "terminado",
        "hingewiesen": "señalado (darauf hinweisen: hacer notar)",
        "heft": "cuaderno",
        "regel": "regla",
        "mehrmals": "varias veces",
        "schlug": "(schlug … vor:) propuso",
        "umgekehrt": "a la inversa",
        "philosophen": "filósofo",
        "archiv": "archivo",
        "nazis": "nazis",
        "nationalismus": "nacionalismo",
        "spottete": "se burlaba"
      },
      "questions": [
        [
          "¿Qué había fundado la hermana con su marido?",
          [
            "un diario de Weimar",
            "el archivo de Nietzsche",
            "una colonia en Paraguay"
          ],
          "una colonia en Paraguay"
        ],
        [
          "¿Qué quería lograr la hermana al falsificar cartas?",
          [
            "que se viera cuánto la admiraba él",
            "que nadie supiera que él estaba enfermo",
            "que el archivo valiera más plata"
          ],
          "que se viera cuánto la admiraba él"
        ],
        [
          "¿Qué hace distinta a la edición de Colli y Montinari?",
          [
            "imprime las notas como están, sin inventar un libro",
            "saca las partes oscuras para defender a Nietzsche",
            "ordena las notas para formar un libro nuevo"
          ],
          "imprime las notas como están, sin inventar un libro"
        ]
      ],
      "vf": [
        [
          "Nietzsche fehlte 1885 bei der Hochzeit seiner Schwester.",
          "richtig"
        ],
        [
          "Domenico Losurdo sagt, dass Nietzsche ohne seine Schwester ein harmloser Autor wäre.",
          "falsch",
          "Das alles steht in Büchern, die er selbst veröffentlicht hat. Darauf hat der italienische Philosoph Domenico Losurdo hingewiesen."
        ],
        [
          "Hitler hat in Weimar Nietzsches Notizen gelesen.",
          "steht nicht im Text"
        ],
        [
          "Nietzsches Schwester war mit einem Antisemiten verheiratet.",
          "richtig"
        ],
        [
          "Auch Nietzsche selbst hat hart über die Schwachen geschrieben.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá todos los verbos en Konjunktiv II de haben, sein y können (el «como si» y los reproches)",
        "targets": [
          "wäre",
          "hätte",
          "hätten",
          "könnte"
        ]
      }
    },
    {
      "id": "w-43b",
      "week": 43,
      "n": 84,
      "level": "C1",
      "emoji": "🌫️",
      "title": "Das hätte man mir sagen sollen",
      "tema": "vida",
      "grammar": "hätte … sollen / können, als ob, zu … als dass, es sei denn",
      "text": "Als ich vor sieben Jahren nach Deutschland kam, bekam ich viele Ratschläge. Nimm eine dicke Jacke mit. Sei pünktlich. Lern den Dativ. Alles richtig, alles nützlich, und ich bin bis heute für die Jacke dankbar. Aber das Wichtigste hätte man mir auch sagen sollen.\n\n«Wir müssen uns mal treffen» ist zum Beispiel kein Termin, sondern ein freundliches Auf Wiedersehen. Ich habe wochenlang gewartet, als ob gleich jemand anrufen würde. Umgekehrt hätte man mir sagen können, dass «Komm Samstag um vier» genau das bedeutet. Ich kam um fünf, mit Wein. Die Torte war aufgegessen, und man sah mich an, als wäre ich von einem Unfall gekommen.\n\nMan hätte mich warnen sollen, dass Schweigen hier nicht unbedingt ein Problem ist. In meinen ersten Monaten redete ich in jede Pause hinein, als müsste ich ein Feuer löschen. Ein Kollege sagte später, er habe sich gefragt, wann ich atme.\n\nUnd das Glas! Beim Anstoßen sieht man sich in die Augen. Ich hatte auf die Gläser geschaut, damit nichts passiert. Mein ganzer Tisch war beleidigt, zu höflich allerdings, als dass es jemand gesagt hätte. Ich erfuhr es drei Jahre danach, auf einer Hochzeit.\n\nAber auch ich hätte manches anders machen können. Ich hätte fragen sollen, statt zu raten. Ich hätte nicht so tun dürfen, als verstünde ich alles. Man sagt nie zu früh «Wie bitte?», es sei denn, man ist gerade beim Zahnarzt.\n\nInzwischen stehe ich selbst auf der anderen Seite. Letzte Woche ist in unserem Haus eine junge Frau aus Rosario eingezogen. Ich habe ihr eine Liste geschrieben, elf Punkte lang. Sie hat sie höflich gelesen. Dann hat sie gefragt, warum in jeder Dusche ein Abzieher hängt.\n\nDas hätte mir auch mal jemand erklären müssen.",
      "gloss": {
        "ratschläge": "consejos",
        "dicke": "gruesa",
        "wichtigste": "más importante",
        "wochenlang": "semanas enteras",
        "umgekehrt": "al revés",
        "bedeutet": "significa",
        "warnen": "avisar, advertir",
        "schweigen": "silencio",
        "unbedingt": "necesariamente",
        "redete": "hablaba",
        "hinein": "(in jede Pause hinein: en cada pausa)",
        "löschen": "apagar",
        "atme": "respiro",
        "anstoßen": "brindis",
        "gläser": "copas",
        "geschaut": "mirado",
        "beleidigt": "ofendido",
        "höflich": "amable, educado",
        "erfuhr": "me enteré",
        "manches": "algunas cosas",
        "raten": "adivinar",
        "eingezogen": "mudado",
        "punkte": "puntos",
        "augen": "ojos",
        "unfall": "accidente",
        "feuer": "fuego",
        "gleich": "en cualquier momento",
        "genau": "exactamente",
        "pause": "pausa",
        "hochzeit": "casamiento",
        "nie": "nunca",
        "gerade": "justo",
        "liste": "lista",
        "zahnarzt": "dentista",
        "später": "después",
        "danach": "después",
        "richtig": "cierto",
        "beispiel": "ejemplo",
        "mal": "alguna vez",
        "aufgegessen": "terminada",
        "inzwischen": "a esta altura",
        "nützlich": "útil",
        "dusche": "ducha",
        "abzieher": "secador de goma para los vidrios",
        "monaten": "meses",
        "ganzer": "toda",
        "nimm": "llevá",
        "passiert": "pase"
      },
      "questions": [
        [
          "¿Qué quería decir en realidad «Wir müssen uns mal treffen»?",
          [
            "nada concreto: no era una invitación",
            "que lo iban a llamar esa semana",
            "que se habían enojado con él"
          ],
          "nada concreto: no era una invitación"
        ],
        [
          "¿Por qué se ofendieron en el brindis?",
          [
            "porque rompió una copa",
            "porque no los miró a los ojos",
            "porque brindó con agua"
          ],
          "porque no los miró a los ojos"
        ],
        [
          "¿Qué muestra la pregunta de la chica?",
          [
            "que no leyó la lista",
            "que él nunca limpia el baño",
            "que siempre queda algo sin explicar"
          ],
          "que siempre queda algo sin explicar"
        ]
      ],
      "vf": [
        [
          "Der Erzähler kam mit Wein zur Einladung.",
          "richtig"
        ],
        [
          "Die Torte schmeckte sehr gut.",
          "steht nicht im Text"
        ],
        [
          "Der Erzähler hat früher in jede Pause hineingeredet.",
          "richtig"
        ],
        [
          "Er erfuhr sofort, warum der Tisch beleidigt war.",
          "falsch",
          "Ich erfuhr es drei Jahre danach, auf einer Hochzeit."
        ],
        [
          "Die junge Frau arbeitet in einem Büro.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que imaginan lo que no fue",
        "targets": [
          "hätte",
          "würde",
          "wäre",
          "müsste",
          "verstünde"
        ]
      }
    },
    {
      "id": "w-44",
      "week": 44,
      "n": 85,
      "level": "C1",
      "emoji": "🪲",
      "title": "Tomaten, Käfer und andere Wörter",
      "tema": "filosofía",
      "grammar": "los modismos: Bahnhof verstehen, Tomaten auf den Augen haben, um den heißen Brei herumreden…",
      "text": "Stellen Sie sich jemanden vor, der erst seit Kurzem Deutsch lernt. Er sitzt in Wien in der Straßenbahn und hört hinter sich: «Ich verstehe nur Bahnhof.» Er schaut aus dem Fenster und sucht die Züge. Jedes Wort dieses Satzes steht in seinem Wörterbuch, und trotzdem fehlt ihm das Wichtigste. Was genau fehlt ihm?\n\nÜber diese Frage hat Ludwig Wittgenstein, 1889 in Wien geboren, sein Leben lang nachgedacht. Als junger Mann glaubte er, ein Satz sei ein Bild der Wirklichkeit. Das war elegant. Später merkte er, dass er Tomaten auf den Augen gehabt hatte: Er hatte übersehen, was wir mit Wörtern alles tun. Wir befehlen, bitten, danken, grüßen, fluchen, erzählen Witze. In den «Philosophischen Untersuchungen», die 1953, zwei Jahre nach seinem Tod, erschienen, redet er nicht um den heißen Brei herum: In sehr vielen Fällen sei die Bedeutung eines Wortes «sein Gebrauch in der Sprache».\n\nBei den Redewendungen trifft das den Nagel auf den Kopf. Wer nur das Tier kennt, der versteht nicht, warum man jemandem gratuliert, der Schwein gehabt hat. Das Wort hat keinen geheimen Inhalt. Es hat eine Rolle in einem Spiel, das die anderen schon spielen. Wittgenstein nennt das ein Sprachspiel. Eine Sprache lernt man also weniger wie eine Liste und mehr wie Fußball: Man spielt mit.\n\nUnd wenn es um etwas geht, was nur ich fühle? Auch dafür hat er ein Bild. Angenommen, jeder hätte eine Schachtel, in die kein anderer schauen kann, und jeder würde den Inhalt «Käfer» nennen. Dann könnte in jeder Schachtel etwas anderes liegen; sie könnte sogar leer sein. Für das Gespräch wäre das gleichgültig. Mit dem Wort «Schmerz» ist es ähnlich. Es funktioniert nicht, weil wir in die anderen hineinsehen, sondern weil wir weinen, trösten, einen Arzt rufen.\n\nManchen Lesern kommt das spanisch vor: Ist mein Schmerz also nichts? Nein, antwortet Wittgenstein, er ist kein Etwas, aber auch nicht ein Nichts.\n\nWer Deutsch lernt, darf sich über diese Philosophie freuen. Eine Redewendung lernt man nicht, indem man sie auswendig lernt. Der Groschen fällt erst, wenn man sie zum ersten Mal im richtigen Moment benutzt und niemand sich wundert.",
      "gloss": {
        "käfer": "escarabajo",
        "wirklichkeit": "realidad",
        "übersehen": "pasado por alto",
        "befehlen": "damos órdenes",
        "fluchen": "insultamos, decimos malas palabras",
        "witze": "chistes",
        "untersuchungen": "investigaciones",
        "erschienen": "se publicaron",
        "gebrauch": "uso",
        "geheimen": "secreto",
        "inhalt": "contenido",
        "sprachspiel": "juego de lenguaje",
        "schachtel": "caja",
        "hineinsehen": "miramos adentro de",
        "trösten": "consolamos",
        "indem": "(indem man …:) por el solo hecho de",
        "wundert": "se extraña",
        "bedeutung": "significado",
        "angenommen": "supongamos que",
        "tod": "muerte",
        "satzes": "frase",
        "satz": "frase",
        "wörterbuch": "diccionario",
        "wichtigste": "más importante",
        "philosophischen": "filosóficas",
        "tier": "animal",
        "philosophie": "filosofía",
        "schaut": "mira",
        "nachgedacht": "reflexionado",
        "auswendig": "de memoria"
      },
      "questions": [
        [
          "¿Qué creía Wittgenstein de joven sobre las oraciones?",
          [
            "que eran una imagen de la realidad",
            "que eran jugadas dentro de un juego",
            "que escondían lo que uno siente adentro"
          ],
          "que eran una imagen de la realidad"
        ],
        [
          "¿Qué muestra la caja con el escarabajo?",
          [
            "que todos sentimos lo mismo, aunque no lo digamos",
            "que la palabra «dolor» no tiene ningún sentido",
            "que la palabra sirve aunque nadie vea la caja ajena"
          ],
          "que la palabra sirve aunque nadie vea la caja ajena"
        ],
        [
          "¿Cuándo se aprende de verdad un modismo, según el texto?",
          [
            "cuando lo repetís tantas veces que lo sabés de memoria",
            "cuando encontrás la traducción en el diccionario",
            "cuando lo usás en el momento justo y nadie se extraña"
          ],
          "cuando lo usás en el momento justo y nadie se extraña"
        ]
      ],
      "vf": [
        [
          "Die «Philosophischen Untersuchungen» erschienen erst nach Wittgensteins Tod.",
          "richtig"
        ],
        [
          "Der ältere Wittgenstein glaubte noch immer, dass jeder Satz ein Bild der Wirklichkeit ist.",
          "falsch",
          "Später merkte er, dass er Tomaten auf den Augen gehabt hatte"
        ],
        [
          "Wer «Käfer» sagt, hat in die Schachteln der anderen geschaut.",
          "falsch",
          "jeder hätte eine Schachtel, in die kein anderer schauen kann"
        ],
        [
          "Wittgenstein hat in Wien selbst Fußball gespielt.",
          "steht nicht im Text"
        ],
        [
          "Für Wittgenstein lernt man eine Sprache wie ein Spiel.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los sustantivos que forman parte de un modismo (como Bahnhof en «Ich verstehe nur Bahnhof»)",
        "targets": [
          "bahnhof",
          "tomaten",
          "augen",
          "brei",
          "nagel",
          "kopf",
          "schwein",
          "groschen"
        ]
      }
    },
    {
      "id": "w-44b",
      "week": 44,
      "n": 86,
      "level": "C1",
      "emoji": "🐻",
      "title": "Wörtlich übersetzt",
      "tema": "vida",
      "grammar": "los modismos dentro de una historia: nur Bahnhof verstehen, die Daumen drücken, ins Fettnäpfchen treten",
      "text": "Mein Vater spricht kein Deutsch, aber er liebt Wörterbücher. Als er mich zum ersten Mal in Köln besuchte, hatte er eins dabei, so dick wie ein Ziegelstein, und den festen Plan, alles allein zu verstehen.\n\nAm ersten Abend waren wir bei Freunden eingeladen. Ich hatte ihm vorher gesagt, dass am nächsten Tag meine Prüfung war. Lena sagte zu mir: «Ich drücke dir die Daumen!» Mein Vater blätterte. Dann sah er auf meine Hände, ganz besorgt.\n\nJonas erzählte von seinem Chef. «Der geht mir auf den Keks», sagte er, «aber ehrlich gesagt ist mir das inzwischen wurst.» Mein Vater blätterte schneller. «Gibt es noch etwas zu essen?», flüsterte er auf Spanisch.\n\nSpäter ging es um die Wohnung, die Jonas fast gekauft hätte, ohne sie zu sehen. «Man kauft doch nicht die Katze im Sack!», rief Lena. Da legte mein Vater das Wörterbuch weg. Er schaute mich an, als wäre ich unter Verrückte geraten.\n\nIch erklärte ihm alles auf dem Heimweg. Er lachte, bis er stehen bleiben musste. Dann wurde er ernst. «Und wie übersetze ich euch ‹tener la sartén por el mango›?», fragte er. «Die Pfanne am Griff haben?»\n\n«Das würde niemand verstehen.»\n\n«Siehst du», sagte er zufrieden. «Dann stehen sie auch mal auf dem Schlauch.»\n\nAm letzten Abend wollte er sich bei allen bedanken. Er hatte einen Satz vorbereitet, allein, mit dem Ziegelstein. Er stand auf, hob das Glas und sagte langsam und fast ohne Akzent: «Ihr habt alle nicht alle Tassen im Schrank.»\n\nEs wurde sehr still. Dann lachte der ganze Tisch, bis die Gläser wackelten. Er war voll ins Fettnäpfchen getreten, und er war glücklich.\n\nBis heute glaubt er, es heiße, dass man bei ihnen immer willkommen ist. Ich habe es nie über mich gebracht, den Fehler zu korrigieren. Irgendwie stimmt es ja auch.",
      "gloss": {
        "wörterbücher": "diccionarios",
        "wörterbuch": "diccionario",
        "dabei": "(hatte dabei: traía)",
        "dick": "gordo",
        "ziegelstein": "ladrillo",
        "festen": "firme",
        "blätterte": "pasaba las hojas",
        "besorgt": "preocupado",
        "flüsterte": "susurró",
        "spanisch": "castellano",
        "rief": "exclamó",
        "weg": "(legte weg: guardó)",
        "geraten": "ido a parar",
        "verrückte": "locos",
        "heimweg": "camino a casa",
        "ernst": "serio",
        "pfanne": "sartén",
        "griff": "mango",
        "vorbereitet": "preparado",
        "satz": "frase",
        "hob": "levantó",
        "akzent": "acento",
        "tassen": "(nicht alle Tassen im Schrank haben: estar loco)",
        "schrank": "(nicht alle Tassen im Schrank haben: estar loco)",
        "still": "silencio",
        "wackelten": "temblaban",
        "glücklich": "feliz",
        "willkommen": "bienvenido",
        "gebracht": "(nicht über sich bringen: no animarse a)",
        "korrigieren": "corregir",
        "stimmt": "es cierto",
        "tener": "tener",
        "la": "la",
        "sartén": "sartén",
        "por": "por",
        "el": "el",
        "mango": "mango",
        "eins": "uno",
        "vorher": "antes",
        "bedanken": "dar las gracias",
        "fast": "casi",
        "inzwischen": "a esta altura",
        "sack": "bolsa",
        "prüfung": "examen",
        "schaute": "miró",
        "gläser": "copas",
        "voll": "de lleno",
        "erklärte": "expliqué",
        "lachte": "se rió",
        "irgendwie": "de alguna manera",
        "nie": "nunca",
        "ganze": "toda",
        "wurst": "(das ist mir wurst: me da igual)",
        "ehrlich": "(ehrlich gesagt: la verdad)"
      },
      "questions": [
        [
          "¿Por qué el padre le mira las manos a su hijo?",
          [
            "porque entiende lo de los pulgares al pie de la letra",
            "porque vio que estaba lastimado",
            "porque quería ver si temblaba"
          ],
          "porque entiende lo de los pulgares al pie de la letra"
        ],
        [
          "¿Qué les dijo en realidad en el brindis?",
          [
            "que siempre eran bienvenidos",
            "que estaban todos locos",
            "que les faltaban tazas"
          ],
          "que estaban todos locos"
        ],
        [
          "¿Por qué el hijo no lo corrige?",
          [
            "porque tampoco conoce la frase",
            "porque el padre se ofendería",
            "porque en el fondo le parece verdad"
          ],
          "porque en el fondo le parece verdad"
        ]
      ],
      "vf": [
        [
          "Der Vater benutzt ein dickes Wörterbuch.",
          "richtig"
        ],
        [
          "Jonas hat eine Wohnung gekauft, ohne sie zu sehen.",
          "falsch",
          "die Jonas fast gekauft hätte, ohne sie zu sehen"
        ],
        [
          "Der Vater weiß heute, was sein Satz bedeutet.",
          "falsch",
          "Bis heute glaubt er, es heiße, dass man bei ihnen immer willkommen ist."
        ],
        [
          "Der Vater war drei Wochen in Köln.",
          "steht nicht im Text"
        ],
        [
          "Der ganze Tisch lachte.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá la palabra con imagen de cada modismo",
        "targets": [
          "daumen",
          "keks",
          "wurst",
          "katze",
          "schlauch",
          "tassen",
          "fettnäpfchen"
        ]
      }
    },
    {
      "id": "w-45",
      "week": 45,
      "n": 87,
      "level": "C1",
      "emoji": "🗂️",
      "title": "Betreff: Einsicht in meine Akte",
      "tema": "política",
      "grammar": "el registro formal: la carta, los verbos de oficina (beantragen, erhalten, mitteilen) y zu + infinitivo perfecto",
      "text": "«Sehr geehrte Damen und Herren, hiermit beantrage ich Einsicht in meine Akte.» So oder ähnlich dürften 1990 viele Briefe in der Schweiz begonnen haben. Mehr als 300 000 Anfragen erhielten die Behörden damals. Die Bürger wollten wissen, ob es über sie eine «Fiche» gab, eine Karteikarte der politischen Polizei.\n\nIm November 1989 hatte ein Bericht des Parlaments das Land erschüttert: Die Bundespolizei hatte etwa 900 000 solche Karten angelegt. In Berlin fiel die Mauer, und in Bern erfuhr man, dass auch die neutrale Schweiz ihre Bürger beobachtet hatte. Ein Name konnte aufgrund einer Rede, einer Reise oder einer Demonstration auf eine solche Karte kommen.\n\nAuch der Schriftsteller Max Frisch bekam Post. Am 1. August 1990, ausgerechnet am Nationalfeiertag, erhielt er die Kopie seiner Fiche: dreizehn Seiten über vierzig Jahre seines Lebens. Die Polizei war überzeugt, den Staat geschützt zu haben. Frisch reagierte wie ein strenger Lehrer. Er las die Einträge, korrigierte Fehler und ergänzte, was fehlte. Seinen Text nannte er «Ignoranz als Staatsschutz?». Er starb 1991, ohne ihn veröffentlicht zu haben; als Buch erschien er erst 2015.\n\nDer Titel ist klug, denn er fragt nicht, ob der Staat zu viel wusste. Er fragt, ob der Staat überhaupt etwas verstanden hatte. Eine Karteikarte kann mitteilen, wann jemand wohin gefahren ist. Den Grund kann sie nicht mitteilen.\n\nUnd die Neutralität? Neutral zu sein heißt, im Streit der anderen nicht Partei zu ergreifen. Die Polizei aber hatte vor allem Linke beobachtet. Nach außen neutral, nach innen parteiisch, sagten deshalb die Kritiker. Andere erinnerten an den Kalten Krieg: Jeder Staat müsse sich schützen, und eine Diktatur sei die Schweiz nie gewesen. Gestritten wurde darüber offen. Im März 1990 protestierten in Bern rund 30 000 Menschen gegen den «Schnüffelstaat», und niemand konnte ihnen verbieten, Anträge einzureichen.\n\nVielleicht liegt hier der Unterschied. Eine Demokratie erkennt man nicht daran, dass ihre Behörden keine Fehler machen. Man erkennt sie daran, dass man ihnen schreiben kann: «Ich bitte Sie, mir umgehend eine Kopie zuzusenden», und dass jemand antworten muss. Mit freundlichen Grüßen.",
      "gloss": {
        "einsicht": "acceso, consulta",
        "akte": "expediente",
        "karteikarte": "ficha",
        "fiche": "ficha (palabra suiza)",
        "erschüttert": "conmocionado",
        "angelegt": "abierto, hecho (fichas)",
        "erfuhr": "se enteró",
        "mauer": "muro",
        "nationalfeiertag": "fiesta nacional",
        "einträge": "anotaciones",
        "ergänzte": "completó, agregó",
        "ignoranz": "ignorancia",
        "staatsschutz": "protección del Estado",
        "partei": "(Partei ergreifen:) tomar partido",
        "ergreifen": "tomar",
        "linke": "gente de izquierda",
        "schnüffelstaat": "Estado que husmea, Estado espía",
        "erschien": "salió, se publicó",
        "strenger": "severo",
        "erhielten": "recibieron (de erhalten)",
        "erhielt": "recibió (de erhalten)",
        "parlaments": "parlamento",
        "demonstration": "manifestación",
        "ausgerechnet": "justamente",
        "staat": "Estado",
        "nannte": "llamó",
        "diktatur": "dictadura",
        "unterschied": "diferencia",
        "demokratie": "democracia",
        "erkennt": "reconoce",
        "zuzusenden": "enviar(me)",
        "überhaupt": "en realidad, siquiera",
        "außen": "(nach außen:) hacia afuera",
        "innen": "(nach innen:) puertas adentro",
        "parteiisch": "parcial, que toma partido",
        "kalten": "(Kalter Krieg:) Guerra Fría",
        "gestritten": "discutido",
        "bundespolizei": "policía federal",
        "titel": "título"
      },
      "questions": [
        [
          "¿Qué querían saber los que escribían a las autoridades?",
          [
            "si la policía vigilaba a otros partidos",
            "si la policía tenía una ficha sobre ellos",
            "si había espías alemanes en el gobierno suizo"
          ],
          "si la policía tenía una ficha sobre ellos"
        ],
        [
          "¿Por qué podía terminar alguien en una ficha?",
          [
            "por un discurso, un viaje o una marcha",
            "por pedirle una copia a la policía",
            "por escribirle una carta al Parlamento"
          ],
          "por un discurso, un viaje o una marcha"
        ],
        [
          "Según el final, ¿en qué se reconoce una democracia?",
          [
            "en que las autoridades no se equivocan",
            "en que las autoridades no vigilan a nadie",
            "en que las autoridades tienen que contestar"
          ],
          "en que las autoridades tienen que contestar"
        ]
      ],
      "vf": [
        [
          "Frischs Text über seine Fiche erschien erst nach seinem Tod als Buch.",
          "richtig"
        ],
        [
          "Die Polizei beobachtete alle politischen Gruppen gleich stark.",
          "falsch",
          "Die Polizei aber hatte vor allem Linke beobachtet"
        ],
        [
          "Max Frisch nahm im März 1990 an der Demonstration in Bern teil.",
          "steht nicht im Text"
        ],
        [
          "Auf Frischs Fiche stand auch sein Beruf.",
          "steht nicht im Text"
        ],
        [
          "Frisch schickte seinen Text an die Polizei.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos formales de cartas y oficinas (pedir, recibir, comunicar, presentar, enviar), en la forma en que aparecen",
        "targets": [
          "beantrage",
          "erhielten",
          "erhielt",
          "mitteilen",
          "einzureichen",
          "zuzusenden"
        ]
      }
    },
    {
      "id": "w-45b",
      "week": 45,
      "n": 88,
      "level": "C1",
      "emoji": "🐓",
      "title": "Betreff: Ihr Hahn",
      "tema": "vida",
      "grammar": "la carta formal: Sehr geehrte…, hiermit, bezugnehmend, ich bitte Sie … zu, sollten Sie …",
      "text": "Betreff: Ihr Hahn\n\nSehr geehrter Herr Krause,\n\nhiermit wende ich mich an Sie, weil Ihr Hahn seit dem 2. April täglich um 4:40 Uhr kräht. Ich bitte Sie, geeignete Maßnahmen zu ergreifen und mir bis zum 30. April mitzuteilen, wie Sie das Problem zu lösen gedenken.\n\nMit freundlichen Grüßen Dr. Weber, Gartenstraße 8\n\nBetreff: Ihr Schreiben vom 21. April\n\nSehr geehrter Herr Dr. Weber,\n\nIhr Schreiben habe ich erhalten. Der Hahn heißt Oskar. Er wohnt länger in der Gartenstraße als Sie. Bezüglich der Uhrzeit muss ich Ihnen leider mitteilen, dass er keine Uhr besitzt.\n\nHochachtungsvoll H. Krause\n\nBetreff: Zweite Aufforderung\n\nSehr geehrter Herr Krause,\n\nich bedauere, noch keine Lösung erhalten zu haben. Sollte sich bis zum 15. Mai nichts ändern, sehe ich mich gezwungen, die zuständige Behörde zu informieren. Als Anlage füge ich eine Liste der Uhrzeiten bei.\n\nMit freundlichen Grüßen Dr. Weber\n\nBetreff: Ihre Liste\n\nSehr geehrter Herr Dr. Weber,\n\nvielen Dank für die Liste. Meine Frau und ich haben sie mit Interesse gelesen. Am 3. Mai hat Oskar demnach gar nicht gekräht. Wir haben daraufhin nachgesehen: Er war krank. Ohne Ihr Schreiben hätten wir es nicht bemerkt. Als Dank erlaube ich mir, zehn Eier beizufügen.\n\nMit freundlichen Grüßen Horst Krause\n\nBetreff: Eier\n\nLieber Herr Krause,\n\ndie Eier waren ausgezeichnet. Wie geht es Oskar? Heute Morgen war es so still, dass ich verschlafen habe. Ich wäre Ihnen dankbar, wenn Sie mich kurz informieren könnten.\n\nViele Grüße Martin Weber\n\nBetreff: AW: Eier\n\nLieber Martin,\n\nOskar kräht wieder, wie du sicher gehört hast. Kommt doch am Sonntag zum Frühstück, deine Frau und du! Um neun. Oder um 4:40 Uhr, falls ihr sowieso wach seid.\n\nHorst\n\nPS: Den Brief an die Behörde kannst du wegwerfen. Mein Sohn arbeitet dort. Er hat ihn uns vorgelesen.",
      "gloss": {
        "hahn": "gallo",
        "kräht": "canta (el gallo)",
        "gekräht": "cantado (el gallo)",
        "geeignete": "adecuadas",
        "ergreifen": "(Maßnahmen ergreifen: tomar medidas)",
        "gedenken": "(zu lösen gedenken: piensa resolver)",
        "uhrzeit": "hora",
        "uhrzeiten": "horarios",
        "besitzt": "posee",
        "hochachtungsvoll": "con la mayor consideración (muy formal)",
        "aufforderung": "intimación",
        "gezwungen": "obligado",
        "bei": "(füge bei: adjunto)",
        "füge": "(füge bei: adjunto)",
        "beizufügen": "adjuntar",
        "oskar": "Oskar",
        "horst": "Horst",
        "martin": "Martin",
        "dr": "Dr.",
        "gartenstraße": "calle Gartenstraße",
        "h": "H.",
        "ps": "posdata",
        "aw": "(AW: respuesta, «Re:»)",
        "daraufhin": "a raíz de eso",
        "nachgesehen": "ido a ver",
        "bemerkt": "notado",
        "still": "silencioso",
        "verschlafen": "quedado dormido",
        "wach": "despiertos",
        "wegwerfen": "tirar",
        "vorgelesen": "leído en voz alta",
        "ausgezeichnet": "excelentes",
        "zweite": "segunda",
        "falls": "si",
        "demnach": "según eso",
        "gar": "(gar nicht: para nada)",
        "erlaube": "(erlaube ich mir: me permito)",
        "sowieso": "de todos modos",
        "ändern": "cambiar",
        "liste": "lista",
        "interesse": "interés",
        "april": "abril",
        "sicher": "seguramente",
        "vielen": "(vielen Dank: muchas gracias)",
        "eier": "huevos",
        "problem": "problema",
        "gehört": "oído"
      },
      "questions": [
        [
          "¿Qué le contesta Krause sobre el horario?",
          [
            "que el gallo ya no canta",
            "que él también se despierta a esa hora",
            "que el gallo no tiene reloj"
          ],
          "que el gallo no tiene reloj"
        ],
        [
          "¿Para qué terminó sirviendo la lista?",
          [
            "para descubrir que el gallo estaba enfermo",
            "para hacer la denuncia en la oficina",
            "para echar al vecino de la calle"
          ],
          "para descubrir que el gallo estaba enfermo"
        ],
        [
          "¿Qué revela la posdata?",
          [
            "que el hijo de Krause crió al gallo",
            "que la carta a la oficina ya se había mandado",
            "que Weber nunca pensó en quejarse"
          ],
          "que la carta a la oficina ya se había mandado"
        ]
      ],
      "vf": [
        [
          "Oskar wohnt schon länger in der Straße als Herr Weber.",
          "richtig"
        ],
        [
          "Am 3. Mai hat Oskar zweimal gekräht.",
          "falsch",
          "Am 3. Mai hat Oskar demnach gar nicht gekräht."
        ],
        [
          "Herr Krause schickt Herrn Weber Eier.",
          "richtig"
        ],
        [
          "Herr Weber hat eine Katze.",
          "steht nicht im Text"
        ],
        [
          "Die Behörde hat den Hahn verboten.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que solo van en una carta formal",
        "targets": [
          "geehrter",
          "hiermit",
          "mitzuteilen",
          "mitteilen",
          "gedenken",
          "bezüglich",
          "hochachtungsvoll",
          "bedauere",
          "beizufügen",
          "anlage"
        ]
      }
    },
    {
      "id": "w-46",
      "week": 46,
      "n": 89,
      "level": "C1",
      "emoji": "☕",
      "title": "Wer hört hier eigentlich zu?",
      "tema": "política",
      "grammar": "las partículas modales: ja, doch, mal, eben, halt, denn, eigentlich, wohl, ruhig",
      "text": "Samstagabend, das Handy liegt auf dem Tisch. Unter einem Artikel über Radwege stehen zweitausend Kommentare, und nach zehn Minuten fragt man sich: Was ist hier eigentlich los? Und wer hört denn hier noch zu?\n\nMit solchen Fragen hat sich Jürgen Habermas ein Leben lang beschäftigt; im März 2026 ist er mit 96 Jahren gestorben. 1962 erschien sein Buch «Strukturwandel der Öffentlichkeit». Das klingt ja furchtbar abstrakt, gemeint ist aber etwas Einfaches. In den Londoner Kaffeehäusern des 18. Jahrhunderts saßen Leute zusammen, lasen Zeitung und stritten über Politik. Dort zählte das bessere Argument und nicht der Titel, jedenfalls in der Theorie. Was wichtig war, bestimmte nicht mehr allein der Hof, sondern auch das Publikum.\n\nMoment mal, wer durfte denn da überhaupt hinein? Frauen saßen dort kaum, Arbeiter auch nicht. Die amerikanische Philosophin Nancy Fraser hat das 1990 deutlich gesagt: Der Ausschluss sei kein Unfall gewesen, er habe zu dieser Öffentlichkeit gehört. Habermas hat Schwächen seines Modells später zugegeben. Wegwerfen muss man es ja trotzdem nicht. Auch ein Ideal, das nie erfüllt wurde, kann man doch benutzen, um die Wirklichkeit zu kritisieren.\n\nMit 93 Jahren kam er auf das Thema zurück. Sein kleines Buch von 2022 handelt von den digitalen Plattformen. Sie haben uns alle zu möglichen Autoren gemacht, und das ist erst einmal eine gute Nachricht. Nur: Eine Zeitung prüft, kürzt und haftet für ihre Texte. Eine Plattform macht das eben meistens nicht. So entstehen Räume, in denen man sich gegenseitig recht gibt und die anderen gar nicht mehr hört.\n\nStimmt das? Die Forschung ist vorsichtiger, die Blasen sind wohl weniger dicht, als er glaubte. Und die Leute im Kaffeehaus waren sicher auch nicht immer höflich. So sind Menschen halt.\n\nSeine Frage bleibt trotzdem die richtige. Alle können reden, aber eine Demokratie braucht auch Leute, die zuhören. Bevor Sie also den nächsten Kommentar schreiben: Lesen Sie doch mal einen, der Ihnen nicht gefällt, bis zum letzten Satz. Zustimmen müssen Sie ja nicht. Und dann antworten Sie ruhig. Dafür ist die Öffentlichkeit ja da.",
      "gloss": {
        "radwege": "bicisendas",
        "strukturwandel": "cambio estructural",
        "furchtbar": "terriblemente",
        "stritten": "discutían",
        "zählte": "contaba, valía",
        "hof": "corte (del rey)",
        "ausschluss": "exclusión",
        "schwächen": "puntos débiles",
        "erfüllt": "cumplido",
        "wirklichkeit": "realidad",
        "kürzt": "acorta",
        "entstehen": "surgen",
        "gegenseitig": "mutuamente",
        "blasen": "burbujas",
        "dicht": "cerradas, herméticas",
        "lasen": "leían",
        "gemeint": "(gemeint ist:) se refiere a",
        "abstrakt": "abstracto",
        "bestimmte": "decidía",
        "erschien": "salió, se publicó",
        "kaffeehäusern": "cafés",
        "zugegeben": "admitido",
        "beschäftigt": "ocupado (de un tema)",
        "plattformen": "plataformas",
        "plattform": "plataforma",
        "titel": "título",
        "publikum": "público",
        "philosophin": "filósofa",
        "digitalen": "digitales",
        "demokratie": "democracia",
        "satz": "frase",
        "jahrhunderts": "siglo",
        "überhaupt": "en definitiva, siquiera",
        "wegwerfen": "tirar",
        "jedenfalls": "al menos",
        "handelt": "trata"
      },
      "questions": [
        [
          "¿Qué era nuevo en los cafés de Londres?",
          [
            "que valía el título, no la plata",
            "que valía el argumento, no el título",
            "que la corte iba a discutir con el público"
          ],
          "que valía el argumento, no el título"
        ],
        [
          "¿Qué objeta Nancy Fraser?",
          [
            "que excluir era parte de esa esfera pública",
            "que en los cafés no se hablaba de política",
            "que Habermas nunca admitió sus errores"
          ],
          "que excluir era parte de esa esfera pública"
        ],
        [
          "¿Qué pasa en las redes, según Habermas?",
          [
            "cada empresa corrige lo que la gente escribe",
            "cada vez menos gente se anima a escribir",
            "cada grupo se da la razón y no oye al resto"
          ],
          "cada grupo se da la razón y no oye al resto"
        ]
      ],
      "vf": [
        [
          "Habermas hat später Schwächen seines Modells zugegeben.",
          "richtig"
        ],
        [
          "In den Londoner Kaffeehäusern saßen genauso viele Frauen wie Männer.",
          "falsch",
          "Frauen saßen dort kaum"
        ],
        [
          "Habermas hatte selbst kein Konto bei den großen Plattformen.",
          "steht nicht im Text"
        ],
        [
          "Habermas sieht in den Plattformen nur Nachteile.",
          "falsch",
          "Sie haben uns alle zu möglichen Autoren gemacht, und das ist erst einmal eine gute Nachricht"
        ],
        [
          "Eine Zeitung ist für ihre Texte verantwortlich.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las partículas modales, las palabritas que dan el tono: hay nueve distintas (überhaupt no cuenta)",
        "targets": [
          "eigentlich",
          "denn",
          "ja",
          "mal",
          "doch",
          "eben",
          "wohl",
          "halt",
          "ruhig"
        ]
      }
    },
    {
      "id": "w-46b",
      "week": 46,
      "n": 90,
      "level": "C1",
      "emoji": "☎️",
      "title": "Ich ruf ja nur kurz an",
      "tema": "vida",
      "grammar": "las partículas (ja, doch, mal, halt, eben, wohl, denn, eigentlich) en una charla de verdad",
      "text": "«Hallo, Mama. Ich bin's.»\n\n«Clara! Ist denn was passiert?»\n\n«Nein, wieso denn? Ich ruf ja nur kurz an.»\n\n«Du rufst doch sonst immer sonntags an. Heute ist Dienstag.»\n\n«Man kann ja wohl auch mal am Dienstag anrufen.»\n\n«Natürlich, Kind. Ich freu mich doch. Was machst du denn gerade?»\n\n«Nichts. Ich sitze halt so da. Regnet es bei euch eigentlich auch?»\n\n«Schon den ganzen Tag. Dein Vater ist trotzdem im Garten. Er spricht mit den Tomaten, glaube ich. Du kennst ihn ja.»\n\n«Mhm.»\n\n«Clara?»\n\n«Ja?»\n\n«Du bist aber still heute.»\n\n«Ich bin eben müde. Im Büro ist es zurzeit halt ein bisschen viel. Ist ja auch egal.»\n\n«Egal ist das nicht. Hast du denn heute überhaupt schon was gegessen?»\n\n«Mama! Ich bin vierunddreißig!»\n\n«Das ist doch keine Antwort.»\n\n«… Brot.»\n\n«Brot ist ja wohl kein Abendessen. Mach dir doch mal eine Suppe. Im Schrank steht bestimmt noch die mit den Linsen, die ich dir mitgegeben habe.»\n\n«Die hab ich wohl vergessen.»\n\n«Siehst du. Und jetzt sag schon: Wie heißt er?»\n\n«Wer denn? Es gibt keinen Er! Es ist bloß … Ach, ich weiß auch nicht. Manchmal ist die Wohnung halt so leise.»\n\n«Das kenne ich. Als du ausgezogen bist, hat Papa eine Woche lang für drei gedeckt. Aus Versehen, hat er gesagt.»\n\n«Das hast du mir ja nie erzählt!»\n\n«Du hast eben nie gefragt. Weißt du was? Wir kommen am Samstag einfach mal vorbei.»\n\n«Ihr müsst doch nicht extra …»\n\n«Müssen nicht. Dein Vater muss sowieso ein Regal anschauen, irgendwo bei euch in der Nähe.»\n\n«Was denn für ein Regal?»\n\n«Das sucht er noch. Iss jetzt deine Suppe, Kind.»\n\n«Mach ich. Du, Mama?»\n\n«Ja?»\n\n«Schön, dass du drangegangen bist.»\n\n«Ich geh doch immer dran.»",
      "gloss": {
        "irgendwo": "en algún lado",
        "tomaten": "tomates",
        "wieso": "por qué",
        "sonst": "normalmente",
        "sonntags": "los domingos",
        "natürlich": "claro",
        "gerade": "ahora",
        "mhm": "ajá",
        "zurzeit": "por estos días",
        "überhaupt": "(überhaupt schon: siquiera)",
        "linsen": "lentejas",
        "mitgegeben": "dado para que te llevaras",
        "bestimmt": "seguro",
        "ausgezogen": "ido de casa",
        "gedeckt": "puesto la mesa",
        "versehen": "(aus Versehen: sin querer)",
        "einfach": "simplemente",
        "extra": "a propósito",
        "anschauen": "mirar",
        "nähe": "(in der Nähe: cerca)",
        "drangegangen": "atendido",
        "dran": "(drangehen: atender)",
        "vierunddreißig": "treinta y cuatro",
        "abendessen": "cena",
        "ach": "ay",
        "still": "callada",
        "egal": "(ist egal: no importa)",
        "leise": "silenciosa",
        "manchmal": "a veces",
        "ganzen": "todo",
        "nie": "nunca",
        "mama": "mamá",
        "papa": "papá",
        "vorbei": "(kommen vorbei: pasamos)",
        "s": "(ich bin's: soy yo)",
        "bin's": "(ich bin's: soy yo)",
        "passiert": "pasado",
        "ruf": "(ruf an: llamo)",
        "freu": "(freu mich: me alegro)",
        "lang": "durante",
        "bisschen": "(ein bisschen: un poco)",
        "iss": "comé",
        "geh": "(geh dran: atiendo)",
        "suppe": "sopa",
        "schrank": "alacena",
        "müde": "cansada",
        "garten": "jardín"
      },
      "questions": [
        [
          "¿Qué le pasa a Clara, aunque no lo diga?",
          [
            "está enferma",
            "se siente sola",
            "se peleó con el novio"
          ],
          "se siente sola"
        ],
        [
          "¿Qué cuenta la madre sobre el padre?",
          [
            "que se olvidó de su cumpleaños",
            "que no quiere ir a visitarla",
            "que también extrañó cuando ella se fue"
          ],
          "que también extrañó cuando ella se fue"
        ],
        [
          "¿Qué pasa con el estante?",
          [
            "es una excusa para ir a verla",
            "se lo van a regalar a Clara",
            "ya lo compraron y no entra"
          ],
          "es una excusa para ir a verla"
        ]
      ],
      "vf": [
        [
          "Clara ruft normalerweise am Sonntag an.",
          "richtig"
        ],
        [
          "Clara hat heute eine Suppe gekocht.",
          "falsch",
          "Die hab ich wohl vergessen."
        ],
        [
          "Clara hat zwei Schwestern.",
          "steht nicht im Text"
        ],
        [
          "Die Eltern wollen am Samstag kommen.",
          "richtig"
        ],
        [
          "Der Vater ist krank.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá estas partículas: denn, doch, wohl, mal, halt, eben, bloß, eigentlich",
        "targets": [
          "denn",
          "doch",
          "wohl",
          "mal",
          "halt",
          "eigentlich",
          "eben",
          "bloß"
        ]
      }
    },
    {
      "id": "w-47",
      "week": 47,
      "n": 91,
      "level": "C1",
      "emoji": "✍️",
      "title": "Ein Satz am linken Rand",
      "tema": "política",
      "grammar": "el orden fino de la oración: la posición de nicht, nicht … sondern, y qué va en el Vorfeld",
      "text": "«Freiheit ist immer nur Freiheit des anders Denkenden.» Kaum ein politischer Satz wird in Deutschland öfter zitiert. Er steht auf Plakaten, in Reden, in Schulbüchern. Geschrieben hat ihn Rosa Luxemburg 1918 im Gefängnis in Breslau. Wo genau? Nicht im Haupttext, sondern am linken Rand, als Bemerkung ohne Hinweis, wohin sie gehört. Das ist keineswegs unwichtig.\n\nDer Text handelt von der russischen Revolution. Eine Liberale war Luxemburg nicht. Lenin und Trotzki lobt sie ausdrücklich: Sie seien mit gutem Beispiel vorangegangen. Trotzdem macht sie ihnen einen Vorwurf: Das gewählte Parlament haben sie aufgelöst, die Presse und die Versammlungen unterdrückt. Ohne Wahlen, ohne Presse, ohne freien Kampf der Meinungen aber, so ihr Argument, stirbt das öffentliche Leben, und übrig bleibt lediglich die Bürokratie.\n\nWem gehört der Satz also? Die einen machen aus Luxemburg eine Liberale von heute. Die anderen erinnern daran, dass sie nicht die bürgerliche, sondern eine sozialistische Demokratie wollte. Beide Seiten sollten einfach weiterlesen. Den Grund für die Freiheit nennt sie selbst: Es gehe ihr nicht um «Gerechtigkeit», sondern um die Wirkung. Die politische Freiheit belehre und heile, und das tue sie nicht mehr, sobald sie zum Privileg werde. Das ist keine freundliche Bitte, sondern eine Warnung: Eine Macht, die keinen Widerspruch mehr hört, wird nicht stärker, sondern dümmer.\n\nBeenden konnte Luxemburg den Text nicht. Am 15. Januar 1919 wurde sie in Berlin von Soldaten ermordet. Veröffentlicht hat das Manuskript erst 1922 ihr früherer Anwalt Paul Levi.\n\nDie DDR ehrte sie jedes Jahr im Januar mit einer großen Demonstration. 1988 wollten Bürgerrechtler dort mit ihren eigenen Plakaten mitlaufen. Auf einigen stand ausgerechnet dieser Satz. Weit kamen sie nicht: Die Plakate wurden heruntergerissen, die Leute festgenommen. Einen besseren Beweis für ihre Bemerkung am Rand hätte sie sich kaum ausdenken können.",
      "gloss": {
        "denkenden": "que piensa (anders Denkenden: del que piensa distinto)",
        "gefängnis": "cárcel",
        "rand": "margen",
        "lobt": "elogia",
        "vorangegangen": "(mit gutem Beispiel vorangegangen:) dado el ejemplo",
        "aufgelöst": "disuelto",
        "versammlungen": "reuniones, asambleas",
        "unterdrückt": "reprimido",
        "übrig": "(übrig bleibt:) queda",
        "bürgerliche": "burguesa",
        "gerechtigkeit": "justicia",
        "wirkung": "efecto",
        "belehre": "enseña",
        "heile": "cura",
        "macht": "poder",
        "dümmer": "más tonto",
        "ermordet": "asesinada",
        "ehrte": "homenajeaba",
        "bürgerrechtler": "activistas por los derechos civiles",
        "heruntergerissen": "arrancados",
        "festgenommen": "detenida",
        "beweis": "prueba",
        "ausdenken": "inventar, imaginar",
        "wahlen": "elecciones",
        "bürokratie": "burocracia",
        "liberale": "liberal",
        "privileg": "privilegio",
        "manuskript": "manuscrito",
        "stirbt": "muere",
        "plakate": "carteles",
        "satz": "frase",
        "hinweis": "indicación",
        "russischen": "rusa",
        "demokratie": "democracia",
        "beide": "ambos",
        "beenden": "terminar",
        "demonstration": "manifestación",
        "handelt": "trata",
        "kampf": "lucha",
        "warnung": "advertencia",
        "presse": "prensa",
        "unwichtig": "sin importancia",
        "revolution": "revolución",
        "sozialistische": "socialista"
      },
      "questions": [
        [
          "¿Dónde está la frase en el manuscrito?",
          [
            "en el título, como un resumen del texto",
            "al final, como la última línea del texto",
            "en el margen, como un comentario suelto"
          ],
          "en el margen, como un comentario suelto"
        ],
        [
          "¿Por qué defiende la libertad, según el texto?",
          [
            "por su efecto: enseña y cura",
            "por justicia, para todos igual",
            "por respeto a la burguesía"
          ],
          "por su efecto: enseña y cura"
        ],
        [
          "¿Por qué lo de 1988 «demuestra» la frase?",
          [
            "porque detuvieron a gente que la llevaba en un cartel",
            "porque la RDA puso la frase en sus propios carteles",
            "porque ese año nadie quiso ir a la manifestación"
          ],
          "porque detuvieron a gente que la llevaba en un cartel"
        ]
      ],
      "vf": [
        [
          "Das Manuskript wurde erst nach Luxemburgs Tod veröffentlicht.",
          "richtig"
        ],
        [
          "Paul Levi bekam für das Manuskript viel Geld.",
          "steht nicht im Text"
        ],
        [
          "Lenin las das Manuskript und schrieb eine wütende Antwort.",
          "steht nicht im Text"
        ],
        [
          "Luxemburg fand an Lenin und Trotzki nichts Gutes.",
          "falsch",
          "Lenin und Trotzki lobt sie ausdrücklich"
        ],
        [
          "1988 konnten die Bürgerrechtler ihre Plakate bis zum Schluss tragen.",
          "falsch",
          "Die Plakate wurden heruntergerissen"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que niegan (kein y kaum no cuentan) y la que corrige lo negado, y fijate qué niega cada una: toda la oración o una sola parte",
        "targets": [
          "nicht",
          "keineswegs",
          "sondern"
        ]
      }
    },
    {
      "id": "w-47b",
      "week": 47,
      "n": 92,
      "level": "C1",
      "emoji": "📰",
      "title": "Mann beißt Hund",
      "tema": "vida",
      "grammar": "el orden de las palabras: qué va primero, qué va al final y dónde se pone nicht",
      "text": "In der Redaktion unserer Lokalzeitung hängt ein Satz an der Wand: «Hund beißt Mann ist keine Nachricht. Mann beißt Hund ist eine.» Der Satz ist alt. Neu ist, was unsere Praktikantin letzte Woche darunter geschrieben hat: «Den Mann beißt der Hund. Und jetzt?»\n\nDamit hat sie recht. Im Deutschen entscheidet nicht der Platz, wer wen beißt, sondern der Artikel. «Den Mann» kann ganz vorne stehen und wird trotzdem gebissen. Das ist praktisch, denn nach vorne gehört, worüber man gerade spricht. Nach hinten gehört die Überraschung.\n\nWie wichtig das ist, lernt man an Überschriften. Am Montag stand bei uns: «Bürgermeister eröffnet nicht den neuen Spielplatz». Fünf Anrufe vor neun Uhr, einer davon aus dem Rathaus. Wer hat ihn dann eröffnet? Und warum nicht er? Gemeint war etwas viel Harmloseres: Er eröffnet ihn noch nicht, weil die Rutsche fehlt. Steht das «nicht» vor dem Spielplatz, so klingt es, als habe er stattdessen etwas anderes eröffnet.\n\nAm Mittwoch dann das Gegenteil: «Nicht die Katze hat die Feuerwehr gerettet». Die Katze hatte niemanden gerettet. Und auch sie selbst war nicht gerettet worden; sie war ganz allein vom Baum gestiegen, während elf Männer zusahen.\n\nSeitdem haben wir eine Regel. Jede Überschrift wird laut vorgelesen, und zwar dreimal, jedes Mal mit einer anderen Betonung. Bedeutet sie dreimal dasselbe, darf sie gedruckt werden. Wenn nicht, beginnt jemand von vorn, meistens der, der sie geschrieben hat.\n\nDie Praktikantin hat inzwischen einen festen Platz bei uns. Zum Abschied vom Praktikum hat sie uns eine Karte geschrieben: «Gelernt habe ich viel. Bezahlt wurde ich nicht. Bleiben möchte ich trotzdem.»\n\nDrei Sätze, und jeder beginnt mit dem, was zählt. Den mittleren Satz haben wir sofort geändert. Den Rest haben wir an die Wand gehängt.",
      "gloss": {
        "beißt": "muerde",
        "gebissen": "mordido",
        "rathaus": "municipalidad",
        "davon": "de ellas",
        "redaktion": "redacción",
        "lokalzeitung": "diario local",
        "praktikantin": "pasante",
        "darunter": "debajo",
        "vorne": "adelante",
        "hinten": "atrás",
        "überraschung": "sorpresa",
        "überschriften": "titulares",
        "überschrift": "titular",
        "bürgermeister": "intendente",
        "eröffnet": "inaugura, inaugurado",
        "spielplatz": "plaza de juegos",
        "anrufe": "llamadas",
        "gemeint": "(gemeint war: lo que se quería decir era)",
        "harmloseres": "más inofensivo",
        "rutsche": "tobogán",
        "gegenteil": "contrario",
        "feuerwehr": "bomberos",
        "gerettet": "rescatado",
        "gestiegen": "bajado",
        "zusahen": "miraban",
        "seitdem": "desde entonces",
        "vorgelesen": "leído en voz alta",
        "dreimal": "tres veces",
        "gedruckt": "impreso",
        "festen": "fijo",
        "abschied": "despedida",
        "praktikum": "pasantía",
        "zählt": "cuenta, importa",
        "mittleren": "del medio",
        "geändert": "cambiado",
        "rest": "resto",
        "gehängt": "colgado",
        "stattdessen": "en su lugar",
        "baum": "árbol",
        "allein": "sola",
        "klingt": "suena",
        "platz": "lugar",
        "artikel": "artículo",
        "bedeutet": "significa",
        "dasselbe": "lo mismo",
        "vorn": "(von vorn: de cero)",
        "meistens": "casi siempre",
        "regel": "regla",
        "laut": "en voz alta",
        "satz": "frase",
        "sätze": "frases",
        "wen": "a quién",
        "deutschen": "alemán",
        "praktisch": "práctico",
        "nachricht": "noticia",
        "mal": "vez",
        "fehlt": "falta",
        "inzwischen": "a esta altura",
        "niemanden": "a nadie",
        "bezahlt": "pagada",
        "ganz": "(ganz vorne: bien adelante)",
        "wichtig": "importante",
        "anderen": "otro",
        "sofort": "enseguida"
      },
      "questions": [
        [
          "¿Qué decide quién muerde a quién en alemán?",
          [
            "el artículo",
            "el orden",
            "el verbo"
          ],
          "el artículo"
        ],
        [
          "¿Por qué llamaron los lectores el lunes?",
          [
            "porque faltaba el tobogán en la plaza",
            "porque el título daba a entender otra cosa",
            "porque el intendente había renunciado"
          ],
          "porque el título daba a entender otra cosa"
        ],
        [
          "¿Qué quiere decir que cambiaron «la frase del medio»?",
          [
            "que corrigieron un error de gramática",
            "que sacaron esa frase de la tarjeta",
            "que empezaron a pagarle"
          ],
          "que empezaron a pagarle"
        ]
      ],
      "vf": [
        [
          "In «Den Mann beißt der Hund» wird der Mann gebissen.",
          "richtig"
        ],
        [
          "Die Feuerwehr hat die Katze gerettet.",
          "falsch",
          "Und auch sie selbst war nicht gerettet worden; sie war ganz allein vom Baum gestiegen"
        ],
        [
          "Überschriften werden jetzt laut vorgelesen.",
          "richtig"
        ],
        [
          "Der Bürgermeister war sehr wütend.",
          "steht nicht im Text"
        ],
        [
          "Die Praktikantin studiert in Leipzig.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá lo que está en el primer lugar de la oración para darle fuerza (participios e infinitivos)",
        "targets": [
          "gemeint",
          "gelernt",
          "bezahlt",
          "bleiben"
        ]
      }
    },
    {
      "id": "w-48",
      "week": 48,
      "n": 93,
      "level": "C1",
      "emoji": "🕯️",
      "title": "Kann ein Land trauern?",
      "tema": "historia",
      "grammar": "adjetivos y sustantivos con preposición (stolz auf, abhängig von, Angst vor) y verbos con genitivo (gedenken, bedürfen)",
      "text": "1967 erschien ein Buch, dessen Titel berühmter wurde als sein Inhalt: «Die Unfähigkeit zu trauern». Alexander und Margarete Mitscherlich, beide Psychoanalytiker, wollten etwas erklären, was sie jeden Tag sahen. Warum waren die Westdeutschen so stolz auf ihre neuen Autos und Fabriken, und warum schwiegen sie über die Jahre davor?\n\nIhre Antwort war unbequem. Millionen hatten Hitler nicht nur gehorcht, sie hatten ihn geliebt, und sie waren abhängig von diesem Gefühl. 1945 war der geliebte «Führer» tot und wertlos. Auf einen solchen Verlust folgt normalerweise Trauer. Stattdessen, so das Buch, wachten die Leute wie aus einem Rausch auf, waren zu keiner Trauer fähig und stürzten sich in den Wiederaufbau. Heute wird das Buch oft zitiert, als ginge es nur um das fehlende Mitleid mit den Opfern. Zuerst ging es aber um den Abschied von Hitler, über den niemand sprach.\n\nKann man ein ganzes Volk auf die Couch legen? Schon damals hatten manche Leser Zweifel daran. 1983 drehte der Philosoph Hermann Lübbe das Argument um: Man habe die Vergangenheit nicht verdrängt, sondern beschwiegen, und dieses Schweigen sei nötig gewesen, damit aus Hitlers Anhängern Bürger einer Demokratie werden konnten. Zufrieden mit dem Schweigen waren aber vor allem die, die etwas zu verbergen hatten. Die Überlebenden waren darauf angewiesen, dass endlich jemand sprach.\n\nAm 8. Mai 1985, vierzig Jahre nach dem Kriegsende, tat es der Bundespräsident. «Der 8. Mai war ein Tag der Befreiung», sagte Richard von Weizsäcker im Bundestag. Für viele Konservative war er bis dahin ein Tag der Niederlage gewesen. Dann gedachte Weizsäcker der Toten: der sechs Millionen Juden, der Menschen aus der Sowjetunion und Polen, der Sinti und Roma, der Homosexuellen.\n\nIst eine solche Rede schon Trauer? Der Historiker Norbert Frei ist davon nicht überzeugt. Weizsäcker habe zu viel über Hitler gesprochen und zu wenig über die Verantwortung der Eliten. Vielleicht sollte man sich dessen bewusst sein: Gedenken ist leichter als Erinnern. Für das eine genügt eine Kerze. Das andere bedarf einer Frage, die am Familientisch schwerer fällt als im Parlament: Und wo warst du?",
      "gloss": {
        "trauern": "hacer un duelo",
        "trauer": "duelo",
        "erschien": "se publicó",
        "inhalt": "contenido",
        "unfähigkeit": "incapacidad",
        "schwiegen": "callaban",
        "gehorcht": "obedecido",
        "rausch": "borrachera",
        "stürzten": "(se) lanzaron",
        "wiederaufbau": "reconstrucción",
        "mitleid": "compasión",
        "opfern": "víctimas",
        "abschied": "despedida",
        "volk": "pueblo",
        "couch": "diván",
        "vergangenheit": "pasado",
        "verdrängt": "reprimido (en psicología)",
        "beschwiegen": "callado",
        "schweigen": "silencio",
        "anhängern": "seguidores",
        "verbergen": "esconder",
        "überlebenden": "sobrevivientes",
        "befreiung": "liberación",
        "niederlage": "derrota",
        "drehte": "(drehte … um:) dio vuelta",
        "führer": "líder (Hitler)",
        "genügt": "alcanza con",
        "dessen": "cuyo (dessen Titel); de esto (dessen bewusst)",
        "gedachte": "recordó, homenajeó",
        "juden": "judíos",
        "bundespräsident": "presidente federal",
        "konservative": "conservadores",
        "titel": "título",
        "beide": "los dos",
        "westdeutschen": "alemanes occidentales",
        "philosoph": "filósofo",
        "nötig": "necesario",
        "demokratie": "democracia",
        "historiker": "historiador",
        "wachten": "(wachten … auf:) se despertaron",
        "zweifel": "dudas",
        "dahin": "(bis dahin:) hasta entonces",
        "verantwortung": "responsabilidad",
        "psychoanalytiker": "psicoanalistas",
        "unbequem": "incómoda",
        "homosexuellen": "homosexuales",
        "eliten": "élites"
      },
      "questions": [
        [
          "¿Qué les llamaba la atención a los Mitscherlich?",
          [
            "el orgullo por el pasado y la falta de trabajo",
            "el orgullo por lo nuevo y el silencio sobre antes",
            "el silencio sobre lo nuevo y la culpa por la guerra"
          ],
          "el orgullo por lo nuevo y el silencio sobre antes"
        ],
        [
          "¿Qué sostiene Lübbe?",
          [
            "que el silencio hizo falta para llegar a la democracia",
            "que había que hablar de todo apenas terminó la guerra",
            "que casi nadie había apoyado de verdad a Hitler"
          ],
          "que el silencio hizo falta para llegar a la democracia"
        ],
        [
          "¿Qué le critica Norbert Frei al discurso de 1985?",
          [
            "que habla mucho de Hitler y poco de las élites",
            "que no nombra a los judíos ni a los homosexuales",
            "que habla de derrota y no de liberación"
          ],
          "que habla mucho de Hitler y poco de las élites"
        ]
      ],
      "vf": [
        [
          "Weizsäcker nannte den 8. Mai einen Tag der Befreiung.",
          "richtig"
        ],
        [
          "Vor 1985 sahen alle Konservativen im 8. Mai einen Tag der Befreiung.",
          "falsch",
          "Für viele Konservative war er bis dahin ein Tag der Niederlage gewesen"
        ],
        [
          "Margarete Mitscherlich saß 1985 bei der Rede im Bundestag.",
          "steht nicht im Text"
        ],
        [
          "Die Westdeutschen sprachen wenig über die Vergangenheit.",
          "richtig"
        ],
        [
          "Norbert Frei ist mit der Rede von 1985 nicht zufrieden.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos que piden una preposición fija o el genitivo (como stolz auf)",
        "targets": [
          "stolz",
          "abhängig",
          "fähig",
          "zufrieden",
          "angewiesen",
          "überzeugt",
          "bewusst"
        ]
      }
    },
    {
      "id": "w-48b",
      "week": 48,
      "n": 94,
      "level": "C1",
      "emoji": "🍽️",
      "title": "Ein Tisch für eine Person",
      "tema": "vida",
      "grammar": "adjetivos y sustantivos con preposición: Angst vor, stolz auf, zufrieden mit, gewöhnt an, darauf, dass",
      "text": "Früher hatte Diego Angst vor einer einzigen Frage: «Kommt noch jemand?» Der Kellner meinte sie freundlich. Diego hörte darin ein Urteil.\n\nEr war neu in Hamburg, zufrieden mit seiner Arbeit, aber nicht gewöhnt an die Abende. Die Sehnsucht nach den langen Tischen in Córdoba kam immer gegen acht. Also kaufte er etwas im Supermarkt und aß im Stehen, abhängig von der Mikrowelle und eifersüchtig auf jedes beleuchtete Fenster.\n\nIm Februar hatte die Mikrowelle genug von ihm. Es regnete. Diego ging in das kleine Lokal an der Ecke und sagte, bevor der Kellner fragen konnte: «Eine Person. Ich bin mir der Situation bewusst.»\n\nDer Kellner lachte nicht. «Fensterplatz?», fragte er.\n\nEs war schwerer als erwartet. Zehn Minuten lang war Diego überzeugt davon, dass ihn alle ansahen. Dann merkte er, dass niemand Interesse an ihm hatte. Die Leute waren mit sich selbst beschäftigt, mit ihren Handys, mit ihrem Streit. Am Nebentisch saß eine ältere Frau, ebenfalls allein, und aß ihren Fisch mit einer Ruhe, auf die er neidisch war.\n\n«Beim ersten Mal nimmt man ein Buch mit», sagte sie, ohne aufzusehen. «Beim zweiten Mal vergisst man, es zu lesen.»\n\nEr kam wieder. Mit der Zeit freute er sich darauf, für niemanden interessant sein zu müssen. Er hörte zu, er schmeckte, was er aß. Und er war ein wenig stolz darauf, dass der Kellner ihn nun mit Namen begrüßte.\n\nEinsamkeit, denkt er heute, ist die Angst davor, allein zu sein. Hat man sie einmal hinter sich, ist es einfach nur Abendessen.\n\nNeulich setzte sich ein junger Mann an den Nebentisch, das Handy wie eine Mauer vor sich. «Kommt noch jemand?», fragte der Kellner. Der junge Mann wurde rot.\n\nDiego legte sein Buch zur Seite. «Beim ersten Mal nimmt man ein Buch mit», sagte er. «Möchten Sie meins?»",
      "gloss": {
        "einzigen": "única",
        "urteil": "juicio, condena",
        "stehen": "(im Stehen: parado)",
        "mikrowelle": "microondas",
        "beleuchtete": "iluminada",
        "genug": "(hatte genug: se hartó)",
        "lokal": "restaurante",
        "ecke": "esquina",
        "situation": "situación",
        "fensterplatz": "mesa junto a la ventana",
        "schwerer": "más difícil",
        "erwartet": "esperado",
        "beschäftigt": "ocupada",
        "streit": "pelea",
        "nebentisch": "mesa de al lado",
        "ebenfalls": "también",
        "ruhe": "calma",
        "aufzusehen": "levantar la vista",
        "wenig": "(ein wenig: un poco)",
        "nun": "ahora",
        "namen": "(mit Namen: por su nombre)",
        "begrüßte": "saludaba",
        "einsamkeit": "soledad",
        "abendessen": "cena",
        "neulich": "hace poco",
        "mauer": "muralla",
        "meins": "el mío",
        "seite": "(zur Seite: a un lado)",
        "person": "persona",
        "kellner": "mozo",
        "darin": "ahí",
        "merkte": "se dio cuenta",
        "davor": "a eso",
        "schmeckte": "saboreaba",
        "minuten": "minutos",
        "lang": "durante",
        "mal": "vez",
        "lachte": "se rió",
        "zeit": "(mit der Zeit: con el tiempo)",
        "handys": "celulares",
        "fisch": "pescado",
        "vergisst": "se olvida",
        "einmal": "una vez",
        "einfach": "simplemente",
        "hinter": "detrás de",
        "niemanden": "nadie",
        "freute": "(freute sich darauf: esperaba con ganas)",
        "supermarkt": "supermercado"
      },
      "questions": [
        [
          "¿Por qué le molestaba la pregunta del mozo?",
          [
            "porque no entendía el idioma",
            "porque sentía que lo juzgaban",
            "porque siempre esperaba a alguien"
          ],
          "porque sentía que lo juzgaban"
        ],
        [
          "¿Qué descubre la primera noche?",
          [
            "que todos lo están mirando",
            "que la comida es mala",
            "que nadie se fija en él"
          ],
          "que nadie se fija en él"
        ],
        [
          "¿Qué hace con el chico del final?",
          [
            "repite el gesto que tuvieron con él",
            "le pide que se siente en otra mesa",
            "le cuenta la historia de su vida"
          ],
          "repite el gesto que tuvieron con él"
        ]
      ],
      "vf": [
        [
          "Diego war mit seiner Arbeit unzufrieden.",
          "falsch",
          "zufrieden mit seiner Arbeit"
        ],
        [
          "Die ältere Frau aß allein.",
          "richtig"
        ],
        [
          "Der Kellner kennt Diegos Namen.",
          "richtig"
        ],
        [
          "Die ältere Frau war früher Kellnerin.",
          "steht nicht im Text"
        ],
        [
          "Diego las bei seinem ersten Besuch das ganze Buch.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los adjetivos que piden una preposición",
        "targets": [
          "zufrieden",
          "gewöhnt",
          "abhängig",
          "eifersüchtig",
          "überzeugt",
          "neidisch",
          "stolz",
          "beschäftigt"
        ]
      }
    },
    {
      "id": "w-49",
      "week": 49,
      "n": 95,
      "level": "C1",
      "emoji": "🖼️",
      "title": "Was fehlt der besten Kopie?",
      "tema": "filosofía",
      "grammar": "la lengua académica: es wird erörtert, es ist davon auszugehen, es sei darauf hingewiesen, zur Diskussion stellen, in Betracht ziehen",
      "text": "Im Folgenden wird eine Frage erörtert, die im Zeitalter der künstlichen Intelligenz wieder aktuell ist: Was verliert ein Kunstwerk, wenn man es beliebig oft kopieren kann? Zur Diskussion gestellt wurde sie schon 1936 von Walter Benjamin. Sein Aufsatz «Das Kunstwerk im Zeitalter seiner technischen Reproduzierbarkeit» erschien zuerst auf Französisch, denn der Autor lebte als Flüchtling in Paris.\n\nZunächst ist der wichtigste Begriff zu klären. Auch der besten Kopie, so Benjamin, fehlt eines: «das Hier und Jetzt des Kunstwerks», seine Existenz an einem bestimmten Ort. Was durch die Technik verkümmert, nennt er «Aura». Definiert wird sie als «einmalige Erscheinung einer Ferne, so nah sie sein mag». Es ist davon auszugehen, dass Benjamin diesen Verlust spürte. Es sei jedoch darauf hingewiesen, dass er ihn nicht nur beklagte. Die ältesten Kunstwerke standen im Dienst des Rituals, zuerst der Magie, dann der Religion. Erst die Kopie befreit sie davon, denn sie kommt zu den Leuten nach Hause.\n\nDaraus werden politische Schlüsse gezogen. Eine Kunst ohne Kult, etwa das Kino, könnte den Massen dienen. Der Faschismus geht den umgekehrten Weg: Die Massen kommen bei ihm zum Ausdruck, aber ihre Rechte bekommen sie nicht. Es handelt sich um das, was Benjamin die «Ästhetisierung der Politik» nennt. Am Ende, so schreibt er, stehe immer der Krieg.\n\nGegen diese Thesen lässt sich vieles einwenden. Theodor W. Adorno nahm schon im März 1936 in einem Brief Stellung und warnte: Das Lachen des Publikums im Kino sei keineswegs revolutionär. Außerdem ist die Aura offenbar zäher als erwartet. Vor der «Mona Lisa» stehen täglich Tausende, gerade weil sie das Bild von so vielen Kopien kennen. Es ist also in Betracht zu ziehen, dass die Kopie die Aura nicht zerstört, sondern erst herstellt.\n\nAbschließend sei auf die heute zu lösende Aufgabe hingewiesen. Eine Maschine, die Bilder erzeugt, kopiert kein Original mehr; ein solches hat es nie gegeben. Ob der Begriff der Aura hier noch Anwendung findet, bleibt zu prüfen. Kaum zu bestreiten ist dagegen Benjamins Einsicht, dass Technik nie nur Technik ist: Sie verändert, wie wir sehen, und damit auch, wem wir glauben.",
      "gloss": {
        "zeitalter": "época, era",
        "künstlichen": "artificial",
        "kunstwerk": "obra de arte",
        "beliebig": "cuantas veces se quiera",
        "aufsatz": "ensayo",
        "reproduzierbarkeit": "reproductibilidad",
        "erschien": "se publicó",
        "flüchtling": "refugiado",
        "klären": "aclarar",
        "verkümmert": "se atrofia",
        "einmalige": "única, irrepetible",
        "erscheinung": "aparición",
        "ferne": "lejanía",
        "mag": "(so nah sie sein mag:) por cerca que esté",
        "beklagte": "lamentaba",
        "rituals": "ritual",
        "befreit": "libera",
        "kult": "culto",
        "massen": "masas",
        "dienen": "servir",
        "faschismus": "fascismo",
        "ästhetisierung": "estetización",
        "zäher": "más resistente",
        "erzeugt": "genera",
        "bestreiten": "discutir, negar",
        "einsicht": "idea, comprensión",
        "revolutionär": "revolucionaria",
        "spürte": "sentía",
        "dienst": "servicio",
        "umgekehrten": "inverso",
        "intelligenz": "inteligencia",
        "technischen": "técnica",
        "zunächst": "en primer lugar",
        "publikums": "público",
        "abschließend": "para terminar",
        "einwenden": "objetar",
        "warnte": "advirtió",
        "offenbar": "al parecer",
        "verliert": "pierde",
        "aura": "aura",
        "religion": "religión"
      },
      "questions": [
        [
          "¿Qué le falta a la mejor copia, según Benjamin?",
          [
            "una técnica tan fina como la original",
            "un público que la mire con respeto",
            "su presencia en un lugar determinado"
          ],
          "su presencia en un lugar determinado"
        ],
        [
          "¿Qué hace el fascismo con las masas, según Benjamin?",
          [
            "les da derechos, sin dejarlas expresarse",
            "las deja expresarse, sin darles derechos",
            "las libera de la magia y de la religión"
          ],
          "las deja expresarse, sin darles derechos"
        ],
        [
          "¿Para qué usa el texto el caso de la «Mona Lisa»?",
          [
            "para sugerir que las copias pueden crear el aura",
            "para mostrar que las copias destruyen el aura",
            "para probar que la gente ya no mira los originales"
          ],
          "para sugerir que las copias pueden crear el aura"
        ]
      ],
      "vf": [
        [
          "Benjamins Aufsatz erschien zuerst auf Französisch.",
          "richtig"
        ],
        [
          "Adorno hielt das Lachen des Publikums im Kino für revolutionär.",
          "falsch",
          "Das Lachen des Publikums im Kino sei keineswegs revolutionär"
        ],
        [
          "Benjamin schrieb den Aufsatz in New York.",
          "falsch",
          "der Autor lebte als Flüchtling in Paris"
        ],
        [
          "Benjamin ging in Paris gern ins Kino.",
          "steht nicht im Text"
        ],
        [
          "Eine Maschine, die Bilder erzeugt, braucht kein Original.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá el sustantivo de cada construcción fija con verbo: zur … stellen, … ziehen (2), zum … kommen, … nehmen, … finden",
        "targets": [
          "diskussion",
          "schlüsse",
          "ausdruck",
          "stellung",
          "betracht",
          "anwendung"
        ]
      }
    },
    {
      "id": "w-49b",
      "week": 49,
      "n": 96,
      "level": "C1",
      "emoji": "🛒",
      "title": "Warum die andere Schlange immer schneller ist",
      "tema": "vida",
      "grammar": "el texto académico: es wird angenommen, es handelt sich um, es ist davon auszugehen, in Betracht ziehen",
      "text": "Es wird häufig behauptet, man stehe im Supermarkt grundsätzlich in der falschen Schlange. Im Folgenden soll gezeigt werden, dass diese Beobachtung zutrifft, der Schluss daraus jedoch nicht.\n\nZunächst ist die einfache Rechnung zu nennen. Angenommen, es gibt drei Kassen, und bei keiner ist vorher zu erkennen, wie schnell es geht. Dann beträgt die Wahrscheinlichkeit, die schnellste gewählt zu haben, ein Drittel. Mit anderen Worten: In zwei von drei Fällen ist eine der Nachbarschlangen schneller. Es handelt sich also nicht um Pech, sondern um Statistik.\n\nDarüber hinaus ist die Wahrnehmung in Betracht zu ziehen. Wer überholt, sieht die anderen nur kurz. Wer überholt wird, sieht sie lange. Es ist davon auszugehen, dass man sich an die lange Zeit besser erinnert. Hinzu kommt, dass eine schnelle Schlange kein Ereignis ist. Niemand erzählt zu Hause, er habe heute zügig bezahlt. Gespeichert werden vor allem die Niederlagen, und zwar mit Uhrzeit und Namen des Supermarkts.\n\nAus diesen Überlegungen ergibt sich ein praktischer Vorschlag, der in vielen Postfilialen und Flughäfen bereits Anwendung findet: eine einzige Schlange für alle Schalter. Die durchschnittliche Wartezeit wird dadurch nicht zwingend kürzer. Es zeigt sich jedoch, dass die Wartenden zufriedener sind, weil niemand mehr überholt werden kann. Offenbar ist nicht das Warten das Problem, sondern der Vergleich.\n\nEinschränkend sei darauf hingewiesen, dass ein wesentlicher Faktor bisher unberücksichtigt blieb: die Person vor einem, die ihr Kleingeld zählt. Hierzu liegen keine zuverlässigen Daten vor. Auch der Einfluss von Kindern, die an der Kasse etwas Süßes entdecken, wäre in einer eigenen Studie zu untersuchen.\n\nAbschließend bleibt festzuhalten: Die Wahl der Kasse ist nahezu bedeutungslos. Der Verfasser dieses Textes hat dies am vergangenen Samstag überprüft. Er stand in der linken Schlange. Die rechte war schneller.",
      "gloss": {
        "schlange": "cola, fila",
        "zunächst": "en primer lugar",
        "dadurch": "por eso",
        "gespeichert": "guardadas",
        "niederlagen": "derrotas",
        "uhrzeit": "hora",
        "namen": "nombre",
        "supermarkts": "supermercado",
        "süßes": "dulce",
        "entdecken": "descubren",
        "eigenen": "propio",
        "grundsätzlich": "por principio, siempre",
        "zutrifft": "es cierta",
        "nennen": "mencionar",
        "angenommen": "supongamos",
        "kassen": "cajas",
        "kasse": "caja",
        "erkennen": "darse cuenta",
        "beträgt": "es de",
        "wahrscheinlichkeit": "probabilidad",
        "drittel": "tercio",
        "nachbarschlangen": "filas de al lado",
        "pech": "mala suerte",
        "statistik": "estadística",
        "wahrnehmung": "percepción",
        "überholt": "pasa, pasado (de adelantarse)",
        "hinzu": "(hinzu kommt: a eso se suma)",
        "ereignis": "acontecimiento",
        "zügig": "con rapidez",
        "überlegungen": "reflexiones",
        "postfilialen": "sucursales de correo",
        "flughäfen": "aeropuertos",
        "einzige": "única",
        "wartezeit": "tiempo de espera",
        "zwingend": "necesariamente",
        "wartenden": "los que esperan",
        "vergleich": "comparación",
        "einschränkend": "como salvedad",
        "faktor": "factor",
        "unberücksichtigt": "sin considerar",
        "kleingeld": "monedas",
        "hierzu": "sobre esto",
        "zuverlässigen": "confiables",
        "vor": "delante de (liegen vor: hay disponibles)",
        "festzuhalten": "dejar asentado",
        "nahezu": "casi",
        "bedeutungslos": "sin importancia",
        "vergangenen": "pasado",
        "überprüft": "comprobado",
        "wahl": "elección",
        "daten": "datos",
        "abschließend": "para cerrar",
        "folgenden": "(im Folgenden: a continuación)",
        "häufig": "seguido",
        "rechnung": "cuenta",
        "worten": "palabras",
        "zählt": "cuenta",
        "durchschnittliche": "promedio",
        "wesentlicher": "esencial",
        "offenbar": "por lo visto",
        "bereits": "ya",
        "schalter": "ventanillas",
        "verfasser": "autor",
        "praktischer": "práctica",
        "problem": "problema",
        "vorher": "de antemano",
        "schnellste": "más rápida",
        "gewählt": "elegido",
        "einfache": "sencilla",
        "bisher": "hasta ahora",
        "person": "persona",
        "linken": "izquierda",
        "rechte": "derecha",
        "supermarkt": "supermercado",
        "fällen": "casos"
      },
      "questions": [
        [
          "¿Por qué casi siempre hay una fila más rápida que la tuya?",
          [
            "porque con tres cajas es lo más probable",
            "porque uno elige mal cuando está apurado",
            "porque los cajeros trabajan a ritmos distintos"
          ],
          "porque con tres cajas es lo más probable"
        ],
        [
          "¿Por qué funciona mejor una fila única?",
          [
            "porque se espera la mitad de tiempo",
            "porque nadie ve que otro se le adelanta",
            "porque hace falta menos personal"
          ],
          "porque nadie ve que otro se le adelanta"
        ],
        [
          "¿Qué tiene de cómico el final?",
          [
            "el autor compró en otro supermercado",
            "el autor no quiso esperar",
            "el autor también cayó en la fila lenta"
          ],
          "el autor también cayó en la fila lenta"
        ]
      ],
      "vf": [
        [
          "Eine einzige Schlange macht das Warten immer kürzer.",
          "falsch",
          "Die durchschnittliche Wartezeit wird dadurch nicht zwingend kürzer."
        ],
        [
          "In zwei von drei Fällen ist eine andere Schlange schneller.",
          "richtig"
        ],
        [
          "Der Verfasser stand in der linken Schlange.",
          "richtig"
        ],
        [
          "Der Supermarkt des Verfassers hat fünf Kassen.",
          "steht nicht im Text"
        ],
        [
          "Über das Kleingeld gibt es viele Daten.",
          "falsch",
          "Hierzu liegen keine zuverlässigen Daten vor."
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos y participios de las fórmulas de un trabajo escrito",
        "targets": [
          "behauptet",
          "gezeigt",
          "nennen",
          "angenommen",
          "handelt",
          "ziehen",
          "auszugehen",
          "ergibt",
          "findet",
          "zeigt",
          "hingewiesen",
          "liegen",
          "untersuchen",
          "festzuhalten"
        ]
      }
    },
    {
      "id": "w-50",
      "week": 50,
      "n": 97,
      "level": "C1",
      "emoji": "🏘️",
      "title": "Dorf oder Großstadt?",
      "tema": "sociología",
      "grammar": "las remisiones: dies, Ersterer / Letzterer, wobei, womit, wodurch, weshalb; resumir y referir tesis",
      "text": "Die Geschichte der deutschen Soziologie lässt sich auch als Streit um zwei Wörter erzählen. Er beginnt 1887 mit einem Buch von Ferdinand Tönnies: «Gemeinschaft und Gesellschaft». Erstere findet man in der Familie, im Dorf, unter Freunden. Man gehört dazu, ohne zu fragen, ob es sich lohnt. Letztere ist die Welt der Verträge, des Geldes und der Großstadt, das heißt, jeder benutzt den anderen als Mittel für seine Zwecke.\n\nTönnies, selbst auf einem Bauernhof geboren, vertritt die These, dass sich die Geschichte vom Dorf zur Großstadt bewegt, wobei er betont, dass beide Formen in der Wirklichkeit immer gemischt vorkommen. Viele Leser überlasen dies. Nach dem Ersten Weltkrieg träumte ein Teil der Jugend von einer warmen Gemeinschaft, womit vor allem eines gemeint war: Schluss mit der kalten modernen Welt.\n\n1924 widerspricht der Philosoph Helmuth Plessner. Sein Essay «Grenzen der Gemeinschaft» befasst sich mit einer überraschenden Frage: Wie viel Nähe hält ein Mensch aus? In der totalen Gemeinschaft muss jeder sein Inneres zeigen, wodurch er schutzlos wird. Takt, Höflichkeit, sogar eine Maske seien deshalb keine Lügen, sondern Formen des Respekts. Plessner räumt ein, dass es ohne Familie und Freunde nicht geht. Falsch sei es aber, einen ganzen Staat nach diesem Modell zu bauen.\n\nNeun Jahre später versprachen die Nationalsozialisten eine «Volksgemeinschaft», aus der sie von Anfang an Menschen ausschlossen. Plessners Vater kam aus einer jüdischen Familie, weshalb der Sohn 1933 seine Stelle an der Universität verlor und schließlich in die Niederlande floh.\n\nDemnach hätte Plessner recht und Tönnies unrecht? So einfach ist es nicht. Ersterer erklärt, warum wir nicht ins Dorf zurückwollen, wo jeder alles über uns weiß. Letzterer erklärt, warum uns die Großstadt trotzdem müde macht. Kurz gesagt: Wir wollen beides, oft am selben Abend. In der U-Bahn sind wir froh, dass uns niemand anspricht, und gleichzeitig schreiben wir der Familiengruppe, dass wir bald da sind.\n\nDies ist vielleicht kein Widerspruch, sondern eine Kunst: Nähe, in der man noch atmen kann, und Freiheit, in der man nicht friert.",
      "gloss": {
        "gemeinschaft": "comunidad",
        "zwecke": "fines, propósitos",
        "wirklichkeit": "realidad",
        "überlasen": "pasaron por alto (al leer)",
        "weltkrieg": "guerra mundial",
        "nähe": "cercanía",
        "hält": "(hält … aus:) aguanta",
        "inneres": "interior",
        "schutzlos": "indefenso",
        "takt": "tacto",
        "volksgemeinschaft": "«comunidad del pueblo» (término nazi)",
        "ausschlossen": "excluían",
        "jüdischen": "judía",
        "floh": "huyó",
        "atmen": "respirar",
        "friert": "pasa frío",
        "mittel": "medio",
        "lohnt": "conviene, vale la pena",
        "gemischt": "mezcladas",
        "anspricht": "dirige la palabra",
        "stelle": "puesto",
        "versprachen": "prometieron",
        "gemeint": "(gemeint war:) se quería decir",
        "nationalsozialisten": "nazis",
        "soziologie": "sociología",
        "welt": "mundo",
        "philosoph": "filósofo",
        "grenzen": "límites",
        "staat": "Estado",
        "niederlande": "Países Bajos",
        "unrecht": "(hätte unrecht:) estaría equivocado",
        "verträge": "contratos",
        "überraschenden": "sorprendente"
      },
      "questions": [
        [
          "¿Qué caracteriza a la «Gesellschaft» de Tönnies?",
          [
            "los contratos, la plata y la utilidad",
            "la familia, los amigos y la confianza",
            "la vida de pueblo y las tradiciones"
          ],
          "los contratos, la plata y la utilidad"
        ],
        [
          "¿Por qué Plessner defiende la cortesía y hasta la máscara?",
          [
            "porque protegen y son una forma de respeto",
            "porque sirven para engañar mejor a los demás",
            "porque unen al pueblo en una comunidad total"
          ],
          "porque protegen y son una forma de respeto"
        ],
        [
          "En el párrafo que empieza con «Demnach», ¿quién es «Letzterer»?",
          [
            "Tönnies",
            "Plessner",
            "el padre de Plessner"
          ],
          "Tönnies"
        ]
      ],
      "vf": [
        [
          "Plessner verlor 1933 seine Stelle an der Universität.",
          "richtig"
        ],
        [
          "Für Tönnies gibt es in der Wirklichkeit nur reine Gemeinschaften.",
          "falsch",
          "dass beide Formen in der Wirklichkeit immer gemischt vorkommen"
        ],
        [
          "Tönnies und Plessner haben sich an der Universität kennengelernt.",
          "steht nicht im Text"
        ],
        [
          "Tönnies hat Plessners Essay gelesen.",
          "steht nicht im Text"
        ],
        [
          "Plessner meint, dass zu viel Nähe schaden kann.",
          "richtig"
        ]
      ],
      "hunt": {
        "label": "Tocá las palabras que remiten a lo ya dicho: las que dicen «esto», «el primero», «el último» o «con lo cual, por lo cual»",
        "targets": [
          "erstere",
          "letztere",
          "wobei",
          "dies",
          "womit",
          "wodurch",
          "weshalb",
          "ersterer",
          "letzterer"
        ]
      }
    },
    {
      "id": "w-50b",
      "week": 50,
      "n": 98,
      "level": "C1",
      "emoji": "✂️",
      "title": "Der Roman in drei Sätzen",
      "tema": "vida",
      "grammar": "retomar y conectar: dies, letzterer, was, womit, nämlich, und zwar, kurz gesagt",
      "text": "Unser Deutschlehrer, Herr Schulz, hatte eine Leidenschaft: Zusammenfassungen. Sein Prinzip lautete: Was sich nicht kürzen lässt, hat man nicht verstanden. Dies galt für Gedichte, Kochrezepte und Liebesbriefe.\n\nIm letzten Schuljahr kam etwas, womit niemand gerechnet hatte. Wir sollten einen Roman von sechshundert Seiten zusammenfassen, und zwar in drei Sätzen. Es gab zwei Reaktionen. Die einen schimpften, die anderen kürzten. Letztere merkten bald, dass Schimpfen leichter gewesen wäre.\n\nZunächst schrieb jeder eine Seite. Anschließend strichen wir die Namen, denn die Hauptfigur hieß in jeder Fassung anders, was peinlich war. Danach fielen die Landschaften weg, was niemandem leidtat, und zuletzt die Nebenfiguren. Es blieb etwas Merkwürdiges übrig, nämlich genau das, worüber wir uns stritten. War es nun ein Buch über den Krieg oder eines über einen Vater, der nicht reden kann? Ersteres stand hinten auf dem Umschlag. Letzteres stand nirgends, war aber kaum zu bestreiten.\n\nEine Mitschülerin, Ana, gab ein einziges Blatt ab. Darauf stand: «Ein Sohn wartet auf ein Wort. Der Vater hat es. Er stirbt damit.» Herr Schulz las es laut vor und sagte lange nichts, was bei ihm selten vorkam.\n\nIm Gegensatz dazu bekam mein Text mehrere rote Striche. «Zu lang», stand am Rand, obwohl es genau drei Sätze waren. Einer davon hatte allerdings elf Kommas, wodurch der Trick auffiel.\n\nVor Kurzem habe ich Herrn Schulz wiedergetroffen, auf dem Markt, zwischen Kartoffeln und Kohl. Er ist inzwischen über achtzig und erkannte mich sofort, und zwar an den Kommas. Ich fragte ihn, wie es ihm in all den Jahren ergangen sei. Er überlegte kurz.\n\n«Viel gelesen», sagte er. «Gut gegessen. Die richtige Frau.»\n\nDann sah er auf seinen Einkaufszettel und strich etwas durch. Kurz gesagt: Er hatte seine Hausaufgaben gemacht.",
      "gloss": {
        "erkannte": "reconoció",
        "sofort": "enseguida",
        "niemandem": "a nadie",
        "leidtat": "dio pena",
        "zuletzt": "por último",
        "nebenfiguren": "personajes secundarios",
        "leidenschaft": "pasión",
        "prinzip": "principio",
        "lautete": "decía",
        "gedichte": "poemas",
        "kochrezepte": "recetas de cocina",
        "liebesbriefe": "cartas de amor",
        "schuljahr": "año escolar",
        "sechshundert": "seiscientas",
        "reaktionen": "reacciones",
        "schimpften": "protestaron",
        "schimpfen": "protestar",
        "merkten": "se dieron cuenta",
        "strichen": "tachamos",
        "strich": "(strich durch: tachó)",
        "durch": "(strich durch: tachó)",
        "hauptfigur": "protagonista",
        "hieß": "se llamaba",
        "fassung": "versión",
        "peinlich": "vergonzoso",
        "landschaften": "paisajes",
        "weg": "(fielen weg: se cayeron)",
        "fielen": "(fielen weg: se cayeron)",
        "merkwürdiges": "raro",
        "übrig": "(blieb übrig: quedó)",
        "stritten": "peleábamos",
        "krieg": "guerra",
        "hinten": "atrás",
        "umschlag": "tapa",
        "nirgends": "en ningún lado",
        "bestreiten": "negar",
        "mitschülerin": "compañera de clase",
        "gab": "(gab ab: entregó)",
        "ab": "(gab ab: entregó)",
        "blatt": "hoja",
        "stirbt": "se muere",
        "laut": "en voz alta",
        "vorkam": "pasaba",
        "striche": "marcas",
        "rand": "margen",
        "kommas": "comas",
        "trick": "truco",
        "auffiel": "se notó",
        "wiedergetroffen": "vuelto a encontrar",
        "kohl": "repollo",
        "ergangen": "(wie es ihm ergangen sei: cómo le había ido)",
        "einkaufszettel": "lista de las compras",
        "hausaufgaben": "tarea",
        "einziges": "única",
        "selten": "pocas veces",
        "roman": "novela",
        "sätzen": "frases",
        "sätze": "frases",
        "achtzig": "ochenta",
        "kürzten": "acortaron",
        "genau": "exactamente",
        "namen": "nombres",
        "wort": "palabra",
        "ersteres": "lo primero",
        "letzteres": "lo segundo",
        "letztere": "estos últimos",
        "seite": "página",
        "seiten": "páginas",
        "reden": "hablar",
        "galt": "valía",
        "gerechnet": "(rechnen mit: esperarse)",
        "zusammenfassen": "resumir",
        "nun": "entonces",
        "mehrere": "varias",
        "richtige": "correcta",
        "überlegte": "pensó",
        "kartoffeln": "papas",
        "markt": "mercado",
        "danach": "después",
        "zwischen": "entre",
        "kurzem": "(vor Kurzem: hace poco)",
        "inzwischen": "ya",
        "kürzen": "acortar"
      },
      "questions": [
        [
          "¿Qué pensaba Herr Schulz sobre resumir?",
          [
            "que solo se puede si entendiste",
            "que arruina los buenos libros",
            "que sirve para no leer"
          ],
          "que solo se puede si entendiste"
        ],
        [
          "¿Por qué quedó mal parado el texto del narrador?",
          [
            "porque escribió más de tres frases",
            "porque hizo trampa con las comas",
            "porque copió el de Ana"
          ],
          "porque hizo trampa con las comas"
        ],
        [
          "¿Qué hace Herr Schulz en el mercado?",
          [
            "corrige la lista de un vecino",
            "se olvida del nombre de su alumno",
            "resume su propia vida en tres frases"
          ],
          "resume su propia vida en tres frases"
        ]
      ],
      "vf": [
        [
          "Der Roman hatte sechshundert Seiten.",
          "richtig"
        ],
        [
          "Ana hat zwei Seiten geschrieben.",
          "falsch",
          "Eine Mitschülerin, Ana, gab ein einziges Blatt ab."
        ],
        [
          "Herr Schulz hat den Roman selbst geschrieben.",
          "steht nicht im Text"
        ],
        [
          "Herr Schulz ist heute über achtzig.",
          "richtig"
        ],
        [
          "Ana ist heute Schriftstellerin.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá estas palabras: dies, womit, wodurch, worüber, nämlich, letztere, letzteres, ersteres",
        "targets": [
          "dies",
          "womit",
          "letztere",
          "nämlich",
          "ersteres",
          "letzteres",
          "wodurch",
          "worüber"
        ]
      }
    },
    {
      "id": "w-51",
      "week": 51,
      "n": 99,
      "level": "C1",
      "emoji": "🥔",
      "title": "Erdäpfelsalat bleibt Erdäpfelsalat",
      "tema": "sociología",
      "grammar": "repaso: contar lo que opina otro (sie gehöre, man nehme) y «como si» (als ob … wohnte); para leer: Austria y Suiza",
      "text": "Kann man wegen eines Salats über Europa streiten? In Österreich schon. Im Juni 1994 stimmte das Land über den Beitritt zur Europäischen Union ab, und viele hatten Angst, darin zu verschwinden. Der Wiener Bürgermeister Helmut Zilk ließ Plakate kleben, auf denen stand: «Erdäpfelsalat bleibt Erdäpfelsalat.» Das war witzig und ernst zugleich. Es ging um Kartoffeln, gemeint war die Identität.\n\nDer Satz bekam sogar eine juristische Form. Zum Vertrag, der im Jänner 1995 in Kraft trat, gehört ein eigenes Protokoll mit 23 österreichischen Wörtern, darunter Erdäpfel, Paradeiser, Marille und Topfen. Sie gelten in der EU genauso viel wie die Ausdrücke aus Deutschland. Kritiker merkten an, dass auf der Liste nur Essen steht; Wörter aus Recht und Verwaltung fehlen. Als ob die Identität eines Landes in der Küche wohnte.\n\nWarum so viel Lärm um ein paar Vokabeln? Nach 1945 brauchte Österreich eine Grenze. Sieben Jahre lang hatte es zu Hitlers Reich gehört, und nicht wenige hatten 1938 gejubelt. Nach dem Krieg wollte man möglichst nichts mehr mit den Deutschen zu tun haben. Dafür war ein eigenes Wort nützlich. Es schützte vor dem großen Nachbarn und manchmal auch vor der eigenen Geschichte.\n\nIn der Schweiz liegt die Sache anders. Dort schreibt man Hochdeutsch, im Alltag aber spricht man Mundart, im Spital genauso wie in der Bank. Im Mai 2011 stimmte der Kanton Zürich darüber ab, welche Sprache im Kindergarten gelten soll. Knapp 54 Prozent waren für die Mundart: Sie gehöre zur Kultur und stärke die Identität. Die Gegner fanden, man nehme den Kindern so den frühen, spielerischen Zugang zur Sprache der Schule. Für ein Kind, das zu Hause Spanisch spricht, ist das keine kleine Frage. Das «Grüezi» öffnet ihm den Spielplatz, das Hochdeutsch später das Gymnasium.\n\nWem gehört also die deutsche Sprache? Sie hat mehrere Zentren, sagt die Linguistik, und das Deutsch aus Wien ist kein Fehler. Wer aus Buenos Aires kommt, der kennt das: Um «vos» zu sagen, hat dort niemand auf eine Erlaubnis aus Madrid gewartet. Wenn Sie also heuer nach Wien fahren, bestellen Sie ruhig Erdäpfel. Mit «Kartoffeln» wird man Sie auch verstehen. Aber lächeln wird man nur beim anderen Wort.",
      "gloss": {
        "beitritt": "ingreso",
        "bürgermeister": "intendente",
        "plakate": "carteles",
        "kleben": "pegar",
        "gemeint": "(gemeint war:) en realidad se hablaba de",
        "erdäpfelsalat": "ensalada de papas",
        "erdäpfel": "papas",
        "verwaltung": "administración",
        "reich": "imperio, Reich",
        "gejubelt": "festejado, vitoreado",
        "hochdeutsch": "alemán estándar",
        "spielerischen": "a través del juego",
        "zugang": "acceso",
        "zentren": "centros",
        "linguistik": "lingüística",
        "merkten": "(merkten an:) señalaron",
        "kanton": "cantón",
        "stärke": "fortalece (cita indirecta)",
        "identität": "identidad",
        "juristische": "jurídica",
        "vokabeln": "palabras",
        "witzig": "gracioso",
        "kraft": "(in Kraft trat:) entró en vigor",
        "gelten": "valen; rigen",
        "paar": "(ein paar:) unas",
        "grenze": "frontera",
        "darunter": "entre ellas",
        "zugleich": "a la vez",
        "möglichst": "en lo posible",
        "nützlich": "útil",
        "schützte": "protegía",
        "darin": "ahí adentro"
      },
      "questions": [
        [
          "¿Qué quería decir el cartel del intendente?",
          [
            "que Austria iba a perder sus palabras en Europa",
            "que Austria seguiría siendo Austria en Europa",
            "que había que votar en contra de Europa"
          ],
          "que Austria seguiría siendo Austria en Europa"
        ],
        [
          "¿Para qué le sirvieron a Austria sus palabras después de 1945?",
          [
            "para despegarse de los alemanes",
            "para vender más en el extranjero",
            "para entrar antes en Europa"
          ],
          "para despegarse de los alemanes"
        ],
        [
          "¿Qué compara el texto con el «vos» de Buenos Aires?",
          [
            "el alemán de Viena, que tampoco es un error",
            "el alemán de Berlín, que es el único correcto",
            "el alemán de los contratos de la Unión Europea"
          ],
          "el alemán de Viena, que tampoco es un error"
        ]
      ],
      "vf": [
        [
          "Im Kanton Zürich war 2011 eine Mehrheit für die Mundart im Kindergarten.",
          "richtig"
        ],
        [
          "In der Schweiz spricht man in der Bank Hochdeutsch.",
          "falsch",
          "im Alltag aber spricht man Mundart, im Spital genauso wie in der Bank"
        ],
        [
          "Helmut Zilk aß selbst am liebsten Erdäpfelsalat.",
          "steht nicht im Text"
        ],
        [
          "Im Protokoll stehen auch Wörter aus dem Recht.",
          "falsch",
          "Wörter aus Recht und Verwaltung fehlen"
        ],
        [
          "Im Protokoll stehen mehr als hundert österreichische Wörter.",
          "falsch",
          "ein eigenes Protokoll mit 23 österreichischen Wörtern"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos con los que el texto cuenta lo que opinan otros, y el del «como si»",
        "targets": [
          "gehöre",
          "stärke",
          "nehme",
          "wohnte"
        ]
      }
    },
    {
      "id": "w-51b",
      "week": 51,
      "n": 100,
      "level": "C1",
      "emoji": "🎁",
      "title": "Ein Regal zum Geburtstag",
      "tema": "vida",
      "grammar": "los falsos amigos (Regal, Gymnasium, Rente, Firma, Notiz, Artist, brav) en una historia",
      "text": "Meine Freundin Sofía lernte Deutsch in Rosario, und zwar schnell. Ihr Geheimnis: Sie vertraute den Wörtern, die sie schon kannte. In Leipzig wurde das zu einem Abenteuer.\n\nEs begann mit Jonas' Geburtstag. Sofía schrieb in die Gruppe: «Ich bringe ein großes Regal mit!» Alle waren beeindruckt. Jonas räumte eine ganze Wand frei. Am Samstag stand sie mit einem kleinen Päckchen vor der Tür und verstand nicht, warum im Zimmer eine so große Lücke war.\n\nAuf der Arbeit sollte sie einen Vertrag unterschreiben. «Hier fehlt noch meine Firma», sagte sie. Der Chef erklärte ihr geduldig, die Firma sei schon da, sie sitze gerade darin.\n\nBeim Mittagessen erzählte sie, ihr Neffe gehe dreimal pro Woche ins Gymnasium. «Nur dreimal?», fragte eine Kollegin streng. «Und die anderen Tage?» – «Da ruht er sich aus.» Danach hielt man die argentinischen Schulen für sehr modern.\n\nEinmal schrieb ihr die Nachbarin: «Unser Hund ist brav.» Sofía ging eine Woche lang nur noch über den Hinterhof. Umgekehrt stellte sie Frau Yilmaz ihren Cousin als «Artist» vor. Er malt Landschaften. Frau Yilmaz wollte wissen, ob er auch auf dem Seil laufe und ob das nicht gefährlich sei.\n\nAm schönsten war die Sache mit der Rente. Sofía suchte ein Zimmer und fragte einen älteren Herrn am Telefon, wie hoch seine Rente sei. Es wurde still in der Leitung. «Das ist eine sehr persönliche Frage», sagte er schließlich. Dann nannte er ihr die Summe, und zwar auf den Cent genau. Sie sprachen eine Stunde. Das Zimmer war längst vergeben, aber sie bekam eine Einladung zum Kaffee.\n\nHeute führt Sofía ein kleines Heft. Auf der ersten Seite steht: «Notiz: keine Nachricht. Nur für mich.»\n\nJonas hat die Wand übrigens nie wieder zugestellt. Dort hängt jetzt, in einem Rahmen, das Geschenkpapier.",
      "gloss": {
        "geheimnis": "secreto",
        "vertraute": "confiaba en",
        "abenteuer": "aventura",
        "beeindruckt": "impresionados",
        "räumte": "(räumte frei: despejó)",
        "frei": "(räumte frei: despejó)",
        "päckchen": "paquetito",
        "lücke": "hueco",
        "geduldig": "con paciencia",
        "mittagessen": "almuerzo",
        "neffe": "sobrino",
        "streng": "severa",
        "ruht": "(ruht sich aus: descansa)",
        "hielt": "(hielt für: creyó que eran)",
        "argentinischen": "argentinas",
        "modern": "modernas",
        "hinterhof": "patio de atrás",
        "umgekehrt": "al revés",
        "cousin": "primo",
        "vor": "(stellte vor: presentó)",
        "malt": "pinta",
        "landschaften": "paisajes",
        "seil": "cuerda floja",
        "gefährlich": "peligroso",
        "leitung": "línea",
        "persönliche": "personal",
        "nannte": "dijo",
        "summe": "suma",
        "vergeben": "(war vergeben: ya estaba dado)",
        "längst": "hacía rato",
        "führt": "lleva",
        "heft": "cuaderno",
        "zugestellt": "tapado con muebles",
        "rahmen": "marco",
        "geschenkpapier": "papel de regalo",
        "gruppe": "grupo",
        "wörtern": "palabras",
        "übrigens": "por cierto",
        "genau": "(auf den Cent genau: con centavos)",
        "cent": "centavo",
        "still": "silencio",
        "sache": "asunto",
        "dreimal": "tres veces",
        "schließlich": "al final",
        "einladung": "invitación",
        "seite": "página",
        "nie": "nunca",
        "gerade": "justo",
        "danach": "después",
        "darin": "adentro",
        "erklärte": "explicó",
        "ganze": "entera",
        "wand": "pared",
        "lang": "durante",
        "jonas": "Jonas",
        "fehlt": "falta",
        "telefon": "teléfono",
        "herrn": "señor",
        "kannte": "conocía"
      },
      "questions": [
        [
          "¿Por qué Jonas despejó la pared?",
          [
            "porque esperaba una estantería",
            "porque se estaba por mudar",
            "porque quería pintar"
          ],
          "porque esperaba una estantería"
        ],
        [
          "¿Por qué Sofía evitaba al perro?",
          [
            "porque lo escuchó ladrar",
            "porque entendió que era furioso",
            "porque la había mordido"
          ],
          "porque entendió que era furioso"
        ],
        [
          "¿Qué le preguntó sin querer al señor del teléfono?",
          [
            "cuánto salía el alquiler",
            "cuántos años tenía",
            "cuánto cobraba de jubilación"
          ],
          "cuánto cobraba de jubilación"
        ]
      ],
      "vf": [
        [
          "Sofía hat Jonas ein Regal geschenkt.",
          "falsch",
          "Am Samstag stand sie mit einem kleinen Päckchen vor der Tür"
        ],
        [
          "Der Cousin von Sofía malt Landschaften.",
          "richtig"
        ],
        [
          "Sofía hat das Zimmer bekommen.",
          "falsch",
          "Das Zimmer war längst vergeben"
        ],
        [
          "Der ältere Herr lädt Sofía zum Kaffee ein.",
          "richtig"
        ],
        [
          "Der Hund der Nachbarin ist drei Jahre alt.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los falsos amigos",
        "targets": [
          "regal",
          "firma",
          "gymnasium",
          "brav",
          "artist",
          "rente",
          "notiz"
        ]
      }
    },
    {
      "id": "w-52",
      "week": 52,
      "n": 101,
      "level": "C1",
      "emoji": "🎙️",
      "title": "Zumutbar",
      "tema": "vida",
      "grammar": "repaso final: discurso indirecto con Konjunktiv I, irreales, pasiva y alternativas, conectores",
      "text": "Im März 1959 stand in Bonn eine 32-jährige Autorin vor Männern, die im Krieg das Augenlicht verloren hatten. Der Bund der Kriegsblinden verlieh jedes Jahr einen Preis für das beste Hörspiel, und diesmal ging er an Ingeborg Bachmann für «Der gute Gott von Manhattan». Man hätte eine höfliche Dankrede erwarten können. Stattdessen sprach sie über die Wahrheit.\n\nDer Schriftsteller, erklärte sie, ermutige die anderen zur Wahrheit; umgekehrt werde er von seinem Publikum ermutigt, das die Wahrheit von ihm fordere und wolle, dass ihm die Augen aufgehen. Ausgerechnet vor Blinden von offenen Augen zu reden, klingt taktlos. Es war das Gegenteil: Sie nahm ihre Zuhörer ernst. Dann fiel der Satz, der bis heute zitiert wird: «Die Wahrheit nämlich ist dem Menschen zumutbar.»\n\nDas Wort «zumutbar» verdient einen zweiten Blick. Es kommt aus der Sprache der Ämter: Ein Arbeitsweg von einer Stunde kann zumutbar sein. In «zumuten» steckt aber auch «Mut». Bachmann sagt nicht, die Wahrheit sei schön oder mache glücklich. Sie sagt nur, man könne sie ertragen.\n\nWelche Wahrheit war gemeint? Bachmann, 1926 in Klagenfurt geboren, war elf, als Hitlers Soldaten einmarschierten. Ihr Vater war schon Jahre früher in die NSDAP eingetreten. In ihrer Erzählung «Unter Mördern und Irren» trifft sich in Wien nach dem Krieg eine Männerrunde, zu der ehemalige Nazis gehören, aber auch Juden. An einem Abend fehlen zwei von ihnen, und bald schwärmen einige vom Krieg. Deutlicher lässt sich kaum zeigen, was Höflichkeit alles verdecken kann.\n\nDennoch ist dem Satz etwas entgegenzuhalten. Ist jede Wahrheit zu jeder Zeit zumutbar? Ein Arzt würde einwenden, es komme darauf an, wie man sie sage. Und wer seine Grobheit gern «Ehrlichkeit» nennt, der könnte glauben, Bachmann habe ihm die Erlaubnis dazu gegeben. Das hat sie nicht. Zumutbar ist die Wahrheit nur, wenn man sie zuerst sich selbst zumutet.\n\n1973 starb Bachmann in Rom, mit 47 Jahren. Trotz aller Fälle, Verben und Vorsilben haben Sie diesen Text bis hierher gelesen; vor einem Jahr hätten Sie es nicht gekonnt. Auch eine fremde Sprache ist eine Zumutung, und offensichtlich eine zumutbare.",
      "gloss": {
        "zumutbar": "exigible, que se le puede pedir a uno",
        "zumuten": "exigirle a alguien (algo difícil)",
        "zumutung": "exigencia, abuso",
        "augenlicht": "vista",
        "bund": "asociación",
        "kriegsblinden": "ciegos de guerra",
        "blinden": "ciegos",
        "verlieh": "otorgaba",
        "hörspiel": "radioteatro",
        "ermutige": "alienta",
        "taktlos": "falto de tacto",
        "ämter": "oficinas públicas",
        "mut": "coraje",
        "steckt": "se esconde",
        "einmarschierten": "entraron marchando",
        "mördern": "asesinos",
        "irren": "locos",
        "männerrunde": "grupo de hombres",
        "schwärmen": "(se) entusiasman (hablando de)",
        "verdecken": "tapar",
        "grobheit": "grosería",
        "ehrlichkeit": "sinceridad",
        "vorsilben": "prefijos",
        "juden": "judíos",
        "gemeint": "(war gemeint:) se quería decir",
        "wahrheit": "verdad",
        "blick": "mirada",
        "ehemalige": "antiguos, ex",
        "offensichtlich": "evidentemente",
        "umgekehrt": "a la inversa",
        "aufgehen": "(die Augen aufgehen:) se le abran los ojos",
        "gegenteil": "contrario",
        "eingetreten": "entrado (en un partido)",
        "erzählung": "cuento",
        "einwenden": "objetar",
        "ermutigt": "alentado",
        "nazis": "nazis"
      },
      "questions": [
        [
          "¿Por qué obra le dieron el premio a Bachmann?",
          [
            "por un cuento sobre Viena",
            "por un libro de poemas",
            "por una obra de radioteatro"
          ],
          "por una obra de radioteatro"
        ],
        [
          "¿Qué muestra la escena de «Unter Mördern und Irren»?",
          [
            "que la cortesía tapa lo que algunos piensan",
            "que en Viena ya nadie habla de la guerra",
            "que los judíos y los nazis se hicieron amigos"
          ],
          "que la cortesía tapa lo que algunos piensan"
        ],
        [
          "¿Qué condición pone el texto para la frase de Bachmann?",
          [
            "exigírsela primero a los demás",
            "exigírsela primero a uno mismo",
            "decirla solo a quien la pide"
          ],
          "exigírsela primero a uno mismo"
        ]
      ],
      "vf": [
        [
          "Bachmanns Vater war schon in der NSDAP, bevor Hitlers Soldaten einmarschierten.",
          "richtig"
        ],
        [
          "Das Wort «zumutbar» kommt aus der Kirche.",
          "falsch",
          "Es kommt aus der Sprache der Ämter"
        ],
        [
          "Bachmann war noch ein Kind, als Hitlers Soldaten kamen.",
          "richtig"
        ],
        [
          "Nach der Rede stellten die Zuhörer viele Fragen.",
          "steht nicht im Text"
        ],
        [
          "Bachmann hat später noch andere Hörspiele geschrieben.",
          "steht nicht im Text"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos en Konjunktiv I (lo que dice otro: sei, habe, könne…)",
        "targets": [
          "ermutige",
          "werde",
          "fordere",
          "wolle",
          "sei",
          "mache",
          "könne",
          "komme",
          "sage",
          "habe"
        ]
      }
    },
    {
      "id": "w-52b",
      "week": 52,
      "n": 102,
      "level": "C1",
      "emoji": "🎓",
      "title": "Fünfzehn Minuten",
      "tema": "vida",
      "grammar": "todo junto: estilo indirecto, irreales, conectores, pasiva y partículas",
      "text": "Um 13:20 Uhr sitzt Martín auf einem Flur, der nach Putzmittel riecht, und wiederholt im Kopf einen Satz: «Meines Erachtens überwiegen die Vorteile.» Neben ihm sitzt eine Frau aus Vietnam und isst einen Apfel, ohne ein Geräusch zu machen. Um 13:35 Uhr ist er dran. Mündliche Prüfung, C1.\n\nVor neun Jahren sagte er in Buenos Aires seinen ersten deutschen Satz: «Ich bin Martín.» Danach kam lange nichts. Hätte man ihm damals erzählt, dass er eines Tages freiwillig über Vor- und Nachteile von Selbstbedienungskassen sprechen würde, hätte er das Fenster geöffnet und wäre gegangen.\n\nDrinnen sitzen zwei Prüferinnen. Die eine lächelt, die andere schreibt, noch bevor er etwas gesagt hat. Das Thema wird gezogen: «Sollte man Dinge, die man nicht versteht, trotzdem unterschreiben?»\n\nEinerseits, beginnt Martín. Und dann passiert es: Das Wort ist weg. Nicht irgendeins, sondern das, worauf der ganze Satz gebaut war. Früher wäre er rot geworden. Früher hätte er «Entschuldigung» gesagt, vielleicht dreimal.\n\n«Mir fehlt gerade ein Wort», sagt er. «Es ist das Gegenteil von Vertrauen, aber freundlicher.»\n\n«Vorsicht?», fragt die Prüferin, die schreibt. Sie hat aufgehört zu schreiben.\n\n«Vorsicht! Genau.» Und plötzlich ist es keine Prüfung mehr. Er erzählt von einem Mietvertrag, den er unterschrieben hatte, ohne das Kleingedruckte zu lesen, und davon, wie er deshalb zwei Jahre lang jeden zweiten Samstag die Treppe putzen musste. Die Prüferin lacht. Das ist im Protokoll nicht vorgesehen.\n\nNach fünfzehn Minuten ist es vorbei. Man teile ihm das Ergebnis schriftlich mit, heißt es, es könne sechs Wochen dauern.\n\nAuf dem Flur steht die Frau aus Vietnam auf. «Wie war's denn?», fragt sie.\n\nMartín überlegt. Er könnte sagen, es sei gut gelaufen. Er könnte sagen, er habe ein Wort vergessen.\n\n«Ach», sagt er, «wir haben uns eigentlich nur unterhalten.»\n\nErst auf der Straße merkt er, was er da gesagt hat. Und dass er es nicht vorher geübt hatte.",
      "gloss": {
        "flur": "pasillo",
        "putzmittel": "producto de limpieza",
        "riecht": "huele",
        "kopf": "cabeza",
        "überwiegen": "pesan más",
        "geräusch": "ruido",
        "dran": "(ist dran: le toca)",
        "mündliche": "oral",
        "vietnam": "Vietnam",
        "damals": "en ese entonces",
        "freiwillig": "por su voluntad",
        "nachteile": "desventajas",
        "vorteile": "ventajas",
        "vor": "delante de, hace (Vor- und Nachteile: ventajas y desventajas)",
        "selbstbedienungskassen": "cajas de autoservicio",
        "drinnen": "adentro",
        "prüferinnen": "examinadoras",
        "prüferin": "examinadora",
        "lächelt": "sonríe",
        "gezogen": "sorteado",
        "dinge": "cosas",
        "irgendeins": "una cualquiera",
        "gebaut": "construida",
        "dreimal": "tres veces",
        "gegenteil": "contrario",
        "vertrauen": "confianza",
        "vorsicht": "cuidado, cautela",
        "aufgehört": "dejado",
        "treppe": "escalera",
        "putzen": "limpiar",
        "vorgesehen": "previsto",
        "vorbei": "terminado",
        "schriftlich": "por escrito",
        "gelaufen": "(es sei gut gelaufen: que había salido bien)",
        "unterhalten": "charlado",
        "geübt": "practicado",
        "wiederholt": "repite",
        "satz": "frase",
        "eines": "(eines Tages: un día)",
        "plötzlich": "de repente",
        "fehlt": "falta",
        "wort": "palabra",
        "worauf": "sobre la que",
        "kleingedruckte": "letra chica",
        "merkt": "se da cuenta",
        "erst": "recién",
        "vorher": "antes",
        "war's": "(wie war's: cómo fue)",
        "s": "(wie war's: cómo fue)",
        "ach": "ah",
        "passiert": "pasa",
        "ganze": "toda",
        "genau": "exacto",
        "minuten": "minutos",
        "mietvertrag": "contrato de alquiler",
        "davon": "de eso",
        "lang": "durante",
        "gerade": "justo ahora",
        "weg": "(ist weg: no está)",
        "thema": "tema",
        "prüfung": "examen",
        "deutschen": "alemana",
        "deshalb": "por eso",
        "gegangen": "ido"
      },
      "questions": [
        [
          "¿Qué hace Martín cuando se le va la palabra?",
          [
            "pide perdón tres veces",
            "la explica con otras",
            "cambia de tema"
          ],
          "la explica con otras"
        ],
        [
          "¿Qué señal hay de que dejó de ser un examen?",
          [
            "le permiten usar el diccionario",
            "termina antes de los quince minutos",
            "la examinadora deja de escribir y se ríe"
          ],
          "la examinadora deja de escribir y se ríe"
        ],
        [
          "¿De qué se da cuenta en la calle?",
          [
            "de que habló sin haberlo preparado",
            "de que la palabra era otra",
            "de que se dejó algo en el pasillo"
          ],
          "de que habló sin haberlo preparado"
        ]
      ],
      "vf": [
        [
          "Martín hat vor neun Jahren angefangen, Deutsch zu lernen.",
          "richtig"
        ],
        [
          "Eine Prüferin hilft Martín mit dem Wort.",
          "richtig"
        ],
        [
          "Das Ergebnis bekommt Martín sofort.",
          "falsch",
          "es könne sechs Wochen dauern"
        ],
        [
          "Die Frau aus Vietnam wohnt in Berlin.",
          "steht nicht im Text"
        ],
        [
          "Martín hatte den Mietvertrag genau gelesen.",
          "falsch",
          "ohne das Kleingedruckte zu lesen"
        ]
      ],
      "hunt": {
        "label": "Tocá los verbos que imaginan o que cuentan lo que dijo otro",
        "targets": [
          "hätte",
          "würde",
          "wäre",
          "teile",
          "könne",
          "könnte",
          "sei",
          "habe"
        ]
      }
    }
  ];

  var VF_OPTIONS = ["richtig", "falsch", "steht nicht im Text"];
  var api = { TESTI: TESTI, VF_OPTIONS: VF_OPTIONS };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.LettureSettimana = api;
})(typeof window !== "undefined" ? window : globalThis);
