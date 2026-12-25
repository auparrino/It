# Traspaso: seguir mejorando la app

Para la sesión que sigue, que arranca sin haber visto nada de lo anterior. Leé esto entero, después `CLAUDE.md`
(las normas mandan) y las secciones 4.0 a 4.4 de `ARQUITECTURA.md`.

## Dónde quedó (24 de diciembre de 2026)

- **La 4.4 está publicada** (PR 108), con la 4.3 adentro: el dueño la aprobó el 24. Se abrió la app publicada en los cuatro idiomas y un
  perfil de la 4.2 pasa entero a la 4.4.
- Para la próxima publicación: preguntarle, traer `main`, `node tools/lib/correr.js` (dos minutos), `sim_carriera.js`, **todas** las
  `smoke_*.js` que corre `.github/workflows/test.yml` (`smoke_browser.js` acá solo puede fallar por Wikimedia: lo demás que marque es
  cierto) y los cuatro trabajos de GitHub en verde.
- Escribe desde el celular. Le gustaron los enigmas y las claves. Cuidado con el gasto: esta sesión usó muchos ayudantes; con lo que hay
  escrito alcanza para seguir de a poco.

## La 5.0, en la rama (sin publicar)

La evaluación de cada idioma, con números, en `2026-12-version-5.0.md`. Lo que hay que saber para tocarla:

- **Tramo del alemán y del griego**: `tools/{de,el}/tramo/w*.json` (doce semanas con `lettura`, doce con `fuente: "w-NN"`: la tarea sale de la lectura de esa semana), `generi.json`, `fichas.json`; `node tools/lib/build_tramo.js de el`. Sin `ascolto`. Las citas de cada pregunta, en `citas_data.js`.
- **Corrector común** (`docs/js/corrector.js`): alemán y griego ponen sus tareas y reglas en su `scrivi.js`. Una regla nueva se prueba con `test_corrector.js` (ni una falsa alarma en las lecturas) y `test_corrector_c1.js` (los errores típicos).
- **Del camino**: la lectura larga desde la 27 y un texto propio desde la 5 (`weekPlan`, `lecturaDe`). En una semana ya pasada son optativos.
- **Griego**: `tools/el/reconocer.py` dice qué palabras pasan a «Más palabras».
- **Paisaje**: `ESCENA.etapas` en cada `escena.js`; `Camino.franja` y `Camino.sello` lo reusan.
- **Voces**: `tools/audio/grabar.py` con Supertonic; para retomar una grabación cortada, `--hechos=<segundos unix>`.

## La 4.8, en la rama (sin publicar)

Los cuatro idiomas jugados como un alumno que sabe castellano e inglés y quiere llegar a avanzado (no «idioma de oficina»: eso aclaró el dueño).
Los cuadernos: `2026-12-alumno-{italiano,portugues,aleman,griego}.md`.

- **Lo grave era el vocabulario.** «Más palabras»: un segundo juego por semana que solo se reconoce (`week.mas`; `tools/it/bank/parole_piu.py`,
  `tools/pt/vocab/mais.py`, `tools/de/mehr.py`, `tools/el/parapano.py`): 703, 702, 746 y 227. Es misión obligatoria de la semana en curso y optativa en las
  que ya pasaron. Lo controla `tools/lib/test_mas.js`; `node tools/audit/vocabulario.js it|pt` mide cuántas de las más usadas enseña el camino.
- **Una palabra con artículo se preguntaba sin su ficha** si iba dentro del ejemplo (`withWordIntros`): arreglado en los cuatro.
- **El inglés**: lecciones it 33.8, pt 35.7, de 16.8 y 16.9, el 34.8 (contando desde 0), y falsos amigos en el Lab, ahora también en alemán y griego.
- Unas diecisiete respuestas buenas que se rechazaban.

## La 4.7, publicada (PR 111)

Las 208 semanas jugadas por un jugador automático que toca la pantalla (lecciones, palabras, rondas, duelo, lectura, Dominala), se equivoca una de cada tres
veces, corta una ronda por la mitad y la retoma. Lo que encontró y lo que pidió el dueño:

- **El portugués no pasaba de la semana 12** (y en las 16, 20… 44, ni el griego de la 49): la página de solo leer, en el medio de una parte, se contaba como
  lección sin hacer y «Dominala» no abría. Estaba publicado desde que esas páginas pasaron a ser de leer.
- **Todo error dice por qué** (norma nueva en `CLAUDE.md`). Leer eligiendo se para en el error y al final junta los que se escaparon; los huecos de un texto
  explican la preposición y el artículo por separado (`docs/js/porque_hueco.js`); las 801 afirmaciones verdaderas y los 48 textos reales citan el texto; las
  escuchas muestran dónde lo dice.
- **«🤖 Explicame este error»** en todas las correcciones (`docs/js/explicame.js`), con el lugar para poner la clave ahí mismo.
- **Teclado**: globito, acentos manteniendo la letra, cursor deslizando en la barra, mayúscula fija, ⌫ por palabras, flechas.
- Asteriscos a la vista en 60 textos; «el error es de .»; opciones repetidas en «¿qué te lo dijo?».

## La 4.6, publicada (PR 110)

- **«¿Cuál va?»** (`docs/js/cual.js`, en Consultar): el índice por la palabra castellana de las claves que reparten un sentido (`es: ["quedar", "quedarse"]` en
  `claves_data.js`); se busca, se practica una o todas mezcladas. Una clave nueva que reparta una palabra nuestra lleva su `es`. Control: `tools/lib/test_cual.js`.
- **El «¿Por qué?» ya no adivina** cuando el ejercicio dice su bloque: `topic="lección 11.3"` en italiano y portugués, `bl(9, ch(…))` en las semanas de alemán y griego.
  De 275 ejercicios con lección escrita, 84 abrían otra. Un ejercicio nuevo escrito para un bloque lo dice siempre.
- Cinco lecciones de lo anotado en `2026-12-temarios.md` (hacer, lograr, *dá para*, los dos, los dobles plurales) y más práctica donde había poca.

- **Jugada desde cero, a mano, en los cuatro idiomas** (semana 1, tocando la pantalla y contestando con errores de principiante). Lo que salió quedó arreglado y
  en `tools/lib/test_jugada.js`: la ronda retomada decía «7 de 11» y no volvía a preguntar lo fallado; en griego se pedía escribir antes de la lección que lo
  explica (`LANG.wordsAfter`); el camino y «Sigue» se contradecían; chequeos sobre filas de la tabla que todavía no salieron; significados absurdos entre las
  opciones; salir de un duelo dejaba en la Biblioteca; la interfaz en griego y alemán va con traducción hasta la semana 4 (`ui.glosa`).
  Jugar encontró lo que las pruebas no: conviene repetirlo con las semanas 2 a 5.

## La 4.5, publicada (PR 109, 25 de diciembre)

- **La corrección, probada con errores típicos** (`2026-12-tropiezos.md`): en alemán y griego ahora dice la regla
  (caso, orden del verbo, terminación, parejas); en italiano y portugués se sacaron explicaciones falsas.
- De las partidas de la ronda 3 se verificó cada error contra el código: lo que quedaba vivo está arreglado.
- **Las lecciones** (prioridad 2, empezada): la regla larga va en trozos (`Lezione.partes`: la idea, párrafos cortos, listas; `test_partes.js`);
  28 claves más en alemán; en las claves, la letra marcada va con resaltador; las tablas que no entran a lo ancho van como tarjetas
  (`tools/audit/jugar/lecciones_ancho.js` recorre todas las pantallas). Después, unas 270 claves más en los cuatro
  idiomas, con el peso en intermedio y avanzado: seis de cada diez bloques tienen la suya (lo que queda sin clave son listas de vocabulario,
  colocaciones y temas sin nada que elegir).
