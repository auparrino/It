# Alemán, jugado — informe

App congelada en `localhost:8811/?lang=de&test`, a 390×844. Jugué las semanas 5 (6 ratos), 12 (2) y 28 (2), más los casos ex-01, ex-09, ex-10 y ex-11 enteros.
Todo lo de «ERRORES» lo vi en pantalla o lo saqué de los datos que la app sirve; cada uno dice cuál de las dos. Los sin aclaración están vistos en pantalla.
Lo que NO pude probar: el sonido (el navegador de prueba no tiene voces). De los pares de oído revisé los textos, no lo que se oye.

---

## 1. Diario

(Los minutos son a ojo, por lo que leí y contesté.)

**Semana 5 · día 0 (~11 min).** Arriba de todo: «¿Quién se llevó la lámpara?». Me tentó, pero fui a la lección. Los números, bien: cada error me dice qué puse («14 sería *vierzehn*»). Después 18 pantallas para seis palabras (café, té, leche…): bostezo, *Tee* = «el té» no se piensa. Me ofreció cambiar de aire y abrí la lámpara. Leí al revés *Den Hausmeister sucht Paul*, acusé a Paul, me dijo qué papel releer. Ahí sí. Cerré contento.

**Día 2 (~12).** Repaso de 8. Me volvió una pregunta del caso: lindo. Escribí *das Brötchen* en «Ich nehme zwei ___» y me dijo «¡Eso es!» (no es). Lección 3 y «Licht im Saal»: Múnich, 1939, un tipo escondido, al final E. P. Thompson y «¿qué pasa mañana?». Toqué «Practicar con este texto» y me hizo las MISMAS tres preguntas que acababa de contestar. Corté.

**Día 4 (~12).** Abro: «La última vez dijiste… Hoy lo sabés». Entré por eso. Erré la predicción y me gustó igual (Hobsbawm). Dos lecciones cortas más. Dejé las palabras a la segunda pantalla.

**Día 7 (~13).** Lección 6 y dos rondas de elegir: 40 % y 40 %. Las correcciones de *keinen*, *ein Brötchen* e *in 1990*, clarísimas. Pero puse «**Der** Brot» y me explicó que *Euro* no lleva plural. «¿Y a mí qué?»

**Día 9 (~13).** Repaso de 12 y ronda de escribir. La segunda oportunidad es lo mejor de escribir: «Mirá la forma de *eine*», «Están todas las palabras. Mirá el orden». «Más pista» casi nunca sirve: me muestra la letra que ya había puesto. 50 %: «conviene repetirla». Corté.

**Día 11 (~13).** Duelo *der/den* con «¿qué te lo dijo?»: diez minutos de los que pedí. Leer eligiendo «Was kostet eine Bibel?»: excelente, una línea por error y siempre la justa. Dominala: 55 %, y la revancha «corta» es de 18 en vez de 20. Me reí mal.

**Semana 12 · día 1 (~14).** El caso del eclipse: el mejor rato de todos. La lección arranca preguntándome qué noto antes de la regla: muy bien. Ronda y duelo *haben/sein*: buenos.
**Día 2 (~5).** Repaso de 8, justo. *Wir haben zu Hause geblieben*: me corrigió bien.

**Semana 28 · día 1 (~15).** «Der Brief ohne Namen»: me quedé pensando en la vecina. La ronda *hatte/war* cansa: diez veces lo mismo con dos formas.
**Día 2 (~8).** «Tunnel 29» eligiendo: de lo mejor. Me equivoqué en tres preguntas y en dos no me mostró dónde estaba la respuesta.

---

## 2. ERRORES

### A. Graves: enseñan algo falso

