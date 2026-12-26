/* La escucha de la semana (docs/js/escucha.js), sobre los textos de dictogloss_data.js.
 * cambios: [lo que se oye, lo que está escrito, qué cambia]; piezas: [lo que dice, [parecida, por qué no], [parecida, por qué no]].
 * Lo controla tools/lib/test_escucha.js. */
(function (root) {
  "use strict";
  root.ESCUCHA_DATA = {
    2: {
      cambios: [
        ["Lehrerin", "Studentin", "Clara da clase: es *Lehrerin*. *Studentin* es «estudiante»."],
        ["Österreich", "Italien", "Clara es de Austria, *Österreich*. *Italien* es Italia."],
        ["schön", "groß", "Dice que la ciudad es muy linda, *schön*. *Groß* es «grande»."],
        ["Mexiko", "Marokko", "Diego es de México, *Mexiko*. *Marokko* es Marruecos."],
        ["Schweiz", "Türkei", "Anna y Paul vienen de Suiza, la *Schweiz*. *Türkei* es Turquía."],
        ["müde", "froh", "Hoy están cansados, *müde*. *Froh* es «contentos»."]
      ],
      piezas: [
        ["ich wohne", ["ich wohnte", "*Wohnte* es «vivía». Clara habla de ahora: *wohne*."], ["sie wohnt", "*Sie wohnt* es «ella vive». Clara habla de sí misma: *ich wohne*."]],
        ["Er ist ein Freund", ["Er ist mein Freund", "*Mein* es «mi»: «es mi amigo». Dice *ein*, «un amigo»."], ["Er ist kein Freund", "*Kein* daría vuelta la frase: «no es un amigo»."]],
        ["Sie kommen", ["Sie kommt", "*Sie kommt* es «ella viene». Son dos: *sie kommen*."], ["Sie kamen", "*Kamen* es «vinieron». Cuenta de dónde son: *kommen*."]],
        ["sind wir", ["sind sie", "*Sind sie* es «están ellos». Acá es «estamos»: *sind wir*."], ["seid ihr", "*Seid ihr* es «están ustedes». Clara se incluye: *wir*."]],
        ["aus der Schweiz", ["in der Schweiz", "*In der Schweiz* es «en Suiza». Acá es de dónde vienen: *aus*."], ["in die Schweiz", "*In die Schweiz* es «a Suiza», para allá. Ellos vienen de allá: *aus*."]],
        ["Woher kommst du", ["Wohin kommst du", "*Wohin* pregunta adónde. Para preguntar de dónde es *woher*."], ["Woher kommt ihr", "*Kommt ihr* le habla a varios. La pregunta es a uno: *kommst du*."]]
      ]
    },
    3: {
      cambios: [
        ["Stuhl", "Stift", "Hay una silla, *Stuhl*. *Stift* es un lápiz o una lapicera."],
        ["groß", "neu", "Dice que no es grande, *groß*. *Neu* es «nuevo»."],
        ["Tisch", "Schrank", "Hay una mesa, *Tisch*. *Schrank* es «placard, armario»."],
        ["Lampe", "Uhr", "Lo nuevo es la lámpara, *Lampe*. *Uhr* es «reloj»."],
        ["Bücher", "Fotos", "Lo viejo son los libros, *Bücher*. *Fotos* son «fotos»."],
        ["Tasche", "Jacke", "Lo que encuentra es el bolso, *Tasche*. *Jacke* es «campera»."]
      ],
      piezas: [
        ["das Zimmer", ["ein Zimmer", "*Ein Zimmer* es «un cuarto». Es el de Lena: *das*."], ["sein Zimmer", "*Sein* es «su», de él. El cuarto es de Lena y dice *das*."]],
        ["Es ist nicht groß", ["Er ist nicht groß", "*Er* se usa para una palabra con *der*. El cuarto es *das Zimmer*: *es*."], ["Es ist nicht so groß", "*Nicht so groß* es «no es tan grande». No dice *so*."]],
        ["und da ist", ["und das ist", "*Das ist* es «esto es». Acá señala un lugar: *da*, «ahí»."], ["und da sind", "*Sind* es para varias cosas. Hay una sola silla: *ist*."]],
        ["die Bücher sind alt", ["die Bücher sind kalt", "*Kalt* es «frío». Dice *alt*, «viejos»."], ["das Buch ist alt", "Sería un solo libro. Son varios: *die Bücher sind*."]],
        ["Er ist auch nicht da", ["Es ist auch nicht da", "*Es* iría con una palabra con *das*. Es *der Schlüssel*: *er*."], ["Sie ist auch nicht da", "*Sie* iría con una palabra con *die*. La llave es *der Schlüssel*: *er*."]],
        ["der Schlüssel auch", ["den Schlüssel auch", "*Den* se usa cuando la llave recibe la acción. Acá la llave está: *der*."], ["die Schlüssel auch", "*Die Schlüssel* serían varias llaves. Es una: *der*."]]
      ]
    },
    4: {
      cambios: [
        ["lernt", "spricht", "El hermano aprende, *lernt*. *Spricht* es «habla»."],
        ["Tennis", "Klavier", "La hermana juega al tenis, *Tennis*. *Klavier* es «piano»."],
        ["sehr", "zu", "Trabajan muchísimo, *sehr viel*. *Zu viel* sería «demasiado»."],
        ["arbeiten", "reisen", "Los padres trabajan, *arbeiten*. *Reisen* es «viajan»."],
        ["brauche", "liebe", "Dice que lo necesita, *brauche*. *Liebe* es «quiero, amo»."],
        ["Mutter", "Oma", "La que quiere un gato es la madre, *Mutter*. *Oma* es «abuela»."]
      ],
      piezas: [
        ["habe einen Bruder", ["habt einen Bruder", "*Habt* es «ustedes tienen». Lukas habla de sí mismo: *habe*."], ["habe keinen Bruder", "*Keinen* daría vuelta la frase: «no tengo ningún hermano»."]],
        ["haben keine Zeit", ["hat keine Zeit", "*Hat* es para uno solo. Los padres son dos: *haben*."], ["haben seine Zeit", "*Seine Zeit* es «su tiempo», de él. Dice *keine*: no tienen."]],
        ["Wir haben auch", ["Ihr habt auch", "*Ihr habt* es «ustedes tienen». Lukas se incluye: *wir haben*."], ["Wir hatten auch", "*Hatten* es «teníamos». El perro sigue ahí: *haben*."]],
        ["ich brauche ihn", ["ich brauche sie", "*Sie* sería ella. El perro es *der Hund*: *ihn*."], ["ich brauche es", "*Es* iría con una palabra con *das*. El perro es *der Hund*: *ihn*."]],
        ["Die Mutter möchte", ["Die Mutter macht", "*Macht* es «hace». Ella quiere: *möchte*."], ["Die Mütter möchten", "*Die Mütter möchten* es «las madres quieren». Es una sola."]],
        ["möchte keine Katze", ["möchte die Katze", "*Die Katze* sería que sí quiere a ese gato. Dice *keine*, «ninguno»."], ["möchte meine Katze", "*Meine Katze* es «mi gato». Lo que dice es que no quiere ninguno: *keine*."]]
      ]
    },
    5: {
      cambios: [
        ["sechs", "sieben", "Necesita seis huevos, *sechs*. *Sieben* es siete."],
        ["vier", "fünf", "El pan sale cuatro con cincuenta: *vier*. *Fünf* es cinco."],
        ["gut", "frisch", "Dice que es muy bueno, *gut*. *Frisch* es «fresco»."],
        ["drei", "zwei", "Las manzanas salen tres euros, *drei*. *Zwei* es dos."],
        ["Österreich", "Frankreich", "El queso es de Austria, *Österreich*. *Frankreich* es Francia."],
        ["Milch", "Zucker", "Toma el café con leche, *Milch*. *Zucker* es «azúcar»."]
      ],
      piezas: [
        ["auf dem Markt", ["auf den Markt", "*Auf den Markt* es «al mercado», yendo. Ya está ahí: *dem*."], ["aus dem Markt", "*Aus* es «de adentro de», saliendo. Está en el mercado: *auf*."]],
        ["Ich brauche", ["Er braucht", "*Er braucht* es «él necesita». Habla de sí: *ich brauche*."], ["Ich brauchte", "*Brauchte* es «necesitaba». La compra es de hoy: *brauche*."]],
        ["kommt aus", ["kommt auch", "*Auch* es «también». Para decir de dónde es algo va *aus*."], ["kam aus", "*Kam* es «vino». Dice de dónde es el queso: *kommt*."]],
        ["Ich nehme", ["Ich nahm", "*Nahm* es «agarré, llevé», ya pasó. Lo está pidiendo: *nehme*."], ["Er nimmt", "*Er nimmt* es «él lleva». El que compra es el que habla."]],
        ["trinke ich", ["trinkt er", "*Trinkt er* es «toma él». Cuenta lo suyo: *trinke ich*."], ["trank ich", "*Trank* es «tomé». Cuenta la mañana en presente: *trinke*."]],
        ["im Café", ["ins Café", "*Ins Café* es «al café», hacia adentro. La mujer ya está ahí: *im*."], ["vom Café", "*Vom Café* es «del café». Dice *im*, «en el café»."]]
      ]
    },
    6: {
      cambios: [
        ["sechs", "fünf", "Duerme seis horas, *sechs*. *Fünf* es cinco."],
        ["Tee", "Kaffee", "Toma un té, *Tee*. *Kaffee* es café."],
        ["neun", "acht", "*Halb neun* son las ocho y media. *Halb acht* serían las siete y media."],
        ["müde", "krank", "A la noche está cansada, *müde*. *Krank* es «enferma»."],
        ["elf", "zehn", "A las once, *elf*. *Zehn* es diez."],
        ["zwölf", "zwei", "El domingo desayuna a las doce, *zwölf*. *Zwei* es dos: empiezan parecido."]
      ],
      piezas: [
        ["trinkt sie", ["trinken sie", "*Trinken sie* es «toman ellos». Es Nina sola: *trinkt*."], ["trank sie", "*Trank* es «tomó». Cuenta lo que hace: *trinkt*."]],
        ["Dann fährt sie", ["Dann fahren sie", "*Fahren sie* es «van ellos». Va Nina sola: *fährt*."], ["Dann fuhr sie", "*Fuhr* es «fue», ya pasado. Acá está en presente: *fährt*."]],
        ["in die Stadt", ["in der Stadt", "*In der Stadt* es «en la ciudad», ya adentro. Va hacia allá: *die*."], ["aus der Stadt", "*Aus der Stadt* es «de la ciudad», saliendo. Ella va: *in die*."]],
        ["ist sie müde", ["ist er müde", "*Er* sería un varón. Es Nina: *sie*."], ["war sie müde", "*War* es «estaba», en pasado. Acá dice *ist*."]],
        ["schläft sie schon", ["schläft er schon", "*Er* sería un varón. Es Nina: *sie*."], ["schlief sie schon", "*Schlief* es «durmió, dormía». Está en presente: *schläft*."]],
        ["Da isst sie", ["Da isst er", "*Er* sería un varón. Es Nina: *sie*."], ["Da aß sie", "*Aß* es «comió». Cuenta lo de siempre los domingos: *isst*."]]
      ]
    },
    7: {
      cambios: [
        ["schwimmen", "tanzen", "El lunes quiere nadar, *schwimmen*. *Tanzen* es bailar."],
        ["muss", "soll", "Dice que tiene que trabajar, *muss*. *Soll* es «se supone que tiene que»."],
        ["Gitarre", "Klavier", "Quiere tocar la guitarra, *Gitarre*. *Klavier* es piano."],
        ["Nacht", "Wohnung", "No puede hacer música de noche, *Nacht*. *Wohnung* es «departamento»."],
        ["elf", "zwölf", "El sábado duerme hasta las once, *elf*. *Zwölf* es doce."],
        ["wandern", "grillen", "El domingo quiere caminar por el campo, *wandern*. *Grillen* es hacer un asado."]
      ],
      piezas: [
        ["er hat keine Zeit", ["er hatte keine Zeit", "*Hatte* es «no tenía». Habla de ahora: *hat*."], ["ihr habt keine Zeit", "*Ihr habt* es «ustedes no tienen». Habla de Paul: *er hat*."]],
        ["will er schwimmen", ["wollte er schwimmen", "*Wollte* es «quería». Cuenta la semana en presente: *will*."], ["wird er schwimmen", "*Wird* es «va a nadar». Dice que quiere: *will*."]],
        ["er muss bis", ["er muss um", "*Um* es «a las». *Bis* es «hasta»."], ["ihr müsst bis", "*Ihr müsst* le habla a varios. Es Paul: *er muss*."]],
        ["möchte er kochen", ["möchte er kaufen", "*Kaufen* es «comprar». Quiere cocinar: *kochen*."], ["möchtet ihr kochen", "Sería «¿quieren cocinar ustedes?». Es Paul: *möchte er*."]],
        ["kann nicht gut", ["kennt nicht gut", "*Kennt* es «conoce». Acá es «no sabe, no puede»: *kann*."], ["kann nicht so gut", "*So gut* sería «no tan bien». No dice *so*."]],
        ["schläft er bis", ["schlief er bis", "*Schlief* es «durmió». Cuenta la semana en presente: *schläft*."], ["schläft er um", "*Um* es «a las». Duerme hasta las once: *bis*."]]
      ]
    },
    8: {
      cambios: [
        ["Freitag", "Abend", "Lo llama el viernes, *Freitag*. *Abend* es «la noche»."],
        ["gehe", "fahre", "Dice que va, *gehe*. *Fahre* es «voy en algo»: auto, bici, colectivo."],
        ["gern", "auch", "Paul va con gusto, *gern*. *Auch* es «también»."],
        ["nach", "vor", "*Viertel nach acht* es ocho y cuarto. *Viertel vor acht* sería ocho menos cuarto."],
        ["steht", "wacht", "Se levanta, *steht auf*. *Wacht auf* es «se despierta»."],
        ["gut", "schön", "Dice que la película es buena, *gut*. *Schön* es «linda»."]
      ],
      piezas: [
        ["ruft Lena Paul an", ["rief Lena Paul an", "*Rief* es «llamó». Lo cuenta en presente: *ruft*."], ["ruft Lena Paul ab", "*Abrufen* se usa para datos o mensajes. Llamar por teléfono es *anrufen*."]],
        ["lädt ihn ein", ["lädt sie ein", "*Sie* sería invitarla a ella. El invitado es Paul: *ihn*."], ["lädt ihn aus", "*Ausladen* es lo contrario: cancelarle la invitación."]],
        ["Kommst du mit", ["Kommt ihr mit", "*Ihr* le habla a varios. Invita solo a Paul: *du*."], ["Kommst du nicht", "Sería «¿no venís?». Pregunta si va con ella: *mit*."]],
        ["Ich hole dich", ["Ich hole ihn", "*Ihn* sería buscarlo a otro. Le habla a Paul: *dich*."], ["Ich hole mich", "*Mich* sería «a mí». Lo pasa a buscar a él: *dich*."]],
        ["steht er auf", ["steht er an", "*Anstehen* es «hacer cola». Levantarse es *aufstehen*."], ["stand er auf", "*Stand* es «se levantó». Lo cuenta en presente: *steht*."]],
        ["sieht ihn allein", ["sieht sie allein", "*Sie* iría con una palabra con *die*. La película es *der Film*: *ihn*."], ["sah ihn allein", "*Sah* es «la vio». Está contado en presente: *sieht*."]]
      ]
    },
    9: {
      cambios: [
        ["geradeaus", "zurück", "Hay que seguir derecho, *geradeaus*. *Zurück* es «para atrás»."],
        ["links", "rechts", "En el cruce, a la izquierda: *links*. *Rechts* es a la derecha."],
        ["sehen", "finden", "Dice que ve la parada, *sehen*. *Finden* es «encuentra»."],
        ["Markt", "Park", "Se baja en el mercado, *Markt*. *Park* es parque."],
        ["zwanzig", "dreißig", "A pie son veinte minutos, *zwanzig*. *Dreißig* es treinta."],
        ["zehn", "fünf", "El tren sale nueve menos diez: *zehn*. *Fünf* es cinco."]
      ],
      piezas: [
        ["an der Kreuzung", ["an die Kreuzung", "*An die* es «hasta el cruce», yendo. Dice qué hacer ya ahí: *an der*."], ["vor der Kreuzung", "*Vor* es «antes del cruce». Hay que doblar en el cruce: *an*."]],
        ["die Haltestelle", ["eine Haltestelle", "*Eine* es «una parada» cualquiera. Habla de la parada de ahí: *die*."], ["der Haltestelle", "*An der Haltestelle* sería «en la parada». Acá la parada es lo que se ve: *die*."]],
        ["am Markt aus", ["am Markt ein", "*Einsteigen* es subir. En el mercado hay que bajar: *aus*."], ["vom Markt aus", "*Vom Markt aus* es «desde el mercado». Se baja en el mercado: *am*."]],
        ["brauchen Sie", ["brauche ich", "*Brauche ich* es «necesito yo». Le contesta al otro: *Sie*."], ["brauchst du", "*Du* es el trato de confianza. A un desconocido le dice *Sie*."]],
        ["Der Zug fährt", ["Der Zug fehlt", "*Fehlt* es «falta». El tren sale: *fährt*."], ["Der Zug fuhr", "*Fuhr* es «salió». Todavía no salió: *fährt*."]],
        ["Dann laufen Sie", ["Dann laufen wir", "*Wir* es «corramos». El que corre es el otro: *Sie*."], ["Dann liefen Sie", "*Liefen* es «corrió». Le dice que corra ahora: *laufen*."]]
      ]
    },
    10: {
      cambios: [
        ["zwei", "drei", "Son dos ambientes, *zwei*. *Drei* es tres."],
        ["ruhig", "kalt", "El dormitorio es tranquilo, *ruhig*. *Kalt* es frío."],
        ["Balkon", "Sessel", "Ella adora su balcón, *Balkon*. *Sessel* es «sillón»."],
        ["Kaffee", "Tee", "A la mañana toma café, *Kaffee*. *Tee* es té."],
        ["Schrank", "Tisch", "En el pasillo no hay placard, *Schrank*. *Tisch* es mesa."],
        ["Fahrrad", "Regal", "Lo que hay es la bici, *Fahrrad*. *Regal* es un estante."]
      ],
      piezas: [
        ["Es gibt", ["Es gab", "*Es gab* es «había». El departamento es el de ahora: *gibt*."], ["Er gibt", "*Er gibt* es «él da». Para decir «hay» acá va *es gibt*."]],
        ["eine Küche", ["keine Küche", "*Keine* sería que no hay cocina. Dice que hay una: *eine*."], ["eine Kirche", "*Kirche* es «iglesia». Cocina es *Küche*."]],
        ["trinkt sie dort", ["trinkt er dort", "*Er* sería un varón. Habla de la novia: *sie*."], ["trank sie dort", "*Trank* es «tomó». Cuenta lo de todas las mañanas: *trinkt*."]],
        ["keinen Schrank", ["einen Schrank", "*Einen* sería que sí hay. Dice que no hay: *keinen*."], ["meinen Schrank", "*Meinen* es «mi placard». Dice que no hay ninguno: *keinen*."]],
        ["nur mein Fahrrad", ["nur sein Fahrrad", "*Sein* es «su bici», de él. La bici es del que habla: *mein*."], ["nur ein Fahrrad", "*Ein* es «una bici». Dice que es la suya: *mein*."]],
        ["Er ruft nie an", ["Er ruft mich an", "Sería «él me llama». Dice que no llama nunca: *nie*."], ["Er rief nie an", "*Rief* es «nunca llamó». Habla de cómo es siempre: *ruft*."]]
      ]
    },
    11: {
      cambios: [
        ["Küche", "Wohnung", "Limpió la cocina, *Küche*. *Wohnung* es todo el departamento."],
        ["Oma", "Tante", "Llamó a la abuela, *Oma*. *Tante* es la tía."],
        ["Park", "Garten", "El asado fue en el parque, *Park*. *Garten* es jardín."],
        ["gegessen", "getrunken", "Tim no comió nada: *gegessen*. *Getrunken* es «tomado»."],
        ["zwei", "drei", "Habló dos horas, *zwei*. *Drei* es tres."],
        ["elf", "zehn", "Durmió hasta las once, *elf*. *Zehn* es diez."]
      ],
      piezas: [
        ["ihr Zimmer aufgeräumt", ["ihre Zimmer aufgeräumt", "*Ihre Zimmer* serían sus cuartos, varios. Es uno: *ihr*."], ["sein Zimmer aufgeräumt", "*Sein* es «su», de él. El cuarto es de Mia: *ihr*."]],
        ["hat sie eingekauft", ["hat er eingekauft", "*Er* sería un varón. Las compras las hizo Mia: *sie*."], ["hat sie verkauft", "*Verkauft* es «vendió». Ella hizo las compras: *eingekauft*."]],
        ["ihre Oma angerufen", ["ihren Opa angerufen", "Sería «llamó a su abuelo». Llamó a la abuela."], ["ihre Oma abgeholt", "*Abgeholt* es «fue a buscar». La llamó por teléfono: *angerufen*."]],
        ["Sie haben", ["Sie hat", "*Sie hat* es «ella ha». Acá son Mia y los amigos: *haben*."], ["Sie hatten", "*Hatten* es «habían». Cuenta lo que hicieron: *haben*."]],
        ["nichts gegessen", ["nicht gegessen", "*Nicht gegessen* es «no comió», sin más. Dice *nichts*, «nada»."], ["nichts vergessen", "*Vergessen* es «olvidado». No comió nada: *gegessen*."]],
        ["und nichts gemacht", ["und nicht gemacht", "*Nicht* es «no». Dice que no hizo nada: *nichts*."], ["und nichts gesagt", "*Gesagt* es «dicho». Habla de hacer: *gemacht*."]]
      ]
    },
    12: {
      cambios: [
        ["Sommer", "Monat", "Fueron el verano pasado, *Sommer*. *Monat* es «mes»."],
        ["sechs", "sieben", "Se levantaron a las seis, *sechs*. *Sieben* es siete."],
        ["Abend", "Mittag", "Llegaron a la noche, *Abend*. *Mittag* es mediodía."],
        ["laut", "heiß", "Había ruido, *laut*. *Heiß* es que hacía calor."],
        ["Strand", "Ort", "Lo maravilloso era la playa, *Strand*. *Ort* es «el lugar»."],
        ["geschwommen", "gewandert", "Nadaron todos los días: *geschwommen*. *Gewandert* es que salieron a caminar."]
      ],
      piezas: [
        ["ans Meer", ["am Meer", "*Am Meer* es «en el mar», ya estando. Iban para allá: *ans*."], ["ins Meer", "*Ins Meer* es «adentro del agua». Viajaron a la costa: *ans*."]],
        ["sind wir aufgestanden", ["sind sie aufgestanden", "*Sie* sería «ellos». El que cuenta estaba: *wir*."], ["waren wir aufgestanden", "*Waren* es «nos habíamos levantado», antes de otra cosa. Dice *sind*."]],
        ["der Koffer", ["den Koffer", "*Den* va cuando la valija recibe la acción. Acá la valija no estaba: *der*."], ["die Koffer", "*Die Koffer* serían varias valijas. Falta una: *der*."]],
        ["war es laut", ["war er laut", "*Er* sería alguien que hacía ruido. Habla del lugar en general: *es*."], ["ist es laut", "*Ist* es «hay ruido» ahora. Cuenta las vacaciones pasadas: *war*."]],
        ["seinen Koffer", ["seine Koffer", "*Seine Koffer* serían varias valijas. Recibió una: *seinen*."], ["ihren Koffer", "*Ihren* sería la valija de ella. Paul es varón: *seinen*."]],
        ["nach Hause", ["zu Hause", "*Zu Hause* es «en casa». Volviendo es *nach Hause*."], ["ins Haus", "*Ins Haus* es «adentro de la casa». Volver a casa es *nach Hause*."]]
      ]
    },
    14: {
      cambios: [
        ["Spiegel", "Mantel", "Cuelgan el espejo, *Spiegel*. *Mantel* es el tapado."],
        ["Teppich", "Koffer", "Lea pone la alfombra, *Teppich*. *Koffer* es valija."],
        ["Lampe", "Uhr", "Max pone la lámpara, *Lampe*. *Uhr* es reloj."],
        ["liegt", "schläft", "La gata está echada, *liegt*. *Schläft* es «duerme»."],
        ["zwei", "drei", "Está entre dos almohadones, *zwei*. *Drei* es tres."],
        ["Wohnzimmer", "Schlafzimmer", "Las cajas están en el living, *Wohnzimmer*. *Schlafzimmer* es el dormitorio."]
      ],
      piezas: [
        ["an die Wand", ["an der Wand", "*An der Wand* es que ya está contra la pared. Lo están poniendo: *die*."], ["in die Wand", "*In die Wand* es «dentro de la pared». Va contra la pared: *an*."]],
        ["in den Flur", ["im Flur", "*Im Flur* es que ya está en el pasillo. Lo llevan ahí: *in den*."], ["aus dem Flur", "*Aus* es sacar del pasillo. Lo cuelgan ahí: *in*."]],
        ["auf den Boden", ["auf dem Boden", "*Auf dem Boden* es que ya está en el piso. La está poniendo: *den*."], ["unter den Boden", "*Unter* es debajo del piso. La pone encima: *auf*."]],
        ["neben das Bett", ["neben dem Bett", "*Neben dem Bett* es que ya está al lado. La está poniendo: *das*."], ["über das Bett", "*Über* es arriba de la cama. La pone al lado: *neben*."]],
        ["auf dem Sofa", ["auf das Sofa", "*Auf das Sofa* es subirse al sofá. La gata ya está ahí: *dem*."], ["unter dem Sofa", "*Unter* es debajo. Está arriba del sofá: *auf*."]],
        ["In einem Karton", ["In einen Karton", "*In einen* es «adentro de una caja», metiendo algo. Ya están ahí: *einem*."], ["In meinem Karton", "*Meinem* es «mi caja». Dice «una caja»: *einem*."]]
      ]
    },
    15: {
      cambios: [
        ["Zimmer", "Bad", "La hija entra al cuarto, *Zimmer*. *Bad* es el baño."],
        ["eng", "lang", "El azul le queda ajustado, *eng*. *Lang* es largo."],
        ["bequem", "modern", "El verde es cómodo, *bequem*. *Modern* es moderno."],
        ["schwarzen", "braunen", "La pollera es negra, *schwarz*. *Braun* es marrón."],
        ["weiße", "gelbe", "La blusa es blanca, *weiß*. *Gelb* es amarillo."],
        ["Schuhe", "Sachen", "En el piso están los zapatos, *Schuhe*. *Sachen* son «cosas»."]
      ],
      piezas: [
        ["vor dem Spiegel", ["vor den Spiegel", "*Vor den* es ponerse delante, moviéndose. Ella ya está ahí: *dem*."], ["von dem Spiegel", "*Von* es «del espejo, desde el espejo». Está delante: *vor*."]],
        ["soll sie nehmen", ["will sie nehmen", "*Will* es «quiere». Ella duda qué le conviene: *soll*."], ["soll ich nehmen", "*Ich* sería ella preguntando. Acá lo cuenta otro: *sie*."]],
        ["steht ihr nicht", ["steht ihm nicht", "*Ihm* sería «no le queda a él». Es Anna: *ihr*."], ["steht mir nicht", "*Mir* es «no me queda». El que cuenta habla de ella: *ihr*."]],
        ["den schwarzen Rock", ["der schwarze Rock", "Así sería si la pollera hiciera algo. Acá Anna se la prueba: *den*."], ["die schwarzen Röcke", "Serían varias polleras. Se prueba una: *den*."]],
        ["ihre Tochter", ["die Tochter", "*Die Tochter* es «la hija». Dice «su hija»: *ihre*."], ["seine Tochter", "*Seine* es la hija de él. Es la hija de Anna: *ihre*."]],
        ["nimm das rote Kleid", ["nimmt das rote Kleid", "*Nimmt* es «él o ella agarra». La hija le da una orden: *nimm*."], ["nimm dein rotes Kleid", "*Dein* es «tu vestido rojo». Dice *das*, «el»."]]
      ]
    },
    16: {
      cambios: [
        ["Sommer", "Herbst", "Compara el verano, *Sommer*. *Herbst* es el otoño."],
        ["öfter", "länger", "El sol sale más seguido, *öfter*. *Länger* es «más tiempo»."],
        ["stärker", "kälter", "El viento es más fuerte, *stärker*. *Kälter* es más frío."],
        ["Häuser", "Bäume", "Las nubes son más grandes que las casas, *Häuser*. *Bäume* son árboles."],
        ["Winter", "Frühling", "En invierno, *Winter*, no lo visita. *Frühling* es primavera."],
        ["lieber", "immer", "Prefiere ir en julio, *lieber*. *Immer* es «siempre»."]
      ],
      piezas: [
        ["wärmer als", ["so warm wie", "*So warm wie* es «igual de cálido». Compara: hay más calor, *wärmer als*."], ["ärmer als", "*Ärmer* es «más pobre». Más cálido es *wärmer*."]],
        ["die Sonne scheint", ["die Sonne schien", "*Schien* es «brillaba». Habla de cómo es siempre: *scheint*."], ["die Sonne scheine", "*Scheine* se usa al repetir lo que dijo otro. Acá lo cuenta directo: *scheint*."]],
        ["bei uns", ["bei euch", "*Bei euch* es «en la ciudad de ustedes». Jonas habla de la suya: *uns*."], ["bei Ihnen", "*Bei Ihnen* es «donde usted vive». Jonas habla de la suya: *uns*."]],
        ["besucht ihn", ["besucht sie", "*Sie* sería que la visitan a ella. El visitado es Jonas: *ihn*."], ["versucht ihn", "*Versucht* es «intenta» o «tienta». Visitar es *besuchen*."]],
        ["Sie kommt lieber", ["Sie kommt wieder", "*Wieder* es «de nuevo». Dice que prefiere: *lieber*."], ["Sie kam lieber", "*Kam* es «vino». Habla de lo que hace siempre: *kommt*."]],
        ["am wärmsten", ["am ärmsten", "*Am ärmsten* es «el más pobre». Más cálido es *wärmsten*."], ["so warm", "*So warm* es «tan cálido». Dice lo máximo: *am wärmsten*."]]
      ]
    },
    17: {
      cambios: [
        ["müde", "krank", "Se siente cansado, *müde*. *Krank* es enfermo."],
        ["Montag", "Freitag", "Fue el lunes, *Montag*. *Freitag* es viernes."],
        ["ausruhen", "bewegen", "Tiene que descansar, *ausruhen*. *Bewegen* es moverse."],
        ["Morgen", "Abend", "Nadar a la mañana, *Morgen*. *Abend* es a la noche."],
        ["schwimmen", "laufen", "El consejo es nadar, *schwimmen*. *Laufen* es caminar o correr."],
        ["Arbeit", "Firma", "Dice que su espalda importa más que el trabajo, *Arbeit*. *Firma* es la empresa."]
      ],
      piezas: [
        ["der Rücken weh", ["den Rücken weh", "*Den* va cuando la espalda recibe la acción. Acá la espalda duele: *der*."], ["die Rücken weh", "*Die Rücken* serían varias espaldas. Es una: *der*."]],
        ["er fühlt sich", ["er fühlt mich", "Sería «él me toca, me siente». Habla de cómo está él: *sich*."], ["er fühlte sich", "*Fühlte* es «se sintió». Habla de ahora: *fühlt*."]],
        ["in der Praxis", ["in die Praxis", "*In die Praxis* es «al consultorio», yendo. Dice dónde estuvo: *der*."], ["aus der Praxis", "*Aus* es «del consultorio», saliendo. Estuvo adentro: *in*."]],
        ["soll er sich", ["will er sich", "*Will* es «quiere». Es el consejo de la médica: *soll*."], ["sollte er sich", "*Sollte* suena a «convendría». Dice *soll*: lo que le indicaron."]],
        ["braucht er nicht", ["brauchte er nicht", "*Brauchte* es «no necesitaba». Habla de ahora: *braucht*."], ["braucht er nichts", "*Nichts* es «nada». Las pastillas no las necesita: *nicht*."]],
        ["wichtiger als", ["so wichtig wie", "*So wichtig wie* es «tan importante como». Dice «más importante»."], ["richtiger als", "*Richtiger* es «más correcto». Más importante es *wichtiger*."]]
      ]
    },
    18: {
      cambios: [
        ["Arbeit", "Firma", "Lo que queda lejos es el trabajo, *Arbeit*. *Firma* es la empresa."],
        ["teuer", "laut", "Eva cree que es caro, *teuer*. *Laut* es ruidoso."],
        ["lieber", "oft", "Prefiere la bici, *lieber*. *Oft* es «seguido»."],
        ["Bus", "Zug", "Si llueve, el colectivo: *Bus*. *Zug* es el tren."],
        ["sagt", "zeigt", "No lo dice, *sagt*. *Zeigt* es «muestra»."],
        ["Winter", "Herbst", "Espera lluvia en invierno, *Winter*. *Herbst* es el otoño."]
      ],
      piezas: [
        ["ein Auto brauchen", ["ein Auto braucht", "*Braucht* es para uno solo. Son los dos: *brauchen*."], ["kein Auto brauchen", "*Kein* daría vuelta la frase: «no necesitan auto»."]],
        ["weil seine Arbeit", ["weil deine Arbeit", "*Deine* es «tu trabajo». Tim habla del suyo y lo cuenta otro: *seine*."], ["weil meine Arbeit", "*Meine* sería «mi trabajo». Lo cuenta otro: *seine*."]],
        ["mit dem Fahrrad", ["mit den Fahrrädern", "Serían varias bicis. Va en una: *dem Fahrrad*."], ["mit meinem Fahrrad", "*Meinem* es «con mi bici». Dice *dem*, «en bici»."]],
        ["nehmen wir den Bus", ["nehmen sie den Bus", "*Sie* sería «ellos». Eva se incluye: *wir*."], ["nahmen wir den Bus", "*Nahmen* es «tomamos» antes. Habla de cuando llueva: *nehmen*."]],
        ["Eva recht hat", ["Eva recht hatte", "*Hatte* es «tenía razón», en pasado. Dice *hat*."], ["Eva recht habe", "*Habe* se usa al repetir lo que dijo otro. Tim lo sabe: *hat*."]],
        ["er sagt es nicht", ["er sagte es nicht", "*Sagte* es «no lo dijo». Está contado en presente: *sagt*."], ["er sagt es nie", "*Nie* es «nunca». Dice *nicht*, «no»."]]
      ]
    },
    19: {
      cambios: [
        ["Wohnung", "Küche", "Tiene un departamento chico, *Wohnung*. *Küche* es cocina."],
        ["Erfahrung", "Geduld", "Tiene mucha experiencia, *Erfahrung*. *Geduld* es paciencia."],
        ["Meer", "See", "El hotel está en el mar, *Meer*. *See* es un lago."],
        ["langes", "kurzes", "La entrevista fue larga, *langes*. *Kurzes* es corta."],
        ["hoch", "gut", "El sueldo no es alto, *hoch*. *Gut* es bueno."],
        ["wichtige", "letzte", "Era una pregunta importante, *wichtige*. *Letzte* es última."]
      ],
      piezas: [
        ["einen alten Hund", ["einen kalten Hund", "*Kalten* es frío. El perro es viejo: *alten*."], ["keinen alten Hund", "*Keinen* sería que no tiene perro. Tiene uno: *einen*."]],
        ["eine neue Stelle", ["eine neue Stadt", "*Stadt* es ciudad. Lo que viene es un puesto: *Stelle*."], ["keine neue Stelle", "*Keine* sería que no hay puesto nuevo. Dice *eine*."]],
        ["Anzeige gefunden", ["Anzeige erfunden", "*Erfunden* es «inventado». El aviso lo encontró: *gefunden*."], ["Anzeige gesucht", "*Gesucht* es «buscado». Ya lo encontró: *gefunden*."]],
        ["hatte sie", ["hatten sie", "*Hatten* es para varios. La entrevista la tuvo Sofia: *hatte*."], ["gab sie", "*Gab* es «dio». Ella tuvo la entrevista: *hatte*."]],
        ["hat Sofia vergessen", ["hat Sofia gegessen", "*Gegessen* es «comido». Se olvidó: *vergessen*."], ["hat Sofia verstanden", "*Verstanden* es «entendido». Se olvidó de preguntar: *vergessen*."]],
        ["Darf ihr alter Hund", ["Darf dein alter Hund", "*Dein* es «tu perro». La pregunta es sobre el de ella: *ihr*."], ["Darf sein alter Hund", "*Sein* es el perro de él. Es el de Sofia: *ihr*."]]
      ]
    },
    20: {
      cambios: [
        ["Park", "Markt", "Pasa por el parque, *Park*. *Markt* es el mercado."],
        ["Ausweis", "Pass", "Lleva el documento, *Ausweis*. *Pass* es el pasaporte."],
        ["Freitag", "Dienstag", "Vuelve el viernes, *Freitag*. *Dienstag* es martes."],
        ["zehn", "fünf", "A los diez minutos, *zehn*. *Fünf* es cinco."],
        ["Mutter", "Tante", "Le escribe a la madre, *Mutter*. *Tante* es la tía."],
        ["langen", "kurzen", "La carta es larga, *langen*. *Kurzen* es corta."]
      ],
      piezas: [
        ["noch kein Konto", ["doch kein Konto", "*Doch kein* es «al final no, ninguna cuenta». Dice que todavía no: *noch*."], ["noch ein Konto", "*Noch ein Konto* es «otra cuenta más». No tiene ninguna: *kein*."]],
        ["zur Bank", ["von der Bank", "*Von* es «del banco», volviendo. Está yendo: *zur*."], ["in der Bank", "*In der Bank* es «adentro del banco». Todavía va: *zur*."]],
        ["ohne Termin", ["ohne den Termin", "*Den* sería un turno en particular. Dice sin turno, en general."], ["ohne einen Termin", "Diría casi lo mismo, pero en el audio no hay ningún *einen* en el medio."]],
        ["füllt ein Formular aus", ["füllt ihr Formular aus", "*Ihr* es «su formulario». Dice «un formulario»: *ein*."], ["füllte ein Formular aus", "*Füllte* es «llenó». Está contado en presente: *füllt*."]],
        ["ist alles fertig", ["war alles fertig", "*War* es «estaba». Está contado en presente: *ist*."], ["ist alles richtig", "*Richtig* es «correcto». Dice que está listo: *fertig*."]],
        ["schickt ihrer Mutter", ["schickt ihre Mutter", "Sería «manda a su madre», como si la enviara a ella. A la madre es *ihrer*."], ["schreibt ihrer Mutter", "*Schreibt* es «escribe». Dice que manda: *schickt*."]]
      ]
    },
    21: {
      cambios: [
        ["Sommer", "Herbst", "Iba cada verano, *Sommer*. *Herbst* es otoño."],
        ["Fernseher", "Computer", "No había tele, *Fernseher*. *Computer* es computadora."],
        ["Schwester", "Cousine", "Jugaba con la hermana, *Schwester*. *Cousine* es prima."],
        ["Verstecken", "Fußball", "Jugaban a las escondidas, *Verstecken*. *Fußball* es fútbol."],
        ["Buch", "Heft", "El abuelo vino con un libro, *Buch*. *Heft* es un cuaderno."],
        ["neben", "bei", "Terminó sentado al lado de él, *neben*. *Bei* es «con, junto a»."]
      ],
      piezas: [
        ["zu meinen Großeltern", ["zu seinen Großeltern", "*Seinen* es «sus abuelos», de él. Son los del que habla: *meinen*."], ["mit meinen Großeltern", "*Mit* es ir con los abuelos. Iba a la casa de ellos: *zu*."]],
        ["einen großen Baum", ["keinen großen Baum", "*Keinen* sería que no había árbol. Había: *einen*."], ["einen großen Raum", "*Raum* es un ambiente, un espacio. Árbol es *Baum*."]],
        ["kletterten jeden Tag", ["klettern jeden Tag", "*Klettern* es «trepan», hoy. Es un recuerdo: *kletterten*."], ["kletterte jeden Tag", "*Kletterte* es para uno solo. Trepaban los dos: *kletterten*."]],
        ["wollte nicht mehr", ["wollte nicht mal", "*Nicht mal* es «ni siquiera». Dice «ya no»: *nicht mehr*."], ["wollten nicht mehr", "*Wollten* es para varios. El que estaba arriba era uno: *wollte*."]],
        ["weil ich Angst hatte", ["weil er Angst hatte", "*Er* sería otro. El del miedo es el que cuenta: *ich*."], ["wenn ich Angst hatte", "*Wenn* es «cuando, cada vez que». Da el motivo: *weil*."]],
        ["unter den Baum", ["unter dem Baum", "*Unter dem* es que ya estaba ahí. Se sentó: fue hasta ahí, *den*."], ["auf den Baum", "*Auf* sería subirse al árbol. Se sienta abajo: *unter*."]]
      ]
    },
    22: {
      cambios: [
        ["alle", "viele", "Se enoja con todos los políticos, *alle*. *Viele* es «muchos»."],
        ["heute", "wieder", "La abuela pregunta por hoy, *heute*. *Wieder* es «otra vez»."],
        ["neuen", "alten", "Es el ministro nuevo, *neuen*. *Alten* es el viejo."],
        ["Café", "Park", "Se charlaba en el café, *Café*. *Park* es parque."],
        ["träumt", "spricht", "Ella sueña, *träumt*. *Spricht* es «habla»."],
        ["Fernseher", "Politik", "Sueña con una noche sin tele, *Fernseher*. *Politik* es política."]
      ],
      piezas: [
        ["auf die Nachrichten", ["auf die Nachbarin", "*Nachbarin* es «vecina». Espera el noticiero: *Nachrichten*."], ["auf diese Nachrichten", "*Diese* es «estas noticias». Espera el noticiero de siempre: *die*."]],
        ["interessiert sich für", ["interessierte sich für", "*Interessierte* es «le interesaba». Habla de ahora: *interessiert*."], ["interessiert mich für", "Con *mich* sería otra persona: yo. Habla de él: *sich*."]],
        ["ärgerst du dich", ["ärgert ihr euch", "Le hablaría a varios. Le pregunta solo a él: *du*."], ["ärgert er sich", "Sería «se enoja él», hablando de otro. Le habla a él: *du*."]],
        ["erinnert er sich", ["erinnerte er sich", "*Erinnerte* es «se acordó». Está contado en presente: *erinnert*."], ["erinnert er mich", "Sería «él me hace acordar». El que recuerda es él: *sich*."]],
        ["denkt an etwas anderes", ["dankt für etwas anderes", "*Dankt* es «agradece». Ella piensa: *denkt*."], ["denkt an etwas Besonderes", "*Besonderes* es «algo especial». Dice «otra cosa»: *anderes*."]],
        ["von einem Abend", ["vor einem Abend", "*Vor* es «antes de». Se sueña *von*, «con»."], ["von keinem Abend", "*Keinem* sería «con ninguna noche». Dice *einem*, «una»."]]
      ]
    },
    23: {
      cambios: [
        ["Morgen", "Abend", "Quiere nadar cada mañana, *Morgen*. *Abend* es cada noche."],
        ["Volkshochschule", "Universität", "Es la escuela para adultos, *Volkshochschule*. *Universität* es la universidad."],
        ["ruhig", "entspannt", "Se queda tranquilo, *ruhig*. *Entspannt* es «relajado»."],
        ["Pizza", "Kaffee", "En italiano solo pide pizza, *Pizza*. *Kaffee* es café."],
        ["Jahr", "Mal", "Habla del año que viene, *Jahr*. *Nächstes Mal* es «la próxima vez»."],
        ["suchen", "machen", "Dice que no tiene que buscar, *suchen*. *Machen* es hacer."]
      ],
      piezas: [
        ["drei Dinge vorgenommen", ["drei Dinge mitgenommen", "*Mitgenommen* es «llevado». Se propuso cosas: *vorgenommen*."], ["drei Dinge unternommen", "*Unternommen* es que ya las hizo o intentó. Solo se las propuso: *vorgenommen*."]],
        ["aufhören zu rauchen", ["anfangen zu rauchen", "*Anfangen* es empezar a fumar. Quiere dejar: *aufhören*."], ["aufhören zu tauchen", "*Tauchen* es bucear. Fumar es *rauchen*."]],
        ["um gesund zu bleiben", ["um gesund zu werden", "*Werden* es ponerse sano. Quiere seguir sano: *bleiben*."], ["und gesund zu bleiben", "*Und* es «y». Dice «para»: *um*."]],
        ["zweimal geschwommen", ["niemals geschwommen", "*Niemals* es «nunca». Nadó dos veces: *zweimal*."], ["zweimal gekommen", "*Gekommen* es «venido». Nadó: *geschwommen*."]],
        ["werde ich es", ["würde ich es", "*Würde* es «lo haría». Él promete que lo hará: *werde*."], ["werde ich sie", "*Sie* sería una cosa con *die*, o varias. Se refiere a todo eso: *es*."]],
        ["muss mir keine", ["muss mich keine", "*Mich* cambia el sentido. Buscarse algo para uno es *mir*."], ["muss mir meine", "Sería «tengo que buscarme mis nuevos propósitos». Dice que no hace falta ninguno: *keine*."]]
      ]
    },
    24: {
      cambios: [
        ["Küche", "Wohnung", "Casi todos lo tienen en la cocina, *Küche*. *Wohnung* es el departamento."],
        ["jünger", "neuer", "Dice que es más joven, *jünger*. *Neuer* es «más nuevo»."],
        ["vierzig", "dreißig", "Pasaron más de cuarenta años, *vierzig*. *Dreißig* es treinta."],
        ["Leute", "Männer", "Habla de la gente, *Leute*. *Männer* son los hombres."],
        ["durfte", "sollte", "*Durfte nicht* es «no podía darse el lujo». *Sollte nicht* es «no debía»."],
        ["ungeduldig", "ungeschickt", "No podía ser impaciente, *ungeduldig*. *Ungeschickt* es torpe."]
      ],
      piezas: [
        ["als die Dose", ["als der Dose", "*Der* no va acá: la lata es lo que se compara, *die Dose*."], ["als die Hose", "*Hose* es pantalón. Lata es *Dose*."]],
        ["man ihn braucht", ["man sie braucht", "*Sie* sería la lata. Lo que se necesita para ella es el abrelatas: *ihn*."], ["man ihn brauchte", "*Brauchte* es «se lo necesitaba». Vale todavía hoy: *braucht*."]],
        ["denen dieses Werkzeug", ["den dieses Werkzeug", "*Den* sería a uno solo. Es a la gente, a varios: *denen*."], ["die dieses Werkzeug", "*Die* diría que ellos hacen algo. Acá a ellos les falta: *denen*."]],
        ["Sie öffneten", ["Sie öffnen", "*Öffnen* es «abren», hoy. Habla de entonces: *öffneten*."], ["Sie öffnete", "*Öffnete* es para una sola persona. Eran varios: *öffneten*."]],
        ["ihre Dosen", ["ihre Dose", "*Ihre Dose* sería una sola lata. Son varias: *Dosen*."], ["seine Dosen", "*Seine* es «las latas de él». Son de ellos: *ihre*."]],
        ["durfte also nicht", ["durften also nicht", "*Durften* es para varios. Arranca con *wer*, «el que»: *durfte*."], ["musste also nicht", "*Musste nicht* es «no hacía falta». Dice *durfte nicht*: no podía."]]
      ]
    },
    25: {
      cambios: [
        ["Morgen", "Tag", "Iría a pie cada mañana, *Morgen*. *Tag* es cada día."],
        ["zwei", "sechs", "El libro espera hace dos años, *zwei*. *Sechs* es seis."],
        ["Bett", "Sofa", "Está al lado de la cama, *Bett*. *Sofa* es el sofá."],
        ["Freunde", "Nachbarn", "Invitaría a los amigos, *Freunde*. *Nachbarn* son los vecinos."],
        ["Schwester", "Mutter", "La que opina es la hermana, *Schwester*. *Mutter* es la madre."],
        ["anderer", "neuer", "Tendría que ser otra persona, *anderer*. *Neuer* es «nueva»."]
      ],
      piezas: [
        ["mehr Zeit hätte", ["mehr Zeit habe", "*Habe* es «tengo». Está imaginando: *hätte*, «tuviera»."], ["mehr Zeit hat", "*Hat* es «él tiene». Habla de sí y lo imagina: *ich … hätte*."]],
        ["Ich würde endlich", ["Ich werde endlich", "*Werde* es «voy a», en serio. Es algo imaginado: *würde*, «haría»."], ["Er würde endlich", "*Er* sería otro. Habla de sí: *ich*."]],
        ["neben meinem Bett", ["neben mein Bett", "*Neben mein Bett* es ponerlo al lado. El libro ya está ahí: *meinem*."], ["neben deinem Bett", "*Deinem* es «tu cama». Es la del que habla: *meinem*."]],
        ["Ich könnte auch", ["Ich kann auch", "*Kann* es «puedo», de verdad. Imagina: *könnte*, «podría»."], ["Ihr könnt auch", "*Ihr könnt* es «ustedes pueden». Habla de sí: *ich*."]],
        ["An deiner Stelle", ["An meiner Stelle", "*Meiner* sería «en mi lugar». La hermana le habla al otro: *deiner*."], ["An deine Stelle", "*An deine Stelle* es «a tu puesto», reemplazándote. «En tu lugar» es *deiner*."]],
        ["müsste ich", ["muss ich", "*Muss* es «tengo que». Es imaginado: *müsste*, «tendría que»."], ["müsst ihr", "*Müsst ihr* es «ustedes tienen que». Habla de sí: *ich*."]]
      ]
    },
    27: {
      cambios: [
        ["Supermarkt", "Geschäft", "La botella se devuelve en el súper, *Supermarkt*. *Geschäft* es un negocio."],
        ["zurückgegeben", "ausgezahlt", "Dice que se devuelve, *zurückgegeben*. *Ausgezahlt* es «se paga»."],
        ["fünfzig", "dreißig", "Hasta cincuenta veces, *fünfzig*. *Dreißig* es treinta."],
        ["vergessen", "gefunden", "Habla de las olvidadas: *vergessen*. *Gefunden* es «encontradas»."],
        ["neben", "auf", "Las dejan al lado del tacho, *neben*. *Auf* es arriba."],
        ["braucht", "sucht", "Para quien necesita la plata, *braucht*. *Sucht* es «busca»."]
      ],
      piezas: [
        ["werden viele", ["wurden viele", "*Wurden* es «fueron», antes. Cuenta cómo es hoy: *werden*."], ["werden vier", "*Vier* es cuatro. Muchas es *viele*."]],
        ["wird ein Pfand bezahlt", ["wird kein Pfand bezahlt", "*Kein* sería que no se paga depósito. Se paga: *ein*."], ["wird ein Pfund bezahlt", "*Pfund* es medio kilo, o la libra inglesa. El depósito es *Pfand*."]],
        ["in einen Automaten", ["in einem Automaten", "*In einem* es que ya está adentro. La están metiendo: *einen*."], ["in keinen Automaten", "*Keinen* sería que no va a ninguna máquina. Va a una: *einen*."]],
        ["wird zurückgegeben", ["wurde zurückgegeben", "*Wurde* es «fue devuelta», una vez. Es lo que pasa siempre: *wird*."], ["wird zurückgenommen", "*Zurückgenommen* es que la reciben de vuelta. La plata se da: *gegeben*."]],
        ["neben die Mülltonne", ["neben der Mülltonne", "*Neben der* es que ya está al lado. La ponen ahí: *die*."], ["hinter die Mülltonne", "*Hinter* es detrás del tacho. Dice al lado: *neben*."]],
        ["sie jemand mitnimmt", ["sie niemand mitnimmt", "*Niemand* es «nadie». La idea es que alguien se la lleve: *jemand*."], ["sie jemand mitnahm", "*Mitnahm* es «se llevó». Es para que se la lleven: *mitnimmt*."]]
      ]
    },
    28: {
      cambios: [
        ["Vater", "Onkel", "El que murió es el padre, *Vater*. *Onkel* es el tío."],
        ["Mutter", "Schwester", "La promesa fue a la madre, *Mutter*. *Schwester* es la hermana."],
        ["Monat", "Sonntag", "Prometió escribir cada mes, *Monat*. *Sonntag* es domingo."],
        ["Land", "Bau", "Primero trabajó en el campo, *auf dem Land*. *Auf dem Bau* es en la obra."],
        ["kleine", "eigene", "Puso una panadería chica, *kleine*. *Eigene* es «propia»."],
        ["Museum", "Archiv", "Las cartas están en un museo, *Museum*. *Archiv* es un archivo."]
      ],
      piezas: [
        ["sein Dorf", ["kein Dorf", "*Kein Dorf* es «ningún pueblo». Dejó el suyo: *sein*."], ["ein Dorf", "*Ein Dorf* es un pueblo cualquiera. Dejó el suyo: *sein*."]],
        ["gestorben war", ["gestorben ist", "*Ist* es «ha muerto», mirado desde hoy. Fue antes de otro pasado: *war*."], ["geworden war", "*Geworden* es «se había vuelto». Murió es *gestorben*."]],
        ["seiner Mutter", ["seine Mutter", "*Seine Mutter* sería prometer a la madre misma. «A su madre» es *seiner*."], ["ihrer Mutter", "*Ihrer* es la madre de ella. Karl es varón: *seiner*."]],
        ["auf dem Land", ["auf dem Sand", "*Sand* es arena. El campo es *Land*."], ["auf das Land", "*Auf das Land* es irse al campo. Ya trabajaba ahí: *dem*."]],
        ["gründete er", ["gründet er", "*Gründet* es «funda», hoy. Es historia: *gründete*."], ["gründete sie", "*Sie* sería ella. La panadería la puso Karl: *er*."]],
        ["sein Brot gibt es", ["sein Boot gibt es", "*Boot* es bote. Pan es *Brot*."], ["sein Brot gab es", "*Gab* es «había». El pan sigue hoy: *gibt*."]]
      ]
    },
    29: {
      cambios: [
        ["Biologie", "Geschichte", "La opción es biología, *Biologie*. *Geschichte* es historia."],
        ["lang", "teuer", "La carrera es larga, *lang*. *Teuer* es cara."],
        ["sofort", "auch", "En el taller gana plata enseguida, *sofort*. *Auch* es «también»."],
        ["schlechter", "weniger", "Duerme cada vez peor, *schlechter*. *Weniger* es «menos»."],
        ["Eltern", "Freunde", "Los que no opinan son los padres, *Eltern*. *Freunde* son amigos."],
        ["ruhige", "schnelle", "Tiene manos tranquilas, *ruhige*. *Schnelle* es rápidas."]
      ],
      piezas: [
        ["weiß Jana nicht", ["weiß Jana nichts", "*Nichts* es «no sabe nada». No sabe una cosa puntual: *nicht*."], ["wusste Jana nicht", "*Wusste* es «no sabía». Está contado en presente: *weiß*."]],
        ["sie machen soll", ["sie machen will", "*Will* es «quiere hacer». La duda es qué le conviene: *soll*."], ["er machen soll", "*Er* sería un varón. Es Jana: *sie*."]],
        ["oder sie macht", ["oder er macht", "*Er* sería un varón. Es Jana: *sie*."], ["oder sie machte", "*Machte* es «hizo». Todavía lo está pensando: *macht*."]],
        ["Je länger sie überlegt", ["Je länger er überlegt", "*Er* sería un varón. La que piensa es Jana: *sie*."], ["Je länger sie überlegte", "*Überlegte* es «pensaba». Está en presente: *überlegt*."]],
        ["sagen weder ja", ["sagen entweder ja", "*Entweder* es «o sí o…». Para «ni sí ni no» va *weder*."], ["sagen wieder ja", "*Wieder* es «otra vez». Dice «ni»: *weder*."]],
        ["Werde doch", ["Wirst du", "Sería «¿vas a ser?» o «vas a ser». La abuela la anima: *werde*."], ["Werdet doch", "*Werdet* le habla a varios. Le habla a Jana sola: *werde*."]]
      ]
    },
    30: {
      cambios: [
        ["Platz", "Stuhl", "Quedaba un solo lugar, *Platz*. *Stuhl* es una silla."],
        ["Frau", "Dame", "Dice una mujer, *Frau*. *Dame* es «una señora»."],
        ["gesagt", "gefragt", "Casi no dice nada, *gesagt*. *Gefragt* es «preguntado»."],
        ["Heute", "Nun", "Dice hoy, *heute*. *Nun* es «ahora»."],
        ["damals", "darüber", "El jefe se enojó en ese momento, *damals*. *Darüber* es «por eso»."],
        ["bereut", "vergessen", "Nunca se arrepintió, *bereut*. *Vergessen* es olvidado."]
      ],
      piezas: [
        ["aufgestanden wäre", ["aufgestanden war", "*War* es «me había levantado», de verdad. Eso no pasó: *wäre*."], ["aufgestanden bin", "*Bin* es «me levanté», y pasó. Es un «si hubiera»: *wäre*."]],
        ["hätte ich den Zug", ["hätte er den Zug", "*Er* sería otro. El que perdió el tren habla de sí: *ich*."], ["habe ich den Zug", "*Habe* cuenta algo que pasó. Es lo que habría pasado: *hätte*."]],
        ["wäre ich auch nicht", ["war ich auch nicht", "*War* es «no estuve». Es «no habría ido»: *wäre*."], ["wäre er auch nicht", "*Er* sería otro. Habla de sí: *ich*."]],
        ["neben einer Frau", ["neben eine Frau", "*Neben eine* es ir a ponerse al lado. El lugar ya estaba ahí: *einer*."], ["neben keiner Frau", "*Keiner* sería «al lado de ninguna». Había una: *einer*."]],
        ["habe ich mich doch getraut", ["habe ich mich doch getäuscht", "*Getäuscht* es «me equivoqué». Se animó: *getraut*."], ["habe ich ihr doch getraut", "*Ihr getraut* es «confié en ella». Animarse es *mich getraut*."]],
        ["als ob es mir", ["als ob es ihm", "*Ihm* sería que lo lamenta otro. Habla de sí: *mir*."], ["als ob er mir", "*Er* sería un hombre. La fórmula va con *es*: «como si lo lamentara»."]]
      ]
    },
    31: {
      cambios: [
        ["jetzt", "leider", "Ahora hay que arreglar casi todo: *jetzt*. *Leider* es «por desgracia»."],
        ["verstopft", "kaputt", "El caño está tapado, *verstopft*. *Kaputt* es roto."],
        ["Bad", "Flur", "El enchufe es el del baño, *Bad*. *Flur* es el pasillo."],
        ["Gestern", "Heute", "Vino ayer, *gestern*. *Heute* es hoy."],
        ["fünfzig", "fünfzehn", "Hace cincuenta años, *fünfzig*. *Fünfzehn* es quince: cambia el final."],
        ["sofort", "bald", "Hay que cambiarla ya, *sofort*. *Bald* es «pronto»."]
      ],
      piezas: [
        ["muss fast alles", ["musste fast alles", "*Musste* es «hubo que». Todavía falta hacerlo: *muss*."], ["muss fast allen", "*Allen* sería «a casi todos». Se habla de las cosas: *alles*."]],
        ["darf nicht benutzt werden", ["kann nicht benutzt werden", "*Kann* es que no se puede usar. *Darf* es que está prohibido."], ["darf nicht beschmutzt werden", "*Beschmutzt* es «ensuciado». Dice usado: *benutzt*."]],
        ["eingebaut worden", ["eingebaut werden", "*Werden* sería algo por hacer. Ya se hizo hace años: *worden*."], ["umgebaut worden", "*Umgebaut* es «reformado». Habla de cuando se instaló: *eingebaut*."]],
        ["ausgetauscht werden", ["ausgetauscht worden", "*Worden* sería que ya la cambiaron. Falta hacerlo: *werden*."], ["ausgetauscht sein", "*Sein* es «tiene que estar cambiada». Dice que hay que cambiarla: *werden*."]],
        ["muss nicht repariert", ["muss noch repariert", "*Noch* es «todavía hay que». Pregunta qué no hace falta: *nicht*."], ["musste nicht repariert", "*Musste* es «no hubo que». Pregunta por ahora: *muss*."]],
        ["gestohlen worden", ["gestohlen werden", "*Werden* sería que la van a robar. Ya pasó: *worden*."], ["bestellt worden", "*Bestellt* es «encargada». La robaron: *gestohlen*."]]
      ]
    },
    32: {
      cambios: [
        ["Gestern", "Heute", "La reunión fue ayer, *gestern*. *Heute* es hoy."],
        ["große", "alte", "Dice el árbol grande, *große*. *Alte* es viejo."],
        ["Zwei", "Drei", "Dos horas, *zwei*. *Drei* es tres."],
        ["Kind", "Mann", "El que levanta la mano es un chico, *Kind*. *Mann* es un hombre."],
        ["sehen", "hören", "Quieren ver los pájaros, *sehen*. *Hören* es oírlos."],
        ["Abstimmung", "Diskussion", "No hubo votación, *Abstimmung*. *Diskussion* es discusión."]
      ],
      piezas: [
        ["hatten wir", ["haben wir", "*Haben* es «tenemos». La reunión ya pasó: *hatten*."], ["hatten sie", "*Sie* sería «ellos». El que cuenta vive ahí: *wir*."]],
        ["machte den Vorschlag", ["macht den Vorschlag", "*Macht* es «hace», hoy. Fue en la reunión: *machte*."], ["machte einen Vorschlag", "*Einen* es «una propuesta» cualquiera. Dice *den*: la de talarlo."]],
        ["er ihr das Licht", ["er ihm das Licht", "*Ihm* sería «a él». La que pierde luz es Frau Klein: *ihr*."], ["er mir das Licht", "*Mir* es «a mí». Lo cuenta otro: *ihr*."]],
        ["konnten wir keine", ["können wir keine", "*Können* es «podemos». Ya pasó: *konnten*."], ["konnte er keine", "*Er* sería una sola persona. Eran todos: *wir*."]],
        ["mit uns die Wohnung", ["mit euch die Wohnung", "*Euch* es «con ustedes». El chico habla de su familia: *uns*."], ["mit ihr die Wohnung", "*Ihr* es «con ella». Ofrece cambiar con ellos: *uns*."]],
        ["war gefunden", ["war erfunden", "*Erfunden* es «inventado». El acuerdo se encontró: *gefunden*."], ["wurde gefunden", "*Wurde* cuenta el momento de encontrarlo. Dice que ya estaba: *war*."]]
      ]
    },
    33: {
      cambios: [
        ["ersten", "dritten", "El cuadro está en la primera sala, *ersten*. *Dritten* es la tercera."],
        ["berühmtes", "großes", "Dice que es famoso, *berühmtes*. *Großes* es grande."],
        ["Fotos", "Notizen", "Sacan fotos, *Fotos*. *Notizen* son apuntes."],
        ["Gestern", "Heute", "Preguntó ayer, *gestern*. *Heute* es hoy."],
        ["wusste", "fand", "*Wusste keine Antwort* es «no sabía qué contestar». *Fand* es «no encontró»."],
        ["zwanzig", "dreißig", "Hace veinte años, *zwanzig*. *Dreißig* es treinta."]
      ],
      piezas: [
        ["sieht man", ["sah man", "*Sah* es «se veía». El cuadro sigue ahí: *sieht*."], ["sieht er", "*Er* sería alguien en particular. Es «se ve»: *man*."]],
        ["einen lesenden Mann", ["einen lachenden Mann", "*Lachenden* es «que se ríe». El hombre lee: *lesenden*."], ["einem lesenden Mann", "*Einem* sería «a un hombre», como al darle algo. Acá es lo que se ve: *einen*."]],
        ["Der Lesende", ["Die Lesende", "*Die Lesende* sería una mujer que lee. Es un hombre: *der*."], ["Der Reisende", "*Reisende* es el que viaja. El del cuadro lee: *Lesende*."]],
        ["vor dem Bild", ["vor das Bild", "*Vor das* es ponerse delante, moviéndose. Se quedan parados ahí: *dem*."], ["von dem Bild", "*Von* es «del cuadro». Se paran delante: *vor*."]],
        ["steht er", ["steht sie", "*Sie* sería ella. El del cuadro es un hombre: *er*."], ["stand er", "*Stand* es «se paró». La pregunta es en presente: *steht*."]],
        ["Das frage ich mich", ["Das frage ich dich", "Sería «eso te pregunto a vos». Se lo pregunta a sí mismo: *mich*."], ["Das fragt er mich", "Sería «eso me pregunta él». El que se lo pregunta es el guardián: *ich*."]]
      ]
    },
    34: {
      cambios: [
        ["ersten", "zweiten", "Fue la primera semana, *ersten*. *Zweiten* es la segunda."],
        ["Texte", "Noten", "No entendía las letras, *Texte*. *Noten* son las notas musicales."],
        ["lauter", "schöner", "Cantaba más fuerte, *lauter*. *Schöner* es «más lindo»."],
        ["mehr", "andere", "Se oyen más idiomas, *mehr*. *Andere* es «otros»."],
        ["Jahr", "Monat", "Fue hace un año, *Jahr*. *Monat* es un mes."],
        ["Tenor", "Sänger", "Uno era tenor, *Tenor*. *Sänger* es cantante."]
      ],
      piezas: [
        ["nach Köln kam", ["von Köln kam", "*Von Köln* es «de Colonia», yéndose. Ella llega: *nach*."], ["nach Köln kommt", "*Kommt* es «viene». Es una historia pasada: *kam*."]],
        ["sprach sie", ["spricht sie", "*Spricht* es «habla», hoy. Era cuando llegó: *sprach*."], ["sprach er", "*Er* sería un varón. Es Amira: *sie*."]],
        ["in einen Chor", ["in einem Chor", "*In einem* es «en un coro», ya estando. Dice que fue hasta ahí: *einen*."], ["in keinen Chor", "*Keinen* sería que no fue a ninguno. Fue a uno: *einen*."]],
        ["In diesem Chor", ["In diesen Chor", "*In diesen* es «hacia este coro», entrando. Cantan adentro: *diesem*."], ["In jedem Chor", "*Jedem* es «en cada coro». Habla de este: *diesem*."]],
        ["dass die Nachbarn", ["dass der Nachbar", "Sería un solo vecino. Son varios: *die Nachbarn*."], ["dass ihre Nachbarn", "*Ihre* es «sus vecinos». Dice *die*, «los»."]],
        ["einer von ihnen", ["keiner von ihnen", "*Keiner* es «ninguno». Había uno: *einer*."], ["eine von ihnen", "*Eine* sería una mujer. Era un hombre: *einer*."]]
      ]
    },
    35: {
      cambios: [
        ["gestern", "heute", "Lo dijo ayer, *gestern*. *Heute* es hoy."],
        ["geschlossen", "abgerissen", "Dijo que no se cierra, *geschlossen*. *Abgerissen* es demolido."],
        ["Geld", "Zeit", "Dijo que hay plata, *Geld*. *Zeit* es tiempo."],
        ["Schweiz", "Türkei", "El diario habla de Suiza, *Schweiz*. *Türkei* es Turquía."],
        ["bestätigen", "kommentieren", "No quiso confirmar, *bestätigen*. *Kommentieren* es comentar."],
        ["Freitag", "Sonntag", "Van cada viernes, *Freitag*. *Sonntag* es domingo."]
      ],
      piezas: [
        ["Kino werde", ["Kino wird", "*Wird* lo afirmaría el que cuenta. *Werde* marca que lo dijo otra persona."], ["Kino wurde", "*Wurde* es «fue». Habla de lo que va a pasar, dicho por ella: *werde*."]],
        ["Die Stadt habe", ["Die Stadt hat", "*Hat* lo afirmaría el que cuenta. *Habe* marca que son palabras de ella."], ["Die Stadt hatte", "*Hatte* es «tenía». Ella habla de ahora: *habe*."]],
        ["es gebe", ["es gibt", "*Es gibt* lo daría por seguro el que cuenta. *Es gebe* repite lo que dijo ella."], ["es gab", "*Es gab* es «había». Ella habla de ahora: *gebe*."]],
        ["wer das sei", ["wer das ist", "Sería la pregunta tal cual. Contada por otro va *sei*."], ["wer das war", "*War* es «quién fue». Preguntan quién es: *sei*."]],
        ["das könne sie", ["das kann sie", "*Kann* lo afirmaría el que cuenta. *Könne* repite lo que ella contestó."], ["das konnte sie", "*Konnte* es «no pudo», contado como hecho. Son palabras de ella: *könne*."]],
        ["sie hätten", ["sie hätte", "*Hätte* es para una persona. Los vecinos son varios: *hätten*."], ["sie haben", "*Haben* lo daría por seguro el que cuenta. *Hätten* marca que son palabras de ellos."]]
      ]
    },
    36: {
      cambios: [
        ["unserem", "meinem", "Era el buzón de la casa de todos, *unserem*. *Meinem* es «mi»."],
        ["vierzig", "dreißig", "Más de cuarenta años, *vierzig*. *Dreißig* es treinta."],
        ["Regen", "Wasser", "La estampilla la arruinó la lluvia, *Regen*. *Wasser* es agua."],
        ["Sonntag", "Samstag", "La cita era el domingo, *Sonntag*. *Samstag* es sábado."],
        ["verstehe", "akzeptiere", "Dice «lo entiendo», *verstehe*. *Akzeptiere* es «lo acepto»."],
        ["wurde", "blieb", "*Wurde still* es que se quedó callada de golpe. *Blieb still* es que siguió callada."]
      ],
      piezas: [
        ["in unserem Briefkasten", ["in unseren Briefkasten", "*Unseren* sería meter algo en el buzón. La postal ya estaba: *unserem*."], ["in ihrem Briefkasten", "*Ihrem* es el buzón de ella o de ellos. Es el nuestro: *unserem*."]],
        ["an meine Großmutter", ["an meine Großeltern", "*Großeltern* son los abuelos, los dos. Era solo para ella."], ["von meiner Großmutter", "*Von* diría que la mandó ella. La postal era para ella: *an*."]],
        ["geschriebenen Sätze", ["geschriebenen Seiten", "*Seiten* son páginas. Habla de las frases: *Sätze*."], ["geschriebene Sätze", "Sin la *n* serían unas frases cualquiera. Acá son *die*, las de la postal."]],
        ["auf dich", ["auf mich", "*Mich* sería «a mí». El que espera le habla a ella: *dich*."], ["auf euch", "*Euch* le habla a varios. Le escribe a una sola: *dich*."]],
        ["Wenn du nicht kommst", ["Wenn du nicht kämst", "*Kämst* es «si no vinieras», más lejano. Escribe *kommst*."], ["Wenn ihr nicht kommt", "*Ihr* le habla a varios. Le escribe a una sola: *du*."]],
        ["wartende Mann", ["wartende Frau", "*Frau* sería una mujer. El que esperaba era un hombre."], ["wartenden Mann", "*Wartenden* iría si al hombre le pasara algo. Él es de quien se habla: *wartende*."]]
      ]
    },
    37: {
      cambios: [
        ["alten", "kleinen", "El hotel es viejo, *alten*. *Kleinen* es chico."],
        ["Gast", "Kellner", "El que vio a la mujer es un huésped, *Gast*. *Kellner* es un mozo."],
        ["essen", "holen", "El viento no puede comer torta, *essen*. *Holen* es «ir a buscar»."],
        ["Apfelkuchen", "Käsekuchen", "Falta torta de manzana, *Apfelkuchen*. *Käsekuchen* es torta de queso."],
        ["Gestern", "Heute", "La pista apareció ayer, *gestern*. *Heute* es hoy."],
        ["Büro", "Zimmer", "Termina ante la oficina, *Büro*. *Zimmer* es un cuarto."]
      ],
      piezas: [
        ["soll es spuken", ["soll es spucken", "*Spucken* es escupir. Haber fantasmas es *spuken*, con la u larga."], ["will es spuken", "*Will* sería que quiere. *Soll* es «dicen que»."]],
        ["gehört haben", ["gehört hatten", "*Hatten* es «habían oído». Él dice que oyó: *haben*."], ["gestört haben", "*Gestört* es «molestado». Dice que oyó: *gehört*."]],
        ["Das muss", ["Das kann", "*Kann* es «puede haber sido». Ella está segura: *muss*."], ["Das soll", "*Soll* es «dicen que fue». Ella lo afirma: *muss*."]],
        ["keinen Kuchen", ["einen Kuchen", "*Einen* sería que sí puede. Dice que no: *keinen*."], ["keine Kuchen", "*Keine* sería «ningunas tortas», en plural. Dice *keinen*."]],
        ["Der Täter dürfte", ["Der Täter müsste", "*Müsste* es «tendría que». *Dürfte* es «seguramente»."], ["Die Täter dürften", "Serían varios culpables. Habla de uno: *der … dürfte*."]],
        ["Sie führte durch", ["Sie führt durch", "*Führt* es «lleva», ahora. Lo vio ayer: *führte*."], ["Er führte durch", "*Er* sería otra cosa. La pista es *die Spur*: *sie*."]]
      ]
    },
    38: {
      cambios: [
        ["langen", "neuen", "El techo que quieren hacer es largo, *langen*. *Neuen* es «nuevo»."],
        ["Sorgen", "Proteste", "Había preocupación, *Sorgen*. *Proteste* son protestas."],
        ["jetzt", "schon", "La ciudad lo planea ahora, *jetzt*. *Schon* es «ya»."],
        ["Regen", "Schnee", "Queda vacía con lluvia, *Regen*. *Schnee* es nieve."],
        ["plant", "prüft", "La ciudad lo planea, *plant*. *Prüft* es «lo está estudiando»."],
        ["wieder", "sogar", "Se oyen de nuevo, *wieder*. *Sogar* es «hasta»."]
      ],
      piezas: [
        ["begann eine", ["beginnt eine", "*Beginnt* es «empieza». Ya empezó: *begann*."], ["begann keine", "*Keine* sería que no empezó ningún estudio. Empezó uno: *eine*."]],
        ["Trotz der Sorgen", ["Trotz der Sorge", "Sería una sola preocupación. Dice *Sorgen*, varias."], ["Trotz ihrer Sorgen", "*Ihrer* es «sus preocupaciones». Dice *der*, «las», de muchos comerciantes."]],
        ["keinen Rückgang", ["einen Rückgang", "*Einen* sería que sí bajaron las ventas. No bajaron: *keinen*."], ["keinen Rundgang", "*Rundgang* es un recorrido. Una caída es *Rückgang*."]],
        ["Zur Lösung dieses Problems", ["Zur Lösung des Problems", "*Des* es «del problema». Dice «de este»: *dieses*."], ["Zur Lösung dieser Probleme", "Serían varios problemas. Es uno: *dieses*."]],
        ["den Bau eines", ["den Bau seines", "*Seines* es «de su techo». Dice «de un techo»: *eines*."], ["den Bau keines", "*Keines* sería no construir ninguno. Piensan en uno: *eines*."]],
        ["gerechnet hatte", ["gerechnet hat", "*Hat* es mirado desde hoy. Nadie lo había esperado antes: *hatte*."], ["gerechnet haben", "*Haben* es para varios. Con *niemand*, «nadie», va *hatte*."]]
      ]
    },
    40: {
      cambios: [
        ["Jetzt", "Heute", "La silla está ahora en el pasillo: *jetzt*. *Heute* es «hoy»."],
        ["drei", "zwei", "Pasaron tres horas, *drei*. *Zwei* es dos."],
        ["Also", "Dann", "*Also* es «así que», por eso. *Dann* es «después»."],
        ["zurückschicken", "umtauschen", "Quería devolverla por correo, *zurückschicken*. *Umtauschen* es cambiarla."],
        ["Flur", "Keller", "La silla está en el pasillo, *Flur*. *Keller* es el sótano."],
        ["Jacken", "Socken", "Sirve para camperas, *Jacken*. *Socken* son medias."]
      ],
      piezas: [
        ["lässt sich in", ["ließ sich in", "*Ließ* es «se pudo». El aviso lo promete siempre: *lässt*."], ["lässt sich nicht in", "Con *nicht* sería «no se puede armar en diez minutos». El aviso promete que sí."]],
        ["wusste ich", ["wusste er", "*Er* sería otro. El que armó la silla habla de sí: *ich*."], ["weiß ich", "*Weiß* es «sé», hoy. Fue a las tres horas: *wusste*."]],
        ["ließ sich", ["ließen sich", "*Ließen* sería para varios tornillos. Es uno solo: *ließ*."], ["ließ ich", "*Ließ ich* es «dejé». Es que el tornillo no se dejaba: *sich*."]],
        ["wollte ich", ["sollte ich", "*Sollte* es «tenía que». Fue su decisión: *wollte*."], ["wollte er", "*Er* sería otro. Habla de sí: *ich*."]],
        ["die Ware sei", ["die Ware ist", "*Ist* lo afirmaría él. *Sei* marca que es lo que decía la letra chica."], ["die Ware war", "*War* es «estaba, era». Es la regla escrita: *sei*."]],
        ["sich darauf", ["sich daran", "*Daran* es «pegado a eso». Sentarse es encima: *darauf*."], ["sich darunter", "*Darunter* es debajo. Sentarse es *darauf*."]]
      ]
    },
    41: {
      cambios: [
        ["Jahr", "Monat", "Las pérdidas fueron el año pasado, *Jahr*. *Monat* es mes."],
        ["dreißig", "dreizehn", "Treinta empleados, *dreißig*. *Dreizehn* es trece: cambia el final."],
        ["Tage", "Wochen", "En pocos días, *Tage*. *Wochen* son semanas."],
        ["Wendepunkt", "Höhepunkt", "Fue el punto en que todo cambió, *Wendepunkt*. *Höhepunkt* es el punto más alto."],
        ["Stelle", "Arbeit", "Dice que nadie pierde su puesto, *Stelle*. *Arbeit* es el trabajo."],
        ["Nachfrage", "Produktion", "Subió la demanda, *Nachfrage*. *Produktion* es la producción."]
      ],
      piezas: [
        ["der hohen", ["die hohen", "*Die* no va acá. Después de *aufgrund*, «a causa de», dice *der*."], ["der neuen", "*Neuen* es «nuevos». Los precios son altos: *hohen*."]],
        ["unserer Stadt", ["unsere Stadt", "*Unsere Stadt* sería la ciudad haciendo algo. «De nuestra ciudad» es *unserer*."], ["eurer Stadt", "*Eurer* es «la ciudad de ustedes». Es la nuestra: *unserer*."]],
        ["wollte die", ["sollte die", "*Sollte* es «debía». Era la intención de la empresa: *wollte*."], ["will die", "*Will* es «quiere», hoy. Fue al principio: *wollte*."]],
        ["Dem Bürgermeister", ["Der Bürgermeisterin", "Sería «según la intendenta». Es un hombre: *dem Bürgermeister*."], ["Den Bürgermeistern", "Serían varios intendentes. Es uno: *dem*."]],
        ["Statt einer", ["Statt eine", "Sin la *r* no es lo que dice: después de *statt* acá va *einer*."], ["Mit einer", "*Mit* es «con un cierre». Dice «en vez de»: *statt*."]],
        ["niemand verliert", ["jemand verliert", "*Jemand* es «alguien pierde». Nadie pierde: *niemand*."], ["niemand verlor", "*Verlor* es «nadie perdió». Habla de cómo quedan ahora: *verliert*."]]
      ]
    },
    42: {
      cambios: [
        ["freien", "festen", "Hablan de un día libre, *freien*. *Festen* es «fijo»."],
        ["Familien", "Leute", "Habla de las familias, *Familien*. *Leute* es gente."],
        ["sitzen", "stehen", "Alguien tendría que estar sentado, *sitzen*. *Stehen* es de pie."],
        ["immer", "auch", "Internet está siempre abierto, *immer*. *Auch* es «también»."],
        ["Standpunkt", "Kommentar", "No tiene una postura, *Standpunkt*. *Kommentar* es un comentario."],
        ["Einwand", "Hinweis", "Lo de internet es una objeción, *Einwand*. *Hinweis* es una indicación, un dato."]
      ],
      piezas: [
        ["das ist umstritten", ["das ist unbestritten", "*Unbestritten* es lo contrario: nadie lo discute."], ["das war umstritten", "*War* es «se discutía». Se discute todavía: *ist*."]],
        ["während die Gegner", ["während der Gegner", "*Der Gegner* sería uno solo. Son varios: *die*."], ["während ihre Gegner", "*Ihre* es «sus rivales». Dice *die*, «los que están en contra»."]],
        ["könnten Familien", ["können Familien", "*Können* es «pueden», de verdad. Es una posibilidad imaginada: *könnten*."], ["müssten Familien", "*Müssten* es «tendrían que». Sería poder comprar: *könnten*."]],
        ["müsste dann jemand", ["müsste dann niemand", "*Niemand* es «nadie». Alguien tendría que estar: *jemand*."], ["muss dann jemand", "*Muss* es «tiene que», como hecho. Es algo imaginado: *müsste*."]],
        ["vergessen hat", ["vergessen hatte", "*Hatte* es «se había olvidado», antes de otro pasado. Habla de cada domingo: *hat*."], ["gegessen hat", "*Gegessen* es «comido». Se la olvidó: *vergessen*."]],
        ["klingelt bei mir", ["klingelt bei dir", "*Dir* es «en tu casa». Toca en la del que habla: *mir*."], ["klingelt bei ihr", "*Ihr* es «en la casa de ella». Toca en la del que habla: *mir*."]]
      ]
    },
    43: {
      cambios: [
        ["anrufen", "schreiben", "Le reclama una llamada, *anrufen*. *Schreiben* es escribir."],
        ["fremde", "andere", "*Eine fremde Sprache* es un idioma extraño, extranjero. *Andere* es «otro»."],
        ["gern", "fast", "Hubiera querido creerle, *gern*. *Fast* es «casi»."],
        ["Tasche", "Jacke", "El celular sonó en el bolsillo, *Tasche*. *Jacke* es la campera."],
        ["lachte", "lächelte", "La madre se rio, *lachte*. *Lächelte* es «sonrió»."],
        ["Ausrede", "Erklärung", "Vino la excusa, *Ausrede*. *Erklärung* es una explicación."]
      ],
      piezas: [
        ["als wüsste er", ["als wisse er", "*Wisse* también se usa en la lengua, pero no es lo que dice: *wüsste*, con ü."], ["als wüsste sie", "*Sie* sería ella. Es el hermano: *er*."]],
        ["als wäre nichts", ["als war nichts", "*War* diría que de verdad no pasó nada. Es una pose: *wäre*."], ["als wäre nicht", "*Nicht* es «no». Dice «nada»: *nichts*."]],
        ["Du hättest", ["Du wärst", "*Du wärst* es «serías, habrías estado». Con *anrufen können* va *hättest*."], ["Ihr hättet", "*Ihr* le habla a varios. Le habla al hermano: *du*."]],
        ["Sprache spräche", ["Sprache sprach", "*Sprach* es «hablaba» de verdad. Es un «como si»: *spräche*."], ["Sprache spreche", "*Spreche* es «hablo» hoy. Es un «como si hablara»: *spräche*."]],
        ["Der Akku sei", ["Der Akku ist", "*Ist* daría la excusa por cierta. *Sei* marca que es lo que él dice."], ["Der Akku war", "*War* lo afirmaría como un hecho. Es lo que él cuenta: *sei*."]],
        ["bevor es kalt wird", ["bevor es kalt war", "*War* es «estaba». Todavía no se enfrió: *wird*."], ["bevor er kalt wird", "*Er* sería una cosa con *der*. Dice *es*: la comida en general."]]
      ]
    },
    44: {
      cambios: [
        ["Telefon", "Tisch", "Hablaron por teléfono, *Telefon*. *Tisch* es la mesa."],
        ["Abend", "Morgen", "Practicaban cada noche, *Abend*. *Morgen* es cada mañana."],
        ["Küche", "Wohnung", "Ensayaban en la cocina, *Küche*. *Wohnung* es el departamento."],
        ["Nachbarn", "Eltern", "Los hartos son los vecinos, *Nachbarn*. *Eltern* son los padres."],
        ["dreimal", "zweimal", "La pisó tres veces, *dreimal*. *Zweimal* es dos."],
        ["fünf", "vier", "La fiesta duró hasta las cinco, *fünf*. *Vier* es cuatro."]
      ],
      piezas: [
        ["um den heißen Brei", ["um den heißen Tee", "La frase hecha es con *Brei*, una papilla: dar vueltas sin ir al grano."], ["um das heiße Brot", "*Brot* es pan. La frase hecha es con *Brei*, la papilla."]],
        ["vor der Ehe", ["von der Ehe", "*Von der Ehe* es «del matrimonio». Se tiene miedo *vor* algo."], ["vor der Tür", "*Tür* es puerta. Habla del matrimonio: *Ehe*."]],
        ["vor dem Walzer", ["vor den Walzern", "Serían los valses, varios. Dice *dem*, el vals."], ["von dem Walzer", "*Von* es «del vals, sobre el vals». El miedo va con *vor*."]],
        ["drückten ihm", ["drückten ihr", "*Ihr* sería a ella. Le deseaban suerte a él: *ihm*."], ["drücken ihm", "*Drücken* es «le desean», hoy. Fue el día del casamiento: *drückten*."]],
        ["der Braut", ["die Braut", "Con *die* la novia sería la que hace algo. «A la novia» acá es *der*."], ["der Brust", "*Brust* es el pecho. La novia es *Braut*."]],
        ["sie drückte ein Auge zu", ["er drückte ein Auge zu", "*Er* sería él. La que hace la vista gorda es ella: *sie*."], ["sie drückte beide Augen zu", "*Beide* es «los dos». Dice *ein Auge*: hizo la vista gorda."]]
      ]
    },
    45: {
      cambios: [
        ["Mahnung", "Rechnung", "Reclama contra una intimación, *Mahnung*. *Rechnung* es una factura."],
        ["fristgerecht", "vollständig", "*Fristgerecht* es dentro del plazo. *Vollständig* es completo."],
        ["Nachbarin", "Kollegin", "El animal es de la vecina, *Nachbarin*. *Kollegin* es una compañera."],
        ["Bescheinigung", "Erklärung", "Adjunta una constancia, *Bescheinigung*. *Erklärung* es una declaración."],
        ["Vermieterin", "Anwältin", "La firma es de la dueña del departamento, *Vermieterin*. *Anwältin* es abogada."],
        ["umgehend", "schriftlich", "Pide respuesta enseguida, *umgehend*. *Schriftlich* es por escrito."]
      ],
      piezas: [
        ["In Ihrem Schreiben", ["In Ihren Schreiben", "*Ihren Schreiben* serían varias cartas. Habla de una: *Ihrem*."], ["In diesem Schreiben", "*Diesem* sería esta carta, la que él escribe. Habla de la de ellos: *Ihrem*."]],
        ["teilen Sie mir mit", ["teile ich Ihnen mit", "Sería «les comunico». Acá ellos le comunicaron a él."], ["teilten Sie mir mit", "*Teilten* es «me comunicaron». Dice en presente: *teilen*."]],
        ["bezahlt hätte", ["bezahlt habe", "*Habe* es otra forma de contar lo que dice otro. Pero se oye *hätte*, con *ä*."], ["bezahlt hätten", "*Hätten* sería «ustedes». El que no habría pagado es él: *hätte*."]],
        ["keinen Hund besitze", ["keine Hunde besitze", "Sería «no tengo perros». Dice *keinen Hund*, ninguno."], ["keinen Hund besitzen", "*Besitzen* sería para varios. Con *ich* va *besitze*."]],
        ["stehe ich Ihnen", ["stehen Sie mir", "Sería al revés: que ellos estén a su disposición."], ["stehe ich ihm", "*Ihm* es «a él». Le habla a quienes reciben la carta: *Ihnen*."]],
        ["erledigt hat", ["erledigt hätte", "*Hätte* sería «habría quedado». Pide que confirmen que quedó: *hat*."], ["erledigt wird", "*Wird* es «se va a resolver». Pide confirmar que ya está: *hat*."]]
      ]
    },
    46: {
      cambios: [
        ["Haustür", "Garage", "Estaba ante la puerta de calle, *Haustür*. *Garage* es la cochera."],
        ["lachte", "nickte", "La vecina se rio, *lachte*. *Nickte* es «asintió»."],
        ["März", "Mai", "Ya le pasó en marzo, *März*. *Mai* es mayo."],
        ["höflich", "freundlich", "Quería ser educado, *höflich*. *Freundlich* es amable."],
        ["sechs", "sieben", "Contó hasta las seis, *sechs*. *Sieben* es siete."],
        ["Jacke", "Tasche", "La llave estaba en la campera, *Jacke*. *Tasche* es bolsillo o bolso."]
      ],
      piezas: [
        ["fragte mich", ["fragte ich", "Sería «pregunté yo». La que pregunta es la vecina: *mich*."], ["fragt mich", "*Fragt* es «me pregunta». Es un recuerdo: *fragte*."]],
        ["meinen Schlüssel", ["meine Schlüssel", "*Meine* serían varias llaves. Es una: *meinen*."], ["deinen Schlüssel", "*Deinen* es «tu llave». Es la suya: *meinen*."]],
        ["jedem passieren", ["keinem passieren", "*Keinem* es «a nadie». Se defiende: le pasa a cualquiera, *jedem*."], ["jedem passiert", "*Passiert* es «le pasó». Con *kann* va *passieren*."]],
        ["Ihnen ist das", ["Ihnen war das", "*War* no es lo que dice: ella usa *ist … passiert*."], ["Ihm ist das", "*Ihm* sería «a él». Le habla a usted: *Ihnen*."]],
        ["ich mache uns", ["ich mache mir", "*Mir* sería «me hago». El té es para los dos: *uns*."], ["ich mache euch", "*Euch* sería solo para ustedes. Ella también toma: *uns*."]],
        ["von ihrer Zeit", ["vor ihrer Zeit", "*Vor* es «antes de su época». Contó sobre esa época: *von*."], ["von seiner Zeit", "*Seiner* sería la época de él. Es la de ella: *ihrer*."]]
      ]
    },
    47: {
      cambios: [
        ["Zug", "Bus", "La culpa no fue del tren, *Zug*. *Bus* es el colectivo."],
        ["Kaffee", "Tee", "No hubo tiempo para un café, *Kaffee*. *Tee* es té."],
        ["Schwester", "Mutter", "El documento lo dejó la hermana, *Schwester*. *Mutter* es la madre."],
        ["Küchentisch", "Schreibtisch", "Estaba en la mesa de la cocina, *Küchentisch*. *Schreibtisch* es el escritorio."],
        ["lange", "kurz", "Lo miró un rato largo, *lange*. *Kurz* es un momentito."],
        ["dreimal", "zweimal", "Lo vio tres veces, *dreimal*. *Zweimal* es dos."]
      ],
      piezas: [
        ["hatte ich den Wecker", ["hatte er den Wecker", "*Er* sería otro. La culpa es del que habla: *ich*."], ["habe ich den Wecker", "*Habe* es mirado desde hoy. Cuenta lo que no había hecho: *hatte*."]],
        ["an diesem Morgen", ["an jedem Morgen", "*Jedem* es «cada mañana». Fue esa sola: *diesem*."], ["an diesem Abend", "*Abend* es la noche. Fue a la mañana: *Morgen*."]],
        ["Meinen Ausweis", ["Mein Ausweis", "*Mein Ausweis* sería si el documento hiciera algo. Lo dejó la hermana: *meinen*."], ["Deinen Ausweis", "*Deinen* es «tu documento». Es el del que habla: *meinen*."]],
        ["vor der Prüferin", ["vor dem Prüfer", "*Dem Prüfer* sería un examinador. Es una mujer."], ["von der Prüferin", "*Von* es «de la examinadora». Estaba delante: *vor*."]],
        ["hatte ich ihn", ["hatte ich sie", "*Sie* sería una cosa con *die*. El documento es *der Ausweis*: *ihn*."], ["hatte er ihn", "*Er* sería otro. Habla de sí: *ich*."]],
        ["Sie habe ich", ["Sie hat er", "Sería «a usted la vio él». La que vio es ella misma: *ich*."], ["Ihn habe ich", "*Ihn* sería «a él», otro. Le habla a la persona de enfrente: *Sie*."]]
      ]
    },
    48: {
      cambios: [
        ["Unabhängigkeit", "Familie", "Estaba orgullosa de su independencia, *Unabhängigkeit*. *Familie* es familia."],
        ["Nachbarin", "Nachricht", "Le daba curiosidad cada vecina, *Nachbarin*. *Nachricht* es noticia."],
        ["wütend", "traurig", "La ponía furiosa, *wütend*. *Traurig* es triste."],
        ["Ärzten", "Hunden", "Les tenía miedo a los médicos, *Ärzte*. *Hunde* son perros."],
        ["Dorf", "Haus", "Extrañaba el pueblo, *Dorf*. *Haus* es la casa."],
        ["Ruhe", "Kraft", "Le envidiaban la calma, *Ruhe*. *Kraft* es fuerza."]
      ],
      piezas: [
        ["stolz auf ihre", ["stolz auf seine", "*Seine* sería algo de él. Era de ella: *ihre*."], ["stolz auf unsere", "*Unsere* es «nuestra». Era la de ella: *ihre*."]],
        ["mit dem Alter", ["mit den Alten", "*Die Alten* son los viejos. Habla de la edad: *das Alter*."], ["mit ihrem Alter", "*Ihrem* es «su edad». Dice *dem*, «la edad»."]],
        ["wenn jemand sie", ["wenn niemand sie", "*Niemand* es «nadie». Le molestaba que alguien lo hiciera: *jemand*."], ["wenn jemand sich", "*Sich* sería que se trata a sí mismo. La tratada es ella: *sie*."]],
        ["nicht an Mitleid", ["nicht am Mitleid", "*Am* es «en la lástima», una en particular. Dice *an*, en general."], ["nichts an Mitleid", "*Nichts* es «nada». Dice «no»: *nicht*."]],
        ["mit den Jahren", ["mit dem Jahr", "Sería «con el año». Es con el paso de los años: *den Jahren*."], ["seit den Jahren", "*Seit* es «desde los años». Es «a medida que pasaban»: *mit*."]],
        ["bin ich mir", ["war ich mir", "*War* es «era». Se da cuenta ahora: *bin*."], ["ist er sich", "Sería «él tiene claro». Habla de sí: *ich … mir*."]]
      ]
    },
    49: {
      cambios: [
        ["gern", "oft", "A los gatos les gusta, *gern*. *Oft* es «seguido»."],
        ["Sicherheit", "Wärme", "Les dan seguridad, *Sicherheit*. *Wärme* es calor."],
        ["Untersuchung", "Beobachtung", "Es un estudio, *Untersuchung*. *Beobachtung* es una observación."],
        ["schneller", "besser", "Se adaptaban más rápido, *schneller*. *Besser* es mejor."],
        ["neunzehn", "neunzig", "Fueron diecinueve animales, *neunzehn*. *Neunzig* es noventa: cambia el final."],
        ["teure", "neue", "El juguete es caro, *teure*. *Neue* es nuevo."]
      ],
      piezas: [
        ["der Frage", ["die Frage", "Con *nachgehen*, «investigar», la pregunta va con *der*, no con *die*."], ["den Fragen", "Serían varias preguntas. Es una: *der*."]],
        ["wird angenommen", ["wurde angenommen", "*Wurde* es «se supuso», antes. Se supone hoy: *wird*."], ["wird angekommen", "*Angekommen* es «llegado». Suponer es *annehmen*."]],
        ["den Tieren", ["dem Tier", "Sería un solo animal. Habla de ellos en general: *den Tieren*."], ["der Tiere", "*Der Tiere* es «de los animales». La seguridad se la dan a ellos: *den*."]],
        ["gewöhnten sich", ["gewöhnen sich", "*Gewöhnen* es «se acostumbran», siempre. Cuenta lo que pasó: *gewöhnten*."], ["gewöhnten sie", "*Sie* sería que acostumbraban a otros. Se acostumbraron solos: *sich*."]],
        ["Es sei", ["Es ist", "*Es ist* sería lo común. El texto, muy formal, dice *es sei*."], ["Es wird", "*Wird* es «va a ser» o «se hace». Dice *sei*."]],
        ["geliefert wurde", ["geliefert wird", "*Wird* es «se entrega», en general. Ese juguete ya llegó: *wurde*."], ["geliefert worden", "*Worden* necesita otra palabra al lado, como *ist*. Dice *wurde*."]]
      ]
    },
    50: {
      cambios: [
        ["Beispiel", "Fall", "Lo muestra con un ejemplo, *Beispiel*. *Fall* es un caso."],
        ["viele", "manche", "Dice muchas tareas, *viele*. *Manche* es «algunas»."],
        ["später", "sofort", "Para tacharlas más tarde, *später*. *Sofort* es enseguida."],
        ["gerade", "heute", "*Gerade* es «en este momento». *Heute* es hoy."],
        ["Fazit", "Urteil", "Es la conclusión, *Fazit*. *Urteil* es un juicio, una opinión."],
        ["beste", "einzige", "Es la mejor prueba, *beste*. *Einzige* es la única."]
      ],
      piezas: [
        ["geht der Frage nach", ["ging der Frage nach", "*Ging* es «investigó». El resumen está en presente: *geht*."], ["geht der Frage vor", "*Vorgehen* es otra cosa: proceder. Investigar es *nachgehen*."]],
        ["unterscheidet sie", ["unterschied sie", "*Unterschied* es «distinguió». Está en presente: *unterscheidet*."], ["unterscheiden sie", "*Unterscheiden* es para varios. La autora es una: *unterscheidet*."]],
        ["Letztere sind es", ["Letztere sind sie", "*Sie* cambia la frase. *Sind es* es «lo son»: tranquilos de verdad."], ["Letzterer ist es", "Sería uno solo. Habla de un grupo: *sind*."]],
        ["Wer eine Liste hat", ["Wer keine Liste hat", "*Keine* sería el que no tiene lista. Dice *eine*."], ["Wer eine Liste hatte", "*Hatte* es «tenía». Es una regla general: *hat*."]],
        ["damit man sie", ["damit man sich", "*Sich* sería tacharse uno mismo. Se tachan las tareas: *sie*."], ["damit man ihn", "*Ihn* sería una cosa con *der*. Las tareas son *sie*."]],
        ["womit sie wohl", ["womit er wohl", "*Er* sería un hombre. La que tiene razón es la autora: *sie*."], ["womit sie doch", "*Doch* sería «con lo cual sí». Dice *wohl*, «seguramente»."]]
      ]
    },
    51: {
      cambios: [
        ["gelernt", "gemerkt", "Dice que aprendió, *gelernt*. *Gemerkt* es «me di cuenta»."],
        ["bestellte", "kaufte", "Lo pidió, *bestellte*. *Kaufte* es «compré»."],
        ["älterer", "netter", "Saluda un señor mayor, *älterer*. *Netter* es amable."],
        ["Frauen", "Männer", "Charlaban dos mujeres, *Frauen*. *Männer* son hombres."],
        ["Vielfalt", "Mischung", "Habla de la variedad, *Vielfalt*. *Mischung* es mezcla."],
        ["Wörter", "Namen", "Quien sabe las palabras, *Wörter*. *Namen* son nombres."]
      ],
      piezas: [
        ["hieß es noch", ["heißt es noch", "*Heißt* es «se dice», hoy. Cuenta el viaje: *hieß*."], ["hieß er noch", "*Er* sería «se llamaba él». Es «se decía»: *es*."]],
        ["begrüßte mich", ["begrüßte ich", "Sería «saludé yo». El que saluda es el señor: *mich*."], ["begrüßt mich", "*Begrüßt* es «me saluda». Fue en el viaje: *begrüßte*."]],
        ["aus dem Brötchen", ["aus den Brötchen", "Serían varios panes. Habla de uno: *dem*."], ["aus einem Brötchen", "*Einem* es «un pan». Habla de aquel pan: *dem*."]],
        ["hieß sie dann", ["hieß er dann", "*Er* sería algo con *der*. Habla de *die Semmel*: *sie*."], ["hießen sie dann", "*Hießen* sería para varios. Habla de un pan: *hieß*."]],
        ["als ich sie ansprach", ["als ich ihn ansprach", "*Ihn* sería un solo hombre. Les habló a las dos: *sie*."], ["als er sie ansprach", "*Er* sería otro. El que habló es el que cuenta: *ich*."]],
        ["hätte mich das", ["hat mich das", "*Hat* diría que sí pasó. Es «me habría»: *hätte*."], ["hätte mir das", "*Mir* no va con esta idea: a quién le da inseguridad es *mich*."]]
      ]
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
