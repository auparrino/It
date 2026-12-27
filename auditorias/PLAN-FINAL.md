# Plan de la versión final

Un punto por vez, un idioma por vez: italiano, portugués, alemán, griego. Qué
falta y por qué está en `VERSION-FINAL.md`. **Un punto está hecho cuando lo dice
`node tools/audit/final.js <idioma>`**, no antes. No se publica nada hasta el
final, y se publica con el sí del dueño.

| # | Punto | Cómo se comprueba |
|---|---|---|
| 1 | Leer las respuestas alternativas | `final.js`: una por una, y si el ejercicio cambia vuelve a pendiente |
| 2 | Lo propio del idioma que falta (Taller, y la explicación si no está) | `final.js`, `test_taller.js` y un revisor |
| 3 | Taller en todas las semanas | `final.js` |
| 4 | Vocabulario: de unas 1.700 a 2.400 palabras | `final.js`, el build y un revisor |
| 5 | «¿Por qué?» donde el castellano engaña: 100 bloques | `final.js`, `test_razones.js` y un revisor |
| 6 | Bloques cargados: leerlos y reescribir los que lo piden | `final.js`, `test_lecciones.js` |
| 7 | La gramática de C1 que quedó anotada | `final.js` y un revisor |
| 8 | Alemán y griego: lo que tienen los otros dos | `final.js` |
| 9 | Voces grabadas, sin pasar el tope de 1 GB | `final.js`, `test_audio.js`, `du -sh docs` |
| 10 | Jugar las 52 semanas y muestra al azar con un revisor nuevo | simulador, navegador y el informe |

## Bitácora

Contenido, 26/12/2026 (lo que mide `final.js`; las voces van aparte, abajo):

| Punto | it | pt | de | el |
|---|---|---|---|---|
| 1 Alternativas leídas | 2.166 | 1.424 | 1.491 | 1.849 |
| 2–3 Lo propio, y Taller en todas las semanas | ✓ | ✓ | ✓ | ✓ |
| 4 Palabras | 2.433 | 2.428 | 2.421 | 2.412 |
| 5 «¿Por qué?» | 107 | 105 | 123 | 105 |
| 6 Bloques cargados, leídos y reescritos | ✓ | ✓ | ✓ | ✓ |
| 7 Gramática de C1 | ✓ | ✓ | ✓ | ✓ |
| 8 Parejo con el italiano | — | — | ✓ | ✓ |
| 8b Cada opción mala dice por qué no va | 2.991 | 3.462 | 4.451 | 3.929 |

- **Punto 8, qué cambió:** las fichas de «Fuera de la app» no cuentan, porque la
  app no las muestra en ningún idioma. Las variaciones de una frase piden un
  conjugador: en alemán y griego ese trabajo lo hace «La frase que crece» (26).
- **Revisores aparte:** los porqués nuevos del alemán y el griego (6.157), los
  bloques y las palabras nuevas, las escuchas, los calcos, las frases y las
  «Ideas». En los 6.157 porqués encontraron unos 150 para cambiar, 30 de ellos
  falsos. Todo corregido.
- **Citas de las lecturas:** cotejadas una por una con su pregunta en los cuatro
  idiomas (unas 5.000). Se cambiaron 338 que no probaban la respuesta o quedaban
  cortadas.
- **Dos errores del corrector que salieron de paso:** en una respuesta con coma
  valía la mitad sola («Non toccarlo»), y en los ejercicios de elegir el porqué
  de cada opción estaba escrito y no se veía en más de la mitad.
- **Pedidos del dueño del 26/12:** cuánto de cuántos en todos los ejercicios
  (`smoke_cuenta.js`); al terminar, «¿Cómo seguís?» dice qué viene y si es lo
  mismo u otra cosa, y desde una semana anterior se vuelve a esa semana
  (`smoke_sigue.js`); escuchas sin escribir ni resumir: 188 textos con «El texto
  cambió» y «¿Cómo lo dijo?», y los dictados con fichas (`test_escucha.js`).
- **Lectura completa (26/12):** una muestra al azar dio 1 cosa mal de cada 25.
  Entonces se leyó todo lo que se ejercita, de punta a punta, en los cuatro
  idiomas: 47 archivos con los ejercicios, los bloques, los duelos, las palabras
  y las fichas (10 MB). Salieron unos 1.500 cambios: reglas con un «siempre» o un
  «nunca» falso, opciones «malas» que estaban bien, respuestas buenas que se
  rechazaban, opciones inventadas y 430 notas con palabras de gramática sin
  explicar. Todo aplicado.
- **Otra muestra después** (78 cosas por idioma, revisor nuevo): en unas 28 de 312
  había algo para cambiar. Más de la mitad eran respuestas buenas que faltaban
  aceptar; datos o reglas falsas quedaban en unas 12 (4 de cada 100). Corregidas
  esas. No está en cero, y por muestra no va a dar cero: lo que quede se corrige
  cuando aparezca al usarla.
- **Corrector de textos sin IA, alemán y griego:** el griego pasó de ver 46 a ver
  307 de los 429 errores del curso, sin marcar ninguna oración buena de la app; el alemán,
  de unas 30 reglas a 119, con la misma condición.

