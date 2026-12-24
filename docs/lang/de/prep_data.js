/*
 * Fichas de preposiciones del alemán: la explicación completa y ordenada de
 * cada una, para estudiar y consultar.  Qué significa, qué caso pide, con
 * qué artículos se junta, con qué se usa y cuándo, qué verbos la piden, las
 * expresiones fijas y la trampa del castellano; al final, unas preguntas
 * sobre lo que la propia ficha explica.
 *
 * Dice lo mismo que los duelos (duelli_data.js: im o in dem, zum o zur, an o
 * auf, in die o nach, aus o von, nach o zu…) y que los dibujos
 * (mapas_data.js).
 *
 * p: la preposición; week: la semana en que el curso la enseña por primera
 * vez (en usos, la semana en que ese uso ya se entiende); es: equivalentes;
 * idea: lo que tienen en común sus usos; caso: qué caso pide y cuándo;
 * junta: [artículo, contracción]; usos: t (el uso), con (con qué se usa),
 * cuando, ex; verbos: [verbo, castellano, ejemplo]; fijas; ojo; q: s (la
 * oración con ___), a (la correcta), o (las opciones), u (índice del uso),
 * why.
 */
(function (root) {
  "use strict";
  root.PREP_DATA = { preps: [

    /* ------------------------------------------------- las de dos casos */
    { p: "in", vin: "p-en", week: 2, es: "en, adentro de, a",
      idea: "Adentro: de un lugar, de un período o de un plazo.",
      caso: "Dos casos: dativo si estás adentro (wo?: *im Park*), acusativo si vas hacia adentro (wohin?: *in den Park*). Con tiempo, siempre dativo.",
      junta: [["dem", "im", 14], ["das", "ins", 14]],
      usos: [
        { t: "Estar en una ciudad o un país", con: "ciudades y países sin artículo", cuando: "Cuando vivís o estás ahí. Va sin artículo.", week: 2,
          ex: [["Meine Schwester wohnt *in* Wien.", "Mi hermana vive en Viena."], ["*In* Argentinien isst man spät zu Abend.", "En Argentina se cena tarde."]] },
        { t: "Estar adentro de un lugar", con: "habitaciones, edificios, parques, países con artículo; bolsos, cajones", cuando: "Cuando algo está ahí o se mueve sin salir (wo?): dativo.", week: 14,
          ex: [["Der Pass ist *in der* Tasche.", "El pasaporte está en el bolso."], ["Die Kinder laufen *im* Park.", "Los chicos corren por el parque."], ["Er arbeitet *in der* Schweiz.", "Trabaja en Suiza."]] },
        { t: "Ir hacia adentro", con: "los mismos lugares, con verbos como gehen, fahren, legen, stellen", cuando: "Cuando hay un destino (wohin?): acusativo. También con los países con artículo.", week: 14,
          ex: [["Heute Abend gehen wir *ins* Theater.", "Esta noche vamos al teatro."], ["Meine Eltern fliegen *in die* Türkei.", "Mis viejos vuelan a Turquía."], ["Leg das Handy *in die* Schublade!", "¡Poné el celular en el cajón!"]] },
        { t: "En un mes, una estación, una semana", con: "meses y estaciones (im), semanas (in der), y la noche: in der Nacht", cuando: "Para decir cuándo, con un período largo. Siempre dativo.", week: 6,
          ex: [["*Im* Mai habe ich Geburtstag.", "En mayo cumplo años."], ["*In der* Nacht ist es hier sehr ruhig.", "De noche acá está muy tranquilo."]] },
        { t: "Dentro de un plazo", con: "minutos, días, semanas, años", cuando: "Para decir cuánto falta, contando desde ahora: dativo.", week: 14,
          ex: [["Der Zug kommt *in* zehn Minuten.", "El tren llega en diez minutos."], ["*In* einem Monat ziehen wir um.", "Dentro de un mes nos mudamos."]] }
      ],
      verbos: [
        ["sich verlieben in (+ Akk.)", "enamorarse de", "Er hat sich *in* seine Nachbarin verliebt."],
        ["verliebt in (+ Akk.)", "enamorado de", "Sie ist *in* Lukas verliebt."]
      ],
      fijas: [["im Moment", "por ahora, en este momento"], ["im Internet", "en internet"], ["in Ordnung", "está bien, en orden"], ["in Ruhe", "tranquilo, en paz"], ["im Ernst", "en serio"], ["ins Bett gehen", "irse a dormir"]],
      ojo: "Nuestro «en» no siempre es *in*: en la mesa es *auf dem Tisch*; en la pared, *an der Wand*; el lunes, *am Montag*; en colectivo, *mit dem Bus*. El año va solo: *2019*. Y no se junta cuando señala o es un relativo: *in dem Haus, das du meinst*; *das Hotel, in dem wir gewohnt haben*.",
      q: [
        { s: "Paul und Anna wohnen ___ Rosario.", a: "in", o: ["in", "nach", "am"], u: 0, why: "Viven ahí, en una ciudad sin artículo: *in*. *nach* es para ir." },
        { s: "Die Milch steht noch ___ Kühlschrank.", a: "im", o: ["im", "ins", "in den"], u: 1, why: "Está adentro, quieta (wo?): dativo, *in dem* = *im*." },
        { s: "Meine Tante wohnt seit einem Jahr ___ Schweiz.", a: "in der", o: ["in der", "in die", "nach"], u: 1, why: "Vive ahí (wo?): dativo de *die Schweiz* → *in der*." },
        { s: "Kommst du heute Abend mit ___ Kino?", a: "ins", o: ["ins", "im", "am"], u: 2, why: "Es adónde van (wohin?): acusativo, *in das* = *ins*." },
        { s: "Im Sommer fliegen wir ___ USA.", a: "in die", o: ["in die", "nach", "in den"], u: 2, why: "*die USA* lleva artículo (plural) y vas hacia ahí: *in die*, no *nach*." },
        { s: "___ Juli arbeite ich nicht.", a: "Im", o: ["Im", "Am", "Ins"], u: 3, why: "Con los meses va *im*; *am* es para los días." },
        { s: "Es ist 8:55 Uhr. Der Kurs fängt ___ fünf Minuten an.", a: "in", o: ["in", "vor", "seit"], u: 4, why: "Todavía falta: dentro de cinco minutos → *in*." }
      ] },

    { p: "an", vin: "p-frente", week: 6, es: "en, junto a, a",
      idea: "Pegado a algo: a un borde, a una pared, a un día.",
      caso: "Dos casos: dativo si estás ahí (wo?: *am Fenster*), acusativo si vas hasta ahí (wohin?: *ans Fenster*). Con tiempo, dativo; con un verbo, el caso se aprende con el verbo.",
      junta: [["dem", "am", 14], ["das", "ans", 14]],
      usos: [
        { t: "El día y la parte del día", con: "días, fechas, el fin de semana, am Morgen, am Abend", cuando: "Para decir qué día o en qué momento del día. Siempre *am*.", week: 6,
          ex: [["*Am* Montag arbeite ich nicht.", "El lunes no trabajo."], ["*Am* Abend lese ich gern.", "A la noche me gusta leer."]] },
        { t: "Estar pegado a algo o en el borde", con: "la pared, la ventana, la puerta, la parada; el mar, los ríos, los lagos", cuando: "Cuando algo está junto a eso, sin estar adentro ni arriba (wo?): dativo.", week: 14,
          ex: [["Das Bild hängt *an der* Wand.", "El cuadro está en la pared."], ["Köln liegt *am* Rhein.", "Colonia queda sobre el Rin."], ["Wir treffen uns *an der* Haltestelle.", "Nos encontramos en la parada."]] },
        { t: "Ir hasta ahí o poner ahí", con: "los mismos lugares, con gehen, fahren, hängen, stellen", cuando: "Cuando hay un destino (wohin?): acusativo.", week: 14,
          ex: [["Wir fahren *ans* Meer.", "Vamos al mar."], ["Ich hänge den Spiegel *an die* Wand.", "Cuelgo el espejo en la pared."]] },
        { t: "Lo más: am schönsten", con: "el superlativo después del verbo", cuando: "Cuando decís «es el más…» sin un sustantivo detrás.", week: 16,
          ex: [["Im Juli ist es *am* heißesten.", "En julio es cuando más calor hace."], ["Oma kocht *am* besten.", "La abuela es la que mejor cocina."]] },
        { t: "Con verbos y adjetivos fijos", con: "denken, sich erinnern (acusativo); teilnehmen, interessiert (dativo)", cuando: "Cuando el verbo la pide: se aprende con él, junto con el caso.", week: 22,
          ex: [["Ich denke oft *an* dich.", "Pienso mucho en vos."], ["Sie nimmt *an* einem Kurs teil.", "Participa en un curso."]] }
      ],
      verbos: [
        ["denken an (+ Akk.)", "pensar en", "Ich denke oft *an* meine Eltern."],
        ["sich erinnern an (+ Akk.)", "acordarse de", "Erinnerst du dich *an* unseren Lehrer?"],
        ["teilnehmen an (+ Dat.)", "participar en", "Viele nehmen *an* der Diskussion teil."],
        ["interessiert an (+ Dat.)", "interesado en", "Ich bin *an* dem Job interessiert."],
        ["glauben an (+ Akk.)", "creer en", "Sie glaubt *an* den Fortschritt."],
        ["gewöhnt an (+ Akk.)", "acostumbrado a", "Ich bin *an* den Lärm gewöhnt."]
      ],
      fijas: [["am Anfang", "al principio"], ["am Ende", "al final"], ["am Telefon", "por teléfono, al teléfono"], ["an deiner Stelle", "en tu lugar"], ["am besten", "lo mejor es…"]],
      ojo: "La noche cerrada es la excepción: *in der Nacht*, no *am*. Los meses y las estaciones van con *im*. En la pared es *an der Wand*, nunca *auf*. Y no se junta cuando señala o es un relativo: *der Tag, an dem wir uns kennengelernt haben*.",
      q: [
        { s: "___ Samstag gehen wir tanzen.", a: "Am", o: ["Am", "Im", "Um"], u: 0, why: "Con los días va *am*. *im* es para meses y estaciones; *um*, para la hora." },
        { s: "Das Foto von Oma hängt ___ Wand.", a: "an der", o: ["an der", "an die", "auf der"], u: 1, why: "Ya está colgada ahí (wo?): dativo. Y en la pared es siempre *an*." },
        { s: "Hamburg liegt ___ Elbe.", a: "an der", o: ["an der", "in der", "an die"], u: 1, why: "La ciudad queda junto al río, no adentro: *an* + dativo, *die Elbe* → *an der*." },
        { s: "Stell den Tisch bitte ___ Fenster!", a: "ans", o: ["ans", "am", "ins"], u: 2, why: "La mesa va hasta ahí (wohin?): acusativo, *an das* = *ans*." },
        { s: "Im Januar ist es in Argentinien ___ heißesten.", a: "am", o: ["am", "im", "an dem"], u: 3, why: "Superlativo después de *sein*: *am …-sten*, siempre junto." },
        { s: "Ich denke gern ___ den Urlaub in Chile.", a: "an", o: ["an", "auf", "in"], u: 4, why: "*denken an* + acusativo: pensar **en**." },
        { s: "Erinnerst du dich noch ___ deine erste Lehrerin?", a: "an", o: ["an", "von", "auf"], u: 4, why: "*sich erinnern an*: el «de» de «acordarse de» no es *von*." }
      ] },

    { p: "auf", vin: "p-sobre", week: 14, es: "sobre, arriba de, en, a",
      idea: "Arriba de una superficie, o de cara a algo que esperás.",
      caso: "Dos casos: dativo si está encima (wo?: *auf dem Tisch*), acusativo si va a parar encima (wohin?: *auf den Tisch*). Con *warten*, *sich freuen*, *stolz* y casi todos los verbos, acusativo.",
      junta: [["das", "aufs"]],
      usos: [
        { t: "Estar arriba, apoyado", con: "la mesa, la silla, el piso, la cama, el sillón", cuando: "Cuando algo está encima de una superficie (wo?): dativo.", week: 14,
          ex: [["Die Schlüssel liegen *auf dem* Tisch.", "Las llaves están en la mesa."], ["Die Katze schläft *auf dem* Sofa.", "La gata duerme en el sillón."]] },
        { t: "Poner arriba", con: "las mismas superficies, con legen, stellen, setzen", cuando: "Cuando algo va a parar encima (wohin?): acusativo.", week: 14,
          ex: [["Ich lege das Buch *auf den* Stuhl.", "Pongo el libro en la silla."], ["Er setzt das Kind *aufs* Sofa.", "Sienta al nene en el sillón."]] },
        { t: "Con verbos y adjetivos fijos", con: "warten, sich freuen, hoffen; stolz, sauer", cuando: "Cuando el verbo o el adjetivo la pide: con acusativo.", week: 22,
          ex: [["Wir warten *auf den* Bus.", "Esperamos el colectivo."], ["Ich freue mich *auf* Samstag.", "Tengo ganas de que llegue el sábado."], ["Sie ist stolz *auf* ihren Sohn.", "Está orgullosa de su hijo."]] },
        { t: "Fiestas, mercados y lugares abiertos", con: "die Party, der Markt, das Land (el campo), die Straße", cuando: "Con eventos y espacios sin techo: dativo si estás, acusativo si vas.", week: 20,
          ex: [["Am Samstag gehen wir *auf eine* Party.", "El sábado vamos a una fiesta."], ["Meine Großeltern wohnen *auf dem* Land.", "Mis abuelos viven en el campo."]] },
        { t: "En un idioma", con: "auf Deutsch, auf Spanisch", cuando: "Para decir en qué idioma está o se dice algo. Sin artículo.", week: 20,
          ex: [["Das Formular ist nur *auf* Deutsch.", "El formulario está solo en alemán."], ["Wie heißt das *auf* Spanisch?", "¿Cómo se dice eso en castellano?"]] }
      ],
      verbos: [
        ["warten auf (+ Akk.)", "esperar", "Ich warte *auf* meine Schwester."],
        ["sich freuen auf (+ Akk.)", "esperar con ganas", "Wir freuen uns *auf* den Urlaub."],
        ["antworten auf (+ Akk.)", "contestar (algo)", "Er hat nicht *auf* meine Mail geantwortet."],
        ["hoffen auf (+ Akk.)", "esperar, tener la esperanza de", "Alle hoffen *auf* gutes Wetter."],
        ["achten auf (+ Akk.)", "prestar atención a", "Achten Sie bitte *auf* die Uhrzeit!"],
        ["stolz auf (+ Akk.)", "orgulloso de", "Ich bin stolz *auf* dich."],
        ["sauer auf (+ Akk.)", "enojado con", "Bist du sauer *auf* mich?"]
      ],
      fijas: [["auf jeden Fall", "seguro, en todo caso"], ["auf keinen Fall", "de ninguna manera"], ["auf einmal", "de golpe"], ["auf dem Weg", "en camino"], ["Auf Wiedersehen!", "¡Hasta luego!"]],
      ojo: "*auf* es para lo horizontal; en lo vertical va *an*: *an der Wand*. «Esperar» lleva siempre *auf*, aunque en castellano no haya nada: *Ich warte auf den Bus*. Y *sich freuen auf* mira a lo que viene; lo que ya tenés va con *über*. *aufs* es sobre todo de la charla.",
      q: [
        { s: "Dein Handy liegt dort ___ Tisch.", a: "auf dem", o: ["auf dem", "auf den", "an dem"], u: 0, why: "Está apoyado encima (wo?): *auf* + dativo." },
        { s: "Leg die Zeitung bitte ___ Tisch!", a: "auf den", o: ["auf den", "auf dem", "in den"], u: 1, why: "La ponés ahí (wohin?): acusativo, *der Tisch* → *den*." },
        { s: "Seit einer Stunde warten wir ___ den Zug.", a: "auf", o: ["auf", "für", "an"], u: 2, why: "*warten auf* + acusativo: «esperar» la pide siempre." },
        { s: "Mein Vater ist sehr stolz ___ mich.", a: "auf", o: ["auf", "von", "an"], u: 2, why: "*stolz auf*: el «de» de «orgulloso de» no es *von*." },
        { s: "Kommst du am Freitag mit ___ Party?", a: "auf die", o: ["auf die", "auf der", "an die"], u: 3, why: "Vas a un evento: *auf* + acusativo, *die Party*." },
        { s: "Meine Tante wohnt gern ___ Land, nicht in der Stadt.", a: "auf dem", o: ["auf dem", "aufs", "ins"], u: 3, why: "«En el campo» es *auf dem Land*: vive ahí, dativo." },
        { s: "Die Mail vom Amt ist leider nur ___ Deutsch.", a: "auf", o: ["auf", "mit", "an"], u: 4, why: "En un idioma: *auf Deutsch*." }
      ] },

    /* ------------------------------------------ siempre con dativo */
    { p: "zu", vin: "p-a", week: 9, es: "a, a lo de, para",
      idea: "Hacia una persona, un lugar o una ocasión: la meta, no el adentro.",
      caso: "Siempre dativo, haya movimiento o no.",
      junta: [["dem", "zum", 20], ["der", "zur", 20]],
      usos: [
        { t: "A un lugar de la ciudad", con: "la estación, el banco, el correo, la parada, el trabajo", cuando: "Cuando vas a un punto de la ciudad: zum (der, das) o zur (die).", week: 9,
          ex: [["Wie komme ich *zum* Bahnhof?", "¿Cómo llego a la estación?"], ["Ich fahre mit dem Bus *zur* Arbeit.", "Voy al trabajo en colectivo."]] },
        { t: "A lo de una persona", con: "nombres, familia, médicos, profesionales", cuando: "Cuando vas a ver a alguien. Con un nombre, sin artículo.", week: 20,
          ex: [["Morgen gehe ich *zum* Zahnarzt.", "Mañana voy al dentista."], ["Kommst du heute *zu* mir?", "¿Venís hoy a casa?"], ["Wir fahren *zu* Anna.", "Vamos a lo de Anna."]] },
        { t: "Para una ocasión o una comida", con: "cumpleaños, casamientos, desayuno, cena", cuando: "Cuando decís con qué motivo o qué comés en esa comida.", week: 13,
          ex: [["Was schenkst du ihr *zum* Geburtstag?", "¿Qué le regalás para el cumpleaños?"], ["*Zum* Frühstück gibt es Brötchen.", "De desayuno hay pancitos."]] },
        { t: "Para hacer algo", con: "un verbo usado como sustantivo: das Lesen, das Kochen", cuando: "Cuando decís para qué usás o necesitás algo: siempre zum.", week: 23,
          ex: [["*Zum* Lesen brauche ich eine Brille.", "Para leer necesito anteojos."], ["Hier ist kein Platz *zum* Tanzen.", "Acá no hay lugar para bailar."]] },
        { t: "Con verbos y adjetivos fijos", con: "gratulieren, einladen, gehören, passen; bereit", cuando: "Cuando el verbo la pide.", week: 22,
          ex: [["Sie lädt uns *zum* Essen ein.", "Nos invita a comer."], ["Ich gratuliere dir *zur* Hochzeit!", "¡Te felicito por el casamiento!"]] }
      ],
      verbos: [
        ["einladen zu", "invitar a", "Paul hat mich *zu* seiner Party eingeladen."],
        ["gratulieren zu", "felicitar por", "Wir gratulieren dir *zum* neuen Job!"],
        ["gehören zu", "formar parte de", "Der Hund gehört *zur* Familie."],
        ["passen zu", "combinar con, ir bien con", "Die Schuhe passen gut *zu* dem Rock."],
        ["führen zu", "llevar a, causar", "Der Streik führt *zu* langen Wartezeiten."],
        ["bereit zu", "dispuesto a", "Ich bin *zu* allem bereit."]
      ],
      fijas: [["zu Hause", "en casa"], ["zu Fuß", "a pie"], ["zum Beispiel", "por ejemplo"], ["zum Glück", "por suerte"], ["zum ersten Mal", "por primera vez"]],
      ojo: "A una ciudad, a un país o a casa no es *zu*, es *nach*: *nach Berlin, nach Hause*. *zu Hause* es **estar** en casa. Y para estar en lo de alguien va *bei*: *Ich gehe zu Anna*, pero *Ich bin bei Anna*.",
      q: [
        { s: "Entschuldigung, wie komme ich ___ Bahnhof?", a: "zum", o: ["zum", "zur", "nach"], u: 0, why: "Un lugar de la ciudad, masculino: *zu dem* = *zum*." },
        { s: "Ich muss heute noch ___ Post.", a: "zur", o: ["zur", "zum", "nach"], u: 0, why: "Un lugar de la ciudad, femenino: *zu der* = *zur*." },
        { s: "Du hast Fieber? Geh doch ___ Arzt!", a: "zum", o: ["zum", "beim", "nach"], u: 1, why: "Vas a ver a una persona: *zu*. *beim Arzt* es estar ahí." },
        { s: "Mein Bruder fährt am Sonntag ___ Anna.", a: "zu", o: ["zu", "bei", "nach"], u: 1, why: "Va a lo de alguien: *zu*, sin artículo con el nombre." },
        { s: "Was schenkst du Paul ___ Geburtstag?", a: "zum", o: ["zum", "zur", "beim"], u: 2, why: "Para una ocasión: *zu*; *der Geburtstag* → *zum*." },
        { s: "___ Kochen brauche ich mehr Zeit.", a: "Zum", o: ["Zum", "Um", "Für"], u: 3, why: "Para hacer algo, con el verbo como sustantivo: *zum Kochen*." },
        { s: "Lukas hat uns alle ___ Hochzeit eingeladen.", a: "zur", o: ["zur", "an die", "in die"], u: 4, why: "*einladen zu*: invitar a; *die Hochzeit* → *zur*." }
      ] },

    { p: "nach", vin: "p-para", week: 8, es: "a, hacia; después de; según",
      idea: "Hacia adelante: rumbo a una ciudad, o después en el tiempo.",
      caso: "Siempre dativo; con ciudades, países y *Hause* va sin artículo.",
      junta: [],
      usos: [
        { t: "A una ciudad o un país", con: "ciudades, países y continentes sin artículo", cuando: "Cuando viajás hacia ahí o mandás algo.", week: 12,
          ex: [["Wir fliegen *nach* Chile.", "Volamos a Chile."], ["Ist das der Zug *nach* Köln?", "¿Este es el tren a Colonia?"]] },
        { t: "Después de", con: "comidas, el trabajo, un hecho", cuando: "Cuando algo pasa más tarde que otra cosa.", week: 20,
          ex: [["*Nach dem* Essen trinken wir Kaffee.", "Después de comer tomamos café."], ["*Nach der* Arbeit gehe ich schwimmen.", "Después del trabajo voy a nadar."]] },
        { t: "A casa y hacia un lado", con: "nach Hause, nach links, nach rechts, nach oben, nach unten", cuando: "Fórmulas de dirección, sin artículo.", week: 14,
          ex: [["Ich gehe jetzt *nach* Hause.", "Me voy a casa."], ["Kommt bitte *nach* oben!", "¡Suban, por favor!"]] },
        { t: "La hora pasada", con: "minutos y cuartos", cuando: "Para decir «y diez», «y cuarto».", week: 8,
          ex: [["Es ist zehn *nach* acht.", "Son las ocho y diez."], ["Der Kurs fängt um Viertel *nach* sieben an.", "El curso empieza a las siete y cuarto."]] },
        { t: "Con verbos fijos", con: "fragen, suchen", cuando: "Cuando preguntás por algo o lo buscás.", week: 22,
          ex: [["Er fragt *nach dem* Weg.", "Pregunta por el camino."], ["Die Polizei sucht *nach dem* Auto.", "La policía busca el auto."]] }
      ],
      verbos: [
        ["fragen nach", "preguntar por", "Eine Frau hat *nach* dir gefragt."],
        ["suchen nach", "buscar", "Wir suchen *nach* einer Lösung."],
        ["sich sehnen nach", "extrañar, anhelar", "Er sehnt sich *nach* der Heimat."],
        ["riechen nach", "tener olor a", "Hier riecht es *nach* Kaffee."]
      ],
      fijas: [["meiner Meinung nach", "en mi opinión (va detrás)"], ["nach und nach", "de a poco"], ["nach wie vor", "igual que antes, todavía"]],
      ojo: "Con los países con artículo no va: *in die Schweiz, in die Türkei, in die USA*. A lo de una persona o a un lugar de la ciudad es *zu*. *nach Hause* es **ir** a casa; estar es *zu Hause*. Y «dentro de tres días» no es *nach*, es *in drei Tagen*.",
      q: [
        { s: "Im Juli fliegen meine Eltern ___ Argentinien.", a: "nach", o: ["nach", "in die", "zu"], u: 0, why: "País sin artículo: *nach*." },
        { s: "Wann fährt der letzte Zug ___ Zürich?", a: "nach", o: ["nach", "in die", "zu"], u: 0, why: "Zúrich es una ciudad: *nach*. *in die* sería con *Schweiz*." },
        { s: "Es ist spät. Wir gehen jetzt ___ Hause.", a: "nach", o: ["nach", "zu", "in"], u: 2, why: "Se van **a** casa: *nach Hause*. *zu Hause* es estar." },
        { s: "Gehen Sie hier bitte ___ links!", a: "nach", o: ["nach", "zu", "an"], u: 2, why: "Hacia un lado: *nach links*." },
        { s: "___ dem Film gehen wir noch etwas trinken.", a: "Nach", o: ["Nach", "In", "Seit"], u: 1, why: "Cuando termina la película: *nach* + dativo, después de." },
        { s: "Der Kurs fängt um neun an, und du kommst um Viertel ___ neun. Das ist zu spät!", a: "nach", o: ["nach", "vor", "um"], u: 3, why: "*zu spät* te dice que llegás tarde, un cuarto después de las nueve: *Viertel nach*." },
        { s: "Ein Mann hat mich ___ dem Weg gefragt.", a: "nach", o: ["nach", "für", "um"], u: 4, why: "*fragen nach* + dativo: preguntar **por**." }
      ] },

    { p: "aus", vin: "p-de-adentro", week: 2, es: "de, desde adentro de",
      idea: "De adentro hacia afuera: tu origen, un lugar cerrado, un material, un motivo.",
      caso: "Siempre dativo, aunque haya movimiento.",
      junta: [],
      usos: [
        { t: "De dónde sos", con: "países, ciudades, regiones, con kommen o sein", cuando: "Cuando decís el origen de una persona o una cosa.", week: 2,
          ex: [["Ich komme *aus* Argentinien.", "Soy de Argentina."], ["Der Käse ist *aus der* Schweiz.", "El queso es de Suiza."]] },
        { t: "Salir o sacar de adentro", con: "casas, habitaciones, bolsos, vasos, la heladera", cuando: "Cuando algo estaba adentro y sale.", week: 20,
          ex: [["Er kommt *aus dem* Haus.", "Sale de la casa."], ["Nimm das Geld *aus der* Tasche!", "¡Sacá la plata del bolso!"]] },
        { t: "De qué está hecho", con: "materiales: Holz (madera), Papier, Plastik, Glas (vidrio)", cuando: "Cuando decís el material. Sin artículo.", week: 27,
          ex: [["Die Verpackung ist *aus* Plastik.", "El envase es de plástico."], ["Das ist ein Tisch *aus* Holz.", "Es una mesa de madera."]] },
        { t: "Por qué lo hiciste", con: "sentimientos: Angst, Liebe, Neugier (curiosidad)", cuando: "Cuando un sentimiento te lleva a hacer algo a propósito. Sin artículo.", week: 22,
          ex: [["Er hat *aus* Angst nichts gesagt.", "No dijo nada por miedo."], ["*Aus* Liebe ist sie nach Wien gezogen.", "Se mudó a Viena por amor."]] }
      ],
      verbos: [
        ["kommen aus", "ser de", "Kommst du auch *aus* Köln?"],
        ["aussteigen aus", "bajarse de", "Wir steigen *aus dem* Bus aus."],
        ["bestehen aus", "estar compuesto de", "Der Kurs besteht *aus* zwei Teilen."]
      ],
      fijas: [["aus Versehen", "sin querer"], ["von mir aus", "por mí, está bien"], ["aus diesem Grund", "por este motivo"]],
      ojo: "Nuestro «de» del dueño nunca es *aus*: el auto de mi papá es *das Auto von meinem Vater*. Si venís de lo de una persona, del trabajo o de la playa, es *von*: *vom Arzt, von der Arbeit, vom Strand*.",
      q: [
        { s: "Meine Freundin kommt ___ Italien.", a: "aus", o: ["aus", "von", "nach"], u: 0, why: "Es su origen, el país de donde es: *aus*." },
        { s: "Frau Kaya kommt ___ Türkei.", a: "aus der", o: ["aus der", "von der", "aus die"], u: 0, why: "Origen → *aus*, siempre con dativo: *die Türkei* → *aus der*." },
        { s: "Hol bitte die Milch ___ Kühlschrank!", a: "aus dem", o: ["aus dem", "vom", "aus den"], u: 1, why: "Está adentro y la sacás: *aus* + dativo." },
        { s: "Die Katze trinkt ___ meinem Glas!", a: "aus", o: ["aus", "von", "in"], u: 1, why: "El agua sale de adentro del vaso: *aus*." },
        { s: "Diese Tasche ist ___ Papier und geht schnell kaputt.", a: "aus", o: ["aus", "von", "mit"], u: 2, why: "El material: *aus Papier*." },
        { s: "Sie hat ___ Liebe zu ihm Deutsch gelernt.", a: "aus", o: ["aus", "von", "seit"], u: 3, why: "El sentimiento que la llevó a hacerlo: *aus Liebe*." }
      ] },

    { p: "von", vin: "p-desde", week: 8, es: "de, desde; por (pasiva)",
      idea: "El punto de partida: de quién viene algo, o desde dónde y desde cuándo.",
      caso: "Siempre dativo.",
      junta: [["dem", "vom", 20]],
      usos: [
        { t: "De quién viene o quién lo hizo", con: "personas: el que manda, regala, escribe", cuando: "Para el autor o el que te da algo.", week: 20,
          ex: [["Der Brief ist *von* meiner Oma.", "La carta es de mi abuela."], ["Das Buch „Faust“ ist *von* Goethe.", "El libro «Fausto» es de Goethe."]] },
        { t: "Desde una persona o un lugar", con: "personas, el trabajo, la playa, la parada; von … nach, von … zu", cuando: "Cuando venís de lo de alguien o contás un trayecto.", week: 20,
          ex: [["Ich komme gerade *vom* Arzt.", "Vengo recién del médico."], ["Der Bus fährt *vom* Bahnhof zum Flughafen.", "El colectivo va de la estación al aeropuerto."]] },
        { t: "De quién es, en la charla", con: "el dueño, la familia, los amigos", cuando: "Hablando, en lugar del genitivo.", week: 26,
          ex: [["Das ist das Auto *von* meinem Vater.", "Es el auto de mi papá."], ["Die Freundin *von* Paul kommt aus Peru.", "La novia de Paul es de Perú."]] },
        { t: "Desde una hora o un día hasta otro", con: "von … bis, con horas, días, años", cuando: "Para decir cuándo empieza y cuándo termina.", week: 8,
          ex: [["Ich arbeite *von* neun bis fünf.", "Trabajo de nueve a cinco."], ["Das Museum ist *von* Dienstag bis Sonntag geöffnet.", "El museo está abierto de martes a domingo."]] },
        { t: "Con verbos fijos", con: "träumen, sich verabschieden", cuando: "Cuando el verbo la pide.", week: 22,
          ex: [["Ich träume *von* einem Haus am Meer.", "Sueño con una casa frente al mar."], ["Er verabschiedet sich *von* den Kollegen.", "Se despide de los compañeros."]] },
        { t: "Quién lo hace, en la pasiva", con: "la persona o la institución que hace la acción", cuando: "En la pasiva, para nombrar al que actúa.", week: 27,
          ex: [["Das Haus wurde *von* einer Architektin gebaut.", "La casa fue construida por una arquitecta."], ["Das Gesetz wird *vom* Minister kritisiert.", "La ley es criticada por el ministro."]] }
      ],
      verbos: [
        ["träumen von", "soñar con", "Sie träumt *von* einer Weltreise."],
        ["sich verabschieden von", "despedirse de", "Wir haben uns *von* Oma verabschiedet."],
        ["erzählen von", "contar de", "Erzähl mir *von* deiner Reise!"],
        ["abhängen von", "depender de", "Das hängt *vom* Wetter ab."],
        ["abhängig von", "dependiente de", "Er ist *von* seinen Eltern abhängig."],
        ["überzeugt von", "convencido de", "Ich bin *von* dem Plan überzeugt."]
      ],
      fijas: [["von Beruf", "de profesión"], ["von Anfang an", "desde el principio"], ["von mir aus", "por mí, está bien"], ["von selbst", "solo, por sí mismo"]],
      ojo: "De dónde sos es *aus*, no *von*: *Ich komme aus Rosario*. «Desde hace dos años» es *seit zwei Jahren*. Y «acordarse de», «enamorarse de», «orgulloso de» no llevan *von*: *sich erinnern an, sich verlieben in, stolz auf*.",
      q: [
        { s: "Der Kurs ist ___ neun bis elf Uhr.", a: "von", o: ["von", "aus", "seit"], u: 3, why: "Desde una hora hasta otra: *von … bis*." },
        { s: "Das Geschenk hier ist ___ meiner Schwester.", a: "von", o: ["von", "aus", "seit"], u: 0, why: "De parte de quién: *von*. *aus* es para lugares y materiales." },
        { s: "Ich bin müde, ich komme gerade ___ der Arbeit.", a: "von", o: ["von", "aus", "nach"], u: 1, why: "El trabajo es el punto de partida: *von der Arbeit*." },
        { s: "Wie lange fährt man ___ Köln nach Berlin?", a: "von", o: ["von", "aus", "bei"], u: 1, why: "Un trayecto: *von … nach*." },
        { s: "Ist das der Hund ___ deinem Nachbarn?", a: "von", o: ["von", "aus", "an"], u: 2, why: "De quién es, en la charla: *von* + dativo." },
        { s: "Der Brief wurde ___ der Chefin geschrieben.", a: "von", o: ["von", "aus", "zu"], u: 5, why: "En la pasiva, quien hace la acción va con *von*." },
        { s: "Mein Bruder träumt ___ einem Auto.", a: "von", o: ["von", "mit", "an"], u: 4, why: "*träumen von*: nuestro «soñar **con**» no es *mit*." }
      ] },

    { p: "mit", vin: "p-con", week: 5, es: "con; en (transporte)",
      idea: "Junto con: una persona, un ingrediente, una herramienta, un transporte.",
      caso: "Siempre dativo.",
      junta: [],
      usos: [
        { t: "Con quién", con: "personas y animales", cuando: "Cuando hacés algo en compañía.", week: 13,
          ex: [["Kommst du *mit* mir ins Kino?", "¿Venís conmigo al cine?"], ["Ich gehe *mit dem* Hund in den Park.", "Voy con el perro al parque."]] },
        { t: "En qué viajás", con: "colectivo, tren, auto, bici, avión", cuando: "Cuando decís el transporte: mit dem o mit der.", week: 9,
          ex: [["Ich fahre *mit dem* Bus.", "Voy en colectivo."], ["Fährst du *mit der* U-Bahn?", "¿Vas en subte?"]] },
        { t: "Con algo incluido", con: "comidas, bebidas, cosas que otra cosa trae", cuando: "Cuando decís qué lleva o qué tiene.", week: 5,
          ex: [["Einen Kaffee *mit* Milch, bitte!", "¡Un café con leche, por favor!"], ["Wir suchen eine Wohnung *mit* Balkon.", "Buscamos un departamento con balcón."]] },
        { t: "Con qué lo hacés", con: "herramientas, la tarjeta, la mano, una palabra", cuando: "Cuando nombrás el instrumento.", week: 20,
          ex: [["Kann ich *mit der* Karte bezahlen?", "¿Puedo pagar con tarjeta?"], ["Schreiben Sie bitte *mit* Kugelschreiber!", "¡Escriba con birome, por favor!"]] },
        { t: "Con verbos y adjetivos fijos", con: "sich beschäftigen, sprechen, telefonieren; zufrieden, fertig", cuando: "Cuando el verbo o el adjetivo la pide.", week: 22,
          ex: [["Ich habe lange *mit* Anna telefoniert.", "Hablé un rato largo por teléfono con Anna."], ["Bist du *mit der* Arbeit fertig?", "¿Terminaste el trabajo?"]] },
        { t: "A qué edad", con: "mit + número (+ Jahren)", cuando: "Cuando contás cuántos años tenías.", week: 21,
          ex: [["*Mit* achtzehn Jahren ist sie nach Berlin gegangen.", "A los dieciocho años se fue a Berlín."], ["*Mit* fünf konnte er schon lesen.", "A los cinco ya sabía leer."]] }
      ],
      verbos: [
        ["sprechen mit", "hablar con", "Ich muss *mit* dem Chef sprechen."],
        ["sich treffen mit", "encontrarse con", "Sie trifft sich *mit* ihren Freunden."],
        ["sich beschäftigen mit", "ocuparse de, dedicarse a", "Er beschäftigt sich *mit* Geschichte."],
        ["anfangen mit", "empezar con", "Wir fangen jetzt *mit* dem Essen an."],
        ["aufhören mit", "dejar de, terminar con", "Hör *mit* dem Rauchen auf!"],
        ["zufrieden mit", "conforme con", "Sind Sie *mit* dem Zimmer zufrieden?"],
        ["fertig mit", "haber terminado", "Ich bin *mit* dem Brief fertig."],
        ["einverstanden mit", "de acuerdo con", "Wir sind *mit* dem Preis einverstanden."]
      ],
      fijas: [["Mit freundlichen Grüßen", "Atentamente (cartas)"], ["mit Absicht", "a propósito"], ["mit der Zeit", "con el tiempo"]],
      ojo: "Vivir «con mis padres», en su casa, es *bei meinen Eltern*. A pie es *zu Fuß*, sin *mit*. Y «soñar con» es *träumen von*. «Conmigo» son dos palabras: *mit mir*.",
      q: [
        { s: "Ich nehme ein Brötchen ___ Käse.", a: "mit", o: ["mit", "bei", "von"], u: 2, why: "Qué trae adentro: *mit Käse*." },
        { s: "Wir fahren heute ___ Zug nach Köln.", a: "mit dem", o: ["mit dem", "mit den", "in den"], u: 1, why: "En qué viajás: *mit* + dativo, *der Zug* → *dem*." },
        { s: "Gehst du ___ mir ins Theater?", a: "mit", o: ["mit", "ohne", "bei"], u: 0, why: "Conmigo: *mit mir*. *ohne* pediría acusativo, *ohne mich*." },
        { s: "Kann man hier ___ Karte bezahlen?", a: "mit", o: ["mit", "von", "bei"], u: 3, why: "El medio con que pagás: *mit Karte*." },
        { s: "Mozart hat schon ___ fünf Jahren Musik geschrieben.", a: "mit", o: ["mit", "an", "bei"], u: 5, why: "La edad que tenía: *mit fünf Jahren*." },
        { s: "Meine Eltern sind ___ der Wohnung sehr zufrieden.", a: "mit", o: ["mit", "auf", "für"], u: 4, why: "*zufrieden mit*: conforme con." }
      ] },

    { p: "bei", vin: "p-cerca", week: 19, es: "en lo de, en, cerca de, durante",
      idea: "Al lado de alguien o de algo, sin moverse hacia ahí: estás ahí o pasa en ese momento.",
      caso: "Siempre dativo. Nunca responde a «adónde»: para eso está *zu*.",
      junta: [["dem", "beim", 20]],
      usos: [
        { t: "En lo de una persona", con: "familia, amigos, médicos, el panadero", cuando: "Cuando estás o vivís en la casa o el negocio de alguien.", week: 20,
          ex: [["Ich wohne noch *bei* meinen Eltern.", "Todavía vivo con mis viejos."], ["Anna ist gerade *beim* Arzt.", "Anna está en el médico."]] },
        { t: "En qué empresa", con: "nombres de empresas, bancos, diarios", cuando: "Cuando decís para quién trabajás.", week: 19,
          ex: [["Sie arbeitet *bei* Siemens.", "Trabaja en Siemens."], ["Mein Bruder ist *bei* einer Bank.", "Mi hermano trabaja en un banco."]] },
        { t: "Cerca de", con: "ciudades y pueblos", cuando: "Cuando un lugar queda al lado de otro más conocido.", week: 20,
          ex: [["Potsdam liegt *bei* Berlin.", "Potsdam queda cerca de Berlín."], ["Wir wohnen in einem Dorf *bei* Köln.", "Vivimos en un pueblo cerca de Colonia."]] },
        { t: "Mientras hacés algo", con: "un verbo o un momento: beim Essen, bei der Arbeit", cuando: "Cuando otra cosa pasa al mismo tiempo.", week: 20,
          ex: [["*Beim* Kochen höre ich Radio.", "Mientras cocino escucho la radio."], ["*Bei der* Arbeit trinkt er viel Kaffee.", "En el trabajo toma mucho café."]] },
        { t: "Con tal tiempo, en tal caso", con: "Regen, Schnee, gutes Wetter, Problemen", cuando: "Cuando decís con qué condiciones. Sin artículo.", week: 20,
          ex: [["*Bei* Regen bleiben wir zu Hause.", "Si llueve, nos quedamos en casa."], ["*Bei* Problemen rufen Sie bitte an!", "¡Si hay problemas, llame!"]] }
      ],
      verbos: [
        ["helfen bei", "ayudar con", "Hilfst du mir *beim* Umzug?"],
        ["sich bewerben bei", "postularse en", "Er bewirbt sich *bei* einer Firma in Wien."],
        ["sich bedanken bei", "darle las gracias a", "Ich möchte mich *bei* Ihnen bedanken."],
        ["sich beschweren bei", "quejarse ante", "Sie beschwert sich *beim* Vermieter."],
        ["sich entschuldigen bei", "pedirle perdón a", "Entschuldige dich *bei* deiner Schwester!"]
      ],
      fijas: [["bei uns", "en casa; en mi país"], ["beim nächsten Mal", "la próxima vez"], ["bei Nacht", "de noche"]],
      ojo: "*bei* es estar; para ir es *zu*: *Ich bin bei Anna*, pero *Ich gehe zu Anna*. *mit meinen Eltern* es en compañía de ellos; *bei meinen Eltern*, en su casa.",
      q: [
        { s: "Paul ist krank, er ist gerade ___ Arzt.", a: "beim", o: ["beim", "zum", "vom"], u: 0, why: "Está ahí, en lo del médico: *bei dem* = *beim*. Ir sería *zum*." },
        { s: "Am Wochenende schlafe ich ___ meiner Oma.", a: "bei", o: ["bei", "zu", "nach"], u: 0, why: "Te quedás en su casa: *bei*." },
        { s: "Meine Mutter arbeitet ___ einer Zeitung.", a: "bei", o: ["bei", "zu", "nach"], u: 1, why: "La empresa donde trabajás: *bei*." },
        { s: "Das Hotel liegt ___ München, nur zehn Minuten mit dem Zug.", a: "bei", o: ["bei", "nach", "zu"], u: 2, why: "Queda cerca de la ciudad: *bei*." },
        { s: "___ Kochen trinkt sie gern ein Glas Wein.", a: "Beim", o: ["Beim", "Zur", "Vom"], u: 3, why: "Al mismo tiempo que cocina: *beim Kochen*." },
        { s: "___ Regen spielen die Kinder im Wohnzimmer.", a: "Bei", o: ["Bei", "Zu", "Für"], u: 4, why: "En ese caso, cuando llueve: *bei Regen*, sin artículo." }
      ] },

    { p: "seit", vin: "hasta-hoy", week: 20, es: "desde, desde hace, hace… que",
      idea: "Empezó antes y todavía sigue.",
      caso: "Siempre dativo: *seit einem Jahr, seit drei Monaten* (con *-n* en el plural).",
      junta: [],
      usos: [
        { t: "Hace tanto tiempo que…", con: "una cantidad: horas, días, meses, años", cuando: "Cuando decís cuánto hace que dura algo que sigue. El verbo va en presente.", week: 20,
          ex: [["Ich wohne *seit* drei Jahren hier.", "Hace tres años que vivo acá."], ["Sie wartet *seit* einer Stunde.", "Hace una hora que espera."]] },
        { t: "Desde una fecha o un día", con: "días, meses, años: seit Montag, seit Mai, seit 2020", cuando: "Cuando nombrás el momento en que empezó. Sin artículo.", week: 20,
          ex: [["*Seit* Montag ist das Café geschlossen.", "Desde el lunes el café está cerrado."], ["*Seit* 2020 arbeitet er zu Hause.", "Desde 2020 trabaja en casa."]] },
        { t: "Desde un hecho", con: "la mudanza, el casamiento, las vacaciones", cuando: "Cuando el comienzo es algo que pasó.", week: 20,
          ex: [["*Seit dem* Umzug schlafe ich besser.", "Desde la mudanza duermo mejor."], ["*Seit der* Hochzeit wohnen sie in Köln.", "Desde el casamiento viven en Colonia."]] }
      ],
      verbos: [],
      fijas: [["Seit wann?", "¿desde cuándo?"], ["seit Langem", "desde hace mucho"], ["seit Kurzem", "desde hace poco"]],
      ojo: "Nuestro «hace» son dos: si sigue, *seit* con presente (*Ich lerne seit einem Jahr Deutsch*); si ya terminó, *vor* con pasado (*Ich bin vor einem Jahr gekommen*). Si todavía no empezó, desde el lunes es *ab Montag*. Y no lo confundas con *seid* (ihr seid).",
      q: [
        { s: "Ich lerne ___ zwei Jahren Deutsch und es macht mir Spaß.", a: "seit", o: ["seit", "vor", "in"], u: 0, why: "Empezó hace dos años y sigue, con presente: *seit*." },
        { s: "Wir kennen uns schon ___ zehn Jahren.", a: "seit", o: ["seit", "vor", "von"], u: 0, why: "Se conocen todavía: algo que sigue → *seit*." },
        { s: "Lukas ist ___ Montag krank und kommt heute auch nicht.", a: "seit", o: ["seit", "ab", "nach"], u: 1, why: "Empezó el lunes y hoy sigue: *seit*. *ab* mira hacia adelante." },
        { s: "___ 2019 wohnt meine Schwester in Wien.", a: "Seit", o: ["Seit", "Vor", "Im"], u: 1, why: "Desde ese año y hasta hoy: *seit 2019*." },
        { s: "___ dem Umzug haben wir einen Balkon.", a: "Seit", o: ["Seit", "Vor", "Um"], u: 2, why: "El hecho en que empezó y sigue (*haben*, presente): *seit dem Umzug*." },
        { s: "___ der Hochzeit wohnen Eva und Paul in Hamburg.", a: "Seit", o: ["Seit", "Von", "Zu"], u: 2, why: "Desde ese hecho y hasta hoy: *seit*." }
      ] },

    /* ------------------------------------------ siempre con acusativo */
    { p: "für", vin: "dar", week: 8, es: "para, por",
      idea: "A favor de alguien o a cambio de algo.",
      caso: "Siempre acusativo: *für meinen Bruder, für mich*.",
      junta: [],
      usos: [
        { t: "Para alguien o para algo", con: "personas, un trámite, una comida", cuando: "Cuando decís a quién o a qué está destinado.", week: 20,
          ex: [["Das Paket ist *für* meinen Vater.", "El paquete es para mi papá."], ["Ist die Mail *für* mich?", "¿El mail es para mí?"]] },
        { t: "Gracias por", con: "Danke für, Vielen Dank für", cuando: "Cuando agradecés algo.", week: 8,
          ex: [["Danke *für* die Einladung!", "¡Gracias por la invitación!"], ["Vielen Dank *für* Ihren Brief.", "Muchas gracias por su carta."]] },
        { t: "A favor de", con: "un plan, una idea, un candidato", cuando: "Cuando estás de acuerdo. Lo contrario es gegen.", week: 20,
          ex: [["Ich bin *für* den Plan.", "Estoy a favor del plan."], ["Viele Leute sind *für* das neue Gesetz.", "Mucha gente está a favor de la ley nueva."]] },
        { t: "Por un tiempo planeado", con: "días, semanas, meses", cuando: "Cuando decidís de antemano cuánto te vas o te quedás.", week: 20,
          ex: [["Ich fahre *für* zwei Wochen nach Chile.", "Me voy dos semanas a Chile."], ["Sie zieht *für* ein Jahr nach Wien.", "Se muda por un año a Viena."]] },
        { t: "Por un precio", con: "cantidades de plata", cuando: "Cuando decís cuánto pagaste.", week: 20,
          ex: [["Ich habe das Fahrrad *für* fünfzig Euro gekauft.", "Compré la bici por cincuenta euros."], ["*Für* zehn Euro kann man hier gut essen.", "Por diez euros acá se come bien."]] },
        { t: "Con verbos y adjetivos fijos", con: "sich interessieren, sich entscheiden; verantwortlich", cuando: "Cuando el verbo o el adjetivo la pide.", week: 22,
          ex: [["Er interessiert sich *für* Politik.", "Le interesa la política."], ["Wer ist *für* das Projekt verantwortlich?", "¿Quién es responsable del proyecto?"]] }
      ],
      verbos: [
        ["sich interessieren für", "interesarse por", "Interessierst du dich *für* Geschichte?"],
        ["sich entscheiden für", "decidirse por", "Wir haben uns *für* die Wohnung entschieden."],
        ["sich bedanken für", "agradecer algo", "Ich möchte mich *für* Ihre Hilfe bedanken."],
        ["sich entschuldigen für", "disculparse por", "Er entschuldigt sich *für* die Verspätung."],
        ["verantwortlich für", "responsable de", "Sie ist *für* die Kasse verantwortlich."]
      ],
      fijas: [["Tag für Tag", "día tras día"], ["ein für alle Mal", "de una vez por todas"], ["für immer", "para siempre"]],
      ojo: "Con un verbo, «para» no es *für*: *um Deutsch zu lernen*. «Por» el parque es *durch den Park*; «por» la lluvia, *wegen des Regens*. Y «interesado en» cambia: *interessiert an*, pero *sich interessieren für*.",
      q: [
        { s: "Dieses Geschenk ist ___ dich, zum Geburtstag!", a: "für", o: ["für", "zu", "von"], u: 0, why: "A quién está destinado: *für* + acusativo, *dich*." },
        { s: "Hast du ein Formular ___ Bruder?", a: "für meinen", o: ["für meinen", "für meinem", "für mein"], u: 0, why: "*für* pide acusativo; masculino → *meinen*." },
        { s: "Vielen Dank ___ den Kaffee!", a: "für", o: ["für", "um", "zu"], u: 1, why: "Gracias por: *Dank für*." },
        { s: "Bist du ___ den Plan oder gegen ihn?", a: "für", o: ["für", "zu", "mit"], u: 2, why: "Lo contrario de *gegen*: *für*, a favor." },
        { s: "Im Mai fliege ich ___ einen Monat nach Argentinien.", a: "für", o: ["für", "seit", "vor"], u: 3, why: "Cuánto tiempo pensás quedarte: *für* + acusativo." },
        { s: "Sie hat das Sofa ___ zwanzig Euro verkauft.", a: "für", o: ["für", "mit", "von"], u: 4, why: "A cambio de esa plata: *für*." },
        { s: "Meine Tochter interessiert sich ___ Musik.", a: "für", o: ["für", "an", "in"], u: 5, why: "El verbo *sich interessieren* pide *für*; *an* va con el adjetivo *interessiert*." }
      ] },

    { p: "vor", vin: "p-delante", week: 8, es: "delante de; antes de; hace",
      idea: "Lo que está adelante: en el espacio, delante; en el tiempo, antes.",
      caso: "Dos casos en el espacio: dativo si está delante (wo?), acusativo si va adelante (wohin?). Con tiempo y con el miedo, siempre dativo.",
      junta: [],
      usos: [
        { t: "Hace tanto (y ya pasó)", con: "una cantidad de tiempo: días, semanas, años", cuando: "Cuando algo pasó y terminó. El verbo va en pasado.", week: 13,
          ex: [["*Vor* zwei Wochen war ich in Rom.", "Hace dos semanas estuve en Roma."], ["Er ist *vor* einem Jahr gekommen.", "Llegó hace un año."]] },
        { t: "Antes de", con: "comidas, el trabajo, un hecho", cuando: "Cuando algo pasa más temprano que otra cosa: dativo.", week: 20,
          ex: [["*Vor dem* Essen wasche ich mir die Hände.", "Antes de comer me lavo las manos."], ["*Vor der* Prüfung war sie sehr ruhig.", "Antes del examen estaba muy tranquila."]] },
        { t: "Estar delante de", con: "edificios, muebles, la pantalla", cuando: "Cuando algo está del lado de adelante (wo?): dativo.", week: 14,
          ex: [["Das Auto steht *vor dem* Haus.", "El auto está delante de la casa."], ["Er sitzt den ganzen Tag *vor dem* Computer.", "Está todo el día sentado delante de la computadora."]] },
        { t: "Ir o poner delante de", con: "los mismos lugares, con stellen, legen, gehen", cuando: "Cuando algo va a parar adelante (wohin?): acusativo.", week: 14,
          ex: [["Stell die Schuhe bitte *vor die* Tür!", "¡Poné los zapatos delante de la puerta!"], ["Ich stelle den Stuhl *vor den* Spiegel.", "Pongo la silla delante del espejo."]] },
        { t: "Miedo y otras reacciones", con: "Angst haben; rot vor Wut", cuando: "Lo que te da miedo, y el sentimiento que se te nota en el cuerpo: dativo.", week: 22,
          ex: [["Das Kind hat Angst *vor dem* Hund.", "El nene le tiene miedo al perro."], ["Sie war rot *vor* Wut.", "Estaba roja de bronca."]] },
        { t: "Menos cuarto, menos diez", con: "minutos y cuartos", cuando: "Para decir cuánto falta para la hora.", week: 8,
          ex: [["Es ist Viertel *vor* neun.", "Son las nueve menos cuarto."], ["Der Bus kommt um zehn *vor* acht.", "El colectivo llega a las ocho menos diez."]] }
      ],
      verbos: [
        ["Angst haben vor (+ Dat.)", "tener miedo de, a", "Ich habe Angst *vor* der Operation."],
        ["warnen vor (+ Dat.)", "advertir de", "Das Radio warnt *vor* dem Sturm."],
        ["schützen vor (+ Dat.)", "proteger de", "Der Mantel schützt *vor* dem Regen."]
      ],
      fijas: [["vor allem", "sobre todo"], ["vor Kurzem", "hace poco"], ["nach wie vor", "igual que antes, todavía"]],
      ojo: "«Hace» solo es *vor* si ya terminó: *Vor zwei Jahren war ich in Wien*. Si sigue, es *seit* con presente: *Ich wohne seit zwei Jahren in Wien*. Y va adelante del tiempo, como «hace»: *vor zwei Jahren*.",
      q: [
        { s: "Es ist Viertel ___ acht, der Kurs fängt erst um acht an.", a: "vor", o: ["vor", "nach", "um"], u: 5, why: "Todavía falta un cuarto para las ocho: *Viertel vor acht*." },
        { s: "Ich habe Paul ___ drei Tagen im Kino getroffen.", a: "vor", o: ["vor", "seit", "in"], u: 0, why: "Pasó y terminó, con verbo en pasado: *vor*." },
        { s: "Das Taxi steht schon ___ Tür.", a: "vor der", o: ["vor der", "vor die", "seit der"], u: 2, why: "Ya está ahí (wo?): dativo, *die Tür* → *der*." },
        { s: "Stell den Karton bitte ___ Schrank!", a: "vor den", o: ["vor den", "vor dem", "vor das"], u: 3, why: "La caja va a parar ahí (wohin?): acusativo." },
        { s: "Wasch dir bitte ___ Essen die Hände!", a: "vor dem", o: ["vor dem", "vor das", "seit dem"], u: 1, why: "Antes de comer: *vor*, y con tiempo siempre dativo." },
        { s: "Meine Schwester hat Angst ___ Hunden.", a: "vor", o: ["vor", "von", "an"], u: 4, why: "*Angst haben vor*: el «miedo **a**» o «**de**» es *vor*." }
      ] },

    { p: "über", vin: "p-por-encima", week: 9, es: "por encima de, sobre, acerca de; más de",
      idea: "Por encima: de una cosa, de una calle, de un número, de un tema.",
      caso: "Dos casos en el espacio: dativo si está encima (wo?), acusativo si va encima o cruza (wohin?). Con temas, sentimientos y edades, acusativo.",
      junta: [],
      usos: [
        { t: "Acerca de, y con sentimientos", con: "sprechen, ein Buch über…; sich freuen, sich ärgern", cuando: "Para el tema del que hablás o lo que te alegra o te enoja: acusativo.", week: 22,
          ex: [["Wir sprechen *über den* Film.", "Hablamos de la película."], ["Sie freut sich *über das* Geschenk.", "Está contenta con el regalo."]] },
        { t: "Estar encima sin tocar", con: "lámparas, cuadros, cosas colgadas", cuando: "Cuando algo está más arriba, con aire en el medio (wo?): dativo.", week: 14,
          ex: [["Die Lampe hängt *über dem* Tisch.", "La lámpara cuelga encima de la mesa."], ["*Über dem* Sofa hängt ein Spiegel.", "Encima del sillón hay un espejo."]] },
        { t: "Poner encima", con: "los mismos lugares, con hängen", cuando: "Cuando lo colgás o lo ponés ahí (wohin?): acusativo.", week: 14,
          ex: [["Ich hänge das Bild *über das* Bett.", "Cuelgo el cuadro encima de la cama."], ["Wir hängen die Lampe *über den* Tisch.", "Colgamos la lámpara encima de la mesa."]] },
        { t: "Cruzar, pasar por encima", con: "la calle, el puente, la plaza", cuando: "Cuando vas de un lado al otro: acusativo.", week: 9,
          ex: [["Gehen Sie *über die* Straße!", "¡Cruce la calle!"], ["Wir laufen *über die* Brücke.", "Cruzamos el puente a pie."]] },
        { t: "Más de", con: "números y cantidades", cuando: "Cuando pasás un número.", week: 14,
          ex: [["Das Sofa kostet *über* 500 Euro.", "El sillón cuesta más de 500 euros."], ["Meine Oma ist *über* neunzig.", "Mi abuela tiene más de noventa."]] }
      ],
      verbos: [
        ["sprechen über (+ Akk.)", "hablar de", "Er spricht nie *über* seine Arbeit."],
        ["sich freuen über (+ Akk.)", "alegrarse por", "Ich habe mich *über* deine Mail gefreut."],
        ["sich ärgern über (+ Akk.)", "enojarse por", "Sie ärgert sich *über* den Lärm."],
        ["nachdenken über (+ Akk.)", "reflexionar sobre", "Ich denke *über* deinen Vorschlag nach."],
        ["sich beschweren über (+ Akk.)", "quejarse de", "Viele beschweren sich *über* die Miete."],
        ["lachen über (+ Akk.)", "reírse de", "Alle lachen *über* den Witz."],
        ["froh über (+ Akk.)", "contento por", "Wir sind froh *über* die Nachricht."]
      ],
      fijas: [["übers Wochenende", "durante el fin de semana"], ["über Nacht", "de un día para el otro"], ["über kurz oder lang", "tarde o temprano"]],
      ojo: "Si toca la superficie es *auf*: *Das Buch liegt auf dem Tisch*, pero *Die Lampe hängt über dem Tisch*. «Hablar **de**» es *sprechen über*, no *von* cuando discutís un tema. Y lo que todavía no llegó es *sich freuen auf*.",
      q: [
        { s: "Gehen Sie hier ___ Straße und dann links!", a: "über die", o: ["über die", "über der", "an der"], u: 3, why: "Vas de un lado al otro: *über* + acusativo." },
        { s: "Die neue Lampe hängt jetzt ___ Tisch.", a: "über dem", o: ["über dem", "über den", "auf den"], u: 1, why: "Está colgada ahí, sin tocar (wo?): dativo." },
        { s: "Komm, wir hängen das Bild ___ Sofa!", a: "über das", o: ["über das", "über dem", "auf dem"], u: 2, why: "Lo van a colgar ahí (wohin?): acusativo." },
        { s: "Das Fest war sehr groß: ___ hundert Gäste waren da.", a: "über", o: ["über", "auf", "vor"], u: 4, why: "Más de cien: *über* + número." },
        { s: "Gestern haben wir lange ___ Politik gesprochen.", a: "über", o: ["über", "auf", "an"], u: 0, why: "El tema del que hablan: *sprechen über*." },
        { s: "Oma hat sich sehr ___ die Blumen gefreut, die ich ihr gestern gebracht habe.", a: "über", o: ["über", "auf", "an"], u: 0, why: "Las flores ya las tiene: *sich freuen über*. *auf* es para lo que viene." }
      ] },

    { p: "um", vin: "p-alrededor", week: 6, es: "a las (hora), alrededor de",
      idea: "Alrededor de un punto: una hora exacta, una mesa, un tema.",
      caso: "Siempre acusativo.",
      junta: [],
      usos: [
        { t: "A qué hora", con: "horas del reloj", cuando: "Para la hora exacta.", week: 6,
          ex: [["Der Kurs ist *um* sieben Uhr.", "El curso es a las siete."], ["Ich stehe *um* halb sieben auf.", "Me levanto a las seis y media."]] },
        { t: "Alrededor de", con: "un lago, una mesa, la esquina, un edificio", cuando: "Cuando rodeás algo o doblás.", week: 20,
          ex: [["Wir laufen *um den* See.", "Corremos alrededor del lago."], ["Die Post ist gleich *um die* Ecke.", "El correo está a la vuelta de la esquina."]] },
        { t: "Con verbos fijos", con: "es geht um, sich kümmern, sich Sorgen machen, bitten", cuando: "Cuando el verbo la pide: el tema, lo que cuidás, lo que pedís.", week: 22,
          ex: [["In dem Film geht es *um* eine Familie.", "La película trata de una familia."], ["Ich kümmere mich *um* den Hund.", "Yo me ocupo del perro."]] },
        { t: "En cuánto cambia", con: "porcentajes y números, con steigen o sinken (bajar)", cuando: "Para decir la diferencia, no el resultado.", week: 41,
          ex: [["Die Miete ist *um* zehn Prozent gestiegen.", "El alquiler subió un diez por ciento."], ["Der Umsatz ist *um* fünf Prozent gesunken.", "La facturación bajó un cinco por ciento."]] }
      ],
      verbos: [
        ["es geht um", "se trata de", "Worum geht es? – Es geht *um* Geld."],
        ["sich kümmern um", "ocuparse de, cuidar", "Wer kümmert sich *um* die Kinder?"],
        ["sich Sorgen machen um", "preocuparse por", "Oma macht sich Sorgen *um* dich."],
        ["bitten um", "pedir (algo)", "Er bittet *um* Hilfe."],
        ["sich bewerben um", "postularse a", "Sie bewirbt sich *um* die Stelle."],
        ["es handelt sich um", "se trata de (formal)", "Es handelt sich *um* einen Fehler."]
      ],
      fijas: [["um die Ecke", "a la vuelta"], ["um jeden Preis", "a toda costa"], ["rund um die Uhr", "las 24 horas"]],
      ojo: "La hora va con *um*, el día con *am* y el mes con *im*: *am Montag um acht Uhr*. «A eso de las ocho» es *gegen acht*. Y no lo confundas con *um … zu* + infinitivo, que es «para»: *um Deutsch zu lernen*.",
      q: [
        { s: "Der Kurs ist ___ acht Uhr.", a: "um", o: ["um", "am", "im"], u: 0, why: "Hora exacta: *um*. *am* es para los días." },
        { s: "Wann isst du? – ___ zwölf.", a: "Um", o: ["Um", "Am", "An"], u: 0, why: "A una hora: *um zwölf*." },
        { s: "Die Kinder laufen ___ Tisch.", a: "um den", o: ["um den", "um dem", "in den"], u: 1, why: "Alrededor de la mesa: *um*, siempre con acusativo." },
        { s: "Wer kümmert sich im Urlaub ___ die Katze?", a: "um", o: ["um", "für", "an"], u: 2, why: "*sich kümmern um*: ocuparse de." },
        { s: "In dem Artikel geht es ___ Politik.", a: "um", o: ["um", "von", "an"], u: 2, why: "*es geht um*: se trata de." },
        { s: "Die Preise sind in einem Jahr ___ drei Prozent gestiegen.", a: "um", o: ["um", "für", "an"], u: 3, why: "La diferencia, cuánto subieron: *um drei Prozent*." }
      ] },

    { p: "durch", vin: "p-por", week: 20, es: "por, a través de; mediante",
      idea: "Entrar por un lado y salir por el otro; o el medio por el que pasa algo.",
      caso: "Siempre acusativo.",
      junta: [],
      usos: [
        { t: "Atravesar un lugar", con: "el parque, la puerta, el bosque, un túnel", cuando: "Cuando pasás por adentro, de lado a lado.", week: 20,
          ex: [["Wir gehen *durch den* Park.", "Pasamos por el parque."], ["Die Katze ist *durch das* Fenster gekommen.", "La gata entró por la ventana."]] },
        { t: "Recorrer", con: "ciudades, países; muchas veces con ganz (todo)", cuando: "Cuando andás por todo un lugar, sin un destino.", week: 20,
          ex: [["Wir sind *durch* ganz Chile gereist.", "Viajamos por todo Chile."], ["Am Sonntag laufe ich gern *durch die* Stadt.", "Los domingos me gusta caminar por la ciudad."]] },
        { t: "Por medio de, a causa de", con: "una tormenta, un invento, un error, un trabajo", cuando: "Para el medio o la causa, no para quien hace la acción; muy común en la pasiva.", week: 27,
          ex: [["Das Dorf wurde *durch* einen Sturm zerstört.", "El pueblo fue destruido por una tormenta."], ["*Durch* die Arbeit hat sie viele Leute kennengelernt.", "Por el trabajo conoció a mucha gente."]] }
      ],
      verbos: [],
      fijas: [["durch Zufall", "de casualidad"], ["durch und durch", "de punta a punta, por completo"]],
      ojo: "Nuestro «por» son muchas: por el parque es *durch den Park*; gracias por, *danke für*; por la lluvia, *wegen des Regens*; por la mañana, *am Morgen*. En la pasiva, la persona que lo hace va con *von*; el medio o la causa, con *durch*.",
      q: [
        { s: "Der Hund ist ___ Tür in den Garten gelaufen.", a: "durch die", o: ["durch die", "durch der", "über die"], u: 0, why: "Pasó por adentro de la abertura: *durch* + acusativo." },
        { s: "Fahren wir ___ Stadt oder um die Stadt?", a: "durch die", o: ["durch die", "durch der", "seit der"], u: 0, why: "Lo contrario de rodearla es atravesarla: *durch die Stadt*." },
        { s: "Letztes Jahr sind wir mit dem Zug ___ ganz Italien gereist.", a: "durch", o: ["durch", "nach", "aus"], u: 1, why: "Recorrieron todo el país: *durch ganz Italien*. *nach* no va con *ganz*." },
        { s: "Lange bin ich ohne Ziel ___ Straßen von Wien gelaufen.", a: "durch die", o: ["durch die", "nach den", "durch den"], u: 1, why: "Recorrer sin destino: *durch* + acusativo plural, *die Straßen*." },
        { s: "Viele Häuser wurden ___ den Sturm zerstört.", a: "durch", o: ["durch", "mit", "aus"], u: 2, why: "La causa, que no es una persona: *durch* + acusativo." },
        { s: "Lukas hat ___ einen Freund von der Stelle gehört.", a: "durch", o: ["durch", "mit", "aus"], u: 2, why: "Se enteró por medio de alguien: *durch* + acusativo." }
      ] },

    { p: "unter", vin: "p-debajo", week: 14, es: "debajo de, entre, menos de",
      idea: "Por debajo: de una cosa o de un número; y también en medio de un grupo.",
      caso: "Dos casos en el espacio: dativo si está debajo (wo?), acusativo si va debajo (wohin?). «Entre» personas y con edades, dativo.",
      junta: [],
      usos: [
        { t: "Estar debajo de", con: "la mesa, la cama, un árbol, el puente", cuando: "Cuando algo está más abajo (wo?): dativo.", week: 14,
          ex: [["Die Katze schläft *unter dem* Bett.", "La gata duerme debajo de la cama."], ["Deine Schuhe stehen *unter dem* Stuhl.", "Tus zapatos están debajo de la silla."]] },
        { t: "Ir o poner debajo de", con: "los mismos lugares, con legen, stellen, laufen", cuando: "Cuando algo va a parar abajo (wohin?): acusativo.", week: 14,
          ex: [["Leg den Teppich *unter den* Tisch!", "¡Poné la alfombra debajo de la mesa!"], ["Der Hund läuft *unter das* Sofa.", "El perro se mete debajo del sillón."]] },
        { t: "Menos de", con: "números, precios, edades, grados", cuando: "Cuando no llegás a un número. Lo contrario de über.", week: 14,
          ex: [["Das Hemd kostet *unter* 20 Euro.", "La camisa cuesta menos de 20 euros."], ["Kinder *unter* sechs Jahren bezahlen nichts.", "Los menores de seis años no pagan."]] },
        { t: "Entre varios", con: "amigos, compañeros, un grupo de cosas", cuando: "Cuando algo pasa o está dentro de un grupo: dativo.", week: 20,
          ex: [["*Unter* Freunden sagt man „du“.", "Entre amigos se tratan de «vos»."], ["*Unter den* Gästen war auch ein Minister.", "Entre los invitados había también un ministro."]] }
      ],
      verbos: [
        ["leiden unter (+ Dat.)", "sufrir por", "Viele leiden *unter* dem Lärm."],
        ["verstehen unter (+ Dat.)", "entender por", "Was verstehst du *unter* Freiheit?"]
      ],
      fijas: [["unter anderem", "entre otras cosas"], ["unter der Woche", "durante la semana, de lunes a viernes"], ["unter uns gesagt", "dicho entre nosotros"], ["unter Druck", "bajo presión"]],
      ojo: "«Entre» son dos: en medio de **dos** cosas es *zwischen* (*zwischen dem Fenster und der Tür*); dentro de un **grupo**, *unter* (*unter Freunden*).",
      q: [
        { s: "Der Hund schläft gern ___ Tisch.", a: "unter dem", o: ["unter dem", "unter den", "unter das"], u: 0, why: "Está ahí, durmiendo (wo?): dativo." },
        { s: "Stell die Kartons bitte ___ Bett!", a: "unter das", o: ["unter das", "unter dem", "unter den"], u: 1, why: "Van a parar ahí (wohin?): acusativo, *das Bett*." },
        { s: "Das Hotel ist sehr billig: Ein Zimmer kostet ___ 40 Euro!", a: "unter", o: ["unter", "über", "vor"], u: 2, why: "Es barato, menos de 40: *unter*. *über* sería más de." },
        { s: "Hier sind wir ___ Freunden, du kannst alles sagen.", a: "unter", o: ["unter", "zwischen", "aus"], u: 3, why: "Dentro de un grupo: *unter*. *zwischen* es en medio de dos." },
        { s: "___ den Gästen sind auch drei Lehrer aus Chile.", a: "Unter", o: ["Unter", "Durch", "Über"], u: 3, why: "Forman parte del grupo de invitados: *unter* + dativo." },
        { s: "Kinder ___ sechs Jahren müssen hier nichts bezahlen.", a: "unter", o: ["unter", "über", "um"], u: 2, why: "Menos de seis: *unter*, con edades en dativo (*Jahren*)." }
      ] },

    /* ------------------------------------------- más de dos casos */
    { p: "zwischen", vin: "p-entre", week: 14, es: "entre (dos)",
      idea: "En el medio de dos: dos cosas, dos horas, dos personas.",
      caso: "Dos casos en el espacio: dativo si está en el medio (wo?), acusativo si va a parar ahí (wohin?). Con tiempo, y cuando algo es entre dos personas o dos ideas, dativo. Vale para las dos cosas que une *und*.",
      junta: [],
      usos: [
        { t: "Estar entre dos cosas", con: "muebles, edificios, ciudades: zwischen … und …", cuando: "Cuando algo está en el medio (wo?): dativo.", week: 14,
          ex: [["Das Sofa steht *zwischen dem* Fenster und der Tür.", "El sillón está entre la ventana y la puerta."], ["Bonn liegt *zwischen* Köln und Koblenz.", "Bonn queda entre Colonia y Coblenza."]] },
        { t: "Poner entre dos cosas", con: "los mismos lugares, con stellen, legen, setzen", cuando: "Cuando algo va a parar al medio (wohin?): acusativo.", week: 14,
          ex: [["Ich stelle die Lampe *zwischen das* Bett und den Schrank.", "Pongo la lámpara entre la cama y el placard."], ["Leg das Foto *zwischen die* Bücher!", "¡Poné la foto entre los libros!"]] },
        { t: "Entre dos momentos", con: "horas, días, años", cuando: "Cuando algo pasa en ese rato: dativo.", week: 14,
          ex: [["Ich komme *zwischen* acht und neun Uhr.", "Llego entre las ocho y las nueve."], ["*Zwischen* Montag und Mittwoch habe ich keine Zeit.", "Entre el lunes y el miércoles no tengo tiempo."]] },
        { t: "Entre dos personas o dos ideas", con: "der Unterschied (la diferencia), das Gespräch (la charla)", cuando: "Cuando comparás dos cosas o hablás de lo que hay entre dos: dativo.", week: 20,
          ex: [["Was ist der Unterschied *zwischen* „seit“ und „vor“?", "¿Cuál es la diferencia entre «seit» y «vor»?"], ["Das bleibt *zwischen* dir und mir.", "Esto queda entre vos y yo."]] }
      ],
      verbos: [
        ["wählen zwischen (+ Dat.)", "elegir entre", "Sie können *zwischen* Fleisch und Fisch wählen."],
        ["unterscheiden zwischen (+ Dat.)", "distinguir entre", "Er unterscheidet nicht *zwischen* Arbeit und Freizeit."]
      ],
      fijas: [["zwischen Tür und Angel", "a las apuradas, de parado"], ["zwischen den Zeilen", "entre líneas"]],
      ojo: "Nuestro «entre» son dos: en el medio de **dos** es *zwischen*; dentro de un **grupo**, *unter* (*unter Freunden*). Y «de lunes a viernes» no es *zwischen*, es *von Montag bis Freitag*.",
      q: [
        { s: "Der Stuhl steht ___ Bett und dem Schrank.", a: "zwischen dem", o: ["zwischen dem", "zwischen das", "zwischen den"], u: 0, why: "Ya está ahí, en el medio (wo?): dativo, *das Bett* → *dem*." },
        { s: "Stell den Stuhl bitte ___ Bett und den Schrank!", a: "zwischen das", o: ["zwischen das", "zwischen dem", "zwischen der"], u: 1, why: "Va a parar al medio (wohin?): acusativo; *den Schrank* te lo confirma." },
        { s: "Kannst du ___ drei und vier Uhr kommen?", a: "zwischen", o: ["zwischen", "von", "um"], u: 2, why: "En ese rato, entre las tres y las cuatro: *zwischen … und*. *von* pediría *bis*." },
        { s: "Ich bin ___ Montag und Mittwoch in Wien.", a: "zwischen", o: ["zwischen", "von", "seit"], u: 2, why: "Con *und* en el medio, *zwischen*; con *bis* sería *von*." },
        { s: "Was ist der Unterschied ___ „nach“ und „zu“?", a: "zwischen", o: ["zwischen", "unter", "neben"], u: 3, why: "La diferencia entre dos cosas: *zwischen*." },
        { s: "Sag es niemandem, das bleibt ___ dir und mir!", a: "zwischen", o: ["zwischen", "unter", "für"], u: 3, why: "Son dos personas, no un grupo: *zwischen*." }
      ] },

    { p: "neben", vin: "p-al-lado", week: 14, es: "al lado de; además de",
      idea: "Uno al lado del otro, en el espacio o sumado.",
      caso: "Dos casos en el espacio: dativo si está al lado (wo?), acusativo si va a parar al lado (wohin?). «Además de», siempre dativo.",
      junta: [],
      usos: [
        { t: "Estar al lado de", con: "muebles, edificios, personas", cuando: "Cuando algo está junto a otra cosa (wo?): dativo.", week: 14,
          ex: [["Der Stuhl steht *neben dem* Schrank.", "La silla está al lado del placard."], ["Im Kino sitze ich immer *neben* dir.", "En el cine siempre me siento al lado tuyo."]] },
        { t: "Poner o ir al lado de", con: "los mismos lugares, con stellen, legen, setzen", cuando: "Cuando algo va a parar al lado (wohin?): acusativo.", week: 14,
          ex: [["Stell den Koffer *neben die* Tür!", "¡Poné la valija al lado de la puerta!"], ["Ich lege das Handy *neben das* Bett.", "Dejo el celular al lado de la cama."]] },
        { t: "Además de", con: "un trabajo, un idioma, una actividad", cuando: "Cuando sumás una cosa a otra: dativo.", week: 20,
          ex: [["*Neben der* Arbeit lernt sie Deutsch.", "Además de trabajar, estudia alemán."], ["*Neben* Spanisch spricht er auch Italienisch.", "Además de castellano, habla también italiano."]] }
      ],
      verbos: [],
      fijas: [["neben der Spur sein", "estar perdido, no dar una (coloquial)"]],
      ojo: "«Al lado mío» es *neben mir*, con el pronombre en dativo. Si solo queda cerca, es *in der Nähe von* o, con ciudades, *bei*. Si está pegado a un borde o a una pared, *an*. Y «el de al lado», sin nombrar qué, es *nebenan*.",
      q: [
        { s: "Die Lampe steht schon ___ Bett.", a: "neben dem", o: ["neben dem", "neben das", "neben der"], u: 0, why: "Ya está ahí (wo?): dativo, *das Bett* → *dem*." },
        { s: "Wer sitzt am Tisch ___ dir?", a: "neben", o: ["neben", "zwischen", "gegen"], u: 0, why: "Al lado de una sola persona: *neben* + dativo. *zwischen* necesita dos." },
        { s: "Stell die Flasche bitte ___ Lampe!", a: "neben die", o: ["neben die", "neben der", "neben den"], u: 1, why: "Va a parar al lado (wohin?): acusativo, *die Lampe* → *die*." },
        { s: "Ich lege den Schlüssel immer ___ Telefon.", a: "neben das", o: ["neben das", "neben dem", "neben den"], u: 1, why: "Lo ponés ahí (wohin?): *legen* con acusativo, *das Telefon*." },
        { s: "___ der Arbeit macht Eva noch einen Deutschkurs.", a: "Neben", o: ["Neben", "Zwischen", "Gegen"], u: 2, why: "Una cosa sumada a otra: *neben* + dativo, además de." },
        { s: "___ Deutsch spricht Paul auch Spanisch und Italienisch.", a: "Neben", o: ["Neben", "Zwischen", "Ohne"], u: 2, why: "*auch* suma: además de alemán → *neben*." }
      ] },

    { p: "hinter", vin: "p-detras", week: 14, es: "detrás de, atrás de",
      idea: "Del lado de atrás: de una cosa, de una persona, o algo que ya dejaste atrás.",
      caso: "Dos casos en el espacio: dativo si está atrás (wo?), acusativo si va a parar atrás (wohin?). En sentido figurado, casi siempre dativo.",
      junta: [],
      usos: [
        { t: "Estar detrás de", con: "casas, puertas, muebles, personas", cuando: "Cuando algo está del lado de atrás (wo?): dativo.", week: 14,
          ex: [["Der Garten ist *hinter dem* Haus.", "El jardín está detrás de la casa."], ["Im Bus sitzt Anna *hinter* mir.", "En el colectivo, Anna está sentada atrás mío."]] },
        { t: "Ir o poner detrás de", con: "los mismos lugares, con stellen, legen, laufen", cuando: "Cuando algo va a parar atrás (wohin?): acusativo.", week: 14,
          ex: [["Stell die Kartons *hinter die* Tür!", "¡Poné las cajas detrás de la puerta!"], ["Die Katze läuft *hinter das* Sofa.", "La gata se mete detrás del sillón."]] },
        { t: "Ya pasó, o te apoyan", con: "etwas hinter sich haben (ya haberlo pasado), hinter jemandem stehen (apoyar a alguien)", cuando: "Cuando dejaste atrás algo difícil, o alguien te respalda: dativo.", week: 20,
          ex: [["Den Umzug haben wir *hinter* uns.", "La mudanza ya la dejamos atrás."], ["Meine Familie steht *hinter* mir.", "Mi familia me apoya."]] }
      ],
      verbos: [
        ["stehen hinter (+ Dat.)", "apoyar a", "Der Chef steht *hinter* seinen Leuten."],
        ["stecken hinter (+ Dat.)", "estar detrás de, ser la causa", "Was steckt *hinter* dieser Idee?"]
      ],
      fijas: [["hinter den Kulissen", "entre bambalinas"], ["hinter meinem Rücken", "a mis espaldas"]],
      ojo: "«Atrás», solo, sin decir de qué, es *hinten*: *Ich sitze hinten*. *hinter* siempre va con algo: *hinter dem Haus*. En el tiempo, «después de» no es *hinter*, es *nach*.",
      q: [
        { s: "Der Park ist direkt ___ Bahnhof.", a: "hinter dem", o: ["hinter dem", "hinter den", "hinter die"], u: 0, why: "Queda ahí (wo?): dativo, *der Bahnhof* → *dem*." },
        { s: "Das Kind steht ___ Tür und wartet.", a: "hinter der", o: ["hinter der", "hinter die", "hinter dem"], u: 0, why: "Está ahí parado (wo?): dativo, *die Tür* → *der*." },
        { s: "Leg die Tasche bitte ___ Stuhl!", a: "hinter den", o: ["hinter den", "hinter dem", "hinter das"], u: 1, why: "La ponés ahí (wohin?): acusativo, *der Stuhl* → *den*." },
        { s: "Ich stelle den Koffer ___ Sofa, dann sieht ihn niemand.", a: "hinter das", o: ["hinter das", "hinter dem", "hinter den"], u: 1, why: "*stellen* lo lleva hasta ahí: acusativo, *das Sofa*." },
        { s: "Die Reise war lang, aber jetzt haben wir sie ___ uns.", a: "hinter", o: ["hinter", "vor", "neben"], u: 2, why: "Ya pasó: *etwas hinter sich haben*. *vor uns* sería lo que falta." },
        { s: "Meine Eltern helfen mir immer, sie stehen ___ mir.", a: "hinter", o: ["hinter", "gegen", "unter"], u: 2, why: "Te respaldan: *hinter jemandem stehen*, con dativo." }
      ] },

    /* -------------------------------------- más con acusativo */
    { p: "gegen", vin: "pero", week: 20, es: "contra, en contra de; a eso de (hora)",
      idea: "De frente contra algo: una pared, un plan, un dolor… o una hora a la que te vas acercando.",
      caso: "Siempre acusativo.",
      junta: [],
      usos: [
        { t: "En contra de", con: "planes, leyes, personas, equipos", cuando: "Cuando no estás de acuerdo o jugás contra alguien. Lo contrario es für.", week: 20,
          ex: [["Ich bin *gegen* den Plan.", "Estoy en contra del plan."], ["Argentinien spielt heute *gegen* Brasilien.", "Argentina juega hoy contra Brasil."]] },
        { t: "Chocar contra", con: "un árbol, la pared, la puerta", cuando: "Cuando algo se mueve y da de lleno.", week: 20,
          ex: [["Das Auto ist *gegen* einen Baum gefahren.", "El auto chocó contra un árbol."], ["Er läuft *gegen* die Tür.", "Se lleva por delante la puerta."]] },
        { t: "Para un malestar", con: "Kopfschmerzen, Fieber, Husten (tos), con Tablette o helfen", cuando: "Cuando un remedio combate algo. En castellano decimos «para».", week: 20,
          ex: [["Haben Sie etwas *gegen* Kopfschmerzen?", "¿Tiene algo para el dolor de cabeza?"], ["Diese Tablette hilft *gegen* Fieber.", "Esta pastilla es buena para la fiebre."]] },
        { t: "A eso de", con: "horas y momentos del día: gegen acht, gegen Mittag", cuando: "Cuando la hora es aproximada. Sin artículo.", week: 20,
          ex: [["Ich komme *gegen* acht.", "Llego a eso de las ocho."], ["*Gegen* Mittag wird es warm.", "Hacia el mediodía empieza a hacer calor."]] }
      ],
      verbos: [
        ["sein gegen", "estar en contra de", "Sie ist *gegen* das neue Gesetz."],
        ["etwas haben gegen", "tener algo en contra de", "Hast du etwas *gegen* meinen Bruder?"],
        ["protestieren gegen", "protestar contra", "Viele protestieren *gegen* die Regierung."],
        ["kämpfen gegen", "luchar contra", "Sie kämpfen *gegen* den Klimawandel."],
        ["verstoßen gegen", "violar, infringir", "Das verstößt *gegen* die Regeln."]
      ],
      fijas: [["gegen Ende", "hacia el final"], ["gegen meinen Willen", "contra mi voluntad"]],
      ojo: "Un remedio «para» la fiebre no es *für*, es *gegen*: combate la fiebre. *gegen acht* es aproximado; en punto es *um acht*. Y algo colgado o apoyado en la pared está *an der Wand*: *gegen* es dar contra ella.",
      q: [
        { s: "Bist du für den Plan oder ___ ihn?", a: "gegen", o: ["gegen", "ohne", "um"], u: 0, why: "Lo contrario de *für*: *gegen* + acusativo, *ihn*." },
        { s: "Am Sonntag spielt Deutschland ___ Italien.", a: "gegen", o: ["gegen", "für", "um"], u: 0, why: "Un equipo contra el otro: *gegen*." },
        { s: "Mein Vater ist mit dem Auto ___ Baum gefahren.", a: "gegen einen", o: ["gegen einen", "gegen einem", "gegen ein"], u: 1, why: "*gegen* pide siempre acusativo; *der Baum* → *einen*." },
        { s: "Ich brauche eine Tablette ___ Kopfschmerzen.", a: "gegen", o: ["gegen", "um", "zu"], u: 2, why: "La pastilla combate el dolor: *gegen*." },
        { s: "Ich komme nicht pünktlich um acht, sondern ___ acht.", a: "gegen", o: ["gegen", "am", "seit"], u: 3, why: "No es en punto sino a eso de las ocho: *gegen acht*." },
        { s: "Viele Leute protestieren ___ die hohen Mieten.", a: "gegen", o: ["gegen", "ohne", "an"], u: 0, why: "*protestieren gegen* + acusativo: están en contra." }
      ] },

    { p: "ohne", vin: "rg-sin", week: 20, es: "sin",
      idea: "Lo que falta: una cosa, una persona o una acción.",
      caso: "Siempre acusativo: *ohne meinen Bruder, ohne dich*.",
      junta: [],
      usos: [
        { t: "Sin algo, en general", con: "Zucker, Geld, Zeit, Ausweis", cuando: "Cuando falta algo y no importa cuál. Casi siempre sin artículo.", week: 20,
          ex: [["Kaffee *ohne* Zucker, bitte!", "¡Café sin azúcar, por favor!"], ["*Ohne* Ausweis geht es leider nicht.", "Sin documento, lamentablemente, no se puede."]] },
        { t: "Sin alguien o algo concreto", con: "pronombres, mein, dein, der", cuando: "Cuando sabés quién o qué falta: acusativo.", week: 20,
          ex: [["Wir fahren nicht *ohne* dich.", "No nos vamos sin vos."], ["Er geht nie *ohne seinen* Hund aus dem Haus.", "Nunca sale de casa sin su perro."]] },
        { t: "Sin hacer algo", con: "ohne … zu + infinitivo; con otro sujeto, ohne dass", cuando: "Cuando falta una acción. El infinitivo con *zu* va al final.", week: 34,
          ex: [["Er ist gegangen, *ohne* ein Wort zu sagen.", "Se fue sin decir una palabra."], ["Sie ist gekommen, *ohne* dass ich sie eingeladen hatte.", "Vino sin que yo la invitara."]] }
      ],
      verbos: [],
      fijas: [["ohne Zweifel", "sin duda"], ["ohne Weiteres", "sin problema, así nomás"], ["nicht ohne Grund", "por algo es"]],
      ojo: "Después de *ohne* no va *kein*: «sin plata» es *ohne Geld*. «Sin mí» es *ohne mich*, acusativo, aunque «conmigo» sea *mit mir*. Y «sin hablar» no es *ohne sprechen*: es *ohne zu sprechen*.",
      q: [
        { s: "Ich mag keinen Zucker. Einen Tee ___ Zucker, bitte!", a: "ohne", o: ["ohne", "mit", "gegen"], u: 0, why: "No le gusta el azúcar, así que lo pide sin: *ohne Zucker*." },
        { s: "___ Geld kann man leider nichts kaufen.", a: "Ohne", o: ["Ohne", "Mit", "Für"], u: 0, why: "Si no se puede comprar nada, es que falta la plata: *ohne Geld*." },
        { s: "Ich bin allein: Meine Freunde sind ___ mich ins Kino gegangen.", a: "ohne", o: ["ohne", "mit", "um"], u: 1, why: "Se fueron y vos quedaste solo: *ohne* + acusativo, *mich*." },
        { s: "Meine Oma reist nie ohne ___ Koffer.", a: "ihren", o: ["ihren", "ihrem", "ihr"], u: 1, why: "*ohne* pide acusativo; *der Koffer* → *ihren*." },
        { s: "Lukas war sauer und ist gegangen, ___ ein Wort zu sagen.", a: "ohne", o: ["ohne", "für", "gegen"], u: 2, why: "Falta la acción: *ohne … zu* + infinitivo, sin decir." },
        { s: "Man kann hier gut essen, ___ viel Geld zu bezahlen.", a: "ohne", o: ["ohne", "für", "mit"], u: 2, why: "Con *zu bezahlen* al final, «sin pagar»: *ohne … zu*." }
      ] },

    { p: "bis", vin: "p-hasta", week: 1, es: "hasta",
      idea: "El límite: hasta ahí llega algo, en el tiempo o en el camino.",
      caso: "Acusativo, pero casi siempre va sin artículo y no se nota. Si hace falta el artículo, se suma *zu* y manda el dativo: *bis zum, bis zur*.",
      junta: [],
      usos: [
        { t: "Hasta un momento, y para despedirte", con: "horas, días, meses, años; morgen, bald, jetzt", cuando: "Cuando decís cuándo termina algo o cuándo se vuelven a ver. Sin artículo.", week: 1,
          ex: [["Tschüss, *bis* morgen!", "¡Chau, hasta mañana!"], ["Das Büro ist *bis* Freitag geschlossen.", "La oficina está cerrada hasta el viernes."]] },
        { t: "De tal hora a tal hora", con: "von … bis, con horas, días, años", cuando: "Cuando decís cuándo empieza y cuándo termina.", week: 8,
          ex: [["Ich arbeite von neun *bis* fünf.", "Trabajo de nueve a cinco."], ["Wir sind von Montag *bis* Mittwoch in Rom.", "Estamos en Roma de lunes a miércoles."]] },
        { t: "Hasta un lugar o una fecha con artículo", con: "bis zum (der, das), bis zur (die)", cuando: "Cuando el límite lleva artículo.", week: 20,
          ex: [["Gehen Sie *bis zur* Ampel!", "¡Siga hasta el semáforo!"], ["Ich bleibe *bis zum* 1. Mai.", "Me quedo hasta el 1.º de mayo."]] },
        { t: "Hasta una ciudad", con: "ciudades y países sin artículo", cuando: "Cuando el viaje llega hasta ahí.", week: 20,
          ex: [["Der Zug fährt nur *bis* Köln.", "El tren va solo hasta Colonia."], ["*Bis* Berlin sind es noch zwei Stunden.", "Hasta Berlín faltan dos horas."]] },
        { t: "Hasta que", con: "una oración, con el verbo al final", cuando: "Cuando el límite es algo que tiene que pasar.", week: 28,
          ex: [["Warte hier, *bis* ich zurückkomme!", "¡Esperá acá hasta que vuelva!"], ["Wir bleiben, *bis* der Regen aufhört.", "Nos quedamos hasta que pare la lluvia."]] }
      ],
      verbos: [],
      fijas: [["Bis bald!", "¡Hasta pronto!"], ["Bis gleich!", "¡Nos vemos en un ratito!"], ["Bis später!", "¡Hasta luego!"], ["bis jetzt", "hasta ahora, por el momento"], ["bis auf + Akk.", "salvo, excepto"]],
      ojo: "«Hasta» en el sentido de «incluso» no es *bis*, es *sogar*: *Sogar Oma tanzt*. Y «no llega hasta el lunes» es *Er kommt erst am Montag*, sin *bis*.",
      q: [
        { s: "Tschüss, Anna, ___ morgen!", a: "bis", o: ["bis", "um", "am"], u: 0, why: "Hasta que se vean de nuevo: *bis morgen*." },
        { s: "Der Kurs ist von neun ___ elf Uhr.", a: "bis", o: ["bis", "um", "am"], u: 1, why: "*von* abre y *bis* cierra: de nueve a once." },
        { s: "Gehen Sie geradeaus ___ Haltestelle!", a: "bis zur", o: ["bis zur", "bis zum", "bis die"], u: 2, why: "Con artículo se suma *zu*, en dativo: *die Haltestelle* → *bis zur*." },
        { s: "Wir bleiben ___ 3. Mai in Wien.", a: "bis zum", o: ["bis zum", "bis zur", "bis den"], u: 2, why: "Una fecha lleva artículo, *der 3. Mai* → *bis zum*." },
        { s: "Dieser Zug fährt nur ___ Hamburg. Dort müssen wir umsteigen.", a: "bis", o: ["bis", "aus", "seit"], u: 3, why: "El tren termina ahí: *bis Hamburg*, sin artículo." },
        { s: "Bleib bitte im Bett, ___ das Fieber weg ist!", a: "bis", o: ["bis", "um", "gegen"], u: 4, why: "Hasta que pase algo, con el verbo al final: *bis*." }
      ] },

    /* ------------------------------------------ más con dativo */
    { p: "ab", vin: "p-desde-ahora", week: 20, es: "a partir de, desde",
      idea: "Un punto de arranque: de ahí en adelante.",
      caso: "Dativo: *ab dem 1. Mai*. Casi siempre va sin artículo, y entonces el caso no se ve. Con tiempo también se usa el acusativo: *ab nächste Woche*.",
      junta: [],
      usos: [
        { t: "A partir de un momento", con: "días, horas, fechas; morgen, heute, jetzt", cuando: "Cuando algo empieza ahora o más adelante.", week: 20,
          ex: [["*Ab* Montag arbeite ich hier.", "A partir del lunes trabajo acá."], ["*Ab* acht Uhr gibt es Frühstück.", "Desde las ocho hay desayuno."]] },
        { t: "A partir de una edad o un precio", con: "números: Jahre, Euro, Personen", cuando: "Cuando ese número es el mínimo.", week: 20,
          ex: [["Der Film ist *ab* zwölf Jahren.", "La película es para mayores de doce."], ["Zimmer gibt es schon *ab* vierzig Euro.", "Hay habitaciones ya desde cuarenta euros."]] },
        { t: "Saliendo de un lugar", con: "ciudades, estaciones, aeropuertos, con trenes y vuelos", cuando: "Cuando el viaje empieza ahí. Sin artículo.", week: 20,
          ex: [["Der Zug fährt *ab* Köln.", "El tren sale de Colonia."], ["*Ab* Frankfurt fliegen wir direkt.", "Desde Fráncfort volamos directo."]] }
      ],
      verbos: [],
      fijas: [["ab und zu", "de vez en cuando"], ["ab sofort", "desde ya, con efecto inmediato"], ["ab jetzt", "de ahora en más"]],
      ojo: "Nuestro «desde» son tres: si todavía no empezó, *ab Montag*; si ya empezó y sigue, *seit Montag*; si decís también hasta cuándo, *von Montag bis Freitag*. El *ab* de *abfahren* o *abholen* es un prefijo: ese va al final.",
      q: [
        { s: "___ morgen stehe ich früh auf!", a: "Ab", o: ["Ab", "Seit", "Vor"], u: 0, why: "Todavía no empezó: a partir de mañana, *ab*. *seit* mira para atrás." },
        { s: "Heute ist das Café noch geschlossen, aber ___ Montag ist es wieder offen.", a: "ab", o: ["ab", "seit", "von"], u: 0, why: "Empieza el lunes que viene y sigue: *ab Montag*." },
        { s: "Der Film ist ___ sechzehn Jahren. Meine Tochter ist zwölf, sie darf ihn nicht sehen.", a: "ab", o: ["ab", "unter", "vor"], u: 1, why: "Dieciséis es la edad mínima: *ab sechzehn Jahren*." },
        { s: "Hier gibt es schon Zimmer ___ dreißig Euro, die großen kosten mehr.", a: "ab", o: ["ab", "seit", "aus"], u: 1, why: "Treinta es el precio mínimo: *ab dreißig Euro*." },
        { s: "Wir fahren mit dem Bus nach Frankfurt, und ___ Frankfurt fliegen wir nach Buenos Aires.", a: "ab", o: ["ab", "bis", "zu"], u: 2, why: "El vuelo sale de ahí: *ab Frankfurt*." },
        { s: "Unser Zug fährt um acht ___ Berlin, wir steigen also dort ein.", a: "ab", o: ["ab", "seit", "unter"], u: 2, why: "Berlín es el punto de salida: *ab Berlin*." }
      ] },

    { p: "gegenüber", vin: "p-frente", week: 20, es: "enfrente de; hacia, con (el trato); en comparación con",
      idea: "Cara a cara: dos lugares, dos personas o dos cosas que comparás.",
      caso: "Siempre dativo. Con un sustantivo va adelante o atrás; con un pronombre, siempre atrás: *mir gegenüber*.",
      junta: [],
      usos: [
        { t: "Enfrente de un lugar", con: "la estación, el correo, el banco, la iglesia", cuando: "Cuando dos lugares se miran, con la calle o algo en el medio.", week: 20,
          ex: [["Die Post ist *gegenüber dem* Bahnhof.", "El correo está enfrente de la estación."], ["Wir wohnen *gegenüber der* Apotheke.", "Vivimos enfrente de la farmacia."]] },
        { t: "Enfrente de una persona", con: "pronombres en dativo: mir, dir, ihm, ihr…", cuando: "Cuando alguien está cara a cara con otro. El pronombre va adelante.", week: 20,
          ex: [["Sie sitzt mir *gegenüber*.", "Está sentada enfrente mío."], ["Im Zug sitzt ihm eine Frau *gegenüber*.", "En el tren hay una mujer sentada enfrente de él."]] },
        { t: "Cómo tratás a alguien", con: "höflich, ehrlich, fair + una persona", cuando: "Cuando decís cómo es alguien con otro.", week: 25,
          ex: [["Er ist mir *gegenüber* immer höflich.", "Conmigo siempre es amable."], ["Den Gästen *gegenüber* war sie sehr freundlich.", "Con los invitados fue muy simpática."]] },
        { t: "En comparación con", con: "el año pasado, el mes pasado, otros países", cuando: "Cuando comparás números. Típico de los diarios.", week: 33,
          ex: [["*Gegenüber dem* letzten Jahr sind die Preise gestiegen.", "En comparación con el año pasado, los precios subieron."], ["Die Miete ist *gegenüber dem* letzten Monat gleich geblieben.", "El alquiler quedó igual que el mes pasado."]] }
      ],
      verbos: [],
      fijas: [["das Haus gegenüber", "la casa de enfrente"], ["schräg gegenüber", "en diagonal, casi enfrente"]],
      ojo: "Con pronombre no va adelante: «gegenüber mir» está mal, es *mir gegenüber*. «Delante de» es *vor*: el auto *vor dem Haus* está de este lado de la calle; el café *gegenüber dem Haus*, del otro.",
      q: [
        { s: "Die Bank ist direkt gegenüber ___ Bahnhof.", a: "dem", o: ["dem", "den", "der"], u: 0, why: "*gegenüber* pide dativo; *der Bahnhof* → *dem*." },
        { s: "Geh nur über die Straße: Das Hotel ist ___ der Post.", a: "gegenüber", o: ["gegenüber", "zwischen", "aus"], u: 0, why: "Del otro lado de la calle: enfrente, *gegenüber*. *zwischen* necesita dos." },
        { s: "Im Restaurant sitzt mein Chef ___ gegenüber.", a: "mir", o: ["mir", "mich", "ich"], u: 1, why: "El pronombre va adelante y en dativo: *mir gegenüber*." },
        { s: "Paul sitzt am Fenster und Anna sitzt ___ gegenüber.", a: "ihm", o: ["ihm", "ihn", "er"], u: 1, why: "Enfrente de él: dativo, *ihm gegenüber*." },
        { s: "Alle mögen Lukas: Er ist den Kollegen ___ immer höflich.", a: "gegenüber", o: ["gegenüber", "zwischen", "gegen"], u: 2, why: "Cómo trata a los compañeros: dativo + *gegenüber*, detrás." },
        { s: "___ dem letzten Jahr ist Brot zehn Prozent teurer.", a: "Gegenüber", o: ["Gegenüber", "Zwischen", "Unter"], u: 3, why: "Comparás los precios de dos años: *gegenüber* + dativo." }
      ] },

    /* ------------------------------------------------ con genitivo */
    { p: "wegen", vin: "porque", week: 26, es: "por, a causa de, por lo de",
      idea: "La causa: algo pasó, y por eso pasa otra cosa.",
      caso: "Genitivo, sobre todo por escrito: *wegen des Regens*. Hablando también se oye el dativo: *wegen dem Regen*.",
      junta: [],
      usos: [
        { t: "A causa de", con: "el tiempo, una huelga, una demora, un trabajo", cuando: "Cuando un hecho explica lo que pasa.", week: 26,
          ex: [["*Wegen des* Streiks fällt der Zug aus.", "Por la huelga se cancela el tren."], ["*Wegen der* Kinder bleiben wir heute zu Hause.", "Por los chicos hoy nos quedamos en casa."]] },
        { t: "Por lo de", con: "un aviso, una factura, un turno, con anrufen, schreiben, kommen", cuando: "Cuando decís por qué tema llamás o escribís.", week: 26,
          ex: [["Ich rufe *wegen der* Wohnung an.", "Llamo por lo del departamento."], ["Ich komme *wegen der* Anzeige.", "Vengo por el aviso."]] },
        { t: "Por mi culpa, por vos", con: "formas especiales: meinetwegen, deinetwegen, seinetwegen, ihretwegen", cuando: "Cuando la causa es una persona. Hablando se oye también *wegen mir, wegen dir*.", week: 26,
          ex: [["*Deinetwegen* sind wir zu spät!", "¡Por tu culpa llegamos tarde!"], ["Er ist nur *ihretwegen* nach Wien gezogen.", "Se mudó a Viena solo por ella."]] }
      ],
      verbos: [
        ["sich streiten wegen", "pelearse por", "Sie streiten sich *wegen* des Geldes."],
        ["sich Sorgen machen wegen", "preocuparse por", "Mach dir *wegen* der Prüfung keine Sorgen!"]
      ],
      fijas: [["meinetwegen", "por mí, está bien"], ["Von wegen!", "¡qué va!, ¡ni ahí!"], ["wegen Krankheit geschlossen", "cerrado por enfermedad (cartel)"]],
      ojo: "*wegen* va con un sustantivo; con un verbo es *weil*: *wegen des Regens*, pero *weil es regnet*. Nuestro «por» de agradecer es *für* (*Danke für den Brief*) y el del camino, *durch* (*durch den Park*).",
      q: [
        { s: "Der Zug fällt heute ___ des Streiks aus.", a: "wegen", o: ["wegen", "trotz", "statt"], u: 0, why: "La huelga es la causa: *wegen*." },
        { s: "___ der Verspätung haben wir den Anschluss verpasst.", a: "Wegen", o: ["Wegen", "Trotz", "Ohne"], u: 0, why: "Perdieron la combinación por la demora: *wegen*." },
        { s: "___ es regnet, bleiben wir zu Hause.", a: "Weil", o: ["Weil", "Wegen", "Trotz"], u: 0, why: "Hay un verbo (*regnet*): *weil*. *wegen* solo va con un sustantivo." },
        { s: "Guten Tag, ich rufe ___ der Anzeige an. Ist die Wohnung noch frei?", a: "wegen", o: ["wegen", "trotz", "während"], u: 1, why: "El tema por el que llama: *wegen der Anzeige*." },
        { s: "Ich schreibe Ihnen ___ der Miete: Sie ist zu hoch.", a: "wegen", o: ["wegen", "trotz", "statt"], u: 1, why: "Por lo del alquiler, el motivo de la carta: *wegen*." },
        { s: "Entschuldigt bitte! Ich habe zu lange geschlafen. ___ sind wir jetzt zu spät.", a: "Meinetwegen", o: ["Meinetwegen", "Deinetwegen", "Seinetwegen"], u: 2, why: "La culpa es de quien habla (*ich*): *meinetwegen*." }
      ] },

    { p: "trotz", vin: "aunque", week: 26, es: "a pesar de",
      idea: "Había un obstáculo y no alcanzó: pasó igual.",
      caso: "Genitivo, sobre todo por escrito: *trotz des Regens*. Hablando también se oye el dativo: *trotz dem Regen*.",
      junta: [],
      usos: [
        { t: "A pesar de lo que pasa afuera", con: "el tiempo, una huelga, un precio alto", cuando: "Cuando algo de afuera no te frena.", week: 26,
          ex: [["*Trotz des* Regens gehen wir spazieren.", "A pesar de la lluvia salimos a caminar."], ["*Trotz der* hohen Miete bleibt sie hier wohnen.", "A pesar del alquiler alto, se queda a vivir acá."]] },
        { t: "A pesar de lo que le pasa a uno", con: "el miedo, una enfermedad, la edad, un problema", cuando: "Cuando uno sigue adelante igual, aunque algo le pase.", week: 26,
          ex: [["*Trotz ihrer* Angst ist sie geflogen.", "A pesar del miedo, viajó en avión."], ["*Trotz seiner* Probleme ist er immer freundlich.", "A pesar de sus problemas, siempre es amable."]] },
        { t: "Sin artículo", con: "Regen, Fieber, Verspätung, Verbot (prohibición)", cuando: "Cuando nombrás el obstáculo en general.", week: 26,
          ex: [["*Trotz* Fieber ist er zur Arbeit gegangen.", "Fue al trabajo con fiebre y todo."], ["*Trotz* Verspätung haben wir den Anschluss bekommen.", "A pesar de la demora, alcanzamos la combinación."]] }
      ],
      verbos: [],
      fijas: [["trotz allem", "a pesar de todo"], ["trotzdem", "igual, aun así (solo, sin sustantivo)"]],
      ojo: "Son tres para lo mismo: *trotz* + sustantivo (*trotz des Regens*), *obwohl* + oración (*obwohl es regnet*) y *trotzdem* solo (*Es regnet. Trotzdem gehen wir*).",
      q: [
        { s: "Wir sind ___ des Regens ans Meer gefahren, denn das Hotel war schon bezahlt.", a: "trotz", o: ["trotz", "wegen", "statt"], u: 0, why: "La lluvia estaba en contra y fueron igual: *trotz*." },
        { s: "___ des Streiks ist unser Zug heute pünktlich gefahren.", a: "Trotz", o: ["Trotz", "Wegen", "Statt"], u: 0, why: "Con huelga uno espera que no salga, y salió: *trotz*." },
        { s: "Sie hat Angst vor Hunden, aber ___ ihrer Angst spielt sie mit unserem Hund.", a: "trotz", o: ["trotz", "wegen", "statt"], u: 1, why: "*aber* avisa que pudo más que el miedo: *trotz*." },
        { s: "Opa soll im Bett bleiben, aber ___ seiner Krankheit arbeitet er im Garten.", a: "trotz", o: ["trotz", "wegen", "statt"], u: 1, why: "La enfermedad debería frenarlo y no lo frena: *trotz*." },
        { s: "Anna ist ___ Fieber ins Büro gegangen. Ich finde das nicht gut.", a: "trotz", o: ["trotz", "wegen", "statt"], u: 2, why: "La fiebre era un motivo para no ir, y fue igual: *trotz Fieber*." },
        { s: "Das Kind hat ___ Verbot Fußball in der Wohnung gespielt.", a: "trotz", o: ["trotz", "wegen", "statt"], u: 2, why: "Estaba prohibido y lo hizo igual: *trotz Verbot*." }
      ] },

    { p: "während", vin: "a-la-vez", week: 26, es: "durante; mientras",
      idea: "Al mismo tiempo: una cosa pasa adentro del tiempo de otra.",
      caso: "Genitivo, sobre todo por escrito: *während des Fluges*. Hablando también se oye el dativo: *während dem Flug*. Con una oración no hay caso: el verbo va al final.",
      junta: [],
      usos: [
        { t: "Durante un hecho", con: "un vuelo, un viaje, una pausa, una clase", cuando: "Cuando algo pasa mientras dura otra cosa.", week: 26,
          ex: [["*Während des* Fluges habe ich geschlafen.", "Durante el vuelo dormí."], ["*Während der* Pause trinken wir Kaffee.", "Durante la pausa tomamos café."]] },
        { t: "Durante un período", con: "las vacaciones, la semana, la guerra, el verano", cuando: "Cuando el período tiene nombre y artículo.", week: 26,
          ex: [["*Während der* Ferien ist das Büro geschlossen.", "Durante las vacaciones la oficina está cerrada."], ["*Während des* Krieges lebte sie in der Schweiz.", "Durante la guerra vivió en Suiza."]] },
        { t: "Mientras", con: "una oración, con el verbo al final", cuando: "Cuando hay dos acciones a la vez.", week: 28,
          ex: [["*Während* ich koche, hört er Radio.", "Mientras yo cocino, él escucha la radio."], ["Das Telefon klingelte, *während* wir aßen.", "Sonó el teléfono mientras comíamos."]] },
        { t: "Mientras que", con: "una oración que contrasta con la otra", cuando: "Cuando ponés dos cosas una frente a la otra.", week: 42,
          ex: [["Paul ist sehr ruhig, *während* sein Bruder viel redet.", "Paul es muy tranquilo, mientras que su hermano habla mucho."], ["Die Mieten steigen, *während* die Löhne gleich bleiben.", "Los alquileres suben, mientras que los sueldos quedan igual."]] }
      ],
      verbos: [],
      fijas: [["währenddessen", "mientras tanto (solo)"]],
      ojo: "Si decís cuánto duró, no va: «durante dos horas» es *zwei Stunden* o *zwei Stunden lang*. *während* pide un hecho o un período con nombre: *während der Reise*. En la charla, «mientras cocino» es también *beim Kochen*.",
      q: [
        { s: "Bitte telefonieren Sie nicht ___ der Fahrt!", a: "während", o: ["während", "zwischen", "statt"], u: 0, why: "Mientras dura el viaje: *während der Fahrt*." },
        { s: "___ des Fluges hat das Baby die ganze Zeit geschlafen.", a: "Während", o: ["Während", "Zwischen", "Statt"], u: 0, why: "El vuelo es lo que dura, y el bebé dormía al mismo tiempo: *während*." },
        { s: "___ der Ferien arbeitet Lukas in einem Café.", a: "Während", o: ["Während", "Zwischen", "Um"], u: 1, why: "Un período con nombre y artículo: *während*." },
        { s: "Du kannst einkaufen, ___ ich die Küche putze.", a: "während", o: ["während", "trotz", "um"], u: 2, why: "Dos acciones a la vez, con el verbo al final: *während*, mientras." },
        { s: "___ Anna kocht, lesen die Kinder in der Küche.", a: "Während", o: ["Während", "Wegen", "Statt"], u: 2, why: "Hay un verbo conjugado (*kocht*): *während* sirve también de «mientras»." },
        { s: "Eva verdient sehr gut, ___ ihr Bruder kaum Geld hat.", a: "während", o: ["während", "trotz", "wegen"], u: 3, why: "Contrasta a los dos hermanos, con el verbo al final: *während*, mientras que." }
      ] },

    { p: "statt", vin: "p-en-vez", week: 34, es: "en lugar de, en vez de",
      idea: "Una cosa ocupa el lugar de otra. *anstatt* es lo mismo, un poco más formal.",
      caso: "Genitivo, sobre todo por escrito: *statt des Autos*. Hablando también se oye el dativo: *statt dem Auto*. Sin artículo no se nota.",
      junta: [],
      usos: [
        { t: "En vez de hacer algo", con: "statt … zu + infinitivo", cuando: "Cuando la misma persona hace otra cosa.", week: 34,
          ex: [["*Statt* zu lernen, spielt er am Computer.", "En vez de estudiar, juega en la computadora."], ["Sie hat geschrieben, *statt* anzurufen.", "Escribió en lugar de llamar."]] },
        { t: "Una cosa por otra, sin artículo", con: "comidas, bebidas, nombres, materiales", cuando: "Cuando elegís una cosa en general y no la otra.", week: 41,
          ex: [["Heute trinke ich Tee *statt* Kaffee.", "Hoy tomo té en vez de café."], ["Es gab Fisch *statt* Fleisch.", "Hubo pescado en lugar de carne."]] },
        { t: "En lugar de algo concreto", con: "un sustantivo con ein, der, mein", cuando: "Cuando el sustantivo lleva artículo: genitivo.", week: 41,
          ex: [["*Statt einer* Mail hat er einen Brief geschickt.", "En lugar de un mail mandó una carta."], ["*Statt des* Autos nehmen wir den Zug.", "En vez del auto tomamos el tren."]] },
        { t: "En vez de que otro lo haga", con: "statt dass + una oración, con el verbo al final", cuando: "Cuando cambia el sujeto.", week: 41,
          ex: [["*Statt* dass er mir hilft, muss ich ihm helfen.", "En vez de que él me ayude, lo tengo que ayudar yo."], ["*Statt* dass die Chefs sparen, sparen die Angestellten.", "En vez de que ahorren los jefes, ahorran los empleados."]] }
      ],
      verbos: [],
      fijas: [["stattdessen", "en cambio, en su lugar (solo)"]],
      ojo: "«En tu lugar», cuando quiere decir «yo que vos», es *an deiner Stelle*, no *statt*. Y si no nombrás lo reemplazado, va *stattdessen*: *Er lernt nicht. Stattdessen spielt er*. No confundir con *stattfinden*, tener lugar.",
      q: [
        { s: "Er sitzt die ganze Nacht am Computer, ___ zu schlafen.", a: "statt", o: ["statt", "trotz", "wegen"], u: 0, why: "Hace una cosa en vez de la otra: *statt … zu*." },
        { s: "___ mit mir zu sprechen, hat sie eine Mail geschickt.", a: "Statt", o: ["Statt", "Trotz", "Während"], u: 0, why: "Con *zu sprechen* al final, «en vez de hablar»: *statt … zu*." },
        { s: "Abends trinke ich Tee ___ Kaffee, dann schlafe ich besser.", a: "statt", o: ["statt", "trotz", "wegen"], u: 1, why: "El té ocupa el lugar del café: *statt*." },
        { s: "___ eines Briefes hat das Amt eine Mail geschickt.", a: "Statt", o: ["Statt", "Während", "Innerhalb"], u: 2, why: "El mail llegó en lugar de la carta: *statt*." },
        { s: "Nimm doch das Fahrrad ___ des Autos, das ist gesund!", a: "statt", o: ["statt", "trotz", "während"], u: 2, why: "Una cosa en lugar de la otra: *statt des Autos*." },
        { s: "___ dass mein Bruder kocht, muss ich jeden Tag kochen.", a: "Statt", o: ["Statt", "Wegen", "Trotz"], u: 3, why: "Cambia el sujeto (él, yo) y hay una oración: *statt dass*." }
      ] },

    { p: "innerhalb", vin: "p-en", week: 41, es: "dentro de, en el plazo de",
      idea: "Sin pasar el límite: de un plazo, de una zona, de un grupo.",
      caso: "Genitivo: *innerhalb eines Jahres*. Con números y nombres sin artículo, *von* + dativo: *innerhalb von drei Tagen*. Hablando también se oye el dativo, casi siempre con *von*.",
      junta: [],
      usos: [
        { t: "En un plazo, con artículo", con: "einer Woche, eines Monats, eines Jahres", cuando: "Cuando algo pasa o tiene que pasar antes de que venza.", week: 41,
          ex: [["Bitte antworten Sie *innerhalb einer* Woche!", "¡Conteste en el plazo de una semana, por favor!"], ["*Innerhalb eines* Jahres hat sich der Preis verdoppelt.", "En un año el precio se duplicó."]] },
        { t: "En un plazo, con un número", con: "innerhalb von + días, horas, meses", cuando: "Cuando el plazo es una cantidad: *von* + dativo.", week: 41,
          ex: [["Die Rechnung ist *innerhalb von* 30 Tagen zu bezahlen.", "La factura debe pagarse dentro de los 30 días."], ["Der Arzt war *innerhalb von* zehn Minuten da.", "El médico llegó en menos de diez minutos."]] },
        { t: "Dentro de una zona o un grupo", con: "la ciudad, la empresa, la familia, la Unión Europea", cuando: "Cuando algo no sale de esos límites.", week: 41,
          ex: [["*Innerhalb der* Stadt fährt sie immer mit dem Rad.", "Dentro de la ciudad anda siempre en bici."], ["Das Problem bleibt *innerhalb der* Familie.", "El problema queda dentro de la familia."]] }
      ],
      verbos: [],
      fijas: [["innerhalb kürzester Zeit", "en poquísimo tiempo"]],
      ojo: "*innerhalb von drei Tagen* es un plazo: a más tardar en tres días. *in drei Tagen* es un momento: de acá a tres días. Y para «adentro» de un lugar cualquiera alcanza con *in*: *im Haus*.",
      q: [
        { s: "Sie müssen den Brief ___ eines Monats beantworten, nicht später.", a: "innerhalb", o: ["innerhalb", "außerhalb", "statt"], u: 0, why: "*nicht später*: es un plazo → *innerhalb*." },
        { s: "Die Stadt ist schnell gewachsen: ___ eines Jahres sind tausend Menschen gekommen.", a: "Innerhalb", o: ["Innerhalb", "Außerhalb", "Statt"], u: 0, why: "Todo pasó adentro de ese año: *innerhalb*." },
        { s: "Wir antworten Ihnen ___ von zwei Tagen.", a: "innerhalb", o: ["innerhalb", "während", "außerhalb"], u: 1, why: "Con un número, *innerhalb von*: a más tardar en dos días." },
        { s: "Das kleine Haus wurde ___ sechs Monaten gebaut.", a: "innerhalb von", o: ["innerhalb von", "außerhalb von", "gegenüber von"], u: 1, why: "El plazo es una cantidad, sin artículo: *innerhalb von*." },
        { s: "Sie bleibt bei uns, aber sie hat ___ der Firma eine neue Stelle bekommen.", a: "innerhalb", o: ["innerhalb", "außerhalb", "statt"], u: 2, why: "Se queda en la empresa: cambia de puesto dentro de sus límites, *innerhalb*." },
        { s: "Dieses Ticket gilt nur ___ der Stadt, nicht auf dem Land.", a: "innerhalb", o: ["innerhalb", "außerhalb", "während"], u: 2, why: "Vale sin salir de la ciudad: *innerhalb der Stadt*." }
      ] },

    { p: "außerhalb", vin: "p-afuera", week: 41, es: "fuera de",
      idea: "Del otro lado del límite: de una zona, de un horario, de un grupo.",
      caso: "Genitivo: *außerhalb der Stadt*. Con nombres sin artículo, *von* + dativo: *außerhalb von Berlin*. Hablando también se oye el dativo, casi siempre con *von*.",
      junta: [],
      usos: [
        { t: "Fuera de un lugar", con: "la ciudad, el edificio, el país; con nombres propios, außerhalb von", cuando: "Cuando algo queda más allá del límite.", week: 41,
          ex: [["Der neue Standort liegt *außerhalb der* Stadt.", "La nueva sede está fuera de la ciudad."], ["Sie wohnen *außerhalb von* Berlin.", "Viven fuera de Berlín."]] },
        { t: "Fuera de un horario", con: "die Arbeitszeit, die Öffnungszeiten (horario de atención), die Ferien", cuando: "Cuando pasa antes o después de ese horario.", week: 41,
          ex: [["*Außerhalb der* Arbeitszeit liest er keine Mails.", "Fuera del horario de trabajo no lee mails."], ["*Außerhalb der* Ferien ist der Strand leer.", "Fuera de las vacaciones, la playa está vacía."]] },
        { t: "Fuera de un grupo", con: "la familia, la empresa, el partido", cuando: "Cuando se trata de gente que no pertenece a él.", week: 41,
          ex: [["Niemand *außerhalb der* Familie weiß davon.", "Nadie fuera de la familia lo sabe."], ["Sie hat viele Freunde *außerhalb der* Firma.", "Tiene muchos amigos fuera de la empresa."]] }
      ],
      verbos: [],
      fijas: [["außerhalb wohnen", "vivir en las afueras"]],
      ojo: "«Afuera», solo, es *draußen*: *Die Kinder spielen draußen*. «Salir de» un lugar es *aus*: *aus dem Haus gehen*. Y «fuera de», cuando quiere decir «excepto», es *außer* + dativo: *alle außer mir*.",
      q: [
        { s: "Das Haus liegt ___ der Stadt, man fährt eine Stunde ins Zentrum.", a: "außerhalb", o: ["außerhalb", "innerhalb", "während"], u: 0, why: "Si hay una hora hasta el centro, queda más allá del límite: *außerhalb*." },
        { s: "Der Flughafen liegt nicht in München, sondern ___ von München.", a: "außerhalb", o: ["außerhalb", "innerhalb", "statt"], u: 0, why: "No está en la ciudad: *außerhalb von*, con un nombre propio." },
        { s: "Jetzt habe ich frei, und ___ der Arbeitszeit lese ich keine Mails vom Chef.", a: "außerhalb", o: ["außerhalb", "innerhalb", "wegen"], u: 1, why: "Está libre, o sea fuera del horario: *außerhalb der Arbeitszeit*." },
        { s: "Die Praxis ist ___ der Öffnungszeiten natürlich geschlossen.", a: "außerhalb", o: ["außerhalb", "innerhalb", "statt"], u: 1, why: "Está cerrado cuando no es horario de atención: *außerhalb*." },
        { s: "Er kennt nur seine Kollegen und hat keine Freunde ___ der Firma.", a: "außerhalb", o: ["außerhalb", "innerhalb", "während"], u: 2, why: "Los compañeros son de adentro; le faltan amigos de afuera: *außerhalb*." },
        { s: "Das ist unser Geheimnis: Niemand ___ der Familie darf es wissen!", a: "außerhalb", o: ["außerhalb", "innerhalb", "wegen"], u: 2, why: "La familia lo sabe; los de afuera, no: *außerhalb der Familie*." }
      ] }

  ] };
})(typeof window !== "undefined" ? window : globalThis);