- **37 duelos nuevos** (740 oraciones) de la semana 16 a la 50, donde casi no había: pidió «lo intermedio y avanzado también». Semanas que
  siguen sin duelo propio: `Duelli.DUELLI`; en alemán 39, 40, 44 y 47; en griego 25, 26 y 39. (*κερδίζω/νικάω* no va: con un rival se dicen los dos.)
- **Las preguntas de tabla** son una pregunta («¿Qué quiere decir?», «¿Cómo suena?») o la ficha de la fila con un hueco (`q.par`), y al fallar
  la fila sale con el nombre de cada columna; `test_tablas.js` lo controla.
- **Las reglas largas** (sobre todo del griego) van en dos pantallas, cortadas donde termina una idea (`Lezione.pantallas`; `test_partes.js`).
- **Los dibujos, revisados todos** («revisá todas a ver si se entiende»; «no entiendo algunos, tipo sigue una cosa»; «usá un agente especializado en
  símbolos para evaluar»): dos evaluadores los miraron a ciegas. En la primera pasaron 41 de 100; lo abstracto pasó a un ejemplo en castellano con la palabra
  que decide marcada (`"=aunque **llueve**"`), se rehicieron los que son un lugar y se borraron unos 130. En la segunda pasaron 35 de 42, y los otros 7 se
  rehicieron o salieron. `check_claves.js` tiene la lista cerrada de los que se pueden usar y no deja mezclar dibujo y ejemplo.
- **Seis duelos de intermedio y avanzado** (de 39, 40, 44 y 47; el 25 y 39) y pantallas que nadie había mirado: mapas con tarjetas vacías, mayúsculas griegas con tilde, asteriscos a la vista (`test_marcas.js`).
- **Alemán y griego, también sin preguntas regionales** («sacá las regionales de alemán también»): la semana 51 de alemán pasó a ser «Falsche Freunde» (alemán
  hablado y falsos amigos, con palabras nuevas) y la 46 de portugués, «Palavras gêmeas» (mau/mal, sessão/seção, ao encontro de/de encontro a). Austria, Suiza,
  Portugal y África quedan para leer: un bloque con `leer` no pregunta, no es obligatorio y no lleva ejercicios. En las listas de `s51.py` y `s49.py` un `None`
  guarda el lugar del ejercicio que se sacó.
- **Lecciones que explicaban y no practicaban** (`tools/*/authored/lagunas.py` y al final de las semanas de alemán y griego): eran 43 con menos de dos ejercicios.
- **Una palabra nuestra, varias allá** («profundizalas»): nueve lecciones nuevas al final de su semana, con clave, ejercicios y duelo si el contraste es de dos:
  cambiar (de 28, pt 22), lugar (de 33), dejar (de 36, el 22), probar y tocar (it 23), probar (pt 25), en vez de (el 35), verbo + via/su/giù (it 42). Después,
  diez más: llevar y traer (de 19, el 17, it 33), buscar/procurar (pt 21), pedir (de 29, it 32: chiedere di o se, el 32) y gastar (de 30, it 30, el 36; en griego
  sin duelo, porque hablando los dos verbos se cruzan). Y ocho más: alto y bajo (de 31), pensar y creer (de 32), quedar
  (de 24, el 28, it 29, pt 31), tiempo (el 21) y volver (it 19). Ojo: *acordar* en portugués formal también es «pactar», por eso no hay duelo con *combinar*.
- **Portugués sin preguntas regionales** («es al pedo, que sean de aprender portugués»): `tools/pt/regional.py` saca 46 ejercicios de la semana 46 y
  deja «Sotaque da semana» y esa lección solo para leer. El alemán de Austria y Suiza (semana 51) sigue con sus preguntas: no lo dijo de ése.
- Falta: que él la apruebe. Y sigue la prioridad 2 (cómo se ven y explican las lecciones).
- **Comparación con programas oficiales, manuales y apps** (`auditorias/2026-12-temarios.md`): 19 lecciones que faltaban, con clave, ejercicios y cinco duelos;
  las del italiano, en `tools/it/lessons/programas.py` y `tools/it/authored/programas.py`. «Mi gramática» tiene el estado «floja», el mapa por nivel y la ronda
  de lo más flojo (`referencia.js`: `weakList`, `weakItems`, `roundDone`; `startRound("flojo")`). Lo que quedó sin hacer, al final de ese archivo.

