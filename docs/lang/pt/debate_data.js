/*
 * «Para discutir» del portugués (docs/js/debate.js): cuatro dilemas que dejan
 * las historias por entregas, dos de «O sino de Canudos» (pu-05, pu-10) y dos
 * de «Um bonde chamado Alegria» (pu-20, pu-30).  Preguntas abiertas de verdad:
 * cada postura trae el mejor argumento en contra, y los dos pesan parecido.
 * Todo respeta la gramática de la semana del episodio (tools/pt/sillabo.py).
 */
(function (root) {
  "use strict";

  root.DEBATE_DATA = {
    "pu-05": {
      week: 5,
      q: "¿Una comunidad tiene derecho a vivir con sus propias reglas dentro de un país?",
      qL: "Uma comunidade tem direito a regras próprias dentro de um país?",
      sides: [
        { es: "Sí, si no le hace mal a nadie.", l: "Sim, se não ataca nem prejudica ninguém.",
          against: "Num país, a lei protege todos. Sem uma lei comum, quem protege as pessoas fracas dentro da comunidade? O líder decide tudo, e ninguém controla o líder. E há outro problema: escolas e estradas custam dinheiro. Se cada um decide os próprios impostos, o país não funciona.",
          gloss: { lei: "ley", comum: "común", fracas: "débiles", líder: "líder", decide: "decide", controla: "controla", estradas: "caminos, rutas", custam: "cuestan", dinheiro: "plata", impostos: "impuestos", protege: "protege" } },
        { es: "No, la ley tiene que ser la misma para todos.", l: "Não: num país, a lei é igual para todos.",
          against: "No sertão, o governo aparece só com impostos e soldados. Não há escola nem médico da República. Em Canudos, as pessoas trabalham, dividem a terra e não atacam ninguém. Por que elas devem respeitar uma lei que não ajuda em nada? Um país forte aceita vidas diferentes.",
          gloss: { sertão: "sertón (interior seco del nordeste)", impostos: "impuestos", soldados: "soldados", dividem: "reparten", terra: "tierra", atacam: "atacan", devem: "deben", respeitar: "respetar", lei: "ley", aceita: "acepta" } }
      ],
      use: [["Na minha opinião…", "en mi opinión"], ["Eu acho que…", "yo creo que"], ["Por um lado… por outro lado…", "por un lado… por otro lado"], ["É verdade, mas…", "es verdad, pero"],
            ["O problema é que…", "el problema es que"], ["Por exemplo…", "por ejemplo"], ["Eu não concordo.", "no estoy de acuerdo"], ["Depende de…", "depende de"]],
      model: [
        "Na minha opinião, uma comunidade tem esse direito. Em Canudos, as pessoas trabalham e dividem a terra, e não atacam as cidades. O problema é que o governo só aparece com impostos. Uma lei que não ajuda não é justa.",
        "Eu acho que não. É verdade, o governo está longe, mas a lei protege também as pessoas fracas. Em Canudos, um homem só decide tudo. Por exemplo, quem ajuda uma família que não concorda com ele?"
      ]
    },

    "pu-10": {
      week: 7,
      q: "¿Alcanza con contar la verdad cinco años después?",
      qL: "Contar a verdade cinco anos depois é suficiente?",
      sides: [
        { es: "Sí, la verdad que llega tarde también sirve.", l: "Sim: a verdade que chega tarde também é verdade.",
          against: "Euclides trabalha para um jornal importante. Ele escreve sobre a guerra e não diz uma palavra sobre os presos. Um texto no jornal pode fazer a diferença na hora; cinco anos depois, o livro não ajuda mais os mortos. E falar tarde é mais fácil: já não há perigo.",
          gloss: { guerra: "guerra", palavra: "palabra", presos: "presos", diferença: "diferencia", mortos: "muertos", perigo: "peligro" } },
        { es: "No, había que contarla en el momento.", l: "Não: um jornalista tem que contar tudo na hora.",
          against: "Euclides chega à guerra com uma ideia pronta e sai doente. Ninguém entende tudo no primeiro dia. Outros jornalistas também veem a guerra, e poucos falam dos presos. Ele escreve, com o nome dele no livro, e acusa o exército. Sem «Os Sertões», quem sabe hoje a verdade sobre Canudos?",
          gloss: { guerra: "guerra", ideia: "idea", pronta: "lista, armada", doente: "enfermo", presos: "presos", acusa: "acusa", exército: "ejército" } }
      ],
      use: [["Para mim…", "para mí"], ["Eu acho que sim / que não.", "yo creo que sí / que no"], ["É importante dizer que…", "es importante decir que"], ["E há outra coisa:…", "y hay otra cosa"],
            ["Mas não podemos esquecer que…", "pero no podemos olvidar que"], ["Você tem razão, mas…", "tenés razón, pero"], ["Por isso…", "por eso"], ["Quem sabe…?", "¿quién sabe…?"]],
      model: [
        "Para mim, é suficiente. Euclides demora, mas conta tudo e acusa o exército com o nome dele no livro. E há outra coisa: um livro fica. Hoje lemos «Os Sertões», e ninguém lê mais os jornais de 1897. Por isso, a verdade tarde também é importante.",
        "Eu acho que não. Um jornalista está ali para contar tudo, e os textos dele não falam dos presos. Você tem razão, o livro é muito importante. Mas não podemos esquecer que ele chega cinco anos depois, e para os mortos já é tarde."
      ]
    },

    "pu-20": {
      week: 12,
      q: "¿Para hacer arte hace falta querer ser artista?",
      qL: "Para fazer arte, é preciso querer ser artista?",
      sides: [
        { es: "Sí, sin esa intención no hay arte.", l: "Sim: sem intenção, não há arte.",
          against: "Emygdio disse que é operário, mas escolheu cada cor e cada linha dos seus quadros. Quem decide o que é arte: a pessoa ou a obra? Milhares de anos atrás, alguém desenhou animais numa caverna. Não assinou, não vendeu, não estudou. Hoje ficamos em silêncio na frente daquelas paredes.",
          gloss: { operário: "obrero", linha: "línea", quadros: "cuadros", obra: "obra", milhares: "miles", atrás: "(anos atrás) hace años", caverna: "cueva", assinou: "firmó", silêncio: "silencio", paredes: "paredes", desenhou: "dibujó" } },
        { es: "No, lo que cuenta es la obra.", l: "Não: o que importa é a obra, não a intenção.",
          against: "Um pássaro canta, e o canto é bonito, mas ninguém chama o pássaro de músico: ele não escolheu nada. Se tudo o que é bonito é arte, essa palavra não serve para nada. E há outra coisa: Emygdio disse que não é pintor. Dar a ele um nome que ele não quis também é não ouvir a sua voz.",
          gloss: { pássaro: "pájaro", canto: "canto", músico: "músico", palavra: "palabra", serve: "sirve", pintor: "pintor", voz: "voz" } }
      ],
      use: [["Do meu ponto de vista…", "desde mi punto de vista"], ["Não concordo com essa ideia.", "no estoy de acuerdo con esa idea"], ["Pense, por exemplo, em…", "pensá, por ejemplo, en"], ["O que importa é…", "lo que importa es"],
            ["Em primeiro lugar…", "en primer lugar"], ["Mesmo assim…", "aun así"], ["Nesse ponto, você tem razão.", "en ese punto tenés razón"], ["No fim das contas…", "al fin y al cabo"]],
      model: [
        "Do meu ponto de vista, sim. Emygdio fez quadros lindos, mas disse que é operário, e a opinião dele conta. O que importa é a escolha: um artista decide fazer arte e mostra o seu trabalho aos outros. Sem isso, há beleza, mas não há arte.",
        "Não concordo com essa ideia. Pense, por exemplo, nas cavernas: ninguém assinou aqueles desenhos, e hoje estão em todos os livros de arte. Emygdio escolheu cada cor com atenção. No fim das contas, o que importa é o quadro, não o nome do trabalho dele."
      ]
    },

    "pu-30": {
      week: 26,
      q: "¿Hay que cerrar todos los hospitales psiquiátricos?",
      qL: "Todos os hospitais psiquiátricos devem ser fechados?",
      sides: [
        { es: "Sí, el encierro nunca cura.", l: "Sim: ninguém melhora quando vive fechado.",
          against: "Fechar é a parte fácil. Embora a lei prometa casas e atendimento na cidade, em muitos lugares eles não existem. Quem cuida de uma pessoa numa crise grave, às três da manhã? Muitas vezes a mãe, sozinha. Sem um hospital decente, algumas pessoas acabam na rua ou na prisão, que também tem grades.",
          gloss: { prometa: "prometa", atendimento: "atención médica", cuida: "cuida", crise: "crisis", grave: "grave", decente: "digno", acabam: "terminan", prisão: "cárcel", grades: "rejas" } },
        { es: "No, en las crisis graves hacen falta.", l: "Não: numa crise grave, o hospital é necessário.",
          against: "Durante décadas, disseram a mesma coisa: é só para os casos graves. E as pessoas entravam por uma semana e ficavam trinta anos. Lá dentro perdiam a casa, o trabalho e o nome. Um hospital comum pode atender uma crise sem que ninguém seja esquecido. Enquanto existe um lugar para esconder o problema, a cidade não aprende.",
          gloss: { casos: "casos", graves: "graves", atender: "atender", crise: "crisis", esquecido: "olvidado", esconder: "esconder", enquanto: "mientras", comum: "común" } }
      ],
      use: [["É preciso que… (+ subjuntivo)", "hace falta que"], ["Embora… (+ subjuntivo)", "aunque"], ["Não se trata de…, mas de…", "no se trata de…, sino de"], ["Entendo o seu argumento, mas…", "entiendo tu argumento, pero"],
            ["Por mais que… (+ subjuntivo)", "por más que"], ["Isso só funciona se…", "eso solo funciona si"], ["Em vez de…", "en lugar de"], ["Talvez a questão seja outra.", "tal vez la cuestión sea otra"]],
      model: [
        "Sim, embora não seja fácil. Durante décadas, as pessoas foram internadas por pouco tempo e ficaram a vida inteira. Em vez de um hospício, é preciso que haja casas pequenas, como a Casa das Palmeiras, e médicos perto da família. Fechar os hospitais obriga a cidade a cuidar.",
        "Entendo o argumento, mas acho que não. Nise tinha razão quando perguntava para onde as pessoas iriam. Numa crise grave, alguém tem que estar ali dia e noite, e nem toda família pode. Não se trata de voltar ao hospício, mas de ter poucos leitos, bons e por pouco tempo."
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
