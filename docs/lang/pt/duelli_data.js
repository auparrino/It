/*
 * Duelos de Rumo C1: dos formas que compiten.  Solo los datos: la lógica
 * (sesión, pista, lados) está en el núcleo, docs/js/duelli.js, que lee
 * window.DUELLI_DATA.
 *
 * Dos formas que compiten, mezcladas en la misma sesión.
 *
 * Intercalar funciona cuando las categorías se parecen entre sí (Brunmair &
 * Richter 2019, g = 0,42, y más cuanto más parecidas); pedir que expliques
 * por qué suma (Bisra et al. 2018, g = 0,55).  Cada oración trae la pista
 * que decide («cue», un pedazo de la oración): después de elegir la forma,
 * «¿qué te lo dijo?».  Cada duelo se abre cuando las dos formas ya se
 * enseñaron («week», según tools/pt/curriculo.py).
 *
 * Los duelos del portugués para hispanohablantes: ser/estar, por/para,
 * perfeito/imperfeito, perfeito simples/composto, seu/dele, indicativo/
 * subjuntivo, futuro do subjuntivo/infinitivo pessoal, la crase (à/a),
 * presente/futuro do subjuntivo (chegue/chegar), la correlación de tiempos
 * (venha/viesse y tiver/tivesse) y los conectores.  La Tanda 4 suma los
 * pares de cada temporada: o/a, de/do, mora/moramos, dois/duas, vendo/vindo,
 * muito/muita, tem/têm, no/em, fui/foi, vi/vim,
 * fale/fala (T1); o/lhe, falará/vai falar, tudo/todo, foi/está + participio,
 * tinha prendido/foi preso, estar/ficar (T2); tivesse/teria, ia/iria,
 * vende-se/vendem-se, há/a (T3); saíra/saísse, tinha/tenho feito, o/lhe en
 * la carta formal, alegar/reconhecer, norma/habla y próclise/ênclise (T4).
 * Los últimos cuatro van donde el castellano engaña: sair/saírem (29), o/ao
 * con verbos (35), havia/haviam (41) y dar/fazer (50).
 */