**A1. «Completá el ejemplo» acepta y recomienda alemán mal hecho.** `docs/js/drills.js`, `vocabItem` (línea 628-629).
Suma como buena la palabra con su artículo de diccionario aunque la oración ya tenga otro o pida otro caso. Visto:
- `Ich trinke ___ mit Milch.` ← *der Tee* → «Prima! Ich trinke **der Tee** mit Milch. Lo tuyo vale».
- `Ich hätte gern einen ___.` ← *der Kaffee* → «Toll! … einen **der Kaffee**».
- `Ich nehme zwei ___.` ← *das Brötchen* → «¡Eso es!».
- `Wie komme ich zum ___?` ← *der Bahnhof* → vale. `Am ___ spiele ich…` ← *das Wochenende* → vale.
- `Ich habe keine ___.` (Zeit) ← *das Wetter* → «Prima! Ich habe keine **das Wetter**».

Y si escribís bien (*Tee*), te enseña el error: «También se dice: der Tee». Contradice la lección 6 de esa misma semana («no olvides el acusativo: *einen Tee*»).
Medido sobre todo el vocabulario: de 593 ejemplos con hueco, 300 aceptan alguna forma de más; en 293 es el artículo de diccionario metido en un hueco que no lo pide. El resto son sinónimos, algunos buenos (*die Torte / der Kuchen*).
**Arreglo:** cuando la palabra lleva artículo y el hueco no lo incluye, aceptar solo la del hueco:
`var ar = (R.vocab || {}).article, solo = ar && ar.test(v[0]) && !ar.test(enEj.answer);`
`accept: solo ? [enEj.answer] : [enEj.answer].concat(wordAccept(v))`
Aparte (por los datos): también vale cualquier palabra con la misma traducción, aunque sea otra cosa: *Wie ist ___ heute?* (das Wetter) acepta *die Zeit*, y «*___ des Artikels ist Journalist*» (der Verfasser) acepta *der Täter*, el autor de un crimen. En el ejemplo, no sumar las de `SAME_ES`, solo los sinónimos escritos a mano (`vocab.same`).
Con *solo*, «das Brötchen» cae en «Casi: sobra una palabra», que ya existe. De paso vuelve el aviso de mayúscula, que hoy queda tapado (*kaffee* pasó sin aviso).

**A2. La corrección corta esconde la frase que explica tu error.** `docs/js/app.js`, `condense` / `firstSentence` (4451 y 4488).
Muestra solo la primera oración de la explicación; la que nombra lo que elegiste queda en «Ver más». Visto:
- *vier Euros fünfzig* → «Los euros van primero, Euro en el medio y los centavos después». Escondido: «Con un número, *Euro* no lleva *-s*».
- 43 = *vierunddreißig* → «Primero la unidad…». Escondido: «Al revés, *vierunddreißig* es 34».
- *Der Brot kostet drei Euros* → «Euro sin plural». Escondido: «Ojo con el género: es *Das Brot* (neutro)».

Medido en los datos: en 348 de las 908 preguntas de lección, la opción mala se explica solo en la parte que el repaso esconde (en la lección se ve entera). En los ejercicios de elegir del curso, 71 de 1329.
**Arreglo:** en `condense`, si se falló: (1) si hay `.gen-note` («Ojo con el género…»), mostrar ésa; (2) si no, mostrar la primera oración **y además** la que contiene la opción elegida.

**A3. La explicación habla de otra cosa.** Pasa cuando una traducción se convierte en ejercicio de elegir o de armar: conserva la nota de la traducción.

| id | qué se elige | qué dice | nota que va |
|---|---|---|---|
| de05-039 | *Der/Das* Brot | «*Euro* sin plural.» | «*Brot* es neutro: *das Brot*. Y en los precios *Euro* no lleva plural.» |
| de05-043 | Kaffee *von/mit* Milch | «Sin artículo para hablar en general.» | «*mit* es «con»; *von*, «de». Y sin artículo, para hablar en general.» |
| de05-042 | *seid/sind* billig | «…el adjetivo después de *sein* no cambia.» | «*die Äpfel* son «ellas»: *sind*. *seid* es de *ihr*.» |
| de05-040 | *Der/Das* ist teuer | «*teuer* = caro.» | «Sin nombrar la cosa, *Das ist teuer*.» Y sacar la pieza *der*: *Der ist teuer* también se dice |
| de12-014 | *zu/nach* Berlin | «Movimiento: *bin … gefahren*…» | sumar «A una ciudad, *nach*.» |
| de28-013 | *hatte/war* abgefahren | «Lo anterior en Plusquamperfekt…» | «*abfahren* es irse: va con *sein*, *war abgefahren*.» |

