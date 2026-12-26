/*
 * Ideias: historia, filosofía y política en textos cortos, la serie «idee»
 * de las lecturas (docs/js/letture.js los suma a los demás episodios; el
 * nombre y la descripción de la serie están en letture_data.js → SERIES).
 *
 * window.IDEE_DATA = [texto, …].  Cada texto, como un episodio de
 * letture_data.js:
 *   id ("i-NN" el primero de la semana NN; "i-NNb", "i-NNc" los siguientes),
 *   series: "idee", week (la semana en que se abre: nunca antes), level (el
 *   de esa semana del curso), emoji, title,
 *   tema ("historia" | "filosofía" | "política"),
 *   grammar (qué gramática usa, en castellano),
 *   text (párrafos separados por \n\n),
 *   gloss {forma exacta del texto, en minúsculas: significado en castellano},
 *   questions: 3 × [pregunta en castellano, [3 o 4 opciones], respuesta],
 *   vf: 3 × [afirmación en portugués, "verdadeiro" | "falso" | "não se diz"],
 *   hunt: { label: consigna, targets: [formas exactas, en minúsculas] }
 *
 * Largo: semanas 1-13, 80-160 palabras; 14-26, 120-240; 27-39, 180-350;
 * 40-52, 250-500.  Control: python3 tools/lib/check_idee.py pt
 *
 * Un texto por semana (1-21); en las semanas 1-4 los verbos que no son ser
 * o estar van con glosa.
 */