(function (root) {
  "use strict";

  // s: la oración con ___; a: la forma correcta; b: la que compite;
  // cue: lo que decide (un pedazo de la oración); why: la regla en una línea;
  // k: el lado del duelo (0 = la primera forma del título, 1 = la segunda);
  // no: las otras palabras que también valdrían como pista, para no ofrecerlas.
  function A(s, a, b, cue, why, no) { return { s: s, a: a, b: b, cue: cue, why: why, k: 0, no: no || [] }; }
  function B(s, a, b, cue, why, no) { return { s: s, a: a, b: b, cue: cue, why: why, k: 1, no: no || [] }; }

  var DUELLI = [
    // Semana 1: solo ser, estar y ter, sin contracciones ni presente regular
    // (llegan en las semanas 3 y 5).  El contraste que de verdad hace
    // tropezar, con la misma regla que la lección: lugares fijos, ficar (lo
    // más seguro; también ser o estar); eventos, ser; personas, estar.  Los ítems nuevos van al final: el repaso guarda
    // las tarjetas por índice.
    { id: "serestar", week: 1, title: "ser o estar", sub: "lo que algo es, dónde queda, o cómo y dónde está", items: [
      A("Eu ___ argentino, e a Bia é carioca.", "sou", "estou", "argentino", "Nacionalidad y origen: ser."),
      A("A Bia ___ médica e muito simpática.", "é", "está", "médica", "Profesión: ser.", ["simpática"]),
      A("O Rio ___ uma cidade muito bonita.", "é", "está", "cidade", "Definir, clasificar: ser.", ["bonita"]),
      A("O João e eu ___ irmãos e temos um gato.", "somos", "estamos", "irmãos", "Parentesco: ser."),
      A("A aula de português ___ hoje ou amanhã?", "é", "está", "aula", "Cuándo es un evento: ser."),
      A("Hoje ___ sábado, dia de feira.", "é", "está", "sábado", "Días y fechas: ser (*hoje é sábado*).", ["dia"]),
      A("Vocês ___ de Salvador, e o João?", "são", "estão", "de Salvador", "Origen: ser de."),
      A("O João ___ alto e muito simpático.", "é", "está", "simpático", "Rasgos de carácter y de aspecto: ser.", ["alto"]),
      A("A casa grande ___ de uma amiga carioca.", "é", "está", "de uma amiga", "Posesión: ser de."),
      A("A festa ___ sábado, em Botafogo.", "é", "está", "festa", "Cuándo y dónde es un evento (una fiesta, un show): ser."),
      B("O João e eu ___ cansados, mas a Bia não.", "estamos", "somos", "cansados", "Un estado de ahora: estar."),
      B("Onde você ___ agora? Em Copacabana?", "está", "é", "agora", "Dónde está una persona: estar.", ["Onde"]),
      B("A sopa ___ fria, não quente.", "está", "é", "fria", "Un estado que cambió (se enfrió): estar.", ["quente"]),
      B("A Bia e o João ___ em Ipanema agora.", "estão", "são", "agora", "Ubicación de personas: estar.", ["Ipanema"]),
      B("Cuidado, o café ___ muito quente!", "está", "é", "Cuidado", "Cómo está algo en este momento: estar.", ["quente"]),
      B("Hoje o mar em Copacabana ___ calmo e azul.", "está", "é", "Hoje", "El mar de hoy, no el de siempre: estar.", ["calmo", "azul"]),
      B("Nós ___ com fome, e a Bia também.", "estamos", "somos", "com fome", "*Estar com* fome, sede, frio, sono."),
      B("A Bia ___ doente e muito cansada hoje.", "está", "é", "doente", "Salud: estar.", ["cansada", "hoje"]),
      B("Hoje o banco ___ fechado, e o metrô também.", "está", "é", "fechado", "Cómo quedó (cerrado): estar.", ["Hoje"]),
      B("Hoje o céu ___ nublado em Copacabana.", "está", "é", "nublado", "El tiempo de hoy: estar.", ["Hoje"]),
      A("A festa ___ em Botafogo, um bairro tranquilo.", "é", "está", "festa",
        "Un evento se ubica con ser: *a festa é em Botafogo*. Ficar queda para lo fijo: *o bairro fica longe*."),
      A("O show ___ em Copacabana, com a Bia.", "é", "está", "show",
        "Un evento se ubica con ser: *o show é em Copacabana*. Lo que no se mueve (el estadio), mejor ficar."),
      A("Onde ___ a reunião? Em Botafogo.", "é", "está", "reunião",
        "Un evento se ubica con ser: *onde é a reunião?* Para un lugar fijo, ficar: *onde fica o escritório?*"),
      A("O casamento ___ perto ou longe daqui?", "é", "está", "casamento",
        "Un evento, cerca o lejos: *é perto*, *é longe*. Ficar es para lugares fijos: *o hotel fica perto*."),
      B("O Martín ___ em Copacabana agora, com a Bia.", "está", "é", "agora",
        "Una persona se mueve: dónde está va con estar. El barrio, que no se mueve, va con ficar: *Copacabana fica no Rio*.", ["Copacabana"]),
      B("A Bia ___ em casa hoje, com o gato.", "está", "é", "em casa",
        "Dónde está una persona: estar (*estou em casa*). La casa, que no se mueve, *fica* en Botafogo.", ["hoje"])
    ] },

    { id: "porpara", week: 9, title: "por o para", sub: "por dónde y por qué, o hacia dónde y para qué", items: [
      A("O João está apaixonado ___ uma carioca.", "por", "para", "apaixonado", "«Enamorado de» = *apaixonado por*."),
      A("Obrigado ___ tudo, de verdade!", "por", "para", "Obrigado", "Agradecer: *obrigado por*."),
      A("Obrigado ___ convite, eu vou sim!", "pelo", "para o", "Obrigado", "Agradecer: *obrigado por* + *o* = *pelo*. «Por o» no existe."),
      A("___ enquanto, eu moro com a Bia em Botafogo.", "Por", "Para", "enquanto", "«Por ahora» = *por enquanto*: fórmula fija."),
      A("Falo com a minha mãe ___ telefone.", "pelo", "para o", "telefone", "El medio: *pelo telefone* (o *por telefone*), con la contracción por + o."),
      A("A gente chega ___ volta das oito, beleza?", "por", "para", "volta das oito", "«A eso de las ocho» = *por volta das oito*: fórmula fija."),
      A("Obrigada ___ ajuda com a mudança!", "pela", "para a", "Obrigada", "*obrigada por* + *a* = *pela*: la contracción es obligatoria."),
      A("Custa ___ menos cem reais.", "pelo", "para o", "menos", "«Al menos, por lo menos» = *pelo menos*, sin «lo»."),
      A("Desculpa ___ não ligar ontem.", "por", "para", "Desculpa", "La causa: *desculpa por*."),
      A("Estou aqui ___ acaso, sem querer.", "por", "para", "acaso", "*Por acaso* = por casualidad."),
      B("Ela olha ___ mim e não diz nada.", "para", "por", "olha", "Mirar a alguien = *olhar para*: *ela olha para mim*, «me mira»."),
      B("O ônibus ___ São Paulo sai às oito.", "para", "por", "ônibus", "El destino: *o ônibus para São Paulo*."),
      B("Eu ligo ___ minha mãe todo domingo.", "para", "por", "ligo", "Llamar por teléfono a alguien = *ligar para*."),
      B("___ mim, o melhor bairro é Botafogo.", "Para", "Por", "mim", "Opinión: *para mim*."),
      B("Preciso do relatório ___ sexta-feira sem falta.", "para", "por", "sexta-feira", "El plazo: para."),
      B("A Bia já foi ___ casa?", "para", "por", "casa", "A la casa de uno: *ir para casa*."),
      B("A janela do meu quarto dá ___ uma praça.", "para", "por", "dá", "Una ventana que «da a» una plaza: *dar para*."),
      B("Ele trabalha ___ uma empresa alemã.", "para", "por", "trabalha", "Para quién trabajás: para."),
      B("Esse remédio é ___ dor de cabeça.", "para", "por", "remédio", "Para qué sirve algo: para."),
      B("Falta uma hora ___ começar o show.", "para", "por", "Falta", "Lo que falta hasta algo: *falta uma hora para*.")
    ] },

    { id: "passado", week: 15, title: "perfeito o imperfeito", sub: "el hecho o el fondo", items: [
      A("Quando eu morava em Recife, um dia ___ um tubarão na praia.", "vi", "via", "um dia", "*Um dia* recorta un hecho, aunque el fondo sea *morava*: perfeito.", ["Quando", "morava"]),
      A("De repente, ___ a luz no prédio todo.", "acabou", "acabava", "De repente", "Lo que pasa de golpe: perfeito."),
      A("Em 2014, a Copa do Mundo ___ no Brasil.", "foi", "era", "Em 2014", "Un hecho cerrado en el pasado: perfeito."),
      A("Toda noite a gente saía, mas naquela noite ___ em casa.", "ficou", "ficava", "naquela noite", "*Naquela noite* rompe la costumbre: una sola vez, perfeito.", ["Toda"]),
      A("Enquanto eu cozinhava, o telefone de casa ___.", "tocou", "tocava", "Enquanto eu cozinhava", "Lo que interrumpe la acción en curso: perfeito."),
      A("Ele ___ três anos em Lisboa.", "morou", "morava", "três anos", "Un período cerrado, con su duración: perfeito."),
      A("Ontem à noite a gente ___ até tarde.", "dançou", "dançava", "Ontem à noite", "Un hecho terminado: perfeito."),
      A("Naquele dia, ___ tudo errado.", "deu", "dava", "Naquele dia", "Lo que pasó una vez: perfeito."),
      A("Ano passado eu ___ Machado de Assis pela primeira vez.", "li", "lia", "pela primeira vez", "Una vez, terminado: perfeito.", ["passado"]),
      A("O Brasil ___ independente em 1822.", "ficou", "ficava", "em 1822", "Un cambio en una fecha: perfeito."),
      B("Em Recife, a gente ___ à praia todo domingo.", "ia", "foi", "todo domingo", "Hábito en el pasado: imperfeito."),
      B("Antigamente, a gente ___ em Niterói.", "morava", "morou", "Antigamente", "Cómo era antes: imperfeito."),
      B("Enquanto eu ___, o telefone tocou.", "cozinhava", "cozinhei", "Enquanto", "La acción en curso que otra interrumpe: imperfeito."),
      B("A casa dos meus avós ___ enorme e cheia de plantas.", "era", "foi", "enorme", "Una descripción: imperfeito."),
      B("Ontem, quando eu cheguei, a Bia ___ com fome.", "estava", "esteve", "quando eu cheguei", "*Ontem* no decide: así la encontré al llegar, es el fondo, imperfeito.", ["Ontem"]),
      B("Naquela época, ela sempre ___ cedo.", "acordava", "acordou", "sempre", "Hábito: imperfeito.", ["Naquela", "época"]),
      B("Eram oito horas e ___ muito no Centro.", "chovia", "choveu", "Eram oito horas", "El fondo de la escena: imperfeito."),
      B("Quando eu ___ pequeno, tinha medo do mar.", "era", "fui", "pequeno", "Edad y descripción en el pasado: imperfeito.", ["tinha"]),
      B("Ontem às oito da noite eu ainda ___ no trabalho.", "estava", "estive", "ainda", "*Ontem* no decide: *ainda* muestra algo en curso, imperfeito.", ["Ontem", "oito"]),
      B("O dia ___ lindo e o mar estava calmo.", "estava", "esteve", "o mar estava calmo", "Descripción del escenario: imperfeito.")
    ] },

    { id: "composto", week: 21, title: "perfeito simples o composto", sub: "comi o tenho comido", items: [
      A("Ontem eu ___ até as dez da noite.", "trabalhei", "tenho trabalhado", "Ontem", "Un hecho cerrado: perfeito simples."),
      A("Você já ___ feijoada alguma vez?", "comeu", "tem comido", "já", "«¿Alguna vez…?», «ya…»: perfeito simples (*já comeu*), no «ha comido».", ["alguma", "vez"]),
      A("Este ano eu ___ três vezes ao Rio.", "fui", "tenho ido", "três vezes", "Veces contadas: perfeito simples (*fui três vezes*)."),
      A("Hoje de manhã eu ___ um e-mail do chefe.", "recebi", "tenho recebido", "Hoje de manhã", "Una vez, hoy: perfeito simples («he recibido» = *recebi*)."),
      A("Ainda não ___ o filme novo do Walter Salles.", "vi", "tenho visto", "Ainda não", "*Ainda não* + perfeito simples: *ainda não vi*."),
      A("Nunca ___ tão bem como aqui!", "comi", "tenho comido", "Nunca", "*Nunca* + perfeito simples: «nunca he comido» = *nunca comi*."),
      A("Em 2019 eu ___ seis meses em Lisboa.", "morei", "tenho morado", "Em 2019", "Un período cerrado: perfeito simples."),
      A("Semana passada ___ com a Bia no telefone.", "falei", "tenho falado", "Semana passada", "Un hecho terminado: perfeito simples."),
      A("Quando você ___ ao Brasil pela primeira vez?", "veio", "tem vindo", "pela primeira vez", "Una vez: perfeito simples.", ["Quando"]),
      A("Já ___ ao Nordeste três vezes com a família.", "fui", "tenho ido", "três vezes", "Veces contadas: perfeito simples."),
      B("Ultimamente ___ muito, estou exausto.", "tenho trabalhado", "trabalhei", "Ultimamente", "Algo que se repite hasta hoy: perfeito composto."),
      B("Nos últimos meses, a gente ___ muito ao cinema.", "tem ido", "foi", "Nos últimos meses", "Una repetición que llega hasta hoy: perfeito composto."),
      B("Ultimamente ele ___ muito cansado, vive bocejando.", "tem estado", "esteve", "Ultimamente", "Un estado que dura hasta hoy: perfeito composto.", ["vive", "bocejando"]),
      B("Você ___ o jornal ultimamente?", "tem lido", "leu", "ultimamente", "Hábito reciente: perfeito composto."),
      B("Desde janeiro, eu ___ português com a Bia.", "tenho estudado", "estudei", "Desde janeiro", "*Desde* + algo que sigue pasando: perfeito composto."),
      B("Ultimamente, a inflação ___ um pouco a cada mês.", "tem subido", "subiu", "Ultimamente", "Un proceso que sigue hasta hoy: *tem subido*, «viene subiendo».", ["cada", "mês"]),
      B("O que você ___ de bom ultimamente?", "tem feito", "fez", "ultimamente", "«¿Qué andás haciendo?»: perfeito composto."),
      B("Desde que cheguei ao Rio, ___ cada vez mais.", "tem chovido", "choveu", "cada vez mais", "*Cada vez mais*: algo que viene creciendo hasta hoy, *tem chovido*.", ["Desde que cheguei"]),
      B("Ultimamente a gente ___ pouco, né?", "tem se falado", "se falou", "Ultimamente", "Algo que viene pasando: perfeito composto."),
      B("Desde o Carnaval, ela ___ muito na academia.", "tem malhado", "malhou", "Desde o Carnaval", "*Desde* + hábito que sigue: perfeito composto.")
    ] },

    { id: "seudele", week: 10, title: "seu o dele", sub: "de você o de otro", items: [
      A("Martín, essa mochila é ___?", "sua", "dela", "Martín", "Le hablás a Martín (você): *sua*."),
      A("Senhor, esse guarda-chuva é ___?", "seu", "dele", "Senhor", "Con *o senhor* también va *seu*: le hablás a él."),
      A("Bia, esses óculos são ___?", "seus", "dela", "Bia", "Le hablás a Bia: *seus* (de você)."),
      A("Dona Ana, essa bolsa é ___?", "sua", "dela", "Dona Ana", "Le hablás a la señora: *sua*."),
      A("Você tem caneta? Essa caneta azul é ___?", "sua", "dele", "Você tem", "Hablás con você: *sua*."),
      A("Moço, esse celular no chão é ___?", "seu", "dele", "Moço", "Le hablás al muchacho: *seu*."),
      A("Rafa, essas chaves na mesa são ___?", "suas", "dele", "Rafa", "Le hablás a Rafa: *suas*."),
      A("Oi, Lucas! Esse cachorro lindo é ___?", "seu", "dele", "Lucas", "Le hablás a Lucas: *seu*."),
      A("Senhora, essa mala grande é ___?", "sua", "dela", "Senhora", "Le hablás a la señora: *sua*."),
      A("Você está com frio? Esse casaco é ___?", "seu", "dele", "Você está com frio", "Hablás con você: *seu*."),
      B("A Bia está procurando a mochila. Essa mochila é ___?", "dela", "sua", "A Bia está procurando", "Hablás de Bia, no con ella: *dela* (evita la ambigüedad de *sua*)."),
      B("O João mora aqui. Esse carro é ___.", "dele", "seu", "O João mora aqui", "Hablás de João: *dele*."),
      B("Os meninos jogam bola na praia. A bola é ___.", "deles", "sua", "Os meninos", "De ellos: *deles*."),
      B("A Ana e a Clara estão no quiosque. As cadeiras são ___.", "delas", "suas", "A Ana e a Clara", "De ellas: *delas*."),
      B("Meu vizinho tem um cachorro enorme. O cachorro é ___.", "dele", "seu", "Meu vizinho", "De él: *dele*."),
      B("A professora está na sala. Esse livro é ___.", "dela", "seu", "A professora", "De ella: *dela*."),
      B("Meus pais têm uma casa em Búzios. A casa é ___.", "deles", "sua", "Meus pais", "De ellos: *deles*."),
      B("Aquele moço ali procura o celular. O celular é ___.", "dele", "seu", "Aquele moço", "De él: *dele*."),
      B("A Sofía toca violão. Esse violão é ___.", "dela", "seu", "A Sofía", "De ella: *dela*."),
      B("Os turistas procuram as malas. As malas são ___.", "deles", "suas", "Os turistas", "De ellos: *deles*.")
    ] },

    { id: "subjuntivo", week: 23, title: "indicativo o subjuntivo", sub: "lo que se afirma o lo que se desea", items: [
      A("Acho que ele ___ razão.", "tem", "tenha", "Acho que", "*Achar que* afirmativo: indicativo (a diferencia de *não acho que*)."),
      A("Sei que você ___ ocupado hoje.", "está", "esteja", "Sei que", "Un hecho que sabés: indicativo."),
      A("Tenho certeza de que ela ___ amanhã.", "vem", "venha", "Tenho certeza", "Certeza: indicativo."),
      A("Será que ela ___ hoje?", "vem", "venha", "Será que", "*Será que* pregunta, no desea: indicativo, como «¿vendrá?»."),
      A("Parece que ___ chover mais tarde.", "vai", "vá", "Parece que", "*Parece que* + indicativo."),
      A("Vejo que vocês ___ cansados hoje.", "estão", "estejam", "Vejo que", "Lo que ves: indicativo."),
      A("Com certeza ele ___ amanhã cedo.", "vem", "venha", "Com certeza", "Certeza: indicativo."),
      A("Acho que o show ___ às nove.", "começa", "comece", "Acho que", "Opinás que sí, con *acho que*: el verbo queda como siempre."),
      A("É claro que a gente ___ ir junto.", "pode", "possa", "É claro", "Evidencia: indicativo."),
      A("Ele diz que ___ muito cansado.", "está", "esteja", "diz que", "Lo que alguien afirma: indicativo."),
      B("Espero que você ___ bem.", "esteja", "está", "Espero que", "Deseo: subjuntivo."),
      B("Quero que vocês ___ cedo amanhã.", "cheguem", "chegam", "Quero que", "Querer que otro haga algo: subjuntivo."),
      B("Talvez ela ___ hoje à noite.", "venha", "vem", "Talvez", "*Talvez* antes del verbo: subjuntivo."),
      B("Duvido que ele ___ a verdade.", "saiba", "sabe", "Duvido que", "Duda: subjuntivo."),
      B("Talvez a Bia já ___ em casa.", "esteja", "está", "Talvez", "En castellano, «tal vez ya está»; *talvez* antes del verbo pide subjuntivo."),
      B("Não acho que ___ uma boa ideia.", "seja", "é", "Não acho", "*Achar* negado: subjuntivo."),
      B("Tomara que não ___ no fim de semana!", "chova", "chove", "Tomara", "*Tomara que* + subjuntivo."),
      B("É possível que o voo ___ atrasado.", "esteja", "está", "É possível", "Posibilidad: subjuntivo."),
      B("Peço que você ___ a porta, por favor.", "feche", "fecha", "Peço que", "Pedido: subjuntivo."),
      B("Sinto muito que você ___ doente.", "esteja", "está", "Sinto muito", "Sentimiento sobre algo: subjuntivo.")
    ] },

    { id: "futinf", week: 29, title: "futuro do subjuntivo o infinitivo pessoal", sub: "quando vocês fizerem o para vocês fazerem", items: [
      A("Quando você ___ ao Rio, me avisa.", "for", "ir", "Quando", "*Quando* + futuro: futuro do subjuntivo (*for*)."),
      A("Se vocês ___ tempo, passem lá em casa.", "tiverem", "terem", "Se", "*Se* + futuro: futuro do subjuntivo (*tiverem*)."),
      A("Assim que eu ___ o resultado, te ligo.", "souber", "saber", "Assim que", "*Assim que* + futuro: futuro do subjuntivo."),
      A("Faça como você ___, tanto faz.", "quiser", "querer", "como", "*Como* + futuro: futuro do subjuntivo (*como quiser*)."),
      A("Se a gente ___, a gente vai.", "puder", "poder", "Se", "*Se* + futuro: futuro do subjuntivo (*puder*)."),
      A("Quem ___ a resposta levanta a mão.", "souber", "saber", "Quem", "*Quem* + futuro: futuro do subjuntivo."),
      A("Sempre que você ___ ao Brasil, fique aqui em casa.", "vier", "vir", "Sempre que", "*Sempre que* + futuro: futuro do subjuntivo de *vir* (*vier*)."),
      A("Enquanto eu ___ aqui, pode contar comigo.", "estiver", "estar", "Enquanto", "*Enquanto* + futuro: futuro do subjuntivo."),
      A("Se ele ___ isso de novo, vou embora.", "disser", "dizer", "Se", "*Se* + futuro: futuro do subjuntivo (*disser*)."),
      A("Quando vocês ___ o trabalho, me mandem.", "fizerem", "fazerem", "Quando", "*Quando* + futuro: futuro do subjuntivo (*fizerem*)."),
      B("Liguei para vocês ___ as notícias por mim.", "saberem", "souberem", "para", "Después de preposición: infinitivo pessoal."),
      B("Antes de nós ___ embora, vamos jantar.", "irmos", "formos", "Antes de", "*Antes de* + infinitivo pessoal."),
      B("É melhor vocês ___ o que aconteceu.", "saberem", "souberem", "É melhor", "*É melhor* + infinitivo pessoal."),
      B("Comprei ingressos para nós ___ o show.", "vermos", "virmos", "para", "*Para* + infinitivo pessoal de *ver* (*vermos*); *virmos* es el futuro do subjuntivo."),
      B("Depois de vocês ___ o trabalho, podem sair.", "fazerem", "fizerem", "Depois de", "*Depois de* + infinitivo pessoal."),
      B("Sem eles ___ nada, a gente não decide.", "dizerem", "disserem", "Sem", "*Sem* + infinitivo pessoal."),
      B("É importante os alunos ___ presentes.", "estarem", "estiverem", "É importante", "*É importante* + infinitivo pessoal."),
      B("Até vocês ___ a resposta, esperem aqui.", "terem", "tiverem", "Até", "*Até* + infinitivo pessoal (o *até que* + subjuntivo presente)."),
      B("O professor pediu para os alunos ___ cedo.", "virem", "vierem", "pediu para", "*Pedir para* + infinitivo pessoal de *vir* (*virem*)."),
      B("Ao ___ a notícia, eles ficaram felizes.", "saberem", "souberem", "Ao", "*Ao* + infinitivo pessoal = al + infinitivo.")
    ] },

    { id: "crase", week: 36, title: "à o a", sub: "la crase: a + a", items: [
      A("Vou ___ praia de Ipanema no domingo.", "à", "a", "praia", "*Ir a* + *a praia*: à."),
      A("Cheguei ___ reunião meia hora atrasado.", "à", "a", "reunião", "*Chegar a* + *a reunião*: à."),
      A("A loja abre ___ nove horas.", "às", "as", "nove horas", "La hora exacta: às."),
      A("Entreguei o documento ___ secretária.", "à", "a", "secretária", "*Entregar a* + *a secretária*: à."),
      A("Fomos ___ festa da Bia no sábado.", "à", "a", "festa", "*Ir a* + *a festa*: à."),
      A("Assisti ___ peça no teatro municipal.", "à", "a", "Assisti", "*Assistir a* + *a peça*: à."),
      A("Refiro-me ___ situação atual do país.", "à", "a", "Refiro-me", "*Referir-se a* + *a situação*: à."),
      A("Todos devem obedecer ___ lei.", "à", "a", "obedecer", "*Obedecer a* + *a lei*: à."),
      A("Fui ___ Bahia no Carnaval.", "à", "a", "Bahia", "*A Bahia* lleva artículo: *vou à Bahia*."),
      A("Pedi um bife ___ milanesa com arroz.", "à", "a", "milanesa", "*À moda de*: à milanesa, à baiana."),
      B("Vou ___ Lisboa em julho.", "a", "à", "Lisboa", "*Lisboa* no lleva artículo (*venho de Lisboa*): sin crase."),
      B("De repente, começou ___ chover.", "a", "à", "chover", "Ante verbo nunca hay crase."),
      B("Fui ___ esta praia uma vez.", "a", "à", "esta", "Ante *esta* / *essa*, sin crase."),
      B("Ela chegou ___ pé na praia.", "a", "à", "pé", "Ante masculino no hay crase."),
      B("Entreguei o livro ___ ela ontem.", "a", "à", "ela", "Ante pronombre personal, sin crase."),
      B("Estou disposto ___ ajudar vocês.", "a", "à", "ajudar", "Ante infinitivo, sin crase."),
      B("Vendem roupas ___ preços baixos.", "a", "à", "preços", "Ante masculino plural, sin crase."),
      B("Amanhã vou ___ Copacabana.", "a", "à", "Copacabana", "*Copacabana* no lleva artículo (*volto de Copacabana*): sin crase."),
      B("Ele foi ___ uma festa ontem.", "a", "à", "uma", "Ante *uma* (artículo indefinido), sin crase."),
      B("Escrevi ___ você ontem à noite.", "a", "à", "você", "Ante *você*, sin crase.")
    ] },

    // Semana 27: el error más típico del hispanohablante (*quando eu chegue,
    // *se você possa).  Mismo verbo de los dos lados: lo que decide es el
    // disparador (espero que, talvez, é importante que → presente; quando,
    // se, assim que, depois que → futuro), no el castellano, que dice
    // presente de subjuntivo o, con «si», indicativo.
    { id: "futpres", week: 27, title: "chegue o chegar", sub: "presente o futuro do subjuntivo", items: [
      A("Espero que você ___ bem.", "chegue", "chegar", "Espero que", "*Esperar que* (deseo) + presente do subjuntivo: *chegue*."),
      A("Talvez ele ___ amanhã.", "venha", "vier", "Talvez", "*Talvez* (duda) + presente do subjuntivo: *venha*."),
      A("Quero que vocês ___ a verdade.", "saibam", "souberem", "Quero que", "*Querer que* + presente do subjuntivo: *saibam*."),
      A("É importante que você ___ o contrato.", "leia", "ler", "É importante que", "*É importante que* + presente do subjuntivo: *leia*."),
      A("Tomara que ___ sol no domingo.", "faça", "fizer", "Tomara que", "*Tomara que* (ojalá) + presente do subjuntivo: *faça*."),
      A("Duvido que ela ___ dinheiro para isso.", "tenha", "tiver", "Duvido que", "*Duvidar que* (duda) + presente do subjuntivo: *tenha*."),
      A("É melhor que a gente ___ cedo.", "saia", "sair", "É melhor que", "*É melhor que* + presente do subjuntivo: *saia* (con *a gente*, tercera)."),
      A("Embora ele ___ cansado, vai à festa.", "esteja", "estiver", "Embora", "*Embora* (concesión) pide presente do subjuntivo, nunca futuro: *esteja*."),
      A("Vamos embora antes que ___.", "chova", "chover", "antes que", "*Antes que* pide presente do subjuntivo: *antes que chova*, no futuro."),
      A("A gente espera aqui até que ele ___.", "chegue", "chegar", "até que", "*Até que* pide presente do subjuntivo: *até que ele chegue* (o *até ele chegar*, infinitivo)."),
      B("Quando você ___, me liga.", "chegar", "chegue", "Quando", "*Quando* + algo que todavía no pasó: futuro do subjuntivo, nunca «quando você chegue»."),
      B("Se ele ___ amanhã, a gente sai.", "vier", "venha", "Se", "*Se* + condición futura: futuro do subjuntivo (*vieram → vier*)."),
      B("Assim que vocês ___ a verdade, me contem.", "souberem", "saibam", "Assim que", "*Assim que* (en cuanto) + futuro: futuro do subjuntivo (*souberam → souberem*)."),
      B("Depois que você ___ o contrato, assina.", "ler", "leia", "Depois que", "*Depois que* + algo por venir: futuro do subjuntivo (*ler*, igual al infinitivo)."),
      B("Se ___ sol no domingo, a gente vai à praia.", "fizer", "faça", "Se", "*Se* + condición futura: *fizer* (*fizeram → fizer*), nunca «se faça»."),
      B("Enquanto ela ___ dinheiro, vai continuar viajando.", "tiver", "tenha", "Enquanto", "*Enquanto* (mientras) + futuro: futuro do subjuntivo (*tiver*)."),
      B("Quem ___ por último apaga a luz.", "sair", "saia", "Quem", "*Quem* + algo por venir (quien salga): futuro do subjuntivo, no «quem saia»."),
      B("Como você ___, a gente faz.", "quiser", "queira", "Como", "*Como* + algo por decidir (como quieras): futuro do subjuntivo (*quiser*)."),
      B("Se ___ amanhã, o jogo vai ser cancelado.", "chover", "chova", "Se", "*Se* + condición futura: *chover* (igual al infinitivo), no «se chova»."),
      B("Logo que o ônibus ___, te aviso.", "chegar", "chegue", "Logo que", "*Logo que* (apenas) + futuro: futuro do subjuntivo (*chegar*).")
    ] },

    // Semana 28: la correlación de tiempos.  La principal manda: presente →
    // presente do subjuntivo; pasado o condicional → imperfeito do
    // subjuntivo.  El rioplatense dice «quería que vengas», «me pidió que
    // traiga»: el portugués no lo admite.
    { id: "venhaviesse", week: 28, title: "venha o viesse", sub: "la principal en presente o en pasado", items: [
      A("Quero que você ___ à festa.", "venha", "viesse", "Quero", "Principal en presente → presente do subjuntivo: *quero que venha*."),
      A("Espero que eles ___ do presente.", "gostem", "gostassem", "Espero", "*Espero* (presente) → *gostem*."),
      A("É importante que todos ___ a verdade.", "saibam", "soubessem", "É importante", "*É importante* (presente) → presente do subjuntivo: *saibam*."),
      A("Peço que o senhor ___ aqui.", "assine", "assinasse", "Peço", "*Peço* (presente) → *assine*."),
      A("Ela vai pedir que eu ___ o vinho.", "traga", "trouxesse", "vai pedir", "*Vai pedir* (futuro) → presente do subjuntivo: *traga*."),
      B("Queria que você ___ à festa.", "viesse", "venha", "Queria", "Principal en pasado → imperfeito do subjuntivo: *queria que viesse*, no «que venha»."),
      B("Esperava que eles ___ do presente.", "gostassem", "gostem", "Esperava", "*Esperava* (pasado) → *gostassem*."),
      B("Seria importante que todos ___ a verdade.", "soubessem", "saibam", "Seria", "Condicional (*seria*) → imperfeito do subjuntivo: *soubessem*."),
      B("Pedi que o senhor ___ ali.", "assinasse", "assine", "Pedi", "*Pedi* (pasado) → *assinasse*. «Le pedí que firme» no pasa al portugués."),
      B("Ela pediu que eu ___ o vinho.", "trouxesse", "traga", "pediu", "*Pediu* (pasado) → *trouxesse* (trouxeram → trouxesse), no «que eu traga»."),
      A("Duvido que ele ___ a tempo.", "chegue", "chegasse", "Duvido", "*Duvido* (presente) → presente do subjuntivo: *chegue*."),
      A("Prefiro que vocês ___ de ônibus.", "venham", "viessem", "Prefiro", "*Prefiro* (presente) → *venham*."),
      A("Ela insiste que eu ___ cedo.", "saia", "saísse", "insiste", "*Insiste* (presente) → presente do subjuntivo: *saia*."),
      B("Duvidei que ele ___ a tempo.", "chegasse", "chegue", "Duvidei", "*Duvidei* (pasado) → imperfeito do subjuntivo: *chegasse*."),
      B("Preferia que vocês ___ de ônibus.", "viessem", "venham", "Preferia", "*Preferia* (pasado, o el condicional del habla) → *viessem*."),
      B("Ela insistiu que eu ___ cedo.", "saísse", "saia", "insistiu", "*Insistiu* (pasado) → *saísse*."),
      A("Exijo que vocês ___ silêncio.", "façam", "fizessem", "Exijo", "*Exijo* (presente) → presente do subjuntivo: *façam*."),
      A("É melhor que ele ___ o ônibus das oito.", "pegue", "pegasse", "É melhor", "*É melhor* (presente) → *pegue*."),
      B("Exigiu que vocês ___ silêncio.", "fizessem", "façam", "Exigiu", "*Exigiu* (pasado) → *fizessem*."),
      B("Seria melhor que ele ___ o ônibus das oito.", "pegasse", "pegue", "Seria melhor", "*Seria* (condicional) → *pegasse*.")
    ] },

    // Semana 28: la condición real (se tiver → vou) o imaginada (se tivesse
    // → iria).  Lo que decide es la otra mitad de la frase.
    { id: "tivertivesse", week: 28, title: "tiver o tivesse", sub: "condición real o imaginada", items: [
      A("Se eu ___ tempo amanhã, vou à praia.", "tiver", "tivesse", "vou", "Del otro lado, *vou* (real, futuro): *se* + futuro do subjuntivo, *tiver*."),
      A("Se você ___ dúvidas, me liga.", "tiver", "tivesse", "me liga", "Pedido real para después: *se você tiver*."),
      A("Quando eles ___ dinheiro, vão viajar.", "tiverem", "tivessem", "vão viajar", "*Vão viajar*: algo que puede pasar → futuro do subjuntivo, *tiverem*."),
      A("Se a gente ___ sorte, chega antes da chuva.", "tiver", "tivesse", "chega", "*Chega* (presente con valor de futuro): condición real → *tiver*."),
      A("Se ___ vaga no hotel, eu te aviso.", "houver", "houvesse", "te aviso", "*Te aviso*: real → futuro do subjuntivo de *haver*, *houver*."),
      B("Se eu ___ tempo, iria à praia.", "tivesse", "tiver", "iria", "Del otro lado, *iria* (condicional): hipótesis → imperfeito do subjuntivo, *tivesse*."),
      B("Se ela ___ mais paciência, seria uma ótima professora.", "tivesse", "tiver", "seria", "*Seria*: algo imaginado → *tivesse*."),
      B("Se nós ___ um carro, viajaríamos mais.", "tivéssemos", "tivermos", "viajaríamos", "*Viajaríamos* → *tivéssemos* (con tilde)."),
      B("Se ___ vaga no hotel, eu te avisaria.", "houvesse", "houver", "avisaria", "*Avisaria* (condicional) → *houvesse*."),
      B("Se eles ___ dinheiro, iam viajar.", "tivessem", "tiverem", "iam viajar", "*Iam* es el condicional del habla (*iriam*): sigue siendo hipótesis → *tivessem*."),
      A("Se vocês ___ tempo no sábado, passem lá em casa.", "tiverem", "tivessem", "passem", "*Passem* (una invitación real) → futuro do subjuntivo: *tiverem*."),
      A("Se o tempo ___ bom, a gente faz churrasco.", "estiver", "estivesse", "faz", "*Faz* (presente con valor de futuro): condición real → *estiver*."),
      A("Se eu ___ o resultado amanhã, te conto.", "souber", "soubesse", "te conto", "*Te conto*: real → *souber*, futuro do subjuntivo de *saber*."),
      B("Se vocês ___ tempo, passariam lá em casa?", "tivessem", "tiverem", "passariam", "*Passariam* (condicional) → hipótesis: *tivessem*."),
      B("Se o tempo ___ bom, a gente faria churrasco.", "estivesse", "estiver", "faria", "*Faria*: algo imaginado → *estivesse*."),
      B("Se eu ___ o resultado da prova, te contaria.", "soubesse", "souber", "contaria", "*Contaria* (condicional) → *soubesse*."),
      A("Se vocês ___ ir, avisem antes.", "puderem", "pudessem", "avisem", "*Avisem* (un pedido real) → futuro do subjuntivo: *puderem*."),
      A("Se ela ___ cedo, a gente almoça junto.", "chegar", "chegasse", "almoça", "*Almoça* (presente con valor de futuro): real → *chegar*."),
      B("Se vocês ___ ir, avisariam antes?", "pudessem", "puderem", "avisariam", "*Avisariam* (condicional) → hipótesis: *pudessem*."),
      B("Se ela ___ cedo, a gente almoçaria junto.", "chegasse", "chegar", "almoçaria", "*Almoçaria* (condicional) → *chegasse*.")
    ] },

    // Semana 24: el conector decide el modo.  Causa o tiempo pasado
    // (já que, como, porque, depois que, desde que + pasado): indicativo.
    // Concesión, condición y finalidad (embora, mesmo que, caso, desde que
    // = «siempre que», a menos que, para que): subjuntivo.
    { id: "conectores", week: 24, title: "indicativo o subjuntivo según el conector", sub: "já que você está o embora você esteja", items: [
      A("Já que você ___ aqui, me ajuda com a mala.", "está", "esteja", "Já que", "*Já que* da una causa conocida: indicativo."),
      A("Como hoje ___ feriado, o banco está fechado.", "é", "seja", "Como", "*Como* al principio de la oración da la causa, un hecho: indicativo."),
      A("Vou ficar em casa porque ___ cansado.", "estou", "esteja", "porque", "*Porque* da la causa, un hecho: indicativo. «Porque esteja» es error."),
      A("Depois que ele ___, a festa acabou.", "saiu", "saia", "Depois que", "*Depois que* con pasado: indicativo."),
      A("Desde que eu ___ ao Rio, só chove.", "cheguei", "chegue", "só chove", "*Desde que* de tiempo («desde que llegué»), con algo que ya pasó: indicativo."),
      A("Já que vocês ___ cedo, podem escolher a mesa.", "chegaram", "cheguem", "Já que", "*Já que* + un hecho: indicativo."),
      B("Embora ___ caro, vale a pena.", "seja", "é", "Embora", "*Embora* pide subjuntivo aunque sea un hecho (en castellano, «aunque es caro»)."),
      B("Mesmo que ___ amanhã, o bloco sai.", "chova", "chove", "Mesmo que", "*Mesmo que* + subjuntivo."),
      B("Caso você ___ de ajuda, me liga.", "precise", "precisa", "Caso", "*Caso* + presente do subjuntivo."),
      B("Pode ir à festa, desde que ___ cedo.", "volte", "volta", "Pode ir", "*Desde que* de condición («siempre que»): subjuntivo. Lo dice *pode ir*: un permiso con condición."),
      B("Vamos à praia, a menos que ___.", "chova", "chove", "a menos que", "*A menos que* + subjuntivo."),
      B("Vou explicar de novo para que todos ___.", "entendam", "entendem", "para que", "Finalidad con otro sujeto: *para que* + subjuntivo."),
      A("Visto que o prazo ___ amanhã, vamos correr.", "termina", "termine", "Visto que", "*Visto que* da una causa conocida: indicativo."),
      A("Enquanto você ___ a louça, eu arrumo a sala.", "lava", "lave", "Enquanto", "*Enquanto* para algo que pasa ahora, al mismo tiempo: indicativo."),
      B("Ainda que ___ cansada, ela foi trabalhar.", "estivesse", "estava", "Ainda que", "*Ainda que* (aunque) pide subjuntivo aunque sea un hecho: *estivesse*."),
      B("Contanto que você ___ o trabalho, pode sair mais cedo.", "termine", "termina", "Contanto que", "*Contanto que* (siempre que, con condición) + subjuntivo."),
      A("Ela sempre chega atrasada porque ___ longe.", "mora", "more", "porque", "*Porque* da la causa, un hecho: indicativo."),
      A("Ontem, assim que ele ___, começamos a reunião.", "chegou", "chegue", "Ontem", "*Ontem*: ya pasó → indicativo, *chegou*."),
      B("Por mais que ___, não consigo dormir.", "tente", "tento", "Por mais que", "*Por mais que* (por más que) + subjuntivo."),
      B("Antes que ___ tarde, vamos embora.", "fique", "fica", "Antes que", "*Antes que* + subjuntivo.")
    ] },

    // ---------------------------------------------------------------
    // Tanda 4: los pares de cada temporada.  Cada duelo se abre en la
    // semana en que se enseña su par y desde ahí entra en Estación y en el
    // repaso.
    // ---------------------------------------------------------------

    // Semana 2: el género que no es el del castellano (o leite, a ponte), con
    // unos pocos que sí coinciden para que no alcance con dar vuelta.
    { id: "generooa", week: 2, title: "o o a", sub: "o leite, a ponte: el género que tiene en portugués", items: [
      A("___ leite está quente.", "O", "A", "leite", "«La leche» cambia de género: *o leite*."),
      A("Tem arroz, mas ___ sal não está aqui.", "o", "a", "sal", "«La sal» cambia de género: *o sal*."),
      A("___ sangue tem uma cor forte.", "O", "A", "sangue", "«La sangre» cambia de género: *o sangue*."),
      A("Aqui ___ mel é excelente.", "o", "a", "mel", "«La miel» cambia de género: *o mel*."),
      A("O Martín tem ___ nariz grande.", "o", "a", "nariz", "«La nariz» cambia de género: *o nariz*."),
      A("Aqui ___ costume é diferente.", "o", "a", "costume", "«La costumbre» cambia: las que terminan en *-ume* son masculinas, *o costume*."),
      A("___ legume é bom com arroz.", "O", "A", "legume", "«La verdura» (zanahoria, zapallo) es *o legume*, masculino como *o costume*.", ["bom"]),
      A("Não é a casa: ___ problema é o rato.", "o", "a", "problema", "Termina en *-a*, pero es masculino, igual que en castellano: *o problema*."),
      A("Hoje tem sol: ___ dia está excelente.", "o", "a", "dia", "Este coincide con el castellano: *o dia*, masculino."),
      A("___ mapa é grande, e o hotel está aqui.", "O", "A", "mapa", "Termina en *-a*, pero es masculino, igual que en castellano: *o mapa*."),
      B("Aqui ___ árvore é muito grande.", "a", "o", "árvore", "«El árbol» cambia de género: *a árvore*."),
      B("___ ponte Rio-Niterói é muito grande.", "A", "O", "ponte", "«El puente» cambia de género: *a ponte*."),
      B("Hoje ___ dor é muito forte.", "a", "o", "dor", "«El dolor» cambia de género: *a dor*."),
      B("Azul ou verde? ___ cor é importante.", "A", "O", "cor", "«El color» cambia de género: *a cor*."),
      B("Hoje não, ___ viagem é amanhã.", "a", "o", "viagem", "«El viaje» cambia: las que terminan en *-agem* son casi siempre femeninas, *a viagem*."),
      B("___ garagem é grande e tem dois carros.", "A", "O", "garagem", "«El garaje» cambia: *a garagem*, como casi todas las de *-agem*."),
      B("___ mensagem é de uma amiga.", "A", "O", "mensagem", "«El mensaje» cambia: *a mensagem*, como casi todas las de *-agem*."),
      B("Aqui ___ origem é importante.", "a", "o", "origem", "«El origen» cambia de género: *a origem*."),
      B("Estou com frio: ___ mão está azul.", "a", "o", "mão", "Termina en *-o*, pero es femenino, igual que en castellano: *a mão*."),
      B("Somos três amigos: ___ foto é de Ipanema.", "a", "o", "foto", "Termina en *-o*, pero es femenino, igual que en castellano: *a foto*.")
    ] },

    // Semana 3: de solo o de + artículo.  En los lugares, la regla de no / em
    // (semana 9); acá, además, qué tipo de cosa es (copo de leite) frente a
    // una cosa que se sabe cuál es (perto do metrô).
    { id: "dedo", week: 3, title: "de o do", sub: "de sola, o pegada al artículo: do, da, dos", items: [
      A("Eu sou argentino, ___ Buenos Aires.", "de", "do", "Buenos Aires", "Casi todas las ciudades van sin artículo: *de Buenos Aires*."),
      A("O João não é carioca, é ___ São Paulo.", "de", "do", "São Paulo", "La ciudad de *São Paulo* no lleva artículo: *de São Paulo*."),
      A("A Ana e o Rafa são ___ Portugal.", "de", "do", "Portugal", "*Portugal* es de los pocos países sin artículo: *de Portugal*."),
      A("Ela é ___ Lisboa, mas está no Rio.", "de", "da", "Lisboa", "Casi todas las ciudades van sin artículo: *de Lisboa*."),
      A("A Bia não é carioca: é ___ Salvador, na Bahia.", "de", "do", "Salvador", "La ciudad va sin artículo, *de Salvador*; el estado lo lleva: *a Bahia*.", ["Bahia"]),
      A("Tem um copo ___ leite aqui.", "de", "do", "leite", "Dice qué hay en el vaso, no cuál es: *copo de leite*, sin artículo.", ["copo"]),
      A("Tem uma garrafa ___ vinho na mesa.", "de", "do", "vinho", "Dice de qué es la botella: *garrafa de vinho*, sin artículo.", ["garrafa"]),
      A("É um suco ___ limão com açúcar.", "de", "do", "limão", "Dice de qué es el jugo: *suco de limão*, sin artículo.", ["suco"]),
      A("Hoje tem uma aula ___ português.", "de", "do", "português", "Dice de qué es la clase: *aula de português*, sin artículo.", ["aula"]),
      A("O ponto ___ ônibus está na praça grande.", "de", "do", "ônibus", "Dice qué clase de parada es: *ponto de ônibus*, sin artículo.", ["ponto"]),
      B("Eu não sou ___ Brasil, sou argentino.", "do", "de", "Brasil", "Casi todos los países llevan artículo: *o Brasil → do Brasil*."),
      B("A Bia é ___ Rio, uma cidade linda.", "do", "de", "Rio", "*o Rio* es de las pocas ciudades con artículo: *do Rio*."),
      B("O Rafa não é carioca: é ___ Bahia, de Salvador.", "da", "de", "Bahia", "*a Bahia* lleva artículo: *da Bahia*. La ciudad, no: *de Salvador*.", ["Salvador"]),
      B("Eu e a Ana somos ___ Argentina.", "da", "de", "Argentina", "Casi todos los países llevan artículo: *a Argentina → da Argentina*."),
      B("Os amigos da Bia são ___ Estados Unidos.", "dos", "de", "Estados Unidos", "*os Estados Unidos* lleva artículo: *dos Estados Unidos*."),
      B("O hotel é bom e está perto ___ praia.", "da", "de", "praia", "Una playa que se sabe cuál es: *perto de* + *a praia* = *perto da praia*.", ["perto"]),
      B("A padaria nova é ao lado ___ banco.", "do", "de", "banco", "Un banco que se sabe cuál es: *ao lado de* + *o banco* = *ao lado do banco*.", ["lado"]),
      B("A escola é atrás ___ hotel, na praça.", "do", "de", "hotel", "«Detrás del hotel»: *de* + *o* no se puede separar, *do*.", ["atrás"]),
      B("O bar é longe ___ Centro, em Botafogo.", "do", "de", "Centro", "*o Centro* de la ciudad lleva artículo: *longe do Centro*.", ["longe"]),
      B("O João está perto ___ metrô agora.", "do", "de", "metrô", "Un lugar que se sabe cuál es: *perto de* + *o metrô* = *perto do metrô*.", ["perto"])
    ] },

    // Semana 4: muito delante de un adjetivo (muy, no cambia) o de un
    // sustantivo (mucho, concuerda).  Solo ser, estar y ter: el presente
    // regular llega en la 5.
    { id: "muitomuita", week: 4, title: "muito o muita", sub: "muy (no cambia) o mucho (concuerda)", items: [
      A("A praia de Ipanema é ___ bonita.", "muito", "muita", "bonita", "Delante de un adjetivo, *muito* = muy: no cambia (*muito bonita*)."),
      A("As meninas são ___ simpáticas.", "muito", "muitas", "simpáticas", "*simpáticas* es un adjetivo: *muito* no cambia, aunque sean ellas."),
      A("A casa está ___ suja hoje.", "muito", "muita", "suja", "Delante de un adjetivo (*suja*): *muito* no cambia."),
      A("Os quartos são ___ grandes.", "muito", "muitos", "grandes", "*muito grandes* = muy grandes: delante de un adjetivo no se pone en plural."),
      A("A Bia está ___ cansada.", "muito", "muita", "cansada", "*cansada* es un adjetivo: *muito cansada*, nunca «muita cansada»."),
      A("As ruas de Santa Teresa são ___ antigas.", "muito", "muitas", "antigas", "Delante de un adjetivo (*antigas*): *muito*, sin plural."),
      A("A água do mar está ___ fria.", "muito", "muita", "fria", "*fria* es un adjetivo: *muito fria* (muy fría)."),
      A("As praias do Rio são ___ lindas.", "muito", "muitas", "lindas", "*muito lindas* = muy lindas: *muito* no concuerda con un adjetivo."),
      A("A sopa está ___ quente.", "muito", "muita", "quente", "Delante de un adjetivo (*quente*): *muito*."),
      A("As amigas da Bia são ___ altas.", "muito", "muitas", "altas", "*altas* es un adjetivo: *muito altas*."),
      B("Tem ___ gente na praia hoje.", "muita", "muito", "gente", "Delante de un sustantivo, *muito* concuerda: *gente* es femenino → *muita gente*."),
      B("Estou com ___ fome.", "muita", "muito", "fome", "*fome* es un sustantivo femenino: *muita fome* (mucha hambre)."),
      B("O João tem ___ amigas no Rio.", "muitas", "muito", "amigas", "Delante de un sustantivo (*amigas*): *muitas*, femenino plural."),
      B("Hoje tem ___ ondas no mar.", "muitas", "muito", "ondas", "*ondas* es un sustantivo: *muitas ondas* (muchas olas)."),
      B("A Bia tem ___ livros em casa.", "muitos", "muito", "livros", "Delante de un sustantivo (*livros*): *muitos*, masculino plural."),
      B("Estamos com ___ sede.", "muita", "muito", "sede", "*sede* (sed) es femenino: *muita sede*."),
      B("Tem ___ turistas em Copacabana.", "muitos", "muito", "turistas", "Delante de un sustantivo plural: *muitos turistas*."),
      B("O bairro tem ___ praças bonitas.", "muitas", "muito", "praças", "*praças* es un sustantivo: *muitas praças* (el adjetivo viene después)."),
      B("Eles têm ___ filhos?", "muitos", "muito", "filhos", "Delante de un sustantivo (*filhos*): *muitos*."),
      B("Estou com ___ saudade do Rio.", "muita", "muito", "saudade", "*saudade* es femenino: *muita saudade*.")
    ] },

    // Semana 5: a gente y nós quieren decir lo mismo, pero el verbo cambia.
    { id: "agentenos", week: 5, title: "mora o moramos", sub: "a gente o nós: los dos son «nosotros», pero el verbo cambia", items: [
      A("A gente ___ em Niterói, perto da praia.", "mora", "moramos", "A gente", "*A gente* es «nosotros», con el verbo en singular: *a gente mora*."),
      A("No domingo a gente nunca ___ em casa.", "come", "comemos", "a gente", "Aunque sean varios, *a gente* lleva singular: *a gente come*."),
      A("A gente não ___ no sábado.", "trabalha", "trabalhamos", "A gente", "*A gente* + tercera del singular: *trabalha*."),
      A("Eu e a Bia estudamos juntos, mas a gente ___ longe.", "mora", "moramos", "a gente", "Cambió el sujeto: con *eu e a Bia*, *estudamos*; con *a gente*, *mora*.", ["Bia", "estudamos", "juntos"]),
      A("Somos argentinos, mas a gente ___ português no trabalho.", "fala", "falamos", "a gente", "*Somos* es de *nós*; después el sujeto es *a gente*: *fala*.", ["Somos"]),
      A("De manhã a gente ___ a loja bem cedo.", "abre", "abrimos", "a gente", "*A gente* va siempre en singular: *a gente abre*."),
      A("À noite a gente ___ com os meus pais.", "janta", "jantamos", "a gente", "El verbo es de *a gente*, no de *os meus pais*: *janta*, en singular.", ["pais"]),
      A("A gente ___ cedo todo dia.", "acorda", "acordamos", "A gente", "*A gente* + tercera del singular: *acorda*."),
      A("Hoje a gente ___ no boteco da praça?", "almoça", "almoçamos", "a gente", "También en la pregunta, *a gente* lleva singular: *almoça*."),
      A("A gente ___ na mesma escola, no Centro.", "estuda", "estudamos", "A gente", "*A gente* es «nosotros», con el verbo en singular: *estuda*."),
      B("Nós ___ num prédio antigo do Centro.", "moramos", "mora", "Nós", "Con *nós*, el verbo lleva *-mos*: *moramos*."),
      B("A Bia e eu ___ na mesma rua.", "moramos", "mora", "A Bia e eu", "«Bia y yo» es *nós*: *moramos*."),
      B("O meu irmão e eu ___ em casa ao meio-dia.", "almoçamos", "almoça", "O meu irmão e eu", "«Mi hermano y yo» es *nós*: *almoçamos*."),
      B("Eu e o João ___ espanhol em casa.", "falamos", "fala", "Eu e o João", "«João y yo» es *nós*, aunque *eu* vaya primero: *falamos*."),
      B("Nós dois ___ na mesma escola, no Centro.", "estudamos", "estuda", "Nós dois", "«Nosotros dos» sigue siendo *nós*: *estudamos*."),
      B("Você e eu ___ pão com queijo todo dia.", "comemos", "come", "Você e eu", "*Você* solo lleva *come*, pero «vos y yo» es *nós*: *comemos*."),
      B("No domingo os meus pais e eu ___ em casa.", "jantamos", "janta", "os meus pais e eu", "«Mis viejos y yo» es *nós*: *jantamos*."),
      B("No sábado nós não ___ a loja.", "abrimos", "abre", "nós", "Con *nós*, en los verbos en *-ir*: *abrimos*."),
      B("Nós, os cariocas, ___ mate na praia.", "bebemos", "bebe", "Nós", "Con *nós*, en los verbos en *-er*: *bebemos*.", ["cariocas"]),
      B("A minha amiga e eu ___ cedo todo dia.", "acordamos", "acorda", "A minha amiga e eu", "«Mi amiga y yo» es *nós*: *acordamos*.")
    ] },

    // Semana 6: tem / têm, vem / vêm.  El circunflejo marca el plural.
    { id: "temtem", week: 6, title: "tem o têm", sub: "uno o varios: también vem / vêm", items: [
      A("A Bia ___ dois irmãos.", "tem", "têm", "A Bia", "Una persona (*a Bia*): *tem*, sin tilde."),
      A("O apartamento ___ três quartos.", "tem", "têm", "apartamento", "Un sujeto en singular (*o apartamento*): *tem*."),
      A("Você ___ tempo amanhã?", "tem", "têm", "Você", "*você* conjuga como *ele*: *tem*, sin tilde."),
      A("A gente ___ aula às oito.", "tem", "têm", "A gente", "*a gente* va con el verbo en singular: *a gente tem*."),
      A("O ônibus da escola ___ às sete.", "vem", "vêm", "ônibus", "Un sujeto en singular (*o ônibus*): *vem*, sin tilde."),
      A("A professora ___ amanhã de Salvador.", "vem", "vêm", "professora", "Una persona (*a professora*): *vem*."),
      A("Você ___ à festa no sábado?", "vem", "vêm", "Você", "*você* + tercera del singular: *você vem*."),
      A("O João ___ de bicicleta para a aula.", "vem", "vêm", "João", "Una persona (*o João*): *vem*."),
      A("Ela ___ muita sorte.", "tem", "têm", "Ela", "*ela*: singular, *tem*."),
      A("A gente ___ de metrô todos os dias.", "vem", "vêm", "A gente", "*a gente* (= nosotros) va en singular: *a gente vem*."),
      B("Eles ___ dois filhos.", "têm", "tem", "Eles", "*eles, elas, vocês*: *têm*, con circunflejo. Sin él, es singular."),
      B("Os meninos ___ fome depois da praia.", "têm", "tem", "meninos", "Sujeto en plural (*os meninos*): *têm*."),
      B("Vocês ___ carro aqui no Rio?", "têm", "tem", "Vocês", "*vocês* conjuga como *eles*: *têm*."),
      B("As meninas ___ aula de manhã.", "têm", "tem", "meninas", "Sujeto en plural (*as meninas*): *têm*."),
      B("Os primos da Bia ___ amanhã.", "vêm", "vem", "primos", "Sujeto en plural (*os primos*): *vêm*, con circunflejo."),
      B("Eles ___ de Recife no sábado.", "vêm", "vem", "Eles", "*eles*: *vêm* (plural de *vem*)."),
      B("Vocês ___ jantar com a gente?", "vêm", "vem", "Vocês", "*vocês* + tercera del plural: *vêm*."),
      B("As amigas da Ana ___ de avião.", "vêm", "vem", "amigas", "Sujeto en plural (*as amigas*): *vêm*."),
      B("Os turistas ___ muitas dúvidas sobre o Rio.", "têm", "tem", "turistas", "Sujeto en plural (*os turistas*): *têm*."),
      B("O João e a Bia ___ de táxi hoje.", "vêm", "vem", "O João e a Bia", "Dos sujetos (*o João e a Bia*) = ellos: *vêm*.")
    ] },

    // Semana 7: el dos tiene femenino, y manda el género del portugués (duas
    // pontes, dois legumes), también en 22, en 2.000 y en la hora.
    { id: "doisduas", week: 7, title: "dois o duas", sub: "el dos concuerda con lo que se cuenta", items: [
      A("Compro ___ legumes na feira.", "dois", "duas", "legumes", "*o legume* (la verdura) es masculino, al revés que en castellano: *dois legumes*."),
      A("O João tem ___ mapas do Rio.", "dois", "duas", "mapas", "*o mapa* termina en *-a*, pero es masculino: *dois mapas*."),
      A("Temos ___ problemas com o hotel.", "dois", "duas", "problemas", "*o problema* termina en *-a*, pero es masculino: *dois problemas*."),
      A("Faltam ___ dias para o carnaval.", "dois", "duas", "dias", "*o dia* es masculino: *dois dias*."),
      A("Hoje é dia ___ de maio, feriado.", "dois", "duas", "dia", "Las fechas van en masculino: *dia dois*, *dois de maio*.", ["maio"]),
      A("O café custa ___ reais e cinquenta.", "dois", "duas", "reais", "*o real, os reais*: masculino, *dois reais*."),
      A("O apartamento custa ___ mil reais por mês.", "dois", "duas", "reais", "También delante de *mil* manda lo que se cuenta: *dois mil reais*.", ["mil"]),
      A("Bebo ___ litros de água por dia.", "dois", "duas", "litros", "Se cuentan los litros, no el agua: *dois litros*.", ["água"]),
      A("Um chope? Não, ___, por favor!", "dois", "duas", "chope", "El sustantivo no se repite, pero manda igual: *dois* (*chopes*)."),
      A("Ela faz vinte e ___ anos no sábado.", "dois", "duas", "anos", "Dentro de un número grande también concuerda: *vinte e dois anos*.", ["vinte"]),
      B("A festa começa às ___ da tarde.", "duas", "dois", "às", "Se sobreentiende *horas*, femenino: *às duas*.", ["tarde"]),
      B("São ___ horas, e a Bia não chega.", "duas", "dois", "horas", "*a hora* es femenino: *duas horas*.", ["São"]),
      B("A cidade tem ___ pontes.", "duas", "dois", "pontes", "*a ponte* es femenino, al revés que en castellano: *duas pontes*."),
      B("Faço ___ viagens por ano.", "duas", "dois", "viagens", "*a viagem* es femenino, al revés que en castellano: *duas viagens*."),
      B("Tem ___ árvores na praça.", "duas", "dois", "árvores", "*a árvore* es femenino, al revés que en castellano: *duas árvores*."),
      B("A camisa tem ___ cores.", "duas", "dois", "cores", "*a cor* es femenino, al revés que en castellano: *duas cores*."),
      B("Tenho ___ mensagens da Bia.", "duas", "dois", "mensagens", "*a mensagem* es femenino, como casi todas las de *-agem*: *duas mensagens*."),
      B("Tem vinte e ___ pessoas na fila.", "duas", "dois", "pessoas", "Dentro de un número grande también concuerda: *vinte e duas pessoas*.", ["vinte"]),
      B("Mais de ___ mil pessoas moram no morro.", "duas", "dois", "pessoas", "También delante de *mil* manda lo que se cuenta: *duas mil pessoas*.", ["mil"]),
      B("Quero ___ cervejas e um chope, por favor.", "duas", "dois", "cervejas", "*a cerveja* es femenino; *um chope* es otra cuenta: *duas cervejas*.", ["chope"])
    ] },

    // Semana 8: el gerúndio de ver y el de vir.  El castellano engaña: vindo
    // se parece a «viendo».
    { id: "vendovindo", week: 8, title: "vendo o vindo", sub: "«viendo» (de ver) o «viniendo» (de vir)", items: [
      A("A gente está ___ um filme em casa.", "vendo", "vindo", "um filme", "«Viendo» es *vendo*, de *ver*: hay algo que se mira."),
      A("Não posso falar agora: estou ___ o jogo.", "vendo", "vindo", "o jogo", "Un partido se mira: *vendo*, «viendo»."),
      A("As crianças estão ___ o mar pela primeira vez.", "vendo", "vindo", "o mar", "Ven el mar: *vendo*. «Viniendo» pediría *do mar*."),
      A("Você está ___ a lua? Que linda!", "vendo", "vindo", "a lua", "La luna se mira: *vendo*, de *ver*."),
      A("Estou ___ as fotos da viagem.", "vendo", "vindo", "as fotos", "Las fotos se miran: *vendo*, de *ver*."),
      A("O João está no sofá, ___ novela.", "vendo", "vindo", "novela", "La novela se mira: *vendo novela*."),
      A("Vocês estão ___ o bondinho lá em cima?", "vendo", "vindo", "o bondinho", "Pregunta si lo ven: *vendo*, de *ver*."),
      A("Está escuro e eu não estou ___ nada.", "vendo", "vindo", "nada", "«No veo nada» = *não estou vendo nada*.", ["escuro"]),
      A("O que você está ___ no celular?", "vendo", "vindo", "no celular", "En el celular se miran cosas: *vendo*, de *ver*.", ["que"]),
      A("O médico está ___ o resultado agora.", "vendo", "vindo", "o resultado", "El resultado se mira: *vendo*, de *ver*."),
      B("Os meus pais estão ___ de Recife.", "vindo", "vendo", "de Recife", "«Viniendo» es *vindo*, de *vir*: dice de dónde."),
      B("Corre, o ônibus da praia está ___!", "vindo", "vendo", "ônibus", "El colectivo viene: *vindo*, aunque se parezca a «viendo».", ["Corre"]),
      B("A Bia está ___ a pé do trabalho.", "vindo", "vendo", "a pé", "A pie se viene: *vindo*, de *vir*.", ["trabalho"]),
      B("Eles estão ___ para cá agora.", "vindo", "vendo", "para cá", "«Para acá»: vienen, *vindo*."),
      B("Tem uma chuva forte ___ do mar.", "vindo", "vendo", "do mar", "La lluvia viene del mar: *vindo*. «Viendo» el mar sería *vendo o mar*."),
      B("O João está ___ de carro com a Ana.", "vindo", "vendo", "de carro", "En auto se viene: *vindo*, de *vir*."),
      B("Os turistas estão ___ do aeroporto de táxi.", "vindo", "vendo", "do aeroporto", "Dice de dónde vienen: *vindo*, de *vir*.", ["táxi"]),
      B("A minha irmã está ___ morar com a gente.", "vindo", "vendo", "morar", "«Se viene a vivir» = *vindo morar*, sin «a»."),
      B("Quem está ___ jantar hoje?", "vindo", "vendo", "jantar", "«¿Quién viene a cenar?»: *vindo jantar*, sin «a»."),
      B("O garçom está ___ com a conta.", "vindo", "vendo", "com a conta", "El mozo viene con la cuenta: *vindo*, de *vir*.")
    ] },

    // Semana 9: lugares con artículo (no Leblon, na Lapa, no Brasil) o sin
    // artículo (em Copacabana, em Portugal, em São Paulo).
    { id: "noem", week: 9, title: "no o em", sub: "lugares con artículo o sin artículo", items: [
      A("Moro ___ Leblon, perto da praia.", "no", "em", "Leblon", "*o Leblon* lleva artículo: *no Leblon*."),
      A("A gente janta ___ Lapa hoje.", "na", "em", "Lapa", "*a Lapa* lleva artículo: *na Lapa*."),
      A("Ela trabalha ___ Tijuca.", "na", "em", "Tijuca", "*a Tijuca* lleva artículo: *na Tijuca*."),
      A("O João estuda ___ Rio.", "no", "em", "Rio", "*o Rio* lleva artículo: *no Rio, do Rio*."),
      A("Eles moram ___ Brasil agora.", "no", "em", "Brasil", "*o Brasil* lleva artículo: *no Brasil* (pero *em Portugal*)."),
      A("A Bia mora ___ Bahia.", "na", "em", "Bahia", "*a Bahia* lleva artículo: *na Bahia*."),
      A("O hotel fica ___ Flamengo.", "no", "em", "Flamengo", "*o Flamengo* (el barrio) lleva artículo: *no Flamengo*."),
      A("Tem um show ___ Argentina em março.", "na", "em", "Argentina", "*a Argentina* lleva artículo: *na Argentina*."),
      A("O escritório fica ___ Centro da cidade.", "no", "em", "Centro", "*o Centro* lleva artículo: *no Centro*."),
      A("A gente almoça ___ Urca no domingo.", "na", "em", "Urca", "*a Urca* lleva artículo: *na Urca*."),
      B("Moro ___ Copacabana, perto do metrô.", "em", "na", "Copacabana", "*Copacabana* va sin artículo: *em Copacabana*."),
      B("A Bia trabalha ___ Ipanema.", "em", "na", "Ipanema", "*Ipanema* va sin artículo: *em Ipanema*."),
      B("O João mora ___ Botafogo.", "em", "no", "Botafogo", "*Botafogo* va sin artículo: *em Botafogo*."),
      B("Eles moram ___ Portugal.", "em", "no", "Portugal", "*Portugal* no lleva artículo: *em Portugal* (pero *no Brasil*)."),
      B("Estou ___ São Paulo hoje.", "em", "no", "São Paulo", "*São Paulo* (la ciudad) va sin artículo: *em São Paulo*."),
      B("A gente janta ___ Santa Teresa.", "em", "na", "Santa Teresa", "*Santa Teresa* va sin artículo: *em Santa Teresa*."),
      B("Ela estuda ___ Salvador.", "em", "no", "Salvador", "Casi todas las ciudades van sin artículo: *em Salvador*."),
      B("O festival de cinema é ___ Buenos Aires.", "em", "no", "Buenos Aires", "*Buenos Aires* va sin artículo: *em Buenos Aires*."),
      B("Vocês moram ___ Niterói?", "em", "no", "Niterói", "*Niterói* va sin artículo: *em Niterói*."),
      B("O museu fica ___ Laranjeiras.", "em", "na", "Laranjeiras", "Lo común es *em Laranjeiras* (también se oye *nas Laranjeiras*). *Na* no puede ir, porque el nombre está en plural.")
    ] },

    // Semana 11: fui (eu) o foi (ele, ela, você, a gente; también de ser).
    { id: "fuifoi", week: 11, title: "fui o foi", sub: "yo o él, ella, você", items: [
      A("Ontem eu ___ à praia.", "fui", "foi", "eu", "*eu*: *fui*. *Foi* es de *ele, ela, você*."),
      A("No sábado, eu ___ ao Maracanã com o João.", "fui", "foi", "eu", "*eu fui* (yo fui). La *-i* final es la de *eu*."),
      A("Eu ___ ao médico de manhã.", "fui", "foi", "Eu", "*eu*: *fui*."),
      A("Eu ___ muito feliz no Rio.", "fui", "foi", "Eu", "*eu*: *fui*, de *ser* y de *ir* (la misma forma)."),
      A("___ ao mercado e comprei pão.", "Fui", "Foi", "comprei", "*comprei* dice que es *eu*: entonces *fui*."),
      A("No ano passado, ___ a Salvador e adorei.", "fui", "foi", "adorei", "*adorei* es de *eu*: *fui*."),
      A("Eu não ___ à aula ontem.", "fui", "foi", "Eu", "*eu*: *fui*."),
      A("Quando eu ___ ao Rio, choveu muito.", "fui", "foi", "eu", "*eu*: *fui*."),
      A("Ontem ___ a pé para casa e cheguei cansado.", "fui", "foi", "cheguei", "*cheguei* es de *eu*: *fui*."),
      A("Ontem ___ trabalhar de bicicleta e voltei de metrô.", "fui", "foi", "voltei", "*voltei* es de *eu*: *fui*."),
      B("O show do Gil ___ ótimo!", "foi", "fui", "show", "*o show* (= ele): *foi*. Acá es de *ser*: estuvo, fue."),
      B("A Bia ___ à praia ontem.", "foi", "fui", "A Bia", "*a Bia* (= ela): *foi*."),
      B("Você ___ ao show do Caetano?", "foi", "fui", "Você", "*você* conjuga como *ele*: *foi*."),
      B("A gente ___ à Lapa no sábado.", "foi", "fui", "A gente", "*a gente* = nosotros, pero con el verbo en singular: *a gente foi*."),
      B("A viagem ___ muito boa.", "foi", "fui", "viagem", "*a viagem* (= ela): *foi*."),
      B("O João ___ ao médico de manhã.", "foi", "fui", "João", "*o João* (= ele): *foi*."),
      B("Ela não ___ trabalhar ontem.", "foi", "fui", "Ela", "*ela*: *foi*."),
      B("Como ___ a festa de ontem?", "foi", "fui", "festa", "*a festa* (= ela): *foi*. ¿Cómo estuvo?"),
      B("O jogo de domingo ___ no Maracanã.", "foi", "fui", "jogo", "*o jogo* (= ele): *foi*."),
      B("Quem ___ ao mercado hoje?", "foi", "fui", "Quem", "*quem* va con tercera persona: *quem foi?*")
    ] },

    // Semana 11: vi (ver) o vim (vir); también viu / veio, viram / vieram.
    { id: "vivim", week: 11, title: "vi o vim", sub: "de ver o de vir", items: [
      A("Eu ___ o Cristo da janela do avião.", "vi", "vim", "o Cristo", "Ver algo (*o Cristo*): *vi*, de *ver*. *Vim* es de *vir* (venir)."),
      A("Ontem eu ___ um filme ótimo.", "vi", "vim", "um filme", "Un filme se ve: *vi* (ver)."),
      A("Você ___ a Bia na festa?", "viu", "veio", "a Bia", "Ver a alguien: *viu*, de *ver*. Esa *a* es el artículo de *Bia*, no la «a» del castellano."),
      A("Ontem eu ___ o pôr do sol no Arpoador.", "vi", "vim", "o pôr do sol", "El atardecer se ve: *vi*."),
      A("Ela ___ o jogo pela televisão.", "viu", "veio", "o jogo", "Un partido se ve: *viu* (ver)."),
      A("Eles ___ o show de longe.", "viram", "vieram", "o show", "Ver algo: *viram* (ver). *Vieram* es de *vir*."),
      A("Eu não ___ o João ontem.", "vi", "vim", "o João", "Ver a alguien: *vi*."),
      A("A gente ___ muitos turistas na praia.", "viu", "veio", "muitos turistas", "Lo que se ve va directo: *viu muitos turistas*."),
      A("Vocês já ___ a notícia de hoje?", "viram", "vieram", "a notícia", "Una noticia se ve, se lee: *viram* (ver)."),
      A("Hoje eu ___ uma tartaruga no mar de Ipanema.", "vi", "vim", "uma tartaruga", "Ver algo: *vi*."),
      B("Hoje eu ___ de ônibus para o trabalho.", "vim", "vi", "de ônibus", "Venir en un medio (*de ônibus*): *vim*, de *vir*."),
      B("Ela ___ ao Rio em 2020.", "veio", "viu", "ao Rio", "Venir a un lugar (*ao Rio*): *veio*, de *vir*."),
      B("Ontem eu ___ a pé da praia até aqui.", "vim", "vi", "a pé", "Venir caminando (*a pé*): *vim*."),
      B("Vocês ___ de carro ou de metrô?", "vieram", "viram", "de carro", "Venir en auto: *vieram*, de *vir*."),
      B("O João não ___ à aula.", "veio", "viu", "à aula", "Venir a clase (*à aula*): *veio*."),
      B("Eu ___ ao Brasil para estudar português.", "vim", "vi", "ao Brasil", "Venir a un lugar (*ao Brasil*): *vim*."),
      B("A Bia ___ de Salvador ontem.", "veio", "viu", "de Salvador", "Venir desde un lugar (*de Salvador*): *veio*."),
      B("Eles ___ jantar com a gente.", "vieram", "viram", "jantar", "*vir* + infinitivo = venir a hacer algo: *vieram jantar*."),
      B("Por que você não ___ à festa?", "veio", "viu", "à festa", "Venir a la fiesta (*à festa*): *veio*."),
      B("Eu ___ correndo do metrô até o escritório.", "vim", "vi", "correndo", "Venir corriendo: *vim correndo*.")
    ] },

    // Semana 12: el imperativo escrito y formal (fale, venha) o el hablado,
    // con amigos (fala, vem).  La pista es a quién le hablás.
    { id: "falefala", week: 12, title: "fale o fala", sub: "trato formal o con amigos", items: [
      A("Senhor, ___ mais devagar, por favor.", "fale", "fala", "Senhor", "A un señor que no conocés, la forma de *você* escrita: *fale*."),
      A("Dona Maria, ___ aqui, por favor.", "venha", "vem", "Dona Maria", "A una señora mayor (*dona Maria*): *venha*."),
      A("Senhora, ___ o seu nome aqui.", "escreva", "escreve", "Senhora", "Trato formal (*senhora*): *escreva*."),
      A("Doutor, ___ com calma: o que eu tenho?", "diga", "diz", "Doutor", "Al médico (*doutor*), trato formal: *diga*."),
      A("Aviso no elevador: ___ a porta antes de sair.", "feche", "fecha", "Aviso", "Un cartel (*aviso*) usa el imperativo escrito: *feche*."),
      A("Na receita: ___ o açúcar e mexa bem.", "coloque", "coloca", "receita", "Las recetas usan el imperativo escrito: *coloque*, *mexa*.", ["mexa"]),
      A("Seu Jorge, ___ um minuto, por favor.", "espere", "espera", "Seu Jorge", "A un señor mayor (*seu Jorge*): *espere*."),
      A("Caro passageiro, ___ o cinto de segurança.", "use", "usa", "Caro passageiro", "Un aviso al pasajero: imperativo escrito, *use*."),
      A("Placa na praia: não ___ lixo na areia.", "jogue", "joga", "Placa", "Un cartel (*placa*), y negativo: *não jogue*.", ["não"]),
      A("Dona Ana, ___ à vontade, a casa é sua.", "fique", "fica", "Dona Ana", "A una señora (*dona Ana*): *fique à vontade* (póngase cómoda)."),
      B("Rafa, ___ aí! Como foi o jogo?", "fala", "fale", "Rafa", "Con un amigo (*Rafa*), el imperativo hablado: *fala*, igual a la tercera del presente."),
      B("Bia, ___ cá ver o pôr do sol!", "vem", "venha", "Bia", "Con una amiga (*Bia*): *vem cá!*"),
      B("Cara, ___ isso aqui, que lindo!", "olha", "olhe", "Cara", "*cara* (che) marca la charla: *olha!*"),
      B("Mãe, ___ o almoço que eu lavo a louça.", "faz", "faça", "Mãe", "En casa, con la mamá: *faz*, el imperativo hablado."),
      B("Amiga, ___ para mim amanhã!", "liga", "ligue", "Amiga", "Entre amigas: *liga para mim*."),
      B("João, ___ a verdade: foi você?", "diz", "diga", "João", "Con un amigo (*João*): *diz*, la forma hablada."),
      B("Mano, ___ aí que eu já volto.", "espera", "espere", "Mano", "*mano* (hermano, che) marca la charla: *espera aí*."),
      B("Filho, ___ a mesa para o jantar.", "põe", "ponha", "Filho", "En casa, al hijo: *põe a mesa*, la forma hablada de *pôr*."),
      B("Lu, ___ uma foto nossa!", "tira", "tire", "Lu", "Con una amiga (*Lu*): *tira uma foto!*"),
      B("Pedro, ___ mais alto, não estou ouvindo!", "fala", "fale", "Pedro", "Con un amigo (*Pedro*): *fala*.")
    ] },

    // Semana 16: o (directo) o lhe (indirecto), en la norma.  El habla dice
    // «vi ele», «disse pra ele»; acá se elige entre los dos clíticos.
    { id: "olhe", week: 16, title: "o o lhe", sub: "lo / la o le, en la norma", items: [
      A("Eu ___ vi ontem na praia.", "o", "lhe", "vi", "*ver alguém*: directo → *o* (lo). En el habla: *vi ele*."),
      A("O João? A Bia ___ conhece há anos.", "o", "lhe", "conhece", "*conhecer alguém*: directo → *o*."),
      A("A professora? Eu ___ encontrei no metrô.", "a", "lhe", "encontrei", "*encontrar alguém*: directo, y femenino → *a*."),
      A("Os meninos? Ninguém ___ viu hoje.", "os", "lhes", "viu", "*ver alguém*: directo, plural → *os*."),
      A("O senhor? Eu ___ busco no hotel às oito.", "o", "lhe", "busco", "*buscar alguém* (pasar a buscar): directo → *eu o busco*."),
      A("O Pedro? Eu ___ convidei para a festa.", "o", "lhe", "convidei", "*convidar alguém*: directo → *o convidei*."),
      A("A Ana? Eu ___ espero na saída.", "a", "lhe", "espero", "*esperar alguém*: directo → *a espero*."),
      A("Os documentos? Eu ___ deixei na mesa.", "os", "lhes", "deixei", "*deixar algo*: directo → *os deixei*."),
      A("O senhor? Nós ___ acompanhamos até a porta.", "o", "lhe", "acompanhamos", "*acompanhar alguém*: directo → *o acompanhamos*."),
      A("A sua filha? Eu ___ levei à escola.", "a", "lhe", "levei", "*levar alguém*: directo → *a levei*."),
      B("O João? Eu ___ disse toda a verdade.", "lhe", "o", "disse", "*dizer algo a alguém*: indirecto → *lhe*. En el habla: *disse pra ele*."),
      B("O João? Eu ___ dei um presente.", "lhe", "o", "dei", "*dar algo a alguém*: indirecto → *lhe dei*."),
      B("A Bia? Eu ___ mandei uma mensagem.", "lhe", "a", "mandei", "*mandar algo a alguém*: indirecto → *lhe mandei*."),
      B("O senhor? Eu ___ telefono amanhã.", "lhe", "o", "telefono", "*telefonar a alguém*: indirecto → *lhe telefono*."),
      B("Os alunos? A professora ___ explicou a regra.", "lhes", "os", "explicou", "*explicar algo a alguém*: indirecto, plural → *lhes*."),
      B("A sua mãe? Nós ___ escrevemos um cartão.", "lhe", "a", "escrevemos", "*escrever algo a alguém*: indirecto → *lhe escrevemos*."),
      B("Essa mala ___ pertence, senhor?", "lhe", "o", "pertence", "*pertencer a alguém*: indirecto → *lhe pertence*."),
      B("O Pedro? Eu ___ pedi ajuda.", "lhe", "o", "pedi", "*pedir algo a alguém*: indirecto → *lhe pedi*."),
      B("A Ana? Eu ___ perguntei o nome do restaurante.", "lhe", "a", "perguntei", "*perguntar algo a alguém*: indirecto → *lhe perguntei*."),
      B("Os turistas? O guia ___ mostrou o Pão de Açúcar.", "lhes", "os", "mostrou", "*mostrar algo a alguém*: indirecto, plural → *lhes*.")
    ] },

    // Semana 17: futuro simple en la noticia, el aviso y el contrato; ir +
    // infinitivo en la charla.  La pista es el género del texto.
    { id: "futurovou", week: 17, title: "falará o vai falar", sub: "el texto formal o la charla", items: [
      A("Comunicado: a agência ___ fechada no feriado.", "estará", "vai estar", "Comunicado", "Un comunicado oficial prefiere el futuro simple: *estará*."),
      A("Segundo o edital, as inscrições ___ no dia 5.", "começarão", "vão começar", "edital", "Un edital (convocatoria) es texto formal: *começarão*."),
      A("Contrato: o locatário ___ o aluguel até o dia 10.", "pagará", "vai pagar", "Contrato", "Un contrato usa el futuro simple: *pagará*."),
      A("Previsão do tempo: amanhã ___ no litoral.", "choverá", "vai chover", "Previsão do tempo", "El pronóstico escrito usa el futuro simple: *choverá*."),
      A("Aviso aos passageiros: o embarque ___ às 14h.", "será", "vai ser", "Aviso aos passageiros", "Un aviso oficial: *será*."),
      A("Nota oficial: o prefeito ___ as obras na segunda.", "inaugurará", "vai inaugurar", "Nota oficial", "Una nota oficial: futuro simple, *inaugurará*."),
      A("Prezados clientes, a loja ___ às 10h no domingo.", "abrirá", "vai abrir", "Prezados clientes", "*Prezados clientes* abre un texto formal: *abrirá*."),
      A("No relatório: os resultados ___ publicados em março.", "serão", "vão ser", "relatório", "Un informe es texto formal: *serão publicados*."),
      A("Informamos que o sistema ___ fora do ar à noite.", "estará", "vai estar", "Informamos", "*Informamos que* es fórmula de aviso formal: *estará*."),
      A("Nota do ministério: a vacina ___ gratuita.", "será", "vai ser", "Nota do ministério", "Una nota oficial: futuro simple, *será*."),
      B("Cara, amanhã eu ___ cedo, bora?", "vou surfar", "surfarei", "Cara", "Entre amigos, el futuro es *ir* + infinitivo: *vou surfar*. *Surfarei* suena a discurso."),
      B("No WhatsApp: a gente ___ pizza hoje, topa?", "vai pedir", "pedirá", "WhatsApp", "En un mensaje de WhatsApp: *vai pedir*."),
      B("Mãe, eu ___ tarde hoje, tá?", "vou chegar", "chegarei", "Mãe", "Hablando con la mamá: *vou chegar*."),
      B("Relaxa, ___ tudo certo!", "vai dar", "dará", "Relaxa", "*Relaxa* marca la charla: *vai dar tudo certo* (va a salir todo bien)."),
      B("Bia, você ___ no churrasco sábado?", "vai aparecer", "aparecerá", "Bia", "Con una amiga: *vai aparecer*."),
      B("Hoje eu ___ cedo, tô morto.", "vou dormir", "dormirei", "tô morto", "*tô morto* (estoy muerto) es charla: *vou dormir*."),
      B("Fica tranquila, amanhã cedo eu ___.", "vou te ligar", "te ligarei", "Fica tranquila", "*Fica tranquila* es charla: *vou te ligar*."),
      B("E aí, vocês ___ o jogo onde?", "vão ver", "verão", "E aí", "*E aí* (¿y?, ¿qué onda?) es charla: *vão ver*."),
      B("Valeu, depois eu ___ o dinheiro.", "vou devolver", "devolverei", "Valeu", "*Valeu* (gracias, entre amigos): *vou devolver*."),
      B("Bora pra casa, que ___!", "vai chover", "choverá", "Bora", "*Bora* (vamos) es charla: *vai chover*.")
    ] },

    // Semana 20: tudo (pronombre: todo, todo lo) o todo / toda / todos
    // (delante de un sustantivo).
    { id: "tudotodo", week: 20, title: "tudo o todo", sub: "todo (solo) o todo el, toda la", items: [
      A("Obrigado por ___, Bia, você é demais!", "tudo", "todo", "Obrigado por", "Solo, sin sustantivo: *tudo* (= todo). *Obrigado por tudo*."),
      A("Ele comeu ___ e ainda pediu sobremesa.", "tudo", "todo", "comeu", "*comeu tudo* = se comió todo: solo, sin sustantivo → *tudo*."),
      A("___ bem com você?", "Tudo", "Todo", "bem", "*Tudo bem*: está solo, no va pegado a una cosa → *tudo*."),
      A("Ela sabe ___ sobre o Rio.", "tudo", "todo", "sobre", "*saber tudo sobre* = saber todo sobre: solo, sin una cosa detrás → *tudo*."),
      A("Fiz ___ o que você pediu.", "tudo", "todo", "o que", "*tudo o que* = todo lo que."),
      A("Está ___ pronto para a festa.", "tudo", "todo", "pronto", "*Está tudo pronto* = está todo listo: *tudo*."),
      A("Ele contou ___ para a polícia.", "tudo", "todo", "contou", "*contou tudo* = contó todo: solo → *tudo*."),
      A("Aqui no Leblon ___ é caro.", "tudo", "todo", "é caro", "*tudo é caro* = todo es caro: solo, sin una cosa detrás → *tudo*."),
      A("Entendi ___, obrigada pela explicação.", "tudo", "todo", "Entendi", "*Entendi tudo* = entendí todo."),
      A("Essa notícia muda ___ no projeto.", "tudo", "todo", "muda", "*muda tudo* = cambia todo: *tudo*."),
      B("Trabalhei ___ o dia ontem.", "todo", "tudo", "o dia", "Delante de un sustantivo (*o dia*): *todo* = todo el. *Todo o dia* = el día entero."),
      B("___ a turma foi ao cinema.", "Toda", "Tudo", "a turma", "Delante de un sustantivo femenino (*a turma*): *toda*."),
      B("Ela ligou ___ os dias.", "todos", "tudo", "os dias", "*todos os dias* = todos los días."),
      B("Choveu ___ a semana em São Paulo.", "toda", "tudo", "a semana", "*toda a semana* = toda la semana."),
      B("___ mundo sabe disso.", "Todo", "Tudo", "mundo", "*todo mundo* = todo el mundo, todos. Nunca «tudo mundo»."),
      B("Li ___ o livro da Clarice em um dia.", "todo", "tudo", "o livro", "Delante de un sustantivo (*o livro*): *todo o livro*."),
      B("___ as praias estavam cheias.", "Todas", "Tudo", "as praias", "*todas as praias* = todas las playas."),
      B("Ele conhece ___ o Brasil.", "todo", "tudo", "o Brasil", "*todo o Brasil* = todo Brasil, el país entero."),
      B("___ os alunos passaram na prova.", "Todos", "Tudo", "os alunos", "*todos os alunos* = todos los alumnos."),
      B("Gastei ___ o dinheiro na viagem.", "todo", "tudo", "o dinheiro", "*todo o dinheiro* = toda la plata.")
    ] },

    // Semana 22: ser + participio cuenta la acción (con fecha o agente);
    // estar + participio, el estado que quedó.
    { id: "foiesta", week: 22, title: "foi fechado o está fechado", sub: "la acción o el estado que queda", items: [
      A("O museu ___ fechado em 2020 para obras.", "foi", "está", "em 2020", "Una acción con fecha (*em 2020*): pasiva con *ser*, *foi fechado*."),
      A("A ponte ___ construída em 1974.", "foi", "está", "em 1974", "Cuándo se hizo (*em 1974*): *foi construída*."),
      A("O ladrão ___ preso pela polícia ontem.", "foi", "está", "pela polícia", "Dice quién lo hizo (*pela polícia*): la acción, *foi preso*."),
      A("A carta ___ escrita por Machado de Assis.", "foi", "está", "por Machado de Assis", "Dice quién lo hizo (*por Machado*): *foi escrita*."),
      A("O museu ___ reaberto há pouco, e hoje tem fila na porta.", "foi", "está", "há pouco", "Cuándo pasó (*há pouco*): la acción, *foi reaberto*.", ["hoje"]),
      A("As provas ___ corrigidas pela professora na sexta.", "foram", "estão", "pela professora", "Dice quién lo hizo (*pela professora*): *foram corrigidas*."),
      A("O prefeito ___ eleito em outubro.", "foi", "está", "em outubro", "Un hecho con fecha: *foi eleito*."),
      A("A janela ___ quebrada por uma bola.", "foi", "está", "por uma bola", "Dice qué la rompió (*por uma bola*): la acción, *foi quebrada*."),
      A("O contrato ___ assinado ontem às três.", "foi", "está", "ontem", "Cuándo pasó (*ontem*): *foi assinado*."),
      A("Os documentos ___ entregues pelo correio na segunda.", "foram", "estão", "pelo correio", "Dice cómo llegaron (*pelo correio*): *foram entregues*."),
      B("Reabriram a estrada ontem, mas neste momento ela ___ fechada.", "está", "foi", "neste momento", "Ayer hubo una acción, pero se dice cómo está ahora: un estado, *está fechada*.", ["ontem"]),
      B("Pode entrar, a porta ___ aberta.", "está", "foi", "Pode entrar", "El estado de ahora (podés entrar porque…): *está aberta*."),
      B("A loja ainda ___ fechada, volte mais tarde.", "está", "foi", "ainda", "*ainda* (todavía) habla de un estado: *está fechada*."),
      B("Cuidado, o chão ___ molhado!", "está", "foi", "Cuidado", "Un aviso sobre cómo está el piso: *está molhado*."),
      B("O documento ___ assinado e pronto para enviar.", "está", "foi", "pronto", "Cómo quedó (*pronto*, listo): *está assinado*."),
      B("A luz da cozinha ___ acesa: tem alguém lá?", "está", "foi", "tem alguém lá", "Lo que se ve ahora (por eso preguntás quién hay): *está acesa*."),
      B("Neste momento, o restaurante ___ lotado.", "está", "foi", "Neste momento", "*neste momento*: el estado, *está lotado*."),
      B("O elevador ___ quebrado; vamos de escada.", "está", "foi", "vamos de escada", "Cómo está ahora (por eso, la escalera): *está quebrado*."),
      B("Olha, a mesa ___ ocupada.", "está", "foi", "Olha", "Lo que ves ahora: *está ocupada*."),
      B("O café ___ servido! Venham!", "está", "foi", "Venham", "*O café está servido*: está listo, vengan.")
    ] },

    // Semana 22: los participios dobles.  ter / haver + el regular
    // (prendido); ser / estar + el corto (preso).  Del lado de ter, solo
    // los verbos cuyo corto con ter la norma rechaza (prender, acender,
    // imprimir, eleger, morrer): sin pagar, ganhar, gastar, y tampoco
    // aceitar, entregar ni salvar, porque *tinha aceito*, *tinha entregue*
    // y *tinha salvo* son de uso culto en Brasil y no son un error seguro.
    { id: "aceitado", week: 22, title: "tinha prendido o foi preso", sub: "ter + el regular; ser / estar + el corto", items: [
      A("A planta da sala tinha ___ de sede.", "morrido", "morto", "tinha", "Con *ter* (*tinha*), el participio regular: *tinha morrido*. *Morto* va con *estar*: *está morta*."),
      A("A gente tinha ___ a luz da varanda para a festa.", "acendido", "aceso", "tinha", "Con *ter*: *tinha acendido*. *Aceso* va con *estar*: *está aceso*."),
      A("O povo tinha ___ o prefeito duas vezes.", "elegido", "eleito", "tinha", "Con *ter*: *tinha elegido*. *Eleito* va con *ser*: *foi eleito*."),
      A("A polícia já tinha ___ o suspeito.", "prendido", "preso", "tinha", "Con *ter*: *tinha prendido*. *Preso* va con *ser* y *estar*."),
      A("Eu tinha ___ as passagens em casa.", "imprimido", "impresso", "tinha", "Con *ter*: *tinha imprimido*."),
      A("Alguém tinha ___ a luz da sala.", "acendido", "aceso", "tinha", "Con *ter*: *tinha acendido*. *Aceso* va con *estar*: *está aceso*."),
      A("O povo tem ___ sempre os mesmos políticos.", "elegido", "eleito", "tem", "Con *ter* (*tem*): *tem elegido*. *Eleito* va con *ser*: *foi eleito*."),
      A("Este mês a polícia tem ___ muitos ladrões no bairro.", "prendido", "preso", "tem", "Con *ter* (*tem*): *tem prendido*. *Preso* va con *ser* y *estar*."),
      A("Ultimamente eu tenho ___ tudo no trabalho, não em casa.", "imprimido", "impresso", "tenho", "Con *ter* (*tenho*): *tenho imprimido*."),
      A("As plantas do escritório têm ___ por falta de água.", "morrido", "morto", "têm", "Con *ter* (*têm*): *têm morrido*."),
      B("O convite foi ___ por todos.", "aceito", "aceitado", "foi", "Con *ser* (*foi*), el participio corto: *foi aceito*."),
      B("A encomenda foi ___ ontem de manhã.", "entregue", "entregada", "foi", "Con *ser*: *foi entregue*, con *-e* y sin *-ado*."),
      B("O prefeito foi ___ em outubro.", "eleito", "elegido", "foi", "Con *ser*: *foi eleito*."),
      B("O suspeito está ___ desde ontem.", "preso", "prendido", "está", "Con *estar*: *está preso*."),
      B("Os boletos já estão ___ na mesa.", "impressos", "imprimidos", "estão", "Con *estar*: *estão impressos*."),
      B("A luz da cozinha estava ___.", "acesa", "acendida", "estava", "Con *estar*: *estava acesa*."),
      B("Na novela, o vilão foi ___ no último capítulo.", "morto", "matado", "foi", "Con *ser*: *foi morto*, el corto (sirve para *matar* y *morrer*)."),
      B("A conta já está ___, pode ir.", "paga", "pagada", "está", "Con *estar*: *está paga*, el corto, que concuerda."),
      B("A proposta foi ___ pela diretoria.", "aceita", "aceitada", "foi", "Con *ser*: *foi aceita*, el corto, que concuerda."),
      B("A sala está ___, pode entrar.", "limpa", "limpada", "está", "Con *estar*: *está limpa*.")
    ] },

    // Semana 22: estar (cómo estás) o ficar (cómo te pusiste: cambio de
    // estado).  «Me puse nervioso» = fiquei nervoso.
    { id: "estarficar", week: 22, title: "estar o ficar", sub: "cómo estás o cómo te pusiste", items: [
      A("Agora eu ___ cansado, mas feliz.", "estou", "fico", "Agora", "Cómo estás ahora (*agora*): *estar*."),
      A("Como você ___ hoje? Melhor?", "está", "fica", "Como você", "Preguntar cómo está alguien: *como você está?*"),
      A("A sala ___ vazia neste momento.", "está", "fica", "neste momento", "Un estado en este momento: *está vazia*."),
      A("Ela ainda ___ doente, não vem.", "está", "fica", "ainda", "*ainda* (todavía): un estado que sigue, *está doente*."),
      A("Ele ___ bravo comigo desde ontem.", "está", "fica", "desde ontem", "Un estado que dura (*desde ontem*): *está bravo*."),
      A("O céu ___ nublado agora.", "está", "fica", "agora", "Cómo está ahora: *está nublado*."),
      A("Vocês ___ prontos? O táxi chegou.", "estão", "ficam", "O táxi chegou", "Preguntar si ya están listos: *estão prontos?*"),
      A("Você ___ com uma cara triste hoje.", "está", "fica", "hoje", "Cómo se te ve hoy: *está*."),
      A("Neste momento, o João ___ ocupado.", "está", "fica", "Neste momento", "*neste momento*: el estado, *está ocupado*."),
      A("Desculpa, hoje eu ___ sem tempo.", "estou", "fico", "hoje", "Cómo estás hoy: *estou sem tempo*."),
      B("Depois da trilha, eu ___ muito cansado.", "fiquei", "estive", "Depois da trilha", "Un cambio después de algo (*depois da trilha*): *ficar* → *fiquei cansado*."),
      B("Quando viu a conta, ele ___ vermelho.", "ficou", "esteve", "Quando viu a conta", "Se puso colorado al ver algo: cambio → *ficou vermelho*."),
      B("Ela ___ nervosa com a notícia.", "ficou", "esteve", "com a notícia", "Se puso nerviosa por algo: *ficou nervosa*. *Se pôs nervosa* existe, pero suena a libro."),
      B("Com a chuva, a rua ___ alagada.", "ficou", "esteve", "Com a chuva", "Un cambio causado por algo (*com a chuva*): *ficou alagada*."),
      B("Depois da festa, a sala ___ uma bagunça.", "ficou", "esteve", "Depois da festa", "Cómo quedó después: *ficou uma bagunça*."),
      B("Quando o professor chegou, todos ___ quietos.", "ficaram", "estiveram", "Quando o professor chegou", "Se quedaron callados al llegar el profesor: *ficaram*."),
      B("Ele ___ careca muito jovem.", "ficou", "esteve", "muito jovem", "Quedarse pelado (un cambio): *ficou careca*."),
      B("Quando soube do resultado, eu ___ muito feliz.", "fiquei", "estive", "Quando soube", "Me alegré al enterarme (un cambio): *fiquei feliz*."),
      B("Depois do susto, a gente ___ calado.", "ficou", "esteve", "Depois do susto", "Un cambio después del susto: *a gente ficou calado*."),
      B("O céu ___ escuro de repente.", "ficou", "esteve", "de repente", "*de repente* marca un cambio: *ficou escuro*.")
    ] },

    // Semana 30: la hipótesis en el pasado.  Después de se, tivesse +
    // participio; en la consecuencia, teria + participio.
    { id: "tivesseteria", week: 30, title: "tivesse o teria", sub: "la condición (se) o la consecuencia", items: [
      A("Se eu ___ estudado, teria passado.", "tivesse", "teria", "Se", "Después de *se*: *tivesse* + participio. «Se eu teria» es un error (el condicional va del otro lado)."),
      A("Se você ___ chegado antes, teria visto o show.", "tivesse", "teria", "Se você", "Después de *se*: *tivesse chegado*."),
      A("Se a gente ___ saído cedo, não teria pegado trânsito.", "tivesse", "teria", "Se a gente", "La condición (*se*): *tivesse saído*."),
      A("Eu teria ido, se ___ sabido.", "tivesse", "teria", "se", "Detrás de *se*, aunque venga al final: *tivesse sabido*."),
      A("Se eles ___ ligado, eu teria atendido.", "tivessem", "teriam", "Se eles", "Después de *se*: *tivessem ligado*."),
      A("Se não ___ chovido, o show teria sido incrível.", "tivesse", "teria", "Se não", "Después de *se*: *tivesse chovido*."),
      A("Teríamos comprado a casa se o banco ___ aprovado o empréstimo.", "tivesse", "teria", "se o banco", "Después de *se*: *tivesse aprovado*."),
      A("Se ela ___ pedido, eu teria ajudado.", "tivesse", "teria", "Se ela", "Después de *se*: *tivesse pedido*."),
      A("Se vocês ___ avisado, teríamos esperado.", "tivessem", "teriam", "Se vocês", "Después de *se*: *tivessem avisado*."),
      A("Se o juiz ___ visto o lance, teria marcado pênalti.", "tivesse", "teria", "Se o juiz", "Después de *se*: *tivesse visto*."),
      B("Se eu tivesse treinado mais, ___ ganhado a corrida.", "teria", "tivesse", "tivesse treinado", "La otra mitad ya tiene *tivesse*: acá va la consecuencia, *teria ganhado*."),
      B("Se ela tivesse chegado a tempo, ___ pegado o voo.", "teria", "tivesse", "tivesse chegado", "La consecuencia: *teria pegado*."),
      B("Se a gente tivesse reservado, não ___ ficado sem mesa.", "teria", "tivesse", "tivesse reservado", "La consecuencia: *teria ficado*."),
      B("Eu ___ aceitado o emprego, se tivesse recebido a proposta.", "teria", "tivesse", "se tivesse recebido", "La condición está después (*se tivesse…*): acá, *teria aceitado*."),
      B("Se eles tivessem pedido desculpas, ela ___ perdoado.", "teria", "tivesse", "tivessem pedido", "La consecuencia: *teria perdoado*."),
      B("Se não tivesse ventado tanto, o barco ___ saído.", "teria", "tivesse", "tivesse ventado", "La consecuencia: *teria saído*."),
      B("Nós ___ comprado o carro se o preço tivesse baixado.", "teríamos", "tivéssemos", "se o preço tivesse baixado", "La condición va con *se*; la consecuencia, *teríamos comprado*."),
      B("Se ela tivesse estudado medicina, ___ sido uma ótima médica.", "teria", "tivesse", "tivesse estudado", "La consecuencia: *teria sido*."),
      B("Se vocês tivessem chegado cedo, nós ___ almoçado juntos.", "teríamos", "tivéssemos", "tivessem chegado", "La consecuencia: *teríamos almoçado*."),
      B("Se o goleiro tivesse pulado antes, ___ defendido o pênalti.", "teria", "tivesse", "tivesse pulado", "La consecuencia: *teria defendido*.")
    ] },

    // Semana 31: ia / tinha ido (lo que pasaba, lo que ya había pasado) o
    // iria / teria ido (la hipótesis y el futuro del pasado en la norma
    // escrita; en la charla también se dice ia).
    { id: "iairia", week: 31, title: "ia o iria", sub: "lo que pasaba o lo que pasaría (y tinha ido / teria ido)", items: [
      A("Quando eu era criança, ___ à praia todo domingo.", "ia", "iria", "todo domingo", "Una costumbre del pasado (*todo domingo*): imperfeito, *ia*.", ["criança", "era"]),
      A("Antigamente a gente ___ ao cinema toda semana.", "ia", "iria", "Antigamente", "*antigamente* + costumbre: *ia*.", ["toda", "semana"]),
      A("Quando cheguei, ela já ___ embora.", "tinha ido", "teria ido", "já", "Ya había pasado, es un hecho: *tinha ido*. *Teria ido* es hipótesis.", ["Quando", "cheguei"]),
      A("Naquela época, eles ___ de bonde para o centro.", "iam", "iriam", "Naquela época", "Una costumbre de *naquela época*: *iam*."),
      A("Todo verão, nós ___ para Búzios.", "íamos", "iríamos", "Todo verão", "Lo que se hacía cada verano: *íamos*."),
      A("Quando eu morava em Recife, ___ à praia de Boa Viagem.", "ia", "iria", "Quando eu morava", "Lo que se hacía en esa época (*quando eu morava*): *ia*."),
      A("Em 2010, eu ___ trabalhar de bicicleta todos os dias.", "ia", "iria", "todos os dias", "Costumbre (*todos os dias*): *ia*.", ["2010"]),
      A("Quando conheci a Bia, ela já ___ a Salvador três vezes.", "tinha ido", "teria ido", "Quando conheci a Bia", "Un hecho anterior a otro pasado: *tinha ido*."),
      A("Na infância, ela ___ à casa da avó nas férias.", "ia", "iria", "Na infância", "Costumbre de la infancia: *ia*.", ["nas", "férias"]),
      A("Nas férias, a gente sempre ___ para a casa da praia.", "ia", "iria", "sempre", "Una costumbre (*sempre*, en las vacaciones): *ia*.", ["Nas", "férias"]),
      B("Em nota, o ministro afirmou que ___ à cerimônia se tivesse tempo.", "iria", "ia", "Em nota", "Hipótesis en un texto formal (*em nota*): *iria*. *Ia* es del habla.", ["tivesse"]),
      B("No relatório: sem a chuva, a obra ___ terminado em março.", "teria", "tinha", "No relatório", "Hipótesis (*sem a chuva*) en un informe: *teria terminado*. *Tinha terminado* es del habla."),
      B("Prezados, se houvesse verba, a diretoria ___ ao congresso.", "iria", "ia", "Prezados", "Texto formal (*Prezados*) e hipótesis: *iria*.", ["houvesse"]),
      B("Segundo o jornal, o presidente ___ a Lisboa na semana seguinte.", "iria", "ia", "Segundo o jornal", "El futuro visto desde el pasado, en la prensa: *iria*."),
      B("Na redação do Enem: se o país investisse em educação, ___ mais longe.", "iria", "ia", "Na redação", "Hipótesis en una redacción: *iria*, la forma de la norma.", ["investisse"]),
      B("Em depoimento, a testemunha disse que, sem o acidente, ___ ao trabalho.", "teria ido", "tinha ido", "Em depoimento", "Algo que no pasó, en un texto formal: *teria ido*."),
      B("O comunicado informou que a delegação ___ ao Japão em maio.", "iria", "ia", "O comunicado", "El futuro visto desde el pasado, en un comunicado: *iria*."),
      B("No artigo, a autora sustenta que, sem a reforma, o sistema ___ à falência.", "teria ido", "tinha ido", "No artigo", "Hipótesis sobre el pasado en un artículo: *teria ido*."),
      B("Senhor diretor, se fosse possível, eu ___ à reunião de amanhã com a equipe.", "iria", "ia", "Senhor diretor", "Al director, con *se fosse possível*: *iria*.", ["fosse", "possível"]),
      B("Na entrevista ao jornal, o técnico disse que, com mais tempo, o time ___ à final.", "teria ido", "tinha ido", "Na entrevista", "Algo que no pasó, en la prensa: *teria ido*.")
    ] },

    // Semana 32: la pasiva sintética concuerda (vendem-se casas); con
    // preposición, no (precisa-se de, trata-se de).
    { id: "vendese", week: 32, title: "vende-se o vendem-se", sub: "uno, o con preposición; o varios", items: [
      A("___ apartamento novo no Leblon.", "Vende-se", "Vendem-se", "apartamento", "*apartamento* (singular) es el sujeto: *vende-se*."),
      A("___ de garçons com experiência.", "Precisa-se", "Precisam-se", "de", "Con preposición (*precisar de*), el verbo no concuerda: *precisa-se de garçons*."),
      A("___ quarto para estudantes perto da PUC.", "Aluga-se", "Alugam-se", "quarto", "*quarto* (singular): *aluga-se*."),
      A("___ casa com piscina em Búzios.", "Vende-se", "Vendem-se", "casa", "*casa* (singular): *vende-se*."),
      A("___ de professores de inglês para o curso.", "Precisa-se", "Precisam-se", "de", "Con *de*, sin sujeto: *precisa-se de*, siempre en singular."),
      A("___ um carro usado em bom estado.", "Vende-se", "Vendem-se", "um carro", "*um carro* (singular): *vende-se*."),
      A("___ de vendedores para o Natal.", "Precisa-se", "Precisam-se", "de", "*precisa-se de* + plural: el verbo sigue en singular."),
      A("___ de problemas sérios no projeto.", "Trata-se", "Tratam-se", "de", "*trata-se de*: en la norma, siempre en singular."),
      A("___ sala comercial no Centro.", "Aluga-se", "Alugam-se", "sala", "*sala* (singular): *aluga-se*."),
      A("___ de ajuda na cozinha do restaurante.", "Precisa-se", "Precisam-se", "de", "Con preposición: *precisa-se de*."),
      B("___ apartamentos novos no Leblon.", "Vendem-se", "Vende-se", "apartamentos", "*apartamentos* es el sujeto (plural): *vendem-se*. En el habla se oye «vende-se»; la norma concuerda."),
      B("___ quartos para estudantes perto da PUC.", "Alugam-se", "Aluga-se", "quartos", "*quartos* (plural): *alugam-se*."),
      B("___ consertos de bicicleta e de patinete.", "Fazem-se", "Faz-se", "consertos", "*consertos* (plural): *fazem-se*."),
      B("___ casas na praia de Búzios.", "Vendem-se", "Vende-se", "casas", "*casas* (plural): *vendem-se*."),
      B("___ aulas de violão e de piano.", "Dão-se", "Dá-se", "aulas", "*aulas* (plural): *dão-se aulas*."),
      B("___ salas comerciais no Centro do Rio.", "Alugam-se", "Aluga-se", "salas comerciais", "*salas* (plural): *alugam-se*."),
      B("___ bicicletas por hora na orla.", "Alugam-se", "Aluga-se", "bicicletas", "*bicicletas* (plural): *alugam-se*."),
      B("___ cópias e encadernações na hora.", "Fazem-se", "Faz-se", "cópias", "*cópias e encadernações* (plural): *fazem-se*."),
      B("___ ingressos para o show na bilheteria.", "Vendem-se", "Vende-se", "ingressos", "*ingressos* (plural): *vendem-se*."),
      B("___ chaves na hora, com garantia.", "Fazem-se", "Faz-se", "chaves", "*chaves* (plural): *fazem-se*.")
    ] },

    // Semana 36: há (hace, tiempo que pasó) o a (dentro de, distancia).
    { id: "haa", week: 36, title: "há o a", sub: "hace (ya pasó) o dentro de, a (distancia)", items: [
      A("Moro no Rio ___ dois anos.", "há", "a", "Moro", "Tiempo que dura hasta hoy («hace»): *há*, de *haver*. Se puede cambiar por *faz*."),
      A("Cheguei ___ dez minutos.", "há", "a", "Cheguei", "Ya pasó (*cheguei*): *há dez minutos* = hace diez minutos."),
      A("___ muito tempo que não vejo a Bia.", "Há", "A", "não vejo", "*Há muito tempo que…* = hace mucho que: *há* (o *faz*)."),
      A("Ela saiu daqui ___ pouco.", "há", "a", "saiu", "Ya pasó (*saiu*): *há pouco* = hace un rato."),
      A("A gente se conheceu ___ vinte anos.", "há", "a", "se conheceu", "Pasado (*se conheceu*): *há vinte anos*."),
      A("O prédio foi construído ___ um século.", "há", "a", "foi construído", "Hace un siglo: *há um século*."),
      A("Trabalho nesta empresa ___ cinco anos.", "há", "a", "Trabalho", "Tiempo que dura hasta hoy: *há cinco anos*."),
      A("___ quanto tempo você estuda português?", "Há", "A", "estuda", "*Há quanto tempo…?* = ¿hace cuánto…?"),
      A("Isso aconteceu ___ três semanas.", "há", "a", "aconteceu", "Ya pasó (*aconteceu*): *há três semanas*."),
      A("Não chove ___ meses no sertão.", "há", "a", "Não chove", "Tiempo que dura hasta hoy: *há meses*."),
      B("Daqui ___ dois anos, quero morar em Lisboa.", "a", "há", "Daqui", "*Daqui a* + tiempo = dentro de: futuro, *a*. «Daqui há» es un error frecuente (también de nativos)."),
      B("A farmácia fica ___ dois quarteirões.", "a", "há", "fica", "Distancia (*fica a…*): *a*."),
      B("O show começa daqui ___ dez minutos.", "a", "há", "daqui", "*daqui a dez minutos* = dentro de diez minutos."),
      B("A praia fica ___ cinco minutos de carro.", "a", "há", "fica", "Distancia en tiempo (*fica a cinco minutos*): *a*."),
      B("Estamos ___ poucos dias do Carnaval.", "a", "há", "Estamos", "Lo que falta (*estar a…*): *a*."),
      B("Volto daqui ___ uma semana.", "a", "há", "daqui", "*daqui a uma semana* = dentro de una semana."),
      B("A cidade fica ___ 300 quilômetros do Rio.", "a", "há", "fica", "Distancia: *a 300 quilômetros*."),
      B("O hotel está ___ cem metros da praia.", "a", "há", "metros", "Distancia (*cem metros*): *a*."),
      B("Daqui ___ pouco a gente sai.", "a", "há", "Daqui", "*daqui a pouco* = dentro de un rato: *a*."),
      B("Estamos ___ uma semana da prova.", "a", "há", "Estamos", "Lo que falta: *estamos a uma semana*.")
    ] },

    // Semana 41: el -ra portugués es pluscuamperfecto (saíra = había
    // salido), no el «saliera» del castellano, que es -sse (saísse).
    { id: "sairasaisse", week: 41, title: "saíra o saísse", sub: "pluscuamperfecto o subjuntivo", items: [
      A("Quando o médico chegou, o paciente já ___ do hospital.", "saíra", "saísse", "já", "Anterior a otro pasado («ya había salido»): mais-que-perfeito simples, *saíra*.", ["Quando", "chegou"]),
      A("Quando a polícia chegou, o ladrão já ___ pela janela.", "fugira", "fugisse", "Quando a polícia chegou", "Ya había pasado: *fugira* (= tinha fugido)."),
      A("Machado publicou o livro que ___ anos antes.", "escrevera", "escrevesse", "anos antes", "Anterioridad (*anos antes*): *escrevera* (= tinha escrito)."),
      A("Ao abrir a porta, percebeu que alguém ___ a casa.", "revirara", "revirasse", "percebeu que", "*percebeu que* + un hecho anterior: indicativo, *revirara*."),
      A("Quando a ajuda chegou, a enchente já ___ o bairro.", "destruíra", "destruísse", "já", "Ya había pasado: *destruíra* (= tinha destruído).", ["Quando", "chegou"]),
      A("Ele devolveu o dinheiro que ___ emprestado.", "pedira", "pedisse", "devolveu", "Lo pidió antes de devolverlo: *pedira* (= tinha pedido)."),
      A("Ela finalmente encontrou o anel que ___ na praia.", "perdera", "perdesse", "finalmente encontrou", "Lo había perdido antes: *perdera*."),
      A("O autor reconheceu o erro que ___ na primeira edição.", "cometera", "cometesse", "reconheceu", "Un hecho anterior: *cometera* (= tinha cometido)."),
      A("Quando acordei, a chuva forte já ___.", "passara", "passasse", "Quando acordei", "Ya había pasado al despertarme: *passara*."),
      A("Ela contou que ___ o Pelé quando criança.", "conhecera", "conhecesse", "contou que", "*contou que* + un hecho anterior: *conhecera* (= tinha conhecido)."),
      B("Se eu ___ tempo, viajaria mais.", "tivesse", "tivera", "Se", "Después de *se* hipotético: *tivesse*. El «si tuviera» del castellano no pasa: *tivera* quiere decir «había tenido»."),
      B("Embora ___ cansada, ela foi à reunião.", "estivesse", "estivera", "Embora", "*embora* pide subjuntivo: *estivesse*, no *estivera*."),
      B("Se ela ___ a verdade, não teria ido.", "soubesse", "soubera", "Se ela", "Después de *se*: *soubesse*. *Soubera* = había sabido."),
      B("Mesmo que ___ dinheiro, ele não compraria.", "tivesse", "tivera", "Mesmo que", "*mesmo que* + subjuntivo: *tivesse*."),
      B("Pediu que eu ___ mais cedo.", "chegasse", "chegara", "Pediu que", "*pediu que* + subjuntivo: *chegasse*."),
      B("Talvez ela ___ razão, mas não disse nada.", "tivesse", "tivera", "Talvez", "*talvez* + subjuntivo: *tivesse*."),
      B("Se nós ___ mais tempo, terminaríamos o projeto.", "tivéssemos", "tivéramos", "Se nós", "Después de *se*: *tivéssemos*."),
      B("Ainda que ___ frio, fomos à praia.", "fizesse", "fizera", "Ainda que", "*ainda que* (aunque) + subjuntivo: *fizesse*."),
      B("Gostaria que você ___ comigo.", "viesse", "viera", "Gostaria que", "*gostaria que* + subjuntivo: *viesse*."),
      B("Se o governo ___ mais em saneamento, haveria menos doenças.", "investisse", "investira", "Se o governo", "Después de *se* hipotético: *investisse*.")
    ] },

    // Semana 41: tinha feito (antes de otro pasado) o tenho feito (viene
    // pasando hasta hoy).
    { id: "tinhatenho", week: 41, title: "tinha feito o tenho feito", sub: "antes de otro pasado o viene pasando hasta hoy", items: [
      A("Quando cheguei, eles já ___ o jantar.", "tinham feito", "têm feito", "Quando cheguei", "Anterior a otro pasado (*quando cheguei*): *tinham feito*."),
      A("Eu nunca ___ feijoada antes daquela viagem.", "tinha comido", "tenho comido", "antes daquela viagem", "Antes de un momento pasado: *tinha comido*."),
      A("Quando a reunião começou, ela já ___ o relatório.", "tinha enviado", "tem enviado", "Quando a reunião começou", "Ya había pasado: *tinha enviado*."),
      A("Ele disse que ___ o filme no ano anterior.", "tinha visto", "tem visto", "no ano anterior", "Anterior a otro pasado (*no ano anterior*): *tinha visto*."),
      A("Quando liguei, a loja do shopping já ___.", "tinha fechado", "tem fechado", "Quando liguei", "Ya había cerrado cuando llamé: *tinha fechado*."),
      A("Eu ___ o livro antes de ver a série.", "tinha lido", "tenho lido", "antes de ver", "Primero el libro, después la serie: *tinha lido*."),
      A("Até 2019, o país nunca ___ uma crise assim.", "tinha enfrentado", "tem enfrentado", "Até 2019", "Hasta un momento pasado (*até 2019*): *tinha enfrentado*."),
      A("Quando o médico chegou, o paciente já ___ melhorado.", "tinha", "tem", "Quando o médico chegou", "Anterior a otro pasado: *tinha melhorado*."),
      A("Ela me contou que ___ o emprego na semana anterior.", "tinha perdido", "tem perdido", "na semana anterior", "Anterior al momento en que lo contó: *tinha perdido*."),
      A("No dia da prova, eu já ___ toda a matéria.", "tinha estudado", "tenho estudado", "No dia da prova", "Antes de un día pasado: *tinha estudado*."),
      B("Ultimamente eu ___ muito, até nos fins de semana.", "tenho trabalhado", "tinha trabalhado", "Ultimamente", "Algo que viene pasando (*ultimamente*): *tenho trabalhado*."),
      B("Nos últimos meses, ___ muito no Rio.", "tem chovido", "tinha chovido", "Nos últimos meses", "Viene pasando hasta hoy: *tem chovido*."),
      B("Desde janeiro, a gente ___ menos carne.", "tem comido", "tinha comido", "Desde janeiro", "Desde un momento hasta hoy: *tem comido*."),
      B("Ela ___ bem nas últimas semanas.", "tem dormido", "tinha dormido", "nas últimas semanas", "Repetido hasta hoy: *tem dormido*."),
      B("Este ano, os preços ___ sem parar.", "têm subido", "tinham subido", "Este ano", "Viene pasando este año: *têm subido*."),
      B("Vocês ___ ao cinema ultimamente?", "têm ido", "tinham ido", "ultimamente", "*ultimamente*: *têm ido*."),
      B("Desde a mudança para Niterói, eu ___ melhor.", "tenho me sentido", "tinha me sentido", "Desde a mudança", "Desde la mudanza hasta hoy: *tenho me sentido*."),
      B("O governo ___ investido em saneamento nos últimos anos.", "tem", "tinha", "nos últimos anos", "Viene pasando (*nos últimos anos*): *tem investido*."),
      B("De uns tempos para cá, ele ___ cedo.", "tem acordado", "tinha acordado", "De uns tempos para cá", "*de uns tempos para cá* (de un tiempo a esta parte): *tem acordado*."),
      B("Hoje em dia, muitos jovens ___ a cidade.", "têm deixado", "tinham deixado", "Hoje em dia", "Viene pasando hoy: *têm deixado*.")
    ] },

    // Semana 43: en la carta formal, el pronombre según la regencia en
    // portugués, que no siempre es la del castellano (convidá-lo, no «le
    // invito»; agradeço-lhe).  Sin ajudar, atender ni avisar, que admiten
    // las dos construcciones.
    { id: "olhecarta", week: 43, title: "o o lhe en la carta formal", sub: "cumprimento-o, agradeço-lhe", items: [
      A("Desde já ___ cumprimento pela iniciativa.", "o", "lhe", "cumprimento", "*cumprimentar alguém*: directo → *o*."),
      A("Prezado senhor, gostaria de ___ convidar para a palestra.", "o", "lhe", "convidar", "*convidar alguém*: directo → *o convidar*."),
      A("Prezada senhora, nós ___ parabenizamos pelo prêmio.", "a", "lhe", "parabenizamos", "*parabenizar alguém*: directo → *a parabenizamos*."),
      A("Prezado senhor, nós ___ receberemos com prazer em nossa sede.", "o", "lhe", "receberemos", "*receber alguém*: directo → *o receberemos*."),
      A("Prezado cliente, nossa equipe ___ visitará na segunda-feira.", "o", "lhe", "visitará", "*visitar alguém*: directo → *o visitará*."),
      A("Prezado candidato, nós ___ aguardamos na entrevista.", "o", "lhe", "aguardamos", "*aguardar alguém*: directo → *o aguardamos*."),
      A("Senhora diretora, o conselho ___ elegeu por unanimidade.", "a", "lhe", "elegeu", "*eleger alguém*: directo → *a elegeu*."),
      A("Caro professor, eu ___ consultei sobre o tema.", "o", "lhe", "consultei", "*consultar alguém*: directo → *o consultei*."),
      A("Prezado senhor, a empresa ___ contratou em março.", "o", "lhe", "contratou", "*contratar alguém*: directo → *o contratou*."),
      A("Prezado cliente, a central ___ chamará em breve.", "o", "lhe", "chamará", "*chamar alguém*: directo → *o chamará*."),
      B("Desde já ___ agradeço a atenção.", "lhe", "o", "agradeço", "*agradecer algo a alguém*: indirecto → *lhe agradeço*."),
      B("Prezado senhor, venho ___ pedir que confirme o recebimento.", "lhe", "o", "pedir", "*pedir algo a alguém*: indirecto → *lhe pedir*."),
      B("Prezada senhora, nós ___ desejamos boas festas.", "lhe", "a", "desejamos", "*desejar algo a alguém*: indirecto → *lhe desejamos*."),
      B("Prezado cliente, a loja ___ enviará a nota fiscal.", "lhe", "o", "enviará", "*enviar algo a alguém*: indirecto → *lhe enviará*."),
      B("Prezado senhor, nós ___ garantimos que o problema será resolvido.", "lhe", "o", "garantimos", "*garantir algo a alguém*: indirecto → *lhe garantimos*."),
      B("Caro colega, eu ___ recomendo este livro.", "lhe", "o", "recomendo", "*recomendar algo a alguém*: indirecto → *lhe recomendo*."),
      B("Prezado aluno, a secretaria ___ responderá em breve.", "lhe", "o", "responderá", "*responder a alguém*: indirecto → *lhe responderá*."),
      B("Senhor diretor, eu ___ comunico que estarei de férias.", "lhe", "o", "comunico", "*comunicar algo a alguém*: indirecto → *lhe comunico*."),
      B("Prezada senhora, o banco ___ devolverá o valor.", "lhe", "a", "devolverá", "*devolver algo a alguém*: indirecto → *lhe devolverá*."),
      B("Caro autor, a revista ___ agradece a colaboração.", "lhe", "o", "agradece", "*agradecer algo a alguém*: indirecto → *lhe agradece*.")
    ] },

    // Semana 48: alegar (una justificación, en defensa propia, que quien
    // cita no da por cierta) o reconhecer (admitir algo en contra de uno).
    { id: "alegar", week: 48, title: "alegar o reconhecer", sub: "se justifica o lo admite", items: [
      A("O réu ___ que estava em casa na hora do crime.", "alegou", "reconheceu", "na hora do crime", "Una coartada, en defensa propia: *alegou*."),
      A("Para faltar à aula, o aluno ___ que estava doente.", "alegou", "reconheceu", "Para faltar", "Una excusa para faltar: *alegou*."),
      A("A empresa ___ problemas técnicos para justificar o atraso.", "alegou", "reconheceu", "para justificar", "Para justificarse: *alegou*."),
      A("Em sua defesa, o motorista ___ que o sinal estava apagado.", "alegou", "reconheceu", "Em sua defesa", "*em sua defesa*: *alegou*."),
      A("O deputado ___ motivos de saúde para não comparecer.", "alegou", "reconheceu", "para não comparecer", "Una razón para no ir: *alegou*."),
      A("O inquilino ___ falta de dinheiro para não pagar o aluguel.", "alegou", "reconheceu", "para não pagar", "Una justificación para no pagar: *alegou*."),
      A("A defesa ___ que as provas eram ilegais.", "alegou", "reconheceu", "A defesa", "Lo que sostiene la defensa a su favor: *alegou*."),
      A("O jogador ___ cansaço para sair do treino mais cedo.", "alegou", "reconheceu", "para sair", "Una excusa para irse: *alegou*."),
      A("O funcionário ___ que o sistema estava fora do ar quando perdeu o prazo.", "alegou", "reconheceu", "quando perdeu o prazo", "Se justifica por el plazo perdido: *alegou*."),
      A("Sem apresentar provas, o candidato ___ fraude na eleição.", "alegou", "reconheceu", "Sem apresentar provas", "Afirma sin probar: *alegou*."),
      B("O ministro ___ que o próprio governo errou.", "reconheceu", "alegou", "o próprio governo", "Admite un error propio: *reconheceu*."),
      B("A empresa ___ a falha e pediu desculpas.", "reconheceu", "alegou", "pediu desculpas", "Admite y pide disculpas: *reconheceu*."),
      B("O técnico ___ que o time jogou mal.", "reconheceu", "alegou", "jogou mal", "Admite algo en contra de su equipo: *reconheceu*."),
      B("Depois do debate, o candidato ___ a derrota.", "reconheceu", "alegou", "a derrota", "*reconhecer a derrota* = aceptarla."),
      B("O autor ___ os próprios erros no prefácio.", "reconheceu", "alegou", "os próprios erros", "Admite sus errores: *reconheceu*."),
      B("O prefeito ___ que a obra atrasou por falta de planejamento da própria prefeitura.", "reconheceu", "alegou", "da própria prefeitura", "Admite una culpa propia: *reconheceu*.", ["atrasou", "falta"]),
      B("Humildemente, ela ___ que não sabia a resposta.", "reconheceu", "alegou", "Humildemente", "Con humildad, admite: *reconheceu*."),
      B("O banco ___ a cobrança indevida e devolveu o dinheiro.", "reconheceu", "alegou", "devolveu o dinheiro", "Admite el error y lo repara: *reconheceu*."),
      B("O réu ___ a culpa diante do juiz.", "reconheceu", "alegou", "a culpa", "*reconhecer a culpa* = admitirla."),
      B("A diretora ___ que a escola falhou com os alunos.", "reconheceu", "alegou", "falhou", "Admite una falla propia: *reconheceu*.")
    ] },

    // Semana 49: la norma escrita (o vi, enviá-lo) o el habla de Brasil
    // (vi ele, me liga).  La pista es el género: un ofício o un WhatsApp.
    { id: "normahabla", week: 49, title: "vi-o o vi ele", sub: "la norma escrita o el habla de Brasil", items: [
      A("No ofício: o documento? ___ ontem ao setor jurídico.", "Encaminhei-o", "Encaminhei ele", "No ofício", "En un *ofício*, la norma: *encaminhei-o*. *Encaminhei ele* es del habla."),
      A("Na carta ao síndico: o porteiro? ___ várias vezes, sem sucesso.", "Procurei-o", "Procurei ele", "Na carta", "En una carta formal: *procurei-o*."),
      A("No relatório: os dados? ___ em tabelas no anexo.", "Organizamo-los", "Organizamos eles", "No relatório", "En un informe: *organizamo-los* (la *-s* de *-mos* cae ante *-los*)."),
      A("No e-mail ao diretor: ___ que o prazo terminou.", "informo-lhe", "te informo", "ao diretor", "Al director, en la norma: *informo-lhe*. *Te* es de la charla."),
      A("Na resposta ao cliente: seu pedido? ___ amanhã.", "Vamos enviá-lo", "Vamos enviar ele", "Na resposta ao cliente", "A un cliente, por escrito: *vamos enviá-lo*."),
      A("Na ata: a proposta? A diretoria ___ por unanimidade.", "a aprovou", "aprovou ela", "Na ata", "En un acta: *a aprovou*. *Aprovou ela* es del habla."),
      A("No parecer: as testemunhas? O juiz ___ na sexta.", "as ouviu", "ouviu elas", "No parecer", "En un dictamen: *as ouviu*."),
      A("Na petição: o contrato? O réu ___ em 2019.", "o assinou", "assinou ele", "Na petição", "En una petición judicial: *o assinou*."),
      A("Senhor coordenador, ___ que revise a minha matrícula.", "peço-lhe", "te peço", "Senhor coordenador", "Al coordinador, en la norma: *peço-lhe*."),
      A("Na redação do Enem: os jovens? A escola deve ___ para o mercado.", "prepará-los", "preparar eles", "Na redação", "En una redacción: *prepará-los*."),
      B("No WhatsApp: a Bia? ___ ontem no shopping!", "Vi ela", "Vi-a", "No WhatsApp", "En el habla de Brasil, *vi ela*. *Vi-a* en un mensaje suena a Portugal o a libro."),
      B("No áudio: ___ amanhã de manhã, tá?", "Me liga", "Liga-me", "No áudio", "Hablando, el pronombre va adelante: *me liga*."),
      B("No restaurante, com amigos: ___ o cardápio?", "Me passa", "Passa-me", "com amigos", "En la charla: *me passa*. *Passa-me* suena europeo."),
      B("Cara, o livro? ___ depois, relaxa.", "Te empresto", "Empresto-te", "Cara", "Entre amigos (*cara*): *te empresto*."),
      B("Mãe, o celular? ___ no sofá, pode pegar.", "Deixei ele", "Deixei-o", "Mãe", "Hablando con la mamá: *deixei ele*."),
      B("Mensagem para a Bia: ___ quando chegar!", "Me avisa", "Avisa-me", "Mensagem", "En un mensaje: *me avisa*."),
      B("Na praia: o protetor? ___ um pouco, por favor.", "Me dá", "Dá-me", "Na praia", "En la playa, charlando: *me dá*."),
      B("No telefone com a mãe: ___, viu?", "Te amo", "Amo-te", "No telefone", "En la charla de Brasil: *te amo*. *Amo-te* suena a Portugal."),
      B("Entre amigos: a Ana? Eu ___ amanhã na faculdade.", "vejo ela", "a verei", "Entre amigos", "Charlando: *vejo ela*. *A verei* es de la escritura formal."),
      B("No boteco, para o garçom: ___ uma cerveja aí!", "Me vê", "Vê-me", "No boteco", "*Me vê uma cerveja* (traeme una cerveza), en la charla.")
    ] },

    // Semana 49: próclise si algo atrae al pronombre (não, que, já,
    // ninguém…); ênclise si la oración arranca con el verbo, también
    // después de un vocativo.  La norma escrita.
    { id: "proclise", week: 49, title: "me disseram o disseram-me", sub: "con un atractor o al principio", items: [
      A("Não ___ nada sobre a reunião.", "me disseram", "disseram-me", "Não", "*não* atrae al pronombre: *não me disseram*."),
      A("Ninguém ___ o resultado da prova.", "me avisou", "avisou-me", "Ninguém", "*ninguém* atrae al pronombre: *ninguém me avisou*."),
      A("O relatório que ___ ontem está incompleto.", "nos enviaram", "enviaram-nos", "que", "*que* atrae: *que nos enviaram*."),
      A("Sempre ___ com respeito.", "o trataram", "trataram-no", "Sempre", "*sempre* atrae: *sempre o trataram*."),
      A("Já ___ a resposta oficial do ministério.", "lhe deram", "deram-lhe", "Já", "*já* atrae: *já lhe deram*."),
      A("Quem ___ essa informação?", "lhe passou", "passou-lhe", "Quem", "*quem* atrae: *quem lhe passou*."),
      A("Tudo ___ estranho naquela casa.", "lhe parecia", "parecia-lhe", "Tudo", "*tudo* atrae: *tudo lhe parecia*."),
      A("Espero que ___ antes da noite.", "o encontrem", "encontrem-no", "Espero que", "*que* atrae: *que o encontrem*."),
      A("Nunca ___ tão bem.", "me senti", "senti-me", "Nunca", "*nunca* atrae: *nunca me senti*."),
      A("Onde ___ esses documentos?", "se encontram", "encontram-se", "Onde", "*onde* atrae: *onde se encontram*."),
      B("Prezados, ___ que a reunião foi adiada.", "comunico-lhes", "lhes comunico", "Prezados", "Después de un vocativo (*Prezados*), la oración arranca con el verbo: en la norma, ênclise, *comunico-lhes*."),
      B("Senhor diretor, ___ o relatório em anexo.", "envio-lhe", "lhe envio", "Senhor diretor", "Tras el vocativo, nada atrae: *envio-lhe*."),
      B("Prezada Ana, ___ pela promoção!", "parabenizo-a", "a parabenizo", "Prezada Ana", "La oración arranca con el verbo: *parabenizo-a*."),
      B("Caros colegas, ___ a todos pelo esforço.", "agradeço-lhes", "lhes agradeço", "Caros colegas", "Tras el vocativo: *agradeço-lhes*."),
      B("Senhores passageiros, ___ que mantenham os cintos afivelados.", "pedimos-lhes", "lhes pedimos", "Senhores passageiros", "Al principio de la oración, ênclise: *pedimos-lhes*."),
      B("Excelentíssimo senhor, ___ a revisão do processo.", "solicito-lhe", "lhe solicito", "Excelentíssimo senhor", "Tras el vocativo: *solicito-lhe*."),
      B("Prezado cliente, ___ que seu pedido foi enviado.", "informamos-lhe", "lhe informamos", "Prezado cliente", "La oración empieza con el verbo: *informamos-lhe*."),
      B("Caro João, ___ o convite para a palestra.", "agradeço-lhe", "lhe agradeço", "Caro João", "Tras el vocativo: *agradeço-lhe*."),
      B("Senhora presidente, ___ cordialmente em nome da equipe.", "cumprimento-a", "a cumprimento", "Senhora presidente", "Al principio, ênclise: *cumprimento-a*."),
      B("Prezados alunos, ___ para a cerimônia de formatura.", "convidamo-los", "os convidamos", "Prezados alunos", "Al principio, ênclise: *convidamo-los* (la *-s* de *-mos* cae ante *-los*).")
    ] },

    // Preposiciones (4.0).  Semana 9: cuáles se funden con el artículo (em,
    // de, a, por) y cuáles nunca al escribir (com, para, sem, sobre, contra,
    // entre).  *pra* y *pro* son del habla: por eso esas oraciones dicen que
    // es un texto escrito.
    { id: "junta", week: 9, title: "na o com a", sub: "las que se juntan con el artículo y las que no", items: [
      A("A Bia trabalha ___ Biblioteca Nacional, no Centro do Rio.", "na", "em a", "Biblioteca Nacional", "*em + a* se junta siempre: *a biblioteca*, *na biblioteca*."),
      A("O Palácio ___ Catete é um museu com um jardim lindo.", "do", "de o", "Catete", "*de + o* se junta siempre: *o Catete*, *do Catete*."),
      A("No domingo a gente vai ___ Maracanã ver o jogo.", "ao", "a o", "Maracanã", "*a + o* se junta siempre: *o Maracanã*, *ao Maracanã*."),
      A("Muitos turistas passeiam ___ ruas de Ouro Preto à noite.", "pelas", "por as", "ruas", "*por + as* = *pelas*. «Por as» no existe."),
      A("Eu gosto muito ___ músicas do Chico Buarque.", "das", "de as", "músicas", "*gostar de* + *as músicas* = *das músicas*."),
      A("À noite, os estudantes conversam ___ bares da Lapa.", "nos", "em os", "bares", "*em + os* = *nos*. «Em os» no existe."),
      B("Todo domingo eu almoço ___ família da Bia em Niterói.", "com a", "coa", "família", "*com* no se junta con el artículo: *com a família*."),
      B("Estou falando ___ garçom sobre a conta.", "com o", "co", "falando", "*falar com* + *o garçom*: *com o*, siempre en dos palabras."),
      B("Num relatório: o ministro viaja ___ Argentina na quarta.", "para a", "pra", "Num relatório", "Al escribir, *para* no se junta: *para a Argentina*. *Pra* es del habla."),
      B("Num jornal: o presidente vai ___ Chile amanhã.", "para o", "pro", "Num jornal", "En un texto, *para o Chile*. *Pro* se dice, pero no se escribe en un diario."),
      B("Estou lendo um livro ___ história do Brasil.", "sobre a", "na", "livro", "El tema de un libro: *sobre*, que nunca se junta: *sobre a história*."),
      B("Não posso entrar em casa ___ chave do João.", "sem a", "na", "Não posso entrar", "Falta la llave: *sem*, que nunca se junta: *sem a chave*."),
      A("A Argentina e o Brasil ficam ___ América do Sul.", "na", "em a", "América", "*em + a* = *na*: *a América*, *na América*."),
      A("O preço ___ livros é um problema para os estudantes.", "dos", "de os", "livros", "*de + os* = *dos*: *os livros*, *o preço dos livros*."),
      A("Todo sábado eu corro ___ calçadão de Copacabana.", "pelo", "por o", "calçadão", "*por + o* = *pelo*. «Por o» no existe."),
      A("Brasília é a capital ___ país desde 1960.", "do", "de o", "país", "*de + o* = *do*: *o país*, *a capital do país*."),
      B("Numa carta: este dinheiro é ___ escola do bairro.", "para a", "pra", "Numa carta", "Al escribir, *para a escola*, en dos palabras. *Pra* queda para la charla."),
      B("O Flamengo joga ___ Vasco no domingo.", "contra o", "no", "Flamengo", "Un club juega *contra* otro, y *contra* nunca se junta: *contra o Vasco*."),
      B("A loja fica ___ banco e a farmácia.", "entre o", "no", "e a farmácia", "En medio de dos cosas: *entre*, que nunca se junta: *entre o banco e a farmácia*."),
      B("A Bia mora ___ pais em Niterói.", "com os", "cos", "pais", "Compañía: *com os pais*, en dos palabras.")
    ] },

    // Semana 9: el artículo definido o el indefinido dentro de la
    // contracción.  *num* y *em um* valen igual: el contraste es otro.
    { id: "nonum", week: 9, title: "no o num", sub: "uno que ya se sabe cuál es, o uno cualquiera (num = em um)", items: [
      A("Brasília fica ___ centro do Brasil.", "no", "num", "do Brasil", "Hay un solo centro del Brasil: *no centro*."),
      A("O presidente argentino trabalha ___ Casa Rosada.", "na", "numa", "Casa Rosada", "Hay una sola: *a Casa Rosada*, *na Casa Rosada*."),
      A("Tem um café e um bar na praça: eu estou ___ café, e a Bia, no bar.", "no", "num", "no bar", "El café ya se nombró, como el bar: *no café*, *no bar*."),
      A("A Bia mora ___ primeiro andar, e eu, no terceiro.", "no", "num", "no terceiro", "Hay un solo primer piso: *no primeiro andar*.", ["primeiro"]),
      A("___ dia 7 de setembro, o Brasil comemora a independência.", "No", "Num", "7 de setembro", "Una fecha precisa: *no dia 7*."),
      A("Chove muito ___ Amazônia.", "na", "numa", "Amazônia", "Hay una sola: *a Amazônia*, *na Amazônia*."),
      B("A Bia trabalha ___ livraria, mas eu não sei qual.", "numa", "na", "não sei qual", "No se sabe cuál: *numa livraria*, en una."),
      B("Quero morar ___ cidade com praia: Salvador, Recife, Fortaleza…", "numa", "na", "Salvador, Recife", "Cualquiera de varias: *numa cidade*, en una."),
      B("Eles moram ___ dos bairros mais antigos do Rio.", "num", "no", "dos bairros", "Uno entre varios: *um dos bairros*, *num dos bairros*."),
      B("Um dia eu vou morar ___ casa com jardim, não sei onde.", "numa", "na", "não sei onde", "Todavía no existe para vos: *numa casa*, en una."),
      B("A Bia mora ___ prédio, e o João mora em outro.", "num", "no", "em outro", "Uno y otro: *num prédio*, *em outro*."),
      B("Hoje a gente janta ___ restaurante qualquer, sem reserva.", "num", "no", "qualquer", "*Qualquer* = cualquiera: *num restaurante qualquer*."),
      A("O João está ___ cozinha da casa dele, fazendo café.", "na", "numa", "da casa dele", "La cocina de su casa es una: *na cozinha*."),
      A("O Brasil joga hoje ___ mesmo estádio de ontem.", "no", "num", "mesmo", "El mismo de ayer: ya se sabe cuál es, *no mesmo estádio*."),
      A("A gente passa o domingo ___ praia mais bonita do Rio.", "na", "numa", "mais bonita", "La más linda es una sola: *na praia mais bonita*."),
      A("O Cristo Redentor fica ___ alto do Corcovado.", "no", "num", "do Corcovado", "El morro tiene una sola cima: *no alto do Corcovado*."),
      B("O Pedro trabalha ___ empresa alemã, uma das muitas de São Paulo.", "numa", "na", "uma das muitas", "Una entre muchas: *numa empresa*."),
      B("Vamos tomar um chope ___ desses bares?", "num", "no", "desses bares", "Uno de esos: *um desses bares*, *num desses bares*."),
      B("Quero passar as férias ___ ilha sem carros. Tem várias no Brasil.", "numa", "na", "Tem várias", "Hay varias y no se dice cuál: *numa ilha*."),
      B("Moro ___ rua tranquila. O nome é Rua das Flores.", "numa", "na", "O nome é", "Se nombra por primera vez: *numa rua*; después se dice cuál.")
    ] },

    // Semana 36: la crase en plural.  *as* si es sujeto u objeto directo, o
    // si ya hay otra preposición (para as, desde as).  Sin «até as», que
    // vale también con crase.
    { id: "crasepl", week: 36, title: "às o as", sub: "las horas y los plurales: ¿hay una a más?", items: [
      A("O debate começa ___ oito horas em ponto.", "às", "as", "começa", "A qué hora empieza: *a + as* = *às oito*."),
      A("O Congresso vota o projeto ___ três da tarde.", "às", "as", "da tarde", "A qué hora: *às três da tarde*.", ["três"]),
      A("Em 1984, milhões de brasileiros foram ___ ruas pedir eleições diretas.", "às", "as", "foram", "*ir a* + *as ruas* = *às ruas*. Truco: *foram ao centro*."),
      A("Ninguém deu importância ___ palavras do velho.", "às", "as", "importância", "*dar importância a* + *as palavras* = *às palavras*."),
      A("___ vezes eu penso em voltar para Rosário.", "Às", "As", "vezes", "«A veces» es una expresión hecha con crase: *às vezes*."),
      A("Saímos ___ pressas para não perder o trem.", "às", "as", "pressas", "«A las apuradas»: *às pressas*, siempre con crase."),
      B("Passei ___ oito horas da viagem lendo Machado de Assis.", "as", "às", "da viagem", "No dice a qué hora, dice cuánto duró: *passei as oito horas*."),
      B("A gente está aqui desde ___ sete da manhã.", "as", "às", "desde", "Ya hay preposición, *desde*: queda solo el artículo, *desde as sete*."),
      B("O jantar ficou para ___ nove.", "as", "às", "para", "Ya hay preposición, *para*: *para as nove*, sin crase."),
      B("Em 1888, a Lei Áurea libertou ___ pessoas escravizadas.", "as", "às", "libertou", "*libertar* va sin *a*: queda solo el artículo, *as pessoas*."),
      B("O povo ocupou ___ ruas depois do jogo.", "as", "às", "ocupou", "*ocupar* va sin *a*: *ocupou as ruas*. Truco: *ocupou o centro*, no «ao»."),
      B("___ três horas de espera no posto de saúde foram um horror.", "As", "Às", "foram um horror", "Es el sujeto (¿qué fue un horror?): *as três horas*, sin crase."),
      A("A biblioteca fecha ___ seis, de segunda a sexta.", "às", "as", "fecha", "A qué hora cierra: *às seis*.", ["seis"]),
      A("O presidente fez uma visita ___ cidades do Nordeste.", "às", "as", "uma visita", "*uma visita a* + *as cidades* = *às cidades*. Truco: *uma visita aos estados*."),
      A("Nem todos têm acesso ___ universidades públicas.", "às", "as", "acesso", "*acesso a* + *as universidades* = *às universidades*."),
      A("Ela só diz a verdade ___ amigas mais velhas.", "às", "as", "diz", "Decirle algo a alguien: *dizer a* + *as amigas* = *às amigas*."),
      B("Perdi ___ duas primeiras horas do debate.", "as", "às", "Perdi", "¿Qué perdí? Las dos horas: *perder* va sin *a*."),
      B("Os estudantes leram ___ crônicas da Clarice Lispector.", "as", "às", "leram", "*ler* va sin *a*: *leram as crônicas*."),
      B("Ontem encontrei ___ amigas da minha mãe no teatro.", "as", "às", "encontrei", "No hay «a» de persona: *encontrei as amigas*, como *encontrei os amigos*."),
      B("O professor corrigiu ___ provas no domingo.", "as", "às", "corrigiu", "*corrigir* va sin *a*: *corrigiu as provas*.")
    ] },

    // Semana 14: la preposición que pide el verbo.
    { id: "deem", week: 14, title: "de o em", sub: "la que pide el verbo", items: [
      A("Você gosta ___ política ou prefere futebol?", "de", "em", "gosta", "*gostar de*, siempre."),
      A("O país precisa ___ mais professores.", "de", "em", "precisa", "*precisar de* algo = necesitar algo."),
      A("Eu me lembro ___ nome daquele professor.", "do", "no", "me lembro", "*lembrar-se de* = acordarse de: *do nome*."),
      A("A democracia depende ___ participação de todos.", "da", "na", "depende", "*depender de*: *da participação*."),
      A("O Rafa se esqueceu ___ aniversário da própria mãe!", "do", "no", "se esqueceu", "*esquecer-se de* = olvidarse de: *do aniversário*."),
      A("Meu avô gosta ___ contar histórias da guerra.", "de", "em", "gosta", "También con un verbo detrás: *gostar de contar*."),
      B("Muita gente ainda não acredita ___ mudança do clima.", "na", "da", "acredita", "*acreditar em* = creer en: *na mudança*."),
      B("Penso muito ___ minha avó, que mora longe.", "na", "da", "Penso", "*pensar em*: *na minha avó*."),
      B("Você ainda confia ___ jornais do seu país?", "nos", "dos", "confia", "*confiar em*: *nos jornais*."),
      B("Eu acredito ___ você, não no presidente.", "em", "de", "acredito", "*acreditar em*: *em você*, *no presidente*."),
      B("Não confio ___ político que promete muito.", "em", "de", "confio", "*confiar em*, no «confiar de»."),
      B("No trabalho, ela só pensa ___ férias.", "nas", "das", "pensa", "*pensar em*: *nas férias*."),
      A("Hoje eu preciso ___ um bom livro e de silêncio.", "de", "em", "preciso", "*precisar de*: *de um livro*, *de silêncio*."),
      A("A gente gostou muito ___ museu e do café.", "do", "no", "gostou", "*gostar de*: *do museu*, *do café*."),
      A("Moro no Rio e sinto falta ___ minha cidade.", "da", "na", "sinto falta", "Extrañar algo = *sentir falta de*: *da minha cidade*."),
      A("Você não liga mais: já se esqueceu ___ mim?", "de", "em", "se esqueceu", "*esquecer-se de* alguien: *de mim*."),
      B("Nas férias, eu só penso ___ dormir até tarde.", "em", "de", "penso", "También con un verbo detrás: *pensar em dormir*."),
      B("Eu nunca votei ___ político famoso.", "em", "de", "votei", "*Votar em* alguien: *votei em*, no «voté por» ni «a»."),
      B("Depois de 2001, meu avô nunca mais confiou ___ bancos.", "em", "de", "confiou", "*confiar em*: *em bancos*."),
      B("De noite, ele pensa ___ problemas do trabalho e não dorme.", "nos", "dos", "pensa", "*pensar em*: *nos problemas*.")
    ] },

    // Semana 15: a o para, solo donde la norma y el habla coinciden en una
    // (con *ir* valen las dos, y al hablar también *ir no*: acá no está).
    { id: "apara", week: 15, title: "a o para", sub: "empezar, distancia y hasta cuándo, o para qué y para quién", items: [
      A("Em 1950, no fim do jogo, muita gente começou ___ chorar no Maracanã.", "a", "para", "começou", "Empezar a hacer algo: *começar a* + verbo."),
      A("O céu abriu um pouco, mas já voltou ___ chover.", "a", "para", "voltou", "Hacer algo otra vez: *voltar a* + verbo."),
      A("O museu abre de terça ___ domingo.", "a", "para", "de terça", "De un día a otro: *de… a…*."),
      A("Hoje vou trabalhar ___ pé: o metrô está em greve.", "a", "para", "pé", "Caminando: *a pé*, siempre con *a*."),
      A("As eleições são daqui ___ duas semanas.", "a", "para", "daqui", "Dentro de dos semanas: *daqui a duas semanas*."),
      A("Aos setenta anos, minha avó aprendeu ___ ler e escrever.", "a", "para", "aprendeu", "*aprender a* + verbo, como en castellano."),
      B("Ela economizou o ano todo ___ conhecer a Amazônia.", "para", "a", "economizou", "La meta de ese ahorro: *para* + verbo."),
      B("Faltam dois meses ___ Carnaval.", "para o", "ao", "Faltam", "*faltar para*: *faltam dois meses para o Carnaval*."),
      B("Na festa, ninguém olhou ___ mim.", "para", "a", "olhou", "Mirar a alguien = *olhar para*: *ninguém olhou para mim*."),
      B("São dez ___ oito: corre, o filme já vai começar!", "para as", "às", "São dez", "Las ocho menos diez: *dez para as oito*."),
      B("O professor quer o trabalho pronto ___ segunda-feira.", "para", "a", "segunda-feira", "La fecha de entrega: *para segunda-feira*."),
      B("Meu pai liga ___ mim todo domingo.", "para", "a", "liga", "Llamar por teléfono a alguien = *ligar para*, no «a»."),
      A("Buenos Aires fica ___ três horas de avião do Rio.", "a", "para", "fica", "La distancia: *fica a três horas*."),
      A("A livraria funciona das nove ___ seis.", "às", "para as", "das nove", "De una hora a otra: *das… às…*."),
      A("___ partir de amanhã, o museu fecha mais cedo.", "A", "Para", "partir", "«A partir de» se dice igual: *a partir de*."),
      A("Minha tia ensinou os netos ___ nadar no rio.", "a", "para", "ensinou", "*ensinar a* + verbo, como «enseñar a»."),
      B("Esta sala é ___ reuniões, não para festas.", "para", "a", "para festas", "Para qué sirve: *para reuniões*."),
      B("O Brasil é muito grande ___ uma viagem de dez dias.", "para", "a", "muito grande", "Demasiado grande para eso: *grande para*."),
      B("Tenho um presente ___ Bia aqui na mala.", "para a", "à", "presente", "Quién lo recibe: *um presente para a Bia*."),
      B("Não tenho tempo ___ ler o jornal de manhã.", "para", "a", "tempo", "*tempo para* + verbo.")
    ] },

    // Semana 29: el infinitivo no lleva persona con querer, poder, ir, dever,
    // precisar y saber; con un sujeto propio la lleva siempre.
    { id: "sairsairem", week: 29, title: "sair o saírem", sub: "el infinitivo solo, o con la persona del que lo hace", items: [
      A("Eles querem ___ cedo amanhã.", "sair", "saírem", "querem", "Con *querer*, los que quieren son los que salen: infinitivo solo, *querem sair*."),
      A("Vocês podem ___ aqui até as dez.", "ficar", "ficarem", "podem", "Con *poder*, el infinitivo queda solo: *podem ficar*."),
      A("Em março nós vamos ___ de casa.", "mudar", "mudarmos", "vamos", "*Ir* ya dice quién: *nós vamos mudar*, sin *-mos* en el segundo verbo."),
      A("Os alunos devem ___ o livro inteiro.", "ler", "lerem", "devem", "Con *dever*, el infinitivo queda solo: *devem ler*."),
      A("Nós precisamos ___ com o diretor hoje.", "falar", "falarmos", "precisamos", "Con *precisar* y el mismo sujeto: *precisamos falar*."),
      A("Meus avós não sabem ___ o celular.", "usar", "usarem", "sabem", "Con *saber*, el infinitivo queda solo: *não sabem usar*."),
      A("Eu e a Bia queremos ___ em Santa Teresa.", "morar", "morarmos", "queremos", "Mismo sujeto, con *querer*: *queremos morar*."),
      A("As meninas vão ___ na casa da avó.", "dormir", "dormirem", "vão", "El futuro con *ir*: la persona ya está en *vão*, *vão dormir*."),
      A("Os músicos não podem ___ depois da meia-noite.", "tocar", "tocarem", "podem", "Con *poder*, el infinitivo queda solo: *não podem tocar*."),
      A("Vocês não precisam ___ nada, eu convido.", "pagar", "pagarem", "precisam", "Con *precisar* y el mismo sujeto: *não precisam pagar*."),
      B("É melhor vocês ___ antes da chuva.", "saírem", "sair", "vocês", "El infinitivo tiene su propio sujeto, *vocês*: *saírem*."),
      B("Trouxe o bolo para nós ___ no trem.", "comermos", "comer", "para nós", "Tras *para*, con sujeto propio, *nós*: *comermos*."),
      B("Ela fechou a janela sem eles ___.", "perceberem", "perceber", "eles", "Los que no se dan cuenta son *eles*, no *ela*: *perceberem*."),
      B("Vou explicar de novo para os alunos ___.", "entenderem", "entender", "os alunos", "Explico yo, entienden ellos: *para os alunos entenderem*."),
      B("Só depois de vocês ___, a gente começou a jantar.", "chegarem", "chegar", "vocês", "Tras *depois de*, con sujeto propio, *vocês*: *chegarem*."),
      B("É uma pena nós não ___ nessa foto.", "estarmos", "estar", "nós", "El sujeto del infinitivo es *nós*: *estarmos*."),
      B("O chefe pediu para as meninas ___ mais cedo.", "voltarem", "voltar", "as meninas", "Pide él, vuelven ellas: *para as meninas voltarem*."),
      B("Até os convidados ___, temos uma hora.", "chegarem", "chegar", "os convidados", "Tras *até*, con sujeto propio, *os convidados*: *chegarem*."),
      B("Foi estranho os vizinhos não ___ nada.", "dizerem", "dizer", "os vizinhos", "El sujeto del infinitivo es *os vizinhos*: *dizerem*."),
      B("Antes de nós ___, ela já sabia de tudo.", "falarmos", "falar", "nós", "Tras *antes de*, hablamos nosotros y sabía ella: *falarmos*.")
    ] },

    // Semana 35: la «a» de persona del castellano no pasa; la de assistir,
    // obedecer y preferir, en la norma, sí.
    { id: "oao", week: 35, title: "o o ao", sub: "los verbos que van directo, también con personas, y los que piden a", items: [
      A("Ontem eu ajudei ___ vizinho com as malas.", "o", "ao", "ajudei", "*Ajudar alguém* va directo: sin la «a» de «ayudé al vecino»."),
      A("Amanhã vamos visitar ___ pais do João em Minas.", "os", "aos", "visitar", "*Visitar alguém* va directo: *visitar os pais*."),
      A("Esperei ___ Pedro uma hora no metrô.", "o", "ao", "Esperei", "*Esperar alguém* va directo: *esperei o Pedro*."),
      A("Você conhece ___ irmão da Bia?", "o", "ao", "conhece", "*Conhecer alguém* va directo: *conhece o irmão*."),
      A("Convidei ___ vizinhos do terceiro andar.", "os", "aos", "Convidei", "*Convidar alguém* va directo: *convidei os vizinhos*."),
      A("A Ana namora ___ filho do seu Manuel.", "o", "ao", "namora", "*Namorar alguém* va directo, sin *a*. Al hablar también se oye mucho *namorar com*."),
      A("No centro, vi ___ prefeito numa padaria.", "o", "ao", "vi", "*Ver alguém* va directo: *vi o prefeito*."),
      A("A professora ouviu ___ alunos com paciência.", "os", "aos", "ouviu", "*Ouvir alguém* va directo: *ouviu os alunos*."),
      A("Os alunos ajudaram ___ professor a carregar as cadeiras.", "o", "ao", "ajudaram", "*Ajudar alguém a fazer algo*: la persona va directa; la *a*, delante del verbo."),
      A("Quem vai buscar ___ meninos na escola?", "os", "aos", "buscar", "*Buscar alguém* va directo: *buscar os meninos*."),
      B("Os motoristas devem obedecer ___ sinal.", "ao", "o", "obedecer", "*Obedecer* pide *a*: *obedecer ao sinal*."),
      B("Ontem assistimos ___ jogo na casa do João.", "ao", "o", "assistimos", "*Assistir* con el sentido de ver pide *a*, en la norma: *ao jogo*."),
      B("Prefiro o cinema ___ teatro.", "ao", "o", "Prefiro", "*Preferir* una cosa *a* otra: *o cinema ao teatro*."),
      B("A Bia pagou a conta ___ garçom e foi embora.", "ao", "o", "pagou a conta", "Se paga la cuenta, y se le paga *a* la persona: *pagou a conta ao garçom*."),
      B("Os filhos desobedeceram ___ pais.", "aos", "os", "desobedeceram", "*Desobedecer* pide *a*, como *obedecer*: *aos pais*."),
      B("Minha avó prefere o rádio ___ celular.", "ao", "o", "prefere", "*Preferir X a Y*, sin *mais* ni *do que*: *ao celular*."),
      B("Os estudantes assistiram ___ debate até o fim.", "ao", "o", "assistiram", "Miraron el debate: *assistir a*, en la norma."),
      B("Os soldados obedeceram ___ general sem discutir.", "ao", "o", "obedeceram", "*Obedecer* pide *a*, también con personas: *ao general*."),
      B("Ninguém respondeu ___ e-mail da diretora.", "ao", "o", "respondeu", "*Responder a* algo o a alguien: *respondeu ao e-mail*."),
      B("No livro, o autor se refere ___ presidente Vargas.", "ao", "o", "se refere", "*Referir-se* pide *a*: *se refere ao presidente*.")
    ] },

    // Semana 41: «habían muchas personas» no pasa la norma; «eles haviam
    // saído» (haver + participio) sí concuerda.
    { id: "haviamhavia", week: 41, title: "havia o haviam", sub: "«había» no tiene plural; «ellos habían salido», sí", items: [
      A("Na praça ___ muitas pessoas de branco.", "havia", "haviam", "muitas pessoas", "«Había»: lo que hay no es el sujeto, y *haver* queda en singular."),
      A("No ano passado ___ três greves de ônibus.", "houve", "houveram", "três greves", "«Hubo»: siempre *houve*, aunque sean tres."),
      A("No Réveillon ___ fogos em toda a orla.", "haverá", "haverão", "fogos", "«Habrá»: siempre *haverá*, en singular."),
      A("Amanhã ___ atrasos no metrô.", "pode haver", "podem haver", "atrasos", "El verbo que acompaña a *haver* («hay») también queda en singular."),
      A("Naquela época ___ poucos prédios em Copacabana.", "havia", "haviam", "poucos prédios", "«Había pocos edificios»: *havia*, sin plural."),
      A("Nas últimas semanas ___ muitas reclamações.", "houve", "houveram", "muitas reclamações", "«Hubo muchas quejas»: *houve*, sin plural."),
      A("Segundo a polícia, ___ duas testemunhas no bar.", "havia", "haviam", "duas testemunhas", "«Había dos testigos»: *havia*, sin plural."),
      A("Nesse relatório ___ muitos erros.", "deve haver", "devem haver", "muitos erros", "Con *haver* («hay»), *dever* también queda en singular."),
      A("___ duas semanas que eles não se falam.", "Faz", "Fazem", "duas semanas", "*Fazer* con tiempo es como *haver*: sin plural, *faz duas semanas*."),
      A("Se ___ dúvidas, escreva para a secretaria.", "houver", "houverem", "dúvidas", "«Si hay dudas»: *houver*, siempre en singular."),
      B("Quando cheguei, os convidados já ___ saído.", "haviam", "havia", "os convidados", "Con participio (*saído*) hay sujeto, *os convidados*: *haviam saído*."),
      B("Os alunos ___ lido o livro antes da aula.", "haviam", "havia", "Os alunos", "*Haver* + participio concuerda: *os alunos haviam lido*."),
      B("As duas empresas ___ assinado o contrato em 2010.", "haviam", "havia", "As duas empresas", "Las que firmaron son dos: *haviam assinado*."),
      B("Eles nunca ___ visto neve antes daquela viagem.", "haviam", "havia", "Eles", "*Haviam visto* = *tinham visto*: concuerda con *eles*."),
      B("Meus avós ___ chegado de Portugal em 1920.", "haviam", "havia", "Meus avós", "*Haviam chegado* = *tinham chegado*: concuerda con *meus avós*."),
      B("As chuvas ___ destruído a ponte dias antes.", "haviam", "havia", "As chuvas", "Con participio, *as chuvas* es el sujeto: *haviam destruído*."),
      B("Os dois ministros já ___ deixado o governo.", "haviam", "havia", "Os dois ministros", "*Haver* + participio concuerda: *haviam deixado*."),
      B("Ela perguntou se vocês ___ recebido a carta.", "haviam", "havia", "vocês", "*Vocês haviam recebido* = *tinham recebido*."),
      B("Os ladrões ___ entrado pela janela.", "haviam", "havia", "Os ladrões", "Con participio, concuerda con *os ladrões*: *haviam entrado*."),
      B("Muitas pessoas ___ perdido a casa na enchente.", "haviam", "havia", "Muitas pessoas", "Acá no es «había»: las personas perdieron algo, y *haviam perdido* concuerda.")
    ] },

    // Semana 50: verbo + sustantivo fijo, donde el castellano usa otro verbo.
    { id: "darfazer", week: 50, title: "dar o fazer", sub: "el verbo fijo de cada expresión, que casi nunca es el del castellano", items: [
      A("Tomara que o plano ___ certo!", "dê", "faça", "certo", "Salir bien = *dar certo*."),
      A("Você pode ___ uma olhada no meu texto?", "dar", "fazer", "uma olhada", "Echar un vistazo = *dar uma olhada*."),
      A("Não tem mesa, mas a gente ___ um jeito.", "dá", "faz", "um jeito", "Arreglárselas = *dar um jeito*."),
      A("A gente marcou às oito, e ele me ___ um bolo.", "deu", "fez", "um bolo", "Dejar plantado = *dar um bolo*. No hay ninguna torta."),
      A("A empresa ___ início às obras em maio.", "deu", "fez", "início", "Empezar algo, en lo formal = *dar início a*."),
      A("A viagem ___ errado por causa da chuva.", "deu", "fez", "errado", "Salir mal = *dar errado*."),
      A("Vamos ___ uma volta no calçadão?", "dar", "fazer", "uma volta", "Dar una vuelta = *dar uma volta*."),
      A("O cachorro me ___ um susto enorme.", "deu", "fez", "um susto", "Pegarle un susto a alguien = *dar um susto*."),
      A("A resposta do ministro ___ o que falar.", "deu", "fez", "o que falar", "Dar que hablar = *dar o que falar*."),
      A("O João me ___ carona até o Centro.", "deu", "fez", "carona", "Llevar a alguien en auto = *dar carona*."),
      B("Ela sempre ___ questão de pagar a conta.", "faz", "dá", "questão", "Insistir en algo = *fazer questão de*."),
      B("O João ___ trinta anos em maio.", "faz", "dá", "trinta anos", "Cumplir años = *fazer anos*."),
      B("O seu Manuel viajou e ___ falta no boteco.", "faz", "dá", "falta", "Se lo extraña: *fazer falta*."),
      B("Ele me viu e ___ de conta que não.", "fez", "deu", "de conta", "Hacer de cuenta = *fazer de conta*."),
      B("Posso ___ uma pergunta sobre o texto?", "fazer", "dar", "uma pergunta", "Hacer una pregunta = *fazer uma pergunta*. No es *fazer questão*."),
      B("Tanto ___ ir hoje ou amanhã.", "faz", "dá", "Tanto", "«Da lo mismo» = *tanto faz*."),
      B("Já é tarde e ainda não ___ as malas.", "fiz", "dei", "as malas", "Armar la valija = *fazer as malas*."),
      B("No sábado a gente ___ compras no mercado.", "faz", "dá", "compras", "Hacer las compras = *fazer compras*."),
      B("O filme ___ jus à fama do livro.", "faz", "dá", "jus", "Estar a la altura, merecer = *fazer jus a*."),
      B("De manhã o povo ___ fila na porta do banco.", "faz", "dá", "fila", "Hacer cola = *fazer fila*.")
    ] },

    { id: "maismas", week: 19, title: "mais o mas", sub: "¿«más» (suma o compara) o «pero» (frena)?", items: [
      A("O ônibus é ___ barato do que o táxi.", "mais", "mas", "do que", "*Do que* compara: «**más** barato que» → *mais*."),
      B("O ônibus é barato, ___ demora muito.", "mas", "mais", "demora muito", "Barato, **pero** tarda → *mas*."),
      A("Quero ___ um café, por favor.", "mais", "mas", "um café", "«Un café **más**»: suma → *mais*."),
      B("Quero um café, ___ sem açúcar.", "mas", "mais", "sem açúcar", "Café, **pero** sin azúcar → *mas*."),
      A("Esta é a praia ___ bonita do Rio.", "mais", "mas", "a praia", "«La playa **más** linda» → *mais*."),
      B("Esta praia é bonita, ___ tem muita gente.", "mas", "mais", "tem muita gente", "Linda, **pero** llena → *mas*."),
      A("Você precisa dormir ___, está com cara de cansado.", "mais", "mas", "precisa dormir", "«Dormir **más**» → *mais*."),
      B("Eu queria dormir, ___ o vizinho fez festa.", "mas", "mais", "o vizinho fez festa", "Quería, **pero** no pude → *mas*."),
      A("Hoje está ___ quente do que ontem.", "mais", "mas", "do que ontem", "Compara dos días → *mais*."),
      B("Hoje está quente, ___ ontem choveu.", "mas", "mais", "ontem choveu", "Opone un día al otro: «**pero** ayer llovió» → *mas*."),
      A("Não tenho ___ dinheiro até sexta-feira.", "mais", "mas", "Não tenho", "«No tengo **más** plata» → *mais*."),
      B("Tenho dinheiro, ___ não quero gastar.", "mas", "mais", "não quero gastar", "Tengo, **pero** no quiero → *mas*."),
      A("O João é o ___ alto da turma.", "mais", "mas", "da turma", "«El **más** alto de la clase» → *mais*."),
      B("O João é alto, ___ não joga basquete.", "mas", "mais", "não joga", "Alto, **pero** no juega → *mas*."),
      A("Fala ___ devagar, por favor!", "mais", "mas", "devagar", "«Hablá **más** despacio» → *mais*."),
      B("Ele fala rápido, ___ eu entendo tudo.", "mas", "mais", "eu entendo tudo", "Rápido, **pero** lo entiendo → *mas*."),
      A("Quem ___ vem com a gente?", "mais", "mas", "Quem", "«¿Quién **más** viene?» → *mais*."),
      B("Ela vem, ___ vai chegar tarde.", "mas", "mais", "vai chegar tarde", "Viene, **pero** tarde → *mas*."),
      A("Até o meu gato sabe: dois ___ dois são quatro.", "mais", "mas", "são quatro", "La cuenta: «dos **más** dos» → *mais*."),
      B("O filme é longo, ___ vale a pena.", "mas", "mais", "vale a pena", "Largo, **pero** vale la pena → *mas*.")
    ] },

    { id: "ondeaonde", week: 25, title: "onde o aonde", sub: "¿el lugar donde algo está o pasa (onde), o el lugar adonde se va (aonde)?", items: [
      A("___ você mora, em Copacabana ou no Leblon?", "Onde", "Aonde", "você mora", "Vivir es **estar** en un lugar → *onde*."),
      B("___ você vai com essa mala?", "Aonde", "Onde", "você vai", "*Ir* **a** un lugar: ahí está la *a* → *aonde*."),
      A("Não sei ___ deixei as chaves.", "onde", "aonde", "deixei as chaves", "Las llaves están quietas en algún lado → *onde*."),
      B("Não sei ___ eles foram depois do jantar.", "aonde", "onde", "eles foram", "*Foram*, de *ir*: ir **a** → *aonde*."),
      A("A cidade ___ nasci fica no interior.", "onde", "aonde", "nasci", "Nacer pasa **en** un lugar → *onde*."),
      B("A cidade ___ vamos amanhã fica no interior.", "aonde", "onde", "vamos amanhã", "*Vamos* **a** la ciudad → *aonde*."),
      A("___ fica a farmácia, por favor?", "Onde", "Aonde", "fica a farmácia", "*Fica*: la farmacia **está** → *onde*."),
      B("___ leva esta rua, para o centro?", "Aonde", "Onde", "leva esta rua", "La calle lleva **a** algún lado → *aonde*."),
      A("O bairro ___ ela trabalha é perigoso à noite.", "onde", "aonde", "ela trabalha", "Trabaja **en** el barrio → *onde*."),
      B("O bairro ___ ela foi ontem é perigoso à noite.", "aonde", "onde", "ela foi ontem", "Fue **al** barrio → *aonde*."),
      A("Lembro da praia ___ a gente se conheceu.", "onde", "aonde", "a gente se conheceu", "Se conocieron **en** la playa → *onde*."),
      B("Lembro da praia ___ a gente ia todo verão.", "aonde", "onde", "a gente ia", "*Ia*, de *ir*: iban **a** la playa → *aonde*."),
      A("Me diz ___ você está agora.", "onde", "aonde", "você está", "*Está* → *onde*."),
      B("Me diz ___ você quer chegar com isso.", "aonde", "onde", "quer chegar", "*Chegar* **a** un lugar → *aonde*."),
      A("O hotel ___ ficamos era antigo.", "onde", "aonde", "ficamos", "Nos quedamos **en** el hotel → *onde*."),
      B("O hotel ___ chegamos de madrugada era antigo.", "aonde", "onde", "chegamos de madrugada", "Llegamos **al** hotel → *aonde*."),
      A("Ninguém sabe ___ está o cachorro.", "onde", "aonde", "está o cachorro", "*Está* → *onde*."),
      B("Ninguém sabe ___ o cachorro foi.", "aonde", "onde", "cachorro foi", "*Foi*, de *ir* → *aonde*."),
      A("É um lugar ___ se come muito bem.", "onde", "aonde", "se come", "Se come **en** ese lugar → *onde*."),
      B("É um lugar ___ se vai para descansar.", "aonde", "onde", "se vai", "Se va **a** ese lugar → *aonde*.")
    ] },

    { id: "taotanto", week: 34, title: "tão o tanto", sub: "¿«tan» (tan caro, tan lejos) o «tanto, tanta» (tanta gente, comer tanto)?", items: [
      A("O aluguel é ___ caro que ninguém aluga.", "tão", "tanto", "caro que", "«**Tan** caro que»: delante de cómo es → *tão*."),
      B("Pago ___ aluguel que não sobra nada.", "tanto", "tão", "aluguel que", "«**Tanto** alquiler»: delante de una cosa → *tanto*."),
      A("Estava ___ cansado que dormi no sofá.", "tão", "tanto", "cansado que", "«**Tan** cansado» → *tão*."),
      B("Trabalhei ___ que dormi no sofá.", "tanto", "tão", "Trabalhei", "«Trabajé **tanto**»: pegado al verbo → *tanto*."),
      A("Ela canta ___ bem quanto a mãe.", "tão", "tanto", "bem quanto", "«**Tan** bien» → *tão*."),
      B("Ela canta ___ quanto a mãe.", "tanto", "tão", "canta", "«Canta **tanto** como»: cuánto, no cómo → *tanto*."),
      A("A fila era ___ longa que fomos embora.", "tão", "tanto", "longa que", "«**Tan** larga» → *tão*."),
      B("Tinha ___ gente que fomos embora.", "tanta", "tão", "gente que", "«**Tanta** gente» → *tanta*."),
      A("O mercado fica ___ longe que vou de ônibus.", "tão", "tanto", "longe que", "«**Tan** lejos» → *tão*."),
      B("Ele tem ___ livros quanto o avô.", "tantos", "tão", "livros quanto", "«**Tantos** libros» → *tantos*."),
      A("O filme foi ___ triste que todo mundo chorou.", "tão", "tanto", "triste que", "«**Tan** triste» → *tão*."),
      B("Chorei ___ que fiquei sem voz.", "tanto", "tão", "Chorei", "«Lloré **tanto**» → *tanto*."),
      A("Ninguém fala ___ rápido quanto você.", "tão", "tanto", "rápido quanto", "«**Tan** rápido» → *tão*."),
      B("Ninguém fala ___ quanto você.", "tanto", "tão", "fala", "«Habla **tanto**»: cuánto habla → *tanto*."),
      A("As ruas estavam ___ cheias que não deu para passar.", "tão", "tantas", "cheias que", "«**Tan** llenas»: *tão* no cambia nunca."),
      B("Já fui lá ___ vezes que nem lembro.", "tantas", "tão", "vezes que", "«**Tantas** veces» → *tantas*."),
      A("Calma, essa prova não é ___ difícil assim.", "tão", "tanto", "difícil assim", "«No es **tan** difícil» → *tão*."),
      B("Não precisa gritar ___.", "tanto", "tão", "gritar", "«No hace falta gritar **tanto**» → *tanto*."),
      A("Foi ___ de repente que nem vi.", "tão", "tanto", "de repente", "«Fue **tan** de golpe»: dice cómo pasó → *tão*."),
      B("Choveu ___ que a rua virou rio.", "tanto", "tão", "Choveu", "«Llovió **tanto**» → *tanto*.")
    ] },

    { id: "acaomento", week: 40, title: "a o o", sub: "¿la palabra termina en -ção, -são o -agem (a) o en -mento (o)?", items: [
      A("___ informação chegou tarde demais.", "A", "O", "informação", "**-ção** es nuestro «-ción»: **la** → *a*."),
      B("___ pagamento chegou tarde demais.", "O", "A", "pagamento", "**-mento** es masculino → *o*."),
      A("Todos criticaram ___ decisão do juiz.", "a", "o", "decisão", "**-são**, «-sión»: *a decisão*."),
      B("Todos criticaram ___ comportamento do juiz.", "o", "a", "comportamento", "**-mento** → *o comportamento*."),
      A("___ viagem durou dois dias.", "A", "O", "viagem", "«**El** viaje» es *a viagem*: las palabras en **-agem** son casi siempre femeninas."),
      B("___ casamento durou dois dias.", "O", "A", "casamento", "**-mento** → *o casamento*."),
      A("O relatório explica ___ redução dos gastos.", "a", "o", "redução", "**-ção** → *a redução*."),
      B("O relatório explica ___ aumento dos gastos.", "o", "a", "aumento", "**-mento** → *o aumento*."),
      A("Ninguém entendeu ___ mensagem do diretor.", "a", "o", "mensagem", "«**El** mensaje» es *a mensagem*: **-agem**, femenino."),
      B("Ninguém entendeu ___ argumento do diretor.", "o", "a", "argumento", "**-mento** → *o argumento*."),
      A("___ inflação preocupa as famílias.", "A", "O", "inflação", "**-ção** → *a inflação*."),
      B("___ endividamento preocupa as famílias.", "O", "A", "endividamento", "**-mento** → *o endividamento*."),
      A("O texto discute ___ aprendizagem das crianças.", "a", "o", "aprendizagem", "«**El** aprendizaje» es *a aprendizagem*: **-agem**."),
      B("O texto discute ___ desenvolvimento das crianças.", "o", "a", "desenvolvimento", "**-mento** → *o desenvolvimento*."),
      A("A prefeitura adiou ___ construção da ponte.", "a", "o", "construção", "**-ção** → *a construção*."),
      B("A prefeitura adiou ___ fechamento da ponte.", "o", "a", "fechamento", "**-mento** → *o fechamento*."),
      A("___ reportagem saiu no jornal de domingo.", "A", "O", "reportagem", "«**El** reportaje» es *a reportagem*: **-agem**."),
      B("___ documento saiu no jornal de domingo.", "O", "A", "documento", "**-mento** → *o documento*."),
      A("Os vizinhos pediram ___ proibição das festas.", "a", "o", "proibição", "**-ção** → *a proibição*."),
      B("Os vizinhos pediram ___ cancelamento das festas.", "o", "a", "cancelamento", "**-mento** → *o cancelamento*.")
    ] },

    { id: "chegandoterminada", week: 42, title: "chegando o terminada", sub: "al principio de la frase: ¿lo hace el de la frase (chegando) o ya quedó hecho (terminada)?", items: [
      A("___ em casa, ele ligou para a mãe.", "Chegando", "Chegada", "ele ligou", "Él llega y él llama: «**al llegar**» → *Chegando*."),
      B("___ a reunião, a sala ficou vazia.", "Terminada", "Terminando", "a reunião", "La reunión ya **está terminada**, y la copia: *a reunião*, *terminad**a***."),
      A("___ a carta, ela chorava a cada frase.", "Lendo", "Lida", "a cada frase", "Lloraba **mientras** leía → *Lendo*."),
      B("___ o contrato, a obra começou.", "Assinado", "Assinando", "o contrato", "El contrato ya **está firmado**, y lo copia: *o contrato*, *assinad**o***. La obra no firma nada."),
      A("___ mais cedo, você pega menos trânsito.", "Saindo", "Saída", "você pega", "«**Si salís** antes»: lo hacés vos → *Saindo*."),
      B("___ a porta, o frio parou de entrar.", "Fechada", "Fechando", "a porta", "La puerta ya **está cerrada**: *a porta*, *fechad**a***. El frío no la cierra."),
      A("___ com cuidado, dá para ver a ilha.", "Olhando", "Olhada", "com cuidado", "«**Mirando** con cuidado»: es cómo lo hacés → *Olhando*."),
      B("___ o problema, a festa continuou.", "Resolvido", "Resolvendo", "o problema", "El problema ya **está resuelto**: *o problema*, *resolvid**o***."),
      A("___ pela rua, encontrei um velho amigo.", "Andando", "Andada", "encontrei", "Yo caminaba: «**caminando** por la calle» → *Andando*."),
      B("___ o jantar, as velas foram acesas.", "Servido", "Servindo", "o jantar", "La cena ya **está servida**, y copia: *o jantar*, *servid**o***. Las velas no sirven la mesa."),
      A("___ que ia chover, levei o guarda-chuva.", "Sabendo", "Sabido", "levei", "«**Sabiendo** que iba a llover»: lo sabía yo → *Sabendo*."),
      B("___ as malas, só faltava o táxi.", "Feitas", "Fazendo", "as malas", "Las valijas ya **están hechas**, y las copia: *as malas*, *feit**as***."),
      A("___ de avião, a gente chega em duas horas.", "Indo", "Ida", "a gente chega", "«**Yendo** en avión» → *Indo*."),
      B("___ a sessão, as luzes se apagaram.", "Encerrada", "Encerrando", "a sessão", "La sesión ya **está cerrada**: *a sessão*, *encerrad**a***. Las luces no la cierran."),
      A("___ alto, o professor acordou a turma.", "Falando", "Falado", "o professor acordou", "El profesor hablaba: «**hablando** fuerte» → *Falando*."),
      B("___ a lei, os protestos começaram.", "Aprovada", "Aprovando", "a lei", "La ley ya **estaba aprobada** → *Aprovada*."),
      A("___ devagar, ele evitou o acidente.", "Dirigindo", "Dirigido", "ele evitou", "Él manejaba: «**manejando** despacio» → *Dirigindo*."),
      B("___ os votos, o resultado saiu à noite.", "Contados", "Contando", "os votos", "Los votos ya **están contados**: *os votos*, *contad**os***."),
      A("___ sempre a verdade, ela dorme tranquila.", "Dizendo", "Dita", "sempre", "La que la dice es ella: «**diciendo** siempre la verdad» → *Dizendo*."),
      B("___ a verdade, o silêncio tomou conta da sala.", "Dita", "Dizendo", "a verdade", "La verdad ya **está dicha**: *a verdade*, *dit**a***. El silencio no la dice.")
    ] },

    { id: "apesarembora", week: 47, title: "apesar de o embora", sub: "¿sigue el verbo entero o una cosa (apesar de ser), o un «sea, tenga» (embora seja)?", items: [
      A("___ ser caro, o remédio não funciona.", "Apesar de", "Embora", "ser caro", "*Ser*, el verbo entero → *apesar de*."),
      B("___ seja caro, o remédio não funciona.", "Embora", "Apesar de", "seja caro", "*Seja*, «sea» → *embora*."),
      A("___ ter estudado, ele não passou na prova.", "Apesar de", "Embora", "ter estudado", "*Ter*, el verbo entero → *apesar de*."),
      B("___ tenha estudado, ele não passou na prova.", "Embora", "Apesar de", "tenha estudado", "*Tenha*, «haya» → *embora*."),
      A("Saímos para passear ___ estar chovendo.", "apesar de", "embora", "estar chovendo", "*Estar*, el verbo entero → *apesar de*."),
      B("Saímos, ___ estivesse chovendo.", "embora", "apesar de", "estivesse", "*Estivesse*, «estuviera» → *embora*."),
      A("___ tudo, continuo otimista com o futuro.", "Apesar de", "Embora", "continuo otimista", "*Tudo* es una cosa, sin verbo: «a pesar **de todo**» → *apesar de*."),
      B("___ tudo pareça difícil, continuo otimista.", "Embora", "Apesar de", "pareça", "*Pareça*, «parezca» → *embora*."),
      A("___ morar longe, ela nunca se atrasa.", "Apesar de", "Embora", "morar longe", "*Morar*, el verbo entero → *apesar de*."),
      B("___ more longe, ela nunca se atrasa.", "Embora", "Apesar de", "more longe", "*More*, «viva» → *embora*."),
      A("___ existirem leis, falta fiscalização.", "Apesar de", "Embora", "existirem leis", "*Existirem* es el verbo entero con su persona → *apesar de*."),
      B("___ existam leis, falta fiscalização.", "Embora", "Apesar de", "existam leis", "*Existam*, «existan» → *embora*."),
      A("O projeto foi aprovado ___ haver muitas críticas.", "apesar de", "embora", "haver muitas", "*Haver*, el verbo entero → *apesar de*."),
      B("O projeto foi aprovado, ___ houvesse muitas críticas.", "embora", "apesar de", "houvesse", "*Houvesse*, «hubiera» → *embora*."),
      A("___ não gostar de café, tomei uma xícara.", "Apesar de", "Embora", "não gostar", "*Gostar*, el verbo entero → *apesar de*."),
      B("___ não goste de café, tomei uma xícara.", "Embora", "Apesar de", "não goste", "*Goste*, «guste» → *embora*."),
      A("___ termos pouco tempo, vamos visitar o museu.", "Apesar de", "Embora", "termos pouco", "*Termos*: el verbo entero más la marca de «nosotros» → *apesar de*."),
      B("___ tenhamos pouco tempo, vamos visitar o museu.", "Embora", "Apesar de", "tenhamos pouco", "*Tenhamos*, «tengamos» → *embora*."),
      A("Ele aceitou o trabalho ___ o salário ser baixo.", "apesar de", "embora", "ser baixo", "Fijate en el verbo: *ser*, entero → *apesar de*."),
      B("Ele aceitou o trabalho, ___ o salário fosse baixo.", "embora", "apesar de", "fosse baixo", "*Fosse*, «fuera» → *embora*.")
    ] },

    { id: "amanhadiaseguinte", week: 33, title: "amanhã o no dia seguinte", sub: "¿lo dice él mismo ahí (amanhã, aqui) o lo contás vos después (no dia seguinte, lá)?", items: [
      A("O João me disse: «Viajo ___ cedo».", "amanhã", "no dia seguinte", "Viajo", "Son sus palabras, entre comillas → *amanhã*."),
      B("No ano passado o João disse que viajava ___.", "no dia seguinte", "amanhã", "No ano passado", "Lo contás un año más tarde: ese «mañana» ya pasó → *no dia seguinte*."),
      A("A Ana escreveu do Recife: «Estou adorando o Recife e fico ___ até domingo».", "aqui", "lá", "fico", "Habla Ana, desde donde está → *aqui*."),
      B("A Ana escreveu do Recife que ficava ___ até domingo.", "lá", "aqui", "do Recife", "Vos no estás en Recife: para vos es «allá» → *lá*."),
      A("O ministro declarou: «___ eu assino a lei».", "Hoje", "Naquele dia", "eu assino", "Cita textual: *eu assino* → *hoje*."),
      B("O livro conta que ___ o ministro assinou a lei.", "naquele dia", "hoje", "O livro conta", "Contado mucho después: «**aquel día**» → *naquele dia*."),
      A("Sentada na sala, minha avó dizia: «___ casa é cheia de lembranças».", "Esta", "Aquela", "é cheia", "Habla ella, adentro de su casa → *esta*."),
      B("Minha avó dizia que ___ casa era cheia de lembranças.", "aquela", "esta", "era cheia", "Lo contás vos, desde lejos → *aquela*."),
      A("O Pedro gritou: «Cheguei ___ à noite!»", "ontem", "na véspera", "Cheguei", "El que habla es Pedro → *ontem*."),
      B("O Pedro contou que tinha chegado ___.", "na véspera", "ontem", "tinha chegado", "Su «ayer» visto por vos: «el día **antes**» → *na véspera*."),
      A("A médica disse: «Volte na semana ___».", "que vem", "seguinte", "Volte", "Son las palabras de la médica → *que vem*."),
      B("A médica me disse para voltar na semana ___.", "seguinte", "que vem", "me disse para voltar", "Contado después: «la semana **siguiente**» → *seguinte*."),
      A("A Júlia respondeu: «___ não posso, estou ocupada».", "Agora", "Naquele momento", "estou ocupada", "Julia habla de su ahora → *agora*."),
      B("A Júlia respondeu que ___ não podia, estava ocupada.", "naquele momento", "agora", "não podia", "Contado después: «en **ese** momento» → *naquele momento*."),
      A("O vizinho avisa: «A festa é ___, às oito».", "amanhã", "no dia seguinte", "avisa", "Lo avisa ahora, con sus palabras → *amanhã*."),
      B("O vizinho tinha avisado que a festa seria ___.", "no dia seguinte", "amanhã", "tinha avisado", "El aviso ya es viejo → *no dia seguinte*."),
      A("Meu tio gritava: «Venham ___!»", "cá", "lá", "Venham", "El tío llama hacia él → *cá*."),
      B("Meu tio mandava as crianças irem para ___, longe da rua.", "lá", "cá", "longe da rua", "Contado desde afuera, y lejos → *lá*."),
      A("Com a folha na mão, a professora disse: «Leiam ___ texto em casa».", "este", "aquele", "Leiam", "La profesora tiene el texto en la mano → *este*."),
      B("Anos atrás, a professora pediu que lêssemos ___ texto em casa.", "aquele", "este", "pediu que lêssemos", "Lo contás vos, después → *aquele*.")
    ] },

    { id: "maumal", week: 46, title: "mau o mal", sub: "suenan igual: ¿lo contrario sería bom (mau) o bem (mal)?", items: [
      A("Ele não é um ___ aluno, só chega atrasado.", "mau", "mal", "aluno", "Lo contrario: *um **bom** aluno* → *mau*."),
      B("Dormi muito ___ esta noite.", "mal", "mau", "Dormi", "Lo contrario: *dormi **bem*** → *mal*."),
      A("Acordei de ___ humor hoje.", "mau", "mal", "humor", "Lo contrario: *de **bom** humor* → *mau*."),
      B("Ela está passando ___, chame um médico.", "mal", "mau", "passando", "Lo contrario: *passando **bem*** → *mal*."),
      A("Foi um ___ começo, mas o jogo melhorou.", "mau", "mal", "começo", "Lo contrario: *um **bom** começo* → *mau*."),
      B("Este texto está muito ___ escrito.", "mal", "mau", "escrito", "Lo contrario: ***bem** escrito* → *mal*."),
      A("Que ___ cheiro! Abra a janela.", "mau", "mal", "cheiro", "Lo contrario: *que **bom** cheiro* → *mau*."),
      B("Não fale ___ dos vizinhos.", "mal", "mau", "fale", "Lo contrario: *fale **bem*** → *mal*."),
      A("O lobo ___ mora na floresta.", "mau", "mal", "lobo", "Lo contrario: *o lobo **bom*** → *mau*."),
      B("A porta fecha ___, precisa de conserto.", "mal", "mau", "fecha", "Lo contrario: *fecha **bem*** → *mal*."),
      A("Isso é um ___ sinal para a economia do país.", "mau", "mal", "sinal", "Lo contrario: *um **bom** sinal* → *mau*."),
      B("Eu entendi ___ a pergunta e errei a resposta.", "mal", "mau", "entendi", "Lo contrario: *entendi **bem*** → *mal*."),
      A("Fumar é um ___ hábito e ainda custa caro.", "mau", "mal", "hábito", "Lo contrario: *um **bom** hábito* → *mau*."),
      B("O time jogou ___ e perdeu de três a zero.", "mal", "mau", "jogou", "Lo contrario: *jogou **bem*** → *mal*."),
      A("Ele deu um ___ exemplo aos filhos.", "mau", "mal", "exemplo", "Lo contrario: *um **bom** exemplo* → *mau*."),
      B("Com este barulho, eu ouço ___.", "mal", "mau", "ouço", "Lo contrario: *ouço **bem*** → *mal*."),
      A("Fizemos um ___ negócio: o carro não anda.", "mau", "mal", "negócio", "Lo contrario: *um **bom** negócio* → *mau*."),
      B("Fiquei ___ depois daquele almoço.", "mal", "mau", "Fiquei", "Lo contrario: *fiquei **bem*** → *mal*."),
      A("O ___ tempo atrasou todos os voos.", "mau", "mal", "tempo", "Lo contrario: *o **bom** tempo* → *mau*."),
      B("Este casaco me veste ___, é grande demais.", "mal", "mau", "veste", "Lo contrario: *veste **bem*** → *mal*.")
    ] },

    { id: "mudartrocar", week: 22, title: "mudar o trocar", sub: "«cambiar»: ¿queda distinto (mudar) o ponés otro en su lugar (trocar)?", items: [
      A("O tempo vai ___ amanhã: vem chuva.", "mudar", "trocar", "O tempo", "Queda distinto, no lo reemplaza nadie → *mudar*."),
      B("A lâmpada queimou, preciso ___.", "trocar", "mudar", "queimou", "Sacás una y ponés otra → *trocar*."),
      A("Eu ia sair, mas acabei de ___ de ideia.", "mudar", "trocar", "de ideia", "Vos pensás distinto → *mudar de ideia*."),
      B("Quero ___ esta camisa por uma maior.", "trocar", "mudar", "por", "Una **por** otra → *trocar*."),
      A("Este bairro vai ___ muito com o metrô.", "mudar", "trocar", "Este bairro", "El barrio es el mismo y queda distinto → *mudar*."),
      B("Furou o pneu! Você sabe ___?", "trocar", "mudar", "Furou o pneu", "Sacás una goma y ponés otra → *trocar*."),
      A("Vamos ___ de assunto, por favor.", "mudar", "trocar", "de assunto", "Cambiar de tema → *mudar de assunto*."),
      B("Onde posso ___ dólares por reais?", "trocar", "mudar", "por", "Una plata **por** otra → *trocar*."),
      A("Ela decidiu ___ de vida e foi morar na praia.", "mudar", "trocar", "de vida", "Es la misma, y vive distinto → *mudar de vida*."),
      B("Preciso ___ as pilhas do controle.", "trocar", "mudar", "as pilhas", "Sacás unas y ponés otras → *trocar*."),
      A("Nada vai ___ se ninguém reclamar.", "mudar", "trocar", "Nada", "Que algo quede distinto → *mudar*."),
      B("Quer ___ de lugar comigo? Assim você vê melhor.", "trocar", "mudar", "comigo", "Vos te sentás en el mío y yo en el tuyo → *trocar*."),
      A("A lei vai ___ em janeiro.", "mudar", "trocar", "A lei", "Queda distinta → *mudar*."),
      B("As crianças adoram ___ figurinhas.", "trocar", "mudar", "figurinhas", "Una por otra, entre dos → *trocar*."),
      A("Não adianta insistir, ele não vai ___.", "mudar", "trocar", "ele", "Una persona no se reemplaza: queda distinta → *mudar*."),
      B("Vou ___ a fechadura, perdi as chaves.", "trocar", "mudar", "a fechadura", "Sacás una y ponés otra → *trocar*."),
      A("A minha opinião não vai ___.", "mudar", "trocar", "opinião", "Queda igual o distinta → *mudar*."),
      B("Podemos ___ de presente? Eu gostei mais do seu.", "trocar", "mudar", "do seu", "El mío por el tuyo → *trocar*."),
      A("O mundo pode ___, mas a minha avó continua igual.", "mudar", "trocar", "continua igual", "Lo contrario de seguir igual → *mudar*."),
      B("A tela do celular quebrou e custa caro ___.", "trocar", "mudar", "quebrou", "Sacás una y ponés otra → *trocar*.")
    ] },

    { id: "tentarexperimentar", week: 25, title: "tentar o experimentar", sub: "«probar»: ¿hiciste el intento (tentar) o querías ver qué tal (experimentar)?", items: [
      A("Eu ___ abrir a janela, mas ela não abre.", "tentei", "experimentei", "abrir", "Hiciste el intento, y no salió → *tentar*."),
      B("Eu ___ o bolo de cenoura: está uma delícia.", "experimentei", "tentei", "o bolo", "Querías ver qué tal es → *experimentar*."),
      A("Ontem ___ ligar para você três vezes.", "tentei", "experimentei", "ligar", "Hiciste el intento → *tentar*."),
      B("Na loja ___ dois vestidos e gostei do azul.", "experimentei", "tentei", "dois vestidos", "Ropa, a ver qué tal → *experimentar*."),
      A("Já ___ explicar, mas ele não entende.", "tentei", "experimentei", "explicar", "Hiciste el intento → *tentar*."),
      B("Em Belém ___ açaí com peixe.", "experimentei", "tentei", "açaí", "Comida nueva, a ver qué tal → *experimentar*."),
      A("Eu ___ não rir, mas foi impossível.", "tentei", "experimentei", "rir", "Hiciste el intento → *tentar*."),
      B("Eu ___ os óculos do meu pai e fiquei tonto.", "experimentei", "tentei", "os óculos", "Te los pusiste, a ver qué tal → *experimentar*."),
      A("Eu ___ chegar cedo, mas o trânsito estava horrível.", "tentei", "experimentei", "chegar", "Hiciste el intento → *tentar*."),
      B("Eu ___ uma pimenta e quase morri.", "experimentei", "tentei", "uma pimenta", "A ver qué tal → *experimentar*."),
      A("Eu ___ consertar a bicicleta sozinho e não consegui.", "tentei", "experimentei", "consertar", "Hiciste el intento → *tentar*."),
      B("Eu já ___ todos os sabores desta sorveteria.", "experimentei", "tentei", "todos os sabores", "A ver qué tal → *experimentar*."),
      A("Eu ___ dormir, mas os vizinhos faziam barulho.", "tentei", "experimentei", "dormir", "Hiciste el intento → *tentar*."),
      B("No aeroporto ___ um perfume e agora estou com dor de cabeça.", "experimentei", "tentei", "um perfume", "A ver qué tal → *experimentar*."),
      A("Eu ___ falar com o gerente, mas ele estava ocupado.", "tentei", "experimentei", "falar", "Hiciste el intento → *tentar*."),
      B("Eu ___ o casaco, mas ficou pequeno.", "experimentei", "tentei", "o casaco", "Ropa → *experimentar*."),
      A("Eu ___ parar de fumar duas vezes.", "tentei", "experimentei", "parar", "Hiciste el intento → *tentar*."),
      B("Finalmente ___ a famosa feijoada da sua mãe.", "experimentei", "tentei", "feijoada", "Comida → *experimentar*."),
      A("Eu ___ lembrar o nome dela e não consegui.", "tentei", "experimentei", "lembrar", "Hiciste el intento → *tentar*."),
      B("Ontem à noite eu ___ a cama nova: é ótima.", "experimentei", "tentei", "a cama nova", "A ver qué tal → *experimentar*.")
    ] },

    { id: "buscarprocurar", week: 21, title: "buscar o procurar", sub: "«buscar»: ¿sabés dónde está (buscar) o no aparece (procurar)?", items: [
      A("Vou ___ as crianças na escola às cinco.", "buscar", "procurar", "na escola", "Sabés dónde están: vas y volvés con ellos → *buscar*."),
      B("Perdi o celular e não paro de ___.", "procurar", "buscar", "Perdi", "No aparece → *procurar*."),
      A("Você pode ___ o pão na padaria?", "buscar", "procurar", "na padaria", "Sabés dónde está → *buscar*."),
      B("Ele está desempregado e precisa ___ trabalho.", "procurar", "buscar", "desempregado", "No sabe dónde hay → *procurar*."),
      A("Meu pai vem me ___ na rodoviária.", "buscar", "procurar", "na rodoviária", "Sabe dónde estás: te pasa a buscar → *buscar*."),
      B("Não sei onde deixei os óculos. Você me ajuda a ___?", "procurar", "buscar", "Não sei onde", "No aparecen → *procurar*."),
      A("Espera, vou ___ um copo de água na cozinha para você.", "buscar", "procurar", "na cozinha", "Vas y volvés con el vaso → *buscar*."),
      B("A polícia ainda está sem pistas, mas continua a ___ o ladrão.", "procurar", "buscar", "sem pistas", "No aparece → *procurar*."),
      A("Preciso ___ a roupa na lavanderia antes das seis.", "buscar", "procurar", "na lavanderia", "Sabés dónde está → *buscar*."),
      B("O cachorro sumiu e todos saíram para ___.", "procurar", "buscar", "sumiu", "No aparece → *procurar*."),
      A("Passo na sua casa para ___ os livros.", "buscar", "procurar", "na sua casa", "Sabés dónde están → *buscar*."),
      B("Não adianta ___: a chave não está aqui.", "procurar", "buscar", "não está aqui", "No aparece → *procurar*."),
      A("Ela foi ___ o casaco no carro e já volta.", "buscar", "procurar", "já volta", "Va y vuelve con el saco → *buscar*."),
      B("Estamos sem casa e temos que ___ um apartamento.", "procurar", "buscar", "um apartamento", "Todavía no saben cuál → *procurar*."),
      A("Vou ao correio ___ uma encomenda.", "buscar", "procurar", "ao correio", "Sabés dónde está → *buscar*."),
      B("Um documento sumiu e tive que ___ a manhã toda.", "procurar", "buscar", "sumiu", "No aparecía → *procurar*."),
      A("A que horas você vem me ___ no hotel?", "buscar", "procurar", "no hotel", "Sabe dónde estás → *buscar*."),
      B("Cansei de ___ essa rua: ninguém conhece.", "procurar", "buscar", "ninguém conhece", "No aparece → *procurar*."),
      A("Fique aqui, eu vou ___ o carro na garagem.", "buscar", "procurar", "na garagem", "Vas y volvés con el auto → *buscar*."),
      B("Perdemos o gato ontem. Vamos ___ outra vez no jardim?", "procurar", "buscar", "Perdemos", "No aparece → *procurar*.")
    ] },

    { id: "vemvai", week: 42, title: "vem ou vai + gerúndio", sub: "¿viene de antes (vem) o avanza de acá en más (vai)?", items: [
      A("Desde março o preço do café ___ subindo.", "vem", "vai", "Desde março", "Viene de antes → *vem*."),
      B("Calma: aos poucos você ___ se acostumando.", "vai", "vem", "aos poucos", "De a poco, de acá en más → *vai*."),
      A("Nos últimos anos a cidade ___ mudando muito.", "vem", "vai", "Nos últimos anos", "Viene de antes → *vem*."),
      B("Daqui pra frente a prova ___ ficando mais difícil.", "vai", "vem", "Daqui pra frente", "De acá en más → *vai*."),
      A("Há meses a empresa ___ perdendo clientes.", "vem", "vai", "Há meses", "Viene de antes → *vem*."),
      B("Pratique todo dia e você ___ melhorando.", "vai", "vem", "Pratique", "Empieza ahora y avanza → *vai*."),
      A("Desde criança ele ___ sonhando com isso.", "vem", "vai", "Desde criança", "Viene de antes → *vem*."),
      B("Um dia de cada vez você ___ aprendendo.", "vai", "vem", "Um dia de cada vez", "De a poco, día por día → *vai*."),
      A("Ultimamente ela ___ chegando atrasada.", "vem", "vai", "Ultimamente", "Viene de antes → *vem*."),
      B("Com o tempo a dor ___ passando, você vai ver.", "vai", "vem", "Com o tempo", "De a poco, de acá en más → *vai*."),
      A("Desde o ano passado o desemprego ___ caindo.", "vem", "vai", "Desde o ano passado", "Viene de antes → *vem*."),
      B("Tome o remédio e a febre ___ baixando.", "vai", "vem", "Tome", "Empieza cuando lo tomes → *vai*."),
      A("Nas últimas semanas o time ___ jogando melhor.", "vem", "vai", "Nas últimas semanas", "Viene de antes → *vem*."),
      B("Leia sem pressa: o texto ___ ficando mais claro.", "vai", "vem", "Leia", "A medida que leas → *vai*."),
      A("Há muito tempo o bairro ___ crescendo.", "vem", "vai", "Há muito tempo", "Viene de antes → *vem*."),
      B("A partir de amanhã o frio ___ diminuindo.", "vai", "vem", "A partir de amanhã", "De mañana en más → *vai*."),
      A("Desde a mudança ele ___ dormindo mal.", "vem", "vai", "Desde a mudança", "Viene de antes → *vem*."),
      B("Coloque o leite devagar, e a massa ___ engrossando.", "vai", "vem", "devagar", "De a poco, a medida que lo hacés → *vai*."),
      A("Nos últimos tempos ela ___ tendo dores de cabeça.", "vem", "vai", "Nos últimos tempos", "Viene de antes → *vem*."),
      B("Pouco a pouco você ___ entendendo tudo.", "vai", "vem", "Pouco a pouco", "De a poco → *vai*.")
    ] }
  ];
  root.DUELLI_DATA = { DUELLI: DUELLI };
})(typeof window !== "undefined" ? window : globalThis);
