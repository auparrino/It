# Una app, varios idiomas

*La Via C1* (italiano), *Rumo C1* (portugués de Brasil), *Weg C1* (alemán,
en construcción) y *Δρόμος C1* (griego moderno, su primera temporada) son una sola app:
un **núcleo** común y un **paquete** por idioma. Un arreglo en el núcleo vale
para los dos idiomas; cada idioma conserva su contenido, sus reglas, su
estética y su progreso.

```
docs/
  index.html            el caparazón: carga js/boot.js
  js/boot.js            elige el idioma y carga paquete + núcleo en ORDER
  js/*.js               el núcleo: engine, drills, lezione, banca, frasi, lab,
                        letture, duelli, suoni, voci, frequenza, porque, capas,
                        nube (la copia en un GitHub Gist), app (y los
                        módulos de «Las capas y los módulos»)
  css/app.css           la estructura (usa los tokens del tema)
  css/v4.css            el diseño de la 4.0, encima de los dos: no nombra un color
                        de un idioma, los toma del tema
  fonts/, icons/        lo común (Atkinson Hyperlegible, el ícono de la app)
  sw.js                 un service worker para todo: el núcleo siempre,
                        el paquete del idioma en uso (el otro, a demanda)
  lang/it/, lang/pt/,   un paquete por idioma (el alemán, lang/de/, arranca con
  lang/de/              lang.js, rules.js, theme.css y el curso; ver abajo):
    lang.js             window.LANG: código, marca, TTS, prefijo de guardado,
                        textos de la interfaz (pestañas, secciones, rangos…)
    rules.js            LANG.rules: las reglas del idioma que usan el motor,
                        los ejercicios, las lecciones y el banco
                        (normalización, trampas, distractores, artículos…)
    theme.css           la estética: tokens de color, tipografía, ornamentos
    escena.js           window.ESCENA: el paisaje (de día y de noche), de qué está
                        hecho el camino y la forma de cada paso
    conjugator.js       el conjugador (window.Conj, misma API)
    diagnosi.js         el diagnóstico de errores (window.Diagnosi)
    scrivi.js           la escritura libre (window.Scrivi)
    *_data.js           el contenido de frases, laboratorio, lecturas,
                        duelos, sonidos, dictogloss, examen
    freq_data.js        la capa de frecuencia: letras, palabras vacías,
                        lemas, pseudopalabras
    data/*.json         curso, banco, glosario, frecuencia (los compila tools/)
    audio/, fonts/
  lang/tres_lenguas_data.js   lo de los dos idiomas juntos (modo «Tres lenguas»,
                        js/tres_lenguas.js): contrastes it ↔ pt ↔ es, el duelo
                        y las palabras que delatan la otra lengua
tools/
  lib/pack.js           carga un idioma completo en node, en el orden de boot.js
  lib/sim_carriera.js   un año simulado de un idioma (npm run sim)
  lib/smoke_teclado.js  el teclado de la app en cada idioma (como celular y como computadora)
  lib/smoke_browser.js  recorre los dos idiomas en Chromium (selector, cambio
                        de idioma, pantallas, service worker)
  lib/test_*.js         los tests de lo común, en los dos idiomas
  it/, pt/              las herramientas, las fuentes del contenido y los
                        tests de cada idioma
  it/fuentes/           extractos de los manuales del italiano (no se publican)
auditorias/             las auditorías, con su índice
CONTENIDO.md            dónde va cada contenido y qué test lo controla
```

**Qué va dónde.** Si algo depende de la lengua (una palabra, una regla de
ortografía, una lista de errores típicos, un texto de la interfaz en
italiano o en portugués), va en el paquete. Si es la mecánica del juego (el
repaso, las rondas, las misiones, las pantallas), va en el núcleo y lee del
paquete lo que necesita (`LANG`, `LANG.rules`, `Conj`, `Diagnosi`, los
`*_DATA`). El núcleo no nombra un idioma nunca.

**Por entregas** (`docs/js/puntate.js`, `docs/lang/<código>/puntate_data.js`).
Diez episodios en orden, el siguiente al otro día (`Puntate.now`). Son lecturas
(`Letture.byId` los conoce) pero no están en `Letture.EPISODI`, para que no
entren en las listas de cada semana. `state.puntate[id] = {at, q, g}`: cuándo se
leyó, los aciertos y la predicción. Control del contenido (gramática y palabras
de la semana, largo, forma): `tools/lib/check_puntate.py`. Test:
`tools/lib/test_puntate.js`.
Hay dos historias por idioma: la segunda (`puntate2_data.js`, veinte episodios,
semanas 8 a 26) se abre cuando termina la primera.

**Para discutir** (`docs/js/debate.js`, `docs/lang/<código>/debate_data.js`).
Cuatro episodios terminan en un dilema: elegir una postura, defenderla por
escrito y recibir el argumento contrario. Con la clave de IA, contesta y corrige
la IA (`Debate.valid` descarta lo que no sirve); sin clave, el argumento y un
modelo ya están escritos. `state.debate[id] = {at, side, text, back}`. Test:
`tools/lib/test_debate.js`.

**Un texto de verdad por mes** (`docs/js/reale.js`,
`docs/lang/<código>/reale_data.js`). Doce párrafos literales de Wikipedia por
idioma, parejos en largo y dificultad, uno cada 28 días desde la semana 4. El
alumno toca lo que no entiende; `state.reale[id] = {at, pct, q, miss}`, con
`pct` = palabras distintas que no marcó. El texto no se corrige: es literal.
Test: `tools/lib/test_reale.js`.

**Para escuchar** (`docs/js/escuchar.js`). Las lecturas ya leídas, seguidas, por
párrafos; `state.escuchar = {id, par}` es donde quedó. Todas las lecturas están
grabadas (`tools/audio/textos.js <código> --lecturas`, lugar «lec» en
`grabar.py`). El karaoke de una grabación calcula la palabra por el tiempo. Test:
`tools/lib/test_escuchar.js`, que falla si a una lectura le falta el audio.

**¿Por qué va así?** (`docs/lang/<código>/gramlet_data.js`). Preguntas de
gramática sobre una palabra de una lectura: `t` la palabra, `n` cuál de sus
apariciones, `w` la semana de su regla, `q` la pregunta, `o` tres razones, `a` la
buena, `x` la regla. Salen en «Repasar leyendo» (`RepasoLeer.grams`) y tienen sus
tarjetas aparte, en `state.gramlet`: no suman deuda al repaso. Si cambia el texto
de una lectura, `n` puede señalar otra aparición: hay que mirarlo. Test:
`tools/lib/test_gramlet.js`.

**Lo que buscás** (`lookUp`, `offerCard` en `app.js`). `state.looked[palabra]` es
el último día en que se buscó; en la segunda vez de otro día se ofrece una ficha
`own:look:<palabra>`.

**Repasar leyendo** (`docs/js/repasoleer.js`). Elige, entre los textos abiertos,
el que junta más palabras vencidas (`pick`, mínimo 4, máximo 10), dice qué
palabra del texto corresponde a cada ficha (`targets`: forma exacta o la del
glosario, si el significado coincide) y arma las opciones. La pantalla es
`renderRepLeer` en `app.js`; `state.repLeer[id]` guarda cuándo se usó cada texto.
Test: `tools/lib/test_repasoleer.js`.

**Lectura guiada** (`docs/js/libro.js`). Una novela entera en el original,
oración por oración (traducción, glosas, nota, estándar si es dialecto,
palabra por palabra), en tramos de ≈1500 palabras con contexto,
vocabulario, gramática y preguntas. El libro no está en la app ni en el
repositorio: el alumno carga un paquete `.json` (lo arma
`tools/lib/libro/`, ver su README) que queda en IndexedDB de su teléfono;
cada idioma ve los paquetes de su lengua. El avance va en
`state.libros[id]`. Test: `tools/lib/test_libro.js`.

**Guardado.** Cada idioma guarda con su prefijo (`laviac1.` para italiano,
`rumoc1.` para portugués), así el progreso de uno no toca el del otro y
quien ya estudiaba italiano no pierde nada. El idioma elegido queda en
`c1.lang`.

**La copia en un GitHub Gist** (`js/nube.js`, opcional; auditoría 3.0, B
4.5, escalón 3). Un canal para otro teléfono sin servidor de la app, con
la misma lógica de «clave propia» que la IA.
- **El sobre**: el de «💾 Guardar copia», `{app: "c1", lang, brand, v, at,
  save}` (`Nube.envelope`, que `exportSave` también usa). `persist()`
  anota en `state.savedAt` cuándo cambió el progreso.
