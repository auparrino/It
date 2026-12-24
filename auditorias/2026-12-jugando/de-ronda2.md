# Alemán: jugar la 4.3 como el dueño (ronda 2)

Jugado en 8873 (copia `scratchpad/v43b`) a 390×844, esperando medio segundo por pantalla. Capturas en `jugar2/de/shots/`; guiones y volcados al lado
(`sweep.txt`: los 3685 ejercicios con las opciones que arma la app; `chk.txt`: los 908 chequeos con lo que se ve al fallar; `lec.txt`: las 51 lecturas).
El tiempo es simulado y los minutos, estimados. Qué es jugado y qué es revisado por código, dicho en cada punto.

## 1. Diario

| Día | Qué hice | min leer/resolver | min ejercitar |
|---|---|---|---|
| 0 | caso de la lámpara, lección 1, la Biblia de Gutenberg | 10 | 2 |
| 2 | repaso (1), lección 2, 6 palabras, episodio 1 | 3 | 10 |
| 4 | episodio 2, ronda 1, la cadena del perro | 6 | 3 |
| 7 | repaso (12), episodio 3, duelo der/den | 4 | 8 |
| 9 | repaso (12), episodio 4, lección 3 | 4 | 6 |
| 11 | episodio 5, media ronda 2 | 4 | 2 |

**Día 0.** Lo primero que veo es un caso. Lo abrí sin mirar la lección. Cuatro papelitos, todo entendible, y quise acusar. Dudé entre la vecina y el portero, puse la vecina y me dijo que había leído todo bien. ¿Entonces por qué no era ella? Ahí me quedó un gusto a trampa. Después Gutenberg: adiviné mal y me gustó enterarme. Gran primer día.

**Día 2.** «Repaso de hoy: 1 ficha, unos 2 minutos». Fallo *vier* y me explica «null es 0». Al terminar esa única ficha: «Mañana: lección 2». Recién llego. Números y palabras, bien pero gris. Me salvó la historia: un hombre escondido de noche en una cervecería de Múnich.

**Día 4.** Fui directo al episodio 2. Habla Hitler delante de esa columna todos los años. Ronda 1: diez preguntas de números. La cadena del perro me hizo pensar, y el final me hizo reír.

**Día 7.** «Repaso: 12 fichas», las doce de números. Nueve son de la ronda del viernes, iguales, y siete ya las había contestado bien. Acá es donde cierro la app. Seguí por el episodio 3. El duelo es bueno: me equivoqué en *Heute braucht mich der Lehrer* y la explicación me lo aclaró de una.

**Día 9.** Otras 12. *zwanzig* de nuevo. Episodio 4: la carta en el jardín, buenísimo. Miré «Las misiones»: 3 de 11, lo mismo que el día 2. Leí cuatro episodios, hice un duelo, una ronda, una cadena y dos repasos, y no se movió nada. Recién con la lección 3 pasó a 4.

**Día 11.** Episodio 5, el de la hermana. Ronda 2: «Escribí el número en letras», *zwanzig* otra vez. Hice tres y cerré.

**¿Avanza?** En la historia, sí. En el contador, no: 4 de 11 en seis días. A este ritmo una semana del curso son dos o tres del almanaque. **¿Qué lo hace volver?** La pregunta «para mañana» del carpintero, y el caso. Pero después de la lámpara no hay otro caso hasta la semana 7: cerca de un mes, a su ritmo. **¿Dónde corta?** En el repaso repetido (día 7) y en la ronda 2 de números (día 11).

**Semana 18 (dos días).** El caballo que cuenta: lo mejor que jugué en alemán, no lo vi venir. Lección de *weil* corta y clara. Ronda 1 variada (y con un dictado metido en «elegir»). Schopenhauer contra Hegel: perfecto para mí; la primera pregunta ya venía contestada en la de antes de leer.
**Semana 38 (dos días).** Lección seca pero útil. Ronda 1: nueve de diez son elegir un artículo. Puse *ein Verlust*, que está bien, y me lo dio mal. Lise Meitner en la nieve: gran lectura.

## 2. Lo de la ronda 1

