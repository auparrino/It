# Auditoría de diciembre 2026: la app, el griego y las ganas de volver (v3.32 → v3.33)

Pedido del alumno: auditar la app y los contenidos, buscar errores, proponer
mejoras y un plan para completar el griego. Dos condiciones: nada de hablar en
voz alta, y nada de cofres ni rachas («quiero volverme adicto a aprender»).

## Qué se hizo y cuánto vale cada dato

- **La app**: `npm test`, `npm run lint`, `npm run sim` y la prueba del griego
  en Chromium; además, las 13 semanas del griego jugadas enteras en el
  navegador (390 px) con capturas, y la pantalla de hoy en la computadora.
- **El contenido del griego**: los 728 ejercicios y las 13 lecciones leídos
  por tres revisores independientes (semanas 1-4, 5-9 y 10-13), más la ayuda
  de lectura («cómo suena») y el temario de las semanas 14-52. La sesión
  principal confirmó en las fuentes los hallazgos marcados con ✔.
- **Las ganas de volver**: lo que hoy muestra la app al alumno, contra lo que
  él dijo en noviembre que lo trae y lo aleja.

**Lo que no se hizo.** El contenido de italiano, portugués y alemán no se
volvió a revisar (tiene su plan en `PLAN.md`). No hay copias nuevas del alumno:
no se sabe si los cambios de noviembre (repaso primero, lectura del día)
cambiaron cuántos días abre la app. Ningún hablante nativo leyó el griego.

## Resumen

1. La app anda: 0 errores en tests, simulación y recorrido. Había dos fallas
   en las pruebas, ya arregladas en esta rama (sección A).
2. El griego escrito es correcto: tres revisores no encontraron ninguna falta
   de ortografía, acento, género ni caso en 728 ejercicios. Los problemas son
   otros: unas 45 respuestas, distractores y explicaciones (sección B).
3. El griego no tiene **nada para leer**, y leer es lo que al alumno lo trae
   de vuelta. Es el hueco más grande (sección C).
4. «C1 en un año» no es realista para el griego con este formato. El plan
   llega a unas 1.800 palabras; B2 pide unas 4.000 (sección D).
5. El plan del griego se reordenó: leer desde la semana 1 y en cada paso, no
   al final (`PLAN-griego.md`).

## A. La app

| # | Qué | Estado |
|---|---|---|
| A1 | **Las pruebas en el navegador no corren desde el 24 de noviembre.** GitHub pasó `ubuntu-latest` a Ubuntu 26.04 y Playwright 1.56 no instala Chromium ahí. `main` está en rojo y el griego se publicó sin que esa prueba corriera nunca | arreglado: el job usa `ubuntu-24.04` |
| A2 | **La prueba del griego fallaba una de cada tres veces.** Contaba ejercicios de escuchar en rondas al azar | arreglado: los pide por id |
| A3 | **Ejercicios de escuchar que desaparecen.** En dos de cada tres corridas, 40 rondas seguidas de la semana 1 no traen ninguno; en las otras, uno por ronda. Depende de qué se contestó antes. No se llegó a la causa | pendiente: revisar `Drills.buildRound` |
| A4 | **El camino termina sin aviso.** Con la semana 13 hecha, la pantalla de hoy ofrece una Estación opcional y nada más. No dice que la temporada 2 se está escribiendo ni qué hacer mientras | pendiente |
| A5 | **La primera pantalla promete «algo para leer»** y el griego no tiene lecturas (`docs/js/inicio.js:190`) | pendiente |
| A6 | **Casi todo es opción múltiple al empezar.** En 30 rondas de la semana 1: 349 de opción y 11 de escuchar. La semana 1 tiene 40 ejercicios de opción sobre 56 | pendiente (C5) |
| A7 | **El juego que al alumno no le importa sigue en todas las pantallas del griego**: racha, escudos, corazones, nivel, xp y confeti. El final de ronda muestra «+86 xp» y «¡Nivel 11!», no lo que aprendió | pendiente (C1) |
| A8 | Lint: 0 errores, 8 variables sin usar | menor |