- **Dónde va**: un gist secreto por idioma, con `laviac1.json` o
  `rumoc1.json` y un `LEEME.md`. `Nube.push` lo crea la primera vez (POST
  `/gists`, `public: false`) y después lo actualiza (PATCH); si el gist se
  borró, crea otro. `Nube.remote` lo busca en la lista de gists del alumno
  (sin contenido: una llamada liviana) por el nombre del archivo, así otro
  teléfono lo encuentra con el mismo token. `Nube.pull` lo baja (pasado
  1 MB la API lo corta y se lee de `raw_url`) y controla que sea una copia
  y del idioma.
- **Restaurar**: «Traer de la nube» pasa por `restoreEnvelope` en `app.js`,
  el mismo camino que un archivo (`Engine.fromRaw`, control de idioma,
  `clearPending`), y pregunta siempre, diciendo si la copia es más nueva o
  más vieja que la del teléfono (`Nube.compare`, por `savedAt`).
- **Conflictos**: cada teléfono anota la fecha del gist (la del servidor)
  cuando sube o trae; antes de subir, si cambió (`Nube.conflict`: otro
  teléfono subió), pregunta antes de pisarla.
- **Sincronización sola** (celular ↔ computadora; con token, salvo que el
  alumno la apague): `nubeTick` en `app.js` mira la fecha del gist al abrir
  la app, al volver a ella, al terminar una ronda y al ocultarla, y hace lo
  que dice `Nube.plan`: `subir` (solo cambió este dispositivo), `bajar`
  (solo cambió la nube: se trae sin preguntar, y solo en una pantalla
  tranquila, `safeToReload`) o `conflicto` (se avanzó en los dos lados:
  `Nube.mezclar` junta las dos copias, cada ficha con su repaso más
  reciente y lo acumulado unido, y la sube; si no se puede, lo avisa en Io).
  El token pasa al otro dispositivo con un QR (`docs/js/qr.js`) que abre la
  app con `#gist=…`; `nubeFromLink` pregunta antes de guardarlo. «Cambió» se mide con `Nube.huella` (xp,
  respuestas, fichas, lecciones…), no con `savedAt`: abrir la app un día
  nuevo guarda la racha y eso no es progreso.
- **Lo que no entra en la copia**: el token (`c1.gist.token`, uno para los
  dos idiomas) y lo que el teléfono sabe del gist (`<prefijo>.gist`: id,
  fechas, subida automática) viven en `localStorage`, fuera del guardado,
  como las claves de IA.
- **Tests**: `tools/lib/test_nube.js` (la API de gists simulada: crear,
  actualizar, leer, el raw de más de 1 MB, 401, 403, 404, límite, red
  caída) y `tools/lib/smoke_nube.js` (en Chromium, con `page.route`).

**Examen C1 en versiones.** Cada idioma tiene tres versiones completas
(`esame_data.js`: `versioni` en italiano, `versoes` en portugués) y los
ítems de Estructuras y Léxico de `course.json` llevan `ver` con el id de su
versión (A, B, C; v1, v2, v3): la pantalla del examen (`esameItems` en
`app.js`) toma solo los de la versión en curso. Los arman
`tools/<código>/authored/esame_c1.py`; ninguno entra en el entrenamiento de
la semana 52. Controles: `tools/it/test_suoni.js` y
`tools/lib/test_fix_contenido_pt.js`.

**Voces del teléfono.** `docs/js/voces.js` ordena las voces de la lengua
(la variante preferida, después Natural, Neural, Online, Enhanced, Premium
y Google, después las locales), reconoce el género de una voz por su nombre
(Google, Microsoft, Apple) y reparte las voces de un diálogo: a cada
hablante una de su género y distinta de las otras; si no hay, otra voz u
otra altura. El género de cada hablante está en los datos: `sexes` junto a
`speakers` en `tools/<código>/radio`, `tools/<código>/tramo` y
`esame_data.js`, y `TRABAJO_DATA.sexes`. Si el teléfono tiene voces pero
ninguna de la lengua, `app.js` (`noVoiceWarn`) explica cómo instalarla.
Controles: `tools/lib/test_voces.js` y `tools/lib/smoke_voces.js`.

**Voces grabadas (Piper).** La radio, el tramo, los diálogos del examen, las
escenas de trabajo y los ejercicios de escuchar y de dictado del curso suenan
desde MP3 generados con Piper (`tools/audio/grabar.py`, corre local, no en el
build ni en el CI): un archivo por clave en `docs/lang/it/audio/piper/` (y pt, de) y el
manifiesto `audio_data.js`. La clave sale del texto y del lugar del hablante
(`Voces.key`, `Voces.slots`: «f1», «m2»…; la misma cuenta en Python).
`speak()` (app.js) toca el archivo si está, en una cola que respeta el orden
de los diálogos, y si no usa la voz del teléfono; «Voz del teléfono» en el
perfil (`state.phoneVoice`) las apaga. El service worker guarda cada audio
al escucharlo. Controles: `tools/lib/test_audio.js` y `tools/lib/smoke_voces.js`.

**Tests.** `npm test` corre la batería de cada idioma (`tools/it/test_*.js`,
`tools/pt/test_*.js`) contra el mismo núcleo, cargado con `tools/lib/pack.js`,
los tests de lo común (`tools/lib/test_*.js`) y los chequeos de contenido
(`npm run test:content`). Además: `npm run lint` (`eslint.config.cjs`),
`npm run sim` (falla si una semana no se domina, si hay errores o ítems
repetidos) y `npm run smoke`. El CI (`.github/workflows/test.yml`) corre todo
eso y controla que `npm run build` reproduzca `docs/` exacto; el detalle, en
[CONTENIDO.md](CONTENIDO.md).

**El teclado de la app** (`js/teclado.js`). Una página web no puede elegir
el idioma del teclado del teléfono: Chrome en Android no le pasa al teclado
el `lang` del campo (`EditorInfo.hintLocales`, que sí ponen las apps nativas
como Duolingo) y Safari en el iPhone tampoco. Por eso las respuestas en la
lengua del curso se escriben con un teclado propio, en pantalla:
- **Qué cajas**: las que `langBoxes` (en `app.js`) marca con `Teclado.mark`,
  o sea las que no son en castellano ni de búsqueda; llevan `inputmode="none"`
  para que el teclado del teléfono no se abra.
- **La distribución**: `LANG.ui.kbRows` (las filas de letras; si falta,
  QWERTY) y, arriba, las letras de `LANG.ui.keys` que no están en las filas.
  Con ⇧, ⌫, una capa de números y signos, la barra con el nombre del idioma
  y ↵, que manda la respuesta como el Enter de siempre.
- **Solo en pantallas táctiles** (`pointer: coarse`): con mouse y teclado
  físico no aparece. ⌨️ pasa al teclado del teléfono; el ⌨️ de la fila de
  acentos vuelve. La elección vive en `localStorage` (`c1.kb2`: `app` o
  `phone`), para todos los idiomas, y también se cambia en Io.
- **Test**: `tools/lib/smoke_teclado.js` (en Chromium, como un celular y como
  una computadora, en cada idioma).

**Un idioma que arranca** (el alemán). Un paquete puede no tener todavía
todos sus archivos: `Boot.LANGS.<código>.missing` dice cuáles faltan y
`Boot.LANGS.<código>.data` qué datos tiene (`course.json` solo). `boot.js`
no los pide, el service worker no los guarda, `app.js` no busca banco,
glosario ni frecuencias, y el núcleo anda sin ellos: sin frases la pausa usa
las palabras de la semana y Oggi muestra la palabra del día; sin laboratorio,
biblioteca, lecturas ni examen, esas misiones no aparecen. Las semanas son
las del curso (`NW()` en `app.js`: el alemán tiene seis). `tools/lib/pack.js`
expone `pack.LANGS` (los idiomas completos, que recorren los tests comunes)
y `pack.ALL` (todos); el alemán tiene su propio test (`tools/de/test_curso.js`),
su año simulado (`npm run sim`) y su prueba en el navegador
(`tools/lib/smoke_aleman.js`). Detalle en [README-aleman.md](README-aleman.md).

**Otro alfabeto** (el griego, `lang/el/`). También arranca con `missing`
(su primera temporada: 13 semanas), y además trae lo que el núcleo necesita
para una lengua que no se escribe con letras latinas:
- **Las letras**: `LANG.letters` (las de una palabra: el núcleo las usa en
  lugar de `a-zà-ÿ`) y `LANG.ownLetters` (solo las suyas). Las clases de
  letras del núcleo (`lezione.js`, `drills.js`, `esencial.js`,
  `referencia.js`, `porque.js`) incluyen el rango griego.
