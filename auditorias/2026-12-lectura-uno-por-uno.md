# Qué se leyó uno por uno (y qué no)

Regla de esta hoja: solo se anota como «leído» lo que se leyó entero, línea por línea, con su respuesta, sus otras opciones y su explicación. Lo que revisó un programa no cuenta.

## Preguntas de las lecciones

Leídas todas: italiano 314, portugués 381, alemán 935, griego 1.099.

## Ejercicios de práctica

Leídos todos. El número no sale de apuntes: se cotejó cada ejercicio del curso contra lo que se vio entero en pantalla durante la lectura; faltaban cuatro y se leyeron después.

| Idioma | Leídos | Total |
|---|---|---|
| Italiano | 6.184 | 6.184 |
| Alemán | 3.838 | 3.838 |
| Portugués | 3.809 | 3.809 |
| Griego | 2.771 | 2.771 |

De cada uno se leyó la consigna, la oración, la respuesta, las opciones y la explicación.

**Lo que no se leyó:** las otras respuestas que la app también acepta (unas 25.800 variantes: otro orden, sin el sujeto, otra palabra igual de buena). Eso lo miraron programas, no una lectura. Los textos que se corrigieron después de leerlos se releyeron al reescribirlos.

**Tampoco se leyó en esta vuelta:** lo que no es ejercicio de práctica ni pregunta de lección. Son las lecturas y sus preguntas, los audios y la radio, los duelos, los textos modelo, los exámenes y los bancos de frases y de errores del italiano y del portugués.

## Qué apareció leyendo

- Griego, semana 29 (`el29-017`): la corrección que se daba por buena también estaba mal (*από τους Αθηναίοι*; va *Αθηναίους*). Un barrido del griego no encontró otro igual, y ahora lo controla `tools/lib/test_jugada.js`.
- Portugués (`gr0-12-07`, `gr2-17-01`): en «encontrá el error», mandar el error sin tocarlo se daba por bueno. Se arregló en la app, para los cuatro idiomas.
- Italiano: tres consignas decían «*haben* o *sein*», que es alemán (un reemplazo automático mal hecho, publicado en la 5.1). Control nuevo: `tools/lib/test_consignas.js`.
- Italiano: nueve consignas decían «va con *di*» donde no iba.
- Portugués: un ejercicio de la 46 seguía preguntando cómo se dice en Portugal; ahora pregunta el desayuno. Otro hablaba de «esta semana» por algo de la 29.
- Italiano y portugués: 102 correcciones empezaban por la regla general y dejaban para el final la razón de ese error (`tools/lib/propio_primero.py`).
- Los cuatro: unas 230 consignas y correcciones con abreviaturas, símbolos de fonética o palabras de gramática que ninguna lección había presentado, reescritas en palabras comunes.
- Alemán y griego, semanas 1 a 13: «tema del aoristo», «aumento», «antepenúltima», «sorda y sonora» y «auxiliar» se usaban sin presentarlas.
- Fuera de `el29-017`, ninguna respuesta equivocada.

## Después de publicar la 5.2

La prueba del navegador falló dos veces con «una respuesta en español salió *Casi*». La primera vez se tomó por azar, y no lo era: en 53 traducciones de italiano y portugués, copiar la consigna en castellano daba «Casi». Corregido en `docs/js/juez.js` y controlado con todas las traducciones en `tools/lib/test_jugada.js`.