Sin errores de página ni archivos faltantes en las 13 semanas jugadas. Cada
semana son 5 a 9 lecciones con 2 o 3 chequeos, tres rondas de palabras (14),
dos de «Superá la semana» (12) y una «Dominala» de 34.

## B. El contenido del griego (temporada 1)

Confianza: **A** alta, **M** media, **B** baja. Rutas en `tools/el/semanas/`.

### Explicaciones que dicen algo falso

| Dónde | Qué dice | Qué es | |
|---|---|---|---|
| `s04.py:201` ✔ | *γγ* suena «ng», «como en *συγγνώμη*» | Contradice `s02.py:48` («signómi»). Poner «como en *Αγγλία*» | A |
| `s04.py:167` ✔ | «stin aryentiní» | «aryendiní», como en la semana 2 | A |
| `s10.py:90` ✔ | «Estos verbos no tienen forma en *-ω*» | *πλένομαι, ντύνομαι, λέγομαι* sí la tienen. Vale solo para *έρχομαι, κάθομαι, χρειάζομαι* | A |
| `s11.py:155` ✔ | *φάω, πιω, δω, πω* «se conjugan como *πάω*» | Solo *φάω*. Los otros van *δω, δεις, δει, δούμε* | A |
| `s11.py:176` ✔ | Una bebida no se toma con *παίρνω* | *Θα πάρω έναν καφέ* es como se pide, y el curso lo usa en `s13.py:262` | A |
| `s11.py:83` | Los verbos en *-νω* cambian a *σ* | *μένω → μείνω, παίρνω → πάρω, πλένω → πλύνω*. Vale para los en *-ώνω* | M |
| `s05.py:41` | El acusativo «solo se nota en el masculino» | También *η → την* (la misma lección lo dice) | A |
| `s06.py:47, 208, 222, 351` ✔ | *δίπλα* va con *σε*, «no con *από*»; *απέναντι* solo con *από* | *δίπλα από* y *απέναντι σε* existen | A / M |
| `s03.py:148` | Al llamar a un varón el nombre pierde la *-ς* | No siempre: *Αλέξανδρε, Κύριε*. «Casi siempre» | M |
| `s06.py:200` | «Cuatro terminan con acento en la última» | Son seis de los siete | A |
| `s07.py:182` | El plural «se ve la semana que viene» | *τις* llega en la 9 | A |

### Dos respuestas correctas y una sola aceptada

| Dónde | Problema | |
|---|---|---|
| `s06.py:341, 226` | *απέναντι στο* está como opción mala y es correcta | A |
| `s06.py:340, 225` | *δίπλα από* está como opción mala y es correcta | M |
| `s05.py:296, 80, 194` | *το χυμό, το χάρτη, το Νίκο* como error, cuando el curso acepta *στο σταθμό* y *ένα χυμό* en otros lados | M |
| `s09.py:328, 205, 200` | *φρέσκη* como error; existe junto a *φρέσκια* | M |
| `s12.py:182` | *έχει κρύο* como error; es griego corriente | M |
| `s12.py:301` | Solo *θα βρέξει*; *θα βρέχει* también vale | M |
| `s11.py:333` | *Δεν θέλω να φάω ποτέ* es gramatical y está como opción mala | M |
| `s13.py:353` | «Nos despertamos a las ocho» solo acepta el presente, en la semana del pasado | A |
| `s13.py:312` | «Nos quedamos dos días» solo acepta el pasado | M |
| `s13.py:107` | Marca mal «porque empieza con vocal», la razón que dan las notas de `:308` y `:341` | M |
| `s04.py:47, 256` | *μένω*: «vivir» como opción mala, y es la glosa del vocabulario | M |
| `s01.py:307, 311` | «Ναι, ευχαριστώ» sin coma sale «casi». En un dictado la coma no se oye | A |
| `s02.py:326` | «Lucía» solo como *Λουκία*, sin que esté en pantalla | M |
| `s08.py:290, 311, 284, 308`, `s09.py:291, 303` | No aceptan *αδερφ-*; otros ejercicios sí | A |
| `s06.py:349`, `s07.py:359`, `s09.py:339` | Falta otro orden o *παρακαλώ* | M |

