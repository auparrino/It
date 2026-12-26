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
- **Pedido del dueño del 26/12:** cuánto de cuántos en todos los ejercicios.
  Lo controla `smoke_cuenta.js`.

