# Griego — jugar la 4.3 como el dueño (ronda 2)

Sobre http://localhost:8873 (390×844): semana 5, días 0, 2, 4, 7, 9 y 11; dos entradas en la 18 y dos en la 38.
La 18 y la 38 las arranqué con el estado armado. Los minutos son estimados, no cronometrados. No escuché el audio.
Ningún error de JavaScript en toda la jugada. Guiones y capturas en `jugar2/el/`.
«Verificado» = lo vi en pantalla o lo corrí con el código de la app. Los arreglos marcados «probado» los corrí en memoria en el navegador, sin tocar el repo.

## 1. Diario

**Día 0 (~9 min: 7 interesantes, 2 de ejercitar).** Lo primero de la portada es «¿Cuál de los cuatro es el inglés?». Lo abrí sin pensarlo. Cuatro papelitos que ya leo. Caí en el *;* y en *Ναι*. Lección 1: clara. Antes me frenó el cartel de estrategia, que habla de *είμαι* cuando la lección es del acusativo. Cerré con *Το συμπόσιο*. El mejor primer día posible.

**Día 2 (~9: 3 y 6).** Repaso de una ficha: 20 segundos, y la pantalla me dice «**Mañana:** Lección 2/6», sin botón para hacerla ahora. Casi cierro. Volví al inicio y la hice. La ronda de elegir: diez, termina, exige. Al final, «Para revisar» me mostró la respuesta escrita arriba de las opciones. Eso le saca toda la gracia.

**Día 4 (~7: 3 y 4).** 12 fichas de repaso: 7 eran las mismas oraciones de la ronda del día 2, tres de ellas ya bien contestadas. Bostezo. Una tenía la respuesta impresa arriba (*Έναν*). Después *Στο καφενείο*: linda. En «¿verdadero o falso?» puse mal «Nikos toma un té» y no me dijo por qué.

**Día 7 (~8: 6 y 2).** Fui al episodio: Lambrakis, 1963, algo debajo del saco, y «¿por qué un diputado tiene fueros?». **Acá quise seguir y no se puede hasta mañana.** Está bien: por eso volví. Lección 3 (*Τον Γιώργο ξέρει η Άννα*): caí, y el porqué me lo explicó.

**Día 9 (~8: 3 y 5).** La portada: «Ayer dijiste: un cartel de tela. Hoy lo sabés». Me trajo de vuelta (aunque fue anteayer). Palabras: 18 pantallas para 6. Escribí *ζάχαρη* sin artículo y solo me dijo «Era así: η ζάχαρη».

**Día 11 (~6: 1 y 5).** Duelo ο/τον con «¿qué te lo dijo?»: corto y bueno, y ahora explica lo del 80 %. Quise abrir Dominala: «se abre cuando termines la lección». Claro.

**Semana 18.** Día 1: el caso de la quinina, de un tirón: lo mejor del griego. Lección de los verbos en *-ώ*, buena. Día 2: la app me manda a la ronda 1 («Primero esto») con 1 de 8 lecciones hechas, y 5 de 10 preguntas son del aoristo, que es la lección 2.

**Semana 38.** Día 1: lección de *να* + deseo, clara; el caso de la antorcha. Día 2: *La caída de Constantinopla*. Es exactamente lo que quiero leer. En las preguntas ya sabía el truco: verdadero, falso, no lo dice, siempre en ese orden.

**¿Avanza?** Ahora sí: con Dominala aprobada se abre la semana (comprobado, 5 → 6). **¿Qué lo hace volver?** El caso y «lo que dijiste». **¿Dónde corta?** En el «Mañana:» después del repaso y en las palabras.

## 2. Lo de la ronda 1

