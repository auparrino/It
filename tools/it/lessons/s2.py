# -*- coding: utf-8 -*-
"""Stagione 2 — Il Ponte (settimane 14-26, A2 → B1)."""

LESSONS = {

14: {
"intro": ("«Me gusta» se arma en italiano igual que en castellano, así que gran parte ya la sabés. "
   "Lo que cambia son los verbos parecidos: «te extraño» se dice *mi manchi*, «me faltás». Y"
   " también aprendés a invitar, a aceptar y a decir que no sin quedar mal."),
"blocks": [
 {"h": "Mi piace, mi piacciono",
  "q": [{"prompt": "Completá: «A Marco le gusta la música.»",
    "stem": "___ piace la musica.",
    "answer": "A Marco",
    "options": ["A Marco", "Marco", "Per Marco"],
    "why": "El que siente el gusto lleva *a*. *Marco piace* es que Marco le gusta a la gente."},
   {"prompt": "Completá: «Me gustan las películas italianas.»",
    "stem": "Mi ___ i film italiani.",
    "answer": "piacciono",
    "options": ["piacciono", "piace", "piaccio"],
    "why": "Lo que gusta es el sujeto: *i film* son varios. *Piaccio* es «yo gusto»."}],
  "r": ("«Me gusta» es *mi piace* y «me gustan», *mi piacciono*. El verbo mira la cosa, igual que"
   " en castellano: *mi piace il caffè*, *mi piacciono i film italiani*."),
  "p": ["Con un verbo detrás, siempre *piace*: *mi piace leggere*, me gusta leer.",
   ("Las palabritas son las de *scrivo a…* de la semana 10: *gli piace*, le gusta a él; *le "
    "piace*, le gusta a ella.")],
  "ex": [["Mi *piace* il caffè.", "Me gusta el café."],
   ["Mi *piacciono* i film italiani.", "Me gustan las películas italianas."],
   ["Mi *piace* leggere.", "Me gusta leer."],
   ["*A Marco* piace la musica.", "A Marco le gusta la música."]],
  "warn": ("Si nombrás a la persona, no te olvides la *a*: *a Marco piace la musica*. *Marco piace*,"
   " sin nada, quiere decir que Marco le gusta a la gente."),
  "more": [("Cuando lo que gusta es **una persona**, el verbo va con esa persona, igual que «me "
    "gustás»: *mi piaci* (me gustás), *ti piaccio?* (¿te gusto?), *le piaci* (le gustás a "
    "ella), *ci piacete* (nos gustan ustedes). Primero preguntate quién gusta: ese es el "
    "sujeto, y el verbo concuerda con él. «Tu mi piace» es el error típico: *tu mi piaci*.")]},

 {"h": "Non mi piace; a me sì, a lui no",
  "q": [{"prompt": "¿Cuál va por escrito? «A mí me gusta.»",
    "answer": "A me piace.",
    "options": ["A me piace.", "A me mi piace.", "Io piace."],
    "why": "Uno solo: *a me piace* o *mi piace*. Los dos juntos se oyen, pero escritos son error."},
   {"prompt": "Completá: «No me gusta para nada.»",
    "stem": "___ per niente.",
    "answer": "Non mi piace",
    "options": ["Non mi piace", "Mi non piace", "Non piace mi"],
    "why": "*Non* va adelante de todo, como en castellano: *non mi piace*."}],
  "r": ("Para decir que no, *non* va primero: *non mi piace*. Para comparar, en lugar de *mi* "
   "usás *a me*: *a me piace, a lui no*, a mí me gusta, a él no."),
  "ex": [["*Non mi* piace per niente.", "No me gusta para nada."],
   ["*A me* piace, *a lui* no.", "A mí me gusta, a él no."],
   ["*A noi* piacciono le montagne.", "A nosotros nos gustan las montañas."],
   ["Mi piace *un sacco*.", "Me gusta muchísimo. (coloquial)"]],
  "warn": ("Nosotros decimos las dos cosas juntas, «**a mí me** gusta». En italiano se elige una: *a"
   " me piace* o *mi piace*. *A me mi piace* se oye, pero escrito es un error."),
  "tip": "*Ti va?* se arma igual y sirve para invitar: *ti va di uscire?*, ¿tenés ganas de salir?"},

 {"h": "Mi è piaciuto: me gustó",
  "q": [{"prompt": "Habla Ana: «Me gustó la película.»",
    "stem": "Mi è ___ il film.",
    "answer": "piaciuto",
    "options": ["piaciuto", "piaciuta", "piaciuti"],
    "why": "El participio sigue a lo que gustó, *il film*, y no a Ana."},
   {"prompt": "Completá: «Me gustaron las fotos.»",
    "stem": "Mi ___ piaciute le foto.",
    "answer": "sono",
    "options": ["sono", "hanno", "è"],
    "why": "*Piacere* va con *essere*, y *le foto* son varias."}],
  "r": ("«Me gustó» es *mi è piaciuto*, con *essere*. El final cambia según lo que te gustó: *mi "
   "è piaciut**a** la cena*, *mi sono piaciut**i** i quadri*."),
  "p": ["Es lógico si pensás que la cena es la que hizo algo, te gustó, y *piaciuta* habla de ella."],
  "ex": [["Mi *è piaciuto* il film.", "Me gustó la película."],
   ["Mi *è piaciuta* la cena.", "Me gustó la cena."],
   ["Mi *sono piaciuti* i quadri.", "Me gustaron los cuadros."],
   ["Mi *sono piaciute* le foto.", "Me gustaron las fotos."]],
  "warn": "No importa quién habla. Ana también dice *mi è piaciuto il film*, porque *film* es masculino."},

 {"h": "Mi manchi, mi serve, mi sembra",
  "q": [{"prompt": "Completá: «Te extraño.»",
    "stem": "___.",
    "answer": "Mi manchi",
    "options": ["Mi manchi", "Ti manco", "Mi manca"],
    "why": "El que falta es el sujeto: vos, *manchi*. *Ti manco* es que vos me extrañás a mí."},
   {"prompt": "Completá: «Necesito una lapicera.»",
    "stem": "Mi ___ una penna.",
    "answer": "serve",
    "options": ["serve", "servo", "servono"],
    "why": "La lapicera es el sujeto, y es una: *serve*. *Servo* sería «yo sirvo»."}],
  "r": ("Hay más verbos que se arman como «me gusta»: *mi serve una penna*, necesito una "
   "lapicera; *mi sembra giusto*, me parece justo; *non mi interessa*, no me interesa."),
  "p": [("Con todos, buscá la cosa: es la que decide si el verbo va en singular o en plural. *Mi "
    "serve una penna*, *mi servono due penne*."),
   ("El más raro es *mancare*. «Te extraño» se dice *mi manchi*, que palabra por palabra es "
    "«me faltás».")],
  "table": {"head": ["Verbo", "Sentido", "Ejemplo"],
   "rows": [["mancare", "faltar / extrañar", "Mi manchi. (Te extraño.)"],
    ["servire", "hacer falta", "Mi serve una penna. (Necesito una lapicera.)"],
    ["bastare", "alcanzar", "Mi bastano dieci euro. (Me alcanzan diez euros.)"],
    ["sembrare / parere", "parecer", "Mi sembra giusto. (Me parece justo.)"],
    ["interessare", "interesar", "Non mi interessa. (No me interesa.)"],
    ["importare", "importar", "Non mi importa. (No me importa.)"],
    ["dispiacere", "sentir (lo siento) / molestar", "Mi dispiace. (Lo siento.)"],
    ["fare piacere", "alegrar", "Mi fa piacere vederti. (Me alegra verte.)"],
    ["occorrere", "hacer falta (formal)", "Ci occorre tempo. (Necesitamos tiempo.)"],
    ["succedere", "pasar, suceder", "Che ti succede? (¿Qué te pasa?)"],
    ["restare / rimanere", "quedar", "Mi restano due giorni. (Me quedan dos días.)"]]},
  "ex": [["Mi *manchi*.", "Te extraño."],
   ["Mi *manca* l'Italia.", "Extraño Italia."],
   ["Mi *serve* una penna.", "Necesito una lapicera."],
   ["Non mi *interessa*.", "No me interesa."]],
  "warn": "*Mi manchi* parece «me extrañás» y es al revés. El que falta sos vos, y el que extraña soy yo.",
  "more": [("Si el que falta sos vos, el verbo va en primera: *gli manco* (ellos me extrañan: yo les "
    "falto), *ci mancate* (los extrañamos a ustedes). Primero preguntate quién falta: ese es "
    "el sujeto.")]},

 {"h": "Invitar, aceptar y decir que no",
  "qq": [{"prompt": "Un amigo te invita a cenar y no podés",
    "answer": "Mi dispiace, ma stasera non posso.",
    "options": ["Mi dispiace, ma stasera non posso.", "No.", "Non mi va di venire da te."],
    "why": "Se rechaza con disculpa y motivo. Un «no» seco o «no tengo ganas de ir a lo tuyo» ofende."}],
  "r": ("Para invitar, preguntá: *ti va di venire al cinema?*, ¿tenés ganas de venir al cine? "
   "Para aceptar, *volentieri!*, ¡con gusto!"),
  "p": [("Para decir que no, lo que cuenta es dar una razón, aunque sea vaga: *mi dispiace, ma "
    "stasera lavoro*, lo siento, pero esta noche trabajo."),
   "Si querés que te vuelvan a invitar, agregá *magari un'altra volta*, otra vez será."],
  "ex": [["*Ti va di* venire al cinema stasera?", "¿Tenés ganas de venir al cine esta noche?"],
   ["Sì, *volentieri*!", "¡Sí, con gusto!"],
   ["*Mi dispiace, ma* stasera lavoro. *Magari un'altra volta*!", "Lo siento, pero esta noche trabajo. ¡Otra vez será!"],
   ["*Purtroppo* non posso: ho un esame.", "Lamentablemente no puedo: tengo un examen."]],
  "warn": "Un *no* solo suena a desplante.",
  "more": [("*Ti va di* + infinitivo es «¿tenés ganas de…?», con *andare* y el pronombre como "
    "*piacere*: *ti va*, *le va*. Otra invitación muy común, *che ne dici di…?* (¿qué te "
    "parece si…?), lleva el *ne* de la semana 21."),
   ("Para aceptar con entusiasmo: *certo!*, *perché no?*, *ci sto!* (¡me prendo!). Para "
    "dudar: *non so, ti faccio sapere* (no sé, te aviso).")]},

 {"h": "Vengo da te: ir hacia el otro es venire",
  "q": [{"prompt": "Te invitan: «Vieni alla festa?»",
    "stem": "Sì, ___!",
    "answer": "vengo",
    "options": ["vengo", "vado", "porto"],
    "why": "Al que te invita le decís *vengo*: te acercás a él. *Vado* es irse para otro lado."},
   {"prompt": "«Te paso a buscar a las ocho.»",
    "stem": "Ti vengo a ___ alle otto.",
    "answer": "prendere",
    "options": ["prendere", "portare", "cercare"],
    "why": "Pasar a buscar a alguien es *venire a prendere*. *Cercare* es buscar algo que no encontrás."}],
  "r": ("Si vas hacia donde está la persona con la que hablás, se dice *venire*, aunque en "
   "castellano digas «voy»: *stasera vengo da te*, esta noche voy a tu casa."),
  "p": ["*Andare* queda para cualquier otro lugar: *domani vado a Roma*.",
   ("Con las cosas hay un verbo solo. *Portare* es llevar y también traer: *porta il vino*, "
    "traé el vino.")],
  "table": {"head": ["Castellano", "Italiano", "Por qué"],
   "rows": [["¿Venís a la fiesta? — ¡Sí, voy!", "Vieni alla festa? — Sì, vengo!", "vas adonde está el que invita"],
    ["Esta noche voy a tu casa.", "Stasera vengo da te.", "vas hacia el otro"],
    ["Mañana voy a Roma.", "Domani vado a Roma.", "un tercer lugar: andare"],
    ["Traé el vino.", "Porta il vino.", "portare = llevar y traer"],
    ["Te paso a buscar a las ocho.", "Ti vengo a prendere alle otto.", "prendere = agarrar, ir a buscar"]]},
  "ex": [["Vieni al cinema? — Sì, *vengo*!", "¿Venís al cine? — ¡Sí, voy!"],
   ["Stasera *vengo da* te.", "Esta noche voy a tu casa."],
   ["*Porto* io il dolce.", "Llevo yo el postre."],
   ["*Ti vengo a prendere* alla stazione.", "Te paso a buscar por la estación."]],
  "warn": ("Si te invitan y contestás *vado*, parece que te vas a otro lado. Es *sì, vengo!* Y si te"
   " llaman, «¡ya voy!» es *arrivo!*"),
  "tip": "Para «te paso a buscar», *ti vengo a prendere*."},
]},

15: {
"intro": ("Ya sabés contar lo que pasó, *ho mangiato*. Ahora aprendés a contar cómo eran las cosas:"
   " *mangiavo*, comía. La diferencia entre las dos es la misma que hacemos nosotros entre "
   "«comí» y «comía», y ahí tu castellano te ayuda."),
"parts": [
 {"h": "El imperfetto: forma e irregulares", "blocks": [0, 1],
  "match": r"Conjugá el verbo en imperfetto|usando el imperfetto|ya no son como antes|estabas preparado|robar|Completá con el imperfetto"},
 {"h": "Imperfetto o passato prossimo: el contraste", "blocks": [2, 3, 4, 5],
  "match": r"passato prossimo|tiempo|trapassato|auxiliar|cortes"},
],
"blocks": [
 {"h": "Parlavo, vendevo, dormivo",
  "r": ("Sacale *-re* al verbo y poné *-vo, -vi, -va, -vamo, -vate, -vano*: *parlare* da "
   "*parlavo*, hablaba; *dormire* da *dormivo*, dormía."),
  "p": ["Es el tiempo más regular del italiano. Es el de «hablaba», «comía» y «vivía», y se llama *imperfetto*. ",
    " Solo *essere* es distinto: *ero, eri, era, eravamo, eravate, erano*."],
  "table": {"head": ["", "parlare", "vendere", "dormire", "essere"],
   "rows": [["io", "parlavo", "vendevo", "dormivo", "ero"],
    ["tu", "parlavi", "vendevi", "dormivi", "eri"],
    ["lui/lei", "parlava", "vendeva", "dormiva", "era"],
    ["noi", "parlavamo", "vendevamo", "dormivamo", "eravamo"],
    ["voi", "parlavate", "vendevate", "dormivate", "eravate"],
    ["loro", "parlavano", "vendevano", "dormivano", "erano"]]},
  "ex": [["Da bambino *giocavo* a calcio.", "De chico jugaba al fútbol."],
   ["*Abitavamo* a Roma.", "Vivíamos en Roma."],
   ["Dove *eri*?", "¿Dónde estabas?"]],
  "tip": "Con *loro*, la fuerza queda donde estaba con *io*: *parlAvo*, *parlAvano*."},

 {"h": "Facevo, dicevo, bevevo",
  "r": ("Tres verbos muy usados se alargan un poco antes de sumar el final: *fare* da *facevo*, "
   "*dire* da *dicevo*, *bere* da *bevevo*."),
  "p": ["El principio es el mismo que ya usás en *facciamo*, *diciamo*, *beviamo*."],
  "ex": [["Da bambino *facevo* sport.", "De chico hacía deporte."],
   ["Che cosa *dicevi*?", "¿Qué decías?"],
   ["*Bevevo* troppo caffè.", "Tomaba demasiado café."],
   ["*Era* tardi.", "Era tarde."]],
  "more": ["Siguen el mismo patrón *tradurre → traducevo*, *produrre → producevo* y *porre → ponevo*."]},

 {"h": "Ho mangiato o mangiavo: qué pasó o cómo era",
  "q": [{"prompt": "Completá: «Viví diez años en Roma.»",
    "stem": "___ a Roma per dieci anni.",
    "answer": "Ho abitato",
    "options": ["Ho abitato", "Abitavo", "Abito"],
    "why": "Un período cerrado va en passato prossimo, aunque haya durado mucho."},
   {"prompt": "Completá: «De chico iba al mar todos los veranos.»",
    "stem": "Da bambino ___ al mare ogni estate.",
    "answer": "andavo",
    "options": ["andavo", "sono andato", "vado"],
    "why": "Una costumbre de antes va en imperfetto. *Sono andato* contaría una vez."}],
  "r": ("Preguntate qué estás contando. Si es **qué pasó**, *ho mangiato*. Si es **cómo estaba "
   "todo**, *mangiavo*. *Pioveva ed è arrivato Marco*: llovía, y llegó Marco."),
  "p": ["Es casi siempre la misma elección que entre «llovía» y «llovió». Decilo en castellano y copialo.",
   ("Las costumbres, la edad, la hora y el clima van con *-vo*: *da bambino andavo al mare*, "
    "de chico iba al mar; *avevo dieci anni*.")],
  "table": {"head": ["Caso", "Imperfetto", "Passato prossimo"],
   "rows": [["fondo / hecho que avanza", "Pioveva. (Llovía.)", "È arrivato Marco. (Llegó Marco.)"],
    ["costumbre / número de veces", "Andavo al mare ogni estate. (Iba al mar cada verano.)", "Sono andato al mare tre volte. (Fui al mar tres veces.)"],
    ["estado / cambio de estado", "Avevo paura. (Tenía miedo.)", "Ho avuto paura. (Me asusté.)"],
    ["edad, hora, clima / hecho fechado", "Avevo dieci anni. (Tenía diez años.)", "Il 5 maggio è nata Anna. (El 5 de mayo nació Ana.)"],
    ["en curso / la interrupción", "Mentre dormivo… (Mientras dormía…)", "…è suonato il telefono. (…sonó el teléfono.)"]]},
  "ex": [["Mentre *dormivo*, *è suonato* il telefono.", "Mientras dormía, sonó el teléfono."],
   ["Da bambino *andavo* al mare ogni estate.", "De chico iba al mar todos los veranos."],
   ["Ieri *sono andato* al mare.", "Ayer fui al mar."],
   ["*Faceva* freddo e non *c'era* nessuno.", "Hacía frío y no había nadie."]],
  "warn": ("No mires si duró mucho. *Ho abitato a Roma per dieci anni* fueron diez años, pero ya se "
   "cerraron: viví, no «vivía»."),
  "more": [("Dos piezas más del relato. Imperfetto + *da* = «hacía… que»: *aspettava da un'ora* "
    "(hacía una hora que esperaba). Y lo anterior a otro pasado va en trapassato prossimo, "
    "imperfetto de *avere / essere* + participio: *non mi aveva detto niente* (no me había "
    "dicho nada), *era già partito*. Tiene bloque propio en la semana 16.")]},

 {"h": "Sapevo, ho saputo: sabía, me enteré",
  "r": ("«Sabía» es *sapevo*. «Me enteré» es *ho saputo*, porque cuenta el momento en que lo "
    "supiste. Con *conoscere* pasa igual que en castellano: *conoscevo Marco*, conocía a "
    "Marco; *ho conosciuto Marco*, conocí a Marco, ese día."),
  "p": [("Con *dovere*, *potere* y *volere* también cambia lo que se entiende. *Dovevo partire* "
     "es «tenía que irme», y no se sabe si te fuiste. *Sono dovuto partire* es «tuve que "
     "irme», y te fuiste."),
    ("Para elegir, decilo en castellano. «Sabía», «conocía», «tenía que» van con *sapevo*, "
     "*conoscevo*, *dovevo*. «Me enteré», «conocí», «tuve que» van con las dos piezas.")],
  "ex": [["*Sapevo* la verità. / *Ho saputo* la verità.", "Sabía la verdad. / Me enteré de la verdad."],
   ["*Conoscevo* Marco. / *Ho conosciuto* Marco.", "Conocía a Marco. / Conocí a Marco."],
   ["*Potevo* farlo. / *Ho potuto* farlo.", "Podía hacerlo. / Pude (y lo hice)."],
   ["*Volevo* pagare. / *Ho voluto* pagare.", "Quería pagar. / Quise pagar (y pagué)."],
   ["*Doveva* partire. / *È dovuto* partire.", "Tenía que irse. / Tuvo que irse (y se fue)."]]},

 {"h": "Volevo un caffè: pedir con suavidad",
  "r": ("Para pedir sin sonar brusco se usa el pasado, como cuando decimos «quería un café»: "
   "*volevo un caffè*, *volevo chiederti una cosa*, te quería preguntar algo."),
  "p": ["En un negocio suena natural y amable, más que *voglio*."],
  "ex": [["*Volevo* un caffè, per favore.", "Quería un café, por favor."],
   ["*Cercavo* il signor Rossi.", "Buscaba al señor Rossi."],
   ["*Volevo* chiederti una cosa.", "Te quería preguntar algo."]]},

 {"h": "Adelanto: imperfetto en la hipótesis",
  "r": ("Al hablar, para «si lo hubiera sabido, no habría venido», mucha gente dice *se lo "
   "sapevo, non venivo*. Es como nuestro «si lo sabía, no venía»."),
  "p": ["Por ahora alcanza con entenderlo. La forma que se escribe es más larga y la ves en la semana 33."],
  "ex": [["Se lo *sapevo*, non *venivo*.", "Si lo sabía, no venía (coloquial)."],
   ["Se l'*avessi saputo*, non *sarei venuto*.", "Si lo hubiera sabido, no habría venido (forma culta)."]],
  "more": [("La forma culta usa congiuntivo trapassato y condizionale passato: llegan en las semanas "
    "30 y 31, y la hipótesis completa en la 33.")]},
]},

16: {
"intro": ("«Me levanté», «me lavé», «nos conocimos»: en italiano todos esos pasados van con "
   "*essere*. Es una regla sin excepciones, pero el castellano tira para el otro lado. Al "
   "final aprendés a contar lo que ya había pasado antes: *era già partito*."),
"blocks": [
 {"h": "Mi sono lavato: siempre con essere",
  "q": [{"prompt": "¿Cuál está bien? «Me lavé» (dice Anna).",
    "answer": "Mi sono lavata.",
    "options": ["Mi sono lavata.", "Mi ho lavata.", "Mi sono lavato."],
    "why": "Los reflexivos van con *essere*, y el participio sigue a Anna: *lavata*."},
   {"prompt": "Completá: «Se divirtieron» (los chicos).",
    "stem": "I ragazzi si ___ divertiti.",
    "answer": "sono",
    "options": ["sono", "hanno", "è"],
    "why": "*Divertirsi* va con *essere*, y son varios: *si sono divertiti*."}],
  "r": ("Todo verbo que lleva *mi, ti, si* hace el pasado con *essere*: *mi sono svegliato*, me "
   "desperté; *ti sei divertito?*, ¿te divertiste?"),
  "p": [("Y como va *essere*, el final cambia con la persona: Ana dice *mi sono svegliat**a***; "
    "los chicos, *ci siamo divertit**i***.")],
  "table": {"head": ["", "lavarsi"],
   "rows": [["io", "mi sono lavato / lavata"],
    ["tu", "ti sei lavato / lavata"],
    ["lui / lei", "si è lavato / lavata"],
    ["noi", "ci siamo lavati / lavate"],
    ["voi", "vi siete lavati / lavate"],
    ["loro", "si sono lavati / lavate"]]},
  "ex": [["Stamattina *mi sono svegliato* alle sette.", "Hoy a la mañana me desperté a las siete."],
   ["Anna *si è vestita* in fretta.", "Ana se vistió rápido."],
   ["I ragazzi *si sono divertiti*.", "Los chicos se divirtieron."]],
  "warn": ("En castellano decimos «me **he** lavado», y por eso sale *mi ho lavato*. No existe: es "
   "*mi sono lavato*.")},

 {"h": "Ho lavato la macchina, mi sono lavato",
  "r": ("El mismo verbo cambia según a quién se lo hacés. A otra cosa, *avere*: *ho lavato la "
   "macchina*. A vos mismo, *essere*: *mi sono lavato*."),
  "p": ["La señal es la palabrita. Si está *mi, ti, si*, va *sono*. Si no está, seguí la regla de siempre."],
  "ex": [["*Ho lavato* la macchina. / *Mi sono lavato* le mani.", "Lavé el auto. / Me lavé las manos."],
   ["*Ho svegliato* i bambini. / *Mi sono svegliato* tardi.", "Desperté a los chicos. / Me desperté tarde."],
   ["*Ho fermato* il taxi. / *Mi sono fermato* al semaforo.", "Paré el taxi. / Me detuve en el semáforo."]],
  "more": [("Con objeto directo detrás (*le mani*), el italiano cuidado hace concordar el participio "
    "con el sujeto: *mi sono lavato le mani*. La concordancia con el objeto (*mi sono lavate "
    "le mani*) se admite, pero es minoritaria.")]},

 {"h": "Ci siamo conosciuti: uno al otro",
  "q": [{"prompt": "Completá: «Nos conocimos en Milán.»",
    "stem": "___ a Milano.",
    "answer": "Ci siamo conosciuti",
    "options": ["Ci siamo conosciuti", "Ci abbiamo conosciuto", "Siamo conosciuti"],
    "why": "Uno al otro va con *essere* y en plural, sin perder el *ci*."},
   {"prompt": "Completá: «Se dio cuenta del error.»",
    "stem": "Si ___ dell'errore.",
    "answer": "è accorto",
    "options": ["è accorto", "ha accorto", "accorge"],
    "why": "*Accorgersi* va con *essere*: *si è accorto*. *Si accorge* es ahora."}],
  "r": ("«Nos conocimos», «se saludaron»: también llevan la palabrita, y por eso también van con "
   "*essere*: *ci siamo conosciuti a Milano*."),
  "p": [("Lo mismo los que en italiano la llevan siempre, como *accorgersi* (darse cuenta) y "
     "*pentirsi* (arrepentirse). «Olvidar» se dice de las dos maneras: *ho dimenticato le "
     "chiavi* o *mi sono dimenticato le chiavi*.")],
  "ex": [["*Ci siamo conosciuti* a Milano.", "Nos conocimos en Milán."],
   ["*Si sono salutati* alla stazione.", "Se despidieron en la estación."],
   ["*Mi sono dimenticata* le chiavi.", "Me olvidé las llaves."],
   ["*Si è accorto* dell'errore.", "Se dio cuenta del error."]]},

 {"h": "Mi sono dovuto alzare, ho dovuto alzarmi",
  "q": [{"prompt": "Completá: «Tuve que levantarme temprano.»",
    "stem": "___ presto.",
    "answer": "Mi sono dovuto alzare",
    "options": ["Mi sono dovuto alzare", "Mi ho dovuto alzare", "Sono dovuto alzarmi"],
    "why": "Pronombre adelante, *essere*; pegado al infinitivo, *avere*. Mezclados no van."},
   {"prompt": "Completá: «No me pude detener.»",
    "stem": "Non ho potuto ___.",
    "answer": "fermarmi",
    "options": ["fermarmi", "mi fermare", "fermarsi"],
    "why": "Con *ho*, el pronombre va pegado al infinitivo, y es el de *io*: *fermarmi*."}],
  "r": ("«Tuve que levantarme» se puede decir de dos maneras, y las dos están bien. Con *mi* "
   "adelante, *essere*: *mi **sono** dovuto alzare*. Con *mi* pegado atrás, *avere*: *ho "
   "dovuto alzar**mi***."),
  "p": ["Elegí una y usala siempre. Es más fácil que alternar."],
  "ex": [["*Mi sono dovuto* alzare presto.", "Tuve que levantarme temprano."],
   ["*Ho dovuto* alzar*mi* presto.", "Tuve que levantarme temprano."],
   ["Non *mi sono potuto* fermare.", "No me pude detener."],
   ["Non *ho potuto* fermar*mi*.", "No me pude detener."]],
  "warn": "Lo que no se puede es mezclarlas: *mi ho dovuto alzare* no existe."},

 {"h": "Era già partito: lo que ya había pasado",
  "q": [{"prompt": "«Cuando llegué, el tren ya había salido.»",
    "stem": "Quando sono arrivato, il treno ___ già partito.",
    "answer": "era",
    "options": ["era", "è", "aveva"],
    "why": "Irse antes de otra cosa pasada es trapassato: imperfetto de *essere* + *partito*."}],
  "r": ("Para lo que había pasado antes de otra cosa, *avevo* o *ero* y el verbo: *avevo già "
   "visto il film*, ya había visto la película; *il treno era già partito*, el tren ya había"
   " salido."),
  "p": [("Se elige igual que siempre. Si en pasado va *ho*, acá va *avevo*; si va *sono*, va "
    "*ero*. El nombre que vas a leer en las consignas es *trapassato prossimo*.")],
  "table": {"head": ["", "con avere", "con essere"],
   "rows": [["io", "avevo visto", "ero uscito / uscita"],
    ["tu", "avevi visto", "eri uscito / uscita"],
    ["lui / lei", "aveva visto", "era uscito / uscita"],
    ["noi", "avevamo visto", "eravamo usciti / uscite"],
    ["voi", "avevate visto", "eravate usciti / uscite"],
    ["loro", "avevano visto", "erano usciti / uscite"]]},
  "ex": [["Quando sono arrivato, il treno *era* già *partito*.", "Cuando llegué, el tren ya había salido."],
   ["Non sono andata al cinema: *avevo* già *visto* il film.", "No fui al cine: ya había visto la película."],
   ["Quando l'ho chiamata, *si era* già *addormentata*.", "Cuando la llamé, ya se había dormido."],
   ["Mi ha detto che non *era* mai *stato* a Roma.", "Me dijo que nunca había estado en Roma."]],
  "warn": ("Al hablar solemos decir «cuando llegué, el tren ya salió». En italiano hay que marcar "
   "que fue antes: *quando sono arrivato, il treno **era** già partito*.")},

 {"h": "Adelanto: se vende, se habla",
  "q": [{"prompt": "¿Cuál está bien? «Se venden bicicletas.»",
    "answer": "Si vendono biciclette.",
    "options": ["Si vendono biciclette.", "Si vende biciclette.", "Si vendiamo biciclette."],
    "why": "El verbo concuerda con lo que se vende: *biciclette* es plural, *si vendono*."},
   {"prompt": "Elegí la que va",
    "stem": "Qui si ___ italiano.",
    "answer": "parla",
    "options": ["parla", "parlano", "parliamo"],
    "why": "*Italiano* es uno solo: *si parla*. Con varios, *si parlano due lingue*."}],
  "r": ("Nuestro «se» de «se come bien» o «se habla italiano» también es *si*: *in Italia si "
   "mangia bene*, *qui si parla italiano*."),
  "p": ["Si después viene algo en plural, el verbo también: *si vendono biciclette*, se venden bicicletas."],
  "ex": [["In Italia *si mangia* bene.", "En Italia se come bien."],
   ["Qui *si parla* italiano.", "Acá se habla italiano."],
   ["*Si vendono* biciclette usate.", "Se venden bicicletas usadas."],
   ["Come *si dice* «grazie» in spagnolo?", "¿Cómo se dice «grazie» en castellano?"]]},
]},

17: {
"intro": ("Esta semana juntás las piezas chicas que hacen falta para hacer frases más largas: ese, "
   "mío, alguno, nadie, «la chica con la que salgo», «cerca de». Casi todas funcionan como "
   "en castellano. Te mostramos solo dónde no."),
"parts": [
 {"h": "Demostrativos: questo y quello", "blocks": [0],
  "match": r"questo|quello|demostrativ"},
 {"h": "Posesivos: con artículo, salvo la familia", "blocks": [1, 2, 5],
  "match": r"posesiv|suo o loro|invitados|devolviendo|\bmio\b|\btuo\b|\bsuo\b|\bloro\b|famil",
  "prefix": ["gr2-17-po-"]},
 {"h": "Relativos: che y cui", "blocks": [6],
  "match": r"\bcui\b|relativ", "prefix": ["gr2-17-re-"]},
 {"h": "Dónde está: vicino a, davanti a, lontano da", "blocks": [7],
  "match": r"^(?!)", "prefix": ["gr4-17-lu-"]},
 {"h": "Indefinidos y molto", "blocks": [3, 4],
  "match": r"indefinid|tutto|molto|alcun|qualche|nessun|ogn|poch|tropp"},
],
"blocks": [
 {"h": "Questo y quello: este y ese",
  "q": [{"prompt": "Completá: «Ese chico es Marco.»",
    "stem": "___ ragazzo è Marco.",
    "answer": "Quel",
    "options": ["Quel", "Quello", "Quell'"],
    "why": "*Quello* cambia como el artículo: *il ragazzo*, *quel ragazzo*. Entero va con *lo*."},
   {"prompt": "Completá: «¿Qué libros? Esos.»",
    "stem": "Quali libri? ___.",
    "answer": "Quelli",
    "options": ["Quelli", "Quei", "Quegli"],
    "why": "Solo, sin sustantivo, el plural es *quelli*. *Quei* y *quegli* van delante de uno."}],
  "r": ("El italiano tiene dos, no tres. *Questo* es lo que está cerca, y *quello*, lo que está "
   "lejos: sirve para «ese» y para «aquel»."),
  "p": [("Delante de una palabra, *quello* copia al artículo, como viste en la semana 4: *quel "
    "ragazzo*, *quello studente*, *quegli amici*."),
   "Si va solo, no copia nada: *quali libri? Quelli*, esos."],
  "table": {"head": ["", "m.sg", "f.sg", "m.pl", "f.pl"],
   "rows": [["questo (este)", "questo", "questa", "questi", "queste"],
    ["quello ante sust. (ese, aquel)", "quel / quello / quell'", "quella / quell'", "quei / quegli", "quelle"],
    ["quello solo (ese, aquel)", "quello", "quella", "quelli", "quelle"]]},
  "ex": [["*Questo* caffè è buono.", "Este café está rico."],
   ["*Quel* ragazzo è Marco.", "Ese chico es Marco."],
   ["*Quello* studente è bravo.", "Ese estudiante es bueno."],
   ["Quali libri? *Quelli*.", "¿Qué libros? Esos."]],
  "warn": "Por eso «esos» solo es *quelli*, y nunca *quei*, que necesita una palabra detrás.",
  "more": [("*codesto* (ese, cerca de quien escucha) existe, pero es toscano o burocrático: no lo vas"
    " a necesitar."),
   ("La forma de *quello* la decide la palabra que sigue, aunque sea un adjetivo: *quel "
    "programma*, pero *quello strano programma*; *quella gonna*, *quell'altra gonna*. Para "
    "señalar: *questo qui*, *quello lì* (este de acá, ese de allá). «Eso» abstracto: *questo*"
    " o *ciò* (más formal); *quello che* = lo que. «El de, la de» = *quello di, quella di*: "
    "*le scarpe di Anna e quelle di Marco*.")]},

 {"h": "La sua macchina, la loro casa",
  "qq": [{"prompt": "Traducí: «sus llaves» (de Anna)",
    "answer": "le sue chiavi",
    "options": ["le sue chiavi", "le loro chiavi", "i suoi chiavi"],
    "why": "El posesivo copia a *chiavi*, femenino plural, y no a Anna. *Loro* sería de varios."},
   {"prompt": "Traducí: «es mío» (el libro)",
    "answer": "è mio",
    "options": ["è mio", "è il me", "è di me"],
    "why": "Después de *essere* el posesivo va solo: *è mio*, *è tua*."}],
  "r": ("Un repaso: «mi», «tu» y «su» llevan artículo y cambian con la cosa, no con el dueño: *la"
   " sua macchina* es el auto de él o el de ella."),
  "p": ["«Su» de ellos es *loro*, que no cambia nunca: *la loro casa*, *i loro amici*."],
  "ex": [["Marco e *la sua* macchina.", "Marco y su auto (manda *macchina*)."],
   ["È *la loro* casa.", "Es la casa de ellos."]],
  "more": [("Lo nuevo: la misma forma sirve sola, sin sustantivo: *la tua macchina e la mia* (la tuya"
    " y la mía). Después de *essere* el artículo suele caer: *è mio* (es mío). Con número, "
    "indefinido o demostrativo, sin artículo: *tre suoi amici* (tres amigos suyos), *quei "
    "tuoi amici*. Para usted, con mayúscula: *il Suo cappotto*. «Propio» es *proprio*: *la "
    "propria opinione*."),
   ("Con partes del cuerpo y ropa no va el posesivo sino el artículo: *mi fa male il piede* "
    "(me duele el pie), *prendi l'ombrello* (llevá tu paraguas).")]},

 {"h": "Mio padre, i miei fratelli: la familia",
  "q": [{"prompt": "¿Cuál está bien? «Mi padre es médico.»",
    "answer": "Mio padre è medico.",
    "options": ["Mio padre è medico.", "Il mio padre è medico.", "Lo mio padre è medico."],
    "why": "Un pariente en singular va sin artículo: *mio padre*, *mia sorella*."},
   {"prompt": "¿Cuál está bien? «El padre de ellos es alto.»",
    "answer": "Il loro padre è alto.",
    "options": ["Il loro padre è alto.", "Loro padre è alto.", "Suo padre è alto."],
    "why": "*Loro* es la excepción: lleva artículo también con la familia. *Suo* sería de uno solo."}],
  "r": "Con una sola persona de la familia, el artículo se va: *mio padre*, *tua sorella*.",
  "p": [("Vuelve si son varios, *i miei fratelli*; si agregás algo más, *il mio caro nonno*; o si "
    "la palabra es cariñosa, *la mia mamma*, *la mia sorellina*."),
   "Con *loro* no se va nunca: *il loro padre*."],
  "ex": [["*Mio padre* è medico.", "Mi padre es médico."],
   ["*I miei fratelli* abitano a Roma.", "Mis hermanos viven en Roma. (plural: con artículo)"],
   ["*Il mio caro* nonno ha novant'anni.",
    "Mi querido abuelo tiene noventa años. (con adjetivo: con artículo)"],
   ["*La mia* mamma è simpatica.", "Mi mamá es simpática. (forma afectiva: con artículo)"],
   ["*Il loro* padre è alto.", "El padre de ellos es alto. (loro: siempre con artículo)"]]},

 {"h": "Qualche, ogni, nessuno: algunos, cada, nadie",
  "q": [{"prompt": "Completá: «Leí algunos libros.»",
    "stem": "Ho letto ___.",
    "answer": "qualche libro",
    "options": ["qualche libro", "qualche libri", "ogni libro"],
    "why": "*Qualche* va siempre con singular, aunque sean varios. *Ogni libro* es «cada libro»."},
   {"prompt": "Completá: «Voy al trabajo todos los días.»",
    "stem": "Vado al lavoro ___.",
    "answer": "ogni giorno",
    "options": ["ogni giorno", "ogni giorni", "qualche giorno"],
    "why": "*Ogni* va con singular y no cambia. *Qualche giorno* es «algunos días»."}],
  "r": ("Dos palabras van con singular, aunque hables de varios: *qualche libro*, algunos "
    "libros; *ogni giorno*, todos los días. Solo con un número *ogni* lleva plural: *ogni "
    "due giorni*, cada dos días."),
  "p": [("*Nessuno* (nadie) y *niente* (nada) se usan como en castellano, con *non* adelante: *non"
    " c'è nessuno*, no hay nadie; *non ho visto niente*, no vi nada."),
   ("Las demás son fáciles: *qualcuno* (alguien), *qualcosa* (algo), *tutti i giorni* (todos "
    "los días), *un altro caffè* (otro café).")],
  "table": {"head": ["Forma", "Sentido", "Nota"],
   "rows": [["qualche + singular", "algunos", "¡siempre singular! qualche libro"],
    ["alcuni / alcune + plural", "algunos", "alcuni libri"],
    ["ogni + singular", "cada / todos los", "invariable: ogni giorno"],
    ["tutto/a/i/e + artículo", "todo", "tutti i giorni, tutta la notte"],
    ["qualcuno / qualcosa", "alguien / algo", "invariables: c'è qualcuno?"],
    ["nessuno / niente", "nadie / nada", "detrás del verbo, con non: non c'è niente"],
    ["ognuno / ciascuno", "cada uno", "ognuno di voi; tre euro ciascuno"],
    ["qualsiasi / qualunque", "cualquier", "invariables: a qualsiasi ora"],
    ["chiunque", "cualquiera (persona)", "lo sa fare chiunque"],
    ["tutti e due, tutti e tre", "los dos, los tres", "tutte e tre le case"],
    ["altro/a/i/e", "otro", "¡con un!: un altro libro"],
    ["parecchio/a/i/e, vario/a/i/e", "bastante, varios", "parecchie case, vari politici"],
    ["poco, molto, troppo, tanto", "poco, mucho, demasiado, tanto", "concuerdan: pochi studenti, troppi ragazzi"]]},
  "ex": [["Ho letto *qualche* libro.", "Leí algunos libros."],
   ["Vado al lavoro *ogni giorno*.", "Voy al trabajo todos los días."],
   ["*Non* c'è *nessuno*.", "No hay nadie."],
   ["Vuoi *un altro* caffè?", "¿Querés otro café?"]],
  "warn": ("En castellano decimos «otro café», sin «un». En italiano el *un* va: *vuoi **un** altro "
    "caffè?*, ¿querés otro café?"),
  "more": [("«En algún lado» es *da qualche parte*; «en ningún lado», *da nessuna parte*: *ho "
    "lasciato l'agenda da qualche parte*, *non vado da nessuna parte*. Solos, sin sustantivo,"
    " *alcuni* y *molti* son pronombres: *alcuni non lavorano*, *molti pensano di sì*."),
   ("*qualcosa* y *niente* piden *di* ante adjetivo y *da* ante infinitivo: *qualcosa di "
    "buono* (algo rico), *niente da fare* (nada que hacer). Y *tutti quanti* = absolutamente "
    "todos: *vengono tutti quanti*.")]},

 {"h": "Molti amici, molto stanchi: repaso",
  "qq": [{"prompt": "Completá",
    "stem": "In città ci sono ___ turisti.",
    "answer": "troppi",
    "options": ["troppi", "troppo", "troppe"],
    "why": "Delante de un sustantivo concuerda: *turisti* es masculino plural, *troppi*."},
   {"prompt": "Completá",
    "stem": "Le lezioni sono ___ lunghe.",
    "answer": "troppo",
    "options": ["troppo", "troppe", "troppi"],
    "why": "Delante de un adjetivo no cambia nunca: *troppo lunghe*, *troppo cari*."}],
  "r": ("*Molto* es «muy» y «mucho». Como «muy», no cambia: *sono molto stanchi*. Como «muchos», "
   "cambia: *ho molti amici*."),
  "p": [("*Poco*, *tanto* y *troppo* (demasiado) hacen lo mismo: *poca gente*, *troppi libri*. Y "
    "detrás de un verbo tampoco cambian: *lavorano troppo*.")],
  "ex": [["C'è *poca* gente.", "Hay poca gente."],
   ["Lavorano *troppo*.", "Trabajan demasiado."]]},

 {"h": "I miei, a casa mia, un mio amico",
  "q": [{"prompt": "Traducí: «Estoy de tu lado.»",
    "answer": "Sono dalla tua parte.",
    "options": ["Sono dalla tua parte.", "Sono al tuo lato.", "Sono della tua parte."],
    "why": "Estar de parte de alguien es *dalla*: *dalla tua parte*. *Al tuo lato* es calco."},
   {"prompt": "Traducí: «¿Venís a mi casa?»",
    "answer": "Vieni a casa mia?",
    "options": ["Vieni a casa mia?", "Vieni alla mia casa?", "Vieni a mia casa?"],
    "why": "«A casa de uno» es frase hecha: posesivo atrás y sin artículo, *a casa mia*."}],
  "r": ("Hay frases hechas con «mi» que conviene aprender enteras. *I miei*, solo, son mis "
   "viejos: *ceno dai miei*. *A casa mia* es «en mi casa», con *mia* detrás. *Un mio amico* "
   "es un amigo mío."),
  "table": {"head": ["Italiano", "Castellano"],
   "rows": [["i miei, i tuoi, i suoi", "mis, tus, sus viejos (los padres)"],
    ["a casa mia / da me", "a mi casa, en mi casa"],
    ["essere dalla parte di qualcuno", "estar del lado de alguien"],
    ["dire la sua", "dar su opinión"],
    ["un mio amico", "un amigo mío"]]},
  "ex": [["Stasera ceno *dai miei*.", "Esta noche ceno en lo de mis viejos."],
   ["Vieni *a casa mia*?", "¿Venís a mi casa?"],
   ["Tranquillo, sono *dalla tua parte*.", "Tranqui, estoy de tu lado."],
   ["In riunione ognuno ha detto *la sua*.", "En la reunión cada uno dio su opinión."],
   ["Ti presento *un mio amico*.", "Te presento a un amigo mío."]],
  "warn": "Con *casa* el artículo no va: *a casa mia*, y no *alla mia casa*.",
  "more": [("*I miei* solo, sin un sustantivo del que se venga hablando, son los padres. *Dire la "
    "sua* sobreentiende *opinione*: por eso es femenino (*voglio dire la mia*). Con *ne* "
    "(semana 21) vas a ver *ne ha fatta una delle sue*: se mandó una de las suyas.")]},

 {"h": "La ragazza con cui esco: che y cui",
  "q": [{"prompt": "Elegí la que va",
    "stem": "La ragazza con ___ esco è di Verona.",
    "answer": "cui",
    "options": ["cui", "che", "la che"],
    "why": "Detrás de *con*, *di* o *per* va *cui*: *con cui*, *di cui*."},
   {"prompt": "Elegí la que va",
    "stem": "Il film ___ guardo stasera è lungo.",
    "answer": "che",
    "options": ["che", "cui", "a cui"],
    "why": "*Guardo il film*, sin preposición: entonces *che*. *Cui* solo va detrás de una."}],
  "r": ("«Que» es *che*: *il libro che leggo*, el libro que leo. Si adelante hay una palabra como"
   " *con*, *di* o *in*, va *cui*: *la ragazza **con cui** esco*, la chica con la que salgo."),
  "p": [("*Cui* no cambia nunca y va sin artículo. Nuestro «con la que», «con los que», «con el "
     "que» se puede decir siempre *con cui*.")],
  "table": {"head": ["Castellano", "Italiano"],
   "rows": [["el libro que leo", "il libro che leggo"],
    ["la ciudad en la que vivo", "la città in cui vivo"],
    ["la chica con la que salgo", "la ragazza con cui esco"],
    ["el libro del que hablo", "il libro di cui parlo"],
    ["el amigo al que le escribo", "l'amico a cui scrivo"],
    ["el motivo por el que vengo", "il motivo per cui vengo"]]},
  "ex": [["Il libro *che* leggo è di Calvino.", "El libro que leo es de Calvino."],
   ["La città *in cui* vivo è piccola.", "La ciudad en la que vivo es chica."],
   ["La ragazza *con cui* esco è di Verona.", "La chica con la que salgo es de Verona."],
   ["Il film *di cui* ti ho parlato è stupendo.", "La película de la que te hablé es buenísima."]],
  "warn": ("«Con la que», «en el que», «del que»: el castellano pone artículo, y con *cui* no va. "
    "Nunca «con che» ni «con la che»: *con cui*."),
  "tip": ("Nuestra «a» de persona no cuenta. «El hombre **al que** vi» es *l'uomo **che** ho "
   "visto*, porque en italiano *vedere* va sin *a*."),
  "more": ["*il cui* (cuyo), *il quale* y *chi* llegan en la semana 34."]},

 {"h": "Vicino alla banca, lontano dal centro",
  "q": [{"prompt": "«Vivo cerca de la estación.»",
    "stem": "Abito vicino ___ stazione.",
    "answer": "alla",
    "options": ["alla", "della", "dalla"],
    "why": "Se dice *vicino a*, y *a* + *la* = *alla*. «De» es calco del castellano."},
   {"prompt": "«El mar está lejos del centro.»",
    "stem": "Il mare è lontano ___ centro.",
    "answer": "dal",
    "options": ["dal", "del", "al"],
    "why": "Se dice *lontano da*, y *da* + *il* = *dal*. *Vicino*, en cambio, va con *a*."}],
  "r": ("Nosotros decimos «cerca **de**», «al lado **de**», «enfrente **de**». En italiano casi "
   "todas van con *a*: *vicino **alla** banca*, *accanto **al** bar*, *davanti **al** "
   "cinema*."),
  "p": ["La que se aparta es «lejos de», que va con *da*: *lontano **dal** centro*.",
   "Arriba, abajo y detrás van directo, sin nada: *sotto il letto*, *dietro la casa*."],
  "table": {"head": ["Italiano", "Castellano", "Ejemplo"],
   "rows": [["vicino a", "cerca de", "Abito vicino alla stazione."],
    ["lontano da", "lejos de", "Il mare è lontano dal centro."],
    ["davanti a", "delante de, frente a", "Ci vediamo davanti al cinema."],
    ["dietro (a)", "detrás de", "Il giardino è dietro la casa."],
    ["accanto a", "al lado de", "La farmacia è accanto alla banca."],
    ["di fronte a", "enfrente de", "Il bar è di fronte alla scuola."],
    ["sopra / sotto", "arriba de / abajo de", "Il gatto è sotto il letto."],
    ["in fondo a", "al fondo de", "Il bagno è in fondo al corridoio."],
    ["in mezzo a", "en el medio de", "C'è un tavolo in mezzo alla stanza."]]},
  "ex": [["Abito *vicino al* centro.", "Vivo cerca del centro."],
   ["La scuola è *lontano da* casa mia.", "La escuela está lejos de mi casa."],
   ["Ti aspetto *davanti alla* farmacia.", "Te espero frente a la farmacia."],
   ["Il libro è *sotto il* letto.", "El libro está abajo de la cama."]]},
]},

18: {
"intro": ("«No vi a nadie», «ya no trabajo acá», «no hay nada»: en italiano se niega dos veces, "
   "igual que en castellano, así que vas a acertar casi siempre. Esta semana ordenás todas "
   "esas palabras y sumás las exclamaciones que se oyen todo el día."),
"parts": [
 {"h": "Negar: non … niente, mai, mica", "blocks": [0, 1, 2],
  "match": r"negaci|negativ|\bnon\b|affatto|mica|neanche"},
 {"h": "Exclamaciones", "blocks": [3, 4],
  "match": r"exclama|che!|quanto o come|interjecci|reaccion"},
],
"blocks": [
 {"h": "Non ho visto nessuno: negar dos veces",
  "r": ("Se niega como en castellano. Si *nessuno*, *niente* o *mai* van después del verbo, "
   "adelante hace falta *non*: *non ho visto nessuno*, no vi a nadie. Si van antes, no: "
   "*nessuno mi ha visto*, nadie me vio."),
  "p": [("*Più* quiere decir «ya no»: *non lavoro più qui*, ya no trabajo acá. Es la única que no "
    "se parece a la nuestra.")],
  "ex": [["*Non* ho visto *nessuno*.", "No vi a nadie."],
   ["*Nessuno* mi ha visto.", "Nadie me vio."],
   ["*Non* vado *mai* al cinema.", "Nunca voy al cine."],
   ["*Non* lavoro *più* qui.", "Ya no trabajo acá."],
   ["Non ho *né* tempo *né* voglia.", "No tengo ni tiempo ni ganas."]],
  "tip": ("En pasado, *mai*, *più* y *ancora* van en el medio, *non ho **mai** visto*, y *niente* y"
   " *nessuno*, al final, *non ho visto **niente***.")},

 {"h": "Niente, mai, neanche, affatto",
  "q": [{"prompt": "¿Qué quiere decir? «Non ho che dieci euro.»",
    "answer": "Solo tengo diez euros.",
    "options": ["Solo tengo diez euros.", "No tengo ni diez euros.", "Ya no tengo diez euros."],
    "why": "*Non… che* no niega: es «no más que», o sea, «solo»."},
   {"prompt": "¿Qué quiere decir? «Non devi pagare, offro io.»",
    "answer": "No hace falta que pagues.",
    "options": ["No hace falta que pagues.", "Todavía no pagaste.", "Nunca pagás."],
    "why": "Con *offro io* al lado, *non devi* es «no hace falta»: el que habla invita."}],
  "r": ("«Nada» es *niente*, «nadie» es *nessuno* y «nunca» es *mai*. Si van detrás del verbo, "
    "delante va *non*, como en castellano: *non ho detto niente*, no dije nada; *non piove "
    "mai*, no llueve nunca."),
  "p": [("«Ya no» y «todavía no» se parten en dos, con el verbo en el medio: *non fumo più*, ya "
     "no fumo; *non è ancora qui*, todavía no está acá."),
    ("*Neanche* es «ni siquiera» o «tampoco»: *non ho neanche un euro*, no tengo ni un euro. "
     "*Per niente* es «para nada»: *non mi piace per niente*, no me gusta para nada."),
    ("*Non devi* tiene dos sentidos, igual que nuestro «no tenés que». Puede prohibir: *non "
     "devi toccare*, no tenés que tocar. O puede decir que no hace falta: *non devi venire, "
     "faccio io*, no hace falta que vengas, lo hago yo.")],
  "table": {"head": ["Forma", "Sentido", "Ejemplo"],
   "rows": [["non... niente / nulla", "nada", "Non ho detto niente. (No dije nada.)"],
    ["non... nessuno", "nadie / ningún", "Non c'è nessuno. (No hay nadie.)"],
    ["non... mai", "nunca", "Non piove mai. (Nunca llueve.)"],
    ["non... più", "ya no", "Non fumo più. (Ya no fumo.)"],
    ["non... ancora", "todavía no", "Non è ancora qui. (Todavía no está.)"],
    ["non... né... né", "ni... ni", "Non bevo né vino né birra. (No tomo ni vino ni cerveza.)"],
    ["non... affatto / per niente", "en absoluto / para nada", "Non è affatto facile. (No es nada fácil.)"],
    ["non... assolutamente",
     "de ninguna manera",
     "Non devi assolutamente partire. (No te podés ir por nada del mundo.)"],
    ["non... neanche / nemmeno / neppure", "ni siquiera, tampoco", "Non ho neanche un euro. (No tengo ni un euro.)"],
    ["non... che", "solo (¡no es negación!)", "Non ho che dieci euro. (Solo tengo diez euros.)"]]},
  "ex": [["Non c'è *niente* da fare.", "No hay nada que hacer."],
   ["Non è *ancora* arrivato.", "Todavía no llegó."],
   ["Non mi piace *neanche* un po'.", "No me gusta ni un poco."],
   ["*Non* ho *che* dieci euro.", "Solo tengo diez euros."]],
  "warn": "Una engaña: *non ho **che** dieci euro* no niega nada. Quiere decir «**solo** tengo diez euros».",
  "more": [("Para responder corto: *niente* (nada), *mai!* (¡nunca!), *per niente!* / "
    "*nient'affatto!* (¡para nada!), *assolutamente no!* (¡de ninguna manera!). «Creo que "
    "no», «espero que no»: *credo di no*, *spero di no*, con *di*. «Nada de» + sustantivo es "
    "*niente* solo, sin *di*: *oggi niente vino* (hoy nada de vino).")]},

 {"h": "Mica: «no es nada fácil»",
  "r": ("Al hablar se agrega *mica* para negar con más fuerza: *non è mica facile!*, ¡no es nada "
   "fácil! Casi no se escribe."),
  "p": ["En una pregunta suaviza el pedido: *non hai mica una penna?*, ¿no tendrás una lapicera?",
   "También va sola: *mica male!*, ¡nada mal!"],
  "ex": [["Non è *mica* facile!", "¡No es nada fácil!"],
   ["Non hai *mica* una penna?", "¿No tenés una lapicera, por casualidad?"],
   ["*Mica* male!", "¡Nada mal!"]]},

 {"h": "Che bello! Come sei elegante!",
  "q": [{"prompt": "¿Cuál está bien? «¡Qué lindo día!»",
    "answer": "Che bella giornata!",
    "options": ["Che bella giornata!", "Che una bella giornata!", "Come bella giornata!"],
    "why": "*Che* va directo con el sustantivo, sin *una*. *Come* va con un verbo: *come sei bella!*"},
   {"prompt": "¿Cuál está bien? «¡Qué lástima!»",
    "answer": "Che peccato!",
    "options": ["Che peccato!", "Che un peccato!", "Come peccato!"],
    "why": "*Che* va directo con el sustantivo, sin *un*: *che peccato!*"}],
  "r": ("El «¡qué!» de «¡qué lástima!» es *che*, y va directo delante de la cosa, sin *un* ni "
    "*una*: *che peccato!*, ¡qué lástima!; *che bella giornata!*, ¡qué lindo día!"),
  "p": [("Si lo que sigue es un verbo, no va *che*. Para decir cómo es algo va *come*: *come sei "
     "elegante!*, ¡qué elegante estás! Para decir cuánto, *quanto*: *quanto mi manchi!*, "
     "¡cuánto te extraño!")],
  "ex": [["*Che* peccato!", "¡Qué lástima!"],
   ["*Che* bella giornata!", "¡Qué lindo día!"],
   ["*Come* sei elegante!", "¡Qué elegante estás!"],
   ["*Quanto* mi manchi!", "¡Cuánto te extraño!"]],
  "more": [("*Che* + sustantivo + adjetivo, como en castellano: *che ragazzi simpatici!*; y para "
    "elogiar, *che meraviglia di casa!* (¡qué maravilla de casa!). *bello* delante se acorta:"
    " *che bel giardino!*. *quanto* delante de sustantivo concuerda: *quanti soldi hai "
    "speso!*; con verbo, *come* o *quanto*: *com'è lento!*.")]},

 {"h": "Magari! Figurati! Dai! Boh!",
  "r": ("Cinco que se oyen todo el día y que no se traducen palabra por palabra: *magari!* "
   "(¡ojalá!), *figurati!* (no es nada), *dai!* (¡dale!), *boh!* (ni idea), *beato te!* "
   "(¡qué suerte la tuya!)."),
  "p": [("Aprendelas con la situación. Te agradecen: *figurati!* Te preguntan algo que no sabés: "
    "*boh!* Te dicen que quizás ganes un viaje: *magari!*")],
  "ex": [["*Magari!*", "¡Ojalá!"],
   ["*Figurati!*", "¡Por favor, no es nada!"],
   ["*Dai!*", "¡Dale!"],
   ["*Boh!*", "Ni idea."],
   ["*Beato te!*", "¡Qué suerte la tuya!"]],
  "more": [("Más de todos los días: *Macché!* (¡qué va!), *Ma va!* (¡no me digas!), *Neanche per "
    "sogno!* (¡ni loco!), *Per forza!* (¡y claro!), *Che peccato!* (¡qué lástima!), *Cavolo!*"
    " (¡uy!), *In bocca al lupo!* (¡suerte!), que se responde *Crepi!*.")]},
]},

19: {
"intro": ("El futuro italiano se usa bastante más que el nuestro. Sirve para lo que va a pasar, "
   "para prometer y, sobre todo, para suponer: *sarà a casa*, estará en casa. Se arma "
   "siempre igual, y los irregulares son pocos."),
"parts": [
 {"h": "Futuro simple y sus raíces", "blocks": [0, 1],
  "match": r"^(?!.*(anteriore|compuesto|probabilidad|quando|appena|parientes)).*(futuro|planes|Promesas|Decisiones)"},
 {"h": "Futuro anteriore, suposición y quando", "blocks": [2, 3, 4],
  "match": r"anteriore|probabilidad|quando|appena"},
],
"blocks": [
 {"h": "Parlerò, venderò, dormirò",
  "r": ("Sacale la *-e* final al verbo y agregá *-ò, -ai, -à, -emo, -ete, -anno*: *vendere* da "
   "*venderò*; *dormire*, *dormirò*."),
  "p": ["Los verbos en *-are* cambian la *a* por una *e*: *parlare* da *parlerò*, y no *parlarò*.",
   "Con *io* y con «él» la fuerza va al final, y por eso llevan tilde: *parlerò*, *parlerà*."],
  "table": {"head": ["", "parlare", "vendere", "dormire"],
   "rows": [["io", "parlerò", "venderò", "dormirò"],
    ["tu", "parlerai", "venderai", "dormirai"],
    ["lui/lei", "parlerà", "venderà", "dormirà"],
    ["noi", "parleremo", "venderemo", "dormiremo"],
    ["voi", "parlerete", "venderete", "dormirete"],
    ["loro", "parleranno", "venderanno", "dormiranno"]]},
  "ex": [["Domani *parlerò* con Marco.", "Mañana voy a hablar con Marco."],
   ["*Partiremo* alle otto.", "Vamos a salir a las ocho."],
   ["*Dormirete* qui?", "¿Van a dormir acá?"]],
  "more": [("Para planes cercanos y decisiones del momento alcanza el presente, como en castellano: "
    "*domani vado a Torino*, *allora le mando un biglietto* (entonces le mando una tarjeta). "
    "El futuro suena a pronóstico o promesa: *domani pioverà*, *te lo prometto, ti aiuterò*. "
    "Y «voy a + infinitivo» no se calca: *vado a* es moverse de lugar.")]},

 {"h": "Sarò, andrò, verrò: los irregulares",
  "q": [{"prompt": "Completá: «Mañana voy a ir al mar.»",
    "stem": "Domani ___ al mare.",
    "answer": "andrò",
    "options": ["andrò", "andrà", "andavo"],
    "why": "*Andare* pierde la vocal, *andr-*, y *-ò* es de *io*. *Andrà* es de él o ella."},
   {"prompt": "Completá: «¿Vas a venir a la fiesta?»",
    "stem": "___ alla festa?",
    "answer": "Verrai",
    "options": ["Verrai", "Vorrai", "Vedrai"],
    "why": "*Venire* hace *verr-*. *Vorr-* es de *volere*, y *vedr-*, de *vedere*."}],
  "r": ("Los irregulares cambian el comienzo, nunca el final. Muchos solo pierden una vocal: "
   "*andare* da *andrò*, *potere*, *potrò*, *vedere*, *vedrò*. Es lo que hacemos con «podré»"
   " y «sabré»."),
  "p": [("Otros doblan la *r*: *venire*, *verrò*; *volere*, *vorrò*; *rimanere*, *rimarrò*. Y "
    "*essere* da *sarò*.")],
  "table": {"head": ["Verbo", "Raíz", "Verbo", "Raíz"],
   "rows": [["essere", "sar-", "avere", "avr-"],
    ["andare", "andr-", "dovere", "dovr-"],
    ["potere", "potr-", "sapere", "sapr-"],
    ["vedere", "vedr-", "vivere", "vivr-"],
    ["venire", "verr-", "volere", "vorr-"],
    ["rimanere", "rimarr-", "tenere", "terr-"],
    ["bere", "berr-", "fare", "far-"],
    ["dare", "dar-", "stare", "star-"],
    ["tradurre", "tradurr-", "cadere", "cadr-"]]},
  "ex": [["Domani *andrò* al mare.", "Mañana voy a ir al mar."],
   ["*Sarò* a casa alle otto.", "Voy a estar en casa a las ocho."],
   ["*Verrai* alla festa?", "¿Vas a venir a la fiesta?"]]},

 {"h": "Quando avrò finito: ya terminado",
  "r": ("Para algo que ya va a estar hecho en ese momento, *avrò* o *sarò* y el verbo: *tra "
   "un'ora avremo finito*, en una hora ya vamos a haber terminado."),
  "p": [("Con *quando*, este tiempo marca qué pasa primero: *quando avrò finito, ti chiamerò*, "
     "cuando termine, te llamo. Primero termino, después llamo.")],
  "ex": [["Quando *avrò finito*, ti chiamerò.", "Cuando termine, te llamo."],
   ["Tra un'ora *avremo finito*.", "En una hora ya vamos a haber terminado."],
   ["*Saranno* già *partiti*.", "Ya se habrán ido."],
   ["Non è ancora qui? *Avrà perso* il treno.", "¿Todavía no llegó? Habrá perdido el tren (supongo)."]],
  "tip": "También sirve para suponer algo que pasó: *avrà perso il treno*, habrá perdido el tren."},

 {"h": "Sarà a casa: suponer",
  "q": [{"prompt": "¿Cuál está bien? «¿Dónde está Marco? — Estará en casa.»",
    "answer": "Dov'è Marco? — Sarà a casa.",
    "options": ["Dov'è Marco? — Sarà a casa.", "Dov'è Marco? — Starà a casa.", "Dov'è Marco? — Sarebbe a casa."],
    "why": "Suponer va en futuro, y estar en un lugar es *essere*: *sarà a casa*."},
   {"prompt": "«Avrà quarant'anni» quiere decir…",
    "answer": "Debe tener unos cuarenta años.",
    "options": ["Debe tener unos cuarenta años.", "Va a cumplir cuarenta años.", "Tuvo cuarenta años."],
    "why": "Es el futuro de suponer: no habla de mañana, calcula la edad de ahora."}],
  "r": ("Cuando no estás seguro, el futuro lo dice: *dov'è Marco? Sarà a casa*, estará en casa. "
   "*Avrà quarant'anni*, tendrá unos cuarenta."),
  "p": [("En castellano hacemos lo mismo con «serán las tres». El italiano lo usa mucho más, "
    "también donde nosotros diríamos «debe estar en casa».")],
  "ex": [["Che ora è? — *Saranno* le tre.", "¿Qué hora es? — Serán las tres."],
   ["Quanti anni ha? — *Avrà* quarant'anni.", "¿Cuántos años tiene? — Tendrá unos cuarenta."],
   ["Dov'è Marco? — *Sarà* a casa.", "¿Dónde está Marco? — Estará en casa."],
   ["*Sarà* vero?", "¿Será verdad?"]]},

 {"h": "Quando arriverai: cuando llegues",
  "q": [{"prompt": "Completá: «Cuando llegues, te llamo.»",
    "stem": "Quando ___, ti chiamerò.",
    "answer": "arriverai",
    "options": ["arriverai", "arriverò", "arrivavi"],
    "why": "Todavía no pasó: tras *quando* va futuro. Y el que llega sos vos, *-ai*."},
   {"prompt": "Completá: «Apenas pueda, te llamo.»",
    "stem": "Appena ___, ti chiamerò.",
    "answer": "potrò",
    "options": ["potrò", "potevo", "potrà"],
    "why": "Tras *appena*, lo que falta que pase va en futuro, donde decimos «pueda»."}],
  "r": ("Después de *quando* y de *appena* (apenas), si hablás de lo que viene, va futuro: "
   "*quando **arriverai**, ti darò le chiavi*, cuando llegues, te doy las llaves."),
  "p": [("Nosotros ahí decimos «llegues». El italiano es más directo: si va a pasar, futuro. Al "
     "hablar también vas a oír el presente: *quando arrivi, chiamami*, cuando llegues, "
     "llamame.")],
  "ex": [["Quando *arriverai*, ti darò le chiavi.", "Cuando llegues, te doy las llaves."],
   ["Appena *potrò*, ti chiamerò.", "Apenas pueda, te llamo."],
   ["Ti scriverò quando *sarò* a Roma.", "Te escribo cuando esté en Roma."]],
  "tip": "Con «si» pasa lo mismo: *se avrò tempo, verrò*, si tengo tiempo, voy."},
]},

20: {
"intro": ("«Querría», «podrías», «debería»: esta semana aprendés a pedir y a aconsejar sin que "
   "suene a orden. Si te acordás del futuro, tenés la mitad hecha, porque el verbo empieza "
   "igual y cambia solo el final."),
"blocks": [
 {"h": "Vorrei, parlerei, sarei",
  "q": [{"prompt": "Completá: «Hablaríamos con Marco.»",
    "stem": "___ con Marco.",
    "answer": "Parleremmo",
    "options": ["Parleremmo", "Parleremo", "Parlavamo"],
    "why": "Con doble *m* es «hablaríamos». Con una sola, *parleremo*, «vamos a hablar»."},
   {"prompt": "Completá: «Sería lindo.»",
    "stem": "___ bello.",
    "answer": "Sarebbe",
    "options": ["Sarebbe", "Sarà", "Sarei"],
    "why": "Él, ella o eso termina en *-ebbe*. *Sarà* es futuro: va a ser."}],
  "r": ("Empieza igual que el futuro y cambia el final: *-ei, -esti, -ebbe, -emmo, -este, "
   "-ebbero*. *Parlerò* es «hablaré» y *parlerei*, «hablaría»."),
  "p": ["Los tres que más vas a usar son *vorrei* (querría), *sarebbe* (sería) y *potresti* (podrías).",
   "En los libros, y en algunas consignas, este tiempo se llama *condizionale*."],
  "table": {"head": ["", "parlare", "essere", "avere", "volere"],
   "rows": [["io", "parlerei", "sarei", "avrei", "vorrei"],
    ["tu", "parleresti", "saresti", "avresti", "vorresti"],
    ["lui/lei", "parlerebbe", "sarebbe", "avrebbe", "vorrebbe"],
    ["noi", "parleremmo", "saremmo", "avremmo", "vorremmo"],
    ["voi", "parlereste", "sareste", "avreste", "vorreste"],
    ["loro", "parlerebbero", "sarebbero", "avrebbero", "vorrebbero"]]},
  "ex": [["Io *prenderei* un caffè.", "Yo me tomaría un café."],
   ["*Sarebbe* bello.", "Sería lindo."],
   ["*Avremmo* bisogno di aiuto.", "Necesitaríamos ayuda."]],
  "warn": ("Con *noi* una letra cambia todo: *parleremo*, con una *m*, es «hablaremos», y "
   "*parleremmo*, con dos, «hablaríamos».")},

 {"h": "Pagherei, mangerei: que suene igual",
  "q": [{"prompt": "Completá: «Yo pagaría con gusto.»",
    "stem": "Io ___ volentieri.",
    "answer": "pagherei",
    "options": ["pagherei", "pagherò", "pagavo"],
    "why": "*-rei* es «-ría» de *io*, con la *h* que guarda el sonido. *Pagherò* es «voy a pagar»."},
   {"prompt": "Completá: «Ellos buscarían un hotel.»",
    "stem": "Loro ___ un albergo.",
    "answer": "cercherebbero",
    "options": ["cercherebbero", "cercheranno", "cercherebbe"],
    "why": "*Loro* termina en *-ebbero*. *Cercheranno* es futuro."}],
  "r": ("Pasa lo mismo que en el futuro. *Pagare* y *cercare* agregan una *h* para no cambiar el "
   "sonido: *pagherei*, *cercherei*. *Mangiare* y *cominciare* pierden la *i*, que ya no "
   "hace falta: *mangerei*."),
  "table": {"head": ["Infinitivo", "Condizionale", "Qué pasa"],
   "rows": [["cercare", "cercherei, cercheresti", "c + h ante e"],
    ["pagare", "pagherebbe, pagherebbero", "g + h ante e"],
    ["mangiare", "mangeresti, mangeremmo", "cae la i"],
    ["cominciare", "comincerei", "cae la i"],
    ["studiare", "studieremmo", "no es -ciare/-giare: la i se queda"]]},
  "ex": [["Io *pagherei* volentieri.", "Yo pagaría con gusto."],
   ["Loro *cercherebbero* un albergo.", "Ellos buscarían un hotel."],
   ["Tu *mangeresti* qualcosa?", "¿Comerías algo?"],
   ["Noi *studieremmo* di più.", "Estudiaríamos más."]]},

 {"h": "Andrei, dovrei, potrei",
  "q": [{"prompt": "Completá: «Querría un café.»",
    "stem": "___ un caffè.",
    "answer": "Vorrei",
    "options": ["Vorrei", "Verrei", "Vorrò"],
    "why": "*Volere* hace *vorr-*. *Verrei* es de *venire*: «vendría»."},
   {"prompt": "Completá: «Iríamos al mar.»",
    "stem": "___ al mare.",
    "answer": "Andremmo",
    "options": ["Andremmo", "Andremo", "Andavamo"],
    "why": "Con doble *m*, condizionale. *Andremo*, con una, es «vamos a ir»."}],
  "r": ("Los irregulares son los mismos del futuro y empiezan igual: *andrò*, *andrei*; *dovrò*, "
   "*dovrei*; *verrò*, *verrei*. No hay nada nuevo que aprender."),
  "p": ["*Dovresti* es la manera más común de aconsejar: *dovresti riposarti*, deberías descansar."],
  "table": {"head": ["Infinitivo", "Futuro (io)", "Condizionale (io)"],
   "rows": [["andare", "andrò", "andrei"],
    ["dovere", "dovrò", "dovrei"],
    ["potere", "potrò", "potrei"],
    ["sapere", "saprò", "saprei"],
    ["venire", "verrò", "verrei"],
    ["bere", "berrò", "berrei"],
    ["dare / fare / stare", "darò / farò / starò", "darei / farei / starei"]]},
  "ex": [["*Dovresti* riposarti.", "Deberías descansar."],
   ["*Verrei* volentieri.", "Vendría con gusto."],
   ["*Potrebbe* aiutarmi?", "¿Podría ayudarme?"],
   ["*Andremmo* al mare.", "Iríamos al mar."]]},

 {"h": "Potresti, potrebbe, potreste: a quién le pedís",
  "q": [{"prompt": "A un señor que no conocés",
    "stem": "Scusi, ___ ripetere?",
    "answer": "potrebbe",
    "options": ["potrebbe", "potresti", "potreste"],
    "why": "Con *Lei*, tercera persona. *Potresti* es para un *tu*."},
   {"prompt": "A dos amigos",
    "stem": "Ragazzi, ___ aspettare?",
    "answer": "potreste",
    "options": ["potreste", "potresti", "potrebbe"],
    "why": "Son varios, *voi*: *potreste*. *Potresti* es para uno solo."}],
  "r": ("El mismo pedido cambia según a quién se lo hacés. A un amigo, *potresti aiutarmi?*; a un"
   " desconocido, *potrebbe aiutarmi?*; a varios, *potreste aiutarmi?*"),
  "p": ["*Potrebbe* es la forma de «él», la que va con *Lei*, igual que «podría usted»."],
  "ex": [["Marco, *potresti* aiutarmi con questo?", "Marco, ¿podrías ayudarme con esto?"],
   ["Scusi, *potrebbe* ripetere?", "Disculpe, ¿podría repetir?"],
   ["Ragazzi, *potreste* aspettare?", "Chicos, ¿podrían esperar?"],
   ["*Avrei bisogno di* un consiglio.", "Necesitaría un consejo."],
   ["Le *dispiacerebbe* chiudere la porta?", "¿Le molestaría cerrar la puerta?"]],
  "tip": ("«Quisiera» y «querría» son los dos *vorrei*. «Me gustaría» es *mi piacerebbe*, y el "
    "verbo que sigue no cambia: *mi piacerebbe restare*, me gustaría quedarme. Para pedir "
    "algo, casi siempre va *vorrei*.")},

 {"h": "Signore, Lei è stanco? Usted, varón o mujer",
  "q": [{"prompt": "A un señor, de usted.",
    "stem": "Signor Bianchi, Lei è ___?",
    "answer": "pronto",
    "options": ["pronto", "pronta", "pronti"],
    "why": "El verbo va con *Lei*, pero el adjetivo sigue a la persona: es un señor, *pronto*."},
   {"prompt": "A un señor, de usted: «Lo ayudo yo.»",
    "stem": "Signor Conti, ___ aiuto io.",
    "answer": "La",
    "options": ["La", "Le", "Ti"],
    "why": "*Aiutare* va sin *a*, así que es *La*, también para un señor. *Le* va con los verbos que llevan *a*."}],
  "r": ("*Lei* lleva el verbo de «él» o «ella», pero lo demás sigue a la persona de verdad. A un "
   "señor, *Lei è stanc**o**?*; a una señora, *Lei è stanc**a**?*"),
  "p": [("En cambio, «lo» y «la» de usted son siempre *La*, también para un hombre: *dottore, La "
    "ringrazio*, doctor, le agradezco.")],
  "ex": [["Signor Rossi, Lei è *stanco*?", "Señor Rossi, ¿usted está cansado?"],
   ["Signora, Lei è *arrivata* ieri?", "Señora, ¿usted llegó ayer?"],
   ["Dottore, *La* ringrazio.", "Doctor, le agradezco."],
   ["Signora, *La* chiamo domani.", "Señora, la llamo mañana."]],
  "tip": "Con los verbos que llevan *a*, va *Le*: *Le telefono domani*."},

 {"h": "Vorrei, mi piacerebbe, dovresti",
  "r": ("Para pedir algo va *vorrei*: *vorrei un caffè*, quisiera un café. Para contar un deseo "
    "va *mi piacerebbe*: *mi piacerebbe andare in Italia*, me gustaría ir a Italia. Para dar "
    "un consejo va *dovresti*: *dovresti riposarti*, deberías descansar."),
  "p": [("Se usan en las mismas situaciones que «querría», «me gustaría» y «deberías», así que "
     "podés traducir derecho. Las tres son formas del *condizionale*, el que venís viendo en "
     "esta semana.")],
  "ex": [["*Vorrei* un caffè, per favore.", "Quisiera un café, por favor."],
   ["*Potresti* aiutarmi?", "¿Podrías ayudarme?"],
   ["Mi *piacerebbe* andare in Italia.", "Me gustaría ir a Italia."],
   ["*Dovresti* riposarti.", "Deberías descansar."],
   ["*Saprebbe* dirmi dov'è la stazione?", "¿Sabría decirme dónde está la estación?"]],
  "more": [("*dovrei* y *potrebbe* también suponen: *dovrebbero già essere a casa* (ya deberían estar"
    " en casa), *potrebbe essere dalla zia* (puede que esté en lo de la tía). Y *avrei* "
    "suaviza: *avrei una domanda* (tendría una pregunta).")]},

 {"h": "Il ministro sarebbe malato: lo que dicen",
  "r": ("En los diarios, estas formas avisan que el dato no está confirmado: *il presidente "
   "**sarebbe** malato*, el presidente estaría enfermo."),
  "p": ["Es el «habría» de nuestros noticieros. Leelo como «parece que»."],
  "ex": [["Secondo fonti vicine al governo, il ministro si *dimetterebbe*.",
    "Según fuentes cercanas al gobierno, el ministro renunciaría."],
   ["Ci *sarebbero* venti feriti.", "Habría veinte heridos."],
   ["Il presidente *sarebbe* malato.", "El presidente estaría enfermo."]]},

 {"h": "Adelanto: nunca condizionale tras se",
  "q": [{"prompt": "Completá: «Si tuviera tiempo, vendría.»",
    "stem": "Se ___ tempo, verrei.",
    "answer": "avessi",
    "options": ["avessi", "avrei", "avrò"],
    "why": "Detrás del *se* que pone una condición nunca va *-rei*: ese va del otro lado, *verrei*."},
   {"prompt": "¿Cuál está bien? «Si pudiera, te ayudaría.»",
    "answer": "Se potessi, ti aiuterei.",
    "options": ["Se potessi, ti aiuterei.", "Se potrei, ti aiuterei.", "Se potrei, ti aiutavo."],
    "why": "Detrás de *se* va *potessi*, y el condizionale queda para lo que harías."}],
  "r": ("Detrás del «si» que pone una condición nunca van estas formas. Es *se avessi tempo, "
    "verrei*, si tuviera tiempo, vendría, y no *se avrei*. En castellano tampoco se dice «si "
    "tendría»."),
  "p": [("*Avessi* y *potessi* son otro tiempo, que ves en la semana 33. Por ahora aprendé las dos"
    " frases enteras.")],
  "ex": [["Se *avessi* tempo, *verrei*.", "Si tuviera tiempo, vendría."],
   ["Se *potessi*, ti *aiuterei*.", "Si pudiera, te ayudaría."]]},

 {"h": "De puoi a le dispiacerebbe: cuánto suavizar",
  "q": [{"prompt": "Le pedís la sal a un amigo, en la mesa",
    "answer": "Mi passi il sale?",
    "options": ["Mi passi il sale?", "Le dispiacerebbe passarmi il sale?", "Sarebbe possibile avere il sale?"],
    "why": "En confianza alcanza con el presente. Tan cortés, y de *Lei*, suena a burla."}],
  "r": ("Cuanto más grande es el favor, o menos conocés a la persona, más suave se pide. En la "
   "mesa, *mi passi il sale?* A un desconocido, *potrebbe chiudere la finestra?* Para algo "
   "que molesta, *le dispiacerebbe spostare la macchina?*"),
  "table": {"head": ["Pedido", "Cuándo"],
   "rows": [["Mi passi il sale?", "en la mesa, en confianza"],
    ["Vorrei un biglietto per Roma.", "en un negocio o una ventanilla"],
    ["Potrebbe chiudere la finestra?", "a un desconocido"],
    ["Le dispiacerebbe spostare la macchina?", "un favor grande a un desconocido"],
    ["Sarebbe possibile cambiare la data?", "en una oficina, en un mail"],
    ["Non è che mi presteresti la bici?", "en confianza, un favor que da vergüenza"]]},
  "ex": [["*Potrebbe* aprire la finestra?", "¿Podría abrir la ventana?"],
   ["*Le dispiacerebbe* parlare più piano?", "¿Le molestaría hablar más despacio?"],
   ["*Sarebbe possibile* avere una camera più tranquilla?", "¿Sería posible tener una habitación más tranquila?"]],
  "warn": "Pasarse también suena mal. *Le dispiacerebbe passarmi il sale?* parece una burla."},
]},

21: {
"intro": ("*Ne* y *ci* son dos palabritas que en castellano no existen. Nosotros decimos «tengo "
   "tres» y «voy mañana», y se entiende. El italiano necesita decir de qué, *ne ho tre*, y "
   "adónde, *ci vado domani*. Al principio se olvidan siempre; después salen solas."),
"parts": [
 {"h": "NE: cantidades y «de eso»", "blocks": [0, 1, 5],
  "match": r"^(?!.*(\bci\b|c'è|ci sono|volerci|metterci|lugar)).*(\bne\b|«ne»)"},
 {"h": "CI: lugar, «a algo» y expresiones", "blocks": [2, 3, 4, 6, 7, 8],
  "match": r"\bci\b|c'è|lugar"},
],
"blocks": [
 {"h": "Ne ho tre: tengo tres",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Quanti fratelli hai? — ___ ho due.",
    "answer": "Ne",
    "options": ["Ne", "Li", "Ci"],
    "why": "Das el número sin repetir *fratelli*: hace falta *ne*. *Li* serían los dos, ya conocidos."},
   {"prompt": "¿Cuál está bien? «¿Tenés cigarrillos? — No, no tengo.»",
    "answer": "No, non ne ho.",
    "options": ["No, non ne ho.", "No, non ho.", "No, non lo ho."],
    "why": "Si no repetís *sigarette*, *ne* tiene que estar también en negativo."},
   {"prompt": "¿Cuál está bien? «¿Querés pan? — Sí, agarro un poco.»",
    "answer": "Sì, ne prendo un po'.",
    "options": ["Sì, ne prendo un po'.", "Sì, prendo un po'.", "Sì, lo prendo un po'."],
    "why": "Un poco de algo ya nombrado: *ne*. *Lo prendo* sería llevarse todo el pan."}],
  "r": ("Cuando decís cuántos y no nombrás la cosa, va *ne*: *quanti libri hai? **Ne** ho tre*, "
   "tengo tres. En castellano no decimos nada ahí; en italiano, sin *ne*, la frase queda "
   "coja."),
  "p": [("Pensalo como «de eso»: tengo tres **de eso**. Sirve también para un poco, *ne prendo un "
    "po'*, y para nada, *non ne ho*."),
   ("En pasado, el final copia a la cosa, aunque no la nombres: *quante mele hai comprato? Ne ho "
    "comprat**e** tre*. Son manzanas: *comprate*.")],
  "ex": [["Quanti libri hai? — *Ne* ho tre.", "¿Cuántos libros tenés? — Tengo tres."],
   ["Vuoi del pane? — Sì, *ne* prendo un po'.", "¿Querés pan? — Sí, agarro un poco."],
   ["Hai sigarette? — No, non *ne* ho.", "¿Tenés cigarrillos? — No, no tengo."]],
  "warn": "Si nombrás la cosa, *ne* sobra: *ho tre libri*.",
  "more": [("Con *c'è / ci sono*, *ci* pasa a *ce* delante de *ne*: *ce n'è uno* (hay uno), *non ce "
    "n'è* (no hay), *ce ne sono cinque* (hay cinco). Y con infinitivo se pega: *vorrei averne"
    " due* (quisiera tener dos).")]},

 {"h": "Ne parliamo domani: de eso",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Che ___ pensi? (¿Qué pensás de eso?)",
    "answer": "ne",
    "options": ["ne", "ci", "lo"],
    "why": "Pensar *de* algo es *pensare di*: *ne*. *Ci pensi* sería pensar *en* eso."},
   {"prompt": "¿Cuál está bien? «Estoy contento con eso.»",
    "answer": "Ne sono contento.",
    "options": ["Ne sono contento.", "Ci sono contento.", "Lo sono contento."],
    "why": "*Contento di* algo: *di* se reemplaza con *ne*."}],
  "r": ("*Ne* también es «de eso», cuando el verbo lleva *di*: *parlo del viaggio*, *ne parlo*, "
   "hablo de eso."),
  "p": [("La pregunta más útil es *che ne pensi?*, ¿qué te parece? Otras que se oyen mucho: *ne ho"
    " bisogno*, lo necesito; *non ne so niente*, no sé nada de eso.")],
  "ex": [["*Ne* parliamo domani.", "Hablamos de eso mañana."],
   ["*Ne* sono contento.", "Estoy contento con eso."],
   ["Che *ne* pensi?", "¿Qué te parece? / ¿Qué pensás de eso?"],
   ["*Ne* ho sentito parlare.", "Oí hablar de eso."]],
  "more": [("Todos los verbos y adjetivos con *di* lo usan: *avere bisogno di → ne ho bisogno* (lo "
    "necesito), *essere sicuro di → ne sono sicuro*, *sapere di → non ne so niente* (no sé "
    "nada de eso), *fare a meno di → non ne posso fare a meno* (no puedo estar sin eso).")]},

 {"h": "Ci vado domani: ahí",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Vai a Roma? — Sì, ___ vado domani.",
    "answer": "ci",
    "options": ["ci", "ne", "lo"],
    "why": "*Ci* reemplaza el lugar, *a Roma*. *Ne* sería de ahí."},
   {"prompt": "¿Cuál está bien? «¿Estuviste en Grecia? — No, nunca.»",
    "answer": "No, non ci sono mai stato.",
    "options": ["No, non ci sono mai stato.", "No, non ne sono mai stato.", "No, non sono mai ci stato."],
    "why": "*In Grecia* es un lugar: *ci*, y va delante del verbo, no en el medio."}],
  "r": ("*Ci* es «ahí», para un lugar que ya se nombró: *vai a Roma? Sì, **ci** vado domani*. "
   "Nosotros contestamos «voy mañana» y listo."),
  "p": ["También va con el lugar donde estás o donde estuviste: *non ci sono mai stato*, nunca estuve ahí."],
  "ex": [["Vai a Roma? — Sì, *ci* vado domani.", "¿Vas a Roma? — Sí, voy mañana."],
   ["Sei mai stato in Grecia? — No, non *ci* sono mai stato.", "¿Estuviste alguna vez en Grecia? — No, nunca."],
   ["Abiti ancora a Roma? — Sì, *ci* abito da dieci anni.", "¿Seguís viviendo en Roma? — Sí, vivo ahí hace diez años."]]},

 {"h": "Ci penso: en eso",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Credi ai fantasmi? — No, non ___ credo.",
    "answer": "ci",
    "options": ["ci", "ne", "li"],
    "why": "Se cree *a* algo, *credere a*: *ci*. Por eso no va *li*."},
   {"prompt": "Elegí la que va",
    "stem": "Pensi al lavoro? — Sì, ___ penso sempre.",
    "answer": "ci",
    "options": ["ci", "ne", "li"],
    "why": "Se piensa *a* algo, *pensare a*: *ci*. *Ne* sería opinar de eso."}],
  "r": ("*Ci* también reemplaza una cosa cuando el verbo lleva *a*: *penso al lavoro*, *ci "
   "penso*, pienso en eso; *credo ai fantasmi*, *ci credo*, creo en eso."),
  "p": ["Mirá la palabra que pide el verbo. *Parlare **di*** va con *ne*; *pensare **a***, con *ci*."],
  "ex": [["Pensi al lavoro? — Sì, *ci* penso sempre.", "¿Pensás en el trabajo? — Sí, pienso en eso siempre."],
   ["Credi ai fantasmi? — No, non *ci* credo.", "¿Creés en fantasmas? — No, no creo en eso."],
   ["*Ci* riesco!", "¡Me sale! / ¡Lo logro!"],
   ["Non *ci* capisco niente.", "No entiendo nada de esto."]],
  "warn": "Es para cosas. Con una persona se usa su palabra: *penso a Marco*, *penso a lui*.",
  "more": [("Más verbos y adjetivos con *a* que lo usan: *riuscire a → ci riesco* (lo logro), *essere"
    " abituato a → ci sono abituato* (estoy acostumbrado). También *passare da*: *ci passo dopo*"
    " (paso después).")]},

 {"h": "Ci vuole, ci metto, me ne vado",
  "r": ("En algunas frases *ci* y *ne* ya no quieren decir nada por su cuenta. *Ci vuole un'ora* "
   "es «hace falta una hora»; *ci metto un'ora*, «tardo una hora»; *me ne vado*, «me voy»."),
  "p": [("Aprendelas enteras. Dos que se oyen mucho: *ci penso io*, yo me ocupo, y *non ne posso "
    "più*, no doy más.")],
  "table": {"head": ["Expresión", "Sentido"],
   "rows": [["ci vuole / ci vogliono", "hace falta / hacen falta"],
    ["c'è / ci sono", "hay; estar alguien (c'è Marco? ¿está Marco?)"],
    ["farcela", "arreglárselas, lograrlo (ce la faccio)"],
    ["andarsene", "irse (me ne vado)"],
    ["averne abbastanza", "estar harto (ne ho abbastanza)"],
    ["non poterne più", "no aguantar más (non ne posso più)"],
    ["metterci", "tardar (ci metto due ore)"],
    ["volerci", "hacer falta (ci vogliono due ore)"],
    ["pensarci io, tu…", "ocuparse (ci penso io: yo me ocupo)"]]},
  "ex": [["*Ci vogliono* due ore.", "Hacen falta dos horas."],
   ["*Ci metto* dieci minuti.", "Tardo diez minutos."],
   ["Non *ne posso più*!", "¡No doy más!"],
   ["*Ne ho abbastanza*.", "Estoy harto."]],
  "warn": "*Ci metto due ore* es lo que tardo yo. *Ci vogliono due ore* es lo que se tarda en general.",
  "tip": "Con los sentidos, *vederci* y *sentirci* son ver bien y oír bien: *senza occhiali non ci vedo*."},
 
 {"h": "Come ne usciamo? De ahí",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Era un brutto periodo, ma ___ sono uscito.",
    "answer": "ne",
    "options": ["ne", "ci", "lo"],
    "why": "Salir *de* algo: ese «de ahí» es *ne*. *Ci* sería ir ahí."},
   {"prompt": "¿Cuál está bien? «¿Cómo saliste de eso?»",
    "answer": "Come ne sei uscito?",
    "options": ["Come ne sei uscito?", "Come ci sei uscito?", "Come lo sei uscito?"],
    "why": "Salir *de* eso: *ne*. Y *lo* no puede ir, porque *uscire* no lleva objeto."}],
  "r": ("*Ne* puede ser también «de ahí», con los verbos de salir: *come ne usciamo?*, ¿cómo "
   "salimos de esto?"),
  "p": ["Se usa sobre todo en sentido figurado, para salir de un problema. Alcanza con reconocerlo."],
  "ex": [["Che casino! Come *ne* veniamo fuori?", "¡Qué lío! ¿Cómo salimos de esto?"],
   ["Come *ne* sei uscito?", "¿Cómo saliste de eso?"],
   ["Sei ancora in ufficio? — No, *ne* sono appena uscita.", "¿Seguís en la oficina? — No, recién salí."]]},

 {"h": "Ci taglio il pane: con eso",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Hai un coltello? — Sì, ___ taglio il pane.",
    "answer": "ci",
    "options": ["ci", "ne", "la"],
    "why": "*Con il coltello* se reemplaza con *ci*. *Il pane* ya está dicho: *la* sobra."},
   {"prompt": "Elegí la que va",
    "stem": "Con questa penna ___ scrivo tutto.",
    "answer": "ci",
    "options": ["ci", "ne", "la"],
    "why": "*Con questa penna* queda adelante y *ci* la retoma."}],
  "r": ("*Ci* reemplaza además «con eso», para lo que usás: *hai un coltello? Sì, **ci** taglio "
   "il pane*, corto el pan con eso."),
  "ex": [["Hai un coltello? — Sì, *ci* taglio il pane.", "¿Tenés un cuchillo? — Sí, corto el pan con eso."],
   ["Con questa penna *ci* scrivo tutto.", "Con esta lapicera escribo todo."]]},

 {"h": "¿NE o CI? La preposición decide",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Parli del viaggio? — Sì, ___ parlo volentieri.",
    "answer": "ne",
    "options": ["ne", "ci", "si"],
    "why": "Se habla *di* algo: *ne*. Con *a*, *in*, *su* o *con* iría *ci*."},
   {"prompt": "¿Cuál está bien? «Voy ahí mañana.»",
    "answer": "Ci vado domani.",
    "options": ["Ci vado domani.", "Ne vado domani.", "Lo vado domani."],
    "why": "«Ahí» es un lugar: *ci*. *Andare* no lleva objeto, así que *lo* no va."}],
  "r": ("Para elegir, armá la frase entera y mirá qué palabra aparece. Si es *di*, *ne*: *parlo "
   "**di** politica*, *ne parlo*. Si es *a*, *in*, *su* o *con*, *ci*: *vado **a** Roma*, "
   "*ci vado*; *penso **a** domani*, *ci penso*."),
  "p": [("Se ponen en el mismo lugar que *lo* o *la*: delante del verbo, o pegados al que va sin "
    "cambiar. *Ne voglio parlare* y *voglio parlarne* son lo mismo.")],
  "table": {"head": ["Preposición", "Clítico", "Ejemplo"],
   "rows": [["di + cosa / cantidad", "ne", "ne parlo, ne ho due"],
    ["da + lugar (salir o irse de ahí)", "ne", "uscirne, andarsene"],
    ["a / in + lugar", "ci", "ci vado, ci abito"],
    ["a / su + cosa", "ci", "ci penso, ci conto"],
    ["con + cosa", "ci", "ci scrivo"]]},
  "ex": [["Voglio andar*ci* domani.", "Quiero ir ahí mañana."],
   ["Non voglio parlar*ne*.", "No quiero hablar de eso."],
   ["*Ne* voglio parlare domani.", "Quiero hablar de eso mañana."]]},

 {"h": "Adelanto: el tema adelante, y un pronombre lo retoma",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Il caffè ___ prendo amaro.",
    "answer": "lo",
    "options": ["lo", "ne", "ci"],
    "why": "*Il caffè* pasó adelante y *lo* lo retoma, como «el café lo tomo»."},
   {"prompt": "Elegí la que va",
    "stem": "Di pane ___ compro due chili.",
    "answer": "ne",
    "options": ["ne", "lo", "ci"],
    "why": "*Di pane* es una cantidad de algo: lo retoma *ne*."},
   {"prompt": "¿Cuál está bien? «A Marco lo conozco bien.»",
    "answer": "Marco lo conosco bene.",
    "options": ["Marco lo conosco bene.", "A Marco lo conosco bene.", "Marco conosco bene."],
    "why": ("*Conoscere* va sin *a*, también con el nombre adelante; y al nombre lo retoma *lo*. La "
     "«a» es del castellano.")}],
  "r": ("Podés empezar por la cosa de la que hablás, igual que en castellano, y después "
   "retomarla: *il caffè **lo** prendo amaro*, el café lo tomo amargo; *a Roma **ci** vado "
   "domani*."),
  "p": [("Cuando la palabra que retoma es *lo*, *la*, *li*, *le* o *ne*, como arriba, no se puede "
     "sacar. Con un lugar es optativa: también se dice *a Roma vado domani*.")],
  "ex": [["*Il caffè lo* prendo amaro.", "El café lo tomo amargo."],
   ["*Di pane ne* compro due chili.", "De pan, compro dos kilos."],
   ["*A Roma ci* vado domani.", "A Roma voy mañana."],
   ["*Questo libro l'*ho già letto.", "Este libro ya lo leí."]],
  "warn": "Si es una persona, no agregues la «a»: *Marco lo conosco bene*, a Marco lo conozco bien."},
]},

