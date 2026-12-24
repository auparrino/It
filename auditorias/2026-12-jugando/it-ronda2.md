# Italiano (4.3), ronda 2: jugada como el dueño

**Cómo se jugó.** Copia de :8873 (el italiano y `js/`, idénticos a `docs/` del repo cuando los comparé), 390×844. Seis días en la semana 5 (0, 2, 4, 7, 9, 11), dos en la 18 y dos en la 38. Los tres casos nuevos, leídos sin ver la solución y después jugados.
**Lo que NO hice o hice a medias:** no escuché audio. Resolvió `__test.solve()`: la tanda de palabras del día 4, la caza de formas del día 2, las preguntas de Maquiavelo (día 7) y las 20 de Dominala (día 11). El segundo día de la 38 abrí la ronda 1 y leí sus 10 ejercicios, sin contestarlos. Las semanas 18 y 38 están sembradas. Los minutos son estimados.

## 1. Diario

| Día | Qué abrí | Interesante | Ejercitar | Cómo me fui |
|---|---|---|---|---|
| 0 (9,7′) | *La stanza K*, lección 1 | 5,5′ | 4,2′ | Contento. Caí en *largo* y acusé a Bruno |
| 2 (10,5′) | Repaso de 1 ficha, lección 2, ronda 1, Beccaria | 3,3′ | 7,2′ | Bien: aposté y acerté quién habla bajo tortura |
| 4 (8,7′) | Repaso, palabras, duelo, Bruno 1 | 1,8′ | 6,9′ | Bostecé en *parlare, mangiare*; me salvó Bruno |
| 7 (8,2′) | Bruno 2, elegir el verbo, Maquiavelo | 4,9′ | 3,3′ | El mejor día |
| 9 (6,7′) | Bruno 3, ronda 2 (escribir) | 2,6′ | 4,1′ | Corté cansado: 63 % y un «error de tipeo» que no lo era |
| 11 (9,5′) | Repaso de 12, Bruno 4, Dominala | 1,9′ | 7,6′ | Se abrió la semana 6 |
| 18-a (10′) | *Il quadro numero dodici* | 9,7′ | — | Encantado |
| 18-b (7′) | Lecciones 1 y 2, *Il posto vuoto* 1 | 2′ | 5′ | Los chequeos de tabla se contestan solos |
| 38-a (9′) | *Il cappello sul Tevere* | 8,9′ | — | El mejor de los ocho |

- **¿Avanza?** Sí: una semana del curso en 12 días, contra 14 en la ronda 1. Pero fue porque toqué *Dominala* sin terminar lo demás (4 de 7). La app no le cuenta a nadie que puede hacer eso.
- **¿Qué lo hace volver?** La apuesta de Bruno («¿para quién es la carta?») y el caso. Que estén arriba de todo cambió la app.
- **¿Dónde corta?** Después de escribir, y cuando el resultado le dice «Mañana: …» a los 40 segundos de haber entrado (día 2).
- **Reparto en la semana 5:** unos 20 minutos de algo interesante y 33 de ejercitar.

## 2. Lo de la ronda 1

| # | Hallazgo | Estado |
|---|---|---|
| E1, E2 | Calcos ca-38 y ca-19 | Arreglado |
| E3 | Asteriscos a la vista en los hilos | Arreglado |
| E4 | Cita que no prueba nada en las falsas | Arreglado: ya no cita en ninguna |
| E5 | *terminare* por «terminar» | A medias: la consigna ahora dice «(verbo en -isc-)», pero si lo escribís sigue contestando «terminare significa «terminar»» |
| E6, E7 | Nota de *mangiare*; *fare* + infinitivo | Arreglado |
| E8, E9, E10 | Hora legal, Nicola, «ni aunque se entienda» | Arreglado |
| E11, E12, E13 | Oído 13 y 3; *dormisce* | Arreglado |
| E14 | «paolo» en minúscula en las fichas | **No** (d06-061; también «paola») |
| E15 | «1 palabras tuyas…» | **No** (`app.js` 929) |
| E16 | «1 ficha. Unos 2 minutos» | **No** (visto el día 2) |
| E17 | Opción «Sé le» | Arreglado (60 sorteos: *Te lo, la, le, li*) |
| F1 | El caso no se veía | Arreglado, salvo al volver después de 7 días (ver M1) |
| F2 | Lo trataba de faltador | Arreglado: con 2 o 3 días de hueco no dice nada |
| F3 | Palabras transparentes | A medias: 15 pantallas por tanda, pero para *parlare, mangiare, prendere…* |
| F4 | El cierre ofrecía lo que no le gusta | Arreglado: Beccaria, Maquiavelo, Dante |
| F5 | «Buen punto para cortar» a los 3 minutos | Arreglado |
| F6 | El duelo repetía oraciones | Cambiado en el código; no jugué el segundo duelo |
| F7 | La pista se pregunta después de decirla | **No** («Con el título, «avvocato», Lei» → «¿Qué te lo dijo?») |
| F8 | La lección no se retoma | A medias: retoma la tarjeta «Dejaste a medias»; el botón del camino («Empezar») vuelve a 1 **y borra lo guardado** |
| F9 | La pregunta del hilo prometía otro texto | Arreglado |
| F10 | El debate no corrige | Igual: solo corrige con la IA |
| F11 | Palabras por minuto | Arreglado: solo con el reloj prendido |
| F12 | «Un caso» repetido en la lista | Arreglado |
| F13 | «★ Misión completada · 2 / 7» tras una lectura opcional | **No** (2/7 antes y después de Beccaria) |

