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
 * Un texto por semana (1-13); en las semanas 1-4 los verbos que no son ser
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
        ["¿Qué es un heterónimo para Pessoa?", ["otro poeta, con su vida y su estilo", "un nombre falso", "un amigo de Lisboa"], "otro poeta, con su vida y su estilo"],
        ["¿Cómo es Álvaro de Campos?", ["moderno e intenso", "simple y tranquilo", "clásico y serio"], "moderno e intenso"],
        ["¿Qué coincidencia señala el texto?", ["«pessoa» quiere decir «persona»", "los tres poetas son de Roma", "Caeiro es médico"], "«pessoa» quiere decir «persona»"]
      ],
      vf: [
        ["Ricardo Reis é médico.", "verdadeiro"],
        ["Alberto Caeiro é engenheiro.", "falso", "Alberto Caeiro é um poeta do campo"],
        ["Pessoa é professor em Lisboa.", "não se diz"]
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
        ["¿Cuál es la primera capital de Brasil?", ["Salvador", "Río de Janeiro", "Brasilia"], "Salvador"],
        ["¿Desde cuándo es Brasilia la capital?", ["desde 1960", "desde 1763", "desde 1549"], "desde 1960"],
        ["¿Qué capital fue la del oro de Minas?", ["Río de Janeiro", "Salvador", "Brasilia"], "Río de Janeiro"]
      ],
      vf: [
        ["O Rio de Janeiro é a capital de 1763 a 1960.", "verdadeiro"],
        ["Brasília está perto do mar.", "falso", "no centro do país, longe do mar"],
        ["Salvador é a cidade mais bonita do Brasil.", "não se diz"]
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
        ["¿Qué día es el terremoto?", ["el 1 de noviembre, día de Todos los Santos", "un domingo de verano", "el día de Navidad"], "el 1 de noviembre, día de Todos los Santos"],
        ["¿Quién está al frente de la reconstrucción?", ["el futuro marqués de Pombal", "Voltaire", "el rey, desde las ruinas"], "el futuro marqués de Pombal"],
        ["¿Qué pregunta Voltaire?", ["por qué sufren los inocentes, si Dios es bueno", "quién reconstruye Lisboa", "dónde está el rey"], "por qué sufren los inocentes, si Dios es bueno"]
      ],
      vf: [
        ["As igrejas estão cheias de manhã.", "verdadeiro"],
        ["A Baixa nova tem ruas estreitas e irregulares.", "falso", "A Baixa nova é racional: ruas retas"],
        ["O rei de Portugal está em Lisboa nesse dia.", "não se diz"]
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
        ["¿Cuál es la señal secreta de la revolución?", ["una canción en la radio", "un clavel rojo", "un tanque en Lisboa"], "una canción en la radio"],
        ["¿Qué hace Celeste Caeiro?", ["le da un clavel a un soldado", "canta en la radio", "organiza a los capitanes"], "le da un clavel a un soldado"],
        ["¿Cómo es la guerra en África, según el texto?", ["larga e inútil", "corta y pacífica", "secreta y nueva"], "larga e inútil"]
      ],
      vf: [
        ["A canção do sinal é de Zeca Afonso.", "verdadeiro"],
        ["A ditadura é nova em 1974.", "falso", "tem quase cinquenta anos"],
        ["Celeste Caeiro é de Lisboa.", "não se diz"]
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
        ["¿Por qué se llama Tiradentes?", ["porque también trabaja de dentista", "porque es un poeta", "porque es de Minas Gerais"], "porque también trabaja de dentista"],
        ["¿Qué recibe Silvério dos Reis a cambio de la denuncia?", ["el perdón de sus deudas", "oro de Minas", "el exilio en África"], "el perdón de sus deudas"],
        ["¿Qué pasa con los otros conspiradores?", ["casi todos van al exilio en África", "mueren en la horca", "reciben un perdón total"], "casi todos van al exilio en África"]
      ],
      vf: [
        ["O grupo sonha com uma universidade.", "verdadeiro"],
        ["Tiradentes morre em Minas Gerais.", "falso", "morre na forca, no Rio de Janeiro"],
        ["Tiradentes tem filhos.", "não se diz"]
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
        ["¿Qué dice Vieira en sus sermones sobre el trabajo de los indígenas esclavizados?", ["que es pecado", "que es necesario", "que es justo"], "que es pecado"],
        ["¿Qué quiere decir la imagen de los peces grandes que comen a los chicos?", ["que en la colonia los ricos comen a los pobres", "que en el mar hay muchos peces", "que los peces escuchan mejor"], "que en la colonia los ricos comen a los pobres"],
        ["¿Qué hacen los colonos pocos años después?", ["expulsan a Vieira y a los jesuitas", "escuchan a Vieira", "liberan a los indígenas"], "expulsan a Vieira y a los jesuitas"]
      ],
      vf: [
        ["Vieira fala aos peixes no dia de Santo Antônio.", "verdadeiro"],
        ["Vieira tem medo dos colonos.", "falso", "mas não tem medo"],
        ["Vieira escreve mais de duzentos sermões.", "não se diz"]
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
        ["¿Qué prohíbe la ley de 1850?", ["el tráfico de esclavos", "la venta de tierras", "las fugas en masa"], "el tráfico de esclavos"],
        ["¿Qué hace la ley de 1871?", ["declara libres a los hijos de las mujeres esclavizadas", "prohíbe el tráfico de esclavos", "termina con la esclavitud"], "declara libres a los hijos de las mujeres esclavizadas"],
        ["¿Cuánta gente gana la libertad en 1888?", ["unas setecientas mil personas", "casi cinco millones de personas", "trescientas personas"], "unas setecientas mil personas"]
      ],
      vf: [
        ["A princesa Isabel assina a lei num domingo.", "verdadeiro"],
        ["O segundo artigo da lei dá terra aos antigos escravizados.", "falso", "o segundo anula as leis contrárias"],
        ["A princesa Isabel é abolicionista desde jovem.", "não se diz"]
      ],
      hunt: { label: "Tocá los números escritos con letras", targets: ["trezentos", "cinco", "milhões", "dois", "setecentas", "mil", "primeiro", "segundo", "terceiro"], neutral: ["um", "uma", "centenas", "milhares"] } },

    { id: "i-08", series: "idee", week: 8, level: "A1", emoji: "✏️", title: "Ler a palavra, ler o mundo",
      tema: "filosofía", grammar: "preguntas, ir + infinitivo y estar + gerundio",
      text: "Angicos, no sertão do Rio Grande do Norte, 1963. Numa sala simples, cerca de trezentos trabalhadores estão aprendendo a ler. Muitos têm mais de quarenta anos. O professor é Paulo Freire, um educador de Pernambuco.\n\n" +
        "Como ele ensina? Não começa com frases de livros para crianças. Começa com uma conversa: O que vocês fazem? Onde moram? O que é um salário justo? Depois, com palavras da vida dos alunos, como «tijolo», o grupo descobre as sílabas e forma palavras novas.\n\n" +
        "Para Freire, ler não é só juntar letras. Quem lê a palavra também está lendo o mundo. E quem lê o mundo vai querer mudar o mundo.\n\n" +
        "Em quarenta horas, os alunos estão lendo e escrevendo. O governo vai levar o método para todo o país. Mas em 1964 chega um golpe militar, e Freire vai para a prisão e depois para o exílio. No Chile, ele escreve a «Pedagogia do Oprimido», hoje um clássico da educação no mundo inteiro.",
      gloss: { sertão: "sertón (interior seco del nordeste)", trabalhadores: "trabajadores", aprendendo: "aprendiendo",
               ensina: "enseña", começa: "empieza", crianças: "niños", moram: "viven", salário: "salario",
               tijolo: "ladrillo", descobre: "descubre", sílabas: "sílabas", juntar: "juntar", lendo: "leyendo",
               mudar: "cambiar", escrevendo: "escribiendo", levar: "llevar", golpe: "golpe", prisão: "prisión",
               exílio: "exilio", oprimido: "oprimido", inteiro: "entero" },
      questions: [
        ["¿Con qué empieza Freire sus clases?", ["con una conversación sobre la vida de los alumnos", "con frases de libros para chicos", "con el alfabeto"], "con una conversación sobre la vida de los alumnos"],
        ["Para Freire, ¿qué hace quien lee la palabra?", ["también lee el mundo", "solo junta letras", "aprende otra lengua"], "también lee el mundo"],
        ["¿Qué le pasa a Freire después del golpe de 1964?", ["va a la cárcel y después al exilio", "lleva el método a todo el país", "vuelve a Angicos"], "va a la cárcel y después al exilio"]
      ],
      vf: [
        ["Muitos alunos de Angicos têm mais de quarenta anos.", "verdadeiro"],
        ["Freire escreve a «Pedagogia do Oprimido» em Pernambuco.", "falso", "No Chile, ele escreve a «Pedagogia do Oprimido»"],
        ["Os alunos de Angicos pagam pelas aulas.", "não se diz"]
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
        ["¿Por dónde pasan los barcos en noviembre?", ["por el cabo de Buena Esperanza", "por Venecia", "por Calicut"], "por el cabo de Buena Esperanza"],
        ["¿Quién ayuda a cruzar el océano Índico?", ["un piloto local de Melinde", "Camões", "un mercader veneciano"], "un piloto local de Melinde"],
        ["¿Qué gana Europa con este viaje?", ["un camino a las especias sin intermediarios", "una nueva colonia en Brasil", "un poema épico"], "un camino a las especias sin intermediarios"]
      ],
      vf: [
        ["Os navios chegam a Calicute em maio de 1498.", "verdadeiro"],
        ["Vasco da Gama sai de Lisboa com dez navios.", "falso", "quatro navios saem de Lisboa"],
        ["Vasco da Gama fala árabe.", "não se diz"]
      ],
      hunt: { label: "Tocá las preposiciones unidas a un artículo", targets: ["pela", "pelas", "pelo", "no", "da", "do", "à", "num"] } },

    { id: "i-10", series: "idee", week: 10, level: "A2", emoji: "👑", title: "O rei que mora no Rio",
      tema: "historia", grammar: "el presente, los posesivos y los demostrativos",
      text: "Em 1808 a cidade do Rio de Janeiro recebe uma visita que ninguém espera: o príncipe regente de Portugal (o futuro rei Dom João), sua família e toda a sua corte. Eles fogem de Napoleão, que invade o seu país.\n\n" +
        "Este fato muda a história do Brasil. Naquele tempo o Brasil é uma colônia e não pode ter fábricas, jornais nem universidades. Agora o príncipe mora aqui, e esta cidade é a capital do império português. Dom João abre os portos aos navios de outros países, cria um banco, uma biblioteca e um jardim botânico.\n\n" +
        "Muitos brasileiros pensam: «Esta terra é nossa. Por que as decisões vêm de Lisboa?» Em 1821 o rei volta para Portugal, mas seu filho Pedro fica. Um ano depois, o Brasil é um país independente, e aquele filho é o seu primeiro imperador.",
      gloss: { ninguém: "nadie", rei: "rey", príncipe: "príncipe", regente: "regente (gobierna en nombre de su madre, la reina)", corte: "corte (la gente que vive con el rey)", fogem: "huyen", fato: "hecho",
               jornais: "diarios", portos: "puertos", navios: "barcos", cria: "crea", terra: "tierra", fica: "se queda",
               muda: "cambia", mora: "vive", vêm: "vienen", imperador: "emperador", fábricas: "fábricas", espera: "espera" },
      questions: [
        ["¿Por qué el príncipe regente de Portugal va a Río?", ["porque Napoleón invade su país", "porque quiere conocer Brasil", "porque los brasileños lo llaman"], "porque Napoleón invade su país"],
        ["¿Qué hace Dom João en Brasil?", ["abre los puertos y crea un banco", "cierra los diarios", "declara la independencia"], "abre los puertos y crea un banco"],
        ["¿Quién es el primer emperador de Brasil?", ["Pedro, el hijo del rey", "Dom João", "Napoleón"], "Pedro, el hijo del rey"]
      ],
      vf: [
        ["O rei volta para Portugal em 1821.", "verdadeiro"],
        ["Antes de 1808 o Brasil tem muitas universidades.", "falso", "não pode ter fábricas, jornais nem universidades"],
        ["A viagem de Lisboa ao Rio dura três meses.", "não se diz"]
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
        ["¿Qué creó Vargas en 1937?", ["el Estado Novo, una dictadura", "Petrobras", "el voto popular"], "el Estado Novo, una dictadura"],
        ["¿Cómo volvió Vargas al poder después de 1945?", ["por el voto del pueblo", "con una revolución", "con un golpe militar"], "por el voto del pueblo"],
        ["¿Cómo dejó Vargas el poder en 1945?", ["lo sacaron los generales", "perdió una elección", "se fue solo, y dejó una carta de despedida"], "lo sacaron los generales"]
      ],
      vf: [
        ["Vargas criou a Petrobras em 1953.", "verdadeiro"],
        ["Vargas chegou ao poder pela primeira vez com uma eleição.", "falso", "Chegou ao poder em 1930, com uma revolução"],
        ["Vargas escreveu a carta na noite de 23 de agosto.", "não se diz"]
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
        ["¿Qué pregunta se hace el grupo de jóvenes escritores?", ["por qué Portugal está tan atrasado en Europa", "quién va a ser el próximo rey", "dónde publicar sus novelas"], "por qué Portugal está tan atrasado en Europa"],
        ["¿Qué defendió Eça en su conferencia?", ["el realismo", "la monarquía", "la religión"], "el realismo"],
        ["¿De qué habló Antero de Quental?", ["de por qué decayeron los pueblos de la península", "del realismo en las novelas", "de la vida privada del rey"], "de por qué decayeron los pueblos de la península"]
      ],
      vf: [
        ["As conferências foram no Casino Lisbonense.", "verdadeiro"],
        ["O governo proibiu as cinco primeiras conferências.", "falso", "Depois de cinco conferências, o governo se assustou e proibiu as outras"],
        ["Eça e Antero foram amigos a vida toda.", "não se diz"]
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
        ["¿Qué quieren los refugiados que llegan a Bordeaux?", ["una visa para Portugal y un barco para América", "quedarse en Francia", "volver a Alemania"], "una visa para Portugal y un barco para América"],
        ["¿Qué decide Aristides después de tres días?", ["dar visas a todos, sin preguntar religión", "obedecer a Salazar", "volver a Lisboa"], "dar visas a todos, sin preguntar religión"],
        ["¿Qué pasó en Portugal en 2021?", ["el nombre de Aristides entró en el Panteón", "Aristides recibió el título de Justo", "se abrió un museo en su casa de Bordeaux"], "el nombre de Aristides entró en el Panteón"]
      ],
      vf: [
        ["Israel reconheceu Aristides em 1966.", "verdadeiro"],
        ["Aristides assinou todos os vistos sozinho.", "falso", "com a ajuda da família e de amigos"],
        ["Aristides fala cinco línguas.", "não se diz"]
      ],
      hunt: { label: "Tocá los verbos en pretérito perfeito", targets: ["passou", "tomou", "assinou", "escaparam", "perdoou", "perdeu", "morreu", "reconheceu", "precisou", "entrou"] } }
  ];
})(typeof window !== "undefined" ? window : globalThis);
