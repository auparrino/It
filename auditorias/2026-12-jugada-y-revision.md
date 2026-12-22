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
- **Contenido**: nueve lectores independientes, sin ver las conclusiones de
  los otros, leyeron enteros los bloques nuevos o cambiados del italiano desde
  la v1.55, todas las lecturas del italiano y del portugués, todas las lecciones
  del portugués y del alemán, y los ejercicios de las semanas 1 a 30 de
  portugués y alemán. El italiano viejo ya había tenido tres lectores. El griego
  se había revisado semana por semana en la v3.33 y **no** se releyó. Tampoco los
  ejercicios de las semanas 31 a 52 ni, en italiano, los ejercicios sueltos.
- **Manuales e investigación**: entero, *What do you need to know to learn a
  foreign language?* de Paul Nation
  ([PDF, 2014](https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/foreign-language_1125.pdf)),
  la guía para quien estudia solo; del estudio de PNAS, los resultados; de los
  demás, el resumen. Los manuales de curso de portugués y alemán ya se habían
  comparado en octubre (`2026-10-*-revision.md`).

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

### 4. Lo que salió del manual de Nation

La app ya hacía casi todo lo que propone para quien estudia solo: las cuatro
partes en equilibrio, tarjetas espaciadas, palabra clave, relectura, dictado,
leer escuchando, escribir sobre lo leído. Faltaban tres cosas:

- **Acordarse antes de buscar.** «Si ya la buscaste antes, dedicá unos segundos
  a recordarla»: ver palabra y significado juntos no es recordar. Al tocar una
  palabra que ya buscaste otro día, la app primero te pregunta; otro toque la
  muestra. (`lookUp`)
- **Las parecidas, separadas.** Aprender juntas *schenken / schmecken* o
  *deferir / indeferir* hace que se mezclen. En la misma ronda ya no entran dos
  palabras nuevas de forma parecida. Había 49 pares en los cuatro idiomas.
  (`apart`, `docs/js/drills.js`) Las de sentido parecido no se separan: ahí los
  estudios se contradicen.
- **Otra oración cada vez.** «Repasar leyendo» prefiere un texto distinto del
  que ya usaste con esas palabras.

No se tomaron la lectura contra el reloj como hábito ni las charlas grabadas:
el alumno pidió nada de rapidez y nada de hablar.

## El contenido: qué se corrigió

Los lectores marcaron 272 puntos y casi todos se confirmaron y aplicaron:
algunos con otro arreglo que el propuesto.

- **Reglas demasiado absolutas**, con un contraejemplo de todos los días: «los
  *-ieren* son todos regulares» (*verlieren → verloren*), «donde el castellano no
  pone nada va *di*» (*riesco a*), «los *-anos* van a *-ãos*» (*verão → verões*),
  «cosas: *-ghi*» (*asparagi*), «de + medio, menos a pé» (*a cavalo*), «el
  futuro sale de quitar *-ram*» (es *-am*).
- **Respuestas correctas que se marcaban mal**: *Ich kenne seine Nummer nicht*,
  *Es freut mich, dass…*, *O ladrão foi detido*, *Espera até ele chegar*.
- **Huecos sin pista de tiempo**: «Eu ___ (comer) açaí todo dia» admitía *como* y
  *comia*. Una veintena en portugués y el discurso indirecto en alemán.
- **Cazas de formas** que no contaban formas que sí estaban en el texto (unas
  60). En las muy largas, lo agregado vale si se toca y no se exige.
- **Datos**: en 1808 llegó a Río el príncipe regente, no el rey; el banco Médici
  tuvo sucursales después de 1430; las italianas ya habían votado en marzo de
  1946; Zimbabue no es lusófono; el seguro de accidentes de Bismarck lo pagaban
  los patrones; antes de Lutero ya había Biblias en alemán.
- **Falsos amigos en los glosarios**: *entro un anno* no es «dentro de un año»;
  *anagrafe* no es el registro civil; *estranha* no es «extraña».

Los textos cambiados suenan con la voz del teléfono hasta volver a grabarlos.

## Lo que la investigación no respalda, o que ya se descartó

- Leer y escuchar a la vez no mostró una ventaja clara sobre solo leer para
  aprender palabras. El karaoke queda como opción, no como consejo.
- La «segunda ola» de Assimil (volver a traducir lecciones viejas) casi no
  tiene estudios; la app ya tiene la traducción inversa.
- No se agregó nada de rapidez, rachas, premios ni «Fuera de la app».

## Lo que sigue, por efecto sobre costo

1. **Una historia por entregas** (C3 de la auditoría anterior): hecha en la v3.35. Un episodio por
   día que corta en un punto de intriga. Es lo que más promete y es contenido.
2. **Los ejercicios de las semanas 31 a 52** de portugués y alemán, y los
   sueltos del italiano, con la misma lectura.
3. **Repasar leyendo con gramática**: hoy lleva palabras, no reglas.
4. **Medir**: una copia nueva de cada idioma dice si esto cambió los días de
   estudio y los repasos hechos. Sin eso, el efecto es una apuesta razonada.

## v3.35: las mejoras que seguían, hechas

El alumno pidió hacer todas las de la lista, y agregó una: no se entendía si lo
que decía la voz era una pregunta o una afirmación.

