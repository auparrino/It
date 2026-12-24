# Griego — jugar la 4.3 como el dueño (ronda 1)

Jugado a mano sobre http://localhost:8872 (390×844): semana 5 los días 0, 2, 4, 7, 9, 11, 14 y 16, y tres entradas en la 22 y tres en la 40.
Los minutos son simulados (tiempo de lectura + respuesta). No escuché el audio: del oído juzgo los textos.
Semanas 22 y 40: arranqué con el estado armado (semanas anteriores marcadas como leídas), sin historia de repasos.
Capturas y guiones: `jugar/el/shots/` y `jugar/el/*.js`.

## Diario

**Día 0 (lun, ~9 min).** Botón grande: lección 1/6, «ο καφές → τον καφέ». Ocho pantallas, clara, me hace arriesgar antes de la regla. Bien.
Antes me frenó un cartel de «estrategia de la semana». Después fui solo a *Το συμπόσιο*: «¿qué hacía solamente un bárbaro?». Me dio ganas.
Lo malo, después de leer: «¿cómo toma el vino un griego?», «el griego toma el vino sin agua: ¿verdadero?» y al final otra vez la caja del bárbaro. Tres veces lo mismo.

**Día 2 (mié, ~13).** Lecciones 2 y 3. «Τον Γιώργο ξέρει η Άννα» me hizo caer: ésa es la que sirve. Aviso de «llevás 18 pantallas»: justo.
Palabras: 6 de 18 en 18 pantallas. Bostezo. *μπίρα* me la presentan como nueva después de dos lecciones con *μπίρα*. Escribí bien una palabra, sin artículo, y me la dio mal sin decir por qué.

**Día 4 (vie, ~6 y corté bien).** «2 minutos», con «ayer no hubo, no pasa nada». Ayer no me tocaba. La primera pregunta tenía la respuesta impresa arriba, y asteriscos sueltos.
Ronda de elegir: buena, diez y termina. «Cambiar de aire» me llevó a *Το σακάκι*: Lambrakis, 1963, la marcha prohibida, algo escondido bajo el saco. **Acá me enganché.** Quise seguir.

**Día 7 (lun, ~9).** Entré por el saco y me recibió «Volviste después de 3 días… ¿Qué pasó? me aburrí / me olvidé». Fue un fin de semana.
Toqué «me aburrí»: el código solo contesta «Anotado. Gracias.» y la portada sigue igual. Hice los «5 minutos para retomar» (lo mismo de siempre) y al salir: «Primero, el repaso de hoy: 9 fichas». Episodio 2 muy bueno. Lección 4.

**Día 9 (mié, ~9,5).** Duelo ο/τον: bueno, corto. Saqué 75 %, dice «✓ Duelo», pero la misión no queda y ahí no lo explica. Al volver, 18 fichas. Las hice.
«Τον Γιώργο ξέρει η Άννα» por cuarta vez: ya la sé de memoria, no por la regla.

**Día 11 (vie, ~4).** Episodio 3 primero, lección de números después. La mejor proporción de todas.

**Día 14 (lun, ~9).** Otra vez «Volviste después de 3 días». Lección 6, ronda de escribir, «¿Quién a quién?» (me gusta, pero la explicación es el mismo párrafo cada vez).

**Día 16 (mié, ~8).** Ronda de mezclar: tres de diez son del alfabeto («¿cuál es la minúscula de Λ?»), y yo ya leo sobre la posguerra griega.
Dominala: 95 %, «¡Semana dominada!»… y la semana 6 sigue cerrada: faltan 12 palabras, el duelo y la segunda lectura. **Acá es donde dejo de entrar.** Ocho veces, unos 68 minutos, y no avancé una semana.

**Semana 22 (3 entradas).** La portada no dice en ningún lado que hay casos. Encontré *El papel del tío* adentro de «Η ιστορία: Το σακάκι», dos toques más adentro. Es lo mejor de la app: leí mal dos papeles, acusé mal, releí.
Dejé otro caso por la mitad y al volver la portada decía «Hecho». Lección de θα γράφω / θα γράψω: excelente. *El juramento de los efebos*: al final ofrece seguir con la democracia; ése sí lo toco.

**Semana 40 (3 entradas).** La cadena de *ο οποίος* se sale de la pantalla: no veía la respuesta. La lección de la katharévousa es de lo más interesante del curso.
El caso que me ofrece es el de la semana 7, de nivel A1.

## Errores

