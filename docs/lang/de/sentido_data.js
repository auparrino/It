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
      why: "*umFAHren* (sin *ge-*) = esquivar; *UMfahren* (*umgefahren*) = voltear." },

    { id: "se-15", week: 24, tema: "quién ayudó a quién",
      a: "Das ist die Nachbarin, die Paul geholfen hat.", b: "Das ist die Nachbarin, der Paul geholfen hat.",
      ea: "Esa es la vecina que ayudó a Paul.", eb: "Esa es la vecina a la que ayudó Paul.",
      q: [
        ["Paul se mudó solo, y esta señora le subió la mitad de las cajas.", "a"],
        ["A esta señora se le cortó la luz, y Paul cruzó con la linterna y lo arregló.", "b"],
        ["Paul se quedó afuera sin llaves: ella le hizo un té y llamó al cerrajero.", "a"],
        ["La señora no podía con las bolsas, y Paul se las llevó hasta el quinto piso.", "b"]
      ],
      why: "*die* es el sujeto (ella ayuda); *der* es dativo, el caso que pide *helfen* (a ella la ayudan)." },

    { id: "se-16", week: 26, tema: "si venís o cuando vengas",
      a: "Sag mir bitte, ob du kommst.", b: "Sag mir bitte, wenn du kommst.",
      ea: "Decime si venís o no.", eb: "Avisame cuando vengas.",
      q: [
        ["Estás comprando la carne para el sábado y falta una respuesta: no sabés si contarlo.", "a"],
        ["Seguro pasa esta tarde a buscar un libro. El timbre no anda, así que querés bajar justo a tiempo.", "b"],
        ["Le mandaste la invitación hace dos semanas y todavía no te dijo ni sí ni no.", "a"],
        ["Se muda a tu ciudad en estos meses, ya es un hecho. Querés estar en la estación ese día.", "b"]
      ],
      why: "*ob* espera un sí o un no; *wenn* da por hecho que viene (o que puede venir) y pide el aviso para ese momento." },

    { id: "se-17", week: 27, tema: "la que llama o la llamada",
      a: "Anna wird morgen anrufen.", b: "Anna wird morgen angerufen.",
      ea: "Anna va a llamar mañana.", eb: "A Anna la van a llamar mañana.",
      q: [
        ["La de la inmobiliaria quedó en darte una respuesta por teléfono. Es Anna.", "a"],
        ["Anna mandó su currículum. Mañana la empresa se comunica con los elegidos, y ella está en la lista.", "b"],
        ["Anna te debe una charla. Hoy no tuvo un minuto, pero te asegura que de mañana no pasa.", "a"],
        ["El consultorio les recuerda el turno por teléfono a los pacientes. Mañana le toca a Anna.", "b"]
      ],
      why: "*werden* + infinitivo = futuro (ella llama); *werden* + participio = pasiva (la llaman)." },

    { id: "se-18", week: 28, tema: "justo en ese momento o antes",
      a: "Als wir ankamen, fuhr der Zug ab.", b: "Als wir ankamen, war der Zug abgefahren.",
      ea: "Cuando llegamos, el tren salía.", eb: "Cuando llegamos, el tren ya había salido.",
      q: [
        ["Corrieron por el andén y las puertas se les cerraron en la cara. Lo vieron irse.", "a"],
        ["El andén estaba vacío. En la ventanilla les dijeron que se lo habían perdido por diez minutos.", "b"],
        ["Desde la escalera escucharon el silbato y alcanzaron a saludar a Marta, que iba en la ventanilla.", "a"],
        ["No había nadie, solo un papel en el piso: Marta les había dejado una nota antes de subir.", "b"]
      ],
      why: "Los dos en Präteritum: al mismo tiempo. *war abgefahren* (Plusquamperfekt): un paso antes." },

    { id: "se-19", week: 29, tema: "no solo ese día o todos menos ese",
      a: "Er arbeitet nicht nur montags.", b: "Er arbeitet nur montags nicht.",
      ea: "No trabaja solo los lunes (también otros días).", eb: "El lunes es el único día que no trabaja.",
      q: [
        ["Creías que iba una vez por semana, pero lo viste también el miércoles y el viernes.", "a"],
        ["Es peluquero: atiende de martes a domingo.", "b"],
        ["Te habían dicho que era un puesto de un día por semana. Él se ríe: ¡son cuatro!", "a"],
        ["Si querés verlo tranquilo, hay un solo día posible: el resto de la semana está en el negocio.", "b"]
      ],
      why: "*nicht nur montags* niega el «solo»: hay más días. *nur montags nicht*: el lunes es la única excepción." },

    { id: "se-20", week: 30, tema: "cuando estaba o como si estuviera",
      a: "Paul sprach laut, als er allein war.", b: "Paul sprach laut, als wäre er allein.",
      ea: "Paul habló fuerte cuando estaba solo.", eb: "Paul hablaba fuerte, como si estuviera solo.",
      q: [
        ["Se habían ido todos de la oficina. Recién ahí Paul ensayó su discurso a viva voz.", "a"],
        ["El vagón iba lleno y él contaba su divorcio por teléfono, sin bajar el volumen.", "b"],
        ["Ayer la casa quedó vacía un rato y Paul aprovechó para practicar alemán a los gritos.", "a"],
        ["En plena biblioteca, con veinte personas estudiando, Paul charlaba y no miraba a nadie.", "b"]
      ],
      why: "*als* + verbo al final (*war*) = cuando; *als* + Konjunktiv II pegado (*wäre*) = como si." },

    { id: "se-21", week: 31, tema: "la están cortando o ya está cortada",
      a: "Die Straße wird gesperrt.", b: "Die Straße ist gesperrt.",
      ea: "Están cortando la calle.", eb: "La calle está cortada.",
      q: [
        ["Dos policías bajan los conos del patrullero y los van acomodando. Todavía pasa algún auto.", "a"],
        ["Hay una valla desde el martes: para llegar a tu casa tenés que dar toda la vuelta.", "b"],
        ["Mirás por la ventana: los obreros descargan las vallas y le hacen señas al último colectivo.", "a"],
        ["El taxista ni lo intenta: hasta que termine la obra, por ahí no pasa nadie.", "b"]
      ],
      why: "*wird* + participio = la acción, está pasando; *ist* + participio = el resultado, cómo quedó." },

    { id: "se-22", week: 33, tema: "cayendo o ya caídas",
      a: "Sie fotografiert die fallenden Blätter.", b: "Sie fotografiert die gefallenen Blätter.",
      ea: "Fotografía las hojas que caen.", eb: "Fotografía las hojas caídas.",
      q: [
        ["Apunta la cámara al aire: las quiere en pleno vuelo.", "a"],
        ["Se arrodilla y le saca una foto al piso, todo amarillo.", "b"],
        ["Sopla el viento, el árbol se está pelando, y ella dispara diez veces por segundo.", "a"],
        ["El árbol quedó pelado hace días. Ella busca los mejores colores en la vereda.", "b"]
      ],
      why: "Partizip I (*fallend*) = mientras pasa; Partizip II (*gefallen*) = ya pasó." },

    { id: "se-23", week: 35, tema: "lo informa o lo ordena",
      a: "Der Arzt sagt, Paul komme morgen.", b: "Der Arzt sagt, Paul solle morgen kommen.",
      ea: "El médico dice que Paul viene mañana.", eb: "El médico dice que Paul venga mañana (es una indicación).",
      q: [
        ["Preguntás si Paul ya se hizo ver. Todavía no: el médico mira la agenda y te contesta para qué día tiene el turno.", "a"],
        ["El médico leyó los análisis de Paul y quiere volver a verlo cuanto antes. Te da el mensaje para él.", "b"],
        ["La enfermera arma la lista de pacientes y el médico le confirma que Paul ya está anotado.", "a"],
        ["Paul pensaba dejarlo para la otra semana. El médico no está de acuerdo: es urgente.", "b"]
      ],
      why: "«Que viene» es *er komme*; «que venga», un pedido o una orden, va con *sollen*: *er solle kommen*." },

    { id: "se-24", week: 36, tema: "el que busca o el buscado",
      a: "Das ist der die Polizei suchende Mann.", b: "Das ist der von der Polizei gesuchte Mann.",
      ea: "Ese es el hombre que busca a la policía.", eb: "Ese es el hombre buscado por la policía.",
      q: [
        ["Le robaron la bicicleta y recorre el barrio preguntando dónde hay una comisaría.", "a"],
        ["Su cara está en todos los diarios y ofrecen plata por un dato.", "b"],
        ["Vio un choque y corre por la avenida, a ver si encuentra un patrullero.", "a"],
        ["Se escapó de la cárcel el jueves y hay controles en todas las rutas.", "b"]
      ],
      why: "*suchend* (Partizip I) = que busca; *gesucht* (Partizip II) = al que buscan, y *von* dice quién." },

    { id: "se-25", week: 37, tema: "lo deducís o lo obligaron",
      a: "Er muss lange gearbeitet haben.", b: "Er hat lange arbeiten müssen.",
      ea: "Debe de haber trabajado mucho.", eb: "Tuvo que trabajar mucho.",
      q: [
        ["Nadie te contó nada. Ves la luz prendida, seis tazas sucias y a él dormido sobre el teclado.", "a"],
        ["Quería irse a las seis, pero la jefa no lo dejó salir hasta las diez. Te lo cuenta él mismo.", "b"],
        ["Mirás el jardín impecable que dejó y sacás la cuenta: eso no se hace en una hora.", "a"],
        ["Faltaron dos compañeros y le tocó cubrirlos hasta la noche. Volvió enojado.", "b"]
      ],
      why: "*muss … haben* = lo que vos suponés de algo que ya pasó; *hat … müssen* = la obligación que él tuvo." },

    { id: "se-26", week: 37, tema: "no es seguro o es imposible",
      a: "Sie muss nicht zu Hause sein.", b: "Sie kann nicht zu Hause sein.",
      ea: "No necesariamente está en su casa.", eb: "No puede estar en su casa: es imposible.",
      q: [
        ["Hay luz en su ventana, pero eso no prueba nada: muchas veces la deja prendida.", "a"],
        ["Acabás de verla subir a un avión con tus propios ojos.", "b"],
        ["«Está el auto en la puerta, así que está», dice tu hermano. Le contestás que capaz salió a caminar.", "a"],
        ["Te está mandando fotos en vivo desde la cancha.", "b"]
      ],
      why: "Al suponer, *muss nicht* = no es seguro que sí; *kann nicht* = lo descartás. Imposible nunca es *muss nicht*." },

    { id: "se-27", week: 40, tema: "hay que pagarla o ya está",
      a: "Die Rechnung ist zu bezahlen.", b: "Die Rechnung ist bezahlt.",
      ea: "La cuenta hay que pagarla.", eb: "La cuenta está paga.",
      q: [
        ["El contador te la deja en el escritorio con un papelito: vence hoy.", "a"],
        ["Buscás la billetera y el mozo te dice que tu suegra se adelantó.", "b"],
        ["Es el último aviso: si esta semana no transferís, te cortan la luz.", "a"],
        ["Atrás tiene abrochado el comprobante del banco. Ya la podés archivar.", "b"]
      ],
      why: "*ist zu* + infinitivo = hay que (o se puede) hacerlo; *ist* + participio = ya está hecho." },

    { id: "se-28", week: 43, tema: "no hacía falta o estuvo mal",
      a: "Du hättest das nicht kaufen müssen.", b: "Du hättest das nicht kaufen dürfen.",
      ea: "No hacía falta que lo compraras.", eb: "No deberías haberlo comprado.",
      q: [
        ["Un amigo te trae de regalo un vino carísimo. Vos, agradecido, le decís que con venir alcanzaba.", "a"],
        ["Tu hijo gastó en una consola la plata del alquiler. Estás furioso.", "b"],
        ["En casa ya había tres paraguas. Él aparece con otro y te da risa.", "a"],
        ["Se tomó un remedio sin receta y se brotó entero. El médico lo reta.", "b"]
      ],
      why: "*nicht müssen* = no era necesario; *nicht dürfen* = no estaba permitido, fue un error." },

    { id: "se-29", week: 46, tema: "lo suponés o ya lo sabemos",
      a: "Paul ist wohl krank.", b: "Paul ist ja krank.",
      ea: "Paul estará enfermo (me imagino).", eb: "Paul está enfermo, como ya sabés.",
      q: [
        ["Paul no vino ni avisó. Nadie sabe nada, pero ayer tosía bastante.", "a"],
        ["Arman el equipo del sábado. Con Paul no cuentan, y no hay que explicarlo: ayer fueron todos a verlo al hospital.", "b"],
        ["Al mediodía sigue con la persiana baja y no atiende. Se te ocurre una explicación.", "a"],
        ["Tu socia propone darle el informe a Paul. Se olvidó de que ella misma le llevó la sopa a la cama.", "b"]
      ],
      why: "*wohl* marca una suposición; *ja* recuerda algo que los dos ya saben." },

    { id: "se-30", week: 47, tema: "no llamó o fue otro",
      a: "Paul hat mich nicht angerufen.", b: "Nicht Paul hat mich angerufen.",
      ea: "Paul no me llamó.", eb: "No fue Paul el que me llamó.",
      q: [
        ["Esperaste toda la tarde al lado del teléfono. No sonó.", "a"],
        ["El teléfono sonó, sí, pero la voz era la de su hermano.", "b"],
        ["Habían quedado en hablar el domingo, y se olvidó.", "a"],
        ["Todos creen que la noticia te la dio él. En realidad, te enteraste por una llamada de Anna.", "b"]
      ],
      why: "*nicht* antes del participio niega todo: no hubo llamada. Pegado adelante de *Paul*, solo dice que no fue él." },

    { id: "se-31", week: 48, tema: "el que critica o el criticado",
      a: "Alle reden über die Kritik des Ministers.", b: "Alle reden über die Kritik am Minister.",
      ea: "Todos hablan de la crítica que hizo el ministro.", eb: "Todos hablan de las críticas contra el ministro.",
      q: [
        ["El ministro salió a decir que los jueces trabajan poco. En los bares no hay otro tema.", "a"],
        ["Tres diarios pidieron la renuncia del ministro. En los bares no hay otro tema.", "b"],
        ["En una entrevista, el ministro destrozó la película que ganó el premio.", "a"],
        ["En plena sesión, la oposición trató de inútil al ministro, que ni siquiera estaba.", "b"]
      ],
      why: "El genitivo (*des*) es el que critica; *Kritik an* + dativo, a quién le toca. En castellano, «de» sirve para las dos." },

    { id: "se-32", week: 50, tema: "la causa o la consecuencia",
      a: "Anna ging nach Hause, weil Paul kam.", b: "Anna ging nach Hause, weshalb Paul kam.",
      ea: "Anna se fue a su casa porque vino Paul.", eb: "Anna se fue a su casa, y por eso vino Paul.",
      q: [
        ["Anna no lo soporta. Apenas lo vio entrar a la fiesta, agarró el abrigo.", "a"],
        ["Quedó un lugar libre en el turno de la noche: Anna se había descompuesto y llamaron a Paul para reemplazarla.", "b"],
        ["Alguien tenía que quedarse con los chicos. Cuando Paul tocó el timbre, ella quedó libre.", "a"],
        ["Paul no quería cruzarse con su ex. Le avisaron que Anna ya no estaba en la fiesta, y apareció.", "b"]
      ],
      why: "Los dos mandan el verbo al final: *weil* trae la causa; *weshalb* (lo cual, por eso), la consecuencia." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