### Respuestas aceptadas que están mal

| Dónde | Problema | |
|---|---|---|
| `s13.py:357` ✔ | Acepta *δε μπορώ*: delante de *μπ* la *ν* se conserva | A |
| `s07.py:386` ✔ | Acepta *ένα καφέ*, contra la regla de `s05.py:101` | M |
| `s05.py:308` | Acepta *τη μπίρα*; la nota del mismo ejercicio dice lo contrario | M |

### La ayuda de lectura (`docs/lang/el/rules.js`, `sound`)

Reportado por el revisor, que corrió la función sobre 200 palabras; sin
confirmar por la sesión principal.

- *γκ / γγ* delante de e, i: *άγγελος* sale «ángelos» y un hispanohablante lo
  lee con jota. Debe ser «ánguelos».
- *γάιδαρος* sale «yáidaros»; es «gáidaros».
- *Πέμπτη* sale «pémbti»; es «pémti».
- Los monosílabos salen con tilde («pú», «pós») y la lección escribe «pu».
- *Αντίο*: la tabla dice «adío» y la función «andío».

### Carga y orden

- **Semana 2**: cuatro bloques de sonidos, pronombres, *είμαι*, *δεν*,
  preguntas, *με / σε / τον / την λένε* y el usted. El temario promete un tema
  fuerte por semana. *τον / την λένε* puede ir a la semana 5.
- **Semana 7**: números 11-100, la hora, *στις*, los días y los verbos en
  *-άω*, que quedan con 15 ejercicios.
- **Semana 13**: aoristo regular, aumento, nueve irregulares, *ήμουν*, *είχα*
  y seis verbos nuevos.
- `s05.py:307` pide escribir *ο σερβιτόρος* antes de presentarlo.
- Los nombres propios se traducen de dos maneras («Nikos» y «Nicolás»,
  «Eleni» y «Elena»).
- Todas las semanas tienen 55-57 ejercicios; la norma dice 45-55.

### Controles nuevos para `tools/el/check_semana.py`

Cada clase de error que apareció tres veces o más:

1. Un solo `var()` en `base.py` con todos los pares tolerados (*αδελφ / αδερφ,
   μία / μια, επτά / εφτά, συγγνώμη / συγνώμη*, coma interna). Hoy cada semana
   define los suyos.
2. La *ν* final: delante de vocal, *κ, π, τ, ξ, ψ, μπ, ντ, γκ, τσ, τζ*, ningún
   `accept` trae *τη, ένα, στη, δε*.
3. Un distractor no puede ser una variante que otro ejercicio acepta.
4. Cada «griego «cómo suena»» escrito a mano se compara con `sound()`.
5. `tr` o `ty` de una oración con una sola respuesta aceptada: aviso.
6. Una palabra pedida que solo aparece en un bloque posterior o en un `more`.
7. Lista de adverbios con dos regímenes (*δίπλα, απέναντι*) que no pueden ser
   distractor.
8. Tabla única de nombres propios griego → castellano.
9. Pruebas fijas de `sound()` con las palabras de arriba.

## C. Engancharse a aprender

Lo que dijo el alumno en noviembre: lo aleja **ejercitar**, las **sesiones
largas** y **no sentir avance**; lo trae **leer cosas reales**, **usarlo para
algo** y **el desafío**. El griego de hoy es solo lo primero: lecciones y
ejercicios, sin un texto para leer.

Lo que la investigación sostiene para esto: la curiosidad aparece cuando uno
ve un hueco entre lo que sabe y lo que quiere saber (Loewenstein 1994); las
ganas propias crecen con autonomía, sensación de competencia y sentido (Deci &
Ryan 2000) y bajan con premios esperados (Deci, Koestner & Ryan 1999);
intentar antes de que te lo enseñen mejora lo que se retiene después (Richland,
Kornell & Kao 2009); leer mucho y fácil rinde (Jeon & Day 2016).

