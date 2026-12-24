# Italiano (4.3): jugada como el dueño

**Cómo se jugó.** App congelada en :8872, 390×844. 8 días en la semana 5 (0, 2, 4, 7, 9, 11, 14, 16), 3 en la 22 y 3 en la 40. Los 5 expedientes, leídos primero sin ver las soluciones y después jugados en pantalla.
**Lo que NO hice:** no escuché audio (el oído se juzgó por el texto). Tres tandas de palabras y partes de algunas rondas las resolvió `__test.solve()` a ritmo de alumno. Las semanas 7, 14, 22, 23, 33, 40 y 45 están sembradas, no alcanzadas jugando. Los minutos son estimados.

## Diario

**Semana 5**
- **Día 0 (11 min).** Lección 1 de 2: 13 pantallas, corta, bien. Me ofrece «cambiar de aire» y abro *La stanza chiusa* (Giordano Bruno, Venecia 1592). Enganchado: aposté para quién es la carta. Después *Un libro contro la tortura*: la pregunta de antes me dio ganas de leer y le erré. Corté contento.
- **Día 2 (10 min).** Arriba dice «ayer no hubo, no pasa nada». Yo vengo tres veces por semana: ayer no tenía que haber nada. Lección 2 bien. Palabras: 24 pantallas para *parlare, mangiare, capire*… Primer bostezo. Puse *terminare* por «terminar» y me lo marcó mal diciendo «terminare significa «terminar»». Me salvó Bruno.
- **Día 4 (9 min).** Otra vez «ayer no hubo». Ronda de elegir: 3 minutos, justa. Me manda a otra tanda de palabras y la dejo por la mitad. Repasar leyendo (*La libraia*): lo mejor del repaso, sobre todo «¿por qué *legge* termina en -e?». Bruno, episodio 3.
- **Día 7 (9 min).** «Volviste después de 3 días… ¿Qué pasó? me aburrí». No falté: es mi ritmo. El duelo *parli o parla* me gusta. A los 3 minutos y medio me dice que es buen punto para cortar. Ronda de escribir: 38 %, tres veces por detalles. Bruno, 4.
- **Día 9 (11 min).** «2 minutos»: cumple, 1,8. Otra tanda de palabras. Maquiavelo, y al final el hilo del poder: ese quería. El botón grande, en cambio, ofrece *Due sorelle diverse*. Bruno 5 y el debate: escribí tres oraciones y me contestaron con un buen argumento. Lo mejor de la semana.
- **Día 11 (9 min).** Repito escribir (88 %), mezclar (variada, la mejor de las tres), última tanda de palabras. Bruno, 6.
- **Día 14 (8 min).** «Volviste después de 3 días», otra vez. El duelo trae las mismas 8 oraciones del día 7. Dominala: 20 preguntas, 10 del mismo molde («el verbo entre paréntesis en presente»). Se abre la semana 6. Tardé 14 días.
- **Día 16 (4 min).** Semana 6: 10 misiones, lección 1 de 5. Salgo en la pantalla 8 de 8 a leer a Bruno; vuelvo y la lección empieza de cero. Corto.

**Semana 22.** Día 1: lección de *glielo*, buenísimo el «¿A los chicos? Se lo explico yo». Matteotti, episodio 1: quiero los otros 19. Calcos: 6 de 10, me picó. Día 2: ronda 1, Matteotti 2 y *Leer eligiendo*: un minuto y pico, es exactamente lo que pido, y estaba séptimo en una lista. Día 3: duelo y «La misma frase, otro sentido»: muy bueno.

**Semana 40.** Día 1: lección del causativo; un chequeo se contesta solo (*___ è fatta operare*: Si / Vi / Ti). Ronda 1 difícil y linda. Día 2: la columna de la signora Gilda, 655 palabras, vale los 8 minutos. El hilo me habla de un zapatero vestido de capitán y me ofrece *All'anagrafe*. Día 3: Matteotti 3, corto ahí.