- **La corrección**: `LANG.rules.grade.norm` se aplica al normalizar una
  respuesta (la sigma final es una sigma; `;` y `?` son el mismo signo). El
  acento que falta es «casi» y en otra sílaba es un error (`strictMarks`).
  Una opción tocada que no es la respuesta nunca vale, aunque la corrección
  la lea igual (`answer` en `app.js`).
- **El teclado** (`js/teclado.js`): `LANG.ui.kbRows` con la distribución
  griega, `kbQuestion` (el `;`), `kbAlways` (el teclado en pantalla también
  con mouse: el teclado del alumno no tiene esas letras) y, para el teclado
  físico, `kbMap` (tecla latina → letra griega) y `kbDead` (la tecla del
  acento: `;` o `´` y después la vocal).
- **La ayuda de lectura**: `LANG.rules.sound` = `{of, until}`; `app.js`
  (`soundHtml`) muestra cómo suena una palabra debajo de las palabras de la
  semana, en la tarjeta de palabra nueva y en la corrección, hasta la semana
  `until` (o según `state.soundAid`, que se cambia en el perfil).
- **Lo que se lee en voz alta**: solo lo escrito en ese alfabeto (`sayOnly`
  en `app.js` y en `tools/audio/textos.js`): de «νερό (agua)» se dice
  *νερό*.
- **Las lecturas** (la serie «Διαβάζω», desde la semana 3):
  `tools/el/build_lecturas.py` (en `npm run build`) las controla y arma
  `lang/el/letture_settimana.js` desde `tools/el/lecturas_t*.py` y el
  `lecturas` opcional de cada semana. `lang/el/letture_data.js` le da a
  `letture.js` las letras (`letters`: por defecto son las latinas), `fold`
  (ς = σ al buscar una glosa o una forma de la caza) y `today`: «📖 Para
  leer hoy» en Σήμερα, debajo del botón principal (`Inicio.leerHoy`), con
  el tema de cada lectura. Test: `tools/el/test_lecturas.js`.
  Lo común con el alemán («Lesen», desde la semana 2:
  `tools/de/build_lecturas.py`, `tools/de/lecturas_t*.py`,
  `lang/de/letture_data.js`, test `tools/de/test_lecturas.js`) está en
  `tools/lib/lecturas.py`. En italiano y portugués, «Idee» / «Ideias»
  (historia, filosofía y política) viven en `lang/<código>/idee_data.js`
  (`window.IDEE_DATA`, que `letture.js` suma como la serie `idee`; cada
  texto se abre en su semana y `today.prefer` lo ofrece primero en «Para
  leer hoy»); control: `python3 tools/lib/check_idee.py [it|pt]`.
- **Herramientas**: `tools/el/` (una semana por archivo, `check_semana.py`
  con los controles de la escritura griega, `sillabo.py`), su test
  (`tools/el/test_curso.js`) y su prueba en el navegador
  (`tools/lib/smoke_griego.js`). Detalle en [README-griego.md](README-griego.md).

**La IA** (`js/ia.js`): Claude Haiku (`claude-haiku-5-5`), con la clave de
Anthropic del alumno (`<prefijo>.claude.key`, fuera del guardado), por la API
de Mensajes directo desde el navegador. La misma interfaz para todos los
módulos (`IA.llm(prompt, keys, done, opts)`): chat con el system aparte,
respuesta de a poco para el role-play, reintentos si está saturado.
Test: `tools/lib/test_ia.js`.

**Versión.** Una sola: `package.json` (X.Y.Z), que tiene que coincidir con
`APP_VERSION` de `docs/js/app.js` y `VERSION` de `docs/sw.js`
(`tools/lib/test_version.js`).

**Biblioteca.** Libros enteros de dominio público (Project Gutenberg,
espejado en GitHub por GITenberg) para la lectura extensiva, en la pestaña
Leggi / Ler: `js/biblioteca.js` (el lector, la cobertura, el input del
perfil, las tarjetas `lib:` del repaso), `lang/<código>/biblioteca_data.js`
(los cognados, los lemas y los textos de la sección) y
`lang/<código>/biblioteca/` (`index.json` con las fichas y la cobertura por
semana; un `<id>.json` por libro, que se baja cuando se abre y no se
precachea).  Los arma `tools/lib/build_biblioteca.js` con la lista de
`tools/lib/biblioteca_fuentes.js`; el portugués pasa por
`tools/pt/ortografia.js`, que moderniza la ortografía al Acuerdo de 1990
(qué hace y cómo está documentado en su encabezado).  Test:
`tools/lib/test_biblioteca.js`.

El alemán y el griego no tienen `frequenza.json` ni `glossario.json`: los
arma `tools/lib/build_biblioteca_deel.js` (lo llama el mismo
`build_biblioteca.js de el`), que baja de www.gutenberg.org, actualiza la
grafía (`tools/de/ortografia.js`, `tools/el/ortografia.js`) y escribe además
`biblioteca/glosario.json`, el glosario propio que usa el lector
(`BIBLIO_DATA.glosario`). Los significados salen de las palabras de las
semanas y de `tools/de/biblioteca_glosario.txt` y `tools/el/biblioteca_glosario.txt`, escritos a mano; de qué
lema viene cada forma, del Wikcionario (`tools/lib/biblioteca_lexico.js`; se
baja al armar y no se versiona). La cobertura cuenta solo lo que el curso
enseñó o mostró en tres lecturas, así que ningún libro llega al 95 %: se
recomienda desde `BIBLIO_DATA.target` (80 %).

**Tramo C1.** Las semanas 27-51 suman una lectura larga, una escucha larga
y una tarea integrada.
- **Datos**: `tools/<código>/tramo/wNN.json` y `generi.json`. Los junta
  `tools/lib/build_tramo.js` (en `npm run build`) en
  `lang/<código>/tramo_data.js` (`window.TRAMO_DATA`), que se carga antes de
  `letture.js`.
- **Lectura**: `letture.js` agrega las lecturas como la serie `lunga`, que
  usa el lector de siempre.
- **Escucha y tarea**: `js/tramo.js` tiene la escucha (pantalla
  `tramo-asc`), la tarea (`tramo-scr`) con su revisión local
  (`Tramo.evaluate`), las misiones de la semana y la lista de escuchas en
  Leggi / Ler. Guarda en `state.tramo`.
- **Test**: `tools/lib/test_tramo.js`.


**La serie Radio / Rádio (semanas 6-25).** Un programa de radio a dos voces
por semana, sin los jefes (13 y 26): 19 episodios por idioma, de ~130
palabras en la 6 a ~300 en la 25.
- **Datos**: `tools/<código>/radio/wNN.json` (guion `turns`, `speakers`,
  `gloss`, tres `questions`, dos o tres `info` [afirmación, true|false], la
  gramática de la semana `grammatica.forme` y sus palabras `parole`) y
  `serie.json` (nombre, personajes, desde qué semana las preguntas van en la
  lengua meta, las etiquetas de «¿lo dice?»). Los junta
  `tools/lib/build_radio.js` (en `npm run build`) en
  `lang/<código>/radio_data.js` (`window.RADIO_DATA`, con `qlang` y las
  etiquetas de cada episodio), que se carga antes de `radio.js` y `tramo.js`.
- **Código**: `js/radio.js` tiene los datos, la misión obligatoria «📻
  Radio: …» (`Radio.missions`, una línea en `weekPlan`; hecha con 60 % o en
  el segundo intento), el guardado (`state.radio`) y la serie en Leggi / Ler
  (`Radio.weekButtons`, `Radio.leggiFold`: dos líneas en `renderLeggi`). El
  reproductor es el de la escucha larga: `Tramo.open("rad", semana)` pide el
  episodio a `Radio.asWeek` y lo muestra en la pantalla `tramo-asc` (dos
  voces, dos escuchas con las preguntas a la vista, glosas antes, la
  transcripción después, «¿lo dice?» en lugar de vf); `Tramo.handles("radio")`
  lo abre desde `goMission` y desde el plan del día. Los minutos van a
  `noteListening` y la pantalla cuenta como input en el reloj; en
  `js/plan.js`, `radio` es un bloque de input (`Plan.INPUT`).
