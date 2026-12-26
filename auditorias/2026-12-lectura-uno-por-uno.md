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

## Italiano: lo que no es práctica (26/12)

**Leído entero:** duelos, claves, lecturas de las 52 semanas, lecturas de los
tramos, casos, enigmas, enredos, historias, radio, oído, dictogloss, puntate,
textos reales, examen, mediación, debate, laboratorio, estrategia, verbos,
frases (21 escenas), trabajo (13 escenas, con sus respuestas aceptadas), guías
de escritura, mapas, grilla, fórmulas y las 672 de «encontrá el error».

**Leído después (26/12, sale con lo que siga a la 5.3):** las listas del banco
(1.827 sustantivos, 636 verbos, 423 adjetivos, 354 palabras, 97 falsos amigos,
48 notas de ortografía), «del castellano al italiano» (1.137), las 864
oraciones con sus respuestas aceptadas, las 4.242 tarjetas del glosario y las
respuestas alternativas de los ejercicios: 5.443, en 1.868 ejercicios.

**Sin leer:** otras 1.655 alternativas que son la misma respuesta con las
palabras en otro orden o con y sin pronombre sujeto; las apartó un programa.

**Lo que salió:** los significados de casos y enigmas (cartel vacío o de otra
palabra; lo encontró el alumno, no la lectura); «Lo que se juega» del italiano
en apunte de gramática (reescrito; el del portugués sigue igual); opciones
inventadas en el oído; un ejercicio que pedía clasificar pronombres en vez de
usarlos; dos números que no cerraban en radio y tramo.

**Lo que salió del banco, el glosario y las alternativas:** unas 90 tarjetas que
daban el significado de otra palabra (*chiamata* decía «llamar»; *casino*,
*burrone*, *rubino*): arreglado en `tools/it/lessico.py` y a mano en
`tools/it/bank/glossario.py`; tarjetas con abreviaturas y símbolos de sonido.
En las alternativas, el idioma estaba bien salvo en unos 15 ejercicios que daban
por buena una respuesta mala: masculino y femenino mezclados (*non è venuto…
era malata*), *vendesi biciclette*, *oltre di te*, *mi ha detto che bevessi*
(el calco del castellano, con una nota que lo llamaba «más formal») y cinco
dictados que aceptaban algo que no se oye (*riuscita* por *riuscito*).

## Portugués: lo que no es práctica (26/12)

**Leído entero:** duelos, claves, «¿Qué notás?», porqués, lecturas de las 52
semanas y de los tramos, casos, enigmas, enredos, historias, radio, oído,
dictogloss, puntate, textos reales, examen, mediación, debate, laboratorio,
estrategia, verbos, frases, guías de escritura, mapas, grilla, fórmulas, las
listas del banco (sustantivos, verbos, adjetivos, palabras, falsos amigos, «del
castellano al portugués»), las 700 oraciones con sus respuestas aceptadas y las
5.023 tarjetas del glosario.

**Leído sin cotejar cada una con su pregunta:** las citas que muestran dónde lo
dice el texto.

**Sin leer:** las respuestas alternativas de los ejercicios de práctica (8.443).

**Lo que salió:** la tarjeta de tocar una palabra daba el significado de otra
(*dados* «dar», *pós-graduação* «polvo», *raramente* «raro»; en italiano,
*leggermente* «leer»): regla nueva en `tools/pt/lessico.py`, lista a mano y
`tools/lib/test_glosario_sentido.js`; cuatro notas falsas (*tu* en Río, *por
causa de*, *é mole?*, *copa*); respuestas buenas que no se aceptaban en unas 30
oraciones, y una sin sentido que sí («todo vão ver»); preguntas de cómo se dice
en Portugal que seguían en la semana 46; citas cortadas; opciones buenas que se
notaban por empezar distinto. El idioma y los datos estaban bien.

**Del alumno:** en italiano, *sposare* y *sposarsi con* aparecían los dos como
«casarse con», en cuadros opuestos y sin decir en qué se distinguen. Ahora cada
renglón lo dice, y `tools/lib/check_enredos.js` lo exige siempre que un mismo
castellano tenga dos verbos.