(function (root) {
  "use strict";

  root.IDEE_DATA = [
    { id: "i-01", series: "idee", week: 1, level: "A1", emoji: "🎭", title: "Um poeta, muitos poetas",
      tema: "filosofía", grammar: "ser y estar en presente",
      text: "Fernando Pessoa é um poeta português, de Lisboa. Ou melhor: Pessoa é muitos poetas.\n\n" +
        "Alberto Caeiro é um poeta do campo. Ele é simples e tranquilo. Para Caeiro, uma flor é só uma flor, e o mundo está bem assim.\n\n" +
        "Ricardo Reis é médico e é clássico, como os poetas de Roma. Ele é sério e está sempre calmo.\n\n" +
        "Álvaro de Campos é engenheiro. Ele é moderno e intenso, e quase nunca está tranquilo.\n\n" +
        "Os três não são pessoas reais: são heterônimos. Um heterônimo não é um nome falso. É outro poeta, com outra vida, outro estilo e outra filosofia. Mas a mão é a mesma: a mão de Pessoa.\n\n" +
        "Então, quem é o verdadeiro Pessoa? E nós? Somos uma pessoa ou muitas? Em português, a palavra «pessoa» é «persona». Uma coincidência curiosa, não?",
      gloss: { melhor: "mejor (ou melhor: o mejor dicho)", poeta: "poeta", poetas: "poetas", médico: "médico", moderno: "moderno", intenso: "intenso", falso: "falso", estilo: "estilo", campo: "campo", simples: "simple", flor: "flor", só: "solo",
               mundo: "mundo", bem: "bien", assim: "así", sério: "serio", sempre: "siempre", engenheiro: "ingeniero",
               quase: "casi", nunca: "nunca", heterônimos: "heterónimos (otros autores inventados)", nome: "nombre",
               mão: "mano", mesma: "misma", então: "entonces", verdadeiro: "verdadero", palavra: "palabra" },
      questions: [
        ["¿Qué es un heterónimo para Pessoa?", ["otro poeta, con otra vida y estilo", "un nombre falso para firmar poemas", "una persona real con otro nombre"], "otro poeta, con otra vida y estilo"],
        ["¿Cómo es Álvaro de Campos?", ["moderno e intenso", "simple y tranquilo", "clásico y serio"], "moderno e intenso"],
        ["¿Qué coincidencia señala el texto?", ["los tres poetas son de la misma ciudad", "el apellido del poeta quiere decir «persona»", "Reis y Campos tienen el mismo estilo"], "el apellido del poeta quiere decir «persona»"]
      ],
      vf: [
        ["Ricardo Reis é médico.", "verdadeiro"],
        ["Alberto Caeiro é engenheiro.", "falso", "Alberto Caeiro é um poeta do campo … Álvaro de Campos é engenheiro"],
        ["Pessoa é professor em Lisboa.", "não se diz"],
        ["Os três poetas são uma invenção de Pessoa.", "verdadeiro"],
        ["Um heterônimo é um nome falso.", "falso", "Um heterônimo não é um nome falso"]
      ],
      hunt: { label: "Tocá las formas de ser y estar", targets: ["é", "são", "somos", "está"] } },

    { id: "i-02", series: "idee", week: 2, level: "A1", emoji: "🏛️", title: "Três capitais, três Brasis",
      tema: "política", grammar: "ser en presente; el género y el plural de los sustantivos (capitais, portos, imperadores)",
      text: "Salvador, Rio de Janeiro, Brasília: o Brasil tem três capitais na história, e cada capital é o retrato de uma época.\n\n" +
        "Salvador é a primeira, de 1549 a 1763. É a cidade do açúcar, dos portos e das igrejas. É também uma das grandes portas de entrada dos africanos escravizados.\n\n" +
        "O Rio de Janeiro é a segunda, de 1763 a 1960. É a capital do ouro de Minas, dos reis, dos imperadores e dos primeiros presidentes.\n\n" +
        "Brasília é a terceira, desde 1960. É uma cidade nova, no centro do país, longe do mar. As avenidas são largas, e os palácios são brancos e modernos. É o sonho de uma nação do futuro.\n\n" +
        "Três capitais, três ideias de país: o açúcar e o mar, o ouro e a corte, o interior e o futuro.",
      gloss: { tem: "tiene", cada: "cada", avenidas: "avenidas", modernos: "modernos", futuro: "futuro", ideias: "ideas", retrato: "retrato", época: "época", açúcar: "azúcar", portos: "puertos",
               igrejas: "iglesias", portas: "puertas", entrada: "entrada", escravizados: "esclavizados", ouro: "oro",
               reis: "reyes", imperadores: "emperadores", desde: "desde", longe: "lejos", mar: "mar", largas: "anchas",
               palácios: "palacios", brancos: "blancos", sonho: "sueño", corte: "corte (el rey y su gente)" },
      questions: [
        ["¿Cuál es la capital entre 1549 y 1763?", ["Río", "Salvador", "Brasilia"], "Salvador"],
        ["¿Desde cuándo es Brasilia la capital?", ["desde 1960", "desde 1763", "desde 1549"], "desde 1960"],
        ["¿Qué capital es la del oro de Minas?", ["Salvador", "Río", "Brasilia"], "Río"]
      ],
      vf: [
        ["O Rio de Janeiro é a capital de 1763 a 1960.", "verdadeiro"],
        ["Brasília está perto do mar.", "falso", "no centro do país, longe do mar"],
        ["Salvador é a cidade mais bonita do Brasil.", "não se diz"],
        ["Brasília é a segunda capital do Brasil.", "falso", "Brasília é a terceira"],
        ["O Rio de Janeiro é a cidade do açúcar.", "falso", "Salvador é a primeira, de 1549 a 1763. É a cidade do açúcar"]
      ],
      hunt: { label: "Tocá los sustantivos en plural", targets: ["capitais", "portos", "igrejas", "portas", "africanos", "reis", "imperadores", "presidentes", "avenidas", "palácios", "ideias"], neutral: ["escravizados"] } },

    { id: "i-03", series: "idee", week: 3, level: "A1", emoji: "🌊", title: "Lisboa, 1755: a terra treme",
      tema: "historia", grammar: "artículos y contracciones (do, da, no, na, nas, das, dos)",
      text: "Lisboa, sábado, 1º de novembro de 1755, dia de Todos os Santos. É de manhã, e as igrejas da cidade estão cheias.\n\n" +
        "De repente, a terra treme. As casas caem, e o pânico está nas ruas. Muitas pessoas correm para o rio, mas o rio não é um lugar seguro: pouco depois chega uma onda enorme. E depois, o fogo.\n\n" +
        "Os mortos são dezenas de milhares. Lisboa, a capital de um império, é uma ruína.\n\n" +
        "O ministro Sebastião José de Carvalho e Melo, o futuro Marquês de Pombal, está no centro da reconstrução. A Baixa nova é racional: ruas retas, casas iguais e uma estrutura de madeira contra os terremotos.\n\n" +
        "Na Europa, o terremoto é também uma questão filosófica. Voltaire pergunta: se Deus é bom, por que a dor dos inocentes? Para muitos, o otimismo do século está debaixo das ruínas de Lisboa.",
      gloss: { terra: "tierra", treme: "tiembla", pânico: "pánico", ruína: "ruina", ruínas: "ruinas", império: "imperio", ministro: "ministro", futuro: "futuro", questão: "cuestión", cheias: "llenas", caem: "se caen", correm: "corren", rio: "río",
               lugar: "lugar", seguro: "seguro", chega: "llega", onda: "ola", fogo: "fuego", mortos: "muertos",
               dezenas: "decenas", milhares: "miles", retas: "rectas", iguais: "iguales", madeira: "madera",
               terremotos: "terremotos", pergunta: "pregunta", dor: "dolor", debaixo: "debajo", século: "siglo" },
      questions: [
        ["¿Qué día es el terremoto?", ["el Sábado Santo, a la mañana", "el día de Todos los Santos", "el primer domingo de noviembre"], "el día de Todos los Santos"],
        ["¿Quién está al frente de la reconstrucción?", ["un filósofo francés", "un ministro del gobierno", "el rey de Portugal"], "un ministro del gobierno"],
        ["¿Qué pregunta Voltaire?", ["por qué sufren los inocentes", "por qué Dios no salva las iglesias", "por qué la gente es optimista"], "por qué sufren los inocentes"]
      ],
      vf: [
        ["As igrejas estão cheias de manhã.", "verdadeiro"],
        ["A Baixa nova tem ruas estreitas e irregulares.", "falso", "A Baixa nova é racional: ruas retas"],
        ["O rei de Portugal está em Lisboa nesse dia.", "não se diz"],
        ["Lisboa está em ruínas depois do terremoto.", "verdadeiro"],
        ["As igrejas novas são de madeira.", "não se diz"]
      ],
      hunt: { label: "Tocá las contracciones", targets: ["da", "nas", "no", "do", "na", "das", "dos"] } },

    { id: "i-04", series: "idee", week: 4, level: "A1", emoji: "🌹", title: "Cravos vermelhos nas armas",
      tema: "política", grammar: "adjetivos: concordancia, colores y nacionalidades",
      text: "Portugal, 1974. O país está cansado. A ditadura é velha: tem quase cinquenta anos. A polícia política é forte, a censura também, e os jovens portugueses estão longe de casa, numa guerra longa e inútil na África, contra angolanos, moçambicanos e guineenses.\n\n" +
        "Na noite de 24 para 25 de abril, uma canção na rádio é o sinal secreto: «Grândola, Vila Morena», de Zeca Afonso. Os capitães, oficiais jovens e cansados da guerra, estão prontos. De manhã, os tanques estão no centro de Lisboa.\n\n" +
        "Uma mulher simples, Celeste Caeiro, está na rua com flores: cravos vermelhos. Ela dá um cravo a um soldado, e o soldado põe a flor na arma. Logo, os cravos estão em todas as armas.\n\n" +
        "A revolução é quase pacífica. Depois, Portugal é uma democracia, e Angola, Moçambique e Guiné-Bissau são países independentes.",
      gloss: { cansado: "cansado", capitães: "capitanes", oficiais: "oficiales", rádio: "radio", secreto: "secreto", tanques: "tanques", inútil: "inútil", democracia: "democracia", cansados: "cansados", ditadura: "dictadura", velha: "vieja", tem: "tiene", quase: "casi",
               jovens: "jóvenes", longe: "lejos", guerra: "guerra", longa: "larga", angolanos: "angoleños",
               moçambicanos: "mozambiqueños", guineenses: "guineanos", noite: "noche", canção: "canción", sinal: "señal",
               prontos: "listos", flores: "flores", cravos: "claveles", cravo: "clavel", vermelhos: "rojos",
               dá: "da", soldado: "soldado", põe: "pone", arma: "arma", armas: "armas", logo: "enseguida" },
      questions: [
        ["¿Cuál es la señal secreta de la revolución?", ["una canción en la radio", "un clavel en un arma", "un tanque en el centro"], "una canción en la radio"],
        ["¿Qué hace Celeste Caeiro?", ["pone un clavel en un arma", "canta «Grândola» en la radio", "le da un clavel a un soldado"], "le da un clavel a un soldado"],
        ["¿Cómo es la guerra en África, según el texto?", ["casi pacífica", "vieja y fuerte", "larga e inútil"], "larga e inútil"]
      ],
      vf: [
        ["A canção do sinal é de Zeca Afonso.", "verdadeiro"],
        ["A ditadura é nova em 1974.", "falso", "A ditadura é velha: tem quase cinquenta anos."],
        ["Celeste Caeiro é de Lisboa.", "não se diz"],
        ["Os cravos estão só na arma de um soldado.", "falso", "os cravos estão em todas as armas"],
        ["Os capitães são quase todos de Lisboa.", "não se diz"]
      ],
      hunt: { label: "Tocá las palabras de nacionalidad y de color", targets: ["portugueses", "angolanos", "moçambicanos", "guineenses", "vermelhos"] } },

    { id: "i-05", series: "idee", week: 5, level: "A1", emoji: "🦷", title: "O dentista que sonha com uma república",
      tema: "historia", grammar: "presente de los verbos regulares (-ar, -er, -ir)",
      text: "Minas Gerais, 1789. A região é rica em ouro, mas o ouro não fica no Brasil: Portugal cobra um imposto pesado, o «quinto», e agora prepara a derrama, uma cobrança extra para toda a população.\n\n" +
        "Um grupo de poetas, padres e oficiais decide reagir. Eles sonham com uma república livre, com uma universidade e com fábricas. Entre eles está Joaquim José da Silva Xavier, um alferes que também trabalha como dentista. Por isso, o apelido dele é Tiradentes.\n\n" +
        "Mas um dos conspiradores, Joaquim Silvério dos Reis, denuncia o plano ao governo e, em troca, recebe o perdão das suas dívidas. Quase todos os outros conspiradores recebem o exílio na África. Só Tiradentes assume toda a culpa, e em 21 de abril de 1792 morre na forca, no Rio de Janeiro.\n\n" +
        "Cem anos depois, a república nasce no Brasil e transforma o alferes num herói nacional. Hoje, 21 de abril é feriado.",
      gloss: { ouro: "oro", fica: "se queda", região: "región", rica: "rica", prepara: "prepara", extra: "extra", grupo: "grupo", poetas: "poetas", padres: "curas", oficiais: "oficiales", exílio: "exilio", cobra: "cobra", imposto: "impuesto", pesado: "pesado", quinto: "quinto",
               derrama: "derrama (cobro de impuestos atrasados)", cobrança: "cobro", reagir: "reaccionar", sonham: "sueñan",
               livre: "libre", alferes: "alférez (oficial de bajo rango)", apelido: "apodo", denuncia: "denuncia",
               troca: "cambio (em troca: a cambio)", perdão: "perdón", dívidas: "deudas", assume: "asume", culpa: "culpa",
               morre: "muere", forca: "horca", nasce: "nace", herói: "héroe", feriado: "feriado" },
      questions: [
        ["¿De qué trabaja Tiradentes?", ["es cura y dentista", "es poeta y dentista", "es alférez y dentista"], "es alférez y dentista"],
        ["¿Qué recibe Silvério dos Reis a cambio de la denuncia?", ["el perdón de sus deudas", "el exilio en vez de la horca", "una parte de los impuestos"], "el perdón de sus deudas"],
        ["¿Qué pasa con los otros conspiradores?", ["casi todos mueren en la horca", "casi todos reciben el perdón", "casi todos van al exilio"], "casi todos van al exilio"]
      ],
      vf: [
        ["O grupo sonha com uma universidade.", "verdadeiro"],
        ["Tiradentes morre em Minas Gerais.", "falso", "morre na forca, no Rio de Janeiro"],
        ["Tiradentes tem filhos.", "não se diz"],
        ["Um homem do grupo conta o plano ao governo.", "verdadeiro"],
        ["A população de Minas paga impostos a Portugal.", "verdadeiro"]
      ],
      hunt: { label: "Tocá los verbos regulares en presente", targets: ["fica", "cobra", "prepara", "decide", "sonham", "trabalha", "denuncia", "recebe", "recebem", "assume", "morre", "nasce", "transforma"] } },

    { id: "i-06", series: "idee", week: 6, level: "A1", emoji: "🐟", title: "Um sermão para os peixes",
      tema: "filosofía", grammar: "presente de los verbos irregulares (dizer, querer, fazer, ver, saber, dar)",
      text: "São Luís do Maranhão, 1654. Na cidade, os colonos portugueses vivem do trabalho de indígenas escravizados. O padre jesuíta Antônio Vieira diz nos sermões que isso é pecado, mas ninguém quer ouvir.\n\n" +
        "No dia de Santo Antônio, Vieira sobe ao púlpito e faz uma coisa estranha: fala aos peixes. Os homens não querem ouvir? Então os peixes ouvem.\n\n" +
        "Claro, o sermão não é para os peixes. Vieira diz que no mar os peixes grandes comem os pequenos. Todos na igreja veem a mensagem: na colônia é igual. Os ricos e poderosos comem os pobres.\n\n" +
        "Vieira sabe que as palavras são perigosas, mas não tem medo. Os colonos ficam furiosos, e poucos anos depois expulsam Vieira e os jesuítas do Maranhão. Mas os sermões dele ficam. Séculos depois, Fernando Pessoa dá a Vieira um título: «imperador da língua portuguesa».",
      gloss: { colonos: "colonos", estranha: "extraña", jesuíta: "jesuita", jesuítas: "jesuitas", colônia: "colonia", ricos: "ricos", palavras: "palabras", escravizados: "esclavizados", padre: "cura", sermões: "sermones", pecado: "pecado",
               ninguém: "nadie", ouvir: "escuchar", ouvem: "escuchan", sobe: "sube", púlpito: "púlpito",
               coisa: "cosa", peixes: "peces", veem: "ven", poderosos: "poderosos", pobres: "pobres", perigosas: "peligrosas",
               medo: "miedo", ficam: "se quedan; quedan", expulsam: "expulsan", séculos: "siglos",
               imperador: "emperador", língua: "lengua" },
      questions: [
        ["¿Qué es un pecado para Vieira?", ["no escuchar los sermones", "tener miedo de hablar", "vivir del trabajo esclavo"], "vivir del trabajo esclavo"],
        ["¿Qué quiere decir la imagen de los peces grandes que comen a los chicos?", ["que los ricos se comen a los pobres", "que los colonos no quieren escuchar", "que los indígenas viven de la pesca"], "que los ricos se comen a los pobres"],
        ["¿Qué hacen los colonos pocos años después?", ["liberan a los indígenas esclavizados", "le dan a Vieira un título", "echan a Vieira y a los jesuitas"], "echan a Vieira y a los jesuitas"]
      ],
      vf: [
        ["Vieira fala aos peixes no dia de Santo Antônio.", "verdadeiro"],
        ["Vieira tem medo dos colonos.", "falso", "mas não tem medo"],
        ["Vieira escreve mais de duzentos sermões.", "não se diz"],
        ["O rei de Portugal lê os sermões de Vieira.", "não se diz"],
        ["Vieira fala a língua dos indígenas.", "não se diz"]
      ],
      hunt: { label: "Tocá los verbos irregulares", targets: ["diz", "é", "quer", "querem", "faz", "são", "veem", "sabe", "tem", "dá"], neutral: ["sobe", "ouvir", "ouvem"] } },

    { id: "i-07", series: "idee", week: 7, level: "A1", emoji: "⛓️", title: "Dois artigos, trezentos anos",
      tema: "historia", grammar: "números y fechas, en presente",
      text: "Durante mais de trezentos anos, o Brasil recebe quase cinco milhões de africanos escravizados, mais que qualquer outro país das Américas.\n\n" +
        "O fim chega devagar. Em 1850, uma lei proíbe o tráfico de escravos. Em 1871, outra lei dá a liberdade aos filhos das mulheres escravizadas. Mas centenas de milhares de pessoas continuam no trabalho escravo. Nas cidades, o movimento abolicionista cresce: jornais, poetas, advogados e fugas em massa.\n\n" +
        "No domingo, dia 13 de maio de 1888, a princesa Isabel assina a Lei Áurea. A lei tem só dois artigos. O primeiro declara o fim da escravidão no Brasil; o segundo anula as leis contrárias. Cerca de setecentas mil pessoas ganham a liberdade.\n\n" +
        "O Brasil é o último país das Américas a abolir a escravidão. E depois? Os antigos escravizados não recebem terra, escola nem dinheiro. A lei tem dois artigos; falta o terceiro.",
      gloss: { escravizados: "esclavizados", escravizadas: "esclavizadas", qualquer: "cualquier", devagar: "despacio",
               lei: "ley", continuam: "siguen", declara: "declara", dinheiro: "dinero", milhares: "miles", movimento: "movimiento", poetas: "poetas", setecentas: "setecientas", ganham: "ganan", liberdade: "libertad", proíbe: "prohíbe", tráfico: "tráfico", escravos: "esclavos", escravo: "esclavo",
               centenas: "cientos", cresce: "crece", jornais: "diarios", advogados: "abogados", fugas: "fugas",
               massa: "masa (em massa: en masa)", assina: "firma", escravidão: "esclavitud", anula: "anula",
               último: "último", abolir: "abolir", terra: "tierra", falta: "falta" },
      questions: [
        ["¿Qué prohíbe la ley de 1850?", ["toda la esclavitud", "las fugas de esclavos", "el tráfico de esclavos"], "el tráfico de esclavos"],
        ["¿Qué hace la ley de 1871?", ["libera a las mujeres esclavizadas", "libera a los hijos de las esclavas", "les da escuela a los hijos de esclavas"], "libera a los hijos de las esclavas"],
        ["¿Cuánta gente gana la libertad en 1888?", ["casi cinco millones", "unas setecientas mil", "unas trescientas mil"], "unas setecientas mil"]
      ],
      vf: [
        ["A princesa Isabel assina a lei num domingo.", "verdadeiro"],
        ["O segundo artigo da lei dá terra aos antigos escravizados.", "falso", "o segundo anula as leis contrárias"],
        ["A princesa Isabel é abolicionista desde jovem.", "não se diz"],
        ["A Lei Áurea é um texto muito curto.", "verdadeiro"],
        ["Os filhos das escravizadas ganham a liberdade em 1850.", "falso", "Em 1871, outra lei dá a liberdade aos filhos das mulheres escravizadas"]
      ],
      hunt: { label: "Tocá los números escritos con letras", targets: ["trezentos", "cinco", "milhões", "dois", "setecentas", "mil", "primeiro", "segundo", "terceiro"], neutral: ["um", "uma", "centenas", "milhares"] } },

    { id: "i-08", series: "idee", week: 8, level: "A1", emoji: "✏️", title: "Ler a palavra, ler o mundo",
      tema: "filosofía", grammar: "preguntas, ir + infinitivo y estar + gerundio",
      text: "Angicos, no sertão do Rio Grande do Norte, 1963. Numa sala simples, cerca de trezentos trabalhadores estão aprendendo a ler. Muitos têm mais de quarenta anos. O professor é Paulo Freire, um educador de Pernambuco.\n\n" +
        "Como ele ensina? Não começa com frases de livros para crianças. Começa com uma conversa: O que vocês fazem? Onde moram? O que é um salário justo? Depois, com palavras da vida dos alunos, como «tijolo», o grupo descobre as sílabas e forma palavras novas.\n\n" +
        "Para Freire, ler não é só juntar letras. Quem lê a palavra também está lendo o mundo. E quem lê o mundo vai querer mudar o mundo.\n\n" +
        "Em quarenta horas, os alunos estão lendo e escrevendo. O governo vai levar o método para todo o país. Mas em 1964 chega um golpe militar, e Freire vai para a prisão e depois para o exílio. No Chile, ele escreve a «Pedagogia do Oprimido», hoje um clássico da educação no mundo inteiro.",
      gloss: { "letras": "letras", "palavra": "palabra", sertão: "sertón (interior seco del nordeste)", trabalhadores: "trabajadores", aprendendo: "aprendiendo",
               ensina: "enseña", começa: "empieza", crianças: "niños", moram: "viven", salário: "salario",
               tijolo: "ladrillo", descobre: "descubre", sílabas: "sílabas", juntar: "juntar", lendo: "leyendo",
               mudar: "cambiar", escrevendo: "escribiendo", levar: "llevar", golpe: "golpe", prisão: "prisión",
               exílio: "exilio", oprimido: "oprimido", inteiro: "entero" },
      questions: [
        ["¿Con qué empieza Freire sus clases?", ["con frases de libros para chicos", "con una charla sobre la vida diaria", "con las letras y las sílabas"], "con una charla sobre la vida diaria"],
        ["Para Freire, ¿qué hace quien lee la palabra?", ["lee también el mundo", "junta letras y sílabas", "aprende en cuarenta horas"], "lee también el mundo"],
        ["¿Qué le pasa a Freire después del golpe de 1964?", ["va preso y después al exilio", "lleva el método a todo el país", "escribe un libro en la cárcel"], "va preso y después al exilio"]
      ],
      vf: [
        ["Muitos alunos de Angicos têm mais de quarenta anos.", "verdadeiro"],
        ["Freire escreve a «Pedagogia do Oprimido» em Pernambuco.", "falso", "No Chile, ele escreve a «Pedagogia do Oprimido»"],
        ["Os alunos de Angicos pagam pelas aulas.", "não se diz"],
        ["Os trabalhadores aprendem a ler em quarenta dias.", "falso", "Em quarenta horas, os alunos estão lendo e escrevendo"],
        ["Freire mora dez anos no Chile.", "não se diz"]
      ],
      hunt: { label: "Tocá los gerundios", targets: ["aprendendo", "lendo", "escrevendo"] } },

    { id: "i-09", series: "idee", week: 9, level: "A2", emoji: "⛵", title: "De Lisboa até a Índia",
      tema: "historia", grammar: "preposiciones de lugar y movimiento (em, a, para, de, por, até)",
      text: "Em julho de 1497, quatro navios saem de Lisboa. O comandante é Vasco da Gama, e o plano é difícil e novo: chegar à Índia por mar.\n\n" +
        "Os navios descem pela costa da África e entram no oceano, longe da terra, por um caminho que nenhum europeu conhece bem. Em novembro passam pelo cabo da Boa Esperança, no sul do continente, e sobem pela costa oriental até Melinde. Lá, um piloto local ajuda os portugueses a atravessar o oceano Índico.\n\n" +
        "Em maio de 1498, depois de dez meses no mar, os navios chegam a Calicute. A Europa finalmente tem um caminho para as especiarias do Oriente, sem passar pelas mãos de árabes e venezianos.\n\n" +
        "A volta para Lisboa é terrível: o escorbuto mata muitos homens, e mais da metade da tripulação não volta para casa. Mas Portugal está agora no centro de um novo mapa do mundo. Em 1572, Camões transforma a viagem num poema épico: «Os Lusíadas».",
      gloss: { navios: "barcos", saem: "salen", descem: "bajan", longe: "lejos", nenhum: "ningún",
               cabo: "cabo", esperança: "esperanza", sobem: "suben", oriental: "oriental", costa: "costa", oceano: "océano", local: "local", meses: "meses", poema: "poema", terra: "tierra", árabes: "árabes", piloto: "piloto",
               atravessar: "atravesar", especiarias: "especias", mãos: "manos", escorbuto: "escorbuto",
               mata: "mata", metade: "mitad", tripulação: "tripulación", mapa: "mapa", épico: "épico" },
      questions: [
        ["¿Por dónde pasan los barcos en noviembre?", ["por el sur de África", "por la costa de Melinde", "por el océano Índico"], "por el sur de África"],
        ["¿Quién ayuda a cruzar el océano Índico?", ["un piloto de Melinde", "un mercader de Venecia", "un comandante árabe"], "un piloto de Melinde"],
        ["¿Qué gana Europa con este viaje?", ["un acuerdo con los venecianos", "un camino propio a las especias", "un puerto propio en la India"], "un camino propio a las especias"]
      ],
      vf: [
        ["Os navios chegam a Calicute em maio de 1498.", "verdadeiro"],
        ["Vasco da Gama sai de Lisboa com dez navios.", "falso", "quatro navios saem de Lisboa"],
        ["Vasco da Gama fala árabe.", "não se diz"],
        ["Menos da metade dos homens volta para Lisboa.", "verdadeiro"],
        ["Camões escreve sobre a viagem de Vasco da Gama.", "verdadeiro"]
      ],
      hunt: { label: "Tocá las preposiciones unidas a un artículo", targets: ["pela", "pelas", "pelo", "no", "da", "do", "à", "num"] } },

    { id: "i-10", series: "idee", week: 10, level: "A2", emoji: "👑", title: "O rei que mora no Rio",
      tema: "historia", grammar: "el presente, los posesivos y los demostrativos",
      text: "Em 1808 a cidade do Rio de Janeiro recebe uma visita que ninguém espera: o príncipe regente de Portugal (o futuro rei Dom João), sua família e toda a sua corte. Eles fogem de Napoleão, que invade o seu país.\n\n" +
        "Este fato muda a história do Brasil. Naquele tempo o Brasil é uma colônia e não pode ter fábricas, jornais nem universidades. Agora o príncipe mora aqui, e esta cidade é a capital do império português. Dom João abre os portos aos navios de outros países, cria um banco, uma biblioteca e um jardim botânico.\n\n" +
        "Muitos brasileiros pensam: «Esta terra é nossa. Por que as decisões vêm de Lisboa?» Em 1821 o rei volta para Portugal, mas seu filho Pedro fica. Um ano depois, o Brasil é um país independente, e aquele filho é o seu primeiro imperador.",
      gloss: { "colônia": "colonia", "império": "imperio", "invade": "invade", ninguém: "nadie", rei: "rey", príncipe: "príncipe", regente: "regente (gobierna en nombre de su madre, la reina)", corte: "corte (la gente que vive con el rey)", fogem: "huyen", fato: "hecho",
               jornais: "diarios", portos: "puertos", navios: "barcos", cria: "crea", terra: "tierra", fica: "se queda",
               muda: "cambia", mora: "vive", vêm: "vienen", imperador: "emperador", fábricas: "fábricas", espera: "espera" },
      questions: [
        ["¿Por qué el príncipe regente de Portugal va a Río?", ["porque Napoleón invade su país", "porque los brasileños lo llaman", "porque la corte elige otra capital"], "porque Napoleón invade su país"],
        ["¿Qué hace Dom João en Brasil?", ["abre los puertos y crea un banco", "declara la independencia", "crea fábricas y universidades"], "abre los puertos y crea un banco"],
        ["¿Quién es el primer emperador de Brasil?", ["el propio Dom João", "un hijo de Napoleón", "el hijo de Dom João"], "el hijo de Dom João"]
      ],
      vf: [
        ["O rei volta para Portugal em 1821.", "verdadeiro"],
        ["Antes de 1808 o Brasil tem muitas universidades.", "falso", "não pode ter fábricas, jornais nem universidades"],
        ["A viagem de Lisboa ao Rio dura três meses.", "não se diz"],
        ["O príncipe chega ao Rio sozinho.", "falso", "o príncipe regente de Portugal (o futuro rei Dom João), sua família e toda a sua corte"],
        ["O Brasil é independente desde 1808.", "falso", "Em 1821 o rei volta para Portugal … Um ano depois, o Brasil é um país independente"]
      ],
      hunt: { label: "Tocá los posesivos y los demostrativos", targets: ["sua", "seu", "nossa", "este", "esta", "aquele", "naquele"] } },

    { id: "i-11", series: "idee", week: 11, level: "A2", emoji: "📜", title: "Sair da vida, entrar na história",
      tema: "política", grammar: "pretérito perfeito",
      text: "Getúlio Vargas governou o Brasil durante quase vinte anos, em dois períodos, e até hoje divide os brasileiros.\n\n" +
        "Chegou ao poder em 1930, com uma revolução. Em 1937 fechou o Congresso e criou o Estado Novo, uma ditadura com censura e polícia política. Mas também criou o salário mínimo, a carteira de trabalho e as leis trabalhistas. Para milhões de trabalhadores, Vargas virou o «pai dos pobres». Para os adversários, foi só um ditador.\n\n" +
        "Em 1945 os generais tiraram Vargas do poder. Cinco anos depois, ele voltou, agora pelo voto do povo. Em 1953 criou a Petrobras. Mas a crise política cresceu, e em agosto de 1954 os generais exigiram a renúncia dele.\n\n" +
        "Na manhã de 24 de agosto, no Palácio do Catete, Vargas deu um tiro no próprio coração. Deixou uma carta, e uma frase dela ficou famosa: «saio da vida para entrar na História». O povo saiu às ruas, chorou e atacou jornais da oposição.",
      gloss: { governou: "gobernó", divide: "divide", poder: "poder", fechou: "cerró", criou: "creó", ditadura: "dictadura",
               censura: "censura", salário: "salario", carteira: "libreta (carteira de trabalho: libreta de trabajo)",
               trabalhistas: "laborales", virou: "se volvió", adversários: "adversarios", ditador: "dictador",
               tiraram: "sacaron", generais: "generales", leis: "leyes", mínimo: "mínimo", períodos: "períodos", voltou: "volvió", voto: "voto", cresceu: "creció", exigiram: "exigieron",
               renúncia: "renuncia", tiro: "tiro", próprio: "propio", coração: "corazón", deixou: "dejó",
               carta: "carta", ficou: "quedó", saio: "salgo", chorou: "lloró", atacou: "atacó" },
      questions: [
        ["¿Qué creó Vargas en 1937?", ["la empresa Petrobras", "una revolución contra el Congreso", "una dictadura con censura"], "una dictadura con censura"],
        ["¿Cómo volvió Vargas al poder después de 1945?", ["por el voto del pueblo", "con otra revolución", "con ayuda de los generales"], "por el voto del pueblo"],
        ["¿Cómo dejó Vargas el poder en 1945?", ["lo sacaron los generales", "se fue solo y dejó una carta", "se pegó un tiro en el palacio"], "lo sacaron los generales"]
      ],
      vf: [
        ["Vargas criou a Petrobras em 1953.", "verdadeiro"],
        ["Vargas chegou ao poder pela primeira vez com uma eleição.", "falso", "Chegou ao poder em 1930, com uma revolução"],
        ["Vargas escreveu a carta na noite de 23 de agosto.", "não se diz"],
        ["Vargas governou o país duas vezes.", "verdadeiro"],
        ["Os generais leram a carta de Vargas.", "não se diz"]
      ],
      hunt: { label: "Tocá los verbos en pretérito perfeito", targets: ["governou", "chegou", "fechou", "criou", "virou", "foi", "tiraram", "voltou", "cresceu", "exigiram", "deu", "deixou", "ficou", "saiu", "chorou", "atacou"] } },

    { id: "i-12", series: "idee", week: 12, level: "A2", emoji: "🎩", title: "Lisboa, 1871: as conferências proibidas",
      tema: "política", grammar: "imperativo con você, verbos reflexivos y pretérito perfeito",
      text: "Imagine Lisboa em 1871. Um grupo de jovens escritores se reúne e se pergunta: por que Portugal está tão atrasado na Europa? Entre eles estão Antero de Quental e Eça de Queirós.\n\n" +
        "Eles decidiram falar em público. No Casino Lisbonense, organizaram uma série de conferências sobre política, religião, literatura e ensino. Antero falou das causas da decadência dos povos da península. Eça defendeu o realismo: para ele, a literatura precisa mostrar a sociedade como ela é, sem esconder nada.\n\n" +
        "Depois de cinco conferências, o governo se assustou e proibiu as outras.\n\n" +
        "Mas não se preocupe com Eça: a proibição não calou o escritor. Nos anos seguintes, ele escreveu romances que mostram a hipocrisia da sociedade portuguesa: «O Crime do Padre Amaro», «O Primo Basílio», «Os Maias».\n\n" +
        "Quer conhecer o Portugal do século 19? Esqueça os livros de história por um momento. Leia Eça.",
      gloss: { imagine: "imaginá", escritores: "escritores", reúne: "reúne", atrasado: "atrasado", decidiram: "decidieron",
               organizaram: "organizaron", conferências: "conferencias", ensino: "enseñanza", causas: "causas",
               decadência: "decadencia", povos: "pueblos", península: "península", defendeu: "defendió",
               esconder: "esconder", grupo: "grupo", religião: "religión", século: "siglo", série: "serie", assustou: "asustó", proibiu: "prohibió", preocupe: "preocupes",
               proibição: "prohibición", calou: "calló", seguintes: "siguientes", romances: "novelas",
               hipocrisia: "hipocresía", esqueça: "olvidate de", leia: "leé" },
      questions: [
        ["¿Qué pregunta se hace el grupo de jóvenes escritores?", ["por qué el gobierno los prohíbe", "por qué nadie lee sus novelas", "por qué Portugal está atrasado"], "por qué Portugal está atrasado"],
        ["¿Qué defendió Eça en su conferencia?", ["la enseñanza", "la religión", "el realismo"], "el realismo"],
        ["¿De qué habló Antero de Quental?", ["de la decadencia de la península", "del realismo en la literatura", "de la hipocresía de los portugueses"], "de la decadencia de la península"]
      ],
      vf: [
        ["As conferências foram no Casino Lisbonense.", "verdadeiro"],
        ["O governo proibiu as cinco primeiras conferências.", "falso", "Depois de cinco conferências, o governo se assustou e proibiu as outras"],
        ["Eça e Antero foram amigos a vida toda.", "não se diz"],
        ["O público pagou para ouvir as conferências.", "não se diz"],
        ["Antero também escreveu romances.", "não se diz"]
      ],
      hunt: { label: "Tocá los imperativos", targets: ["imagine", "preocupe", "esqueça", "leia"] } },

    { id: "i-13", series: "idee", week: 13, level: "A2", emoji: "🛂", title: "O cônsul que disse não",
      tema: "historia", grammar: "todo lo de la estación: presente, estar + gerundio, ir + infinitivo, pretérito perfeito e imperativo",
      text: "Bordeaux, junho de 1940. O exército alemão está entrando na França, e milhares de refugiados chegam à cidade: judeus, opositores do nazismo, famílias inteiras. Todos querem a mesma coisa: um visto para Portugal e, de lá, um navio para a América.\n\n" +
        "O cônsul português em Bordeaux é Aristides de Sousa Mendes. As ordens de Lisboa são claras: o ditador Salazar não quer judeus nem refugiados sem pátria. Aristides passou três dias na cama, doente, sem saber o que fazer. Depois, tomou uma decisão: vai dar vistos a todos, sem perguntar religião nem nacionalidade.\n\n" +
        "Durante dias, ele assinou vistos sem parar, com a ajuda da família e de amigos. Milhares de pessoas escaparam.\n\n" +
        "Salazar não perdoou. Aristides perdeu a carreira e morreu pobre, em 1954. Só em 1966 Israel reconheceu o seu gesto, com o título de Justo entre as Nações. Portugal precisou de mais tempo: em 2021, o nome dele entrou no Panteão Nacional.\n\n" +
        "Pense nisso: um homem, uma caneta, uma escolha.",
      gloss: { exército: "ejército", alemão: "alemán", refugiados: "refugiados", judeus: "judíos", opositores: "opositores",
               inteiras: "enteras", visto: "visa", vistos: "visas", navio: "barco", cônsul: "cónsul", ordens: "órdenes",
               ditador: "dictador", pátria: "patria", doente: "enfermo", tomou: "tomó", assinou: "firmó",
               escaparam: "escaparon", perdoou: "perdonó", perdeu: "perdió", carreira: "carrera", reconheceu: "reconoció",
               gesto: "gesto", justo: "justo", precisou: "necesitó", panteão: "panteón", caneta: "lapicera",
               escolha: "elección" },
      questions: [
        ["¿Qué quieren los refugiados que llegan a Bordeaux?", ["quedarse a vivir en Portugal", "volver a Alemania por Francia", "llegar a América por Portugal"], "llegar a América por Portugal"],
        ["¿Qué decide Aristides después de tres días?", ["dar visas a familia y amigos", "dar visas a todos", "consultar antes a Lisboa"], "dar visas a todos"],
        ["¿Qué pasó en Portugal en 2021?", ["Aristides fue nombrado Justo", "Aristides entró en el Panteón", "Aristides recuperó la carrera"], "Aristides entró en el Panteón"]
      ],
      vf: [
        ["Israel reconheceu Aristides em 1966.", "verdadeiro"],
        ["Aristides assinou todos os vistos sozinho.", "falso", "com a ajuda da família e de amigos"],
        ["Aristides fala cinco línguas.", "não se diz"],
        ["Salazar perdoou Aristides depois da guerra.", "falso", "Salazar não perdoou"],
        ["Os refugiados chegaram a Bordeaux de trem.", "não se diz"]
      ],
      hunt: { label: "Tocá los verbos en pretérito perfeito", targets: ["passou", "tomou", "assinou", "escaparam", "perdoou", "perdeu", "morreu", "reconheceu", "precisou", "entrou"] } },

    { id: "i-14", series: "idee", week: 14, level: "A2", emoji: "🦀", title: "A fome não cai do céu",
      tema: "política", grammar: "verbos con preposición: precisar de, gostar de, esquecer-se de, depender de, falar de",
      text: "Recife, anos 30. Uma fábrica chama um médico jovem, Josué de Castro, para examinar os operários. O patrão diz que são preguiçosos: trabalham pouco e dormem em pé. Josué olha para eles, olha para o prato deles e dá o diagnóstico: «A doença dessa gente é fome». Não precisam de remédio, precisam de comida. A fábrica não gostou do resultado, e o médico perdeu o emprego.\n\n" +
        "O assunto não é novo para ele. Nasceu perto do mangue, onde os pobres pescam caranguejos na lama, e nunca se esqueceu deles.\n\n" +
        "Em 1946 publicou «Geografia da fome», um mapa do Brasil feito de pratos vazios. O livro fala de duas coisas incômodas. A primeira: a fome é um tabu, como o sexo; as pessoas educadas não gostam de falar dela. A segunda: não cai do céu, como a chuva. Depende de quem tem a terra e do que planta. Onde só cresce cana para vender, falta feijão no prato.\n\n" +
        "O livro saiu em mais de vinte e cinco línguas. Em 1964, a ditadura tirou os direitos políticos de Josué, e ele morreu em Paris, em 1973, com saudade do Recife.\n\n" +
        "Para uma fome natural, basta ter pena. Para esta, é preciso perguntar outra coisa: quem ganha com ela?",
      gloss: { fome: "hambre", operários: "obreros", patrão: "patrón", examinar: "examinar", preguiçosos: "vagos", prato: "plato",
               pratos: "platos", doença: "enfermedad", resultado: "resultado", emprego: "empleo", assunto: "asunto, tema",
               mangue: "manglar", pescam: "pescan", caranguejos: "cangrejos", lama: "barro", mapa: "mapa", vazios: "vacíos",
               incômodas: "incómodas", tabu: "tabú", sexo: "sexo", educadas: "educadas, finas", cai: "cae", terra: "tierra",
               planta: "planta (de plantar)", cresce: "crece", cana: "caña", línguas: "lenguas", basta: "alcanza con", pena: "lástima",
               ganha: "gana", ditadura: "dictadura" },
      questions: [
        ["¿Qué pasó después del diagnóstico?", ["los obreros perdieron el empleo", "el patrón les dio más comida", "el médico perdió el empleo"], "el médico perdió el empleo"],
        ["¿Con qué compara Josué el tabú del hambre?", ["con la lluvia", "con la enfermedad", "con el sexo"], "con el sexo"],
        ["Donde solo crece caña, ¿por qué hay hambre, según él?", ["porque se planta para vender", "porque la lluvia no alcanza", "porque nadie quiere plantar"], "porque se planta para vender"]
      ],
      vf: [
        ["«Geografia da fome» saiu em muitas línguas.", "verdadeiro"],
        ["Para Josué, a fome depende só da chuva.", "falso", "Depende de quem tem a terra e do que planta"],
        ["O patrão da fábrica leu o livro de Josué.", "não se diz"],
        ["Josué morreu longe da sua cidade.", "verdadeiro"],
        ["Josué nasceu perto de gente muito pobre.", "verdadeiro"]
      ],
      hunt: { label: "Tocá los verbos que piden *de*", targets: ["precisam", "gostou", "esqueceu", "gostam", "depende"] } },

    { id: "i-15", series: "idee", week: 15, level: "A2", emoji: "🐂", title: "O boi que voou",
      tema: "historia", grammar: "imperfeito para el fondo y la costumbre, perfeito para lo que pasó",
      text: "No século 17, o Recife era holandês, e quem mandava ali era um conde alemão, Maurício de Nassau. Era um governador estranho para a época: gostava de ciência, trazia pintores da Europa e deixava rezar os católicos e os judeus.\n\n" +
        "Também gostava de obras. Fez uma ponte enorme, que custou uma fortuna, e ficou sem dinheiro. No dia da festa, 28 de fevereiro de 1644, o conde queria duas coisas: aplausos e dinheiro. Então prometeu que naquela tarde um boi ia voar.\n\n" +
        "Todo mundo sabia que os bois não voam. Mas ninguém ficou em casa. A multidão atravessou a ponte, e cada pessoa pagou para passar, na ida e na volta. Enquanto uns riam e outros faziam apostas, apareceu um boi lá no alto. E voou! Era um couro cheio de palha, e ia de um lado para o outro preso numas cordas.\n\n" +
        "Ninguém pediu o dinheiro de volta. O conde recuperou uma parte dos gastos e, poucos meses depois, voltou para a Europa. A ponte ainda está lá; quer dizer, outra ponte, no mesmo lugar.\n\n" +
        "Ele enganou o povo? Talvez não: todos sabiam. A pergunta é outra. Por que a gente paga com gosto por um milagre e reclama quando paga por uma ponte?",
      gloss: { século: "siglo", conde: "conde", estranho: "raro", época: "época", rezar: "rezar", judeus: "judíos", obras: "obras",
               fortuna: "fortuna", aplausos: "aplausos", prometeu: "prometió", boi: "buey", bois: "bueyes", voar: "volar", voam: "vuelan",
               voou: "voló", multidão: "multitud", atravessou: "cruzó", riam: "se reían", apostas: "apuestas", alto: "alto",
               couro: "cuero", cheio: "lleno", palha: "paja", preso: "atado", cordas: "sogas", recuperou: "recuperó", gastos: "gastos",
               meses: "meses", enganou: "engañó", povo: "pueblo", gosto: "gusto", milagre: "milagro", reclama: "protesta" },
      questions: [
        ["¿Para qué prometió el conde un buey volador?", ["para organizar unas apuestas", "para pagarles a los pintores", "para cobrar el paso por el puente"], "para cobrar el paso por el puente"],
        ["¿Por qué era raro Nassau para su época?", ["hacía pagar a judíos y católicos", "dejaba rezar a judíos y católicos", "mandaba a los pintores a Europa"], "dejaba rezar a judíos y católicos"],
        ["¿Qué hizo la gente al ver el truco?", ["no reclamó la plata", "pidió la plata de vuelta", "cruzó de vuelta sin pagar"], "no reclamó la plata"]
      ],
      vf: [
        ["Cada pessoa pagou duas vezes para passar pela ponte.", "verdadeiro"],
        ["O boi que passou por cima da ponte estava vivo.", "falso", "Era um couro cheio de palha"],
        ["O conde comeu o boi depois da festa.", "não se diz"],
        ["O conde era holandês.", "falso", "quem mandava ali era um conde alemão"],
        ["A ponte de hoje é a mesma de Nassau.", "falso", "outra ponte, no mesmo lugar"]
      ],
      hunt: { label: "Tocá los verbos en imperfeito", targets: ["era", "mandava", "gostava", "trazia", "deixava", "queria", "ia", "sabia", "riam", "faziam", "sabiam"] } },

    { id: "i-16", series: "idee", week: 16, level: "A2", emoji: "🕯️", title: "Proibido falar com Bento",
      tema: "filosofía", grammar: "pronombres de objeto: o, a, lhe, -lo, -la, com ele",
      text: "Amsterdã, 27 de julho de 1656. Na sinagoga, alguém lê um papel em voz alta. Está em português, porque ali rezam famílias que fugiram da Inquisição de Portugal. O papel fala de um rapaz de vinte e três anos, Bento de Espinosa. A partir de hoje, ninguém pode falar com ele nem lhe escrever; ninguém pode ajudá-lo, ficar com ele debaixo do mesmo teto ou ler um texto dele.\n\n" +
        "Por quê? O papel fala de «horrendas heresias», mas não as explica. Outros castigos duravam um dia ou um mês. Este não terminou nunca.\n\n" +
        "Bento deixou o comércio da família, aprendeu a polir lentes e escreveu. Uma universidade alemã lhe ofereceu um cargo, com uma condição: não incomodar a religião. Ele o recusou.\n\n" +
        "O deus de Espinosa não nos vigia nem nos castiga: é a natureza inteira. E o medo, dizia ele, é a melhor ferramenta de quem manda; por isso, o Estado existe para nos deixar livres.\n\n" +
        "Em 2015, em Amsterdã, a comunidade discutiu o castigo outra vez. Decidiu mantê-lo.\n\n" +
        "Quem expulsou Bento conhecia bem a perseguição. Morava ali com permissão e tinha medo de perdê-la. Esse medo explica o castigo. Mas basta para desculpá-lo?",
      gloss: { sinagoga: "sinagoga", voz: "voz", rezam: "rezan", fugiram: "huyeron", "ajudá-lo": "ayudarlo", debaixo: "debajo",
               teto: "techo", horrendas: "horrendas", heresias: "herejías", castigos: "castigos", castigo: "castigo", duravam: "duraban",
               terminou: "terminó", comércio: "comercio", polir: "pulir", lentes: "lentes", ofereceu: "ofreció", cargo: "cargo",
               incomodar: "molestar", religião: "religión", recusou: "rechazó", deus: "dios", vigia: "vigila", castiga: "castiga",
               natureza: "naturaleza", medo: "miedo", ferramenta: "herramienta", manda: "manda", existe: "existe", livres: "libres",
               discutiu: "discutió", "mantê-lo": "mantenerlo", expulsou: "expulsó", perseguição: "persecución", permissão: "permiso",
               "perdê-la": "perderlo (el permiso)", basta: "alcanza", "desculpá-lo": "disculparlo" },
      questions: [
        ["¿Por qué estaba en portugués el papel?", ["Bento solo entendía portugués", "allí rezaban familias portuguesas", "lo mandó la Inquisición"], "allí rezaban familias portuguesas"],
        ["¿Qué hizo Espinosa con el cargo que le ofrecieron?", ["lo aceptó con una condición", "no lo aceptó", "lo dejó por el comercio"], "no lo aceptó"],
        ["¿Qué hizo la comunidad en 2015?", ["terminó con el castigo", "confirmó el castigo", "explicó por fin el castigo"], "confirmó el castigo"]
      ],
      vf: [
        ["Espinosa aprendeu a trabalhar com lentes.", "verdadeiro"],
        ["Para Espinosa, Deus vigia os homens.", "falso", "O deus de Espinosa não nos vigia nem nos castiga"],
        ["A família de Bento saiu da cidade com ele.", "não se diz"],
        ["Bento tinha vinte e três anos quando o expulsaram.", "verdadeiro"],
        ["Bento escreveu uma resposta à comunidade.", "não se diz"]
      ],
      hunt: { label: "Tocá los verbos con el pronombre pegado", targets: ["ajudá-lo", "mantê-lo", "perdê-la", "desculpá-lo"] } },

    { id: "i-17", series: "idee", week: 17, level: "B1", emoji: "🌫️", title: "O rei que voltará",
      tema: "historia", grammar: "futuro do presente: promesas y profecías",
      text: "Portugal, 1578. O rei Dom Sebastião tem vinte e quatro anos, não tem filhos e atravessa o mar com o seu exército para conquistar o Marrocos. Em Alcácer-Quibir, num dia só, perde a batalha e desaparece. Dois anos depois, Portugal tem outro rei: o da Espanha.\n\n" +
        "Ninguém contou como ele morreu. Então o povo inventou outra coisa: o rei não morreu, está escondido. Voltará numa manhã de nevoeiro, trará a justiça, e Portugal será livre e grande outra vez.\n\n" +
        "Voltaram quatro. Nos vinte e cinco anos seguintes, quatro homens disseram: «sou eu». Um deles era padeiro. Não se pareciam com o rei, e quase todos acabaram na forca.\n\n" +
        "O túmulo de Dom Sebastião fica em Lisboa, no mosteiro dos Jerónimos. Em cima dele, uma frase em latim diz que ali está o rei, «se a notícia é verdadeira». Nem o túmulo tem certeza.\n\n" +
        "A espera também atravessou o mar. Trezentos anos depois, no sertão da Bahia, os homens de Canudos ainda cantavam versos sobre a volta de Dom Sebastião.\n\n" +
        "Vocês dirão que isso é coisa do passado. Mas pensem no último político que prometeu: «eu resolverei», «tudo será diferente», «vocês verão». Ele não explicou como. E havia nevoeiro.",
      gloss: { exército: "ejército", conquistar: "conquistar", batalha: "batalla", desaparece: "desaparece", povo: "pueblo",
               escondido: "escondido", nevoeiro: "niebla", justiça: "justicia", livre: "libre", seguintes: "siguientes",
               padeiro: "panadero", pareciam: "parecían", acabaram: "terminaron", forca: "horca", túmulo: "tumba", mosteiro: "monasterio",
               latim: "latín", verdadeira: "verdadera", certeza: "certeza", espera: "espera", sertão: "sertón (el interior seco)",
               versos: "versos", volta: "vuelta", político: "político", prometeu: "prometió", resolverei: "resolveré" },
      questions: [
        ["¿Qué le pasó a Portugal dos años después de la batalla?", ["lo gobernó un hijo de Sebastián", "lo gobernó el rey de España", "quedó sin rey por veinticinco años"], "lo gobernó el rey de España"],
        ["¿Qué tiene de raro la tumba del rey?", ["la frase duda de que esté el rey", "la frase dice que el rey volverá", "la frase avisa que está vacía"], "la frase duda de que esté el rey"],
        ["¿Qué tienen que ver los hombres de Canudos con esta historia?", ["uno de ellos dijo ser el rey", "fueron soldados de ese rey", "cantaban la vuelta del rey"], "cantaban la vuelta del rey"]
      ],
      vf: [
        ["Quatro homens disseram que eram o rei.", "verdadeiro"],
        ["Dom Sebastião deixou um filho pequeno.", "falso", "não tem filhos"],
        ["O padeiro falava latim.", "não se diz"],
        ["O povo não aceitou a morte do rei.", "verdadeiro"],
        ["Os quatro homens eram iguais ao rei.", "falso", "Não se pareciam com o rei"]
      ],
      hunt: { label: "Tocá los verbos en futuro", targets: ["voltará", "trará", "será", "dirão", "resolverei", "verão"] } },

    { id: "i-18", series: "idee", week: 18, level: "B1", emoji: "🪶", title: "Três respostas em Rouen",
      tema: "filosofía", grammar: "condicional: lo que uno haría en el lugar del otro",
      text: "Rouen, França, 1562. Três tupinambás do Brasil visitam a cidade. Os franceses mostram a eles as ruas, o luxo e o rei, Carlos IX, que tinha doze anos. Depois alguém pergunta o que acharam mais estranho.\n\n" +
        "O filósofo Montaigne conta que estava lá. Os três deram três respostas; ele esqueceu uma, e sentia muito.\n\n" +
        "A primeira: por que homens altos, fortes e armados obedeciam a uma criança? Eles escolheriam para chefe um dos soldados.\n\n" +
        "A segunda: na língua deles, os homens são «metades» uns dos outros. E naquela cidade eles viram metades cheias de tudo e outras metades que pediam comida na porta, magras de fome. O estranho era a paciência dos pobres. Eles, naquele lugar, não aguentariam: pegariam os ricos pelo pescoço ou poriam fogo nas casas.\n\n" +
        "Naquele tempo, todos chamavam os tupinambás de canibais. Montaigne não negava isso. Comer um morto é horrível, dizia; mas queimar um vivo por causa da religião, como faziam os seus vizinhos, seria civilizado? Cada um, dizia, chama de barbárie o que não é seu costume.\n\n" +
        "O texto termina com uma piada: tudo isso não estaria nada mal, mas eles não usam calças!\n\n" +
        "E hoje? O que eles achariam estranho na sua rua?",
      gloss: { tupinambás: "tupinambás (un pueblo indígena)", luxo: "lujo", filósofo: "filósofo", respostas: "respuestas",
               armados: "armados", obedeciam: "obedecían", chefe: "jefe", soldados: "soldados", metades: "mitades", cheias: "llenas",
               magras: "flacas", fome: "hambre", estranho: "raro", paciência: "paciencia", aguentariam: "aguantarían", ricos: "ricos",
               pescoço: "cuello", poriam: "pondrían", fogo: "fuego", canibais: "caníbales", negava: "negaba", queimar: "quemar",
               vivo: "vivo", morto: "muerto", religião: "religión", vizinhos: "vecinos", civilizado: "civilizado", barbárie: "barbarie",
               costume: "costumbre", piada: "chiste", calças: "pantalones" },
      questions: [
        ["¿Qué les llamó la atención del rey?", ["que viviera rodeado de tanto lujo", "que hombres armados le obedecieran", "que fuera tan alto y fuerte"], "que hombres armados le obedecieran"],
        ["¿Qué pasó con la tercera respuesta?", ["Montaigne se la olvidó", "la prohibió la censura", "nadie la pudo traducir"], "Montaigne se la olvidó"],
        ["¿De quién se burla la broma final?", ["de los que juzgan por la ropa", "de los indígenas que andan sin ropa", "de los pobres que no tienen ropa"], "de los que juzgan por la ropa"]
      ],
      vf: [
        ["Os tupinambás escolheriam um soldado como chefe.", "verdadeiro"],
        ["Para os três, era normal que uma criança mandasse nos soldados.", "falso", "por que homens altos, fortes e armados obedeciam a uma criança?"],
        ["Os três tupinambás voltaram para o Brasil.", "não se diz"],
        ["Montaigne esqueceu as três respostas.", "falso", "ele esqueceu uma"],
        ["O rei conversou muito tempo com os três.", "não se diz"]
      ],
      hunt: { label: "Tocá los verbos en condicional", targets: ["escolheriam", "aguentariam", "pegariam", "poriam", "seria", "estaria", "achariam"] } },

    { id: "i-19", series: "idee", week: 19, level: "B1", emoji: "🌾", title: "A melhor herança do inimigo",
      tema: "política", grammar: "comparativos y superlativos: mais… do que, tão… quanto, melhor, pior, a mais difícil",
      text: "Amílcar Cabral era agrônomo. Nos anos 50, andou de aldeia em aldeia pela Guiné, que era colônia portuguesa, para contar quanto arroz e quanto amendoim cada família plantava. No fim, conhecia aquela terra melhor do que o governador. Com esse mapa na cabeça, fundou um partido e começou uma guerra contra Portugal.\n\n" +
        "Para os portugueses, foi a guerra mais difícil da África. Cabral tinha muito menos armas do que eles, mas tinha as aldeias.\n\n" +
        "Nas zonas livres, o partido abriu escolas, e aí veio a pergunta: em que língua ensinar? O crioulo era muito mais falado do que o português. O português era a língua dos patrões, dos impostos e da polícia. A resposta de Cabral surpreendeu os companheiros: a língua, disse, é uma das melhores coisas que os «tugas» nos deixaram. («Tugas» é o nome menos carinhoso dos portugueses.)\n\n" +
        "Para ele, uma língua não é uma bandeira: é uma ferramenta, tão útil quanto uma enxada, e serve para estudar medicina e para falar com o mundo. Outros pensam o contrário: a língua do dono seria a prisão mais segura, porque a gente a leva na cabeça.\n\n" +
        "Cabral morreu assassinado em 1973. No ano seguinte, os capitães portugueses, cansados daquela guerra, acabaram com a ditadura em Lisboa. Quem libertou quem?",
      gloss: { agrônomo: "agrónomo", aldeia: "aldea", aldeias: "aldeas", colônia: "colonia", amendoim: "maní", plantava: "plantaba",
               terra: "tierra", governador: "gobernador", mapa: "mapa", fundou: "fundó", partido: "partido", guerra: "guerra",
               armas: "armas", livres: "libres", crioulo: "criollo (la lengua)", patrões: "patrones", impostos: "impuestos",
               resposta: "respuesta", surpreendeu: "sorprendió", companheiros: "compañeros", carinhoso: "cariñoso", bandeira: "bandera",
               ferramenta: "herramienta", útil: "útil", enxada: "azada", medicina: "medicina", dono: "dueño", prisão: "cárcel",
               segura: "segura", assassinado: "asesinado", seguinte: "siguiente", capitães: "capitanes", acabaram: "terminaron",
               ditadura: "dictadura", libertou: "liberó" },
      questions: [
        ["¿Qué ventaja tenía Cabral en la guerra?", ["tenía más armas", "tenía al gobernador de su lado", "conocía cada aldea"], "conocía cada aldea"],
        ["¿Qué era para él una lengua?", ["una herramienta", "la bandera del país", "la cárcel del pueblo"], "una herramienta"],
        ["¿Qué insinúa la última pregunta?", ["que la guerra también liberó a Portugal", "que Portugal liberó a Guinea sin pelear", "que Cabral murió sin liberar a su pueblo"], "que la guerra también liberó a Portugal"]
      ],
      vf: [
        ["O crioulo era mais falado do que o português.", "verdadeiro"],
        ["Cabral tinha mais armas do que os portugueses.", "falso", "Cabral tinha muito menos armas do que eles"],
        ["Cabral escreveu poemas em crioulo.", "não se diz"],
        ["Para Cabral, era bom ensinar em português.", "verdadeiro"],
        ["A ditadura em Portugal acabou depois da morte de Cabral.", "verdadeiro"]
      ],
      hunt: { label: "Tocá las palabras que comparan", targets: ["melhor", "mais", "menos", "melhores", "tão", "quanto"] } },

    { id: "i-20", series: "idee", week: 20, level: "B1", emoji: "🐸", title: "Quem falta em «todos»?",
      tema: "política", grammar: "indefinidos y negación: todo, tudo, ninguém, nenhum, algum, nada, também não",
      text: "San Francisco, 1945. Cinquenta países escrevem a Carta das Nações Unidas. Das cento e sessenta pessoas que a assinaram, só quatro eram mulheres. Uma era brasileira: Bertha Lutz, bióloga, especialista em sapos, que antes brigou pelo voto feminino no Brasil.\n\n" +
        "A Carta falava dos direitos do homem. Bertha perguntou pelas mulheres. A resposta era sempre a mesma: «homem» quer dizer todo mundo, não falta ninguém. Então não há nenhum problema em escrever também «mulheres», dizia ela. E aí apareciam todos os problemas.\n\n" +
        "Muita gente acha que essa ideia nasceu nos países ricos. Foi ao contrário. A delegada dos Estados Unidos avisou que pedir alguma coisa para as mulheres seria muito vulgar. A inglesa também não ajudou em nada: dizia que as mulheres já estavam lá em cima, porque ela era ministra. «Isso só mostra que a senhora chegou», respondeu Bertha. Quem ficou do lado dela? Algumas latino-americanas, como Minerva Bernardino, da República Dominicana, e Isabel Pinto de Vidal, do Uruguai.\n\n" +
        "No fim, a Carta diz: «igualdade de direitos dos homens e das mulheres». São poucas palavras e não mudaram tudo. Mas, desde aquele dia, nenhum governo pode dizer que ninguém avisou.\n\n" +
        "Faça a prova. Quando alguém diz «todos», quem aparece na sua cabeça? E quem você esqueceu?",
      gloss: { carta: "carta", assinaram: "firmaron", bióloga: "bióloga", sapos: "sapos", brigou: "peleó", feminino: "femenino",
               voto: "voto", direitos: "derechos", resposta: "respuesta", falta: "falta", apareciam: "aparecían", ricos: "ricos",
               contrário: "revés", delegada: "delegada", avisou: "avisó", vulgar: "vulgar", igualdade: "igualdad", governo: "gobierno",
               prova: "prueba", ministra: "ministra", mostra: "muestra", respondeu: "respondió" },
      questions: [
        ["¿Qué le contestaban a Bertha?", ["que no era el momento de votar", "que había que esperar a otros países", "que «hombre» ya incluía a todos"], "que «hombre» ya incluía a todos"],
        ["¿Qué pasaba cuando ella pedía agregar una sola palabra?", ["nadie veía ningún problema", "aparecían todos los problemas", "todas las delegadas la apoyaban"], "aparecían todos los problemas"],
        ["¿Qué contesta el texto a los que dicen «eso cambió poco»?", ["que todo cambió de un día para otro", "que ya nadie puede decir que no sabía", "que pocas palabras no cambian nada"], "que ya nadie puede decir que no sabía"]
      ],
      vf: [
        ["Bertha estudava os sapos.", "verdadeiro"],
        ["Quase metade das pessoas que assinaram a Carta eram mulheres.", "falso", "Das cento e sessenta pessoas que a assinaram, só quatro eram mulheres"],
        ["Bertha votou pela primeira vez em 1945.", "não se diz"],
        ["Minerva Bernardino também era bióloga.", "não se diz"],
        ["A ministra inglesa mudou de ideia no fim.", "não se diz"]
      ],
      hunt: { label: "Tocá los indefinidos y las negaciones", targets: ["todo", "ninguém", "nenhum", "todos", "alguma", "nada", "algumas", "tudo", "alguém"] } },

    { id: "i-21", series: "idee", week: 21, level: "B1", emoji: "✒️", title: "Quem escreveu o quê?",
      tema: "política", grammar: "tinha + participio (lo que había pasado antes) y tenho + participio (lo que viene pasando)",
      text: "Lisboa, 1972. Durante meses, três escritoras, as três chamadas Maria, tinham se encontrado toda semana para ler em voz alta o que cada uma tinha escrito. Daí saiu um livro, «Novas Cartas Portuguesas». Falava de tudo o que a ditadura tinha calado: a guerra na África, a pobreza, o corpo das mulheres, o poder dos maridos.\n\n" +
        "A censura levou três dias para proibi-lo: era «imoral». E a polícia fez a pergunta que a polícia sempre faz: quem escreveu o quê? Queria separar as três e achar a culpada das páginas mais fortes. Maria Isabel Barreno, Maria Teresa Horta e Maria Velho da Costa não disseram. O livro era das três, e as três tinham escrito tudo.\n\n" +
        "Quando o julgamento começou, em outubro de 1973, alguns exemplares já tinham saído de Portugal às escondidas, e houve protestos em Paris e em Nova York. Em 7 de maio de 1974, doze dias depois da Revolução dos Cravos, o juiz decidiu que o livro não era imoral.\n\n" +
        "A ditadura tinha acabado, e elas já podiam contar. Não contaram. Desde então, muita gente tem procurado pistas no estilo de cada carta. As três já morreram, e o segredo tem resistido.\n\n" +
        "A gente quer saber quem é o autor para dar um prêmio, para vender ou para prender. E você, por que quer saber?",
      gloss: { escritoras: "escritoras", encontrado: "encontrado", calado: "callado", ditadura: "dictadura", guerra: "guerra",
               pobreza: "pobreza", poder: "poder", maridos: "maridos", censura: "censura", imoral: "inmoral", polícia: "policía",
               separar: "separar", culpada: "culpable", julgamento: "juicio", exemplares: "ejemplares", escondidas: "escondidas",
               protestos: "protestas", juiz: "juez", acabado: "terminado", pistas: "pistas", estilo: "estilo", autor: "autor",
               prêmio: "premio", prender: "meter preso", segredo: "secreto", resistido: "resistido" },
      questions: [
        ["¿Para qué quería la policía saber quién escribió cada parte?", ["para prohibir solo unas páginas", "para encontrar a la más culpable", "para darle un premio a la autora"], "para encontrar a la más culpable"],
        ["¿Qué había cambiado cuando el juez decidió?", ["ya había caído la dictadura", "ya se sabía quién lo escribió", "ya habían muerto las autoras"], "ya había caído la dictadura"],
        ["¿De qué hablaba el libro?", ["del juicio contra las tres Marías", "de temas que estaban callados", "de la Revolución de los Claveles"], "de temas que estaban callados"]
      ],
      vf: [
        ["O livro falava da guerra na África.", "verdadeiro"],
        ["A censura proibiu o livro depois de um ano.", "falso", "A censura levou três dias para proibi-lo"],
        ["O juiz tinha lido o livro em Paris.", "não se diz"],
        ["Elas contaram o segredo depois da ditadura.", "falso", "A ditadura tinha acabado, e elas já podiam contar. Não contaram."],
        ["O juiz decidiu antes da revolução.", "falso", "doze dias depois da Revolução dos Cravos, o juiz decidiu"]
      ],
      hunt: { label: "Tocá los participios", targets: ["encontrado", "escrito", "calado", "saído", "acabado", "procurado", "resistido"] } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