## Los expedientes
Los cinco intrigan, se resuelven solo con los papeles y tienen un único culpable. Me gustaron más el 2, el 3 y el 5. El italiano es muy bueno.

| | ¿Intriga? | ¿La lectura mala tienta? | Reparos |
|---|---|---|---|
| 1 El reloj | Sí | Mucho: *sale*, *Lei* | «Hace dos días» (abajo) |
| 2 La cama 39 | Mucho | Mucho: *paese*, *non mi serve*, *le* | Falta Nicola para acusar |
| 3 La mancha | Mucho; el final es el mejor | Sí: *dovevo*, *gliel'ho data* | Una opción confusa |
| 4 Los geranios | Sí, y emociona | Sí: *a meno che non*, *avrebbe avvisato* | Ninguno |
| 5 La carta | Mucho | Mucho: *uscendo*, *il cui cognato* | Ninguno |

**«Algo no cierra»:** ayuda, pero antes de acusar dice cuántas anotaciones están mal, y cuando no aparece confirma que todo está bien. Con papeles de 2 o 3 opciones se puede ir probando hasta que desaparece. Mejor sin el número: «Algo no cierra. Podés releer o arriesgarte». El aviso de después de acusar mal, que señala el papel, está perfecto.

## ERRORES (verificados)

1. **`calcos_data.js`, ca-38.** «*«Se lo» no existe*: …». Falso, y contradice la lección de esa misma semana («En italiano *se lo* es reflexivo: *se lo mette*»). → `why`: «Para «a él» o «a ella» no va *se lo*: *gli* o *le* + *lo* dan *glielo*, en una palabra. *Se lo* es de uno mismo: *se lo mette*.»
2. **`calcos_data.js`, ca-19.** Da por mala *La festa ha durato tre ore*. Treccani admite los dos auxiliares («aus. *essere* e *avere*»; «L'agonia ha durato a lungo»). → cambiar esa opción por *La festa ha durata tre ore.* y el `why` por «*Durare* va casi siempre con *essere*, y entonces el participio concuerda: *durata*.»
3. **`js/hilo.js` + `antes_data.js`: asteriscos a la vista.** `antes()` y `respuesta()` usan `esc()` y no `mk()`. Se lee «¿Por qué es peligroso traducir \*esito\* como «éxito»?». Italiano: l-50 (pregunta y respuesta), w-48, w-50, i-12, cv-51. En portugués hay 9 campos así; alemán y griego, ninguno. → pasar `q.q` y `q.r` por `H.mk` (hay que sumarlo al `init` de Hilo).
4. **`js/letture.js`, `evidence()`: la cita «📄 En el texto» muchas veces no prueba nada.** w-05: «Carla va al lavoro in bicicletta» → falso, y cita «Carla abita a Firenze e lavora in una libreria del centro» (la prueba es «prende l'autobus alle otto»). De las 70 falsas con cita, unas 13 citan otra cosa: w-05, w-09, w-10, w-19, w-23, w-25, w-29, w-43, i-02, l-30 vf1, l-37 vf1, l-43 vf3, l-51 vf3. También en comprensión: w-10:2, w-12:1, l-33:1. → en las falsas, no citar salvo que la oración esté puesta a mano; empezar por esas 13.
5. **Palabras (v:finire).** *terminare* por «terminar» se marca mal con «terminare significa «terminar»». En Dominala, d06-057 acepta *Termino*. → aceptar el sinónimo («Lo tuyo vale. La de esta semana es *finire*») o dar la inicial de entrada.
6. **`data/course.json`, palabra *mangiare*.** «La *i* solo marca el sonido «ch»». Es una *g*, no una *c*. → «La *i* solo ablanda la *g* (*mangia*, como la «y» de «ya» bien marcada)».
7. **`data/course.json`, semana 40.** «una construcción sin equivalente directo» y «donde el castellano arma una subordinada entera», al lado de «Mi fai ridere = Me hacés reír». El castellano tiene *hacer* + infinitivo. → «*Fare* + infinitivo es nuestro «hacer reír», pero se usa mucho más y también para «mandar a hacer».»
8. **`expediente_data.js`, ex-01, intro.** «Lunes 22 de marzo de 1920. Hace dos días que rige la hora legal». Empezó el domingo 21 (base de husos horarios). → «Desde ayer rige la hora legal».
9. **`expediente_data.js`, ex-02.** Leer mal el papel 5 deja anotado «Nicola no quiere casarse: le conviene desaparecer», pero Nicola no está entre los acusables. → cambiar «Andrea en persona, como dice la lista» por «Nicola, el novio».
10. **`expediente_data.js`, ex-03, papel 1.** «No, no cuenta igual» se entiende al revés. → «No: ni aunque se entienda».
11. **`oido_data.js`, oi-13.** *Non ha trovato la pena giusta* no suena a nada. → a: *È una pena.* («Es una pena.»), b: *È una penna.* («Es una lapicera.»); revisar la semana.
12. **`oido_data.js`, oi-03.** El porqué omite lo que más se oye en el italiano estándar: la *s* de *rosa* es sonora. → «En *rosa* la *s* zumba; en *rossa* es larga y sin zumbido.»
13. **Ronda 2, *dormire*.** *dormisce*, el error más esperable de la semana, recibe «dormisce no es una palabra italiana». → «*Dormire* no lleva *-isc-*: *dorme*» (la nota ya existe y sale recién en la segunda vuelta).
14. **Fichas, d06-061.** La ficha dice «paolo» en minúscula, junto a «Marisa». → no bajar la mayúscula de los nombres propios.
15. **`js/app.js` 925.** «1 palabras tuyas que se estaban enfriando». → singular. En esa pantalla, el primer «así» de la ayuda sale sin el amarillo que explica (`.muted .w.mcg` queda sin fondo).
16. **`js/app.js` 1382.** «El repaso de hoy: 1 ficha. Unos 2 minutos». → «Un minuto».
17. **Semana 22, ronda 1 (s:r07-02h:b).** Aparece la opción «Sé le», con tilde. No encontré de dónde sale. → «Se le».

**Dudas, no errores.** ex-01: *chi rompe le regole* se entiende, pero un ingeniero de 1920 escribiría *chi non rispetta le regole*. ex-03, papel 7: *non ci vede* no lo encontré explicado antes de la semana 23; se deduce por los anteojos. d06-005 y otras: *tassì* es anticuado, hoy *taxi*. Elegir de d05-028: la consigna dice «antes o después» y las cuatro opciones ponen el adjetivo detrás.

**Lo demás nuevo**
- **Calcos:** leí los 60. Fuera de ca-19 y ca-38, los malos están mal y los buenos son naturales. En una ronda salieron 6 «Se dice así» de 10, con cinco seguidos al final: poner tope de tres.
- **Oído:** 18 de los 20 pares, bien.
- **Antes de leer:** leí las 123 y cotejé con el texto unas 38. Todas las respuestas son ciertas. Las mejores: Maquiavelo, Galileo, el primer voto, el lago. Las de las semanas 1 a 20 (*En la comida*, *Llega tarde*) dan pocas ganas porque el texto es chico.
- **Hilos:** simulé los de todas las lecturas. Muy buenos poder, juicios, trámites y ciudad. Flojos: *Primo Levi* → la batalla de Maratón; la basura y el lago en «El día después de la catástrofe».
- **Pantallas:** nada cortado, encimado ni sin salida en lo que recorrí.

## LO QUE ABURRE O FRENA

1. **El expediente no se ve.** Semana 7, Percorso: ni la tarjeta ni el camino lo nombran. Está dentro del nudo «La storia», que dice «Otto frasi». La tarjeta existe, pero `onPath.expediente` la apaga (`app.js` 1161). En la semana 22 y la 40 pasa lo mismo. → mostrar siempre `Expediente.card()` arriba mientras haya un caso sin cerrar.
2. **Lo trata de faltador.** Con 3 días por semana, cada entrada dice «ayer no hubo, no pasa nada» o «Volviste después de 3 días… ¿Qué pasó? me aburrí». Y ese modo (`gentle`, 1147) esconde el aviso de repaso y «Tus otros idiomas»: su día normal es el recortado. → tarjeta de regreso desde los 7 días; sacar el modo `gentle`.
3. **Palabras transparentes, tres vueltas cada una.** 24 + 20 + 15 pantallas para 18 palabras, con *vedere, pagare, cena, parlare*. Algunas se regalan: *partire* contra «barra (del bar)». → a las casi iguales, una sola pregunta; distractores de la misma clase.
4. **El cierre ofrece lo que menos le gusta.** Después de Maquiavelo, el botón grande es *Due sorelle diverse*; salió 6 veces en 8 días. → usar la misma selección de «Para leer hoy», o que el hilo sea el botón grande.
5. **«Buen punto para cortar» a los 3 minutos y medio**: cuenta 13 pantallas (`LES_CUT`) y un duelo ya son 13. → contar minutos, desde 9.
6. **El segundo duelo repite las mismas 8 oraciones** y hay 20 (`duelli.js`, `session`: lo vencido va primero). → como mucho 2 ya vistas por lado, y las falladas.
7. **La pista del duelo se pregunta después de decirla** («Con «ciao» y el nombre, tu» → «¿Qué te lo dijo?»). → mostrar la explicación después de la pista.
8. **La lección no se retoma.** Salir en 8 de 8 vuelve a 1 de 8. → guardar la pantalla.
9. **La pregunta del hilo promete un texto que no ofrece** (el zapatero capitán es del alemán). → una pregunta por idioma, o esa solo si se ofrece ese texto.
10. **El debate no corrige nada**: pasaron «un altra cosa» y «un scientifico». → una o dos correcciones, con el corrector que ya usa Scrivi.
11. **Leggi muestra «leés a ~84 palabras por minuto»** y «Tu velocidad de lectura». Él pidió que no se la midan. → sacarlo.
12. **La lista de casos cerrados dice «Un caso» cinco veces.** → mostrar título y pregunta aunque esté cerrado.
13. **«★ Misión completada · 1 / 7» después de una lectura opcional**, sin que el número suba. → «Lectura hecha · no suma a la semana».

## LO QUE ENGANCHA (y conviene tener más)
- Las dos historias por entregas, con la apuesta «para mañana» y la idea de atrás. Es lo que lo hace volver.
- Los expedientes. Pero a este ritmo (14 días por semana del curso) el primero llega a los tres meses y el quinto a casi dos años.
- Leer eligiendo; «La misma frase, otro sentido»; repasar leyendo con porqués.
- El debate, los calcos, la columna de la signora Gilda.

## LAS 5 MEJORAS, por impacto en que abra la app el jueves
1. **Arriba de todo, lo que quedó en suspenso:** «Dijiste que lo entregan. ¿Qué contestó Venecia?» o el caso abierto, con un botón. La lección, después.
2. **Que 3 días por semana sea lo normal:** fuera «ayer no hubo», «¿Qué pasó?» y el modo recortado.
3. **Un expediente cada 3 o 4 semanas, desde la 3, y siempre a la vista.** Que las pistas mal leídas vuelvan en el repaso como una oración para elegir.
4. **Leer eligiendo como lectura obligatoria de la semana**, en lugar de lectura + 7 preguntas; y la mitad de pantallas en las palabras transparentes.
5. **El cierre sigue su gusto:** el hilo o la próxima lectura de historia, política o filosofía como botón grande, y el aviso de cortar por minutos.
