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
      why: "*κατά* + genitivo (*του πολέμου*) es «contra»; + acusativo (*τον πόλεμο*), «durante»." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
