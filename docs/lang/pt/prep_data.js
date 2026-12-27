/*
 * Fichas de preposiciones del portugués de Brasil: solo los datos.
 *
 *   p, es   la preposición y sus equivalentes en castellano
 *   week    la semana en que el curso la presenta
 *   idea    qué tienen en común sus usos, en una línea
 *   caso    vacío: el portugués no tiene casos
 *   junta   con qué se funde al escribir; [] si no se junta con nada
 *   usos    del más frecuente al menos: t (nombre), con (con qué va),
 *           cuando, week (desde cuándo se entiende) y ex (ejemplos)
 *   verbos  verbos y adjetivos que la piden: [portugués, castellano, ejemplo]
 *   fijas   expresiones hechas: [portugués, castellano]
 *   ojo     la trampa para un hispanohablante
 *   q       preguntas: s (con ___), a, o (opciones), u (índice del uso), why
 *
 * Dicen lo mismo que los duelos de preposiciones (duelli_data.js).  Donde el
 * habla de Brasil acepta otra forma (*vou no mercado*, *chego em casa*), la
 * ficha lo cuenta y ninguna pregunta la ofrece como error.
 */
(function (root) {
  "use strict";

  root.PREP_DATA = {
    // «nos vemos»: también es otra palabra; en un texto no se abre sola
    dudosas: ["nos"], preps: [
    { p: "de", week: 3, es: "de, desde (un lugar)",
      idea: "De dónde sale algo: su dueño, su origen, su materia, su comienzo.",
      caso: "",
      junta: [["o", "do"], ["a", "da"], ["os", "dos"], ["as", "das"], ["ele", "dele"], ["ela", "dela"], ["este", "deste", 10], ["esse", "desse", 10], ["aquele", "daquele", 10]],
      usos: [
        { t: "De quién o de qué es", con: "personas, lugares, cosas", cuando: "Para decir a quién o a qué pertenece algo.", week: 3,
          ex: [["A casa *da* Bia é perto da praia.", "La casa de Bia está cerca de la playa."], ["São Paulo é a maior cidade *do* país.", "San Pablo es la ciudad más grande del país."], ["O carro *dele* é azul.", "El auto de él es azul."]] },
        { t: "De dónde viene", con: "*ser*, *vir*, *sair*, *chegar* + un lugar", cuando: "Para el origen y el punto de partida.", week: 6,
          ex: [["Sou *de* Rosário.", "Soy de Rosario."], ["Venho *do* trabalho.", "Vengo del trabajo."], ["Saio *de* casa às sete.", "Salgo de casa a las siete."]] },
        { t: "Qué hay adentro, de qué está hecho, de qué trata", con: "un sustantivo sin artículo", cuando: "Para decir qué clase de cosa es.", week: 3,
          ex: [["um copo *de* água", "un vaso de agua"], ["uma mesa *de* madeira", "una mesa de madera"], ["um livro *de* história", "un libro de historia"]] },
        { t: "En qué viajás", con: "un transporte, sin artículo", cuando: "Con los vehículos va *de*, donde el castellano dice «en». A pie y a caballo van con *a*: *a pé*, *a cavalo*.", week: 9,
          ex: [["Vou *de* metrô.", "Voy en subte."], ["Ela vem *de* bicicleta.", "Viene en bici."]] },
        { t: "Desde cuándo y en qué parte del día", con: "días, horas, partes del día", cuando: "Para el comienzo (*de… a…*) y para ubicar una hora (*da manhã*).", week: 7,
          ex: [["Trabalho *de* segunda a sexta.", "Trabajo de lunes a viernes."], ["São sete *da* manhã.", "Son las siete de la mañana."], ["*De* manhã eu corro na praia.", "A la mañana corro en la playa."]] },
        { t: "Lo que el verbo pide", con: "*gostar*, *precisar*, *lembrar-se*, *depender*…", cuando: "El verbo la trae puesta: aprendelos juntos.", week: 14,
          ex: [["Eu gosto *de* samba.", "Me gusta el samba."], ["Preciso *da* sua ajuda.", "Necesito tu ayuda."], ["Tudo depende *do* tempo.", "Todo depende del tiempo."]] }
      ],
      verbos: [["gostar de", "gustar", "Gosto *do* Rio."], ["precisar de", "necesitar", "Preciso *de* dinheiro."], ["lembrar-se de", "acordarse de", "Eu me lembro *da* festa."], ["esquecer-se de", "olvidarse de", "Ela se esqueceu *do* meu nome."], ["depender de", "depender de", "Depende *de* você."], ["parar de", "dejar de", "Parei *de* fumar."], ["acabar de", "acabar de", "Acabei *de* chegar."], ["desistir de", "renunciar a", "Ele desistiu *da* viagem."]],
      fijas: [["de novo", "otra vez"], ["de repente", "de golpe"], ["de graça", "gratis"], ["de propósito", "a propósito, adrede"], ["de vez em quando", "de vez en cuando"], ["de cor", "de memoria"]],
      ojo: "«Me gusta el mar» es *gosto do mar*, y «necesito plata», *preciso de dinheiro*: el *de* no se cae. Y «en colectivo» es *de ônibus*.",
      q: [
        { s: "Brasília é a capital ___ Brasil.", a: "do", o: ["do", "no", "de"], u: 0, why: "Capital de qué: *de + o Brasil* = *do Brasil*." },
        { s: "A minha amiga é ___ Salvador, mas mora no Rio.", a: "de", o: ["de", "da", "em"], u: 1, why: "Origen: *ser de*. *Salvador* va sin artículo, así que queda *de*." },
        { s: "Quero um copo ___ água, por favor.", a: "de", o: ["de", "em", "por"], u: 2, why: "Lo que hay adentro: *um copo de água*." },
        { s: "Eu vou para o trabalho ___ ônibus.", a: "de", o: ["de", "em", "a"], u: 3, why: "El transporte va con *de*, sin artículo: *de ônibus*." },
        { s: "O museu abre ___ terça a domingo.", a: "de", o: ["de", "em", "na"], u: 4, why: "De un día a otro: *de terça a domingo*." },
        { s: "Eu gosto muito ___ praia de Ipanema.", a: "da", o: ["da", "a", "na"], u: 5, why: "*gostar de + a praia* = *gosto da praia*." },
        { s: "O resultado depende só ___ você.", a: "de", o: ["de", "em", "com"], u: 5, why: "*depender de*, como en castellano." }
      ] },

    { p: "em", vin: "p-en", week: 3, es: "en",
      idea: "Dentro de un marco: un lugar, un tiempo, un estado.",
      caso: "",
      junta: [["o", "no"], ["a", "na"], ["os", "nos"], ["as", "nas"], ["um", "num"], ["uma", "numa"], ["ele", "nele", 14], ["este", "neste", 10], ["esse", "nesse", 10], ["aquele", "naquele", 10]],
      usos: [
        { t: "Dónde está algo o alguien", con: "*estar*, *morar*, *ficar*, *trabalhar* + un lugar", cuando: "Para el lugar donde se está. Si el lugar lleva artículo, se funde.", week: 5,
          ex: [["Moro *no* Brasil.", "Vivo en Brasil."], ["Ela trabalha *em* Copacabana.", "Trabaja en Copacabana."], ["A chave está *na* mesa.", "La llave está en la mesa."]] },
        { t: "Cuándo", con: "meses y años (sin artículo); días, fechas y estaciones (con artículo)", cuando: "Donde el castellano dice «el lunes», acá va *na segunda*.", week: 7,
          ex: [["O Carnaval é *em* fevereiro.", "El carnaval es en febrero."], ["*Na* segunda eu trabalho.", "El lunes trabajo."], ["O show é *no* dia 20.", "El show es el 20."]] },
        { t: "Cuánto tarda", con: "una cantidad de tiempo", cuando: "Para el tiempo que lleva hacer algo, de punta a punta.", week: 7,
          ex: [["Faço o jantar *em* uma hora.", "Hago la cena en una hora."], ["Ela lê um livro *em* dois dias.", "Lee un libro en dos días."]] },
        { t: "En qué estado, en qué lengua", con: "un sustantivo sin artículo", cuando: "Para la situación o la forma en que está algo.", week: 5,
          ex: [["O filme é *em* português.", "La película es en portugués."], ["O metrô está *em* greve.", "El subte está de paro."], ["A casa está *em* silêncio.", "La casa está en silencio."]] },
        { t: "Lo que el verbo pide", con: "*pensar*, *acreditar*, *confiar*…", cuando: "Con lo que tenés en la cabeza o en lo que creés.", week: 14,
          ex: [["Penso muito *na* minha família.", "Pienso mucho en mi familia."], ["Acredito *em* você.", "Creo en vos."], ["Não confio *nele*.", "No confío en él."]] }
      ],
      verbos: [["pensar em", "pensar en", "Penso *no* verão."], ["acreditar em", "creer en", "Ela acredita *em* Deus."], ["confiar em", "confiar en", "Confio *nos* meus amigos."], ["morar em", "vivir en", "Moramos *na* Tijuca."]],
      fijas: [["em casa", "en casa"], ["em geral", "en general"], ["em cima de", "arriba de"], ["em vez de", "en vez de"], ["no entanto", "sin embargo"], ["na verdade", "en realidad"]],
      ojo: "Para ir a un lugar, la norma pide *a*: *vou ao mercado*, *chego ao Rio*. *Vou no mercado* y *cheguei no Rio* se dicen en todo Brasil, pero no se escriben en un texto formal.",
      q: [
        { s: "A Bia mora ___ Brasil, e a irmã dela, em Portugal.", a: "no", o: ["no", "em", "ao"], u: 0, why: "*o Brasil* lleva artículo: *em + o* = *no Brasil*. *Portugal* no lleva." },
        { s: "Eles moram ___ Copacabana.", a: "em", o: ["em", "na", "a"], u: 0, why: "*Copacabana* va sin artículo: *em* queda solo." },
        { s: "O Carnaval é ___ fevereiro.", a: "em", o: ["em", "no", "a"], u: 1, why: "Los meses van sin artículo: *em fevereiro*." },
        { s: "___ segunda eu trabalho, e na terça também.", a: "Na", o: ["Na", "A", "Em"], u: 1, why: "«El lunes» = *na segunda*, con *em + a*." },
        { s: "A Bia lê rápido: um livro ___ dois dias.", a: "em", o: ["em", "a", "de"], u: 2, why: "Lo que tarda: *em dois dias*." },
        { s: "Esse livro está ___ português, não em espanhol.", a: "em", o: ["em", "de", "no"], u: 3, why: "La lengua va con *em*, sin artículo." },
        { s: "Eu confio ___ minha médica.", a: "na", o: ["na", "da", "à"], u: 4, why: "*confiar em + a minha médica* = *na minha médica*." }
      ] },

    { p: "a", vin: "p-a", week: 3, es: "a",
      idea: "Un punto al que se llega o se apunta: un lugar, una hora, una persona.",
      caso: "",
      junta: [["o", "ao"], ["a", "à"], ["os", "aos"], ["as", "às"], ["aquele", "àquele", 10], ["aquela", "àquela", 10], ["aquilo", "àquilo", 10]],
      usos: [
        { t: "Adónde vas", con: "*ir*, *chegar*, *voltar* + un lugar", cuando: "Al escribir, para el destino. En la charla compite con *para* y *em*.", week: 6,
          ex: [["Vou *ao* Maracanã.", "Voy al Maracaná."], ["Vamos *à* praia!", "¡Vamos a la playa!"], ["O ônibus chega *a* Salvador às dez.", "El micro llega a Salvador a las diez."]] },
        { t: "A qué hora, cada cuánto", con: "horas, partes del día, días que se repiten", cuando: "Para la hora exacta y para lo que se repite un día fijo.", week: 7,
          ex: [["A festa começa *às* dez.", "La fiesta empieza a las diez."], ["Almoço *ao* meio-dia.", "Almuerzo al mediodía."], ["*Aos* domingos tem feira.", "Los domingos hay feria."]] },
        { t: "A quién", con: "*dar*, *dizer*, *contar*, *entregar* algo a alguien", cuando: "Para quien recibe algo. Al hablar se oye más *para*.", week: 16,
          ex: [["Dei o livro *ao* João.", "Le di el libro a João."], ["Contei tudo *aos* meus pais.", "Les conté todo a mis padres."]] },
        { t: "A qué distancia, cuánto falta", con: "*ficar a* + distancia; *daqui a* + tiempo", cuando: "Mide lo que hay hasta un lugar o hasta un momento futuro.", week: 7,
          ex: [["A praia fica *a* cem metros.", "La playa queda a cien metros."], ["O ônibus sai daqui *a* dez minutos.", "El colectivo sale dentro de diez minutos."]] },
        { t: "Crase: cuándo va *à*, *às*", con: "algo que pide *a* + un femenino con *a* o *as*; también *aquele*, *aquela*, *aquilo*", cuando: "Hacen falta las dos. Truco: poné un masculino; si te sale *ao*, va *à*. También en las horas y en expresiones femeninas.", week: 36,
          ex: [["Vou *à* feira.", "Voy a la feria. (Con masculino: *vou ao mercado*.)"], ["Os estudantes foram *às* ruas.", "Los estudiantes salieron a la calle."], ["Chego *às* três e saio *à* noite.", "Llego a las tres y salgo a la noche."]] },
        { t: "Cuándo nunca hay crase", con: "sustantivo masculino, verbo, *ela* o *você*, *esta* o *essa*, *uma* (menos la hora: *à uma*), plural sin artículo (*a pessoas*), lugar sin artículo", cuando: "Ahí no hay artículo *a* para sumar: queda *a* sola. Truco con lugares: si volvés *da*, va *à*; si volvés *de*, *a*.", week: 36,
          ex: [["Fui *a* pé e começou *a* chover.", "Fui a pie y empezó a llover."], ["Dei a chave *a* ela, não *a* você.", "Le di la llave a ella, no a vos."], ["Vou *a* Copacabana e *a* uma festa.", "Voy a Copacabana y a una fiesta."]] }
      ],
      verbos: [["começar a", "empezar a", "Começou *a* chover."], ["voltar a", "volver a", "Voltei *a* estudar."], ["aprender a", "aprender a", "Ela aprendeu *a* nadar."], ["ensinar a", "enseñar a", "Ensinei o meu filho *a* ler."], ["obedecer a", "obedecer", "Obedeça *às* placas."], ["assistir a", "ver (un partido, una obra)", "Assistimos *ao* jogo."], ["preferir uma coisa a outra", "preferir una cosa a otra", "Prefiro samba *a* funk."], ["referir-se a", "referirse a", "Ele se refere *à* crise."]],
      fijas: [["às vezes", "a veces"], ["à vontade", "a gusto, cómodo"], ["às pressas", "a las apuradas"], ["à vista", "al contado"], ["à direita, à esquerda", "a la derecha, a la izquierda"], ["a pé", "a pie"], ["a partir de", "a partir de"], ["ao lado de", "al lado de"]],
      ojo: "No hay «a» de persona: *conheço a Bia* y *conheço o João*; esa *a* es artículo. Y *vou viajar* va sin nada en el medio, nunca «vou a viajar». Ante posesivo femenino en singular la crase es optativa: *vou à minha rua* o *vou a minha rua*.",
      q: [
        { s: "Amanhã eu vou ___ Maracanã ver o jogo.", a: "ao", o: ["ao", "à", "do"], u: 0, why: "*ir a + o Maracanã* = *ao Maracanã*." },
        { s: "O filme começa ___ nove da noite.", a: "às", o: ["às", "as", "em"], u: 1, why: "La hora: *a + as nove* = *às nove*." },
        { s: "Contei a verdade ___ meu pai.", a: "ao", o: ["ao", "no", "à"], u: 2, why: "Contarle algo a alguien: *a + o meu pai* = *ao meu pai*." },
        { s: "A praia fica ___ dois quarteirões daqui.", a: "a", o: ["a", "há", "em"], u: 3, why: "Distancia: *a*. *Há* mira al pasado, «hace»." },
        { s: "Nas férias eu vou ___ Bahia.", a: "à", o: ["à", "a", "ao"], u: 4, why: "Volvés *da Bahia*: hay artículo, entonces *vou à Bahia*." },
        { s: "O professor deu os parabéns ___ alunas da turma.", a: "às", o: ["às", "as", "à"], u: 4, why: "*dar* algo *a + as alunas* = *às alunas*. Con masculino: *aos alunos*." },
        { s: "De repente, começou ___ chover.", a: "a", o: ["a", "à", "há"], u: 5, why: "Ante un verbo nunca hay crase: no hay artículo." },
        { s: "Dei o livro ___ ela ontem.", a: "a", o: ["a", "à", "na"], u: 5, why: "*ela* no lleva artículo: *a ela*, sin crase." }
      ] },

    { p: "para", vin: "p-para", week: 9, es: "para, a (un destino)",
      idea: "Hacia dónde apunta algo: un destino, una meta, una persona, una fecha.",
      caso: "",
      junta: [],
      usos: [
        { t: "Adónde, en especial para quedarse", con: "*ir*, *viajar*, *mudar-se* + un lugar", cuando: "*Ir para* suele sugerir que te quedás; *ir a*, que vas y volvés.", week: 9,
          ex: [["Vou *para* Salvador no verão.", "Me voy a Salvador en el verano."], ["À noite eu vou *para* casa.", "A la noche me voy a casa."]] },
        { t: "Para qué", con: "un verbo en infinitivo o una cosa", cuando: "La meta de lo que hacés, o la función de algo.", week: 9,
          ex: [["Estudo *para* passar na prova.", "Estudio para aprobar el examen."], ["um remédio *para* dor de cabeça", "un remedio para el dolor de cabeza"]] },
        { t: "Para quién", con: "una persona", cuando: "Quién recibe algo.", week: 9,
          ex: [["Este presente é *para* você.", "Este regalo es para vos."], ["Trabalho *para* uma empresa alemã.", "Trabajo para una empresa alemana."]] },
        { t: "Para cuándo, cuánto falta", con: "fechas y horas", cuando: "El plazo, y los minutos que faltan para la hora.", week: 9,
          ex: [["Preciso disso *para* sexta.", "Necesito eso para el viernes."], ["São dez *para* as oito.", "Son las ocho menos diez."], ["Falta um mês *para* o Carnaval.", "Falta un mes para el carnaval."]] },
        { t: "Según quién", con: "*mim*, *você*, un nombre", cuando: "Para dar una opinión.", week: 9,
          ex: [["*Para* mim, o Rio é lindo.", "Para mí, Río es hermosa."], ["*Para* a Bia, o filme é ruim.", "Para Bia, la película es mala."]] }
      ],
      verbos: [["mudar-se para", "mudarse a", "Eles se mudaram *para* o Chile."], ["ligar para", "llamar por teléfono a", "Liguei *para* a minha mãe."], ["olhar para", "mirar a", "Ela olhou *para* mim."], ["servir para", "servir para", "Isso serve *para* abrir vinho."], ["estar pronto para", "estar listo para", "Estou pronto *para* a prova."]],
      fijas: [["para sempre", "para siempre"], ["para trás", "para atrás"], ["para começar", "para empezar"], ["de cá para lá", "de acá para allá"], ["para que", "para que (con subjuntivo)"]],
      ojo: "Al escribir no se junta: *para o*, *para a*. *Pro* y *pra* son de la charla y del chat. Y ante un verbo va *eu*: *para eu ler*, no «para mim ler».",
      q: [
        { s: "No ano que vem, eles vão se mudar ___ Portugal.", a: "para", o: ["para", "em", "por"], u: 0, why: "*mudar-se para* un lugar: el destino donde te quedás." },
        { s: "Estudo português ___ trabalhar no Brasil.", a: "para", o: ["para", "por", "a"], u: 1, why: "La meta: *para* + verbo." },
        { s: "Estas flores são ___ minha mãe.", a: "para", o: ["para", "a", "em"], u: 2, why: "Quién las recibe: *para minha mãe*." },
        { s: "Preciso do texto ___ sexta-feira, sem falta.", a: "para", o: ["para", "por", "a"], u: 3, why: "El plazo: *para sexta-feira*." },
        { s: "São dez ___ oito: corre!", a: "para as", o: ["para as", "às", "nas"], u: 3, why: "Las ocho menos diez: *dez para as oito*." },
        { s: "___ mim, esse é o melhor bar da Lapa.", a: "Para", o: ["Para", "A", "Em"], u: 4, why: "Tu opinión: *para mim*." }
      ] },

    { p: "por", vin: "p-por", week: 3, es: "por",
      idea: "Lo que se atraviesa para llegar a algo: un lugar, una causa, un medio, un precio.",
      caso: "",
      junta: [["o", "pelo"], ["a", "pela"], ["os", "pelos"], ["as", "pelas"]],
      usos: [
        { t: "Por dónde", con: "*passar*, *andar*, *passear* + un lugar", cuando: "Para el recorrido, no para el destino.", week: 9,
          ex: [["O metrô passa *por* Copacabana.", "El subte pasa por Copacabana."], ["um passeio *pelo* centro", "un paseo por el centro"]] },
        { t: "Por qué", con: "gracias, disculpas, motivos, intereses, amores", cuando: "Para la causa o lo que te mueve.", week: 9,
          ex: [["Obrigado *pela* ajuda!", "¡Gracias por la ayuda!"], ["Desculpa *pelo* atraso.", "Perdón por la demora."], ["Me interesso *por* política.", "Me interesa la política."]] },
        { t: "Por qué medio", con: "teléfono, mail, correo", cuando: "Para el canal: con artículo o sin él.", week: 9,
          ex: [["Falo com ela *por* telefone.", "Hablo con ella por teléfono."], ["Mando o texto *por* e-mail.", "Mando el texto por mail."]] },
        { t: "A cuánto, cada cuánto", con: "precios, cantidades, *dia*, *mês*", cuando: "Para el precio y para lo que toca a cada uno.", week: 9,
          ex: [["Vendo a bicicleta *por* cem reais.", "Vendo la bici por cien reales."], ["Corro três vezes *por* semana.", "Corro tres veces por semana."]] },
        { t: "Durante cuánto tiempo", con: "una cantidad de tiempo ya cerrada", cuando: "Para un período con principio y fin.", week: 11,
          ex: [["Morei em Recife *por* dois anos.", "Viví en Recife dos años."], ["Ela falou *por* uma hora.", "Habló durante una hora."]] },
        { t: "Quién lo hizo", con: "*ser* + participio", cuando: "En la voz pasiva, para nombrar al autor.", week: 22,
          ex: [["Brasília foi projetada *por* Lúcio Costa.", "Brasilia fue proyectada por Lúcio Costa."], ["O livro foi escrito *pela* minha tia.", "El libro fue escrito por mi tía."]] }
      ],
      verbos: [["passar por", "pasar por", "Passo *pela* praça todo dia."], ["interessar-se por", "interesarse por", "Ela se interessa *por* arte."], ["apaixonar-se por", "enamorarse de", "Ele se apaixonou *pela* Bia."], ["trocar por", "cambiar por", "Troquei o carro *por* uma moto."], ["torcer por", "hinchar por", "Torço *pelo* Flamengo."], ["ser responsável por", "ser responsable de", "Sou responsável *pela* equipe."]],
      fijas: [["por favor", "por favor"], ["pelo menos", "por lo menos"], ["por volta de", "a eso de"], ["por acaso", "por casualidad"], ["por enquanto", "por ahora"], ["por exemplo", "por ejemplo"], ["por isso", "por eso"]],
      ojo: "«Por el» y «por la» son *pelo* y *pela*, nunca «por o», «por a». Y «enamorarse de» es *apaixonar-se por*.",
      q: [
        { s: "Esse ônibus passa ___ praia de Botafogo?", a: "pela", o: ["pela", "para a", "à"], u: 0, why: "El recorrido: *passar por + a praia* = *pela praia*." },
        { s: "Obrigado ___ convite!", a: "pelo", o: ["pelo", "para o", "do"], u: 1, why: "Agradecer: *obrigado por + o convite* = *pelo convite*." },
        { s: "Toda semana eu falo com a minha mãe ___ telefone.", a: "por", o: ["por", "para", "a"], u: 2, why: "El medio: *por telefone*." },
        { s: "Ela corre três vezes ___ semana.", a: "por", o: ["por", "para", "em"], u: 3, why: "Cada cuánto: *três vezes por semana*." },
        { s: "Eles moraram em Recife ___ dez anos e depois voltaram.", a: "por", o: ["por", "para", "a"], u: 4, why: "Un período cerrado: *por dez anos*." },
        { s: "O Brasil foi governado ___ militares entre 1964 e 1985.", a: "por", o: ["por", "para", "a"], u: 5, why: "Quién lo hizo, en la pasiva: *por*." },
        { s: "A Ana está apaixonada ___ um músico.", a: "por", o: ["por", "de", "com"], u: 1, why: "«Enamorarse de» es *apaixonar-se por*; «enamorada de», *apaixonada por*." }
      ] },

    { p: "com", vin: "p-con", week: 1, es: "con",
      idea: "Dos cosas que van juntas: una persona y otra, o una persona y lo que siente, usa o lleva.",
      caso: "",
      junta: [["mim", "comigo", 16], ["ti", "contigo", 16], ["nós", "conosco", 16]],
      usos: [
        { t: "Con quién", con: "personas", cuando: "Para la compañía. *Eu* y *nós* tienen forma propia: *comigo*, *conosco*.", week: 5,
          ex: [["Moro *com* os meus pais.", "Vivo con mis padres."], ["Vem *comigo* ao cinema!", "¡Vení conmigo al cine!"]] },
        { t: "Cómo te sentís", con: "*estar* + *fome*, *frio*, *sono*, *medo*, *dor*", cuando: "Donde el castellano dice «tengo hambre», acá se está con hambre.", week: 1,
          ex: [["Estou *com* fome.", "Tengo hambre."], ["Ela está *com* sono.", "Tiene sueño."]] },
        { t: "Qué trae o qué tiene", con: "comidas, casas, cosas", cuando: "Para lo que acompaña o forma parte.", week: 3,
          ex: [["um café *com* leite", "un café con leche"], ["uma casa *com* jardim", "una casa con jardín"]] },
        { t: "Con qué lo hacés", con: "una herramienta, plata, una tarjeta", cuando: "Para el instrumento.", week: 5,
          ex: [["Abro a porta *com* a chave.", "Abro la puerta con la llave."], ["Você paga *com* cartão?", "¿Pagás con tarjeta?"]] },
        { t: "Lo que el verbo pide", con: "*sonhar*, *casar*, *falar*…", cuando: "Casi siempre como en castellano.", week: 14,
          ex: [["Sonhei *com* você.", "Soñé con vos."], ["Ele casou *com* a Bia.", "Se casó con Bia."]] }
      ],
      verbos: [["sonhar com", "soñar con", "Sonhei *com* o mar."], ["casar com", "casarse con", "Ela casou *com* um mineiro."], ["falar com", "hablar con", "Falei *com* o médico."], ["concordar com", "estar de acuerdo con", "Concordo *com* você."], ["contar com", "contar con", "Conto *com* a sua ajuda."], ["simpatizar com", "caerle bien a uno", "Simpatizei *com* ela."]],
      fijas: [["com certeza", "seguro, sin duda"], ["com licença", "con permiso"], ["com calma", "con calma"], ["com cuidado", "con cuidado"]],
      ojo: "Al escribir no se junta con el artículo: *com o*, *com a*. Y «ser novio de» es *namorar*, sin *com* en la norma: *ela namora o Rafa*.",
      q: [
        { s: "No sábado eu vou ao cinema ___ Bia.", a: "com a", o: ["com a", "na", "à"], u: 0, why: "Compañía: *com a Bia*, sin juntar." },
        { s: "Vou à praia. Quer ir ___?", a: "comigo", o: ["comigo", "com mim", "com eu"], u: 0, why: "«Conmigo» es una sola palabra: *comigo*." },
        { s: "Vamos comer? Estou ___ muita fome.", a: "com", o: ["com", "de", "em"], u: 1, why: "«Tener hambre» = *estar com fome*." },
        { s: "Um café ___ leite, por favor.", a: "com", o: ["com", "em", "por"], u: 2, why: "Lo que lleva: *café com leite*." },
        { s: "Eu abro a porta ___ chave da Ana.", a: "com a", o: ["com a", "na", "para a"], u: 3, why: "El instrumento: *com a chave*." },
        { s: "Ontem eu sonhei ___ você.", a: "com", o: ["com", "de", "em"], u: 4, why: "*sonhar com*, como «soñar con»." }
      ] },

    { p: "sem", week: 6, es: "sin",
      idea: "Lo que falta: es lo contrario de *com*.",
      caso: "",
      junta: [],
      usos: [
        { t: "Lo que no hay", con: "un sustantivo, muchas veces sin artículo", cuando: "Para lo que falta o no querés.", week: 6,
          ex: [["um café *sem* açúcar", "un café sin azúcar"], ["Estou *sem* dinheiro.", "No tengo plata."]] },
        { t: "Sin hacer algo", con: "un verbo en infinitivo", cuando: "Si la persona es la misma en las dos partes.", week: 24,
          ex: [["Ele saiu *sem* dizer nada.", "Se fue sin decir nada."], ["Não dá para entender o jogo *sem* conhecer as regras.", "No se puede entender el juego sin conocer las reglas."]] },
        { t: "Sin que otro haga algo", con: "*sem que* + subjuntivo", cuando: "Si cambia la persona.", week: 24,
          ex: [["Ele sai *sem* que ninguém perceba.", "Sale sin que nadie se dé cuenta."], ["Ela ajuda *sem* que a gente peça.", "Ayuda sin que se lo pidamos."]] }
      ],
      verbos: [["ficar sem", "quedarse sin", "Fiquei *sem* luz ontem."], ["estar sem", "no tener", "Estou *sem* tempo."]],
      fijas: [["sem querer", "sin querer"], ["sem dúvida", "sin duda"], ["sem falta", "sin falta"], ["sem parar", "sin parar"], ["sem graça", "sin gracia; incómodo"]],
      ojo: "Nunca se junta: *sem o*, *sem a*. Y «no tengo plata» suena más natural con *estou sem dinheiro* que con *não tenho dinheiro*, aunque las dos valen.",
      q: [
        { s: "Não gosto de coisas doces: um café ___ açúcar, por favor.", a: "sem", o: ["sem", "com", "de"], u: 0, why: "No lo querés dulce: *sem açúcar*." },
        { s: "Hoje não posso pagar o almoço: estou ___ dinheiro.", a: "sem", o: ["sem", "com", "em"], u: 0, why: "No tenés plata: *estar sem dinheiro*." },
        { s: "Ele ficou quieto e foi embora ___ dizer nada.", a: "sem", o: ["sem", "por", "em"], u: 1, why: "No dijo nada: *sem dizer*." },
        { s: "Não dá para entender o Brasil ___ conhecer a história dele.", a: "sem", o: ["sem", "por", "em"], u: 1, why: "Si falta eso, no se entiende: *sem conhecer*." },
        { s: "Ela sempre sai ___ que a gente perceba.", a: "sem", o: ["sem", "por", "em"], u: 2, why: "Cambia la persona: *sem que* + subjuntivo." },
        { s: "A Bia lava a louça ___ que ninguém peça.", a: "sem", o: ["sem", "por", "em"], u: 2, why: "Nadie se lo pide: *sem que ninguém peça*." }
      ] },

    { p: "até", vin: "p-hasta", week: 9, es: "hasta, incluso",
      idea: "El límite: el último lugar, el último momento o lo último que esperabas.",
      caso: "",
      junta: [],
      usos: [
        { t: "Hasta dónde", con: "un lugar, con su artículo", cuando: "Para el final de un recorrido.", week: 9,
          ex: [["Vou a pé *até* a praia.", "Voy a pie hasta la playa."], ["O metrô vai *até* a Tijuca.", "El subte va hasta Tijuca."]] },
        { t: "Hasta cuándo", con: "horas, fechas, despedidas", cuando: "Para el final de un período y para decir «hasta…».", week: 9,
          ex: [["O bar fica aberto *até* meia-noite.", "El bar está abierto hasta medianoche."], ["*Até* amanhã!", "¡Hasta mañana!"], ["Fico aqui *até* domingo.", "Me quedo acá hasta el domingo."]] },
        { t: "Incluso", con: "alguien o algo inesperado", cuando: "Para lo que sorprende: va delante de eso.", week: 34,
          ex: [["*Até* o juiz riu.", "Hasta el juez se rio."], ["Todo mundo dançou, *até* o meu avô.", "Bailaron todos, hasta mi abuelo."]] }
      ],
      verbos: [["ir até", "ir hasta", "Vou *até* a esquina."], ["esperar até", "esperar hasta", "Espero *até* as dez."]],
      fijas: [["até logo", "hasta luego"], ["até agora", "hasta ahora"], ["até que", "hasta que (con subjuntivo si es futuro)"], ["até mesmo", "incluso"]],
      ojo: "En Brasil va directo: *até o centro*, *até a praia*; *até ao centro* es de Portugal. Ante femenino también se acepta la crase: *até à praia*, *até às dez*.",
      q: [
        { s: "Não tem ônibus: vou a pé ___ praia.", a: "até a", o: ["até a", "da", "com a"], u: 0, why: "El final del recorrido: *até a praia*." },
        { s: "O metrô vai de Botafogo ___ Tijuca.", a: "até a", o: ["até a", "na", "desde a"], u: 0, why: "De un lugar hasta otro: *de… até…*." },
        { s: "Tchau, ___ amanhã!", a: "até", o: ["até", "a", "em"], u: 1, why: "Despedida: *até amanhã*." },
        { s: "Hoje a livraria fica aberta ___ meia-noite e depois fecha.", a: "até", o: ["até", "em", "por"], u: 1, why: "El final del horario: *até meia-noite*." },
        { s: "Foi muito engraçado: ___ o juiz riu.", a: "até", o: ["até", "desde", "para"], u: 2, why: "Incluso el juez, que no se ríe nunca: *até*." },
        { s: "Todo mundo dançou, ___ meu avô, que nunca dança!", a: "até o", o: ["até o", "desde o", "pelo"], u: 2, why: "Lo inesperado: *até o meu avô*." }
      ] },

    { p: "sobre", vin: "p-sobre", week: 15, es: "sobre, acerca de",
      idea: "Algo que está por encima de otra cosa, o que la toma como tema.",
      caso: "",
      junta: [],
      usos: [
        { t: "De qué se habla", con: "*falar*, *ler*, *escrever*; un libro, una película, una charla", cuando: "Para el tema.", week: 15,
          ex: [["um livro *sobre* a escravidão", "un libro sobre la esclavitud"], ["Vamos falar *sobre* o projeto.", "Hablemos del proyecto."]] },
        { t: "Encima de", con: "una superficie, o algo que pasa por arriba", cuando: "Sobre todo al escribir. En la charla: *em cima de*, o *em* a secas.", week: 15,
          ex: [["Os papéis estão *sobre* a mesa.", "Los papeles están sobre la mesa."], ["O avião voa *sobre* a cidade.", "El avión vuela sobre la ciudad."]] },
        { t: "En qué influye, a qué se aplica", con: "influencia, poder, impuestos", cuando: "Para un efecto o un peso que cae sobre algo.", week: 40,
          ex: [["A televisão tem muita influência *sobre* a língua.", "La tele tiene mucha influencia sobre la lengua."], ["o imposto *sobre* a renda", "el impuesto a las ganancias"]] }
      ],
      verbos: [["falar sobre", "hablar de, sobre", "Falamos *sobre* futebol."], ["escrever sobre", "escribir sobre", "Ela escreve *sobre* política."], ["refletir sobre", "reflexionar sobre", "O texto reflete *sobre* a cidade."]],
      fijas: [["sobre isso", "sobre eso"], ["sobretudo", "sobre todo"]],
      ojo: "«A eso de las ocho» es *por volta das oito*, no «sobre as oito», y «llamar la atención sobre algo» se dice más *chamar a atenção para*. Nunca se junta: *sobre o*, *sobre a*.",
      q: [
        { s: "Estou lendo um livro ___ escravidão no Brasil.", a: "sobre a", o: ["sobre a", "na", "para a"], u: 0, why: "El tema del libro: *sobre*." },
        { s: "Na reunião, vamos falar ___ projeto novo.", a: "sobre o", o: ["sobre o", "no", "ao"], u: 0, why: "El tema de la charla: *falar sobre*." },
        { s: "O avião voa ___ a cidade antes de descer.", a: "sobre", o: ["sobre", "contra", "sem"], u: 1, why: "Por encima, sin tocarla: *sobre a cidade*." },
        { s: "Os papéis estão ___ mesa do diretor.", a: "sobre a", o: ["sobre a", "da", "pela"], u: 1, why: "Apoyados encima: *sobre a mesa*." },
        { s: "As novelas têm muita influência ___ jeito de falar.", a: "sobre o", o: ["sobre o", "do", "pelo"], u: 2, why: "Sobre qué influyen: *influência sobre*." },
        { s: "O governo aumentou o imposto ___ carros importados.", a: "sobre os", o: ["sobre os", "contra os", "pelos"], u: 2, why: "A qué se aplica: *imposto sobre*." }
      ] },

    { p: "entre", vin: "p-entre", week: 7, es: "entre",
      idea: "En el medio: de dos lugares, de dos horas, de dos opciones, de un grupo.",
      caso: "",
      junta: [],
      usos: [
        { t: "En medio de dos puntos", con: "dos lugares o dos horas, unidos por *e*", cuando: "Para ubicar algo entre un límite y otro.", week: 7,
          ex: [["O bar fica *entre* o banco e a farmácia.", "El bar está entre el banco y la farmacia."], ["Almoço *entre* o meio-dia e a uma.", "Almuerzo entre las doce y la una."]] },
        { t: "Entre dos que se comparan o comparten", con: "diferencias, relaciones, elecciones, secretos", cuando: "Para lo que une o separa a dos.", week: 10,
          ex: [["Qual é a diferença *entre* o Rio e São Paulo?", "¿Cuál es la diferencia entre Río y San Pablo?"], ["É um segredo *entre* nós.", "Es un secreto entre nosotros."]] },
        { t: "Dentro de un grupo", con: "un plural", cuando: "Para lo que pasa o se destaca en un conjunto.", week: 10,
          ex: [["Ela é famosa *entre* os jovens.", "Es famosa entre los jóvenes."], ["*Entre* as praias do Rio, prefiro o Leblon.", "De las playas de Río, prefiero Leblon."]] }
      ],
      verbos: [["escolher entre", "elegir entre", "Escolho *entre* praia e montanha."], ["dividir entre", "repartir entre", "Dividimos a conta *entre* nós."]],
      fijas: [["entre outros", "entre otros"], ["entre aspas", "entre comillas"], ["entre amigos", "entre amigos"]],
      ojo: "La norma pide *mim*: *entre mim e você*; al hablar se oye *entre eu e você*. Y *entretanto* no es «mientras tanto»: es «sin embargo».",
      q: [
        { s: "O bar fica ___ banco e a farmácia.", a: "entre o", o: ["entre o", "no", "com o"], u: 0, why: "En medio de dos lugares: *entre… e…*." },
        { s: "Eu almoço ___ meio-dia e a uma.", a: "entre o", o: ["entre o", "no", "do"], u: 0, why: "Entre dos horas: *entre… e…*." },
        { s: "Não conte para ninguém: é um segredo ___ nós dois.", a: "entre", o: ["entre", "em", "por"], u: 1, why: "Lo comparten dos: *entre nós*." },
        { s: "Qual é a diferença ___ Rio e São Paulo?", a: "entre o", o: ["entre o", "pelo", "com o"], u: 1, why: "Se comparan dos: *diferença entre… e…*." },
        { s: "Essa cantora é muito famosa ___ jovens.", a: "entre os", o: ["entre os", "nos", "aos"], u: 2, why: "Dentro de un grupo: *entre os jovens*." },
        { s: "___ praias do Rio, qual você prefere?", a: "Entre as", o: ["Entre as", "Com as", "Às"], u: 2, why: "Una dentro de un conjunto: *entre as praias*." }
      ] },

    { p: "desde", week: 9, es: "desde (un momento)",
      idea: "El punto de arranque de algo que sigue.",
      caso: "",
      junta: [],
      usos: [
        { t: "Desde cuándo", con: "una fecha, una hora, un momento", cuando: "Para algo que empezó ahí y todavía dura.", week: 9,
          ex: [["Moro aqui *desde* 2015.", "Vivo acá desde 2015."], ["Chove *desde* ontem.", "Llueve desde ayer."], ["Estou aqui *desde* as sete.", "Estoy acá desde las siete."]] },
        { t: "Desde que pasó algo", con: "*desde que* + indicativo", cuando: "Para el tiempo, con un hecho real.", week: 24,
          ex: [["*Desde* que cheguei, chove.", "Desde que llegué, llueve."], ["Ela está feliz *desde* que mora no Rio.", "Está feliz desde que vive en Río."]] },
        { t: "Con tal de que", con: "*desde que* + subjuntivo", cuando: "Para poner una condición.", week: 24,
          ex: [["Pode sair, *desde* que volte cedo.", "Podés salir, con tal de que vuelvas temprano."], ["Eu ajudo, *desde* que você também trabalhe.", "Ayudo, siempre que vos también trabajes."]] }
      ],
      verbos: [],
      fijas: [["desde então", "desde entonces"], ["desde sempre", "desde siempre"], ["desde já", "desde ya"], ["desde criança", "desde chico"]],
      ojo: "«Desde hace dos años» es *há dois anos*, sin *desde*. Y para salir de un lugar va *de*: *venho de Rosário*, *vejo o mar da janela*. No se junta: *desde o*, *desde a*.",
      q: [
        { s: "Moro no Rio ___ 2015.", a: "desde", o: ["desde", "há", "para"], u: 0, why: "Una fecha de arranque: *desde 2015*. *Há* va con una cantidad: *há dois anos*." },
        { s: "Não como nada ___ ontem à noite.", a: "desde", o: ["desde", "há", "em"], u: 0, why: "El momento en que empezó: *desde ontem*." },
        { s: "___ que cheguei ao Brasil, falo português todo dia.", a: "Desde", o: ["Desde", "Até", "Há"], u: 1, why: "El momento de arranque: *desde que cheguei*." },
        { s: "Ela está mais feliz ___ que mora perto do mar.", a: "desde", o: ["desde", "até", "há"], u: 1, why: "Empezó cuando se mudó: *desde que mora*." },
        { s: "Pode usar o meu carro, ___ que volte cedo.", a: "desde", o: ["desde", "sobre", "entre"], u: 2, why: "Una condición, con subjuntivo: *desde que volte*." },
        { s: "Eu faço o jantar, ___ que você lave a louça.", a: "desde", o: ["desde", "entre", "sobre"], u: 2, why: "Con tal de que laves: *desde que você lave*." }
      ] },

    { p: "depois de", week: 9, es: "después de, tras",
      idea: "Lo que viene más tarde que otra cosa. En lo escrito, también *após*.",
      caso: "",
      junta: [["o", "depois do"], ["a", "depois da"], ["os", "depois dos"], ["as", "depois das"]],
      usos: [
        { t: "Después de un hecho o una hora", con: "un sustantivo; el *de* se funde con el artículo", cuando: "Para ordenar en el tiempo.", week: 9,
          ex: [["*Depois do* almoço, vamos à praia.", "Después del almuerzo vamos a la playa."], ["Chego *depois das* dez.", "Llego después de las diez."]] },
        { t: "Después de hacer algo", con: "un verbo en infinitivo", cuando: "Si la persona es la misma. El *de* no se cae.", week: 9,
          ex: [["*Depois de* trabalhar, vou para casa.", "Después de trabajar me voy a casa."], ["Leio um pouco *depois de* jantar.", "Leo un poco después de cenar."]] },
        { t: "*Após*, en lo escrito", con: "un sustantivo o un infinitivo, sin *de*", cuando: "En diarios, informes y avisos.", week: 42,
          ex: [["*Após* a votação, os senadores saíram.", "Tras la votación, los senadores se fueron."], ["O museu reabriu *após* dois anos.", "El museo reabrió después de dos años."]] }
      ],
      verbos: [],
      fijas: [["depois de amanhã", "pasado mañana"], ["depois disso", "después de eso"], ["depois que", "después de que"], ["dia após dia", "día tras día"], ["um depois do outro", "uno después del otro"]],
      ojo: "«Después de que» es *depois que*, sin *de*: *depois que ele chegou*. Y *após* va sin *de*: nunca «após de».",
      q: [
        { s: "Vamos à praia ___ almoço?", a: "depois do", o: ["depois do", "depois o", "depois de o"], u: 0, why: "*depois de + o almoço* = *depois do almoço*." },
        { s: "Eu só chego em casa ___ dez.", a: "depois das", o: ["depois das", "depois as", "depois às"], u: 0, why: "*depois de + as dez* = *depois das dez*." },
        { s: "___ trabalhar, eu vou para casa.", a: "Depois de", o: ["Depois de", "Depois", "Depois a"], u: 1, why: "Ante un verbo, *depois de*: el *de* no se cae." },
        { s: "A minha avó lê o jornal ___ jantar.", a: "depois de", o: ["depois de", "depois", "após de"], u: 1, why: "*depois de* + verbo. *Após* iría sin *de*." },
        { s: "___ a votação, os senadores saíram sem falar.", a: "Após", o: ["Após", "Após de", "Depois"], u: 2, why: "*Após* va directo: *após a votação*. *Depois* pediría *da*." },
        { s: "O hospital reabriu ___ dois anos de obras.", a: "após", o: ["após", "após de", "depois"], u: 2, why: "*Após* + sustantivo, sin *de*." }
      ] },

    { p: "antes de", week: 9, es: "antes de",
      idea: "Lo que viene más temprano que otra cosa.",
      caso: "",
      junta: [["o", "antes do"], ["a", "antes da"], ["os", "antes dos"], ["as", "antes das"]],
      usos: [
        { t: "Antes de un hecho o una hora", con: "un sustantivo; el *de* se funde con el artículo", cuando: "Para ordenar en el tiempo.", week: 9,
          ex: [["Chego *antes das* oito.", "Llego antes de las ocho."], ["Vou ao banco *antes do* almoço.", "Voy al banco antes del almuerzo."]] },
        { t: "Antes de hacer algo", con: "un verbo en infinitivo", cuando: "Si la persona es la misma.", week: 9,
          ex: [["Leio *antes de* dormir.", "Leo antes de dormir."], ["Penso muito *antes de* responder.", "Pienso mucho antes de contestar."]] },
        { t: "Antes de que pase algo", con: "*antes que* + subjuntivo, sin *de*", cuando: "Si cambia la persona o el sujeto.", week: 24,
          ex: [["Vamos embora *antes que* chova.", "Vámonos antes de que llueva."], ["Fale com ela *antes que* seja tarde.", "Hablá con ella antes de que sea tarde."]] }
      ],
      verbos: [],
      fijas: [["antes de tudo", "antes que nada"], ["antes de mais nada", "antes que nada"], ["antes disso", "antes de eso"], ["o quanto antes", "cuanto antes"]],
      ojo: "Se da vuelta con el castellano: «antes de que llueva» es *antes que chova*, sin *de*.",
      q: [
        { s: "Todo dia eu chego em casa ___ oito.", a: "antes das", o: ["antes das", "antes as", "antes às"], u: 0, why: "*antes de + as oito* = *antes das oito*." },
        { s: "Preciso ir ao banco ___ almoço.", a: "antes do", o: ["antes do", "antes o", "antes ao"], u: 0, why: "*antes de + o almoço* = *antes do almoço*." },
        { s: "Eu sempre leio um pouco ___ dormir.", a: "antes de", o: ["antes de", "antes", "antes a"], u: 1, why: "Ante un verbo: *antes de dormir*." },
        { s: "Ela pensa muito ___ responder.", a: "antes de", o: ["antes de", "antes", "antes que"], u: 1, why: "La misma persona piensa y contesta: *antes de* + infinitivo." },
        { s: "Vamos embora ___ chova.", a: "antes que", o: ["antes que", "antes", "antes de"], u: 2, why: "Con subjuntivo, *antes que*, sin *de*." },
        { s: "Fale com o seu pai ___ seja tarde.", a: "antes que", o: ["antes que", "antes", "antes de"], u: 2, why: "«Antes de que sea» = *antes que seja*." }
      ] },

    { p: "apesar de", week: 24, es: "a pesar de",
      idea: "Algo en contra que no alcanza para frenar lo otro.",
      caso: "",
      junta: [["o", "apesar do"], ["a", "apesar da"], ["os", "apesar dos"], ["as", "apesar das"], ["isso", "apesar disso"]],
      usos: [
        { t: "A pesar de algo", con: "un sustantivo; el *de* se funde con el artículo", cuando: "Para un obstáculo que no frenó nada.", week: 24,
          ex: [["*Apesar da* chuva, o bloco saiu.", "A pesar de la lluvia, la comparsa salió."], ["Foi ótimo, *apesar do* calor.", "Estuvo buenísimo, a pesar del calor."]] },
        { t: "A pesar de hacer o ser algo", con: "un verbo en infinitivo", cuando: "Donde *embora* pediría subjuntivo (*embora seja caro*).", week: 34,
          ex: [["*Apesar de* ser caro, vale a pena.", "Aunque es caro, vale la pena."], ["Fui trabalhar *apesar de* estar doente.", "Fui a trabajar aunque estaba enfermo."]] },
        { t: "A pesar de eso", con: "*isso*, para retomar toda la frase anterior", cuando: "Para unir dos ideas que chocan.", week: 34,
          ex: [["Choveu muito; *apesar disso*, a festa foi linda.", "Llovió mucho; a pesar de eso, la fiesta fue hermosa."], ["Ele é rico e, *apesar disso*, anda de ônibus.", "Es rico y, a pesar de eso, viaja en colectivo."]] }
      ],
      verbos: [],
      fijas: [["apesar de tudo", "a pesar de todo"], ["apesar dos pesares", "pese a todo"]],
      ojo: "*Embora* nunca va con infinitivo: *apesar de ser caro* o *embora seja caro*. Y si el infinitivo tiene sujeto propio, al escribir no se junta: *apesar de o time perder*.",
      q: [
        { s: "___ chuva, o bloco saiu na hora.", a: "Apesar da", o: ["Apesar da", "Apesar a", "Apesar que"], u: 0, why: "*apesar de + a chuva* = *apesar da chuva*." },
        { s: "O show foi ótimo, ___ calor.", a: "apesar do", o: ["apesar do", "apesar o", "embora"], u: 0, why: "*apesar de + o calor* = *apesar do calor*. *Embora* pide un verbo." },
        { s: "___ ser caro, o restaurante está sempre cheio.", a: "Apesar de", o: ["Apesar de", "Apesar", "Embora"], u: 1, why: "Con infinitivo, *apesar de*. *Embora* iría con *seja*." },
        { s: "Ela foi trabalhar ___ estar doente.", a: "apesar de", o: ["apesar de", "embora", "mesmo que"], u: 1, why: "*estar* es infinitivo: *apesar de estar*." },
        { s: "Choveu muito e acabou a luz; ___, a festa foi linda.", a: "apesar disso", o: ["apesar disso", "apesar isso", "por isso"], u: 2, why: "Las dos ideas chocan: *apesar de + isso* = *apesar disso*." },
        { s: "Ele é rico e, ___, só anda de ônibus.", a: "apesar disso", o: ["apesar disso", "apesar isso", "por isso"], u: 2, why: "No es la consecuencia de ser rico, es lo inesperado: *apesar disso*." }
      ] },

    { p: "sob", vin: "p-debajo", week: 40, es: "bajo, debajo de",
      idea: "Con algo por encima: un techo, una presión, una autoridad. Es de la lengua escrita.",
      caso: "",
      junta: [],
      usos: [
        { t: "Bajo un control, un poder, una presión", con: "*pressão*, *controle*, *governo*, *ditadura*", cuando: "Para la situación que pesa sobre alguien.", week: 40,
          ex: [["Ela trabalha bem *sob* pressão.", "Trabaja bien bajo presión."], ["O país viveu vinte e um anos *sob* uma ditadura.", "El país vivió veintiún años bajo una dictadura."]] },
        { t: "Debajo de algo", con: "el sol, la lluvia, un techo, las estrellas", cuando: "Al escribir. En la charla: *embaixo de*.", week: 40,
          ex: [["Andamos horas *sob* o sol.", "Caminamos horas bajo el sol."], ["Dormimos *sob* as estrelas.", "Dormimos bajo las estrellas."]] },
        { t: "Desde qué mirada", con: "*ponto de vista*, *aspecto*", cuando: "Para decir cómo se analiza algo.", week: 47,
          ex: [["*Sob* esse ponto de vista, ela tem razão.", "Desde ese punto de vista, tiene razón."], ["*Sob* vários aspectos, a cidade melhorou.", "En varios aspectos, la ciudad mejoró."]] }
      ],
      verbos: [],
      fijas: [["sob medida", "a medida"], ["sob controle", "bajo control"], ["sob pressão", "bajo presión"], ["sob pena de", "so pena de"], ["sob encomenda", "por encargo"]],
      ojo: "Se parecen y son lo contrario: *sob* es debajo y *sobre*, encima. Y nunca se junta: *sob o*, *sob a*.",
      q: [
        { s: "Calma: os bombeiros dizem que o fogo já está ___ controle.", a: "sob", o: ["sob", "sobre", "entre"], u: 0, why: "«Bajo control» = *sob controle*." },
        { s: "Entre 1964 e 1985, o Brasil viveu ___ uma ditadura militar.", a: "sob", o: ["sob", "sobre", "entre"], u: 0, why: "El poder pesa desde arriba: *sob uma ditadura*." },
        { s: "Andamos três horas ___ um sol de quarenta graus.", a: "sob", o: ["sob", "sobre", "entre"], u: 1, why: "El sol está arriba y la gente, abajo: *sob o sol*." },
        { s: "Sem barraca nem hotel, dormimos ___ as estrelas.", a: "sob", o: ["sob", "sobre", "contra"], u: 1, why: "Las estrellas están arriba: *sob as estrelas*." },
        { s: "___ esse ponto de vista, o plano é bom.", a: "Sob", o: ["Sob", "Sobre", "Entre"], u: 2, why: "«Desde ese punto de vista» = *sob esse ponto de vista*." },
        { s: "___ vários aspectos, a vida no bairro melhorou.", a: "Sob", o: ["Sob", "Sobre", "Contra"], u: 2, why: "«En varios aspectos» = *sob vários aspectos*." }
      ] },

    { p: "segundo, conforme", week: 43, es: "según",
      idea: "Lo que se dice o se hace siguiendo a otro: una fuente, un acuerdo, una regla.",
      caso: "",
      junta: [],
      usos: [
        { t: "Quién lo dice", con: "*segundo* + una persona, un diario, un estudio", cuando: "Para citar la fuente. También *de acordo com*.", week: 48,
          ex: [["*Segundo* o IBGE, a cidade cresceu.", "Según el IBGE, la ciudad creció."], ["*Segundo* ela, o filme é ótimo.", "Según ella, la película es buenísima."]] },
        { t: "Como se acordó o se manda", con: "*conforme* + *combinado*, la ley, un contrato", cuando: "En mails formales y documentos.", week: 43,
          ex: [["*Conforme* combinado, envio o texto.", "Según lo acordado, envío el texto."], ["Tudo foi feito *conforme* o contrato.", "Se hizo todo según el contrato."]] },
        { t: "A medida que", con: "*conforme* + un verbo", cuando: "Para dos cosas que avanzan a la par.", week: 48,
          ex: [["*Conforme* o tempo passa, a gente aprende.", "A medida que pasa el tiempo, uno aprende."], ["A rua ia ficando vazia *conforme* a noite avançava.", "La calle se iba vaciando a medida que avanzaba la noche."]] }
      ],
      verbos: [],
      fijas: [["conforme combinado", "según lo acordado"], ["de acordo com", "de acuerdo con, según"], ["conforme o caso", "según el caso"]],
      ojo: "Va directo, sin *de*: *segundo ele*, no «segundo dele». Y *segundo* también es «segundo»: *o segundo andar*.",
      q: [
        { s: "___ o IBGE, o Brasil tem mais de duzentos milhões de habitantes.", a: "Segundo", o: ["Segundo", "Segundo de", "Sobre"], u: 0, why: "La fuente del dato: *segundo o IBGE*, sin *de*." },
        { s: "Não li o livro, mas, ___ ela, é ótimo.", a: "segundo", o: ["segundo", "segundo de", "sobre"], u: 0, why: "Es la opinión de ella: *segundo ela*." },
        { s: "Prezada Ana, ___ combinado, envio o relatório em anexo.", a: "conforme", o: ["conforme", "sobre", "entre"], u: 1, why: "«Según lo acordado» = *conforme combinado*." },
        { s: "A obra foi feita ___ o contrato: a empresa cumpriu tudo.", a: "conforme", o: ["conforme", "contra", "entre"], u: 1, why: "Se respetó lo firmado: *conforme o contrato*." },
        { s: "___ o tempo passa, a gente aprende a esperar.", a: "Conforme", o: ["Conforme", "Sobre", "Desde"], u: 2, why: "Dos cosas a la par: *conforme o tempo passa*." },
        { s: "A rua ia ficando mais vazia ___ a noite avançava.", a: "conforme", o: ["conforme", "sobre", "durante"], u: 2, why: "A medida que avanzaba: *conforme* + verbo." }
      ] }
  ] };
})(typeof window !== "undefined" ? window : globalThis);