- **Tests**: `tools/lib/test_radio.js` (largos, voces, preguntas, gramática y
  palabras de la semana, la transcripción igual al guion, la misión, el
  plan), `tools/<código>/check_radio.py` (gramática y vocabulario de la
  semana, en `npm run test:content`) y `tools/lib/smoke_radio.js` (el
  episodio en Chromium, desde el percorso y desde Leggi).

**Mediación: «Tu amiga no entendió» (después de la Radio y de algunas
lecturas).** Una tarea opcional: contar en castellano, en dos frases, qué
pasó en el episodio o en la lectura (la Sprachmittlung del MCER 2020).
- **Datos**: `lang/<código>/mediacion_data.js` (`window.MEDIACION_DATA`),
  escrito a mano: por episodio (`radio`) y por lectura (`letture`), lo que
  la amiga quiere saber, 3-5 claves con sus formas en castellano y una
  versión modelo; `notEs`, las palabras que delatan la lengua meta, y
  `letras`, su alfabeto si es otro (griego).
- **Código**: `js/mediacion.js` corrige sin IA (claves, mínimo de palabras,
  que esté en castellano; si es largo, lo avisa) y con IA si hay clave. El
  bloque plegado aparece en el resultado de la Radio (`js/tramo.js`) y en
  el de una lectura (`renderRisultato` en `js/app.js`). Guarda en
  `state.mediacion`; la primera vez que pasa da xp de input.
- **Tests**: `tools/lib/test_mediacion.js` y `tools/lib/smoke_mediacion.js`
  (Chromium, 390×844).

**Fuera de la app (semanas 6-52).** Una ficha opcional por semana que manda
a material auténtico de afuera (un video, una radio, una nota, una canción)
y trae de vuelta los minutos como input.
- **Datos**: `lang/<código>/fuera_data.js` (`window.FUERA_DATA`), escrito a
  mano: `FUENTES` {clave: {name, note}} y `FICHAS` [{week, level, kind:
  escucha|video|lectura|cancion, fuente, title, url, buscar, min, why, how,
  words [[palabra, glosa]], questions (3), tell}], más `label`, `blurb` y
  `metaFrom` (14: desde ahí las preguntas van en la lengua meta). Solo
  enlaces a portadas de programas, secciones o búsquedas, con `buscar` por si
  se rompen; de las canciones, título y quién canta, nunca la letra.
- **Código**: `js/fuera.js` tiene la misión opcional «📺 …»
  (`Fuera.missions`, en `weekPlan`; hecha con minutos anotados), la pantalla
  `fuera` (`owns`, `render`, `wire`; el enlace se abre en otra pestaña), los
  toques de 5-30 minutos (`Fuera.log`, 120 por día, 30 de xp; `undo` para el
  último de hoy) que van a `Progreso.addTime(…, "input")` y a
  `state.fuera.d`, las tres preguntas que se marcan, y el «contalo» de 40-60
  palabras con `Scrivi.check` de la semana (`Fuera.review`, xp una vez; los
  errores al perfil por `recordFindings`). En Leggi / Ler,
  `Fuera.weekButtons` y `Fuera.leggiFold`. `Capas.inputWeek` (campo `out`) y
  `Progreso.inputWeek` suman los minutos; en `js/plan.js`, `fuera` es un
  bloque de input. Guarda en `state.fuera` = {w: {semana: {min, taps, q, t,
  n, hard, at}}, d: {día: [min, xp]}}.
- **Tests**: `tools/lib/test_fuera.js` (las 47 fichas, los topes, el input,
  el «contalo», la pantalla).
- **Desde 3.20 no se muestra**: `app.js` ya no llama a `Fuera.missions`,
  `Fuera.weekButtons` ni `Fuera.leggiFold` (el alumno: «me trabaja más que lo
  que resulta»). El módulo y los datos quedan, por si vuelve.

**Estrategia de la semana (los tres idiomas).** Una táctica corta («leé las
preguntas antes de escuchar», «el sustantivo con artículo y plural»), dicha
justo antes de la misión donde sirve, con «¿Te sirve? 👍 / 👎» para el
cierre semanal.
- **Datos**: `lang/<código>/estrategia_data.js` (`window.ESTRATEGIA_DATA`),
  escrito a mano: `GROUPS` {grupo: [{id, t, from?, to?}]}, un set rotativo
  por grupo de misión (escucha, oido, lectura, escritura, palabras, frases,
  practica, dominala, leccion, capire, parla, falsos). En el inventario de la
  auditoría, una unidad `estrategia` por estrategia.
- **Código**: `js/estrategia.js`: `Estrategia.GROUP` (tipo de misión →
  grupo), `pick(semana, kind)` (de las que valen esa semana, la que hace más
  que no sale), `shouldShow` (la primera vez de la semana y, sin voto, una
  más con «¿Te sirvió?»; nunca con la misión hecha ni apagadas), `vote`,
  `weekVotes` y `reflectLine` (la línea del cierre semanal en
  `oggiHabitCards`). En `app.js`, `missionTap` la pone delante de la misión
  tocada en el percorso y en «Seguir» de Oggi (no en `goMission`: el plan
  del día y los tests van directo); Ajustes la prende y apaga. Guarda en
  `state.strat` = {seen: {"semana:grupo": veces}, votes: {id: {v, w, at}},
  off}.
- **Tests**: `tools/lib/test_estrategia.js` (los datos, la rueda de las 52
  semanas, una vez por semana, votos y cierre, el guardado) y
  `tools/lib/smoke_estrategia.js` (en Chromium: la hoja, 👍, «Empezar», el
  «¿Te sirvió?» y apagadas).

**Para el trabajo (desde el A2).** Una ruta paralela al percorso con escenas
de oficina (presentarse, la charla del café, llamadas, mails, opinar,
presentar resultados, quejarse, negociar plazos, coordinar), cada una en la
semana cuya gramática usa.
- **Datos**: `lang/<código>/trabajo_data.js` (`window.TRABAJO_DATA`), escrito
  a mano; se carga antes de `frasi.js`, que suma sus frases a las de siempre
  (ids `frase:<escena>:<n>`, mismos ejercicios y mismo repaso) sin meterlas en
  `Frasi.SCENES` (quedan en `Frasi.WORK`). El portugués la tiene vacía hasta
  el paso 1.5 del plan: sin escenas no aparece nada.
- **Código**: `js/trabajo.js`: la pantalla `trabajo` (el diálogo con una voz
  por personaje y la traducción a pedido, las frases con su construcción, la
  ronda de frases y la de producción —`startRound("trabajo", "<escena>:frasi"
  | "<escena>:prod")`, que al terminar vuelve a la escena— y la tarea con su
  lista, el corrector de Scrivi y el modelo después de escribir), la misión
  opcional «💼 …» de la semana (`Trabajo.missions`, hecha con la producción en
  60 % y la tarea escrita a su largo) y la sección en Allena
  (`Trabajo.weekButtons`, `Trabajo.allenaFold`). Los ítems vuelven al repaso
  como `trab:<escena>:<n>` (`Drills.reviewItem`). Guarda en `state.trabajo`.
- **Tests**: `tools/lib/test_trabajo.js`, `tools/it/check_trabajo.py` (en
  `npm run test:content`) y `tools/lib/smoke_trabajo.js` (en Chromium).

**Estación (repaso cada tres semanas).** Entre el repaso diario y el jefe:
después de la 3.ª, 6.ª, 9.ª y 12.ª semana de cada estación (3, 6, 9, 12, 16,
19…, nunca un jefe), la semana siguiente trae la misión opcional «🧭 Estación:
repaso de las semanas N-2-N» (en la 13, antes del jefe). No frena el avance;
cuenta para «todas las misiones».
- **Código**: `js/estacion.js`, sin DOM ni datos propios: `Estacion.build`
  arma 15 ítems de esas tres semanas, una semana por vez, la producción
  escrita primero y lo fallado antes que lo sabido, más hasta 3 oraciones de
  los duelos que se abrieron en ellas (`startRound("estacion", "<semana final>")`);
  `Estacion.roundDone` guarda el balance por semana y por duelo en
  `state.estacion`, y `Estacion.balanceHtml` lo muestra en el resultado con
  semáforo (🟢 seguí, 🟡 repasá la semana, 🔴 volvé a su lección). Hecha con
  60 % en las primeras respuestas.
- **Tests**: `tools/lib/test_estacion.js`.