| hallazgo | estado | nota |
|---|---|---|
| Cadenas fuera de pantalla | arreglado | las 14, a 360 px |
| ✕ tapada por el sonido | arreglado | probado en ronda y reintentos |
| La regla con la respuesta adentro (`own:lez`) | **a medias** | ahora pasa por `retryNote`, que en griego no tapa nada: ver error 1 |
| Asteriscos a la vista | arreglado | |
| Paso «Hecho» con un caso a medias; el caso no sale en la portada | arreglado | «Caso abierto · 2 de 5 papeles», arriba de todo |
| Ofrece el caso más viejo | arreglado | |
| «Volviste después de 3 días» / «ayer no hubo» | arreglado | no salió más |
| Palabra sin artículo mal y sin explicar | **a medias** | la consigna ya dice «Con el artículo»; la corrección sigue sin decir qué faltó |
| Resultado del duelo sin explicar el 80 % | arreglado | |
| *τη μπίρα* sin explicación | arreglado | |
| Punto doble en la libreta | arreglado | |
| cd-04, cd-05, cd-11, w-05b, w-33, oi-07, aspecto, pasiva | arreglados | releídos uno por uno |
| Casos viejos (piedra, caballito, papel del tío, bolitas) | arreglados | |
| el05-044 y el06-053 ya no aceptan *Ένα* | arreglado, **y abrió una contradicción** | el05-051 acepta la misma frase: ver contradicción 1 |
| Dominala no abría la semana | arreglado | |
| Repaso que crece | arreglado | nunca más de 12, y desaparece después de jugar |
| La misma oración muchas veces | **no** | 7 de 12 repetidas a los dos días |
| Palabras «nuevas» que la lección ya usó | **no** | |
| Alfabeto en «mezclar» | arreglado | 0 de 80 |
| La pregunta de antes repetida en la comprensión | arreglado, **con un resto** | ahora es el enunciado de «antes» el que regala otra: ver error 5 |
| La ronda pide lecciones no hechas | **no** | semanas 18 y 40 |
| Cartel de estrategia antes de la lección | **no** | cambió el texto |
| «suma xp» | arreglado | |
| Porqué de «Entender» igual para todos los ítems | **a medias** | empieza por la regla, pero es el mismo párrafo: «Είδε τον Νίκο» se explica con el pronombre |
| Hilos con casos y episodios | **no** | después de Constantinopla ofrece «Pascua en el pueblo» |
| Audio | **a medias** | faltan oi-07 a y b, y 17 de los 42 papeles (lista abajo) |

## 3. Los expedientes

**ex-01 La casa chica (sem. 4).** Intriga con cuatro papeles de 20 palabras. Se resuelve con el 2, el 3 y el 4 juntos; ninguno solo alcanza. Un culpable. La trampa (*Είναι από την Αγγλία;*) es la que tienta. *Ναι* que suena a «no»: brillante. Griego correcto. Detalle: «¿Quién fue? ¿Qué pasó? Decidite» no pega con «¿cuál es el inglés?».

**ex-04 La quinina (sem. 18).** El mejor de los tres. El doctor se denuncia a sí mismo; cierra con el sobretodo en agosto + *τον πονάει* + *στη γυναίκα μου* + la llave en el bolsillo. Thomas vive solo, el alcalde no tenía la llave. Un cabo suelto: el papel 2 dice que una caja la llevó *η δασκάλα* (maestra) y la intro habla de «un maestro». La nota del papel 4 («está enfermo desde el domingo») dice más que la pregunta («¿a quién le duele la cabeza?»).

**ex-07 La llama de julio (sem. 38).** Muy bueno: Pascua en julio. Hacen falta el 3, el 4, el 5 y el 6. Un solo final posible. *Χριστός ανέστη* se enseña esa misma semana. Griego impecable.

**Los otros cinco:** las notas nuevas anotan solo lo preguntado, y el culpable cae repartido (posiciones 2, 3, 1, 4, 2, 4, 3, 1). «Algo no cierra» ayuda sin contar. El único que casi se resuelve con un papel es **ex-03**: el papel 3 (una nota que no suena, la llave que siempre «se olvida») señala el piano solo. No lo tocaría.
Fechas comprobadas: el 14/3/1969 fue viernes; el 15/2/1923 fue seguido por el 1/3.

## 4. Chequeos de lección

Leí 72 al azar (de 1071; 809 tienen `why`), con lo que la app muestra al fallar. **69 bien**: cortos, ciertos, del error. Los otros:

| id | qué pasa | arreglo |
|---|---|---|
| w11b4, «queremos quedarnos» | «El aoristo de *μένω* es *μείνω*»: el aoristo es *έμεινα* | «El **tema** de *μένω* después de *να* es *μείνω*, y…» |
| w12b0, «voy a comprar» | «*θα* y el verbo en aoristo»: mismo problema | «*θα* y el mismo **tema** que después de *να*; ni *πάω* ni *να*.» |
| w34b0, plural de *το έθνος* | muestra la regla de *τα κράτα*, que no es ninguna de las opciones | `why`: «Neutro en *-ος*: el plural va con *τα* y termina en *-η*, *τα έθνη*.» |

**Pero cuando el chequeo vuelve en el repaso, ese porqué se pierde** (error 3).

## 5. Comprensión y elegir

**Comprensión (14 lecturas, 42 preguntas y 42 verdadero/falso, con el texto entero):** ninguna con otra opción también buena. Se contestan sin leer 3 (Sócrates es de Atenas; el Partenón es de Atenea; lo de Elgin está en Londres). Ninguna repite la respuesta de «antes».
**Elegir (48 del curso):** las 48 tienen una sola buena y la nota es cierta.

## 6. Errores verificados, con su arreglo

**1. «Para revisar» muestra la respuesta (solo en griego).** `docs/js/devolucion.js`, `foldRe` / `FOLD`.
`retryNote` tiene que tapar la respuesta con ___, pero saca el acento (*μία* → *μια*) y busca con una tabla que solo tiene letras latinas: nunca la encuentra.
Medido sobre el curso: **1062 de 2649 notas la muestran** (italiano 1, portugués 0, alemán 4). Ej.: el05-003, «📐 η σαλάτα es femenino: μία…» arriba de «μία / έναν / ένα».
Arreglo (probado: 1062 → 0): agregar a `FOLD`: `"α":"αά","ε":"εέ","η":"ηή","ι":"ιίϊΐ","ο":"οό","υ":"υύϋΰ","ω":"ωώ","σ":"σς"`.
En el mismo archivo, `words()` borra todo lo que no sea `a-z`: en griego devuelve vacío, y «se parece / no se parece» no funciona. Arreglo: `/[^\p{L}0-9'\s-]/gu`. (Con eso, 382 notas que delatan por descarte también dejan de salir.)

**2. El error de caso pasa por error de tipeo.** `docs/lang/el/rules.js`, `grade.typoIsGrammar`.
«τον άντρας» → «¡Casi! un detalle: άντρα se escribe así». Es el error central del curso y no se explica. Causa: `norm` cambia ς por σ antes, y `ENDING` espera ς.
Medido: poniendo o sacando la -ς final, **549 respuestas malas dan «casi»**. Arreglo (probado: quedan 20):
al empezar la función, `given = given.replace(/σ$/, "ς"); want = want.replace(/σ$/, "ς");`. Las 20 que quedan son terminaciones con acento (-ός, -ή) y -ία: sumarlas a `ENDING`.

**3. El porqué nuevo no llega al repaso.** `docs/js/reglas.js:402`, `fromLesson`: usa `b.r` e ignora `q.why`.
Ej.: «¿Qué cambia en el neutro?» = nada → «En femenino solo cambia el artículo». Arreglo: `var rule = strip(q.why || b.r || b.warn || b.tip || "");`. Vale para los cuatro idiomas. Hacer antes el 1, porque el `why` nombra la respuesta.

**4. Verdadero, falso, no lo dice: siempre en ese orden.** En 88 de las 100 lecturas (11 en λ-σ-δ, 1 en σ-δ-λ). La app no las mezcla: 12 de 12 probadas salen como están en los datos.
Pasa también en italiano (46 de 52) y portugués (45 de 52); alemán no lo pude leer con mi guion. Arreglo: en `docs/js/letture.js:218`, mezclar los tres con una semilla del id de la lectura.

