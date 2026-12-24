# Traspaso: seguir mejorando la app

Para la sesión que sigue, que arranca sin haber visto nada de lo anterior. Leé esto entero, después `CLAUDE.md`
(las normas mandan) y las secciones 4.0 a 4.3 de `ARQUITECTURA.md`.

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
- Pidió expresamente **revisar la coherencia de las reglas de los ejercicios** (ver abajo).

## Lo que ya se sabe que engancha, y lo que no

Jugada dos veces por agentes que hacían de él, un informe por idioma y por ronda
(`auditorias/2026-12-jugando/`; lo de la ronda 2 que quedó sin hacer está ahí):
- **Engancha:** los expedientes (`expediente_data.js`, ocho casos por idioma), las historias por entregas con su apuesta para la próxima, la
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

## Primera tarea: la coherencia de las reglas de los ejercicios

Recorrer las cinco reglas de `CLAUDE.md` contra toda la app, idioma por idioma, y dejar un control de lo que se pueda controlar:
- **Nada antes de explicarse.** Lo de la 4.3 (expedientes, cadenas, oído, calcos) todavía no pasa por el control de gramática y vocabulario
  (`sillabo.py`, `lessico.py`, `vocab_norma.py`): cadenas y oído no tienen dónde poner una glosa.
- **Que exijan.** Opciones que existen, compiten y no se descartan de vista (`rivales.js`; en oraciones largas todavía sale alguna absurda).
- **Principio y fin.** Toda ronda dice cuántas son.
- **Nada de memoria** de un texto que no está a la vista.
- **Que no se contradigan.** La lección, el chequeo, el ejercicio, el duelo, «Entender la gramática», la ficha y la corrección tienen que decir lo mismo de la misma
  regla, y una respuesta buena no puede figurar mal en otro lado. Las que aparecieron jugando están corregidas; falta el barrido completo:
  regla por regla, juntar todo lo que la app dice de ella y compararlo.

## Ideas que quedaron

- Más expedientes: gustan más que nada, y entre las semanas 7 y 14 no hay ninguno.
- Que la lectura obligatoria de la semana sea «leer eligiendo», y que sea la de historia o ideas cuando la hay.
- El porqué de los chequeos según la opción tocada; el porqué propio de cada ítem en «Entender la gramática» (`lab.js` arma uno por tema).
- Que las pistas mal leídas de un caso vuelvan en el repaso.
- El debate por escrito casi no corrige.
- Casos y episodios adentro de los hilos (`hilos_data.js`).

## Detalles del núcleo sin resolver

- `lezione.js`, `tableQuestion`: «scrivere → lui» no dice el tiempo cuando las opciones son del mismo verbo (italiano, semanas 24, 30 y 37).
- `engine.js`: un caso mal puesto puede salir «casi» si otra respuesta aceptada tiene una palabra más o menos (griego, el26-015).
- `diagnosi.js` elige la primera respuesta aceptada para comparar, y no la más parecida a lo que se escribió (italiano, d06-061).
- `rivales.js`: en traducciones largas todavía aparece alguna opción que se descarta de vista (alemán: «Ich kann … hast»).
- La palabra escrita sin su artículo se marca mal sin decir que era solo eso; falta el porqué de un «falso» fallado en las lecturas.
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
