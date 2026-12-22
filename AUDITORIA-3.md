# Auditoría 3: pedagógica y funcional (v1.56)

Tercera vuelta, sobre la v1.55. Las anteriores jugaron el curso (principiante,
carrera completa); esta buscó lo que esas no podían ver: contenido escrito
después de la última revisión lingüística, preguntas con dos respuestas
correctas y estados que se rompen al interrumpir. No incluye nada de
producción oral.

## Método

- **Lengua**: tres revisiones independientes, solo de lectura, de las 273
  unidades de teoría (reescritas en la v1.52), los 52 textos semanales, los 47
  dictogloss, los 80 duelos y el examen C1. Cada hallazgo se verificó antes de
  aplicarlo.
- **Opciones**: se generaron 2.000 chequeos de lección y las opciones de todos
  los ejercicios de clase cerrada, buscando «errores» que también son italiano
  correcto.
- **Uso**: navegador de 390 × 844, interrumpiendo lecciones y rondas a la mitad.
- **Año simulado**: `tools/sim_carriera.js`, antes y después.

## Errores de funcionamiento

| Qué pasaba | Ahora |
|---|---|
| Retomar una lección interrumpida mostraba «¡Lección NaN de 14 lista!» y daba por hechas sesiones que no se jugaron (en semanas sin partes, la lección entera) | Se guarda la sesión. Una sesión retomada marca una sesión |
| Una ronda retomada perdía su semana: al terminarla no anunciaba la misión ni abría la semana siguiente | Se guardan semana y misiones |
| El jefe repartía por `wk` (primera semana en que un ejercicio *se entiende*) y no por la que lo *enseña*: preposiciones de la semana 9 contaban como semana 1, y la 14 casi no aparecía en el jefe B1 | Cada ejercicio tiene `home`, la semana que lo enseña; todas las de la estación aparecen parejo |
| Los aciertos de repaso mezclados en una ronda sumaban a la semana en curso | Suman a su semana |
| Acertar la segunda vuelta, más fácil, corría la fecha de lo recién fallado y anulaba el repaso de la mañana siguiente | La fecha del error se mantiene |
| *Madrelingua* se alcanzaba en la semana 27 (B1), por xp | El rango va por avance en el curso |
| La cuota semanal podía pedir 400 palabras | Tope de 60 |
| Jefe con 0 % y 0 %: «Van parejas: la regla está» | Lo dice solo desde el 70 % |

## Respuestas correctas marcadas como error

- **Género libre.** «Llegamos tarde» ofrecía *siamo arrivati* y *siamo
  arrivate* y daba por mala una. En 2.000 chequeos había 72 preguntas
  distintas con dos respuestas válidas; quedan 0 reales (4 que marca la
  medición no lo son). Al escribir, *Mi sono raffreddata* o *Sono andata al mare con
  degli amici* se rechazaban.
- **Sinónimos y equivalentes.** *Non è affatto vero* contaba como error; también
  *però* por *ma*, *in lana*, *dietro a te*, *non c'è niente in giro*,
  *a casa / in casa*, *ha / è piovuto*.
- **Opciones sin sentido.** En «compra___ tre» se ofrecía *voi, tu, io*; en
  «pe___e», *allo, che, dal*. Ahora son letras o pronombres. Las respuestas de
  una letra (*a*) no tenían versión de reconocimiento.
- **Cacerías.** En 20 textos se marcaba mal una palabra correcta o se exigía
  una que no correspondía.

## Teoría corregida

Unos 45 pasajes. Los que hacían cometer errores: *smetterla* y *piantarla* con
*essere* (van con *avere*); *-co/-go* siempre con *h* en el superlativo
(*simpaticissimo*); *essere* como único irregular del congiuntivo imperfetto y
del passato remoto (faltaban *dare* y *stare*); *il quale* como reemplazo libre
de *che*; «*avere*: todo lo demás» sin *stare* ni *rimanere*; *guardare che* +
indicativo; el gerundio sin excepción de sujeto propio; *volevo che sarebbe
venuto*; plurales en *-go* esdrújulos; *si accomodi* = «póngase cómodo».

También: cuatro afirmaciones vero / falso con la respuesta equivocada o
discutible, once duelos cuya pista no decidía, y un dictogloss que enseñaba
al revés el falso amigo *imbarazzata*.

## Mejoras nuevas

1. **Oggi empieza por el próximo paso**: el percorso arriba, los hábitos debajo.
2. **Dónde repasar** después del jefe, con las semanas y la práctica a un toque.
3. **Tiempo de respuesta** en el repaso: correcto pero lento vuelve antes.
4. **Velocidad de lectura** y relectura.
5. **Fuori dalla app**: input propio, contado.
6. **Aviso de copia** mensual: el progreso vive solo en el teléfono.
7. Pedir pista o mirar el texto de una escucha ya no cuenta como recordar solo.
8. Teclado en la computadora (1 a 6 y Enter) y respuestas anunciadas a lectores
   de pantalla.

## El año simulado

La simulación tiene azar: rangos de varias corridas por versión.

| | v1.55 | v1.56 |
|---|---|---|
| Horas en 364 días | 122 a 124 | 122 a 126 |
| Cola de repaso máxima | 437 a 523 | 467 a 606 |
| Cola al final | 13 a 43 | 31 a 59 |
| Ejercicios nunca vistos | 498 a 550 | 406 a 574 |
| Jefes aprobados · errores de ejecución | 4 · 0 | 4 · 0 |

La carga no cambia de forma clara. Lo que cambia es qué pregunta el jefe y qué
se da por correcto.

## Lo que queda

- **Prueba de ubicación** (PROPUESTAS, punto 4): lo único grande pendiente. Sirve
  si alguien empieza sabiendo italiano.
- **Primero vos** antes de la corrección con IA (punto 10).
- Los 400 a 570 ejercicios que la simulación nunca ve, de las semanas con más material.
