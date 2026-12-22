/*
 * La misma frase, otro sentido, en portugués de Brasil: solo los datos.
 *
 * Pares de oraciones correctas que cambian en una sola cosa (el tiempo, la
 * preposición, el artículo, el orden) y por eso dicen algo distinto.
 *
 *   week    la semana en que las dos formas ya se enseñaron
 *   tema    qué se compara, en castellano
 *   a, b    las dos frases; ea, eb: qué quiere decir cada una
 *   q       situaciones en castellano, con la frase que corresponde
 *   why     la diferencia en una línea
 */
(function (root) {
  "use strict";

  root.SENTIDO_DATA = [
    { id: "se-01", week: 4, tema: "ser o estar",
      a: "O Lucas é muito quieto.", b: "O Lucas está muito quieto.",
      ea: "Lucas es callado: es su manera de ser.", eb: "Lucas está callado ahora, y no siempre es así.",
      q: [["Le contás a una amiga cómo es Lucas desde chico: habla poco, con todo el mundo.", "a"],
          ["Lucas no para de hablar nunca, pero hoy no dijo una palabra en toda la cena. Te preocupa.", "b"],
          ["Te preguntan si Lucas serviría para dar charlas en público, y explicás por qué no: su carácter.", "a"],
          ["Lucas es el que anima las fiestas. Esta noche lo ves en un rincón, sin hablar.", "b"]],
      why: "*Ser* dice cómo es alguien; *estar*, cómo está en este momento." },

    { id: "se-02", week: 7, tema: "em o daqui a",
      a: "Faço o jantar em uma hora.", b: "Faço o jantar daqui a uma hora.",
      ea: "Cocinar me lleva una hora.", eb: "Me pongo a cocinar dentro de una hora.",
      q: [["Te preguntan cuánto tardás en cocinar.", "a"],
          ["Son las siete y estás terminando un trabajo. Avisás que a las ocho te ponés a cocinar.", "b"],
          ["Un amigo dice que él tarda tres horas en la cocina. Vos sos más rápido.", "a"],
          ["Tu hijo quiere que cocines ya. Le decís que espere, que ahora estás leyendo.", "b"]],
      why: "*Em* cuenta lo que tarda algo; *daqui a*, lo que falta para que empiece." },

    { id: "se-03", week: 9, tema: "por o para",
      a: "Hoje eu trabalho por ela.", b: "Hoje eu trabalho para ela.",
      ea: "Hoy trabajo en su lugar: la reemplazo.", eb: "Hoy trabajo para ella: es quien me da el trabajo.",
      q: [["Tu compañera está enferma y vos cubrís su turno en el hospital.", "a"],
          ["Una arquitecta te contrató por el día, y hoy ella es tu jefa.", "b"],
          ["Tu hermana atiende un bar, pero hoy tiene un examen. Vas vos y hacés lo que le tocaba a ella.", "a"],
          ["Sos traductor, y la clienta de hoy es una escritora famosa: ella te paga.", "b"]],
      why: "*Por ela* = en su lugar; *para ela* = ella recibe el trabajo." },

    { id: "se-04", week: 15, tema: "sabia o soube",
      a: "Eu sabia que eles eram casados.", b: "Eu soube que eles eram casados.",
      ea: "Yo ya lo sabía.", eb: "Me enteré.",
      q: [["Te cuentan que los dos son marido y mujer, como una gran novedad. Para vos no era ninguna novedad.", "a"],
          ["Trabajaste un año con los dos sin sospechar nada, hasta que alguien te lo contó en una fiesta.", "b"],
          ["Un amigo te pregunta por qué no te sorprendiste al verlos de la mano.", "a"],
          ["Contás el momento exacto en que te llegó la noticia: ayer, por teléfono.", "b"]],
      why: "*Sabia*: ya tenías el dato; *soube*: el momento en que te enteraste." },

    { id: "se-05", week: 15, tema: "conhecia o conheci",
      a: "Em 2010, eu conhecia a Bia.", b: "Em 2010, eu conheci a Bia.",
      ea: "En 2010 ya la conocía.", eb: "En 2010 la conocí: ahí nos vimos por primera vez.",
      q: [["Fueron juntos a la escuela en los noventa. Te preguntan si en 2010 sabías quién era Bia.", "a"],
          ["Contás cómo empezó la amistad: los presentaron en una fiesta de 2010.", "b"],
          ["Alguien cree que en 2010 Bia era una desconocida para vos. Le aclarás que ya eran amigos de antes.", "a"],
          ["En un casamiento te preguntan de qué año es el primer encuentro de ustedes dos.", "b"]],
      why: "*Conhecia*: ya se conocían; *conheci*: el primer encuentro." },

    { id: "se-06", week: 15, tema: "era o foi",
      a: "O almoço era às duas.", b: "O almoço foi às duas.",
      ea: "El almuerzo estaba previsto para las dos (no dice si se hizo).", eb: "El almuerzo se hizo, y fue a las dos.",
      q: [["Son las cuatro, no vino nadie y te quejás: la hora arreglada estaba clara.", "a"],
          ["Una periodista reconstruye el día del presidente y te pregunta a qué hora comió de verdad.", "b"],
          ["El almuerzo se suspendió a último momento. Contás para qué hora lo habían organizado.", "a"],
          ["Lo habían anunciado para la una, pero hubo demoras. Contás a qué hora comieron al final.", "b"]],
      why: "*Era* da el horario previsto; *foi*, lo que pasó de verdad." },

    { id: "se-07", week: 15, tema: "estava o ficou",
      a: "Quando eu cheguei, a Bia estava nervosa.", b: "Quando eu cheguei, a Bia ficou nervosa.",
      ea: "Ya estaba nerviosa antes de que yo llegara.", eb: "Se puso nerviosa al verme llegar.",
      q: [["Bia llevaba horas esperando el resultado de un examen. Entraste y la encontraste así.", "a"],
          ["Bia charlaba y se reía. Apareciste vos, y le cambió la cara.", "b"],
          ["Le explicás a alguien que no fue por vos: el problema venía de antes.", "a"],
          ["Le habías mentido a Bia. Estaba tranquila hasta que te vio entrar.", "b"]],
      why: "*Estava*: así la encontraste; *ficou*: así se puso, un cambio." },

    { id: "se-08", week: 15, tema: "parar de o parar para",
      a: "Ele parou de fumar.", b: "Ele parou para fumar.",
      ea: "Dejó el cigarrillo.", eb: "Interrumpió lo que hacía y se puso a fumar.",
      q: [["El médico lo asustó, y hace un año que no toca un cigarrillo.", "a"],
          ["Iba manejando hacia Santos. Estacionó al costado de la ruta y prendió un cigarrillo.", "b"],
          ["Contás con orgullo que tu papá abandonó el vicio a los sesenta.", "a"],
          ["El albañil bajó de la escalera, sacó el atado y descansó cinco minutos.", "b"]],
      why: "*Parar de* = dejar de hacer algo; *parar para* = frenar y hacer eso." },

    { id: "se-09", week: 19, tema: "el lugar del adjetivo",
      a: "Ele é um velho amigo.", b: "Ele é um amigo velho.",
      ea: "Es un amigo de hace muchos años.", eb: "Es un amigo de edad avanzada.",
      q: [["Tenés treinta años y él también. Se conocen desde el jardín de infantes.", "a"],
          ["Lo conociste el mes pasado en el club de ajedrez. Tiene ochenta y seis años.", "b"],
          ["Lo presentás en una cena: los dos son jóvenes, pero compartieron toda la escuela.", "a"],
          ["Explicás por qué hay que ayudarlo con la escalera: por la edad que tiene.", "b"]],
      why: "Adelante, *velho* = de hace mucho; atrás, *velho* = de edad." },

    { id: "se-10", week: 20, tema: "todo o todo o",
      a: "Ela trabalha todo dia.", b: "Ela trabalha todo o dia.",
      ea: "Trabaja todos los días.", eb: "Trabaja el día entero, de la mañana a la noche.",
      q: [["No descansa ni el sábado ni el domingo, aunque trabaja solo dos horas por vez.", "a"],
          ["Entra a las ocho de la mañana y sale a las ocho de la noche.", "b"],
          ["Te preguntan con qué frecuencia va al taller: de lunes a lunes.", "a"],
          ["La querés llamar un martes y no hay un solo hueco: ni a la mañana, ni a la tarde.", "b"]],
      why: "Sin artículo, *todo dia* = cada día; con artículo, *todo o dia* = el día entero." },

    { id: "se-11", week: 21, tema: "perfeito simples o composto",
      a: "Eu falei com a Bia.", b: "Eu tenho falado com a Bia.",
      ea: "Hablé (o he hablado) con Bia: una vez, ya está.", eb: "Vengo hablando con Bia: varias veces, hasta hoy.",
      q: [["Tenías que avisarle algo a Bia. Te preguntan si ya lo hiciste, y sí: una llamada a la mañana.", "a"],
          ["Bia pasa por un momento difícil, y en estas semanas la llamás casi todos los días.", "b"],
          ["Tu jefa quiere saber si le diste el mensaje a Bia. Se lo diste hoy, una vez.", "a"],
          ["Te preguntan cómo sabés tanto de la vida de Bia: últimamente charlan seguido.", "b"]],
      why: "*Falei*: un hecho cerrado; *tenho falado*: algo que se repite hasta hoy." },

    { id: "se-12", week: 24, tema: "indicativo o subjuntivo con desde que",
      a: "Desde que você me ajuda, eu consigo terminar tudo.", b: "Desde que você me ajude, eu consigo terminar tudo.",
      ea: "Desde el día en que empezaste a ayudarme, llego a terminar todo.", eb: "Llego a terminar todo con tal de que me ayudes.",
      q: [["Hace un mes que tu compañero te da una mano, y todo cambió. Se lo agradecés.", "a"],
          ["Todavía nadie te ayudó. Aceptás un trabajo enorme, pero ponés una condición.", "b"],
          ["Comparás tu vida de antes, un caos, con la de ahora, con ayuda.", "a"],
          ["Negociás con tu hermano: vos cumplís el plazo solo si él pone el hombro.", "b"]],
      why: "Con indicativo, *desde que* marca el tiempo; con subjuntivo, la condición." },

    { id: "se-13", week: 27, tema: "presente o futuro do subjuntivo",
      a: "Quando eu chego em casa, ligo para a Bia.", b: "Quando eu chegar em casa, ligo para a Bia.",
      ea: "Cada vez que llego a casa, la llamo.", eb: "Cuando llegue a casa (hoy, más tarde), la llamo.",
      q: [["Contás tu rutina de todas las noches.", "a"],
          ["Estás en el colectivo, y te piden que hables con Bia hoy sin falta. Prometés hacerlo en un rato.", "b"],
          ["Te preguntan qué hacés siempre al volver del trabajo.", "a"],
          ["Todavía estás en la oficina. Bia espera una respuesta tuya esta noche.", "b"]],
      why: "*Chego*: lo de siempre; *chegar*: una vez que todavía no pasó." },

    { id: "se-14", week: 36, tema: "à o a",
      a: "Ela bateu à porta.", b: "Ela bateu a porta.",
      ea: "Golpeó la puerta para que le abrieran.", eb: "Cerró de un portazo.",
      q: [["Era tarde y no andaba el timbre. Oíste tres golpecitos y fuiste a abrir.", "a"],
          ["Discutieron, ella se fue furiosa y temblaron los vidrios.", "b"],
          ["Una vecina quería pedir azúcar y esperó en el pasillo a que la atendieran.", "a"],
          ["El bebé se despertó por el ruido que ella hizo al salir enojada.", "b"]],
      why: "*Bater à porta* = llamar (en la charla, *bater na porta*); *bater a porta* = cerrarla con fuerza." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