22: {
"intro": ("«Me lo das», «te la mando», «se lo digo»: el orden es el mismo que en castellano. Lo que"
   " cambia es una vocal, *me lo* en lugar de *mi lo*, y una palabra nueva, *glielo*. Es de "
   "las cosas que se aprenden repitiendo frases cortas."),
"blocks": [
 {"h": "Me lo, te la, ce ne: dos palabras juntas",
  "r": ("Cuando se juntan dos, el orden es el nuestro, «me lo», «te la». Lo que cambia es la "
   "vocal: *mi* se vuelve *me* y *ti*, *te*. *Me lo dici?*, ¿me lo decís?; *te la mando*, te"
   " la mando."),
  "p": [("Pasa igual con las demás: *ci* da *ce*, *vi* da *ve*, *si* da *se*. Es siempre la misma "
    "vocal, *i* por *e*.")],
  "table": {"head": ["", "+ lo", "+ la", "+ li", "+ le", "+ ne"],
   "rows": [["mi (a mí)", "me lo", "me la", "me li", "me le", "me ne"],
    ["ti (a vos)", "te lo", "te la", "te li", "te le", "te ne"],
    ["gli / le / Le (a él, a ella, a usted)", "glielo", "gliela", "glieli", "gliele", "gliene"],
    ["ci (a nosotros)", "ce lo", "ce la", "ce li", "ce le", "ce ne"],
    ["vi (a ustedes)", "ve lo", "ve la", "ve li", "ve le", "ve ne"],
    ["si (a sí mismo)", "se lo", "se la", "se li", "se le", "se ne"]]},
  "ex": [["*Me lo* dici?", "¿Me lo decís?"],
   ["Il libro? *Te lo* do domani.", "¿El libro? Te lo doy mañana."],
   ["Le foto? *Ve le* mando stasera.", "¿Las fotos? Se las mando esta noche."]]},

 {"h": "Glielo: se lo",
  "r": ("Nuestro «se lo» es una sola palabra, *glielo*: *glielo dico io*, se lo digo yo. Sirve "
   "para él, para ella, para usted y para ellos."),
  "p": [("Cambia solo el final, según la cosa: *glielo* (lo), *gliela* (la), *glieli* (los), "
    "*gliele* (las).")],
  "ex": [["*Glielo* dico io.", "Se lo digo yo."],
   ["Signora, *glielo* porto subito.", "Señora, se lo traigo enseguida."],
   ["Anna vuole la ricetta: *gliela* mando.", "Ana quiere la receta: se la mando."],
   ["Ai ragazzi? *Glielo* spiego io.", "¿A los chicos? Se lo explico yo."]],
  "warn": "*Se lo* existe, pero es otra cosa: *se lo mette* quiere decir que se lo pone él mismo.",
  "more": [("Para el plural, el italiano culto diría *lo do loro* (se lo doy a ellos), con *loro* "
    "después del verbo. Hoy suena rebuscado: *glielo do* cubre también ese caso.")]},

 {"h": "Me lo dai? Te la spiego dopo",
  "r": ("Van las dos juntas delante del verbo: *me lo dai?*, ¿me lo das?; *te la spiego dopo*, te"
   " la explico después; *ce ne ha parlato ieri*, nos habló de eso ayer."),
  "ex": [["*Me lo* dai?", "¿Me lo das?"],
   ["*Te la* spiego dopo.", "Te la explico después."],
   ["*Ce ne* ha parlato ieri.", "Nos habló de eso ayer."],
   ["*Se ne* sono andati.", "Se fueron."]],
  "tip": "*Andarsene* (irse) lleva siempre las dos: *me ne vado*, *te ne vai*, *se ne va*.",
  "more": [("Otros verbos con dos pronombres fijos: *prendersela* (ofenderse: *perché te la "
    "prendi?*), *sentirsela* (animarse: *te la senti di venire?*), *fregarsene* (importarle "
    "un pepino: *me ne frego*), *farcela* (lograrlo: *ce l'abbiamo fatta*). Y «tener» con un "
    "pronombre lleva *ce*: *ce l'ho* (lo tengo), *ce le ho* (las tengo).")]},

 {"h": "Me l'ha data: con el pasado",
  "r": ("«La carta me la dio ayer» es *la lettera me l'ha dat**a** ieri*. En pasado, el final "
    "copia a *lo, la, li, le*, como viste en la semana 11. Lo mismo con «se las di», "
    "hablando de las llaves: *gliele ho dat**e***."),
  "p": [("Delante de *ha*, *me lo* y *me la* pierden la vocal y quedan iguales: *me l'ha*. Por "
     "eso el final es lo único que dice de qué hablás. Si es el libro, *me l'ha dat**o***. Si "
     "es la carta, *me l'ha dat**a***.")],
  "ex": [["Il libro? *Me l'ha prestato* Marco.", "¿El libro? Me lo prestó Marco."],
   ["La lettera? *Me l'ha data* ieri.", "¿La carta? Me la dio ayer."],
   ["Le chiavi? *Gliele ho date* ieri.", "¿Las llaves? Se las di ayer."],
   ["*Ce li* hanno *portati*.", "Nos los trajeron."]],
  "more": [("Con un reflexivo pasa lo mismo: si el directo va delante, el participio concuerda con "
    "él. *Si è rotto la gamba* → *se l'è rotta*; *si è lavata le mani* → *se le è lavate*.")]},

 {"h": "Dirtelo, dammelo: pegados atrás",
  "q": [{"prompt": "¿Cuál está bien? «¡Dámelo!»",
    "answer": "Dammelo!",
    "options": ["Dammelo!", "Dammi lo!", "Me lo da'!"],
    "why": "Detrás de *da'* la *m* se dobla, y *mi* pasa a *me* delante de *lo*: *dammelo*."},
   {"prompt": "¿Cuál está bien? «Quiero decírtelo.»",
    "answer": "Voglio dirtelo.",
    "options": ["Voglio dirtelo.", "Voglio dirti lo.", "Voglio te lo dire."],
    "why": "*Ti* pasa a *te* delante de *lo*, y los dos se pegan al infinitivo: *dirtelo*."},
   {"prompt": "¿Cuál está bien? «¡Decíselo ya!»",
    "answer": "Diglielo subito!",
    "options": ["Diglielo subito!", "Digli lo subito!", "Glielo di' subito!"],
    "why": "«Se» es *gli*, y con *lo* da *glielo*. Con la orden a un *tu* va pegado: *diglielo*."}],
  "r": ("Se pegan en los mismos casos que en castellano: *voglio dir**telo***, quiero decírtelo; "
   "*dam**melo**!*, ¡dámelo!"),
  "p": ["Se escribe todo en una sola palabra, y la fuerza no se mueve del verbo: *DAM-me-lo*."],
  "ex": [["Voglio *dirtelo*.", "Quiero decírtelo."],
   ["Puoi *portarmelo*?", "¿Me lo podés traer?"],
   ["*Dammelo*!", "¡Dámelo!"],
   ["*Diglielo* subito!", "¡Decíselo ya!"],
   ["Non *dirmelo*!", "¡No me lo digas!"]],
  "tip": ("Con dos verbos podés ponerlos adelante o atrás, igual que nosotros: *te lo voglio dire*,"
   " *voglio dirtelo*.")},
 {"h": "Te ne do un po': con ne",
  "r": ("*Ne* va siempre al final de la pareja: *te ne do un po'*, te doy un poco de eso; *gliene"
   " parlo io*, le hablo yo de eso."),
  "ex": [["Vuoi delle olive? *Te ne* do un po'.", "¿Querés aceitunas? Te doy unas pocas."],
   ["Ad Anna *gliene* parlo io.", "De eso le hablo yo a Ana."],
   ["Di mele, *ce ne* hanno date tre.", "De manzanas, nos dieron tres."],
   ["*Me ne* porti due?", "¿Me traés dos?"]]},

 {"h": "Me lo dica, non dirmelo",
  "r": ("Con *Lei* van adelante y separados, igual que una sola: *me lo dica*, dígamelo; *me la "
   "porti*, tráigamela."),
  "p": [("Con un amigo y con *non*, valen los dos lugares: *non dirmelo* y *non me lo dire*, no me"
    " lo digas.")],
  "ex": [["Signora, *me la* mostri, per favore.", "Señora, muéstremela, por favor."],
   ["Signora, *me la* porti pure.", "Señora, tráigamela nomás."],
   ["Non *dirmelo*!", "¡No me lo digas!"],
   ["Non *me lo* dire!", "¡No me lo digas!"]],
  "warn": "Nosotros decimos «díga**melo**», pegado, y por eso sale *dicamelo*. Con *Lei* no se pega nunca."},

 {"h": "Me lo, glielo: los errores que más salen",
  "r": ("Revisá tres cosas cuando escribas. Es *me lo*, no *mi lo*. Es *glielo*, no *gli lo*. Y "
   "*glielo* va en una sola palabra."),
  "ex": [["Me lo dici? (no «*mi lo*»)", "¿Me lo decís?"],
   ["*Glielo* dico io. (no «*gli lo*»)", "Se lo digo yo."],
   ["*Gliele* ho date. (no «*glie le*»)", "Se las di."]]},

 {"h": "Riesco a dormire, spero di vederti",
  "q": [{"prompt": "«Dejé de fumar.»",
    "stem": "Ho smesso ___ fumare.",
    "answer": "di",
    "options": ["di", "a", "—"],
    "why": "*Smettere di* + infinitivo, igual que «dejar de»."},
   {"prompt": "«No logro entender.»",
    "stem": "Non riesco ___ capire.",
    "answer": "a",
    "options": ["a", "di", "—"],
    "why": "*Riuscire a* + infinitivo, aunque el castellano no ponga nada: *riesco a capire*."}],
  "r": ("Entre dos verbos, el italiano pone a menudo una palabra que nosotros no ponemos: *ho "
   "deciso **di** partire*, decidí irme; *spero **di** vederti*, espero verte."),
  "p": ["Va *di* con los verbos de decidir, esperar, terminar y dejar: *ho smesso **di** fumare*, dejé de fumar.",
    ("Va *a* con los de empezar, seguir y lograr, y ahí a veces ayuda el castellano: "
     "*comincio **a** capire*, empiezo a entender; *riesco **a** dormire*, logro dormir."),
    "Con *volere*, *potere* y *dovere* no va nada, como en castellano: *voglio partire*, quiero irme."],
  "table": {"head": ["Con a", "Con di", "Sin preposición"],
   "rows": [["cominciare a (empezar a)", "finire di (terminar de)", "volere (querer)"],
    ["continuare a (seguir + -ndo)", "smettere di (dejar de)", "potere (poder)"],
    ["riuscire a (lograr)", "cercare di (tratar de)", "dovere (tener que)"],
    ["provare a (intentar)", "decidere di (decidir)", "sapere (saber)"],
    ["imparare a (aprender a)", "ricordarsi di (acordarse de)", "preferire (preferir)"],
    ["aiutare a (ayudar a)", "dimenticarsi di (olvidarse de)", "piacere (gustar)"],
    ["—", "sperare di (esperar)", "—"]]},
  "ex": [["Ho *deciso di* partire.", "Decidí irme."],
   ["Non *riesco a* dormire.", "No logro dormir."],
   ["*Continua a* piovere.", "Sigue lloviendo."],
   ["*Spero di* vederti presto.", "Espero verte pronto."],
   ["*Voglio* partire domani.", "Quiero irme mañana."]],
  "warn": ("«Sigue lloviendo» no se traduce palabra por palabra. En italiano es *continua a "
    "piovere*, como si dijéramos «continúa a llover».")},

 {"h": "Contento di vederti, pronto a partire",
  "q": [{"prompt": "«Estoy contento con el resultado.»",
    "stem": "Sono contento ___ risultato.",
    "answer": "del",
    "options": ["del", "con il", "al"],
    "why": "*Contento* pide *di*, no «con»: *di* + *il* = *del*."},
   {"prompt": "«¿Estás listo para salir?»",
    "stem": "Sei pronto ___ partire?",
    "answer": "a",
    "options": ["a", "di", "da"],
    "why": "Delante de un verbo, *pronto* va con *a*: *pronto a partire*. También se dice *pronto per partire*, pero *di* y *da* no van."}],
  "r": ("Dos se apartan del castellano. «Listo para salir» se dice *pronto **a** partire* "
    "(también existe *pronto **per** partire*). Y «interesado en» es *interessato **a***."),
  "table": {"head": ["Adjetivo", "Ejemplo", "Castellano"],
   "rows": [["contento di", "Sono contento di vederti.", "Me alegra verte."],
    ["stanco di", "Sono stanca di aspettare.", "Estoy cansada de esperar."],
    ["sicuro di", "Sei sicuro di avere ragione?", "¿Estás seguro de tener razón?"],
    ["capace di", "È capace di farlo da solo.", "Es capaz de hacerlo solo."],
    ["pronto a", "Siamo pronti a partire.", "Estamos listos para salir."],
    ["abituato a", "Sono abituata ad alzarmi presto.", "Estoy acostumbrada a levantarme temprano."],
    ["interessato a", "Sono interessato al corso.", "Me interesa el curso."]]},
  "ex": [["Sono *contento di* vederti.", "Me alegra verte."],
   ["Sono *stanca di* aspettare.", "Estoy cansada de esperar."],
   ["Siamo *pronti a* partire.", "Estamos listos para salir."],
   ["Sono *interessato a* questo corso.", "Me interesa este curso."]],
  "warn": ("«Listo para» se dice casi siempre *pronto **a*** delante de un verbo, aunque también "
    "vas a oír *pronto per*. «Interesado **en**» es *interessato **a***.")},
]},