### De la app (código)
1. **`css/v4.css:224`, `.el-h`.** En 10 de las 14 cadenas (cd-04, 05, 07, 08, 09, 10, 11, 12, 13, 14) las opciones se salen de los 390 px (hasta 767) y quedan de 1 a 3 formas fuera de la pantalla, a veces la buena.
   Arreglo probado en cd-08: `.el-h { flex-wrap: wrap; max-width: 100%; }` → ancho 390.
2. **La ✕ de salir queda tapada por el botón de sonido.** Pasa cuando la cabecera dice «Para revisar 1 de 2 · ¡Casi! Σχεδόν!» o «La pista · ¡La última!…»: la ✕ va de 314 a 358 px y el botón arranca en 334. Con `elementFromPoint` en el centro de la ✕, lo que se toca es `#mode`: el que quiere salir prende el modo silencioso.
   Arreglo: no poner el cartel de ánimo en los reintentos ni en «La pista», y reservar 56 px a la derecha.
3. **`app.js:3760` y `reglas.js:405`, chequeos de lección que vuelven (`own:lez:…`).** La regla se muestra antes de contestar con la respuesta adentro: «Θέλω ___ μπίρα» con «η μπίρα → την μπίρα» arriba; «Εσύ τι ___; (comer)» con «sino τρως».
   En el reintento sale **dos veces**: primero destapada y abajo tapada. Arreglo: usar `DV.retryNote(it)` en lugar de `it.ruleShown`, y no repetirla si `it.retry`.
4. **`app.js:3757`**: `esc(…prompt…)` deja los asteriscos a la vista: «Completá: \*Θέλω ___ μπίρα.\*», «\*Τον Γιώργο ξέρει η Άννα.\* ¿Quién conoce a quién?». Arreglo: `mk(…)`. Lo mismo en la lista «Para mirar otra vez».
5. **`camino.js`, `pasos()`**: un paso todo opcional queda «Hecho» con una sola pieza hecha. Cerré un caso, dejé otro en el papel 3 de 5, y la portada dijo «Η ιστορία · Hecho · 2 más, si querés». El caso abierto no se ve.
   Arreglo: no es `done` si hay una pieza empezada, y ésa va como `next`.
6. **`app.js:1161`**: `Expediente.card()` no sale si el caso está en el camino, y en el camino el paso muestra otra cosa («Το σακάκι»). Comprobado en las semanas 7, 14 y 22, y con ex-03 a medias: la portada no nombra ningún caso. Lo mismo tapa la frase de la historia «Ayer dijiste… Hoy lo sabés» (`puntate.js:79`).
7. **`expediente.js`, `now()`**: el comentario dice «the last to open and not solved» y devuelve `l[0]`, el más viejo. En la semana 40 ofrece ex-01 (semana 7). Arreglo: `l[l.length - 1]`.
8. **`app.js`, `oggiHabitCards()`**: `away >= 3` dispara «Volviste después de 3 días… ¿Qué pasó?». Quien juega lunes, miércoles y viernes lo ve todos los lunes; los otros días ve «ayer no hubo». Arreglo: desde 7 días, y sacar «ayer no hubo».
9. **Palabras**: «ψωμί» por «το ψωμί» se marca mal con solo «Era así: το ψωμί». Falta decir «la palabra está bien; te faltó el artículo» (y «es neutro» si puso *η γάλα*). La consigna tampoco pide el artículo.
10. **Resultado del duelo**: dice «✓ Duelo · Tu mejor: 75 %» y no dice que con 80 % (o a la segunda) queda. Eso solo está en Las misiones.
11. **Explicación cortada**: puse *τη μπίρα*; la nota de el05-014 termina en «Delante de *μπ* la *ν* se mantiene» y la app muestra solo la primera oración, sin la que explica mi error.
12. **`expediente.js`**: «Tenías anotado: «… debía.».» (punto doble). Quitar el punto final de afuera.

