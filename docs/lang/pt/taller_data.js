/*
 * «Taller» (docs/js/taller.js): del portugués, lo que se parece tanto que
 * engaña: me y te delante del verbo que los lleva («vou te ligar»), las
 * palabras iguales con la fuerza en otro lado, y las formas que el castellano
 * perdió: «quando eu for», «para eles lerem».
 * Control: node tools/lib/test_taller.js
 */
(function (root) {
  "use strict";
  root.TALLER_DATA = {
    lugar: [
      [12, 3, "Eu {me} levanto cedo.", "Me levanto temprano.", "*Me* va entre *eu* y el verbo."],
      [12, 3, "Como você {se} chama?", "¿Cómo te llamás?", "*Se* va delante del verbo, también en la pregunta."],
      [12, 11, "Você pode {me} ligar?", "¿Me podés llamar?", "En castellano «me» salta adelante; en Brasil se queda con *ligar*."],
      [16, 1, "Ela {me} deu um presente.", "Me dio un regalo.", "*Me* va delante del verbo."],
      [16, 1, "Eu {te} ligo amanhã.", "Te llamo mañana.", "*Te* va delante del verbo."],
      [16, 3, "Eu vi {ele} ontem.", "Lo vi ayer.", "Al hablar, *ele* va detrás del verbo, donde iría el nombre."],
      [15, 4, "Eu {estava} dormindo quando você ligou.", "Estaba durmiendo cuando llamaste.", "*Estava* va delante de *dormindo*, como en castellano."],
      [20, 2, "Não vi {ninguém}.", "No vi a nadie.", "*Ninguém* detrás del verbo, con *não* adelante."],
      [20, 3, "Eu também {não}.", "Yo tampoco.", "«Tampoco» son dos palabras, y *não* va al final."],
      [20, 5, "O bolo está bom {demais}!", "¡La torta está buenísima!", "*Demais* va detrás, al revés que «demasiado»."],
      [20, 5, "Ela fala {demais}.", "Habla demasiado.", "*Demais* va detrás del verbo."],
      [21, 4, "Ainda {não} almocei.", "Todavía no almorcé.", "Igual que en castellano: *ainda não*."],
      [21, 4, "Você {já} foi à Bahia {}?", "¿Ya fuiste a Bahía?", "*Já* va delante del verbo; al hablar también se oye al final."],
      [21, 0, "Tenho {trabalhado} muito.", "Vengo trabajando mucho.", "Las dos piezas van juntas."],
      [21, 6, "Acabei {de} chegar.", "Acabo de llegar.", "*Acabar de*: *de* va entre los dos verbos."],
      [25, 1, "A pessoa {com} quem falei é a Ana.", "La persona con la que hablé es Ana.", "*Com* va delante de *quem*."],
      [25, 3, "Não entendi {o} que ele disse.", "No entendí lo que dijo.", "«Lo que» es *o que*."],
      [25, 4, "O filme {de} que gostei é brasileiro.", "La película que me gustó es brasileña.", "*Gostar de*: ese *de* va delante de *que*."],
      [25, 6, "O escritor {cujo} livro li é baiano.", "El escritor cuyo libro leí es de Bahía.", "*Cujo* va pegado a *livro*, sin artículo."],
      [29, 3, "Falo devagar para {eles} entenderem.", "Hablo despacio para que ellos entiendan.", "Entre *para* y el verbo va quién lo hace."],
      [32, 0, "Aqui {se} fala espanhol.", "Acá se habla castellano.", "*Se* va delante del verbo."],
      [32, 2, "Não {se} aceitam cartões.", "No se aceptan tarjetas.", "Con *não*, *se* va siempre delante del verbo."],
      [33, 2, "Não {me} disseram nada.", "No me dijeron nada.", "*Não* atrae a *me*: va delante del verbo."],
      [33, 2, "O livro que {me} deram é ótimo.", "El libro que me dieron es buenísimo.", "*Que* atrae a *me*: va delante del verbo."],
      [33, 5, "Vou {te} ligar amanhã.", "Te voy a llamar mañana.", "«Te voy a» da vuelta el orden: *vou te*."],
      [33, 5, "Ela {} tinha {me} dito isso.", "Ella me había dicho eso.", "En Brasil, *me* va con *dito*; delante de *tinha* es muy formal."],
      [38, 8, "Foi a Bia {que} me contou.", "Fue Bia la que me contó.", "«La que» es *que* solo."],
      [38, 8, "Eu é {que} não vou!", "¡Yo sí que no voy!", "*É que* va junto, detrás de *eu*."],
      [38, 9, "Dá {para} ir a pé.", "Se puede ir a pie.", "*Dar para*: *para* va delante del otro verbo."],
      [42, 8, "O preço vem {subindo} muito.", "El precio viene subiendo mucho.", "*Vem* y *subindo* van juntos."]
    ],
    fuerza: [
      [1, 8, "te·le·*fo*·ne", "teléfono", "En castellano va en «lé»; en portugués, en *fo*."],
      [1, 8, "fu·te·*bol*", "fútbol", "La fuerza va al final."],
      [1, 8, "li·*mi*·te", "límite", "En castellano va en «lí»; en portugués, en *mi*."],
      [1, 8, "a·ca·de·*mi*·a", "gimnasio; academia", "La fuerza va en la *i*, como en «María», y no se escribe tilde. En castellano va en «de»."],
      [1, 8, "de·mo·cra·*ci*·a", "democracia", "La fuerza va en la *i*, al revés que en castellano."],
      [1, 8, "bu·ro·cra·*ci*·a", "burocracia", "Igual que *democracia*: la fuerza va en la *i*."],
      [1, 8, "a·ba·ca·*xi*", "ananá", "Las que terminan en *-i* y no tienen tilde llevan la fuerza al final. *Táxi* tiene tilde porque no la lleva ahí."],
      [11, 0, "fa·*la*·ram", "hablaron", "La fuerza va en *la*: al final sería *falarão*, «hablarán»."],
      [11, 0, "co·*me*·ram", "comieron", "La fuerza va en *me*, no en *-ram*."],
      [12, 6, "sin·*to*·ma", "síntoma", "En castellano va en «sín»; en portugués, en *to*."],
      [12, 6, "te·ra·*pi*·a", "terapia", "La fuerza va en la *i*."],
      [12, 6, "a·ne·*mi*·a", "anemia", "La fuerza va en la *i*."],
      [12, 6, "a·ler·*gi*·a", "alergia", "La fuerza va en la *i*, como en «alegría»."],
      [15, 6, "sa·*bi*·a", "sabía", "En la *i*, y sin tilde: *sábia* es «sabia» y *sabiá*, un pájaro."],
      [17, 0, "fa·la·*rão*", "hablarán", "La fuerza va al final: en *la* sería *falaram*, «hablaron»."],
      [29, 0, "sa·*í*·rem", "salir (ellos)", "La fuerza va en la *i*, y ahí sí lleva tilde."]
    ],
    cartel: [
      [6, null, "BANHEIRO", "baño", ["bañadera", "bañero"], "*Banheiro* es el baño, y el bañero es *salva-vidas*."],
      [16, null, "LIQUIDAÇÃO", "ofertas: está todo rebajado", ["cerrado por balance", "líquidos y bebidas"], "*Liquidação* es una venta con rebajas."],
      [22, 4, "FECHADO", "cerrado", ["con fecha", "abierto"], "*Fechado* viene de *fechar*, cerrar. La fecha es *data*."],
      [32, 0, "VENDE-SE", "se vende", ["se alquila", "vendido"], "*Se* va atrás, con guion: así van los carteles."],
      [32, 2, "ALUGA-SE", "se alquila", ["se vende", "alójese"], "*Alugar* es alquilar."],
      [32, 0, "PROIBIDO ESTACIONAR", "prohibido estacionar", ["estacionamiento gratis", "prohibido entrar"], "*Proibido* y el verbo sin cambiar, igual que en castellano."],
      [45, 2, "PUXE", "tire hacia usted", ["empuje", "pulse"], "*Puxar* suena a «pushar» y es lo contrario: tirar hacia vos."],
      [45, 2, "EMPURRE", "empuje", ["tire hacia usted", "no pasar"], "*Empurrar* es empujar: lo contrario de *puxar*."]
    ],
    contesta: [
      [6, 7, "Você gosta de samba?", "Que sí, en una palabra que no sea «sim».", "Gosto. ~ Gosto, sim. ~ Sim, gosto. ~ Eu gosto. ~ Gosto muito.", "Sí.", "Para decir que sí se repite el verbo: *Gosto*. Un *sim* solo suena seco."],
      [6, 7, "Você fala português?", "Que sí, en una palabra que no sea «sim».", "Falo. ~ Falo, sim. ~ Sim, falo. ~ Eu falo.", "Sí.", "*Fala* pasa a *falo*: contestás vos."],
      [6, 2, "Você quer um café?", "Que sí, en una palabra que no sea «sim».", "Quero. ~ Quero, sim. ~ Sim, quero. ~ Eu quero. ~ Aceito. ~ Aceito, sim.", "Sí.", "*Quer* pasa a *quero*."],
      [6, 2, "Você sabe nadar?", "Que sí, en una palabra que no sea «sim».", "Sei. ~ Sei, sim. ~ Sim, sei. ~ Eu sei.", "Sí.", "*Sabe* pasa a *sei*, y *nadar* no se repite."],
      [6, 2, "Você pode vir amanhã?", "Que sí, en una palabra que no sea «sim».", "Posso. ~ Posso, sim. ~ Sim, posso. ~ Eu posso.", "Sí.", "*Pode* pasa a *posso*, y lo demás no se repite."],
      [6, 0, "Vocês vão à festa?", "Que sí, ustedes, en una palabra que no sea «sim».", "Vamos. ~ Vamos, sim. ~ Sim, vamos. ~ Nós vamos. ~ A gente vai.", "Sí.", "Preguntan por *vocês* y contesta «nosotros»: *vamos*."],
      [6, 7, "Tem pão?", "Que sí hay, en una palabra que no sea «sim».", "Tem. ~ Tem, sim. ~ Sim, tem. ~ Temos. ~ Temos, sim.", "Sí, hay.", "«Hay» es *tem*, y no cambia al contestar."],
      [11, 2, "Você foi à praia?", "Que sí, en una palabra que no sea «sim».", "Fui. ~ Fui, sim. ~ Sim, fui. ~ Eu fui.", "Sí.", "*Foi* pasa a *fui*: el tiempo queda, y cambia la persona."],
      [11, 0, "Você já comeu?", "Que sí, en una palabra que no sea «sim».", "Já. ~ Comi. ~ Já comi. ~ Já, sim. ~ Comi, sim. ~ Já comi, sim. ~ Sim, já comi. ~ Sim, comi. ~ Eu já comi.", "Sí, ya.", "Con *já* en la pregunta, alcanza con *já*."],
      [14, 2, "Você gostou do show?", "Que sí, en una palabra que no sea «sim».", "Gostei. ~ Gostei, sim. ~ Sim, gostei. ~ Eu gostei. ~ Gostei muito. ~ Adorei.", "Sí.", "*Gostou* pasa a *gostei*."],
      [15, 1, "Você estava em casa?", "Que sí, en una palabra que no sea «sim».", "Estava. ~ Estava, sim. ~ Sim, estava. ~ Eu estava.", "Sí.", "*Estava* es igual con *você* y con *eu*."],
      [20, 4, "Vocês trouxeram o vinho?", "Que sí, ustedes, en una palabra que no sea «sim».", "Trouxemos. ~ Trouxemos, sim. ~ Sim, trouxemos. ~ Nós trouxemos. ~ A gente trouxe.", "Sí.", "*Trouxeram* pasa a *trouxemos*: contestan ustedes."],
      [20, 4, "Posso entrar?", "Dale permiso, en una palabra y con el verbo de la pregunta.", "Pode. ~ Pode, sim. ~ Sim, pode. ~ Claro. ~ Pode entrar. ~ Claro que pode. ~ Entra. ~ Entre.", "Sí, pasá.", "Al revés que siempre: pregunta *posso* y le contestás *pode*."],
      [20, 4, "Você não vai?", "Que no vas, en dos palabras.", "Não vou. ~ Não, não vou. ~ Vou não. ~ Eu não vou.", "No.", "Para el «no», *não* y el verbo: *não vou*."],
      [27, 2, "Se der, você vem?", "Que sí, en una palabra que no sea «sim».", "Venho. ~ Venho, sim. ~ Sim, venho. ~ Eu venho. ~ Vou. ~ Vou, sim. ~ Eu vou.", "Sí.", "*Vem* pasa a *venho*. También se oye *vou*, si estás en otro lado."]
    ],
    pieza: [
      { id: "pt-ficar", week: 22, b: 6, t: "Ponerse, volverse, estar", q: "¿Cuál va acá?", es: "ficou, virou, está, passou a", ops: ["ficou", "virou", "está", "passou a"],
        dice: { "ficou": "*Ficou* es «se puso» o «se quedó»: cambió cómo está.", "virou": "*Virou* es «se hizo»: pasó a ser otra cosa.", "está": "*Está* dice cómo está ahora, sin decir que cambió.", "passou a": "*Passou a* empieza una costumbre, y detrás va un verbo." }, pasos: [
        ["Quando viu a conta, ele ___ vermelho.", "ficou", "Cuando vio la cuenta, se puso colorado.", "Cambió cómo estaba: *ficou*."],
        ["Ela estudou muito e ___ médica.", "virou", "Estudió mucho y se hizo médica.", "Pasó a ser otra cosa: *virou*."],
        ["Agora a loja ___ fechada, volte amanhã.", "está", "Ahora el negocio está cerrado, vuelva mañana.", "Cómo está ahora, y nada más: *está*."],
        ["Depois da viagem, ele ___ comer menos carne.", "passou a", "Después del viaje, empezó a comer menos carne.", "Una costumbre nueva, con un verbo detrás."],
        ["Choveu, e todo mundo ___ em casa.", "ficou", "Llovió, y todo el mundo se quedó en casa.", "«Quedarse» también es *ficar*, y sin «se»."],
        ["No freezer, a água ___ gelo.", "virou", "En el freezer, el agua se hizo hielo.", "Pasó a ser otra cosa: *virou*."]] },
      { id: "pt-quedar", week: 31, b: 7, t: "Los «quedar» del portugués", q: "«Quedar»: ¿cuál va acá?", es: "fica, sobrou, combinamos, ficou", ops: ["fica", "ficou", "sobrou", "combinamos"],
        dice: { "fica": "*Fica* es «queda»: dónde está, o cómo te queda algo.", "ficou": "*Ficou* es «se quedó».", "sobrou": "*Sobrou* es «quedó» de resto.", "combinamos": "*Combinamos* es «quedamos» con alguien." }, pasos: [
        ["Onde ___ o museu?", "fica", "¿Dónde queda el museo?", "Dónde está algo: *fica*."],
        ["Não ___ nada do bolo.", "sobrou", "No quedó nada de la torta.", "Lo que resta: *sobrou*."],
        ["Eu e a Bia ___ de sair às oito.", "combinamos", "Con Bia quedamos en salir a las ocho.", "Ponerse de acuerdo: *combinar de*."],
        ["Azul ___ bem em você.", "fica", "El azul te queda bien.", "Cómo te queda algo: *fica bem em*."],
        ["Ontem ela ___ em casa.", "ficou", "Ayer se quedó en casa.", "Quedarse, ayer: *ficou*, sin «se»."],
        ["Fiz muita comida e ___ arroz.", "sobrou", "Hice mucha comida y quedó arroz.", "Es lo que resta: *sobrou*."]] },
      { id: "pt-tudo", week: 20, b: 0, t: "Todo solo, todo con algo", q: "«Todo»: ¿cuál va acá?", es: "tudo, todo, toda, todos", ops: ["tudo", "todo", "toda", "todos"],
        dice: { "tudo": "*Tudo* va solo, sin ninguna cosa al lado.", "todo": "*Todo* acompaña a una cosa masculina.", "toda": "*Toda* acompaña a una femenina.", "todos": "*Todos* acompaña a varios." }, pasos: [
        ["Comi ___!", "tudo", "¡Me comí todo!", "Va solo, sin decir qué cosa: *tudo*."],
        ["Comi ___ o bolo.", "todo", "Me comí toda la torta.", "Acompaña a *o bolo*, masculina: *todo*."],
        ["Trabalho ___ dia.", "todo", "Trabajo todos los días.", "*Todo dia*, en singular, es «todos los días»."],
        ["Conheço ___ a cidade.", "toda", "Conozco toda la ciudad.", "Acompaña a *a cidade*: *toda*."],
        ["___ os meus amigos vieram.", "todos", "Todos mis amigos vinieron.", "Acompaña a varios: *todos*."],
        ["Está ___ bem com você?", "tudo", "¿Está todo bien con vos?", "«Todo», sin ninguna cosa al lado: *tudo*."],
        ["A família ___ veio à festa.", "toda", "Toda la familia vino a la fiesta.", "Detrás de *família*, y la copia: *toda*."]] },
      { id: "pt-no", week: 3, b: 3, t: "Pegar: en la, en el, del, de la", q: "¿Qué palabra pegada va acá?", es: "no, na, do, da", ops: ["no", "na", "do", "da"],
        dice: { "no": "*No* es «en el»: *em* más *o*.", "na": "*Na* es «en la»: *em* más *a*.", "do": "*Do* es «del»: *de* más *o*.", "da": "*Da* es «de la»: *de* más *a*." }, pasos: [
        ["Moro ___ Rio.", "no", "Vivo en Río.", "Río lleva artículo, *o Rio*: *em* más *o*, *no*."],
        ["A casa ___ Bia é grande.", "da", "La casa de Bia es grande.", "*A Bia* lleva artículo: *de* más *a*, *da*."],
        ["O livro está ___ mesa.", "na", "El libro está en la mesa.", "*A mesa*: *em* más *a*, *na*."],
        ["O carro ___ Pedro é azul.", "do", "El auto de Pedro es azul.", "*O Pedro*: *de* más *o*, *do*."],
        ["Estou ___ praia.", "na", "Estoy en la playa.", "*A praia*: *na*."],
        ["Gosto ___ praia.", "da", "Me gusta la playa.", "*Gostar de*: *de* más *a*, *da*."]] },
      { id: "pt-porque", week: 8, b: 1, t: "Los cuatro «por qué»", q: "Suenan casi igual. ¿Cuál se escribe acá?", es: "por que, porque, por quê, porquê", ops: ["por que", "porque", "por quê", "porquê"],
        dice: { "por que": "*Por que*, separado, pregunta, al principio o en el medio.", "porque": "*Porque*, junto, contesta.", "por quê": "*Por quê*, con sombrerito, cierra la pregunta.", "porquê": "*Porquê*, junto y con sombrerito, es una cosa: «el porqué»." }, pasos: [
        ["___ você está triste?", "por que", "¿Por qué estás triste?", "Pregunta, y sigue la frase: separado."],
        ["Estou triste ___ choveu.", "porque", "Estoy triste porque llovió.", "Contesta: junto."],
        ["Você está triste ___?", "por quê", "¿Estás triste por qué?", "La pregunta termina ahí: separado y con sombrerito."],
        ["Não sei o ___ da demora.", "porquê", "No sé el porqué de la demora.", "Lleva *o* adelante: es una cosa."],
        ["Não sei ___ ele não veio.", "por que", "No sé por qué no vino.", "Es una pregunta adentro de otra frase: separado."],
        ["Não fui ___ estava cansado.", "porque", "No fui porque estaba cansado.", "Da la razón: junto."]] },
      { id: "pt-dele", week: 10, b: 2, t: "Tu casa, la casa de él, de ella, de ellos", q: "«Su»: ¿de quién es?", es: "seu, dele, dela, deles", ops: ["seu", "dele", "dela", "deles"],
        dice: { "seu": "*Seu* se entiende como «tu»: del que te escucha.", "dele": "*Dele* es de él.", "dela": "*Dela* es de ella.", "deles": "*Deles* es de ellos." }, pasos: [
        ["Qual é o ___ telefone?", "seu", "¿Cuál es tu teléfono?", "Le hablás a la persona: *seu*."],
        ["O Rafa veio com a irmã ___.", "dele", "Rafa vino con su hermana.", "La hermana de él: *dele*, aunque *irmã* sea femenina."],
        ["A Bia veio com o irmão ___.", "dela", "Bia vino con su hermano.", "El hermano de ella: *dela*. Mira al dueño, no a la cosa."],
        ["Os meninos perderam o cachorro ___.", "deles", "Los chicos perdieron su perro.", "El perro de ellos: *deles*."],
        ["Você trouxe o ___ livro?", "seu", "¿Trajiste tu libro?", "Le hablás a la persona: *seu*."],
        ["O Pedro mora com a mãe ___.", "dele", "Pedro vive con su mamá.", "La mamá de él: *dele*."]] },
      { id: "pt-for", week: 27, b: 3, t: "Cuando vaya, cuando venga, si ve", q: "¿De qué verbo es esta forma?", es: "for, vier, vir, tiver", ops: ["for", "vier", "vir", "tiver"],
        dice: { "for": "*For* es de *ir* y de *ser*.", "vier": "*Vier* es de *vir*, venir.", "vir": "*Vir* acá es de *ver*. Se cruza con el verbo «venir».", "tiver": "*Tiver* es de *ter*, tener." }, pasos: [
        ["Quando eu ___ ao Rio, te ligo.", "for", "Cuando vaya a Río, te llamo.", "El verbo es «ir»: *for*."],
        ["Quando você ___ aqui, me avisa.", "vier", "Cuando vengas acá, avisame.", "Venir: *vier*."],
        ["Se você ___ o Rafa, fala com ele.", "vir", "Si ves a Rafa, hablá con él.", "Ver: *vir*. Es la que se cruza."],
        ["Se eu ___ tempo, passo aí.", "tiver", "Si tengo tiempo, paso por ahí.", "Tener: *tiver*, no *tenho*."],
        ["Quando eu ___ velho, vou morar na praia.", "for", "Cuando sea viejo, voy a vivir en la playa.", "Ser también da *for*."],
        ["Se a Ana ___ à festa, traz o bolo.", "vier", "Si Ana viene a la fiesta, trae la torta.", "Venir hacia acá: *vier*."]] },
      { id: "pt-ha", week: 36, b: 9, t: "Hace dos años, dentro de dos años", q: "¿Mirás para atrás, para adelante, o es una distancia?", es: "há, a, daqui a", ops: ["há", "a", "daqui a"],
        dice: { "há": "*Há* es «hace»: mira para atrás.", "a": "*A* mide una distancia.", "daqui a": "*Daqui a* es «dentro de»: mira para adelante." }, pasos: [
        ["Moro aqui ___ dez anos.", "há", "Vivo acá hace diez años.", "Para atrás: *há*."],
        ["A obra termina ___ dois meses.", "daqui a", "La obra termina dentro de dos meses.", "Para adelante: *daqui a*."],
        ["O metrô fica ___ dois quarteirões da minha casa.", "a", "El subte queda a dos cuadras de mi casa.", "Es una distancia: *a*, sin *h*."],
        ["Conheci a Bia ___ muito tempo.", "há", "Conocí a Bia hace mucho tiempo.", "Para atrás: *há*."],
        ["___ uma semana começam as férias.", "daqui a", "Dentro de una semana empiezan las vacaciones.", "Para adelante: *daqui a*."],
        ["O Rio fica ___ quatrocentos quilômetros de São Paulo.", "a", "Río queda a cuatrocientos kilómetros de San Pablo.", "Una distancia: *a*."]] },
      { id: "pt-muito", week: 4, b: 4, t: "Muy alta, mucha gente", q: "¿Es «muy» o es «mucho»?", es: "muy no cambia; mucho, sí", ops: ["muito", "muita", "muitos", "muitas"],
        dice: { "muito": "*Muito* es «muy», siempre, y «mucho» con un verbo o con algo masculino.", "muita": "*Muita* es «mucha»: solo con una palabra femenina.", "muitos": "*Muitos* es «muchos»: con varias cosas masculinas.", "muitas": "*Muitas* es «muchas»: con varias cosas femeninas." }, pasos: [
        ["Ela é ___ simpática.", "muito", "Ella es muy simpática.", "Es «muy»: no cambia, aunque hables de ella."],
        ["Tem ___ gente na praia.", "muita", "Hay mucha gente en la playa.", "Es «mucha», y *gente* es femenina."],
        ["Tenho ___ amigos no Rio.", "muitos", "Tengo muchos amigos en Río.", "Es «muchos», y copia a *amigos*."],
        ["As casas são ___ bonitas.", "muito", "Las casas son muy lindas.", "Es «muy»: no copia a *casas*."],
        ["Tenho ___ amigas.", "muitas", "Tengo muchas amigas.", "Es «muchas», y copia a *amigas*."],
        ["Faz ___ calor.", "muito", "Hace mucho calor.", "Es «mucho», y *calor* es masculina."]] },
      { id: "pt-gente", week: 5, b: 2, t: "A gente mora, nós moramos", q: "¿Cómo va el verbo?", es: "moro, mora, moramos, moram", ops: ["moro", "mora", "moramos", "moram"],
        dice: { "moro": "*Moro* es solo para *eu*.", "mora": "*Mora* es para *você, ele, ela* y *a gente*.", "moramos": "*Moramos* es para *nós*.", "moram": "*Moram* es para *vocês, eles, elas*." }, pasos: [
        ["A gente ___ aqui.", "mora", "Vivimos acá.", "Son varios, pero *a gente* va como *ela*: *mora*."],
        ["Nós ___ em Niterói.", "moramos", "Vivimos en Niterói.", "Con *nós* sí: *moramos*."],
        ["Eu e a Bia ___ no Centro.", "moramos", "Bia y yo vivimos en el centro.", "*Eu e a Bia* es *nós*: *moramos*."],
        ["Vocês ___ aqui?", "moram", "¿Ustedes viven acá?", "*Vocês* va como *eles*: *moram*."],
        ["Eu ___ no Rio.", "moro", "Vivo en Río.", "Con *eu*: *moro*."],
        ["A gente não ___ perto da praia.", "mora", "No vivimos cerca de la playa.", "El *não* no cambia nada: *a gente mora*."]] },
      { id: "pt-ir", week: 9, b: 1, t: "A la playa, al cine, a Salvador", q: "¿La palabra lleva «a», «o» o nada?", es: "à, ao, a", ops: ["à", "ao", "a"],
        dice: { "à": "*À*, con tilde, son dos juntas: «a» más el artículo *a*.", "ao": "*Ao* es «a» más el artículo *o*.", "a": "*A*, sin tilde, va cuando el lugar no lleva artículo." }, pasos: [
        ["Vou ___ praia.", "à", "Voy a la playa.", "*A praia*: «a la» es *à*."],
        ["Vou ___ Maracanã.", "ao", "Voy al Maracaná.", "*O Maracanã*: *ao*."],
        ["Vou ___ Salvador amanhã.", "a", "Voy a Salvador mañana.", "*Salvador* no lleva artículo: *a*, sin tilde."],
        ["Vamos ___ cinema.", "ao", "Vamos al cine.", "*O cinema*: *ao*."],
        ["Ela vai ___ escola de manhã.", "à", "Ella va a la escuela a la mañana.", "*A escola*: *à*."],
        ["Vou ___ São Paulo.", "a", "Voy a San Pablo.", "Casi ninguna ciudad lleva artículo. *O Rio* sí."]] },
      { id: "pt-gosto", week: 14, b: 1, t: "Gosto do mar, da praia, de dançar", q: "¿Con qué se junta el «de»?", es: "do, da, dos, das, de", ops: ["do", "da", "dos", "das", "de"],
        dice: { "do": "*Do* es *de* más *o*.", "da": "*Da* es *de* más *a*.", "dos": "*Dos* es *de* más *os*.", "das": "*Das* es *de* más *as*.", "de": "*De* solo va con un verbo, con *você*, o si hablás en general: *gosto de café*." }, pasos: [
        ["Eu gosto ___ mar daqui.", "do", "Me gusta el mar de acá.", "Es éste, el de acá: *o mar daqui*, *do*."],
        ["Ela gosta ___ praia de Ipanema.", "da", "Le gusta la playa de Ipanema.", "Es una playa que los dos conocemos, *a praia de Ipanema*: *da*."],
        ["Eu gosto ___ dançar.", "de", "Me gusta bailar.", "Con un verbo no hay artículo: *de*. En castellano no va nada."],
        ["Gosto muito ___ músicas deste disco.", "das", "Me gustan mucho las canciones de este disco.", "*As músicas*: *das*. Y *gosto* no cambia, aunque sean varias."],
        ["Você gosta ___ shows dele?", "dos", "¿Te gustan sus recitales?", "*Os shows*: *dos*."],
        ["Eu gosto ___ você.", "de", "Me gustás.", "*Você* va sin artículo: *de você*."]] },
      { id: "pt-levar", week: 21, b: 7, t: "Llevar, traer, buscar y buscar", q: "¿Cuál va?", es: "los dos «buscar» del portugués", ops: ["levar", "trazer", "buscar", "procurar"],
        dice: { "levar": "*Levar* es llevar: de acá para allá.", "trazer": "*Trazer* es traer: de allá para acá.", "buscar": "*Buscar* es ir a buscar algo que sabés dónde está.", "procurar": "*Procurar* es buscar algo que todavía no encontraste." }, pasos: [
        ["Vou ___ o guarda-chuva: vai chover.", "levar", "Voy a llevar el paraguas: va a llover.", "Salís con él: *levar*."],
        ["Vou ___ a Bia na rodoviária às seis.", "buscar", "Voy a buscar a Bia a la terminal a las seis.", "Sabés dónde está: *buscar*."],
        ["Preciso ___ os meus óculos: não sei onde estão.", "procurar", "Tengo que buscar mis anteojos: no sé dónde están.", "No sabés dónde están: *procurar*."],
        ["Você pode me ___ um copo de água?", "trazer", "¿Me podés traer un vaso de agua?", "Viene hacia vos: *trazer*."],
        ["Vou ___ o gato: ele sumiu.", "procurar", "Voy a buscar al gato: desapareció.", "No sabés dónde está: *procurar*."],
        ["Vou ___ as crianças na escola às cinco.", "buscar", "Voy a buscar a los chicos a la escuela a las cinco.", "Sabés que están ahí: *buscar*."]] }
    ],
    crece: [
      { id: "pt-vou", week: 8, b: 2, t: "Voy a viajar", de: "Eu viajo amanhã.", es: "vou, sin «a»", pasos: [
        ["Decilo con «vou».", "Eu vou viajar amanhã. ~ Vou viajar amanhã.", "Voy a viajar mañana.", "*Vou viajar*, sin nuestra «a»."],
        ["Decí que no.", "Eu não vou viajar amanhã. ~ Não vou viajar amanhã.", "No voy a viajar mañana.", "*Não* va delante de *vou*."],
        ["Preguntáselo a un amigo, sin «não».", "Você vai viajar amanhã?", "¿Vas a viajar mañana?", "Con *você*, *vai*. El orden no cambia."]] },
      { id: "pt-lig", week: 16, b: 1, t: "Te llamo, te voy a llamar", de: "Eu ligo para você.", es: "te, y dónde va", pasos: [
        ["Cambiá «para você» por «te».", "Eu te ligo. ~ Te ligo.", "Te llamo.", "*Te* va delante del verbo."],
        ["Agregá «vou».", "Eu vou te ligar. ~ Vou te ligar.", "Te voy a llamar.", "*Te* no salta: se queda con *ligar*."],
        ["Decí que no.", "Eu não vou te ligar. ~ Não vou te ligar.", "No te voy a llamar.", "*Não* adelante, y *te* sigue con *ligar*."]] },
      { id: "pt-fundo", week: 15, b: 4, t: "Dormía, y sonó el teléfono", de: "Eu durmo. O telefone toca.", es: "el fondo y lo que pasó", pasos: [
        ["Contalo ayer: «Estaba durmiendo cuando sonó…».", "Eu estava dormindo quando o telefone tocou. ~ Estava dormindo quando o telefone tocou. ~ Eu estava dormindo quando tocou o telefone. ~ Estava dormindo quando tocou o telefone.", "Estaba durmiendo cuando sonó el teléfono.", "*Estava dormindo* es el fondo; *tocou*, lo que pasó."],
        ["Empezá con «Quando».", "Quando o telefone tocou, eu estava dormindo. ~ Quando o telefone tocou, estava dormindo. ~ Quando tocou o telefone, eu estava dormindo. ~ Quando tocou o telefone, estava dormindo.", "Cuando sonó el teléfono, estaba durmiendo.", "*Quando* va con lo que pasó."],
        ["Cambiá: comíamos, y llegó Bia. (a gente; estava comendo)", "Quando a Bia chegou, a gente estava comendo. ~ A gente estava comendo quando a Bia chegou.", "Cuando llegó Bia, estábamos comiendo.", "*A gente* va con *estava*, como «ella»."]] },
      { id: "pt-tenho", week: 21, b: 0, t: "Trabajé, vengo trabajando", de: "Eu trabalho muito.", es: "tenho trabalhado no es «he trabajado»", pasos: [
        ["Contá que ayer trabajaste mucho. (Ontem)", "Ontem eu trabalhei muito. ~ Ontem trabalhei muito. ~ Eu trabalhei muito ontem. ~ Trabalhei muito ontem.", "Ayer trabajé mucho.", "Pasó y terminó: *trabalhei*."],
        ["Ahora, que venís trabajando mucho. (Ultimamente; con «ter»)", "Ultimamente eu tenho trabalhado muito. ~ Ultimamente tenho trabalhado muito. ~ Ultimamente, eu tenho trabalhado muito. ~ Ultimamente, tenho trabalhado muito. ~ Eu tenho trabalhado muito ultimamente. ~ Tenho trabalhado muito ultimamente.", "Últimamente vengo trabajando mucho.", "Se repite hasta hoy: *tenho trabalhado*."],
        ["Lo mismo, de Ana.", "Ultimamente a Ana tem trabalhado muito. ~ Ultimamente, a Ana tem trabalhado muito. ~ Ultimamente Ana tem trabalhado muito. ~ Ultimamente, Ana tem trabalhado muito.", "Últimamente Ana viene trabajando mucho.", "Cambia *tem*; *trabalhado* no cambia."]] },
      { id: "pt-aberto", week: 22, b: 3, t: "Abrió, fue abierto, está abierto", de: "O prefeito abriu o museu.", es: "foi y está", pasos: [
        ["Empezá por «O museu».", "O museu foi aberto pelo prefeito.", "El museo fue abierto por el intendente.", "*Foi aberto*, y *pelo* para quien lo hizo."],
        ["Pasalo a varios museos.", "Os museus foram abertos pelo prefeito.", "Los museos fueron abiertos por el intendente.", "Las dos piezas copian: *foram abertos*."],
        ["Ahora, cómo está el museo hoy. (Hoje)", "Hoje o museu está aberto. ~ O museu está aberto hoje. ~ O museu hoje está aberto. ~ Hoje, o museu está aberto.", "Hoy el museo está abierto.", "Cómo está: *está aberto*."]] },
      { id: "pt-venha", week: 23, b: 3, t: "Quiero que vengas, creo que venís", de: "Você vem.", es: "venha o vem", pasos: [
        ["Empezá con «Quero que».", "Quero que você venha. ~ Eu quero que você venha.", "Quiero que vengas.", "*Quero que* pide *venha*."],
        ["Cambiá por «Acho que».", "Acho que você vem. ~ Eu acho que você vem.", "Creo que venís.", "*Acho que* no cambia nada: *vem*."],
        ["Ahora con «Não acho que».", "Não acho que você venha. ~ Eu não acho que você venha.", "No creo que vengas.", "Con *não*, sí: *venha*."]] },
      { id: "pt-quem", week: 25, b: 1, t: "La chica con la que hablé", de: "Falei com a moça.", es: "la palabra corta que se adelanta", pasos: [
        ["Empezá con «Esta é a moça…».", "Esta é a moça com quem falei. ~ Esta é a moça com quem eu falei. ~ Essa é a moça com quem falei. ~ Esta é a moça com a qual falei. ~ Esta é a moça com a qual eu falei.", "Esta es la chica con la que hablé.", "Con personas, *com quem*."],
        ["Ahora, la ciudad donde vivís. (a cidade; morar)", "Esta é a cidade onde moro. ~ Esta é a cidade onde eu moro. ~ Esta é a cidade em que moro. ~ Esta é a cidade em que eu moro. ~ Esta é a cidade na qual moro. ~ Esta é a cidade na qual eu moro. ~ Essa é a cidade onde moro. ~ Essa é a cidade onde eu moro. ~ Essa é a cidade em que moro. ~ Essa é a cidade em que eu moro.", "Esta es la ciudad donde vivo.", "Con lugares, *onde* o *em que*."],
        ["Y el libro que te gustó. (o livro; gostar)", "Este é o livro de que gostei. ~ Este é o livro de que eu gostei. ~ Este é o livro do qual gostei. ~ Este é o livro do qual eu gostei. ~ Este é o livro que gostei. ~ Este é o livro que eu gostei. ~ Esse é o livro de que gostei. ~ Esse é o livro de que eu gostei. ~ Esse é o livro que eu gostei.", "Este es el libro que me gustó.", "*Gostar de*: *de que*. Al hablar, muchos se comen el *de*."]] },
      { id: "pt-quando", week: 27, b: 0, t: "Cuando llegue, si puedo", de: "Eu chego em casa. Ligo para você.", es: "la forma que el castellano perdió", pasos: [
        ["Unilas con «Quando»: todavía no pasó.", "Quando eu chegar em casa, ligo para você. ~ Quando chegar em casa, ligo para você. ~ Quando eu chegar em casa, eu ligo para você. ~ Quando eu chegar em casa, te ligo.", "Cuando llegue a casa, te llamo.", "*Quando eu chegar*: igual al verbo sin cambiar."],
        ["Cambiá la primera parte: «Si puedo». (poder)", "Se eu puder, ligo para você. ~ Se puder, ligo para você. ~ Se eu puder, eu ligo para você. ~ Se eu puder, te ligo.", "Si puedo, te llamo.", "*Pude* da *puder*: también con *se*."],
        ["Ahora: «Cuando ellos lleguen, te llamo».", "Quando eles chegarem, ligo para você. ~ Quando eles chegarem, eu ligo para você. ~ Quando eles chegarem, te ligo.", "Cuando ellos lleguen, te llamo.", "Con *eles*, *-em*: *chegarem*."]] },
      { id: "pt-para", week: 29, b: 3, t: "Para que entiendan", de: "Eles entendem.", es: "el verbo que dice quién", pasos: [
        ["Empezá con «Falo devagar para eles…».", "Falo devagar para eles entenderem. ~ Eu falo devagar para eles entenderem.", "Hablo despacio para que ellos entiendan.", "*Entender* más *-em*, porque son ellos."],
        ["Cambiá «eles» por «você».", "Falo devagar para você entender. ~ Eu falo devagar para você entender.", "Hablo despacio para que entiendas.", "Con *você* no se agrega nada."],
        ["Cambiá por «nós».", "Falo devagar para nós entendermos. ~ Eu falo devagar para nós entendermos.", "Hablo despacio para que entendamos.", "Con *nós*, *-mos*."],
        ["Volvé a «eles», pero con «para que».", "Falo devagar para que eles entendam. ~ Eu falo devagar para que eles entendam.", "Hablo despacio para que ellos entiendan.", "Con *para que*, otra forma: *entendam*."]] },
      { id: "pt-se", week: 30, b: 1, t: "Si tengo, si tuviera, si hubiera tenido", de: "Eu tenho tempo. Viajo.", es: "los tres se", pasos: [
        ["Unilas con «Se»: puede pasar.", "Se eu tiver tempo, viajo. ~ Se tiver tempo, viajo. ~ Se eu tiver tempo, eu viajo.", "Si tengo tiempo, viajo.", "Puede pasar: *tiver*, no *tenho*."],
        ["Imaginalo: «Si tuviera tiempo, viajaría».", "Se eu tivesse tempo, viajaria. ~ Se tivesse tempo, viajaria. ~ Se eu tivesse tempo, eu viajaria. ~ Se eu tivesse tempo, viajava. ~ Se eu tivesse tempo, eu viajava.", "Si tuviera tiempo, viajaría.", "*Tivesse* con *se*, y *viajaria* en la otra."],
        ["Ya no fue: «Si hubiera tenido tiempo, habría viajado».", "Se eu tivesse tido tempo, teria viajado. ~ Se tivesse tido tempo, teria viajado. ~ Se eu tivesse tido tempo, eu teria viajado. ~ Se eu tivesse tido tempo, tinha viajado.", "Si hubiera tenido tiempo, habría viajado.", "*Tivesse tido*, y *teria viajado*."]] },
      { id: "pt-disse", week: 31, b: 0, t: "Dijo que estaba cansada", de: "«Estou cansada.»", es: "lo que dijo otra persona", pasos: [
        ["Contalo: «Ela disse que…».", "Ela disse que estava cansada.", "Dijo que estaba cansada.", "*Estou* da un paso atrás: *estava*."],
        ["Contá esto: «Dormi mal».", "Ela disse que tinha dormido mal. ~ Ela disse que dormiu mal. ~ Ela disse que havia dormido mal.", "Dijo que había dormido mal.", "*Dormi* pasa a *tinha dormido*."],
        ["Contá esto: «Você está cansado?». (Ela perguntou…)", "Ela perguntou se eu estava cansado. ~ Ela me perguntou se eu estava cansado.", "Me preguntó si estaba cansado.", "De sí o no: *se*. Y *você* pasa a *eu*."]] },
      { id: "pt-chegando", week: 42, b: 1, t: "Al llegar, llamé", de: "Cheguei em casa e liguei.", es: "tres maneras cortas", pasos: [
        ["Empezá con «Chegando».", "Chegando em casa, liguei.", "Llegando a casa, llamé.", "*-ndo* junta las dos cosas."],
        ["Empezá con «Ao».", "Ao chegar em casa, liguei.", "Al llegar a casa, llamé.", "*Ao* más el verbo sin cambiar."],
        ["Lo mismo, de nosotros: «Al llegar a casa, llamamos».", "Ao chegarmos em casa, ligamos. ~ Ao chegar em casa, ligamos.", "Al llegar a casa, llamamos.", "Con *nós*, *chegarmos*."]] }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
