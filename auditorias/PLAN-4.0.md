# La 4.0: el mismo contenido, en un solo camino

Lo que pidió el alumno (diciembre de 2026), en sus palabras:

- El camino con estructura, tipo Duolingo, le sirve: que haya un orden.
- Le sirven mucho los ejercicios de elegir entre formas parecidas: el caso en
  alemán o griego, el verbo.
- **Que esté todo**: «que contenga toda la info y contenidos, ordenado a lo
  sumo». No se saca ningún contenido ni ningún modo.
- **Un rediseño estético completo**: «que mantenga la estética que me gusta en
  cada idioma, pero mejorada totalmente».

## Cómo queda

1. **El camino.** Los pasos de la semana en orden: lección, práctica, duelo,
   episodio de la historia, repaso leyendo, escucha, dilema, jefe. Siempre se ve
   cuál sigue. Una semana sin duelo propio trae uno anterior que haya costado.
2. **La semana.** Lo principal a la vista y, debajo, «todo lo de esta semana»:
   cada lección, lectura, gimnasio, escucha y ejercicio que le toca.
3. **La biblioteca.** El mismo contenido entero, buscable por tema.
4. **Cada cuatro semanas**, el texto real del mes: cuánto se entiende.

## El rediseño

- Cada idioma conserva su mundo (ver la tabla de estéticas del README): los
  colores, el paisaje y los adornos se reconocen al abrirlo. Lo que cambia es
  cómo está hecho, no de qué trata. El alemán es Baviera y Múnich, celeste y
  blanco: lo pidió el alumno.
- Se rehace todo lo demás: jerarquía de cada pantalla, tipografía, espacios,
  botones, tarjetas, el dibujo del camino, los íconos, las animaciones y el modo
  oscuro.
- Una sola estructura para los cuatro idiomas; el tema solo cambia los tokens y
  las ilustraciones (`docs/lang/<código>/theme.css`).
- Se lee cómodo en el teléfono y en la computadora, con contraste suficiente de
  día y de noche, y respeta «menos movimiento».
- La muestra está en `auditorias/muestra-4.0/` (servir la raíz del repo y abrir
  `auditorias/muestra-4.0/index.html?l=de&n=0&s=cam`; `n=1` es de noche; `s`:
  `cam`, `ej` o `leer`). Cada camino es de su lugar: escalera de azulejos
  (Amalfi), calçadão (Río), Maibaum celeste y blanco (Baviera), empedrado
  encalado (las islas).

## Mejoras de funcionamiento

Las pidió el alumno junto con el rediseño («por ejemplo en el alemán, el colorear
el género»).

1. **El género con color en toda la app**, en alemán y también en griego: hoy
   solo está en alemán, en las lecciones, las palabras de la semana y la
   corrección (`genderPaint`). Pasa a las lecturas, las historias y los duelos,
   siempre los mismos tres colores y con una forma (cuadrado, círculo,
   triángulo) para no depender del color. Nunca antes de contestar si delata la
   respuesta. Se apaga con un botón.
2. **Lo mismo con lo que más se confunde en italiano y portugués**: los dos
   pasados (lo que pasó y terminó, lo que venía pasando).
3. **Tocar una palabra** al leer dice qué es, su género y por qué está en ese
   caso, y se puede guardar.
4. **La corrección en una línea**, con «Ver más» para el resto.
5. **Los duelos vuelven por confusión**: el par que más se falla es el que más
   aparece en el camino.

Aprobadas después («todas acá»):

6. **Leer eligiendo.** En una lectura, cada dos o tres líneas una palabra con
   dos opciones; al elegir, se pinta y dice por qué. Solo donde la oración a la
   vista decide: si las dos formas son posibles, no se pregunta.
7. **La misma frase, otro sentido.** Dos frases casi iguales y una situación:
   cuál va (in die / in der Schule; sapevo / ho saputo; era / foi).
8. **Quién hace qué, con color** (alemán y griego): además del género, la
   función: quién lo hace, qué recibe la acción, a quién.
9. **Dibujos de las preposiciones** en alemán y griego (ya están en italiano y
   portugués).
10. **Alemán y griego a la par**: radio, dictogloss y escuchas, práctica de
    verbos y libros.

Preposiciones y contracciones (sul, às, im, στον), en los cuatro idiomas:

11. **Fusionar piezas**: su + il → sul, y al revés: de qué está hecha nella.
12. **Las contracciones a la vista** al leer: se toca y se abre (sul = su + il).
13. **¿Se juntan o no?**: nel pero con il; no pero em um; im pero in dem Haus, das…
14. **La crase en dos toques** (portugués): ¿pide a?, ¿lleva a? Contra a, as y há.
15. **La preposición que pide el verbo**: pensare a, gostar de, warten auf.
16. **La preposición que pide el lugar**: in Italia, a Roma, dal medico; nach, zu, in.
17. **Una ficha por preposición**: «con qué se usan, cuándo y demás, porque si no
    siento que no las aprendí». La idea de fondo, los usos con ejemplos, los
    verbos y expresiones que la piden, con qué artículos se junta y la trampa del
    castellano; al final, preguntas que dicen qué uso era. Primero se explica y
    después se elige: los puntos 11 a 16 llevan siempre a su ficha.

Descartadas por el alumno (diciembre de 2026): ver todas las formas al tocar un
sustantivo, la pantalla de pares confundidos, los libros con color, las palabras
buscadas marcadas en otros textos, «mostrame otro igual» y elegir por tema.

## Orden de trabajo

1. Publicar la 3.36.
2. Diseño de muestra: el camino y un ejercicio, en los cuatro idiomas, de día y
   de noche. **El alumno los aprueba antes de seguir.**
3. El camino y la semana.
4. El resto de las pantallas con el diseño nuevo.
5. La biblioteca buscable.
6. La prueba de que todo sigue accesible, todas las demás, y publicar con su
   visto bueno.

## Condiciones

- El orden de la gramática y el progreso guardado no cambian.
- Una prueba compara contra la versión anterior: todo contenido y todo modo que
  hoy se puede abrir se tiene que poder abrir en la 4.0.
- Va después de la 3.36, que trae las piezas que faltan.
