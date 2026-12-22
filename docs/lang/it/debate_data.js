/*
 * Los cuatro dilemas del italiano: una pregunta abierta sobre lo que se acaba
 * de leer en las historias por entregas (pu-05 y pu-10, el proceso a Bruno;
 * pu-20 y pu-30, Matteotti).  Cada postura trae el mejor argumento en contra,
 * con la gramática de la semana del episodio.  Los usa docs/js/debate.js.
 */
(function (root) {
  "use strict";

  root.DEBATE_DATA = {
    "pu-05": {
      week: 5,
      q: "Si alguien piensa una cosa con la razón y cree otra por la fe, ¿es honesto?",
      qL: "Una persona pensa una cosa e crede un'altra: è onesta?",
      sides: [
        { es: "Sí, es honesto: la razón y la fe son dos terrenos distintos.",
          l: "Sì, è onesta: la ragione e la fede sono due cose diverse.",
          against: "Ma una persona è una, non due. Se un'idea è vera, è vera sempre: in un libro, in una chiesa e davanti ai giudici. Di giorno Bruno scrive che i mondi sono infiniti, e la domenica pensa il contrario? Se una persona divide la sua testa in due, forse nasconde qualcosa agli altri, o ha paura.",
          gloss: { vera: "verdadera", chiesa: "iglesia", giudici: "jueces", divide: "divide", testa: "cabeza", forse: "quizás", nasconde: "esconde", contrario: "contrario", paura: "miedo", mondi: "mundos" } },
        { es: "No: quien tiene dos verdades está escondiendo algo.",
          l: "No: se una persona ha due verità, nasconde qualcosa.",
          against: "Ma tutti dividono la vita in parti. Un medico crede nella scienza e, quando suo figlio è malato, spera in un miracolo: non è un bugiardo. La ragione risponde a certe domande, la fede risponde ad altre. E Bruno non nasconde niente: spiega la sua idea ai giudici e ammette i suoi dubbi.",
          gloss: { dividono: "dividen", malato: "enfermo", spera: "espera, confía", miracolo: "milagro", bugiardo: "mentiroso", ragione: "razón", certe: "ciertas", domande: "preguntas", fede: "fe", nasconde: "esconde", spiega: "explica", ammette: "reconoce", dubbi: "dudas", giudici: "jueces" } }
      ],
      use: [["secondo me…", "en mi opinión…"], ["per me…", "para mí…"], ["sono d'accordo", "estoy de acuerdo"], ["non sono d'accordo", "no estoy de acuerdo"],
            ["perché…", "porque…"], ["per esempio", "por ejemplo"], ["invece", "en cambio"], ["è vero, ma…", "es verdad, pero…"]],
      model: [
        "Secondo me è onesta. La ragione cerca le prove, la fede no: sono due strade diverse. Per esempio, una persona studia le stelle e la domenica prega. Bruno parla come filosofo, e per me non è una bugia.",
        "Per me non è onesta. Una persona ha una testa sola, e anche la verità è una. Se Bruno crede nei mondi infiniti, crede nei mondi infiniti anche in chiesa. Due verità sono comode, ma nascondono una paura."
      ]
    },

    "pu-10": {
      week: 7,
      q: "¿Hizo bien Bruno en decir que no hasta el final?",
      qL: "Bruno fa bene a dire di no fino alla fine?",
      sides: [
        { es: "Sí, hizo bien: si cedía, su idea perdía su fuerza.",
          l: "Sì, fa bene: se dice di sì, la sua idea perde forza.",
          against: "Ma la Terra gira anche senza un martire. Galileo dice di sì ai giudici, torna a casa, vive ancora otto anni e finisce un libro molto importante per la scienza. Un filosofo vivo può scrivere, insegnare e aspettare un'epoca migliore. Un filosofo morto, invece, non risponde più a nessuno.",
          gloss: { gira: "gira", martire: "mártir", giudici: "jueces", vivo: "vivo", insegnare: "enseñar", aspettare: "esperar", epoca: "época", migliore: "mejor", morto: "muerto", nessuno: "nadie", finisce: "termina" } },
        { es: "No: tenía que ceder, vivir y seguir pensando.",
          l: "No: deve dire di sì, vivere e continuare a pensare.",
          against: "Ma Bruno non ha strumenti per dimostrare che i mondi sono infiniti: ha solo la sua parola. Se dice ai giudici che le sue idee sono errori, chi può credere ancora nei suoi libri? Certe verità vivono solo se una persona resta fedele. E forse, anche dopo quel sì, Bruno rimane in carcere.",
          gloss: { strumenti: "instrumentos", dimostrare: "demostrar", mondi: "mundos", parola: "palabra", giudici: "jueces", errori: "errores", certe: "ciertas", resta: "se mantiene", fedele: "fiel", carcere: "cárcel", forse: "quizás" } }
      ],
      use: [["secondo me…", "en mi opinión…"], ["sono d'accordo con…", "estoy de acuerdo con…"], ["non è giusto", "no es justo"], ["è vero, ma…", "es verdad, pero…"],
            ["da una parte… dall'altra…", "por un lado… por el otro…"], ["per esempio", "por ejemplo"], ["invece", "en cambio"], ["alla fine", "al final"]],
      model: [
        "Secondo me Bruno fa bene. Dopo otto anni di carcere, la sua parola è tutto quello che ha. Se dice di sì, i giudici vincono due volte. Invece oggi leggiamo ancora i suoi libri, e in piazza c'è la sua statua.",
        "Non sono d'accordo con Bruno. Un'idea vera non ha bisogno di un morto. Galileo, per esempio, dice di sì, ma a casa continua a lavorare. Da una parte Bruno è coraggioso, dall'altra perde il tempo per scrivere altri libri."
      ]
    },

    "pu-20": {
      week: 12,
      q: "¿Hace bien Velia en no querer un funeral en Roma?",
      qL: "Velia fa bene a non volere un funerale a Roma?",
      sides: [
        { es: "Sí, hace bien: es su duelo y decide la familia.",
          l: "Sì, fa bene: il lutto è suo, e decide la famiglia.",
          against: "Ma Giacomo non è morto per una malattia: hanno ucciso un deputato. La sua morte riguarda anche la gente che ha votato per lui. Roma ha portato fiori per settimane, e adesso non può salutarlo. Se tutto finisce di notte, in silenzio, il governo si sente più tranquillo e gli altri si sentono soli.",
          gloss: { malattia: "enfermedad", ucciso: "matado", deputato: "diputado", riguarda: "tiene que ver con", votato: "votado", settimane: "semanas", finisce: "termina", silenzio: "silencio", sente: "se siente (si sente)", soli: "solos" } },
        { es: "No: era un diputado, y todos tienen derecho a despedirlo.",
          l: "No: Giacomo è un deputato, e tutti devono poterlo salutare.",
          against: "Ma chi rischia la vita in quella piazza? Mettiti al posto di Velia: ha perso il marito, e teme altri scontri, altre vedove, altri orfani. Giacomo non è una bandiera. È un uomo, e ha tre figli piccoli. E poi non serve una capitale per salutare qualcuno: anche un paese può farlo, senza paura e senza morti.",
          gloss: { rischia: "arriesga", mettiti: "ponete", perso: "perdido", teme: "teme", scontri: "enfrentamientos", vedove: "viudas", orfani: "huérfanos", bandiera: "bandera", serve: "hace falta (serve)", paese: "pueblo", capitale: "capital", morti: "muertos" } }
      ],
      use: [["secondo me…", "en mi opinión…"], ["hai ragione, però…", "tenés razón, pero…"], ["mettiti al suo posto", "ponete en su lugar"], ["da una parte… dall'altra…", "por un lado… por el otro…"],
            ["per questo", "por eso"], ["non sono d'accordo", "no estoy de acuerdo"], ["non dimentichiamo che…", "no olvidemos que…"], ["almeno", "al menos"]],
      model: [
        "Secondo me Velia fa bene. Mettiti al suo posto: ha perso il marito e ha paura di vedere altri morti. Da una parte Roma vuole salutare Giacomo, dall'altra ci sono tre bambini. Per questo decide lei, non il partito.",
        "Non sono d'accordo con Velia. Giacomo ha parlato per tutti, e tutti vogliono salutarlo. Il governo ha fretta perché ha paura della gente. Non dimentichiamo che un funerale è anche un modo di dire: noi siamo ancora qui."
      ]
    },

    "pu-30": {
      week: 26,
      q: "Un juicio que llega veintitrés años después, ¿todavía es justicia?",
      qL: "Un processo che arriva dopo ventitré anni è ancora giustizia?",
      sides: [
        { es: "Sí: aunque llegue tarde, un tribunal dice la verdad en nombre de todos.",
          l: "Sì: anche se arriva tardi, un tribunale dice la verità a nome di tutti.",
          against: "Eppure bisogna chiedersi a chi serva. Velia è morta senza vederlo, alcuni colpevoli sono morti liberi, e Mussolini non può più rispondere. Dumini ha preso l'ergastolo, ma dopo nove anni era di nuovo fuori. Quando una condanna arriva così tardi, ho paura che diventi una cerimonia: ci fa sentire giusti, ma non ripara niente.",
          gloss: { eppure: "y sin embargo", serva: "sirva", colpevoli: "culpables", ergastolo: "cadena perpetua", condanna: "condena", diventi: "se vuelva", cerimonia: "ceremonia", ripara: "repara" } },
        { es: "No: una justicia tan lenta es solo un gesto.",
          l: "No: una giustizia così lenta è solo un gesto.",
          against: "Ma senza quel processo la parola ufficiale sarebbe ancora quella di Chieti: quasi una disgrazia. Nel 1947 un tribunale libero ha scritto che era un omicidio premeditato, e quella pagina resta, per i figli e per chi studia. È vero che la pena è stata breve. Però credo che anche i nomi contino: chi ha ucciso, e chi ha mentito.",
          gloss: { ufficiale: "oficial", disgrazia: "desgracia", omicidio: "homicidio", premeditato: "premeditado", pena: "pena, castigo", breve: "corta", contino: "cuenten, importen", ucciso: "matado", mentito: "mentido" } }
      ],
      use: [["credo che + congiuntivo", "creo que…"], ["mi sembra giusto che + congiuntivo", "me parece justo que…"], ["è vero che…, però…", "es verdad que…, pero…"], ["dal mio punto di vista", "desde mi punto de vista"],
            ["non sono convinto / convinta", "no estoy convencido / convencida"], ["non basta che + congiuntivo", "no alcanza con que…"], ["eppure", "y sin embargo"], ["meglio tardi che mai", "más vale tarde que nunca"]],
      model: [
        "Credo che sia ancora giustizia. È vero che molti colpevoli erano già morti, però un tribunale libero ha detto finalmente com'erano andate le cose. Mi sembra giusto che un paese corregga una sentenza falsa, anche dopo tanto tempo. Meglio tardi che mai.",
        "Non sono convinto. Dal mio punto di vista, la giustizia deve arrivare quando può ancora cambiare qualcosa. Velia ha chiesto giustizia nel 1924, non nel 1947. Non basta che i giudici scrivano la verità: bisogna che qualcuno ne risponda davvero."
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