23: {
"intro": ("«Más alto que Luca», «más lindo que cómodo»: para nosotros es siempre «que». El italiano"
   " tiene dos palabras, *di* y *che*, y hay que elegir. También ves «el más alto», "
   "«altísimo» y los que no siguen la regla, como «mejor» y «peor»."),
"parts": [
 {"h": "Comparativos: di o che, igualdad", "blocks": [0, 1],
  "match": r"^(?!.*(superlativ|issimo|más largo|mayor|malísima|máxima|mínima)).*(compar|tan alto|menos|di \+ artículo)"},
 {"h": "Diminutivos y aumentativos", "blocks": [5],
  "match": r"^(?!)", "prefix": ["gr4-23-al-"]},
 {"h": "Superlativos e irregulares", "blocks": [2, 3, 4],
  "match": r"superlativ|issimo|mayor|más"},
],
"blocks": [
 {"h": "Più alto di Luca, più bello che comodo",
  "r": ("Si medís cuánto tienen de algo dos personas o dos cosas, «que» es *di*: *Marco è più "
    "alto **di** Luca*. Si comparás dos cualidades, dos acciones o dos cosas que van con el "
    "mismo verbo, es *che*: *è più bello **che** comodo*, es más lindo que cómodo."),
  "p": [("Una prueba rápida: ¿se mide cuánto tiene cada uno? «Marco es alto, Luca es alto»: *di*. "
     "En «más lindo que cómodo» se comparan dos cualidades: *che*. En «tomo más café que té» "
     "el café y el té son las dos cosas que tomo: *che*. "),
    " Con un número también va *di*: *più di venti*. Se pega al artículo: *più bella **della** sorella*."],
  "table": {"head": ["Se usa", "Cuándo", "Ejemplo"],
   "rows": [["di", "ante sustantivo o pronombre", "Marco è più alto di Luca."],
    ["di", "ante número", "Ho più di venti libri."],
    ["che", "entre dos adjetivos", "È più simpatico che bello."],
    ["che", "entre dos verbos", "È più facile dire che fare."],
    ["che", "ante preposición", "Vado più a Roma che a Milano."],
    ["che", "dos sustantivos, mismo verbo", "Bevo più caffè che tè."]]},
  "ex": [["Anna è più giovane *di* me.", "Ana es más joven que yo."],
   ["Ho più *di* venti libri.", "Tengo más de veinte libros."],
   ["Studiare è meno noioso *che* lavorare.", "Estudiar es menos aburrido que trabajar."],
   ["Mi piace più il mare *che* la montagna.", "Me gusta más el mar que la montaña."],
   ["Beatrice è più bella *della* sorella.", "Beatrice es más linda que la hermana."]],
  "more": [("La idea de fondo: *di* compara dos elementos distintos respecto de UNA misma cualidad "
    "(Marco y Luca, respecto de la altura). *che* compara dos cualidades, dos acciones o dos "
    "cantidades del mismo elemento."),
   ("*di* se une al artículo: *più bella della sorella*, *più grande del Pantheon*. Ante una "
    "frase con verbo, *di quel che* o *di quanto*: *è più intelligente di quel che credevo* "
    "(de lo que yo creía); *più lungo del previsto* (de lo previsto).")]},

 {"h": "Alto come Luca: igual",
  "r": ("«Tan alto como» es *alto come*, y no hace falta decir «tan»: *Marco è alto come Luca*. "
   "También podés usar *quanto*, *alto quanto Luca*."),
  "p": [("Para cantidades, *tanti… quanti*: *ho tanti libri quanti quaderni*, tengo tantos libros "
    "como cuadernos.")],
  "ex": [["Marco è alto *come* Luca.", "Marco es tan alto como Luca."],
   ["Marco è *tanto* alto *quanto* Luca.", "Marco es tan alto como Luca."],
   ["Ho *tanti* libri *quanti* quaderni.", "Tengo tantos libros como cuadernos."],
   ["Marco è *così* buono *come* suo nonno.", "Marco es tan bueno como su abuelo."]]},

 {"h": "Il più alto della classe: el más",
  "r": ("«El más alto de la clase» se arma igual que en castellano: *il più alto della classe*, "
   "*la città più bella d'Italia*."),
  "ex": [["È la città *più bella* d'Italia.", "Es la ciudad más linda de Italia."],
   ["È il ragazzo *più alto* della classe.", "Es el chico más alto de la clase."],
   ["È *il più* bravo di tutti.", "Es el más hábil de todos."]],
  "warn": ("El artículo va una sola vez. Es *la città più bella*, y no *la città la più bella*, como"
   " en francés."),
  "more": [("Detrás de un superlativo relativo, el italiano culto pide congiuntivo («la cosa más "
    "linda que haya visto»). Lo vas a ver más adelante, cuando llegue el congiuntivo.")]},

 {"h": "Bellissimo: lindísimo",
  "r": ("Nuestro «-ísimo» es *-issimo*: *bellissimo*, *stanchissima*. Cambia como cualquier "
   "adjetivo. También podés decir *molto bello*."),
  "p": ["Se usa mucho más que en castellano, y no suena exagerado."],
  "ex": [["Sono *stanchissimo*.", "Estoy cansadísimo."],
   ["È *bravissima*.", "Es buenísima (en lo que hace)."],
   ["Le case sono *molto belle*.", "Las casas son muy lindas."]],
  "more": [("En el habla, *stra-* y *super-* hacen de «re» o «súper»: *strapieno* (lleno hasta el "
    "tope), *straricco*, *superveloce*. *arci-* es más culto: *arcistufo* (hartísimo), "
    "*arcinoto* (conocidísimo). Repetir la palabra también intensifica: *piano piano* "
    "(despacito), *buono buono* (bien portadito).")]},

 {"h": "Migliore, meglio; peggiore, peggio",
  "r": ("«Mejor» son dos palabras. Si acompaña a una cosa, *migliore*: *un film migliore*, *il "
   "mio migliore amico*. Si dice cómo se hace algo, *meglio*: *canta meglio di me*."),
  "p": [("Con «peor» es lo mismo: *peggiore* y *peggio*. Para no dudar, probá cambiar «mejor» por "
    "«más bien». Si suena posible, *meglio*. Si tiene que ser «más bueno», *migliore*.")],
  "table": {"head": ["Adjetivo", "Comparativo", "Superlativo rel.", "Superl. abs."],
   "rows": [["buono (bueno: mejor)", "migliore", "il migliore", "ottimo"],
    ["cattivo (malo: peor)", "peggiore", "il peggiore", "pessimo"],
    ["grande (grande: mayor)", "maggiore", "il maggiore", "massimo"],
    ["piccolo (chico: menor)", "minore", "il minore", "minimo"],
    ["bene (bien: mejor)", "meglio", "—", "benissimo"],
    ["male (mal: peor)", "peggio", "—", "malissimo"]]},
  "ex": [["È il mio *migliore* amico.", "Es mi mejor amigo."],
   ["Canta *meglio* di me.", "Canta mejor que yo."],
   ["Oggi sto *peggio*.", "Hoy estoy peor."]],
  "more": [("Con hermanos, *maggiore / minore* = mayor / menor: *mio fratello maggiore*. *è meglio* +"
    " infinitivo = es mejor: *è meglio non farlo*. «Lo más / lo menos posible»: *il più "
    "possibile*, *il meno possibile*. Y nunca «più meglio»: *meglio* ya es comparativo.")]},

 {"h": "Gattino, casetta, librone, tempaccio",
  "q": [{"prompt": "«¡Qué día de porquería!»",
    "stem": "Che ___!",
    "answer": "giornataccia",
    "options": ["giornataccia", "giornatina", "giornatona"],
    "why": "*-accio* es lo malo o feo. *-ina* achica y *-ona* agranda."},
   {"prompt": "La puerta grande de un edificio:",
    "stem": "il ___",
    "answer": "portone",
    "options": ["portone", "porticina", "portoncino"],
    "why": "*-one* agranda y vuelve masculina la palabra: *la porta*, *il portone*."}],
  "r": ("Cuatro finales cambian el tamaño o la opinión: *-ino* y *-etto* achican, *gattino* "
   "(gatito), *casetta* (casita); *-one* agranda, *librone*; *-accio* se queja, *tempaccio*,"
   " tiempo horrible."),
  "p": [("En castellano le ponemos «-ito» a todo. En italiano no todas las palabras lo aceptan, "
    "así que usá las que ya escuchaste.")],
  "table": {"head": ["Base", "Alterado", "Castellano"],
   "rows": [["gatto", "gattino", "gatito"],
    ["casa", "casetta", "casita"],
    ["attimo", "attimino", "un segundito"],
    ["libro", "librone", "libro enorme"],
    ["porta", "il portone", "portón (pasa a masculino)"],
    ["parola", "parolaccia", "mala palabra"],
    ["tempo", "tempaccio", "tiempo horrible"]]},
  "ex": [["Abbiamo un *gattino*.", "Tenemos un gatito."],
   ["Vivono in una *casetta* al mare.", "Viven en una casita en la playa."],
   ["È un *librone* di mille pagine.", "Es un libro enorme de mil páginas."],
   ["Che *tempaccio*!", "¡Qué tiempo horrible!"]],
  "warn": "*Casino* no es una casita. Es un lío, y suena fuerte."},
]},

