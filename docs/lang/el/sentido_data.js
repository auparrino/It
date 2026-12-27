/*
 * La misma frase, otro sentido (griego): dos oraciones casi iguales, las dos
 * correctas, que dicen cosas distintas.  Cambia una sola pieza: un caso, un
 * tiempo, una preposición, un artículo.
 *
 * Cada par: id; week, la semana en que ya se enseñaron las dos formas (según
 * docs/lang/el/data/course.json); tema, en castellano; a y b, las dos frases;
 * ea y eb, qué quiere decir cada una; q, situaciones en castellano y cuál de
 * las dos va («a» o «b»); why, la diferencia en una línea.
 */
(function (root) {
  "use strict";
  root.SENTIDO_DATA = [
    { id: "se-01", week: 5, tema: "¿él no sabe, o no lo conocen a él?",
      a: "Δεν ξέρει ο Νίκος.", b: "Δεν ξέρει τον Νίκο.",
      ea: "Nikos no sabe.", eb: "No conoce a Nikos.",
      q: [
        ["Le preguntaron a Nikos dónde queda el hotel y no tiene idea.", "a"],
        ["Anna es nueva en la oficina. Nunca vio a Nikos ni sabe quién es.", "b"],
        ["Buscás a alguien que sepa la respuesta. Nikos no te sirve: él tampoco la tiene.", "a"],
        ["Querés que María le pida un favor a Nikos, pero ella no lo vio en su vida.", "b"]
      ],
      why: "Con *ο Νίκος* él es el que no sabe; con *τον Νίκο* él es a quien no conocen: el caso dice quién hace qué." },

    { id: "se-02", week: 10, tema: "venir de un lugar o a un lugar",
      a: "Έρχομαι από το γραφείο.", b: "Έρχομαι στο γραφείο.",
      ea: "Vengo de la oficina.", eb: "Voy para la oficina, donde estás vos.",
      q: [
        ["Llegás a tu casa a las siete y te preguntan de dónde venís.", "a"],
        ["Tu compañera ya está en la oficina y te llama: «¿dónde andás?». Estás en camino.", "b"],
        ["Te cruzás con un vecino en la calle: terminaste de trabajar y volvés a tu casa.", "a"],
        ["Te esperan en la oficina para una reunión y avisás que ya vas.", "b"]
      ],
      why: "*από* es el punto de salida; *σε* (*στο*), el de llegada." },

    { id: "se-03", week: 10, tema: "antes o después",
      a: "Κάνω μπάνιο πριν από το πρωινό.", b: "Κάνω μπάνιο μετά το πρωινό.",
      ea: "Me baño antes del desayuno.", eb: "Me baño después del desayuno.",
      q: [
        ["Te levantás, vas derecho a la ducha y recién entonces te sentás a tomar el café.", "a"],
        ["Sin café no funcionás: primero desayunás y la ducha viene al final.", "b"],
        ["Cuando te sentás a la mesa ya tenés el pelo mojado.", "a"],
        ["Cuando entrás al baño ya comiste pan con queso.", "b"]
      ],
      why: "*πριν από* es «antes de» y *μετά*, «después de»: *μετά* no necesita *από*." },

    { id: "se-04", week: 12, tema: "dentro de cuánto o por cuánto tiempo",
      a: "Θα πάω στη Νάξο σε τρεις μέρες.", b: "Θα πάω στη Νάξο για τρεις μέρες.",
      ea: "Voy a Naxos dentro de tres días.", eb: "Voy a Naxos por tres días.",
      q: [
        ["Hoy es lunes y tu barco sale el jueves. No sabés cuánto te vas a quedar.", "a"],
        ["Llegás un viernes y te volvés el domingo a la noche.", "b"],
        ["Te preguntan cuánto falta para tu viaje.", "a"],
        ["Te preguntan cuánto te vas a quedar en la isla.", "b"]
      ],
      why: "*σε* + tiempo dice cuánto falta; *για* + tiempo, cuánto dura." },

    { id: "se-05", week: 18, tema: "el médico o la médica",
      a: "Περιμένω τον γιατρό.", b: "Περιμένω τη γιατρό.",
      ea: "Espero al médico (un hombre).", eb: "Espero a la médica (una mujer).",
      q: [
        ["Hoy atiende el señor Papadópulos y estás en la sala de espera.", "a"],
        ["Hoy atiende la señora Papadopulu y estás en la sala de espera.", "b"],
        ["Tu cardióloga se llama Eleni y está por salir a llamarte.", "b"],
        ["Tu dentista se llama Kostas y todavía no llegó.", "a"]
      ],
      why: "*γιατρός* es igual para él y para ella (*ο γιατρός, η γιατρός*): lo único que cambia es el artículo." },

    { id: "se-06", week: 21, tema: "ya lo sabía o me enteré",
      a: "Το ήξερα από τη Μαρία.", b: "Το έμαθα από τη Μαρία.",
      ea: "Ya lo sabía, por María.", eb: "Me enteré por María.",
      q: [
        ["Te dan la noticia, pero para vos no es nueva: María te la había contado hace un mes.", "a"],
        ["Hasta ayer no tenías idea. Ayer te llamó María y te lo contó.", "b"],
        ["Todos se sorprenden menos vos: hacía rato que estabas al tanto.", "a"],
        ["Te preguntan cómo te enteraste, y contás quién te dio la noticia.", "b"]
      ],
      why: "*ήξερα* es tener el dato desde antes («sabía»); *έμαθα*, el momento en que te llega («supe, me enteré»)." },

    { id: "se-07", week: 21, tema: "no conocía o no conocí",
      a: "Δεν γνώριζα κανέναν στο πάρτι.", b: "Δεν γνώρισα κανέναν στο πάρτι.",
      ea: "No conocía a nadie en la fiesta.", eb: "No conocí a nadie en la fiesta.",
      q: [
        ["Entraste y eran todas caras nuevas. Después hablaste con medio mundo.", "a"],
        ["Fuiste con tus amigos de siempre y no hablaste con nadie más: volviste sin una amistad nueva.", "b"],
        ["Explicás por qué te sentiste raro al llegar: eran todos desconocidos.", "a"],
        ["Tu tía quería que encontraras novia o novio en la fiesta. Le contás que no hubo suerte.", "b"]
      ],
      why: "*γνώριζα* es conocer desde antes («conocía»); *γνώρισα*, la primera vez que ves a alguien («conocí»)." },

    { id: "se-08", week: 21, tema: "lo atropelló o le chocó el auto",
      a: "Τον χτύπησε το αυτοκίνητο.", b: "Του χτύπησε το αυτοκίνητο.",
      ea: "Lo atropelló el auto.", eb: "Le chocó el auto (el auto es de él).",
      q: [
        ["Nikos cruzaba la calle y ahora está en el hospital.", "a"],
        ["Un vecino estacionó mal y le abolló la puerta del auto a Nikos.", "b"],
        ["Nikos dejó el coche en la calle, sano. Cuando volvió, alguien se lo había golpeado.", "b"],
        ["El perro salió corriendo a la calle y volvió rengueando.", "a"]
      ],
      why: "*τον* es el golpeado («lo»); *του* es el dueño de lo golpeado, el perjudicado («le»)." },

    { id: "se-09", week: 21, tema: "uno distinto o uno más",
      a: "Θέλω έναν άλλο καφέ.", b: "Θέλω άλλον έναν καφέ.",
      ea: "Quiero otro café (uno distinto).", eb: "Quiero otro café (uno más).",
      q: [
        ["Te trajeron el café con azúcar y lo pediste sin. Querés que te lo cambien.", "a"],
        ["El café estaba buenísimo, ya te lo tomaste y querés repetir.", "b"],
        ["Este está frío: que te traigan uno como la gente.", "a"],
        ["Ya tomaste uno, pero seguís con sueño.", "b"]
      ],
      why: "*έναν άλλο* es uno distinto; *άλλον έναν*, uno más. En castellano los dos son «otro»." },

    { id: "se-10", week: 22, tema: "escribir seguido o una vez",
      a: "Θα σου γράφω από τη Ρώμη.", b: "Θα σου γράψω από τη Ρώμη.",
      ea: "Te voy a ir escribiendo desde Roma, seguido.", eb: "Te voy a escribir desde Roma, una vez.",
      q: [
        ["Te vas a vivir un año a Roma y le prometés a tu abuela noticias todas las semanas.", "a"],
        ["Cuando llegues a Roma, le mandás un mensaje para avisar que llegaste bien.", "b"],
        ["Tu amiga te pide que no la abandones: querés que cuente con tus cartas mientras estés allá.", "a"],
        ["Hoy no tenés la dirección. Se la pasás mañana, apenas bajes del avión en Roma.", "b"]
      ],
      why: "*θα γράφω* es algo que se repite; *θα γράψω*, una sola vez." },

    { id: "se-11", week: 22, tema: "tomarlo siempre o tomarlo ahora",
      a: "Πρέπει να παίρνεις το χάπι.", b: "Πρέπει να πάρεις το χάπι.",
      ea: "Tenés que tomar la pastilla (siempre, como tratamiento).", eb: "Tenés que tomarte la pastilla (esta, una vez).",
      q: [
        ["El médico le explica a tu papá su tratamiento: una por día, de por vida.", "a"],
        ["Son las ocho, la pastilla de hoy sigue en la mesa y se la señalás a tu papá.", "b"],
        ["Tu papá la toma un día sí y tres no. Le recordás que tiene que ser constante.", "a"],
        ["Te duele la cabeza y te ofrecen una pastilla para que se te pase.", "b"]
      ],
      why: "*να παίρνεις* es la costumbre; *να πάρεις*, esta vez." },

    { id: "se-12", week: 22, tema: "solo, sin compañía, o solamente él",
      a: "Ήρθε μόνος ο Πέτρος.", b: "Ήρθε μόνο ο Πέτρος.",
      ea: "Petros vino solo, sin compañía.", eb: "Vino solamente Petros.",
      q: [
        ["Ya estaban todos en el bar. Petros, que siempre cae con la novia, llegó sin ella.", "a"],
        ["Invitaste a diez personas. Llegó una.", "b"],
        ["La sala estaba llena. Petros, por una vez, apareció sin sus amigos.", "a"],
        ["Hiciste comida para veinte y sobró casi todo: los demás faltaron.", "b"]
      ],
      why: "*μόνος* describe a Petros (sin nadie al lado); *μόνο* no cambia y quiere decir «solamente»." },

    { id: "se-13", week: 28, tema: "tiene que venir o puede que venga",
      a: "Πρέπει να έρθει ο Νίκος.", b: "Μπορεί να έρθει ο Νίκος.",
      ea: "Nikos tiene que venir: hace falta.", eb: "Puede que venga Nikos: no es seguro.",
      q: [
        ["Sin la firma de Nikos no se puede hacer el trámite.", "a"],
        ["Nikos dijo «no sé, veo cómo termino el trabajo». Ponés un plato más, por las dudas.", "b"],
        ["Nikos es el único que tiene la llave y ustedes están esperando en la puerta.", "a"],
        ["Te preguntan cuántos van a ser esta noche: seis, o siete si aparece Nikos.", "b"]
      ],
      why: "*πρέπει να* es una obligación o una necesidad; *μπορεί να*, algo que quizás pase." },

    { id: "se-14", week: 40, tema: "contra la guerra o durante la guerra",
      a: "Έγραψε ένα βιβλίο κατά του πολέμου.", b: "Έγραψε ένα βιβλίο κατά τον πόλεμο.",
      ea: "Escribió un libro contra la guerra.", eb: "Escribió un libro durante la guerra.",
      q: [
        ["El libro es un alegato pacifista: lo escribió treinta años después, ya en paz.", "a"],
        ["Mientras caían las bombas, escribió en un sótano una novela de amor.", "b"],
        ["Te interesa la postura del autor: qué denuncia en esas páginas.", "a"],
        ["Te interesa la fecha: en qué años lo escribió.", "b"]
      ],
      why: "*κατά* + genitivo (*του πολέμου*) es «contra»; + acusativo (*τον πόλεμο*), «durante»." },

    { id: "se-15", week: 22, tema: "nunca le des o ahora no le des",
      a: "Μην του δίνεις λεφτά.", b: "Μην του δώσεις λεφτά.",
      ea: "No le des plata (como costumbre).", eb: "No le des plata (esta vez).",
      q: [
        ["Tu hermana mantiene a su hijo, que ya tiene treinta años. Le aconsejás que corte con eso.", "a"],
        ["Un vendedor se acerca a la mesa y tu amigo ya está abriendo la billetera. Lo frenás.", "b"],
        ["El abuelo le pasa un billete al nieto cada vez que lo ve, y a vos no te gusta nada.", "a"],
        ["Hoy viene el pintor a terminar la cocina. Avisás en casa que el pago lo hacés vos el lunes.", "b"]
      ],
      why: "*μην* + presente (*δίνεις*) corta una costumbre; *μην* + *δώσεις*, una sola vez. En castellano es la misma frase." },

    { id: "se-16", week: 24, tema: "a quién ama Nikos o quién ama a Nikos",
      a: "Αυτή είναι η γυναίκα που αγαπάει ο Νίκος.", b: "Αυτή είναι η γυναίκα που αγαπάει τον Νίκο.",
      ea: "Esta es la mujer que ama Nikos (el que ama es él).", eb: "Esta es la mujer que ama a Nikos (la que ama es ella).",
      q: [
        ["Nikos está enamorado y te muestra una foto de ella. Ella ni sabe que él existe.", "a"],
        ["Está loca por Nikos y él ni la mira. Te la señalan en una fiesta.", "b"],
        ["Querías saber para quién eran las flores que compró Nikos, y te la presentan.", "a"],
        ["Querías saber quién le escribe a Nikos esas cartas que él nunca contesta, y te la presentan.", "b"]
      ],
      why: "*που* no dice quién hace qué: lo dice el caso. *ο Νίκος* es el que ama; *τον Νίκο*, el amado." },

    { id: "se-17", week: 28, tema: "tienen permiso o quizás pase",
      a: "Μπορούν να φύγουν.", b: "Μπορεί να φύγουν.",
      ea: "Se pueden ir: nada se lo impide.", eb: "Puede que se vayan: no es seguro.",
      q: [
        ["Los chicos entregaron la prueba y la maestra les abre la puerta.", "a"],
        ["Tus primos dudan entre quedarse a dormir y volver hoy. Todavía no decidieron.", "b"],
        ["El médico les da el alta a los dos pacientes.", "a"],
        ["Te preguntan si hay que cocinar también para ellos. Están cansados y no sabés si se quedan.", "b"]
      ],
      why: "*μπορούν* tiene persona: «ellos pueden». *μπορεί να*, fijo en singular, es «quizás», aunque hables de varios." },

    { id: "se-18", week: 28, tema: "no hace falta o no debés",
      a: "Δεν χρειάζεται να έρθεις.", b: "Δεν πρέπει να έρθεις.",
      ea: "No hace falta que vengas.", eb: "No debés venir.",
      q: [
        ["Un amigo se ofrece a acompañarte a hacer un trámite, pero te arreglás bien solo.", "a"],
        ["En tu casa están todos con fiebre, y tu hermana embarazada quiere pasar a visitarte.", "b"],
        ["La reunión se puede seguir por internet, y le ahorrás el viaje a tu compañera.", "a"],
        ["Le preparan una fiesta sorpresa a Anna, y justo ella te avisa que pasa por tu casa a ayudar.", "b"]
      ],
      why: "*δεν χρειάζεται να* te libera; *δεν πρέπει να* te lo prohíbe. En castellano las dos pueden ser «no tenés que venir»." },

    { id: "se-19", week: 30, tema: "salía yo o salía él",
      a: "Τον είδα βγαίνοντας από την τράπεζα.", b: "Τον είδα να βγαίνει από την τράπεζα.",
      ea: "Lo vi cuando yo salía del banco.", eb: "Lo vi a él salir del banco.",
      q: [
        ["Terminaste el trámite, abriste la puerta del banco y él justo pasaba por la vereda.", "a"],
        ["Estabas en el café de enfrente. Miraste para el banco y él cruzaba la puerta hacia la calle.", "b"],
        ["Saliste de pagar la luz y, desde la puerta del banco, lo viste sentado en la plaza, leyendo.", "a"],
        ["La policía quiere saber si estuvo adentro del banco. Vos pasabas en colectivo y sos testigo de que sí.", "b"]
      ],
      why: "El gerundio (*βγαίνοντας*) es siempre del mismo que hace el otro verbo: yo lo vi, yo salía. Si salía el otro, *να βγαίνει*." },

    { id: "se-20", week: 33, tema: "me dijo lo que ve o lo que tengo que hacer",
      a: "Μου είπε ότι τρώω λίγο.", b: "Μου είπε να τρώω λίγο.",
      ea: "Me dijo que como poco (es lo que ve).", eb: "Me dijo que coma poco (es lo que me manda).",
      q: [
        ["Tu abuela mira tu plato, que sigue casi lleno, y se preocupa.", "a"],
        ["El médico te encontró el colesterol por las nubes y te dejó una indicación.", "b"],
        ["Tu entrenador leyó lo que anotaste esta semana y ahora entiende por qué no tenés fuerza.", "a"],
        ["Te operaron de la panza y la cirujana te explicó cómo cuidarte estos días.", "b"]
      ],
      why: "*είπε ότι* cuenta un hecho; *είπε να*, un consejo o una orden. Lo único que cambia es la palabra chica." },

    { id: "se-21", week: 35, tema: "lo dejó o hizo una pausa",
      a: "Σταμάτησε να καπνίζει.", b: "Σταμάτησε για να καπνίσει.",
      ea: "Dejó de fumar.", eb: "Paró para fumar.",
      q: [
        ["Hace un año que tu tío no toca un cigarrillo.", "a"],
        ["Tu tío venía manejando, estacionó en la banquina y sacó el encendedor.", "b"],
        ["El médico está contento: los pulmones de tu tío ya andan mejor.", "a"],
        ["Iban caminando los tres y tu tío se quedó atrás, en un banco, con un cigarrillo en la mano.", "b"]
      ],
      why: "*σταματάω να* + presente es abandonar algo; *για να* dice para qué se detuvo." },

    { id: "se-22", week: 37, tema: "quién extraña a quién",
      a: "Μου λείπεις.", b: "Σου λείπω.",
      ea: "Te extraño (vos me faltás a mí).", eb: "Me extrañás (yo te falto a vos).",
      q: [
        ["Tu novia está de viaje y la casa se te hace enorme. Le escribís lo que te pasa.", "a"],
        ["Tu novia te cuenta que llora todas las noches desde que viajaste. Le decís, agrandado, qué le pasa a ella.", "b"],
        ["Tu madre te llama tres veces por día desde que te mudaste. Le explicás, riéndote, por qué lo hace.", "b"],
        ["Hace un mes que no ves a tu mejor amiga. Te animás a confesarle lo que sentís.", "a"]
      ],
      why: "El verbo dice quién falta (*λείπεις*, vos; *λείπω*, yo) y el pronombre, quién lo siente: al revés que en castellano." },

    { id: "se-23", week: 37, tema: "a sí mismos o mutuamente",
      a: "Κατηγορούν τον εαυτό τους.", b: "Κατηγορούν ο ένας τον άλλο.",
      ea: "Se culpan a sí mismos.", eb: "Se culpan el uno al otro.",
      q: [
        ["Los padres están tristes por la mala nota del hijo: «trabajamos demasiado, no lo ayudamos».", "a"],
        ["Se rompió una ventana. Nikos dice que fue Petros, y Petros dice que fue Nikos.", "b"],
        ["Los dos socios fundieron la empresa. Según él, ella gastó de más; según ella, él no vendía nada.", "b"],
        ["Dos amigos iban juntos en el auto y chocaron. Cada uno te dice: «la culpa fue mía».", "a"]
      ],
      why: "El castellano dice «se culpan» en los dos casos; el griego separa: *τον εαυτό τους* es hacia adentro, *ο ένας τον άλλο* es cruzado." },

    { id: "se-24", week: 37, tema: "quién ayudó a quién",
      a: "Ο Πέτρος βοήθησε την Άννα.", b: "Τον Πέτρο τον βοήθησε η Άννα.",
      ea: "Petros ayudó a Anna.", eb: "A Petros lo ayudó Anna.",
      q: [
        ["Ella se mudaba, y él le cargó todas las cajas.", "a"],
        ["Él no entendía la computadora hasta que ella se sentó a explicarle.", "b"],
        ["Ahora le toca a Anna dar las gracias.", "a"],
        ["Él se quedó sin nafta en la ruta, y ella lo fue a buscar.", "b"]
      ],
      why: "El nombre que va primero no siempre es el que hace: *τον Πέτρο*, en acusativo y repetido con *τον*, es el ayudado." },

    { id: "se-25", week: 39, tema: "como si fuera médico o por ser médico",
      a: "Μίλησε σαν γιατρός.", b: "Μίλησε ως γιατρός.",
      ea: "Habló como un médico, sin serlo.", eb: "Habló en su calidad de médico.",
      q: [
        ["Nikos es plomero, pero leyó dos artículos y explicó la enfermedad con palabras difíciles.", "a"],
        ["En el juicio declaró la doctora que atendió a los heridos. El juez la había citado por su profesión.", "b"],
        ["Tu hija de seis años revisó al oso de peluche y dio el diagnóstico, muy seria.", "a"],
        ["Kostas trabaja en el hospital. La radio lo presentó con su cargo y él explicó la vacuna.", "b"]
      ],
      why: "*σαν* compara: se parece a uno. *ως* dice el papel real que tiene. En castellano los dos son «como médico»." },

    { id: "se-26", week: 40, tema: "quién vive en Londres",
      a: "Είδα τον αδερφό της Άννας, ο οποίος ζει στο Λονδίνο.", b: "Είδα τον αδερφό της Άννας, η οποία ζει στο Λονδίνο.",
      ea: "Vi al hermano de Anna; él vive en Londres.", eb: "Vi al hermano de Anna; ella vive en Londres.",
      q: [
        ["Él se fue a Inglaterra hace años. Anna nunca dejó Atenas.", "a"],
        ["Él sigue en el pueblo. La que se mudó a Inglaterra es su hermana.", "b"],
        ["Él vino a pasar las fiestas y mañana se toma el avión de vuelta a Inglaterra.", "a"],
        ["A Anna no la ves desde que emigró a Inglaterra, pero te cruzaste con su hermano en la panadería del barrio.", "b"]
      ],
      why: "*ο οποίος* copia el género de su palabra: *ο αδερφός* u *η Άννα*. El «que vive en Londres» del castellano no lo aclara." },

    { id: "se-27", week: 42, tema: "la noticia o el rumor",
      a: "Ο υπουργός παραιτήθηκε.", b: "Ο υπουργός φέρεται να παραιτήθηκε.",
      ea: "El ministro renunció (es un hecho).", eb: "El ministro habría renunciado (es lo que se dice).",
      q: [
        ["El ministro leyó su carta delante de las cámaras y se despidió.", "a"],
        ["Un solo diario lo publica, sin nombrar la fuente, y el gobierno no contesta los llamados.", "b"],
        ["Su reemplazante ya juró en el cargo.", "a"],
        ["Sos periodista, te llegó un dato de pasillo y no lo pudiste confirmar.", "b"]
      ],
      why: "*φέρεται να* marca que el diario no pone las manos en el fuego. Sin eso, la noticia queda afirmada." },

    { id: "se-28", week: 43, tema: "cuánto subió o hasta cuánto",
      a: "Ο μισθός του αυξήθηκε κατά χίλια ευρώ.", b: "Ο μισθός του αυξήθηκε στα χίλια ευρώ.",
      ea: "Su sueldo subió mil euros.", eb: "Su sueldo subió a mil euros.",
      q: [
        ["Ganaba dos mil y desde este mes gana tres mil.", "a"],
        ["Ganaba ochocientos y le dieron doscientos más.", "b"],
        ["Te preguntan de cuánto fue el aumento.", "a"],
        ["Te preguntan cuánto cobra ahora.", "b"]
      ],
      why: "*κατά* mide la diferencia; *σε* (*στα*) dice adónde llegó." },

    { id: "se-29", week: 47, tema: "llueve o quizás llueva",
      a: "Αν και βρέχει, θα βγούμε.", b: "Ακόμα κι αν βρέξει, θα βγούμε.",
      ea: "Aunque llueve, vamos a salir.", eb: "Aunque llueva, vamos a salir.",
      q: [
        ["Miran por la ventana: cae agua desde temprano. Se ponen las botas igual.", "a"],
        ["Hay sol, pero anuncian tormenta para la tarde. El plan no cambia.", "b"],
        ["Ya están en la puerta, con el paraguas abierto.", "a"],
        ["Es martes y organizan la caminata del domingo: se hace con cualquier tiempo.", "b"]
      ],
      why: "*αν και* + presente es un hecho; *ακόμα κι αν* + *βρέξει*, algo que todavía no se sabe." },

    { id: "se-30", week: 47, tema: "tiene que irse o ya se fue",
      a: "Πρέπει να φύγει.", b: "Πρέπει να έφυγε.",
      ea: "Tiene que irse.", eb: "Debe de haberse ido.",
      q: [
        ["Su tren sale en media hora y sigue charlando en tu cocina.", "a"],
        ["Tocás el timbre, no contesta nadie, y su auto no está en la puerta.", "b"],
        ["Buscás a un compañero en la oficina: no están ni su abrigo ni su mochila.", "b"],
        ["El dueño vendió el departamento, y el inquilino tiene tiempo hasta fin de mes.", "a"]
      ],
      why: "*πρέπει να* + *φύγει* es una obligación; con el pasado (*έφυγε*), una suposición sobre algo que ya pasó." },

    { id: "se-31", week: 47, tema: "sin falta o cuando quieras",
      a: "Έλα οπωσδήποτε!", b: "Έλα οποτεδήποτε!",
      ea: "¡Vení sin falta!", eb: "¡Vení cuando quieras!",
      q: [
        ["Te casás el sábado y no te imaginás la fiesta sin tu amiga.", "a"],
        ["Estás de vacaciones en tu casa, sin planes: mañana, tarde o noche te da lo mismo.", "b"],
        ["El martes se firma la venta de la casa, y sin tu hermano no se puede hacer.", "a"],
        ["Le dejás la llave a un amigo que anda de viaje: tu casa es su casa, avise o no avise.", "b"]
      ],
      why: "*οπωσδήποτε* viene de «como» (*όπως*): sea como sea, no faltes. *οποτεδήποτε* viene de «cuando» (*όποτε*): el momento lo elegís vos." },

    { id: "se-32", week: 49, tema: "el último de la lista o el desenlace",
      a: "Τέλος, μίλησε ο πρόεδρος.", b: "Τελικά, μίλησε ο πρόεδρος.",
      ea: "Por último, habló el presidente.", eb: "Al final, el presidente habló (y no se sabía).",
      q: [
        ["Contás el acto en orden: primero el intendente, después la ministra, y te falta uno.", "a"],
        ["Había dicho que no iba a dar ningún discurso, pero subió al escenario.", "b"],
        ["Escribís la crónica: hubo cuatro oradores, y vas por el cuarto.", "a"],
        ["Todos apostaban a que se iba a quedar callado, como siempre. Perdieron la apuesta.", "b"]
      ],
      why: "*τέλος* cierra una enumeración; *τελικά* dice cómo terminó algo que estaba en duda." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