Ordenadas por efecto sobre costo:

| # | Qué | Por qué engancha | Costo |
|---|---|---|---|
| C1 | **Modo sobrio**: un interruptor que saca racha, escudos, corazones, nivel, xp, cofre y confeti. El final de ronda muestra qué podés decir hoy que ayer no, y con qué sigue mañana | Lo que no te importa hoy tapa lo que sí. Vale para los cuatro idiomas | chico, código |
| C2 | **El cartel del día** (griego, desde el día 1): una foto o un texto real que ya podés descifrar. Semana 1: *ΦΑΡΜΑΚΕΙΟ, ΕΞΟΔΟΣ, ΤΑΒΕΡΝΑ*. Semana 5: una carta de café. Semana 13: un titular | Uso real desde el primer día, y cada uno es un acertijo corto | medio, contenido |
| C3 | **Una historia por entregas**: un episodio de 80 a 150 palabras por día de estudio, escrito con lo que ya sabés, que termina en un punto de intriga. El siguiente se abre al otro día. Los ejercicios del día salen de sus oraciones | Querer saber cómo sigue es la «adicción» sana. Reemplaza ejercitar por leer | grande, contenido |
| C4 | **La palabra que ya sabías**: cada palabra nueva con su hija en castellano. *δρόμος* → hipódromo; *χρόνος* → cronómetro; *γράφω* → grafía; *μικρός* → microbio | En griego casi toda palabra tiene una. Es una sorpresa que además fija la palabra | medio, contenido (un campo por palabra) |
| C5 | **Más difícil, antes**: desde la semana 3, escribir en la primera ronda; un «¿Te animás?» por semana con algo real un poco por encima de tu nivel, antes de la lección | Dijiste que querés desafío. Probar antes de saber hace que la explicación se busque | chico a medio |
| C6 | **Ítaca**: el poema de Kaváfis (dominio público, y trata del camino) en *Εγώ*, con las palabras que ya conocés encendidas. Cada semana se enciende más | El avance se ve en un texto real, no en un número | chico, código + un texto |
| C7 | **Sesión con final**: 12 pantallas como mucho y la última siempre es leer (el episodio, el cartel), no un ejercicio | Sesiones cortas, y se termina en lo que más te gusta | chico, código |
| C8 | **Una línea por día**: escribís una oración sobre tu día en griego, la IA la corrige, y queda en un cuaderno que releés al mes | Usarlo para algo tuyo; el cuaderno muestra el avance | chico (ya existe la corrección con IA) |
| C9 | **Elegí tu hilo**: mitos, filosofía, historia, viaje o música. Las lecturas y los carteles siguen el que elijas | Autonomía: leés lo que te interesa | medio, contenido |
| C10 | **«Te llegó un mensaje» en griego** desde la semana 5 | Ya existe en italiano; falta habilitarlo | chico |

Para italiano y portugués valen C1, C5, C7 y C8 sin contenido nuevo. C3 ya
existe a medias en italiano («Martín a Bologna», diez episodios): falta darlo
por entregas.

**Qué no agregar**: lo mismo que en noviembre (más rachas, botín, vidas,
rankings, avisos con culpa).

**Una cosa que solo el alumno puede decidir.** En noviembre había 1.450 fichas
vencidas entre tres idiomas, con tres días de estudio por semana. El griego es
el cuarto. La app puede proponer un idioma principal por día y dejar los otros
en lectura; estudiar los cuatro a la vez con ese ritmo reparte muy fino.

**Para medir si algo de esto funciona**: una copia nueva de cada idioma
(«💾 Guardar copia» en el perfil). Sin eso, todo lo de esta sección es
razonamiento.

## D. El temario de las semanas 14 a 52

**Lo que está bien**: un tema por semana y las dependencias en orden (genitivo
antes del objeto indirecto, imperfecto antes del contraste, aoristo pasivo
antes del participio).

**Llega tarde**