**«Ya puedo…» (objetivos de la semana, verificables).** Cada semana trae en
`course.json` `can: [{t, items}]`: tres o cuatro objetivos escritos como
acciones, cada uno atado a uno o dos ítems de la semana. Al abrir la semana se
ven («🎯 Al final de la semana vas a poder»; sin `can`, la línea de `fare` de
antes). Con las misiones hechas (las que abren la semana siguiente; en la del
jefe, vencerlo) aparece «¿Ya podés…?» con sí / más o menos / todavía no. «Sí»
lo prueba ahí mismo con sus ítems (`startRound("puedo", "<semana>:<k>")`) y el
resultado dice la calibración («dijiste que sí y te salió / y fallaste»). Lo
que quedó en «más o menos», «todavía no» o falló vuelve mañana
(`Engine.enqueue`), y por eso entra en «Tus puntos débiles» y primero en la
Estación, que además muestra el balance de sus tres semanas.
- **Contenido**: `tools/<código>/can.py` (`CAN = {semana: [(texto, [ids])]}`);
  los tres `build_course.py` lo copian con `tools/lib/puedo.py`, que descarta
  con aviso un id que ya no esté en la semana (en la última, el examen, vale
  uno de antes).
- **Código**: `js/puedo.js`, sin DOM: `introHtml`, `cardHtml`, `answer`,
  `items`, `roundDone`, `resultHtml`, `stationHtml`. Guarda en `state.puedo`
  (`{semana: {k: {a, ok, at}}}`).
- **Tests**: `tools/lib/test_puedo.js` y `tools/lib/smoke_puedo.js` (en Chromium).

**La grilla a la vista (Scrivi, desde la semana 14).** Arriba de la consigna,
la grilla de 4 filas en castellano (consigna/adecuación, orden y conectores,
vocabulario, gramática), con cómo es una nota alta y una baja; en pt, además,
enunciador, interlocutor, propósito y género de la consigna de esa semana. El
botón «Ver un texto de nota alta y uno de nota baja» muestra un par de textos
de muestra (uno por tramo: 14, 27, 40) con 2 o 3 anotaciones atadas a filas.
Antes de revisar, 4 casillas de autoevaluación; al revisar, la devolución
estima cada fila con lo que un programa ve (largo y estructuras, conectores,
repeticiones, errores del corrector, que incluye los de la IA si hay clave) al
lado de lo que marcó el alumno.
- **Contenido**: `docs/lang/<código>/grilla_data.js` (`GRILLA_DATA`), escrito a
  mano (it, pt; de cuando tenga Scrivi). Entra en el registro de revisión
  (`grilla`, `grilla-muestras`, `grilla-contexto`).
- **Código**: `js/grilla.js`, sin DOM: `gridHtml`, `selfHtml`, `samplesHtml`,
  `resultHtml`, `score`. Guarda en `state.grilla` (`{semana: {s: [4 bool], at}}`).
- **Tests**: `tools/lib/test_grilla.js` y `tools/lib/smoke_grilla.js` (en Chromium).

**Trampas del castellano (Consultar).** Listas cerradas de lo que el castellano
hace decir mal: género que engaña, acento que engaña, falsos amigos,
preposición o régimen distinto y el castellano que se cuela. No hay contenido
propio: salen del banco (sustantivos con «Género distinto» o «Acento
distinto», errores por categoría), del Lab (`FALSI`, desde `FALSI_WEEK`), de
los heterotónicos de Suoni (`ACCENTO` con `fake`), de los ejercicios del curso
que nombran un falso amigo o el género del castellano y, en alemán, de
`LANG.rules.gender.traps` (las palabras de la semana con der ↔ la, die ↔ el).
Una lista vacía no se muestra; sin ninguna, la entrada no aparece.
- **Código**: `js/trampas.js`: `Trampas.lists`, `summary` (lo ya visto por
  semana o nivel, «N de M dominadas»: dos aciertos seguidos o en
  mantenimiento), `round` (10, lo que no se sabe primero:
  `startRound("trampas", "<lista>")`) y `page` (la sub-pantalla
  `trampas` de Consultar). Reusa los ids del banco, del Lab y del curso; el
  acento escrito y el género calculado van como `trampa:acc:…` y
  `trampa:gen:…`, que vuelven al repaso por `Drills.reviewItem`.
- **Tests**: `tools/lib/test_trampas.js`.

**El camino, la biblioteca y los colores (4.0).** Tres pestañas: el camino
(`oggi`), la biblioteca (`biblio`) y el perfil (`io`). El curso entero
(`percorso`) se abre tocando «Semana N de 52»; leer y practicar (`leggi`,
`frasi`) y «Consultar», desde la biblioteca.

- **`js/camino.js`**: `Camino.pasos(plan, extra)` junta las misiones de
  `weekPlan` en pasos (`PASOS`: lección, palabras, práctica, duelo, historia,
  leer, escucha, escribir, dilema, repaso y prueba) sin perder ninguna: un tipo
  nuevo va a «practica» hasta que se anote. `toca()` da el primero con algo
  obligatorio sin hacer. La semana de hoy y la página de cualquier otra son la
  misma pantalla (`caminoHtml` en `app.js`): paisaje, camino, «Todo lo de esta
  semana» (`todoHtml`) y «También hoy». `caminoExtra` agrega lo que no es misión
  (historia, dilema, texto real, repaso leyendo) y, si la semana no trae duelo,
  el que más costó. Un paso con varias piezas abre su hoja (`openPaso`).
- **`js/iconos.js`**: los módulos siguen escribiendo emojis como señal y
  `Iconos.pinta` los cambia por el dibujo al mostrarlos.
- **`js/buscador.js`**: el índice de todo el curso (`indice`) y la búsqueda. Lo
  que abre es la misma misión que abre la semana.
- **`js/colores.js`** y `LANG.rules.color`: el género en alemán y griego, los dos
  pasados en italiano y portugués, en las lecturas y las historias. Lo que no es
  seguro no se pinta. En griego, además, `LANG.rules.gender`.
- **`js/preposiciones.js`** + `prep_data.js`: una ficha por preposición (idea,
  usos con ejemplos, contracciones que se arman tocando, dibujos de `mapas.js`,
  verbos que la piden, la trampa) y, después, elegir. El tercer elemento de
  `junta` es la semana en que el curso explica esa contracción.
- **`js/verbos.js`** + `verbos_data.js` (alemán y griego): una ficha por verbo;
  `desde` (en el verbo) y `week` (en la pregunta) mandan sobre la semana del tiempo.
- **`js/crase.js`** + `crase_data.js` (portugués): la crase con dos preguntas de sí o no.
- **`js/sentido.js`** + `sentido_data.js`: dos frases casi iguales, cuál va en cada situación.
- **`js/eligiendo.js`**: leer un texto eligiendo entre dos formas (`LANG.rules.elegir`).
- **`solo`** en `boot.js` ORDER: un archivo que tienen solo algunos idiomas.
- **Géneros del alemán**: `tools/de/generos.py` mira el curso y todo lo que se
  lee; después, `build_course.py`. Los del griego que no son palabra de una
  semana están en `E_MAS` (`lang/el/rules.js`).
- **Tests**: `test_camino.js`, `test_buscador.js`, `test_colores.js`,
  `test_preposiciones.js`, y
  `compara_acceso.js <url vieja> <url nueva>`, que abre dos versiones y falla si
  algo que se podía abrir en la vieja no está en la nueva.

**El día, el primer arranque y el progreso.** Durante el curso, lo primero es el camino de la semana
con el paso que sigue (`caminoHtml` en `app.js`): el percorso organiza
el día. El plan por minutos se probó en la 3.0 y desde la 3.2 queda solo para después del curso.
- **Plan del día**: `js/plan.js` (`Plan.today(course, state, minutos, ctx)`, sin DOM): 5, 15 o
  30 minutos con lo vencido del repaso (nunca más de la mitad), el paso siguiente de la semana, un
  bloque de input y uno de producción si la cuerda de output viene baja. Los minutos salen de los
  segundos por tipo de la simulación, calibrados con los tiempos del registro de repasos. Después
  del examen de la semana 52 (`state.phase = "mantenimiento"`), repaso a meses, lectura extensiva,
  escuchas largas, una tarea al azar del tramo y un simulacro cada tres meses.
- **La pantalla**: `js/inicio.js` (la tarjeta «Hoy» con «Empezar» después del curso, una tarjeta de hábito por día,
  las tres pantallas del primer arranque, el cierre del año). Guarda en `state.hoy`, `state.onboard`.
- **Progreso**: `js/progreso.js` (la meta en minutos `state.ritmo`, el reloj de estudio
  `state.tiempo`, un punto por semana en `state.history`, la fecha de cada jefe, la pantalla
  «Tu progreso»).