## Qué es

Una app web (PWA) para que un hispanohablante aprenda italiano, portugués de Brasil, alemán y griego moderno, 52 semanas
cada uno, de cero a C1. Vive en https://auparrino.github.io/It/ y se publica sola desde `main/docs`. Código común en
`docs/js/`, cada idioma en `docs/lang/<código>/`, las fuentes del curso en `tools/<código>/`.

## Para quién es: lo que pidió, con sus palabras

El dueño del repositorio es el alumno. Adulto rioplatense: contestale en español rioplatense, corto y sin tecnicismos. Casi
siempre escribe desde el celular, con mensajes breves.

- Quiere entender y leer, sobre todo historia, política, filosofía y sociología. **No propongas nada de hablar.**
- «Este ejercicio es una estupidez. Y además, no hay fin»; «que los ejercicios sean realmente exigentes y que haya un plan».
- «Me sirven mucho los ejercicios de elegir el caso en alemán o griego, el verbo, ese tipo de similitudes»; y las
  preposiciones: con qué se usan y cuándo.
- «Adictivo sin caer en voludeces estilo rachas o cofres». Nada de velocidad, vidas, monedas ni tablas de posiciones.
- «Mmm, pero el camino tipo Duolingo con estructura me sirve»: quiere estructura y que esté todo, ordenado.
- «La respuesta es muy extensa»: las correcciones, una línea; el resto, plegado.
- La estética de cada idioma se cuida y no se mezcla (Amalfi; Río; Baviera, Múnich, celeste y blanco; las islas griegas).
- Su ritmo real: unas tres noches por semana, 10 o 12 minutos, varios idiomas a la vez. Deja de entrar porque ejercitar
  lo aburre, las sesiones se hacen largas y no siente que avanza. **Cada cambio se juzga por eso: ¿vuelve a abrirla el jueves?**
- Pidió revisar la coherencia de las reglas, la corrección (qué marca bien y mal, cómo se ve) y más ejercicios del estilo de los casos.

## Lo que ya se sabe que engancha, y lo que no

Jugada dos veces por agentes que hacían de él, un informe por idioma y por ronda
(`auditorias/2026-12-jugando/`; lo de la ronda 2 que quedó sin hacer está ahí):
- **Engancha:** los expedientes (`expediente_data.js`, once casos por idioma), las historias por entregas con su apuesta para la próxima, la
  pregunta antes de leer cuando va contra lo que uno cree, «La misma frase, otro sentido», leer eligiendo, los duelos y la ronda mezclada.
- **Aburre:** palabras una tras otra, la misma consigna muchas veces, el repaso que copia lo ya sabido, la culpa («volviste
  después de…»), la deuda, y toda pantalla que dice «mañana» cuando todavía tenía ganas.

## El método: jugar, arreglar, volver a jugar

1. Servir una copia congelada de `docs/` y jugar con `tools/audit/jugar/` (`yo.js`, un bot que simula sus días; `casos_cierran.js`,
   `caso.js`, `ancho.js`, `hoja.js`). La consigna para que un agente juegue pensando está en `tools/audit/jugar/JUGAR.md`: es lo que más
   encuentra. Un agente por idioma, y otro que corrige el contenido de ese idioma; el núcleo lo toca una sola persona.
2. Verificar cada hallazgo antes de aplicarlo: un hallazgo falso cuesta más que uno perdido.
3. Mirar con los ojos: capturas de cada pantalla que cambie.
4. Dejar un control automático de lo que no debe volver a pasar.
5. Repetir hasta que los hallazgos sean menores. Contarle al dueño poco y claro: qué cambia para él.

## Hecho en la 4.4

