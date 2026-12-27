/* La escucha de la semana (docs/js/escucha.js), sobre los textos de dictogloss_data.js.
 * cambios: [lo que se oye, lo que está escrito, qué cambia]; piezas: [lo que dice, [parecida, por qué no], [parecida, por qué no]].
 * Lo controla tools/lib/test_escucha.js. */
(function (root) {
  "use strict";
  root.ESCUCHA_DATA = {
    2: {
      cambios: [
        ["due camere", "tre camere", "Las habitaciones son dos, *due*. *Tre* es tres."],
        ["bagno", "salotto", "Tiene un baño, *bagno*. *Salotto* es el living."],
        ["quattro", "sei", "Las sillas son cuatro, *quattro*. *Sei* es seis."],
        ["neri", "grigi", "Los gatos son negros, *neri*. *Grigi* es grises."],
        ["finestra", "libreria", "En la pieza hay una ventana, *finestra*. *Libreria* es una biblioteca."],
        ["piccolo", "bello", "El balcón es chico, *piccolo*. *Bello* es lindo."]
      ],
      piezas: [
        ["La casa è piccola", ["La cassa è piccola", "*Cassa*, con la s larga, es la caja. La casa es *casa*."], ["La casa era piccola", "*Era* es «era»: hablaría de antes. Describe la de ahora con *è*."]],
        ["Ci sono due camere", ["C'erano due camere", "«Había dos habitaciones», antes. Habla de ahora: *ci sono*."], ["Ci sono delle camere", "«Hay unas habitaciones», sin decir cuántas. Acá se oye *due*."]],
        ["c'è un tavolo", ["c'era un tavolo", "«Había una mesa». Habla de ahora: *c'è*."], ["c'è un tavolino", "*Tavolino* es una mesita. Se oye *tavolo*, la mesa."]],
        ["Ho un cane", ["Ha un cane", "*Ha* es «tiene»: sería de otra persona. Habla de sí: *ho*."], ["Ho un pane", "*Pane* es pan. El animal es *cane*."]],
        ["il cane è bianco", ["il cane è stanco", "*Stanco* es cansado. Dice el color: *bianco*."], ["i cani sono bianchi", "Serían varios perros. Hay uno solo: *il cane è*."]],
        ["Non c'è un giardino", ["Non ho un giardino", "«No tengo jardín». Se oye *c'è*, «hay»."], ["Non c'è il giardino", "Sería «no está el jardín», uno ya conocido. Dice *un*: no hay ninguno."]]
      ]
    },
    3: {
      cambios: [
        ["sempre", "spesso", "Siempre hay mucha gente, *sempre*. *Spesso* es seguido."],
        ["caldo", "fresco", "La medialuna está caliente, *caldo*. *Fresco* es fresco."],
        ["giornali", "tovaglioli", "Sobre la barra hay diarios, *giornali*. *Tovaglioli* son servilletas."],
        ["signore", "ragazzo", "Es un señor, *signore*. *Ragazzo* es un muchacho."],
        ["brioche", "spremuta", "Tiene una *brioche*, una medialuna o bollo. *Spremuta* es un jugo exprimido."],
        ["simpatico", "gentile", "El del bar es simpático, *simpatico*. *Gentile* es amable."]
      ],
      piezas: [
        ["c'è sempre", ["c'era sempre", "«Siempre había». Habla de ahora: *c'è*."], ["ci sei sempre", "«Siempre estás», hablándole a alguien. Acá es «hay»: *c'è*."]],
        ["Sul bancone ci sono", ["Sul balcone ci sono", "*Balcone* es balcón. La barra del bar es *bancone*: la n va en otro lado."], ["Nel bancone ci sono", "*Nel* es «dentro de». Las cosas están arriba: *sul*."]],
        ["lo zucchero", ["le zucchine", "*Zucchine* son zapallitos. Sobre la barra está el azúcar, *zucchero*."], ["il cucchiaio", "Es la cuchara. Se oye *lo zucchero*, el azúcar."]],
        ["Le paste sono", ["La pasta è", "Serían los fideos, o una sola cosa. Son varias: *le paste sono*."], ["Le pesche sono", "*Pesche* son duraznos. Dice *paste*."]],
        ["nella vetrina", ["sulla vetrina", "Sería encima de la vitrina. Las masitas están adentro: *nella*."], ["della vetrina", "*Della* es «de la». Para «en la vitrina» se oye *nella*."]],
        ["per favore", ["per piacere", "También sirve para pedir algo, pero acá se oye *favore*."], ["per fortuna", "Es «por suerte». Al pedir algo se oye *per favore*."]]
      ]
    },
    4: {
      cambios: [
        ["lunghi", "ricci", "Tiene el pelo largo, *lunghi*. *Ricci* es con rulos."],
        ["verdi", "azzurri", "Los ojos son verdes, *verdi*. *Azzurri* es celestes, azules."],
        ["simpatica", "gentile", "Es muy simpática, *simpatica*. *Gentile* es amable."],
        ["nera", "rossa", "La barba es negra, *nera*. *Rossa* es colorada."],
        ["intelligente", "interessante", "Es inteligente, *intelligente*. *Interessante* es interesante."],
        ["antica", "grande", "La ciudad es linda y antigua, *antica*. *Grande* es grande."]
      ],
      piezas: [
        ["È alta e magra", ["È alto e magro", "Sería para un varón. Marta es mujer: *alta e magra*."], ["È alta e grassa", "*Grassa* es gorda. Dice *magra*, flaca."]],
        ["con i capelli", ["con i cappelli", "*Cappelli*, con la p larga, son sombreros. El pelo es *capelli*."], ["con i cavalli", "*Cavalli* son caballos. Acá habla del pelo, *capelli*."]],
        ["gli occhi", ["gli orecchi", "Son las orejas, o los oídos. Lo verde son los ojos: *occhi*."], ["gli occhiali", "Son los anteojos. Acá son los ojos: *occhi*."]],
        ["ha i capelli corti", ["ha i capelli tinti", "*Tinti* es teñidos. Dice *corti*, cortos."], ["ha i capelli folti", "*Folti* es tupidos, mucho pelo. Dice *corti*, cortos."]],
        ["Sono due persone", ["Siamo due persone", "«Somos dos personas»: se metería quien habla. Habla de ellos: *sono*."], ["Sono due persiane", "*Persiane* son persianas. Habla de *persone*, personas."]],
        ["buoni amici", ["buone amiche", "Sería entre dos mujeres. Con un varón se oye *buoni amici*."], ["nuovi amici", "Es «amigos nuevos». Dice *buoni*, buenos."]]
      ]
    },
    5: {
      cambios: [
        ["centro", "periferia", "La oficina está en el centro, *in centro*. *In periferia* es en las afueras."],
        ["otto", "sette", "Sale a las ocho, *otto*. *Sette* es siete."],
        ["calcio", "cinema", "Habla de fútbol, *calcio*, no de cine."],
        ["pasta", "carne", "Cocina fideos, *pasta*. *Carne* es carne."],
        ["libro", "fumetto", "A veces lee un libro, *libro*. *Fumetto* es una historieta."],
        ["scrive", "telefona", "Les escribe, *scrive*. *Telefona* es que llama por teléfono."]
      ],
      piezas: [
        ["abita a Torino", ["abito a Torino", "*Abito* es «vivo». Habla de Luca: *abita*."], ["abitava a Torino", "«Vivía en Torino», antes. Todavía vive ahí: *abita*."]],
        ["La mattina prende", ["La mattina prendo", "*Prendo* es «tomo». El tren lo toma Luca: *prende*."], ["La mattina perde", "*Perde* es «pierde». Acá dice que lo toma: *prende*."]],
        ["con i colleghi", ["con il collega", "Sería un solo compañero. Son varios: *i colleghi*."], ["con i collegi", "*Collegi* son colegios. Dice *colleghi*, compañeros de trabajo."]],
        ["torna a casa", ["torno a casa", "*Torno* es «vuelvo». Habla de Luca: *torna*."], ["torna in cassa", "Sería «vuelve a la caja». A su casa es *a casa*."]],
        ["legge un libro", ["leggo un libro", "*Leggo* es «leo». El que lee es Luca: *legge*."], ["legge il libro", "Sería un libro ya nombrado. Dice *un*, uno cualquiera."]],
        ["dorme fino a tardi", ["dormi fino a tardi", "*Dormi* es «dormís»: le hablaría a él. Habla de él: *dorme*."], ["dorme fino a martedì", "Es «duerme hasta el martes». Dice *tardi*, hasta tarde."]]
      ]
    },
    6: {
      cambios: [
        ["cinema", "parco", "Van al cine, *cinema*. *Parco* es parque."],
        ["beviamo", "mangiamo", "Toman algo, *beviamo*. *Mangiamo* es comemos."],
        ["devo", "voglio", "Tiene que cocinar, *devo*. *Voglio* es quiero."],
        ["pomodoro", "pesto", "Los hace con tomate, *pomodoro*, no con pesto."],
        ["riposare", "dormire", "Quiere descansar, *riposare*. *Dormire* es dormir."],
        ["centro", "campagna", "Pasean por el centro, *centro*. *Campagna* es el campo."]
      ],
      piezas: [
        ["esco con gli amici", ["esci con gli amici", "*Esci* es «salís». Habla de sí: *esco*."], ["esco con le amiche", "Serían todas mujeres. Dice *gli amici*."]],
        ["facciamo una passeggiata", ["fanno una passeggiata", "*Fanno* es «hacen», ellos. Quien habla está incluido: *facciamo*."], ["faremo una passeggiata", "Es «vamos a dar una vuelta», más adelante. Habla de lo de todos los sábados: *facciamo*."]],
        ["vengono i nonni", ["viene il nonno", "Sería el abuelo solo. Vienen los dos: *vengono i nonni*."], ["vedono i nonni", "*Vedono* es «ven». Acá dice que vienen: *vengono*."]],
        ["Non so cucinare", ["Non sa cucinare", "*Sa* es «sabe»: hablaría de otra persona. Habla de sí: *so*."], ["Non sto cucinando", "Es «no estoy cocinando». Acá dice que no sabe: *so*."]],
        ["non posso", ["non può", "*Può* es «puede», otra persona. Habla de sí: *posso*."], ["non passo", "*Passo* es «paso». Dice *posso*, puedo."]],
        ["con loro", ["con voi", "Es «con ustedes»: les hablaría a los abuelos. Habla de ellos: *loro*."], ["con lui", "Es «con él», uno solo. Son dos abuelos: *loro*."]]
      ]
    },
    7: {
      cambios: [
        ["nove", "dieci", "La reunión es a las nueve, *nove*. *Dieci* es diez."],
        ["ventisette", "ventitré", "Cumple veintisiete, *ventisette*. *Ventitré* es veintitrés."],
        ["mezza", "venti", "A las cinco y media, *mezza*. *Venti* es y veinte."],
        ["festa", "cena", "A las ocho empieza la fiesta, *festa*. *Cena* es la cena."],
        ["quindici", "cinque", "Se va el quince, *quindici*. *Cinque* es cinco."],
        ["giugno", "luglio", "Es en junio, *giugno*. *Luglio* es julio."]
      ],
      piezas: [
        ["ho una riunione", ["ha una riunione", "*Ha* es «tiene»: sería otra persona. La agenda es suya: *ho*."], ["ho una riduzione", "*Riduzione* es una rebaja. La reunión es *riunione*."]],
        ["vado in palestra", ["vai in palestra", "*Vai* es «vas», hablándole a otro. Habla de sí: *vado*."], ["vengo in palestra", "Es «voy ahí donde estás vos». Acá solo va: *vado*."]],
        ["la festa comincia", ["la festa finisce", "Es «la fiesta termina». A las ocho empieza: *comincia*."], ["la festa cominciava", "Es «la fiesta empezaba», antes. Es algo que viene: *comincia*."]],
        ["alle dieci e un quarto", ["alle tre e un quarto", "Serían las tres y cuarto. Dice *dieci*, diez."], ["alle dieci meno un quarto", "Serían las diez menos cuarto. Con *e* se suma: diez y cuarto."]],
        ["all'una", ["alle undici", "Serían las once. Dice *all'una*, a la una."], ["alle due", "Serían las dos. Dice *all'una*, a la una."]],
        ["sono libero", ["sono libera", "Lo diría una mujer. Se oye *libero*, con o."], ["sarò libero", "Es «voy a estar libre». Dice *sono*, lo de siempre."]]
      ]
    },
    8: {
      cambios: [
        ["centro", "periferia", "Vive en el centro, *centro*. *Periferia* son las afueras."],
        ["italiano", "inglese", "Le preguntan por el italiano, *italiano*, no por el inglés."],
        ["musica", "cucina", "Preguntan por la música, *musica*. *Cucina* es la comida."],
        ["amico", "cugino", "Vive con un amigo, *amico*. *Cugino* es primo."],
        ["trentadue", "trentatré", "Tiene treinta y dos, *trentadue*. *Trentatré* es treinta y tres."],
        ["caffè", "tè", "Ofrece un café, *caffè*, no un té."]
      ],
      piezas: [
        ["Come ti chiami", ["Come si chiama", "Sería tratándolo de usted, o hablando de otro. Acá de vos: *ti chiami*."], ["Come mi chiami", "Es «¿cómo me llamás?». Le preguntan su nombre: *ti*."]],
        ["Di dove sei", ["Di dove è", "Es «¿de dónde es?»: de usted o de un tercero. Se oye *sei*."], ["Di dove siete", "Es «¿de dónde son ustedes?». Le hablan a uno solo: *sei*."]],
        ["Dove abiti", ["Dove abita", "Es «¿dónde vive?», de usted. Acá lo tratan de vos: *abiti*."], ["Dove abito", "Es «¿dónde vivo?». Le preguntan a él: *abiti*."]],
        ["Quanti anni hai", ["Quanti anni ha", "Es «¿cuántos años tiene?», de usted. Acá de vos: *hai*."], ["Quanti anni fai", "Es «¿cuántos cumplís?». Se oye *hai*, tenés."]],
        ["Con chi vivi", ["Con chi vive", "Es «¿con quién vive?», de usted o de otro. Se oye *vivi*."], ["Con chi vai", "Es «¿con quién vas?». Preguntan con quién vive: *vivi*."]],
        ["chi vuole", ["chi viene", "Es «¿quién viene?». Dice *vuole*, quiere."], ["chi vola", "*Vola* es «vuela». Dice *vuole*, quiere."]]
      ]
    },
    9: {
      cambios: [
        ["ufficio", "banca", "El lunes va a la oficina, *ufficio*. *Banca* es el banco."],
        ["sera", "mattina", "El martes va a la tardecita, *sera*. *Mattina* es la mañana."],
        ["amico", "cugino", "Duermen en lo de un amigo, *amico*. *Cugino* es primo."],
        ["Paola", "Paolo", "Viaja con *Paola*, una mujer. *Paolo* es un varón."],
        ["stazione", "piazza", "Duermen cerca de la estación, *stazione*. *Piazza* es plaza."],
        ["frutta", "verdura", "Compran fruta, *frutta*. *Verdura* es verdura."]
      ],
      piezas: [
        ["vado da Marta", ["vado con Marta", "Es «voy con Marta», las dos personas juntas. Va a la casa de Marta: *da*."], ["va da Marta", "*Va* es otra persona. Habla de sí: *vado*."]],
        ["studiamo italiano", ["studiano italiano", "Es «estudian», ellos. Quien habla está incluido: *studiamo*."], ["studiavamo italiano", "Es «estudiábamos», antes. Lo siguen haciendo: *studiamo*."]],
        ["da due mesi", ["tra due mesi", "Es «dentro de dos meses». Empezaron hace dos: *da*."], ["per due mesi", "Es «durante dos meses», con final. Empezaron y siguen: *da*."]],
        ["per Firenze", ["da Firenze", "Es «desde Firenze». Va para allá: *per*."], ["in Firenze", "Se oye *per*: con *parto*, el lugar adonde vas lleva *per*."]],
        ["a piedi", ["in piedi", "*In piedi* es «parado». Caminando es *a piedi*."], ["ai piedi", "Es «a los pies» de algo. Para ir caminando se dice *a piedi*."]],
        ["resto a casa", ["resta a casa", "Es «se queda», otra persona. Habla de sí: *resto*."], ["torno a casa", "Es «vuelvo a casa». El domingo no sale: *resto*."]]
      ]
    },
    10: {
      cambios: [
        ["lavoro", "bar", "Lo ve en el trabajo, *lavoro*, no en el bar."],
        ["stasera", "domani", "La llama esta noche, *stasera*. *Domani* es mañana."],
        ["sabato", "venerdì", "Los primos van el sábado, *sabato*. *Venerdì* es viernes."],
        ["pranzo", "cena", "*Pranzo* es el almuerzo y *cena*, la cena."],
        ["foto", "lettere", "Le manda fotos, no cartas. *Lettere* son cartas."],
        ["sei", "sette", "A las seis, *sei*. Las dos empiezan igual: el final decide."]
      ],
      piezas: [
        ["lo conosco bene", ["la conosco bene", "Habla de Marco, un varón: *lo*. *La* sería ella."], ["lo conosce bene", "El que conoce es él mismo que habla: *conosco*. *Conosce* es «conoce», otra persona."]],
        ["La chiamo stasera", ["Le chiamo stasera", "*Le* sería «las», a varias. Anna es una sola: *la*."], ["La chiama stasera", "*Chiama* es «llama», otra persona. Acá llama el que habla: *chiamo*."]],
        ["le racconto tutto", ["la racconto tutto", "Le cuenta algo **a** ella: *le*. *La* es para «la veo», «la llamo»."], ["gli racconto tutto", "*Gli* es para un varón. A Anna, *le*."]],
        ["Li vedo il sabato", ["Le vedo il sabato", "*Le* sería para mujeres. Los primos, *i cugini*, son *li*."], ["Li vede il sabato", "*Vede* es «ve», otra persona. El que habla dice *vedo*."]],
        ["gli mando molte foto", ["le mando molte foto", "Es a Paolo, un varón: *gli*. *Le* es «a ella»."], ["mi manda molte foto", "Sería al revés: «me manda». Acá las fotos las manda el que habla."]],
        ["Ci vediamo", ["Vi vediamo", "*Vi vediamo* es «los vemos a ustedes». Para «nos vemos» va *ci*."], ["Ci vedremo", "*Ci vedremo* es «nos vamos a ver». Para despedirse va el presente, *ci vediamo*."]]
      ]
    },
    11: {
      cambios: [
        ["panino", "gelato", "Comió un sánguche, *panino*. *Gelato* es helado."],
        ["sette", "otto", "El tren era a las siete, *sette*. *Otto* es ocho."],
        ["sei", "sette", "Trabajó hasta las seis, *sei*. *Sette* es siete."],
        ["sabato", "venerdì", "Hoy es sábado, *sabato*. *Venerdì* es viernes."],
        ["due", "tre", "Charlaron dos horas, *due*. *Tre* es tres."],
        ["vino", "birra", "Tomaron vino, *vino*. *Birra* es cerveza."]
      ],
      piezas: [
        ["ho avuto", ["ha avuto", "Es «tuvo», otra persona. Cuenta su propio día: *ho*."], ["ho voluto", "*Voluto* es «querido». Dice *avuto*, tuve."]],
        ["ho preso il treno", ["ho perso il treno", "Es «perdí el tren». Dice que lo tomó: *preso*."], ["ha preso il treno", "Es «tomó el tren», otra persona. Habla de sí: *ho*."]],
        ["sono arrivato", ["sono arrivata", "Lo diría una mujer. Se oye *arrivato*, con o."], ["sono arrivati", "Sería que llegaron varios. Llegó uno: *sono arrivato*."]],
        ["abbiamo parlato", ["abbiamo pagato", "Es «pagamos». Dice *parlato*: charlaron."], ["avevamo parlato", "Es «habíamos hablado», antes de otra cosa. Cuenta lo de ayer: *abbiamo*."]],
        ["Sono tornato", ["Siamo tornati", "Es «volvimos». Volvió solo: *sono tornato*."], ["Sono restato", "Es «me quedé». Dice que volvió: *tornato*."]],
        ["ho dormito", ["ho dovuto", "*Dovuto* es «tuve que». Dice *dormito*, dormí."], ["ha dormito", "Es «durmió», otra persona. Habla de sí: *ho*."]]
      ]
    },
    12: {
      cambios: [
        ["mezza", "venti", "Se levanta a las siete y media, *mezza*. *Venti* es y veinte."],
        ["doccia", "treccia", "Se ducha, *doccia*. *Treccia* es una trenza."],
        ["i denti", "le mani", "Se lava los dientes, *i denti*. *Le mani* son las manos."],
        ["sempre", "spesso", "La mamá se lo dice siempre, *sempre*. *Spesso* es seguido."],
        ["qualcosa", "frutta", "Le dice que coma algo, *qualcosa*, no fruta."],
        ["sera", "notte", "Le pasa a la tardecita, *sera*. *Notte* es la noche."]
      ],
      piezas: [
        ["si sveglia", ["mi sveglio", "Es «me despierto». Habla de Sara: *si sveglia*."], ["la sveglia", "Es «la despierta» o «el despertador». Se despierta ella: *si*."]],
        ["si alza", ["si alzava", "Es «se levantaba», antes. Es lo de todos los días: *si alza*."], ["ti alzi", "Es «te levantás»: le hablaría a Sara. Habla de ella: *si alza*."]],
        ["si veste in fretta", ["mi vesto in fretta", "Es «me visto». La que se viste es Sara: *si veste*."], ["si veste di fretta", "Quiere decir casi lo mismo, pero se oye *in*."]],
        ["La mamma le dice", ["La mamma gli dice", "*Gli* es «a él». A Sara, que es mujer, se le dice *le*."], ["La mamma lo dice", "Es «la mamá lo dice»: *lo* es la cosa dicha. Acá es «le dice» a ella: *le*."]],
        ["non lavorare troppo", ["non lavorate troppo", "Se lo diría a varias personas. A Sara sola: *non lavorare*."], ["non lavorerai troppo", "Es «no vas a trabajar mucho». Es un consejo: *non lavorare*."]],
        ["si addormenta", ["si addormentava", "Es «se dormía», antes. Habla de ahora: *si addormenta*."], ["ti addormenti", "Es «te dormís»: le hablaría a Sara. Habla de ella: *si*."]]
      ]
    },
    14: {
      cambios: [
        ["italiana", "messicana", "Le gusta la cocina italiana, *italiana*, no la mexicana."],
        ["amaro", "freddo", "No le gusta el café amargo, *amaro*. *Freddo* es frío."],
        ["fratello", "cugino", "Habla de su hermano, *fratello*. *Cugino* es primo."],
        ["sera", "mattina", "La madre lee a la tardecita, *sera*. *Mattina* es la mañana."],
        ["parco", "lago", "Pasean por el parque, *parco*. *Lago* es lago."],
        ["gelato", "aperitivo", "Después toman un helado, *gelato*, no un aperitivo."]
      ],
      piezas: [
        ["Mi piacciono anche", ["Mi piace anche", "Va con una sola cosa. Los dulces son varios: *piacciono*."], ["Ti piacciono anche", "Es «a vos te gustan». Habla de sí: *mi*."]],
        ["gli piacciono", ["ci piacciono", "Es «nos gustan». Habla del hermano: *gli*."], ["gli piacevano", "Es «le gustaban», antes. Le siguen gustando: *piacciono*."]],
        ["non le piacciono", ["non gli piacciono", "*Gli* es «a él». Es la madre: *le*."], ["non le piace", "Va con una sola cosa. Las películas son varias: *piacciono*."]],
        ["E a te", ["E a me", "Es «¿y a mí?». Pregunta por la otra persona: *te*."], ["E a voi", "Es «¿y a ustedes?». Le habla a uno solo: *te*."]],
        ["A noi piace", ["A voi piace", "Es «a ustedes les gusta». Cuenta lo de su familia: *noi*."], ["A loro piace", "Es «a ellos les gusta». Quien habla se incluye: *noi*."]],
        ["stiamo bene insieme", ["stanno bene insieme", "Es «la pasan bien», ellos. Quien habla se incluye: *stiamo*."], ["stavamo bene insieme", "Es «la pasábamos bien», antes. Habla de ahora: *stiamo*."]]
      ]
    },
    15: {
      cambios: [
        ["sabbia", "strada", "Corría por la arena, *sabbia*. *Strada* es la calle."],
        ["Un giorno", "Una sera", "Dice *un giorno*, un día. *Una sera* es una tardecita."],
        ["mamma", "zia", "Lo dice la mamá, *mamma*. *Zia* es la tía."],
        ["dodici", "tredici", "Comían a las doce, *dodici*. *Tredici* es trece."],
        ["correvo", "camminavo", "Iba corriendo, *correvo*. *Camminavo* es caminaba."],
        ["strana", "triste", "Fue un verano raro, *strana*. *Triste* es triste."]
      ],
      piezas: [
        ["abitavo", ["abitava", "Es «vivía» él o ella. Cuenta de sí: *abitavo*."], ["abitavi", "Es «vivías», hablándole a otro. Cuenta de sí: *abitavo*."]],
        ["andavo in spiaggia", ["andavano in spiaggia", "Es «iban», ellos. Acá dice «yo iba»: *andavo*."], ["andrò in spiaggia", "Es «voy a ir a la playa». Es un recuerdo: *andavo*."]],
        ["giocavamo", ["giocavano", "Es «jugaban», ellos. Quien habla también jugaba: *giocavamo*."], ["giochiamo", "Es «jugamos», ahora. Es un recuerdo: *giocavamo*."]],
        ["sono caduto", ["sono caduta", "Lo diría una mujer. Se oye *caduto*, con o."], ["sono seduto", "Es «estoy sentado». Dice que se cayó: *caduto*."]],
        ["ha detto", ["ha letto", "Es «leyó». Dice *detto*, dijo."], ["ho detto", "Es «dije». La que habla es la mamá: *ha*."]],
        ["ho giocato poco", ["ha giocato poco", "Es «jugó poco», otra persona. Habla de sí: *ho*."], ["ho giocato dopo", "Es «jugué después». Dice *poco*."]]
      ]
    },
    16: {
      cambios: [
        ["due minuti", "dieci minuti", "Se lavó en dos minutos, *due*. *Dieci* es diez."],
        ["colazione", "giacca", "Salió sin desayunar, *colazione*. *Giacca* es saco."],
        ["ufficio", "banca", "Se dio cuenta en la oficina, *ufficio*. *Banca* es el banco."],
        ["Marco", "Mario", "El nombre es *Marco*, con c. Se oye distinto de *Mario*."],
        ["centro", "piazza", "Se encontraron en el centro, *centro*. *Piazza* es plaza."],
        ["felice", "stanca", "Se durmió contenta, *felice*. *Stanca* es cansada."]
      ],
      piezas: [
        ["mi sono svegliata", ["mi sono svegliato", "Lo diría un varón. Habla una mujer: *svegliata*."], ["si è svegliata", "Es «se despertó» otra. Cuenta de sí: *mi sono*."]],
        ["non ho sentito", ["non ha sentito", "Es «no escuchó», otra persona. Habla de sí: *ho*."], ["non ho servito", "Es «no serví». Dice *sentito*, escuché."]],
        ["mi sono accorta", ["mi sono accorto", "Lo diría un varón. Se oye *accorta*, con a."], ["ti sei accorta", "Es «te diste cuenta». Se dio cuenta la que habla: *mi sono*."]],
        ["si sono messi a ridere", ["si sono messi a leggere", "Es «se pusieron a leer». Dice *ridere*, reír."], ["ci siamo messi a ridere", "Es «nos pusimos a reír». Se rieron ellos: *si sono*."]],
        ["ci siamo divertiti", ["si sono divertiti", "Es «se divirtieron», otros. La que habla se incluye: *ci siamo*."], ["vi siete divertiti", "Es «se divirtieron ustedes». Cuenta lo suyo: *ci siamo*."]],
        ["Mi sono addormentata", ["Si è addormentata", "Es «se durmió», otra. Habla de sí: *mi sono*."], ["Mi sono addormentato", "Lo diría un varón. Se oye *addormentata*."]]
      ]
    },
    17: {
      cambios: [
        ["campagna", "montagna", "La casa está en el campo, *campagna*. *Montagna* es la montaña."],
        ["mare", "lago", "Van al mar, *mare*. *Lago* es lago."],
        ["parenti", "cugini", "Habla de parientes, *parenti*. *Cugini* son primos."],
        ["Spagna", "Francia", "Otros vienen de España, *Spagna*, no de Francia."],
        ["cappello", "gelato", "Laura es la del sombrero, *cappello*. *Gelato* es helado."],
        ["Quest'anno", "Quest'estate", "Le toca este año, *quest'anno*. *Quest'estate* es este verano."]
      ],
      piezas: [
        ["Guarda queste foto", ["Guardo queste foto", "Es «miro estas fotos». Le pide a la otra persona que mire: *guarda*."], ["Guarda quelle foto", "Es «mirá aquellas fotos», las de allá. Se oye *queste*, estas."]],
        ["è la nostra tradizione", ["è la vostra tradizione", "Es «la tradición de ustedes». Es la de su familia: *nostra*."], ["è la loro tradizione", "Es «la tradición de ellos». Quien habla se incluye: *nostra*."]],
        ["Alcuni parenti vengono", ["Alcuni parenti vanno", "Es «algunos parientes van». Vienen adonde está quien habla: *vengono*."], ["Alcuni parenti vennero", "Es «algunos vinieron», hace tiempo. Pasa cada verano: *vengono*."]],
        ["altri dalla Spagna", ["altri dalla spiaggia", "Es «otros desde la playa». Dice *Spagna*, España."], ["altre dalla Spagna", "Serían todas mujeres. Habla de parientes en general: *altri*."]],
        ["ognuno porta", ["qualcuno porta", "Es «alguien trae». Traen todos, cada uno: *ognuno*."], ["ognuno parte", "Es «cada uno se va». Dice *porta*, trae."]],
        ["tocca a me", ["tocca a te", "Es «te toca a vos». Le toca a quien habla: *me*."], ["toccava a me", "Es «me tocaba». Es este año y falta hacerlo: *tocca*."]]
      ]
    },
    18: {
      cambios: [
        ["discoteca", "piscina", "No va nunca al boliche, *discoteca*. *Piscina* es la pileta."],
        ["cinema", "teatro", "Nombra el cine, *cinema*. *Teatro* es teatro."],
        ["difficile", "pesante", "Dice que la semana es difícil, *difficile*. *Pesante* es pesada."],
        ["poco", "male", "Duerme poco, *poco*. *Male* es mal."],
        ["Domenica", "Sabato", "Es el domingo, *domenica*. *Sabato* es sábado."],
        ["letto", "casa", "Se queda en la cama, *letto*, no solo en casa."]
      ],
      piezas: [
        ["mi propone", ["ti propone", "Es «te propone». Le propone a quien habla: *mi*."], ["mi proponeva", "Es «me proponía», antes. Lo sigue haciendo: *propone*."]],
        ["non conosco nessuno", ["non conosce nessuno", "Es «no conoce a nadie», otra persona. Habla de sí: *conosco*."], ["non conosco nessuna", "Sería «a ninguna». Se oye *nessuno*, a nadie."]],
        ["Non ho niente", ["Non ha niente", "Es «no tiene nada», otra persona. Habla de sí: *ho*."], ["Non c'è niente", "Es «no hay nada». Se oye *ho*, «tengo»."]],
        ["Non mi interessa", ["Non ti interessa", "Es «no te interesa». Habla de sí: *mi*."], ["Non mi interessava", "Es «no me interesaba», antes. Es esta semana: *interessa*."]],
        ["dormo poco", ["dormi poco", "Es «dormís poco». Habla de sí: *dormo*."], ["dormo dopo", "Es «duermo después». Dice *poco*."]],
        ["resto a letto", ["resta a letto", "Es «se queda», otra persona. Habla de sí: *resto*."], ["leggo a letto", "Es «leo en la cama». Dice *resto*, me quedo."]]
      ]
    },
    19: {
      cambios: [
        ["ieri", "sabato", "No contesta desde ayer, *ieri*. *Sabato* es sábado."],
        ["Genova", "Livorno", "El barco sale de *Genova*, no de *Livorno*, otro puerto."],
        ["dieci", "sei", "Se quedan diez días, *dieci*. *Sei* es seis."],
        ["pesce", "gelato", "Van a comer pescado, *pesce*. *Gelato* es helado."],
        ["mattina", "sera", "Se meten al mar a la mañana, *mattina*. *Sera* es la tardecita."],
        ["tempo", "soldi", "Depende de si hay tiempo, *tempo*. *Soldi* es plata."]
      ],
      piezas: [
        ["andrò", ["andrà", "Es «va a ir», otra persona. Viaja quien habla: *andrò*."], ["andrei", "Es «iría», si pudiera. Es un plan firme: *andrò*."]],
        ["Prenderemo", ["Prenderete", "Es «van a tomar ustedes». Quien habla se incluye: *prenderemo*."], ["Prenderanno", "Es «van a tomar» ellos. Quien habla se incluye: *prenderemo*."]],
        ["faremo il bagno", ["faremmo il bagno", "Es «nos meteríamos al agua», si se pudiera. Es un plan: *faremo*, con una m corta."], ["fanno il bagno", "Es «se meten al agua», otros y ahora. Es un plan propio: *faremo*."]],
        ["sarà già in vacanza", ["sarò già in vacanza", "Es «ya voy a estar de vacaciones». Supone algo de Marco: *sarà*."], ["era già in vacanza", "Es «ya estaba de vacaciones». Acá supone algo de ahora: *sarà*."]],
        ["avrà dimenticato", ["avrò dimenticato", "Es «me habré olvidado». Supone algo de Marco: *avrà*."], ["aveva dimenticato", "Es «se había olvidado», y lo da por seguro. Acá supone: *avrà*."]],
        ["vi racconterò", ["ti racconterò", "Es «te voy a contar», a uno solo. Les habla a varios: *vi*."], ["vi racconterà", "Es «les va a contar» otra persona. Cuenta quien habla: *racconterò*."]]
      ]
    },
    20: {
      cambios: [
        ["maggio", "marzo", "Las fechas son en mayo, *maggio*. *Marzo* es marzo."],
        ["mare", "porto", "Pide vista al mar, *mare*. *Porto* es el puerto."],
        ["risposta", "telefonata", "Espera una respuesta, *risposta*. *Telefonata* es un llamado."],
        ["nove", "sette", "Llegan a las nueve, *nove*. *Sette* es siete."],
        ["lavoro", "viaggio", "Salen después del trabajo, *lavoro*. *Viaggio* es viaje."],
        ["Buongiorno", "Buonasera", "Saluda con *buongiorno*, buen día. *Buonasera* es buenas tardes."]
      ],
      piezas: [
        ["vorrei prenotare", ["vorrà prenotare", "Es «va a querer reservar», otra persona. Pide quien escribe: *vorrei*."], ["vorrebbe prenotare", "Es «querría reservar», otra persona. Pide quien escribe: *vorrei*."]],
        ["Sarebbe possibile", ["Sarebbero possibili", "Va con varias cosas. Pregunta por una sola: *sarebbe possibile*."], ["Sarà possibile", "Es «¿va a ser posible?». Se oye *sarebbe*, «¿sería?», que es más delicado."]],
        ["Mi piacerebbe", ["Mi piacerà", "Es «me va a gustar». Dice *piacerebbe*, «me gustaría»."], ["Ti piacerebbe", "Es «te gustaría». Quiere saber quien escribe: *mi*."]],
        ["Potrebbe dirmi", ["Potresti dirmi", "Es «¿podrías decirme?», de vos. Al hotel le habla de usted: *potrebbe*."], ["Potrebbe dirci", "Es «¿podría decirnos?». Se oye *dirmi*, decirme."]],
        ["Noi arriveremmo", ["Noi arriveremo", "Es «vamos a llegar», seguro. Se oye la m larga, *arriveremmo*: «llegaríamos»."], ["Noi arrivavamo", "Es «llegábamos», antes. Habla de lo que piensan hacer."]],
        ["potreste tenere", ["potrebbe tenere", "Es «¿podría?», a una sola persona. Acá les habla a los del hotel: *potreste*."], ["potremmo tenere", "Es «¿podríamos tener?». El favor lo tiene que hacer el hotel: *potreste*."]]
      ]
    },
    21: {
      cambios: [
        ["un'ora", "mezz'ora", "Se queda una hora, *un'ora*. *Mezz'ora* es media hora."],
        ["due", "tre", "Hoy lleva dos kilos, *due*. *Tre* es tres."],
        ["sei", "sette", "Compra seis huevos, *sei*. *Sette* es siete."],
        ["formaggio", "pesce", "La cola es en el puesto del queso, *formaggio*. *Pesce* es pescado."],
        ["pomodori", "limoni", "Lo que ya tiene son tomates, *pomodori*. *Limoni* son limones."],
        ["angolo", "albergo", "Es el bar de la esquina, *angolo*. *Albergo* es hotel."]
      ],
      piezas: [
        ["ci vado", ["ne vado", "*Ne* va en «me voy de ahí», *me ne vado*. «Voy allá» es *ci vado*."], ["ci vedo", "Es «ahí veo». Dice *vado*, voy."]],
        ["ne prendo", ["le prendo", "Es «las llevo», todas. Lleva una parte, dos kilos: *ne*."], ["ne prende", "Es «lleva de eso», otra persona. Habla de sí: *prendo*."]],
        ["Ne compro sei", ["Le compro sei", "Es «le compro seis», a ella. «Compro seis de esos» es *ne*."], ["Ne compra sei", "Es «compra seis», otra persona. Habla de sí: *compro*."]],
        ["lo prendo", ["la prendo", "*La* es para algo femenino. El pan es *il pane*: *lo*."], ["li prendo", "*Li* es para varias cosas. El pan es uno: *lo*."]],
        ["ma ne vale la pena", ["ma non vale la pena", "Diría lo contrario, que no conviene. Se oye *ne*."], ["ma ne valeva la pena", "Es «pero valía la pena», antes. Habla de siempre: *vale*."]],
        ["ci penso", ["ne penso", "Va en «qué opino de eso». «Pienso en eso» es *ci penso*."], ["ci pensa", "Es «piensa en eso», otra persona. Habla de sí: *penso*."]]
      ]
    },
    22: {
      cambios: [
        ["Sabato", "Venerdì", "El cumpleaños es el sábado, *sabato*. *Venerdì* es viernes."],
        ["ricette", "viaggi", "El libro es de recetas, *ricette*. *Viaggi* son viajes."],
        ["nonna", "zia", "La torta la hace la abuela, *nonna*. *Zia* es la tía."],
        ["stasera", "domani", "Lo manda esta noche, *stasera*. *Domani* es mañana."],
        ["vicino", "portiere", "Las sillas las presta el vecino, *vicino*. *Portiere* es el portero."],
        ["lunedì", "giovedì", "Lleva las fotos el lunes, *lunedì*. *Giovedì* es jueves."]
      ],
      piezas: [
        ["gliel'ho già comprato", ["te l'ho già comprato", "Es «ya te lo compré». El regalo es para Giulia: *gliel'ho*."], ["gliel'ha già comprato", "Es «ya se lo compró», otra persona. Lo compró quien habla: *ho*."]],
        ["glielo do", ["glieli do", "Es «se los doy», varios. El regalo es uno: *glielo*."], ["te lo do", "Es «te lo doy». Se lo da a Giulia: *glielo*."]],
        ["Me la prepara", ["Te la prepara", "Es «te la prepara». La ayuda es para quien habla: *me*."], ["Me la preparo", "Es «me la preparo», sin ayuda. La hace la abuela: *prepara*."]],
        ["glielo mando", ["glielo manda", "Es «se lo manda», otra persona. Lo manda quien habla: *mando*."], ["me lo mandi", "Es «me lo mandás». Acá quien habla se lo manda a Marco."]],
        ["ce le presta", ["ce li presta", "*Li* sería para algo masculino. Las sillas son *le sedie*: *le*."], ["ve le presta", "Es «se las presta a ustedes». «Nos las presta» es *ce*."]],
        ["Te le porto", ["Te lo porto", "Es «te lo llevo», una sola cosa. Son las fotos: *le*."], ["Ve le porto", "Es «se las llevo a ustedes». Le habla a uno solo: *te*."]]
      ]
    },
    23: {
      cambios: [
        ["antica", "tranquilla", "Dice que Roma es más antigua, *antica*. *Tranquilla* es tranquila."],
        ["mondo", "continente", "La mejor del mundo, *mondo*. *Continente* es continente."],
        ["migliore", "più forte", "Dice que es mejor, *migliore*. *Più forte* es más fuerte."],
        ["bellissima", "stupenda", "Dice *bellissima*, hermosísima. *Stupenda* es estupenda."],
        ["traffico", "clima", "Se queja del tránsito, *traffico*, no del clima."],
        ["amo", "adoro", "Dice *le amo*, las amo. *Adoro* es «me encantan»."]
      ],
      piezas: [
        ["di Roma", ["che Roma", "Para comparar dos lugares con «más que» se usa *di*, y es lo que se oye."], ["da Roma", "Es «desde Roma». Para comparar se oye *di*."]],
        ["che a Buenos Aires", ["di Buenos Aires", "Sería «que Buenos Aires». Compara «en Roma» con «en Buenos Aires», y va *che a*."], ["che in Buenos Aires", "Se oye *che a*: con una ciudad, «en» se dice *a*."]],
        ["è migliore", ["è il migliore", "Es «es el mejor» de todos. Dice solo que es mejor: *è migliore*."], ["è minore", "*Minore* es «menor». Dice *migliore*, mejor."]],
        ["è la più buona", ["è la più nuova", "Es «la más nueva». Dice *buona*, buena."], ["è il più buono", "Sería para algo masculino. La carne es *la carne*: *la più buona*."]],
        ["è peggiore", ["è il peggiore", "Es «es el peor» de todos. Dice «peor que lo esperado»: *è peggiore*."], ["è maggiore", "*Maggiore* es «mayor». Dice *peggiore*, peor."]],
        ["le amo", ["la amo", "Sería una sola. Son las dos ciudades: *le*."], ["li amo", "*Li* es para algo masculino. Las ciudades son *le*."]]
      ]
    },
    24: {
      cambios: [
        ["severo", "nervoso", "El jefe es exigente, duro: *severo*. *Nervoso* es nervioso."],
        ["stanco", "stressato", "Cree que está cansado, *stanco*. *Stressato* es estresado."],
        ["presto", "bene", "Espera que entienda pronto, *presto*. *Bene* es bien."],
        ["caffè", "tè", "Propone charlar con un café, *caffè*, no con un té."],
        ["bravo", "buon", "Dice *bravo*, que es capaz. *Buon* es bueno."],
        ["cercare", "trovare", "Tiene que buscar, *cercare*. *Trovare* es encontrar."]
      ],
      piezas: [
        ["che tu abbia", ["che lui abbia", "Es «que él tenga». Le habla a Luca de vos: *tu*."], ["che tu avessi", "Es «que tuvieras», antes. Habla de ahora: *abbia*."]],
        ["che capisca", ["che capisce", "Se oye *capisca*, la forma que va después de «espero que»."], ["che capisco", "Es «que entiendo», yo. El que tiene que entender es el jefe."]],
        ["che tu parli", ["che lui parli", "Es «que hable él». El consejo es para Luca: *tu*."], ["che tu parta", "Es «que te vayas». Dice *parli*, hables."]],
        ["che voglia perdere", ["che voglio perdere", "Es «que quiero perder», yo. Habla del jefe: *voglia*."], ["che volesse perdere", "Es «que quisiera perder», antes. Habla de ahora: *voglia*."]],
        ["devi cercare", ["deve cercare", "Es «tiene que buscar»: de usted, o el jefe. A Luca lo trata de vos: *devi*."], ["devo cercare", "Es «tengo que buscar», yo. El que busca es Luca: *devi*."]],
        ["io ci sono", ["io ci sto", "Es «yo me sumo, acepto». Para «acá estoy» dice *ci sono*."], ["io ci sarò", "Es «yo voy a estar». Dice que está ahora: *ci sono*."]]
      ]
    },
    25: {
      cambios: [
        ["aziende", "banche", "Habla de las empresas, *aziende*. *Banche* son bancos."],
        ["qualcuno", "il capo", "Lo espera alguien, *qualcuno*. *Il capo* es el jefe."],
        ["scegliere", "decidere", "Que cada uno pueda elegir, *scegliere*. *Decidere* es decidir."],
        ["lavoro", "mestiere", "Dice *lavoro*, trabajo. *Mestiere* es oficio."],
        ["troppo", "spesso", "Teme distraerse demasiado, *troppo*. *Spesso* es seguido."],
        ["i colleghi", "gli amici", "La pausa es con los compañeros, *i colleghi*. *Gli amici* son los amigos."]
      ],
      piezas: [
        ["sia comodo", ["sia comoda", "Sería algo femenino. Habla de trabajar en casa: *comodo*."], ["sarà comodo", "Es «va a ser cómodo». Opina de ahora: *sia*."]],
        ["lavorino di più", ["lavorano di più", "Quiere decir casi lo mismo, pero después de *sembra che* se oye *lavorino*."], ["lavorassero di più", "Es «trabajaran más», antes. Habla de ahora: *lavorino*."]],
        ["le aziende vogliano", ["le aziende volessero", "Es «las empresas quisieran», antes. Habla de ahora: *vogliano*."], ["le aziende possano", "Es «las empresas puedan». Duda de que quieran: *vogliano*."]],
        ["ognuno possa", ["ognuno passa", "Es «cada uno pasa». Dice *possa*, pueda."], ["ognuno potesse", "Es «cada uno pudiera», antes o como deseo. Con *bisogna che* se oye *possa*."]],
        ["mi distragga", ["mi distrugga", "*Distrugga* es «destruya». El miedo es distraerse: *distragga*."], ["si distragga", "Es «se distraiga», otra persona. Habla de sí: *mi*."]],
        ["mi manca", ["ti manca", "Es «te falta». Extraña quien habla: *mi*."], ["mi mancherà", "Es «voy a extrañar». Ya lo extraña ahora: *manca*."]]
      ]
    },
    27: {
      cambios: [
        ["piccola", "nuova", "La agencia es chica, *piccola*. *Nuova* es nueva."],
        ["preciso", "deciso", "Es prolijo, exacto: *preciso*. *Deciso* es decidido."],
        ["otto", "nove", "Llega a las ocho, *otto*. *Nove* es nueve."],
        ["lentamente", "dolcemente", "Habla despacio, *lentamente*. *Dolcemente* es con dulzura."],
        ["nervosi", "noiosi", "Los clientes se ponen nerviosos, *nervosi*. *Noiosi* es pesados, aburridos."],
        ["riposare", "dormire", "Le dijo que descanse, *riposare*. *Dormire* es dormir."]
      ],
      piezas: [
        ["non conosco nessuno", ["non conosce nessuno", "Es «no conoce a nadie», el hermano. Opina quien habla: *conosco*."], ["non conosco nessuna", "Sería «a ninguna». Habla de la gente en general: *nessuno*."]],
        ["si siede", ["si vede", "Es «se ve». Dice *siede*, se sienta."], ["si sedeva", "Es «se sentaba», antes. Lo hace todos los días: *siede*."]],
        ["con i clienti", ["con il cliente", "Sería uno solo. Son varios: *i clienti*."], ["con i parenti", "Son los parientes. En la agencia habla con *clienti*."]],
        ["torna a casa", ["torno a casa", "Es «vuelvo a casa». El que vuelve es el hermano: *torna*."], ["tornava a casa", "Es «volvía», antes. Pasa ahora: *torna*."]],
        ["gli ho detto", ["le ho detto", "*Le* es «a ella». Es el hermano: *gli*."], ["mi ha detto", "Es «me dijo», al revés. El consejo lo da quien habla."]],
        ["che dovrebbe riposare", ["che dovrei riposare", "Es «que yo debería». El que tiene que descansar es él: *dovrebbe*."], ["che dovrà riposare", "Es «que va a tener que». Es un consejo suave: *dovrebbe*."]]
      ]
    },
    28: {
      cambios: [
        ["traffico", "rumore", "El problema es el tránsito, *traffico*. *Rumore* es el ruido."],
        ["scuole", "negozi", "En la lista están las escuelas, *scuole*. *Negozi* son negocios."],
        ["pulita", "fresca", "El aire es limpio, *pulita*. *Fresca* es fresco."],
        ["macchina", "moto", "Hay que usar el auto, *macchina*, no la moto."],
        ["cambiare", "ballare", "Tiene ganas de cambiar, *cambiare*. *Ballare* es bailar."],
        ["giovane", "libero", "Habla de cuando uno es joven, *giovane*. *Libero* es libre."]
      ],
      piezas: [
        ["è meglio vivere", ["è meglio venire", "Es «es mejor venir». Dice *vivere*, vivir."], ["era meglio vivere", "Es «era mejor vivir», antes. Opina de ahora: *è*."]],
        ["ci sono più servizi", ["ci siano più servizi", "Es «haya», como después de «creo que». Acá lo afirma: *ci sono*."], ["ci saranno più servizi", "Es «va a haber». Habla de ahora: *ci sono*."]],
        ["bisogna usare", ["bisognava usare", "Es «había que usar», antes. Es ahora: *bisogna*."], ["bisogna lasciare", "Es «hay que dejar». Dice *usare*, usar."]],
        ["di conoscere gente", ["a conoscere gente", "Después de *ha voglia* se oye *di*."], ["di riconoscere gente", "Es «reconocer gente». Habla de conocer gente nueva: *conoscere*."]],
        ["io resto", ["io resterò", "Es «me voy a quedar». Dice *resto*, lo de ahora."], ["io presto", "*Presto* es «presto» o «pronto». Dice *resto*, me quedo."]],
        ["uno può sempre", ["uno vuol sempre", "Es «uno siempre quiere». Dice *può*, puede."], ["uno potrà sempre", "Es «uno siempre va a poder». Habla de ahora: *può*."]]
      ]
    },
    29: {
      cambios: [
        ["notizie", "novità", "Dice *notizie*, noticias. *Novità* son novedades."],
        ["cugini", "vicini", "Faltaron los primos, *cugini*. *Vicini* son vecinos."],
        ["Australia", "Austria", "Se fue a Australia, *Australia*. *Austria* está en Europa."],
        ["sabato", "venerdì", "La fiesta fue el sábado, *sabato*. *Venerdì* es viernes."],
        ["invito", "indirizzo", "Espera que les haya llegado la invitación, *invito*. *Indirizzo* es la dirección."],
        ["festa", "cena", "Lo del sábado fue una fiesta, *festa*. *Cena* es una cena."]
      ],
      piezas: [
        ["Sono contenta", ["Sono contento", "Lo diría un varón. Se oye *contenta*."], ["Siamo contente", "Es «estamos contentas», varias. Habla una sola: *sono*."]],
        ["che Marta abbia", ["che Marta avesse", "Es «que Marta tuviera», visto desde antes. Está contenta ahora: *abbia*."], ["che Marta aveva", "Es «que Marta había». Después de «estoy contenta de que» se oye *abbia*."]],
        ["se lo meritava", ["se la meritava", "*La* sería algo femenino. El trabajo es *il lavoro*: *lo*."], ["me lo meritavo", "Es «me lo merecía yo». Habla de Marta: *se*."]],
        ["non siano venuti", ["non siano venute", "Serían todas mujeres. Los primos, *i cugini*, son *venuti*."], ["non siamo venuti", "Es «no vinimos». Faltaron los primos: *siano*."]],
        ["abbiano ricevuto", ["abbiamo ricevuto", "Es «hayamos recibido», nosotros. La recibieron ellos: *abbiano*."], ["avessero ricevuto", "Es «hubieran recibido», visto desde antes. Lo espera ahora: *abbiano*."]],
        ["si sia fidanzata", ["si sia fidanzato", "Sería un varón. Es Anna: *fidanzata*."], ["si era fidanzata", "Es «se había puesto de novia», antes. Es la novedad de ahora: *sia*."]]
      ]
    },
    30: {
      cambios: [
        ["dottore", "chirurgo", "Querían que fuera un buen médico, *dottore*. *Chirurgo* es cirujano."],
        ["pianoforte", "violino", "La madre quería el piano, *pianoforte*, no el violín."],
        ["pomeriggio", "giovedì", "Iba a clase todas las tardes, *pomeriggio*. *Giovedì* es jueves."],
        ["calcio", "carte", "Quería jugar al fútbol, *calcio*. *Carte* son las cartas."],
        ["libertà", "possibilità", "Quiere la misma libertad, *libertà*. *Possibilità* es posibilidad."],
        ["felici", "sereni", "Quiere que sean felices, *felici*. *Sereni* es tranquilos."]
      ],
      piezas: [
        ["che studiassi", ["che studiasse", "Es «que estudiara» él o ella. Querían que estudiara quien habla: *studiassi*."], ["che studiaste", "Es «que estudiaran ustedes». Habla de sí: *studiassi*."]],
        ["mi mandava", ["mi mandò", "Es «me mandó», una vez. Era cada tarde: *mandava*."], ["ci mandava", "Es «nos mandaba». Habla de sí: *mi*."]],
        ["che mi lasciassero", ["che mi lasciasse", "Es «que me dejara», una sola persona. Son los padres: *lasciassero*."], ["che ci lasciassero", "Es «que nos dejaran». Pide por sí: *mi*."]],
        ["che avessero", ["che avesse", "Es «que hubiera» hablado uno solo. Hablaron ellos: *avessero*."], ["che avevano", "Es «que habían». Después de «no sabía que» se oye *avessero*."]],
        ["scegliessero", ["scegliessimo", "Es «que eligiéramos». Eligen los hijos: *scegliessero*."], ["sceglieranno", "Es «van a elegir». Es un deseo, con *vorrei che*: *scegliessero*."]],
        ["avessi avuto", ["avrei avuto", "Es «habría tenido». Después de *magari* se oye *avessi*."], ["avesse avuto", "Es «hubiera tenido» él o ella. El deseo es propio: *avessi*."]]
      ]
    },
    31: {
      cambios: [
        ["studiare", "viaggiare", "Tendría que haber estudiado, *studiare*. *Viaggiare* es viajar."],
        ["coraggio", "tempo", "Le faltó valor, *coraggio*. *Tempo* es tiempo."],
        ["lavoro", "orario", "Habla de un trabajo, *lavoro*. *Orario* es un horario."],
        ["sorella", "cugina", "Es su hermana, *sorella*. *Cugina* es prima."],
        ["Natale", "Pasqua", "Iba a venir en Navidad, *Natale*. *Pasqua* es Pascua."],
        ["tranquillo", "contento", "Habría estado más tranquilo, *tranquillo*. *Contento* es contento."]
      ],
      piezas: [
        ["avrei dovuto", ["avrai dovuto", "Es «habrás tenido que». Habla de sí: *avrei*."], ["avrei voluto", "Es «habría querido». Dice *dovuto*: «tendría que haber»."]],
        ["sarei andato", ["sarò andato", "Es «habré ido», como suposición. Es lo que no hizo: *sarei*."], ["sarei andata", "Lo diría una mujer. Se oye *andato*."]],
        ["che mi avrebbe aiutato", ["che mi avrebbero aiutato", "Es «que me iban a ayudar», varios. Es Marco solo: *avrebbe*."], ["che ti avrebbe aiutato", "Es «que te iba a ayudar». La ayuda era para quien habla: *mi*."]],
        ["non si è fatto vivo", ["non si è fatto vedere", "Es «no se dejó ver». Dice *vivo*: no dio señales."], ["non si era fatto vivo", "Es «no había dado señales», antes de otra cosa. Se oye *è*."]],
        ["sarebbe venuta", ["sarebbe venuto", "Sería un varón. Es la hermana: *venuta*."], ["sarebbe tornata", "Es «iba a volver». Dice *venuta*, venir."]],
        ["ci riprovo", ["ci riprova", "Es «lo intenta de nuevo», otra persona. Habla de sí: *riprovo*."], ["ci provo", "Es «lo intento», sin decir que es otra vez. Se oye *riprovo*."]]
      ]
    },
    32: {
      cambios: [
        ["otto", "nove", "Creía que salía a las ocho, *otto*. *Nove* es nueve."],
        ["mezza", "dieci", "Salió a las siete y media, *mezza*. *Dieci* es diez."],
        ["messaggio", "vocale", "Esperaba un mensaje, *messaggio*. Un *vocale* es un audio."],
        ["domenica", "sabato", "Anna pensaba que era el domingo, *domenica*. *Sabato* es sábado."],
        ["scritti", "sentiti", "Van a escribirse, *scritti*. *Sentiti* es hablarse."],
        ["divertente", "buffa", "Dice *divertente*, divertida. *Buffa* es graciosa, cómica."]
      ],
      piezas: [
        ["partisse", ["partissi", "Es «que saliera yo», o «vos». El que sale es el tren: *partisse*."], ["partiva", "Es «que salía». Después de «pensaba que» se oye *partisse*."]],
        ["mi avesse lasciato", ["ti avesse lasciato", "Es «te hubiera dejado». El mensaje era para quien habla: *mi*."], ["mi avrebbe lasciato", "Es «me iba a dejar». Creía que ya lo había dejado: *avesse*."]],
        ["che sarebbe arrivata", ["che sarebbe arrivato", "Sería un varón. Es Anna: *arrivata*."], ["che era arrivata", "Es «que había llegado». Sabía que iba a llegar: *sarebbe*."]],
        ["aveva capito", ["avevo capito", "Es «yo había entendido». La que entendió mal es Anna: *aveva*."], ["ha capito", "Es «entendió», sin el «había». Se oye *aveva*."]],
        ["Ci siamo fatti", ["Si sono fatti", "Es «se hicieron», ellos. Quien habla se incluye: *ci siamo*."], ["Ci siamo fatte", "Serían solo mujeres. Se oye *fatti*."]],
        ["ci saremmo scritti", ["ci saremo scritti", "Es «nos habremos escrito». Se oye la m larga, *saremmo*: lo que iban a hacer."], ["ci saremmo visti", "Es «nos íbamos a ver». Dice *scritti*, escribirse."]]
      ]
    },
    33: {
      cambios: [
        ["Toscana", "Sicilia", "La casa sería en *Toscana*, no en *Sicilia*."],
        ["mese", "anno", "Viajaría todos los meses, *mese*. *Anno* es año."],
        ["cucinare", "ballare", "Aprendería a cocinar, *cucinare*. *Ballare* es bailar."],
        ["Bologna", "Verona", "No habría ido a *Bologna*. *Verona* es otra ciudad."],
        ["leggere", "dormire", "Si llueve se queda leyendo, *leggere*. *Dormire* es dormir."],
        ["fiume", "lago", "Va en bici hasta el río, *fiume*. *Lago* es lago."]
      ],
      piezas: [
        ["Se vincessi", ["Se vincesse", "Es «si ganara» él o ella. Sueña quien habla: *vincessi*."], ["Se vincerei", "*Vincerei* es «ganaría». Después de *se* acá se oye *vincessi*."]],
        ["comprerei", ["comprerai", "Es «vas a comprar». Es el sueño de quien habla: *comprerei*."], ["comprerò", "Es «voy a comprar», seguro. Depende de ganar: *comprerei*."]],
        ["imparerei", ["impareremmo", "Es «aprenderíamos». Habla de sí: *imparerei*."], ["imparerò", "Es «voy a aprender». Es solo si tuviera tiempo: *imparerei*."]],
        ["non avrei conosciuto", ["non avrai conosciuto", "Es «no habrás conocido». Habla de sí: *avrei*."], ["non avevo conosciuto", "Es «no había conocido». Habla de lo que habría pasado: *avrei*."]],
        ["resto a casa", ["resterei a casa", "Es «me quedaría». Con *se domani piove* dice directo *resto*."], ["resti a casa", "Es «te quedás». Habla de sí: *resto*."]],
        ["mi chiedessero", ["mi chiedesse", "Es «me pidiera», una persona. Acá son varias: *chiedessero*."], ["ti chiedessero", "Es «te pidieran». Se lo pedirían a quien habla: *mi*."]]
      ]
    },
    34: {
      cambios: [
        ["carte", "scacchi", "Juega a las cartas, *carte*. *Scacchi* es ajedrez."],
        ["il quartiere", "il palazzo", "Dicen que cambió el barrio, *il quartiere*. *Il palazzo* es el edificio."],
        ["mattina", "sera", "Compra el pan a la mañana, *mattina*. *Sera* es la tardecita."],
        ["anziano", "allegro", "El panadero es un señor mayor, *anziano*. *Allegro* es alegre."],
        ["teatro", "albergo", "La chica trabaja en un teatro, *teatro*. *Albergo* es hotel."],
        ["nome", "cognome", "Los conoce por el nombre, *nome*. *Cognome* es el apellido."]
      ],
      piezas: [
        ["che mi piace", ["che mi piacciono", "Va con varias cosas. El barrio es uno: *piace*."], ["che ti piace", "Es «que te gusta». Habla de su gusto: *mi*."]],
        ["in cui", ["a cui", "Es «a la que». En la plaza se juega: *in cui*, «en la que»."], ["con cui", "Es «con la que». Se juega **en** la plaza: *in cui*."]],
        ["da cui", ["di cui", "Es «del que», como en «del que te hablé». «Al que le compro» es *da cui*."], ["a cui", "Es «al que», como cuando le das algo. Con *compro* se oye *da*."]],
        ["con la quale", ["con il quale", "Sería con un varón. Es una chica: *la quale*."], ["per la quale", "Es «por la que» o «para la que». Comparte el departamento **con** ella."]],
        ["il che significa", ["il che significava", "Es «lo que significaba», antes. Habla de ahora: *significa*."], ["il che spiega", "Es «lo que explica». Dice *significa*."]],
        ["si saluta ancora", ["si salutava ancora", "Es «se saludaba todavía», antes. Habla de hoy: *saluta*."], ["ci si saluta ancora", "Es «uno todavía se saluda», sin decir quién. Dice solo *si saluta*, con *la gente*."]]
      ]
    },
    35: {
      cambios: [
        ["facciata", "cupola", "Habla del frente, la *facciata*. *Cupola* es la cúpula."],
        ["bianco", "rosa", "Dice mármol blanco, *bianco*. *Rosa* es rosado."],
        ["guerre", "piogge", "La dañaron las guerras, *guerre*. *Piogge* son lluvias."],
        ["continuamente", "lentamente", "La restauran todo el tiempo, *continuamente*. *Lentamente* es despacio."],
        ["milioni", "migliaia", "Lo visitan millones, *milioni*. *Migliaia* son miles."],
        ["belli", "alti", "Son de los lugares más lindos, *belli*. *Alti* es altos."]
      ],
      piezas: [
        ["è stato costruito", ["è stata costruita", "Sería algo femenino. Es *il Duomo*: *stato costruito*."], ["era stato costruito", "Es «había sido construido». Se oye *è*."]],
        ["sono iniziati", ["sono finiti", "Es «terminaron». A fines del 1300 empezaron: *iniziati*."], ["sono iniziate", "Sería para algo femenino. Son *i lavori*: *iniziati*."]],
        ["veniva trasportato", ["veniva trasportata", "Sería algo femenino. Es *il marmo*: *trasportato*."], ["viene trasportato", "Es «es traído», ahora. Era en la época de la obra: *veniva*."]],
        ["è stata danneggiata", ["è stato danneggiato", "Sería el *Duomo*. Acá dice *la chiesa*: *stata danneggiata*."], ["era stata danneggiata", "Es «había sido dañada». Se oye *è*."]],
        ["viene restaurata", ["veniva restaurata", "Es «era restaurada», antes. Se sigue haciendo: *viene*."], ["viene restaurato", "Sería para *il Duomo*. Acá habla de *la chiesa*: *restaurata*."]],
        ["sono considerate", ["sono considerati", "Sería algo masculino. Son *le terrazze*: *considerate*."], ["sono consigliate", "Es «son recomendadas». Dice *considerate*."]]
      ]
    },
    36: {
      cambios: [
        ["due terzi", "tre quarti", "Se llena dos tercios, *due terzi*. *Tre quarti* es tres cuartos."],
        ["ore", "età", "Se toma a toda hora, *ore*. *Età* son las edades."],
        ["attimo", "minuto", "Se espera un ratito, *attimo*. *Minuto* es un minuto."],
        ["cerchio", "compagnia", "Se toma en ronda, *cerchio*. *Compagnia* es en compañía."],
        ["negozi", "mercati", "En Italia se consigue en negocios, *negozi*. *Mercati* son mercados."],
        ["sapore", "prezzo", "Dicen que cambia el gusto, *sapore*. *Prezzo* es el precio."]
      ],
      piezas: [
        ["si prepara", ["si preparano", "Va con varias cosas. El mate es uno: *prepara*."], ["si preparava", "Es «se preparaba», antes. Es lo de ahora: *prepara*."]],
        ["si riempie", ["ci riempie", "Es «nos llena». Las instrucciones dicen «se llena»: *si riempie*."], ["si riempiono", "Va con varias cosas. Se llena un mate solo: *riempie*."]],
        ["si versa", ["ci versa", "Es «nos sirve». Acá es «se echa»: *si versa*."], ["si versò", "Es «se echó», una vez. Es una receta: *si versa*."]],
        ["si aggiunge", ["si aggiunse", "Es «se agregó», hace tiempo. Es una receta: *aggiunge*."], ["si raggiunge", "Es «se alcanza, se llega a». Dice *aggiunge*, agrega."]],
        ["non se ne vuole più", ["non se lo vuole più", "Sería «no se lo quiere más». «No se quiere más de eso» lleva *ne*."], ["non se ne vuole mai", "Es «no se quiere nunca». Dice *più*: ya no más."]],
        ["il sapore non sia", ["il sapore non è", "Quiere decir casi lo mismo, pero después de *si dice che* acá se oye *sia*."], ["il sapore non fosse", "Es «el gusto no fuera», antes. Habla de hoy: *sia*."]]
      ]
    },
    37: {
      cambios: [
        ["famoso", "vecchio", "El pintor era famoso, *famoso*. *Vecchio* es viejo."],
        ["fretta", "silenzio", "Aprendió rápido, *in fretta*. *In silenzio* es callado."],
        ["macchine", "armi", "Habla de máquinas, *macchine*. *Armi* son armas."],
        ["curiosità", "fantasia", "Lo llevaba la curiosidad, *curiosità*. *Fantasia* es la imaginación."],
        ["migliaia", "centinaia", "Dejó miles de páginas, *migliaia*. *Centinaia* son cientos."],
        ["appunti", "disegni", "Eran apuntes, *appunti*. *Disegni* son dibujos."]
      ],
      piezas: [
        ["nacque", ["nacqui", "Es «nací». Habla de Leonardo: *nacque*."], ["nasce", "Es «nace». Es historia vieja: *nacque*."]],
        ["entrò nella bottega", ["entra nella bottega", "Es «entra al taller». Se oye *entrò*, «entró»."], ["entrai nella bottega", "Es «entré yo». Habla de él: *entrò*."]],
        ["Visse", ["Vide", "Es «vio». Dice *visse*, vivió."], ["Vissi", "Es «viví yo». Habla de él: *visse*."]],
        ["dove dipinse", ["dove dipinge", "Es «donde pinta». Lo pintó hace siglos: *dipinse*."], ["dove dipinsi", "Es «donde pinté». Pintó Leonardo: *dipinse*."]],
        ["lo portava", ["la portava", "*La* sería a una mujer. Es Leonardo: *lo*."], ["lo portò", "Es «lo llevó», una vez. Le pasaba siempre: *portava*."]],
        ["si trasferì", ["si trasferisce", "Es «se muda». Pasó hace siglos: *trasferì*."], ["si trasferirà", "Es «se va a mudar». Ya pasó: *trasferì*."]]
      ]
    },
    38: {
      cambios: [
        ["lavoro", "casa", "Paola cambió de trabajo, *lavoro*, no de casa."],
        ["festa", "mostra", "Paola lo invitó a una fiesta, *festa*. *Mostra* es una exposición."],
        ["sabato", "venerdì", "Era el sábado siguiente, *sabato*. *Venerdì* es viernes."],
        ["lavorare", "studiare", "Tenía que trabajar, *lavorare*. *Studiare* es estudiar."],
        ["settimana", "domenica", "Le propuso la semana siguiente, *settimana*. *Domenica* es domingo."],
        ["scritto", "telefonato", "Ella le escribió, *scritto*. *Telefonato* es que llamó."]
      ],
      piezas: [
        ["che aveva cambiato", ["che avevo cambiato", "Es «que yo había cambiado». Cambió Paola: *aveva*."], ["che avrebbe cambiato", "Es «que iba a cambiar». Ya había cambiado: *aveva*."]],
        ["se volessi", ["se volesse", "Es «si él o ella quería». Le preguntó a quien cuenta: *volessi*."], ["se volessero", "Es «si querían», varios. Le preguntó a una persona: *volessi*."]],
        ["che mi sarebbe piaciuto", ["che mi sarebbe piaciuta", "Sería algo femenino. Habla de ir: *piaciuto*."], ["che le sarebbe piaciuto", "Es «que a ella le habría gustado». Habla de sí: *mi*."]],
        ["di vederci", ["di vedermi", "Es «de verme». Propone verse los dos: *vederci*."], ["di vederla", "Es «de verla». Propone verse los dos: *vederci*."]],
        ["che l'avrei chiamata", ["che l'avrei chiamato", "Sería un varón. Llama a Paola: *chiamata*."], ["che l'avrebbe chiamata", "Es «que otra persona la iba a llamar». La promesa es propia: *avrei*."]],
        ["me ne sono dimenticato", ["me ne sono dimenticata", "Lo diría una mujer. Se oye *dimenticato*."], ["se ne è dimenticato", "Es «se olvidó» otro. Se olvidó quien cuenta: *me ne sono*."]]
      ]
    },
    40: {
      cambios: [
        ["meccanico", "gommista", "La lleva al mecánico, *meccanico*. *Gommista* es el gomero."],
        ["Gino", "Nino", "El peluquero se llama *Gino*, no *Nino*."],
        ["ridere", "sorridere", "Lo hace reír, *ridere*. *Sorridere* es sonreír."],
        ["sabato", "venerdì", "Cocinan los sábados, *sabato*. *Venerdì* es viernes."],
        ["più piccolo", "più grande", "Pone la mesa el más chico, *il più piccolo*. *Il più grande* es el mayor."],
        ["moglie", "madre", "Lo dice su mujer, *moglie*. *Madre* es la mamá."]
      ],
      piezas: [
        ["la faccio riparare", ["lo faccio riparare", "*Lo* sería algo masculino. Es *la macchina*: *la*."], ["la fa riparare", "Es «la hace arreglar», otra persona. Habla de sí: *faccio*."]],
        ["non ne capisco", ["non lo capisco", "Es «no lo entiendo». «No entiendo nada de eso» lleva *ne*."], ["non ne capisce", "Es «no entiende», otra persona. Habla de sí: *capisco*."]],
        ["mi faccio tagliare", ["ti faccio tagliare", "Es «te hago cortar». Es su propio pelo: *mi*."], ["mi faccio tingere", "Es «me hago teñir». Dice *tagliare*, cortar."]],
        ["li lascio cucinare", ["le lascio cucinare", "Es «las dejo cocinar», o «le dejo» a ella. Son los hijos: *li*."], ["lo lascio cucinare", "Es «lo dejo cocinar», a uno solo. Son varios: *li*."]],
        ["al più piccolo", ["il più piccolo", "Es «el más chico». Delante se oye *al*: «le hace poner la mesa al más chico»."], ["ai più piccoli", "Es «a los más chicos». Es uno solo: *al*."]],
        ["mi ha mai fatto fare", ["mi ha mai visto fare", "Es «me vio hacer». Dice que no lo obligaban: *fatto fare*."], ["ci ha mai fatto fare", "Es «nos hizo hacer». Habla de sí: *mi*."]]
      ]
    },
    41: {
      cambios: [
        ["parcheggio", "pallone", "Discutían por un lugar para estacionar, *parcheggio*. *Pallone* es pelota."],
        ["strada", "piazza", "El señor cruzaba la calle, *strada*. *Piazza* es la plaza."],
        ["scuola", "stazione", "Los chicos corrían a la escuela, *scuola*. *Stazione* es la estación."],
        ["nove", "sette", "Fue a eso de las nueve, *nove*. *Sette* es siete."],
        ["campane", "sirene", "Sonaron las campanas, *campane*. *Sirene* son sirenas."],
        ["anni", "mesi", "Hacía años que no miraba, *anni*. *Mesi* son meses."]
      ],
      piezas: [
        ["li ho sentiti", ["le ho sentite", "Serían mujeres. Son *i vicini*: *li*."], ["li ho seguiti", "Es «los seguí». Dice *sentiti*: los oyó."]],
        ["gridavano", ["gridavamo", "Es «gritábamos». Gritaban los vecinos: *gridavano*."], ["gridarono", "Es «gritaron», de una vez. Se oye *gridavano*, mientras pasaba."]],
        ["li guardava allontanarsi", ["le guardava allontanarsi", "Serían nenas. Son *i bambini*: *li*."], ["li guardava avvicinarsi", "Es «los miraba acercarse». Los chicos se iban: *allontanarsi*."]],
        ["ho sentito suonare", ["ho sentito cantare", "Es «oí cantar». Las campanas suenan: *suonare*."], ["ha sentito suonare", "Es «oyó sonar», otra persona. Cuenta lo suyo: *ho*."]],
        ["svegliarsi", ["svegliarmi", "Es «despertarme». El que se despierta es el barrio: *svegliarsi*."], ["svegliarci", "Es «despertarnos». Se despierta el barrio: *svegliarsi*."]],
        ["non lo guardavo", ["non la guardavo", "*La* sería algo femenino. Es *il quartiere*: *lo*."], ["non lo guardava", "Es «no lo miraba», otra persona. Habla de sí: *guardavo*."]]
      ]
    },
    42: {
      cambios: [
        ["avanzato", "intensivo", "El curso es avanzado, *avanzato*. *Intensivo* es intensivo."],
        ["mese", "anno", "Lo intenta hace unos meses, *mese*. *Anno* es año."],
        ["politica", "economia", "Le cuestan las notas de política, *politica*, no las de economía."],
        ["due", "tre", "Piensa dedicarle dos noches, *due*. *Tre* es tres."],
        ["costo", "modulo", "Pregunta cuánto cuesta, *costo*. *Modulo* es el formulario."],
        ["sabato", "venerdì", "No quiere ir los sábados, *sabato*. *Venerdì* es viernes."]
      ],
      piezas: [
        ["vi scrivo", ["ti scrivo", "Es «te escribo», a una persona de confianza. Escribe a una oficina: *vi*."], ["vi scrissi", "Es «les escribí», hace tiempo. Escribe ahora: *scrivo*."]],
        ["di iscrivermi", ["di iscrivervi", "Es «inscribirse ustedes». Se inscribe quien escribe: *mi*."], ["di iscriverci", "Es «inscribirnos». Habla de sí: *mi*."]],
        ["non riesco ancora", ["non riesce ancora", "Es «no logra», otra persona. Habla de sí: *riesco*."], ["non riuscivo ancora", "Es «no lograba», antes. Le pasa ahora: *riesco*."]],
        ["di dedicarci", ["di dedicarvi", "Es «dedicarles a ustedes». Las noches son para la lengua: *ci*."], ["di dedicarmi", "Es «dedicarme». «Dedicarle noches a eso» es *dedicarci*."]],
        ["di indicarmi", ["di indicarci", "Es «indicarnos». Pide para sí: *mi*."], ["di indicarvi", "Es «indicarles a ustedes». La información la pide para sí: *mi*."]],
        ["Se fosse possibile", ["Se sarà possibile", "Es «si va a ser posible». Pide con más cuidado: *fosse*."], ["Se fosse impossibile", "Es «si fuera imposible», lo contrario. Dice *possibile*."]]
      ]
    },
    43: {
      cambios: [
        ["strana", "bella", "Dice que es una experiencia rara, *strana*. *Bella* es linda."],
        ["pazienza", "memoria", "Falta la paciencia de los chicos, *pazienza*. *Memoria* es memoria."],
        ["inutile", "noioso", "Aunque parezca que no sirve, *inutile*. *Noioso* es aburrido."],
        ["mesi", "anni", "Estudió durante meses, *mesi*. *Anni* son años."],
        ["film", "video", "Entiende una película, *film*. *Video* es un video."],
        ["dieci", "venti", "Dice diez minutos, *dieci*. *Venti* es veinte."]
      ],
      piezas: [
        ["senza vergognarsi", ["senza vergognarti", "Es «sin avergonzarte» vos. Habla en general: *si*."], ["senza vergognarci", "Es «sin avergonzarnos». Habla en general: *si*."]],
        ["prima di sentirsi", ["prima di sentirti", "Es «antes de sentirte» vos. Habla en general: *si*."], ["prima di sentirli", "Es «antes de oírlos». Acá es «antes de sentirse»: *si*."]],
        ["uno si accorge", ["uno si accorse", "Es «uno se dio cuenta», hace tiempo. Habla de lo que suele pasar: *accorge*."], ["uno si accorcia", "Es «uno se acorta». Dice *accorge*, se da cuenta."]],
        ["Dopo aver studiato", ["Dopo aver sudato", "Es «después de transpirar». Dice *studiato*, estudiado."], ["Dopo averlo studiato", "Es «después de estudiarlo». No agrega «lo»: *aver studiato*."]],
        ["nel non arrendersi", ["nel non arrenderci", "Es «en no rendirnos». Habla en general: *si*."], ["nel non prendersi", "Es «en no tomarse». Dice *arrendersi*, rendirse."]],
        ["che tre ore", ["che tre volte", "Es «que tres veces». Compara tiempos: *ore*, horas."], ["di tre ore", "Es «de tres horas». Lo que se descarta después de «mejor» va con *che*."]]
      ]
    },
    44: {
      cambios: [
        ["radio", "luce", "Prendió la radio, *radio*. *Luce* es la luz."],
        ["basilico", "prezzemolo", "Le faltaba albahaca, *basilico*. *Prezzemolo* es perejil."],
        ["vicina", "zia", "Se lo pidió a la vecina, *vicina*. *Zia* es la tía."],
        ["candela", "fiore", "Sumó velas, *candela*. *Fiore* es una flor."],
        ["verdure", "cipolle", "Corta verduras, *verdure*. *Cipolle* son cebollas."],
        ["cena", "festa", "Prepara una cena, *cena*. *Festa* es una fiesta."]
      ],
      piezas: [
        ["pur non avendo", ["per non avere", "Es «por no tener». Lo hizo **aunque** no tenía tiempo: *pur*."], ["pur non avendone", "Es «aun sin tener de eso». Acá nombra lo que falta después: no lleva *ne*."]],
        ["Finita la spesa", ["Fatta la spesa", "Quiere decir casi lo mismo, «hechas las compras», pero se oye *finita*."], ["Finiti i soldi", "Es «terminada la plata». Dice *la spesa*, las compras."]],
        ["me ne ha dato", ["me lo ha dato", "Es «me lo dio», entero. Le dio un poco de eso: *ne*."], ["te ne ha dato", "Es «te dio». Se lo dio a quien cuenta: *me*."]],
        ["aggiungendo", ["aggiustando", "Es «arreglando». Dice *aggiungendo*, agregando."], ["raggiungendo", "Es «alcanzando». Dice *aggiungendo*, agregando."]],
        ["Arrivati gli ospiti", ["Arrivate le ospiti", "Serían todas invitadas mujeres. Se oye *arrivati gli*."], ["Arrivato l'ospite", "Sería un solo invitado. Son varios: *gli ospiti*."]],
        ["mi sono accorto", ["mi sono accorta", "Lo diría una mujer. Se oye *accorto*."], ["si è accorto", "Es «se dio cuenta» otro. Habla de sí: *mi sono*."]]
      ]
    },
    45: {
      cambios: [
        ["telefono", "citofono", "Sonó el teléfono, *telefono*. El *citofono* es el portero eléctrico."],
        ["richiamato", "salutato", "No le había devuelto el llamado, *richiamato*. *Salutato* es saludado."],
        ["due", "dieci", "Se le pasó en dos minutos, *due*. *Dieci* es diez."],
        ["un'ora", "mezz'ora", "Tardó una hora, *un'ora*. *Mezz'ora* es media."],
        ["panino", "tramezzino", "Comió un sánguche de pan, *panino*. *Tramezzino* es el de miga."],
        ["lavorare", "scrivere", "Se puso a trabajar, *lavorare*. *Scrivere* es escribir."]
      ],
      piezas: [
        ["ce l'aveva con me", ["ce l'aveva con te", "Es «estaba enojado con vos». El enojo es con quien cuenta: *me*."], ["ce l'avevo con lui", "Es «yo estaba enojado con él». Es al revés."]],
        ["Non me la sono presa", ["Non me ne sono preso", "Es «no agarré ninguno para mí». «No me enojé» es *me la sono presa*."], ["Non se l'è presa", "Es «no se enojó», otra persona. Habla de sí: *me la sono*."]],
        ["ci ho messo", ["ci ha messo", "Es «tardó», otra persona. Tardó quien cuenta: *ho*."], ["mi ha messo", "Es «me puso». «Tardé» se dice *ci ho messo*."]],
        ["me ne sono andato", ["me ne sono andata", "Lo diría una mujer. Se oye *andato*."], ["se ne è andato", "Es «se fue» otro. Se fue quien cuenta: *me ne sono*."]],
        ["me la sono cavata", ["me la sono cercata", "Es «me la busqué». Dice *cavata*: se arregló."], ["se l'è cavata", "Es «se las arregló» otro. Habla de sí: *me la sono*."]],
        ["non ce la facevo", ["non ce la faccio", "Es «no puedo más», ahora. Cuenta lo que ya pasó: *facevo*."], ["non ce la faceva", "Es «no podía más», otra persona. Habla de sí: *facevo*."]]
      ]
    },
    46: {
      cambios: [
        ["freddo", "forte", "El viento era frío, *freddo*. *Forte* es fuerte."],
        ["lana", "pelle", "El abrigo es de lana, *lana*. *Pelle* es cuero."],
        ["Tonino", "Nino", "El del bar se llama *Tonino*, no *Nino*."],
        ["enorme", "azzurro", "La mochilita era enorme, *enorme*. *Azzurro* es azul."],
        ["panchina", "macchina", "El perrito estaba bajo un banco de plaza, *panchina*. *Macchina* es auto."],
        ["lavorare", "studiare", "Tenía que trabajar, *lavorare*. *Studiare* es estudiar."]
      ],
      piezas: [
        ["una pioggerellina", ["una pioggia", "Es «una lluvia», sin achicar. Dice *pioggerellina*, una llovizna."], ["una pioggerella", "También es una llovizna, pero se oye *-ina* al final."]],
        ["il giaccone", ["la giacchetta", "Es «el saquito», liviano. Se oye *giaccone*, el abrigo grande."], ["la giacca", "Es «el saco». Dice *giaccone*, más grande y abrigado."]],
        ["l'ombrellino", ["l'ombrellone", "Es «la sombrilla grande». El de cartera es *l'ombrellino*."], ["l'ombrello", "Es «el paraguas», sin achicar. Dice *-ino*, el chiquito."]],
        ["caffettino", ["caffellatte", "Es «café con leche». Dice *caffettino*, un cafecito."], ["caffettiera", "Es «la cafetera». Lo que toma es un cafecito: *caffettino*."]],
        ["un cagnolino", ["un cagnone", "Es «un perrazo». Este es chiquito: *cagnolino*."], ["un coniglio", "Es «un conejo». Es un perrito: *cagnolino*."]],
        ["da bruttina", ["da brutta", "Es «de fea», sin suavizar. Se oye *bruttina*, «medio fea»."], ["da bruttissima", "Es «de feísima». Dice *bruttina*, un poco fea."]]
      ]
    },
    47: {
      cambios: [
        ["pomodori", "peperoni", "Compró tomates, *pomodori*. *Peperoni* son morrones."],
        ["decina", "dozzina", "Eran unos diez huevos, *decina*. *Dozzina* es docena."],
        ["ventina", "trentina", "Había unas veinte personas, *ventina*. *Trentina* es unas treinta."],
        ["novanta", "ottanta", "Gastó unos noventa, *novanta*. *Ottanta* es ochenta."],
        ["terzo", "quarto", "Es casi un tercio, *terzo*. *Quarto* es un cuarto."],
        ["venti", "dieci", "Subieron el veinte por ciento, *venti*. *Dieci* es diez."]
      ],
      piezas: [
        ["un paio di chili", ["un paio di etti", "Es «un par de cientos de gramos». Dice *chili*, kilos."], ["un sacco di chili", "Es «un montón de kilos». Dice *paio*, un par."]],
        ["mezzo chilo", ["un chilo", "Es «un kilo» entero. Dice *mezzo*, medio."], ["mezzo litro", "Es «medio litro». El queso se pesa: *chilo*."]],
        ["c'erano", ["c'era", "También se puede decir «había» así con *una ventina*, pero se oye *c'erano*."], ["ci saranno", "Es «va a haber». Ya pasó: *c'erano*."]],
        ["ho speso", ["ho preso", "Es «agarré, compré». Con la plata dice *speso*, gasté."], ["ha speso", "Es «gastó», otra persona. Gastó quien cuenta: *ho*."]],
        ["sono aumentati", ["sono aumentate", "Sería algo femenino. Son *i prezzi*: *aumentati*."], ["sono diminuiti", "Es «bajaron». Dice *aumentati*, subieron."]],
        ["centinaia di", ["centesimi di", "Es «centavos de». Dice *centinaia*, cientos."], ["un centinaio di", "Es «unos cien». Se oye *centinaia*, cientos."]]
      ]
    },
    48: {
      cambios: [
        ["corriere", "postino", "Llegó el repartidor, *corriere*. *Postino* es el cartero."],
        ["stamattina", "ieri", "Lo compró esta mañana, *stamattina*. *Ieri* es ayer."],
        ["madre", "nonna", "La torta la hace la mamá, *madre*. *Nonna* es la abuela."],
        ["cena", "festa", "Habla de la cena, *cena*. *Festa* es la fiesta."],
        ["cortile", "strada", "Paolo espera en el patio, *cortile*. *Strada* es la calle."],
        ["bicchieri", "piatti", "El paquete es de los vasos, *bicchieri*. *Piatti* son platos."]
      ],
      piezas: [
        ["lo porta", ["la porta", "Es «la trae», o «la puerta». El vino es *il vino*: *lo*."], ["lo porto", "Es «lo llevo yo». Lo trae Marco: *porta*."]],
        ["se ne intende", ["se ne intendono", "Va con varias personas. Es una sola: *intende*."], ["me ne intendo", "Es «yo sé de eso». La que sabe es la madre: *se*."]],
        ["non gliel'ho ancora detto", ["non te l'ho ancora detto", "Es «todavía no te lo dije». Habla de Luca: *gliel'ho*."], ["non gliel'ha ancora detto", "Es «todavía no se lo dijo» otro. Habla de sí: *ho*."]],
        ["gli hai promesso", ["le hai promesso", "*Le* es «a ella». Es Paolo: *gli*."], ["mi hai promesso", "Es «me prometiste». La promesa fue a Paolo: *gli*."]],
        ["ne abbiamo poco", ["non abbiamo poco", "Diría que no tienen poco. «De eso tenemos poco» lleva *ne*."], ["ne avremo poco", "Es «vamos a tener poco». Falta tiempo ya: *abbiamo*."]],
        ["ce ne sono", ["ce ne saranno", "Es «va a haber» de esas. Habla de ahora: *sono*."], ["ce ne erano", "Es «había», antes. Quedan ahora: *sono*."]]
      ]
    },
    49: {
      cambios: [
        ["martedì", "giovedì", "Fue el martes, *martedì*. *Giovedì* es jueves."],
        ["Roma", "Como", "La sucursal está en la calle *Roma*, no en la calle *Como*."],
        ["un'ora", "mezz'ora", "La espera pasó de una hora, *un'ora*. *Mezz'ora* es media."],
        ["informazioni", "spiegazioni", "No le dieron los datos, *informazioni*. *Spiegazioni* son explicaciones."],
        ["dieci", "quindici", "Da diez días, *dieci*. *Quindici* es quince."],
        ["l'impiegato", "il cassiere", "Habla del empleado, *l'impiegato*. *Il cassiere* es el cajero."]
      ],
      piezas: [
        ["Le scrivo", ["Gli scrivo", "Es «le escribo» a él, un tercero. Al director lo trata de usted: *Le*."], ["Vi scrivo", "Es «les escribo», a varios. Le escribe al director: *Le*."]],
        ["avessi prenotato", ["avesse prenotato", "Es «que otra persona hubiera reservado». Reservó quien escribe: *avessi*."], ["avrei prenotato", "Es «habría reservado». Sí había reservado: *avessi*."]],
        ["si scusasse", ["si scusassero", "Va con varias personas. Con *nessuno* va como una sola: *scusasse*."], ["si scusava", "Es «se disculpaba». Después de *senza che* se oye *scusasse*."]],
        ["sia stata ingiustificata", ["sia stato ingiustificato", "Sería algo masculino. Es *l'attesa*: *stata*."], ["sia stata giustificata", "Es «justificada», lo contrario de la queja."]],
        ["di fornirmi", ["di fornirci", "Es «darnos». La queja es de una persona: *mi*."], ["di fornirle", "Es «darle a usted». El que pedía los datos es quien escribe: *mi*."]],
        ["non venisse chiarita", ["non venisse chiarito", "Sería algo masculino. Es *la situazione*: *chiarita*."], ["non venga chiarita", "Quiere decir casi lo mismo, pero acá, después de *qualora*, se oye *venisse*."]]
      ]
    },
    50: {
      cambios: [
        ["cameriere", "padrone", "El que se rió es el mozo, *cameriere*. *Padrone* es el dueño."],
        ["sera", "volta", "Fue una noche, *sera*. *Volta* es «vez»."],
        ["primo", "quinto", "Hablan del primer piso, *primo*. *Quinto* es quinto."],
        ["collega", "vicina", "Se lo dijo a una compañera, *collega*. *Vicina* es vecina."],
        ["decisione", "posizione", "Aprendió a tomar una decisión, *decisione*. *Posizione* es una postura."],
        ["dubbio", "problema", "Pregunta cuando tiene una duda, *dubbio*. *Problema* es problema."]
      ],
      piezas: [
        ["sono arrivata", ["sono arrivato", "Lo diría un varón. Habla una mujer: *arrivata*."], ["sono tornata", "Es «volví». Habla de cuando llegó: *arrivata*."]],
        ["che mi offrissero", ["che mi offrisse", "Es «que me ofreciera», una persona. Se oye *offrissero*."], ["che ti offrissero", "Es «que te ofrecieran». Le ofrecían a ella: *mi*."]],
        ["dovevo salire", ["dovevo salare", "Es «tenía que poner sal». Dice *salire*, subir."], ["doveva salire", "Es «tenía que subir», otra persona. Habla de sí: *dovevo*."]],
        ["le ho detto", ["gli ho detto", "*Gli* es «a él». Es una compañera: *le*."], ["le hanno detto", "Es «le dijeron». Lo dijo ella: *ho*."]],
        ["mi vergognassi", ["mi vergognavo", "Es «me avergonzaba». Al contar qué le preguntaron se oye *vergognassi*."], ["si vergognasse", "Es «se avergonzara», otra persona. Le preguntan por ella: *mi*."]],
        ["Sbagliando si impara", ["Sbagliando si imparava", "Es «se aprendía», antes. Es un dicho que vale siempre: *impara*."], ["Sbadigliando si impara", "Es «bostezando se aprende». Dice *sbagliando*, equivocándose."]]
      ]
    },
    51: {
      cambios: [
        ["romanzo", "manuale", "Leyó una novela, *romanzo*. *Manuale* es un manual."],
        ["sera", "mattina", "Lo terminó anoche, *ieri sera*. *Mattina* es la mañana."],
        ["congiuntivo", "condizionale", "Le cuesta el *congiuntivo*, no el *condizionale*, el de «haría»."],
        ["vergogna", "paura", "Se deja corregir sin vergüenza, *vergogna*. *Paura* es miedo."],
        ["parole", "frasi", "Hacía repetir las palabras, *parole*. *Frasi* son frases."],
        ["pagine", "lettere", "Escribió páginas, *pagine*. *Lettere* son cartas."]
      ],
      piezas: [
        ["mi avesse detto", ["mi avessi detto", "Es «me hubieras dicho» vos. Acá lo diría *qualcuno*, alguien: *avesse*."], ["mi avrebbe detto", "Es «me habría dicho». Después de *se* acá se oye *avesse*."]],
        ["il libro l'ho finito", ["il libro l'ha finito", "Es «lo terminó» otra persona. Lo terminó quien cuenta: *l'ho*."], ["il libro l'ho pulito", "Es «lo limpié». Dice *finito*, terminé."]],
        ["li faccio ancora", ["le faccio ancora", "*Le* sería algo femenino. Son *gli errori*: *li*."], ["li fanno ancora", "Es «los hacen», otros. Habla de sí: *faccio*."]],
        ["si impari", ["si imparò", "Es «se aprendió», hace tiempo. Con *si dice che* acá se oye *impari*."], ["si impara", "Quiere decir casi lo mismo, pero se oye *impari*, la forma que va con *si dice che*."]],
        ["ci vogliano", ["ci vogliono", "Quiere decir casi lo mismo, pero después de *penso che* se oye *vogliano*."], ["ci volessero", "Es «hicieran falta», antes. Opina ahora: *vogliano*."]],
        ["ne è valsa la pena", ["non è valsa la pena", "Es «no valió la pena», lo contrario. Dice *ne*."], ["ne sarà valsa la pena", "Es «habrá valido la pena», como con duda. Lo afirma: *è*."]]
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
