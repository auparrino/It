/*
 * «Taller» (docs/js/taller.js): del italiano, lo que el castellano no avisa:
 * dónde van lo, ne, ci (y en qué orden), la preposición delante de «cui», el
 * artículo delante de «mio», las palabras con la fuerza tres sílabas atrás, y
 * qué forma pide cada vuelta de la frase (credo che, speravo che, se avessi).
 * Control: node tools/lib/test_taller.js
 */
(function (root) {
  "use strict";
  var PART = { "del": "*Del* es «un poco de», sin decir cuánto.", "il": "*Il* es «el»: ése que los dos ya saben cuál es.", "di": "*Di* solo va cuando ya hay una cantidad delante, o detrás de *ho bisogno*.", "(nada)": "Sin nada va con *non*: cuando no hay o no querés." };
  root.TALLER_DATA = {
    lugar: [
      [3, 7, "Dov'è {il} mio libro?", "¿Dónde está mi libro?", "El italiano pone el artículo delante de *mio*: «el mi libro»."],
      [8, 4, "{} Dove abita {Marco}?", "¿Dónde vive Marco?", "En la pregunta, *Marco* va detrás del verbo, o antes de todo."],
      [10, 3, "Domani {ti} chiamo.", "Mañana te llamo.", "*Ti* va pegado delante del verbo, igual que «te»."],
      [10, 3, "Non {lo} conosco.", "No lo conozco.", "Entre *non* y el verbo, como en castellano."],
      [10, 1, "Stasera {le} scrivo un messaggio.", "Esta noche le escribo un mensaje (a ella).", "*Le* va delante del verbo."],
      [11, 6, "Ho {già} mangiato {}.", "Ya comí.", "*Già* va entre las dos piezas; al final también se oye. Adelante de todo, no."],
      [11, 6, "{} Non ho {ancora} finito {}.", "Todavía no terminé.", "*Ancora* va casi siempre entre *ho* y *finito*. También se oye adelante de todo o al final, pero nunca entre *non* y *ho*."],
      [11, 7, "Le chiavi? Non {le} ho viste.", "¿Las llaves? No las vi.", "La palabrita va delante de *ho*, no en el medio."],
      [12, 3, "Non {ti} preoccupare!", "¡No te preocupes!", "*Ti* puede ir entre *non* y el verbo (o pegado atrás: *preoccuparti*)."],
      [14, 1, "Oggi {non} mi va di uscire.", "Hoy no tengo ganas de salir.", "*Non* va antes de *mi*, como nuestro «no me»."],
      [16, 0, "Stamattina {mi} sono svegliato tardi.", "Esta mañana me desperté tarde.", "*Mi* va delante de *sono*."],
      [16, 3, "Ieri {mi} sono dovuto alzare presto.", "Ayer me tuve que levantar temprano.", "*Mi* adelante de todo, con *sono*."],
      [17, 1, "Dov'è {la} tua macchina?", "¿Dónde está tu auto?", "El artículo va delante de *tua*, no entre *tua* y *macchina*."],
      [18, 1, "Non fumo {più}.", "Ya no fumo.", "«Ya» abre la frase; *più* va detrás del verbo."],
      [18, 1, "Non vado {mai} al cinema {}.", "Nunca voy al cine.", "*Mai* va detrás del verbo, y *non* delante."],
      [18, 2, "Non è {mica} facile!", "¡No es nada fácil!", "*Mica* va detrás del verbo."],
      [21, 0, "Di fratelli {ne} ho tre.", "Hermanos tengo tres.", "*Ne* va delante del verbo; el número queda atrás."],
      [21, 1, "Domani {ne} parliamo.", "Mañana hablamos de eso.", "«De eso» va al final; *ne*, delante del verbo."],
      [21, 2, "Domani non {ci} vado.", "Mañana no voy (ahí).", "Entre *non* y el verbo."],
      [21, 3, "Non {ci} penso mai.", "Nunca pienso en eso.", "«En eso» es *ci*, delante del verbo."],
      [22, 1, "Domani {glielo} dico.", "Mañana se lo digo.", "«Se lo», en una sola palabra y en el mismo lugar."],
      [22, 2, "Dopo te {la} spiego.", "Después te la explico.", "Primero *te*, después *la*, como en castellano."],
      [22, 2, "Perché non {me} lo dai?", "¿Por qué no me lo das?", "*Me* antes de *lo*, y los dos antes del verbo."],
      [22, 5, "Domani te {ne} do un po'.", "Mañana te doy un poco (de eso).", "*Te* y después *ne*, delante del verbo."],
      [31, 1, "Avresti {dovuto} dirmelo.", "Tendrías que habérmelo dicho.", "*Dovuto* va en el medio, y *dire* no cambia."],
      [34, 1, "La città {in} cui vivo è piccola.", "La ciudad donde vivo es chica.", "La palabra corta va siempre delante de *cui*."],
      [34, 1, "La ragazza {con} cui esco è di Roma.", "La chica con la que salgo es de Roma.", "*Con* va delante de *cui*, sin artículo."],
      [34, 2, "Lo scrittore {il} cui libro ho letto è sardo.", "El escritor cuyo libro leí es de Cerdeña.", "«Cuyo» es *il cui*: el artículo de *libro* va delante."],
      [36, 3, "In vacanza {ci} si diverte.", "En las vacaciones uno se divierte.", "Dos «se» no van juntos: el primero pasa a *ci*."],
      [36, 5, "Di lui se {ne} parla molto.", "De él se habla mucho.", "*Se* y después *ne*, delante del verbo."],
      [40, 0, "Faccio {riparare} la macchina.", "Hago arreglar el auto.", "Los dos verbos van juntos, y la cosa detrás."],
      [40, 3, "Domani te {lo} faccio vedere.", "Mañana te lo muestro.", "Las dos palabritas van delante de *faccio*, no pegadas a *vedere*."],
      [41, 1, "Dalla mia stanza {la} sento cantare.", "Desde mi cuarto la oigo cantar.", "*La* va con *sento*, no con *cantare*."],
      [42, 0, "Finalmente comincio {a} capire.", "Por fin empiezo a entender.", "*Cominciare* pide *a* delante del otro verbo."],
      [43, 3, "Penso {di} partire domani.", "Pienso irme mañana.", "En castellano no va nada; en italiano, *di* delante del verbo."],
      [45, 1, "Non {me} la cavo male.", "No me las arreglo mal.", "*Me* y después *la*, delante del verbo."],
      [45, 4, "Le chiavi? Sì, {ce} le ho.", "¿Las llaves? Sí, las tengo.", "*Ce* va primero: *ce le ho*."],
      [45, 5, "Aspetta, sto {per} uscire.", "Esperá, estoy por salir.", "*Per* va delante del verbo que está por pasar."],
      [48, 0, "Il pane {lo} compro io.", "El pan lo compro yo.", "La cosa va adelante, y *lo* la repite delante del verbo."],
      [48, 1, "{} Lo compro {io}, il pane.", "Lo compro yo, el pan.", "*Io* detrás del verbo remarca: yo, y no otro. Adelante también está bien, pero no pesa igual."]
    ],
    fuerza: [
      [1, 3, "te·*le*·fo·no", "teléfono", "La fuerza va en *le*, y no se escribe ninguna tilde."],
      [1, 3, "*a*·bi·ta·no", "viven", "La fuerza va cuatro sílabas atrás: nunca *abitàno*."],
      [1, 3, "*ca*·me·ra", "habitación", "Igual que nuestra «cámara», sin tilde escrita."],
      [2, 0, "*ta*·vo·lo", "mesa", "Tres sílabas y la fuerza en la primera."],
      [5, 0, "*par*·la·no", "hablan", "Con «ellos» la fuerza queda donde estaba en *parlo*, igual que en «hablo, hablan». Nunca *parlàno*."],
      [5, 0, "*pren*·de·re", "tomar", "Muchos en *-ere* llevan la fuerza atrás: en castellano, «aprender» la lleva al final."],
      [5, 0, "*scri*·ve·re", "escribir", "*Scrivere* lleva la fuerza en *scri*, no en *-ere*."],
      [5, 0, "ve·*de*·re", "ver", "Este sí la lleva en *-de-*: los en *-ere* son de dos clases."],
      [5, 0, "*scri*·vo·no", "escriben", "La fuerza queda donde estaba en *scrivo*."],
      [6, 0, "*es*·se·re", "ser", "*Essere* lleva la fuerza al principio; *avere*, en el medio."],
      [10, 3, "te·*le*·fo·na·no", "llaman por teléfono", "La fuerza queda en *le*, aunque sigan tres sílabas."],
      [12, 7, "far·ma·*ci*·a", "farmacia", "Al revés que en castellano: la fuerza va en la *i*."],
      [15, 0, "par·*la*·va·no", "hablaban", "La fuerza va en *la*, como en «hablaban»."],
      [15, 1, "di·*ce*·va·no", "decían", "La fuerza va en *ce*, no al final."],
      [22, 4, "*por*·ta·me·lo", "traémelo", "Lo que se pega atrás no mueve la fuerza: *porta*, *portamelo*."],
      [30, 0, "par·*las*·si·mo", "habláramos", "La fuerza va en *las*, igual que «habl**á**ramos»."],
      [37, 0, "par·*la*·ro·no", "hablaron", "La fuerza va en *la*, como en «ha**bla**ron». Detrás quedan dos sílabas flojas: *-rono*."],
      [37, 1, "*dis*·se·ro", "dijeron", "*Disse*, *dissero*: la fuerza se queda en *dis*."]
    ],
    contesta: [
      [10, 2, "Conosci Marco?", "Que sí, sin repetir «Marco».", "Sì, lo conosco. ~ Lo conosco.", "Sí, lo conozco.", "*Marco* pasa a *lo*, delante del verbo."],
      [10, 1, "Telefoni ad Anna?", "Que sí, sin repetir «Anna».", "Sì, le telefono. ~ Le telefono.", "Sí, la llamo.", "*Telefonare a*: a ella es *le*, no *la*."],
      [10, 2, "Compri tu le uova?", "Que sí, vos, sin repetir «le uova».", "Sì, le compro io. ~ Le compro io. ~ Sì, le compro.", "Sí, los compro yo.", "*Le uova* es femenina en plural: *le*. Y *io* atrás remarca."],
      [11, 7, "Hai visto le ragazze?", "Que sí, sin repetir «le ragazze».", "Sì, le ho viste. ~ Le ho viste.", "Sí, las vi.", "*Le* adelante, y *viste* las copia."],
      [14, 0, "Ti piacciono i gatti?", "Que sí, en tres palabras.", "Sì, mi piacciono. ~ Mi piacciono. ~ Sì, mi piacciono molto.", "Sí, me gustan.", "Son varios: *piacciono*. *Ti* pasa a *mi*."],
      [21, 0, "Quanti fratelli hai?", "Que dos, sin repetir «fratelli».", "Ne ho due. ~ Due. ~ Ho due fratelli.", "Tengo dos.", "Decís cuántos sin nombrarlos: *ne ho due*."],
      [21, 2, "Vai al mercato?", "Que sí, sin repetir «al mercato».", "Sì, ci vado. ~ Ci vado.", "Sí, voy.", "En castellano alcanza con «voy»; en italiano, *ci vado*."],
      [21, 1, "Parlate di politica?", "Que sí, ustedes, sin repetir «di politica».", "Sì, ne parliamo. ~ Ne parliamo.", "Sí, hablamos de eso.", "*Parlare di*: «de eso» es *ne*."],
      [21, 3, "Pensi al lavoro?", "Que sí, sin repetir «al lavoro».", "Sì, ci penso. ~ Ci penso.", "Sí, pienso en eso.", "*Pensare a*: «en eso» es *ci*."],
      [22, 2, "Mi dai il libro?", "Que sí, sin repetir «il libro».", "Sì, te lo do. ~ Te lo do.", "Sí, te lo doy.", "*Mi* pasa a *te*, y *il libro*, a *lo*."],
      [22, 3, "Hai dato le chiavi a Marco?", "Que sí, sin repetir ni las llaves ni Marco.", "Sì, gliele ho date. ~ Gliele ho date.", "Sí, se las di.", "*Gli* más *le*: *gliele*, y *date* las copia."],
      [45, 4, "Hai la penna?", "Que sí, sin repetir «la penna».", "Sì, ce l'ho. ~ Ce l'ho.", "Sí, la tengo.", "*Avere* con *la* suma *ce*: *ce l'ho*."]
    ],
    pieza: [
      { id: "it-panetteria", week: 3, b: 12, t: "El pan, en la panadería", es: "del pane, il pane, un chilo di pane, o nada", ops: ["del", "il", "di", "(nada)"], dice: PART, pasos: [
        ["Compro ___ pane.", "del", "Compro un poco de pan.", "No decís cuánto: *del*. En castellano alcanza con «compro pan»."],
        ["Non compro ___ pane.", "(nada)", "No compro pan.", "Con *non* no va nada: *non compro pane*."],
        ["Dov'è ___ pane?", "il", "¿Dónde está el pan?", "Es ese pan, el que ya se sabe: *il*, como nuestro «el»."],
        ["Un chilo ___ pane, per favore.", "di", "Un kilo de pan, por favor.", "Ya dijiste cuánto: *di* solo, sin artículo."],
        ["Vorrei ___ pane.", "del", "Quisiera un poco de pan.", "Otra vez, una cantidad que no decís: *del*."],
        ["Un po' ___ pane, grazie.", "di", "Un poco de pan, gracias.", "*Un po'* ya dice cuánto: detrás va *di* solo."]] },
      { id: "it-spesa", week: 9, b: 8, t: "La lista de las compras", q: "No decís cuánto. ¿Qué forma pide cada cosa?", es: "del, dello, della, dell', dei, degli, delle", ops: ["del", "dello", "della", "dell'", "dei", "degli", "delle"], pasos: [
        ["Compro ___ acqua.", "dell'", "Compro agua.", "*L'acqua*: el artículo se acorta, y *dell'* también."],
        ["Compro ___ zucchero.", "dello", "Compro azúcar.", "*Lo zucchero*: con *z*, *lo*; entonces, *dello*."],
        ["Compro ___ uova.", "delle", "Compro huevos.", "*Le uova*: en plural es femenino; entonces, *delle*."],
        ["Compro ___ vino.", "del", "Compro vino.", "*Il vino* lleva *il*; entonces, *del*."],
        ["Compro ___ frutta.", "della", "Compro fruta.", "*La frutta*: *della*, aunque sean varias."],
        ["Compro ___ biscotti.", "dei", "Compro galletitas.", "*I biscotti*: *dei*."],
        ["Compro ___ spaghetti.", "degli", "Compro fideos.", "*Gli spaghetti*: *s* y otra consonante; entonces, *degli*."],
        ["Compro ___ olio.", "dell'", "Compro aceite.", "*L'olio*, como *l'acqua*: *dell'*."]] },
      { id: "it-frigo", week: 9, b: 8, t: "¿Qué hay en la heladera?", es: "cuando hay, cuando no hay y cuando necesitás", ops: ["del", "il", "di", "(nada)"], dice: PART, pasos: [
        ["In frigo c'è ___ latte.", "del", "En la heladera hay un poco de leche.", "Hay algo, y no decís cuánto: *del*."],
        ["In frigo non c'è ___ latte.", "(nada)", "En la heladera no hay leche.", "No hay leche: con *non* no va nada."],
        ["Ho bisogno ___ latte.", "di", "Necesito leche.", "*Ho bisogno di*: el *di* ya está, y no se pega a ningún artículo."],
        ["Oggi ___ latte è finito.", "il", "Hoy la leche se terminó.", "La leche de la heladera, esa: *il*. Y es masculina."],
        ["Un litro ___ latte, per favore.", "di", "Un litro de leche, por favor.", "*Un litro* ya dice cuánto: *di* solo."],
        ["Non bevo mai ___ latte.", "(nada)", "Nunca tomo leche.", "Con *non… mai*, tampoco va nada."]] },
      { id: "it-ne", week: 21, b: 0, t: "Hablando de manzanas", es: "ne, le, o nada", ops: ["ne", "le", "(nada)"], dice: { "ne": "*Ne* es «de eso»: una parte, o cuántos, sin nombrarlos.", "le": "*Le* es «las»: todas esas, enteras.", "(nada)": "Sin nada, falta decir de qué hablás." }, pasos: [
        ["Quante mele vuoi? — Oggi ___ prendo tre.", "ne", "¿Cuántas manzanas querés? — Hoy llevo tres.", "Decís cuántas y no las nombrás: hace falta *ne*."],
        ["Oggi ___ prendo tre mele.", "(nada)", "Hoy llevo tres manzanas.", "Las nombraste: *ne* sobra."],
        ["Queste mele sono buone: ___ prendo tutte.", "le", "Estas manzanas están ricas: las llevo todas.", "Todas, esas: *le*, «las». *Ne* es para una parte."],
        ["Hai mele? — No, non ___ ho.", "ne", "¿Tenés manzanas? — No, no tengo.", "En castellano no decimos nada; en italiano, *non ne ho*."],
        ["Le mele? Mia madre ___ compra al mercato.", "le", "¿Las manzanas? Mi mamá las compra en el mercado.", "Esas manzanas, enteras: *le*."],
        ["Ti piacciono le mele? — Sì, ___ mangio molte.", "ne", "¿Te gustan las manzanas? — Sí, como muchas.", "Muchas, sin nombrarlas: *ne*."]] },
      { id: "it-qualche", week: 47, b: 7, t: "Algunos, y cuántos son", q: "«Algunos» o «un poco»: ¿cuál va con esta palabra?", es: "qualche, alcuni, alcune, un po' di", ops: ["qualche", "alcuni", "alcune", "un po' di"], dice: { "qualche": "*Qualche* pide la palabra en singular.", "alcuni": "*Alcuni* pide una palabra masculina y en plural.", "alcune": "*Alcune* pide una palabra femenina y en plural.", "un po' di": "*Un po' di* es para lo que no se cuenta de a uno." }, pasos: [
        ["Ho invitato ___ amico.", "qualche", "Invité a algunos amigos.", "*Amico* está en singular: solo puede ser *qualche*."],
        ["Ho invitato ___ amici.", "alcuni", "Invité a algunos amigos.", "*Amici* está en plural: *alcuni*. Dice lo mismo que *qualche amico*."],
        ["Ho ancora ___ tempo.", "un po' di", "Todavía tengo un poco de tiempo.", "El tiempo no se cuenta de a uno: *un po' di*."],
        ["Ho scritto ___ lettere.", "alcune", "Escribí algunas cartas.", "*Lettere* es femenina y plural: *alcune*."],
        ["Fra ___ giorno parto.", "qualche", "En algunos días me voy.", "*Giorno* en singular, aunque sean varios: *qualche*."],
        ["C'è ancora ___ caffè?", "un po' di", "¿Queda un poco de café?", "El café no se cuenta: *un po' di*."]] },
      { id: "it-zio", week: 3, b: 3, t: "El tío, el viejo tío", q: "¿Qué «el» o «los» va acá?", es: "el artículo mira a la palabra de al lado", ops: ["il", "lo", "l'", "i", "gli"],
        dice: { "il": "*Il* va delante de una consonante común: *il libro*.", "lo": "*Lo* va delante de *z*, o de *s* y otra consonante.", "l'": "*L'* va delante de una vocal, si es uno solo.", "i": "*I* es el plural de *il*.", "gli": "*Gli* es el plural de *lo* y de *l'*." }, pasos: [
        ["Marco è ___ zio di Anna.", "lo", "Marco es el tío de Anna.", "*Zio* empieza con *z*: *lo*."],
        ["Marco è ___ vecchio zio di Anna.", "il", "Marco es el viejo tío de Anna.", "Ahora al lado está *vecchio*, no *zio*: *il*."],
        ["Luca è ___ amico di Anna.", "l'", "Luca es el amigo de Anna.", "*Amico* empieza con vocal: *l'*."],
        ["Luca è ___ nuovo amico di Anna.", "il", "Luca es el nuevo amigo de Anna.", "Al lado está *nuovo*: *il*. El que manda es el vecino, no la cosa."],
        ["Dove sono ___ studenti?", "gli", "¿Dónde están los estudiantes?", "*Studenti*: *s* y otra consonante; en plural, *gli*."],
        ["Dove sono ___ nuovi studenti?", "i", "¿Dónde están los nuevos estudiantes?", "Al lado está *nuovi*: *i*."],
        ["Dove sono ___ altri studenti?", "gli", "¿Dónde están los otros estudiantes?", "*Altri* empieza con vocal: *gli*."]] },
      { id: "it-uno", week: 3, b: 6, t: "Un amigo, una amiga", q: "¿Qué «un» o «una» va acá?", es: "un, uno, una, un'", ops: ["un", "uno", "una", "un'"],
        dice: { "un": "*Un* es para una masculina, también si empieza con vocal.", "uno": "*Uno* va delante de *z*, o de *s* y otra consonante.", "una": "*Una* es para una femenina que empieza con consonante.", "un'": "*Un'*, con apóstrofo, es solo de femeninas que empiezan con vocal." }, pasos: [
        ["Marco è ___ amico.", "un", "Marco es un amigo.", "Masculina: *un*, sin apóstrofo aunque siga una vocal."],
        ["Anna è ___ amica.", "un'", "Anna es una amiga.", "Femenina y con vocal: *una* pierde la *a*."],
        ["Anna è ___ vecchia amica.", "una", "Anna es una vieja amiga.", "Al lado está *vecchia*: *una*, entera."],
        ["Luca è ___ studente.", "uno", "Luca es un estudiante.", "*S* y otra consonante: *uno*."],
        ["Luca è ___ bravo studente.", "un", "Luca es un buen estudiante.", "Al lado está *bravo*: *un*."],
        ["È ___ idea nuova.", "un'", "Es una idea nueva.", "*Idea* es femenina y empieza con vocal."]] },
      { id: "it-ho-sono", week: 11, b: 1, t: "Ho, sono, è", q: "¿Con cuál se arma el pasado acá?", es: "el mismo pasado, con avere o con essere", ops: ["ho", "sono", "ha", "è"],
        dice: { "ho": "*Ho* es «yo», con los verbos de *avere*.", "sono": "*Sono* es «yo», con los de ir, venir y quedarse.", "ha": "*Ha* es «él» o «ella», con los verbos de *avere*.", "è": "*È* es «él» o «ella», con los de ir, venir y quedarse." }, pasos: [
        ["Ieri io ___ mangiato la pizza.", "ho", "Ayer comí pizza.", "Comer va con *avere*."],
        ["Ieri io ___ andato al mare.", "sono", "Ayer fui al mar.", "Terminaste en otro lugar: *essere*."],
        ["Anna ___ partita stamattina.", "è", "Anna se fue esta mañana.", "Se fue: *essere*. Y *partita* la copia a ella."],
        ["Anna ___ dormito bene.", "ha", "Anna durmió bien.", "Dormir va con *avere*, y *dormito* no copia a nadie."],
        ["Io ___ rimasta a casa.", "sono", "Me quedé en casa.", "Quedarse también va con *essere*."],
        ["Marco ___ nuotato un'ora.", "ha", "Marco nadó una hora.", "Se movió, pero nadie dice adónde llegó: *avere*."],
        ["Il film ___ cominciato.", "è", "La película empezó.", "Empezó sola, nadie la empezó: *essere*."]] },
      { id: "it-piace", week: 14, b: 0, t: "Me gusta el mar, me gustan los gatos", q: "¿Quién manda en el verbo?", es: "piace o piacciono, y quién le gusta a quién", ops: ["piace", "piacciono", "piaci"],
        dice: { "piace": "*Piace* es para una cosa, una persona o un verbo.", "piacciono": "*Piacciono* es para varias cosas.", "piaci": "*Piaci* es «vos gustás»." }, pasos: [
        ["Mi ___ il mare.", "piace", "Me gusta el mar.", "Una sola cosa: *piace*."],
        ["Mi ___ i gatti.", "piacciono", "Me gustan los gatos.", "Son varios, y mandan ellos: *piacciono*."],
        ["Mi ___ leggere e scrivere.", "piace", "Me gusta leer y escribir.", "Con verbos, siempre *piace*, aunque sean dos."],
        ["Tu mi ___ molto.", "piaci", "Me gustás mucho.", "Manda *tu*: *piaci*."],
        ["A Marco ___ le canzoni italiane.", "piacciono", "A Marco le gustan las canciones italianas.", "Mandan *le canzoni*, no Marco."],
        ["A noi ___ questo film.", "piace", "A nosotros nos gusta esta película.", "Manda *questo film*, uno solo, aunque seamos varios nosotros."]] },
      { id: "it-manca", week: 14, b: 3, t: "Te extraño: el que falta manda", q: "¿Quién le falta a quién?", es: "manco, manchi, manca, mancano", ops: ["manco", "manchi", "manca", "mancano"],
        dice: { "manco": "*Manco* es «yo falto»: a mí me extrañan.", "manchi": "*Manchi* es «vos faltás»: te extrañan a vos.", "manca": "*Manca* es «falta» una persona o una cosa.", "mancano": "*Mancano* es «faltan» varios." }, pasos: [
        ["Torna presto, mi ___!", "manchi", "¡Volvé pronto, te extraño!", "«Me faltás»: el que falta sos vos."],
        ["Ti ___ un po'?", "manco", "¿Me extrañás un poco?", "«¿Te falto?»: el que falta soy yo."],
        ["Mi ___ mia sorella.", "manca", "Extraño a mi hermana.", "Falta ella: *manca*."],
        ["Mi ___ i miei amici.", "mancano", "Extraño a mis amigos.", "Faltan ellos: *mancano*."],
        ["Ci ___ Buenos Aires.", "manca", "Extrañamos Buenos Aires.", "Falta una ciudad: *manca*, aunque la extrañemos varios."],
        ["Ti ___ due euro?", "mancano", "¿Te faltan dos euros?", "Son dos: *mancano*. Acá sí es «faltar»."]] }
    ],
    crece: [
      { id: "it-dipane", week: 21, b: 0, t: "El pan, un poco, nada, un kilo", de: "Compro il pane.", es: "il, del, nada, ne", pasos: [
        ["Cambiá: comprás un poco, sin decir cuánto.", "Compro del pane. ~ Compro un po' di pane.", "Compro un poco de pan.", "Una cantidad que no decís: *del pane*."],
        ["Decí que no comprás.", "Non compro pane. ~ Non compro il pane. ~ Non compro del pane.", "No compro pan.", "Con *non*, lo normal es que no vaya nada."],
        ["Contestá «Vuoi del pane?»: comprás un kilo, sin nombrarlo.", "Ne compro un chilo. ~ Sì, ne compro un chilo.", "Compro un kilo.", "Decís cuánto y no nombrás la cosa: *ne*."]] },
      { id: "it-lo", week: 10, b: 3, t: "Lo veo, no lo veo, quiero verlo", de: "Vedo Marco.", es: "la palabrita y su lugar", pasos: [
        ["Cambiá «Marco» por la palabrita.", "Lo vedo.", "Lo veo.", "*Lo*, delante del verbo."],
        ["Decí que no.", "Non lo vedo.", "No lo veo.", "*Non* va antes de *lo*."],
        ["Decí que querés verlo, sin «non».", "Voglio vederlo. ~ Lo voglio vedere.", "Quiero verlo.", "Pegado atrás, el verbo pierde la *-e*; o adelante de todo."]] },
      { id: "it-passato", week: 11, b: 7, t: "Compré las manzanas, las compré", de: "Compro le mele.", es: "ho, y el final que copia", pasos: [
        ["Contalo como algo que ya pasó.", "Ho comprato le mele.", "Compré las manzanas.", "*Ho* y *comprato*, que no cambia."],
        ["Cambiá «le mele» por la palabrita.", "Le ho comprate.", "Las compré.", "Con *le* delante, *comprate* las copia."],
        ["Decí que todavía no.", "Non le ho ancora comprate. ~ Non le ho comprate ancora. ~ Ancora non le ho comprate.", "Todavía no las compré.", "*Non* adelante, y *ancora* en el medio."]] },
      { id: "it-sfondo", week: 15, b: 2, t: "Dormía, y sonó el teléfono", de: "Dormo. Suona il telefono.", es: "el fondo y lo que pasó", pasos: [
        ["Contalo ayer, con «quando»: «Dormía cuando sonó…».", "Dormivo quando è suonato il telefono. ~ Dormivo quando il telefono è suonato. ~ Dormivo quando ha suonato il telefono. ~ Dormivo quando il telefono ha suonato.", "Dormía cuando sonó el teléfono.", "*Dormivo* es el fondo; *è suonato*, lo que pasó. También se dice *ha suonato*."],
        ["Empezá con «Mentre».", "Mentre dormivo, è suonato il telefono. ~ Mentre dormivo è suonato il telefono. ~ Mentre dormivo, il telefono è suonato. ~ Mentre dormivo, ha suonato il telefono. ~ Mentre dormivo ha suonato il telefono. ~ Mentre dormivo, il telefono ha suonato.", "Mientras dormía, sonó el teléfono.", "*Mentre* va con el fondo: *dormivo*."],
        ["Cambiá: comíamos, y llegó Anna.", "Mentre mangiavamo, è arrivata Anna. ~ Mentre mangiavamo è arrivata Anna. ~ Mentre mangiavamo, Anna è arrivata.", "Mientras comíamos, llegó Anna.", "*Arrivata* copia a Anna."]] },
      { id: "it-riflessivi", week: 16, b: 3, t: "Me tuve que levantar", de: "Mi alzo presto.", es: "essere o avere, según dónde está mi", pasos: [
        ["Contalo ayer. (habla un varón; sin «ieri»)", "Mi sono alzato presto.", "Me levanté temprano.", "Con *mi*, siempre *essere*."],
        ["Agregá «tuve que», con «mi» adelante.", "Mi sono dovuto alzare presto.", "Me tuve que levantar temprano.", "*Mi* adelante: *sono dovuto*."],
        ["Ahora con «mi» pegado atrás.", "Ho dovuto alzarmi presto.", "Tuve que levantarme temprano.", "*Mi* atrás: *ho dovuto*."]] },
      { id: "it-glielo", week: 22, b: 1, t: "Le doy el libro, se lo doy", de: "Do il libro a Marco.", es: "gli, glielo, gliel'ho", pasos: [
        ["Cambiá «a Marco» por la palabrita.", "Gli do il libro.", "Le doy el libro.", "A él: *gli*, delante del verbo."],
        ["Cambiá también «il libro».", "Glielo do.", "Se lo doy.", "*Gli* más *lo*, en una sola palabra."],
        ["Contalo ayer. (sin «ieri»)", "Gliel'ho dato. ~ Glielo ho dato.", "Se lo di.", "*Glielo* se acorta delante de *ho*."],
        ["Decí que querés dárselo.", "Voglio darglielo. ~ Glielo voglio dare.", "Quiero dárselo.", "Pegado atrás: *dare* pierde la *-e*."]] },
      { id: "it-credo", week: 25, b: 1, t: "Creo que, sé que", de: "Marco ha ragione.", es: "abbia o ha", pasos: [
        ["Empezá con «Credo che».", "Credo che Marco abbia ragione.", "Creo que Marco tiene razón.", "Detrás de *credo che*, *abbia*. En castellano no cambia."],
        ["Cambiá «Credo» por «So».", "So che Marco ha ragione.", "Sé que Marco tiene razón.", "*So che* es seguro: *ha*."],
        ["Ahora, que creés tener razón vos. (Credo di…)", "Credo di avere ragione. ~ Credo di aver ragione.", "Creo que tengo razón.", "La misma persona: *di* y el verbo sin cambiar."]] },
      { id: "it-concorda", week: 32, b: 0, t: "Espero, esperaba", de: "Anna viene.", es: "las dos preguntas, vuelta por vuelta", pasos: [
        ["Empezá con «Spero che».", "Spero che Anna venga. ~ Spero che venga Anna.", "Espero que Anna venga.", "*Spero* es ahora, y ella viene después: *venga*."],
        ["Lo mismo, pero ya pasó: que haya venido.", "Spero che Anna sia venuta. ~ Spero che sia venuta Anna.", "Espero que Anna haya venido.", "Hoy, sobre algo de antes: *sia venuta*."],
        ["Pasá «Spero» a «Speravo»: que viniera.", "Speravo che Anna venisse. ~ Speravo che venisse Anna.", "Esperaba que Anna viniera.", "*Speravo* manda todo al pasado: *venisse*."],
        ["Con «Speravo»: que ya hubiera venido. (già)", "Speravo che Anna fosse già venuta.", "Esperaba que Anna ya hubiera venido.", "Antes de *speravo*: *fosse venuta*."]] },
      { id: "it-se", week: 33, b: 0, t: "Si tengo, si tuviera, si hubiera tenido", de: "Ho tempo. Vengo.", es: "los tres si", pasos: [
        ["Unilas con «Se»: puede pasar.", "Se ho tempo, vengo. ~ Se ho tempo vengo.", "Si tengo tiempo, voy.", "Puede pasar: el verbo de siempre en las dos."],
        ["Imaginalo: «Si tuviera tiempo, iría».", "Se avessi tempo, verrei. ~ Se avessi tempo verrei.", "Si tuviera tiempo, iría.", "*Avessi* con *se*, y *verrei* en la otra. Nunca *se avrei*."],
        ["Ya no fue: «Si hubiera tenido tiempo, habría ido». (un varón)", "Se avessi avuto tempo, sarei venuto. ~ Se avessi avuto tempo sarei venuto.", "Si hubiera tenido tiempo, habría ido.", "*Avessi avuto*, y *venire* va con *sarei*."]] },
      { id: "it-cui", week: 34, b: 1, t: "La ciudad en la que vivo", de: "Vivo in questa città.", es: "in cui, con cui, di cui", pasos: [
        ["Empezá con «Questa è la città…».", "Questa è la città in cui vivo. ~ Questa è la città dove vivo. ~ Questa è la città nella quale vivo.", "Esta es la ciudad donde vivo.", "*In* se adelanta con *cui*."],
        ["Ahora, la chica con la que salís. (la ragazza; uscire)", "Questa è la ragazza con cui esco. ~ Questa è la ragazza con la quale esco.", "Esta es la chica con la que salgo.", "*Uscire con*: el *con* va delante de *cui*."],
        ["Y el libro del que te hablé. (il libro; parlare)", "Questo è il libro di cui ti ho parlato. ~ Questo è il libro del quale ti ho parlato.", "Este es el libro del que te hablé.", "*Parlare di*: *di cui*."]] },
      { id: "it-passiva", week: 35, b: 0, t: "El libro fue escrito, hay que escribirlo", de: "Calvino ha scritto il libro.", es: "è stato, viene, va", pasos: [
        ["Empezá por «Il libro».", "Il libro è stato scritto da Calvino. ~ Il libro fu scritto da Calvino.", "El libro fue escrito por Calvino.", "*È stato scritto*, y *da* para quien lo hizo."],
        ["Cambiá «Il libro» por «Le lettere».", "Le lettere sono state scritte da Calvino. ~ Le lettere furono scritte da Calvino.", "Las cartas fueron escritas por Calvino.", "Las tres piezas copian a *le lettere*."],
        ["Ahora: hay que escribirlas a mano. (con «andare»; a mano)", "Le lettere vanno scritte a mano. ~ Vanno scritte a mano.", "Las cartas hay que escribirlas a mano.", "*Vanno* más *scritte*: hay que hacerlo."]] },
      { id: "it-disse", week: 38, b: 0, t: "Dice que, dijo que", de: "«Sono stanco.»", es: "el paso atrás", pasos: [
        ["Contalo hoy: «Dice che…».", "Dice che è stanco.", "Dice que está cansado.", "Con *dice*, el tiempo no se mueve; la persona, sí."],
        ["Pasá «Dice» a «Disse».", "Disse che era stanco.", "Dijo que estaba cansado.", "*Disse* da un paso atrás: *era*."],
        ["Contá esto: «Verrò domani». (Disse che…)", "Disse che sarebbe venuto il giorno dopo. ~ Disse che sarebbe venuta il giorno dopo. ~ Disse che sarebbe venuto l'indomani. ~ Disse che sarebbe venuta l'indomani. ~ Disse che sarebbe venuto il giorno seguente. ~ Disse che sarebbe venuta il giorno seguente. ~ Disse che sarebbe venuto il giorno successivo. ~ Disse che sarebbe venuta il giorno successivo.", "Dijo que vendría al día siguiente.", "«Vendría» es *sarebbe venuto*, y *domani*, *il giorno dopo*."]] },
      { id: "it-fare", week: 40, b: 0, t: "Hago arreglar el auto", de: "Riparo la macchina.", es: "fare más otro verbo", pasos: [
        ["Decí que lo hace otro, con «faccio».", "Faccio riparare la macchina.", "Hago arreglar el auto.", "Los dos verbos juntos."],
        ["Cambiá «la macchina» por la palabrita.", "La faccio riparare.", "Lo hago arreglar.", "*La* va delante de *faccio*."],
        ["Contalo ayer. (sin «ieri»)", "L'ho fatta riparare. ~ La ho fatta riparare.", "Lo hice arreglar.", "*Fatta* copia a *la*, y *riparare* no cambia."]] },
      { id: "it-dopo", week: 43, b: 1, t: "Antes de salir, después de comer", de: "Mangio e poi esco.", es: "el verbo sin cambiar, solo o con aver", pasos: [
        ["Empezá con «Prima di».", "Prima di uscire, mangio. ~ Prima di uscire mangio.", "Antes de salir, como.", "*Prima di* más el verbo sin cambiar."],
        ["Dala vuelta: empezá con «Dopo».", "Dopo aver mangiato, esco. ~ Dopo aver mangiato esco. ~ Dopo avere mangiato, esco.", "Después de comer, salgo.", "*Dopo* pide lo ya hecho: *aver mangiato*."],
        ["Cambiá: después de haber llegado, comí. (arrivare; un varón)", "Dopo essere arrivato, ho mangiato. ~ Dopo essere arrivato ho mangiato. ~ Dopo esser arrivato, ho mangiato.", "Después de llegar, comí.", "*Arrivare* va con *essere*."]] },
      { id: "it-pane", week: 48, b: 0, t: "El pan lo compro yo", de: "Compro il pane.", es: "adelantar, y repetir", pasos: [
        ["Poné «il pane» adelante, y remarcá que sos vos.", "Il pane lo compro io.", "El pan lo compro yo.", "*Lo* repite la cosa, e *io* cierra."],
        ["Contalo ayer. (sin «ieri»)", "Il pane l'ho comprato io.", "El pan lo compré yo.", "*Lo* se acorta: *l'ho*."],
        ["Cambiá «Il pane» por «Le mele».", "Le mele le ho comprate io.", "Las manzanas las compré yo.", "*Le ho comprate*: el final copia."]] }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