| # | Hallazgo | Estado | Nota |
|---|---|---|---|
| E1 | Cadenas fuera de pantalla | Arreglado | medí los 14, todos los huecos, a 390 y 360 |
| E2 | «nicht / la» | Arreglado a medias | sin castellano, pero de04-064 y de06-081 ofrecen *die* y no *nicht*; de06-071 ofrece *nie*, que está bien |
| E3 | Asteriscos | A medias | la consigna sí; «Para mirar otra vez» no: «¿Cómo se lee \*vier\*?» (`d2-rep2.png`). `missHtml`, `js/app.js:5609` |
| E4 | «¿Quién a quién?» explicaba al revés | Arreglado | probé 9 temas de «Entender la gramática» fallando a propósito: todos explican el error |
| E5 | «La misma frase» explicaba la otra | Arreglado | visto en el código (`sentido.js`), no jugado |
| E6 | «laesst» como variante | Arreglado | de40-010 |
| E7 | cd-01 con dos buenas | Arreglado | jugada entera |
| E8 | Tabla 0-12 desordenada | Arreglado | |
| E9 | La regla regala o sale dos veces | A medias | no la vi dos veces ni regalando; pero la que sale suele ser de otra cosa (ver error 2) |
| E10 | Pista vacía | Arreglado | |
| E11 | Opciones inventadas | A medias | las señaladas, sí. Quedan otras (error 6) |
| E12 | Consigna de escribir en «elegir» | Arreglado | las 8 ya no se convierten. Queda un dictado en «elegir»: de18-071 |
| E13 | «Regla practicada» tras el oído | Arreglado | en el código |
| E14 | El canasto «stark» | Arreglado | |
| E15 | «¿Cuánto cuesta?. Ver» | No | visto en la 18: «Al final, pero ¿cuál verbo?. Ver →». `js/referencia.js:974` |
| F1 | El repaso repite lo sabido | A medias | el tope de 12 está; lo contestado bien vuelve igual a los 3 días, y las 12 del día 7 fueron de números |
| F2 | Rondas de un solo tema | A medias | hay tope de 3 por consigna, pero si falta material lo ignora: ronda 2 de la 5, 7 de 8 son escribir números |
| F3 | Pregunta lo no leído | A medias | 1998 ya no; 312 sí. de05-020 está atado al bloque 0 y es del 7 |
| F4 | El caso no estaba en la portada | Arreglado | primera tarjeta, y paso propio «Der Fall» |
| F5 | «Volviste después de 3 días» | Arreglado | |
| F6 | La deuda de tandas | Arreglado | |
| F7 | Palabras: 24 pantallas | Arreglado | 6 palabras, 18 pantallas más lo fallado |
| F8 | «Übung» arrancaba de cero | Arreglado | retoma en 4/8 |
| C1 | Libreta con borde rojo | Arreglado | |
| C2 | Las notas resumían el papel | Arreglado | |
| C3 | Cerrar un caso no lleva a nada | No | solo «Listo» y «Leerlo de nuevo» |
| H | Hilos | Arreglado | mismo autor primero; solo w-10, w-12 y w-33 no ofrecen nada (con el alemán solo) |

**Lo que rompió o destapó el arreglo:**
- El `why` nuevo de los chequeos no viaja al repaso (error 2).
- Si empieza por la historia (que es lo que la portada le pone arriba), la tarjeta del repaso desaparece ese día y queda en «Más»: `reviewFirst()` pide cero puntos en el día. Para él puede ser un alivio, pero entonces no hay repaso nunca.
- «Ayer dijiste…» sale aunque hayan pasado dos o tres días (`js/puntate.js:79`). *Arreglo:* «La otra vez dijiste…».

## 3. Los expedientes

**ex-01, la lámpara (4). Intriga, pero quedan dos culpables.** Se entiende todo y la lectura mala tienta. El problema: Frau Klein tiene llave, tiene tres chicos en la casa y busca una mesita *para una lámpara*. Con los cuatro papeles bien leídos es más sospechosa que Berg. La acusé y la app contestó «los papeles los leíste bien: volvé a mirar cómo encajan». Que quiera una mesa no la descarta.
*Arreglo* (`expediente_data.js`, ex-01, papel 1): «Ich habe einen. Frau Klein hat auch einen, **aber er ist kaputt**.», glosa «aber: pero»; y en `porque`: «La llave de Frau Klein estaba rota (*er*, el *Schlüssel*).» Usa la misma regla de *er/sie* del papel 4.

**ex-04, el caballo (18). El mejor de los tres.** El que busca el truco es el truco. Hacen falta cuatro papeles; ninguno alcanza solo; un solo culpable. Lo jugué leyendo mal *Den Chef vertritt der Junge* y me llevó derecho a Wenzel, como corresponde. Al errar, nombra bien el papel. Alemán impecable. No tocar.