### Del contenido
| archivo | id | qué está mal | arreglo exacto |
|---|---|---|---|
| cadena_data.js | cd-11, hueco 3 | «Πού είναι \*οι έξοδοι\*;»: *είναι* es igual en singular, así que *η έξοδος* también está bien | «Ποιες είναι \*οι έξοδοι\*;» |
| cadena_data.js | cd-05, hueco 3 | «τις ώρες \*των μαθημάτων\* για έναν μήνα»: *του μαθήματος* también está bien | «με τις ώρες όλων \*των μαθημάτων\* για έναν μήνα» |
| cadena_data.js | cd-04 | «Ρώτησα… άκουσα…» y después «μας είπε ο γείτονας» | «μου είπε» |
| antes_data.js | w-05b | «En el café, Ana no dice una palabra»: en el texto habla tres veces antes | «En el café, Ana de golpe deja de hablar. ¿Por qué?» |
| antes_data.js | w-33 | La opción «Una multa que pueda pagar» también es cierta: en la *Apología* (38b) Sócrates termina ofreciéndola. Él lee filosofía | «Que voten de nuevo» |
| oido_data.js | oi-07 b | «Δεν μου είπε ποτέ» no es «Nunca me lo dijo» (falta *το*): queda trunca | a «Δεν ρώτησα πότε.» / b «Δεν ρώτησα ποτέ.»; «No pregunté cuándo.» / «Nunca pregunté.» |
| lab_data.js | aspecto, «Μην ανοίγεις το παράθυρο.» | *μην* + presente también se dice para una sola vez, ahora | «Πρέπει να ανοίγεις το παράθυρο.» y su par «Πρέπει να ανοίξεις το παράθυρο.» |
| lab_data.js | pasiva, `body` | «Con -θηκε… el del nominativo no hace nada»: falso en *κοιμήθηκε, θυμήθηκε* y en *παραιτήθηκε*, que usa el tema «rumor» | agregar «(menos los que solo existen así: *κοιμήθηκε, παραιτήθηκε*)» |
| expediente_data.js | ex-02, papel 2, nota buena | «iban a volver a abrir las cajas» se entiende como que ya las habían abierto | «Los alemanes todavía no habían abierto las cajas, pero iban a hacerlo: había que sacar el caballito antes.» |
| expediente_data.js | ex-02, papel 1 | No cierra: Lefteris cierra la caja esa noche, pero la carta de adentro ya sabe que el caballito «los oye todos los días» | tipo: «La carta que había en el sobre, firmada por Thanasis en 1943» |
| expediente_data.js | ex-01, papel 2, nota buena | «La piedra es chica»: ningún papel lo dice | «La piedra pesa mucho.» |
| course.json | el05-044 y el06-053 | «___ χυμό»: aceptan *Ένα* con «Πολύ καλά! Lo tuyo vale». Es tolerable en la calle, pero el ejercicio mide justo eso y festeja el error de la semana | sacar *Ένα/ένα* de `accept` en esos dos; dejarlo en las traducciones |

**Antes de publicar:** en la copia congelada, 47 de las 48 oraciones del oído griego y los 27 papeles no tienen grabación (la tanda estaba por el alemán). Sin voz griega en el teléfono, ese ejercicio no se puede hacer.

## Los cinco casos

- **ex-01 La piedra verde.** El más flojo. El último papel lo cuenta solo: «quiero algo pesado… ¡qué bien!, el barril cierra», escrito por el cocinero. No hace falta juntar tres papeles.
  Arreglo: sacar «Ωραία! Το βαρέλι κλείνει πολύ καλά» y dejar «Έξι και μισή. Τώρα πίνω ένα κρασί». El cierre a las 6:30 se cuenta al final (y se corrige la nota).
- **ex-02 El caballito.** Lindo final. «Los oye y no lo ven» intriga hasta el piano. Tiene el agujero de la fecha (arriba).
- **ex-03 El papel del tío.** La mejor idea: un día que no existió. Pero se resuelve por el motivo: la nota del papel 5 dice «el que gana con el papel es él». Con los papeles 3 y 4 mal leídos, la libreta igual señala a Markatos.
  Arreglo: nota «Markatos le cambia la deuda por la casa. Estuvo tres meses afuera y volvió en marzo.», y preguntar qué delata al papel.
- **ex-04 Doce bolitas de más.** Muy bueno, la sospecha falsa funciona. El papel 6 es el más débil: «abrí el cajón y estaba vacío» ya dice dónde estaban los plomos, sin mirar *πληρωμένα*.
- **ex-05 «Reloj».** El mejor. *ξύπνια* decide, Faní cae sola, y el final emociona. No encontré otro culpable posible. No tocar.

El griego de los papeles está bien y suena a papel de verdad; no encontré errores de lengua en los 27.
**«Algo no cierra» ayuda**: dice cuántas anotaciones están mal, no cuáles. Si acusás mal, ahí sí nombra el papel. Lo dejaría así.

## Lo demás nuevo

