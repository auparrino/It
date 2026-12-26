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
   }
  },
  {
   "week": 28,
   "level": "B2",
   "fuente": "w-28",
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
   }
  },
  {
   "week": 30,
   "level": "B2",
   "fuente": "w-30",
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
   }
  },
  {
   "week": 32,
   "level": "B2",
   "fuente": "w-32",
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
   }
  },
  {
   "week": 34,
   "level": "B2",
   "fuente": "w-34",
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
   }
  },
  {
   "week": 36,
   "level": "B2",
   "fuente": "w-36",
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
   }
  },
  {
   "week": 38,
   "level": "B2",
   "fuente": "w-38",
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
   }
  },
  {
   "week": 41,
   "level": "C1",
   "fuente": "w-41",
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
   }
  },
  {
   "week": 43,
   "level": "C1",
   "fuente": "w-43",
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
    "text": "Als ich nach Leipzig zog, konnte ich genug Deutsch, um einen Mietvertrag zu lesen, und zu wenig, um meine Nachbarin zu verstehen. Das lag nicht am Dialekt. Es lag an der Wurst.\n\nAm zweiten Abend erzählte ich Frau Kretschmar im Treppenhaus, ich wisse noch nicht, ob ich das Schlafzimmer zur Straße oder zum Hof nehmen solle. «Das ist mir Wurst», sagte sie freundlich und ging weiter. Ich stand da mit meinem Karton. In meinem Kopf lag plötzlich eine Wurst, groß und unerklärlich, und niemand kam, um sie wegzuräumen. Später schlug ich nach: Es bedeutet, dass einem etwas egal ist. Warum ausgerechnet Wurst, ist umstritten. Vielleicht, weil sie zwei Enden hat und es gleichgültig ist, an welchem man anfängt. Vielleicht, weil hineinkommt, was gerade da ist. Seitdem betrachte ich Metzgereien mit Respekt.\n\nEine Sprache lernt man in drei Stufen. In der ersten versteht man die Wörter nicht. In der zweiten versteht man die Wörter, aber nicht den Satz. Diese zweite Stufe ist die gefährlichere, denn man sieht dabei klug aus. Mein Chef sagte einmal in einer Besprechung, wir sollten aufhören, um den heißen Brei herumzureden. Ich nickte ernst und dachte: Welcher Brei? Meine Kollegin fand, er habe den Nagel auf den Kopf getroffen. Ein Brei, ein Nagel, ein Kopf. Ich verstand nur Bahnhof, und auch das, so erfuhr ich, sagt man hier so. Es soll von müden Soldaten stammen, die am Ende des Ersten Weltkriegs an nichts anderes mehr denken konnten als an die Heimfahrt. Egal, was man ihnen sagte: Sie hörten nur noch Bahnhof. Von allen deutschen Redewendungen ist mir diese die liebste. Sie klingt komisch und ist traurig. Darin ähnelt sie dem Tango.\n\nUmgekehrt habe ich einiges angerichtet. Ich habe wörtlich übersetzt, aus Stolz und aus Bequemlichkeit. In Buenos Aires sagt man von jemandem, der Unsinn redet, er schicke Obst. Ich habe das in einer Kneipe versucht. Man hat mich gefragt, welches. Und als ich bei einem Abendessen erklärte, ich hätte die Batterien aufgeladen, um endlich mein Studium abzuschließen, brachte mir der Gastgeber ein Kabel.\n\nMit der Zeit begriff ich, dass Redewendungen kein Schmuck sind, den man einer Sprache umhängt, wenn die Grammatik fertig ist. Sie sind eher wie die Möbel in einem Haus, in das man einzieht, während die alten Bewohner noch darin leben. Man weiß nicht, wer sie dort hingestellt hat und warum. Man stößt sich daran. Eines Nachts geht man im Dunkeln in die Küche, und man stößt sich nicht mehr. Dann wohnt man da.\n\nBei mir geschah das an einem Dienstag. Frau Kretschmar stand wieder im Treppenhaus und fragte, ob es mich störe, wenn sie sonntags Klavier spiele. «Das ist mir Wurst», sagte ich, ohne nachzudenken. Sie lachte so laut, dass im dritten Stock eine Tür aufging. Es war nämlich, wie sie mir erklärte, ein bisschen unhöflich. Zu einer Dame von achtzig Jahren sagt man das nicht. Man sagt: Aber nein, gern.\n\nDas ist die dritte Stufe: Man kennt den Ausdruck, man benutzt ihn, und man benutzt ihn falsch. Ich nehme an, dass es noch eine vierte gibt. Frau Kretschmar meint, die habe sie selbst nie erreicht. Dann hat sie mir Kartoffelsuppe gegeben, und wir haben über das Wetter geredet, ganz ohne Brei.",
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
      "Worin bestand der Fehler bei «Das ist mir Wurst»?",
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
      "Woher «Das ist mir Wurst» kommt, weiß man nicht genau.",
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
    "model": "Lieber Jonas,\n\ndu ziehst also wirklich nach Buenos Aires! Ich habe gerade eine Kolumne gelesen, die perfekt zu dir passt. Ein Argentinier erzählt darin, wie er in Leipzig nur Bahnhof verstanden hat. Bei dir wird es umgekehrt sein, deshalb bekommst du von mir eine kleine Einführung.\n\nWenn jemand sagt, etwas sei «un quilombo», dann herrscht dort Chaos. Das wirst du oft hören, zum Beispiel über den Verkehr. «Estar al horno» heißt wörtlich «im Ofen sein» und bedeutet, dass man große Probleme hat. Und wenn dir ein Kollege «Ponete las pilas» zuruft, sollst du keine Batterien kaufen: Du sollst dich endlich anstrengen.\n\nPass auf mit dem ersten Ausdruck! Unter Freunden benutzt ihn jeder, aber in einem Bewerbungsgespräch wäre er so unpassend wie «Das ist mir Wurst» bei einer alten Dame. Hör am Anfang lieber genau zu, wer was zu wem sagt.\n\nUnd hab keine Angst vor Fehlern. Die Leute werden lachen, aber freundlich, und meistens bekommst du danach einen Mate. Ich habe in Deutschland monatelang falsche Sachen gesagt, und die besten Freundschaften haben genau so angefangen.\n\nÜbrigens: Zieh dich warm an, wenn du im Juli ankommst. Das meine ich ausnahmsweise wörtlich.\n\nSchreib mir, sobald du da bist!\nDein Tomás"
   }
  },
  {
   "week": 45,
   "level": "C1",
   "fuente": "w-45",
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
   }
  },
  {
   "week": 47,
   "level": "C1",
   "fuente": "w-47",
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
   }
  },
  {
   "week": 49,
   "level": "C1",
   "fuente": "w-49",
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
   }
  },
  {
   "week": 51,
   "level": "C1",
   "fuente": "w-51",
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
   }
  }
 ]
};
  if (typeof module === "object" && module.exports) module.exports = root.TRAMO_DATA;
})(typeof window !== "undefined" ? window : globalThis);
