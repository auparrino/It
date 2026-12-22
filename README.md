# La Via C1 · Rumo C1 · Weg C1 · Δρόμος C1 — idiomas hasta C1 en un año

Una sola app para hispanohablantes rioplatenses con dos cursos completos y dos que arrancan:

| | Idioma | Estética | Detalle |
|---|---|---|---|
| 🇮🇹 **La Via C1** | Italiano, de cero a C1 (CILS / CELI / PLIDA) | La Costiera Amalfitana: mayólicas, limones, Playfair Display | [README-italiano.md](README-italiano.md) |
| 🇧🇷 **Rumo C1** | Portugués de Brasil, de cero a C1 (Celpe-Bras) | Carioca: el calçadão, el mar de Ipanema, el Pão de Açúcar | [README-portugues.md](README-portugues.md) |
| 🇩🇪 **Weg C1** | Alemán desde cero hasta C1 en 52 semanas (los niveles del Goethe-Zertifikat, A1 a C1) | Baviera y Múnich: los rombos celestes y blancos, los Alpes, el Brezel, el cartel de madera del Wirtshaus, Grenze Gotisch | [README-aleman.md](README-aleman.md) |
| 🇬🇷 **Δρόμος C1** | Griego moderno desde el alfabeto: la primera temporada, 13 semanas de A1 a A2 (el resto hasta C1, planeado) | Las islas del Egeo: el blanco de cal, el azul de las cúpulas, la greca, GFS Didot | [README-griego.md](README-griego.md) |

**La 4.0: todo el contenido en un solo camino.** Al abrir la app está tu semana,
con el paisaje de cada idioma y los pasos en orden; siempre se ve cuál sigue.
Debajo, «Todo lo de esta semana», por si querés más. En la **biblioteca** está
todo lo que trae el curso, con un buscador. Y al leer, **lo que más se confunde va
con color**: el género en alemán y en griego, los dos pasados en italiano y en
portugués; tocando una palabra se ve por qué está así.

Los cuatro comparten el mismo motor y la misma didáctica (el alemán y el griego, por ahora, con lo esencial): 52 semanas en cuatro
estaciones con jefes, lecciones en pasos cortos con chequeos, repaso
espaciado con FSRS, diagnóstico de los errores típicos del hispanohablante
con pistas antes que respuestas, frases de conversación, lecturas graduadas,
pares mínimos, dictogloss, duelos, escritura libre y un examen final C1. Cada
palabra de la semana y cada frase traen **cómo se usa**: la construcción, el
régimen, el género, el contraste con el español.

Al abrir la app elegís el idioma, y lo cambiás cuando quieras desde el
perfil. Cada idioma guarda su propio progreso (quien ya estudiaba italiano
sigue donde estaba).

## Las respuestas, con el teclado de la app

En el celular, las respuestas en la lengua del curso se escriben con un
**teclado propio** que aparece en pantalla, con la distribución del idioma
(QWERTY con *à è ì ò ù*, con *ã ç õ*, o con *ä ö ü ß*; en griego, el
teclado griego entero, también en la computadora) y sin el
autocorrector en castellano. Una página web no puede poner el teclado del
teléfono en otro idioma (Chrome en Android no se lo pide al teclado; Safari
tampoco), así que este es el camino. Con ⌨️ volvés al teclado del teléfono
cuando quieras, y la app lo recuerda (también se elige en el perfil).

## La IA, con Claude Haiku

La corrección con IA, las pistas, el role-play y las historias usan
**Claude Haiku** (`claude-haiku-5-5`, de Anthropic) con una clave tuya
(*console.anthropic.com → API keys*). La clave queda en el teléfono; la API
se paga por uso, y con Haiku son centavos. Si Anthropic contesta que la clave
«is not scoped to a workspace», en el perfil va también el ID del workspace
(`wrkspc_…`, en *Settings → Workspaces*): la app lo manda en el encabezado
`anthropic-workspace-id`.

## En el celular

Es una app web instalable (PWA) que funciona sin internet y guarda todo en
el teléfono. Publicá `docs/` con GitHub Pages (*Settings → Pages → Deploy
from a branch*, carpeta `/docs`), abrí la URL una vez con internet y agregala
a la pantalla de inicio. `?lang=it`, `?lang=pt`, `?lang=de` o `?lang=el` en la URL abre
directo un idioma.

## Qué es cada palabra