**ex-07, once nombres (40). Excelente.** «Cuatro cazados» por «cuatro casados», y el médico que receta «cada dose horas»: solo lo puede resolver alguien de acá. Un solo culpable, hacen falta los papeles 4 y 5 y descartar con 1, 2 y 3. *übergesetzt* y *sich verschreiben* son trampas de verdad. Alemán impecable.

**Los otros cinco** (leídos enteros, no jugados de nuevo). Sin contradicciones, y las fechas dan bien en los que las comprobé. Las notas dicen solo lo que se preguntó: ya no se resuelve leyendo la libreta. El orden: el culpable cae 4.º, 2.º, 3.º, 2.º, 2.º, 2.º, 4.º y 3.º. Nunca primero, y cuatro de ocho segundo. *Arreglo:* en `orden()`, que alguno caiga primero. En ex-05 el dueño que «sagt, dass…» dos veces se huele de entrada; no lo tocaría.

## 4. Los chequeos de lección

**El porqué.** Leí 60 al azar y después los 207 que no traen `why`. Los escritos a mano (701 de 908) son muy buenos: explican *ese* error, en una o dos oraciones cortas, y no encontré ninguno falso. Los 207 que faltan están sobre todo de la 26 a la 52; ahí se ve una línea del bloque y suele alcanzar. **No explican el error** en estos: 28/3 («Antes de irse…»), 27/2 (*recycelt wird*), 35/2 (*hätten*), 37/7 (*gegangen sein*), 44/4 (*ins Fettnäpfchen*, habla del auxiliar), 39/5 (*arbeitslos*), 36/3 (los dos: muestra otro ejemplo), 31/5 (*gedeckt*). Escribir `why` para esos.

**El orden (falla de todos los cursos con tablas largas).** En la lección 3 de la semana 5 me preguntó «¿Cómo decís "en 2010"?» en la pantalla 4, y la explicación está en la 6. Simulé cada lección 20 veces: **53 chequeos distintos** salen antes de la pantalla que los enseña, entre el 20 y el 80 % de las veces. Ejemplos: «Ihr ___ Hunger» (4/2) antes de la fila de *ihr*; «¿Qué significa *zwischen*?» (14/1), que es la novena fila; «Ihr ___ Glück» (12/4); «vor drei Tagen» (12/6). Lista: `jugar2/de/ord.txt`. (El conteo es por palabras: algún caso puede deducirse.)
*Causa:* `js/lezione.js:585`, entre pedazos de tabla llama a `handQuestion(b, rnd, asked)`, que elige al azar cualquiera del bloque.
*Arreglo:* ahí, usar solo un `q` cuya respuesta ya esté en lo mostrado (regla, ejemplos y filas hasta `to`); si no hay, `tableQuestion` de ese pedazo. Sumar un test.

## 5. Comprensión y elegir

**Lecturas** (las 153 preguntas y los 153 *richtig/falsch* leídos; el texto entero, en ocho):
- **La sexta pregunta se contesta sola.** En las 51 lecturas hay uno de cada (*richtig, falsch, steht nicht im Text*) y *steht nicht im Text* va **siempre tercero**. A la segunda lectura ya se sabe. En nueve de las 16 primeras es «tiene tantos hijos» o «tiene un perro». *Arreglo:* en `js/letture.js:216`, mezclar el orden; y en los datos, que no siempre haya uno de cada.
- **Ya contestadas en la pregunta de antes:** w-18:0 («a la misma hora que Hegel» → «¿Qué horario elige?»), w-34:0 (el trabajador un millón → «¿Por qué recibe un ciclomotor?»), w-52:0 («Los ciegos de guerra premian…» → «¿Quiénes formaban el público?»), y casi, w-06:2. *Arreglo:* cambiar esas cuatro preguntas de comprensión en `letture_settimana.js`.
- **w-51:** `antes_data.js` dice «casi todas de comida»; el texto, «nur Essen», y la comprensión, «todas son de comida». *Arreglo:* «Palabras, todas de comida: …».

**Elegir** (revisé unos 700 de `sweep.txt`; los marcados ✔ los contesté en pantalla y los dio mal). **La otra también está bien:**