Conté 35 errores míos en rondas y Dominala: en 6 la explicación era de otra cosa y en otros 6 se quedaba corta (*geflohen* no dice que es «huido», de12-004; *nach Hause* no dice «a casa», de12-016; de05-038, de05-048, de05-062, de28-011).
**Arreglo general:** en los de armar, la app nunca dice qué pieza estaba mal. Mostrar «pusiste *seid*, va *sind*».

**A4. «En el texto: …» casi nunca está, y a veces prueba lo contrario.** `docs/js/letture.js`, `evidence`. Compara palabras de la pregunta en castellano con el texto alemán, así que acierta por nombres y números. En las 243 preguntas de comprensión aparece en 59; 13 de esas 59 no prueban nada y otra sale cortada. Visto:
- pu-22 «¿Quién era «Austriacus»?» (era: un profesor de la misma universidad) → «Aber an der Universität gibt es **keinen Professor** mit diesem Namen.» Desmiente la respuesta buena.
- pu-05 «¿Adónde va después de Stuttgart?» (a Múnich) → «In Stuttgart wohnt Georgs Schwester Maria.»
- w-40 → «Mai 1949.» · w-36 → «April, explodiert der Reaktor…» (cortado en «26.»).
- pu-24 (curso de cocina) → «Rose Rand hat länger studiert als die meisten anderen.»
- También, por los datos: w-43 (Colli), w-50 (Tönnies), w-52, pu-02 (columna), pu-15, pu-17, pu-18, pu-28, pu-30.

**Arreglo:** poner el trozo a mano como cuarto elemento de cada pregunta, igual que ya se hace en verdadero/falso, y borrar la adivinación. Mientras tanto, apagarla.

**A5. Tocar una palabra: notas falsas en esa oración.** `docs/lang/de/data/toque.json` (sale de `tools/lib/build_glosario_curso.js`) y el diccionario de las lecturas.

| palabra | dónde | dice | tiene que decir |
|---|---|---|---|
| möchte(n) | de42-007; ex-09 | «gustar (algo o alguien)» | «querría, quisiera» |
| würde(n) | de25-016 | «ponerse, volverse…» | «(+ infinitivo) -ría: *würde arbeiten*, trabajaría» |
| wird, wurde | de27-041, de28-011 | «ponerse, volverse…» | sumar «(+ participio) pasiva; (+ infinitivo) futuro» |
| lieber | de42-003, *lesen lieber Zeitung* (por los datos) | «querido; (lieben) amar» | «antes, preferir (*lieber Tee*); querido» |
| Müller | de13-025, *Herrn Müller* | «el molinero» | sin nota tras *Herr/Frau*. Igual Weber «el tejedor» (5 oraciones) y Schneider «el sastre» |
| haben | de11-018, *Wir haben Pizza gegessen* | «tener» | «tener; haber» (como ya dice *habe*) |
| sind, bin | de12-004 | «ser, estar» | sumar «(+ participio) haber: *bin gefahren*» |
| Karten | de28-011 | «la tarjeta, el mapa» | sumar «la entrada» |
| seine | ex-09 papel 3; ex-11 | «ser, estar; su, de él» | «su, de él» |

**Prefijos sueltos.** *Sie lädt uns zum Essen **ein*** → «un (masculino nominativo, o neutro)»; *Wann stehst du **auf**?* → «sobre, encima de»; *Stell dir **vor*** → «delante de». Hay hasta 77 ejercicios con un prefijo así al final (cuento automático, alguno sobra), y también en los casos: ex-09 *auf*, *zu* («die Tür ist zu» → «a, para»), *an*, *mit*; ex-11 *an*, *auf*.
**Arreglo:** si la palabra es un prefijo y cierra la oración, y verbo+prefijo está en el diccionario: «va con el verbo: *einladen*, invitar». En los casos, sumarla a `gloss` del papel.