24: {
"intro": ("«Quiero que **vengas**», «espero que **sea** cierto»: esa forma del verbo existe también"
   " en italiano y se llama *congiuntivo*. Esta semana aprendés solamente a armarla. Cuándo "
   "se usa, que es donde el castellano nos hace tropezar, lo ves en la próxima."),
"parts": [
 {"h": "Cómo se arma el congiuntivo", "blocks": [0, 1, 2, 5],
  "match": r"^(?!.*(irregular|prefieren|registro cuidado)).*(congiuntivo|subjuntivo)"},
 {"h": "Irregulares y usos", "blocks": [3, 4, 6],
  "match": r"irregular|prefieren"},
],
"blocks": [
 {"h": "Vengo, venga: cómo se arma",
  "r": ("Tomá la forma de *io*, sacale la *-o* y poné la vocal cruzada. Los verbos en *-are* "
    "terminan en *-i*: *parlo*, *che parli*. Los demás, en *-a*: *prendo*, *che prenda*; "
    "*vengo*, *che venga*. Ojo con *andare* y *fare*, que van en *-a*: *che vada*, *che "
    "faccia*."),
  "p": [("Como sale de *io*, casi todos los irregulares se arman solos: *faccio*, *faccia*; "
     "*dico*, *dica*. Es lo mismo que «digo», «diga».")],
  "table": {"head": ["", "-are (parlare)", "-ere (prendere)", "-ire (dormire)", "-isc (finire)"],
   "rows": [["io", "parli", "prenda", "dorma", "finisca"],
    ["tu", "parli", "prenda", "dorma", "finisca"],
    ["lui/lei", "parli", "prenda", "dorma", "finisca"],
    ["noi", "parliamo", "prendiamo", "dormiamo", "finiamo"],
    ["voi", "parliate", "prendiate", "dormiate", "finiate"],
    ["loro", "parlino", "prendano", "dormano", "finiscano"]]},
  "ex": [["Spero che *venga* anche Marco.", "Espero que venga también Marco."],
   ["Voglio che tu *faccia* i compiti.", "Quiero que hagas la tarea."],
   ["Spero che *finiscano* presto.", "Espero que terminen pronto."]],
  "more": [("El mismo mecanismo, con otros irregulares del presente: *esco → esca*, *dico → dica*, "
    "*bevo → beva*, *rimango → rimanga*, *scelgo → scelga*. Los verbos en *-isc* (*finire*) "
    "conservan el *-isc-* en el singular y en *loro*, igual que en el presente."),
   ("La ortografía de siempre: *pagare → paghi*, *cercare → cerchi* (con h); *cominciare → "
    "cominci*, *mangiare → mangi* (una sola i). Y las familias siguen a su verbo: *tengo → "
    "tenga* (y *contenga*), *riesco → riesca*, *produco → produca*, *propongo → proponga*.")]},

 {"h": "Che io venga, che tu venga: decí quién",
  "r": ("Con *io*, *tu* y *lui* la forma es la misma, *venga*. Si no se entiende de quién hablás,"
   " decilo: *penso che **lui** venga*, *vuole che **io** parta*."),
  "ex": [["Credo che *tu abbia* ragione.", "Creo que tenés razón."],
   ["Penso che *lui venga*.", "Creo que viene él."],
   ["Vuole che *io parta*.", "Quiere que yo me vaya."]],
  "warn": ("En castellano «vengas» ya dice que sos vos, y por eso uno se olvida. En italiano, *che "
   "venga* puede ser cualquiera de los tres.")},

 {"h": "Che parli, y no «che parle»",
  "r": ("Con los verbos en *-ere* y en *-ire* el castellano ayuda: «que tome», «que duerma», *che"
   " dorma*. Con los que terminan en *-are* no: decimos «que habl**e**», y en italiano es "
   "*che parl**i***."),
  "p": ["Cuando dudes, acordate de que esa *e* no aparece nunca."],
  "ex": [["Credo che lui *parli* bene.", "Creo que él habla bien."],
   ["Credo che lui *prenda* il treno.", "Creo que toma el tren."],
   ["Spero che tu *dorma* bene.", "Espero que duermas bien."],
   ["Spero che *arrivino* presto.", "Espero que lleguen pronto."]],
  "warn": ("El otro error es dejar el verbo como estaba: *credo che parla*. Se entiende, pero le "
   "falta el cambio.")},

 {"h": "Sia, abbia, vada: los irregulares",
  "r": ("Estos no salen de *io* y hay que aprenderlos: *sia* (sea), *abbia* (tenga), *sappia* "
    "(sepa), *dia* (dé), *stia* (esté) y *debba* (deba). La mayoría de los otros sí: *vado*, "
    "*vada*; *posso*, *possa*."),
  "p": [("Con *noi* no hay nada nuevo, es igual que siempre: *che andiamo*. Con *voi* cambia el "
    "final, *-iate*: *che andiate*.")],
  "table": {"head": ["Verbo", "io/tu/lui", "noi", "voi", "loro"],
   "rows": [["essere", "sia", "siamo", "siate", "siano"],
    ["avere", "abbia", "abbiamo", "abbiate", "abbiano"],
    ["andare", "vada", "andiamo", "andiate", "vadano"],
    ["fare", "faccia", "facciamo", "facciate", "facciano"],
    ["dare", "dia", "diamo", "diate", "diano"],
    ["stare", "stia", "stiamo", "stiate", "stiano"],
    ["potere", "possa", "possiamo", "possiate", "possano"],
    ["volere", "voglia", "vogliamo", "vogliate", "vogliano"],
    ["dovere", "debba", "dobbiamo", "dobbiate", "debbano"],
    ["sapere", "sappia", "sappiamo", "sappiate", "sappiano"],
    ["venire", "venga", "veniamo", "veniate", "vengano"],
    ["uscire", "esca", "usciamo", "usciate", "escano"],
    ["dire", "dica", "diciamo", "diciate", "dicano"],
    ["bere", "beva", "beviamo", "beviate", "bevano"],
    ["scegliere", "scelga", "scegliamo", "scegliate", "scelgano"],
    ["rimanere", "rimanga", "rimaniamo", "rimaniate", "rimangano"]]},
  "ex": [["Spero che *sia* vero.", "Espero que sea verdad."],
   ["Spero che tu *stia* bene.", "Espero que estés bien."],
   ["Credo che *vada* a Roma.", "Creo que va a Roma."],
   ["Spero che *possano* venire.", "Espero que puedan venir."]]},

 {"h": "Scusi, senta: ya lo venías usando",
  "r": ("Lo usás desde la semana 12. *Scusi!*, *senta!*, *venga!* son la misma forma: «que usted "
   "disculpe», «que usted venga»."),
  "ex": [["*Scusi*, dov'è la stazione?", "Disculpe, ¿dónde está la estación?"],
   ["Mi *dica*!", "¡Dígame!"],
   ["*Prenda* pure!", "¡Tome nomás! (usted)"],
   ["Si *accomodi*!", "¡Pase! / ¡Siéntese!"]]},

 {"h": "Che paghi, che mangi: que suene igual",
  "r": ("Pasa lo mismo que en el presente. *Pagare* y *cercare* ponen una *h*: *che paghi*, *che "
   "cerchi*. *Mangiare* y *cominciare* no repiten la *i*: *che mangi*."),
  "table": {"head": ["Infinitivo", "io/tu/lui", "noi", "loro"],
   "rows": [["cercare", "cerchi", "cerchiamo", "cerchino"],
    ["pagare", "paghi", "paghiamo", "paghino"],
    ["cominciare", "cominci", "cominciamo", "comincino"],
    ["mangiare", "mangi", "mangiamo", "mangino"],
    ["studiare", "studi", "studiamo", "studino"]]},
  "ex": [["Spero che tu *paghi* con la carta.", "Espero que pagues con tarjeta."],
   ["Credo che *cerchino* un'altra casa.", "Creo que buscan otra casa."],
   ["Voglio che *mangi* qualcosa.", "Quiero que coma algo."]]},

 {"h": "Spero che, voglio che, credo che",
  "r": ("Para practicar, por ahora alcanza con cuatro comienzos que piden esta forma del verbo: *spero che*"
   " (espero que), *voglio che* (quiero que), *credo che* (creo que) y *è meglio che* (es "
   "mejor que)."),
  "table": {"head": ["Señal", "Ejemplo"],
   "rows": [["spero che", "Spero che tu *stia* meglio."],
    ["voglio che", "Voglio che *vengano* anche loro."],
    ["credo che", "Credo che *abbia* ragione."],
    ["è meglio che", "È meglio che *paghi* tu."]]},
  "ex": [["Spero che *finisca* presto.", "Espero que termine pronto."],
   ["È meglio che *tu esca* prima.", "Es mejor que salgas antes."]]},
]},

