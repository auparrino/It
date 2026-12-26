# -*- coding: utf-8 -*-
"""Una palabra nuestra, varias allá: «probar», «tocar» y los verbos con via, su,
giù, fuori.  Se suman al final de su semana; sus ejercicios son los lx-WW-*."""

PIN_PREFIXES = ["lx-%d-"]

EXTRA_BLOCKS = {
    23: [
        {"h": "Assaggiare, provare, toccare, suonare",
  "q": [{"prompt": "«Toco el piano.»",
    "answer": "Suono il pianoforte.",
    "options": ["Suono il pianoforte.", "Tocco il pianoforte.", "Gioco il pianoforte."],
    "why": "Hay música: *suonare*. *Toccare* es ponerle la mano encima."},
   {"prompt": "«¿Me puedo probar esta campera?»",
    "answer": "Posso provare questa giacca?",
    "options": ["Posso provare questa giacca?", "Posso assaggiare questa giacca?", "Posso toccare questa giacca?"],
    "why": "La ropa se *prova*. *Assaggiare* es ponérsela en la boca."}],
  "r": ("«Probar» una comida es *assaggiare*. Probarte ropa, o probar si algo anda, es "
    "*provare*. «Tocar» algo con la mano es *toccare*. Tocar un instrumento es *suonare*."),
  "p": ["Para elegir, hacete una pregunta. ¿Te lo llevás a la boca? Es *assaggiare*. ¿Sale música? Es *suonare*.",
    ("*Toccare* sirve también para el turno, igual que en castellano: *tocca a te*, te toca a "
     "vos. E «intentar» es *provare a*: *prova a chiamarlo*, probá llamarlo.")],
  "table": {"head": ["Italiano", "Castellano", "Ejemplo"],
   "rows": [["assaggiare", "probar comida", "Assaggia il sugo!"],
    ["provare", "probar ropa, una cosa", "Posso provare questa giacca?"],
    ["provare a + infinito", "intentar", "Prova a chiamarlo."],
    ["toccare", "tocar con la mano", "Non toccare il quadro!"],
    ["tocca a me", "me toca a mí", "A chi tocca?"],
    ["suonare", "tocar música, el timbre; sonar", "Suona il pianoforte."]]},
  "ex": [["Vuoi *assaggiare* il mio gelato?", "¿Querés probar mi helado?"],
   ["Posso *provare* queste scarpe?", "¿Me puedo probar estos zapatos?"],
   ["Mia sorella *suona* la chitarra.", "Mi hermana toca la guitarra."],
   ["Adesso *tocca* a te!", "¡Ahora te toca a vos!"]]},
    ],
    42: [
        {"h": "Buttare via, mettere su, venire fuori",
  "q": [{"prompt": "«¡No lo tires!» (a la basura)",
    "answer": "Non buttarlo via!",
    "options": ["Non buttarlo via!", "Non buttarlo giù!", "Non buttarlo su!"],
    "why": "A la basura va *via*, lejos. *Buttare giù* es tirarlo abajo, o tragarlo."},
   {"prompt": "«Pusieron un bar» es…",
    "answer": "Hanno messo su un bar.",
    "options": ["Hanno messo su un bar.", "Hanno messo via un bar.", "Hanno messo giù un bar."],
    "why": "*Mettere su* es armar algo desde cero. *Mettere via* es guardarlo."}],
  "r": ("Una palabrita detrás del verbo le cambia el sentido. *Mettere* es «poner», pero "
    "*mettere **via*** es «guardar», y *mettere **su***, «armar» o «poner» un negocio. "
    "*Buttare* es «arrojar», y *buttare **via***, «tirar a la basura»."),
  "p": [("*Via* casi siempre da idea de lejos: *andare via*, irse; *portare via*, llevarse. "
     "*Fuori* es «afuera»: *tirare fuori*, sacar; *venire fuori*, salir a la luz.")],
  "table": {"head": ["Italiano", "Castellano", "Ejemplo"],
   "rows": [["andare via", "irse", "Devo andare via."],
    ["buttare via", "tirar a la basura", "Non buttare via il pane!"],
    ["portare via", "llevarse", "Pizza da portare via."],
    ["mettere via", "guardar", "Metti via il telefono."],
    ["tirare fuori", "sacar", "Tira fuori le chiavi."],
    ["buttare giù", "tirar abajo; anotar rápido", "Butto giù due idee."],
    ["tirare su", "levantar; criar", "Ha tirato su tre figli."],
    ["mettere su", "armar, poner", "Hanno messo su un bar."],
    ["venire fuori", "salir a la luz", "È venuta fuori la verità."]]},
  "ex": [["Ho *buttato via* le scarpe vecchie.", "Tiré los zapatos viejos."],
   ["*Metti via* i giocattoli!", "¡Guardá los juguetes!"],
   ["Hanno *messo su* un ristorante.", "Pusieron un restaurante."],
   ["Alla fine è *venuta fuori* la verità.", "Al final salió la verdad."]],
  "warn": "*Lo* y *la* van con el verbo, no con la palabrita: *lo butto via*, lo tiro a la basura."},
    ],
}