**Se había pasado en la lectura:** en la semana 46, la caza de formas y cuatro
lugares de «leer eligiendo» todavía preguntaban cómo se dice en Portugal.
Aparecieron al buscar lo mismo que en el alemán; ya no están.

## Alemán: lo que no es práctica (26/12)

**Leído entero:** «Lo que se juega» (1 a 52), duelos, claves, «¿Qué notás?»,
porqués, lecturas de las 51 semanas y de los tramos (con las consignas y los
modelos), casos, enigmas, enredos, historias por entregas, radio, oído,
dictogloss, textos reales, leer eligiendo, debate, laboratorio, estrategia,
antes de empezar, preposiciones, verbos, sentido, tropiezos, contrastes, mapas,
fórmulas, guías de escritura con su corrector, textos de la interfaz y las 2.805
tarjetas del glosario.

**Leído sin cotejar cada una con su pregunta:** las citas que muestran dónde lo
dice el texto.

**Sin leer:** las respuestas alternativas de los ejercicios de práctica.

**Lo que salió:** la tarjeta de tocar una palabra daba el significado de otra
(unas 70, a mano en `tools/de/glosario_curso.txt`, y una regla para las
mayúsculas); «Lo que se juega» de la 13 a la 52 en apunte de gramática
(reescrito, `tools/de/claves_semana.py`); un puñado de notas enredadas; tres
ejercicios de la semana 51 que preguntaban cómo se dice en Austria o en Suiza;
una consigna con el verbo mal («überlegt» por «überleg»); un dato falso (el
alemán tiene seis tiempos, no ocho); un modelo que recomendaba octubre y después
decía noviembre; tres citas cortadas en la fecha. Los textos y los datos, muy
bien.

**Lo que ahora se controla solo:** que ninguna cita empiece cortada en una fecha
(`tools/lib/test_porque_propio.js`) y que «leer eligiendo» y la caza de formas no
pregunten de qué país es una palabra (`tools/lib/check_eligiendo.js`).

## Griego: lo que no es práctica (26/12)

**Leído entero:** «Lo que se juega» (1 a 52), duelos, claves, «¿Qué notás?»,
porqués, las lecturas de todas las semanas y las largas de los tramos (con sus
preguntas, consignas y modelos), casos, enigmas, enredos, historias por entregas,
radio, oído, dictogloss, textos reales, leer eligiendo, debate, laboratorio,
estrategia, antes de empezar, preposiciones, verbos, sentido, tropiezos,
contrastes, mapas, fórmulas, las citas que muestran dónde lo dice el texto, el
corrector de textos con sus tareas, las reglas del idioma, los textos de la
interfaz y las tarjetas de tocar una palabra.

**Leído sin cotejar cada una con su pregunta:** las citas.

**Sin leer:** las 4.903 respuestas alternativas de los ejercicios de práctica.

**Lo que salió:** otra vez las tarjetas de tocar una palabra, que daban el
significado de otra (unas 150, a mano en `tools/el/glosario_curso.txt`, y una
regla en `tools/lib/build_glosario_curso.js`). Lo demás, poco: una respuesta
buena que se marcaba mal («παντρεύεται με τον Γιάννη» también se dice); un
porqué que comparaba con *acordarse*, que en griego no va en ese grupo; la δ
explicada con la «d» de «dedo» en lugar de la de «nada»; una clave de *ήπια* y
*πήγα* que no las distinguía; «Το Ελένη» sin comillas; «πόσο χρονών» por
«πόσων χρονών»; una consigna que invitaba a «tu amigo» en una carta a Eleni; dos
citas cortadas a la mitad; y dos avisos del cuaderno de errores en jerga
(«indicativo», «el otro tema del verbo»). Los textos y los datos, muy bien.

**En los cuatro idiomas:** los trozos citados en las correcciones a veces abrían
una comilla que no cerraban. Ahora se emparejan al mostrarlos (`Letture.pares`)
y lo controla `tools/lib/test_porque_propio.js`.
