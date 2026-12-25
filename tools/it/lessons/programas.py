# -*- coding: utf-8 -*-
"""Lo que piden los programas del CILS y no estaba: «mi piaci», los incisos, «en vez de» y el
plural de los compuestos.  Se suman al final de su semana; sus ejercicios son los lx-WW-*."""

EXTRA_BLOCKS = {
    21: [
        {
         "h": "Mi piaci, ti manco: cuando gusta o falta una persona",
         "r": "El verbo mira a **quien gusta** o **quien falta**. Si sos vos, *mi piac**i***, me gustás; *mi manc**hi***, te extraño. Si soy yo, *ti piacc**io**?*, *ti manc**o**?*",
         "table": {
          "head": [
           "Italiano",
           "Quién gusta o falta",
           "Castellano"
          ],
          "rows": [
           [
            "mi piaci",
            "vos",
            "me gustás"
           ],
           [
            "ti piaccio?",
            "yo",
            "¿te gusto?"
           ],
           [
            "mi manchi",
            "vos",
            "te extraño"
           ],
           [
            "ti manco?",
            "yo",
            "¿me extrañás?"
           ],
           [
            "ci mancate",
            "ustedes",
            "los extrañamos"
           ],
           [
            "mi mancano gli amici",
            "ellos",
            "extraño a mis amigos"
           ]
          ]
         },
         "ex": [
          [
           "*Mi piaci* da morire, lo sai?",
           "Me gustás con locura, ¿sabés?"
          ],
          [
           "Torna presto: *mi manchi*!",
           "Volvé pronto: ¡te extraño!"
          ],
          [
           "Secondo te gli *piaccio*?",
           "¿Vos decís que le gusto?"
          ],
          [
           "Ragazzi, *ci mancate* tanto!",
           "Chicos, ¡los extrañamos mucho!"
          ]
         ],
         "warn": "«**Te** extraño» no empieza con *ti*: el que falta sos vos y el que lo siente soy yo. *Mi manchi*, «me faltás».",
         "q": [
          {
           "prompt": "«Te extraño.»",
           "answer": "Mi manchi.",
           "options": [
            "Mi manchi.",
            "Ti manco.",
            "Ti manca."
           ],
           "why": "El que falta es el otro: *manchi*, vos. *Ti manco* es «me extrañás»."
          },
          {
           "prompt": "«¿Te gusto?»",
           "answer": "Ti piaccio?",
           "options": [
            "Ti piaccio?",
            "Mi piaci?",
            "Ti piace?"
           ],
           "why": "El que gusta soy yo: *piaccio*."
          }
         ]
        },
    ],
    38: [
        {
         "h": "A quanto pare, se non sbaglio: los incisos",
         "r": "Un inciso va **entre comas** y dice qué tan seguro estás, o cómo lo decís. Si lo sacás, la oración sigue entera: *Il museo, a quanto pare, è chiuso.*",
         "table": {
          "head": [
           "Italiano",
           "Castellano",
           "Ejemplo"
          ],
          "rows": [
           [
            "a quanto pare",
            "por lo que parece",
            "A quanto pare, hanno vinto."
           ],
           [
            "se non sbaglio",
            "si no me equivoco",
            "Se non sbaglio, è sabato."
           ],
           [
            "a dire il vero",
            "a decir verdad",
            "A dire il vero, non lo so."
           ],
           [
            "per così dire",
            "por así decir",
            "È un artista, per così dire."
           ],
           [
            "tra l'altro",
            "entre otras cosas, además",
            "Tra l'altro, costa poco."
           ],
           [
            "guarda caso",
            "qué casualidad",
            "Guarda caso, era malato."
           ]
          ]
         },
         "ex": [
          [
           "Il museo, *a quanto pare*, è chiuso.",
           "El museo, por lo que parece, está cerrado."
          ],
          [
           "*Se non sbaglio*, ci siamo già visti.",
           "Si no me equivoco, ya nos vimos."
          ],
          [
           "*A dire il vero*, il film mi ha annoiato.",
           "A decir verdad, la película me aburrió."
          ],
          [
           "E quel giorno, *guarda caso*, era malato!",
           "Y ese día, qué casualidad, ¡estaba enfermo!"
          ]
         ],
         "warn": "*A quanto pare* es un inciso: no lleva *che* ni congiuntivo, *a quanto pare **è** chiuso*. En *pare che **sia** chiuso* sí, porque de *pare che* cuelga todo.",
         "q": [
          {
           "prompt": "«Por lo que parece, está cerrado.»",
           "answer": "A quanto pare è chiuso.",
           "options": [
            "A quanto pare è chiuso.",
            "A quanto pare che sia chiuso.",
            "A quanto pare sia chiuso."
           ],
           "why": "El inciso no cambia nada de lo que sigue: indicativo."
          },
          {
           "prompt": "«Si no me equivoco, es el sábado.»",
           "answer": "Se non sbaglio, è sabato.",
           "options": [
            "Se non sbaglio, è sabato.",
            "Per così dire, è sabato.",
            "Guarda caso, è sabato."
           ],
           "why": "*Sbagliare* es equivocarse, y acá va sin «me»."
          }
         ]
        },
    ],
    43: [
        {
         "h": "En vez de: invece di, anziché, piuttosto che",
         "r": "«En vez de» es *invece di* + infinitivo; por escrito, *anziché*. *Piuttosto che* es «**antes que**»: con tal de no hacer una cosa, hacés otra.",
         "table": {
          "head": [
           "Italiano",
           "Castellano",
           "Ejemplo"
          ],
          "rows": [
           [
            "invece di",
            "en vez de",
            "Invece di uscire, studia."
           ],
           [
            "anziché",
            "en vez de (escrito)",
            "Ha scelto il treno anziché l'aereo."
           ],
           [
            "piuttosto che",
            "antes que",
            "Piuttosto che mentire, sto zitto."
           ],
           [
            "al posto di",
            "en el lugar de",
            "Al posto tuo, accetterei."
           ]
          ]
         },
         "ex": [
          [
           "*Invece di* lamentarti, fai qualcosa!",
           "En vez de quejarte, ¡hacé algo!"
          ],
          [
           "Ha preso il treno *anziché* l'aereo.",
           "Tomó el tren en vez del avión."
          ],
          [
           "*Piuttosto che* chiedergli un favore, vado a piedi.",
           "Antes que pedirle un favor, voy caminando."
          ],
          [
           "*Al posto tuo* non direi niente.",
           "En tu lugar no diría nada."
          ]
         ],
         "warn": "En la tele vas a oír *il mare piuttosto che la montagna* por «el mar **o** la montaña». Entendelo, pero no lo uses: se lee «antes que».",
         "q": [
          {
           "prompt": "«En vez de salir, me quedé.»",
           "answer": "Invece di uscire, sono rimasto.",
           "options": [
            "Invece di uscire, sono rimasto.",
            "Invece uscire, sono rimasto.",
            "Al posto uscire, sono rimasto."
           ],
           "why": "*Invece* pide su *di*. Solo, *invece* es «en cambio»."
          },
          {
           "prompt": "«Antes que mentir, me callo.»",
           "answer": "Piuttosto che mentire, sto zitto.",
           "options": [
            "Piuttosto che mentire, sto zitto.",
            "Prima che mentire, sto zitto.",
            "Al posto mentire, sto zitto."
           ],
           "why": "No es de tiempo: elegís una cosa para no hacer la otra."
          }
         ]
        },
    ],
    46: [
        {
         "h": "I capolavori, i capistazione: el plural de los compuestos",
         "r": "Lo normal: cambia el final, *i capolavor**i***. Si adentro ya hay un plural, no cambia nada: *i portachiavi*. Si *capo* es **el jefe**, cambia *capo*: *i cap**i**stazione*.",
         "table": {
          "head": [
           "Singular",
           "Plural",
           "Por qué"
          ],
          "rows": [
           [
            "il capolavoro",
            "i capolavori",
            "cambia el final"
           ],
           [
            "il francobollo",
            "i francobolli",
            "cambia el final"
           ],
           [
            "il portachiavi",
            "i portachiavi",
            "*chiavi* ya es plural"
           ],
           [
            "l'apribottiglie",
            "gli apribottiglie",
            "*bottiglie* ya es plural"
           ],
           [
            "il capostazione",
            "i capistazione",
            "son los jefes"
           ],
           [
            "il caposquadra",
            "i capisquadra",
            "son los jefes"
           ],
           [
            "la cassaforte",
            "le casseforti",
            "cambian las dos partes"
           ],
           [
            "il fuoristrada",
            "i fuoristrada",
            "no cambia: «fuera del camino»"
           ]
          ]
         },
         "ex": [
          [
           "Il museo ha tre *capolavori* di Caravaggio.",
           "El museo tiene tres obras maestras de Caravaggio."
          ],
          [
           "I *capistazione* hanno scioperato.",
           "Los jefes de estación hicieron huelga."
          ],
          [
           "Ho perso due *portachiavi* in un mese.",
           "Perdí dos llaveros en un mes."
          ],
          [
           "La banca ha due *casseforti*.",
           "El banco tiene dos cajas fuertes."
          ]
         ],
         "warn": "*Capolavoro* no es un jefe: es la obra **capital**. Por eso no hace *capilavoro*, sino *capolavori*, como *capoluogo, capoluoghi*.",
         "q": [
          {
           "prompt": "El plural de *il capolavoro* es…",
           "answer": "i capolavori",
           "options": [
            "i capolavori",
            "i capolavoro",
            "le capolavori"
           ],
           "why": "No hay ningún jefe: cambia el final."
          },
          {
           "prompt": "El plural de *il capostazione* es…",
           "answer": "i capistazione",
           "options": [
            "i capistazione",
            "i capostazioni",
            "i capostazione"
           ],
           "why": "Son varios jefes de una estación: cambia *capo*."
          }
         ]
        },
    ],
}
