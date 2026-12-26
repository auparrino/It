/* «¿Por qué va así?» del alemán: preguntas de gramática dentro de las lecturas de
   las semanas 2 a 26. t: palabra marcada; n: cuál de sus apariciones; w: semana
   cuya lección explica la regla; a: la razón correcta. */
(function (root) { "use strict"; root.GRAMLET_DATA = {
  "w-02": [
    { t: "wohnt", n: 1, w: 2, q: "¿Por qué dice *Als Kind wohnt sie* y no «Als Kind sie wohnt»?",
      o: ["porque la oración es una pregunta", "porque el sujeto va al final", "porque el verbo va en segundo lugar"], a: 2,
      x: "En la afirmativa el verbo conjugado va segundo: si abre otra cosa (*Als Kind*), el sujeto pasa detrás." },
    { t: "philosophin", n: 1, w: 2, q: "¿Por qué dice *Sie ist Philosophin* y no «eine Philosophin»?",
      o: ["porque es una profesión", "porque está en plural", "porque es un nombre propio"], a: 0,
      x: "La profesión sola, después de *sein*, va sin artículo, como en castellano: *Sie ist Philosophin*, es filósofa." },
    { t: "ist", n: 11, w: 2, q: "¿Por qué el verbo va primero en *Ist er ein Monster?*",
      o: ["porque empieza con una palabra W", "porque se contesta con sí o no", "porque el sujeto está en plural"], a: 1,
      x: "En la pregunta de sí o no el verbo va primero y el sujeto, después: *Ist er…?*" }
  ],
  "w-02b": [
    { t: "heißt", n: 1, w: 2, q: "¿Por qué Marta dice *Wie heißt du?* y no «Wie heißen Sie?»?",
      o: ["porque Paul es un amigo", "porque Paul es mayor", "porque son dos personas"], a: 0,
      x: "A un amigo se le dice *du*: *du heißt*. *Sie heißen* es para alguien que tratás de usted." },
    { t: "wohnen", n: 1, w: 2, q: "¿Por qué el verbo va primero en *Wohnen Sie hier?*",
      o: ["porque pregunta por un lugar", "porque se contesta con sí o no", "porque es una orden"], a: 1,
      x: "Sin palabra que pregunte, el verbo abre: *Wohnen Sie…?*" }
  ],
  "w-03": [
    { t: "das", n: 3, w: 3, q: "¿Por qué dice *das Zimmer* y no «die», si en castellano es «la habitación»?",
      o: ["porque Zimmer es masculino", "porque Zimmer está en plural", "porque Zimmer es neutro"], a: 2,
      x: "El género alemán no sigue al castellano: *das Zimmer* es neutro. Aprendé la palabra con su artículo." },
    { t: "sie", n: 1, w: 3, q: "¿Por qué dice *sie ist auf Latein* y no «es»?",
      o: ["porque retoma *ein Buch*", "porque retoma *die Bibel*", "porque retoma *das Zimmer*"], a: 1,
      x: "El pronombre sigue al artículo, también con cosas: *der* → *er*, *die* → *sie*, *das* → *es*." },
    { t: "keine", n: 1, w: 3, q: "¿Por qué dice *keine große Stadt* y no «nicht große Stadt»?",
      o: ["porque niega un nombre que iría con *eine*", "porque niega un verbo y no un nombre", "porque niega un nombre propio"], a: 0,
      x: "Un sustantivo que iría con *ein* o *eine* se niega con *kein* o *keine*." }
  ],
  "w-03b": [
    { t: "die", n: 3, w: 3, q: "¿Por qué dice *die Stühle*, si la silla es *der Stuhl*?",
      o: ["porque es femenina", "porque está primero", "porque son varias"], a: 2,
      x: "En plural, el artículo es siempre *die*: *der Stuhl, die Stühle*." },
    { t: "kein", n: 2, w: 3, q: "¿Por qué dice *Mozart ist kein Mann* y no «nicht ein Mann»?",
      o: ["porque «no es un» es una palabra", "porque Mozart es un nombre", "porque *nicht* va con mujeres"], a: 0,
      x: "«No un» se dice *kein*: *ein* con una *k* adelante." }
  ],
  "w-04": [
    { t: "einen", n: 1, w: 4, q: "¿Por qué dice *einen Plan* y no «ein Plan»?",
      o: ["porque Plan es neutro", "porque el plan es el sujeto", "porque el plan es lo que tienen"], a: 2,
      x: "El objeto directo va en acusativo, y ahí cambia el masculino: *ein Plan* → *einen Plan*." },
    { t: "hat", n: 1, w: 4, q: "¿Por qué dice *hat* y no «haben», si en la familia son muchos?",
      o: ["porque el sujeto es *Geld*", "porque *die Familie* es singular", "porque *die Familie* es plural"], a: 1,
      x: "El verbo sigue al sujeto: *die Familie* es una sola, entonces *hat*. *haben* pierde la *b* con *du* y *er/sie/es*." },
    { t: "brüder", n: 1, w: 3, q: "¿Por qué dice *Brüder* y no «Bruders»?",
      o: ["porque su plural solo pone diéresis", "porque acá está en singular", "porque es una palabra extranjera"], a: 0,
      x: "El plural alemán tiene varios modelos y la *-s* es poco común: *der Bruder* → *die Brüder*, como *Apfel* → *Äpfel*." }
  ],
  "w-04b": [
    { t: "einen", n: 3, w: 4, q: "¿Por qué dice *Einen Hund hat sie nicht* y no «Ein Hund»?",
      o: ["porque el perro va primero", "porque el perro es lo que tiene", "porque el perro es de otro"], a: 1,
      x: "Lo que tenés va en acusativo, aunque abra la frase: *einen Hund*." },
    { t: "keine", n: 1, w: 4, q: "¿Por qué dice *keine Zeit* y no «nicht Zeit»?",
      o: ["porque niega un verbo", "porque *Zeit* es plural", "porque niega un sustantivo"], a: 2,
      x: "A un sustantivo sin *der* o *die* se lo niega con *kein-*: *keine Zeit*." }
  ],
  "w-05": [
    { t: "eine", n: 1, w: 4, q: "¿Por qué dice *eine Idee* y no «einen Idee», si es lo que tiene?",
      o: ["porque Idee es masculino", "porque Idee es femenino", "porque Idee es neutro"], a: 1,
      x: "En acusativo solo cambia el masculino (*einen*); el femenino queda igual: *eine Idee*." },
    { t: "zweiundvierzig", n: 1, w: 5, q: "¿Por qué *zweiundvierzig* es 42 y no 24?",
      o: ["porque primero se dice la decena", "porque *vierzig* quiere decir 20", "porque primero se dice la unidad"], a: 2,
      x: "Del 21 al 99 va la unidad, *und* y la decena, todo junto: *zwei-und-vierzig*, «dos y cuarenta»." },
    { t: "kauft", n: 1, w: 2, q: "¿Por qué *kauft* va antes de *die Universität*?",
      o: ["porque «1978» ocupa el primer lugar", "porque la oración es una pregunta", "porque la oración es una orden"], a: 0,
      x: "El verbo va segundo: si la oración abre con el año, el sujeto pasa detrás del verbo." }
  ],
  "w-05b": [
    { t: "fünfundzwanzig", n: 1, w: 5, q: "¿Por qué 25 se dice *fünfundzwanzig*?",
      o: ["porque primero va el cinco", "porque primero va el veinte", "porque es un precio"], a: 0,
      x: "Los números de dos cifras se dicen al revés: cinco-y-veinte." },
    { t: "cent", n: 1, w: 5, q: "¿Por qué dice *neunundzwanzig Cent* y no «Cents»?",
      o: ["porque es menos de un euro", "porque detrás de un número no cambia", "porque está escrito en letras"], a: 1,
      x: "Con un número, *Euro* y *Cent* quedan igual: *zehn Euro, acht Cent*." }
  ],
  "w-06": [
    { t: "schläft", n: 1, w: 6, q: "¿Por qué dice *Kant schläft* y no «Kant schlaft»?",
      o: ["porque la diéresis marca el plural", "porque con *ihr* la *a* pasa a *ä*", "porque con *er* la *a* pasa a *ä*"], a: 2,
      x: "*schlafen* cambia la vocal solo con *du* y *er/sie/es*: *du schläfst, er schläft*, pero *ihr schlaft*." },
    { t: "halb", n: 1, w: 6, q: "¿Por qué *halb vier* son las 3:30 y no las 4:30?",
      o: ["porque faltan quince minutos para las cuatro", "porque falta media hora para las cuatro", "porque pasó media hora de las cuatro"], a: 1,
      x: "*halb* + hora es media hora antes de la hora que se nombra: *halb vier* = 3:30." },
    { t: "den", n: 2, w: 4, q: "¿Por qué dice *den Hut* y no «der Hut»?",
      o: ["porque el sombrero es lo que agarra", "porque el sombrero es el sujeto", "porque Hut es neutro"], a: 0,
      x: "El objeto directo va en acusativo, y el masculino cambia: *der Hut* → *den Hut*." }
  ],
  "w-06b": [
    { t: "isst", n: 1, w: 6, q: "¿Por qué dice *sie isst* y no «sie esst»?",
      o: ["porque son muchos fideos", "porque es domingo", "porque la vocal cambia con *sie*"], a: 2,
      x: "*essen* pasa de *e* a *i* con *du* y con *er/sie*: *sie isst*." },
    { t: "halb", n: 1, w: 6, q: "*Um halb vier*: ¿a qué hora vuelve Herr Krause?",
      o: ["a las tres y media", "a las cuatro y media", "a las cuatro menos cuarto"], a: 0,
      x: "*halb* mira la hora que viene: *halb vier* son las 3:30." }
  ],
  "w-07": [
    { t: "mitbringen", n: 1, w: 7, q: "¿Por qué *mitbringen* va al final, lejos de *kann*?",
      o: ["porque la oración es una pregunta", "porque todo verbo cierra la oración", "porque con un modal el infinitivo cierra"], a: 2,
      x: "En la afirmativa, el modal va segundo y el otro verbo, en infinitivo, al final: *kann den Degen mitbringen*." },
    { t: "der", n: 1, w: 4, q: "¿Por qué dice *der Degen*, si un poco antes decía *den Degen*?",
      o: ["porque acá es el objeto directo", "porque acá es el sujeto", "porque acá está en plural"], a: 1,
      x: "El sujeto va en nominativo (*der Degen ist…*); el objeto directo, en acusativo (*den Degen mitbringen*)." },
    { t: "darf", n: 1, w: 7, q: "¿Por qué dice *wer darf* y no «wer darft»?",
      o: ["porque los modales van así con *er*", "porque *wer* pide el verbo en plural", "porque la *-t* se pierde al preguntar"], a: 0,
      x: "En presente, los modales van igual con *ich* y con *er/sie/es*, sin *-t*: *er darf, er kann, er muss*. *Wer* va como *er*." }
  ],
  "w-07b": [
    { t: "warten", n: 1, w: 7, q: "¿Por qué *warten* va al final y no cambia?",
      o: ["porque es una pregunta", "porque ya cambió *will*", "porque habla de ahora"], a: 1,
      x: "Con *will, muss, kann…*, ese es el que cambia, y el otro va al final en infinitivo." },
    { t: "darf", n: 1, w: 7, q: "¿Por qué pregunta *Darf ich gehen?* y no «Kann ich»?",
      o: ["porque pregunta si es capaz", "porque pregunta si hace falta", "porque pregunta si está permitido"], a: 2,
      x: "*dürfen* es tener permiso; *können* es poder, ser capaz." }
  ],
  "w-08": [
    { t: "auf", n: 1, w: 8, q: "¿Por qué hay un *auf* solo al final de la oración?",
      o: ["porque es un adjetivo de *Tor*", "porque es el prefijo de *aufmachen*", "porque es la preposición «sobre»"], a: 1,
      x: "En la oración principal, el prefijo de los verbos separables se va al final: *aufmachen* → *er macht das Tor auf*." },
    { t: "fängt", n: 1, w: 8, q: "¿Por qué dice *fängt* y no «fangt»?",
      o: ["porque *anfangen* cambia la vocal", "porque *anfangen* es regular", "porque el sujeto está en plural"], a: 0,
      x: "*anfangen* cambia *a* por *ä* con *du* y *er/sie/es*: *die Pressekonferenz fängt an*." },
    { t: "keinen", n: 1, w: 4, q: "¿Por qué dice *keinen Befehl* y no «kein Befehl»?",
      o: ["porque es neutro y es el objeto", "porque es masculino y es el sujeto", "porque es masculino y es el objeto"], a: 2,
      x: "*kein* se comporta como *ein*: con un objeto directo masculino pasa a *keinen*." }
  ],
  "w-08b": [
    { t: "ein", n: 1, w: 8, q: "¿Por qué *ein* queda suelto en *kaufe ich ein*?",
      o: ["porque es parte de *einkaufen*", "porque falta el sustantivo", "porque compra una sola cosa"], a: 0,
      x: "*einkaufen* se parte: *kaufe* va segundo y *ein*, al final." },
    { t: "lädt", n: 1, w: 8, q: "¿Por qué dice *lädt* y no «ladt»?",
      o: ["porque es una pregunta", "porque la vocal cambia con *sie*", "porque son dos personas"], a: 1,
      x: "*einladen* suma los puntitos con *du* y con *er/sie*: *sie lädt … ein*." }
  ],
  "w-09": [
    { t: "lies", n: 1, w: 9, q: "¿Por qué dice *Lies!* y no «Les!»?",
      o: ["porque sale de la forma de *ihr*", "porque sale de la forma de *du*", "porque sale de la forma de *wir*"], a: 1,
      x: "El imperativo de *du* guarda el cambio *e → ie* del presente: *du liest* → *Lies!*" },
    { t: "antworten", n: 1, w: 9, q: "¿Por qué dice *Antworten Sie* y no «Sie antworten»?",
      o: ["porque es una orden con *du*", "porque es una pregunta de sí o no", "porque es una orden con *Sie*"], a: 2,
      x: "Para darle una orden a alguien de *Sie*, el verbo va primero y el pronombre, después: *Antworten Sie!*" },
    { t: "ihn", n: 1, w: 4, q: "¿Por qué dice *Kant zitiert ihn* y no «Kant zitiert er»?",
      o: ["porque el rey es el citado", "porque el rey está en plural", "porque el rey es el que cita"], a: 0,
      x: "El objeto directo va en acusativo también en los pronombres: *er* → *ihn*." }
  ],
  "w-09b": [
    { t: "lies", n: 1, w: 9, q: "¿Por qué dice *Lies* y no «Liest»?",
      o: ["porque Tom es un amigo", "porque es una pregunta", "porque para pedir se va la *-t*"], a: 2,
      x: "De *du liest* se saca *du* y la terminación: *lies!*" },
    { t: "fahrt", n: 1, w: 9, q: "¿Por qué dice *Fahrt mit dem Bus!* sin puntitos?",
      o: ["porque les habla a varios", "porque el colectivo es lento", "porque lo dice de usted"], a: 0,
      x: "*ihr fahrt* no lleva puntitos, y para pedir va igual: *fahrt!*" }
  ],
  "w-10": [
    { t: "ihre", n: 1, w: 10, q: "¿Por qué dice *ihre Häuser* y no «seine Häuser»?",
      o: ["porque los dueños son dos", "porque el dueño es uno solo", "porque la dueña es una mujer"], a: 0,
      x: "«Su» depende del dueño: de él, *sein-*; de ella o de ellos, *ihr-*. Acá son Goethe y Schiller." },
    { t: "einen", n: 1, w: 10, q: "¿Por qué dice *es gibt einen Tisch* y no «ein Tisch»?",
      o: ["porque Tisch es neutro", "porque *es gibt* pide acusativo", "porque *es gibt* pide nominativo"], a: 1,
      x: "Lo que hay va en acusativo después de *es gibt*: *der Tisch* → *es gibt einen Tisch*." },
    { t: "groß", n: 2, w: 10, q: "¿Por qué dice *groß* y no «große», si Wohnung es femenino?",
      o: ["porque va antes del sustantivo", "porque Wohnung está en plural", "porque va después de *sein*"], a: 2,
      x: "Después de *sein* el adjetivo no cambia ni por género ni por número: *Die Wohnung ist groß*." }
  ],
  "w-10b": [
    { t: "klein", n: 1, w: 10, q: "¿Por qué dice *Dein Zimmer ist klein* y no «kleines»?",
      o: ["porque es una pieza sola", "porque va después de *ist*", "porque *Zimmer* es neutro"], a: 1,
      x: "Después de *ist*, el adjetivo va pelado: *ist klein*." },
    { t: "einen", n: 1, w: 10, q: "¿Por qué dice *einen Schrank* pero *ein Bett*?",
      o: ["porque *Schrank* está segundo", "porque *Bett* es más chico", "porque *Schrank* es masculino"], a: 2,
      x: "Lo que hay va como lo que tenés: solo el masculino cambia, *einen Schrank*." }
  ],
  "w-11": [
    { t: "verboten", n: 1, w: 11, q: "¿Por qué dice *verboten* y no «geverboten»?",
      o: ["porque *ver-* no se separa", "porque *verbieten* es regular", "porque *ver-* se va al final"], a: 0,
      x: "Los verbos con prefijo inseparable (*be-, ver-, er-*…) hacen el participio sin *ge-*: *verboten, bezahlt*." },
    { t: "gewählt", n: 1, w: 11, q: "¿Por qué *gewählt* va al final, lejos de *haben*?",
      o: ["porque *weiter* manda el verbo al final", "porque *wählen* es un verbo separable", "porque en el Perfekt el participio cierra"], a: 2,
      x: "En la afirmativa, *haben* va segundo y el participio, al final; en el medio queda el resto: *haben die Partei weiter gewählt*." },
    { t: "hat", n: 4, w: 11, q: "¿Por qué dice *Dann hat Bismarck* y no «Dann Bismarck hat»?",
      o: ["porque *dann* no cuenta, como *und*", "porque *dann* ocupa el primer lugar", "porque *dann* abre una pregunta"], a: 1,
      x: "*dann* es adverbio y ocupa la posición 1: el verbo va enseguida y el sujeto, detrás." }
  ],
  "w-11b": [
    { t: "erzählt", n: 1, w: 11, q: "¿Por qué dice *erzählt* y no «geerzählt»?",
      o: ["porque empieza con *er-*", "porque habló mucho", "porque termina en *-t*"], a: 0,
      x: "Los que empiezan con *be-, er-, ver-* no llevan *ge-*: *erzählt*." },
    { t: "zugehört", n: 1, w: 11, q: "¿Por qué el *ge* está en el medio de *zugehört*?",
      o: ["porque escuchó una hora", "porque *zuhören* se parte", "porque es irregular"], a: 1,
      x: "En los que se parten, el *ge-* se mete entre las dos partes: *zu-ge-hört*." }
  ],
  "w-12": [
    { t: "sind", n: 2, w: 12, q: "¿Por qué dice *sind … gefahren* y no «haben … gefahren»?",
      o: ["porque es quedarse en un lugar", "porque es una acción con objeto directo", "porque es ir de un lugar a otro"], a: 2,
      x: "Los verbos de movimiento de un lugar a otro (*fahren, gehen, kommen*) hacen el Perfekt con *sein*." },
    { t: "nach", n: 1, w: 12, q: "¿Por qué dice *nach London* y no «in London»?",
      o: ["porque es la ciudad donde están", "porque es la ciudad adonde van", "porque es un país con artículo"], a: 1,
      x: "Para decir adónde vas, *nach* con ciudades y países sin artículo; *in London* es «en Londres»." },
    { t: "hatte", n: 1, w: 12, q: "¿Por qué dice *sie hatte* y no «sie hattet»?",
      o: ["porque va con *sie*, «ella»: la Hanse", "porque va con *ihr*, «ustedes»", "porque va con *sie*, «ellos»: los reyes"], a: 0,
      x: "En el pasado, *ich* y *er/sie/es* son iguales: *ich hatte, sie hatte*. *Hattet* es la forma de *ihr*." }
  ],
  "w-12b": [
    { t: "hat", n: 1, w: 12, q: "¿Por qué dice *ist aufgestanden* pero *hat gegessen*?",
      o: ["porque comió una sola cosa", "porque el pancito es neutro", "porque comer no es cambiar de lugar"], a: 2,
      x: "Levantarse es un cambio, *sein*; comer un pancito no lo es, *haben*." },
    { t: "hatte", n: 1, w: 12, q: "¿Por qué dice *Diego hatte Hunger* y no «war Hunger»?",
      o: ["porque el hambre se tiene", "porque es de noche", "porque pasó una vez"], a: 0,
      x: "Como en castellano, «tenía hambre»: *haben*, en pasado *hatte*." }
  ],
  "w-13": [
    { t: "seiner", n: 1, w: 13, q: "¿Por qué dice *seiner Tochter* y no «seine Tochter»?",
      o: ["porque la hija es el sujeto", "porque *gehören* pide acusativo", "porque *gehören* pide dativo"], a: 2,
      x: "*gehören*, como *helfen* o *danken*, lleva dativo, y el femenino pasa a *-er*: *seiner Tochter*." },
    { t: "kindern", n: 1, w: 13, q: "¿Por qué dice *Kindern* y no «Kinder»?",
      o: ["porque es dativo plural", "porque es acusativo plural", "porque es dativo singular"], a: 0,
      x: "En dativo plural el sustantivo suma *-n*, salvo que ya termine en *-n* o en *-s*: *Kinder* → *Kindern*." },
    { t: "dem", n: 1, w: 13, q: "¿Por qué dice *dem Land* y no «das Land»?",
      o: ["porque el país da la reforma", "porque el país recibe la reforma", "porque el país es lo que ella da"], a: 1,
      x: "Con *geben*, el que recibe va en dativo (*dem Land*) y lo que se da, en acusativo (*eine Reform*)." }
  ],
  "w-13b": [
    { t: "gefällt", n: 1, w: 13, q: "¿Por qué dice *die Vase gefällt ihr* y no «sie gefällt die Vase»?",
      o: ["porque Clara es mujer", "porque el florero es el que gusta", "porque el florero es de la abuela"], a: 1,
      x: "Funciona como «gustar»: la cosa hace, y a ella le llega, *ihr*." },
    { t: "nachbarn", n: 1, w: 13, q: "¿Por qué dice *dem Nachbarn*, si es un solo vecino?",
      o: ["porque son varios vecinos", "porque es un apellido", "porque *Nachbar* suma *-n*"], a: 2,
      x: "*der Nachbar* lleva *-n* siempre que no es el que hace la acción." }
  ],
  "w-14": [
    { t: "den", n: 2, w: 14, q: "¿Por qué dice *über den Tisch* y no «über dem Tisch»?",
      o: ["porque la mesa es el sujeto", "porque el cuadro ya cuelga ahí", "porque llevan el cuadro ahí"], a: 2,
      x: "Con las preposiciones de dos casos, adónde va algo es acusativo (*den*); dónde está, dativo (*dem*)." },
    { t: "sitzen", n: 3, w: 14, q: "¿Por qué dice *sitzen* y no «setzen»?",
      o: ["porque sientan a otra persona", "porque ya están sentados", "porque están cambiando de lugar"], a: 1,
      x: "*sitzen* es estar sentado (dónde); *setzen* es sentar a alguien (adónde)." },
    { t: "präsidenten", n: 1, w: 13, q: "¿Por qué dice *den Präsidenten* y no «den Präsident», si es uno solo?",
      o: ["porque es de los masculinos con *-en*", "porque es un sustantivo neutro", "porque todo masculino suma *-en*"], a: 0,
      x: "Algunos masculinos (*Präsident, Student, Kollege*) suman *-n* o *-en* en todos los casos menos el nominativo singular." }
  ],
  "w-14b": [
    { t: "das", n: 2, w: 14, q: "¿Por qué dice *neben das Auto* y no «neben dem Auto»?",
      o: ["porque las sillas van hacia ahí", "porque las sillas ya están ahí", "porque el auto es de Tom"], a: 0,
      x: "*neben* con destino lleva acusativo: *neben das Auto*." },
    { t: "hängt", n: 1, w: 14, q: "¿Por qué dice *er hängt nicht an der Tasche*, con *der*?",
      o: ["porque dice adónde va", "porque dice dónde está", "porque la llave es masculina"], a: 1,
      x: "Dónde está algo: dativo, *die Tasche → an der Tasche*." }
  ],
  "w-15": [
    { t: "alten", n: 1, w: 15, q: "¿Por qué dice *den alten Mantel* y no «den alte Mantel»?",
      o: ["porque es masculino y es el objeto", "porque es neutro y es el objeto", "porque es masculino y es el sujeto"], a: 0,
      x: "El masculino en acusativo lleva dos marcas: *den* y *-en*. *Der alte Mantel* pasa a *den alten Mantel*." },
    { t: "neue", n: 1, w: 15, q: "¿Por qué dice *das neue Kleid* y no «das neues Kleid»?",
      o: ["porque Kleid es femenino", "porque *das* ya muestra el género", "porque *das* no muestra el género"], a: 1,
      x: "Después de *das*, al adjetivo le alcanza con *-e* en nominativo y acusativo: *das neue Kleid*." },
    { t: "der", n: 6, w: 13, q: "¿Por qué dice *gefällt der reichen Frau* y no «die reiche Frau»?",
      o: ["porque es un sustantivo masculino", "porque es lo que gusta", "porque es a quien le gusta"], a: 2,
      x: "Con *gefallen*, lo que gusta es el sujeto y la persona va en dativo: *die Frau* → *der Frau*." }
  ],
  "w-15b": [
    { t: "richtige", n: 1, w: 15, q: "*Die richtige*: ¿por qué falta el sustantivo?",
      o: ["porque el vendedor se olvidó", "porque es un nombre propio", "porque ya se habló del talle"], a: 2,
      x: "Si ya se sabe de qué hablás, alcanza con el artículo y el adjetivo: *die richtige (Größe)*." },
    { t: "dieser", n: 1, w: 15, q: "¿Por qué dice *dieser Mantel* y no «dieses Mantel»?",
      o: ["porque *Mantel* es masculino", "porque es una pregunta", "porque el tapado es verde"], a: 0,
      x: "*dieser* copia la terminación de *der*: *der Mantel, dieser Mantel*." }
  ],
  "w-16": [
    { t: "als", n: 1, w: 16, q: "¿Por qué dice *kälter und nasser als* y no «wie»?",
      o: ["porque compara cosas iguales", "porque nombra el grado máximo", "porque compara cosas desiguales"], a: 2,
      x: "Después del comparativo en *-er* va *als*; *wie* va con la igualdad: *so kalt wie*." },
    { t: "schönsten", n: 1, w: 16, q: "¿Por qué dice *den schönsten Tieren* y no «am schönsten Tieren»?",
      o: ["porque va antes del sustantivo", "porque va solo, después de *sein*", "porque es un comparativo"], a: 0,
      x: "Delante del sustantivo el superlativo va sin *am* y con la terminación de cualquier adjetivo." },
    { t: "den", n: 1, w: 14, q: "¿Por qué dice *in den Himmel* y no «im Himmel»?",
      o: ["porque Himmel es el sujeto", "porque la ceniza va hacia ahí", "porque la ceniza ya está ahí"], a: 1,
      x: "*in* con destino (¿adónde?) lleva acusativo: *in den Himmel*; con lugar (¿dónde?), dativo: *im Himmel*." }
  ],
  "w-16b": [
    { t: "teurer", n: 1, w: 16, q: "¿Por qué dice *teurer* y no «teuerer»?",
      o: ["porque la campera es femenina", "porque *teuer* pierde una *e*", "porque está detrás de *ist*"], a: 1,
      x: "*teuer* suelta una *e* al sumar *-er*: *teurer*, como *dunkel, dunkler*." },
    { t: "länger", n: 1, w: 16, q: "¿Por qué dice *länger*, con puntitos?",
      o: ["porque *Tage* es plural", "porque es verano", "porque *lang* cambia al comparar"], a: 2,
      x: "Muchos cortos con *a, o, u* suman puntitos al comparar: *lang, länger*." }
  ],
  "w-17": [
    { t: "dir", n: 1, w: 17, q: "¿Por qué dice *wasch dir die Hände* y no «wasch dich die Hände»?",
      o: ["porque *waschen* no lleva acusativo", "porque *die Hände* ya es el objeto", "porque *die Hände* es el sujeto"], a: 1,
      x: "Si ya hay otro objeto en acusativo (*die Hände*), el reflexivo pasa a dativo: *mich* → *mir*, *dich* → *dir*." },
    { t: "sollen", n: 1, w: 17, q: "¿Por qué usa *sollen* en *alle sollen sich die Hände … waschen*?",
      o: ["porque pasa la indicación de otro", "porque cuenta lo que ya saben hacer", "porque dice lo que tienen ganas de hacer"], a: 0,
      x: "*sollen* transmite lo que otra persona dice que hagas: acá, lo que indica Semmelweis." },
    { t: "müttern", n: 1, w: 13, q: "¿Por qué dice *zu den Müttern* y no «zu den Mütter»?",
      o: ["porque es un singular en dativo", "porque es un plural en acusativo", "porque es un plural en dativo"], a: 2,
      x: "En dativo plural el sustantivo suma *-n*, salvo que ya termine en *-n* o en *-s*: *Mütter* → *Müttern*." }
  ],
  "w-17b": [
    { t: "sich", n: 3, w: 17, q: "¿Por qué dice *ruhen Sie sich aus*, con *sich*?",
      o: ["porque descansar es reflexivo", "porque habla de otra persona", "porque son dos personas"], a: 0,
      x: "«Descansar» lleva *sich* en alemán, aunque en castellano no lleve «se»." },
    { t: "weh", n: 1, w: 17, q: "¿Por qué *weh* va al final?",
      o: ["porque es un sustantivo", "porque *wehtun* se parte", "porque es una pregunta"], a: 1,
      x: "*wehtun* se separa: *tut* va segundo y *weh* cierra." }
  ],
  "w-18": [
    { t: "ist", n: 5, w: 18, q: "¿Por qué *ist* va al final en *weil er schon zwanzig Jahre tot ist*?",
      o: ["porque *weil* lo manda al final", "porque la oración es una pregunta", "porque *schon* lo manda al final"], a: 0,
      x: "*weil* abre una subordinada, y en las subordinadas el verbo conjugado va al final." },
    { t: "hat", n: 2, w: 18, q: "¿Por qué dice *denn er hat Geld* y no «denn er Geld hat»?",
      o: ["porque *denn* ocupa el primer lugar", "porque *denn* no cambia el orden", "porque *denn* manda el verbo al final"], a: 1,
      x: "*denn* une sin contar como posición: sigue el orden normal. Con *weil* sería *weil er Geld hat*." },
    { t: "sondern", n: 1, w: 18, q: "¿Por qué dice *sondern* y no «aber»?",
      o: ["porque agrega algo sin negar nada", "porque da la causa de lo anterior", "porque corrige algo que negó antes"], a: 2,
      x: "*sondern* es «sino»: después de una negación (*nicht, kein*), cambia lo negado por lo correcto." }
  ],
  "w-18b": [
    { t: "weil", n: 1, w: 18, q: "¿Por qué *ist* cierra en *weil sie älter ist*?",
      o: ["porque *älter* va primero", "porque es una pregunta", "porque *weil* lo manda al final"], a: 2,
      x: "En la parte con *weil, dass* o *wenn*, el verbo que cambia va último." },
    { t: "ist", n: 5, w: 18, q: "En *wenn ein junger Mann das macht, ist das…*, ¿por qué *ist* va pegado a la coma?",
      o: ["porque lo de antes ocupa el primer lugar", "porque la frase es una pregunta", "porque *ist* siempre va primero"], a: 0,
      x: "Toda la parte de *wenn* cuenta como lo primero: después de la coma va el verbo." }
  ],
  "w-19": [
    { t: "harter", n: 1, w: 19, q: "¿Por qué dice *ein harter Satz* y no «ein harte Satz»?",
      o: ["porque Satz es femenino", "porque *ein* ya muestra el género", "porque *ein* no muestra el género"], a: 2,
      x: "En nominativo, *ein* es igual en masculino y neutro: el adjetivo muestra el género. *Der Satz* → *ein harter Satz*." },
    { t: "guter", n: 1, w: 19, q: "¿Por qué dice *mit guter Arbeit* y no «mit guten Arbeit»?",
      o: ["porque no hay ningún dativo en la frase", "porque no hay artículo que marque el dativo", "porque Arbeit está en plural"], a: 1,
      x: "Sin artículo, el que muestra el dativo es el adjetivo: *mit der Arbeit* → *mit guter Arbeit*." },
    { t: "gibt", n: 1, w: 18, q: "¿Por qué *gibt* va al final en *dass Weber ihnen eine klare Antwort gibt*?",
      o: ["porque *dass* lo manda al final", "porque *geben* es un verbo separable", "porque *ihnen* lo manda al final"], a: 0,
      x: "*dass* abre una subordinada: el verbo conjugado va al final." }
  ],
  "w-19b": [
    { t: "freundlicher", n: 1, w: 19, q: "¿Por qué dice *ein freundlicher Kollege*, con *-er*?",
      o: ["porque son varios compañeros", "porque *ein* no muestra el género", "porque compara a dos personas"], a: 1,
      x: "*ein* no dice si es *der* o *das*: lo dice el adjetivo, *freundlicher*." },
    { t: "neuen", n: 2, w: 19, q: "¿Por qué dice *mit neuen Freunden*, con *-en*?",
      o: ["porque *neu* va primero", "porque los amigos son varones", "porque es dativo plural"], a: 2,
      x: "*mit den Freunden* sin artículo: el adjetivo se queda con la *-n*." }
  ],
  "w-20": [
    { t: "seiner", n: 1, w: 20, q: "¿Por qué dice *bei seiner Schwester* y no «bei seine Schwester»?",
      o: ["porque Schwester es el sujeto", "porque *bei* pide acusativo", "porque *bei* pide dativo"], a: 2,
      x: "*aus, bei, mit, nach, seit, von, zu* van con dativo, haya movimiento o no: *bei seiner Schwester*." },
    { t: "ist", n: 2, w: 20, q: "¿Por qué dice *Seit ein paar Monaten ist er frei*, en presente?",
      o: ["porque todavía no salió de la cárcel", "porque sigue libre en ese momento", "porque ya no está libre"], a: 1,
      x: "*seit* + presente es para algo que empezó antes y todavía sigue, como «hace unos meses que está libre»." },
    { t: "ihn", n: 1, w: 4, q: "¿Por qué dice *findet ihn die Polizei* y no «findet er die Polizei»?",
      o: ["porque Voigt es el encontrado", "porque la policía es la encontrada", "porque Voigt es el que encuentra"], a: 0,
      x: "El caso marca el papel, no el lugar: *ihn* es el objeto directo y *die Polizei*, el sujeto." }
  ],
  "w-20b": [
    { t: "bei", n: 1, w: 20, q: "¿Por qué dice *bei Frau Krause* y no «zu Frau Krause»?",
      o: ["porque ya está ahí", "porque va hacia ahí", "porque viene de ahí"], a: 0,
      x: "Con una persona: *zu* es ir, *bei* es estar y *von* es venir." },
    { t: "ohne", n: 1, w: 20, q: "¿Por qué dice *ohne eine Adresse* y no «ohne einer Adresse»?",
      o: ["porque *Adresse* es plural", "porque *ohne* pide acusativo", "porque habla la empleada"], a: 1,
      x: "*ohne, für, durch, gegen, um* llevan siempre acusativo." }
  ],
  "w-21": [
    { t: "als", n: 1, w: 21, q: "¿Por qué dice *Als Marie … ein Kind war* y no «Wenn»?",
      o: ["porque es algo que va a pasar", "porque pasó varias veces en el pasado", "porque fue una sola época del pasado"], a: 2,
      x: "*als* es «cuando» para una vez o una época del pasado; *wenn*, para lo que se repetía y para presente o futuro." },
    { t: "musste", n: 1, w: 21, q: "¿Por qué dice *musste*, sin diéresis, si el verbo es *müssen*?",
      o: ["porque está en Präteritum", "porque está en plural", "porque está en infinitivo"], a: 0,
      x: "En Präteritum los modales van sin diéresis y suman *-te*: *müssen* → *musste*, *dürfen* → *durfte*." },
    { t: "ging", n: 1, w: 21, q: "¿Por qué dice *ging* y no «gehte»?",
      o: ["porque *gehen* es un modal", "porque *gehen* es irregular", "porque *gehen* es regular"], a: 1,
      x: "Los irregulares como *gehen* cambian la vocal y no llevan *-te*: *gehen* → *ging*, *nehmen* → *nahm*." }
  ],
  "w-21b": [
    { t: "wenn", n: 1, w: 21, q: "*Wenn ich heute Kartoffelsuppe koche*: ¿por qué *wenn* y no *als*?",
      o: ["porque pasó una sola vez", "porque es una pregunta", "porque pasa cada vez que cocina"], a: 2,
      x: "*als* es para una vez en el pasado; *wenn*, para lo que se repite o para ahora." },
    { t: "war", n: 1, w: 21, q: "¿Por qué dice *als ich sechs war* y no «als ich war sechs»?",
      o: ["porque *als* manda el verbo al final", "porque *sechs* es un número", "porque es el comienzo del cuento"], a: 0,
      x: "*als* abre una parte con el verbo último: *als ich sechs war*." }
  ],
  "w-22": [
    { t: "worauf", n: 1, w: 22, q: "¿Por qué dice *Worauf* y no «Auf wen»?",
      o: ["porque pregunta por una persona", "porque pregunta por un lugar", "porque pregunta por una cosa"], a: 2,
      x: "Para cosas, *wo(r)-* + preposición: *worauf?* Para personas, preposición + *wen* o *wem*: *auf wen?*" },
    { t: "für", n: 1, w: 22, q: "¿Por qué dice *interessierten sich für* y no «in»?",
      o: ["porque indica un lugar", "porque es la preposición fija del verbo", "porque indica cuánto tiempo duró"], a: 1,
      x: "Muchos verbos traen su preposición, que rara vez es la nuestra: *sich interessieren für* + acusativo, «interesarse por»." },
    { t: "daran", n: 1, w: 22, q: "¿Por qué hay un *daran* antes de *dass*?",
      o: ["porque anuncia la oración que sigue", "porque pregunta por una cosa", "porque retoma a una persona nombrada"], a: 0,
      x: "*erinnern an* lleva preposición: si sigue una oración con *dass*, *da(r)-* + preposición la anuncia." }
  ],
  "w-22b": [
    { t: "darauf", n: 1, w: 22, q: "¿Por qué dice *darauf* y no «auf es»?",
      o: ["porque habla de una persona", "porque habla de una cosa, no de alguien", "porque está al principio"], a: 1,
      x: "Con una cosa, la preposición se junta con *da-*: *darauf*. Con alguien, *auf ihn*." },
    { t: "nach", n: 1, w: 22, q: "¿De qué verbo es el *nach* de *denken … über Wörter nach*?",
      o: ["de *nach Hause*, a casa", "de *nachher*, después", "de *nachdenken*, reflexionar"], a: 2,
      x: "*nachdenken über* se parte: *denken* va segundo y *nach*, al final." }
  ],
  "w-23": [
    { t: "damit", n: 1, w: 23, q: "¿Por qué dice *Damit die Kinder … schreiben* y no «Um … zu schreiben»?",
      o: ["porque los sujetos son distintos", "porque el sujeto es el mismo", "porque explica una causa"], a: 0,
      x: "«Para que», con otro sujeto, es *damit* (escriben los chicos, no él); con el mismo sujeto, *um … zu*." },
    { t: "anzufangen", n: 1, w: 23, q: "¿Por qué dice *anzufangen* y no «zu anfangen»?",
      o: ["porque *anfangen* es un modal", "porque *anfangen* es inseparable", "porque *anfangen* es separable"], a: 2,
      x: "En los separables, *zu* se mete entre el prefijo y el verbo: *an-zu-fangen*, todo en una palabra." },
    { t: "werden", n: 2, w: 23, q: "¿Por qué hay un *werden* en *werden die Philosophie verändern*?",
      o: ["porque quiere decir «ponerse»", "porque anuncia algo futuro", "porque quiere decir «querer»"], a: 1,
      x: "*werden* en segundo lugar + infinitivo al final es el futuro: *werden … verändern*, van a cambiar." }
  ],
  "w-23b": [
    { t: "wurde", n: 1, w: 23, q: "*Paul wurde rot*: ¿por qué *wurde* y no *war*?",
      o: ["porque se puso colorado ahí", "porque siempre fue colorado", "porque alguien lo pintó"], a: 0,
      x: "*werden* es pasar a ser; *sein* es ser o estar." },
    { t: "zu", n: 3, w: 23, q: "¿Por qué dice *angefangen zu arbeiten*, con *zu*?",
      o: ["porque *arbeiten* se parte", "porque *anfangen* lo pide", "porque habla del pasado"], a: 1,
      x: "*anfangen, aufhören, vergessen…* llevan *zu* delante del otro verbo." }
  ],
  "w-24": [
    { t: "den", n: 1, w: 24, q: "¿Por qué dice *den … niemand kannte* y no «der»?",
      o: ["porque los sociólogos eran varios", "porque a él no lo conocía nadie", "porque él no conocía a nadie"], a: 1,
      x: "El caso del relativo depende de su papel en la relativa: acá es el objeto directo, entonces *den*." },
    { t: "der", n: 3, w: 24, q: "¿Por qué dice *aus der alle aßen* y no «aus die»?",
      o: ["porque *aus* pide acusativo", "porque Schüssel es el sujeto", "porque *aus* pide dativo"], a: 2,
      x: "La preposición va delante del relativo y decide el caso: *die Schüssel* → *aus der*, «de la que»." },
    { t: "erklärten", n: 1, w: 24, q: "¿Por qué *erklärten* va al final en *die gutes Benehmen erklärten*?",
      o: ["porque es una oración de relativo", "porque es una oración principal", "porque *erklären* es un verbo separable"], a: 0,
      x: "La relativa es una subordinada: va entre comas y con el verbo conjugado al final." }
  ],
  "w-24b": [
    { t: "den", n: 1, w: 24, q: "¿Por qué dice *einen Roman, den sie … geliebt hatte*, con *den*?",
      o: ["porque la novela es la que quiere", "porque *Roman* es plural", "porque la novela es lo querido"], a: 2,
      x: "El «que» toma el caso de su propia parte: ella quería la novela, *den*." },
    { t: "wer", n: 1, w: 24, q: "¿Qué quiere decir *wer* en *Wer ein Buch hat, … stellt es hinein*?",
      o: ["el que, quien tenga", "quién, como pregunta", "cuyo, de quien"], a: 0,
      x: "Sin pregunta, *wer* es «el que», y manda el verbo al final de su parte." }
  ],
  "w-25": [
    { t: "wäre", n: 1, w: 25, q: "¿Por qué dice *Was wäre* y no «Was war»?",
      o: ["porque informa algo de hoy", "porque cuenta algo que pasó", "porque imagina algo irreal"], a: 2,
      x: "*wäre* es el Konjunktiv II de *sein*, para lo que se imagina: *war* + diéresis + *-e*, «sería»." },
    { t: "würdest", n: 2, w: 25, q: "¿Por qué dice *Würdest du … hassen*, con diéresis, y no «Wurdest»?",
      o: ["porque pregunta qué harías", "porque pregunta qué hiciste", "porque pregunta qué vas a hacer mañana"], a: 0,
      x: "*würde* + infinitivo es el condicional; *wurde*, sin diéresis, es el pasado de *werden*." },
    { t: "hätte", n: 1, w: 18, q: "¿Por qué *hätte* va justo después de la coma?",
      o: ["porque la oración es una pregunta de sí o no", "porque la subordinada ocupa el primer lugar", "porque *wenn* manda ese verbo al final"], a: 1,
      x: "Si la subordinada va primero, ocupa la posición 1 y el verbo de la principal sigue a la coma." }
  ],
  "w-25b": [
    { t: "hätte", n: 1, w: 25, q: "*Ich hätte gern ein Pferd*: ¿por qué *hätte* y no *habe*?",
      o: ["porque ya lo tiene", "porque es un deseo", "porque lo tuvo antes"], a: 1,
      x: "*Ich hätte gern* es «quisiera»: lo que no tenés y querés." },
    { t: "müssten", n: 1, w: 25, q: "¿Por qué dice *müssten wir* y no *mussten wir*?",
      o: ["porque ya pasó", "porque es obligatorio", "porque se lo imagina"], a: 2,
      x: "Con puntitos se imagina, «tendríamos que»; sin puntitos es pasado, «tuvimos que»." }
  ],
  "w-26": [
    { t: "streiks", n: 1, w: 26, q: "¿Por qué dice *des Streiks* y no «des Streik»?",
      o: ["porque es femenino en genitivo", "porque es masculino en plural", "porque es masculino en genitivo"], a: 2,
      x: "En genitivo, casi todos los masculinos y neutros suman *-s* o *-es*, y *während* va con genitivo: *während des Streiks*." },
    { t: "ob", n: 1, w: 26, q: "¿Por qué dice *ob die Armee …* y no «wenn»?",
      o: ["porque es una pregunta de sí o no", "porque es una condición", "porque es una pregunta por la causa"], a: 0,
      x: "El «si» de una pregunta indirecta es *ob* (podés agregar «o no»); el de una condición, *wenn*." },
    { t: "regiert", n: 1, w: 26, q: "¿Por qué *regiert* va al final en *wie man ein Land regiert?*",
      o: ["porque *man* manda el verbo al final", "porque es una pregunta dentro de otra", "porque *regieren* es un verbo separable"], a: 1,
      x: "En la pregunta indirecta, la palabra W (*wie*) abre una subordinada y el verbo va al final." }
  ],
  "w-26b": [
    { t: "ob", n: 1, w: 26, q: "¿Por qué dice *ob wir in der Nähe sind* y no *wenn*?",
      o: ["porque pregunta si sí o si no", "porque pone una condición", "porque pregunta cuándo"], a: 0,
      x: "«Si» de duda es *ob*; «si» de condición, *wenn*." },
    { t: "kindes", n: 1, w: 26, q: "¿Por qué dice *des Kindes*, con *-es*?",
      o: ["porque son varios chicos", "porque es «del chico»", "porque es el que hace"], a: 1,
      x: "En genitivo, *das* pasa a *des*, y la palabra suma *-s* o *-es*." }
  ]
}; })(typeof window !== "undefined" ? window : globalThis);