25: {
"intro": ("Ya sabés armar *che venga* y *che sia*. Falta saber cuándo. Casi siempre coincide con el"
   " castellano, «quiero que vengas». La gran diferencia es una sola: nosotros decimos «creo"
   " que **es** tarde», y el italiano, *credo che **sia** tardi*."),
"blocks": [
 {"h": "Un hecho o algo que pasa por la cabeza",
  "r": ("El verbo cambia cuando lo que decís no es un hecho sino algo que querés, dudás, sentís u"
   " opinás: *voglio che tu venga*, *dubito che venga*, *ho paura che sia tardi*."),
  "p": [("En casi todos esos casos el castellano hace lo mismo, así que podés confiar en lo que te"
    " sale. La excepción son las opiniones, y tiene su propia pantalla.")],
  "table": {"head": ["Categoría", "Verbos", "Ejemplo"],
   "rows": [["opinión",
     ("credere (creer), pensare, ritenere (considerar), immaginare, mi sembra (me parece), ho "
      "l'impressione"),
     "Credo che sia tardi. (Creo que es tarde.)"],
    ["duda", "dubitare (dudar), non sapere se, non è detto (no es seguro)", "Dubito che venga. (Dudo que venga.)"],
    ["deseo/voluntad",
     "volere, desiderare, preferire, sperare (esperar), lasciare, permettere",
     "Voglio che tu venga. (Quiero que vengas.)"],
    ["emoción",
     "essere contento, temere (temer), avere paura, mi dispiace, mi fa piacere, che peccato",
     "Sono contento che tu stia bene. (Me alegra que estés bien.)"],
    ["espera", "aspettare che (esperar a que)", "Aspetto che finisca. (Espero a que termine.)"],
    ["impersonales",
     ("è necessario, è possibile, è difficile (es poco probable), bisogna (hace falta), può "
      "darsi (puede ser)"),
     "È possibile che piova. (Puede que llueva.)"]]},
  "ex": [["Spero che tu *stia* bene.", "Espero que estés bien."],
   ["Voglio che tu *venga*.", "Quiero que vengas."],
   ["Ho paura che *sia* tardi.", "Tengo miedo de que sea tarde."],
   ["È possibile che *piova*.", "Puede que llueva."]]},

 {"h": "Credo che sia: creo que es",
  "q": [{"prompt": "¿Cuál está bien? «Creo que tiene razón.»",
    "answer": "Credo che abbia ragione.",
    "options": ["Credo che abbia ragione.", "Credo che ha ragione.", "Credo che avrà ragione."],
    "why": "*Credo che* es una opinión: congiuntivo, *abbia*. *Ha* lo daría por hecho."},
   {"prompt": "Elegí la que va",
    "stem": "Penso che ___ una buona idea.",
    "answer": "sia",
    "options": ["sia", "è", "siano"],
    "why": "*Penso che* pide congiuntivo, y *una buona idea* es una sola: *sia*."},
   {"prompt": "Elegí la que va",
    "stem": "Mi sembra che Marco ___ stanco.",
    "answer": "sia",
    "options": ["sia", "è", "sta"],
    "why": "*Mi sembra che* pide congiuntivo, y los estados van con *essere*: *sia stanco*."}],
  "r": ("Acá el castellano engaña. Nosotros decimos «creo que **es** tarde». En italiano una "
   "opinión no es un hecho, y el verbo cambia: *credo che **sia** tardi*."),
  "p": [("Pasa con *credo*, *penso*, *mi sembra* (me parece) e *immagino*. Son verbos que usás "
    "todo el día, así que vale la pena practicarlos hasta que salgan solos.")],
  "ex": [["Credo che *abbia* ragione.", "Creo que tiene razón."],
   ["Penso che *sia* una buona idea.", "Pienso que es una buena idea."],
   ["Mi sembra che *sia* in ritardo.", "Me parece que está atrasado."],
   ["Immagino che tu *sia* stanco.", "Imagino que estás cansado."]],
  "warn": "Al hablar, muchos italianos dicen *credo che è*. Al escribir, queda mal."},

 {"h": "Adelanto: opinar sobre el pasado",
  "q": [{"prompt": "«Creo que ya se fue.»",
    "stem": "Credo che ___ già partito.",
    "answer": "sia",
    "options": ["sia", "è", "abbia"],
    "why": "*Partire* va con *essere*, y *credo che* lo quiere en congiuntivo: *sia partito*."}],
  "r": ("Para opinar sobre algo que ya pasó, cambiás solo la primera pieza: *è andato a casa* da "
   "*credo che **sia** andato a casa*, creo que se fue; *ha capito* da *penso che **abbia** "
   "capito*."),
  "ex": [["Credo che *sia andato* a casa.", "Creo que se fue a casa."],
   ["Penso che *abbia capito*.", "Creo que entendió."],
   ["Spero che *siano arrivati* bene.", "Espero que hayan llegado bien."],
   ["Mi sembra che *abbiano* già *mangiato*.", "Me parece que ya comieron."]]},

 {"h": "So che è tardi: cuando es un hecho",
  "q": [{"prompt": "¿Cuál está bien? «Es verdad que tiene razón.»",
    "answer": "È vero che ha ragione.",
    "options": ["È vero che ha ragione.", "È vero che abbia ragione.", "È vero che avesse ragione."],
    "why": "*È vero che* da algo por hecho: indicativo. El congiuntivo es para opinar o dudar."},
   {"prompt": "Elegí la que va",
    "stem": "So che ___ tardi.",
    "answer": "è",
    "options": ["è", "sia", "fosse"],
    "why": "*So che*: lo sabés, es un hecho. Indicativo, *è*."},
   {"prompt": "Elegí la que va",
    "stem": "Secondo me, ___ una buona idea.",
    "answer": "è",
    "options": ["è", "sia", "che sia"],
    "why": "*Secondo me* no lleva *che*, así que no pide congiuntivo: *è*."}],
  "r": ("Si lo contás como un dato, el verbo queda como siempre: *so che è tardi*, sé que es "
   "tarde; *vedo che sei stanco*, *è vero che ha ragione*."),
  "p": [("También después de *secondo me*, aunque sea una opinión: *secondo me è una buona idea*. "
    "No hay un *che*, así que no hay nada que cambiar. Es la manera más fácil de opinar sin "
    "pensar en el verbo.")],
  "ex": [["*So che è* tardi.", "Sé que es tarde."],
   ["*È vero che ha* ragione.", "Es verdad que tiene razón."],
   ["*Vedo che sei* stanco.", "Veo que estás cansado."],
   ["*Secondo me, è* una buona idea.", "Para mí, es una buena idea."]],
  "more": [("Otros que presentan hechos y van con indicativo: *è certo che*, *è chiaro che*, *dico "
    "che*, *sono sicuro che*.")]},

 {"h": "Credo di avere ragione: el mismo que piensa",
  "q": [{"prompt": "¿Cuál está bien? «Creo que tengo razón.»",
    "answer": "Credo di avere ragione.",
    "options": ["Credo di avere ragione.", "Credo che io abbia ragione.", "Credo avere ragione."],
    "why": "El que cree y el que tiene razón es el mismo: *di* + infinitivo, *credo di avere*."},
   {"prompt": "¿Cuál está bien? «Quiero irme mañana.»",
    "answer": "Voglio partire domani.",
    "options": ["Voglio partire domani.", "Voglio di partire domani.", "Voglio che parta domani."],
    "why": "El que quiere y el que se va es el mismo: infinitivo, y *volere* va sin *di*."},
   {"prompt": "«Espero llegar a tiempo.» (yo)",
    "stem": "Spero ___ in tempo.",
    "answer": "di arrivare",
    "options": ["di arrivare", "che arrivi", "arrivare"],
    "why": "Mismo sujeto en los dos: *spero di* + infinitivo."}],
  "r": ("Si el que piensa y el que hace son la misma persona, no va *che*. Va *di* y el verbo sin"
   " cambiar: *credo **di avere** ragione*, creo que tengo razón; *spero **di arrivare** in "
   "tempo*."),
  "p": ["Con *volere* y *preferire* ni siquiera va *di*, igual que en castellano: *voglio partire*."],
  "ex": [["Credo *di avere* ragione.", "Creo que tengo razón. (mismo sujeto)"],
   ["Spero *di arrivare* in tempo.", "Espero llegar a tiempo."],
   ["Voglio *partire* domani.", "Quiero irme mañana. (sin di)"],
   ["Voglio che tu *parta* domani.", "Quiero que te vayas mañana."]],
  "warn": "*Credo che ho ragione* sale solo, porque es palabra por palabra lo que decimos nosotros."},
 {"h": "Benché, prima che, a meno che",
  "qq": [{"prompt": "Elegí la que va",
    "stem": "Ti chiamo prima che tu ___.",
    "answer": "parta",
    "options": ["parta", "parti", "partire"],
    "why": "*Prima che* pide siempre congiuntivo. *Partire* solo iría con *prima di*."},
   {"prompt": "Elegí la que va",
    "stem": "Anche se ___, esco.",
    "answer": "piove",
    "options": ["piove", "piova", "piovere"],
    "why": "*Anche se* va con indicativo: *piove*. El que pide congiuntivo es *benché*."},
   {"prompt": "Elegí la que va",
    "stem": "Esco, benché ___ freddo.",
    "answer": "faccia",
    "options": ["faccia", "fa", "fare"],
    "why": "*Benché* pide siempre congiuntivo: *faccia*. Con *anche se* iría *fa*."}],
  "r": ("Algunas palabras que unen dos frases piden siempre el congiuntivo. Son *prima che* "
    "(antes de que), *senza che* (sin que), *a meno che* (a menos que) y *purché* (con tal "
    "de que): *prima che **sia** tardi*, antes de que sea tarde."),
  "p": ["En esas el castellano hace lo mismo: decís «antes de que **sea**», no «antes de que **es**».",
    ("La que engaña es *benché*, «aunque». Pide el congiuntivo también cuando contás un "
     "hecho: *benché **sia** stanco, lavora*, aunque **está** cansado, trabaja.")],
  "table": {"head": ["Conjunción", "Significa", "Ejemplo"],
   "rows": [["benché / sebbene", "aunque", "Esco, benché piova."],
    ["affinché", "para que", "Te lo dico affinché tu capisca."],
    ["perché + congiuntivo", "para que (con indicativo: porque)", "Te lo dico perché tu capisca."],
    ["purché", "con tal de que", "Vengo purché ci sia posto."],
    ["prima che", "antes de que", "Parto prima che sia buio."],
    ["senza che", "sin que", "Esce senza che nessuno lo veda."],
    ["a meno che (non)", "a menos que", "Vengo, a meno che non piova."]]},
  "ex": [["*Benché sia* stanco, lavora.", "Aunque está cansado, trabaja."],
   ["Te lo ripeto *affinché tu capisca*.", "Te lo repito para que entiendas."],
   ["Ti presto l'auto *purché tu la usi* con cura.", "Te presto el auto con tal de que lo uses con cuidado."],
   ["Chiamami *prima che sia* tardi.", "Llamame antes de que sea tarde."]],
  "warn": ("*Anche se* también es «aunque», y hace lo contrario: si contás un hecho, el verbo queda "
    "como siempre. *Anche se **è** stanco, lavora*."),
  "more": ["Tras *a meno che*, el *non* no niega: *a meno che non piova*.",
   ("*perché* tiene dos caras y el modo decide: *te lo ripeto perché non capisci* (porque no "
    "entendés: causa, indicativo) / *te lo ripeto perché tu capisca* (para que entiendas: "
    "fin, congiuntivo).")]},


 {"h": "Non dico che sia: cuando negás",
  "r": ("*Dico che è stanco* cuenta un hecho. Si lo negás, deja de serlo y el verbo cambia: *non "
   "dico che **sia** stanco*, no digo que esté cansado. En castellano pasa igual."),
  "ex": [["Dico che *è* stanco.", "Digo que está cansado."],
   ["*Non dico che sia* stanco.", "No digo que esté cansado."],
   ["*Non penso che* tu *abbia* torto.", "No creo que te equivoques."],
   ["Non so se *viene*.", "No sé si viene."]],
  "warn": ("Con *non so se*, no sé si, al hablar no cambia: *non so se viene*. Al escribir vas a ver"
   " también *non so se venga*.")},

 {"h": "Cerco un posto che sia tranquillo",
  "r": ("Si buscás algo que no sabés si existe, cambia, como en castellano: *cerco un ristorante "
   "che **serva** cucina vegana*. Si ya lo conocés, no: *conosco un ristorante che **serve**"
   " cucina vegana*."),
  "ex": [["Cerco un ristorante che *serva* cucina vegana.", "Busco un restaurante que sirva cocina vegana."],
   ["Conosco un ristorante che *serve* cucina vegana.", "Conozco un restaurante que sirve cocina vegana."],
   ["È la persona più simpatica che *io conosca*.", "Es la persona más simpática que conozco."],
   ["Chiunque *venga* è benvenuto.", "Quien venga es bienvenido."]],
  "warn": ("Una diferencia. Nosotros decimos «la más linda que **vi**», y el italiano escrito, *la "
   "più bella che **abbia** mai visto*.")},

 {"h": "Opinar y matizar sin imponer",
  "r": ("Para dar tu opinión sin que suene a orden, presentala como tuya: *secondo me è troppo "
   "caro*, para mí es demasiado caro; *mi sembra che sia una buona idea*."),
  "p": ["Para no estar de acuerdo, primero reconocé algo del otro: *capisco, però…*, entiendo, pero…"],
  "ex": [["*Secondo me* è troppo caro.", "Para mí es demasiado caro."],
   ["*Mi sembra che* sia una buona idea.", "Me parece que es una buena idea."],
   ["*Mi sa che* ha ragione lei.", "Me da que tiene razón ella."],
   ["*Non so se* sia la soluzione giusta.", "No sé si es la solución correcta."]],
  "warn": "*Hai torto*, estás equivocado, cierra la charla.",
  "tip": ("Entre amigos se oye mucho *mi sa che*, «me da que», y ahí el verbo no cambia: *mi sa che"
   " ha ragione lei*."),
  "more": [("Pasarse de matices también confunde: *forse, non so, magari, può darsi…* todo junto "
    "parece que no tenés opinión. Uno o dos alcanzan.")]},
]},

