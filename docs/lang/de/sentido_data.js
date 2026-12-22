/*
 * La misma frase, otro sentido (alemán): pares de oraciones correctas en las
 * que cambia una sola cosa (un caso, un modal, una preposición, un prefijo)
 * y con eso cambia lo que se dice.  Se lee una situación y se elige cuál de
 * las dos la cuenta.
 *
 * Cada par: a y b, las frases; ea y eb, qué quiere decir cada una; q, las
 * situaciones con la que corresponde; why, la diferencia en una línea; week,
 * la semana en que las dos formas ya se enseñaron (docs/lang/de/data/
 * course.json).
 */
(function (root) {
  "use strict";
  root.SENTIDO_DATA = [
    { id: "se-01", week: 4, tema: "quién busca a quién",
      a: "Der Hund sucht den Mann.", b: "Den Hund sucht der Mann.",
      ea: "El perro busca al hombre.", eb: "Al perro lo busca el hombre.",
      q: [
        ["El dueño entró a un negocio y el perro, afuera, va de puerta en puerta oliendo todo.", "a"],
        ["El perro se escapó del parque y el dueño recorre el barrio gritando su nombre.", "b"],
        ["Es un perro de rescate: hay una persona perdida en la montaña y él sigue el rastro.", "a"],
        ["Un señor pega carteles con la foto de su mascota perdida.", "b"]
      ],
      why: "Manda el caso, no el orden: *der* es quien busca y *den*, a quien buscan, aunque vaya primero." },

    { id: "se-02", week: 7, tema: "no hace falta o está prohibido",
      a: "Du musst heute nicht arbeiten.", b: "Du darfst heute nicht arbeiten.",
      ea: "Hoy no hace falta que trabajes (si querés, podés).", eb: "Hoy no podés trabajar: no está permitido.",
      q: [
        ["Es feriado y la oficina abre igual para el que quiera ir. Tu jefa te avisa que es opcional.", "a"],
        ["Tenés fiebre alta y el médico te prohíbe ir al trabajo.", "b"],
        ["Tu compañera ya terminó todo lo tuyo. Te dice que te quedes tranquilo en casa, si querés.", "a"],
        ["Todavía no te dieron el permiso de trabajo y la empresa no te deja empezar.", "b"]
      ],
      why: "*nicht müssen* = no hace falta; *nicht dürfen* = está prohibido." },

    { id: "se-03", week: 10, tema: "«su»: de él o de ella",
      a: "Paul sucht seinen Schlüssel.", b: "Paul sucht ihren Schlüssel.",
      ea: "Paul busca su llave (la de él).", eb: "Paul busca la llave de ella.",
      q: [
        ["Paul está en la puerta de su propia casa, revisándose los bolsillos.", "a"],
        ["Anna perdió la llave de su auto y Paul la ayuda a buscarla.", "b"],
        ["Paul no puede abrir su bicicleta: no sabe dónde dejó la llave.", "a"],
        ["A la madre de Paul se le cayó la llave en el jardín y él la busca con una linterna.", "b"]
      ],
      why: "«Su» es *sein-* si el dueño es él e *ihr-* si es ella; la *-en* la pone *Schlüssel*." },

    { id: "se-04", week: 14, tema: "hacia el parque o adentro del parque",
      a: "Die Kinder laufen in den Park.", b: "Die Kinder laufen im Park.",
      ea: "Los chicos corren al parque: van hacia ahí.", eb: "Los chicos corren por el parque: ya están adentro.",
      q: [
        ["Suena el timbre de la escuela y los chicos salen disparados hacia el parque de enfrente.", "a"],
        ["Sentado en un banco del parque, mirás cómo los chicos dan vueltas alrededor del lago.", "b"],
        ["Los chicos están en la vereda, ven los juegos del otro lado y entran corriendo.", "a"],
        ["Todos los sábados los chicos entrenan ahí: tres vueltas completas sin salir del parque.", "b"]
      ],
      why: "*in den* (acusativo) = adónde van; *im* (dativo) = dónde están, aunque se muevan." },

    { id: "se-05", week: 17, tema: "a sí mismo o a otro",
      a: "Der Vater wäscht sich.", b: "Der Vater wäscht ihn.",
      ea: "El padre se lava.", eb: "El padre lo lava (a otro).",
      q: [
        ["El papá volvió de arreglar el auto, todo engrasado, y se metió en el baño.", "a"],
        ["El hijo más chico se volcó el puré encima y el papá lo mete en la bañera.", "b"],
        ["Son las siete: el papá se levanta y, antes de vestirse, va a la ducha.", "a"],
        ["El perro volvió embarrado y el papá lo agarra con la manguera.", "b"]
      ],
      why: "*sich* vuelve al mismo que hace la acción; *ihn* es siempre otro." },

    { id: "se-06", week: 20, tema: "desde el lunes o hasta el lunes",
      a: "Das Café ist seit Montag geschlossen.", b: "Das Café ist bis Montag geschlossen.",
      ea: "El café está cerrado desde el lunes.", eb: "El café está cerrado hasta el lunes.",
      q: [
        ["Hoy es jueves. El lunes ya no abrieron y nadie sabe cuándo vuelven.", "a"],
        ["El cartel dice que se fueron de vacaciones y que el martes te esperan con torta.", "b"],
        ["El domingo todavía desayunaste ahí. Al otro día cerraron, y sigue todo a oscuras.", "a"],
        ["Hoy es sábado. Están pintando y el dueño te promete que en tres días abre de nuevo.", "b"]
      ],
      why: "*seit* dice cuándo empezó algo que sigue; *bis*, hasta cuándo dura." },

    { id: "se-07", week: 21, tema: "una vez o cada vez",
      a: "Als ich krank war, hat Oma mir Suppe gekocht.", b: "Wenn ich krank war, hat Oma mir Suppe gekocht.",
      ea: "Aquella vez que estuve enfermo, la abuela me hizo sopa.", eb: "Cada vez que estaba enfermo, la abuela me hacía sopa.",
      q: [
        ["Contás una semana de tu infancia: la única vez que tuviste varicela.", "a"],
        ["Contás una costumbre: con cada resfrío, tu abuela aparecía con la olla.", "b"],
        ["Hablás de la gripe que tuviste en enero de 2020 y de quién te cuidó.", "a"],
        ["De chico te enfermabas todos los inviernos, y la receta de la abuela era siempre la misma.", "b"]
      ],
      why: "En el pasado, *als* es una sola vez; *wenn*, cada vez que pasaba." },

    { id: "se-08", week: 22, tema: "algo que viene o algo que ya está",
      a: "Lisa freut sich auf das Geschenk.", b: "Lisa freut sich über das Geschenk.",
      ea: "Lisa espera el regalo con ganas.", eb: "Lisa está contenta con el regalo.",
      q: [
        ["Falta una semana para el cumpleaños y Lisa ya pregunta qué hay en el paquete.", "a"],
        ["Lisa abrió el paquete, encontró la guitarra que quería y te abraza.", "b"],
        ["Es 23 de diciembre: Lisa mira el árbol y cuenta las horas.", "a"],
        ["Ayer le diste el libro. Hoy te escribe que le encantó y que ya lo empezó.", "b"]
      ],
      why: "*sich freuen auf* mira a lo que va a venir; *über*, a lo que ya pasó o ya tenés." },

    { id: "se-09", week: 24, tema: "el que busca o el buscado",
      a: "Das ist der Mann, der Anna sucht.", b: "Das ist der Mann, den Anna sucht.",
      ea: "Ese es el hombre que busca a Anna.", eb: "Ese es el hombre al que busca Anna.",
      q: [
        ["Un desconocido toca los timbres del edificio y pregunta en qué piso vive Anna.", "a"],
        ["Anna quiere devolverle la billetera a un señor. De golpe lo ves en la esquina.", "b"],
        ["Es un cartero con una carta para Anna: no la encuentra y te pregunta a vos.", "a"],
        ["Anna es periodista y hace días que quiere dar con un testigo. Lo reconocés en el bar.", "b"]
      ],
      why: "*der* es el sujeto de la relativa (él busca); *den*, el objeto (a él lo buscan)." },

    { id: "se-10", week: 25, tema: "puede ser o no es así",
      a: "Wenn ich Zeit habe, helfe ich dir.", b: "Wenn ich Zeit hätte, würde ich dir helfen.",
      ea: "Si tengo tiempo, te ayudo.", eb: "Si tuviera tiempo, te ayudaría (pero no tengo).",
      q: [
        ["Todavía no sabés cómo viene el sábado. Si se te libera, vas a la mudanza a dar una mano.", "a"],
        ["Tenés examen el lunes y no podés ir a la mudanza. Te disculpás.", "b"],
        ["Quizás salgas temprano del trabajo. En ese caso, le das una mano con el formulario.", "a"],
        ["Trabajás toda la semana hasta la noche: imposible. Pero querés que sepa que lo harías con gusto.", "b"]
      ],
      why: "Indicativo (*habe*) = puede pasar; Konjunktiv II (*hätte, würde*) = lo imaginás, pero no es así." },

    { id: "se-11", week: 26, tema: "a causa de o a pesar de",
      a: "Wegen des Wetters sind wir ans Meer gefahren.", b: "Trotz des Wetters sind wir ans Meer gefahren.",
      ea: "Por el tiempo que hacía, fuimos al mar.", eb: "A pesar del tiempo que hacía, fuimos al mar.",
      q: [
        ["Treinta grados y ni una nube: había que aprovechar, así que cargaron el auto y salieron.", "a"],
        ["Llovía y hacía frío, pero ya tenían el hotel pago y fueron igual.", "b"],
        ["En la ciudad el calor no se aguantaba. Por eso eligieron la playa.", "a"],
        ["Anunciaban tormenta para todo el fin de semana. Nadie quiso cambiar el plan.", "b"]
      ],
      why: "*wegen* da la causa; *trotz*, algo que estaba en contra y no lo impidió." },

    { id: "se-12", week: 27, tema: "lo hago yo o lo mando a hacer",
      a: "Ich wasche heute das Auto.", b: "Ich lasse heute das Auto waschen.",
      ea: "Hoy lavo el auto (yo mismo).", eb: "Hoy llevo el auto a lavar (lo hace otro).",
      q: [
        ["Sacaste el balde, la esponja y las botas de goma: tenés para toda la tarde.", "a"],
        ["Lo dejás en el lavadero, pagás y te vas a tomar un café mientras tanto.", "b"],
        ["El lavadero está cerrado, así que lo hacés vos en la vereda.", "a"],
        ["Te duele la espalda: esta vez le pagás al hijo del vecino para que se ocupe.", "b"]
      ],
      why: "*lassen* + infinitivo = hacer que lo haga otro; sin *lassen*, lo hacés vos." },

    { id: "se-13", week: 37, tema: "lo dicen otros o lo dice él",
      a: "Der Minister soll nichts davon gewusst haben.", b: "Der Minister will nichts davon gewusst haben.",
      ea: "Dicen que el ministro no sabía nada de eso.", eb: "El ministro asegura que no sabía nada (y uno duda).",
      q: [
        ["Un diario publica que, según fuentes del gobierno, al ministro nadie le avisó.", "a"],
        ["En la conferencia de prensa, el ministro jura que se enteró por la radio. Nadie le cree.", "b"],
        ["El ministro no habló. Son sus colaboradores los que cuentan que él no estaba al tanto.", "a"],
        ["Ante el juez, el propio ministro declara que es la primera vez que escucha del tema. El juez levanta una ceja.", "b"]
      ],
      why: "*soll* repite lo que dicen otros; *will*, lo que el sujeto dice de sí mismo, con duda." },

    { id: "se-14", week: 39, tema: "esquivar o llevarse por delante",
      a: "Sie hat das Schild umfahren.", b: "Sie hat das Schild umgefahren.",
      ea: "Rodeó el cartel con el auto (lo esquivó).", eb: "Volteó el cartel con el auto.",
      q: [
        ["Había un cartel en el medio de la calle. Dobló a tiempo, le pasó por al lado y siguió.", "a"],
        ["Dio marcha atrás sin mirar y ahora el cartel está en el piso.", "b"],
        ["El auto no tiene ni un rasguño y el cartel sigue parado donde estaba.", "a"],
        ["Se quedó dormida al volante. El municipio le va a cobrar un cartel nuevo.", "b"]
      ],
      why: "*umFAHren* (sin *ge-*) = esquivar; *UMfahren* (*umgefahren*) = voltear." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
