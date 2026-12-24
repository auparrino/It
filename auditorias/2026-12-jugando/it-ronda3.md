# Italiano, partida corta (copia congelada, v4.4, puerto 8813)

Jugué unas 230 respuestas: cerca de 130 errores a propósito y unas 60 respuestas buenas dichas de otra manera.
Aviso: mientras jugaba, el repo siguió cambiando (`enredos.js` ya tiene viñetas). Todo lo de acá es de la copia congelada.
Los ratos los jugué de corrido, sin cronometrar los 10 minutos. En las dos rondas de la semana 25 el sorteo cambió y casi todo salió bien: ahí los errores son los de la lección, el duelo y la lectura.

## Diario

- **Rato 1, semana 10 (lecciones 1 y 2, palabras).** Va rápido y se entiende. Puse *Te chiamo* y la respuesta fue exacta: «*Te* es para después de una preposición: *con te*». *Lo telefono*, también. Las palabras (5 nuevas, 8 preguntas) están bien de largo.
- **Rato 2, semana 10 (lección 3, rondas 1 y 3).** Diez preguntas y termina. Lo mejor fue «¿Cuál dirías?» (*Sono qui per / da tre giorni*). Bostecé con «i bambini → miei · suoi · tuoi · loro»: se contesta sin saber nada.
- **Rato 3, semana 10 (ronda 2, duelo, lectura eligiendo).** El duelo *lo / gli* es lo que más sirve, y la lectura repite justo eso con un porqué por hueco. La ronda 2 cierra feo: la lista «Para mirar otra vez» me tacha en rojo lo que contesté bien. La lectura (el regalo para la abuela) es de chicos; con *Roma senza re* al lado, él elige la otra.
- **Rato 4, semana 25 (lección 1, rondas 1 y 2).** Clara. «Credo che ha ragione» está bien explicado: «*Ha* lo daría por hecho». Un chequeo muestra la fila equivocada de la tabla (error 9).
- **Rato 5, semana 25 (duelo, lectura).** El duelo indicativo/congiuntivo con «¿qué te lo dijo?» es lo más útil de la semana. La lectura tiene siete huecos con siete porqués ciertos y cortos.

## ERRORES (verificados)

### El motor
1. **Lo que contestaste bien sale tachado en rojo.** `docs/js/app.js`, `missHtml` (~5826), y la hoja de «¡Eso es!».
   Puse *li*, me dio la pista, corregí a *loro* (aceptada). La hoja dice «¡Eso es! gli · Pusiste ~~loro~~», y al final: «para ellos → gli · pusiste ~~loro~~». El error de verdad (*li*) no aparece. Igual con «Roma è più grande di Firenze, però Firenze è più bella» (el error era *che Firenze*) y con «A che ora parte esattamente l'aereo?».
   Arreglo: si la respuesta final fue aceptada, no tacharla («También: loro»). En la lista final, mostrar el primer intento fallado.
2. **Los enredos no guardan casi nada de lo que confundís.** `docs/js/app.js`, `retryVersion` (~5358) + `Drills.mixOptions`.
   Si el ítem ya está mezclado, `mixOptions(it)` devuelve el mismo objeto; `copy.retry = true` marca entonces el original, y la línea 5151 (`!it.retry`) no llama a `Enredos.nota`. Se pierden las tres primeras confusiones de elegir de cada ronda. Lo que se corrige después de la pista tampoco se anota.
   Medido, semana 20: siete confusiones y guardó una (`verrei>andrei`). En dare/dire/dovere: cuatro al elegir y guardó una. La pantalla promete «empezando por los que confundiste».
   Es general (cualquier ronda). Además, la repregunta vuelve con las opciones en el mismo orden.
   Arreglo: `copy = Object.assign({}, it, { options: Drills.shuffle(it.options) })`, y llamar a `nota` también al dar la pista.
3. **La pista del infinitivo es falsa después de un modal.** `docs/lang/it/diagnosi.js` ~729-737.
   «Di questa storia non voglio più **parlare** con nessuno» y «**Dovrà avere** almeno sessanta anni» → «Escribiste el infinitivo: hay que conjugarlo para la persona de la frase».
   Arreglo: no dispararla si antes (saltando *più, mai, non*) hay una forma de *volere, potere, dovere, sapere*.
4. **Dice que existen palabras castellanas.** `docs/js/juez.js` 48 (`existe`) y 250.
   «in **boca** al lupo» → «*boca* existe, pero acá va otra». `Juez.existe` da verdadero también para *mucho, tiempo, cuando, todo*.
   Arreglo: que aprenda solo de los campos en italiano, y para *boca* usar el mensaje de la consonante doble.