| id | Oración | Marca mal | Arreglo |
|---|---|---|---|
| de26-037 ✔ | ___ des Unwetters bleibt der Flughafen geschlossen | *Während* | glosa «(por la tormenta)» |
| de26-041 ✔ | Wir konnten ___ des Streiks nicht fliegen | *während* | glosa «(por la huelga)» |
| de41-068 ✔ | Laut Gewerkschaft ___ die Mitarbeiter keine Informationen bekommen | *haben* | ver punto 6 |
| de41-069 ✔ | Der Zeitung zufolge ___ die Investoren aus China | *kommen* | ver punto 6 |
| de49-017 ✔ | … aus dem Jahr 2020 stammen | *aus dem Jahre 2020* | sumarla a `accept` y no ofrecerla |
| de10-036 ✔ | Gibt es noch Brötchen? – Ja, es gibt noch ___ | *eins* | glosa «(varios)» |
| de14-028 ✔, de15-064 ✔ | auf ___ Sofa / auf ___ Bett | *ein* | glosa «(el sofá)», «(la cama)» |
| de06-071 ✔ | Am Morgen esse ich ___ Brot (*nicht* o *kein*) | *nie* | opciones: nicht, kein, keine, keinen |
| de19-010 ✔ | Mein Vater arbeitet ___ der Post | *in* | glosa «(la empresa)» |
| de29-032 ✔ | nicht kostenlos, ___ es ist günstig | *sondern* | otra oración: *…, ___ es ist sehr gut* |
| de38-011 ✔, de38-015 ✔ | sustantivo «con artículo» | *ein Beginn, ein Verlust* | sacar *ein* de las opciones |
| de39-057, -059, -062, de51-028 | compuesto «con artículo» | *ein Arbeitsplatz…* | ídem |

Las que son de escribir (`cloze`) tienen el mismo problema al escribir: la glosa va en la fuente, `tools/de/`, no solo en las opciones.

**Opciones que no compiten.** *dass Stipendium, dass Ersatzteil, dass Gemälde, dass Vorurteil, dass Stadtzentrum, dass Küchenkästchen* (`js/rivales.js` toma *dass* como rival de *das* también delante de un sustantivo); *der Schützte* (de38-013) no existe. En las 46 traducciones armadas por la app las malas se ven de lejos: *Er hat du geschafft* (de34-064), *Ich kann kein zur Bank gehen* (de20-087), *ging du nach Mendoza* (de28-063). *Arreglo:* que las tres malas salgan de lo que falla un hispanohablante (orden, caso, auxiliar), y si no hay tres, no convertir.
**Ruido:** 55 ejercicios de elegir muestran «La app no corrige mayúsculas…», que solo vale al escribir.

## 6. Coherencia de las reglas

**Contradicción 1: *laut* y *zufolge*.**
- Lección 41, bloque 5: «*Dem Bericht zufolge* **ist** der Gewinn um 5 % gestiegen», «*Laut* Statistik **ist** die Arbeitslosigkeit gesunken». Y de41-070 da por bueno «Laut Polizei **ist** bei dem Unfall niemand verletzt worden».
- de41-068 da mal «Laut Gewerkschaft **haben**…» y de41-069 da mal «Der Zeitung zufolge **kommen**…»: exige *hätten* y *kämen*.
- Con *laut* y *zufolge* lo normal es el indicativo. *Arreglo:* cambiar la entrada de las dos por un verbo de decir: «Die Gewerkschaft sagt, die Mitarbeiter ___ keine Informationen bekommen.» y «Die Zeitung schreibt, die Investoren ___ aus China.» de41-066, -067 y de52-054 piden «en Konjunktiv I» en la consigna: se pueden quedar, pero falta en la lección una línea que diga que ahí también se ve.

**Contradicción 2: el repaso contra la lección.** Error 2: el mismo chequeo se explica bien en la lección y mal en el repaso.

**Contradicción 3 (leve): «en plural siempre va *-en*».** Lo dicen la lección 15 y el duelo `neueneuen`; en la 19 se pide *ältere Brüder, junge Leute* (de19-049, -050). Vale solo detrás de *die, diese, meine*. *Arreglo:* «detrás de *die*, en plural siempre *-en*».

**Contradicción 4 (leve): *als ob*.** La lección 43 dice que en la prensa se ve el Konjunktiv I (*als ob er alles wisse*); de30-051 y de43-011 ponen como mala *…sehen werde / kennen werde*. Sacar esa opción.