- El aoristo de los verbos en *-μαι* (semana 25): desde la 13 el alumno no
  puede decir «me levanté». A la 18-19.
- Los plurales *τα μαθήματα, οι πόλεις* (semana 34): son palabras de las
  semanas 3 y 4. A la 15, con el genitivo; en la 34 queda lo culto.
- Los verbos en *-ούμαι / -ιέμαι* (semana 38): *βαριέμαι* es de todos los
  días. Con la 25.

**Falta**: *δικός μου*; *εκείνος, τέτοιος, τόσος*; *ποιος / πόσος* declinados;
*καφέδες, γιαγιάδες*; los numerales declinados (*τρεις / τρία*); una segunda
tanda de aoristos irregulares (*βγήκα, μπήκα, έδωσα, έβαλα, έμαθα*); la pasiva
en presente para producir (*γράφεται*); los impersonales (*φαίνεται,
πρόκειται*); *όταν / μόλις* con futuro; *σαν / όπως*.

**Pesa de más**: las semanas 40, 41 y 44 son tres de registro culto; la 48
(politónico) y la 49 (dialectos) no están en lo que pide el nivel Γ1. Fusionar
40 y 41, dejar el politónico como recuadro y la 49 en media semana. Las dos o
tres semanas libres van a léxico por tema (economía, salud, derecho, medios) y
a escucha larga.

**Los niveles**: las semanas 29-31 figuran como B2 y son B1 en el programa
oficial.

**El léxico es el cuello de botella.** La temporada 1 lista 239 palabras; con
18-25 por semana el año da unas 1.200 listadas, 1.800 con las de las lecciones.
Estimaciones habituales (no oficiales): A2 1.000-1.500, B1 2.000-2.500, B2
4.000-5.000. Con este plan el vocabulario llega a B1. La diferencia solo se
cubre leyendo: por eso las lecturas pasan de «módulo para después» a parte de
cada semana.

**¿C1 en un año?** No. Las horas que suelen citarse para el griego son unas
400 para B1 y 800 o más para C1; el curso da 130 a 200. Lo honesto: en 52
semanas, **toda la gramática hasta C1 y un B1 firme**, con B2 para leer. Las
«semanas» son unidades: a tres días por semana, cada una lleva dos.

## E. Lo que se hizo (v3.33)

- **El griego, completo**: semanas 14 a 52 escritas sobre el temario
  corregido, cuatro temporadas, 104 lecturas de historia, filosofía y
  política (Tucídides, Pericles, la guerra civil, la dictadura, la crisis de
  la deuda, Castoriadis…). Cada semana la revisó un auditor distinto del que
  la escribió: datos de las lecturas verificados, distractores que también
  eran correctos, accept incompletos, reglas que decían «siempre» o «nunca»
  de más. Error estimado antes de la revisión: 1-5 % (la semana 52, 8-10 %,
  por ejercicios copiados de semanas anteriores).
- **Promesa honesta** en la app y el README: la gramática hasta C1 vista y
  practicada, B2 para leer; el C1 pleno pide leer y escuchar fuera de la app.
- **Las otras tres lenguas**: lecturas de ideas (italiano y portugués,
  semanas 1-13) y «Lesen» (alemán, semanas 2-13); «Para leer hoy» en el
  inicio; modo sobrio por defecto.
- **«Tocá las formas»**: la consigna ahora dice cuántas son, y los
  revisores completaron las listas de las semanas 14-52. **Pendiente**: la
  misma pasada sobre las lecturas de las semanas 3-13 y de las otras lenguas.
- **Dudas que quedaron** (menores, para un hablante nativo): *υπογράφηκε /
  υπογράφτηκε* (s43), *χιλιάδες ανθρώπων / άνθρωποι* (s43), la entonación
  de la pregunta (s46), *Έλα ντε!* (s46), *υπήρχε (η) άμεση δημοκρατία*
  (s51), *αμφιβάλλω ότι* (s52: ahora se presenta como menos cuidado, no como
  error en la explicación).
