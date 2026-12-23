# Auditoría jugada: contenidos y jugabilidad (diciembre de 2026, 4.0 → 4.1)

El alumno tocó «sud» en una lectura y la app le preguntó «vota / bota», sin decir
cuántas preguntas eran ni cuándo terminaba. Pidió dos cosas: que los ejercicios
sean «realmente exigentes» y que haya «un plan en cuanto a los ejercicios»; y
después, una auditoría real, jugando como un aprendiz.

## Cómo se hizo

Cuatro recorridos en el navegador, uno por idioma, tocando la pantalla como el
alumno (un adulto que aprende para leer y entender): la semana 1 entera, una de
A2, una de B1, un vistazo a C1 y la Biblioteca. Más el conteo de todas las
sesiones de las 52 semanas (`tools/audit/exigencia.js`).

## Lo que se encontró, por gravedad

| Qué | Cuánto | Arreglo |
|---|---|---|
| La respuesta buena era siempre el primer botón en los ejercicios escritos a mano | 4.199 de 4.310 | `Drills.mixOptions` al empezar la ronda; prueba en `test_exigencia.js` |
| Después de tocar una palabra, un globo invisible tapaba la parte baja: «Terminé» no andaba y se abría sola la ficha con «vota / bota» | los cuatro idiomas | `css/app.css`, `.glossbox.on.has-ref` |
| Opciones que arma la app: palabras inventadas, en castellano o sin la tilde | la mitad de los ejercicios pasados a elegir | `rivales.js`: solo formas que existen y compiten |
| La persona del verbo con el sujeto a la vista | 163 de 947 en portugués | mismo sujeto, otro tiempo o modo |
| La ficha de una palabra preguntaba sobre otra y no terminaba | todas | hasta tres preguntas sobre esa palabra, con final |
| Chequeos de lección «Completá la tabla»: dos buenas, pares falsos (*das Glück → la desgracia*), la respuesta en el encabezado | 1.700 de 2.535 eran de tabla | primero las preguntas escritas a mano y el hueco en una oración; la tabla, con filtros |
| La semana obligaba entre 11 y 23 cosas, y lo mejor era opcional | todas las semanas | lecciones, palabras, práctica en tres rondas, duelo, lectura y Dominala (20); el resto, opcional |
| El total de la ronda crecía con cada error | todas | total fijo; hasta tres para revisar, al final |
| La corrección daba una regla general falsa y tapaba el porqué del ejercicio | duelos y elegir | el porqué propio va primero |
| El repaso preguntaba el argumento de lecturas viejas | todas | ya no vuelven |
| «Leer eligiendo» preguntaba casi solo el artículo | 578 de 578 en portugués | lugares escritos a mano con la gramática de la semana (`eligiendo_data.js`) |
| En los libros de italiano y portugués las palabras difíciles no tenían significado; los de portugués, sin tildes | 84.000 y 73.000 palabras | glosario de los libros; `Orto.tildes` |

## Lo que funciona y no hay que tocar

Las explicaciones de las lecciones, las lecturas y las historias, las fichas de
preposiciones, «La misma frase, otro sentido», los duelos y las opciones
escritas a mano de B1 a C1.
