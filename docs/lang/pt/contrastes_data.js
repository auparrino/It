/*
 * Contrastes del portugués de Brasil (docs/js/contrastes.js explica el formato).
 *
 * conosin: qué pide cada verbo, contra el castellano.  Los nombres de mujer se evitan en las
 * preguntas: en «espero a Bia» esa «a» es el artículo, y confunde justo lo que se enseña.
 * modos: vem / venha / vier / viesse.  El futuro do subjuntivo es el que no existe en
 * castellano: «cuando venga» y «si viene» son *quando vier* y *se vier*.
 */
(function (root) {
  "use strict";
  var NADA = 0, A = 1, DE = 2, COM = 3, EM = 4, PARA = 5, POR = 6;
  root.CONTRASTES_DATA = [
    {
      id: "conosin", tipo: "con", week: 14, t: "espero o Pedro · gosto do Pedro", sub: "Los verbos con o sin preposición", lengua: "el portugués",
      por: "El castellano pone «a» delante de una persona; el portugués, no. Pero *gostar*, *precisar* y otros piden una que acá no va. Se aprenden **con el verbo**.",
      g: [
        { n: "nada", op: "sin nada", es: "sin nada", vin: "p-nada" },
        { n: "a", p: "a", es: "a", cast: "a", vin: "p-a" },
        { n: "de", p: "de", es: "de", cast: "de", vin: "p-de" },
        { n: "com", p: "com", es: "con", cast: "con", vin: "p-con" },
        { n: "em", p: "em", es: "en", cast: "en", vin: "p-en" },
        { n: "para", p: "para", es: "para, a", cast: "para", vin: "p-para" },
        { n: "por", p: "por", es: "por", cast: "por", vin: "p-por" }
      ],
      claves: [
        [14, "La «a» de persona no existe en portugués: *vejo o Pedro, espero o Pedro, ajudo o Pedro*. Ojo con *espero a Bia*: esa *a* es el artículo, «la Bia».", 0, 1],
        [14, "*Gostar* y *precisar* piden *de*, que el castellano no pone: *gosto **de** samba*, me gusta el samba; *preciso **de** ajuda*, necesito ayuda.", 0, 1],
        [14, "«Voy **a** salir», «vamos **a** comer»: en portugués el verbo va pegado. *Vou sair, vamos comer*.", 0, 1],
        [14, "Hambre, sueño y frío: en Brasil casi siempre se está **con** ellos. *Estou **com** fome*. *Tenho fome* se entiende y está bien, pero se oye menos."],
        [14, "Para llamar por teléfono, la llamada va hacia alguien: *ligo **para** o Pedro*."],
        [14, "*Apaixonado **por***, enamorado de; *preocupado **com***, preocupado por. Los dos cambian."]
      ],
      verbos: [
        ["esperar", "esperar **a** alguien", NADA, "sin", 14, "alguém"],
        ["ajudar", "ayudar **a** alguien", NADA, "sin", 14, "alguém"],
        ["conhecer", "conocer **a** alguien", NADA, "sin", 14, "alguém"],
        ["ver", "ver **a** alguien", NADA, "sin", 14, "alguém"],
        ["procurar", "buscar **a** alguien", NADA, "sin", 14, "alguém"],
        ["escutar", "escuchar **a** alguien", NADA, "sin", 14, "alguém"],
        ["convidar", "invitar **a** alguien", NADA, "sin", 14, "alguém"],
        ["encontrar", "encontrarse **con** alguien", NADA, "sin", 14, "alguém"],
        ["ir", "ir **a** hacer algo", NADA, "sin", 14, "fazer alguma coisa", "vou|vai|vamos|vão"],
        ["tentar", "tratar **de** hacer algo", NADA, "sin", 14, "fazer alguma coisa"],
        ["jogar", "jugar **a** algo", NADA, "sin", 14, "futebol"],
        ["gostar", "me gusta algo", DE, "con", 14, "alguma coisa"],
        ["precisar", "necesitar algo", DE, "con", 14, "alguma coisa"],
        ["estar", "tener hambre, sueño, frío", COM, "con", 14, "fome", "estou|está|estamos|estão|estava"],
        ["ligar", "llamar **a** alguien", PARA, "otra", 14, "alguém"],
        ["entrar", "entrar **a** un lugar", EM, "otra", 14, "algum lugar"],
        ["parecer", "parecerse **a** alguien", COM, "otra", 14, "alguém"],
        ["apaixonar-se", "enamorarse **de** alguien", POR, "otra", 14, "alguém", "apaixon.*"],
        ["preocupar-se", "preocuparse **por** alguien", COM, "otra", 14, "alguém", "preocup.*"],
        ["falar", "hablar **con** alguien", COM, "igual", 14, "alguém"],
        ["pensar", "pensar **en** alguien", EM, "igual", 14, "alguém"],
        ["sonhar", "soñar **con** algo", COM, "igual", 14, "alguma coisa"],
        ["casar", "casarse **con** alguien", COM, "igual", 14, "alguém"],
        ["contar", "contar **con** alguien", COM, "igual", 14, "alguém"],
        ["depender", "depender **de** alguien", DE, "igual", 14, "alguém"],
        ["acreditar", "creer **en** algo", EM, "igual", 14, "alguma coisa"],
        ["começar", "empezar **a** hacer algo", A, "igual", 15, "fazer alguma coisa"],
        ["parar", "dejar **de** hacer algo", DE, "igual", 15, "fazer alguma coisa"]
      ],
      items: [
        [14, "Espero ___ na porta do cinema.", "o Pedro", "Espero a Pedro en la puerta del cine.", "esperar", [["ao Pedro", A], ["com o Pedro", COM]], "", ["pelo Pedro"]],
        [14, "Ajudo ___ na cozinha.", "o meu pai", "Ayudo a mi papá en la cocina.", "ajudar", [["ao meu pai", A], ["com o meu pai", COM]], "", ["meu pai"]],
        [14, "Você conhece ___?", "o meu irmão", "¿Conocés a mi hermano?", "conhecer", [["ao meu irmão", A], ["com o meu irmão", COM]], "", ["meu irmão"]],
        [14, "Vejo ___ no sábado.", "os meus avós", "Veo a mis abuelos el sábado.", "ver", [["aos meus avós", A], ["com os meus avós", COM]], "", ["meus avós"]],
        [14, "Procuro ___, ele está?", "o Paulo", "Busco a Paulo, ¿está?", "procurar", [["ao Paulo", A], ["com o Paulo", COM]], "", ["pelo Paulo"]],
        [14, "Escuto ___ com atenção.", "o professor", "Escucho al profesor con atención.", "escutar", [["ao professor", A], ["do professor", DE]]],
        [14, "Convido ___ para jantar.", "o Pedro", "Invito a Pedro a cenar.", "convidar", [["ao Pedro", A], ["com o Pedro", COM]]],
        [14, "Amanhã eu vou ___ cedo.", "sair", "Mañana voy a salir temprano.", "ir", [["a sair", A], ["para sair", PARA]]],
        [14, "Eu tento ___ às onze.", "dormir", "Trato de dormir a las once.", "tentar", [["de dormir", DE], ["a dormir", A]]],
        [14, "Eu jogo ___ no sábado.", "futebol", "Juego al fútbol los sábados.", "jogar", [["ao futebol", A], ["de futebol", DE]]],
        [14, "Eu gosto ___.", "de samba", "Me gusta el samba.", "gostar", [["o samba", NADA], ["com samba", COM]], "", ["do samba"]],
        [14, "Eu preciso ___.", "de ajuda", "Necesito ayuda.", "precisar", [["ajuda", NADA], ["para ajuda", PARA]]],
        [14, "Vamos almoçar? Eu estou ___.", "com fome", "¿Vamos a almorzar? Tengo hambre.", "estar", [["fome", NADA], ["de fome", DE]]],
        [14, "Eu ligo ___ hoje à noite.", "para o Pedro", "Llamo a Pedro esta noche.", "ligar", [["o Pedro", NADA], ["com o Pedro", COM]], "", ["pro Pedro", "ao Pedro", "pra o Pedro"]],
        [14, "Eu entro ___ e acendo a luz.", "em casa", "Entro a casa y prendo la luz.", "entrar", [["a casa", A], ["para casa", PARA]]],
        [14, "O Pedro parece ___.", "com o pai", "Pedro se parece al papá.", "parecer", [["ao pai", A], ["do pai", DE]], "Sin *com* es otra cosa: *parece o pai*, «parece el papá»."],
        [14, "Ela se apaixonou ___.", "pelo Paulo", "Se enamoró de Paulo.", "apaixonar-se", [["do Paulo", DE], ["com o Paulo", COM]]],
        [14, "Eu me preocupo ___.", "com você", "Me preocupo por vos.", "preocupar-se", [["por você", POR], ["de você", DE]]],
        [14, "Eu falo ___ todo dia.", "com o Pedro", "Hablo con Pedro todos los días.", "falar", [["o Pedro", NADA], ["para o Pedro", PARA]]],
        [14, "Eu penso ___ o dia todo.", "em você", "Pienso en vos todo el día.", "pensar", [["a você", A], ["você", NADA]]],
        [14, "Eu sonho ___.", "com o mar", "Sueño con el mar.", "sonhar", [["o mar", NADA], ["no mar", EM]]],
        [14, "O Paulo casa ___ em junho.", "com a Ana", "Paulo se casa con Ana en junio.", "casar", [["a Ana", NADA], ["à Ana", A]]],
        [14, "Eu conto ___ para amanhã.", "com o Pedro", "Cuento con Pedro para mañana.", "contar", [["no Pedro", EM], ["o Pedro", NADA]]],
        [14, "Não sei, depende ___.", "de você", "No sé, depende de vos.", "depender", [["a você", A], ["em você", EM]]],
        [14, "Eu acredito ___.", "em você", "Creo en vos.", "acreditar", [["a você", A], ["você", NADA]]],
        [14, "Eu encontrei ___ no centro.", "o Paulo", "Me encontré con Paulo en el centro.", "encontrar", [["ao Paulo", A], ["do Paulo", DE]], "En el habla también *encontrei com o Paulo*.", ["com o Paulo"]],
        [15, "Eu começo ___ às oito.", "a trabalhar", "Empiezo a trabajar a las ocho.", "começar", [["trabalhar", NADA], ["de trabalhar", DE]]],
        [15, "Ele parou ___.", "de fumar", "Dejó de fumar.", "parar", [["fumar", NADA], ["a fumar", A]]]
      ]
    },
    {
      id: "modos", tipo: "modo", week: 27, t: "vem · venha · vier · viesse", sub: "Indicativo, subjuntivo y el futuro que acá no existe",
      por: "El castellano dice «cuando **venga**» y «si **viene**»; el portugués, *quando **vier*** y *se **vier***. Preguntate: **¿es así, lo quiero o lo dudo, puede pasar, o me lo imagino?**",
      pide: "¿Qué hace el que habla?",
      g: [
        { n: "indicativo", op: "Dice que es así", es: "es así, o es siempre así", corto: "es así", aca: "se dice que es así", vin: "=Ana **viene** hoy", week: 5 },
        { n: "presente do subjuntivo", op: "Lo quiere o lo duda", es: "lo quiero, lo dudo o lo niego", corto: "lo quiero o lo dudo", aca: "se quiere algo, o se duda", vin: "=quiero que **venga**", week: 23, disp: true },
        { n: "futuro do subjuntivo", op: "Todavía no pasó, y puede pasar", es: "todavía no pasó, y puede pasar", corto: "puede pasar", aca: "se habla de algo que puede pasar", vin: "=cuando **llegue**, te aviso", week: 27 },
        { n: "imperfeito do subjuntivo", op: "Se lo imagina", es: "no es así: me lo imagino", corto: "lo imagino", aca: "es algo imaginado", vin: "=si **viniera**…", week: 28 }
      ],
      // lo pide la palabra, aunque se hable de un hecho
      disp: [
        [/(?:^|\s)(embora|mesmo que|ainda que|antes que|antes de que|a menos que|a não ser que|sem que|para que|pra que|a fim de que|caso|contanto que|por mais que|nem que)(?=\s)/i, "Mirá: hay una palabra que pide el otro modo, *{p}*.", "Con *{p}* va siempre subjuntivo, aunque se hable de un hecho"]
      ],
      tabla: [
        ["ser", "é", "seja", "for", "fosse"], ["ter", "tem", "tenha", "tiver", "tivesse"], ["vir", "vem", "venha", "vier", "viesse"], ["ver", "vê", "veja", "vir", "visse"],
        ["poder", "pode", "possa", "puder", "pudesse"], ["querer", "quer", "queira", "quiser", "quisesse"], ["fazer", "faz", "faça", "fizer", "fizesse"], ["saber", "sabe", "saiba", "souber", "soubesse"],
        ["ir", "vai", "vá", "for", "fosse"], ["dizer", "diz", "diga", "disser", "dissesse"]
      ],
      mas: {
        eu: [["ser", "sou", "seja", "for", "fosse"], ["ter", "tenho", "tenha", "tiver", "tivesse"], ["vir", "venho", "venha", "vier", "viesse"], ["poder", "posso", "possa", "puder", "pudesse"], ["querer", "quero", "queira", "quiser", "quisesse"],
             ["fazer", "faço", "faça", "fizer", "fizesse"], ["saber", "sei", "saiba", "souber", "soubesse"], ["ir", "vou", "vá", "for", "fosse"]],
        eles: [], elas: [], "nós": []
      },
      nota: "Todo con *ele*, *ela* o *você*.",
      claves: [
        [27, "*Quando* y *se* hacia adelante: «cuando **venga**» y «si **viene**» son la misma forma, *quando ele **vier***, *se ele **vier***.", 0, 1],
        [27, "Si es costumbre, indicativo, como en castellano: *quando ele **vem**, a gente janta junto*, cuando viene, cenamos juntos.", 0, 1],
        [27, "Querer, dudar o negar pide *venha*, igual que «venga»: *espero que ele **venha***, *talvez **venha***."],
        [27, "Pero *achar que* afirma: *acho que ele **vem***, creo que viene."],
        [28, "Imaginado, con la misma terminación del castellano viejo, *-sse*: *se eu **tivesse** tempo*, si tuviese tiempo.", 0, 1]
      ],
      leer: [
        [27, "Quando ele vier, a gente janta.", 2, "Cuando venga, cenamos."],
        [27, "Quando ele vem, a gente janta junto.", 0, "Cuando viene, cenamos juntos."],
        [27, "Espero que ele venha.", 1, "Espero que venga."],
        [27, "Se ele puder, vem hoje.", 2, "Si puede, viene hoy."],
        [27, "Talvez ela saiba.", 1, "Quizás sepa."],
        [27, "Ela sabe a resposta.", 0, "Sabe la respuesta."],
        [27, "Quem quiser pode ir.", 2, "El que quiera, puede ir."],
        [27, "Não acho que ele tenha razão.", 1, "No creo que tenga razón."],
        [28, "Se ele pudesse, viria hoje.", 3, "Si pudiera, vendría hoy."],
        [28, "Se ele tivesse tempo!", 3, "¡Si tuviera tiempo!"],
        [28, "Eu queria que ela viesse.", 3, "Me gustaría que viniera."],
        [28, "Se ela tiver tempo, vem.", 2, "Si tiene tiempo, viene."]
      ],
      items: [
        [27, "Eu acho que ele ___ hoje. (vir)", "vem", "Creo que viene hoy.", 0, 0, "*Acho que* afirma, igual que «creo que»."],
        [27, "Espero que ele ___ hoje. (vir)", "venha", "Espero que venga hoy.", 1, 0, "Es un deseo."],
        [27, "Quando ele ___, a gente janta. (vir)", "vier", "Cuando venga, cenamos.", 2, 0, "Todavía no vino."],
        [27, "Se você ___ tempo, me liga. (ter)", "tiver", "Si tenés tiempo, llamame.", 2, 0, "Puede que tengas y puede que no."],
        [27, "Tomara que ___ sol amanhã. (fazer)", "faça", "Ojalá haga sol mañana.", 1, 0, "*Tomara que* es un deseo."],
        [27, "Todo dia ele ___ o jantar. (fazer)", "faz", "Todos los días hace la cena.", 0, 0, "*Todo dia*: es así."],
        [27, "Talvez ela ___ razão. (ter)", "tenha", "Quizás tenga razón.", 1, 0, "*Talvez* adelante: se duda."],
        [27, "Quem ___ sair pode ir. (querer)", "quiser", "El que quiera salir puede irse.", 2, 0, "Todavía no se sabe quién."],
        [27, "Não acredito que isso ___ verdade. (ser)", "seja", "No creo que eso sea verdad.", 1, 0, "Se niega."],
        [27, "Faz como você ___. (querer)", "quiser", "Hacelo como quieras.", 2, 0, "Lo vas a decidir vos, después."],
        [27, "Quando ele ___ ao Rio, sempre fica na praia. (ir)", "vai", "Cuando va a Río, siempre se queda en la playa.", 0, 0, "*Sempre*: es una costumbre."],
        [27, "Se ele ___ ao Rio em julho, eu vou também. (ir)", "for", "Si va a Río en julio, yo también voy.", 2, 0, "Julio todavía no llegó."],
        [28, "Se eu ___ tempo, viajaria mais. (ter)", "tivesse", "Si tuviera tiempo, viajaría más.", 3, [["tiver", 2], ["tenha", 1], ["tenho", 0]], "No tengo: es imaginado."],
        [28, "Se eu ___ você, não iria. (ser)", "fosse", "Yo que vos, no iría.", 3, [["for", 2], ["seja", 1], ["sou", 0]], "No soy vos."],
        [28, "Eu queria que você ___ comigo. (vir)", "viesse", "Me gustaría que vinieras conmigo.", 3, 0, "Con *queria*, un paso más lejos que *quero que você venha*."],
        [28, "Quando a gente ___ dinheiro, compra a casa. (ter)", "tiver", "Cuando tengamos plata, compramos la casa.", 2, 0, "Todavía no la tenemos."],
        [28, "É como se ele não ___ nada. (saber)", "soubesse", "Es como si no supiera nada.", 3, 0, "*Como se*: sabe, pero hace de cuenta que no."],
        [28, "Assim que você ___ a resposta, me avisa. (saber)", "souber", "Apenas sepas la respuesta, avisame.", 2, 0, "Todavía no la sabés."],
        [28, "Embora ___ frio, vamos à praia. (fazer)", "faça", "Aunque hace frío, vamos a la playa.", 1, 0, "*Embora* siempre lo pide, también cuando el castellano dice «hace»."],
        [28, "Ele ___ a verdade, tenho certeza. (dizer)", "diz", "Dice la verdad, estoy seguro.", 0, 0, "*Tenho certeza*: es así."],
        [28, "Se ela ___ daqui, tudo seria diferente. (ser)", "fosse", "Si ella fuera de acá, todo sería distinto.", 3, 0, "*Seria*, sería: es imaginado."]
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
