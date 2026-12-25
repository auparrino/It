# -*- coding: utf-8 -*-
"""Una palabra nuestra, varias allá: «probar», «tocar» y los verbos con via, su,
giù, fuori.  Se suman al final de su semana; sus ejercicios son los lx-WW-*."""

PIN_PREFIXES = ["lx-%d-"]

EXTRA_BLOCKS = {
    23: [
        {
         "h": "Probar y tocar: assaggiare, provare, toccare, suonare",
         "r": "«Probar» la comida es *assaggiare*; la ropa y lo demás, *provare*. «Tocar» con la mano es *toccare*; un instrumento o el timbre, *suonare*.",
         "table": {
          "head": [
           "Italiano",
           "Castellano",
           "Ejemplo"
          ],
          "rows": [
           [
            "assaggiare",
            "probar comida",
            "Assaggia il sugo!"
           ],
           [
            "provare",
            "probar ropa, una cosa",
            "Posso provare questa giacca?"
           ],
           [
            "provare a + infinito",
            "intentar",
            "Prova a chiamarlo."
           ],
           [
            "toccare",
            "tocar con la mano",
            "Non toccare il quadro!"
           ],
           [
            "tocca a me",
            "me toca a mí",
            "A chi tocca?"
           ],
           [
            "suonare",
            "tocar música, el timbre; sonar",
            "Suona il pianoforte."
           ]
          ]
         },
         "ex": [
          [
           "Vuoi *assaggiare* il mio gelato?",
           "¿Querés probar mi helado?"
          ],
          [
           "Posso *provare* queste scarpe?",
           "¿Me puedo probar estos zapatos?"
          ],
          [
           "Mia sorella *suona* la chitarra.",
           "Mi hermana toca la guitarra."
          ],
          [
           "Adesso *tocca* a te!",
           "¡Ahora te toca a vos!"
          ]
         ],
         "warn": "*Toccare la chitarra* es apoyarle la mano. Para que haya música, *suonare la chitarra*.",
         "q": [
          {
           "prompt": "«Toco el piano.»",
           "answer": "Suono il pianoforte.",
           "options": [
            "Suono il pianoforte.",
            "Tocco il pianoforte.",
            "Gioco il pianoforte."
           ],
           "why": "Hay música: *suonare*. *Toccare* es ponerle la mano encima."
          },
          {
           "prompt": "«¿Me puedo probar esta campera?»",
           "answer": "Posso provare questa giacca?",
           "options": [
            "Posso provare questa giacca?",
            "Posso assaggiare questa giacca?",
            "Posso toccare questa giacca?"
           ],
           "why": "La ropa se *prova*. *Assaggiare* es ponérsela en la boca."
          }
         ]
        },
    ],
    42: [
        {
         "h": "Via, su, giù, fuori: el verbo con remate",
         "r": "Una palabrita detrás cambia el verbo: *via* aleja, *giù* baja, *su* levanta, *fuori* saca. *Buttare* es arrojar; *buttare via*, tirar a la basura.",
         "table": {
          "head": [
           "Italiano",
           "Castellano",
           "Ejemplo"
          ],
          "rows": [
           [
            "andare via",
            "irse",
            "Devo andare via."
           ],
           [
            "buttare via",
            "tirar a la basura",
            "Non buttare via il pane!"
           ],
           [
            "portare via",
            "llevarse",
            "Pizza da portare via."
           ],
           [
            "mettere via",
            "guardar",
            "Metti via il telefono."
           ],
           [
            "tirare fuori",
            "sacar",
            "Tira fuori le chiavi."
           ],
           [
            "buttare giù",
            "tirar abajo; anotar rápido",
            "Butto giù due idee."
           ],
           [
            "tirare su",
            "levantar; criar",
            "Ha tirato su tre figli."
           ],
           [
            "mettere su",
            "armar, poner",
            "Hanno messo su un bar."
           ],
           [
            "venire fuori",
            "salir a la luz",
            "È venuta fuori la verità."
           ]
          ]
         },
         "ex": [
          [
           "Ho *buttato via* le scarpe vecchie.",
           "Tiré los zapatos viejos."
          ],
          [
           "*Metti via* i giocattoli!",
           "¡Guardá los juguetes!"
          ],
          [
           "Hanno *messo su* un ristorante.",
           "Pusieron un restaurante."
          ],
          [
           "Alla fine è *venuta fuori* la verità.",
           "Al final salió la verdad."
          ]
         ],
         "warn": "El pronombre se queda con el verbo, no con la palabrita: *lo butto via*, *mettilo via*, *portali via*.",
         "q": [
          {
           "prompt": "«¡No lo tires!» (a la basura)",
           "answer": "Non buttarlo via!",
           "options": [
            "Non buttarlo via!",
            "Non buttarlo giù!",
            "Non buttarlo su!"
           ],
           "why": "A la basura va *via*, lejos. *Buttare giù* es tirarlo abajo, o tragarlo."
          },
          {
           "prompt": "«Pusieron un bar» es…",
           "answer": "Hanno messo su un bar.",
           "options": [
            "Hanno messo su un bar.",
            "Hanno messo via un bar.",
            "Hanno messo giù un bar."
           ],
           "why": "*Mettere su* es armar algo desde cero. *Mettere via* es guardarlo."
          }
         ]
        },
    ],
}
