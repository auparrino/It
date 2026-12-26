/* Tramo C1: generado por tools/lib/build_tramo.js a partir de tools/de/tramo/.
   No editar a mano: editá los JSON de cada semana y corré npm run build. */
(function (root) {
  "use strict";
  root.TRAMO_DATA = {
 "series": {
  "id": "lunga",
  "name": "Lange Texte",
  "emoji": "📰",
  "blurb": "De la semana 27 en adelante, textos largos de géneros reales (reportaje, comentario, ensayo, cuento, artículo), con las preguntas en alemán como en el examen de C1."
 },
 "names": {
  "ascolto": "Lange Hörtexte",
  "breve": "Kurze Hörtexte"
 },
 "GENRES": {
  "formeller_brief": {
   "name": "Formeller Brief",
   "paragraphs": 3,
   "registro": "formal",
   "open": [
    "sehr geehrte"
   ],
   "close": [
    "mit freundlichen grüßen"
   ],
   "openHint": "Sehr geehrte Frau …, Sehr geehrte Damen und Herren,",
   "closeHint": "Mit freundlichen Grüßen + firma",
   "hint": "Siempre con *Sie*: asunto, qué pasó, qué pedís y hasta cuándo, cierre y firma.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "Para pedir, reclamar o proponer algo a alguien que no conocés: una empresa, una oficina, una escuela. Se escribe de *Sie*, sin exclamaciones y sin pedir perdón por escribir.",
     "list": [
      [
       "Sehr geehrte Damen und Herren,",
       "si no sabés quién lo lee"
      ],
      [
       "Sehr geehrte Frau Klein,",
       "si sabés el nombre"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "Una idea por párrafo. Después de la coma del saludo se sigue en minúscula.",
     "list": [
      [
       "Betreff: Bestellung 48-1207",
       "el asunto: de qué se trata, sin verbo"
      ],
      [
       "am 2. März habe ich bei Ihnen …",
       "qué pasó, con fecha"
      ],
      [
       "Leider musste ich feststellen, dass …",
       "el problema"
      ],
      [
       "Ich bitte Sie daher, … bis zum …",
       "qué pedís y hasta cuándo"
      ],
      [
       "Mit freundlichen Grüßen",
       "cierre, sin coma"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "Fórmulas que sirven tal cual.",
     "list": [
      [
       "ich wende mich an Sie, weil …",
       "me dirijo a usted porque…"
      ],
      [
       "Hiermit beantrage ich …",
       "por la presente solicito…"
      ],
      [
       "Leider muss ich Ihnen mitteilen, dass …",
       "lamento informarle que…"
      ],
      [
       "Das entspricht nicht unserer Vereinbarung.",
       "no es lo que acordamos"
      ],
      [
       "Ich bitte Sie, mir … zu erstatten.",
       "le pido que me devuelva…"
      ],
      [
       "Ich fordere Sie auf, … zu + infinitivo",
       "lo intimo a…"
      ],
      [
       "Sollte ich bis dahin nichts von Ihnen hören, …",
       "si para entonces no tengo noticias…"
      ],
      [
       "Für eine baldige Antwort wäre ich Ihnen dankbar.",
       "le agradecería una pronta respuesta"
      ],
      [
       "In der Anlage finden Sie …",
       "adjunto encontrará…"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Sehr geehrter Herr Schulte,",
       "saludo con nombre"
      ],
      [
       "am 6. Mai war Ihr Techniker bei mir.",
       "el hecho, con fecha"
      ],
      [
       "Die Reparatur war jedoch nicht nötig, denn das Gerät funktioniert wieder.",
       "el problema, sin insultar"
      ],
      [
       "Ich bitte Sie, mir die 79 Euro bis zum 30. Mai zu erstatten.",
       "pedido concreto + plazo"
      ],
      [
       "Mit freundlichen Grüßen, Martín Pereyra",
       "cierre y firma"
      ]
     ]
    }
   ]
  },
  "mail_informell": {
   "name": "Informelle Mail",
   "paragraphs": 3,
   "registro": "informal",
   "open": [
    "(^|\\n)(liebe|lieber|hallo|hi)\\b"
   ],
   "close": [
    "\\b(deine?|bis bald|liebe grüße|viele grüße|umarme|schreib mir|ruf mich)\\b"
   ],
   "openHint": "Liebe …, Lieber …, Hallo …",
   "closeHint": "Viele Grüße, Bis bald, Deine …",
   "hint": "Con *du*, cercano pero en párrafos: saludo, motivo, desarrollo, una pregunta para el otro y despedida.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "A un amigo o a un familiar. Se escribe de *du*, casi como se habla, pero en párrafos. Acá sí van *ja, doch, mal, eigentlich*: sin ellas suena frío.",
     "list": [
      [
       "Liebe Jana, / Lieber Tom,",
       "a una mujer / a un varón"
      ],
      [
       "Hallo zusammen,",
       "a varios"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "Primero el otro, después vos, al final una pregunta que invite a contestar.",
     "list": [
      [
       "Wie geht's dir? Danke für deine Mail!",
       "el otro primero"
      ],
      [
       "Du glaubst nicht, was mir passiert ist.",
       "entrar en tema"
      ],
      [
       "Zuerst … Dann … Am Ende …",
       "contar en orden"
      ],
      [
       "Und du? Was meinst du?",
       "devolver la pelota"
      ],
      [
       "Bis bald! Deine Paula",
       "despedida"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "Para sonar cercano.",
     "list": [
      [
       "Ich muss dir unbedingt etwas erzählen.",
       "tengo que contarte algo"
      ],
      [
       "Stell dir vor, …",
       "imaginate"
      ],
      [
       "Übrigens, …",
       "a propósito"
      ],
      [
       "Ehrlich gesagt …",
       "la verdad"
      ],
      [
       "Das kannst du dir ja vorstellen.",
       "ya te imaginás"
      ],
      [
       "Mach dir keine Sorgen.",
       "no te preocupes"
      ],
      [
       "An deiner Stelle würde ich …",
       "yo en tu lugar…"
      ],
      [
       "Meld dich mal!",
       "¡escribime!"
      ],
      [
       "Ich drücke dir die Daumen.",
       "te cruzo los dedos"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Lieber Tom,",
       "saludo"
      ],
      [
       "wie war dein Urlaub? Ich hoffe, du bist gut erholt.",
       "el otro primero"
      ],
      [
       "Stell dir vor, ich habe gestern Frau Weber getroffen! Sie ist ja jetzt Bürgermeisterin.",
       "la novedad, con *ja*"
      ],
      [
       "Hast du am Samstag Zeit? Wir könnten mal wieder kochen.",
       "propuesta, con *mal*"
      ],
      [
       "Viele Grüße, dein Lucas",
       "despedida"
      ]
     ]
    }
   ]
  },
  "leserbrief": {
   "name": "Leserbrief",
   "paragraphs": 3,
   "registro": "formal",
   "open": [
    "sehr geehrte"
   ],
   "close": [
    "mit freundlichen grüßen"
   ],
   "openHint": "Sehr geehrte Redaktion,",
   "closeHint": "Mit freundlichen Grüßen + firma",
   "hint": "Se responde a un artículo o a un hecho: nombralo, tomá posición, argumentá y cerrá con una propuesta o una pregunta.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "Le contestás a un diario o a una revista. Le hablás a la redacción, pero te leen los otros lectores: hay que decir a qué respondés y qué pensás.",
     "list": [
      [
       "Sehr geehrte Redaktion,",
       "destinatario"
      ],
      [
       "zustimmen, widersprechen, ergänzen, vorschlagen",
       "para qué se escribe"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "Corto: tres o cuatro párrafos. Se concede algo antes de discrepar.",
     "list": [
      [
       "mit Interesse habe ich Ihren Artikel «…» gelesen.",
       "a qué respondés"
      ],
      [
       "Ich stimme dem Autor nur zum Teil zu.",
       "tu posición"
      ],
      [
       "Bei uns im Viertel sieht man das jeden Tag: …",
       "un ejemplo tuyo"
      ],
      [
       "Deshalb schlage ich vor, …",
       "la propuesta"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "Para tomar posición sin gritar.",
     "list": [
      [
       "Ich kann dem Autor nur zustimmen.",
       "coincido"
      ],
      [
       "In einem Punkt muss ich widersprechen.",
       "en algo discrepo"
      ],
      [
       "Es stimmt zwar, dass …, aber …",
       "es cierto que… pero…"
      ],
      [
       "Dabei wird oft vergessen, dass …",
       "se suele olvidar que…"
      ],
      [
       "Aus eigener Erfahrung weiß ich, dass …",
       "por experiencia sé que…"
      ],
      [
       "Das mag sein. Trotzdem …",
       "puede ser; igual…"
      ],
      [
       "Meiner Meinung nach …",
       "en mi opinión (y después, el verbo)"
      ],
      [
       "Es wäre wünschenswert, dass …",
       "sería deseable que…"
      ],
      [
       "Was fehlt, ist …",
       "lo que falta es…"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Sehr geehrte Redaktion,",
       "saludo"
      ],
      [
       "in Ihrem Artikel über das Freibad fehlt ein Argument.",
       "referencia y posición"
      ],
      [
       "Es stimmt zwar, dass die Reparatur teuer ist. Aber wo sollen die Kinder schwimmen lernen?",
       "concede y discrepa"
      ],
      [
       "Ich schlage vor, die Schulen an den Kosten zu beteiligen.",
       "propuesta"
      ],
      [
       "Mit freundlichen Grüßen, Nora Paz",
       "cierre"
      ]
     ]
    }
   ]
  },
  "forumsbeitrag": {
   "name": "Forumsbeitrag",
   "paragraphs": 3,
   "hint": "La tarea clásica del C1: decir de qué se habla, dar tu opinión con razones, contar algo tuyo y comparar. El registro es cuidado, aunque se tutee.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "La tarea más típica del C1: una pregunta para discutir y tu aporte. Se escribe para gente que no conocés, con cuidado pero en primera persona.",
     "list": [
      [
       "Hallo zusammen,",
       "saludo, optativo"
      ],
      [
       "Meinung, Gründe, Beispiel, Vergleich, Vorschlag",
       "los cinco ingredientes"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "Respondé todos los puntos de la consigna y enlazalos: el que corrige los va tildando.",
     "list": [
      [
       "Die Frage ist nicht neu, aber …",
       "entrar en tema"
      ],
      [
       "Ich bin der Ansicht, dass …",
       "la opinión"
      ],
      [
       "Dafür spricht vor allem, dass …",
       "la razón más fuerte"
      ],
      [
       "Ich habe selbst erlebt, wie …",
       "la experiencia"
      ],
      [
       "Bei uns ist es anders: …",
       "la comparación"
      ],
      [
       "Vielleicht könnte man …",
       "la propuesta"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "Para enlazar una idea con otra.",
     "list": [
      [
       "Einerseits … andererseits …",
       "por un lado… por el otro…"
      ],
      [
       "Nicht nur …, sondern auch …",
       "no solo… sino también…"
      ],
      [
       "Im Vergleich zu …",
       "en comparación con…"
      ],
      [
       "Ein gutes Beispiel dafür ist …",
       "un buen ejemplo es…"
      ],
      [
       "Das liegt daran, dass …",
       "se debe a que…"
      ],
      [
       "Im Gegensatz dazu …",
       "en cambio…"
      ],
      [
       "Daraus schließe ich, dass …",
       "de ahí concluyo que…"
      ],
      [
       "Ich kann nachvollziehen, dass …",
       "entiendo que…"
      ],
      [
       "Was mich betrifft, …",
       "en lo que a mí respecta…"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Ob man allein oder zusammen besser lernt, hängt vom Typ ab.",
       "la pregunta, con tu matiz"
      ],
      [
       "Ich bin der Ansicht, dass eine Gruppe hilft.",
       "opinión"
      ],
      [
       "Das liegt daran, dass man anderen etwas erklären muss.",
       "razón"
      ],
      [
       "Als ich Deutsch lernte, haben wir uns jeden Montag getroffen.",
       "experiencia"
      ],
      [
       "Vielleicht könnte der Kurs feste Gruppen bilden.",
       "propuesta"
      ]
     ]
    }
   ]
  },
  "eroerterung": {
   "name": "Erörterung",
   "paragraphs": 4,
   "registro": "formal",
   "hint": "Presentación y tesis, argumentos con ejemplos, una objeción con su respuesta y una conclusión que no repita: que diga qué se sigue.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "Un texto que piensa: hay una pregunta que se puede contestar de más de una manera y vos llevás al lector hasta tu respuesta.",
     "list": [
      [
       "These, Argument, Beispiel, Einwand, Schluss",
       "las piezas"
      ],
      [
       "man, es, lässt sich",
       "poco «ich»: convence el argumento"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "Cuatro o cinco párrafos. El mejor argumento va último: es el que queda.",
     "list": [
      [
       "Die Frage, ob …, wird heftig diskutiert.",
       "presentación"
      ],
      [
       "Im Folgenden soll gezeigt werden, dass …",
       "la tesis"
      ],
      [
       "Zunächst … Darüber hinaus … Entscheidend ist jedoch …",
       "argumentos, de menor a mayor"
      ],
      [
       "Dagegen lässt sich einwenden, dass …",
       "la objeción"
      ],
      [
       "Zusammenfassend lässt sich sagen, dass …",
       "la conclusión"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "El andamio del texto.",
     "list": [
      [
       "Dafür spricht, dass …",
       "a favor está que…"
      ],
      [
       "Dagegen spricht, dass …",
       "en contra está que…"
      ],
      [
       "Dies zeigt sich zum Beispiel daran, dass …",
       "se ve por ejemplo en que…"
      ],
      [
       "Zwar …, jedoch …",
       "si bien… sin embargo…"
      ],
      [
       "Dieser Einwand ist berechtigt, er übersieht aber …",
       "la objeción es válida, pero pasa por alto…"
      ],
      [
       "Hinzu kommt, dass …",
       "a eso se suma que…"
      ],
      [
       "Man darf nicht vergessen, dass …",
       "no hay que olvidar que…"
      ],
      [
       "Daraus folgt, dass …",
       "de esto se sigue que…"
      ],
      [
       "Es bleibt die Frage, ob …",
       "queda la pregunta de si…"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Sollte man Handys in der Schule verbieten?",
       "la pregunta"
      ],
      [
       "Vieles spricht dafür: Ohne Handy sind die Pausen lauter, aber lebendiger.",
       "un argumento, con imagen"
      ],
      [
       "Dagegen lässt sich einwenden, dass Schüler den Umgang damit lernen müssen.",
       "la objeción"
      ],
      [
       "Das stimmt, gelingt aber besser im Unterricht als in der Pause.",
       "la respuesta"
      ],
      [
       "Ein Verbot in den Pausen ist daher sinnvoll, ein völliges nicht.",
       "conclusión con matiz"
      ]
     ]
    }
   ]
  },
  "zusammenfassung": {
   "name": "Zusammenfassung",
   "paragraphs": 3,
   "registro": "formal",
   "hint": "Las ideas principales con tus palabras y en orden, sin opinar. De quién es cada idea se dice con *laut*, *zufolge* o el Konjunktiv I.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "Contar un texto a quien no lo leyó. No se opina, no se copia y no se agrega nada: quien lee tiene que poder ahorrarse el original.",
     "list": [
      [
       "Präsens",
       "el tiempo del resumen, aunque el texto cuente el pasado"
      ],
      [
       "laut, zufolge, Konjunktiv I",
       "para que se vea de quién es la idea"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "En la primera oración, el tema y la fuente. Después, el orden de las ideas y no el de las oraciones.",
     "list": [
      [
       "Der Text handelt von … / beschäftigt sich mit …",
       "tema"
      ],
      [
       "Der Autor vertritt die These, dass …",
       "la idea central"
      ],
      [
       "Als Beispiel nennt er …",
       "un ejemplo, el mejor"
      ],
      [
       "Allerdings räumt er ein, dass …",
       "la salvedad"
      ],
      [
       "Der Text kommt zu dem Schluss, dass …",
       "cierre"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "Verbos y giros para no decir siempre *er sagt*.",
     "list": [
      [
       "Der Artikel geht der Frage nach, ob …",
       "el artículo se pregunta si…"
      ],
      [
       "Laut der Autorin …",
       "según la autora"
      ],
      [
       "Studien zufolge …",
       "según los estudios (detrás del sustantivo)"
      ],
      [
       "Er weist darauf hin, dass …",
       "señala que…"
      ],
      [
       "Sie betont, dass …",
       "subraya que…"
      ],
      [
       "Als Beleg dient …",
       "como prueba se usa…"
      ],
      [
       "Im Gegensatz dazu …",
       "por el contrario…"
      ],
      [
       "Anschließend geht der Text auf … ein.",
       "después el texto trata…"
      ],
      [
       "Abschließend wird … gefordert.",
       "por último se pide…"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Der Text beschäftigt sich mit der Vier-Tage-Woche.",
       "tema, en presente"
      ],
      [
       "Der Autor vertritt die These, dass sie einen Versuch wert ist.",
       "idea central"
      ],
      [
       "Als Beleg dient der freie Samstag, der ebenfalls lange als unmöglich galt.",
       "el mejor ejemplo"
      ],
      [
       "Allerdings räumt er ein, dass in der Pflege Personal fehlt.",
       "la salvedad"
      ]
     ]
    }
   ]
  },
  "bericht": {
   "name": "Bericht",
   "paragraphs": 3,
   "title": true,
   "registro": "formal",
   "hint": "Un título en la primera línea; qué, quién, cuándo y dónde en el primer párrafo; después los detalles, y lo que dijo cada uno en discurso indirecto.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "Informar: qué pasó, sin opinar. El lector tiene que saber lo principal aunque lea solo el primer párrafo.",
     "list": [
      [
       "Wer? Was? Wann? Wo? Warum?",
       "las preguntas del primer párrafo"
      ],
      [
       "er sagte, das sei …",
       "lo que dijo otro, en Konjunktiv I"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "De lo más importante a lo menos. El título, sin punto.",
     "list": [
      [
       "Ein Plan für das Freibad",
       "título corto"
      ],
      [
       "Am Dienstagabend diskutierten …",
       "cuándo, quién, qué"
      ],
      [
       "Die Bürgermeisterin erklärte, …",
       "una voz"
      ],
      [
       "Dagegen meinte …",
       "la otra"
      ],
      [
       "Entschieden wird im November.",
       "cómo sigue"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "Para contar lo que dicen otros.",
     "list": [
      [
       "Er erklärte, er habe …",
       "explicó que él…"
      ],
      [
       "Sie betonte, es gehe um …",
       "subrayó que se trata de…"
      ],
      [
       "Nach Angaben der Polizei …",
       "según la policía"
      ],
      [
       "Wie … mitteilte, …",
       "según informó…"
      ],
      [
       "Rund dreihundert Personen nahmen teil.",
       "participaron unas…"
      ],
      [
       "Zu Beginn … Anschließend … Zum Schluss …",
       "al principio… después… al final…"
      ],
      [
       "Umstritten ist, ob …",
       "se discute si…"
      ],
      [
       "Bisher ist unklar, …",
       "por ahora no está claro…"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Schule sammelt 611 Unterschriften",
       "título"
      ],
      [
       "Am Dienstag hat eine Schülerin im Rathaus einen Plan für das Freibad vorgestellt.",
       "lo principal"
      ],
      [
       "Man könne das Bad gemeinsam führen, sagte sie.",
       "su voz, en Konjunktiv I"
      ],
      [
       "Die Stadt will den Vorschlag bis November prüfen.",
       "cómo sigue"
      ]
     ]
    }
   ]
  },
  "rezension": {
   "name": "Rezension",
   "paragraphs": 4,
   "title": true,
   "hint": "Un título; de qué trata (sin contar el final), lo que está bien y lo que no, con ejemplos, y a quién se la recomendás.",
   "ficha": [
    {
     "h": "Wozu?",
     "p": "Ayudar a otro a decidir si vale la pena. Se cuenta poco y se valora con ejemplos: «me gustó» solo no le sirve a nadie.",
     "list": [
      [
       "Inhalt, Stärken, Schwächen, Empfehlung",
       "las cuatro partes"
      ],
      [
       "ohne das Ende zu verraten",
       "sin contar el final"
      ]
     ]
    },
    {
     "h": "Aufbau",
     "p": "El argumento, en presente y en pocas líneas.",
     "list": [
      [
       "Ein Mann, ein Bild, ein Zettel",
       "título que dé ganas"
      ],
      [
       "Die Geschichte spielt in …",
       "dónde"
      ],
      [
       "Im Mittelpunkt steht …",
       "de quién se trata"
      ],
      [
       "Besonders gelungen ist …",
       "lo mejor, con un ejemplo"
      ],
      [
       "Weniger überzeugt hat mich …",
       "lo flojo"
      ],
      [
       "Empfehlen würde ich das Buch allen, die …",
       "para quién es"
      ]
     ]
    },
    {
     "h": "Redemittel",
     "p": "Para valorar con precisión.",
     "list": [
      [
       "Der Roman handelt von …",
       "la novela trata de…"
      ],
      [
       "Die Figuren wirken lebendig.",
       "los personajes parecen vivos"
      ],
      [
       "Die Handlung ist spannend / vorhersehbar.",
       "la trama es atrapante / previsible"
      ],
      [
       "Die Sprache ist knapp und genau.",
       "el lenguaje es sobrio y preciso"
      ],
      [
       "Was mich gestört hat, ist …",
       "lo que me molestó es…"
      ],
      [
       "Trotz dieser Schwächen …",
       "a pesar de esos puntos flojos…"
      ],
      [
       "Es lohnt sich, … zu lesen.",
       "vale la pena leer…"
      ],
      [
       "Wer … mag, wird … lieben.",
       "a quien le guste… le va a encantar…"
      ]
     ]
    },
    {
     "h": "Beispiel mit Anmerkungen",
     "p": "Corto y completo: a la derecha, qué hace cada parte.",
     "model": [
      [
       "Leise und stark",
       "título"
      ],
      [
       "Im Mittelpunkt steht ein Nachtwächter kurz vor der Rente.",
       "de qué trata"
      ],
      [
       "Besonders gelungen ist die Sprache: Man hört den Wasserhahn tropfen.",
       "lo bueno, con ejemplo"
      ],
      [
       "Weniger überzeugt hat mich der Brief des Kindes.",
       "lo flojo"
      ],
      [
       "Es lohnt sich trotzdem, die Geschichte zu lesen.",
       "recomendación"
      ]
     ]
    }
   ]
  }
 },
 "CONNETTIVI": [
  "außerdem",
  "allerdings",
  "jedoch",
  "dennoch",
  "trotzdem",
  "deshalb",
  "deswegen",
  "daher",
  "folglich",
  "obwohl",
  "während",
  "einerseits",
  "andererseits",
  "erstens",
  "zweitens",
  "drittens",
  "zwar",
  "dagegen",
  "hingegen",
  "zum beispiel",
  "schließlich",
  "zunächst",
  "anschließend",
  "insgesamt",
  "zusammenfassend",
  "abschließend",
  "stattdessen",
  "sondern",
  "sowohl",
  "weder",
  "nachdem",
  "sobald",
  "seitdem",
  "damals",
  "dabei",
  "dafür",
  "denn",
  "weil",
  "darum",
  "infolge",
  "aufgrund",
  "trotz",
  "demnach",
  "übrigens",
  "später",
  "zuerst",
  "dann",
  "daraus",
  "ebenso",
  "ebenfalls",
  "bisher",
  "immerhin",
  "vor allem",
  "insbesondere"
 ],
 "SETTIMANE": [
  {
   "week": 27,
   "level": "B2",
   "lettura": {
    "title": "Hier wird nichts weggeworfen",
    "emoji": "🔧",
    "genre": "Reportage",
    "grammar": "pasiva: wird repariert, wurde gefunden",
    "text": "Samstag, kurz vor zehn, vor einer alten Schule in Leipzig. Die Tür ist noch zu, aber die Schlange reicht schon bis zur Straße. Eine Frau trägt einen Toaster im Arm wie ein Baby. Hinter ihr steht ein Junge mit einem Roboter, dem ein Bein fehlt. Um Punkt zehn wird aufgeschlossen.\n\nIm Repair-Café von Ingrid Paulsen wird seit neun Jahren einmal im Monat repariert, was sonst im Müll landen würde. Bezahlt wird nichts, aber auf der Theke steht eine Kaffeekasse. «Wir sind keine Werkstatt», sagt Paulsen, 71, früher Physiklehrerin. «Bei uns wird nicht für die Leute gearbeitet, sondern mit ihnen.» Wer etwas bringt, bleibt am Tisch sitzen, hält die Lampe und lernt, wie eine Schraube heißt.\n\nAn Tisch drei wird gerade der Toaster geöffnet. Daran sitzt Karim, 24, der Maschinenbau studiert. Er findet das Problem in zwei Minuten: ein Kabel, kaum länger als ein Finger. Es kostet vierzig Cent. «Das Schwierige ist nicht die Reparatur», sagt er. «Das Schwierige ist, das Ding aufzubekommen.» Viele Geräte werden heute geklebt statt geschraubt. Oft werden auch Schrauben benutzt, für die man einen besonderen Schlüssel braucht. Karim hat inzwischen einen ganzen Koffer davon.\n\nNicht alles kann gerettet werden. Auf einer Liste an der Wand wird genau notiert, was gebracht und was repariert wurde. Im letzten Jahr waren es 412 Geräte, 268 davon funktionieren wieder. Die anderen werden zerlegt, und was noch gut ist, kommt in bunte Kisten. Aus einem toten Mixer ist so schon der Motor für eine kleine Eisenbahn geworden.\n\nDer Junge mit dem Roboter muss lange warten. Dann wird das fehlende Bein mit einem 3D-Drucker neu gemacht, in Grün, weil es kein Grau mehr gibt. Er findet das Grün besser. Seine Mutter hatte ihm eigentlich schon einen neuen Roboter versprochen. «Den brauche ich jetzt nicht», sagt er, und es klingt fast ein bisschen enttäuscht.\n\nUm eins wird abgeschlossen und der Boden gefegt. Hat das alles einen Sinn, wenn jeden Tag Tonnen von neuen Geräten verkauft werden? Paulsen zuckt mit den Schultern. «Die Welt wird hier nicht gerettet», sagt sie. «Aber der Toaster schon.»",
    "gloss": {
     "schlange": "fila, cola de gente",
     "aufgeschlossen": "abierto con llave",
     "landen": "(im Müll landen) terminar en la basura",
     "theke": "mostrador",
     "kaffeekasse": "la lata para dejar plata del café",
     "werkstatt": "taller",
     "schraube": "tornillo",
     "maschinenbau": "ingeniería mecánica",
     "geklebt": "pegados",
     "geschraubt": "atornillados",
     "notiert": "anotado",
     "gerettet": "salvado",
     "zerlegt": "desarmados",
     "kisten": "cajas",
     "mixer": "licuadora",
     "fehlende": "que falta",
     "versprochen": "prometido",
     "enttäuscht": "decepcionado",
     "abgeschlossen": "cerrado con llave",
     "gefegt": "barrido",
     "zuckt": "(mit den Schultern zucken) encogerse de hombros"
    },
    "questions": [
     [
      "Was ist im Repair-Café anders als in einer Werkstatt?",
      [
       "Es gibt nur neue Teile",
       "Die Besucher helfen selbst mit",
       "Die Reparatur dauert mehrere Wochen",
       "Man muss vorher anrufen"
      ],
      "Die Besucher helfen selbst mit"
     ],
     [
      "Was findet Karim am schwierigsten?",
      [
       "Die Geräte zu öffnen",
       "Die Teile zu bezahlen",
       "Das Problem zu finden",
       "Mit den Leuten zu sprechen"
      ],
      "Die Geräte zu öffnen"
     ],
     [
      "Was passiert mit Geräten, die nicht mehr zu retten sind?",
      [
       "Man nimmt sie auseinander",
       "Man verbrennt sie",
       "Man verkauft sie billig an Studenten",
       "Man schickt sie zurück"
      ],
      "Man nimmt sie auseinander"
     ],
     [
      "Warum ist der Junge «fast ein bisschen enttäuscht»?",
      [
       "Niemand konnte ihm helfen",
       "Er bekommt nun keinen neuen Roboter",
       "Er musste zu lange warten",
       "Das neue Bein hat die falsche Farbe"
      ],
      "Er bekommt nun keinen neuen Roboter"
     ],
     [
      "Was will Paulsen mit ihrem letzten Satz sagen?",
      [
       "Toaster sind das größte Problem im Müll",
       "Kleine Schritte sind auch etwas wert",
       "Sie will die ganze Welt retten",
       "Ihre Arbeit ist sinnlos"
      ],
      "Kleine Schritte sind auch etwas wert"
     ]
    ],
    "vf": [
     [
      "Mehr als die Hälfte der Geräte konnte repariert werden.",
      "richtig"
     ],
     [
      "Die Reparatur kostet die Besucher nichts.",
      "richtig"
     ],
     [
      "Das neue Bein des Roboters ist grau.",
      "falsch",
      "in Grün, weil es kein Grau mehr gibt"
     ],
     [
      "Karim ist in Leipzig geboren.",
      "steht nicht im Text"
     ],
     [
      "Ingrid Paulsen war früher Lehrerin.",
      "richtig"
     ]
    ],
    "hunt": {
     "label": "Tocá los participios de la voz pasiva (wird repariert, wurde gebracht)",
     "targets": [
      "repariert",
      "geöffnet",
      "geklebt",
      "gerettet",
      "notiert",
      "zerlegt",
      "abgeschlossen",
      "gefegt"
     ]
    }
   },
   "ascolto": {
    "title": "Das kann doch weg!",
    "genre": "Gespräch im Keller",
    "es": "Nora y Timo, dos hermanos, vacían el sótano de la casa del padre. Ella quiere tirar; él encuentra una razón para guardar cada cosa.",
    "speakers": [
     "Nora",
     "Timo"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Puh, Timo, schau dir das mal an! In diesem Keller wird seit dreißig Jahren alles gesammelt und nichts weggeworfen."
     ],
     [
      "B",
      "Na ja, das ist halt Papa. Womit fangen wir an?"
     ],
     [
      "A",
      "Mit dem großen Haufen da. Am Donnerstag wird der Sperrmüll abgeholt, und bis dahin muss das alles an der Straße stehen."
     ],
     [
      "B",
      "Moment mal! Die alte Nähmaschine kommt doch nicht auf den Müll. Damit wurden früher unsere Karnevalskostüme genäht."
     ],
     [
      "A",
      "Timo, das Ding ist kaputt."
     ],
     [
      "B",
      "Ja und? Ich lasse sie reparieren. Und bis dahin nehme ich sie mit."
     ],
     [
      "A",
      "In deine Wohnung? Mit achtundzwanzig Quadratmetern?"
     ],
     [
      "B",
      "Hm. Gut, darüber reden wir später. Was ist mit den Stühlen?"
     ],
     [
      "A",
      "Vier Stühle, und kein einziger mit vier Beinen. Die können doch weg, oder?"
     ],
     [
      "B",
      "Einverstanden. Aber das Holz wird nicht weggeworfen! Daraus baue ich ein Regal."
     ],
     [
      "A",
      "Das hast du bei dem alten Tisch auch gesagt. Vor fünf Jahren."
     ],
     [
      "B",
      "Stimmt. Okay, die Stühle kommen weg."
     ],
     [
      "A",
      "Na also, geht doch! Und hier: eine ganze Kiste mit Kabeln."
     ],
     [
      "B",
      "Die bleibt! Kabel werden immer gebraucht."
     ],
     [
      "A",
      "Weißt du überhaupt, wofür die sind?"
     ],
     [
      "B",
      "Nein. Aber das ist ja das Problem: Kaum ist so ein Kabel im Müll, brauchst du es."
     ],
     [
      "A",
      "Du redest schon wie Papa. Das wird eine lange Woche."
     ],
     [
      "B",
      "Dann machen wir es doch so: drei Haufen. Links, was verschenkt wird, in der Mitte, was repariert wird, und rechts, was wirklich weg muss."
     ],
     [
      "A",
      "Gute Idee. Aber dein Haufen in der Mitte bekommt ein Datum: Was bis Weihnachten nicht repariert ist, fliegt raus."
     ],
     [
      "B",
      "Bis Ostern?"
     ],
     [
      "A",
      "Bis Weihnachten, Timo."
     ],
     [
      "B",
      "Na gut. Warte mal, was ist denn das hier? Dein altes Puppenhaus!"
     ],
     [
      "A",
      "Finger weg! Das bleibt natürlich."
     ],
     [
      "B",
      "Ach so! Weißt du was, Nora? Du bist halt auch Papas Tochter."
     ]
    ],
    "gloss": {
     "halt": "(das ist halt Papa) y bueno, papá es así: «halt» dice que no hay nada que hacerle",
     "doch": "(die können doch weg, oder?) esas se pueden tirar, ¿no?: «doch» busca que el otro te dé la razón",
     "Haufen": "(der Haufen) montón, pila",
     "Sperrmüll": "(der Sperrmüll) muebles y cosas grandes que el camión se lleva de la vereda un día fijo",
     "Nähmaschine": "(die Nähmaschine) máquina de coser",
     "Karnevalskostüme": "(das Karnevalskostüm) disfraces de carnaval",
     "genäht": "(nähen) cosidos",
     "Quadratmetern": "(der Quadratmeter) metros cuadrados",
     "Kiste": "(die Kiste) caja, cajón",
     "kaum": "(kaum ist das Kabel im Müll) apenas el cable está en la basura",
     "verschenkt": "(verschenken) regalado",
     "fliegt": "(fliegt raus) vuela, se va a la basura",
     "Puppenhaus": "(das Puppenhaus) casa de muñecas",
     "finger": "(Finger weg!) ¡no se toca!"
    },
    "questions": [
     [
      "Warum haben die Geschwister nur bis Donnerstag Zeit?",
      [
       "Dann ist das Haus schon verkauft",
       "Dann kommt der Wagen für den Sperrmüll",
       "Dann fährt Timo wieder nach Hause",
       "Dann kommt der Vater aus dem Urlaub zurück"
      ],
      "Dann kommt der Wagen für den Sperrmüll"
     ],
     [
      "Was will Nora mit der Frage nach den achtundzwanzig Quadratmetern sagen?",
      [
       "Sie möchte Timo beim Umzug helfen",
       "Sie findet Timos Miete viel zu hoch",
       "Bei Timo ist kein Platz für die Maschine",
       "Die Maschine gehört eigentlich ihr und nicht Timo"
      ],
      "Bei Timo ist kein Platz für die Maschine"
     ],
     [
      "Warum will Timo die Kabel behalten?",
      [
       "Er denkt, dass sie ihm sonst bald fehlen",
       "Er weiß genau, zu welchen Geräten sie gehören",
       "Er kann sie auf dem Flohmarkt verkaufen",
       "Er hat es seinem Vater versprochen"
      ],
      "Er denkt, dass sie ihm sonst bald fehlen"
     ],
     [
      "Was passiert mit den Sachen auf dem mittleren Haufen?",
      [
       "Sie bleiben für immer im Keller",
       "Sie werden an Freunde verschenkt",
       "Sie kommen am Donnerstag an die Straße",
       "Sie müssen bis Weihnachten repariert sein"
      ],
      "Sie müssen bis Weihnachten repariert sein"
     ],
     [
      "Warum nennt Timo seine Schwester am Ende «Papas Tochter»?",
      [
       "Sie sieht ihrem Vater sehr ähnlich",
       "Sie räumt genauso gern auf wie früher ihr Vater",
       "Auch sie will etwas Altes nicht hergeben",
       "Sie möchte im Haus des Vaters wohnen"
      ],
      "Auch sie will etwas Altes nicht hergeben"
     ]
    ],
    "vf": [
     [
      "Timo weiß genau, wofür die Kabel gebraucht werden.",
      "falsch"
     ],
     [
      "Mit der Nähmaschine wurden früher Kostüme gemacht.",
      "richtig"
     ],
     [
      "Der Vater ist in eine kleinere Wohnung gezogen.",
      "steht nicht im Text"
     ],
     [
      "Timo gibt bei den Stühlen am Ende nach.",
      "richtig"
     ]
    ],
    "citas": {
     "questions": [
      "Am Donnerstag wird der Sperrmüll abgeholt, und bis dahin muss das alles an der Straße stehen.",
      "In deine Wohnung? Mit achtundzwanzig Quadratmetern?",
      "Kaum ist so ein Kabel im Müll, brauchst du es.",
      "Was bis Weihnachten nicht repariert ist, fliegt raus.",
      "Dein altes Puppenhaus! […] Finger weg! Das bleibt natürlich."
     ],
     "vf": [
      "Weißt du überhaupt, wofür die sind? […] Nein.",
      "Damit wurden früher unsere Karnevalskostüme genäht.",
      "",
      "Okay, die Stühle kommen weg."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "contar la idea del Repair-Café",
      [
       "repariert",
       "reparatur"
      ]
     ],
     [
      "dar una razón",
      [
       "müll",
       "umwelt",
       "geld"
      ]
     ],
     [
      "reconocer un problema",
      [
       "zwar",
       "problem",
       "nicht alles"
      ]
     ],
     [
      "proponer algo concreto",
      [
       "vorschlag",
       "könnte",
       "schule"
      ]
     ]
    ],
    "genre": "leserbrief",
    "title": "Brauchen wir ein Repair-Café?",
    "fonte": "lettura",
    "min": 120,
    "max": 180,
    "t": "In deiner Stadt gibt es noch kein Repair-Café. Schreib einen Leserbrief an die Zeitung: Beschreib kurz die Idee aus der Reportage, sag, warum sie sinnvoll ist, nenn auch ein Problem und mach einen konkreten Vorschlag.",
    "es": "Carta al diario: contás la idea del texto, das una razón, reconocés un problema y proponés algo concreto. Usá la pasiva: *es wird repariert*.",
    "model": "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Reportage über das Repair-Café in Leipzig gelesen. Dort werden einmal im Monat kaputte Geräte repariert, und zwar gemeinsam mit den Besuchern. Bezahlt wird nichts.\n\nIch finde diese Idee ausgezeichnet. Erstens wird weniger Müll produziert, zweitens sparen die Leute Geld. Außerdem lernt man etwas dabei: Wer einmal einen Toaster geöffnet hat, wirft den nächsten nicht so schnell weg. Zwar kann nicht alles gerettet werden, denn viele Geräte werden heute geklebt. Trotzdem ist jeder Versuch besser als die Mülltonne.\n\nDeshalb habe ich einen Vorschlag. Unsere Schule in der Lindenstraße steht am Samstag leer. Dort könnte man einmal im Monat ein paar Tische aufstellen. Freiwillige findet man sicher, zum Beispiel unter den Rentnern und Studenten. Was fehlt, ist nur jemand, der anfängt. Ich wäre dabei.\n\nMit freundlichen Grüßen\nLaura Benítez"
   },
   "breve": {
    "title": "Der große Tauschtag",
    "genre": "Radiowerbung",
    "es": "La propaganda de radio de una feria de trueque: qué se puede llevar, a qué hora y cómo funciona.",
    "speaker": "Sprecherin",
    "voice": 1,
    "text": [
     "Zu schade für den Müll? Dann ab auf den Tauschtag! Am Samstag, dem 14. September, wird der Marktplatz wieder zum größten Kleiderschrank der Stadt.",
     "So geht es: Von neun bis elf Uhr werden die Sachen abgegeben. Angenommen werden Kleidung, Bücher, Spielzeug und Geschirr, aber höchstens zwanzig Teile pro Person. Möbel und große Geräte werden leider nicht angenommen. Für jedes Teil bekommen Sie eine Karte, und ab elf wird getauscht: eine Karte, ein Teil.",
     "Geld wird nicht gebraucht, nur am Kuchenstand. Um 15 Uhr wird auf der kleinen Bühne gezeigt, wie aus einer alten Jeans eine Tasche gemacht wird. Und was am Ende übrig bleibt? Das wird nicht weggeworfen, sondern von einem Sozialkaufhaus abgeholt.",
     "Der Tauschtag am 14. September: Bringen Sie mit, was Sie nicht mehr brauchen. Und nehmen Sie mit, was Ihnen fehlt!"
    ],
    "tabella": [
     [
      "Datum des Tauschtags",
      "14. September",
      [
       "14 September",
       "14.9.",
       "am 14. September",
       "vierzehnter September",
       "Samstag, 14. September"
      ]
     ],
     [
      "Uhrzeit, ab der getauscht wird",
      "11",
      [
       "elf",
       "11 Uhr",
       "elf Uhr",
       "ab 11 Uhr",
       "ab elf"
      ]
     ],
     [
      "Höchstzahl der Teile pro Person",
      "20",
      [
       "zwanzig",
       "20 Teile",
       "zwanzig Teile"
      ]
     ],
     [
      "Uhrzeit auf der kleinen Bühne",
      "15",
      [
       "15 Uhr",
       "um 15 Uhr",
       "fünfzehn",
       "drei Uhr",
       "3 Uhr"
      ]
     ]
    ],
    "info": [
     [
      "Alte Möbel darf man auch mitbringen.",
      false
     ],
     [
      "Für jedes Teil bekommt man eine Karte.",
      true
     ],
     [
      "Kuchen kostet Geld.",
      true
     ],
     [
      "Um neun Uhr wird schon getauscht.",
      false
     ],
     [
      "Der Tauschtag findet in einer Schule statt.",
      false
     ],
     [
      "Was übrig bleibt, wird abgeholt.",
      true
     ]
    ],
    "gloss": {
     "Tauschtag": "(der Tauschtag) día de trueque",
     "zu schade": "(zu schade für den Müll) demasiado bueno para la basura, una lástima tirarlo",
     "Geschirr": "(das Geschirr) vajilla",
     "höchstens": "como máximo",
     "übrig": "(übrig bleiben) sobrar",
     "Sozialkaufhaus": "(das Sozialkaufhaus) tienda solidaria que vende barato cosas usadas"
    },
    "citas": {
     "tabella": [
      "Am Samstag, dem 14. September",
      "ab elf wird getauscht",
      "höchstens zwanzig Teile pro Person",
      "Um 15 Uhr wird auf der kleinen Bühne gezeigt, wie aus einer alten Jeans eine Tasche gemacht wird."
     ],
     "info": [
      "Möbel und große Geräte werden leider nicht angenommen.",
      "Für jedes Teil bekommen Sie eine Karte",
      "Geld wird nicht gebraucht, nur am Kuchenstand.",
      "Von neun bis elf Uhr werden die Sachen abgegeben.",
      "wird der Marktplatz wieder zum größten Kleiderschrank der Stadt",
      "Das wird nicht weggeworfen, sondern von einem Sozialkaufhaus abgeholt."
     ]
    }
   }
  },
  {
   "week": 28,
   "level": "B2",
   "fuente": "w-28",
   "ascolto": {
    "title": "Zwei Straßen weiter",
    "genre": "Gespräch mit der Großmutter",
    "es": "Para un trabajo de la escuela, Paul graba a su abuela Renate. En agosto de 1961 ella vivía en el oeste de Berlín, y su hermana Helga, a dos cuadras, en el este.",
    "speakers": [
     "Paul",
     "Oma Renate"
    ],
    "sexes": [
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "Oma, für die Schule machen wir ein Projekt über die Mauer. Darf ich das hier aufnehmen?"
     ],
     [
      "B",
      "Na klar. Aber du musst mich schon was fragen, sonst erzähle ich dir mein Kuchenrezept."
     ],
     [
      "A",
      "Also gut: Wo warst du am 13. August 1961?"
     ],
     [
      "B",
      "Im Bett! Das war doch ein Sonntag. Ich war einundzwanzig und war am Abend vorher tanzen gegangen. Als ich aufstand, hatten sie die Grenze schon geschlossen."
     ],
     [
      "A",
      "Und woher habt ihr das gewusst?"
     ],
     [
      "B",
      "Aus dem Radio. Bevor ich richtig wach war, stand meine Mutter schon im Mantel an der Tür. Meine Schwester Helga wohnte ja drüben, im Osten. Zwei Straßen weiter!"
     ],
     [
      "A",
      "Konntet ihr sie nicht anrufen?"
     ],
     [
      "B",
      "Ach, Junge! Telefonieren ging zwischen Ost- und West-Berlin schon seit 1952 nicht mehr. Wir sind also losgelaufen. Da lag Stacheldraht, und dahinter standen Soldaten. Nachdem wir eine Stunde gewartet hatten, kam Helga auf der anderen Seite aus dem Haus. Wir haben gewinkt. Mehr ging halt nicht."
     ],
     [
      "A",
      "Und wann habt ihr euch wieder umarmt?"
     ],
     [
      "B",
      "Weihnachten 1963. Mehr als zwei Jahre später! Da durften wir aus West-Berlin zum ersten Mal mit einem Passierschein rüber. Aber nur, wenn wir drüben Verwandte hatten."
     ],
     [
      "A",
      "Zum Glück hattest du eine Schwester."
     ],
     [
      "B",
      "Eben. Bevor ich den Schein bekam, habe ich sechs Stunden in der Kälte gestanden. Ich hatte Kaffee, Schokolade und Strümpfe eingepackt. Und während ich auf der Treppe noch überlegte, was ich sagen sollte, ging oben schon die Tür auf."
     ],
     [
      "A",
      "Und was hast du gesagt?"
     ],
     [
      "B",
      "«Du hast ja eine neue Frisur.» Stell dir das mal vor! Zwei Jahre gewartet, und dann so was."
     ],
     [
      "A",
      "Oh nein! Und Helga?"
     ],
     [
      "B",
      "Helga hat gesagt: «Und du bist zu spät, der Kaffee ist kalt.» Danach haben wir beide geweint. Am selben Abend musste ich wieder zurück."
     ],
     [
      "A",
      "Und heute wohnt sie einen Stock über dir."
     ],
     [
      "B",
      "Genau. Seitdem sie da oben wohnt, streiten wir jede Woche. Herrlich!"
     ]
    ],
    "gloss": {
     "drüben": "del otro lado (así se decía de un lado y del otro de la frontera)",
     "rüber": "(wir durften rüber) para el otro lado: forma hablada de «hinüber»",
     "Stacheldraht": "(der Stacheldraht) alambre de púas",
     "gewinkt": "(winken) saludado con la mano",
     "halt": "(mehr ging halt nicht) más no se podía, y no había vuelta que darle",
     "Passierschein": "(der Passierschein) permiso para cruzar por el día",
     "Verwandte": "(der Verwandte) parientes",
     "eben": "exacto, por eso mismo",
     "Strümpfe": "(der Strumpf) medias",
     "Frisur": "(die Frisur) peinado",
     "ja": "(du hast ja eine neue Frisur) ¡pero si tenés…!: «ja» muestra sorpresa",
     "vor": "(stell dir das mal vor!) ¡imaginate!",
     "herrlich": "¡una maravilla!"
    },
    "questions": [
     [
      "Wie erfuhr die Familie, dass die Grenze zu war?",
      [
       "Durch einen Anruf von Helga",
       "Durch einen Soldaten auf der Straße",
       "Durch das Radio",
       "Durch die Zeitung vom Montag"
      ],
      "Durch das Radio"
     ],
     [
      "Warum lief die Familie sofort zur Grenze?",
      [
       "Sie wollte noch am selben Tag in den Osten ziehen",
       "Helga hatte im Radio etwas gesagt",
       "Renate arbeitete auf der anderen Seite",
       "Helga konnte man nicht anrufen"
      ],
      "Helga konnte man nicht anrufen"
     ],
     [
      "Wer durfte Weihnachten 1963 in den Osten?",
      [
       "Nur Leute mit Familie auf der anderen Seite",
       "Alle, die lange genug in der Kälte gewartet hatten",
       "Nur Leute über zwanzig Jahre",
       "Alle, die Geschenke mitbrachten"
      ],
      "Nur Leute mit Familie auf der anderen Seite"
     ],
     [
      "Warum sagt Renate zu Helga nur etwas über die Frisur?",
      [
       "Sie ist noch böse auf ihre Schwester",
       "Vor Aufregung fällt ihr nichts Besseres ein",
       "Sie erkennt ihre Schwester zuerst nicht",
       "Ein Soldat steht neben den beiden und hört alles"
      ],
      "Vor Aufregung fällt ihr nichts Besseres ein"
     ],
     [
      "Wie ist es heute zwischen den Schwestern?",
      [
       "Sie streiten oft und mögen sich trotz allem",
       "Sie sehen sich nur noch an Weihnachten",
       "Sie sprechen seit Jahren nicht mehr miteinander",
       "Sie schreiben sich jede Woche einen Brief"
      ],
      "Sie streiten oft und mögen sich trotz allem"
     ]
    ],
    "vf": [
     [
      "Renate war am Abend vor dem 13. August tanzen.",
      "richtig"
     ],
     [
      "Helga hatte 1961 schon zwei Kinder.",
      "steht nicht im Text"
     ],
     [
      "Helga wohnte weit weg von Renates Wohnung.",
      "falsch"
     ],
     [
      "Bei ihrem ersten Besuch durfte Renate eine Woche bleiben.",
      "falsch"
     ]
    ],
    "citas": {
     "questions": [
      "Aus dem Radio.",
      "Telefonieren ging zwischen Ost- und West-Berlin schon seit 1952 nicht mehr.",
      "Aber nur, wenn wir drüben Verwandte hatten.",
      "Zwei Jahre gewartet, und dann so was.",
      "Seitdem sie da oben wohnt, streiten wir jede Woche. Herrlich!"
     ],
     "vf": [
      "Ich war einundzwanzig und war am Abend vorher tanzen gegangen.",
      "",
      "Zwei Straßen weiter!",
      "Am selben Abend musste ich wieder zurück."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "cuándo y dónde",
      [
       "1962",
       "berlin"
      ]
     ],
     [
      "quién y por qué",
      [
       "herschel",
       "schwester"
      ]
     ],
     [
      "los problemas",
      [
       "wasser",
       "geld"
      ]
     ],
     [
      "cómo terminó",
      [
       "29",
       "neunundzwanzig"
      ]
     ]
    ],
    "genre": "zusammenfassung",
    "title": "Tunnel 29",
    "fonte": "lettura",
    "min": 123,
    "max": 183,
    "t": "Schreib für ein Geschichtsprojekt eine Zusammenfassung von «Tunnel 29»: wann und wo, wer den Tunnel gebaut hat und warum, welche Probleme es gab und wie es ausging. Keine eigene Meinung, eigene Worte.",
    "es": "Resumen para un trabajo de historia: cuándo y dónde, quién hizo el túnel y por qué, qué problemas hubo y cómo terminó. Sin opinar, con tus palabras. Usá *nachdem, bevor, während*.",
    "model": "Der Text erzählt von einer Flucht aus Ostberlin im Jahr 1962. Nachdem die Grenze im August 1961 geschlossen worden war, lebten viele Familien getrennt.\n\nHasso Herschel war in den Westen gekommen, seine Schwester Anita dagegen wohnte mit Mann und Baby noch im Osten. Um sie zu holen, schloss er sich einer Gruppe von Studenten an, die einen Tunnel bauen wollten. Ungefähr dreißig Personen halfen mit. Sie begannen in einem Keller nahe der Mauer und arbeiteten mehrere Monate lang unter der Erde.\n\nDabei gab es große Schwierigkeiten. Immer wieder lief Wasser in den Gang, und außerdem fehlte das Geld. Erst als ein Fernsehsender aus den USA für die Filmrechte bezahlte, konnte es weitergehen. Einige Helfer kritisierten das später.\n\nIm September 1962 war der Tunnel endlich fertig. Innerhalb von zwei Tagen erreichten 29 Menschen den Westen, darunter auch Anita mit ihrer Familie. Heute erinnert eine Tafel an diese Flucht. Die damals kleine Tochter Astrid hat später sogar einen Film darüber gemacht."
   },
   "breve": {
    "title": "Der Bahnhof, an dem kein Zug hielt",
    "genre": "Audioguide",
    "es": "La audioguía de la estación Nordbahnhof, en Berlín: por qué durante años los trenes pasaron sin parar.",
    "speaker": "Audioguide",
    "voice": 0,
    "text": [
     "Willkommen im Nordbahnhof. Bevor Sie zum Bahnsteig hinuntergehen, bleiben Sie bitte einen Moment stehen. Neunundzwanzig Jahre lang ist hier niemand ausgestiegen.",
     "Am 13. August 1961 schloss die DDR die Grenze. Danach wurden die Eingänge des Bahnhofs zugemauert. Die Züge aus dem Westen fuhren aber weiter, denn die Linie begann und endete im Westen, und nur der Tunnel in der Mitte lag unter Ost-Berlin. Langsam und ohne Halt rollten sie durch den dunklen Bahnhof, während auf dem Bahnsteig bewaffnete Posten standen. Bald sprachen die Leute von Geisterbahnhöfen.",
     "Rund fünfzehn solche Bahnhöfe gab es in der Stadt. Als Erste wurde die Station Jannowitzbrücke wieder geöffnet, zwei Tage nachdem die Mauer gefallen war. Der Nordbahnhof musste länger warten: Hier hielt erst am 1. September 1990 wieder ein Zug.",
     "Die Ausstellung finden Sie im Zwischengeschoss. Der Eintritt ist frei. Nehmen Sie sich Zeit! Ihr Zug wartet zwar nicht, aber der nächste hält bestimmt."
    ],
    "tabella": [
     [
      "So viele Jahre lang ist hier niemand ausgestiegen",
      "29",
      [
       "neunundzwanzig",
       "29 Jahre",
       "neunundzwanzig Jahre"
      ]
     ],
     [
      "Zahl der Geisterbahnhöfe in Berlin (ungefähr)",
      "15",
      [
       "fünfzehn",
       "rund 15",
       "rund fünfzehn"
      ]
     ],
     [
      "Station, die als Erste wieder geöffnet wurde",
      "Jannowitzbrücke",
      [
       "Jannowitz-Brücke",
       "Station Jannowitzbrücke",
       "Jannowitz"
      ]
     ],
     [
      "Tag, an dem im Nordbahnhof wieder ein Zug hielt",
      "1. September 1990",
      [
       "1.9.1990",
       "1 September 1990",
       "am 1. September 1990",
       "September 1990",
       "1. September"
      ]
     ]
    ],
    "info": [
     [
      "Die Züge fuhren langsam durch den Bahnhof.",
      true
     ],
     [
      "Die Fahrgäste konnten hier umsteigen.",
      false
     ],
     [
      "Auf dem Bahnsteig standen Posten mit Waffen.",
      true
     ],
     [
      "Der Nordbahnhof wurde als Erster wieder geöffnet.",
      false
     ],
     [
      "Für die Ausstellung muss man nichts bezahlen.",
      true
     ],
     [
      "Die Ausstellung ist unten auf dem Bahnsteig.",
      false
     ]
    ],
    "gloss": {
     "zugemauert": "(zumauern) tapiadas",
     "rollten": "(rollen) rodaban, pasaban despacio",
     "bewaffnete": "armados",
     "Posten": "(der Posten) guardias",
     "Geisterbahnhöfen": "(der Geisterbahnhof) estaciones fantasma",
     "Zwischengeschoss": "(das Zwischengeschoss) entrepiso"
    },
    "citas": {
     "tabella": [
      "Neunundzwanzig Jahre lang ist hier niemand ausgestiegen.",
      "Rund fünfzehn solche Bahnhöfe gab es in der Stadt.",
      "Als Erste wurde die Station Jannowitzbrücke wieder geöffnet",
      "Hier hielt erst am 1. September 1990 wieder ein Zug."
     ],
     "info": [
      "Langsam und ohne Halt rollten sie durch den dunklen Bahnhof",
      "Neunundzwanzig Jahre lang ist hier niemand ausgestiegen.",
      "während auf dem Bahnsteig bewaffnete Posten standen",
      "Als Erste wurde die Station Jannowitzbrücke wieder geöffnet",
      "Der Eintritt ist frei.",
      "Die Ausstellung finden Sie im Zwischengeschoss."
     ]
    }
   }
  },
  {
   "week": 29,
   "level": "B2",
   "lettura": {
    "title": "Meister oder Master?",
    "emoji": "🎓",
    "genre": "Kommentar",
    "grammar": "conectores de dos partes: entweder … oder, sowohl … als auch, zwar … aber",
    "text": "Meine Nichte ist achtzehn und hat ein sehr gutes Abitur. Seit dem Sommer lernt sie Tischlerin. Seitdem wird meine Schwester auf Familienfesten bedauert, als wäre jemand krank geworden. «So ein kluges Mädchen», sagt dann eine Tante, «und jetzt das.» Meine Nichte lächelt und isst ihren Kuchen. Sie ist die Einzige am Tisch, die an diesem Tag schon etwas gebaut hat.\n\nWer heute die Schule beendet, hört überall dieselbe Botschaft: entweder Studium oder gar nichts. Das ist sowohl falsch als auch teuer. Falsch, weil in Deutschland überall Leute fehlen, die ein Dach decken, eine Heizung einbauen oder einen Menschen pflegen können. Und teuer, weil viele Studierende ihr Studium wieder abbrechen. Manche von ihnen haben nicht nur zwei Jahre verloren, sondern auch das Vertrauen in sich selbst.\n\nNatürlich gibt es gute Gründe für die Universität. Wer Ärztin werden will, kommt weder an der Anatomie noch an der Statistik vorbei. Auch verdienen Akademiker im Durchschnitt mehr. Aber der Durchschnitt ist ein schlechter Berater. Er sagt zwar etwas über alle, aber nichts über den Einzelnen. Ein Meister mit eigener Werkstatt hat oft mehr auf dem Konto als ein Historiker mit drei halben Verträgen. Und je mehr Leute studieren, desto weniger ist ein Abschluss allein noch wert.\n\nDas eigentliche Problem ist jedoch nicht das Geld, sondern der Blick. Wir sagen gern, dass jede Arbeit gleich viel wert ist. Aber wir sagen es meistens zu den anderen. Sobald es um das eigene Kind geht, klingt der Satz plötzlich anders. Das zeigt schon die Sprache: Auf die Universität «geht» man, in einer Ausbildung «landet» man. Als wäre das eine ein Weg und das andere ein Unfall.\n\nWas könnte man tun? Einerseits müssten die Schulen besser informieren. An vielen Gymnasien wird den Schülern zwar jede Universität erklärt, aber kein einziger Betrieb gezeigt. Andererseits müssten die Betriebe selbst mehr bieten: faire Löhne, normale Arbeitszeiten und Chefs, die nicht brüllen. Mit Plakaten allein gewinnt man keine jungen Leute. Und man sollte die Wege nicht länger trennen. Schon heute kann man sowohl mit dem Abitur eine Lehre machen als auch mit dem Meister studieren. Nur weiß das kaum jemand.\n\nIch will niemandem das Studium ausreden. Ich habe selbst studiert, und gern. Aber der Tisch, an dem ich diesen Text schreibe, ist von meiner Nichte. Er wackelt nicht. Das kann ich weder von meiner Doktorarbeit behaupten noch von diesem Kommentar.",
    "gloss": {
     "abitur": "examen final de la secundaria",
     "tischlerin": "carpintera",
     "bedauert": "compadecida",
     "botschaft": "mensaje",
     "decken": "(ein Dach decken) techar",
     "einbauen": "instalar",
     "pflegen": "cuidar (enfermos)",
     "abbrechen": "abandonar",
     "vertrauen": "confianza",
     "vorbei": "(nicht vorbeikommen an) no poder evitar",
     "berater": "consejero",
     "meister": "maestro de un oficio",
     "abschluss": "título",
     "eigentliche": "verdadero",
     "landet": "(in etwas landen) ir a parar a",
     "betrieb": "empresa, taller",
     "löhne": "salarios",
     "brüllen": "gritar, bramar",
     "lehre": "aprendizaje de un oficio",
     "ausreden": "quitarle a uno la idea",
     "wackelt": "se tambalea",
     "doktorarbeit": "tesis de doctorado"
    },
    "questions": [
     [
      "Wie reagiert die Familie auf die Ausbildung der Nichte?",
      [
       "Sie gibt ihr Geld",
       "Sie ist stolz darauf",
       "Sie spricht nie darüber",
       "Sie zeigt Mitleid"
      ],
      "Sie zeigt Mitleid"
     ],
     [
      "Warum nennt der Autor den Durchschnitt einen «schlechten Berater»?",
      [
       "Er verändert sich zu schnell",
       "Er gilt nur für Ärzte",
       "Er sagt nichts über den einzelnen Menschen",
       "Er wird jedes Jahr mit anderen Zahlen berechnet"
      ],
      "Er sagt nichts über den einzelnen Menschen"
     ],
     [
      "Was zeigt das Beispiel mit «gehen» und «landen»?",
      [
       "Die Lehre ist gefährlich",
       "Deutsch ist eine schwere Sprache",
       "Die Sprache verrät unser Urteil",
       "Die Universität liegt weit weg"
      ],
      "Die Sprache verrät unser Urteil"
     ],
     [
      "Was verlangt der Autor von den Betrieben?",
      [
       "Mehr Plakate in den Schulen",
       "Bessere Bedingungen für die Lehrlinge",
       "Kurse an der Universität",
       "Weniger Lehrlinge, die das Abitur haben"
      ],
      "Bessere Bedingungen für die Lehrlinge"
     ],
     [
      "Welche Rolle spielt der Tisch am Ende?",
      [
       "Er soll bald repariert werden",
       "Er ist ein Geschenk der Tante",
       "Er beweist, dass die Nichte ihr Handwerk kann",
       "Er zeigt, dass der Autor kein Geld für Möbel hat"
      ],
      "Er beweist, dass die Nichte ihr Handwerk kann"
     ]
    ],
    "vf": [
     [
      "Die Nichte hatte schlechte Noten in der Schule.",
      "falsch",
      "hat ein sehr gutes Abitur"
     ],
     [
      "Der Autor hat selbst studiert.",
      "richtig"
     ],
     [
      "Der Autor findet, dass niemand mehr studieren sollte.",
      "falsch",
      "Ich will niemandem das Studium ausreden."
     ],
     [
      "Die Nichte möchte später eine eigene Werkstatt haben.",
      "steht nicht im Text"
     ],
     [
      "Man kann auch als Meister ein Studium beginnen.",
      "richtig"
     ]
    ],
    "hunt": {
     "label": "Tocá las piezas de los conectores de dos partes (entweder … oder, sowohl … als auch…)",
     "targets": [
      "entweder",
      "oder",
      "sowohl",
      "auch",
      "weder",
      "noch",
      "zwar",
      "sondern",
      "einerseits",
      "andererseits",
      "desto"
     ]
    }
   },
   "ascolto": {
    "title": "Ein Jahr nach dem Abi",
    "genre": "Gespräch an der Haltestelle",
    "es": "Lena y Malte terminaron juntos el secundario. Un año después se cruzan a las seis y media de la mañana en la parada: ella va a la biblioteca de la facultad; él, a trabajar a un techo.",
    "speakers": [
     "Lena",
     "Malte"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Malte? Das gibt's doch nicht! Was machst du denn um halb sieben an der Haltestelle?"
     ],
     [
      "B",
      "Na, zur Arbeit fahren! Und du? Kommst du von einer Party, oder kannst du nicht schlafen?"
     ],
     [
      "A",
      "Weder noch. Ich hole mir einen Platz in der Bibliothek. Um acht ist da schon alles voll. Am Freitag habe ich Prüfung, Strafrecht."
     ],
     [
      "B",
      "Stimmt, du studierst ja Jura. Und, wie ist es so?"
     ],
     [
      "A",
      "Na ja. Sowohl spannend als auch furchtbar. Aber sag mal, du warst doch der mit der Eins in Mathe. Ich dachte, du bist auch an der Uni."
     ],
     [
      "B",
      "War ich ja, ein Semester Informatik. Dann habe ich abgebrochen. Jetzt lerne ich Dachdecker."
     ],
     [
      "A",
      "Echt? Und was haben deine Eltern gesagt?"
     ],
     [
      "B",
      "Meine Mutter war froh. Und mein Vater hat zwar nichts gesagt, aber er hat drei Tage lang sehr laut nichts gesagt."
     ],
     [
      "A",
      "Oje! Und ist das nicht hart, so im Winter?"
     ],
     [
      "B",
      "Klar. An kalten Tagen spürst du da oben weder Finger noch Füße. Aber um vier habe ich Feierabend, und ich verdiene schon Geld. Nicht viel, aber halt jeden Monat."
     ],
     [
      "A",
      "Ich kellnere am Wochenende, und Ende des Monats gibt es bei mir nur noch Nudeln."
     ],
     [
      "B",
      "Siehst du! Und je höher das Dach, desto schöner die Aussicht."
     ],
     [
      "A",
      "Und du vermisst die Uni gar nicht?"
     ],
     [
      "B",
      "Doch, manchmal schon. Nicht die Vorlesungen, eher die Leute. In der Firma bin ich mit Abstand der Jüngste. In der Pause wird entweder über Fußball geredet oder gar nicht."
     ],
     [
      "A",
      "Weißt du, was mich stört? In meiner Familie fragen immer alle, was ich später mal verdiene. Keiner fragt, ob es mir Spaß macht."
     ],
     [
      "B",
      "Und? Macht es dir Spaß?"
     ],
     [
      "A",
      "Hm. Frag mich das mal am Samstag."
     ],
     [
      "B",
      "Weißt du was? Wir decken gerade das Dach vom alten Theater, gleich neben deiner Uni. Komm doch in der Mittagspause vorbei, ich winke dir von oben."
     ],
     [
      "A",
      "Abgemacht! Und wenn ich durchfalle, fängst du mich auf?"
     ],
     [
      "B",
      "Ach was, du fällst nicht durch. Und wenn doch: Wir suchen noch Lehrlinge!"
     ]
    ],
    "gloss": {
     "gibt's": "(das gibt's doch nicht!) ¡no lo puedo creer!",
     "Strafrecht": "(das Strafrecht) derecho penal",
     "Dachdecker": "(der Dachdecker) techista, el que hace techos",
     "oje": "uy",
     "spürst": "(spüren) sentís",
     "Feierabend": "(der Feierabend) la hora de salir del trabajo",
     "halt": "(aber halt jeden Monat) pero eso sí, todos los meses",
     "kellnere": "(kellnern) trabajo de moza",
     "Aussicht": "(die Aussicht) vista",
     "doch": "(vermisst du die Uni nicht? — Doch) sí, la extraño: contesta que sí a una pregunta con «no»",
     "abstand": "(mit Abstand) por lejos",
     "decken": "(ein Dach decken) techar, poner las tejas",
     "winke": "(winken) saludo con la mano",
     "abgemacht": "¡trato hecho!",
     "fängst": "(auffangen) me atajás",
     "Lehrlinge": "(der Lehrling) aprendices"
    },
    "questions": [
     [
      "Warum ist Lena so früh unterwegs?",
      [
       "Ihre Prüfung beginnt um acht Uhr",
       "Später findet sie dort keinen Platz mehr",
       "Sie kommt gerade von der Arbeit im Restaurant",
       "Sie will Malte an der Haltestelle treffen"
      ],
      "Später findet sie dort keinen Platz mehr"
     ],
     [
      "Wie reagierte Maltes Vater, als sein Sohn das Studium abbrach?",
      [
       "Er war froh und zeigte es auch",
       "Er schimpfte drei Tage lang laut",
       "Er suchte ihm schnell eine neue Uni",
       "Er sprach nicht, aber man merkte den Ärger"
      ],
      "Er sprach nicht, aber man merkte den Ärger"
     ],
     [
      "Was fehlt Malte in seiner neuen Arbeit?",
      [
       "Leute in seinem Alter",
       "Ein fester Lohn jeden Monat",
       "Ein früher Feierabend",
       "Eine schöne Aussicht"
      ],
      "Leute in seinem Alter"
     ],
     [
      "Was stört Lena an ihrer Familie?",
      [
       "Niemand glaubt, dass sie die Prüfung schafft",
       "Alle wollen, dass sie mehr arbeitet",
       "Es geht immer nur um das Geld von morgen",
       "Keiner fragt, wann sie fertig wird"
      ],
      "Es geht immer nur um das Geld von morgen"
     ],
     [
      "Was antwortet Lena auf die Frage, ob ihr das Studium Spaß macht?",
      [
       "Sie sagt sofort und deutlich Ja",
       "Sie will erst die Prüfung hinter sich haben",
       "Sie möchte das Studium lieber heute noch abbrechen",
       "Sie findet die Frage nicht wichtig"
      ],
      "Sie will erst die Prüfung hinter sich haben"
     ]
    ],
    "vf": [
     [
      "Malte hat nach dem Abitur zuerst studiert.",
      "richtig"
     ],
     [
      "Malte bekommt während der Ausbildung noch kein Geld.",
      "falsch"
     ],
     [
      "Malte arbeitet gerade in der Nähe von Lenas Uni.",
      "richtig"
     ],
     [
      "Lena möchte später Richterin werden.",
      "steht nicht im Text"
     ]
    ],
    "citas": {
     "questions": [
      "Um acht ist da schon alles voll.",
      "er hat drei Tage lang sehr laut nichts gesagt",
      "In der Firma bin ich mit Abstand der Jüngste.",
      "In meiner Familie fragen immer alle, was ich später mal verdiene.",
      "Am Freitag habe ich Prüfung, Strafrecht. […] Frag mich das mal am Samstag."
     ],
     "vf": [
      "War ich ja, ein Semester Informatik. Dann habe ich abgebrochen.",
      "ich verdiene schon Geld. Nicht viel, aber halt jeden Monat.",
      "Wir decken gerade das Dach vom alten Theater, gleich neben deiner Uni.",
      ""
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "resumir la tesis",
      [
       "autor",
       "kommentar"
      ]
     ],
     [
      "tomar posición",
      [
       "stimme",
       "meiner meinung",
       "einerseits"
      ]
     ],
     [
      "comparar con tu país",
      [
       "argentinien",
       "bei uns",
       "in meinem land"
      ]
     ],
     [
      "dar un consejo",
      [
       "rat",
       "sollte",
       "solltet"
      ]
     ]
    ],
    "genre": "forumsbeitrag",
    "title": "Studium oder Ausbildung?",
    "fonte": "lettura",
    "min": 127,
    "max": 187,
    "t": "Im Forum einer Zeitung wird über den Kommentar «Meister oder Master?» diskutiert. Schreib einen Beitrag: Fass die These des Autors in einem Satz zusammen, sag, ob du zustimmst, vergleiche mit deinem Land und gib jungen Leuten einen Rat.",
    "es": "Aporte a un foro: la tesis del autor en una oración, tu posición, la comparación con tu país y un consejo. Usá dos conectores de dos partes.",
    "model": "Hallo zusammen,\n\nder Autor des Kommentars meint, dass eine Lehre genauso viel wert ist wie ein Studium, dass wir das aber nicht wirklich glauben. Ich stimme ihm zu, allerdings nicht in allen Punkten.\n\nBei uns in Argentinien ist es noch extremer. Dort studiert, wer kann, und wer nicht studiert, muss es ständig erklären. Mein Cousin ist Elektriker. Er hat sowohl mehr Arbeit als auch mehr Geld als ich, aber meine Oma fragt ihn jedes Jahr, wann er «etwas Richtiges» lernt. Der Blick ist also auch bei uns das Problem, nicht der Beruf.\n\nEinerseits verstehe ich die Eltern: Sie wollen Sicherheit für ihre Kinder. Andererseits gibt es diese Sicherheit nirgends mehr, weder an der Universität noch im Betrieb.\n\nMein Rat ist deshalb einfach: Ihr solltet zuerst ein Praktikum machen, am besten zwei, und dann entscheiden. Man merkt schnell, ob man lieber mit den Händen oder mit Büchern arbeitet.\n\nViele Grüße\nNico"
   },
   "breve": {
    "title": "Nachricht von der Tischlerei",
    "genre": "Nachricht auf der Mailbox",
    "es": "Un mensaje de voz: la dueña de una carpintería llama a un chico que se postuló para aprender el oficio.",
    "speaker": "Sabine Brandner",
    "voice": 1,
    "text": [
     "Guten Tag, Herr Kessler, hier ist Sabine Brandner von der Tischlerei Brandner. Sie haben sich bei uns für eine Ausbildung beworben, und uns haben sowohl Ihr Zeugnis als auch die Fotos von Ihrem Tisch gut gefallen.",
     "Bevor wir uns entscheiden, möchten wir Sie aber kennenlernen. Können Sie nächste Woche drei Tage bei uns mitarbeiten, von Dienstag bis Donnerstag? Wir fangen um sieben Uhr an, und um Viertel nach vier ist Schluss. Das Mittagessen bezahlen wir.",
     "Mitbringen müssen Sie weder Werkzeug noch Handschuhe, das bekommen Sie alles von uns. Wichtig sind nur feste Schuhe und, na ja, gute Laune. Sie finden uns in der Gartenstraße 18, im Hof hinter der Bäckerei.",
     "Rufen Sie mich doch bitte bis Freitag zurück, entweder im Büro oder auf dem Handy. Die Nummern stehen in unserem Brief, meine Durchwahl im Büro ist die 24. Vielen Dank und auf Wiederhören!"
    ],
    "tabella": [
     [
      "Beginn der Arbeit (Uhrzeit)",
      "7",
      [
       "sieben",
       "7 Uhr",
       "sieben Uhr",
       "um 7 Uhr",
       "um sieben"
      ]
     ],
     [
      "Ende der Arbeit (Uhrzeit)",
      "16.15",
      [
       "16:15",
       "16.15 Uhr",
       "16 Uhr 15",
       "Viertel nach vier",
       "4.15",
       "um Viertel nach vier"
      ]
     ],
     [
      "Hausnummer in der Gartenstraße",
      "18",
      [
       "achtzehn",
       "Nummer 18"
      ]
     ],
     [
      "Tag, bis zu dem Herr Kessler zurückrufen soll",
      "Freitag",
      [
       "bis Freitag",
       "am Freitag"
      ]
     ],
     [
      "Durchwahl im Büro",
      "24",
      [
       "vierundzwanzig",
       "die 24"
      ]
     ]
    ],
    "info": [
     [
      "Herr Kessler hat Fotos von einem Tisch geschickt.",
      true
     ],
     [
      "Er hat den Ausbildungsplatz schon sicher.",
      false
     ],
     [
      "Er soll sein eigenes Werkzeug mitbringen.",
      false
     ],
     [
      "Das Mittagessen kostet ihn nichts.",
      true
     ],
     [
      "Er soll eine ganze Woche mitarbeiten.",
      false
     ],
     [
      "Er braucht feste Schuhe.",
      true
     ]
    ],
    "gloss": {
     "Tischlerei": "(die Tischlerei) carpintería",
     "Werkzeug": "(das Werkzeug) herramientas",
     "Handschuhe": "(der Handschuh) guantes",
     "Laune": "(die Laune) humor, ánimo",
     "Durchwahl": "(die Durchwahl) número de interno"
    },
    "citas": {
     "tabella": [
      "Wir fangen um sieben Uhr an",
      "um Viertel nach vier ist Schluss",
      "Sie finden uns in der Gartenstraße 18",
      "Rufen Sie mich doch bitte bis Freitag zurück",
      "meine Durchwahl im Büro ist die 24"
     ],
     "info": [
      "die Fotos von Ihrem Tisch",
      "Bevor wir uns entscheiden, möchten wir Sie aber kennenlernen.",
      "Mitbringen müssen Sie weder Werkzeug noch Handschuhe",
      "Das Mittagessen bezahlen wir.",
      "von Dienstag bis Donnerstag",
      "Wichtig sind nur feste Schuhe"
     ]
    }
   }
  },
  {
   "week": 30,
   "level": "B2",
   "fuente": "w-30",
   "ascolto": {
    "title": "Das Ticket im Kochbuch",
    "genre": "Familiengespräch",
    "es": "De un libro de cocina viejo se cae un pasaje de barco a Buenos Aires, de 1924, sin usar. Mara le pregunta a su tío Rolf qué pasó.",
    "speakers": [
     "Mara",
     "Onkel Rolf"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Onkel Rolf, schau mal, was aus dem alten Kochbuch gefallen ist! Eine Schiffskarte. Hamburg – Buenos Aires, 12. April 1924, dritte Klasse."
     ],
     [
      "B",
      "Ach, die gibt es noch! Das ist die Karte von deinem Urgroßvater Emil."
     ],
     [
      "A",
      "Emil war in Argentinien?"
     ],
     [
      "B",
      "Eben nicht! Er ist nie gefahren. Schau mal genau hin: Die Karte ist wie neu."
     ],
     [
      "A",
      "Und warum nicht? Hatte er Angst?"
     ],
     [
      "B",
      "Ach was! Der Koffer war gepackt, er hatte sich von allen verabschiedet. Und auf dem Weg zum Hafen sieht er eine junge Frau mit einem kaputten Fahrrad."
     ],
     [
      "A",
      "Nein! Uroma Grete?"
     ],
     [
      "B",
      "Genau die. Er hat ihr die Kette repariert. Eine Viertelstunde, hat er immer gesagt. Na ja, es waren wohl eher zwei Stunden. Und als er endlich am Hafen ankam, war das Schiff weg."
     ],
     [
      "A",
      "Oh nein! Da hätte ich geweint."
     ],
     [
      "B",
      "Hat er auch! Grete hat mir erzählt, er hat auf seinem Koffer gesessen, als wäre die Welt untergegangen."
     ],
     [
      "A",
      "Und wenn das Fahrrad nicht kaputt gewesen wäre?"
     ],
     [
      "B",
      "Dann wäre Emil nach Buenos Aires gefahren, hätte dort vielleicht eine Bäckerei aufgemacht, und uns beide würde es gar nicht geben."
     ],
     [
      "A",
      "Komische Vorstellung. Hat er es denn später mal bereut? Ich meine, drüben hätte er vielleicht ein besseres Leben gehabt."
     ],
     [
      "B",
      "Weißt du, das habe ich ihn auch mal gefragt. Er hat lange überlegt, und dann hat er gesagt: «Ich wäre gern Argentinier geworden. Aber nicht ohne Grete.»"
     ],
     [
      "A",
      "Ist das schön! Hätte ich ihn doch bloß kennengelernt!"
     ],
     [
      "B",
      "Du hättest ihn gemocht. Und das Beste kommt ja noch: Weißt du, was er Grete jedes Jahr am 12. April geschenkt hat?"
     ],
     [
      "A",
      "Blumen?"
     ],
     [
      "B",
      "Eine Fahrradkette."
     ],
     [
      "A",
      "Nein! Also, die Karte muss in einen Rahmen. An die Wand, über das Sofa."
     ],
     [
      "B",
      "Unbedingt. Das ist schließlich die beste Reise, die unsere Familie nie gemacht hat."
     ]
    ],
    "gloss": {
     "Schiffskarte": "(die Schiffskarte) pasaje de barco",
     "Urgroßvater": "(der Urgroßvater) bisabuelo",
     "Uroma": "(die Uroma) bisabuela",
     "eben": "(eben nicht) justamente no",
     "was": "(ach was!) ¡qué va!",
     "verabschiedet": "(sich verabschieden) despedido",
     "Kette": "(die Kette) cadena",
     "wohl": "(es waren wohl eher zwei Stunden) habrán sido más bien dos horas",
     "bereut": "(bereuen) lamentado, arrepentido",
     "kennengelernt": "(hätte ich ihn doch bloß kennengelernt!) ¡ojalá lo hubiera conocido!",
     "Rahmen": "(der Rahmen) marco",
     "unbedingt": "sin falta, obvio",
     "schließlich": "al fin y al cabo"
    },
    "questions": [
     [
      "Woran sieht man, dass die Schiffskarte nie benutzt wurde?",
      [
       "Auf der Rückseite steht ein Brief",
       "Das Datum der Reise fehlt",
       "Sie sieht noch ganz neu aus",
       "Es steht kein Name darauf"
      ],
      "Sie sieht noch ganz neu aus"
     ],
     [
      "Warum kam Emil zu spät zum Hafen?",
      [
       "Er half einer Frau mit ihrem Rad",
       "Er hatte seinen Koffer nicht gepackt",
       "Er hatte im letzten Moment Angst",
       "Er hatte den falschen Tag im Kopf"
      ],
      "Er half einer Frau mit ihrem Rad"
     ],
     [
      "Was will Rolf mit «eher zwei Stunden» sagen?",
      [
       "Emil konnte keine Fahrräder reparieren",
       "Die junge Frau hat Emil gut gefallen",
       "Der Weg zum Hafen war sehr lang",
       "Das Schiff ist zu früh losgefahren"
      ],
      "Die junge Frau hat Emil gut gefallen"
     ],
     [
      "Wie dachte Emil später über die verpasste Reise?",
      [
       "Er wollte nie wieder darüber sprechen",
       "Er war sein Leben lang böse auf Grete",
       "Er wollte sie als alter Mann noch machen",
       "Mit Grete war ihm das Leben hier lieber"
      ],
      "Mit Grete war ihm das Leben hier lieber"
     ],
     [
      "Warum bekam Grete jedes Jahr eine Fahrradkette?",
      [
       "Zur Erinnerung an ihren ersten Tag",
       "Weil ihr Rad so oft kaputt war",
       "Weil Emil in einem Fahrradladen arbeitete",
       "Als Ersatz für die Reise nach Argentinien"
      ],
      "Zur Erinnerung an ihren ersten Tag"
     ]
    ],
    "vf": [
     [
      "Mara hat ihren Urgroßvater noch gekannt.",
      "falsch"
     ],
     [
      "Rolf hat mit Emil über die Reise gesprochen.",
      "richtig"
     ],
     [
      "Grete wollte auch nach Argentinien auswandern.",
      "steht nicht im Text"
     ],
     [
      "Mara möchte die Karte an die Wand hängen.",
      "richtig"
     ]
    ],
    "citas": {
     "questions": [
      "Die Karte ist wie neu.",
      "Er hat ihr die Kette repariert.",
      "Eine Viertelstunde, hat er immer gesagt. Na ja, es waren wohl eher zwei Stunden.",
      "«Ich wäre gern Argentinier geworden. Aber nicht ohne Grete.»",
      "Er hat ihr die Kette repariert. […] Weißt du, was er Grete jedes Jahr am 12. April geschenkt hat?"
     ],
     "vf": [
      "Hätte ich ihn doch bloß kennengelernt!",
      "Weißt du, das habe ich ihn auch mal gefragt.",
      "",
      "Also, die Karte muss in einen Rahmen. An die Wand, über das Sofa."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "contar qué pasó",
      [
       "benjamin",
       "grenze",
       "spanien",
       "spanisch"
      ]
     ],
     [
      "imaginar otra historia",
      [
       "wäre",
       "hätte"
      ]
     ],
     [
      "una casualidad tuya",
      [
       "zufall",
       "zufällig"
      ]
     ],
     [
      "saludo informal",
      [
       "liebe",
       "lieber"
      ]
     ]
    ],
    "genre": "mail_informell",
    "title": "Einen Tag früher",
    "fonte": "lettura",
    "min": 130,
    "max": 190,
    "t": "Du hast «Ein Tag zu spät» gelesen. Schreib einer Freundin eine Mail: Erzähl ihr kurz, was Walter Benjamin passiert ist, überleg, was gewesen wäre, wenn …, und erzähl von einem Zufall in deinem eigenen Leben (er darf klein sein).",
    "es": "Mail a una amiga: contale qué le pasó a Benjamin, qué habría pasado si…, y una casualidad de tu vida, aunque sea chica. Usá *wäre … gekommen, hätte … gewusst*. Registro informal.",
    "model": "Liebe Sofía,\n\nich muss dir von einem Text erzählen, der mir nicht aus dem Kopf geht. Er handelt von Walter Benjamin, dem Philosophen. 1940 floh er zu Fuß über die Berge nach Spanien, denn in Frankreich war er nicht mehr sicher. Er war krank, trotzdem trug er eine schwere Tasche. Als er ankam, durfte plötzlich niemand mehr ins Land. In der Nacht hat er sich wahrscheinlich das Leben genommen. Am nächsten Tag konnten die anderen weiterfahren.\n\nWäre er einen Tag früher gekommen, hätte er alles geschafft! Er wäre nach New York gereist und hätte vielleicht noch zehn Bücher geschrieben. Ist das nicht furchtbar? Ein einziger Tag.\n\nSeitdem denke ich über Zufälle nach. Mein größter Zufall war zum Glück ein schöner: Wenn ich damals den Bus nicht verpasst hätte, hätte ich Lucas nie kennengelernt. Er stand auch zu spät an der Haltestelle und fluchte. Jetzt sind wir seit vier Jahren zusammen.\n\nUnd du? Gibt es bei dir auch so einen Tag?\n\nIch umarme dich\nDeine Paula"
   },
   "breve": {
    "title": "Glück im Altpapier",
    "genre": "Radionachrichten",
    "es": "El cierre de un noticiero de radio: dos casualidades con final feliz y el pronóstico.",
    "speaker": "Nachrichtensprecherin",
    "voice": 1,
    "text": [
     "Zum Schluss noch zwei Meldungen über den Zufall. Kassel: Eine Rentnerin hätte beinahe einen Millionengewinn weggeworfen. Die Achtundsechzigjährige hatte im Juli einen Lottoschein gekauft und ihn dann in einer Zeitung vergessen.",
     "Am Dienstag brachte sie ihr Altpapier zum Container. Hätte es nicht geregnet, wäre der Schein wohl für immer verschwunden. So aber wurde die oberste Zeitung nass, die Frau nahm sie noch einmal in die Hand, und der Schein fiel auf die Straße. Der Gewinn: 1,8 Millionen Euro. «Ich hätte mich mein Leben lang geärgert», sagte sie. Kaufen will sie erst mal nur eins: eine neue Lesebrille.",
     "Auch in Bremen hat der Zufall geholfen. Ein Musiker hatte seine Trompete im Zug liegen lassen. Eine Reisende nahm sie mit, und weil sie am Abend ins Konzert ging, stand sie plötzlich vor dem Mann, dem das Instrument gehörte. Das Konzert begann nur zwölf Minuten später als geplant.",
     "Und das Wetter: Morgen regnet es im Norden weiter. Passen Sie also gut auf Ihr Altpapier auf!"
    ],
    "tabella": [
     [
      "Alter der Rentnerin",
      "68",
      [
       "achtundsechzig",
       "68 Jahre",
       "Achtundsechzigjährige"
      ]
     ],
     [
      "Gewinn (in Millionen Euro)",
      "1,8",
      [
       "1.8",
       "1,8 Millionen",
       "1,8 Millionen Euro",
       "eins Komma acht",
       "1 800 000"
      ]
     ],
     [
      "Tag, an dem sie das Altpapier wegbrachte",
      "Dienstag",
      [
       "am Dienstag"
      ]
     ],
     [
      "Stadt, in der das Konzert stattfand",
      "Bremen",
      [
       "in Bremen"
      ]
     ],
     [
      "Das Konzert begann so viele Minuten später",
      "12",
      [
       "zwölf",
       "12 Minuten",
       "zwölf Minuten"
      ]
     ]
    ],
    "info": [
     [
      "Der Lottoschein lag in einer Zeitung.",
      true
     ],
     [
      "Die Frau will jetzt eine Weltreise machen.",
      false
     ],
     [
      "Ohne den Regen wäre der Schein weg gewesen.",
      true
     ],
     [
      "Der Musiker musste das Konzert absagen.",
      false
     ],
     [
      "Morgen ist es im Norden trocken.",
      false
     ],
     [
      "Der Musiker hatte sein Instrument im Zug vergessen.",
      true
     ]
    ],
    "gloss": {
     "beinahe": "casi",
     "Lottoschein": "(der Lottoschein) boleta de la lotería",
     "Gewinn": "(der Gewinn) premio",
     "Altpapier": "(das Altpapier) papel para reciclar",
     "Lesebrille": "(die Lesebrille) anteojos para leer",
     "Trompete": "(die Trompete) trompeta"
    },
    "citas": {
     "tabella": [
      "Die Achtundsechzigjährige",
      "Der Gewinn: 1,8 Millionen Euro.",
      "Am Dienstag brachte sie ihr Altpapier zum Container.",
      "Auch in Bremen hat der Zufall geholfen.",
      "Das Konzert begann nur zwölf Minuten später als geplant."
     ],
     "info": [
      "hatte im Juli einen Lottoschein gekauft und ihn dann in einer Zeitung vergessen",
      "Kaufen will sie erst mal nur eins: eine neue Lesebrille.",
      "Hätte es nicht geregnet, wäre der Schein wohl für immer verschwunden.",
      "Das Konzert begann nur zwölf Minuten später als geplant.",
      "Morgen regnet es im Norden weiter.",
      "Ein Musiker hatte seine Trompete im Zug liegen lassen."
     ]
    }
   }
  },
  {
   "week": 31,
   "level": "B2",
   "lettura": {
    "title": "Die Waschmaschine und ich",
    "emoji": "🧺",
    "genre": "Glosse",
    "grammar": "pasiva con modales y sein + zu: muss repariert werden, ist zu bezahlen",
    "text": "Am Montag blieb meine Waschmaschine stehen, mitten im Programm, mit meinen sämtlichen Socken im Bauch. Auf dem kleinen Bildschirm stand «E18». In der Anleitung war zu lesen: «Bei E18 muss der Kundendienst gerufen werden.» Das klang beruhigend. Jemand anders würde sich kümmern.\n\nDer Kundendienst war nur telefonisch zu erreichen. Eine freundliche Stimme erklärte mir, dass alle Plätze besetzt seien und dass mein Anruf wichtig sei. Nach vierzig Minuten kannte ich die Musik auswendig. Dann meldete sich ein Herr Schulte. Das Gerät müsse zuerst registriert werden, sagte er, und dafür werde die Nummer auf der Rückseite gebraucht. Auf der Rückseite! Eine Waschmaschine wiegt siebzig Kilo. Ich rief also meinen Nachbarn an, Herrn Özdemir, und zu zweit zogen wir sie von der Wand. Dahinter fanden wir die Nummer, drei Euro in Münzen und einen Löffel, den ich seit 2019 vermisst hatte.\n\nAm Mittwoch kam der Techniker. Er blieb elf Minuten. Er hörte zu, er klopfte, er schüttelte den Kopf wie ein Arzt im Film. Die Pumpe, sagte er, könne nicht repariert, sondern nur ausgetauscht werden. Dafür müsse ein Kostenvoranschlag geschrieben werden. Für den Kostenvoranschlag selbst seien 79 Euro zu bezahlen, die aber abgezogen würden, falls ich den Auftrag erteile. Ich fragte, was die neue Pumpe koste. Das sei erst dem Kostenvoranschlag zu entnehmen.\n\nAm Freitag lag er im Briefkasten: 312 Euro. Eine neue Maschine war für 349 zu haben. Ich setzte mich vor die alte und sah sie an. Zwölf Jahre lang hatte sie meine Wäsche gewaschen, nie hatte sie sich beschwert. Und jetzt sollte sie wegen 37 Euro weggeworfen werden?\n\nHerr Özdemir kam vorbei, um seinen Schraubenzieher zu holen. «Hast du das Sieb schon sauber gemacht?», fragte er. Ich wusste nicht, dass Waschmaschinen ein Sieb haben. Es sitzt vorne unten, hinter einer kleinen Klappe, und in der Anleitung steht auf Seite 34, dass es zweimal im Jahr gereinigt werden muss. Ich hatte die Anleitung nur bis Seite 12 gelesen. Herr Özdemir öffnete die Klappe. Heraus kamen ein Liter Wasser, eine Haarspange, zwei Knöpfe und etwas, das früher vielleicht eine Socke gewesen war.\n\nDann drückte er auf «Start». Die Maschine brummte, drehte sich und wusch weiter, genau dort, wo sie am Montag aufgehört hatte. Wir standen davor wie zwei Väter vor einem Fahrrad ohne Stützräder.\n\nDie 79 Euro waren trotzdem zu bezahlen. Das habe ich dem Kleingedruckten entnommen, auf Seite 2, unten links. Seitdem lese ich alles bis zum Ende. Auch diesen Text habe ich zweimal geprüft. Falls Sie dennoch einen Fehler finden: Bitte ziehen Sie den Stecker, warten Sie zehn Sekunden und lesen Sie noch einmal von vorn.",
    "gloss": {
     "sämtlichen": "todos (mis)",
     "bildschirm": "pantalla",
     "anleitung": "manual de instrucciones",
     "kundendienst": "servicio técnico",
     "beruhigend": "tranquilizador",
     "besetzt": "ocupados",
     "auswendig": "de memoria",
     "rückseite": "parte de atrás",
     "münzen": "monedas",
     "vermisst": "(etwas vermissen) no encontrar, echar de menos",
     "klopfte": "golpeteaba",
     "pumpe": "bomba",
     "ausgetauscht": "cambiada",
     "kostenvoranschlag": "presupuesto",
     "abgezogen": "descontados",
     "auftrag": "(einen Auftrag erteilen) encargar el trabajo",
     "entnehmen": "(ist zu entnehmen) se ve en, figura en",
     "beschwert": "quejado",
     "schraubenzieher": "destornillador",
     "sieb": "filtro",
     "klappe": "tapita",
     "haarspange": "hebilla de pelo",
     "brummte": "ronroneó",
     "stützräder": "rueditas de apoyo",
     "kleingedruckten": "la letra chica",
     "stecker": "enchufe"
    },
    "questions": [
     [
      "Warum muss die Waschmaschine von der Wand gezogen werden?",
      [
       "Unter der Maschine steht Wasser",
       "Die Nummer steht hinten auf dem Gerät",
       "Der Erzähler sucht einen Löffel",
       "Der Techniker braucht mehr Platz zum Arbeiten"
      ],
      "Die Nummer steht hinten auf dem Gerät"
     ],
     [
      "Was schlägt der Techniker vor?",
      [
       "Ein Teil muss ersetzt werden",
       "Man muss nur das Sieb reinigen",
       "Man soll ein neues Gerät kaufen",
       "Er will am Freitag wiederkommen"
      ],
      "Ein Teil muss ersetzt werden"
     ],
     [
      "Warum zögert der Erzähler, eine neue Maschine zu kaufen?",
      [
       "Er findet sie zu klein",
       "Er hängt an der alten",
       "Er hat kein Geld dafür",
       "Er darf sie nicht umtauschen"
      ],
      "Er hängt an der alten"
     ],
     [
      "Was war das wirkliche Problem?",
      [
       "Das Programm war falsch",
       "Die Pumpe war kaputt",
       "Das Sieb war verstopft",
       "Der Stecker war gezogen"
      ],
      "Das Sieb war verstopft"
     ],
     [
      "Über wen macht sich der Text vor allem lustig?",
      [
       "Über den Erzähler selbst",
       "Über den Techniker im Film",
       "Über die Freunde des Nachbarn",
       "Über Herrn Özdemir"
      ],
      "Über den Erzähler selbst"
     ]
    ],
    "vf": [
     [
      "In der Anleitung stand die Lösung.",
      "richtig"
     ],
     [
      "Herr Özdemir war früher Techniker von Beruf.",
      "steht nicht im Text"
     ],
     [
      "Der Techniker blieb fast eine Stunde.",
      "falsch",
      "Er blieb elf Minuten."
     ],
     [
      "Herr Özdemir hat die Maschine wieder in Gang gebracht.",
      "richtig"
     ],
     [
      "Der Erzähler musste für den Kostenvoranschlag nichts bezahlen.",
      "falsch",
      "Die 79 Euro waren trotzdem zu bezahlen."
     ]
    ],
    "hunt": {
     "label": "Tocá los infinitivos que van con «zu» y los participios de «muss … werden»",
     "targets": [
      "lesen",
      "gerufen",
      "erreichen",
      "registriert",
      "ausgetauscht",
      "geschrieben",
      "bezahlen",
      "entnehmen",
      "gereinigt"
     ]
    }
   },
   "ascolto": {
    "title": "Da muss nur Luft raus",
    "genre": "Gespräch mit dem Hausmeister",
    "es": "La calefacción de la señora Albers no anda desde el viernes. Por fin llega el señor Kowalski, el encargado del edificio.",
    "speakers": [
     "Frau Albers, Mieterin",
     "Herr Kowalski, Hausmeister"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Herr Kowalski, endlich! Kommen Sie rein, aber lassen Sie die Jacke lieber an. Im Wohnzimmer sind es vierzehn Grad."
     ],
     [
      "B",
      "Na, dann schauen wir mal. Seit wann ist die Heizung denn kalt?"
     ],
     [
      "A",
      "Seit Freitag. Und sie gluckert! Nachts klingt das, als würde jemand unter Wasser reden."
     ],
     [
      "B",
      "Das ist doch ein gutes Zeichen."
     ],
     [
      "A",
      "Ein gutes Zeichen?"
     ],
     [
      "B",
      "Ja, klar. Wenn es gluckert, ist Luft drin. Da muss nichts ausgetauscht werden, da muss nur Luft raus. Haben Sie so einen kleinen Schlüssel für die Heizung?"
     ],
     [
      "A",
      "Einen was?"
     ],
     [
      "B",
      "Macht nichts, ich habe immer drei dabei. Aber ein Glas brauche ich, und einen alten Lappen."
     ],
     [
      "A",
      "Hier, bitte. Muss die Heizung nicht zuerst ausgeschaltet werden?"
     ],
     [
      "B",
      "Doch, doch. Ist schon erledigt: Die Pumpe unten im Keller ist vorhin ausgeschaltet worden, von mir. So, jetzt halten Sie mal das Glas unter das Ventil. Nicht so weit weg!"
     ],
     [
      "A",
      "Es zischt! Ist das gefährlich?"
     ],
     [
      "B",
      "Ach was, das ist nur die Luft. Und jetzt kommt gleich Wasser. Sehen Sie? Fertig, Ventil zu."
     ],
     [
      "A",
      "Wie, das war's schon? Und dafür habe ich drei Nächte im Skianzug geschlafen?"
     ],
     [
      "B",
      "Tja, das wird einem halt nicht gesagt. Eigentlich sollte das jeden Herbst gemacht werden, in jeder Wohnung. Und das können Sie sogar selbst."
     ],
     [
      "A",
      "Aber in der Anleitung steht: «Das Gerät darf nur vom Fachmann geöffnet werden.»"
     ],
     [
      "B",
      "Damit ist der große Kessel im Keller gemeint, nicht Ihr Heizkörper hier."
     ],
     [
      "A",
      "Und was kostet mich das jetzt?"
     ],
     [
      "B",
      "Nichts. Aber eins muss noch erledigt werden: Unten muss der Wasserdruck geprüft werden. Wenn viel Luft rauskommt, fehlt nämlich oft Wasser."
     ],
     [
      "A",
      "Trinken Sie vorher wenigstens einen Kaffee?"
     ],
     [
      "B",
      "Da sage ich nicht Nein. Sagen Sie mal, der Wasserhahn da in der Küche, tropft der schon lange?"
     ],
     [
      "A",
      "Der? Na ja, seit ungefähr zwei Jahren."
     ],
     [
      "B",
      "Zwei Jahre! Frau Albers, der Kaffee muss warten."
     ]
    ],
    "gloss": {
     "gluckert": "(gluckern) hace glu glu",
     "raus": "(da muss nur Luft raus) solo hay que sacarle el aire: forma hablada de «heraus»",
     "Lappen": "(der Lappen) trapo",
     "vorhin": "hace un rato",
     "Ventil": "(das Ventil) válvula",
     "zischt": "(zischen) hace «pssss»",
     "tja": "y bueno…",
     "halt": "(das wird einem halt nicht gesagt) eso, claro, nadie te lo dice",
     "Skianzug": "(der Skianzug) traje de esquí",
     "Fachmann": "(der Fachmann) especialista, técnico",
     "Kessel": "(der Kessel) caldera",
     "gemeint": "(damit ist … gemeint) eso se refiere a…",
     "Heizkörper": "(der Heizkörper) radiador",
     "Wasserdruck": "(der Wasserdruck) presión del agua",
     "nämlich": "es que",
     "tropft": "(tropfen) gotea"
    },
    "questions": [
     [
      "Warum gefällt dem Hausmeister das Geräusch?",
      [
       "Er hört daran, dass die Heizung neu ist",
       "Er weiß jetzt, dass nur Luft drin ist",
       "Er merkt so, dass die Pumpe läuft",
       "Er findet die Wohnung dadurch schneller"
      ],
      "Er weiß jetzt, dass nur Luft drin ist"
     ],
     [
      "Was muss Frau Albers bei der Reparatur tun?",
      [
       "Das Glas unter das Ventil halten",
       "Im Keller die Pumpe ausschalten",
       "Den Schlüssel aus dem Keller holen",
       "Einen Fachmann anrufen"
      ],
      "Das Glas unter das Ventil halten"
     ],
     [
      "Warum erwähnt Frau Albers den Skianzug?",
      [
       "Sie will am Wochenende in die Berge",
       "Herr Kowalski soll sich wärmer anziehen",
       "Sie sucht ihn schon seit drei Nächten",
       "Sie hat lange für eine Kleinigkeit gefroren"
      ],
      "Sie hat lange für eine Kleinigkeit gefroren"
     ],
     [
      "Für welches Gerät gilt der Satz aus der Anleitung?",
      [
       "Für den Heizkörper im Wohnzimmer",
       "Für den Wasserhahn in der Küche",
       "Für den Kessel im Keller",
       "Für alle Heizkörper im Haus"
      ],
      "Für den Kessel im Keller"
     ],
     [
      "Warum muss der Kaffee am Ende warten?",
      [
       "Herr Kowalski will gleich den Wasserhahn reparieren",
       "Herr Kowalski muss sofort zu einer anderen Mieterin",
       "Herr Kowalski trinkt bei der Arbeit nie Kaffee",
       "Herr Kowalski findet den Kaffee noch zu heiß"
      ],
      "Herr Kowalski will gleich den Wasserhahn reparieren"
     ]
    ],
    "vf": [
     [
      "Frau Albers wohnt allein in der Wohnung.",
      "steht nicht im Text"
     ],
     [
      "Die Pumpe wurde vor der Reparatur ausgeschaltet.",
      "richtig"
     ],
     [
      "Frau Albers muss vierzig Euro bezahlen.",
      "falsch"
     ],
     [
      "Im Keller muss noch etwas geprüft werden.",
      "richtig"
     ]
    ],
    "citas": {
     "questions": [
      "Wenn es gluckert, ist Luft drin. Da muss nichts ausgetauscht werden, da muss nur Luft raus.",
      "So, jetzt halten Sie mal das Glas unter das Ventil.",
      "Wie, das war's schon? Und dafür habe ich drei Nächte im Skianzug geschlafen?",
      "Damit ist der große Kessel im Keller gemeint, nicht Ihr Heizkörper hier.",
      "der Wasserhahn da in der Küche, tropft der schon lange? […] Zwei Jahre! Frau Albers, der Kaffee muss warten."
     ],
     "vf": [
      "",
      "Die Pumpe unten im Keller ist vorhin ausgeschaltet worden, von mir.",
      "Und was kostet mich das jetzt? […] Nichts.",
      "Unten muss der Wasserdruck geprüft werden."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "contar qué pasó",
      [
       "waschmaschine",
       "e18"
      ]
     ],
     [
      "decir qué estuvo mal",
      [
       "techniker",
       "sieb"
      ]
     ],
     [
      "pedir la devolución",
      [
       "79 euro",
       "erstatt"
      ]
     ],
     [
      "poner un plazo",
      [
       "bis zum",
       "frist",
       "tagen"
      ]
     ]
    ],
    "genre": "formeller_brief",
    "title": "Beschwerde über den Kundendienst",
    "fonte": "lettura",
    "min": 134,
    "max": 194,
    "t": "Du bist der Erzähler. Schreib einen Beschwerdebrief an die Firma: Schildere kurz, was passiert ist, erkläre, warum du mit dem Kundendienst unzufrieden bist, und fordere das Geld für den Kostenvoranschlag zurück. Setz eine Frist.",
    "es": "Carta de reclamo a la empresa: qué pasó, por qué no estás conforme, qué pedís y hasta cuándo. Registro formal, con *Sie*. Usá *muss … werden* o *ist zu*.",
    "model": "Sehr geehrte Damen und Herren,\n\nam 6. Mai blieb meine Waschmaschine mit der Meldung «E18» stehen. Laut Anleitung muss in diesem Fall der Kundendienst gerufen werden. Das habe ich getan.\n\nIhr Techniker war elf Minuten in meiner Wohnung und erklärte, die Pumpe müsse ausgetauscht werden. Dafür erhielt ich einen Kostenvoranschlag über 312 Euro. Zwei Tage später hat mein Nachbar das Sieb gereinigt. Seitdem funktioniert das Gerät wieder. Die Pumpe war also nie kaputt.\n\nIch bin sehr unzufrieden. Ein Fachmann hätte zuerst das Sieb prüfen müssen, denn in Ihrer eigenen Anleitung steht, dass es regelmäßig zu reinigen ist. Dass man mir stattdessen eine teure Reparatur anbietet, kann ich nicht akzeptieren.\n\nDeshalb fordere ich Sie auf, mir die 79 Euro für den Kostenvoranschlag zu erstatten. Bitte überweisen Sie den Betrag bis zum 30. Mai auf mein Konto. Eine Kopie der Rechnung liegt bei. Sollte ich bis dahin nichts von Ihnen hören, werde ich mich an die Verbraucherzentrale wenden.\n\nMit freundlichen Grüßen\nMartín Pereyra"
   },
   "breve": {
    "title": "Bitte bleiben Sie am Apparat",
    "genre": "Bandansage",
    "es": "El contestador automático del servicio técnico de una marca de lavarropas.",
    "speaker": "Automatische Stimme",
    "voice": 1,
    "text": [
     "Herzlich willkommen beim Kundendienst der Firma Waschblitz. Ihr Anruf ist uns wichtig. Bitte halten Sie Ihre Gerätenummer bereit. Sie steht auf der Rückseite des Geräts und besteht aus neun Ziffern.",
     "Wenn Ihr Gerät repariert werden muss, drücken Sie die Eins. Wenn ein Termin verschoben werden soll, drücken Sie die Zwei. Für Fragen zu einer Rechnung drücken Sie die Drei.",
     "Bitte beachten Sie: Geräte, die älter als zehn Jahre sind, können nicht immer repariert werden, weil manche Ersatzteile nicht mehr hergestellt werden. Der Besuch des Technikers kostet 59 Euro. Dieser Betrag muss auch dann bezahlt werden, wenn Sie den Auftrag nicht erteilen.",
     "Zurzeit sind alle Plätze besetzt. Die Wartezeit beträgt ungefähr 25 Minuten. Schneller geht es im Internet: Dort können Termine Tag und Nacht gebucht werden. Bleiben Sie bitte am Apparat. Und öffnen Sie das Gerät bis dahin nicht selbst!"
    ],
    "tabella": [
     [
      "Zahl der Ziffern in der Gerätenummer",
      "9",
      [
       "neun",
       "9 Ziffern",
       "neun Ziffern"
      ]
     ],
     [
      "Taste, um einen Termin zu verschieben",
      "2",
      [
       "zwei",
       "die Zwei",
       "die 2"
      ]
     ],
     [
      "Preis für den Besuch des Technikers (Euro)",
      "59",
      [
       "neunundfünfzig",
       "59 Euro",
       "59 €"
      ]
     ],
     [
      "Wartezeit (Minuten)",
      "25",
      [
       "fünfundzwanzig",
       "25 Minuten",
       "ungefähr 25"
      ]
     ]
    ],
    "info": [
     [
      "Die Gerätenummer steht hinten am Gerät.",
      true
     ],
     [
      "Wer keine Reparatur will, muss nichts bezahlen.",
      false
     ],
     [
      "Für alte Geräte gibt es manchmal keine Teile mehr.",
      true
     ],
     [
      "Bei Fragen zur Rechnung drückt man die Eins.",
      false
     ],
     [
      "Im Internet kann man auch nachts einen Termin buchen.",
      true
     ],
     [
      "Man soll das Gerät schon einmal öffnen.",
      false
     ]
    ],
    "gloss": {
     "Ziffern": "(die Ziffer) cifras, dígitos",
     "verschoben": "(verschieben) pasado para otro día",
     "Betrag": "(der Betrag) monto",
     "erteilen": "(den Auftrag erteilen) encargar el trabajo",
     "beträgt": "(betragen) es de",
     "apparat": "(am Apparat bleiben) no cortar, seguir en línea"
    },
    "citas": {
     "tabella": [
      "besteht aus neun Ziffern",
      "Wenn ein Termin verschoben werden soll, drücken Sie die Zwei.",
      "Der Besuch des Technikers kostet 59 Euro.",
      "Die Wartezeit beträgt ungefähr 25 Minuten."
     ],
     "info": [
      "Sie steht auf der Rückseite des Geräts",
      "Dieser Betrag muss auch dann bezahlt werden, wenn Sie den Auftrag nicht erteilen.",
      "weil manche Ersatzteile nicht mehr hergestellt werden",
      "Für Fragen zu einer Rechnung drücken Sie die Drei.",
      "Dort können Termine Tag und Nacht gebucht werden.",
      "Und öffnen Sie das Gerät bis dahin nicht selbst!"
     ]
    }
   }
  },
  {
   "week": 32,
   "level": "B2",
   "fuente": "w-32",
   "ascolto": {
    "title": "Der Zaun kommt zur Sprache",
    "genre": "Sitzung im Gartenverein",
    "es": "En Alemania mucha gente de la ciudad alquila una quinta chiquita en un club de jardines, con reglas para todo. En la reunión de hoy, el señor Brandl se queja de lo que armó su vecina nueva.",
    "speakers": [
     "Frau Yilmaz, Vorsitzende",
     "Herr Brandl",
     "Nele, seine neue Nachbarin"
    ],
    "sexes": [
     "f",
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "So, liebe Gartenfreunde, kommen wir zum letzten Punkt der Tagesordnung: der Zaun zwischen Garten zwölf und Garten dreizehn. Herr Brandl, Sie wollten das zur Sprache bringen."
     ],
     [
      "B",
      "Allerdings! Seit vierzig Jahren gilt bei uns die Regel: höchstens ein Meter zwanzig. Und auf Nummer dreizehn steht jetzt so ein, na ja, so ein Ding aus Ästen, fast zwei Meter hoch!"
     ],
     [
      "C",
      "Das ist eine Hecke aus totem Holz, Herr Brandl. Da wohnen Igel drin."
     ],
     [
      "B",
      "Das ist ein Haufen Holz!"
     ],
     [
      "A",
      "Moment mal, bitte einer nach dem anderen. Nele, möchten Sie dazu Stellung nehmen?"
     ],
     [
      "C",
      "Gern. Also, von den ein Meter zwanzig wusste ich ehrlich gesagt nichts. Mir hat ja keiner Bescheid gesagt. Und ich finde, wir sollten mehr Rücksicht auf die Tiere nehmen."
     ],
     [
      "B",
      "Und wer nimmt Rücksicht auf mich? Seit drei Wochen haben meine Tomaten keine Sonne mehr!"
     ],
     [
      "C",
      "Oh. Die Tomaten? Das ist natürlich was anderes. Warum haben Sie denn nichts gesagt?"
     ],
     [
      "B",
      "Ich habe doch laut genug gehustet."
     ],
     [
      "A",
      "Husten ist aber kein Antrag, Herr Brandl."
     ],
     [
      "C",
      "Wissen Sie was? Ich mache die Hecke morgen niedriger. Ein Meter zwanzig, versprochen. Und die Igel bekommen bei mir hinten ein neues Haus."
     ],
     [
      "B",
      "Hm. Na ja. So schlimm sind die Igel ja auch nicht. Die fressen wenigstens die Schnecken."
     ],
     [
      "A",
      "Das klingt doch nach einem Kompromiss! Dann müssen wir heute ja gar keine Entscheidung mehr treffen."
     ],
     [
      "B",
      "Doch, doch. Ich möchte noch einen Antrag stellen."
     ],
     [
      "A",
      "Jetzt noch? Herr Brandl, es ist halb zehn."
     ],
     [
      "B",
      "Es geht ganz schnell. Ich stelle den Antrag, dass die Igel bleiben. Und dass man neuen Mitgliedern in Zukunft vorher Bescheid sagt."
     ],
     [
      "A",
      "Wer ist dafür? Alle. Schön, dann kommt das so ins Protokoll."
     ],
     [
      "C",
      "Danke, Herr Brandl! Und darf ich Sie noch um etwas bitten? Allein schaffe ich das morgen mit der Hecke nicht."
     ],
     [
      "B",
      "Um acht bin ich da. Ich bringe die Säge mit. Und Tomaten, falls noch welche rot werden."
     ],
     [
      "A",
      "Das schreibe ich jetzt nicht ins Protokoll. Aber schade ist es schon: So eine Säge sagt manchmal mehr als zwei Stunden Sitzung."
     ]
    ],
    "gloss": {
     "zur": "(zur Sprache bringen) plantear, poner el tema sobre la mesa",
     "allerdings": "¡ya lo creo!",
     "höchstens": "como máximo",
     "Ästen": "(der Ast) ramas",
     "Hecke": "(die Hecke) cerco (de plantas o de ramas)",
     "Igel": "(der Igel) erizos",
     "Haufen": "(der Haufen) montón",
     "stellung": "(Stellung nehmen zu) dar su opinión sobre algo",
     "rücksicht": "(Rücksicht nehmen auf) tener consideración con",
     "gehustet": "(husten) tosido",
     "antrag": "(einen Antrag stellen) presentar una moción, un pedido",
     "Schnecken": "(die Schnecke) caracoles, babosas",
     "ja": "(so schlimm sind sie ja auch nicht) bueno, tan terribles no son",
     "doch": "(Doch, doch) sí, sí: contradice un «no»",
     "Säge": "(die Säge) serrucho",
     "falls": "por si, si es que"
    },
    "questions": [
     [
      "Was ärgert Herrn Brandl am meisten?",
      [
       "Die Igel haben seine Tomaten gefressen",
       "Nele hat ihn nie am Zaun gegrüßt",
       "Seine Tomaten stehen im Schatten",
       "Sein eigener Zaun ist zu niedrig"
      ],
      "Seine Tomaten stehen im Schatten"
     ],
     [
      "Warum ist Neles Hecke zu hoch?",
      [
       "Sie kannte die Regel nicht",
       "Sie wollte Herrn Brandl nicht sehen",
       "Frau Yilmaz hatte es ihr erlaubt",
       "Sie hatte falsch gemessen"
      ],
      "Sie kannte die Regel nicht"
     ],
     [
      "Was meint Frau Yilmaz mit «Husten ist aber kein Antrag»?",
      [
       "Kranke sollen lieber zu Hause bleiben",
       "Anträge schickt man mit der Post",
       "Herr Brandl hat heute genug geredet",
       "Man muss klar sagen, was man möchte"
      ],
      "Man muss klar sagen, was man möchte"
     ],
     [
      "Wofür stimmen am Ende alle?",
      [
       "Die Zäune dürfen höher werden",
       "Die Igel dürfen im Garten bleiben",
       "Nele muss ihren Garten abgeben",
       "Herr Brandl leitet die nächste Sitzung"
      ],
      "Die Igel dürfen im Garten bleiben"
     ],
     [
      "Woran merkt man, dass der Streit vorbei ist?",
      [
       "Herr Brandl hilft Nele bei der Arbeit",
       "Herr Brandl schenkt Nele seinen Garten",
       "Nele will keine Tiere mehr im Garten",
       "Beide unterschreiben das Protokoll"
      ],
      "Herr Brandl hilft Nele bei der Arbeit"
     ]
    ],
    "vf": [
     [
      "Herr Brandl hatte schon vorher mit Nele über die Tomaten gesprochen.",
      "falsch"
     ],
     [
      "Nele will die Hecke niedriger machen.",
      "richtig"
     ],
     [
      "Nele hat zwei kleine Kinder.",
      "steht nicht im Text"
     ],
     [
      "Herr Brandl sieht am Ende auch etwas Gutes an den Igeln.",
      "richtig"
     ]
    ],
    "citas": {
     "questions": [
      "Seit drei Wochen haben meine Tomaten keine Sonne mehr!",
      "Also, von den ein Meter zwanzig wusste ich ehrlich gesagt nichts.",
      "Warum haben Sie denn nichts gesagt? […] Ich habe doch laut genug gehustet.",
      "Ich stelle den Antrag, dass die Igel bleiben. […] Wer ist dafür? Alle.",
      "Um acht bin ich da. Ich bringe die Säge mit."
     ],
     "vf": [
      "Warum haben Sie denn nichts gesagt?",
      "Ich mache die Hecke morgen niedriger.",
      "",
      "Die fressen wenigstens die Schnecken."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "el gesto de Brandt",
      [
       "brandt",
       "kniefall"
      ]
     ],
     [
      "cómo reaccionó la gente",
      [
       "prozent",
       "kritik",
       "übertrieben"
      ]
     ],
     [
      "tu posición",
      [
       "meiner meinung",
       "ich finde",
       "überzeugt"
      ]
     ],
     [
      "otro ejemplo",
      [
       "argentinien",
       "in meinem land",
       "heute"
      ]
     ]
    ],
    "genre": "leserbrief",
    "title": "Eine Geste ohne Worte",
    "fonte": "lettura",
    "min": 137,
    "max": 197,
    "t": "Eine Zeitschrift fragt: «Können Gesten in der Politik mehr bewirken als Worte?» Schreib einen Leserbrief: Nimm den Kniefall von Willy Brandt als Beispiel, sag, wie die Leute damals reagierten, nimm Stellung und nenn ein Beispiel von heute oder aus deinem Land.",
    "es": "Carta de lector sobre si los gestos pueden más que las palabras: el ejemplo de Brandt, cómo reaccionó la gente, tu posición y un ejemplo tuyo. Usá *eine Entscheidung treffen, eine Rolle spielen, zum Ausdruck bringen*.",
    "model": "Sehr geehrte Redaktion,\n\nSie fragen, ob Gesten in der Politik mehr bewirken als Worte. Meiner Meinung nach lautet die Antwort: manchmal schon.\n\nDas beste Beispiel ist der Kniefall von Willy Brandt in Warschau 1970. In Deutschland war er damals umstritten. Laut einer Umfrage fand fast die Hälfte der Befragten die Geste übertrieben, und die Opposition übte scharfe Kritik. Trotzdem hat sie eine größere Rolle gespielt als viele Reden. Den Vertrag kennt heute kaum noch jemand, das Bild kennen Millionen.\n\nDer Grund ist einfach: Brandt traf die Entscheidung in diesem Moment, und das hat man ihm geglaubt. Er brachte etwas zum Ausdruck, was man nicht sagen konnte. Eine geplante Geste mit zehn Kameras wirkt dagegen oft leer. Auch in Argentinien gibt es Politiker, die gern Kinder umarmen, sobald ein Fotograf in der Nähe ist. Daran erinnert sich niemand.\n\nEine Geste ersetzt keinen Vertrag. Aber ohne sie bleibt ein Vertrag nur Papier.\n\nMit freundlichen Grüßen\nDiego Ferrari"
   },
   "breve": {
    "title": "Die Altstadt wird autofrei",
    "genre": "Lokalnachrichten",
    "es": "El informativo de una radio local: la ciudad decidió sacar los autos del centro histórico.",
    "speaker": "Nachrichtensprecher",
    "voice": 0,
    "text": [
     "Radio Nordstadt, die Nachrichten um acht. Der Stadtrat hat gestern Abend nach langer Diskussion eine Entscheidung getroffen: Die Altstadt wird autofrei. Die neue Regel tritt am 1. Mai in Kraft.",
     "Vor der Abstimmung hatten vor allem die Geschäfte Kritik geübt. Die Stadt stellt nun am Stadtrand 300 kostenlose Parkplätze zur Verfügung. Von dort fährt alle zehn Minuten ein Bus ins Zentrum.",
     "Für den Vorschlag stimmten 27 Mitglieder des Stadtrats, 19 waren dagegen. Eine wichtige Rolle spielte ein Kompromiss: Wer in der Altstadt wohnt, darf weiter mit dem Auto bis vor die Tür fahren, aber nur bis zehn Uhr morgens.",
     "Fragen können die Bürger am Donnerstag stellen. Dann nimmt die Bürgermeisterin im Rathaus Stellung. Beginn ist um 18 Uhr 30, eine Anmeldung ist nicht nötig. Die nächsten Nachrichten hören Sie um neun."
    ],
    "tabella": [
     [
      "Tag, an dem die Regel in Kraft tritt",
      "1. Mai",
      [
       "1 Mai",
       "1.5.",
       "am 1. Mai",
       "erster Mai"
      ]
     ],
     [
      "Zahl der kostenlosen Parkplätze",
      "300",
      [
       "dreihundert",
       "300 Parkplätze"
      ]
     ],
     [
      "Der Bus fährt alle … Minuten",
      "10",
      [
       "zehn",
       "10 Minuten",
       "alle zehn Minuten",
       "alle 10 Minuten"
      ]
     ],
     [
      "Stimmen für den Vorschlag",
      "27",
      [
       "siebenundzwanzig"
      ]
     ],
     [
      "Beginn am Donnerstag (Uhrzeit)",
      "18.30",
      [
       "18:30",
       "18.30 Uhr",
       "18 Uhr 30",
       "halb sieben",
       "um halb sieben",
       "6.30"
      ]
     ]
    ],
    "info": [
     [
      "Die Geschäfte waren mit dem Plan nicht zufrieden.",
      true
     ],
     [
      "Die Parkplätze am Stadtrand kosten etwas.",
      false
     ],
     [
      "Wer dort wohnt, darf morgens noch mit dem Auto fahren.",
      true
     ],
     [
      "Der ganze Stadtrat war für den Vorschlag.",
      false
     ],
     [
      "Die Bürgermeisterin beantwortet am Donnerstag Fragen.",
      true
     ],
     [
      "Man muss sich für den Donnerstag anmelden.",
      false
     ]
    ],
    "gloss": {
     "Stadtrat": "(der Stadtrat) concejo deliberante",
     "tritt": "(in Kraft treten) entrar en vigencia",
     "kritik": "(Kritik üben an) criticar",
     "verfügung": "(zur Verfügung stellen) poner a disposición",
     "rolle": "(eine Rolle spielen) tener un papel, pesar"
    },
    "citas": {
     "tabella": [
      "Die neue Regel tritt am 1. Mai in Kraft.",
      "300 kostenlose Parkplätze",
      "Von dort fährt alle zehn Minuten ein Bus ins Zentrum.",
      "Für den Vorschlag stimmten 27 Mitglieder des Stadtrats",
      "Beginn ist um 18 Uhr 30"
     ],
     "info": [
      "Vor der Abstimmung hatten vor allem die Geschäfte Kritik geübt.",
      "Die Stadt stellt nun am Stadtrand 300 kostenlose Parkplätze zur Verfügung.",
      "Wer in der Altstadt wohnt, darf weiter mit dem Auto bis vor die Tür fahren, aber nur bis zehn Uhr morgens.",
      "19 waren dagegen",
      "Dann nimmt die Bürgermeisterin im Rathaus Stellung.",
      "eine Anmeldung ist nicht nötig"
     ]
    }
   }
  },
  {
   "week": 33,
   "level": "B2",
   "lettura": {
    "title": "Die Nachtwache",
    "emoji": "🏛️",
    "genre": "Erzählung",
    "grammar": "participios como adjetivo: der schlafende Hund, die geschlossene Tür",
    "text": "Um zehn Uhr abends gehörte das Museum Herrn Lindner. So sah er es jedenfalls. Tagsüber kamen die redenden, fotografierenden, kauenden Menschen, und sie sahen nichts. Nachts kam er, mit einer Taschenlampe und einer Thermoskanne, und ging langsam durch die verlassenen Säle.\n\nSeit einunddreißig Jahren machte er dieselbe Runde. Er kannte die knarrende Stelle im Parkett vor den Holländern und den tropfenden Wasserhahn im Keller. Er kannte vor allem die Bilder. Nicht aus Büchern; er hatte nie eines über Kunst gelesen. Er kannte sie, wie man Nachbarn kennt. Den müde blickenden Kaufmann in Saal vier grüßte er mit einem Nicken. Mit der lesenden Frau in Saal sieben sprach er manchmal sogar. Sie las seit 1662 denselben Brief, und Herr Lindner hatte im Laufe der Jahre viele Vermutungen darüber angestellt, was darin stand.\n\nIn dieser Nacht, seiner vorletzten, war etwas anders. Zuerst wusste er nicht, was. Der Kaufmann blickte müde wie immer. Die geschlossenen Fenster waren geschlossen. Dann, in Saal sieben, blieb der wandernde Lichtkreis der Taschenlampe stehen. Auf der Bank gegenüber der lesenden Frau lag ein zusammengefalteter Zettel.\n\nGefundene Gegenstände waren abzugeben, das stand in der Vorschrift. Herr Lindner setzte sich. Er sah den Zettel an, dann die Frau, dann wieder den Zettel. In einunddreißig Jahren hatte er nie etwas getan, was nicht in der Vorschrift stand. Er faltete ihn auf.\n\n«Liebe Unbekannte», stand da in einer kindlichen, stark nach links fallenden Schrift. «Wir waren heute mit der Klasse hier. Alle sind weitergegangen, aber ich nicht. Ich glaube, in deinem Brief steht, dass jemand nicht kommt. Du siehst aus wie meine Mutter, wenn sie so etwas liest. Ich wollte dir nur sagen, dass es irgendwann besser wird. Deine Mira, 5b.»\n\nHerr Lindner las den Zettel zweimal. Dann hob er die Taschenlampe und betrachtete das Gesicht der Frau, das er Tausende Male gesehen hatte: die gesenkten Augen, den leicht geöffneten Mund, die Hand, die den Brief eine Spur zu fest hielt. Er hatte immer gedacht, es sei ein Liebesbrief. Ein Heiratsantrag vielleicht. In all den Jahren war ihm die Hand nicht aufgefallen.\n\nDraußen fuhr die erste Straßenbahn. Er hätte längst im Keller sein müssen, beim tropfenden Wasserhahn. Stattdessen nahm er den Bleistift aus der Brusttasche, mit dem er sonst die Uhrzeiten eintrug, und drehte den Zettel um. Er schrieb langsam, denn er war das Schreiben nicht gewohnt.\n\n«Liebe Mira», schrieb er. «Du hast recht mit dem Brief. Ich habe einunddreißig Jahre gebraucht und du einen Vormittag. Es ist übrigens schon besser geworden. Sie hat ja jetzt uns.»\n\nDann fiel ihm ein, dass er nicht wusste, wohin damit. Eine 5b gab es an jeder Schule der Stadt. Er dachte eine Weile nach. Schließlich faltete er den Zettel wieder zusammen, genau wie er gelegen hatte, und legte ihn auf die Bank zurück. Kinder, die stehen bleiben, dachte er, kommen wieder.\n\nIn sein Heft trug er ein: «Saal 7, 5.40 Uhr. Keine besonderen Vorkommnisse.» Es war die erste Lüge in einunddreißig Jahren, und sie war sehr gut geschrieben.",
    "gloss": {
     "kauenden": "que mastican",
     "taschenlampe": "linterna",
     "säle": "salas",
     "knarrende": "que cruje",
     "parkett": "piso de madera",
     "tropfenden": "que gotea",
     "kaufmann": "comerciante",
     "nicken": "gesto con la cabeza",
     "vermutungen": "(Vermutungen anstellen) hacer conjeturas",
     "vorletzten": "anteúltima",
     "lichtkreis": "círculo de luz",
     "zusammengefalteter": "doblado",
     "zettel": "papelito",
     "abzugeben": "(waren abzugeben) había que entregarlos",
     "vorschrift": "reglamento",
     "faltete": "(auffalten) desdobló",
     "schrift": "letra",
     "gesenkten": "bajos (los ojos)",
     "spur": "(eine Spur zu) un poquito demasiado",
     "heiratsantrag": "propuesta de casamiento",
     "aufgefallen": "llamado la atención",
     "bleistift": "lápiz",
     "brusttasche": "bolsillo del pecho",
     "eintrug": "(eintragen) anotaba",
     "gewohnt": "acostumbrado",
     "vorkommnisse": "novedades, incidentes"
    },
    "questions": [
     [
      "Was unterscheidet Herrn Lindner von den Besuchern?",
      [
       "Er arbeitet erst seit Kurzem hier",
       "Er schaut die Bilder wirklich an",
       "Er versteht viel von Kunst",
       "Er fotografiert nur nachts"
      ],
      "Er schaut die Bilder wirklich an"
     ],
     [
      "Warum ist es für ihn ungewöhnlich, den Zettel zu öffnen?",
      [
       "Er hält sich sonst immer an die Regeln",
       "Er kann nicht gut lesen",
       "Er hat Angst vor der Frau",
       "Er hat in all den Jahren nie etwas gefunden"
      ],
      "Er hält sich sonst immer an die Regeln"
     ],
     [
      "Was hat Mira an der Frau bemerkt?",
      [
       "Dass sie eine traurige Nachricht liest",
       "Dass der Brief gar nicht von einem Mann ist",
       "Dass sie auf den Zug wartet",
       "Dass sie sehr jung ist"
      ],
      "Dass sie eine traurige Nachricht liest"
     ],
     [
      "Welches Detail sieht Herr Lindner jetzt zum ersten Mal?",
      [
       "Dass das Fenster im Bild offen steht",
       "Wie fest die Hand den Brief hält",
       "Welche Farbe das Kleid hat",
       "Wer das Bild gemalt hat"
      ],
      "Wie fest die Hand den Brief hält"
     ],
     [
      "Warum schreibt er «Keine besonderen Vorkommnisse»?",
      [
       "Er behält das Erlebte für sich",
       "Es ist wirklich nichts passiert",
       "Er hat alles schon vergessen",
       "Er will den Zettel verkaufen"
      ],
      "Er behält das Erlebte für sich"
     ]
    ],
    "vf": [
     [
      "Mira kommt später noch einmal ins Museum.",
      "steht nicht im Text"
     ],
     [
      "Mira war mit ihrer Schulklasse im Museum.",
      "richtig"
     ],
     [
      "Es ist seine allerletzte Nacht im Museum.",
      "falsch",
      "In dieser Nacht, seiner vorletzten"
     ],
     [
      "Herr Lindner hat viele Bücher über Kunst gelesen.",
      "falsch",
      "er hatte nie eines über Kunst gelesen"
     ],
     [
      "Herr Lindner lässt seine Antwort im Museum liegen.",
      "richtig"
     ]
    ],
    "hunt": {
     "label": "Tocá los participios que hacen de adjetivo (knarrende, geschlossenen)",
     "targets": [
      "redenden",
      "verlassenen",
      "knarrende",
      "tropfenden",
      "blickenden",
      "lesenden",
      "geschlossenen",
      "wandernde",
      "zusammengefalteter",
      "gesenkten",
      "geöffneten"
     ]
    }
   },
   "ascolto": {
    "title": "Vor dem Nebelmeer",
    "genre": "Gespräch im Museum",
    "es": "En la Kunsthalle de Hamburgo, Hanna quiere mostrarle a Ben un cuadro famoso de Caspar David Friedrich. Ben tiene hambre y le duelen los pies.",
    "speakers": [
     "Hanna",
     "Ben"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Ben, jetzt komm doch mal her! Das hier musst du dir ansehen."
     ],
     [
      "B",
      "Noch ein Bild? Hanna, ich habe brennende Füße und einen knurrenden Magen."
     ],
     [
      "A",
      "Nur fünf Minuten. Das ist Caspar David Friedrich, «Der Wanderer über dem Nebelmeer». Dafür sind wir doch hier!"
     ],
     [
      "B",
      "Ach, das kenne ich. Das hängt bei meinem Zahnarzt."
     ],
     [
      "A",
      "Eben. Jeder kennt es, und keiner guckt hin. Also: Was siehst du?"
     ],
     [
      "B",
      "Na ja, einen Mann von hinten."
     ],
     [
      "A",
      "Und weiter?"
     ],
     [
      "B",
      "Er steht auf einem dunklen Felsen, in einem grünen Mantel, mit einem Stock in der Hand. Und beim Friseur war er auch schon lange nicht mehr."
     ],
     [
      "A",
      "Da oben weht halt Wind! Und was ist im Hintergrund?"
     ],
     [
      "B",
      "Nebel. Ein paar Felsen ragen da raus, und ganz hinten sind Berge."
     ],
     [
      "A",
      "Und jetzt die Preisfrage: Was macht der Mann für ein Gesicht?"
     ],
     [
      "B",
      "Woher soll ich das wissen? Er steht doch mit dem Rücken zu uns."
     ],
     [
      "A",
      "Genau das ist das Überraschende! Du siehst nicht ihn an, du siehst mit ihm in die Landschaft. Vielleicht lächelt er, vielleicht weint er."
     ],
     [
      "B",
      "Oder er denkt: Mist, und wo ist jetzt das versprochene Restaurant?"
     ],
     [
      "A",
      "Du bist unmöglich!"
     ],
     [
      "B",
      "Nein, im Ernst, das hat was. Wenn man länger hinschaut, wird es richtig still im Kopf. Wo ist das eigentlich?"
     ],
     [
      "A",
      "In Sachsen, im Elbsandsteingebirge. Aber genau so gibt es den Ort nicht. Friedrich hat draußen einzelne Felsen gezeichnet und sie dann zu Hause im Atelier neu zusammengesetzt."
     ],
     [
      "B",
      "Also hat er geschummelt?"
     ],
     [
      "A",
      "Er hat gemalt, Ben. Nicht fotografiert."
     ],
     [
      "B",
      "Auch wieder wahr. Hast du eben die zwei Leute vor uns gesehen? Die haben ein Foto gemacht und sind sofort weitergelaufen."
     ],
     [
      "A",
      "Elf Sekunden. Ich habe mitgezählt."
     ],
     [
      "B",
      "Warte mal, bleib so stehen. Vor dem Bild, mit dem Rücken zu mir."
     ],
     [
      "A",
      "Wieso denn?"
     ],
     [
      "B",
      "Na, jetzt habe ich zwei Wanderer: einen gemalten und eine lachende. So. Und was ist das für ein Bild da drüben, das mit dem Schiff?"
     ],
     [
      "A",
      "Ben! Du wolltest doch essen gehen."
     ],
     [
      "B",
      "Gleich. Nur noch fünf Minuten."
     ]
    ],
    "gloss": {
     "brennende": "(brennende Füße) los pies que me arden",
     "knurrenden": "(einen knurrenden Magen) la panza que me hace ruido de hambre",
     "Nebelmeer": "(das Nebelmeer) mar de niebla",
     "eben": "justamente (y en «hast du eben gesehen?», recién)",
     "guckt": "(hingucken) mira con atención; hablado, por «hinsehen»",
     "Felsen": "(der Felsen) roca, peñasco",
     "halt": "(da oben weht halt Wind) y sí, ahí arriba sopla viento",
     "ragen": "(Felsen ragen da raus) asoman unas rocas",
     "Preisfrage": "(die Preisfrage) la pregunta del millón",
     "mist": "¡maldición! (suave)",
     "hat": "(das hat was) tiene lo suyo, algo tiene",
     "Atelier": "(das Atelier) taller del pintor",
     "zusammengesetzt": "(zusammensetzen) armado, combinado",
     "geschummelt": "(schummeln) hecho trampa",
     "wieso": "¿por qué?",
     "mitgezählt": "(mitzählen) contado mientras tanto"
    },
    "questions": [
     [
      "Warum hat Ben am Anfang keine Lust auf das Bild?",
      [
       "Er hat gleich einen Termin beim Zahnarzt",
       "Er mag keine Bilder ohne Farben",
       "Er war gestern schon in diesem Museum",
       "Er ist müde und möchte etwas essen"
      ],
      "Er ist müde und möchte etwas essen"
     ],
     [
      "Was meint Hanna mit «Jeder kennt es, und keiner guckt hin»?",
      [
       "Das Bild hängt an einer schlechten Stelle im Saal",
       "Berühmte Bilder sieht man kaum richtig an",
       "Die meisten Besucher mögen nur neue Kunst",
       "Das Original ist kleiner als die Kopien"
      ],
      "Berühmte Bilder sieht man kaum richtig an"
     ],
     [
      "Was findet Hanna an dem Mann überraschend?",
      [
       "Man schaut mit ihm zusammen in die Ferne",
       "Man erkennt sofort, was er denkt",
       "Man sieht ihn auch auf vielen anderen Bildern",
       "Man weiß genau, wer er war"
      ],
      "Man schaut mit ihm zusammen in die Ferne"
     ],
     [
      "Wie ist die Landschaft auf dem Bild entstanden?",
      [
       "Friedrich hat einen Ort genau abgemalt",
       "Friedrich hat nach einem Foto gemalt",
       "Friedrich hat echte Felsen neu kombiniert",
       "Friedrich hat alles im Kopf erfunden"
      ],
      "Friedrich hat echte Felsen neu kombiniert"
     ],
     [
      "Was hat sich am Ende geändert?",
      [
       "Ben kauft eine Kopie des Bildes für seinen Zahnarzt",
       "Ben ist böse, weil Hanna über ihn lacht",
       "Ben geht allein ins Restaurant",
       "Ben möchte jetzt selbst noch Bilder ansehen"
      ],
      "Ben möchte jetzt selbst noch Bilder ansehen"
     ]
    ],
    "vf": [
     [
      "Der Mann auf dem Bild hat einen Stock in der Hand.",
      "richtig"
     ],
     [
      "Zwei Besucher haben lange vor dem Bild gestanden.",
      "falsch"
     ],
     [
      "Hanna hat an der Universität Kunst studiert.",
      "steht nicht im Text"
     ],
     [
      "Den gemalten Ort findet man in Sachsen genau so wieder.",
      "falsch"
     ]
    ],
    "citas": {
     "questions": [
      "Hanna, ich habe brennende Füße und einen knurrenden Magen.",
      "Das hängt bei meinem Zahnarzt. […] Jeder kennt es, und keiner guckt hin.",
      "Du siehst nicht ihn an, du siehst mit ihm in die Landschaft.",
      "Friedrich hat draußen einzelne Felsen gezeichnet und sie dann zu Hause im Atelier neu zusammengesetzt.",
      "Und was ist das für ein Bild da drüben, das mit dem Schiff? […] Gleich. Nur noch fünf Minuten."
     ],
     "vf": [
      "Er steht auf einem dunklen Felsen, in einem grünen Mantel, mit einem Stock in der Hand.",
      "Die haben ein Foto gemacht und sind sofort weitergelaufen.",
      "",
      "Aber genau so gibt es den Ort nicht."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "de qué trata",
      [
       "lindner",
       "museum"
      ]
     ],
     [
      "lo que te gustó",
      [
       "gefällt",
       "gelungen",
       "stark"
      ]
     ],
     [
      "lo que menos",
      [
       "allerdings",
       "weniger",
       "schwäche"
      ]
     ],
     [
      "a quién se la recomendás",
      [
       "empfehl"
      ]
     ]
    ],
    "genre": "rezension",
    "title": "Eine Erzählung, die nachwirkt",
    "fonte": "lettura",
    "min": 141,
    "max": 201,
    "t": "Schreib für das Schülermagazin eine Rezension der Erzählung «Die Nachtwache»: Worum geht es (ohne das Ende zu verraten), was gefällt dir, was weniger, und wem würdest du sie empfehlen? Erste Zeile: ein Titel.",
    "es": "Reseña del cuento: de qué trata, sin contar el final; qué te gustó y qué no; a quién se lo recomendás. En la primera línea, un título. Usá participios como adjetivo.",
    "model": "Ein Mann, ein Bild, ein Zettel\n\n«Die Nachtwache» erzählt von Herrn Lindner, der seit einunddreißig Jahren nachts ein Museum bewacht. Er versteht nichts von Kunst, aber er kennt jedes Bild wie einen alten Nachbarn. In seiner vorletzten Nacht findet er vor der lesenden Frau in Saal sieben einen gefalteten Zettel. Was darauf steht und was er damit macht, soll hier nicht verraten werden.\n\nBesonders gelungen finde ich die Sprache. Mit wenigen Worten sieht man die verlassenen Säle und hört den tropfenden Wasserhahn. Die Erzählung ist leise, und gerade deshalb berührt sie. Mir gefällt auch der Humor: Die Hauptfigur nimmt ihre Vorschriften sehr ernst und bricht sie dann doch.\n\nWeniger überzeugt hat mich der Brief des Kindes. So klug schreibt in der fünften Klasse kaum jemand. Allerdings stört das nicht lange, denn es geht hier weniger um das Kind als um den Blick des alten Mannes.\n\nEmpfehlen würde ich die Geschichte allen, die im Museum zu schnell gehen. Nach dem Lesen bleibt man automatisch stehen. Und wer Deutsch lernt, findet nebenbei schöne Beispiele für Partizipien."
   },
   "breve": {
    "title": "Eine Mutter unter dem Himmel",
    "genre": "Audioguide",
    "es": "La audioguía de la Neue Wache, en Berlín, un edificio casi vacío con una sola escultura, de Käthe Kollwitz.",
    "speaker": "Audioguide",
    "voice": 1,
    "text": [
     "Sie stehen in der Neuen Wache, mitten in Berlin. Geplant hat das Haus der Architekt Schinkel, und 1818 wurde es fertig. Heute erinnert es an die Opfer von Krieg und Gewalt.",
     "Der Raum ist fast leer. In der Mitte sehen Sie eine sitzende Frau, die ihren toten Sohn zwischen den Knien hält. Die trauernde Mutter ist ein Werk von Käthe Kollwitz. Die Künstlerin hatte im Ersten Weltkrieg selbst einen Sohn verloren.",
     "Das Original ist nur knapp 40 Zentimeter hoch und passt auf einen Tisch. Die vergrößerte Figur, die Sie hier sehen, ist ungefähr viermal so groß und steht seit 1993 in diesem Raum.",
     "Schauen Sie jetzt nach oben. Genau über der Figur ist in der Decke eine runde Öffnung ohne Glas. Im Sommer fällt die Sonne auf die schweigende Frau, im Winter liegt manchmal Schnee auf ihren Schultern. Das ist kein Fehler: Die Mutter soll nicht geschützt sein. Bitte sprechen Sie hier leise."
    ],
    "tabella": [
     [
      "Jahr, in dem das Haus fertig wurde",
      "1818",
      [
       "im Jahr 1818"
      ]
     ],
     [
      "Höhe des Originals (Zentimeter)",
      "40",
      [
       "vierzig",
       "knapp 40",
       "knapp vierzig",
       "40 Zentimeter",
       "40 cm"
      ]
     ],
     [
      "Name der Künstlerin",
      "Käthe Kollwitz",
      [
       "Kollwitz",
       "Kaethe Kollwitz"
      ]
     ],
     [
      "Die große Figur steht hier seit …",
      "1993",
      [
       "seit 1993"
      ]
     ]
    ],
    "info": [
     [
      "Der Raum ist voll mit Bildern.",
      false
     ],
     [
      "Kollwitz verlor selbst einen Sohn im Krieg.",
      true
     ],
     [
      "Die Figur hier ist genauso groß wie das Original.",
      false
     ],
     [
      "Die Öffnung in der Decke hat kein Glas.",
      true
     ],
     [
      "Auf die Figur kann Schnee fallen.",
      true
     ],
     [
      "Im Winter ist das Haus geschlossen.",
      false
     ]
    ],
    "gloss": {
     "Opfer": "(das Opfer) víctimas",
     "trauernde": "(die trauernde Mutter) la madre que está de duelo",
     "knapp": "(knapp 40 Zentimeter) casi 40, un poquito menos",
     "vergrößerte": "(vergrößern) ampliada",
     "schweigende": "(die schweigende Frau) la mujer que calla"
    },
    "citas": {
     "tabella": [
      "1818 wurde es fertig",
      "Das Original ist nur knapp 40 Zentimeter hoch",
      "Die trauernde Mutter ist ein Werk von Käthe Kollwitz.",
      "steht seit 1993 in diesem Raum"
     ],
     "info": [
      "Der Raum ist fast leer.",
      "Die Künstlerin hatte im Ersten Weltkrieg selbst einen Sohn verloren.",
      "Die vergrößerte Figur, die Sie hier sehen, ist ungefähr viermal so groß",
      "eine runde Öffnung ohne Glas",
      "im Winter liegt manchmal Schnee auf ihren Schultern",
      ""
     ]
    }
   }
  },
  {
   "week": 34,
   "level": "B2",
   "fuente": "w-34",
   "ascolto": {
    "title": "Der Koffer auf dem Schrank",
    "genre": "Podcast über Familiengeschichten",
    "es": "En un podcast sobre objetos que nadie se anima a tirar, Cem lleva la valija de su abuelo Hasan, que llegó de Turquía a Colonia en 1965 «por dos años».",
    "speakers": [
     "Jana, Moderatorin",
     "Cem"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Willkommen bei «Familienstücke», dem Podcast über Dinge, die keiner wegwerfen kann. Heute ist Cem hier, und er hat einen Koffer mitgebracht. Cem, was ist da drin?"
     ],
     [
      "B",
      "Nichts! Also, heute ist nichts mehr drin. Das ist der Koffer von meinem Opa Hasan."
     ],
     [
      "A",
      "Erzähl mal."
     ],
     [
      "B",
      "Mein Opa ist 1965 aus der Türkei nach Köln gekommen, zu Ford, ans Band. Er wollte nur zwei Jahre bleiben, Geld verdienen, zurückgehen und ein Haus bauen. Deshalb hat er den Koffer nie richtig ausgepackt. Der lag immer oben auf dem Schrank."
     ],
     [
      "A",
      "Zwei Jahre lang?"
     ],
     [
      "B",
      "Zweiundvierzig!"
     ],
     [
      "A",
      "Nein!"
     ],
     [
      "B",
      "Doch. Obwohl er längst eine Wohnung hatte, obwohl meine Mutter hier zur Schule ging. Jedes Jahr hat er gesagt: «Nächsten Sommer gehen wir zurück.» Und meine Oma hat jedes Jahr gesagt: «Ja, ja, Hasan», und neue Gardinen gekauft."
     ],
     [
      "A",
      "Deine Oma wusste also Bescheid."
     ],
     [
      "B",
      "Klar. Die hat viel früher verstanden, dass sie bleiben. Sie hat auch Deutsch gelernt, auf dem Markt, beim Streiten über Tomatenpreise. Mein Opa stand am Band, und da war es so laut, dass sowieso niemand geredet hat."
     ],
     [
      "A",
      "Und hat ihm denn keiner einen Kurs angeboten?"
     ],
     [
      "B",
      "Nö. Das hat damals kaum jemanden interessiert. Man dachte halt: Die gehen ja wieder. Und er selbst dachte das ja auch!"
     ],
     [
      "A",
      "Und was war nun in dem Koffer?"
     ],
     [
      "B",
      "Den haben wir erst nach seinem Tod aufgemacht. Ein weißes Hemd, ein Paar Schuhe, ein Schlüssel für ein Haus, das es gar nicht gab, und ein Zettel mit deutschen Wörtern. «Morgen» stand da, «Feierabend», «bitte langsam»."
     ],
     [
      "A",
      "Puh. Das berührt mich jetzt."
     ],
     [
      "B",
      "Mich auch, jedes Mal. Weißt du, er hat sich immer ein bisschen geschämt, weil er nicht so gut Deutsch sprach. Trotzdem hat er vierzig Jahre lang allen Nachbarn die Fahrräder repariert. Ganz ohne Grammatik."
     ],
     [
      "A",
      "Und wo liegt der Koffer jetzt?"
     ],
     [
      "B",
      "Na, auf meinem Schrank natürlich! Aber ich benutze ihn. Nächste Woche fahre ich in die Türkei und sehe mir den Ort an, wo das Haus stehen sollte."
     ],
     [
      "A",
      "Und danach?"
     ],
     [
      "B",
      "Danach komme ich zurück und packe aus. Sofort! Das habe ich meiner Oma versprochen."
     ]
    ],
    "gloss": {
     "band": "(ans Band) a la línea de montaje",
     "längst": "desde hacía rato",
     "doch": "¡sí!: contradice el «no» del otro",
     "Gardinen": "(die Gardine) cortinas",
     "sowieso": "igual, de todos modos",
     "nö": "no, forma hablada",
     "halt": "(man dachte halt) y, se pensaba nomás que…",
     "nun": "(was war nun in dem Koffer?) entonces, ¿qué había?",
     "Zettel": "(der Zettel) papelito",
     "berührt": "(berühren) me toca, me conmueve",
     "geschämt": "(sich schämen) tenido vergüenza",
     "puh": "uf"
    },
    "questions": [
     [
      "Warum packte der Großvater seinen Koffer nie aus?",
      [
       "Er hatte im Schrank keinen Platz mehr",
       "Er wollte vor der Familie etwas verstecken",
       "Er dachte, dass er bald zurückgeht",
       "Er musste oft die Wohnung wechseln"
      ],
      "Er dachte, dass er bald zurückgeht"
     ],
     [
      "Was zeigt sich daran, dass die Großmutter Gardinen kaufte?",
      [
       "Für sie war klar, dass sie bleiben",
       "Sie gab das Geld für das Haus aus",
       "Sie wollte ihren Mann ärgern",
       "Sie zog jedes Jahr mit der Familie um"
      ],
      "Für sie war klar, dass sie bleiben"
     ],
     [
      "Warum lernte der Großvater bei der Arbeit kein Deutsch?",
      [
       "Die Kollegen am Band sprachen alle nur Türkisch",
       "Der Chef hatte das Reden verboten",
       "Er arbeitete immer ganz allein",
       "Der Lärm war so groß, dass alle schwiegen"
      ],
      "Der Lärm war so groß, dass alle schwiegen"
     ],
     [
      "Zu welchem Haus gehört der Schlüssel im Koffer?",
      [
       "Zu dem Haus, in dem die Oma heute wohnt",
       "Zu einem Haus, das nie gebaut wurde",
       "Zu dem Haus eines Nachbarn in Köln",
       "Zu dem Haus, in dem Hasan geboren wurde"
      ],
      "Zu einem Haus, das nie gebaut wurde"
     ],
     [
      "Was will Cem anders machen als sein Großvater?",
      [
       "Den Koffer nach der Reise gleich auspacken",
       "Für immer in die Türkei ziehen",
       "Den Koffer endlich wegwerfen",
       "Das Haus dort zu Ende bauen"
      ],
      "Den Koffer nach der Reise gleich auspacken"
     ]
    ],
    "vf": [
     [
      "Cems Mutter ging in Deutschland zur Schule.",
      "richtig"
     ],
     [
      "Die Familie wusste schon früh, was in dem Koffer war.",
      "falsch"
     ],
     [
      "Cem arbeitet heute auch in der Autofabrik.",
      "steht nicht im Text"
     ],
     [
      "Der Großvater half den Nachbarn mit ihren Fahrrädern.",
      "richtig"
     ]
    ],
    "citas": {
     "questions": [
      "Er wollte nur zwei Jahre bleiben, Geld verdienen, zurückgehen und ein Haus bauen. Deshalb hat er den Koffer nie richtig ausgepackt.",
      "Die hat viel früher verstanden, dass sie bleiben.",
      "Mein Opa stand am Band, und da war es so laut, dass sowieso niemand geredet hat.",
      "ein Schlüssel für ein Haus, das es gar nicht gab",
      "Danach komme ich zurück und packe aus. Sofort!"
     ],
     "vf": [
      "obwohl meine Mutter hier zur Schule ging",
      "Den haben wir erst nach seinem Tod aufgemacht.",
      "",
      "Trotzdem hat er vierzig Jahre lang allen Nachbarn die Fahrräder repariert."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "quién fue",
      [
       "rodrigues",
       "portug"
      ]
     ],
     [
      "por qué se hizo famoso",
      [
       "million",
       "moped"
      ]
     ],
     [
      "lo que la foto no muestra",
      [
       "krank",
       "versichert",
       "krebs"
      ]
     ],
     [
      "por qué importa hoy",
      [
       "heute"
      ]
     ]
    ],
    "genre": "bericht",
    "title": "Der Mann mit dem Moped",
    "fonte": "lettura",
    "min": 144,
    "max": 204,
    "t": "Schreib für die Webseite deiner Sprachschule einen kurzen Artikel über Armando Rodrigues de Sá: Wer war er, warum wurde er berühmt, was sieht man auf dem Foto nicht, und warum ist seine Geschichte heute noch wichtig? Erste Zeile: ein Titel.",
    "es": "Nota para la web de la escuela: quién fue, por qué se hizo famoso, qué no muestra la foto y por qué importa hoy. En la primera línea, un título. Usá *obwohl, trotzdem, deshalb, so … dass*.",
    "model": "Ein Moped und eine vergessene Geschichte\n\nIm September 1964 stieg der Zimmermann Armando Rodrigues de Sá in Köln aus dem Zug. Er kam aus Portugal, sprach kaum Deutsch und wollte nur arbeiten. Plötzlich rief man seinen Namen: Er war der millionste Gastarbeiter. Obwohl er keinen Führerschein hatte, schenkte man ihm ein Moped. Das Foto ging durch alle Zeitungen, deshalb kennen es viele Deutsche bis heute.\n\nWas das Bild nicht zeigt, ist der Rest des Lebens. Rodrigues arbeitete jahrelang und schickte sein Geld nach Hause. Dann wurde er schwer krank und kehrte in sein Dorf zurück. Die Behandlung war so teuer, dass seine Familie alles Ersparte verlor. Dabei war er in Deutschland versichert. Offenbar hatte ihm das niemand erklärt. Er starb mit nur 53 Jahren.\n\nSeine Geschichte ist noch immer aktuell. Damals sprach man von «Gästen» und dachte weder an Sprachkurse noch an Wohnungen. Trotzdem blieben etwa drei Millionen Menschen. Wer heute neue Arbeitskräfte sucht, sollte deshalb nicht nur Blumen mitbringen, sondern auch Informationen."
   },
   "breve": {
    "title": "Heute ohne Kaffee",
    "genre": "Durchsage im Zug",
    "es": "El jefe del tren habla por los parlantes: hay demora, cambia el recorrido y pasó algo en el coche comedor.",
    "speaker": "Zugchef",
    "voice": 0,
    "text": [
     "Meine Damen und Herren, hier spricht Ihr Zugchef. Obwohl wir in Köln pünktlich abgefahren sind, kommen wir in Frankfurt heute mit einer Verspätung von rund 40 Minuten an. Der Grund ist ein technisches Problem auf der Strecke. Unser Zug fährt deshalb nicht über Montabaur, sondern am Rhein entlang.",
     "Fahrgäste nach Montabaur steigen bitte in Koblenz aus. Dort wartet vor dem Bahnhof ein Bus auf Sie.",
     "Und nun zu Ihren Anschlüssen in Frankfurt: Der Zug nach München um 17 Uhr 50 kann leider nicht warten. Sie kommen heute trotzdem noch an: Der nächste fährt um 18 Uhr 54 von Gleis 8. Ihre Fahrkarte gilt auch dort, Sie müssen also nichts ändern.",
     "Unser Restaurant in Wagen 6 ist geöffnet. Die Kaffeemaschine ist aber so heiß geworden, dass wir sie ausschalten mussten. Deshalb bekommen Sie dort heute kaltes Wasser, und zwar kostenlos. Ich weiß, das ist nicht dasselbe. Ich hätte jetzt auch gern einen Kaffee."
    ],
    "tabella": [
     [
      "Verspätung in Frankfurt (Minuten)",
      "40",
      [
       "vierzig",
       "40 Minuten",
       "rund 40",
       "rund 40 Minuten"
      ]
     ],
     [
      "Stadt, in der der Bus wartet",
      "Koblenz",
      [
       "in Koblenz"
      ]
     ],
     [
      "Abfahrt des nächsten Zugs nach München",
      "18.54",
      [
       "18:54",
       "18 Uhr 54",
       "18.54 Uhr",
       "um 18.54 Uhr"
      ]
     ],
     [
      "Gleis des Zugs nach München",
      "8",
      [
       "acht",
       "Gleis 8"
      ]
     ],
     [
      "Wagen mit dem Restaurant",
      "6",
      [
       "sechs",
       "Wagen 6"
      ]
     ]
    ],
    "info": [
     [
      "Der Zug ist in Köln pünktlich losgefahren.",
      true
     ],
     [
      "Der Zug fährt heute eine andere Strecke.",
      true
     ],
     [
      "Der Zug um 17 Uhr 50 wartet auf die Fahrgäste.",
      false
     ],
     [
      "Man braucht für den nächsten Zug eine neue Fahrkarte.",
      false
     ],
     [
      "Das Wasser im Restaurant kostet nichts.",
      true
     ],
     [
      "Das Restaurant ist heute geschlossen.",
      false
     ]
    ],
    "gloss": {
     "Strecke": "(die Strecke) tramo, recorrido",
     "entlang": "(am Rhein entlang) a lo largo del Rin",
     "Anschlüssen": "(der Anschluss) combinaciones",
     "gilt": "(gelten) sirve, vale",
     "und zwar": "y además, más precisamente"
    },
    "citas": {
     "tabella": [
      "mit einer Verspätung von rund 40 Minuten",
      "Fahrgäste nach Montabaur steigen bitte in Koblenz aus. Dort wartet vor dem Bahnhof ein Bus auf Sie.",
      "Der nächste fährt um 18 Uhr 54 von Gleis 8.",
      "Der nächste fährt um 18 Uhr 54 von Gleis 8.",
      "Unser Restaurant in Wagen 6 ist geöffnet."
     ],
     "info": [
      "Obwohl wir in Köln pünktlich abgefahren sind",
      "Unser Zug fährt deshalb nicht über Montabaur, sondern am Rhein entlang.",
      "Der Zug nach München um 17 Uhr 50 kann leider nicht warten.",
      "Ihre Fahrkarte gilt auch dort, Sie müssen also nichts ändern.",
      "Deshalb bekommen Sie dort heute kaltes Wasser, und zwar kostenlos.",
      "Unser Restaurant in Wagen 6 ist geöffnet."
     ]
    }
   }
  },
  {
   "week": 35,
   "level": "B2",
   "lettura": {
    "title": "Rettet das Freibad!",
    "emoji": "🏊",
    "genre": "Zeitungsbericht",
    "grammar": "Konjunktiv I del discurso indirecto: er sei, sie habe, es werde",
    "text": "Hallerstadt. Selten war der Saal des Rathauses so voll wie am Dienstagabend. Rund dreihundert Bürger waren gekommen, viele in Badeschuhen, einige mit Schwimmbrille auf der Stirn. Auf der Tagesordnung stand nur ein Punkt: Soll das städtische Freibad geschlossen werden?\n\nBürgermeisterin Heike Sander eröffnete die Sitzung mit Zahlen. Das Bad sei 1964 gebaut und seit den Neunzigerjahren kaum erneuert worden, sagte sie. Allein die Reparatur der Becken koste 2,8 Millionen Euro. Dazu kämen die laufenden Kosten, die jedes Jahr stiegen. Die Stadt habe dieses Geld schlicht nicht. Sie verstehe die Gefühle der Menschen, sie habe selbst dort schwimmen gelernt. Aber mit Gefühlen lasse sich keine Pumpe bezahlen.\n\nDer Saal antwortete mit Pfiffen. Als Erster ergriff Yusuf Demir das Wort, der Vorsitzende des Schwimmvereins. Es gehe nicht um Nostalgie, erklärte er, sondern um Sicherheit. In der Grundschule nebenan könne inzwischen jedes dritte Kind nicht richtig schwimmen. Wer das Bad schließe, spare heute Geld und zahle morgen einen anderen Preis. Außerdem sei das Freibad der einzige Ort in Hallerstadt, an dem sich im Sommer alle träfen, egal, wie viel Geld sie hätten.\n\nAnders sah es der Unternehmer Thomas Reiter, dem ein Fitnessstudio am Stadtrand gehört. Er habe nichts gegen das Schwimmen, betonte er. Man müsse aber fragen, ob eine Stadt mit 24 000 Einwohnern ein Bad brauche, das nur drei Monate im Jahr geöffnet sei. In der Nachbarstadt gebe es ein modernes Hallenbad, das mit dem Bus in zwanzig Minuten zu erreichen sei. Der Bus fahre am Wochenende gar nicht, rief jemand von hinten. Reiter erwiderte, auch darüber könne man ja reden.\n\nFür die Überraschung des Abends sorgte eine Schülerin. Die sechzehnjährige Greta Lohmann stellte im Namen von zwei Schulen einen Plan vor. Man könne das Bad als Genossenschaft führen, sagte sie. Jeder Bürger dürfe einen Anteil für fünfzig Euro kaufen und bekomme dafür eine Stimme. In zwei Orten der Region funktioniere das seit Jahren. Sie hätten bereits 611 Unterschriften gesammelt, und ein Handwerksbetrieb habe versprochen, die Umkleidekabinen kostenlos zu streichen.\n\nDie Bürgermeisterin zeigte sich beeindruckt, blieb aber vorsichtig. Eine Genossenschaft löse nicht alle Probleme, sagte sie nach der Sitzung dieser Zeitung. Wenn im dritten Jahr das Interesse nachlasse, stehe die Stadt wieder am Anfang. Trotzdem wolle sie den Vorschlag ernsthaft prüfen lassen. Von einer Schließung in diesem Sommer sei jetzt keine Rede mehr.\n\nEntschieden wird im November. Greta Lohmann gab sich nach der Sitzung zuversichtlich. Ob sie nervös gewesen sei? Nur am Anfang, antwortete sie. Es sei wie beim Sprung vom Dreimeterbrett: Man dürfe nicht zu lange nach unten schauen.",
    "gloss": {
     "freibad": "pileta al aire libre",
     "saal": "salón",
     "stirn": "frente",
     "tagesordnung": "orden del día",
     "becken": "(las) piletas",
     "laufenden": "(laufende Kosten) gastos fijos",
     "schlicht": "simplemente",
     "pfiffen": "silbidos",
     "ergriff": "(das Wort ergreifen) tomó la palabra",
     "vorsitzende": "presidente",
     "egal": "sin importar",
     "betonte": "recalcó",
     "einwohnern": "habitantes",
     "hallenbad": "pileta cubierta",
     "erwiderte": "replicó",
     "genossenschaft": "cooperativa",
     "anteil": "parte, cuota social",
     "unterschriften": "firmas",
     "umkleidekabinen": "vestuarios",
     "streichen": "pintar",
     "beeindruckt": "impresionada",
     "nachlasse": "afloje, baje",
     "schließung": "cierre",
     "zuversichtlich": "confiada",
     "sprung": "salto",
     "dreimeterbrett": "trampolín de tres metros"
    },
    "questions": [
     [
      "Mit welchem Argument begründet die Bürgermeisterin die Schließung?",
      [
       "Das Geld für die Reparatur fehlt",
       "Das Bad ist für die Stadt zu klein geworden",
       "Niemand geht mehr schwimmen",
       "Das Wasser ist nicht sauber"
      ],
      "Das Geld für die Reparatur fehlt"
     ],
     [
      "Was ist für Yusuf Demir das Wichtigste?",
      [
       "Dass die Kinder schwimmen lernen",
       "Dass der Eintritt teurer wird",
       "Dass das Bad das ganze Jahr öffnet",
       "Dass der Verein mehr Mitglieder bekommt"
      ],
      "Dass die Kinder schwimmen lernen"
     ],
     [
      "Welches Problem hat Reiters Vorschlag?",
      [
       "Die Fahrt dauert zwei Stunden",
       "Sein Studio hat kein Becken",
       "Das Hallenbad ist zu alt",
       "Am Wochenende fährt kein Bus"
      ],
      "Am Wochenende fährt kein Bus"
     ],
     [
      "Was schlägt Greta Lohmann vor?",
      [
       "Die Bürger sollen Miteigentümer werden",
       "Der Eintritt soll fünfzig Euro kosten",
       "Die Schulen sollen das Bad kaufen",
       "Das Bad soll umziehen"
      ],
      "Die Bürger sollen Miteigentümer werden"
     ],
     [
      "Wie reagiert die Bürgermeisterin auf den Plan?",
      [
       "Sie äußert sich vor der Zeitung nicht dazu",
       "Mit großer Begeisterung",
       "Mit offener Ablehnung",
       "Interessiert, aber mit Zweifeln"
      ],
      "Interessiert, aber mit Zweifeln"
     ]
    ],
    "vf": [
     [
      "Die endgültige Entscheidung ist am Dienstag gefallen.",
      "falsch",
      "Entschieden wird im November."
     ],
     [
      "Das Freibad ist das ganze Jahr geöffnet.",
      "falsch",
      "nur drei Monate im Jahr geöffnet"
     ],
     [
      "In diesem Sommer bleibt das Bad offen.",
      "richtig"
     ],
     [
      "Thomas Reiter möchte das Grundstück des Freibads kaufen.",
      "steht nicht im Text"
     ],
     [
      "Heike Sander hat im Freibad schwimmen gelernt.",
      "richtig"
     ]
    ],
    "hunt": {
     "label": "Tocá los verbos en Konjunktiv I o en su reemplazo (sei, habe, gebe, kämen)",
     "targets": [
      "sei",
      "koste",
      "kämen",
      "verstehe",
      "gehe",
      "könne",
      "spare",
      "träfen",
      "brauche",
      "gebe",
      "fahre",
      "dürfe",
      "bekomme",
      "funktioniere",
      "löse",
      "wolle"
     ]
    }
   },
   "ascolto": {
    "title": "Der Laden gehört uns",
    "genre": "Reportage im Radio",
    "es": "En un pueblo cerró el último almacén. Dos años después, los vecinos abren uno propio. Una periodista cuenta desde ahí, en vivo, lo que dice la gente.",
    "speakers": [
     "Florian, Moderator",
     "Carla, Reporterin"
    ],
    "sexes": [
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "Sie hören «Land und Leute». In Ellenbach hat vor zwei Jahren der letzte Laden zugemacht. Heute Morgen ist dort wieder einer eröffnet worden, und zwar von den Bewohnern selbst. Unsere Reporterin Carla Voss ist vor Ort. Carla, was ist da los?"
     ],
     [
      "B",
      "Hallo, Florian! Hier ist richtig was los. Ich stehe zwischen Äpfeln und Zahnpasta, und die Schlange geht bis auf die Straße."
     ],
     [
      "A",
      "Wie haben die das denn geschafft? So ein kleiner Laden lohnt sich doch nicht, heißt es immer."
     ],
     [
      "B",
      "Genau das hat man den Leuten hier auch gesagt. Frau Kühn, die Ortsvorsteherin, hat mir erzählt, fünf Supermärkte hätten abgesagt: Das Dorf sei zu klein. Da habe sie sich gedacht: Na gut, dann machen wir es halt selbst."
     ],
     [
      "A",
      "Und woher kam das Geld?"
     ],
     [
      "B",
      "Das ist eine Genossenschaft. Jeder kann also Anteile kaufen, einer kostet hundert Euro. 312 von 640 Einwohnern haben mitgemacht. Frau Kühn sagt, der Laden gehöre jetzt dem halben Dorf, und deshalb werde hier auch keiner klauen."
     ],
     [
      "A",
      "Nicht schlecht! Und wer sitzt an der Kasse?"
     ],
     [
      "B",
      "Eine Verkäuferin ist fest angestellt, die anderen helfen freiwillig. Herr Moll zum Beispiel, ein Rentner, räumt jeden Dienstag die Regale ein. Er sagt, seit der Rente habe er kaum noch jemanden getroffen. Jetzt kenne er sogar die Namen von allen Hunden."
     ],
     [
      "A",
      "Schön. Gibt es denn auch kritische Stimmen?"
     ],
     [
      "B",
      "Ja, natürlich. Eine Frau hat mir gesagt, die Milch sei hier zwanzig Cent teurer als im Supermarkt. Sie wisse noch nicht, ob sie jede Woche komme. Und ein junger Vater meinte, am ersten Tag sei immer alles voll. Aber wie sehe das im Februar aus?"
     ],
     [
      "A",
      "Und was antwortet Frau Kühn darauf?"
     ],
     [
      "B",
      "Sie sagt, sie habe keine Angst vor dem Februar. Wer für eine Packung Milch zwölf Kilometer fahre, der spare ja auch nichts. Außerdem gebe es hier etwas, was kein Supermarkt habe."
     ],
     [
      "A",
      "Nämlich?"
     ],
     [
      "B",
      "Einen Tisch mit vier Stühlen. Da sitzen seit acht Uhr dieselben vier Leute, trinken Kaffee und reden über alle, die reinkommen. Über mich übrigens auch."
     ],
     [
      "A",
      "Und was sagen sie über dich?"
     ],
     [
      "B",
      "Die Frau vom Radio habe die falschen Schuhe an. Und na ja, sie haben recht: Draußen ist alles voller Matsch."
     ],
     [
      "A",
      "Dann kauf dir doch welche! Carla Voss, vielen Dank nach Ellenbach."
     ],
     [
      "B",
      "Gummistiefel gibt es hier wirklich, für 29 Euro. Ich stehe schon in der Schlange!"
     ]
    ],
    "gloss": {
     "eröffnet": "(eröffnen) inaugurado",
     "Schlange": "(die Schlange) cola, fila",
     "lohnt": "(sich lohnen) vale la pena, rinde",
     "heißt": "(heißt es immer) eso dicen siempre",
     "Ortsvorsteherin": "(die Ortsvorsteherin) la que está al frente del pueblo",
     "halt": "(dann machen wir es halt selbst) entonces lo hacemos nosotros y listo",
     "Genossenschaft": "(die Genossenschaft) cooperativa",
     "klauen": "robar, afanar",
     "angestellt": "(fest angestellt) con contrato fijo",
     "freiwillig": "como voluntarios",
     "räumt": "(die Regale einräumen) acomoda la mercadería en los estantes",
     "Rente": "(die Rente) jubilación",
     "wisse": "(sie wisse nicht) que no sabe: lo dice ella, no la periodista",
     "nämlich": "¿a saber?, ¿qué cosa?",
     "Matsch": "(der Matsch) barro",
     "Gummistiefel": "(der Gummistiefel) botas de goma"
    },
    "questions": [
     [
      "Warum haben die Bewohner selbst einen Laden gegründet?",
      [
       "Der alte Besitzer hatte die Bewohner darum gebeten",
       "Kein Supermarkt wollte in das kleine Dorf",
       "Die Supermärkte waren ihnen zu teuer",
       "Das Dorf hatte viel Geld bekommen"
      ],
      "Kein Supermarkt wollte in das kleine Dorf"
     ],
     [
      "Warum wird laut Frau Kühn im Laden niemand klauen?",
      [
       "Es hängen dort überall kleine Kameras",
       "Eine Verkäuferin ist immer da",
       "Der Laden gehört den Kunden selbst",
       "Es gibt dort nichts Teures"
      ],
      "Der Laden gehört den Kunden selbst"
     ],
     [
      "Was hat sich für Herrn Moll geändert?",
      [
       "Er hat wieder Kontakt zu anderen Leuten",
       "Er verdient neben der Rente etwas Geld",
       "Er hat sich einen Hund gekauft",
       "Er arbeitet wieder in seinem alten Beruf"
      ],
      "Er hat wieder Kontakt zu anderen Leuten"
     ],
     [
      "Welche Sorge hat der junge Vater?",
      [
       "Dass die Milch noch teurer wird",
       "Dass die Helfer bald Geld verlangen",
       "Dass es im Winter im Laden kalt ist",
       "Dass später weniger Kunden kommen"
      ],
      "Dass später weniger Kunden kommen"
     ],
     [
      "Was gibt es nach Meinung von Frau Kühn nur in Ellenbach?",
      [
       "Einen Platz zum Sitzen und Reden",
       "Die billigste Milch der Region",
       "Einen Parkplatz vor der Tür",
       "Frisches Obst aus den Gärten der Nachbarn"
      ],
      "Einen Platz zum Sitzen und Reden"
     ]
    ],
    "vf": [
     [
      "Fast die Hälfte der Einwohner hat Anteile gekauft.",
      "richtig"
     ],
     [
      "Der Laden hat auch am Sonntag geöffnet.",
      "steht nicht im Text"
     ],
     [
      "Im Laden arbeiten nur freiwillige Helfer.",
      "falsch"
     ],
     [
      "Eine Kundin sagt, die Milch koste hier mehr als im Supermarkt.",
      "richtig"
     ]
    ],
    "citas": {
     "questions": [
      "fünf Supermärkte hätten abgesagt: Das Dorf sei zu klein",
      "Frau Kühn sagt, der Laden gehöre jetzt dem halben Dorf, und deshalb werde hier auch keiner klauen.",
      "Er sagt, seit der Rente habe er kaum noch jemanden getroffen. Jetzt kenne er sogar die Namen von allen Hunden.",
      "Und ein junger Vater meinte, am ersten Tag sei immer alles voll. Aber wie sehe das im Februar aus?",
      "Einen Tisch mit vier Stühlen."
     ],
     "vf": [
      "312 von 640 Einwohnern haben mitgemacht.",
      "",
      "Eine Verkäuferin ist fest angestellt, die anderen helfen freiwillig.",
      "Eine Frau hat mir gesagt, die Milch sei hier zwanzig Cent teurer als im Supermarkt."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "la intendenta",
      [
       "bürgermeisterin",
       "sander"
      ]
     ],
     [
      "Demir y la seguridad",
      [
       "demir",
       "schwimmverein"
      ]
     ],
     [
      "el plan de Greta",
      [
       "genossenschaft",
       "anteil"
      ]
     ],
     [
      "cómo sigue",
      [
       "november"
      ]
     ]
    ],
    "genre": "bericht",
    "title": "Was im Rathaus gesagt wurde",
    "fonte": "lettura",
    "min": 148,
    "max": 208,
    "t": "Du warst bei der Sitzung und schreibst für die Webseite deiner Schule einen Bericht: Gib wieder, was die Bürgermeisterin, Herr Demir und Greta gesagt haben (indirekte Rede), und erkläre, wie es jetzt weitergeht. Keine eigene Meinung. Erste Zeile: ein Titel.",
    "es": "Crónica para la web de la escuela: qué dijeron la intendenta, Demir y Greta (en discurso indirecto, con Konjunktiv I), y cómo sigue. Sin opinar. En la primera línea, un título.",
    "model": "Ein Plan für das Freibad\n\nAm Dienstagabend diskutierten rund dreihundert Bürger im Rathaus über die Zukunft des Freibads. Zunächst erklärte die Bürgermeisterin Heike Sander, das Bad sei seit den Neunzigerjahren kaum erneuert worden. Die Reparatur koste 2,8 Millionen Euro, und dieses Geld habe die Stadt nicht.\n\nYusuf Demir vom Schwimmverein widersprach. Es gehe um die Sicherheit der Kinder, sagte er. Jedes dritte Kind in der Grundschule könne nicht richtig schwimmen. Außerdem sei das Freibad ein Ort für alle, auch für Familien mit wenig Geld.\n\nDann stellte unsere Mitschülerin Greta Lohmann einen Plan vor. Sie schlug vor, eine Genossenschaft zu gründen: Jeder Bürger könne für fünfzig Euro einen Anteil kaufen und dürfe dann mitentscheiden. Mehr als sechshundert Personen hätten schon unterschrieben. In anderen Orten funktioniere dieses Modell seit Jahren.\n\nDie Bürgermeisterin sagte nach der Sitzung, sie wolle den Vorschlag prüfen lassen. Allerdings löse eine Genossenschaft nicht alle Probleme. In diesem Sommer bleibt das Bad auf jeden Fall geöffnet. Die endgültige Entscheidung fällt im November. Bis dahin können sich alle Schüler, die mitmachen möchten, bei Greta in der 10a melden."
   },
   "breve": {
    "title": "Ein Pinguin auf Reisen",
    "genre": "Radionachrichten",
    "es": "El noticiero de las doce: una biblioteca, los trenes después de la tormenta y un pingüino que volvió.",
    "speaker": "Nachrichtensprecher",
    "voice": 0,
    "text": [
     "Zwölf Uhr, die Nachrichten. Bad Hallbach: Die Stadtbibliothek wird nun doch nicht geschlossen. Das teilte eine Sprecherin der Stadt mit. Ein ehemaliger Schüler habe der Stadt 400 000 Euro geschenkt, sagte sie. Der Mann wolle seinen Namen nicht nennen. Er habe nur einen Wunsch: Die Bibliothek müsse auch am Sonntag öffnen.",
     "Zugverkehr: Nach dem Sturm in der Nacht fahren auf der Strecke nach Norden seit neun Uhr wieder Züge. Ein Sprecher der Bahn sagte, es könne aber noch bis zum Abend Verspätungen geben.",
     "Und im Zoo ist der Pinguin wieder da, der seit Montag verschwunden war. Er sei nie weit weg gewesen, erklärte die Direktorin. Eine Besucherin habe ihn gestern bei den Flamingos entdeckt. Es gehe ihm gut, er habe allerdings zwei Kilo zugenommen.",
     "Das Wetter: am Nachmittag viele Wolken, höchstens 16 Grad. Die nächsten Nachrichten hören Sie um 13 Uhr."
    ],
    "tabella": [
     [
      "Geschenk für die Bibliothek (Euro)",
      "400 000",
      [
       "400000",
       "400.000",
       "vierhunderttausend",
       "400 000 Euro",
       "400.000 Euro",
       "400000 Euro"
      ]
     ],
     [
      "Neuer Öffnungstag der Bibliothek",
      "Sonntag",
      [
       "am Sonntag",
       "sonntags"
      ]
     ],
     [
      "Uhrzeit, seit der wieder Züge fahren",
      "9",
      [
       "neun",
       "9 Uhr",
       "neun Uhr",
       "seit neun Uhr",
       "seit 9 Uhr"
      ]
     ],
     [
      "So viele Kilo hat der Pinguin zugenommen",
      "2",
      [
       "zwei",
       "2 Kilo",
       "zwei Kilo"
      ]
     ],
     [
      "Höchste Temperatur am Nachmittag (Grad)",
      "16",
      [
       "sechzehn",
       "16 Grad"
      ]
     ]
    ],
    "info": [
     [
      "Die Bibliothek wird geschlossen.",
      false
     ],
     [
      "Man kennt den Namen des Mannes, der das Geld gab.",
      false
     ],
     [
      "Am Nachmittag können Züge noch zu spät kommen.",
      true
     ],
     [
      "Eine Besucherin hat den Pinguin gefunden.",
      true
     ],
     [
      "Der Pinguin ist krank.",
      false
     ],
     [
      "Der Pinguin war in der Nähe geblieben.",
      true
     ]
    ],
    "gloss": {
     "nun doch nicht": "al final no, contra lo que se decía",
     "ehemaliger": "ex, antiguo",
     "Strecke": "(die Strecke) tramo, recorrido",
     "allerdings": "eso sí",
     "zugenommen": "(zunehmen) engordado"
    },
    "citas": {
     "tabella": [
      "Ein ehemaliger Schüler habe der Stadt 400 000 Euro geschenkt",
      "Die Bibliothek müsse auch am Sonntag öffnen.",
      "seit neun Uhr wieder Züge",
      "er habe allerdings zwei Kilo zugenommen",
      "höchstens 16 Grad"
     ],
     "info": [
      "Die Stadtbibliothek wird nun doch nicht geschlossen.",
      "Der Mann wolle seinen Namen nicht nennen.",
      "es könne aber noch bis zum Abend Verspätungen geben",
      "Eine Besucherin habe ihn gestern bei den Flamingos entdeckt.",
      "Es gehe ihm gut",
      "Er sei nie weit weg gewesen, erklärte die Direktorin."
     ]
    }
   }
  },
  {
   "week": 36,
   "level": "B2",
   "fuente": "w-36",
   "ascolto": {
    "title": "Was ist da im Korb?",
    "genre": "Gespräch in der Pilzberatung",
    "es": "En Alemania hay expertos que revisan gratis los hongos que juntaste en el bosque. Jonas llega con un canasto lleno y seis amigos invitados a cenar.",
    "speakers": [
     "Jonas, Pilzsammler",
     "Frau Petri, Pilzberaterin"
    ],
    "sexes": [
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "Guten Tag! Bin ich hier richtig bei der Pilzberatung?"
     ],
     [
      "B",
      "Goldrichtig. Stellen Sie den Korb mal hier auf den Tisch. Oh, da war aber jemand fleißig!"
     ],
     [
      "A",
      "Ja, drei Stunden im Wald. Und heute Abend kommen sechs Freunde zum Essen. Da dachte ich, ich frage lieber mal nach."
     ],
     [
      "B",
      "Sehr vernünftig. So, was haben wir denn da? Die hier sind Maronen, die kann man gut essen. Das ist ein Steinpilz, gratuliere! Und diese weißen hier, was ist das Ihrer Meinung nach?"
     ],
     [
      "A",
      "Champignons. Das sagt jedenfalls die App. Zu 92 Prozent."
     ],
     [
      "B",
      "Aha. Und die restlichen acht Prozent?"
     ],
     [
      "A",
      "Äh, na ja."
     ],
     [
      "B",
      "Drehen Sie den mal um. Bei einem Champignon werden die Lamellen hier unten rosa und später braun. Diese sind schneeweiß. Und sehen Sie die sonst in der Erde versteckte Knolle? Das ist ein Knollenblätterpilz. Der ist tödlich."
     ],
     [
      "A",
      "Um Gottes willen! Aber das merkt man doch sofort, oder? Am Geschmack?"
     ],
     [
      "B",
      "Eben nicht. Er soll sogar gut schmecken. Und schlecht wird einem erst viele Stunden später. Das Gefährliche ist ja, dass man die Gefahr weder sieht noch schmeckt."
     ],
     [
      "A",
      "Mir wird schon beim Zuhören schlecht."
     ],
     [
      "B",
      "Das ist ein gesundes Gefühl. An Ihrer Stelle würde ich den ganzen Korb wegwerfen."
     ],
     [
      "A",
      "Auch den Steinpilz?"
     ],
     [
      "B",
      "Auch den. Die lagen ja alle zusammen, da reicht schon ein kleines Stück. Nächstes Mal nehmen Sie für unbekannte Pilze halt einen zweiten Korb."
     ],
     [
      "A",
      "Sagen Sie, stimmt es eigentlich, dass manche Pilze noch radioaktiv sind? Meine Mutter sagt das immer. Wegen Tschernobyl."
     ],
     [
      "B",
      "Da hat Ihre Mutter nicht ganz unrecht. In manchen Gegenden, vor allem im Bayerischen Wald und ganz im Süden, findet man das 1986 mit dem Regen gefallene Cäsium noch heute, auch in Maronen. Nach dreißig Jahren ist ja erst die Hälfte davon weg."
     ],
     [
      "A",
      "Und so was essen Sie?"
     ],
     [
      "B",
      "Ab und zu eine Portion, ja. In normalen Mengen ist das kein großes Problem, sagen die Fachleute. Jeden Tag würde ich es nicht machen. Wissen Sie, ganz ohne Risiko gibt es halt nichts. Man muss nur wissen, welches groß ist und welches klein."
     ],
     [
      "A",
      "Also: Cäsium klein, weißer Pilz mit Knolle groß."
     ],
     [
      "B",
      "Sie lernen schnell! Und die App?"
     ],
     [
      "A",
      "Die lösche ich noch heute."
     ],
     [
      "B",
      "Ach, behalten Sie sie ruhig. Für Blumen ist sie prima."
     ],
     [
      "A",
      "Gut. Und was koche ich jetzt heute Abend für sechs Leute?"
     ],
     [
      "B",
      "Nudeln, junger Mann. Nudeln gehen immer."
     ]
    ],
    "gloss": {
     "goldrichtig": "justo donde tenía que venir",
     "Korb": "(der Korb) canasto",
     "denn": "(was haben wir denn da?) a ver, ¿qué tenemos acá?",
     "Maronen": "(die Marone) un hongo marrón comestible, muy común",
     "Steinpilz": "(der Steinpilz) hongo porcini",
     "restlichen": "(die restlichen acht Prozent) el ocho por ciento que falta",
     "Lamellen": "(die Lamelle) laminitas de abajo del sombrero",
     "Knolle": "(die Knolle) bulbo, bulto en la base",
     "Knollenblätterpilz": "(der Knollenblätterpilz) Amanita phalloides, el hongo más peligroso",
     "eben": "(eben nicht) justamente no",
     "soll": "(er soll gut schmecken) dicen que es rico (semana 37)",
     "schlecht": "(mir wird schlecht) me descompongo",
     "reicht": "(reichen) alcanza",
     "Gegenden": "(die Gegend) zonas",
     "Cäsium": "(das Cäsium) cesio",
     "lösche": "(löschen) borro",
     "ruhig": "(behalten Sie sie ruhig) quédesela tranquilo"
    },
    "questions": [
     [
      "Warum geht Jonas zur Pilzberatung?",
      [
       "Er will seine Pilze dort verkaufen",
       "Er möchte vor dem Essen sicher sein",
       "Er hat nach dem Essen Bauchschmerzen",
       "Er möchte selbst Pilzberater werden"
      ],
      "Er möchte vor dem Essen sicher sein"
     ],
     [
      "Warum fragt Frau Petri nach den restlichen acht Prozent?",
      [
       "Sie möchte auch so eine App haben",
       "Sie findet, dass im Korb ein paar Pilze fehlen",
       "Sie kann nicht gut rechnen",
       "Sie weiß, wie gefährlich dieser Rest ist"
      ],
      "Sie weiß, wie gefährlich dieser Rest ist"
     ],
     [
      "Warum soll auch der Steinpilz weg?",
      [
       "Er war neben dem giftigen Pilz im Korb",
       "Er ist schon zu alt und schmeckt nicht mehr gut",
       "Er enthält zu viel Cäsium",
       "Er ist nur ein falscher Steinpilz"
      ],
      "Er war neben dem giftigen Pilz im Korb"
     ],
     [
      "Was denkt Frau Petri über das Cäsium in den Pilzen?",
      [
       "Sie glaubt, dass es schon ganz weg ist",
       "Sie isst deshalb schon lange keine Pilze mehr",
       "Sie hält ein wenig davon für nicht schlimm",
       "Sie hält das für ein altes Märchen"
      ],
      "Sie hält ein wenig davon für nicht schlimm"
     ],
     [
      "Was rät Frau Petri am Ende zu der App?",
      [
       "Er soll sie sofort löschen",
       "Er soll eine bessere kaufen",
       "Er soll sie seinen Freunden zeigen",
       "Er soll sie nur für Blumen benutzen"
      ],
      "Er soll sie nur für Blumen benutzen"
     ]
    ],
    "vf": [
     [
      "Der Knollenblätterpilz schmeckt sofort bitter.",
      "falsch"
     ],
     [
      "Jonas war mit seiner Mutter im Wald.",
      "steht nicht im Text"
     ],
     [
      "Frau Petri isst manchmal selbst Pilze aus dem Wald.",
      "richtig"
     ],
     [
      "Das Cäsium von 1986 ist in keinem Pilz mehr zu finden.",
      "falsch"
     ]
    ],
    "citas": {
     "questions": [
      "Da dachte ich, ich frage lieber mal nach.",
      "Das ist ein Knollenblätterpilz. Der ist tödlich.",
      "Die lagen ja alle zusammen, da reicht schon ein kleines Stück.",
      "In normalen Mengen ist das kein großes Problem, sagen die Fachleute.",
      "Ach, behalten Sie sie ruhig. Für Blumen ist sie prima."
     ],
     "vf": [
      "Er soll sogar gut schmecken.",
      "",
      "Und so was essen Sie? […] Ab und zu eine Portion, ja.",
      "findet man das 1986 mit dem Regen gefallene Cäsium noch heute, auch in Maronen"
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "explicar la frase",
      [
       "beck",
       "satz"
      ]
     ],
     [
      "un argumento a favor",
      [
       "einerseits",
       "dafür",
       "tschernobyl"
      ]
     ],
     [
      "un argumento en contra",
      [
       "andererseits",
       "dagegen",
       "autobahn"
      ]
     ],
     [
      "la conclusión",
      [
       "schluss",
       "insgesamt",
       "zusammenfassend"
      ]
     ]
    ],
    "genre": "eroerterung",
    "title": "Sind Gefahren demokratisch?",
    "fonte": "lettura",
    "min": 151,
    "max": 211,
    "t": "«Not ist hierarchisch, Smog ist demokratisch», schrieb Ulrich Beck. Schreib eine kurze Erörterung: Erklär den Satz, nenn ein Argument dafür und eines dagegen, jeweils mit einem Beispiel, und zieh am Ende einen Schluss.",
    "es": "Texto argumentativo breve: explicá la frase de Beck, un argumento a favor y uno en contra, con ejemplos, y una conclusión. Usá al menos un atributo largo (*die vom Wind getragene Wolke*).",
    "model": "Der Soziologe Ulrich Beck meinte, dass Not hierarchisch sei, Smog dagegen demokratisch. Mit diesem Satz wollte er sagen: Armut trifft nicht alle, die moderne Gefahr aber schon.\n\nEinerseits spricht vieles dafür. Die 1986 vom Wind nach Westen getragene Wolke aus Tschernobyl machte an keiner Grenze halt. Sie fragte weder nach dem Pass noch nach dem Konto. Auch der Klimawandel betrifft am Ende alle, denn niemand kann sich eine eigene Atmosphäre kaufen.\n\nAndererseits stimmt der Satz nur zum Teil. Wer genug Geld hat, wohnt nicht direkt an der Autobahn. In meiner Heimatstadt liegen die ärmsten Viertel genau dort, wo der Fluss am schmutzigsten ist. Außerdem können reiche Familien nach einer Katastrophe schneller umziehen. Der Smog mag demokratisch sein, die Klimaanlage ist es jedenfalls nicht.\n\nZusammenfassend lässt sich sagen, dass Beck etwas Wichtiges gesehen hat: Vor manchen Gefahren kann man sich nicht verstecken. Trotzdem sollte man immer fragen, wer sie verursacht und wer am stärksten darunter leidet. Das sind selten dieselben Personen."
   },
   "breve": {
    "title": "Gewitter über dem Schwarzwald",
    "genre": "Wetterbericht",
    "es": "El pronóstico para el sur de Alemania, con alerta por tormentas y un aviso para los que quieren ir a nadar.",
    "speaker": "Wetterdienst",
    "voice": 1,
    "text": [
     "Das Wetter für Süddeutschland, heute ist Freitag. Ein aus Frankreich kommendes Gewitter erreicht am Nachmittag den Schwarzwald und gegen 19 Uhr die Donau. Der Wetterdienst warnt vor starkem Wind mit bis zu 100 Kilometern pro Stunde.",
     "Gehen Sie heute bitte nicht mehr in den Wald. In der vom Regen aufgeweichten Erde stehen die Bäume nicht sicher. Und holen Sie auf dem Balkon stehende Pflanzen und Stühle ins Haus.",
     "In der Nacht wird es ruhiger. Die Temperatur, am Mittag noch 31 Grad, fällt bis zum Morgen auf 14 Grad. Am Samstag scheint wieder die Sonne, nur in den Alpen regnet es noch bis zum Mittag.",
     "Zum Schluss ein Hinweis für alle, die schwimmen wollen: Der seit Montag geschlossene Badesee bei Ulm bleibt gesperrt. Das am Donnerstag untersuchte Wasser war noch nicht sauber genug. Das nächste Ergebnis kommt am Mittwoch."
    ],
    "tabella": [
     [
      "Uhrzeit, zu der das Gewitter an der Donau ist",
      "19",
      [
       "19 Uhr",
       "gegen 19 Uhr",
       "neunzehn",
       "neunzehn Uhr",
       "sieben Uhr abends"
      ]
     ],
     [
      "Stärkster Wind (Kilometer pro Stunde)",
      "100",
      [
       "hundert",
       "einhundert",
       "100 Kilometer",
       "100 km/h",
       "bis zu 100"
      ]
     ],
     [
      "Temperatur am Samstagmorgen (Grad)",
      "14",
      [
       "vierzehn",
       "14 Grad"
      ]
     ],
     [
      "Tag des nächsten Ergebnisses für den See",
      "Mittwoch",
      [
       "am Mittwoch"
      ]
     ]
    ],
    "info": [
     [
      "Das Gewitter kommt aus Frankreich.",
      true
     ],
     [
      "Ein Spaziergang im Wald ist heute kein Problem.",
      false
     ],
     [
      "Man soll die Pflanzen vom Balkon holen.",
      true
     ],
     [
      "In der Nacht wird der Wind noch stärker.",
      false
     ],
     [
      "Am Samstag regnet es in den Alpen noch.",
      true
     ],
     [
      "Im See bei Ulm darf man wieder schwimmen.",
      false
     ]
    ],
    "gloss": {
     "Gewitter": "(das Gewitter) tormenta",
     "Donau": "(die Donau) el Danubio",
     "warnt": "(warnen vor) alerta por",
     "aufgeweichten": "(die vom Regen aufgeweichte Erde) la tierra que ablandó la lluvia",
     "gesperrt": "(sperren) cerrado, clausurado",
     "Hinweis": "(der Hinweis) aviso",
     "Badesee": "(der Badesee) lago para bañarse"
    },
    "citas": {
     "tabella": [
      "gegen 19 Uhr die Donau",
      "starkem Wind mit bis zu 100 Kilometern pro Stunde",
      "fällt bis zum Morgen auf 14 Grad",
      "Das nächste Ergebnis kommt am Mittwoch."
     ],
     "info": [
      "Ein aus Frankreich kommendes Gewitter",
      "Gehen Sie heute bitte nicht mehr in den Wald.",
      "Und holen Sie auf dem Balkon stehende Pflanzen und Stühle ins Haus.",
      "In der Nacht wird es ruhiger.",
      "nur in den Alpen regnet es noch bis zum Mittag",
      "Der seit Montag geschlossene Badesee bei Ulm bleibt gesperrt."
     ]
    }
   }
  },
  {
   "week": 37,
   "level": "B2",
   "lettura": {
    "title": "Die Geige im Schrank",
    "emoji": "🎻",
    "genre": "Kriminalgeschichte",
    "grammar": "modales subjetivos: er soll reich sein, sie will nichts gesehen haben, das dürfte stimmen",
    "text": "Kommissarin Adler mochte keine Fälle, in denen alle höflich waren. In der Villa der Familie von Hardt waren alle sehr höflich.\n\nVerschwunden war eine Geige. Sie soll um 1780 in Mittenwald gebaut worden sein, und sie dürfte, so der Versicherungsmann, mindestens achtzigtausend Euro wert sein. Am Sonntag hatte sie noch in ihrem Kasten im Musikzimmer gelegen. Am Montagmorgen war der Kasten zu, und als ihn der alte Herr von Hardt öffnete, lag darin ein Kochbuch.\n\n«Ein Kochbuch», wiederholte Adler. «Welches?» Der alte Herr sah sie an, als hätte sie nach dem Wetter gefragt. «Bayerische Mehlspeisen», sagte er.\n\nDie Tochter, Klara, will um elf ins Bett gegangen sein. Ihr Bruder Moritz will bis Mitternacht telefoniert haben, mit wem, daran könne er sich leider nicht erinnern. Er soll Schulden haben, das hatte der Versicherungsmann im Flur geflüstert. Die Haushälterin, Frau Berger, war die Einzige, die nichts Besonderes behauptete. Sie habe geschlafen, sagte sie, wie jeder vernünftige Mensch.\n\nAdler ging durch das Zimmer. Kein Fenster war beschädigt, kein Schloss aufgebrochen. Der Dieb musste einen Schlüssel gehabt haben. Oder er musste gar keinen gebraucht haben, weil er im Haus wohnte. Sie nahm das Kochbuch in die Hand. Es wog ungefähr so viel wie eine Geige. Wer es in den Kasten gelegt hatte, wollte, dass niemand den Unterschied bemerkte, wenn er ihn hochhob. Und wer hebt morgens einen Geigenkasten hoch, ohne ihn zu öffnen? Nur jemand, der Staub wischt.\n\n«Wer spielt hier eigentlich?», fragte sie. Alle schwiegen, höflich. Dann sagte der alte Herr: «Niemand mehr. Meine Frau hat gespielt. Seit ihrem Tod liegt die Geige da.» «Seit wann?» «Seit elf Jahren.» Eine Geige, dachte Adler, die elf Jahre in einem trockenen, geheizten Zimmer liegt, kann nicht mehr gut klingen. Man müsste sie spielen, oder man müsste sie wenigstens zu einem Geigenbauer bringen. Ihre eigene Großmutter hatte das immer gesagt.\n\nIn der Küche roch es nach Zimt. Frau Berger rollte einen Teig aus und sah nicht auf. «Sie vermissen ein Kochbuch», sagte Adler. Die Rolle blieb stehen. «Das kann ich mir nicht vorstellen», sagte Frau Berger. «Ich kann das alles auswendig.» «Eben», sagte Adler. «Darum konnten Sie es entbehren.»\n\nLange war nur die Uhr zu hören. Dann wischte sich Frau Berger die Hände an der Schürze ab. Die Geige sei bei einem Geigenbauer in der Altstadt, sagte sie. Das Holz habe schon einen Riss gehabt, so lang wie ein kleiner Finger. Sie habe es dem Herrn dreimal gesagt, und dreimal habe er geantwortet, das könne nicht sein. Er habe den Kasten in all den Jahren kein einziges Mal geöffnet. Am Freitag wäre die Geige wieder da gewesen. Sie habe die Reparatur von ihrem eigenen Geld bezahlt. «Die gnädige Frau hat sie mir jeden Abend vorgespielt», sagte sie leise. «Beim Abwasch.»\n\nAdler schrieb nichts auf. Im Musikzimmer warteten die höflichen Gesichter. «Die Geige dürfte am Freitag wieder auftauchen», sagte sie. Der Versicherungsmann wollte wissen, woher sie das wissen könne. «Erfahrung», sagte Adler. Und zu dem alten Herrn: «Machen Sie den Kasten ab und zu auf. Es könnte etwas darin sein, das Sie vermissen.»",
    "gloss": {
     "geige": "violín",
     "höflich": "educado, cortés",
     "versicherungsmann": "el hombre del seguro",
     "kasten": "estuche",
     "mehlspeisen": "postres de masa (cocina bávara y austríaca)",
     "schulden": "deudas",
     "geflüstert": "susurrado",
     "haushälterin": "ama de llaves",
     "vernünftige": "sensata",
     "beschädigt": "dañada",
     "aufgebrochen": "forzada",
     "dieb": "ladrón",
     "wog": "pesaba",
     "hochhob": "levantaba",
     "staub": "(Staub wischen) sacar el polvo",
     "geigenbauer": "lutier",
     "zimt": "canela",
     "teig": "masa",
     "auswendig": "de memoria",
     "entbehren": "prescindir de",
     "schürze": "delantal",
     "riss": "rajadura",
     "gnädige": "(die gnädige Frau) la señora (trato antiguo)",
     "abwasch": "(beim Abwasch) mientras se lavan los platos",
     "auftauchen": "aparecer"
    },
    "questions": [
     [
      "Warum lag gerade ein Kochbuch im Kasten?",
      [
       "Es hat ungefähr das Gewicht einer Geige",
       "Es war sehr wertvoll",
       "Moritz wollte mit dem Buch einen Scherz machen",
       "Der alte Herr hatte es gesucht"
      ],
      "Es hat ungefähr das Gewicht einer Geige"
     ],
     [
      "Was erfährt man über Moritz?",
      [
       "Man sagt, dass er Schulden hat",
       "Er spielt selbst Geige",
       "Er hat die Geige verkauft",
       "Er hat Frau Berger in der Nacht gesehen"
      ],
      "Man sagt, dass er Schulden hat"
     ],
     [
      "Wodurch kommt Adler auf Frau Berger?",
      [
       "Sie hat als Einzige erzählt, was in der Nacht geschehen ist",
       "Sie hat ein Fenster geöffnet",
       "Nur sie hebt den Kasten hoch, ohne ihn zu öffnen",
       "Sie hat keinen Schlüssel"
      ],
      "Nur sie hebt den Kasten hoch, ohne ihn zu öffnen"
     ],
     [
      "Warum hat Frau Berger die Geige weggebracht?",
      [
       "Klara hatte sie darum gebeten",
       "Sie wollte sie vor dem Verfall retten",
       "Sie wollte endlich selbst Geige spielen lernen",
       "Sie brauchte dringend Geld"
      ],
      "Sie wollte sie vor dem Verfall retten"
     ],
     [
      "Was meint Adler mit ihrem letzten Satz?",
      [
       "Er soll besser auf Diebe achten",
       "Der alte Herr hat mehr verloren als eine Geige",
       "Er soll der Haushälterin das Kochbuch zurückgeben",
       "Im Kasten liegt noch Geld"
      ],
      "Der alte Herr hat mehr verloren als eine Geige"
     ]
    ],
    "vf": [
     [
      "Die Frau des alten Herrn ist seit elf Jahren tot.",
      "richtig"
     ],
     [
      "Es gab keine Spuren eines Einbruchs.",
      "richtig"
     ],
     [
      "Klara hat gelogen.",
      "steht nicht im Text"
     ],
     [
      "Frau Berger hat die Reparatur mit dem Geld der Familie bezahlt.",
      "falsch",
      "Sie habe die Reparatur von ihrem eigenen Geld bezahlt."
     ],
     [
      "Adler verrät der Familie, wer die Geige genommen hat.",
      "falsch",
      "Der Versicherungsmann wollte wissen, woher sie das wissen könne. «Erfahrung», sagte Adler."
     ]
    ],
    "hunt": {
     "label": "Tocá los modales que suponen o cuentan lo que otro dice (soll, will, dürfte, musste, könnte)",
     "targets": [
      "soll",
      "dürfte",
      "will",
      "musste",
      "kann",
      "könnte"
     ]
    }
   },
   "ascolto": {
    "title": "Der Neue im dritten Stock",
    "genre": "Gespräch im Treppenhaus",
    "es": "Dos vecinos hablan en la escalera del que se mudó anoche al tercer piso. La señora Stern vio y oyó cosas muy raras, y ya tiene su teoría.",
    "speakers": [
     "Frau Stern",
     "Herr Wagner",
     "Herr Novak"
    ],
    "sexes": [
     "f",
     "m",
     "m"
    ],
    "turns": [
     [
      "A",
      "Herr Wagner, psst! Haben Sie den Neuen schon gesehen? Den aus dem dritten Stock?"
     ],
     [
      "B",
      "Nur von hinten. Er muss gestern Nacht eingezogen sein. Um elf war im Treppenhaus noch ein Riesenlärm."
     ],
     [
      "A",
      "Eben! Wer zieht denn nachts ein? Da stimmt doch was nicht."
     ],
     [
      "B",
      "Na ja, vielleicht arbeitet er tagsüber."
     ],
     [
      "A",
      "Frau Klein hat gesagt, er soll aus Prag kommen. Und zwölf Kisten soll er gehabt haben. Zwölf! Und wissen Sie, was draufstand? «Vorsicht, Köpfe»!"
     ],
     [
      "B",
      "Köpfe? Das kann nicht sein. Sie müssen sich verlesen haben."
     ],
     [
      "A",
      "Ich hatte meine Brille auf! Und dann diese Stimmen. Gestern hat da oben eine Frau geweint, ein König hat geschimpft, und danach hat ein Hund gebellt. Dabei will er allein wohnen! Das hat er jedenfalls der Vermieterin erzählt."
     ],
     [
      "B",
      "Moment mal, ein König? Woher wissen Sie denn, dass das ein König war?"
     ],
     [
      "A",
      "Er hat gerufen: «Ich bin der König!» Das Fenster war ja offen."
     ],
     [
      "B",
      "Dann dürfte es der Fernseher gewesen sein, Frau Stern."
     ],
     [
      "A",
      "Er hat keinen Fernseher. Den hätte ich gesehen."
     ],
     [
      "B",
      "Sie haben also die halbe Nacht am Fenster gestanden?"
     ],
     [
      "A",
      "Ich kann halt schlecht schlafen. Und ich sage Ihnen: Der Mann könnte ein Verbrecher sein. Oder ein Zauberer!"
     ],
     [
      "B",
      "Oder einfach Schauspieler. Psst, da kommt jemand die Treppe runter. Guten Morgen!"
     ],
     [
      "C",
      "Guten Morgen! Sie müssen die Nachbarn sein. Novak, dritter Stock. Entschuldigen Sie bitte den Lärm gestern. Mein Wagen hatte eine Panne, und so bin ich erst nachts angekommen."
     ],
     [
      "A",
      "Ach, das haben wir kaum gehört. Nicht wahr, Herr Wagner?"
     ],
     [
      "B",
      "Kaum. Sagen Sie mal, Herr Novak, meine Nachbarin interessiert sich sehr für Ihre, äh, Kisten."
     ],
     [
      "C",
      "Ach so, die Köpfe! Die sind aus Holz. Ich bin Puppenspieler. Am Samstag spiele ich im Stadtpark «Der König und der Hund», und da habe ich gestern noch ein bisschen geübt. Ich mache alle Stimmen selbst."
     ],
     [
      "A",
      "Puppenspieler! Das habe ich mir ja gleich gedacht."
     ],
     [
      "B",
      "So, so. Das haben Sie sich gleich gedacht."
     ],
     [
      "C",
      "Kommen Sie doch beide! Ich lege Ihnen zwei Karten in den Briefkasten. Und wenn ich abends zu laut bin, dann klopfen Sie einfach."
     ],
     [
      "A",
      "Das ist aber nett! Haben Sie gehört, Herr Wagner? Ein reizender Mensch. Ich habe es ja immer gesagt."
     ],
     [
      "B",
      "Ja, ja, Frau Stern. Und der Herr aus dem zweiten Stock, der mit den vielen Blumen?"
     ],
     [
      "A",
      "Der? Der soll heimlich geheiratet haben!"
     ]
    ],
    "gloss": {
     "eingezogen": "(einziehen) mudado acá",
     "Riesenlärm": "(der Riesenlärm) un ruido bárbaro",
     "stimmt": "(da stimmt doch was nicht) acá hay algo raro",
     "verlesen": "(sich verlesen) leído mal",
     "gebellt": "(bellen) ladrado",
     "dabei": "y eso que, y sin embargo",
     "will": "(dabei will er allein wohnen) y él dice que vive solo",
     "dürfte": "(es dürfte der Fernseher gewesen sein) habrá sido la tele",
     "Verbrecher": "(der Verbrecher) delincuente",
     "Zauberer": "(der Zauberer) mago",
     "Panne": "(die Panne) desperfecto: se le quedó el auto",
     "Puppenspieler": "(der Puppenspieler) titiritero",
     "ja": "(das habe ich mir ja gleich gedacht) si yo ya me lo imaginaba",
     "reizender": "encantador",
     "heimlich": "en secreto"
    },
    "questions": [
     [
      "Was findet Frau Stern zuerst verdächtig?",
      [
       "Der neue Nachbar grüßt nicht",
       "Der neue Nachbar kam mitten in der Nacht",
       "Die Vermieterin hat alle Mieter vor ihm gewarnt",
       "Die Polizei hat nach ihm gefragt"
      ],
      "Der neue Nachbar kam mitten in der Nacht"
     ],
     [
      "Wie reagiert Herr Wagner auf ihre Geschichten?",
      [
       "Er bekommt Angst vor dem Mann",
       "Er glaubt ihr jedes Wort",
       "Er sucht eine einfache Erklärung",
       "Er will gleich die Polizei ins Haus rufen"
      ],
      "Er sucht eine einfache Erklärung"
     ],
     [
      "Woher kamen die Stimmen in der Wohnung?",
      [
       "Herr Novak übte für seine Vorstellung",
       "Herr Novak hatte Besuch von Freunden aus Prag",
       "Der Fernseher lief die ganze Nacht",
       "Ein Paar stritt oben im Treppenhaus"
      ],
      "Herr Novak übte für seine Vorstellung"
     ],
     [
      "Warum sagt Frau Stern «Das habe ich mir ja gleich gedacht»?",
      [
       "Sie kennt Herrn Novak schon lange",
       "Sie hat das Plakat für Samstag im Park gesehen",
       "Herr Wagner hatte es ihr verraten",
       "Sie will ihren Irrtum nicht zugeben"
      ],
      "Sie will ihren Irrtum nicht zugeben"
     ],
     [
      "Was zeigt ihr letzter Satz?",
      [
       "Sie erzählt schon das nächste Gerücht",
       "Sie freut sich auf eine Hochzeit",
       "Sie will sich bei allen entschuldigen",
       "Sie hat Blumen bekommen"
      ],
      "Sie erzählt schon das nächste Gerücht"
     ]
    ],
    "vf": [
     [
      "Herr Novak ist wegen eines Problems mit dem Auto so spät gekommen.",
      "richtig"
     ],
     [
      "In den Kisten waren Köpfe aus Holz.",
      "richtig"
     ],
     [
      "Frau Stern hat in dieser Nacht gut geschlafen.",
      "falsch"
     ],
     [
      "Herr Novak hat schon in vielen Ländern gespielt.",
      "steht nicht im Text"
     ]
    ],
    "citas": {
     "questions": [
      "Wer zieht denn nachts ein? Da stimmt doch was nicht.",
      "Na ja, vielleicht arbeitet er tagsüber. […] Dann dürfte es der Fernseher gewesen sein, Frau Stern.",
      "da habe ich gestern noch ein bisschen geübt. Ich mache alle Stimmen selbst.",
      "Der Mann könnte ein Verbrecher sein. Oder ein Zauberer! […] Puppenspieler! Das habe ich mir ja gleich gedacht.",
      "Der soll heimlich geheiratet haben!"
     ],
     "vf": [
      "Mein Wagen hatte eine Panne, und so bin ich erst nachts angekommen.",
      "Ach so, die Köpfe! Die sind aus Holz.",
      "Ich kann halt schlecht schlafen.",
      ""
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "qué había desaparecido",
      [
       "geige"
      ]
     ],
     [
      "de quién sospechaste",
      [
       "moritz",
       "bruder",
       "sohn"
      ]
     ],
     [
      "cómo te diste cuenta",
      [
       "kochbuch",
       "staub"
      ]
     ],
     [
      "qué te conmovió",
      [
       "berührt",
       "traurig",
       "schön"
      ]
     ]
    ],
    "genre": "mail_informell",
    "title": "Der Fall mit der Geige",
    "fonte": "lettura",
    "min": 155,
    "max": 215,
    "t": "Du bist Kommissarin Adler (oder ein Kollege, eine Kollegin von ihr) und schreibst einer Freundin von dem Fall: Was war verschwunden, wen hast du zuerst verdächtigt, wie bist du auf die Lösung gekommen, und was hast du der Familie gesagt? Sag am Ende, was dich berührt hat.",
    "es": "Mail a una amiga: qué faltaba, de quién sospechaste primero, cómo te diste cuenta, qué le dijiste a la familia y qué te conmovió. Usá *soll, will, dürfte, muss … haben*. Registro informal.",
    "model": "Liebe Jana,\n\ndu glaubst nicht, was ich heute erlebt habe! In einer Villa war eine alte Geige verschwunden. Sie soll achtzigtausend Euro wert sein. Im Kasten lag statt der Geige ein Kochbuch.\n\nZuerst habe ich an den Sohn gedacht. Moritz soll Schulden haben, und er will bis Mitternacht telefoniert haben, aber er wusste nicht mehr, mit wem. Komisch, oder? Dann habe ich das Kochbuch in die Hand genommen und gemerkt, dass es so schwer ist wie eine Geige. Wer hebt denn einen Kasten hoch, ohne ihn aufzumachen? Doch nur jemand, der Staub wischt. Es musste also die Haushälterin gewesen sein.\n\nUnd jetzt kommt das Schöne: Sie hat die Geige gar nicht gestohlen, sie hat sie reparieren lassen, und zwar mit ihrem eigenen Geld! Der alte Herr hatte den Kasten seit dem Tod seiner Frau nie geöffnet. Ich habe der Familie nichts verraten. Ich habe nur gesagt, dass die Geige am Freitag wieder da sein dürfte.\n\nAm meisten hat mich berührt, dass die Frau früher jeden Abend in der Küche gespielt hat, beim Abwasch. Seitdem denke ich an die Geige meiner Oma. Wo ist die eigentlich?\n\nRuf mich an, ja?\nDeine Vera"
   },
   "breve": {
    "title": "Wo ist die goldene Uhr?",
    "genre": "Suchmeldung der Polizei",
    "es": "La policía pide ayuda por radio: desapareció un reloj de un museo chico.",
    "speaker": "Radiosprecherin",
    "voice": 1,
    "text": [
     "Die Polizei bittet um Ihre Hilfe. In der Nacht zum Sonntag ist aus dem kleinen Uhrenmuseum in Altenried eine goldene Taschenuhr verschwunden. Sie soll einem bayerischen König gehört haben und dürfte rund 50 000 Euro wert sein.",
     "Der Täter muss gegen drei Uhr morgens durch ein Fenster im Erdgeschoss gekommen sein. Eine Nachbarin will um diese Zeit einen großen Mann mit einem roten Rucksack gesehen haben. Er soll zu Fuß in Richtung Bahnhof gegangen sein.",
     "Aus den anderen Räumen fehlt nichts. Der Täter könnte sich also im Museum gut ausgekannt haben. Die Alarmanlage war in dieser Nacht ausgeschaltet. Ob das ein Zufall war, weiß die Polizei noch nicht.",
     "Haben Sie etwas gesehen oder gehört? Dann melden Sie sich bitte bei der Polizei in Altenried. Für den entscheidenden Hinweis zahlt das Museum 2 000 Euro. Ihr Name wird nicht veröffentlicht."
    ],
    "tabella": [
     [
      "Wert der Uhr (Euro, ungefähr)",
      "50 000",
      [
       "50000",
       "50.000",
       "fünfzigtausend",
       "50 000 Euro",
       "50.000 Euro",
       "50000 Euro",
       "rund 50 000 Euro"
      ]
     ],
     [
      "Uhrzeit, zu der der Täter kam (ungefähr)",
      "3",
      [
       "drei",
       "3 Uhr",
       "drei Uhr",
       "gegen drei Uhr",
       "gegen 3 Uhr"
      ]
     ],
     [
      "Farbe des Rucksacks",
      "rot",
      [
       "roten",
       "roter",
       "rote"
      ]
     ],
     [
      "Geld für den entscheidenden Hinweis (Euro)",
      "2 000",
      [
       "2000",
       "2.000",
       "zweitausend",
       "2 000 Euro",
       "2000 Euro",
       "2.000 Euro"
      ]
     ]
    ],
    "info": [
     [
      "Es ist sicher, dass die Uhr einem König gehörte.",
      false
     ],
     [
      "Eine Nachbarin sagt, sie habe einen Mann gesehen.",
      true
     ],
     [
      "Der Mann soll mit einem Auto geflohen sein.",
      false
     ],
     [
      "Aus den anderen Räumen ist nichts verschwunden.",
      true
     ],
     [
      "Die Alarmanlage hat die Polizei gerufen.",
      false
     ],
     [
      "Wer hilft, bleibt für die Öffentlichkeit unbekannt.",
      true
     ]
    ],
    "gloss": {
     "Taschenuhr": "(die Taschenuhr) reloj de bolsillo",
     "Rucksack": "(der Rucksack) mochila",
     "ausgekannt": "(sich auskennen) conocido bien el lugar",
     "Alarmanlage": "(die Alarmanlage) alarma",
     "Hinweis": "(der Hinweis) dato, pista",
     "entscheidenden": "decisivo"
    },
    "citas": {
     "tabella": [
      "dürfte rund 50 000 Euro wert sein",
      "Der Täter muss gegen drei Uhr morgens durch ein Fenster im Erdgeschoss gekommen sein.",
      "mit einem roten Rucksack",
      "Für den entscheidenden Hinweis zahlt das Museum 2 000 Euro."
     ],
     "info": [
      "Sie soll einem bayerischen König gehört haben",
      "Eine Nachbarin will um diese Zeit einen großen Mann mit einem roten Rucksack gesehen haben.",
      "Er soll zu Fuß in Richtung Bahnhof gegangen sein.",
      "Aus den anderen Räumen fehlt nichts.",
      "Die Alarmanlage war in dieser Nacht ausgeschaltet.",
      "Ihr Name wird nicht veröffentlicht."
     ]
    }
   }
  },
  {
   "week": 38,
   "level": "B2",
   "fuente": "w-38",
   "ascolto": {
    "title": "So redet doch kein Mensch!",
    "genre": "Gespräch unter Schülern",
    "es": "Amelie tiene que exponer en la escuela sobre el elemento químico que lleva el nombre de Lise Meitner. Tarek la escucha practicar y le corrige el estilo.",
    "speakers": [
     "Amelie",
     "Tarek"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "So, hör mal zu. Erster Satz vom Referat: «Nach der Herstellung des Elements 109 im August 1982 in Darmstadt erfolgte fünfzehn Jahre später die offizielle Benennung nach der Physikerin Lise Meitner.»"
     ],
     [
      "B",
      "Äh. Und jetzt noch mal auf Deutsch?"
     ],
     [
      "A",
      "Das ist Deutsch!"
     ],
     [
      "B",
      "Das ist Behördendeutsch. So redet doch kein Mensch! Sag mal einfach, was passiert ist."
     ],
     [
      "A",
      "Na ja, 1982 haben sie in Darmstadt ein neues Element hergestellt, und 1997 hat es endlich offiziell seinen Namen bekommen: Meitnerium."
     ],
     [
      "B",
      "Siehst du? Geht doch. Und wie haben die das hergestellt?"
     ],
     [
      "A",
      "«Durch den Beschuss von Bismut mit ...»"
     ],
     [
      "B",
      "Amelie!"
     ],
     [
      "A",
      "Okay, okay. Sie haben ganz schnelle Eisenatome auf Bismut geschossen. Und weißt du, wie viele Atome vom neuen Element am Ende da waren?"
     ],
     [
      "B",
      "Keine Ahnung. Eine Million?"
     ],
     [
      "A",
      "Eins."
     ],
     [
      "B",
      "Was? Ein einziges Atom?"
     ],
     [
      "A",
      "Ja, und nach ein paar Tausendstelsekunden war es schon wieder weg."
     ],
     [
      "B",
      "Das ist ja super! Damit musst du anfangen! Da hören alle zu, sogar Jonas in der letzten Reihe."
     ],
     [
      "A",
      "Und Lise Meitner? Die kommt dann erst später?"
     ],
     [
      "B",
      "Klar. Zuerst fragen sich alle: Warum so viel Theater um ein einziges Atom? Und dann sagst du, wie es heißt und wer diese Frau war."
     ],
     [
      "A",
      "Meinst du? Ich finde das ein bisschen unwissenschaftlich."
     ],
     [
      "B",
      "Ach was. Auf dem Blatt, das du verteilst, kannst du ja so schreiben wie vorhin. Da passt das, da muss alles kurz sein. Aber beim Reden musst du halt Geschichten erzählen."
     ],
     [
      "A",
      "Hm. Dann habe ich noch eine, aber die ist ein bisschen gemein. Otto Hahn hat doch damals den Nobelpreis bekommen, und Meitner nicht."
     ],
     [
      "B",
      "Ja, das weiß ich noch. Total unfair."
     ],
     [
      "A",
      "Genau. Und die Amerikaner haben das Element 105 jahrelang «Hahnium» genannt, nach Hahn. Der Name stand sogar schon in Büchern. Aber bei der endgültigen Entscheidung 1997 ist er rausgeflogen."
     ],
     [
      "B",
      "Moment mal. Das heißt, Meitner hat heute ein Element, und Hahn hat keins?"
     ],
     [
      "A",
      "So ist es."
     ],
     [
      "B",
      "Wahnsinn! Das ist doch dein Schluss! Damit hörst du auf."
     ],
     [
      "A",
      "«Trotz des fehlenden Nobelpreises ...»"
     ],
     [
      "B",
      "Amelie, bitte!"
     ],
     [
      "A",
      "War nur ein Scherz. Also: «Den Preis hat Hahn bekommen. Aber von den beiden steht nur eine im Periodensystem.»"
     ],
     [
      "B",
      "Jetzt habe ich Gänsehaut. Du brauchst nur noch einen Titel."
     ],
     [
      "A",
      "«Die Bedeutung der ...» Nein, warte: «Ein Atom für Lise»."
     ],
     [
      "B",
      "Siehst du, du kannst es ja doch! Und was kriege ich für meine Beratung?"
     ],
     [
      "A",
      "Nach dem Ende des Referats erfolgt der gemeinsame Verzehr eines Eises."
     ],
     [
      "B",
      "Den Satz verstehe sogar ich!"
     ]
    ],
    "gloss": {
     "Referat": "(das Referat) exposición oral",
     "erfolgte": "(erfolgen) tuvo lugar, se hizo: verbo de oficina",
     "Benennung": "(die Benennung) el acto de ponerle nombre",
     "Behördendeutsch": "(das Behördendeutsch) alemán de trámite, de oficina pública",
     "doch": "(geht doch!) ¡viste que se puede!",
     "theater": "(so viel Theater um etwas) tanto lío por algo",
     "Beschuss": "(der Beschuss) bombardeo",
     "Bismut": "(das Bismut) bismuto",
     "Tausendstelsekunden": "(die Tausendstelsekunde) milésimas de segundo",
     "verteilst": "(verteilen) repartís",
     "vorhin": "hace un rato",
     "halt": "(du musst halt Geschichten erzählen) y, tenés que contar historias",
     "gemein": "malo, cruel",
     "rausgeflogen": "(rausfliegen) quedó afuera, voló",
     "wahnsinn": "¡qué locura!",
     "Scherz": "(der Scherz) chiste",
     "Gänsehaut": "(die Gänsehaut) piel de gallina",
     "kriege": "(kriegen) recibo: hablado, por «bekommen»",
     "Verzehr": "(der Verzehr) consumo (de comida)"
    },
    "questions": [
     [
      "Was stört Tarek am ersten Satz?",
      [
       "Er enthält zwei falsche Jahreszahlen",
       "Er klingt wie ein Brief vom Amt",
       "Er sagt nicht, um wen es geht",
       "Er ist für ein Referat zu kurz"
      ],
      "Er klingt wie ein Brief vom Amt"
     ],
     [
      "Womit soll das Referat nach Tareks Meinung beginnen?",
      [
       "Mit dem Leben von Otto Hahn",
       "Mit der Frage nach dem fehlenden Nobelpreis",
       "Mit dem Namen des Labors",
       "Mit der Zahl der hergestellten Atome"
      ],
      "Mit der Zahl der hergestellten Atome"
     ],
     [
      "Wo passt der schwere Stil laut Tarek gut?",
      [
       "Auf dem Blatt für die Mitschüler",
       "Am Anfang des Referats",
       "Am Schluss des Referats",
       "Nirgends, er ist in der Schule immer falsch"
      ],
      "Auf dem Blatt für die Mitschüler"
     ],
     [
      "Warum findet Amelie die zweite Geschichte «ein bisschen gemein»?",
      [
       "Meitner wollte den Namen gar nicht",
       "Hahn musste den Preis zurückgeben",
       "Hahn hat am Ende kein Element bekommen",
       "Die Amerikaner haben Meitner vergessen"
      ],
      "Hahn hat am Ende kein Element bekommen"
     ],
     [
      "Was macht Amelie mit ihrem Satz über das Eis?",
      [
       "Sie zeigt, dass sie nichts gelernt hat",
       "Sie macht Witze über ihren eigenen Stil",
       "Sie sagt Tarek, dass er jetzt nach Hause gehen soll",
       "Sie übt noch einmal den Schluss"
      ],
      "Sie macht Witze über ihren eigenen Stil"
     ]
    ],
    "vf": [
     [
      "Das neue Atom blieb mehrere Tage lang stabil.",
      "falsch"
     ],
     [
      "Der Name «Meitnerium» wurde erst Jahre nach der Entdeckung offiziell.",
      "richtig"
     ],
     [
      "Amelie hat das Labor in Darmstadt besucht.",
      "steht nicht im Text"
     ],
     [
      "«Hahnium» stand eine Zeit lang in Büchern.",
      "richtig"
     ]
    ],
    "citas": {
     "questions": [
      "Das ist Behördendeutsch. So redet doch kein Mensch!",
      "Was? Ein einziges Atom? […] Damit musst du anfangen!",
      "Auf dem Blatt, das du verteilst, kannst du ja so schreiben wie vorhin. Da passt das, da muss alles kurz sein.",
      "Aber bei der endgültigen Entscheidung 1997 ist er rausgeflogen.",
      "Nach dem Ende des Referats erfolgt der gemeinsame Verzehr eines Eises. […] Den Satz verstehe sogar ich!"
     ],
     "vf": [
      "nach ein paar Tausendstelsekunden war es schon wieder weg",
      "1982 haben sie in Darmstadt ein neues Element hergestellt, und 1997 hat es endlich offiziell seinen Namen bekommen",
      "",
      "Der Name stand sogar schon in Büchern."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "proponer el nombre",
      [
       "vorschlag",
       "vorschlagen"
      ]
     ],
     [
      "su vida y su logro",
      [
       "kernspaltung",
       "uran",
       "physik"
      ]
     ],
     [
      "por qué es un ejemplo",
      [
       "vorbild",
       "atombombe",
       "nobelpreis"
      ]
     ],
     [
      "sumar a los alumnos",
      [
       "schüler"
      ]
     ]
    ],
    "genre": "formeller_brief",
    "title": "Ein Name für die Schule",
    "fonte": "lettura",
    "min": 158,
    "max": 218,
    "t": "Eine Schule in deiner Stadt sucht einen neuen Namen. Schreib der Schulleitung einen formellen Brief: Schlag Lise Meitner vor, stell ihr Leben und ihre Leistung kurz vor, begründe, warum sie ein gutes Vorbild ist, und schlag vor, wie man die Schüler beteiligen kann.",
    "es": "Carta formal a la dirección de una escuela que busca nombre: proponés a Lise Meitner, contás su vida y su logro, justificás y sugerís cómo sumar a los alumnos. Usá estilo nominal: *nach der Flucht, trotz ihrer Leistung*.",
    "model": "Sehr geehrte Frau Direktorin Hartmann,\n\nmit Freude habe ich gelesen, dass Ihre Schule einen neuen Namen sucht. Ich möchte Ihnen Lise Meitner vorschlagen.\n\nDie Physikerin arbeitete mehr als dreißig Jahre in Berlin. Wegen ihrer jüdischen Herkunft musste sie 1938 fliehen. Trotz dieser schwierigen Lage fand sie noch im selben Winter gemeinsam mit ihrem Neffen die Erklärung für die Kernspaltung. Den Nobelpreis erhielt jedoch allein ihr Kollege Otto Hahn.\n\nMeiner Ansicht nach ist sie aus zwei Gründen ein Vorbild. Erstens zeigt ihr Leben, dass Mut und Neugier stärker sein können als Ungerechtigkeit. Zweitens hat sie Verantwortung übernommen: Die Mitarbeit am Bau der Atombombe lehnte sie ab. Gerade für junge Menschen, die sich für Naturwissenschaften interessieren, ist diese Haltung wichtig.\n\nAußerdem möchte ich anregen, die Schüler an der Entscheidung zu beteiligen. Jede Klasse könnte eine Person vorstellen, und am Ende würde gemeinsam abgestimmt. So wäre der neue Name von Anfang an auch ihr Name.\n\nÜber eine Antwort würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nValentina Ríos"
   },
   "breve": {
    "title": "Vor der Prüfung",
    "genre": "Hinweise vor einer Prüfung",
    "es": "El que toma un examen de alemán da las instrucciones antes de empezar.",
    "speaker": "Prüfer",
    "voice": 0,
    "text": [
     "Guten Morgen und herzlich willkommen zur Prüfung. Bitte hören Sie vor dem Öffnen der Hefte genau zu.",
     "Die schriftliche Prüfung dauert ohne Pausen 190 Minuten. Nach dem Leseteil gibt es eine Pause von 15 Minuten. Während der Prüfung ist die Benutzung von Handys und Wörterbüchern verboten. Wer sein Handy trotz des Verbots benutzt, muss den Raum sofort verlassen.",
     "Schreiben Sie bitte mit Kugelschreiber, nicht mit Bleistift. Zur Korrektur eines Fehlers genügt ein einfacher Strich, Sie brauchen kein neues Blatt. Beim Hören haben Sie am Ende fünf Minuten Zeit für die Übertragung Ihrer Lösungen.",
     "Beim Verlassen des Raums geben Sie bitte Ihren Ausweis ab. Nach Ihrer Rückkehr bekommen Sie ihn wieder. Die Ergebnisse erfahren Sie drei Wochen nach der Prüfung im Büro, Zimmer 204. Und nach der Abgabe der Hefte wartet im Flur ein Kaffee auf Sie. Viel Erfolg!"
    ],
    "tabella": [
     [
      "Dauer der schriftlichen Prüfung (Minuten)",
      "190",
      [
       "hundertneunzig",
       "einhundertneunzig",
       "190 Minuten"
      ]
     ],
     [
      "Pause nach dem Leseteil (Minuten)",
      "15",
      [
       "fünfzehn",
       "15 Minuten"
      ]
     ],
     [
      "Zeit für die Übertragung der Lösungen (Minuten)",
      "5",
      [
       "fünf",
       "5 Minuten",
       "fünf Minuten"
      ]
     ],
     [
      "Die Ergebnisse gibt es nach … Wochen",
      "3",
      [
       "drei",
       "3 Wochen",
       "drei Wochen"
      ]
     ],
     [
      "Zimmer, in dem man die Ergebnisse erfährt",
      "204",
      [
       "Zimmer 204"
      ]
     ]
    ],
    "info": [
     [
      "Ein Wörterbuch ist erlaubt.",
      false
     ],
     [
      "Man soll mit Kugelschreiber schreiben.",
      true
     ],
     [
      "Für jeden Fehler bekommt man ein neues Blatt.",
      false
     ],
     [
      "Wer hinausgeht, gibt vorher seinen Ausweis ab.",
      true
     ],
     [
      "Nach der Prüfung gibt es einen Kaffee.",
      true
     ],
     [
      "Die Pause ist nach dem Hören.",
      false
     ]
    ],
    "gloss": {
     "Hefte": "(das Heft) cuadernillos",
     "Benutzung": "(die Benutzung) uso",
     "Kugelschreiber": "(der Kugelschreiber) birome",
     "Strich": "(der Strich) raya, tachón",
     "Übertragung": "(die Übertragung) acá, pasar las respuestas a la hoja final",
     "Abgabe": "(die Abgabe) entrega"
    },
    "citas": {
     "tabella": [
      "Die schriftliche Prüfung dauert ohne Pausen 190 Minuten.",
      "Nach dem Leseteil gibt es eine Pause von 15 Minuten.",
      "Beim Hören haben Sie am Ende fünf Minuten Zeit für die Übertragung Ihrer Lösungen.",
      "Die Ergebnisse erfahren Sie drei Wochen nach der Prüfung im Büro, Zimmer 204.",
      "Die Ergebnisse erfahren Sie drei Wochen nach der Prüfung im Büro, Zimmer 204."
     ],
     "info": [
      "Während der Prüfung ist die Benutzung von Handys und Wörterbüchern verboten.",
      "Schreiben Sie bitte mit Kugelschreiber, nicht mit Bleistift.",
      "Sie brauchen kein neues Blatt",
      "Beim Verlassen des Raums geben Sie bitte Ihren Ausweis ab.",
      "Und nach der Abgabe der Hefte wartet im Flur ein Kaffee auf Sie.",
      "Nach dem Leseteil gibt es eine Pause von 15 Minuten."
     ]
    }
   }
  },
  {
   "week": 40,
   "level": "C1",
   "lettura": {
    "title": "Wenn das Paket nie ankommt",
    "emoji": "📦",
    "genre": "Ratgeber",
    "grammar": "alternativas a la pasiva: lässt sich beweisen, ist zu melden, -bar",
    "text": "Der Status hat sich seit neun Tagen nicht verändert: «Ihre Sendung befindet sich in der Zustellung.» Das Paket ist unauffindbar, der Fahrer nicht erreichbar, und der Händler schreibt, er habe seine Pflicht getan. Was jetzt? Vieles, was im Netz geraten wird, ist unbrauchbar. Dabei lässt sich die Lage meistens in wenigen Schritten klären.\n\nZunächst die wichtigste Frage: Wer trägt das Risiko? Wer als Privatperson bei einem Händler bestellt, hat in Deutschland gute Karten. Geht die Ware auf dem Weg verloren, ist das das Problem des Verkäufers und nicht des Käufers. Der Satz «Bitte wenden Sie sich an den Paketdienst» lässt sich also höflich zurückweisen. Ihr Vertragspartner ist der Händler. Anders liegt der Fall, wenn Sie von Privat an Privat kaufen: Dann reist die Ware in der Regel auf Ihr eigenes Risiko, und ein versicherter Versand ist dringend zu empfehlen.\n\nDer zweite Schritt ist unspektakulär, aber entscheidend: Schreiben Sie. Ein Telefonat lässt sich später kaum beweisen, eine Mail schon. Nennen Sie die Bestellnummer, das Datum und den Stand der Sendung. Vor allem aber setzen Sie eine Frist, und zwar mit einem Datum. «So bald wie möglich» ist keine Frist, sondern ein Wunsch. Zwei Wochen gelten im Allgemeinen als angemessen. Lässt der Händler die Frist verstreichen, können Sie vom Vertrag zurücktreten und Ihr Geld verlangen.\n\nDrittens: Lassen Sie sich nicht mit einem Gutschein abspeisen. Ein Gutschein ist ein Angebot, keine Lösung. Ob Sie ihn annehmen, ist allein Ihre Sache. Manche Kundendienste formulieren das so geschickt, dass der Unterschied fast unsichtbar wird. Lesen Sie solche Mails am besten zweimal.\n\nUnd wenn das Paket angeblich zugestellt wurde? Dann ist zu fragen: an wen? Der Händler muss beweisen, dass die Ware bei Ihnen angekommen ist. Eine unleserliche Unterschrift auf einem Bildschirm reicht dafür oft nicht aus. Hat der Bote das Paket ohne Ihre Erlaubnis einfach vor die Tür gestellt, und es verschwindet, so haften in der Regel nicht Sie. Eine Ausnahme gibt es allerdings: Wer dem Paketdienst selbst einen Ort genannt hat, etwa die Garage oder den Nachbarn, der übernimmt damit auch das Risiko.\n\nHäufig wird übrigens das Widerrufsrecht mit der Gewährleistung verwechselt. Das eine erlaubt Ihnen, die meisten online gekauften Waren innerhalb von vierzehn Tagen ohne Begründung zurückzugeben. Das andere schützt Sie zwei Jahre lang, falls die Ware schon beim Kauf einen Mangel hatte. Beides ist kostenlos, und auf beides lässt sich im Kleingedruckten nicht verzichten, auch wenn mancher Shop es versucht.\n\nBleibt der Händler stumm, so ist noch nicht alles verloren. Die Verbraucherzentralen beraten gegen eine kleine Gebühr, und wer mit Kreditkarte oder über einen Bezahldienst gezahlt hat, kann sich das Geld unter Umständen dort zurückholen. Eine Klage ist möglich, aber bei dreißig Euro kaum sinnvoll.\n\nZum Schluss ein Rat, der sich leicht befolgen lässt: Fragen Sie zuerst im Haus. Ein erstaunlich großer Teil der verlorenen Pakete liegt drei Stockwerke tiefer bei jemandem, der seit neun Tagen darauf wartet, dass es klingelt.",
    "gloss": {
     "sendung": "envío",
     "zustellung": "reparto",
     "unauffindbar": "imposible de encontrar",
     "händler": "vendedor (comercio)",
     "pflicht": "obligación",
     "unbrauchbar": "inservible",
     "klären": "aclarar",
     "zurückweisen": "rechazar",
     "vertragspartner": "la otra parte del contrato",
     "versand": "envío",
     "unspektakulär": "poco vistoso",
     "entscheidend": "decisivo",
     "frist": "plazo",
     "angemessen": "razonable",
     "verstreichen": "vencer, pasar",
     "zurücktreten": "(vom Vertrag zurücktreten) rescindir el contrato",
     "gutschein": "vale",
     "abspeisen": "(sich abspeisen lassen) conformarse con migajas",
     "unleserliche": "ilegible",
     "bote": "cartero, repartidor",
     "haften": "responder (legalmente)",
     "widerrufsrecht": "derecho de arrepentimiento",
     "gewährleistung": "garantía legal",
     "mangel": "defecto",
     "verbraucherzentralen": "oficinas de defensa del consumidor",
     "gebühr": "arancel",
     "umständen": "(unter Umständen) según el caso",
     "klage": "demanda",
     "befolgen": "seguir (un consejo)",
     "stockwerke": "pisos"
    },
    "questions": [
     [
      "Wer ist verantwortlich, wenn ein bestelltes Paket unterwegs verschwindet?",
      [
       "Die Nachbarn im selben Haus",
       "Der Paketdienst, der es verloren hat",
       "Der Käufer, der bestellt hat",
       "Der Händler, bei dem man gekauft hat"
      ],
      "Der Händler, bei dem man gekauft hat"
     ],
     [
      "Warum soll man lieber schreiben als anrufen?",
      [
       "Man hat dann einen Beweis",
       "Es kostet weniger Geld",
       "Man bekommt schneller Antwort",
       "Der Händler ist dann höflicher"
      ],
      "Man hat dann einen Beweis"
     ],
     [
      "Was sagt der Text über Gutscheine?",
      [
       "Sie sind verboten",
       "Sie sind besser als Geld",
       "Man darf sie ablehnen",
       "Man muss sie sofort einlösen"
      ],
      "Man darf sie ablehnen"
     ],
     [
      "In welchem Fall trägt der Käufer selbst das Risiko?",
      [
       "Wenn er mit Karte bezahlt hat",
       "Wenn die Unterschrift fehlt",
       "Wenn er einen Abstellort genannt hat",
       "Wenn er dem Händler eine Frist gesetzt hat"
      ],
      "Wenn er einen Abstellort genannt hat"
     ],
     [
      "Welchen Unterschied macht der Text zwischen Widerruf und Gewährleistung?",
      [
       "Das eine braucht keinen Grund, das andere einen Mangel",
       "Das eine gilt online, das andere nie",
       "Das eine ist immer gratis, für das andere zahlt man Gebühren",
       "Das eine dauert länger als zwei Jahre"
      ],
      "Das eine braucht keinen Grund, das andere einen Mangel"
     ]
    ],
    "vf": [
     [
      "«So bald wie möglich» ist laut Text eine gültige Frist.",
      "falsch",
      "«So bald wie möglich» ist keine Frist, sondern ein Wunsch."
     ],
     [
      "Die meisten Pakete gehen in der Weihnachtszeit verloren.",
      "steht nicht im Text"
     ],
     [
      "Beim Kauf von privat ist man genauso geschützt wie beim Händler.",
      "falsch",
      "Dann reist die Ware in der Regel auf Ihr eigenes Risiko"
     ],
     [
      "Der Händler muss beweisen, dass die Ware angekommen ist.",
      "richtig"
     ],
     [
      "Bei kleinen Summen lohnt sich eine Klage selten.",
      "richtig"
     ]
    ],
    "hunt": {
     "label": "Tocá los adjetivos con -bar o -lich y «lässt» (lo que se puede o no se puede)",
     "targets": [
      "unauffindbar",
      "erreichbar",
      "unbrauchbar",
      "lässt",
      "unsichtbar",
      "unleserliche",
      "möglich"
     ]
    }
   },
   "ascolto": {
    "title": "Vierzehn Pakete und ein Nachbar",
    "genre": "Gespräch im Treppenhaus",
    "es": "Una vecina nueva baja a buscar su paquete a lo de un jubilado que recibe los envíos de todo el edificio. Buscan el de ella y, de paso, una solución.",
    "speakers": [
     "Karla, neu im Haus",
     "Herr Dombrowski, Rentner"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Guten Abend, Herr Dombrowski. Karla Weiss, dritter Stock. Ich glaube, Sie haben ein Paket für mich."
     ],
     [
      "B",
      "Na endlich holt mal einer was ab! Kommen Sie rein, aber vorsichtig. Die Tür lässt sich nur noch halb öffnen."
     ],
     [
      "A",
      "Um Gottes willen. Sind das alles Pakete?"
     ],
     [
      "B",
      "Vierzehn Stück. Seit Montag. Ich bin halt der Einzige, der tagsüber zu Hause ist, und das wissen die Fahrer inzwischen. Die klingeln gar nicht mehr woanders."
     ],
     [
      "A",
      "Und das lassen Sie sich gefallen?"
     ],
     [
      "B",
      "Na ja, was soll ich machen? Am Anfang war es ja ganz nett, man kommt ins Gespräch. Aber die vom Dachgeschoss bestellen dauernd Schuhe, probieren sie an und schicken sie zurück. Und wer trägt die wieder runter? Raten Sie mal."
     ],
     [
      "A",
      "Doch nicht etwa Sie?"
     ],
     [
      "B",
      "Doch. Zweimal die Woche. Mein Knie ist seitdem nicht mehr belastbar, sagt der Arzt."
     ],
     [
      "A",
      "Das geht wirklich nicht. Haben Sie mal mit denen geredet?"
     ],
     [
      "B",
      "Geredet nicht. Ich habe einen Zettel an die Tür gehängt: «Pakete sind bis zwanzig Uhr abzuholen.» Am nächsten Tag stand darunter: «Geht es auch um halb elf?» Mit einem Smiley."
     ],
     [
      "A",
      "Ach, du meine Güte."
     ],
     [
      "B",
      "Und um halb elf stand dann wirklich jemand da. Im Schlafanzug. Wegen einer Pfanne."
     ],
     [
      "A",
      "Und welches Paket ist jetzt meins?"
     ],
     [
      "B",
      "Tja, das ist so eine Sache. Der Name ist unleserlich, der Karton hat im Regen gestanden. Man sieht nur noch ein W und ein E, und dann kommt ein Fleck. Das könnte Weiss sein, aber auch Weber aus dem Erdgeschoss."
     ],
     [
      "A",
      "Das lässt sich doch leicht klären. Ich habe eine Kaffeemühle bestellt. Schütteln Sie mal."
     ],
     [
      "B",
      "Ich schüttle doch keine fremden Pakete!"
     ],
     [
      "A",
      "Dann schüttle ich. Hm. Also, das klingt eher nach Büchern."
     ],
     [
      "B",
      "Dann ist es für Weber, der liest. Moment, hier unten liegt noch eins. Ganz schön schwer."
     ],
     [
      "A",
      "Das ist es! Da, sehen Sie, der Absender. Vielen Dank, ehrlich. Und wissen Sie was? So kann das nicht weitergehen. Wir haben doch unten diesen Raum, in dem früher die Kinderwagen standen. Der ist abschließbar, und er steht leer."
     ],
     [
      "B",
      "Der gehört der Hausverwaltung."
     ],
     [
      "A",
      "Dann ist eben die Hausverwaltung zu fragen. Ein Regal rein, ein Schloss mit Zahlencode, fertig."
     ],
     [
      "B",
      "Das ist machbar, da haben Sie recht. Wobei…"
     ],
     [
      "A",
      "Wobei was?"
     ],
     [
      "B",
      "Na ja. Dann klingelt ja keiner mehr bei mir."
     ],
     [
      "A",
      "Ach so. Herr Dombrowski, ich habe jetzt eine Kaffeemühle und niemanden, der sie mit mir ausprobiert. Samstag um vier?"
     ],
     [
      "B",
      "Samstag ist machbar. Aber den Kuchen bringe ich mit. Und wenn Sie hochgehen, nehmen Sie doch bitte die Schuhe mit. Die sind für das Dachgeschoss."
     ]
    ],
    "gloss": {
     "gefallen": "(sich etwas gefallen lassen) aguantarse algo, dejar que le hagan algo",
     "halt": "(partícula) y bueno, es así: presenta algo como que no tiene vuelta",
     "Dachgeschoss": "último piso, bajo el techo",
     "belastbar": "que aguanta peso o esfuerzo",
     "Zettel": "papelito, nota",
     "unleserlich": "ilegible",
     "Fleck": "mancha",
     "Erdgeschoss": "planta baja",
     "Kaffeemühle": "molinillo de café",
     "schütteln": "sacudir",
     "Absender": "remitente",
     "abschließbar": "que se puede cerrar con llave",
     "Hausverwaltung": "administración del edificio",
     "machbar": "factible, que se puede hacer",
     "wobei": "(solo, al final de la frase) aunque…, ahora que lo pienso"
    },
    "questions": [
     [
      "Warum landen so viele Pakete bei Herrn Dombrowski?",
      [
       "Weil er selbst viel im Internet bestellt",
       "Weil er am Tag als Einziger da ist",
       "Weil er gleich neben der Haustür wohnt",
       "Weil die Hausverwaltung ihn dafür bezahlt"
      ],
      "Weil er am Tag als Einziger da ist"
     ],
     [
      "Was ist mit seinem Zettel an der Tür passiert?",
      [
       "Die Hausverwaltung hat ihn abnehmen lassen",
       "Der Regen hat ihn unleserlich gemacht",
       "Jemand hat eine Frage daruntergeschrieben",
       "Alle haben sich an die Uhrzeit gehalten"
      ],
      "Jemand hat eine Frage daruntergeschrieben"
     ],
     [
      "Warum ist nicht klar, welches Paket Karla gehört?",
      [
       "Der Name ist nicht mehr zu lesen",
       "Alle Kartons sehen genau gleich aus",
       "Karla weiß nicht mehr, was sie bestellt hat",
       "Herr Dombrowski findet seine Brille nicht"
      ],
      "Der Name ist nicht mehr zu lesen"
     ],
     [
      "Was schlägt Karla vor?",
      [
       "Die Pakete selbst nach oben zu tragen",
       "Den Fahrern die Tür nicht mehr aufzumachen",
       "Im ganzen Haus weniger zu bestellen",
       "Einen leeren Raum im Haus zu benutzen"
      ],
      "Einen leeren Raum im Haus zu benutzen"
     ],
     [
      "Was gefällt Herrn Dombrowski an der Idee nicht?",
      [
       "Dass er das Regal bezahlen soll",
       "Dass dann niemand mehr bei ihm klingelt",
       "Dass man sich einen Zahlencode merken muss",
       "Dass der Raum viel zu klein ist"
      ],
      "Dass dann niemand mehr bei ihm klingelt"
     ]
    ],
    "vf": [
     [
      "Karla hat eine Kaffeemühle bestellt.",
      "richtig",
      "Ich habe eine Kaffeemühle bestellt."
     ],
     [
      "Herr Dombrowski schüttelt das Paket, um zu hören, was drin ist.",
      "falsch",
      "Ich schüttle doch keine fremden Pakete!"
     ],
     [
      "Herr Dombrowski trägt manchmal Schuhe wieder nach unten.",
      "richtig",
      "Aber die vom Dachgeschoss bestellen dauernd Schuhe, probieren sie an und schicken sie zurück. Und wer trägt die wieder runter? Raten Sie mal."
     ],
     [
      "Herr Weber wohnt seit vielen Jahren im Haus.",
      "steht nicht im Text"
     ],
     [
      "Den Raum unten im Haus benutzt zurzeit niemand.",
      "richtig",
      "Der ist abschließbar, und er steht leer."
     ]
    ],
    "citas": {
     "questions": [
      "Ich bin halt der Einzige, der tagsüber zu Hause ist, und das wissen die Fahrer inzwischen.",
      "Am nächsten Tag stand darunter: «Geht es auch um halb elf?»",
      "Man sieht nur noch ein W und ein E, und dann kommt ein Fleck.",
      "Wir haben doch unten diesen Raum, in dem früher die Kinderwagen standen. Der ist abschließbar, und er steht leer.",
      "Dann klingelt ja keiner mehr bei mir."
     ],
     "vf": [
      "Ich habe eine Kaffeemühle bestellt.",
      "Ich schüttle doch keine fremden Pakete!",
      "Aber die vom Dachgeschoss bestellen dauernd Schuhe, probieren sie an und schicken sie zurück. Und wer trägt die wieder runter? Raten Sie mal.",
      "",
      "Der ist abschließbar, und er steht leer."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "contar el caso",
      [
       "bestell",
       "paket"
      ]
     ],
     [
      "quién responde",
      [
       "risiko",
       "vertragspartner",
       "verkäufer"
      ]
     ],
     [
      "rechazar el vale",
      [
       "gutschein"
      ]
     ],
     [
      "plazo y consecuencia",
      [
       "bis zum",
       "vom vertrag"
      ]
     ]
    ],
    "genre": "formeller_brief",
    "title": "Mein Paket ist verschwunden",
    "fonte": "lettura",
    "min": 162,
    "max": 222,
    "t": "Du hast vor drei Wochen in einem Online-Shop etwas bestellt, und das Paket ist nie angekommen. Der Händler hat dich an den Paketdienst verwiesen und dir einen Gutschein angeboten. Schreib eine formelle Mail: Schildere den Fall, weise beides mit Argumenten aus dem Text zurück, setz eine Frist und kündige an, was du sonst tun wirst.",
    "es": "Mail formal al negocio: el caso, por qué no te corresponde hablar con el correo ni aceptar un vale (con los argumentos del texto), un plazo con fecha y qué vas a hacer si no contestan. Usá *lässt sich* o *ist zu*.",
    "model": "Betreff: Bestellung 48-1207, Ware nicht erhalten\n\nSehr geehrte Damen und Herren,\n\nam 2. März habe ich bei Ihnen eine Schreibtischlampe zum Preis von 64 Euro bestellt und sofort bezahlt. Laut Sendungsnummer befindet sich das Paket seit dem 5. März «in der Zustellung». Bis heute ist es nicht angekommen.\n\nIn Ihrer Antwort vom 14. März verweisen Sie mich an den Paketdienst. Das ist nicht korrekt. Mein Vertragspartner sind Sie, und wenn die Ware auf dem Weg verloren geht, trägt der Verkäufer das Risiko. Ob das Paket gestohlen oder nur falsch abgegeben wurde, ist deshalb von Ihnen zu klären, nicht von mir.\n\nAußerdem bieten Sie mir einen Gutschein über 20 Euro an. Dieses Angebot nehme ich nicht an. Ich habe eine Lampe gekauft und keinen Gutschein.\n\nIch bitte Sie daher, mir die Ware bis zum 6. April zu liefern. Sollte sich das nicht machen lassen, trete ich nach Ablauf dieser Frist vom Vertrag zurück und erwarte, dass Sie mir den vollen Kaufpreis erstatten. Falls Sie auch darauf nicht reagieren, werde ich mich an die Verbraucherzentrale wenden und das Geld über meine Kreditkarte zurückfordern.\n\nIch hoffe jedoch, dass sich die Sache schneller klären lässt.\n\nMit freundlichen Grüßen\nCarolina Ferro"
   },
   "breve": {
    "title": "Ihre Sendung liegt bereit",
    "genre": "automatische Ansage",
    "es": "El mensaje grabado de un local de envíos: hasta cuándo te guardan el paquete, qué tenés que llevar y en qué horario.",
    "speaker": "Automatische Stimme",
    "voice": 1,
    "text": [
     "Guten Tag. Hier ist der automatische Dienst Ihres Paketshops in der Lindenstraße. Wir konnten Sie heute leider nicht antreffen. Ihre Sendung mit der Endnummer vierhundertzweiundsiebzig liegt ab morgen Mittag zur Abholung bereit.",
     "Sie ist innerhalb von sieben Werktagen abzuholen. Danach geht sie automatisch an den Absender zurück. Die Frist lässt sich einmal verlängern, und zwar um drei Tage. Drücken Sie dazu die Fünf.",
     "Bitte bringen Sie einen gültigen Ausweis mit. Soll jemand anders das Paket abholen, so ist eine schriftliche Vollmacht nötig. Ein Foto auf dem Handy reicht nicht aus.",
     "Der Shop ist montags bis freitags von neun bis achtzehn Uhr dreißig geöffnet, samstags nur bis dreizehn Uhr. Am Samstagvormittag ist mit längeren Wartezeiten zu rechnen. Vielen Dank und auf Wiederhören."
    ],
    "tabella": [
     [
      "Letzte drei Ziffern der Sendung",
      "472",
      [
       "vierhundertzweiundsiebzig"
      ]
     ],
     [
      "Frist für die Abholung (Werktage)",
      "7",
      [
       "sieben",
       "sieben Werktage",
       "7 Werktage"
      ]
     ],
     [
      "Taste zum Verlängern",
      "5",
      [
       "fünf",
       "die Fünf"
      ]
     ],
     [
      "Der Shop schließt freitags um",
      "18:30",
      [
       "18.30",
       "18 Uhr 30",
       "achtzehn Uhr dreißig",
       "halb sieben",
       "6:30"
      ]
     ]
    ],
    "info": [
     [
      "Die Frist kann man nur einmal verlängern.",
      true
     ],
     [
      "Ein Foto der Vollmacht auf dem Handy genügt.",
      false
     ],
     [
      "Samstags schließt der Shop früher als freitags.",
      true
     ],
     [
      "Das Paket kann man noch heute abholen.",
      false
     ],
     [
      "Nach der Frist geht das Paket an den Absender zurück.",
      true
     ],
     [
      "Wer das Paket abholt, muss drei Euro bezahlen.",
      false
     ]
    ],
    "gloss": {
     "antreffen": "encontrar (en casa)",
     "Werktagen": "(Werktage) días hábiles",
     "Frist": "plazo",
     "gültigen": "vigente, válido",
     "Vollmacht": "autorización, poder",
     "zu rechnen": "(es ist mit … zu rechnen) hay que contar con"
    },
    "citas": {
     "tabella": [
      "Ihre Sendung mit der Endnummer vierhundertzweiundsiebzig liegt ab morgen Mittag zur Abholung bereit.",
      "Sie ist innerhalb von sieben Werktagen abzuholen.",
      "Drücken Sie dazu die Fünf.",
      "Der Shop ist montags bis freitags von neun bis achtzehn Uhr dreißig geöffnet, samstags nur bis dreizehn Uhr."
     ],
     "info": [
      "Die Frist lässt sich einmal verlängern, und zwar um drei Tage.",
      "Ein Foto auf dem Handy reicht nicht aus.",
      "Der Shop ist montags bis freitags von neun bis achtzehn Uhr dreißig geöffnet, samstags nur bis dreizehn Uhr.",
      "Ihre Sendung mit der Endnummer vierhundertzweiundsiebzig liegt ab morgen Mittag zur Abholung bereit.",
      "Danach geht sie automatisch an den Absender zurück.",
      ""
     ]
    }
   }
  },
  {
   "week": 41,
   "level": "C1",
   "fuente": "w-41",
   "ascolto": {
    "title": "Ein Karton voller Teelöffel",
    "genre": "Gespräch in der Familie",
    "es": "Una nieta ayuda al abuelo a ordenar el garaje, en el este de Alemania. Una caja con cucharitas lo hace contar algo que la familia no sabía.",
    "speakers": [
     "Jule, Enkelin",
     "Opa Horst"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Opa, was ist das denn hier? Ein Karton voller Teelöffel?"
     ],
     [
      "B",
      "Zeig mal. Ach, die habe ich ja ewig nicht gesehen. Die sind aus dem Betrieb, aus der Kantine."
     ],
     [
      "A",
      "Hast du die geklaut?"
     ],
     [
      "B",
      "Gerettet. An dem Tag, an dem sie die Kantine ausgeräumt haben, lag alles im Container vor der Fabrik. Teller, Töpfe, Löffel. Da habe ich halt zugegriffen."
     ],
     [
      "A",
      "Wann war das?"
     ],
     [
      "B",
      "Im Frühjahr zweiundneunzig. Da waren wir noch vierzig Leute. Drei Jahre vorher waren wir achthundert."
     ],
     [
      "A",
      "Achthundert? In einer Möbelfabrik?"
     ],
     [
      "B",
      "Wir haben Schränke für das ganze Land gebaut. Und dann kam das neue Geld, und auf einmal wollte jeder einen Schrank aus dem Westen. Ich übrigens auch, das gebe ich zu."
     ],
     [
      "A",
      "Moment. Du hast Schränke gebaut und dir einen Schrank aus dem Westen gekauft?"
     ],
     [
      "B",
      "Na ja, deine Oma wollte den. Aber getragen habe ich ihn, und stolz war ich auch. Tja. Und ein Jahr später hat man uns erklärt, infolge der geringen Nachfrage sei der Betrieb leider nicht zu retten. Das weiß ich noch wörtlich."
     ],
     [
      "A",
      "Wer hat euch das erklärt?"
     ],
     [
      "B",
      "So ein junger Mann aus Hannover. Der war gar nicht unfreundlich. Der hatte bloß keine Ahnung, vor wem er da steht. Dreißig Jahre Arbeit, und er schaut auf die Uhr."
     ],
     [
      "A",
      "In der Schule haben wir gelernt, dass viele Fabriken aufgrund der alten Maschinen keine Chance hatten."
     ],
     [
      "B",
      "Das stimmt ja auch. Unsere Säge war älter als ich. Das ist doch das Verrückte: Es stimmt, und es tut trotzdem weh."
     ],
     [
      "A",
      "Und was hast du danach gemacht?"
     ],
     [
      "B",
      "Alles Mögliche. Zuerst einen Computerkurs. Dann noch einen Computerkurs. Und dann habe ich vier Jahre lang Pizza ausgefahren, mit fünfzig. Der Chef hätte mein Sohn sein können."
     ],
     [
      "A",
      "War er denn wenigstens nett?"
     ],
     [
      "B",
      "Der schon. Der hat immer gefragt, wie man ein richtiges Regal baut. Der hat mir zugehört."
     ],
     [
      "A",
      "Das hat mir Mama nie erzählt."
     ],
     [
      "B",
      "Deine Mutter weiß das auch nicht. Ich habe immer gesagt, ich fahre Taxi. Irgendwie klang das besser."
     ],
     [
      "A",
      "Opa! Warum hast du denn nichts gesagt?"
     ],
     [
      "B",
      "Hat ja keiner gefragt. Alle haben gesagt: Sei froh, du kannst jetzt nach Italien fahren. Bin ich ja auch. Italien war wunderschön. Aber man kann in Rimini am Strand sitzen und trotzdem an eine Säge denken."
     ],
     [
      "A",
      "Weißt du was? Im Stadtmuseum suchen sie gerade Leute, die von dieser Zeit erzählen. Und Gegenstände suchen die auch."
     ],
     [
      "B",
      "Was wollen die denn mit einem Teelöffel?"
     ],
     [
      "A",
      "Na, genau das, was du mir gerade erzählt hast. Der Löffel allein ist doch langweilig."
     ],
     [
      "B",
      "Hm. Einen würde ich hergeben. Aber die anderen bleiben hier. Mit denen rühre ich schließlich jeden Morgen meinen Kaffee um."
     ],
     [
      "A",
      "Du hast doch gesagt, du hättest sie ewig nicht gesehen!"
     ],
     [
      "B",
      "Die hier nicht. Die guten liegen in der Küche."
     ]
    ],
    "gloss": {
     "Betrieb": "empresa, fábrica",
     "Kantine": "comedor de la fábrica",
     "geklaut": "afanado, robado (coloquial)",
     "ausgeräumt": "vaciado",
     "zugegriffen": "(zugreifen) agarrar, aprovechar",
     "zweiundneunzig": "1992",
     "geringen": "escasa",
     "Nachfrage": "demanda",
     "retten": "salvar",
     "Ahnung": "(keine Ahnung haben) no tener ni idea",
     "Säge": "sierra",
     "ausgefahren": "(Pizza ausfahren) repartir pizza",
     "Gegenstände": "objetos",
     "hergeben": "dar, desprenderse de",
     "rühre": "(umrühren) revolver"
    },
    "questions": [
     [
      "Woher hat Opa Horst die Teelöffel?",
      [
       "Aus einem Hotel am Strand von Rimini",
       "Aus dem Container vor der Fabrik",
       "Aus dem Lager des Stadtmuseums",
       "Aus der Küche seiner Tochter"
      ],
      "Aus dem Container vor der Fabrik"
     ],
     [
      "Was gibt er über den Schrank zu?",
      [
       "Er hat ihn heimlich aus der Fabrik mitgenommen",
       "Er hat ihn seiner Frau nie bezahlt",
       "Er hat selbst einen aus dem Westen gekauft",
       "Er hat ihn beim Tragen kaputt gemacht"
      ],
      "Er hat selbst einen aus dem Westen gekauft"
     ],
     [
      "Was sagt er zu dem Argument mit den alten Maschinen?",
      [
       "Es ist richtig, aber es tröstet ihn nicht",
       "Es stimmt nur für andere Fabriken, nicht für seine",
       "Es ist eine Lüge aus dem Schulbuch",
       "Er hört es heute zum ersten Mal"
      ],
      "Es ist richtig, aber es tröstet ihn nicht"
     ],
     [
      "Was hat er seiner Tochter nie erzählt?",
      [
       "Dass seine Fabrik geschlossen wurde",
       "Dass er in Italien am Strand war",
       "Dass er Taxi gefahren ist",
       "Dass er Pizza ausgefahren hat"
      ],
      "Dass er Pizza ausgefahren hat"
     ],
     [
      "Warum passt ein Teelöffel laut Jule ins Museum?",
      [
       "Weil er sehr alt und wertvoll ist",
       "Weil zu ihm eine Geschichte gehört",
       "Weil das Museum eine alte Küche einrichtet",
       "Weil es sonst keine mehr davon gibt"
      ],
      "Weil zu ihm eine Geschichte gehört"
     ]
    ],
    "vf": [
     [
      "Im Frühjahr 1992 arbeiteten in der Fabrik nur noch vierzig Leute.",
      "richtig",
      "Da waren wir noch vierzig Leute."
     ],
     [
      "Der junge Mann aus Hannover war unfreundlich.",
      "falsch",
      "Der war gar nicht unfreundlich."
     ],
     [
      "Jule arbeitet selbst im Stadtmuseum.",
      "steht nicht im Text"
     ],
     [
      "Opa Horst will dem Museum alle Löffel geben.",
      "falsch",
      "Einen würde ich hergeben. Aber die anderen bleiben hier."
     ],
     [
      "Die Reise nach Italien hat ihm gefallen.",
      "richtig",
      "Italien war wunderschön."
     ]
    ],
    "citas": {
     "questions": [
      "An dem Tag, an dem sie die Kantine ausgeräumt haben, lag alles im Container vor der Fabrik.",
      "Und dann kam das neue Geld, und auf einmal wollte jeder einen Schrank aus dem Westen. Ich übrigens auch, das gebe ich zu.",
      "Das ist doch das Verrückte: Es stimmt, und es tut trotzdem weh.",
      "Und dann habe ich vier Jahre lang Pizza ausgefahren, mit fünfzig.",
      "Na, genau das, was du mir gerade erzählt hast. Der Löffel allein ist doch langweilig."
     ],
     "vf": [
      "Da waren wir noch vierzig Leute.",
      "Der war gar nicht unfreundlich.",
      "",
      "Einen würde ich hergeben. Aber die anderen bleiben hier.",
      "Italien war wunderschön."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "qué dice Mau",
      [
       "mau"
      ]
     ],
     [
      "la imagen del hueso",
      [
       "knochen",
       "bruch"
      ]
     ],
     [
      "si te convence",
      [
       "überzeugt",
       "überzeugend",
       "stimme"
      ]
     ],
     [
      "comparar con tu país",
      [
       "argentinien",
       "in meinem land",
       "bei uns"
      ]
     ]
    ],
    "genre": "forumsbeitrag",
    "title": "Ein Land, zwei Erinnerungen",
    "fonte": "lettura",
    "min": 165,
    "max": 225,
    "t": "In einem Forum wird gefragt: «Wie lange dauert es, bis ein geteiltes Land wieder eins ist?» Schreib einen Beitrag: Gib wieder, was Steffen Mau über den Osten sagt, erklär sein Bild vom Knochen, sag, ob es dich überzeugt, und vergleich mit einer Krise oder einem Bruch in deinem Land.",
    "es": "Aporte a un foro: qué dice Mau del Este, qué significa la imagen del hueso, si te convence, y una comparación con una crisis de tu país. Usá *aufgrund, infolge, angesichts, zufolge*.",
    "model": "Hallo in die Runde,\n\nich habe gerade einen Text über den Soziologen Steffen Mau gelesen und möchte etwas zur Diskussion beitragen. Mau zufolge ist die ostdeutsche Gesellschaft voller Brüche. Er vergleicht sie mit einem Knochen, der zwar geheilt, aber schief zusammengewachsen ist. Von außen sieht man nichts, doch der Mensch bewegt sich anders.\n\nMich überzeugt dieses Bild. Infolge der Privatisierung haben damals sehr viele Leute ihre Arbeit verloren, und mit der Arbeit auch ihren Platz im Leben. Das lässt sich nicht mit einer Tabelle reparieren, in der steht, dass die Renten gestiegen sind. Beides ist wahr: Den meisten geht es besser, und trotzdem fehlt etwas.\n\nIch komme aus Argentinien, und bei uns gibt es einen ähnlichen Bruch. Aufgrund der Krise von 2001 verloren viele Familien ihr Erspartes über Nacht. Seitdem ist über zwanzig Jahre vergangen, aber meine Mutter vertraut noch immer keiner Bank. Statistisch ist diese Krise längst vorbei. In unserer Küche ist sie es nicht.\n\nWie lange dauert es also? Vermutlich so lange, bis die einen erzählen dürfen, ohne dass die anderen sofort mit Zahlen antworten.\n\nViele Grüße\nMarcela"
   },
   "breve": {
    "title": "Erzählcafé im Stadtmuseum",
    "genre": "Ankündigung im Radio",
    "es": "Un museo invita por radio a contar cómo fue el último día de trabajo, y pide objetos de las viejas fábricas.",
    "speaker": "Sprecher",
    "voice": 0,
    "text": [
     "Was haben Sie am Tag nach dem Mauerfall gemacht? Waren Sie bei der Arbeit, im Stau oder einfach im Bett? Das Stadtmuseum sucht Menschen, die erzählen, und Menschen, die zuhören.",
     "Am neunten November öffnet um fünfzehn Uhr das erste Erzählcafé. Das Thema lautet: Mein letzter Arbeitstag. Angesichts des großen Interesses ist eine Anmeldung nötig, denn der Saal hat nur fünfundvierzig Plätze.",
     "Außerdem sammelt das Museum Gegenstände aus den Betrieben der Region: Werkzeug, Ausweise, Geschirr. Bitte schicken Sie nichts mit der Post. Bringen Sie Ihr Stück persönlich vorbei, und zwar immer mittwochs. Was Sie uns leihen, bekommen Sie innerhalb eines Jahres zurück.",
     "Der Eintritt ist frei, Kaffee und Kuchen kosten zusammen vier Euro fünfzig. Anmelden können Sie sich telefonisch oder direkt an der Museumskasse."
    ],
    "tabella": [
     [
      "Datum des ersten Erzählcafés",
      "9. November",
      [
       "neunter November",
       "neunten November",
       "9.11."
      ]
     ],
     [
      "Plätze im Saal",
      "45",
      [
       "fünfundvierzig"
      ]
     ],
     [
      "Wochentag für die Gegenstände",
      "Mittwoch",
      [
       "mittwochs"
      ]
     ],
     [
      "Preis für Kaffee und Kuchen (Euro)",
      "4,50",
      [
       "vier Euro fünfzig",
       "4 Euro 50",
       "4,5"
      ]
     ]
    ],
    "info": [
     [
      "Wer kommen möchte, muss sich anmelden.",
      true
     ],
     [
      "Der Eintritt kostet vier Euro.",
      false
     ],
     [
      "Man kann auch kommen, um nur zuzuhören.",
      true
     ],
     [
      "Gegenstände kann man mit der Post schicken.",
      false
     ],
     [
      "Das Museum gibt geliehene Gegenstände zurück.",
      true
     ],
     [
      "Das Erzählcafé findet jede Woche statt.",
      false
     ]
    ],
    "gloss": {
     "Mauerfall": "caída del Muro",
     "Stau": "embotellamiento",
     "lautet": "es, dice (así se anuncia un título o un tema)",
     "Werkzeug": "herramientas",
     "Geschirr": "vajilla",
     "leihen": "prestar"
    },
    "citas": {
     "tabella": [
      "Am neunten November öffnet um fünfzehn Uhr das erste Erzählcafé.",
      "Angesichts des großen Interesses ist eine Anmeldung nötig, denn der Saal hat nur fünfundvierzig Plätze.",
      "Bringen Sie Ihr Stück persönlich vorbei, und zwar immer mittwochs.",
      "Der Eintritt ist frei, Kaffee und Kuchen kosten zusammen vier Euro fünfzig."
     ],
     "info": [
      "Angesichts des großen Interesses ist eine Anmeldung nötig, denn der Saal hat nur fünfundvierzig Plätze.",
      "Der Eintritt ist frei, Kaffee und Kuchen kosten zusammen vier Euro fünfzig.",
      "Das Stadtmuseum sucht Menschen, die erzählen, und Menschen, die zuhören.",
      "Bitte schicken Sie nichts mit der Post.",
      "Was Sie uns leihen, bekommen Sie innerhalb eines Jahres zurück.",
      ""
     ]
    }
   }
  },
  {
   "week": 42,
   "level": "C1",
   "lettura": {
    "title": "Vier Tage, und dann?",
    "emoji": "⏳",
    "genre": "Essay",
    "grammar": "argumentar: einerseits, hingegen, zwar … jedoch, wer das behauptet, übersieht",
    "text": "Im Jahr 1930 schrieb der Ökonom John Maynard Keynes einen kurzen Text für seine Enkel, die er nicht hatte. In hundert Jahren, so vermutete er, werde man nur noch fünfzehn Stunden pro Woche arbeiten. Die Maschinen würden den Rest erledigen, und das größte Problem der Menschheit werde darin bestehen, die freie Zeit sinnvoll zu füllen. Die hundert Jahre sind fast vorbei. Die Maschinen sind da. Die fünfzehn Stunden sind es nicht.\n\nSeit einigen Jahren wird nun über einen bescheideneren Vorschlag gestritten: vier Tage statt fünf, bei vollem Lohn. Die Befürworter verweisen auf Versuche in mehreren Ländern. Dort seien die Beschäftigten gesünder und zufriedener gewesen, und die meisten Betriebe hätten nicht weniger verkauft als zuvor. Wer ausgeruht ist, so das Argument, macht weniger Fehler und verschwendet weniger Zeit in Sitzungen, die auch eine Mail hätten sein können.\n\nDagegen lässt sich einiges einwenden. An solchen Versuchen nehmen vor allem Firmen teil, die ohnehin an die Idee glauben, und das verfälscht das Ergebnis. Außerdem ist ein Büro kein Krankenhaus. Ein Bericht lässt sich in vier Tagen schreiben, wenn man sich konzentriert. Ein Patient hingegen muss sieben Tage in der Woche gepflegt werden, und zwar nicht schneller. Wer dort die Arbeitszeit verkürzt, braucht mehr Personal, und genau daran fehlt es. Die Vier-Tage-Woche droht also zu einem Vorrecht derer zu werden, die ohnehin schon bequem sitzen.\n\nDieser Einwand wiegt schwer. Er beweist jedoch weniger, als er zu beweisen scheint. Als im 19. Jahrhundert der Zehnstundentag gefordert wurde, hieß es ebenfalls, die Fabriken könnten sich das nicht leisten. Als der freie Samstag kam, warnte man vor dem Ruin. «Samstags gehört Vati mir», stand 1956 auf einem Plakat der Gewerkschaften, und viele hielten es für eine Frechheit. Heute würde niemand den freien Samstag als Geschenk bezeichnen. Was unbezahlbar schien, wurde erst zur Ausnahme, dann zur Regel und schließlich so selbstverständlich, dass man vergaß, dass es erkämpft worden war.\n\nZwar wäre es naiv, daraus zu schließen, dass jede Verkürzung gelingt. Aber die Geschichte zeigt immerhin, dass die Länge des Arbeitstages kein Naturgesetz ist. Sie ist das Ergebnis eines Streits darüber, wem die gewonnene Zeit gehört. Jede neue Maschine stellt diese Frage von Neuem: Arbeiten wir weniger, oder stellen wir mehr her? Bisher lautete die Antwort fast immer: mehr.\n\nVielleicht liegt hier der eigentliche Kern der Debatte. Wir reden über Stunden und Prozente, als ginge es um eine Rechenaufgabe. In Wahrheit geht es um die Frage, was wir mit dem fünften Tag anfangen würden. Keynes fürchtete, die Menschen könnten an der Freiheit scheitern, weil sie verlernt hätten, etwas zu tun, das keinen Zweck hat. Der Verdacht ist nicht unbegründet. Wer am freien Freitag seine Mails liest, hat keinen freien Tag gewonnen, sondern nur einen unbezahlten Arbeitstag.\n\nIch bin trotzdem für den Versuch, auch in den Krankenhäusern, und gerade dort. Nicht weil er billig wäre, sondern weil eine Gesellschaft, in der die Pflegenden selbst krank werden, bereits teuer genug bezahlt. Und falls wir wirklich nicht wissen sollten, was wir mit der Zeit anfangen sollen, wäre auch das eine Erkenntnis. Man könnte an einem Freitag damit beginnen, darüber nachzudenken.",
    "gloss": {
     "ökonom": "economista",
     "vermutete": "suponía",
     "bestehen": "(darin bestehen) consistir en",
     "bescheideneren": "más modesta",
     "lohn": "salario",
     "befürworter": "los que están a favor",
     "ausgeruht": "descansado",
     "verschwendet": "desperdicia",
     "einwenden": "objetar",
     "ohnehin": "de todos modos",
     "verfälscht": "distorsiona",
     "hingegen": "en cambio",
     "gepflegt": "atendido, cuidado",
     "verkürzt": "acorta",
     "droht": "amenaza con",
     "vorrecht": "privilegio",
     "einwand": "objeción",
     "wiegt": "(schwer wiegen) pesar mucho",
     "gewerkschaften": "sindicatos",
     "frechheit": "descaro",
     "selbstverständlich": "obvio, natural",
     "erkämpft": "conseguido luchando",
     "immerhin": "al menos",
     "naturgesetz": "ley de la naturaleza",
     "rechenaufgabe": "cuenta, problema de cálculo",
     "scheitern": "fracasar",
     "verlernt": "desaprendido",
     "zweck": "fin, propósito",
     "verdacht": "sospecha",
     "pflegenden": "los que cuidan enfermos",
     "erkenntnis": "descubrimiento, saber algo nuevo"
    },
    "questions": [
     [
      "Was hatte Keynes 1930 erwartet?",
      [
       "Dass man im 21. Jahrhundert kaum noch arbeitet",
       "Dass seine Enkel reich werden",
       "Dass man im 21. Jahrhundert vier Tage pro Woche arbeitet",
       "Dass die Maschinen verschwinden"
      ],
      "Dass man im 21. Jahrhundert kaum noch arbeitet"
     ],
     [
      "Warum sind die Versuche mit der Vier-Tage-Woche nur bedingt aussagekräftig?",
      [
       "Sie fanden nur in Fabriken statt",
       "Es fehlen genaue Daten zur Gesundheit der Beschäftigten",
       "Sie dauerten nur vier Tage",
       "Es machen vor allem überzeugte Firmen mit"
      ],
      "Es machen vor allem überzeugte Firmen mit"
     ],
     [
      "Wozu dient das Beispiel vom freien Samstag?",
      [
       "Es zeigt, dass Gewerkschaften immer gewinnen",
       "Es zeigt, dass Fabriken pleitegingen",
       "Es zeigt, dass Plakate nichts bewirken",
       "Es zeigt, dass Unmögliches normal werden kann"
      ],
      "Es zeigt, dass Unmögliches normal werden kann"
     ],
     [
      "Worum geht es nach Ansicht des Autors im Kern?",
      [
       "Um den Preis der Maschinen",
       "Um die genaue Zahl der Stunden in jedem Beruf",
       "Um die Rechte der Firmen",
       "Um die Frage, was wir mit freier Zeit tun"
      ],
      "Um die Frage, was wir mit freier Zeit tun"
     ],
     [
      "Welche Position vertritt der Autor am Schluss?",
      [
       "Man soll es versuchen, auch in der Pflege",
       "Man soll bei fünf Tagen bleiben",
       "Man soll es zuerst nur in den Büros versuchen",
       "Man soll fünfzehn Stunden arbeiten"
      ],
      "Man soll es versuchen, auch in der Pflege"
     ]
    ],
    "vf": [
     [
      "Der Autor verschweigt die Argumente gegen die Vier-Tage-Woche.",
      "falsch",
      "Dagegen lässt sich einiges einwenden."
     ],
     [
      "Das Plakat «Samstags gehört Vati mir» stammt aus dem Jahr 1956.",
      "richtig"
     ],
     [
      "In einem Krankenhaus lässt sich die Arbeit nicht einfach beschleunigen.",
      "richtig"
     ],
     [
      "Der Autor hält die Länge des Arbeitstages für ein Naturgesetz.",
      "falsch",
      "dass die Länge des Arbeitstages kein Naturgesetz ist"
     ],
     [
      "Keynes selbst arbeitete nur fünfzehn Stunden pro Woche.",
      "steht nicht im Text"
     ]
    ],
    "hunt": {
     "label": "Tocá las palabras que oponen o conceden (jedoch, hingegen, zwar, trotzdem)",
     "targets": [
      "dagegen",
      "hingegen",
      "jedoch",
      "zwar",
      "aber",
      "immerhin",
      "trotzdem",
      "ohnehin"
     ]
    }
   },
   "ascolto": {
    "title": "Vier Tage backen, drei Tage leben",
    "genre": "Gespräch in der Backstube",
    "es": "De madrugada, en la cuadra de una panadería (die Backstube), la dueña y su panadero discuten si se puede cerrar dos días por semana sin perder ni plata ni clientes.",
    "speakers": [
     "Monika, Bäckermeisterin",
     "Emre, Bäcker"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Emre, leg mal das Brot weg und setz dich. Ich habe deinen Zettel gelesen."
     ],
     [
      "B",
      "Welchen? Den mit der Hefe oder den anderen?"
     ],
     [
      "A",
      "Den anderen. «Vier Tage backen, drei Tage leben.» Das klingt ja wie Werbung."
     ],
     [
      "B",
      "Daran habe ich auch lange gearbeitet. Und? Was sagst du?"
     ],
     [
      "A",
      "Einerseits, dass du spinnst. Andererseits habe ich die halbe Nacht gerechnet."
     ],
     [
      "B",
      "Echt? Du hast das ernst genommen?"
     ],
     [
      "A",
      "Na ja, ich bin einundsechzig und stehe seit vierzig Jahren um zwei Uhr nachts auf. Da nimmt man so einen Zettel schon ernst. Also, pass auf. Montags verkaufen wir am wenigsten, dienstags ist es nicht viel besser. Der Samstag hingegen bringt so viel wie beide Tage zusammen."
     ],
     [
      "B",
      "Siehst du! Das sage ich doch die ganze Zeit. Montags heizen wir den Ofen für zwölf Brote."
     ],
     [
      "A",
      "Langsam. Da ist auch noch Frau Albers. Die kommt jeden Montag um sieben, kauft ein Brötchen und bleibt eine halbe Stunde. Wo soll die denn hin?"
     ],
     [
      "B",
      "Die kann doch am Mittwoch kommen."
     ],
     [
      "A",
      "Das ist zwar logisch, aber am Montag hat sie sonst niemanden. Außerdem bekommt das Altenheim sein Brot montags. Die haben auch Hunger, wenn du an der Ostsee liegst und angelst."
     ],
     [
      "B",
      "Ich will gar nicht angeln. Ich will meine Tochter in den Kindergarten bringen. Bei Tageslicht. Letzte Woche hat sie mich gefragt, ob ich nachts bei anderen Leuten wohne."
     ],
     [
      "A",
      "Oh. Das hast du mir nie erzählt."
     ],
     [
      "B",
      "Du hast ja auch nie gefragt. Und noch was: Seit zwei Jahren suchen wir einen Lehrling. Wie viele haben sich gemeldet?"
     ],
     [
      "A",
      "Einer. Und der ist nach drei Nächten nicht mehr gekommen."
     ],
     [
      "B",
      "Eben. Mit vier Tagen hätten wir endlich etwas anzubieten."
     ],
     [
      "A",
      "Moment mal. Vier Tage mit genauso viel Arbeit? Dann stehst du jeden Tag elf Stunden am Ofen. Wer behauptet, das sei gesünder, der übersieht seinen eigenen Rücken."
     ],
     [
      "B",
      "Stimmt. Daran habe ich nicht gedacht. Und wenn wir weniger Sorten machen? Brauchen wir wirklich achtzehn verschiedene Brötchen?"
     ],
     [
      "A",
      "Das mit den Kürbiskernen bleibt."
     ],
     [
      "B",
      "Das mit den Kürbiskernen bleibt. Aber das mit den getrockneten Tomaten isst doch wirklich nur dein Bruder."
     ],
     [
      "A",
      "Und der bezahlt es nicht einmal."
     ],
     [
      "B",
      "Was sagt denn dein Mann zu der Idee?"
     ],
     [
      "A",
      "Der hat gefragt, was er mit mir anfangen soll, wenn ich plötzlich zu Hause bin. Also gut, ich mache dir einen Vorschlag. Drei Monate auf Probe, von Januar bis März. Montag und Dienstag zu, am Lohn ändert sich nichts. Und das Altenheim bekommt am Samstag eben mehr, das lässt sich einfrieren."
     ],
     [
      "B",
      "Und Frau Albers?"
     ],
     [
      "A",
      "Der schließe ich montags trotzdem auf. Kaffee kann ich auch ohne Ofen kochen."
     ],
     [
      "B",
      "Dann hast du aber keinen freien Tag."
     ],
     [
      "A",
      "Nein, dann habe ich Besuch. Das ist etwas anderes. Und jetzt los, die Brezeln warten nicht, bis wir fertig diskutiert haben."
     ]
    ],
    "gloss": {
     "Hefe": "levadura",
     "spinnst": "(du spinnst) estás loco (coloquial)",
     "Altenheim": "geriátrico, hogar de ancianos",
     "angelst": "pescás (con caña)",
     "Lehrling": "aprendiz",
     "gemeldet": "(sich melden) presentarse, responder a un aviso",
     "eben": "(solo) justamente, a eso voy",
     "übersieht": "pasa por alto",
     "Sorten": "variedades",
     "Kürbiskernen": "semillas de zapallo",
     "Probe": "(auf Probe) a prueba",
     "einfrieren": "congelar",
     "schließe": "(jemandem aufschließen) abrirle la puerta a alguien",
     "Brezeln": "pretzels"
    },
    "questions": [
     [
      "Was hat Monika in der Nacht gemacht?",
      [
       "Die Verkäufe der einzelnen Tage verglichen",
       "Ein neues Brötchen mit Tomaten ausprobiert",
       "Einen Brief an das Altenheim geschrieben",
       "Lange mit Emres Familie telefoniert"
      ],
      "Die Verkäufe der einzelnen Tage verglichen"
     ],
     [
      "Wofür möchte Emre mehr freie Zeit?",
      [
       "Für das Angeln an der Ostsee",
       "Für eine zweite Arbeit am Tag",
       "Für die Pflege seines Rückens",
       "Für seine kleine Tochter"
      ],
      "Für seine kleine Tochter"
     ],
     [
      "Welchen Nachteil sieht Monika bei vier Tagen?",
      [
       "Der Lohn müsste deutlich sinken",
       "Die einzelnen Tage würden zu lang",
       "Am Samstag käme niemand mehr",
       "Der Ofen würde nicht mehr richtig heiß"
      ],
      "Die einzelnen Tage würden zu lang"
     ],
     [
      "Wie wird das Problem mit dem Altenheim gelöst?",
      [
       "Es sucht sich eine andere Bäckerei im Ort",
       "Es bekommt sein Brot weiterhin am Montag",
       "Es bekommt am Samstag eine größere Menge",
       "Es backt in Zukunft selbst"
      ],
      "Es bekommt am Samstag eine größere Menge"
     ],
     [
      "Was macht Monika in Zukunft am Montag?",
      [
       "Sie kocht Kaffee für eine Kundin",
       "Sie bleibt endlich lange im Bett",
       "Sie backt allein im kleinen Ofen",
       "Sie fährt zu ihrem Bruder"
      ],
      "Sie kocht Kaffee für eine Kundin"
     ]
    ],
    "vf": [
     [
      "Der Lehrling hat die Arbeit schon nach wenigen Nächten aufgegeben.",
      "richtig",
      "Und der ist nach drei Nächten nicht mehr gekommen."
     ],
     [
      "In den drei Monaten auf Probe verdient Emre weniger.",
      "falsch",
      "am Lohn ändert sich nichts"
     ],
     [
      "Frau Albers hat früher selbst in der Bäckerei gearbeitet.",
      "steht nicht im Text"
     ],
     [
      "Monika will das Brötchen mit Kürbiskernen nicht mehr anbieten.",
      "falsch",
      "Das mit den Kürbiskernen bleibt."
     ],
     [
      "Montags verkauft die Bäckerei am wenigsten.",
      "richtig",
      "Montags verkaufen wir am wenigsten, dienstags ist es nicht viel besser."
     ]
    ],
    "citas": {
     "questions": [
      "Andererseits habe ich die halbe Nacht gerechnet.",
      "Ich will meine Tochter in den Kindergarten bringen.",
      "Dann stehst du jeden Tag elf Stunden am Ofen.",
      "Und das Altenheim bekommt am Samstag eben mehr, das lässt sich einfrieren.",
      "Der schließe ich montags trotzdem auf. Kaffee kann ich auch ohne Ofen kochen."
     ],
     "vf": [
      "Und der ist nach drei Nächten nicht mehr gekommen.",
      "am Lohn ändert sich nichts",
      "",
      "Das mit den Kürbiskernen bleibt.",
      "Montags verkaufen wir am wenigsten, dienstags ist es nicht viel besser."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "la tesis",
      [
       "vier-tage-woche",
       "eingeführt"
      ]
     ],
     [
      "dos argumentos",
      [
       "erstens",
       "zweitens",
       "außerdem"
      ]
     ],
     [
      "una objeción",
      [
       "einwenden",
       "einwand",
       "gegner"
      ]
     ],
     [
      "un cierre",
      [
       "insgesamt",
       "zusammenfassend",
       "abschließend"
      ]
     ]
    ],
    "genre": "eroerterung",
    "title": "Der fünfte Tag",
    "fonte": "lettura",
    "min": 169,
    "max": 229,
    "t": "Schreib eine Erörterung zu der Frage: Sollte die Vier-Tage-Woche bei vollem Lohn eingeführt werden? Nenn eine klare These, mindestens zwei Argumente mit Beispielen, einen Einwand mit deiner Antwort darauf und einen Schluss. Bezieh dich auf den Essay, aber mit eigenen Worten.",
    "es": "Texto argumentativo: tesis, dos argumentos con ejemplos, una objeción y tu respuesta, y un cierre. Podés apoyarte en el ensayo, con tus palabras. Usá *zwar … jedoch, hingegen, dagegen lässt sich einwenden*.",
    "model": "Kaum ein Vorschlag wird in den Betrieben so heftig diskutiert wie die Vier-Tage-Woche. Meiner Ansicht nach sollte sie eingeführt werden, allerdings Schritt für Schritt und nicht überall auf dieselbe Weise.\n\nErstens spricht die Gesundheit dafür. Wer drei Tage Zeit hat, sich zu erholen, wird seltener krank. Eine Freundin von mir arbeitet seit einem Jahr in einer Agentur mit diesem Modell. Früher kam sie jeden Montag müde ins Büro, heute kommt sie gern. Zweitens zwingt die kürzere Zeit dazu, unnötige Aufgaben zu streichen. In vielen Firmen verbringt man Stunden in Besprechungen, nach denen niemand weiß, was entschieden wurde.\n\nDagegen lässt sich einwenden, dass man in der Pflege oder in der Schule nicht einfach schneller arbeiten kann. Das stimmt zwar, beweist jedoch nur, dass dort mehr Personal nötig ist. Dieses findet man leichter, wenn die Bedingungen besser werden. Außerdem hat man auch vor dem freien Samstag gewarnt, und heute möchte ihn niemand mehr abgeben.\n\nZusammenfassend lässt sich sagen: Die Frage ist nicht, ob wir uns den freien Tag leisten können, sondern wem die Zeit gehört, die uns die Technik schenkt. Bisher haben wir sie fast immer in mehr Arbeit verwandelt. Es wäre an der Zeit, es einmal anders zu versuchen, und zwar zuerst bei denen, die für andere sorgen."
   },
   "breve": {
    "title": "Nachrichten aus der Region",
    "genre": "Radionachrichten",
    "es": "El noticiero local de las ocho: un hospital prueba la semana de cuatro días, la pileta y el tiempo.",
    "speaker": "Nachrichtensprecherin",
    "voice": 1,
    "text": [
     "Es ist acht Uhr. Die Nachrichten aus der Region.",
     "Das Kreiskrankenhaus testet ab dem ersten April die Vier-Tage-Woche. An dem Versuch nehmen zwei Stationen mit insgesamt vierundachtzig Pflegekräften teil. Der Lohn bleibt gleich, die Schichten hingegen werden eine Stunde länger. Die Gewerkschaft begrüßt den Plan, warnt jedoch vor zu langen Nächten. Nach sechs Monaten will man entscheiden, ob auch die anderen Stationen folgen.",
     "Das Freibad bleibt zwar länger geschlossen als geplant, dafür wird es im Sommer billiger. Eine Tageskarte kostet dann drei Euro fünfzig statt fünf Euro.",
     "Und noch das Wetter: Am Vormittag ist es neblig, am Nachmittag hingegen sonnig, bei höchstens siebzehn Grad. In der Nacht kühlt es auf vier Grad ab. Die nächsten Nachrichten hören Sie um neun."
    ],
    "tabella": [
     [
      "Der Versuch beginnt am",
      "1. April",
      [
       "erster April",
       "ersten April",
       "1.4."
      ]
     ],
     [
      "Zahl der Pflegekräfte",
      "84",
      [
       "vierundachtzig"
      ]
     ],
     [
      "Dauer des Versuchs (Monate)",
      "6",
      [
       "sechs",
       "sechs Monate",
       "6 Monate"
      ]
     ],
     [
      "Neuer Preis der Tageskarte (Euro)",
      "3,50",
      [
       "drei Euro fünfzig",
       "3 Euro 50",
       "3,5"
      ]
     ],
     [
      "Höchste Temperatur heute (Grad)",
      "17",
      [
       "siebzehn",
       "17 Grad",
       "siebzehn Grad"
      ]
     ]
    ],
    "info": [
     [
      "Alle Stationen des Krankenhauses machen sofort mit.",
      false
     ],
     [
      "Die Schichten dauern während des Versuchs länger.",
      true
     ],
     [
      "Die Gewerkschaft findet den Plan im Prinzip gut.",
      true
     ],
     [
      "Das Freibad öffnet früher als geplant.",
      false
     ],
     [
      "Am Nachmittag scheint die Sonne.",
      true
     ],
     [
      "Die Pflegekräfte bekommen weniger Geld.",
      false
     ]
    ],
    "gloss": {
     "Versuch": "prueba, experimento",
     "Stationen": "salas (de un hospital)",
     "Pflegekräften": "(Pflegekräfte) enfermeros, personal de cuidado",
     "Schichten": "turnos",
     "Gewerkschaft": "sindicato",
     "begrüßt": "celebra, ve con buenos ojos",
     "Freibad": "pileta al aire libre",
     "neblig": "con niebla"
    },
    "citas": {
     "tabella": [
      "Das Kreiskrankenhaus testet ab dem ersten April die Vier-Tage-Woche.",
      "An dem Versuch nehmen zwei Stationen mit insgesamt vierundachtzig Pflegekräften teil.",
      "Nach sechs Monaten will man entscheiden, ob auch die anderen Stationen folgen.",
      "Eine Tageskarte kostet dann drei Euro fünfzig statt fünf Euro.",
      "Und noch das Wetter: Am Vormittag ist es neblig, am Nachmittag hingegen sonnig, bei höchstens siebzehn Grad."
     ],
     "info": [
      "Nach sechs Monaten will man entscheiden, ob auch die anderen Stationen folgen.",
      "Der Lohn bleibt gleich, die Schichten hingegen werden eine Stunde länger.",
      "Die Gewerkschaft begrüßt den Plan, warnt jedoch vor zu langen Nächten.",
      "Das Freibad bleibt zwar länger geschlossen als geplant, dafür wird es im Sommer billiger.",
      "Und noch das Wetter: Am Vormittag ist es neblig, am Nachmittag hingegen sonnig, bei höchstens siebzehn Grad.",
      "Der Lohn bleibt gleich, die Schichten hingegen werden eine Stunde länger."
     ]
    }
   }
  },
  {
   "week": 43,
   "level": "C1",
   "fuente": "w-43",
   "ascolto": {
    "title": "Bettina anrufen wegen Garage",
    "genre": "Gespräch unter Geschwistern",
    "es": "Una hermana hizo imprimir el cuaderno de poemas del padre, muerto hace un año. El hermano, que también leyó el cuaderno, encuentra frases que el padre nunca escribió.",
    "speakers": [
     "Bettina",
     "Ralf, ihr Bruder"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "So, hier ist es. Vierzig Seiten, vorne drauf ein Foto von Papa. Zu seinem ersten Todestag bekommt jeder in der Familie eins."
     ],
     [
      "B",
      "Schön sieht das aus. Zeig mal. «Der Abend legt sich auf das Dach wie eine alte Katze.» Moment. Das ist von Papa?"
     ],
     [
      "A",
      "Natürlich ist das von Papa."
     ],
     [
      "B",
      "Bettina, ich habe das Heft auch gelesen. Da steht: Abend, Dach, Katze, Fragezeichen."
     ],
     [
      "A",
      "Na ja. Ich habe es halt ein bisschen fertig gemacht."
     ],
     [
      "B",
      "Ein bisschen? Du tust so, als hätte er das geschrieben!"
     ],
     [
      "A",
      "Er hätte es so geschrieben, wenn er noch Zeit gehabt hätte."
     ],
     [
      "B",
      "Das weißt du doch gar nicht. Vielleicht hätte er die Katze gestrichen. Papa hat Katzen gehasst."
     ],
     [
      "A",
      "Er hat sie nicht gehasst, er war allergisch. Das ist ein Unterschied."
     ],
     [
      "B",
      "Und hier, Seite zwölf: «Für meine Tochter, die mich immer verstand.» Also wirklich."
     ],
     [
      "A",
      "Was ist damit?"
     ],
     [
      "B",
      "Das gab es im Heft auch nicht. An der Stelle steht: «Bettina anrufen wegen Garage.»"
     ],
     [
      "A",
      "Ja, gut, das war vielleicht zu viel. Aber klingt es nicht so, als ob er es gesagt hätte?"
     ],
     [
      "B",
      "Es klingt so, als ob du es gern gehört hättest."
     ],
     [
      "A",
      "Das war jetzt gemein."
     ],
     [
      "B",
      "Tut mir leid. So war es nicht gemeint. Aber überleg mal: Tante Ilse liest das. Die kannte ihn siebzig Jahre. Die merkt das doch sofort."
     ],
     [
      "A",
      "Tante Ilse schaut sich doch nur die Fotos an."
     ],
     [
      "B",
      "Tante Ilse hat mir gestern am Telefon ein ganzes Gedicht von ihm aufgesagt. Auswendig. Da war übrigens keine Katze drin."
     ],
     [
      "A",
      "Ich hätte dich vorher fragen sollen, ich weiß. Ich hatte bloß Angst, dass niemand ein Heft mit lauter halben Sätzen lesen will. Das sieht ja aus, als wäre er nie fertig geworden."
     ],
     [
      "B",
      "Ist er ja auch nicht. Wer wird denn schon fertig? Weißt du, was ich an dem Heft am schönsten finde? Die Stelle, wo er dreimal ein Wort durchstreicht und am Ende doch wieder das erste nimmt."
     ],
     [
      "A",
      "«Regen.» Ja. Das war so typisch."
     ],
     [
      "B",
      "Eben. Und das steht bei dir nicht drin. In deiner Version regnet es einfach."
     ],
     [
      "A",
      "Und was machen wir jetzt? Ich habe schon dreißig Stück bestellt. Die kann ich nicht mehr zurückgeben, es sei denn, ich rufe heute noch in der Druckerei an."
     ],
     [
      "B",
      "Dann ruf doch an. Und dann machen wir es so: Links kommt die Seite aus dem Heft, als Foto, mit allen Fehlern. Und rechts kommt deine Version."
     ],
     [
      "A",
      "Mit meinem Namen?"
     ],
     [
      "B",
      "Mit deinem Namen. Dann sieht jeder, was von wem ist."
     ],
     [
      "A",
      "Hm. Das ist eigentlich gar nicht dumm. Und die Widmung?"
     ],
     [
      "B",
      "Die nimmst du raus. Dafür kommt die Garage rein."
     ],
     [
      "A",
      "Im Ernst?"
     ],
     [
      "B",
      "Na klar. «Bettina anrufen wegen Garage.» Das ist zu echt, als dass man es weglassen dürfte. Und außerdem: Wer dich anrufen will, der denkt doch an dich."
     ]
    ],
    "gloss": {
     "Todestag": "aniversario de la muerte",
     "Heft": "cuaderno",
     "gestrichen": "tachado, sacado",
     "gemein": "cruel, mala onda",
     "gemeint": "(so war es nicht gemeint) no lo dije con esa intención",
     "bloß": "solo, nomás",
     "lauter": "(lauter halbe Sätze) puras frases por la mitad",
     "durchstreicht": "tacha",
     "Druckerei": "imprenta",
     "Widmung": "dedicatoria",
     "tust": "(so tun, als …) hacer como si…"
    },
    "questions": [
     [
      "Was hat Bettina mit den Texten des Vaters gemacht?",
      [
       "Sie hat sie nach ihrem Gefühl ergänzt",
       "Sie hat sie an eine Zeitung verkauft",
       "Sie hat sie in eine andere Sprache übersetzt",
       "Sie hat die schlechtesten weggeworfen"
      ],
      "Sie hat sie nach ihrem Gefühl ergänzt"
     ],
     [
      "Was stand im Heft an der Stelle der Widmung?",
      [
       "Ein kurzes Gedicht über den Regen",
       "Ein Gruß an Tante Ilse",
       "Eine Notiz über einen Anruf",
       "Ein Satz über eine Katze"
      ],
      "Eine Notiz über einen Anruf"
     ],
     [
      "Was wirft Ralf seiner Schwester vor?",
      [
       "Sie hat das Heft versteckt und niemandem etwas gesagt",
       "Sie lässt den Vater sagen, was sie hören möchte",
       "Sie hat den Todestag des Vaters vergessen",
       "Sie hat für das Buch zu viel Geld ausgegeben"
      ],
      "Sie lässt den Vater sagen, was sie hören möchte"
     ],
     [
      "Warum hat Bettina die Texte verändert?",
      [
       "Tante Ilse hatte sie ausdrücklich darum gebeten",
       "Sie konnte die Schrift nicht lesen",
       "Sie hielt den Vater für einen schlechten Dichter",
       "Sie fürchtete, dass sie sonst keiner liest"
      ],
      "Sie fürchtete, dass sie sonst keiner liest"
     ],
     [
      "Wie soll das neue Buch aussehen?",
      [
       "Es enthält nur die Gedichte, die wirklich fertig waren",
       "Es zeigt das Original neben Bettinas Version",
       "Es bleibt so, aber ohne das Foto des Vaters",
       "Es enthält nur noch die Widmung"
      ],
      "Es zeigt das Original neben Bettinas Version"
     ]
    ],
    "vf": [
     [
      "Der Vater war gegen Katzen allergisch.",
      "richtig",
      "Er hat sie nicht gehasst, er war allergisch."
     ],
     [
      "Bettina hat Ralf vor der Bestellung um Rat gefragt.",
      "falsch",
      "Ich hätte dich vorher fragen sollen, ich weiß."
     ],
     [
      "Bettina hat bereits dreißig Bücher bestellt.",
      "richtig",
      "Ich habe schon dreißig Stück bestellt."
     ],
     [
      "Der Vater hat schon früher Gedichte veröffentlicht.",
      "steht nicht im Text"
     ],
     [
      "Die Notiz über die Garage soll im Buch fehlen.",
      "falsch",
      "Dafür kommt die Garage rein."
     ]
    ],
    "citas": {
     "questions": [
      "Ich habe es halt ein bisschen fertig gemacht.",
      "An der Stelle steht: «Bettina anrufen wegen Garage.»",
      "Es klingt so, als ob du es gern gehört hättest.",
      "Ich hatte bloß Angst, dass niemand ein Heft mit lauter halben Sätzen lesen will.",
      "Und dann machen wir es so: Links kommt die Seite aus dem Heft, als Foto, mit allen Fehlern. Und rechts kommt deine Version."
     ],
     "vf": [
      "Er hat sie nicht gehasst, er war allergisch.",
      "Ich hätte dich vorher fragen sollen, ich weiß.",
      "Ich habe schon dreißig Stück bestellt.",
      "",
      "Dafür kommt die Garage rein."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "qué hizo la hermana",
      [
       "schwester",
       "gefälscht",
       "fälsch"
      ]
     ],
     [
      "por qué la versión simple no alcanza",
      [
       "einfach",
       "selbst veröffentlicht",
       "sklaverei"
      ]
     ],
     [
      "las reglas",
      [
       "herausgeber",
       "regel"
      ]
     ],
     [
      "la conclusión",
      [
       "schluss",
       "abschließend",
       "zusammenfassend"
      ]
     ]
    ],
    "genre": "eroerterung",
    "title": "Wem gehört ein toter Autor?",
    "fonte": "lettura",
    "min": 172,
    "max": 232,
    "t": "Darf man ein Werk verändern oder für politische Zwecke benutzen, wenn der Autor sich nicht mehr wehren kann? Schreib eine Erörterung und geh dabei vom Fall Nietzsche aus: Was hat die Schwester getan, warum ist die einfache Version der Geschichte falsch, und welche Regeln sollten für Herausgeber gelten?",
    "es": "Texto argumentativo a partir del caso Nietzsche: qué hizo la hermana, por qué la versión simple no alcanza y qué reglas pondrías para quien edita a un muerto. Usá *als ob, als hätte, hätte … müssen, es sei denn*.",
    "model": "Ein toter Autor kann sich nicht verteidigen. Deshalb tragen diejenigen, die seine Schriften herausgeben, eine besondere Verantwortung. Wie sehr sie missbraucht werden kann, zeigt der Fall Nietzsche.\n\nSeine Schwester Elisabeth machte aus einzelnen Notizen ein dickes Buch und verkaufte es, als wäre es sein letztes großes Werk. Sogar Briefe hat sie gefälscht. Das hätte sie niemals tun dürfen, denn der Leser konnte nicht erkennen, was vom Bruder stammte und was von ihr.\n\nTrotzdem wäre es zu einfach, ihr allein die Schuld zu geben. Viele harte Sätze über das Mitleid und die Schwachen stehen in Büchern, die Nietzsche selbst veröffentlicht hat. Wer so tut, als ob er ohne seine Schwester harmlos wäre, verändert ihn ebenfalls, nur in die andere Richtung.\n\nWelche Regeln sollten also gelten? Erstens müssen Herausgeber zeigen, was im Manuskript steht und was sie ergänzt haben. Zweitens sollten sie Widersprüche nicht glätten. Drittens darf ein Zitat nicht allein stehen, wenn der Zusammenhang seinen Sinn verändert.\n\nAbschließend lässt sich sagen: Benutzen darf man jeden Autor, denn dafür sind Bücher da. Fälschen darf man keinen, es sei denn, man unterschreibt mit dem eigenen Namen."
   },
   "breve": {
    "title": "Regeln für den Lesesaal",
    "genre": "Hinweise im Archiv",
    "es": "El audio que se escucha antes de entrar a la sala de manuscritos de un archivo: qué se puede, qué no y hasta qué hora.",
    "speaker": "Stimme des Archivs",
    "voice": 0,
    "text": [
     "Willkommen im Lesesaal für Handschriften. Sie sitzen gleich vor Papieren, die es nur einmal gibt. Behandeln Sie sie deshalb so, als wären sie aus Glas.",
     "Taschen und Jacken bleiben draußen im Schrank. Auf den Tisch dürfen nur Papier, ein Laptop und ein Bleistift. Kugelschreiber sind verboten, es sei denn, Sie schreiben an den Tischen im Flur.",
     "Sie bekommen höchstens vier Mappen am Tag, und zwar eine nach der anderen. Fotografieren dürfen Sie ohne Blitz. Wer ein Bild veröffentlichen möchte, braucht allerdings eine schriftliche Erlaubnis. Lassen Sie die Blätter in der Reihenfolge, in der Sie sie vorfinden, auch wenn es aussieht, als hätte jemand sie vertauscht.",
     "Der Saal schließt um halb sechs. Die letzte Mappe geben wir um Viertel vor fünf aus. Bei Fragen hilft Ihnen Frau Nowak an der Theke."
    ],
    "tabella": [
     [
      "Womit man im Saal mit der Hand schreiben darf",
      "Bleistift",
      [
       "ein Bleistift",
       "mit Bleistift",
       "Bleistifte"
      ]
     ],
     [
      "Mappen pro Tag (höchstens)",
      "4",
      [
       "vier",
       "vier Mappen"
      ]
     ],
     [
      "Der Saal schließt um",
      "17:30",
      [
       "halb sechs",
       "17.30",
       "17 Uhr 30",
       "5:30"
      ]
     ],
     [
      "Letzte Mappe um",
      "16:45",
      [
       "Viertel vor fünf",
       "16.45",
       "16 Uhr 45",
       "4:45"
      ]
     ],
     [
      "Name der Mitarbeiterin",
      "Nowak",
      [
       "Frau Nowak"
      ]
     ]
    ],
    "info": [
     [
      "Fotos ohne Blitz sind erlaubt.",
      true
     ],
     [
      "Vertauschte Blätter soll man selbst ordnen.",
      false
     ],
     [
      "Man bekommt immer nur eine Mappe auf einmal.",
      true
     ],
     [
      "Die Jacke darf man im Saal anbehalten.",
      false
     ],
     [
      "Der Saal ist auch samstags geöffnet.",
      false
     ],
     [
      "Für eine Veröffentlichung braucht man eine Erlaubnis.",
      true
     ]
    ],
    "gloss": {
     "Handschriften": "manuscritos",
     "Kugelschreiber": "birome, lapicera",
     "Flur": "pasillo",
     "Mappen": "carpetas",
     "Blitz": "flash",
     "Reihenfolge": "orden",
     "vertauscht": "cambiado de lugar",
     "Theke": "mostrador"
    },
    "citas": {
     "tabella": [
      "Auf den Tisch dürfen nur Papier, ein Laptop und ein Bleistift.",
      "Sie bekommen höchstens vier Mappen am Tag, und zwar eine nach der anderen.",
      "Der Saal schließt um halb sechs.",
      "Die letzte Mappe geben wir um Viertel vor fünf aus.",
      "Bei Fragen hilft Ihnen Frau Nowak an der Theke."
     ],
     "info": [
      "Fotografieren dürfen Sie ohne Blitz.",
      "Lassen Sie die Blätter in der Reihenfolge, in der Sie sie vorfinden, auch wenn es aussieht, als hätte jemand sie vertauscht.",
      "Sie bekommen höchstens vier Mappen am Tag, und zwar eine nach der anderen.",
      "Taschen und Jacken bleiben draußen im Schrank.",
      "",
      "Wer ein Bild veröffentlichen möchte, braucht allerdings eine schriftliche Erlaubnis."
     ]
    }
   }
  },
  {
   "week": 44,
   "level": "C1",
   "lettura": {
    "title": "Zwischen Bahnhof und Wurst",
    "emoji": "🧳",
    "genre": "Kolumne",
    "grammar": "modismos: nur Bahnhof verstehen, den Nagel auf den Kopf treffen",
    "text": "Als ich nach Leipzig zog, konnte ich genug Deutsch, um einen Mietvertrag zu lesen, und zu wenig, um meine Nachbarin zu verstehen. Das lag nicht am Dialekt. Es lag an der Wurst.\n\nAm zweiten Abend erzählte ich Frau Kretschmar im Treppenhaus, ich wisse noch nicht, ob ich das Schlafzimmer zur Straße oder zum Hof nehmen solle. «Das ist mir wurst», sagte sie freundlich und ging weiter. Ich stand da mit meinem Karton. In meinem Kopf lag plötzlich eine Wurst, groß und unerklärlich, und niemand kam, um sie wegzuräumen. Später schlug ich nach: Es bedeutet, dass einem etwas egal ist. Warum ausgerechnet Wurst, ist umstritten. Vielleicht, weil sie zwei Enden hat und es gleichgültig ist, an welchem man anfängt. Vielleicht, weil hineinkommt, was gerade da ist. Seitdem betrachte ich Metzgereien mit Respekt.\n\nEine Sprache lernt man in drei Stufen. In der ersten versteht man die Wörter nicht. In der zweiten versteht man die Wörter, aber nicht den Satz. Diese zweite Stufe ist die gefährlichere, denn man sieht dabei klug aus. Mein Chef sagte einmal in einer Besprechung, wir sollten aufhören, um den heißen Brei herumzureden. Ich nickte ernst und dachte: Welcher Brei? Meine Kollegin fand, er habe den Nagel auf den Kopf getroffen. Ein Brei, ein Nagel, ein Kopf. Ich verstand nur Bahnhof, und auch das, so erfuhr ich, sagt man hier so. Es soll von müden Soldaten stammen, die am Ende des Ersten Weltkriegs an nichts anderes mehr denken konnten als an die Heimfahrt. Egal, was man ihnen sagte: Sie hörten nur noch Bahnhof. Von allen deutschen Redewendungen ist mir diese die liebste. Sie klingt komisch und ist traurig. Darin ähnelt sie dem Tango.\n\nUmgekehrt habe ich einiges angerichtet. Ich habe wörtlich übersetzt, aus Stolz und aus Bequemlichkeit. In Buenos Aires sagt man von jemandem, der Unsinn redet, er schicke Obst. Ich habe das in einer Kneipe versucht. Man hat mich gefragt, welches. Und als ich bei einem Abendessen erklärte, ich hätte die Batterien aufgeladen, um endlich mein Studium abzuschließen, brachte mir der Gastgeber ein Kabel.\n\nMit der Zeit begriff ich, dass Redewendungen kein Schmuck sind, den man einer Sprache umhängt, wenn die Grammatik fertig ist. Sie sind eher wie die Möbel in einem Haus, in das man einzieht, während die alten Bewohner noch darin leben. Man weiß nicht, wer sie dort hingestellt hat und warum. Man stößt sich daran. Eines Nachts geht man im Dunkeln in die Küche, und man stößt sich nicht mehr. Dann wohnt man da.\n\nBei mir geschah das an einem Dienstag. Frau Kretschmar stand wieder im Treppenhaus und fragte, ob es mich störe, wenn sie sonntags Klavier spiele. «Das ist mir wurst», sagte ich, ohne nachzudenken. Sie lachte so laut, dass im dritten Stock eine Tür aufging. Es war nämlich, wie sie mir erklärte, ein bisschen unhöflich. Zu einer Dame von achtzig Jahren sagt man das nicht. Man sagt: Aber nein, gern.\n\nDas ist die dritte Stufe: Man kennt den Ausdruck, man benutzt ihn, und man benutzt ihn falsch. Ich nehme an, dass es noch eine vierte gibt. Frau Kretschmar meint, die habe sie selbst nie erreicht. Dann hat sie mir Kartoffelsuppe gegeben, und wir haben über das Wetter geredet, ganz ohne Brei.",
    "gloss": {
     "mietvertrag": "contrato de alquiler",
     "treppenhaus": "la escalera del edificio, el palier",
     "unerklärlich": "inexplicable",
     "ausgerechnet": "justo, precisamente",
     "umstritten": "discutido",
     "gleichgültig": "indiferente",
     "metzgereien": "carnicerías",
     "stufen": "etapas, escalones",
     "brei": "papilla",
     "nickte": "asentí con la cabeza",
     "heimfahrt": "viaje de vuelta a casa",
     "redewendungen": "modismos",
     "ähnelt": "se parece a",
     "angerichtet": "(etwas anrichten) hacer un desastre",
     "bequemlichkeit": "comodidad",
     "unsinn": "pavadas",
     "kneipe": "bar",
     "gastgeber": "anfitrión",
     "schmuck": "adorno",
     "umhängt": "cuelga",
     "bewohner": "habitantes",
     "stößt": "(sich stoßen an) golpearse con",
     "unhöflich": "descortés",
     "nämlich": "es que"
    },
    "questions": [
     [
      "Warum ist Frau Kretschmars Antwort für den Erzähler zunächst ein Rätsel?",
      [
       "Sie redet absichtlich undeutlich",
       "Er nimmt den Ausdruck wörtlich",
       "Sie spricht einen starken Dialekt",
       "Er hat das Wort «Wurst» nie gehört"
      ],
      "Er nimmt den Ausdruck wörtlich"
     ],
     [
      "Was macht die «zweite Stufe» so gefährlich?",
      [
       "Man macht zu viele Grammatikfehler",
       "Niemand merkt, dass man nichts verstanden hat",
       "Man vergisst dabei langsam die Wörter der ersten Stufe",
       "Man will nicht mehr weiterlernen"
      ],
      "Niemand merkt, dass man nichts verstanden hat"
     ],
     [
      "Warum mag der Erzähler «Ich verstehe nur Bahnhof» besonders?",
      [
       "Er hat früher selbst einmal am Bahnhof gearbeitet",
       "Der Ausdruck ist lustig und traurig zugleich",
       "Es ist der einzige, den er versteht",
       "Er stammt aus einem Tango"
      ],
      "Der Ausdruck ist lustig und traurig zugleich"
     ],
     [
      "Wofür steht das Bild von den Möbeln?",
      [
       "Für die Regeln der Grammatik",
       "Für etwas, das man selbst ausgesucht und gekauft hat",
       "Für etwas, woran man sich erst gewöhnen muss",
       "Für den Umzug nach Leipzig"
      ],
      "Für etwas, woran man sich erst gewöhnen muss"
     ],
     [
      "Worin bestand der Fehler bei «Das ist mir wurst»?",
      [
       "Die Aussprache war falsch",
       "Der Satz war grammatisch nicht richtig",
       "Der Ausdruck passte nicht zu der Person",
       "Er hatte die Bedeutung vergessen"
      ],
      "Der Ausdruck passte nicht zu der Person"
     ]
    ],
    "vf": [
     [
      "Der Erzähler konnte vor dem Umzug kein Wort Deutsch.",
      "falsch",
      "konnte ich genug Deutsch, um einen Mietvertrag zu lesen"
     ],
     [
      "Woher «Das ist mir wurst» kommt, weiß man nicht genau.",
      "richtig"
     ],
     [
      "Der Erzähler hat sein Studium abgeschlossen.",
      "steht nicht im Text"
     ],
     [
      "Der Gastgeber hat den Satz mit den Batterien wörtlich verstanden.",
      "richtig"
     ],
     [
      "Frau Kretschmar war über den Fehler sehr böse.",
      "falsch",
      "Sie lachte so laut, dass im dritten Stock eine Tür aufging."
     ]
    ],
    "hunt": {
     "label": "Tocá las palabras que forman parte de un modismo (Wurst, Brei, Nagel, Bahnhof)",
     "targets": [
      "wurst",
      "brei",
      "nagel",
      "bahnhof",
      "obst",
      "batterien"
     ]
    }
   },
   "ascolto": {
    "title": "Der Kühlschrank und der Bär",
    "genre": "Gespräch in der WG-Küche",
    "es": "Nico, un cocinero argentino, vuelve del trabajo con una duda sobre un modismo que le enseñó su compañero de casa. Conversación de a tres, con interrupciones.",
    "speakers": [
     "Nico, aus Rosario",
     "Hanna, Mitbewohnerin",
     "Paul, Mitbewohner"
    ],
    "sexes": [
     "m",
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Hallo zusammen. Ich muss euch mal was fragen. Was heißt «den Kühlschrank streicheln»?"
     ],
     [
      "C",
      "Äh… wieso?"
     ],
     [
      "A",
      "Weil du mir am Montag gesagt hast, das sagt man, wenn jemand faul ist. Und heute habe ich es im Restaurant benutzt."
     ],
     [
      "B",
      "Paul! Das hast du nicht wirklich gemacht!"
     ],
     [
      "C",
      "Das war doch nur Spaß! Ich dachte, er merkt das sofort."
     ],
     [
      "A",
      "Ich habe also zu meiner Chefin gesagt: «Keine Sorge, ich streichle hier nicht den Kühlschrank.» Vor der ganzen Küche. Und dann war es still. So still, dass man die Suppe gehört hat."
     ],
     [
      "B",
      "Und was hat sie gesagt?"
     ],
     [
      "A",
      "Sie hat den Kühlschrank angeschaut. Dann hat sie mich angeschaut. Und dann hat sie gefragt, ob ich müde bin."
     ],
     [
      "C",
      "Tut mir leid, ehrlich. Aber gib zu, das klingt total echt."
     ],
     [
      "A",
      "Bei euch klingt ja alles echt, das ist mein Problem! Euch ist etwas wurst, ihr versteht Bahnhof, ihr habt Tomaten auf den Augen. Woher soll ich denn wissen, wo Schluss ist?"
     ],
     [
      "B",
      "Also, für das, was Paul da gemacht hat, gibt es auch einen Ausdruck: Er hat dir einen Bären aufgebunden."
     ],
     [
      "A",
      "Einen was?"
     ],
     [
      "B",
      "Einen Bären. Das heißt, er hat dir etwas Falsches erzählt, und du hast es geglaubt."
     ],
     [
      "A",
      "Nein, nein. Zweimal falle ich nicht darauf rein. Das hast du jetzt auch erfunden."
     ],
     [
      "B",
      "Doch, das gibt es wirklich! Schlag nach."
     ],
     [
      "A",
      "Moment… Tatsächlich. «Jemandem einen Bären aufbinden.» Ihr seid verrückt. Wer trägt denn einen Bären auf dem Rücken und merkt es nicht?"
     ],
     [
      "C",
      "Siehst du, das ist doch viel absurder als mein Kühlschrank."
     ],
     [
      "A",
      "Auf Spanisch nimmt man jemandem nur das Haar."
     ],
     [
      "B",
      "Auch nicht schlecht. Da fehlt einem hinterher wenigstens etwas."
     ],
     [
      "A",
      "Und das war ja noch nicht alles. Gestern hat meine Chefin gesagt: «Morgen Mittag kommt der Kritiker von der Zeitung. Drück uns die Daumen!»"
     ],
     [
      "B",
      "Oh nein. Was hast du gemacht?"
     ],
     [
      "A",
      "Na, gedrückt. Ihren Daumen. Ziemlich fest."
     ],
     [
      "C",
      "Ich kann nicht mehr."
     ],
     [
      "B",
      "Man drückt doch die eigenen, Nico! So, in der Hand."
     ],
     [
      "A",
      "Das weiß ich jetzt auch. Sie hat gelacht und gemeint, so fest habe ihr noch keiner Glück gewünscht."
     ],
     [
      "C",
      "Und wie war es mit dem Kritiker?"
     ],
     [
      "A",
      "Gut! Er hat zweimal Nachtisch bestellt. Meine Chefin sagte, da hätten wir aber Schwein gehabt. Und ich habe geantwortet: Nein, er hatte doch Fisch."
     ],
     [
      "B",
      "Du bist ja noch schlimmer als Paul."
     ],
     [
      "A",
      "Das war Absicht! Das mit dem Schwein kannte ich schon lange. Zum ersten Mal haben sie über meinen Witz gelacht und nicht über mein Deutsch."
     ],
     [
      "C",
      "Dann bin ich ja erleichtert. Und was ist jetzt mit dem Kühlschrank?"
     ],
     [
      "A",
      "Ach so. Der Koch sagt das jetzt auch. Heute Nachmittag hat er gerufen: «Hört auf, den Kühlschrank zu streicheln, die Gäste warten!» Und alle haben es verstanden."
     ],
     [
      "B",
      "Dann ist es ab heute eine Redewendung."
     ],
     [
      "A",
      "Eben. Und du, Paul, machst heute den Abwasch. Oder willst du etwa den Kühlschrank streicheln?"
     ],
     [
      "C",
      "Den ganzen Abwasch? Allein?"
     ],
     [
      "A",
      "Allein. Aber wir drücken dir die Daumen. Die eigenen."
     ]
    ],
    "gloss": {
     "streicheln": "acariciar",
     "faul": "vago, haragán",
     "wurst": "(das ist mir wurst) me da lo mismo",
     "Bahnhof": "(nur Bahnhof verstehen) no entender un pomo",
     "Tomaten": "(Tomaten auf den Augen haben) no ver lo que está a la vista",
     "Bären": "(jemandem einen Bären aufbinden) hacerle creer un cuento a alguien",
     "rein": "(darauf reinfallen) caer, morder el anzuelo",
     "Schlag": "(schlag nach) buscalo (en el diccionario)",
     "Daumen": "(jemandem die Daumen drücken) hacer fuerza por alguien, cruzar los dedos",
     "Nachtisch": "postre",
     "Schwein": "(Schwein haben) tener suerte",
     "Absicht": "(das war Absicht) fue a propósito",
     "erleichtert": "aliviado",
     "Redewendung": "modismo",
     "Abwasch": "(den Abwasch machen) lavar los platos"
    },
    "questions": [
     [
      "Was stimmt über den Ausdruck «den Kühlschrank streicheln»?",
      [
       "Nur Köche benutzen ihn",
       "Paul hat ihn erfunden",
       "Hanna kennt ihn seit ihrer Kindheit",
       "Nico hat ihn im Wörterbuch gefunden"
      ],
      "Paul hat ihn erfunden"
     ],
     [
      "Wie hat die Chefin auf Nicos Satz reagiert?",
      [
       "Sie hat ihn wütend nach Hause geschickt",
       "Sie hat laut gelacht",
       "Sie hat gefragt, ob er müde ist",
       "Sie hat seinen Satz korrigiert"
      ],
      "Sie hat gefragt, ob er müde ist"
     ],
     [
      "Warum glaubt Nico Hanna am Anfang nicht?",
      [
       "Er fürchtet, wieder hereingelegt zu werden",
       "Er findet den Ausdruck nicht im Wörterbuch",
       "Er weiß nicht, was ein Bär ist",
       "Er denkt, dass Hanna müde ist"
      ],
      "Er fürchtet, wieder hereingelegt zu werden"
     ],
     [
      "Was hat Nico beim Daumendrücken falsch gemacht?",
      [
       "Er hat dem Kritiker die Hand gegeben",
       "Er hat sich an der Küchentür verletzt",
       "Er hat der Chefin kein Glück gewünscht",
       "Er hat den Daumen der Chefin gedrückt"
      ],
      "Er hat den Daumen der Chefin gedrückt"
     ],
     [
      "Warum sagt Nico, der Kritiker habe Fisch gehabt?",
      [
       "Er kennt den Ausdruck mit dem Schwein nicht",
       "Er macht absichtlich einen Witz",
       "Er hat die Bestellung verwechselt",
       "Er will die Chefin korrigieren"
      ],
      "Er macht absichtlich einen Witz"
     ]
    ],
    "vf": [
     [
      "Der Koch benutzt Pauls Ausdruck jetzt auch.",
      "richtig",
      "Der Koch sagt das jetzt auch. Heute Nachmittag hat er gerufen: «Hört auf, den Kühlschrank zu streicheln, die Gäste warten!»"
     ],
     [
      "Paul wollte Nico mit dem Ausdruck helfen.",
      "falsch",
      "Das war doch nur Spaß!"
     ],
     [
      "Der Kritiker hat gut über das Restaurant geschrieben.",
      "steht nicht im Text"
     ],
     [
      "Der Kritiker hat zweimal Nachtisch bestellt.",
      "richtig",
      "Er hat zweimal Nachtisch bestellt."
     ],
     [
      "Nico wohnt seit einem Jahr in Deutschland.",
      "steht nicht im Text"
     ]
    ],
    "citas": {
     "questions": [
      "Das war doch nur Spaß! Ich dachte, er merkt das sofort.",
      "Und dann hat sie gefragt, ob ich müde bin.",
      "Zweimal falle ich nicht darauf rein. Das hast du jetzt auch erfunden.",
      "Man drückt doch die eigenen, Nico!",
      "Das war Absicht! Das mit dem Schwein kannte ich schon lange."
     ],
     "vf": [
      "Der Koch sagt das jetzt auch. Heute Nachmittag hat er gerufen: «Hört auf, den Kühlschrank zu streicheln, die Gäste warten!»",
      "Das war doch nur Spaß!",
      "",
      "Er hat zweimal Nachtisch bestellt.",
      ""
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "mencionar la columna",
      [
       "kolumne",
       "leipzig"
      ]
     ],
     [
      "explicar modismos",
      [
       "wörtlich",
       "bedeutet",
       "heißt"
      ]
     ],
     [
      "avisar de un error",
      [
       "aufpassen",
       "vorsicht",
       "pass auf"
      ]
     ],
     [
      "darle ánimo",
      [
       "keine angst",
       "mut",
       "du schaffst"
      ]
     ]
    ],
    "genre": "mail_informell",
    "title": "Und wie sagt man das bei euch?",
    "fonte": "lettura",
    "min": 176,
    "max": 236,
    "t": "Ein deutscher Freund lernt Spanisch und zieht nach Buenos Aires. Schreib ihm eine Mail: Erzähl kurz von der Kolumne, erklär ihm zwei oder drei Redewendungen aus deinem Land (was sie wörtlich heißen und was sie bedeuten), warne ihn vor einem Fehler und mach ihm Mut.",
    "es": "Mail a un amigo alemán que se va a Buenos Aires: contale de la columna, explicale dos o tres modismos nuestros (literal y sentido), avisale de un error típico y dale ánimo. Registro informal.",
    "model": "Lieber Jonas,\n\ndu ziehst also wirklich nach Buenos Aires! Ich habe gerade eine Kolumne gelesen, die perfekt zu dir passt. Ein Argentinier erzählt darin, wie er in Leipzig nur Bahnhof verstanden hat. Bei dir wird es umgekehrt sein, deshalb bekommst du von mir eine kleine Einführung.\n\nWenn jemand sagt, etwas sei «un quilombo», dann herrscht dort Chaos. Das wirst du oft hören, zum Beispiel über den Verkehr. «Estar al horno» heißt wörtlich «im Ofen sein» und bedeutet, dass man große Probleme hat. Und wenn dir ein Kollege «Ponete las pilas» zuruft, sollst du keine Batterien kaufen: Du sollst dich endlich anstrengen.\n\nPass auf mit dem ersten Ausdruck! Unter Freunden benutzt ihn jeder, aber in einem Bewerbungsgespräch wäre er so unpassend wie «Das ist mir wurst» bei einer alten Dame. Hör am Anfang lieber genau zu, wer was zu wem sagt.\n\nUnd hab keine Angst vor Fehlern. Die Leute werden lachen, aber freundlich, und meistens bekommst du danach einen Mate. Ich habe in Deutschland monatelang falsche Sachen gesagt, und die besten Freundschaften haben genau so angefangen.\n\nÜbrigens: Zieh dich warm an, wenn du im Juli ankommst. Das meine ich ausnahmsweise wörtlich.\n\nSchreib mir, sobald du da bist!\nDein Tomás"
   },
   "breve": {
    "title": "Das Rätsel der Woche",
    "genre": "Gewinnspiel im Radio",
    "es": "Una locutora cuenta una historia que esconde un modismo y explica cómo participar del sorteo.",
    "speaker": "Moderatorin",
    "voice": 1,
    "text": [
     "Und hier kommt es wieder, unser Rätsel der Woche! Heute suchen wir eine Redewendung. Ich erzähle Ihnen eine kleine Geschichte, und Sie rufen an.",
     "Also: Herr Lehmann fragt seine Frau, ob sie das neue Sofa bezahlt hat. Sie redet über das Wetter, über die Nachbarn und über die Farbe des Sofas. Nur eine Antwort gibt sie ihm nicht. Was macht Frau Lehmann? Kleine Hilfe: Es ist heiß, und man isst es mit dem Löffel.",
     "Anrufen können Sie bis Freitag, zwölf Uhr. Unter allen richtigen Antworten verlosen wir zwei Karten für das Kabarett am achtundzwanzigsten Mai. Außerdem bekommen die ersten zehn Anrufer ein Kochbuch, ganz egal, was sie antworten.",
     "Die Lösung der letzten Woche war übrigens: den Nagel auf den Kopf treffen. Gewusst haben es dreiundsechzig Hörerinnen und Hörer, gewonnen hat Frau Petersen aus Kiel. Herzlichen Glückwunsch!"
    ],
    "tabella": [
     [
      "Letzter Tag zum Anrufen",
      "Freitag",
      [
       "bis Freitag",
       "freitags"
      ]
     ],
     [
      "Datum des Kabaretts",
      "28. Mai",
      [
       "achtundzwanzigster Mai",
       "achtundzwanzigsten Mai",
       "28.5."
      ]
     ],
     [
      "Geschenk für die ersten zehn Anrufer",
      "Kochbuch",
      [
       "ein Kochbuch",
       "das Kochbuch"
      ]
     ],
     [
      "Richtige Antworten letzte Woche",
      "63",
      [
       "dreiundsechzig"
      ]
     ],
     [
      "Wohnort der Gewinnerin",
      "Kiel",
      [
       "aus Kiel",
       "in Kiel"
      ]
     ]
    ],
    "info": [
     [
      "Frau Lehmann beantwortet die Frage ihres Mannes nicht.",
      true
     ],
     [
      "Frau Lehmann hat das Sofa schon bezahlt.",
      false
     ],
     [
      "Zu gewinnen gibt es zwei Karten für das Kabarett.",
      true
     ],
     [
      "Die Antwort muss man mit der Post schicken.",
      false
     ],
     [
      "Das Kochbuch bekommt man auch mit einer falschen Antwort.",
      true
     ],
     [
      "Letzte Woche kannte niemand die Lösung.",
      false
     ]
    ],
    "gloss": {
     "Rätsel": "adivinanza",
     "Redewendung": "modismo",
     "verlosen": "sorteamos",
     "Kabarett": "espectáculo de humor político",
     "Kleine Hilfe": "una pista (la respuesta: um den heißen Brei herumreden, irse por las ramas)",
     "den Nagel auf den Kopf treffen": "dar en el clavo"
    },
    "citas": {
     "tabella": [
      "Anrufen können Sie bis Freitag, zwölf Uhr.",
      "Unter allen richtigen Antworten verlosen wir zwei Karten für das Kabarett am achtundzwanzigsten Mai.",
      "Außerdem bekommen die ersten zehn Anrufer ein Kochbuch, ganz egal, was sie antworten.",
      "Gewusst haben es dreiundsechzig Hörerinnen und Hörer, gewonnen hat Frau Petersen aus Kiel.",
      "Gewusst haben es dreiundsechzig Hörerinnen und Hörer, gewonnen hat Frau Petersen aus Kiel."
     ],
     "info": [
      "Nur eine Antwort gibt sie ihm nicht.",
      "",
      "Unter allen richtigen Antworten verlosen wir zwei Karten für das Kabarett am achtundzwanzigsten Mai.",
      "Anrufen können Sie bis Freitag, zwölf Uhr.",
      "Außerdem bekommen die ersten zehn Anrufer ein Kochbuch, ganz egal, was sie antworten.",
      "Gewusst haben es dreiundsechzig Hörerinnen und Hörer, gewonnen hat Frau Petersen aus Kiel."
     ]
    }
   }
  },
  {
   "week": 45,
   "level": "C1",
   "fuente": "w-45",
   "ascolto": {
    "title": "Die Akte Gartenzwerg",
    "genre": "Telefongespräch mit einem Verein",
    "es": "El socio de un club de huertas se enteró de que el club lleva un cuaderno sobre él. Llama a la secretaria para pedir, muy formalmente, que se lo muestren.",
    "speakers": [
     "Herr Pfeiffer, Gartenbesitzer",
     "Frau Lindner, Schriftführerin"
    ],
    "sexes": [
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "Guten Tag, Frau Lindner. Pfeiffer hier, Garten siebenundzwanzig. Ich möchte hiermit Einsicht in meine Akte beantragen."
     ],
     [
      "B",
      "Guten Tag, Herr Pfeiffer. In welche Akte denn, bitte?"
     ],
     [
      "A",
      "In die, von der mir der Kassenwart gestern beim dritten Bier erzählt hat."
     ],
     [
      "B",
      "Ach so. Die. Also, eine Akte würde ich das nicht nennen. Das ist eher ein Heft."
     ],
     [
      "A",
      "Frau Lindner, steht mein Name auf dem Heft?"
     ],
     [
      "B",
      "Na ja, schon."
     ],
     [
      "A",
      "Dann ist es eine Akte. Und ich habe ein Recht darauf, zu erfahren, was darin steht. Ich bitte Sie, mir die Einträge vorzulesen."
     ],
     [
      "B",
      "Am Telefon? Eigentlich müssten Sie das schriftlich beantragen. Aber gut, weil Sie es sind. Moment, meine Brille. So. «Zwölfter Mai. Hecke einen Meter zweiundvierzig hoch. Erlaubt sind ein Meter fünfundzwanzig.»"
     ],
     [
      "A",
      "Das ist falsch."
     ],
     [
      "B",
      "Der Vorstand hat gemessen."
     ],
     [
      "A",
      "Dann hat der Vorstand im Loch gestanden. Vom Weg aus gemessen sind es ein Meter dreißig. Ich bitte Sie, das zu korrigieren."
     ],
     [
      "B",
      "Streichen darf ich nichts, ich kann es nur ergänzen. Ich schreibe also dazu: «Herr Pfeiffer ist anderer Meinung.»"
     ],
     [
      "A",
      "Einverstanden. Weiter."
     ],
     [
      "B",
      "«Dritter Juni. Besuch bis nach Mitternacht. Es wurde gesungen.»"
     ],
     [
      "A",
      "Das war mein sechzigster Geburtstag! Sie waren doch selbst da!"
     ],
     [
      "B",
      "Ja, das steht hier auch. «Anwesend: der gesamte Vorstand.»"
     ],
     [
      "A",
      "Das darf ja wohl nicht wahr sein. Und steht da auch, wer gesungen hat?"
     ],
     [
      "B",
      "Das wurde nicht notiert."
     ],
     [
      "A",
      "Sie haben gesungen, Frau Lindner. Dreimal dasselbe Lied."
     ],
     [
      "B",
      "Herr Pfeiffer, das gehört nun wirklich nicht in die Akte."
     ],
     [
      "A",
      "Eben! Da gehört so einiges nicht hinein. Was kommt noch?"
     ],
     [
      "B",
      "«Zwanzigster Juli. Gartenzwerg Nummer fünf aufgestellt. Zweck unbekannt.»"
     ],
     [
      "A",
      "Zweck unbekannt? Ein Gartenzwerg braucht doch keinen Zweck!"
     ],
     [
      "B",
      "Moment, das Nächste habe ich noch. «Vierter August. Herr Pfeiffer mäht den Rasen. Sonntag, dreizehn Uhr zehn.»"
     ],
     [
      "A",
      "Das war nicht ich, das war mein Schwager! Ich war an dem Tag an der Nordsee, das kann ich beweisen."
     ],
     [
      "B",
      "Dann ergänze ich: «Schwager.»"
     ],
     [
      "A",
      "Aber noch einmal zu dem Zwerg. Warum hat mich denn niemand gefragt?"
     ],
     [
      "B",
      "Ja, warum eigentlich nicht? Wissen Sie, diese Hefte gibt es schon seit fünfzig Jahren. Jeder Schriftführer hat sie von seinem Vorgänger bekommen und einfach weitergeschrieben. Ich auch. Ehrlich gesagt habe ich mich nie gefragt, wozu."
     ],
     [
      "A",
      "Gibt es denn so ein Heft über jeden Garten?"
     ],
     [
      "B",
      "Über alle zweiundsechzig."
     ],
     [
      "A",
      "Und wo liegen die alle?"
     ],
     [
      "B",
      "In meiner Küche, im Schrank neben dem Mehl. Der ist abgeschlossen, Herr Pfeiffer. Meistens."
     ],
     [
      "A",
      "Gibt es denn auch eins über Ihren Garten?"
     ],
     [
      "B",
      "Über meinen auch. Da steht nur: «Keine besonderen Vorfälle.»"
     ],
     [
      "A",
      "Und wer hat das geschrieben?"
     ],
     [
      "B",
      "Na ja… das habe ich selbst geschrieben."
     ],
     [
      "A",
      "Soso. Frau Lindner, dann mache ich Ihnen einen Vorschlag. Sie senden mir bis Ende der Woche eine Kopie zu. Und bei der nächsten Versammlung beantrage ich, dass jeder sein Heft mit nach Hause nehmen darf. Und dass danach keiner mehr mitschreibt."
     ],
     [
      "B",
      "Diesen Antrag müssten Sie bis zum fünfzehnten einreichen. Schriftlich, in zwei Exemplaren."
     ],
     [
      "A",
      "Selbstverständlich. Und was passiert dann mit meinem Antrag?"
     ],
     [
      "B",
      "Der kommt in Ihre Akte."
     ]
    ],
    "gloss": {
     "Einsicht": "(Einsicht in die Akte beantragen) pedir ver el expediente",
     "Kassenwart": "tesorero (de un club)",
     "Schriftführer": "secretario (el que lleva las actas de un club)",
     "Einträge": "anotaciones",
     "Hecke": "cerco vivo, ligustrina",
     "Vorstand": "comisión directiva",
     "ergänzen": "agregar, completar",
     "anwesend": "presente(s)",
     "gesamte": "entero, en pleno",
     "Gartenzwerg": "enanito de jardín",
     "Zweck": "finalidad, para qué",
     "Vorgänger": "antecesor",
     "Vorfälle": "incidentes, novedades",
     "Versammlung": "asamblea",
     "einreichen": "presentar (un escrito)",
     "Exemplaren": "(in zwei Exemplaren) por duplicado"
    },
    "questions": [
     [
      "Woher weiß Herr Pfeiffer von dem Heft?",
      [
       "Frau Lindner hat ihm einen Brief geschrieben",
       "Es lag offen auf dem Tisch des Vorstands",
       "Er hat es bei der Versammlung gesehen",
       "Der Kassenwart hat ihm davon erzählt"
      ],
      "Der Kassenwart hat ihm davon erzählt"
     ],
     [
      "Was geschieht mit dem Eintrag über die Hecke?",
      [
       "Er bleibt stehen und wird ergänzt",
       "Er wird sofort aus dem Heft gestrichen",
       "Der Vorstand misst am nächsten Tag noch einmal",
       "Herr Pfeiffer muss die Hecke schneiden"
      ],
      "Er bleibt stehen und wird ergänzt"
     ],
     [
      "Warum ärgert ihn der Eintrag vom dritten Juni?",
      [
       "Das Datum des Festes stimmt nicht",
       "Der Vorstand hat selbst mitgefeiert",
       "Er war an diesem Abend gar nicht im Garten",
       "Sein Name ist falsch geschrieben"
      ],
      "Der Vorstand hat selbst mitgefeiert"
     ],
     [
      "Warum hat Frau Lindner die Hefte weitergeführt?",
      [
       "Das Gesetz verlangt es von jedem Verein",
       "Es gab früher viele Diebstähle",
       "Man hat es eben immer so gemacht",
       "Die Mitglieder haben sie darum gebeten"
      ],
      "Man hat es eben immer so gemacht"
     ],
     [
      "Was ist an Frau Lindners eigenem Heft komisch?",
      [
       "Es ist viel dicker als alle anderen Hefte",
       "Sie hat es schon vor Jahren verloren",
       "Darin geht es fast nur um ihre Lieder",
       "Den Eintrag hat sie selbst geschrieben"
      ],
      "Den Eintrag hat sie selbst geschrieben"
     ]
    ],
    "vf": [
     [
      "Frau Lindner liest ihm die Einträge am Telefon vor.",
      "richtig",
      "Ich bitte Sie, mir die Einträge vorzulesen. […] Aber gut, weil Sie es sind."
     ],
     [
      "Die Hefte gibt es erst seit ein paar Jahren.",
      "falsch",
      "diese Hefte gibt es schon seit fünfzig Jahren"
     ],
     [
      "Herr Pfeiffer möchte eine Kopie seines Heftes haben.",
      "richtig",
      "Sie senden mir bis Ende der Woche eine Kopie zu."
     ],
     [
      "Herr Pfeiffer hat sich schon einmal über einen Nachbarn beschwert.",
      "steht nicht im Text"
     ],
     [
      "Der Verein hat über jeden Garten ein Heft.",
      "richtig",
      "Über alle zweiundsechzig."
     ]
    ],
    "citas": {
     "questions": [
      "In die, von der mir der Kassenwart gestern beim dritten Bier erzählt hat.",
      "Streichen darf ich nichts, ich kann es nur ergänzen.",
      "Sie waren doch selbst da!",
      "Jeder Schriftführer hat sie von seinem Vorgänger bekommen und einfach weitergeschrieben. Ich auch. Ehrlich gesagt habe ich mich nie gefragt, wozu.",
      "das habe ich selbst geschrieben."
     ],
     "vf": [
      "Ich bitte Sie, mir die Einträge vorzulesen. […] Aber gut, weil Sie es sind.",
      "diese Hefte gibt es schon seit fünfzig Jahren",
      "Sie senden mir bis Ende der Woche eine Kopie zu.",
      "",
      "Über alle zweiundsechzig."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "pedir los datos",
      [
       "beantrage",
       "einsicht"
      ]
     ],
     [
      "tres preguntas concretas",
      [
       "erstens",
       "seit wann",
       "welche daten"
      ]
     ],
     [
      "el plazo",
      [
       "bis zum",
       "frist",
       "innerhalb"
      ]
     ],
     [
      "pedir confirmación",
      [
       "bestätig",
       "eingang"
      ]
     ]
    ],
    "genre": "formeller_brief",
    "title": "Einsicht in meine Daten",
    "fonte": "lettura",
    "min": 179,
    "max": 239,
    "t": "Du hast erfahren, dass eine Behörde oder eine Firma viele Daten über dich gespeichert hat. Schreib einen formellen Brief: Beantrage Einsicht, nenn das Recht oder das Interesse, auf das du dich berufst, stell drei konkrete Fragen, setz eine Frist und bitte um eine Bestätigung.",
    "es": "Carta formal: pedís ver los datos que guardaron sobre vos, en qué te apoyás, tres preguntas concretas, un plazo y un acuse de recibo. Usá *beantragen, mitteilen, erhalten, umgehend*.",
    "model": "Betreff: Antrag auf Einsicht in meine gespeicherten Daten\n\nSehr geehrte Damen und Herren,\n\nseit 2019 bin ich Kundin Ihres Unternehmens. Vor Kurzem habe ich der Presse entnommen, dass Sie auch nach dem Ende eines Vertrags Daten Ihrer Kunden speichern. Hiermit beantrage ich daher Einsicht in alle Informationen, die Sie über mich besitzen. Ich berufe mich dabei auf mein gesetzliches Recht auf Auskunft.\n\nInsbesondere bitte ich Sie, mir Folgendes mitzuteilen: Erstens, welche Daten über mich gespeichert sind und seit wann. Zweitens, zu welchem Zweck sie verwendet werden. Drittens, ob und an wen sie weitergegeben wurden.\n\nSollten einzelne Angaben falsch sein, behalte ich mir vor, ihre Korrektur zu verlangen. Daten, die für den Vertrag nicht mehr notwendig sind, bitte ich zu löschen und mir die Löschung schriftlich zu bestätigen.\n\nIhre Antwort erwarte ich innerhalb eines Monats, spätestens jedoch bis zum 15. Juni. Eine Kopie meines Ausweises liegt diesem Schreiben bei. Bitte bestätigen Sie mir umgehend den Eingang meines Antrags.\n\nFalls für die Bearbeitung weitere Unterlagen erforderlich sind, stehe ich Ihnen gern zur Verfügung.\n\nVielen Dank im Voraus für Ihre Mühe.\n\nMit freundlichen Grüßen\nFlorencia Aguirre"
   },
   "breve": {
    "title": "Nachricht vom Stadtarchiv",
    "genre": "förmliche Nachricht auf der Mailbox",
    "es": "Una empleada del archivo municipal deja un mensaje formal: encontró el expediente que pidió el señor Amsler y le da un turno.",
    "speaker": "Frau Keller, Stadtarchiv",
    "voice": 1,
    "text": [
     "Guten Tag, Herr Amsler, hier spricht Keller vom Stadtarchiv. Ich beziehe mich auf Ihr Schreiben vom vierten März, in dem Sie Einsicht in die Akte Ihres Großvaters beantragt haben.",
     "Ich freue mich, Ihnen mitteilen zu können, dass wir die Akte gefunden haben. Sie umfasst einhundertsechsunddreißig Seiten. Zwei Blätter dürfen wir Ihnen leider nicht zeigen, da dort andere Personen genannt werden.",
     "Sie können die Akte am achtzehnten März ab zehn Uhr im Lesesaal einsehen. Bitte bringen Sie Ihren Ausweis und die Geburtsurkunde Ihres Vaters mit. Die Einsicht ist kostenlos, für jede Kopie berechnen wir dreißig Cent.",
     "Sollten Sie verhindert sein, so bitte ich Sie, den Termin bis spätestens Freitag abzusagen. Sie erreichen mich vormittags unter der Durchwahl vierundfünfzig. Vielen Dank und auf Wiederhören."
    ],
    "tabella": [
     [
      "Herr Amsler hat geschrieben am",
      "4. März",
      [
       "vierter März",
       "vierten März",
       "4.3."
      ]
     ],
     [
      "Zahl der Seiten",
      "136",
      [
       "einhundertsechsunddreißig",
       "hundertsechsunddreißig"
      ]
     ],
     [
      "Termin im Lesesaal am",
      "18. März",
      [
       "achtzehnter März",
       "achtzehnten März",
       "18.3."
      ]
     ],
     [
      "Preis pro Kopie (Cent)",
      "30",
      [
       "dreißig",
       "30 Cent",
       "dreißig Cent",
       "0,30"
      ]
     ],
     [
      "Durchwahl von Frau Keller",
      "54",
      [
       "vierundfünfzig"
      ]
     ]
    ],
    "info": [
     [
      "Es geht um die Akte des Großvaters.",
      true
     ],
     [
      "Frau Keller schickt die Akte mit der Post.",
      false
     ],
     [
      "Einen Teil der Akte darf Herr Amsler nicht sehen.",
      true
     ],
     [
      "Für die Einsicht muss man etwas bezahlen.",
      false
     ],
     [
      "Frau Keller ist nur nachmittags zu erreichen.",
      false
     ],
     [
      "Herr Amsler soll einen Ausweis mitbringen.",
      true
     ]
    ],
    "gloss": {
     "beziehe mich auf": "(sich beziehen auf) hacer referencia a",
     "umfasst": "abarca, tiene",
     "einsehen": "consultar (un documento)",
     "Geburtsurkunde": "partida de nacimiento",
     "verhindert": "(verhindert sein) no poder ir",
     "Durchwahl": "interno (del teléfono)"
    },
    "citas": {
     "tabella": [
      "Ich beziehe mich auf Ihr Schreiben vom vierten März, in dem Sie Einsicht in die Akte Ihres Großvaters beantragt haben.",
      "Sie umfasst einhundertsechsunddreißig Seiten.",
      "Sie können die Akte am achtzehnten März ab zehn Uhr im Lesesaal einsehen.",
      "Die Einsicht ist kostenlos, für jede Kopie berechnen wir dreißig Cent.",
      "Sie erreichen mich vormittags unter der Durchwahl vierundfünfzig."
     ],
     "info": [
      "Ich beziehe mich auf Ihr Schreiben vom vierten März, in dem Sie Einsicht in die Akte Ihres Großvaters beantragt haben.",
      "Sie können die Akte am achtzehnten März ab zehn Uhr im Lesesaal einsehen.",
      "Zwei Blätter dürfen wir Ihnen leider nicht zeigen, da dort andere Personen genannt werden.",
      "Die Einsicht ist kostenlos, für jede Kopie berechnen wir dreißig Cent.",
      "Sie erreichen mich vormittags unter der Durchwahl vierundfünfzig.",
      "Bitte bringen Sie Ihren Ausweis und die Geburtsurkunde Ihres Vaters mit."
     ]
    }
   }
  },
  {
   "week": 46,
   "level": "C1",
   "lettura": {
    "title": "Das ist doch nur ein Wort",
    "emoji": "🗨️",
    "genre": "Sprachglosse",
    "grammar": "partículas modales: doch, ja, halt, eben, mal, denn, wohl",
    "text": "Es gibt Wörter, die im Wörterbuch viel Platz brauchen und trotzdem nichts bedeuten. Zumindest sagen das die Leute, die sie jeden Tag benutzen. Fragen Sie einen Deutschen, was «doch» heißt. Er wird überlegen, die Hände heben und schließlich sagen: «Das sagt man halt so.» Damit hat er Ihnen, ohne es zu merken, gleich noch eines geschenkt.\n\nDie Schule hat diese Wörtchen lange verachtet. «Flickwörter» nannte man sie oder, noch unfreundlicher, «Läuse im Pelz der Sprache». Wer gut schreiben wollte, sollte sie sich abgewöhnen. In einem Vertrag haben sie auch wirklich nichts verloren. «Der Mieter zahlt ja wohl am Ersten» würde vor Gericht kaum bestehen. Aber versuchen Sie einmal, einen Tag lang ohne sie zu sprechen. Sie klingen dann nicht klarer, sondern wütend.\n\nNehmen wir einen einfachen Satz: «Komm her.» Das ist ein Befehl, wie man ihn einem Hund gibt. «Komm mal her» ist schon eine Bitte. «Komm doch her» ist eine Einladung, und zwar an jemanden, der zögert. «Komm halt her» heißt, dass man des Diskutierens müde ist. Die Handlung ist jedes Mal dieselbe: Einer steht dort und soll hier stehen. Was sich ändert, ist das, was zwischen den beiden geschieht. Diese Wörter sagen nichts über die Welt. Sie sagen etwas über uns.\n\nBesonders fein arbeitet das kleine «ja». «Du bist ja nass» sagt niemand, um den anderen zu informieren; der weiß es selbst am besten. Man zeigt damit, dass man es gerade erst bemerkt. «Das weißt du ja» dagegen macht den anderen zum Verbündeten: Wir beide kennen die Sache, wir müssen nicht darüber streiten. Politiker lieben dieses «ja» aus gutem Grund. «Wir haben ja alle gesehen, wohin das führt» klingt nach gemeinsamem Wissen. Oft hat es aber keiner gesehen. Man hört das Wörtchen kaum, und schon hat man zugestimmt.\n\nUnd «doch»? Es ist der kleinste Widerspruch der deutschen Sprache. Allein stehend antwortet es auf ein Nein und erspart uns einen ganzen Satz. Das Spanische und das Englische müssen dafür Umwege gehen. Mitten im Satz ist es höflicher, aber nicht harmlos. «Das habe ich dir doch gesagt» enthält eine ganze Familiengeschichte. Übersetzen lässt es sich nicht mit einem Wort, höchstens mit einem Seufzer.\n\nWer Deutsch lernt, bekommt diese Dinge selten erklärt. Man lernt sechs Zeiten und vier Fälle, und dann sitzt man am Küchentisch einer Wohngemeinschaft und wundert sich, warum die eigenen Sätze, obwohl sie fehlerfrei sind, so kalt auf dem Tisch liegen. Eine Bekannte aus Montevideo erzählte mir, sie habe ihre Mitbewohner monatelang gefragt: «Was machst du?» Alle hätten sich verteidigt. Dann habe sie angefangen, «Was machst du denn?» zu sagen, und plötzlich hätten die Leute erzählt. Vier Buchstaben, und aus dem Verhör war ein Gespräch geworden.\n\nMan sollte freilich nicht übertreiben. Wer in jeden Satz drei davon streut, redet nicht wie ein Einheimischer, sondern wie ein schlechter Schauspieler, der einen Einheimischen spielt. Es ist wie mit dem Salz: Man bemerkt es erst, wenn es fehlt oder wenn es zu viel ist. Am besten hört man eine Weile zu und stiehlt sich zuerst ein einziges. Ich würde «mal» empfehlen. Es ist klein, es ist freundlich, und es passt fast überall.\n\nUnd sollte Ihnen jemand erklären, das seien doch nur Füllwörter, dann widersprechen Sie ruhig. Sie brauchen dafür nur eine Silbe. Sie kennen sie ja jetzt.",
    "gloss": {
     "wörtchen": "palabritas",
     "verachtet": "despreciado",
     "flickwörter": "palabras de relleno («de remiendo»)",
     "läuse": "piojos",
     "pelz": "piel, pelaje",
     "abgewöhnen": "(sich abgewöhnen) sacarse la costumbre",
     "bestehen": "(vor Gericht bestehen) sostenerse ante un tribunal",
     "wütend": "furioso",
     "befehl": "orden",
     "zögert": "duda",
     "handlung": "acción",
     "nass": "mojado",
     "verbündeten": "aliado",
     "zugestimmt": "asentido",
     "widerspruch": "contradicción",
     "erspart": "ahorra",
     "umwege": "rodeos",
     "harmlos": "inofensivo",
     "enthält": "contiene",
     "seufzer": "suspiro",
     "fälle": "casos",
     "wohngemeinschaft": "departamento compartido",
     "fehlerfrei": "sin errores",
     "mitbewohner": "compañeros de departamento",
     "verteidigt": "defendido",
     "verhör": "interrogatorio",
     "freilich": "claro que",
     "streut": "espolvorea",
     "einheimischer": "uno del lugar",
     "stiehlt": "roba",
     "füllwörter": "palabras de relleno",
     "silbe": "sílaba"
    },
    "questions": [
     [
      "Was ist die Hauptthese des Textes?",
      [
       "Die Partikeln haben in jeder anderen Sprache ein genaues Gegenstück",
       "Die Partikeln regeln die Beziehung zwischen den Sprechern",
       "Die Partikeln sind nur in Verträgen nützlich",
       "Die Partikeln sollte man besser vermeiden"
      ],
      "Die Partikeln regeln die Beziehung zwischen den Sprechern"
     ],
     [
      "Was bewirkt «Komm halt her» im Unterschied zu «Komm doch her»?",
      [
       "Es klingt sehr förmlich",
       "Es klingt nach einer Einladung",
       "Es klingt nach einer Frage",
       "Es klingt nach Ungeduld"
      ],
      "Es klingt nach Ungeduld"
     ],
     [
      "Warum benutzen Politiker laut Text gern das Wort «ja»?",
      [
       "Es ist besonders höflich",
       "Es klingt nach einer Antwort",
       "Es lässt eine Behauptung wie bekannt erscheinen",
       "Es macht lange Sätze kürzer und leichter zu verstehen"
      ],
      "Es lässt eine Behauptung wie bekannt erscheinen"
     ],
     [
      "Was hat die Bekannte aus Montevideo entdeckt?",
      [
       "Ihre Mitbewohner mochten überhaupt keine Fragen",
       "Man darf nicht nach der Arbeit fragen",
       "Sie machte zu viele Fehler",
       "Mit einem Wort werden Fragen freundlicher"
      ],
      "Mit einem Wort werden Fragen freundlicher"
     ],
     [
      "Welchen Rat gibt der Text den Lernenden?",
      [
       "Drei Partikeln pro Satz benutzen",
       "Die Partikeln auswendig lernen",
       "Nur mit Einheimischen sprechen",
       "Mit einer einzigen Partikel anfangen"
      ],
      "Mit einer einzigen Partikel anfangen"
     ]
    ],
    "vf": [
     [
      "In einem Vertrag sind Modalpartikeln fehl am Platz.",
      "richtig"
     ],
     [
      "«Du bist ja nass» soll den anderen informieren.",
      "falsch",
      "sagt niemand, um den anderen zu informieren"
     ],
     [
      "«Doch» lässt sich leicht mit einem spanischen Wort übersetzen.",
      "falsch",
      "Übersetzen lässt es sich nicht mit einem Wort"
     ],
     [
      "Der Autor unterrichtet selbst Deutsch.",
      "steht nicht im Text"
     ],
     [
      "Zu viele Partikeln wirken unnatürlich.",
      "richtig"
     ]
    ],
    "hunt": {
     "label": "Tocá las partículas (doch, halt, ja, wohl, mal, denn)",
     "targets": [
      "doch",
      "halt",
      "ja",
      "wohl",
      "mal",
      "denn"
     ]
    }
   },
   "ascolto": {
    "title": "Noch mal, aber mit «doch»",
    "genre": "Aufnahme im Synchronstudio",
    "es": "En un estudio de doblaje, la directora y un actor graban una pelea de pareja. Prueban la misma frase con distintas palabritas, y cada una cambia la escena.",
    "speakers": [
     "Britta, Regisseurin",
     "Jonas, Schauspieler"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "So, Jonas, wir nehmen auf. Szene acht, Küche. Du kommst rein, sie sitzt am Tisch und weint. Und bitte!"
     ],
     [
      "B",
      "«Was ist los?»"
     ],
     [
      "A",
      "Danke. Das war… na ja. Du klingst wie ein Polizist."
     ],
     [
      "B",
      "Das steht aber so im Text: Was ist los, Fragezeichen."
     ],
     [
      "A",
      "Ich weiß, was im Text steht. Versuch mal: Was ist denn los?"
     ],
     [
      "B",
      "«Was ist denn los?» Stimmt, das ist sofort wärmer. Komisch. Eine einzige Silbe."
     ],
     [
      "A",
      "Eben. Mit «denn» interessierst du dich für sie. Ohne «denn» willst du ihren Ausweis sehen. Weiter. Sie sagt: Nichts. Und du?"
     ],
     [
      "B",
      "«Du weinst.»"
     ],
     [
      "A",
      "Das weiß sie doch selbst, Jonas."
     ],
     [
      "B",
      "Also dann: «Du weinst ja!»"
     ],
     [
      "A",
      "Genau. Jetzt hast du es gerade erst gemerkt. Schön. Nächster Satz."
     ],
     [
      "B",
      "«Setz dich.» Moment, sie sitzt ja schon."
     ],
     [
      "A",
      "Oh. Da hat wohl jemand beim Übersetzen geschlafen. Im Bild setzt du dich hin. Sag doch einfach: Ich setz mich mal zu dir."
     ],
     [
      "B",
      "«Ich setz mich mal zu dir.» Gefällt mir. Das klingt so leicht, als wäre gar nichts passiert."
     ],
     [
      "A",
      "Dafür ist «mal» ja da. So, und jetzt wird es schwierig. Sie sagt: Du hast mir nie etwas davon erzählt. Und du antwortest."
     ],
     [
      "B",
      "«Das habe ich dir gesagt.»"
     ],
     [
      "A",
      "Wann hat er es ihr denn gesagt?"
     ],
     [
      "B",
      "In Szene drei, am Bahnhof. Sie hat nicht zugehört."
     ],
     [
      "A",
      "Dann fehlt da etwas. Er ist verletzt, aber er schreit nicht."
     ],
     [
      "B",
      "«Das habe ich dir doch gesagt.»"
     ],
     [
      "A",
      "Oh. Jetzt bekomme ich Gänsehaut. Da ist ja die ganze Ehe drin."
     ],
     [
      "B",
      "Könnte ich auch sagen: «Das habe ich dir eben gesagt»?"
     ],
     [
      "A",
      "Nein, bloß nicht. Dann denken alle, er hat es ihr vor zwei Minuten gesagt."
     ],
     [
      "B",
      "Stimmt. Und «halt»?"
     ],
     [
      "A",
      "«Das habe ich dir halt gesagt»? Da zuckt er mit den Schultern. Das ist ein anderer Mann, und der Film ist nach zehn Minuten zu Ende."
     ],
     [
      "B",
      "Okay, okay, «doch». Und wie viele davon darf ich nehmen? «Das habe ich dir ja doch wohl schon mal gesagt»?"
     ],
     [
      "A",
      "Jetzt spinnst du. Eins pro Satz, höchstens zwei. Außerdem haben wir ein Problem: Der Schauspieler im Bild macht nach anderthalb Sekunden den Mund zu. Mehr als sieben Silben passen da nicht rein."
     ],
     [
      "B",
      "«Das hab ich dir doch gesagt.» Sieben."
     ],
     [
      "A",
      "Perfekt. Das nehmen wir."
     ],
     [
      "B",
      "Komisch. Diesen Satz höre ich zu Hause mindestens einmal am Tag."
     ],
     [
      "A",
      "Und wie klingt er da?"
     ],
     [
      "B",
      "Länger. Da reichen sieben Silben nicht."
     ],
     [
      "A",
      "Siehst du, dann hast du ja genug Übung."
     ],
     [
      "B",
      "Und was antwortet sie darauf?"
     ],
     [
      "A",
      "Gar nichts. Sie steht auf und geht zur Tür, und du rufst: Bleib hier."
     ],
     [
      "B",
      "Lass mich raten: «Bleib hier» ist ein Befehl, da fehlt auch etwas."
     ],
     [
      "A",
      "Du lernst ja schnell."
     ],
     [
      "B",
      "«Bleib doch hier.» Nein. «Bleib halt hier.» Auch nicht, das klingt ja, als wäre es ihm egal. Weißt du was? Ich glaube, hier würde er gar nichts einsetzen. Er hat Angst."
     ],
     [
      "A",
      "Mach mal."
     ],
     [
      "B",
      "«Bleib hier.»"
     ],
     [
      "A",
      "Gekauft. Siehst du, manchmal ist das beste kleine Wort eben keins. Zehn Minuten Pause, und dann machen wir den Streit mit der Schwiegermutter."
     ],
     [
      "B",
      "Oh. Da brauche ich ja alle auf einmal."
     ]
    ],
    "gloss": {
     "Silbe": "sílaba",
     "Gänsehaut": "piel de gallina",
     "Ehe": "matrimonio",
     "bloß": "(bloß nicht) ni se te ocurra, por nada del mundo",
     "zuckt": "(mit den Schultern zucken) encogerse de hombros",
     "anderthalb": "uno y medio",
     "Befehl": "orden",
     "einsetzen": "poner, meter (una palabra)",
     "gekauft": "(¡gekauft!) ¡comprado!, me convenciste",
     "Schwiegermutter": "suegra",
     "denn": "(en una pregunta) muestra interés: ¿y qué pasó?",
     "ja": "(en medio de la frase) recién me doy cuenta, o: los dos lo sabemos",
     "doch": "(en medio de la frase) pero si… : le recuerda al otro algo que ya sabe",
     "halt": "y bueno, qué se le va a hacer"
    },
    "questions": [
     [
      "Was stört Britta am ersten «Was ist los?»?",
      [
       "Es klingt zu streng",
       "Es klingt zu traurig",
       "Es steht so nicht im Text",
       "Es hat eine Silbe zu viel"
      ],
      "Es klingt zu streng"
     ],
     [
      "Was zeigt der Mann mit «Du weinst ja!»?",
      [
       "Dass er es schon den ganzen Tag weiß",
       "Dass er ihr nicht glaubt",
       "Dass er es gerade erst bemerkt",
       "Dass er sich über sie ärgert"
      ],
      "Dass er es gerade erst bemerkt"
     ],
     [
      "Warum will Britta hier kein «eben»?",
      [
       "Es ist für diese Szene viel zu unhöflich",
       "Man würde an einen Moment kurz davor denken",
       "Das Wort hat eine Silbe mehr, als der Film erlaubt",
       "Jonas spricht es nicht deutlich genug aus"
      ],
      "Man würde an einen Moment kurz davor denken"
     ],
     [
      "Warum dürfen es nur sieben Silben sein?",
      [
       "Lange Sätze versteht das Publikum im Kino schlecht",
       "Die Aufnahme wird sonst zu teuer",
       "Jonas kann nicht so schnell sprechen",
       "Der Satz muss zum Mund im Bild passen"
      ],
      "Der Satz muss zum Mund im Bild passen"
     ],
     [
      "Warum bleibt «Bleib hier» am Ende ohne kleines Wort?",
      [
       "Weil dem Mann die Trennung egal ist",
       "Weil der Mann in diesem Moment Angst hat",
       "Weil kein kleines Wort mehr in die Zeit passt",
       "Weil es Britta von Anfang an so wollte"
      ],
      "Weil der Mann in diesem Moment Angst hat"
     ]
    ],
    "vf": [
     [
      "Der Mann hat es der Frau am Bahnhof gesagt.",
      "richtig",
      "In Szene drei, am Bahnhof."
     ],
     [
      "Britta möchte in jedem Satz möglichst viele kleine Wörter.",
      "falsch",
      "Eins pro Satz, höchstens zwei."
     ],
     [
      "Jonas hat schon in vielen Filmen gesprochen.",
      "steht nicht im Text"
     ],
     [
      "In der Übersetzung gibt es einen Fehler.",
      "richtig",
      "Da hat wohl jemand beim Übersetzen geschlafen."
     ],
     [
      "Am Ende der Szene bleibt die Frau am Tisch sitzen.",
      "falsch",
      "Sie steht auf und geht zur Tür"
     ]
    ],
    "citas": {
     "questions": [
      "Du klingst wie ein Polizist.",
      "Jetzt hast du es gerade erst gemerkt.",
      "Dann denken alle, er hat es ihr vor zwei Minuten gesagt.",
      "Außerdem haben wir ein Problem: Der Schauspieler im Bild macht nach anderthalb Sekunden den Mund zu. Mehr als sieben Silben passen da nicht rein.",
      "Ich glaube, hier würde er gar nichts einsetzen. Er hat Angst."
     ],
     "vf": [
      "In Szene drei, am Bahnhof.",
      "Eins pro Satz, höchstens zwei.",
      "",
      "Da hat wohl jemand beim Übersetzen geschlafen.",
      "Sie steht auf und geht zur Tür"
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "la tesis",
      [
       "partikeln",
       "beziehung"
      ]
     ],
     [
      "los ejemplos",
      [
       "beispiel",
       "«ja»"
      ]
     ],
     [
      "la salvedad",
      [
       "übertreib",
       "sparsam",
       "zu viele"
      ]
     ],
     [
      "el consejo",
      [
       "empfiehlt",
       "rät"
      ]
     ]
    ],
    "genre": "zusammenfassung",
    "title": "Kleine Wörter, große Wirkung",
    "fonte": "lettura",
    "min": 183,
    "max": 243,
    "t": "Schreib eine Zusammenfassung der Glosse für Leute, die sie nicht gelesen haben: die These, wie der Autor sie begründet (mit zwei seiner Beispiele), welche Einschränkung er macht und welchen Rat er gibt. Keine eigene Meinung, eigene Worte.",
    "es": "Resumen de la glosa: la tesis, cómo la justifica (dos de sus ejemplos), la salvedad que hace y el consejo. Sin opinar y con tus palabras. Usá verbos como *meint, zeigt, betont, weist darauf hin*.",
    "model": "In seiner Glosse beschäftigt sich der Autor mit den deutschen Modalpartikeln, also mit kleinen Wörtern wie «doch», «ja» oder «halt». Lange Zeit galten sie als überflüssig, und in der Schule wurde vor ihnen gewarnt. Der Autor ist dagegen der Ansicht, dass sie eine wichtige Aufgabe haben: Sie beschreiben nicht die Wirklichkeit, sondern regeln die Beziehung zwischen den Gesprächspartnern.\n\nUm das zu zeigen, vergleicht er verschiedene Versionen derselben Aufforderung. Je nachdem, welche Partikel man einsetzt, wird aus einem Befehl eine Bitte, eine Einladung oder ein Zeichen von Ungeduld. Ein weiteres Beispiel ist das Wort «ja», mit dem man etwas als allgemein bekannt darstellen kann. Der Autor weist darauf hin, dass dies auch in politischen Reden genutzt wird, um Zustimmung zu gewinnen.\n\nAnschließend geht er auf Menschen ein, die Deutsch lernen. Ihre Sätze seien oft richtig, wirkten aber kühl, weil ihnen diese Wörter fehlen. Als Beleg dient die Geschichte einer Frau aus Uruguay, deren Fragen erst mit «denn» freundlich klangen.\n\nAllerdings warnt der Text davor, zu übertreiben: Wer zu viele Partikeln verwendet, wirkt künstlich. Der Autor empfiehlt deshalb, zuerst genau zuzuhören und dann mit einem einzigen Wort zu beginnen, am besten mit «mal». Abschließend ermuntert er die Leser, der Behauptung zu widersprechen, es handle sich um bloße Füllwörter."
   },
   "breve": {
    "title": "Durchsage: Wir stehen hier halt noch",
    "genre": "Durchsage im Zug",
    "es": "El guarda de un tren parado en medio del campo habla por el altoparlante: por qué no avanzan y qué pasa con las conexiones.",
    "speaker": "Zugbegleiter",
    "voice": 0,
    "text": [
     "Ja, meine Damen und Herren, hier ist noch mal Ihr Zugbegleiter. Sie haben es ja schon gemerkt: Wir stehen. Vor uns ist wohl eine Kuh auf dem Gleis, und die hat es leider nicht eilig.",
     "Im Moment haben wir fünfunddreißig Minuten Verspätung. Den Anschluss nach Erfurt erreichen wir also nicht mehr. Nehmen Sie doch einfach den nächsten Zug, der fährt um neunzehn Uhr zwanzig von Gleis sechs. Der Zug nach Leipzig wartet dagegen auf uns, da müssen Sie also nicht rennen.",
     "Und weil Sie so geduldig sind: Im Bistro, das ist Wagen elf, gibt es den Kaffee jetzt umsonst. Gehen Sie ruhig hin, aber bitte nicht alle auf einmal.",
     "In Wagen vier ist übrigens die Heizung ausgefallen. Wer dort friert, setzt sich eben woanders hin. In Wagen sieben ist noch viel Platz. Ich melde mich dann wieder, sobald die Kuh es sich anders überlegt."
    ],
    "tabella": [
     [
      "Verspätung (Minuten)",
      "35",
      [
       "fünfunddreißig"
      ]
     ],
     [
      "Nächster Zug nach Erfurt um",
      "19:20",
      [
       "19.20",
       "neunzehn Uhr zwanzig",
       "19 Uhr 20"
      ]
     ],
     [
      "Gleis des Zuges nach Erfurt",
      "6",
      [
       "sechs",
       "Gleis 6",
       "Gleis sechs"
      ]
     ],
     [
      "Wagen mit dem Bistro",
      "11",
      [
       "elf",
       "Wagen 11",
       "Wagen elf"
      ]
     ],
     [
      "Wagen ohne Heizung",
      "4",
      [
       "vier",
       "Wagen 4",
       "Wagen vier"
      ]
     ]
    ],
    "info": [
     [
      "Der Zug steht wegen eines Tieres.",
      true
     ],
     [
      "Auch der Zug nach Erfurt wartet.",
      false
     ],
     [
      "Der Kaffee kostet im Moment nichts.",
      true
     ],
     [
      "In Wagen sieben ist alles besetzt.",
      false
     ],
     [
      "Der Zug nach Leipzig wartet.",
      true
     ],
     [
      "In zehn Minuten fährt der Zug weiter.",
      false
     ]
    ],
    "gloss": {
     "Zugbegleiter": "guarda del tren",
     "eilig": "(es eilig haben) estar apurado",
     "Verspätung": "demora",
     "Anschluss": "conexión, combinación",
     "umsonst": "gratis",
     "ausgefallen": "(ausfallen) dejar de funcionar",
     "ruhig": "(partícula) tranquilos, con confianza",
     "überlegt": "(es sich anders überlegen) cambiar de idea"
    },
    "citas": {
     "tabella": [
      "Im Moment haben wir fünfunddreißig Minuten Verspätung.",
      "Nehmen Sie doch einfach den nächsten Zug, der fährt um neunzehn Uhr zwanzig von Gleis sechs.",
      "Nehmen Sie doch einfach den nächsten Zug, der fährt um neunzehn Uhr zwanzig von Gleis sechs.",
      "Und weil Sie so geduldig sind: Im Bistro, das ist Wagen elf, gibt es den Kaffee jetzt umsonst.",
      "In Wagen vier ist übrigens die Heizung ausgefallen."
     ],
     "info": [
      "Vor uns ist wohl eine Kuh auf dem Gleis, und die hat es leider nicht eilig.",
      "Den Anschluss nach Erfurt erreichen wir also nicht mehr.",
      "Und weil Sie so geduldig sind: Im Bistro, das ist Wagen elf, gibt es den Kaffee jetzt umsonst.",
      "In Wagen sieben ist noch viel Platz.",
      "Der Zug nach Leipzig wartet dagegen auf uns, da müssen Sie also nicht rennen.",
      ""
     ]
    }
   }
  },
  {
   "week": 47,
   "level": "C1",
   "fuente": "w-47",
   "ascolto": {
    "title": "Luther war es nicht",
    "genre": "Gespräch unter Nachbarn",
    "es": "Un vecino ensaya el discurso para los setenta años del padre y empieza con una frase famosa de Lutero. La vecina, maestra jubilada (im Ruhestand), lo frena en la primera línea.",
    "speakers": [
     "Timo",
     "Ruth, Lehrerin im Ruhestand"
    ],
    "sexes": [
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "Ruth, hast du kurz Zeit? Übermorgen wird mein Vater siebzig, und ich muss eine Rede halten. Nicht vor der Familie, sondern vor achtzig Leuten."
     ],
     [
      "B",
      "Oje. Dann lies mal vor."
     ],
     [
      "A",
      "«Lieber Papa, liebe Gäste! Schon Martin Luther hat gesagt: Wenn ich wüsste, dass morgen die Welt unterginge, würde ich heute noch ein Apfelbäumchen pflanzen.»"
     ],
     [
      "B",
      "Stopp."
     ],
     [
      "A",
      "Was denn? Ich habe doch gerade erst angefangen!"
     ],
     [
      "B",
      "Das hat er nicht gesagt."
     ],
     [
      "A",
      "Natürlich hat er das gesagt. Das steht auf Tassen, das steht auf Kalendern, das steht sogar auf dem Apfelsaft von meiner Tante."
     ],
     [
      "B",
      "Auf Tassen steht viel. In Luthers Schriften steht es nicht. Gesucht hat man lange, gefunden hat man nichts."
     ],
     [
      "A",
      "Und woher kommt der Satz dann?"
     ],
     [
      "B",
      "Den ersten sicheren Beleg gibt es aus dem Oktober neunzehnhundertvierundvierzig. Nicht in einem Buch, sondern in einem Rundbrief der Kirche in Hessen. Ein Pfarrer erwähnt dort das Apfelbäumchen, und zwar so, als würden es alle schon kennen."
     ],
     [
      "A",
      "Neunzehnhundertvierundvierzig? Da war Luther ja schon ein paar Jahre tot."
     ],
     [
      "B",
      "Knapp vierhundert, ja. Und überleg mal, was in dem Jahr los war. Der Krieg war noch nicht zu Ende, viele Städte lagen in Trümmern, und dann kommt so ein Satz. Kein Wunder, dass ihn nach dem Krieg alle haben wollten. Er hat die Leute ja wirklich getröstet."
     ],
     [
      "A",
      "Aber warum ausgerechnet Luther? Warum nicht einfach «ein Pfarrer aus Hessen»?"
     ],
     [
      "B",
      "Weil dir bei «ein Pfarrer aus Hessen» keiner zuhört. Ein berühmter Name ist wie ein Lautsprecher. Das Komische ist: Den echten Luther hat das Ende der Welt nicht erschreckt. Gefreut hat er sich darauf, sagt die Forschung."
     ],
     [
      "A",
      "Und wenn ich es trotzdem sage? Das merkt doch keiner."
     ],
     [
      "B",
      "Einer merkt es immer. Meistens sitzt er ganz vorne, und nach der Rede kommt er zu dir, mit dem Kuchen in der Hand, und erklärt dir alles eine Stunde lang. In meiner Familie bin ich das."
     ],
     [
      "A",
      "Na toll. Meine Rede ist also kaputt."
     ],
     [
      "B",
      "Keineswegs. Kaputt ist nur der erste Satz. Worum geht es dir denn eigentlich?"
     ],
     [
      "A",
      "Na ja, mein Vater hat letztes Jahr wirklich einen Apfelbaum gepflanzt. Drei Tage nachdem er aus dem Krankenhaus gekommen ist. Der Arzt hatte ihm gesagt, er solle sich ausruhen."
     ],
     [
      "B",
      "Und da willst du mit Luther anfangen? Timo! Die Leute kommen doch nicht wegen Luther, sondern wegen deines Vaters."
     ],
     [
      "A",
      "Du meinst, ich soll das Zitat ganz weglassen?"
     ],
     [
      "B",
      "Nicht unbedingt. Du kannst doch einfach ehrlich sein. Sag: Dieser Satz wird gern Luther zugeschrieben. Von ihm stammt er nicht. Aber mein Vater hat ihn nicht nur zitiert, sondern gepflanzt."
     ],
     [
      "A",
      "«Nicht nur zitiert, sondern gepflanzt.» Oh, das ist gut. Darf ich das benutzen?"
     ],
     [
      "B",
      "Unter einer Bedingung."
     ],
     [
      "A",
      "Unter welcher?"
     ],
     [
      "B",
      "Dass du nicht sagst, es sei von Goethe."
     ],
     [
      "A",
      "Versprochen. Ich sage: Das ist von meiner Nachbarin Ruth, gesagt hat sie es am Donnerstag um halb zehn, im Treppenhaus."
     ],
     [
      "B",
      "Siehst du. Das nenne ich eine Quellenangabe."
     ],
     [
      "A",
      "Und kommst du auch? Kuchen gibt es genug. Nicht vom Bäcker, sondern von meiner Tante."
     ],
     [
      "B",
      "Gibt es dazu auch den Saft mit dem falschen Luther?"
     ],
     [
      "A",
      "Selbstverständlich."
     ],
     [
      "B",
      "Dann komme ich. Einen Stift bringe ich auch mit."
     ]
    ],
    "gloss": {
     "unterginge": "(die Welt geht unter) se acabara el mundo",
     "Beleg": "prueba, testimonio escrito",
     "Rundbrief": "circular",
     "Pfarrer": "pastor (de la iglesia)",
     "erwähnt": "menciona",
     "Trümmern": "(in Trümmern) en ruinas",
     "getröstet": "consolado, dado ánimo",
     "ausgerechnet": "justamente, precisamente",
     "Lautsprecher": "parlante",
     "keineswegs": "de ninguna manera",
     "zugeschrieben": "(jemandem etwas zuschreiben) atribuirle algo a alguien",
     "stammt": "(stammen von) ser de, venir de",
     "Bedingung": "condición",
     "Quellenangabe": "indicación de la fuente"
    },
    "questions": [
     [
      "Für welchen Anlass schreibt Timo die Rede?",
      [
       "Für die Hochzeit seiner Tante",
       "Für ein Fest der Kirche",
       "Für den Abschied von einem Arzt",
       "Für einen runden Geburtstag"
      ],
      "Für einen runden Geburtstag"
     ],
     [
      "Was erklärt Ruth über das Zitat?",
      [
       "Es steht in einem Buch, das verloren gegangen ist",
       "Es steht in keinem Text von Luther",
       "Es war während des Krieges verboten",
       "Es wurde falsch aus dem Lateinischen übersetzt"
      ],
      "Es steht in keinem Text von Luther"
     ],
     [
      "Warum war der Satz nach dem Krieg so beliebt?",
      [
       "Er machte den Menschen Mut",
       "Er stand in allen Schulbüchern",
       "Die Kirche hat ihn verkauft",
       "Er war leicht auswendig zu lernen"
      ],
      "Er machte den Menschen Mut"
     ],
     [
      "Was meint Ruth mit dem «Lautsprecher»?",
      [
       "Timo soll bei der Rede lauter sprechen",
       "Vor achtzig Leuten braucht man unbedingt ein Mikrofon",
       "Mit einem bekannten Namen hört man eher zu",
       "Pfarrer reden meistens viel zu laut"
      ],
      "Mit einem bekannten Namen hört man eher zu"
     ],
     [
      "Was rät Ruth ihrem Nachbarn?",
      [
       "Ein Zitat von Goethe zu nehmen",
       "Offen zu sagen, dass der Satz nicht von Luther ist",
       "Die Rede nur vor der Familie zu halten",
       "Gar nicht über den Apfelbaum seines Vaters zu sprechen"
      ],
      "Offen zu sagen, dass der Satz nicht von Luther ist"
     ]
    ],
    "vf": [
     [
      "Timos Vater hat nach dem Krankenhaus einen Baum gepflanzt.",
      "richtig",
      "Na ja, mein Vater hat letztes Jahr wirklich einen Apfelbaum gepflanzt. Drei Tage nachdem er aus dem Krankenhaus gekommen ist."
     ],
     [
      "Laut Ruth hatte Luther Angst vor dem Ende der Welt.",
      "falsch",
      "Den echten Luther hat das Ende der Welt nicht erschreckt."
     ],
     [
      "Ruth hat früher Timos Vater unterrichtet.",
      "steht nicht im Text"
     ],
     [
      "Der Pfarrer aus Hessen schreibt so, als wäre der Satz neu.",
      "falsch",
      "und zwar so, als würden es alle schon kennen"
     ],
     [
      "Ruth nimmt die Einladung zum Fest an.",
      "richtig",
      "Dann komme ich."
     ]
    ],
    "citas": {
     "questions": [
      "Übermorgen wird mein Vater siebzig, und ich muss eine Rede halten.",
      "In Luthers Schriften steht es nicht. Gesucht hat man lange, gefunden hat man nichts.",
      "Er hat die Leute ja wirklich getröstet.",
      "Weil dir bei «ein Pfarrer aus Hessen» keiner zuhört. Ein berühmter Name ist wie ein Lautsprecher.",
      "Du kannst doch einfach ehrlich sein. Sag: Dieser Satz wird gern Luther zugeschrieben. Von ihm stammt er nicht."
     ],
     "vf": [
      "Na ja, mein Vater hat letztes Jahr wirklich einen Apfelbaum gepflanzt. Drei Tage nachdem er aus dem Krankenhaus gekommen ist.",
      "Den echten Luther hat das Ende der Welt nicht erschreckt.",
      "",
      "und zwar so, als würden es alle schon kennen",
      "Dann komme ich."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "de dónde sale la frase",
      [
       "gefängnis",
       "1918",
       "manuskript",
       "rand"
      ]
     ],
     [
      "qué quería decir",
      [
       "sozialis",
       "revolution"
      ]
     ],
     [
      "qué tiene de malo el afiche",
      [
       "plakat"
      ]
     ],
     [
      "cómo citar",
      [
       "zitier",
       "zitat"
      ]
     ]
    ],
    "genre": "leserbrief",
    "title": "Ein halbes Zitat",
    "fonte": "lettura",
    "min": 186,
    "max": 246,
    "t": "Auf einem Wahlplakat steht: «Freiheit ist immer nur Freiheit des anders Denkenden. Rosa Luxemburg». Die Partei, die damit wirbt, hat mit Luxemburgs Ideen wenig zu tun. Schreib einen Leserbrief: Erklär, woher der Satz stammt, was Luxemburg damit meinte, was am Plakat problematisch ist und wie man deiner Meinung nach zitieren sollte.",
    "es": "Carta de lector: de dónde sale la frase, qué quería decir, qué tiene de malo el afiche y cómo habría que citar. Cuidá el orden: *nicht … sondern*, y qué va en el Vorfeld.",
    "model": "Sehr geehrte Damen und Herren,\n\nseit einer Woche hängt an meiner Bushaltestelle ein Plakat mit dem berühmten Satz von Rosa Luxemburg über die Freiheit der anders Denkenden. Dagegen habe ich nichts. Gestört hat mich etwas anderes.\n\nGeschrieben wurde der Satz 1918 im Gefängnis, und zwar am Rand eines Manuskripts über die russische Revolution. Eine Liberale war Luxemburg nicht. Sie wollte keine bürgerliche, sondern eine sozialistische Demokratie. Kritisiert hat sie mit diesem Satz nicht irgendeinen Gegner, sondern die eigene Seite: eine Partei, die Wahlen und Presse unterdrückte. Gerade darin liegt seine Kraft.\n\nAuf dem Plakat bleibt davon nichts übrig. Dort klingt der Satz, als gehöre er jedem, der gerade Stimmen braucht. Ausgerechnet die Partei, die ihn benutzt, hat ihre eigenen Kritiker letztes Jahr ausgeschlossen.\n\nNatürlich darf man zitieren, auch politische Gegner. Allerdings ist ein Zitat keine Dekoration. Wer es benutzt, sollte zumindest sagen, wogegen es gerichtet war, und bereit sein, es auf sich selbst anzuwenden. Nicht der Satz ist zu groß für das Plakat, sondern der Name darunter für die Partei.\n\nVielleicht hilft ein einfacher Test: Würde der Autor neben diesem Plakat stehen wollen?\n\nMit freundlichen Grüßen\nJoaquín Herrera"
   },
   "breve": {
    "title": "Wir berichtigen",
    "genre": "Richtigstellung im Radio",
    "es": "Una redactora corrige al aire los errores de la agenda cultural de ayer. Atención: dice el dato malo y el bueno.",
    "speaker": "Redakteurin",
    "voice": 1,
    "text": [
     "Guten Abend. Bevor wir mit der Sendung beginnen, müssen wir uns korrigieren. Gestern ist uns bei den Terminen einiges durcheinandergeraten, und dafür bitten wir um Entschuldigung.",
     "Erstens: Das Konzert im Stadtpark findet nicht am Samstag, sondern am Sonntag statt. Beginnen wird es auch nicht um acht, sondern schon um halb sieben.",
     "Zweitens: Die Karten für die Lesung kosten nicht achtzig, sondern achtzehn Euro. Das ist keineswegs unwichtig, wie uns mehrere Anrufer erklärt haben. Gelesen wird übrigens nicht von einem Herrn Bauer, sondern von Marlene Bauer. Sie war von unserem Fehler selbst überrascht.",
     "Nichts geändert hat sich an der Ausstellung im Rathaus. Geöffnet ist sie bis zum zweiundzwanzigsten Juni, und bezahlen müssen Sie dort nichts. Falls Sie wieder etwas Falsches hören, schreiben Sie uns. Nur am Wetter sind wir nicht schuld."
    ],
    "tabella": [
     [
      "Tag des Konzerts",
      "Sonntag",
      [
       "sonntags"
      ]
     ],
     [
      "Beginn des Konzerts",
      "18:30",
      [
       "halb sieben",
       "18.30",
       "18 Uhr 30",
       "6:30"
      ]
     ],
     [
      "Preis der Lesung (Euro)",
      "18",
      [
       "achtzehn"
      ]
     ],
     [
      "Vorname der Autorin",
      "Marlene",
      [
       "Marlene Bauer"
      ]
     ],
     [
      "Die Ausstellung endet am",
      "22. Juni",
      [
       "zweiundzwanzigster Juni",
       "zweiundzwanzigsten Juni",
       "22.6."
      ]
     ]
    ],
    "info": [
     [
      "Das Konzert beginnt früher als gestern gemeldet.",
      true
     ],
     [
      "Das Konzert findet im Rathaus statt.",
      false
     ],
     [
      "Wegen des falschen Preises haben mehrere Leute angerufen.",
      true
     ],
     [
      "Die Lesung ist teurer als gestern gemeldet.",
      false
     ],
     [
      "Der Eintritt zur Ausstellung ist frei.",
      true
     ],
     [
      "Die Lesung fällt aus.",
      false
     ]
    ],
    "gloss": {
     "durcheinandergeraten": "(ist uns durcheinandergeraten) se nos mezcló",
     "Lesung": "lectura pública (de un autor)",
     "keineswegs": "de ninguna manera",
     "schuld": "(an etwas schuld sein) tener la culpa de algo"
    },
    "citas": {
     "tabella": [
      "Erstens: Das Konzert im Stadtpark findet nicht am Samstag, sondern am Sonntag statt.",
      "Beginnen wird es auch nicht um acht, sondern schon um halb sieben.",
      "Zweitens: Die Karten für die Lesung kosten nicht achtzig, sondern achtzehn Euro.",
      "Gelesen wird übrigens nicht von einem Herrn Bauer, sondern von Marlene Bauer.",
      "Geöffnet ist sie bis zum zweiundzwanzigsten Juni, und bezahlen müssen Sie dort nichts."
     ],
     "info": [
      "Beginnen wird es auch nicht um acht, sondern schon um halb sieben.",
      "Erstens: Das Konzert im Stadtpark findet nicht am Samstag, sondern am Sonntag statt.",
      "Das ist keineswegs unwichtig, wie uns mehrere Anrufer erklärt haben.",
      "Zweitens: Die Karten für die Lesung kosten nicht achtzig, sondern achtzehn Euro.",
      "Geöffnet ist sie bis zum zweiundzwanzigsten Juni, und bezahlen müssen Sie dort nichts.",
      ""
     ]
    }
   }
  },
  {
   "week": 48,
   "level": "C1",
   "lettura": {
    "title": "Die Kunst, allein zu sein",
    "emoji": "🪟",
    "genre": "Essay",
    "grammar": "régimen: sich sehnen nach, abhängig von, sich gewöhnen an, einer Sache bedürfen",
    "text": "Das Deutsche besitzt zwei Wörter, wo das Spanische oft mit einem auskommt. «Allein» ist, wer keine Gesellschaft hat. «Einsam» ist, wer unter ihrem Fehlen leidet. Man kann allein sein, ohne einsam zu sein, und man kann, was viel häufiger vorkommt, auf einer Party mit achtzig Gästen einsam sein wie ein Leuchtturm. Der Unterschied klingt nach Grammatik. In Wirklichkeit hängt ein halbes Leben davon ab.\n\nNiemand hat ihn schärfer gefasst als Hannah Arendt. Wer allein ist, schrieb sie, ist nicht ohne Gesellschaft: Er leistet sich selbst Gesellschaft. Das Denken nannte sie, in Anlehnung an Platon, ein lautloses Gespräch, das man mit sich selbst führt. Dafür braucht es zwei, und diese zwei wohnen in einer Person. Einsam wird man erst, wenn dieses innere Gespräch abbricht, wenn man also nicht nur von den anderen verlassen ist, sondern auch von sich selbst. Arendt wusste, worüber sie sprach. Sie hatte erlebt, wie leicht Menschen, die sich verlassen fühlen, sich nach irgendeiner Gemeinschaft sehnen, sei sie auch noch so grausam. In der Einsamkeit der vielen sah sie eine der Voraussetzungen für die totalitäre Herrschaft.\n\nMan muss nicht so weit gehen, um sich um die Sache Sorgen zu machen. In mehreren Ländern gilt Einsamkeit inzwischen als Problem der öffentlichen Gesundheit; Großbritannien ernannte 2018 sogar eine Ministerin dafür. Das ist gut gemeint, und es ist leicht, darüber zu spotten. Ein Amt kann niemanden umarmen. Aber es kann dafür sorgen, dass der Bus auch abends fährt, dass die Bibliothek im Viertel offen bleibt und dass eine Bank im Park steht, auf der man sitzen darf, ohne etwas zu bestellen. Einsamkeit ist nicht nur ein Gefühl. Sie ist auch eine Frage der Stadtplanung.\n\nTrotzdem stört mich etwas an der Debatte. Man spricht vom Alleinsein fast nur noch wie von einer Krankheit, und das Heilmittel heißt stets: mehr Kontakt. Dabei leiden viele von uns nicht an einem Mangel, sondern an einem Überfluss davon. Das Telefon meldet sich, bevor wir einen Gedanken zu Ende gedacht haben. Wir sind mit vierhundert Leuten verbunden und auf keinen einzigen wirklich angewiesen. Wer in der Schlange beim Bäcker sofort das Gerät aus der Tasche zieht, flieht nicht vor der Langeweile. Er flieht vor dem anderen, der in ihm wartet und reden möchte.\n\nAllein zu sein ist eine Fähigkeit, und wie jede Fähigkeit bedarf sie der Übung. Kinder beherrschen sie, wenn man sie lässt. Ein Kind, das eine Stunde lang auf dem Teppich mit drei Klötzen spricht, ist nicht einsam; es ist sehr beschäftigt. Später gewöhnen wir ihm das ab, füllen seine Nachmittage und wundern uns, dass es mit zwanzig keinen Abend ohne Geräusche erträgt.\n\nIch will die Einsamkeit nicht verklären. Wer nach dem Tod des Partners seit Wochen mit niemandem gesprochen hat, dem ist mit einem Lob der Stille nicht geholfen. Ihm fehlt kein Buch, ihm fehlt eine Stimme. Gerade deshalb lohnt es sich, die beiden Wörter auseinanderzuhalten. Gegen die Einsamkeit hilft nur der andere. Zum Alleinsein aber muss man selbst fähig sein, und vielleicht ist das eine sogar die Bedingung für das andere: Wer es mit sich selbst nicht aushält, sucht bei den anderen keine Freunde, sondern Betäubung.\n\nEine einfache Übung zum Schluss. Setzen Sie sich an ein Fenster, zehn Minuten, ohne Gerät, ohne Musik. Zuerst werden Sie an die Wäsche denken. Dann an eine Mail, die Sie noch schreiben müssten. Irgendwann, wenn Sie nicht aufstehen, meldet sich jemand. Hören Sie ihm zu. Er kennt Sie länger als alle anderen.",
    "gloss": {
     "auskommt": "(auskommen mit) arreglárselas con",
     "leidet": "(leiden unter) sufre por",
     "leuchtturm": "faro",
     "gefasst": "formulado, captado",
     "anlehnung": "(in Anlehnung an) siguiendo a",
     "lautloses": "silencioso",
     "abbricht": "se corta",
     "verlassen": "abandonado",
     "sehnen": "(sich sehnen nach) anhelar",
     "grausam": "cruel",
     "voraussetzungen": "condiciones previas",
     "herrschaft": "dominio",
     "spotten": "burlarse",
     "umarmen": "abrazar",
     "stadtplanung": "urbanismo",
     "heilmittel": "remedio",
     "mangel": "falta",
     "überfluss": "exceso",
     "angewiesen": "(angewiesen sein auf) depender de, necesitar a",
     "langeweile": "aburrimiento",
     "fähigkeit": "capacidad",
     "bedarf": "(bedürfen + genitivo) requiere",
     "klötzen": "bloques de madera",
     "geräusche": "ruidos",
     "erträgt": "soporta",
     "verklären": "idealizar",
     "auseinanderzuhalten": "distinguir",
     "bedingung": "condición",
     "aushält": "(es mit sich aushalten) aguantarse a uno mismo",
     "betäubung": "anestesia"
    },
    "questions": [
     [
      "Worin besteht der Unterschied zwischen «allein» und «einsam»?",
      [
       "Nur das zweite benutzt man auf Partys",
       "Nur das zweite Wort drückt Leiden aus",
       "Beide bedeuten genau dasselbe",
       "Nur das erste gilt für ältere Menschen"
      ],
      "Nur das zweite Wort drückt Leiden aus"
     ],
     [
      "Was geschieht nach Arendt, wenn jemand allein ist und denkt?",
      [
       "Er vergisst die anderen",
       "Er bereitet eine Rede vor",
       "Er spricht mit sich selbst",
       "Er sehnt sich nach Macht"
      ],
      "Er spricht mit sich selbst"
     ],
     [
      "Was hält der Autor von staatlichen Maßnahmen?",
      [
       "Sie kosten zu viel Geld",
       "Sie sind begrenzt, aber nützlich",
       "Sie sind völlig lächerlich und nutzlos",
       "Sie ersetzen die Freundschaft"
      ],
      "Sie sind begrenzt, aber nützlich"
     ],
     [
      "Warum greift man laut Text in der Schlange zum Telefon?",
      [
       "Man wartet auf eine Nachricht",
       "Man langweilt sich zu Tode",
       "Man weicht sich selbst aus",
       "Man will andere nicht stören"
      ],
      "Man weicht sich selbst aus"
     ],
     [
      "Für wen gilt das Lob des Alleinseins ausdrücklich nicht?",
      [
       "Für Kinder, die viel spielen",
       "Für Leute, die gern lesen",
       "Für Menschen, die in einer kleinen Stadt wohnen",
       "Für jemanden, der einen Menschen verloren hat"
      ],
      "Für jemanden, der einen Menschen verloren hat"
     ]
    ],
    "vf": [
     [
      "Einsamkeit hat laut Text auch mit der Gestaltung der Stadt zu tun.",
      "richtig"
     ],
     [
      "Der Autor glaubt, dass Kinder nicht allein sein können.",
      "falsch",
      "Kinder beherrschen sie, wenn man sie lässt."
     ],
     [
      "Für Arendt hat Einsamkeit auch eine politische Seite.",
      "richtig"
     ],
     [
      "Der Autor lebt selbst allein.",
      "steht nicht im Text"
     ],
     [
      "Der Autor meint, dass wir heute zu wenige Kontakte haben.",
      "falsch",
      "Dabei leiden viele von uns nicht an einem Mangel, sondern an einem Überfluss davon."
     ]
    ],
    "hunt": {
     "label": "Tocá las preposiciones que pide su verbo o su adjetivo (leiden unter, sehnen nach)",
     "targets": [
      "unter",
      "davon",
      "nach",
      "um",
      "darüber",
      "dafür",
      "an",
      "auf",
      "vor",
      "mit",
      "gegen",
      "zum"
     ]
    }
   },
   "ascolto": {
    "title": "Vier Monate, eine Hütte, eine Maus",
    "genre": "Interview im Radio",
    "es": "Lena Brandt cuidó sola, todo un invierno, un refugio de montaña. En la radio cuenta de qué tenía ganas, a qué se acostumbró y cuándo se sintió sola de verdad.",
    "speakers": [
     "Moderator",
     "Lena Brandt, Hüttenwartin"
    ],
    "sexes": [
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "Willkommen zurück. Bei mir im Studio sitzt Lena Brandt. Sie hat vier Monate auf einer Berghütte verbracht, im Winter, ganz allein. Frau Brandt, wie oft haben Sie sich nach einer Pizza gesehnt?"
     ],
     [
      "B",
      "Jeden Freitag. Ich hatte Nudeln, Linsen und vierzig Dosen Tomaten. Nach sechs Wochen wusste ich nicht mehr, worauf ich mich beim Essen freuen sollte."
     ],
     [
      "A",
      "Worin bestand denn Ihre Arbeit da oben?"
     ],
     [
      "B",
      "Ach, in nichts Besonderem. Schnee vom Dach schaufeln, den Ofen heizen, die Wetterstation ablesen. Dreimal am Tag musste ich die Zahlen über Funk ins Tal durchgeben. Das waren übrigens meine einzigen Gespräche: minus vierzehn, Wind aus Nordwest, Ende."
     ],
     [
      "A",
      "Das klingt, na ja, einsam."
     ],
     [
      "B",
      "Das haben alle gesagt. Meine Mutter war fest davon überzeugt, dass ich nach einer Woche zurückkomme. Und in der ersten Woche hätte ich ihr auch fast recht gegeben. Da habe ich ständig auf das Handy geschaut, obwohl es da oben gar keinen Empfang gab."
     ],
     [
      "A",
      "Und dann?"
     ],
     [
      "B",
      "Dann habe ich mich daran gewöhnt. Erst mal nicht an das Alleinsein, sondern an die Geräusche. So eine Hütte ist ja nicht still. Das Holz knackt, der Schnee rutscht vom Dach. Am Anfang hatte ich Angst davor. Später habe ich mich gewundert, wenn mal nichts zu hören war."
     ],
     [
      "A",
      "Haben Sie mit sich selbst geredet?"
     ],
     [
      "B",
      "Natürlich! Mit mir, mit dem Ofen, mit einer Maus. Die Maus war übrigens eine sehr gute Zuhörerin. Sie hat mich kein einziges Mal unterbrochen."
     ],
     [
      "A",
      "Gab es denn einen Moment, in dem Sie wirklich einsam waren?"
     ],
     [
      "B",
      "Ja. Aber der kam nicht da oben."
     ],
     [
      "A",
      "Sondern?"
     ],
     [
      "B",
      "Im April, als ich zurück war. Freunde hatten ein Fest für mich organisiert, vierzig Leute, laute Musik. Alle haben gefragt: Und, wie war es? Und bevor ich antworten konnte, hat schon der Nächste gefragt. Da stand ich mit meinem Glas und dachte: So allein war ich den ganzen Winter nicht."
     ],
     [
      "A",
      "Das müssen Sie mir erklären."
     ],
     [
      "B",
      "Na ja, auf der Hütte war außer der Maus niemand da, der mir zuhören konnte. Auf dem Fest waren vierzig Leute da, und zugehört hat auch keiner. Das ist viel schlimmer."
     ],
     [
      "A",
      "Raten Sie also allen Hörern, im Winter auf einen Berg zu ziehen?"
     ],
     [
      "B",
      "Um Gottes willen, nein! Ich war ja freiwillig dort, und ich wusste, wann es vorbei ist. Das ist der Unterschied. Meine Nachbarin ist dreiundachtzig und seit dem Tod ihres Mannes jeden Abend allein. Der erzähle ich doch nicht, wie gesund die Stille ist. Sie ist darauf angewiesen, dass mal jemand klingelt."
     ],
     [
      "A",
      "Und, klingeln Sie?"
     ],
     [
      "B",
      "Jeden Freitag. Wir essen Pizza."
     ],
     [
      "A",
      "Das passt ja wunderbar. Was ist Ihnen denn von diesem Winter geblieben?"
     ],
     [
      "B",
      "Eine halbe Stunde am Tag, ohne Handy, am Fenster. Mehr schaffe ich in der Stadt nicht. Und eine gewisse Abneigung gegen Linsen."
     ],
     [
      "A",
      "Würden Sie es noch einmal machen?"
     ],
     [
      "B",
      "Im Dezember fahre ich wieder hin. Meine Mutter hat sich schon damit abgefunden."
     ],
     [
      "A",
      "Und was machen Sie diesmal anders?"
     ],
     [
      "B",
      "Diesmal nehme ich Käse mit. Zwei Kilo. Eins davon ist für die Maus."
     ],
     [
      "A",
      "Lena Brandt, vielen Dank für das Gespräch. Und jetzt Musik, für alle, die uns gerade allein zuhören. Und für alle, die uns einsam zuhören, natürlich auch."
     ]
    ],
    "gloss": {
     "gesehnt": "(sich sehnen nach) extrañar, morirse de ganas de",
     "Linsen": "lentejas",
     "schaufeln": "palear",
     "Funk": "(über Funk) por radio",
     "Empfang": "señal (del teléfono)",
     "knackt": "cruje",
     "rutscht": "se desliza",
     "gewundert": "(sich wundern) extrañarse, sorprenderse",
     "unterbrochen": "interrumpido",
     "freiwillig": "por propia voluntad",
     "angewiesen": "(angewiesen sein auf) depender de, necesitar",
     "Abneigung": "(Abneigung gegen) rechazo a",
     "abgefunden": "(sich abfinden mit) resignarse a"
    },
    "questions": [
     [
      "Wie war das Essen auf der Hütte?",
      [
       "Ziemlich eintönig",
       "Überraschend gut",
       "Jeden Freitag frisch",
       "Viel zu knapp"
      ],
      "Ziemlich eintönig"
     ],
     [
      "Woran musste Lena sich zuerst gewöhnen?",
      [
       "An die schwere Arbeit im Schnee",
       "An die Geräusche der Hütte",
       "An die Gespräche über Funk",
       "An die Kälte in der Nacht"
      ],
      "An die Geräusche der Hütte"
     ],
     [
      "Wann hat sie sich wirklich einsam gefühlt?",
      [
       "In der ersten Woche auf der Hütte",
       "An den Abenden, an denen der Ofen nicht heizte",
       "Als die Maus nicht mehr kam",
       "Auf einem Fest nach ihrer Rückkehr"
      ],
      "Auf einem Fest nach ihrer Rückkehr"
     ],
     [
      "Was war auf dem Fest das Problem?",
      [
       "Sie kannte dort kaum noch jemanden",
       "Die Freunde hatten ihre Rückkehr vergessen",
       "Niemand hat ihre Antwort abgewartet",
       "Es gab wieder nur Linsen zu essen"
      ],
      "Niemand hat ihre Antwort abgewartet"
     ],
     [
      "Was unterscheidet Lena von ihrer Nachbarin?",
      [
       "Lena mag die Stille weniger als die Nachbarin",
       "Lena hat sich das Alleinsein ausgesucht",
       "Lena ist abends öfter allein als die Nachbarin",
       "Lena bekommt nie Besuch"
      ],
      "Lena hat sich das Alleinsein ausgesucht"
     ]
    ],
    "vf": [
     [
      "Lena musste jeden Tag Wetterdaten durchgeben.",
      "richtig",
      "Dreimal am Tag musste ich die Zahlen über Funk ins Tal durchgeben."
     ],
     [
      "Lenas Mutter rechnete damit, dass sie den ganzen Winter bleibt.",
      "falsch",
      "Meine Mutter war fest davon überzeugt, dass ich nach einer Woche zurückkomme."
     ],
     [
      "Lena hat auf der Hütte ein Buch geschrieben.",
      "steht nicht im Text"
     ],
     [
      "Lena besucht ihre Nachbarin nur selten.",
      "falsch",
      "Jeden Freitag. Wir essen Pizza."
     ],
     [
      "Lena will im Dezember wieder auf die Hütte.",
      "richtig",
      "Im Dezember fahre ich wieder hin."
     ]
    ],
    "citas": {
     "questions": [
      "Ich hatte Nudeln, Linsen und vierzig Dosen Tomaten. Nach sechs Wochen wusste ich nicht mehr, worauf ich mich beim Essen freuen sollte.",
      "Erst mal nicht an das Alleinsein, sondern an die Geräusche.",
      "Da stand ich mit meinem Glas und dachte: So allein war ich den ganzen Winter nicht.",
      "Und bevor ich antworten konnte, hat schon der Nächste gefragt.",
      "Ich war ja freiwillig dort, und ich wusste, wann es vorbei ist."
     ],
     "vf": [
      "Dreimal am Tag musste ich die Zahlen über Funk ins Tal durchgeben.",
      "Meine Mutter war fest davon überzeugt, dass ich nach einer Woche zurückkomme.",
      "",
      "Jeden Freitag. Wir essen Pizza.",
      "Im Dezember fahre ich wieder hin."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "la diferencia",
      [
       "einsam",
       "allein"
      ]
     ],
     [
      "con qué coincidís y con qué no",
      [
       "stimme",
       "überzeugt",
       "widersprechen"
      ]
     ],
     [
      "una experiencia tuya",
      [
       "ich habe",
       "als ich",
       "bei mir"
      ]
     ],
     [
      "una propuesta",
      [
       "vorschlag",
       "vorschlagen",
       "könnte"
      ]
     ]
    ],
    "genre": "forumsbeitrag",
    "title": "Allein, aber nicht einsam",
    "fonte": "lettura",
    "min": 190,
    "max": 250,
    "t": "Eine Zeitung fragt ihre Leser: «Können wir noch allein sein?» Schreib einen Beitrag: Erklär den Unterschied zwischen «allein» und «einsam», sag, welchem Gedanken aus dem Essay du zustimmst und welchem nicht, erzähl eine eigene Erfahrung und schlag etwas vor.",
    "es": "Aporte a un diario: explicá la diferencia entre *allein* y *einsam*, con qué idea del ensayo coincidís y con cuál no, contá algo tuyo y proponé algo. Usá verbos y adjetivos con su preposición.",
    "model": "Können wir noch allein sein? Ich fürchte, viele von uns haben es verlernt, und ich nehme mich davon nicht aus.\n\nIm Spanischen gibt es für beide Zustände oft nur ein Wort, deshalb hat mich die Unterscheidung im Essay sofort überzeugt. Wer allein ist, hat gerade niemanden um sich. Wer einsam ist, leidet darunter. Als ich vor zwei Jahren nach Köln gezogen bin, war ich beides. Am Anfang habe ich jeden Abend telefoniert, um die Stille nicht zu hören. Irgendwann war der Akku leer, und ich saß einfach da. Es war unangenehm, aber nach einer Weile fing ich an, über Dinge nachzudenken, vor denen ich lange weggelaufen war. Seitdem gehe ich jeden Sonntag ohne Telefon spazieren.\n\nIn einem Punkt möchte ich dem Autor allerdings widersprechen. Er behauptet, wir hätten zu viele Kontakte. Das mag für Leute gelten, die in einer Großstadt arbeiten. Meine Nachbarin ist 83 und auf jeden Besuch angewiesen. Für sie ist das Telefon keine Flucht, sondern eine Rettung. Man sollte also nicht von sich auf alle schließen.\n\nMein Vorschlag wäre, beides ernst zu nehmen. Schulen könnten jeden Tag zehn Minuten Stille einführen, ohne Aufgabe und ohne Note. Und jeder von uns könnte sich um einen Menschen im eigenen Haus kümmern, der wenig Besuch bekommt. So würden die einen lernen, allein zu sein, und die anderen wären weniger einsam. Es kostet nichts, man muss nur klingeln."
   },
   "breve": {
    "title": "Die Plauderbank",
    "genre": "Mitteilung der Stadt",
    "es": "La municipalidad presenta unos bancos de plaza para charlar con desconocidos y busca voluntarios.",
    "speaker": "Sprecher der Stadt",
    "voice": 0,
    "text": [
     "Kennen Sie die Plauderbank? Sie ist grün, sie steht im Stadtpark neben dem Brunnen, und sie hat eine einfache Regel: Wer sich dort hinsetzt, ist bereit, angesprochen zu werden.",
     "Ab Mai bekommt die Stadt sechs weitere Bänke dieser Art. Außerdem sind jeden Donnerstag von fünfzehn bis siebzehn Uhr Freiwillige da, die gern zuhören. Sie sind weder Ärzte noch Berater. Sie haben einfach Zeit.",
     "Dafür suchen wir noch Menschen, die sich für andere interessieren. Sie brauchen keine Ausbildung, nur Geduld und zwei Stunden im Monat. Ein Vorbereitungsabend findet am siebzehnten April in der Bibliothek statt.",
     "Wer nicht mehr gut zu Fuß ist, kann sich auch anrufen lassen. Das Plaudertelefon ist täglich außer sonntags besetzt. Zurzeit nehmen sechsundneunzig Personen daran teil, die jüngste ist neunzehn, die älteste hunderteins. Anmelden können Sie sich im Rathaus, Zimmer zwölf."
    ],
    "tabella": [
     [
      "Zahl der neuen Bänke",
      "6",
      [
       "sechs",
       "sechs Bänke"
      ]
     ],
     [
      "Tag, an dem Freiwillige da sind",
      "Donnerstag",
      [
       "donnerstags"
      ]
     ],
     [
      "Datum des Vorbereitungsabends",
      "17. April",
      [
       "siebzehnter April",
       "siebzehnten April",
       "17.4."
      ]
     ],
     [
      "Teilnehmer am Plaudertelefon",
      "96",
      [
       "sechsundneunzig"
      ]
     ],
     [
      "Zimmer im Rathaus",
      "12",
      [
       "zwölf",
       "Zimmer 12",
       "Zimmer zwölf"
      ]
     ]
    ],
    "info": [
     [
      "Wer auf der Bank sitzt, darf angesprochen werden.",
      true
     ],
     [
      "Die Freiwilligen sind Ärzte.",
      false
     ],
     [
      "Freiwillige brauchen keine besondere Ausbildung.",
      true
     ],
     [
      "Das Plaudertelefon ist nur für alte Leute.",
      false
     ],
     [
      "Der Vorbereitungsabend findet im Rathaus statt.",
      false
     ],
     [
      "Sonntags ist das Plaudertelefon nicht besetzt.",
      true
     ]
    ],
    "gloss": {
     "Plauderbank": "banco de plaza para charlar (plaudern: charlar)",
     "Brunnen": "fuente",
     "bereit": "dispuesto",
     "Freiwillige": "voluntarios",
     "Berater": "consejeros, asesores",
     "Ausbildung": "formación",
     "besetzt": "atendido (en un teléfono); ocupado (en un asiento)"
    },
    "citas": {
     "tabella": [
      "Ab Mai bekommt die Stadt sechs weitere Bänke dieser Art.",
      "Außerdem sind jeden Donnerstag von fünfzehn bis siebzehn Uhr Freiwillige da, die gern zuhören.",
      "Ein Vorbereitungsabend findet am siebzehnten April in der Bibliothek statt.",
      "Zurzeit nehmen sechsundneunzig Personen daran teil, die jüngste ist neunzehn, die älteste hunderteins.",
      "Anmelden können Sie sich im Rathaus, Zimmer zwölf."
     ],
     "info": [
      "Sie ist grün, sie steht im Stadtpark neben dem Brunnen, und sie hat eine einfache Regel: Wer sich dort hinsetzt, ist bereit, angesprochen zu werden.",
      "Sie sind weder Ärzte noch Berater.",
      "Sie brauchen keine Ausbildung, nur Geduld und zwei Stunden im Monat.",
      "Zurzeit nehmen sechsundneunzig Personen daran teil, die jüngste ist neunzehn, die älteste hunderteins.",
      "Ein Vorbereitungsabend findet am siebzehnten April in der Bibliothek statt.",
      "Das Plaudertelefon ist täglich außer sonntags besetzt."
     ]
    }
   }
  },
  {
   "week": 49,
   "level": "C1",
   "fuente": "w-49",
   "ascolto": {
    "title": "Geweint vor einer Kopie",
    "genre": "Gespräch im Museum",
    "es": "Un visitante se emocionó media hora frente a un cuadro y después leyó el cartelito: era una reproducción. Va a quejarse a la mesa de informes, y se suma la curadora.",
    "speakers": [
     "Herr Vogt, Besucher",
     "Frau Sommer, Information",
     "Doktor Arndt, Kuratorin"
    ],
    "sexes": [
     "m",
     "f",
     "f"
    ],
    "turns": [
     [
      "A",
      "Entschuldigung, sind Sie hier für Beschwerden zuständig?"
     ],
     [
      "B",
      "Für Beschwerden, Regenschirme und verlorene Kinder. Worum geht es denn?"
     ],
     [
      "A",
      "Um den «Abend am Fluss», Saal vier. Ich habe eine halbe Stunde davor gesessen. Ich habe geweint. Und dann lese ich das Schild: «Reproduktion»."
     ],
     [
      "B",
      "Ach ja. Das Original ist zurzeit in der Werkstatt. Das steht aber auch am Eingang."
     ],
     [
      "A",
      "Am Eingang lese ich doch keine Schilder, da suche ich meine Brille! Ich möchte mein Geld zurück."
     ],
     [
      "B",
      "Das verstehe ich. Nur, na ja… Sie haben doch geweint."
     ],
     [
      "A",
      "Eben! Vor einem Stück aus dem Drucker!"
     ],
     [
      "B",
      "Möchten Sie vielleicht erst mal ein Glas Wasser?"
     ],
     [
      "A",
      "Ich möchte kein Wasser, ich möchte wissen, wovor ich geweint habe!"
     ],
     [
      "B",
      "Moment, da kommt gerade Frau Doktor Arndt. Frau Arndt, der Herr hier hat vor unserer Kopie geweint."
     ],
     [
      "C",
      "Tatsächlich? Das ist ja interessant. Darf ich fragen, an welcher Stelle?"
     ],
     [
      "A",
      "Bei dem kleinen Licht im Fenster, links. So ein Licht hatten wir zu Hause auch."
     ],
     [
      "C",
      "Das Licht, ja. Sehen Sie, auf dem Original ist das zurzeit kaum zu erkennen. Der Firnis ist im Laufe der Zeit ganz braun geworden, deshalb ist das Bild ja in der Werkstatt. Es ist also davon auszugehen, dass Sie das Licht vor dem Original gar nicht bemerkt hätten."
     ],
     [
      "A",
      "Wollen Sie damit etwa sagen, die Kopie sei besser?"
     ],
     [
      "C",
      "Besser würde ich nicht sagen. Sie zeigt uns, wie das Bild früher ausgesehen haben könnte. Was ihr fehlt, ist etwas anderes: Der Maler stand nie davor."
     ],
     [
      "A",
      "Und warum hängen Sie dann überhaupt etwas auf? Lassen Sie die Wand doch leer!"
     ],
     [
      "C",
      "Das haben wir einmal versucht. Da haben sich noch mehr Leute beschwert. Und einer hat gefragt, was die Wand kostet."
     ],
     [
      "A",
      "Aber das mit dem Maler, genau das meine ich! Ich dachte die ganze Zeit: Hier hat einer gestanden, mit dem Pinsel in der Hand, vor hundertfünfzig Jahren. Dieses Gefühl haben Sie mir verkauft. Für vierzehn Euro."
     ],
     [
      "B",
      "Für zehn. Sie haben den Seniorenpreis bekommen."
     ],
     [
      "C",
      "Herr…"
     ],
     [
      "A",
      "Vogt."
     ],
     [
      "C",
      "Herr Vogt, darf ich Ihren Fall zur Diskussion stellen? Wir haben hier nächste Woche einen Abend zum Thema Original und Kopie. Da reden drei Professoren zwei Stunden lang über die Aura. Geweint hat von denen, soweit ich weiß, noch keiner."
     ],
     [
      "A",
      "Ich soll da reden? Ich bin doch nur Elektriker!"
     ],
     [
      "C",
      "Umso besser. Dann verstehen Sie wenigstens etwas von Licht."
     ],
     [
      "B",
      "Und Ihr Geld, Herr Vogt? Soll ich trotzdem das Formular holen?"
     ],
     [
      "A",
      "Warten Sie mal. Angenommen, das Original kommt zurück. Ist das Licht dann wieder da?"
     ],
     [
      "C",
      "Das ist zu hoffen. Im September wissen wir mehr."
     ],
     [
      "A",
      "Und wenn ich dann davorstehe und überhaupt nichts fühle?"
     ],
     [
      "C",
      "Dann hätten wir ein ernstes Problem. Aber ein sehr interessantes."
     ],
     [
      "A",
      "Hm. Wissen Sie, meine Frau hätte jetzt gesagt: Kopie hin oder her, die Tränen waren echt."
     ],
     [
      "C",
      "Das ist, mit Verlaub, der beste Satz, den ich zu diesem Thema seit Langem gehört habe. Den müssen Sie nächste Woche unbedingt wiederholen."
     ],
     [
      "A",
      "Na gut, ich überlege es mir. Und das Geld können Sie behalten. Aber im September möchte ich wiederkommen, und zwar umsonst."
     ],
     [
      "B",
      "Das lässt sich machen. Ich schreibe Ihnen eine Karte. Auf den Namen Vogt, ja?"
     ],
     [
      "A",
      "Mit V am Anfang. Und, äh… darf ich jetzt noch mal kurz in den Saal vier?"
     ],
     [
      "B",
      "Zur Kopie?"
     ],
     [
      "A",
      "Ja, ja. Ich habe dort mein Taschentuch liegen lassen."
     ],
     [
      "B",
      "Natürlich. Lassen Sie sich ruhig Zeit."
     ]
    ],
    "gloss": {
     "Beschwerden": "quejas",
     "zuständig": "(zuständig sein für) ser el encargado de",
     "Schild": "cartel, cartelito",
     "Werkstatt": "taller",
     "Firnis": "(der Firnis) barniz de un cuadro",
     "auszugehen": "(es ist davon auszugehen, dass) es de suponer que",
     "Pinsel": "pincel",
     "Seniorenpreis": "precio para jubilados",
     "stellen": "(zur Diskussion stellen) someter a discusión",
     "umso": "(umso besser) tanto mejor",
     "angenommen": "supongamos que",
     "hin": "(Kopie hin oder her) sea copia o no, qué importa",
     "Verlaub": "(mit Verlaub) con su permiso (formal)",
     "umsonst": "gratis",
     "Taschentuch": "pañuelo"
    },
    "questions": [
     [
      "Warum beschwert sich Herr Vogt?",
      [
       "Er musste am Eingang viel zu lange warten",
       "Er merkte zu spät, dass es eine Kopie war",
       "In Saal vier hing an diesem Tag überhaupt kein Bild",
       "An der Kasse gab es keinen Seniorenpreis"
      ],
      "Er merkte zu spät, dass es eine Kopie war"
     ],
     [
      "Was sagt die Kuratorin über das Licht im Fenster?",
      [
       "Der Maler hat es später selbst entfernt",
       "Es ist ein Fehler aus dem Drucker",
       "Auf dem Original sieht man es jetzt kaum",
       "Man sieht es nur, wenn der Saal ganz dunkel ist"
      ],
      "Auf dem Original sieht man es jetzt kaum"
     ],
     [
      "Was fehlt der Kopie laut der Kuratorin?",
      [
       "Dass der Maler selbst davorstand",
       "Dass die Farben des Bildes stimmen",
       "Dass sich das Publikum dafür interessiert",
       "Dass sie in einem guten Rahmen hängt"
      ],
      "Dass der Maler selbst davorstand"
     ],
     [
      "Warum möchte sie Herrn Vogt zu dem Abend einladen?",
      [
       "Weil einer der drei Professoren abgesagt hat",
       "Weil er die Lampen im Saal reparieren kann",
       "Weil er den Maler noch gekannt hat",
       "Weil ihn das Bild wirklich berührt hat"
      ],
      "Weil ihn das Bild wirklich berührt hat"
     ],
     [
      "Worauf einigt sich Herr Vogt mit dem Museum?",
      [
       "Er bekommt zehn Euro sofort zurück",
       "Er darf im September gratis wiederkommen",
       "Er bekommt eine Kopie des Bildes geschenkt",
       "Er schreibt eine Beschwerde an die Kuratorin"
      ],
      "Er darf im September gratis wiederkommen"
     ]
    ],
    "vf": [
     [
      "Herr Vogt hat den vollen Eintrittspreis bezahlt.",
      "falsch",
      "Sie haben den Seniorenpreis bekommen."
     ],
     [
      "Das Licht im Fenster erinnert Herrn Vogt an sein Zuhause.",
      "richtig",
      "So ein Licht hatten wir zu Hause auch."
     ],
     [
      "Das Museum hat das Original vor zehn Jahren gekauft.",
      "steht nicht im Text"
     ],
     [
      "Am Eingang steht ein Hinweis auf die Kopie.",
      "richtig",
      "Das steht aber auch am Eingang."
     ],
     [
      "Herr Vogt hat beruflich mit Licht zu tun.",
      "richtig",
      "Ich bin doch nur Elektriker!"
     ]
    ],
    "citas": {
     "questions": [
      "Und dann lese ich das Schild: «Reproduktion».",
      "Sehen Sie, auf dem Original ist das zurzeit kaum zu erkennen.",
      "Was ihr fehlt, ist etwas anderes: Der Maler stand nie davor.",
      "Geweint hat von denen, soweit ich weiß, noch keiner.",
      "Aber im September möchte ich wiederkommen, und zwar umsonst."
     ],
     "vf": [
      "Sie haben den Seniorenpreis bekommen.",
      "So ein Licht hatten wir zu Hause auch.",
      "",
      "Das steht aber auch am Eingang.",
      "Ich bin doch nur Elektriker!"
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "presentar el concepto",
      [
       "aura",
       "benjamin"
      ]
     ],
     [
      "aplicarlo al caso",
      [
       "maschine",
       "künstliche intelligenz",
       "algorithmus"
      ]
     ],
     [
      "una objeción",
      [
       "einwand",
       "einwenden",
       "mona lisa"
      ]
     ],
     [
      "tu posición",
      [
       "meiner ansicht",
       "daraus folgt",
       "zusammenfassend"
      ]
     ]
    ],
    "genre": "eroerterung",
    "title": "Hat ein Bild der Maschine eine Aura?",
    "fonte": "lettura",
    "min": 193,
    "max": 253,
    "t": "Eine künstliche Intelligenz malt ein Bild, das wie von Rembrandt aussieht. Fehlt ihm etwas? Schreib eine Erörterung: Führ Benjamins Begriff der Aura ein, wende ihn auf den Fall an, nenn einen Einwand (zum Beispiel mit der «Mona Lisa») und formulier am Ende deine Position.",
    "es": "Texto argumentativo: presentá el concepto de aura, aplicalo a un cuadro hecho por una IA, una objeción y tu posición. Registro académico: *es ist davon auszugehen, es sei darauf hingewiesen, in Betracht ziehen*.",
    "model": "Ein Computerprogramm hat Tausende Gemälde verglichen und daraus ein neues Bild erzeugt, das selbst Kenner an Rembrandt erinnert. Fehlt diesem Bild etwas? Die Frage lässt sich mit einem Begriff von Walter Benjamin genauer stellen.\n\nBenjamin nannte «Aura» das, was einem Werk durch seine einmalige Existenz an einem bestimmten Ort zukommt. Eine Kopie besitzt sie nicht. Auf den ersten Blick scheint der Fall also klar zu sein. Es sei jedoch darauf hingewiesen, dass die Maschine gar nichts kopiert. Ein Original, das man danebenlegen könnte, existiert nicht. Man hat es mit etwas Neuem zu tun, das alt aussieht.\n\nDagegen lässt sich einwenden, dass die Aura offenbar nicht nur im Werk steckt, sondern auch in den Köpfen der Betrachter. Vor der «Mona Lisa» stehen die Menschen Schlange, weil sie berühmt ist. Ebenso ist in Betracht zu ziehen, dass eines Tages auch ein Bild der künstlichen Intelligenz im Museum hängt und bewundert wird.\n\nMeiner Ansicht nach fehlt dem Bild dennoch etwas Entscheidendes. Nicht die Schönheit, sondern der Anlass. Ein Mensch malt, weil er etwas gesehen, verloren oder gehofft hat. Danach kann man fragen, auch wenn man keine Antwort bekommt. Das Programm dagegen hatte keinen Grund.\n\nDaraus folgt nicht, dass solche Bilder wertlos wären. Es folgt nur, dass man sie anders betrachten sollte: nicht als Zeugnis eines Lebens, sondern als Spiegel unserer Gewohnheiten."
   },
   "breve": {
    "title": "Audioguide: Dürers Feldhase",
    "genre": "Audioguide",
    "es": "La audioguía frente a la liebre más famosa del arte alemán. Los datos son reales: está en el museo Albertina, de Viena.",
    "speaker": "Stimme des Audioguides",
    "voice": 1,
    "text": [
     "Sie stehen vor einem der bekanntesten Tiere der Kunstgeschichte, dem «Feldhasen» von Albrecht Dürer. Gemalt wurde er im Jahr fünfzehnhundertzwei, mit feinem Pinsel, Haar für Haar. Das Blatt ist kleiner, als viele erwarten: Es ist nur etwa so groß wie ein großes Schulheft.",
     "Es sei darauf hingewiesen, dass Sie hier vermutlich eine Kopie sehen. Das Original gehört zwar der Albertina in Wien, doch es verträgt nur sehr wenig Licht. Innerhalb von fünf Jahren darf es deshalb nur zweimal gezeigt werden.",
     "Betrachten Sie nun das Auge des Tieres. Darin spiegelt sich ein Fenster. Es ist also davon auszugehen, dass der Hase nicht auf einer Wiese saß, sondern in einem Zimmer.",
     "Kopiert wurde das Bild übrigens schon sehr früh. Um das Jahr sechzehnhundert gab es in Europa mindestens fünfundzwanzig falsche Hasen. Die Kopie ist demnach keine Erfindung unserer Zeit. Wenn Sie mehr über die Technik erfahren möchten, drücken Sie die Acht."
    ],
    "tabella": [
     [
      "Entstehungsjahr des Bildes",
      "1502",
      [
       "fünfzehnhundertzwei"
      ]
     ],
     [
      "Museum, dem das Original gehört",
      "Albertina",
      [
       "die Albertina",
       "Albertina Wien",
       "Albertina in Wien"
      ]
     ],
     [
      "So oft zeigt man es in fünf Jahren (höchstens)",
      "2",
      [
       "zweimal",
       "zwei",
       "zwei Mal",
       "2-mal",
       "2x"
      ]
     ],
     [
      "Was sich im Auge spiegelt",
      "Fenster",
      [
       "ein Fenster",
       "das Fenster"
      ]
     ],
     [
      "Falsche Hasen um 1600 (mindestens)",
      "25",
      [
       "fünfundzwanzig"
      ]
     ]
    ],
    "info": [
     [
      "Das Bild ist kleiner, als viele Leute denken.",
      true
     ],
     [
      "Dürer hat die Kopien selbst gemacht.",
      false
     ],
     [
      "Licht schadet dem Original.",
      true
     ],
     [
      "Das Original hängt das ganze Jahr im Museum.",
      false
     ],
     [
      "Das Tier saß wohl in einem Zimmer.",
      true
     ],
     [
      "Mit der Acht hört man etwas über Dürers Leben.",
      false
     ]
    ],
    "gloss": {
     "Feldhasen": "(Feldhase) liebre",
     "Es sei darauf hingewiesen": "cabe señalar",
     "verträgt": "(vertragen) tolerar, aguantar",
     "spiegelt sich": "se refleja",
     "Wiese": "pradera, pasto",
     "demnach": "por lo tanto"
    },
    "citas": {
     "tabella": [
      "Gemalt wurde er im Jahr fünfzehnhundertzwei, mit feinem Pinsel, Haar für Haar.",
      "Das Original gehört zwar der Albertina in Wien, doch es verträgt nur sehr wenig Licht.",
      "Innerhalb von fünf Jahren darf es deshalb nur zweimal gezeigt werden.",
      "Darin spiegelt sich ein Fenster.",
      "Um das Jahr sechzehnhundert gab es in Europa mindestens fünfundzwanzig falsche Hasen."
     ],
     "info": [
      "Das Blatt ist kleiner, als viele erwarten: Es ist nur etwa so groß wie ein großes Schulheft.",
      "",
      "Das Original gehört zwar der Albertina in Wien, doch es verträgt nur sehr wenig Licht.",
      "Innerhalb von fünf Jahren darf es deshalb nur zweimal gezeigt werden.",
      "Es ist also davon auszugehen, dass der Hase nicht auf einer Wiese saß, sondern in einem Zimmer.",
      "Wenn Sie mehr über die Technik erfahren möchten, drücken Sie die Acht."
     ]
    }
   }
  },
  {
   "week": 50,
   "level": "C1",
   "lettura": {
    "title": "Haben wir das Lesen verlernt?",
    "emoji": "📖",
    "genre": "Populärwissenschaftlicher Artikel",
    "grammar": "estilo nominal y resumen: das Verschwinden, die Fähigkeit zum, laut, zufolge",
    "text": "Die älteste bekannte Klage über ein neues Medium stammt aus dem vierten Jahrhundert vor Christus, und sie richtet sich gegen die Schrift. In Platons Dialog «Phaidros» erzählt Sokrates von einem ägyptischen Gott, der einem König stolz die Buchstaben vorstellt. Der König ist nicht begeistert. Diese Erfindung, sagt er, werde in den Seelen Vergessen erzeugen. Die Menschen würden sich auf äußere Zeichen verlassen, statt sich von innen heraus zu erinnern, und sie würden weise erscheinen, ohne es zu sein. Wir wissen von dieser Warnung nur deshalb, weil Platon sie aufgeschrieben hat.\n\nWer heute vor dem Verschwinden des Lesens warnt, sollte diese Geschichte kennen. Sie mahnt zur Bescheidenheit. Zugleich beweist sie nicht, dass jede Warnung unbegründet wäre. Der König hatte ja nicht unrecht: Lange Gedichte trägt heute kaum noch jemand im Kopf. Mit jedem Medium gewinnen wir eine Fähigkeit und geben dafür eine andere her. Die Frage ist also nicht, ob wir etwas verlieren, sondern was, und ob wir es bemerken.\n\nZunächst eine Tatsache, die oft überrascht: Zum Lesen ist der Mensch nicht geboren. Sprechen lernt ein Kind von selbst, sofern man mit ihm spricht. Die Schrift dagegen ist gerade einmal gut fünftausend Jahre alt, viel zu jung, als dass sich dafür ein eigenes Organ hätte entwickeln können. Beim Lesenlernen muss das Gehirn deshalb Regionen verbinden, die ursprünglich für anderes zuständig waren, für das Erkennen von Formen etwa und für die gesprochene Sprache. Die amerikanische Forscherin Maryanne Wolf beschreibt das als einen Schaltkreis, der bei jedem Menschen neu gebaut wird. Was gebaut wird, kann verschieden ausfallen, und was nicht benutzt wird, verkümmert.\n\nWolf unterscheidet das schnelle Erfassen von Informationen von dem, was sie «tiefes Lesen» nennt. Gemeint ist jener Zustand, in dem man einen Gedanken nicht nur versteht, sondern mit dem eigenen Wissen verknüpft, ihn prüft und sich in einen fremden Menschen hineinversetzt. Dafür braucht es Zeit, wenn auch nur Bruchteile von Sekunden. Genau diese Zeit fehlt, wenn das Auge über den Bildschirm springt, den Anfang liest, die Mitte überfliegt und am Ende nach dem nächsten Reiz sucht. Untersuchungen zufolge verstehen Leser längere Sachtexte auf Papier im Durchschnitt etwas besser als am Bildschirm, vor allem unter Zeitdruck. Der Unterschied ist nicht riesig. Bemerkenswert ist allerdings etwas anderes: Am Bildschirm überschätzen viele, wie viel sie verstanden haben.\n\nDie Gegenseite hat ebenfalls gute Argumente. Noch nie wurde so viel geschrieben und gelesen wie heute, nur eben in anderer Form. Wer den ganzen Tag Nachrichten tippt, übt immerhin den Umgang mit der Schrift. Auch war das versunkene Lesen dicker Romane nie eine Sache der Mehrheit. Im 18. Jahrhundert galt es sogar als Gefahr: Man warnte vor der «Lesesucht», von der angeblich besonders junge Frauen befallen würden. Es ist also Vorsicht geboten, wenn die Vergangenheit als ein Land voller stiller Leser geschildert wird.\n\nWas folgt daraus? Vermutlich nichts Dramatisches, aber etwas Praktisches. Wolf berichtet von sich selbst, sie habe eines Abends einen geliebten Roman von Hermann Hesse wieder zur Hand genommen und sei daran gescheitert. Die Sätze seien ihr zu lang vorgekommen, die Handlung zu langsam. Sie gab nicht auf, sondern las jeden Tag zwanzig Minuten, mit Absicht zu langsam. Nach etwa zwei Wochen war die Fähigkeit zurück. Der Schaltkreis war nicht zerstört gewesen, nur eingerostet.\n\nDas ist, wenn man will, die gute Nachricht. Tiefes Lesen ist kein Talent und kein Zeichen von Bildung, sondern eine Gewohnheit. Gewohnheiten gehen verloren, und man kann sie sich wieder aneignen. Einen Text dieser Länge ohne Unterbrechung bis hierher gelesen zu haben, noch dazu in einer fremden Sprache, ist übrigens ein ziemlich deutliches Lebenszeichen.",
    "gloss": {
     "klage": "queja",
     "richtet": "(sich richten gegen) va dirigida contra",
     "erfindung": "invento",
     "seelen": "almas",
     "vergessen": "olvido",
     "weise": "sabios",
     "mahnt": "(mahnen zu) invita a",
     "bescheidenheit": "modestia",
     "unbegründet": "infundada",
     "tatsache": "hecho",
     "ursprünglich": "originalmente",
     "zuständig": "(zuständig für) encargadas de",
     "schaltkreis": "circuito",
     "ausfallen": "resultar",
     "verkümmert": "se atrofia",
     "erfassen": "captar",
     "verknüpft": "enlaza",
     "hineinversetzt": "(sich hineinversetzen in) ponerse en el lugar de",
     "bruchteile": "fracciones",
     "überfliegt": "lee por arriba",
     "reiz": "estímulo",
     "zufolge": "según",
     "zeitdruck": "presión de tiempo",
     "überschätzen": "sobreestiman",
     "tippt": "teclea",
     "versunkene": "absorta",
     "lesesucht": "adicción a la lectura",
     "befallen": "atacadas (por un mal)",
     "geboten": "(Vorsicht ist geboten) conviene ser prudente",
     "geschildert": "descripto",
     "gescheitert": "fracasado",
     "eingerostet": "oxidado",
     "gewohnheit": "hábito",
     "aneignen": "(sich aneignen) adquirir",
     "unterbrechung": "interrupción",
     "lebenszeichen": "señal de vida"
    },
    "questions": [
     [
      "Welche Ironie steckt in der Geschichte aus dem «Phaidros»?",
      [
       "Der ägyptische Gott wollte die Buchstaben lieber für sich behalten",
       "Der König konnte selbst nicht lesen",
       "Platon war gegen Sokrates",
       "Die Kritik an der Schrift kennen wir nur durch die Schrift"
      ],
      "Die Kritik an der Schrift kennen wir nur durch die Schrift"
     ],
     [
      "Warum muss jedes Gehirn das Lesen neu «bauen»?",
      [
       "Kinder sprechen heute weniger",
       "Die Schulen fangen mit dem Unterricht viel zu spät an",
       "Jede Sprache hat andere Buchstaben",
       "Die Schrift ist zu jung für ein eigenes Organ"
      ],
      "Die Schrift ist zu jung für ein eigenes Organ"
     ],
     [
      "Was versteht Wolf unter «tiefem Lesen»?",
      [
       "Möglichst viele Bücher lesen",
       "Gedanken verstehen, prüfen und verbinden",
       "Einen Text mehrmals laut lesen",
       "In kurzer Zeit das Wichtigste in einem Text finden"
      ],
      "Gedanken verstehen, prüfen und verbinden"
     ],
     [
      "Was ist beim Lesen am Bildschirm besonders auffällig?",
      [
       "Viele halten sich für bessere Leser, als sie sind",
       "Man liest dort sehr viel langsamer als auf Papier",
       "Man versteht fast gar nichts mehr",
       "Junge Leute lesen gar nicht mehr"
      ],
      "Viele halten sich für bessere Leser, als sie sind"
     ],
     [
      "Was zeigt Wolfs Erfahrung mit dem Roman?",
      [
       "Man kann die Fähigkeit zurückgewinnen",
       "Man soll nur kurze Texte lesen",
       "Der Schaltkreis war zerstört",
       "Alte Romane sind schlecht geschrieben"
      ],
      "Man kann die Fähigkeit zurückgewinnen"
     ]
    ],
    "vf": [
     [
      "Maryanne Wolf liest nur noch auf Papier.",
      "steht nicht im Text"
     ],
     [
      "Der Unterschied zwischen Papier und Bildschirm ist sehr groß.",
      "falsch",
      "Der Unterschied ist nicht riesig."
     ],
     [
      "Nach Ansicht des Autors ist tiefes Lesen eine Sache der Übung.",
      "richtig"
     ],
     [
      "Im 18. Jahrhundert gab es Warnungen vor zu viel Lesen.",
      "richtig"
     ],
     [
      "Der Autor hält die Warnungen vor neuen Medien für völlig grundlos.",
      "falsch",
      "Zugleich beweist sie nicht, dass jede Warnung unbegründet wäre."
     ]
    ],
    "hunt": {
     "label": "Tocá los verbos hechos sustantivo (das Lesen, das Verschwinden)",
     "targets": [
      "vergessen",
      "verschwinden",
      "lesens",
      "lesen",
      "erkennen",
      "erfassen",
      "lesenlernen"
     ]
    }
   },
   "ascolto": {
    "title": "Auf Seite vierzig, seit November",
    "genre": "Gespräch unter Freunden",
    "es": "Dos amigos están en la puerta, a punto de tocar el timbre: hoy el grupo de lectura habla de «La montaña mágica», de Thomas Mann. Uno de los dos tiene algo que confesar.",
    "speakers": [
     "Jochen",
     "Katrin"
    ],
    "sexes": [
     "m",
     "f"
    ],
    "turns": [
     [
      "A",
      "Katrin, warte mal kurz, bevor du klingelst. Ich muss dir etwas gestehen."
     ],
     [
      "B",
      "Du hast den Wein vergessen."
     ],
     [
      "A",
      "Nein, den Wein habe ich. Ich habe das Buch nicht gelesen."
     ],
     [
      "B",
      "Den «Zauberberg»? Jochen, wir hatten drei Monate Zeit! Das war doch deine Idee!"
     ],
     [
      "A",
      "Ich weiß. Ich bin auf Seite vierzig. Seit November."
     ],
     [
      "B",
      "Und was willst du da drin gleich sagen?"
     ],
     [
      "A",
      "Na ja, ich habe mir eine Zusammenfassung angehört. Elf Minuten, beim Kochen. Junger Mann besucht seinen Cousin im Sanatorium, will drei Wochen bleiben und bleibt sieben Jahre. Das ist doch das Wesentliche, oder?"
     ],
     [
      "B",
      "Das ist, als würdest du mir erzählen, du warst in Italien, weil dir jemand eine Postkarte geschickt hat."
     ],
     [
      "A",
      "Komm, übertreib mal nicht. Ich weiß, worum es geht, und ich kenne das Ende, womit ich schon mehr weiß als Stefan. Der liest immer nur, was hinten auf dem Buch steht."
     ],
     [
      "B",
      "Wobei Stefan das wenigstens zugibt."
     ],
     [
      "A",
      "Autsch. Aber im Ernst, Katrin: Was hast du denn davon, dass du alle tausend Seiten gelesen hast? Was weißt du jetzt, was ich nicht weiß?"
     ],
     [
      "B",
      "Hm. Gute Frage. Wissen… eigentlich gar nicht so viel. Es passiert ja fast nichts. Die liegen auf dem Balkon, messen Fieber und essen fünfmal am Tag."
     ],
     [
      "A",
      "Siehst du!"
     ],
     [
      "B",
      "Nein, warte. Genau das ist es ja. Am Anfang habe ich mich furchtbar gelangweilt, weshalb ich nach hundert Seiten fast aufgehört hätte. Und dann, so um Seite dreihundert, habe ich gemerkt, dass ich gar nicht mehr sagen kann, wie viel Zeit vergangen ist. Im Buch nicht, und bei mir auch nicht. Der junge Mann verliert da oben das Gefühl für die Zeit, und ich habe es mit ihm verloren. Das kann dir keiner in elf Minuten erzählen."
     ],
     [
      "A",
      "Okay. Das kam in meiner Zusammenfassung nicht vor."
     ],
     [
      "B",
      "Eben. Das kommt in keiner vor."
     ],
     [
      "A",
      "Und gab es nichts, was dich genervt hat?"
     ],
     [
      "B",
      "Doch, natürlich! Zwei Herren streiten sich da seitenlang über Gott und die Welt, und am Ende wusste ich nicht einmal mehr, wem ich recht gebe."
     ],
     [
      "A",
      "Weißt du, was das Schlimme ist? Mit zwanzig habe ich ganze Nächte durchgelesen. Und jetzt lese ich eine Seite, und nach der Hälfte greift meine Hand ganz allein zum Handy. Ich merke das gar nicht. Plötzlich sehe ich ein Video über Waschbären."
     ],
     [
      "B",
      "Das kenne ich. Bei mir waren es Kuchenrezepte."
     ],
     [
      "A",
      "Und wie hast du es dann geschafft?"
     ],
     [
      "B",
      "Ganz einfach: Ich habe im Bus gelesen. Zwanzig Minuten hin, zwanzig Minuten zurück, und das Handy lag unten in der Tasche, unter den Äpfeln. Die erste Woche war schrecklich. In der dritten habe ich zweimal meine Haltestelle verpasst."
     ],
     [
      "A",
      "Das ist ein gutes Zeichen, oder?"
     ],
     [
      "B",
      "Das beste. Also, was machen wir jetzt? Sagst du es ihnen?"
     ],
     [
      "A",
      "Muss ich? Ich könnte doch einfach nicken und ab und zu «ja, ja, die Zeit» sagen."
     ],
     [
      "B",
      "Könntest du. Aber ich sitze daneben, und ich lache dann."
     ],
     [
      "A",
      "Na gut. Dann sage ich eben die Wahrheit: Ich bin auf Seite vierzig, und ich bleibe dran."
     ],
     [
      "B",
      "Und weißt du, was passieren wird? Stefan wird erleichtert sein. Und Monika auch. Die hat mich gestern angerufen und gefragt, ob der Cousin am Ende eigentlich gesund wird."
     ],
     [
      "A",
      "Nein!"
     ],
     [
      "B",
      "Doch. Und Peter kann heute leider nicht kommen, er schreibt, er habe plötzlich Rückenschmerzen."
     ],
     [
      "A",
      "Dann hat es ja außer dir keiner gelesen!"
     ],
     [
      "B",
      "Willkommen im Lesekreis. Und jetzt klingel endlich, der Wein wird warm."
     ]
    ],
    "gloss": {
     "gestehen": "confesar",
     "Zusammenfassung": "resumen",
     "Wesentliche": "(das Wesentliche) lo esencial",
     "womit": "con lo cual",
     "wobei": "aunque, si bien",
     "weshalb": "por lo cual",
     "zugibt": "(zugeben) admitir",
     "Waschbären": "mapaches",
     "Haltestelle": "parada",
     "verpasst": "(die Haltestelle verpassen) pasarse de parada",
     "dran": "(dranbleiben) seguir, no aflojar",
     "erleichtert": "aliviado",
     "Lesekreis": "grupo de lectura"
    },
    "questions": [
     [
      "Was gesteht Jochen vor der Tür?",
      [
       "Er hat den Wein zu Hause vergessen",
       "Er hat das falsche Buch gekauft",
       "Er hat das Buch kaum angefangen",
       "Er möchte den Lesekreis verlassen"
      ],
      "Er hat das Buch kaum angefangen"
     ],
     [
      "Was will Katrin mit der Postkarte aus Italien sagen?",
      [
       "Eine Zusammenfassung ersetzt das Lesen nicht",
       "Reisen ist schöner, als dicke Bücher zu lesen",
       "Jochen soll ihr öfter eine Karte schreiben",
       "Der Roman spielt gar nicht in Italien"
      ],
      "Eine Zusammenfassung ersetzt das Lesen nicht"
     ],
     [
      "Was hat Katrin beim Lesen erlebt?",
      [
       "Sie war schon von der ersten Seite an begeistert",
       "Sie verlor wie die Hauptfigur das Zeitgefühl",
       "Sie konnte nachts nicht mehr schlafen",
       "Sie bekam Lust auf eine Reise in die Berge"
      ],
      "Sie verlor wie die Hauptfigur das Zeitgefühl"
     ],
     [
      "Wie hat sie das dicke Buch geschafft?",
      [
       "Sie hat nur die wichtigsten Kapitel gelesen",
       "Sie hat ihr Handy verkauft",
       "Sie hat es beim Kochen gehört",
       "Sie hat jeden Tag unterwegs gelesen"
      ],
      "Sie hat jeden Tag unterwegs gelesen"
     ],
     [
      "Warum braucht sich Jochen nicht zu schämen?",
      [
       "Die anderen reden lieber über den Wein als über Bücher",
       "Die anderen haben es auch nicht gelesen",
       "Stefan hat das Buch auch schrecklich gefunden",
       "Heute kommt außer ihnen niemand"
      ],
      "Die anderen haben es auch nicht gelesen"
     ]
    ],
    "vf": [
     [
      "Jochen hatte dieses Buch selbst vorgeschlagen.",
      "richtig",
      "Das war doch deine Idee!"
     ],
     [
      "Katrin hat das Buch von Anfang an gern gelesen.",
      "falsch",
      "Am Anfang habe ich mich furchtbar gelangweilt"
     ],
     [
      "Der Lesekreis trifft sich immer bei Monika.",
      "steht nicht im Text"
     ],
     [
      "Früher hat Jochen nachts lange gelesen.",
      "richtig",
      "Mit zwanzig habe ich ganze Nächte durchgelesen."
     ],
     [
      "Stefan behauptet, er habe das ganze Buch gelesen.",
      "falsch",
      "Wobei Stefan das wenigstens zugibt."
     ]
    ],
    "citas": {
     "questions": [
      "Ich bin auf Seite vierzig. Seit November.",
      "Das kann dir keiner in elf Minuten erzählen.",
      "Der junge Mann verliert da oben das Gefühl für die Zeit, und ich habe es mit ihm verloren.",
      "Ganz einfach: Ich habe im Bus gelesen.",
      "Dann hat es ja außer dir keiner gelesen!"
     ],
     "vf": [
      "Das war doch deine Idee!",
      "Am Anfang habe ich mich furchtbar gelangweilt",
      "",
      "Mit zwanzig habe ich ganze Nächte durchgelesen.",
      "Wobei Stefan das wenigstens zugibt."
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "el tema",
      [
       "artikel",
       "lesen"
      ]
     ],
     [
      "la historia antigua",
      [
       "platon",
       "sokrates",
       "antike"
      ]
     ],
     [
      "la investigación",
      [
       "wolf",
       "forsch"
      ]
     ],
     [
      "las objeciones",
      [
       "gegen",
       "dagegen",
       "einwand",
       "allerdings"
      ]
     ],
     [
      "la conclusión",
      [
       "schluss",
       "fazit",
       "zusammenfassend"
      ]
     ]
    ],
    "genre": "zusammenfassung",
    "title": "Was mit dem Lesen geschieht",
    "fonte": "lettura",
    "min": 197,
    "max": 257,
    "t": "Schreib für eine Schulzeitschrift eine Zusammenfassung des Artikels: worum es geht, welche Rolle die Geschichte aus der Antike spielt, was die Forschung sagt, welche Gegenargumente genannt werden und zu welchem Schluss der Text kommt. Sachlich, mit eigenen Worten, mit Verweisen wie «laut» oder «zufolge».",
    "es": "Resumen del artículo para una revista escolar: tema, para qué sirve la historia de la Antigüedad, qué dice la investigación, qué se responde y a qué conclusión llega. Con tus palabras, sin opinar, usando *laut*, *zufolge* y sustantivos en vez de verbos.",
    "model": "Der Artikel geht der Frage nach, ob die digitalen Medien unsere Fähigkeit zum Lesen verändern. Zu Beginn erinnert der Autor an einen Dialog von Platon, in dem bereits die Schrift als Gefahr für das Gedächtnis dargestellt wird. Diese Geschichte aus der Antike dient als Warnung vor voreiligen Urteilen: Neue Medien wurden schon immer kritisiert, und dennoch war die Kritik nicht ganz falsch, denn jeder Gewinn bringt auch einen Verlust mit sich.\n\nAnschließend wird erklärt, dass das Lesen im Unterschied zum Sprechen nicht angeboren ist. Laut der Forscherin Maryanne Wolf muss das Gehirn dafür verschiedene Bereiche neu miteinander verbinden. Beim «tiefen Lesen» nimmt man nicht nur Informationen auf, sondern denkt mit und fühlt sich in andere ein. Am Bildschirm fehlt dafür häufig die Zeit. Studien zufolge ist das Verständnis längerer Texte auf Papier etwas besser, und viele Menschen merken nicht, wie wenig sie digital behalten.\n\nAllerdings nennt der Autor auch Gegenargumente. Insgesamt wird heute mehr gelesen als früher, und die konzentrierte Lektüre langer Romane war nie der Normalfall. Im 18. Jahrhundert hielt man sie sogar für schädlich.\n\nDer Artikel kommt zu dem Schluss, dass die Fähigkeit nicht verschwindet, sondern nur aus der Übung gerät. Als Beleg dient ein Versuch von Wolf mit sich selbst: Durch tägliches, bewusst langsames Lesen gewann sie innerhalb von zwei Wochen ihre Konzentration zurück. Tiefes Lesen ist demnach eine Gewohnheit, die sich jeder wieder aneignen kann."
   },
   "breve": {
    "title": "Eine Nacht mit der «Odyssee»",
    "genre": "Ankündigung der Stadtbibliothek",
    "es": "Una biblioteca organiza una maratón de lectura en voz alta: un día y una noche, un canto de la Odisea por hora.",
    "speaker": "Sprecher der Bibliothek",
    "voice": 0,
    "text": [
     "Ein Buch, eine Nacht, eine ganze Stadt: Am zwanzigsten November liest die Stadtbibliothek die «Odyssee» vor, einen Tag und eine Nacht lang. Um achtzehn Uhr geht es los. Zu jeder vollen Stunde beginnt einer der vierundzwanzig Gesänge.",
     "Dafür werden sechsundneunzig Stimmen gesucht, wobei jeder etwa zehn Minuten liest. Üben muss man nicht, auch Fehler sind willkommen. Anmelden kann man sich bis zum dritten November, allerdings nicht im Internet, sondern nur in der Bibliothek selbst.",
     "Wer lieber zuhört, kann kommen und gehen, wann er möchte. Bitte bringen Sie ein Kissen mit, denn die Stühle sind hart. Handys bleiben am Eingang, wodurch es im Saal hoffentlich still wird.",
     "Um Mitternacht gibt es Suppe, um sechs Uhr Frühstück. Beides ist umsonst. Wer alle Gesänge hört, bekommt eine Urkunde. Letztes Jahr waren das drei Personen, und zwei davon haben geschlafen."
    ],
    "tabella": [
     [
      "Beginn der Lesung (Uhr)",
      "18",
      [
       "achtzehn",
       "18 Uhr",
       "achtzehn Uhr",
       "18:00"
      ]
     ],
     [
      "Zahl der gesuchten Stimmen",
      "96",
      [
       "sechsundneunzig"
      ]
     ],
     [
      "Lesezeit pro Person (Minuten)",
      "10",
      [
       "zehn",
       "zehn Minuten"
      ]
     ],
     [
      "Anmeldung bis zum",
      "3. November",
      [
       "dritter November",
       "dritten November",
       "3.11."
      ]
     ],
     [
      "Was man mitbringen soll",
      "Kissen",
      [
       "ein Kissen",
       "das Kissen"
      ]
     ]
    ],
    "info": [
     [
      "Man muss nicht perfekt vorlesen können.",
      true
     ],
     [
      "Man kann sich auch im Internet anmelden.",
      false
     ],
     [
      "Zuhörer dürfen jederzeit gehen.",
      true
     ],
     [
      "Im Saal darf man das Handy benutzen.",
      false
     ],
     [
      "Das Frühstück kostet nichts.",
      true
     ],
     [
      "Die Suppe gibt es um sechs Uhr morgens.",
      false
     ]
    ],
    "gloss": {
     "Gesänge": "cantos (las partes de la Odisea)",
     "wobei": "y en eso, y cada uno… (agrega un detalle)",
     "allerdings": "eso sí, sin embargo",
     "Kissen": "almohadón",
     "wodurch": "con lo cual",
     "Urkunde": "diploma"
    },
    "citas": {
     "tabella": [
      "Um achtzehn Uhr geht es los.",
      "Dafür werden sechsundneunzig Stimmen gesucht, wobei jeder etwa zehn Minuten liest.",
      "Dafür werden sechsundneunzig Stimmen gesucht, wobei jeder etwa zehn Minuten liest.",
      "Anmelden kann man sich bis zum dritten November, allerdings nicht im Internet, sondern nur in der Bibliothek selbst.",
      "Bitte bringen Sie ein Kissen mit, denn die Stühle sind hart."
     ],
     "info": [
      "Üben muss man nicht, auch Fehler sind willkommen.",
      "Anmelden kann man sich bis zum dritten November, allerdings nicht im Internet, sondern nur in der Bibliothek selbst.",
      "Wer lieber zuhört, kann kommen und gehen, wann er möchte.",
      "Handys bleiben am Eingang, wodurch es im Saal hoffentlich still wird.",
      "Um Mitternacht gibt es Suppe, um sechs Uhr Frühstück. Beides ist umsonst.",
      "Um Mitternacht gibt es Suppe, um sechs Uhr Frühstück."
     ]
    }
   }
  },
  {
   "week": 51,
   "level": "C1",
   "fuente": "w-51",
   "ascolto": {
    "title": "Mama, das heißt Grüezi",
    "genre": "Videoanruf in der Familie",
    "es": "Anja se mudó con su hija de Hamburgo a Zúrich. Le cuenta por videollamada a su padre cómo es vivir en un país donde se habla alemán, pero no el de ella.",
    "speakers": [
     "Anja, in Zürich",
     "Klaus, ihr Vater in Hamburg"
    ],
    "sexes": [
     "f",
     "m"
    ],
    "turns": [
     [
      "A",
      "Hallo Papa! Kannst du mich hören?"
     ],
     [
      "B",
      "Ich höre dich, aber ich sehe nur deine Stirn. So, jetzt ist es besser. Na, wie geht es euch in Zürich? Und wo ist meine Enkelin?"
     ],
     [
      "A",
      "Im Kindergarten. Stell dir vor, Mia hat mich gestern korrigiert."
     ],
     [
      "B",
      "Mia? Die ist doch erst fünf!"
     ],
     [
      "A",
      "Eben. Wir standen beim Bäcker, ich sage «Guten Tag», und sie zieht mich am Ärmel und flüstert: Mama, das heißt Grüezi. Und zwar so, als ob ich sie blamiert hätte."
     ],
     [
      "B",
      "Nein! Und was hast du gemacht?"
     ],
     [
      "A",
      "Ich habe Grüezi gesagt. Die Verkäuferin hat gelächelt und gemeint, das sei sehr nett, aber ich müsse mir keine Mühe geben."
     ],
     [
      "B",
      "Na, das ist ja fast eine Beleidigung."
     ],
     [
      "A",
      "Das habe ich zuerst auch gedacht. Aber ich glaube, sie hat es freundlich gemeint. Weißt du, ich dachte ja, ich ziehe in ein Land, in dem man Deutsch spricht, also wird es leicht. Und dann saß ich beim ersten Elternabend und habe kein Wort verstanden."
     ],
     [
      "B",
      "Haben sie denn kein Hochdeutsch gesprochen?"
     ],
     [
      "A",
      "Doch, mit mir schon. Das war ja das Unangenehme. Alle reden, alle lachen, dann schauen sie mich an und wechseln die Sprache. Als ob jemand das Licht anmachte."
     ],
     [
      "B",
      "Na ja, das ist doch höflich."
     ],
     [
      "A",
      "Ist es auch. Aber man fühlt sich wie ein Gast, für den man extra das gute Geschirr holt. Irgendwann habe ich gesagt, sie sollten ruhig weiterreden, ich käme schon mit."
     ],
     [
      "B",
      "Und, kamst du mit?"
     ],
     [
      "A",
      "Nicht die Spur. Ich habe zwei Stunden lang genickt. Am Ende hatte ich versprochen, für das Sommerfest vierzig Würste zu grillen."
     ],
     [
      "B",
      "Vierzig? Kannst du denn grillen?"
     ],
     [
      "A",
      "Nein. Die Hälfte war schwarz. Aber seitdem kennen mich alle."
     ],
     [
      "B",
      "Und die Kleine? Redet die jetzt den ganzen Tag so? Nicht dass sie ihren Opa bald nicht mehr versteht."
     ],
     [
      "A",
      "Das ist das Verrückte. Im Kindergarten redet sie wie die anderen Kinder. Kaum sind wir zu Hause, redet sie wieder wie wir. Sie wechselt, ohne nachzudenken. Die Erzieherin meinte, das sei ganz normal, und wir sollten zu Hause einfach so sprechen wie immer."
     ],
     [
      "B",
      "Also, ich mache mir da schon Sorgen. Später in der Schule muss sie doch richtiges Deutsch schreiben."
     ],
     [
      "A",
      "Papa, jetzt klingst du aber wie ein Leserbrief. Was heißt denn richtiges Deutsch? Wenn Oma in der Küche Platt gesprochen hat, hast du da auch gesagt, das sei falsch?"
     ],
     [
      "B",
      "Das war etwas anderes."
     ],
     [
      "A",
      "Warum?"
     ],
     [
      "B",
      "Weil… na ja. Weil es deine Oma war."
     ],
     [
      "A",
      "Siehst du."
     ],
     [
      "B",
      "Weißt du, mit uns Kindern hat sie nie Platt gesprochen. Nur mit ihrer Schwester. Sie hat immer gesagt, das bringe uns nichts, in der Stadt lache man nur darüber. Heute ärgert mich das. Ich verstehe es noch, aber wenn ich es selbst versuche, klingt es, als ob ich Theater spielte."
     ],
     [
      "A",
      "Und genau das will ich bei Mia nicht. Die soll beides behalten."
     ],
     [
      "B",
      "Hm. Da hast du wohl recht. Aber dann bring ihr auch bei, dass man bei mir «Moin» sagt. Den ganzen Tag. Auch abends."
     ],
     [
      "A",
      "Das weiß sie längst. Letzte Woche hat sie es allen Kindern in ihrer Gruppe beigebracht. Jetzt begrüßen sich mitten in Zürich achtzehn Kinder mit «Moin»."
     ],
     [
      "B",
      "Achtzehn? Das ist ja fast eine Eroberung! Und was sagt die Erzieherin dazu?"
     ],
     [
      "A",
      "Sie finde das sehr charmant, hat sie gesagt. Sie mache sich nur ein bisschen Sorgen, was die Eltern davon halten."
     ],
     [
      "B",
      "Dann lade die Eltern doch mal nach Hamburg ein."
     ],
     [
      "A",
      "Alle?"
     ],
     [
      "B",
      "Natürlich alle. Und die Würste grille ich."
     ]
    ],
    "gloss": {
     "Stirn": "frente (de la cara)",
     "Ärmel": "manga",
     "blamiert": "(jemanden blamieren) hacerle pasar vergüenza a alguien",
     "Mühe": "(sich Mühe geben) esforzarse",
     "Beleidigung": "ofensa",
     "Elternabend": "reunión de padres",
     "Geschirr": "vajilla",
     "käme": "(mitkommen) seguir el hilo; acá, lo que ella dijo que podía",
     "Spur": "(nicht die Spur) ni ahí, para nada",
     "kaum": "(kaum sind wir zu Hause) apenas llegamos a casa",
     "Erzieherin": "maestra jardinera",
     "Platt": "bajo alemán, la lengua del norte",
     "beigebracht": "(jemandem etwas beibringen) enseñarle algo a alguien",
     "Eroberung": "conquista",
     "halten": "(halten von) pensar de, opinar de"
    },
    "questions": [
     [
      "Warum zieht Mia ihre Mutter am Ärmel?",
      [
       "Sie möchte unbedingt ein Brötchen haben",
       "Der Gruß ihrer Mutter ist ihr peinlich",
       "Sie versteht nicht, was die Verkäuferin sagt",
       "Sie will schnell zurück in den Kindergarten"
      ],
      "Der Gruß ihrer Mutter ist ihr peinlich"
     ],
     [
      "Wie hat sich Anja beim ersten Elternabend gefühlt?",
      [
       "Fremd, obwohl alle höflich waren",
       "Stolz, weil sie besseres Hochdeutsch sprach",
       "Willkommen, weil alle mit ihr lachten",
       "Wütend, weil niemand mit ihr redete"
      ],
      "Fremd, obwohl alle höflich waren"
     ],
     [
      "Wie kam es zu den vierzig Würsten?",
      [
       "Sie hatte mit der Erzieherin gewettet",
       "Mia hatte sie den anderen Kindern versprochen",
       "Sie wollte sich bei den Eltern entschuldigen",
       "Sie hatte genickt, ohne etwas zu verstehen"
      ],
      "Sie hatte genickt, ohne etwas zu verstehen"
     ],
     [
      "Was ärgert Klaus heute?",
      [
       "Dass Mia in Zürich nicht mehr so spricht wie er",
       "Dass seine Mutter zu viel Platt gesprochen hat",
       "Dass er Platt als Kind nicht gelernt hat",
       "Dass Anja aus Hamburg weggezogen ist"
      ],
      "Dass er Platt als Kind nicht gelernt hat"
     ],
     [
      "Wie geht Mia mit den beiden Sprachen um?",
      [
       "Sie mischt beide in jedem Satz",
       "Sie wechselt je nach Ort",
       "Sie spricht nur noch wie die anderen Kinder",
       "Sie redet zu Hause kaum noch"
      ],
      "Sie wechselt je nach Ort"
     ]
    ],
    "vf": [
     [
      "Die Erzieherin rät der Familie, zu Hause anders zu sprechen.",
      "falsch",
      "wir sollten zu Hause einfach so sprechen wie immer"
     ],
     [
      "Mia hat den anderen Kindern einen Gruß aus Hamburg beigebracht.",
      "richtig",
      "Letzte Woche hat sie es allen Kindern in ihrer Gruppe beigebracht."
     ],
     [
      "Anja arbeitet in Zürich in einer Bank.",
      "steht nicht im Text"
     ],
     [
      "Klaus' Mutter sprach mit ihrer Schwester Platt.",
      "richtig",
      "Nur mit ihrer Schwester."
     ],
     [
      "Klaus hat Anja schon in Zürich besucht.",
      "steht nicht im Text"
     ]
    ],
    "citas": {
     "questions": [
      "Und zwar so, als ob ich sie blamiert hätte.",
      "Aber man fühlt sich wie ein Gast, für den man extra das gute Geschirr holt.",
      "Ich habe zwei Stunden lang genickt. Am Ende hatte ich versprochen, für das Sommerfest vierzig Würste zu grillen.",
      "Weißt du, mit uns Kindern hat sie nie Platt gesprochen. Nur mit ihrer Schwester. Sie hat immer gesagt, das bringe uns nichts, in der Stadt lache man nur darüber. Heute ärgert mich das.",
      "Kaum sind wir zu Hause, redet sie wieder wie wir. Sie wechselt, ohne nachzudenken."
     ],
     "vf": [
      "wir sollten zu Hause einfach so sprechen wie immer",
      "Letzte Woche hat sie es allen Kindern in ihrer Gruppe beigebracht.",
      "",
      "Nur mit ihrer Schwester.",
      ""
     ]
    }
   },
   "compito": {
    "punti": [
     [
      "el ejemplo de Austria",
      [
       "österreich",
       "protokoll"
      ]
     ],
     [
      "el ejemplo de Suiza",
      [
       "schweiz",
       "mundart",
       "zürich"
      ]
     ],
     [
      "las razones y las objeciones",
      [
       "identität",
       "kritiker",
       "gegner"
      ]
     ],
     [
      "la conclusión",
      [
       "zentren",
       "schluss"
      ]
     ]
    ],
    "genre": "zusammenfassung",
    "title": "Wem gehört die deutsche Sprache?",
    "fonte": "lettura",
    "min": 200,
    "max": 260,
    "t": "Schreib für Leute, die nach Wien oder Zürich ziehen, eine Zusammenfassung des Textes «Erdäpfelsalat bleibt Erdäpfelsalat»: die Beispiele aus Österreich und aus der Schweiz, die Gründe, die der Text nennt, die Gegenargumente und die Schlussfolgerung. Sachlich und mit eigenen Worten.",
    "es": "Resumen para quien se muda a Viena o a Zúrich: los ejemplos de Austria y de Suiza, las razones, las objeciones y la conclusión. Con tus palabras, sin opinar.",
    "model": "Der Text beschäftigt sich mit der Frage, warum über einzelne Wörter der deutschen Sprache so heftig gestritten wird. Als Beispiele dienen Österreich und die Schweiz.\n\nVor der Volksabstimmung über den Beitritt zur Europäischen Union fürchteten 1994 viele Österreicher, ihre Eigenart zu verlieren. Aus diesem Grund wurde dem Vertrag ein Protokoll mit 23 Ausdrücken beigefügt, die in der EU den bundesdeutschen gleichgestellt sind. Kritiker bemängelten allerdings, dass es darin nur um Lebensmittel geht. Der Text erklärt das Bedürfnis nach eigenen Wörtern auch historisch: Nach 1945 wollte sich das Land von Deutschland abgrenzen, nicht zuletzt, um weniger über die eigene Beteiligung sprechen zu müssen.\n\nIn der Schweiz ist die Lage komplizierter, denn dort unterscheiden sich Schrift und gesprochene Sprache. 2011 entschied sich eine knappe Mehrheit im Kanton Zürich dafür, dass im Kindergarten Mundart gesprochen wird. Die Befürworter verwiesen auf Kultur und Identität. Die Gegner gaben zu bedenken, dass Kinder aus anderssprachigen Familien so später mit der Sprache der Schule in Kontakt kommen.\n\nDer Text kommt zu dem Schluss, dass die deutsche Sprache mehrere gleichberechtigte Zentren hat. Als Vergleich nennt er das Spanische in Argentinien, das ebenfalls keine Erlaubnis aus Europa brauche. Wer umzieht, wird mit dem Wortschatz aus Deutschland zwar verstanden, gewinnt aber Sympathie, wenn er die Wörter des Ortes benutzt."
   },
   "breve": {
    "title": "Rezept der Woche: Erdäpfelsalat",
    "genre": "Rezept im Radio",
    "es": "Una cocinera de Viena da por radio la receta de la ensalada de papas de la abuela.",
    "speaker": "Köchin aus Wien",
    "voice": 1,
    "text": [
     "Willkommen zu unserem Rezept der Woche. Heute gibt es Erdäpfelsalat, und zwar ohne Mayonnaise. Meine Großmutter sagte immer, die gehöre aufs Brot und nicht in den Salat.",
     "Sie brauchen ein Kilo kleine, feste Erdäpfel. Kochen Sie sie mit der Schale, etwa fünfundzwanzig Minuten lang. Dann schälen Sie sie, solange sie noch heiß sind. Das ist unangenehm, aber wichtig: Sind sie einmal kalt, nehmen sie die Soße nicht mehr auf.",
     "Für die Soße erhitzen Sie einen Viertelliter Rindsuppe. Dazu kommen drei Esslöffel Essig, ein Löffel Senf, eine klein geschnittene Zwiebel, Salz, Pfeffer und ein bisschen Zucker. Das Öl geben Sie erst ganz am Schluss dazu.",
     "Gießen Sie die Soße über die Scheiben und rühren Sie vorsichtig, als ob Sie ein Baby badeten. Danach muss der Salat mindestens eine halbe Stunde ziehen. Die Menge reicht für vier Personen. Bei uns zu Hause hat sie allerdings immer nur für zwei gereicht."
    ],
    "tabella": [
     [
      "Kochzeit (Minuten)",
      "25",
      [
       "fünfundzwanzig"
      ]
     ],
     [
      "Esslöffel Essig",
      "3",
      [
       "drei",
       "drei Esslöffel",
       "3 Esslöffel"
      ]
     ],
     [
      "Menge der Suppe",
      "1/4 Liter",
      [
       "Viertelliter",
       "ein Viertelliter",
       "einen Viertelliter",
       "ein viertel Liter",
       "250 ml",
       "250 Milliliter",
       "0,25 Liter"
      ]
     ],
     [
      "Was zum Schluss dazukommt",
      "Öl",
      [
       "das Öl"
      ]
     ],
     [
      "Der Salat muss ziehen (mindestens)",
      "30 Minuten",
      [
       "halbe Stunde",
       "eine halbe Stunde",
       "dreißig Minuten"
      ]
     ]
    ],
    "info": [
     [
      "Die Erdäpfel schält man, wenn sie noch heiß sind.",
      true
     ],
     [
      "In den Salat kommt Mayonnaise.",
      false
     ],
     [
      "In die Soße kommt auch etwas Zucker.",
      true
     ],
     [
      "Man schält die Erdäpfel vor dem Kochen.",
      false
     ],
     [
      "Das Rezept ist für vier Personen gedacht.",
      true
     ],
     [
      "Der Salat muss über Nacht im Kühlschrank stehen.",
      false
     ]
    ],
    "gloss": {
     "Erdäpfel": "papas (en Austria)",
     "Schale": "cáscara",
     "schälen": "pelar",
     "Rindsuppe": "caldo de carne (en Austria)",
     "Essig": "vinagre",
     "Senf": "mostaza",
     "Scheiben": "rodajas",
     "ziehen": "(ziehen lassen) dejar reposar para que tome sabor"
    },
    "citas": {
     "tabella": [
      "Kochen Sie sie mit der Schale, etwa fünfundzwanzig Minuten lang.",
      "Dazu kommen drei Esslöffel Essig, ein Löffel Senf, eine klein geschnittene Zwiebel, Salz, Pfeffer und ein bisschen Zucker.",
      "Für die Soße erhitzen Sie einen Viertelliter Rindsuppe.",
      "Das Öl geben Sie erst ganz am Schluss dazu.",
      "Danach muss der Salat mindestens eine halbe Stunde ziehen."
     ],
     "info": [
      "Dann schälen Sie sie, solange sie noch heiß sind.",
      "Heute gibt es Erdäpfelsalat, und zwar ohne Mayonnaise.",
      "Dazu kommen drei Esslöffel Essig, ein Löffel Senf, eine klein geschnittene Zwiebel, Salz, Pfeffer und ein bisschen Zucker.",
      "Kochen Sie sie mit der Schale, etwa fünfundzwanzig Minuten lang.",
      "Die Menge reicht für vier Personen.",
      ""
     ]
    }
   }
  }
 ],
 "cellStop": [
  "um",
  "uhr",
  "am",
  "im",
  "in",
  "der",
  "die",
  "das",
  "den",
  "dem",
  "ab",
  "bis",
  "gegen",
  "seit",
  "etwa",
  "rund",
  "ungefähr",
  "knapp",
  "cent",
  "prozent",
  "grad",
  "minuten",
  "stunden",
  "jahr",
  "jahre",
  "wochen",
  "kilo",
  "gleis",
  "zimmer",
  "wagen",
  "nummer"
 ]
};
  if (typeof module === "object" && module.exports) module.exports = root.TRAMO_DATA;
})(typeof window !== "undefined" ? window : globalThis);
