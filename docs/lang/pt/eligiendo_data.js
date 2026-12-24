/*
 * Leer eligiendo, en portugués: los lugares de cada lectura donde se elige la
 * forma (js/eligiendo.js).  Es la gramática de la semana de la lectura, donde
 * la oración a la vista decide.
 *
 *   id de la lectura: [["trozo copiado del texto con la *forma*", "la que compite", "por qué, en una línea"], …]
 */
(function (root) {
  "use strict";
  root.ELIGIENDO_DATA = {
    "w-01": [
      ["*Sou* argentina, de Buenos Aires", "Estou", "De dónde es una persona va con *ser*: *sou argentina, sou de Buenos Aires*."],
      ["Agora *estou* no Rio", "sou", "Dónde está una persona va con *estar*: *estou no Rio*."],
      ["O Tom *é* preto", "está", "El color de un gato es suyo, no un estado de hoy: *ser*."],
      ["Hoje *é* sábado", "está", "El día de la semana va con *ser*: *hoje é sábado*."],
      ["A Bia e eu *estamos* na praia", "somos", "Dónde están dos personas: *estar*. *Somos* diría quiénes son."],
      ["mas eu *estou* em casa", "sou", "*Em casa* dice dónde o cómo se siente: *estar em casa*."]
    ],
    "i-01": [
      ["Fernando Pessoa *é* um poeta português", "está", "Decir quién es alguien va con *ser*: *é um poeta*."],
      ["e o mundo *está* bem assim", "é", "*Bem* va con *estar*: *está bem*. Con *ser* iría *bom*."],
      ["Ricardo Reis *é* médico", "está", "La profesión va con *ser*: *é médico*, sin *um*."],
      ["Os três não *são* pessoas reais", "somos", "Se habla de *os três*, ellos: *são*. *Somos* es «nosotros»."],
      ["Um heterônimo não *é* um nome falso", "está", "Decir qué es una cosa: *ser*."],
      ["*Somos* uma pessoa ou muitas", "São", "Viene de *E nós?*: la persona es *nós*, *somos*."]
    ],
    "w-02": [
      ["A sala *tem* um sofá", "há", "Hay sujeto, *a sala*: va *ter*. *Há* quiere decir «hay» y no lleva sujeto."],
      ["*Há* também muitos livros", "Têm", "«Hay» no tiene plural: *há muitos livros*. *Têm* es «ellos tienen»."],
      ["Há *pães*, limões", "pões", "*Pão* hace como «panes»: *pães*. El *-ões* es de *limões*; *pões* es «ponés»."],
      ["*O* leite é para o café", "A", "*Leite* es masculino en portugués: *o leite*, al revés que «la leche»."],
      ["a gente vê *uma* árvore grande", "um", "*Árvore* es femenino: *uma árvore*, al revés que «un árbol»."],
      ["E os animais? *Há* só um", "Está", "«Hay uno solo»: *há*. *Está* ubica algo que ya se nombró."]
    ],
    "i-02": [
      ["o Brasil tem três *capitais*", "capital", "Son tres: la *-l* pasa a *-is*, *capital → capitais*."],
      ["é o retrato de *uma* época", "um", "*Época* es femenino, aunque venga detrás de *o retrato*."],
      ["do açúcar, dos *portos*", "portas", "*Dos* pide masculino: *porto*, puerto. *Porta* es puerta."],
      ["uma das grandes *portas* de entrada", "portos", "*Uma* pide femenino, y por ahí se entra: *porta*, puerta."],
      ["e dos *primeiros* presidentes", "primeiras", "*Dos presidentes*: masculino plural, *primeiros*."],
      ["É *o* sonho de uma nação", "a", "*Sonho* es masculino. La femenina es *nação*, que viene después."]
    ],
    "w-03": [
      ["*Na* esquina tem uma padaria", "À", "Dónde está algo: *em* + *a* = *na*. *À* es *a* + *a*, «a la»."],
      ["Ao lado *da* padaria há uma farmácia", "à", "«Al lado de» = *ao lado de*, y *de* + *a* = *da*."],
      ["*No* boteco estão sempre os vizinhos", "Ao", "«En el» = *no* (*em* + *o*): *estar no boteco*. *Ao* es «al»."],
      ["*Pela* janela do meu quarto vejo", "Para a", "Se mira a través de la ventana: *por* + *a* = *pela*."],
      ["*Aos* domingos, a rua é das crianças", "Os", "«Los domingos» lleva *a*: *aos domingos*. *Os domingos* solo sería el sujeto."],
      ["há música *nos* bares da rua", "aos", "Dónde hay música: *em* + *os* = *nos*. *Aos* es «a los»."]
    ],
    "i-03": [
      ["o pânico está *nas* ruas", "das", "Dónde está el pánico: *em* + *as* = *nas*. *Das* es «de las»."],
      ["a capital *de* um império", "do", "*Um* ya es el artículo: *de um império*. *Do* es *de* + *o*."],
      ["está *no* centro da reconstrução", "do", "Dónde está: *em* + *o centro* = *no centro*."],
      ["*Na* Europa, o terremoto", "À", "Dónde pasa: *em* + *a Europa* = *na*. *À* es «a la»."],
      ["por que a dor *dos* inocentes", "nos", "De quién es el dolor: *de* + *os* = *dos*. *Nos* es «en los»."],
      ["está debaixo *das* ruínas", "nas", "«Debajo de» es *debaixo de*: *de* + *as* = *das*."]
    ],
    "w-04": [
      ["Há turistas franceses, ingleses, *alemães*", "alemãs", "Masculino, como *franceses* e *ingleses*: *alemão → alemães*. *Alemãs* es el femenino."],
      ["agora é um *pouco* carioca", "pouca", "*Um pouco* no cambia delante de un adjetivo, aunque se hable de Sofía."],
      ["e é *muito* alegre", "muita", "Delante de un adjetivo, *muito* es «muy» y no cambia: *muito alegre*."],
      ["há uma família *portuguesa*", "português", "*Família* es femenino: *-ês → -esa*, *portuguesa*."],
      ["tem um chapéu *amarelo* enorme", "amarela", "Lo amarillo es *o chapéu*, no la madre: masculino."]
    ],
    "i-04": [
      ["O país está *cansado*", "cansada", "Concuerda con *o país*, masculino."],
      ["os jovens *portugueses* estão longe", "portuguesas", "*Os jovens*: masculino plural, *português → portugueses*."],
      ["numa guerra *longa* e inútil", "longo", "*Guerra* es femenino: *numa guerra longa*."],
      ["é o sinal *secreto*", "secreta", "Lo secreto es *o sinal*, no *uma canção*."],
      ["oficiais jovens e *cansados* da guerra", "cansada", "Los cansados son *oficiais*, plural. *Da guerra* solo dice de qué."],
      ["na rua com flores: cravos *vermelhos*", "vermelhas", "Lo rojo son *os cravos*, masculino. *Flores* es femenino en portugués."],
      ["A revolução é quase *pacífica*", "pacífico", "Los sustantivos en *-ção* son femeninos: *a revolução pacífica*."]
    ],
    "w-05": [
      ["É designer e *desenha* logotipos", "desenho", "Se habla de Sofía: *ela desenha*. *Desenho* es «yo dibujo», o «el dibujo»."],
      ["Depois, *bebe* um café forte", "beba", "*Beber* es de *-er*: *ela bebe*. La *-a* es de los verbos en *-ar*: *ela acorda*."],
      ["A Bia não trabalha *em* casa", "na", "La casa de uno va sin artículo: *em casa*, como en castellano."],
      ["a Bia *escreve* tudo num caderno", "escreva", "*Escrever* es de *-er*: *ela escreve*, con *-e*."],
      ["elas cozinham, *comem* na varanda", "comam", "*Comer* es de *-er*: *comem*. El *-am* es de los verbos en *-ar*, como *cozinham*."]
    ],
    "i-05": [
      ["Portugal *cobra* um imposto", "cobre", "*Cobrar* es de *-ar*: *ele cobra*. *Cobre* es de *cobrir*, «tapa»."],
      ["Um grupo de poetas, padres e oficiais *decide*", "decidem", "El que decide es *um grupo*: singular, aunque adentro sean muchos."],
      ["que também *trabalha* como dentista", "trabalho", "*Ele trabalha*. *Trabalho* es «yo trabajo», o «el trabajo»."],
      ["em troca, *recebe* o perdão", "recebo", "Se habla de Joaquim Silvério, él: *recebe*. *Recebo* es «yo»."],
      ["os outros conspiradores *recebem*", "recebe", "*Os conspiradores* son varios: *recebem*."],
      ["*morre* na forca", "morro", "*Ele morre*. *Morro* es «yo muero», o «cerro»."],
      ["e *transforma* o alferes", "transformam", "La que lo transforma es *a república*: singular."]
    ],
    "w-06": [
      ["*põe* a prancha na areia", "pode", "Poner es *pôr*: *ele põe*. *Pode* es de *poder*."],
      ["A Sofía não *sabe* surfar", "conhece", "Saber hacer algo: *saber* + verbo. *Conhecer* va con personas y lugares."],
      ["com a Bia e *traz* um sanduíche", "trás", "Traer es *trazer*: *ela traz*, con *z*. *Trás* (detrás) suena igual."],
      ["e *veem* os surfistas", "vêm", "*Ver*: *eles veem*, con dos *e*. *Vêm* es de *vir* (venir)."],
      ["\"*Posso*, sim!\", diz o João", "Pode", "Le preguntan *você pode?* y João contesta por él: *eu posso*."],
      ["todo mundo *aplaude*", "aplaudem", "*Todo mundo* es singular, aunque sean muchos: *aplaude*."]
    ],
    "i-06": [
      ["Antônio Vieira *diz* nos sermões", "digo", "*Ele diz*. *Digo* es «yo digo»."],
      ["mas ninguém *quer* ouvir", "querem", "*Ninguém* es singular: *ninguém quer*."],
      ["e *faz* uma coisa estranha", "faço", "*Ele faz*. *Faço* es «yo hago»."],
      ["Os homens não *querem* ouvir?", "quer", "*Os homens* es plural: *querem*."],
      ["Todos na igreja *veem* a mensagem", "vêm", "*Ver*: *eles veem*, con dos *e*. *Vêm* es de *vir*, «vienen»."],
      ["Vieira *sabe* que as palavras", "conhece", "Saber un hecho: *saber que*. *Conhecer* va con personas y lugares."],
      ["Fernando Pessoa *dá* a Vieira um título", "dão", "Lo da uno solo: *dá*. *Dão* es «dan»."]
    ],
    "w-07": [
      ["*Às* nove e meia, ela tem", "São", "A qué hora pasa algo: *às nove e meia*. *São nove e meia* dice qué hora es."],
      ["*Na* terça, às duas da tarde", "A", "«El martes» lleva *em*: *em* + *a* = *na terça*."],
      ["a Bia faz trinta e *um* anos", "uma", "*Um / uma* concuerda también dentro del número: *anos* es masculino."],
      ["as *duas* vão a um show", "dois", "Son dos mujeres, Sofía y Bia: *as duas*. *Dois* es masculino."],
      ["o ingresso custa *cento* e vinte reais", "cem", "*Cem* va solo; con algo detrás, *cento*: *cento e vinte*."],
      ["Dez *para* as dez", "menos", "Las diez menos diez = *dez para as dez*: lo que falta *para* la hora."]
    ],
    "i-07": [
      ["Durante mais de *trezentos* anos", "trezentas", "Las centenas concuerdan: *anos* es masculino."],
      ["*Em* 1850, uma lei proíbe", "No", "El año va con *em* solo: *em 1850*."],
      ["Mas centenas de *milhares* de pessoas", "mil", "«Miles de» es *milhares de*. *Mil* cuenta sin *de*: *mil pessoas*."],
      ["*No* domingo, dia 13", "Em", "El día de la semana lleva artículo: *em* + *o domingo* = *no*."],
      ["A lei tem só *dois* artigos", "duas", "*Artigos* es masculino: *dois*. La femenina es *a lei*."],
      ["Cerca de *setecentas* mil pessoas", "setecentos", "Concuerda con *pessoas*: *setecentas mil pessoas*."],
      ["falta o *terceiro*", "três", "Es el que sigue a *o segundo*: ordinal, *terceiro*."]
    ],
    "w-08": [
      ["*Quem* vai?", "Qual", "Se pregunta por personas (*eu, o João e uns amigos*): *quem*. *Qual* elige una cosa."],
      ["*Tem* uma roda de samba", "Está", "«Hay una rueda de samba»: *tem*. *Está* no presenta algo nuevo."],
      ["Como a gente *vai*?", "vamos", "*A gente* es «nosotros», pero con el verbo en singular: *a gente vai*."],
      ["*Por que* não de táxi?", "Porque", "Para preguntar, separado: *por que*. Junto, *porque* es la respuesta."],
      ["*Porque* o metrô é rápido", "Por que", "Es la respuesta: *porque*, junto. Separado, *por que*, pregunta."],
      ["Vou *tomar* um banho", "a tomar", "El futuro con *ir* va sin *a*: *vou tomar*, no como «voy a tomar»."],
      ["Onde *é* o encontro?", "está", "Dónde es un encuentro, una fiesta, una reunión: *ser*."]
    ],
    "i-08": [
      ["trabalhadores estão *aprendendo* a ler", "aprender", "Lo que está pasando: *estar* + gerundio."],
      ["*Como* ele ensina?", "Quando", "La respuesta cuenta los pasos, no la hora: *como*."],
      ["*O que* é um salário justo", "Qual", "Pide una definición: *o que é*. *Qual* elige entre varios."],
      ["também *está* lendo o mundo", "é", "Con el gerundio va *estar*: *está lendo*."],
      ["vai querer *mudar* o mundo", "mudando", "Detrás de *querer*, infinitivo: *querer mudar*."],
      ["O governo vai *levar* o método", "levando", "*Ir* + infinitivo, y sin *a*: *vai levar*."],
      ["Mas em 1964 *chega* um golpe", "chegam", "Llega uno solo, *um golpe*, aunque venga detrás del verbo."]
    ],
    "w-09": [
      ["a Sofía e a Bia vão *a* Niterói", "ao", "*Niterói* va sin artículo: *a Niterói*. *Ao* tiene un *o* de más."],
      ["Pegam o metrô *em* Botafogo", "no", "*Botafogo* va sin artículo: *em Botafogo*. Distinto de *no Rio*."],
      ["vão *a* pé até a Praça XV", "de", "Los transportes van con *de*, pero caminando es *a pé*."],
      ["passam *pela* orla e sobem", "para a", "Por dónde se pasa: *por* + *a* = *pela*. *Para a* sería el destino."],
      ["Voltam *de* ônibus pela ponte", "em", "«En colectivo» = *de ônibus*: el transporte va con *de*."],
      ["a gente *volta* de barca", "voltamos", "*A gente* lleva el verbo en singular: *a gente volta*."]
    ],
    "i-09": [
      ["quatro navios saem *de* Lisboa", "para", "De dónde parten: *sair de*. Van para la India, no para Lisboa."],
      ["e entram *no* oceano", "do", "Entrar en un lugar: *entrar em*, y *em* + *o* = *no*."],
      ["passam *pelo* cabo da Boa Esperança", "para o", "Pasan por ahí y siguen: *por* + *o* = *pelo*."],
      ["pela costa oriental *até* Melinde", "de", "Hasta dónde llegan: *até*. *De* diría de dónde salen."],
      ["os navios chegam *a* Calicute", "de", "Adónde llegan: *chegar a*. *De* diría de dónde vienen."],
      ["sem passar *pelas* mãos", "às", "*Passar por*: *por* + *as* = *pelas*."],
      ["não volta *para* casa", "em", "Adónde vuelven: *voltar para casa*. *Em casa* es donde uno está."]
    ],
    "w-10": [
      ["*Esta* aqui sou eu", "Aquela", "*Aqui* dice que está cerca de quien habla: *esta*. *Aquela* es la que está lejos."],
      ["aquela senhora de chapéu é a mãe *dele*", "dela", "Es la madre de él, *o meu pai*: *dele* concuerda con el dueño, no con *mãe*."],
      ["E *este* rapaz?", "isto", "Con un sustantivo detrás, *este*. *Isto* va solo: *o que é isto?*"],
      ["E *as suas fotos*, Sofía?", "as fotos dela", "Le habla a Sofía: *as suas*, «las tuyas». *Dela* sería de otra mujer."],
      ["*Nesta* estão os meus pais", "Esta", "«En esta están»: *em* + *esta* = *nesta*."]
    ],
    "i-10": [
      ["*sua* família e toda a sua corte", "seu", "Concuerda con *família*, no con el príncipe."],
      ["que invade o *seu* país", "sua", "*País* es masculino: *o seu país*."],
      ["*Naquele* tempo o Brasil", "Neste", "Habla de entonces, no de ahora: *naquele tempo*."],
      ["e *esta* cidade é a capital", "aquela", "*Agora* y *aqui*: lo que está cerca, *esta*."],
      ["Esta terra é *nossa*", "nosso", "Concuerda con *terra*, no con los que hablan."],
      ["e *aquele* filho é o seu", "aquilo", "Con un sustantivo va *aquele*; *aquilo* va solo."]
    ],
    "w-11": [
      ["a Sofía e a Bia *foram* a Paraty", "vão", "*No fim de semana passado*: ya pasó. *Ir* en perfeito: *foram*."],
      ["e *chegaram* de ônibus", "chegarão", "Pasado, como *saíram*: *-aram*. *Chegarão*, con *-ão*, es «llegarán»."],
      ["andaram *pelas* ruas de pedra", "para as", "El recorrido va con *por*: *por* + *as* = *pelas*."],
      ["*comeram* peixe com banana", "comem", "Va con *beberam*, que ya es pasado: *comeram*."],
      ["De tarde, *fizeram* um passeio", "fazem", "*Fazer* en pasado cambia de raíz: *fizeram*. *Fazem* es presente."],
      ["No domingo *choveu* o dia todo", "chove", "Se cuenta algo terminado, como *não ficaram tristes*: *choveu*."]
    ],
    "i-11": [
      ["Getúlio Vargas *governou* o Brasil", "governei", "Se habla de él: *-ou*. *Governei* es «yo goberné»."],
      ["Para os adversários, *foi* só um ditador", "fui", "*Foi* es «él fue». *Fui*, aunque suene a «fue», es «yo fui»."],
      ["os generais *tiraram* Vargas", "tirou", "Fueron los generales: plural, *tiraram*."],
      ["os generais *exigiram* a renúncia", "exigiu", "*Os generais* son varios: *-iram*. *Exigiu* sería uno."],
      ["Vargas *deu* um tiro", "dei", "*Dar*: *eu dei, ele deu*."],
      ["O povo *saiu* às ruas", "saíram", "*O povo* es singular, aunque sea mucha gente: *saiu*."]
    ],
    "w-12": [
      ["*se veste* e vai ao mercado", "veste", "Se viste a sí misma: *se vestir*, con el pronombre delante. *Veste* solo pide qué prenda."],
      ["*ponha* numa panela", "põe", "La receta escrita va con *anote*, *ponha*, *cozinhe*. *Põe* es de la charla."],
      ["e *mexa* sempre, sem parar", "mexe", "Es una orden, como *cozinhe*: *mexer* es de *-er* y cambia a *-a*, *mexa*."],
      ["*Espere* esfriar", "Espera", "Sigue la receta escrita: *-ar* cambia a *-e*, *espere*. *Espera* es de la charla."],
      ["passe manteiga nas mãos, *faça* bolinhas", "faz", "En la receta, como *passe*: el *eu faço* da *faça*. *Faz* es de la charla."],
      ["A Sofía *se diverte*", "diverte", "La que se divierte es ella: *se divertir*. *Diverte* solo es divertir a otro."]
    ],
    "i-12": [
      ["*Imagine* Lisboa em 1871", "Imaginou", "Le habla al lector: imperativo de *você*. *Imaginou* contaría algo que pasó."],
      ["jovens escritores *se* reúne", "nos", "*Um grupo*, tercera persona: *se reúne*. *Nos* es de *nós*."],
      ["Eles *decidiram* falar em público", "decidimos", "*Eles*: *-iram*. *Decidimos* es «nosotros»."],
      ["o governo se *assustou*", "assustaram", "*O governo* es uno: *-ou*."],
      ["a proibição não *calou* o escritor", "calei", "La que no lo calló es *a proibição*: *-ou*. *Calei* es «yo»."],
      ["*Esqueça* os livros de história", "Esqueceu", "Le pide algo al lector: imperativo. *Esqueceu* es «se olvidó»."],
      ["*Leia* Eça", "Leio", "Otro pedido: *leia*. *Leio* es «yo leo»."]
    ],
    "w-13": [
      ["Ela não *foi* ao Sambódromo", "vai", "Va con *preferiu*: es pasado. *Ir* en perfeito: *foi*."],
      ["e *estão* por toda a cidade", "são", "Dónde están los blocos: *estar*. Cómo son (*de graça*) va con *ser*."],
      ["No sábado, *acordou* às sete", "se acordou", "Despertarse es *acordar*, sin *se*: *acordou às sete*."],
      ["e *dançaram* sob o sol forte", "dançarão", "Pasado, como *cantaram*: *-aram*. *Dançarão* es «bailarán»."],
      ["e o João, *uma* de sereia", "um", "Falta repetir *fantasia*, que es femenino: *uma (fantasia) de sereia*."],
      ["Amanhã a gente *vai* às Carmelitas", "vamos", "*A gente* va con el verbo en singular: *a gente vai*."]
    ],
    "i-13": [
      ["O exército alemão está *entrando*", "entrar", "Lo que está pasando: *estar* + gerundio."],
      ["um navio *para a* América", "pela", "Adónde va: *para a América*. *Pela* sería el recorrido."],
      ["O cônsul português *em* Bordeaux", "no", "Las ciudades casi nunca llevan artículo: *em Bordeaux*."],
      ["vai *dar* vistos a todos", "dando", "*Ir* + infinitivo, sin *a*: *vai dar*."],
      ["Milhares de pessoas *escaparam*", "escapou", "Son miles: plural, *escaparam*."],
      ["em 2021, o nome *dele* entrou", "dela", "El nombre de Aristides: *de* + *ele* = *dele*."],
      ["*Pense* nisso", "Penso", "Le habla al lector: imperativo de *você*. *Penso* es «yo pienso»."]
    ],
    "w-14": [
      ["Ela gosta *do feijão preto*", "o feijão preto", "*Gostar* pide siempre *de*: *de* + *o feijão* = *do feijão*."],
      ["A Bia gosta *de* tudo", "em", "Todo lo que gusta va detrás de *de*: *gostar de tudo*."],
      ["O seu Manuel lembra *de* Portugal", "em", "Acordarse de algo: *lembrar de*. *Em* va con *pensar*: *pensar em*."],
      ["A Sofía pensa *na* mãe dela", "da", "*Pensar* pide *em*: *em* + *a* = *na mãe*."],
      ["Acredito *em* você", "a", "«Te creo» = *acredito em você*: *acreditar* pide *em*, no *a*."],
      ["aqui você precisa *de feijoada*", "feijoada", "Necesitar algo es *precisar de*: con un sustantivo, el *de* no se cae."]
    ],
    "i-14": [
      ["Não precisam *de remédio*", "remédio", "*Precisar* + una cosa pide *de*: *precisar de remédio*."],
      ["A fábrica não gostou *do* resultado", "o", "*Gostar* pide siempre *de*: *de* + *o resultado* = *do resultado*."],
      ["nunca se esqueceu *deles*", "neles", "*Esquecer-se de*: *de* + *eles*. *Neles* iría con *pensar*."],
      ["as pessoas educadas não *gostam*", "gosta", "Las que gustan de algo son *as pessoas*: el verbo va en plural."],
      ["Depende de quem tem a terra e *do* que planta", "o", "Sigue colgado de *depende*: *de quem…* y *do que…*."],
      ["a ditadura *tirou* os direitos", "jogou", "*Tirar* es sacar. *Jogar* es tirar, y también jugar."]
    ],
    "w-15": [
      ["Quando a Dona Lúcia *era* menina", "foi", "La edad es el fondo de lo que se cuenta: imperfeito, *era menina*."],
      ["Todos os dias *pegava* o bonde", "pegou", "*Todos os dias* marca una costumbre: imperfeito, *pegava*."],
      ["as crianças *faziam* barulho", "fizeram", "Pasaba cada día, como *cantavam*: imperfeito, *faziam*."],
      ["e as famílias *iam* à praia", "foram", "*Naquela época*, lo que se hacía siempre: imperfeito de *ir*, *iam*."],
      ["Um dia, o pai *chegou* em casa", "chegava", "*Um dia* abre un hecho único: perfeito, *chegou*."],
      ["O pai dela era músico e *tocava* violão", "tocou", "Su trabajo de entonces, no una noche sola: imperfeito, como *era*."]
    ],
    "i-15": [
      ["quem *mandava* ali era", "mandou", "El cuadro de la época, como *era*: imperfeito."],
      ["e *deixava* rezar", "deixou", "Así gobernaba siempre, como *gostava* y *trazia*: imperfeito."],
      ["*Fez* uma ponte enorme", "Fazia", "Un puente se hace una sola vez: perfeito, como *custou*."],
      ["o conde *queria* duas coisas", "quis", "Lo que tenía en la cabeza ese día: imperfeito. Lo que hizo viene después: *prometeu*."],
      ["A multidão *atravessou* a ponte", "atravessava", "Un paso del relato, y después otro: *atravessou, pagou*."],
      ["Enquanto uns *riam*", "riram", "*Enquanto* pinta el fondo: imperfeito. Lo que irrumpe va en perfeito: *apareceu*."],
      ["O conde *recuperou* uma parte", "recuperava", "Hecho terminado, como *voltou*: perfeito."]
    ],
    "w-16": [
      ["comprou-*a* na hora", ["lhe", "la"], "Comprar algo, *a bolsa*: directo, *a*. El *la* solo va tras *-r, -s, -z*: *comprá-la*."],
      ["mostrou-*lhe* a bolsa", "o", "Mostrarle algo a alguien: *a bolsa* es lo que se muestra; João, *lhe*."],
      ["Você *me* conhece bem", "mim", "Pegado al verbo va *me*. *Mim* solo aparece tras preposición: *para mim*."],
      ["Vou buscá-*lo* agora", ["o", "lhe"], "*Buscar* + *o*: la *-r* se cae y el pronombre pasa a *lo*, *buscá-lo*."],
      ["está escrito \"eu *o* vi\"", "lhe", "Ver a alguien es directo: *eu o vi*. *Lhe* es para «a él»: *eu lhe disse*."]
    ],
    "i-16": [
      ["nem *lhe* escrever", "o", "Escribirle a alguien: *a ele*, o sea *lhe*."],
      ["mas não *as* explica", "lhes", "Lo que no explica son *as heresias*: directo, *as*."],
      ["Uma universidade alemã *lhe* ofereceu", "o", "Ofrecerle algo a alguien: el cargo es lo ofrecido; a Bento va *lhe*."],
      ["Ele *o* recusou", "lhe", "Rechazó *o cargo*: directo, *o*."],
      ["Decidiu *mantê-lo*", "mantê-la", "Mantiene *o castigo*: masculino, *-lo*."],
      ["tinha medo de *perdê-la*", "perdê-lo", "Lo que podía perder es *a permissão*: femenino, *-la*."]
    ],
    "w-17": [
      ["mais de dois milhões de pessoas *estarão* na praia", "estiveram", "La fiesta todavía no llegó (*já tem o plano*): futuro, *estarão*."],
      ["*vestirá* branco, como manda", "vestiu", "Es el plan de Sofía, no algo que ya hizo: *vestirá*."],
      ["à meia-noite *pulará* sete ondas", "pularão", "La que salta es Sofía, como *fará*: singular, *-á*. *Pularão* es de *eles*."],
      ["Os fogos *durarão* mais de dez minutos", "duraram", "Va con *iluminarão*: futuro, *-ão*. *Duraram* es «duraron»."],
      ["A Sofía *as* escreveu num papel", "lhes", "Escribió qué, *as promessas*: directo, *as*. *Lhes* sería a quién."],
      ["*farei* a trilha da Pedra da Gávea", "fiz", "Es una promesa para el año nuevo, como *falarei*: *fazer* da *farei*."],
      ["Surfar? *Veremos*!", "Vemos", "Habla de lo que va a pasar: futuro, *veremos*. *Vemos* es presente."]
    ],
    "i-17": [
      ["Portugal *tem* outro rei", "há", "Hay sujeto, *Portugal*: va *ter*. *Há* no lleva sujeto."],
      ["*Voltará* numa manhã de nevoeiro", "Voltaria", "Es una promesa, no una hipótesis: futuro, *-rá*."],
      ["e Portugal *será* livre", "seria", "Sigue la profecía: *voltará, trará, será*. *Seria* pondría una condición."],
      ["os homens de Canudos ainda *cantavam*", "cantaram", "*Ainda* y una costumbre: imperfeito."],
      ["Vocês *dirão* que isso", "darão", "*Dizer* pierde la *-ze-*: *dirão*. *Darão* es de *dar*."],
      ["«vocês *verão*»", "virão", "*Ver* → *verão*, «van a ver». *Virão* es de *vir*, «van a venir»."]
    ],
    "w-18": [
      ["chega ao Rio *na* sexta", "a", "«El viernes» = *na sexta*: *em* + *a*."],
      ["Eu gostaria *de reservar* um quarto", "reservar", "*Gostar* pide *de* también para pedir: *gostaria de reservar*."],
      ["Vocês *teriam* um quarto", "tiveram", "Pregunta con cortesía: condicional, *teriam*. *Tiveram* es «tuvieron»."],
      ["Ele *ficaria* duas noites", "ficou", "Todavía no fue: es una posibilidad, *ficaria*. *Ficou* ya pasó."],
      ["Eu *poderia* fazer quinhentos", "pude", "Es una oferta: condicional, *poderia*. *Pude* es algo que ya logré."],
      ["Eu *iria* ao boteco da esquina", "irei", "Aconseja: «yo iría». *Irei* es «iré», y el que va no es él."],
      ["Muito *obrigada*", "obrigado", "La que agradece es Sofía: *obrigada* concuerda con quien habla."]
    ],
    "i-18": [
      ["Eles *escolheriam* para chefe", "escolheram", "En su lugar harían otra cosa: condicional. *Escolheram* diría que ya eligieron."],
      ["não *aguentariam*: pegariam", "aguentaram", "Ellos, en ese lugar: hipótesis. *-riam* imagina, *-ram* cuenta."],
      ["ou *poriam* fogo nas casas", "puseram", "*Pôr* hace *poriam*. *Puseram* es «pusieron», y nadie quemó nada."],
      ["como faziam os seus vizinhos, *seria* civilizado", "foi", "Pregunta qué pensarías vos, no cuenta un hecho: *seria*."],
      ["tudo isso não *estaria* nada mal", "esteve", "La ironía suaviza: «no estaría nada mal». *Esteve* contaría algo que pasó."],
      ["O que eles *achariam* estranho", "acharam", "Hoy no están acá: hipótesis. *Acharam* fue en 1562."]
    ],
    "w-19": [
      ["São Paulo é *maior* do que o Rio", "mais grande", "*Grande* tiene su propio comparativo: *maior*, nunca *mais grande*."],
      ["com mais *de* onze milhões", "do que", "Delante de una cantidad, *mais de*. *Mais do que* compara dos cosas."],
      ["mas o trânsito é *pior*", "mais ruim", "*Ruim* tiene su propio comparativo: *pior*, sin *mais*."],
      ["O Rio é menor, *mas* é lindíssimo", "mais", "«Pero» es *mas*, sin *i*. *Mais* quiere decir «más»."],
      ["trabalham *tanto* quanto os cariocas", "tão", "Con un verbo, *tanto quanto*. *Tão* va delante de un adjetivo: *tão grande quanto*."],
      ["em São Paulo a pizza é *melhor*", "mais boa", "*Bom / boa* hace *melhor*; *mais boa* es error, como «más buena»."]
    ],
    "i-19": [
      ["conhecia aquela terra *melhor* do que", "maior", "Cómo la conocía: *melhor*, de *bem*. *Maior* es «más grande»."],
      ["foi a guerra *mais* difícil da África", "muito", "*A guerra… da África*: superlativo, *mais*. *Muito difícil* pediría *uma guerra*."],
      ["muito menos armas *do que* eles", "quanto", "*Menos… do que*. *Quanto* va con *tão* o con *tanto*."],
      ["é uma das *melhores* coisas", "melhor", "Concuerda con *coisas*: *as melhores coisas*."],
      ["*tão* útil quanto uma enxada", "tanto", "Delante de un adjetivo va *tão*: *tão útil quanto*."]
    ],
    "w-20": [
      ["Ontem *nada deu* certo", "nada não deu", "Con *nada* delante del verbo no hace falta *não*: *nada deu certo*."],
      ["mas *nenhuma* mesa estava livre", "ninguém", "Con un sustantivo detrás (*mesa*), *nenhuma*. *Ninguém* es «nadie» y va solo."],
      ["Ligou para a Bia: *ninguém* atendeu", "nenhum", "Una persona, sin sustantivo detrás: *ninguém*. *Nenhum* acompaña: *nenhum amigo*."],
      ["o sistema *caiu*", "caía", "Pasó justo entonces, *quando chegou a vez dela*: un hecho, *caiu*."],
      ["*alguém* estava esperando", "algum", "Una persona, sin sustantivo: *alguém*. *Algum* acompaña: *algum amigo*."],
      ["\"*Todo* mundo tem um dia assim", "Tudo", "Delante de un sustantivo (*mundo*), *todo*. *Tudo* va solo."],
      ["A Sofía comeu *tudo*", "todo", "Solo, sin sustantivo detrás: *tudo*. *Todo* acompaña: *todo dia*."]
    ],
    "i-20": [
      ["não há *nenhum* problema", "nada", "Con sustantivo, *nenhum*: *nenhum problema*. *Nada* va solo."],
      ["E aí apareciam *todos* os problemas", "tudo", "Con sustantivo, *todos*. *Tudo* va solo y no cambia."],
      ["pedir *alguma* coisa", "nenhuma", "No hay negación en la frase: *alguma coisa*, «algo»."],
      ["também não ajudou em *nada*", "algo", "Con *não* delante, la palabra que sigue también niega: *nada*."],
      ["e não mudaram *tudo*", "todo", "No hay sustantivo detrás: *tudo*."],
      ["Quando *alguém* diz", "ninguém", "Una persona cualquiera, sin negación: *alguém*."]
    ],
    "w-21": [
      ["porque tenho *recebido* projetos", "recebidos", "Con *ter*, el participio no cambia, aunque *projetos* sea plural."],
      ["*Tenho* estudado português", "Tinha", "Lo viene haciendo hasta hoy: *tenho estudado*. *Tinha estudado* es antes de otro pasado."],
      ["Você lembra *da* viagem a Paraty", "na", "*Lembrar* pide *de*: *de* + *a viagem* = *da*."],
      ["a dona já *tinha preparado* um bolo", "tem preparado", "Fue antes de *quando chegamos*: *tinha* + participio, «había preparado»."],
      ["a Bia já *tinha feito* o jantar", ["fez", "tem feito"], "La cena estaba hecha antes de *quando voltei*: *tinha feito*, «había hecho»."],
      ["*tem chovido* muito", "tinha chovido", "Llueve hasta hoy, como *tem estado estranho*: *tem chovido*, «viene lloviendo»."],
      ["nunca *tinha visto* um março assim", "tem visto", "Antes de este marzo, nunca: *tinha visto*. *Tem visto* sería «viene viendo»."]
    ],
    "i-21": [
      ["*tinham* se encontrado toda semana", "têm", "Fue antes de que saliera el libro: *tinham* + participio, «se habían»."],
      ["tudo o que a ditadura *tinha* calado", "tem", "«Había callado», hasta ese libro: *tinha calado*. *Tem calado* seguiría hoy."],
      ["e as três tinham *escrito* tudo", "escritas", "Con *ter*, el participio no cambia, aunque sean tres."],
      ["o juiz *decidiu* que", "decidia", "Un hecho con fecha, el 7 de mayo: perfeito."],
      ["muita gente *tem* procurado", "tinha", "*Desde então* y hasta hoy: *tem procurado*, «viene buscando»."],
      ["e o segredo tem *resistido*", "resistindo", "*Tem* pide participio. El gerundio va con *está*."]
    ],
    "w-22": [
      ["O Cristo Redentor *foi* inaugurado em 12", "está", "Cuenta la acción, con su fecha: *ser* + participio, *foi inaugurado*."],
      ["foi desenvolvido *pelo* engenheiro", "do", "Quién lo hizo va con *por*: *por* + *o* = *pelo*."],
      ["e *coberta* por milhares de triângulos", "coberto", "En la pasiva el participio concuerda: *a estátua* foi… *coberta*."],
      ["foi *eleita* uma das Sete Maravilhas", "elegida", "Con *ser* va el participio corto: *foi eleita*. *Elegido* va con *ter*."],
      ["A Sofía subiu *de* trem", "em", "El transporte va con *de*: *de trem*, *de ônibus*."],
      ["o Cristo *estava* coberto de nuvens", "foi", "Es cómo lo encontró, un estado: *estar* + participio."]
    ],
    "w-23": [
      ["Ali perto do porto *chegaram* à cidade", "chegou", "El sujeto viene después y es plural: *muitos africanos chegaram*."],
      ["Espero que você *vá* de metrô", "vai", "*Esperar que* pide subjuntivo: *ir* da *vá*."],
      ["É importante que *chegue* cedo", "chega", "*É importante que* pide subjuntivo: *-ar* cambia a *-e*, *chegue*."],
      ["e sugiro que *peça* uma cerveja", "pede", "*Sugerir que* pide subjuntivo: *eu peço* da *peça*."],
      ["Tomara que não *chova*", "chove", "*Tomara que* (ojalá) va siempre con subjuntivo: *chova*."],
      ["Mas duvido que o samba *termine*", "termina", "*Duvidar que* pide subjuntivo: *termine*."]
    ],
    "w-24": [
      ["desde que *saiam* cedo", "saem", "Acá *desde que* es «con tal de que»: pone una condición y pide subjuntivo, *saiam*."],
      ["E caso *chova*", ["chove", "chover"], "*Caso* pide presente do subjuntivo: *caso chova*, «si llueve»."],
      ["porque a pedra *fica* escorregadia", "fique", "*Porque* da la causa, un hecho: indicativo, *fica*."],
      ["Embora a trilha *seja* curta", "é", "*Embora* pide subjuntivo aunque sea un hecho; en castellano, «aunque es corta»."],
      ["sem que *precisem* pagar muito", "precisam", "*Sem que* pide siempre subjuntivo: *precisem*."],
      ["antes que o sol se *ponha*", "põe", "*Antes que* pide subjuntivo: *pôr* da *ponha*."]
    ],
    "w-25": [
      ["A rua *onde* fica o bar", ["que", "aonde"], "El bar queda *em* esa calle: *onde*. *Aonde* es para ir hacia un lugar."],
      ["A música, *cuja* melodia", "cujo", "*Cujo* concuerda con lo que se posee, *melodia*, y va sin artículo detrás."],
      ["uma jovem *a quem* ninguém resistia", "de quem", "*Resistir* pide *a*, y la preposición sube delante: *a quem*."],
      ["A moça, *a qual* mais tarde ficou famosa", "quem", "Sin preposición, *quem* no sigue a un sustantivo: *a moça, que…* o *a qual*."],
      ["A Sofía, *para quem* a Bia contou tudo", "para que", "Con preposición y una persona, *quem*: *para quem*. *Para que* es la finalidad."],
      ["o lugar *em que* tudo começou", ["que", "no que"], "«En el que» = *em que*, sin artículo, o *no qual*. «No que» es calco."]
    ],
    "w-26": [
      ["*Faz* seis meses que a Sofía chegou", "Fazem", "Para el tiempo que pasó, *fazer* queda en singular: *faz seis meses*."],
      ["Quando *desembarcou*, não entendia", "desembarcava", "Bajar del avión pasó una vez: perfeito. *Entendia* es el fondo."],
      ["ela *tem ido* à praia", "tinha ido", "Es de ahora, como *tem mudado*: *tem ido*, «viene yendo»."],
      ["A Sofía ainda não *decidiu*", "tem decidido", "«Todavía no ha decidido» = *ainda não decidiu*: un hecho va en perfeito simple."],
      ["\"Talvez eu *consiga* um trabalho", "consigo", "*Talvez* delante del verbo pide subjuntivo: *consiga*."],
      ["A Bia espera que ela *fique*", "fica", "*Esperar que* pide subjuntivo: *ficar* da *fique*."]
    ],
    "w-27": [
      ["Quando você *chegar* à Praça XV", "chegue", "*Quando* + algo que todavía no pasó: futuro do subjuntivo, *chegar*, no «cuando llegues»."],
      ["depois que a família real portuguesa *fugiu*", "fugir", "Pasó en 1808: con un hecho pasado, *depois que* va con perfeito, *fugiu*."],
      ["e o Rio *virou*, na prática, a capital", "ficou", "Convertirse en algo (un sustantivo): *virar*. *Ficar* va con adjetivos: *ficou rico*."],
      ["Se você *quiser*, depois a gente vai", ["queira", "querer"], "*Se* + algo por decidir: futuro do subjuntivo, de *quiseram*, *quiser*."],
      ["E se *sobrar* tempo", "sobre", "*Se* + condición futura: *sobrar*. El presente do subjuntivo nunca va detrás de *se*."],
      ["Enquanto eu *estiver* no Rio", "esteja", "*Enquanto* + algo que sigue en el futuro: *estiver*, de *estiveram*."],
      ["Assim que *puder*, volto sozinha", "possa", "*Assim que* + futuro: futuro do subjuntivo, *puder*, no «apenas pueda»."]
    ],
    "w-28": [
      ["Se vocês *pudessem* viajar no tempo", ["puderem", "poderiam"], "La otra mitad es *fariam*: algo imaginado, *se* + *pudessem*."],
      ["Um aluno responde que *iria* à Rua", "fosse", "Es la consecuencia, lo que haría: condicional, *iria*. *Fosse* va detrás de *se*."],
      ["que, se *fosse* jornalista", ["seria", "for"], "Va con *entrevistaria*: algo imaginado, *se fosse*. Tras *se* nunca va *seria*."],
      ["a festa não resolveu *tudo*", "todo", "Solo, sin sustantivo detrás: *tudo*. *Todo* acompaña: *todo mundo*."],
      ["E se hoje o país *quisesse* reparar", ["quiser", "queria"], "Va con *começaria*: hipótesis, *quisesse*. *Quiser* pediría *vai começar*."],
      ["todo mundo *quer* falar", "querem", "*Todo mundo* es singular: *todo mundo quer*."]
    ],
    "w-29": [
      ["para eles *discutirem* a própria realidade", "discutam", "*Para* + sujeto propio + infinitivo con persona: *para eles discutirem*. *Discutam* pide *para que*."],
      ["não bastava os adultos *saberem* juntar letras", "souberem", "Sin *se* ni *quando*, infinitivo pessoal, sale de *saber*: *saberem*. *Souberem* es futuro do subjuntivo."],
      ["que a leitura do mundo *precede* a leitura", "preceda", "*Escreveu que* cuenta lo que él afirma: indicativo, *precede*."],
      ["foi *preso* e partiu", "prendido", "Con *ser*, el participio corto: *foi preso*. *Prendido* va con *ter*."],
      ["pede aos alunos para *trazerem* notícias", "trouxerem", "Tras *para*, infinitivo pessoal, sale de *trazer*: *trazerem*. *Trouxerem* va con *quando* o *se*."],
      ["*conversarem* sobre elas", "conversem", "Sigue dependiendo de *pede para*: *para trazerem* e *conversarem*."]
    ],
    "w-30": [
      ["Dom Pedro *teria* gritado", "tivesse", "No es seguro: «habría gritado», *teria* + participio. *Tivesse gritado* necesita un *se*."],
      ["se a corte não *tivesse* vindo", "teria", "La condición, detrás de *se*: *tivesse vindo*. *Teria* va en la otra mitad."],
      ["Talvez o Brasil *tivesse* se dividido", "teria", "*Talvez* pide subjuntivo: *tivesse*, aunque en castellano digamos «tal vez se habría»."],
      ["Se eu não *tivesse* aceitado", "teria", "Detrás de *se*, *tivesse aceitado*; la consecuencia es *teria vindo*."],
      ["Espero que você não *tenha* se arrependido", "tem", "Un deseo de hoy sobre algo que ya pasó: *espero que* + *tenha* + participio."],
      ["Quando você *tiver* terminado o curso", "tenha", "*Quando* + algo futuro ya terminado: *tiver terminado*, no «cuando hayas»."]
    ],
    "w-31": [
      ["a Bia pediu que os alunos *lessem*", "leiam", "*Pediu* es pasado, y arrastra: *pediu que lessem*. *Leiam* iría con *pede*."],
      ["A Júlia disse que Carolina *anotava*", "anotasse", "*Dizer que* cuenta un hecho: indicativo, *anotava*. *Anotasse* sería una orden."],
      ["o lugar *onde* se jogava", "aonde", "Se tira algo *en* un lugar: *onde*. *Aonde* es para ir hacia él."],
      ["Outro aluno perguntou *se* ela", "que", "Pregunta de sí o no contada por otro: *perguntou se*, sin *que*."],
      ["que o sucesso *tinha durado* pouco", "tem durado", "Lo contado queda antes de *respondeu*: *durou* pasa a *tinha durado*."],
      ["hoje, ela *era* lida em escolas", "fosse", "*Contou que* afirma algo: indicativo. *É lida*, contado en pasado, es *era lida*."]
    ],
    "w-32": [
      ["*Criou-se* o Ministério do Trabalho", "Criaram-se", "Lo creado es uno solo, *o Ministério*: singular, *criou-se*."],
      ["*reuniram-se* as leis trabalhistas", "reuniu-se", "Lo reunido es *as leis*, plural: *reuniram-se*."],
      ["que até hoje *se discute* no Congresso", "discute-se", "*Que* atrae el *se*: va delante, *que… se discute*."],
      ["Mas não *se pode* esquecer", "pode-se", "*Não* atrae el *se*: *não se pode*."],
      ["e *prendiam-se* os opositores", "prendia-se", "Los presos son varios, *os opositores*: *prendiam-se*."],
      ["*Dizem* que Vargas ainda divide", "Se diz", "Sin decir quién: 3.ª del plural, *dizem que*. En lo escrito, *se* no abre la oración."]
    ],
    "w-33": [
      ["que *o elegeu* seu primeiro presidente", "elegeu-o", "*Que* atrae el pronombre: va delante del verbo, *que o elegeu*."],
      ["o bairro *onde* morou", "que", "*Morar* pide *em*: *o bairro onde* (o *em que*) *morou*."],
      ["*Dedicou-a* \"ao verme", "A dedicou", "En la norma, el pronombre no abre la oración: *dedicou-a*."],
      ["Bentinho nunca *nos diz* com certeza", "diz-nos", "*Nunca* atrae el pronombre: *nunca nos diz*."],
      ["*Lê-los-ei* em português", "Lerei-os", "Detrás de un futuro no se cuelga nada: el pronombre entra en el medio, *lê-los-ei*."]
    ],
    "w-34": [
      ["*Por isso*, o livro foi recebido", "Contudo", "Era raro en su época, y la consecuencia es que pareció una revolución: *por isso*."],
      ["*No entanto*, a obra também idealizava", "Portanto", "Después del elogio viene la crítica: oposición, *no entanto*, «sin embargo»."],
      ["como se a mistura *tivesse* suavizado", "teria", "*Como se* pide siempre subjuntivo: *tivesse suavizado*."],
      ["*ou seja*, que a abolição não tinha", "porém", "Dice lo mismo con otras palabras: *ou seja*, «o sea». *Porém* opondría."],
      ["*Contudo*, poucos negam que Freyre", "Portanto", "Pese a las críticas, se le reconoce algo: oposición, *contudo*."],
      ["*Portanto*, vale a pena lê-lo", "No entanto", "Es la conclusión de lo anterior: *portanto*, «por lo tanto»."]
    ],
    "w-35": [
      ["referiu-se *ao* brasileiro", "o", "*Referir-se* pide *a*: *a* + *o brasileiro* = *ao*."],
      ["age *pelo* coração", "para o", "Lo que lo mueve va con *por*: *pelo coração*, *pela regra*. *Para o* sería la meta."],
      ["prefere a intimidade *à* distância", "do que a", "*Preferir* una cosa *a* otra: *a* + *a distância* = *à*. *Do que* es del habla."],
      ["o chefe que ajuda *os* amigos", "aos", "*Ajudar alguém* va sin *a*, también con personas: *ajuda os amigos*."],
      ["a Sofía assistiu *a uma* palestra", "uma", "*Assistir* con el sentido de ver pide *a*, en la norma: *assistiu a uma palestra*."],
      ["namorou *a* ideia de escrever", "com a", "*Namorar* va directo, sin *com*: *namorou a ideia*."],
      ["A Bia lembrou-se *de um* detalhe", "um", "Con *se*, *lembrar* pide *de*: *lembrou-se de um detalhe*."]
    ],
    "w-36": [
      ["*Às* sextas-feiras, a Lapa se transforma", "Aos", "*Sexta-feira* es femenino: *a* + *as* = *às*. *Aos* va con *sábados* y *domingos*."],
      ["o João chegaram *à* Rua Joaquim Silva", "a", "*Chegar* pide *a* y *rua* lleva artículo: *a* + *a* = *à*."],
      ["a água chegava *às* fontes do Centro", "as", "*Chegar* pide *a*, y *as fontes* lleva artículo: *às*."],
      ["o bonde que vai *a* Santa Teresa", "à", "*Santa Teresa* va sin artículo: queda la preposición sola, *a*, y por eso no hay crase."],
      ["bolinhos de bacalhau *à moda* portuguesa", "na moda", "Al estilo de: *à moda*, con crase. *Na moda* es «de moda»."],
      ["agora *a* vê em toda parte", "lhe", "*Ver* va directo: *a vê* (la crase). Este *a* es pronombre, sin acento."]
    ],
    "w-37": [
      ["Juscelino Kubitschek *propôs* uma meta", "propus", "Como *pôr*: *ele pôs*, *ele propôs*. *Propus* es «yo propuse»."],
      ["em menos *de* cinco anos", "do que", "Delante de una cantidad, *menos de*. *Menos do que* compara."],
      ["foi JK quem a *manteve*", "mantive", "Como *ter*: *ele teve*, *ele manteve*. *Mantive* es «yo mantuve»."],
      ["os candangos, *vieram* de todo o país", "viram", "*Vir* (venir) en pasado: *vieram*. *Viram* es de *ver*."],
      ["Os cariocas, *meio* de brincadeira", "meia", "«Medio en broma»: *meio* no cambia. *Meia* es la mitad de algo femenino."],
      ["desde 1987, a cidade *é* Patrimônio", "foi", "*Desde* + algo que sigue siendo cierto hoy: presente, *é*."]
    ],
    "w-38": [
      ["Cê vai mesmo *pra* Ouro Preto", "pro", "*Pro* es *para o*, y *Ouro Preto* va sin artículo: *pra*."],
      ["*Tô* doida pra conhecer", "Tá", "Habla de ella misma: *tô* es *estou*. *Tá* es *está*."],
      ["é tipo voltar *pro* século XVIII", "pra", "*O século* lleva artículo: *para o* = *pro*."],
      ["*Tem* igreja com ouro até no teto", "Tá", "En la charla, «hay» es *tem*. *Tá* es *está*."],
      ["*Tá* em tudo que é canto", "É", "Dónde está la obra del Aleijadinho: *estar*, que en la charla es *tá*. *É* diría qué es."],
      ["Nossa, *cadê* meu caderno?", "onde", "*Cadê* ya incluye el verbo: «¿dónde está?». *Onde* pediría *está*."],
      ["*Pede* mais um chope aí", "Peça", "Es una charla (*relaxa*, *aí*): el imperativo hablado, *pede*."]
    ],
    "w-39": [
      ["e *havia* duas décadas que", "haviam", "*Haver* con tiempo queda en singular: *havia duas décadas*."],
      ["No palanque *estavam* políticos", "estava", "El sujeto viene detrás y es plural, *políticos… e artistas*: *estavam*."],
      ["a emenda Dante de Oliveira não *obteve*", "obtive", "Como *ter*: *ele teve*, *ele obteve*. *Obtive* es «yo obtuve»."],
      ["Se *tivesse* sido aprovada", "teria", "La condición, detrás de *se*: *tivesse*. La consecuencia es *teria votado*."],
      ["Tancredo Neves foi *eleito*", "elegido", "Con *ser*, el participio corto: *foi eleito*. *Elegido* va con *ter*."],
      ["Quando vocês *forem* votar", ["irem", "vão"], "*Quando* + algo futuro: futuro do subjuntivo de *ir*, *forem*."],
      ["Para vocês *votarem*, muita gente", "votem", "*Para* + sujeto: infinitivo pessoal, *votarem*. *Votem* pediría *para que*."]
    ],
    "w-40": [
      ["marcou o *encerramento* formal", "encerro", "El sustantivo de *encerrar* se forma con *-mento*: *o encerramento*. *Encerro* es «yo cierro»."],
      ["destacam-se a *ampliação* dos direitos sociais", "ampliar", "Con *a* delante y *dos* detrás va el sustantivo, como *a criação*: *a ampliação*."],
      ["direitos dos povos indígenas *às* terras", "nas", "Derecho *a* algo: *direito a* + *as terras* = *às terras*."],
      ["a extensão do voto facultativo *aos* jovens", "nos", "*Extensão* guarda la preposición de *estender a*: *aos jovens*."],
      ["quem *aponte* a extensão", "aponta", "*Há quem* presenta a alguien sin decir quién: pide subjuntivo, *aponte*."],
      ["dificuldades para a sua *aplicação*", "aplicar", "Detrás de *a sua* va un sustantivo: *aplicar → a aplicação*."]
    ],
    "w-41": [
      ["já se *tornara* uma lenda", "tornasse", "Ya había pasado antes de *publicou*: *tornara* = *tinha se tornado*. *Tornasse* es subjuntivo."],
      ["numa família judia que *fugira* da guerra", "fugisse", "Un hecho anterior: *fugira* = *tinha fugido*. *Fugisse* sería una hipótesis."],
      ["*Crescera* em Maceió e no Recife", "Crescesse", "Un hecho anterior a la mudanza: *crescera* = *tinha crescido*."],
      ["uma moça alagoana que *viera* para o Rio", "vira", "*Vir*: *vieram → viera*, «había venido». *Vira* es «había visto», de *ver*."],
      ["Macabéa *comia* cachorro-quente", "comera", "Una costumbre, como *ouvia* y *recortava*: imperfeito. *Comera* es «había comido»."],
      ["uma estátua *a* mostra sentada", "lhe", "La estatua la muestra a ella: directo, *a mostra*. *Lhe* sería mostrarle algo a ella."],
      ["que já *lera* duas vezes", "lesse", "Lo había leído antes: *lera* = *tinha lido*. *Lesse* es subjuntivo."]
    ],
    "w-42": [
      ["*Lançada* em 1958, a gravação", "Lançado", "El participio concuerda con lo que viene detrás de la coma, *a gravação*: *lançada*."],
      ["a canção já tinha sido *gravada*", "gravado", "Con *ser* (acá, *sido*) el participio concuerda: *a canção tinha sido gravada*."],
      ["*Cantando* baixinho, quase falando", "Cantado", "Cómo lo hizo, mientras lo hacía: gerúndio, como *falando*."],
      ["*Passados* poucos anos", "Passado", "«Pasados pocos años»: el participio concuerda con *anos*."],
      ["*Ao passar* pelo Beco das Garrafas", "Passar", "«Al pasar» = *ao* + infinitivo. El infinitivo solo no marca el momento."],
      ["lembrou-se *das* histórias da Dona Lúcia", "as", "*Lembrar-se* pide *de*: *de* + *as* = *das*."],
      ["*fechados* os olhos, imaginou", "fechado", "El participio va delante, pero concuerda con *os olhos*: *fechados*."]
    ],
    "w-43": [
      ["Venho por meio desta *solicitar*", "a solicitar", "La fórmula es *venho solicitar*, sin *a*, como *vou solicitar*."],
      ["*Interessa-me*, em particular", "Me interessa", "En una carta formal, el pronombre no abre la oración: *interessa-me*."],
      ["o modo como foi *apresentada* aos leitores", "apresentado", "Lo presentado es *uma obra*, que viene detrás: femenino."],
      ["e *cuja* frase", "cujo", "*Cujo* concuerda con lo que sigue, *frase*, no con *Canudos* ni con *obra*."],
      ["Agradeceria se V. Sas. *pudessem*", "poderiam", "*Agradeceria se* pide *-sse*: *pudessem*. Detrás de *se* nunca va el condicional."],
      ["e fico *no* aguardo de uma resposta", "ao", "La fórmula de cierre es *fico no aguardo de*, con *em*."]
    ],
    "w-44": [
      ["entender a *formação* do povo", "formatura", "Cómo se formó: *-ção*, *a formação*. *A formatura* es la fiesta de egresados."],
      ["que *teria* dado origem", "tivesse", "«Habría dado origen», según Darcy: *teria*. *Tivesse* necesita un *se*."],
      ["pela *desigualdade* e pelo desenraizamento", "desigual", "Detrás de *pela* va el sustantivo: *desigual* + *-dade*, femenino."],
      ["Inquieto e *inventivo*, Darcy foi", "inventado", "*-ivo*: alguien que inventa, *inventivo*. *Inventado* es lo que otro inventó."],
      ["como vice-*governador* do Rio", "governo", "*-dor* nombra a la persona que lo hace: *governador*. *Governo* es la institución."],
      ["Seu português tá *ficando* chiquérrimo", "tornando", "Ponerse + adjetivo: *ficar*. *Tornar* solo pediría *se*: *se tornando*."]
    ],
    "w-45": [
      ["uma frase que parece *brincadeira*", "brinquedo", "Una broma, un juego es *brincadeira*. *Brinquedo* es el juguete."],
      ["e transformá-*la* em algo próprio", "lhe", "Transformar algo, *a cultura estrangeira*: directo, y tras la *-r* caída, *la*."],
      ["*lhe* deu de aniversário", "o", "Le regaló el cuadro a él: *dar algo a alguém*, *lhe deu*."],
      ["*o que* a Sofía adora contar", "que", "Retoma toda la oración, «lo que»: *o que*. *Que* solo hablaría de Buenos Aires."],
      ["No *escritório* de casa", "oficina", "Donde se trabaja con papeles es *escritório*. *Oficina* es el taller."],
      ["enquanto o *pó* se limpa da estante", "polvo", "Lo que junta un estante es *pó*. *Polvo* es el pulpo."]
    ],
    "w-46": [
      ["com acento *agudo*, na grafia de Portugal", "circunflexo", "En Portugal, *heterónimos*, con *ó*: agudo. En Brasil, *heterônimos*, circunflejo."],
      ["que só acredita *no que* vê", "o que", "*Acreditar* pide *em*: *em* + *o que* = *no que*."],
      ["\"estou *a ler*\" em vez de", "lendo", "Es la edición de Lisboa: *estar a* + infinitivo. *Estou lendo* es lo de Brasil."],
      ["e os pronomes *depois* do verbo", "antes", "En Portugal, *disse-lhe*, *conheci-o*: detrás. En Brasil suelen ir delante."],
      ["Em Portugal *fala-se* assim", "se fala", "Habla el seu Manuel, portugués: el pronombre va detrás, *fala-se*."],
      ["Finge *tão* completamente", "tanto", "Delante de una palabra como *completamente*, *tão*. *Tanto* va con el verbo solo."]
    ],
    "w-47": [
      ["Poucos temas geram *tanto* debate", "tão", "Con un sustantivo, *tanto… quanto*. *Tão* va delante de un adjetivo."],
      ["*Em primeiro lugar*, convém lembrar", "Em suma", "Abre los argumentos: *em primeiro lugar*. *Em suma* los cierra."],
      ["para muitos, o jeitinho *é* criatividade", "seja", "*Tudo indica que* suaviza, pero afirma: indicativo, igual que *para outros, é*."],
      ["*Segundo* ele, o país oscila", "Seguindo", "«Según él» = *segundo ele*. *Seguindo* es «siguiendo»."],
      ["Ainda que o jeitinho *resolva*", "resolve", "*Ainda que* (aunque) pide subjuntivo: *resolva*, aunque sea un hecho."],
      ["é possível que *reforce* desigualdades", "reforça", "*É possível que* pide subjuntivo: *reforçar* da *reforce*."],
      ["talvez a pergunta não *seja*", "é", "*Talvez* delante del verbo pide subjuntivo: *seja*."]
    ],
    "w-48": [
      ["entre o senhor e o escravizado *havia*", "haviam", "«Había» no tiene plural, aunque antes se nombren dos: *havia um terceiro grupo*."],
      ["*Em outras palavras*, era o favor", "No entanto", "Dice lo mismo más claro: reformula. *No entanto* pondría una oposición."],
      ["Schwarz *sustenta* que as ideias", "duvida", "Es su tesis, y sigue en indicativo, *funcionavam*. *Duvida que* pediría subjuntivo."],
      ["*mas* desmentidas na prática", "portanto", "Repetidas y desmentidas se oponen: *mas*. *Portanto* daría una consecuencia."],
      ["O crítico ressalta *ainda* que essa tensão", "todavia", "Suma algo más: *ainda*, «además». *Todavia* es «sin embargo»."],
      ["De acordo *com* Schwarz", "a", "«De acuerdo a» no pasa al portugués: *de acordo com*."]
    ],
    "w-49": [
      ["para que os capitães do Movimento das Forças Armadas *saíssem*", ["saiam", "saíram"], "*Para que* pide subjuntivo, y *era* está en pasado: *saíssem*."],
      ["que *os puseram* nos canos", "puseram-nos", "*Que* atrae el pronombre: *que os puseram*."],
      ["Cara, *cê* viu o vídeo", "o senhor", "*Cara* y *mano* son de amigos: *cê*. *O senhor* es trato de respeto."],
      ["Ele *tava* lá em Lisboa", "encontrava-se", "Es un audio entre amigos: *tava*. *Encontrava-se* es del texto formal."],
      ["*Emocionou-me* profundamente", "Me emocionou", "Sofía escribe formal, *caprichando*: el pronombre no abre la oración."]
    ],
    "w-50": [
      ["Bairros inteiros de Porto Alegre *ficaram*", "viraram", "Quedar en un estado o un lugar: *ficar*. *Virar* es convertirse en otra cosa."],
      ["A tragédia *deu* o que falar", "fez", "«Dar que hablar» = *dar o que falar*, con *dar* y con *o*."],
      ["sofria *havia* anos com a falta", "haviam", "*Haver* con tiempo queda en singular: *havia anos*, «hacía años»."],
      ["faltou levar *a* sério os alertas", "em", "«Tomar en serio» = *levar a sério*: cambian el verbo y la preposición."],
      ["Enquanto o poder público *tomava* providências", "fazia", "«Tomar medidas» = *tomar providências*. No se dice con *fazer*."],
      ["mas vai *dar* a volta por cima", "fazer", "Salir adelante = *dar a volta por cima*, siempre con *dar*."]
    ],
    "w-51": [
      ["a *maior* comunidade de pessoas", "mais grande", "*Grande* hace *maior*: *a maior comunidade*, nunca *mais grande*."],
      ["foi *morto* em 20 de novembro", "matado", "Con *ser*, el participio corto: *foi morto*. *Matado* va con *ter*."],
      ["que *tem sido* cada vez mais lida", "tinha sido", "*Cada vez mais*, y sigue hoy: *tem sido*, «viene siendo»."],
      ["quero que *tragam* fotos", "trouxerem", "*Querer que* pide presente do subjuntivo: *tragam*. *Trouxerem* va con *quando*."],
      ["Se eu *pudesse*, iria com vocês", ["puder", "poderia"], "Va con *iria*: algo imaginado, *se eu pudesse*."],
      ["a tempo de *estarem* lá no dia 20", "estiverem", "Tras preposición (*de*), infinitivo pessoal: *estarem*. *Estiverem* va con *se* o *quando*."],
      ["*teríamos* conseguido verba", "tivéssemos", "La condición ya está, *se tivéssemos*; acá va la consecuencia: *teríamos*."]
    ],
    "w-52": [
      ["pediram-*lhe* uma carta do leitor", "na", "Pedir algo a alguien: *a carta* es lo pedido; a ella, *lhe*."],
      ["*Prezado* editor", "Querido", "Carta a un diario: *prezado*. *Querido* es para la familia y los amigos."],
      ["poucas línguas devem tanto ao mar *quanto*", "que", "*Tanto… quanto*: es una igualdad. *Tanto que* da una consecuencia."],
      ["*em que* o gigante Adamastor", "na que", "«En la que» = *em que*, sin artículo, o *na qual*. «Na que» es calco."],
      ["criticando *os* colonos", "aos", "*Criticar alguém* va sin *a*, también con personas: *criticando os colonos*."],
      ["quando o sol se *pôs* atrás", "puser", "Ya pasó: perfeito, *se pôs*. *Puser* es para una vez futura."],
      ["aplaudiu mais alto *que* todo mundo", "quanto", "*Mais… que* (o *do que*). *Quanto* va con *tão* y *tanto*."]
    ],
    // Lecturas largas y de cultura
    "c-bossa": [
      ["*No* fim dos anos 1950", "A", "«A fines de» es *no fim de*: *em* + *o* = *no*."],
      ["Chamaram aquilo *de* bossa nova", "como", "Ponerle un nombre a algo es *chamar de*: *chamaram aquilo de…*"],
      ["a cantora Elizeth Cardoso *gravou*", "gravava", "*Em 1958*, un hecho cerrado: perfeito. El imperfeito pinta el fondo."],
      ["os dois *fizeram* “Garota", "faziam", "*Em 1962*, la canción quedó hecha: perfeito, *fizeram*."],
      ["que passava a caminho *da* praia", "à", "«Camino a la playa» es *a caminho da praia*: con *de*, no con *a*."],
      ["que *recebeu* o Grammy", "recebia", "Una sola vez y con fecha, *em 1965*: perfeito."]
    ],
    "c-samba": [
      ["vindos da Bahia se mudaram *para o* Rio", "ao", "«Mudarse a» es *mudar-se para*."],
      ["a Tia Ciata, *havia* festas", "haviam", "«Había» no tiene plural, tampoco en portugués: *havia festas*."],
      ["Foi nesse ambiente *que* nasceu", "onde", "Para destacar algo: *foi… que*, siempre con *que*. El castellano dice «fue ahí donde»."],
      ["*É* considerado o primeiro samba", "Está", "«Está considerado» es *é considerado*: la pasiva va con *ser*."],
      ["a polícia ainda *perseguia* os sambistas", "perseguiu", "*Ainda*, «todavía»: algo que seguía pasando, imperfeito."],
      ["de professores que *ficava* ali perto", "ficou", "Dónde quedaba la escuela: descripción, imperfeito."],
      ["Logo *surgiram* outras", "surgiu", "El sujeto viene después y es plural: *outras*."],
      ["projetado por Oscar Niemeyer e *inaugurado*", "inaugurou", "El Sambódromo no inaugura, lo inauguran: participio, como *projetado*."]
    ],
    "c-carmen": [
      ["cantava *enquanto* trabalhava", "entretanto", "«Mientras» es *enquanto*. *Entretanto* es «sin embargo»."],
      ["a marchinha “Taí” *a* transformou", "lhe", "*Transformar alguém*: objeto directo, *a*. *Lhe* es «a ella» cuando se le da algo."],
      ["das mulheres negras que *vendiam*", "venderam", "Era lo que hacían siempre: costumbre, imperfeito."],
      ["diziam que ela *tinha* ficado", "tem", "Antes de volver, ya pasado: *tinha ficado*, «había quedado». *Tem ficado* es «viene quedando»."],
      ["e *foi enterrada* no Rio", "enterrou", "A Carmen la entierran otros: pasiva, *foi enterrada*."],
      ["a primeira artista brasileira *a* conquistar", "em", "«La primera en» hacer algo es *a primeira a*, con *a*."]
    ],
    "c-machado": [
      ["e, aos poucos, *virou* jornalista", "ficou", "Pasar a ser algo, una profesión: *virar*. *Ficar* va con estados: *ficou triste*."],
      ["Em 1881 *publicou* Memórias", "publicava", "Un hecho único y con fecha: perfeito."],
      ["Bentinho conta como se apaixonou *por* Capitu", "de", "«Enamorarse de» es *apaixonar-se por*."],
      ["desconfiar que ela *o* traiu", "lhe", "*Trair alguém*: objeto directo, *o*."],
      ["*Há* mais de cem anos os brasileiros", "Desde", "«Hace más de cien años que» es *há mais de cem anos*. *Desde* pide una fecha: *desde 1899*."],
      ["Academia Brasileira de Letras, *fundada*", "fundado", "Lo que se fundó es *a Academia*, no Machado: *fundada*."]
    ],
    "c-burle": [
      ["do calçadão *são* feitas de pedra", "estão", "«Están hechas de» es *são feitas de*: el material va con *ser*."],
      ["uma praça lisboeta *em que* a forma", "que", "La forma está **en** la plaza: hace falta la preposición, *em que*."],
      ["As ondas já *existiam* no começo", "existiram", "Lo que ya estaba antes del cambio de 1970: fondo, imperfeito."],
      ["mas *as* colocou paralelas", "lhes", "Colocó las olas: objeto directo, *as*."],
      ["que parecem pinturas quando *são vistos*", "veem", "Los dibujos no ven, los ven: pasiva, *são vistos*."],
      ["mas ficou famoso *pelos* jardins", "para os", "El motivo de la fama va con *por*: *por* + *os* = *pelos*."],
      ["O sítio *onde* ele morava", "que", "Se vive **en** un lugar: *onde* o *em que*. *Que* solo no alcanza."]
    ],
    "c-niemeyer": [
      ["mas foi JK quem *a* tirou do papel", "lhe", "Sacó del papel la idea: objeto directo, *a*."],
      ["que já *tinha* trabalhado com JK", "tem", "Anterior a Brasília, ya pasado: *tinha trabalhado*. *Tem trabalhado* llega hasta hoy."],
      ["o Palácio da Alvorada: *tudo* foi construído", "todo", "Va solo y junta la lista: *tudo*. *Todo* acompaña a un nombre: *todo dia*."],
      ["que uma cidade inteira *ficasse* pronta", "fique", "*Acharam impossível que* está en pasado: subjuntivo también en pasado, *ficasse*."],
      ["não era o ângulo reto que *o* atraía", "lhe", "*Atrair alguém*: objeto directo, *o*, donde el castellano puede decir «le»."],
      ["Se você *estiver* no Rio, não precisa", "estivesse", "Algo que puede pasar, con *precisa* en presente: futuro do subjuntivo."],
      ["essas curvas: *do* outro lado da baía", "ao", "«Al otro lado» es *do outro lado*, con *de*."]
    ],
    "c-abolicao": [
      ["tantos africanos escravizados *quanto* o Brasil", "que", "Igualdad: *tantos… quanto*. *Que* va con *mais* y *menos*."],
      ["na zona portuária, *desembarcaram* centenas", "desembarcou", "El sujeto viene después y es plural: *centenas de milhares*."],
      ["a Lei do Ventre Livre declarou livres *os* filhos", "aos", "*Declarar alguém livre*: objeto directo, sin la *a* del castellano."],
      ["Se não *tivesse* havido a pressão", "teria", "Detrás de *se* no va el condicional: *se não tivesse havido*."],
      ["Muitos historiadores *veem* aí uma", "vêm", "*Ver*: *eles veem*. *Vêm*, con una sola *e*, es de *vir*, «vienen»."],
      ["*Já* a ideia de que a feijoada", "Ainda", "*Já* al empezar opone un tema al anterior: «en cambio, la idea…». *Ainda* es «todavía»."],
      ["pratos de feijão com carnes já *existiam*", "existiram", "Lo que ya había antes: fondo, imperfeito."]
    ],
    "c-1922": [
      ["*Havia* poemas de Mário", "Haviam", "«Había» no tiene plural: *havia poemas*, *havia quadros*."],
      ["A ideia era provocadora: *assim como*", "assim que", "Compara: «así como». *Assim que* es «apenas», «en cuanto»."],
      ["a cultura europeia e *transformá-la* em algo", "transformar-lhe", "Se transforma la cultura: objeto directo, *-la* detrás de la *-r* que cae."],
      ["segundo a tradição, *foi comido* pelos indígenas", "comeu", "Al obispo se lo comieron: pasiva, con el agente en *pelos*."],
      ["desde 1995 *pertence* a um colecionador", "pertenceu", "*Desde 1995* y sigue hoy: presente."],
      ["A antropofagia *voltaria* nos anos 1960", "voltará", "Futuro visto desde los años veinte, pero ya pasado para nosotros: *voltaria*."]
    ],
    "c-clarice": [
      ["para o Rio, *onde* estudou Direito", "aonde", "Estudió **en** Río: *onde*. *Aonde* es para el movimiento: *aonde você vai?*"],
      ["a crítica se espantou: *ninguém* escrevia", "nenhum", "«Nadie» es *ninguém*. *Nenhum* acompaña a un nombre: *nenhum escritor*."],
      ["e esse encontro banal *vira* uma crise", "fica", "Una cosa se convierte en otra: *virar* + nombre. *Ficar* va con estados."],
      ["como contar uma vida *tão* pequena", "tanto", "Delante de un adjetivo, *tão*. *Tanto* va con un nombre o un verbo."],
      ["um dia antes de *fazer* 57 anos", "cumprir", "«Cumplir años» es *fazer anos*. *Cumprir* es para promesas y leyes."],
      ["Se você *encontrar* uma citação", "encontrasse", "Puede pasar, y sigue una orden, *desconfie*: futuro do subjuntivo."]
    ],
    "c-chico": [
      ["sem que um censor a *aprovasse*", "aprovava", "*Sem que* pide siempre subjuntivo, y acá en pasado."],
      ["quando *perceberam* quem era", "perceberem", "Ya pasó: perfeito. *Quando perceberem* mira al futuro."],
      ["ele pede ao Pai que *afaste* dele", "afastasse", "*Pede* está en presente: subjuntivo presente. *Afastasse* iría con *pediu*."],
      ["vetar qualquer canção que *tivesse* o nome", "tenha", "*Passaram a vetar* es pasado: el subjuntivo también, *tivesse*."],
      ["antes que a farsa *fosse* descoberta", "foi", "*Antes que* pide siempre subjuntivo."],
      ["aprendeu a ler *nas* entrelinhas", "entre as", "«Leer entre líneas» es *ler nas entrelinhas*: la palabra ya trae el *entre*."]
    ],
    "c-freire": [
      ["cerca de trezentos trabalhadores *aprenderam*", "têm aprendido", "*Em 1963*, un hecho cerrado: perfeito. *Têm aprendido* es «vienen aprendiendo»."],
      ["Freire foi *preso* e partiu", "prendido", "Con *ser*, el participio corto: *foi preso*. *Prendido* va con *ter*."],
      ["“educação bancária”, *em que* o professor", "que", "El profesor ya es el sujeto; la educación entra con *em*: *em que*."],
      ["no aluno como se ele *fosse* um cofre", "for", "*Como se* compara con algo irreal: siempre imperfeito do subjuntivo."],
      ["Uma frase *muito* compartilhada", "muita", "Delante de un participio o adjetivo, *muito* es «muy» y no cambia."],
      ["de uma ideia *que* ele desenvolve", "de que", "*Desenvolver uma ideia*, directo: *que*, sin preposición."],
      ["Educação Brasileira; *mesmo assim*, poucos", "por isso", "Homenaje oficial, y aun así peleas: contraste. *Por isso* daría una consecuencia."]
    ],
    "c-freyre": [
      ["que mudou a maneira *como* o Brasil", "que", "«La manera en que» es *a maneira como* (o *em que*). *Que* solo no alcanza."],
      ["então dominantes, segundo *as quais*", "que", "Detrás de *segundo* no va *que*: *segundo as quais*, por *as teorias*."],
      ["a mestiçagem não era um defeito, *mas*", "porém", "Es el «sino»: *não… mas…*. *Porém* es «sin embargo» y no corrige."],
      ["era tão nova *quanto* as ideias", "que", "Igualdad: *tão… quanto*. *Que* va con *mais* y *menos*."],
      ["o preconceito racial no Brasil *era* real", "fosse", "*Mostrar que* da el hecho por cierto: indicativo."],
      ["*Por que*, então, ainda se lê", "Porque", "En una pregunta va separado: *por que*. *Porque* junto es la respuesta."],
      ["colônia e porque, *gostemos* ou não", "gostamos", "«Nos guste o no»: subjuntivo, *gostemos ou não*."],
      ["inventou boa parte das imagens *com que*", "que", "Brasil se piensa **con** esas imágenes: la preposición va delante, *com que*."]
    ],
    "c-camoes": [
      ["em 1498, Vasco da Gama *chegou* a Calecute", "chegara", "Es el paso siguiente del relato: perfeito. *Chegara* contaría algo anterior."],
      ["um território que *viria* a se chamar", "veria", "*Vir a* + infinitivo, «llegaría a llamarse»: de *vir*, *viria*. *Veria* es de *ver*."],
      ["menciona o naufrágio, *mas* a imagem", "portanto", "El naufragio está en el poema, pero la escena es leyenda: contraste."],
      ["o cabo das Tormentas, ameaça *os* navegantes", "aos", "*Ameaçar alguém*: objeto directo, sin la *a* del castellano."],
      ["Camões é para o português *o que* Cervantes", "o qual", "«Lo que» es *o que*. *O qual* retoma un nombre ya dicho."],
      ["criado por Portugal e *pelo* Brasil", "por", "*Portugal* va sin artículo, pero *o Brasil* lo lleva: *por* + *o* = *pelo*."]
    ],
    "c-sergio": [
      ["historiador paulista que *vivera* em Berlim", "viveria", "Fue en los años veinte, antes del libro de 1936: *vivera* = *tinha vivido*."],
      ["coração: o homem cordial é *aquele* que age", "aquilo", "Es una persona: *aquele que*, «el que». *Aquilo que* es «lo que»."],
      ["*Daí* a dificuldade de construir", "Aí", "«De ahí la dificultad»: *daí* = *de* + *aí*. Sin el *de* sería solo «ahí»."],
      ["a vontade de chamar até *as* autoridades", "às", "*Chamar alguém*: objeto directo, sin *a* y sin crase."],
      ["pelo primeiro nome: tudo isso *seria*", "fosse", "Lo que se le atribuye a una idea ajena: condicional. Nada pide subjuntivo."],
      ["com o autor, que respondeu *esclarecendo*", "esclarecido", "Cómo respondió: gerundio. *Esclarecido* sería algo ya aclarado."],
      ["o próprio autor tentou *desfazer*", "de desfazer", "*Tentar* va directo con el infinitivo. El «de» es de «tratar de»."]
    ],
    "c-vieira": [
      ["chegou *à* Bahia com seis anos", "a", "*A Bahia* lleva artículo: *a* + *a* = *à*. Con un masculino sería *ao*: *chegou ao Rio*."],
      ["os colonos não queriam *ouvi-lo*", "ouvir-lhe", "*Ouvir alguém*: objeto directo, *-lo*, y la *-r* se cae."],
      ["A sua posição, *porém*, tem limites", "portanto", "Defendía a unos y aceptaba la esclavitud de otros: contraste, *porém*."],
      ["aos escravizados da Bahia, *pedia-lhes*", "pedia-os", "*Pedir algo a alguém*: la paciencia es lo pedido; a ellos, *lhes*."],
      ["a fundar, ideia ligada *às* trovas", "as", "*Ligada a* + *as trovas* = *às trovas*. Con un masculino sería *aos*."],
      ["tantas palavras produzem *tão* pouco", "tanto", "Delante de *pouco*, *tão*: «tan poco». *Tanto* va con un nombre o un verbo."]
    ],
    "c-1755": [
      ["do Tejo, fugindo dos *desabamentos*", "desabafos", "*Desabar* + *-mento*: derrumbe. *Desabafo* es un desahogo."],
      ["do ouro do Brasil, *ficou* em ruínas", "virou", "Quedar en un estado: *ficar em*. *Virar* iría sin *em*: *virou ruína*."],
      ["Há quem *considere* 1755", "considera", "*Há quem*, «hay quien», pide subjuntivo."],
      ["com questionários enviados *às* paróquias", "as", "*Enviar algo a*: *a* + *as paróquias* = *às*. Con masculino sería *aos*."],
      ["*Atribui-se* a ele a frase", "Atribuem-se", "Lo que se atribuye es *a frase*, singular."],
      ["mas não há prova de que a *tenha* dito", "tem", "*Não há prova de que* pone el hecho en duda: subjuntivo."],
      ["no seu governo, em 1763, *que* a capital", "quando", "Para destacar algo: *foi… que*, siempre con *que*. El castellano dice «fue… cuando»."]
    ],
    "c-darcy": [
      ["fez tanta coisa *que* é difícil", "quanto", "Es una consecuencia: *tanto… que*. *Tanto… quanto* compara."],
      ["e 1950, viveu *longos* períodos", "largos", "«Largos» es *longos*. *Largo*, en portugués, es «ancho»."],
      ["nem como africanos: eram, *por assim dizer*", "por dizer assim", "«Por decirlo así» tiene orden fijo: *por assim dizer*."],
      ["do autor, sempre tratou *o* povo como", "ao", "*Tratar alguém*: objeto directo, sin la *a* del castellano."],
      ["o tom final é de esperança: o Brasil *seria*", "fosse", "Lo que plantea el autor, sin darlo por hecho: condicional. Nada pide subjuntivo."],
      ["muitos criticam o livro *por* ser", "para", "El motivo de la crítica: *por* + infinitivo. *Para* sería la finalidad."],
      ["em nome de povos *que* o autor", "a que", "*Observar alguém*: objeto directo, *que*, sin la *a* del castellano."]
    ],
    "c-pessoa": [
      ["poetas do século XX — *ou melhor*, vários", "ou seja", "Corrige lo dicho: no uno, varios. *Ou seja* explica lo mismo con otras palabras."],
      ["ver as coisas sem pensar *nelas*", "delas", "*Pensar em*: *em* + *elas* = *nelas*."],
      ["escreve odes clássicas *à* maneira de", "a", "Locución con nombre femenino, *à maneira de*: lleva crase, como *à moda de*."],
      ["um “semi-heterônimo”, *a quem* Pessoa", "que", "*Atribuir algo a alguém*: la preposición va delante, y con personas *quem*."],
      ["os estudiosos, *examinando* os manuscritos", "examinados", "Son ellos los que examinan: gerundio. *Examinados* serían los revisados."],
      ["não é invenção sua: Pessoa *a* apresenta", "lhe", "Presenta la frase: objeto directo, *a*."],
      ["talvez o verdadeiro Pessoa *seja*", "é", "*Talvez* delante del verbo pide subjuntivo."]
    ],
    "c-cravos": [
      ["Portugal viveu *sob* uma ditadura", "sobre", "«Bajo» es *sob*. *Sobre* es «encima de» o «acerca de»."],
      ["e, em 1932, *tornou-se* chefe", "virou-se", "«Llegar a ser» es *tornar-se* (o *virar*, sin *se*). *Virou-se* es «se dio vuelta»."],
      ["A guerra *durou* treze anos", "durava", "Trece años contados, de principio a fin: perfeito."],
      ["cansados da guerra, que *puseram* fim", "puserem", "Ya pasó: perfeito, *puseram*. *Puserem* es futuro do subjuntivo."],
      ["deu uma flor a um soldado, *que* a colocou", "quem", "Sin preposición va *que*, también con personas. El castellano acepta «quien»."],
      ["“retornados” chegaram *a* Portugal", "ao", "*Portugal* va sin artículo: *a Portugal*. *O Brasil* sí lo lleva: *ao Brasil*."],
      ["Chico Buarque saudou *a* revolução", "à", "*Saudar algo*: objeto directo, sin crase."]
    ],
    "c-damatta": [
      ["dois intelectuais olharam *para o* Brasil", "ao", "«Mirar a» es *olhar para*."],
      ["entre o indivíduo, sujeito *às* leis", "as", "*Sujeito a* + *as leis* = *às leis*. Con un masculino sería *aos*."],
      ["dá-se um jeito. DaMatta não *o via*", "via-o", "*Não* atrae el pronombre adelante del verbo: *não o via*."],
      ["o que não significa que o *considerasse*", "considerava", "*Não significa que* niega la idea: subjuntivo."],
      ["estavam fora do lugar, mas *nem por isso*", "por isso", "Funcionaban igual, *serviam de ornamento*: «no por eso dejaban de»."],
      ["a relação dominante não era o contrato, *e sim*", "mas também", "Es el «sino»: *não… e sim…*. *Mas também* iría detrás de *não só*."],
      ["*Lidos* juntos, DaMatta", "Lendo", "A ellos los leen: participio. Con *lendo* serían ellos los que leen."]
    ],
    "c-saramago": [
      ["nas noites quentes de verão *dormia*", "dormiu", "Las noches de verano, siempre: costumbre, imperfeito."],
      ["Saramago não chegou *à* universidade", "a", "*Chegar a* + *a universidade* = *à*. Con un masculino sería *ao*."],
      ["e jornalista. Só *se tornou* um", "tornou-se", "*Só* delante del verbo atrae el pronombre: *só se tornou*."],
      ["o ritmo da fala e obriga *o* leitor", "ao", "*Obrigar alguém a fazer*: la persona va directa, sin la *a* del castellano."],
      ["literário europeu, alegando que *ofendia*", "ofendesse", "*Alegar que* afirma algo: indicativo."],
      ["O leitor brasileiro encontra *neles*", "deles", "Encuentra palabras **en** los libros: *em* + *eles* = *neles*."]
    ],
    "c-saudade": [
      ["o que a saudade diz *de uma vez só*", "de vez", "Todo junto, «de una sola vez». *De vez* es «definitivamente»."],
      ["os portugueses pensam a saudade *há* muito tempo", "desde", "«Desde hace mucho» es *há muito tempo*. *Desde* pide una fecha."],
      ["o rei D. Duarte *dedicou-lhe* um capítulo", "dedicou-a", "El capítulo es lo dedicado; a la *saudade*, indirecto, *lhe*."],
      ["escrito *logo depois* da Revolução", "logo", "«Luego de» es *logo depois de*. *Logo* solo es «enseguida» o «por lo tanto»."],
      ["gêneros que *vieram* do Brasil", "viram", "«Vinieron» es *vieram*, de *vir*. *Viram* es «vieron», de *ver*."],
      ["“que saudade!”, “vim *matar* a saudade”", "quitar", "Volver a ver lo que se extraña es *matar a saudade*. *Quitar* es saldar una deuda."],
      ["e já sabe que, se um dia *voltar*", "voltasse", "Puede pasar, y sigue *vai ter*: futuro do subjuntivo."]
    ],
    "c-mia": [
      ["Mas o futuro da língua talvez se *decida*", "decide", "*Talvez* delante del verbo pide subjuntivo."],
      ["Angola e Moçambique terão, ao *longo*", "largo", "«A lo largo de» es *ao longo de*. *Largo* es «ancho»."],
      ["língua materna de uma minoria, embora *seja*", ["é", "for"], "*Embora* pide siempre subjuntivo presente o pasado. *For* va con *se* o *quando*."],
      ["são as palavras que ele inventa, *fundindo*", "fundidas", "Cómo las inventa él: gerundio. *Fundidas* serían ellas, ya hechas."],
      ["mas uma língua que também *se tornou*", "tornou-se", "*Que* y *também* atraen el pronombre adelante del verbo."],
      ["do português; desde 2019, a morna *é*", "foi", "*Desde 2019* y sigue hoy: presente."],
      ["Mia Couto *recebeu* o Prêmio Camões", "tem recebido", "*Em 2013*, una sola vez: perfeito. *Tem recebido* sería «viene recibiendo»."]
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
