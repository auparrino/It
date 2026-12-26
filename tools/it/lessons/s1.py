# -*- coding: utf-8 -*-
"""Stagione 1 — Le Fondamenta (settimane 1-13, A1 → A2)."""

LESSONS = {

1: {
"intro": ("Leído en voz alta, el italiano se parece mucho a lo que ya hablás. Solo unas pocas "
   "letras suenan distinto. Las aprendés esta semana, y con eso ya podés leer cualquier "
   "palabra, aunque no sepas qué quiere decir."),
"parts": [
 {"h": "Alfabeto, c/g y dobles", "blocks": [0, 1, 2],
  "match": r"Escuchá|sonido duro|sonido suave|doble"},
 {"h": "Acento, detalles y vocales", "blocks": [3, 4, 5],
  "match": r"Cómo se escribe|«è»|«o»|tilde|acento|vocal"},
 {"h": "Saludar y tus dos primeros verbos: essere y avere", "blocks": [6, 7],
  "match": r"essere|avere"},
],
"blocks": [
 {"h": "Un alfabeto de 21 letras",
  "q": [{"prompt": "¿Cómo se escribe en italiano el sonido «ñ» de «señor»?",
    "answer": "gn",
    "options": ["gn", "nn", "gl"],
    "why": ("El sonido «ñ» se escribe *gn*: *signore*, *lasagna*. *Gli* es la «ll» de antes y *nn*, "
     "una *n* larga.")},
   {"prompt": "¿Qué letra no suena nunca en italiano?",
    "answer": "h",
    "options": ["h", "g", "s"],
    "why": "*Ho*, *hai*, *ha*: la *h* se escribe y no suena. En *g* y *s* siempre hay sonido."}],
  "r": ("El italiano usa casi las mismas letras que nosotros, y las cinco vocales suenan igual "
   "que las nuestras. Le faltan la *ñ*, la *j*, la *k*, la *w*, la *x* y la *y*."),
  "p": [("El sonido de la «ñ» existe, pero se escribe *gn*: *signore* se lee «siñore», señor. La "
    "*j*, la *k* y la *w* aparecen solo en palabras traídas de otros idiomas, como *jazz* o "
    "*weekend*."),
   "La *h* no suena nunca, igual que en castellano: *hotel* se lee «otel»."],
  "ex": [["il *j*azz, il *w*eekend", "préstamos: se escriben como en el original"],
   ["*h*o / o", "tengo / o: la h no suena"],
   ["*h*otel", "se lee «otel»"],
   ["si*gn*ore", "señor: la ñ se escribe gn"]]},

 {"h": "c y g cambian según la vocal",
  "r": ("La *c* y la *g* cambian de sonido según la vocal que las sigue. Delante de *e* o *i*, la"
   " *c* suena como nuestra «ch» y la *g*, como la «y» de «yes» en inglés: *cena* se lee "
   "«chena» y *gelato*, «dyelato»."),
  "p": [("Con *a, o, u* suenan como en castellano: *casa*, *gatto*. Si hace falta ese sonido "
    "delante de *e* o *i*, el italiano mete una *h*: *che* se lee «ke» y *spaghetti*, "
    "«espaguetti». Es lo mismo que hacemos con «que» y «gue»."),
   ("Y al revés: para que *c* y *g* suenen suaves delante de *a, o, u*, mete una *i* que no "
    "se pronuncia. *Ciao* se lee «chao», no «chiao».")],
  "table": {"head": ["Se escribe", "Suena", "Ejemplo"],
   "rows": [["ca, co, cu", "ka, ko, ku", "casa, cosa (cosa), cubo"],
    ["ce, ci", "ch de «chico»", "cena, cinema (cine)"],
    ["che, chi", "k de queso (ke, ki)", "perché (porque), chiave (llave)"],
    ["cia, cio, ciu", "cha, cho, chu", "ciao (chau), cioccolata"],
    ["ga, go, gu", "ga, go, gu", "gatto (gato), gonna (pollera)"],
    ["ge, gi", "dy, como la j de «jeans»", "gelato (helado), giro (vuelta)"],
    ["ghe, ghi", "gue, gui", "spaghetti, ghiaccio (hielo)"],
    ["gn", "ñ", "signore (señor), bagno (baño)"],
    ["gli",
     "la «ll» tradicional (no la porteña): lengua en el paladar, no «li»",
     "figlio (hijo), aglio (ajo)"],
    ["sce, sci", "nuestra «ll» porteña, «sh»", "pesce (pescado), sciare (esquiar)"],
    ["z", "ts o dz", "grazie (gracias), zero (cero)"]]},
  "ex": [["*ce*na / *che*", "cena / que: «chena», «ke»"],
   ["*ge*lato / spa*ghe*tti", "helado / spaghetti: «dyelato», «spaguetti»"],
   ["*cia*o, *gio*rno", "chau, día: la i no suena"],
   ["pe*sce*", "pescado: «peshe»"]],
  "warn": ("*Che* y *chi* son la trampa más común, porque en castellano se leen al revés. *Perché* "
   "no es «perche» con ch: es «perké».")},

 {"h": "Las dobles consonantes",
  "r": ("Cuando una consonante está escrita dos veces, se pronuncia más larga, y eso cambia la "
   "palabra: *nono* es «noveno» y *nonno*, «abuelo»."),
  "p": [("Para decirla, quedate un instante parado en la consonante antes de seguir: *non…no*. No "
    "son dos golpes, es uno solo más largo."),
   ("En castellano esto no existe, y por eso al principio las dos palabras suenan iguales. Se"
    " aprende escuchando los pares de abajo varias veces seguidas.")],
  "ex": [["nono / no*nn*o", "noveno / abuelo"],
   ["casa / ca*ss*a", "casa / caja"],
   ["pena / pe*nn*a", "pena / lapicera"],
   ["sete / se*tt*e", "sed / siete"]],
  "warn": ("También hay que escribirlas. Es la falta más común de los que hablamos castellano: "
   "*bello*, *sorella* (hermana), *mamma* y *appartamento* llevan doble.")},

 {"h": "El acento: dónde cae y cuándo se escribe",
  "r": ("La tilde se escribe solo si la fuerza cae en la última sílaba: *città* (ciudad), "
   "*caffè*, *perché*. En todos los demás casos no se escribe nada."),
  "p": [("Si una palabra no lleva tilde, casi siempre la fuerza cae en la anteúltima, como en "
    "«casa»: *CA-sa*, *a-MI-co*. Nunca en la última: *parlo* (hablo) se dice *PAR-lo*."),
   ("Algunas tienen la fuerza más atrás y nada te lo avisa: *CA-me-ra*, *te-LE-fo-no*, *A-bi-"
    "ta-no*. Esas se aprenden de oído.")],
  "ex": [["citt*à*, caff*è*, per*ò*", "tilde: acento al final"],
   ["*a*bitano, te*le*fono", "viven, teléfono: la fuerza va atrás y no se escribe"],
   ["*ca*mera", "habitación: CÁ-mera, sin tilde"],
   ["*è* / e", "es / y"]],
  "more": [("La tilde también separa palabras cortas que se escribirían igual: *è* es «es» y *e* es "
    "«y»; *sì* es «sí» y *si* es «se»; *dà* es «da», de dar, y *da* es «desde».")]},

 {"h": "qu, la s y la r",
  "q": [{"prompt": "¿Cómo suena «questo»?",
    "answer": "«cuésto»",
    "options": ["«cuésto»", "«késto»", "«güésto»"],
    "why": "En *qu* la *u* siempre suena: *questo* es «cuésto». El sonido «ke» se escribe *che*."},
   {"prompt": "¿Cuál se pronuncia con r vibrante, como «perro»?",
    "answer": "carro",
    "options": ["carro", "caro", "cara"],
    "why": "La *rr* vibra como en «perro». *Caro* y *cara* llevan una *r* de un solo golpe."}],
  "r": ("En *qu* la *u* siempre suena: *questo* se lee «cuésto», no «késto». Es la diferencia más"
   " importante de estas tres."),
  "p": [("La *s* entre dos vocales muchas veces zumba, como el ruido de una abeja o la «z» del "
     "inglés *zero*: *rosa*, *musica*. En otras, como *casa*, cambia según la región: en unas "
     "zumba y en otras no. Si la decís como en castellano te entienden igual. "),
    " La *r* es como la nuestra. Una sola es un golpe, como en «caro»; dos, *rr*, vibran como en «carro»."],
  "ex": [["*qu*esto", "«cuésto», nunca «késto»"],
   ["ro*s*a", "rosa: s sonora, como una z inglesa"],
   ["ca*r*o / ca*rr*o", "querido (r simple) / carro (rr vibrante)"]]},

 {"h": "Dos maneras de decir la e y la o",
  "q": [{"prompt": "«Me gusta el durazno.» *Mi piace la ___.* ¿Cómo suena esa *e*?",
    "answer": "abierta: pèsca",
    "options": ["abierta: pèsca", "cerrada: pésca", "da lo mismo: suenan igual"],
    "why": ("*Pèsca*, abierta, es el durazno; *pésca*, cerrada, la pesca. Escritas son iguales, sin "
     "tilde: *pesca*.")},
   {"prompt": "¿Cómo se dice *studente*?",
    "answer": "«studente», sin e adelante",
    "options": ["«studente», sin e adelante", "«estudente»", "«shtudente»"],
    "why": "Arranca en la *s*: *studente, scuola*. La «e» la ponemos nosotros."}],
  "r": ("La *e* y la *o* con fuerza se pueden decir de dos maneras: con la boca más abierta o más"
   " cerrada. A veces eso separa dos palabras: *pesca* con *e* abierta es «durazno», y con "
   "*e* cerrada, «pesca»."),
  "p": [("No te preocupes por hacerlo bien ahora. Dentro de Italia cambia de una ciudad a otra, y "
    "por la frase siempre se entiende. Alcanza con escuchar los ejemplos y saber que la "
    "diferencia existe."),
   ("En estas pantallas la marcamos con una tilde para que la veas, *pèsca* y *pésca*, pero "
    "en italiano se escribe *pesca* para las dos.")],
  "ex": [["p*è*sca / p*é*sca", "durazno / pesca (de pescar)"],
   ["*è* / *e*", "es (abierta) / y (cerrada)"],
   ["p*ò*rta / s*ó*le", "puerta (o abierta) / sol (o cerrada)"]],
  "warn": ("Dos cosas sí se notan mucho. La *v* se dice con los dientes de arriba sobre el labio, no"
   " como una *b*. Y las palabras que empiezan con *s* no llevan una «e» adelante: "
   "*studente*, no «estudente».")},

 {"h": "Tus dos primeros verbos: essere y avere",
  "r": ("«Soy» se dice *sono*, y casi siempre «estoy» también: *sono argentino*, soy argentino; "
    "*sono stanco*, estoy cansado. Ese verbo es *essere*. «Tengo» se dice *ho*: *ho un "
    "cane*, tengo un perro. Ese verbo es *avere*."),
  "p": [("Cambian mucho de una persona a otra, así que se aprenden de memoria. Son los dos que más"
    " vas a usar."),
   ("No hace falta decir *io* o *tu*, igual que en castellano: *sono di Rosario*, soy de "
    "Rosario. Para negar, poné *non* delante: *non sono stanco*.")],
  "table": {"head": ["", "essere", "avere"],
   "rows": [["io (yo)", "sono", "ho"],
    ["tu (vos)", "sei", "hai"],
    ["lui / lei (él / ella)", "è", "ha"],
    ["noi (nosotros)", "siamo", "abbiamo"],
    ["voi (ustedes)", "siete", "avete"],
    ["loro (ellos / ellas)", "sono", "hanno"]]},
  "ex": [["*Sono* di Buenos Aires.", "Soy de Buenos Aires."],
   ["Il caffè *è* caldo.", "El café está caliente."],
   ["*Ho* vent'anni.", "Tengo veinte años."],
   ["*Non ho* fame.", "No tengo hambre."],
   ["*C'è* un bar qui vicino? *Ci sono* bar qui vicino?", "¿Hay un bar cerca? ¿Hay bares cerca?"]],
  "warn": ("*È* con tilde es «es»; *e* sin tilde es «y». Y la *h* de *ho, hai, ha, hanno* no suena: "
   "*ho* se lee «o»."),
  "tip": ("Lo que en castellano «tenés», en italiano también: *ho fame* es «tengo hambre» y *ho "
    "sete*, «tengo sed». Igual con *freddo* (frío), *sonno* (sueño), *paura* (miedo) y "
    "*ragione* (razón). Una se agrega: «estoy apurado» es *ho fretta*, como decir «tengo "
    "apuro»."),
  "more": [("*Sono* sirve para «yo soy» y para «ellos son». Por el resto de la frase se sabe cuál es:"
    " *sono Marco*, *sono i miei amici* (son mis amigos)."),
   "Si hay dos personas, sumalas: *tu e Paola* es *voi*, ustedes, y *io e Marco* es *noi*, nosotros."]},

 {"h": "Saludar: ciao o buongiorno",
  "q": [{"prompt": "Te despedís de la señora de la farmacia.",
    "stem": "Tu: – Grazie, signora. ___",
    "answer": "Arrivederci!",
    "options": ["Arrivederci!", "Ciao!", "Piacere!"],
    "why": "*Ciao* es para amigos. Con quien tratás de *Lei*, *arrivederci*."},
   {"prompt": "Le preguntás el nombre a un señor mayor.",
    "stem": "Tu: – Buongiorno, signore. ___",
    "answer": "Come si chiama?",
    "options": ["Come si chiama?", "Come ti chiami?", "Come si scrive?"],
    "why": "De usted, *Lei*: *Come **si** chiama?* Con un amigo, *Come **ti** chiami?*"}],
  "r": ("*Ciao* es para amigos y familia, y sirve para «hola» y para «chau». Con alguien que no "
   "conocés, en un negocio o con una persona mayor, saludás con *buongiorno* y te despedís "
   "con *arrivederci*."),
  "p": [("Con esa persona también cambia el verbo, como cuando pasás de «vos» a «usted». A un "
    "amigo le preguntás *Come ti chiami?*, ¿cómo te llamás? A un desconocido, *Come si "
    "chiama?*, ¿cómo se llama? Ese «usted» es *Lei*."),
   "Para decir tu nombre alcanza con *mi chiamo Ana* o *sono Ana*."],
  "table": {"head": ["Situación", "Informal (tu)", "Formal (Lei)"],
   "rows": [["Saludar", "ciao", "buongiorno / buonasera"],
    ["Despedirte", "ciao / a presto", "arrivederci"],
    ["Preguntar el nombre", "Come ti chiami?", "Come si chiama?"],
    ["Presentarte", "Mi chiamo Ana.", "Mi chiamo Ana."]]},
  "ex": [["*Ciao*, mi chiamo Marco.", "Hola, me llamo Marco."],
   ["*Buongiorno*, come sta?", "Buen día, ¿cómo está usted?"],
   ["*Arrivederci*, signora!", "¡Hasta luego, señora!"],
   ["Come si scrive? *A - B - C*", "¿Cómo se escribe? A - B - C"]],
  "tip": "Si no entendés un nombre, pedí que lo deletreen: *Come si scrive?*, ¿cómo se escribe?",
  "more": [("Los nombres de las letras: *a, bi, ci, di, e, effe, gi, acca, i, elle, emme, enne, o, "
    "pi, cu, erre, esse, ti, u, vu, zeta*. Los que más confunden son *ci* (la c), *gi* (la g)"
    " y *acca* (la h).")]},
]},

2: {
"intro": ("En italiano el plural no se hace con *-s*. Cambia la última vocal: *libro*, *libri*. "
   "Esta semana aprendés a armarlo, y también qué palabras tienen otro género que en "
   "castellano, como *il latte*, la leche."),
"parts": [
 {"h": "Género: el esquema, las sorpresas y «hay»", "blocks": [0, 4, 5, 6, 7],
  "prefix": ["t4it1-2-n"],
  "match": r"masculino o femenino|género|c'è|ci sono"},
 {"h": "Plural: regulares, con h, invariables e irregulares", "blocks": [1, 2, 3],
  "match": r"plural"},
],
"blocks": [
 {"h": "El plural: cambia la última vocal",
  "q": [{"prompt": "Plural de «la chiave» (la llave)",
    "answer": "le chiavi",
    "options": ["le chiavi", "le chiave", "le chiaves"],
    "why": ("Termina en *-e*, así que pasa a *-i*, aunque sea femenina. *Le chiave* mezcla el "
     "artículo del plural con la palabra en singular.")},
   {"prompt": "Plural de «la casa»",
    "answer": "le case",
    "options": ["le case", "le casi", "le casas"],
    "why": "Es femenina en *-a*: pasa a *-e*. *Casi* sería el plural de una palabra en *-o* o en *-e*."}],
  "r": ("El plural se hace cambiando la última vocal, sin *-s*. Las palabras en *-o* pasan a "
   "*-i*: *libro*, *libri*. Las femeninas en *-a* pasan a *-e*: *casa*, *case*."),
  "p": [("Las que terminan en *-e* pasan a *-i*, sean masculinas o femeninas: *il fiore*, *i "
    "fiori* (la flor); *la chiave*, *le chiavi* (la llave)."),
   ("En esas, la *-e* no te dice si la palabra es masculina o femenina. Por eso conviene "
    "aprenderlas con el artículo: *la chiave*, no solo *chiave*.")],
  "ex": [["il libr*o* → i libr*i*", "el libro → los libros"],
   ["la cas*a* → le cas*e*", "la casa → las casas"],
   ["il fior*e* → i fior*i*", "la flor → las flores"],
   ["la chiav*e* → le chiav*i*", "la llave → las llaves"]],
  "warn": "El impulso es agregar una *-s*, como en castellano. *Le casas* no existe: es *le case*.",
  "tip": ("Hay finales que sí avisan. Las que terminan en *-zione* o en *-tà* son femeninas, como "
   "«-ción» y «-dad»: *la stazione*, *la città*. Las que terminan en *-ore* son masculinas: "
   "*il dottore*.")},

 {"h": "Plurales con h: -chi, -ghi",
  "q": [{"prompt": "Plural de «l'amica» (la amiga)",
    "answer": "le amiche",
    "options": ["le amiche", "le amice", "le amicas"],
    "why": ("Sin la *h*, *amice* se leería «amiche» con ch, y cambiaría el sonido. La *h* deja la «k»"
     " de *amica*.")},
   {"prompt": "Plural de «il lago» (el lago)",
    "answer": "i laghi",
    "options": ["i laghi", "i lagi", "i lagos"],
    "why": "La fuerza cae en la anteúltima, *LA-go*, así que lleva *h*: *laghi*. *Lagi* sonaría «ladyi»."}],
  "r": ("Al hacer el plural, *c* y *g* quedan delante de *e* o *i* y cambiarían de sonido. Para "
   "que suenen igual que en singular, se agrega una *h*: *amica*, *amiche*; *lago*, *laghi*."),
  "p": [("Con las femeninas en *-ca* y *-ga* pasa siempre. Con las masculinas en *-co* y *-go*, "
     "mirá dónde cae la fuerza: si es en la anteúltima, como en *BAN-co*, lleva *h*: "
     "*banchi*. Si es más atrás, como en *ME-di-co*, casi siempre va sin *h*: *medici*. "),
    (" Las que terminan en *-io* casi siempre no repiten la *i*: *figlio* (hijo) hace "
     "*figli*. Cuando la fuerza cae en esa *i*, sí: *zio* (tío) hace *zii*.")],
  "table": {"head": ["Terminación", "Plural", "Ejemplos"],
   "rows": [["-ca, -ga (femeninos)", "-che, -ghe (siempre)", "amica → amiche (amigas); riga → righe (renglones)"],
    ["-co, -go, con la fuerza en la anteúltima", "-chi, -ghi", "banco → banchi (bancos); lago → laghi (lagos)"],
    ["-co, con la fuerza más atrás", "-ci (hay excepciones, como carico → carichi)", "medico → medici (médicos)"],
    ["-go, con la fuerza más atrás",
     "personas: -gi; cosas: casi siempre -ghi (pero asparago → asparagi)",
     "biologo → biologi (biólogos); catalogo → cataloghi (catálogos)"],
    ["-cia, -gia (vocal antes)", "-cie, -gie", "camicia → camicie (camisas); valigia → valigie (valijas)"],
    ["-cia, -gia (consonante antes)", "-ce, -ge", "arancia → arance (naranjas); spiaggia → spiagge (playas)"],
    ["-io", "-i", "figlio → figli (hijos)"],
    ["-io, con la fuerza en la i", "-ii", "zio → zii (tíos)"]]},
  "ex": [["ami*ca* → ami*che*", "amiga → amigas"],
   ["la*go* → la*ghi*", "lago → lagos"],
   ["ban*co* → ban*chi*", "banco → bancos"],
   ["medi*co* → medi*ci*", "médico → médicos (sin h)"]],
  "warn": ("Tres palabras muy usadas no siguen la regla: *amico*, *greco* y *nemico* hacen *amici*, "
   "*greci* y *nemici*, sin *h*.")},

 {"h": "Los que no cambian",
  "q": [{"prompt": "Plural de «la città»",
    "answer": "le città",
    "options": ["le città", "la città", "i città"],
    "why": "Lo que termina en vocal con tilde no cambia: el plural lo dice solo el artículo, *le città*."},
   {"prompt": "Plural de «il film»",
    "answer": "i film",
    "options": ["i film", "il film", "gli film"],
    "why": "*Film* termina en consonante y no cambia. El plural va en el artículo: *il film*, *i film*."},
   {"prompt": "Plural de «la crisi»",
    "answer": "le crisi",
    "options": ["le crisi", "la crisi", "i crisi"],
    "why": "Lo que termina en *-i* no cambia, y *crisi* es femenino: *la crisi*, *le crisi*."}],
  "r": ("Algunas palabras son iguales en singular y en plural, y el número lo dice solo el "
   "artículo: *la città*, *le città*; *il film*, *i film*."),
  "p": [("Son tres grupos fáciles de reconocer. Las que terminan en vocal con tilde: *la città*, "
    "*il caffè*. Las que terminan en consonante, que casi siempre vienen de otro idioma: *il "
    "film*, *il bar*. Y las que terminan en *-i*: *la crisi*, *la tesi*."),
   "En el fondo tiene lógica: no hay una vocal final que se pueda cambiar."],
  "ex": [["*il* film → *i* film", "la película → las películas"],
   ["*la* città → *le* città", "la ciudad → las ciudades"],
   ["*il* re → *i* re", "el rey → los reyes"],
   ["*la* crisi → *le* crisi", "la crisis → las crisis"]],
  "warn": ("Tampoco cambian las palabras acortadas. *Foto* viene de *fotografia*, así que es *la "
   "foto*, *le foto*. Lo mismo *la moto* y *la bici*.")},

 {"h": "Irregulares de todos los días",
  "q": [{"prompt": "Plural de «il braccio» (el brazo)",
    "answer": "le braccia",
    "options": ["le braccia", "i bracci", "le braccie"],
    "why": "Es del grupo del cuerpo: en plural termina en *-a* y pasa a femenino, *le braccia*."},
   {"prompt": "Plural de «l'uomo» (el hombre)",
    "answer": "gli uomini",
    "options": ["gli uomini", "gli uomi", "i uomini"],
    "why": "*Uomo* suma una sílaba: *uomini*. Y como empieza con vocal, el artículo es *gli*."}],
  "r": ("Unas pocas palabras muy usadas hacen el plural a su manera, y hay que aprenderlas: "
   "*l'uomo*, *gli uomini* (el hombre, los hombres)."),
  "p": [("Hay un grupo curioso, casi todo partes del cuerpo: en singular son masculinas, y en "
    "plural terminan en *-a* y pasan a ser femeninas. *Il braccio*, *le braccia* (el brazo, "
    "los brazos); *il dito*, *le dita* (el dedo, los dedos)."),
   "El huevo hace lo mismo: *l'uovo*, *le uova*."],
  "table": {"head": ["Singular", "Plural", "Nota"],
   "rows": [["l'uomo", "gli uomini", "el hombre"],
    ["l'uovo (m.)", "le uova (f.)", "el huevo: cambia de género"],
    ["il braccio", "le braccia", "el brazo: plural en -a"],
    ["il dito", "le dita", "el dedo: plural en -a"],
    ["il ginocchio", "le ginocchia", "la rodilla: plural en -a"],
    ["la mano", "le mani", "la mano: femenino aunque termine en -o"],
    ["il paio", "le paia", "el par"],
    ["il dio", "gli dei", "el dios"]]},
  "ex": [["l'uomo → gli *uomini*", "el hombre → los hombres"],
   ["il bracci*o* → le bracci*a*", "el brazo → los brazos"],
   ["l'uov*o* → le uov*a*", "el huevo → los huevos"],
   ["la man*o* → le man*i*", "la mano → las manos"]],
  "warn": ("Como cambian de género, también cambia todo lo que las acompaña. «Los huevos están "
   "frescos» es *le uova sono fresche*, con femenino.")},

 {"h": "Géneros que no coinciden",
  "q": [{"prompt": "¿Cuál está bien? «la leche»",
    "answer": "il latte",
    "options": ["il latte", "la latte", "lo latte"],
    "why": "*Latte* es masculino, al revés que «la leche». Y con *l-* adelante el artículo es *il*, no *lo*."},
   {"prompt": "¿Cuál está bien? «la sangre»",
    "answer": "il sangue",
    "options": ["il sangue", "la sangue", "lo sangue"],
    "why": "*Sangue* es masculino, al revés que «la sangre». *Lo* es para *z* o *s* + consonante."},
   {"prompt": "¿Cuál está bien? «los problemas»",
    "answer": "i problemi",
    "options": ["i problemi", "le problemi", "i problema"],
    "why": "*Problema* es masculino aunque termine en *-a*, y esos masculinos hacen el plural en *-i*."}],
  "r": ("Muchas palabras parecidas a las nuestras tienen el género cambiado: *il latte* es la "
   "leche, *il fiore* es la flor, *il sale* es la sal. No hay regla que lo avise: se "
   "aprenden de a una."),
  "p": [("Casi todas terminan en *-e*, así que cuando veas una palabra nueva en *-e*, fijate en el"
    " artículo antes que en otra cosa."),
   ("Las que terminan en *-ma*, como *il problema* o *il programma*, son masculinas igual que"
    " en castellano, y hacen el plural en *-i*: *i problemi*.")],
  "ex": [["*il* latte", "la leche"],
   ["*il* fiore", "la flor"],
   ["*il* sale", "la sal"],
   ["*la* fine", "el fin"]],
  "warn": ("Otras que se usan mucho: *il sangue* (la sangre), *il miele* (la miel), *la fine* (el "
   "final), *la domenica* (el domingo) y *l'analisi*, que es femenina (el análisis)."),
  "more": [("En algunas, el género cambia el significado. *Il fine* es el objetivo y *la fine*, el "
    "final. *La banca* es el banco donde guardás la plata, y *il banco*, el de la escuela. "
    "*Il tavolo* es la mesa como mueble, y *la tavola*, la mesa puesta para comer."),
   ("Hay palabras femeninas que se usan también para un varón: *la persona*, *la guida* (el "
    "guía o la guía), *la spia* (el espía o la espía).")]},

 {"h": "Los de -ista",
  "q": [{"prompt": "Plural de «la turista» (mujeres)",
    "answer": "le turiste",
    "options": ["le turiste", "le turisti", "le turista"],
    "why": "Con mujeres, *-ista* hace el plural en *-iste*. *Turisti* son varones o un grupo mixto."},
   {"prompt": "Plural de «il giornalista»",
    "answer": "i giornalisti",
    "options": ["i giornalisti", "i giornaliste", "i giornalista"],
    "why": "*Il giornalista* es un varón: plural en *-isti*. *Le giornaliste* son todas mujeres."}],
  "r": ("Las palabras en *-ista* son iguales para un varón y para una mujer: *il giornalista*, "
   "*la giornalista*. Lo aclara el artículo, como en «el periodista» y «la periodista»."),
  "p": [("En plural sí se separan. Si son varones, o un grupo mixto, *-isti*: *i giornalisti*. Si "
    "son todas mujeres, *-iste*: *le giornaliste*.")],
  "ex": [["*il* turista / *la* turista", "el turista / la turista"],
   ["i turist*i* / le turist*e*", "los turistas / las turistas"],
   ["*la* dentista", "la dentista"]]},

 {"h": "Decir qué hay: c'è / ci sono",
  "q": [{"prompt": "«Hay dos ventanas.»",
    "stem": "___ due finestre.",
    "answer": "Ci sono",
    "options": ["Ci sono", "C'è", "Hanno"],
    "why": "Son dos, así que va *ci sono*. *C'è* es para una sola cosa, y *hanno* es «tienen»."},
   {"prompt": "«Hay mucha gente.»",
    "stem": "___ molta gente.",
    "answer": "C'è",
    "options": ["C'è", "Ci sono", "È"],
    "why": "*Gente* es una palabra en singular, aunque sean muchos: *c'è*."}],
  "r": ("«Hay» se dice de dos maneras. Si es una sola cosa, *c'è*: *c'è un libro*, hay un libro. "
   "Si son varias, *ci sono*: *ci sono due libri*, hay dos libros."),
  "p": [("Es porque adentro está el verbo *essere*: *c'è* es, palabra por palabra, «ahí es», y *ci"
    " sono*, «ahí son». Por eso cambia con la cantidad."),
   "Para decir que no hay, poné *non* adelante: *non c'è pane*, no hay pan."],
  "table": {"head": ["Forma", "Se usa con", "Ejemplo"],
   "rows": [["c'è", "singular", "C'è una lavagna."],
    ["ci sono", "plural", "Ci sono tre sedie."],
    ["non c'è", "negación, singular", "Non c'è il professore."],
    ["non ci sono", "negación, plural", "Non ci sono studenti."]]},
  "ex": [["*C'è* un libro sul tavolo.", "Hay un libro sobre la mesa."],
   ["*Ci sono* due finestre.", "Hay dos ventanas."],
   ["*Non c'è* nessuno.", "No hay nadie."],
   ["*Ci sono* molte persone.", "Hay mucha gente."]],
  "warn": ("*Gente* es una palabra en singular, como en castellano: *c'è molta gente*. Pero "
   "*persone* es plural: *ci sono molte persone*.")},

 # Tanda 4: los números se usan desde la semana 1 (vent'anni, due fratelli).
 # Acá solo se reconocen de oído; escribirlos llega en la semana 7.
 {"h": "Adelanto: los números del 0 al 20",
  "r": ("Del 0 al 10 se aprenden de memoria, y se parecen a los nuestros: *uno, due, tre, "
   "quattro, cinque, sei, sette, otto, nove, dieci*."),
  "p": [("Del 11 al 16 el diez va atrás, en *-dici*: *undici, dodici, tredici*. Del 17 al 19 pasa "
    "adelante: *diciassette, diciotto, diciannove*. En castellano pasa lo mismo: «once, "
    "doce», pero «diecisiete».")],
  "table": {"head": ["", "", "", ""],
   "rows": [["0 zero", "1 uno", "2 due", "3 tre"],
    ["4 quattro", "5 cinque", "6 sei", "7 sette"],
    ["8 otto", "9 nove", "10 dieci", "11 undici"],
    ["12 dodici", "13 tredici", "14 quattordici", "15 quindici"],
    ["16 sedici", "17 diciassette", "18 diciotto", "19 diciannove"],
    ["20 venti", "", "", ""]]},
  "ex": [["Ci sono *tre* sedie.", "Hay tres sillas."],
   ["*sette*, *diciassette*", "siete, diecisiete: la doble t se sostiene"],
   ["*sei*, *sedici*", "seis, dieciséis"]],
  "tip": ("Al oído se confunden *sei* (6) y *sedici* (16), y *tre* (3) y *tredici* (13). Esta "
   "semana alcanza con reconocerlos. A escribirlos vas a aprender en la semana 7.")},
]},

3: {
"intro": ("«El», «la», «un», «una»: en italiano también hay que elegirlos por masculino o femenino,"
   " pero además por cómo empieza la palabra que sigue. Por eso hay más formas que en "
   "castellano. Son seis lecciones cortas, y se usan en todas las frases."),
# Seis sesiones cortas, cada una con su teoría en pasos y su práctica.
# «ids» pone cada ejercicio en la parte que lo enseña; «match» queda para
# lo que se agregue después.
"parts": [
 {"h": "Género y el, la: il, la, l'", "blocks": [0, 1, 2],
  "ids": ["d03-031", "d03-032", "d03-055"] + ["ar-g-%02d" % n for n in range(1, 17)],
  "match": r"^(?!)"},
 {"h": "lo, gli y el plural", "blocks": [3, 4, 5],
  "ids": ["d03-033", "d03-034", "d03-035", "d03-036", "d03-037", "d03-039", "d03-040",
          "d03-051", "d03-052", "d03-053", "d03-054", "b2-prep-05", "b2-prep-06",
          "g2-gd-37", "g2-sc-05", "g2-sc-05-a", "g2-sc-05-b", "g2-sc-05-c",
          "g2-va-21", "g2-va-44", "g2-va-45", "s:r02-01:a", "s:r02-02:b", "s:r02-02:c"],
  "prefix": ["t4it1-3-p"],
  "match": r"determinado \(il|artículo correcto|^(il|lo|la|l'|l’|i|gli|le)$"},
 {"h": "Indeterminados: un, uno, una, un'", "blocks": [6],
  "prefix": ["t4it1-3-d"],
  "match": r"indeterminado|^(un|uno|una|un'|un’)$"},
 {"h": "Dónde va el artículo (y dónde no)", "blocks": [7, 8, 9],
  "ids": ["s:r02-02:a", "b2-prep-07"] + ["ar-u-%02d" % n for n in range(1, 15)],
  "match": r"posesiv|artículo donde"},
 {"h": "Preposiciones articuladas", "blocks": [10, 11],
  "match": r"preposición articulada|«in» y «di»|«di» con el|artículo o la preposición|«di» o «di» \+|donde corresponda"},
 {"h": "Partitivo y cantidades", "blocks": [12, 13],
  "match": r"partitivo|reformul|alcun|qualche|nessun"},
],
"blocks": [
 # ---------------------------------------------------------------- parte 1
 {"h": "Masculino o femenino: mirá cómo termina",
  "qq": [{"prompt": "¿Qué artículo lleva «latte» (la leche)?",
    "answer": "il",
    "options": ["il", "la", "le"],
    "why": "*Latte* es masculino, al revés que «la leche»: *il latte*."},
   {"prompt": "¿Masculino o femenino? «stazione»",
    "answer": "femenino",
    "options": ["femenino", "masculino", "los dos"],
    "why": "Lo que termina en *-zione* es siempre femenino, como «-ción»: *la stazione*, *la lezione*."},
   {"prompt": "¿Qué artículo lleva «mano»?",
    "answer": "la",
    "options": ["la", "il", "le"],
    "why": "*Mano* es femenino aunque termine en *-o*, igual que «la mano»."}],
  "r": ("Casi siempre la última letra te dice el género. Las palabras en *-o* son masculinas, *il"
   " libro*, y las que terminan en *-a*, femeninas, *la casa*."),
  "p": [("Las que terminan en *-e* pueden ser cualquiera de las dos cosas: *il pane* (el pan) es "
    "masculino y *la chiave* (la llave), femenino. Esas se aprenden con el artículo."),
   ("Las que terminan en consonante, casi todas traídas de otros idiomas, casi siempre son masculinas: *il bar*, *il film*.")],
  "ex": [["il vin*o*", "el vino"],
   ["la pizz*a*", "la pizza"],
   ["*il* pane / *la* chiave", "el pan / la llave"]],
  "warn": ("Unas pocas terminan en *-o* y son femeninas: *la mano*, *la foto*, *la radio*, *la "
   "moto*. En castellano también lo son.")},

 {"h": "il y la: delante de consonante",
  "qq": [{"prompt": "Elegí el artículo",
    "stem": "___ pane",
    "answer": "il",
    "options": ["il", "la", "l'"],
    "why": "*Pane* es masculino, como «el pan», y empieza con una consonante común: *il*."},
   {"prompt": "Elegí el artículo",
    "stem": "___ chiave (la llave)",
    "answer": "la",
    "options": ["la", "il", "l'"],
    "why": "*Chiave* es femenino, como «la llave», y empieza con consonante: *la*."}],
  "r": ("«El» es *il* y «la» es *la*: *il libro*, *la casa*. Así va con la mayoría de las "
   "palabras, las que empiezan con una consonante común."),
  "p": [("Si la palabra empieza con vocal, o con un grupo difícil como *st* o con *z*, el artículo"
    " cambia. Lo ves en las dos pantallas que siguen.")],
  "ex": [["*il* libro", "el libro"],
   ["*il* ragazzo", "el chico"],
   ["*la* casa", "la casa"],
   ["*la* ragazza", "la chica"],
   ["*il* pane e *la* pasta", "el pan y la pasta"]],
  "tip": ("Cuando aprendas una palabra nueva, aprendela con su artículo: *il pane*, *la chiave*. Es"
   " la única manera segura de saber el género.")},

 {"h": "L' delante de vocal",
  "qq": [{"prompt": "Elegí el artículo",
    "stem": "___ amica",
    "answer": "l'",
    "options": ["l'", "la", "il"],
    "why": "*Amica* es femenino y empieza con vocal: *la* pierde la *a* y queda *l'amica*."},
   {"prompt": "Elegí el artículo",
    "stem": "___ ora (la hora)",
    "answer": "l'",
    "options": ["l'", "la", "il"],
    "why": "*Ora* empieza con vocal: *la* + *ora* da *l'ora*."}],
  "r": ("Si la palabra empieza con vocal, «el» y «la» se dicen igual: *l'*. *L'amico* es el amigo"
   " y *l'amica*, la amiga."),
  "p": [("Es para no decir dos vocales seguidas: *la amica* se vuelve *l'amica*. El apóstrofo "
    "marca la letra que falta, y las dos palabras se pronuncian juntas."),
   "Como la *h* no suena, las palabras con *h* cuentan como si empezaran con vocal: *l'hotel*."],
  "ex": [["*l'*amico", "el amigo"],
   ["*l'*amica", "la amiga"],
   ["*l'*acqua", "el agua"],
   ["*l'*ora", "la hora"],
   ["*l'*hotel", "el hotel"]],
  "warn": ("*L'* no te dice el género. En castellano decimos «el agua», pero *acqua* es femenina: "
   "*l'acqua fresca*, el agua fresca.")},

 # ---------------------------------------------------------------- parte 2
 {"h": "Lo studente: cuando il no alcanza",
  "qq": [{"prompt": "Elegí el artículo",
    "stem": "___ zucchero",
    "answer": "lo",
    "options": ["lo", "il", "la"],
    "why": "*Zucchero* es masculino y empieza con *z*: *lo*, nunca *il*."},
   {"prompt": "Elegí el artículo",
    "stem": "___ sole (el sol)",
    "answer": "il",
    "options": ["il", "lo", "l'"],
    "why": "*Sole* empieza con *s* + vocal, que es fácil: *il sole*. *Lo* pide *s* + consonante."},
   {"prompt": "Elegí el artículo",
    "stem": "___ specchio (el espejo)",
    "answer": "lo",
    "options": ["lo", "il", "la"],
    "why": "*Specchio* es masculino y empieza con *s* + consonante: *lo specchio*."}],
  "r": ("Hay otro «el»: *lo*. Va delante de palabras masculinas que empiezan con *s* y otra "
   "consonante, como *lo studente* o *lo sport*, y de las que empiezan con *z*, como *lo "
   "zaino* (la mochila)."),
  "p": [("Son comienzos difíciles de decir detrás de *il*. Probá decir *il studente* rápido: se "
    "traba. *Lo studente* sale solo."),
   "También van con *lo* unas pocas que empiezan con *ps* o *gn*: *lo psicologo*, *lo gnocco*."],
  "ex": [["*lo* studente", "el estudiante"],
   ["*lo* sport", "el deporte"],
   ["*lo* zio", "el tío"],
   ["*lo* zaino", "la mochila"],
   ["*lo* psicologo", "el psicólogo"]],
  "warn": ("La *s* sola no alcanza. *Il sole* (el sol) y *il sale* (la sal) llevan *il*, porque "
   "después de la *s* viene una vocal.")},

 {"h": "El plural: i, gli, le",
  "qq": [{"prompt": "Plural de «lo zaino»",
    "answer": "gli zaini",
    "options": ["gli zaini", "i zaini", "le zaini"],
    "why": "El plural de *lo* es *gli*: *lo zaino*, *gli zaini*. *I* es el plural de *il*."},
   {"prompt": "Plural de «l'amica»",
    "answer": "le amiche",
    "options": ["le amiche", "gli amiche", "l'amiche"],
    "why": "En femenino el plural es siempre *le*, sin apóstrofo: *l'amica*, *le amiche*."},
   {"prompt": "Plural de «l'errore» (el error)",
    "answer": "gli errori",
    "options": ["gli errori", "i errori", "le errori"],
    "why": "*Errore* es masculino y empieza con vocal: *l'* pasa a *gli*."}],
  "r": ("«Los» es *i* o *gli*, y «las» es siempre *le*. El que en singular lleva *il* pasa a *i*:"
   " *il libro*, *i libri*. El que lleva *lo* o *l'* pasa a *gli*: *lo zio*, *gli zii*; "
   "*l'amico*, *gli amici*."),
  "p": ["*Gli* se lee casi «lli», con la lengua contra el paladar. ",
    " Con las femeninas no hay nada que elegir: *la casa*, *le case*; *l'amica*, *le amiche*."],
  "ex": [["*i* ragazzi", "los chicos"],
   ["*gli* studenti", "los estudiantes"],
   ["*gli* amici", "los amigos"],
   ["*le* amiche", "las amigas"]],
  "warn": ("En plural no se usa apóstrofo. «Los amigos» es *gli amici* y «las amigas», *le amiche*, "
   "con las dos palabras enteras.")},

 {"h": "Palabras que no cambian: el artículo dice el número",
  "qq": [{"prompt": "Traducí: «las ciudades»",
    "answer": "le città",
    "options": ["le città", "la città", "i città"],
    "why": "*Città* no cambia: que son varias lo dice *le*. Y es femenino: nunca *i*."},
   {"prompt": "Traducí: «las películas»",
    "answer": "i film",
    "options": ["i film", "le film", "gli film"],
    "why": "*Film* no cambia y es masculino: *i film*. *Gli* va delante de vocal, *z* o *s* + consonante."}],
  "r": ("Ya viste que *la città* o *il film* no cambian en plural. En esas palabras el artículo "
   "es lo único que dice cuántas son: *la città*, una; *le città*, varias."),
  "p": [("Por eso, al leer, mirá el artículo antes que la palabra. *I film italiani* son varias "
    "películas, aunque *film* esté igual.")],
  "table": {"head": ["Singular", "Plural", "Ejemplo"],
   "rows": [["la città", "le città", "las ciudades"],
    ["il caffè", "i caffè", "los cafés"],
    ["il film", "i film", "las películas"],
    ["lo sport", "gli sport", "los deportes"],
    ["la foto", "le foto", "las fotos"]]},
  "ex": [["*le* città", "las ciudades"],
   ["*i* film", "las películas"],
   ["*le* foto", "las fotos"]]},

 # ---------------------------------------------------------------- parte 3
 {"h": "un, uno, una: la misma lógica",
  "qq": [{"prompt": "Elegí el artículo",
    "stem": "___ zaino",
    "answer": "uno",
    "options": ["uno", "un", "una"],
    "why": "Donde va *lo* va *uno*: *lo zaino*, *uno zaino*."},
   {"prompt": "Elegí el artículo",
    "stem": "___ entrata (la entrada)",
    "answer": "un'",
    "options": ["un'", "un", "uno"],
    "why": "*Entrata* es femenino y empieza con vocal: *una* pierde la *a* y lleva apóstrofo."},
   {"prompt": "Elegí el artículo",
    "stem": "___ errore (el error)",
    "answer": "un",
    "options": ["un", "un'", "uno"],
    "why": "*Errore* es masculino: *un*, sin apóstrofo. *Un'* es solo para el femenino."}],
  "r": ("«Un» y «una» siguen a «el» y «la». Donde va *il* va *un*: *un libro*. Donde va *lo* va "
   "*uno*: *uno studente*. Y con las femeninas, *una*: *una casa*."),
  "p": [("Si una palabra femenina empieza con vocal, *una* pierde la *a* y lleva apóstrofo, igual "
    "que *la*: *un'amica*, *un'idea*.")],
  "ex": [["*un* libro", "un libro"],
   ["*uno* studente", "un estudiante"],
   ["*una* casa", "una casa"],
   ["*un'*amica", "una amiga"],
   ["*un* amico", "un amigo"]],
  "warn": ("El apóstrofo es solo del femenino. *Un amico* va sin apóstrofo y *un'amica*, con "
   "apóstrofo. Suenan igual, así que es un error muy común al escribir, también entre "
   "italianos.")},

 # ---------------------------------------------------------------- parte 4
 {"h": "Il mio libro: mi, tu, su",
  "qq": [{"prompt": "Traducí: «mi libro»",
    "answer": "il mio libro",
    "options": ["il mio libro", "mio libro", "la mia libro"],
    "why": "El posesivo lleva artículo, y los dos concuerdan con *libro*: *il mio libro*."},
   {"prompt": "Traducí: «mi madre»",
    "answer": "mia madre",
    "options": ["mia madre", "la mia madre", "mia la madre"],
    "why": "Con un pariente en singular el artículo se va: *mia madre*, *mio padre*."},
   {"prompt": "Traducí: «mis hermanos»",
    "answer": "i miei fratelli",
    "options": ["i miei fratelli", "miei fratelli", "il mio fratelli"],
    "why": "Con parientes en plural el artículo vuelve: *i miei fratelli*."},
   {"prompt": "Traducí: «sus libros» (de ella)",
    "answer": "i suoi libri",
    "options": ["i suoi libri", "le sue libri", "i sui libri"],
    "why": "*Suoi* concuerda con *libri*, masculino plural, y no con ella. *Sui* es «sobre los»."},
   {"prompt": "Traducí: «nuestra casa»",
    "answer": "la nostra casa",
    "options": ["la nostra casa", "il nostro casa", "nostra casa"],
    "why": "*Casa* es femenino: artículo y posesivo también, *la nostra casa*."},
   {"prompt": "Traducí: «tus amigas»",
    "answer": "le tue amiche",
    "options": ["le tue amiche", "le tuoi amiche", "i tuoi amiche"],
    "why": "*Amiche* es femenino plural, y todo concuerda: *le tue amiche*."}],
  "r": ("«Mi», «tu» y «su» llevan un artículo adelante: *il mio libro*, *la mia casa*. Es como "
   "decir «el mío libro»."),
  "p": [("Cambian según la cosa, no según el dueño: *la sua macchina* es el auto de él o el de "
    "ella, porque *macchina* es femenina. En plural, *i miei libri*, *le mie amiche*.")],
  "table": {"head": ["", "m. sg.", "f. sg.", "m. pl.", "f. pl."],
   "rows": [["mi", "il mio", "la mia", "i miei", "le mie"],
    ["tu (de vos)", "il tuo", "la tua", "i tuoi", "le tue"],
    ["su (de él, de ella, de usted)", "il suo", "la sua", "i suoi", "le sue"],
    ["nuestro", "il nostro", "la nostra", "i nostri", "le nostre"],
    ["su (de ustedes)", "il vostro", "la vostra", "i vostri", "le vostre"],
    ["su (de ellos, de ellas)", "il loro", "la loro", "i loro", "le loro"]]},
  "ex": [["*la sua* macchina", "su auto (de él o de ella: manda *macchina*)"],
   ["*i suoi* libri", "sus libros"],
   ["*le nostre* amiche", "nuestras amigas"],
   ["*mio* padre", "mi padre"],
   ["*i miei* fratelli", "mis hermanos"]],
  "warn": ("Con la familia, si es una sola persona, el artículo se va: *mio padre*, *mia sorella*. "
   "Si son varios, vuelve: *i miei fratelli*, mis hermanos."),
  "tip": ("*Loro*, «su» de ellos, no cambia nunca y lleva siempre artículo, también con la familia:"
   " *il loro padre*, *la loro casa*.")},

 {"h": "Países sí, ciudades no",
  "qq": [{"prompt": "Completá",
    "stem": "___ Francia è grande.",
    "answer": "La",
    "options": ["La", "(nada)", "Il"],
    "why": "Los países llevan artículo: *la Francia*, *l'Italia*."},
   {"prompt": "Completá",
    "stem": "___ Milano è in Lombardia.",
    "answer": "(nada)",
    "options": ["(nada)", "Il", "La"],
    "why": "Las ciudades van sin artículo: *Milano*, *Roma*. Países y regiones sí lo llevan."}],
  "r": ("Los países y las regiones llevan artículo: *l'Italia*, *la Francia*, *la Toscana*, *gli "
   "Stati Uniti*. Las ciudades, no: *Roma*, *Milano*."),
  "p": [("En castellano no lo usamos, así que hay que agregarlo a propósito: «Italia es linda» es "
    "*l'Italia è bella*.")],
  "ex": [["*L'*Italia è bella.", "Italia es linda."],
   ["*La* Sicilia è un'isola.", "Sicilia es una isla."],
   ["*Roma* è bella.", "Roma es linda."],
   ["*Il* Canada è grande.", "Canadá es grande."],
   ["*Le* Filippine sono in Asia.", "Filipinas está en Asia."]],
  "warn": ("Unas islas llevan artículo y otras no: *la Sicilia* y *la Sardegna*, pero *Cuba*, "
   "*Malta* y *Capri* van solas.")},

 {"h": "Lo general, los idiomas, los días",
  "qq": [{"prompt": "Traducí: «Me gusta el café»",
    "answer": "Mi piace il caffè",
    "options": ["Mi piace il caffè", "Mi piace caffè", "Mi piace lo caffè"],
    "why": "Lo que te gusta en general lleva artículo, como en castellano. Y *caffè* pide *il*."},
   {"prompt": "¿Qué significa «Il sabato lavoro»?",
    "answer": "Los sábados trabajo.",
    "options": ["Los sábados trabajo.", "Este sábado trabajo.", "El sábado pasado trabajé."],
    "why": "El artículo dice que pasa siempre: *il sabato*, los sábados. Este sábado es *sabato*, a secas."}],
  "r": ("El italiano usa el artículo cuando habla de algo en general, igual que nosotros: *mi "
   "piace la musica*, me gusta la música. También con los idiomas: *l'italiano è facile*."),
  "p": [("Con los días de la semana, el artículo cambia el sentido. *Il sabato lavoro* es «los "
    "sábados trabajo», todos. *Sabato lavoro*, sin artículo, es «este sábado trabajo».")],
  "ex": [["Mi piace *la* musica classica.", "Me gusta la música clásica."],
   ["Studio *l'*italiano.", "Estudio italiano."],
   ["*Il* sabato lavoro.", "Los sábados trabajo."],
   ["*Il* vino italiano è buono.", "El vino italiano es bueno."]],
  "more": [("Después de *parlo* y *studio* podés poner el artículo o no: *studio italiano* y *studio "
    "l'italiano* están bien las dos.")]},

 # ---------------------------------------------------------------- parte 5
 {"h": "Del, al, nel: de + el en una palabra",
  "qq": [{"prompt": "in + lo studio",
    "answer": "nello studio",
    "options": ["nello studio", "nel studio", "in lo studio"],
    "why": "*In* + *lo* se funden en *nello*. *Nel* es *in* + *il*, y *studio* no lleva *il*."},
   {"prompt": "di + i miei figli",
    "answer": "dei miei figli",
    "options": ["dei miei figli", "di i miei figli", "degli miei figli"],
    "why": "*Di* + *i* se funden en *dei*. *Degli* viene de *di* + *gli*, y acá el artículo es *i*."},
   {"prompt": "a + l'amico",
    "answer": "all'amico",
    "options": ["all'amico", "al amico", "a l'amico"],
    "why": "*A* + *l'* se funden en *all'*, con dos *l* y apóstrofo."}],
  "r": ("En castellano «de + el» se vuelve «del» y «a + el», «al». El italiano lo hace con cinco "
   "palabras, *di, a, da, in, su*, y con todos los artículos: *in + la* da *nella*, en la; "
   "*di + gli* da *degli*, de los."),
  "p": [("Para armarla, primero elegí el artículo de la palabra y después pegale el comienzo. *Lo "
    "studio* lleva *lo*, entonces «en el estudio» es *nello studio*. *Di* se vuelve *de-* e "
    "*in* se vuelve *ne-*."),
   "Cuando el artículo empieza con *l*, esa *l* se escribe doble: *della*, *allo*, *sull'albero*."],
  "table": {"head": ["", "il", "lo", "l'", "i", "gli", "la", "le"],
   "rows": [["di (de)", "del", "dello", "dell'", "dei", "degli", "della", "delle"],
    ["a (a)", "al", "allo", "all'", "ai", "agli", "alla", "alle"],
    ["da (desde, de, en lo de)", "dal", "dallo", "dall'", "dai", "dagli", "dalla", "dalle"],
    ["in (en)", "nel", "nello", "nell'", "nei", "negli", "nella", "nelle"],
    ["su (sobre, en)", "sul", "sullo", "sull'", "sui", "sugli", "sulla", "sulle"]]},
  "ex": [["il libro *del* professore", "el libro del profesor (di: de)"],
   ["una lettera *agli* amici", "una carta a los amigos (a: a)"],
   ["il treno *dalla* stazione", "el tren desde la estación (da: desde)"],
   ["*nella* borsa", "en la cartera (in: en)"],
   ["*sul* tavolo", "sobre la mesa (su: sobre)"]],
  "tip": "*Per* y *tra* no se pegan: *per la mamma*. Con *con* tampoco hace falta: *con il treno*.",
  "more": [("*Da* sirve para «desde» y también para ir a lo de alguien: *vado dal medico*, voy al "
    "médico; *vado dai nonni*, voy a lo de mis abuelos.")]},

 {"h": "A Roma, in Italia: sin artículo",
  "qq": [{"prompt": "Completá",
    "stem": "Lavoro ___ Francia.",
    "answer": "in",
    "options": ["in", "nella", "alla"],
    "why": "Estar en un país se dice con *in* sin artículo: *in Francia*, *in Italia*."},
   {"prompt": "Completá",
    "stem": "La capitale ___ Italia è Roma.",
    "answer": "dell'",
    "options": ["dell'", "nell'", "della"],
    "why": "«Capital de»: *di* + *l'Italia* da *dell'Italia*. *Nell'* sería «en»."},
   {"prompt": "Completá",
    "stem": "La capitale ___ Cuba è L'Avana.",
    "answer": "di",
    "options": ["di", "della", "del"],
    "why": "*Cuba* es de los países sin artículo: sin artículo no hay fusión, *di Cuba*."}],
  "r": ("Si la palabra no lleva artículo, no hay nada que pegar y la preposición queda sola: *a "
   "Roma*, *di Marco*, *la capitale di Cuba*."),
  "p": [("Los países llevan artículo, pero casi siempre lo pierden detrás de *in*: *l'Italia*, y "
     "sin embargo *vivo in Italia*. Detrás de *di* puede quedar o no: *i vini dell'Italia*, "
     "pero *Roma è la capitale d'Italia*.")],
  "ex": [["Abito *in* Italia.", "Vivo en Italia."],
   ["*nell'*Italia del sud", "en el sur de Italia"],
   ["la capitale *d'*Italia", "la capital de Italia"],
   ["la capitale *di* Malta", "la capital de Malta"],
   ["*negli* Stati Uniti", "en Estados Unidos"]],
  "warn": ("Los países en plural lo conservan siempre: *vivo negli Stati Uniti*. También *il Regno "
    "Unito*: *vivo nel Regno Unito*. Y si después del país viene algo más, el artículo "
    "vuelve: *nell'Italia del sud*."),
  "more": [("Delante de vocal, *di* puede perder la *i*: *d'*. Lo vas a ver en frases hechas como *un"
    " bicchiere d'acqua*, un vaso de agua, o *d'inverno*, en invierno.")]},

 # ---------------------------------------------------------------- parte 6
 {"h": "Compro del pane: cuando no decís cuánto",
  "qq": [{"prompt": "Completá",
    "stem": "Avete ___ pasta fresca?",
    "answer": "della",
    "options": ["della", "del", "delle"],
    "why": "«Un poco de» es *di* + artículo: *la pasta*, *della pasta*."},
   {"prompt": "Completá",
    "stem": "Compro ___ olio.",
    "answer": "dell'",
    "options": ["dell'", "del", "degli"],
    "why": "*Olio* empieza con vocal: *l'olio*, y entonces *dell'olio*."},
   {"prompt": "Completá",
    "stem": "Non ho ___ fratelli.",
    "answer": "(nada)",
    "options": ["(nada)", "dei", "nessuni"],
    "why": "En negativo el partitivo desaparece: *non ho fratelli*, a secas."},
   {"prompt": "Completá",
    "stem": "Non c'è ___ lenzuolo.",
    "answer": "nessun",
    "options": ["nessun", "nessuno", "nessuna"],
    "why": "*Nessun* copia a *un*: *un lenzuolo*, *nessun lenzuolo*. *Nessuno* iría donde va *uno*."}],
  "r": ("Cuando compramos pan, decimos «compro pan», sin más. El italiano agrega *del*: *compro "
   "del pane*. Quiere decir que es una cantidad cualquiera, un poco."),
  "p": [("Es la misma palabra que «del», y se arma igual, con el artículo de cada cosa: *la "
    "pasta*, *della pasta*; *l'acqua*, *dell'acqua*."),
   ("Con cosas que se cuentan va en plural y es nuestro «unos» o «unas»: *ho degli amici a "
    "Roma*, tengo unos amigos en Roma.")],
  "ex": [["Compro *del* pane.", "Compro pan."],
   ["C'è *dell'*acqua in frigo.", "Hay agua en la heladera."],
   ["Ho *degli* amici a Roma.", "Tengo (unos) amigos en Roma."],
   ["Compro *delle* camicie.", "Compro (unas) camisas."],
   ["Mi serve *dello* sciroppo.", "Necesito jarabe."]],
  "warn": ("Si decís que no hay o que no tenés, no se pone: *non ho fratelli*, no tengo hermanos; "
   "*non c'è pane*, no hay pan."),
  "more": ["*Ho bisogno di*, «necesito», ya trae su *di*, y no se suma otro: *ho bisogno di pane*.",
   ("Para remarcar que no hay ni uno, usá *nessun*, que cambia como *un*: *non ho nessun "
    "problema*, *nessuna idea*.")]},

 {"h": "Un po' di, qualche, alcuni",
  "qq": [{"prompt": "«algunos días», con qualche",
    "answer": "qualche giorno",
    "options": ["qualche giorno", "qualche giorni", "alcuni giorno"],
    "why": "*Qualche* va siempre con singular, aunque sean varios: *qualche giorno*."},
   {"prompt": "Completá",
    "stem": "Ho ___ lettere da scrivere.",
    "answer": "alcune",
    "options": ["alcune", "alcuni", "qualche"],
    "why": "*Lettere* es femenino plural: *alcune*. *Qualche* pediría singular: *qualche lettera*."}],
  "r": ("«Un poco de» es *un po' di*: *un po' di zucchero*, un poco de azúcar. «Algunos» se puede"
   " decir de dos maneras: *alcuni amici* o *qualche amico*."),
  "p": [("Las dos quieren decir lo mismo, pero *qualche* va siempre con la palabra en singular, "
    "aunque sean varios: *qualche giorno* son algunos días.")],
  "ex": [["*un po' di* zucchero", "un poco de azúcar"],
   ["*un po' d'*acqua", "un poco de agua"],
   ["*qualche* amico", "algunos amigos"],
   ["*alcune* lettere", "algunas cartas"],
   ["*alcuni* articoli", "algunos artículos"]],
  "warn": "*Qualche giorni* es un error que se nota mucho. Si querés usar el plural, *alcuni giorni*."},
]},

4: {
"intro": ("Los adjetivos cambian con lo que describen, igual que en castellano: *casa nuova*, "
   "*libro nuovo*. Esta semana ves dos cosas distintas: algunos se acortan delante de la "
   "palabra, y otros cambian de significado según el lugar."),
"blocks": [
 {"h": "Las dos clases principales",
  "q": [{"prompt": "«Las casas son grandes.»",
    "stem": "Le case sono ___.",
    "answer": "grandi",
    "options": ["grandi", "grande", "grande e"],
    "why": "*Grande* es de los que terminan en *-e*: para varias, *grandi*, sean masculinas o femeninas."},
   {"prompt": "«Las casas son nuevas.»",
    "stem": "Le case sono ___.",
    "answer": "nuove",
    "options": ["nuove", "nuovi", "nuova"],
    "why": ("*Nuovo* es de los que terminan en *-o*, y para varias femeninas hace *-e*: *nuove*. "
     "*Nuovi* es para masculinos.")}],
  "r": ("Casi todos los adjetivos son de dos tipos. Los que terminan en *-o* cambian como en "
    "castellano, según sea masculino, femenino, uno o varios: *nuovo, nuova, nuovi, nuove*."),
  "p": [("Los que terminan en *-e* tienen solo dos formas, una para uno y otra para varios: "
    "*grande* y *grandi*. No importa si es masculino o femenino: *il treno è grande*, *la "
    "casa è grande*."),
   ("Si describís a un varón y una mujer juntos, va el masculino, igual que en castellano: "
    "*Marco e Anna sono italiani*.")],
  "ex": [["Il libro è nuov*o*. La casa è nuov*a*.", "El libro es nuevo. La casa es nueva."],
   ["Le case sono nuov*e*.", "Las casas son nuevas."],
   ["Il treno è grand*e*. La casa è grand*e*.", "El tren es grande. La casa es grande."],
   ["Marco e Anna sono italian*i*.", "Marco y Ana son italianos."]],
  "warn": ("Al hacer el plural, los que terminan en *-ca* y *-ga* agregan una *h*, como viste en la "
   "semana 2: *simpatica*, *simpatiche*."),
  "tip": ("Hay colores que no cambian nunca: *blu*, *rosa*, *viola*, *beige*. *Le scarpe blu*, los "
   "zapatos azules.")},

 {"h": "Delante o detrás: cambia el sentido",
  "q": [{"prompt": "«Marco es un amigo de hace años.»",
    "stem": "Marco è un ___.",
    "answer": "vecchio amico",
    "options": ["vecchio amico", "amico vecchio", "amico lungo"],
    "why": ("Adelante, *vecchio* habla de la amistad: es de hace mucho. *Un amico vecchio* es un "
     "amigo que tiene muchos años.")}],
  "r": ("El adjetivo va normalmente detrás, como en castellano: *una macchina rossa*, *un vino "
   "italiano*. Unos pocos muy usados pueden ir adelante, y ahí a veces cambian de "
   "significado."),
  "p": [("Pasa lo mismo que con «un hombre pobre» y «un pobre hombre». Detrás dice cómo es la "
    "cosa; adelante dice lo que vos sentís: *un amico vecchio* es un amigo de muchos años de "
    "edad, y *un vecchio amico*, uno que conocés hace mucho.")],
  "ex": [["un uomo *grande* / un *grand'*uomo", "un hombre corpulento / un gran hombre"],
   ["un amico *vecchio* / un *vecchio* amico", "un amigo viejo / un amigo de hace años"],
   ["una casa *nuova* / una *nuova* casa", "una casa recién hecha / otra casa, la nueva"],
   ["un uomo *povero* / un *povero* uomo", "un hombre pobre / un pobre hombre"],
   ["una borsa *cara* / una *cara* amica", "una cartera cara / una amiga querida"]],
  "warn": "Los colores y las nacionalidades van siempre detrás: *una borsa nera*, *un ragazzo argentino*.",
  "tip": "*Largo* engaña: quiere decir «ancho». «Largo» es *lungo*: *un viaggio lungo*, un viaje largo."},

 {"h": "bello y quello copian al artículo",
  "q": [{"prompt": "«Esos amigos»",
    "stem": "___ amici",
    "answer": "Quegli",
    "options": ["Quegli", "Quei", "Quelli"],
    "why": "«Los amigos» es *gli amici*: *quello* copia a *gli* y da *quegli*. *Quei* iría donde va *i*."},
   {"prompt": "«¡Qué linda película!» (il film)",
    "stem": "Che ___ film!",
    "answer": "bel",
    "options": ["bel", "bello", "bella"],
    "why": ("*Il film* lleva *il*, así que *bello* se acorta en *bel*. *Bello* entero va delante de "
     "*s* + consonante, donde iría *lo*.")}],
  "r": ("*Bello* (lindo) y *quello* (ese) cambian el final para parecerse al artículo que "
   "llevaría la palabra. *Il libro* lleva *il*, entonces *quel libro*, *bel libro*. *Lo "
   "studente* lleva *lo*, entonces *quello studente*."),
  "p": [("En plural pasa igual: *gli amici*, *quegli amici*; *i libri*, *quei libri*. No hay una "
    "lista nueva que aprender: pensá en el artículo y copialo.")],
  "table": {"head": ["Artículo", "bello (lindo)", "quello (ese, aquel)", "Ejemplo"],
   "rows": [["il", "bel", "quel", "quel bel libro"],
    ["lo", "bello", "quello", "quello studente"],
    ["l'", "bell'", "quell'", "quell'albergo, un bell'albergo"],
    ["i", "bei", "quei", "quei bei quadri"],
    ["gli", "begli", "quegli", "quegli studenti, quei begli occhi"],
    ["la / le", "bella / belle", "quella / quelle", "quella bella casa"]]},
  "ex": [["*quel* libro", "ese libro"],
   ["*quello* studente", "ese estudiante"],
   ["*quegli* amici", "esos amigos"],
   ["Che *bel* film!", "¡Qué linda película!"]],
  "warn": ("Esto pasa solo si van pegados adelante de la palabra. Si van solos o detrás, *bello* "
   "queda entero: *questo film è bello*, esta película es linda.")},

 {"h": "questo: este, esta, estos, estas",
  "qq": [{"prompt": "Traducí: «estas casas»",
    "answer": "queste case",
    "options": ["queste case", "questi case", "questa case"],
    "why": "*Case* es femenino plural: *queste*. *Questi* es para el masculino."},
   {"prompt": "Traducí: «estos libros»",
    "answer": "questi libri",
    "options": ["questi libri", "questo libri", "queste libri"],
    "why": "*Libri* es masculino plural: *questi*. El plural en *-e* es femenino."}],
  "r": ("«Este» es *questo* y cambia como cualquier adjetivo en *-o*: *questo libro*, *questa "
   "casa*, *questi libri*, *queste case*."),
  "p": [("Delante de vocal, en singular, suele perder la última letra: *quest'anno*, este año; "
    "*quest'estate*, este verano.")],
  "ex": [["*Questa* casa è bella.", "Esta casa es linda."],
   ["*Questi* ragazzi sono di Roma.", "Estos chicos son de Roma."],
   ["*Queste* scarpe sono nuove.", "Estos zapatos son nuevos."],
   ["*quest'*anno", "este año"]],
  "warn": "Para «esto» no necesitás una palabra aparte. También sirve *questo*: *cos'è questo?*, ¿qué es esto?"},

 {"h": "buono, grande, santo se acortan",
  "q": [{"prompt": "¿Cuál está bien? «un buen estudiante»",
    "answer": "un buono studente",
    "options": ["un buono studente", "un buon studente", "un bel studente"],
    "why": "Delante de *s* + consonante vuelve la forma entera, como en *uno studente*."},
   {"prompt": "Completá: «San Esteban»",
    "stem": "___ Stefano",
    "answer": "Santo",
    "options": ["Santo", "San", "Sant'"],
    "why": "Delante de *s* + consonante va entero: *Santo Stefano*. *San* es para los comienzos fáciles."}],
  "r": ("*Buono*, *grande* y *santo* se acortan delante de la palabra, como «buen», «gran» y "
   "«san» en castellano: *un buon amico*, *un gran successo*, *San Marco*."),
  "p": [("*Buono* sigue a *un*. Decís *un amico*, entonces *un buon amico*; decís *uno studente*, "
    "entonces *un buono studente*."),
   "Detrás de la palabra, o con el verbo «ser», van enteros: *il caffè è buono*."],
  "ex": [["un *buon* amico, un *buono* studente", "un buen amigo, un buen estudiante"],
   ["una *buona* idea, una *buon'*amica", "una buena idea, una buena amiga"],
   ["un *gran* successo", "un gran éxito"],
   ["*San* Marco, *Sant'*Antonio", "San Marcos, San Antonio"]],
  "warn": ("*Santo* queda entero delante de *s* y otra consonante, *Santo Stefano*, y se vuelve "
   "*Sant'* delante de vocal: *Sant'Antonio*."),
  "more": ["En plural no se acorta nada: *buoni amici*, *grandi città*."]},

 {"h": "Plurales en -co, -ca, -go, -ga",
  "q": [{"prompt": "«Marco y Luca están cansados.»",
    "stem": "Marco e Luca sono ___.",
    "answer": "stanchi",
    "options": ["stanchi", "stanci", "stanche"],
    "why": ("La fuerza cae en la anteúltima, *STAN-co*, así que lleva *h*. *Stanci* sonaría con «ch»,"
     " y *stanche* es para mujeres.")},
   {"prompt": "«Son simpáticos.»",
    "stem": "Sono ___.",
    "answer": "simpatici",
    "options": ["simpatici", "simpatichi", "simpatiche"],
    "why": ("En *sim-PA-ti-co* la fuerza está más atrás, y el masculino va sin *h*. *Simpatiche* es "
     "para mujeres.")}],
  "r": ("Los adjetivos en *-co* y *-go* hacen el plural con *h* para no cambiar de sonido, igual "
   "que los sustantivos: *bianco*, *bianchi*; *lungo*, *lunghi*."),
  "p": ["Los femeninos la llevan siempre: *bianche*, *lunghe*, *simpatiche*.",
   ("Los masculinos en *-co* con la fuerza más atrás, como *sim-PA-ti-co*, van sin *h*: "
    "*simpatici*, *pratici*.")],
  "ex": [["Le strade sono *lunghe*.", "Las calles son largas."],
   ["Marco e Luca sono *stanchi*.", "Marco y Luca están cansados."],
   ["Sono *simpatici* e *ricchi*.", "Son simpáticos y ricos."],
   ["Le case *bianche* sono nuove.", "Las casas blancas son nuevas."]]},

 {"h": "Molto: «muy» y «mucho»",
  "qq": [{"prompt": "Completá",
    "stem": "Le ragazze sono ___ simpatiche.",
    "answer": "molto",
    "options": ["molto", "molte", "molti"],
    "why": "Delante de un adjetivo *molto* es «muy» y no cambia: *molto simpatiche*."},
   {"prompt": "Completá",
    "stem": "Ho ___ amiche a Roma.",
    "answer": "molte",
    "options": ["molte", "molto", "molti"],
    "why": "Delante de un sustantivo *molto* es «muchas» y concuerda: *molte amiche*."}],
  "r": ("*Molto* es «muy» y también «mucho». Cuando es «muy», no cambia nunca: *Anna è molto "
   "stanca*, *le case sono molto grandi*. Cuando es «mucho», cambia como un adjetivo: *molti"
   " amici*, *molta fame*."),
  "p": [("Para no dudar, traducí. Si en castellano decís «muy», queda *molto*. Si decís «muchos» o"
    " «muchas», cambialo."),
   "*Poco* y *troppo* (demasiado) hacen lo mismo: *troppo caldo*, *troppe persone*."],
  "ex": [["Le case sono *molto* grandi.", "Las casas son muy grandes."],
   ["Ho *molte* amiche a Roma.", "Tengo muchas amigas en Roma."],
   ["Ho *molta* fame e *molto* sonno.", "Tengo mucha hambre y mucho sueño."],
   ["*Ho* trent'anni.", "Tengo treinta años."]],
  "warn": ("La edad, el frío, el calor, el hambre, la sed y el sueño van con *avere*, tener: *ho "
    "trent'anni*, *ho freddo*. *Sono freddo* quiere decir que sos una persona fría.")},


 {"h": "Nacionalidades y profesiones",
  "q": [{"prompt": "«Ana es francesa.»",
    "stem": "Anna è ___.",
    "answer": "francese",
    "options": ["francese", "francesa", "una francese"],
    "why": ("Las nacionalidades en *-ese* tienen una sola forma para varón y mujer. Y va sin *una*, "
     "como en castellano.")},
   {"prompt": "«Lucía es maestra.»",
    "stem": "Lucia ___.",
    "answer": "è insegnante",
    "options": ["è insegnante", "sta insegnante", "ha insegnante"],
    "why": "El oficio va solo, con *è*. *Sta* es «está», y acá va «es». También vas a oír *è un'insegnante*."}],
  "r": ("Para decir de dónde sos o qué hacés, va *essere* sin artículo, como en castellano: *sono"
   " argentina*, *Luca è dentista*. Las nacionalidades se escriben con minúscula."),
  "p": [("Las que terminan en *-ese* son iguales para un varón y una mujer: *Marco è francese*, "
    "*Anna è francese*. Las demás cambian: *argentino*, *argentina*."),
   ("Con los oficios hay de todo: *cuoco* y *cuoca*; *studente* y *studentessa*; y otros que "
    "no cambian, como *insegnante* o *dentista*.")],
  "ex": [["Sono *argentina*, di Rosario.", "Soy argentina, de Rosario."],
   ["Marco è *francese*, Anna è *inglese*.", "Marco es francés, Anna es inglesa."],
   ["Lui è *studente*, lei è *studentessa*.", "Él es estudiante, ella es estudiante."],
   ["Sara è *cuoca*. Luca è *dentista*.", "Sara es cocinera. Luca es dentista."]],
  "warn": "Si agregás cómo es, aparece *un*: *Luca è un bravo dentista*, Luca es un buen dentista."},
]},

5: {
"intro": ("Con el presente ya podés contar casi todo lo que hacés. Los verbos terminan en *-are*, "
   "*-ere* o *-ire*, como los nuestros en «-ar», «-er», «-ir», y se arman de la misma "
   "manera: se saca el final y se pone el de cada persona."),
"parts": [
 {"h": "Las tres conjugaciones y los verbos en -isc-", "blocks": [0, 1],
  "match": r"en presente\. |-isc-|reflexivos"},
 {"h": "Ortografía de la raíz, sujeto omitido y Lei", "blocks": [2, 3],
  "match": r"ortografía|Escribilo bien|Lei|perché|Desde cuándo|Traducí"},
],
"blocks": [
 {"h": "Las tres conjugaciones",
  "q": [{"prompt": "Completá: «Hablamos mucho.»",
    "stem": "___ molto. (parlare)",
    "answer": "Parliamo",
    "options": ["Parliamo", "Parlate", "Parlano"],
    "why": "*Noi* es siempre *-iamo*. *Parlate* es de ustedes y *parlano*, de ellos."},
   {"prompt": "Completá: «Hablan inglés.» (ellos)",
    "stem": "___ inglese. (parlare)",
    "answer": "Parlano",
    "options": ["Parlano", "Parlate", "Parliamo"],
    "why": "*Loro* termina en *-ano*. *Parlate* es de *voi*, cuando les hablás a varios."},
   {"prompt": "Completá: «Vendemos la casa.»",
    "stem": "___ la casa. (vendere)",
    "answer": "Vendiamo",
    "options": ["Vendiamo", "Vendono", "Vendete"],
    "why": "*-iamo* vale para las tres conjugaciones, también para *-ere*: *vendiamo*."}],
  "r": ("Sacá *-are*, *-ere* o *-ire* y poné el final de la persona. *Parlare* da *parlo* "
   "(hablo), *parli* (hablás), *parla* (habla), *parliamo*, *parlate*, *parlano*."),
  "p": [("Dos finales son iguales en todos los verbos, y conviene fijarlos primero: *tu* termina "
    "siempre en *-i* y *noi*, siempre en *-iamo*. *Parli*, *vendi*, *dormi*; *parliamo*, "
    "*vendiamo*, *dormiamo*.")],
  "table": {"head": ["", "-are (parlare)", "-ere (vendere)", "-ire (dormire)", "-ire -isc (finire)"],
   "rows": [["io", "parlo", "vendo", "dormo", "finisco"],
    ["tu", "parli", "vendi", "dormi", "finisci"],
    ["lui/lei", "parla", "vende", "dorme", "finisce"],
    ["noi", "parliamo", "vendiamo", "dormiamo", "finiamo"],
    ["voi", "parlate", "vendete", "dormite", "finite"],
    ["loro", "parlano", "vendono", "dormono", "finiscono"]]},
  "ex": [["Parl*i* italiano?", "¿Hablás italiano?"],
   ["Legg*i* molto.", "Leés mucho."],
   ["Dorm*iamo* poco.", "Dormimos poco."],
   ["Parl*ano* inglese.", "Hablan inglés."]],
  "warn": ("En *loro* la fuerza no va donde la pondríamos nosotros. «Hablan» es *PAR-la-no*, no "
   "*par-LA-no*; «viven» es *A-bi-ta-no*."),
  "more": [("Los verbos con «se», como *alzarsi* (levantarse), se arman igual con una palabrita "
    "adelante: *mi alzo*, me levanto. Los ves en la semana 12.")]},

 {"h": "Los verbos en -isc-",
  "q": [{"prompt": "«No entiendo.»",
    "stem": "Non ___. (capire)",
    "answer": "capisco",
    "options": ["capisco", "capisce", "capiamo"],
    "why": "*Capire* agrega *-isc-* con *io*: *cap-isc-o*. *Capisce* es de él o ella; *capiamo*, de nosotros."},
   {"prompt": "«Terminamos a las seis.»",
    "stem": "___ alle sei. (finire)",
    "answer": "Finiamo",
    "options": ["Finiamo", "Finite", "Finiscono"],
    "why": "*Noi* es una de las dos personas que no llevan *-isc-*: *finiamo*."}],
  "r": ("Muchos verbos en *-ire* agregan *-isc-* en el medio: *capire* (entender) da *capisco*, "
   "*capisci*, *capisce*, *capiscono*. En *noi* y *voi* no lo agregan: *capiamo*, *capite*."),
  "p": [("Nada en el verbo te avisa que lo lleva, así que hay que aprender cuáles son. Los que más"
    " vas a usar son *finire* (terminar), *capire* (entender), *preferire*, *pulire* "
    "(limpiar) y *spedire* (mandar).")],
  "ex": [["Non cap*isco*.", "No entiendo."],
   ["Cap*iamo* tutto.", "Entendemos todo."],
   ["Prefer*isco* il tè.", "Prefiero el té."],
   ["Fin*iscono* alle sei.", "Terminan a las seis."]],
  "warn": "El sonido cambia con la vocal: *capisco* se lee «capísco», pero *capisci* se lee «capishi»."},

 {"h": "Cerchi, mangi: que suene igual",
  "q": [{"prompt": "Completá: «¿Qué buscás?»",
    "stem": "Cosa ___? (cercare)",
    "answer": "cerchi",
    "options": ["cerchi", "cerca", "cerco"],
    "why": "*Tu* termina en *-i*, y la *h* guarda el sonido «k». *Cerca* es de él o ella."},
   {"prompt": "Completá: «¿Comés pizza?»",
    "stem": "___ la pizza? (mangiare)",
    "answer": "Mangi",
    "options": ["Mangi", "Mangia", "Mangio"],
    "why": "*Tu* termina en *-i*, y la raíz ya trae una: queda una sola. *Mangia* es de él o ella."}],
  "r": ("El sonido del verbo no cambia de una persona a otra, y a veces para lograrlo hay que "
   "tocar la escritura. *Cercare* (buscar) da *cerco*, pero con *tu* lleva una *h*: "
   "*cerchi*. Sin ella se leería «cherchi»."),
  "p": ["Con los verbos en *-ciare* y *-giare* sobra una *i*: *mangiare* da *mangi*, no *mangii*."],
  "ex": [["Cosa cer*chi*?", "¿Qué buscás?"],
   ["Pa*ghi* tu?", "¿Pagás vos?"],
   ["Man*gi* la pizza?", "¿Comés pizza?"],
   ["Stud*i* molto.", "Estudiás mucho."]],
  "tip": "Hacemos lo mismo en castellano cuando «buscar» pasa a «busqué» y «pagar» a «pagué»."},

 {"h": "El sujeto se omite; Lei para usted",
  "q": [{"prompt": "A una señora, de usted",
    "stem": "Signora, Lei ___ di Roma?",
    "answer": "è",
    "options": ["è", "sei", "siete"],
    "why": "Con *Lei* el verbo va en tercera persona, como «usted es». *Sei* es para un *tu*."},
   {"prompt": "A un señor, de usted",
    "stem": "Signor Rossi, ___ parla spagnolo?",
    "answer": "Lei",
    "options": ["Lei", "Lui", "Voi"],
    "why": "*Lei* sirve para un hombre y para una mujer. *Lui* es «él», otra persona."}],
  "r": ("No hace falta decir *io* o *tu*, porque el final del verbo ya lo dice: *parlo italiano*."
   " Se ponen solo para comparar: *io lavoro, tu no*, yo trabajo, vos no."),
  "p": [("Para tratar de usted va *Lei*, con el verbo de «él» o «ella», igual que en castellano: "
    "*Lei parla italiano?*, ¿usted habla italiano? Sirve para un hombre y para una mujer.")],
  "ex": [["Parl*o* italiano.", "Hablo italiano."],
   ["*Io* lavoro, *tu* no.", "Yo trabajo, vos no."],
   ["*Lei* parla italiano?", "¿Usted habla italiano?"],
   ["Signora, *Lei è* di Roma?", "Señora, ¿usted es de Roma?"]],
  "warn": ("*Lei* también quiere decir «ella». Por el momento de la charla se sabe: si le estás "
   "hablando a la persona, es «usted»."),
  "more": [("Para unir frases ya te alcanzan *e* (y), *ma* (pero), *o* (o) y *perché* (porque): "
    "*dormono perché sono stanchi*, duermen porque están cansados.")]},
]},

6: {
"intro": ("Los verbos que más se usan son también los que más cambian: ser, tener, ir, poder, "
   "querer. Son unos quince y sostienen media conversación, así que vale la pena aprenderlos"
   " bien ahora. Y hay una buena noticia: donde nosotros decimos «puedo» y «duermo», el "
   "italiano no cambia la vocal."),
"parts": [
 {"h": "Los pilares, los modales y siete irregulares más", "blocks": [0, 1, 2, 6],
  "match": r"andare, d|de fare|modales|infinitivo|pregunta y la respuesta|de avere|tenere|salire",
  "ids": ["mj-06-14"], "prefix": ["t4it1-6-p", "t4it1-6-d"]},
 {"h": "Los diptongos, essere o stare, stare + gerundio", "blocks": [3, 4, 5],
  "match": r"stare|gerundio|essere|diptong",
  "ids": ["mj-06-%02d" % n for n in range(1, 14)]},
],
"blocks": [
 {"h": "Essere, avere, andare, stare",
  "r": ("Estos cuatro verbos no siguen ninguna regla, y son los que más vas a usar: *essere* "
   "(ser), *avere* (tener), *andare* (ir) y *stare* (estar de salud, quedarse)."),
  "p": [("Aprendelos de a uno y en voz alta, en orden: *vado, vai, va, andiamo, andate, vanno*. "
    "Sirve más que mirar la tabla."),
   "Fijate en *loro*: *hanno*, *vanno*, *stanno* terminan igual, con doble *n*."],
  "table": {"head": ["", "essere", "avere", "andare", "stare"],
   "rows": [["io", "sono", "ho", "vado", "sto"],
    ["tu", "sei", "hai", "vai", "stai"],
    ["lui/lei", "è", "ha", "va", "sta"],
    ["noi", "siamo", "abbiamo", "andiamo", "stiamo"],
    ["voi", "siete", "avete", "andate", "state"],
    ["loro", "sono", "hanno", "vanno", "stanno"]]},
  "ex": [["*Vado* a casa.", "Voy a casa."],
   ["Come *stai*?", "¿Cómo estás?"],
   ["*Hanno* due figli.", "Tienen dos hijos."],
   ["*Andiamo* al cinema?", "¿Vamos al cine?"]],
  "warn": ("Para invitar, *andiamo* funciona como nuestro «vamos»: *andiamo a mangiare?*, ¿vamos a "
   "comer? Pero no sirve para un plan. «Voy a comer con Ana mañana» es, en presente, *domani"
   " mangio con Anna*."),
  "more": [("Frases hechas: *andare d'accordo* (llevarse bien), *andare di moda* (estar de moda), "
    "*andare a trovare* (visitar a alguien: *domenica andiamo a trovare i nonni*); *stare di "
    "casa* (vivir: *dove stai di casa?*), *stare zitto* (callarse), *stare attento* (tener "
    "cuidado).")]},

 {"h": "Posso, voglio, devo: poder, querer, tener que",
  "q": [{"prompt": "«No sé cocinar.»",
    "stem": "Non ___ cucinare.",
    "answer": "so",
    "options": ["so", "posso", "conosco"],
    "why": ("Saber hacer algo es *sapere*: *so cucinare*. *Non posso cucinare* sería que algo te lo "
     "impide: no hay gas.")},
   {"prompt": "«Hoy no puedo salir: tengo que estudiar.»",
    "stem": "Oggi non ___ uscire: devo studiare.",
    "answer": "posso",
    "options": ["posso", "so", "conosco"],
    "why": "Salir sabés; hoy algo te lo impide: *posso*. *Non so uscire* sería que no sabés cómo se sale."}],
  "r": ("*Potere* (poder), *volere* (querer) y *dovere* (tener que) van seguidos del otro verbo "
   "sin cambiar: *posso entrare?*, ¿puedo pasar?; *devo lavorare*, tengo que trabajar."),
  "p": ["Dos verbos más que son muy irregulares y aparecen a cada rato: *sapere* (saber) y *fare* (hacer).",
   ("Cuidado con «saber» y «poder». Si aprendiste a hacerlo, es *sapere*: *so nuotare*, sé "
    "nadar. Si hoy algo te lo permite o te lo impide, es *potere*: *oggi non posso nuotare*, "
    "hoy no puedo nadar.")],
  "table": {"head": ["", "potere", "volere", "dovere", "sapere", "fare"],
   "rows": [["io", "posso", "voglio", "devo", "so", "faccio"],
    ["tu", "puoi", "vuoi", "devi", "sai", "fai"],
    ["lui/lei", "può", "vuole", "deve", "sa", "fa"],
    ["noi", "possiamo", "vogliamo", "dobbiamo", "sappiamo", "facciamo"],
    ["voi", "potete", "volete", "dovete", "sapete", "fate"],
    ["loro", "possono", "vogliono", "devono", "sanno", "fanno"]]},
  "ex": [["*Devo* lavorare.", "Tengo que trabajar."],
   ["*Vuoi* un caffè?", "¿Querés un café?"],
   ["*Posso* entrare?", "¿Puedo pasar?"],
   ["*So* nuotare, ma oggi non *posso*.", "Sé nadar, pero hoy no puedo."],
   ["Cosa *fai* stasera?", "¿Qué hacés esta noche?"]],
  "warn": "«Tengo que irme» es *devo andare*. *Dovere* ya trae el «que» adentro: no se agrega *che* ni *di*.",
  "more": [("*fare* arma muchas frases hechas: *fare colazione* (desayunar), *fare la doccia* "
    "(ducharse), *fare la spesa* (hacer las compras), *fare una passeggiata* (dar un paseo), "
    "*fare la fila* (hacer cola), *fare il pieno* (llenar el tanque), *fare attenzione* "
    "(prestar atención), *fa freddo / caldo* (hace frío / calor). Y el «que» que une frases "
    "es *che*: *so che hai ragione*."),
   ("Más con *fare*: *fare il bagno* (bañarse), *fare una domanda* (hacer una pregunta), "
    "*fare un giro* o *due passi* (dar una vuelta), *fare il biglietto* (sacar el boleto), "
    "*fare una foto*, *fare una telefonata*, *fare tardi* (quedarse hasta tarde), *fare lo "
    "spiritoso* (hacerse el gracioso).")]},

 {"h": "Seis irregulares más",
  "r": ("Otros seis que conviene saber: *venire* (venir), *uscire* (salir), *dire* (decir), "
   "*bere* (tomar, beber), *dare* (dar) y *rimanere* (quedarse)."),
  "p": [("No hace falta memorizar toda la tabla. Fijate en la forma de *io*, porque la de *loro* "
     "suele empezar igual: *esco*, *escono*; *dico*, *dicono*; *vengo*, *vengono*."),
    ("Las de *noi* y *voi* cambian menos, y muchas empiezan como el verbo del diccionario: de "
     "*venire* salen *veniamo* y *venite*, y de *uscire*, *usciamo* y *uscite*.")],
  "table": {"head": ["", "venire", "uscire", "dire", "bere", "dare", "rimanere"],
   "rows": [["io", "vengo", "esco", "dico", "bevo", "do", "rimango"],
    ["tu", "vieni", "esci", "dici", "bevi", "dai", "rimani"],
    ["lui/lei", "viene", "esce", "dice", "beve", "dà", "rimane"],
    ["noi", "veniamo", "usciamo", "diciamo", "beviamo", "diamo", "rimaniamo"],
    ["voi", "venite", "uscite", "dite", "bevete", "date", "rimanete"],
    ["loro", "vengono", "escono", "dicono", "bevono", "danno", "rimangono"]]},
  "ex": [["*Vieni* con noi?", "¿Venís con nosotros?"],
   ["Stasera *esco* con Anna.", "Esta noche salgo con Ana."],
   ["Cosa *dici*?", "¿Qué decís?"],
   ["*Rimango* a casa.", "Me quedo en casa."]],
  "more": [("Dos familias más: *proporre* (y *porre, comporre*): *propongo, proponi, propone, "
    "proponiamo, proponete, propongono*; *tradurre* (y *produrre, condurre*): raíz *traduc-*,"
    " *traduco, traduci… traducono*."),
   ("Con *dare*: *dare un esame* (rendir un examen), *dare fastidio* (molestar), *dare un "
    "passaggio* (alcanzar a alguien en auto), *dare retta* (hacer caso), *dare un'occhiata* "
    "(echar un vistazo), *dare del tu / del Lei* (tutear / tratar de usted).")]},

 {"h": "Posso, dormo: la vocal no se parte",
  "q": [{"prompt": "Completá: «No puedo venir.»",
    "stem": "Non ___ venire.",
    "answer": "posso",
    "options": ["posso", "può", "puoi"],
    "why": "En *io* la vocal queda entera: *posso*. El *uo* aparece en *puoi* y *può*."},
   {"prompt": "Completá: «¿Venís con nosotros?» (a un amigo)",
    "stem": "___ con noi?",
    "answer": "Vieni",
    "options": ["Vieni", "Viene", "Vengo"],
    "why": "Este verbo sí tiene su *ie*: *vieni*, *viene*. Con *tu* termina en *-i*."}],
  "r": ("En castellano «poder» se vuelve «puedo» y «dormir», «duermo». En italiano la vocal queda"
   " como está: *potere*, *posso*; *dormire*, *dormo*; *pensare*, *penso*."),
  "p": [("Es un error que sale solo, sin darse cuenta: «duermo» te tira a decir *duormo*. Si "
    "dudás, volvé al infinitivo y copiá su vocal.")],
  "ex": [["Non *posso* venire.", "No puedo venir."],
   ["*Dormo* poco.", "Duermo poco."],
   ["*Penso* di sì.", "Pienso que sí."],
   ["Quanto *costa*?", "¿Cuánto cuesta?"]],
  "warn": ("Unos pocos verbos sí la cambian: *puoi*, *può*, *vuoi*, *vuole*, *vieni*, *viene*. En "
    "*posso*, *voglio* y *vengo* queda entera. Hay muy pocos que la cambian también con "
    "*io*, como *muoio* (me muero).")},

 {"h": "Sono stanco, sto bene: ser o estar",
  "q": [{"prompt": "Completá: «Estoy cansado.»",
    "stem": "___ stanco.",
    "answer": "Sono",
    "options": ["Sono", "Sto", "Ho"],
    "why": "Un estado va con *essere*. *Stare* queda para *sto bene*, *sto male* y quedarse."},
   {"prompt": "Completá: «¿Cómo estás?»",
    "stem": "Come ___? — Bene, grazie.",
    "answer": "stai",
    "options": ["stai", "sei", "hai"],
    "why": "La salud va con *stare*. *Come sei?* pregunta cómo es alguien."}],
  "r": ("«Estar» es casi siempre *essere*. Cómo te sentís, dónde estás, cómo está algo: *sono "
   "stanco*, estoy cansado; *sono a Roma*, estoy en Roma; *la porta è aperta*, la puerta "
   "está abierta."),
  "p": [("*Stare* se guarda para dos cosas. La primera es la salud: *come stai?*, *sto bene*, *sto"
    " male*. La segunda es quedarse en un lugar: *stasera sto a casa*, esta noche me quedo en"
    " casa.")],
  "ex": [["Come *stai*?", "¿Cómo estás?"],
   ["Stasera *sto* a casa.", "Esta noche me quedo en casa."],
   ["*Sono* stanco.", "Estoy cansado."],
   ["*Sono* a Roma.", "Estoy en Roma."],
   ["La porta *è* aperta.", "La puerta está abierta."]],
  "warn": "*Sto stanco* es el error más común, porque «estoy» suena igual que *sto*. Es *sono stanco*.",
  "more": [("Frases hechas con *essere*: *essere al verde* (estar sin un peso), *essere in gamba* "
    "(ser un capo), *essere in vena* (estar de humor), *essere d'accordo* (estar de acuerdo).")]},

 {"h": "Sto leggendo: lo que pasa ahora",
  "q": [{"prompt": "Completá: «Estoy leyendo un libro.»",
    "stem": "Sto ___ un libro.",
    "answer": "leggendo",
    "options": ["leggendo", "letto", "leggere"],
    "why": "Los verbos en *-ere* hacen el gerundio en *-endo*: *leggendo*."},
   {"prompt": "Completá: «Esta noche salgo con Ana.»",
    "stem": "Stasera ___ con Anna.",
    "answer": "esco",
    "options": ["esco", "sto uscendo", "uscendo"],
    "why": "Un plan va en presente, *esco*. *Sto uscendo* es estar cruzando la puerta ahora."}],
  "r": ("Para algo que está pasando en este momento, *stare* y el verbo terminado en *-ando* o "
   "*-endo*, como en castellano: *sto leggendo*, estoy leyendo."),
  "p": ["Los verbos en *-are* hacen *-ando*: *parlando*. Todos los demás, *-endo*: *leggendo*, *dormendo*."],
  "ex": [["*Sto leggendo* un libro.", "Estoy leyendo un libro."],
   ["Cosa *stai facendo*?", "¿Qué estás haciendo?"],
   ["*Stiamo cenando*.", "Estamos cenando."]],
  "warn": ("En italiano se usa menos. Si no es algo de este mismo instante, va el presente: «estoy "
   "trabajando en Milán», de hace meses, es *lavoro a Milano*. Y un plan también: *stasera "
   "esco*, esta noche salgo."),
  "more": ["Los irregulares salen de la raíz larga: *fare → facendo*, *dire → dicendo*, *bere → bevendo*.",
   ("*stare per* + infinitivo = «estar por», a punto de: *sto per uscire* (estoy por salir), "
    "*il treno sta per partire*.")]},

 {"h": "tenere y salire",
  "q": [{"prompt": "Completá: «Tengo hambre.»",
    "stem": "___ fame.",
    "answer": "Ho",
    "options": ["Ho", "Tengo", "Sono"],
    "why": "Hambre, años o hijos van con *avere*. *Tenere* es sostener o guardar."},
   {"prompt": "Completá: «Subo al tercer piso.»",
    "stem": "___ al terzo piano.",
    "answer": "Salgo",
    "options": ["Salgo", "Esco", "Sale"],
    "why": "*Salgo* es «subo», aunque suene a «salgo». Salir es *uscire*: *esco*."}],
  "r": ("Dos verbos que se parecen a los nuestros y quieren decir otra cosa. *Tenere* es sostener"
   " o mantener: *tieni la porta aperta*. *Salire* es subir: *salgo al terzo piano*, subo al"
   " tercer piso."),
  "p": [("Los dos se arman como *venire*, con una *g* en *io* y *loro*: *tengo*, *tengono*; "
    "*salgo*, *salgono*.")],
  "table": {"head": ["", "tenere", "salire"],
   "rows": [["io", "tengo", "salgo"],
    ["tu", "tieni", "sali"],
    ["lui/lei", "tiene", "sale"],
    ["noi", "teniamo", "saliamo"],
    ["voi", "tenete", "salite"],
    ["loro", "tengono", "salgono"]]},
  "ex": [["*Tengo* il telefono in tasca.", "Llevo el teléfono en el bolsillo."],
   ["Lei *tiene* la porta aperta.", "Ella deja la puerta abierta."],
   ["*Salgo* al terzo piano.", "Subo al tercer piso."],
   ["I prezzi *salgono*.", "Los precios suben."]],
  "warn": ("Para lo que es tuyo, o para lo que sentís, va *avere*: *ho due figli*, *ho fame*. Y para"
   " «salir», *uscire*: *esco con gli amici*."),
  "more": [("Frases con *tenere*: *tenere a* (importarle a uno: *tengo alla mia famiglia*), *tenere "
    "d'occhio* (vigilar), *tenere conto di* (tener en cuenta). Y «tener que ver con» es "
    "*avere a che fare con*.")]},
]},

7: {
"intro": ("Con los números, las fechas y la hora ya podés arreglar un encuentro, pagar y tomar un "
   "tren. Casi todo funciona como en castellano. Lo que cambia son detalles chicos, siempre "
   "los mismos."),
"parts": [
 {"h": "Cardinales y ordinales", "blocks": [0, 1],
  "match": r"^(?!.*(hora|agenda|fecha|siglo)).*(número|ordinal|cifra)"},
 {"h": "Fechas, la hora, días y meses", "blocks": [2, 3, 4],
  "prefix": ["t4it1-7-"],
  "match": r"hora|agenda|fecha|siglo"},
],
"blocks": [
 {"h": "Ventidue, duemila: los números",
  "q": [{"prompt": "¿Cómo se escribe 2.000?",
    "answer": "duemila",
    "options": ["duemila", "due mille", "duecento"],
    "why": "En plural *mille* pasa a *mila*, y va pegado: *duemila*."},
   {"prompt": "¿Cómo se escribe 28?",
    "answer": "ventotto",
    "options": ["ventotto", "venti otto", "ottanta"],
    "why": "Va pegado, y *venti* pierde la *i* delante de *otto*."}],
  "r": ("Los números se escriben todos pegados, en una sola palabra: *ventidue* (22), "
   "*trentacinque* (35), *duecento* (200)."),
  "p": [("Con el uno y el ocho se cae la vocal de adelante, para no juntar dos: *venti* y *uno* "
    "dan *ventuno*; *venti* y *otto*, *ventotto*. El tres, al final, lleva tilde: *ventitré*."),
   "*Cento* no cambia: *trecento*. *Mille* sí, se vuelve *mila*: *duemila*, dos mil."],
  "table": {"head": ["", "", "", ""],
   "rows": [["1 uno", "11 undici", "21 ventuno", "100 cento"],
    ["2 due", "12 dodici", "22 ventidue", "200 duecento"],
    ["3 tre", "13 tredici", "23 ventitré", "1.000 mille"],
    ["4 quattro", "14 quattordici", "30 trenta", "2.000 duemila"],
    ["5 cinque", "15 quindici", "40 quaranta", "10.000 diecimila"],
    ["6 sei", "16 sedici", "50 cinquanta", "1.000.000 un milione"],
    ["7 sette", "17 diciassette", "60 sessanta", ""],
    ["8 otto", "18 diciotto", "70 settanta", ""],
    ["9 nove", "19 diciannove", "80 ottanta", ""],
    ["10 dieci", "20 venti", "90 novanta", ""]]},
  "ex": [["Ho *ventidue* anni.", "Tengo veintidós años."],
   ["*ventuno*, *ventotto*", "21, 28: cae la vocal de venti"],
   ["*trentatré*", "33: tilde en la é"],
   ["*duemila* euro", "dos mil euros"]],
  "warn": "*Milione* se escribe separado y lleva *di*, como «un millón de»: *due milioni di persone*.",
  "more": [("Delante de *anni*, las decenas pierden la vocal: *vent'anni, trent'anni*. *euro* no "
    "cambia: *dieci euro*. El porcentaje lleva artículo: *il dieci per cento*. «Por litro, "
    "por kilo» es *al litro, al chilo*: *venticinque euro al litro*. Los teléfonos se dicen "
    "de a una o dos cifras: *zero due, trentanove…*")]},

 {"h": "Primo, secondo, terzo: el orden",
  "r": ("Los diez primeros se aprenden de memoria: *primo, secondo, terzo, quarto, quinto, sesto,"
   " settimo, ottavo, nono, decimo*. Desde el once, sacale la vocal final al número y agregá"
   " *-esimo*: *undici*, *undicesimo*."),
  "p": [("Cambian como un adjetivo: *il primo giorno*, *la prima volta*, la primera vez. Van "
    "delante, como en castellano.")],
  "ex": [["il *primo* giorno", "el primer día"],
   ["la *terza* volta", "la tercera vez"],
   ["il *decimo* piano", "el décimo piso"],
   ["il *ventesimo* anniversario", "el vigésimo aniversario"]],
  "tip": ("Los números que terminan en *tre* y en *sei* no pierden la vocal: *ventitreesimo*, "
   "*ventiseiesimo*."),
  "more": [("Reyes y papas llevan ordinal, como en castellano: *Elisabetta II* se lee *seconda*. "
    "También los siglos: *il ventesimo secolo* (el siglo XX), *la Seconda Guerra Mondiale*, "
    "*il Terzo Mondo*.")]},

 {"h": "Il 5 maggio: las fechas",
  "q": [{"prompt": "Completá: «Hoy es 5 de mayo.»",
    "stem": "Oggi è ___.",
    "answer": "il 5 maggio",
    "options": ["il 5 maggio", "il 5 del maggio", "5 di maggio"],
    "why": "La fecha lleva *il* y no necesita *di* ni *del*."},
   {"prompt": "Completá: «En 2003.»",
    "stem": "___ 2003.",
    "answer": "Nel",
    "options": ["Nel", "In", "Nello"],
    "why": "El año lleva artículo: *in* + *il* = *nel 2003*."}],
  "r": "«El 5 de mayo» es *il 5 maggio*: el artículo, el número y el mes, sin «de».",
  "p": [("El artículo se pone también donde nosotros no lo decimos: «hoy es 5 de mayo» es *oggi è "
     "il 5 maggio*. Si delante va el día de la semana, podés decir *lunedì 5 maggio*, sin "
     "artículo. El primer día del mes es *il primo*: *il primo gennaio*. "),
    " El año lleva artículo: «en 2003» es *nel 2003*."],
  "table": {"head": ["Días (lunes → domingo)", "Meses (enero → diciembre)"],
   "rows": [["lunedì, martedì, mercoledì", "gennaio, febbraio, marzo, aprile"],
    ["giovedì, venerdì", "maggio, giugno, luglio, agosto"],
    ["sabato, domenica", "settembre, ottobre, novembre, dicembre"]]},
  "ex": [["Oggi è *il 5 maggio*.", "Hoy es el 5 de mayo."],
   ["*Il primo* gennaio.", "El primero de enero."],
   ["*Nel* 2003.", "En 2003."]],
  "more": [("Los siglos desde el XIII tienen otro nombre, muy usado en arte e historia: *il Duecento*"
    " (siglo XIII), *il Trecento* (XIV), *il Quattrocento* (XV)… *il Novecento* (XX). En una "
    "agenda alcanza el día: *giovedì quindici*, *il tre*.")]},

 {"h": "Sono le tre: la hora",
  "q": [{"prompt": "Completá: «El tren sale a la una.»",
    "stem": "Il treno parte ___.",
    "answer": "all'una",
    "options": ["all'una", "alle una", "a una"],
    "why": "La una es la única hora en singular: *all'una*. Las demás, *alle due*, *alle tre*."},
   {"prompt": "Completá: «Son las tres.»",
    "stem": "___ le tre.",
    "answer": "Sono",
    "options": ["Sono", "È", "Hanno"],
    "why": "Las horas van en plural. Solo *è l'una*, *è mezzogiorno* y *è mezzanotte*."}],
  "r": ("Se pregunta *che ore sono?* y se contesta en plural, como en castellano: *sono le tre*, "
   "son las tres. La una va en singular: *è l'una*."),
  "p": [("Los minutos se suman igual: *le otto e mezza*, las ocho y media; *le cinque meno un "
    "quarto*, las cinco menos cuarto."),
   "«A las» es *alle*: *il treno parte alle tre*. Con la una, *all'una*."],
  "ex": [["*Sono le* tre. / *È l'*una.", "Son las tres. / Es la una."],
   ["Sono le due *e un quarto*.", "Son las dos y cuarto."],
   ["Sono le otto *e mezza*.", "Son las ocho y media."],
   ["Sono le cinque *meno un quarto*.", "Son las cinco menos cuarto."],
   ["Il treno parte *alle* 14:30.", "El tren sale a las 14:30."]],
  "warn": "El mediodía y la medianoche van sin artículo: *è mezzogiorno*, *a mezzanotte*.",
  "tip": ("La parte del día se agrega después de la hora: *le otto di mattina*, las ocho de la "
    "mañana; *le tre del pomeriggio*, las tres de la tarde; *le nove di sera*, las nueve de "
    "la noche. «A eso de las seis» es *verso le sei*."),
  "more": [("También se pregunta *Che ora è?*: las dos valen. En trenes, cines y oficinas se usa el "
    "reloj de 24 horas mucho más que en el castellano rioplatense: *alle diciotto* (a las "
    "seis de la tarde). También se dice *le sette e quarantacinque*.")]},

 {"h": "Días, meses y estaciones",
  "q": [{"prompt": "Completá: «Los sábados voy al mar.»",
    "stem": "___ vado al mare.",
    "answer": "Il sabato",
    "options": ["Il sabato", "Sabato", "Questo sabato"],
    "why": "Con artículo son todos los sábados. *Sabato*, a secas, es el que viene."},
   {"prompt": "Completá: «Mi cumpleaños es en agosto.»",
    "stem": "Il mio compleanno è ___ agosto.",
    "answer": "ad",
    "options": ["ad", "nel", "per"],
    "why": "El mes va sin artículo, con *a* o *in*: *a maggio*, *in maggio*. Delante de otra *a*, *ad*."}],
  "r": ("Con los días, el artículo dice si es uno o si son todos. *Lunedì vado al cinema* es este"
   " lunes. *Il lunedì vado al cinema* es todos los lunes."),
  "p": [("Los meses van sin artículo, con *a* o con *in*, y las dos están bien: *a maggio*, *in "
    "maggio*, en mayo. Delante de vocal, *a* se vuelve *ad*: *ad agosto*."),
   ("Para las estaciones, lo más común es *d'estate* (en verano) y *d'inverno* (en invierno);"
    " con las otras dos, *in primavera* y *in autunno*.")],
  "ex": [["*Sabato* vado al mare.", "Este sábado voy al mar."],
   ["*Il sabato* vado al mare.", "Los sábados voy al mar."],
   ["Il mio compleanno è *a maggio*.", "Mi cumpleaños es en mayo."],
   ["*D'estate* fa caldo, *d'inverno* fa freddo.", "En verano hace calor, en invierno hace frío."],
   ["Quando è il tuo compleanno? — *Il tredici aprile*.", "¿Cuándo es tu cumpleaños? — El trece de abril."]],
  "tip": ("Las estaciones están dadas vuelta respecto de las nuestras: en Italia julio es verano y "
   "Navidad cae en invierno.")},
]},

8: {
"intro": ("Preguntar en italiano es fácil: la frase queda en el mismo orden y cambia solo la voz, "
   "igual que en castellano. Esta semana sumás las palabras para preguntar qué, dónde o "
   "cuándo, y la manera de pedir algo sin sonar brusco."),
"parts": [
 {"h": "Sí o no, los interrogativos y la preposición", "blocks": [0, 1, 2],
  "match": r"^(?!.*(sujeto al final|\bquale\b|qual è|\bquali\b)).*\S"},
 {"h": "che o quale, y el sujeto al final", "blocks": [3, 4],
  "match": r"sujeto|quale|qual"},
 {"h": "Pedir con cortesía", "blocks": [5],
  "ids": ["pr-08-%02d" % n for n in range(1, 13)],
  "match": r"^(?!)"},
],
"blocks": [
 {"h": "Parli italiano? Preguntar sí o no",
  "q": [{"prompt": "¿Cuál está bien? «¿Marco está en casa?»",
    "answer": "Marco è a casa?",
    "options": ["Marco è a casa?", "¿Marco è a casa?", "Sta Marco a casa?"],
    "why": "No lleva «¿» ni cambia el orden: alcanza con la entonación y el *?* del final."},
   {"prompt": "Completá: «Se van el lunes, ¿no?»",
    "stem": "Partono lunedì, ___?",
    "answer": "vero",
    "options": ["vero", "bene", "ancora"],
    "why": "Para pedir confirmación, *vero?* o *no?* al final."}],
  "r": ("Para preguntar algo que se contesta con sí o no, decís la misma frase subiendo la voz al"
   " final: *parli italiano*, hablás italiano; *parli italiano?*, ¿hablás italiano?"),
  "p": ["No hay que mover ni agregar nada. Al escribir va un solo signo, el del final.",
   ("Si querés que te confirmen algo, agregá *vero?* o *no?*, como nuestro «¿no?»: *partono "
    "lunedì, vero?*, se van el lunes, ¿no?")],
  "ex": [["Parli italiano. → *Parli italiano?*", "Hablás italiano. → ¿Hablás italiano?"],
   ["*Vieni con noi?*", "¿Venís con nosotros?"],
   ["*Hai fame?*", "¿Tenés hambre?"],
   ["*Non sei d'accordo?*", "¿No estás de acuerdo?"]],
  "more": [("Para responder, además de *sì* y *no*: *forse* (quizás), *boh!* (ni idea), *magari!* "
    "(¡ojalá!), *dai!* (¡dale!), *allora* (entonces), *mica* (para nada: *non è mica vero*), "
    "*beh* (bueno…), *già* (ah, cierto), *ormai* (ya, a esta altura). Vuelven en la semana "
    "18.")]},

 {"h": "Chi, che, dove, quando: las preguntas",
  "r": ("Las palabras para preguntar van al principio, como en castellano: *dove abiti?*, ¿dónde "
   "vivís?; *quando parti?*, ¿cuándo te vas?"),
  "p": ["«Qué» tiene tres formas y significan lo mismo: *che cosa fai?*, *che fai?*, *cosa fai?*",
   ("*Perché* sirve para preguntar y para contestar, «por qué» y «porque»: *perché non vieni?"
    " Perché sono stanco*. Si algo te sorprende, preguntá *come mai?*, ¿cómo es que…?")],
  "table": {"head": ["Palabra", "Sentido", "Ejemplo"],
   "rows": [["chi", "quién", "Chi è?"],
    ["che / che cosa / cosa", "qué", "Cosa fai?"],
    ["quale / quali", "cuál(es)", "Quale preferisci?"],
    ["quanto/a/i/e", "cuánto", "Quanti anni hai?"],
    ["come", "cómo", "Come stai?"],
    ["dove", "dónde", "Dove abiti?"],
    ["quando", "cuándo", "Quando parti?"],
    ["perché", "por qué / porque", "Perché non vieni?"],
    ["come mai", "cómo es que", "Come mai sei qui?"]]},
  "ex": [["*Perché* non vieni? — *Perché* sono stanco.", "¿Por qué no venís? — Porque estoy cansado."],
   ["*Quanti* anni hai?", "¿Cuántos años tenés?"],
   ["*Dove* abiti?", "¿Dónde vivís?"],
   ["*Come mai* sei qui?", "¿Cómo es que estás acá?"]],
  "more": [("Delante de *è*, *dove* y *come* se apostrofan: *dov'è?*, *com'è?* (¿qué tal es?). Para "
    "precisar se agrega *è che*: *quand'è che parti?* (¿cuándo es que te vas?), *dov'è che "
    "lavori?*. *quanto* + adjetivo pregunta la medida: *quanto è grande?* (¿qué tan grande "
    "es?)."),
   ("Dentro de otra frase, el interrogativo no cambia: *non so dove abita* (no sé dónde "
    "vive), *mi sai dire quando torna?*. Para «si», *se*: *non so se viene*.")]},

 {"h": "Di chi è? Con chi esci?",
  "r": ("Si la pregunta lleva «de», «con», «a», esa palabra va primero, igual que en castellano: "
   "*con chi esci?*, ¿con quién salís?; *di chi è questa borsa?*, ¿de quién es esta cartera?"),
  "p": ["Si sabés inglés, no copies su orden. En italiano nunca queda suelta al final."],
  "ex": [["*Di chi* è questa borsa?", "¿De quién es esta cartera?"],
   ["*Con chi* esci stasera?", "¿Con quién salís esta noche?"],
   ["*A che ora* comincia?", "¿A qué hora empieza?"],
   ["*Da dove* vieni?", "¿De dónde venís?"],
   ["*Di che cosa* parlate?", "¿De qué hablan?"]]},

 {"h": "Che libro, quale libro: qué o cuál",
  "q": [{"prompt": "Completá: «¿Cuál es el problema?»",
    "stem": "___ il problema?",
    "answer": "Qual è",
    "options": ["Qual è", "Qual'è", "Cos'è"],
    "why": "*Qual è* va sin apóstrofo: *qual* ya es una forma entera. *Cos'è?* pregunta «¿qué es?»."},
   {"prompt": "Completá: «¿Qué libro preferís, este o ese?»",
    "stem": "___ libro preferisci, questo o quello?",
    "answer": "Quale",
    "options": ["Quale", "Quali", "Chi"],
    "why": "Elegís entre dos que tenés adelante: *quale*. *Quali* es para varios libros."}],
  "r": ("*Che libro leggi?* es una pregunta abierta: puede ser cualquier libro. *Quale libro "
   "vuoi?* pide elegir entre los que están a la vista o los que ya nombraron."),
  "p": [("En castellano decimos «qué» para las dos cosas, así que pensá si la otra persona tiene "
    "que elegir. *Quale preferisci, questo o quello?*, ¿cuál preferís, este o ese?")],
  "ex": [["*Che* libro leggi?", "¿Qué (tipo de) libro leés?"],
   ["*Quale* libro preferisci, questo o quello?", "¿Qué libro preferís, este o ese?"],
   ["*Qual è* il problema?", "¿Cuál es el problema?"]],
  "warn": ("*Qual è* se escribe separado y sin apóstrofo: *qual è il problema?* Muchos italianos "
   "también se equivocan."),
  "more": [("Sin pregunta, *che* es también el relativo «que»: *gli ospiti che vengono* (los "
    "invitados que vienen), *una penna che funziona*. *chi* y *quale* siguen preguntando: "
    "*voglio sapere chi viene*, *non so quale penna funziona*.")]},

 {"h": "Dove abita Marco? El orden",
  "r": ("Si nombrás a la persona, va después del verbo, como en castellano: *dove abita Marco?*, "
   "¿dónde vive Marco?"),
  "p": ["Con *perché* también puede ir antes: *perché Marco non viene?*, ¿por qué no viene Marco?"],
  "ex": [["Dove abita *Marco*?", "¿Dónde vive Marco?"],
   ["Che cosa dice *il professore*?", "¿Qué dice el profesor?"],
   ["Quanto costano *queste scarpe*?", "¿Cuánto cuestan estos zapatos?"]]},

 {"h": "Pedir bien: mi scusi, scusa, per favore",
  "qq": [{"prompt": "En la calle, a una señora que no conocés",
    "answer": "Mi scusi, sa dov'è la stazione?",
    "options": ["Mi scusi, sa dov'è la stazione?", "Dov'è la stazione?", "Scusa, dov'è la stazione?"],
    "why": "A una desconocida se la trata de *Lei*: *mi scusi*, *sa*. *Scusa* es para un *tu*."}],
  "r": ("Para pedirle algo a alguien, primero abrí con una disculpa. A un desconocido, *mi "
   "scusi*; a un amigo, *scusa*. Después preguntá: *mi scusi, sa dov'è la stazione?*, "
   "disculpe, ¿sabe dónde está la estación?"),
  "p": [("Pedir con una pregunta suena mejor que dar una orden: *può ripetere, per favore?*, "
    "¿puede repetir, por favor?"),
   ("*Per caso* deja la puerta abierta para que te digan que no: *per caso hai una penna?*, "
    "¿no tendrás una lapicera?")],
  "ex": [["*Mi scusi*, *sa* dov'è la stazione?", "Disculpe, ¿sabe dónde está la estación?"],
   ["*Scusa*, *per caso* hai una penna?", "Perdón, ¿no tendrás una lapicera?"],
   ["*Può* ripetere, *per favore*?", "¿Puede repetir, por favor?"],
   ["*Un attimo*, *per favore*.", "Un momento, por favor."]],
  "warn": ("En el bar, *voglio un caffè* suena a orden. Alcanza con *un caffè, per favore*, que es "
   "lo que dice todo el mundo."),
  "more": [("Tres fórmulas que vas a oír desde el primer día y que se aprenden enteras: *senta!* "
    "(¡oiga!, para llamar la atención), *volevo chiedere* (quería preguntar) y *vorrei* "
    "(quisiera). Su gramática llega en las semanas 12, 15 y 20."),
   ("Pasarse también es un error: tres disculpas seguidas y dos *per favore* suenan a súplica"
    " o a burla. Una fórmula al principio alcanza.")]},
]},

9: {
"intro": ("Palabras como «a», «en», «de» son las que menos se pueden traducir una por una. «Vivo "
   "**en** Roma» es *vivo a Roma*, y «voy **a** Italia» es *vado in Italia*. Esta semana ves"
   " cuándo va cada una, empezando por las que más usás."),
"parts": [
 {"h": "Las simples: a o in (y da para ir a lo de alguien)", "blocks": [0, 1, 5, 6],
  "match": r"Vado|Ci vediamo|a o in|a, in, da|\(a, in, da, di\)|a o di|in con el verbo",
  "ids": ["mj-09-%02d" % n for n in range(1, 11)], "prefix": ["t4it1-9-r"]},
 {"h": "da: origen, agente, «desde hace»", "blocks": [2, 3, 7],
  "match": r"Completá con da|desde|Desde cuándo|presente \+ da|da \+|hace .* que|da quanto|\bda\b",
  "ids": ["mj-09-%02d" % n for n in range(11, 15)], "prefix": ["gr4-9-ti-"]},
 {"h": "Repaso: del, della, dei (partitivo)", "blocks": [8],
  "match": r"partitiv", "prefix": ["gr2-9-pa-"]},
 {"h": "Verbos con su preposición", "blocks": [4],
  "match": r"verbo|expresión|su, in, per"},
],
"blocks": [
 {"h": "Di, a, da, in, con, su, per, tra",
  "r": ("Son ocho y conviene conocerlas todas juntas antes de mirarlas de cerca: *di* (de), *a* "
   "(a), *da* (desde), *in* (en), *con* (con), *su* (sobre), *per* (para, por) y *tra* "
   "(entre)."),
  "p": [("Esa traducción es solo un punto de partida, porque cada una tiene más de un uso. "
    "Aprendelas dentro de una frase: *torno tra un'ora*, vuelvo dentro de una hora."),
   "*Tra* y *fra* son la misma palabra. Se elige la que suene mejor."],
  "table": {"head": ["Prep.", "Valores principales", "Ejemplo"],
   "rows": [["di",
     "de: posesión, materia, origen, contenido",
     "il libro di Marco; di lana; sono di Roma; un bicchiere di vino"],
    ["a", "a, en: ciudad, hora, a quién", "vado a Roma; alle otto; scrivo a Luca"],
    ["da", "desde, de; en lo de; por (agente); para (uso); desde hace", "vengo da Milano; vado da Anna; occhiali da sole"],
    ["in", "en: lugares, países, transporte", "in Italia; in banca; in treno"],
    ["con", "con: compañía, instrumento", "esco con Anna; scrivo con la penna"],
    ["su", "sobre, en; acerca de", "sul tavolo; su Internet; un libro su Dante"],
    ["per", "para, por: destino, finalidad, causa, duración", "parto per Roma; per te; per lavoro; per due ore"],
    ["tra / fra", "entre; dentro de (tiempo o distancia)", "tra amici; torno tra un'ora; fra due chilometri"]]},
  "ex": [["il libro *di* Marco", "el libro de Marco"],
   ["Vado *a* Roma *in* treno.", "Voy a Roma en tren."],
   ["Esco *con* Anna.", "Salgo con Ana."],
   ["Torno *tra* un'ora.", "Vuelvo dentro de una hora."]],
  "more": [("Otras, sin artículo pegado: *senza* (sin), *verso* (hacia; a eso de: *verso le sei*), "
    "*dopo* (después de: *dopo cena*), *dentro* (dentro de), *dietro* (detrás de), *fuori* "
    "(fuera de: *fuori città*). Con un pronombre, algunas suman *di*: *senza di te*, *dietro "
    "di me*, *verso di lui*.")]},

 {"h": "A Roma, in Italia: a o in",
  "q": [{"prompt": "Completá: «Vivo en Roma.»",
    "stem": "Vivo ___ Roma.",
    "answer": "a",
    "options": ["a", "in", "di"],
    "why": "Con ciudades va *a*, también donde decimos «en». *In* es para países y regiones."},
   {"prompt": "Completá: «Voy a Francia.»",
    "stem": "Vado ___ Francia.",
    "answer": "in",
    "options": ["in", "a", "per"],
    "why": "Con países va *in*, también donde decimos «a». *A* es para ciudades."}],
  "r": ("Con una ciudad va *a*, y con un país o una región, *in*. No importa si vas o si estás: "
   "*vivo a Roma* y *vado a Roma*; *vivo in Italia* y *vado in Italia*."),
  "p": [("En castellano miramos otra cosa: «voy **a**», «estoy **en**». En italiano mirá el lugar "
    "y olvidate del verbo."),
   ("Los lugares de todos los días hay que aprenderlos con la suya. Con *in*: *in banca*, *in"
    " centro*, *in ufficio*, *in farmacia*. Con *a*: *a casa*, *a scuola*, *a teatro*, *al "
    "cinema*, *al mare*.")],
  "ex": [["Vivo *a* Bologna, *in* Italia.", "Vivo en Bolonia, en Italia."],
   ["Vado *in* Francia in macchina.", "Voy a Francia en auto."],
   ["Sono *in* ufficio fino alle sei.", "Estoy en la oficina hasta las seis."],
   ["Stasera vado *al* cinema.", "Esta noche voy al cine."]],
  "warn": ("Algunas islas van con *a*, como las ciudades, también cuando son un país: *a Cuba*, *a "
    "Malta*. Otras van con *in*: *in Irlanda*, *in Islanda*."),
  "more": [("Más con *in*: *in biblioteca, in piscina, in trattoria, in campagna, in periferia*, y el"
    " transporte: *in treno, in aereo, in macchina* (pero *con la macchina*, con artículo). "
    "Más con *a*: *allo zoo, al supermercato, alla fermata, all'angolo, a destra, all'ultimo "
    "piano, al telefono, alla televisione*. Las islas chicas van con *a* (*a Capri*), las "
    "grandes con *in* (*in Sicilia*). Meses y fiestas: *a dicembre, a Natale*.")]},

 {"h": "Da: desde, y a lo de alguien",
  "q": [{"prompt": "Completá: «Esta noche ceno en lo de Ana.»",
    "stem": "Stasera ceno ___ Anna.",
    "answer": "da",
    "options": ["da", "a", "in"],
    "why": "A lo de una persona, o en lo de ella, es *da*: *ceno da Anna*, *vado da Marco*."},
   {"prompt": "Completá: «los anteojos de sol»",
    "stem": "gli occhiali ___ sole",
    "answer": "da",
    "options": ["da", "di", "per"],
    "why": "Para qué sirve algo va con *da*. *Di* dice de qué está hecho o de quién es."}],
  "r": ("*Da* dice de dónde venís: *vengo da Napoli*, vengo de Nápoles. Y también sirve para ir a"
   " ver a una persona: *vado da Marco*, voy a lo de Marco; *vado dal medico*, voy al "
   "médico."),
  "p": [("Con una cosa, dice para qué se usa: *occhiali da sole*, anteojos de sol; *qualcosa da "
    "bere*, algo para tomar."),
   ("Hay otros dos usos que vas a reconocer al leer: quién hizo algo, *scritto da Calvino* "
    "(escrito por Calvino), y desde cuándo, que ves en la pantalla siguiente.")],
  "ex": [["Vengo *da* Napoli.", "Vengo de Nápoles."],
   ["Vado *dal* medico.", "Voy al médico."],
   ["Stasera ceno *da* Anna.", "Esta noche ceno en lo de Ana."],
   ["gli occhiali *da* sole", "los anteojos de sol"]],
  "warn": ("Si el lugar es una persona, no va *a*: *ceno da Anna*, ceno en lo de Ana. *Al medico* se"
   " oye, pero lo correcto es *dal medico*."),
  "more": [("*da* + infinitivo = «para» o «que»: *qualcosa da bere* (algo para tomar), *compiti da "
    "fare* (tarea para hacer). También el paso: *non guardare dalla finestra* (por la "
    "ventana). Y ojo: *un bicchiere di vino* está lleno de vino; *un bicchiere da vino* es el"
    " vaso para vino."),
   ("Ese *da* dice para qué sirve la cosa. Para qué hacés algo va con *per*: *studio per "
    "lavorare a Roma*, *esco per prendere il treno*.")]},

 {"h": "Studio da due anni: desde hace",
  "q": [{"prompt": "Completá: «Estudio italiano desde hace dos años.»",
    "stem": "Studio italiano ___ due anni.",
    "answer": "da",
    "options": ["da", "fa", "in"],
    "why": "Lo que sigue va en presente con *da*. *Fa* va detrás, y es para lo que ya pasó."},
   {"prompt": "Completá: «¡Hace una hora que te espero!»",
    "stem": "Ti aspetto ___ un'ora!",
    "answer": "da",
    "options": ["da", "fa", "a"],
    "why": "La espera no terminó: presente con *da*. Ese «hace… que» no se traduce con *fa*."}],
  "r": ("Para decir desde hace cuánto hacés algo, va el verbo en presente y *da* con el tiempo: "
   "*studio italiano da due anni*, estudio italiano desde hace dos años."),
  "p": ["Va en presente porque todavía lo estás haciendo. También en castellano: «estudio», no «estudié»."],
  "ex": [["*Abito* qui *da* cinque anni.", "Vivo acá desde hace cinco años."],
   ["Ti *aspetto da* un'ora!", "¡Hace una hora que te espero!"],
   ["*Studio* italiano *da* due anni.", "Estudio italiano desde hace dos años."]],
  "warn": ("«Hace dos años que estudio» se dice igual: *studio da due anni*. La palabra *fa* es para"
   " lo que ya terminó: *due anni fa*, hace dos años.")},

 {"h": "Penso a te: verbos que piden otra palabra",
  "q": [{"prompt": "Completá: «Espero a Marco.»",
    "stem": "Aspetto ___.",
    "answer": "Marco",
    "options": ["Marco", "a Marco", "per Marco"],
    "why": "*Aspettare* va sin preposición, también con personas."},
   {"prompt": "Completá: «Pienso en vos.»",
    "stem": "Penso ___ te.",
    "answer": "a",
    "options": ["a", "in", "su"],
    "why": "*Pensare* pide *a*: *penso a te*. *In* es calco de «pensar en»."}],
  "r": ("Algunos verbos llevan una palabra distinta de la nuestra: «pienso **en** vos» es *penso "
   "**a** te*, y «me subo **al** tren», *salgo **sul** treno*. Se aprenden enteros, como si "
   "fueran una sola pieza."),
  "p": [("Otros no llevan nada, aunque nosotros pongamos una «a»: «espero **a** Marco» es *aspetto"
    " Marco*; «escucho **a** Ana», *ascolto Anna*.")],
  "ex": [["*Penso a* te.", "Pienso en vos."],
   ["*Salgo sul* treno.", "Me subo al tren."],
   ["*Dipende da* te.", "Depende de vos."],
   ["*Finisco di* lavorare alle sei.", "Termino de trabajar a las seis."]],
  "more": [("Otros de todos los días: *credere a / in* (creer en), *entrare in* (entrar a), "
    "*cominciare a* (empezar a), *sognare di* + infinitivo (soñar con hacer algo), "
    "*innamorarsi di* (enamorarse de), *sposarsi con* (casarse con), *decidere di* (decidir),"
    " *riuscire a* (lograr), *contare su* (contar con), *dimenticarsi di* (olvidarse de), "
    "*partecipare a* (participar en)."),
   ("Los adjetivos también: *pieno di* (lleno de), *contento di*, *bravo a / in* (bueno en: "
    "*bravo a scuola*, *bravo in italiano*), *interessato a*, *deciso a* (decidido a), "
    "*gentile con* (amable con), *ansioso di* (ansioso por), *disposto a*, *portato / negato "
    "per* (con o sin talento para), *costituito da* (formado por). Sin preposición: "
    "*preferire*, *volere*, *dovere* + infinitivo.")]},

 {"h": "In treno, a piedi: cómo viajás",
  "q": [{"prompt": "Completá: «Voy al trabajo en tren.»",
    "stem": "Vado al lavoro ___ treno.",
    "answer": "in",
    "options": ["in", "nel", "a"],
    "why": "El medio en general va con *in*, sin artículo. *Nel treno* es adentro del vagón."},
   {"prompt": "Completá: «Volvemos a pie.»",
    "stem": "Torniamo ___.",
    "answer": "a piedi",
    "options": ["a piedi", "in piedi", "con i piedi"],
    "why": "*A piedi* es caminando. *In piedi* es estar parado."}],
  "r": ("Para decir en qué viajás va *in*, sin artículo: *in treno*, *in macchina*, *in autobus*."
   " Caminando es *a piedi*."),
  "p": [("Si hablás de uno en particular, va *con* y el artículo: *arrivo con il treno delle "
    "nove*, llego en el tren de las nueve.")],
  "ex": [["Vado al lavoro *in* autobus.", "Voy al trabajo en colectivo."],
   ["Torniamo *a piedi*.", "Volvemos a pie."],
   ["Arrivo *con il* treno delle nove.", "Llego en el tren de las nueve."]],
  "warn": "*Nel treno* quiere decir adentro del vagón. Y *in piedi* no es «a pie»: es «parado»."},

 {"h": "Al mare, dalla stazione, nel centro",
  "q": [{"prompt": "Completá: «Trabajo en el banco de via Roma.»",
    "stem": "Lavoro ___ banca di via Roma.",
    "answer": "nella",
    "options": ["nella", "in", "sulla"],
    "why": "Es un banco en concreto: vuelve el artículo, *in* + *la* = *nella*. A secas, *in banca*."},
   {"prompt": "Completá: «El tren sale de la estación.»",
    "stem": "Il treno parte ___ stazione.",
    "answer": "dalla",
    "options": ["dalla", "della", "nella"],
    "why": "El punto de partida es *da*: *da* + *la* = *dalla*. *Della* es de quién o de qué es algo."}],
  "r": ("En la semana 3 viste que *a, da, in, su* se pegan al artículo. Con los lugares los vas a"
   " usar todo el tiempo: *vado al mare*, voy a la playa; *vengo dalla stazione*, vengo de "
   "la estación."),
  "p": [("A veces el artículo aparece solo cuando aclarás cuál es. *Lavoro in banca* es «trabajo "
    "en un banco». *Lavoro nella banca di via Roma* es ese banco y no otro.")],
  "table": {"head": ["", "il", "lo", "la", "l'", "i", "gli", "le"],
   "rows": [["a", "al", "allo", "alla", "all'", "ai", "agli", "alle"],
    ["da", "dal", "dallo", "dalla", "dall'", "dai", "dagli", "dalle"],
    ["in", "nel", "nello", "nella", "nell'", "nei", "negli", "nelle"],
    ["su", "sul", "sullo", "sulla", "sull'", "sui", "sugli", "sulle"]]},
  "ex": [["Vado *al* mare.", "Voy a la playa."],
   ["Il treno parte *dalla* stazione.", "El tren sale de la estación."],
   ["Abito *nel* centro di Torino.", "Vivo en el centro de Turín."],
   ["Vengo *dall'*aeroporto.", "Vengo del aeropuerto."]]},

 {"h": "Per tre giorni, da tre giorni, tra tre giorni",
  "q": [{"prompt": "«Termino el viernes, a más tardar.»",
    "stem": "Finisco ___ venerdì.",
    "answer": "entro",
    "options": ["entro", "tra", "per"],
    "why": "*Entro* pone el límite: hasta ese día como máximo. *Tra* dice cuánto falta para algo."},
   {"prompt": "«Estudio italiano desde hace dos años (y sigo).»",
    "stem": "Studio italiano ___ due anni.",
    "answer": "da",
    "options": ["da", "fa", "per"],
    "why": "Lo que empezó y sigue va en presente con *da*. *Fa* es para lo que ya pasó: *due anni fa*."}],
  "r": ("«Me quedo tres días» dice cuánto dura, y va *per*: *resto per tre giorni*. «Estoy acá "
    "desde hace tres días» empezó antes y sigue, y va *da*: *sono qui da tre giorni*. «Me "
    "voy dentro de tres días» todavía no pasó, y va *tra*: *parto tra tre giorni*."),
  "p": ["Si ya pasó y terminó, va *fa*, y se pone detrás del tiempo: *tre giorni fa*, hace tres días.",
    "Si querés decir «a más tardar», va *entro*: *finisco entro venerdì*, termino el viernes a más tardar."],
  "table": {"head": ["Prep.", "Sentido", "Ejemplo"],
   "rows": [["per", "dura un tiempo", "Resto qui per tre giorni."],
    ["da", "empezó y sigue", "Abito qui da tre anni."],
    ["tra / fra", "a partir de ahora", "Parto tra tre giorni."],
    ["fa (va detrás)", "hace, mirando al pasado", "Sono arrivato due anni fa."],
    ["entro", "a más tardar", "Finisco entro venerdì."]]},
  "ex": [["Resto a Roma *per* una settimana.", "Me quedo en Roma una semana."],
   ["*Da* quanto tempo studi italiano?", "¿Desde hace cuánto estudiás italiano?"],
   ["*Da* quando lavori qui?", "¿Desde cuándo trabajás acá?"],
   ["Il film comincia *tra* dieci minuti.", "La película empieza dentro de diez minutos."]],
  "tip": ("Hay dos maneras de preguntar. *Da quanto tempo?* espera una cantidad, y se contesta *da "
    "due anni*. *Da quando?* espera una fecha, y se contesta *da marzo*.")},

 {"h": "Del pane, delle uova: repaso",
  "q": [{"prompt": "Completá",
    "stem": "Al mercato compro ___ uova.",
    "answer": "delle",
    "options": ["delle", "dei", "degli"],
    "why": "*Uova* es femenino plural: *di* + *le* = *delle*."},
   {"prompt": "Completá",
    "stem": "In classe ci sono ___ studenti.",
    "answer": "degli",
    "options": ["degli", "dei", "delle"],
    "why": "*Studenti* empieza con *s* + consonante: *gli studenti*, y *di* + *gli* = *degli*."}],
  "r": ("Cuando no decís cuánto, va *di* pegada al artículo: *compro del pane*, compro pan; "
   "*compro delle uova*, compro huevos."),
  "p": [("La forma sale del artículo de la palabra. *Gli studenti* lleva *gli*, entonces *degli "
    "studenti*; *le uova* lleva *le*, entonces *delle uova*.")],
  "table": {"head": ["Artículo", "Partitivo", "Ejemplo"],
   "rows": [["il", "del", "del pane"],
    ["lo", "dello", "dello zucchero"],
    ["la", "della", "della frutta"],
    ["l'", "dell'", "dell'acqua"],
    ["i", "dei", "dei biscotti"],
    ["gli", "degli", "degli amici, degli studenti"],
    ["le", "delle", "delle uova"]]},
  "ex": [["Compro *del* pane e *delle* uova.", "Compro pan y huevos."],
   ["Ci sono *degli* studenti in classe.", "Hay unos estudiantes en el aula."],
   ["Vuoi *dell'*acqua?", "¿Querés agua?"]],
  "warn": ("Si no hay o no tenés, no se pone: *non ho pane*. Y detrás de *ho bisogno di* tampoco: "
   "*ho bisogno di pane*, necesito pan.")},
]},

10: {
"intro": (("Esta semana aprendés a no repetir los nombres: «la llamo», «le escribo», «voy con ella»."
   " Son palabras de dos letras que aparecen en casi todas las frases. En castellano ya las "
   "usás bien; en italiano cambia cuál va con cada verbo.")),
# Tanda 4: tres tramos de producción, como los manuales.  1) directos y sin
# «a» personal (vedere, conoscere, aspettare, chiamare, aiutare); 2)
# indirectos (telefonare, scrivere, dire, dare, rispondere) y, al final, el
# contraste; 3) dónde va el pronombre y los tónicos.
"parts": [
 {"h": "Directos: lo, la, li, le, sin leísmo ni «a» personal", "blocks": [0, 2],
  "prefix": ["t4it1-10-d"],
  "ids": ["g2-gd-40", "g2-ct-03", "t4it1-10-o03", "t4it1-10-o04", "t4it1-10-o05"],
  "match": r"^(?!.*(posición|ubicando|después del verbo|preposición|sé, lui, lei|Enfatizá|Da lo mismo|indirec|persona indicada|«vos», «usted»|formal o plural|Una mano|convencer|obligar|contestar)).*(sujeto|objeto directo|sustantivo por el pronombre|pronombre de objet|conosc|aspett|ascolt|vedo|vede)"},
 {"h": "Indirectos: gli, le, y el contraste con los directos", "blocks": [1],
  "prefix": ["t4it1-10-i", "t4it1-10-o01", "t4it1-10-o02"],
  "match": r"^(?!.*(posición|ubicando|después del verbo|sé, lui, lei|Enfatizá|Da lo mismo)).*\S"},
 {"h": "Dónde va, y qué va detrás de «con»", "blocks": [3],
  "prefix": ["t4it1-10-x"],
  "match": r"posición|después del verbo"},
],
"blocks": [
 {"h": "Mi y me, ti y te",
  "q": [{"prompt": "Completá: «¿Venís conmigo?»",
    "stem": "Vieni con ___?",
    "answer": "me",
    "options": ["me", "mi", "io"],
    "why": "Está detrás de *con*, así que va *me*. *Mi* solo aparece con un verbo: *mi chiami*, me llamás."},
   {"prompt": "Completá: «Te llamo esta noche.»",
    "stem": "___ chiamo stasera.",
    "answer": "Ti",
    "options": ["Ti", "Te", "Tu"],
    "why": ("Está con el verbo *chiamo*, así que va *ti*. *Te* iría detrás de *con* o *per*, y *tu* "
     "es el que hace la acción.")}],
  "r": ("«Me» y «te» se dicen de dos maneras. Con un verbo son *mi* y *ti*: *ti chiamo*, te "
   "llamo. Detrás de *con, per, a, da* son *me* y *te*: *con te*, con vos."),
  "p": [("Nosotros también cambiamos la palabra: decimos «**me** llama», pero «para **mí**». Lo "
    "que confunde es que las vocales están al revés: nuestro «me» es *mi*, y nuestro «mí» es "
    "*me*."),
   ("Con las demás personas, detrás de *con, per, a, da* va la misma palabra que usás como "
    "sujeto: *con lui* (con él), *con lei* (con ella), *con noi*, *con voi*, *con loro*.")],
  "table": {"head": ["Persona", "Con un verbo", "Detrás de con, per, a"],
   "rows": [["io", "*mi* chiama (me llama)", "con *me* (conmigo)"],
    ["tu", "*ti* chiama (te llama)", "con *te* (con vos)"],
    ["noi", "*ci* chiama (nos llama)", "con *noi* (con nosotros)"],
    ["voi", "*vi* chiama (los llama a ustedes)", "con *voi* (con ustedes)"]]},
  "ex": [["*Ti* chiamo stasera.", "Te llamo esta noche."],
   ["Vieni con *me*?", "¿Venís conmigo?"],
   ["Questo caffè è per *te*.", "Este café es para vos."],
   ["*Ci* aspettano al bar.", "Nos esperan en el bar."]],
  "warn": ("«Conmigo» es una sola palabra; en italiano son dos: *con me*. Y «para mí» es *per me*. "
   "*Per mi* y *con ti* no existen."),
  "more": ["*Secondo me* quiere decir «para mí», «en mi opinión». *Vieni da me?* es «¿venís a casa?».",
   ("Cuando alguien piensa o habla de sí mismo, la palabra es *sé*: *pensa solo a sé*, piensa"
    " solo en sí mismo. Con *stesso* se refuerza, como «mismo» en castellano: *l'ho fatto io "
    "stesso*, lo hice yo mismo.")]},

 {"h": "¿La veo o le hablo? Lo, la contra gli, le",
  "q": [{"prompt": "Reemplazá a Marco.",
    "stem": "Telefono a Marco → ___ telefono.",
    "answer": "Gli",
    "options": ["Gli", "Lo", "Le"],
    "why": ("La frase tiene *a*: *telefono **a** Marco*. Con *a* y un varón va *gli*. *Le* sería si "
     "llamaras a Ana.")},
   {"prompt": "Reemplazá a Anna.",
    "stem": "Vedo Anna → ___ vedo.",
    "answer": "La",
    "options": ["La", "Le", "Gli"],
    "why": "La frase no tiene *a*: *vedo Anna*. Entonces es *la*, «la veo». *Le vedo* sería «las veo»."}],
  "r": ("«La veo» y «le escribo» usan palabras distintas, y en italiano también. «Le» es *gli* si"
   " es a él y *le* si es a ella: *scrivo a Marco* → *gli scrivo*; *scrivo ad Anna* → *le "
   "scrivo*."),
  "p": [("Para saber cuál va, armá primero la frase **en italiano** con el nombre. ¿Quedó una *a* "
    "delante de la persona? *Telefono **a** Marco* la tiene: *gli telefono*. *Chiamo Marco* "
    "no la tiene: *lo chiamo*."),
   ("La duda existe solo con él, ella, ellos y usted. *Mi, ti, ci, vi* sirven para los dos "
    "casos: *ti vedo*, te veo; *ti scrivo*, te escribo.")],
  "table": {"head": ["Persona", "Sin a: vedo Anna", "Con a: scrivo ad Anna"],
   "rows": [["a él", "lo vedo", "gli scrivo"],
    ["a ella", "la vedo", "le scrivo"],
    ["a ellos", "li vedo", "gli scrivo"],
    ["a ellas", "le vedo", "gli scrivo"],
    ["a usted", "La vedo", "Le scrivo"]]},
  "ex": [["Vedo *la* nonna. → *La* vedo.", "Veo a la abuela. → La veo."],
   ["Scrivo *alla* nonna. → *Le* scrivo.", "Le escribo a la abuela. → Le escribo."],
   ["Chiamo Marco. → *Lo* chiamo.", "Llamo a Marco. → Lo llamo."],
   ["Telefono *a* Marco. → *Gli* telefono.", "Llamo por teléfono a Marco. → Lo llamo por teléfono."],
   ["Rispondo *ai* miei amici. → *Gli* rispondo.", "Les contesto a mis amigos. → Les contesto."]],
  "warn": ("No te guíes por nuestra «a». Decimos «veo **a** Ana» y «le escribo **a** Ana», las dos "
   "con «a». En italiano, *vedo Anna* no la lleva y *scrivo ad Anna* sí."),
  "tip": ("Casi todos los verbos van como en castellano. Cuatro muy usados no: *ringraziare* y "
    "*pagare* a alguien van sin *a* (*la ringrazio*, le agradezco). *Telefonare* y *voler "
    "bene* van con *a* (*le voglio bene*, la quiero)."),
  "more": [("Para «les» también vas a ver *loro*, detrás del verbo: *rispondo loro*. Es de textos "
    "formales. Al hablar se usa *gli* para todos."),
   ("*Lo* también reemplaza una idea entera: *lo so*, lo sé. Y con el verbo *avere* aparece "
    "una palabra más: «¿Tenés la llave? Sí, la tengo» es *Hai la chiave? Sì, ce l'ho*. Por "
    "ahora aprendé *ce l'ho* entero.")]},

 {"h": "Lo vedo, la vedo: lo, la, los, las",
  "q": [{"prompt": "¿Cuál está bien? «Lo veo» (a Marco).",
    "answer": "Lo vedo.",
    "options": ["Lo vedo.", "Le vedo.", "Gli vedo."],
    "why": ("«Lo» es *lo*. *Le vedo* sería «las veo». *Gli* es «le», como en «le escribo», y con "
     "*vedere* no va.")},
   {"prompt": "¿Cuál está bien? «Veo a Marco.»",
    "answer": "Vedo Marco.",
    "options": ["Vedo Marco.", "Vedo a Marco.", "Vedo di Marco."],
    "why": ("La «a» que ponemos delante de las personas no pasa al italiano: *vedo Marco*, igual que "
     "*vedo il film*.")}],
  "r": ("«Lo, la, los, las» son *lo, la, li, le*. Sirven para personas y para cosas: *vedo il "
   "film* → *lo vedo*, lo veo; *vedo Anna* → *la vedo*, la veo."),
  "p": [("Mirá el género de la palabra italiana, no el de la nuestra. «La leche» es *il latte*, "
    "masculino. Por eso «la compro» se dice *lo compro*."),
   ("En castellano, si lo que ves es una persona, agregás una «a»: «veo **a** Marco». En "
    "italiano no se agrega nada: *vedo Marco*, *aspetto Anna*, *conosco tua sorella*.")],
  "table": {"head": ["Reemplaza a", "Se dice", "Ejemplo"],
   "rows": [["il film, Marco", "lo", "*Lo* vedo. (Lo veo.)"],
    ["la chiave, Anna", "la", "*La* vedo. (La veo.)"],
    ["i libri, i tuoi amici", "li", "*Li* vedo. (Los veo.)"],
    ["le chiavi, le ragazze", "le", "*Le* vedo. (Las veo.)"]]},
  "ex": [["Marco? *Lo* vedo domani.", "¿Marco? Lo veo mañana."],
   ["Vedo *Marco*.", "Veo a Marco."],
   ["Vedo *la* nonna. / Scrivo *alla* nonna.", "Veo a la abuela. / Le escribo a la abuela."],
   ["Il latte? *Lo* compro io.", "¿La leche? La compro yo."],
   ["Le chiavi? Non *le* trovo.", "¿Las llaves? No las encuentro."]],
  "warn": ("*Le* engaña, porque se parece a nuestro «le». Pero *le vedo* es «las veo»: son varias, "
   "mujeres o cosas femeninas. Y «veo a la abuela» es *vedo la nonna*: *vedo alla nonna* no "
   "se dice.")},

 {"h": "Ti chiamo, chiamarti: dónde va",
  "q": [{"prompt": "¿Cuál está bien? «Quiero llamarte.»",
    "answer": "Voglio chiamarti.",
    "options": ["Voglio chiamarti.", "Voglio ti chiamare.", "Ti voglio chiamarti."],
    "why": ("Hay dos verbos: *ti* va pegado al infinitivo o delante de *voglio*. En el medio, nunca, "
     "y dos veces tampoco.")},
   {"prompt": "¿Cuál está bien? «No lo conozco.»",
    "answer": "Non lo conosco.",
    "options": ["Non lo conosco.", "Lo non conosco.", "Non conosco lo."],
    "why": ("*Conosco* dice quién (yo), así que *lo* va delante. Y *non* va antes que los dos, como "
     "en «no lo conozco».")}],
  "r": ("Si el verbo dice quién hace la acción, el pronombre va delante y separado: *ti chiamo*. "
   "Si el verbo está en infinitivo, como en el diccionario, va detrás y pegado: *chiamarti*."),
  "p": [("Es el mismo orden que en castellano: «te llamo», pero «llamarte». Lo único nuevo es que "
    "el infinitivo pierde la *-e* del final: *chiamare* + *ti* = *chiamarti*."),
   ("Cuando hay dos verbos juntos podés elegir, igual que entre «te quiero ver» y «quiero "
    "verte»: *ti voglio vedere* o *voglio vederti*. Se pone una sola vez, y nunca en el "
    "medio.")],
  "ex": [["*Ti* chiamo domani.", "Te llamo mañana."],
   ["Voglio chiamar*ti*.", "Quiero llamarte."],
   ["Non *lo* conosco.", "No lo conozco."],
   ["*La* posso aiutare? / Posso aiutar*la*?", "¿La puedo ayudar? / ¿Puedo ayudarla?"]],
  "tip": "*Non* va siempre antes del pronombre, como nuestro «no»: *non lo conosco*, no lo conozco.",
  "more": [("También se pega a *ecco*, que quiere decir «acá está»: *eccolo!*, ¡acá está!; *eccomi!*,"
    " ¡acá estoy! Y a la despedida de usted: *arrivederLa*."),
   "En la semana 12 vas a ver que se pega a las órdenes que le das a un amigo: *chiamami!*, ¡llamame!"]},
]},

11: {
"intro": ("Esta semana empezás a contar lo que hiciste. El italiano usa una forma como nuestro «he "
   "comido», *ho mangiato*, para todo, también para lo de ayer. Armarla es fácil. Lo que hay"
   " que aprender a elegir es si empieza con *ho* o con *sono*."),
"parts": [
 {"h": "La forma y los participios irregulares", "blocks": [0, 5],
  "prefix": ["t4it1-11-h", "t4it1-11-d01"],
  "match": r"^Escribí el participio|preguntas con el participio"},
 {"h": "Cuál auxiliar y cómo concuerda", "blocks": [1, 2, 3, 4],
  "prefix": ["t4it1-11-g"],
  "match": r"auxiliar|passato prossimo|modal"},
 {"h": "già, mai, ancora y el pronombre directo", "blocks": [6, 7],
  "match": r"pronombre|objeto|già|mai|ancora|corchetes"},
],
"blocks": [
 {"h": "Ho mangiato: contar lo que pasó",
  "q": [{"prompt": "Completá: «Ayer comí pizza.»",
    "stem": "Ieri ___ la pizza.",
    "answer": "ho mangiato",
    "options": ["ho mangiato", "mangio", "mangiato"],
    "why": "El pasado de todos los días es *ho* + participio, también con *ieri*."},
   {"prompt": "Completá: «Vendí el auto.»",
    "stem": "Ho ___ la macchina.",
    "answer": "venduto",
    "options": ["venduto", "venduta", "vendere"],
    "why": "*-ere* hace *-uto*. Con *avere* no cambia, aunque *macchina* sea femenino."}],
  "r": ("El pasado se arma con dos piezas: *ho, hai, ha…* y el verbo con otro final. *Mangiare* "
   "da *mangiato*: *ho mangiato*, comí. Se usa para todo lo que pasó, también ayer o hace "
   "años."),
  "p": [("El final depende del verbo: *-are* hace *-ato*, *parlato*; *-ere* hace *-uto*, "
    "*venduto*; *-ire* hace *-ito*, *dormito*."),
   ("Se parece a nuestro «he comido», pero no lo guardes para eso. «Ayer comí» es *ieri ho "
    "mangiato*. En los libros y en las consignas se llama *passato prossimo*.")],
  "ex": [["Ieri *ho mangiato* la pizza.", "Ayer comí pizza."],
   ["*Ho venduto* la macchina.", "Vendí el auto."],
   ["*Abbiamo dormito* bene.", "Dormimos bien."]]},

 {"h": "Ho o sono: cuál va",
  "q": [{"prompt": "Completá: «Caminé mucho.»",
    "stem": "___ camminato molto.",
    "answer": "Ho",
    "options": ["Ho", "Sono", "È"],
    "why": "*Camminare* va con *avere*, aunque sea moverse. Igual *viaggiare* y *nuotare*."},
   {"prompt": "Completá: «Fui a Roma.» (habla Marco)",
    "stem": "___ andato a Roma.",
    "answer": "Sono",
    "options": ["Sono", "Ho", "Sto"],
    "why": "*Andare* va con *essere*: ir de un lugar a otro. «Haber» acá no sirve de guía."}],
  "r": ("La mayoría de los verbos van con *avere*: *ho letto*, leí. Un grupo más chico va con "
    "*essere*. Son los de ir, venir y quedarse, *sono andato*, fui; los de nacer, morir y "
    "cambiar, *è nato*, nació; y los que se arman como «gustar», *mi è piaciuto*, me gustó."),
  "p": [("Para reconocerlos, preguntate si la persona terminó en otro lugar o en otro estado. "
     "*Sono arrivato*: antes no estaba y ahora sí. *Ho camminato*: caminé, y nadie dice "
     "adónde llegué."),
    ("Por eso «fui a Roma» es *sono andato a Roma*. No te guíes por nuestro «he ido»: en "
     "castellano «haber» sirve para todos los verbos, y en italiano no.")],
  "table": {"head": ["Grupo (con essere)", "Verbos", "Ejemplo"],
   "rows": [["movimiento",
     ("andare (ir), venire, arrivare (llegar), partire (irse), uscire (salir), entrare, tornare"
      " (volver), salire (subir), scendere (bajar), cadere (caerse)"),
     "Sono arrivato tardi. (Llegué tarde.)"],
    ["permanencia", "restare, rimanere (quedarse), stare", "Sono rimasta a casa. (Me quedé en casa.)"],
    ["cambio de estado",
     ("nascere (nacer), morire (morir), diventare (volverse), crescere (crecer), guarire "
      "(curarse), dimagrire (adelgazar)"),
     "È nata a Roma. (Nació en Roma.)"],
    ["existencia", "essere, esserci (haber)", "C'è stato un problema. (Hubo un problema.)"],
    ["gustar y afines",
     ("piacere, mancare (faltar), sembrare (parecer), costare, durare, servire (servir, hacer "
      "falta), bastare (alcanzar), succedere (pasar)"),
     "È successo ieri. (Pasó ayer.)"],
    ["todos los reflexivos", "alzarsi (levantarse), lavarsi, divertirsi...", "mi sono alzato (me levanté): semana 16"]]},
  "ex": [["*Ho letto* il libro.", "Leí el libro."],
   ["*Sono andato* a Roma.", "Fui a Roma."],
   ["Ti *è piaciuto* il film?", "¿Te gustó la película?"]],
  "warn": ("Algunos verbos de moverse van con *avere*, porque cuentan la actividad y no el lugar de "
    "llegada: *ho camminato*, *ho viaggiato*, *ho nuotato*. Y *essere* va consigo mismo: "
    "*sono stato*, estuve."),
  "more": ["El clima admite los dos: *è piovuto* o *ha piovuto* (llovió), *è nevicato* o *ha nevicato*."]},

 {"h": "Marco è andato, Anna è andata",
  "q": [{"prompt": "Habla Ana: «Fui a Roma.»",
    "stem": "Sono ___ a Roma.",
    "answer": "andata",
    "options": ["andata", "andato", "andate"],
    "why": "Con *essere* el participio sigue al sujeto: habla una mujer, *andata*."},
   {"prompt": "Completá: «Las chicas salieron.»",
    "stem": "Le ragazze sono ___.",
    "answer": "uscite",
    "options": ["uscite", "usciti", "uscita"],
    "why": "Son varias mujeres: *-e*. *Usciti* sería con algún varón en el grupo."}],
  "r": ("Cuando va *essere*, la segunda palabra cambia según quién sea: *Marco è andato*, *Anna è"
   " andata*, *i ragazzi sono andati*, *le ragazze sono andate*."),
  "p": [("Se comporta como un adjetivo, igual que en *Anna è stanca*. Si sos mujer, decís *sono "
    "andata*; si sos varón, *sono andato*. En un grupo mixto va el masculino.")],
  "ex": [["Marco è partit*o*. / Anna è partit*a*.", "Marco se fue. / Ana se fue."],
   ["Siamo arrivat*i* tardi.", "Llegamos tarde."],
   ["Le ragazze sono uscit*e*.", "Las chicas salieron."]],
  "warn": "Con *avere* no cambia: Ana dice *ho mangiato*, igual que Marco.",
  "tip": "Con *piacere*, mirá la cosa y no la persona: *mi è piaciuta la pizza*, me gustó la pizza."},

 {"h": "Ho finito, è finito: el mismo verbo con los dos",
  "r": ("Algunos verbos usan los dos, según si alguien le hace algo a otra cosa o si la cosa pasa"
   " sola. *Ho finito il lavoro*, terminé el trabajo. *Il film è finito*, la película "
   "terminó."),
  "p": [("La pregunta que decide es «¿qué cosa?». ¿Terminé qué? El trabajo: hay respuesta, va "
    "*avere*. ¿La película terminó qué? No hay respuesta: va *essere*."),
   "Lo mismo hacen *cominciare* (empezar), *cambiare*, *passare* y *salire* (subir)."],
  "ex": [["*Ho cambiato* idea. / *Sono cambiato* molto.", "Cambié de idea. / Cambié mucho (yo)."],
   ["*Ho finito* il lavoro. / Il film *è finito*.", "Terminé el trabajo. / La película terminó."],
   ["*Ho passato* tre giorni lì. / *Sono passato* da casa tua.", "Pasé tres días ahí. / Pasé por tu casa."],
   ["*Ho salito* le scale. / *Sono salito* sul treno.", "Subí las escaleras. / Me subí al tren."],
   ["*Ho cominciato* il libro. / Il film *è cominciato* alle nove.",
    "Empecé el libro. / La película empezó a las nueve."]],
  "more": [("*correre* sigue la misma idea: la actividad va con *avere* (*ho corso* dieci chilometri,"
    " *ho corso* tutta la mattina); si corrés hacia un lugar, *essere* (*sono corso a casa*, "
    "*sono corsa dal medico*). *iniziare* funciona como *cominciare*: *ho iniziato il corso /"
    " il corso è iniziato*.")]},

 {"h": "Ho dovuto studiare, sono dovuto andare",
  "q": [{"prompt": "Completá: «Quise ver la película.»",
    "stem": "___ voluto vedere il film.",
    "answer": "Ho",
    "options": ["Ho", "Sono", "È"],
    "why": "Manda el infinitivo: *vedere* va con *avere*, y entonces *ho voluto vedere*."},
   {"prompt": "Habla Ana: «Tuve que irme temprano.»",
    "stem": "___ dovuta partire presto.",
    "answer": "Sono",
    "options": ["Sono", "Ho", "Ha"],
    "why": "Manda el infinitivo: *partire* va con *essere*, y por eso *dovuta* concuerda con Ana."}],
  "r": ("Con *potere*, *volere* y *dovere*, mirá el verbo que viene después. *Studiare* va con "
   "*avere*, entonces *ho dovuto studiare*, tuve que estudiar. *Andare* va con *essere*, "
   "entonces *sono dovuto andare*, tuve que ir."),
  "p": ["Y si quedó *essere*, cambia según quién habla: Ana dice *sono dovuta andare*."],
  "ex": [["*Ho voluto* vedere il film.", "Quise ver la película."],
   ["*Sono dovuta* partire presto.", "Tuve que irme temprano."],
   ["Non *sono potuto* venire.", "No pude venir."]],
  "tip": ("Al hablar, muchos italianos usan *avere* siempre: *ho dovuto andare*. Lo vas a oír, y se"
   " entiende. Al escribir conviene la forma de arriba.")},

 {"h": "Fatto, detto, visto: los irregulares",
  "q": [{"prompt": "Completá: «¿Qué hiciste ayer?»",
    "stem": "Cosa hai ___ ieri?",
    "answer": "fatto",
    "options": ["fatto", "detto", "stato"],
    "why": "*Fare* hace *fatto*. *Detto* es de *dire*, y *stato*, de *essere* y *stare*."},
   {"prompt": "Completá: «Abrí la ventana.»",
    "stem": "Ho ___ la finestra.",
    "answer": "aperto",
    "options": ["aperto", "offerto", "coperto"],
    "why": "*Aprire* hace *aperto*, irregular como «abierto». *Offerto* es ofrecido y *coperto*, cubierto."}],
  "r": ("Muchos verbos de todos los días no siguen la regla: *fare* da *fatto* (hecho), *dire* da"
   " *detto* (dicho), *vedere* da *visto* (visto)."),
  "p": [("Varios son irregulares también en castellano, y eso ayuda: «abierto» es *aperto*, "
     "«escrito» es *scritto*, «puesto» es *messo*. "),
    " Aprendelos con *ho* o *sono* adelante, como una sola pieza: *ho preso*, *ho letto*, *sono rimasto*."],
  "table": {"head": ["Verbo", "Participio", "Verbo", "Participio"],
   "rows": [["essere (ser, estar)", "stato", "fare (hacer)", "fatto"],
    ["prendere (tomar)", "preso", "dire (decir)", "detto"],
    ["mettere (poner)", "messo", "scrivere (escribir)", "scritto"],
    ["leggere (leer)", "letto", "vedere (ver)", "visto"],
    ["chiedere (pedir, preguntar)", "chiesto", "rispondere (responder)", "risposto"],
    ["aprire (abrir)", "aperto", "offrire (ofrecer)", "offerto"],
    ["venire (venir)", "venuto", "rimanere (quedarse)", "rimasto"],
    ["scegliere (elegir)", "scelto", "vivere (vivir)", "vissuto"],
    ["bere (tomar, beber)", "bevuto", "perdere (perder)", "perso"],
    ["chiudere (cerrar)", "chiuso", "decidere (decidir)", "deciso"],
    ["nascere (nacer)", "nato", "morire (morir)", "morto"],
    ["succedere (pasar)", "successo", "correre (correr)", "corso"],
    ["rompere (romper)", "rotto", "vincere (ganar)", "vinto"],
    ["conoscere (conocer)", "conosciuto", "piacere (gustar)", "piaciuto"]]},
  "ex": [["Cosa hai *fatto* ieri?", "¿Qué hiciste ayer?"],
   ["Ho *visto* un bel film.", "Vi una linda película."],
   ["Ho *preso* il treno.", "Tomé el tren."],
   ["Chi ha *scritto* questo libro?", "¿Quién escribió este libro?"]]},

 {"h": "Ho già mangiato: ya, nunca, todavía",
  "r": ("Las palabras cortas de tiempo van en el medio de las dos piezas: *ho **già** mangiato*, "
   "ya comí; *non ho **ancora** finito*, todavía no terminé."),
  "p": [("En castellano van adelante, y por eso el impulso es decir *già ho mangiato*. Hacen lo "
    "mismo *mai* (nunca), *sempre* (siempre) y *appena* (recién).")],
  "ex": [["Ho *già* mangiato.", "Ya comí."],
   ["Non ho *ancora* finito.", "Todavía no terminé."],
   ["Non ci sono *mai* stato.", "Nunca estuve ahí."],
   ["Ha *sempre* lavorato qui.", "Siempre trabajó acá."],
   ["Ho *appena* parlato con lui.", "Recién hablé con él."]]},

 {"h": "L'ho vista: con lo, la, li, le",
  "q": [{"prompt": "Completá: «Las leí» (las cartas).",
    "stem": "Le ho ___.",
    "answer": "lette",
    "options": ["lette", "letto", "letti"],
    "why": ("Con *le* delante, el participio la copia: *le* → *lette*, femenino plural. *Letti* iría "
     "con *li* (los libros).")},
   {"prompt": "¿Cuál está bien? «La vi» (a Anna).",
    "answer": "L'ho vista.",
    "options": ["L'ho vista.", "L'ho visto.", "La ho visto."],
    "why": "El pronombre va antes, y el participio lo copia: *la* → *vista*. Y *la ho* se escribe *l'ho*."}],
  "r": ("Para decir «la vi», ponés *la* delante de *ho* y el final del verbo la copia: *l'ho "
    "vist**a***. Con los demás pasa lo mismo: *l'ho vist**o***, lo vi; *li ho comprat**i***, "
    "los compré; *le ho lett**e***, las leí."),
  "p": ["Si la cosa va detrás y con su nombre, el final no cambia: *ho visto Anna*, *ho comprato i libri*.",
    ("En plural lo podés controlar de oído, porque las dos palabras terminan con la misma "
     "vocal: *l**e** ho lett**e***, *l**i** ho comprat**i***.")],
  "ex": [["Ho visto Anna → *L'*ho vist*a*.", "Vi a Ana → La vi."],
   ["Ho comprato i libri → *Li* ho comprat*i*.", "Compré los libros → Los compré."],
   ["Ho letto le lettere → *Le* ho lett*e*.", "Leí las cartas → Las leí."]],
  "warn": ("*Lo* y *la* pierden la vocal delante de *ho*. Entonces el final es lo único que dice si "
    "es él o ella: *l'ho visto*, *l'ho vista*. *Li* y *le* no pierden nada."),
  "more": [("Solo el directo hace concordar. *le* indirecto (a ella) y *gli* no cambian nada: *le ho "
    "parlato* (le hablé), *gli ho scritto*. Tampoco el sustantivo detrás: *ho letto le "
    "lettere*.")]},
]},

12: {
"intro": ("Dos cosas de todos los días: contar lo que te hacés a vos mismo, *mi alzo*, *mi lavo*, y"
   " pedirle algo a alguien, *aspetta!*, *dimmi*. Van juntas porque en las dos importa dónde"
   " se pone la palabrita: *mi*, *ti*, *si*."),
"parts": [
 {"h": "Reflexivos, recíprocos y el cuerpo", "blocks": [0, 1, 6],
  "match": r"reflexiv|recíproc|cuerpo",
  "ids": ["mj-12-%02d" % n for n in range(1, 5)] + ["t4it1-12-r%02d" % n for n in range(1, 5)]},
 {"h": "Imperativo de tu y voi, negativo, farmacia y formas cortas", "blocks": [2, 3, 7, 8, 5],
  "match": r"imperativo de tu y de voi|tu y después el de voi|sugerencias|hagamos|persona \(tu|de tu\b|negativ|corta",
  "ids": ["mj-12-%02d" % n for n in range(5, 13)] + ["t4it1-12-r05", "t4it1-12-r06"],
  "prefix": ["t4it1-12-d"]},
 {"h": "Imperativo formal: Lei", "blocks": [4],
  "match": r"Lei|formal",
  "ids": ["mj-12-13", "mj-12-14"]},
],
"blocks": [
 {"h": "Mi alzo, ti alzi: lo que te hacés a vos",
  "q": [{"prompt": "Completá: «Tengo que levantarme.»",
    "stem": "Devo ___.",
    "answer": "alzarmi",
    "options": ["alzarmi", "alzarsi", "alzarti"],
    "why": "Pegado al infinitivo va el pronombre de quien habla: *devo alzarmi*, no el *-si* del diccionario."},
   {"prompt": "Completá: «Nos vemos mañana.»",
    "stem": "___ vediamo domani.",
    "answer": "Ci",
    "options": ["Ci", "Si", "Vi"],
    "why": "El de *noi* es *ci*. *Si* es de él, de ella o de ellos."}],
  "r": ("Se arma como en castellano, con una palabrita delante que cambia con la persona. *Mi "
    "alzo* es «me levanto», *ti alzi* es «te levantás» y *si alza*, «se levanta». Con *noi* "
    "va *ci*: *ci alziamo*, nos levantamos. Con *voi* va *vi*: *vi alzate*."),
  "p": [("En el diccionario terminan en *-si*, como «levantarse»: *alzarsi*, *lavarsi*, "
     "*chiamarsi*. Cuando van detrás de otro verbo, ese *-si* también cambia con la persona: "
     "*devo alzarmi*, tengo que levantarme."),
    ("Si son varias personas, puede querer decir «uno al otro», igual que en castellano: *ci "
     "vediamo domani*, nos vemos mañana.")],
  "table": {"head": ["", "alzarsi (sing.)", "", "alzarsi (pl.)"],
   "rows": [["io", "mi alzo", "noi", "ci alziamo"],
    ["tu", "ti alzi", "voi", "vi alzate"],
    ["lui/lei", "si alza", "loro", "si alzano"]]},
  "ex": [["*Mi chiamo* Luca.", "Me llamo Luca."],
   ["A che ora *ti svegli*?", "¿A qué hora te despertás?"],
   ["*Ci vediamo* domani.", "Nos vemos mañana."]],
  "more": [("*ci vediamo*, *si conoscono*: con sujeto plural, el mismo pronombre sirve para lo "
    "recíproco, como «nos vemos» en castellano."),
   ("Con partes del cuerpo y ropa va el artículo, no el posesivo, como en castellano: *mi "
    "lavo i denti*, *ti togli la giacca*. Y *si* + tercera persona también es el «se» "
    "impersonal: *qui non si fuma* (acá no se fuma).")]},

 {"h": "Rimango, mi riposo: cuando no coincide",
  "q": [{"prompt": "Completá: «Esta noche me quedo en casa.»",
    "stem": "Stasera ___ a casa.",
    "answer": "rimango",
    "options": ["rimango", "mi rimango", "mi resto"],
    "why": "*Rimanere* y *restare* van sin pronombre, aunque digas «me quedo»."},
   {"prompt": "Completá: «Me acuerdo de vos.»",
    "stem": "Mi ricordo ___ te.",
    "answer": "di",
    "options": ["di", "a", "da"],
    "why": "*Ricordarsi* pide *di*, igual que «acordarse de»."}],
  "r": ("La mayoría coincide con el castellano. Dos muy comunes, no: «me quedo» es *rimango*, sin"
   " nada adelante, y «descanso» es *mi riposo*, con *mi*."),
  "p": [("Otros llevan la misma palabra que nosotros: *mi ricordo **di** te*, me acuerdo de vos; "
    "*mi innamoro **di** te*, me enamoro de vos.")],
  "ex": [["*Mi riposo* un po'.", "Descanso un poco."],
   ["Stasera *rimango* a casa.", "Esta noche me quedo en casa."],
   ["*Mi ricordo di* te.", "Me acuerdo de vos."],
   ["*Mi trovo* bene a Roma.", "Estoy a gusto en Roma."]],
  "more": [("Con su preposición: *ricordarsi di* (acordarse de), *dimenticarsi di* (olvidarse de), "
    "*accorgersi di* (darse cuenta de), *innamorarsi di*, *sposarsi con*. Y dos útiles: "
    "*laurearsi* (recibirse), *trasferirsi* (mudarse).")]},

 {"h": "Parla! Prendi! Pedirle algo a un amigo",
  "q": [{"prompt": "Completá: «¡Hablá despacio!» (a un amigo)",
    "stem": "___ piano!",
    "answer": "Parla",
    "options": ["Parla", "Parli", "Parlare"],
    "why": "En los verbos en *-are* la orden a un *tu* termina en *-a*. *Parli* cuenta que hablás."},
   {"prompt": "Completá: «¡Llamame!»",
    "stem": "___!",
    "answer": "Chiamami",
    "options": ["Chiamami", "Mi chiami", "Mi chiama"],
    "why": "En la orden el pronombre va pegado al final. *Mi chiami* es «me llamás»."}],
  "r": ("A un amigo, los verbos en *-are* terminan en *-a*: *parla!*, ¡hablá! Todos los demás "
   "terminan en *-i*, igual que en el presente: *prendi!*, ¡tomá!; *dormi!*, ¡dormí!"),
  "p": ["A varios, o para «hagamos», es el presente tal cual: *parlate!*, ¡hablen!; *andiamo!*, ¡vamos!",
   "La palabrita va pegada atrás, como en «llamame»: *chiamami!*, *alzati!*"],
  "table": {"head": ["", "-are (parlare)", "-ere (prendere)", "-ire (dormire)", "-isc (finire)"],
   "rows": [["tu (vos: ¡hablá!)", "parla!", "prendi!", "dormi!", "finisci!"],
    ["noi (¡hablemos!)", "parliamo!", "prendiamo!", "dormiamo!", "finiamo!"],
    ["voi (ustedes: ¡hablen!)", "parlate!", "prendete!", "dormite!", "finite!"]]},
  "ex": [["*Parla* piano!", "¡Hablá despacio!"],
   ["*Prendi* il treno!", "¡Tomá el tren!"],
   ["*Chiamami*!", "¡Llamame!"],
   ["*Alzati*!", "¡Levantate!"],
   ["*Svegliatevi*!", "¡Despiértense!"]],
  "warn": ("«Hablá» lleva la fuerza al final, pero *parla* no: se dice *PAR-la*. Tampoco se mueve "
   "cuando le pegás algo: *CHIA-ma-mi*."),
  "more": [("El pronombre se pega también en *noi* y *voi*: *mettiamolo qui* (pongámoslo acá: es una "
    "sugerencia; *lo mettiamo qui* es un hecho), *finitelo* (termínenlo), *sedetevi* "
    "(siéntense)."),
   ("Los irregulares del presente dan su *tu*: *vieni!, esci!, tieni!, scegli!, rimani!, "
    "siediti!* (sentate). *essere* y *avere* tienen forma propia: *sii gentile!* (sé amable),"
    " *abbi pazienza!* (tené paciencia).")]},

 {"h": "Non parlare! Decirle que no a un amigo",
  "q": [{"prompt": "Completá: «¡No hables!» (a un amigo)",
    "stem": "Non ___!",
    "answer": "parlare",
    "options": ["parlare", "parla", "parli"],
    "why": "Prohibirle algo a un *tu* es *non* + infinitivo. *Non parla* es «no habla»."},
   {"prompt": "Completá: «¡No hablen!» (a dos amigos)",
    "stem": "Non ___!",
    "answer": "parlate",
    "options": ["parlate", "parlare", "parlano"],
    "why": "Con *voi* alcanza con poner *non* adelante. El infinitivo es solo para un *tu*."}],
  "r": ("Para pedirle a un amigo que no haga algo, va *non* y el verbo sin cambiar, como en el "
   "diccionario: *non parlare!*, ¡no hables!; *non andare!*, ¡no vayas!"),
  "p": ["Con varios es más simple: agregás *non* y nada más. *Parlate!*, *non parlate!*"],
  "ex": [["*Non parlare*!", "¡No hables!"],
   ["*Non andare*!", "¡No vayas!"],
   ["*Non ti preoccupare*!", "¡No te preocupes!"],
   ["*Non parlate*!", "¡No hablen!"]],
  "warn": "*Non parla* existe, pero cuenta algo: «no habla». No es una orden.",
  "tip": ("La palabrita puede ir pegada o adelante, y las dos están bien: *non toccarlo!* y *non lo"
   " toccare!*, ¡no lo toques!")},

 {"h": "Adelanto: scusi, senta, prenda, para un desconocido",
  "qq": [{"prompt": "Imperativo de Lei",
    "stem": "___ più piano, per favore! (parlare)",
    "answer": "Parli",
    "options": ["Parli", "Parla", "Parlate"],
    "why": "*Parlare* es de *-are*: con *Lei* la orden termina en *-i*, *parli*. *Parla* es para *tu*."},
   {"prompt": "Imperativo de Lei",
    "stem": "___ subito! (partire)",
    "answer": "Parta",
    "options": ["Parta", "Parti", "Parte"],
    "why": "*Partire* es de *-ire*: con *Lei* la orden termina en *-a*, *parta*. *Parti* es para *tu*."},
   {"prompt": "Imperativo de Lei",
    "stem": "___ dentro, signora! (venire)",
    "answer": "Venga",
    "options": ["Venga", "Vieni", "Viene"],
    "why": "*Venga* sale de *vengo*. *Vieni* es para *tu*, y *viene* solo cuenta que ella viene."}],
  "r": ("Con *Lei*, las vocales se cruzan. Los verbos en *-are* terminan en *-i*: *parli!*, "
   "¡hable! Los demás terminan en *-a*: *prenda!*, ¡tome!; *senta!*, ¡oiga!"),
  "p": ["En castellano pasa lo mismo: «hablar» hace «hable», y «tomar» y «comer» se cruzan, «tome», «coma». ",
    (" Muchos irregulares salen de la forma de *io*: *vengo* da *venga!*, *dico* da *dica!*, "
     "*faccio* da *faccia!* Otros no, como *dia!* (dé) y *stia!* (esté).")],
  "table": {"head": ["Verbo", "io (presente)", "Lei (usted)", "Ejemplo"],
   "rows": [["parlare (hablar)", "parlo", "parli", "Parli piano! (¡Hable despacio!)"],
    ["prendere (tomar)", "prendo", "prenda", "Prenda pure! (¡Tome nomás!)"],
    ["sentire (oír)", "sento", "senta", "Senta, scusi! (¡Oiga, disculpe!)"],
    ["finire (terminar)", "finisco", "finisca", "Finisca pure! (¡Termine nomás!)"],
    ["venire (venir)", "vengo", "venga", "Venga dentro! (¡Entre!)"],
    ["fare (hacer)", "faccio", "faccia", "Lo faccia subito! (¡Hágalo ya!)"],
    ["andare (ir)", "vado", "vada", "Vada dritto! (¡Siga derecho!)"],
    ["dire (decir)", "dico", "dica", "Mi dica! (¡Dígame!)"],
    ["scegliere (elegir)", "scelgo", "scelga", "Scelga lei! (¡Elija usted!)"],
    ["tenere (tener)", "tengo", "tenga", "Tenga la destra! (¡Vaya por la derecha!)"],
    ["dare (dar)", "do", "dia", "Mi dia un po' di pane! (¡Deme un poco de pan!)"],
    ["stare (estar)", "sto", "stia", "Stia tranquillo! (¡Quédese tranquilo!)"]]},
  "ex": [["*Scusi*! / *Senta*!", "¡Disculpe! / ¡Oiga!"],
   ["*Venga*! / *Prenda*!", "¡Venga! / ¡Tome!"],
   ["Mi *dica*!", "¡Dígame!"],
   ["Si *accomodi*!", "¡Pase! / ¡Siéntese!"],
   ["*Faccia* pure!", "¡Adelante, hágalo nomás!"]],
  "warn": ("Con *Lei* la palabrita va adelante y separada: *mi dica*, dígame; *si accomodi*, "
   "siéntese. Es al revés que con un amigo.")},

 {"h": "Dimmi, dammi, fammi",
  "q": [{"prompt": "Completá: «¡Decime todo!»",
    "stem": "___ tutto!",
    "answer": "Dimmi",
    "options": ["Dimmi", "Dammi", "Fammi"],
    "why": "*Di'* + *mi* = *dimmi*, con doble *m*. *Dammi* es «dame», y *fammi*, «haceme»."},
   {"prompt": "Completá: «¡Dale el libro!» (a Marco)",
    "stem": "___ il libro!",
    "answer": "Dagli",
    "options": ["Dagli", "Dalle", "Dallo"],
    "why": "*Gli* es el único que no duplica: *da'* + *gli* = *dagli*. *Dalle* sería a ella."}],
  "r": ("Cinco verbos se acortan al dar una orden: *di'* (decí), *da'* (dá), *fa'* (hacé), *va'* "
   "(andá) y *sta'* (quedate). Al pegarles algo, la consonante se dobla: *di'* y *mi* dan "
   "*dimmi*, decime."),
  "p": [("Son de las palabras que más se oyen: *dimmi*, *dammi*, dame, *fammi vedere*, dejame ver."
    " Aprendelas enteras.")],
  "ex": [["*Dammi* la mano!", "¡Dame la mano!"],
   ["*Dimmi* tutto.", "Decime todo."],
   ["*Fallo* subito!", "¡Hacelo ya!"],
   ["*Vacci* tu!", "¡Andá vos!"]],
  "warn": "*Gli* es la única que no se dobla: *dagli il libro*, dale el libro."},

 {"h": "Mi lavo le mani, mi fa male la testa",
  "q": [{"prompt": "Completá: «Me lavo las manos.»",
    "stem": "Mi lavo ___ mani.",
    "answer": "le",
    "options": ["le", "le mie", "mie"],
    "why": "El *mi* ya dice de quién son: va el artículo solo, como en castellano."},
   {"prompt": "Completá: «Me duelen los pies.»",
    "stem": "Mi ___ male i piedi.",
    "answer": "fanno",
    "options": ["fanno", "fa", "faccio"],
    "why": "Lo que duele es el sujeto: *i piedi* son varios, *fanno*. Con *la testa*, *fa*."}],
  "r": ("Con el cuerpo se habla igual que en castellano, con el artículo y sin «mi»: *mi lavo le "
   "mani*, me lavo las manos."),
  "p": [("«Me duele» es *mi fa male*, y si duelen varias cosas, *mi fanno male*: *mi fa male la "
    "testa*, me duele la cabeza; *mi fanno male i piedi*, me duelen los pies.")],
  "ex": [["*Mi lavo le* mani.", "Me lavo las manos."],
   ["*Ti lavi i* denti?", "¿Te lavás los dientes?"],
   ["*Mi fa male la* testa.", "Me duele la cabeza."],
   ["*Mi fanno male i* piedi.", "Me duelen los pies."]]},

 {"h": "En la farmacia: síntomas y consejos",
  "q": [{"prompt": "A un amigo con tos: «Tomá un té caliente.»",
    "stem": "___ un tè caldo.",
    "answer": "Bevi",
    "options": ["Bevi", "Beva", "Beve"],
    "why": "A un amigo, de *tu*: *bevi*. *Beva* es para un *Lei*."},
   {"prompt": "A un amigo afónico: «No hables demasiado.»",
    "stem": "Non ___ troppo.",
    "answer": "parlare",
    "options": ["parlare", "parla", "parli"],
    "why": "Prohibirle algo a un *tu* es *non* + infinitivo: *non parlare*."},
   {"prompt": "«Me duele la cabeza.»",
    "stem": "Ho mal ___ testa.",
    "answer": "di",
    "options": ["di", "alla", "della"],
    "why": "*Mal di* + parte del cuerpo, sin artículo: *mal di testa*, *mal di gola*."}],
  "r": ("Otra manera de decir que te duele algo es *ho mal di* y la parte del cuerpo, sin "
   "artículo: *ho mal di testa*, me duele la cabeza; *ho mal di gola*, me duele la garganta."),
  "p": [("Para aconsejar a un amigo ya tenés lo que hace falta: *prendi una pastiglia*, tomá una "
    "pastilla; *riposati*, descansá; *non fumare*, no fumes.")],
  "table": {"head": ["Síntoma", "Consejo"],
   "rows": [["Ho mal di testa.", "Prendi una pastiglia."],
    ["Ho la tosse.", "Bevi un tè caldo."],
    ["Ho la febbre.", "Riposati e bevi molta acqua."],
    ["Ho mal di gola.", "Non parlare troppo."]]},
  "ex": [["*Prendi* una pastiglia dopo cena.", "Tomá una pastilla después de la cena."],
   ["*Bevi* molta acqua e *riposati*.", "Tomá mucha agua y descansá."],
   ["*Non fumare*!", "¡No fumes!"],
   ["*Non preoccuparti*: è solo un raffreddore.", "No te preocupes: es solo un resfrío."]],
  "tip": ("Lo que vas a oír en la farmacia: *una pastiglia* o *una compressa* es una pastilla, "
    "*uno sciroppo* es un jarabe, *una pomata* es una pomada y *la ricetta* es la receta del "
    "médico.")},

 {"h": "Abbi pazienza, sii gentile",
  "q": [{"prompt": "Completá: «¡Tené paciencia!»",
    "stem": "___ pazienza!",
    "answer": "Abbi",
    "options": ["Abbi", "Hai", "Tieni"],
    "why": "*Avere* tiene orden propia, *abbi*. *Hai* es «tenés», y *tieni*, «agarrá»."},
   {"prompt": "Completá: «¡Sé amable!»",
    "stem": "___ gentile!",
    "answer": "Sii",
    "options": ["Sii", "Sei", "Sai"],
    "why": "*Essere* tiene orden propia, *sii*. *Sei* es «sos», y *sai*, «sabés»."}],
  "r": ("*Avere* y *essere* tienen una orden que no se parece al presente: *abbi pazienza!*, "
   "¡tené paciencia!; *sii gentile!*, ¡sé amable!"),
  "p": [("*Sapere* también: *sappi che…*, sabé que… Los otros irregulares son los cortos que ya "
    "viste, *va', fa', da', sta', di'*. Con un amigo también se oyen enteros: *vai!*, *fai!*")],
  "table": {"head": ["Verbo", "tu", "voi"],
   "rows": [["essere", "sii", "siate"],
    ["avere", "abbi", "abbiate"],
    ["sapere", "sappi", "sappiate"],
    ["andare, fare, dare, stare", "va', fa', da', sta'", "andate, fate, date, state"],
    ["dire", "di'", "dite"]]},
  "ex": [["*Sii* gentile con lui!", "¡Sé amable con él!"],
   ["*Abbi* pazienza!", "¡Tené paciencia!"],
   ["*Vieni* qui e *siediti*!", "¡Vení acá y sentate!"],
   ["*Di'* la verità!", "¡Decí la verdad!"]],
  "warn": "El apóstrofo de *di'* o *fa'* marca que falta una parte de la palabra. No es una tilde."},
]},

13: {
"intro": ("Esta semana no hay teoría nueva. Es un repaso de todo lo que viste hasta acá, para que "
   "entres al examen con las cosas claras. Leelo de corrido y, cuando algo no te suene, "
   "volvé a la semana donde lo aprendiste."),
"parts": [
 {"h": "Repaso: artículos, presente e irregulares", "blocks": [0, 1, 2, 3],
  "match": r"^(?!.*(pronombre|passato|particip|reflexiv|imperativ|auxiliar)).*(artículo|presente|essere|avere|plural|masculino|adjetivo|número|hora|pregunt)"},
 {"h": "Repaso: pronombres, passato prossimo, reflexivos", "blocks": [4, 5, 6],
  "match": r"pronombre|passato|particip|reflexiv|imperativ|auxiliar"},
 {"h": "Las trampas: encontrá el error", "blocks": [7],
  "prefix": ["t4it1-13-t"],
  "match": r"^(?!)"},
 {"h": "Repaso: preposiciones y todo lo demás", "blocks": [8],
  "match": r"\S"},
],
"blocks": [
 {"h": "Artículos, de un vistazo",
  "r": ("Antes de poner el artículo, mirá dos cosas: si la palabra es masculina o femenina, y "
   "cómo empieza la palabra que sigue."),
  "table": {"head": ["", "consonante", "vocal", "s+cons., z, gn, ps"],
   "rows": [["masc. sing.", "il", "l'", "lo"],
    ["masc. pl.", "i", "gli", "gli"],
    ["fem. sing.", "la", "l'", "la"],
    ["fem. pl.", "le", "le", "le"],
    ["indet. masc.", "un", "un", "uno"],
    ["indet. fem.", "una", "un'", "una"]]},
  "ex": [["*lo* studente → *gli* studenti", "el estudiante → los estudiantes"],
   ["*l'*amica → *le* amiche", "la amiga → las amigas"],
   ["*uno* zaino, *un'*idea", "una mochila, una idea"]]},

 {"h": "Presente: las terminaciones",
  "r": ("Dos finales no cambian en ningún verbo: *tu* termina en *-i* y *noi*, en *-iamo*. Los "
   "verbos como *finire* agregan *-isc-* en todas las personas menos *noi* y *voi*."),
  "table": {"head": ["", "-are", "-ere", "-ire", "-isc"],
   "rows": [["io", "-o", "-o", "-o", "-isco"],
    ["tu", "-i", "-i", "-i", "-isci"],
    ["lui", "-a", "-e", "-e", "-isce"],
    ["noi", "-iamo", "-iamo", "-iamo", "-iamo"],
    ["voi", "-ate", "-ete", "-ite", "-ite"],
    ["loro", "-ano", "-ono", "-ono", "-iscono"]]},
  "ex": [["Tu parl*i*, noi parl*iamo*.", "Vos hablás, nosotros hablamos."],
   ["Io fin*isco*, voi fin*ite*.", "Yo termino, ustedes terminan."],
   ["Loro scriv*ono* molto.", "Ellos escriben mucho."]]},

 {"h": "Irregulares: essere a fare",
  "q": [{"prompt": "Te llaman a comer: «¡Ya voy!»",
    "stem": "___!",
    "answer": "Vengo",
    "options": ["Vengo", "Vado", "Viene"],
    "why": "Vas hacia el que te llama: *vengo*. *Vado* es irse para otro lado."},
   {"prompt": "Completá: «¿Qué hacés esta noche?»",
    "stem": "Cosa ___ stasera?",
    "answer": "fai",
    "options": ["fai", "fa", "fate"],
    "why": "*Tu* termina siempre en *-i*. *Fa* es de él, de ella o de usted."}],
  "r": ("Son los que más aparecen. Acordate de que la vocal no se parte como en castellano: "
    "*posso*, *dormo*. Y de que con *loro* la fuerza no se corre al final: *VEN-go-no*."),
  "table": {"head": ["", "essere", "avere", "andare", "fare", "venire"],
   "rows": [["io", "sono", "ho", "vado", "faccio", "vengo"],
    ["tu", "sei", "hai", "vai", "fai", "vieni"],
    ["lui/lei", "è", "ha", "va", "fa", "viene"],
    ["noi", "siamo", "abbiamo", "andiamo", "facciamo", "veniamo"],
    ["voi", "siete", "avete", "andate", "fate", "venite"],
    ["loro", "sono", "hanno", "vanno", "fanno", "vengono"]]},
  "ex": [["Cosa *fai* stasera?", "¿Qué hacés esta noche?"],
   ["*Vanno* al mare.", "Van al mar."],
   ["*Vengo* anch'io!", "¡Voy yo también!"]],
  "warn": "Hacia donde está el que habla se usa *venire*: «¡ya voy!» es *vengo!*, no «vado!»."},

 {"h": "Irregulares: modales, dire, uscire",
  "r": ("*Potere*, *volere* y *dovere* van seguidos del otro verbo sin cambiar: *non posso "
   "uscire*. *Dire* y *uscire* cambian el comienzo: *dico*, *esco*."),
  "table": {"head": ["", "potere", "volere", "dovere", "dire", "uscire"],
   "rows": [["io", "posso", "voglio", "devo", "dico", "esco"],
    ["tu", "puoi", "vuoi", "devi", "dici", "esci"],
    ["lui/lei", "può", "vuole", "deve", "dice", "esce"],
    ["noi", "possiamo", "vogliamo", "dobbiamo", "diciamo", "usciamo"],
    ["voi", "potete", "volete", "dovete", "dite", "uscite"],
    ["loro", "possono", "vogliono", "devono", "dicono", "escono"]]},
  "ex": [["Non *posso* uscire.", "No puedo salir."],
   ["Cosa *dici*?", "¿Qué decís?"],
   ["Stasera *esco* con Anna.", "Esta noche salgo con Ana."]]},

 {"h": "Pronombres",
  "q": [{"prompt": "¿Cuál está bien? «Vengo con vos.»",
    "answer": "Vengo con te.",
    "options": ["Vengo con te.", "Vengo con ti.", "Vengo con tu."],
    "why": "Detrás de *con* va la larga: *te*. *Ti* solo va con un verbo, *ti chiamo*."},
   {"prompt": "¿Cuál está bien? «Le escribo» (a ella).",
    "answer": "Le scrivo.",
    "options": ["Le scrivo.", "Gli scrivo.", "La scrivo."],
    "why": "*Scrivo **a** Anna* tiene *a*: a ella es *le*. *Gli* sería a él, y *la* va con verbos sin *a*."}],
  "r": ("Con el verbo van las cortas, *ti chiamo*, *lo vedo*. Detrás de *con*, *per* o *a* van "
   "las largas, *con te*, *per me*."),
  "table": {"head": ["Persona", "Sin a: vedo…", "Con a: scrivo a…", "A sí mismo", "Detrás de con, per"],
   "rows": [["io (yo)", "mi", "mi", "mi", "me"],
    ["tu (vos)", "ti", "ti", "ti", "te"],
    ["lui (él)", "lo", "gli", "si", "lui"],
    ["lei (ella)", "la", "le", "si", "lei"],
    ["Lei (usted)", "La", "Le", "si", "Lei"],
    ["noi (nosotros)", "ci", "ci", "ci", "noi"],
    ["voi (ustedes)", "vi", "vi", "vi", "voi"],
    ["loro (ellos, ellas)", "li / le", "gli", "si", "loro"]]},
  "ex": [["*Lo* conosco bene.", "Lo conozco bien."],
   ["*Gli* scrivo domani.", "Le escribo mañana (a él)."],
   ["Vengo *con te*.", "Voy con vos."]]},

 {"h": "Ho mangiato, sono andato: el pasado",
  "q": [{"prompt": "Completá: «Ana se fue ayer.»",
    "stem": "Anna ___ ieri.",
    "answer": "è partita",
    "options": ["è partita", "ha partito", "è partito"],
    "why": "*Partire* va con *essere*, y el participio sigue a Ana: *partita*."},
   {"prompt": "Completá: «Escribí una carta.»",
    "stem": "Ho ___ una lettera.",
    "answer": "scritto",
    "options": ["scritto", "scritta", "scrivere"],
    "why": "*Scrivere* hace *scritto*. Con *avere* no concuerda con *una lettera*."}],
  "r": ("Casi todos los verbos van con *avere*: *ho mangiato*. Con *essere* van los de ir, venir "
   "y quedarse, los de cambiar y los que llevan *mi*, *ti*, *si*. Ahí el final sigue a la "
   "persona: *Anna è partit**a***."),
  "table": {"head": ["", "con avere", "con essere"],
   "rows": [["io", "ho mangiato", "sono andato/a"],
    ["lei", "ha visto", "è partita"],
    ["noi", "abbiamo fatto", "siamo arrivati/e"],
    ["loro", "hanno detto", "sono usciti/e"]]},
  "ex": [["*Ho mangiato* bene.", "Comí bien."],
   ["Anna *è partita* ieri.", "Ana se fue ayer."],
   ["*Hanno detto* di sì.", "Dijeron que sí."]],
  "warn": "Irregulares de memoria: *fatto, detto, visto, preso, messo, scritto, letto, venuto, stato*."},

 {"h": "Mi alzo, alzati!",
  "r": ("La palabrita va delante del verbo, *mi alzo*, y pegada atrás cuando le das una orden a "
   "un amigo, *alzati!* Para decirle que no, *non* y el verbo sin cambiar: *non parlare!*"),
  "ex": [["*Mi alzo* alle sette.", "Me levanto a las siete."],
   ["*Alzati*, è tardi!", "¡Levantate, es tarde!"],
   ["*Non parlare*!", "¡No hables!"],
   ["*Dimmi*!", "¡Decime!"]]},

 {"h": "Los cinco errores que más nos salen",
  "q": [{"prompt": "¿Cuál está bien? «Estudio italiano desde hace dos años.»",
    "answer": "Studio italiano da due anni.",
    "options": ["Studio italiano da due anni.", "Ho studiato italiano da due anni.", "Studio italiano fa due anni."],
    "why": "Lo que empezó y sigue va en presente con *da*: *studio da due anni*."},
   {"prompt": "¿Cuál está bien? «Mi libro es nuevo.»",
    "answer": "Il mio libro è nuovo.",
    "options": ["Il mio libro è nuovo.", "Mio libro è nuovo.", "Mi libro è nuovo."],
    "why": "El posesivo lleva artículo: *il mio libro*. *Mi* solo es pronombre: *mi piace*."}],
  "r": ("Son cinco cosas que el castellano nos empuja a decir mal. Leelas despacio: si dejás de "
   "cometer estas, ya sonás mucho mejor."),
  "ex": [["*posso*, *dormo*, penso", "1. Sin el diptongo del castellano."],
   ["*PAR*lano, *A*bitano", "2. loro: acento en la raíz."],
   ["*il mio* libro", "3. Artículo con el posesivo."],
   ["*Vedo Marco*.", "4. Sin «a» delante de la persona que ves."],
   ["Studio *da* due anni.", "5. Presente + da para lo que sigue."]]},

 {"h": "A Roma, in Italia, da Marco: repaso",
  "q": [{"prompt": "Completá: «Vivo en Bolonia.»",
    "stem": "Vivo ___ Bologna.",
    "answer": "a",
    "options": ["a", "in", "da"],
    "why": "Con ciudades va *a*, aunque digas «en»."},
   {"prompt": "Completá: «Llegué hace dos años.»",
    "stem": "Sono arrivato due anni ___.",
    "answer": "fa",
    "options": ["fa", "da", "per"],
    "why": "Ya pasó: *due anni fa*. *Da due anni* es para lo que todavía sigue."}],
  "r": ("Para decir dónde vivís o adónde vas, con una ciudad va *a* y con un país va *in*: *vivo "
    "a Bologna*, vivo en Bolonia; *vado in Italia*, voy a Italia. Si vas a ver a una "
    "persona, va *da*: *vado da Marco*, voy a lo de Marco."),
  "p": ["«Soy de» es *sono di*: *sono di Rosario*. «Vengo de» es *vengo da*: *vengo da Rosario*.",
    "*Da* sirve también para algo que empezó antes y sigue: *studio da due anni*, estudio desde hace dos años."],
  "table": {"head": ["", "Ejemplo", "Castellano"],
   "rows": [["a + ciudad", "Vivo a Bologna.", "Vivo en Bolonia."],
    ["in + país", "Vado in Italia.", "Voy a Italia."],
    ["da + persona", "Vado da Marco.", "Voy a lo de Marco."],
    ["da + tiempo", "Studio qui da due anni.", "Estudio acá desde hace dos años."],
    ["di + ciudad", "Sono di Rosario.", "Soy de Rosario."],
    ["da + lugar", "Vengo da Rosario.", "Vengo de Rosario."]]},
  "ex": [["Vivo *a* Bologna, *in* Italia.", "Vivo en Bolonia, en Italia."],
   ["Domani vado *dal* dentista.", "Mañana voy al dentista."],
   ["Sono arrivato due anni *fa*.", "Llegué hace dos años."],
   ["Vado *in* ufficio *in* macchina.", "Voy a la oficina en auto."]],
  "warn": ("Nuestro «hace dos años» sirve para dos cosas. «Llegué hace dos años» ya pasó, y es *due "
    "anni fa*. «Estudio hace dos años» todavía sigue, y es *da due anni*.")},
]},

}