5. **Una pista falsa dentro del enredo.** `enr:daredoveredire:3`, «Mi ___ una mano?».
   Puse *da* → «Acá la preposición va unida al artículo». Es justo lo que la clave explica (*dà* con tilde, *da* sin tilde).
   Arreglo: que `Enredos.pista` compare sin tildes y diga «*dà*, con tilde, es «da» (él); necesitás «das»».
6. **La hoja reescribe mal tu frase.** «Prendiamo il treno a le cinque» se muestra «Prendiamo il treno **a** cinque»; «Lo aspetto da le nove», «Lo aspetto da nove»; «che c'è», «che **c' È**»; «con la che», «con **La** che».
   Arreglo: marcar sobre el texto original, no sobre las palabras normalizadas.

### La corrección: lo que dice no es tu error
7. **Falsos amigos tratados como «puede que valga igual»**, con botón «Dejarla así»:
   - `g2-ct-08`: «Mi alzo alle sette e **salgo di casa** alle otto». La nota del mismo ejercicio dice «salire es subir». Sin «di casa», la pista sí sale bien.
   - `s:r10-06:b`: «A che ora **esce** l'aereo esattamente?» (va *parte*).
   - `s:r28-03b:a`: «**Prendere** fa male al fegato» (va *bere*).
   Arreglo: consultar la lista de falsos amigos antes de decir «No la tengo anotada».
8. **Pistas que mandan a otro lado:**
   - `s:r15-13:e`: «ho molte **citazioni**» → «Revisá la concordancia». La concordancia está bien; *citazione* no es una cita con alguien: *appuntamento*.
   - `g2-gd-40`: «**gli** conosco» → «Sobra el artículo». Acá *gli* es pronombre.
   - `gr4-14-de-02` («Esta noche voy a tu casa»): «Stasera **vado** da te» → «*vado* es «voy». Necesitás «vengo»». La consigna dice «voy», así que confunde. Decir: «Adonde está el que te escucha se *viene*: *vengo da te*».
   - `d15-026`: «più bella **che** la sorella» → «hace falta una preposición, no un artículo». `rf-22-22`, con el mismo error, dice bien «¿di o che?».
   - `cx-c-25-02`: «**occorre** due foto» → «existe, pero no es la que va». Decir que concuerda con *due foto*.
   - `s:r27-03:f`: «fare che gli altri scelgano» → «Falta una preposición». Es *far* + infinitivo.
   - `d08-016`: *gli* por *li* → «Grupo mixto: masculino plural». No dice que *gli* es indirecto.
9. **Semana 25, lección 1, chequeo «Spero che tu ___ bene».** Al fallar muestra la fila «**emoción** · essere contento, temere…», pero la lección pone *sperare* en «deseo/voluntad». Arreglo: buscar la fila por el verbo (*sperare*), no por «stia bene».

