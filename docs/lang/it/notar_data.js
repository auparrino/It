/*
 * «¿Qué notás?» de La Via C1: antes de «La regla», unos ejemplos con la
 * forma marcada y una pregunta sobre la regla misma.  Solo los datos: la
 * lógica está en docs/js/lezione.js (Lezione.notice) y la pantalla en
 * app.js.
 *
 * Armar la regla antes de leerla (Grammatik entdecken de Netzwerk y
 * Schritte, los recuadros de Nuovo Espresso y Domani): el alumno formula
 * una hipótesis y la regla la confirma («¡Eso!») o le marca la diferencia.
 *
 * NOTAR_DATA[semana][título del bloque] = {
 *   ex: [[forma marcada con *…*, castellano], …]   (4 o 5; si falta, los del bloque)
 *   q: la pregunta, answer: la respuesta (una de options),
 *   options: 3 opciones, no: la diferencia, si elegiste otra (con *…*),
 *   pq: por qué no es cada una de las otras, en el orden de options: qué
 *       tiene de cierto y qué ejemplo de la pantalla la desmiente.
 * }
 * El título tiene que ser el «h» exacto del bloque en
 * docs/lang/it/data/course.json (lo verifica tools/lib/test_notar.js).
 */
(function (root) {
  "use strict";

  root.NOTAR_DATA = {
    2: {
      "El plural: cambia la última vocal": {
        ex: [["il libr*o* → i libr*i*", "el libro → los libros"],
             ["la cas*a* → le cas*e*", "la casa → las casas"],
             ["il fior*e* → i fior*i*", "la flor → las flores"],
             ["la chiav*e* → le chiav*i*", "la llave → las llaves"]],
        q: "Mirá las que terminan en -e (fiore es masculino; chiave, femenino): ¿cómo hacen el plural?",
        answer: "En -i, sean masculinas o femeninas",
        options: ["En -i, sean masculinas o femeninas", "En -es, como en castellano", "En -i las masculinas y en -e las femeninas"],
        pq: ["La *-s* del plural es del castellano. Mirá *fiori* y *chiavi*: el italiano no suma nada, cambia la última vocal.", "Si fuera así, *chiave* haría *chiave*, igual que el singular. Mirá *le chiavi*: es femenina y hace *-i*."],
        no: "El género no cambia nada: *fiore* y *chiave* hacen *-i* las dos. Y el plural nunca lleva *-s*."
      }
    },
    3: {
      "Lo studente: cuando il no alcanza": {
        ex: [["*lo* studente", "el estudiante"],
             ["*lo* zaino", "la mochila"],
             ["*lo* psicologo", "el psicólogo"],
             ["*il* sole, *il* sale", "el sol, la sal"]],
        q: "¿Cuándo va lo en vez de il?",
        answer: "Si la palabra empieza con s + consonante, z, ps o gn",
        options: ["Si la palabra empieza con s + consonante, z, ps o gn", "Si la palabra empieza con s, sea cual sea la letra que sigue", "Si la palabra es extranjera o viene del griego, como psicologo"],
        pq: ["*Sole* y *sale* empiezan con *s* y llevan *il*. La diferencia es lo que sigue: *so-* se dice sin esfuerzo, *st-* no.", "*Studente* y *zaino* no son extranjeras y llevan *lo*. *Psicologo* lo lleva por el sonido *ps-*, no por venir del griego."],
        no: "No alcanza con la *s*: *il sole* lleva *il*, porque después de la *s* viene vocal. Cuenta el comienzo difícil de pronunciar: *st-*, *z-*, *ps-*."
      }
    },
    9: {
      "Studio da due anni: desde hace": {
        ex: [["*Abito* a Bologna *da* tre anni.", "Vivo en Bolonia hace tres años."],
             ["*Studio* italiano *da* due mesi.", "Estudio italiano hace dos meses."],
             ["Ti *aspetto da* un'ora!", "¡Te espero hace una hora!"],
             ["*Lavoro* qui *da* gennaio.", "Trabajo acá desde enero."]],
        q: "Todavía vive allá, todavía estudia: ¿qué usa el italiano para «hace tres años»?",
        answer: "Presente + da",
        options: ["Presente + da", "Presente + fa, como «hace»", "Pasado + da"],
        pq: ["*Fa* mira lo que ya terminó: *tre anni fa abitavo lì*. Acá todavía vive en Bolonia, y ningún ejemplo trae *fa*.", "*Da* está bien, pero el verbo no está en pasado: *abito*, *studio*, *aspetto*. Si sigue pasando hoy, va en presente."],
        no: "*fa* es para algo terminado (*tre anni fa*: ya pasó). Si sigue pasando: presente + *da*."
      }
    },
    10: {
      "Ti chiamo, chiamarti: dónde va": {
        ex: [["*Ti* chiamo domani.", "Te llamo mañana."],
             ["Voglio chiamar*ti*.", "Quiero llamarte."],
             ["Non *lo* conosco.", "No lo conozco."],
             ["È bello veder*ti*!", "¡Qué lindo verte!"]],
        q: "¿Dónde va el pronombre (ti, lo)?",
        answer: "Delante del verbo conjugado; pegado al infinitivo",
        options: ["Delante del verbo conjugado; pegado al infinitivo", "Siempre delante del verbo, también con el infinitivo", "Siempre pegado al final del verbo, como en «llamalo»"],
        pq: ["Con el verbo conjugado, sí: *ti chiamo*. Pero mirá *chiamarti* y *vederti*: con el infinitivo va detrás, pegado.", "Con el infinitivo, sí: por eso *chiamarti* va pegado. Pero *siempre* no: en *ti chiamo* y en *non lo conosco* el verbo está conjugado, y el pronombre va suelto y delante. En castellano pasa igual: «te llamo», pero «llamarte»."],
        no: "Como en castellano: *ti chiamo* (te llamo), *chiamarti* (llamarte). El infinitivo pierde la *-e*: *chiamar-ti*."
      }
    },
    11: {
      "Ho o sono: cuál va": {
        ex: [["*Sono andata* al mare.", "Fui al mar."],
             ["*Ho mangiato* una pizza.", "Comí una pizza."],
             ["*Sono uscito* alle otto.", "Salí a las ocho."],
             ["*Ho comprato* il pane.", "Compré el pan."],
             ["*Sono arrivati* tardi.", "Llegaron tarde."]],
        q: "¿Cuándo va essere (sono) y cuándo avere (ho)?",
        answer: "essere para ir, salir, llegar; avere para hacerle algo a algo",
        options: ["essere para ir, salir, llegar; avere para hacerle algo a algo",
                  "essere para los verbos en -are; avere para los en -ere e -ire", "essere cuando hay objeto directo; avere cuando no hay"],
        pq: ["*Andare* y *mangiare* terminan los dos en *-are*, y uno dice *sono andata* y el otro *ho mangiato*. La terminación no decide.", "Es al revés. *Una pizza* y *il pane* son objetos directos, y van con *ho*. *Sono andata* no tiene ninguno."],
        no: "*andare* y *mangiare* son los dos en *-are* y llevan auxiliares distintos. Decide el sentido: moverse o cambiar de estado, *essere*; hacerle algo a algo (*il pane*, *una pizza*), *avere*."
      },
      "Marco è andato, Anna è andata": {
        ex: [["Marco è partit*o*.", "Marco se fue."],
             ["Anna è partit*a*.", "Anna se fue."],
             ["Siamo arrivat*i* tardi.", "Llegamos tarde."],
             ["Le ragazze sono uscit*e*.", "Las chicas salieron."]],
        q: "¿Qué cambia en el participio (partito, partita…)?",
        answer: "Concuerda con el sujeto: -o, -a, -i, -e",
        options: ["Concuerda con el sujeto: -o, -a, -i, -e", "Nada: siempre termina en -o, como en castellano", "Depende del verbo: -ato, -uto, -ito"],
        pq: ["En castellano sí («Ana ha partido»). Pero acá dice *Anna è partita*: con *essere*, el participio cambia.", "Eso también existe, pero es otra cosa: *partito* y *partita* son del mismo verbo. Lo que cambia es la última vocal, según quién partió."],
        no: "Con *essere*, el participio se porta como un adjetivo: *Anna è partita* como *Anna è alta*."
      }
    },
    14: {
      "Mi piace, mi piacciono": {
        ex: [["Mi *piace* il caffè.", "Me gusta el café."],
             ["Mi *piacciono* i film italiani.", "Me gustan las películas italianas."],
             ["Ti *piace* leggere?", "¿Te gusta leer?"],
             ["Ci *piacciono* gli spaghetti.", "Nos gustan los espaguetis."]],
        q: "¿De qué depende piace o piacciono?",
        answer: "De lo que gusta: singular o plural",
        options: ["De lo que gusta: singular o plural", "De la persona a la que le gusta: mi, ti, ci", "De si es una pregunta o una respuesta"],
        pq: ["*Mi piace il caffè* y *mi piacciono i film*: la persona es la misma, *mi*, y el verbo cambió. Cambió lo que gusta.", "*Ti piace leggere?* pregunta y *mi piace il caffè* afirma, y las dos llevan *piace*."],
        no: "Igual que «gusta / gustan»: *mi piace il caffè*, *ci piacciono gli spaghetti*. La persona (*mi*, *ci*) no cambia el verbo."
      }
    },
    15: {
      "Ho mangiato o mangiavo: qué pasó o cómo era": {
        ex: [["Da bambino *andavo* al mare ogni estate.", "De chico iba al mar todos los veranos."],
             ["Ieri *sono andato* al mare.", "Ayer fui al mar."],
             ["*Faceva* freddo e non *c'era* nessuno.", "Hacía frío y no había nadie."],
             ["Alle otto *è arrivato* Marco.", "A las ocho llegó Marco."]],
        q: "¿Cuándo va el imperfetto (andavo, faceva)?",
        answer: "Para costumbres y para describir cómo estaban las cosas",
        options: ["Para costumbres y para describir cómo estaban las cosas", "Para lo que duró mucho tiempo, aunque ya terminó", "Para lo que pasó hace mucho, no ayer ni hoy"],
        pq: ["Cuánto duró no importa: *ho abitato a Roma per dieci anni* son diez años y va en passato prossimo. *Faceva freddo* puede ser un rato y va en imperfetto.", "*Ieri sono andato* es de ayer y *andavo* es de la infancia, pero lo que decide no es la distancia: *ieri faceva freddo* también va en imperfetto."],
        no: "La duración no decide: *ho abitato a Roma per dieci anni* va en passato prossimo. Decide si contás un hecho o pintás el fondo, una costumbre."
      }
    },
    19: {
      "Quando arriverai: cuando llegues": {
        ex: [["Quando *arriverai*, ti darò le chiavi.", "Cuando llegues, te voy a dar las llaves."],
             ["Appena *potrò*, ti chiamerò.", "Apenas pueda, te llamo."],
             ["Ti scriverò quando *sarò* a Roma.", "Te voy a escribir cuando esté en Roma."],
             ["Quando *finirò* l'università, andrò in Italia.", "Cuando termine la facultad, me voy a Italia."]],
        q: "Después de quando o appena, hablando del futuro, ¿qué tiempo va?",
        answer: "Futuro: quando arriverai",
        options: ["Futuro: quando arriverai", "Subjuntivo, como «cuando llegues»", "Infinitivo: quando arrivare"],
        pq: ["Eso hace el castellano: «cuando llegues». Mirá *quando arriverai*: el italiano dice, literalmente, «cuando llegarás».", "*Arriverai*, *potrò*, *sarò* están conjugados: dicen quién. Un infinitivo no lo diría."],
        no: "El castellano pone subjuntivo («cuando llegues»); el italiano, futuro: *quando arriverai*, *appena potrò*."
      }
    },
    21: {
      "Ne ho tre: tengo tres": {
        ex: [["Quanti libri hai? — *Ne* ho tre.", "¿Cuántos libros tenés? — Tengo tres."],
             ["Vuoi del pane? — Sì, *ne* prendo un po'.", "¿Querés pan? — Sí, agarro un poco."],
             ["Hai fratelli? — Sì, *ne* ho due.", "¿Tenés hermanos? — Sí, tengo dos."],
             ["Quanti caffè bevi? — *Ne* bevo quattro.", "¿Cuántos cafés tomás? — Tomo cuatro."]],
        q: "¿Qué hace ne, que en castellano no se dice?",
        answer: "Reemplaza la cosa contada cuando decís solo la cantidad",
        options: ["Reemplaza la cosa contada cuando decís solo la cantidad", "Reemplaza un lugar ya nombrado: «allá», «ahí»", "Es una negación, como non, para decir «ninguno»"],
        pq: ["De los lugares se ocupa *ci* (*ci vado*). En *ne ho tre* no hay ningún lugar: *ne* son los libros.", "Se parece a «ni», pero nada está negado: *ne ho tre* es «tengo tres»."],
        no: "*Ne ho tre* = «tengo tres (de eso)». El castellano lo calla; el italiano, si no nombrás la cosa, lo pide."
      }
    },
    24: {
      "Vengo, venga: cómo se arma": {
        ex: [["vengo → che io *venga*", "vengo → que yo venga"],
             ["faccio → che tu *faccia*", "hago → que vos hagas"],
             ["finisco → che lui *finisca*", "termino → que él termine"],
             ["parlo → che io *parli*", "hablo → que yo hable"]],
        q: "¿De dónde sale el congiuntivo presente?",
        answer: "Del io del presente, cambiando la -o final",
        options: ["Del io del presente, cambiando la -o final", "Del infinitivo, cambiando la terminación: venire → venga", "Del futuro, cambiando la terminación: verrò → venga"],
        pq: ["*Venire* no tiene *g*. La *g* de *venga* solo puede salir de *vengo*.", "*Verrò* tiene dos *r* y ninguna *g*. *Venga* se parece a *vengo*, no a *verrò*."],
        no: "*venire* no tiene la *g*; *vengo* sí. Por eso se parte del *io*: *vengo → venga*, *faccio → faccia*."
      }
    },
    25: {
      "Credo che sia: creo que es": {
        ex: [["Credo che *abbia* ragione.", "Creo que tiene razón."],
             ["Penso che *sia* una buona idea.", "Pienso que es una buena idea."],
             ["Mi sembra che *sia* in ritardo.", "Me parece que está atrasado."],
             ["Credo che *parta* domani.", "Creo que se va mañana."]],
        q: "Después de credo che, penso che, mi sembra che, ¿qué modo va?",
        answer: "Congiuntivo, aunque en castellano vaya indicativo",
        options: ["Congiuntivo, aunque en castellano vaya indicativo", "Indicativo, como en castellano: credo che ha ragione", "Depende: congiuntivo solo si dudás mucho"],
        pq: ["Es el instinto del castellano, «creo que tiene». Pero ninguno de los ejemplos dice *ha*: dicen *abbia*, *sia*, *parta*.", "*Penso che sia una buona idea* no duda nada, y va en congiuntivo igual. Alcanza con que sea una opinión."],
        no: "«Creo que es» → *credo che sia*. En italiano, opinar no es afirmar: pide congiuntivo."
      },
      "Credo di avere ragione: el mismo que piensa": {
        ex: [["Credo *di avere* ragione.", "Creo que tengo razón."],
             ["Spero *di arrivare* in tempo.", "Espero llegar a tiempo."],
             ["Spero che tu *arrivi* in tempo.", "Espero que llegues a tiempo."],
             ["Penso *di partire* domani.", "Pienso irme mañana."]],
        q: "¿Cuándo va di + infinitivo y no che + congiuntivo?",
        answer: "Cuando el que cree o espera es el mismo que hace la acción",
        options: ["Cuando el que cree o espera es el mismo que hace la acción", "Cuando la acción es en el futuro: spero di arrivare", "Con sperare y credere siempre, sea quien sea el sujeto"],
        pq: ["*Spero che tu arrivi in tempo* también habla del futuro, y no lleva infinitivo: ahí el que llega es otro.", "*Spero che tu arrivi* está en los ejemplos: *sperare* acepta las dos. Cambia según quién hace la segunda acción."],
        no: "*Spero di arrivare* (yo espero, yo llego) y *spero che tu arrivi* (yo espero, vos llegás): mismo verbo, otro sujeto."
      }
    },
    36: {
      "Si vendono libri: se venden": {
        ex: [["Qui *si parla* italiano.", "Acá se habla italiano."],
             ["*Si vendono* libri usati.", "Se venden libros usados."],
             ["*Si affitta* una camera.", "Se alquila una habitación."],
             ["*Si affittano* camere.", "Se alquilan habitaciones."]],
        q: "¿De qué depende si affitta o si affittano?",
        answer: "De lo que se alquila: singular o plural",
        options: ["De lo que se alquila: singular o plural", "De quién alquila: una persona o varias", "De nada: siempre si affitta, en singular"],
        pq: ["En *si affitta una camera* y *si affittano camere* no se dice quién alquila. Lo único que cambió es *una camera* / *camere*.", "*Si affittano camere* está en los ejemplos: con varias cosas, el verbo va en plural."],
        no: "Como «se alquila una habitación / se alquilan habitaciones»: el verbo concuerda con la cosa."
      }
    }
  };
})(this);
