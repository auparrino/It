# Alemán: jugar la 4.3 como el dueño (ronda 1)

Jugado en 8872 a 390×844. Capturas en `jugar/de/shots/`. Días 0, 2, 4, 7, 9, 11, 14 y 16 desde la semana 5; tres días en la 22-23 y tres en la 40;
los 5 casos abiertos en pantalla. Las respuestas las elegía yo o iban marcadas a propósito como error; el tiempo es simulado, así que los minutos son estimados.
Aviso: hacia las 13:46 otro jugador mandó un comando a mi navegador. Revisé el estado (seguía en el día 2, con lecciones y tarjetas) y descarté lo único raro
de esa hora (un «Empezar» que no abrió). Ningún hallazgo de acá depende de eso.

## Diario

**Día 0.** Me tiró la Biblia de Gutenberg antes que la lección. «¿Cómo le va con el negocio?»: adiviné que perdió un juicio y quise ver si era cierto. Leí, 7 preguntas, bien. Me ofreció los Grimm: justo lo que quería.
Después, lección de números. Tabla del 0 al 12 desordenada (1, 5, 9…). Bostezo. Palabras: 24 pantallas para 8 palabras, larga. Cortó la app: «buen punto para cortar». Gracias.

**Día 2.** «2 minutos»: seis preguntas y listo, perfecto. Una me daba la respuesta escrita arriba («zwölf (12)»). Leí los Grimm: 123 años para un diccionario. Curioseé en la Biblioteca y vi «El expediente: casos para resolver»… cinco candados. El primero, en la semana 7. Ganas y desilusión.

**Día 4.** Ronda 1: diez de números. Me preguntó 1998 y 312, que son de la lección 3, y yo iba por la 2. La cadena del perro me gustó, pero puse «Ist hier der Hund?» y me la dio mal: para mí está bien.

**Día 7.** Lecciones 3 y 4, duelo der/den (bueno: «¿qué te lo dijo?»). Después «el repaso de hoy: 20 fichas»: 16 seguidas de números, y diez eran las MISMAS de hace tres días, casi todas ya contestadas bien. Acá es donde el dueño dice «no hay fin» y cierra.

**Día 9.** Abrí la historia: el carpintero escondido de noche en la cervecería de Múnich, 1939. Lo mejor de la semana. Quería el episodio 2 ya. En cambio hice la ronda 2: ocho números en letras, uno atrás del otro. Corté.

**Día 11.** Lecciones 5 y 6 (pedir en el café) y ronda 3, mezclada: la única ronda entretenida, por «¿Cuál dirías?». Me ofreció «nicht» o «la» (sí, en castellano). Me reí, pero da mala espina.

**Día 14.** Lunes: «Volviste después de 3 días… ¿Qué pasó?». Nada, fue el fin de semana. Segunda tanda de palabras y Dominala: 20 preguntas variadas, pasa bien. Se abrió la 6.

**Día 16.** Episodio 2: el salón donde habla Hitler. Impecable. Pasé a la 7 para ver el caso: la portada no dice nada; está adentro de «Die Geschichte», debajo del episodio. Lo encontré porque lo buscaba. Lo resolví, y quise otro. El otro es en la 14.

**Semana 22 (días 20, 22, 25).** Ronda 1 de preposiciones: útil, es lo que me gusta. Duelo an/auf, bien. «¿Quién a quién?»: fallé, y la explicación que me mostró decía que el de adelante es el que hace algo. O sea, lo que yo había pensado. «La misma frase, otro sentido»: lo mejor de la práctica. Caso del canasto (23): el más redondo.

**Semana 40 (días 28, 32 y 33).** «Unantastbar»: pregunta excelente, erré y me quedó. Rondas buenas; una de «elegir» me pedía «Escribile al dueño del departamento en dos oraciones». Casos 4 y 5: de lo mejor que tiene la app. Nada de esto se anuncia en la portada.

## ERRORES (verificados en pantalla o en el código)

