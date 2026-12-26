# Qué falta para emparejar los cuatro idiomas (26/12/2026)

Medido sobre `docs/lang/` (lo que ve el alumno), no sobre los planes.

| | Italiano | Portugués | Alemán | Griego |
|---|---|---|---|---|
| Bloques de explicación | 442 | 420 | 456 | 419 |
| Bloques con su «¿Por qué?» | 107 | 60 | 44 | 45 |
| Ejercicios (por semana, promedio) | 110 | 87 | 74 | 53 |
| Lecturas del curso | 156 | 142 | 63 | 112 |
| Palabras para leer, semanas 1 a 26 | 7.600 | 9.800 | 3.600 | 6.500 |
| Palabras para leer, semanas 27 a 52 | 22.900 | 25.100 | 13.100 | 21.800 |
| Textos propios para escribir (1 a 52, con los tramos) | 72 | 73 | 50 | 50 |
| Prueba de cada etapa (13, 26, 39, 52) | sí | sí | **no** | **no** |
| Examen C1 completo, tres versiones | sí | sí | **no** | **no** |
| Oraciones sueltas para traducir (banco) | 864 | 700 | **0** | **0** |
| Escenas de frases de todos los días | 21 | 32 | **0** | **0** |
| Escucha larga (27 a 51) | sí | sí | **no** | **no** |
| Mediación («contale a tu amiga») | 23 | 23 | **0** | **0** |
| «Suena bien, ¿pero se dice?» | 60 | 50 | **0** | **0** |
| Historia, filosofía y política | 21 | 21 | **0** | **0** |
| Variaciones de una frase | 29 | 28 | **0** | **0** |
| Fichas de cosas de afuera | 47 | 47 | **0** | **0** |
| Opción mala con su propia explicación (además de la nota) | 97 % | 96 % | 60 % | 67 % |
| Respuestas alternativas sin leer | 1.655 (solo orden) | 8.443 | 5.389 | 4.903 |

Parejos: explicaciones, duelos (60, 60, 78, 69), claves, casos, enigmas, historias
por entregas, radio (19), textos reales (12), verbos (50 a 66), dictogloss.

**No se cuenta como falta:** las 13 escenas de trabajo, que solo tiene el
italiano (el alumno no quiere un curso de trabajo); la crase, propia del
portugués; las cadenas de casos, propias del alemán y del griego.

## Orden propuesto

1. **Prueba de etapa y examen C1** en alemán y griego: cada semana tiene su
   «Dominala», pero nada junta las trece de una etapa, y la 52 es un repaso.
2. **Que cada opción mala diga por qué**, en alemán y griego (60 y 67 %).
3. **Leer** en alemán: una segunda lectura corta por semana, como el griego.
4. **Practicar** en griego y alemán: oraciones para traducir y frases de todos
   los días, que son lo que más ejercicios suma.
5. **Escucha larga y mediación** en los dos.
6. **«¿Por qué?»** en portugués, alemán y griego.
7. Lo opcional: ideas, «¿se dice?», variaciones, fichas de afuera.
8. Leer las respuestas alternativas de portugués, alemán y griego.

## Encontrado al medir

`el51-031` (griego, semana 51): elegir una opción equivocada rompía la
corrección, porque las opciones son signos («·», «;»). Corregido;
`tools/lib/test_tropiezos.js` prueba ahora todas las opciones malas de los cuatro.

## Hecho después de medir

- **Pruebas de etapa y examen C1** en alemán y griego (tres versiones cada uno).
- **Alemán, ejercicios:** las 52 semanas tienen 110 o más (el promedio era 74).
  Son 2.084 nuevos, en `tools/de/practica/wNN.txt`, uno por renglón, cada
  uno con el porqué de esa oración. Lo propio del alemán va primero: las
  subordinadas (*dass, weil, wenn, als, ob, damit, obwohl, nachdem*, los
  relativos), el verbo que se parte, los casos y las terminaciones.
- **Alemán, lecturas:** una segunda por semana, de la 2 a la 52 (51 textos de la
  vida diaria, con preguntas, citas, «antes de leer» y «leer eligiendo»).