26: {
"intro": ("Cierre de la segunda estación, sin teoría nueva. Repasás los tiempos que ya sabés, las "
   "palabritas como *glielo* y *ne*, y el congiuntivo. Si algo no te suena, volvé a su "
   "semana antes de entrar al examen."),
"parts": [
 {"h": "Repaso: los tiempos del pasado y del futuro", "blocks": [0, 1, 2, 3],
  "match": r"^(?!.*piac).*(futuro|condicional|condizionale|imperfetto|passato|trapassato|tiempo|auxiliar|reflexivo)"},
 {"h": "Repaso: pronombres combinados, ne, ci y congiuntivo", "blocks": [4, 5],
  "match": r"^(?!.*piac).*(pronombre|combinad|«ne»|\bne\b|\bci\b|congiuntivo|subjuntivo|posesiv|indefinid)"},
 {"h": "Repaso: trampas de los verbos y de la frase", "blocks": [6, 7],
  "match": r"\S"},
 {"h": "Las tres Italias", "blocks": [8],
  "match": r"^(?!)"},
],
"blocks": [
 {"h": "El mapa de los tiempos",
  "r": ("Todos los tiempos se arman de una de estas dos maneras. O le cambiás el final al verbo, "
   "*lavoro*, *lavoravo*, *lavorerò*. O usás dos piezas, *avere* o *essere* y el verbo, *ho "
   "lavorato*, *avevo lavorato*."),
  "table": {"head": ["Tiempo", "Se forma", "Sirve para", "Ejemplo"],
   "rows": [["presente", "raíz + terminación", "ahora, habitual, futuro cercano", "lavoro (trabajo)"],
    ["passato prossimo", "avere/essere + participio", "hecho pasado y terminado", "ho lavorato (trabajé)"],
    ["imperfetto", "raíz + -avo/-evo/-ivo", "fondo, costumbre, descripción", "lavoravo (trabajaba)"],
    ["trapassato prossimo", "avevo/ero + participio", "pasado anterior a otro pasado", "avevo lavorato (había trabajado)"],
    ["futuro semplice", "raíz de futuro + -ò, -ai, -à", "porvenir y suposición", "lavorerò (voy a trabajar)"],
    ["futuro anteriore", "avrò/sarò + participio", "terminado antes de un futuro", "avrò lavorato (habré trabajado)"],
    ["condizionale", "raíz de futuro + -ei, -esti, -ebbe", "cortesía, deseo, noticia no confirmada", "lavorerei (trabajaría)"]]},
  "ex": [["Ieri *ho lavorato* tanto.", "Ayer trabajé mucho."],
   ["Da ragazzo *lavoravo* in un bar.", "De joven trabajaba en un bar."],
   ["Domani *lavorerò* da casa.", "Mañana voy a trabajar desde casa."],
   ["*Lavorerei* volentieri con te.", "Trabajaría con gusto con vos."]]},

 {"h": "El trapassato prossimo (repaso de la semana 16)",
  "r": ("*Avevo* o *ero* y el verbo, para lo que ya había pasado antes de otra cosa: *quando sono"
   " arrivato, il film era già cominciato*."),
  "ex": [["*Avevo* già *mangiato*.", "Ya había comido."],
   ["Non *avevo* mai *visto* Roma.", "Nunca había visto Roma."],
   ["Quando sono arrivato, il film *era* già *cominciato*.", "Cuando llegué, la película ya había empezado."]],
  "warn": ("Al hablar decimos «cuando llegué, la película ya empezó». En italiano, el hecho anterior"
   " va en trapassato: *era già cominciato*.")},

 {"h": "Ho o sono: repaso",
  "r": ("Va *sono* si la persona terminó en otro lugar o en otro estado: *sono uscito*, *sono "
    "diventato papà*. También si el verbo lleva *mi*, *ti*, *si*, y con *piacere* y su familia. "
    "Para casi todo lo demás, *ho*."),
  "p": ["También va *sono* con estar o quedarse, *sono stato*, *sono rimasto*, y con lo que pasa solo: *è successo*.",
        "*Camminare*, *viaggiare* y *nuotare* son de moverse, pero cuentan la actividad y van con *ho*."],
  "ex": [["Anna *è uscita* presto.", "Ana salió temprano."],
   ["*Sono diventato* papà.", "Me convertí en papá."],
   ["*Ho camminato* tanto.", "Caminé mucho."],
   ["Mi *è piaciuta* la cena.", "Me gustó la cena."]],
  "warn": "Con *ho*, el final cambia si delante hay *lo, la, li, le* o *ne*: *le ho vist**e***.",
  "more": [("Con *essere*, el participio concuerda con el sujeto: *Anna è uscita*, *i ragazzi sono "
    "arrivati*. También van con *essere* los verbos con *mi, ti, si* (*mi sono accorto*) y los "
    "impersonales (*è successo*).")]},

 {"h": "Raíces de futuro y condizionale",
  "r": ("El futuro y el condizionale empiezan igual, así que se aprenden juntos: *sarò*, *sarei*;"
   " *vorrò*, *vorrei*; *dovrò*, *dovrei*."),
  "table": {"head": ["Verbo", "Raíz", "Verbo", "Raíz"],
   "rows": [["essere", "sar-", "avere", "avr-"],
    ["andare", "andr-", "potere", "potr-"],
    ["volere", "vorr-", "venire", "verr-"],
    ["dovere", "dovr-", "sapere", "sapr-"],
    ["vedere", "vedr-", "rimanere", "rimarr-"],
    ["tenere", "terr-", "bere", "berr-"],
    ["fare", "far-", "dare", "dar-"]]},
  "ex": [["*Verrò* alla festa.", "Voy a ir a la fiesta."],
   ["*Verrei*, ma non posso.", "Iría, pero no puedo."],
   ["Domani *dovrò* lavorare.", "Mañana voy a tener que trabajar."],
   ["*Dovresti* riposarti.", "Deberías descansar."]]},

 {"h": "Pronombres combinados, ne y ci",
  "r": ("Cuando van dos juntas, *mi* se vuelve *me*: *me lo dai?* «Se lo» es *glielo*. *Ne* es "
   "«de eso» o la cantidad, *ne ho tre*. *Ci* es «ahí» o «en eso», *ci vado*, *ci penso*."),
  "ex": [["*Me lo* dai?", "¿Me lo das?"],
   ["*Glielo* dico io.", "Se lo digo yo."],
   ["Quanti libri hai? *Ne* ho tre.", "¿Cuántos libros tenés? Tengo tres."],
   ["Vai a Roma? Sì, *ci* vado domani.", "¿Vas a Roma? Sí, voy mañana."]]},

 {"h": "Congiuntivo presente",
  "r": ("Después de *voglio che*, *spero che*, *credo che* y *penso che*, el verbo cambia: *penso"
   " che **sia** tardi*. Después de *so che* o *vedo che* no, porque es un hecho: *so che "
   "**è** tardi*."),
  "table": {"head": ["", "parlare", "prendere", "essere", "avere"],
   "rows": [["io/tu/lui", "parli", "prenda", "sia", "abbia"],
    ["noi", "parliamo", "prendiamo", "siamo", "abbiamo"],
    ["voi", "parliate", "prendiate", "siate", "abbiate"],
    ["loro", "parlino", "prendano", "siano", "abbiano"]]},
  "ex": [["Penso che *sia* tardi.", "Creo que es tarde."],
   ["Voglio che tu *venga*.", "Quiero que vengas."],
   ["So che *è* tardi.", "Sé que es tarde. (dato: indicativo)"]],
  "warn": ("*Credo che sia tardi*. Al escribir, no «credo che è tardi». Con *credo*, *penso* y *spero*, si el que piensa es el mismo que hace, va *di* y el verbo sin cambiar: *credo di avere ragione*. Con *voglio* no va *di*: *voglio venire*.")},

 {"h": "Tres errores con los verbos",
  "r": ("Tres cosas para revisar. Es *mi **sono** lavato*, nunca con *ho*. *Parleremo* es "
    "«hablaremos» y *parleremmo*, «hablaríamos». Y donde decimos «cuando llegues», con algo "
    "que todavía no pasó, va futuro: *quando arriverai*."),
  "ex": [["Stamattina *mi sono alzato* tardi.", "Hoy a la mañana me levanté tarde."],
   ["Domani *parleremo* con lui.", "Mañana vamos a hablar con él."],
   ["*Parleremmo* volentieri con lui.", "Hablaríamos con gusto con él."],
   ["Quando *arriverai*, ti chiamerò.", "Cuando llegues, te llamo."]]},

 {"h": "Tres errores con las palabras",
  "r": ("Tres más. *Migliore* acompaña a una cosa y *meglio*, a un verbo. «Que» es *di* si "
   "comparás dos personas, y *che* si comparás dos cualidades. Y *qualche* va siempre en "
   "singular: *qualche amico*."),
  "ex": [["È il mio *migliore* amico.", "Es mi mejor amigo."],
   ["Canta *meglio* di me.", "Canta mejor que yo."],
   ["È più simpatico *che* bello.", "Es más simpático que lindo."],
   ["Ho *qualche* amico a Roma.", "Tengo algunos amigos en Roma."]],
  "tip": ("Y con la familia: *mio padre* va sin artículo, pero *i miei fratelli* y *il loro padre* "
   "lo llevan.")},

 {"h": "Las tres Italias: cómo suena cada región",
  "r": ("El italiano que estás aprendiendo se entiende en todo el país. Lo que cambia de un "
    "lugar a otro es el acento y algunos usos, y se notan **tres grandes zonas**: el norte, "
    "el centro y el sur."),
  "p": [("No hace falta que imites ninguna. Alcanza con que no te sorprenda. En Florencia, *la "
     "casa* suena parecido a «la hasa», con la *h* soplada del inglés. En Nápoles, alguien "
     "cansado puede decir *sto stanco*.")],
  "table": {"head": ["Zona", "Qué se oye", "Ejemplo"],
            "rows": [["Norte (Milano, Torino, Venezia)", "e y o abiertas o cerradas distinto que en el estándar; s sonora entre vocales (casa); passato prossimo casi siempre", "Ieri sono andato: nunca «andai»"],
                     ["Centro (Firenze, Roma)", "la c aspirada en Toscana; si por noi", "la hasa; noi si va"],
                     ["Sur (Napoli, Bari, Palermo)", "stare por essere; tenere por avere; passato remoto hablado", "sto stanco; tengo fame; ieri andai"]]},
  "ex": [["*Ho* fame.", "Tengo hambre. En el sur se oye «tengo fame»."],
         ["*Sono* stanco.", "Estoy cansado. En el sur se oye «sto stanco»."],
         ["Ieri *sono andato* al mare.", "Ayer fui al mar. En el sur también se oye «ieri andai»."]],
  "warn": ("*Tengo fame* te va a sonar natural, porque es igual a «tengo hambre». Se oye en el sur, "
    "pero la forma que va bien en todos lados es *ho fame*. Reconocela al oírla y no la "
    "copies."),
  "tip": ("El *dialetto* no es italiano con acento. El napolitano o el véneto son lenguas aparte, "
    "con sus propias palabras. Al italiano con el acento y los giros de una zona se lo llama "
    "*italiano regionale*.")},
]},

}
