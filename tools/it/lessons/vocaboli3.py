# -*- coding: utf-8 -*-
"""Una palabra nuestra, varias allá: «volver» y «quedar».  Se suman al final de su semana; sus ejercicios son los lx-WW-*."""

EXTRA_BLOCKS = {
    19: [
        {
         "h": "Volver: tornare, diventare, di nuovo",
         "r": "Volver a un lugar: *tornare*. Volver **a** hacer algo: *di nuovo*, o *ri-* pegado al verbo. Volver**se** algo: *diventare*. Devolver: *restituire* o *ridare*.",
         "table": {
          "head": [
           "Castellano",
           "Italiano",
           "Ejemplo"
          ],
          "rows": [
           [
            "volver a casa",
            "tornare",
            "Torno alle otto."
           ],
           [
            "volver a leer",
            "rileggere, leggere di nuovo",
            "Rileggo la mail."
           ],
           [
            "volverse, hacerse",
            "diventare",
            "È diventato famoso."
           ],
           [
            "devolver",
            "restituire, ridare",
            "Ti ridò il libro domani."
           ]
          ]
         },
         "ex": [
          [
           "Quando *torni* a casa?",
           "¿Cuándo volvés a casa?"
          ],
          [
           "Devo *rifare* tutto.",
           "Tengo que volver a hacer todo."
          ],
          [
           "Mio nonno *diventa* sordo.",
           "Mi abuelo se está volviendo sordo."
          ],
          [
           "Domani *restituisco* il libro.",
           "Mañana devuelvo el libro."
          ]
         ],
         "warn": "«Volvió a llover» no lleva *a*: *piove **di nuovo***, *ha **ri**cominciato a piovere*. Y *è tornato famoso* es que ya lo había sido.",
         "q": [
          {
           "prompt": "«Se volvió famosa.»",
           "answer": "È diventata famosa.",
           "options": [
            "È diventata famosa.",
            "È andata famosa.",
            "Si è girata famosa."
           ],
           "why": "Pasó a ser algo que no era: *diventare*."
          },
          {
           "prompt": "«Lo vuelvo a leer.»",
           "answer": "Lo rileggo.",
           "options": [
            "Lo rileggo.",
            "Torno e leggo.",
            "Divento a leggere."
           ],
           "why": "Volver **a** + verbo: *ri-* pegado adelante, o *di nuovo*."
          }
         ]
        },
    ],
    29: [
        {
         "h": "Quedar: rimanere, stare bene, mettersi d'accordo",
         "r": "Quedarse es *rimanere* o *restare*. La ropa te *sta bene*. Si sobra, *avanza*. Y quedar con alguien es *mettersi d'accordo* o *darsi appuntamento*.",
         "table": {
          "head": [
           "Castellano",
           "Italiano",
           "Ejemplo"
          ],
          "rows": [
           [
            "quedarse",
            "rimanere, restare",
            "Rimango a casa."
           ],
           [
            "quedar lindo",
            "stare bene",
            "Il rosso ti sta bene."
           ],
           [
            "quedar, sobrar",
            "avanzare, restare",
            "È avanzata della pasta."
           ],
           [
            "quedar con alguien",
            "mettersi d'accordo",
            "Ci siamo messi d'accordo per le otto."
           ],
           [
            "quedar en un lugar",
            "trovarsi, essere",
            "Dove si trova l'albergo?"
           ]
          ]
         },
         "ex": [
          [
           "*Sono rimasto* a casa.",
           "Me quedé en casa."
          ],
          [
           "Quel cappello ti *sta bene*!",
           "¡Ese sombrero te queda lindo!"
          ],
          [
           "Non *è avanzato* niente.",
           "No quedó nada."
          ],
          [
           "*Ci siamo messi d'accordo* per sabato.",
           "Quedamos para el sábado."
          ]
         ],
         "warn": "*Rimanere* no lleva «me»: *rimango*, nunca *mi rimango*. Y *mi sta bene* con una cosa que te proponen es «me parece bien».",
         "q": [
          {
           "prompt": "«Te queda lindo ese saco.»",
           "answer": "Quella giacca ti sta bene.",
           "options": [
            "Quella giacca ti sta bene.",
            "Quella giacca ti rimane bene.",
            "Quella giacca ti resta bella."
           ],
           "why": "La ropa te *sta*: *stare bene*."
          },
          {
           "prompt": "«Quedó un poco de pan.»",
           "answer": "È avanzato un po' di pane.",
           "options": [
            "È avanzato un po' di pane.",
            "È stato bene un po' di pane.",
            "Si è trovato d'accordo un po' di pane."
           ],
           "why": "Sobró: *avanzare*, y va con *essere*."
          }
         ]
        },
    ],
}