**5. El enunciado de «antes» regala una pregunta de después.** `letture_settimana.js` (o el «antes»):
- w-24b, pregunta 1 («¿Qué decidió el municipio?») · w-07, 2 («¿a qué hora camina?») · w-06b, 1 («¿qué busca Lucía?») · w-09b, 1 («¿cuándo va a la feria?») · w-11b, 1 («¿por qué duda?») · w-20b, 1 («¿con quién?») · w-21b, 1 (la demora).
- verdadero/falso: w-06, 1 (Sócrates va todos los días) · w-16, 1 (borró las deudas).
Y la misma cosa preguntada dos veces, en la comprensión y en el verdadero/falso: w-06, w-08, w-14b, w-16, w-16b, w-22b, w-23b. Arreglo: cambiar la pregunta de la comprensión o la frase, no la de «antes».

**6. «Σωστό, λάθος ή δεν αναφέρεται;» sin traducir desde las primeras lecturas.** *σωστός* y *λάθος* se enseñan en la semana 24; *αναφέρεται*, en la 50. Rompe la norma. Arreglo: `letture_data.js:39`, agregar «(¿cierto, falso o no lo dice?)» hasta la 24.

**7. «λάθος» fallado no dice por qué.** w-05b («Ο Νίκος πίνει ένα τσάι»): ni cita ni nota. En «σωστό» sí cita el texto. Arreglo: un `frag` por cada falso (uno por lectura) y mostrarlo igual.

**8. «Mañana: Lección 2/6» después de un repaso de una ficha.** `app.js:5828`, `sobNextLine`. Si hoy no se hizo lección, tiene que ser el botón «Seguir: Lección 2/6».

**9. «Ayer dijiste…» cuando fue hace dos días o más.** `puntate.js:79`. → «La última vez dijiste».

**10. Palabra sin artículo.** «ψωμί», «ο ψωμί», «το ζάχαρη» → solo «Era así». Y el ejemplo no trae el artículo («Τρώμε ψωμί»). → «La palabra está bien; falta *το*: es neutra» / «el artículo es *η*».

**11. Opciones inventadas que siguen en el curso** (`tools/el/semanas/`), con una forma real para poner:
el05-021 τρώεις → τρώμε · el10-003 σηκώνομαστε → σηκώνεστε · el10-005 έρχει → έρχονται · el11-037 Πρέπεις, Πρέπω → Μπορείς, Θέλεις · el12-041 θα φεύξουμε → θα φύγετε · el13-005 έπαιξαμε → παίζουμε · el13-019 έφαγαμε → τρώμε · el15-022 τσέπεις → τσεπών · el16-006 έστελσα → στέλνω · el18-002 μποράς → μπορείτε · el19-003 κοιμήθηκαμε → κοιμηθήκατε · el19-004 χρειάθηκα → χρειαστώ · el19-021 βρέθηκαμε → βρεθήκατε · el21-021 έπεψα → πέσω · el27-003 πήγει → πάω · el27-004 είδει → είδα · el32-002 ήθελαμε → ήθελα · el34-004 πρόβληματος, προβλήματου → προβλήματα, προβλημάτων · el36-018 πωλητή queda (es el acusativo de *ο πωλητής*).
Ojo: el11-037 («___ να πάρεις εισιτήριο») con *Μπορείς* o *Θέλεις* tendría más de una buena: ponerle «(es obligación)». el23-007 y el36-012 miden ortografía: decidir si la norma los deja.
Usar solo formas ya vistas a esa altura.

**12. Audio que falta:** oi-07 a y b; ex-01/1-4, ex-02/2, ex-04/1-5, ex-06/6, ex-07/1-6. Es lo de la copia congelada; hay grabaciones nuevas entrando en el repo, volver a contar antes de publicar.

**13. ex-04, papel 2:** «Το πρώτο το πήρε η δασκάλα» choca con «un maestro» de la intro. → *ο παπάς* (glosa: cura).

## 7. Contradicciones entre las partes