**Lo que rompió un arreglo.** Poner la historia arriba hace que, si la lee primero, el repaso del día desaparezca: `reviewFirst()` solo lo muestra si no jugó nada (`todayXp <= 0`). Los días 7 y 9 las 12 fichas vencidas se borraron de la pantalla, con «Repasar leyendo» incluido. Quedaron para el 11.

## 3. Los casos

**Los tres nuevos intrigan, se resuelven solo con los papeles, tienen un único culpable y ninguno se resuelve con un papel solo. El italiano está impecable.** No encontré nada que corregir en los textos.

- **La stanza K (4).** Cuatro papeles, justo para A1. *Largo* tienta de verdad. La trampa de «la spia es femenino», dicha por el propio culpable, es un hallazgo. El más corto: 5 minutos.
- **Il quadro numero dodici (18).** *Guardava, mica, neanche, la saluta*: cada lectura mala lleva a un lugar distinto. El general que saluda a la Madonna sin saberlo da ganas de contarlo.
- **Il cappello sul Tevere (38).** El de mejor humor («si è buttato con molta cura»). *Magari l'avessi, sarebbe stato arrestato* y *sarebbe dovuto passare* cierran una salida cada uno.

**Los otros cinco:** las notas nuevas dicen qué entendió uno sin corregirlo, y el orden de los sospechosos ya no regala al culpable. Bien Nicola entre los acusables.

**Un defecto del motor** (`expediente.js`, `[data-exa]`): al acusar mal señala siempre el **primer** papel mal leído (`m[0]`), no el que sostiene la acusación. Acusé a don Livio y me mandó a releer la carta del capitán, que no tiene nada que ver. → agregar a cada opción de `o` el papel que la descarta (`desmiente: [2]`) y señalar ese; si no está mal leído, el primero.
**Sigue** «2 de estas anotaciones no dicen…»: permite probar hasta que desaparece. → sin número.

## 4. Sesenta chequeos de lección, contestando mal

- **Todos los porqués son ciertos y cortos. Pero solo 16 de 60 explican el error.** Son los 15 escritos a mano, más uno. Los otros 44 repiten la fila de la tabla o la traducción: «Sarei venuto, ma non ho potuto. = Habría venido, pero no pude», cuando el error fue *avrei*.
- En todo el curso: 152 de 669 chequeos tienen porqué propio (23 %). Los armados solos no miran qué opción se tocó: `Lezione.reason(b, q)` busca la línea que nombra la respuesta buena.
- **En vivo:** puse *Mangiamo* por «¿Comés?» y explicó la ortografía. Puse *Parlate* por *Parlano* y explicó «tu en -i, noi en -iamo», dos veces.
- **El chequeo a veces no toca lo que enseña el bloque.** «Lei para usted» se controla con *Hablo italiano → Parlo*. «El inventario» (18) pregunta *né… né → ni… ni* y nunca *non… che* = «solo», que es la trampa.
- **Colocaciones:** hay 100 preguntas posibles del tipo «italiano → castellano», y muchas se leen sin saber (*chiedere spiegazioni → pedir explicaciones*, *un anno sabbatico → un año sabático*).

(La muestra se sorteó con el mismo código, fuera del navegador; las opciones y los casos de la lista de errores se volvieron a sacar en el navegador, 30 pasadas.)

## 5. Comprensión y elegir

- **42 preguntas de comprensión (14 lecturas):** ninguna con otra respuesta válida. Unas 8 se contestan sin leer (Garibaldi y los Mille: «unos mil»; 1946: «un papa»). Una toca lo de «antes»: cv-35, la multa ya aparece en la respuesta de «antes». Las de las lecturas de la vida diaria son las más flojas («¿Qué le ofrece la empresa? el puesto»).
- **100 de elegir (50 escritos a mano, 50 armados por la app):** una doble válida (c1-tf-38-08) y otra en el duelo de la 44. Opciones que no compiten: *Cioè va' / Invece va' / Anche va'* (s:r11-01b:b); *lo giorno dopo / la giorno dopo* (rf2-38-07, no toca «domani»). Dos con palabras que no existen: *ho perdito* (l2-c-85), *sono de accordo* (l2-c-13).