- **Una historia por entregas, en los cuatro idiomas.** Hechos reales, diez
  episodios, uno por día: Giordano Bruno, Canudos, Georg Elser, Lambrakis. Cada
  una la escribió un autor y la corrigió otro que no la había escrito; los hechos
  discutidos se cuentan como discutidos. Lo que se encontró al revisar: gestos y
  adjetivos inventados, un porcentaje electoral de otra fecha (1894: votó el 2 %
  de la población, no el 5,6), una idea mal atribuida a Averroes.
- **Alemán: 39 lecturas nuevas**, semanas 14 a 52 (antes había 12, hasta la 13):
  sociología (Simmel, Weber, Elias, Jahoda, Beck, Tönnies), filosofía, historia y
  política, con segunda lectura.
- **«¿Por qué va así?»**: 510 preguntas de gramática sobre palabras de las
  lecturas de las semanas 1 a 26, dentro de «Repasar leyendo».
- **Lo que buscás dos veces** se puede sumar al repaso.
- **Ejercicios revisados**: los que faltaban (portugués y alemán, semanas 31 a
  52; italiano, todos). Un lector marcó 548 puntos y otro docente verificó cada
  uno antes de aplicarlo: unos 500 se aplicaron; los demás ya estaban resueltos o
  no se sostenían.
- **Voces.** El griego se regrabó con una voz más clara: un reconocedor de voz le
  entiende 32 de 38 palabras, contra 18 de 38 a la anterior.
- **Las preguntas suenan a pregunta** (`tools/audio/melodia.py`). Medido: en casi
  todas las voces la pregunta de sí o no terminaba igual que la afirmación. Con
  frases que se escriben igual, el reconocedor oía pregunta en 2 de 8 en italiano
  y en 1 de 8 en portugués; ahora, en 7 y en 5, y ninguna afirmación de más en
  portugués. En griego el reconocedor no distingue preguntas por el tono ni con
  una subida exagerada, así que no sirve de prueba: ahí el tono se controló con
  las mediciones y con lo que describen los estudios (Arvaniti, Ladd y Mennen
  2006). **Nadie nativo lo escuchó todavía.** Las preguntas de italiano y
  portugués, que decía el teléfono, ahora también están grabadas.

**Queda**: escuchar las preguntas griegas con un hablante; medir con una copia
nueva si la historia hace volver; una segunda historia por idioma si engancha.

## v3.36: cinco mejoras más y los duelos que faltaban

- **Segunda historia por entregas**, veinte episodios por idioma. La segunda
  lectura, de otro que no la escribió, sacó gestos y frases inventados y corrigió
  hechos (Velia Matteotti no viajó en el tren del féretro; fue Nise quien aplicó
  la insulina que después rechazó; Schlick no murió en el acto). Lo que los
  historiadores discuten se cuenta como discutido.
- **Para discutir**: cuatro dilemas por idioma, por escrito.
- **Un texto de verdad por mes**: 48 párrafos literales de Wikipedia, comprobados
  palabra por palabra contra el artículo.
- **Para escuchar**: todas las lecturas grabadas y seguidas.
- **Duelos**: alemán de 8 a 29 y griego de 0 a 26, con el peso en los casos y el
  aspecto. El alumno dijo que elegir entre formas parecidas es lo que más le
  sirve, y era lo que faltaba justo en esos dos idiomas. La segunda lectura cambió
  83 oraciones, casi todas porque la otra forma también se podía aceptar.
- **Voces**: hombre en italiano y mujer en portugués pasan a Kokoro-82M, y también
  quien lee las lecturas en esos dos idiomas. Medido con un reconocedor sobre las
  mismas lecturas: 98 y 99 % de las palabras, contra 93 % de las anteriores.

**Sin verificar**: ningún nativo leyó los textos ni escuchó las voces; varios
datos menudos de las historias salen de una sola fuente; algunas ideas de autores
se revisaron de memoria; la escucha con la pantalla apagada no se probó en un
teléfono; la corrección del dilema con IA no se probó con una clave real.

### Las preguntas, otra vez (3.36)

El alumno, con la 3.35 publicada: «no hay suficiente entonación, no se entiende si es pregunta o afirmación». Dos causas:

- **El teléfono seguía con los audios viejos.** Cada grabación se guarda para siempre la primera vez que suena, y las 2265 que la 3.35 regrabó tenían el mismo nombre. Ahora cada una lleva su versión en la dirección (`AUDIO_DATA.rev`, `?v=`): si cambia, se baja la nueva, y sin red sirve la que haya. `test_audio.js` controla que la versión esté al día.
- **La subida era corta.** Se aceptaban 4 semitonos, y en portugués y griego el final caía tan abajo como en una afirmación. Ahora una pregunta de sí o no sube al menos 8,5, su final dura un cuarto más y la caída del griego se queda arriba de la voz media. En portugués, con la caída propia del brasileño, el alumno seguía sin distinguirla: ahora la voz se queda arriba hasta el final. Una afirmación que termina alta también se corrige.

Es una melodía más marcada que la de un hablante tranquilo, a propósito: primero hay que entender qué es. La última palabra la tiene el oído del alumno.