1. **Cadenas: opciones fuera de la pantalla.** `css/v4.css:224`, `.el-h { display: inline-flex; … }` no deja bajar de renglón. A 390 px: **cd-11** («der verlorene Sohn»), la cuarta opción termina en el píxel 528: no se ve (en mi primer hueco era la buena, *des verlorenen Sohnes*); la página se corre de costado. También cd-10 (400), cd-12 (410), cd-14 (403), en todos sus huecos. A 360, además cd-08. Captura `cad11.png`. Las 51 lecturas «eligiendo» no se pasan.
   *Arreglo:* agregar `flex-wrap: wrap; max-width: 100%;` a `.el-h`. Sumar esa medida al control.
2. **«nicht» o «la».** `js/rivales.js`, `namedIn()`: de «Escribí *nicht* o la forma de *kein*.» saca «la» como forma. **de04-063** (*Er ist ___ müde.*) y **de04-065** (*Paul wohnt ___ hier.*) salen siempre con dos opciones: *nicht / la*. Captura `d11-r35.png`. Origen: `tools/de/curso.py:1239` y `1241`.
   *Arreglo:* no aceptar como opción una palabra castellana (la, el, un, una…); y en esos dos ítems, opciones escritas a mano: nicht / kein / keine / keinen.
3. **Asteriscos a la vista.** La consigna usa `esc()` y no `mk()` (`js/app.js`, `var prompt = …`, ~3758), igual que «Para mirar otra vez». Se lee «¿Qué quiere decir \*Betonung\* acá?», «¿Qué número es \*vierzig\*?». Sale en casi toda tanda de palabras (texto de `js/drills.js:587`). Capturas `ast.png`, `d2-resdos.png`. *Arreglo:* `mk(...)` en los dos lugares.
4. **«¿Quién a quién?»: la corrección confirma el error.** `js/lab.js:86` arma la nota con el texto general y la corrección breve muestra solo la primera oración. En los 24 de `quien-acusativo` se lee: «En castellano, el que va adelante casi siempre es el que hace algo.» Captura `mi-capirequien-acusativo2fb.png`.
   *Arreglo:* en `lab_data.js`, empezar el `body` por la regla: «***der, ein, mein, er*** hace la acción; ***den, einen, meinen, ihn*** la recibe, aunque vaya adelante.» y después lo del castellano. En `quien-dativo`, empezar por «Recibe el que va en dativo (***dem, der*** + femenino, ***den … -n***); hace la acción el otro.»
5. **«La misma frase, otro sentido»: explica la otra.** `js/sentido.js:21`: la nota pone siempre primero la frase *a*, y la breve corta ahí. Si la buena es la *b*, se explica la que no era: *Die Rechnung ist bezahlt* ✓ → «Die Rechnung ist zu bezahlen: La cuenta hay que pagarla». Lo mismo en se-01:1, se-03:1, se-06:3 y se-08:3.
   *Arreglo:* poner primero la que es `ok` y después la otra.
6. **«También se dice: laesst».** `js/devolucion.js`, `variant()`: *laesst* no es otra manera de decirlo, es la tolerancia de teclado. Hay 35 formas así en `accept` (Fuss, Zuege, Groesse, groesser…). Visto en **de40-010**. *Arreglo:* en `squash`, igualar ae/ä, oe/ö, ue/ü, ss/ß antes de comparar.
7. **cd-01 (der Hund): huecos con dos respuestas buenas.** «Ist hier ___?» acepta *ein Hund* y *der Hund*; «hier ist ___», también las dos; «Ich möchte ___ kaufen», *den* y *einen*; y el porqué («con *ist*, sujeto») no explica por qué una y no la otra.
   *Arreglo:* poner la glosa en el texto: «Ist hier *ein Hund* (un perro)?», «hier ist *der Hund* (el perro)», «Ich möchte *den Hund* (este perro) kaufen», «Frau Klein hat *einen Hund* (un perro)». Las otras 13 cadenas: una sola forma en cada hueco.