### Respuestas buenas que salen mal
10. Agregar a las aceptadas:
   - `s:r20-03b:c`: «Me ne ero già andato quando sono arrivati» (solo acepta *Me n'ero*).
   - `cx-a-30-02`: «È la **miglior** pizza che abbia mai mangiato» (dice «*miglior* existe, pero acá va otra»; `g2-ct-31` enseña *il miglior ristorante*).
   - `s:r20-03b:b`: «…ho trovato **lavoro**» (dice «Falta un»; *trovare lavoro* va sin artículo).
   - `m3-48-05`: «Di questa storia non voglio più parlare con nessuno» (el *ne* ahí es optativo).
   - `s:r27-03:f`: «Dovresti far scegliere agli altri i colori».
   - `s:r28-03b:a`: «Bere **alcol** fa male al fegato». Además, la consigna dice «con el verbo indicado» y no hay ninguno indicado.
   - `s:r14-01:e`: «No, **perdonami**, oggi niente vino».
   - `enr:andarevenirevedere:13` («Fui al mercado»): «Sono **stato** al mercato» → «Ese verbo no es el que va». Es lo más natural. Aceptarla o cambiar la oración («Marco è ___ via alle otto»).

### Enredos: datos y pantalla
11. **El mapa no muestra *vai / vieni / vedi* ni *dai / dici / devi*.** `docs/js/enredos.js`, `PERS = [0, 2, 3, 5]`: sirve para el portugués. En italiano las claves y seis preguntas usan el *tu*. El «¿De qué verbo es?» también lo saltea (`f.p !== 1 && f.p !== 4`). Arreglo: usar `salta(p)`.
12. **Asteriscos a la vista** en el mapa: «Ayer, con \*essere\* o \*avere\* (participio)». Arreglo: pasar `nombres` por `mk`.
13. **Dos textos del enredo que no son ciertos** (`docs/lang/it/enredos_data.js`):
   - «*dovere*, no se parece a nada del castellano». Dos renglones abajo: «La **v** es de *dovere*, como «deber»». Poner: «*dovere* es «deber», y se usa para «tener que»».
   - «En el futuro, **contá las letras**: *vedrò*… *verrò*…». Las dos tienen cinco. Poner: «mirá la del medio».
14. **Persona equivocada, explicación de otro tema.** *vedeva* por *vedevo* → «*vedevo* es «veía»; *andavo*…; *venivo*…». *dà* por *dai*, igual. Decir: «*vedeva* es él; yo, *vedevo*».

### Menores
15. `d08-001`: «pronombre sujeto… i bambini → miei · suoi · tuoi · loro». Tres posesivos no compiten. Poner *noi · voi · lui · loro*.
16. `duel:pronomi:4` y lección 2 de la semana 10: «en castellano, «le ayudo»». Acá decimos «lo ayudo»: *aiutare* coincide.
17. «Las otras 1» (enredos); «4 frases no las leíste… Tocala para volver a ella» (en-01); «El último está bien. Quedan en tinta» (en-03).

## LOS ENREDOS: ¿sirven?
Sí: doce preguntas, terminan, y la pista «*vedo* es «veo», de *vedere*. Necesitás «voy»» saca de la duda en el acto. El italiano de las 55 oraciones está bien. Volvió a los tres días en la pantalla de inicio («Otra vuelta, para que quede»), pero sin lo que confundí (error 2).
- **Falta la trampa verdadera** de *andare / venire*: «voy a tu casa» = *vengo da te*, «¡ya voy!» = *vengo!*. Es lo que un argentino dice mal; *vado* por *vedo* casi no pasa.
- Las tres primeras preguntas se regalan (*andiamo, andrebbero*: ¿de qué verbo es?). Con *vedi, vieni, verrà, vedrà* valdrían.

## LOS ENIGMAS
Los cuatro se resuelven leyendo, tienen una sola solución y el italiano está impecable. No encontré errores de contenido.
- **en-02** (el camino): el mejor. *Sali*, *larga*, *guardi*, *entro le sei* y *le dai* tientan de verdad, y cada desvío se nota por lo que pasa, sin cartel.
- **en-03** (la foto): sale sola; *cappello / capelli* y *è salito* engañan bien. «¿Cuál releo?» mandó al papel justo.
- **en-04** (Rossini): el más ingenioso (*la sera prima della prima*, *avrà scritto*). La respuesta sorprende y es deducible.
- **en-01** (el intérprete): cuatro mentiras y tres frases limpias; dejando pasar todo, «Algo no cierra» dice cuántas son sin decir cuáles.
- Freno chico: en en-04 el calendario queda fijo y, con la pregunta, deja unos 330 px para leer el papel. Achicarlo o plegarlo mientras no hay papel en la mano.

## CAPTURAS
A 390×844, claro y oscuro: nada se corta ni se superpone, y ninguna pantalla se va de ancho. Los nombres de en-03 se deslizan de costado, a propósito.

## LO QUE ABURRE O FRENA
- La lista final que tacha lo bueno: da la sensación de haber fallado aunque diga 100 %.
- «Casi. La palabra marcada existe, pero no es la que va»: no dice nada. Mejor el significado de la que puse.
- Las tres primeras del enredo.

## LO QUE ENGANCHA (más de esto)
- Los enigmas, sobre todo el camino y las cartas sin fecha.
- «¿Cuál dirías?» y «¿qué te lo dijo?».
- La lectura eligiendo, con historia en vez de la abuela.

## LAS 5 MEJORAS, POR IMPACTO
1. No tachar nunca una respuesta aceptada; en la lista final, mostrar el error verdadero (1).
2. Que el enredo guarde lo que se confundió, también lo corregido con pista (2).
3. Sacar las pistas falsas: infinitivo tras modal, *da*, *citazioni*, *gli conosco*, *boca* (3, 4, 5, 8).
4. *Salgo di casa*, *esce l'aereo* y *prendere* son errores, no «puede que valga»; y aceptar las ocho buenas (7, 10).
5. En el enredo: el *tu* en el mapa y la clave *vengo da te*, con dos oraciones (11).