- **Oído (24 pares):** las oraciones son naturales y los porqués, ciertos, salvo oi-07. Los mejores: δουλειά/δουλεία, μίλα/μιλά, χάλια/χαλιά.
- **Cadenas (14):** dos huecos con dos respuestas (cd-05, cd-11). Los demás, una sola. Las historias tienen gracia (cd-02, cd-06, cd-14).
- **Entender (12 temas):** bien, salvo los dos de la tabla. Dos mejoras: el porqué es siempre el párrafo de la regla (con «Ξέρει τον Γιώργο ο Νίκος» debería decir «*ο Νίκος* hace; *τον Γιώργο* recibe»);
  y en *objeto, pronombre, tiempo* y *rumor* los primeros ítems son los ejemplos que la regla acaba de resolver.
- **Antes de leer (leí las 100; 42 contra el texto entero):** la gran mayoría da ganas. Las mejores: w-13, w-24, w-25, w-40, w-45b. Flojas: w-06b, w-18b, w-32b (nada que adivinar).
  «No hacer nada» es la respuesta en w-07b y en w-26b. **En 26 de las 48 lecturas de las semanas 3 a 26 la misma pregunta vuelve en la comprensión.**
- **Hilos (26 finales, simulando qué ofrece):** con las lecturas al día, **en 86 de las 100 no hay nada para seguir en griego**, porque las dos de la semana son obligatorias y ya están leídas. Solo aparece otro idioma, o nada (w-13, w-30b, w-46).
  Cuando ofrece, suele acertar. Presentaciones que no pegan: Maratón y Tucídides bajo «La guerra, contada desde abajo»; el lavarropas bajo «Sin papeles no sos nadie»; Solón bajo «Una ley de dos artículos terminó con tres siglos de esclavitud».

## Lo que aburre o frena

1. **Semana dominada y no abre la siguiente.** 8 entradas, Dominala 95 %, y quedan 3 misiones. → Con Dominala aprobada, abrir la semana; lo demás queda como «te quedó de la 5».
2. **El repaso crece mientras jugás.** Al entrar no se ve; aparece después de jugar algo: día 4, 3 fichas; día 7, 9 (recién hechas otras 11); día 9, 18. → Un tope por día (8) y que no aparezca después de haber jugado.
3. **La misma oración.** «Τον Γιώργο ξέρει η Άννα»: lección, 2 minutos, ronda, retomar, repaso. → En el repaso, otra del mismo tipo (hay 16 en «Entender»).
4. **Palabras: 18 pantallas para 6.** → No presentar como nuevas las que la lección ya usó: pasar directo a escribirlas.
5. **Alfabeto en «mezclar» de la semana 5** (el01-018, el01-013, el01-016). → No traer la semana 1 después de la 4.
6. **La lectura pregunta tres veces lo mismo.** → Si contestó la de «antes», sacar su gemela.
7. **Ronda 1 de la semana 40** pide *πόλεως* y *πρώτης τάξεως* (lección 2) con solo la lección 1 hecha. → Que la ronda tome solo lecciones hechas.
8. **Cartel de estrategia** antes de la lección, con «¿te sirvió?» sin haberla usado. → Afuera del camino.
9. **Debajo de la lectura**: «la escucha cuenta como input y suma xp». → Borrar esa frase.

## Lo que engancha (más de esto)

- La historia de Lambrakis con «La idea detrás» (los fueros, Russell, la paraconstitución) y la pregunta «para mañana». Es lo único por lo que volví.
- Los casos, sobre todo ex-03, ex-04 y ex-05.
- La pregunta antes de leer cuando va contra lo que uno cree.
- «¿Quién a quién?» y el duelo con «¿qué te lo dijo?».
- Las lecciones que explican de dónde sale la cosa (θα γράφω, katharévousa).
- El aviso de cortar y «cambiar de aire».

## Las 5 mejoras que haría mañana

1. **La portada abre con la intriga pendiente**, arriba de todo: «Ayer dijiste: un cartel de tela. Hoy lo sabés» o «Caso abierto: 2 de 5 papeles». Hoy eso existe en el código y no se ve.
2. **Dominala aprobada abre la semana siguiente.** Lo que falta queda ofrecido, no debido.
3. **Sacar la culpa y la deuda:** nada de «volviste después de 3 días» hasta los 7, nada de «ayer no hubo», y repaso con tope de 8 que no reaparece después de jugar.
4. **Arreglar lo que rompe la confianza:** cadenas fuera de pantalla, ✕ tapada, respuesta impresa arriba de la pregunta, asteriscos, palabra bien escrita marcada mal sin decir por qué.
5. **Que siempre haya con qué seguir:** meter casos y episodios en los hilos (w-45 → «Reloj» y el caballito), y en los casos pedir también «¿qué lo prueba?» para que no alcance con el motivo.
