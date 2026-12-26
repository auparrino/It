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
      why: "*qualche* va con singular, aunque acá habla de varios: *qualche amico* = algunos amigos." },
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
      why: "*finire di* es llegar al final de algo; *finire per*, acabar haciendo lo que no pensabas." },
    { id: "se-15", week: 22, tema: "a quién se lo llevás",
      a: "Glielo porto domani", b: "Ve lo porto domani",
      ea: "se lo llevo mañana (a él, a ella, a usted)", eb: "se lo llevo mañana (a ustedes)",
      q: [
        ["Paolo te prestó un libro y todavía no lo devolviste. Se lo comentás a tu hermana.", "a"],
        ["Dos amigos te reclaman un termo que es de ellos. Los tenés enfrente.", "b"],
        ["Hablás con la señora Bianchi, tu vecina, que la semana pasada te dio un paraguas.", "a"],
        ["Tus abuelos te piden el diario. Los tranquilizás a los dos por teléfono.", "b"]
      ],
      why: "El castellano dice «se lo» para todos; el italiano separa: *glielo*, a él, a ella o a usted; *ve lo*, a ustedes." },
    { id: "se-16", week: 25, tema: "él mismo u otro",
      a: "Luca crede di essere malato", b: "Luca crede che sia malato",
      ea: "Luca cree que él mismo está enfermo", eb: "Luca cree que otro está enfermo",
      q: [
        ["A Luca le duele la cabeza y ya se tomó la fiebre tres veces.", "a"],
        ["El gato no come hace dos días y Luca lo quiere llevar al veterinario.", "b"],
        ["Luca estornuda, se preocupa y cancela todo lo que tenía en la semana.", "a"],
        ["El jefe faltó a la oficina, cosa rara, y Luca sospecha por qué.", "b"]
      ],
      why: "Si el que cree habla de sí mismo, *di* + infinitivo; si habla de otro, *che* + congiuntivo." },
    { id: "se-17", week: 28, tema: "confirmar o corregir",
      a: "Infatti è partito", b: "In realtà è partito",
      ea: "y así es, se fue: confirma lo que se dijo", eb: "la verdad es que se fue: corrige lo que se creía",
      q: [
        ["Te cuentan que Paolo pensaba mudarse a Londres. Es así: ya vive allá.", "a"],
        ["Preguntan por Paolo, seguros de que duerme en su cuarto. El cuarto está vacío.", "b"],
        ["«Paolo parecía apurado», comenta alguien. Tenía razón: al rato ya no estaba.", "a"],
        ["Toda la familia piensa que Paolo se quedó en Roma. Vos sabés que no.", "b"]
      ],
      why: "«De hecho» se parte en dos: *infatti* le da la razón a lo dicho; *in realtà* lo desmiente." },
    { id: "se-18", week: 29, tema: "cómo está o cómo la pasó",
      a: "Spero che tu stia bene", b: "Spero che tu sia stato bene",
      ea: "espero que estés bien, ahora", eb: "espero que la hayas pasado bien, en ese momento",
      q: [
        ["Empezás un mail a un amigo del que no sabés nada hace meses.", "a"],
        ["Tu primo pasó el fin de semana en tu casa. Ya se fue, y le mandás un mensaje.", "b"],
        ["Un compañero tiene gripe y le escribís para saber cómo sigue.", "a"],
        ["Tu hermano acaba de volver de sus vacaciones en Sicilia.", "b"]
      ],
      why: "El congiuntivo presente mira a ahora; el passato, a algo que ya terminó." },
    { id: "se-19", week: 30, tema: "a lo mejor u ojalá",
      a: "Magari viene anche Luca", b: "Magari venisse anche Luca",
      ea: "a lo mejor viene también Luca: es posible", eb: "ojalá viniera también Luca: es un deseo, casi sin esperanza",
      q: [
        ["Luca todavía no contestó. Ponés una silla más, por las dudas.", "a"],
        ["Luca vive en Australia, y esta noche lo extrañás más que nunca.", "b"],
        ["Te preguntan cuántos van a ser en la cena. Cinco seguros, y uno que está por confirmar.", "a"],
        ["Luca ya avisó que no puede. Qué lástima: sin él no es lo mismo.", "b"]
      ],
      why: "*magari* con indicativo es «a lo mejor»; con congiuntivo imperfetto, «ojalá»." },
    { id: "se-20", week: 35, tema: "hay que hacerlo o ya pasó",
      a: "I documenti vanno distrutti", b: "I documenti sono andati distrutti",
      ea: "hay que destruir los documentos", eb: "los documentos se perdieron, quedaron destruidos",
      q: [
        ["El abogado te da una orden: nadie más puede leer esos papeles.", "a"],
        ["Hubo un incendio en el archivo, y del expediente no quedó nada.", "b"],
        ["El reglamento dice qué hacer con los papeles después de diez años.", "a"],
        ["En 1943 cayó una bomba sobre la biblioteca. El historiador todavía lo lamenta.", "b"]
      ],
      why: "*Vanno distrutti* quiere decir que hay que destruirlos. En pasado, *sono andati distrutti* ya no es una orden: se perdieron." },
    { id: "se-21", week: 36, tema: "él o todo el mundo",
      a: "In montagna si lava con l'acqua fredda", b: "In montagna ci si lava con l'acqua fredda",
      ea: "en la montaña (él o ella) se lava con agua fría", eb: "en la montaña uno se lava con agua fría: todos",
      q: [
        ["Hablan de tu tío, un tipo duro: ni en invierno prende el calefón.", "a"],
        ["Contás cómo es la vida en ese refugio, donde no hay calefón para nadie.", "b"],
        ["Le describís a tu mujer las costumbres nuevas de tu hijo, que sorprenden a sus compañeros.", "a"],
        ["Avisás a los que van por primera vez qué les espera.", "b"]
      ],
      why: "Con un verbo reflexivo, «uno se…» es *ci si*. Con *si* solo, hay alguien que se lava." },
    { id: "se-22", week: 36, tema: "la costumbre de todos o la de uno",
      a: "Lo si beve freddo", b: "Se lo beve freddo",
      ea: "se toma frío: así lo toma la gente", eb: "se lo toma frío (él o ella)",
      q: [
        ["Un turista pregunta cómo es la costumbre con ese vino blanco.", "a"],
        ["Tu suegro se olvidó el café dos horas en la mesa. A él no le importa.", "b"],
        ["Explicás cómo se sirve en toda la región un licor de limón.", "a"],
        ["Contás la manía de Carlo con el té: espera media hora antes del primer sorbo.", "b"]
      ],
      why: "*lo si* es la gente en general; *se lo*, una persona que se toma lo suyo. El orden cambia todo." },
    { id: "se-23", week: 37, tema: "lo deseaba o lo hizo",
      a: "Il re voleva partire", b: "Il re volle partire",
      ea: "el rey quería irse: era su deseo, no dice si se fue", eb: "el rey quiso irse, lo decidió y lo hizo",
      q: [
        ["Hacía meses que el rey soñaba con un viaje, pero la guerra lo tenía en el palacio.", "a"],
        ["Todos le rogaron que se quedara. No escuchó a nadie, y al alba ya estaba lejos.", "b"],
        ["El cuento pinta el ánimo del rey, antes de que pase nada.", "a"],
        ["El cuento dice qué resolvió el rey esa noche, contra el consejo de sus ministros.", "b"]
      ],
      why: "El imperfetto pinta las ganas; el remoto, la decisión de un momento, que se cumple." },
    { id: "se-24", week: 40, tema: "con tus manos o por otro",
      a: "Ho riparato la macchina", b: "Ho fatto riparare la macchina",
      ea: "arreglé el auto yo mismo", eb: "hice arreglar el auto: lo arregló otro",
      q: [
        ["Pasaste el domingo abajo del auto, con las manos llenas de grasa.", "a"],
        ["De motores no entendés nada. Le dejaste las llaves al mecánico y pagaste.", "b"],
        ["Tu vecino se sorprende: no sabía que eras tan hábil con las herramientas.", "a"],
        ["Te quejás de lo que te cobraron en el taller.", "b"]
      ],
      why: "El castellano dice «arreglé el auto» en los dos casos; si lo hizo otro, el italiano pide *fare* + infinitivo." },
    { id: "se-25", week: 42, tema: "un pedido o una pregunta",
      a: "Mi ha chiesto di restare", b: "Mi ha chiesto se restavo",
      ea: "me pidió que me quedara", eb: "me preguntó si me quedaba",
      q: [
        ["Anna no quería pasar la noche sola, y te rogó que no te fueras.", "a"],
        ["Anna tenía que saber cuántos platos poner en la mesa.", "b"],
        ["Ya tenías el abrigo puesto. Anna te agarró del brazo: «Por favor, no».", "a"],
        ["A Anna le daba lo mismo una cosa o la otra; solo quería conocer tus planes.", "b"]
      ],
      why: "*chiedere* es «pedir» y «preguntar»: *di* + infinitivo es un pedido; *se*, una pregunta." },
    { id: "se-26", week: 44, tema: "quién salía",
      a: "Ho visto Anna uscire dal bar", b: "Ho visto Anna uscendo dal bar",
      ea: "vi a Ana salir del bar: salía ella", eb: "vi a Ana al salir yo del bar",
      q: [
        ["Estabas en la vereda de enfrente. Ella cruzó la puerta del bar y se fue.", "a"],
        ["Pagaste tu café, abriste la puerta para irte y la encontraste en la vereda.", "b"],
        ["Desde tu balcón se ve la puerta del bar: a las seis pasó Ana por ahí.", "a"],
        ["Ana esperaba el colectivo en la esquina. Vos venías de tomar algo.", "b"]
      ],
      why: "El gerundio toma el sujeto de la principal, *io*. Lo que hace Ana va en infinitivo." },
    { id: "se-27", week: 44, tema: "por eso o a pesar de eso",
      a: "Conoscendolo, gli ho creduto", b: "Pur conoscendolo, gli ho creduto",
      ea: "como lo conozco, le creí", eb: "aunque lo conozco, le creí igual",
      q: [
        ["Paolo no dijo una mentira en su vida. No dudaste ni un segundo.", "a"],
        ["Paolo miente siempre, y vos lo sabés de memoria. Esta vez caíste de nuevo.", "b"],
        ["Explicás por qué no pediste pruebas: es el hombre más honesto del barrio.", "a"],
        ["Te reprochás la ingenuidad: ya te había engañado tres veces.", "b"]
      ],
      why: "El gerundio sin nada delante puede dar la causa. Con *pur* delante, quiere decir «aunque»." },
    { id: "se-28", week: 45, tema: "lo tiene o está enojado",
      a: "Ce l'ha Marco", b: "Ce l'ha con Marco",
      ea: "lo tiene Marco", eb: "está enojado o enojada con Marco",
      q: [
        ["Buscás el diccionario por toda la casa. Tu hermano sabe quién se lo llevó.", "a"],
        ["Giulia no saluda a Marco desde el lunes, y todos saben por qué.", "b"],
        ["Preguntan dónde está el paraguas: Marco salió con lluvia.", "a"],
        ["Marco llegó dos horas tarde a la cena, y tu madre no le dirige la palabra.", "b"]
      ],
      why: "*averci* es «tener» algo; *avercela con* alguien, estar enojado con él." },
    { id: "se-29", week: 45, tema: "se ofende o no se apura",
      a: "Carlo se la prende sempre", b: "Carlo se la prende sempre comoda",
      ea: "Carlo siempre se ofende", eb: "Carlo siempre se lo toma con calma",
      q: [
        ["Con Carlo no se puede hacer un chiste: a los dos minutos no te habla.", "a"],
        ["El tren sale en diez minutos y Carlo se está sirviendo otro café.", "b"],
        ["Le dijiste a Carlo que la sopa estaba salada. Se levantó de la mesa.", "a"],
        ["Carlo entrega todo a último momento y nunca lo vas a ver nervioso.", "b"]
      ],
      why: "*prendersela* es ofenderse; *prendersela comoda*, hacer las cosas sin apuro." },
    { id: "se-30", week: 48, tema: "quién marcó el número",
      a: "Luca ha chiamato Marco", b: "Luca, l'ha chiamato Marco",
      ea: "Luca llamó a Marco", eb: "a Luca lo llamó Marco",
      q: [
        ["Luca necesitaba un consejo. Buscó el número de Marco y marcó.", "a"],
        ["Luca dormía cuando sonó su teléfono. Del otro lado estaba Marco.", "b"],
        ["La charla fue larga, y la cuenta le llegó a Luca: la idea fue suya.", "a"],
        ["Preguntan cómo se enteró Luca de la noticia: Marco le avisó por teléfono.", "b"]
      ],
      why: "El italiano no pone *a* delante de la persona: el pronombre *l'* avisa que Luca es a quien llaman, no el que llama." },
    { id: "se-31", week: 50, tema: "dos medidas que se confunden",
      a: "Il tavolo è troppo largo", b: "Il tavolo è troppo lungo",
      ea: "la mesa es demasiado ancha", eb: "la mesa es demasiado larga",
      q: [
        ["Sentados uno frente al otro, los novios no llegan a darse la mano.", "a"],
        ["Para hablar con el que está en la otra cabecera hay que gritar.", "b"],
        ["De punta a punta entra bien, pero no queda paso entre la mesa y la heladera de enfrente.", "a"],
        ["Tu cocina mide dos metros de fondo, y esa mesa es para veinte personas en fila.", "b"]
      ],
      why: "*largo* es «ancho»; «largo» se dice *lungo*." },
    { id: "se-32", week: 50, tema: "para qué sirve o qué tiene adentro",
      a: "Ho comprato una tazza di tè", b: "Ho comprato una tazza da tè",
      ea: "compré un té, servido en su taza", eb: "compré una taza para té, vacía",
      q: [
        ["Tenías frío. Entraste en un bar, te la terminaste y seguiste caminando.", "a"],
        ["Es un regalo para tu madre: porcelana inglesa, con flores.", "b"],
        ["En la estación, por dos euros, te calentaste las manos y la garganta.", "a"],
        ["La de siempre se te rompió ayer, y fuiste al bazar.", "b"]
      ],
      why: "El castellano dice «de» para las dos: en italiano *di* es lo que hay adentro; *da*, para qué sirve." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