- **Cómo se controló:** el build (vocabulario y gramática de la semana),
  LanguageTool en cada respuesta aceptada, un analizador que mira que el verbo
  cierre la subordinada, un control de que las opciones malas existan, y dos
  lecturas completas hechas por un revisor aparte, que no era el que escribió.
  El revisor de los ejercicios marcó unos 130 renglones y el de las lecturas
  unos 50 lugares; está todo corregido.
- De paso: «das ist mir wurst» va con minúscula (Duden); el curso lo tenía con
  mayúscula.
- **Portugués, ejercicios:** las 52 semanas tienen 110 o más. Son 1.897 nuevos,
  en `tools/pt/practica/`. Lo propio del portugués va primero: *na, pelo, à*, el
  futuro del subjuntivo (*quando eu for*), el infinitivo con persona (*para eles
  lerem*), *tenho ido* y *fui*, *todo* y *tudo*, los falsos amigos, los géneros
  que cambian y lo que se habla frente a lo que se escribe. El revisor aparte
  marcó 141 renglones de 2.352; están corregidos. De paso se suavizaron tres
  reglas de lecciones que eran más tajantes que el idioma: *outro* sin *um*
  (semana 20) y *acredito que* con el verbo sin cambiar (28 y 47).
- **Griego, ejercicios:** las 52 semanas tienen 110 o más (el promedio era 53).
  Son 3.001 nuevos, en `tools/el/practica/`. Lo propio del griego va
  primero: *θα γράφω* y *θα γράψω*, los acentos, los casos, las palabritas
  *μου, σου, το* y dónde van, las letras que suenan igual. El revisor aparte
  leyó las 52 semanas en cuatro tandas y marcó 233 renglones; están corregidos.
- **Griego, variantes:** la práctica acepta ahora las mismas variantes que el
  resto del curso (*δε/δεν, τη/την, χτες/χθες, μιλάω/μιλώ…*).

- **Italiano, ejercicios:** también las 52 semanas tienen 110 o más (45 tenían
  menos: la 47, 67). Son 698 nuevos, en `tools/it/practica/`; el resto son
  ejercicios del libro que ya estaban, revisados, y quedaban de repaso por el
  tope de 90 por semana, que ahora es de 110. El revisor aparte leyó los nuevos
  enteros y marcó 38 renglones; están corregidos.
- **Seguir con el mismo bloque:** al terminar una ronda, diez más del bloque que
  tocó, con cuántos quedan sin hacer (`docs/js/bloques.js`), en los cuatro.

- **Taller, lo propio de cada idioma con su tipo de ejercicio**
  (`docs/js/taller.js`): tocar el lugar de una palabra en la oración, tocar la
  sílaba más fuerte, y la frase que crece vuelta por vuelta. Dos entran en la
  ronda de elegir y uno en la de mezclar; el resto está en el camino.

  | | Lugar | Fuerza | Frases que crecen | Qué se eligió |
  |---|---|---|---|---|
  | Alemán | 59 | 18 | 17 | el verbo en la subordinada, el prefijo que se separa, *nicht* |
  | Italiano | 40 | 18 | 14 | *lo, ne, ci*, *cui*, *il mio*; tres sílabas atrás; *credo che*, *se avessi* |
  | Portugués | 30 | 16 | 12 | *me, te*; palabras iguales con otra fuerza; *quando eu for*, *para eles lerem* |
  | Griego | 26 | 21 | 12 | *μου, το* con *δεν, θα, να*; el acento que se corre; una vez o seguido |

## Cómo quedaron (26/12, después de lo anterior)

| | Italiano | Portugués | Alemán | Griego |
|---|---|---|---|---|
| Ejercicios por semana, promedio | 131 | 124 | 114 | 111 |
| La semana con menos | 110 | 110 | 110 | 110 |
| Lecturas | 156 | 142 | 114 | 112 |
| Palabras para leer, 1 a 26 | 7.400 | 9.500 | 6.900 | 6.300 |
| Palabras para leer, 27 a 52 | 22.600 | 24.700 | 19.100 | 21.400 |
| Prueba de cada etapa y examen C1 | sí | sí | sí | sí |

## Sigue

1. En alemán y griego no existen todavía: el banco de oraciones para traducir,
   las frases de todos los días, la escucha larga, la mediación, «¿se dice?»,
   las ideas, las variaciones y las fichas de afuera.
2. Que cada opción mala tenga su propia explicación en alemán y griego, y más
   «¿Por qué?» en portugués, alemán y griego.