- **La coherencia de las reglas**, en los cuatro idiomas: la lección, el chequeo, el ejercicio, el duelo, «Entender la gramática»,
  la ficha y la corrección dicen lo mismo, y dos ejercicios con el mismo castellano aceptan lo mismo. Lo controlan
  `test_coherencia.js`, `test_norma43.py`, `test_porque_propio.js` y compañía (ARQUITECTURA, 4.4).
- **La corrección** (`2026-12-correccion.md`), que él pidió revisar: un solo juez (`juez.js`), 2.300 respuestas buenas más,
  otra palabra que existe ya no es un «casi», y la hoja muestra la frase que habla de su error.
- **Enigmas** (`2026-12-enigmas.md`): cuatro formatos nuevos del estilo de los casos, los cuatro en cada idioma. «Me gustan.»
- **Enredos** (`2026-12-enredos.md`): «en portugués me confundo el vai, ver, vir y esos verbos».
- **Las claves** (`2026-12-claves.md`): «rehacé toda la app con esa lógica, de esas explicaciones que son muy buenas». Una pregunta que
  decide, un dibujo por respuesta y con qué recordarla, arriba de la explicación de siempre: 648 claves, en todos los duelos y en 733
  bloques de lección; también en la corrección y en las fichas de las preposiciones. Es norma en `CLAUDE.md`.
- **Los modos y con o sin preposición** (`contrastes.js`): lo que él dijo que le cuesta del alemán y del italiano, en los cuatro idiomas.
- **Las preguntas de las lecturas**: «este tipo de respuestas son obvias cuál es la correcta». 1.354 de 1.575 reescritas, y cinco
  afirmaciones por texto en vez de tres, de las que salen tres cualesquiera.
- Tres casos más por idioma (once), ocho textos de ideas más en italiano y portugués, y tocar una palabra también en alemán y griego.

## Lo que sigue

- **Ver cómo le van las claves**: si alguna no le sirve, cambiarla. Los cuatro idiomas se jugaron antes de que existieran (`2026-12-jugando/`): falta una partida con ellas puestas.
- Lo que las partidas de italiano y portugués dejaron sin hacer: al final de `it-ronda3.md` y `pt-ronda3.md` está todo; lo que faltaba se hizo en la 4.5.
- Enigmas para las semanas 5 a 9 en alemán y griego (los primeros están en la 14 y la 12).
- Las respuestas que él marque con «La mía también vale» quedan en su perfil: cuando las mande, sumarlas a `tools/lib/alternativas/`.
- Elegir: quedan 49 traducciones en italiano y 26 en alemán donde el hueco no cae en la palabra de la que habla la nota.
- Más enredos y contrastes si aparecen: la app anota los pares que confunde (`state.enredos._`).

## Detalles del núcleo sin resolver

- `rivales.js`: en traducciones largas todavía aparece alguna opción que se descarta de vista.
- `tools/lib/test_opciones.js` falló una vez, mientras se editaba portugués, y nunca más en decenas de corridas: si vuelve, guardar qué ítem fue.
- La voz sintética de los pares del oído se comprobó por sus fonemas, no escuchándola.

## Cómo se trabaja acá

- Rama propia; nunca directo a `main`. **Publicar en `main` solo si él lo aprueba en ese momento**: preguntale en una frase, con lo que cambia.
- Contenido: tocar la fuente, regenerar `docs/` en un clon limpio, `node tools/audit/inventario.js --sync`, grabar las voces que falten (`tools/audio/grabar.py`,
  con Piper y Kokoro). El detalle, en «Procedimiento común» de `auditorias/PLAN.md`.
- Antes de publicar: `npm test`, `node tools/lib/sim_carriera.js <idioma>`, las pruebas en navegador (`tools/lib/smoke_*.js`; `smoke_browser.js` falla en local por
  Wikimedia y pasa en GitHub), y los cuatro trabajos de GitHub en verde. Después, abrir la app publicada en los cuatro idiomas.
- La versión se cambia en `package.json`, `docs/js/app.js` y `docs/sw.js` a la vez.
- No mandar a servicios de afuera ningún dato del dueño.