Lo que sí está bien: antes de contestar, en los 23 ejercicios donde las toqué, ninguna nota regala la respuesta (al sustantivo le esconde el artículo).

**A6. La segunda oportunidad a veces manda para el lado equivocado.** `docs/js/devolucion.js`.
- de18-040 ← *Ich glaube, dass du hast recht.* → «Sobra una palabra» y «Sobra **dass**». El error es el orden, justo lo que enseña esa semana. **Arreglo** en `target`: si hay una respuesta aceptada con las mismas palabras, usar ésa.
- de12-028 (*waren*) ← *wurden* → «Es esa palabra, en otra forma». No: *wurden* es de *werden*. **Arreglo** en `pista`: decirlo solo si las dos formas son del mismo verbo (`Rivales.esDe`); si no, «Es otro verbo».
- de17-082 ← *Gestern ich bin zum Arzt gegangen.* → muestra «Ich bin gestern…», aunque también acepta «Gestern bin ich…», que es la que enseña el orden. **Arreglo:** a igual distancia, la que empieza con la misma palabra.
- de16-013 ← *grosser* → «BIEN **grösser**», y arriba *größer*. **Arreglo:** en `slips`, si la forma aceptada difiere de la principal solo en ß/ss, mostrar la principal.

**A7. «Más pista» no da pista.** `app.js`, `showPrompt` (4655). Muestra la primera letra, que ya habías escrito bien: *das Tee* → «d__» (der, die y das empiezan igual); *kosten* → «k_____»; *eingeladet* → «e_________»; *jungen* → «j____». De las 9 que abrí, 8 así; la otra («z_», cuando faltaba *zu*) sí ayudó.
**Arreglo:** mostrar hasta la primera letra distinta («eingelad**e**_»). Si falló el artículo, el género: «*Tee* es masculino».

**A8. Lo que vuelve al final trae puesta la respuesta.** `app.js`, `hintOf` (5231). Fallé el artículo de *die Milch* y volvió «(pista: «**die M…**»)»; igual *der Tee* y *der Kaffee*.
**Arreglo:** si lo fallado fue el artículo, pista sin artículo («… M…») o con el género.

### B. Puntuales

