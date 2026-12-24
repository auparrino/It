/*
 * Leer eligiendo, en italiano: los lugares de cada lectura donde se elige la
 * forma (js/eligiendo.js).  Es la gramática de la semana de la lectura, donde
 * la oración a la vista decide.
 *
 *   id de la lectura: [["trozo copiado del texto con la *forma*", "la que compite", "por qué, en una línea"], …]
 */
(function (root) {
  "use strict";
  root.ELIGIENDO_DATA = {
    "w-01": [
      ["e *ho* ventiquattro anni", "sono", "La edad se tiene, como en castellano: *avere*, *ho ventiquattro anni*."],
      ["ed *è* medico a Milano", "ha", "Lo que uno es (la profesión) va con *essere*: *è medico*."],
      ["Nina *è* piccola e bianca", "ha", "Cómo es la gata: *essere*. Con *ha* haría falta una cosa: *ha gli occhi verdi*."],
      ["La mia *casa* è vecchia", "cassa", "Tiene un balcón: es la *casa*, con una sola *s*. *Cassa*, con dos, es la caja."],
      ["Oggi è domenica: *sono* a casa", "ho", "Dónde estás también es *essere*: *sono a casa*."],
      ["Il libro *è* nuovo", "ha", "Cómo es el libro: *essere*, tercera persona, *è*."]
    ],
    "w-02": [
      ["e *ci sono* quattro sedie", "c'è", "Son cuatro sillas, plural: *ci sono*. El castellano dice «hay» para todo."],
      ["ci sono due *bicchieri*", "bicchiere", "*due* pide plural, y los nombres en *-e* lo hacen en *-i*: *bicchieri*."],
      ["Il frigorifero è pieno: *ci sono le* uova", "ci sono gli", "*uovo* es masculino, pero su plural es femenino: *le uova*."],
      ["e tante *verdure*", "verdura", "*tante* es plural: *verdura* → *verdure*."],
      ["Sopra il divano ci sono *le* foto", "la", "*foto* no cambia en plural: lo muestran *ci sono* y el artículo, *le*."],
      ["In una foto *c'è* anche il cane", "ci sono", "Un solo perro: *c'è*."]
    ],
    "w-03": [
      ["*All'*angolo c'è un bar", "Al", "*angolo* empieza con vocal: *a* + *l'* = *all'*."],
      ["Accanto al bar c'è *lo* studio", "il", "Delante de *s* + consonante (*st-*) va *lo*, no *il*."],
      ["Nella piazza ci sono *gli* alberi", "i", "Masculino plural delante de vocal: *gli*."],
      ["La mattina ci sono *degli* anziani", "dei", "*gli anziani*, por la vocal: *di* + *gli* = *degli*."],
      ["dei bambini con *lo* zaino", "il", "Delante de *z* va *lo*: *lo zaino*."],
      ["e ci sono *dei* fiori", "degli", "*i fiori*: *di* + *i* = *dei*. *Degli* es para vocal, *z* o *s* + consonante."],
      ["il rumore *dell'*acqua", "della", "*l'acqua*, con vocal: *di* + *l'* = *dell'*."]
    ],
    "w-04": [
      ["ma sono *molto* diverse", "molte", "Delante de un adjetivo, *molto* es «muy» y no cambia nunca."],
      ["e gli occhi *verdi*", "verde", "*occhi* es plural, y los adjetivos en *-e* hacen *-i*: *verdi*."],
      ["ha i capelli *corti*", "corte", "*i capelli*, masculino plural: *-i*. La *-e* es del femenino."],
      ["e le scarpe *nere*", "neri", "*le scarpe*, femenino plural: *-e*. La *-i* es del masculino."],
      ["e i pantaloni *comodi*", "comode", "*i pantaloni*, masculino plural: *-i*."],
      ["e hanno un *bel* rapporto", "bello", "*bello* copia al artículo: *il rapporto*, *un bel rapporto*."]
    ],
    "w-05": [
      ["La mattina *prende* l'autobus", "prendi", "Se sigue hablando de Carla: los verbos en *-ere* hacen *-e*. *Prendi* es de *tu*."],
      ["Alle nove *apre* la libreria", "apri", "Abre Carla: *aprire* hace *-e* en la tercera persona. *Apri* es de *tu*."],
      ["A mezzogiorno *mangia* un panino", "mangi", "Come Carla: los verbos en *-are* hacen *-a*. *Mangi* es de *tu*."],
      ["*Finisce* di lavorare", "Finisci", "Termina Carla. Los verbos en *-isc-* también hacen *-e*: *finisce*. *Finisci* es de *tu*."],
      ["La sera *cucina* qualcosa", "cucino", "Cocina Carla: *-a*. *Cucino*, con *-o*, sería «yo cocino»."],
      ["*Dorme* poco, perché", "Dormi", "Duerme Carla: *dormire* hace *-e*. *Dormi* es de *tu*."],
      ["\"I libri *sono* la mia vita\"", "è", "El sujeto es plural, *i libri*: *sono*."]
    ],
    "w-06": [
      ["Sara fa *l'*infermiera", "la", "Delante de vocal el artículo es *l'*, también en femenino."],
      ["*Esce* di casa alle sei", "Esci", "Sale Sara: *uscire* cambia a *esc-*, y ella es *esce*. *Esci* es de *tu*."],
      ["la mattina presto la città *è* molto bella", "sta", "Cómo es o cómo está una cosa: *essere*. *Stare* queda para la salud y para quedarse."],
      ["deve *controllare* i pazienti", "controlla", "Después de *dovere* va el infinitivo: *deve controllare*."],
      ["A mezzogiorno *beve* un caffè", "bevi", "Toma Sara. *Bere* se conjuga sobre *bev-*: ella *beve*, vos *bevi*."],
      ["\"*Vuoi* venire al cinema?\"", "Vuole", "Le habla una amiga, de *tu*: *vuoi*."],
      ["\"Sì, *vengo* volentieri", "viene", "Contesta ella por sí misma: *io vengo*, con la *-g-* de los irregulares."]
    ],
    "w-07": [
      ["Oggi è lunedì *dodici* marzo", "dodicesimo", "La fecha va con el número común: *dodici marzo*. Solo el día 1 es *primo*."],
      ["*Alle* otto e mezza", "Alla", "Las horas son plurales: *le otto*, *alle otto*. Solo *l'una* es singular."],
      ["un quarto deve *chiamare* un cliente", "chiama", "Después de *dovere*, infinitivo: *deve chiamare*."],
      ["e ventiquattro rose *rosse*", "rossi", "*rose* es femenino plural: *rosse*."],
      ["il treno *delle* quindici", "del", "*le quindici*: la hora es femenina y plural, *di* + *le* = *delle*."],
      ["\"Che ore *sono*?\"", "è", "*ore* es plural: *che ore sono*. Con *è* sería *che ora è*."],
      ["Paolo corre: *è* già in ritardo", "ha", "Llegar tarde es *essere in ritardo*."]
    ],
    "w-08": [
      ["\"Luca, *chi* è la persona speciale", "che", "Se pregunta por una persona: *chi*. *Che* es para cosas."],
      ["\"*Dove* lavori adesso?\"", "Quando", "La respuesta es un lugar (*in un piccolo ristorante*): *dove*."],
      ["\"*Quando* apri la mattina?\"", "Quanto", "La respuesta es una hora (*alle undici*): *quando*. *Quanto* es «cuánto»."],
      ["\"*Che cosa* cucini di solito?\"", "Chi", "Pregunta por una cosa: *che cosa*. *Chi* es solo para personas."],
      ["\"*Quanti* clienti hai", "Quante", "*quanto* concuerda: *clienti* es masculino plural, *quanti*."],
      ["\"*Perché* fai questo lavoro?\"", "Come", "Contesta con una razón (*perché amo il mare*): *perché*, que pregunta y responde."],
      ["\"E come *stai*, dopo tante ore", "sei", "Cómo se siente: *stare*. *Come sei?* pregunta cómo es."]
    ],
    "w-09": [
      ["Tommaso vive *a* Genova", "in", "Con las ciudades va *a*, también para estar: *vive a Genova*."],
      ["Ogni lunedì parte *da* Genova", "di", "El punto de partida es *da*: *partire da*."],
      ["Va *in* treno", "nel", "El medio de transporte en general va sin artículo: *in treno*."],
      ["A Lugano abita *da* un amico", "a", "En lo de alguien: *da* + persona."],
      ["appartamento vicino *al* lago", "del", "«Cerca de» es *vicino a*: *vicino al lago*."],
      ["Il sabato va *al* mercato", "dal", "El mercado es un lugar: *a*. *Da* es para ir a lo de una persona."],
      ["la domenica pranza *dai* genitori", "ai", "En lo de los padres, personas: *da* + *i* = *dai*."]
    ],
    "w-10": [
      ["\"*Le* compriamo un libro?\"", "La", "El libro es para la abuela: *comprare qualcosa a qualcuno*, indirecto, *le*."],
      ["tanti libri e non *li* legge più", "gli", "Lo que lee son los libros: directo, *li*. *Gli* es «a él» o «a ellos»."],
      ["\"Allora *le* regaliamo una pianta?\"", "la", "Se la regalan a ella: indirecto, *le*. El directo es la planta."],
      ["e lei *la* guarda ogni mattina", "le", "*guardare qualcosa*, directo: la planta, *la*."],
      ["Marco chiama il fioraio e *gli* chiede", "lo", "*chiedere a qualcuno*: indirecto, *gli*."],
      ["\"*La* potete prendere sabato\"", "Le", "Lo que buscan es la orquídea: directo, *la*."],
      ["I nipoti *la* abbracciano", "le", "*abbracciare qualcuno*, sin *a*: directo, *la*."]
    ],
    "w-11": [
      ["Sabato scorso Anna e Luca *sono* andati", "hanno", "*andare* es movimiento: *essere*, y el participio concuerda (*andati*)."],
      ["*Hanno* camminato per ore", "Sono", "*camminare* se mueve, pero va con *avere*: cuenta la actividad, no adónde van."],
      ["e hanno *visto* piazza San Marco", "vista", "Con *avere* el participio no concuerda con lo que viene detrás: *visto*."],
      ["Anna ha *comprato* una maschera", "comprata", "Con *avere*, el participio no copia a *maschera*, que viene después: *comprato*."],
      ["La sera sono *tornati* a casa", "tornato", "Con *essere* concuerda con los que vuelven, que son dos: *tornati*."],
      ["ma *è* stata una giornata", "ha", "*essere* hace el pasado con *essere*: *è stata*."]
    ],
    "w-12": [
      ["\"*Lavatevi* le mani prima", "Lavati", "Les habla a los nietos, varios: *-tevi*. *Lavati* es para uno solo."],
      ["a tavola e non *alzatevi*", "alzarvi", "Con *voi*, el negativo es *non* + el mismo imperativo. El infinitivo es solo para *tu*."],
      ["\"*Alzati*, Giacomo!", "Si alzi", "Al nieto se le habla de *tu*: *alzati*. *Si alzi* es de usted."],
      ["Giacomo si lamenta, ma *si alza*", "alza", "Se levanta él: reflexivo, *alzarsi*. *Alza* solo pide una cosa: *alza la mano*."],
      ["\"Non *vi addormentate* sul divano!\"", "ti addormentare", "Son varios: *non vi addormentate*. *Non ti addormentare* es para uno."],
      ["I nipoti ridono e *la* coprono", "le", "*coprire qualcuno*, sin *a*: directo, *la*."]
    ],
    "w-13": [
      ["Ieri *è* arrivata una nuova vicina", "ha", "*arrivare* va con *essere*, y el participio concuerda: *arrivata*."],
      ["e lavora in *uno* studio", "un", "Delante de *s* + consonante, *uno*: *uno studio*."],
      ["L'ho *incontrata* sulle scale", "incontrato", "El pronombre va delante y es ella, Sara: el participio concuerda, *incontrata*."],
      ["*Le* ho consigliato la trattoria", "La", "*consigliare qualcosa a qualcuno*: a ella, indirecto, *le*."],
      ["Stasera vieni a cena *da* me?", "a", "A lo de alguien: *da* + persona, *da me*."],
      ["e alle otto *ho* suonato alla sua porta", "sono", "*suonare* no es movimiento ni cambio: passato prossimo con *avere*."]
    ],
    "w-14": [
      ["nessuno ha *gli* stessi gusti", "i", "Delante de *s* + consonante, el plural es *gli*: *gli stessi*."],
      ["ma non gli *piacciono* i film romantici", "piace", "Lo que gusta es plural, *i film*: *piacciono*. *Film* no cambia."],
      ["*Le* piacciono la musica pop", "Gli", "Le gustan a Chiara, a ella: *le*. *Gli* es «a él»."],
      ["i videogiochi: gli *piace* stare a casa", "piacciono", "Lo que gusta es un infinitivo (*stare a casa*): singular, *piace*."],
      ["a tutti *è* piaciuta l'idea", "ha", "*piacere* hace el pasado con *essere*, y concuerda con lo que gusta."],
      ["Alla fine *sono* andati al mare", "hanno", "*andare* va con *essere*: *sono andati*."],
      ["\"Mi *manca* il mio computer!\"", "mancano", "Lo que falta es una sola cosa, *il computer*: *manca*."]
    ],
    "w-15": [
      ["Quando *ero* bambino", "sono stato", "La edad y cómo eras, de fondo: imperfetto."],
      ["La casa *era* bianca", "è stata", "Una descripción en pasado: imperfetto."],
      ["Ogni mattina il nonno *mi svegliava*", "mi ha svegliato", "*Ogni mattina*: lo que se repetía va en imperfetto, como *andavamo*."],
      ["Lui *conosceva* tutti", "ha conosciuto", "Ya los conocía: imperfetto. *Ha conosciuto* sería que se los presentaron."],
      ["Un giorno, però, *è successa* una cosa", "succedeva", "*Un giorno* pasa algo, una sola vez: passato prossimo."],
      ["mentre raccoglievo i fichi, *ho visto*", "vedevo", "Lo que interrumpe el fondo (*mentre raccoglievo*) va en passato prossimo."],
      ["Il nonno l'*ha adottato* subito", "adottava", "*Subito*: un hecho que hace avanzar el relato, passato prossimo."]
    ],
    "w-16": [
      ["la sveglia e si *è* svegliato", "ha", "Los reflexivos hacen el pasado con *essere*, siempre: *si è svegliato*."],
      ["e non si *è* fatto la barba", "ha", "Aunque haya un objeto (*la barba*), con *si* va *essere*."],
      ["Poi si è accorto *che* pioveva", "di che", "Con un nombre es *accorgersi di*; con una oración, *che* solo, sin «de»."],
      ["i colleghi si *sono* messi a ridere", "hanno", "Con *si*, siempre *essere*: *si sono messi*."],
      ["e anche lui si *è* divertito", "ha", "*divertirsi* es reflexivo: *si è divertito*."],
      ["e si sono *raccontati* la giornata", "raccontato", "Uno al otro, con *essere*: concuerda con los dos, *raccontati*."]
    ],
    "w-17": [
      ["\"Di *chi* è questa scatola?\"", "che", "¿De quién?: una persona, *di chi*."],
      ["\"E *quella* lì, vicino", "questa", "*lì* la pone lejos: *quella*. *Questa* va con *qui*."],
      ["le tue scarpe e *qualche* maglione", "alcuni", "*maglione* está en singular: *qualche*. *Alcuni* pide plural."],
      ["*Ognuno* porta qualcosa", "Ogni", "Va solo, sin un nombre detrás: *ognuno*. *Ogni* necesita uno: *ogni amico*."],
      ["Anna porta *quel* vecchio specchio", "quello", "*quello* copia al artículo que iría ahí: *il vecchio*, *quel vecchio*."],
      ["\"Sì, ma *quelle* scale", "quegli", "*le scale*, femenino plural: *quelle*. *Quegli* es masculino."]
    ],
    "w-18": [
      ["Alla fermata non c'era *nessuno*", "qualcuno", "Con *non* delante, «nadie» es *nessuno*: la doble negación es obligatoria."],
      ["non funzionava niente, *né* il computer", "o", "«Ni… ni…» es *né… né*, y sigue más adelante: *né la stampante*."],
      ["Il capo non c'era *ancora*", "già", "«Todavía no» es *non… ancora*. *Già* es «ya»."],
      ["A pranzo non ho mangiato *neanche* un panino", "anche", "Dentro de un *non*, «ni siquiera» es *neanche*. *Anche* suma: «también»."],
      ["*Che* fame!", "Quanto", "Delante de un sustantivo la exclamación es *che*: *che fame!* *Quanto* no concuerda con *fame*."],
      ["*Mai più* una giornata così", "Non più", "«Nunca más», sin verbo, es *mai più*. *Non* necesita un verbo."]
    ],
    "w-19": [
      ["*Vivrà* a Valencia con due amiche", "Vedrà", "Es *vivere*: *vivrà*. *Vedrà* es de *vedere*, «verá»."],
      ["Poi, quando *parlerà* bene la lingua", "parli", "Hablando del futuro, *quando* pide futuro. «Cuando hable» no se copia."],
      ["I genitori *sono* un po' preoccupati", "stanno", "Cómo se siente uno va con *essere*: *sono preoccupati*. «Están» no es *stanno*."],
      ["Dove *abiterai*?", "abiterà", "La madre le habla a ella, de *tu*: *-ai*."],
      ["mamma: *andrà* tutto bene", "sarà", "«Va a estar todo bien» es *andare bene*: *andrà tutto bene*."],
      ["E noi *verremo* a trovarti", "vorremo", "Es *venire*: *verremo*. *Vorremo* es de *volere* y no lleva *a*."]
    ],
    "w-20": [
      ["\"Mi *piacerebbe* cambiare vita\"", "piacerebbero", "Lo que gustaría es un infinitivo, *cambiare*: singular."],
      ["\"*Vorrei* aprire un piccolo", "Verrei", "Es *volere*: *vorrei*. *Verrei* es de *venire* («vendría») y pediría *ad aprire*."],
      ["e la sera *guarderei* il tramonto", "guarderò", "Sigue el sueño que abrió *cucinerei*: condizionale."],
      ["\"*Sarebbe* bello\"", "Starebbe", "«Estaría bueno» es *sarebbe bello*: cómo es algo va con *essere*."],
      ["Tu *verresti* a lavorare", "vorresti", "Es *venire*, que pide *a*: *verresti a*. *Vorresti* iría sin *a*."],
      ["ma Marco non dimentica *il suo* sogno", "suo", "El posesivo lleva artículo delante de una cosa: *il suo sogno*."]
    ],
    "w-21": [
      ["delle Erbe: *ci* vado da dieci anni", "ne", "*ci* reemplaza el lugar adonde va: *al mercato*."],
      ["\"*Ne* prendo un chilo.\"", "Le", "Hay una cantidad, *un chilo*: *ne*. *Le* sería llevarse todas."],
      ["*Ne* vorrei due etti", "Lo", "Una parte, *due etti*: *ne*. *Lo* sería el queso entero."],
      ["ma *ci* resto volentieri", "ne", "Se queda ahí, en el puesto: un lugar, *ci*."],
      ["dei figli, e *ne* ridiamo insieme", "li", "*ridere di qualcosa*: *di* + algo se reemplaza con *ne*."],
      ["la borsa è pesante: *ci sono* troppe cose", "c'è", "*troppe cose* es plural: *ci sono*."]
    ],
    "w-22": [
      ["Due mesi *fa* ho prestato", "da", "Un hecho terminado, contado hacia atrás: tiempo + *fa*, detrás."],
      ["\"Certo, *te lo* porto domani\"", "ti lo", "Delante de otro pronombre, *ti* se vuelve *te*: *te lo*."],
      ["a mia sorella: *gliel'ho* prestato", "se l'ho", "«Se lo presté» no lleva *se*: *le* + *lo* = *glielo*, *gliel'ho*."],
      ["*Glielo* chiedo stasera", "Le lo", "*le* + *lo* se funden en una sola palabra: *glielo*."],
      ["Ma il libro è mio! *Me l'ha* regalato", "Mi l'ha", "Delante de otro pronombre, *mi* se vuelve *me*: *me l'ha*."],
      ["Sabato il libro *è* tornato", "ha", "*tornare* es movimiento: *essere*."],
      ["\"Grazie! *Me lo* presti ancora?\"", "Me la", "Lo que pide es *il libro*, masculino: *lo*."]
    ],
    "w-23": [
      ["Milano è più grande *di* Bologna", "che", "Dos ciudades y una sola cualidad: *di*."],
      ["costa molto più *che* a Bologna", "di", "Lo que sigue empieza con preposición (*a Bologna*): *che*."],
      ["e la cucina è *migliore*", "meglio", "Dice cómo es la cocina, un sustantivo: *migliore*. *Meglio* va con un verbo."],
      ["A Milano però *lo* stipendio", "il", "Delante de *s* + consonante, *lo*."],
      ["\"Il lavoro è importante *quanto* la", "tanto", "En la igualdad, el segundo término va con *quanto* (o *come*): «tan importante **como**»."],
      ["Il treno *ci mette* solo un'ora", "ci vuole", "El que tarda es el tren: *metterci*. *Ci vuole* no tiene a nadie que tarde."]
    ],
    "w-24": [
      ["Al lavoro *è* arrivato un nuovo collega", "ha", "*arrivare* va con *essere*."],
      ["ma crede che *parli* troppo", "parla", "*credere che* pide congiuntivo: en *-are*, la vocal es *-i*."],
      ["e che *arrivi* sempre tardi", "arriva", "Sigue dependiendo de *pensa*: congiuntivo, *arrivi*."],
      ["Credo che *abbia* bisogno di tempo", "ha", "*credo che* es opinión: congiuntivo de *avere*, *abbia*."],
      ["Spero che *si trovi* bene", "si trova", "*spero che* es deseo: congiuntivo, *si trovi*."],
      ["Adesso tutti pensano che *sia* il", "è", "«Piensan que **es**» no se copia: *pensare che* pide *sia*."]
    ],
    "w-25": [
      ["Sua sorella *le* dà qualche consiglio", "la", "*dare qualcosa a qualcuno*: a Elena, indirecto, *le*."],
      ["Bisogna che ti *vesta* in modo", "vesti", "*bisogna che* pide congiuntivo: los verbos en *-ire* hacen *-a*."],
      ["\"È normale che tu *sia* nervosa", "sei", "*È normale che* valora, no informa: congiuntivo."],
      ["*Anche se* non sai tutto", "Benché", "*sai* es indicativo: *anche se*. *Benché* pediría *sappia*."],
      ["Elena ha paura che il direttore *sia*", "è", "El miedo (*avere paura che*) pide congiuntivo."],
      ["\"Basta che tu *sorrida*", "sorridi", "*basta che* pone una condición: congiuntivo, *-ere* → *-a*."],
      ["Sono sicura che *andrà* bene", "vada", "*sono sicura che* es certeza: indicativo, acá en futuro."]
    ],
    "w-26": [
      ["Ho *già* preparato tutto", "ancora", "Está todo listo: *già*, «ya». *Ancora* es «todavía»."],
      ["Mia madre me li ha *controllati*", "controllato", "*li* va delante del verbo: el participio concuerda, *controllati*."],
      ["Spero che i colleghi *siano* gentili", "sono", "*spero che* es deseo: congiuntivo."],
      ["all'inizio farò *qualche* errore", "alcuni", "*errore* está en singular: *qualche*. *Alcuni* pide plural."],
      ["Ora *ci* sono quasi", "ne", "*esserci* es estar ahí: «ya casi **llego**», *ci sono quasi*."],
      ["con il mio sorriso *migliore*", "meglio", "Acompaña a un sustantivo, *sorriso*: adjetivo, *migliore*."]
    ],
    "w-27": [
      ["Chiara lavora in una casa editrice *da* appena", "per", "*lavora* está en presente: sigue ahí, *da* + tiempo."],
      ["All'inizio parlava *pochissimo*", "pochissima", "Modifica a un verbo, *parlava*: adverbio, no concuerda con ella."],
      ["si sente già più *sicura*", "sicuramente", "Dice cómo está ella: adjetivo. *Sicuramente* diría cómo hace algo."],
      ["Il lavoro è *davvero* interessante", "vero", "Refuerza un adjetivo: hace falta un adverbio, *davvero*."],
      ["alla fine era *completamente* stanca", "completa", "Modifica a *stanca*, un adjetivo: adverbio en *-mente*."],
      ["\"Non ho *ancora* capito tutto\"", "già", "«Todavía no» es *non… ancora*, entre auxiliar y participio."],
      ["\"ma imparo qualcosa *ogni* giorno\"", "tutti", "*giorno* está en singular: *ogni*. Con *tutti* sería *tutti i giorni*."]
    ],
    "w-28": [
      ["*Infatti* in città ci sono più università", "Tuttavia", "Confirma lo que se dijo, por qué se van: *infatti*. *Tuttavia* se opone."],
      ["*Inoltre* la vita culturale è più ricca", "Però", "Suma otra ventaja: *inoltre*. *Però* anunciaría un problema."],
      ["gli affitti sono alti, *quindi* molti", "eppure", "Lo que sigue es la consecuencia: *quindi*. *Eppure* es «y sin embargo»."],
      ["In campagna, *invece*, la vita", "mentre", "«En cambio», suelto entre comas, es *invece*. *Mentre* tiene que unir dos oraciones."],
      ["*Però* i servizi sono pochi", "Perciò", "Es una desventaja: se opone, *però*. *Perciò* es «por eso»."],
      ["tornano nei paesi, *anche se* non è", "benché", "*è* está en indicativo: *anche se*. *Benché* pediría *sia*."]
    ],
    "w-29": [
      ["\"Credo che *abbia* perso il treno\"", "ha", "*credo che* pide congiuntivo, y *perdere* va con *avere*: *abbia perso*."],
      ["\"Penso che se ne *sia* dimenticato\"", "abbia", "*dimenticarsene* es reflexivo: *essere*, y en congiuntivo, *sia*."],
      ["\"È strano che non ci *abbia* scritto", "ha", "*È strano che* valora un hecho: congiuntivo, acá pasado."],
      ["Mi dispiace che *siate* rimasti", "abbiate", "*rimanere* hace el pasado con *essere*: *siate rimasti*."],
      ["\"Speriamo che tu *sia* guarito", "sei", "*speriamo che* es deseo: congiuntivo, *sia guarito*."],
      ["Ma mi dispiace che il concerto *sia* finito", "è", "La emoción (*mi dispiace che*) pide congiuntivo."]
    ],
    "w-30": [
      ["Marta voleva che suo padre la *portasse*", "porti", "*voleva* está en pasado: congiuntivo imperfetto, *portasse*."],
      ["Sperava che il sole non *finisse* mai", "finisca", "*sperava* es pasado: *finisse*. Con *spera* sería *finisca*."],
      ["Sua madre, invece, voleva che *studiasse*", "studiava", "*volere che* pide congiuntivo, y en pasado: *studiasse*."],
      ["Marta faceva finta che le *piacesse*", "piaceva", "*fare finta che* no es un hecho: congiuntivo, y en pasado."],
      ["sua madre da giovane *aveva* suonato", "avesse", "*ha scoperto che* cuenta un hecho cierto: indicativo."],
      ["Non immaginava che *avesse* avuto quel sogno", "abbia", "*immaginava* es pasado y el sueño es anterior: trapassato, *avesse avuto*."]
    ],
    "w-31": [
      ["*Avrebbe voluto* dormire di più", "Vorrebbe", "Es del viernes pasado y no pudo: condizionale passato."],
      ["il taxi è arrivato tardi e il treno *è* partito", "ha", "*partire* es movimiento: *essere*."],
      ["\"*Avrei* potuto prendere la metro.\"", "Sarei", "Con un modal manda el infinitivo: *prendere* va con *avere*."],
      ["Mi dispiace, *sarei arrivato* alle dieci", "arriverei", "Ya no va a pasar (*adesso arriverò a mezzogiorno*): condizionale passato."],
      ["\"Non *si* preoccupi", "ti", "*preoccupi* es de usted: el pronombre es *si*."],
      ["Paolo ha riso, *finalmente* tranquillo", "alla fine di", "«Por fin tranquilo»: *finalmente*. *alla fine di* pide un sustantivo."]
    ],
    "w-32": [
      ["pensavo che *non mi rispondessi* più", "non mi risponda", "*pensavo* es pasado: congiuntivo imperfetto, *rispondessi*."],
      ["Temevo che tuo padre ti *avesse* proibito", "abbia", "*temevo* es pasado y la prohibición es anterior: trapassato, *avesse proibito*."],
      ["ho capito che mi *avevi* aspettato", "avessi", "*ho capito che* da un hecho por cierto: indicativo."],
      ["Ti prometto che *troverò* un lavoro", "avrei trovato", "*prometto* está en presente: futuro. *Avrei trovato* iría con *ti ho promesso*."],
      ["Spero che tu non *abbia* cambiato idea", "avessi", "*spero* está en presente y el cambio es anterior: congiuntivo passato."],
      ["Sapeva che i nonni si *erano* sposati", "fossero", "*sapere che* es certeza: indicativo, *si erano sposati*."],
      ["ma non immaginava che *fosse* stato", "sia", "*immaginava* es pasado y el hecho es anterior: *fosse stato*."]
    ],
    "w-33": [
      ["\"Che cosa *fareste* se foste", "faceste", "La consecuencia va en condizionale; el congiuntivo es para lo que sigue a *se*."],
      ["Se fossi sindaco, *costruirei* un parco", "costruissi", "Después de *se fossi*, la consecuencia: condizionale."],
      ["\"Se *avessi* tanti soldi", "avrei", "Detrás de un *se* hipotético nunca va condizionale: *se avessi*."],
      ["la scuola *comincerebbe* alle dieci", "cominciasse", "Es la consecuencia de *se comandassi io*: condizionale."],
      ["\"E se *foste* stati sindaci", "sareste", "Hipótesis sobre el año pasado: *se* + congiuntivo trapassato, *foste stati*."],
      ["\"*Avremmo* chiuso le strade", "Avessimo", "Lo que habrían hecho: condizionale passato."],
      ["Così adesso *potremmo* giocare fuori", "potessimo", "Es la consecuencia, y ahora: condizionale. El congiuntivo va solo detrás de *se*."]
    ],
    "w-34": [
      ["C'è una libreria *in cui* passo", "che", "Pasa las horas **en** la librería: hace falta la preposición, *in cui*."],
      ["È in una piccola via *che* pochi conoscono", "cui", "Pocos conocen la calle: objeto directo, sin preposición, *che*."],
      ["è un signore anziano *con cui* parlo", "con che", "Después de preposición, para un antecedente, *cui*: *con cui*."],
      ["alcuni *dei quali* hanno più", "dei cui", "«Algunos **de los cuales**»: *dei quali*. *Cui* no lleva artículo así."],
      ["I clienti *che* entrano per la prima volta", "chi", "Con antecedente (*i clienti*), *che*. *Chi* va solo: «el que»."],
      ["È il posto *in cui* mi sento a casa", "a cui", "Se siente en casa **en** ese lugar: *in cui*."]
    ],
    "w-35": [
      ["Il latte viene *munto* la sera", "munta", "*il latte* es masculino en italiano, y en la pasiva el participio concuerda: *munto*."],
      ["La forma *viene* poi immersa in acqua", "ha", "A la horma la sumergen: pasiva, *venire* + participio. Con *ha*, la que sumerge sería ella."],
      ["Dopo, le forme sono *sistemate* su", "sistemati", "En la pasiva el participio concuerda con el sujeto: *le forme*, *sistemate*."],
      ["Il formaggio *deve essere* stagionato", "va essere", "La obligación: *deve essere stagionato* o *va stagionato*. *Va* lleva directo el participio."],
      ["Ogni forma è esaminata *da* un esperto", "per", "Quien hace la acción, en la pasiva, va con *da*. El «por» no es *per*."],
      ["*è stato* citato perfino da Boccaccio", "è venuto", "La pasiva con *venire* solo va en tiempos simples. En los compuestos, *essere*."]
    ],
    "w-36": [
      ["In Italia, a tavola, *si seguono* alcune", "si segue", "Lo que se sigue es plural, *alcune regole*: *si seguono*."],
      ["sugli spaghetti al pesce non *si mette* il", "si mettono", "Lo que se pone es *il parmigiano*, singular. *Spaghetti* lleva *su*: no manda."],
      ["Al bar *si* paga prima alla cassa", "ci", "La gente en general: *si paga*. *Ci paga* sería «nos paga»."],
      ["Il caffè si prende *in* piedi", "a", "«De pie» es *in piedi*. *A piedi* es «caminando»."],
      ["La domenica si *pranza* con la famiglia", "pranzano", "No hay una cosa que mande (*con la famiglia*): impersonal, siempre singular."],
      ["*Si parla* di tutto", "Si parlano", "Lo que sigue lleva *di*: no es sujeto. Impersonal, en singular."]
    ],
    "w-37": [
      ["visse un ragazzo che si *chiamava* Cola", "chiamò", "El nombre es descripción, fondo del relato: imperfetto."],
      ["per questo *lo* chiamarono Colapesce", "gli", "*chiamare qualcuno*: directo, *lo*."],
      ["Un giorno il re *volle* metterlo", "voleva", "*Un giorno* empieza la acción: passato remoto."],
      ["in mare e Cola la *riportò*", "riportava", "Un hecho después del otro (*gettò… e…*): passato remoto."],
      ["scoprì che la Sicilia *poggiava* su tre", "poggiò", "Cómo estaba la isla, no algo que pasó: imperfetto."],
      ["*Decise* di restare sotto il mare", "Decideva", "Una decisión, en un momento: passato remoto."],
      ["Da quel giorno nessuno lo *vide* più", "visse", "Es *vedere*: *vide*, «vio». *Visse* es de *vivere*, «vivió»."]
    ],
    "w-38": [
      ["Mi ha detto che *aveva* trovato", "avesse", "*dire che*, afirmando, va con indicativo: *aveva trovato*."],
      ["e che *sarebbe partita* la settimana dopo", "partirebbe", "El futuro contado desde el pasado: condizionale passato, no «partiría»."],
      ["Mi ha chiesto *se* potevo aiutarla", "che", "Una pregunta de sí o no, contada: *chiedere se*."],
      ["ma che la domenica *ero* libero", "stavo", "Estar libre es *essere libero*."],
      ["e che mi *avrebbe offerto* la cena", "offrirebbe", "Una promesa contada en pasado: condizionale passato."],
      ["Mi ha detto *di* non dirlo a nessuno", "che", "Una orden contada: *dire di* + infinitivo."],
      ["Io le ho promesso che *avrei mantenuto*", "manterrei", "*ho promesso* es pasado y la promesa viene después: condizionale passato."]
    ],
    "w-39": [
      ["*Aveva* vent'anni e non parlava", "Ebbe", "La edad es fondo, como *non parlava*: imperfetto."],
      ["che, se non *fosse* partito", "sarebbe", "Detrás de un *se* hipotético no va condizionale: *se non fosse partito*."],
      ["dove *conobbe* mia nonna", "conosceva", "La conoció ahí, un hecho del relato: remoto. *Conosceva* sería que ya la conocía."],
      ["Quando gli chiedevo se gli *mancasse*", "manchi", "*chiedevo* está en pasado: congiuntivo imperfetto, *mancasse*."],
      ["mi rispondeva che l'Italia *era*", "fosse", "*rispondere che* afirma: indicativo."],
      ["Credo che *sia stato* un uomo", "è stato", "*credo che* pide congiuntivo, y mira hacia atrás: passato, *sia stato*."],
      ["non so se io ci *sarei* riuscito", "fossi", "Este *se* es una pregunta indirecta, no una condición: admite el condizionale."]
    ],
    "w-40": [
      ["Non *sappiamo* fare niente", "conosciamo", "Saber hacer algo es *sapere* + infinitivo. *Conoscere* no lleva verbo."],
      ["Abbiamo fatto *rifare* il tetto", "rifatto", "Lo encargaron: *fare* + infinitivo. El participio es solo *fatto*."],
      ["fatto dipingere le pareti *da* un amico", "per", "Quien hace el trabajo va con *da*. El «por» no es *per*."],
      ["perché le luci si spegnevano da *sole*", "soli", "Las que se apagan son *le luci*, femenino: *da sole*."],
      ["e suo figlio ci ha fatto *vedere* dove", "visto", "«Nos mostró» es *fare vedere*: detrás de *fatto*, infinitivo."],
      ["Io *lo* lascio sognare", "gli", "*sognare* va sin objeto: la persona es el directo, *lo lascio sognare*."]
    ],
    "w-41": [
      ["La prima notte in campagna non riuscivo *a* dormire", "di", "Lograr, poder: *riuscire a*."],
      ["Dalla finestra vedevo la luna *salire*", "salendo", "Con *vedere*, lo que hace el otro va en infinitivo. «La veía **subiendo**» no se copia."],
      ["A un certo punto *ho sentito* qualcuno", "sentivo", "*A un certo punto* pasa algo nuevo: passato prossimo."],
      ["Ho visto un'ombra *passare* vicino", "passa", "Dos verbos conjugados no se pegan: *vedere* + infinitivo."],
      ["e ho sentito il cuore *battere* forte", "battendo", "*sentire* + infinitivo: *sentire il cuore battere*."],
      ["e finalmente mi sono *addormentata*", "addormentato", "Es una mujer (*da sola*): con *essere*, el participio concuerda."]
    ],
    "w-42": [
      ["A gennaio Luca ha deciso *di* cambiare", "a", "*decidere di* + infinitivo. El castellano no pone nada."],
      ["e ha cominciato *a* correre", "di", "Empezar **a**: *cominciare a*."],
      ["Ha promesso alla moglie *di* tornare", "a", "*promettere di* + infinitivo. El castellano no pone nada."],
      ["e ha provato *a* imparare", "di", "Intentar es *provare a*. Con *di* va *cercare*."],
      ["ma non *è* riuscito a trovare", "ha", "*riuscire* hace el pasado con *essere*, aunque sea «lograr»."],
      ["però si è stancato *di* mangiare", "a", "Cansarse **de**: *stancarsi di*."],
      ["\"Continui *a* correre?\"", "di", "«Seguís corriendo» es *continuare a* + infinitivo."]
    ],
    "w-43": [
      ["*Imparare* una lingua da adulti", "Imparando", "Es el sujeto de *non è impossibile*: infinitivo. El gerundio no puede ser sujeto."],
      ["è più utile *che* passare tre ore", "di", "Compara dos infinitivos: *che*."],
      ["Dopo *aver letto* un testo", "leggere", "*dopo* pide el infinitivo compuesto: *dopo aver letto*."],
      ["ripetere senza *capire* serve", "capendo", "Detrás de una preposición, infinitivo: *senza capire*."],
      ["perché il sonno aiuta *a* ricordarle", "di", "*aiutare a* + infinitivo."],
      ["*Sbagliare* fa parte del processo", "Sbagliando", "El sujeto de *fa parte* es el infinitivo. *Sbagliando* sería «equivocándose»."],
      ["Per non *perdere* la motivazione", "perdendo", "Detrás de *per*, infinitivo."]
    ],
    "w-44": [
      ["*Parlando* del passato, si sono accorte", "Parlato", "Mientras hablaban, a la vez: gerundio."],
      ["di non vedersi *da* dieci anni", "per", "Hace diez años y sigue siendo así: *da* + tiempo."],
      ["*Finita* la cena, hanno camminato", "Finito", "El participio absoluto concuerda con lo que terminó: *la cena*, *finita*."],
      ["*Arrivate* al ponte, si sono fermate", "Arrivati", "Son dos mujeres: con *essere*, el participio concuerda, *arrivate*."],
      ["\"*Pensando* a quegli anni", "Pensato", "Mientras lo piensa le da nostalgia: gerundio."],
      ["\"*Vedendoti*, mi sembra ieri.\"", "Ti vedendo", "Con el gerundio, el pronombre va detrás y pegado: *vedendoti*."],
      ["si sono promesse *di* rivedersi", "a", "*promettere di* + infinitivo."]
    ],
    "w-45": [
      ["ma ce l'ha *fatta*", "fatto", "*farcela*: con *la* fija, el participio termina en *-a*."],
      ["le gambe non *ce la* facevano più", "se la", "Poder con algo es *farcela*, siempre con *ce la*, sea quien sea."],
      ["e Paolo *se l'è* presa un po'", "se l'ha", "*prendersela* es reflexivo: *essere*, *se l'è presa*."],
      ["All'arrivo sua figlia *gli* ha detto", "lo", "*dire a qualcuno*: a él, indirecto, *gli*."],
      ["Paolo non *ci* credeva", "ne", "*credere a qualcosa*: *a* + algo se reemplaza con *ci*."],
      ["\"L'anno prossimo *ci metterò* meno\"", "ci vorrò", "El que tarda es él: *metterci*. *Volerci* no se conjuga con quien tarda."]
    ],
    "w-46": [
      ["vive un *vecchietto* simpaticissimo", "vecchiaccio", "Es simpatiquísimo: *-etto*, con cariño. *-accio* desprecia."],
      ["Ogni mattina il signor Bruno scende con il suo *cappellino*", "capellino", "Es un sombrero, *cappello*, con dos *p*. *Capellino* viene de *capello*, el pelo."],
      ["e dà qualche *briciolina*", "bricioline", "*qualche* va siempre con singular, aunque sean varias miguitas."],
      ["Ieri il gattino *è* sparito", "ha", "*sparire* es un cambio de estado: *essere*."],
      ["l'ha cercato in ogni *angolino*", "angolini", "*ogni* va siempre con singular."],
      ["Alla fine l'abbiamo trovato dentro *uno scatolone*", "una scatoletta", "Adentro duerme un gato: caja grande, *-one*. La *scatoletta* es chica, una latita."],
      ["ci ha offerto un *caffettino* al bar", "caffettiera", "*-ino* achica: un cafecito. *Caffettiera* es la cafetera, y es femenina."]
    ],
    "w-47": [
      ["della nonna servono *mezzo* chilo", "mezza", "*mezzo* delante concuerda: *chilo* es masculino."],
      ["una costa di sedano e *mezza* cipolla", "mezzo", "*mezzo* delante concuerda: *cipolla* es femenino."],
      ["la ricetta basta per *una decina* di persone", "dieci", "Lo que sigue lleva *di*: cantidad aproximada, *una decina di*. *Dieci* iría sin *di*."],
      ["*Un terzo* del ragù", "Il terzo", "La fracción es *un terzo*, con *di* detrás. *Il terzo* es el orden: el tercero."],
      ["agli zii, che *ne* vanno pazzi", "ci", "*andare pazzo di qualcosa*: *di* + algo se reemplaza con *ne*."]
    ],
    "w-48": [
      ["Il caffè, *lo* prendo sempre", "ne", "El tema va adelante y se retoma: *il caffè*, objeto directo, *lo*."],
      ["Il barista, Gino, *lo* conosco", "gli", "*conoscere qualcuno* es directo, sin *a*: se retoma con *lo*."],
      ["Di calcio, con lui, *ne* parlo", "lo", "El tema empieza con *di*: se retoma con *ne*."],
      ["\"La Juve, quest'anno, non *la* ferma", "lo", "Se retoma *la Juve*, femenino y directo: *la*."],
      ["È stato lui *a* farmi conoscere", "di", "«Fue él el que…» con infinitivo: *è stato lui a* + infinitivo."],
      ["Il cornetto, invece, *l'ho* sempre preso", "ho", "Si el objeto va adelante, el pronombre lo retoma: *il cornetto l'ho preso*."],
      ["Ma questo, a lui, non *gliel'ho* mai detto", "gli ho", "Falta retomar *questo*, que va adelante: *gli* + *lo* = *glielo*."]
    ],
    "w-49": [
      ["*avranno* inizio i lavori", "avrà", "El sujeto viene detrás y es plural: *i lavori avranno inizio*."],
      ["tale periodo, *la cui* durata", "la quale", "«**Cuya** duración»: *la cui* + sustantivo."],
      ["Si *invitano* pertanto i residenti", "invita", "El *si* pasivante concuerda: *i residenti*, plural, *si invitano*."],
      ["*Qualora* vi fossero esigenze", "Siccome", "*fossero* es congiuntivo: *qualora*, «en caso de que». *Siccome* da una causa, con indicativo."],
      ["si prega *di* contattare", "a", "*pregare di* + infinitivo: la fórmula de los avisos."],
      ["il disagio e confidiamo *nella* consueta", "della", "*confidare in*: *in* + *la* = *nella*. Con *di* va *fidarsi*."]
    ],
    "w-50": [
      ["Valeria non osava dire *al suo* coinquilino", "a suo", "El posesivo sin artículo es solo para parientes en singular: *al suo coinquilino*."],
      ["Altre parole, però, *sono* state più", "hanno", "*essere* hace el pasado con *essere*: *sono state*."],
      ["in italiano il *burro* si spalma", "asino", "Se unta en el pan: es la manteca, *burro*. El animal es *asino*."],
      ["pensando alla *durata*", "larghezza", "Quería decir que duró mucho, *lungo*. *Largo* es «ancho»: eso es *larghezza*."],
      ["*Ormai* Valeria ha imparato la lezione", "Ancora", "«A esta altura ya»: *ormai*. *Ancora* es «todavía»."],
      ["una parola che somiglia *allo* spagnolo", "lo", "*somigliare a qualcosa*, siempre con *a*."]
    ],
    "w-51": [
      ["vuol dire che *è* passato un anno", "ha", "El tiempo que pasa: *passare* sin objeto va con *essere*."],
      ["a distinguere il passato prossimo *dall'*imperfetto", "dell'", "Distinguir una cosa **de** otra es separarla: *distinguere da*."],
      ["ti fa ancora qualche *scherzo*", "scherzi", "*qualche* va siempre con singular."],
      ["Non che tu *sia* diventato perfetto", "sei", "*non che* niega una idea: congiuntivo."],
      ["Però, se ti *fossi* arreso a febbraio", "saresti", "Detrás de un *se* hipotético, congiuntivo: *se ti fossi arreso*."],
      ["e il prossimo anno *scrivimi* in italiano", "scrivermi", "Es una orden a *tu*, como *continua*: imperativo, con el pronombre pegado."]
    ],
    "w-52": [
      ["Alle otto e mezza Martina *era* già", "fu", "Dónde estaba cuando empieza el relato: fondo, imperfetto."],
      ["*Aveva* studiato per un anno intero", "Ha", "Pasó antes de esa mañana (*ora doveva*): trapassato, *aveva studiato*."],
      ["doveva dimostrare di *aver raggiunto*", "raggiungere", "Lo que demuestra ya lo logró antes: infinitivo compuesto."],
      ["si sentì a suo agio: *le* chiedevano", "la", "*chiedere a qualcuno di fare*: indirecto, *le*."],
      ["Un mese dopo *arrivò* la mail", "arrivava", "*Un mese dopo* el relato avanza: passato remoto."],
      ["Martina la *lesse* tre volte", "leggeva", "Tres veces contadas, un hecho cerrado: passato remoto."],
      ["\"Ce l'ho *fatta*!\"", "fatto", "*farcela*: con *la* fija, el participio termina en *-a*."]
    ],
    // Lecturas largas y de cultura
    "c-dante": [
      ["nasce *a* Firenze nel 1265", "in", "Las ciudades van con *a*: *a Firenze*, *a Ravenna*. *In* es para países y regiones."],
      ["non solo *dai* professori", "dagli", "*i professori*: *da* + *i* = *dai*. *Dagli* es para vocal, *z* o *s* + consonante."],
      ["la donna che *ha* amato", "è", "*amare* lleva una persona amada, objeto directo: el pasado va con *avere*."],
      ["lontano *dalla* sua città", "della", "«Lejos de» es *lontano da*: *da* + *la* = *dalla*."],
      ["sanno *a* memoria", "di", "«De memoria» se dice *a memoria*: cambia la preposición."],
      ["Non a caso *lo* chiamano", "gli", "Llaman a Dante, objeto directo: *lo*. *Gli* sería «le»."]
    ],
    "c-boom": [
      ["e l'inizio *dei* Sessanta", "degli", "*Sessanta* empieza con *s* + vocal: *i Sessanta*, y *di* + *i* = *dei*."],
      ["per andare a lavorare *a* Torino", "in", "Las ciudades van con *a*, aunque el verbo sea trabajar o vivir."],
      ["*Nel* 1954 la Rai comincia", "In", "El año lleva artículo en italiano: *il 1954*, y *in* + *il* = *nel*."],
      ["a scrivere *agli* adulti", "ai", "*gli adulti*, por la vocal: *a* + *gli* = *agli*."],
      ["Ma il boom *ha* anche un lato", "tiene", "«Tener» es *avere*. *Tenere* es sostener algo o guardarlo."],
      ["accusa *la* società dei consumi", "alla", "*accusare qualcuno*: objeto directo, sin la *a* del castellano."]
    ],
    "cv-27": [
      ["ordinano *velocemente* un caffè", "veloce", "Dice cómo piden: adverbio en *-mente*. *Veloce* describe a una cosa o a una persona."],
      ["e fanno colazione *in* piedi", "a", "«De pie» es *in piedi*. *A piedi* es «caminando»."],
      ["di solito, *prima* paghi alla cassa", "primo", "Dice el orden de las acciones: adverbio, *prima… poi*. *Primo* acompaña a un nombre."],
      ["poi *lo* dai al barista", "gli", "Lo que das es *lo scontrino*: directo, *lo*. A quién ya está dicho: *al barista*."],
      ["un caffè costa *circa* un euro", "verso", "Cantidad aproximada: *circa*. *Verso* es para la hora: *verso le otto*."],
      ["può essere *tranquillamente* il doppio", "tranquillo", "Modifica al verbo («sin problema»), no al precio: adverbio en *-mente*."],
      ["*Dopo* pranzo gli italiani", "Dopo di", "*dopo* va directo delante de un nombre: *dopo pranzo*. *Dopo di* es para pronombres: *dopo di me*."],
      ["Naturalmente nessuno *te lo* vieta", "ti lo", "Delante de otro pronombre, *ti* pasa a *te*: *te lo vieta*."]
    ],
    "cv-28": [
      ["*Infatti* è il Comune che raccoglie", "Tuttavia", "Confirma lo anterior y da ejemplos: *infatti*. *Tuttavia* es «sin embargo»."],
      ["hanno uno statuto speciale, *cioè* più autonomia", "però", "Explica qué quiere decir *speciale*: *cioè*, «o sea». No hay ningún contraste."],
      ["*Per questo* un ospedale in Lombardia", "Eppure", "Cada región organiza la sanidad, y esta es la consecuencia: *per questo*. *Eppure* es «y sin embargo»."],
      ["Esistono ancora, *però* contano", "perciò", "Siguen, pero pesan menos: contraste, *però*. *Perciò* es «por eso»."],
      ["*Insomma*, per un documento", "Siccome", "Cierra y resume. *Siccome* abre una causa y pide otra oración después: acá no viene."],
      ["dipende *dalla* Regione", "della", "*dipendere da*: *da* + *la* = *dalla*. El castellano dice «de»."]
    ],
    "c-galileo": [
      ["fa sembrare *vicine* le cose lontane", "vicino", "Describe a *le cose*, aunque venga antes: femenino plural, como *lontane*."],
      ["e intorno *a* Giove girano", "di", "«Alrededor de» es *intorno a*, con *a*."],
      ["forse *aveva* ragione Copernico", "abbia", "*forse* va con indicativo. El congiuntivo lo pide *può darsi che*."],
      ["Nel 1633 l'Inquisizione *lo* processa", "gli", "*processare qualcuno*: objeto directo, *lo*."],
      ["non ci sono prove che *l'abbia* detto", "l'ha", "*non ci sono prove che* pone el hecho en duda, y es pasado: congiuntivo passato, *abbia detto*."],
      ["vicino *a* Firenze", "di", "«Cerca de» es *vicino a*, con *a*."]
    ],
    "cv-29": [
      ["che gli italiani *conoscono* bene", "sanno", "Conocer una cosa es *conoscere*. *Sapere* es saber un dato o saber hacer algo."],
      ["in un voto nazionale *hanno* votato anche le donne", "sono", "*votare* va con *avere*, aunque el sujeto venga después del verbo."],
      ["Per chiederlo *servono* cinquecentomila firme", "serve", "El sujeto son las firmas, plural y detrás del verbo: *servono*."],
      ["vale solo se *ha* votato più della metà", "abbia", "Condición real con *se*: indicativo. El congiuntivo presente o passato nunca va ahí."],
      ["Alcuni pensano che gli italiani *abbiano* perso", "hanno", "*pensano che* da una opinión: congiuntivo, y como es pasado, *abbiano perso*."],
      ["altri credono che molti elettori *siano* rimasti", "abbiano", "*rimanere* va con *essere*, también en congiuntivo: *siano rimasti*."],
      ["Probabilmente *hanno* ragione", "abbiano", "*probabilmente* es un adverbio, no abre un *che*: indicativo."]
    ],
    "cv-30": [
      ["c'è *stata* solo la Rai", "stato", "Con *essere* el participio concuerda con el sujeto, aunque venga después: *la Rai*, *stata*."],
      ["perché tutti *potessero* vedere", "possano", "Es una finalidad («para que») y el verbo principal es pasado, *andavano*: congiuntivo imperfetto."],
      ["*Negli* anni Sessanta un maestro", "Nei", "*gli anni*, por la vocal: *in* + *gli* = *negli*."],
      ["chi non era andato a scuola *imparasse* l'italiano", "impari", "*voleva che* pide congiuntivo, y en pasado: *imparasse*."],
      ["hanno una *lunga* storia", "larga", "«Larga» es *lunga*. *Larga*, en italiano, es «ancha»."],
      ["ma *per* molto tempo il più letto", "da", "Un tiempo ya cerrado (*è stato*): *per*. *Da* es para lo que todavía dura."],
      ["i giornali online *fossero* gratis", "siano", "*vorrei che* pide congiuntivo imperfetto, aunque se hable de hoy: *fossero*."]
    ],
    "c-garibaldi": [
      ["Garibaldi parte *da* Quarto", "di", "De dónde sale: *partire da*. *Di* sería de quién es o de dónde es."],
      ["Sbarcano a Marsala, *in* Sicilia", "a", "Las regiones y las islas grandes van con *in*. La *a* es para la ciudad, *a Marsala*."],
      ["Garibaldi incontra *il* re", "al", "*incontrare qualcuno*: objeto directo, sin la *a* del castellano."],
      ["*diventerà* capitale solo", "diventerebbe", "Es un hecho que viene después de 1861: futuro. *Diventerebbe* pediría una condición."],
      ["Massimo d'Azeglio *avrebbe detto*", "direbbe", "Se cuenta sin asegurarlo (*secondo la tradizione*) y es pasado: condizionale passato."],
      ["gli altri parlavano *i loro* dialetti", "loro", "El posesivo lleva artículo, y *loro* siempre: *i loro dialetti*."]
    ],
    "cv-31": [
      ["quello *a* tempo indeterminato", "per", "El castellano dice «por tiempo indeterminado»; el italiano, *a tempo indeterminato*."],
      ["dallo stipendio lordo *spariscono* le tasse", "sparisce", "El sujeto viene después y es plural: *le tasse e i contributi*."],
      ["quando il contratto *finisce* c'è", "finisca", "*quando* + indicativo: donde el castellano dice «cuando termine», el italiano pone *quando finisce*."],
      ["che l'azienda ha messo *da* parte", "di", "«Ahorrar, apartar» es *mettere da parte*."],
      ["Al primo stipendio *avrei voluto* comprare", "vorrei", "Un deseo pasado que no se cumplió: condizionale passato."],
      ["ho capito che *avrei* dovuto leggere", "sarei", "Con *dovere* manda el verbo que sigue, y *leggere* va con *avere*: *avrei dovuto leggere*."]
    ],
    "cv-32": [
      ["per lavorare *bastasse* il passaporto", "basti", "*pensava* es pasado y habla de ese momento: congiuntivo imperfetto."],
      ["gli hanno detto che prima *doveva*", "dovesse", "*dire che* informa un hecho: indicativo. El congiuntivo es para *pensare che*."],
      ["Gli stranieri lo chiedono *all'*Agenzia", "dall'", "*chiedere a qualcuno*, como después *al consolato*: *a* + *l'* = *all'*."],
      ["*Qualche settimana* dopo", "Qualche settimane", "*qualche* va siempre con singular, aunque hable de varias."],
      ["non sapeva che *servisse* anche", "serva", "*non sapeva che* está en pasado: el congiuntivo también, *servisse*."],
      ["con la tessera *avrebbe* potuto scaricare", "avesse", "*ha spiegato che* informa: nada pide congiuntivo. Es el futuro visto desde el pasado, *avrebbe potuto*."],
      ["le spese dei medicinali *dalle* tasse", "delle", "Descontar una cosa **de** otra es separarla: *scaricare da*, *dalle tasse*."]
    ],
    "cv-33": [
      ["Medicina e Giurisprudenza, *invece*, hanno", "infatti", "Se oponen a las carreras de dos niveles: *invece*. *Infatti* confirma lo anterior."],
      ["Una differenza che sorprende *gli* argentini", "agli", "*sorprendere qualcuno*: objeto directo, sin la *a* del castellano."],
      ["si siede davanti *al* professore", "del", "«Delante de» es *davanti a*: *a* + *il* = *al*."],
      ["Il voto va *da* diciotto a trenta", "di", "«De… a…» es *da… a…*: *da* marca el punto de partida."],
      ["Se il voto non ti *piace*", "piaccia", "Condición real con *se*: indicativo. El congiuntivo presente nunca va ahí."],
      ["Se *avessi* saputo che gli esami", "avrei", "Detrás de *se* no va el condizionale: *se avessi saputo, avrei studiato*."],
      ["di nuovo, *sceglierei* ancora l'Italia", "scegliessi", "La condición ya está, *se dovessi*; acá va la consecuencia: condizionale."]
    ],
    "c-calvino": [
      ["Marco Polo racconta le città *che* ha visitato", "cui", "Visitó las ciudades: objeto directo, *che*. *Cui* necesita una preposición delante."],
      ["*Ogni* città ha un nome di donna", "Tutte", "El verbo está en singular, *ha*: *ogni città*. Con *tutte* sería *tutte le città hanno*."],
      ["forse Marco Polo *descrive* sempre", "descriva", "*forse* va con indicativo; el congiuntivo lo pide *può darsi che*."],
      ["Venezia, quella da *cui* è partito", "che", "Detrás de una preposición, *cui*: *da cui*."],
      ["si può aprire *a* caso", "per", "*a caso* es «al azar», en cualquier página. *Per caso* es «por casualidad»."],
      ["Calvino, nato *a* Cuba", "in", "*Cuba* va sin artículo y con *a*, como las ciudades y las islas chicas."],
      ["pensava che la leggerezza *fosse* una virtù", "sia", "*pensava* está en pasado: congiuntivo imperfetto, *fosse*."]
    ],
    "cv-34": [
      ["il cenone della vigilia, in *cui*", "che", "Detrás de una preposición no va *che*: *in cui*."],
      ["il giorno del pranzo in famiglia, *che* può durare", "in cui", "El almuerzo es el sujeto de *può durare*: *che*, sin preposición."],
      ["mangiano le lenticchie, *che* secondo", "di cui", "Las lentejas traen plata: son el sujeto, *che*, sin preposición."],
      ["brindano con *lo* spumante", "il", "Delante de *s* + consonante (*sp-*) va *lo*."],
      ["La notte *prima* passa la Befana", "scorsa", "La noche anterior al 6: *la notte prima*. *La notte scorsa* es «anoche», contando desde hoy."],
      ["C'è un proverbio *che* tutti", "di cui", "*conoscere un proverbio*, directo: *che*. *Di cui* sería con *parlare di*."]
    ],
    "cv-35": [
      ["i rifiuti *vengono* divisi in casa", "stanno", "La pasiva se hace con *essere* o *venire* más el participio. *Stare* no la forma."],
      ["Ogni tipo di rifiuto *va* messo", "vanno", "*ogni* es singular: *va messo*, «hay que ponerlo»."],
      ["il lunedì viene *ritirata* la carta", "ritirato", "El participio de la pasiva concuerda con lo que se retira: *la carta*."],
      ["*Chi* sbaglia rischia una multa", "Che", "«El que», «quien», sin nadie nombrado antes: *chi*."],
      ["un sacchetto sbagliato può *essere* lasciato", "aver", "Al bolsito lo dejan otros: pasiva, *può essere lasciato*."],
      ["per cento dei rifiuti *viene riciclato*", "ricicla", "Los residuos no reciclan, los reciclan: pasiva, *viene riciclato*."]
    ],
    "c-beccaria": [
      ["un libretto che *fa* il giro d'Europa", "dà", "«Dar la vuelta» es *fare il giro*, con *fare*."],
      ["In un'epoca in *cui* la tortura", "che", "Detrás de una preposición, *cui*: *in cui*, «en la que»."],
      ["pur di *smettere* di soffrire", "lasciare", "«Dejar de» hacer algo es *smettere di*. *Lasciare* es dejar una cosa o permitir."],
      ["secondo *lui*, a scoraggiare", "egli", "Detrás de una preposición va la forma tónica: *secondo lui*. *Egli* solo puede ser sujeto."],
      ["non è la crudeltà della pena, *ma* la sua certezza", "però", "Es el «sino» del castellano: *non… ma…*. *Però* no hace ese trabajo."],
      ["il primo Stato moderno *ad* abolire", "in", "«El primero en» hacer algo: *il primo a*, y delante de vocal, *ad*."]
    ],
    "cv-36": [
      ["Le regole *si trovano* nel regolamento", "si trova", "El verbo con *si* concuerda con la cosa: *le regole*, plural."],
      ["chi non le rispetta se *ne* accorge", "lo", "*accorgersi di qualcosa*: el *di* + cosa se vuelve *ne*."],
      ["Di solito non *si può* fare rumore", "si possono", "Lo que no se puede es una sola cosa, *fare rumore*: singular."],
      ["Non *si stendono* i panni", "si stende", "El sujeto viene después, *i panni*, plural: *si stendono*."],
      ["dove *si discute* di tutto", "si discutono", "*discutere di* no deja un sujeto: impersonal, siempre en singular."],
      ["e si cerca *di* mettere d'accordo", "a", "«Tratar de» es *cercare di*, con *di*."]
    ],
    "cv-37": [
      ["l'assistenza *dipendeva* dalle", "dipese", "Cómo eran las cosas antes de la reforma: situación de fondo, imperfetto."],
      ["molte persone non avevano *nessuna* copertura", "qualche", "Con *non* delante, «ninguna» es *nessuna*. *Qualche* es para afirmar o preguntar."],
      ["che si sceglie *da* un elenco", "di", "Se saca **de** una lista: punto de partida, *da un elenco*."],
      ["*si paga* spesso una piccola quota", "si pagano", "Lo que se paga es *una piccola quota*, singular. Los exámenes van con *per*."],
      ["La legge *fu votata* quasi", "votò", "La ley no vota, la votan los partidos: pasiva, *fu votata*."],
      ["*era stata* due anni prima", "è stata", "Es anterior a otro hecho pasado, la firma: trapassato, *era stata*."]
    ],
    "c-machiavelli": [
      ["I Medici *sono* tornati al potere", "hanno", "*tornare* es movimiento: el pasado va con *essere*."],
      ["di aver partecipato *a* una congiura", "in", "«Participar en» es *partecipare a*."],
      ["Si ritira *in* campagna", "alla", "«Al campo» es *in campagna*, sin artículo."],
      ["un libro breve che *cambierà*", "cambierebbe", "El relato está en presente (*scrive*) y esto viene después: futuro. *Cambierebbe* pediría una condición."],
      ["non descrive lo Stato ideale, *ma* la politica", "però", "«Sino» es *ma*, detrás de un *non*. *Però* no sirve para corregir."],
      ["Spesso *gli* si attribuisce la frase", "lo", "*attribuire qualcosa a qualcuno*: la frase es lo atribuido, a él *gli*."],
      ["Il Principe *fu pubblicato* nel 1532", "pubblicò", "El libro no publica, lo publican: pasiva, *fu pubblicato*."]
    ],
    "cv-38": [
      ["hanno incrociato *le* braccia", "i", "*il braccio* es masculino, pero su plural es femenino: *le braccia*."],
      ["hanno spiegato che *chiedevano* contratti", "chiedessero", "*spiegare che* informa: indicativo. En pasado, «pedimos» pasa a *chiedevano*."],
      ["gli stipendi erano fermi *da* anni", "per", "Seguían congelados en ese momento: *da*, «desde hacía años»."],
      ["il governo *avrebbe aperto* un tavolo", "aprirebbe", "Futuro visto desde el pasado (*ha risposto che*): condizionale passato."],
      ["Chi usa i mezzi pubblici *conosce* bene", "sa", "Conocer una cosa es *conoscere*. *Sapere* es saber un dato o saber hacer algo."],
      ["e che sperava *di tornare* prima", "tornare", "*sperare di* + infinitivo: el castellano no pone nada en el medio."]
    ],
    "cv-40": [
      ["uno straniero si fa *registrare*", "registrato", "*farsi* + infinitivo: «se hace registrar»."],
      ["che controlla che *abiti* davvero", "abita", "*controllare che* mira algo que falta comprobar: congiuntivo."],
      ["Con la residenza puoi *farti* fare", "farsi", "El verbo es *puoi*, de *tu*: el pronombre también, *farti fare*."],
      ["La foto, invece, *te la* fai fare", "ti la", "Delante de *la*, *ti* pasa a *te*: *te la fai fare*."],
      ["volevo sbrigare tutto *da* sola", "per", "«Por mi cuenta», «sola» es *da sola*, con *da*."],
      ["l'impiegata mi ha lasciato *parlare*", "parlando", "*lasciare* + infinitivo: dejar que alguien hable. El gerundio no va ahí."],
      ["mi sono fatta aiutare *da* una vicina", "per", "Quién ayuda, detrás de *farsi* + infinitivo, va con *da*, como en la pasiva."]
    ],
    "cv-41": [
      ["Prima *c'erano* numeri diversi", "c'era", "«Había» tiene plural en italiano: *c'erano numeri*."],
      ["Cerca *di* descrivere", "a", "«Tratar de» es *cercare di*. La *a* es de *provare a*."],
      ["se vedi *uscire* del fumo", "uscendo", "*vedere* + infinitivo: donde el castellano dice «saliendo», el italiano pone *uscire*."],
      ["Non *riattaccare* finché", "riattacca", "La orden negativa a *tu* es *non* + infinitivo. *Riattacca* es la afirmativa."],
      ["ha visto il palazzo di fronte *riempirsi*", "riempire", "El edificio se llena él mismo: hace falta el *-si*. *Riempire* es llenar otra cosa."],
      ["ho sentito *arrivare* i pompieri", "arrivati", "*sentire* + infinitivo: oyó cómo llegaban."]
    ],
    "c-levi": [
      ["dove *rimase* fino alla liberazione", "rimaneva", "*fino alla liberazione* cierra el tiempo: passato remoto."],
      ["grazie *al* suo mestiere", "a", "El posesivo lleva artículo: *il suo mestiere*, y *a* + *il* = *al*."],
      ["quasi scientifica, senza *gridare*", "gridando", "Detrás de una preposición (*senza*) va infinitivo, nunca gerundio."],
      ["vuole che *capisca* come", "capisce", "*volere che* pide congiuntivo: *capisca*."],
      ["riflette *sulla* «zona grigia»", "alla", "*riflettere su*: *su* + *la* = *sulla*. La *a* es de *pensare a*."],
      ["*È* avvenuto, quindi", "Ha", "*avvenire*, «ocurrir», va con *essere*: *è avvenuto*."]
    ],
    "cv-42": [
      ["*Lo* SPID è un'identità", "Il", "Las siglas también miran el sonido: *sp-* pide *lo*."],
      ["una password permette *di accedere*", "accedere", "*permettere di* + infinitivo: el castellano no pone nada en el medio."],
      ["serve invece *a* mandare", "di", "«Servir para» hacer algo es *servire a*."],
      ["si rifiutano *di* accettare", "a", "«Negarse a» es *rifiutarsi di*, con *di*."],
      ["entro trenta giorni» e *gli* ricorda", "lo", "*ricordare qualcosa a qualcuno*: al ciudadano, indirecto, *gli*."],
      ["Molti stranieri finiscono *per* rivolgersi", "di", "«Acabar por» es *finire per*. *Finire di* es terminar lo que se está haciendo."]
    ],
    "cv-43": [
      ["*Scegliere* il medico di base", "Scegliendo", "Es el sujeto de *è*: infinitivo. El gerundio nunca es sujeto."],
      ["da fare dopo *aver preso* la residenza", "prendere", "Detrás de *dopo* va el infinitivo compuesto: *dopo aver preso*."],
      ["della zona, e farsi *visitare*", "visitato", "*farsi* + infinitivo: hacer que otro lo revise a uno."],
      ["uno specialista *bisogna* farsi", "c'è bisogno", "*bisogna* va directo con el infinitivo. *C'è bisogno* pide *di*."],
      ["non capivo perché *dovessi* passare", "debba", "*non capivo* está en pasado: congiuntivo imperfetto, *dovessi*."],
      ["sapere che qualcuno *conosce* tutta", "conosca", "*sapere che* da el hecho por seguro: indicativo."]
    ],
    "cv-44": [
      ["*Arrivati* al pronto soccorso", "Arrivato", "El participio concuerda con quien llega: *i pazienti*, plural."],
      ["Un infermiere, *parlando* con il paziente", "parlare", "Hace dos cosas a la vez, con el mismo sujeto: gerundio."],
      ["decide subito la gravità del caso e *gli* assegna", "lo", "*assegnare qualcosa a qualcuno*: el código es lo asignado, a él *gli*."],
      ["è in pericolo di vita, *mentre* chi arriva", "intanto", "Une dos oraciones que se oponen: *mentre*. *Intanto* es «mientras tanto» y no une."],
      ["conviene andare *dal* medico", "al", "Ir a lo de una persona es *andare da*: *da* + *il* = *dal*."],
      ["*Arrabbiato*, ho chiesto spiegazioni", "Arrabbiando", "Es el estado de Diego, no algo que hace: participio, «enojado»."],
      ["vedendo *arrivare* un'ambulanza", "arrivando", "*vedere* + infinitivo, no gerundio: *vedendo arrivare*."]
    ],
    "c-gramsci": [
      ["il regime fascista *lo* arrestò", "gli", "*arrestare qualcuno*: objeto directo, *lo*."],
      ["a questo cervello *di funzionare*", "funzionare", "*impedire a qualcuno di fare*: el castellano no pone el *di*."],
      ["*Eppure* in prigione", "Perciò", "Lo encierran para que no piense, y escribe miles de páginas: contraste, «y sin embargo»."],
      ["Il concetto più famoso è *quello* di egemonia", "lo", "«El de», en lugar de *concetto*: *quello di*. *Lo* no puede ir solo delante de *di*."],
      ["facendo sì che le sue idee *sembrino*", "sembrano", "*fare sì che*, «hacer que», pide congiuntivo."],
      ["pochi giorni dopo *aver riacquistato*", "riacquistare", "Detrás de *dopo* va el infinitivo compuesto: *aver riacquistato*."]
    ],
    "cv-45": [
      ["Al ristorante, in Italia, *ci vuole*", "ci mette", "Lo que hace falta: *volerci*, *ci vuole pazienza*. *Metterci* es de quien tarda."],
      ["il cameriere non porta il conto *finché*", "fino a", "Viene un verbo conjugado, *non lo chiedi*: *finché*. *Fino a* va con un nombre."],
      ["come dire «*andatevene*»", "andatevi", "*andarsene* lleva dos pronombres: *ve* + *ne*, *andatevene*."],
      ["molti stranieri *se la* prendono", "ce la", "*prendersela*, «ofenderse»: ellos *se la prendono*. *Ce la* es de *farcela*."],
      ["ma nessuno *ci* rimane male", "ne", "*rimanerci male*, «quedar dolido»: la partícula fija es *ci*."],
      ["ma di solito se *ne* frega", "la", "*fregarsene*, «no importarle»: la partícula fija es *ne*."]
    ],
    "cv-46": [
      ["in quasi ogni *paesino* italiano", "paesaggio", "*paese* + *-ino* = pueblito. *Paesaggio* no es un aumentativo: es el paisaje."],
      ["Nella piazzetta *si montano* tavoloni", "si monta", "El sujeto viene después, *tavoloni*, plural: *si montano*."],
      ["Si mangia *bene* e si spende poco", "buono", "Dice cómo se come: adverbio, *bene*. *Buono* acompaña a un nombre."],
      ["un bicchiere di *vinello* della casa", "vinaccia", "*vino* + *-ello* = vinito liviano. *Vinaccia* no es un vino feo: es el orujo de la uva."],
      ["e *qualcuno* torna a casa", "qualche", "Va solo: «alguien», *qualcuno*. *Qualche* necesita un nombre detrás."],
      ["la macchina lontanissimo e *fare* una bella", "dare", "«Dar una caminata» es *fare una camminata*, con *fare*."]
    ],
    "cv-47": [
      ["deve conoscere *qualche numero*", "qualche numeri", "*qualche* va siempre con singular, aunque hable de varios."],
      ["e si rinnova *automaticamente*", "automatico", "Dice cómo se renueva: adverbio, *-mente*."],
      ["due o tre mensilità, *che* restituisce", "di cui", "*restituire qualcosa*: objeto directo, *che*, sin preposición."],
      ["A questa somma *si aggiungono*", "si aggiunge", "El sujeto viene después y es plural: *le spese condominiali*."],
      ["circa due giovani *su* tre", "di", "«Dos de cada tres» es *due su tre*, con *su*."],
      ["vivono ancora con i *genitori*", "padri", "«Los padres», él y ella, son *i genitori*. *Padri* son solo los varones."]
    ],
    "c-ginzburg": [
      ["Con frasi come questa *comincia*", "cominciano", "El sujeto viene después: *Lessico famigliare*, un libro. *Frasi* va con *con*."],
      ["i Levi, *dagli* anni Venti", "degli", "«Desde… hasta…» es *da… a…*: *dagli anni Venti al dopoguerra*."],
      ["che bastano per *riconoscersi*", "riconoscere", "Se reconocen entre ellos: hace falta el *-si*. *Riconoscere* pediría a quién."],
      ["Sullo sfondo *c'è* la storia", "ci sono", "Lo que hay es *la storia*, singular; lo de después de los dos puntos la explica."],
      ["*Ma* il tono resta ironico", "Infatti", "Hechos terribles y tono liviano: contraste, *ma*. *Infatti* confirmaría."],
      ["Il libro *vinse* il Premio Strega", "guadagnò", "Ganar un premio es *vincere*. *Guadagnare* es ganar plata."]
    ],
    "cv-48": [
      ["Le leggi, in Italia, *le fa* il Parlamento", "fa", "El objeto va adelante y el pronombre lo retoma: *le leggi, le fa il Parlamento*."],
      ["deve essere approvata da *tutte e due*", "entrambi", "Son *le Camere*, femenino: *tutte e due* o *entrambe*. *Entrambi* es masculino."],
      ["per governare ha bisogno *della* fiducia", "la", "*avere bisogno di*: *di* + *la* = *della*. «Necesitar» no lleva nada, pero acá sí."],
      ["è stata l'instabilità, più *che* le idee", "delle", "Compara dos sujetos del mismo verbo: *più che*. *Più di* es para comparar una cualidad."],
      ["*Lo eleggono* deputati e senatori", "Lo elegge", "El sujeto viene después y es plural: *deputati e senatori*."],
      ["tutti i manuali, è *quello* di un arbitro", "quel", "Va solo, en lugar de *ruolo*: *quello*. *Quel* necesita el nombre detrás."],
      ["firma le leggi prima che *entrino*", "entrano", "*prima che* pide siempre congiuntivo."]
    ],
    "cv-49": [
      ["i bambini *frequentano* cinque anni", "assistono", "«Asistir» a la escuela es *frequentare*. *Assistere* es presenciar o cuidar a alguien."],
      ["Tale scelta, sebbene *avvenga*", "avviene", "*sebbene* pide siempre congiuntivo."],
      ["*pertanto* molte famiglie", "tuttavia", "Es la consecuencia de que condicione los estudios: *pertanto*. *Tuttavia* es «sin embargo»."],
      ["peraltro, dura *fino ai* sedici anni", "entro i", "Dice hasta cuándo dura: *fino a*. *Entro* es un plazo: «a más tardar»."],
      ["*Va* inoltre ricordato che", "Deve", "*andare* + participio = «hay que». *Deve* pediría *essere ricordato*."],
      ["meno di un alunno *su* dieci", "di", "«Uno de cada diez» es *uno su dieci*, con *su*."]
    ],
    "cv-50": [
      ["di indovinare gli autori: *uscirà* Pascoli", "salirà", "«Saldrá» es *uscirà*. *Salire* es «subir»."],
      ["*Infine* c'è il colloquio orale", "Infatti", "Cierra la lista: primero, al día siguiente y por último. *Infatti* confirmaría algo."],
      ["qualcuno arriva così imbarazzato *da* non", "che", "*così… da* + infinitivo. Con *che* haría falta un verbo conjugado: *che non riesce*."],
      ["*L'esito* si esprime in centesimi", "Il successo", "*esito* es el resultado, bueno o malo: por eso va de 60 a 100. *Successo* es el éxito."],
      ["con la lode per i *migliori*", "meglio", "Son personas: adjetivo, *i migliori*. *Meglio* es el adverbio: *scrive meglio*."],
      ["la traccia che *scelsero* quel giorno", "sceglievano", "*quel giorno*, una sola vez y ya lejos: passato remoto."]
    ],
    "cv-51": [
      ["Il nome viene *dalle* «feriae", "delle", "De dónde viene algo: *venire da*, *da* + *le* = *dalle*."],
      ["fece coincidere *la* festa", "alla", "*fare* + infinitivo con un solo objeto: directo, *fece coincidere la festa*."],
      ["chi poteva partiva *per il* mare", "al", "Hacia dónde se sale: *partire per*."],
      ["sebbene agosto *resti* il mese", "resta", "*sebbene* pide siempre congiuntivo, aunque sea un hecho."],
      ["*Resta* intatto, invece, il rito", "Restano", "El sujeto viene después y es singular: *il rito*. La lista solo lo explica."],
      ["i fuochi d'artificio *sulla* spiaggia", "nella", "«En la playa» es *sulla spiaggia*, con *su*."]
    ],
    /* «Idee»: la lectura obligatoria de su semana (idee_data.js). */
    "i-01": [
      ["Pompei *è* una città romana", "ha", "Lo que una ciudad es va con *essere*: *è*. *Ha* pediría algo que tiene."],
      ["Ma il Vesuvio *è* un vulcano", "ha", "Dice qué es el Vesuvio: *essere*, *è*."],
      ["la città non *ha* nome", "è", "El nombre se tiene: *avere*, *non ha nome*."],
      ["*Ha* diciassette anni", "È", "La edad se tiene, como en castellano: *ha diciassette anni*."],
      ["Plinio il Vecchio, *è* il capo della flotta", "ha", "El cargo es lo que uno es: *è il capo*."],
      ["Le case *hanno* ancora i colori", "ha", "*Le case* es plural: *hanno*. *Ha* es de una sola."]
    ],
    "i-02": [
      ["Nelle strade ci sono *mercanti*", "mercante", "*Ci sono* pide plural, y los nombres en *-e* lo hacen en *-i*: *mercanti*."],
      ["Hanno *banche* a Roma", "banca", "Son varias, una por ciudad: *banca* → *banche*, con *h* para no cambiar el sonido."],
      ["i Medici non sono re né *principi*", "principe", "*I Medici* son varios: *principe* → *principi*. *Re* no cambia nunca."],
      ["Cosimo de' Medici è un *uomo* prudente", "uomini", "*Un* es uno solo: *uomo*. *Uomini* es su plural, irregular."],
      ["Con i soldi arrivano gli *artisti*", "artiste", "*Gli* es masculino: *artista* hace *artisti*. *Artiste* son mujeres, y lleva *le*."],
      ["milioni di *turisti* visitano", "turista", "Millones: plural. *Il turista*, *i turisti*."]
    ],
    "i-03": [
      ["i capi *della* città di Firenze", "del", "*La città* es femenino: *di* + *la* = *della*."],
      ["*Nel* 1302 arriva la condanna", "In", "Los años llevan artículo: *in* + *il* = *nel 1302*."],
      ["È *lo* straniero", "il", "Delante de *s* + consonante (*str-*) va *lo*, no *il*."],
      ["Ma *nell'*esilio scrive", "nel", "*L'esilio*, con vocal: *in* + *l'* = *nell'*."],
      ["ci sono anche *gli* amici", "i", "Masculino plural delante de vocal: *gli amici*."],
      ["*Le* ossa del poeta", "I", "*L'osso* es masculino, pero los huesos del cuerpo son *le ossa*, femenino."]
    ],
    "i-04": [
      ["un uomo intelligente, *curioso* e ironico", "curiosa", "Habla de *un uomo*: masculino, *-o*."],
      ["Va in una *piccola* casa", "piccolo", "*Casa* es femenino: *piccola*."],
      ["Il giorno è lungo e *noioso*", "noiosa", "*Il giorno* es masculino, como «el día»: *lungo e noioso*."],
      ["in una lettera *famosa* a un amico", "famoso", "La famosa es *la lettera*, no el amigo: *-a*."],
      ["mette vestiti *belli* ed eleganti", "bei", "Detrás del nombre va la forma entera, *belli*. *Bei* va delante: *bei vestiti*."],
      ["Per Machiavelli un *buon* principe", "buono", "Delante del nombre *buono* se acorta, como *un*: *un buon principe*."]
    ],
    "i-05": [
      ["i fratelli Pietro e Alessandro Verri, *discute* di leggi", "discutono", "*Con alcuni amici* es compañía: el que discute es Beccaria, uno solo."],
      ["Un uomo forte *resiste* al dolore", "resisti", "Habla de *un uomo*: los verbos en *-ere* hacen *-e*. *Resisti* es de *tu*."],
      ["Un uomo debole *parla*, anche se", "parli", "Habla él: los verbos en *-are* hacen *-a*. *Parli* es de *tu*."],
      ["premia i forti e *punisce* i deboli", "punisci", "Castiga la tortura: *punire* hace *punisce*. *Punisci* es de *tu*."],
      ["*Conta* una pena certa", "Contano", "El sujeto va detrás: *una pena*, singular. *Conta*."],
      ["Il libro *viaggia* per l'Europa", "viaggi", "El que viaja es el libro: *-a*. *Viaggi* es de *tu*, o los viajes."],
      ["il Granducato di Toscana *abolisce* la pena", "aboliscono", "*Il Granducato* es uno: *abolisce*, con *-isc-*."]
    ],
    "i-06": [
      ["Ma la Chiesa non *vuole* questa idea", "vogliono", "*La Chiesa* es singular en italiano y en castellano: *vuole*."],
      ["quasi settant'anni e deve *andare* a Roma", "va", "Después de *dovere*, infinitivo: *deve andare*."],
      ["Galileo *sa* che non può vincere", "conosce", "Saber que algo es así es *sapere che*. *Conoscere* es para personas y lugares."],
      ["dice che Copernico *ha* torto", "è", "No tener razón es *avere torto*: *ha torto*."],
      ["e lì *rimane* fino alla morte", "rimani", "Se queda Galileo: *rimane*. *Rimani* es de *tu*."],
      ["nei documenti del processo non *c'è*", "ci sono", "Lo que falta es la frase, una sola: *c'è*. Los documentos son el lugar."]
    ],
    "i-07": [
      ["1946: gli italiani *votano*", "vota", "*Gli italiani* es plural: *votano*. *Vota* es de uno solo."],
      ["Per la *prima* volta", "primo", "*Volta* es femenino: *la prima volta*."],
      ["votano anche le *donne*", "donna", "*Le* es plural: *le donne*."],
      ["È sul trono solo *dal* 9 maggio", "del", "Desde el 9: *da* + *il* = *dal*. *Del 9 maggio* sería «del 9 de mayo»."],
      ["dieci *milioni* e settecentomila per", "milione", "*Milione* sí tiene plural: *un milione, dieci milioni*."],
      ["*Il* 13 giugno Umberto parte", "Nel", "El día va con *il*, sin preposición. *Nel* es para el año: *nel 1946*."],
      ["Ogni *anno*, il 2 giugno", "anni", "Detrás de *ogni*, siempre singular: *ogni anno*."]
    ],
    "i-08": [
      ["*Quanti* mondi ci sono", "Quante", "*Mondi* es masculino plural: *quanti*."],
      ["Per lui ogni *stella* è un sole", "stelle", "Detrás de *ogni*, siempre singular: *ogni stella*."],
      ["*Chi* è questo frate", "Che cosa", "Pregunta por una persona: *chi*. *Che cosa* es para cosas."],
      ["non è mai d'accordo con *nessuno*", "niente", "Se está de acuerdo con personas: *nessuno*. *Niente* es «nada»."],
      ["Il processo dura quasi otto *anni*", "anno", "Son ocho: *anni*. *Anno* es uno."],
      ["*Che cosa* è più forte, il fuoco", "Chi", "El fuego y una idea son cosas: *che cosa*. *Chi* es solo para personas."]
    ],
    "i-09": [
      ["Circa mille volontari partono *da* Quarto", "di", "El punto de partida es *da*: *partire da*."],
      ["un marinaio *di* Nizza", "da", "De dónde es alguien va con *di*. *Da* es de dónde viene ahora."],
      ["i Mille sbarcano *a* Marsala", "in", "Con las ciudades va *a*; *in* es para la región: *in Sicilia*."],
      ["e *da* Calatafimi a Palermo", "di", "De un lugar a otro: *da… a…*."],
      ["passa lo stretto e va *in* Calabria", "a", "Las regiones van con *in*. *A* es para ciudades."],
      ["Il 26 ottobre, vicino *a* Teano", "di", "«Cerca de» es *vicino a*."],
      ["Emanuele II, e dà il Sud *al* re", "dal", "Se le da **a** alguien: *a* + *il* = *al*. *Dal re* sería «del rey» o «a lo del rey»."]
    ],
    "i-10": [
      ["e non *lo* chiamano più", "gli", "*Chiamare* va directo: *lo*. *Gli* sería «a él», con verbos que piden *a*."],
      ["La parola viene *dal* latino", "del", "*Venire* pide *da*: *da* + *il* = *dal*. *Del* es «del» de pertenencia."],
      ["nessuno deve *avere* tutto il potere", "ha", "Después de *dovere*, infinitivo: *deve avere*."],
      ["Il popolo *li* ascolta", "gli", "*Ascoltare* va sin *a* en italiano: directo, *li*."],
      ["i tribuni *li* difendono", "gli", "*Difendere* va directo: *li*, a los pobres."]
    ],
    "i-11": [
      ["Maria Montessori *è* nata nel 1870", "ha", "*Nascere* va con *essere*: *è nata*."],
      ["Nel 1896 *ha* finito gli studi", "è", "Terminó algo, los estudios: con objeto directo, *avere*."],
      ["Allora ha *studiato* pedagogia", "studiata", "Con *avere* el participio no concuerda con lo que sigue: *ha studiato pedagogia*."],
      ["I bambini hanno *trovato* tavoli", "trovati", "Con *avere*, el participio no cambia: ni por los chicos ni por las mesas."],
      ["Il metodo *è* andato in tutto il mondo", "ha", "*Andare* va con *essere*: *è andato*."],
      ["il fascismo *ha* chiuso le scuole", "è", "Cerró algo, las escuelas: *avere*."],
      ["È *morta* in Olanda", "morto", "Con *essere* concuerda con ella: *è morta*."]
    ],
    "i-12": [
      ["Il giornale *si* rivolge agli operai", "ti", "Dirigirse a alguien es *rivolgersi a*, y el sujeto es el diario: *si*."],
      ["«Istruitevi. *Agitatevi*. Organizzatevi.»", "Vi agitate", "En la orden el pronombre va pegado. *Vi agitate* cuenta lo que ya hacen."],
      ["deve anche *studiare*, leggere, capire", "studia", "Después de *dovere*, infinitivo: *studiare*, como los dos que siguen."],
      ["il regime fascista *lo* arresta", "gli", "*Arrestare* va directo: *lo*. *Gli* sería «a él»."],
      ["ma non *si* ferma", "lo", "El que no para es él mismo: *fermarsi*. *Non lo ferma* sería «no lo para» a otro."],
      ["e molte lettere *ai* figli", "i", "Se escriben cartas **a** alguien: *a* + *i* = *ai*."],
      ["*Muore* a Roma nel 1937", "Si muore", "«Se muere» es *muore*, sin pronombre. *Si muore* es impersonal: la gente se muere."]
    ],
    "i-13": [
      ["gli italiani hanno *votato* due volte", "votati", "Con *avere*, el participio no concuerda con el sujeto: *hanno votato*."],
      ["Nell'assemblea *ci sono* 556 persone", "c'è", "Son 556: plural, *ci sono*. El castellano dice «hay» para todo."],
      ["ma hanno lavorato insieme *per* un anno", "da", "Duró un año y medio y se terminó: *per*. *Da* es para lo que sigue."],
      ["il primo gennaio 1948 *è* entrata in vigore", "ha", "*Entrare* va con *essere*: *è entrata*."],
      ["*Leggi* l'articolo 1", "Legge", "Es una orden a vos: *leggi*. *Legge* es «lee» él, o «ley»."],
      ["tutti i cittadini sono *uguali*", "uguale", "*Tutti i cittadini* es plural: *uguale* → *uguali*."],
      ["Non *ricordarle* solo il 2 giugno", "ricordale", "Prohibirle algo a un *tu* es *non* + infinitivo: *non ricordarle*."]
    ],
    "i-14": [
      ["L'Italia *la* deve abolire", "le", "*Abolire* va directo, y la pasta es femenina: *la*. *Le* sería «a ella»."],
      ["A Marinetti *piacciono* le macchine", "piace", "Lo que gusta es el sujeto, y son varias cosas: *piacciono*."],
      ["All'Italia nuova *servono* corpi leggeri", "serve", "Hacen falta *corpi*, plural: *servono*."],
      ["questa idea non *dispiace*", "dispiacciono", "El sujeto es *questa idea*, una sola: *dispiace*."],
      ["A Napoli il programma non *è* piaciuto", "ha", "*Piacere* en pasado va siempre con *essere*: *è piaciuto*."],
      ["*Gli* sembrano buoni", "Lo", "Le parecen ricos a él: *sembrare* pide indirecto, *gli*."],
      ["*gli* interessa davvero la tua cena", "lo", "*Interessare a qualcuno*: a él, *gli*."]
    ],
    "i-15": [
      ["che cosa *ho fatto* oggi", "facevo", "Es la cuenta de un día que ya se cierra: *ho fatto*. *Facevo* sería «estaba haciendo»."],
      ["E nessuno *mangiava* fave", "mangiavano", "*Nessuno* es singular: *mangiava*."],
      ["e la discussione *finiva* lì", "finivano", "Lo que se terminaba es *la discussione*: *finiva*."],
      ["Per loro il mondo *aveva* un ordine", "ha avuto", "Cómo era el mundo para ellos: descripción, imperfetto."],
      ["Un giorno un uomo ricco, Cilone, *ha chiesto*", "chiedeva", "*Un giorno* marca algo que pasó una vez: *ha chiesto*."],
      ["mentre i pitagorici *erano* riuniti", "sono stati", "*Mentre* pone el fondo de la escena: imperfetto, *erano*."]
    ],
    "i-16": [
      ["un poeta che si *è* trasferito", "ha", "Los reflexivos van con *essere*, todos: *si è trasferito*."],
      ["Il 30 gennaio si *sono* riuniti", "hanno", "Con *si*, siempre *essere*: *si sono riuniti*."],
      ["Dolci e i suoi amici si *erano* fatti", "avevano", "*Farsi una domanda* es reflexivo: *si erano fatti*, con *essere* también en el trapassato."],
      ["centinaia di persone si sono *alzate*", "alzati", "*Persone* es femenino: *si sono alzate*, aunque haya hombres."],
      ["Il Comune l'aveva *dimenticata*", "dimenticato", "*L'* es la calle, *la strada*: el participio la copia, *-a*."],
      ["Loro si sono *difesi*", "difeso", "Con *essere* concuerda: *loro* → *difesi*."],
      ["Dolci *è* rimasto in carcere", "si è", "«Se quedó» es *è rimasto*: *rimanere* no lleva pronombre."]
    ],
    "i-17": [
      ["Ha scritto un libro in *cui* ha messo", "che", "Detrás de una preposición va *cui*: *in cui*."],
      ["Allora vende un anello *che* ha un bel diamante", "cui", "Sin preposición va *che*: *un anello che ha*…"],
      ["ammirano Cartesio, per *cui* la vera scienza", "che", "*Per* + *cui*: «para quien». *Che* no va detrás de preposición."],
      ["conosciamo davvero soltanto quello *che* abbiamo fatto", "cui", "«Lo que» es *quello che*, sin preposición."],
      ["avevano una *loro* logica", "sua", "La lógica es de *i popoli*, varios: *loro*. *Sua* sería de uno solo."],
      ["Ogni *favola* nasconde", "favole", "Detrás de *ogni*, singular: *ogni favola*."],
      ["sono nostri anche i *suoi* disastri", "loro", "Los desastres son de *la storia*, una: *i suoi*. *Loro* sería de varios."]
    ],
    "i-18": [
      ["Basaglia non dice *niente*", "nessuno", "No dice nada: *niente*. *Nessuno* es «nadie»."],
      ["*Nessuno* l'aveva mai fatto prima", "Niente", "El que lo hace es alguien: *nessuno*, nadie."],
      ["Non decidevano più niente, *neanche* l'ora", "anche", "Después de un *non* se suma con *neanche*, «ni siquiera». *Anche* es «también»."],
      ["quella vita non *li* curava affatto", "gli", "*Curare* va directo: *li*, a los enfermos."],
      ["*Che* bello! Ma non passava", "Come", "Exclamar con un adjetivo solo es *che bello!* *Come* pide verbo: *com'è bello!*"],
      ["molte famiglie *sono* rimaste sole", "hanno", "*Rimanere* va con *essere*: *sono rimaste*."]
    ],
    "i-19": [
      ["Quando il nazismo *avrà* perso", "ha", "Todavía no pasó, y *vorrà* también es futuro: *avrà perso*. El castellano dice «haya perdido»."],
      ["i figli *combatteranno* la stessa guerra", "combatterà", "*I figli* es plural: *combatteranno*."],
      ["Allora, scrivono, la politica *cambierà*", "cambiava", "Hablan de lo que viene: futuro, *cambierà*."],
      ["Da una parte ci *sarà* chi vorrà", "saranno", "*Chi* es singular siempre: *ci sarà chi*…"],
      ["Chi lo *leggerà*", "leggeranno", "*Chi* pide singular aunque sean muchos: *leggerà*."],
      ["I tre dell'isola *avranno* sognato", "avrà", "*I tre* son varios: *avranno sognato*, «habrán soñado»."]
    ],
    "i-20": [
      ["Il ladro *avrebbe* le mani veloci", "avrebbero", "El sujeto es *il ladro*, no las manos: *avrebbe*."],
      ["Se la colpa *è* nell'osso", "sarebbe", "Detrás de *se* nunca va condizionale: *se la colpa è*…"],
      ["Lombroso, almeno, *è* stato coerente", "ha", "*Essere* se conjuga con *essere*: *è stato*. El castellano dice «ha sido»."],
      ["*Sarebbe* bello misurargli la mascella", "Starebbe", "«Estaría bueno» es *sarebbe bello*: con *essere*."],
      ["Alcuni *vorrebbero* usarli", "vorrebbe", "*Alcuni* es plural: *vorrebbero*."],
      ["E noi, *potremmo* fidarci", "potrebbero", "*Noi*: *potremmo*, con dos *m*. *Potrebbero* es de ellos."]
    ],
    "i-21": [
      ["*Ci* resterà quasi un anno", "Ne", "Se queda **en** Lucania: un lugar, *ci*."],
      ["ad Aliano non *ci* è mai arrivato nessuno", "ne", "*Ad Aliano*, *a* + lugar: lo retoma *ci*."],
      ["e non *ne* aspettano niente di buono", "ci", "Nada bueno **de** Roma: *di* o *da* + algo es *ne*."],
      ["La malaria, invece, *la* conoscono", "ne", "*Conoscere* va directo: *la malaria* → *la*."],
      ["ma i malati lo chiamano, e lui *ci* va", "ne", "Va **a** lo de los enfermos: *ci*."],
      ["il paese *ne* parla per giorni", "ci", "*Parlare di* qualcosa: *ne*."],
      ["*Ci* pensa, ne scrive", "Ne", "*Pensare a* qualcosa: *ci*. *Ne* iría con *di*, como en *ne scrive*."],
      ["o di chi *ci* è passato", "ne", "Pasó **por** ahí: el lugar es *ci*."]
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
