# -*- coding: utf-8 -*-
"""Una palabra nuestra, varias allá: «gastar», «pedir», «llevar» y «traer».  Se suman al final de su semana; sus ejercicios son los lx-WW-*."""

EXTRA_BLOCKS = {
    30: [
        {
         "h": "Gastar: spendere, consumare, sprecare",
         "r": "La plata se *spende*. La nafta, la luz y el agua se *consumano*. Y si es al divino botón, plata, comida o tiempo, *sprecare*.",
         "table": {
          "head": [
           "Italiano",
           "Qué se gasta",
           "Ejemplo"
          ],
          "rows": [
           [
            "spendere",
            "plata",
            "Ho speso venti euro."
           ],
           [
            "consumare",
            "nafta, luz, agua",
            "La macchina consuma poco."
           ],
           [
            "sprecare",
            "algo, y al divino botón",
            "Non sprecare il pane!"
           ],
           [
            "risparmiare",
            "lo contrario: ahorrar",
            "Risparmio per le vacanze."
           ]
          ]
         },
         "ex": [
          [
           "Quanto hai *speso*?",
           "¿Cuánto gastaste?"
          ],
          [
           "Il frigorifero vecchio *consuma* troppa corrente.",
           "La heladera vieja gasta demasiada luz."
          ],
          [
           "Abbiamo *sprecato* un'ora.",
           "Perdimos una hora al divino botón."
          ]
         ],
         "warn": "El participio de *spendere* es irregular: *ho **speso***. Y «gastar **en** zapatos» es *spendere **per** le scarpe*, o *in scarpe*.",
         "q": [
          {
           "prompt": "«Gasté mucho.» (plata)",
           "answer": "Ho speso molto.",
           "options": [
            "Ho speso molto.",
            "Ho consumato molto.",
            "Ho sprecato molto."
           ],
           "why": "Es plata, y nadie dijo que fuera al divino botón: *spendere*, *speso*."
          },
          {
           "prompt": "«Este auto gasta poco.»",
           "answer": "Questa macchina consuma poco.",
           "options": [
            "Questa macchina consuma poco.",
            "Questa macchina spende poco.",
            "Questa macchina spreca poco."
           ],
           "why": "Se acaba la nafta: *consumare*. Un auto no tiene billetera."
          }
         ]
        },
    ],
    32: [
        {
         "h": "Pedir o preguntar: chiedere di, chiedere se, ordinare",
         "r": "*Chiedere* es pedir y también preguntar: decide lo que sigue. Con *di* + infinitivo, pedís; con *se*, preguntás. En el bar, *ordinare*.",
         "table": {
          "head": [
           "Italiano",
           "Castellano",
           "Ejemplo"
          ],
          "rows": [
           [
            "chiedere + cosa",
            "pedir algo",
            "Ho chiesto un favore."
           ],
           [
            "chiedere di + verbo",
            "pedir que alguien haga",
            "Le ho chiesto di venire."
           ],
           [
            "chiedere se",
            "preguntar si",
            "Le ho chiesto se veniva."
           ],
           [
            "ordinare",
            "pedir en el bar",
            "Abbiamo ordinato due pizze."
           ],
           [
            "domandare",
            "preguntar",
            "Mi ha domandato l'ora."
           ]
          ]
         },
         "ex": [
          [
           "Gli ho *chiesto di* aspettare.",
           "Le pedí que esperara."
          ],
          [
           "Gli ho *chiesto se* aspettava qualcuno.",
           "Le pregunté si esperaba a alguien."
          ],
          [
           "Avete già *ordinato*?",
           "¿Ya pidieron?"
          ],
          [
           "Ti posso *chiedere* un favore?",
           "¿Te puedo pedir un favor?"
          ]
         ],
         "warn": "«Le pedí **que viniera**» se hace más corto en italiano, sin *che* y sin congiuntivo: *le ho chiesto **di venire***.",
         "q": [
          {
           "prompt": "«Le pedí que viniera.»",
           "answer": "Le ho chiesto di venire.",
           "options": [
            "Le ho chiesto di venire.",
            "Le ho chiesto se veniva.",
            "Le ho ordinato se veniva."
           ],
           "why": "Querés que lo haga: *chiedere **di***. Con *se* le estarías preguntando."
          },
          {
           "prompt": "«Pedimos dos cafés.» (en el bar)",
           "answer": "Abbiamo ordinato due caffè.",
           "options": [
            "Abbiamo ordinato due caffè.",
            "Abbiamo domandato due caffè.",
            "Abbiamo preteso due caffè."
           ],
           "why": "Al mozo: *ordinare*. *Domandare* es preguntar."
          }
         ]
        },
    ],
    33: [
        {
         "h": "Llevar y traer: portare, prendere, metterci, da",
         "r": "*Portare* es llevar y también traer. Ir a buscar es *andare a prendere*. Y el tiempo no se *porta*: *ci ho messo un'ora*, *studio da un anno*.",
         "table": {
          "head": [
           "Castellano",
           "Italiano",
           "Ejemplo"
          ],
          "rows": [
           [
            "llevar, traer",
            "portare",
            "Porto il vino. Portami l'acqua!"
           ],
           [
            "ir a buscar",
            "andare a prendere",
            "Vado a prendere Anna."
           ],
           [
            "llevar puesto",
            "portare, indossare",
            "Porta gli occhiali."
           ],
           [
            "me llevó una hora",
            "metterci",
            "Ci ho messo un'ora."
           ],
           [
            "llevo un año estudiando",
            "presente + da",
            "Studio da un anno."
           ]
          ]
         },
         "ex": [
          [
           "*Porto* i bambini a scuola.",
           "Llevo a los chicos a la escuela."
          ],
          [
           "Mi *porti* un bicchiere?",
           "¿Me traés un vaso?"
          ],
          [
           "*Ci ho messo* due ore.",
           "Me llevó dos horas."
          ],
          [
           "*Aspetto da* mezz'ora.",
           "Llevo media hora esperando."
          ]
         ],
         "warn": "«Llevo dos años viviendo acá»: ni *porto* ni gerundio. Va el presente con *da*: *vivo qui **da** due anni*.",
         "q": [
          {
           "prompt": "«Llevo una hora esperando.»",
           "answer": "Aspetto da un'ora.",
           "options": [
            "Aspetto da un'ora.",
            "Porto un'ora aspettando.",
            "Ci metto un'ora."
           ],
           "why": "Es tiempo que pasa: presente con *da*. No se *porta*."
          },
          {
           "prompt": "«Voy a buscar a Marco.» (a la estación)",
           "answer": "Vado a prendere Marco.",
           "options": [
            "Vado a prendere Marco.",
            "Vado a cercare Marco.",
            "Vado a portare Marco."
           ],
           "why": "Sabés dónde está: *andare a prendere*. *Cercare* es cuando no aparece."
          }
         ]
        },
    ],
}
