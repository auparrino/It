# Diciembre 2026, segunda pasada: jugada como un alumno y revisión del italiano (v3.33 → v3.34)

Pedido del alumno: auditoría pedagógica y funcional, jugar la app como una
persona, leer sobre técnicas de aprendizaje, y mejorar lo que enganche y haga
aprender mejor. Nada de hablar. En el camino pidió que la corrección de cada
ejercicio, «muy útil, pero muy extensa», se pueda condensar.

## Qué se hizo y cuánto vale

- **Jugar**: Chromium a 390 px. La primera sesión en los cuatro idiomas (90
  pasos cada una, fallando una de cada cuatro) y la vuelta de un alumno en la
  semana 7 con unas 300 fichas vencidas y 8 días sin entrar, que es como
  estaban las copias reales de noviembre. No hay copias nuevas.
- **Italiano**: tres revisores independientes leyeron la teoría, los 52 textos
  semanales, los 47 dictogloss, los duelos y el examen **de una versión vieja
  (v1.55)**. Se aplicó solo lo que seguía igual en la v3.33. Lo escrito después
  en italiano, y todo el portugués, el alemán y el griego, **no** se releyó.
- **Investigación**: búsquedas y resúmenes, no los textos completos.

## Fallas encontradas y corregidas

| Qué pasaba | Dónde se veía |
|---|---|
| Retomar una lección cortada daba «¡Lección NaN de 12 lista!» y por hechas todas las sesiones de su parte. La app ofrece cortar, así que pasaba seguido | los cuatro |
| Dos respuestas correctas y una marcada mal: «Llegamos tarde» → *siamo arrivati / arrivate*; *però* por *ma*, *affatto* por *mica*, *a / in casa*; *porém* por *contudo*, *jamais* por *nunca* | italiano, portugués |
| Al escribir, *Mi sono raffreddata* o *sarei rimasta a casa* contaban como error | italiano |
| Opciones sin sentido en huecos dentro de una palabra: «compra___» → *voi, tu, io*; «___schmerzen» → *Hab, tut, fühlt* | italiano, alemán |
| Chequeos con la respuesta a la vista (*figlio, aglio → gli*) o con otra opción también cierta («vocal larga» junto a «vocal larga; la h no suena») | los cuatro |
| «Copiá con el teclado griego» llegaba como opción múltiple | griego |
| Asteriscos crudos en las consignas de los chequeos: «¿Qué significa \*das Gift\*?» | alemán, griego |
| La hoja que pregunta una palabra «por el contexto» tapaba el contexto | los cuatro |
| Un acierto en la vuelta fácil corría la fecha de lo recién fallado | los cuatro |
| Con 0 % y 0 % en el jefe: «Van parejas: la regla está» | los cuatro |
| `smoke_correccion.js` no pasaba en `main` | pruebas |

Contenido italiano: 33 bloques de teoría (el superlativo *simpaticissimo*;
*stare* y *rimanere* con *essere*; *volevo che venisse*; *il quale*;
*guardare che*; plurales en *-go*), 20 cazas de formas que marcaban mal
palabras correctas, 3 vero / falso, 10 duelos cuya pista no decidía y 2
dictogloss.

## Mejoras

### 1. La corrección, breve

En un celular de 844 px ocupaba 460 px al acertar y casi 600 al fallar, con
hasta nueve bloques. Ahora muestra el veredicto, la respuesta, lo que
escribiste y **una línea con el porqué**: 290 y 345 px, la mitad de las
palabras. «Ver más» abre todo lo de antes. En el perfil, o desde la misma
hoja, se puede pedir siempre completa. (`condense`, `docs/js/app.js`)

### 2. Repasar leyendo

El alumno dijo que lo aleja ejercitar y lo trae leer, y su repaso casi no se
hacía. Ahora, si un texto abierto junta cuatro o más palabras vencidas, el
repaso del día se ofrece **dentro de ese texto**: las palabras van marcadas,
primero hay que acordarse y después se ve la ficha. En la semana 7 hay entre 7
y 10 por texto en los cuatro idiomas. Las fichas siguen al lado.
(`docs/js/repasoleer.js`)

- Recordar una palabra en **oraciones distintas** enseña más que en la misma:
  seis experimentos con vocabulario extranjero, más con repaso espaciado
  ([Butowska-Buczyńska y otros 2024, PNAS](https://pmc.ncbi.nlm.nih.gov/articles/PMC11536137/)).
  Los participantes creían lo contrario: puede sentirse menos eficaz.
- Dentro de un cuento, recordar la palabra y deducirla de un contexto claro
  sirvieron parecido, y las dos más que no encontrarla
  ([van den Broek y otros 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9285746/)).
  Por eso la hoja muestra la oración entera.
- Elegir entre tres es más fácil que escribir: el acierto cuenta como «Hard».

### 3. Volver sin deuda

Tras tres días o más había cinco comienzos en pantalla y «Tenés 344
atrasadas». Ahora hay uno: el texto corto con tus palabras. Hecho ese repaso,
la pantalla no pide otro.

## Lo que la investigación no respalda, o que ya se descartó

- Leer y escuchar a la vez no mostró una ventaja clara sobre solo leer para
  aprender palabras. El karaoke queda como opción, no como consejo.
- La «segunda ola» de Assimil (volver a traducir lecciones viejas) casi no
  tiene estudios; la app ya tiene la traducción inversa.
- No se agregó nada de rapidez, rachas, premios ni «Fuera de la app».

## Lo que sigue, por efecto sobre costo

1. **Una historia por entregas** (C3 de la auditoría anterior): un episodio por
   día que corta en un punto de intriga. Es lo que más promete y es contenido.
2. **Portugués, alemán y griego**: la misma lectura independiente que se hizo
   acá con el italiano.
3. **Repasar leyendo con gramática**: hoy lleva palabras, no reglas.
4. **Medir**: una copia nueva de cada idioma dice si esto cambió los días de
   estudio y los repasos hechos. Sin eso, el efecto es una apuesta razonada.
