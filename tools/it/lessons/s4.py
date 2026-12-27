# -*- coding: utf-8 -*-
"""Stagione 4 — La Vetta (settimane 40-52, B2 → C1)."""

LESSONS = {

40: {
"intro": ("«Hice arreglar el auto», «me corté el pelo en la peluquería», «dejá hablar a tu "
   "hermano»: el italiano arma todo eso con *fare* y *lasciare* y otro verbo pegado. En "
   "castellano también existe, pero ellos lo usan mucho más."),
"parts": [
 {"h": "fare + infinito: quién hace qué", "blocks": [0, 1, 2, 3, 6],
  "ids": ["mj-40-%02d" % n for n in (1, 2, 3, 4, 5, 6)],
  "match": r"^(?!.*(lasciare|Lascia|Consejos|Problemas de viaje|Dejo que)).*\S"},
 {"h": "lasciare y expresiones con fare", "blocks": [4, 5, 7],
  "ids": ["mj-40-%02d" % n for n in (7, 8, 9, 10, 11, 12, 13)],
  "match": r"lasciare|Lascia|Consejos|Problemas de viaje|Dejo que"},
],
"blocks": [
 {"h": "Faccio riparare la macchina: hacer que otro lo haga",
  "r": ("*Fare* y otro verbo pegado sirven para dos cosas. Provocar algo, *mi fai ridere*, me "
   "hacés reír. Y encargarlo, *ho fatto riparare la macchina*, mandé a arreglar el auto."),
  "p": ["Los dos verbos van juntos, y la cosa, después.",
   ("En los libros y en algunos ejercicios vas a ver que a esto le dicen *causativo*: es solo"
    " el nombre de «hacer que otro haga».")],
  "ex": [["*Ho fatto riparare* la macchina.", "Mandé a arreglar el auto."],
   ["Mi *fai ridere*.", "Me hacés reír."],
   ["Il professore ci *fa studiare* molto.", "El profesor nos hace estudiar mucho."],
   ["*Fammi sapere*.", "Avisame. (literalmente: hacé que yo sepa)"]]},

 {"h": "Mi sono fatto tagliare i capelli",
  "r": ("Si te lo hace otro a vos, *farsi*: *mi sono fatto tagliare i capelli*, me corté el pelo "
   "en la peluquería. Nosotros decimos «me corté», aunque no hayamos agarrado la tijera."),
  "ex": [["*Si è fatto tagliare* i capelli.", "Se cortó el pelo (en la peluquería)."],
   ["*Mi sono fatto fare* un vestito.", "Me mandé a hacer un traje."],
   ["Anna si è *fatta* operare al ginocchio.", "Ana se operó la rodilla."]]},

 {"h": "Lo faccio lavorare, gli faccio leggere un libro",
  "q": [{"prompt": "Reemplazá «il libro» y «a Marco».",
    "stem": "Faccio leggere il libro a Marco → ___ faccio leggere.",
    "answer": "Glielo",
    "options": ["Glielo", "Lo gli", "Gli"],
    "why": "El infinitivo ya tiene objeto, *il libro*: Marco pasa a *gli*, y *gli* + *lo* = *glielo*."},
   {"prompt": "Reemplazá «Marco».",
    "stem": "Faccio lavorare Marco → ___ faccio lavorare.",
    "answer": "Lo",
    "options": ["Lo", "Gli", "Le"],
    "why": "*Lavorare* no tiene objeto: entonces Marco es directo, *lo*."}],
  "r": ("Al que hace trabajar lo llamás *lo*: ***lo** faccio lavorare*. Si además hay una cosa, "
   "pasa a *gli*: ***gli** faccio leggere **un libro***. En castellano pasa igual: «**lo** "
   "hago trabajar», «**le** hago leer un libro»."),
  "ex": [["Faccio lavorare Marco. → *Lo* faccio lavorare.", "Hago trabajar a Marco. → Lo hago trabajar."],
   ["Il film fa ridere i bambini. → *Li* fa ridere.", "La película hace reír a los chicos. → Los hace reír."],
   ["Faccio leggere il libro *a Marco*.", "Le hago leer el libro a Marco."],
   ["*Glielo* faccio leggere.", "Se lo hago leer."]],
  "warn": ("Si nombrás a la persona y no hay una cosa, no va la «a»: *faccio lavorare Marco*, hago "
   "trabajar **a** Marco."),
  "more": [("Quien ejecuta también puede ir con *da* (por): es lo normal con *farsi* y con un "
    "profesional que presta un servicio: *mi faccio tagliare i capelli da Dina*, *farò "
    "riparare la veranda dall'architetto*. Con *a*, es alguien a quien le pedís el favor: "
    "*faccio scegliere il vino a Marco*.")]},

 {"h": "Te lo faccio vedere: dónde van",
  "r": ("Van con *fare*, no con el otro verbo: ***lo** faccio venire*, ***te lo** faccio vedere*,"
   " te lo muestro."),
  "p": [("Si *fare* está sin cambiar o es una orden, se pegan a él: *devo far**lo** venire*, "
    "*fal**lo** entrare*.")],
  "ex": [["*Lo* faccio venire.", "Lo hago venir."],
   ["*Te lo* faccio vedere.", "Te lo muestro."],
   ["*Fallo* entrare.", "Hacelo entrar."],
   ["Devo *farlo* venire.", "Tengo que hacerlo venir."]]},

 {"h": "Lascia parlare tuo fratello: dejar",
  "r": ("*Lasciare* se arma igual que *fare* y es «dejar»: *non mi lasciano uscire*, no me dejan "
   "salir; *lascialo stare*, dejalo en paz."),
  "ex": [["*Lascia parlare* tuo fratello.", "Dejá hablar a tu hermano."],
   ["Non mi *lasciano uscire*.", "No me dejan salir."],
   ["*Lascialo stare*.", "Dejalo en paz."],
   ["*Lascia che* ti *spieghi*.", "Dejá que te explique."]],
  "warn": "Tampoco lleva la «a»: *lascia parlare tuo fratello*, dejá hablar **a** tu hermano."},

 {"h": "Fammi vedere, ti faccio sapere",
  "r": ("Hay frases hechas con *fare* que se usan a toda hora y conviene aprender enteras. "
    "*Fammi vedere* es «mostrame». *Ti faccio sapere* es «te aviso». *Fa finta di niente* es "
    "«se hace el distraído». *Non si fa vivo* es «no da señales de vida»."),
  "p": [("Varias se entienden si las armás por partes. Mostrar algo es hacer que otro lo vea: "
     "*far vedere*. Avisar es hacer que otro lo sepa: *far sapere*. Hacer pasar a alguien es "
     "hacer que entre: *far entrare*.")],
  "table": {"head": ["Expresión", "Sentido", "Ejemplo"],
   "rows": [["far vedere", "mostrar", "Fammi vedere la foto."],
    ["far sapere", "avisar", "Ti faccio sapere domani."],
    ["far notare / far presente", "hacer notar (*presente*: formal)", "Le ho fatto presente il problema."],
    ["farsi capire", "hacerse entender", "Non riesco a farmi capire."],
    ["farsi vivo", "dar señales de vida", "Non si fa più vivo."],
    ["far finta di", "hacer de cuenta que", "Fa finta di dormire."],
    ["far cadere", "tirar sin querer (se me cayó)", "Ho fatto cadere il vaso."],
    ["far entrare", "hacer pasar", "Fallo entrare."],
    ["far conoscere", "presentar a alguien", "Te lo faccio conoscere."],
    ["dare da fare", "dar trabajo", "Questo lavoro mi dà da fare."],
    ["farcela", "lograrlo", "Ce l'ho fatta!"]]},
  "ex": [["*Fammi vedere* la foto.", "Mostrame la foto."],
   ["Ti *faccio sapere* domani.", "Te aviso mañana."],
   ["Non *si fa* più *vivo*.", "Ya no da señales de vida."],
   ["*Fa finta di* niente.", "Se hace el distraído."]]},

 {"h": "Dal meccanico, da Gino: por quién",
  "r": ("Quién lo hizo va con *da*: *mi sono fatto tagliare i capelli **da** Gino*; *ho fatto "
   "riparare la macchina **dal** meccanico*."),
  "table": {"head": ["Construcción", "Quién ejecuta", "Ejemplo"],
   "rows": [["fare + inf. + a", "alguien cercano, un dato más", "Faccio leggere il libro a Marco."],
    ["fare + inf. + da", "un servicio o un oficio", "Faccio riparare l'auto dal meccanico."],
    ["farsi + inf. + da", "siempre con da", "Mi sono fatto visitare da un medico."]]},
  "ex": [["Ho fatto riparare la macchina *dal meccanico*.", "Mandé a arreglar el auto al mecánico."],
   ["Si è fatto tagliare i capelli *da Gino*.", "Se cortó el pelo con Gino."],
   ["Mi sono fatta operare *dal dottor Rossi*.", "Me operó el doctor Rossi."],
   ["Faccio pulire l'ufficio *da una ditta* esterna.", "Hago limpiar la oficina a una empresa externa."]]},

 {"h": "L'ho fatta riparare: en pasado",
  "r": ("«Lo mandé a arreglar», hablando del auto, *la macchina*, es *l'ho fatt**a** riparare*. "
    "En pasado, el final copia a la palabrita de adelante, como siempre: *li ho lasciat**i** "
    "uscire*, los dejé salir."),
  "p": ["El que copia es *fatto* o *lasciato*. El segundo verbo no se mueve: *riparare*, *uscire*.",
    ("Si no hay palabrita adelante, no hay nada que copiar: *ho fatto riparare la macchina*, "
     "mandé a arreglar el auto.")],
  "ex": [["*L'ho fatta* riparare ieri.", "La mandé a arreglar ayer."],
   ["*Li ho lasciati* uscire.", "Los dejé salir."],
   ["*Gliel'ho fatta* leggere.", "Se la hice leer."],
   ["*Fammelo* sapere presto.", "Avisame pronto."],
   ["Non *lo posso far* entrare.", "No puedo hacerlo entrar."]]},
]},

41: {
"intro": ("«Vi a María salir», «la oí cantar»: después de ver y oír, el castellano y el italiano "
   "hacen casi lo mismo. Esta semana mirás los pocos lugares donde no, y todo lo que puede "
   "querer decir *sentire*."),
"blocks": [
 {"h": "Ho visto Maria uscire",
  "r": ("«Vi a María salir» es *ho visto Maria uscire*, con el verbo sin cambiar. También se "
   "puede decir *ho visto Maria **che usciva***, vi a María que salía."),
  "p": ["Las dos son normales. La primera cuenta el hecho entero; la segunda la muestra mientras sale."],
  "table": {"head": ["Construcción", "Enfoque", "Ejemplo"],
   "rows": [["+ infinitivo", "el hecho completo", "Ho visto Maria uscire."],
    ["+ che + indicativo", "lo que constatás (me di cuenta de que)", "Ho visto che Maria usciva."],
    ["persona + che + verbo", "la acción en curso, sorprendida", "Ho visto Maria che usciva."]]},
  "ex": [["Ho visto Maria *uscire*.", "Vi a María salir."],
   ["Ho visto *che* Maria *usciva*.", "Vi que María estaba saliendo."],
   ["Ho visto Maria *che usciva*.", "Vi a María que salía."]],
  "warn": "La «a» de «vi **a** María» no va: *ho visto Maria*.",
  "more": ["*udire* (oír) funciona igual, pero es de registro escrito."]},

 {"h": "L'ho sentita cantare",
  "r": ("La palabrita va con *vedere* o *sentire*, igual que en castellano: ***l'**ho sentita "
   "cantare*, la oí cantar; ***li** ho visti entrare*, los vi entrar."),
  "ex": [["Ho sentito cantare *Maria*.", "Oí cantar a María."],
   ["Ho sentito *Maria* cantare.", "Oí a María cantar."],
   ["*L'ho sentita* cantare.", "La oí cantar."],
   ["*Li ho visti* entrare.", "Los vi entrar."]],
  "warn": "En pasado, el final la copia: *l'ho sentit**a***, *li ho vist**i***."},

 {"h": "Si è sentito chiamare: oyó que lo llamaban",
  "r": ("Si lo que oíste te lo hacían a vos, *mi sono sentito* y el verbo: ***mi sono sentito "
   "chiamare** per nome*, oí que me llamaban por mi nombre. Es corto y no hace falta decir "
   "quién."),
  "ex": [["*Si è sentito chiamare*.", "Oyó que lo llamaban."],
   ["*Mi sono sentito chiamare* per nome.", "Oí que me llamaban por mi nombre."],
   ["*Si è visto rifiutare* la richiesta.", "Vio cómo le rechazaban el pedido."]]},

 {"h": "Senti! Oír, sentir, probar, enterarse",
  "r": ("*Sentire* hace el trabajo de varios verbos nuestros. Es «oír»: *non ti sento*, no te "
    "escucho. Es «probar» u «oler»: *senti che buono!*, ¡probá qué rico! Y es «enterarse»: "
    "*ho sentito che parti*, me enteré de que te vas."),
  "p": ["También es «sentirse», como en castellano: *come ti senti?*, ¿cómo te sentís?",
    ("Al teléfono, *ci sentiamo!* es «¡hablamos!». Y si alguien empieza una frase con "
     "*senti…*, es como nuestro «mirá…».")],
  "table": {"head": ["Uso", "Ejemplo", "Castellano"],
   "rows": [["oír", "Non ti sento.", "No te escucho."],
    ["sentir físicamente", "Sento freddo.", "Tengo frío."],
    ["probar / oler", "Senti che buono!", "¡Probá qué rico!"],
    ["saber por alguien", "Ho sentito che parti.", "Me enteré de que te vas."],
    ["sentirsi", "Come ti senti?", "¿Cómo te sentís?"],
    ["sentirsela", "Non me la sento.", "No me animo."]]},
  "ex": [["Non ti *sento*.", "No te escucho."],
   ["*Senti* che buono!", "¡Probá qué rico!"],
   ["*Ho sentito* che parti.", "Me enteré de que te vas."],
   ["Come *ti senti*?", "¿Cómo te sentís?"]]},

 {"h": "Stare a guardare; eccolo che arriva",
  "qq": [{"prompt": "Traducí: «Se pasa el día mirando la tele.»",
    "answer": "Passa la giornata a guardare la tv.",
    "options": ["Passa la giornata a guardare la tv.", "Passa la giornata guardare la tv.", "Passa la giornata di guardare la tv."],
    "why": "*Passare la giornata* pide *a* + infinitivo: *a guardare*."},
   {"prompt": "¿Qué significa «Eccola che arriva»?",
    "answer": "Ahí viene.",
    "options": ["Ahí viene.", "Ya llegó.", "Va a llegar."],
    "why": "*Ecco* muestra lo que tenés delante: está llegando ahora mismo."}],
  "r": ("«Quedarse mirando» no lleva «-ando»: es *stare **a guardare***. *Ha passato la giornata "
   "**a leggere***, se pasó el día leyendo."),
  "p": ["«Ahí viene» es *eccolo che arriva*, y si es ella, *eccola che arriva*."],
  "table": {"head": ["Construcción", "Significa", "Ejemplo"],
   "rows": [["stare (lì) a + infinitivo", "quedarse haciendo algo", "Sto qui a guardare il mare."],
    ["passare il tempo a + infinitivo", "pasarse el tiempo haciendo algo", "Passa la sera a studiare."],
    ["essere seduto a + infinitivo", "estar sentado haciendo algo", "Erano seduti a giocare a carte."],
    ["eccolo / eccola che + presente", "ahí está, haciendo algo", "Eccolo che arriva."]]},
  "ex": [["Stava alla finestra *a guardare* la gente.", "Estaba en la ventana mirando a la gente."],
   ["Non stare lì *a guardarmi*: aiutami!", "No te quedes ahí mirándome: ¡ayudame!"],
   ["Ha passato la giornata *a leggere*.", "Se pasó el día leyendo."],
   ["*Eccola che* arriva.", "Ahí viene."],
   ["*Eccoli che* parlano con Nina.", "Ahí están, hablando con Nina."]]},
]},

42: {
"intro": ("*Cominciare **a***, *smettere **di***, *preferire* sin nada: cada verbo trae su palabra,"
   " y no hay regla que la adivine. Lo que ayuda es aprenderlos en grupos y siempre dentro "
   "de una frase. Al final, las fórmulas para un mail formal."),
"parts": [
 {"h": "Verbos con a y con di + infinitivo", "blocks": [0, 1],
  "ids": ["mj-42-%02d" % n for n in range(1, 6)],
  "match": r"di o a|a \+ infinitivo|pensare|di \+|con di|con a\b|credere y parlare"},
 {"h": "Sin preposición, los que cambian y cómo estudiarlos", "blocks": [2, 3, 4],
  "ids": ["mj-42-06"],
  "match": r"\S"},
 {"h": "El mail formal: régimen y fórmulas", "blocks": [5, 6],
  "ids": ["mj-42-%02d" % n for n in range(7, 15)],
  "match": r"Con la presente|La prego|allegato|Le chiedo|riscontro"},
],
"blocks": [
 {"h": "Comincio a capire, riesco a dormire: con a",
  "r": ("Con los verbos de empezar, seguir y lograr, delante del segundo verbo va *a*: *comincio "
    "**a** capire*, empiezo a entender; *continuo **a** studiare*, sigo estudiando; *riesco "
    "**a** dormire*, logro dormir."),
  "p": [("También va *a* con los de aprender y ayudar: *imparo a nuotare* es «aprendo a nadar» y "
     "*ti aiuto a cucinare*, «te ayudo a cocinar». Y va *a* cuando empujás a otro a que haga "
     "algo: *l'ho convinto a restare*, lo convencí de quedarse. "),
    (" En «empiezo a», «aprendo a» y «ayudo a», el castellano ya trae la «a». Las que hay que "
     "aprender son las que no la traen, como *riuscire a* (lograr), *provare a* (intentar), "
     "*continuare a* (seguir) y *convincere a* (convencer de).")],
  "table": {"head": ["Idea", "Verbos", "Ejemplo"],
   "rows": [["empezar / seguir",
     "cominciare a (empezar a), continuare a (seguir + -ndo), mettersi a (ponerse a)",
     "Continuo a studiare."],
    ["lograr / intentar", "riuscire a (lograr), provare a (probar, intentar)", "Provo a dormire."],
    ["aprender / enseñar / ayudar", "imparare a, insegnare a, aiutare a", "Mi aiuti a cucinare?"],
    ["empujar a otro",
     "invitare a (invitar), convincere a (convencer de), costringere a (obligar)",
     "L'ho invitato a cena."],
    ["actitud",
     ("abituarsi a (acostumbrarse), rinunciare a (renunciar), decidersi a (decidirse), "
      "sbrigarsi a (apurarse)"),
     "Sbrigati a finire!"],
    ["ir o venir para", "andare a, venire a, restare a (quedarse a)", "Vengo a trovarti."],
    ["hacer mejor", "fare meglio a (mejor + verbo)", "Faresti meglio a partire."]]},
  "ex": [["Ho *cominciato a* studiare italiano.", "Empecé a estudiar italiano."],
   ["Non *riesco a* capire.", "No logro entender."],
   ["Mi sono *messo a* ridere.", "Me puse a reír."],
   ["Mi ha *convinto a* restare.", "Me convenció de quedarme."]],
  "warn": "«Me convenció **de** quedarme» es *mi ha convinto **a** restare*."},

 {"h": "Ho deciso di partire, smetto di fumare: con di",
  "r": ("Con los verbos de terminar, decidir, pensar y prometer, delante del segundo verbo va "
    "*di*: *ho smesso **di** fumare*, dejé de fumar; *ho deciso **di** partire*, decidí "
    "irme. También con *avere voglia* y *avere bisogno*: *ho voglia **di** uscire*, tengo "
    "ganas de salir."),
  "p": [("En muchos el castellano no pone nada: decimos «decidí irme», «espero verte», «prometió "
     "venir». Ahí es donde el *di* se olvida."),
    "*Dire di* es decirle a otro que haga algo: *gli ho detto **di** venire*, le dije que viniera."],
  "table": {"head": ["Idea", "Verbos", "Ejemplo"],
   "rows": [["terminar / dejar",
     "finire di (terminar de), smettere di (dejar de); finire per = acabar haciendo",
     "Ho smesso di fumare."],
    ["intentar / decidir",
     "cercare di (tratar de), tentare di (intentar), decidere di (decidir)",
     "Cerca di dormire."],
    ["pensar / creer / esperar", "pensare di (pensar + verbo), credere di, sperare di", "Spero di vederti."],
    ["memoria", "dimenticare di (olvidarse de), ricordarsi di (acordarse de)", "Ricordati di chiamare."],
    ["compromiso",
     "promettere di (prometer), accettare di (aceptar), rifiutare di (negarse a)",
     "Ha accettato di venire."],
    ["pedir o decir a otro",
     "chiedere di (pedir), dire di (decir que), ordinare di, pregare di (rogar), proibire di (prohibir)",
     "Gli ho detto di venire."],
    ["sentimientos",
     "vergognarsi di (darle vergüenza), stufarsi di (hartarse), sforzarsi di (esforzarse)",
     "Mi sono stufato di aspettare."],
    ["expresiones con avere",
     "avere bisogno di, avere voglia di, avere paura di (y essere contento di)",
     "Ho voglia di uscire."]]},
  "ex": [["Ho *smesso di* fumare.", "Dejé de fumar."],
   ["*Cerca di* capire.", "Tratá de entender."],
   ["Ho *deciso di* partire.", "Decidí irme."],
   ["Ho *voglia di* uscire.", "Tengo ganas de salir."],
   ["Alla fine *ha finito per* accettare.", "Al final terminó aceptando."]],
  "more": [("«Pedirle a alguien que haga» no lleva *che*: persona con *a* (indirecto) + *di* + "
    "infinitivo: *le ho chiesto di rimanere*, *gli ho detto di venire*. Con *convincere*, "
    "*costringere*, *invitare* la persona es directa y va *a*: *la costringo a rimanere*."),
   ("Ojo con *decidere di* (decidir) y *decidersi a* (decidirse): *ho deciso di partire*, *mi"
    " sono decisa a lasciarlo*.")]},

 {"h": "Preferisco restare, so nuotare: sin nada",
  "r": ("Van directo los mismos que en castellano: *volere*, *potere*, *dovere*, *sapere*, "
   "*preferire*. Y también *mi piace leggere*, *conviene partire presto*, *è meglio "
   "aspettare*."),
  "ex": [["*Preferisco restare* a casa.", "Prefiero quedarme en casa."],
   ["*So nuotare*.", "Sé nadar."],
   ["*Conviene partire* presto.", "Conviene salir temprano."],
   ["*Mi piace leggere*.", "Me gusta leer."]]},

 {"h": "Ho sposato Laura, le telefono",
  "r": ("Algunos verbos no llevan la misma palabra que los nuestros. «Me casé **con** Laura» y "
    "«espero **a** Marco» van sin nada en el medio: *ho sposato Laura*, *aspetto Marco*. Y "
    "«pienso **en** vos» va con *a*: *penso **a** te*."),
  "p": [("Acá no hay una prueba que los resuelva a todos. Aprendé cada verbo con su palabra, como "
     "si fuera una sola pieza: *innamorarsi di*, enamorarse de; *contare su*, contar con.")],
  "table": {"head": ["Italiano", "Castellano"],
   "rows": [["pensare a qualcosa / pensare di fare", "pensar en algo / pensar hacer"],
    ["che pensi di...?", "¿qué opinás de...? (*di* = opinión)"],
    ["sognare qualcuno", "soñar con alguien"],
    ["entrare in casa", "entrar a / en casa"],
    ["salire su un treno", "subir a un tren"],
    ["innamorarsi di", "enamorarse de"],
    ["sposare qualcuno", "casarse con alguien"],
    ["telefonare a qualcuno", "llamar a alguien (gli telefono)"],
    ["cercare qualcosa / aspettare qualcuno", "buscar algo / esperar a alguien"],
    ["chiedere a qualcuno di fare", "pedirle a alguien que haga"],
    ["dipendere da, fidarsi di, accorgersi di", "depender de, fiarse de, darse cuenta de"],
    ["occuparsi di, servire a, credere in", "ocuparse de, servir para, creer en"],
    ["credere a qualcuno", "creerle a alguien (gli credo)"],
    ["pagare qualcosa a qualcuno", "pagarle algo a alguien"],
    ["partecipare a", "participar en"],
    ["contare su, informarsi su",
     "contar con, informarse sobre (con pronombre, *su di*: *su di te*)"],
    ["scusarsi con qualcuno", "pedirle disculpas a alguien"],
    ["ringraziare qualcuno per / di", "agradecerle algo a alguien"]]},
  "ex": [["*Ho sposato* Laura.", "Me casé con Laura."],
   ["*Aspetto* Marco.", "Espero a Marco."],
   ["*Le telefono* stasera.", "La llamo esta noche."],
   ["*Penso a* te.", "Pienso en vos."]],
  "warn": "«La llamo» engaña. *Telefonare* lleva *a*, *telefono **a** Laura*, y por eso es ***le** telefono*."},

 {"h": "Cómo estudiar esto",
  "r": ("No estudies una lista. Guardá una frase tuya con cada uno, *non riesco a dormire*, *ho "
   "smesso di fumare*. Cuando la necesites, va a salir entera."),
  "ex": [["Non *riesco a* capire.", "No logro entender."],
   ["Mi sono *abituato ad* alzarmi presto.", "Me acostumbré a levantarme temprano."],
   ["Ho *bisogno di* dormire.", "Necesito dormir."]],
  "tip": "Así la preposición se recupera sola al hablar: sale con la frase."},

 {"h": "La prego di, Le chiedo di",
  "r": ("Para pedir en un mail formal, *La prego di inviarmi il documento*, le ruego que me envíe"
   " el documento, o *Le chiedo di confermare la data*."),
  "table": {"head": ["Verbo", "Régimen", "Ejemplo"],
   "rows": [["pregare + persona", "directo", "La prego di attendere."],
    ["chiedere + persona", "indirecto", "Le chiedo di attendere."],
    ["comunicare + persona", "indirecto", "Le comunico che la pratica è chiusa."],
    ["essere tenuto + inf.", "a", "Siamo tenuti a rispettare il termine."],
    ["riservarsi + inf.", "di", "Mi riservo di ricorrere."],
    ["restare in attesa + nombre", "di", "Resto in attesa di una risposta."]]},
  "ex": [["*La prego di* inviarmi il documento.", "Le ruego que me envíe el documento."],
   ["*Le chiedo di* confermare la data.", "Le pido que confirme la fecha."],
   ["*Mi sono rivolto* all'ufficio competente.", "Me dirigí a la oficina competente."],
   ["*Provvederemo a* rispondere entro una settimana.", "Nos ocuparemos de responder en una semana."],
   ["*Sono tenuto a* informarLa che il termine è scaduto.", "Estoy obligado a informarle que el plazo venció."]],
  "warn": "Una lleva *La* y la otra *Le*. *Pregare* va sin *a*, y *chiedere **a** qualcuno*, con *a*."},

 {"h": "In allegato, resto a disposizione",
  "r": ("Un mail formal se arma con frases hechas, y conviene copiarlas tal cual. Para empezar, "
   "*con la presente chiedo…* Para el adjunto, *in allegato trova…* Para cerrar, *resto a "
   "disposizione*."),
  "table": {"head": ["Fórmula", "Función", "En castellano"],
   "rows": [["Gentile Signora / Gentile Dott.ssa Rossi", "saludo de apertura (el más usado)", "Estimada señora / doctora Rossi"],
    ["Egregio Dottore / Egregio Avvocato", "apertura muy formal, a un hombre", "Distinguido doctor / abogado"],
    ["Spettabile Ditta (Spett.le)", "apertura a una empresa o una oficina", "Señores (de la empresa)"],
    ["con la presente", "abrir el motivo", "por la presente"],
    ["in allegato", "señalar el adjunto", "adjunto"],
    ["essere in grado di", "capacidad", "estar en condiciones de"],
    ["avere la possibilità di", "posibilidad", "tener la posibilidad de"],
    ["mostrarsi disposto a", "actitud", "mostrarse dispuesto a"],
    ["resto in attesa di", "cierre", "quedo a la espera de"]]},
  "ex": [["*Con la presente* chiedo di essere informato sull'esito.",
    "Por la presente solicito que se me informe sobre el resultado."],
   ["*In allegato* trova il modulo compilato.", "Adjunto encontrará el formulario completo."],
   ["*Resto a disposizione per* eventuali chiarimenti.", "Quedo a disposición para eventuales aclaraciones."],
   ["Non *sono in grado di* fornire altri dettagli.", "No estoy en condiciones de dar más detalles."],
   ["*In attesa di* Suo riscontro, porgo *distinti saluti*.", "En espera de su respuesta, saludo atentamente."]],
  "warn": "*Lei*, *Le* y *Suo* se escriben con mayúscula."},
]},

43: {
"intro": ("El verbo sin cambiar, *mangiare*, *partire*, sirve para mucho más que el diccionario: "
   "para nombrar una acción, para dar instrucciones en un cartel y para acortar una frase "
   "larga. Casi todo coincide con el castellano."),
"blocks": [
 {"h": "Il camminare fa bene",
  "r": ("Igual que «el comer» o «el andar», un verbo con artículo se vuelve una cosa: *il "
   "camminare fa bene*, *con l'andare del tempo*, con el paso del tiempo."),
  "ex": [["*Il camminare* fa bene alla salute.", "Caminar hace bien a la salud."],
   ["Con *l'andare* del tempo.", "Con el paso del tiempo."],
   ["*Sul far* del giorno.", "Al despuntar el día."],
   ["C'era *un continuo andare e venire*.", "Había un ir y venir constante."]],
  "more": ["Es más frecuente que en castellano y suena literario pero natural."]},

 {"h": "Dopo aver mangiato, credo di aver capito",
  "r": ("Para algo que ya está hecho, *aver* o *essere* y el verbo: *credo di **aver capito***, "
    "creo haber entendido. Después de *dopo*, con un verbo, va así: *dopo **aver mangiato***."),
  "ex": [["*Dopo aver mangiato*, siamo usciti.", "Después de comer, salimos."],
   ["*Dopo essere arrivati*, ci siamo riposati.", "Después de llegar, descansamos."],
   ["Credo di *aver capito*.", "Creo haber entendido."],
   ["Mi dispiace di *essere arrivato* tardi.", "Lamento haber llegado tarde."]],
  "warn": ("Nosotros decimos «después de **comer**», y sale *dopo mangiare*. Con *prima di* sí va el"
   " simple: *prima di mangiare*, *prima di fare colazione*.")},

 {"h": "Spingere, tirare, agitare prima dell'uso",
  "q": [{"prompt": "En un cartel del museo, a todos: «No tocar.»",
    "answer": "Non toccare",
    "options": ["Non toccare", "Non tocca", "Non toccate"],
    "why": "En un cartel la orden va en infinitivo, a nadie en particular: *non toccare*."},
   {"prompt": "En el prospecto de un remedio: «Tomar después de comer.»",
    "stem": "___ dopo i pasti.",
    "answer": "Assumere",
    "options": ["Assumere", "Assuma", "Assumi"],
    "why": ("El prospecto no le habla a nadie en particular: infinitivo, *assumere*. *Assuma* sería a"
     " un *Lei*, cara a cara.")},
   {"prompt": "En una puerta de vidrio dice «Tirare». ¿Qué hacés?",
    "answer": "tirar de la puerta hacia vos",
    "options": ["tirar de la puerta hacia vos", "empujar la puerta", "tirar algo a la basura"],
    "why": "*Tirare* es traer hacia vos; empujar es *spingere*, y tirar a la basura, *buttare*."}],
  "r": ("Los carteles, las recetas y los prospectos dan la orden con el verbo sin cambiar, a "
   "nadie en particular: *non fumare*, *agitare prima dell'uso*. Es lo mismo que «no fumar»."),
  "ex": [["*Non fumare*.", "No fumar."],
   ["*Spingere* / *Tirare*.", "Empujar / Tirar."],
   ["*Cuocere* per dieci minuti.", "Cocinar diez minutos."],
   ["*Agitare* prima dell'uso.", "Agitar antes de usar."]]},

 {"h": "Penso di partire, senza salutare",
  "r": ("Si las dos cosas las hace la misma persona, el italiano prefiere la frase corta: *penso "
   "**di partire** domani*; *sono uscito **senza salutare***, salí sin saludar."),
  "p": ["También después de una pregunta: *non so come **ringraziarti***, no sé cómo agradecerte."],
  "ex": [["Penso *di partire* domani.", "Pienso salir mañana."],
   ["Sono uscito *senza salutare*.", "Salí sin saludar."],
   ["È troppo tardi *per telefonare*.", "Es muy tarde para llamar."],
   ["*Invece di* lamentarti, aiutami.", "En vez de quejarte, ayudame."],
   ["Non so *come ringraziarti*.", "No sé cómo agradecerte."]],
  "more": [("Igual que en castellano, después de un interrogativo va el infinitivo solo: *non so cosa"
    " fare* (no sé qué hacer), *mi ha detto dove andare* (me dijo adónde ir).")]},
]},

44: {
"intro": ("«Volviendo a casa», «terminado el trabajo», «como había terminado»: maneras de meter dos"
   " frases en una. En italiano escrito aparecen a cada rato. Para leer alcanza con "
   "reconocerlas, y para escribir, con usar dos o tres."),
"parts": [
 {"h": "El gerundio", "blocks": [0, 1, 2, 3],
  "match": r"^(?!.*(particip|concisa|terminación)).*(gerundio|mientras|Cómo lo hacés|\bstare\b|ando\b|endo\b|Continuo a)"},
 {"h": "Los participios", "blocks": [4, 5],
  "match": r"\S"},   # lo demás, como cuando era la última parte
 {"h": "Ironía y sobreentendidos", "blocks": [6],
  "ids": ["pr-44-%02d" % n for n in range(1, 13)],
  "match": r"^(?!)"},
],
"blocks": [
 {"h": "Facendo, essendo, pur sapendo",
  "r": ("*Facendo* solo, sin *stare*, une dos frases. Puede decir cómo, *ho capito **facendo** un"
   " disegno*, o por qué, ***essendo** stanco, sono rimasto a casa*, como estaba cansado."),
  "p": ["Con *pur* es «aunque»: ***pur sapendolo**, non ha detto niente*."],
  "table": {"head": ["Valor", "Castellano", "Ejemplo"],
   "rows": [["modo (cómo)", "gerundio, «-ndo»", "Sbagliando s'impara."],
    ["causa (por qué)", "como, ya que", "Essendo stanco, resto a casa."],
    ["tiempo (cuándo)", "al, mientras", "Tornando a casa, ho visto Luca."],
    ["concesión (con pur)", "aunque", "Pur sapendolo, non ha detto niente."]]},
  "ex": [["*Sbagliando* s'impara.", "Equivocándose se aprende."],
   ["*Essendo* stanco, sono rimasto a casa.", "Como estaba cansado, me quedé en casa."],
   ["Ho capito il problema *facendo* un disegno.", "Entendí el problema haciendo un dibujo."],
   ["*Pur sapendolo*, non ha detto niente.", "Aun sabiéndolo, no dijo nada."]],
  "warn": ("No sirve para lo que pasó después. «Chocó, **muriendo** en el acto» también está mal en "
   "italiano. Se unen con *e*."),
  "more": [("Los pronombres se pegan al final: *sapendolo*, *guardandoti*, *alzandosi*. Y para "
    "«seguir haciendo» no va gerundio sino *continuare a*: *continuo a studiare* (sigo "
    "estudiando).")]},

 {"h": "Uscendo di casa, ho visto Luca: quién sale",
  "r": ("El que hace las dos cosas tiene que ser el mismo: ***uscendo** di casa, **ho "
   "incontrato** Marco*, salía yo y lo encontré yo."),
  "ex": [["*Uscendo* di casa, ho incontrato Marco.", "Al salir de casa, me encontré con Marco."],
   ["*Tornando* a casa, ho visto Luca.", "Volviendo a casa, vi a Luca."],
   ["*Mentre uscivo* di casa, ha cominciato a piovere.", "Mientras salía de casa, empezó a llover."]],
  "warn": ("*Uscendo di casa, ha cominciato a piovere* dice que la lluvia salió de casa. Si son dos "
    "distintos, *mentre*: ***mentre uscivo**, ha cominciato a piovere*.")},

 {"h": "Avendo finito: como había terminado",
  "r": ("Para algo que pasó antes, *avendo* o *essendo* y el verbo: ***avendo finito** il lavoro,"
   " sono uscito*, como había terminado el trabajo, salí. Es de la escritura."),
  "ex": [["*Avendo finito* il lavoro, sono uscito.", "Como había terminado el trabajo, salí."],
   ["*Essendo arrivati* tardi, abbiamo perso il treno.", "Como llegamos tarde, perdimos el tren."],
   ["Non *avendo capito*, ho chiesto di nuovo.", "Como no había entendido, pregunté de nuevo."]]},

 {"h": "Stavo dormendo quando hai chiamato",
  "qq": [{"prompt": "Completá (dormire)",
    "stem": "Quando mi hai chiamato, ___.",
    "answer": "stavo dormendo",
    "options": ["stavo dormendo", "sto dormendo", "stavo dormito"],
    "why": "Estaba en eso cuando llamaste: *stavo* + gerundio. *Sto* sería ahora."}],
  "r": ("Un repaso: *stavo dormendo* es «estaba durmiendo», lo que estaba pasando cuando otra "
   "cosa lo cortó."),
  "ex": [["*Stavo dormendo* quando hai chiamato.", "Estaba durmiendo cuando llamaste."],
   ["*Stavamo uscendo* quando è arrivato Luca.", "Estábamos saliendo cuando llegó Luca."]],
  "warn": "«**Estuve** trabajando» no se arma así. Es *ho lavorato*."},

 {"h": "Finito il lavoro, letta la lettera",
  "r": ("Igual que «terminado el trabajo»: *finit**o** il lavoro, siamo usciti*. El final "
   "acompaña a la cosa: *lett**a** la lettera, si è messa a piangere*."),
  "p": ["En los libros esta construcción se llama *participio absoluto*."],
  "ex": [["*Finito* il lavoro, siamo usciti.", "Terminado el trabajo, salimos."],
   ["*Arrivata* la primavera, tutto cambia.", "Llegada la primavera, todo cambia."],
   ["*Letta* la lettera, si è messa a piangere.", "Leída la carta, se puso a llorar."],
   ["Una volta *capito* il meccanismo, è facile.", "Una vez entendido el mecanismo, es fácil."]],
  "more": [("El final copia a lo que viene después: *letta la lettera*, porque *lettera* es "
    "femenina; *arrivati gli ospiti*, porque los invitados son varios.")]},

 {"h": "Interessante, seguente, residente",
  "r": ("Muchas palabras en *-ante* y *-ente* son adjetivos, como en castellano: *un libro "
    "interessante*, *la settimana seguente*. En avisos y formularios hacen de verbo: *i "
    "cittadini **residenti** all'estero*, los que viven en el exterior."),
  "ex": [["Un libro *interessante*.", "Un libro interesante."],
   ["La settimana *seguente*.", "La semana siguiente."],
   ["I cittadini *residenti* all'estero.", "Los ciudadanos residentes en el exterior."],
   ["Le persone *aventi* diritto.", "Las personas que tienen derecho."]],
  "warn": ("Para describir una cosa no uses *-ando* ni *-endo*. «Una caja **conteniendo** "
   "documentos» es *una cassa **che conteneva** documenti*."),
  "more": [("Como verbo activo sobrevive en el registro jurídico y administrativo: *i cittadini "
    "residenti all'estero*, *le persone aventi diritto*.")]},

 {"h": "Complimenti! Bella roba! Decir lo contrario",
  "r": ("Como en castellano, un elogio en el momento equivocado es una queja: llegás dos horas "
   "tarde y te dicen ***complimenti!*** En cambio, *non male*, nada mal, es un elogio de "
   "verdad."),
  "ex": [["Due ore di ritardo? *Complimenti!*", "¿Dos horas tarde? ¡Felicitaciones! (es un reproche)"],
   ["Ha perso di nuovo le chiavi: *bella roba!*", "Perdió otra vez las llaves: ¡qué lindo! (es una queja)"],
   ["Il tuo risotto? *Non male*, davvero.", "¿Tu risotto? Nada mal, en serio (es un elogio)."],
   ["Pagare io? *Ma va'!*", "¿Pagar yo? ¡Ni loco! (rechazo en broma)"]],
  "warn": "Escrita y a un desconocido, la ironía parece agresión, porque falta el tono.",
  "more": [("También se dice menos para decir más: *non è proprio un genio* (no es muy vivo), *non è "
     "il massimo* (es bastante malo), *mica male* (bastante bueno). Es muy italiano y muy de "
     "la charla.")]},
]},

45: {
"intro": ("*Ce la faccio*, *me ne vado*, *te la prendi*: son verbos que con una o dos palabritas "
   "pegadas quieren decir otra cosa. Se oyen en todas las charlas y no se pueden adivinar, "
   "así que se aprenden de a uno, con su frase."),
"blocks": [
 {"h": "Farcela, andarsene, cavarsela",
  "r": ("Son verbos comunes con una o dos palabritas pegadas, y juntos quieren decir otra cosa. "
   "*Fare* es hacer, y ***farcela***, poder con algo: *non **ce la faccio** più*, no puedo "
   "más."),
  "p": [("*Andarsene* es irse, *prendersela*, ofenderse, *cavarsela*, arreglárselas, *smetterla*, "
    "cortarla. Elegí los tres que más usarías y empezá por esos.")],
  "table": {"head": ["Verbo", "Sentido", "Ejemplo"],
   "rows": [["andarsene", "irse", "Me ne vado, ciao."],
    ["farcela", "lograrlo, poder con algo", "Non ce la faccio più."],
    ["avercela con", "estar enojado con", "Ce l'hai con me?"],
    ["prendersela", "ofenderse", "Non te la prendere."],
    ["cavarsela", "arreglárselas", "Me la cavo con l'inglese."],
    ["sentirsela", "animarse a", "Non me la sento di dirglielo."],
    ["smetterla", "dejar de (algo molesto)", "Smettila!"],
    ["piantarla", "cortarla", "Piantala!"],
    ["metterci", "tardar", "Ci metto un'ora."],
    ["volerci", "hacer falta", "Ci vuole pazienza."],
    ["entrarci", "tener que ver", "Non c'entra niente."],
    ["starci", "estar de acuerdo, caber", "Ci sto!"],
    ["infischiarsene", "no importarle nada", "Me ne infischio."],
    ["prendersela comoda", "tomárselo con calma", "Se la prende comoda."]]},
  "ex": [["*Me ne vado*, ciao.", "Me voy, chau."],
   ["Non *ce la faccio* più.", "No puedo más."],
   ["Non *te la prendere*.", "No te ofendas."],
   ["*Ci vuole* pazienza.", "Hace falta paciencia."]]},

 {"h": "Me la cavo, ce l'ho fatta: cómo se usan",
  "r": ("*Me*, *te*, *se* cambian con la persona, y *la* o *ne* quedan quietas: ***me la** cavo*,"
   " ***te la** cavi*, ***se la** cava*. En *farcela* no cambia ninguna: *ce la faccio*, *ce"
   " la fai*."),
  "p": [("En pasado, los que llevan *me*, *te*, *se* van con *essere*, *me ne **sono** andato*, y "
    "*farcela*, con *avere*, *ce l'**ho** fatta*.")],
  "ex": [["*Me ne sono andato* / *Ce ne siamo andati*.", "Me fui / Nos fuimos."],
   ["*Ce l'ho fatta*!", "¡Lo logré!"],
   ["*Se l'è presa*.", "Se ofendió."],
   ["Non *me la sono sentita*.", "No me animé."],
   ["*Ci ho messo* un'ora.", "Tardé una hora."]],
  "tip": "Para echar a alguien o pedir que la corte, van pegadas: *vattene!*, *smettila!*"},

 {"h": "Ci vuole un'ora, ci metto un'ora",
  "r": ("*Ci vuole* es lo que hace falta, para cualquiera: *ci vuole un'ora*; en plural, *ci "
   "vogliono due ore*. *Ci metto* es lo que tarda alguien: *io ci metto un'ora*, *lui ci "
   "mette dieci minuti*."),
  "table": {"head": ["Punto", "volerci", "metterci"],
   "rows": [["Sujeto", "la cosa necesaria", "quien tarda"],
    ["Concuerda", "ci vuole / ci vogliono", "con la persona: ci metto, ci mette"],
    ["Compuesto", "essere: ci sono volute", "avere: ci ho messo"],
    ["Español", "hacer falta, llevar (tiempo)", "tardar"]]},
  "ex": [["*Ci vuole* un'ora per arrivare.", "Se necesita una hora para llegar."],
   ["*Ci vogliono* due ore di treno.", "Hacen falta dos horas de tren."],
   ["*Ci metto* un'ora ad arrivare.", "Tardo una hora en llegar."],
   ["*Ci abbiamo messo* tre ore.", "Tardamos tres horas."],
   ["*Ci sono volute* due ore.", "Hicieron falta dos horas."]]},

 {"h": "Ce l'ho fatta: siempre con -a",
  "r": ("En pasado, los que llevan *la* terminan en *-a*: *ce l'ho fatt**a***, lo logré; *me la "
    "sono cavat**a***, me las arreglé; *se l'è pres**a***, se ofendió. La *a* es la de *la*."),
  "ex": [["Ce l'ho *fatta*.", "Lo logré."],
   ["Se l'è *cavata*.", "Se las arregló."],
   ["Se l'è *presa*.", "Se ofendió."]]},

 {"h": "Ce l'ho: lo tengo",
  "r": ("«¿Tenés la llave? Sí, la tengo» es *sì, **ce l'ho***. Al hablar, *avere* con *lo* o *la*"
   " siempre suma *ce*. No quiere decir nada, solo ayuda a que se escuche."),
  "ex": [["Hai una penna? — Sì, *ce l'ho*.", "¿Tenés una lapicera? — Sí, tengo."],
   ["Le chiavi? Non *ce le ho*.", "¿Las llaves? No las tengo."],
   ["*Ce n'hai* ancora?", "¿Te queda?"]],
  "warn": "Va cuando *avere* es «tener». En *l'ho visto*, lo vi, no aparece."},

 {"h": "Sto per uscire, finisco per accettare",
  "r": ("Para decir en qué punto está algo: *sto **per** uscire*, estoy por salir; *ho finito "
   "**per** accettare*, terminé aceptando; *non fa **che** lamentarsi*, no hace más que "
   "quejarse."),
  "table": {"head": ["Expresión", "Sentido", "Ejemplo"],
   "rows": [["stare per + infinito", "estar por, estar a punto de", "Sto per uscire."],
    ["finire per + infinito", "terminar por", "Ha finito per accettare."],
    ["essere sul punto di", "estar a punto de", "Era sul punto di piangere."],
    ["mettersi a", "ponerse a", "Si è messo a ridere."],
    ["continuare a", "seguir + gerundio", "Continua a piovere."],
    ["non fare che + infinito", "no hacer más que", "Non fa che lamentarsi."],
    ["avere un bel + infinito", "por más que", "Hai un bel dire."],
    ["fare a meno di", "prescindir de, arreglarse sin", "Non posso fare a meno del caffè."]]},
  "ex": [["*Sto per* uscire.", "Estoy por salir."],
   ["*Ha finito per* accettare.", "Terminó por aceptar."],
   ["Non *fa che* lamentarsi.", "No hace más que quejarse."],
   ["*Hai un bel dire*, non ti crede nessuno.", "Por más que digas, nadie te cree."]]},

 {"h": "Sta a te, me ne infischio, prendersela comoda",
  "r": ("Son frases que se oyen charlando y se aprenden enteras. *Sta a te decidere* es «te toca "
    "a vos decidir». *Me ne infischio* es «me importa un pepino». *Se la prende comoda* es "
    "«se lo toma con calma»."),
  "p": [("Otra es *finire con*, «terminar haciendo algo». Delante del verbo va el artículo: *ha "
     "finito con **l'**accettare*, terminó aceptando. Quiere decir lo mismo que *finire per*."),
    ("Cuidado con dos que se parecen. *Prendersela comoda* es tomárselo con calma. "
     "*Prendersela con qualcuno* es agarrársela con alguien.")],
  "table": {"head": ["Construcción", "Sentido", "Ejemplo"],
   "rows": [["stare a + persona (+ infinito)", "corresponderle, tocarle a alguien", "Sta a te scegliere."],
    ["finire con l' + infinito", "terminar + gerundio (= finire per)", "Finirai con l'ammetterlo."],
    ["infischiarsene di", "importarle un bledo", "Se ne infischia del regolamento."],
    ["prendersela comoda", "tomárselo con calma", "Se la prende comoda."],
    ["prendersela con", "agarrársela con", "Se la prende con tutti."]]},
  "ex": [["*Sta a te* decidere.", "Te toca a vos decidir."],
   ["*Non sta a me* giudicare.", "No me corresponde a mí juzgar."],
   ["Ha finito *con l'accettare*.", "Terminó aceptando."],
   ["*Me ne infischio* delle critiche.", "Me importan un bledo las críticas."],
   ["*Se l'è presa comoda*, come sempre.", "Se lo tomó con calma, como siempre."]]},
]},

46: {
"intro": ("Con un final distinto, una palabra italiana se achica, se agranda, se vuelve cariñosa o "
   "se burla: *casetta*, *librone*, *tempaccio*. Nosotros hacemos casi todo con «-ito». Esta"
   " semana ves cómo eligen ellos."),
"blocks": [
 {"h": "Casetta, librone, tempaccio, boccuccia",
  "r": ("*-ino*, *-etto* y *-ello* achican o dan cariño, *casetta*. *-one* agranda, *librone*. "
   "*-accio* es despectivo, *tempaccio*. *-uccio* es tierno, *boccuccia*."),
  "table": {"head": ["Sufijo", "Valor", "Ejemplos"],
   "rows": [["-ino / -ina", "chico, con cariño", "gattino (gatito), sorellina (hermanita)"],
    ["-etto / -etta", "chico, con cariño", "casetta (casita), poveretto (pobrecito)"],
    ["-ello / -ella", "chico, con cariño o con sorna", "alberello (arbolito), cattivello (pícaro)"],
    ["-one / -ona", "grande, aumentativo", "librone (librazo), pigrone (vagoneta)"],
    ["-accio / -accia", "feo, malo, despectivo", "tempaccio (tiempo horrible), parolaccia (mala palabra)"],
    ["-uccio / -uccia", "chico, con cariño; o poca cosa", "caruccio (lindito), Mariuccia (Mariíta)"],
    ["-astro / -astra", "despectivo; con colores, «-uzco»", "poetastro (poeta malo), giallastro (amarillento)"],
    ["-otto / -ottello", "algo grande o regordete, con cariño", "grassottello (gordito), ragazzotto (muchachote)"]]},
  "ex": [["Abbiamo un gatt*ino*.", "Tenemos un gatito."],
   ["Vivono in una cas*etta* al mare.", "Viven en una casita en la playa."],
   ["È un libr*one* di mille pagine.", "Es un librazo de mil páginas."],
   ["Che temp*accio*!", "¡Qué tiempo horrible!"]],
  "warn": "Con *-one*, muchas femeninas se vuelven masculinas: *la porta*, *il portone*.",
  "more": [("A veces se mete una consonante de apoyo: *cane → cagnolino* (perrito), *posto → "
    "posticino* (lugarcito lindo), *pezzo → pezzetto*. Y *simpatico → simpaticone*: alguien "
    "muy simpático.")]},

 {"h": "Tacchino, mattone: los que engañan",
  "r": ("No todo lo que termina en *-ino* o en *-one* es chico o grande. *Il tacchino* es el "
   "pavo, no un taco chico, y *il mattone*, el ladrillo. Son palabras con vida propia."),
  "ex": [["Mi si è staccato un bott*one*.", "Se me salió un botón."],
   ["Il post*ino* è già passato.", "El cartero ya pasó."],
   ["Un muro di matt*oni*.", "Una pared de ladrillos."],
   ["Una fetta di focacc*ia*.", "Una porción de focaccia (un pan)."]],
  "more": [("Otros: *il burrone* (el barranco), *il montone* (el carnero), *il mattone* (el ladrillo,"
    " no un *matto* grande). Ante la duda, buscalos en el diccionario como palabra propia."),
   ("Otros nacieron alterados y se volvieron palabra propia: *il portone* (de *porta*), *il "
    "pallone* (la pelota de fútbol, de *palla*), *il fumetto* (la historieta, de *fumo*: el "
    "globito de humo). *-astro* con colores y sabores es «-uzco» y poco agradable: "
    "*giallastro*, *dolciastro*; con personas, despectivo: *poetastro*.")]},

 {"h": "Carino, benino, prestino",
  "r": ("También funciona con adjetivos, *carino*, *piccolino*, y con palabras como *bene* y "
   "*presto*: *sto benino*, *è prestino*, es tempranito. Igual que nuestro «cerquita» o "
   "«despacito»."),
  "ex": [["Prendiamo un *caffettino*?", "¿Tomamos un cafecito?"],
   ["Arrivo fra un *attimino*.", "Llego en un segundito."],
   ["Che *freddino*!", "¡Qué fresquito!"],
   ["Ha una *macchinona*.", "Tiene un autazo."],
   ["Che *giornataccia*!", "¡Qué día de porquería!"]]},

 {"h": "Rifare, scontento, strapieno",
  "r": ("Un pedacito adelante también cambia la palabra. *Ri-* es «otra vez»: *rifare*, volver a "
    "hacer. *S-* da vuelta el sentido: *scontento*, descontento. *Stra-* exagera: "
    "*strapieno*, llenísimo."),
  "p": [("Con un verbo, *s-* muchas veces es sacar o deshacer: *sbucciare*, pelar; *smontare*, "
     "desarmar. Y *mal-* es «mal», como en castellano: *maleducato*, maleducado.")],
  "table": {"head": ["Prefijo", "Sentido", "Ejemplo"],
   "rows": [["ri-", "de nuevo", "rifare (rehacer), rivedere (volver a ver)"],
    ["s-", "negación o contrario", "scontento (descontento), sfortuna (mala suerte)"],
    ["s- (con verbos)",
     "sacar, quitar; o reforzar",
     "sbucciare (pelar), scongelare (descongelar), smontare (desarmar), sbattere (golpear)"],
    ["in- / im- / dis-", "negación", "incapace, impossibile, disonesto"],
    ["pre-", "antes", "prevedere (prever), prenotare (reservar)"],
    ["stra- / super- / iper-", "exceso", "strapieno (llenísimo), ipersensibile"],
    ["mal-", "mal", "maleducato, malinteso (malentendido)"]]},
  "ex": [["Te lo *ri*spiego.", "Te lo vuelvo a explicar."],
   ["Il treno era *stra*pieno.", "El tren estaba llenísimo."],
   ["Sono *s*contento del risultato.", "Estoy descontento con el resultado."],
   ["È un ragazzo *mal*educato.", "Es un chico maleducado."]]},

 {"h": "Cagnolino, libriccino: cuando se estira",
  "r": ("Algunas palabras necesitan un puente antes del final: *cane* da *ca**gnol**ino*, "
   "perrito; *libro*, *libr**icc**ino*. Y las que tienen *c* o *g* ponen una *h* para sonar "
   "igual: *banco*, *ban**ch**etto*."),
  "table": {"head": ["Base", "Alterado", "Qué pasa"],
   "rows": [["bastone", "bastoncino", "puente -c-"],
    ["fiore", "fiorellino", "puente -ell-"],
    ["cane", "cagnolino", "cambia la raíz y suma -ol-"],
    ["pioggia", "pioggerellina", "puente -er- y -ell-"],
    ["porto", "porticciolo", "puente -icci- + -olo"],
    ["amico, poco", "amichetto, pochino", "c dura + i/e: entra la h"],
    ["lago, lungo", "laghetto, lunghetto", "g dura + i/e: entra la h"],
    ["camicia, bacio", "camicetta, bacino", "-cia / -cio pierde la i"]]},
  "ex": [["Un *bastoncino* di pane.", "Un palito de pan."],
   ["Ha un *cagnolino* nero.", "Tiene un perrito negro."],
   ["Una *pioggerellina* fastidiosa.", "Una llovizna molesta."],
   ["È un *amichetto* di mio figlio.", "Es un amiguito de mi hijo."],
   ["Ce n'è *pochino*.", "Queda muy poquito."]],
  "warn": "*Canino* existe, pero es el colmillo."},

 {"h": "No todo se achica",
  "r": ("A nosotros «-ito» nos sale con cualquier cosa, «un cafecito», «un ratito». El italiano "
    "elige más: no a toda palabra le queda cualquier final. Usá los que escuches, y para lo "
    "demás decí *piccolo*."),
  "table": {"head": ["Español", "Italiano", "Trampa"],
   "rows": [["casita", "casetta", "*casina* es regional; *casino* es un lío"],
    ["poquito", "pochino, pochetto", "el español pone -qu-; el italiano, -ch-"],
    ["librazo", "librone", "*libraccio* es un libro malo, no grande"],
    ["quedar mal / quedar muy bien", "fare una figuraccia / una figurona", "el sufijo da el juicio: *-accia* critica, *-ona* elogia"]]},
  "ex": [["Abitiamo in una *casetta*.", "Vivimos en una casita."],
   ["Che *libraccio*!", "¡Qué libro espantoso!"],
   ["Sei un *chiacchierone*.", "Sos un charlatán."],
   ["Non fare il *brontolone*.", "No seas gruñón."],
   ["È un *mangione*.", "Es un glotón."]],
  "warn": ("Pegado a un verbo, *-one* nombra a alguien que lo hace mucho: *chiacchierone*, "
   "charlatán; *brontolone*, gruñón.")},

 {"h": "Auto-, tele-, micro-, eco-",
  "r": ("Son los mismos que en castellano y quieren decir lo mismo: *autoritratto*, autorretrato;"
   " *microonde*, microondas; *ecologico*. Una para acordarse: *il telecomando* es el "
   "control remoto."),
  "table": {"head": ["Prefissoide", "Sentido", "Ejemplos"],
   "rows": [["auto-", "de uno mismo", "autostima, autocritica"],
    ["tele-", "a distancia", "telelavoro, telecomando"],
    ["micro- / macro-", "muy pequeño / muy grande", "microonde, macroeconomia"],
    ["multi- / poli-", "muchos", "multietnico, polifunzionale"],
    ["eco-", "ambiente", "ecosistema, ecoturismo"]]},
  "ex": [["Faccio *tele*lavoro due giorni.", "Trabajo dos días a distancia."],
   ["Ha poca *auto*stima.", "Tiene poca autoestima."],
   ["Scaldalo nel *micro*onde.", "Calentalo en el microondas."],
   ["Vive in un quartiere *multi*etnico.", "Vive en un barrio multiétnico."],
   ["Ho preso il *tele*comando.", "Agarré el control remoto."]]},
]},

47: {
"intro": ("Unas veinte personas, tres cuartos, el veinte por ciento, doscientos gramos de jamón. "
   "Son frases cortas y muy usadas, y casi todas se arman de una sola manera. Conviene "
   "aprenderlas enteras."),
"blocks": [
 {"h": "Una ventina di persone: unos veinte",
  "r": ("«Unas veinte personas» es *una ventina **di** persone*. Igual *una decina*, *una "
   "trentina*, *un centinaio* (cien), *un migliaio* (mil) y *un paio*, que es «un par»."),
  "p": ["Llevan siempre *di*."],
  "table": {"head": ["Forma", "Sentido", "Ejemplo"],
   "rows": [["una decina, una ventina", "unos diez, unos veinte", "una ventina di persone"],
    ["un centinaio / centinaia", "un centenar / centenares", "centinaia di libri"],
    ["un migliaio / migliaia", "un millar / miles", "migliaia di euro"],
    ["un paio / paia", "un par / pares", "un paio di scarpe"],
    ["una dozzina", "una docena", "una dozzina di uova"],
    ["circa / all'incirca", "aproximadamente", "circa dieci"],
    ["più o meno", "más o menos", "più o meno alle tre"]]},
  "ex": [["C'erano *una ventina di* persone.", "Había unas veinte personas."],
   ["Ho *un paio di* domande.", "Tengo un par de preguntas."],
   ["Ha *centinaia di* libri.", "Tiene cientos de libros."],
   ["Costa *circa* dieci euro.", "Cuesta unos diez euros."]],
  "warn": ("*Centinaio*, *migliaio* y *paio* hacen el plural en *-a* y pasan a femenino: *le "
   "centinaia*, *due paia*.")},

 {"h": "Fracciones",
  "r": ("*La metà* (la mitad), *un terzo*, *un quarto*, *due terzi*, *tre quarti*. Y *il doppio* "
   "y *il triplo*."),
  "ex": [["Ho letto *metà* del libro.", "Leí la mitad del libro."],
   ["*Un quarto* d'ora.", "Un cuarto de hora."],
   ["*Due terzi* degli studenti sono d'accordo.", "Dos tercios de los estudiantes están de acuerdo."],
   ["Costa *il doppio*.", "Cuesta el doble."]],
  "warn": ("«Medio» es *mezzo* y cambia: *mezza bottiglia*, *mezzo chilo*. *Metà* es la mitad de "
   "algo: *metà della bottiglia*.")},

 {"h": "Il venti per cento",
  "r": ("Llevan siempre artículo: ***il** venti per cento degli studenti*. Delante de *otto* y "
    "*undici* se acorta: ***l'**8%*. Se pega como cualquier otro: ***del** 20%*, ***al** 5%*."),
  "ex": [["*Il 30%* degli studenti sono stranieri.", "El 30% de los estudiantes son extranjeros."],
   ["*Il 20%* degli italiani vive qui.", "El 20% de los italianos vive acá."],
   ["Ha preso *l'8%* dei voti.", "Sacó el 8% de los votos."]]},

 {"h": "Due etti di prosciutto, tre euro al chilo",
  "r": ("En el negocio se pide por *etto*, que son cien gramos: *due etti di prosciutto*, "
   "doscientos gramos de jamón. El precio va con *a*: *tre euro **al** chilo*, tres euros el"
   " kilo."),
  "ex": [["*Un chilo di* mele, per favore.", "Un kilo de manzanas, por favor."],
   ["*Due etti* di prosciutto.", "Doscientos gramos de jamón."],
   ["*Mezzo litro* di latte.", "Medio litro de leche."],
   ["*Quant'è*?", "¿Cuánto es?"],
   ["Costa dieci euro *al chilo*.", "Cuesta diez euros el kilo."]]},

 {"h": "Tre per tre fa nove",
  "r": ("*Più* (más), *meno* (menos), *per* (por), *diviso* (dividido), *fa* (da): *tre **per** "
   "tre **fa** nove*. Los números se escriben como acá, con coma para los decimales y punto "
   "para los miles."),
  "ex": [["Due *più* due *fa* quattro.", "Dos más dos son cuatro."],
   ["Dieci *diviso* due fa cinque.", "Diez dividido dos da cinco."],
   ["3,5 = tre *virgola* cinque", "tres coma cinco"],
   ["Costa *1.500* euro.", "Cuesta mil quinientos euros."]]},

 {"h": "Ordinales",
  "r": ("Un repaso. Los diez primeros, de memoria. Desde el once, sacás la vocal final y ponés "
   "*-esimo*: *undicesimo*, *ventesimo*. Los que terminan en *tre* y en *sei* la conservan: "
   "*ventitreesimo*."),
  "table": {"head": ["Número", "Ordinal", "Nota"],
   "rows": [["1 a 10",
     "primo, secondo, terzo, quarto, quinto, sesto, settimo, ottavo, nono, decimo",
     "concuerdan: la terza volta"],
    ["11, 12, 16", "undicesimo, dodicesimo, sedicesimo", "se cae la -i final"],
    ["20, 30", "ventesimo, trentesimo", "se cae la vocal final"],
    ["21, 23, 26", "ventunesimo, ventitreesimo, ventiseiesimo", "-uno pierde la -o; -tre y -sei conservan la vocal"],
    ["100, 1000", "centesimo, millesimo", "se cae la vocal final"]]},
  "ex": [["Abita al *terzo* piano.", "Vive en el tercer piso."],
   ["È la *quinta* volta che chiamo.", "Es la quinta vez que llamo."],
   ["Sono arrivato *undicesimo*.", "Llegué undécimo."],
   ["Siamo nel *ventunesimo* secolo.", "Estamos en el siglo veintiuno."],
   ["Il *primo* maggio è festa.", "El primero de mayo es feriado."]]},

 {"h": "Il Cinquecento, il Novecento, nel 1861",
  "qq": [{"prompt": "¿Qué es «il Settecento»?",
    "answer": "el siglo XVIII",
    "options": ["el siglo XVIII", "el siglo VII", "el siglo XVII"],
    "why": "*Settecento* son los años 1700, el siglo XVIII. El siglo VII es *il settimo secolo*."},
   {"prompt": "Completá",
    "stem": "È nato ___ 1985.",
    "answer": "nel",
    "options": ["nel", "in", "il"],
    "why": "El año lleva artículo: *in* + *il 1985* = *nel 1985*."}],
  "r": ("Para los siglos, los italianos cuentan los cientos: *il Cinquecento* son los años mil "
   "**quinientos**, el siglo XVI. *Il Novecento*, los mil novecientos, el XX."),
  "p": ["Los años llevan artículo: ***nel** 1861*."],
  "table": {"head": ["Italiano", "Significa", "Ejemplo"],
   "rows": [["il Trecento", "el siglo XIV (los 1300)", "Dante scrisse nel Trecento."],
    ["il Quattrocento", "el siglo XV (los 1400)", "Firenze nel Quattrocento."],
    ["il Cinquecento", "el siglo XVI (los 1500)", "Pittori del Cinquecento."],
    ["il Settecento", "el siglo XVIII (los 1700)", "Una chiesa del Settecento."],
    ["il Novecento", "el siglo XX (los 1900)", "La letteratura del Novecento."],
    ["il ventesimo secolo", "el siglo XX (con ordinal)", "Nel ventesimo secolo."],
    ["gli anni Sessanta", "los años sesenta", "Negli anni Sessanta."]]},
  "ex": [["Michelangelo dipinse la Sistina *nel Cinquecento*.", "Miguel Ángel pintó la Sixtina en el siglo XVI."],
   ["*Il Novecento* è *il ventesimo secolo*.", "El Novecientos es el siglo XX."],
   ["È nato *nel* 1990.", "Nació en 1990."],
   ["Musica degli *anni Sessanta*.", "Música de los años sesenta."]]},

 {"h": "Del pane, qualche amico, alcuni amici: repaso",
  "r": ("Para no decir cuánto: *del pane*, *un po' di pane*, *degli amici*, *alcuni amici* o "
   "*qualche amico*. La última va siempre en singular, con el verbo también: *qualche amico "
   "**è venuto***."),
  "table": {"head": ["Forma", "Va con", "Ejemplo"],
   "rows": [["del, dello, della, dell'", "incontable singular", "Bevo del vino."],
    ["dei, degli, delle", "plural indefinido", "Ho comprato dei libri."],
    ["un po' di", "incontable", "un po' di sale"],
    ["qualche", "singular, sentido plural", "qualche libro"],
    ["alcuni, alcune", "plural", "alcuni libri"]]},
  "ex": [["Compro *dell'*acqua e *delle* mele.", "Compro agua y unas manzanas."],
   ["Ho *un po' di* tempo.", "Tengo un poco de tiempo."],
   ["Ho invitato *alcuni* amici.", "Invité a algunos amigos."],
   ["*Qualche* amico è venuto.", "Vinieron algunos amigos."]],
  "tip": "Si negás, no se pone nada: *non ho pane*."},

 {"h": "È aumentato del 3%, è sceso al 4%",
  "r": ("Una letra cambia el dato. *È aumentato **del** 3%* dice cuánto subió. *È sceso **al** "
   "4%* dice adónde llegó."),
  "table": {"head": ["Expresión", "Sentido", "Ejemplo"],
   "rows": [["aumento / calo di + %", "subida / caída", "un calo del 2%"],
    ["passare da... a...", "pasar de... a...", "dal 4 al 6%"],
    ["oltre, più di / meno di, quasi, circa", "límites y aproximación", "oltre il 10%"],
    ["dimezzare, raddoppiare, triplicare", "reducir a la mitad, duplicar, triplicar", "i costi sono triplicati"],
    ["il doppio, il triplo", "múltiplos", "il doppio del 2010"]]},
  "ex": [["I prezzi sono aumentati *del 3,2%*.", "Los precios aumentaron un 3,2%."],
   ["Il tasso è passato *dal 4 al 6 per cento*.", "La tasa pasó del 4 al 6 por ciento."],
   ["Un calo *di due punti percentuali*.", "Una caída de dos puntos porcentuales."],
   ["*Oltre un terzo* delle imprese ha chiuso.", "Más de un tercio de las empresas cerró."],
   ["Il fatturato è *quasi raddoppiato*.", "La facturación casi se duplicó."]]},
]},

48: {
"intro": ("«El pan lo compro yo», «es él el que llamó», «llegó Marco»: mover las palabras cambia lo"
   " que se destaca. El rioplatense lo hace todo el tiempo, y el italiano también. Acá tu "
   "manera de hablar te ayuda."),
"blocks": [
 {"h": "Il pane lo compro io",
  "r": ("Podés poner adelante eso de lo que hablás y retomarlo con *lo*, *la* o *ne*: *il pane "
   "**lo** compro io*. Es exactamente «el pan lo compro yo», y se usa igual de seguido."),
  "p": [("En los libros y en algunos ejercicios esto se llama *dislocación*: una parte de la frase"
    " cambia de lugar y una palabrita queda guardando el sitio.")],
  "ex": [["*Il pane lo* compro io.", "El pan lo compro yo."],
   ["*A Marco* non *gli* ho detto niente.", "A Marco no le dije nada."],
   ["*Di soldi* non *ne* ho.", "Plata no tengo."],
   ["*Questo film l'*ho già visto.", "Esta película ya la vi."],
   ["*Che sia bravo*, lo sanno tutti.", "Que es bueno, lo saben todos."]],
  "warn": ("Si es una persona, sin «a»: *Marco lo conosco bene*. Y en pasado, el final copia: *le "
   "chiavi, dove **le** hai mess**e**?*"),
  "more": [("Una frase entera con *che* también puede ir adelante, como tema. Entonces lleva "
    "**congiuntivo**, aunque cuente un hecho: *che sia bravo, lo sanno tutti*; *che fosse "
    "stanco, si vedeva*. El castellano ahí pone indicativo («que estaba cansado, se notaba»).")]},

 {"h": "Lo compro io, il pane",
  "r": ("También al revés: primero *lo* y al final aclarás qué era: *lo compro io, **il pane***; "
   "*l'hai vista, **la partita**?*, ¿lo viste, el partido? Es de la charla, y suena cercano."),
  "ex": [["Non *ci* credo, *a queste storie*.", "No me las creo, estas historias."],
   ["*L'*ho vista ieri, *Maria*.", "La vi ayer, a María."],
   ["Ce *l'*hai, *il biglietto*?", "¿Lo tenés, el boleto?"]]},

 {"h": "È Marco che ha telefonato",
  "r": ("Para señalar a uno y no a otro: ***è** Marco **che** ha telefonato*, el que llamó es "
   "Marco. *È domani **che** parto*, es mañana cuando me voy."),
  "p": [("En los libros se llama *frase escindida*, que es «partida en dos»: *è Marco*, por un "
    "lado, y *che ha telefonato*, por el otro.")],
  "ex": [["*È* Marco *che* ha telefonato.", "Fue Marco el que llamó."],
   ["*È* per questo *che* sono venuto.", "Es por esto que vine."],
   ["*Sono* io *che* ho sbagliato.", "Soy yo el que se equivocó."],
   ["*È stato* Marco *a* telefonare.", "Fue Marco el que llamó."]],
  "tip": "Con una persona, más corto: *è stato Marco **a telefonare***.",
  "more": [("Pariente cercano: *c'è* + persona + *che*, para contar una novedad: *c'è tuo fratello "
    "che ti cerca* (te está buscando tu hermano), *c'è un signore che vuole parlarti*."),
   ("Pseudoescindida: *quello che* (o *ciò che*) + verbo + *è*: *quello che voglio è "
    "riposare* (lo que quiero es descansar), *ciò che mi preoccupa è il prezzo*. Ojo con «lo "
    "que pasa es que»: *il fatto è che*, nunca «quello che passa».")]},

 {"h": "È arrivato Marco",
  "r": ("Si la noticia es quién, va detrás, igual que en castellano: *è arrivato **Marco***, "
   "llegó Marco; *è successa **una cosa***, pasó algo."),
  "ex": [["È arrivato *Marco*.", "Llegó Marco."],
   ["Mi ha telefonato *tua sorella*.", "Me llamó tu hermana."],
   ["C'è *un problema*.", "Hay un problema."],
   ["Manca *il sale*.", "Falta la sal."]]},

 {"h": "Bella, questa! Lo que va primero pesa más",
  "r": ("Lo que ponés adelante se destaca: ***bella**, questa!*, ¡linda, esta!; ***a Roma** "
   "voglio andare, non a Milano*. En una charla se nota con la voz."),
  "ex": [["*Bello*, questo quadro!", "¡Lindo, este cuadro!"],
   ["*Stanco* sono, non malato.", "Cansado estoy, no enfermo."],
   ["*Di lavorare* non ha nessuna voglia.", "Ganas de trabajar no tiene ninguna."]],
  "warn": "Es para destacar una cosa. Si das vuelta todas las frases, ya no se destaca nada."},

 {"h": "Che entri! Che sia partito?",
  "q": [{"prompt": "¿Qué quiere decir? «Che sia già partito?»",
    "answer": "¿Se habrá ido ya?",
    "options": ["¿Se habrá ido ya?", "¡Que se vaya ya!", "Ya se fue."],
    "why": "*Che* + congiuntivo passato, en pregunta, es una sospecha: ¿se habrá ido?"},
   {"prompt": "¿Qué quiere decir? «Che entri pure!»",
    "answer": "Que pase nomás.",
    "options": ["Que pase nomás.", "¿Habrá entrado?", "Entró igual."],
    "why": "*Che* + congiuntivo presente, en exclamación, es un deseo o un permiso: que pase."}],
  "r": ("*Che* solo, con congiuntivo, sirve para una orden a otro, ***che entri!***, ¡que entre!,"
   " y para una duda, ***che sia partito?***, ¿se habrá ido?"),
  "ex": [["*Che entri* pure!", "¡Que pase nomás!"],
   ["*Che aspetti*: sono occupato.", "Que espere: estoy ocupado."],
   ["*Che sia* già *partito*?", "¿Se habrá ido ya?"],
   ["*Sia chiaro*: domani non si lavora.", "Que quede claro: mañana no se trabaja."],
   ["*Viva* gli sposi!", "¡Vivan los novios!"]],
  "tip": "Dos frases hechas: *sia chiaro*, que quede claro, y *non sia mai!*, ¡Dios no lo permita!"},

 {"h": "Diamoci del tu: pasar al tuteo",
  "r": ("Con un desconocido se empieza de *Lei*. El que propone tutearse es el mayor o el de más "
   "rango, y lo dice: ***diamoci del tu***, ¿nos tuteamos? Hasta ese momento, *Lei*."),
  "ex": [["Possiamo *darci del tu*?", "¿Podemos tutearnos?"],
   ["*Mi dia pure del tu*, signora.", "Tutéeme nomás, señora."],
   ["Buongiorno, *dottore*. Ha un minuto?", "Buen día, doctor. ¿Tiene un minuto?"],
   ["Ragazzi, *venite* anche *voi*?", "Chicos, ¿vienen ustedes también?"]],
  "tip": "*Dottore* y *dottoressa* no son solo los médicos: se usa con cualquiera que tenga un título.",
  "more": [("El *voi* de cortesía para una sola persona (*come state?* a un señor) sobrevive en el "
    "sur y en el habla de los mayores; en el norte suena anticuado. Para ustedes, plural, "
    "*voi* es lo normal en todas partes.")]},

 {"h": "Gli per «a ella», ci ho, a me mi: lo que se oye",
  "r": ("Al hablar, los italianos hacen cosas que los libros corrigen: *gli* también para ella, "
   "*a me mi piace*, *che* para todo. Entendelas y no las corrijas. Al escribir, usá la "
   "forma de los libros."),
  "table": {"head": ["Se oye", "Por", "Escrito formal"],
   "rows": [["gli dico (a ella)", "le dico", "Le dico la verità."],
    ["gli dico (a ellos; hoy también se escribe)", "dico loro", "Dico loro la verità."],
    ["lui, lei, loro sujeto", "egli, ella, essi (textos formales o antiguos)", "Lui è partito: vale en los dos"],
    ["penso che è vero", "penso che sia vero", "Penso che sia vero."],
    ["a me mi piace", "a me piace / mi piace", "Mi piace."],
    ["ci ho fame", "ho fame", "Ho fame."],
    ["che polivalente: la casa che ci abito", "in cui abito", "La casa in cui abito."],
    ["il giorno che sei arrivato", "vale también escrito (= in cui)", "Il giorno in cui / che sei arrivato."],
    ["sbrigati, che è tardi (che causal)", "perché, ché", "Sbrigati, perché è tardi."],
    ["mo', tipo / cioè (como muletilla)", "adesso, per esempio, — (sacarlo)", "Adesso."]]},
  "ex": [["A Maria *le* ho detto di venire.",
    "A María le dije que viniera. En la charla se oye «gli ho detto» también para ella."],
   ["*A me piace* il mare.", "A mí me gusta el mar. En la charla: «a me mi piace»."],
   ["Penso che *sia* vero.", "Creo que es cierto. En la charla: «penso che è vero»."]]},

 {"h": "Il weekend, i weekend; la mail",
  "q": [{"prompt": "«Compré dos computadoras.»",
    "stem": "Ho comprato ___.",
    "answer": "due computer",
    "options": ["due computer", "due computers", "dei computers"],
    "why": "Las palabras inglesas no llevan *-s* en italiano: *un computer*, *due computer*."},
   {"prompt": "«Te mando un mail.»",
    "stem": "Ti mando ___ mail.",
    "answer": "una",
    "options": ["una", "un", "uno"],
    "why": "*Mail* es femenino, por *la posta*: *una mail*."}],
  "r": ("Las palabras que vienen de afuera no cambian en plural: *i weekend*, *i computer*, *i "
   "film*. Y toman el género de la palabra italiana: *la mail*, como *la lettera*."),
  "table": {"head": ["Préstamo", "Género y plural", "Castellano"],
   "rows": [["il weekend", "masc.; i weekend (= il fine settimana)", "el fin de semana"],
    ["il computer", "masc.; i computer", "la computadora"],
    ["la mail, l'email", "fem. (como la posta); le mail", "el mail"],
    ["il curriculum", "masc.; i curriculum", "el currículum"],
    ["ad hoc", "invariable", "a medida, para eso"],
    ["una tantum", "invariable", "por única vez"],
    ["pro capite", "invariable", "per cápita"]]},
  "ex": [["Ho mandato *il curriculum* a tre aziende.", "Mandé el currículum a tres empresas."],
   ["Ti mando *una mail* stasera.", "Te mando un mail esta noche."],
   ["Ho comprato due *computer* nuovi.", "Compré dos computadoras nuevas."],
   ["Hanno creato una commissione *ad hoc*.", "Crearon una comisión especial."],
   ["Il reddito *pro capite* è salito.", "El ingreso per cápita subió."]]},

 {"h": "Dante nasce nel 1265: contar en presente",
  "q": [{"prompt": "En una biografía: «Leopardi nasce a Recanati nel 1798.» ¿Por qué presente?",
    "answer": "Es el presente histórico de las biografías.",
    "options": ["Es el presente histórico de las biografías.", "Es un error: debería ir en passato remoto.", "Habla de algo que pasa hoy."],
    "why": ("Con una fecha pasada, *nasce* cuenta el pasado como si pasara ahora. *Nacque* también "
     "iría: no es un error, es estilo.")},
   {"prompt": "En un diario: «Alle 7 il treno lasciava Milano; alle 7.10 deragliava.» ¿Qué cuenta el imperfetto?",
    "answer": "Hechos puntuales, contados como en una película.",
    "options": ["Hechos puntuales, contados como en una película.", "Algo que el tren hacía todos los días.", "Un pedido cortés."],
    "why": "Es el imperfetto de los diarios: cuenta lo que pasó una vez como si lo estuvieras viendo."}],
  "r": ("En las biografías y en las crónicas, lo que pasó se cuenta en presente: *Dante "
    "**nasce** a Firenze nel 1265*, Dante nace en Florencia en 1265. En castellano también "
    "se hace, para que parezca que lo estás viendo. Se llama presente histórico."),
  "p": [("Al charlar hacemos lo mismo: «ayer estoy en la fila y de repente llega un tipo». En "
     "italiano, *a un certo punto **arriva** un tizio*."),
    ("En los diarios vas a leer otra manera. Algo que pasó una sola vez aparece con la forma "
     "de «era» y «dormía»: *il giorno dopo, il ministro si **dimetteva***, al día siguiente "
     "el ministro renunció. No es una costumbre: lo cuentan como si fuera una película.")],
  "ex": [["Dante *nasce* a Firenze nel 1265 e *muore* a Ravenna nel 1321.",
    "Dante nace en Florencia en 1265 y muere en Rávena en 1321."],
   ["Nel 1860 Garibaldi *parte* da Quarto con mille uomini.", "En 1860 Garibaldi parte de Quarto con mil hombres."],
   ["Il giorno dopo, il ministro *si dimetteva*.",
    "Al día siguiente, el ministro renunció (crónica en imperfetto)."],
   ["Ieri sono in fila alla posta e a un certo punto *arriva* un tizio che *passa* davanti a tutti.",
    "Ayer estoy en la fila del correo y de repente llega un tipo que se cuela adelante de todos."]],
  "warn": "Elegí un tiempo y seguilo. No pases de *nasce* a *morì* en el mismo texto."},
]},

49: {
"intro": ("Para escribir un texto que convenza hacen falta tres cosas: unir las ideas con la "
   "palabra justa, no repetir y ordenar los párrafos. Esta semana vas de a una, con ejemplos"
   " que después podés usar en tus propios textos."),
"blocks": [
 {"h": "Tuttavia, pertanto, inoltre: para escribir",
  "q": [{"prompt": "¿Qué conector sirve para oponer?",
    "answer": "tuttavia",
    "options": ["tuttavia", "inoltre", "pertanto"],
    "why": "*Tuttavia* es «sin embargo»: opone. *Inoltre* suma y *pertanto* concluye."},
   {"prompt": "¿Qué conector expresa una consecuencia?",
    "answer": "pertanto",
    "options": ["pertanto", "altresì", "ovvero"],
    "why": "*Pertanto* es «por lo tanto». *Altresì* es «también», y *ovvero*, «o sea»."}],
  "r": ("Al escribir algo formal, las palabras que unen las ideas también cambian. «Pero» pasa a "
    "ser *tuttavia*. «Así que» pasa a ser *pertanto*. «Además» es *inoltre*, y «por otro "
    "lado», *d'altro canto*."),
  "p": [("No hace falta que uses todas las de la tabla. Con cuatro bien elegidas alcanza. Lo que "
     "se nota al leer es que repitas siempre la misma.")],
  "table": {"head": ["Función", "Formas", "Ejemplo"],
   "rows": [["añadir",
     ("inoltre (además), per di più (encima), altresì (asimismo), nonché (así como, y además), "
      "non solo... ma anche"),
     "Inoltre, i costi sono aumentati."],
    ["sumar dos",
     "sia... sia / sia... che (tanto... como), come pure (y también), né... né (ni... ni)",
     "Parla sia inglese sia francese."],
    ["oponer",
     ("tuttavia (sin embargo), ciononostante (pese a eso), per contro / d'altro canto (en "
      "cambio, por otro lado)"),
     "Tuttavia, il problema resta."],
    ["reforzar con un dato sabido", "del resto, d'altronde (después de todo, por otra parte)", "Non mi stupisce: del resto, si allenava ogni giorno."],
    ["conceder",
     "certo... tuttavia (es cierto que... pero), se è vero che... è altrettanto vero che",
     "Certo, è caro; tuttavia conviene."],
    ["excluir", "tranne, salvo (excepto), a parte (aparte de)", "Mangio tutto tranne il pesce."],
    ["causa",
     "in quanto (ya que), poiché, dal momento che (dado que), a causa di (a causa de)",
     "Non è venuto in quanto era malato."],
    ["consecuencia",
     ("di conseguenza (en consecuencia), pertanto (por lo tanto), ne consegue che (se deduce "
      "que), sicché (así que)"),
     "Pertanto la proposta va respinta."],
    ["ejemplificar",
     ("ad esempio (por ejemplo), in particolare, segnatamente (en especial), basti pensare a "
      "(basta pensar en)"),
     "Basti pensare a Roma."],
    ["reformular",
     "ovvero, vale a dire, in altri termini (o sea, es decir, en otras palabras)",
     "Il 2%, ovvero pochissimo."],
    ["concluir",
     ("in conclusione, in definitiva (en definitiva), tutto sommato (a fin de cuentas), in "
      "ultima analisi"),
     "In definitiva, è necessaria."]]},
  "ex": [["*Inoltre*, i costi sono aumentati.", "Además, los costos aumentaron."],
   ["*Tuttavia*, il problema resta.", "Sin embargo, el problema sigue."],
   ["*Pertanto* la proposta va respinta.", "Por lo tanto, la propuesta debe rechazarse."],
   ["*In definitiva*, la riforma è necessaria.", "En definitiva, la reforma es necesaria."]]},

 {"h": "Qualora, purché, senza che: repaso",
  "r": ("A los de la semana 28 sumá dos que son de escribir: *qualora* (en caso de que) y *a "
   "condizione che* (con la condición de que). Todos con el verbo cambiado: *qualora **ci "
   "siano** problemi*."),
  "table": {"head": ["Conector nuevo", "Significa", "Ejemplo"],
   "rows": [["qualora, nel caso in cui", "en caso de que", "Qualora piovesse, resteremmo a casa."],
    ["a condizione che", "con la condición de que", "Vengo a condizione che tu venga."],
    ["senza che", "sin que", "È uscito senza che lo vedessi."],
    ["mettiamo che, supponiamo che", "supongamos que", "Mettiamo che tu vinca."]]},
  "ex": [["*Qualora ci fossero* problemi, avvisateci.", "En caso de que hubiera problemas, avísennos."],
   ["È uscito *senza che* nessuno lo *vedesse*.", "Salió sin que nadie lo viera."]]},

 {"h": "Va detto che, risulta evidente che",
  "r": ("Para sostener una idea sin decir «yo pienso», *va detto che…*, hay que decir que; "
   "*risulta evidente che…*, queda claro que; *si tratta di…*, se trata de."),
  "p": ["Una por párrafo. Si ponés tres, el texto se vuelve pesado."],
  "table": {"head": ["Fórmula", "Significa", "Ejemplo"],
   "rows": [["va detto che", "hay que decir que", "Va detto che il tema è complesso."],
    ["va rilevato che", "cabe señalar que", "Va rilevato che i dati mancano."],
    ["si tratta di", "se trata de", "Si tratta di una scelta difficile."],
    ["è opportuno", "es oportuno, conviene", "È opportuno intervenire."],
    ["occorre notare", "cabe notar", "Occorre notare un aumento."],
    ["risulta evidente", "resulta evidente", "Risulta evidente che serve tempo."],
    ["è lecito supporre", "es lícito suponer", "È lecito supporre che cresca."],
    ["non si può prescindere da", "no se puede prescindir de", "Non si può prescindere dai costi."],
    ["giova ricordare", "conviene recordar", "Giova ricordare che è gratis."]]},
  "ex": [["*Va detto che* il problema è complesso.", "Hay que decir que el problema es complejo."],
   ["*Si tratta di* una questione delicata.", "Se trata de un asunto delicado."],
   ["*Occorre precisare* che non tutti concordano.", "Cabe precisar que no todos coinciden."]]},

 {"h": "La questione, il fenomeno, ciò",
  "q": [{"prompt": "«L'inquinamento cresce: ___ preoccupa gli esperti.» Retomalo con una palabra más general.",
    "answer": "il fenomeno",
    "options": ["il fenomeno", "il provvedimento", "il personaggio"],
    "why": "*L'inquinamento* es algo que pasa: *il fenomeno*. *Provvedimento* es una medida."},
   {"prompt": "«Il governo ha approvato la riforma; ___ entrerà in vigore a gennaio.»",
    "answer": "tale provvedimento",
    "options": ["tale provvedimento", "tale persona", "tali questioni"],
    "why": "Una reforma es una medida, *un provvedimento*, y es una sola: *tale*, singular."},
   {"prompt": "Retomá toda la idea anterior: «I prezzi salgono. ___ comporta un aumento dei costi.»",
    "stem": "___ comporta un aumento dei costi.",
    "answer": "Ciò",
    "options": ["Ciò", "Ci", "Quello che"],
    "why": "Toda una idea se retoma con *ciò*. *Ci* no puede ser sujeto, y *quello che* pide otro verbo."}],
  "r": ("Para no repetir la misma palabra, volvé a nombrarla con otra más general: "
   "*l'inquinamento*, la contaminación, después ***il fenomeno***, ***il problema***, o "
   "simplemente ***ciò***, esto."),
  "ex": [["Il governo ha approvato la riforma; *tale provvedimento* entrerà in vigore a gennaio.",
    "El gobierno aprobó la reforma; dicha medida entrará en vigor en enero."],
   ["*Ciò* comporta un aumento dei costi.", "Ello implica un aumento de costos."],
   ["L'inquinamento cresce: *il fenomeno* preoccupa gli esperti.", "La contaminación crece: el fenómeno preocupa a los expertos."]],
  "more": [("Otros recursos: *il suddetto* (el mencionado), *quest'ultimo* (este último) y los "
    "pronombres *lo, ne, ci*: *se ne parla poco*, *ci torneremo*.")]},

 {"h": "Un texto que convence, en cinco pasos",
  "r": ("Contá de qué se trata, decí qué pensás, da tus razones, respondé a lo que diría el otro "
   "y cerrá. Con cuatro párrafos bien unidos alcanza."),
  "table": {"head": ["Parte", "Qué hace"],
   "rows": [["introduzione", "plantea el tema"],
    ["tesi", "tu posición, explícita"],
    ["argomenti", "dos o tres, con ejemplos"],
    ["controargomento", "lo reconocés y lo refutás: *certo..., tuttavia...*"],
    ["conclusione", "retoma la tesis sin repetirla textualmente"]]},
  "ex": [["*A mio avviso*, la riforma è necessaria.", "En mi opinión, la reforma es necesaria."],
   ["*Certo*, i costi sono alti; *tuttavia* i vantaggi sono maggiori.",
    "Es cierto que los costos son altos; sin embargo, las ventajas son mayores."],
   ["*In conclusione*, conviene investire nella scuola.", "En conclusión, conviene invertir en la escuela."]]},

 {"h": "L'aumento dei prezzi, all'arrivo del treno",
  "r": ("Al escribir, el italiano convierte la acción en una cosa: *i prezzi sono aumentati* se "
   "vuelve ***l'aumento** dei prezzi*, el aumento de los precios. La frase queda más corta y"
   " más formal."),
  "p": [("En los libros se llama *nominalizar*: cambiar el verbo por su sustantivo, *aumentare* "
    "por *l'aumento*.")],
  "table": {"head": ["Verbo", "Sustantivo", "Cómo se forma"],
   "rows": [["ridurre, introdurre", "la riduzione, l'introduzione", "-zione"],
    ["decidere", "la decisione", "-sione"],
    ["migliorare", "il miglioramento", "-mento"],
    ["chiudere", "la chiusura", "-ura"],
    ["crescere, perdere", "la crescita, la perdita", "-ita (femenino)"]]},
  "ex": [["*L'aumento dei prezzi* preoccupa le famiglie.", "El aumento de los precios preocupa a las familias."],
   ["*La chiusura della fabbrica* ha lasciato senza lavoro cento persone.",
    "El cierre de la fábrica dejó sin trabajo a cien personas."],
   ["*Con l'introduzione* di nuove regole, il sistema è cambiato.", "Con la introducción de nuevas reglas, el sistema cambió."],
   ["*La riduzione della spesa* è stata approvata.", "La reducción del gasto fue aprobada."]],
  "warn": "Nuestro «al llegar el tren» es *all'**arrivo** del treno*."},

 {"h": "Malgrado, laddove, ove: solo para leer",
  "r": ("Los vas a encontrar en textos formales. *Malgrado* es «a pesar de»; *ove* y *laddove*, "
   "«donde» o «en caso de que». Alcanza con reconocerlos."),
  "p": ["También hay dos verbos que casi solo se leen, y casi siempre con «él» o «ellos». ***Urge** una risposta* es «hace falta una respuesta ya». ***Suole** arrivare tardi* es «suele llegar tarde»; al hablar se dice *di solito arriva tardi*. En los libros se llaman *difettivi*, porque les faltan formas."],
  "table": {"head": ["Conector", "Valor", "Ejemplo"],
   "rows": [["malgrado + sustantivo", "concesión (= nonostante)", "malgrado la pioggia"],
    ["laddove + adjetivo", "condición (= qualora)", "laddove possibile"],
    ["laddove + indicativo", "contraste (= mentre)", "laddove il primo indicava..."],
    ["ove + adjetivo o congiuntivo", "condición (= qualora)", "ove necessario"]]},
  "ex": [["*Malgrado* le difficoltà, il progetto va avanti.", "A pesar de las dificultades, el proyecto sigue."],
   ["*Laddove* possibile, si preferisce il lavoro da remoto.", "Cuando es posible, se prefiere el trabajo remoto."],
   ["*Ove* necessario, il termine può essere prorogato.", "De ser necesario, el plazo puede prorrogarse."],
   ["*Laddove* il primo studio indicava un calo, il secondo rileva una crescita.",
    "Mientras el primer estudio indicaba una caída, el segundo registra un aumento."]]},

 {"h": "Cuatro errores al unir frases",
  "q": [{"prompt": "¿Cuál está bien? «Gracias a que estudió, aprobó.»",
    "answer": "Grazie al fatto che ha studiato, ha passato l'esame.",
    "options": ["Grazie al fatto che ha studiato, ha passato l'esame.", "Grazie a che ha studiato, ha passato l'esame.", "Grazie che ha studiato, ha passato l'esame."],
    "why": "*Grazie a* pide un sustantivo: por eso *al fatto che*. «Grazie a che» es calco."},
   {"prompt": "¿Cuál está bien? «Aunque está cansado, trabaja.»",
    "answer": "Benché sia stanco, lavora.",
    "options": ["Benché sia stanco, lavora.", "Anche se sia stanco, lavora.", "Benché è stanco, lavora."],
    "why": "*Benché* pide congiuntivo, y *anche se*, indicativo: *anche se è stanco*."},
   {"prompt": "Completá: «Antes de que llegue Marco, ordenemos.»",
    "stem": "___ arrivi Marco, mettiamo in ordine.",
    "answer": "Prima che",
    "options": ["Prima che", "Prima di che", "Prima di"],
    "why": "*Prima che* + congiuntivo, sin *di*. *Prima di* va con infinitivo: *prima di uscire*."}],
  "r": ("Son cuatro que se arrastran del castellano, y todos tienen que ver con el verbo que "
   "viene después. Mirá la tabla: a la izquierda lo que nos sale, a la derecha lo que va."),
  "table": {"head": ["Castellano", "Calco (error)", "Italiano"],
   "rows": [["aunque esté cansado", "anche se sia stanco", "benché sia stanco / anche se è stanco"],
    ["a fin de que entiendas", "per che tu capisca", "affinché tu capisca"],
    ["antes de que llegue", "prima di che arrivi", "prima che arrivi"],
    ["gracias a que", "grazie a che", "grazie al fatto che"]]},
  "ex": [["*Benché sia* stanco, continua a lavorare.", "Aunque está cansado, sigue trabajando."],
   ["*Anche se* è stanco, continua a lavorare.", "Aunque está cansado, sigue trabajando."],
   ["*Grazie al fatto che* ha studiato, ha superato l'esame.", "Gracias a que estudió, aprobó el examen."],
   ["*Per quanto riguarda* i costi, il quadro è chiaro.", "En cuanto a los costos, el panorama es claro."]],
  "warn": "Los dos que más se cruzan: *benché **sia*** y *anche se **è***.",
  "more": [("*per quanto* + congiuntivo concede = «por más que»: *per quanto ci provi, non ci "
    "riesco*; *per quanto sia bravo, sbaglia anche lui*. No lo confundas con *per quanto ne "
    "so* (por lo que sé) ni con *per quanto riguarda* (en cuanto a).")]},

 {"h": "A seguito di, in seguito a, in caso di",
  "q": [{"prompt": "¿Cuál está bien? «Tras el accidente, la ruta está cortada.»",
    "answer": "A seguito dell'incidente, la strada è chiusa.",
    "options": ["A seguito dell'incidente, la strada è chiusa.", "A seguito di che è successo l'incidente, la strada è chiusa.", "Al seguire l'incidente, la strada è chiusa."],
    "why": "*A seguito di* va con un sustantivo: *dell'incidente*. No lleva *che* ni infinitivo."},
   {"prompt": "¿Qué quiere decir «in vista delle elezioni»?",
    "answer": "de cara a las elecciones",
    "options": ["de cara a las elecciones", "a la vista de todos los votantes", "después de las elecciones"],
    "why": "*In vista di* mira a lo que viene: son elecciones que todavía no fueron."}],
  "r": ("En diarios y oficinas, en lugar de una frase con verbo ponen una cosa: ***a seguito "
   "dell'incidente***, después del accidente; ***in caso di pioggia***, si llueve."),
  "table": {"head": ["Locución", "Castellano", "Ejemplo"],
   "rows": [["a seguito di / in seguito a", "tras, como consecuencia de", "a seguito dell'incidente"],
    ["in vista di", "de cara a, con vistas a", "in vista delle elezioni"],
    ["ai fini di", "a efectos de", "ai fini del calcolo"],
    ["in occasione di", "con motivo de", "in occasione della festa"],
    ["in base a", "según, sobre la base de", "in base ai dati"]]},
  "ex": [["*A seguito dell'*incidente, la strada è chiusa.", "Tras el accidente, la ruta está cortada."],
   ["*In vista delle* elezioni, il governo promette tutto.", "De cara a las elecciones, el gobierno promete todo."],
   ["*In occasione della* festa, i musei restano aperti.", "Con motivo de la fiesta, los museos quedan abiertos."]]},
]},

50: {
"intro": ("*Burro* es manteca, *imbarazzata* es avergonzada, *salire* es subir. Las palabras que "
   "más engañan son las que se parecen a las nuestras. Esta semana juntás las que quedan y "
   "aprendés a elegir entre decirlo formal o entre amigos."),
"parts": [
 {"h": "Falsos amigos y pares que el castellano no distingue", "blocks": [0, 1, 2],
  "match": r"significa|falso|Verdadero|burro|salire"},
 {"h": "Registro y preposiciones de nivel", "blocks": [3, 4],
  "match": r"preposici|\bdi\b|\bda\b|\bsu\b|\bfra\b"},
],
"blocks": [
 {"h": "Burro, imbarazzata, salire",
  "r": ("Se parecen a una nuestra y quieren decir otra cosa. *Il burro* es la manteca; "
   "*imbarazzata*, avergonzada; *salire*, subir; *guardare*, mirar. Aprendé también cómo se "
   "dice lo que creías: embarazada es *incinta*."),
  "table": {"head": ["Italiano", "Significa", "No significa"],
   "rows": [["burro", "manteca", "burro (= asino)"],
    ["salire", "subir", "salir (= uscire)"],
    ["aceto", "vinagre", "aceite (= olio)"],
    ["guardare", "mirar", "guardar (= tenere, conservare)"],
    ["prima", "antes", "prima (= cugina)"],
    ["pronto", "listo; ¿hola? (al teléfono)", "pronto, enseguida (= presto)"],
    ["largo", "ancho", "largo (= lungo)"],
    ["esito", "resultado", "éxito (= successo)"],
    ["imbarazzata", "avergonzada", "embarazada (= incinta)"],
    ["subire", "padecer", "subir (= salire)"],
    ["topo", "ratón", "topo (= talpa)"],
    ["gamba", "pierna", "gamba (= gambero)"],
    ["caldo", "calor / caliente", "caldo (= brodo)"],
    ["equipaggio", "tripulación", "equipaje (= bagaglio)"],
    ["cartone", "cartón / dibujo animado", "cartón de bingo (= cartella)"],
    ["negozio", "negocio (tienda)", "negocio como trato (= affare)"]]},
  "ex": [["Passami *il burro*.", "Pasame la manteca."],
   ["*Sono imbarazzata*.", "Estoy avergonzada."],
   ["*Salgo* sul treno.", "Me subo al tren."],
   ["Mi fa male la *gamba*.", "Me duele la pierna."]]},

 {"h": "Los que parecen claros y no lo son",
  "r": ("Estos engañan más, porque la frase casi tiene sentido. Leé la tabla tapando la columna "
   "del medio y fijate cuáles adivinarías mal."),
  "table": {"head": ["Italiano", "Significa", "Ojo"],
   "rows": [["attendere", "esperar", "atender = servire, assistere"],
    ["assistere a", "presenciar", "asistir a clase = frequentare"],
    ["pretendere", "exigir", "pretender (aspirar) = aspirare a"],
    ["sopportare", "aguantar (a alguien, el dolor)", "sostener un peso = reggere"],
    ["ricordare", "recordar, recordarle algo a alguien", "recordame que llame = ricordami di chiamare"],
    ["accostare", "acercar, arrimar", "acostar = mettere a letto"],
    ["licenziare", "despedir", "licenciarse = laurearsi"],
    ["fermare", "detener", "firmar = firmare"],
    ["salire su", "subirse a", "salir = uscire"],
    ["rimanere / restare", "quedarse", "restar = sottrarre"],
    ["tornare", "volver", "tornarse = diventare"],
    ["cercare", "buscar", "cerca (adverbio) = vicino"],
    ["lasciare", "dejar algo o a alguien", "dejar de = smettere di"],
    ["rubare", "robar", "robarle algo a alguien = rubare qualcosa a qualcuno"],
    ["andare via", "irse", "también andarsene"]]},
  "ex": [["*Attenda* un momento, per favore.", "Espere un momento, por favor."],
   ["*Ho assistito* all'incidente.", "Presencié el accidente."],
   ["*Pretendo* una risposta.", "Exijo una respuesta."],
   ["L'*hanno licenziato*.", "Lo despidieron."]]},

 {"h": "Dos palabras donde nosotros tenemos una",
  "q": [{"prompt": "¿Cuál está bien? «¿Venís a la fiesta? — Sí, voy.»",
    "answer": "Sì, vengo.",
    "options": ["Sì, vengo.", "Sì, vado.", "Sì, sto."],
    "why": "Te acercás al que te invita: *vengo*. *Vado* sería irse para otro lado."},
   {"prompt": "¿Cuál está bien? «¿Conocés a Marco?»",
    "answer": "Conosci Marco?",
    "options": ["Conosci Marco?", "Sai Marco?", "Conosci a Marco?"],
    "why": "A las personas se las conoce, *conoscere*, y sin «a». *Sapere* es para datos."}],
  "r": ("A veces el italiano separa lo que nosotros decimos igual. *Sapere* y *conoscere*, "
    "*portare* y *prendere*, *andare* y *venire*, *buono* y *bravo*. Mirá qué cubre cada una."),
  "table": {"head": ["Par", "Diferencia"],
   "rows": [["sapere / conoscere", "saber un dato / conocer a alguien o un lugar"],
    ["portare / prendere", "llevar o traer / tomar, agarrar, ir a buscar"],
    ["andare / venire", "ir / ir hacia donde está el que escucha"],
    ["buono / bravo", "bueno de sabor o carácter / hábil (*un bravo cuoco*)"]]},
  "ex": [["*Conosci* Marco?", "¿Conocés a Marco?"],
   ["*Sai* dov'è la stazione?", "¿Sabés dónde está la estación?"],
   ["Stasera *vengo* da te.", "Esta noche voy a tu casa."],
   ["*Portami* l'acqua, per favore.", "Traeme el agua, por favor."]]},

 {"h": "Un casino, confusione, notevole confusione",
  "r": ("La misma idea se dice distinto con un amigo, en una charla cualquiera y en un informe. "
   "*Che **casino**!*, *c'è **confusione***, *si registra una **notevole confusione***. No "
   "hay una mejor: hay una para cada lugar."),
  "table": {"head": ["Coloquial", "Neutro", "Formal", "Significa"],
   "rows": [["un sacco di", "molto", "notevolmente", "mucho, un montón"],
    ["roba", "cose", "elementi, aspetti", "cosas"],
    ["mica", "non... affatto", "in alcun modo", "para nada"],
    ["beccare", "prendere", "cogliere", "agarrar, pescar"],
    ["fregare", "ingannare", "raggirare", "engañar, embromar"],
    ["un casino", "molto disordine", "notevole confusione", "un lío"],
    ["dai!", "su!", "la prego", "¡dale!, ¡vamos!"]]},
  "ex": [["Ho *un sacco di* lavoro.", "Tengo un montón de trabajo."],
   ["Non è *mica* facile.", "No es nada fácil."],
   ["In ufficio c'è *un casino*.", "En la oficina hay un lío bárbaro."],
   ["La situazione è *notevolmente* peggiorata.", "La situación empeoró notablemente."]]},

 {"h": "Una tazza da tè, di tè; una camicia a righe",
  "r": ("*Una tazza **da** tè* es para té; *una tazza **di** tè* está llena de té. *Una camicia "
   "**di** seta* dice de qué está hecha; ***a** righe*, cómo es el dibujo, a rayas."),
  "table": {"head": ["Preposición", "Significa", "Ejemplo"],
   "rows": [["da (origen, por dónde)", "de, desde; por", "Siamo entrati *dalla* finestra."],
    ["da (para qué sirve)", "para, de", "occhiali *da* sole, qualcosa *da* bere"],
    ["da (rasgo)", "de, con", "la ragazza *dagli* occhi verdi"],
    ["da (etapa de la vida)", "de, cuando era", "*Da* studente viaggiavo."],
    ["di (material, contenido)", "de", "un anello *d'*oro, una tazza *di* tè"],
    ["a (dibujo, forma)", "a", "una camicia *a* quadri"],
    ["su (tema)", "sobre", "un film *sulla* guerra"],
    ["su (medio, vehículo)", "en", "*sul* giornale, *sull'*autobus"],
    ["su (cantidad aproximada)", "alrededor de", "Costa *sui* cento euro."],
    ["fra / tra (tiempo, distancia)", "dentro de; a", "*fra* un'ora, *fra* due chilometri"],
    ["fra / tra (lugar, grupo)", "entre", "*fra* Genova e Livorno"],
    ["per (lugar sin rumbo)", "por, en", "*per* strada, *per* terra"]]},
  "ex": [["una tazza *da* tè / una tazza *di* tè", "una taza para té / una taza de té (llena)"],
   ["la ragazza *dagli* occhi verdi", "la chica de ojos verdes"],
   ["una giacca *di* lana", "un saco de lana"],
   ["una gonna *a* quadri", "una pollera a cuadros"],
   ["Torno *fra* un'ora.", "Vuelvo dentro de una hora."]],
  "more": [("Delante de *me, te, lui, lei*, las palabras *dopo, senza, dietro, dentro, verso, sopra, sotto* "
    "suelen sumar *di* (*senza te* también se oye): *senza di te* (sin vos), *dopo di me*, "
    "*dietro di te*. Con sustantivo, no: *senza musica*, *dopo cena*, *dietro la porta*."),
   ("Muchos adjetivos tienen su preposición: *interessato a*, *deciso a*, *soddisfatto di*, "
    "*pieno di*, *innamorato di*, *sposato con*, *gentile con*, *portato per* (tener "
    "facilidad para).")]},
]},

51: {
"intro": ("Sin teoría nueva. Son listas cortas para revisar lo que más suele fallar. Leé cada una "
   "y, si algo no te sale solo, volvé a la semana donde lo viste."),
"parts": [
 {"h": "Lista de control: congiuntivo", "blocks": [0],
  "match": r"congiuntivo|subjuntivo|subordinante|«se»"},
 {"h": "Lista de control: tiempos", "blocks": [1],
  "match": r"condicional|condizionale|futuro|imperfetto|passato|remoto|puedo / podría"},
 {"h": "Pronombres y las faltas más caras", "blocks": [2, 3, 4],
  "match": r"\S"},
 {"h": "Repaso C1: mandar a hacer, la pasiva, el orden de la frase", "blocks": [5, 6, 7],
  "ids": ["mj-51-%02d" % n for n in range(1, 15)],
  "match": r"causativ|orden de la frase|periodo misto"},
],
"blocks": [
 {"h": "¿Hecho o no? El verbo que cambia",
  "r": ("Preguntate si lo que sigue es un hecho. Si lo querés, lo dudás, lo sentís o solo lo "
   "creés, congiuntivo. Si lo sabés o lo viste, el verbo de siempre."),
  "table": {"head": ["Si...", "Entonces"],
   "rows": [["verbo de opinión, duda, deseo, emoción o voluntad", "congiuntivo"],
    ["sujetos distintos", "che + congiuntivo"],
    ["mismo sujeto", "di + infinito (sin di con volere, preferire, desiderare)"],
    ["principal en pasado + verbo que pide congiuntivo", "congiuntivo imperfetto o trapassato"],
    ["benché, affinché, nonostante, prima che, senza che, a meno che non",
     "congiuntivo sí o sí"],
    ["superlativo relativo o l'unico che", "congiuntivo"]]},
  "ex": [["Credo che *sia* vero.", "Creo que es verdad."],
   ["Spero *di finire* presto.", "Espero terminar pronto."],
   ["Volevo che tu *venissi*.", "Quería que vinieras."],
   ["È l'unico che mi *capisca*.", "Es el único que me entiende."]]},

 {"h": "Las ocho frases donde más se falla",
  "r": ("Son ocho y casi siempre se falla en las mismas. Tapá el italiano, decilas en voz alta y "
   "marcá las que no te salieron."),
  "table": {"head": ["Si querés decir", "Usá"],
   "rows": [["dijo que vendría", "disse che sarebbe venuto"],
    ["si tuviera, iría", "se avessi, andrei"],
    ["si hubiera tenido, habría ido", "se avessi avuto, sarei andato"],
    ["hace dos años que estudio", "studio da due anni"],
    ["estaba comiendo cuando llamó", "stavo mangiando quando ha chiamato"],
    ["antes de salir", "prima di uscire"],
    ["después de salir", "dopo essere uscito"],
    ["hay que hacerlo", "va fatto / bisogna farlo"]]},
  "ex": [["Ha detto che *sarebbe venuto*.", "Dijo que vendría."],
   ["Se *avessi* tempo, *andrei*.", "Si tuviera tiempo, iría."],
   ["*Studio* italiano *da* due anni.", "Hace dos años que estudio italiano."],
   ["*Dopo essere uscito*, ho chiamato Luca.", "Después de salir, llamé a Luca."]]},

 {"h": "Lo devo fare, devo farlo: dónde van",
  "q": [{"prompt": "¿Cuál está bien? «Te lo digo.»",
    "answer": "Te lo dico.",
    "options": ["Te lo dico.", "Ti lo dico.", "Lo ti dico."],
    "why": "*Ti* pasa a *te* delante de *lo*, y los dos van antes del verbo: *te lo dico*."},
   {"prompt": "¿Cuál está bien? «Tengo tres» (hermanos).",
    "answer": "Ne ho tre.",
    "options": ["Ne ho tre.", "Ho tre.", "Li ho tre."],
    "why": "Das el número sin repetir *fratelli*: *ne*, obligatorio."}],
  "r": ("Delante del verbo que dice quién, *lo faccio*. Pegadas al que va sin cambiar, *farlo*, y"
   " a la orden a un amigo, *fallo!* Con dos verbos, los dos lugares valen."),
  "table": {"head": ["Punto", "Regla"],
   "rows": [["combinados", "me lo, te la, ce ne, ve li, se ne: la i pasa a e"],
    ["gli + lo", "se pega: glielo, gliela, gliene"],
    ["ne", "obligatorio con una cantidad sin su sustantivo: ne ho tre"],
    ["ci", "lugar y complementos con a / in / su"],
    ["participio", "concuerda con lo, la, li, le y con essere"]]},
  "ex": [["*Te lo* dico domani.", "Te lo digo mañana."],
   ["*Gliel'*ho già detto.", "Ya se lo dije."],
   ["Quanti fratelli hai? — *Ne* ho tre.", "¿Cuántos hermanos tenés? — Tengo tres."],
   ["Le ragazze? *Le* ho *viste* ieri.", "¿Las chicas? Las vi ayer."]]},

 {"h": "Las quince faltas más caras",
  "r": ("Quince cosas para revisar, casi todas errores que ya viste durante el año. Leelas "
    "despacio una vez, y volvé el día antes del examen."),
  "table": {"head": ["Error", "Correcto"],
   "rows": [["credo che è", "credo che sia"],
    ["mi ho lavato", "mi sono lavato"],
    ["se avrei", "se avessi"],
    ["ha detto che verrebbe (se oye en el habla)", "ha detto che sarebbe venuto (forma estándar)"],
    ["si vende libri", "si vendono libri"],
    ["dopo mangiare", "dopo aver mangiato"],
    ["ho tre (de algo ya nombrado)", "ne ho tre"],
    ["vedo a Marco", "vedo Marco"],
    ["mi libro", "il mio libro"],
    ["qualche amici", "qualche amico"],
    ["facilemente", "facilmente"],
    ["qual'è", "qual è (sin apóstrofo)"],
    ["parleremo (por «hablaríamos»)", "parleremmo"],
    ["sto studiando quest'anno (no es falta)", "studio quest'anno (más natural)"],
    ["poso (por «puedo»)", "posso, con doble s"]]},
  "ex": [["Credo che *sia* così.", "Creo que es así."],
   ["*Mi sono lavato* le mani.", "Me lavé las manos."],
   ["*Si vendono* libri usati.", "Se venden libros usados."],
   ["*Qual è* il problema?", "¿Cuál es el problema?"]]},

 {"h": "Cómo llegar al jefe final",
  "r": ("Lo que más se olvida son *avessi*, *fossi* y *avessi avuto*. Practicalos en el gimnasio "
   "de verbos unos minutos por día, en lugar de una hora la última noche."),
  "ex": [["Se *fossi* in te, ripasserei.", "Yo que vos, repasaría."],
   ["Pensavo che *fosse* già *partito*.", "Pensaba que ya se había ido."],
   ["Se *avessi studiato*, avrei passato l'esame.", "Si hubiera estudiado, habría aprobado el examen."]]},

 {"h": "Ho fatto riparare, viene chiusa, va fatto",
  "r": ("Mandar a hacer, *ho **fatto riparare** la macchina*. Lo que se hace, ***viene** chiusa*."
   " Lo que hay que hacer, ***va** fatto*. Lo que se hace en general, ***si vendono** case*."),
  "table": {"head": ["Forma", "Valor", "Ejemplo"],
   "rows": [["fare + infinito", "hacer hacer, mandar a hacer", "Ho fatto riparare l'auto."],
    ["essere + participio", "acción hecha o estado", "La porta è chiusa."],
    ["venire + participio", "acción en curso", "Viene pubblicato oggi."],
    ["andare + participio", "obligación o pérdida", "Va fatto subito."],
    ["si passivante", "el verbo concuerda con el objeto", "Si vendono case."]]},
  "ex": [["*Ho fatto riparare* il tetto dal muratore.", "Mandé a arreglar el techo al albañil."],
   ["Il lavoro *è stato consegnato* ieri.", "El trabajo fue entregado ayer."],
   ["Il modulo *va compilato* entro venerdì.", "El formulario debe completarse el viernes, a más tardar."],
   ["*Si vendono* case in centro.", "Se venden casas en el centro."]]},

 {"h": "Il pane lo compro io; è Marco che…",
  "r": ("Lo que ya se nombró va adelante y se retoma: *il pane **lo** compro io*. Para señalar a "
   "uno solo, ***è** Marco **che** ha telefonato*."),
  "ex": [["*Il pane lo* compro io.", "El pan lo compro yo."],
   ["*A Marco gliel'*ho già detto.", "A Marco ya se lo dije."],
   ["*L'*ho letto, *il libro*.", "Lo leí, el libro."],
   ["*È* Marco *che* ha telefonato.", "Fue Marco el que llamó."]]},

 {"h": "Se avessi studiato, ora sarei laureato",
  "r": ("Cada mitad lleva su tiempo: lo que no pasó, *se **avessi studiato***, y lo que no es "
   "hoy, *ora **sarei** laureato*. Y para «aunque», *benché **sia*** o *anche se **è***."),
  "table": {"head": ["Tipo", "Estructura", "Ejemplo"],
   "rows": [["real", "se + indicativo, indicativo", "Se piove, resto a casa."],
    ["posible", "se + congiuntivo imperfetto, condizionale presente", "Se avessi tempo, verrei."],
    ["irreal pasado", "se + congiuntivo trapassato, condizionale passato", "Se avessi saputo, sarei venuto."],
    ["mixto", "se + congiuntivo trapassato, condizionale presente", "Se avessi studiato, ora sarei laureato."],
    ["concesión", "sebbene, benché, nonostante + congiuntivo", "Benché sia tardi, resto."]]},
  "ex": [["*Se avessi studiato*, ora *sarei* laureato.", "Si hubiera estudiado, ahora estaría recibido."],
   ["*Se fossi* più paziente, *avresti evitato* quell'errore.", "Si fueras más paciente, habrías evitado ese error."],
   ["*Sebbene fosse* stanco, ha finito il lavoro.", "Aunque estaba cansado, terminó el trabajo."],
   ["*Malgrado* la pioggia, siamo usciti.", "A pesar de la lluvia, salimos."],
   ["*Nonostante costi* molto, lo compro.", "Aunque cuesta mucho, lo compro."]]},
]},

52: {
"intro": ("Llegaste al final. El examen toma un poco de todo lo del año, sin ayudas. Antes de "
   "entrar, estas pantallas te muestran el mapa completo, para que veas todo lo que ya "
   "sabés."),
"parts": [
 {"h": "Repaso: el sistema verbal y las cinco reglas", "blocks": [0, 1],
  "match": r"presente|essere|avere|plural|artículo|masculino|adjetivo|passato prossimo|futuro|condicional simple|condizionale presente|imperfetto|pronombre|reflexiv|piace"},
 {"h": "Repaso: lo que separa un B2 de un C1", "blocks": [2, 3, 4],
  "match": r"\S"},
],
"blocks": [
 {"h": "El sistema verbal entero",
  "q": [{"prompt": "¿Qué forma es «che io parlassi»?",
    "answer": "congiuntivo imperfetto",
    "options": ["congiuntivo imperfetto", "condizionale presente", "indicativo imperfetto"],
    "why": "*-ssi* es la marca del congiuntivo imperfetto. El condizionale sería *parlerei*."},
   {"prompt": "¿Qué forma toma el imperativo de Lei?",
    "answer": "la del congiuntivo presente",
    "options": ["la del congiuntivo presente", "la del indicativo presente", "la del condizionale"],
    "why": "Con *Lei* la orden usa el congiuntivo: *parli!*, *venga!*"}],
  "r": ("Este es el mapa de todos los verbos que aprendiste en el año. No lo memorices: usalo "
   "para ver qué te sale solo y qué conviene practicar un poco más."),
  "table": {"head": ["Modo", "Tiempos", "Ejemplo (parlare)"],
   "rows": [["Indicativo",
     ("presente, imperfetto, passato prossimo, trapassato prossimo, passato remoto, trapassato "
      "remoto, futuro semplice, futuro anteriore"),
     "parlo, parlavo, ho parlato, avevo parlato, parlai, ebbi parlato, parlerò, avrò parlato"],
    ["Congiuntivo",
     "presente, passato, imperfetto, trapassato",
     "che parli, che abbia parlato, che parlassi, che avessi parlato"],
    ["Condizionale", "presente, passato", "parlerei, avrei parlato"],
    ["Imperativo", "tu, noi, voi (informal); Lei (= congiuntivo)", "parla!, parliamo!, parlate!, parli!"],
    ["Formas no finitas",
     "infinito y gerundio (simples y compuestos), participio (presente y passato)",
     "parlare, aver parlato, parlando, avendo parlato, parlato"]]},
  "ex": [["Vorrei che tu *parlassi* più piano.", "Quisiera que hablaras más despacio."],
   ["Quando *ebbe finito*, uscì.", "Cuando hubo terminado, salió."],
   ["*Si accomodi*, prego.", "Pase, por favor."],
   ["*Avendo capito* tutto, ha firmato.", "Como había entendido todo, firmó."]],
  "more": [("«No finitas» quiere decir que no se conjugan por persona: *parlare* o *parlando* sirven "
    "igual para *io*, *tu* o *loro*. Los modos finitos, en cambio, cambian con cada persona.")]},

 {"h": "Las cinco reglas que sostienen todo",
  "q": [{"prompt": "Futuro visto desde el pasado.",
    "stem": "Disse che ___.",
    "answer": "sarebbe venuto",
    "options": ["sarebbe venuto", "verrebbe", "verrà"],
    "why": "Lo que venía después, visto desde *disse*, va en condizionale compuesto."},
   {"prompt": "Completá el período hipotético.",
    "stem": "Se ___ tempo, verrei.",
    "answer": "avessi",
    "options": ["avessi", "avrei", "ho avuto"],
    "why": "Detrás de *se* va el congiuntivo, *avessi*; el condizionale va del otro lado, *verrei*."}],
  "r": "Si en el examen dudás, volvé a estas cinco. Con ellas se resuelve la mayoría de las preguntas.",
  "table": {"head": ["Qué decide", "Regla"],
   "rows": [["el auxiliar → la concordancia", "con essere, el participio sigue al sujeto"],
    ["la subjetividad → el modo", "opinión, deseo, duda y emoción piden congiuntivo"],
    ["la principal → la subordinada", "el tiempo de la principal decide el de la subordinada"],
    ["se hipotético",
     "indicativo (real) o congiuntivo (posible, irreal), nunca condizionale"],
    ["futuro desde el pasado", "condizionale PASSATO: disse che sarebbe venuto"]]},
  "ex": [["Maria *è arrivata* tardi.", "María llegó tarde."],
   ["Penso che *abbia* ragione.", "Pienso que tiene razón."],
   ["Disse che *sarebbe venuto*.", "Dijo que vendría."],
   ["Se *avessi* tempo, verrei.", "Si tuviera tiempo, vendría."]]},

 {"h": "Lo que hace que suene italiano",
  "r": ("No es saber más reglas. Es animarte a usar lo que uno suele esquivar: *ho **fatto "
   "riparare***, ***finito** il lavoro*, *il pane **lo** compro io*, *non **ce la faccio***."),
  "table": {"head": ["Recurso", "Ejemplo"],
   "rows": [["mandar a hacer algo", "ho fatto riparare la macchina"],
    ["«terminado el trabajo»", "finito il lavoro"],
    ["«habiendo entendido»", "avendo capito"],
    ["poner algo adelante y repetirlo", "il pane lo compro io"],
    ["los verbos con palabritas fijas", "non ce la faccio"],
    ["*ne* y *ci* en todos sus usos", "ne ho tre, ci penso io"],
    ["pasiva con andare y venire", "va fatto, viene pubblicato"],
    ["los «aunque» y «si» de lo escrito", "benché sia, qualora fosse"]]},
  "ex": [["*Ho fatto riparare* la macchina.", "Mandé a arreglar el auto."],
   ["*Finito* il lavoro, siamo usciti.", "Terminado el trabajo, salimos."],
   ["Il pane *lo* compro io.", "El pan lo compro yo."],
   ["Non *ce la faccio* più.", "No puedo más."]]},

 {"h": "Antes de entrar",
  "r": "Leé una vez las quince faltas de la semana 51 y dormí bien.",
  "ex": [["Credo che *sia* giusto.", "Creo que es justo."],
   ["Ha detto che *sarebbe partito*.", "Dijo que se iría."]],
  "tip": ("Dos dudas que siempre aparecen. Después de *credo che*, congiuntivo. Para «dijo que "
   "vendría», las dos piezas, *sarebbe venuto*.")},

 {"h": "Después del examen",
  "r": ("Con lo que sabés ya podés leer una novela, ver una serie o escribirle a alguien. Seguí "
   "por ahí, con cinco minutos por día de algo que te guste."),
  "ex": [["*Ce l'hai fatta*!", "¡Lo lograste!"],
   ["*In bocca al lupo*! — *Crepi*!", "¡Suerte! — ¡Gracias!"]],
  "more": [("Podés leer a Calvino, a Ferrante y a Buzzati sin diccionario, seguir un debate en la "
    "radio y escribir un texto argumentativo defendible. El repaso espaciado sigue abierto "
    "para siempre. *In bocca al lupo!*")]},
]},

}