En la corrección de cada ejercicio, «🧩 Qué es cada palabra» muestra la oración
con la **clase** de cada palabra debajo (artículo, sustantivo, verbo,
preposición…). Sale de los datos del curso, sin internet, en italiano y
portugués (`docs/js/rol.js`): lo que puede ser dos cosas se dice («verbo o
sustantivo») y lo que no está en el banco queda sin rótulo, nunca se adivina.
La **función** de cada parte (sujeto, objeto directo, objeto indirecto,
complemento…) se pide a la IA con tu clave y va rotulada como generada: con
reglas simples falla donde más importa (en *Mi piace il caffè* el sujeto es *il
caffè*).

## Leer es el centro: la lectura del día

Con un libro cargado en la lectura guiada (`docs/js/libro.js`), la pantalla de
hoy lo muestra con un toque para seguir donde quedaste. La meta del día son
10 oraciones (unos 10 minutos). Al llegar, «Listo por hoy» dice cuánto leíste,
qué porcentaje del libro llevás y con qué oración seguís mañana, y ofrece un
**desafío** de hasta cinco preguntas armadas con lo que leíste: la oración con
una palabra sacada, su traducción a la vista y cuatro opciones de esas mismas
páginas. El desafío no crea fichas de repaso.

La pantalla de lectura abre directo en el texto, con una cabecera de un
renglón (tramo, oración, lo de hoy y una barra). La explicación de una oración
aparece debajo de ella en el celular y al costado del texto en la computadora,
sin taparlo; los botones dicen qué hacen («Escuchar», «Tapar ayuda») y las
flechas ← → pasan de oración. El contexto, la gramática y las preguntas del
tramo quedan en «Más de este tramo».

Con ese mismo libro, **la gramática de la semana se practica con sus
oraciones** (`Libro.gramatica`): de lo que ya leíste se eligen oraciones con un
verbo en un tiempo que el curso ya te enseñó, se saca el verbo y lo escribís.
La consigna da el infinitivo, el tiempo y la persona, y la traducción está a la
vista. Solo entran formas sin ambigüedad.

## Una tarea para algo: «Te llegó un mensaje»

Con tu clave de IA, en la pantalla de hoy: llega un mail, un aviso o un mensaje
escrito para tu nivel y con los tiempos que ya viste; contestás dos preguntas
de comprensión y lo respondés por escrito (doce palabras o más). Te contesta el
personaje, y la app dice si lograste lo que se pedía y qué corregir. El mensaje
y la corrección son de la IA y van rotulados; `docs/js/tarea.js` los valida
antes de mostrarlos (las correcciones tienen que citar algo que escribiste).

## Los tres idiomas en una pantalla

La pantalla de hoy muestra los otros idiomas que estudiás en ese dispositivo:
cuántas fichas tienen para repasar y si hoy ya los repasaste, con un toque para
pasar a ese idioma y arrancar su repaso. Al terminar un repaso, la pantalla de
resultado ofrece seguir con el del idioma que falta.

## Cortes naturales

Al terminar una lección o una ronda con trece o más pantallas seguidas, lo
principal pasa a ser «Listo por hoy» y lo que sigue queda como segunda opción.
Una lección de dieciocho pasos o más ofrece además cortar por la mitad, y queda
guardada donde estabas.

## La corrección, en una línea

Después de cada respuesta se ve lo justo: si estuvo bien, la forma correcta, lo
que escribiste y una línea con el porqué. «Ver más» abre el resto (la regla
entera, las otras opciones, palabra por palabra, «No lo entiendo», «Mi respuesta
es válida»). Con *Corrección completa*, en el perfil, sale siempre larga.

## Una historia por entregas

En cada idioma hay una historia real en diez episodios, uno por día de estudio:
la condena de Giordano Bruno (italiano), la guerra de Canudos (portugués), el
carpintero Georg Elser (alemán) y el caso Lambrakis (griego). Cada episodio se
lee en tres minutos con la gramática de su semana (3 a 7) y corta en un punto de
intriga: decís qué creés que va a pasar y al otro día lo comprobás. Al final de
cada uno hay una idea de historia, política, filosofía o sociología, y al
terminar, las fuentes. Está arriba de todo en la pantalla de hoy.

Cuando termina, sigue otra de veinte episodios (semanas 8 a 26): el secuestro de
Matteotti (italiano), la psiquiatra Nise da Silveira (portugués), el Círculo de
Viena y el asesinato de Moritz Schlick (alemán) y el barco *Mataroa* (griego).

- **💬 Para discutir**: cuatro episodios dejan un dilema. Elegís una postura, la
  defendés en tres o cuatro oraciones y te contestan con el argumento contrario;
  con tu clave de IA, además te corrige.
- **📰 Un texto de verdad por mes**: un párrafo real, sin adaptar. Tocás lo que
  no entendés y ves qué parte entendiste, comparada con los meses anteriores.
