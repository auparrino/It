/* La escucha de la semana (docs/js/escucha.js), sobre los textos de dictogloss_data.js.
 * cambios: [lo que se oye, lo que está escrito, qué cambia]; piezas: [lo que dice, [parecida, por qué no], [parecida, por qué no]].
 * Lo controla tools/lib/test_escucha.js. */
(function (root) {
  "use strict";
  root.ESCUCHA_DATA = {
    2: {
      cambios: [
        ["plantas", "flores", "En el balcón hay *plantas*. *Flores* son flores."],
        ["clara", "branca", "La cocina es *clara*, con mucha luz. *Branca* es blanca."],
        ["quatro", "três", "Son *quatro* sillas, cuatro. *Três* es tres."],
        ["pretos", "pequenos", "Los gatos son *pretos*, negros. *Pequenos* es chicos."],
        ["muitos", "poucos", "Hay *muitos* libros, muchos. *Poucos* es pocos."],
        ["antiga", "nova", "Es una casa *antiga*, vieja. *Nova* es nueva."]
      ],
      piezas: [
        ["Tem dois quartos", ["Tem doze quartos", "*Doze* es «doce». Dijo *dois*, «dos»."], ["Tem dois quadros", "*Quadros* son cuadros. Los dormitorios son *quartos*, con *t*."]],
        ["e um banheiro", ["e um banquinho", "*Banquinho* es un banquito para sentarse. Dijo *banheiro*, el baño."], ["e um bombeiro", "*Bombeiro* es un bombero. Dijo *banheiro*, el baño."]],
        ["com quatro cadeiras", ["com quatro carteiras", "*Carteiras* son billeteras, o bancos de escuela. Dijo *cadeiras*, sillas."], ["com catorze cadeiras", "*Catorze* es catorce. Dijo *quatro*, cuatro."]],
        ["um cachorro e dois gatos", ["um cachorro e dois patos", "*Patos* son patos. Dijo *gatos*."], ["um cachorro e doze gatos", "*Doze* es «doce». Dijo *dois*, «dos»."]],
        ["são pretos", ["são preços", "*Preços* son precios. Dijo *pretos*, «negros»."], ["são pratos", "*Pratos* son platos. Dijo *pretos*, «negros»."]],
        ["uma janela grande", ["uma panela grande", "*Panela* es una olla. *Janela* es una ventana."], ["uma janela verde", "*Verde* es verde. Dijo *grande*."]]
      ]
    },
    3: {
      cambios: [
        ["sempre", "hoje", "Hay gente *sempre*, siempre. *Hoje* es hoy."],
        ["jornais", "copos", "En la barra están los *jornais*, los diarios. *Copos* son vasos."],
        ["azeitonas", "amendoins", "El pote es de *azeitonas*, aceitunas. *Amendoins* son maníes."],
        ["senhor", "rapaz", "Es un *senhor*, un señor. *Rapaz* es un muchacho."],
        ["canto", "fundo", "La mesa del *canto* es la del rincón. *Do fundo* es la del fondo."],
        ["Nordeste", "Norte", "El mozo es del *Nordeste*. *Norte* es el norte, otra región de Brasil."]
      ],
      piezas: [
        ["está gelado", ["está gelada", "*Gelada* iría con algo como *a cerveja*. Habla de *o chope*: *gelado*."], ["está guardado", "*Guardado* es «guardado». Dijo *gelado*, «helado»."]],
        ["No balcão estão", ["No balcão está", "*Está* es para una sola cosa. Hay diarios y un pote: *estão*."], ["No balcão estavam", "*Estavam* es «estaban», antes. Dijo *estão*, «están»."]],
        ["na mesa do canto", ["na mesa do campo", "*Campo* es campo. Dijo *canto*, el rincón."], ["na mesa do quarto", "*Quarto* es la pieza. Dijo *canto*, el rincón."]],
        ["na vitrine", ["na piscina", "*Piscina* es la pileta. Dijo *vitrine*, la vidriera."], ["na vitamina", "*Vitamina* en Brasil es también un licuado. Dijo *vitrine*, la vidriera."]],
        ["é do Nordeste", ["é no Nordeste", "*É no Nordeste* diría que algo queda allá. Él viene de ahí: *do*."], ["é do Noroeste", "*Noroeste* es el noroeste. Dijo *Nordeste*."]],
        ["um pão na chapa", ["um pão na chuva", "*Na chuva* es «bajo la lluvia». Dijo *na chapa*, a la plancha."], ["um pão na sopa", "*Na sopa* es «en la sopa». Dijo *na chapa*, a la plancha."]]
      ]
    },
    4: {
      cambios: [
        ["curto", "escuro", "El pelo es *curto*, corto. *Escuro* es oscuro."],
        ["alegre", "educada", "Bia es *alegre*. *Educada* es educada."],
        ["verdes", "azuis", "Los ojos de Sofía son *verdes*. *Azuis* son azules."],
        ["tímida", "insegura", "Es un poco *tímida*. *Insegura* es insegura."],
        ["boas", "grandes", "Son *boas* amigas, buenas. *Grandes amigas* es muy amigas."],
        ["bonita", "enorme", "Río es *bonita*, linda. *Enorme* es enorme."]
      ],
      piezas: [
        ["É baixa e tem", ["É baixa e tinha", "*Tinha* es «tenía», antes. Dijo *tem*, «tiene»."], ["É baixo e tem", "*Baixo* se diría de un varón. Bia es mujer: *baixa*."]],
        ["uma amiga argentina da Bia", ["uma amiga argentina de Bia", "*De Bia* también se puede decir. Acá se oyó *da Bia*."], ["a amiga argentina da Bia", "*A amiga* sería «la amiga», la única. Dijo *uma*, «una»."]],
        ["É alta e magra", ["É alta e negra", "*Negra* es negra. Dijo *magra*, flaca."], ["É alta e amarga", "*Amarga* es amarga. Dijo *magra*, flaca."]],
        ["os olhos verdes", ["os óculos verdes", "*Óculos* son los anteojos. Los ojos son *olhos*."], ["os olhos pretos", "*Pretos* es negros. Dijo *verdes*."]],
        ["um pouco tímida", ["um pouco tímido", "*Tímido* sería de un varón. Habla de Sofía: *tímida*."], ["um pouco úmida", "*Úmida* es húmeda. Dijo *tímida*."]],
        ["e muito quente", ["e muito quieta", "*Quieta* es tranquila. Dijo *quente*, «calurosa»."], ["e muito cara", "*Cara* es que cuesta mucho. Dijo *quente*, «calurosa»."]]
      ]
    },
    5: {
      cambios: [
        ["colegas", "amigos", "Almuerza con los *colegas*, los compañeros de trabajo. *Amigos* son amigos."],
        ["futebol", "cinema", "Habla de *futebol*, fútbol. *Cinema* es cine."],
        ["muito", "bastante", "Trabaja *muito*, mucho. *Bastante* es bastante."],
        ["arroz", "carne", "Cocina *arroz* y porotos. *Carne* es carne."],
        ["namorada", "família", "Cena con la *namorada*, la novia. *Família* es la familia."],
        ["varanda", "sala", "Escucha música en la *varanda*, el balcón. *Sala* es el living."]
      ],
      piezas: [
        ["trabalha num escritório", ["trabalha no escritório", "*No* sería «en la oficina», una que ya se conoce. Dijo *num*, «en una»."], ["trabalho num escritório", "*Trabalho* es «trabajo», yo. Habla de Lucas: *trabalha*."]],
        ["pega o metrô", ["pego o metrô", "*Pego* es «tomo», yo. Habla de Lucas: *pega*."], ["paga o metrô", "*Paga* es «paga». Dijo *pega*, «toma»."]],
        ["come um prato feito", ["comeu um prato feito", "*Comeu* es «comió», una vez. Es su rutina: *come*."], ["come um prato frito", "*Frito* es frito. El plato del día es el *prato feito*."]],
        ["volta para casa", ["volto para casa", "*Volto* es «vuelvo». Habla de Lucas: *volta*."], ["volta para cá", "*Para cá* es «para acá». Dijo *para casa*."]],
        ["com a namorada", ["com o namorado", "*O namorado* es el novio. Dijo *a namorada*, la novia."], ["sem a namorada", "*Sem* es «sin». Dijo *com*, «con»."]],
        ["acorda tarde", ["acordo tarde", "*Acordo* es «me despierto». Habla de Lucas: *acorda*."], ["acorda cedo", "*Cedo* es temprano. El sábado se despierta *tarde*."]]
      ]
    },
    6: {
      cambios: [
        ["Ipanema", "Copacabana", "La playa es la de *Ipanema*, no la de *Copacabana*."],
        ["passeio", "piquenique", "Hacen un *passeio*, una vuelta. *Piquenique* es un picnic."],
        ["preciso", "quero", "*Preciso* es «necesito». *Quero* es «quiero»."],
        ["peixe", "frango", "Hace un *peixe*, un pescado. *Frango* es pollo."],
        ["cartas", "dominó", "Los abuelos quieren jugar a las *cartas*. *Dominó* es el dominó."],
        ["feliz", "tranquilo", "Se pone *feliz*, contento. *Tranquilo* es tranquilo."]
      ],
      piezas: [
        ["saio com os amigos", ["saímos com os amigos", "*Saímos* es «salimos». Habla solo de sí: *saio*, «salgo»."], ["sai com os amigos", "*Sai* es «sale», otra persona. Dijo *saio*, «salgo»."]],
        ["Vamos para a praia", ["Vamos pela praia", "*Pela praia* es «por la playa», pasando por ahí. Dijo *para a*, «hacia la»."], ["Vão para a praia", "*Vão* es «van», otros. Él va con ellos: *vamos*."]],
        ["os avós vêm almoçar", ["os avós vão almoçar", "*Vão almoçar* es «van a almorzar». Dijo *vêm*, «vienen»."], ["os avós vieram almoçar", "*Vieram* es «vinieron», ya pasó. Dijo *vêm*, «vienen»."]],
        ["mas faço um peixe", ["mas fazem um peixe", "*Fazem* es «hacen», otros. Cocina el que habla: *faço*."], ["mas fiz um peixe", "*Fiz* es «hice», antes. Dijo *faço*, «hago»."]],
        ["mas não posso", ["mas não passo", "*Passo* es «paso». Dijo *posso*, «puedo»."], ["mas não pode", "*Pode* es «puede», otro. Habla de sí: *posso*."]],
        ["Fico feliz com eles", ["Fica feliz com eles", "*Fica* sería otra persona. El que se pone contento es quien habla: *fico*."], ["Fico feliz como eles", "*Como eles* es «como ellos». Dijo *com*, «con»."]]
      ]
    },
    7: {
      cambios: [
        ["nove", "dez", "La reunión es a las *nove*, nueve. *Dez* es diez."],
        ["escritório", "banco", "La reunión es en el *escritório*, la oficina. *Banco* es el banco."],
        ["bar", "clube", "La fiesta es en un *bar*. *Clube* es un club."],
        ["dez", "onze", "Al dentista va a las *dez*, diez. *Onze* es once."],
        ["livre", "fora", "El fin de semana está *livre*, libre. *Estar fora* es no estar."],
        ["junho", "julho", "Viaja en *junho*, junio. *Julho* es julio: cambia el sonido del medio."]
      ],
      piezas: [
        ["às cinco e meia", ["às cinco em ponto", "*Em ponto* es «en punto». Dijo *e meia*, «y media»."], ["às sete e meia", "*Sete* es siete. Dijo *cinco*."]],
        ["vou à academia", ["fui à academia", "*Fui* es «fui», ya pasó. Cuenta su agenda: *vou*, «voy»."], ["vou na academia", "*Vou na* también se oye mucho en Brasil. Acá dijo *vou à*, sin *n*."]],
        ["a festa começa", ["a festa começou", "*Começou* es «empezó». La fiesta todavía no fue: *começa*."], ["a festa termina", "*Termina* es «termina». Dijo *começa*, «empieza»."]],
        ["às dez e quinze", ["às dez e cinco", "*Cinco* son cinco minutos. Dijo *quinze*, «y cuarto»."], ["às seis e quinze", "*Seis* es seis. Dijo *dez*, «diez»."]],
        ["almoço com o Rafa", ["almoça com o Rafa", "*Almoça* es «almuerza», otra persona. Habla de sí: *almoço*."], ["almocei com o Rafa", "*Almocei* es «almorcé». Todavía no pasó: *almoço*."]],
        ["viajo para Salvador", ["viajou para Salvador", "*Viajou* es «viajó», otra persona y ya pasó. Dijo *viajo*."], ["viajo por Salvador", "*Por Salvador* sería recorrer la ciudad o pasar por ella. Dijo *para*."]]
      ]
    },
    8: {
      cambios: [
        ["enorme", "incrível", "Hace un calor *enorme*. *Incrível* es increíble."],
        ["primo", "tio", "Va con el *primo*. *Tio* es el tío."],
        ["comer", "beber", "Van a *comer*. *Beber* es tomar algo."],
        ["estádio", "metrô", "El boteco queda cerca del *estádio*, la cancha. *Metrô* es el subte."],
        ["descansar", "estudar", "El domingo va a *descansar*. *Estudar* es estudiar."],
        ["morando", "trabalhando", "Pregunta dónde está *morando*, viviendo. *Trabalhando* es trabajando."]
      ],
      piezas: [
        ["estou escrevendo", ["estava escrevendo", "*Estava* es «estaba». Escribe en este momento: *estou*."], ["estou descrevendo", "*Descrevendo* es «describiendo». Dijo *escrevendo*, «escribiendo»."]],
        ["a praia está lotada", ["a praia está molhada", "*Molhada* es mojada. Dijo *lotada*, llena de gente."], ["a praia está lotando", "*Está lotando* es «se está llenando». Dijo *lotada*: ya está llena."]],
        ["vou ver o jogo", ["vou ver o jogador", "*Jogador* es el jugador. Dijo *jogo*, el partido."], ["fui ver o jogo", "*Fui ver* es «fui a ver», ya pasó. Todavía no: *vou*."]],
        ["vamos comer", ["vamos comprar", "*Comprar* es comprar. Dijo *comer*."], ["vão comer", "*Vão* es «van», otros. Él va con su primo: *vamos*."]],
        ["quando vai visitar", ["quanto vai visitar", "*Quanto* es «cuánto». Pregunta la fecha: *quando*, «cuándo»."], ["quando vem visitar", "*Vem visitar* también se podría decir. Pero se oyó *vai*."]],
        ["a sua resposta", ["a sua proposta", "*Proposta* es propuesta. Dijo *resposta*, respuesta."], ["a tua resposta", "*Tua* es otra manera de decir «tu». Acá se oyó *sua*."]]
      ]
    },
    9: {
      cambios: [
        ["complicado", "demorado", "En colectivo es más *complicado*. *Demorado* es que tarda."],
        ["subo", "vou", "Por la escalera *subo*, subo. *Vou* es «voy»."],
        ["longe", "cheio", "La parada queda *longe*, lejos. *Cheio* es lleno."],
        ["aeroporto", "hospital", "Va al *aeroporto*, el aeropuerto. *Hospital* es el hospital."],
        ["prefiro", "costumo", "*Prefiro* es «prefiero». *Costumo* es «suelo»."],
        ["todo mundo", "muita gente", "*Todo mundo* es todos. *Muita gente* es mucha gente, no todos."]
      ],
      piezas: [
        ["pego o metrô", ["pega o metrô", "*Pega* es «toma», otra persona. Habla de sí: *pego*."], ["peguei o metrô", "*Peguei* es «tomé», una vez. Cuenta lo que hace siempre: *pego*."]],
        ["subo a pé", ["subi a pé", "*Subi* es «subí», antes. Dijo *subo*, de siempre."], ["sobe a pé", "*Sobe* es «sube», otra persona. Habla de sí: *subo*."]],
        ["pelos Arcos da Lapa", ["pelos arredores da Lapa", "*Arredores* son los alrededores. Dijo *Arcos*."], ["perto dos Arcos da Lapa", "*Perto dos* es «cerca de los». El tranvía pasa por ellos: *pelos*."]],
        ["fica longe", ["fica logo", "*Logo* es «enseguida». Dijo *longe*, «lejos»."], ["ficou longe", "*Ficou* es «quedó». Habla de cómo es siempre: *fica*."]],
        ["prefiro ir de táxi", ["prefere ir de táxi", "*Prefere* es «prefiere», otra persona. Habla de sí: *prefiro*."], ["preciso ir de táxi", "*Preciso* es «necesito». Dijo *prefiro*, «prefiero»."]],
        ["todo mundo anda", ["todo mundo andava", "*Andava* es «andaba», antes. Pasa todos los domingos: *anda*."], ["todo mundo nada", "*Nada* sería «todos nadan». Dijo *anda*, de andar en bici."]]
      ]
    },
    10: {
      cambios: [
        ["velho", "novo", "Es el hermano mayor, *mais velho*. *Mais novo* es el menor."],
        ["professora", "enfermeira", "La mujer es *professora*, maestra o profesora. *Enfermeira* es enfermera."],
        ["duas", "três", "Tienen *duas* hijas, dos. *Três* es tres."],
        ["praia", "piscina", "Las sobrinas adoran la *praia*, la playa. *Piscina* es la pileta."],
        ["namorado", "marido", "Vive con el *namorado*, el novio. *Marido* es el marido."],
        ["setenta", "sessenta", "El casamiento fue en el *setenta*. *Sessenta* es sesenta."]
      ],
      piezas: [
        ["Os meus pais", ["Os meus tios", "*Tios* son los tíos. Los padres son *pais*."], ["Os seus pais", "*Seus* sería «tus» o «sus». Habla de los suyos: *meus*."]],
        ["a mulher dele", ["a mulher dela", "*Dela* es «de ella». Habla del hermano: *dele*."], ["a melhor dele", "*A melhor dele* es «la mejor de él». Dijo *mulher*, su esposa."]],
        ["Eles têm duas filhas", ["Ele tem duas filhas", "*Ele* es uno solo. Las hijas son de los dos: *eles*."], ["Eles têm duas folhas", "*Folhas* son hojas. Dijo *filhas*, hijas."]],
        ["as minhas sobrinhas", ["os meus sobrinhos", "*Os meus sobrinhos* sería con algún varón. Son dos nenas."], ["as minhas vizinhas", "*Vizinhas* son las vecinas. Dijo *sobrinhas*."]],
        ["com o namorado dela", ["com o namorado dele", "*Dele* sería el novio de él. Habla de la hermana: *dela*."], ["com a namorada dela", "*A namorada* es la novia. Es un varón: *o namorado*."]],
        ["é do casamento deles", ["é do casamento delas", "*Delas* es «de ellas», dos mujeres. Son el abuelo y la abuela: *deles*."], ["é no casamento deles", "*No casamento* es «en el casamiento». La foto es del casamiento: *do*."]]
      ]
    },
    11: {
      cambios: [
        ["cedo", "juntos", "Salieron *cedo*, temprano. *Juntos* es juntos."],
        ["quatro", "cinco", "El viaje duró *quatro* horas. *Cinco* es cinco."],
        ["maravilhosa", "deliciosa", "La moqueca fue *maravilhosa*. *Deliciosa* es riquísima."],
        ["centro", "bairro", "Caminaron por el *centro* histórico. *Bairro* es barrio."],
        ["bar", "clube", "La música fue en un *bar*. *Clube* es un club."],
        ["cansado", "queimado", "Volvió *cansado*. *Queimado* es quemado por el sol."]
      ],
      piezas: [
        ["fui a Paraty", ["foi a Paraty", "*Foi* es «fue», otra persona. Cuenta su viaje: *fui*."], ["vou a Paraty", "*Vou* es «voy». Ya pasó: *fui*."]],
        ["pegamos um ônibus", ["pegaram um ônibus", "*Pegaram* es «tomaron», otros. Él fue también: *pegamos*."], ["pagamos um ônibus", "*Pagamos* es «pagamos». Dijo *pegamos*, «tomamos»."]],
        ["A viagem durou", ["A viagem dura", "*Dura* sería lo que dura siempre. Cuenta un viaje ya hecho: *durou*."], ["A viagem demorou", "*Demorou* es «tardó», y se podría decir. Pero se oyó *durou*."]],
        ["comemos uma moqueca", ["comeram uma moqueca", "*Comeram* es «comieron», otros. Él comió también: *comemos*."], ["queremos uma moqueca", "*Queremos* es «queremos». Dijo *comemos*, «comimos»."]],
        ["e fizemos um passeio", ["e fazemos um passeio", "*Fazemos* es «hacemos». Ya pasó: *fizemos*, «hicimos»."], ["e fiz um passeio", "*Fiz* es «hice», solo. Fue con Sofía: *fizemos*."]],
        ["Voltei no domingo", ["Voltou no domingo", "*Voltou* es «volvió», otra persona. Habla de sí: *voltei*."], ["Voltei num domingo", "*Num domingo* es «un domingo» cualquiera. Dijo *no*, «el»."]]
      ]
    },
    12: {
      cambios: [
        ["cabeça", "garganta", "Le duele la *cabeça*, la cabeza. *Garganta* es la garganta."],
        ["simples", "fácil", "El médico dice que es *simples*, simple. *Fácil* es fácil."],
        ["sete", "oito", "Tiene que dormir *sete* horas. *Oito* es ocho."],
        ["cinco", "seis", "Poco café después de las *cinco*. *Seis* es seis."],
        ["passe", "use", "Dice *passe* protector, «ponete». *Use* es «usá»."],
        ["tentar", "anotar", "El paciente va a *tentar*, probar. *Anotar* es anotar."]
      ],
      piezas: [
        ["me deito tarde", ["me deitei tarde", "*Deitei* es «me acosté», una vez. Le pasa siempre: *deito*."], ["me deito cedo", "*Cedo* es temprano. Dijo *tarde*."]],
        ["me levanto cansado", ["me levanta cansado", "*Me levanta* sería que otro lo levanta. Habla de sí: *me levanto*."], ["me levanto casado", "*Casado* es casado. Dijo *cansado*."]],
        ["Beba muita água", ["Bebo muita água", "*Bebo* es «tomo», yo. Es un consejo: *beba*, «tome»."], ["Bebe muita água", "*Bebe* es la orden con más confianza. El médico dijo *beba*."]],
        ["Não tome tanto café", ["Não toma tanto café", "*Não toma* es «no toma», o una orden muy de confianza. Dijo *tome*."], ["Não tomei tanto café", "*Tomei* es «tomé», ya pasó. Es un consejo: *tome*."]],
        ["e passe protetor solar", ["e passa protetor solar", "*Passa* es «pasa», o la orden con más confianza. Dijo *passe*."], ["e põe protetor solar", "*Põe* es «pone». Dijo *passe*."]],
        ["antes de se deitar", ["antes de se levantar", "*Levantar* es levantarse. Dijo *deitar*, acostarse."], ["antes de me deitar", "*Me deitar* sería «antes de acostarme yo». Le habla al paciente: *se*."]]
      ]
    },
    14: {
      cambios: [
        ["fevereiro", "janeiro", "No le gusta el calor de *fevereiro*, febrero. *Janeiro* es enero."],
        ["amigos", "vizinhos", "Come con los *amigos*. *Vizinhos* son los vecinos."],
        ["depois", "antes", "El açaí es *depois* de la playa, después. *Antes* es antes."],
        ["viagem", "visita", "Ella sueña con una *viagem*, un viaje. *Visita* es una visita."],
        ["enorme", "lindo", "Brasil es *enorme*. *Lindo* es lindo."],
        ["conhecer", "viajar", "Hay que *conhecer* más, conocer. *Viajar* es viajar."]
      ],
      piezas: [
        ["não gosto do calor", ["não gosto de calor", "*De calor* sería el calor en general. Acá es el *do* febrero."], ["não gosta do calor", "*Gosta* es «le gusta», a otro. Habla de sí: *gosto*."]],
        ["e adoro açaí", ["e adora açaí", "*Adora* es otra persona. Habla de sí: *adoro*."], ["e adorei açaí", "*Adorei* es «me encantó», una vez. Habla de su gusto de siempre: *adoro*."]],
        ["Preciso de pouco", ["Precisa de pouco", "*Precisa* es «necesita», otra persona. Habla de sí: *preciso*."], ["Preciso de outro", "*Outro* es «otro». Dijo *pouco*."]],
        ["gosta mais de forró", ["gosto mais de forró", "*Gosto* sería «me gusta», a mí. Habla de la novia: *gosta*."], ["gosta mais do forró", "*Do forró* sería uno en particular. Se oyó *de*."]],
        ["e sonha com", ["e sonhei com", "*Sonhei* es «soñé». Ella sueña ahora: *sonha*."], ["e sonha em", "*Sonha em* va antes de una acción, como *em viajar*. Acá se oyó *com*."]],
        ["ela tem razão", ["ela tinha razão", "*Tinha* es «tenía». Dijo *tem*, «tiene»."], ["ele tem razão", "*Ele* es «él». Habla de la novia: *ela*."]]
      ]
    },
    15: {
      cambios: [
        ["criança", "pequeno", "Dice «cuando era *criança*», chico. *Pequeno* es chiquito."],
        ["velha", "grande", "La casa era *velha*, vieja. *Grande* es grande."],
        ["jornal", "pão", "El abuelo compraba el *jornal*, el diario. *Pão* es pan."],
        ["rua", "praça", "Jugaban en la *rua*, la calle. *Praça* es la plaza."],
        ["celular", "internet", "No había *celular*. *Internet* es internet."],
        ["mudou", "acabou", "Todo *mudou*, cambió. *Acabou* es «se terminó»."]
      ],
      piezas: [
        ["eu era criança", ["eu fui criança", "*Fui* miraría la niñez como algo cerrado. Cuenta cómo era: *era*."], ["ele era criança", "*Ele* es «él». Habla de sí: *eu*."]],
        ["passava as férias", ["passei as férias", "*Passei* es «pasé», una vez. Lo hacía siempre: *passava*."], ["passavam as férias", "*Passavam* es «pasaban», otros. Habla de sí: *passava*."]],
        ["na casa da minha avó", ["na casa do meu avô", "*Do meu avô* es «de mi abuelo». Dijo *da minha avó*, de mi abuela."], ["na casa da minha tia", "*Tia* es tía. Dijo *avó*, abuela."]],
        ["eu descia de bonde", ["eu desci de bonde", "*Desci* es «bajé», una vez. Era una costumbre: *descia*."], ["eu descia do bonde", "*Descer do bonde* es bajarse del tranvía. Él bajaba en tranvía: *de*."]],
        ["a gente brincava", ["a gente brinca", "*Brinca* es «juega», ahora. Cuenta lo de antes: *brincava*."], ["a gente brigava", "*Brigava* es «se peleaba». Dijo *brincava*, «jugaba»."]],
        ["o bonde parou", ["o bonde passou", "*Passou* es «pasó». Dijo *parou*: dejó de andar."], ["o bonde parava", "*Parava* es «paraba», muchas veces. Fue una sola: *parou*."]]
      ]
    },
    16: {
      cambios: [
        ["linda", "preta", "La cartera era *linda*. *Preta* es negra."],
        ["ligou", "escreveu", "Dice *me ligou*, me llamó por teléfono. *Escreveu* es «escribió»."],
        ["jantar", "almoço", "Se la da en el *jantar*, la cena. *Almoço* es el almuerzo."],
        ["ajuda", "ensina", "Pregunta *me ajuda?*, ¿me ayudás? *Ensina* es «enseñás»."],
        ["surpresas", "presentes", "A Bia le encantan las *surpresas*. *Presentes* son regalos."],
        ["conto", "digo", "Después te *conto*, te cuento. *Digo* es «digo»."]
      ],
      piezas: [
        ["mas não a comprei", ["mas não o comprei", "*O* sería para algo como *o presente*. La cartera es *a bolsa*: *a*."], ["mas não a comprou", "*Comprou* es «compró», otra persona. Dijo *comprei*, «compré»."]],
        ["me ligou", ["me ligava", "*Ligava* es «me llamaba», seguido. Fue una vez: *ligou*."], ["te ligou", "*Te* es «a vos». Lo llamó a quien habla: *me*."]],
        ["Vou comprá-la", ["Vou comprá-lo", "*Lo* sería para algo como *o presente*. Es la cartera: *la*."], ["Vou mostrá-la", "*Mostrá-la* es «mostrarla». Dijo *comprá-la*."]],
        ["dar para ela", ["dar para ele", "*Ele* es «él». El regalo es para Bia: *ela*."], ["dar com ela", "*Dar com ela* es «toparse con ella». Dijo *para ela*."]],
        ["e eu a conheço", ["e eu o conheço", "*O* sería a un varón. Habla de Bia: *a*."], ["e eu a conheci", "*Conheci* es «la conocí». Dijo *conheço*, «la conozco»."]],
        ["Depois te conto", ["Depois me conta", "*Me conta* es «contame». El que cuenta es el que habla: *te conto*."], ["Depois te contei", "*Contei* es «conté», ya pasó. Todavía no: *conto*."]]
      ]
    },
    17: {
      cambios: [
        ["mudar", "piorar", "El tiempo va a *mudar*, cambiar. *Piorar* es empeorar."],
        ["Sul", "Norte", "Lloverá en la Zona *Sul*. *Norte* es la otra punta de la ciudad."],
        ["vinte", "quinze", "Baja a *vinte* grados. *Quinze* es quince."],
        ["trabalho", "escritório", "Lleva el paraguas al *trabalho*. *Escritório* es la oficina."],
        ["ano", "mês", "El curso es el *ano* que viene. *Mês* es mes."],
        ["chefe", "pai", "Se lo dirá al *chefe*, el jefe. *Pai* es el padre."]
      ],
      piezas: [
        ["choverá forte", ["choveu forte", "*Choveu* es «llovió». Es un pronóstico: *choverá*, «lloverá»."], ["chovia forte", "*Chovia* es «llovía», antes. Dijo *choverá*, «lloverá»."]],
        ["a temperatura cairá", ["a temperatura caiu", "*Caiu* es «bajó», ya pasó. Dijo *cairá*, «bajará»."], ["a temperatura sairá", "*Sairá* es «saldrá». Dijo *cairá*, de caer."]],
        ["o sol voltará", ["o sol voltou", "*Voltou* es «volvió». Todavía no pasó: *voltará*."], ["o sol voltava", "*Voltava* es «volvía», antes. Dijo *voltará*, «volverá»."]],
        ["levarei o guarda-chuva", ["levei o guarda-chuva", "*Levei* es «llevé». Dijo *levarei*, «llevaré»."], ["lavarei o guarda-chuva", "*Lavarei* es «lavaré». Dijo *levarei*, «llevaré»."]],
        ["farei um curso", ["faria um curso", "*Faria* es «haría», si pudiera. Lo da por hecho: *farei*, «haré»."], ["fiz um curso", "*Fiz* es «hice», ya pasó. Es para más adelante: *farei*."]],
        ["Direi isso", ["Diria isso", "*Diria* es «diría». Dijo *direi*, «diré»."], ["Dei isso", "*Dei* es «di», de dar. Dijo *direi*, «diré»."]]
      ]
    },
    18: {
      cambios: [
        ["quatro", "cinco", "La mesa es para *quatro*. *Cinco* es cinco."],
        ["sábado", "sexta", "Reserva para el *sábado*. *Sexta* es viernes."],
        ["oito", "nove", "Puede llegar a las *oito*, ocho. *Nove* es nueve."],
        ["Perfeito", "Combinado", "Responde *Perfeito*. *Combinado* es «hecho, quedamos así»."],
        ["irmã", "mãe", "La que no come carne es la *irmã*, la hermana. *Mãe* es la madre."],
        ["bolo", "doce", "Pide un *bolo*, una torta. *Doce* es un dulce."]
      ],
      piezas: [
        ["Eu gostaria de reservar", ["Eu gostei de reservar", "*Gostei* es «me gustó». Dijo *gostaria*, «quisiera»."], ["Eu gostaria de preservar", "*Preservar* es cuidar, conservar. Dijo *reservar*."]],
        ["Seria possível", ["Será possível", "*Será* es «será». Para pedir con cuidado dijo *seria*, «sería»."], ["Era possível", "*Era* es «era», de antes. Dijo *seria*, «sería»."]],
        ["O senhor poderia chegar", ["O senhor podia chegar", "*Podia* también se usa para pedir. Acá se oyó *poderia*, «podría»."], ["A senhora poderia chegar", "*A senhora* es para una mujer. Dijo *o senhor*."]],
        ["vocês teriam", ["vocês tinham", "*Tinham* es «tenían», antes. Para preguntar con cortesía dijo *teriam*."], ["vocês terão", "*Terão* es «tendrán». Dijo *teriam*, «tendrían»."]],
        ["Eu recomendaria", ["Eu recomendava", "*Recomendava* es «recomendaba». Dijo *recomendaria*, «recomendaría»."], ["Eu recomendarei", "*Recomendarei* es «recomendaré». Dijo *recomendaria*, «recomendaría»."]],
        ["para o aniversário dela", ["para o aniversário dele", "*Dele* es «de él». La que cumple es ella: *dela*."], ["pelo aniversário dela", "*Pelo* es «por el». La torta es para el cumpleaños: *para o*."]]
      ]
    },
    19: {
      cambios: [
        ["mim", "nós", "Dice «para *mim*», para mí. *Para nós* es para nosotros."],
        ["país", "continente", "Los mejores restaurantes del *país*. *Continente* es el continente."],
        ["Ipanema", "Copacabana", "Habla del alquiler en *Ipanema*, no en *Copacabana*."],
        ["muitas", "várias", "Más caro que en *muitas* ciudades, muchas. *Várias* es varias."],
        ["europeias", "americanas", "Compara con ciudades *europeias*, de Europa. *Americanas* son de América."],
        ["Arpoador", "Leblon", "El atardecer es el del *Arpoador*, no el del *Leblon*."]
      ],
      piezas: [
        ["é menor que São Paulo", ["é maior que São Paulo", "*Maior* es más grande. Dijo *menor*, más chica."], ["é melhor que São Paulo", "*Melhor* es mejor. Dijo *menor*, más chica."]],
        ["os melhores restaurantes", ["os maiores restaurantes", "*Maiores* son los más grandes. Dijo *melhores*, los mejores."], ["os menores restaurantes", "*Menores* son los más chicos. Dijo *melhores*."]],
        ["é ainda pior", ["é sempre pior", "*Sempre* es siempre. Dijo *ainda*, «todavía»."], ["é ainda melhor", "*Melhor* es mejor. Dijo *pior*, peor."]],
        ["tão bom quanto", ["tão bom quando", "*Quando* es «cuando». Para comparar se dice *tão bom quanto*."], ["tão boa quanto", "*Boa* iría con algo como *a carne*. Habla de *o café*: *bom*."]],
        ["mais caro que", ["mais claro que", "*Claro* es claro. Dijo *caro*."], ["mais cara que", "*Cara* iría con algo como *a casa*. Habla del alquiler: *caro*."]],
        ["o mais bonito do mundo", ["o mais bonito no mundo", "*No mundo* es «en el mundo», y se podría. Acá se oyó *do*, «del»."], ["o mais bonito de todos", "*De todos* es «de todos». Dijo *do mundo*."]]
      ]
    },
    20: {
      cambios: [
        ["Ontem", "Domingo", "Fue *Ontem*, ayer. *Domingo* es el domingo."],
        ["vendedor", "surfista", "No había ningún *vendedor*. *Surfista* es surfista."],
        ["mar", "sol", "Estaban él y el *mar*. *Sol* es el sol."],
        ["mate", "suco", "Compró *mate* frío. *Suco* es jugo."],
        ["Algumas", "Poucas", "*Algumas* pessoas es «algunas». *Poucas* es «pocas»."],
        ["acordado", "preocupado", "El guardavidas no parecía *acordado*, despierto. *Preocupado* es preocupado."]
      ],
      piezas: [
        ["não tinha ninguém", ["não vinha ninguém", "*Vinha* es «venía». Dijo *tinha*, «había»."], ["não tinha nenhum", "*Nenhum* es «ninguno». Para «nadie» dijo *ninguém*."]],
        ["Comprei tudo", ["Comprou tudo", "*Comprou* es «compró», otra persona. Habla de sí: *comprei*."], ["Compro tudo", "*Compro* es «compro», en general. Fue ese día: *comprei*."]],
        ["mas ninguém entrou", ["mas alguém entrou", "*Alguém* es «alguien»: al revés. Dijo *ninguém*."], ["mas ninguém entra", "*Entra* es «entra», ahora. Cuenta lo que pasó: *entrou*."]],
        ["Eu também não entrei", ["Eu também não entro", "*Entro* sería «no entro», nunca. Cuenta ese día: *entrei*."], ["Eu tampouco entrei", "*Tampouco* es «tampoco», y se puede. Pero se oyó *também não*."]],
        ["o salva-vidas parecia", ["o salva-vidas aparecia", "*Aparecia* es «aparecía». Dijo *parecia*, «parecía»."], ["o salva-vidas parece", "*Parece* es «parece», ahora. Dijo *parecia*."]],
        ["tem medo de água", ["tem nojo de água", "*Nojo* es asco. Dijo *medo*, miedo."], ["tem medo de agulha", "*Agulha* es aguja. Dijo *água*."]]
      ]
    },
    21: {
      cambios: [
        ["relatórios", "ajuda", "El jefe pide *relatórios*, informes. *Ajuda* es ayuda."],
        ["praia", "academia", "Va menos a la *praia*, la playa. *Academia* es el gimnasio."],
        ["mal", "pouco", "Ha comido *mal*. *Pouco* es poco."],
        ["Ontem", "Hoje", "Fue *Ontem*, ayer. *Hoje* es hoy."],
        ["presente", "carinho", "Nunca había recibido un *presente*, un regalo. *Carinho* es un gesto de cariño."],
        ["simpáticos", "gentis", "Tienen fama de *simpáticos*. *Gentis* es amables."]
      ],
      piezas: [
        ["tenho trabalhado muito", ["tinha trabalhado muito", "*Tinha trabalhado* es «había trabajado», antes. Es algo que sigue: *tenho*."], ["tem trabalhado muito", "*Tem* sería otra persona. Habla de sí: *tenho*."]],
        ["tem me pedido", ["tem me mandado", "*Mandado* sería que él le manda cosas. Dijo *pedido*: se las pide."], ["tinha me pedido", "*Tinha me pedido* es «me había pedido». Todavía pasa: *tem*."]],
        ["tenho ido menos", ["tenho lido menos", "*Lido* es «leído». Dijo *ido*."], ["tenho ido mais", "*Mais* es «más». Dijo *menos*."]],
        ["já tinha preparado", ["já tem preparado", "*Tem preparado* sería «viene preparando». La torta ya estaba: *tinha*."], ["já tinha comprado", "*Comprado* es comprado. La torta la preparó: *preparado*."]],
        ["ela tinha percebido", ["ela tinha recebido", "*Recebido* es recibido. Dijo *percebido*, «notado»."], ["ele tinha percebido", "*Ele* es «él». Es la vecina: *ela*."]],
        ["Nunca tinha recebido", ["Nunca tenho recebido", "*Tenho recebido* es «vengo recibiendo». Dijo *tinha*, «había»."], ["Nunca tinha percebido", "*Percebido* es «notado». Dijo *recebido*, «recibido»."]]
      ]
    },
    22: {
      cambios: [
        ["alto", "topo", "Está *no alto*, en lo alto. *No topo* es en la cima."],
        ["engenheiro", "arquiteto", "Heitor da Silva Costa era *engenheiro*. *Arquiteto* es arquitecto."],
        ["romeno", "italiano", "Leonida era *romeno*, rumano. *Italiano* es italiano."],
        ["turistas", "pessoas", "Dice *turistas*. *Pessoas* es personas."],
        ["pagos", "comprados", "Pregunta si están *pagos*, pagados. *Comprados* es comprados."],
        ["trem", "van", "Suben de *trem*, en tren. *Van* es una combi."]
      ],
      piezas: [
        ["foi inaugurado", ["foi inaugurada", "*Inaugurada* iría con algo como *a estátua*. Habla de *o Cristo*."], ["é inaugurado", "*É* sería ahora. Pasó hace mucho: *foi*."]],
        ["pelo engenheiro", ["para o engenheiro", "*Para o* es «para el». Lo hizo él: *pelo*, «por el»."], ["pelo estrangeiro", "*Estrangeiro* es extranjero. Dijo *engenheiro*."]],
        ["o rosto foi esculpido", ["o resto foi esculpido", "*Resto* es «el resto». Dijo *rosto*, la cara."], ["o rosto foi escolhido", "*Escolhido* es elegido. Dijo *esculpido*."]],
        ["a estátua foi eleita", ["a estátua foi feita", "*Feita* es «hecha». Dijo *eleita*, «elegida»."], ["a estátua foi aceita", "*Aceita* es aceptada. Dijo *eleita*, «elegida»."]],
        ["ela é visitada", ["ele é visitado", "*Ele* sería para *o Cristo*. Acá habla de *a estátua*: *ela*."], ["ela foi visitada", "*Foi* es «fue», antes. Pasa hoy: *é*."]],
        ["já estão pagos", ["já estão pagas", "*Pagas* iría con algo como *as entradas*. Habla de *os ingressos*."], ["já estão postos", "*Postos* es «puestos». Dijo *pagos*."]]
      ]
    },
    23: {
      cambios: [
        ["tranquila", "rápida", "Desea una mudanza *tranquila*. *Rápida* es rápida."],
        ["importante", "bom", "Dice que es *importante*. *É bom* es «conviene»."],
        ["começo", "verão", "El calor se nota *no começo*, al principio. *No verão* es en verano."],
        ["amigos", "vizinhos", "Quiere presentarle a sus *amigos*. *Vizinhos* son vecinos."],
        ["samba", "choro", "La ronda es de *samba*. *Choro* es otra música brasileña."],
        ["cidade", "praia", "Va a adorar la *cidade*, la ciudad. *Praia* es la playa."]
      ],
      piezas: [
        ["que você esteja bem", ["que você está bem", "*Está* afirma que está bien. Con *espero que* dijo *esteja*, un deseo."], ["que você esteve bem", "*Esteve* es «estuviste». Habla de ahora: *esteja*."]],
        ["que você use", ["que você usa", "*Usa* cuenta lo que hacés. Es un consejo: *use*."], ["que você usasse", "*Usasse* es «usaras», como tras «sería bueno». Dijo *use*."]],
        ["e que beba", ["e que bebe", "*Bebe* cuenta que tomás. Acá aconseja: *beba*."], ["e que bebia", "*Bebia* es «tomaba». Dijo *beba*, «tomes»."]],
        ["Quero que você conheça", ["Queria que você conhecesse", "*Queria que conhecesse* es «querría que conocieras». Dijo *quero que conheça*."], ["Quero que vocês conheçam", "*Vocês* les habla a varios. La carta es para una sola: *você*."]],
        ["tomara que vocês se deem", ["tomara que vocês se veem", "*Se veem* es «se ven». Dijo *se deem*, «se lleven»."], ["tomara que vocês se dessem", "*Se dessem* es «se llevaran», como algo difícil. Dijo *se deem*."]],
        ["E não deixe de ir", ["E não deixa de ir", "*Deixa* es «deja», o la orden con más confianza. Dijo *deixe*."], ["E não deixei de ir", "*Deixei* es «dejé». Es un consejo: *deixe*."]]
      ]
    },
    24: {
      cambios: [
        ["sábado", "domingo", "La caminata es el *sábado*. *Domingo* es domingo."],
        ["ruim", "feio", "*Ruim* es malo. *Tempo feio* es tiempo feo."],
        ["sair", "chegar", "Hay que *sair* temprano, salir. *Chegar* es llegar."],
        ["água", "frutas", "Pide llevar *água*, agua. *Frutas* son frutas."],
        ["prontos", "juntos", "Esperan a que todos estén *prontos*, listos. *Juntos* es juntos."],
        ["nublado", "frio", "El día puede estar *nublado*. *Frio* es frío."]
      ],
      piezas: [
        ["a menos que chova", ["a menos que chore", "*Chore* es de llorar. Dijo *chova*, de llover."], ["a não ser que chova", "*A não ser que* dice lo mismo, «salvo que». Pero se oyó *a menos que*."]],
        ["Caso o tempo esteja", ["Caso o tempo fique", "*Fique* es «se ponga», y se podría. Acá se oyó *esteja*, «esté»."], ["Caso o tempo seja", "*Seja* es para cómo es algo siempre. El tiempo de ese día: *esteja*."]],
        ["para que possamos ver", ["para que pudéssemos ver", "*Pudéssemos* es «pudiéramos», mirando atrás. Dijo *possamos*, «podamos»."], ["para que possam ver", "*Possam* es «puedan», otros. El que habla va también: *possamos*."]],
        ["a trilha seja curta", ["a trilha seja dura", "*Dura* es difícil. Dijo *curta*, corta."], ["a trilha fosse curta", "*Fosse* es «fuera», imaginando. El sendero es corto: *seja*."]],
        ["antes que todos estejam", ["antes que todos fiquem", "*Fiquem* es «queden», y se podría. Acá se oyó *estejam*."], ["antes de todos estarem", "*Antes de todos estarem* dice lo mismo de otro modo. Se oyó *antes que*."]],
        ["E não se esqueçam", ["E não se esqueceram", "*Esqueceram* es «se olvidaron», ya pasó. Es un pedido: *esqueçam*."], ["E não se esqueça", "*Esqueça* sería a una sola persona. Les habla a varios: *esqueçam*."]]
      ]
    },
    25: {
      cambios: [
        ["colonizadores", "portugueses", "Dice *colonizadores*, los que colonizaban. *Portugueses* son portugueses."],
        ["ataques", "exércitos", "Resistió los *ataques*. *Exércitos* son ejércitos."],
        ["livros", "professores", "Hablan de él los *livros*, los libros. *Professores* son profesores."],
        ["cinco", "sete", "Murió en el noventa y *cinco*. *Sete* es siete."],
        ["líder", "chefe", "Dice *líder*. *Chefe* es jefe."],
        ["celebra", "comemora", "Brasil *celebra* ese día. *Comemora* es «conmemora»."]
      ],
      piezas: [
        ["que fugiam", ["que fugiram", "*Fugiram* es «huyeron», de una vez. Habla de algo que pasaba seguido: *fugiam*."], ["que fingiam", "*Fingiam* es «fingían». Dijo *fugiam*, «huían»."]],
        ["cuja população", ["com a população", "*Com a* es «con la». Para «cuya población» dijo *cuja*."], ["cuja produção", "*Produção* es producción. Dijo *população*."]],
        ["ficava na Serra", ["ficou na Serra", "*Ficou* es «quedó», de una vez. Dice dónde estaba: *ficava*."], ["ficava na terra", "*Terra* es tierra. Dijo *Serra*."]],
        ["resistiu durante", ["resiste durante", "*Resiste* es «resiste», ahora. Ya terminó: *resistiu*."], ["insistiu durante", "*Insistiu* es «insistió». Dijo *resistiu*."]],
        ["de quem os livros", ["de que os livros", "*De que* se usa más para cosas. Acá es una persona y dijo *de quem*."], ["com quem os livros", "*Com quem* es «con quien». Dijo *de quem*, «de quien»."]],
        ["em que o Brasil", ["em quem o Brasil", "*Quem* es para personas. Habla de un día: *em que*."], ["e que o Brasil", "*E que* es «y que». Dijo *em que*, «en el que»."]]
      ]
    },
    27: {
      cambios: [
        ["verão", "encontrarão", "Dice *verão*, «verán». *Encontrarão* es «encontrarán»."],
        ["atravessou", "cruzou", "La corte *atravessou* el océano. *Cruzou* es «cruzó»."],
        ["depois", "também", "*Depois* es «después». *Também* es «también»."],
        ["fundou", "criou", "Dom João *fundou* el jardín, lo fundó. *Criou* es «creó»."],
        ["livros", "documentos", "Trajeron *livros*, libros. *Documentos* son documentos."],
        ["única", "primeira", "Río fue la *única*. *Primeira* es la primera."]
      ],
      piezas: [
        ["Quando vocês chegarem", ["Quando vocês chegaram", "*Chegaram* es «llegaron», ya pasó. Todavía no: *chegarem*."], ["Quando vocês chegam", "*Chegam* es cada vez que llegan. Es una visita por venir: *chegarem*."]],
        ["Se vocês quiserem", ["Se vocês querem", "*Querem* pregunta por ahora. Para más tarde dijo *quiserem*."], ["Se vocês quisessem", "*Quisessem* es «si quisieran», más dudoso. Dijo *quiserem*."]],
        ["Assim que terminarmos", ["Assim que terminássemos", "*Terminássemos* es «termináramos», mirando atrás. Dijo *terminarmos*, que está por venir."], ["Assim que terminarem", "*Terminarem* es que terminen otros. El guía se incluye: *terminarmos*."]],
        ["cujo acervo", ["cujo acerto", "*Acerto* es acierto. Dijo *acervo*, la colección."], ["com o acervo", "*Com o* es «con el». Para «cuya colección» dijo *cujo*."]],
        ["Enquanto estiverem", ["Enquanto estiveram", "*Estiveram* es «estuvieron», ya pasó. Habla de su visita: *estiverem*."], ["Enquanto estiver", "*Estiver* sería una sola persona. Les habla a varios: *estiverem*."]],
        ["lembrem-se", ["lembram-se", "*Lembram-se* es «se acuerdan». Es un pedido: *lembrem-se*."], ["lembrem-me", "*Lembrem-me* es «recuérdenme». Dijo *lembrem-se*, «acuérdense»."]]
      ]
    },
    28: {
      cambios: [
        ["jovem", "novo", "Dice *jovem* rei, joven. *Novo rei* es el rey nuevo."],
        ["filhos", "herdeiros", "No tenía *filhos*, hijos. *Herdeiros* son herederos."],
        ["portugueses", "soldados", "No lo aceptaron muchos *portugueses*. *Soldados* son soldados."],
        ["glória", "força", "El país recuperaría su *glória*. *Força* es fuerza."],
        ["pobre", "triste", "La literatura sería más *pobre*. *Triste* es triste."],
        ["esperar", "encontrar", "Si pudieras *esperar* a alguien. *Encontrar* es encontrar."]
      ],
      piezas: [
        ["se o rei voltasse", ["se o rei voltar", "*Voltar* sería «si vuelve». Lo contaban como algo soñado: *voltasse*."], ["se o rei voltava", "*Voltava* es «volvía». Imaginando, dijo *voltasse*, «volviera»."]],
        ["o país recuperaria", ["o país recuperava", "*Recuperava* es «recuperaba». Dijo *recuperaria*, «recuperaría»."], ["o país recuperará", "*Recuperará* lo da por seguro. Dijo *recuperaria*, «recuperaría»."]],
        ["mito não existisse", ["mito não existe", "*Não existe* diría que no existe. Lo imagina: *existisse*, «existiera»."], ["mito não insistisse", "*Insistisse* es «insistiera». Dijo *existisse*."]],
        ["seria mais pobre", ["será mais pobre", "*Será* es «será». Dijo *seria*, «sería»."], ["era mais pobre", "*Era* es «era», de antes. Dijo *seria*, «sería»."]],
        ["o transformou em poesia", ["a transformou em poesia", "*A* iría con algo como *a espera*. Habla de *o mito*: *o*."], ["o transformava em poesia", "*Transformava* es «transformaba». Dijo *transformou*, «transformó»."]],
        ["se pudesse esperar", ["se puder esperar", "*Puder* es para algo posible. Es un juego imaginado: *pudesse*."], ["se pudesse operar", "*Operar* es operar. Dijo *esperar*."]]
      ]
    },
    29: {
      cambios: [
        ["trezentos", "duzentos", "Fueron cerca de *trezentos*, trescientos. *Duzentos* es doscientos."],
        ["partia", "nascia", "El método *partia de* palabras. *Nascia de* es «nacía de»."],
        ["discutirem", "entenderem", "Era para *discutirem*, para que discutieran. *Entenderem* es «para que entendieran»."],
        ["letras", "sílabas", "No bastaba con las *letras*. *Sílabas* son sílabas."],
        ["preso", "perseguido", "Fue *preso*. *Perseguido* es perseguido."],
        ["escreveu", "repetiu", "La frase que *escreveu*, escribió. *Repetiu* es «repitió»."]
      ],
      piezas: [
        ["a lerem e escreverem", ["a ler e escrever", "*Ler e escrever* dice lo mismo sin marcar quiénes. Se oyó *lerem* y *escreverem*."], ["a lerem e entenderem", "*Entenderem* es «entender». Dijo *escreverem*, «escribir»."]],
        ["os alunos discutirem", ["os alunos discutiram", "*Discutiram* es «discutieron», lo que pasó. Habla del objetivo: *discutirem*."], ["os alunos discutir", "*Discutir* solo no marca quiénes. Se oyó *discutirem*."]],
        ["os oprimidos aprenderem", ["os oprimidos aprendiam", "*Aprendiam* es «aprendían». Con *bastava* dijo *aprenderem*."], ["os oprimidos aprenderam", "*Aprenderam* es «aprendieron». Dijo *aprenderem*."]],
        ["precisavam ler", ["precisava ler", "*Precisava* sería uno solo. Son los oprimidos: *precisavam*."], ["precisariam ler", "*Precisariam* es «necesitarían». Dijo *precisavam*, «necesitaban»."]],
        ["partiu para o exílio", ["partiu do exílio", "*Do exílio* es «desde el exilio», al revés. Se fue al exilio: *para o*."], ["partiu para o exterior", "*Exterior* es el extranjero. Dijo *exílio*, el exilio."]],
        ["nós lembrarmos", ["nós lembrávamos", "*Lembrávamos* es «recordábamos», antes. Con *é importante* dijo *lembrarmos*."], ["nós lembraremos", "*Lembraremos* es «recordaremos». Dijo *lembrarmos*."]]
      ]
    },
    30: {
      cambios: [
        ["exigiram", "pediram", "Las Cortes *exigiram*, exigieron. *Pediram* es «pidieron»."],
        ["obedecido", "aceitado", "Si hubiera *obedecido*. *Aceitado* es «aceptado»."],
        ["vários", "quatro", "Dice *vários* países, varios. *Quatro* es cuatro."],
        ["revolução", "guerra", "La élite temía una *revolução*. *Guerra* es guerra."],
        ["radical", "violenta", "La ruptura sería más *radical*. *Violenta* es violenta."],
        ["sabemos", "saberemos", "*Não sabemos* es «no sabemos». *Saberemos* es «sabremos»."]
      ],
      piezas: [
        ["Dom Pedro voltasse", ["Dom Pedro voltava", "*Voltava* es «volvía». Con *exigiram que* dijo *voltasse*, «volviera»."], ["Dom Pedro voltaria", "*Voltaria* es «volvería». Dijo *voltasse*, «volviera»."]],
        ["Se tivesse obedecido", ["Se tiver obedecido", "*Tiver* es para algo que todavía puede haber pasado. No volvió: *tivesse*."], ["Se tinha obedecido", "*Tinha* es «había». Imaginando otra historia dijo *tivesse*, «hubiera»."]],
        ["tivesse se dividido", ["tinha se dividido", "*Tinha* es «se había dividido», como un hecho. Imaginando dijo *tivesse*."], ["teria se dividido", "*Teria* es «habría», y podría ser. Acá, con *talvez*, se oyó *tivesse*."]],
        ["não tivesse temido", ["não tivesse tido", "*Tido* es «tenido». Dijo *temido*, de temer."], ["não teria temido", "*Teria temido* es «habría temido». Después de *se* dijo *tivesse*."]],
        ["teria sido mais", ["tinha sido mais", "*Tinha sido* es «había sido», un hecho. Es una suposición: *teria*."], ["teria ido mais", "*Ido* es «ido». Dijo *sido*."]],
        ["teria acabado antes", ["terá acabado antes", "*Terá* es «habrá», una duda sobre lo que pasó. Imagina otra historia: *teria*."], ["teria começado antes", "*Começado* es empezado. Dijo *acabado*, terminado."]]
      ]
    },
    31: {
      cambios: [
        ["conheceu", "entrevistou", "Audálio la *conheceu*, la conoció. *Entrevistou* es «entrevistó»."],
        ["via", "ouvia", "Escribía todo lo que *via*, veía. *Ouvia* es «oía»."],
        ["impressionado", "emocionado", "Quedó *impressionado*. *Emocionado* es emocionado."],
        ["escreveu", "dizia", "Carolina *escreveu*, escribió. *Dizia* es «decía»."],
        ["cidade", "sociedade", "El cuarto de los trastos de la *cidade*. *Sociedade* es la sociedad."],
        ["muitas", "várias", "A *muitas* lenguas, muchas. *Várias* es varias."]
      ],
      piezas: [
        ["disse que escrevia", ["disse que escreve", "*Escreve* es «escribe». Contando en pasado dijo *escrevia*."], ["disse que escreveria", "*Escreveria* es «escribiría». Dijo *escrevia*, «escribía»."]],
        ["se ele queria", ["se ela queria", "*Ela* es «ella». Se lo pregunta a él: *ele*."], ["se ele quereria", "*Quereria* es «querría». Dijo *queria*, «quería»."]],
        ["lê-los", ["lê-las", "*Las* iría con algo como *as folhas*. Son los cuadernos: *los*."], ["vê-los", "*Vê-los* es «verlos». Dijo *lê-los*, «leerlos»."]],
        ["que tinha ficado", ["que tem ficado", "*Tem ficado* es «viene quedando». Dijo *tinha ficado*, «había quedado»."], ["que tinha falado", "*Falado* es hablado. Dijo *ficado*."]],
        ["os diários viraram", ["os diários viram", "*Viram* es «vieron». Dijo *viraram*, «se convirtieron»."], ["os diários tiraram", "*Tiraram* es «sacaron». Dijo *viraram*."]],
        ["foi traduzido", ["foi produzido", "*Produzido* es producido. Dijo *traduzido*."], ["tinha traduzido", "*Tinha traduzido* sería que el libro tradujo algo. Lo tradujeron: *foi*."]]
      ]
    },
    32: {
      cambios: [
        ["período", "domínio", "Dice el *período* colonial, la época. *Domínio* es dominio."],
        ["Primeiro", "Antes", "Empieza con *Primeiro*, primero. *Antes* es antes."],
        ["valiosa", "procurada", "La tintura era *valiosa*. *Procurada* es buscada."],
        ["cidades", "vilas", "Se fundaron *cidades*, ciudades. *Vilas* son pueblos."],
        ["Diz-se", "Sabe-se", "*Diz-se* es «se dice». *Sabe-se* es «se sabe»."],
        ["sustentou", "construiu", "Habla de quién los *sustentou*, los sostuvo. *Construiu* es «construyó»."]
      ],
      piezas: [
        ["extraía-se o pau-brasil", ["extraiu-se o pau-brasil", "*Extraiu-se* es «se extrajo», de una vez. Era cosa de siempre: *extraía-se*."], ["atraía-se o pau-brasil", "*Atraía-se* es «se atraía». Dijo *extraía-se*, «se sacaba»."]],
        ["de que se fazia", ["de que se faria", "*Faria* es «haría». Dijo *fazia*, «se hacía»."], ["do que se fazia", "*Do que* es «de lo que». Dijo *de que*: del palo brasil."]],
        ["trouxeram-se milhões", ["trouxe-se milhões", "*Trouxe-se* iría con una sola cosa. Son millones: *trouxeram-se*."], ["traziam-se milhões", "*Traziam-se* es «se traían». Dijo *trouxeram-se*, «se trajeron»."]],
        ["descobriu-se ouro", ["descobria-se ouro", "*Descobria-se* es «se descubría». Fue un momento: *descobriu-se*."], ["cobriu-se ouro", "*Cobriu-se* es «se cubrió». Dijo *descobriu-se*."]],
        ["fundaram-se cidades", ["fundiram-se cidades", "*Fundiram-se* es «se fundieron», se juntaron. Dijo *fundaram-se*."], ["fundou-se cidades", "*Fundou-se* iría con una sola, en la forma cuidada. Son varias: *fundaram-se*."]],
        ["de quem os sustentou", ["do que os sustentou", "*Do que* es «de lo que», una cosa. Habla de personas: *de quem*."], ["de quem os sustentava", "*Sustentava* es «sostenía». Dijo *sustentou*, «sostuvo»."]]
      ]
    },
    33: {
      cambios: [
        ["menino", "jovem", "Se mudó siendo *menino*, chico. *Jovem* es joven."],
        ["Tornou-se", "Fez-se", "*Tornou-se* es «se volvió». *Fez-se* es «se hizo»."],
        ["oradores", "escritores", "Fue de los grandes *oradores*, los que hablan en público. *Escritores* son escritores."],
        ["colonos", "governantes", "Criticaba a los *colonos*. *Governantes* son los que gobiernan."],
        ["Defendeu", "Protegeu", "*Defendeu* es «defendió». *Protegeu* es «protegió»."],
        ["escravização", "violência", "Estaba contra la *escravização*, que los esclavizaran. *Violência* es violencia."]
      ],
      piezas: [
        ["mudou-se", ["mudava-se", "*Mudava-se* es «se mudaba». Fue una vez: *mudou-se*."], ["mudaram-se", "*Mudaram-se* es «se mudaron», varios. Habla de Vieira: *mudou-se*."]],
        ["Tornou-se jesuíta", ["Tornava-se jesuíta", "*Tornava-se* es «se volvía». Dijo *tornou-se*, «se hizo»."], ["Tornou-me jesuíta", "*Tornou-me* es «me hizo». Habla de Vieira: *se*."]],
        ["dirigiu-se aos peixes", ["dirigia-se aos peixes", "*Dirigia-se* es «se dirigía», seguido. Cuenta ese sermón: *dirigiu-se*."], ["referiu-se aos peixes", "*Referiu-se* es «se refirió». Les habló a ellos: *dirigiu-se*."]],
        ["o que lhe custou", ["o que nos custou", "*Nos* es «a nosotros». Le costó a Vieira: *lhe*."], ["o que me custou", "*Me* es «a mí». Habla de Vieira: *lhe*."]],
        ["não se opôs", ["não se pôs", "*Se pôs* es «se puso». Dijo *opôs*, «se opuso»."], ["não se opõe", "*Opõe* es «se opone», hoy. Dijo *opôs*, «se opuso»."]],
        ["chamou-lhe Imperador", ["chamou-o Imperador", "*Chamou-o* dice lo mismo y se usa más en Brasil. Se oyó *chamou-lhe*."], ["chama-lhe Imperador", "*Chama* es «llama», hoy. Pessoa ya lo dijo: *chamou*."]]
      ]
    },
    34: {
      cambios: [
        ["valorizou", "destacou", "Freyre *valorizou* ese aporte. *Destacou* es «destacó»."],
        ["imagem", "visão", "Se criticó su *imagem*, imagen. *Visão* es visión."],
        ["por exemplo", "por sua vez", "*Por exemplo* es «por ejemplo». *Por sua vez* es «por su parte»."],
        ["mito", "erro", "Era un *mito*. *Erro* es un error."],
        ["criou", "desenvolveu", "*Criou* es «creó». *Desenvolveu* es «desarrolló»."],
        ["vivo", "aberto", "El debate sigue *vivo*. *Aberto* es abierto."]
      ],
      piezas: [
        ["No entanto, a sua imagem", ["Portanto, a sua imagem", "*Portanto* es «por lo tanto». Dijo *no entanto*, «sin embargo»."], ["Enquanto isso, a sua imagem", "*Enquanto isso* es «mientras tanto». Dijo *no entanto*, «sin embargo»."]],
        ["foi muito criticada", ["foi muito citada", "*Citada* es citada. Dijo *criticada*."], ["fora muito criticada", "*Fora criticada* es «había sido criticada», más de libro. Se oyó *foi*."]],
        ["os negros foram deixados", ["os negros eram deixados", "*Eram deixados* es «eran dejados», una y otra vez. Dijo *foram*, «fueron»."], ["os negros foram levados", "*Levados* es llevados. Dijo *deixados*, dejados."]],
        ["era, portanto", ["era, porém", "*Porém* es «pero». Saca una conclusión: *portanto*, «por lo tanto»."], ["era, entretanto", "*Entretanto* es «sin embargo». Dijo *portanto*, «por lo tanto»."]],
        ["Aliás, Lélia Gonzalez foi", ["Além disso, Lélia Gonzalez foi", "*Além disso* es «además», y se parece en el uso. Pero se oyó *aliás*."], ["Ali, Lélia Gonzalez foi", "*Ali* es «allí». Dijo *aliás*, «es más»."]],
        ["Ou seja", ["Ou então", "*Ou então* es «o si no». Para «o sea» dijo *ou seja*."], ["Ou fosse", "*Ou fosse* es «o fuera». La frase hecha es *ou seja*."]]
      ]
    },
    35: {
      cambios: [
        ["refere", "referia", "*Se refere* es «se refiere». *Se referia* es «se refería»."],
        ["emoção", "paixão", "Actúa por la *emoção*, la emoción. *Paixão* es pasión."],
        ["intimidade", "amizade", "Prefiere la *intimidade*, el trato cercano. *Amizade* es amistad."],
        ["reunião", "conversa", "En una *reunião*, una reunión. *Conversa* es una charla."],
        ["colegas", "sócios", "Antes que *colegas*. *Sócios* son socios."],
        ["cariocas", "brasileiros", "Dice que les gusta a los *cariocas*, los de Río. *Brasileiros* son todos los de Brasil."]
      ],
      piezas: [
        ["se refere ao", ["se referiu ao", "*Se referiu* es «se refirió». Del libro habla en presente: *se refere*."], ["se prefere ao", "*Prefere* es «prefiere». Dijo *refere*, «se refiere»."]],
        ["confunde a palavra com", ["confunde a palavra como", "*Como* es «como». Se confunde una cosa *com* otra."], ["confundiu a palavra com", "*Confundiu* es «confundió». Habla de hoy: *confunde*."]],
        ["prefere a intimidade às", ["prefere a intimidade das", "*Das* es «de las»: sería la intimidad de las reglas. Dijo *às*, «a las»."], ["prefere a intimidade nas", "*Nas* es «en las». Dijo *às*, «a las»."]],
        ["Quem assiste a uma", ["Quem assistiu a uma", "*Assistiu* es «asistió», una vez. Dijo *assiste*, «asiste»."], ["Quem insiste em uma", "*Insiste em* es «insiste en». Dijo *assiste a*."]],
        ["todos aspiram a", ["todos aspiravam a", "*Aspiravam* es «aspiraban». Pasa hoy: *aspiram*."], ["todos respiram a", "*Respiram* es «respiran». Dijo *aspiram*, «aspiran»."]],
        ["de quem os cariocas", ["que os cariocas", "*Que* solo no alcanza con *gostar*, que pide *de*. Se oyó *de quem*."], ["com quem os cariocas", "*Com quem* es «con quien». Dijo *de quem*."]]
      ]
    },
    36: {
      cambios: [
        ["muitos", "vários", "Reunía *muitos* migrantes, muchos. *Vários* es varios."],
        ["noite", "tarde", "Las rondas eran de *noite*. *Tarde* es la tarde."],
        ["registrado", "composto", "Dice *registrado*: Donga lo anotó a su nombre. *Composto* es compuesto."],
        ["segundas-feiras", "sextas-feiras", "Va los lunes, *segundas-feiras*. *Sextas* son los viernes."],
        ["antiga", "carioca", "A la manera *antiga*, antigua. *Carioca* es de Río."],
        ["história", "cultura", "Parte de esa *história*, historia. *Cultura* es cultura."]
      ],
      piezas: [
        ["reunia muitos", ["reuniu muitos", "*Reuniu* es «reunió», una vez. Era así en esa época: *reunia*."], ["reunia muitas", "*Muitas* iría con algo como *pessoas*. Acá son *migrantes baianos*: *muitos*."]],
        ["as rodas aconteciam", ["as rodas aconteceram", "*Aconteceram* es «hubo», unas veces. Era costumbre: *aconteciam*."], ["as rodas amanheciam", "*Amanheciam* es «amanecían». Dijo *aconteciam*, «se hacían»."]],
        ["na casa da Tia Ciata", ["na casa de Tia Ciata", "*De Tia Ciata* se puede decir. Acá se oyó *da*."], ["na causa da Tia Ciata", "*Causa* es causa. Dijo *casa*."]],
        ["quem vai à Pedra", ["quem vem à Pedra", "*Vem* es «viene», como si hablara desde allá. Dijo *vai*, «va»."], ["quem foi à Pedra", "*Foi* es «fue». Habla de hoy: *vai*."]],
        ["ainda ouve samba", ["ainda ouviu samba", "*Ouviu* es «escuchó». Dijo *ouve*, «escucha»."], ["já ouve samba", "*Já* es «ya». Dijo *ainda*, «todavía»."]],
        ["Devemos à Tia Ciata", ["Devíamos à Tia Ciata", "*Devíamos* es «debíamos». Dijo *devemos*, «debemos»."], ["Demos à Tia Ciata", "*Demos* es «dimos». Dijo *devemos*, «debemos»."]]
      ]
    },
    37: {
      cambios: [
        ["seguidores", "fiéis", "Tenía miles de *seguidores*. *Fiéis* son creyentes, fieles."],
        ["militares", "oficiais", "Las expediciones *militares*. *Oficiais* es oficiales."],
        ["destruiu", "arrasou", "La cuarta *destruiu* el caserío. *Arrasou* es «arrasó»."],
        ["jornalista", "engenheiro", "Fue como *jornalista*, periodista. *Engenheiro* es ingeniero."],
        ["previsto", "visto", "Nadie lo había *previsto*. *Visto* es «visto»: se pierde el comienzo."],
        ["livro", "texto", "Vale la pena leer el *livro*, el libro. *Texto* es texto."]
      ],
      piezas: [
        ["interveio no", ["intervinha no", "*Intervinha* es «intervenía». Fue un hecho: *interveio*."], ["intervêm no", "*Intervêm* es «intervienen», hoy y varios. Dijo *interveio*."]],
        ["mantinha milhares", ["manteve milhares", "*Manteve* es «mantuvo». Habla de cómo estaban entonces: *mantinha*."], ["mantém milhares", "*Mantém* es «mantiene», hoy. Dijo *mantinha*."]],
        ["não obtiveram sucesso", ["não obtinham sucesso", "*Obtinham* es «obtenían». Cuenta tres hechos terminados: *obtiveram*."], ["não obtiveram acesso", "*Acesso* es acceso. Dijo *sucesso*, éxito."]],
        ["compôs depois", ["compõe depois", "*Compõe* es «compone». Dijo *compôs*, «compuso»."], ["comprou depois", "*Comprou* es «compró». Dijo *compôs*, «compuso»."]],
        ["Ninguém tinha previsto", ["Ninguém teria previsto", "*Teria* es «habría». Dijo *tinha*, «había»."], ["Alguém tinha previsto", "*Alguém* es «alguien»: al revés. Dijo *ninguém*."]],
        ["embora ele não caiba", ["embora ele não cabe", "*Cabe* es «entra», dicho como un hecho. Con *embora* dijo *caiba*."], ["embora ele não caia", "*Caia* es «caiga». Dijo *caiba*, «entre»."]]
      ]
    },
    38: {
      cambios: [
        ["ontem", "hoje", "Pasó *ontem*, ayer. *Hoje* es hoy."],
        ["vizinho", "síndico", "El lugar era del *vizinho*, el vecino. *Síndico* es el administrador."],
        ["reclamou", "avisou", "El portero *reclamou*, se quejó. *Avisou* es «avisó»."],
        ["explicava", "escrevia", "DaMatta lo *explicava*, lo explicaba. *Escrevia* es «escribía»."],
        ["feio", "chato", "Le parece *feio*, feo. *Chato* es molesto."],
        ["pedir", "tomar", "Propone *pedir* otro. *Tomar* es tomar."]
      ],
      piezas: [
        ["o que que foi", ["o que que fez", "*Fez* es «hizo». Preguntó *foi*, qué fue."], ["o que que há", "*Há* es «hay». Dijo *foi*, qué pasó."]],
        ["Um cara parou", ["Um cara passou", "*Passou* es «pasó». Dijo *parou*: dejó el auto ahí."], ["Um cara pagou", "*Pagou* es «pagó». Dijo *parou*."]],
        ["ele soltou", ["ele voltou", "*Voltou* es «volvió». Dijo *soltou*, «largó»."], ["ele saltou", "*Saltou* es «saltó». Dijo *soltou*, «largó»."]],
        ["com quem tá falando", ["com que tá falando", "*Com que* es «con qué»: preguntaría por una cosa. Dijo *quem*."], ["com quem tô falando", "*Tô* sería «estoy», yo. Le dice al otro *tá*."]],
        ["aquilo que o DaMatta", ["aquele que o DaMatta", "*Aquele* es «aquel», alguien o algo puntual. Habla de toda la escena: *aquilo*."], ["aqui o que o DaMatta", "*Aqui o que* es «acá lo que». Dijo *aquilo*."]],
        ["Tô contigo", ["Tô consigo", "*Consigo* suele ser «logro» o «con uno mismo». Para «con vos» dijo *contigo*."], ["Tô comigo", "*Comigo* es «conmigo». Está con el otro: *contigo*."]]
      ]
    },
    40: {
      cambios: [
        ["formal", "oficial", "El cierre *formal*. *Oficial* es oficial."],
        ["acesso", "direito", "El *acesso* a la salud, el acceso. *Direito* es derecho."],
        ["criação", "implantação", "La *criação* del SUS, su creación. *Implantação* es su puesta en marcha."],
        ["conquista", "mudança", "Fue una *conquista*, un logro. *Mudança* es un cambio."],
        ["reuniu", "atraiu", "La campaña *reuniu* millones. *Atraiu* es «atrajo»."],
        ["distância", "diferença", "Señalan la *distância*. *Diferença* es diferencia."]
      ],
      piezas: [
        ["representou o encerramento", ["apresentou o encerramento", "*Apresentou* es «presentó». Dijo *representou*, «representó»."], ["representava o encerramento", "*Representava* es «representaba». Dijo *representou*."]],
        ["acesso à saúde", ["acesso da saúde", "*Da saúde* sería el acceso que tiene la salud. Es acceso *à*, a la salud."], ["excesso à saúde", "*Excesso* es exceso. Dijo *acesso*."]],
        ["das eleições diretas", ["das eleições direitas", "*Direitas* es «derechas». Dijo *diretas*, «directas»."], ["nas eleições diretas", "*Nas* es «en las». Habla del regreso de las elecciones: *das*."]],
        ["foi precedida pela", ["foi precedida da", "*Precedida da* también se puede. Acá se oyó *pela*."], ["foi presidida pela", "*Presidida* es presidida. Dijo *precedida*, que vino antes."]],
        ["cuja mobilização", ["com a mobilização", "*Com a* es «con la». Para «cuya» dijo *cuja*."], ["cuja modernização", "*Modernização* es modernización. Dijo *mobilização*."]],
        ["quem aponte", ["quem aponta", "*Aponta* lo diría de alguien concreto. Con *há quem* se oyó *aponte*."], ["quem apontasse", "*Apontasse* es «señalara», antes. Dijo *aponte*, de ahora."]]
      ]
    },
    41: {
      cambios: [
        ["memórias", "aventuras", "Escribe sus *memórias*. *Aventuras* son aventuras."],
        ["convencionais", "tradicionais", "Novelas más *convencionais*. *Tradicionais* es tradicionales."],
        ["leitores", "críticos", "Sorprendió a los *leitores*, los lectores. *Críticos* son los críticos."],
        ["provar", "mostrar", "Bento quiere *provar*, probar. *Mostrar* es mostrar."],
        ["nunca", "não", "El lector *nunca* sabe. *Não sabe* es «no sabe»."],
        ["assim", "bem", "Quisiera escribir *assim*, así. *Bem* es bien."]
      ],
      piezas: [
        ["já morrera", ["já morreu", "*Morreu* es «murió». Se oyó *morrera*, «había muerto», de libro."], ["já morreria", "*Morreria* es «moriría». Dijo *morrera*, «había muerto»."]],
        ["publicara antes", ["publicava antes", "*Publicava* es «publicaba». Dijo *publicara*, «había publicado»."], ["publicaria antes", "*Publicaria* es «publicaría». Dijo *publicara*."]],
        ["surpreendeu os leitores", ["surpreendera os leitores", "*Surpreendera* es «había sorprendido». Fue ese año: *surpreendeu*."], ["surpreende os leitores", "*Surpreende* es «sorprende», hoy. Dijo *surpreendeu*."]],
        ["Capitu o traíra", ["Capitu o trairia", "*Trairia* es «traicionaría». Dijo *traíra*, «había traicionado»."], ["Capitu a traíra", "*A* sería que traicionó a una mujer. El traicionado es él: *o*."]],
        ["de fato o fizera", ["de fato o fizesse", "*Fizesse* es «hiciera». Dijo *fizera*, «había hecho»."], ["de fato o fazia", "*Fazia* es «hacía». Dijo *fizera*, «había hecho»."]],
        ["José Dias dissera", ["José Dias disse", "*Disse* es «dijo». Se oyó *dissera*, «había dicho»."], ["José Dias diria", "*Diria* es «diría». Dijo *dissera*, «había dicho»."]]
      ]
    },
    42: {
      cambios: [
        ["bebê", "criança", "Llegó siendo *bebê*. *Criança* es una nena o un nene."],
        ["família", "irmã", "Se mudó con la *família*. *Irmã* es la hermana."],
        ["crítica", "imprensa", "Sorprendió a la *crítica*. *Imprensa* es la prensa."],
        ["fiéis", "novos", "Lectores *fiéis*, fieles. *Novos* es nuevos."],
        ["perdida", "sozinha", "Macabéa está *perdida*. *Sozinha* es sola."],
        ["calçadão", "bairro", "La estatua está en el *calçadão*, la costanera. *Bairro* es el barrio."]
      ],
      piezas: [
        ["Nascida na Ucrânia", ["Nascido na Ucrânia", "*Nascido* sería de un varón. Habla de Clarice: *nascida*."], ["Nascendo na Ucrânia", "*Nascendo* es «naciendo». Dijo *nascida*, «nacida»."]],
        ["Tendo crescido", ["Tinha crescido", "*Tinha crescido* es «había crecido». Se oyó *tendo*, «habiendo»."], ["Tendo nascido", "*Nascido* es nacido. Dijo *crescido*: ahí creció."]],
        ["mudou-se com", ["mudou-se como", "*Como* es «como». Se mudó *com* otros: con ellos."], ["mudando-se com", "*Mudando-se* es «mudándose». Dijo *mudou-se*, «se mudó»."]],
        ["escrevendo crônicas", ["escreveu crônicas", "*Escreveu* es «escribió». Se oyó *escrevendo*, «escribiendo»."], ["escrever crônicas", "*Escrever* es «escribir». Se oyó *escrevendo*, «escribiendo»."]],
        ["Ao terminar", ["Até terminar", "*Até terminar* es «hasta terminar». Dijo *ao*, «al»."], ["Após terminar", "*Após* es «después de», y se podría. Se oyó *ao*, «al»."]],
        ["pouco antes de morrer", ["um pouco antes de morrer", "*Um pouco antes* dice casi lo mismo. Se oyó *pouco antes*, sin *um*."], ["pouco antes de correr", "*Correr* es correr. Dijo *morrer*."]]
      ]
    },
    43: {
      cambios: [
        ["solicitar", "pedir", "*Solicitar* es la palabra formal. *Pedir* es la de todos los días."],
        ["pesquisadora", "professora", "Es *pesquisadora*, investigadora. *Professora* es profesora."],
        ["primeiras", "antigas", "Las *primeiras* descripciones, primeras. *Antigas* es antiguas."],
        ["projeto", "plano", "Adjunta su *projeto*, proyecto. *Plano* es plan."],
        ["indicassem", "enviassem", "Pide que le *indicassem* cuál es. *Enviassem* es «enviaran»."],
        ["retorno", "contato", "Espera un *retorno*, una respuesta. *Contato* es un contacto."]
      ],
      piezas: [
        ["venho por meio desta", ["vim por meio desta", "*Vim* es «vine». La carta habla en presente: *venho*."], ["venho por meio desse", "*Desse* apuntaría a otro escrito. *Desta* es esta carta."]],
        ["na sala de leitura", ["na sala de leitores", "*Leitores* son lectores. Dijo *leitura*, lectura."], ["da sala de leitura", "*Da* es «de la». Quiere consultarla en la sala: *na*."]],
        ["Segue em anexo", ["Siga em anexo", "*Siga* es un pedido. Acá avisa que va adjunto: *segue*."], ["Segui em anexo", "*Segui* es «seguí». Dijo *segue*, «va»."]],
        ["Caso não seja possível", ["Caso não fosse possível", "*Fosse* es «fuera». Acá, con *caso*, se oyó *seja*, «sea»."], ["Caso não seja passível", "*Passível* es «que puede recibir algo». Dijo *possível*."]],
        ["se me indicassem", ["se me indicarem", "*Indicarem* es «si me indican». Con *agradeceria* dijo *indicassem*."], ["se me indicaram", "*Indicaram* es «indicaron». Dijo *indicassem*, «indicaran»."]],
        ["Fico no aguardo", ["Fiquei no aguardo", "*Fiquei* es «quedé». Está esperando ahora: *fico*."], ["Fica no aguardo", "*Fica* sería otra persona. Firma ella misma: *fico*."]]
      ]
    },
    44: {
      cambios: [
        ["queriam", "buscavam", "Los modernistas *queriam*, querían. *Buscavam* es «buscaban»."],
        ["frase", "fórmula", "Con la *frase* famosa. *Fórmula* es fórmula."],
        ["estrangeira", "europeia", "La cultura *estrangeira*, de afuera. *Europeia* es de Europa."],
        ["criativa", "original", "Una deglución *criativa*, creativa. *Original* es original."],
        ["símbolo", "emblema", "Fue el *símbolo*. *Emblema* es emblema."],
        ["décadas", "anos", "*Décadas* después. *Anos* son años."]
      ],
      piezas: [
        ["os modernistas queriam", ["os modernistas quiseram", "*Quiseram* es «quisieron», un momento. Cuenta lo que buscaban: *queriam*."], ["os modernistas criavam", "*Criavam* es «creaban». Dijo *queriam*, «querían»."]],
        ["A ideia era devorar", ["A ideia era devolver", "*Devolver* es devolver. Dijo *devorar*."], ["A ideia é devorar", "*É* sería ahora. Habla de entonces: *era*."]],
        ["e transformá-la", ["e transformá-lo", "*Lo* iría con algo como *o país*. Es *a cultura*: *la*."], ["e transformou-a", "*Transformou-a* es «la transformó». Dijo *transformá-la*."]],
        ["cujo nome em tupi", ["cujo nome é tupi", "*É tupi* diría que el nombre es tupí. Se oyó *em tupi*, «en tupí»."], ["com o nome em tupi", "*Com o* es «con el». Para «cuyo» dijo *cujo*."]],
        ["virou o símbolo", ["virara o símbolo", "*Virara* es «se había convertido». Dijo *virou*, «se convirtió»."], ["ficou o símbolo", "*Ficou* es «quedó». Dijo *virou*, «se convirtió»."]],
        ["Da antropofagia nasceram", ["Da antropofagia nasceu", "*Nasceu* iría con una sola cosa. Acá salieron varias: *nasceram*."], ["Na antropofagia nasceram", "*Na* es «en la». Salieron de ella: *da*."]]
      ]
    },
    45: {
      cambios: [
        ["restaurante", "boteco", "Fue en un *restaurante*. *Boteco* es un bar de barrio."],
        ["comida", "sopa", "Habló de la *comida*. *Sopa* es sopa."],
        ["ofendido", "sério", "El mozo quedó *ofendido*. *Sério* es serio."],
        ["festa", "reunião", "Fue en una *festa*, una fiesta. *Reunião* es una reunión."],
        ["colega", "professor", "Preguntó un *colega*, un compañero. *Professor* es profesor."],
        ["mandaram", "levaram", "Lo *mandaram*, lo mandaron. *Levaram* es «llevaron»."]
      ],
      piezas: [
        ["passei vários vexames", ["passou vários vexames", "*Passou* es «pasó», otra persona. Habla de sí: *passei*."], ["passei vários exames", "*Exames* son exámenes. Dijo *vexames*, papelones."]],
        ["querendo elogiá-la", ["querendo elogiá-lo", "*Lo* sería a algo como *o prato*. Elogia la comida: *la*."], ["querendo elogiar", "*Elogiar* solo no dice a qué. Se oyó *elogiá-la*."]],
        ["e todo mundo riu", ["e todo mundo viu", "*Viu* es «vio». Dijo *riu*, «se rio»."], ["e todo mundo ria", "*Ria* es «se reía». Fue un momento: *riu*."]],
        ["me perguntou", ["me perguntava", "*Perguntava* es «preguntaba». Fue una vez: *perguntou*."], ["me perdoou", "*Perdoou* es «perdonó». Dijo *perguntou*, «preguntó»."]],
        ["procurei a oficina", ["procurei na oficina", "*Na* es buscar algo dentro del taller. Buscaba el lugar: *a*."], ["procurei a piscina", "*Piscina* es la pileta. Dijo *oficina*."]],
        ["errando é que se", ["errado é que se", "*Errado* es «equivocado». Dijo *errando*, «equivocándose»."], ["errando é que me", "*Me* lo haría personal. La frase hecha va en general: *se*."]]
      ]
    },
    46: {
      cambios: [
        ["cinquenta", "sessenta", "Son doscientos *cinquenta* millones. *Sessenta* es sesenta."],
        ["países", "lugares", "En *países* como esos. *Lugares* es lugares."],
        ["toma-se", "pede-se", "*Toma-se* es «se toma». *Pede-se* es «se pide»."],
        ["também", "ainda", "Se habla *também*, también. *Ainda* acá es «además, todavía»."],
        ["liberdade", "alegria", "Inventa con *liberdade*, libertad. *Alegria* es alegría."],
        ["inventa", "cria", "Mia Couto *inventa* palabras. *Cria* es «crea»."]
      ],
      piezas: [
        ["é falado por", ["é falada por", "*Falada* iría con *a língua*. Acá es *o português*: *falado*."], ["é calado por", "*Calado* es callado. Dijo *falado*."]],
        ["apanha-se o comboio", ["apanha-se no comboio", "*No comboio* sería agarrar algo arriba del tren. Se toma *o*, el tren."], ["apanhou-se o comboio", "*Apanhou-se* es «se tomó». Habla de cómo es siempre: *apanha-se*."]],
        ["ouvem-se palavras", ["ouviam-se palavras", "*Ouviam-se* es «se oían», antes. Dijo *ouvem-se*, «se oyen»."], ["usam-se palavras", "*Usam-se* es «se usan». Dijo *ouvem-se*, «se oyen»."]],
        ["fala-se também", ["fale-se também", "*Fale-se* es «que se hable». Cuenta un hecho: *fala-se*."], ["falou-se também", "*Falou-se* es «se habló». Habla de hoy: *fala-se*."]],
        ["inventa palavras", ["inventou palavras", "*Inventou* es «inventó». Habla de lo que hace: *inventa*."], ["inventa palestras", "*Palestras* son charlas. Dijo *palavras*."]],
        ["que lembra Guimarães", ["que lembrava Guimarães", "*Lembrava* es «recordaba». Dijo *lembra*, «recuerda»."], ["que celebra Guimarães", "*Celebra* es celebra. Dijo *lembra*, «recuerda»."]]
      ]
    },
    47: {
      cambios: [
        ["destinada", "voltada", "Una parte *destinada* a esos grupos. *Voltada* es «orientada»."],
        ["lembrar", "dizer", "Conviene *lembrar*, recordar. *Dizer* es decir."],
        ["desempenho", "resultado", "Habla del *desempenho*, el rendimiento. *Resultado* es resultado."],
        ["críticas", "dúvidas", "Aunque haya *críticas*. *Dúvidas* son dudas."],
        ["perfil", "público", "Cambió el *perfil*. *Público* es el público."],
        ["papel", "objetivo", "Cumplió su *papel*. *Objetivo* es objetivo."]
      ],
      piezas: [
        ["tudo leva a crer", ["tudo leva a ver", "*Ver* es ver. Dijo *crer*, creer."], ["tudo levou a crer", "*Levou* es «llevó». Habla de hoy: *leva*."]],
        ["foi revista", ["foi prevista", "*Prevista* es prevista. Dijo *revista*, «revisada»."], ["será revista", "*Será* es «será». Ya pasó: *foi*."]],
        ["Ainda que haja", ["Ainda que havia", "*Havia* es «había», dicho como hecho. Con *ainda que* dijo *haja*."], ["Ainda que houvesse", "*Houvesse* es «hubiera». Las críticas son de ahora: *haja*."]],
        ["não se pode negar", ["não se podia negar", "*Podia* es «se podía». Dijo *pode*, «se puede»."], ["não se pode pegar", "*Pegar* es agarrar. Dijo *negar*."]],
        ["que o tema divida", ["que o tema divide", "*Divide* lo cuenta como un hecho. Con *por mais que* dijo *divida*."], ["que o tema dividisse", "*Dividisse* es «dividiera». Dijo *divida*, de ahora."]],
        ["parece ter cumprido", ["parece ter comprado", "*Comprado* es comprado. Dijo *cumprido*."], ["pareceu ter cumprido", "*Pareceu* es «pareció». Dijo *parece*, «parece»."]]
      ]
    },
    48: {
      cambios: [
        ["brasileiros", "moradores", "La meta es para los *brasileiros*. *Moradores* son habitantes."],
        ["ressalta", "lembra", "El autor *ressalta*, destaca. *Lembra* es «recuerda»."],
        ["sobretudo", "também", "Afecta *sobretudo*, sobre todo. *Também* es también."],
        ["crianças", "famílias", "La salud de las *crianças*, los chicos. *Famílias* son familias."],
        ["altas", "caras", "Temen tarifas más *altas*. *Caras* es caras."],
        ["discussão", "construção", "El camino está en *discussão*. *Construção* es construcción."]
      ],
      piezas: [
        ["deverão ter água", ["deveriam ter água", "*Deveriam* es «deberían». La ley lo fija: *deverão*, «deberán»."], ["deveram ter água", "*Deveram* es «debieron». Habla del futuro: *deverão*."]],
        ["ainda vivem sem", ["ainda viviam sem", "*Viviam* es «vivían». Pasa hoy: *vivem*."], ["ainda bebem sem", "*Bebem* es «toman». Dijo *vivem*."]],
        ["a falta de saneamento", ["a falta do saneamento", "*Do* sería un saneamiento en particular. Se oyó *de*."], ["a falha de saneamento", "*Falha* es falla. Dijo *falta*."]],
        ["vai acelerar as obras", ["vai encarecer as obras", "*Encarecer* es encarecer. Dijo *acelerar*."], ["vão acelerar as obras", "*Vão* sería de varios. El que acelera es *o investimento*: *vai*."]],
        ["temem tarifas mais", ["têm tarifas mais", "*Têm* es «tienen». Los críticos las temen: *temem*."], ["temiam tarifas mais", "*Temiam* es «temían», antes. Dijo *temem*, de ahora."]],
        ["ainda está em discussão", ["ainda esteve em discussão", "*Esteve* es «estuvo». Sigue ahora: *está*."], ["já está em discussão", "*Já* es «ya». Dijo *ainda*, «todavía»."]]
      ]
    },
    49: {
      cambios: [
        ["madrugada", "manhã", "Fue en la *madrugada*. *Manhã* es la mañana."],
        ["população", "multidão", "Salió la *população*, la población. *Multidão* es multitud."],
        ["restaurante", "hotel", "Trabajaba en un *restaurante*. *Hotel* es hotel."],
        ["professor", "colega", "Lo resumió el *professor*. *Colega* es un compañero."],
        ["rua", "praça", "El pueblo fue a la *rua*, la calle. *Praça* es la plaza."],
        ["história", "cena", "Es la misma *história*. *Cena* es escena."]
      ],
      piezas: [
        ["serviu de senha", ["serviu de cena", "*Cena* es escena. Dijo *senha*, la señal."], ["servia de senha", "*Servia* es «servía». Fue esa noche: *serviu*."]],
        ["que pôs fim", ["que põe fim", "*Põe* es «pone», hoy. Ya pasó: *pôs*."], ["que teve fim", "*Teve fim* es «terminó». El levantamiento puso fin a otra cosa: *pôs*."]],
        ["distribuiu cravos aos", ["distribuía cravos aos", "*Distribuía* es «repartía». Dijo *distribuiu*, «repartió»."], ["distribuiu pratos aos", "*Pratos* son platos. Dijo *cravos*, claveles."]],
        ["o povo foi pra rua", ["o povo vai pra rua", "*Vai* es «va». Cuenta lo que pasó: *foi*."], ["o povo foi pela rua", "*Pela rua* es «por la calle». Dijo *pra*, «a la»."]],
        ["botaram cravo nos", ["botavam cravo nos", "*Botavam* es «ponían». Dijo *botaram*, «pusieron»."], ["botaram cravo dos", "*Dos* es «de los». Los pusieron en los fusiles: *nos*."]],
        ["e a ditadura caiu", ["e a ditadura cai", "*Cai* es «cae». Ya pasó: *caiu*."], ["e a ditadura saiu", "*Saiu* es «salió». Dijo *caiu*, «cayó»."]]
      ]
    },
    50: {
      cambios: [
        ["estudantes", "jovens", "Rinden millones de *estudantes*. *Jovens* son jóvenes."],
        ["repetir", "lembrar", "Los profesores quieren *repetir*. *Lembrar* es recordar."],
        ["tema", "tempo", "Ojo con el *tema*. *Tempo* es el tiempo: suenan parecido."],
        ["leu", "aprendeu", "Lo que se *leu*, se leyó. *Aprendeu* es «se aprendió»."],
        ["cedo", "logo", "Quieren dormirse *cedo*, temprano. *Logo* es enseguida."],
        ["alegria", "felicidade", "Saltan de *alegria*. *Felicidade* es felicidad."]
      ],
      piezas: [
        ["fazem o ENEM", ["fizeram o ENEM", "*Fizeram* es «hicieron». Pasa todos los años: *fazem*."], ["fazem no ENEM", "*No ENEM* es «en el ENEM». Rinden el examen: *o*."]],
        ["precisa levar a sério", ["precisa levar a série", "*Série* es serie. Dijo *a sério*, «en serio»."], ["precisava levar a sério", "*Precisava* es «necesitaba». Dijo *precisa*."]],
        ["fazem questão de repetir", ["fazem questão de refletir", "*Refletir* es reflexionar. Dijo *repetir*."], ["faziam questão de repetir", "*Faziam* es «hacían». Dijo *fazem*, de ahora."]],
        ["pôr em prática", ["pôr na prática", "*Na prática* es «en la práctica». La frase hecha que se oyó es *em prática*."], ["pôr em público", "*Público* es público. Dijo *prática*."]],
        ["Quando sai o resultado", ["Quando saiu o resultado", "*Saiu* es «salió», una vez. Cuenta lo de cada año: *sai*."], ["Quando sair o resultado", "*Sair* habla de una vez que está por venir. Acá es lo de siempre: *sai*."]],
        ["outros engolem sapo", ["outros engoliram sapo", "*Engoliram* es «tragaron», ya pasó. Dijo *engolem*, de siempre."], ["outros engordam sapo", "*Engordam* es engordan. Dijo *engolem*, tragan."]]
      ]
    },
    51: {
      cambios: [
        ["escolher", "indicar", "Habla de *escolher* un libro, elegirlo. *Indicar* es recomendarlo."],
        ["também", "muito", "*Também* es «también». *Muito* es «mucho»."],
        ["tradição", "lenda", "Según la *tradição*. *Lenda* es leyenda."],
        ["manuscrito", "livro", "Nadó con el *manuscrito*, el texto a mano. *Livro* es libro."],
        ["clássicos", "poetas", "Hay que leer los *clássicos*. *Poetas* son poetas."],
        ["custe", "canse", "Aunque *custe*, cueste. *Canse* es «canse»."]
      ],
      piezas: [
        ["Se eu tivesse que", ["Se eu tiver que", "*Tiver* es para algo posible. Con *ficaria* dijo *tivesse*."], ["Se eu tinha que", "*Tinha* es «tenía». Imagina una elección: *tivesse*."]],
        ["ficaria com", ["ficava com", "*Ficava* es «me quedaba». Dijo *ficaria*, «me quedaría»."], ["ficarei com", "*Ficarei* es «me quedaré». Dijo *ficaria*, «me quedaría»."]],
        ["Tenho lido também", ["Tinha lido também", "*Tinha lido* es «había leído». Es algo que sigue: *tenho*."], ["Tenho ido também", "*Ido* es «ido». Dijo *lido*, «leído»."]],
        ["Quando eu for a", ["Quando eu fui a", "*Fui* es «fui», ya pasó. Todavía no viajó: *for*."], ["Quando eu vou a", "*Vou* sería cada vez que va. Es un viaje por venir: *for*."]],
        ["Para nós aprendermos", ["Para nós entendermos", "*Entendermos* es «entender». Dijo *aprendermos*, «aprender»."], ["Para nós aprenderem", "*Aprenderem* es de «ellos». Con *nós* se oye *aprendermos*."]],
        ["é preciso lermos", ["é preciso termos", "*Termos* es «que tengamos». Dijo *lermos*, «que leamos»."], ["é preciso vermos", "*Vermos* es «que veamos». Dijo *lermos*, «que leamos»."]]
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