8. **Tabla del 0 al 12 desordenada en el celular.** `course.json`, semana 5, bloque 0: tres columnas que en el teléfono se vuelven fichas «1 eins · 5 fünf · 9 neun», «2 zwei · 6 sechs · 10 zehn». Captura `d0-lec-3.png`. *Arreglo* (en `tools/de/curso.py`): filas en orden, dos columnas: número y palabra, del 1 al 12.
9. **La regla regala la respuesta o sale dos veces.** `js/reglas.js:405` (`ruleShown`): «¿Qué número es zwölf?» con «elf (11) y zwölf (12)» arriba. Y al volver como «Para revisar», la misma regla dos veces, una debajo de la otra (vierzig). *Arreglo:* pasar `ruleShown` por `maskNote`, y si hay `ruleShown` no poner `retryNote`.
10. **Pista vacía.** Al revisar una palabra: «📐 Ejemplo: ___.» (die Milch). *Arreglo:* en `retryNote`, devolver "" si solo queda «Ejemplo: ___».
11. **Opciones inventadas, contra la norma.** Semana 5: *sechszehn, dreizig, zwanzigeins, einsundzwanzig* (`tools/de/curso.py:1340, 1357, 1485, 1488, 1490`), *siebzigsieben, siebenundsiebenzig* (de05-008). Armadas por la app: de23-027 (*bei / in / nach wiederholen*; la que compite es *wiederzuholen*), de49-027 (*bei / in beachten*), de52-075 (*bei / in beantworten*), de28-026 (*gründetes, gründeter, gründetem* para un Präteritum; van *gründet, gegründet, gründeten*), de40-062 (*Die Heizung bin nicht…*).
12. **Consigna de escribir en la ronda de elegir.** de40-062 dice «Escribile al dueño del departamento en dos oraciones…» y abajo hay tres textos para elegir. Mismo tipo de consigna: de21-096, de31-056, de34-060, de35-067, de47-062, de48-062 y de51-056. *Arreglo:* no pasarlos a opciones (dejarlos en «Escribir»).
13. **«Hoy sumaste: una regla practicada» que no se practicó.** Tras la ronda de oído decía «semana 21 · schon, noch, erst, nur, sogar». *Arreglo:* no mostrar regla en `oido`.
14. **ex-03, papel 2:** «Er ist groß und stark» no se dice de un canasto. *Arreglo:* «Er ist groß und stabil» y glosa «stabil: firme» (sacar la de «stark»).
15. Menor: «Queda en tu gramática: ¿Cuánto cuesta?. Ver →» (punto después del signo).

Lo que revisé y está bien: los 24 pares de oído (oraciones naturales, porqués ciertos), los 6 temas nuevos de «Entender la gramática» (respuestas todas correctas), 13 de 14 cadenas,
las 51 preguntas de antes (la frase citada está en el texto en todas; la buena reparte 17/17/17 y es la más larga en 14; contrasté once con el texto entero y son ciertas).

## Los 5 expedientes

- **1. El queso de Zúrich (7).** Intriga y se resuelve. Vogt, único posible. *halb neun* leído 9:30 lleva derecho a Otto: la mejor lectura mala de los cinco. Cabo suelto: nadie dice cómo supo Vogt la hora de la caja (Anna se la escribe solo a Karl). Alcanza con una línea en el `porque`.
- **2. ¿Dónde está la plata? (14).** El más gracioso, final justo. «Mutter sitzt gern dort» ayuda mucho, pero recién cierra con el último papel. No tocar.
- **3. El canasto (23).** El más redondo (el vuelto de 20 dólares). Falta decir quién gritó «Feuer!»: agregar al `porque` que ese grito vació el pasillo.
- **4. La alondra (33).** El mejor. Uwe se delata a sí mismo y no se ve venir. Único posible.
- **5. La chica de la ventana (46).** La calle que en 1937 no se llamaba así es la pista más linda, y está bien que nadie la señale. Alemán impecable, austríaco creíble.

«Algo no cierra» ayuda: dice cuántas, no cuáles. Al errar la acusación nombra el papel, y a la tercera cuenta el final: bien, nadie queda trabado. Dos peros: la libreta tiene **borde rojo en todas las notas**, también las bien leídas, y parece que está todo mal (usar un color neutro); y las notas resumen el papel entero en castellano (coartadas incluidas), así que se puede resolver leyendo solo la libreta: que anoten solo lo que se preguntó.
Al cerrar un caso no hay a dónde seguir: solo «Listo».

## LO QUE ABURRE O FRENA

