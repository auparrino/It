/*
 * La misma frase, otro sentido (italiano): dos frases casi iguales, las dos
 * bien dichas, y una situación que decide cuál va.  Solo los datos: la lógica
 * está en docs/js/sentido.js, que lee window.SENTIDO_DATA.
 *
 * week: la semana en que las dos formas ya se enseñaron; a, b: las frases;
 * ea, eb: qué quiere decir cada una; q: situaciones en castellano, cada una
 * con la frase que le corresponde; why: la diferencia en una línea.
 */
(function (root) {
  "use strict";
  root.SENTIDO_DATA = [
    { id: "se-01", week: 3, tema: "uno o varios",
      a: "Ho un amico a Roma", b: "Ho qualche amico a Roma",
      ea: "tengo un amigo, uno solo", eb: "tengo algunos amigos, varios",
      q: [
        ["En Roma conocés a una sola persona: Paolo.", "a"],
        ["En Roma viven Paolo, Giulia y Marta, y con los tres te llevás bien.", "b"],
        ["Te preguntan si vas a estar solo en Roma. Está Paolo; aparte de él, nadie.", "a"],
        ["Te preguntan si vas a estar solo en Roma. No: hay tres o cuatro personas que te esperan.", "b"]
      ],
      why: "*qualche* va con singular, pero siempre quiere decir «algunos»." },
    { id: "se-02", week: 4, tema: "el adjetivo delante o detrás",
      a: "È un vecchio amico", b: "È un amico vecchio",
      ea: "es un amigo de hace mucho tiempo", eb: "es un amigo que tiene muchos años",
      q: [
        ["Luca tiene treinta años y es tu amigo desde el jardín de infantes.", "a"],
        ["Ugo tiene noventa años. Se hicieron amigos el mes pasado.", "b"],
        ["Presentás a un compañero de la primaria, tan joven como vos.", "a"],
        ["Te preguntan por qué Ugo camina tan despacio. Contestás por la edad.", "b"]
      ],
      why: "Delante, *vecchio* habla de la amistad; detrás, de la edad." },
    { id: "se-03", week: 6, tema: "siempre o en este momento",
      a: "Non bevo vino", b: "Non sto bevendo vino",
      ea: "no tomo vino, nunca", eb: "ahora no estoy tomando vino",
      q: [
        ["En una cena te quieren servir una copa. El vino no te gusta y no lo tomás jamás.", "a"],
        ["El vino te encanta, pero lo que hay en tu copa es jugo de uva y alguien se confundió.", "b"],
        ["El médico te pregunta por tus costumbres: alcohol, nada, ni en las fiestas.", "a"],
        ["Tomás vino todas las noches, pero hoy manejás: lo que tenés en la copa es agua.", "b"]
      ],
      why: "El presente cuenta la costumbre; *stare* + gerundio, solo lo que pasa ahora." },
    { id: "se-04", week: 9, tema: "cuánto va a durar o desde cuándo",
      a: "Sono qui per tre giorni", b: "Sono qui da tre giorni",
      ea: "me quedo tres días en total", eb: "llegué hace tres días y sigo acá",
      q: [
        ["Recién llegás al hotel y te preguntan cuánto te quedás.", "a"],
        ["Llegaste el lunes, hoy es jueves y no sabés cuándo te vas.", "b"],
        ["Hoy es viernes, tu primer día en Bari, y el domingo a la noche volvés.", "a"],
        ["Te preguntan si acabás de llegar. No: ya pasaste tres noches acá.", "b"]
      ],
      why: "*per* mide todo el tiempo, con final; *da* cuenta desde que empezó, y sigue." },
    { id: "se-05", week: 10, tema: "qué escribís o a quién",
      a: "Lo scrivo domani", b: "Gli scrivo domani",
      ea: "lo escribo mañana (una cosa: el artículo, el mail)", eb: "le escribo mañana (a él)",
      q: [
        ["Te preguntan por el artículo para el diario: todavía no lo empezaste.", "a"],
        ["Te preguntan si ya le contestaste a tu hermano. Todavía no.", "b"],
        ["Tu jefa quiere saber cuándo va a estar el informe.", "a"],
        ["Te preguntan por Paolo, que ayer cumplió años y todavía no tuvo noticias tuyas.", "b"]
      ],
      why: "*lo* es la cosa que escribís; *gli*, la persona que la recibe." },
    { id: "se-06", week: 11, tema: "terminó algo o se terminó",
      a: "Ha finito", b: "È finito",
      ea: "terminó (él o ella) lo que estaba haciendo", eb: "se terminó (una cosa: el concierto, el vino)",
      q: [
        ["Marta tenía que corregir veinte exámenes. Ya corrigió el último.", "a"],
        ["Preguntan por el concierto: los músicos ya saludaron y la gente se va.", "b"],
        ["El plomero ya arregló el baño y está guardando las herramientas.", "a"],
        ["Buscás vino en la heladera y la botella está vacía.", "b"]
      ],
      why: "Con *avere*, alguien termina algo; con *essere*, la cosa misma se termina." },
    { id: "se-07", week: 15, tema: "ya lo sabía o me enteré",
      a: "Sapevo che Anna era malata", b: "Ho saputo che Anna era malata",
      ea: "yo ya sabía que Ana estaba enferma", eb: "me enteré de que Ana estaba enferma",
      q: [
        ["Cuando todos se sorprendieron, vos no: Ana te lo había contado meses antes.", "a"],
        ["Ayer te llamó la hermana de Ana y te dio la noticia. No tenías idea.", "b"],
        ["Te retan por no avisar. Reconocés que la noticia no era nueva para vos.", "a"],
        ["Contás cómo te llegó la noticia: el martes, por un vecino.", "b"]
      ],
      why: "El imperfetto es tener el dato; el passato prossimo, el momento en que te llega." },
    { id: "se-08", week: 15, tema: "ya los conocía o los conocí ahí",
      a: "Alla festa conoscevo tutti", b: "Alla festa ho conosciuto tutti",
      ea: "en la fiesta ya conocía a todos", eb: "en la fiesta conocí a todos",
      q: [
        ["Era una fiesta de tus amigos de siempre: ni una cara nueva.", "a"],
        ["Llegaste sin conocer a nadie. A medianoche ya te habías presentado con cada invitado.", "b"],
        ["No hizo falta que te presentaran a nadie: trabajás con toda esa gente.", "a"],
        ["Era tu primer día en la ciudad y la dueña de casa te fue presentando uno por uno.", "b"]
      ],
      why: "El imperfetto dice que ya los conocías; el passato prossimo, que los viste por primera vez." },
    { id: "se-09", week: 16, tema: "en ese momento o antes",
      a: "Quando sono arrivato, Anna è uscita", b: "Quando sono arrivato, Anna era uscita",
      ea: "llegué y entonces Ana salió", eb: "cuando llegué, Ana ya había salido",
      q: [
        ["Ana te vio entrar, agarró el abrigo y se fue sin saludar.", "a"],
        ["Encontraste la casa vacía: Ana se había ido una hora antes.", "b"],
        ["Ana te esperaba para dejarte las llaves. Te las dio en la puerta y se fue.", "a"],
        ["Querías hablar con Ana, pero no llegaste a verla.", "b"]
      ],
      why: "Con el passato prossimo, una cosa sigue a la otra; con el trapassato, ya había pasado." },
    { id: "se-10", week: 20, tema: "confirmado o según dicen",
      a: "Il presidente è malato", b: "Il presidente sarebbe malato",
      ea: "el presidente está enfermo: es un hecho", eb: "el presidente estaría enfermo: es lo que se dice, sin confirmar",
      q: [
        ["El hospital publicó el parte médico y el gobierno lo confirmó.", "a"],
        ["Un diario lo cuenta por un rumor; el gobierno no dice nada.", "b"],
        ["El presidente apareció en la televisión y contó él mismo qué tiene.", "a"],
        ["Sos periodista y tenés una sola fuente, anónima. No querés darlo por seguro.", "b"]
      ],
      why: "En las noticias, el condizionale avisa que el dato no está confirmado." },
    { id: "se-11", week: 25, tema: "porque o para que",
      a: "Le regalo dei libri perché legge molto", b: "Le regalo dei libri perché legga molto",
      ea: "le regalo libros porque lee mucho", eb: "le regalo libros para que lea mucho",
      q: [
        ["Tu sobrina devora un libro por semana. Con ese regalo vas a lo seguro.", "a"],
        ["Tu sobrina vive con el teléfono y no abre un libro. Querés que eso cambie.", "b"],
        ["Explicás por qué no le compraste ropa: a ella lo que le gusta es la lectura.", "a"],
        ["Tu sobrina todavía no tiene el hábito y vos esperás despertárselo.", "b"]
      ],
      why: "*perché* con indicativo es «porque»; con congiuntivo, «para que»." },
    { id: "se-12", week: 35, tema: "se hace o hay que hacerlo",
      a: "Il modulo viene compilato a mano", b: "Il modulo va compilato a mano",
      ea: "el formulario se llena a mano: así lo hacen", eb: "el formulario hay que llenarlo a mano: es obligatorio",
      q: [
        ["Contás, sorprendido, cómo trabaja esa oficina: todavía usan lapicera y papel.", "a"],
        ["Alguien está por llenarlo en la computadora y le avisás que así no se lo aceptan.", "b"],
        ["Describís, sin opinar, lo que hace el empleado cada mañana cuando recibe el formulario.", "a"],
        ["Es la primera regla del cartel de instrucciones para el público.", "b"]
      ],
      why: "*venire* + participio cuenta lo que se hace; *andare* + participio, lo que se debe hacer." },
    { id: "se-13", week: 36, tema: "entre todos o nos habla alguien",
      a: "A cena si parla di politica", b: "A cena ci parla di politica",
      ea: "en la cena se habla de política (todos, en general)", eb: "en la cena nos habla de política (él o ella, a nosotros)",
      q: [
        ["En tu familia es el tema de todas las noches: opinan todos y se arma lío.", "a"],
        ["Tu abuelo fue diputado. Cada noche les cuenta historias del Congreso y ustedes escuchan.", "b"],
        ["Un amigo pregunta qué temas hay en la mesa de esa casa, sin pensar en nadie en especial.", "a"],
        ["Te quejás de tu tía: apenas se sientan a comer, les da un discurso a vos y a tus hermanos.", "b"]
      ],
      why: "*si* es la gente en general; *ci* es «a nosotros», y hay alguien que habla." },
    { id: "se-14", week: 42, tema: "terminar de o terminar haciendo",
      a: "Ha finito di pagare", b: "Ha finito per pagare",
      ea: "terminó de pagar: ya no debe nada", eb: "terminó pagando, aunque no quería",
      q: [
        ["Eran treinta y seis cuotas. Ayer Carlo pagó la última.", "a"],
        ["Carlo juró que esa multa no la pagaba. Discutió un año y al final aflojó.", "b"],
        ["Carlo por fin está libre del préstamo de la casa: lo festeja con sus hijos.", "a"],
        ["Nadie quería hacerse cargo de la cuenta. Después de mucha vuelta, le tocó a Carlo.", "b"]
      ],
      why: "*finire di* es llegar al final de algo; *finire per*, acabar haciendo lo que no pensabas." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