Comparé además lección, ejercicio y duelo en: *nicht/kein, der/den, weil/denn, als/wenn, von/durch, sondern/aber, wegen* con dativo, *in/an/auf, nach/zu, seit/vor, gegenüber*. No encontré choques. No comparé las 105 KB de fichas de preposiciones línea por línea.

**¿Piden algo no explicado?** Sí, dentro de una misma lección (punto 4), y de05-020 (312) antes de la lección de los cientos.
**¿Rondas que no dicen cuántas son?** Al empezar, todas lo dicen. En la tarjeta no lo dicen los duelos (son 10) ni «Verstehen», que pone «0 / 24 · Te falta: ver 24 más» y son 11 pantallas. «Dejaste a medias: 8/13» cuenta también lo fallado: la ronda era de 10. Y 156 lecciones dicen «24 ejercicios de esta parte entran al entrenamiento»: ese entrenamiento ya no existe y asusta.

## Errores, con arreglo (los que no están arriba)

1. **Chequeo antes de su explicación.** Punto 4. `js/lezione.js:585`.
2. **El repaso explica otra cosa.** `js/reglas.js:398`, `fromLesson`: arma la nota con `b.r` y tira `q.why`. Fallé «¿Cómo se lee *vier*?» y leí «null es 0. Del 1 al 12…»; en el resumen, «null es 0.» (`d2-rep2.png`). Vale para los 701 chequeos con `why`, y para los otros idiomas si usan lo mismo. *Arreglo:* `note: q.why || rule`, y `ruleShown` solo si la regla menciona lo que se pregunta.
3. **Asteriscos en «Para mirar otra vez».** `js/app.js:5609`: `esc(l.es || l.stem || l.prompt)` → `mk(...)`.
4. **Error solo de artículo, sin explicación.** Escribí *das Kaffee*: «Era así: der Kaffee» y un ejemplo con *einen*. *Arreglo:* si la palabra está bien y falla el artículo, decir «La palabra está bien; es *der*: *der Kaffee*».
5. **Tras una sola ficha, «Mañana: lección 2».** *Arreglo:* si el repaso fue corto, «Sigue: lección 2» como botón.
6. **Opciones que no compiten.** Punto 5.
7. **de05-020**: atarlo al bloque 7 de la semana 5.
8. «Unos 2 minutos» para 1 ficha: `Math.max(2, …)` en `avisosHtml`. Con menos de 4, no decir minutos.

## Las 5 mejoras siguientes (para alguien que no vio nada de esto)

1. **Que el repaso no copie la ronda.** Hoy, lo que contestó bien el viernes vuelve idéntico el lunes. En `js/drills.js`, `dueList` y `buildReview`: lo contestado bien a la primera en una ronda de elegir no vuelve antes de 10 días; como mucho 3 con la misma consigna y 4 de la misma regla por repaso. Probalo con 3 días por semana desde la 5: el día 7 no puede tener doce números. Es donde él cierra la app.
2. **Que leer cuente y que haya siempre un caso cerca.** En seis días el contador pasó de 2 a 4 de 11, porque episodios, casos y cadenas no suman. Mostrar en la portada lo hecho en la semana con palabras («Leíste 5 episodios, resolviste un caso»), y agregar casos cortos de 4 papeles, como el de la semana 4: hoy, de la 4 a la 7 y de la 7 a la 14 hay uno solo. Al cerrar un caso, ofrecer el siguiente o decir cuándo llega.
3. **Que la app nunca marque mal algo que está bien.** Corregir la tabla del punto 5 y las dos de *laut*; después, un control en `tools/lib` que rechace *ein* o *eine* como mala cuando la consigna dice «con artículo» o la oración admite los dos, y *während* contra *wegen* sin glosa. Es lo que más desconfianza da.
4. **Explicar en su lugar y a tiempo.** El `why` al repaso (`reglas.js:398`) y el chequeo después de su pantalla (`lezione.js:585`), con un test que recorra cada lección 20 veces. Dos cambios chicos que tocan los cuatro idiomas si comparten la falla.
5. **Lecturas que haya que leer.** Mezclar *richtig / falsch / steht nicht im Text* y romper el «uno de cada»; cambiar las cuatro preguntas ya contestadas. Y en semanas como la 5, donde todavía no hay material variado, completar las rondas con semanas anteriores en vez de poner ocho números seguidos (`js/rondas.js`, `take`: el relleno ignora el tope de 3).
