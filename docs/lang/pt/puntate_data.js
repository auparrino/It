/*
 * Historia por entregas del portugués: «O sino de Canudos» (1893-1908).
 * Diez episodios, uno por día de estudio; semanas 3 a 7, todo en presente.
 * Todo pasó: lo que va entre comillas o con raya es textual y está en las
 * fuentes (src); lo abreviado va sin comillas. Donde las fuentes no coinciden
 * (cuántos vivían, cuántos murieron, de qué murió el Conselheiro), el texto lo
 * dice.
 * Formato y control: tools/lib/check_puntate.py pt
 */
(function (root) {
  "use strict";

  root.PUNTATE_DATA = {
    title: "O sino de Canudos",
    titleEs: "La campana de Canudos",
    emoji: "🔔",
    blurb: "En 1893, un predicador funda un pueblo en el sertón de Bahía. Tres años después, un incidente mínimo termina en guerra, y un periodista viaja convencido de que ya sabe por qué.",
    names: "Bahia Canudos República Antônio Maciel Conselheiro Masseté Belo Monte Vaza-Barris Juazeiro São Francisco Pires Ferreira Uauá Moreira César Corta-Cabeças Favela Rio Janeiro Ouvidor Paulo Euclides Cunha Salvador Estado Agostinho Matadeira Beatinho José Pardo Sertões Ludgero Machado Assis",
    src: [
      ["Museu da República: cronologia de Euclides da Cunha e da guerra de Canudos", "https://museudarepublica.museus.gov.br/wp-content/uploads/2017/10/CronoCanudos.pdf"],
      ["Euclides da Cunha, Os Sertões (1902), texto completo, SciELO Livros", "https://static.scielo.org/scielobooks/tw4bm/pdf/cunha-9788579820076.pdf"],
      ["Euclides da Cunha, reportagem de 19 de agosto de 1897 (Agostinho), Wikisource", "https://pt.wikisource.org/wiki/Artigo_de_Euclides_da_Cunha_de_19_de_agosto_de_1897"],
      ["Roberto Ventura, sobre Euclides e Os Sertões, Remate de Males (Unicamp)", "https://periodicos.sbu.unicamp.br/ojs/index.php/remate/article/download/8636193/3902/5856"],
      ["Canudos, uma tragédia brasileira, Sesc São Paulo (com José Calasans)", "https://portal.sescsp.org.br/online/artigo/compartilhar/409_CANUDOS+UMA+TRAGEDIA+BRASILEIRA"],
      ["Guerra de Canudos, Atlas Histórico do Brasil, FGV", "https://atlas.fgv.br/verbetes/guerra-de-canudos"],
      ["Tese sobre as crianças de Canudos (Ludgero Prestes), PUC-Rio", "https://www.maxwell.vrac.puc-rio.br/19267/19267_2.PDF"],
      ["A eleição presidencial de 1894, Senado Federal", "https://www12.senado.leg.br/noticias/especiais/arquivo-s/na-primeira-eleicao-presidencial-ha-120-anos-brasil-teve-eleitor-de-menos-e-candidato-demais"]
    ],
    episodes: [
      { id: "pu-01", week: 3, level: "A1", emoji: "🔥", title: "Fogo na praça",
        tema: "historia", grammar: "artículos y contracciones (no, na, da, do, ao, nas); há y tem",
        text: "Sertão da Bahia, maio de 1893. É dia de feira, e a praça está cheia. No centro da praça há uma fogueira enorme. No fogo não há lixo: há tábuas com os impostos novos da República.\n\n" +
          "Ao lado da fogueira está um homem de 63 anos. É magro, tem barba longa e uma túnica azul. O nome dele é Antônio Maciel, mas para o povo ele é o Conselheiro. Há vinte anos ele está nas estradas, a pé, de igreja em igreja.\n\n" +
          "A República tem só três anos. No sertão há poucas escolas e poucos médicos, mas agora há impostos novos.\n\n" +
          "Dias depois, o grupo do Conselheiro está perto de Masseté. São umas 200 pessoas, quase todas pobres. De repente, do outro lado da estrada, há 30 policiais com armas boas. A ordem é clara: o Conselheiro na prisão. Mas no grupo também há homens com armas.",
        gloss: { sertão: "sertón (interior seco del nordeste)", feira: "feria (mercado en la calle)", cheia: "llena", fogueira: "fogata", fogo: "fuego",
                 lixo: "basura", tábuas: "tablas (ahí se clavaban los avisos)", impostos: "impuestos", magro: "flaco", barba: "barba", túnica: "túnica",
                 povo: "pueblo, gente", estradas: "caminos, rutas", estrada: "camino, ruta", prisão: "cárcel", armas: "armas", conselheiro: "consejero (el que da consejos)" },
        questions: [
          ["¿Qué arde en la fogata?", ["unas tablas con impuestos", "la basura que dejó la feria", "las armas de la policía"], "unas tablas con impuestos"],
          ["¿Cómo es el Conselheiro?", ["flaco y de barba muy larga", "flaco, siempre a caballo", "joven, con buenas armas"], "flaco y de barba muy larga"],
          ["¿Qué orden tienen los policías?", ["cobrar los impuestos nuevos", "meter preso al Conselheiro", "echar al grupo de la feria"], "meter preso al Conselheiro"]
        ],
        vf: [
          ["A praça está cheia porque é dia de feira.", "verdadeiro"],
          ["No grupo do Conselheiro há 30 pessoas.", "falso", "São umas 200 pessoas"],
          ["O Conselheiro tem dois filhos.", "não se diz"],
          ["O Conselheiro tem mais de sessenta anos.", "verdadeiro"],
          ["As armas do grupo do Conselheiro são novas.", "não se diz"]
        ],
        hunt: { label: "Tocá las contracciones con artículo (da, no, ao, nas, do, na)", targets: ["da", "no", "ao", "nas", "do", "na"] },
        guess: { q: "¿Cómo termina el encuentro de Masseté?", options: ["la policía se lleva preso al Conselheiro", "los policías salen corriendo", "los dos grupos llegan a un acuerdo"], right: 1 },
        idea: { who: "James C. Scott", title: "No cuánto te sacan, sino cuánto te queda",
          text: "Scott estudió las rebeliones campesinas del sudeste asiático y dio vuelta la pregunta habitual. Para quien vive al límite, lo que decide no es cuánto le sacan, sino cuánto le queda. Un impuesto chico puede ser insoportable si no deja margen y no devuelve nada. Siguiendo al historiador E. P. Thompson, lo llamó economía moral: detrás de muchas revueltas hay una idea de lo justo." } },

      { id: "pu-02", week: 3, level: "A1", emoji: "⛪", title: "Um sino no vale",
        tema: "sociología", grammar: "em + artículo (num, numa, no, na, nas); há",
        prev: "En mayo de 1893, el Conselheiro quema los avisos de impuestos en una plaza de Bahía, y treinta policías lo esperan en el camino.",
        text: "Em Masseté, a polícia foge, e o chefe é o primeiro.\n\n" +
          "Agora é junho. O Conselheiro está num vale, numa fazenda abandonada perto do rio Vaza-Barris. Ali há uma igreja velha e umas casas pobres. O nome do lugar é Canudos, mas para o Conselheiro é Belo Monte.\n\n" +
          "As casas são de barro, com uma porta só. Na igreja há um sino, e no fim da tarde a praça está cheia. Há vaqueiros, indígenas, ex-escravos, muitas famílias. Quantos são? Milhares. O número certo é um mistério até hoje. Em Canudos há escola e há terra para todos. Não há cachaça, não há delegado, não há dono.\n\n" +
          "Nas outras fazendas, os donos estão sem trabalhadores. E em 1895 há um relatório de um frade para o arcebispo: em Canudos não há imposto para a República nem respeito pela Igreja oficial.\n\n" +
          "Canudos já tem inimigos. Mas motivo para uma guerra, ainda não há.",
        gloss: { foge: "huye", chefe: "jefe", vale: "valle", fazenda: "estancia, campo grande", abandonada: "abandonada", belo: "(Belo Monte) Monte Hermoso, el nombre nuevo de Canudos", barro: "barro",
                 sino: "campana", cheia: "llena", "ex-escravos": "exesclavos", milhares: "miles", terra: "tierra", cachaça: "aguardente de caña", delegado: "comisario", vaqueiros: "vaqueros, peones de a caballo",
                 dono: "dueño", arcebispo: "arzobispo", relatório: "informe", frade: "fraile", imposto: "impuesto", inimigos: "enemigos", guerra: "guerra" },
        questions: [
          ["¿Quién vive en Canudos?", ["vaqueros, indígenas y exesclavos", "estancieros y sus vaqueros", "frailes, vaqueros y comisarios"], "vaqueros, indígenas y exesclavos"],
          ["¿Qué problema tienen los dueños de las estancias?", ["no tienen agua del río", "no tienen escuela ni iglesia", "no tienen trabajadores"], "no tienen trabajadores"],
          ["¿Cuánta gente hay en Canudos?", ["miles, sin un número seguro", "cinco mil, según el fraile", "unas doscientas, como antes"], "miles, sin un número seguro"]
        ],
        vf: [
          ["As casas de Canudos são de barro.", "verdadeiro"],
          ["Em Canudos há um delegado.", "falso", "não há delegado, não há dono"],
          ["O sino da igreja é muito grande.", "não se diz"],
          ["As casas de Canudos têm duas portas.", "falso", "com uma porta só"],
          ["Canudos está longe do rio.", "falso", "perto do rio Vaza-Barris"]
        ],
        hunt: { label: "Tocá las contracciones con em (num, numa, no, na, nas)", targets: ["num", "numa", "no", "na", "nas"] },
        guess: { q: "¿Qué va a encender la guerra?", options: ["la muerte de un cura", "un robo de ganado", "un pedido de madera"], right: 2 },
        idea: { who: "Max Weber", title: "El carisma, un poder sin cargo",
          text: "Weber distinguió tres razones para obedecer: la tradición, la ley y el carisma. Al líder carismático no lo nombra nadie: manda porque otros le reconocen algo fuera de lo común. Por eso su poder es enorme y frágil, y dura lo que dura ese reconocimiento. Ahí estaba lo que inquietaba de Canudos: una autoridad que no venía ni del Estado, ni del dueño de la tierra, ni del obispo." } },

      { id: "pu-03", week: 4, level: "A1", emoji: "🪵", title: "A madeira de Juazeiro",
        tema: "sociología", grammar: "adjetivos: concordancia (altas, finas, furiosos, prontos)",
        prev: "La policía huye y el Conselheiro se instala en Canudos. El pueblo crece, y también crecen sus enemigos: los dueños de la tierra, la Iglesia y el gobierno.",
        text: "Outubro de 1896. Em Canudos há uma igreja nova, ainda sem teto. As paredes são altas e grossas, mas não há madeira. As árvores ali são baixas e finas. A madeira boa está em Juazeiro, uma cidade grande, perto do rio São Francisco. A conta já está paga. Mas a madeira não chega.\n\n" +
          "De repente, há um boato em Juazeiro: os homens do Conselheiro estão na estrada, furiosos, atrás da madeira. A cidade está nervosa. O juiz, um velho inimigo do Conselheiro, manda um telegrama urgente para o governador. A resposta é fria: um boato não é motivo para uma tropa. O juiz manda outro telegrama: o inimigo está a dois dias da cidade.\n\n" +
          "Em 7 de novembro, há um trem especial na estação, com uns 100 soldados e um tenente, Pires Ferreira. Eles estão prontos. Mas a estrada está vazia. Um dia, dois dias, cinco dias: nada.\n\n" +
          "O tenente tem cem homens e nenhum inimigo.",
        gloss: { teto: "techo", paredes: "paredes", grossas: "gruesas", madeira: "madera", finas: "finas", chega: "llega",
                 boato: "rumor", estrada: "camino, ruta", furiosos: "furiosos", atrás: "(atrás de) en busca de", nervosa: "nerviosa", juiz: "juez", inimigo: "enemigo",
                 manda: "manda", resposta: "respuesta", soldados: "soldados", tenente: "teniente", prontos: "listos", vazia: "vacía" },
        questions: [
          ["¿Por qué la iglesia nueva no tiene techo?", ["porque falta pagar la madera", "porque las paredes son bajas", "porque la madera no llega"], "porque la madera no llega"],
          ["¿Qué contesta el gobernador al primer telegrama?", ["que la tropa sale en tren", "que el juez espere dos días", "que un rumor no es un motivo"], "que un rumor no es un motivo"],
          ["¿A quién encuentran los soldados en el camino?", ["a unos hombres furiosos", "a nadie, durante días", "a la gente con la madera"], "a nadie, durante días"]
        ],
        vf: [
          ["A madeira já está paga.", "verdadeiro"],
          ["As árvores perto de Canudos são altas.", "falso", "As árvores ali são baixas e finas"],
          ["O tenente é um homem muito jovem.", "não se diz"],
          ["A igreja nova tem paredes, mas não tem teto.", "verdadeiro"],
          ["O juiz não é amigo do Conselheiro.", "verdadeiro"]
        ],
        hunt: { label: "Tocá los adjetivos en plural", targets: ["altas", "grossas", "baixas", "finas", "furiosos", "prontos"], neutral: ["dois", "uns"] },
        guess: { q: "¿Qué hace el teniente, con cien hombres y ningún enemigo a la vista?", options: ["sale con la tropa hacia Canudos", "se vuelve a la capital en el mismo tren", "busca la madera y la manda al pueblo"], right: 0 },
        idea: { who: "William I. Thomas y Dorothy S. Thomas", title: "Un rumor falso con efectos verdaderos",
          text: "En 1928, estos dos investigadores escribieron una frase que hoy se conoce como teorema de Thomas: si la gente define una situación como real, es real en sus consecuencias. La invasión de Juazeiro nunca ocurrió. Pero el miedo hizo huir a mucha gente, movió un tren y puso cien soldados en el camino. El rumor era falso; lo que produjo, no." } },

      { id: "pu-04", week: 4, level: "A1", emoji: "✝️", title: "Uma música no escuro",
        tema: "historia", grammar: "adjetivos en femenino (seca, escuras, lenta, vermelha); ser y estar",
        prev: "La madera pagada no llega, un rumor asusta a Juazeiro y cien soldados esperan una invasión que no aparece. El teniente sale a buscarla.",
        text: "Os soldados do tenente estão na estrada há uma semana. O sol é forte, e a terra está seca. No dia 19 de novembro, finalmente, há uma vila: Uauá. É pequena: duas ruas e uma praça. Os soldados estão exaustos.\n\n" +
          "No dia 20, de noite, a vila está estranha. As casas estão escuras e vazias. Os moradores já estão longe, mas os soldados dormem.\n\n" +
          "Madrugada do dia 21. Longe, no escuro, há uma música. É lenta e triste, como uma música de igreja. Depois, há uma cruz de madeira, enorme, e uma bandeira vermelha. Atrás da cruz estão centenas de homens com santos, foices e armas velhas. São os homens do Conselheiro.\n\n" +
          "É uma procissão ou um exército? Talvez as duas coisas. E a música está cada vez mais perto.\n\n" +
          "Na vila, muitos soldados ainda estão na cama, sem uniforme e sem arma na mão. A cruz já está na entrada da praça.",
        gloss: { soldados: "soldados", tenente: "teniente", estrada: "camino, ruta", terra: "tierra", seca: "seca", vila: "pueblo chico", exaustos: "agotados",
                 estranha: "rara", vazias: "vacías", moradores: "vecinos, habitantes", dormem: "duermen", madrugada: "madrugada", lenta: "lenta", cruz: "cruz",
                 madeira: "madera", bandeira: "bandera", centenas: "cientos", foices: "hoces", armas: "armas", arma: "arma", exército: "ejército" },
        questions: [
          ["¿Cómo están las casas del pueblo la noche del 20?", ["oscuras y con familias", "oscuras y vacías", "abiertas y con música"], "oscuras y vacías"],
          ["¿Qué llevan los hombres del Conselheiro?", ["una bandera y armas nuevas", "madera para el techo y santos", "una cruz, santos y armas viejas"], "una cruz, santos y armas viejas"],
          ["¿Cómo encuentra esa madrugada a los soldados?", ["en la cama, muchos sin uniforme", "en la plaza, listos para pelear", "en el camino, lejos del pueblo"], "en la cama, muchos sin uniforme"]
        ],
        vf: [
          ["Uauá tem duas ruas e uma praça.", "verdadeiro"],
          ["A música é rápida e alegre.", "falso", "É lenta e triste, como uma música de igreja"],
          ["A cruz é da igreja velha de Canudos.", "não se diz"],
          ["Os soldados estão na estrada há dois dias.", "falso", "estão na estrada há uma semana"],
          ["Na praça de Uauá há uma igreja.", "não se diz"]
        ],
        hunt: { label: "Tocá los adjetivos femeninos en -a, -as", targets: ["seca", "pequena", "estranha", "escuras", "vazias", "lenta", "vermelha", "velhas"], neutral: ["uma", "duas"] },
        guess: { q: "¿Cómo termina la pelea de Uauá?", options: ["los soldados se rinden en la cama, sin pelear", "los dos grupos rezan juntos y no hay pelea", "los soldados se quedan con el pueblo, pero se van"], right: 2 },
        idea: { who: "E. P. Thompson", title: "Contra la condescendencia",
          text: "En 1963, este historiador inglés dijo que quería rescatar a los pobres del pasado de «la enorme condescendencia de la posteridad»: esa costumbre de mirarlos como ignorantes o locos. Una cruz adelante de un combate nos puede parecer un delirio. Thompson cambiaría la pregunta: ¿qué sentido tenía para ellos? Salían a defender su pueblo con la forma de estar juntos que mejor conocían, la procesión." } },

      { id: "pu-05", week: 5, level: "A1", emoji: "🐎", title: "O almoço do coronel",
        tema: "historia", grammar: "presente de los verbos regulares (-ar, -er, -ir)",
        prev: "En Uauá, de madrugada, los hombres del Conselheiro llegan en procesión, con una cruz enorme, y encuentran a los soldados en la cama.",
        text: "Em Uauá, a luta dura quatro horas. Os soldados ficam com a vila, mas o tenente volta para Juazeiro com os feridos. Em janeiro de 1897, uns 600 soldados marcham para Canudos, e também voltam.\n\n" +
          "Então o governo chama um coronel famoso, Moreira César. O apelido dele é «Corta-Cabeças». Ele chega com 1.300 soldados e quatro canhões.\n\n" +
          "Início de março. Os soldados marcham desde cedo. O plano é descansar no caminho e atacar no outro dia. Mas o coronel reúne os oficiais e muda o plano: hoje eles almoçam em Canudos! Os soldados gritam, felizes, e jogam as mochilas no chão. Depois, dois tiros de canhão. São «dois cartões de visita» para o Conselheiro, brinca o coronel.\n\n" +
          "No alto do morro da Favela, todos param. Lá embaixo aparece Canudos: milhares de casas, uma igreja velha, uma igreja nova. Os canhões atacam. A poeira esconde tudo. Ninguém responde.\n\n" +
          "Então, embaixo da poeira, toca o sino.",
        gloss: { "milhares": "miles", "mochilas": "mochilas", luta: "pelea", vila: "pueblo chico", feridos: "heridos", soldados: "soldados", marcham: "marchan", coronel: "coronel", canhões: "cañones",
                 canhão: "cañón", descansar: "descansar", caminho: "camino", atacar: "atacar", gritam: "gritan", jogam: "tiran", chão: "suelo",
                 tiros: "tiros", cartões: "tarjetas", brinca: "bromea", param: "paran", poeira: "polvo", esconde: "esconde", sino: "campana" },
        questions: [
          ["¿Qué cambia el coronel del plan?", ["descansar antes de atacar", "atacar ese mismo día", "almorzar antes de salir"], "atacar ese mismo día"],
          ["¿Qué son las «tarjetas de visita» del coronel?", ["dos soldados con bandera", "dos tiros de cañón", "dos mochilas en el suelo"], "dos tiros de cañón"],
          ["¿Qué se oye debajo del polvo?", ["la campana de la iglesia", "los gritos de los soldados", "la voz del Conselheiro"], "la campana de la iglesia"]
        ],
        vf: [
          ["O coronel chega com quatro canhões.", "verdadeiro"],
          ["Os soldados descansam um dia no caminho.", "falso", "o coronel reúne os oficiais e muda o plano: hoje eles almoçam em Canudos"],
          ["O coronel fala com o Conselheiro por carta.", "não se diz"],
          ["Canudos tem duas igrejas.", "verdadeiro"],
          ["O tenente volta para Juazeiro sem feridos.", "falso", "o tenente volta para Juazeiro com os feridos"]
        ],
        hunt: { label: "Tocá los verbos regulares en presente (tercera persona)", targets: ["dura", "ficam", "volta", "marcham", "voltam", "chama", "chega", "reúne", "muda", "almoçam", "gritam", "jogam", "brinca", "param", "aparece", "atacam", "esconde", "responde", "toca"] },
        guess: { q: "¿Qué pasa después de la campana?", options: ["los soldados entran al pueblo, y ahí empieza el problema", "el pueblo se rinde antes de que caiga la noche", "el coronel frena y rodea el pueblo con paciencia"], right: 0 },
        idea: { who: "Carl von Clausewitz", title: "La fricción",
          text: "Este militar prusiano que pensó la guerra como filósofo escribió: «En la guerra todo es muy simple, pero lo más simple es difícil». Llamó fricción a todo lo que separa el plan del papel de lo que pasa en el terreno: el calor, la sed, el cansancio, el apuro, el error. El plan del coronel incluía un descanso. Duró hasta la hora del almuerzo." } },

      { id: "pu-06", week: 5, level: "A1", emoji: "🗞️", title: "Duas fogueiras",
        tema: "política", grammar: "presente de los verbos regulares; la tercera persona del plural (-am, -em)",
        prev: "El coronel Moreira César no quiere descansar y ataca Canudos con 1.300 soldados. Entre el polvo de los cañones empieza a sonar la campana.",
        text: "Os soldados entram em Canudos. Entrar é fácil. Mas os becos são estreitos, e cada casa esconde uma arma. Os canhões não ajudam mais: os próprios soldados estão lá dentro.\n\n" +
          "O coronel desce o morro, e uma bala entra no corpo dele. Não é nada, ele garante. Mas morre de madrugada. Os soldados correm e abandonam tudo, até as armas novas e os canhões. Canudos recebe de graça as armas do inimigo.\n\n" +
          "A notícia chega ao Rio de Janeiro. Como explicar a derrota? Os jornais acusam os monarquistas: Canudos é um plano contra a República. Na rua do Ouvidor, muita gente invade os jornais monarquistas, joga livros e móveis na rua e queima tudo. De novo, uma fogueira.\n\n" +
          "Em São Paulo, um engenheiro de 31 anos também acredita no plano. Ele estuda um mapa e publica um artigo sobre a guerra. O nome dele é Euclides da Cunha.\n\n" +
          "Só há um problema: ele não conhece Canudos.",
        gloss: { "notícia": "noticia", "invade": "invade", soldados: "soldados", becos: "callejones", estreitos: "angostos", esconde: "esconde", arma: "arma", canhões: "cañones", coronel: "coronel",
                 desce: "baja", bala: "bala", garante: "asegura", madrugada: "madrugada", abandonam: "abandonan", graça: "(de graça) gratis", inimigo: "enemigo",
                 derrota: "derrota", acusam: "acusan", joga: "tira", móveis: "muebles", queima: "quema", fogueira: "fogata", acredita: "cree",
                 guerra: "guerra" },
        questions: [
          ["¿Por qué los cañones ya no ayudan?", ["porque hay soldados en el pueblo", "porque los tiene la gente de Canudos", "porque se quedan sin balas"], "porque hay soldados en el pueblo"],
          ["¿Qué gana Canudos con la derrota del ejército?", ["la madera para la iglesia", "armas nuevas y cañones", "un mapa de los soldados"], "armas nuevas y cañones"],
          ["¿Cómo explican los diarios la derrota?", ["con un plan contra la República", "con armas de otro país", "con los errores del coronel"], "con un plan contra la República"]
        ],
        vf: [
          ["O coronel morre de madrugada.", "verdadeiro"],
          ["Euclides da Cunha conhece bem Canudos.", "falso", "Só há um problema: ele não conhece Canudos"],
          ["O artigo de Euclides vende muitos jornais.", "não se diz"],
          ["O engenheiro tem amigos monarquistas.", "não se diz"],
          ["O coronel tem uma filha no Rio.", "não se diz"]
        ],
        hunt: { label: "Tocá los verbos regulares en plural (terminan en -am, -em)", targets: ["entram", "ajudam", "correm", "abandonam", "acusam"] },
        guess: { q: "Un diario manda a Euclides a la guerra. ¿Quién le va a dar la respuesta que no espera?", options: ["un espía extranjero", "un chico de catorce años", "un ministro del emperador"], right: 1 },
        idea: { who: "Stanley Cohen", title: "El pánico moral",
          text: "En 1972, este sociólogo describió cómo un grupo pasa a ser presentado como una amenaza para todos: los diarios exageran, las autoridades reaccionan y la reacción termina pesando más que el hecho. En Brasil había monárquicos de verdad, pero nadie probó que mandaran en Canudos. El complot servía para otra cosa: explicar una derrota que nadie sabía explicar." } },

      { id: "pu-07", week: 6, level: "A1", emoji: "✍️", title: "As perguntas de Euclides",
        tema: "política", grammar: "presente de los verbos irregulares (querer, fazer, vir, dizer, trazer, ler)",
        prev: "El coronel muere y su tropa huye. En Río queman diarios monárquicos, y Euclides da Cunha escribe sobre un complot sin haber pisado Canudos.",
        text: "O jornal O Estado de S. Paulo manda Euclides para a guerra. No dia 19 de agosto de 1897, ele está em Salvador. Um coronel traz um prisioneiro. É um menino de 14 anos, Agostinho, com um sorriso pequeno.\n\n" +
          "Euclides quer saber tudo: quem manda, quem cura, quem cuida da igreja. O menino responde a tudo, na frente de muita gente. Então Euclides faz a pergunta difícil: de onde vêm as armas?\n\n" +
          "Os jornais falam de ajuda estrangeira. O menino diz outra coisa: no começo há só armas velhas; as novas vêm depois das lutas com os soldados.\n\n" +
          "Os milagres do Conselheiro? O menino não conhece nenhum. O que ele promete aos que morrem?\n\n" +
          "— Salvar a alma.\n\n" +
          "Euclides escreve que a resposta é «absolutamente inesperada». Na reportagem não há plano contra a República.\n\n" +
          "Mas a guerra não lê jornais. Em Canudos, o sino ainda toca no fim da tarde. No alto da Favela, há um canhão enorme. O apelido dele é «Matadeira».",
        gloss: { manda: "manda", guerra: "guerra", coronel: "coronel", prisioneiro: "prisionero", sorriso: "sonrisa", cura: "cura (sana a los enfermos)", cuida: "cuida",
                 armas: "armas", ajuda: "ayuda", estrangeira: "extranjera", começo: "comienzo", lutas: "peleas", soldados: "soldados", milagres: "milagros", promete: "promete",
                 alma: "alma", resposta: "respuesta", inesperada: "inesperada", canhão: "cañón", sino: "campana", matadeira: "«la que mata»" },
        questions: [
          ["Según Agostinho, ¿cuándo llegan las armas nuevas?", ["antes de la guerra, de afuera", "después de pelear con los soldados", "al comienzo, con el Conselheiro"], "después de pelear con los soldados"],
          ["¿Qué promete el Conselheiro a los que mueren?", ["salvarles la vida", "curarles las heridas", "salvarles el alma"], "salvarles el alma"],
          ["¿Qué le parece esa respuesta a Euclides?", ["difícil de creer", "igual a la de los diarios", "del todo inesperada"], "del todo inesperada"]
        ],
        vf: [
          ["Agostinho não conhece milagres do Conselheiro.", "verdadeiro"],
          ["O menino não quer responder.", "falso", "O menino responde a tudo, na frente de muita gente"],
          ["Agostinho sabe ler e escrever.", "não se diz"],
          ["Para o menino, não há ajuda estrangeira.", "verdadeiro"],
          ["Euclides dá comida ao menino.", "não se diz"]
        ],
        hunt: { label: "Tocá los verbos irregulares en presente (de trazer, querer, fazer, vir, dizer, ler)", targets: ["traz", "quer", "faz", "vêm", "diz", "lê"] },
        guess: { q: "¿Qué pasa con la campana?", options: ["los soldados la bajan y se la llevan a Río", "aguanta el cañón y sigue sonando cada tarde", "vuela por el aire y no suena nunca más"], right: 2 },
        idea: { who: "Walter Lippmann", title: "Primero definimos, después vemos",
          text: "En 1922, el periodista Walter Lippmann escribió que casi nunca vemos primero y definimos después: definimos primero y después vemos. Euclides viajaba con una imagen lista, la de la Vendée, la rebelión católica y monárquica contra la Revolución Francesa. Un chico no se la borró, pero le hizo una grieta. Preguntar en serio es eso: darle a la realidad la chance de contestar otra cosa." } },

      { id: "pu-08", week: 6, level: "A1", emoji: "🔔", title: "Uma promessa",
        tema: "historia", grammar: "presente de los verbos irregulares (cair, sair, ver, vir, dizer, ouvir, conseguir)",
        prev: "En Salvador, Agostinho, de catorce años, le responde a Euclides lo que no esperaba. Mientras tanto, un cañón enorme apunta a la iglesia vieja.",
        text: "24 de agosto. O canhão dispara, e o sino voa pelo ar e cai. No fim da tarde, Canudos não ouve mais o sino.\n\n" +
          "Em setembro, caem as torres da igreja nova. No dia 22, morre o Conselheiro. De quê? De um ferimento, de doença, de fome: cada fonte diz uma coisa. Pouco depois, os soldados fecham o último caminho. Ninguém mais sai, e quase não há água.\n\n" +
          "Euclides já está ali, com uma caderneta. No dia 29, ele consegue entrar numa parte do arraial. Vê casas escuras, com um banco, redes e uns baús. Camas, quase não há.\n\n" +
          "2 de outubro. Um homem pálido sai das ruínas e vem falar com o general. É Beatinho, um ajudante do Conselheiro. Diz que o povo de Belo Monte não aguenta mais. O general promete a vida de todos: «O governo da República é bom para todos os brasileiros».\n\n" +
          "Beatinho tem medo, mas volta para o arraial. No morro, todos esperam.",
        gloss: { canhão: "cañón", dispara: "dispara", sino: "campana", voa: "vuela", cai: "cae", caem: "caen", torres: "torres",
                 ferimento: "herida", doença: "enfermedad", fonte: "fuente (libro, testigo)", soldados: "soldados", caderneta: "libreta", arraial: "caserío, pueblo",
                 redes: "hamacas", baús: "baúles", pálido: "pálido", ruínas: "ruinas", belo: "(Belo Monte) Canudos, para su gente", aguenta: "aguanta", promete: "promete", medo: "miedo" },
        questions: [
          ["¿De qué muere el Conselheiro?", ["de un tiro de cañón", "de hambre, según todos", "no está claro"], "no está claro"],
          ["¿Qué hay en las casas que ve Euclides?", ["camas, mesas y una libreta", "camas, bancos y armas", "un banco, hamacas y baúles"], "un banco, hamacas y baúles"],
          ["¿Qué promete el general?", ["la vida de todos", "agua para todos", "la libertad de Beatinho"], "la vida de todos"]
        ],
        vf: [
          ["Euclides consegue ver casas do arraial.", "verdadeiro"],
          ["No fim de setembro, as pessoas saem do arraial sem problema.", "falso", "os soldados fecham o último caminho. Ninguém mais sai"],
          ["Beatinho é um velho amigo do general.", "não se diz"],
          ["Nas casas de Canudos há poucas camas.", "verdadeiro"],
          ["No fim, falta água em Canudos.", "verdadeiro"]
        ],
        hunt: { label: "Tocá los verbos irregulares en presente (de cair, ouvir, dizer, sair, conseguir, ver, vir)", targets: ["cai", "ouve", "caem", "diz", "sai", "consegue", "vê", "vem"] },
        guess: { q: "¿Quién sale de Canudos con Beatinho?", options: ["los combatientes, uno por uno, con las armas", "mujeres, chicos y unos pocos viejos, con sed", "nadie: los de adentro no dejan salir a la gente"], right: 1 },
        idea: { who: "T. H. Marshall", title: "¿Quiénes son «todos los brasileños»?",
          text: "En 1950, Marshall explicó la ciudadanía como tres clases de derechos: civiles, políticos y sociales. En el sertón, la República llegó primero como impuesto y después como ejército. En la elección de 1894 no podían votar ni las mujeres ni los analfabetos, y votó apenas el 2 % de la población. La frase del general era más grande que el país real." } },

      { id: "pu-09", week: 7, level: "A1", emoji: "🕯️", title: "Quatro",
        tema: "filosofía", grammar: "números y fechas; presente",
        prev: "La campana cae, el Conselheiro muere y casi no queda agua. El general promete la vida de todos, y Beatinho vuelve al pueblo a buscar a su gente.",
        text: "Uma hora depois, Beatinho volta com umas trezentas mulheres e crianças e uns seis velhos. Eles têm fome e muita sede. Os homens com armas ficam lá dentro.\n\n" +
          "A promessa do general dura uma noite. No dia três, de manhã, Beatinho e os outros homens presos já não estão ali. Ninguém explica nada. No mesmo dia, Euclides, com febre, vai embora.\n\n" +
          "Terça-feira, cinco de outubro, fim da tarde. Segundo Euclides, só ficam quatro: um velho, dois homens e uma criança. Na frente deles há cinco mil soldados. Canudos não se rende: acaba. O exército conta cinco mil e duzentas casas e queima tudo. Os mortos são milhares, dos dois lados. O número certo, ninguém sabe.\n\n" +
          "Nos textos para o jornal, Euclides repete que a República é imortal. Sobre o destino dos presos, não escreve uma palavra.\n\n" +
          "Mas ele não viaja sozinho. Com ele vai um menino de sete anos, de Canudos.",
        gloss: { "trezentas": "trescientas", "repete": "repite", armas: "armas", promessa: "promesa", presos: "presos", febre: "fiebre", embora: "(vai embora) se va", segundo: "según", soldados: "soldados",
                 rende: "(não se rende) no se rinde", acaba: "se termina", exército: "ejército", queima: "quema", mortos: "muertos", milhares: "miles", imortal: "inmortal",
                 palavra: "palabra", sozinho: "solo" },
        questions: [
          ["¿Qué pasa con la promesa del general?", ["dura tres días", "se cumple para todos", "dura una noche"], "dura una noche"],
          ["Según Euclides, ¿cuántos quedan al final?", ["seis viejos y muchas mujeres", "un viejo, dos hombres y un chico", "cinco mil soldados y un preso"], "un viejo, dos hombres y un chico"],
          ["¿Qué no cuenta Euclides en el diario?", ["el destino de los presos", "el valor de la República", "el lugar de la guerra"], "el destino de los presos"]
        ],
        vf: [
          ["Euclides vai embora no dia três de outubro.", "verdadeiro"],
          ["Canudos se rende no dia cinco de outubro.", "falso", "Canudos não se rende: acaba"],
          ["O menino de sete anos é filho de Beatinho.", "não se diz"],
          ["Beatinho volta com os homens armados.", "falso", "Os homens com armas ficam lá dentro"],
          ["Euclides vai embora sozinho.", "falso", "ele não viaja sozinho"]
        ],
        hunt: { label: "Tocá los números escritos con letras (sin contar um, uma)", targets: ["trezentas", "seis", "três", "cinco", "quatro", "dois", "mil", "duzentas", "sete"], neutral: ["uma", "umas", "uns", "um", "milhares", "terça-feira"] },
        guess: { q: "¿Qué va a hacer Euclides con lo que calló?", options: ["escribir un libro que acusa al ejército", "contárselo en secreto al presidente", "guardar la libreta y no hablar más"], right: 0 },
        idea: { who: "Domingo F. Sarmiento", title: "¿De qué lado está la barbarie?",
          text: "En 1845, el Facundo ordenó la historia argentina con dos palabras: civilización y barbarie. Euclides fue a Canudos con un mapa parecido: de un lado la ciudad, la República y el progreso; del otro, el sertón. Pero la hoguera de los diarios ardió en el centro de Río, y la promesa la rompió el lado «civilizado». El par de Sarmiento ayuda a ordenar, y también a no mirar." } },

      { id: "pu-10", week: 7, level: "A1", emoji: "📖", title: "O que fica",
        tema: "filosofía", grammar: "fechas, años y números; presente",
        prev: "Canudos termina el 5 de octubre de 1897. Euclides vuelve enfermo, con un chico del pueblo, y no escribe una palabra sobre lo que pasó con los presos.",
        text: "São José do Rio Pardo, 1898. Euclides é engenheiro e tem que reconstruir uma ponte. Ao lado do rio há uma cabana de madeira e zinco. Ali, nas horas sem trabalho, ele escreve.\n\n" +
          "Em dezembro de 1902 sai «Os Sertões», com mais de seiscentas páginas. O livro diz o que o jornal não diz: não há plano monarquista, os presos não morrem na luta, e a guerra é «um crime». Os mil e duzentos exemplares acabam em dois meses.\n\n" +
          "E os soldados? No Rio, muitos moram num morro. O nome vem de Canudos: Favela.\n\n" +
          "Em 1908, um professor jovem procura Euclides. O nome dele é Ludgero: é o menino de Canudos. Euclides responde com emoção.\n\n" +
          "E Belo Monte? Hoje está embaixo da água de um açude. Nos anos de seca, a água baixa, e as ruínas aparecem.\n\n" +
          "Em janeiro de 1897, no começo da guerra, o escritor Machado de Assis já faz uma pergunta no jornal: o que fica depois da vitória da lei?",
        gloss: { engenheiro: "ingeniero", reconstruir: "reconstruir", ponte: "puente", cabana: "cabaña", madeira: "madera", zinco: "chapa de zinc", presos: "presos",
                 luta: "pelea", guerra: "guerra", crime: "crimen", exemplares: "ejemplares", acabam: "se agotan", procura: "busca", favela: "el cerro de Canudos; de este morro de Río viene la palabra «favela»", soldados: "soldados", açude: "embalse, dique",
                 seca: "sequía", baixa: "baja", ruínas: "ruinas", começo: "comienzo", vitória: "victoria", lei: "ley" },
        questions: [
          ["¿Qué dice el libro que las notas del diario no decían?", ["que no hubo complot", "que Canudos tuvo ayuda de afuera", "que los presos murieron peleando"], "que no hubo complot"],
          ["¿Quién es Ludgero?", ["un soldado del morro", "aquel chico de Canudos", "un hijo de Euclides"], "aquel chico de Canudos"],
          ["¿Dónde está hoy el viejo Canudos?", ["debajo de un embalse", "en un morro de Río", "al lado de una cabaña"], "debajo de un embalse"]
        ],
        vf: [
          ["Euclides escreve o livro ao lado de um rio.", "verdadeiro"],
          ["O livro sai em 1898.", "falso", "Em dezembro de 1902 sai «Os Sertões»"],
          ["Ludgero volta a Canudos em 1908.", "não se diz"],
          ["Os primeiros exemplares do livro acabam em pouco tempo.", "verdadeiro"],
          ["Para o livro, a guerra é uma vitória.", "falso", "a guerra é «um crime»"]
        ],
        hunt: { label: "Tocá los números escritos con letras (sin contar um, uma)", targets: ["seiscentas", "mil", "duzentos", "dois"], neutral: ["um", "uma"] },
        idea: { who: "Euclides da Cunha", title: "Un testigo valiente y equivocado",
          text: "Euclides llamó a Os Sertões su «libro vengador»: ahí cuenta lo que sus notas callaron y acusa al ejército. Pero el libro también carga con el racismo científico de la época: creía que la mezcla de razas debilitaba y que las «razas fuertes» iban a aplastar a las otras. Se puede ser valiente y estar equivocado. ¿Qué damos hoy por seguro que mañana va a dar vergüenza?" } }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
