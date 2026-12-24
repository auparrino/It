# Jugar la app como el dueño

Consigna para quien juega (una persona o un agente por idioma). La app, congelada: copiá `docs/` a una carpeta temporal y servila en un puerto
propio (`python3 -m http.server NNNN`), así nadie la cambia mientras jugás. NO toques el repo; trabajá en una carpeta temporal tuya.
La app ignora a propósito los toques en los primeros ~350 ms de cada pantalla: esperá como una persona.
Playwright: `NODE_PATH=$(npm root -g) node x.js`, chromium.launch() sin opciones, 390×844, serviceWorkers:"block". Un navegador a la vez, comandos de un minuto, no lances agentes.
`window.__test`: state(), item(), round(), screen(), mission(kind,arg,week), solve(), fast. La fecha se adelanta con
`page.clock.install({time})` y `page.clock.setSystemTime(ms)` + recargar (ejemplo entero: tools/audit/jugar/yo.js, un bot que ya juega
solo; vos jugás MEJOR: pensás cada respuesta).

## Quién sos
Adulto rioplatense, lee historia, política y filosofía. Estudia varios idiomas a la vez para ENTENDER, unas 3 veces por
semana, a la noche, 10-12 minutos. Sus palabras: «este ejercicio es una estupidez… no hay fin»; «me sirven mucho los
ejercicios de elegir el caso, el verbo»; «sin voludeces estilo rachas o cofres»; deja de entrar porque ejercitar lo aburre y
las sesiones se hacen largas; no siente que avance. No quiere hablar ni que le midan la velocidad. Se equivoca como quien habla
castellano: traduce palabra por palabra, lee el primer sustantivo como sujeto, confunde lo parecido.

## Qué hacer
1. **Jugá 8 días** (día 0, 2, 4, 7, 9, 11, 14, 16) desde el arranque de la semana 5 (poné s.unlocked=5, s.onboard={step:3,at:1},
   s.totals.attempts=300, y las semanas anteriores leídas: mirá yo.js), 10-12 minutos cada uno, eligiendo CADA VEZ lo que él tocaría
   (no siempre el botón grande). Escribí un diario: qué abrió, qué sintió, dónde bostezó, dónde quiso seguir, por qué cortó.
   Después 3 días en la semana 22 y 3 en la 40.
2. **Los 5 expedientes, enteros y en serio**: leé cada papel sin mirar los datos, anotá lo que entendés, acusá. ¿Intriga? ¿Se
   puede resolver solo con los papeles? ¿Queda algún otro culpable posible? ¿La lectura mala es la que tienta? ¿Alguna pista
   sobra, se contradice o se regala? ¿El idioma está impecable (sos también profesor nativo)? ¿El «Algo no cierra» ayuda o arruina?
3. **Lo demás nuevo**, todo: oído (los pares: ¿las dos oraciones son naturales?, ¿el porqué es cierto?), calcos (it, pt: ¿los que
   «están mal» están mal de verdad?, ¿los «bien» son lo más natural?), cadenas (de, el: ¿cada hueco admite UNA sola forma?), «Entender la
   gramática» (de: los 6 últimos; el: los 12), la pregunta antes de leer (40 al azar: ¿da ganas de leer?, ¿la respuesta es cierta según el
   texto?), los hilos (20 finales de lectura: ¿la que ofrece es la que querría?).
4. Mirá con capturas que nada se corte, se superponga ni quede sin salida. Equivocate, dejá cosas a medias, volvé.

## Qué entregar
un XX.md en la carpeta que te digan con: el diario (corto, honesto); ERRORES (archivo, id, texto exacto, qué está mal,
arreglo exacto; solo lo verificado); LO QUE ABURRE O FRENA (pantalla, pasos, arreglo concreto); LO QUE ENGANCHA y conviene
tener más; y las 5 mejoras que harías mañana, por impacto en que él vuelva a abrir la app el jueves. No infles: un hallazgo falso cuesta más
que uno perdido. Nada de rachas, premios, velocidad ni hablar. Respuesta final: los 12 hallazgos más importantes, una línea cada uno, y las 5 mejoras.