- **Test**: `tools/lib/test_plan.js`. El atajo `./#hoy` del manifiesto abre Oggi en la semana.
## Las capas y los módulos

Los módulos se ordenan por lo que hacen, no por dónde cupieron. Cada
pestaña es una capa; arriba de cada una va lo de la semana en curso y el
resto queda plegado por sección y, dentro, por estación (la actual abierta).
El plegado, las misiones que llevan módulos al percorso y la pantalla
«Consultar» están en `js/capas.js` (test: `tools/lib/test_capas.js`).

| Capa | Dónde | Qué junta |
|---|---|---|
| **Input** | Leggi / Ler | lo de esta semana (la lectura y la escucha pendientes, el capítulo recomendado de la Biblioteca, los minutos de input en 7 días); después Historias (Martín, Cultura, Inundaciones, cuentos con tus palabras), La settimana / A semana, Lecturas largas, Escuchas largas y Ascolto facile, Biblioteca y la velocidad de lectura |
| **Práctica** | Allena / Treino | lo de esta semana (escenas, el oído, el duelo que se abre, la Clínica, Variaciones); después Laboratorio, Escritura guiada, Duelos, Banco, Escenas por estación y Tres lenguas |
| **Producción** | Scrivi / Escreva (misión) | el texto de la semana, Tres vueltas y Reformulación, la tarea del tramo, la Scrittura del examen |
| **Referencia** | «Consultar» (pantalla `consultar`: se entra desde Allena, Leggi e Io) | el diccionario del curso, Mi gramática, Palabra por palabra, los mapas de preposiciones, las fórmulas fijas, las Trampas del castellano y los contrastes de Tres lenguas |
| **Evaluación** | Percorso | ubicación, jefes, examen C1 |

**Al percorso.** `Capas.missions(w, state)` (una línea en `weekPlan`, como
la del tramo) suma dos misiones opcionales (`opt`, no bloquean la semana):
«Leé un capítulo» desde la semana en que abre el primer libro
(`Biblioteca.openWeek`: la primera semana en que un texto del libro llega al
95 % de cobertura), con el capítulo que elige `Biblioteca.recommend`, y «Tres
vueltas» las semanas que tienen consigna de Scrivi. Desde otra pantalla,
`Capas.open(palabra?)` abre «Consultar».

**Los doce módulos que no tenían documentación:**

- **Escritura guiada** (`js/escritos.js`): el pegamento de tres prácticas
  escritas con lo ya visto, como misiones opcionales de la semana, en Allena
  y, la mitad de las veces, un ítem en la Pausa. Guarda en `state.escritos`.
  Las fuentes son las lecturas hechas, los dictogloss y, desde la 27, la
  lectura larga del tramo y la transcripción de la escucha larga ya hecha;
  un texto largo se trabaja por pasajes, y el largo del pasaje, los huecos y
  las piezas crecen con la semana.
- **Variaciones** (`js/variaciones.js`, `lang/<código>/variaciones_data.js`):
  una frase ya aprendida, reescrita cambiando una pieza (persona, negación,
  cosa, pasado, plural). Va por la ronda de siempre, con Diagnosi.
- **C-test y cloze racional** (`js/ctest.js`): la mitad de cada segunda
  palabra (Klein-Braley) o los conectores y preposiciones (Bachman) de un
  texto que ya leíste. `CTest.level(semana)`: al principio menos huecos y
  palabras de tres letras o más.
- **Ordená el texto** (`js/ordenar.js`): los párrafos, las oraciones o los
  turnos de una escucha, desordenados; los conectores y lo que remite a algo
  ya dicho se marcan como pista.
- **Tres vueltas** (`js/escritura_plus.js`): la consigna de Scrivi escrita
  tres veces en 5, 4 y 3 minutos (el 4/3/2 de Nation), con el corrector
  entre vueltas y la comparación al final. Misión opcional de las semanas de
  Scrivi.
- **Reformulación** (`js/escritura_plus.js`): tu texto reescrito como lo
  diría un nativo (IA con clave; sin clave, el corrector aplicado y el
  modelo), sin marcar errores; las diferencias que tocás van al repaso como
  tarjetas `ep:`.
- **Mapas** (`js/mapas.js`, `lang/<código>/mapas_data.js`): dibujos SVG de
  las preposiciones de lugar (la forma del lugar y el movimiento), dentro de
  la lección de su semana y en «Consultar».
- **Ubicación** (`js/ubicacion.js`): test adaptativo de hasta 25 preguntas
  con los ejercicios del curso; propone la semana de arranque y abre las
  anteriores.
- **Mi gramática** (`js/referencia.js`): todos los bloques de las lecciones,
  buscables, con la regla, la tabla, los usos en lo ya leído y el estado
  (vista, practicada, dominada). Lo que todavía no llegó se consulta con el
  aviso «esto llega en la semana N». Se llega desde «Consultar», desde cada
  bloque de la lección y de la hoja «¿Por qué?» de la corrección (usos
  reales y estado), y desde el cierre de la lección.
- **Desglose** (`js/desglose.js`, reglas en `LANG.rules.desglose`):
  «Palabra por palabra»: clíticos, tiempos compuestos, elisión, locuciones.
  Aparece en la corrección, en el lector de la Biblioteca y en «Consultar»,
  donde se le puede pegar cualquier frase.
- **Tres lenguas** (`js/tres_lenguas.js`, `lang/tres_lenguas_data.js`):
  contrastes italiano ↔ portugués ↔ español (siempre abiertos), el duelo
  «¿de qué lengua es?» (con progreso en los dos idiomas o activado a mano) y
  la categoría de error `otra_lengua`. Guarda en `state.tres` (dentro del
  guardado del idioma y de la copia; el viejo `c1.tres.v1` se copia una
  vez), y lo que se falla en el duelo vuelve al repaso como ficha `tres:<n>`.
- **Frecuencia** (`js/frequenza.js`, `lang/<código>/data/frequenza.json`):
  lemas con nivel y frecuencia; la cobertura por nivel en Io, «Parola o
  no?», los distractores por banda, el modelo de cobertura de la Biblioteca
  y el nivel de cada palabra en el diccionario de «Consultar».

**El diccionario de «Consultar»** (`Referencia.lookup` y `suggest`): una
palabra (o su significado en castellano) con la glosa del glosario, la
semana en que se enseña, el nivel y la frecuencia, la forma verbal
(Desglose), la ficha del banco (género, plural, auxiliar, nota), las
combinaciones que enseñan las notas del curso (en italiano, las
colocaciones con verbo soporte de `tools/it/authored/lessico2.py`, que
quedan en `course.json` con `topic: "collocazioni"`; en portugués, además,
el régimen de los verbos del banco) y de 3 a 5 usos reales ya leídos.

**La velocidad de lectura** (`Letture.speedNote` / `speedCommit` /
`speedCurve`): el lector cronometra desde que se abre el texto hasta
«Terminé» (sin el tiempo con la pantalla oculta y sin medir si se usó el
karaoke), y la vuelta cuenta solo si las preguntas dan 70 % o más. Guarda en
`state.lectura`; en Leggi, la curva del año y los textos para releer contra
el reloj.

**Pruebas en el navegador.** `tools/lib/smoke_modulos.js` (lo llama
`smoke_browser.js` en cada idioma) abre todo esto con `app.js`: Leggi y
Allena con un tope de alto, la lectura cronometrada, «Consultar», la
Biblioteca, la escritura guiada sobre la lectura larga y la escucha, un
duelo, Tres lenguas y Tres vueltas.

**Un aprendizaje que se adapta** (`js/reglas.js`, cargado después de
`referencia.js`).
- **La regla como ficha**: cada ejercicio del curso está enlazado al bloque
  de teoría que lo explica (`Porque.blockFor`); contestarlo abre o alimenta
  la ficha `r:<semana>:<bloque>` (una vez por día). Al vencer, el repaso pide
  una oración nueva de esa regla: del banco, con toda su gramática ya
  enseñada (`Banca.sentenceOk`), o del curso, del mismo bloque. Cuatro por
  día como mucho (`Drills` `RULES_A_DAY`), las falladas siempre.
- **Qué ficha deja cada respuesta** (`Reglas.afterAnswer`, lo usan `settle` y
  la simulación): en las rondas, un reconocimiento acertado y una forma
  escrita bien no crean ficha suelta (quedan en `state.recog`: la próxima vez,
  escritos); una forma fallada vuelve por la ficha de su regla; una oración
  (acertada o fallada) y un reconocimiento fallado, como ficha propia.
