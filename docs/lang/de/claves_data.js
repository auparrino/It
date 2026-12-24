/* Las claves del alemán (docs/js/claves.js explica el formato).
   Los casos llevan siempre el mismo dibujo (el-que-hace, lo-que-recibe, a-quien-le-llega) y los géneros,
   el de su color.  Las formas van solas cuando confundirlas es siempre este contraste, y con su frase
   («auf dem», «für meinen») cuando esas dos palabras también se confunden por otra razón. */
(function (root) {
  "use strict";
  root.CLAVES_DATA = [
    // ------------------------------------------------------------ semana 1
    { id: "apellidos", week: 1, b: { "1.0": "Vocales" }, d: [],
      clave: "Ya sabés leer alemán por los apellidos: *Einst**ei**n* («ai»), *Fr**eu**d* («oi») y *N**ie**tzsche* (una sola i larga). Igual se leen *n**ei**n*, *h**eu**te* y *B**ie**r*." },
    { id: "volkswagen", week: 1, b: { "1.1": "Consonantes" }, d: [],
      clave: "*Volkswagen* trae las dos: la **V** es «f» y la **w** es «v», «folksvaguen». Y la **z** de *Mo**z**art* es «ts», «mótsart»: así empieza *zwei*, «tsvai»." },
    { id: "llegasotevas", week: 1, b: { "1.3": "Saludar" }, d: [], pide: "¿Llegás, o te vas a dormir?",
      g: [["Guten Abend", "buenas noches, al llegar", "entrar"], ["Gute Nacht", "buenas noches, hasta mañana", "salir"]] },
    { id: "vosousted", week: 1, b: { "1.5": "¿Cómo andás?" }, d: ["dirihnen"], pide: "¿Le hablás de vos o de usted?",
      g: [["dir", "a alguien de vos", "de-vos"], ["Ihnen", "a alguien de usted", "de-usted"]],
      clave: "El trato está en el nombre. *Herr* o *Frau* con apellido: usted, aunque antes haya un *Hallo*. El nombre solo: vos. Y el usted se escribe con mayúscula, *Ihnen*." },

    // ------------------------------------------------------------ semana 2
    { id: "ellaellos", week: 2, b: { "2.0": "Los pronombres personales" }, d: ["kommtkommen"], pide: "¿*Sie* es ella sola, o son ellos o usted?",
      g: [["sie kommt, sie ist", "es ella sola", "uno-solo"], ["sie kommen, Sie kommen", "son ellos, o es usted", "varios"]],
      clave: "Al usted el alemán lo trata de plural, aunque sea uno solo: *Frau Weber, komm**en** Sie?*, como si dijeras «vienen». Con *sie*, la **-t** es de ella sola." },
    { id: "devolver", week: 2, b: { "2.4": "Preguntar de du" }, d: [], pide: "¿Te preguntaron cómo estás, o quién sos?",
      g: [["Und dir? Und Ihnen?", "después de *Wie geht's?*", "como-esta-hoy"], ["Und du? Und Sie?", "después de las demás", "quien-es"]],
      clave: "Devolvé la misma palabra que te dieron: *Wie geht es **Ihnen**? – Gut. Und **Ihnen**?* Y *Wie heißen **Sie**? – Weber. Und **Sie**?*" },
    { id: "werwo", week: 2, b: { "2.5": "Las W-Fragen" }, d: [], pide: "¿Preguntás por alguien, por un lugar o por el origen?",
      g: [["wer", "quién", "quien-es"], ["wo", "dónde", "donde-queda"], ["woher", "de dónde", "venir"]],
      clave: "La respuesta está adentro: *W**er**?* – *Er!*, él. *W**o*** termina en la **o** de «d**ó**nde», y *woher* es *wo* con el «de» pegado." },
    { id: "segundopedazo", week: 2, b: { "2.6": "El verbo, en segundo lugar", "6.6": "Tu día" }, d: [],
      clave: "Contá pedazos, no palabras. *In Berlin* son dos palabras y un solo pedazo. Enseguida viene el verbo, y recién después la persona: *In Berlin | **wohne** | ich*." },

    // ------------------------------------------------------------ semana 3
    { id: "generos", week: 3, b: { "3.0": "Masculino" }, d: [], pide: "¿Con qué artículo viene la palabra en alemán?",
      g: [["der", "masculino", "masculino"], ["die", "femenino", "femenino"], ["das", "neutro", "neutro"]],
      clave: "El castellano tampoco se deduce: «**la** mano», «**el** día», «**el** mapa». Los sabés porque los aprendiste pegados. Acá igual: no es *Tisch*, es *der Tisch*." },
    { id: "terminaciones", week: 3, b: { "3.1": "Pistas" }, d: [],
      clave: "Tres familias ya las tenés, y también son femeninas: *die Informat**ion***, la informa**ción**; *die Universi**tät***, la universi**dad**; *die Frei**heit***, la liber**tad**." },
    { id: "eroesie", week: 3, b: { "3.2": "er, sie, es" }, d: ["ersie"], pide: "¿La palabra, en alemán, es *der* o es *die*?",
      g: [["er", "la palabra es *der*", "masculino"], ["sie", "la palabra es *die*", "femenino"]],
      clave: "El final pasa de uno a otro: *d**er*** → *er*, *d**ie*** → *s**ie***, *da**s*** → *e**s***. Vos decís «la llave», pero es *der Schlüssel*: entonces, *er*." },
    { id: "einoeine", week: 3, b: { "3.3": "Un, una" }, d: [], pide: "¿La palabra va con *die*, o no?",
      g: [["eine, keine", "va con *die*", "femenino"], ["ein, kein", "va con *der* o con *das*", "masculino"]],
      clave: "La **-e** es la de *di**e***: *ein**e** Lampe*, *kein**e** Lampe*. Si *ein* va pelado, la palabra nunca es *die*." },
    { id: "telarana", week: 3, b: { "3.7": "Palabras compuestas" }, d: [],
      clave: "Al revés que «telaraña», que es una **tela**: en alemán manda la última. *Tisch**lampe*** es una lámpara, y por eso lleva el artículo de *die Lampe*." },

    // ------------------------------------------------------------ semana 4
    { id: "losanos", week: 4, b: { "4.2": "haben" }, d: [], pide: "¿Decís lo que tenés, o los años?",
      g: [["ich habe Hunger, ich habe Zeit", "lo tengo: hambre, sed, tiempo", "su-dueno"], ["ich bin 30", "los años: se es", "ser"]],
      clave: "En alemán los años no se tienen, se **es** de esa edad: *ich bin 30* es la frase corta de *ich bin 30 Jahre alt*, «soy 30 años viejo»." },
    { id: "elqueloque", week: 4, b: { "4.3": "El acusativo" }, d: ["derden"], pide: "¿Es el que hace, o lo que tengo, compro o veo?",
      g: [["der", "el que hace, o el que es", "el-que-hace"], ["den", "lo que tengo, compro o veo", "lo-que-recibe"]],
      clave: "La **n** es la marca de lo que recibe, y solo la lleva *der*: *de**n** Stuhl*, *eine**n** Stuhl*, *keine**n** Stuhl*. *Die* y *das* no se enteran." },
    { id: "lasdosjuntas", week: 4, b: { "4.4": "Tu familia" }, d: ["eineinen"], pide: "¿Es un *der*, y es lo que tengo, compro o veo?",
      g: [["ein", "es un *das*, o es el que hace", "el-que-hace"], ["einen", "es un *der*, y lo tengo o lo veo", "lo-que-recibe"]],
      clave: "Tienen que darse las dos. *Ich habe ein Auto*: lo tengo, pero es *das*. *Das ist ein Hund*: es *der*, pero solo digo qué es. Juntas: *ich habe ein**en** Hund*." },
    { id: "cerode", week: 4, b: { "4.6": "nicht o kein" }, d: ["nichtkein"], pide: "¿Digo «no», o digo «cero» de una cosa?",
      g: [["nicht", "no, a todo lo demás", "no-a-la-accion"], ["kein, keine, keinen", "cero de esa cosa", "cero"]],
      clave: "Sacá el «no»: *ich habe **ein** Auto*, *ich habe Zeit*. Si la cosa queda con *ein* o sin nada, va *kein*, que es *ein* con una **k**. A un lugar, a un «cómo es», a una acción o a *der, die, das*, *nicht*." },
    { id: "latengo", week: 4, b: { "4.7": "mich, dich, ihn" }, d: [], pide: "¿Qué artículo tiene, en alemán, lo que reemplazás?",
      g: [["ihn", "es un *der*", "masculino"], ["sie", "es un *die*", "femenino"], ["es", "es un *das*", "neutro"]],
      clave: "El artículo te dicta el final: *de**n*** → *ih**n***, *di**e*** → *si**e***, *da**s*** → *e**s***. «La llave» es *der Schlüssel*: *ich habe ih**n***." },
    { id: "nichtalfondo", week: 4, b: { "4.8": "¿Dónde va nicht?" }, d: [],
      clave: "En castellano el «no» se pega al verbo. En alemán cae hacia el fondo, y lo frena un lugar, un «cómo es» o un «con, de, para…»: *Ich wohne **nicht** in Berlin*." },
    { id: "sique", week: 4, b: { "4.9": "ja, nein, doch" }, d: [], pide: "¿La pregunta traía un «no»?",
      g: [["ja", "sí, y la pregunta no traía «no»", "lo-confirma"], ["doch", "sí que sí: traía un «no»", "lo-corrige"]],
      clave: "*Doch* es nuestro «**sí que**»: «¿No venís?» «¡**Sí que** voy!». Le da vuelta el «no» al otro." },

    // ------------------------------------------------------------ semana 5
    { id: "diezadentro", week: 5, b: { "5.1": "Del 13" }, d: [], pide: "¿Al final oís *-zehn*, o *-zig*?",
      g: [["vierzehn, sechzehn", "14, 16: con el diez adentro", "poco"], ["vierzig, sechzig", "40, 60: decenas redondas", "mucho"]],
      clave: "*Zehn* es diez, y en *vier**zehn*** está entero: cuatro y diez. El golpe de voz va adelante en los dos, ***VIER**zehn* y ***VIER**zig*, así que hay que escuchar el final." },
    { id: "tomar", week: 5, b: { "5.4": "Comer y beber" }, d: [], pide: "¿Lo tomás con la boca, o lo elegís de la carta?",
      g: [["trinken, trinke", "lo bebés", "beber"], ["nehmen, nehme", "lo elegís, lo pedís", "ese-que-sabemos"]],
      clave: "En el café valen las dos y dicen cosas distintas: *ich **nehme** einen Tee*, me pido un té; *ich **trinke** Tee*, tomo té." },
    { id: "cortarelano", week: 5, b: { "5.7": "Cientos, miles y años" }, d: [],
      clave: "Del 1100 al 1999, cortá el año al medio y poné *hundert* en el corte: 19 | 85, *neunzehn·**hundert**·fünfundachtzig*. Del 2000 en adelante no se corta: *zweitausendzehn*, 2010." },

    // ------------------------------------------------------------ semana 6
    { id: "vocaldeadentro", week: 6, b: { "6.0": "e → i" }, d: [],
      clave: "El castellano también cambia por adentro, y no en todas las personas: «d**ue**rmo», pero «d**o**rmimos». El alemán, solo en dos: *du spr**i**chst*, *er spr**i**cht*. Las demás van como el infinitivo, *spr**e**chen*." },
    { id: "cuandooeldia", week: 6, b: { "6.2": "Los días de la semana" }, d: [], pide: "¿Decís cuándo pasa, o hablás del día?",
      g: [["am Montag", "cuándo pasa algo", "un-hecho"], ["der Montag", "el día en sí: cómo es, cuál es", "como-es"]],
      clave: "«**El** lunes trabajo» contesta un *Wann?*, aunque en castellano no se note: *am*. «**El** lunes es largo» no dice cuándo: *der*." },
    { id: "lahoranueve", week: 6, b: { "6.5": "La trampa de halb" }, d: [],
      clave: "La hora número nueve va de las 8 a las 9. *Halb neun* dice que pasó la mitad de ésa: 8:30. *Halb* nombra la hora que se está llenando, no la que ya se cumplió." },
    { id: "elprimerodemayo", week: 6, b: { "6.8": "Ordinales" }, d: [],
      clave: "El castellano lo hace una sola vez: «**primero** de mayo». El alemán, con todos los días: «tercero de mayo», *der **dritte** Mai*. El punto de *3.* es nuestro «º»." },

    // ------------------------------------------------------------ semana 7
    { id: "nohacefalta", week: 7, b: { "7.2": "müssen" }, d: ["muessenduerfen"], pide: "¿Podés si querés, o está prohibido?",
      g: [["nicht müssen", "no hace falta: podés si querés", "no-hace-falta"], ["nicht dürfen", "está prohibido", "prohibido"]],
      clave: "«No **tenés que** venir» en castellano puede sonar a prohibición; *du musst nicht kommen*, nunca: saca la obligación y nada más. Para prohibir se saca el permiso: *du darfst nicht*." },
    { id: "cuatromodales", week: 7, b: { "7.4": "dürfen y sollen" }, d: [], pide: "¿Puedo, me dejan, me hace falta o me lo pidió otro?",
      g: [["können, kann", "puedo, o sé hacerlo", "poder"], ["dürfen, darf", "me dejan: hay permiso", "con-permiso"], ["müssen, muss", "me hace falta, tengo que", "tener que"], ["sollen, soll", "otro quiere que lo haga", "una-orden"]],
      clave: "Si podés cambiarlo por «me dejan», es *dürfen*. Si podés agregar «me dijeron», *sollen*. El «poder» y el «tener que» castellanos no avisan de quién sale la cosa." },
    { id: "saberconocer", week: 7, b: { "7.7": "Saber y conocer" }, d: [], pide: "¿Sé un dato, sé hacerlo, o conozco a alguien?",
      g: [["wissen, weiß", "sé un dato", "saber"], ["können, kann", "sé hacerlo", "poder"], ["kennen, kenne", "conozco a alguien o un lugar", "conocer"]],
      clave: "*Kenn-* suena casi a «quién»: *ich **kenne** Anna*, y también un lugar, *ich **kenne** Berlin*. La **e** es de *kennen*; con **a**, *ich kann*, ya es «puedo»." },
    { id: "primerasiento", week: 7, b: { "7.8": "und, aber, oder", "11.7": "zuerst, dann, danach" }, d: ["ichhabe"], pide: "¿Arranca la persona, o ya arrancó otra cosa?",
      g: [["ich habe", "arranca la persona", "verbo-donde-siempre"], ["habe ich", "ya arrancó otra cosa: va el verbo", "verbo-y-despues-la-persona"]],
      clave: "*Und*, *aber* y *oder* son el enganche entre dos vagones: no ocupan asiento. *Heute* y *dann* (después) sí se sientan, en el primero, y la persona pasa atrás del verbo: *dann **habe ich** Zeit*." },

    // ------------------------------------------------------------ semana 8
    { id: "piezasuelta", week: 8, b: { "8.2": "Con modal" }, d: ["ananrufen"], pide: "¿El verbo ya apareció, o en su lugar hay un *kann*, un *muss*?",
      g: [["an, auf, ein", "ya apareció: falta la pieza", "una-parte"], ["anrufen, aufstehen", "todavía no: va entero", "todo-entero"]],
      clave: "Cada pedazo sale una sola vez. Si ya dijiste *ich **rufe***, queda *an*. Si dijiste *ich **muss***, de *anrufen* no salió nada, y va todo junto al final." },

    // ------------------------------------------------------------ semana 9
    { id: "unoovarios", week: 9, b: { "9.2": "Imperativo con ihr" }, d: ["kommkommt"], pide: "¿Le hablás a uno solo, o a varios?",
      g: [["komm!, nimm!, fahr!", "a uno solo", "de-vos"], ["kommt!, nehmt!, fahrt!", "a varios", "a-varios"]],
      clave: "La **-t** es la de *ihr* y se queda: *ihr komm**t*** → *komm**t**!* A uno solo se le cae el final entero: *du komm**st*** → *komm!* Como en «vengan» y «vení», no se nombra a nadie." },
    { id: "conelbus", week: 9, b: { "9.3": "mit dem Bus" }, d: [], pide: "¿Vas en algo, o con tus pies?",
      g: [["mit dem Bus fahren", "en algo que te lleva", "p-con"], ["zu Fuß gehen", "con tus pies", "ir"]],
      clave: "El alemán viaja **con** el colectivo, como se corta **con** un cuchillo: es la herramienta. Y *fahren* pide algo que te lleve; con los pies es *gehen*." },
    { id: "entrarsalir", week: 9, b: { "9.4": "Subir, bajar, combinar" }, d: [], pide: "¿Subís, bajás o cambiás de línea?",
      g: [["einsteigen", "subir", "subir"], ["aussteigen", "bajar", "bajar"], ["umsteigen", "combinar", "rg-otra"]],
      clave: "En alemán al colectivo no se sube: se **entra**, *ein-*. Y no se baja: se **sale**, *aus-*, el mismo *aus* de *ich komme **aus** Rosario*." },
    { id: "zumzurviaje", week: 9, b: { "9.5": "Preguntar el camino" }, d: [], pide: "¿La palabra es *der* o *das*, o es *die*?",
      g: [["zum", "es un *der* o un *das*", "masculino"], ["zur", "es un *die*", "femenino"]],
      clave: "La **m** de *zu**m*** es de **m**asculino, y *das* la comparte. La **r** de *zu**r***, de muje**r**." },
    { id: "derecha", week: 9, b: { "9.6": "Dar indicaciones" }, d: [],
      clave: "*Rechts* se esconde en «de**rech**a»: son parientes. Y *l**i**nks* lleva la **i** de «**i**zquierda»." },

    // ------------------------------------------------------------ semana 10
    { id: "taparlaprimera", week: 10, b: { "10.0": "mein, dein" }, d: [],
      clave: "Tapá la primera letra: **m**ein, **d**ein, **s**ein, **k**ein. Queda *ein*, y se porta igual: *ein**e** Küche, mein**e** Küche*; *ein**en** Balkon, mein**en** Balkon*." },
    { id: "eldueno", week: 10, b: { "10.1": "«su»" }, d: ["seinihr"], pide: "¿De quién es: de él, o de ella o de ellos?",
      g: [["sein, seine, seinen", "el dueño es él, o un *das*", "masculino"], ["ihr, ihre, ihren", "es de ella, de ellos o de usted", "femenino"]],
      clave: "Completá el «su»: «su casa, **de él**», *seine Wohnung*; «su casa, **de ella**», *ihre Wohnung*. Del dueño sale la palabra; de la cosa, solo el final, *-e* o *-en*." },
    { id: "esoda", week: 10, b: { "10.4": "es gibt" }, d: [], pide: "¿«Hay» una cosa, o «está» la que ya conocemos?",
      g: [["es gibt einen Balkon", "hay: recién la nombro", "uno-cualquiera"], ["der Balkon ist hier", "está: ya sabemos cuál", "ese-que-sabemos"]],
      clave: "*Es gibt* es, al pie de la letra, «eso **da**»: viene de *geben*, dar. Por eso un *der* lleva la **n** de lo que se recibe, *eine**n** Balkon*, y por eso *gibt* no pasa nunca a plural." },
    { id: "laeneniega", week: 10, b: { "10.7": "Alguien, nada, uno" }, d: [],
      clave: "La **n** ya es el «no»: ***n**ein*, ***n**icht*, ***n**ichts*, ***n**iemand* (que es *jemand* negado). Con una sola alcanza: *ich sehe **n**ichts*, sin otro «no»." },

    // ------------------------------------------------------------ semana 11
    { id: "hechovisto", week: 11, b: { "11.2": "Participio irregular" }, d: [],
      clave: "Los de *-**en*** son los «hecho, visto, escrito» del alemán: pocos, de todos los días y de memoria. Los de *-**t*** son los «-ado, -ido», y salen solos." },
    { id: "genosemueve", week: 11, b: { "11.4": "Separables" }, d: [],
      clave: "No hace falta abrir nada. Hacé el participio del verbo corto, *kaufen* → ***ge**kauft*, y pegale la pieza adelante: *ein·**ge**kauft*. Igual, *an·**ge**rufen*." },
    { id: "golpedevoz", week: 11, b: { "11.5": "Sin ge-" }, d: [], pide: "¿El golpe de voz cae al principio, o más atrás?",
      g: [["MAchen: gemacht", "al principio: con *ge-*", "rg-con"], ["beSUchen: besucht", "más atrás: sin *ge-*", "rg-sin"]],
      clave: "Decí el verbo en voz alta: ***MA**chen*, ***EIN**kaufen*; pero *be**SU**chen*, *telefo**NIE**ren*. El *ge-* se apoya en ese primer golpe, y si no está, no va." },

    // ------------------------------------------------------------ semana 12
    { id: "auxiliar", week: 12, b: { "12.0": "¿haben o sein?" }, d: ["habensein"], pide: "¿Hice algo, o cambié de lugar o de estado?",
      g: [["habe, hat, haben", "hice algo", "el-que-hace"], ["bin, ist, sind", "me moví o cambié", "ir"]],
      clave: "En el castellano viejo también: «ya **son** idos», «ya **son** llegados». Se suman dos que no se mueven: *ich **bin** geblieben*, me quedé, y *ich **bin** gewesen*, estuve." },
    { id: "cuatroenuna", week: 12, b: { "12.3": "war" }, d: [], pide: "¿Es ahora, o ya pasó?",
      g: [["es ist, er hat", "es ahora", "hecho"], ["es war, er hatte", "ya pasó", "ayer"]],
      clave: "No elijas entre «era», «fue», «estaba» y «estuvo»: en alemán las cuatro son *war*. Y «tenía» y «tuvo», las dos, *hatte*." },
    { id: "conarticulo", week: 12, b: { "12.5": "Adónde y dónde" }, d: ["indienach"], pide: "¿El lugar lleva artículo, como *die Schweiz*, o va solo?",
      g: [["in die", "el lugar lleva *die*", "rg-con"], ["nach", "va solo: ciudad, país, a casa", "rg-sin"]],
      clave: "«**Los** Estados Unidos» y «**los** Países Bajos» llevan artículo en los dos idiomas: *in die USA, in die Niederlande*. Las que engañan son *die Schweiz* y *die Türkei*, que en castellano van solas." },
    { id: "alfabetico", week: 12, b: { "12.8": "Primero cuándo" }, d: [],
      clave: "Va por orden alfabético: primero el **c**uándo, después el **d**ónde. *Ich fahre | **morgen** | **nach Berlin***." },
    { id: "loslunes", week: 12, b: { "12.9": "jeden Tag" }, d: [], pide: "¿Todos los lunes, o un lunes?",
      g: [["montags", "todos: es costumbre", "cada-vez"], ["am Montag", "ese lunes", "un-hecho"]],
      clave: "Leé la **-s** como la de «todo**s** lo**s** día**s**»: *montag**s***, *abend**s***, *morgen**s***. Van con minúscula, porque ya no nombran el día: dicen cuándo." },

    // ------------------------------------------------------------ semana 13
    { id: "trespapeles", week: 13, b: { "13.0": "¿Qué es el dativo?" }, d: [], pide: "¿Quién da, qué da y a quién le llega?",
      g: [["der Mann", "el que da", "el-que-hace"], ["den Apfel", "lo que da", "lo-que-recibe"], ["dem Kind", "a quien le llega", "a-quien-le-llega"]],
      clave: "*Der Mann gibt dem Kind den Apfel*, o *Den Apfel gibt der Mann dem Kind*: es lo mismo. Quién hace qué lo dicen *de**r***, *de**n*** y *de**m***, no el lugar." },
    { id: "emeyerre", week: 13, b: { "13.1": "Los artículos en dativo" }, d: ["demder"], pide: "¿La palabra es *der* o *das*, o es *die*?",
      g: [["dem Mann, dem Kind", "es un *der* o un *das*", "masculino"], ["der Frau, der Lehrerin", "es un *die*", "femenino"]],
      clave: "Acá *der* engaña: en *ich helfe **der** Frau* es *die* disfrazada. La **r** es la de muje**r**; la **m** de *de**m***, la de **m**asculino, y *das* la comparte." },
    { id: "eneporduplicado", week: 13, b: { "13.2": "El plural en dativo" }, d: [],
      clave: "Con varios, la **n** va dos veces: *mit de**n** Kinder**n***, *mit de**n** Freunde**n***. Si oís una sola, falta la otra. Las de *-s* se salvan: *mit den Autos*." },
    { id: "meomellega", week: 13, b: { "13.3": "Pronombres en dativo" }, d: ["michmir"], pide: "¿Me ven, me llaman, me preguntan? ¿O me dan, me gusta, me ayudan?",
      g: [["mich, dich", "me ven, me llaman, me preguntan", "lo-que-recibe"], ["mir, dir", "me dan, me gusta, me ayudan", "a-quien-le-llega"]],
      clave: "El «me» castellano tapa la diferencia: «**me** ven» es *mi**ch***, «**me** dan» es *mi**r***. Es la **r** de *di**r***, de *ih**r*** y de *ich helfe de**r** Frau*." },
    { id: "ihnoihm", week: 13, b: {}, d: ["ihnihm"], pide: "¿Lo ves, lo buscás, le preguntás? ¿O le das, le gusta, lo ayudás?",
      g: [["ihn", "lo veo, lo busco, le pregunto", "lo-que-recibe"], ["ihm", "le doy, le gusta, lo ayudo", "a-quien-le-llega"]],
      clave: "La última letra es la del artículo: *ih**n*** lleva la **n** de *de**n***; *ih**m***, la **m** de *de**m***. Si sabés decir *ich sehe de**n** Mann*, ya sabés *ich sehe ih**n***." },
    { id: "listacorta", week: 13, b: { "13.4": "Verbos que piden dativo" }, d: ["verbocaso"], pide: "¿Lo veo, lo busco, le pregunto? ¿O le doy, le gusta, lo ayudo?",
      g: [["den Mann, den Lehrer", "lo veo, lo llamo, le pregunto", "lo-que-recibe"], ["dem Mann, dem Lehrer", "le doy, le contesto, lo ayudo", "a-quien-le-llega"]],
      clave: "Las cuatro que más engañan: *helfen* y *gratulieren* van con *de**m***, y nosotros decimos «**lo** ayudo, **lo** felicito»; *fragen* y *anrufen* van con *de**n***, y decimos «**le** pregunto, **le** hablo»." },
    { id: "cortolargo", week: 13, b: { "13.7": "Con pronombres" }, d: [], pide: "¿La cosa va dicha entera, o es un «lo», un «la»?",
      g: [["meiner Mutter ein Buch", "entera: primero la persona", "a-quien-le-llega"], ["es meiner Mutter, es ihr", "es «lo»: va primero", "lo-que-recibe"]],
      clave: "Lo corto va antes que lo largo. Y entre dos cortos, al revés que «**se lo** doy»: primero la cosa, *ich gebe **es ihm***." },
    { id: "coladelcolega", week: 13, b: { "13.8": "der Kollege" }, d: ["kollegekollegen"], pide: "¿Es el que hace, o está en cualquier otro papel?",
      g: [["der Kollege, der Herr", "el que hace, o el que es", "el-que-hace"], ["den Kollegen, dem Herrn", "cualquier otro papel", "lo-que-recibe"]],
      clave: "El diccionario da la forma del que hace; en cualquier otro papel lleva cola: *Kollege**n***, *Herr**n***. Ojo, que esa **-n** no cuenta gente: *ich frage **den** Kollege**n*** es uno solo." },

    // ------------------------------------------------------------ semana 14
    { id: "estaova", week: 14, b: { "14.0": "¿Dónde o adónde?" }, d: ["wowohin", "imins"], pide: "¿Ya está ahí, o va para ahí?",
      g: [["auf dem, im, am", "ya está ahí", "ya-esta-ahi"], ["auf den, ins, ans", "va para ahí", "p-a"]],
      clave: "La **m** es de in**m**óvil: *i**m** Café*, *a**m** Meer*, *auf de**m** Tisch*. Y «en la mesa» no te avisa: probá si contesta a «¿**a**dónde?»; si contesta, es *auf de**n** Tisch*." },
    { id: "encimacontraadentro", week: 14, b: { "14.1": "Las nueve preposiciones" }, d: [], pide: "¿Encima de algo, contra algo, o adentro?",
      g: [["auf", "encima, apoyado", "p-sobre"], ["an", "contra la pared, en el borde", "p-frente"], ["in", "adentro", "p-en"]],
      clave: "*An* es «arrimado»: *an der Wand*, contra la pared; *am Fenster*, junto a la ventana; *am Meer*, en el borde del mar. *Auf* tiene algo abajo que lo sostiene." },
    { id: "ponerestar", week: 14, b: { "14.3": "Poner y estar" }, d: ["legenliegen"], pide: "¿Alguien lo pone, o ya está ahí?",
      g: [["legen, legt, stellen, stellt", "alguien lo pone", "ponerlo"], ["liegen, liegt, stehen, steht", "ya está ahí", "ya-esta-ahi"]],
      clave: "*L**i**egen* y *s**i**tzen* llevan la **i** de «qu**i**eto»; *l**e**gen* y *s**e**tzen*, la **e** de «pon**e**r». Y *st**ehen*** es pariente de «e**st**ar»." },
    { id: "paradoacostado", week: 14, b: { "14.4": "¿Parado o acostado?" }, d: [], pide: "¿Está parado, o acostado?",
      g: [["stehen, stellen", "parado, sobre su base", "parado"], ["liegen, legen", "acostado", "acostado"]],
      clave: "Cuenta sobre qué se apoya, no la altura. Un plato es chato, pero en la mesa *steht*, porque está sobre su base. Un libro puede las dos cosas." },
    { id: "paraacaparaalla", week: 14, b: { "14.8": "hin y her" }, d: [], pide: "¿Viene para acá, o se va para allá?",
      g: [["her", "para acá, hacia mí", "hacia-mi"], ["hin", "para allá, lejos de mí", "lejos-de-mi"]],
      clave: "*H**er*** se parece a *hi**er***, acá: lo que va con *her* viene hacia donde estás. En la charla te ahorrás la elección: *rein*, *raus* y *runter* sirven para los dos lados." },

    // ------------------------------------------------------------ semana 15
    { id: "diccionario", week: 15, b: { "15.2": "Dativo y plural" }, d: ["neueneuen"], pide: "¿El artículo está como en el diccionario, y es una sola cosa?",
      g: [["neue, blaue", "artículo del diccionario, y una sola", "uno-solo"], ["neuen, blauen", "el artículo cambió, o son varias", "rg-otra"]],
      clave: "Una sola cosa y su *der, die, das* de siempre: **-e**. Si cambió (*de**n** Rock*, *de**m** Hemd*) o son varias, **-en**. La trampa es *mit **der** Jacke*: también cambió, porque la campera es *die*." },
    { id: "talleofavorece", week: 15, b: { "15.6": "En el negocio" }, d: [], pide: "¿Es mi talle, me queda lindo, o me gusta?",
      g: [["passt", "es mi talle, me entra", "igual-que"], ["steht", "me queda lindo", "como-esta-hoy"], ["gefällt", "me gusta", "querer"]],
      clave: "«Me queda bien» son dos cosas: que te entra, *passt mir*, y que te favorece, *steht mir*. Las tres llevan *mir*, igual que nuestro «me»." },

    // ------------------------------------------------------------ semana 16
    { id: "ganaoempata", week: 16, b: { "16.2": "Tan … como" }, d: ["alswie"], pide: "¿Uno gana, o digo si empatan?",
      g: [["als", "uno gana: más, menos, mejor", "mas-que"], ["wie", "tan… como, empaten o no", "igual-que"]],
      clave: "*Wie* ya lo conocés: es «cómo» (*Wie heißt du?*), y acá, «como»: *so groß **wie***. *Als* es el «que» de «más… **que**», y viene detrás de un *größer*, un *besser*, un *lieber*." },
    { id: "solooconlacosa", week: 16, b: { "16.5": "Delante del sustantivo" }, d: [], pide: "¿«El más…» va solo, o con la cosa al lado?",
      g: [["am größten", "solo, detrás del verbo", "el-mas-de-todos"], ["die größte Stadt", "con la cosa al lado", "como-es"]],
      clave: "*Am* y *der, die, das* no van nunca juntos, hay que elegir uno: *Berlin ist **am** größten* o *Berlin ist **die** größte Stadt*." },
    { id: "prefiero", week: 16, b: { "16.4": "Los irregulares" }, d: [], pide: "¿Te gusta, lo preferís, o es lo que más te gusta?",
      g: [["gern", "me gusta", "querer"], ["lieber", "lo prefiero", "mas-que"], ["am liebsten", "es lo que más me gusta", "el-mas-de-todos"]],
      clave: "El castellano cambia el verbo (me gusta, prefiero); el alemán deja el suyo y le agrega una palabra: *ich trinke **gern** Tee*, *ich trinke **lieber** Tee*." },
    { id: "frioquellega", week: 16, b: { "16.6": "¿Qué tiempo hace?" }, d: [], pide: "¿Hace frío, tengo frío, o soy frío?",
      g: [["es ist kalt", "hace frío", "como-esta-hoy"], ["mir ist kalt", "tengo frío: me llega", "a-quien-le-llega"], ["ich bin kalt", "soy frío con la gente", "ser"]],
      clave: "Ese frío te llega, como en «**me** da frío», «**me** da igual»: *mir*. *Ich bin kalt* se entiende, y ahí está el problema: decís que sos una persona fría." },

    // ------------------------------------------------------------ semana 17
    { id: "vasobrafalta", week: 17, b: { "17.3": "¿Reflexivo en castellano" }, d: [], pide: "¿El «me» castellano va igual, sobra o falta?",
      g: [["ich setze mich", "me siento: va igual", "rg-igual"], ["ich bleibe", "me quedo: acá sobra", "rg-sin"], ["ich ruhe mich aus", "descanso: acá falta", "rg-con"]] },
    { id: "melavo", week: 17, b: { "17.4": "Reflexivos en dativo", "23.8": "mir o mich" }, d: ["dichdir"], pide: "¿La acción cae sobre mí, o sobre otra cosa: las manos, un té?",
      g: [["ich wasche mich", "cae sobre mí, nada más", "a-si-mismo"], ["ich wasche mir die Hände", "cae sobre otra cosa, y es para mí", "a-quien-le-llega"]],
      clave: "«**Me** lavo» y «**me** lavo las manos» usan el mismo «me». En la segunda, lo lavado son las manos, y a mí me llega: *mi**r***. Con *er* y *sie* no hay que elegir: siempre *sich*." },
    { id: "diceelmedico", week: 17, b: { "17.5": "sollen" }, d: [], pide: "¿Te hace falta, o te lo dijo otro?",
      g: [["muss, musst", "hace falta, hay que", "tener que"], ["soll, sollst", "otro dice que lo haga", "una-orden"]],
      clave: "Poné «dice el médico» adelante. Si va bien, es *soll*: *ich **soll** viel trinken*, que tome mucha agua. Si sale de vos, es *muss*." },

    // ------------------------------------------------------------ semana 18
    { id: "porquepues", week: 18, b: { "18.2": "denn" }, d: ["weildenn"], pide: "¿El verbo se fue al final, o quedó en su lugar de siempre?",
      g: [["weil", "porque, y el verbo al final", "verbo-al-fondo"], ["denn", "porque, y nada se mueve", "verbo-donde-siempre"]],
      clave: "*Denn* es el «**pues**» de los libros: «me quedo, pues estoy enfermo». Va en el medio, no contesta a un *Warum?* y no mueve nada. *Weil* es el «porque» de todos los días." },
    { id: "dosesesunaese", week: 18, b: { "18.3": "dass" }, d: ["dassdas"], pide: "¿Trae lo que pienso, digo o sé, o señala una cosa?",
      g: [["dass", "trae lo que pienso, digo o sé", "sigue-una-oracion"], ["das", "señala una cosa: el, eso, el cual", "ese-que-sabemos"]],
      clave: "Dos oraciones, dos eses: *ich glaube, da**ss** er kommt*. Una cosa, una ese: *da**s** Buch*. Si en su lugar entra *diese**s*** o *welche**s***, va con una sola, como ellas." },
    { id: "unpedazolargo", week: 18, b: { "18.6": "La subordinada primero" }, d: [],
      clave: "Toda la parte de *wenn*, por larga que sea, es un solo pedazo: el primero. Y el verbo va en el segundo: *Wenn es regnet, | **bleibe** | ich zu Hause*." },
    { id: "perosino", week: 18, b: { "18.8": "aber o sondern" }, d: [], pide: "¿Es «pero», o es «sino»?",
      g: [["aber", "pero: valen las dos cosas", "pero"], ["sondern", "sino: no esto, lo otro", "lo-corrige"]],
      clave: "El castellano ya los separa: «no es lindo, **pero** es barato», valen las dos; «no es caro, **sino** barato», una tacha a la otra. Antes de *sondern* siempre hay un «no»." },

    // ------------------------------------------------------------ semana 19
    { id: "patronolugar", week: 19, b: { "19.1": "arbeiten als" }, d: [], pide: "¿Decís de qué trabajás, para quién o dónde?",
      g: [["als", "de qué: el oficio", "quien-es"], ["bei", "para quién: la empresa", "la-gente"], ["in", "dónde: el lugar", "donde-queda"]],
      clave: "«Trabajo **en** Siemens» no nombra un lugar sino un patrón: *bei Siemens*. «Trabajo **en** una oficina», sí: *in einem Büro*." },
    { id: "unavezyunasola", week: 19, b: { "19.2": "ein guter Job" }, d: ["neueneuer"], pide: "¿El de adelante ya muestra la **r** de *der* o la **s** de *das*?",
      g: [["neue", "ya la mostró el de adelante", "lo-confirma"], ["neuer, neues", "todavía no: la pone esta palabra", "rg-con"]],
      clave: "Esa letra sale una vez, y una sola: *de**r** neue Chef*, *ein neue**r** Chef*; *da**s** neue Büro*, *ein neue**s** Büro*. La **r** de *unser* no cuenta: ya es de la palabra." },

    // ------------------------------------------------------------ semana 20
    { id: "fudgo", week: 20, b: { "20.9": "¿Lista de acusativo" }, d: ["meinenmeinem"], pide: "¿Adelante hay *für, ohne, gegen, durch, um*, o es otra?",
      g: [["für meinen, für mich", "con für, ohne, gegen, durch, um", "p-para"], ["mit meinem, mit mir", "con mit, bei, zu, von, nach, aus, seit", "p-con"]],
      clave: "Aprendé solo la corta, que deletrea **FUDGO**: ***f**ür, **u**m, **d**urch, **g**egen, **o**hne*. Las otras siete llevan la **m** de ***m**it*: *mit meine**m** Bruder*. Que haya movimiento no cuenta: *zu meine**m** Arzt*." },
    { id: "enlode", week: 20, b: { "20.2": "aus, bei, mit" }, d: [], pide: "¿Con alguien, o en lo de alguien?",
      g: [["mit", "con: van juntos", "p-con"], ["bei", "en lo de: su casa, su oficina", "donde-queda"]],
      clave: "*Bei* es nuestro «**en lo de**»: *bei Ana*, en lo de Ana; *beim Arzt*, en lo del médico. «Vivo con mis viejos» suena a *mit*, pero la casa es de ellos: *bei meinen Eltern*." },
    { id: "elmapa", week: 20, b: { "20.3": "zum, zur" }, d: ["nachzu"], pide: "¿Ciudad, país o a casa? ¿O alguien, un lugar, o en casa?",
      g: [["nach", "a una ciudad, a un país, a casa", "una-ciudad"], ["zu, zum, zur", "a lo de alguien, a un lugar, en casa", "p-a"]],
      clave: "*Nach* es para lo que figura en el mapa sin artículo, *nach Chile*; *zu*, para lo que queda a la vuelta. Las dos de *Hause* se aprenden juntas: *nach Hause*, **a** casa; *zu Hause*, **en** casa." },
    { id: "zumozur", week: 20, b: {}, d: ["zumzur"], pide: "¿La palabra es *der* o *das*, o es *die*?",
      g: [["zum", "es un *der* o un *das*", "masculino"], ["zur", "es un *die*", "femenino"]],
      clave: "*Zu**m*** esconde el *de**m*** de *mit de**m** Bus*; *zu**r***, el *de**r*** de *mit de**r** U-Bahn*. La **m**, de **m**asculino, que *das* comparte; la **r**, de muje**r**. Mirá la palabra que sigue, no a la persona que va." },
    { id: "saleoviene", week: 20, b: { "20.4": "aus o von" }, d: ["ausvon"], pide: "¿Sale de adentro o es de ahí, o viene de alguien o de un punto?",
      g: [["aus", "de adentro, o de dónde es", "salir"], ["von", "de alguien, o desde un punto", "p-desde"]],
      clave: "Es el *aus* de *aussteigen*, bajarse: salís de adentro. De tu país también se sale, como de una casa: *ich komme **aus** Argentinien*. *Von* no tiene adentro: *von Oma*, *von der Arbeit*." },
    { id: "siguepaso", week: 20, b: { "20.5": "seit" }, d: ["seitvor"], pide: "¿Todavía sigue, o ya pasó?",
      g: [["seit", "desde hace: todavía sigue", "hasta-hoy"], ["vor", "hace: ya pasó", "hace"]],
      clave: "Las dos son «hace», pero una sola acepta «**desde** hace»: «vivo acá **desde** hace tres años», *seit*. «Llegué hace tres años», *vor*, que es «antes»: tres años antes de hoy." },

    // ------------------------------------------------------------ semana 21
    { id: "konntekannte", week: 21, b: { "21.0": "konnte" }, d: [], pide: "¿Podía, conocía, o sabía?",
      g: [["konnte", "podía, me salía", "poder"], ["kannte", "conocía", "conocer"], ["wusste", "sabía un dato", "saber"]],
      clave: "*K**o**nnte* tiene la **o** de *k**ö**nnen*, sin los puntos. *K**a**nnte*, con **a**, es de *kennen*: conocía." },
    { id: "dossies", week: 21, b: { "21.6": "wenn" }, d: ["alswenn"], pide: "¿Ya pasó, y fue una sola vez?",
      g: [["als", "ya pasó, y una sola vez", "un-hecho"], ["wenn", "cada vez, o todavía no pasó", "cada-vez"]],
      clave: "Tienen que ser dos «sí»: ya pasó **y** una sola vez. Con un «no» alcanza para *wenn*. La infancia dura años, pero es una sola: ***als** ich klein war*." },
    { id: "recien", week: 21, b: { "21.9": "schon, noch" }, d: [], pide: "¿Ya, todavía, recién o solamente?",
      g: [["schon", "ya", "ya-termino"], ["noch", "todavía", "todavia"], ["erst", "recién: más tarde, menos edad", "recien"], ["nur", "solamente, y nada más", "poco"]],
      clave: "Con una hora o una edad, *erst* es nuestro «**recién**»: «**recién** a las diez», *erst um zehn*; «tiene **recién** cinco años», *erst fünf*. «Recién llegué» es otra cosa: *gerade*." },

    // ------------------------------------------------------------ semana 22
    { id: "cabezaojos", week: 22, b: { "22.0": "Verbo + preposición + acusativo" }, d: ["anauf"], pide: "¿Me viene a la cabeza, o tengo los ojos puestos ahí?",
      g: [["denken an, sich erinnern an", "me viene a la cabeza", "p-frente"], ["warten auf, stolz auf", "tengo los ojos puestos ahí", "p-sobre"]],
      clave: "Con *an* van los de la cabeza: *denken* y *sich erinnern*. Con *auf*, lo que mirás: lo que va a llegar (*warten*, *sich freuen*) y a quien mirás con orgullo o con bronca (*stolz*, *sauer*)." },
    { id: "loqueviene", week: 22, b: { "22.2": "Sentimientos" }, d: [], pide: "¿Todavía no llegó, o ya lo tengo?",
      g: [["sich freuen auf", "lo espero con ganas", "mas-adelante"], ["sich freuen über", "ya pasó, o ya lo tengo", "ya-termino"]],
      clave: "Es el *auf* de *warten **auf***: lo que mirás venir. *Ich freue mich **auf** Samstag* se dice un jueves." },
    { id: "cosaopersona", week: 22, b: { "22.5": "Responder" }, d: [], pide: "¿Es una cosa, o es una persona?",
      g: [["worauf?, darauf", "una cosa: todo junto", "uno-solo"], ["auf wen?, auf ihn", "una persona: separado", "quien-es"]],
      clave: "Al preguntar, el castellano también las separa: «¿**qué** esperás?», *worauf?*; «¿**a quién** esperás?», *auf wen?* La **r** solo evita el choque de vocales: *wo·**r**·auf*, pero *wo·mit*." },
    { id: "elrelleno", week: 22, b: { "22.6": "darauf, dass" }, d: [],
      clave: "*Auf* necesita algo detrás, y una oración entera no le entra. *Da* le hace de relleno: *ich freue mich **da·r·auf**, dass du kommst*, «tengo ganas de **eso**: que vengas»." },

    // ------------------------------------------------------------ semana 23
    { id: "yaesopone", week: 23, b: { "23.0": "werden" }, d: [], pide: "¿Ya es así, o se está poniendo así?",
      g: [["es ist kalt", "ya es así: hace frío", "como-esta-hoy"], ["es wird kalt", "se está poniendo frío", "volverse"]],
      clave: "*Sie **ist** Ärztin*: ya se recibió. *Sie **wird** Ärztin*: todavía estudia. *Werden* es el camino; *sein*, la llegada." },
    { id: "zuonada", week: 23, b: { "23.3": "Infinitivo con zu" }, d: [], pide: "¿El primer verbo es de los pocos que van sin *zu*?",
      g: [["ich muss lesen", "sin *zu*: muss, kann, will, werde…", "rg-sin"], ["ich versuche zu lesen", "con *zu*: casi todos los demás", "rg-con"]],
      clave: "Aprendé los que van sin *zu*, que son pocos: *können* y los suyos, *werden*, *lassen*, *gehen*, *bleiben*, *sehen* y *hören*. Con casi todos los demás, *zu*." },
    { id: "paraparaque", week: 23, b: { "23.6": "damit" }, d: ["umdamit"], pide: "¿Las dos cosas las hace la misma persona?",
      g: [["um", "para: la misma persona", "la-misma-persona"], ["damit", "para que: otra persona", "otra-persona"]],
      clave: "El castellano ya lo separa: «para **leer**» es *um … zu lesen*; «para **que leas**», *damit du liest*. Donde aparece el «que», va *damit*." },

    // ------------------------------------------------------------ semana 24
    { id: "elquehaceoalque", week: 24, b: { "24.1": "den, die, das" }, d: ["relativo"], pide: "¿El «que» hace algo, o se lo hace otro?",
      g: [["der hier wohnt", "el «que» hace algo", "el-que-hace"], ["den ich kenne", "se lo hace otro: lo ve, lo compra", "lo-que-recibe"]],
      clave: "Buscá quién hace la segunda parte. Si ya hay un *ich*, un *wir*, una *Oma*, es *den*: «el hombre **al que** veo». Si no hay nadie más, es él: *der*, «el hombre **que** me ve»." },
    { id: "aelyal", week: 24, b: { "24.4": "Con preposición" }, d: ["imindem"], pide: "¿Es «en el» y nada más, o es «en **ese**», «en el **que**»?",
      g: [["im, am", "«en el», sin señalar nada", "p-en"], ["in dem, an dem", "«en ese», o «en el que»", "ese-que-sabemos"]],
      clave: "Con «al» hacemos lo mismo: «voy **al** médico», pero «se lo doy **a él**», separado, porque ese «él» es alguien. Cuando *dem* quiere decir «ese» o «que», no se deja tragar." },
    { id: "ideasinnombre", week: 24, b: { "24.6": "was", "50.2": "Lo cual" }, d: ["wasdas"], pide: "¿Retoma una idea sin nombre, o una cosa con nombre?",
      g: [["was", "lo que, lo cual: no tiene nombre", "todo-entero"], ["das", "que: una cosa, como *das Buch*", "ese-que-sabemos"]],
      clave: "*Alles*, *nichts*, *das Beste* y una oración entera no nombran ninguna cosa: *was*. *Das Thema* sí: *das*. Casi siempre te avisa el «lo»: «todo **lo** que», «**lo** mejor que», «**lo** cual»." },

    // ------------------------------------------------------------ semana 25
    { id: "wurdewuerde", week: 25, b: { "25.0": "würde", "27.3": "En pasado" }, d: ["wurdewuerde"], pide: "¿Pasó, o lo imagino, lo deseo, lo pido?",
      g: [["wurde, wurden", "pasó", "ayer"], ["würde, würden", "lo imagino, lo deseo o lo pido", "sueno"]],
      clave: "*W**u**rde* cuenta algo que pasó: *es wurde kalt*, se puso frío. Los puntos de *w**ü**rde* son lo que uno se imagina, como en «viaja**ría**»: *ich würde reisen*." },
    { id: "lospuntos", week: 25, b: { "25.2": "könnte" }, d: [], letra: "koennte", pide: "¿Es así, pasó de verdad, o me lo imagino?",
      g: [["kann, ist, hat", "es así", "hecho"], ["konnte, war, hatte", "pasó de verdad", "ayer"], ["könnte, wäre, hätte", "me lo imagino, no es así", "sueno"]],
      clave: "Los puntos son lo que uno se imagina: *konnte*, pudo; *k**ö**nnte*, podría. *War*, era; *w**ä**re*, sería. *Hatte*, tenía; *h**ä**tte*, tendría." },
    { id: "situviera", week: 25, b: { "25.3": "Wenn ich reich wäre" }, d: [], pide: "¿Puede ser, o me lo imagino?",
      g: [["wenn ich Zeit habe", "si tengo: puede ser", "si-pasa"], ["wenn ich Zeit hätte", "si tuviera: no lo tengo", "sueno"]],
      clave: "«Si **tuviera**, **leería**»: el castellano usa dos formas y el alemán la misma, porque las dos partes son imaginadas: *wenn ich Zeit **hätte**, **würde** ich lesen*." },
    { id: "ojala", week: 25, b: { "25.4": "Deseos", "30.4": "Lamentos" }, d: [], pide: "¿Todavía puede pasar, o ya sé que no?",
      g: [["hoffentlich", "ojalá pase: puede ser", "espera"], ["ich wünschte, wenn … doch", "ojalá fuera: no es así", "sueno"]],
      clave: "El castellano lo marca en el verbo: «ojalá **llueva**», puede ser, *hoffentlich regnet es*; «ojalá **tuviera** tiempo», no lo tengo, *wenn ich doch Zeit hätte!*" },
    { id: "porlasdudas", week: 25, b: { "25.5": "falls" }, d: [], pide: "¿«Si» o «cuando», o solo «por las dudas»?",
      g: [["wenn", "si, o cuando: sirve para las dos", "si-pasa"], ["falls", "por las dudas, por si acaso", "condicion"]],
      clave: "*Falls* viene de *Fall*, «caso»: «en **caso** de que». Si es seguro que va a pasar, no sirve: «cuando llegue» es *wenn ich ankomme*." },

    // ------------------------------------------------------------ semana 26
    { id: "esesenpareja", week: 26, b: { "26.0": "des y der" }, d: ["desdem"], pide: "¿La palabra que sigue ganó una **-s**?",
      g: [["des, meines, eines", "casi siempre con *-s* en la que sigue", "su-dueno"], ["dem, meinem, einem", "la que sigue no suma *-s*", "a-quien-le-llega"]],
      clave: "Las **s** van en pareja: *de**s** Film**s***, *meine**s** Bruder**s***. Si la segunda no está, la primera tampoco: *nach de**m** Film*. Los únicos solteros son los de *-n*: *de**s** Kollege**n***." },
    { id: "onoocaso", week: 26, b: { "26.6": "ob: preguntas" }, d: ["wennob"], pide: "¿Es una condición, un «cuando», o una duda entre sí y no?",
      g: [["wenn", "si pasa eso, o cuando pasa", "si-pasa"], ["ob", "si pasa o no pasa: una duda", "si-o-no"]],
      clave: "Donde entra «**en caso de que**» o «**cuando**», es *wenn*. Donde entra «**o no**», es *ob*, y casi siempre viene detrás de no saber o de preguntar: *ich weiß nicht, ob…*" },
    { id: "cuyo", week: 26, b: { "26.8": "dessen y deren" }, d: ["dessenderen"], pide: "¿El dueño es *der* o *das*, o es *die*, o son varios?",
      g: [["dessen", "el dueño es un *der* o un *das*", "masculino"], ["deren", "el dueño es un *die*, o son varios", "femenino"]],
      clave: "Es «cuyo» dado vuelta: el castellano mira lo que se tiene; el alemán, **de quién** es. La **s** de *de**ss**en* es la de *de**s***; la **r** de *de**r**en*, la de *de**r***." },

    // ------------------------------------------------------------ semana 27
    { id: "lohaceoselohacen", week: 27, b: { "27.0": "werden + participio" }, d: ["futuropasiva"], pide: "¿Lo va a hacer, o se lo hacen?",
      g: [["putzen, anrufen", "lo va a hacer", "el-que-hace"], ["geputzt, angerufen", "se lo hacen", "se-lo-hacen"]],
      clave: "Probá con «ser» y un «-ado»: «las ventanas **son limpiadas**» dice lo que querés, *geputzt*. «Nosotros **somos limpiados**», no: *putzen*." },
    { id: "alguienoalgo", week: 27, b: { "27.5": "¿A través de qué?" }, d: [], pide: "¿Lo hizo alguien, o pasó por algo?",
      g: [["von", "alguien que actúa", "el-que-hace"], ["durch", "una causa o un medio", "p-por"]],
      clave: "*Durch* ya era «a través de», *durch den Park*: el efecto llega **a través** del viento, del humo, de una ley. Y ninguno de estos «por» es *für*." },
    { id: "loencargo", week: 27, b: { "27.8": "lassen" }, d: [], pide: "¿Lo hago yo, lo encargo, o dejo que otro lo haga?",
      g: [["ich repariere das Auto", "lo arreglo yo", "el-que-hace"], ["ich lasse das Auto reparieren", "lo mando a arreglar", "hace-hacer"], ["ich lasse dich fahren", "te dejo manejar", "deja-hacer"]] },

    // ------------------------------------------------------------ semana 28
    { id: "habia", week: 28, b: { "28.0": "hatte / war" }, d: [], pide: "¿Ya había pasado cuando pasó lo otro?",
      g: [["hatte gegessen", "ya había pasado antes", "ya-antes"], ["aß, ging", "es lo que voy contando", "un-hecho"]],
      clave: "Es nuestro «**había**», pero son dos: «había comido», *ich **hatte** gegessen*; «había llegado», *ich **war** angekommen*. Donde antes iba *ist*, ahora *war*." },
    { id: "despuesdeque", week: 28, b: { "28.3": "bevor", "38.4": "Cuándo" }, d: ["nachnachdem"], pide: "¿Sigue una cosa sola, o una oración con su verbo?",
      g: [["nach, vor", "una cosa sola", "sigue-una-cosa"], ["nachdem, bevor", "una oración con su verbo", "sigue-una-oracion"]],
      clave: "Lo avisa el «que»: «después **de** la comida», *nach dem Essen*; «después **de que** comí», *nachdem ich gegessen hatte*. «Después de comer» tiene que elegir una de las dos." },

    // ------------------------------------------------------------ semana 29
    { id: "unalasdosninguna", week: 29, b: { "29.2": "sowohl" }, d: [], pide: "¿Una de las dos, las dos, o ninguna?",
      g: [["entweder … oder", "una de las dos", "o-uno-u-otro"], ["sowohl … als auch", "las dos", "y-ademas"], ["weder … noch", "ninguna", "cero"]],
      clave: "*Weder … noch* ya trae el «no» adentro: con *nicht* o *kein* negarías dos veces. Y en *als **auch*** está *auch*, «también»: por eso suma." },

    // ------------------------------------------------------------ semana 30
    { id: "habiahubiera", week: 30, b: { "30.0": "La forma" }, d: ["hattehaette"], pide: "¿Pasó de verdad, o me lo imagino?",
      g: [["hatte, hatten", "pasó de verdad", "ayer"], ["hätte, hätten", "no pasó: me lo imagino", "sueno"]],
      clave: "El castellano cambia la palabra; el alemán, solo los puntos. «**Había**» y «**tenía**» son *h**a**tte*; «**hubiera**», «**habría**» y «**tuviera**», *h**ä**tte*." },
    { id: "elhuecodeob", week: 30, b: { "30.7": "als + verbo" }, d: [], pide: "¿Está el *ob*, o no está?",
      g: [["als ob er müde wäre", "con *ob*: el verbo, al fondo", "verbo-al-fondo"], ["als wäre er müde", "sin *ob*: el verbo tapa el hueco", "verbo-y-despues-la-persona"]],
      clave: "El verbo ocupa el asiento de *ob*: *als **ob** er müde wäre*, *als **wäre** er müde*. Detrás de *als* siempre va uno de los dos." },

    // ------------------------------------------------------------ semana 31
    { id: "conosinge", week: 31, b: { "31.4": "¿worden o geworden?" }, d: ["wordengeworden"], pide: "¿Alguien le hizo algo, o se volvió algo?",
      g: [["worden", "alguien se lo hizo", "se-lo-hacen"], ["geworden", "se volvió, se puso, llegó a ser", "volverse"]],
      clave: "*Worden* va detrás de un «-ado» y anda pelado: *bezahlt **worden***, pagado. Si está solo, con un *kalt*, un *teurer* o un *Arzt*, se pone el *ge-*: *kalt **ge**worden*." },
    { id: "istesesta", week: 31, b: { "31.6": "¿Proceso o estado?" }, d: ["wirdist"], pide: "¿Alguien lo hace, o ya quedó así?",
      g: [["die Tür wird geschlossen", "alguien lo hace", "se-lo-hacen"], ["die Tür ist geschlossen", "ya quedó así", "quedo-asi"]],
      clave: "Acá *ist* no es «es», es «**está**»: *die Tür **ist** geschlossen*, la puerta está cerrada. «Es cerrada», «se cierra» y «la cierran» van con *wird*." },

    // ------------------------------------------------------------ semana 32
    { id: "verbodeadorno", week: 32, b: { "32.0": "Un sustantivo" }, d: [],
      clave: "En «**tomar** una decisión» tampoco tomás nada: el verbo está de adorno. El alemán eligió otros: la decisión se **encuentra**, *treffen*, como a un amigo; la pregunta se **pone**, *stellen*, como una botella." },
    { id: "loponenovienesolo", week: 32, b: { "32.3": "Con kommen" }, d: [], pide: "¿Alguien lo hace, o pasa sin que se diga quién?",
      g: [["bringen, stellen", "alguien lo hace", "el-que-hace"], ["kommen, stehen", "pasa, o está, y no se dice quién", "se-lo-hacen"]],
      clave: "Son los de siempre: alguien **trae** el tema, *zur Sprache bringen*, o el tema **viene** solo, *zur Sprache kommen*. Y *stellen* y *stehen* siguen siendo poner y estar." },

    // ------------------------------------------------------------ semana 33
    { id: "hirviendococido", week: 33, b: { "33.4": "¿I o II?" }, d: [], pide: "¿Lo está haciendo, o ya está hecho?",
      g: [["kochend, lachend", "lo está haciendo", "ahora-mismo"], ["gekocht, gekauft", "ya está hecho", "quedo-asi"]],
      clave: "*-**End*** suena a «-i**end**o» y, pegado a una cosa, dice lo mismo: *koch**end**es Wasser*, agua hirvi**end**o. El *ge-* es nuestro «-ado, -ido»: *ein **ge**kochtes Ei*, un huevo coc**ido**." },
    { id: "atrapante", week: 33, b: { "33.6": "El participio que dice cómo" }, d: [], pide: "¿La cosa lo provoca, o lo siento yo?",
      g: [["spannend, überraschend", "la cosa lo provoca", "como-es"], ["gespannt, überrascht", "lo siento yo", "como-esta-hoy"]],
      clave: "Es «sorprend**ente**» y «sorprend**ido**»: *überrasch**end*** es la noticia; *überrasch**t*** estás vos." },

    // ------------------------------------------------------------ semana 34
    { id: "aunqueigual", week: 34, b: { "34.1": "trotzdem" }, d: ["obwohltrotzdem"], pide: "¿Es «aunque», o es «igual, aun así»?",
      g: [["obwohl", "aunque: va con el obstáculo", "aunque"], ["trotzdem", "igual, aun así: va con lo que pasa", "pero"]],
      clave: "*Obwohl* se pega a la lluvia y *trotzdem*, al paseo: ***obwohl** es regnet*, ***trotzdem** gehen wir*. El verbo lo confirma: al fondo con *obwohl*, enseguida con *trotzdem*." },
    { id: "apesarde", week: 34, b: { "34.2": "Una idea" }, d: ["trotzobwohl"], pide: "¿Sigue una cosa sola, o una oración con su verbo?",
      g: [["trotz", "una cosa sola: a pesar de", "sigue-una-cosa"], ["obwohl", "una oración con su verbo: aunque", "sigue-una-oracion"]],
      clave: "«A pesar **de la lluvia**» no tiene verbo: *trotz des Regens*. «Aunque **llueve**», sí: *obwohl es regnet*. El verbo que viene después, el de la otra mitad, no cuenta." },
    { id: "probaconich", week: 34, b: { "34.6": "Tres casilleros" }, d: [], pide: "¿Dónde quedó el verbo?",
      g: [["denn ich bin krank", "donde siempre", "verbo-donde-siempre"], ["weil ich krank bin", "al fondo", "verbo-al-fondo"], ["deshalb bin ich hier", "enseguida, y la persona atrás", "verbo-y-despues-la-persona"]],
      clave: "Aprendé cada conector con un *ich bin* pegado y no con su nombre: *denn **ich bin***, *weil **ich** … **bin***, *deshalb **bin ich***. El oído después elige solo." },
    { id: "leyendo", week: 34, b: { "34.8": "indem" }, d: [], pide: "¿Haciéndolo, sin hacerlo, o en vez de hacerlo?",
      g: [["indem man liest", "leyendo: así se logra", "como-lo-hace"], ["ohne zu lesen", "sin leer", "rg-sin"], ["statt zu lesen", "en vez de leer", "rg-otra"]] },

    // ------------------------------------------------------------ semana 35
    { id: "lodijootro", week: 35, b: { "35.0": "Formar el Konjunktiv I" }, d: [], letra: "koenne", pide: "¿Lo afirmo yo, o lo dijo otro?",
      g: [["er hat, er ist, er kann", "lo afirmo yo", "hecho"], ["er habe, er sei, er könne", "lo dijo otro", "cita"]],
      clave: "La **-e** del final está en boca de otro: *er hab**e***, *er komm**e***, *er könn**e***. Es el modo del diario, que repite y no se hace cargo. *Er sei krank*: está enfermo, **según él**." },
    { id: "elrepuesto", week: 35, b: { "35.2": "Cuando el Konjunktiv I no se nota" }, d: [], pide: "¿Se nota que es una cita?",
      g: [["er habe", "se nota: no es *er hat*", "cita"], ["sie hätten", "no se notaba: va el repuesto", "rg-otra"]],
      clave: "*Sie haben* es igual en los dos modos, y nadie se daría cuenta de que citás. Por eso, y solo por eso, los vecinos dicen que *sie **hätten** nichts gehört*: no oyeron nada." },
    { id: "lafraseoriginal", week: 35, b: { "35.3": "Un solo pasado" }, d: ["habesei"], pide: "¿Sin citar, diría *er hat* o *er ist*?",
      g: [["habe", "sale de *er hat*", "su-dueno"], ["sei", "sale de *er ist*", "ser"]],
      clave: "Volvé a la boca del que habló: «*Ich **habe** nichts gesehen*», *er **habe***; «*Ich **bin** geflohen*», *er **sei***. El que cita no elige: respeta lo que ya había." },
    { id: "datoopedido", week: 35, b: { "35.4": "Futuro, pedidos" }, d: [], pide: "¿Contó algo, o pidió algo?",
      g: [["er sagte, er warte", "contó algo", "decir"], ["er sagte, ich solle warten", "pidió algo", "una-orden"]],
      clave: "El castellano lo dice con una letra: «dijo que **esperaba**» es un dato, *er warte*; «me dijo que **esperara**» es un pedido, *ich **solle** warten*." },

    // ------------------------------------------------------------ semana 36
    { id: "elparentesis", week: 36, b: { "36.1": "Cómo leerlo" }, d: [],
      clave: "Leelo como un paréntesis: *die (gestern von ihm geschriebene) Mail*. Saltá de *die* a *Mail*, y después volvé por el medio de atrás para adelante: «escrito | por él | ayer»." },

    // ------------------------------------------------------------ semana 37
    { id: "ordenosospecha", week: 37, b: { "37.0": "Dos vidas" }, d: [], pide: "¿Tiene que hacerlo, o yo lo supongo?",
      g: [["er muss arbeiten", "tiene que: es una obligación", "tener que"], ["er muss krank sein", "debe de: lo supongo yo", "duda"]],
      clave: "Leelo como una orden. «Está obligado a trabajar» tiene sentido; «está obligado a estar enfermo», no: entonces es una sospecha." },
    { id: "elpasadoalfinal", week: 37, b: { "37.6": "En el pasado" }, d: [], pide: "¿Tuvo que hacerlo, o supongo que lo hizo?",
      g: [["er musste arbeiten", "tuvo que trabajar", "tener que"], ["er muss gearbeitet haben", "debe de haber trabajado", "duda"]],
      clave: "El castellano hace lo mismo: cuando suponés, el pasado va al final, «debe de **haber trabajado**», *muss **gearbeitet haben***. Si el que pasa al pasado es *muss*, fue una obligación." },
    { id: "quienlodice", week: 37, b: { "37.4": "will" }, d: ["sollwill"], pide: "¿Lo dicen los demás, o lo dice él de sí mismo?",
      g: [["soll", "lo dicen los demás", "la-gente"], ["will", "lo dice él, y yo dudo", "a-si-mismo"]],
      clave: "Son los de siempre. *Soll* ya era la voz de otro: *ich **soll** mehr schlafen*, dice el médico. Y *will* es «quiere»: él **quiere** que le creas." },

    // ------------------------------------------------------------ semana 38
    { id: "rapidamente", week: 38, b: { "38.3": "El adverbio" }, d: ["schnellschnelle"], pide: "¿Dice cómo se hace, o describe a la cosa que sigue?",
      g: [["schnell", "cómo se hace, o detrás de *ist*", "como-lo-hace"], ["schnelle, schneller", "describe a la cosa que sigue", "como-es"]],
      clave: "Donde el castellano pone «rápida**mente**», el alemán no pone nada: *die Preise steigen schnell*. Y en *eine **schnell** wachsende Stadt* tampoco: lo rápido no es la ciudad, es cómo crece." },

    // ------------------------------------------------------------ semana 39
    { id: "elgolpecorta", week: 39, b: { "39.8": "Separable o no" }, d: [], pide: "¿El golpe de voz cae adelante, o atrás?",
      g: [["UMfahren: ich fahre ihn um", "adelante: se corta", "una-parte"], ["umFAHren: ich umfahre ihn", "atrás: queda entero", "todo-entero"]],
      clave: "Conviene acertar: *ich **fahre** ihn **um*** es «lo atropello»; *ich um**fahre** ihn*, «lo esquivo»." },

    // ------------------------------------------------------------ semana 40
    { id: "sedejaolomando", week: 40, b: { "40.1": "sich lassen" }, d: [], pide: "¿Se puede, o lo mando a hacer?",
      g: [["das lässt sich reparieren", "se puede arreglar", "poder"], ["ich lasse es reparieren", "lo mando a arreglar", "hace-hacer"]],
      clave: "Con *sich*, la cosa «**se deja**»: *die Tür lässt sich öffnen*, se deja abrir, se puede abrir. Sin *sich*, hay alguien que encarga." },
    { id: "esdeesperar", week: 40, b: { "40.4": "es gilt zu", "49.4": "haben + zu" }, d: ["istzuhatzu"], pide: "¿No se dice quién lo hace, o ahí está el que tiene que hacerlo?",
      g: [["ist … zu, sind … zu", "se puede o se debe: no dice quién", "se-lo-hacen"], ["hat … zu, haben … zu", "lo tiene que hacer el que nombro", "tener que"]],
      clave: "*Es ist zu erwarten* es nuestro «**es de** esperar»: nadie dice quién espera. *Der Autor hat … zu nennen* es «el autor **ha de** nombrar»: ahí está el que lo hace." },
    { id: "uno", week: 40, b: { "40.5": "man" }, d: [],
      clave: "*Man* va siempre en singular, aunque pienses en muchos: «acá habl**an** alemán» es *hier sprich**t** man Deutsch*. Con minúscula y una sola **n**; *Mann*, con dos, es el hombre." },

    // ------------------------------------------------------------ semana 41
    { id: "abrirlapalabra", week: 41, b: { "41.1": "Causa" }, d: [], pide: "¿Es el motivo, lo que siguió, o lo que tengo delante?",
      g: [["aufgrund", "debido a: el motivo", "porque"], ["infolge", "a raíz de: lo que siguió", "entonces"], ["angesichts", "ante: con eso enfrente", "p-frente"]],
      clave: "Se entienden abriéndolas: *auf·**grund*** trae el motivo, *Grund*; *in·**folge***, lo que sigue, *folgen*; *an·**gesicht**·s*, la cara, *Gesicht*: «**de cara a** la crisis»." },
    { id: "diosmediante", week: 41, b: { "41.5": "Fuentes" }, d: [],
      clave: "*Zufolge* va detrás, como el «mediante» de «Dios **mediante**»: *dem Bericht **zufolge***. *Laut* va adelante, como nuestro «según»: ***laut** Bericht*." },

    // ------------------------------------------------------------ semana 42
    { id: "sumaofrena", week: 42, b: { "42.5": "außerdem" }, d: [], pide: "¿Suma otro argumento, o va contra lo anterior?",
      g: [["außerdem, zudem", "además: suma", "y-ademas"], ["trotzdem, dennoch", "aun así: va en contra", "pero"]],
      clave: "En estas palabras *dem* es «eso», y adelante está la respuesta: *zu·dem*, sumado **a** eso; *außer·dem*, **aparte de** eso; *trotz·dem*, **a pesar de** eso." },

    // ------------------------------------------------------------ semana 43
    { id: "reproche", week: 43, b: { "43.8": "¿Reproche" }, d: [], pide: "¿No lo hizo, lo hizo obligado, o supongo que lo hizo?",
      g: [["er hätte kommen müssen", "tendría que haber venido: no vino", "sueno"], ["er musste kommen", "tuvo que venir: vino", "tener que"], ["er muss gekommen sein", "debe de haber venido: supongo", "duda"]],
      clave: "Los puntos de *h**ä**tte* siguen siendo lo que no fue. Y donde nosotros decimos «tendría que **haber venido**», el alemán deja los dos verbos sin tocar: *kommen müssen*." },
    { id: "yaestagastado", week: 43, b: { "43.6": "es sei denn" }, d: [],
      clave: "«A menos que **llueva**»: el castellano pone el modo raro en la lluvia. El alemán ya lo gastó en *sei*, y la lluvia va como todos los días: *es **sei** denn, es **regnet***." },

    // ------------------------------------------------------------ semana 44
    { id: "cualquieraque", week: 44, b: { "44.8": "Wer …" }, d: [], pide: "¿«El que» es cualquiera, o uno que ya nombré?",
      g: [["Wer zuletzt lacht, …", "cualquiera que…", "uno-cualquiera"], ["der Mann, der lacht", "ese que ya nombré", "ese-que-sabemos"]],
      clave: "Este *wer* es el «**quien**» de los refranes: «**quien** mal anda, mal acaba». No viene detrás de nadie: arranca la frase." },

    // ------------------------------------------------------------ semana 45
    { id: "detener", week: 45, b: { "45.4": "Solicitar con cortesía" }, d: [],
      clave: "*Sollten Sie Fragen haben, …* es el «**de tener** alguna duda, …» de nuestras cartas: un «si» que no se nombra. No es «debería»." },

    // ------------------------------------------------------------ semana 46
    { id: "yavaasalir", week: 46, b: { "46.4": "wohl y schon" }, d: [], pide: "¿Lo suponés, o tranquilizás al otro?",
      g: [["er ist wohl krank", "debe de estar: lo supongo", "duda"], ["das wird schon klappen", "ya va a salir: tranquilo", "lo-confirma"]],
      clave: "Nuestro «ya» hace lo mismo: en «**ya** va a salir» no habla del reloj, habla de no preocuparse. *Das wird **schon** klappen*, tampoco." },
    { id: "nomas", week: 46, b: { "46.6": "bloß, nur" }, d: [], pide: "¿Le das permiso, o le advertís?",
      g: [["Iss ruhig!", "comé nomás", "con-permiso"], ["Iss das bloß nicht!", "ni se te ocurra comerlo", "prohibido"]] },

    // ------------------------------------------------------------ semana 47
    { id: "todoounaparte", week: 47, b: { "47.4": "Negar una sola parte" }, d: [], pide: "¿Decís que no a todo, o a una sola parte?",
      g: [["Ich fahre morgen nicht", "a todo: no viajo", "cero"], ["Ich fahre nicht morgen", "a una parte: viajo, pero otro día", "lo-corrige"]],
      clave: "*Nicht* apunta a lo que tiene enseguida a la derecha. Pegado a *morgen*, niega el día. Si querés negar todo, mandalo lo más al fondo que puedas." },

    // ------------------------------------------------------------ semana 48
    { id: "apoyaocuelga", week: 48, b: { "48.1": "Adjetivos con von" }, d: ["aufvon"], pide: "¿Se apoya o cae sobre algo, o viene o cuelga de algo?",
      g: [["stolz auf, darauf", "se apoya o cae sobre algo", "p-sobre"], ["abhängig von, davon", "viene o cuelga de algo", "p-desde"]],
      clave: "*Ab**häng**ig* trae *hängen*, colgar: se cuelga **de**, *von*. Y si algo te convenció o te decepcionó, ese *von* es el «por» de *gebaut **von***. La bronca, los celos y el orgullo caen **sobre** alguien: *auf*." },

    // ------------------------------------------------------------ semana 49
    { id: "queesdequetrata", week: 49, b: { "49.1": "Es handelt sich um" }, d: [], pide: "¿Decís qué es, o de qué habla?",
      g: [["es handelt sich um", "qué es: un ensayo, una carta", "quien-es"], ["der Text handelt von", "de qué habla: el tema", "decir"]],
      clave: "«**Se** trata de un ensayo» y «trata de la guerra»: en castellano la diferencia es ese «**se**», y en alemán también: *es handelt **sich** um*, *der Text handelt von*." },

    // ------------------------------------------------------------ semana 50
    { id: "esque", week: 50, b: { "50.4": "Reformular" }, d: [],
      clave: "*Nämlich* es nuestro «**es que**», corrido para adentro: «**es que** estoy enfermo», *ich bin **nämlich** krank*. Y como «es que», explica sin que nadie haya preguntado." },

    // ------------------------------------------------------------ semana 51
    { id: "lahoraocho", week: 51, b: { "51.1": "Gramática del sur" }, d: [],
      clave: "La hora número ocho va de las 7 a las 8 y se va llenando: *viertel acht*, un cuarto, 7:15; *halb acht*, la mitad, 7:30; *dreiviertel acht*, tres cuartos, 7:45." },
    { id: "falsosamigos", week: 51, b: { "51.6": "Falsos amigos" }, d: ["firmaunterschrift"], pide: "¿Buscás lo que la palabra significa, o lo que parece?",
      g: [["Firma, Rente, Termin", "parece una nuestra, y es otra cosa", "rg-otra"], ["Unterschrift, Einkommen", "no se parece, y es la traducción", "rg-igual"]],
      clave: "Las buenas se entienden abriéndolas: *Unter·schrift*, lo escrito **abajo**, es la firma; *Ein·kommen*, lo que **entra**, es el ingreso." },

    // ------------------------------------------------------------ semana 52
    { id: "citaroimaginar", week: 52, b: { "52.1": "Konjunktiv I y II" }, d: [], pide: "¿Lo dijo otro, o me lo imagino?",
      g: [["er sei, er habe", "lo dijo otro", "cita"], ["er wäre, er hätte", "me lo imagino", "sueno"]],
      clave: "Se cruzan en un solo lugar, el plural: *sie **hätten*** detrás de un «dicen que» sigue siendo una cita, porque *sie haben* no se notaría." }
  ];
})(typeof window !== "undefined" ? window : globalThis);