## 6. Contradicciones (lección, ejercicio, duelo, corrección)

1. **Meses (semana 7).** La regla del bloque: «Meses y estaciones: *a / in maggio*». Su propio chequeo, «Il mio compleanno è ___ maggio», marca mal *in* (12 de 12 sorteos; visto en pantalla). Escrito, el corrector contesta «Con ciudades va *a*».
2. **-iamo y la h (semana 5).** La lección los presenta como la regla. El corrector llama «Error de tipeo» a *cercamo, pagamo, parlamo, vendemo, dormimo, capiso* (visto en vivo con *cercamo, pagamo, capiso*). En 22 de 22 ejercicios de *noi* con la terminación castellana dice lo mismo. También *le amice*, *simpatice*, *studii*, *io parleria*.
3. ***Perduto*.** l2-c-85 dice «*perduto* también es correcto» y varios ejercicios lo aceptan. El corrector: «Participio irregular: *perdere → perso*, no *perduto*». Rechazado en 8 ejercicios (c1-tf-29-06, c1-tf-38-02, c1-tf-44-07, cx-a-16-01…).
4. ***Quando* + imperfetto.** s:r20-01c:f enseña «Quando abitavo a Londra…». El chequeo de la 44, «Cuando salía de casa, empezó a llover» → «___ uscivo di casa», marca mal *Quando* (15 de 15), que es la traducción literal de la consigna.
5. ***D'accordo*.** l2-c-14: la oración es «d'accordo **con** la proposta» y la nota dice «con qualcuno / **su** qualcosa».
6. **Gerundio o participio.** «Entender la gramática» (44) da por buena «Arrivata a casa, ha chiamato…». El duelo de la misma semana marca mal *Tornato* en «___ a casa, ho visto Luca al bar».
7. ***Paolo chiama a Marisa* (d06-061).** Muestra como correcta «Paolo **telefona a** Marisa» y debajo explica que la persona va **sin** «a». → mostrar la aceptada más parecida, «Paolo chiama Marisa».

**¿Algo sin explicar antes?** No encontré ninguno en lo jugado. **¿Rondas sin número?** Ninguna: todas dicen cuántas y para qué.

## ERRORES verificados, con arreglo