| # | dónde | texto | qué pasa | arreglo |
|---|---|---|---|---|
| B1 | `tools/de/semanas/s28.py`, de28-057 | opción «sodass zu» | no existe | dejar dos, *um* y *damit*: el contraste es de dos (*sodass* solo no sirve de trampa: también queda bien) |
| B2 | `duelli_data.js:258`, *habensein* | «¿Qué te lo dijo?» de *Ich bin bis ans andere Ufer geschwommen*: *Ich / bis / geschwommen* | la explicación dice «hasta un lugar», pero *bis* figura como error (por los datos; yo toqué *geschwommen*) | agregar `["bis"]` al final, como en los otros |
| B3 | `cadena_data.js`, cd-05 | *Am Nachmittag hat ___ die Ärztin besucht* | *er* también es correcto («visitó a la médica») y lo marca mal | «hat *ihn* der Arzt besucht. «Was hat *er* gestern gemacht?», hat der Arzt gefragt»; en `why`, *der Arzt* |
| B4 | lectura pu-01, falso «Georg ist Kellner» | se ve «El texto dice: «Ist er Kellner?» | corta antes de «Nein.»: no desmiente nada | en `firstSentence`, no cortar adentro de «…» |
| B5 | `tools/de/base.py:79` (108 notas) | «La app no corrige mayúsculas…» | sí las marca: «Ojo: *Milch* va con mayúscula» | «No te cuenta como error, pero los sustantivos van siempre con mayúscula.» |
| B6 | `tools/de/semanas/s28.py`, de28-041 | rechaza *Während sie studierte, hat sie in einer Bar gearbeitet.* | es lo más natural al hablar | sumarla, y *Sie hat in einer Bar gearbeitet, während sie studierte.* |
| B7 | `tools/de/curso.py:1585`, de05-016 | 63 ← *sechsunddreißig* → «*sechzig* sin s en el medio» | es LA trampa de la semana y no la nombra | «Primero la unidad: *drei + und + sechzig*. *sechsunddreißig* es 36. Y *sechzig*, sin s.» Igual de05-014 (*vierundsiebzig* es 74) |
| B8 | `expediente_data.js:129`, ex-09 | «*niemand* … *jemand* …: las separa una letra» | son dos (ni-/j-) | «se parecen mucho» |
| B9 | ex-10: *abgefahren*, *abfahren*, *keins*; ex-09: *Bäckerei*; ex-11: *zurückbrachte* | al tocarlas: «no la tengo en el diccionario del curso» | están en la oración que decide el papel (menos *abfahren*): parece un agujero | «Ésta es la que decide: miralá en la oración.» Y *Bäckerei*: «panadería» |
| B10 | `antes_data.js`, w-47 | «¿**contra** quién lo escribe…?» / «**Al** káiser», «**A** los…» | no pega | «Contra el káiser / Contra los bolcheviques / Contra los socialdemócratas» |
| B11 | `expediente_data.js:199`, ex-10 | *Mein Fenster geht in den Garten* | se entiende, pero lo normal es otra cosa | *geht zum Garten*, y la nota: «geht zum Garten = da al jardín» |
| B12 | 🔊 en los números (de05-001, 016, 018, 021) | manda leer «63 = …», «1998» | la voz alemana dice la respuesta. Comprobé qué texto manda, no el sonido | sin botón cuando el enunciado es un número |
| B13 | resumen de ronda, «tocá la palabra que está mal» | «Hast du eine Katze? · pusiste *eine*» | muestra como error lo que puse bien | guardar el primer intento, o no mostrar «pusiste» |
| B14 | resumen, «Una oración que te salió» | «Zahlen, bitte!» | yo escribí *Die Rechnung, bitte!* | mostrar la mía |
| B15 | numeración después de «una más» | la 12.ª de 12 dice «Para revisar 1 de 4» | se corre uno | contar el agregado en `clues()` |
| B16 | «una más» (`unamas.js:214`) | «No quita vidas» | no hay vidas | borrarlo |

### C. Revisado y sano
- **Oído:** los 24 pares. Oraciones naturales y explicaciones ciertas.
- **Cadenas:** las 14. Una sola forma por hueco, salvo B3.
- **Entender la gramática:** los 6 últimos. Todo cierto. Defecto de armado en la sección 3.
- **La pregunta antes de leer:** las 51. Dan ganas, y cada respuesta sale del trozo citado (salvo la redacción de B10).
- **Hilos:** 18 finales. Las sugerencias tienen sentido. Las primeras lecturas casi no tienen hilo en alemán: todavía no hay de dónde.
- **Duelos:** 45 al azar, sanos.
- **Leer eligiendo:** dos lecturas enteras (12 lugares, 11 fallados a propósito) y 34 notas al azar. Es la mejor corrección de la app.
- **Verdadero o falso:** las 88 falsas. El trozo desmiente en todas menos B4. Flojas, porque necesitan la oración anterior: w-43 (*Das alles steht in Büchern…*) y w-44 (*Tomaten auf den Augen*).

---

## 3. LO QUE ABURRE O FRENA

