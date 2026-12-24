# La corrección: qué marca bien, qué marca mal y cómo lo dice (diciembre de 2026)

Pedido del dueño: «revisar si está bien la corrección, cómo corrige y qué marca como bien
y mal, y qué otras mejoras podés hacerle, también de funcionamiento, de visualización y de
desarrollo… la visualización de las elecciones, las explicaciones».

## Cómo se midió

- `tools/audit/corrige.js [idioma]` le da al juez de la app respuestas de las que ya se sabe
  qué valen: la buena sin punto, sin una coma, con ¿; sin tildes; con una letra de más; sin una
  palabra; con otra palabra del curso que se le parece (*parlo → parla*).
- Traducciones escritas a mano, correctas y naturales: cuántas rechaza. Una primera muestra
  (201) sirvió para encontrar el problema y de ejemplo para escribir las variantes; por eso el
  resultado se midió con otra (57), que nadie había visto.
- Una partida entera en griego jugada como el dueño (`auditorias/2026-12-jugando/`).

## Qué se encontró y qué cambió

| | antes | ahora |
|---|---|---|
| Otra palabra que existe (*quanto* por *quando*, *Warum* por *Worum*) pasaba por «error de tipeo» y valía medio punto: cuántas se marcan mal | it 58 %, pt 83 %, de 84 %, el 75 % | it 97 %, pt 96 %, de 99 %, el 89 % (el resto son dobles escrituras que valen) |
| Otra traducción buena, rechazada (la segunda muestra) | 21 de 57 | 10 de 57 |
| El género cambiado aceptado donde no se puede (*tutte i giorni*, *ela… cansado*, *portugueso*) | 35 en italiano, 34 en portugués | 6 y 4, los que sí se pueden |
| «¿Wie geht es Ihnen?», con el ¿ del castellano, contaba como error en alemán y griego | sí | vale |

(Son respuestas escritas a propósito de otra manera que el modelo: un alumno, que casi siempre
escribe la más común, encuentra bastante menos.)

- **Un solo juez** (`docs/js/juez.js`): decide qué vale una respuesta sin pantalla; la app, las
  pruebas y la medición usan el mismo. «Casi» es un dedo que se fue, no otra palabra: si lo
  escrito existe, está mal y se dice qué es («*nave* es «barco»; acá va *nove*»).
- **Lo que vale siempre** (`docs/js/orden.js`): en alemán, adelantar otra parte con el verbo
  segundo; en griego, el orden libre y las escrituras dobles (*χθες / χτες*, la *-ν*).
- **2.300 respuestas buenas más** en 1.080 ejercicios (`tools/lib/alternativas/<idioma>.json`),
  y afuera las que estaban aceptadas y no iban.
- **«No la tengo anotada»**: cuando la respuesta se entiende, usa palabras que existen y no hay
  una regla que la contradiga, la app no la marca mal: lo dice, muestra la suya al lado y deja
  darla por buena.
- **La hoja de corrección** (`docs/js/hoja.js`): de la nota muestra la frase que habla de lo que
  el alumno puso (antes, la primera, que a veces era solo un rótulo: 132 de 325 preguntas de
  verbos en griego); marca lo que cambia en las dos oraciones, en la misma letra; completa el
  hueco en la pregunta; deja a la vista la opción elegida y la buena; el botón de seguir es
  siempre del mismo color. La pista del segundo intento va arriba del campo (el teclado la
  tapaba) y queda seleccionada solo la palabra por corregir.
- **«Elegir» pregunta lo de la semana**: el hueco cae en la palabra de la que habla la nota; si no
  se puede, la oración se arma con piezas (`Rivales.hueco`). Antes, uno de cada dos huecos de una
  traducción italiana preguntaba otra cosa.
- El chequeo de la lección y «Para mirar otra vez» explican con la misma frase.

## Qué lo controla

`tools/lib/test_corrige.js` (los casos de a uno y una muestra del curso), `tools/lib/test_hoja.js`
(ninguna corrección muestra solo un rótulo, y si la nota habla del error es esa la frase) y
`test_coherencia.js` (dos ejercicios con el mismo castellano aceptan lo mismo).

## Lo que queda

- Los números de «rechazada» no llegan a cero: el resto son otras construcciones. Para eso está
  «La mía también vale», que queda anotada en el perfil.
- No hay una persona nativa que haya leído las 2.300; las escribió y revisó Claude.