| Archivo | Dónde | Qué pasa | Arreglo |
|---|---|---|---|
| `tools/it/lessons/s4.py` ~1159 | Semana 49, «Calcos del español» | Pregunta «Castellano: gracias a que → **Calco (error)**» y festeja «Perfetto! *grazie a che*». Premia la forma mala | Agregar `q` a mano: «¿Cuál está bien? «gracias a que»» → *grazie al fatto che*; y que `tableQuestion` nunca pregunte una columna con «error» o «calco» |
| `tools/it/lessons/s1.py` ~1061 | Semana 7 | *in maggio* mal | `q`: «Los domingos voy al mar» → *La domenica* / *Domenica*; o cambiar el ejemplo |
| `tools/it/lessons/s4.py` ~445 | Semana 44 | *Quando uscivo* mal | Traducir «**Mientras** salía de casa» |
| `tools/it/lessons/s1.py` ~690 | Semana 4, columna «Por qué» | «la h conserva el sonido duro» y «palabra llana: h» valen las dos para *stanco* y *bianco* | Sumar «Por qué» a las columnas que no se preguntan (`COMMENT_COL`) |
| `tools/it/lessons/s3.py` ~305 | Semana 28 | *innanzitutto*: «ante todo» bien, «en primer lugar» mal | En la tabla, «ante todo, en primer lugar» |
| `tools/it/lessons/s4.py` ~87 | Semana 40 | *far presente*: «señalar, hacer notar» mal | «avisar de algo (formal)», y sacar *far notare* de esa pregunta |
| `tools/it/lessons/s4.py` ~642 | Semana 46 | *-ino* «pequeño, afectuoso», *-etto* «pequeño, simpático»: no se distinguen | No preguntar esas dos filas una contra otra |
| `tools/it/lessons/s4.py` ~321 | Semana 42 | «essere tenuto **a** → Régimen: a» se contesta solo | Escribir «essere tenuto + inf.» |
| `js/lezione.js`, `tableQuestion` | 30, 37 (y 24, *venire → noi*) | «Verbo: scrivere → lui»: *scrisse / scrive / scriveva*, las tres valen; no dice el tiempo | Agregar el título del bloque a la consigna cuando las opciones son del mismo verbo |
| `docs/lang/it/diagnosi.js`, reglas 17 y 21 | — | «Error de tipeo» para lo que se enseña | Antes de esas reglas: si lo escrito termina en *-amo/-emo/-imo* y va *-iamo*, «*noi* es siempre *-iamo*»; si falta la *h* ante *i/e*, la nota de la h; si termina en *-ria*, «el condizionale de *io* es *-rei*». Y que no cuente como «casi» |
| ídem, participios | — | *perduto*, *veduto* mal | Aceptarlos: «Vale; lo corriente es *perso*» |
| ídem, pronombres | g2-ct-38, m3-28-08 | «*Benché piove*» por *anche se* → «Falta el pronombre *se*» | Antes: «*benché* pide congiuntivo; con *piove*, *anche se*» |
| Aceptadas | gr2-20-re-01; gr3-51-07, mj-28-12, s:r16-02:d | *La casa in cui **abito*** y ***soltanto*** se marcan mal | Agregarlas a `accept` |
| c1-tf-38-08 | Semana 38 | «*È* libero?» también vale (de Lei) | Cambiar *È* por *Era* |
| `duelli_data.js`, gerpart 0 | Semana 44 | *Tornato a casa* vale | «Tornando a casa, ho visto Luca **per strada**» |
| `verbos_data.js` 565, 665, 805 | Elegir el verbo | «les hablás **a ellos**, *voi mettete*»: «ellos» es *loro*, la confusión que quiere evitar | «les hablás a varios: *voi*» |
| `tools/it/fuentes/parches/sfide/ch21-28.json` 2847; `ch15-20.json` 4874; también r27-06b y r10-05 | s:r24-05c, s:r20-01d… | Consignas del libro sueltas: «En c y d hay varias posibilidades», «todos los casos menos uno, ¿cuál es la excepción?» | Sacar esa frase |
| `js/app.js` 3501 | Resultado | «🎯 Lo que más te cuesta: **Opcional**» (los días 2 y 4) | Saltear las opcionales que no quedaron hechas |
| `js/app.js`, `sobSummary` | Resultado | «Una regla practicada» equivocada: tras elegir *-are/-ere*, «essere y avere»; tras un repaso de verbos, «Lei para usted» | No deducirla para `verb:`; usar el bloque del ejercicio o callar |
| `js/app.js`, `missHtml` | Resultado | «Il sabato dormo **(dormire)** molto»; «Ciao, nonna! **vedi** bene…» | Sacar el paréntesis; mayúscula tras . ! ? |
| Repaso | Segunda vuelta | «Una regla de la semana 5, en una **oración nueva**» sobre la misma oración recién fallada | No mostrarlo en la segunda vuelta |
| `js/puntate.js` 79 | Historia | «**Ayer** dijiste» tres días después | «La otra vez dijiste» |

## LAS 5 MEJORAS SIGUIENTES (para quien no vio nada de esto)

1. **Que al volver después de una semana lo primero sea el caso o la historia.** Hoy es al revés: con 7 días o más, `app.js` 1158 (`ret ? "" : intriga()`) esconde esa tarjeta y muestra «Volviste después de 9 días… ¿Qué pasó? me aburrí». Sacar `ret` de esa condición y poner la intriga arriba. En la misma pasada, que leer no borre el repaso del día (`reviewFirst`): mostrarlo después, en una línea.
2. **Que la corrección no llame «tipeo» a la regla de la semana.** `diagnosi.js`, reglas 17 y 21: *-amo/-emo/-imo*, la *h*, *-ria*. Agregar esos casos a `tools/it/test_diagnosi.js`. Es donde el alumno siente que la app no lo entiende.
3. **Que el porqué del chequeo hable de lo que tocó.** `Lezione.reason` tiene que recibir la opción elegida: si es otra persona del verbo, «*parlate* es de *voi*; ellos: *parlano*»; si es otro auxiliar, cuál y por qué. Para el resto, escribir `q` a mano, empezando por las semanas 5 a 20 y por los bloques con trampa. Hoy explica 1 de cada 4.
4. **Decirle que puede saltar.** Al terminar la lección: «¿Ya lo sabés? *Dominala*: 20 preguntas y se abre la semana siguiente». Y que la lectura obligatoria sea la de historia o ideas cuando la semana la tiene (en la 5, Beccaria y no *La libraia*).
5. **Un final de ronda que no lo eche ni lo maree.** Tras un repaso de 40 segundos, un botón «Sigue: lección 2» en vez de «Mañana: lección 2»; después de una lectura larga, dos salidas y no seis. De paso, los cuatro textos equivocados de esa pantalla (tabla de errores).