- **🎧 Para escuchar** (en Leer): las lecturas que ya leíste, una atrás de la
  otra, con voces grabadas; retoma donde quedaste.

## Repasar leyendo

Si un texto ya abierto junta cuatro o más palabras vencidas, el repaso del día se
ofrece dentro de ese texto (`docs/js/repasoleer.js`): las palabras aparecen
marcadas, tocás una, elegís qué significa en esa oración y su ficha se mueve.
Las que no recordaste vuelven mañana. «Con fichas» sigue al lado, y es el camino
para la gramática. Después de tres días sin entrar, la pantalla de hoy empieza
por ahí.

Al leer, una palabra que ya buscaste otro día primero se pregunta («¿te
acordás?») y con otro toque se ve. Si la buscaste en dos días distintos, podés
sumarla a tu repaso, con la oración donde la encontraste.

Algunas palabras del texto traen otra pregunta: por qué van de esa forma
(«¿por qué *gli studenti* y no «i studenti»?»). Son tres por texto como mucho.

## El repaso, primero

Si hay fichas vencidas, el botón principal de la pantalla de hoy es el repaso
del día (una tanda de 20; dos si hay más de 60 atrasadas) y la misión nueva
queda al lado. Lo que se falla escribiendo vuelve en la misma ronda para
escribir, con una pista. El tiempo que tardás en contestar no cambia cuándo
vuelve una ficha.

## En la computadora

La misma app se instala en Windows como aplicación de escritorio (ventana
propia, ícono en Inicio y en la barra de tareas, sin internet): abrí la URL en
**Edge** (*⋯ → Aplicaciones → Instalar este sitio como una aplicación*) o en
**Chrome** (el ícono de instalar de la barra de direcciones).

- **Pantalla ancha:** las pestañas van arriba, en la cabecera, y la corrección
  sale al costado de la pregunta en vez de taparla.
- **Teclado:** `1`-`9` eligen la opción, la ficha o la nota de la tarjeta;
  `Enter` o `Espacio` siguen; `Backspace` saca la última ficha. En una caja de
  texto `Enter` manda la respuesta y, ya corregida, sigue.
- **Acentos:** `Alt` + número escribe la letra de la fila de acentos de la
  caja (`Alt`+`1` = la primera).
- **Hoy en dos columnas:** el plan a la izquierda; xp, atajos, frase del día y
  calendario a la derecha, abiertos.
- **Según el dispositivo:** con las lecciones de la semana hechas, al lado de
  «Seguir» la app ofrece la misión que mejor le queda a ese dispositivo: en la
  computadora, la de escribir largo (el texto de la semana, el dictogloss,
  traducir); en el celular, una corta si la que sigue es de escribir largo. No
  cambia el orden del percorso.
- **Lampo escrito:** 90 segundos tipeando entera una frase que ya viste, sin
  castigo por errar (la correcta queda un momento a la vista).
- **Sincronizada con el celular:** en *Io → Tu copia → Sincronizar con tu
  GitHub Gist* se pega el mismo token en los dos; «📱 Pasar al celular» lo
  muestra como un código QR para no tipearlo (el celular pregunta antes de
  guardarlo). Con «Sincronizar sola», la app trae lo del otro dispositivo al
  abrirla y sube lo de este al terminar cada ronda. Si avanzaste en los dos sin
  conexión, junta las dos copias: cada ficha con su repaso más reciente, y los
  días, lecciones y medallas de los dos lados (`docs/js/nube.js`: `plan`,
  `mezclar`).

`npm run smoke:pc` lo prueba en el navegador (teclado, pantalla ancha y la
sincronización entre dos dispositivos con un GitHub simulado).

## Cómo está hecha

Un **núcleo** común (`docs/js/`) y un **paquete** por idioma
(`docs/lang/it/`, `docs/lang/pt/`, `docs/lang/de/`) con su conjugador, su
diagnóstico, su contenido, su interfaz y su tema. Un arreglo en el núcleo vale
para todos los idiomas. Detalle en [ARQUITECTURA.md](ARQUITECTURA.md); para aportar
contenido, [CONTENIDO.md](CONTENIDO.md); las auditorías, en
[auditorias/](auditorias/README.md).

```sh
npm run build      # compila banco, curso, tramo C1 y Biblioteca de los dos idiomas
npm test           # los tests de cada idioma, los comunes y los chequeos de contenido
npm run lint       # eslint sobre docs/
npm run sim        # un año simulado en cada idioma (falla si algo no se puede jugar)
npm run smoke      # la app entera en Chromium (necesita Playwright)
npm start          # http://localhost:8000
```
