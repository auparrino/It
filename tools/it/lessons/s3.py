# -*- coding: utf-8 -*-
"""Stagione 3 — La Corrente (settimane 27-39, B1 → B2)."""

LESSONS = {

27: {
"intro": ("Empezás la tercera estación con las palabras que dicen cómo y cuánto: *lentamente*, "
   "*volentieri*, *ormai*. Y con las que muestran qué tan seguro estás, *forse*, *può "
   "darsi*, que son las que hacen que una charla suene natural."),
"parts": [
 {"h": "Adverbios: repaso exprés", "blocks": [0, 1, 2, 3, 4, 5, 6], "match": r"\S"},
 {"h": "¿Qué tan seguro estás?", "blocks": [8, 9], "match": r"(?!)", "prefix": ["t4it27-27-e"]},
 {"h": "Opinar y conversar: juicio y marcadores", "blocks": [10, 7], "match": r"(?!)",
  "prefix": ["t4it27-27-j"]},
],
"blocks": [
 {"h": "Lentamente, facilmente",
  "q": [{"prompt": "Completá: «Normalmente ceno a las ocho.»",
    "stem": "___ ceno alle otto.",
    "answer": "Normalmente",
    "options": ["Normalmente", "Normale", "Normalità"],
    "why": "Hace falta el adverbio, y *normale* pierde la *e* delante de *-mente*."},
   {"prompt": "Completá: «Abrió la puerta lentamente.»",
    "stem": "Ha aperto la porta ___.",
    "answer": "lentamente",
    "options": ["lentamente", "lenta", "lentezza"],
    "why": "Decís cómo la abrió: adverbio, el femenino *lenta* + *-mente*."}],
  "r": ("Nuestro «-mente» es igual, y se agrega al femenino: *lenta*, *lentamente*. Si la palabra"
   " termina en *-e*, se pega directo: *veloce*, *velocemente*."),
  "p": [("Las que terminan en *-le* o *-re* pierden esa *e*: *facile*, *facilmente*; *regolare*, "
    "*regolarmente*.")],
  "ex": [["Guida *lentamente*, per favore.", "Manejá despacio, por favor."],
   ["È un film *veramente* bello.", "Es una película realmente linda."],
   ["L'ho trovato *facilmente*.", "Lo encontré fácilmente."],
   ["Te lo spiego *semplicemente*.", "Te lo explico de forma simple."]],
  "more": [("Excepciones que se usan mucho: *leggero → leggermente* (apenas, un poco: *è leggermente "
    "corto*, es un poco corto), *violento → violentemente* y *altro → altrimenti* (si no, de "
    "otro modo: *sbrigati, altrimenti perdiamo il treno*). Aplicar la regla sin pensar da "
    "«leggeramente» y «violentamente».")]},

 {"h": "Presto, spesso, subito, ormai",
  "q": [{"prompt": "¿Cuál está bien? «Lo hace bien.»",
    "answer": "Lo fa bene.",
    "options": ["Lo fa bene.", "Lo fa buono.", "Lo fa bravo."],
    "why": "El adverbio de *buono* es *bene*: dice cómo lo hace. *Buono* y *bravo* son adjetivos."},
   {"prompt": "¿Cuál está bien? «Voy con gusto.»",
    "answer": "Vengo volentieri.",
    "options": ["Vengo volentieri.", "Vengo volutamente.", "Vengo volontario."],
    "why": "«Con gusto» es *volentieri*, que no cambia. *Volutamente* es «a propósito»."},
   {"prompt": "¿Cuál está bien? «Llega siempre tarde.»",
    "answer": "Arriva sempre tardi.",
    "options": ["Arriva sempre tardi.", "Arriva sempre tarde.", "Arriva sempre tardo."],
    "why": "*Tardi* es el adverbio, fijo en *-i*. *Tardo* es un adjetivo, «lento» o «tardío»."}],
  "r": ("Muchas palabras que dicen cómo o cuándo no terminan en *-mente*, y se aprenden una por "
    "una. Las que menos se adivinan son *spesso* (seguido, a menudo), *subito* (enseguida), "
    "*volentieri* (con gusto) y *purtroppo* (lamentablemente)."),
  "p": [("*Presto* es «pronto» y también «temprano»: *mi alzo presto*, me levanto temprano. "
     "*Ormai* es «ya», cuando querés decir «a esta altura»: *ormai è tardi*, ya es tarde."),
    ("*Piano* y *forte* sirven para la voz y para la velocidad: *parla piano*, hablá bajito; "
     "*vai piano*, andá despacio.")],
  "table": {"head": ["Adverbio", "Significa", "Ejemplo"],
   "rows": [["bene", "bien", "Canta *bene*."],
    ["male", "mal", "Scrive *male*."],
    ["meglio", "mejor (de bene)", "Oggi sto *meglio*."],
    ["peggio", "peor (de male)", "Sto *peggio* di ieri."],
    ["presto", "pronto, temprano", "Mi alzo *presto*."],
    ["tardi", "tarde", "Arriva sempre *tardi*."],
    ["spesso", "seguido, a menudo", "Vado *spesso* al cinema."],
    ["subito", "enseguida", "Torno *subito*."],
    ["insieme", "juntos", "Studiamo *insieme*."],
    ["volentieri", "con gusto", "Lo faccio *volentieri*."],
    ["piano", "despacio, bajito", "Parla *piano*, dorme."],
    ["forte", "fuerte, rápido", "Parla più *forte*!"],
    ["appena", "recién (con pasado); apenas", "È *appena* uscito."],
    ["ormai", "ya (a esta altura)", "*Ormai* è tardi."],
    ["purtroppo", "lamentablemente", "*Purtroppo* non posso."],
    ["soprattutto", "sobre todo", "Studio *soprattutto* di notte."]]},
  "ex": [["Arrivo *subito*.", "Llego enseguida."],
   ["Vengo *volentieri*.", "Voy con gusto."],
   ["Parla *piano*!", "¡Hablá despacio!"],
   ["Ci vediamo *presto*.", "Nos vemos pronto."],
   ["Sono *appena* arrivato.", "Recién llego."]],
  "more": [("*meglio* y *peggio* son el comparativo de *bene* y *male*: *sto meglio*, nunca «più "
    "bene». *vicino* (cerca) y *lontano* (lejos) no cambian: *abita qui vicino*, *abitano "
    "lontano*.")]},

 {"h": "Buono o bene",
  "r": ("Es la diferencia entre «bueno» y «bien». Si describís una cosa, *buono*: *questo vino è "
   "buono*. Si decís cómo se hace algo, o cómo estás, *bene*: *scrive bene*, *sto bene*."),
  "ex": [["Questo vino è *buono*.", "Este vino es bueno."],
   ["Oggi sto *bene*.", "Hoy estoy bien."],
   ["È un *buon* libro, scritto *bene*.", "Es un buen libro, bien escrito."],
   ["Il caffè è *cattivo*: l'hanno fatto *male*.", "El café está feo: lo hicieron mal."]],
  "more": ["*Stai buono!* existe, pero significa otra cosa: «quedate quieto», «portate bien»."]},

 {"h": "Parla lentamente, non mangio mai",
  "r": ("Van detrás del verbo, también donde nosotros las pondríamos antes: *mangio **sempre** "
   "qui*, siempre como acá; *non mangio **mai** carne*, nunca como carne."),
  "ex": [["Parla *lentamente*.", "Habla despacio."],
   ["Mangio *sempre* qui.", "Siempre como acá."],
   ["*Non* mangio *mai* carne.", "Nunca como carne."],
   ["*Non* sono *ancora* pronto.", "Todavía no estoy listo."]],
  "tip": "En pasado, las cortas van en el medio: *ho **già** mangiato*."},

 {"h": "Ancora, mai, più: según el non",
  "qq": [{"prompt": "¿Qué significa «Non fumo più»?",
    "answer": "Ya no fumo.",
    "options": ["Ya no fumo.", "No fumo más que eso.", "Todavía no fumo."],
    "why": "*Non… più* es «ya no»: antes fumaba. «Todavía no» es *non ancora*."},
   {"prompt": "¿Qué significa «Sei mai stato a Roma?»",
    "answer": "¿Estuviste alguna vez en Roma?",
    "options": ["¿Estuviste alguna vez en Roma?", "¿Nunca estuviste en Roma?", "¿Ya estuviste en Roma?"],
    "why": "*Mai* en una pregunta es «alguna vez». «Nunca» necesita *non*: *non sei mai stato*."}],
  "r": ("Tres palabras cambian con *non*. *Più* es «más», y *non più*, «ya no». *Mai* es «nunca» "
   "con *non*, y «alguna vez» en una pregunta: *sei mai stato a Roma?* *Ancora* es "
   "«todavía», y también «otra vez»."),
  "p": ["La frase casi siempre aclara cuál es: *me lo ripeti ancora?*, ¿me lo repetís otra vez?"],
  "table": {"head": ["Italiano", "Significa", "Ejemplo"],
   "rows": [["ancora", "todavía; otra vez (non ancora = todavía no)", "Non è *ancora* pronto."],
    ["già", "ya; en preguntas, ¿ya?", "Hai *già* mangiato?"],
    ["mai", "nunca (con non); alguna vez", "Vai *mai* a teatro?"],
    ["più", "más; ya no (con non)", "Non ci vado *più*."],
    ["qui, qua", "acá (son iguales)", "Vieni *qui*!"],
    ["lì, là", "ahí, allá (son iguales)", "Mettilo *lì*."],
    ["magari", "ojalá; quizás", "*Magari* domani piove."],
    ["addirittura", "incluso, hasta; nada menos que", "È venuto *addirittura* il sindaco."]]},
  "ex": [["Non è *ancora* arrivato.", "Todavía no llegó."],
   ["Me lo ripeti *ancora*?", "¿Me lo repetís otra vez?"],
   ["Sei *mai* stato a Roma?", "¿Estuviste alguna vez en Roma?"],
   ["Non fumo *più*.", "Ya no fumo."]]},

 {"h": "Parla chiaro, costa caro",
  "r": ("Con algunos verbos se dice como en castellano, sin «-mente»: *parla chiaro*, hablá "
   "claro; *costa caro*, sale caro; *vai piano*, andá despacio. No cambian con el género."),
  "ex": [["Parla *chiaro*, per favore.", "Hablá claro, por favor."],
   ["Vai *piano*: la strada è bagnata.", "Andá despacio: la calle está mojada."],
   ["Questa borsa costa *caro*.", "Esta cartera sale cara."],
   ["Non parlare così *forte*.", "No hables tan fuerte."]]},

 {"h": "Meglio, peggio, benissimo: repaso",
  "r": ("«Mejor» y «peor», cuando dicen cómo estás o cómo se hace algo, son *meglio* y *peggio*: "
   "*oggi sto meglio*. «Muy bien» es *benissimo*."),
  "ex": [["Oggi sto *meglio* di ieri.", "Hoy estoy mejor que ayer."],
   ["Ha giocato *peggio* del solito.", "Jugó peor que de costumbre."],
   ["Com'è andata? — *Benissimo*!", "¿Cómo te fue? — ¡Muy bien!"],
   ["Cucina *malissimo*.", "Cocina malísimo."]],
  "warn": "Con una cosa va *migliore*: *il miglior vino*, el mejor vino."},

 {"h": "Dunque, insomma, in effetti",
  "qq": [{"prompt": "¿Qué significa «tutt'al più»?",
    "answer": "a lo sumo",
    "options": ["a lo sumo", "sobre todo", "más que nada"],
    "why": "*Al più* es «como máximo»: a lo sumo. «Sobre todo» es *soprattutto*."},
   {"prompt": "Elegí el marcador (en todo caso).",
    "stem": "Non sono io che devo scusarmi: ___ sei tu.",
    "answer": "semmai",
    "options": ["semmai", "insomma", "dunque"],
    "why": "*Semmai* da vuelta la cosa: «en todo caso, vos». *Insomma* resume y *dunque* concluye."}],
  "r": ("Estas palabras no agregan información: ordenan la charla. *Dunque* arranca o retoma, "
    "como nuestro «bueno». *Insomma* resume, como «en fin». *In effetti* le da la razón al "
    "otro: «la verdad que sí». *Tra l'altro* suma algo más: «además»."),
  "p": ["No hace falta que las uses todas. Elegí dos y probalas esta semana."],
  "table": {"head": ["Marcador", "Significa", "Ejemplo"],
   "rows": [["dunque", "bueno, entonces (para retomar)", "*Dunque*, cominciamo."],
    ["insomma", "en fin, en resumen; más o menos", "*Insomma*, una giornata orribile."],
    ["in effetti", "la verdad que sí, efectivamente", "*In effetti* hai ragione."],
    ["tra l'altro", "además, entre otras cosas", "È lungo e *tra l'altro* noioso."],
    ["oltretutto", "encima, para colmo", "*Oltretutto* piove."],
    ["altro che", "¡y cómo!, ¡ya lo creo!", "Bello? *Altro che*!"],
    ["semmai", "en todo caso", "*Semmai* ti chiamo io."],
    ["tutt'al più", "a lo sumo, como mucho", "Ci vuole *tutt'al più* un'ora."],
    ["per carità", "¡por favor, no!, ¡ni loco!", "Ancora torta? *Per carità*!"]]},
  "ex": [["*Dunque*, dove eravamo rimasti?", "Bueno, ¿dónde habíamos quedado?"],
   ["Com'è andata? — *Insomma*, non benissimo.", "¿Cómo te fue? — Más o menos, no muy bien."],
   ["È caro. — *In effetti*, costa troppo.", "Es caro. — La verdad que sí, sale demasiado."],
   ["Ti è piaciuto? — *Altro che*!", "¿Te gustó? — ¡Y cómo!"]],
  "tip": ("Si te preguntan algo y contestás *insomma* solo, con tono de duda, quiere decir «más o "
    "menos»: *Ti piace? — Insomma…*")},

 {"h": "Forse è a casa; può darsi che sia a casa",
  "q": [{"prompt": "Elegí la que va.",
    "stem": "Forse Anna ___ a casa.",
    "answer": "è",
    "options": ["è", "sia", "stia"],
    "why": ("*Forse* va con indicativo: *forse è*. El castellano «quizás esté» tienta a poner *sia*, "
     "que pide un *che*.")},
   {"prompt": "Elegí la que va.",
    "stem": "Può darsi che Anna ___ a casa.",
    "answer": "sia",
    "options": ["sia", "è", "sarà"],
    "why": "*Può darsi che* pide congiuntivo, por el *che*: *sia*. Con *forse* sería *è*."}],
  "r": ("Las dos son «puede ser». Con *forse* el verbo no cambia: *forse **è** a casa*. Con *può "
   "darsi che* sí: *può darsi che **sia** a casa*."),
  "p": ["La señal es el *che*. Donde hay un *che* y una duda, el verbo cambia. *Forse* va suelto."],
  "table": {"head": ["Qué tan seguro", "Italiano", "Modo"],
   "rows": [["casi seguro", "sicuramente, di sicuro, senz'altro", "indicativo"],
    ["probable", "probabilmente / è probabile che", "indicativo / congiuntivo"],
    ["posible", "forse, magari / può darsi che, è possibile che", "indicativo / congiuntivo"],
    ["poco probable", "non è detto che, dubito che", "congiuntivo"]]},
  "ex": [["*Forse* Marco *è* già a casa.", "Quizás Marco ya esté en casa."],
   ["*Può darsi che* Marco *sia* già a casa.", "Puede ser que Marco ya esté en casa."],
   ["*Forse* domani *piove*.", "Capaz que mañana llueve."],
   ["*È probabile che* domani *piova*.", "Es probable que mañana llueva."]],
  "warn": "Nosotros decimos «quizás **esté**», y por eso sale *forse sia*."},

 {"h": "Sarà in riunione, dovrebbe arrivare",
  "r": ("Para suponer lo que pasa ahora, el futuro: *non risponde, **sarà** in riunione*, debe "
   "estar en una reunión. Para lo que ya pasó: *avrà perso il treno*, habrá perdido el tren."),
  "p": [("Si tenés un dato, un horario o un plan, va *dovrebbe*: *il pacco dovrebbe arrivare "
    "domani*, el paquete debería llegar mañana.")],
  "ex": [["Non risponde: *sarà* in riunione.", "No contesta: debe de estar en una reunión."],
   ["Che ore sono? — *Saranno* le tre.", "¿Qué hora es? — Serán las tres."],
   ["È in ritardo: *avrà perso* il treno.", "Llega tarde: habrá perdido el tren."],
   ["Il pacco *dovrebbe arrivare* domani.", "El paquete debería llegar mañana."],
   ["A quest'ora *dovrebbe aver finito*.", "A esta hora ya debería haber terminado."]],
  "more": [("En el Río de la Plata casi no se dice «serán las tres»: decimos «deben ser las tres» o "
    "«capaz que son las tres». En italiano el futuro de suposición es de todos los días: *Chi"
    " sarà a quest'ora?* (¿quién será a esta hora?).")]},

 {"h": "Appunto, eppure, magari: qué pensás",
  "r": ("Estas palabras muestran qué pensás de lo que decís. Con *appunto* confirmás: "
    "«justamente». Con *eppure* marcás algo que no esperabas: «y sin embargo». Con *magari* "
    "lo ves posible: «capaz que». Con *mica* negás con más fuerza: «para nada»."),
  "p": ["Si *magari* va solo, ya no es «capaz que». Es un deseo: *magari!*, ¡ojalá!"],
  "table": {"head": ["Adverbio", "Qué hace", "Ejemplo"],
   "rows": [["sicuramente", "lo das por seguro", "*Sicuramente* ha ragione lei."],
    ["probabilmente", "lo ves probable", "*Probabilmente* arriva tardi."],
    ["magari", "«capaz que»; solo, «¡ojalá!»", "*Magari* passo stasera."],
    ["mica", "refuerza el no (oral)", "Non è *mica* stupido."],
    ["appunto", "justamente, eso mismo", "È *appunto* quello che dicevo."],
    ["eppure", "y sin embargo", "È tardi, *eppure* c'è ancora gente."]]},
  "ex": [["Non sono *mica* arrabbiato!", "¡Pero no estoy enojado!"],
   ["È già tardi. — *Appunto*: andiamo!", "Ya es tarde. — Justamente: vámonos."],
   ["Ha studiato tanto, *eppure* non ha passato l'esame.", "Estudió mucho y, sin embargo, no aprobó."],
   ["*Magari* ci vediamo sabato.", "Capaz que nos vemos el sábado."]]},
]},

28: {
"intro": ("Hasta acá armabas frases. Ahora las unís: aunque, así que, en cambio, ya que. Son las "
   "palabras que convierten una lista de oraciones en un texto que se sigue. Muchas ya las "
   "reconocés; esta semana empezás a usarlas."),
"parts": [
 {"h": "Sumar, oponer, causa y tiempo", "blocks": [0, 5, 1, 2],
  "ids": ["mj-28-%02d" % n for n in (1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 14)],
  "match": r"^(?!.*(subordinante|condición|congiuntivo|concesivo|intrusa)).*(conjunción|conector|Contrastar|equivalente)"},
 {"h": "Ordenar un argumento; conectores con congiuntivo", "blocks": [3, 6, 4, 7],
  "ids": ["mj-28-%02d" % n for n in (6, 7, 13)], "prefix": ["t4it27-28-p"],
  "match": r"subordinante|condición|concesivo|intrusa"},
],
"blocks": [
 {"h": "Ma, invece, anzi: pero, en cambio, al contrario",
  "r": ("*Ma* es «pero». *Invece* es «en cambio», y suele ir después de la persona: *io resto, "
   "lui **invece** parte*. *Anzi* corrige lo que acabás de decir: *non è brutto, **anzi**: è"
   " bellissimo*, no es feo, al contrario."),
  "p": [("Para sumar, *anche* (también), *inoltre* (además) y *sia… che*, que es «tanto… como»: "
    "*vengono sia Anna che Luca*."),
   "Delante de otra *e*, la *e* se vuelve *ed*: *Anna ed Elena*."],
  "table": {"head": ["Conector", "Sentido", "Ejemplo"],
   "rows": [["e / ed", "y (ed ante e)", "Anna ed Elena"],
    ["anche", "también", "Viene anche lui."],
    ["come pure", "y también (al final)", "Viene lui, come pure lei."],
    ["sia... che / sia... sia", "tanto... como", "Vengono sia Anna che Luca."],
    ["inoltre / in più", "además", "Inoltre, costa poco."],
    ["oltre a", "además de", "Oltre a Roma, ho visto Napoli."],
    ["non solo... ma anche", "no solo... sino también", "Parla non solo inglese, ma anche cinese."],
    ["o... o", "o... o", "O resti o vai."],
    ["né... né", "ni... ni", "Non è né carne né pesce."],
    ["ma", "pero", "Mi piace, ma costa troppo."],
    ["però", "pero, sin embargo", "Non posso, però ci provo."],
    ["eppure", "y sin embargo", "Sta male, eppure lavora."],
    ["invece", "en cambio", "Io resto, lui invece parte."],
    ["invece di + infinitivo", "en vez de", "Invece di parlare, ascolta."],
    ["anzi", "es más / al contrario", "Non è brutto, anzi!"],
    ["piuttosto", "más bien", "Non è caro, piuttosto è lontano."],
    ["non... bensì", "no... sino (formal)", "Non è rosso, bensì arancione."],
    ["mentre", "mientras / en cambio", "Mentre tu dormi, io lavoro."],
    ["cioè", "o sea, es decir", "Vengo alle sei, cioè fra un'ora."],
    ["tuttavia", "no obstante (formal)", "Tuttavia, il risultato è buono."],
    ["tranne / a parte", "excepto / aparte de", "Tutti tranne lui."]]},
  "ex": [["Anna *ed* Elena arrivano domani.", "Anna y Elena llegan mañana."],
   ["Mi piace, *ma* costa troppo.", "Me gusta, pero sale demasiado."],
   ["Io resto, lui *invece* parte.", "Yo me quedo; él, en cambio, se va."],
   ["Non è brutto, *anzi*: è bellissimo!", "No es feo; al contrario: ¡es hermosísimo!"]],
  "more": [("Con *né... né* el *non* va delante del verbo: *non ho né tempo né soldi* (no tengo ni "
    "tiempo ni plata). Al principio de la frase, sin *non*: *né Marco né Anna sono venuti*.")]},

 {"h": "Siccome, visto che, quindi",
  "q": [{"prompt": "Completá: «Como llueve, me quedo en casa.»",
    "stem": "___ piove, resto a casa.",
    "answer": "Siccome",
    "options": ["Siccome", "Perché", "Quindi"],
    "why": ("La causa que va adelante se abre con *siccome*. *Perché* va en el medio: *resto a casa "
     "perché piove*.")},
   {"prompt": "Completá: «Llueve, así que me quedo en casa.»",
    "stem": "Piove, ___ resto a casa.",
    "answer": "quindi",
    "options": ["quindi", "perché", "infatti"],
    "why": ("Lo que sigue es la consecuencia: *quindi*. *Perché* daría la causa, y *infatti*, una "
     "confirmación.")}],
  "r": ("*Siccome* es nuestro «como» y abre la frase: ***siccome** piove, restiamo a casa*. "
   "*Perché* va en el medio, igual que «porque». *Visto che* es «ya que»: *visto che sei "
   "qui, aiutami*."),
  "p": [("Para lo que pasa después, *quindi* o *perciò*, «así que»: *non viene, **quindi** "
    "cominciamo senza di lui*.")],
  "table": {"head": ["Conector", "Sentido", "Nota"],
   "rows": [["perché", "porque", "el más común"],
    ["poiché / siccome", "como / puesto que", "siccome suele ir al principio"],
    ["dato che / visto che", "dado que", "coloquial y frecuente"],
    ["quindi / dunque / perciò", "así que, por lo tanto", "los tres equivalen"],
    ["allora", "así que", "también «entonces», muletilla oral"],
    ["così", "así que", "Piove, così resto a casa."],
    ["così / tanto... che", "tan... que", "Era così stanco che dormiva in piedi."],
    ["tanto che", "tanto que", "Era stanco, tanto che si è addormentato."],
    ["altrimenti", "si no", "Corri, altrimenti perdi il treno."],
    ["infatti", "en efecto (confirma o explica, no contradice)", "Non è venuto: infatti era malato."],
    ["in realtà", "en realidad, de hecho (corrige o contradice)", "Sembra facile; in realtà è difficile."]]},
  "ex": [["Resto a casa *perché* sono stanco.", "Me quedo en casa porque estoy cansado."],
   ["*Siccome* piove, restiamo a casa.", "Como llueve, nos quedamos en casa."],
   ["Non viene, *quindi* cominciamo senza di lui.", "No viene, así que empezamos sin él."],
   ["*Visto che* sei qui, aiutami.", "Ya que estás acá, ayudame."],
   ["Ero *così* stanco *che* mi sono addormentato.", "Estaba tan cansado que me dormí."]],
  "tip": ("«De hecho» se dice de dos maneras. Si confirma, *infatti*. Si corrige, *in realtà*: "
   "*sembra facile, in realtà è difficile*.")},

 {"h": "Prima di uscire, dopo aver mangiato",
  "r": ("«Antes de salir» es *prima di uscire*, igual que en castellano. «Después de comer» lleva"
   " dos piezas: *dopo **aver mangiato***, como decir «después de haber comido»."),
  "p": [("*Appena* es «apenas» y *finché*, «hasta que»: *ti aspetto finché non arrivi*, te espero "
    "hasta que llegues. Ese *non* no niega nada, y se puede sacar."),
   "Donde nosotros decimos «apenas **llegue**», el italiano pone futuro: *appena **arriverò***."],
  "table": {"head": ["Conector", "Significa", "Ejemplo"],
   "rows": [["prima di + infinitivo", "antes de", "Prima di uscire, chiudi."],
    ["dopo + infinitivo compuesto", "después de", "Dopo aver mangiato, esco."],
    ["appena", "apenas, en cuanto", "Appena arriverò, ti chiamerò."],
    ["finché (non)", "hasta que", "Aspetto finché non arrivi."],
    ["mentre", "mientras", "Mentre cucino, ascolto la radio."],
    ["poi", "después, luego", "Prima studio, poi esco."],
    ["alla fine", "al final", "Alla fine ha accettato."]]},
  "ex": [["*Prima di* uscire, chiudi la finestra.", "Antes de salir, cerrá la ventana."],
   ["*Dopo aver mangiato*, esco.", "Después de comer, salgo."],
   ["*Appena* arriverò, ti chiamerò.",
    "Apenas llegue, te llamo (charlando, también *appena arrivo, ti chiamo*)."],
   ["Ti aspetto *finché* non arrivi.", "Te espero hasta que llegues."]],
  "more": [("Ojo con el modo: donde el castellano pone subjuntivo (*apenas llegue*, *hasta que "
    "vuelvas*, *después de que hable*), el italiano pone indicativo: *appena arriverò*, *finché non torni*, *dopo che avrò parlato*. Solo *prima che* pide congiuntivo: *prima che"
    " piova*.")]},

 {"h": "Innanzitutto, d'altra parte, infine",
  "r": ("Para que se siga lo que explicás, marcá el camino. *Innanzitutto* (antes que nada) "
   "arranca, *poi* suma, *d'altra parte* (por otro lado) da vuelta la idea, *infine* (por "
   "último) cierra."),
  "p": ["En un texto corto alcanza con tres. Si ponés uno en cada frase, cansa."],
  "table": {"head": ["Conector", "Significa", "Ejemplo"],
   "rows": [["innanzitutto", "ante todo, en primer lugar", "Innanzitutto, grazie."],
    ["in primo luogo", "en primer lugar", "In primo luogo è caro."],
    ["poi", "después; además", "Poi è lontano."],
    ["d'altra parte", "por otro lado", "D'altra parte, costa poco."],
    ["intanto", "mientras tanto", "Intanto preparo la cena."],
    ["in fondo", "en el fondo", "In fondo ha ragione lui."],
    ["tutto sommato", "a fin de cuentas", "Tutto sommato, è andata bene."],
    ["infine", "por último", "Infine, parliamo dei tempi."],
    ["in conclusione", "en conclusión", "In conclusione, conviene."]]},
  "ex": [["*Innanzitutto*, grazie a tutti.", "Ante todo, gracias a todos."],
   ["*In primo luogo* è caro; *poi* è lontano.", "En primer lugar, es caro; además, queda lejos."],
   ["*D'altra parte*, costa poco.", "Por otro lado, cuesta poco."],
   ["*Infine*, parliamo dei tempi.", "Por último, hablemos de los plazos."]]},

 {"h": "Benché, purché, perché: con el verbo cambiado",
  "r": ("Algunas palabras para unir piden siempre congiuntivo: *benché* (aunque), *purché* (con "
   "tal de que), *prima che* (antes de que), *a meno che non* (a menos que). *Benché sia "
   "stanco, esco*."),
  "p": [("*Perché* sirve para las dos cosas, y el verbo dice cuál. *Te lo ripeto perché non "
    "**capisci*** es «porque no entendés». *Te lo ripeto perché tu **capisca***, «para que "
    "entiendas».")],
  "table": {"head": ["Conector", "Significa", "Ejemplo"],
   "rows": [["benché / sebbene", "aunque", "Benché sia tardi, resto."],
    ["nonostante / malgrado", "aunque; a pesar de", "Nonostante piova, esco."],
    ["affinché / perché", "para que", "Te lo dico perché tu capisca."],
    ["in modo che", "de modo que (para que)", "Parlo piano in modo che tu capisca."],
    ["in modo da + infinitivo", "de modo de (mismo sujeto)", "Parto presto in modo da arrivare in tempo."],
    ["purché / a patto che", "con tal de que, siempre que", "Vengo, purché tu venga."],
    ["a meno che non", "a menos que", "Vengo, a meno che non piova."],
    ["prima che", "antes de que", "Esco prima che piova."],
    ["anche se (+ indicativo)", "aunque", "Anche se piove, esco."]]},
  "ex": [["*Benché sia* stanco, esco lo stesso.", "Aunque estoy cansado, salgo igual."],
   ["Te lo dico *perché* tu *capisca*.", "Te lo digo para que entiendas."],
   ["Ti aspetto, *purché* tu *venga* presto.", "Te espero, con tal de que vengas temprano."],
   ["Torniamo *prima che piova*.", "Volvamos antes de que llueva."],
   ["*Anche se piove*, esco.", "Aunque llueve, salgo igual."]],
  "warn": ("Para «aunque» tenés también *anche se*, que no cambia el verbo: *anche se **piove**, "
   "esco*. Si dudás, usá esa."),
  "more": [("*anche se* (aunque) va con **indicativo**: *anche se piove, esco*; *benché* dice lo "
    "mismo, pero pide congiuntivo: *benché piova*. En *a meno che non piova* el *non* no "
    "niega. Mismo sujeto: *in modo da* + infinitivo (*studio in modo da passare l'esame*); "
    "sujeto distinto: *in modo che* + congiuntivo."),
   ("*nonostante* también va con un sustantivo: *nonostante la pioggia* (a pesar de la "
    "lluvia). Y con el mismo sujeto, *a condizione di* + infinitivo: *ti accompagno a "
    "condizione di tornare presto*.")]},

 {"h": "Comunque, né… né, non solo… ma anche",
  "r": ("Cuando algo no cambia tu decisión, decís «igual» o «de todos modos». En italiano es "
    "*comunque*: *non ho tempo; **comunque** ti aiuto*, no tengo tiempo, igual te ayudo."),
  "p": ["«Ni… ni» es *né… né*: *né Anna né Luca*, ni Anna ni Luca.",
    ("«No solo… sino también» es *non solo… ma anche*: ***non solo** è caro, **ma anche** "
     "lontano*, no solo es caro, sino también lejano.")],
  "table": {"head": ["Conector", "Sentido", "Ojo con"],
   "rows": [["anche se", "aunque (hecho real)", "indicativo; benché pide congiuntivo"],
    ["comunque / lo stesso", "de todos modos / igual", "Ci provo lo stesso."],
    ["comunque + congiuntivo", "como sea que", "Comunque vada, ci provo."],
    ["né… né", "ni… ni", "con el verbo antes, lleva non"],
    ["non solo… ma anche", "no solo… sino también", "Non solo studia, ma anche lavora."]]},
  "ex": [["*Anche se* fa freddo, usciamo.", "Aunque hace frío, salimos."],
   ["Non ho tempo; *comunque* ti aiuto.", "No tengo tiempo; igual te ayudo."],
   ["*Non solo* è caro, *ma anche* lontano.", "No solo es caro, sino también lejano."],
   ["*Né* Anna *né* Luca sono venuti.", "Ni Anna ni Luca vinieron."]],
  "warn": ("*Né* sigue la regla de *nessuno*. Si va después del verbo, delante hace falta *non*: "
    "*non sono venuti né Anna né Luca*. Si va antes, no hace falta: *né Anna né Luca sono "
    "venuti*.")},

 {"h": "Cioè, per quanto ne so, così… che",
  "r": ("*Cioè* aclara, «o sea». *Per quanto ne so* te cubre, «por lo que sé». *Così… che* es "
   "«tan… que»: *è così stanco che non parla*."),
  "ex": [["È fiorentino, *cioè* è nato a Firenze.", "Es florentino, o sea, nació en Florencia."],
   ["*Per quanto* ne so, arriva domani.", "Por lo que sé, llega mañana."],
   ["È *così* stanco *che* non parla.", "Está tan cansado que no habla."],
   ["Era arrabbiato *a tal punto che* non rispondeva.", "Estaba enojado a tal punto que no respondía."]],
  "warn": ("*Così… che* y *così… come* no son lo mismo. La primera cuenta una consecuencia, y la "
   "segunda compara: *non è così alto come credevo*.")},

 {"h": "Anche se piove, nonostante la pioggia",
  "r": ("La misma idea se puede decir con un verbo o con una cosa. *Anche se **piove**, usciamo*;"
   " *nonostante **la pioggia**, usciamo*, a pesar de la lluvia, salimos."),
  "p": [("Sirve para no repetir siempre la misma estructura al escribir. Con la causa es igual: "
    "*perché piove* o *per la pioggia*."),
   ("Si la persona es la misma, también vale el verbo sin cambiar: *puoi venire **a "
    "condizione di portare** qualcosa*.")],
  "table": {"head": ["Relación", "Conector + verbo", "Preposición + sustantivo", "Infinitivo (mismo sujeto)"],
   "rows": [["causa", "perché, siccome, dato che + indicativo", "per, a causa di: *per la pioggia*", "per + infinitivo compuesto: *per aver parcheggiato*"],
    ["concesión", "anche se + indicativo; benché + congiuntivo", "nonostante: *nonostante la pioggia*", "pur + gerundio (*pur essendo*): por ahora, reconocerlo"],
    ["condición", "se + indicativo; purché, a patto che + congiuntivo", "in caso di: *in caso di pioggia*", "a condizione di: *a condizione di pagare*"]]},
  "ex": [["*Anche se piove*, usciamo.", "Aunque llueve, salimos."],
   ["*Benché piova*, usciamo.", "Aunque llueva, salimos."],
   ["*Nonostante la pioggia*, usciamo.", "A pesar de la lluvia, salimos."],
   ["L'hanno multato *per aver parcheggiato* in doppia fila.", "Lo multaron por haber estacionado en doble fila."],
   ["Puoi venire *a condizione di portare* qualcosa da bere.", "Podés venir con la condición de que traigas algo para tomar."]]},
]},

29: {
"intro": ("«Creo que **se fue**», «espero que **hayas llegado** bien»: para opinar hoy sobre algo "
   "que ya pasó, el italiano usa las dos piezas del pasado y cambia solo la primera. *È "
   "partito* da *credo che sia partito*."),
"blocks": [
 {"h": "Che abbia mangiato, che sia partito",
  "r": ("Es el pasado que ya sabés, con la primera pieza cambiada: *ha mangiato* da *che "
   "**abbia** mangiato*; *è partita*, *che **sia** partita*."),
  "p": ["Se elige *avere* o *essere* igual que siempre, y con *essere* el final sigue a la persona."],
  "table": {"head": ["", "con avere", "con essere"],
   "rows": [["io", "abbia parlato", "sia andato/a"],
    ["tu", "abbia parlato", "sia andato/a"],
    ["lui/lei", "abbia parlato", "sia andato/a"],
    ["noi", "abbiamo parlato", "siamo andati/e"],
    ["voi", "abbiate parlato", "siate andati/e"],
    ["loro", "abbiano parlato", "siano andati/e"]]},
  "ex": [["Credo che *abbia* già *mangiato*.", "Creo que ya comió."],
   ["Penso che Anna *sia partita* ieri.", "Creo que Anna se fue ayer."],
   ["Spero che *siate arrivati* bene.", "Espero que hayan llegado bien."],
   ["Temo che la nonna *si sia persa*.", "Temo que la abuela se haya perdido."]]},

 {"h": "Credo che sia partito: opinar sobre lo que pasó",
  "r": ("Va cuando hoy opinás, dudás o sentís algo sobre una cosa que ya pasó: *credo che sia già"
   " partito*, creo que ya se fue; *mi dispiace che tu non sia venuto*, lamento que no hayas"
   " venido."),
  "p": ["Los comienzos son los mismos de la semana 25. Lo único nuevo es que lo otro pasó antes."],
  "ex": [["Credo che *sia* già *partito*.", "Creo que ya salió."],
   ["Mi dispiace che tu non *sia venuto*.", "Lamento que no hayas venido."],
   ["Non penso che *abbiano capito*.", "No creo que hayan entendido."],
   ["È strano che non *abbia chiamato*.", "Es raro que no haya llamado."],
   ["*Può darsi che* sia già *partito*.", "Puede ser que ya se haya ido."]],
  "more": [("Sirven los mismos disparadores de la semana 25, más algunos muy frecuentes: *può darsi "
    "che* (puede ser que), *è probabile che* (es probable que), *dubito che* (dudo que), "
    "*sembra che* (parece que).")]},

 {"h": "Che venga domani, che sia venuto ieri",
  "r": ("Mirá cuándo pasa lo segundo. Si es ahora o después, una sola palabra: *credo che "
   "**venga** domani*. Si ya pasó, dos: *credo che **sia venuto** ieri*."),
  "p": [("En castellano lo ves en el mismo lugar: «espero que **esté** bien» y «espero que **haya "
    "estado** bien».")],
  "table": {"head": ["Frase", "Cuándo pasa la acción"],
   "rows": [["Credo che venga.", "ahora o después"],
    ["Credo che sia venuto.", "antes"],
    ["Spero che stia bene.", "ahora"],
    ["Spero che sia stato bene.", "en aquel momento"]]},
  "ex": [["Credo che *venga* domani.", "Creo que viene mañana."],
   ["Credo che *sia venuto* ieri.", "Creo que vino ayer."],
   ["Spero che *stia* bene.", "Espero que esté bien."],
   ["Spero che *sia stato* bene.", "Espero que la haya pasado bien."]]},

 {"h": "Benché abbia studiato; la più bella che abbia visto",
  "r": ("Con *benché* (aunque) y con «lo más lindo que…», también va así si ya pasó: *benché "
   "**abbia studiato**, non si sente pronto*; *è la cosa più bella che io **abbia** mai "
   "**visto***."),
  "ex": [["*Benché abbia studiato*, non si sente pronto.", "Aunque estudió, no se siente listo."],
   ["*Sebbene abbia dormito* dieci ore, è ancora stanco.", "Aunque durmió diez horas, sigue cansado."],
   ["È la cosa più bella che io *abbia* mai *visto*.", "Es lo más lindo que vi en mi vida."],
   ["*Chiunque sia stato*, ha sbagliato.", "Quienquiera que haya sido, se equivocó."]],
  "warn": "*Dopo che* no entra en este grupo: *dopo che **è** partito*, después de que se fue.",
  "more": [("También piden congiuntivo *l'unico che* (el único que: *è l'unico che mi abbia aiutato*)"
    " y *chiunque* (quienquiera que, cualquiera que): *chiunque abbia aperto la porta, dovrà "
    "pagare*.")]},
]},

30: {
"intro": ("«Quería que **vinieras**», «ojalá **fuera** cierto», «como si nada **hubiera pasado**»: "
   "son formas que en castellano usás sin pensar. En italiano van en los mismos lugares, y "
   "son muy regulares. Esta semana aprendés a armarlas."),
"parts": [
 {"h": "Congiuntivo imperfetto: forma e irregulares", "blocks": [0, 1],
  "match": r"Completá con el imperfecto del subjuntivo|Completá con el congiuntivo imperfetto|formas irregulares"},
 {"h": "Trapassato, cuándo aparecen, «ojalá» y «como si»", "blocks": [2, 3, 4],
  "match": r"trapassato|pluscuamperfecto|si…|Ojalá|magari|come se|Traducí"},
],
"blocks": [
 {"h": "Parlassi, vendessi, fossi",
  "r": ("Sacale *-re* al verbo y poné *-ssi, -ssi, -sse, -ssimo, -ste, -ssero*: *parlare* da *che"
   " parlassi*, que hablara; *vendere*, *che vendessi*. *Essere* es distinto: *fossi, "
   "fosse*."),
  "p": ["Suena parecido a nuestro «hablase», y eso ayuda a acordarse de la doble *s*."],
  "table": {"head": ["", "parlare", "vendere", "dormire", "avere", "essere"],
   "rows": [["io", "parlassi", "vendessi", "dormissi", "avessi", "fossi"],
    ["tu", "parlassi", "vendessi", "dormissi", "avessi", "fossi"],
    ["lui/lei", "parlasse", "vendesse", "dormisse", "avesse", "fosse"],
    ["noi", "parlassimo", "vendessimo", "dormissimo", "avessimo", "fossimo"],
    ["voi", "parlaste", "vendeste", "dormiste", "aveste", "foste"],
    ["loro", "parlassero", "vendessero", "dormissero", "avessero", "fossero"]]},
  "ex": [["Volevo che tu *parlassi* con lei.", "Quería que hablaras con ella."],
   ["Pensavo che *dormisse*.", "Pensaba que dormía."],
   ["Credevo che *fosse* tardi.", "Creía que era tarde."]],
  "warn": "Con *io* y con *tu* es igual, así que decí quién si hay dudas: *volevo che **tu** parlassi*."},

 {"h": "Facessi, dicessi, dessi",
  "r": ("Se arman con el mismo comienzo que *facevo* y *dicevo*: *facessi*, *dicessi*, "
    "*bevessi*. Además de *essere*, se apartan dos: *dare* da *dessi* y *stare*, *stessi*."),
  "table": {"head": ["Verbo", "io/tu", "lui/lei", "loro"],
   "rows": [["fare (hacer)", "facessi", "facesse", "facessero"],
    ["dire (decir)", "dicessi", "dicesse", "dicessero"],
    ["bere (tomar, beber)", "bevessi", "bevesse", "bevessero"],
    ["porre (poner)", "ponessi", "ponesse", "ponessero"],
    ["tradurre (traducir)", "traducessi", "traducesse", "traducessero"],
    ["dare (dar)", "dessi", "desse", "dessero"],
    ["stare (estar)", "stessi", "stesse", "stessero"]]},
  "ex": [["Volevo che mi *dicessi* la verità.", "Quería que me dijeras la verdad."],
   ["Vorrei che *facessimo* una pausa.", "Me gustaría que hiciéramos una pausa."],
   ["Pensavo che *stessi* male.", "Pensaba que estabas mal."],
   ["Speravo che mi *dessero* una mano.", "Esperaba que me dieran una mano."]]},

 {"h": "Che fosse partito, che avessero mangiato",
  "r": ("Con dos piezas, para algo que había pasado antes: *credevo che **fosse partito***, creía"
   " que se había ido; *pensavo che **aveste mangiato***."),
  "p": ["Es *era partito* con la primera pieza cambiada: *era*, *fosse*; *aveva*, *avesse*."],
  "ex": [["Credevo che *fosse partito*.", "Creía que se había ido."],
   ["Pensavo che *aveste* già *mangiato*.", "Pensaba que ya habían comido."],
   ["Magari l'*avessi saputo* prima!", "¡Ojalá lo hubiera sabido antes!"]],
  "more": [("También es la forma que va, al escribir, en el *se* de la hipótesis imposible del pasado (*se "
    "l'avessi saputo...*). La frase completa, con su condizionale, la armás en la semana 33.")]},

 {"h": "Credevo che venisse, vorrei che venisse",
  "r": ("*Venisse* y *fosse venuto* aparecen cuando el primer verbo está en pasado, o es "
    "*vorrei*: *credevo che **venisse***, creía que venía; *vorrei che tu **venissi***, "
    "querría que vinieras."),
  "p": [("Si lo otro pasó antes todavía, dos piezas: *credevo che **fosse venuto***, creía que "
    "había venido."),
   ("Con *volevo* y *vorrei* el castellano hace exactamente lo mismo. Con *credevo* no: "
    "decimos «creía que ven**ía**».")],
  "table": {"head": ["Principal", "Subordinada", "Ejemplo"],
   "rows": [["presente", "congiuntivo presente", "Credo che venga."],
    ["presente", "congiuntivo passato", "Credo che sia venuto."],
    ["pasado", "congiuntivo imperfetto", "Credevo che venisse."],
    ["pasado", "congiuntivo trapassato", "Credevo che fosse venuto."],
    ["condizionale", "congiuntivo imperfetto", "Vorrei che venisse."]]},
  "ex": [["Credevo che *venisse*.", "Creía que venía."],
   ["Credevo che *fosse venuto*.", "Creía que había venido."],
   ["Vorrei che tu *venissi*.", "Me gustaría que vinieras."]],
  "more": [("Lo posterior también va en imperfetto después de un condizionale o de un verbo de "
    "voluntad: *volevo che venisse* (quería que viniera). Con verbos de opinión, en cambio, "
    "lo posterior va en condizionale passato: lo ves en la semana 32."),
   ("Una subordinada con *che* que abre la frase como sujeto también pide congiuntivo: *Che "
    "fosse stanco era evidente*. Igual *il fatto che* (el hecho de que, sin *di*): *il fatto "
    "che non studiasse le pesava*.")]},

 {"h": "Magari fosse vero! Come se niente fosse",
  "r": ("Para desear lo que no es, *magari* o *se solo*: ***magari fosse** vero!*, ¡ojalá fuera "
   "cierto! «Como si» es *come se*: *parla **come se fosse** un esperto*."),
  "p": ["En castellano van las mismas formas, así que podés traducir derecho."],
  "ex": [["*Magari fosse* vero!", "¡Ojalá fuera cierto!"],
   ["*Se solo avessi* più tempo...", "Si tan solo tuviera más tiempo..."],
   ["Parla *come se fosse* un esperto.", "Habla como si fuera un experto."],
   ["Fa *come se* non *fosse successo* niente.", "Hace como si no hubiera pasado nada."]]},
]},

31: {
"intro": ("«Habría ido», «tendrías que haberme avisado», «dijo que vendría». Las dos primeras "
   "coinciden con el castellano. La tercera no, y es la que más se nota: el italiano dice "
   "*ha detto che **sarebbe venuto***."),
"blocks": [
 {"h": "Avrei fatto, sarei andato",
  "r": ("*Avrei* o *sarei* y el verbo: *avrei fatto lo stesso*, habría hecho lo mismo; *sarei "
   "venuta volentieri*, habría venido con gusto."),
  "p": ["*Avere* o *essere* se elige como siempre, y con *essere* el final sigue a la persona.",
   ("Dos nombres que vas a leer en las consignas: *farei* es *condizionale presente*, y "
    "*avrei fatto*, *condizionale passato*.")],
  "table": {"head": ["", "con avere", "con essere"],
   "rows": [["io", "avrei fatto", "sarei andato/a"],
    ["tu", "avresti fatto", "saresti andato/a"],
    ["lui/lei", "avrebbe fatto", "sarebbe andato/a"],
    ["noi", "avremmo fatto", "saremmo andati/e"],
    ["voi", "avreste fatto", "sareste andati/e"],
    ["loro", "avrebbero fatto", "sarebbero andati/e"]]},
  "ex": [["*Avrei fatto* lo stesso.", "Habría hecho lo mismo."],
   ["Anna *sarebbe venuta* volentieri.", "Anna habría venido con gusto."],
   ["Con te *ci saremmo divertiti*.", "Con vos nos habríamos divertido."]]},

 {"h": "Avresti dovuto dirmelo: lo que no pasó",
  "r": ("Para lo que podría haber pasado y no pasó, igual que en castellano: *sarei venuto, ma "
   "non ho potuto*, habría venido, pero no pude."),
  "p": [("Con *dovere* es un reproche: *avresti dovuto avvisarmi*, me tendrías que haber avisado. "
    "Con *volere*, algo que quedó sin hacer: *avrei voluto aiutarti*."),
   ("Compará con el *condizionale presente*: *verrei* todavía puede ser. El *passato*, *sarei"
    " venuto*, ya no.")],
  "ex": [["*Avrei voluto* aiutarti.", "Habría querido ayudarte."],
   ["*Sarei venuto*, ma non ho potuto.", "Habría venido, pero no pude."],
   ["Al posto tuo, *avrei detto* di no.", "En tu lugar, habría dicho que no."],
   ["*Avresti dovuto* avvisarmi.", "Me tendrías que haber avisado."]],
  "warn": ("Usalo solo si ya no hay vuelta. Para mañana es *verrei volentieri*. *Sarei venuto "
   "volentieri* avisa que no vas a ir."),
  "more": [("Si el infinitivo es de los que van con *essere* (*restare, partire, venire*), el modal "
    "puede tomar *essere*: *sarebbe dovuto restare* (se tendría que haber quedado), *sarebbe "
    "potuta partire* (se podría haber ido). *avrebbe dovuto restare* también se oye y se "
    "acepta.")]},

 {"h": "Avrei dovuto partire: con dos verbos",
  "r": ("Cuando hay otro verbo detrás, *avrei dovuto* sirve siempre: *avrei dovuto partire "
   "prima*, tendría que haber salido antes. Con los verbos de *essere* también vas a leer "
   "*sarei dovuto partire*."),
  "p": [("Las palabritas van pegadas atrás, *avresti dovuto dir**melo***, o adelante, ***me lo** "
    "avresti dovuto dire*.")],
  "table": {"head": ["Pronombre delante del modal", "Pronombre pegado al infinitivo"],
   "rows": [["Mi sarei dovuto alzare", "Avrei dovuto alzarmi"],
    ["Te lo avrei dovuto dire", "Avrei dovuto dirtelo"],
    ["Ci saremmo dovuti fermare", "Avremmo dovuto fermarci"]]},
  "ex": [["*Sarei dovuto* partire prima.", "Habría tenido que salir antes."],
   ["*Avrei dovuto* partire prima.", "Habría tenido que salir antes."],
   ["Non *saremmo potuti* venire prima.", "No habríamos podido venir antes."],
   ["*Avresti dovuto dirmelo*.", "Tendrías que habérmelo dicho."],
   ["Me lo *avresti dovuto dire*.", "Me lo tendrías que haber dicho."]],
  "warn": ("Con *mi*, *ti*, *si* mirá dónde están. Pegado atrás, *avere*: *avrei dovuto alzarmi*. "
   "Adelante, *essere*: *mi sarei dovuto alzare*.")},

 {"h": "Ha detto che sarebbe venuto: dijo que vendría",
  "r": ("Es la gran diferencia con el castellano. «Dijo que **vendría**» lleva en italiano las "
   "dos piezas: *ha detto che **sarebbe venuto***. Va siempre que cuentes, desde el pasado, "
   "algo que iba a pasar después."),
  "p": ["También para «iba a»: *pensavo che ti **sarebbe piaciuto***, pensaba que te iba a gustar."],
  "ex": [["Mi ha promesso che *sarebbe tornato*.", "Me prometió que volvería."],
   ["Non sapevo che *avrebbe portato* gli amici.", "No sabía que iba a traer a los amigos."],
   ["Era sicuro che *avremmo vinto*.", "Estaba seguro de que íbamos a ganar."],
   ["Pensavo che ti *sarebbe piaciuto*.", "Pensaba que te iba a gustar."]],
  "warn": "*Ha detto che verrebbe* es el castellano palabra por palabra, y se nota enseguida."},

 {"h": "Il ladro sarebbe fuggito: según dicen",
  "r": ("En los diarios avisa que el dato no está confirmado: *il ladro **sarebbe fuggito** in "
   "auto*, el ladrón habría huido en auto. Es el «habría» de nuestros noticieros."),
  "ex": [["Il ladro *sarebbe fuggito* in auto.", "El ladrón habría huido en auto."],
   ["Secondo il giornale, *avrebbero* già *firmato*.", "Según el diario, ya habrían firmado."],
   ["Il ministro *si sarebbe dimesso* ieri sera.", "El ministro habría renunciado anoche."]]},

 {"h": "Trampas del hispanohablante",
  "r": ("Cuatro errores que salen del castellano. Usar *avere* donde va *essere*. Usar una sola "
    "palabra, *verrebbe*, donde van dos. Decir *potrei* en lugar de *avrei potuto*. Y "
    "olvidar *essere* con los verbos que llevan *mi*, *ti*, *si*."),
  "ex": [["*Sarei uscito* con voi.", "Habría salido con ustedes."],
         ["Ha detto che *sarebbe uscito* più tardi.", "Dijo que saldría más tarde."],
         ["Adesso *potrei* aiutarti; ieri *avrei potuto*.", "Ahora podría ayudarte; ayer habría podido."]],
  "table": {"head": ["Calco", "Italiano"],
            "rows": [["avrei venuto", "sarei venuto"],
                     ["ha detto che verrebbe", "ha detto che sarebbe venuto"],
                     ["ieri potrei aiutarti", "ieri avrei potuto aiutarti"],
                     ["avrei alzato presto (yo)", "mi sarei alzato presto"]]},
  "warn": "*Venire, andare, uscire, partire, arrivare* y los reflexivos llevan *essere*, también en el condicional compuesto."},

 {"h": "Quejarse y reclamar sin perder la razón",
  "r": ("Un reclamo se entiende mejor si contás **tres cosas** en orden: qué pasó, qué esperabas "
    "y qué pedís. Decilo firme, sin gritos y sin disculparte de más."),
  "p": [("Qué pasó: *la lavatrice che ho comprato non funziona*, el lavarropas que compré no "
     "funciona. Qué esperabas: *mi aspettavo che arrivasse entro venerdì*, esperaba que "
     "llegara el viernes a más tardar. Para lo que pedís, empezá con *vorrei*.")],
  "ex": [["*Mi scusi, ma* la lavatrice che ho comprato non funziona.", "Disculpe, pero el lavarropas que compré no funciona."],
         ["*Mi aspettavo che* arrivasse entro venerdì.", "Esperaba que llegara el viernes, a más tardar."],
         ["*Vorrei segnalare* un problema con la fattura.", "Quisiera señalar un problema con la factura."],
         ["*Non è possibile che* nessuno mi abbia avvisato.", "No puede ser que nadie me haya avisado."]],
  "warn": "*È una vergogna!* o *esigo* (exijo) suben el conflicto y te dejan sin "
          "margen. Guardalos para cuando lo amable ya no funcionó.",
  "tip": ("Para abrir el reclamo sirve *mi scusi, ma…* No te estás disculpando de verdad: es una "
    "fórmula amable, y el *ma* avisa que viene la queja."),
  "more": ["En un mail: *Le scrivo per segnalare…*, *Mi aspetterei una risposta "
           "entro…*, *Resto in attesa di un Suo riscontro* (quedo a la espera de "
           "su respuesta). Lo oral y lo escrito piden la misma estructura."]},

 {"h": "Escribirle a un amigo: Caro…, un abbraccio",
  "r": "El mensaje informal abre con *Caro / Cara* + nombre y cierra con un saludo afectuoso. *Caro* concuerda con quien lo recibe.",
  "table": {"head": ["Momento", "Informal", "Formal (semana 42)"],
            "rows": [["abrir", "Caro Luca, / Cara Anna, / Ciao Marco!", "Gentile Signora Rossi,"],
                     ["empezar", "Come stai? Scusa se ti rispondo solo ora.", "Le scrivo per…"],
                     ["cerrar", "Un abbraccio / Un bacio / A presto!", "Distinti saluti"],
                     ["firmar", "Tuo/Tua, Giulia", "Cordiali saluti, Giulia Bianchi"]]},
  "ex": [["*Cara* Anna, come stai?", "Querida Ana, ¿cómo estás?"],
         ["*Cari* ragazzi, grazie di tutto!", "Queridos chicos, ¡gracias por todo!"],
         ["*Scusa se* ti rispondo solo ora.", "Perdón por contestarte recién ahora."],
         ["*Un abbraccio* e *a presto*!", "¡Un abrazo y hasta pronto!"]],
  "warn": "«Querido/a» se dice *caro* (*cara*, *cari*, *care*), y concuerda con quien lee. Y *Cordiali saluti* a un amigo suena frío: cerrá con *un abbraccio*.",
  "q": [{"prompt": "Le escribís a tu amiga Giulia.", "stem": "___ Giulia, come stai?", "answer": "Cara", "options": ["Cara", "Caro", "Gentile"], "why": "A una amiga se le escribe *cara*, y concuerda con Giulia. *Gentile* es formal."},
        {"prompt": "Cerrás un mensaje a un amigo.", "stem": "Un ___ e a presto!", "answer": "abbraccio", "options": ["abbraccio", "saluto distinto", "riscontro"], "why": "*Un abbraccio* es de amigos. *Distinti saluti* y *riscontro* son de carta formal."}]},
]},

32: {
"intro": ("«Creo que viene», «creía que venía», «creía que vendría»: cuando una frase cuelga de "
   "otra, el segundo verbo se acomoda al primero. Esta semana no aprendés formas nuevas. "
   "Aprendés a elegir entre las que ya sabés, con dos preguntas."),
"blocks": [
 {"h": "Credo che venga, credevo che venisse: las dos preguntas",
  "q": [{"prompt": "Principal en pasado, acción anterior.",
    "stem": "Credevo che Marco ___ già partito.",
    "answer": "fosse",
    "options": ["fosse", "sia", "sarebbe"],
    "why": "*Credevo* es pasado y lo otro pasó antes: trapassato, *fosse partito*."},
   {"prompt": "Principal en pasado, acción posterior.",
    "stem": "Credevo che Marco ___ il giorno dopo.",
    "answer": "sarebbe partito",
    "options": ["sarebbe partito", "partirà", "parta"],
    "why": "Visto desde *credevo*, lo que viene después va en condizionale compuesto."}],
  "r": ("Hacete dos preguntas. ¿El primer verbo está en presente o en pasado? ¿Lo otro pasa "
   "antes, al mismo tiempo o después? *Credo che **parta** domani*; *credevo che **fosse "
   "partito***."),
  "p": ["Con el primero en presente: *venga* si es ahora o después, *sia venuto* si ya pasó.",
   ("Con el primero en pasado: *venisse* si es al mismo tiempo, *fosse venuto* si ya había "
    "pasado, *sarebbe venuto* si iba a pasar.")],
  "table": {"head": ["Principal", "Anterior", "Simultáneo", "Posterior"],
   "rows": [["presente / futuro", "congiuntivo passato", "congiuntivo presente", "congiuntivo presente"],
    ["pasado", "congiuntivo trapassato", "congiuntivo imperfetto", "condizionale passato"],
    ["condizionale (vorrei, sarebbe meglio)", "congiuntivo trapassato", "congiuntivo imperfetto", "congiuntivo imperfetto"]]},
  "ex": [["Credo che *sia partito* ieri.", "Creo que se fue ayer."],
   ["Credo che *parta* domani.", "Creo que se va mañana."],
   ["Credevo che *fosse partito*.", "Creía que se había ido."],
   ["Credevo che *sarebbe partito* dopo.", "Creía que se iría después."]],
  "warn": ("Con lo que uno quiere no hay que pensar tanto: *volevo che **venisse***, quería que "
   "viniera, aunque sea para después."),
  "more": [("Con el principal en condizionale, lo simultáneo y lo posterior van en imperfetto: "
    "*vorrei che tu venissi domani* (me gustaría que vinieras mañana), *sarebbe meglio che lo"
    " dicesse lui* (sería mejor que lo dijera él). Lo anterior, en trapassato: *vorrei che tu"
    " avessi studiato di più*."),
   ("Con el principal en presente, lo anterior que **describe o dura** (lo que en indicativo "
    "sería imperfetto) va en congiuntivo imperfetto: *credo che da giovane fosse timido*, "
    "*penso che allora vivessero a Roma*. Un hecho puntual, en passato: *credo che sia "
    "partito ieri*.")]},

 {"h": "Pensavo che sarebbe venuto: lo que iba a pasar",
  "r": ("Para «dijo que llegaría» o «pensaba que iba a ser fácil», las dos piezas: *ha detto che "
   "**sarebbe arrivato** alle otto*; *pensavo che **sarebbe stato** più facile*."),
  "ex": [["Ha detto che *sarebbe arrivato* alle otto.", "Dijo que llegaría a las ocho."],
   ["Sapevo che *avresti capito*.", "Sabía que ibas a entender."],
   ["Pensavo che *sarebbe stato* più facile.", "Pensaba que iba a ser más fácil."]],
  "warn": ("Nosotros usamos una sola palabra, «llegaría», y por eso sale *arriverebbe*. En italiano "
   "ahí no va."),
  "more": [("Vale igual después de *pensavo che* y después de *ha detto che* o *sapevo che*. La forma es *avrei* / *sarei* + participio (*avrebbe "
    "capito*, *sarebbe arrivato*); la tabla completa y sus otros usos los viste en la semana "
    "31.")]},

 {"h": "So che è partito, sapevo che era partito",
  "q": [{"prompt": "Principal en pasado, acción simultánea.",
    "stem": "Sapevo che Luca ___ a Milano.",
    "answer": "abitava",
    "options": ["abitava", "abiti", "abiterà"],
    "why": "*Sapere che* no pide congiuntivo, y pasa a la vez que *sapevo*: imperfetto, *abitava*."},
   {"prompt": "Principal en presente, acción posterior.",
    "stem": "So che domani Luca ___.",
    "answer": "partirà",
    "options": ["partirà", "partiva", "sarebbe partito"],
    "why": "*So* es presente y falta que pase: futuro, *partirà*. El condizionale pide un *sapevo*."}],
  "r": ("Con *so*, *vedo* o *dico* el verbo no cambia de forma, pero se acomoda igual: *so che "
   "**è partito***, sé que se fue; *sapevo che **era partito***, sabía que se había ido; "
   "*sapevo che **sarebbe partito***, sabía que se iba a ir."),
  "table": {"head": ["Principal", "Anterior", "Simultáneo", "Posterior"],
   "rows": [["presente", "passato prossimo", "presente", "futuro"],
    ["pasado", "trapassato prossimo", "imperfetto", "condizionale passato"]]},
  "ex": [["So che *è partito*.", "Sé que se fue."],
   ["So che *partirà* domani.", "Sé que se va mañana."],
   ["Sapevo che *era partito*.", "Sabía que se había ido."],
   ["Sapevo che *sarebbe partito*.", "Sabía que se iba a ir."]]},

 {"h": "Presente o pasado; antes, a la vez o después",
  "r": ("No trates de recordar una tabla. Antes de escribir el segundo verbo, contestá las dos "
   "preguntas: ¿el primero es presente o pasado?, ¿esto pasa antes, a la vez o después?"),
  "p": [("*Pensavo che…*, pasado. Que iba a llover, después: *sarebbe piovuto*. Que llovía, a la "
    "vez: *piovesse*.")],
  "ex": [["Penso che ieri *abbia piovuto*.", "Creo que ayer llovió. (presente + antes)"],
   ["Pensavo che *piovesse*.", "Pensaba que llovía. (pasado + a la vez)"],
   ["Pensavo che *sarebbe piovuto*.", "Pensaba que iba a llover. (pasado + después)"]],
  "more": [("Con **el mismo sujeto** no hay *che*: *di* + infinitivo, y si la acción es anterior, "
    "infinitivo compuesto: *era contento di aver cambiato la legge* (estaba contento de haber"
    " cambiado la ley), *speravo di aver capito* (esperaba haber entendido).")]},
]},

33: {
"intro": ("«Si tengo tiempo, te llamo», «si tuviera tiempo, te llamaría», «si hubiera tenido "
   "tiempo, te habría llamado». Las tres se arman igual que en castellano. Si las decís bien"
   " en castellano, las vas a decir bien en italiano."),
"parts": [
 {"h": "Realidad y posibilidad", "blocks": [0, 1],
  "match": r"indicativo|congiuntivo imperfetto|imperfecto del subjuntivo|irrealtà nel presente|\(realtà\)"},
 {"h": "Irrealidad en el pasado, mixtos y otras formas", "blocks": [2, 3, 4],
  "match": r"trapassato|pluscuamperfecto|misto"},
],
"blocks": [
 {"h": "Se ho tempo, se avessi tempo, se avessi avuto tempo",
  "r": ("Son tres, igual que en castellano. Puede pasar: *se **ho** tempo, ti **chiamo***. Lo "
   "imaginás: *se **avessi** tempo, ti **chiamerei***. Ya no puede ser: *se **avessi avuto**"
   " tempo, ti **avrei chiamato***."),
  "p": [("Se corresponden palabra por palabra con «si tengo», «si tuviera» y «si hubiera tenido». "
    "Decilo en castellano y copialo.")],
  "table": {"head": ["Tipo", "Con se...", "La otra parte", "Ejemplo"],
   "rows": [["I — real", "indicativo presente/futuro", "indicativo o imperativo", "Se ho tempo, ti chiamo."],
    ["II — posible / irreal presente", "congiuntivo imperfetto", "condizionale presente", "Se avessi tempo, ti chiamerei."],
    ["III — imposible (pasado)", "congiuntivo trapassato", "condizionale passato", "Se avessi avuto tempo, ti avrei chiamato."]]},
  "ex": [["Se *ho* tempo, ti *chiamo*.", "Si tengo tiempo, te llamo."],
   ["Se *avessi* tempo, ti *chiamerei*.", "Si tuviera tiempo, te llamaría."],
   ["Se *avessi avuto* tempo, ti *avrei chiamato*.", "Si hubiera tenido tiempo, te habría llamado."],
   ["Se *verrai* a Roma, ti *porterò* al Colosseo.", "Si venís a Roma, te llevo al Coliseo."]],
  "warn": ("Una sola diferencia, en la primera: si hablás del futuro, el italiano puede poner "
    "futuro en las dos partes, *se **verrai** a Roma, ti **porterò** al Colosseo*. También "
    "vale el presente: *se **vieni**, ti **porto***."),
  "more": [("El tipo I habla de algo que puede pasar de verdad. El II, de algo improbable o contrario"
    " a los hechos de hoy. El III, de algo que ya no puede pasar porque el momento pasó.")]},

 {"h": "Se potessi, verrei: nunca «se potrei»",
  "r": ("Cuando imaginás algo, detrás de *se* va *potessi*, *avessi*, *fossi*. Las formas en "
    "*-rei* van en la otra mitad: *se **potessi**, **verrei** subito*."),
  "p": ["Es lo mismo que con «si podría»: se oye, pero está mal."],
  "ex": [["Se *fossi* ricco, *comprerei* una casa al mare.", "Si fuera rico, me compraría una casa en la playa."],
   ["Se *potessi*, *verrei* subito.", "Si pudiera, iría enseguida."],
   ["Se *fosse venuto*, l'*avremmo visto*.", "Si hubiera venido, lo habríamos visto."]],
  "tip": ("*Se* también puede ser «si» de pregunta, *non so se verrebbe*, no sé si vendría. Ahí no "
   "hay condición, y vale.")},

 {"h": "Se avessi studiato, ora saresti laureato",
  "r": ("Se puede mezclar un pasado que no fue con un presente que tampoco: *se **avessi "
   "studiato**, ora **saresti** laureato*, si hubieras estudiado, ahora estarías recibido."),
  "p": ["Cada mitad lleva el tiempo que le toca, y no hay que hacerlas coincidir."],
  "ex": [["Se *avessi studiato*, ora *saresti* laureato.", "Si hubieras estudiado, ahora estarías recibido."],
   ["Se *fossi* più ordinato, non *avresti perso* le chiavi.", "Si fueras más ordenado, no habrías perdido las llaves."],
   ["Se non *fossi* così timido, le *avresti parlato*.", "Si no fueras tan tímido, le habrías hablado."]]},

 {"h": "A meno che, purché, nel caso in cui",
  "r": ("«Si» no es la única manera de poner una condición. «Con tal de que» es *purché* y «a "
    "menos que» es *a meno che non*. Las dos piden congiuntivo: *ti presto la macchina "
    "purché tu **guidi** piano*, te presto el auto con tal de que manejes despacio."),
  "p": [("«En caso de que» es *nel caso in cui* o, más formal, *qualora*. También piden "
     "congiuntivo: *qualora **fosse** necessario, mi chiami*, en caso de que fuera necesario, "
     "llámeme.")],
  "ex": [["Vengo, *a meno che non piova*.", "Voy, a menos que llueva."],
   ["Ti presto la macchina *purché* tu *guidi* piano.", "Te presto el auto con tal de que manejes despacio."],
   ["*Qualora fosse* necessario, mi chiami.", "En caso de que fuera necesario, llámeme."],
   ["*Magari piovesse*!", "¡Ojalá lloviera!"]],
  "more": [("En *a meno che non piova* el *non* no niega: es «a menos que llueva». *se per caso* = si"
    " por casualidad; *se mai* = si alguna vez (*se mai lo vedi, salutalo*). Y en la "
    "exclamación se puede saltear el *se*: *Avessi saputo, sarei venuto!* (¡si hubiera "
    "sabido, habría venido!).")]},

 {"h": "Se lo sapevo, non venivo",
  "r": ("Al hablar, la tercera se acorta: *se lo **sapevo**, non **venivo***. Es como nuestro «si"
   " lo sabía, no venía». Entre amigos es normal."),
  "p": ["Al escribir va la larga: *se l'avessi saputo, non sarei venuto*."],
  "ex": [["Se lo *sapevo*, non *venivo*.", "Si lo sabía, no venía. (oral)"],
   ["Se me lo *dicevi*, ti *aiutavo*.", "Si me lo decías, te ayudaba. (oral)"],
   ["Se l'*avessi saputo*, non *sarei venuto*.", "Si lo hubiera sabido, no habría venido."]],
  "more": [("Son dos imperfetti de indicativo en lugar de trapassato + condizionale passato. En un "
    "examen o en un mail formal, siempre la versión completa.")]},
]},

34: {
"intro": ("«Que», «el que», «con la que», «cuyo», «lo que»: las palabras que cuelgan una frase de "
   "otra. Con *che* y *cui* ya resolvés la mayoría. Esta semana sumás las que faltan para "
   "escribir sin repetir."),
"parts": [
 {"h": "che, cui, il cui", "blocks": [0, 1, 2],
  "match": r"^(?!.*(\bquale\b|lo que|\bchi\b|quello che|il che|refrán|familia)).*\S"},
 {"h": "il quale, chi y «lo que»", "blocks": [3, 4, 5, 6, 7, 8],
  "match": r"quale|lo que|\bchi\b", "prefix": ["t4it27-34-r"]},
],
"blocks": [
 {"h": "Il libro che leggo: che",
  "q": [{"prompt": "Elegí la que va",
    "stem": "Il libro ___ ho letto è bellissimo.",
    "answer": "che",
    "options": ["che", "cui", "a che"],
    "why": "*Ho letto il libro*, sin preposición: entonces *che*. *Cui* necesita una preposición adelante."},
   {"prompt": "Elegí la que va",
    "stem": "La ragazza ___ parla è mia sorella.",
    "answer": "che",
    "options": ["che", "cui", "di che"],
    "why": "*La ragazza* es la que habla: *che*. *Cui* necesita una preposición adelante."}],
  "r": ("«Que» es *che*, para personas y para cosas: *la ragazza **che** parla*, *il libro "
   "**che** ho letto*. No cambia nunca."),
  "ex": [["Il libro *che* ho letto è bellissimo.", "El libro que leí es hermoso."],
   ["La ragazza *che* parla è mia sorella.", "La chica que habla es mi hermana."],
   ["Il treno *che* prendo parte alle otto.", "El tren que tomo sale a las ocho."]]},

 {"h": "La città in cui vivo: cui",
  "r": ("Detrás de *in*, *con*, *per*, *di*, *a* va *cui*: *la città **in cui** vivo*, *il motivo"
   " **per cui** sono venuto*. El artículo de «en **la** que» desaparece."),
  "table": {"head": ["Forma", "Significa", "Ejemplo"],
   "rows": [["a cui", "a quien, al que", "la persona *a cui* ho scritto"],
    ["di cui", "de quien, del que", "il libro *di cui* parlo"],
    ["da cui", "de donde, desde el que", "il paese *da cui* vengo"],
    ["in cui", "en el que, donde", "la città *in cui* vivo"],
    ["con cui", "con quien, con el que", "la ragazza *con cui* esco"],
    ["per cui", "por el que; por eso", "il motivo *per cui* parto"],
    ["su cui", "sobre el que", "la sedia *su cui* siedo"],
    ["dove", "donde (= in cui, para lugares)", "la città *dove* vivo"]]},
  "ex": [["La città *in cui* vivo.", "La ciudad en la que vivo."],
   ["Il motivo *per cui* sono venuto.", "El motivo por el que vine."],
   ["La persona *a cui* ho scritto.", "La persona a la que le escribí."],
   ["Il libro *di cui* ti parlavo.", "El libro del que te hablaba."],
   ["Il paese *da cui* viene.", "El pueblo del que viene."]]},

 {"h": "Lo scrittore il cui libro ho letto: cuyo",
  "r": ("«Cuyo» es *cui* con el artículo de la cosa: *lo scrittore **il cui** libro ho letto*, el"
   " escritor cuyo libro leí; *una città **le cui** strade sono strette*, una ciudad cuyas "
   "calles son angostas."),
  "p": ["*Cui* no cambia, cambia el artículo, y mira la cosa y no al dueño."],
  "ex": [["Lo scrittore *il cui* libro ho letto.", "El escritor cuyo libro leí."],
   ["Una città *le cui* strade sono strette.", "Una ciudad cuyas calles son angostas."],
   ["Il ragazzo *i cui* genitori abitano a Roma.", "El chico cuyos padres viven en Roma."]],
  "more": [("No necesita preposición, aunque puede llevarla según la función: *la casa nel cui "
    "giardino...* (la casa en cuyo jardín...).")]},

 {"h": "Il quale, la quale: más formal",
  "r": ("*Il quale* reemplaza a *cui* en un texto formal: *il progetto **al quale** lavoro*. Como"
   " cambia con el género, también sirve para aclarar de quién hablás: *la sorella di Marco,"
   " **la quale** è medico*."),
  "ex": [["Ho parlato con la sorella di Marco, *la quale* è medico.", "Hablé con la hermana de Marco, que es médica."],
   ["Il progetto *al quale* lavoro.", "El proyecto en el que trabajo."],
   ["Sono le ragioni *per le quali* ho rinunciato.", "Son las razones por las que renuncié."]],
  "warn": "No reemplaza cualquier *che*. *Il libro che ho letto* no se puede cambiar.",
  "more": [("Con preposición, el artículo se funde como siempre: *al quale*, *della quale*, *nei "
    "quali*, *sulle quali*. Y es la forma natural detrás de preposiciones largas: *senza la "
    "quale* (sin la cual), *secondo il quale* (según el cual).")]},

 {"h": "Chi cerca trova: el que",
  "q": [{"prompt": "Elegí la que va",
    "stem": "___ cerca trova.",
    "answer": "Chi",
    "options": ["Chi", "Che", "Cui"],
    "why": "Sin nadie nombrado antes, «el que» es *chi*. *Che* necesita a alguien nombrado adelante."},
   {"prompt": "Elegí el verbo",
    "stem": "Chi ___ finito può uscire.",
    "answer": "ha",
    "options": ["ha", "hanno", "hai"],
    "why": "*Chi* va siempre con singular, aunque hable de muchos: *ha finito*."}],
  "r": ("«El que», cuando no hablás de nadie en especial, es *chi*: ***chi** cerca trova*, el que"
   " busca encuentra; *aiuto **chi** ne ha bisogno*, ayudo a quien lo necesita."),
  "p": ["Va siempre en singular, aunque pienses en muchos."],
  "ex": [["*Chi* cerca trova.", "El que busca encuentra."],
   ["*Chi* ha finito può uscire.", "El que terminó puede salir."],
   ["*Chi* dorme non piglia pesci.", "Camarón que se duerme se lo lleva la corriente."]],
  "more": [("*chi* también es objeto, sin la «a» del castellano: *aiuto chi ne ha bisogno* (ayudo a "
    "los que lo necesitan), *ringrazio chi mi ha aiutato*.")]},

 {"h": "Quello che dici: lo que",
  "r": ("«Lo que» es *quello che* o *ciò che*: *non capisco **quello che** dici*. Cuando «lo que»"
   " es toda la frase anterior, va *il che*: *è arrivato tardi, **il che** mi ha "
   "infastidito*."),
  "table": {"head": ["Forma", "Significa", "Ejemplo"],
   "rows": [["quello che", "lo que; el que", "Non capisco quello che dici."],
    ["quella che", "la que", "Quella che studia medicina."],
    ["quelli che", "los que", "Prendi quelli che vuoi."],
    ["quelle che", "las que", "Compra quelle che vuoi."],
    ["tutto ciò che", "todo lo que", "Fai tutto ciò che vuoi."],
    ["il che", "lo que, lo cual (una frase entera)", "È tardi, il che mi preoccupa."]]},
  "ex": [["Non capisco *quello che* dici.", "No entiendo lo que decís."],
   ["Fai *tutto ciò che* vuoi.", "Hacé todo lo que quieras."],
   ["È arrivato tardi, *il che* mi ha infastidito.", "Llegó tarde, lo que me molestó."],
   ["Prendi *quelli che* vuoi.", "Llevate los que quieras."],
   ["Dimmi *chi* ha telefonato.", "Decime quién llamó."]],
  "more": [("*quanto* también es «todo lo que», más culto: *ti ho detto quanto so* (te dije todo lo "
    "que sé), *tutto quanto* (todo, absolutamente), *per quanto mi riguarda* (en lo que a mí "
    "respecta).")]},

 {"h": "Con comas o sin comas",
  "q": [{"prompt": "«Gli studenti, che hanno studiato, hanno passato l'esame.» ¿Qué dice?",
    "answer": "Todos estudiaron y todos aprobaron.",
    "options": ["Todos estudiaron y todos aprobaron.", "Aprobaron solo los que estudiaron.", "Nadie aprobó."],
    "why": "Las comas dicen que es un dato de todos. Sin comas serían solo los que estudiaron."},
   {"prompt": "¿Cuál está bien?",
    "answer": "La ragazza che parla è mia sorella.",
    "options": ["La ragazza che parla è mia sorella.", "La ragazza la quale parla è mia sorella.", "La ragazza cui parla è mia sorella."],
    "why": "Es ella la que habla: *che*. Sin preposición delante, *la quale* pide una coma, y *cui* va tras preposición."}],
  "r": ("Las comas cambian el sentido, igual que en castellano. *Gli studenti che hanno studiato*"
   " son solo los que estudiaron. *Gli studenti, che hanno studiato,* son todos, y además "
   "estudiaron."),
  "ex": [["Gli studenti *che hanno studiato* hanno passato l'esame.", "Los estudiantes que estudiaron aprobaron (solo esos)."],
   ["Gli studenti*, che hanno studiato,* hanno passato l'esame.", "Los estudiantes, que estudiaron, aprobaron (todos)."],
   ["Mia sorella*, la quale vive a Roma,* arriva domani.", "Mi hermana, que vive en Roma, llega mañana."]]},

 {"h": "Il primo ad arrivare",
  "q": [{"prompt": "Elegí la que va",
    "stem": "È stato il primo ___ arrivare.",
    "answer": "ad",
    "options": ["ad", "in", "di"],
    "why": "Tras *il primo* va *a* + infinitivo: *ad arrivare*, con *d* para no chocar dos *a*."},
   {"prompt": "¿Cuál está bien? «Es la única que lo sabe.»",
    "answer": "È l'unica a saperlo.",
    "options": ["È l'unica a saperlo.", "È l'unica in saperlo.", "È l'unica di saperlo."],
    "why": "Tras *l'unica* va *a* + infinitivo: *a saperlo*."}],
  "r": ("«El primero **en** llegar» es *il primo **ad** arrivare*. Lo mismo con el último y el "
   "único: *l'ultima **a** uscire*, *l'unico **a** sapere la verità*."),
  "ex": [["È stato *il primo ad arrivare*.", "Fue el primero en llegar."],
   ["Sono stata *l'ultima a uscire*.", "Fui la última en salir."],
   ["È *l'unico a sapere* la verità.", "Es el único que sabe la verdad."]]},

 {"h": "Una casa che abbia un balcone; niente da dire",
  "q": [{"prompt": "Elegí la que va por escrito (todavía la buscás).",
    "stem": "Cerco una casa che ___ un giardino.",
    "answer": "abbia",
    "options": ["abbia", "ha", "avrebbe"],
    "why": "Todavía no la encontraste, no sabés si existe: congiuntivo, *abbia*."},
   {"prompt": "Completá: «No tengo nada que hacer.»",
    "stem": "Non ho niente ___ fare.",
    "answer": "da",
    "options": ["da", "che", "di"],
    "why": ("«Nada **que** hacer» es *niente da fare*: *da* + infinitivo es lo que hay que hacer. "
     "Acá *che* no sirve.")}],
  "r": ("Si buscás algo que todavía no encontraste, congiuntivo: *cerco un appartamento che "
   "**abbia** un balcone*. Si ya existe, no: *ho trovato un appartamento che **ha** un "
   "balcone*."),
  "p": [("«Para» o «que» con un verbo sin cambiar es *da*: *una casa **da** affittare*, *niente "
    "**da** dire*, nada que decir.")],
  "ex": [["Cerco un appartamento che *abbia* un balcone.", "Busco un departamento que tenga balcón."],
   ["Non c'è nessuno che *sappia* rispondere.", "No hay nadie que sepa contestar."],
   ["È il film più bello che io *abbia* mai *visto*.", "Es la mejor película que vi en mi vida."],
   ["Ho una casa *da affittare*.", "Tengo una casa para alquilar."],
   ["Non ho niente *da dire*.", "No tengo nada que decir."]]},
]},

35: {
"intro": ("«El libro fue escrito», «la puerta se cierra a las ocho», «esto hay que hacerlo así»: el"
   " italiano tiene tres maneras de decirlo, con *essere*, con *venire* y con *andare*. Cada"
   " una dice algo distinto, y aparecen mucho en diarios, carteles y recetas."),
"blocks": [
 {"h": "Il libro è stato scritto da Calvino",
  "r": ("«Fue escrito por» es *è stato scritto da*: *il libro è stato scritto **da** Calvino*. El"
   " final sigue a la cosa: *la lettera è stat**a** scritt**a***."),
  "ex": [["Il libro *è stato scritto* da Calvino.", "El libro fue escrito por Calvino."],
   ["Le lettere *sono state spedite* ieri.", "Las cartas fueron enviadas ayer."],
   ["La casa *sarà venduta*.", "La casa va a ser vendida."]],
  "warn": "«Por» es *da*, no *per*.",
  "more": [("Con un modal, *essere* va en infinitivo: *la macchina deve essere riparata* (el auto "
    "tiene que ser arreglado), *ha voluto essere pagato subito* (quiso que le pagaran "
    "enseguida)."),
   ("En las pasivas de historia aparecen los siglos, que se nombran por los cientos: *la "
    "chiesa è stata costruita nel Settecento* (en los 1700, el siglo XVIII); *il Novecento* "
    "es el siglo XX.")]},

 {"h": "La porta viene chiusa alle otto",
  "r": ("Con *venire* contás algo que se hace: *la porta **viene chiusa** alle otto*, la puerta "
   "se cierra a las ocho. Con *essere* podría entenderse que ya está cerrada."),
  "p": [("Se usa mucho en noticias y reglamentos. Solo sirve con una pieza, *viene*, *veniva*, "
    "*verrà*: *è venuta chiusa* no existe.")],
  "ex": [["La porta *viene chiusa* alle otto.", "La puerta se cierra a las ocho."],
   ["I documenti *vengono controllati* ogni giorno.", "Los documentos se revisan todos los días."],
   ["Il pranzo *veniva servito* alle due.", "El almuerzo se servía a las dos."]],
  "more": [("Es típica de la prensa, los reglamentos y la administración: *le domande vengono "
    "esaminate entro trenta giorni* (las solicitudes se examinan dentro de los treinta días)."),
   ("*rimanere* + participio es la pasiva del **resultado**, de cómo quedó algo: *la città è "
    "rimasta distrutta* (la ciudad quedó destruida), *siamo rimasti stupiti* (nos quedamos "
    "asombrados). Esta sí va en tiempos compuestos.")]},

 {"h": "Va fatto così: hay que hacerlo",
  "r": ("Con *andare* decís que algo hay que hacerlo: *il modulo **va compilato***, el formulario"
   " hay que llenarlo; *la pasta **va scolata** al dente*. Lo vas a leer en recetas, "
   "carteles e instrucciones."),
  "p": ["Para decirlo más suave, *andrebbe*: *questi errori andrebbero corretti*, habría que corregirlos."],
  "ex": [["Il modulo *va compilato* in stampatello.", "El formulario tiene que llenarse en imprenta."],
   ["La pasta *va scolata* al dente.", "La pasta hay que colarla al dente."],
   ["Questi errori *andrebbero corretti*.", "Estos errores deberían corregirse."]]},

 {"h": "È andata persa: se perdió",
  "q": [{"prompt": "¿Qué quiere decir? «La lettera è andata persa.»",
    "answer": "La carta se perdió.",
    "options": ["La carta se perdió.", "Hay que perder la carta.", "La carta se fue."],
    "why": "*Andare* + *perso* es lo que pasó sin querer: se perdió. «Hay que» sería *va persa*, en presente."},
   {"prompt": "Elegí la que va: «Se extraviaron los documentos.»",
    "stem": "I documenti sono ___ smarriti.",
    "answer": "andati",
    "options": ["andati", "venuti", "andato"],
    "why": "Perderse sin querer es *andare smarrito*, y son varios: *sono andati*."}],
  "r": ("En pasado *andare* cambia de sentido. *La lettera **è andata persa*** es «la carta se "
   "perdió». Va con pocos verbos, los de perder y destruir."),
  "ex": [["La lettera *è andata persa*.", "La carta se perdió."],
   ["Il raccolto *è andato distrutto*.", "La cosecha quedó destruida."],
   ["I documenti *sono andati smarriti*.", "Los documentos se extraviaron."]]},

 {"h": "Mi hanno rubato la bici: más natural",
  "q": [{"prompt": "¿Cuál es lo más natural? «Dicen que va a llover.»",
    "answer": "Dicono che pioverà.",
    "options": ["Dicono che pioverà.", "È detto che pioverà.", "Viene detto che pioverà."],
    "why": "«Dicen» sin saber quién es *dicono*. *È detto che* no se usa en la charla."}],
  "r": ("Al hablar suena mejor el plural sin decir quién, como en castellano: *mi **hanno "
   "rubato** la bici*, me robaron la bici; ***dicono** che pioverà*, dicen que va a llover."),
  "ex": [["*Dicono che* pioverà.", "Dicen que va a llover."],
   ["Mi *hanno rubato* la bici.", "Me robaron la bici."],
   ["*Hanno chiuso* il bar sotto casa.", "Cerraron el bar de abajo de casa."]],
  "more": [("El italiano usa la pasiva menos que el inglés y más que el castellano hablado. En una "
    "charla, *mi hanno rubato la bici* suena mucho más natural que *la mia bici è stata "
    "rubata*.")]},

 {"h": "È rimasto ferito: quedó herido",
  "r": ("Para decir cómo quedó algo o alguien va *rimanere*: *è **rimasto** ferito*, quedó "
    "herido. Los dos finales copian a quien quedó así: *la città è rimast**a** "
    "distrutt**a***, la ciudad quedó destruida."),
  "p": ["*Restare* sirve para lo mismo: *il parco resta chiuso il lunedì*, el parque queda cerrado los lunes."],
  "ex": [["Tutti *sono rimasti sorpresi* dalle sue parole.", "Todos quedaron sorprendidos por sus palabras."],
   ["La città *è rimasta distrutta* dal terremoto.", "La ciudad quedó destruida por el terremoto."],
   ["Due persone *sono rimaste ferite* nell'incidente.", "Dos personas quedaron heridas en el accidente."],
   ["Il parco *resta chiuso* il lunedì.", "El parque queda cerrado los lunes."]],
  "tip": ("Elegí según lo que querés contar. *La stanza viene pulita* dice que alguien la limpia. "
    "*La stanza è rimasta pulita* dice cómo quedó.")},

 {"h": "Vengono raccolti, vanno ridotte: en las noticias",
  "r": ("En una misma noticia vas a encontrar las tres: lo que se hace, *i rifiuti **vengono "
   "raccolti***; lo que hay que hacer, *le emissioni **vanno ridotte***; lo que ya se "
   "decidió, *la legge **è stata approvata***."),
  "table": {"head": ["Activa", "Pasiva", "Matiz"],
   "rows": [["Il Comune raccoglie i rifiuti.", "I rifiuti vengono raccolti dal Comune.", "proceso habitual"],
    ["Bisogna ridurre le emissioni.", "Le emissioni vanno ridotte.", "obligación"],
    ["Il Parlamento ha approvato la legge.", "La legge è stata approvata dal Parlamento.", "hecho concluido"]]},
  "ex": [["I rifiuti *vengono raccolti* ogni martedì.", "Los residuos se recogen todos los martes."],
   ["Le emissioni *vanno ridotte* entro il 2030.", "Hay que reducir las emisiones para 2030, a más tardar."],
   ["La legge *è stata approvata* dal Parlamento.", "La ley fue aprobada por el Parlamento."],
   ["I fiumi *vanno protetti*.", "Los ríos deben ser protegidos."]]},
]},

36: {
"intro": ("Nuestro «se» de «se vende» y «se vive bien» es *si*, y funciona casi igual. Hay dos "
   "sorpresas: el adjetivo que lo acompaña va en plural, *si è stanchi*, y con los verbos "
   "que ya llevan *si* aparece *ci si*."),
"blocks": [
 {"h": "Si vendono libri: se venden",
  "r": ("El verbo acompaña a la cosa, igual que en «se venden libros»: *si vend**e** pane*, *si "
   "vend**ono** libri*."),
  "ex": [["Qui *si parla* italiano.", "Acá se habla italiano."],
   ["*Si vendono* libri usati.", "Se venden libros usados."],
   ["In questo ristorante *si mangiano* ottimi piatti.", "En este restaurante se comen platos excelentes."]],
  "warn": "En los carteles se lee *si vende libri*. Pasa también en castellano, y tampoco está bien.",
  "more": [("Con un modal, el que concuerda con el objeto es el modal: *si devono pulire le "
    "finestre*, pero sin objeto, *non si può fumare*."),
   ("En los tiempos compuestos va *essere*, y el participio también concuerda con el objeto: "
    "*si sono venduti molti libri* (se vendieron muchos libros), *si è bevuta troppa birra* "
    "(se tomó demasiada cerveza).")]},

 {"h": "Si mangia bene: se come bien",
  "r": ("Si no hay una cosa, el verbo queda en singular: *in Italia si mangia bene*, *non si può "
   "fumare*, *come si dice in italiano?* Es nuestro «se», sin cambios."),
  "ex": [["In Italia *si mangia* bene.", "En Italia se come bien."],
   ["Non *si può* fumare qui.", "No se puede fumar acá."],
   ["Come *si dice* in italiano?", "¿Cómo se dice en italiano?"],
   ["*Si dice* che sia partito.", "Dicen que se fue."]]},

 {"h": "Quando si è stanchi: uno está cansado",
  "r": ("Acá sí hay una diferencia. Nosotros decimos «cuando **uno está** cansado», y el "
   "italiano, *quando si è stanch**i***, con el verbo en singular y el adjetivo en plural."),
  "p": [("Pasa cada vez que con *si* viene *essere* y un adjetivo: *si è giovani una volta sola*, "
    "uno es joven una sola vez.")],
  "ex": [["Quando si è *stanchi*, si dorme male.", "Cuando uno está cansado, duerme mal."],
   ["Si è sempre *giovani* dentro.", "Uno siempre es joven por dentro."],
   ["Da *piccoli* si è più *felici*.", "De chico uno es más feliz."]],
  "more": [("En los tiempos compuestos el auxiliar es siempre *essere*: *si è mangiato bene*. Con "
    "verbos que ya van con *essere*, el participio también pasa a plural: *si è arrivati "
    "tardi*.")]},

 {"h": "Ci si diverte: con los verbos que llevan si",
  "r": ("*Divertirsi* ya tiene un *si*, y no se pueden poner dos juntos. El primero se vuelve "
   "*ci*: ***ci si** diverte*, uno se divierte; *d'estate **ci si** sveglia presto*."),
  "ex": [["D'estate *ci si sveglia* presto.", "En verano uno se despierta temprano."],
   ["Con lui non *ci si annoia* mai.", "Con él uno no se aburre nunca."],
   ["A tutto *ci si abitua*.", "Uno se acostumbra a todo."],
   ["Il caffè? *Lo si* beve al banco.", "¿El café? Se toma en la barra."],
   ["Di questo *se ne* parla ogni giorno.", "De esto se habla todos los días."]],
  "more": [("Con otros pronombres, el orden es fijo: *lo si*, *la si*, *li si* (el directo va antes: "
    "*lo si beve*), pero *si* + *ne* se vuelve *se ne*: *se ne parla*, nunca «si ne parla»."),
   ("El «se me, se le» castellano va al revés: el indirecto primero, *si* después. *Mi si è "
    "rotto il telefono* (se me rompió el teléfono), *gli si è staccato un bottone* (se le "
    "salió un botón), *ti si è bucata la calza*.")]},

 {"h": "Si è mangiato bene, si sono venduti molti libri",
  "r": ("En pasado va siempre *essere*: *si **è** mangiato bene*, se comió bien. Si hay una cosa,"
   " todo la acompaña: *si **sono** vendut**i** molti libri*, se vendieron muchos libros."),
  "table": {"head": ["Tipo", "Presente", "Compuesto"],
   "rows": [["passivante", "Si vendono molti libri", "Si sono venduti molti libri"],
    ["impersonale (avere)", "Si mangia bene", "Si è mangiato bene"],
    ["impersonale (essere)", "Si arriva tardi", "Si è arrivati tardi"],
    ["reflexivo", "Ci si diverte", "Ci si è divertiti"]]},
  "ex": [["Alla festa *si sono bevuti* troppi spritz.", "En la fiesta se tomaron demasiados spritz."],
   ["Quest'anno *si sono vendute* molte case.", "Este año se vendieron muchas casas."],
   ["Ieri sera *si è mangiato* benissimo.", "Anoche se comió muy bien."],
   ["Al carnevale *ci si è divertiti* molto.", "En el carnaval uno se divirtió mucho."]]},

 {"h": "Lo si beve, se ne parla",
  "r": ("*Lo* y *la* van delante de *si*, al revés que en castellano: *il caffè? **Lo si** beve "
   "al banco*, se lo toma en la barra. Con *ne*, *si* se vuelve *se*: ***se ne** parla "
   "molto*, se habla mucho de eso."),
  "table": {"head": ["Sin pronombre", "Con pronombre"],
   "rows": [["Si beve il caffè", "Lo si beve"],
    ["Si vede la cupola", "La si vede"],
    ["Si parla del clima", "Se ne parla"],
    ["Si dorme bene qui", "Ci si dorme bene"]]},
  "ex": [["Il caffè? *Lo si beve* al banco.", "¿El café? Se toma en la barra."],
   ["Del clima *se ne parla* ogni giorno.", "Del clima se habla todos los días."],
   ["Di questo film *se n'è parlato* molto.", "De esta película se habló mucho."],
   ["In questa casa *ci si sta* bene.", "En esta casa se está bien."]],
  "warn": "*Se lo beve* existe, pero quiere decir que alguien se lo toma él."},

 {"h": "Si va? ¿Vamos?",
  "q": [{"prompt": "En la charla, dicho con *si*, «andiamo al cinema» es…",
    "answer": "si va al cinema",
    "options": ["si va al cinema", "si andiamo al cinema", "si vanno al cinema"],
    "why": "*Si* + tercera singular vale por *noi*. El verbo no pasa a *andiamo* ni a *vanno*."},
   {"prompt": "«Allora, si mangia?» quiere decir…",
    "answer": "Bueno, ¿comemos?",
    "options": ["Bueno, ¿comemos?", "Bueno, ¿comés?", "Bueno, ¿come él?"],
    "why": "En la charla *si mangia* invita a todos: «comemos»."}],
  "r": ("Al hablar, sobre todo en Toscana, *si* reemplaza a «nosotros»: *stasera **si va** al "
   "cinema*, esta noche vamos al cine. Se parece a *a gente vai* del portugués."),
  "ex": [["Stasera *si va* al cinema.", "Esta noche vamos al cine."],
   ["Domani *si parte*.", "Mañana salimos."],
   ["Allora, *si mangia*?", "Bueno, ¿comemos?"]]},

 {"h": "Hai ragione, però… Discutir sin pelear",
  "r": ("Para no estar de acuerdo sin pelear, primero dale algo al otro y después poné tu "
    "«pero»: ***hai ragione, però** non si può fare tutto subito*, tenés razón, pero no se "
    "puede hacer todo ya."),
  "p": ["Para mostrar los dos lados sirve *da un lato… dall'altro*: por un lado… por el otro.",
    ("Para meterte en la charla, pedí permiso: *scusa se ti interrompo*, perdón que te "
     "interrumpa. Si te cortan a vos, decí *fammi finire*, dejame terminar.")],
  "ex": [["*Hai ragione, però* non si può fare tutto subito.", "Tenés razón, pero no se puede hacer todo ya."],
   ["*Da un lato* è comodo, *dall'altro* costa molto.", "Por un lado es cómodo, por el otro cuesta mucho."],
   ["*Scusa se ti interrompo*: posso dire una cosa?", "Perdón que te interrumpa: ¿puedo decir algo?"],
   ["*Fammi finire*, per favore.", "Dejame terminar, por favor."]],
  "more": [("Para volver al tema: *come dicevo* (como decía). Para cambiar de tema sin brusquedad: *a"
    " proposito* (a propósito), *cambiando discorso*.")]},
]},

37: {
"intro": ("Este es el pasado de los cuentos, las novelas y los libros de historia: *arrivò*, "
   "*disse*, *partirono*. Al hablar casi no lo vas a usar. Pero para leer hace falta "
   "reconocerlo, y se parece bastante a nuestro «llegó», «dijo», «partieron»."),
"blocks": [
 {"h": "Parlò, vendé, partirono",
  "r": ("Se parecen a las nuestras: *parlò* es «habló», *partì*, «partió», *parlarono*, "
   "«hablaron», *partirono*, «partieron». Las de «él» y «ellos» son las que más vas a leer."),
  "p": ["Muchos verbos en *-ere* tienen dos formas para lo mismo, y las dos valen: *vendé* o *vendette*, vendió."],
  "table": {"head": ["", "parlare", "vendere", "dormire"],
   "rows": [["io", "parlai", "vendei / vendetti", "dormii"],
    ["tu", "parlasti", "vendesti", "dormisti"],
    ["lui/lei", "parlò", "vendé / vendette", "dormì"],
    ["noi", "parlammo", "vendemmo", "dormimmo"],
    ["voi", "parlaste", "vendeste", "dormiste"],
    ["loro", "parlarono", "venderono / vendettero", "dormirono"]]},
  "ex": [["Mario *parlò* a lungo.", "Mario habló un buen rato."],
   ["Quella notte *dormii* poco.", "Esa noche dormí poco."],
   ["*Vendettero* la casa e *partirono*.", "Vendieron la casa y se fueron."]],
  "tip": "La tilde no es un detalle: *parlo* es «hablo» y *parlò*, «habló»."},

 {"h": "Prese, disse, scrisse: los irregulares",
  "r": ("«Tomó» es *prese*, y no se parece a *prendere*. A muchos verbos les pasa, pero solo en "
    "tres personas, *io*, *lui* y *loro*: *presi, prese, presero*. En las otras tres sigue "
    "el verbo de siempre: *prendesti, prendemmo, prendeste*."),
  "p": [("No hace falta memorizar la tabla. Para leer, alcanza con reconocer los de «él»: *disse* "
     "(dijo), *fece* (hizo), *vide* (vio), *venne* (vino), *scrisse* (escribió), *prese* "
     "(tomó)."),
    "De la forma de «él» salen las otras dos: *prese* da *presi* y *presero*, y *disse* da *dissi* y *dissero*."],
  "table": {"head": ["Verbo", "io", "tu", "lui", "noi", "voi", "loro"],
   "rows": [["prendere (tomar)", "presi", "prendesti", "prese", "prendemmo", "prendeste", "presero"],
    ["scrivere (escribir)", "scrissi", "scrivesti", "scrisse", "scrivemmo", "scriveste", "scrissero"],
    ["vedere (ver)", "vidi", "vedesti", "vide", "vedemmo", "vedeste", "videro"],
    ["dire (decir)", "dissi", "dicesti", "disse", "dicemmo", "diceste", "dissero"],
    ["fare (hacer)", "feci", "facesti", "fece", "facemmo", "faceste", "fecero"],
    ["venire (venir)", "venni", "venisti", "venne", "venimmo", "veniste", "vennero"],
    ["avere (tener, haber)", "ebbi", "avesti", "ebbe", "avemmo", "aveste", "ebbero"],
    ["sapere (saber)", "seppi", "sapesti", "seppe", "sapemmo", "sapeste", "seppero"],
    ["nascere (nacer)", "nacqui", "nascesti", "nacque", "nascemmo", "nasceste", "nacquero"]]},
  "ex": [["Lui *prese* il treno; noi *prendemmo* l'autobus.", "Él tomó el tren; nosotros, el colectivo."],
   ["Mi *scrissero* una lettera lunghissima.", "Me escribieron una carta larguísima."],
   ["Lo *vidi* e gli *dissi* tutto.", "Lo vi y le dije todo."],
   ["Che cosa *facesti* quel giorno?", "¿Qué hiciste ese día?"]],
  "tip": "*Essere* cambia entero: *fui, fosti, fu, fummo, foste, furono*.",
  "more": [("Con el mismo patrón: *mettere → misi*, *leggere → lessi*, *chiudere → chiusi*, "
    "*rispondere → risposi*, *piangere → piansi*, *dipingere → dipinsi*, *conoscere → "
    "conobbi*, *volere → volli*, *rimanere → rimasi*, *bere → bevvi*. *morire* es regular: "
    "*morì*.")]},

 {"h": "Dante nacque nel 1265: lejos de hoy",
  "r": ("Va para lo que quedó lejos y cerrado: la historia y los cuentos. *Dante **nacque** nel "
   "1265*. Lo que todavía te toca va con el pasado de siempre: *stamattina **ho preso** il "
   "treno*."),
  "p": [("Al hablar, en buena parte de Italia no se usa casi nunca. Vos podés contar todo con *ho*"
    " y *sono*.")],
  "ex": [["Dante *nacque* a Firenze nel 1265.", "Dante nació en Florencia en 1265."],
   ["La guerra *finì* nel 1945.", "La guerra terminó en 1945."],
   ["Un giorno *arrivò* uno straniero.", "Un día llegó un forastero."],
   ["Stamattina *ho preso* il treno.", "Esta mañana tomé el tren."]],
  "more": [("Al hablar, unas zonas de Italia usan este pasado y otras casi no, y las dos costumbres "
     "son correctas. En un texto escrito, un hecho histórico va en passato remoto y lo que "
     "todavía pesa en el presente, en passato prossimo. "),
    (" Los siglos se nombran por los cientos: *il Cinquecento* = los 1500, el siglo XVI; *il "
     "Settecento* = el XVIII; *il Novecento* = el XX. *Leonardo dipinse la Gioconda nel "
     "Cinquecento.*")]},

 {"h": "Appena ebbe finito: solo para leer",
  "r": ("En las novelas vas a encontrar *ebbe finito* o *fu partito* después de *appena* y "
   "*quando*: *appena **ebbe finito**, uscì*, apenas terminó, salió. Alcanza con entenderlo."),
  "ex": [["Appena *ebbe finito*, uscì.", "Apenas terminó, salió."],
   ["Quando *ebbero mangiato*, partirono.", "Cuando terminaron de comer, se fueron."],
   ["Dopo che *fu partito*, tutti tacquero.", "Después de que se fue, todos se callaron."]],
  "more": [("Es literario: en el habla y en la escritura de todos los días se reemplaza por el "
    "trapassato prossimo o por *dopo* + infinitivo compuesto (*dopo aver finito, uscì*).")]},

 {"h": "Era notte; qualcuno bussò",
  "r": ("Al contar un cuento elegís igual que en castellano entre «era» y «golpeó». Lo que pasa "
    "y hace avanzar la historia es *bussò*. Cómo estaba todo es *era*: ***era** una notte "
    "fredda; qualcuno **bussò** alla porta*."),
  "p": [("Hacete esta pregunta: «¿y qué pasó?». Si la frase la contesta, va *bussò*, *arrivò*, "
     "*volle*. Si pinta la escena o cuenta una costumbre, va *era*, *dormiva*, *andava*.")],
  "table": {"head": ["Pista", "Tiempo", "Ejemplo"],
   "rows": [["un giorno, all'improvviso, poi, alla fine", "remoto (la acción)", "Un giorno *arrivò* uno straniero."],
    ["ogni giorno, sempre, di solito", "imperfetto (la costumbre)", "Ogni giorno *andava* al porto."],
    ["mentre", "imperfetto (lo que estaba pasando)", "Mentre *dormiva*, suonò il telefono."],
    ["era, aveva, c'era", "imperfetto (la descripción)", "*C'era* una volta un re."]]},
  "ex": [["Cola *passava* le giornate in mare e *nuotava* come un pesce.",
    "Cola pasaba los días en el mar y nadaba como un pez."],
   ["Un giorno il re *volle* metterlo alla prova.", "Un día el rey quiso ponerlo a prueba."],
   ["Mentre Cola *nuotava*, il re *gettò* la coppa.", "Mientras Cola nadaba, el rey tiró la copa."],
   ["*Era* una notte fredda; all'improvviso qualcuno *bussò* alla porta.",
    "Era una noche fría; de repente alguien golpeó la puerta."]],
  "tip": ("Para pasar un relato a esta forma, cambiá solo lo que pasó: *ha comprato* se vuelve "
    "*comprò*. *Era* y *aveva* quedan como están.")},
]},

38: {
"intro": ("«Dijo que estaba cansado», «me preguntó si venía»: contar lo que dijo otro. Funciona "
   "como en castellano, con el verbo que se corre un paso hacia atrás. Ya tenés todas las "
   "formas; esta semana las juntás."),
"blocks": [
 {"h": "Disse che era stanco: el verbo se corre",
  "r": ("Al contar lo que dijo otro, si «dijo» está en pasado, lo demás da un paso atrás: "
   "*«**Sono** stanco»*, *disse che **era** stanco*; *«**Ho finito**»*, *disse che **aveva "
   "finito***."),
  "p": [("En castellano hacemos lo mismo, «estoy», «dijo que estaba». La única que cambia es el "
    "futuro: *«**Verrò**»*, *disse che **sarebbe venuto***."),
   "Las órdenes se cuentan con *di*: *«Vieni!»*, *mi disse **di venire***."],
  "table": {"head": ["Discurso directo", "Discurso indirecto", "Ejemplo"],
   "rows": [["presente", "imperfetto", "«Sono stanco» → disse che era stanco"],
    ["passato prossimo / remoto", "trapassato prossimo", "«Ho finito» → disse che aveva finito"],
    ["imperfetto", "imperfetto (no cambia)", "«Ero malato» → disse che era malato"],
    ["futuro", "condizionale passato", "«Verrò» → disse che sarebbe venuto"],
    ["condizionale presente", "condizionale passato", "«Verrei» → disse che sarebbe venuto"],
    ["imperativo", "di + infinito", "«Vieni!» → mi disse di venire"],
    ["congiuntivo presente", "congiuntivo imperfetto", "«Credo che sia vero» → disse che credeva che fosse vero"],
    ["futuro tras se / quando", "congiuntivo trapassato", "«Quando avrò finito...» → quando avesse finito"]]},
  "ex": [["«Sono stanco» → Disse che *era* stanco.", "Dijo que estaba cansado."],
   ["«Ho finito» → Disse che *aveva finito*.", "Dijo que había terminado."],
   ["«Verrò» → Disse che *sarebbe venuto*.", "Dijo que vendría."],
   ["«Vieni!» → Mi disse *di venire*.", "Me dijo que fuera."]],
  "more": [("El imperativo también puede pasar a *che* + congiuntivo imperfetto: *mi disse che "
    "venissi*. Es más formal que *di venire*. Los pronombres se pegan al infinitivo: "
    "«Aspettami!» → *mi disse di aspettarlo*."),
   ("Un futuro que dependía de *se*, *quando* o *chiunque* pasa a congiuntivo trapassato: «Se"
    " cambierai lavoro, non ti parlerò» → *disse che se avessi cambiato lavoro non mi avrebbe"
    " parlato*.")]},

 {"h": "Oggi, quel giorno; domani, il giorno dopo",
  "r": ("También se corren las palabras que dependían de quién hablaba y cuándo: «acá» pasa a ser"
   " «allá», «hoy», *quel giorno*, «mañana», *il giorno dopo*, «ayer», *il giorno prima*."),
  "p": [("No hace falta una lista. Pensá desde dónde lo contás vos: lo que para el otro era "
    "«mañana», para vos ya pasó.")],
  "table": {"head": ["Directo", "Indirecto", "Castellano"],
   "rows": [["io, tu", "lui, lei (según el caso)", "yo, vos → él, ella"],
    ["questo", "quello", "este → ese, aquel"],
    ["qui, qua", "lì, là", "acá → ahí, allá"],
    ["ora, adesso", "allora, in quel momento", "ahora → entonces, en ese momento"],
    ["oggi", "quel giorno", "hoy → ese día"],
    ["ieri", "il giorno prima", "ayer → el día anterior"],
    ["domani", "il giorno dopo", "mañana → al día siguiente"],
    ["fa (due giorni fa)", "prima (due giorni prima)", "hace dos días → dos días antes"],
    ["venire", "andare", "venir → ir"]]},
  "ex": [["«Vengo qui domani» → Disse che sarebbe andato *lì* *il giorno dopo*.",
    "Dijo que iría allá al día siguiente."],
   ["«Questo libro è mio» → Disse che *quel* libro era *suo*.", "Dijo que ese libro era suyo."],
   ["«Ieri ero malato» → Disse che *il giorno prima* era malato.", "Dijo que el día anterior estaba enfermo."]]},

 {"h": "Mi chiese se venivo: contar una pregunta",
  "q": [{"prompt": "¿Cuál está bien? «Me preguntó si iba.»",
    "answer": "Mi chiese se venissi.",
    "options": ["Mi chiese se venissi.", "Mi chiese se vengo.", "Mi chiese che venissi."],
    "why": "Una pregunta de sí o no se cuenta con *se*, y *vieni* pasa a *venissi* tras *chiese*."},
   {"prompt": "Completá: «No sé si es cierto.»",
    "stem": "Non so ___ sia vero.",
    "answer": "se",
    "options": ["se", "si", "che"],
    "why": "«Si» de duda es *se*, sin tilde ni *i*. *Si* es el pronombre: *si lava*."}],
  "r": ("Si la pregunta era de sí o no, va *se*, nuestro «si»: *mi chiese **se** venivo*. Si "
   "tenía una palabra como *dove*, queda: *mi chiese **dove** abitavo*."),
  "p": ["Al escribir se prefiere el congiuntivo, *mi chiese dove **abitassi***. Al hablar, no hace falta."],
  "ex": [["«Dove abiti?» → Mi chiese dove *abitassi*.", "Me preguntó dónde vivía."],
   ["«Vieni?» → Mi chiese *se venissi*.", "Me preguntó si iba."],
   ["Non so *se sia* vero.", "No sé si es cierto."],
   ["*Chissà* se domani piove.", "Quién sabe si mañana llueve."]],
  "more": [("Al hablar, la pregunta indirecta más común empieza con *chissà* («quién sabe», «me "
    "pregunto»), sin otro verbo antes: *chissà se domani piove*, *chissà dove l'avrà messo* "
    "(¿dónde lo habrá puesto?), *chissà chi era*. Va con indicativo o futuro.")]},

 {"h": "Ha ammesso, ha promesso, ha ribadito: no solo dire",
  "r": ("Para no repetir «dijo», usá un verbo que cuente qué hizo la persona al decirlo. *Ha "
    "ammesso* es «admitió», *ha promesso* es «prometió» y *ha suggerito*, «sugirió». *Ha "
    "ribadito* es «reiteró», o sea, lo dijo otra vez y con firmeza."),
  "p": [("Detrás puede ir *che* y la frase entera: *ha ribadito che non era d'accordo*, reiteró "
     "que no estaba de acuerdo. Si habla de sí misma, también puede ir *di* y el verbo: *ha "
     "ammesso **di** aver sbagliato*, admitió que se había equivocado.")],
  "table": {"head": ["Para", "Verbos", "Ejemplo"],
   "rows": [["afirmar",
     "affermare (afirmar), sostenere (sostener), dichiarare (declarar)",
     "Ha dichiarato che è innocente."],
    ["agregar o insistir",
     "aggiungere (agregar), precisare (aclarar), ribadire (reiterar)",
     "Ha aggiunto che era tardi."],
    ["reconocer o negar", "ammettere (admitir), negare (negar)", "Ha negato di averlo visto."],
    ["proponer", "suggerire (sugerir), proporre (proponer)", "Ha proposto di partire."],
    ["comprometer o amenazar", "promettere (prometer), minacciare (amenazar)", "Ha minacciato di andarsene."],
    ["quejarse o señalar", "lamentarsi (quejarse), far notare (hacer notar)", "Si è lamentato del rumore."]]},
  "ex": [["Ha *ammesso* di aver sbagliato.", "Admitió que se había equivocado."],
   ["Mi *ha suggerito* di riposare.", "Me sugirió que descansara."],
   ["Ha *promesso* che sarebbe tornato presto.", "Prometió que volvería pronto."],
   ["*Ha ribadito* che non era d'accordo.", "Reiteró que no estaba de acuerdo."]],
  "warn": ("«Niega que **sea** cierto» y «propone que **salgamos** ya» cambian el verbo. En "
    "italiano pasa lo mismo, va congiuntivo: *nega che **sia** vero*, *propone che si "
    "**parta** subito*.")},

 {"h": "Tornando a casa: al leer",
  "q": [{"prompt": "¿Qué relación marca el gerundio? «Pur essendo stanca, è uscita.»",
    "answer": "a pesar de estar cansada",
    "options": ["a pesar de estar cansada", "por estar cansada", "cuando estaba cansada"],
    "why": "*Pur* + gerundio es «aunque». Sin *pur* sería la causa: por estar cansada."},
   {"prompt": "«Essendo tardi, siamo andati via.» ¿Por qué se fueron?",
    "answer": "porque era tarde",
    "options": ["porque era tarde", "aunque era tarde", "hasta que fue tarde"],
    "why": "El gerundio solo da la causa: como era tarde. «Aunque» necesita *pur*."},
   {"prompt": "«Aunque es rico, vive en una casa chica.»",
    "stem": "___ ricco, vive in una casa piccola.",
    "answer": "Pur essendo",
    "options": ["Pur essendo", "Essendo", "Stando"],
    "why": "«Aunque» es *pur* + gerundio. *Essendo* solo diría «como es rico»."}],
  "r": ("En los relatos vas a encontrar *tornando*, *essendo*, *guardando* sueltos. Preguntate "
   "qué está diciendo: cuándo, *tornando a casa*; por qué, *essendo tardi*, como era tarde; "
   "o cómo, *guardando film*."),
  "p": [("Con *pur* adelante es «aunque»: *pur essendo stanca*, aunque estaba cansada. A "
    "escribirlo aprendés en la semana 44.")],
  "table": {"head": ["Relación", "Pista", "Equivale a"],
   "rows": [["tiempo", "una acción que acompaña: tornando, uscendo", "quando / mentre + verbo"],
    ["causa", "suele ir al principio: essendo, avendo perso", "siccome / dato che + verbo"],
    ["concesión", "con *pur* delante", "anche se / benché + verbo"],
    ["modo", "después del verbo: guardando, studiando", "«cómo»"]]},
  "ex": [["*Tornando* a casa, ho visto Marco.", "Volviendo a casa (cuando volvía), vi a Marco."],
   ["*Essendo* tardi, siamo andati via.", "Como era tarde, nos fuimos."],
   ["*Pur essendo* stanca, è uscita.", "Aunque estaba cansada, salió."],
   ["Ha imparato l'italiano *guardando* film.", "Aprendió italiano mirando películas."]]},
]},

39: {
"intro": ("Cierre de la tercera estación, sin teoría nueva. Acá tenés, en pocas pantallas, lo que "
   "más conviene repasar antes del examen: congiuntivo, «si», las formas con *si* y cómo "
   "contar lo que dijo otro."),
"parts": [
 {"h": "Repaso: congiuntivo e hipotético", "blocks": [0, 1],
  "match": r"congiuntivo|subjuntivo|«se»|condicional compuesto|condizionale passato|hipot"},
 {"h": "Repaso: pasiva, si, remoto, discurso indirecto", "blocks": [2, 3, 4],
  "match": r"\S"},
],
"blocks": [
 {"h": "Abbia, sia uscito, fosse, fosse uscito",
  "q": [{"prompt": "Principal en presente, acción anterior.",
    "stem": "Penso che Anna ___ ieri.",
    "answer": "sia partita",
    "options": ["sia partita", "partisse", "fosse partita"],
    "why": "*Penso* es presente y ella se fue ayer: congiuntivo passato, *sia partita*."},
   {"prompt": "Principal en pasado, acción simultánea.",
    "stem": "Pensavo che Anna ___ a casa.",
    "answer": "fosse",
    "options": ["fosse", "sia", "sarà"],
    "why": "*Pensavo* es pasado y pasa a la vez: congiuntivo imperfetto, *fosse*."}],
  "r": ("Dos preguntas alcanzan. ¿El primer verbo está en presente o en pasado? ¿Lo otro pasa a "
   "la vez o ya había pasado? *Credo che **abbia** ragione*; *credevo che **fosse** già "
   "**uscito***."),
  "table": {"head": ["Tiempo", "Forma", "Cuándo"],
   "rows": [["presente", "che io parli / prenda", "principal presente; a la vez o después"],
    ["passato", "che io abbia parlato / sia andato", "principal presente; antes"],
    ["imperfetto", "che io parlassi / prendessi", "principal pasado o condizionale; a la vez"],
    ["trapassato", "che io avessi parlato / fossi andato", "principal pasado; antes"]]},
  "ex": [["Credo che Luca *abbia* ragione.", "Creo que Luca tiene razón."],
   ["Credo che *sia* già *uscito*.", "Creo que ya salió."],
   ["Credevo che *fosse* a casa.", "Creía que estaba en casa."],
   ["Credevo che *fosse* già *uscito*.", "Creía que ya había salido."]]},

 {"h": "Se ho, se avessi, se avessi avuto",
  "r": ("Puede pasar, *se **ho** tempo, ti chiamo*. Lo imaginás, *se **avessi** tempo, ti "
   "chiamerei*. Ya no puede ser, *se **avessi avuto** tempo, ti avrei chiamato*. Detrás de "
   "*se*, nunca una forma en *-rei*."),
  "ex": [["Se *ho* tempo, ti *chiamo*.", "Si tengo tiempo, te llamo."],
   ["Se *avessi* tempo, ti *chiamerei*.", "Si tuviera tiempo, te llamaría."],
   ["Se *avessi avuto* tempo, ti *avrei chiamato*.", "Si hubiera tenido tiempo, te habría llamado."]]},

 {"h": "Pasiva y si",
  "r": ("Lo que se hace, *viene chiusa*. Lo que hay que hacer, *va compilato*. Lo que se hace en "
   "general, *si vendono libri*. Y con *si* y un adjetivo, plural: *si è stanchi*."),
  "table": {"head": ["Construcción", "Ejemplo", "Ojo"],
   "rows": [["essere + participio", "Il libro è stato scritto da Calvino.", "cualquier tiempo"],
    ["venire + participio", "La porta viene chiusa alle otto.", "acción; solo tiempos simples"],
    ["andare + participio", "Il modulo va compilato.", "= debe ser"],
    ["si passivante", "Si vendono libri.", "concuerda con el objeto"],
    ["si impersonale", "Quando si è stanchi...", "verbo singular, adjetivo masc. plural"]]},
  "ex": [["La porta *viene chiusa* alle otto.", "La puerta se cierra a las ocho."],
   ["Il modulo *va compilato*.", "El formulario tiene que llenarse."],
   ["*Si vendono* libri usati.", "Se venden libros usados."],
   ["Quando si è *stanchi*, si dorme male.", "Cuando uno está cansado, duerme mal."]]},

 {"h": "Partì nel 1860; disse che sarebbe venuto",
  "r": ("Para la historia y los cuentos, *partì*, *disse*, *fece*. Para contar lo que dijo otro, "
   "el verbo da un paso atrás: *«Verrò»*, *disse che **sarebbe venuto***."),
  "table": {"head": ["Dijo", "Se reporta"],
   "rows": [["«Vengo»", "disse che veniva"],
    ["«Sono venuto»", "disse che era venuto"],
    ["«Verrò»", "disse che sarebbe venuto"],
    ["«Vieni!»", "gli disse di venire"]]},
  "ex": [["Garibaldi *partì* da Quarto nel 1860.", "Garibaldi partió de Quarto en 1860."],
   ["«Vengo» → Disse che *veniva*.", "Dijo que venía."],
   ["«Verrò» → Disse che *sarebbe venuto*.", "Dijo que vendría."]]},

 {"h": "Los errores que más nos salen",
  "r": "Frases que el castellano nos hace decir mal. Tapá la columna de la derecha, corregilas vos y después mirá.",
  "table": {"head": ["No", "Sí"],
   "rows": [["credo che è tardi", "credo che sia tardi"],
    ["che lui parla (-are)", "che lui parli"],
    ["ha detto che verrebbe", "ha detto che sarebbe venuto"],
    ["se avrei tempo", "se avessi tempo"],
    ["come se è", "come se fosse"],
    ["si vende libri", "si vendono libri"],
    ["quando si è stanco", "quando si è stanchi"],
    ["mi lo dai?", "me lo dai?"],
    ["ho tre", "ne ho tre"],
    ["la città che vivo", "la città in cui vivo"]]},
  "ex": [["Credo che *sia* tardi.", "Creo que es tarde."],
   ["Se *avessi* tempo, verrei.", "Si tuviera tiempo, vendría."],
   ["Ha detto che *sarebbe venuto*.", "Dijo que vendría."],
   ["La città *in cui* vivo.", "La ciudad en la que vivo."]]},
]},

}