1. **¿«Ένα χυμό» está bien?**
   - Lección 5: «en masculino cambia, *ένας → έναν*». el05-044 («___ χυμό και μία σαλάτα, παρακαλώ») con *Ένα*: **mal**.
   - el05-051, que pide «**empezá con Έναν**», con «Ένα χυμό και μία σαλάτα, παρακαλώ»: «Ωραία! **Lo tuyo vale**». También el05-018, el05-020 (dictado cuya nota dice «*έναν* con *ν* final»), el07-055 y el08-054.
   - Igual con *τον*: el05-010 con *το* (δρόμο) mal; el05-047 «Το λογαριασμό» bien. Son 35 ejercicios.
   - Arreglo: `tools/el/base.py`, sacar «τον», «έναν» y «στον» de `_CON_NU` (el masculino conserva la ν para no confundirse con el neutro). Si se quiere tolerar, desde la semana 9 y con la nota «se oye; escrito, *έναν*».
2. **¿El pronombre se puede omitir?**
   - Lección 37: «cuando un objeto definido va antes del verbo como tema, se repite con su pronombre débil, y **ese pronombre no se puede omitir**».
   - Lección 5: «Τον Γιώργο ξέρει η Άννα. — A Yorgos **lo** conoce Anna». «Entender» usa «Τον Νίκο βλέπει ο Γιώργος», y el05-016 festeja «Τη Μαρία ξέρω».
   - Las dos existen, pero no dicen lo mismo. Arreglo: en la 5 traducir «**Es a Yorgos al que** conoce Anna»; en la 37 agregar «Sin pronombre (*Τον Γιώργο ξέρει η Άννα*, semana 5) el objeto contrasta: es a él, no a otro»; sacar «Τη Μαρία ξέρω» de el05-016.
3. **el37-012 acepta «Τον Νίκο *το* γνωρίζω από παιδί»**, justo lo que la lección 37 enseña a no hacer. Arreglo: en `base.py`, `_VERBO`, sumar `γνωρίζ|γνώρ`.
4. **`-ουνε`**: la lección 48 enseña *γράφουνε* como correcto y 27 ejercicios lo marcan mal. Menor.

Crucé además 4.347 frases «malas» (ejercicios, duelos, chequeos) contra 10.127 «buenas»: de las 99 coincidencias, ninguna es una contradicción (cambia la situación que se pregunta). La ν de *την*, *δεν*, *μην*, *μία/μια*, *χθες/χτες*, *εφτά*, *οχτώ* y *αδερφ-* se trata igual en todos lados.
**Pedir antes de explicar:** la semana completa cumple; la ronda no (semana 18, ronda 1 con una lección hecha: 5 de 10 son de la lección 2).
**Rondas sin número:** ninguna. Lo que no muestra «1 de N» (dictoglosa, radio, libro) no es una ronda.

## 8. Las 5 mejoras siguientes, por impacto

1. **Que el segundo intento sea un intento.** Errores 1, 2 y 3: tres archivos, pocas líneas, los números de arriba sirven de control. Hoy el griego regala la respuesta en 4 de cada 10 reintentos y trata el caso como un tipeo.
   Control sugerido: un test que corra `retryNote` sobre todo el curso y falle si la respuesta aparece, y otro que falle si agregar o sacar una -ς da «casi».
2. **Sacar el «Mañana» cuando todavía es hoy.** Tras un repaso, un caso o una lectura, el botón principal es lo siguiente de la semana o el episodio pendiente. «Mañana» solo si ya hizo lección o pasó el corte.
3. **La ronda y el repaso, sobre lo que hizo.** Ronda 1 solo con lecciones hechas; en el repaso, lo que salió bien vuelve en **otra** oración. Es lo que más aburre.
4. **Lecturas que haya que leer.** Mezclar verdadero/falso, traducir la consigna, cita en cada falso y cambiar las 16 preguntas regaladas o repetidas (errores 4 a 7).
5. **Una sola regla de la ν y del objeto adelante** (contradicciones 1 a 3), y después seguir el hilo: al cerrar un caso o una lectura de historia, ofrecer otra de historia (Constantinopla → la antorcha; Lambrakis → «Reloj»).