1. **Practicar con este texto repite las tres preguntas recién contestadas.** Episodio → «Terminé de leer» → 3 preguntas → «Practicar con este texto». → Sacarlas si se contestaron hoy; dejar verdadero/falso.
2. **La revancha de Dominala es «corta» de 18.** Con 55 % vuelve casi entera. → Solo lo fallado (9) y 3 de las otras.
3. **«¿Quién a quién?» se gana sin leer.** En las rondas que armé, «el que se nombra segundo» es la buena en 5 a 9 de cada 10 (casi siempre 8). En los datos: 18 de 24 en los dos temas. → Sortear 5 y 5, como ya sale «¿Una vez o cada vez?».
4. **Palabras:** 18 pantallas para 6 palabras; opciones que se descartan solas (*Ich trinke Tee mit Milch*: el perro / el minuto / el hombre / el té). Y siempre el mismo ejemplo: *Die Milch kostet 1,20 Euro* salió en los tres primeros ratos. → Si la palabra se parece al castellano, pasar directo a escribirla con artículo; para las opciones, palabras del mismo tema.
5. **Caza de formas:** «Tocá *ein, eine, kein, keine*». Se hace con la vista. → Pedir la función («tocá los que reciben la acción») o sacarla.
6. **Después de fallar un duelo,** ya me explicó por qué y enseguida pregunta «¿Qué te lo dijo?»: la respuesta está recién leída. → Preguntar primero, explicar después, como en los dos primeros del duelo.
7. **Dos rondas iguales seguidas con menos de 60 %:** 26 ejercicios con el mismo título. → La repetición, con 6 y solo de las reglas falladas.
8. **El cartel de la estrategia** tapó la pantalla dos veces en la misma semana con el mismo texto. → Una vez por semana.
9. **La regla con agujeros en el repaso:** «Del 1 al ___ cada número tiene su palabra; elf (11) y zwölf (___)…» es ruido; «___ Käse es masculino» regala. → Si la regla contiene la respuesta, no mostrarla.
10. **Glosa del artículo elegido:** «der: el (masculino, nominativo); la (femenino, en dativo o genitivo); que» en la semana 5 habla de tres cosas no vistas. → Solo los usos ya enseñados.

---

## 4. LO QUE ENGANCHA (y conviene tener más)

**Los expedientes.** Lo mejor de la app.
- **ex-09, *Der Kaffeeriecher*.** Intriga: sí. Sale solo con los papeles y no queda otro culpable. *Er riecht nach Kaffee* es una trampa perfecta. Reparo: se adivina temprano. Leí mal dos papeles, acusé a Lene igual y acerté: las lecturas malas no llevan a otro sospechoso. Para apretarlo, que el error del papel 2 («siente olor en la casa de ella») deje mal parada a Frau Blum: sacar «einen Ofen habe ich nicht» o pasarlo a otro papel.
- **ex-10, *Das Foto vom Hafen*.** El mejor. Las luces prendidas a las tres de la tarde son una idea de novela. *Den Mechaniker hat Frau Kolb … gefahren* leído al revés lleva a acusar a Frau Kolb, como debe ser. Único culpable posible: Kessler.
- **ex-11, *Der Brief ohne Namen*.** El más fuerte. *verlieren werden* fecha la carta; *noch einen Brief* da escalofrío. Leer mal *unterwegs* hace sospechosa a la refugiada. No sobra ninguna pista y las fechas cierran.
- **«Algo no cierra»** ayuda: dice cuántas notas están mal, no cuáles. Recién al acusar mal señala el papel.
- El alemán está muy cuidado; solo B11.

**También:**
- «La última vez dijiste… Hoy lo sabés», con el episodio y la idea de un pensador al final. Es lo que hace volver.
- Leer eligiendo: ejercicio de caso y verbo adentro de algo que da ganas de leer.
- La pregunta del caso que vuelve en el repaso.
- «¿Qué notás?» antes de la regla (semana 12).
- En los errores de «tocá la palabra que está mal»: «Esa está bien. Pista: el error es de género».

---

## 5. Las 5 mejoras que haría mañana

1. **Cortar el «Prima! Ich trinke der Tee»** (A1). Dos líneas de código, 293 ejercicios. Mientras esté, la app enseña al revés lo que él más pide: el caso.
2. **Que la corrección corta hable de lo que él puso** (A2 + A3): mostrar la oración que nombra su opción y el «Ojo con el género», y en los de armar, qué pieza estaba mal.
3. **Que el jueves lo reciba la historia, y que al terminar no le repita las preguntas.** El episodio o el caso primero, el repaso después; «Practicar con este texto» sin las tres ya contestadas.
4. **Pistas que ayuden** (A6 + A7 + A8): letras hasta donde se equivocó, el género cuando falló el artículo, y no devolverle la respuesta escrita.
5. **El trozo del texto puesto a mano en cada pregunta de comprensión** (A4), y las notas de tocar palabras arregladas para prefijos, *möchte*, *würde* y *wird* (A5).
