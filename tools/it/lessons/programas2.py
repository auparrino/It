# -*- coding: utf-8 -*-
"""«Lograr»: riuscire a, y no potere.  Se suman al final de su semana; sus ejercicios son los lx-WW-*."""

EXTRA_BLOCKS = {
    24: [
        {
         "h": "Lograr: riuscire a, y no potere",
         "r": "«Poder» se reparte en tres. Si te dejan o tenés tiempo, *potere*. Si aprendiste, *sapere*. Si lo intentás y te sale, *riuscire a*: *non riesco a dormire*.",
         "table": {
          "head": [
           "Castellano",
           "Italiano",
           "Ejemplo"
          ],
          "rows": [
           [
            "no puedo ir: trabajo",
            "potere",
            "Non posso venire."
           ],
           [
            "sé nadar",
            "sapere",
            "So nuotare."
           ],
           [
            "no me sale, no logro",
            "riuscire a",
            "Non riesco a dormire."
           ],
           [
            "¿pudiste hablar con ella?",
            "riuscire a",
            "Sei riuscito a parlare con lei?"
           ]
          ]
         },
         "ex": [
          [
           "Stasera non *posso* venire: lavoro.",
           "Esta noche no puedo ir: trabajo."
          ],
          [
           "Non *so* guidare.",
           "No sé manejar."
          ],
          [
           "Con questo caldo non *riesco a* dormire.",
           "Con este calor no puedo dormir."
          ],
          [
           "Alla fine *siamo riusciti a* trovare una casa.",
           "Al final pudimos encontrar casa."
          ]
         ],
         "warn": "*Riuscire* se conjuga como *uscire* (*riesco, riesci, riesce*), pide *a* y en pasado va con *essere*: ***sono** riuscito **a** finire*.",
         "q": [
          {
           "prompt": "Ya diste mil vueltas en la cama.",
           "answer": "Non riesco a dormire.",
           "options": [
            "Non riesco a dormire.",
            "Non so dormire.",
            "Non riesco dormire."
           ],
           "why": "Lo intentás y no te sale: *riuscire **a***."
          },
          {
           "prompt": "Nunca aprendiste a manejar.",
           "answer": "Non so guidare.",
           "options": [
            "Non so guidare.",
            "Non riesco guidare.",
            "Non conosco guidare."
           ],
           "why": "Algo que se aprende: *sapere*."
          }
         ]
        },
    ],
}