1. **El repaso repite lo ya sabido.** Día 7: 20 fichas, 16 seguidas de números; 10 eran los mismos ejercicios de la ronda 1 de tres días antes, 9 de ellos contestados bien. *Arreglo:* lo contestado bien a la primera no vuelve igual (o vuelve a los 10 días); no más de 4 del mismo tema por repaso; tope de 12.
2. **Rondas de un solo tema.** Semana 5, ronda 2: 8 de 8 «Escribí el número en letras», con *kosten* y los precios ya leídos. *Arreglo:* en `Rondas.build`, hasta 3 con la misma consigna.
3. **Pregunta lo que todavía no leíste.** Con las lecciones 1 y 2 hechas, la ronda pidió 1998, 312 y «von 1985» (lección 3): `partItems()` (`js/app.js:2458`) habilita la parte entera y no la lección leída. *Arreglo:* habilitar por bloque leído.
4. **El caso no aparece en la portada.** `camino.js` lo junta con la serie en «Die Geschichte», la portada nombra solo el episodio, y `app.js:1161` quita la tarjeta del caso porque «ya está en el camino». Ni un caso abierto a medias se nombra. *Arreglo:* paso propio («Der Fall · ¿Quién es el soplón?»), o el caso primero.
5. **«Volviste después de 3 días… ¿Qué pasó?»** cada lunes, a alguien que viene tres veces por semana. *Arreglo:* `app.js:1495`, de 3 a 6 días.
6. **«Con dos tandas por día de estudio te ponés al día en unos 4 días»**: es una deuda. *Arreglo:* mostrar una tanda y nada más.
7. **Palabras: 24 pantallas para 8 palabras.** *Arreglo:* 6 por tanda.
8. Entrar de nuevo por el paso «Übung» arranca la ronda de cero; el «Seguir» de «Dejaste a medias» sí la retoma. Que las dos retomen.

## LO QUE ENGANCHA (más de esto)

- Los expedientes. Por lejos.
- La serie de Georg Elser, con la pregunta para mañana.
- La pregunta antes de leer: hace leer para ver si uno acertó. Las mejores: el hijo que no está (33), el millonario de Buenos Aires (29), las manzanas de Schiller (10), por quién no hizo duelo Alemania (48).
- «La misma frase, otro sentido» y la ronda 3.
- El duelo con «¿qué te lo dijo?».
- «Buen punto para cortar».

**Los hilos (51 finales vistos con el alemán solo).** 16 no ofrecen nada (de la 5 a la 12, ninguna). El texto es del hilo y no de la lectura ofrecida: tras los Grimm, «A una nena le prohibieron el dialecto…» y el botón lleva a Lutero. Y faltan los más obvios, el mismo autor: Wittgenstein (w-44 no ofrece nada; debería ir a w-23), Nietzsche (w-43 ofrece a Kaspar Hauser; debería ir a w-25), Kant (w-09 nada; w-06), Benjamin (w-49 ofrece a los Scholl; w-30). *Trauern* (w-48) lleva a Habermas en vez de Jaspers (w-35).
*Arreglo:* un hilo «El mismo, de nuevo» por autor, con prioridad, y debajo del título la pregunta de antes de ESA lectura (ya está escrita en `antes_data.js`).

## 5 mejoras para mañana, por impacto en que vuelva el jueves

1. **El caso a la portada, y antes.** Paso propio con su pregunta; si quedó abierto, «Papel 3 de 6: te espera»; el primero en la semana 5. Hoy, a su ritmo, tarda un mes en ver lo mejor de la app.
2. **Repaso corto y sin copias:** 12 como mucho, nada idéntico a lo que ya contestó bien, hasta 4 por tema, sin cuentas de deuda.
3. **Cortar cada día con algo abierto:** al terminar, una sola línea con lo que sigue de la historia o del caso, y dejar seguir el episodio el mismo día si quiere.
4. **Arreglar lo que hace desconfiar:** opciones fuera de pantalla, «nicht / la», asteriscos, explicaciones que dicen lo contrario, «laesst».
5. **Rondas variadas desde la 1:** hasta 3 de la misma consigna, una «¿Cuál dirías?» en cada ronda y solo de lo ya leído; más los hilos por autor con la pregunta de la lectura ofrecida.