- **Transferencia**: `Engine.enqueue(state, id, ítem, opts)` crea una ficha
  para mañana desde cualquier módulo (`state.own`); la usan la lección, la
  lectura, el dictogloss, el C-test y la ubicación. La Clínica abre con «tus
  errores de esta semana» y mezcla esos ítems con los genéricos.
- **Jefe por destreza** (`Drills.buildBoss`): lectura, escucha, producción y
  estructuras (`it.skill`), cada una con su 55 %; otras preguntas si se
  repite el mismo día. xp por costo cognitivo (`Engine.xpFor(v, racha, ítem,
  {old})`) y metas recalibradas (`Engine.goalValue`).
- **Test**: `tools/lib/test_reglas.js`.

**La corrección como aprendizaje** (`js/errores.js`, cargado después de `ia.js`).
- **Un solo objeto de error** (cat, nivel, registro, mal, bien, pista, regla, contraste, fuente,
  seguro) para todo lo que corrige: respuestas cerradas, «Trova l'errore», Scrivi (reglas,
  LanguageTool, IA), dictogloss, la tarea del tramo, Escritura plus y la revisión de Parla.
  `Errores.record` lo anota en `state.errs` y `state.errLog`; lo que la Clínica no conoce
  («grammatica» de LanguageTool, la IA sin tipo) queda en el registro fuera del puntaje.
- **Niveles**: `Errores.level` lee los dos diagnósticos (pt: ok, ok_note, close, wrong; it:
  correcto, aceptable, poco_natural, desliz, incorrecto). Lo aceptable es «✓ Vale» con la nota,
  sin quitar xp ni contar como desliz. El registro formal se pide en «Trova l'errore», en los
  ítems formales y, en la tarea del tramo, según el género (`Tramo.registroOf`).
- **La IA donde rinde**: Scrivi por unión (lo local seguro, lo de la IA sumado, las dos opiniones
  si no coinciden), «🤖 Explicame» con pistas antes de la solución y «Explicame más» en la hoja
  final, el juez de respuestas no previstas (lo que acepta queda en `state.variants`), los
  pedidos con la semana, la gramática vista, las categorías flojas y las marcas locales, y un
  caché en localStorage (`Errores.cache*`) que se exporta con «Correcciones para revisar».
- **«🙋 Mi respuesta es válida»**, sin clave: acepta sin xp, deshace el error y lo anota en
  `state.aiNotes`.
- **«Corregí tu propia frase»** (`Errores.mioAdd`, `mioFromText`): cada error anotado con su
  oración (una respuesta escrita entera, Parla, la rúbrica del tramo; o la oración de un texto
  de Scrivi, el dictogloss, el tramo o Escritura plus, con las correcciones aplicadas) deja una
  ficha `own:mio:…` en `state.own` (`Engine.enqueue`) que vence en dos o tres días: tu oración
  tal cual, «hay 1 error», la categoría como única pista en el segundo intento, y se corrige
  escribiendo contra la corrección guardada. Tope de 3 por día en el repaso (`drills.js`,
  `MIO_A_DAY`) y de 40 guardadas; la Clínica no las adelanta. La ficha fallada no crea otra;
  tampoco una opción elegida, un hueco ni «Trova l'errore», y «Mi respuesta es válida» la borra
  (`Errores.unrecord`). En un texto, cada corrección va donde la vio el corrector (o, sin eso,
  donde está esa palabra si es un solo lugar); si alguna no se puede ubicar, no hay ficha.
  Test: `tools/lib/test_mio.js`.
- **Tests**: `tools/lib/test_errores.js`; en el navegador, `tools/lib/smoke_correccion.js`
  (con la IA simulada; lo corre `npm run smoke`).

## 4.1 · Ejercicios que exigen, con un plan (diciembre de 2026)

Nace de la auditoría jugada (`auditorias/2026-12-exigencia.md`).

- **Las opciones** (`docs/js/rivales.js`). `Rivales.learn(course)` junta las
  palabras que el curso usa de verdad; `Rivales.of(palabra, {week, text…})`
  devuelve las formas que compiten. Si la consigna enfrenta dos («*hatte* o
  *war*»), son ésas (`Rivales.named`). Si no: el contraste chico del idioma
  (`pairs`: als / wie); del verbo, la misma persona en el tiempo con que se
  confunde (`swap`, si la consigna nombra el tiempo) o en el que está mal se
  diga lo que se diga (`versus`, `anchor`, si no lo nombra), y otra persona solo
  donde la oración dice quién es (`open`); del artículo, la contracción y el
  pronombre, los otros de su clase; del sustantivo y el adjetivo, sus otras
  formas. Nunca una palabra que aparece por primera vez en una semana posterior.
  Lo de cada idioma está en `LANG.rules.rivals` (el encabezado de `rivales.js`
  explica cada campo); `own` son las escritas a mano, por id. Con eso arman sus opciones `Drills.recognitionOf` (la
  primera vez de un ejercicio de escribir: se elige, o se arma con piezas que
  sobran; sin dos rivales reales, se escribe), los huecos de las lecciones
  (`Lezione` `gapQuestion`), la ficha de una palabra (`Referencia.exercises`) y
  «Adiviná» (`Frasi.guessItem`).
- **El orden de las opciones**: el curso pone la buena primero, así que
  `startRound` las mezcla (`Drills.mixOptions`); verdadero / falso queda fijo.
- **La práctica de la semana** (`docs/js/rondas.js`): tres rondas con su
  cantidad (elegir 10, escribir 8, mezclar 10), guardadas en
  `state.weekStats[n].rondas`. Una ronda queda con 60 % a la primera o a la
  segunda vez. Las semanas ya superadas antes (20 respuestas bien) siguen
  superadas.
- **Las rondas tienen un total fijo** (`round.n`): lo fallado vuelve al final,
  tres a lo sumo, como «Para revisar».
- **Lo obligatorio** (`CORE` en `app.js` `weekPlan`): lecciones, palabras,
  práctica, el duelo de la semana, su lectura y Dominala (20 preguntas).
- **Leer eligiendo**: los lugares de cada lectura están escritos a mano en
  `docs/lang/<código>/eligiendo_data.js` y los controla
  `tools/lib/check_eligiendo.js`; al terminar siguen las preguntas.
- **El repaso** no trae preguntas de argumento de lecturas viejas, y un chequeo
  de lección vuelve con otra pregunta de la misma regla (`Lezione.check`).
- **Medir**: `node tools/audit/exigencia.js <código> [--ver <sesión> <semana>]`.

## 4.2 · Un paso por vez (diciembre de 2026)

- **El final de una ronda o de una lección** (`nextStepHtml` en `app.js`): un
  solo botón, la primera misión obligatoria que falta (`weekPlan`), y «Listo por
  hoy». Los errores se listan con su oración, lo que se puso y el porqué
  (`missHtml`, con `why` en `round.log`).
- **Fichas de verbos en los cuatro idiomas** (`docs/lang/<código>/verbos_data.js`).
  En italiano y portugués no traen tablas: las arma `verbos.js` con el
  conjugador (`Conj`).
- **La ronda «Mezclar»** suma dos de «La misma frase, otro sentido» y un verbo.
- **Un duelo para cada semana**: los propios de la semana o uno de una anterior
  que quedó sin usar (`Duelli.deLaSemana`).
- **Palabras**: tandas de hasta ocho; desde la semana 27, la misión pide verlas
  todas y escribir doce.
- Ningún ejercicio de elegir se contesta por el largo de la opción buena: se
  emparejaron unos 190 en los cuatro idiomas. Lo mide
  `tools/lib/test_exigencia.js`.


## 4.3 · Usar el idioma para averiguar algo (diciembre de 2026)

- **El expediente** (`docs/js/expediente.js`, datos en
  `docs/lang/<código>/expediente_data.js`): ocho casos por idioma, con papeles
  de época inventados sobre un hecho real. La pista está en la gramática: cada
  papel deja en la libreta lo que el alumno entendió, bien o mal, y recién al
  acusar la app dice si algo no cierra. Los papeles van sin colores
  (`renderText` con `pista`): dirían el caso y el género. `state.casos`.
- **Antes y después de leer** (`docs/js/hilo.js`): una pregunta para adivinar
  (`antes_data.js`), que apunta a lo central del texto porque adivinar solo
  ayuda a retener eso mismo; y al terminar, dos lecturas del mismo hilo, una
  de otro idioma si se estudia (`docs/lang/hilos_data.js`; los títulos los saca
  `node tools/lib/build_hilos.js`). `state.antes`.
