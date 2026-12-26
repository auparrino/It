/*
 * Segunda historia por entregas del portugués: «Um bonde chamado Alegria»
 * (Nise da Silveira, 1921-2021).  Veinte episodios, semanas 8 a 26: en
 * presente hasta la 10, en pasado desde la 11.
 * Todo pasó: lo que va entre comillas o con raya es textual y está en las
 * fuentes (src); lo abreviado o traducido va sin comillas.  Las escenas que
 * solo conocemos por el relato de la propia Nise (la víbora, Luiza, el botón,
 * el tranvía) lo dicen en el texto o en la idea.  Donde las versiones no
 * coinciden (de quién fue la idea del taller, cuántos eran en la camada, si la
 * edad mínima de la facultad era 16 o 17) el texto no elige.
 * Formato y control: tools/lib/check_puntate.py pt
 */
(function (root) {
  "use strict";

  root.PUNTATE2_DATA = {
    title: "Um bonde chamado Alegria",
    titleEs: "Un tranvía llamado Alegría",
    emoji: "🚋",
    blurb: "Entre más de ciento cincuenta varones, una chica de Maceió entra a la Facultad de Medicina de Bahía. La esperan un hospicio, una cárcel, un botón y unas cajas de zapatos debajo de una cama.",
    names: "Nise Silveira Maceió Salvador Bahia Pirajá Silva Faustino Mário Paris Rio Janeiro Santa Teresa Manuel Bandeira Marx Praia Vermelha Luiza Getúlio Vargas União Feminina Frei Caneca Sala Elisa Berger Olga Benário Luís Carlos Prestes Graciliano Ramos Alagoas Caralâmpia Hamburgo Alemanha Hitler Alegria Norte Nordeste Spinoza Engenho Dentro Paulo Elejalde Almir Mavignier Adelina Carlos Raphael Emygdio Marinha Djanira Pedrosa Lúcio Egas Moniz Nobel Museu Imagens Inconsciente Suíça Carl Gustav Jung Fernando Diniz Abelardo Sultão Pertuis Planetário Deus Sertanejo Zurique Küsnacht Dafne Terra Casa Palmeiras Tijuca Europa Bienal Franco Basaglia Trieste Amarante Ferreira Gullar Brasil São Van Gogh Alfredo",
    src: [
      ["Felipe Magaldi, «Nise da Silveira», en Educadoras e educadores brasileiros (Editora UnB, 2024): infancia, Bahía, hospicio, cárcel, Jung", "https://livros.unb.br/index.php/portal/catalog/download/591/824/7704?inline=1"],
      ["Daniela Lima, blog da Boitempo / Vermelho, con citas de la biografía de Luiz Carlos Mello (la víbora, el «peignoir», la Sala 4, Lúcio)", "https://vermelho.org.br/2016/05/06/a-potencia-do-nao-nise-da-silveira-e-mary-wollstonecraft/"],
      ["Trayectoria de Nise da Silveira, Anpuh-Rio 2014: las fechas de la cárcel, Luiza y el botón", "http://www.encontro2014.rj.anpuh.org/resources/anais/28/1402087419_ARQUIVO_Artigo-NisedaSilveira.pdf"],
      ["Olga Savary, Sesc São Paulo: el encuentro en la cárcel, con la página de Memórias do Cárcere", "https://portal.sescsp.org.br/online/artigo/compartilhar/2958_LIBERADORA+DE+SONHOS"],
      ["Fundação Perseu Abramo: la protesta de los presos y la entrega de Olga y Elisa", "https://fpabramo.org.br/focusbrasil/2024/09/24/em-setembro-de-1936-olga-era-deportada-e-entregue-a-gestapo/"],
      ["Patrícia Costa, sobre la película, O Mosaico (Unespar), con la entrevista de Gullar: la sala de costura, Alfredo y la perra", "https://periodicos.unespar.edu.br/mosaico/article/download/7801/6980/39927"],
      ["Felipe Magaldi, «A psique ao encontro da matéria», História, Ciências, Saúde – Manguinhos (SciELO): el botón y la insulina, contados por Nise a Ferreira Gullar", "https://www.scielo.br/j/hcsm/a/fmGGw6CPfFhq9RbtxyHN87b/?lang=pt"],
      ["Glaucia Villas Bôas, «A estética da conversão: o ateliê do Engenho de Dentro», Tempo Social (SciELO)", "https://www.scielo.br/j/ts/a/TycDtQdLyYyJfWMy3hrFGSN/?lang=pt"],
      ["Jornal da Unicamp, 2012: Almir Mavignier cuenta el taller (Adelina, Carlos, Emygdio)", "https://www.unicamp.br/unicamp/sites/default/files/jornal/paginas/web_ju535pag6-7.pdf"],
      ["Eurípedes G. da Cruz Junior, tesis sobre el museo, Unirio: las muestras, Lúcio, Zúrich, los animales", "https://www.unirio.br/estudante/ppg-pmus/copy6_of_euripedes_gomes_cruz_junior.pdf"],
      ["Almada y Peres, Nise y los animales, Memorandum (UFMG): Caralâmpia, Sultão, el gato de terciopelo", "https://periodicos.ufmg.br/index.php/memorandum/article/view/54005/51995"],
      ["Glória Chan, sobre Emygdio de Barros, Arte & Ensaios (UFRJ)", "https://revistas.ufrj.br/index.php/ae/article/download/50812/27558/142848"],
      ["Museu de Imagens do Inconsciente: biografías de los artistas", "https://museuimagensdoinconsciente.org.br/en/?p=2632"],
      ["A Tarde Memória: la entrevista de 1993 (Jung en la muestra, «coleira nenhuma»)", "https://atarde.com.br/colunistas/atardememoria/nise-da-silveira-revolucionou-a-psiquiatria-usando-a-arte-1307299"],
      ["Agência Brasil / Brasil de Fato: Paulo Amarante, el cierre del hospital", "https://www.brasildefato.com.br/2025/02/15/ha-120-anos-nascia-nise-da-silveira-a-psiquiatra-rebelde/"],
      ["Nise no CCBB: textos de la muestra (la Bienal de 1981, Adelina, la Casa das Palmeiras)", "https://nisenoccbb.ccbb.com.br/?p=181"],
      ["Diário do Rio, 26 de octubre de 2026: cinco años sin internaciones", "https://diariodorio.com/saude/2026/10/26/instituto-nise-da-silveira-completa-5-anos-sem-internacoes-psiquiatricas.html"],
      ["Ley 10.216, del 6 de abril de 2001 (Câmara dos Deputados)", "https://www2.camara.leg.br/legin/fed/lei/2001/lei-10216-6-abril-2001-364458-publicacaooriginal-1-pl.html"]
    ],
    episodes: [
      { id: "pu-11", week: 8, level: "A1", emoji: "🐍", title: "O que há no vidro?",
        tema: "sociología", grammar: "preguntas (quem, por que, quantas); estar + gerundio; ir + infinitivo",
        text: "Salvador, 1921. O professor Pirajá da Silva está dando uma das primeiras aulas do ano. Na sala há mais de 150 homens e uma mulher.\n\n" +
          "Quem é ela? O nome dela é Nise da Silveira. Vem de Maceió, é pequena e magra. Quer ser médica, mas fica tonta com sangue. Quantos anos tem? Nos papéis, a idade mínima da Faculdade de Medicina. Na vida real, menos. Como é possível? «Em Maceió, tudo se arruma.»\n\n" +
          "De repente, a porta abre. O ajudante do professor está trazendo um vidro, e dentro do vidro há uma cobra. O professor pega o animal com uma pinça, olha para a turma e chama Nise.\n\n" +
          "Por que ela, e não um dos homens? O professor quer uma coisa simples: Nise vai segurar a cobra, com as mãos, na frente de todos.\n\n" +
          "Nise está olhando para a cobra. A turma inteira está esperando.",
        gloss: { magra: "flaca", tonta: "mareada", sangue: "sangre", arruma: "(tudo se arruma) todo se arregla", turma: "curso, camada",
                 repente: "(de repente) de golpe", trazendo: "trayendo", vidro: "frasco de vidrio", cobra: "víbora", mínima: "mínima", pega: "agarra", pinça: "pinza", segurar: "sostener", inteira: "entera" },
        questions: [
          ["¿Qué problema hay con la edad de Nise?", ["es mayor que la de sus compañeros", "no llega a la que pide la facultad", "pasa la edad máxima de la facultad"], "no llega a la que pide la facultad"],
          ["¿Qué trae el ayudante?", ["un frasco con una víbora", "una pinza para la clase", "los papeles de Nise"], "un frasco con una víbora"],
          ["¿Qué le pide el profesor a Nise?", ["que mire de cerca la víbora", "que agarre el frasco con una pinza", "que sostenga la víbora"], "que sostenga la víbora"]
        ],
        vf: [
          ["Nise fica tonta com sangue.", "verdadeiro"],
          ["Há outras mulheres na turma de Nise.", "falso", "Na sala há mais de 150 homens e uma mulher"],
          ["Pirajá da Silva tem filhas.", "não se diz"],
          ["A idade de Nise nos papéis não está certa.", "verdadeiro"],
          ["Os homens da turma têm medo da cobra.", "não se diz"]
        ],
        hunt: { label: "Tocá los gerundios (lo que está pasando)", targets: ["dando", "trazendo", "olhando", "esperando"] },
        guess: { q: "¿Qué hace Nise?", options: ["sale del aula sin decir nada", "estira los brazos y agarra la víbora", "le pide a un compañero que la agarre"], right: 1 },
        idea: { who: "Rosabeth Moss Kanter", title: "La única del grupo",
          text: "En 1977, esta socióloga estudió qué pasa cuando en un grupo casi todos son de una clase y hay una sola persona de la otra. A esa persona se la mira más, se la compara todo el tiempo y se la trata como representante de todos los suyos. Un varón torpe es un torpe; la única mujer torpe es «las mujeres». La escena de la víbora la contó Nise a su biógrafo, muchos años después." } },

      { id: "pu-12", week: 8, level: "A1", emoji: "🚢", title: "Um quarto de frente para o mar",
        tema: "historia", grammar: "ir + infinitivo; estar + gerundio; preguntas",
        prev: "Salvador, 1921: Nise, la única mujer entre más de ciento cincuenta alumnos, tiene enfrente una víbora y a todo el curso mirando.",
        text: "Nise estende os braços e segura a cobra. Fica firme.\n\n" +
          "Cinco anos depois, ela já é médica e volta para Maceió. Comprar uma casa? Não, diz sempre o pai, Faustino, professor e jornalista: depois da faculdade de Nise, a gente vai morar em Paris!\n\n" +
          "Mas em janeiro de 1927 o pai fica doente, e um mês depois morre. Quem vai pagar as contas agora? A família vende tudo, até os dois pianos da mãe. Ninguém viaja para Paris.\n\n" +
          "— Eu não fico aqui — diz Nise.\n\n" +
          "Ela e o primo Mário, também médico, pegam um navio para o Rio de Janeiro. Têm pouco dinheiro e nenhum trabalho. No Rio, Nise mora num quarto simples em Santa Teresa. Um vizinho é o poeta Manuel Bandeira; outro é um líder comunista. Ela está lendo tudo: medicina, poesia, Marx.\n\n" +
          "Em 1932, vai mudar de casa. O quarto novo fica de frente para o mar. Só há um detalhe: fica dentro de um hospício.",
        gloss: { estende: "estira", braços: "brazos", médica: "médica", doente: "enfermo", dinheiro: "plata, dinero", medicina: "medicina", poeta: "poeta", poesia: "poesía", cobra: "víbora", morre: "muere", pianos: "pianos", pegam: "toman", navio: "barco", lendo: "leyendo", mudar: "(mudar de casa) mudarse", hospício: "hospicio, manicomio", firme: "firme" },
        questions: [
          ["¿Qué plan tiene el padre?", ["mudarse todos a Río", "irse a vivir a París", "comprar una casa en Maceió"], "irse a vivir a París"],
          ["¿Por qué la familia vende los pianos?", ["porque se van a París", "porque se muere el padre", "porque enferma la madre"], "porque se muere el padre"],
          ["¿Qué tiene de raro el cuarto nuevo?", ["está dentro de un hospicio", "tiene de vecino a un poeta", "da a la casa de un comunista"], "está dentro de un hospicio"]
        ],
        vf: [
          ["Nise viaja para o Rio com Mário.", "verdadeiro"],
          ["A família vai morar em Paris.", "falso", "Ninguém viaja para Paris"],
          ["Manuel Bandeira escreve um poema para Nise.", "não se diz"],
          ["Nise fica em Maceió depois da morte do pai.", "falso", "— Eu não fico aqui — diz Nise.\n\nEla e o primo Mário, também médico, pegam um navio para o Rio de Janeiro."],
          ["O pai de Nise é médico.", "falso", "Faustino, professor e jornalista"]
        ],
        hunt: { label: "Tocá el futuro del habla: vai y el infinitivo que lo sigue", targets: ["vai", "morar", "pagar", "mudar"], neutral: ["comprar"] },
        guess: { q: "¿Qué va a descubrir Nise viviendo en el hospicio?", options: ["que los libros de psiquiatría se equivocan", "que los médicos cobran sin trabajar", "que su padre estuvo internado ahí"], right: 0 },
        idea: { who: "Virginia Woolf", title: "Plata y un cuarto propio",
          text: "En 1929, casi al mismo tiempo que Nise alquilaba su pieza en Río, Woolf publicó Un cuarto propio. La tesis es seca: para escribir, una mujer necesita dinero y una habitación con llave. No hablaba de talento, sino de condiciones. ¿Cuántas obras faltan en las bibliotecas porque nadie tuvo dónde ni con qué? Para pensar también hace falta una puerta, y poder cerrarla." } },

      { id: "pu-13", week: 9, level: "A2", emoji: "🚪", title: "De um lado para o outro",
        tema: "sociología", grammar: "preposiciones de lugar y movimiento (por + artículo: pelo, pela; até, para, em)",
        prev: "Nise sostiene la víbora, se recibe, pierde a su padre y se va a Río casi sin plata. En 1932 se muda a un cuarto frente al mar, adentro de un hospicio.",
        text: "O hospício fica na Praia Vermelha. No quarto de Nise há só uma mesa e uma cama. Ela vai a pé até o prédio da neurologia, mas também anda muito pelo hospício e conversa com as mulheres internadas.\n\n" +
          "Os livros de psiquiatria dizem que os doentes de esquizofrenia não têm sentimentos. Mas uma paciente, Luiza, vai todos os dias ao quarto de Nise e leva o café da manhã para ela. Por quê, se não sente nada?\n\n" +
          "Outra moça anda pelo corredor sem parar, de um lado para o outro. Nise chega perto e fala com ela. A moça não responde. Passa pela médica e continua.\n\n" +
          "Então vem uma funcionária da lavanderia com uma lista de roupas. Na lista, ela escreve uma palavra francesa: «peignoir».\n\n" +
          "A moça para. Fica ali, na frente do papel, e olha para aquela palavra.",
        gloss: { "esquizofrenia": "esquizofrenia", "psiquiatria": "psiquiatría", hospício: "hospicio, manicomio", internadas: "internadas", sentimentos: "sentimientos", moça: "chica", corredor: "pasillo",
                 funcionária: "empleada", lavanderia: "lavadero", palavra: "palabra", peignoir: "(francés) bata de casa" },
        questions: [
          ["¿Qué dicen los libros sobre esos enfermos?", ["que no paran de caminar", "que no hablan con nadie", "que no sienten nada"], "que no sienten nada"],
          ["¿Qué hace Luiza todos los días?", ["le lleva el desayuno", "la acompaña al otro edificio", "camina con ella por el pasillo"], "le lleva el desayuno"],
          ["¿Cuándo se detiene la chica del pasillo?", ["cuando ve una palabra escrita", "cuando Nise le habla de cerca", "cuando le piden la ropa sucia"], "cuando ve una palabra escrita"]
        ],
        vf: [
          ["Nise vai a pé até o prédio da neurologia.", "verdadeiro"],
          ["A moça do corredor responde a Nise.", "falso", "A moça não responde. Passa pela médica e continua"],
          ["Luiza vem de uma família rica.", "não se diz"],
          ["Nise fala com as doentes do hospício.", "verdadeiro"],
          ["O quarto de Nise tem poucos móveis.", "verdadeiro"]
        ],
        hunt: { label: "Tocá las contracciones de por + artículo", targets: ["pelo", "pela"] },
        guess: { q: "¿Qué hace la chica con la lista?", options: ["la rompe en pedazos", "corrige un error de francés", "escribe ahí su propio nombre"], right: 1 },
        idea: { who: "Erving Goffman", title: "Las instituciones totales",
          text: "En 1955, este sociólogo pasó un año en un hospital psiquiátrico de Washington, mirando la vida desde el lado de los internados. Llamó instituciones totales a los lugares donde se duerme, se come y se trabaja con la misma gente, encerrados y con todo reglamentado: hospicios, cárceles, cuarteles. Y vio algo incómodo: muchas conductas que parecían síntomas eran respuestas al encierro. Nise vivía ahí adentro más de veinte años antes." } },

      { id: "pu-14", week: 9, level: "A2", emoji: "📚", title: "Em cima da mesa",
        tema: "política", grammar: "verbos y preposiciones de movimiento (volta para, vai a, entra no, chega ao)",
        prev: "Nise vive en el hospicio y desconfía de los libros. Una chica que camina sin parar y no le contesta a nadie se detiene ante una palabra francesa en una lista de ropa.",
        text: "Há um erro na palavra, e a moça corrige esse erro. Ela sabe francês, e muito bem.\n\n" +
          "Nise volta para o quarto com uma ideia: o problema não está na moça. Está nos livros.\n\n" +
          "Em 1933, ela faz um concurso difícil e ganha o lugar: agora é psiquiatra do serviço público. Continua no hospício. Em cima da mesa há livros de medicina, de arte e também alguns de Marx.\n\n" +
          "Mas o país está mudando. Nise vai a poucas reuniões do Partido Comunista, mas é médica voluntária da União Feminina. Em julho de 1935, o governo de Getúlio Vargas fecha a União. Em novembro há uma revolta comunista, e a polícia procura inimigos em toda parte.\n\n" +
          "Março de 1936. Uma enfermeira entra no quarto de Nise e vê os livros em cima da mesa. Sai e vai falar com o diretor.\n\n" +
          "De noite, a polícia chega ao hospício.",
        gloss: { moça: "chica", palavra: "palabra", erro: "error", ideia: "idea", serviço: "servicio", medicina: "medicina", concurso: "concurso (examen para un cargo público)", hospício: "hospicio", mudando: "cambiando", revolta: "sublevación",
                 inimigos: "enemigos", enfermeira: "enfermera" },
        questions: [
          ["¿Qué piensa Nise después de lo de la palabra?", ["que el problema está en la palabra", "que el problema está en los libros", "que la chica ya no tiene problemas"], "que el problema está en los libros"],
          ["¿Qué ve la enfermera sobre la mesa?", ["unos papeles del Partido", "una carta de la Unión Femenina", "algunos libros de Marx"], "algunos libros de Marx"],
          ["¿A quién le avisa la enfermera?", ["a la policía", "al director", "al gobierno"], "al director"]
        ],
        vf: [
          ["A moça sabe francês.", "verdadeiro"],
          ["Em 1933, Nise perde o concurso.", "falso", "ela faz um concurso difícil e ganha o lugar"],
          ["A enfermeira também lê livros de Marx.", "não se diz"],
          ["Nise vai a todas as reuniões do Partido Comunista.", "falso", "Nise vai a poucas reuniões do Partido Comunista"],
          ["A moça do corredor vai embora do hospício.", "não se diz"]
        ],
        hunt: { label: "Tocá los verbos de movimiento", targets: ["volta", "vai", "entra", "sai", "chega"] },
        guess: { q: "¿Qué le espera a Nise?", options: ["pierde el puesto, pero sigue libre", "un barco que la saca del país", "más de un año presa, sin juicio"], right: 2 },
        idea: { who: "John Stuart Mill", title: "¿Quién pierde cuando se calla una idea?",
          text: "En Sobre la libertad (1859), Mill dio un argumento que no depende de que la idea prohibida sea buena. Si es cierta, la censura nos quita la posibilidad de salir de un error. Si es falsa, nos quita el choque que hace ver por qué lo verdadero es verdadero. En los dos casos, el que más pierde no es quien habla: son los que ya no van a poder escuchar." } },

      { id: "pu-15", week: 10, level: "A2", emoji: "🪟", title: "Sala 4",
        tema: "política", grammar: "posesivos (sua, seu, dela, dele) y demostrativos (naquela, desse, esse)",
        prev: "Una enfermera ve los libros de Marx en el cuarto de Nise y va a hablar con el director. Esa misma noche, en marzo de 1936, llega la policía.",
        text: "Nise está presa na Casa de Detenção, na rua Frei Caneca. Sua cela é a Sala 4, a sala das mulheres. Ninguém explica o seu crime. Não há juiz nem processo, só uma frase: suas ideias são «incompatíveis com a democracia».\n\n" +
          "Naquela sala, ela faz amigas. Elisa Berger é alemã; a polícia tortura o marido dela, e ele está perdendo a razão. Olga Benário, alemã e judia, está grávida. O companheiro dela, Luís Carlos Prestes, é o chefe da revolta.\n\n" +
          "Um dia, um preso de outro pavilhão sobe até uma janela, sem sapatos. É o escritor Graciliano Ramos, também de Alagoas. Do outro lado, vê uma mulher pálida e magra, de olhos enormes. Ela diz o seu nome:\n\n" +
          "— Nise da Silveira.\n\n" +
          "Os dois ficam com vergonha e quase não falam. Mas esse é o começo de uma amizade. Ele vai dar a ela um apelido: Caralâmpia.\n\n" +
          "Em setembro, a polícia entra na prisão. Vem buscar Olga.",
        gloss: { cela: "celda", juiz: "juez", processo: "(acá) causa judicial", razão: "(perdendo a razão) volviéndose loco",
                 judia: "judía", grávida: "embarazada", companheiro: "compañero, pareja", revolta: "sublevación", preso: "preso", pavilhão: "pabellón", amizade: "amistad", chefe: "jefe", democracia: "democracia", ideias: "ideas",
                 pálida: "pálida", magra: "flaca", vergonha: "vergüenza", apelido: "sobrenombre", prisão: "cárcel" },
        questions: [
          ["¿De qué acusan a Nise?", ["de ayudar a escapar a Olga", "de ideas contra la democracia", "de esconder a los rebeldes"], "de ideas contra la democracia"],
          ["¿Cómo es el primer encuentro con Graciliano?", ["largo, con charla sobre Alagoas", "con vergüenza, casi sin hablar", "corto, porque llega la policía"], "con vergüenza, casi sin hablar"],
          ["¿A quién viene a buscar la policía?", ["a Nise", "a Olga", "a Elisa"], "a Olga"]
        ],
        vf: [
          ["Olga está grávida.", "verdadeiro"],
          ["Há um juiz e um processo contra Nise.", "falso", "Não há juiz nem processo, só uma frase"],
          ["Graciliano escreve cartas para Olga.", "não se diz"],
          ["Elisa Berger também está grávida.", "não se diz"],
          ["Nise sabe falar alemão.", "não se diz"]
        ],
        hunt: { label: "Tocá los posesivos (sua, seu…, dela)", targets: ["sua", "seu", "suas", "dela"] },
        guess: { q: "¿Qué hacen los presos cuando vienen por Olga?", options: ["protestan, para que no se la lleven", "la esconden en la sala de los varones", "se quedan callados, por miedo"], right: 0 },
        idea: { who: "Franz Kafka", title: "Un proceso sin acusación",
          text: "El proceso, publicado en 1925, empieza con un hombre arrestado una mañana sin haber hecho nada malo. Nadie le dice de qué se lo acusa, y él termina ocupando su vida en defenderse de algo que no conoce. Ahí está el poder del sistema: no necesita probar nada. Cuando el poeta Ferreira Gullar le dijo que lo suyo había sido «una cosa kafkiana», Nise le dio la razón." } },

      { id: "pu-16", week: 10, level: "A2", emoji: "🗽", title: "Um bonde qualquer",
        tema: "política", grammar: "demostrativos (aquele, esse, este, nesse, isso) y posesivos",
        prev: "En la Sala 4, Nise se hace amiga de Olga Benário, de Elisa Berger y del escritor Graciliano Ramos. En septiembre de 1936 la policía entra a buscar a Olga, embarazada.",
        text: "Os presos protestam em todo o pavilhão. Não adianta. No dia 23 de setembro de 1936, Olga e Elisa estão num navio. Aquele navio vai para Hamburgo, na Alemanha de Hitler. A filha de Olga nasce numa prisão de lá. A mãe nunca volta.\n\n" +
          "Na Sala 4, Nise lê, estuda, espera. Em junho de 1937, depois de um ano e três meses, abrem a porta. Há um ministro novo, e muitos presos sem processo podem ir embora. Nise também.\n\n" +
          "Na rua, ela faz uma coisa estranha. Pega um bonde qualquer, desce, pega outro. Um dia vê um bonde com este nome: Alegria. «É nesse que eu vou», diz. O bairro é horrível, conta ela, mas isso não importa. Ela pode descer aqui ou ali, na sua hora. Ela mesma dá um nome para essa necessidade: «mania de liberdade».\n\n" +
          "Mas o seu lugar no hospital já não é dela. E a polícia ainda pode voltar.",
        gloss: { presos: "presos", protestam: "protestan", pavilhão: "pabellón", adianta: "(não adianta) no sirve de nada", navio: "barco", prisão: "cárcel", estranha: "rara", pega: "toma",
                 bonde: "tranvía", ministro: "ministro", processo: "(acá) causa judicial", necessidade: "necesidad", mania: "manía", embora: "(ir embora) irse" },
        questions: [
          ["¿A dónde llevan a Olga?", ["a otra cárcel de Río", "a una cárcel de Alemania", "a su casa, en Alemania"], "a una cárcel de Alemania"],
          ["¿Qué hace Nise cuando sale?", ["toma cualquier tranvía", "vuelve a su trabajo", "busca el barrio de su casa"], "toma cualquier tranvía"],
          ["¿Qué es la «manía de libertad»?", ["el miedo de volver a la cárcel", "las ganas de elegir a dónde ir", "el nombre de un tranvía"], "las ganas de elegir a dónde ir"]
        ],
        vf: [
          ["Nise sai da prisão em junho de 1937.", "verdadeiro"],
          ["Para Nise, o bairro Alegria é muito bonito.", "falso", "O bairro é horrível, conta ela, mas isso não importa"],
          ["Mário espera Nise na porta da prisão.", "não se diz"],
          ["Nise passa mais de um ano na prisão.", "verdadeiro"],
          ["Olga volta ao Brasil com a filha.", "falso", "A filha de Olga nasce numa prisão de lá. A mãe nunca volta."]
        ],
        hunt: { label: "Tocá los demostrativos (solos o contraídos)", targets: ["aquele", "este", "nesse", "isso", "essa"] },
        guess: { q: "¿Qué hace Nise para no volver a la cárcel?", options: ["se va a vivir a otro país", "le pide perdón al gobierno", "pasa años lejos y sin hacer ruido"], right: 2 },
        idea: { who: "Hannah Arendt", title: "El derecho a tener derechos",
          text: "Olga era alemana, judía y comunista: su país la perseguía y Brasil la entregó. Arendt, que también huyó del nazismo, pensó ese lugar imposible en 1951. Los derechos humanos se declaran para todos, pero en los hechos los garantiza un Estado; el que se queda sin ninguno que lo reconozca pierde algo anterior, el derecho a tener derechos. Olga fue asesinada en 1942. Su hija, Anita, sobrevivió." } },

      { id: "pu-17", week: 11, level: "A2", emoji: "✉️", title: "Sete anos",
        tema: "filosofía", grammar: "pretérito perfeito (saiu, foi, leu, soube, quis, trouxeram)",
        prev: "Se llevan a Olga a la Alemania nazi. Nise sale de la cárcel en 1937 con una «manía de libertad», sin trabajo y con miedo de que vuelvan a buscarla.",
        text: "Nise saiu do Rio. Foi com Mário para o Norte e para o Nordeste, não fez barulho e não trabalhou em nenhum hospital público. Teve um companheiro de viagem: Spinoza, um filósofo que também pagou caro pelas suas ideias. Ela leu, pensou, escreveu. Muito mais tarde, publicou sete cartas para ele.\n\n" +
          "Um dia, soube uma história do hospício. Luiza, a paciente do café da manhã, ouviu a notícia da prisão, procurou a enfermeira dos livros e bateu nela. E os livros de psiquiatria? Para eles, Luiza não sente nada.\n\n" +
          "Em 17 de abril de 1944, Nise voltou ao serviço público. O novo hospital fica no bairro do Engenho de Dentro, longe do mar, e tem mais de mil pacientes.\n\n" +
          "Um colega quis mostrar para ela os tratamentos modernos. Pararam na frente de uma cama. O médico apertou um botão, e o homem entrou em convulsão.\n\n" +
          "Depois trouxeram outro paciente. O médico olhou para Nise e mostrou o botão.",
        gloss: { barulho: "ruido", companheiro: "compañero", hospício: "hospicio", prisão: "(acá) detención", enfermeira: "enfermera", bateu: "(bateu nela) le pegó",
                 apertou: "apretó", botão: "botón", filósofo: "filósofo", notícia: "noticia", colega: "colega", tratamentos: "tratamientos", ideias: "ideas", soube: "se enteró de" },
        questions: [
          ["¿Quién acompaña a Nise en esos años, en los libros?", ["Spinoza", "Marx", "Graciliano"], "Spinoza"],
          ["¿Qué hizo Luiza cuando se enteró de lo de Nise?", ["le pegó a la enfermera", "le pidió ayuda a la enfermera", "le escribió una carta a Nise"], "le pegó a la enfermera"],
          ["¿Qué le muestra el colega a Nise?", ["un botón para pedir ayuda", "una sala de enfermos graves", "un tratamiento con descargas"], "un tratamiento con descargas"]
        ],
        vf: [
          ["Nise voltou ao serviço público em 1944.", "verdadeiro"],
          ["Nesses anos, Nise trabalhou num hospital público do Norte.", "falso", "não trabalhou em nenhum hospital público"],
          ["Luiza saiu do hospício em 1937.", "não se diz"],
          ["O hospital novo não fica perto do mar.", "verdadeiro"],
          ["Mário também voltou ao serviço público.", "não se diz"]
        ],
        hunt: { label: "Tocá los perfeitos irregulares (de ir, fazer, ter, saber, querer, trazer)", targets: ["foi", "fez", "teve", "soube", "quis", "trouxeram"] },
        guess: { q: "¿Qué hace Nise?", options: ["aprieta el botón y después se arrepiente", "se niega a apretar el botón", "pide unos días para estudiar el aparato"], right: 1 },
        idea: { who: "Baruch Spinoza", title: "La alegría es una fuerza",
          text: "A los 23 años, en 1656, la comunidad judeoportuguesa de Ámsterdam expulsó a Spinoza por sus ideas. En la Ética propuso estudiar los afectos como quien estudia líneas y figuras. La alegría es lo que sentimos cuando crece nuestra capacidad de hacer; la tristeza, cuando se achica. Nise lo leyó toda la vida. En un hospital, esa idea se vuelve una pregunta concreta: ¿este tratamiento le agranda la vida a alguien, o se la achica?" } },

      { id: "pu-18", week: 11, level: "A2", emoji: "🔘", title: "Duas palavras",
        tema: "sociología", grammar: "pretérito perfeito (contou, começou, acordou, abriu, disse, deu, fez)",
        prev: "Tras siete años lejos, Nise vuelve en 1944 a un hospital enorme de Río. Un colega le enseña el electrochoque: él aprieta el botón una vez y después se lo señala a ella.",
        text: "— Não aperto!\n\n" +
          "Duas palavras. Muitos anos depois, Nise contou essa cena e disse que ali começou a rebelde.\n\n" +
          "Um dia, contou também, ela mesma aplicou insulina numa paciente, e a mulher não acordou. Nise deu glicose para ela, uma vez, outra vez. Finalmente, a mulher acordou. «Nunca mais», disse Nise.\n\n" +
          "O que faz um hospital com uma médica que diz não? Só um setor não usa essas técnicas: a terapia ocupacional. O diretor, Paulo Elejalde, mandou Nise para lá. Nenhum médico trabalhou ali antes dela. A «terapia» sempre foi varrer o chão e limpar os banheiros.\n\n" +
          "Nise aceitou. Abriu uma sala de costura, depois outras. Os pacientes trabalharam com linhas e tecidos, e fizeram coisas bonitas. Em 1946, houve uma pequena festa para vender os bordados.\n\n" +
          "Nesse dia, um funcionário de 21 anos entrou na sala. Olhou os bordados e foi falar com a doutora. Fez só uma pergunta. Essa pergunta mudou o hospital.",
        gloss: { aperto: "aprieto", palavras: "palabras", cena: "escena", rebelde: "rebelde", insulina: "insulina (se usaba para provocar un coma)", aplicou: "aplicó", glicose: "glucosa", setor: "sector", técnicas: "técnicas",
                 terapia: "terapia", varrer: "barrer", chão: "piso", tecidos: "telas", linhas: "hilos", bordados: "bordados", funcionário: "empleado", mandou: "mandó" },
        questions: [
          ["¿Por qué Nise dejó de usar la insulina?", ["porque una paciente no despertaba", "porque una paciente se murió", "porque el director se la prohibió"], "porque una paciente no despertaba"],
          ["¿Qué era hasta entonces la terapia ocupacional?", ["coser y vender bordados", "barrer y limpiar baños", "pintar y mostrar cuadros"], "barrer y limpiar baños"],
          ["¿Dónde se acerca el empleado a Nise?", ["en la oficina del director", "en la fiesta de los bordados", "en la puerta del hospital"], "en la fiesta de los bordados"]
        ],
        vf: [
          ["Nise aceitou o trabalho na terapia ocupacional.", "verdadeiro"],
          ["Nise apertou o botão uma vez.", "falso", "— Não aperto!"],
          ["O funcionário comprou um bordado.", "não se diz"],
          ["Muitos médicos trabalharam na terapia ocupacional antes de Nise.", "falso", "Nenhum médico trabalhou ali antes dela"],
          ["A paciente da insulina morreu.", "falso", "Finalmente, a mulher acordou"]
        ],
        hunt: { label: "Tocá los perfeitos regulares de una sola persona (-ou, -eu, -iu)", targets: ["contou", "começou", "aplicou", "acordou", "mandou", "trabalhou", "aceitou", "abriu", "entrou", "olhou", "mudou"], neutral: ["disse", "deu", "quis", "foi", "fizeram", "fez", "trabalharam", "houve"] },
        guess: { q: "¿Qué le pregunta el empleado?", options: ["si puede pasarse a la sala de costura", "si no quiere abrir un taller de pintura", "si los bordados se venden afuera"], right: 1 },
        idea: { who: "Stanley Milgram", title: "El otro botón",
          text: "En 1961, en Yale, Milgram le pidió a gente común que diera descargas cada vez más fuertes a un desconocido. Las descargas eran falsas, pero ellos no lo sabían: con un hombre de guardapolvo al lado, casi dos de cada tres llegaron al final. Hizo también otra versión, con dos compañeros que se negaban a seguir. Ahí obedeció hasta el final uno de cada diez. Un «no» dicho en voz alta contagia." } },

      { id: "pu-19", week: 12, level: "A2", emoji: "🖌️", title: "Embaixo da cama",
        tema: "filosofía", grammar: "imperativo (ensine, não corrija, espere) y reflexivos (se chama, se apresentou)",
        prev: "Nise se niega a apretar el botón y la mandan al sector donde no trabaja ningún médico. Ahí abre talleres de costura, y en 1946 un empleado de 21 años le hace una pregunta.",
        text: "O rapaz se chama Almir Mavignier, e a pergunta foi esta: a senhora não quer um ateliê de pintura?\n\n" +
          "Ela quis. Almir trabalha no hospital de dia e estuda pintura de noite. Ele contou a história assim; Nise contou que a ideia foi dela. Ficaram amigos.\n\n" +
          "O ateliê abriu em 9 de setembro de 1946. As regras são simples: ensine a usar as tintas, mas não corrija. Não dê modelos. Não mostre revistas de arte. Espere.\n\n" +
          "E os pintores? Almir procurou nas enfermarias. Adelina faz bonecas: ele se apresentou de chapéu, num dia de chuva, e ela riu muito. Carlos tem desenhos em caixas de sapatos, embaixo da cama. Raphael desenha nas paredes.\n\n" +
          "E há Emygdio, operário da Marinha, internado pela primeira vez em 1924. Quase não fala. Agora está na oficina ao lado, mas olha para o ateliê com o canto do olho. Almir percebeu.\n\n" +
          "Um dia, Almir deu tintas para ele. Emygdio, que nunca pintou na vida, aceitou.",
        gloss: { ateliê: "taller de artista", rapaz: "muchacho", ensine: "enseñe", tintas: "pinturas (los colores)", modelos: "modelos", mostre: "muestre", revistas: "revistas", espere: "espere",
                 regras: "reglas", enfermarias: "salas del hospital", chapéu: "sombrero", riu: "se rio", bonecas: "muñecas", caixas: "cajas", embaixo: "debajo", paredes: "paredes", operário: "obrero", oficina: "taller (de oficio)", percebeu: "se dio cuenta de", canto: "(o canto do olho) el rabillo del ojo", internado: "internado", aceitou: "aceptó" },
        questions: [
          ["¿De quién fue la idea del taller?", ["cada uno dice que fue suya", "Nise dice que fue de Almir", "Almir dice que fue de Nise"], "cada uno dice que fue suya"],
          ["¿Qué tiene que hacer el que enseña?", ["mostrar modelos, sin pinturas", "mostrar la técnica y no corregir", "corregir sin mostrar la técnica"], "mostrar la técnica y no corregir"],
          ["¿Qué guarda Carlos debajo de la cama?", ["unas cajas con muñecas", "unos zapatos viejos", "unas cajas con dibujos"], "unas cajas con dibujos"]
        ],
        vf: [
          ["Almir estuda pintura de noite.", "verdadeiro"],
          ["No ateliê, os pacientes copiam revistas de arte.", "falso", "Não dê modelos. Não mostre revistas de arte"],
          ["Almir vende os quadros dele no hospital.", "não se diz"],
          ["Nise e Almir ficaram amigos.", "verdadeiro"],
          ["Emygdio fala muito pouco.", "verdadeiro"]
        ],
        hunt: { label: "Tocá los imperativos (las reglas del taller)", targets: ["ensine", "corrija", "dê", "mostre", "espere"] },
        guess: { q: "¿Qué pasa cuando Emygdio agarra el pincel?", options: ["lo deja y vuelve a su taller", "copia de memoria cuadros famosos", "pinta como un maestro desde el principio"], right: 2 },
        idea: { who: "Jacques Rancière", title: "El maestro que no explica",
          text: "En 1818, el francés Joseph Jacotot tuvo que dar clase a estudiantes que hablaban flamenco, lengua que él no sabía. Les dio un libro bilingüe y los dejó solos: aprendieron. Rancière contó esa historia en El maestro ignorante (1987) para defender una idea política: el que explica siempre supone que el otro no puede. Enseñar sería lo contrario, partir de que todos pueden y sostener las ganas de seguir." } },

      { id: "pu-20", week: 12, level: "A2", emoji: "🗿", title: "Nove artistas",
        tema: "filosofía", grammar: "pretérito perfeito y presente; reflexivos (se levantou)",
        prev: "Almir y Nise abren un taller donde nadie corrige a nadie. Emygdio, un obrero que entró por primera vez a un hospicio en 1924, recibe unos colores por primera vez.",
        text: "Emygdio pintou, e já nos primeiros quadros Almir viu um grande pintor. Um Van Gogh, disse depois.\n\n" +
          "Em fevereiro de 1947, os quadros viajaram para uma sala no centro do Rio. Alguns jornais fizeram piadas. Almir viu um homem agachado na frente de um desenho de Raphael. O homem se levantou e se apresentou: Mário Pedrosa, crítico de arte. Quis conhecer o ateliê naquela hora. Outro crítico escreveu que, sem razão, não há arte. Pedrosa respondeu: um diploma não faz um artista.\n\n" +
          "Um dia, a artista Djanira elogiou um quadro de Emygdio. Ele respondeu:\n\n" +
          "— Não sou pintor, sou um operário.\n\n" +
          "Em outubro de 1949, as obras de nove artistas do Engenho de Dentro chegaram ao Museu de Arte Moderna de São Paulo. Um deles é Lúcio. Ele faz guerreiros, que lutam contra as forças do mal.\n\n" +
          "Na mesma época, um médico e a família de Lúcio decidiram uma coisa: uma operação no cérebro. Nise protestou:\n\n" +
          "— Vocês vão decapitar um artista!",
        gloss: { ateliê: "taller de artista", elogiou: "elogió", operário: "obrero", piadas: "chistes", agachado: "agachado", razão: "razón", diploma: "diploma", guerreiros: "guerreros", lutam: "pelean", forças: "fuerzas",
                 mal: "(o mal) el mal", mesma: "misma", época: "época", quadros: "cuadros", quadro: "cuadro", obras: "obras", protestou: "protestó", decapitar: "decapitar" },
        questions: [
          ["¿Qué contesta Emygdio al elogio?", ["que es un gran pintor", "que ese cuadro no es suyo", "que es un obrero"], "que es un obrero"],
          ["¿Qué sostiene Pedrosa?", ["que un diploma no hace a un artista", "que sin razón no puede haber arte", "que Emygdio pinta como Van Gogh"], "que un diploma no hace a un artista"],
          ["¿Quién decide la operación de Lúcio?", ["su familia y un médico", "Nise y otro médico", "el propio Lúcio y su familia"], "su familia y un médico"]
        ],
        vf: [
          ["Lúcio é um dos nove artistas.", "verdadeiro"],
          ["Todos os críticos gostaram dos quadros em 1947.", "falso", "Outro crítico escreveu que, sem razão, não há arte"],
          ["Lúcio quis a operação.", "não se diz"],
          ["Em 1949 as obras foram para um museu do Rio.", "falso", "chegaram ao Museu de Arte Moderna de São Paulo"],
          ["Djanira comprou o quadro de Emygdio.", "não se diz"]
        ],
        hunt: { label: "Tocá los perfeitos irregulares (de fazer, ver, querer)", targets: ["fizeram", "viu", "quis"] },
        guess: { q: "¿Qué pasa con la operación?", options: ["la suspenden por el escándalo", "la hacen, y Lúcio ya no esculpe igual", "Lúcio se escapa antes de la fecha"], right: 1 },
        idea: { who: "Mário Pedrosa", title: "El arte, una necesidad vital",
          text: "Pedrosa cerró la muestra de 1947 con una conferencia titulada «Arte, necesidad vital». Sostuvo que crear no es el privilegio de un gremio con diploma: es una capacidad de cualquier ser humano, sano o enfermo, alfabetizado o no. La escuela puede afinarla, no darla. Sus rivales contestaban que sin intención ni control no hay obra. La pelea sigue, y llega hasta hoy: ¿el arte está en la cabeza del autor o en lo que hizo?" } },

      { id: "pu-21", week: 13, level: "A2", emoji: "⭕", title: "Antes e depois",
        tema: "sociología", grammar: "repaso: pretérito perfeito, demostrativos, preposiciones",
        prev: "Los nueve artistas del hospital entran al Museo de Arte Moderno de San Pablo. En esos mismos días deciden operarle el cerebro a uno de ellos, Lúcio, y Nise protesta.",
        text: "Ninguém ouviu Nise. A operação se chama lobotomia: corta fibras do cérebro. Naquele mesmo ano de 1949, o inventor dela, o português Egas Moniz, ganhou o Prêmio Nobel.\n\n" +
          "Lúcio voltou ao ateliê e pegou o material de sempre. Mas os guerreiros não voltaram. As mãos fizeram só umas figuras pobres, quase sem forma. Nise guardou tudo, o antes e o depois. Em 1955, publicou as fotos numa revista médica, umas ao lado das outras.\n\n" +
          "E as obras dos outros? Já são milhares. Em 20 de maio de 1952, ela abriu um museu dentro do hospital: o Museu de Imagens do Inconsciente. Nada se vende, nada se joga fora.\n\n" +
          "Nise colocou os quadros em ordem, por autor e por data. Então viu uma coisa estranha. Pessoas diferentes, que quase não falam, pintaram a mesma forma: um círculo. Outro círculo. Dezenas de círculos. Quem ensinou isso para elas? Ninguém.",
        gloss: { lobotomia: "lobotomía", fibras: "fibras", ateliê: "taller de artista", obras: "obras", quadros: "cuadros", autor: "autor", pegou: "agarró", guerreiros: "guerreros", guardou: "guardó",
                 milhares: "miles", ordem: "orden", joga: "(se joga fora) se tira", estranha: "rara", círculo: "círculo", dezenas: "decenas" },
        questions: [
          ["¿Qué cambió en las figuras de Lúcio?", ["siguieron siendo guerreros", "quedaron pobres, sin forma", "se volvieron todas círculos"], "quedaron pobres, sin forma"],
          ["¿Qué publicó Nise en 1955?", ["fotos de la operación", "una lista de los cuadros", "fotos del antes y el después"], "fotos del antes y el después"],
          ["¿Qué forma se repite en los cuadros?", ["el círculo", "el cerebro", "el guerrero"], "el círculo"]
        ],
        vf: [
          ["O museu abriu dentro do hospital.", "verdadeiro"],
          ["O museu vende os quadros dos pacientes.", "falso", "Nada se vende, nada se joga fora"],
          ["Egas Moniz visitou o museu.", "não se diz"],
          ["Lúcio voltou para a casa da família.", "não se diz"],
          ["A revista médica é de São Paulo.", "não se diz"]
        ],
        hunt: { label: "Tocá los perfeitos en -ou", targets: ["ganhou", "voltou", "pegou", "guardou", "publicou", "colocou", "ensinou"], neutral: ["ouviu", "voltaram", "abriu", "viu", "pintaram", "fizeram"] },
        guess: { q: "¿Qué hace Nise con el misterio de los círculos?", options: ["se los muestra a Egas Moniz", "le escribe a un psiquiatra famoso, en Suiza", "les pide que pinten otra cosa"], right: 1 },
        idea: { who: "Ludwik Fleck", title: "Lo que un grupo no puede ver",
          text: "En 1935, este médico polaco sostuvo que un hecho científico no se descubre a solas: lo ve un colectivo entrenado para ver de cierta manera. Ese «estilo de pensamiento» permite notar unas cosas y vuelve invisibles otras. Muchos psiquiatras miraban a un operado y veían a un paciente tranquilo. Nise, que puso las esculturas una al lado de la otra, vio lo que faltaba. Todos miraban al mismo hombre." } },

      { id: "pu-22", week: 14, level: "A2", emoji: "📮", title: "Uma carta para a Suíça",
        tema: "filosofía", grammar: "verbos con preposición (pensar em, gostar de, sonhar com, acreditar em, precisar de)",
        prev: "Operan a Lúcio, y sus guerreros no vuelven. Nise abre un museo adentro del hospital y, al ordenar los cuadros, encuentra la misma forma en autores que ni se hablan: el círculo.",
        text: "Aquela pergunta não saiu mais da cabeça de Nise.\n\n" +
          "Os psiquiatras daquele tempo concordam numa coisa: na esquizofrenia, a pessoa se quebra em pedaços. Mas o círculo é o contrário de um pedaço. É uma forma inteira, com um centro. Por que alguém que está em pedaços pinta uma coisa assim?\n\n" +
          "Um dos que pintam círculos é Fernando Diniz. A mãe dele foi costureira em casas de gente rica, e o menino, sempre o primeiro da classe, sonhou com a engenharia. A vida não deixou. Em 1949, ele chegou ao ateliê de cabeça baixa e quase sem voz. Quando alguém gosta de um quadro, Fernando não acredita. Responde: «Não sou eu, são as tintas».\n\n" +
          "Nise não gostou das explicações de sempre. Procurou nos livros e encontrou imagens parecidas na obra de um psiquiatra suíço, Carl Gustav Jung. Ele chama esses círculos de «mandalas» e diz que aparecem em religiões muito distantes.\n\n" +
          "Ela precisou da opinião dele. Em 1954, colocou num envelope as fotos dos quadros e uma carta com a sua pergunta: são mandalas? «Foi um dos atos mais ousados da minha vida», contou.\n\n" +
          "Jung tem quase oitenta anos e é famoso no mundo inteiro. Nise trabalha num hospital pobre, num subúrbio do Rio. Alguém vai pensar numa resposta?\n\n" +
          "Um mês depois, chegou uma carta da Suíça.",
        gloss: { esquizofrenia: "esquizofrenia", concordam: "están de acuerdo", psiquiatra: "psiquiatra", quadro: "cuadro", círculo: "círculo", rica: "rica", quebra: "(se quebra) se rompe", pedaço: "pedazo", costureira: "modista", classe: "clase", engenharia: "ingeniería", deixou: "(não deixou) no lo permitió",
                 ateliê: "taller de artista", tintas: "pinturas (los colores)", suíço: "suizo", mandalas: "mandalas (círculos sagrados)", envelope: "sobre", subúrbio: "suburbio", resposta: "respuesta", inteira: "entera", opinião: "opinión", atos: "actos", ousados: "atrevidos" },
        questions: [
          ["¿Por qué son raros los círculos?", ["porque están rotos en pedazos", "porque los pinta una sola persona", "porque son formas enteras"], "porque son formas enteras"],
          ["¿Con qué soñaba Fernando?", ["con la pintura", "con las casas de los ricos", "con la ingeniería"], "con la ingeniería"],
          ["¿Qué manda Nise a Suiza?", ["un cuadro y una respuesta", "unas pinturas y un libro", "unas fotos y una pregunta"], "unas fotos y una pregunta"]
        ],
        vf: [
          ["A mãe de Fernando foi costureira.", "verdadeiro"],
          ["Fernando fala muito bem dos próprios quadros.", "falso", "Quando alguém gosta de um quadro, Fernando não acredita. Responde: «Não sou eu, são as tintas»."],
          ["Nise falou da carta com Fernando.", "não se diz"],
          ["Fernando foi um bom aluno.", "verdadeiro"],
          ["Jung respondeu um ano depois.", "falso", "Um mês depois, chegou uma carta da Suíça"]
        ],
        hunt: { label: "Tocá los verbos que piden preposición (gostar de, sonhar com, acreditar em, pensar em, precisar de)", targets: ["gosta", "sonhou", "acredita", "gostou", "precisou", "pensar"] },
        guess: { q: "¿Qué dice la carta?", options: ["que sí, y que ahí trabaja una fuerza que ordena", "que no, que son dibujos sin ningún sentido", "que Jung está enfermo y no puede contestar"], right: 0 },
        idea: { who: "Carl Gustav Jung", title: "El dibujo que se defiende",
          text: "Jung pensaba que, además de lo que cada uno vivió, hay un fondo común a toda la especie: el inconsciente colectivo. De ahí saldrían imágenes parecidas en culturas que no se conocieron. El mandala sería una de ellas, y aparecería justo cuando la mente está en desorden, para compensar. Es una hipótesis muy discutida: no hay modo fácil de ponerla a prueba. Pero cambió la pregunta, de «¿qué le falta?» a «¿qué está intentando?»." } },

      { id: "pu-23", week: 15, level: "A2", emoji: "💋", title: "Bom dia, Adelina",
        tema: "sociología", grammar: "pretérito imperfeito (costumbre, descripción) frente a perfeito",
        prev: "Nise le manda a Jung, que no la conoce, las fotos de los círculos que pintan Fernando y otros pacientes. Un mes después llega la respuesta de Jung.",
        text: "A carta dizia que sim: eram mandalas. Quando a mente está em desordem, explicava Jung, alguma coisa dentro dela procura um centro. Os círculos não eram a doença. Eram a defesa.\n\n" +
          "Nise também sabia esperar. Adelina Gomes era filha de camponeses, estava no hospital desde 1937 e não falava com ninguém. Nise passava por ela no corredor e dizia sempre a mesma coisa:\n\n" +
          "— Bom dia, Adelina.\n\n" +
          "Ela nunca respondia. Os anos passaram. Uma manhã, Nise disse bom dia e continuou andando. Uma assistente veio correndo: enquanto a doutora ia embora, Adelina mandou um beijo! Nise queria voltar, mas não voltou. No outro dia, não disse nada. Só ofereceu o rosto. E Adelina deu um beijo nela.\n\n" +
          "Em 1955, apareceu no hospital uma cachorrinha abandonada. Um paciente, Alfredo, começou a cuidar dela, e Nise viu que ele também melhorava. Abelardo, um antigo boxeador que dava medo em todos, fez para ela uma casinha de madeira. A cachorra tinha um nome de princesa: Caralâmpia, o velho apelido de Nise na prisão.\n\n" +
          "Logo vieram outros cães, e também gatos. Nise os chamava de «coterapeutas». Mas havia gente no hospital que não queria bichos ali. Reclamavam, expulsavam os animais. E um dia alguém usou veneno.",
        gloss: { desordem: "desorden", mente: "mente", doença: "enfermedad", defesa: "defensa", círculos: "círculos", melhorava: "mejoraba", medo: "miedo", mandalas: "mandalas (círculos sagrados)", camponeses: "campesinos", corredor: "pasillo", embora: "(ia embora) se iba", rosto: "cara", beijo: "beso",
                 cachorrinha: "perrita", abandonada: "abandonada", madeira: "madera", apelido: "sobrenombre", prisão: "cárcel", cães: "perros", bichos: "animales, bichos", reclamavam: "se quejaban", expulsavam: "echaban", veneno: "veneno", coterapeutas: "coterapeutas" },
        questions: [
          ["Para Jung, ¿qué son los círculos?", ["un síntoma de la enfermedad", "una copia de sus libros", "una defensa de la mente"], "una defensa de la mente"],
          ["¿Qué hizo Nise después del beso que tiró Adelina?", ["al otro día le ofreció la cara", "al otro día le dio un beso", "volvió corriendo a abrazarla"], "al otro día le ofreció la cara"],
          ["¿De dónde sale el nombre de la perra?", ["del sobrenombre de Adelina", "de una princesa de cuento", "del sobrenombre de Nise"], "del sobrenombre de Nise"]
        ],
        vf: [
          ["Abelardo fez uma casa para a cachorra.", "verdadeiro"],
          ["Adelina sempre respondia ao bom dia de Nise.", "falso", "Ela nunca respondia"],
          ["O diretor gostava de gatos.", "não se diz"],
          ["Todos no hospital gostavam dos animais.", "falso", "havia gente no hospital que não queria bichos ali"],
          ["Adelina também cuidava de um gato.", "não se diz"]
        ],
        hunt: { label: "Tocá los verbos en imperfeito", targets: ["dizia", "eram", "explicava", "sabia", "era", "estava", "falava", "passava", "respondia", "ia", "queria", "melhorava", "dava", "tinha", "chamava", "havia", "reclamavam", "expulsavam"] },
        guess: { q: "¿A quién golpea más ese veneno?", options: ["a Abelardo, el de la casita de madera", "a Fernando, el que soñaba con la ingeniería", "a Carlos, el de las cajas de zapatos"], right: 2 },
        idea: { who: "Axel Honneth", title: "Existir para alguien",
          text: "En La lucha por el reconocimiento (1992), este filósofo alemán propuso que nadie llega a tener confianza en sí mismo solo. Hacen falta tres cosas que dan los otros: afecto, derechos y estima por lo que uno aporta. Cuando faltan, no es una pena privada: es una injusticia. Un hospicio podía quitar las tres de un golpe. Un «buen día» repetido durante años, sin exigir respuesta, empezaba a devolver la primera." } },

      { id: "pu-24", week: 16, level: "A2", emoji: "🐕", title: "Nonai",
        tema: "filosofía", grammar: "pronombres objeto (o, a, lhe, -lo)",
        prev: "Jung contesta: los círculos son una defensa de la mente. En el hospital hay ahora perros y gatos «coterapeutas», y alguien que no los quiere usa veneno.",
        text: "O cão morto se chamava Sultão. Era o grande amigo de Carlos Pertuis.\n\n" +
          "Carlos tinha uma história incrível. Trabalhava numa fábrica de sapatos. Uma manhã de 1939, o sol bateu num espelho pequeno do quarto dele, e Carlos viu ali o universo inteiro: o «Planetário de Deus». Gritou, chamou a família para vê-lo. Nesse mesmo dia o levaram para o hospício.\n\n" +
          "No ateliê, ele pintava o dia inteiro. Também falava muito, mas com palavras inventadas, e quase ninguém o entendia. Com Sultão era diferente. Carlos o penteava, lhe dava comida e banho. Um dia, uma monitora o ouviu falar com o cão, com toda a clareza:\n\n" +
          "— Você é muito bonito e valente. Tens uma orelhinha cortada, isto é prova de bravura, eu também sou valente, sou «nonai».\n\n" +
          "Nonai! Ninguém sabia o que essa palavra queria dizer. O cão ajudou a traduzi-la: valente.\n\n" +
          "Quando mataram Sultão, Carlos se fechou outra vez. Num livro, Nise perguntou que confiança ele ainda podia ter nas pessoas. Tempo depois veio outro cão, Sertanejo, que machucou uma pata. Carlos procurou a doutora e lhe pediu dinheiro emprestado, com frases claras. Comprou os remédios, lhe devolveu o troco certo e fez o curativo.\n\n" +
          "Mas isso foi mais tarde. Em 1957, o instituto de Jung convidou Nise para estudar em Zurique, e ela viajou com pinturas e esculturas. Jung ia recebê-la em casa, e tinha uma pergunta para ela. Nise não ia saber respondê-la.",
        gloss: { cão: "perro", morto: "muerto", bateu: "(bateu num espelho) dio en un espejo", espelho: "espejo", levaram: "llevaron", hospício: "hospicio", ateliê: "taller de artista", penteava: "peinaba", monitora: "monitora, encargada", clareza: "claridad", orelhinha: "orejita", bravura: "valentía", confiança: "confianza", instituto: "instituto", convidou: "invitó", prova: "prueba", devolveu: "devolvió", nonai: "palabra inventada por Carlos", machucou: "se lastimó", pata: "pata", emprestado: "prestado", troco: "vuelto",
                 curativo: "vendaje", "recebê-la": "recibirla", "respondê-la": "responderla", tens: "tenés", palavras: "palabras" },
        questions: [
          ["¿Qué significa «nonai»?", ["bonito", "universo", "valiente"], "valiente"],
          ["¿Qué le pasó a Carlos cuando mataron a Sultão?", ["se fue del hospital", "se encerró en sí mismo", "habló con claridad"], "se encerró en sí mismo"],
          ["¿Para qué le pide plata a Nise?", ["para curar a Sertanejo", "para comprar pinturas", "para enterrar a Sultão"], "para curar a Sertanejo"]
        ],
        vf: [
          ["Carlos trabalhava numa fábrica de sapatos.", "verdadeiro"],
          ["Carlos não devolveu o troco a Nise.", "falso", "lhe devolveu o troco certo"],
          ["A família visitava Carlos aos domingos.", "não se diz"],
          ["Os outros quase não entendiam Carlos.", "verdadeiro"],
          ["Carlos foi para o hospício em 1939.", "verdadeiro"]
        ],
        hunt: { label: "Tocá los verbos que llevan el pronombre pegado con guion", targets: ["vê-lo", "traduzi-la", "recebê-la", "respondê-la"] },
        guess: { q: "¿Qué le pregunta Jung a Nise?", options: ["si estudia mitología", "si cree en Dios", "si ella también pinta"], right: 0 },
        idea: { who: "Ludwig Wittgenstein", title: "¿Qué hace que una palabra signifique?",
          text: "En las Investigaciones filosóficas (1953), Wittgenstein propuso no buscar el significado en la cabeza del que habla: en general, el significado de una palabra es su uso. Una lengua que por principio solo uno pudiera entender ni siquiera sería una lengua. «Nonai» parecía un ruido hasta que alguien la escuchó en una situación, con un perro valiente enfrente. No hizo falta un diccionario: hizo falta alguien que prestara atención." } },

      { id: "pu-25", week: 17, level: "B1", emoji: "🏔️", title: "A casa junto ao lago",
        tema: "historia", grammar: "futuro do presente (entenderá, estudará, chegarão, dirá)",
        prev: "Carlos se cierra cuando le matan el perro, y más tarde habla claro para curar a otro. En 1957 invitan a Nise a Zúrich: Jung la espera en su casa con una pregunta.",
        text: "Küsnacht, perto de Zurique, 14 de junho de 1957. O escritório de Jung tinha uma janela larga, com vista para o lago. Nise sentou na frente dele e falou das suas dificuldades: ela estudava sozinha, sem mestre. O velho a ouvia com muita atenção. De repente, perguntou:\n\n" +
          "— Você estuda mitologia?\n\n" +
          "Não, ela não estudava mitologia. Na faculdade, ninguém falava disso.\n\n" +
          "Jung explicou. Quem não conhece os mitos nunca entenderá os delírios dos doentes, nem as imagens que eles pintam. Para ele, os velhos contos de deuses mostram como a mente é por dentro. Um psiquiatra tem que estudar isso.\n\n" +
          "Nise saiu daquela casa com uma tarefa para o resto da vida. No Rio, lerá os gregos e os contos de fadas. Olhará de novo cada quadro e procurará ali uma história antiga.\n\n" +
          "Mas primeiro virá outra prova. Em setembro, psiquiatras do mundo inteiro chegarão a Zurique para um congresso. Os trabalhos do Engenho de Dentro ocuparão cinco salas, e Almir, que agora mora na Alemanha, montará a exposição. Quem abrirá as portas será o próprio Jung.\n\n" +
          "Nise conhece bem os seus colegas. Alguns olharão para as paredes e verão só sintomas. Outros farão piadas, como em 1947. Mas a pergunta é outra: diante daqueles quadros, o que dirá Jung?",
        gloss: { larga: "ancha", mestre: "maestro", mitos: "mitos", delírios: "delirios", contos: "cuentos", deuses: "dioses", mente: "mente", psiquiatra: "psiquiatra", quadros: "cuadros", colegas: "colegas", prova: "prueba", tarefa: "tarea", gregos: "griegos",
                 fadas: "hadas", congresso: "congreso", montará: "armará", próprio: "(o próprio Jung) Jung mismo", sintomas: "síntomas", piadas: "chistes", paredes: "paredes", repente: "(de repente) de golpe", lago: "lago", diante: "delante" },
        questions: [
          ["¿Qué le dice Jung a Nise?", ["que hay que conocer los mitos", "que le falta un maestro", "que vuelva a la facultad"], "que hay que conocer los mitos"],
          ["¿Quién va a armar la muestra?", ["Nise", "el propio Jung", "Almir"], "Almir"],
          ["¿Qué espera Nise de algunos colegas?", ["que lean los mitos griegos", "que vean solo síntomas", "que abran las puertas"], "que vean solo síntomas"]
        ],
        vf: [
          ["Jung abrirá a exposição de Zurique.", "verdadeiro"],
          ["Nise já estudava mitologia na faculdade.", "falso", "Não, ela não estudava mitologia. Na faculdade, ninguém falava disso."],
          ["Mário viajou com Nise para a Suíça.", "não se diz"],
          ["Nise estudava sem professor.", "verdadeiro"],
          ["Nise ficou dois meses em Zurique.", "não se diz"]
        ],
        hunt: { label: "Tocá los verbos en futuro simple", targets: ["entenderá", "lerá", "olhará", "procurará", "virá", "chegarão", "ocuparão", "montará", "abrirá", "será", "olharão", "verão", "farão", "dirá"] },
        guess: { q: "¿Qué le llama la atención a Jung en los cuadros?", options: ["los colores, demasiado violentos", "la armonía del fondo", "que casi no hay personas"], right: 1 },
        idea: { who: "Claude Lévi-Strauss", title: "Los mitos no son claves fijas",
          text: "En 1955, dos años antes de esta charla, el antropólogo Lévi-Strauss discutió a Jung. Buscar en cada figura mítica un significado fijo, decía, es como creer que un sonido significa algo por sí solo. Lo que importa son las relaciones entre las partes, y para qué sirve el relato: pensar una contradicción que no tiene arreglo, como la vida y la muerte. Dos lecturas rivales, con algo en común: ninguna trata los mitos como cuentos tontos." } },

      { id: "pu-26", week: 18, level: "B1", emoji: "🌿", title: "O fundo dos quadros",
        tema: "filosofía", grammar: "futuro do pretérito (diria, pintaria, seria, daria)",
        prev: "Jung le dice a Nise que sin mitología no va a entender nada. En septiembre de 1957, las obras del hospital de Río ocupan cinco salas en Zúrich, y él mismo abre la muestra.",
        text: "Zurique, 2 de setembro de 1957. Jung, com 82 anos, abriu a exposição e visitou as cinco salas. Parou na quarta, a das mandalas.\n\n" +
          "Qualquer visitante diria: que imagens tristes. Jung viu outra coisa. No primeiro plano havia sinais da doença, sim, mas o fundo era harmonioso. Uma pessoa em crise pintaria um fundo assim? Ele passou dois dias pensando nisso, contou Nise, e depois perguntou a ela em que condições eles pintavam. Num ambiente livre, respondeu ela. E ele acrescentou:\n\n" +
          "— E com uma pessoa que não tem medo do inconsciente.\n\n" +
          "De volta ao Rio, Nise olhou de novo os quadros de Adelina. Neles, uma mulher virava planta. «Eu queria ser flor», dizia Adelina. Antes, um médico escreveria «delírio» e fecharia a ficha. Agora Nise conhecia Dafne, a moça do mito grego que fugia de um deus, pediu ajuda à mãe Terra e virou árvore. Aos 18 anos, Adelina gostou de um homem. A mãe não o aceitou, e ela obedeceu. Aquela flor tinha uma história.\n\n" +
          "Mas entender não era suficiente. De cada dez pacientes que saíam do hospital, sete voltavam. Lá fora, ninguém os esperava. Como seria um lugar entre o hospício e a rua? Teria portas abertas e nenhuma grade. As pessoas viriam de manhã e dormiriam em casa. Muita gente avisava: isso seria um desastre.\n\n" +
          "Nise abriu essa casa em dezembro de 1956, antes da viagem, com outras quatro mulheres. Daria certo?",
        gloss: { acrescentou: "agregó", quadros: "cuadros", mandalas: "mandalas (círculos sagrados)", sinais: "señales", virava: "se convertía en", virou: "se convirtió en", delírio: "delirio", ficha: "ficha", moça: "chica", mito: "mito", grego: "griego", deus: "dios", fugia: "huía", obedeceu: "obedeció", hospício: "hospicio", grade: "reja", desastre: "desastre", avisava: "avisaba", certo: "(daria certo) saldría bien", nenhuma: "ninguna", doença: "enfermedad", qualquer: "cualquier" },
        questions: [
          ["¿Qué lo sorprende a Jung?", ["que las imágenes sean tristes", "que falten señales de enfermedad", "que el fondo sea armonioso"], "que el fondo sea armonioso"],
          ["¿En qué se parece Dafne a la mujer que pinta Adelina?", ["obedece a la madre", "se convierte en planta", "quiere a un hombre prohibido"], "se convierte en planta"],
          ["¿Qué problema quiere resolver la casa nueva?", ["que la mayoría vuelve al hospital", "que faltan camas en el hospital", "que la gente escapa del hospital"], "que la mayoría vuelve al hospital"]
        ],
        vf: [
          ["Sete de cada dez pacientes voltavam ao hospital.", "verdadeiro"],
          ["A mãe de Adelina gostou do homem que ela amava.", "falso", "Adelina gostou de um homem. A mãe não o aceitou, e ela obedeceu."],
          ["Jung comprou um quadro de Adelina.", "não se diz"],
          ["Jung visitou só uma sala da exposição.", "falso", "visitou as cinco salas"],
          ["Nise abriu a casa depois da viagem.", "falso", "Nise abriu essa casa em dezembro de 1956, antes da viagem"]
        ],
        hunt: { label: "Tocá los verbos en condicional", targets: ["diria", "pintaria", "escreveria", "fecharia", "seria", "teria", "viriam", "dormiriam", "daria"], neutral: ["queria", "havia", "conhecia", "dizia", "fugia"] },
        guess: { q: "¿Qué pasa en la casa de puertas abiertas?", options: ["no pasa nada grave, y sigue abierta", "la policía la cierra al primer problema", "los vecinos consiguen que pongan rejas"], right: 0 },
        idea: { who: "Georges Canguilhem", title: "¿Qué es estar sano?",
          text: "Este médico y filósofo francés defendió su tesis, Lo normal y lo patológico, en 1943. Sano no es el que se parece al promedio, decía, sino el que puede cambiar de reglas cuando cambia la vida: enfermarse, equivocarse y volver a empezar. El enfermo queda atado a una sola forma de vivir. Visto así, un hospicio que deja a la gente tranquila y siempre igual no cura: fabrica lo que dice tratar." } },

      { id: "pu-27", week: 20, level: "B1", emoji: "🐈", title: "Um pedaço de veludo",
        tema: "sociología", grammar: "indefinidos y doble negación (ninguém, nenhum, nada, tudo, alguém, nem)",
        prev: "Jung ve en los cuadros un fondo armonioso y a una médica sin miedo. Nise ya abrió en Río una casa sin rejas para los que salen del hospital, aunque muchos le anuncian un desastre.",
        text: "O desastre não veio. As portas ficaram abertas, e a casa funciona até hoje.\n\n" +
          "A Casa das Palmeiras ficava num colégio da Tijuca, e nela não havia nada de hospital: nenhum guarda, nenhuma grade, nenhuma obrigação. Também não se pagava nada. Nise não chamava ninguém de «paciente»: dizia «cliente», ou melhor, dizia o nome de cada um. Faltava dinheiro, mas a casa «nunca procurou a coleira de convênios», escreveu Nise: «Optou pela pobreza e pela liberdade». E dela mesma dizia: «Nunca me adaptei a partido nenhum, a coleira nenhuma».\n\n" +
          "Um dia, um cliente, Luís Carlos, viu um pedaço de veludo em cima da mesa. Perguntou à monitora se podia fazer um gato com aquilo. Começou a trabalhar o tecido com as mãos, e o gato apareceu. Depois pegou um lápis e escreveu umas linhas. As últimas palavras eram «Emoção de Lidar».\n\n" +
          "Nise leu aquilo e jogou fora o nome antigo. «Terapia ocupacional», para ela, tinha o peso de uma pedra; «emoção de lidar» dizia tudo.\n\n" +
          "Mas nem todos tinham uma casa assim. Lembra do Emygdio, o operário que pintava? Ele saiu do hospital em 1950 e foi morar com parentes na serra. Almir levava tintas para ele. Quando Almir foi para a Europa, ninguém mais levou nada, e Emygdio quase parou de pintar. Depois o chefe da família morreu, e tudo ficou difícil.\n\n" +
          "Em 1965, aos 70 anos, Emygdio voltou ao hospital. Não como visita. Voltou para ficar.",
        gloss: { desastre: "desastre", grade: "reja", guarda: "guardia", convênios: "convenios (contratos con el Estado o una obra social)", optou: "(optou por) eligió", pobreza: "pobreza", monitora: "encargada del taller", coleira: "collar de perro", adaptei: "(me adaptei) me adapté",
                 pedaço: "pedazo", veludo: "terciopelo", tecido: "tela", palavras: "palabras", lidar: "tratar con algo, trabajarlo con las manos", jogou: "(jogou fora) tiró", operário: "obrero", parentes: "parientes", serra: "sierra", tintas: "pinturas" },
        questions: [
          ["¿Qué rechaza Nise para la casa, aunque falte plata?", ["los clientes pobres", "los talleres de tela", "los convenios"], "los convenios"],
          ["¿De dónde sale la expresión «emoção de lidar»?", ["de lo que dijo la encargada", "de lo que escribió un cliente", "de un antiguo libro sobre terapia"], "de lo que escribió un cliente"],
          ["¿Por qué Emygdio casi dejó de pintar?", ["porque la familia lo prohibió", "porque volvió al hospital", "porque nadie le llevó pinturas"], "porque nadie le llevó pinturas"]
        ],
        vf: [
          ["Luís Carlos fez um gato de veludo.", "verdadeiro"],
          ["Na Casa das Palmeiras havia guardas.", "falso", "nenhum guarda, nenhuma grade, nenhuma obrigação"],
          ["Emygdio conhecia Luís Carlos.", "não se diz"],
          ["Luís Carlos vendia os gatos que fazia.", "não se diz"],
          ["A casa recebia mais de cem clientes por ano.", "não se diz"]
        ],
        hunt: { label: "Tocá los indefinidos negativos", targets: ["ninguém", "nada", "nenhum", "nenhuma"] },
        guess: { q: "¿Qué pasa con Emygdio?", options: ["muere a los pocos meses, sin pintar", "un museo le paga una casa afuera", "vuelve al taller y pinta de nuevo"], right: 2 },
        idea: { who: "Richard Sennett", title: "Hacer es pensar",
          text: "En El artesano (2008), este sociólogo discutió una vieja jerarquía: la cabeza arriba, las manos abajo. El que trabaja un material aprende de lo que le resiste, corrige, vuelve a probar: piensa con los dedos. Y ahí gana algo que no da ninguna orden, el gusto de que una cosa quede bien. El gato de terciopelo no era una distracción para pasar el rato. Era alguien decidiendo, en un lugar donde siempre habían decidido otros." } },

      { id: "pu-28", week: 22, level: "B1", emoji: "🖼️", title: "Arte incomum",
        tema: "sociología", grammar: "voz pasiva (foi + participio) y participios",
        prev: "La Casa das Palmeiras funciona sin rejas y encuentra su lema en un gato de terciopelo. Pero Emygdio, el obrero que pintaba, vuelve a los 70 años al hospital, y no de visita.",
        text: "Emygdio foi internado outra vez, mas não foi esquecido. O ateliê continuava aberto, e ele voltou a pintar. Pintou enfermarias cinzentas, homens de uniforme, janelas com grades. Tudo o que não dizia estava dito ali. Cerca de 3.300 obras dele foram guardadas no museu.\n\n" +
          "Em 1975, foi a vez de Nise. Ela completou 70 anos e, por lei, foi aposentada. Não obedeceu muito: continuou no museu, trabalhando «como estagiária».\n\n" +
          "Carlos pintou uma barca que levava o sol através da noite. O quadro foi datado por ele: 2 de dezembro de 1976. Em março do ano seguinte, Carlos morreu. Na fábrica de sapatos, ele era mais um operário. Deixou mais de vinte mil obras.\n\n" +
          "Então chegou 1981. A Bienal de São Paulo, a maior exposição do país, abriu uma parte especial, que foi chamada de «Arte Incomum». Obras feitas no Engenho de Dentro foram expostas ao lado de trabalhos europeus. Ali também foi lançado o livro mais importante de Nise, escrito depois de trinta anos de pesquisa. Os mesmos quadros que tinham sido motivo de piada eram agora elogiados pelos críticos.\n\n" +
          "Parecia o dia da vitória. Os quadros de um operário da Marinha, que tinha passado meia vida num hospício, estavam agora na Bienal.\n\n" +
          "Nise olhou para aquilo tudo. E disse que se sentia humilhada.",
        gloss: { incomum: "fuera de lo común", internado: "internado", esquecido: "olvidado", ateliê: "taller de artista", enfermarias: "salas del hospital", cinzentas: "grises", grades: "rejas", guardadas: "guardadas", aposentada: "jubilada", obedeceu: "obedeció", estagiária: "pasante", operário: "obrero", expostas: "expuestas", lançado: "presentado", pesquisa: "investigación", piada: "burla, chiste", elogiados: "elogiados", hospício: "hospicio", humilhada: "humillada", datado: "fechado", uniforme: "uniforme", vez: "(foi a vez de) le tocó a" },
        questions: [
          ["¿Qué pinta Emygdio cuando vuelve al hospital?", ["las sierras de su familia", "la barca del sol", "salas grises y rejas"], "salas grises y rejas"],
          ["¿Qué hace Nise después de jubilarse?", ["vuelve a la Bienal", "deja de trabajar", "sigue en el museo"], "sigue en el museo"],
          ["¿Qué pasa con los cuadros en 1981?", ["los críticos se burlan", "los mandan a Europa", "los críticos los elogian"], "los críticos los elogian"]
        ],
        vf: [
          ["Carlos deixou mais de vinte mil obras.", "verdadeiro"],
          ["Emygdio nunca mais pintou depois de 1965.", "falso", "O ateliê continuava aberto, e ele voltou a pintar"],
          ["Mário Pedrosa visitou a Bienal de 1981 com Nise.", "não se diz"],
          ["Nise continuou no museu depois dos 70 anos.", "verdadeiro"],
          ["Carlos morreu em dezembro de 1976.", "falso", "O quadro foi datado por ele: 2 de dezembro de 1976. Em março do ano seguinte, Carlos morreu."]
        ],
        hunt: { label: "Tocá los participios de la voz pasiva (foi / foram / eram + participio)", targets: ["internado", "esquecido", "guardadas", "aposentada", "datado", "chamada", "expostas", "lançado", "elogiados"], neutral: ["aberto", "dito", "feitas", "escrito", "sido", "passado"] },
        guess: { q: "¿Por qué se siente humillada?", options: ["porque su nombre no está en el catálogo", "porque los autores siguen encerrados", "porque los cuadros están en venta"], right: 1 },
        idea: { who: "Howard Becker", title: "La etiqueta hace al distinto",
          text: "En Outsiders (1963), Becker dio vuelta una pregunta. En vez de qué tienen de raro los que se desvían, quién pone las reglas y a quién se las aplica: desviado es aquel a quien le pegaron con éxito esa etiqueta. «Arte incomún» sonaba a elogio, pero también era una etiqueta. ¿Y los otros, entonces, qué eran? ¿Artistas comunes? Esa misma pregunta la hizo Nise en 1981." } },

      { id: "pu-29", week: 24, level: "B1", emoji: "🗝️", title: "Ela vai para onde?",
        tema: "política", grammar: "subjuntivo presente con conjunciones (embora, para que, antes que, caso, sem que)",
        prev: "En la Bienal de 1981, los mismos cuadros que habían dado risa se aplauden al lado de los europeos. Nise mira todo eso y dice que se siente humillada.",
        text: "Nise explica por quê. Embora os quadros estejam na Bienal, os autores continuam no hospício. Todo mundo discute a arte deles sem que ninguém os convide para falar dela.\n\n" +
          "Mas o Brasil dos anos 80 está mudando. A ditadura vai chegando ao fim, e cresce um movimento de médicos, enfermeiros, pacientes e famílias. A ideia deles é radical: não basta que os hospícios sejam limpos e gentis; é preciso que acabem. O italiano Franco Basaglia já fechou um, em Trieste, e agora aquelas pessoas moram na cidade.\n\n" +
          "Paulo Amarante, um dos médicos do movimento, é chamado para planejar o fim do hospital do Engenho de Dentro. Antes que o plano comece, ele quer ouvir Nise. Para que o plano dê certo, precisa do apoio dela.\n\n" +
          "Só que ela não aplaude. Desconfia. Amarante contou assim a pergunta dela:\n\n" +
          "— Você vai dar alta pra pessoa e ela vai pra onde? Vai comer aonde?\n\n" +
          "Não é uma pergunta boba. Há gente que passou trinta anos lá dentro. Caso as portas se abram de um dia para o outro, sem que haja casa, dinheiro nem família do lado de fora, a liberdade pode virar outro nome do abandono. Nise passou a vida dizendo não. Também sabe dizer não aos amigos.\n\n" +
          "Amarante não desiste. Volta à casa dela, leva colegas, discute, escuta. E finalmente encontra um argumento, embora não seja dele. É dela.",
        gloss: { hospícios: "hospicios", convide: "invite", enfermeiros: "enfermeros", basta: "alcanza", gentis: "amables", acabem: "se terminen", planejar: "planificar", desconfia: "desconfía", aplaude: "aplaude", alta: "(dar alta) dar el alta", boba: "tonta",
                 abandono: "abandono", virar: "convertirse en", desiste: "se da por vencido", mudando: "cambiando", certo: "(dê certo) salga bien", haja: "haya", cresce: "crece", apoio: "apoyo" },
        questions: [
          ["¿Por qué se sentía humillada Nise?", ["nadie escuchaba a los autores", "los críticos se burlaban", "nadie invitó a los médicos"], "nadie escuchaba a los autores"],
          ["¿Qué quiere el movimiento?", ["cerrar los hospicios", "mejorar los hospicios", "abrir más hospicios"], "cerrar los hospicios"],
          ["¿Qué le preocupa a Nise?", ["qué va a pasar con los cuadros", "adónde va a ir la gente", "quién va a pagar las camas"], "adónde va a ir la gente"]
        ],
        vf: [
          ["Nise desconfia da ideia de fechar o hospital.", "verdadeiro"],
          ["Amarante desiste depois da primeira conversa.", "falso", "Amarante não desiste. Volta à casa dela"],
          ["Nise e Basaglia eram amigos.", "não se diz"],
          ["Basaglia fechou um hospital no Brasil.", "falso", "já fechou um, em Trieste"],
          ["Amarante trabalhou com Nise na Casa das Palmeiras.", "não se diz"]
        ],
        hunt: { label: "Tocá los verbos en subjuntivo", targets: ["estejam", "convide", "sejam", "acabem", "comece", "dê", "abram", "haja", "seja"] },
        guess: { q: "¿Cuál es el argumento?", options: ["la Casa das Palmeiras", "la Sala 4 de la cárcel", "la carta de Jung"], right: 0 },
        idea: { who: "Franco Basaglia", title: "Poner la enfermedad entre paréntesis",
          text: "Basaglia no decía que la enfermedad mental no existiera. Proponía ponerla entre paréntesis un momento, para ver a la persona y todo lo que le había agregado el encierro. Empezó en Gorizia, siguió en Trieste, y en 1978 Italia votó una ley que cerraba los manicomios. Nise lo respetaba, pero en 1992 escribió que la propuesta le parecía incompleta: miraba poco lo que pasa adentro de cada uno." } },

      { id: "pu-30", week: 26, level: "B1", emoji: "🌳", title: "O portão",
        tema: "filosofía", grammar: "repaso: perfeito, imperfeito, pasiva, subjuntivo, relativos",
        prev: "Nise desconfía del plan de cerrar el hospital: teme que la gente termine en la calle. Paulo Amarante vuelve una y otra vez, hasta que encuentra un argumento que es de ella.",
        text: "O argumento era a Casa das Palmeiras. A gente quer fazer muitas casas como a sua, disse Amarante: lugares onde as pessoas passem o dia, sem que ninguém as obrigue a nada, e de onde voltem para dormir em casa. Pouco a pouco, contou ele, Nise deixou de desconfiar.\n\n" +
          "Ela não viu o final. Morreu em 30 de outubro de 1999, aos 94 anos, no mesmo ano que Fernando Diniz. Em 2001, uma lei decidiu que a internação só é indicada quando os outros caminhos não bastam. O hospital mudou de nome: hoje se chama Nise da Silveira. As camas foram ficando vazias, uma por uma. Em 26 de outubro de 2021 saiu o último paciente internado. Foi morar numa casa, na cidade.\n\n" +
          "Agora o lugar é um parque. O museu continua lá, com mais de 350 mil obras.\n\n" +
          "Nem tudo está resolvido. O poeta Ferreira Gullar, que admirava Nise e conhecia o problema dentro da própria família, dizia que numa crise grave o hospital é necessário. Muitas famílias ainda cuidam sozinhas de quem sofre. Fechar um portão é mais rápido do que abrir uma cidade.\n\n" +
          "Fernando dizia que o pintor é como um livro que não tem fim. Esta história também.\n\n" +
          "Em 1937, uma mulher que acabava de sair da prisão subiu num bonde chamado Alegria e descobriu que podia descer onde queria. Passou o resto da vida procurando essa parada para os outros. Fica a pergunta: quem decide quando alguém pode descer do bonde?",
        gloss: { obrigue: "obligue", desconfiar: "desconfiar", bastam: "alcanzan", vazias: "vacías", cuidam: "cuidan", sofre: "sufre", portão: "portón",
                 prisão: "cárcel", bonde: "tranvía", acabava: "(acabava de sair) acababa de salir", caminhos: "caminos", internado: "internado", própria: "propia" },
        questions: [
          ["¿Cómo convence Amarante a Nise?", ["con la idea de muchas casas como la suya", "con una ley que limita las internaciones", "con un parque en lugar del hospital"], "con la idea de muchas casas como la suya"],
          ["¿Qué pasó el 26 de octubre de 2021?", ["salió el último internado", "salió la ley sobre la internación", "murió Fernando Diniz"], "salió el último internado"],
          ["¿Qué opinaba Ferreira Gullar?", ["que el hospital hacía mal a todos", "que a veces el hospital hace falta", "que las familias no cuidan bien"], "que a veces el hospital hace falta"]
        ],
        vf: [
          ["O hospital tem hoje o nome de Nise.", "verdadeiro"],
          ["Nise viu a saída do último paciente.", "falso", "Ela não viu o final. Morreu em 30 de outubro de 1999 … Em 26 de outubro de 2021 saiu o último paciente internado"],
          ["O último paciente pintava no ateliê.", "não se diz"],
          ["Nise mudou de opinião sobre o plano de Amarante.", "verdadeiro"],
          ["Fernando Diniz e Nise morreram no mesmo ano.", "verdadeiro"]
        ],
        hunt: { label: "Tocá los verbos en imperfeito", targets: ["era", "admirava", "conhecia", "dizia", "acabava", "podia", "queria"] },
        idea: { who: "Michel Foucault", title: "La frontera que se mueve",
          text: "En Historia de la locura (1961), Foucault mostró que la línea entre razón y locura no estuvo siempre en el mismo lugar: cada época la traza, y al trazarla dice a quién va a escuchar y a quién va a encerrar. Muchos historiadores le discutieron datos y fechas; la pregunta quedó. Nise la hizo sin teoría, en un pasillo, diciendo «buen día». ¿A quién no estamos escuchando hoy porque ya decidimos qué es?" } }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
