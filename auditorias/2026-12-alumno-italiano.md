# Jugar italiano como alumno: ¿se llega a avanzado desde cero?

Diciembre de 2026, versión 4.7. Se leyeron las 52 semanas en orden y se escribieron
204 respuestas en la app, como un adulto de Rosario que sabe inglés y quiere un
italiano avanzado que le sirva para trabajar (no «italiano de oficina»). Lo leyó y
lo jugó una IA, no una persona: sirve para encontrar huecos y contradicciones, no
para saber cuánto se recuerda un mes después ni cómo se pronuncia.

## Respuesta corta

- **La gramática llega a C1.** Las lecciones son claras y nada se pide antes de explicarse.
- **El vocabulario no llegaba.** Es lo más grave que se encontró. El camino enseñaba unas
  2.500 palabras; entre las 2.000 más usadas del italiano faltaba el 45 %.
- **Leer y escribir quedan en B2** si se hace solo lo obligatorio.
- **Escuchar y hablar no se pueden certificar acá**: las escuchas son con la voz del
  teléfono y hablar no se practica.

## Qué nivel hay en cada corte

| Semana | Gramática | Vocabulario, escribir y leer (4.7) |
|---|---|---|
| 13 | A2 | A1-A2: se presenta, pide, cuenta el día |
| 26 | B1 | A2-B1: cuenta un problema simple y lo que quiere |
| 39 | B2 | B1: opina y pone condiciones, con palabras generales |
| 52 | C1 | B2: argumenta bien; se queda sin la palabra justa |

Es una estimación de lectura, no un examen.

## Lo que escribí con lo aprendido

**Semana 13.** «Buongiorno, sono Martín. Oggi non posso venire: sto male. Ho finito il
lavoro di ieri. Ci vediamo domani alle nove. Grazie.» Se entiende todo. Falta cómo pedir
con cortesía (el condicional es de la 20) y contar cómo eran las cosas (imperfetto, 14-16).

*Situación: avisar que llego tarde.* Se resuelve: «Sono in ritardo, arrivo alle dieci».

**Semana 26.** «Buongiorno, Le scrivo perché ho un problema con il mio ordine. È arrivato
ieri, ma mancava una cosa. Potrebbe controllare? Vorrei una risposta entro venerdì, perché
penso che sia importante.» Correcto y cortés. Digo «una cosa» y «un problema» porque no
tengo *la merce, il difetto, il rimborso*.

*Situación: no estar de acuerdo en una reunión.* Sale la idea («penso che sia meglio
aspettare»), no el matiz.

**Semana 39.** «Se ci aveste avvisato prima, avremmo potuto organizzarci. Vi propongo di
spostare tutto di una settimana, a patto che i dati arrivino entro lunedì.» La gramática
es de B2 pleno. Fallan palabras: *evitare, affrontare, rischiare, garantire* no se habían
enseñado.

*Situación: negociar un plazo.* Se resuelve, con rodeos.

**Semana 52.** «Gentile dottoressa, in riferimento alla Sua del 3 maggio, Le comunico che
abbiamo esaminato la proposta. Pur condividendone l'impostazione, riteniamo che i costi
siano sottovalutati. Resto a disposizione per un confronto.» Registro y sintaxis de C1.
Para un informe largo faltaban *carenza, andamento, incidere, esigenza, vincolo*.

*Situación: defender una idea que otros rechazan.* Se resuelve por escrito.

## Semana por semana

Solo donde hubo algo para anotar; en las demás no trabó nada.

| Semanas | No entendí o me confundió | Sobró | Faltó |
|---|---|---|---|
| 1-4 | nada | nada | las partes del cuerpo y de la casa |
| 5-8 | *lavoro* sustantivo y verbo | nada | verbos de todos los días: *iniziare, nascondere* |
| 9-12 | *essere* o *avere* en el pasado; el inglés tira a *avere* siempre | nada | *mancanza, abitudine, rischio* |
| 14-16 | imperfetto o passato prossimo: como en castellano, ayuda | cuentos y monstruos | la casa: *bolletta, mobile, scadenza* |
| 17-20 | *cui* sin artículo; *I have lived* empuja a *ho vissuto* por *vivo da* | nada | *scopo, confronto, tentativo* |
| 21-25 | el orden de *me lo, gliene* | nada | *affrontare, garantire, stabilire* |
| 26 | la página de pronunciación por regiones | esa página | nada |
| 27-30 | el congiuntivo donde el castellano usa indicativo («creo que es») | nada | conectores de texto en uso |
| 31-34 | *si* / *se*, al revés que en castellano | *grembiule, serranda* | *difetto, rimborso, evitare* |
| 35-38 | condicional compuesto por «dijo que vendría» | crónica de incendios | *indagine, reato, convincere* |
| 40-43 | *lo faccio fare a lui* / *gli faccio fare* | *palco* | *esigenza, vincolo, soglia* |
| 44-46 | *cavarsela, avercela, prendersela* juntas | *trapassato remoto* | palabras de charla: *guaio, roba* |
| 47-51 | nada nuevo: es afinar | vocabulario de crítica literaria | *andamento, incidere, carenza* |

**El inglés.** La app nunca avisaba de las palabras que se parecen a una inglesa y quieren
decir otra cosa: *attualmente, eventualmente, argomento, pretendere, sensibile, magazzino*.

**Las respuestas.** De 204, la app aceptó 197. Las otras siete eran buenas y dos venían con
una pista equivocada. Dos ejercicios de la semana 33 eran casi el mismo.

## Qué se corrigió (4.8)

1. **«Más palabras»**: un segundo juego de unas 16 por semana, de la 5 a la 51 (703 en total),
   en `tools/it/bank/parole_piu.py`. Se presentan con su ejemplo, se preguntan y vuelven en
   el repaso; hasta la cuarta vez alcanza con reconocerlas.
2. **El inglés**: lección 33.8 con siete ejercicios, 16 falsos amigos más en el Lab (cada uno
   desde su semana) y el aviso en la ficha de la palabra.
3. **Las siete respuestas buenas** se aceptan, y el ejercicio repetido es otro.

`node tools/audit/vocabulario.js` mide cuántas de las más usadas enseña el camino
(entre paréntesis, sumando las que se adivinan por el castellano).

## Qué falta para un avanzado completo

- **Leer mucho más**: lo obligatorio es una lectura corta por semana. La Biblioteca tiene
  textos largos, pero es optativa.
- **Oír gente de verdad y hablar**: la app no lo da. Hace falta radio o pódcast, y alguien
  con quien conversar.
- **Que alguien corrija textos largos**: el corrector automático no juzga si un argumento convence.