- **Lo propio de cada idioma** (`docs/js/finos.js`): el oído en la oración
  (`oido_data.js`), «Suena bien, ¿pero se dice?» (`calcos_data.js`, italiano,
  portugués, alemán y griego) y las cadenas de casos (`cadena_data.js`, alemán y griego; las
  dibuja `eligiendo.js`). Lo fallado vuelve en el repaso, y también lo de «La
  misma frase» y los verbos, que antes no volvía.
- **«Entender la gramática» en griego** (`docs/lang/el/lab_data.js`).
- **La sesión alterna** (`alterna` y `aire` en `app.js`): después de dos cosas
  iguales sigue otra (las palabras no esperan a las lecciones), y tras trece
  pantallas ofrece un caso, la historia o una lectura.
- **Palabras**: la mitad se pregunta adentro de su ejemplo y cada una se escribe
  unos ejercicios después, no todas juntas al final.
- **La portada** abre con lo que quedó en suspenso (`intriga` en `app.js`): el caso
  a medias, el episodio de hoy o un caso nuevo; uno solo.
- **Avanzar**: desde la semana 5, con las lecciones leídas y Dominala aprobada se
  abre la siguiente (`pendingToAdvance`); lo que falta queda ofrecido.
- **Repaso**: hasta 12 fichas, al empezar el día, tres con la misma consigna y
  cuatro del mismo tema; lo acertado la única vez que se vio no vuelve antes de
  diez días (`COPIA` en `drills.js`). Volver a los siete días recién se nota
  (`VUELVE`).
- **Chequeos de lección**: `why` en la fuente (hasta 140 letras) dice por qué esa
  respuesta; en medio de una tabla solo se pregunta lo que ya se mostró.
- **Verdadero, falso o no se dice**: dos de los tres, en cualquier orden.
- **Jugar como el alumno**: `tools/audit/jugar/` y los informes de las dos rondas
  en `auditorias/2026-12-jugando/`. Lo que sigue, en `auditorias/TRASPASO.md`.
- Controles: `tools/lib/check_expediente.js`, `tools/lib/test_expediente.js` y
  `tools/lib/test_segunda_vez.js` (la regla tapada no muestra la respuesta).

## 4.4 · Todo dice lo mismo (diciembre de 2026)

La lección es la regla; todo lo demás apunta a ella y no la contradice.

- **La lupa** (`tools/audit/reglas.js`, sobre `tools/lib/dichos.js` y
  `tools/lib/coherencia.js`): junta todo lo que la app afirma de una forma, venga de
  donde venga (lección, chequeo, ejercicio, duelo, «Entender la gramática», ficha,
  lectura, calco). `node tools/audit/reglas.js de "seit|vor"`, `--bloque S B`,
  `--choques` (lo que un lado da por bueno y otro por malo), `--rechazos` (una
  respuesta buena que otro ejercicio no acepta), `--parecidos`.
- **La lección de cada cosa suelta** (`docs/lang/<código>/apoyo_data.js`,
  `docs/js/apoyo.js`): cada duelo, par de «La misma frase», tema de «Entender la
  gramática», calco y cadena dice de qué bloque de qué lección sale. De ahí salen
  «¿Por qué?» y «📖 La regla».
- **Qué era lo que tocaste** (`Devolucion.queEs`): al fallar eligiendo, además de por qué
  va la buena, qué es la otra: «*hätte*: Konjunktiv II, con *ich* o *er/sie/es*»,
  «*seit*: desde, desde hace».
- **Tocar una palabra** también en alemán y griego (`data/toque.json`, lo arma
  `tools/lib/build_glosario_curso.js`; lo que falte o esté mal, en
  `tools/de/glosario_curso.txt` y `tools/el/glosario_curso.txt`). Antes de contestar no muestra el artículo ni
  la forma que se pide.
- **La corrección** compara con la respuesta aceptada más parecida a lo escrito
  (`Devolucion.target`), y en alemán y griego da una pista y un segundo intento, como
  ya hacían italiano y portugués.
- **Elegir, en la oración**: una traducción para elegir es la oración con un hueco, no
  cuatro oraciones iguales (`Rivales.hueco`).
- **La lectura de la semana** es una sola (`lecturaDe`: ideas, cultura, historia y
  después lo cotidiano) y la primera vez se lee eligiendo.
- **Los casos** siguen: lo leído mal vuelve en el repaso con su papel, y están en los
  hilos con las lecturas.
- **El debate por escrito** corrige sin clave de IA en italiano y portugués.
- **La corrección, por dentro** (`auditorias/2026-12-correccion.md`): `docs/js/juez.js` es el
  único que decide qué vale una respuesta escrita (la app, las pruebas y
  `tools/audit/corrige.js` lo usan); `docs/js/orden.js`, lo que en alemán y griego vale siempre
  (otro orden, dos escrituras; las listas de cada idioma, en `LANG.rules.orden`);
  `docs/js/hoja.js`, qué frase de la nota se muestra y qué palabras se marcan. Las respuestas
  buenas que faltaban están en `tools/lib/alternativas/<código>.json` y las suma el build.
  «Casi» es un dedo que se fue; otra palabra que existe está mal, y se dice cuál es. Si no hay
  una regla que la contradiga, la app dice «No la tengo anotada» y la deja dar por buena.
- **Enigmas** (`docs/js/enigmas.js`, `docs/lang/<código>/enigmas_data.js`,
  `auditorias/2026-12-enigmas.md`): cuatro formatos en los que se averigua algo leyendo y nadie
  pregunta «¿qué dice acá?». Los controla `tools/lib/check_enigmas.js`; sus textos entran en
  `test_norma43.py`.
- **Enredos** (`docs/js/enredos.js`, `docs/lang/<código>/enredos_data.js`,
  `auditorias/2026-12-enredos.md`): los verbos cortos que se pisan (*ir, vir, ver*), con su mapa
  sobre el castellano, sus claves y una ronda que vuelve otro día. `Enredos.nota` anota, en
  cualquier ejercicio, cuando se puso un verbo por otro; `Enredos.aviso` lo ofrece.
- **Claves, viñetas y contrastes** (`docs/js/claves.js`, `vinetas.js`, `vinetas_dic.js`, `contrastes.js`;
  `auditorias/2026-12-claves.md`): la pregunta que decide, un dibujo por respuesta y con qué recordarla,
  en la lección, el duelo y la corrección. Los contrastes son enredos (viven en `Enredos.DATA`, con su
  ronda y su aviso) que preguntan por el modo del verbo o por la preposición.
- Controles nuevos, todos en `npm test`: `test_corrige.js`, `test_hoja.js`,
  `check_enigmas.js`, `check_enredos.js`, `check_claves.js`, `test_preguntas.js`, `test_coherencia.js`, `test_apoyo.js`,
  `test_norma43.py`, `test_tablas.js`, `test_pista.js`, `test_toque.js`,
  `test_quees.js` y `test_porque_propio.js` (cada «falso» de una lectura cita el
  texto, y cada oración de «Entender la gramática» y cada chequeo tienen su porqué). Lo revisado a mano y dado por bueno está, con su porqué, en
  `tools/lib/coherencia_vistos/` y `tools/lib/evidentes/`.
- `npm run test:rapido` (`tools/lib/correr.js`) corre todo en paralelo;
  `npm run test:rapido -- de` corre lo que nombra al alemán.

## 4.5 · Qué contesta a un error (diciembre de 2026, sin publicar todavía)

- **Tropiezos** (`docs/js/tropiezos.js`, `docs/lang/{de,el}/tropiezos_data.js`,
  `auditorias/2026-12-tropiezos.md`): alemán y griego no tienen diagnóstico; cuando lo que cambia es una
  palabra, el orden, una terminación o algo que falta, dice la regla. El juez lo consulta después de los enredos
  y los contrastes; `Claves.entre` pone los dibujos del duelo de esa pareja.
- **Lo que se explica es lo que se muestra**: el diagnóstico se rehace contra `Devolucion.target`.
- **`Juez.castellana`**: una palabra del castellano que en el otro idioma se dice distinto no «existe» por
  estar citada en una lista, ni «puede que valga».
- **`disp`** en `contrastes_data.js`: los modos que pide una palabra (*benché*, *embora*), aunque se hable de un hecho.
- Controles: `test_tropiezos.js`; casos nuevos en `test_corrige.js`.
