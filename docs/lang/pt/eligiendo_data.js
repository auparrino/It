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
    "w-02": [
      ["A sala *tem* um sofá", "há", "Hay sujeto, *a sala*: va *ter*. *Há* quiere decir «hay» y no lleva sujeto."],
      ["*Há* também muitos livros", "Têm", "«Hay» no tiene plural: *há muitos livros*. *Têm* es «ellos tienen»."],
      ["Há *pães*, limões", "pões", "*Pão* hace como «panes»: *pães*. El *-ões* es de *limões*; *pões* es «ponés»."],
      ["*O* leite é para o café", "A", "*Leite* es masculino en portugués: *o leite*, al revés que «la leche»."],
      ["a gente vê *uma* árvore grande", "um", "*Árvore* es femenino: *uma árvore*, al revés que «un árbol»."],
      ["E os animais? *Há* só um", "Está", "«Hay uno solo»: *há*. *Está* ubica algo que ya se nombró."]
    ],
    "w-03": [
      ["*Na* esquina tem uma padaria", "À", "Dónde está algo: *em* + *a* = *na*. *À* es *a* + *a*, «a la»."],
      ["Ao lado *da* padaria há uma farmácia", "à", "«Al lado de» = *ao lado de*, y *de* + *a* = *da*."],
      ["*No* boteco estão sempre os vizinhos", "Ao", "«En el» = *no* (*em* + *o*): *estar no boteco*. *Ao* es «al»."],
      ["*Pela* janela do meu quarto vejo", "Para a", "Se mira a través de la ventana: *por* + *a* = *pela*."],
      ["*Aos* domingos, a rua é das crianças", "Os", "«Los domingos» lleva *a*: *aos domingos*. *Os domingos* solo sería el sujeto."],
      ["há música *nos* bares da rua", "aos", "Dónde hay música: *em* + *os* = *nos*. *Aos* es «a los»."]
    ],
    "w-04": [
      ["Há turistas franceses, ingleses, *alemães*", "alemãs", "Masculino, como *franceses* e *ingleses*: *alemão → alemães*. *Alemãs* es el femenino."],
      ["agora é um *pouco* carioca", "pouca", "*Um pouco* no cambia delante de un adjetivo, aunque se hable de Sofía."],
      ["e é *muito* alegre", "muita", "Delante de un adjetivo, *muito* es «muy» y no cambia: *muito alegre*."],
      ["há uma família *portuguesa*", "português", "*Família* es femenino: *-ês → -esa*, *portuguesa*."],
      ["tem um chapéu *amarelo* enorme", "amarela", "Lo amarillo es *o chapéu*, no la madre: masculino."]
    ],
    "w-05": [
      ["É designer e *desenha* logotipos", "desenho", "Se habla de Sofía: *ela desenha*. *Desenho* es «yo dibujo», o «el dibujo»."],
      ["Depois, *bebe* um café forte", "beba", "*Beber* es de *-er*: *ela bebe*. La *-a* es de los verbos en *-ar*: *ela acorda*."],
      ["A Bia não trabalha *em* casa", "na", "La casa de uno va sin artículo: *em casa*, como en castellano."],
      ["a Bia *escreve* tudo num caderno", "escreva", "*Escrever* es de *-er*: *ela escreve*, con *-e*."],
      ["elas cozinham, *comem* na varanda", "comam", "*Comer* es de *-er*: *comem*. El *-am* es de los verbos en *-ar*, como *cozinham*."]
    ],
    "w-06": [
      ["*põe* a prancha na areia", "pode", "Poner es *pôr*: *ele põe*. *Pode* es de *poder*."],
      ["A Sofía não *sabe* surfar", "conhece", "Saber hacer algo: *saber* + verbo. *Conhecer* va con personas y lugares."],
      ["com a Bia e *traz* um sanduíche", "trás", "Traer es *trazer*: *ela traz*, con *z*. *Trás* (detrás) suena igual."],
      ["e *veem* os surfistas", "vêm", "*Ver*: *eles veem*, con dos *e*. *Vêm* es de *vir* (venir)."],
      ["\"*Posso*, sim!\", diz o João", "Pode", "Le preguntan *você pode?* y João contesta por él: *eu posso*."],
      ["todo mundo *aplaude*", "aplaudem", "*Todo mundo* es singular, aunque sean muchos: *aplaude*."]
    ],
    "w-07": [
      ["*Às* nove e meia, ela tem", "São", "A qué hora pasa algo: *às nove e meia*. *São nove e meia* dice qué hora es."],
      ["*Na* terça, às duas da tarde", "A", "«El martes» lleva *em*: *em* + *a* = *na terça*."],
      ["a Bia faz trinta e *um* anos", "uma", "*Um / uma* concuerda también dentro del número: *anos* es masculino."],
      ["as *duas* vão a um show", "dois", "Son dos mujeres, Sofía y Bia: *as duas*. *Dois* es masculino."],
      ["o ingresso custa *cento* e vinte reais", "cem", "*Cem* va solo; con algo detrás, *cento*: *cento e vinte*."],
      ["Dez *para* as dez", "menos", "Las diez menos diez = *dez para as dez*: lo que falta *para* la hora."]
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
    "w-09": [
      ["a Sofía e a Bia vão *a* Niterói", "ao", "*Niterói* va sin artículo: *a Niterói*. *Ao* tiene un *o* de más."],
      ["Pegam o metrô *em* Botafogo", "no", "*Botafogo* va sin artículo: *em Botafogo*. Distinto de *no Rio*."],
      ["vão *a* pé até a Praça XV", "de", "Los transportes van con *de*, pero caminando es *a pé*."],
      ["passam *pela* orla e sobem", "para a", "Por dónde se pasa: *por* + *a* = *pela*. *Para a* sería el destino."],
      ["Voltam *de* ônibus pela ponte", "em", "«En colectivo» = *de ônibus*: el transporte va con *de*."],
      ["a gente *volta* de barca", "voltamos", "*A gente* lleva el verbo en singular: *a gente volta*."]
    ],
    "w-10": [
      ["*Esta* aqui sou eu", "Aquela", "*Aqui* dice que está cerca de quien habla: *esta*. *Aquela* es la que está lejos."],
      ["aquela senhora de chapéu é a mãe *dele*", "dela", "Es la madre de él, *o meu pai*: *dele* concuerda con el dueño, no con *mãe*."],
      ["E *este* rapaz?", "isto", "Con un sustantivo detrás, *este*. *Isto* va solo: *o que é isto?*"],
      ["E *as suas fotos*, Sofía?", "as fotos dela", "Le habla a Sofía: *as suas*, «las tuyas». *Dela* sería de otra mujer."],
      ["*Nesta* estão os meus pais", "Esta", "«En esta están»: *em* + *esta* = *nesta*."]
    ],
    "w-11": [
      ["a Sofía e a Bia *foram* a Paraty", "vão", "*No fim de semana passado*: ya pasó. *Ir* en perfeito: *foram*."],
      ["e *chegaram* de ônibus", "chegarão", "Pasado, como *saíram*: *-aram*. *Chegarão*, con *-ão*, es «llegarán»."],
      ["andaram *pelas* ruas de pedra", "para as", "El recorrido va con *por*: *por* + *as* = *pelas*."],
      ["*comeram* peixe com banana", "comem", "Va con *beberam*, que ya es pasado: *comeram*."],
      ["De tarde, *fizeram* um passeio", "fazem", "*Fazer* en pasado cambia de raíz: *fizeram*. *Fazem* es presente."],
      ["No domingo *choveu* o dia todo", "chove", "Se cuenta algo terminado, como *não ficaram tristes*: *choveu*."]
    ],
    "w-12": [
      ["*se veste* e vai ao mercado", "veste", "Se viste a sí misma: *se vestir*, con el pronombre delante. *Veste* solo pide qué prenda."],
      ["*ponha* numa panela", "põe", "La receta escrita va con *anote*, *ponha*, *cozinhe*. *Põe* es de la charla."],
      ["e *mexa* sempre, sem parar", "mexe", "Es una orden, como *cozinhe*: *mexer* es de *-er* y cambia a *-a*, *mexa*."],
      ["*Espere* esfriar", "Espera", "Sigue la receta escrita: *-ar* cambia a *-e*, *espere*. *Espera* es de la charla."],
      ["passe manteiga nas mãos, *faça* bolinhas", "faz", "En la receta, como *passe*: el *eu faço* da *faça*. *Faz* es de la charla."],
      ["A Sofía *se diverte*", "diverte", "La que se divierte es ella: *se divertir*. *Diverte* solo es divertir a otro."]
    ],
    "w-13": [
      ["Ela não *foi* ao Sambódromo", "vai", "Va con *preferiu*: es pasado. *Ir* en perfeito: *foi*."],
      ["e *estão* por toda a cidade", "são", "Dónde están los blocos: *estar*. Cómo son (*de graça*) va con *ser*."],
      ["No sábado, *acordou* às sete", "se acordou", "Despertarse es *acordar*, sin *se*: *acordou às sete*."],
      ["e *dançaram* sob o sol forte", "dançarão", "Pasado, como *cantaram*: *-aram*. *Dançarão* es «bailarán»."],
      ["e o João, *uma* de sereia", "um", "Falta repetir *fantasia*, que es femenino: *uma (fantasia) de sereia*."],
      ["Amanhã a gente *vai* às Carmelitas", "vamos", "*A gente* va con el verbo en singular: *a gente vai*."]
    ],
    "w-14": [
      ["Ela gosta *do feijão preto*", "o feijão preto", "*Gostar* pide siempre *de*: *de* + *o feijão* = *do feijão*."],
      ["A Bia gosta *de* tudo", "em", "Todo lo que gusta va detrás de *de*: *gostar de tudo*."],
      ["O seu Manuel lembra *de* Portugal", "em", "Acordarse de algo: *lembrar de*. *Em* va con *pensar*: *pensar em*."],
      ["A Sofía pensa *na* mãe dela", "da", "*Pensar* pide *em*: *em* + *a* = *na mãe*."],
      ["Acredito *em* você", "a", "«Te creo» = *acredito em você*: *acreditar* pide *em*, no *a*."],
      ["aqui você precisa *de feijoada*", "feijoada", "Necesitar algo es *precisar de*: con un sustantivo, el *de* no se cae."]
    ],
    "w-15": [
      ["Quando a Dona Lúcia *era* menina", "foi", "La edad es el fondo de lo que se cuenta: imperfeito, *era menina*."],
      ["Todos os dias *pegava* o bonde", "pegou", "*Todos os dias* marca una costumbre: imperfeito, *pegava*."],
      ["as crianças *faziam* barulho", "fizeram", "Pasaba cada día, como *cantavam*: imperfeito, *faziam*."],
      ["e as famílias *iam* à praia", "foram", "*Naquela época*, lo que se hacía siempre: imperfeito de *ir*, *iam*."],
      ["Um dia, o pai *chegou* em casa", "chegava", "*Um dia* abre un hecho único: perfeito, *chegou*."],
      ["a família inteira *ouviu* os programas", "ouvia", "Fue ese día, como *foi uma festa*: un hecho, *ouviu*."]
    ],
    "w-16": [
      ["comprou-*a* na hora", ["lhe", "la"], "Comprar algo, *a bolsa*: directo, *a*. El *la* solo va tras *-r, -s, -z*: *comprá-la*."],
      ["mostrou-*lhe* a bolsa", "o", "Mostrarle algo a alguien: *a bolsa* es lo que se muestra; João, *lhe*."],
      ["Você *me* conhece bem", "mim", "Pegado al verbo va *me*. *Mim* solo aparece tras preposición: *para mim*."],
      ["Vou buscá-*lo* agora", ["o", "lhe"], "*Buscar* + *o*: la *-r* se cae y el pronombre pasa a *lo*, *buscá-lo*."],
      ["está escrito \"eu *o* vi\"", "lhe", "Ver a alguien es directo: *eu o vi*. *Lhe* es para «a él»: *eu lhe disse*."]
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
    "w-18": [
      ["chega ao Rio *na* sexta", "a", "«El viernes» = *na sexta*: *em* + *a*."],
      ["Eu gostaria *de reservar* um quarto", "reservar", "*Gostar* pide *de* también para pedir: *gostaria de reservar*."],
      ["Vocês *teriam* um quarto", "tiveram", "Pregunta con cortesía: condicional, *teriam*. *Tiveram* es «tuvieron»."],
      ["Ele *ficaria* duas noites", "ficou", "Todavía no fue: es una posibilidad, *ficaria*. *Ficou* ya pasó."],
      ["Eu *poderia* fazer quinhentos", "pude", "Es una oferta: condicional, *poderia*. *Pude* es algo que ya logré."],
      ["Eu *iria* ao boteco da esquina", "irei", "Aconseja: «yo iría». *Irei* es «iré», y el que va no es él."],
      ["Muito *obrigada*", "obrigado", "La que agradece es Sofía: *obrigada* concuerda con quien habla."]
    ],
    "w-19": [
      ["São Paulo é *maior* do que o Rio", "mais grande", "*Grande* tiene su propio comparativo: *maior*, nunca *mais grande*."],
      ["com mais *de* onze milhões", "do que", "Delante de una cantidad, *mais de*. *Mais do que* compara dos cosas."],
      ["mas o trânsito é *pior*", "mais ruim", "*Ruim* tiene su propio comparativo: *pior*, sin *mais*."],
      ["O Rio é menor, *mas* é lindíssimo", "mais", "«Pero» es *mas*, sin *i*. *Mais* quiere decir «más»."],
      ["trabalham *tanto* quanto os cariocas", "tão", "Con un verbo, *tanto quanto*. *Tão* va delante de un adjetivo: *tão grande quanto*."],
      ["em São Paulo a pizza é *melhor*", "mais boa", "*Bom / boa* hace *melhor*; *mais boa* es error, como «más buena»."]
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
    "w-21": [
      ["porque tenho *recebido* projetos", "recebidos", "Con *ter*, el participio no cambia, aunque *projetos* sea plural."],
      ["*Tenho* estudado português", "Tinha", "Lo viene haciendo hasta hoy: *tenho estudado*. *Tinha estudado* es antes de otro pasado."],
      ["Você lembra *da* viagem a Paraty", "na", "*Lembrar* pide *de*: *de* + *a viagem* = *da*."],
      ["a dona já *tinha preparado* um bolo", "tem preparado", "Fue antes de *quando chegamos*: *tinha* + participio, «había preparado»."],
      ["a Bia já *tinha feito* o jantar", ["fez", "tem feito"], "La cena estaba hecha antes de *quando voltei*: *tinha feito*, «había hecho»."],
      ["*tem chovido* muito", "tinha chovido", "Llueve hasta hoy, como *tem estado estranho*: *tem chovido*, «viene lloviendo»."],
      ["nunca *tinha visto* um março assim", "tem visto", "Antes de este marzo, nunca: *tinha visto*. *Tem visto* sería «viene viendo»."]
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
      ["prefere a intimidade *à* distância", "do que a", "*Preferir* una cosa *a* otra: *a* + *a distância* = *à*. Nunca *do que*."],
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
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
